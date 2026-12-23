export type InsightLocale = "zh" | "en";
export type ChannelId = "education" | "identity" | "wealth" | "health" | "perspectives";
export type Bi = { zh: string; en: string };
export const phrase = (locale: InsightLocale, value: Bi) => value[locale];

export const channels: { id: ChannelId; title: Bi; subtitle: Bi; description: Bi; image: string }[] = [
  { id: "education", title: { zh: "香港升学", en: "Hong Kong Education" }, subtitle: { zh: "教育洞察", en: "Education insights" }, description: { zh: "以官方申请渠道为起点，梳理不同背景家庭的升学路径。", en: "Explore admissions pathways from official sources and the questions that matter to each family." }, image: "/images/education-v3/education-hero.png" },
  { id: "identity", title: { zh: "身份政策", en: "Identity & Immigration" }, subtitle: { zh: "移居与居留", en: "Mobility & residence" }, description: { zh: "区分政策原文、申请条件与家庭规划判断。", en: "Separate official policy, eligibility and family planning considerations." }, image: "/images/identity-v3/identity-hong-kong.png" },
  { id: "wealth", title: { zh: "财富传承", en: "Wealth & Legacy" }, subtitle: { zh: "资产与保障", en: "Assets & protection" }, description: { zh: "理解监管变化，整理家庭长期保障与传承问题。", en: "Understand regulatory change and long-term family protection questions." }, image: "/images/wealth-v3/family-harbour.png" },
  { id: "health", title: { zh: "健康与医疗", en: "Global Health" }, subtitle: { zh: "跨境与保障", en: "Cross-border care" }, description: { zh: "核对医疗机构信息、费用与患者授权边界。", en: "Check provider information, charges and patient authorization boundaries." }, image: "/images/health-v2-landscape.png" },
  { id: "perspectives", title: { zh: "全球视野", en: "Global Perspectives" }, subtitle: { zh: "趋势与实践", en: "Trends & practice" }, description: { zh: "把教育、身份、财富和健康放回家庭决策的同一张地图。", en: "Connect education, identity, wealth and health in one family decision map." }, image: "/images/identity-v3/identity-world.png" },
];

export type Source = { name: string; url: string; publishedAt?: string; checkedAt: string };
export type ContentBlock =
  | { kind: "heading" | "paragraph" | "quote"; text: Bi }
  | { kind: "list"; items: Bi[] }
  | { kind: "table"; headers: [Bi, Bi]; rows: [Bi, Bi][] }
  | { kind: "image"; src: string; alt: Bi }
  | { kind: "link"; label: Bi; url: string };
export type Article = {
  slug: string; channel: ChannelId; title: Bi; summary: Bi; image: string; tags: Bi[];
  source: Source; keyPoints: Bi[]; facts: Bi[]; analysis: Bi[]; actions: Bi[];
  related: ChannelId[]; topic: string; featured?: boolean; contentBlocks?: ContentBlock[];
  status: "editorial-preview"; author: Bi; reviewer: null; publishedAt: null; updatedAt: null;
};
const bi = (zh: string, en: string): Bi => ({ zh, en });
const editorialAuthor = bi("凤启洞察编辑部", "Phoenix Insights Editorial Desk");

// All ten articles are bilingual editorial previews. They are not approved for public publication or indexing.
export const articles: Article[] = [
  {
    slug: "hong-kong-education-route-map",
    channel: "education",
    title: bi("香港升学路线图：先看学段、课程与申请机制", "A Hong Kong Education Roadmap: Start with Stage, Curriculum and Admissions Route"),
    summary: bi("选校之前，先厘清孩子目前的学习阶段、课程背景、家庭资格与目标入学时间。香港没有一套适用于所有学校的统一申请流程。", "Before choosing schools, clarify the learner’s current stage, curriculum, family eligibility and intended entry date. Hong Kong does not have one admissions process for every school."),
    image: "/images/education-v3/education-hero.png",
    tags: [bi("香港教育", "Hong Kong education"), bi("学校申请", "School admissions"), bi("家庭规划", "Family planning"), bi("课程选择", "Curriculum choice")],
    source: { name: "Education Bureau — Education in Hong Kong", url: "https://internationalschools.edb.gov.hk/en/about/education-in-hk.html", checkedAt: "2026-12-24" },
    keyPoints: [
      bi("先确定学段，再比较学校；幼稚园、小学和中学的申请逻辑并不相同。", "Identify the education stage before comparing schools; kindergarten, primary and secondary admissions are not interchangeable."),
      bi("学校类别、课程体系和申请渠道必须分别核实。", "Verify school type, curriculum and application route separately."),
      bi("插班年级通常需要学校按学生实际学习经历及学位情况评估。", "For transfers, schools may assess the learner’s actual study history and available places."),
      bi("家庭应以目标入学学年倒推准备，而不是只看当前排名或宣传。", "Plan backwards from the intended intake year rather than relying only on rankings or promotional claims.")
    ],
    facts: [
      bi("香港基础教育通常分为幼稚园、小学和中学阶段。教育局资料亦显示，本地课程、公营学校、直资及私立学校，以及提供非本地课程的学校，在办学性质和入学安排上各有不同。", "Hong Kong’s pre-tertiary education is commonly organised into kindergarten, primary and secondary stages. EDB information also distinguishes public-sector, DSS, private and non-local-curriculum schools, which may have different operating and admission arrangements."),
      bi("教育局关于国际学校的家长指引指出，学校的申请开放时间、学期起始时间、滚动录取或固定截止日期并不完全一致；部分学校会安排评估或面试。", "EDB’s guidance for parents notes that application windows, term start dates, rolling admissions and fixed deadlines vary between international schools. Some schools also arrange assessments or interviews."),
      bi("对于新来港儿童，教育局的相关问答说明，学校可按校本情况考虑申请，并可能通过面谈或评估判断合适年级。最终安排由学校及适用机制决定。", "For newly arrived children, EDB guidance explains that schools may consider applications according to school-based circumstances and may interview or assess a child’s suitable class level. The final arrangement depends on the school and applicable mechanism.")
    ],
    analysis: [
      bi("家庭常见的第一步错误，是先列出十所学校，再尝试把孩子的资料塞进学校要求。更有效的顺序是先建立孩子的教育画像：目前年级、课程、语言、学习节奏、已修科目、转学原因和目标入学时间。", "A common first-step mistake is to list ten schools and then try to fit the child’s profile into their requirements. A more useful sequence is to build the learner’s education profile first: current grade, curriculum, languages, learning pace, completed subjects, reason for transfer and intended intake."),
      bi("第二步才是识别申请机制。官立及资助学校的派位制度、直资或私立学校的校本申请、国际学校的课程及学位安排，不能混为一个“香港学校申请”。", "The second step is to identify the relevant admissions mechanism. Allocation systems for government and aided schools, school-based applications to DSS or private schools, and international-school curriculum and place arrangements should not be treated as one generic process."),
      bi("第三步才是比较学校。除了课程名称，还要看实际开设年级、授课语言、评估方式、支援资源、校历、交通和家庭能否长期配合。", "Only then should families compare schools. Beyond curriculum labels, examine the actual grades offered, language of instruction, assessment approach, support resources, school calendar, transport and the family’s ability to sustain the arrangement.")
    ],
    actions: [
      bi("建立一页学生资料摘要：出生年份、当前年级、现修课程、主要语言及最近两年的成绩。", "Prepare a one-page learner profile with year of birth, current grade, curriculum, main languages and the last two years of results."),
      bi("写明目标入学学年、可接受地区、预算范围和是否需要插班。", "Record the intended intake year, acceptable districts, budget range and whether a transfer is required."),
      bi("逐校核对官方申请时间、文件清单、评估方式及学位情况，并保存来源日期。", "Check each school’s official application dates, document list, assessment method and place availability, recording the source date."),
      bi("在未确认资格前，不要先支付不可退还费用，也不要把咨询意见当成学校录取承诺。", "Do not pay non-refundable charges before confirming the applicable requirements, and do not treat consultation as an admission promise.")
    ],
    related: ["identity", "perspectives"],
    topic: "hong-kong-education",
    featured: true,
    contentBlocks: [
      { kind: "table", headers: [bi("先问的问题", "Question to ask first"), bi("为什么重要", "Why it matters")], rows: [
        [bi("孩子现在处于哪个学段？", "Which stage is the learner currently in?"), bi("决定可申请的年级与主要机制。", "It shapes the possible entry grade and main admissions route.")],
        [bi("目前修读什么课程？", "Which curriculum is currently followed?"), bi("影响科目衔接、语言准备和评估方式。", "It affects subject alignment, language preparation and assessment.")],
        [bi("希望何时入学？", "When is the intended entry date?"), bi("决定申请倒推时间及是否仍有学位。", "It determines the preparation timeline and whether places may still be available.")],
        [bi("家庭适用哪种申请资格？", "Which applicant eligibility applies to the family?"), bi("不同学校及计划可能有不同资格要求。", "Different schools and schemes may apply different eligibility rules.")]
      ]},
      { kind: "link", label: bi("教育局：国际学校一般入学程序", "EDB: General admission procedures for international schools"), url: "https://internationalschools.edb.gov.hk/en/tips-for-parents/admission-procedures.html" }
    ],
    status: "editorial-preview", author: editorialAuthor, reviewer: null, publishedAt: null, updatedAt: null
  },
  {
    slug: "non-jupas-admissions-checklist",
    channel: "education",
    title: bi("非JUPAS不是一个统一门槛：香港本科申请要逐项核对", "Non-JUPAS Is Not One Single Threshold: What to Check for Hong Kong Undergraduate Admissions"),
    summary: bi("同样持有国际课程成绩，不同大学、申请人类别和专业也可能适用不同规则。把身份类别、学历、科目、英语和专业要求分开核对，才不会走错渠道。", "The same international qualification can be assessed differently across universities, applicant categories and programmes. Check applicant status, qualification, subjects, English and programme requirements separately."),
    image: "/images/education-v3/compass-champagne.png",
    tags: [bi("Non-JUPAS", "Non-JUPAS"), bi("本科申请", "Undergraduate admissions"), bi("国际课程", "International qualifications"), bi("申请资格", "Eligibility")],
    source: { name: "CUHK Undergraduate Admissions — Non-JUPAS General Requirements", url: "https://admission.cuhk.edu.hk/application/non-jupas/general-requirements/", checkedAt: "2026-12-24" },
    keyPoints: [
      bi("先确认大学如何定义本地与非本地申请人，不要只凭一张身份证判断。", "First confirm how the university defines local and non-local applicants; do not rely on an identity card alone."),
      bi("JUPAS、Non-JUPAS、国际学历直申及高考申请不是同一渠道。", "JUPAS, Non-JUPAS, direct applications with international qualifications and Gaokao routes are distinct."),
      bi("一般入学要求不等于具体专业要求，更不等于录取保证。", "General entry requirements are not the same as programme requirements, and neither guarantees admission."),
      bi("英语、指定科目、面试和补充材料都可能影响个别申请。", "English, prerequisite subjects, interviews and supporting documents may all matter.")
    ],
    facts: [
      bi("香港中文大学的官方Non-JUPAS说明分别列出本地Non-JUPAS一年级申请及其他申请类别，并要求申请人同时满足一般、语言及专业指定要求。", "CUHK’s official Non-JUPAS information distinguishes its local Non-JUPAS Year One route and other applicant categories. Applicants are expected to meet general, language and programme-specific requirements."),
      bi("香港大学的国际及Non-JUPAS申请页面说明，申请人可凭国际或其他国家／地区学历申请；大学会考虑学术及非学术表现，满足最低要求并不保证录取。", "HKU’s international and Non-JUPAS admissions page accepts applications based on international or other national qualifications. It considers academic and non-academic achievements and states that meeting minimum requirements does not guarantee admission."),
      bi("大学对本地／非本地申请人的分类可能涉及申请人首次获批签证时的年龄、签证类别及其他规则；各校须以当年官方定义为准。", "A university’s local or non-local classification may depend on factors such as the applicant’s age when a visa was first granted, visa category and other rules. Each institution’s current definition must be checked.")
    ],
    analysis: [
      bi("“有香港身份证”并不能替代大学的申请人类别审核。申请渠道、学费类别、资助资格和签证条件是不同问题，不能互相推定。", "Holding a Hong Kong identity card does not replace a university’s applicant-category assessment. Admissions route, tuition category, funding eligibility and immigration conditions are separate questions and should not be inferred from one another."),
      bi("申请评估应按“申请人类别—学历体系—科目组合—英语要求—专业附加条件—申请轮次”建立清单。任何一项不匹配，都可能影响申请是否完整或是否具备竞争力。", "Build an application checklist in this order: applicant category, qualification system, subject combination, English requirement, programme-specific conditions and application round. A mismatch in any area may affect completeness or competitiveness."),
      bi("大学公布的最低或参考成绩通常只是理解竞争程度的资料，不应被包装成录取线。最终决定由大学按当年申请整体情况作出。", "Published minimum or indicative scores are usually reference points for understanding competitiveness, not admission cut-offs. The university makes the final decision based on the full application pool for that year.")
    ],
    actions: [
      bi("分别保存学生的身份证明、签证首次获批日期及当前逗留条件，交由大学官方定义核对申请人类别。", "Keep the student’s identity document, first visa-grant date and current conditions of stay separately, then check the university’s official applicant-category definition."),
      bi("按目标大学逐项核对学历认可、指定科目、英语成绩、面试和补充文件。", "Check qualification recognition, prerequisite subjects, English scores, interviews and supporting documents for each target university."),
      bi("记录申请年份、申请轮次、截止日期和官方网页核验日期。", "Record the entry year, application round, deadline and date on which the official page was checked."),
      bi("将“符合申请资格”“具备竞争力”和“获得录取”分成三个不同判断。", "Keep eligibility to apply, competitiveness and admission outcome as three separate assessments.")
    ],
    related: ["identity", "perspectives"],
    topic: "hong-kong-education",
    contentBlocks: [
      { kind: "quote", text: bi("申请资格是入口，不是录取结果；最低要求是参考，不是承诺。", "Eligibility is an entry point, not an admission result; minimum requirements are references, not promises.") },
      { kind: "link", label: bi("香港大学：国际学历及Non-JUPAS申请", "HKU: International qualifications and Non-JUPAS admissions"), url: "https://www.admissions.hku.hk/apply/international-qualifications" },
      { kind: "link", label: bi("香港中文大学：Non-JUPAS申请类别及常见问题", "CUHK: Non-JUPAS applicant categories and FAQs"), url: "https://admission.cuhk.edu.hk/application/non-jupas/faq/" }
    ],
    status: "editorial-preview", author: editorialAuthor, reviewer: null, publishedAt: null, updatedAt: null
  },
  {
    slug: "credit-transfer-not-admission",
    channel: "education",
    title: bi("副学位与高年级入学：先分清录取与学分转移", "Sub-degree and Senior-year Entry: Separate Admission from Credit Transfer"),
    summary: bi("副学士、高级文凭、本科高年级入学和学分转移彼此相关，却不是同一项决定。能否获录取与已修课程能否获认可，必须分别向目标院校核实。", "Associate degrees, higher diplomas, senior-year admission and credit transfer are related but separate decisions. Admission and recognition of completed study must be checked independently with the receiving institution."),
    image: "/images/education-v3/education-hero.png",
    tags: [bi("副学士", "Associate degree"), bi("高级文凭", "Higher diploma"), bi("学分转移", "Credit transfer"), bi("高年级入学", "Senior-year entry")],
    source: { name: "Hong Kong Qualifications Framework — Credit Accumulation and Transfer", url: "https://www.hkqf.gov.hk/en/qf-cat/", checkedAt: "2026-12-24" },
    keyPoints: [
      bi("入学申请与学分转移是两道不同的审核程序。", "Admission and credit transfer are two separate assessment processes."),
      bi("学分认可通常要看学习成果、课程内容、评核和资历水平。", "Credit recognition generally depends on learning outcomes, course content, assessment and qualification level."),
      bi("院校保留招生自主权，学分制度不会自动带来录取。", "Institutions retain admissions autonomy; a credit framework does not automatically confer admission."),
      bi("课程名称相似，不代表课程内容或学分可以直接互换。", "Similar course titles do not mean that content or credits can be transferred automatically.")
    ],
    facts: [
      bi("香港资历架构的学分累积及转移（CAT）机制，旨在促进不同课程和学习情境之间的学习成果认可，减少不必要的重复学习。", "Hong Kong’s Qualifications Framework Credit Accumulation and Transfer (CAT) mechanism aims to support recognition of learning across programmes and learning contexts and reduce unnecessary repetition."),
      bi("资历架构指出，学分转移决定应具透明度、学术依据、公平性，并以学习成果为基础；院校自主权仍然受到尊重。", "The Qualifications Framework states that credit-transfer decisions should be transparent, academically defensible, equitable and based on learning outcomes, while respecting institutional autonomy."),
      bi("HKQF明确区分收生与学分转移：认可或转移学分，不会取代接收院校对申请人的录取决定。", "HKQF explicitly distinguishes admission from credit transfer: recognition or transfer of credits does not replace the receiving institution’s decision on admission.")
    ],
    analysis: [
      bi("家庭常把“可申请高年级”理解为“已修学分全部承认”。实际评估通常需要逐科比较课程目标、内容深度、学时、评核方式和成绩记录。", "Families sometimes interpret eligibility to apply for senior-year entry as meaning that all previous credits will be accepted. In practice, institutions may compare course outcomes, depth, learning hours, assessment methods and transcripts course by course."),
      bi("即使学生取得副学士或高级文凭，目标院校仍可能要求从一年级入学、补修指定科目，或只认可部分学分。结果取决于课程及院校规则。", "Even with an associate degree or higher diploma, a receiving institution may require Year One entry, additional prerequisite study or accept only part of the prior credits. The outcome depends on the programme and institutional rules."),
      bi("因此，规划时应把“申请资格”“获录取机会”“可转移学分”“毕业所需时间”分别记录，避免以一个概念代替全部结果。", "Planning should therefore record application eligibility, admission prospects, transferable credits and expected time to graduation separately, rather than treating one as a substitute for all.")
    ],
    actions: [
      bi("取得正式成绩单、课程大纲、学习成果、评核方式及课程学时。", "Obtain official transcripts, course syllabi, learning outcomes, assessment methods and learning hours."),
      bi("确认原课程及目标课程的资历级别、颁授机构和认可状态。", "Confirm the qualification level, awarding body and recognition status of both the original and target programmes."),
      bi("向目标院校分别询问入学资格与学分转移程序，并要求书面说明。", "Ask the receiving institution separately about admission eligibility and credit-transfer procedures, and request written clarification."),
      bi("在获得正式书面评估前，不要向学生承诺固定入学年级、免修科目或毕业时间。", "Do not promise a fixed entry year, exemptions or graduation date before receiving the institution’s formal written assessment.")
    ],
    related: ["identity", "perspectives"],
    topic: "hong-kong-education",
    contentBlocks: [
      { kind: "table", headers: [bi("需要核实的事项", "What to verify"), bi("应取得的证据", "Evidence to obtain")], rows: [
        [bi("课程内容是否相当", "Whether course content is comparable"), bi("课程大纲、学习成果、教学内容。", "Syllabus, learning outcomes and teaching content.")],
        [bi("学习量是否相当", "Whether learning volume is comparable"), bi("学分、学时及课程结构。", "Credits, learning hours and course structure.")],
        [bi("评核是否符合要求", "Whether assessment is acceptable"), bi("考试、作业、项目及成绩记录。", "Examinations, assignments, projects and grades.")],
        [bi("最终可获多少学分", "How many credits may be granted"), bi("接收院校的正式书面决定。", "The receiving institution’s formal written decision.")]
      ]},
      { kind: "link", label: bi("资历架构：学分累积及转移政策", "HKQF: Credit Accumulation and Transfer policy"), url: "https://www.hkqf.gov.hk/sc/qf-cat" }
    ],
    status: "editorial-preview", author: editorialAuthor, reviewer: null, publishedAt: null, updatedAt: null
  },
  {
    slug: "hong-kong-residence-status-terms",
    channel: "identity",
    title: bi("香港身份规划先分清四个概念：签证、逗留条件、入境权与居留权", "Four Hong Kong Immigration Concepts to Keep Separate: Visa, Conditions of Stay, Right to Land and Right of Abode"),
    summary: bi("家庭规划常把身份证明、入境许可和居留权混为一谈。先理解法律及入境处使用的概念，再判断每位家庭成员的实际身份。", "Family planning often conflates identity documents, entry permission and residence rights. Understand the terms used by the law and Immigration Department before assessing each family member’s actual status."),
    image: "/images/identity-v3/identity-hong-kong.png",
    tags: [bi("香港身份", "Hong Kong status"), bi("逗留条件", "Conditions of stay"), bi("入境权", "Right to land"), bi("居留权", "Right of abode")],
    source: { name: "Hong Kong Immigration Department — Meanings of Right of Abode and Other Terms", url: "https://www.immd.gov.hk/eng/services/roa/term.html", checkedAt: "2026-12-24" },
    keyPoints: [
      bi("签证或进入许可、逗留条件、入境权和居留权不是同一个概念。", "A visa or entry permit, conditions of stay, right to land and right of abode are not the same concept."),
      bi("居留权包含法律规定的特定权利，不应从一张证件或一次入境记录推断。", "Right of abode carries specific legal rights and should not be inferred from a single document or entry record."),
      bi("通常居住涉及实际情况与合法居留，不只是简单计算离港天数。", "Ordinary residence involves the person’s actual circumstances and lawful residence, not merely counting days outside Hong Kong."),
      bi("每位家庭成员的身份与逗留条件都应独立核对。", "Each family member’s status and conditions of stay should be checked individually.")
    ],
    facts: [
      bi("入境事务处对“居留权”的说明包括在香港入境、免受逗留条件限制、不被递解或遣送等法律效果；“入境权”则是另一项法律概念。", "The Immigration Department explains that right of abode includes legal effects such as the right to land, freedom from conditions of stay and protection from deportation or removal. Right to land is a separate legal concept."),
      bi("入境处对“通常居住”的解释，强调在香港合法、自愿并以定居目的逗留；判断是否停止通常居住，需要考虑个人及离港情况。", "The Immigration Department describes ordinary residence as remaining in Hong Kong lawfully and voluntarily for a settled purpose. Whether ordinary residence has ceased depends on the person’s circumstances and absence."),
      bi("签证、进入许可或逗留标签所载的有效期及条件，应以入境处签发的文件和现行官方规则为准。", "The validity period and conditions shown on a visa, entry permit or stay label should be checked against the documents issued by Immigration and current official rules.")
    ],
    analysis: [
      bi("规划身份时，至少要分开记录：目前获准以什么身份留港、逗留期限及条件是什么、是否拥有入境权或居留权，以及未来申请资格依据什么法律或政策。", "An immigration review should separately record the basis on which a person is currently allowed to stay, the duration and conditions, whether they have a right to land or right of abode, and the legal or policy basis for any future application."),
      bi("香港身份证是身份识别文件，不应被当作所有入境及居留问题的答案。教育、就业、公共服务或资助资格还可能有各自的定义。", "A Hong Kong identity card is an identity document; it does not answer every immigration or residence question. Education, employment, public services and subsidy eligibility may each have their own definitions."),
      bi("家庭成员即使同住，也可能持有不同签证类别、首次获批日期、逗留条件及续期安排。把全家写成一个统一身份，容易遗漏个人差异。", "Family members living together may hold different visa categories, first-grant dates, conditions of stay and extension arrangements. Treating the household as having one uniform status can conceal important individual differences.")
    ],
    actions: [
      bi("为每位家庭成员分别保存现行签证／进入许可、最新逗留条件及有效日期。", "Keep each family member’s current visa or entry permit, latest conditions of stay and expiry date separately."),
      bi("记录首次获批相关身份的日期、担保人及后续变更，并保留官方通知。", "Record the first grant date, sponsor and subsequent changes, retaining official notices."),
      bi("将入境处身份问题与大学本地／非本地生资格、税务居民身份及其他服务资格分开询问。", "Ask about immigration status separately from university local/non-local classification, tax residence and other service eligibility."),
      bi("涉及续期、转换条件或居留权判断时，直接核对入境处现行规定；复杂个案寻求合资格专业意见。", "For extensions, changes of conditions or right-of-abode questions, check current Immigration Department rules and obtain qualified professional advice for complex cases.")
    ],
    related: ["education", "wealth", "perspectives"],
    topic: "identity-global",
    contentBlocks: [
      { kind: "quote", text: bi("不要用一个证件名称代替一整套法律身份判断。", "Do not use the name of one identity document as a substitute for a complete legal-status assessment.") },
      { kind: "link", label: bi("入境处：入境及签证一般指引", "Immigration Department: General entry and visa guidelines"), url: "https://www.immd.gov.hk/en/services/hk-visas/immigration-entry-guideline.html" }
    ],
    status: "editorial-preview", author: editorialAuthor, reviewer: null, publishedAt: null, updatedAt: null
  },
  {
    slug: "dependant-arrangements-family-by-family",
    channel: "identity",
    title: bi("受养人安排不能一张表套全家：家庭成员要逐一核对", "Dependant Arrangements Are Not One-Size-Fits-All: Review Each Family Member Separately"),
    summary: bi("受养人资格与担保人的入境类别、亲属关系、年龄及个人情况有关。申请获批后，逗留期限和工作、学习条件也可能不同。", "Dependant eligibility can depend on the sponsor’s admission category, relationship, age and individual circumstances. After approval, stay duration and work or study conditions may also differ."),
    image: "/images/identity-v3/identity-family.png",
    tags: [bi("受养人签证", "Dependant visa"), bi("家庭成员", "Family members"), bi("逗留条件", "Conditions of stay"), bi("身份规划", "Immigration planning")],
    source: { name: "Hong Kong Immigration Department — Dependants", url: "https://www.immd.gov.hk/hks/services/visas/residence_as_dependant.html", checkedAt: "2026-12-24" },
    keyPoints: [
      bi("受养人安排要先看担保人的身份类别，不能只看亲属关系。", "Dependant arrangements begin with the sponsor’s status category, not relationship alone."),
      bi("不同担保类别可适用的家庭成员范围并不完全相同。", "The eligible family-member categories are not identical for every sponsor type."),
      bi("关系证明、经济支持和合适居所可能是申请考虑因素。", "Proof of relationship, financial support and suitable accommodation may be relevant considerations."),
      bi("受养人的工作及学习条件应以其实际获批类别和逗留条件为准。", "A dependant’s work and study conditions depend on the actual approved category and conditions of stay.")
    ],
    facts: [
      bi("入境处的受养人安排按担保人类别区分。部分获准来港就业、投资、受训或就读指定本地全日制课程的人士，可为配偶及未满18岁的未婚受养子女提出申请；永久居民或不受逗留期限约束的居民，适用范围另有规定。", "The Immigration Department distinguishes dependant arrangements by sponsor category. Certain sponsors admitted for employment, investment, training or specified full-time local study may apply for their spouse and unmarried dependent children under 18. Separate provisions apply to permanent residents and residents not subject to a limit of stay."),
      bi("入境处列出的考虑因素包括申请人与担保人的真实关系证明、申请人没有已知不良纪录，以及担保人能够提供足够生活支持和合适居所。", "Immigration lists factors including reasonable proof of a genuine relationship, no known adverse record and the sponsor’s ability to support the dependant and provide suitable accommodation."),
      bi("入境处亦说明，受养于来港就读人士的家庭成员可以在港学习，但如要在港工作，须按适用规定取得事先许可。实际条件应查看获批文件。", "The Immigration Department also states that dependants of persons admitted for study may study in Hong Kong, while employment is restricted unless prior permission is obtained under the applicable rules. The approved documents should be checked.")
    ],
    analysis: [
      bi("“一家人一起申请”不代表每个人都自动符合相同资格。担保人的入境类别、申请人的年龄、关系证明、原居地规则及个人情况，都可能影响申请路径。", "Applying as a family does not mean every member automatically qualifies on the same basis. The sponsor’s admission category, the applicant’s age, relationship evidence, place-of-origin rules and personal circumstances may affect the route."),
      bi("获批受养人身份也不等于永久居民身份。逗留期限可能与担保人挂钩，续期时仍要核对关系及担保条件是否持续符合。", "Approval as a dependant is not the same as permanent-resident status. The stay period may be linked to the sponsor, and extension may depend on the relationship and sponsorship conditions continuing to be met."),
      bi("对于教育规划，必须把孩子的签证条件、学校申请资格、大学本地／非本地分类和学费资助资格分开核验，不能把一个结果直接套用到另一个领域。", "For education planning, check a child’s visa conditions, school admissions eligibility, university local/non-local classification and tuition-subsidy eligibility separately. One determination should not be assumed to decide another.")
    ],
    actions: [
      bi("先确认担保人所属入境计划及当前逗留条件，再查看该计划允许申请的受养人范围。", "Identify the sponsor’s admission scheme and current conditions of stay before checking which dependants may apply."),
      bi("逐人核对亲属关系、年龄、婚姻状态、旅行证件及所需证明文件。", "Check each person’s relationship, age, marital status, travel document and supporting evidence individually."),
      bi("为每位受养人单独记录获批日期、逗留期限、工作及学习条件和续期时间。", "Record each dependant’s grant date, stay limit, work and study conditions and extension timeline separately."),
      bi("在申请、转换或续期前，使用入境处最新清单；不要依据社交媒体个案推断全家资格。", "Use the Immigration Department’s current checklist before applying, changing status or extending stay; do not infer family eligibility from social-media anecdotes.")
    ],
    related: ["education", "wealth", "perspectives"],
    topic: "identity-global",
    contentBlocks: [
      { kind: "link", label: bi("入境处：受养人安排（英文）", "Immigration Department: Dependant arrangements (English)"), url: "https://www.immd.gov.hk/en/services/hk-visas/dependents/guidebook.html" }
    ],
    status: "editorial-preview", author: editorialAuthor, reviewer: null, publishedAt: null, updatedAt: null
  },
  {
    slug: "family-cashflow-map",
    channel: "wealth",
    title: bi("家庭财富规划第一步：把目标变成现金流时间表", "The First Step in Family Wealth Planning: Turn Goals into a Cash-flow Timeline"),
    summary: bi("教育、居住、医疗、照护和退休目标发生在不同时间。先看收入、支出、储备和期限，再讨论任何产品或投资选择。", "Education, housing, healthcare, care and retirement goals arise at different times. Review income, spending, reserves and time horizons before considering products or investments."),
    image: "/images/wealth-v3/family-harbour.png",
    tags: [bi("家庭现金流", "Family cash flow"), bi("财富规划", "Wealth planning"), bi("风险承受能力", "Risk tolerance"), bi("长期目标", "Long-term goals")],
    source: { name: "Investor and Financial Education Council — Getting Started with a Financial Plan", url: "https://www.ifec.org.hk/web/en/moneyessentials/financial-planning/getting-started.page", checkedAt: "2026-12-24" },
    keyPoints: [
      bi("先写清楚家庭目标和实现时间，再讨论资金安排。", "Write down family goals and their time horizons before discussing funding arrangements."),
      bi("现金流、流动性和应急储备与长期投资目标应分开管理。", "Cash flow, liquidity and emergency reserves should be considered separately from long-term investment goals."),
      bi("风险承受能力不仅取决于年龄，也与收入、责任、期限和心理承受度有关。", "Risk tolerance depends not only on age but also on income, obligations, time horizon and emotional capacity."),
      bi("任何方案都要考虑费用、风险和可能损失。", "Every plan should account for fees, risks and potential losses.")
    ],
    facts: [
      bi("投资者及理财教育委员会的入门指引建议，财务规划应考虑个人财务状况、目标、时间范围和风险承受能力。", "The Investor and Financial Education Council’s introductory guidance recommends considering personal financial circumstances, goals, time horizons and risk tolerance in financial planning."),
      bi("该指引强调，风险承受能力与目标期限、个人状况及能否承受资产价值下跌有关；投资者应理解产品性质、费用和风险。", "The guidance explains that risk tolerance relates to goal time horizons, personal circumstances and the ability to withstand a fall in asset value. Investors should understand product features, costs and risks."),
      bi("投资组合分散可以帮助管理风险，但不能消除市场风险，也不保证获得正回报。", "Diversification can help manage portfolio risk, but it cannot eliminate market risk or guarantee positive returns.")
    ],
    analysis: [
      bi("家庭可以先把资金用途分成四个时间层：日常生活、近期大额支出、中期教育或居住目标，以及长期退休与传承。每一层的流动性需求和可承受波动都不同。", "A family can begin by separating money into four time layers: daily living, near-term major expenses, medium-term education or housing goals, and long-term retirement and legacy. Each layer has different liquidity needs and tolerance for volatility."),
      bi("现金流地图不是投资组合建议，而是一种家庭协作工具。它帮助家人看见固定支出、债务、保险保费、教育费用和未来可能发生的照护责任。", "A cash-flow map is not an investment portfolio recommendation; it is a family coordination tool. It helps family members see recurring expenses, debt, insurance premiums, education costs and possible future care responsibilities."),
      bi("当目标互相冲突时，先讨论优先次序和可调整范围，往往比急于寻找回报率更重要。", "When goals compete, discussing priorities and what can be adjusted is often more useful than immediately searching for a rate of return.")
    ],
    actions: [
      bi("记录家庭每月净收入、固定支出、债务还款及年度不定期支出。", "Record monthly net income, fixed expenses, debt repayments and irregular annual expenses."),
      bi("为每个目标写下金额范围、需要时间、重要程度及能否延后。", "For each goal, note the amount range, time needed, priority and whether it can be deferred."),
      bi("区分短期必须使用的资金与可承受长期波动的资金。", "Separate funds needed in the short term from funds that can tolerate long-term volatility."),
      bi("定期更新家庭现金流假设；遇到重大身份、教育、健康或收入变化时重新检视。", "Update the family cash-flow assumptions regularly and review them after major changes in immigration status, education, health or income.")
    ],
    related: ["identity", "health", "education"],
    topic: "family-wealth",
    contentBlocks: [
      { kind: "quote", text: bi("先看家庭什么时候需要钱，再讨论资金应该承担什么风险。", "First understand when the family needs its money; then consider what risks the funds can bear.") },
      { kind: "link", label: bi("IFEC：建立个人理财计划", "IFEC: Getting started with a financial plan"), url: "https://www.ifec.org.hk/web/en/moneyessentials/financial-planning/getting-started.page" }
    ],
    status: "editorial-preview", author: editorialAuthor, reviewer: null, publishedAt: null, updatedAt: null
  },
  {
    slug: "insurance-policy-reading",
    channel: "wealth",
    title: bi("买保险前先读懂保障边界：披露、除外责任与索赔流程", "Before Buying Insurance, Understand the Boundaries: Disclosure, Exclusions and Claims"),
    summary: bi("保费只是保单的一部分。投保前要理解需要披露的事实、保障定义、除外责任、等待期、续保条件和索赔文件。", "Premiums are only one part of an insurance policy. Before applying, understand disclosure duties, coverage definitions, exclusions, waiting periods, renewal terms and claim documents."),
    image: "/images/wealth-v3/family-harbour.png",
    tags: [bi("保险保障", "Insurance protection"), bi("保单阅读", "Policy review"), bi("风险管理", "Risk management"), bi("家庭财务", "Family finances")],
    source: { name: "Insurance Authority — The importance of disclosing all material facts", url: "https://www.ia.org.hk/en/legislative_framework/Conduct_in_Focus_Issue_04_03.html", checkedAt: "2026-12-24" },
    keyPoints: [
      bi("投保资料应真实、完整；重要事实的披露责任不能忽略。", "Application information should be truthful and complete; disclosure of material facts matters."),
      bi("保障范围要看保单定义和条款，不能只看产品名称或宣传摘要。", "Coverage depends on policy definitions and wording, not just product names or marketing summaries."),
      bi("除外责任、等待期、自付额、续保和索赔流程都可能影响实际保障。", "Exclusions, waiting periods, deductibles, renewal terms and claims procedures can affect actual protection."),
      bi("不同保险产品和保单条款可能不同，不能用一张比较表代替逐份阅读。", "Insurance products and policy terms vary; one comparison sheet cannot replace reviewing each policy.")
    ],
    facts: [
      bi("保险业监管局的消费者教育资料指出，投保人应在购买保险前向保险公司披露与受保风险有关的重要事实。", "The Insurance Authority’s consumer education material explains that prospective policyholders should disclose material facts relevant to the insured risk before purchasing a policy."),
      bi("健康及生活状况等资料可能与人寿或医疗保险的风险评估有关；应按保险公司问题如实回答，不应自行省略或猜测哪些资料重要。", "Health and lifestyle information may be relevant to risk assessment for life or medical insurance. Applicants should answer the insurer’s questions truthfully rather than guessing which information can be omitted."),
      bi("具体保障及索赔权利由保单条款、批注、投保资料和适用法律共同决定；销售摘要不一定列出所有细节。", "Actual coverage and claim rights depend on policy wording, endorsements, application information and applicable law. A sales summary may not contain every detail.")
    ],
    analysis: [
      bi("比较保单时，不能只比较保额和首年保费。还要看保障定义、既往病症处理、等待期、地区限制、指定医院网络、续保安排、保费调整和索赔所需证明。", "When comparing policies, do not compare only the sum insured and first-year premium. Review coverage definitions, treatment of pre-existing conditions, waiting periods, geographical limits, hospital networks, renewal terms, premium adjustments and claim evidence."),
      bi("家庭保障应与实际责任相连：谁需要被保障、谁支付保费、谁是保单持有人、谁是受保人、谁是受益人，以及发生变化时由谁负责更新资料。", "Family protection should reflect actual responsibilities: who needs cover, who pays premiums, who owns the policy, who is insured, who is the beneficiary and who must update information when circumstances change."),
      bi("保险是风险转移安排，不是储蓄、投资或医疗服务的替代品。任何产品是否适合，都取决于个人需要、条款和负担能力。", "Insurance is a risk-transfer arrangement, not a substitute for savings, investments or medical services. Suitability depends on personal needs, policy terms and affordability.")
    ],
    actions: [
      bi("投保前准备完整、准确的健康及风险资料，并保留提交记录。", "Prepare complete and accurate health and risk information before applying, and retain a record of what was submitted."),
      bi("逐项阅读保障定义、除外责任、等待期、自付额、地区限制和续保条款。", "Read coverage definitions, exclusions, waiting periods, deductibles, geographical limits and renewal terms item by item."),
      bi("确认保单持有人、受保人、付款人及受益人安排是否符合家庭真实意愿。", "Confirm that the policyholder, insured person, payer and beneficiary arrangements reflect the family’s actual intentions."),
      bi("索赔前先核对通知期限、所需文件、指定程序及联络渠道；有疑问时向保险公司或持牌中介确认。", "Before making a claim, check notification deadlines, required documents, procedures and contact channels; clarify uncertainties with the insurer or a licensed intermediary.")
    ],
    related: ["health", "identity", "perspectives"],
    topic: "family-wealth",
    contentBlocks: [
      { kind: "table", headers: [bi("比较项目", "Comparison item"), bi("需要问清楚", "Questions to clarify")], rows: [
        [bi("保障范围", "Coverage"), bi("哪些情况符合定义？哪些情况不保？", "Which events meet the definition, and which are excluded?")],
        [bi("费用承担", "Cost sharing"), bi("自付额、共同保险及额外费用如何计算？", "How are deductibles, co-insurance and additional charges calculated?")],
        [bi("续保安排", "Renewal"), bi("续保条件、保费调整及终止条件是什么？", "What are the renewal conditions, premium adjustments and termination terms?")],
        [bi("索赔程序", "Claims"), bi("何时通知、提交哪些文件、由谁审核？", "When must notice be given, what documents are required and who reviews the claim?")]
      ]},
      { kind: "link", label: bi("保险业监管局：披露重要事实", "Insurance Authority: Disclosure of material facts"), url: "https://www.ia.org.hk/en/legislative_framework/Conduct_in_Focus_Issue_04_03.html" }
    ],
    status: "editorial-preview", author: editorialAuthor, reviewer: null, publishedAt: null, updatedAt: null
  },
  {
    slug: "cross-boundary-health-records",
    channel: "health",
    title: bi("跨境就医前先整理病历：认识香港 eHealth 跨境健康记录", "Prepare Health Records Before Cross-boundary Care: Understanding Hong Kong eHealth"),
    summary: bi("跨境就医时，连续、准确的病历有助医疗人员了解既往情况。香港 eHealth 已提供指定跨境健康记录功能，但资料分享仍须由个人按程序授权。", "Continuity and accuracy of medical records can help clinicians understand a patient’s history during cross-boundary care. Hong Kong eHealth provides a designated cross-boundary record function, with sharing subject to the user’s authorization process."),
    image: "/images/health-v2-landscape.png",
    tags: [bi("跨境医疗", "Cross-boundary healthcare"), bi("电子健康纪录", "Electronic health records"), bi("患者授权", "Patient authorization"), bi("家庭健康", "Family health")],
    source: { name: "eHealth — Cross-boundary Health Record and Personal Folder functions", url: "https://www.ehealth.gov.hk/en/whats-new/ehealth-news/202603/cross-boundary-health-record-sharing.html", publishedAt: "2026-03", checkedAt: "2026-12-24" },
    keyPoints: [
      bi("跨境就医前，先确认目标医疗机构是否属于指定及认可范围。", "Before cross-boundary care, confirm whether the destination provider is designated and recognised."),
      bi("eHealth 的跨境功能需要用户按程序提出申请及授权。", "The eHealth cross-boundary function requires the user to apply and authorize sharing through the prescribed process."),
      bi("电子记录有助整理资料，但不能代替医生问诊、检查或原始报告。", "Electronic records help organize information but do not replace clinical consultation, examination or original reports."),
      bi("不要把账号密码或授权二维码交给无关人士。", "Do not share account passwords or authorization QR codes with unrelated parties.")
    ],
    facts: [
      bi("香港 eHealth 的官方说明指出，用户可申请分享系统内过去三年存放的电子健康纪录，并在指定跨境医疗机构按流程出示授权二维码。", "Hong Kong eHealth explains that users may apply to share electronic health records deposited in the system over the preceding three years and present authorization QR codes at designated cross-boundary medical institutions."),
      bi("官方资料列出的记录类别包括过敏及药物不良反应、诊断、疫苗接种、药物和化验报告等；实际可用资料以个人账户内记录为准。", "The official information lists record types such as allergies and adverse drug reactions, diagnoses, vaccinations, medication and laboratory reports. Actual availability depends on the records in the individual account."),
      bi("eHealth 说明，跨境机构须经过指定程序，并在取得用户授权后，才可按系统机制读取相关记录；用户亦可使用个人资料夹整理其他来源的医疗资料。", "eHealth explains that designated institutions may access relevant records through the system only after the user has authorized the process. Users may also organize records from other sources in the Personal Folder.")
    ],
    analysis: [
      bi("“有电子健康纪录”不等于“所有境外医院都能自动读取”。使用前应确认机构名单、适用资格、申请步骤、二维码有效期和可分享资料范围。", "Having an electronic health record does not mean every overseas hospital can automatically access it. Check the designated-provider list, eligibility, application steps, QR-code validity and the scope of records available for sharing."),
      bi("家庭可把跨境病历准备分成三层：系统内可授权的记录、用户自行保存的原始报告，以及需要向原医疗机构补取的资料。", "Families can organize cross-boundary records in three layers: records that can be authorized through the system, original reports held by the patient, and documents that must be requested from the original provider."),
      bi("医疗资料高度敏感。分享前应确认接收机构、用途和患者本人意愿；照护者协助操作时，也要确认其有权代表患者处理相关资料。", "Medical information is highly sensitive. Before sharing, confirm the recipient, purpose and patient’s wishes. If a caregiver assists, verify that they are authorized to act for the patient.")
    ],
    actions: [
      bi("在 eHealth 官方渠道核对当前跨境健康记录功能、指定机构名单和使用条件。", "Check the current cross-boundary health record function, designated-provider list and conditions through official eHealth channels."),
      bi("整理近期诊断、药物清单、过敏记录、化验及影像报告，并标明日期和出具机构。", "Organize recent diagnoses, medication lists, allergy records, laboratory and imaging reports, noting dates and issuing providers."),
      bi("就诊前确认医疗机构需要哪些资料，以及是否能够通过 eHealth 接收。", "Ask the destination provider which records are needed and whether they can be received through eHealth."),
      bi("由患者本人按官方流程授权；不要通过公开链接、社交媒体或未经批准的工具传送完整病历。", "Have the patient authorize sharing through the official process; do not send complete medical records through public links, social media or unapproved tools.")
    ],
    related: ["identity", "wealth", "perspectives"],
    topic: "international-health",
    contentBlocks: [
      { kind: "quote", text: bi("电子记录帮助资料衔接；是否分享、分享给谁以及用于什么目的，仍应由患者按规则决定。", "Electronic records support continuity; the patient’s authorization still determines whether records are shared, with whom and for what purpose.") },
      { kind: "link", label: bi("eHealth：跨境健康纪录常见问题", "eHealth: Cross-boundary health record FAQs"), url: "https://www.ehealth.gov.hk/en/faq/index.html" }
    ],
    status: "editorial-preview", author: editorialAuthor, reviewer: null, publishedAt: null, updatedAt: null
  },
  {
    slug: "choosing-healthcare-pathway",
    channel: "health",
    title: bi("家庭选择医疗服务前，先问清楚这六件事", "Six Questions to Ask Before Choosing a Healthcare Service"),
    summary: bi("公营、私营及跨境医疗各有不同服务安排。家庭应先确认临床需要、机构资质、费用、保险、转介和资料授权，再决定下一步。", "Public, private and cross-boundary healthcare have different service arrangements. Clarify clinical needs, provider credentials, costs, insurance, referrals and data authorization before proceeding."),
    image: "/images/health-v2-landscape.png",
    tags: [bi("医疗服务", "Healthcare services"), bi("医疗协调", "Care coordination"), bi("机构核验", "Provider verification"), bi("保险", "Insurance")],
    source: { name: "Hong Kong Talent Engage — Healthcare System in Hong Kong", url: "https://www.hkengage.gov.hk/en/essentials/basics/healthcare", checkedAt: "2026-12-24" },
    keyPoints: [
      bi("先区分临床诊断治疗与非临床预约、语言和行程协调。", "Separate clinical diagnosis and treatment from non-clinical appointment, language and travel coordination."),
      bi("公开收录不代表机构与服务已经核验或建立合作。", "A public listing does not mean a provider or service has been verified or partnered."),
      bi("费用、保险网络、预授权和理赔要分别向服务机构及保险公司确认。", "Charges, insurance networks, pre-authorization and claims should be confirmed separately with providers and insurers."),
      bi("病历分享和家属代办都需要适当授权。", "Medical-record sharing and family assistance both require appropriate authorization.")
    ],
    facts: [
      bi("香港政府的 Hong Kong Talent Engage 医疗系统介绍，将香港医疗服务概括为公营及私营两条主要服务体系，并介绍卫生署及其他医疗服务安排。", "The Hong Kong Government’s Hong Kong Talent Engage overview describes public and private healthcare as the two main service tracks and introduces the role of the Department of Health and other arrangements."),
      bi("不同机构、服务项目和患者资格可能适用不同收费及预约条件；不能仅凭“公立”或“私立”标签推断个人最终费用。", "Different providers, services and patient eligibility categories may have different charges and appointment conditions. A public or private label alone does not determine an individual’s final cost."),
      bi("保险保障、医疗服务提供及跨境协调是不同责任范围。保险公司决定保单保障，医疗专业人员负责临床判断，协调服务不能取代两者。", "Insurance coverage, healthcare delivery and cross-boundary coordination are distinct responsibilities. Insurers determine policy coverage, healthcare professionals make clinical decisions, and coordination services replace neither.")
    ],
    analysis: [
      bi("医疗选择不应从“哪家医院最有名”开始，而应从患者的实际需要开始：是否急症、是否需要专科、是否需要持续复诊、是否需要语言协助，以及是否需要跨境安排。", "Healthcare choices should begin with the patient’s actual needs rather than a provider’s reputation: urgency, specialist care, follow-up, language assistance and any cross-boundary arrangements."),
      bi("在选择机构前，家庭应把“资料已核验”“可以预约”“保险可用”“正式合作”视为四种不同状态。公开网页或一次沟通不能证明其余三项。", "Before choosing a provider, treat verified information, appointment availability, insurance eligibility and formal partnership as four different statuses. A public webpage or one conversation does not establish the other three."),
      bi("非临床协调可以帮助家庭整理问题、安排沟通和准备文件，但诊断、治疗、处方及是否适合转运，应由合资格医疗专业人员决定。", "Non-clinical coordination can help families organize questions, communication and documents. Diagnosis, treatment, prescriptions and suitability for transfer must be determined by qualified healthcare professionals.")
    ],
    actions: [
      bi("先向医疗专业人员确认当前临床需要、紧急程度和适合的服务类别。", "Ask a healthcare professional to clarify the clinical need, urgency and suitable service category."),
      bi("核对机构及医生的现行资质、服务范围、预约条件和语言支持。", "Verify the provider’s and practitioner’s current credentials, service scope, booking conditions and language support."),
      bi("取得书面费用说明，分别确认医疗费用、协调费用及可能产生的第三方费用。", "Obtain written cost information and distinguish medical charges, coordination fees and possible third-party expenses."),
      bi("向保险公司确认网络、预授权、直接结算、除外责任和索赔文件。", "Confirm network status, pre-authorization, direct billing, exclusions and claim documents with the insurer."),
      bi("分享病历或让家人代办前，确认患者授权、接收对象及用途。", "Before sharing records or asking a family member to act, confirm the patient’s authorization, recipient and purpose.")
    ],
    related: ["wealth", "identity", "perspectives"],
    topic: "international-health",
    contentBlocks: [
      { kind: "table", headers: [bi("责任范围", "Responsibility"), bi("应由谁确认", "Who should confirm")], rows: [
        [bi("诊断、治疗及处方", "Diagnosis, treatment and prescriptions"), bi("合资格医疗专业人员", "Qualified healthcare professionals")],
        [bi("机构资质与预约", "Provider credentials and appointments"), bi("医疗机构及相关监管名册", "Provider and relevant regulator registers")],
        [bi("保障范围及理赔", "Coverage and claims"), bi("保险公司或获授权中介", "Insurer or authorized intermediary")],
        [bi("行程及非临床沟通", "Logistics and non-clinical communication"), bi("患者授权范围内的协调人员", "Coordinator acting within the patient’s authorization")]
      ]}
    ],
    status: "editorial-preview", author: editorialAuthor, reviewer: null, publishedAt: null, updatedAt: null
  },
  {
    slug: "family-ai-data-boundaries",
    channel: "perspectives",
    title: bi("家庭使用AI前先定三条边界：资料最小化、来源核验、重要决定由人负责", "Set Three Boundaries Before Using AI as a Family: Minimize Data, Verify Sources and Keep People Responsible"),
    summary: bi("AI可以协助整理问题、比较公开资料和形成待办清单，但不应成为家庭身份、教育、医疗或财富决定的最终权威。", "AI can help organize questions, compare public information and prepare checklists, but it should not become the final authority for family identity, education, healthcare or wealth decisions."),
    image: "/images/identity-v3/identity-world.png",
    tags: [bi("人工智能", "Artificial intelligence"), bi("家庭决策", "Family decisions"), bi("儿童私隐", "Children’s privacy"), bi("资料安全", "Data protection")],
    source: { name: "PCPD — Adventure in the AI Labyrinth: Privacy and Safe Use of AI for Primary Students", url: "https://www.pcpd.org.hk/english/news_events/media_statements/press_20260317.html", publishedAt: "2026-03-17", checkedAt: "2026-12-24" },
    keyPoints: [
      bi("不要把身份证、护照、病历、成绩单、账号或完整家庭资料上传到未经批准的AI工具。", "Do not upload identity documents, passports, medical records, transcripts, account details or complete family profiles to unapproved AI tools."),
      bi("输入资料越少，越容易控制用途和披露风险。", "The less information entered, the easier it is to control purpose and disclosure risks."),
      bi("AI生成的政策、学校、医疗和财务信息必须回到官方来源核实。", "AI-generated information about policy, education, healthcare and finance must be checked against official sources."),
      bi("重要决定应由家庭成员与合资格专业人士作出，AI只作辅助。", "Important decisions should remain with family members and qualified professionals; AI is an aid only.")
    ],
    facts: [
      bi("香港个人资料私隐专员公署于2026年发布面向小学生的《AI迷城历险记》，以故事形式介绍正确使用人工智能及保护个人资料私隐的重要性。", "In 2026, Hong Kong’s Office of the Privacy Commissioner for Personal Data published the primary-school storybook “Adventure in the AI Labyrinth”, using storytelling to introduce proper AI use and the importance of protecting personal data privacy."),
      bi("私隐专员公署的儿童网上私隐指引提醒，儿童可能未充分理解资料披露的风险；机构应审慎考虑是否有必要收集儿童资料，并清楚说明用途。", "PCPD guidance on children’s online privacy notes that children may not fully understand disclosure risks. Organizations should carefully consider whether collecting children’s data is necessary and clearly explain its purpose."),
      bi("相关指引亦建议采用保护私隐的默认设置、限制可见范围，并在改变儿童个人资料用途时特别谨慎。", "The guidance also recommends privacy-protective default settings, limiting the audience for information and exercising particular care when changing the use of children’s personal data.")
    ],
    analysis: [
      bi("第一条边界是资料最小化。向AI询问学校申请流程，通常不需要输入孩子全名、证件号码、住址或完整成绩单；先用抽象背景和问题描述即可。", "The first boundary is data minimization. Asking AI about a school admissions process usually does not require a child’s full name, identity number, address or complete transcript; an abstract profile and clear question may be enough."),
      bi("第二条边界是来源核验。AI可以把资料整理得很流畅，但流畅不等于正确。政策、申请日期、费用、医疗服务和保险条款，应回到负责机构的最新网页或书面文件。", "The second boundary is source verification. AI can present information fluently, but fluency is not proof of accuracy. Policies, application dates, fees, healthcare services and insurance terms should be checked against the responsible authority’s latest webpage or written documents."),
      bi("第三条边界是责任归属。AI可协助列出选项、提出问题和解释术语；是否申请、签署合同、分享病历、选择治疗或承担投资风险，仍须由有权作决定的人负责。", "The third boundary is accountability. AI can list options, suggest questions and explain terms. Decisions to apply, sign contracts, share medical records, choose treatment or take investment risk remain the responsibility of the authorized people.")
    ],
    actions: [
      bi("使用AI前先删除姓名、证件号码、地址、学校账号、病历编号及其他可识别资料。", "Before using AI, remove names, identity numbers, addresses, school account details, medical record numbers and other identifying information."),
      bi("把问题拆成一般知识、个案事实和专业判断三类，避免让AI凭空补齐缺失事实。", "Separate questions into general knowledge, case-specific facts and professional judgments; do not let AI invent missing facts."),
      bi("对政策和服务信息保存官方链接、核验日期及适用范围。", "Keep official links, verification dates and scope notes for policy and service information."),
      bi("涉及儿童、医疗、身份、合同或财富决定时，先确认资料分享权限，并由相应成年人或专业人士复核。", "For decisions involving children, healthcare, immigration, contracts or wealth, confirm data-sharing authority and obtain review by the appropriate adult or professional.")
    ],
    related: ["education", "identity", "health", "wealth"],
    topic: "identity-global",
    contentBlocks: [
      { kind: "quote", text: bi("让AI整理信息，不让AI替家庭承担责任。", "Let AI organize information; do not let it assume the family’s responsibility.") },
      { kind: "link", label: bi("私隐专员公署：儿童网上私隐资料指引", "PCPD: Online privacy guidance for children"), url: "https://www.pcpd.org.hk/english/resources_centre/publications/files/guidance_children_e.pdf" },
      { kind: "link", label: bi("私隐专员公署：AI迷城历险记发布说明", "PCPD: Announcement of Adventure in the AI Labyrinth"), url: "https://www.pcpd.org.hk/english/news_events/media_statements/press_20260317.html" }
    ],
    status: "editorial-preview", author: editorialAuthor, reviewer: null, publishedAt: null, updatedAt: null
  }
];

export const policies: { channel: ChannelId; status: string; title: Bi; analysis: Bi; authority: Bi; source: Source; effectiveLabel: Bi }[] = [];
export const topics = [
  { slug: "hong-kong-education", title: bi("香港教育与全球升学", "Hong Kong education and global study"), image: "/images/education-v3/education-hero.png" },
  { slug: "identity-global", title: bi("香港身份与全球布局", "Hong Kong identity and global planning"), image: "/images/identity-v3/identity-global.png" },
  { slug: "family-wealth", title: bi("家庭财富与传承", "Family wealth and legacy"), image: "/images/wealth-v3/family-harbour.png" },
  { slug: "international-health", title: bi("国际医疗与健康规划", "International healthcare and health planning"), image: "/images/health-v2-landscape.png" },
];
export const faqs: { channel: ChannelId; question: Bi; answer: Bi }[] = [];
export function searchArticles(input: { channel?: ChannelId; query?: string; tag?: string; page?: number; pageSize?: number }) {
  const q = (input.query ?? "").trim().toLocaleLowerCase();
  const tag = (input.tag ?? "").trim().toLocaleLowerCase();
  const filtered = articles.filter(a => (!input.channel || a.channel === input.channel) && (!q || [a.title.zh, a.title.en, a.summary.zh, a.summary.en, a.channel, ...a.tags.flatMap(t => [t.zh, t.en])].some(v => v.toLocaleLowerCase().includes(q))) && (!tag || a.tags.some(t => [t.zh, t.en].some(v => v.toLocaleLowerCase() === tag))));
  const pageSize = Math.min(20, Math.max(1, input.pageSize ?? 5));
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const page = Math.min(pages, Math.max(1, Number.isFinite(input.page) ? Math.floor(input.page!) : 1));
  return { items: filtered.slice((page - 1) * pageSize, page * pageSize), total: filtered.length, page, pages };
}
export const channelById = (id: string) => channels.find(c => c.id === id);
export const articleBySlug = (slug: string) => articles.find(a => a.slug === slug);
