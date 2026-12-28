const assert = require('node:assert/strict');
const fs = require('node:fs');
const { chromium }=require(process.env.NOVA_PLAYWRIGHT_MODULE || 'playwright');
const pairs = require('../lib/public-routes.json');
const port = process.env.NOVA_TEST_PORT || '3334';
const origin = `http://127.0.0.1:${port}`;
const mapping=new Map(Object.entries(pairs).flatMap(([zh,en])=>[[zh,en],[en,zh]]));
// Family Center is a non-indexed navigation surface, not part of the public sitemap registry.
mapping.set('/zh/family-center','/en/family-center');
mapping.set('/en/family-center','/zh/family-center');
const routes=[...mapping.keys()].filter(p=>!p.endsWith('.xml'));
const widths=[320,390,768,1440];
const sheet=[];
const addedChecks=[];
(async () => {
  const browser=await chromium.launch({executablePath:process.env.NOVA_CHROMIUM || '/usr/bin/chromium',args:['--no-sandbox']});
  try {
    const combinations=routes;
    let next=0;
    await Promise.all(Array.from({length:8},async()=>{
      const page=await browser.newPage();
      await page.route(url=>url.origin!==origin,route=>route.abort());
      let errors=[];
      page.on('pageerror',err=>errors.push(err.message));
      await page.setDefaultTimeout(15000);
      for(;;) {
        const t=combinations[next++];
        if(!t) break;
        const route=t;
        let width=1440;
        errors=[];
        try {
          await page.setViewportSize({width,height:900});
          const response=await page.goto(origin+route,{waitUntil:'load'});
          const info=await page.evaluate(()=>{
            const ids=[...document.querySelectorAll('[id]')].map(n=>n.id);
            const links=[...document.querySelectorAll('a[href]')].map(a=>a.getAttribute('href'));
            const images=[...document.images].map(x=>x.getAttribute('src')).filter(x=>x?.startsWith('/'));
            const header=document.querySelector('header');
            return {title:document.title,lang:document.documentElement.lang,h1:document.querySelectorAll('h1').length,robots:document.querySelector('meta[name="robots"]')?.content??'',ids,links,images,logo:!!header?.querySelector('img.brand-asset')};
          });
          const issues=[];
          if(response?.status()!==200)issues.push('http '+response?.status());
          if(info.lang!==(route.startsWith('/zh')?'zh-Hans':'en'))issues.push('language');
          if(!info.title||!info.h1)issues.push('title/h1');
          if(!info.robots.includes('noindex'))issues.push('noindex');
          if(!info.logo)issues.push('header logo absent');
          if(!info.links.includes(mapping.get(route)))issues.push('locale counterpart');

          const locale = route.slice(0,3);
          if (route === locale || route === locale + '/askphoenix') {
            const heading = page.locator('#askphoenix-heading');
            const expectedTag = route === locale ? 'H2' : 'H1';
            const pass = info.h1 === 1 && await heading.count() === 1 &&
              await heading.isVisible() && (await heading.textContent()).trim().length > 0 &&
              await heading.evaluate(element => element.tagName) === expectedTag;
            addedChecks.push({route,check:'AskPhoenix heading',pass});
          }
          if(errors.length)issues.push(...errors);
          for (width of widths) {
            await page.setViewportSize({width,height:900});
            const size = await page.evaluate(() => document.documentElement.scrollWidth);
            const viewportIssues = [...issues];
            if(size>width+2) viewportIssues.push('overflow '+size);
            if (!route.slice(3)) {
              const mobile = await page.locator("header details").isVisible();
              const nav = page.locator(mobile ? "header details nav" : "header .desktop-nav");
              if (mobile) await page.locator("header details summary").click();
              for(const segment of ['education','identity','health','wealth','askphoenix']) {
                if (!await nav.locator(`a[href="${route}/${segment}"]`).isVisible()) viewportIssues.push('missing nav '+segment);
              }
              const insightsPath = route + '/insights';
              addedChecks.push({route,width,check:'Insights access outside primary navigation',pass:
                await nav.locator('a[href="' + insightsPath + '"]').count() === 0 &&
                await page.locator('main a[href="' + insightsPath + '"]').first().isVisible()});
              if (mobile) await page.locator("header details summary").click();
            }
            sheet.push({...info,width,route,status:response?.status(),layoutWidth:size,issues:viewportIssues});
          }
          if(next%24===0) console.error('page checks so far',sheet.length);
        } catch(e){for(const width of widths) if(!sheet.some(x=>x.route===route&&x.width===width)) sheet.push({width,route,issues:[String(e)]});}
      }
      await page.close();
    }));
    const byPath=new Map(sheet.filter(x=>x.width===1440).map(x=>[x.route,x]));
    const badLinks=new Set(),badAnchors=new Set(),queryAnchors=new Set(),localImages=new Set(),extra=[];
    for(const row of byPath.values()){
      for(const href of row.links??[]){
        const u=new URL(href,origin+row.route);
        if(u.origin!==origin)continue;
        const target=u.pathname.replace(/\/$/,'')||'/';
        if(!byPath.has(target)&&!['/','/zh/education/academy','/en/education/academy','/zh/insights/feed.xml','/en/insights/feed.xml','/zh/family-center/entry','/en/family-center/entry'].includes(target))badLinks.add(row.route+' -> '+href);
        if(u.hash && u.search && byPath.has(target)) queryAnchors.add(u.pathname+u.search+u.hash);
        else if(u.hash&&byPath.has(target)&&!byPath.get(target).ids?.includes(decodeURIComponent(u.hash.slice(1))))badAnchors.add(row.route+' -> '+href);
      }
      for(const image of row.images??[])localImages.add(image);
    }
    const request=await browser.newContext();
    for(const path of queryAnchors) {
      const u = new URL(path,origin);
      const r = await request.request.get(u.origin+u.pathname+u.search);
      const id=decodeURIComponent(u.hash.slice(1));
      const html=await r.text();
      if(r.status()!==200||!html.includes('id="'+id+'"'))badAnchors.add(path);
    }
    for(const href of localImages) {const r=await request.request.get(origin+href);if(r.status()!==200)extra.push({path:href,issue:'asset '+r.status()});}
    for(const suffix of ['/api/core/v1/family-os/students','/api/customer-auth/login','/session','/login','/zh/account','/zh/corporate-os','/zh/family-center/unknown','/en/family-center/unknown','/zh/application','/zh/identity/assessment','/en/education/programmes','/zh/education/unknown','/en/insights/articles/unknown','/en/wealth/guides/unknown','/xx/about']){
      const r=await request.request.get(origin+suffix);
      if(r.status()!==404)extra.push({path:suffix,issue:'negative '+r.status()});
    }
    for (const locale of ['zh','en']) {
      const pagePath = '/'+locale+'/family-center';
      const entry = await request.request.get(origin+pagePath+'/entry',{maxRedirects:0});
      const location = entry.headers().location;
      if(entry.status()!==307||!location||new URL(location,origin).pathname!==pagePath)extra.push({path:pagePath+'/entry',issue:'family entry redirect'});
      const r=await request.request.get(origin+pagePath);
      const html=await r.text();
      if(r.status()!==200||!r.headers()['cache-control']?.includes('no-store')||
        !r.headers()['x-robots-tag']?.includes('noindex')||!html.includes('data-testid="family-center-public-shell"')||
        !html.includes('data-family-state="unavailable"'))extra.push({path:pagePath,issue:'family entry gate'});
    }
    for(const suffix of ['/robots.txt','/sitemap.xml','/sitemap-health.xml','/sitemap-education.xml','/sitemap-guides.xml','/sitemap-insights.xml','/sitemap-programmes.xml','/sitemap-schools.xml','/sitemap-universities.xml','/zh/insights/feed.xml','/en/insights/feed.xml']){
      const r=await request.request.get(origin+suffix);
      if(r.status()!==200||!r.headers()['x-robots-tag']?.includes('noindex'))extra.push({path:suffix,issue:'public machine route '+r.status()});
    }
    for (const locale of ['/zh','/en']) {
      const route = locale + '/insights';
      const response = await request.request.get(origin + route);
      addedChecks.push({route,check:'Insights route',pass:response.status() === 200});
    }
    const legacyPaths = ['/zh/education/nova-hall', '/en/education/nova-hall'];
    for (const route of legacyPaths) {
      const response = await request.request.get(origin + route, {maxRedirects:0});
      const html = await response.text();
      const alternate = legacyPaths.find(path => path !== route);
      addedChecks.push({route,check:'Bilingual Nova Hall migration metadata and notice',pass:
        response.status() === 200 && !response.headers().location &&
        html.includes('data-testid="nova-hall-migration"') && html.includes('PHOENIX META') &&
        html.includes('SP08') && html.includes('href="https://phoenixnova.com.cn' + route + '"') &&
        html.includes('href="https://phoenixnova.com.cn' + alternate + '"') &&
        response.headers()['x-robots-tag']?.includes('noindex') === true &&
        !html.includes('data-testid="nova-hall-login"')});
      const alias = route.replace(/nova-hall$/, 'academy');
      const redirected = await request.request.get(origin + alias + '?ref=legacy', {maxRedirects:0});
      const location = redirected.headers().location;
      addedChecks.push({route:alias,check:'Nova Hall legacy alias preserves query',pass:
        redirected.status() === 308 && !!location &&
        new URL(location, origin).href === origin + route + '?ref=legacy'});
    }
    const promoted = [...byPath.values()].filter(row => !legacyPaths.includes(row.route)).flatMap(row =>
      (row.links ?? []).filter(link => {
        const target = new URL(link, origin + row.route);
        return target.origin === origin && (legacyPaths.includes(target.pathname) ||
          /^\/(zh|en)\/education\/academy\/?$/.test(target.pathname));
      }).map(link => ({route:row.route,link})));
    addedChecks.push({check:'No live Nova Hall promotion links on NOVA',pass:promoted.length === 0,promoted});
    for (const route of ['/sitemap.xml','/sitemap-education.xml']) {
      const response = await request.request.get(origin + route);
      const xml = await response.text();
      addedChecks.push({route,check:'Migration routes excluded from sitemap',pass:
        response.status() === 200 && !xml.includes('/education/nova-hall') && !xml.includes('/education/academy')});
    }
    const result={addedChecks,routeCount:routes.length,checks:sheet.length,pass:sheet.filter(x=>!x.issues.length).length,images:localImages.size,badLinks:[...badLinks].sort(),badAnchors:[...badAnchors].sort(),extra,rows:sheet.map(({ids,links,images,...row})=>row).sort((a,b)=>a.width-b.width||a.route.localeCompare(b.route))};
    fs.writeFileSync(process.env.NOVA_BROWSER_OUTPUT||'/tmp/nova-browser.json',JSON.stringify(result,null,2));
    console.log(JSON.stringify({...result,rows:result.rows.filter(x=>x.issues.length).slice(0,20)},null,2));
    assert.equal(result.pass,result.checks);
    assert.deepEqual(result.extra,[]);
    assert.deepEqual(result.badLinks,[]);
    assert.deepEqual(result.badAnchors,[]);
    assert.equal(addedChecks.length,21);
    assert.deepEqual(addedChecks.filter(check=>!check.pass),[]);
  } finally { await browser.close(); }
})().catch(error=>{console.error(error); process.exitCode=1;});
