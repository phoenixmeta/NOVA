import routes from "./public-routes.json";

const pairs = Object.entries(routes);
const counterparts = new Map(pairs.flatMap(([zh, en]) => [[zh, en], [en, zh]]));

export function publicCounterpart(pathname: string) {
  return counterparts.get(pathname);
}

export function isNovaPage(pathname: string) {
  return counterparts.has(pathname.replace(/\/$/, "")) ||
    /^\/(zh|en)\/education\/academy$/.test(pathname);
}
