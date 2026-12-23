export type InsightLocale = "zh" | "en";
export type ChannelId = "education" | "identity" | "wealth" | "health" | "perspectives";
export type Bi = { zh: string; en: string };
export const phrase = (locale: InsightLocale, value: Bi) => value[locale];

export const channels: { id: ChannelId; title: Bi; subtitle: Bi; description: Bi; image: string }[] = [
  { id: "education", title: { zh: "香港升学", en: "Hong Kong Education" }, subtitle: { zh: "教育洞察", en: "Education insights" }, description: { zh: "以官方申请渠道为起点，梳理不同背景家庭的升学路径。", en: "Explore admissions pathways from official sources and the questions that matter to each family." }, image: "/images/education-v3/education-hero.png" },
  { id: "identity", title: { zh: "身份政策", en: "Identity & Immigration" }, subtitle: { zh: "移居与居留", en: "Mobility & residence" }, description: { zh: "区分政策原文、申请条件与家庭规划判断。", en: "Separate official policy, eligibility and family planning considerations." }, image: "/images/identity-v3/identity-hong-kong.png" },
  { id: "wealth", title: { zh: "财富传承", en: "Wealth & Legacy" }, subtitle: { zh: "资产与保障", en: "Assets & protection" }, description: { zh: "理解监管变化，整理家庭长期保障与传承问题。", en: "Understand regulatory change and long-term family protection questions." }, image: "/images/wealth-v3/family-harbour.png" },
  { id: "health", title: { zh: "健康与医疗", en: "Global Health" }, subtitle: { zh: "跨境与保障", en: "Cross-border care" }, description: { zh: "核对医疗机构信息、费用与患者授权边界。", en: "Check provider information, charges and patient authorization boundaries." }, image: "/images/health-v2-family-scenes.png" },
  { id: "perspectives", title: { zh: "全球视野", en: "Global Perspectives" }, subtitle: { zh: "趋势与实践", en: "Trends & practice" }, description: { zh: "把教育、身份、财富和健康放回家庭决策的同一张地图。", en: "Connect education, identity, wealth and health in one family decision map." }, image: "/images/identity-v3/identity-world.png" },
];

export type Source = { name: Bi; url: string; publishedAt?: string; checkedAt: string };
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
    source: { name: bi("教育局：香港教育概况", "Education Bureau: Education in Hong Kong"), url: "https://internationalschools.edb.gov.hk/en/about/education-in-hk.html", checkedAt: "2026-12-24" },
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
    source: { name: bi("香港中文大学本科招生：Non-JUPAS一般入学要求", "CUHK Undergraduate Admissions: Non-JUPAS General Requirements"), url: "https://admission.cuhk.edu.hk/application/non-jupas/general-requirements/", checkedAt: "2026-12-24" },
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
    source: { name: bi("香港资历架构：学分累积及转移", "Hong Kong Qualifications Framework: Credit Accumulation and Transfer"), url: "https://www.hkqf.gov.hk/en/qf-cat/", checkedAt: "2026-12-24" },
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
    source: { name: bi("香港入境事务处：居留权及相关术语", "Hong Kong Immigration Department: Right of Abode and Related Terms"), url: "https://www.immd.gov.hk/eng/services/roa/term.html", checkedAt: "2026-12-24" },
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
    source: { name: bi("香港入境事务处：受养人安排", "Hong Kong Immigration Department: Dependants"), url: "https://www.immd.gov.hk/hks/services/visas/residence_as_dependant.html", checkedAt: "2026-12-24" },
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
    source: { name: bi("投资者及理财教育委员会：理财规划入门", "Investor and Financial Education Council: Getting Started with a Financial Plan"), url: "https://www.ifec.org.hk/web/en/moneyessentials/financial-planning/getting-started.page", checkedAt: "2026-12-24" },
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
    source: { name: bi("保险业监管局：披露所有重要事实", "Insurance Authority: Disclosure of Material Facts"), url: "https://www.ia.org.hk/en/legislative_framework/Conduct_in_Focus_Issue_04_03.html", checkedAt: "2026-12-24" },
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
    source: { name: bi("医健通：跨境健康纪录及个人资料夹功能", "eHealth: Cross-boundary Health Record and Personal Folder Functions"), url: "https://www.ehealth.gov.hk/en/whats-new/ehealth-news/202603/cross-boundary-health-record-sharing.html", publishedAt: "2026-03", checkedAt: "2026-12-24" },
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
    source: { name: bi("香港人才服务办公室：香港医疗系统", "Hong Kong Talent Engage: Healthcare System in Hong Kong"), url: "https://www.hkengage.gov.hk/en/essentials/basics/healthcare", checkedAt: "2026-12-24" },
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
    source: { name: bi("个人资料私隐专员公署：AI迷城历险记及小学生安全使用AI", "PCPD: Adventure in the AI Labyrinth — Privacy and Safe AI Use for Primary Students"), url: "https://www.pcpd.org.hk/english/news_events/media_statements/press_20260317.html", publishedAt: "2026-03-17", checkedAt: "2026-12-24" },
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
  },
  {
    "slug": "dse-subject-choice-strategy",
    "channel": "education",
    "title": {
      "zh": "DSE选科不是押题：用能力、兴趣与升学要求建立组合",
      "en": "Choosing HKDSE Subjects: Build a Combination Around Ability, Interest and Entry Requirements"
    },
    "summary": {
      "zh": "中三选科需要同时考虑学生的能力、兴趣、学校实际开科和未来课程要求。选科不是猜测哪科最容易，也不是单凭某个职业倒推。",
      "en": "S3 subject selection should consider a learner’s strengths, interests, the subjects actually offered by the school and future programme requirements. It is not simply a search for the easiest subject or a single career prediction."
    },
    "image": "/images/education-v3/education-hero.png",
    "tags": [
      {
        "zh": "DSE选科",
        "en": "HKDSE subject choice"
      },
      {
        "zh": "中三规划",
        "en": "S3 planning"
      },
      {
        "zh": "应用学习",
        "en": "Applied Learning"
      }
    ],
    "source": {
      "name": "Education Bureau — Junior and Senior Secondary Level",
      "url": "https://lifeplanning.edb.gov.hk/en/parents/junior-senior-secondary-level.html",
      "checkedAt": "2026-12-24"
    },
    "keyPoints": [
      {
        "zh": "高中课程包括四个核心科目、两至三科选修科及其他学习经历。",
        "en": "The senior secondary curriculum includes four core subjects, two to three electives and other learning experiences."
      },
      {
        "zh": "选修可涉及甲类科目、应用学习或其他语言，实际开科由学校按校情决定。",
        "en": "Electives may include Category A subjects, Applied Learning or other languages; actual offerings depend on each school."
      },
      {
        "zh": "大学专业要求应逐个核对，不应把坊间所谓必选科当作统一规则。",
        "en": "Check each university programme’s prerequisites instead of relying on generic claims about compulsory subjects."
      }
    ],
    "facts": [
      {
        "zh": "教育局生涯规划资料指出，中三学生选择高中选修科是重要的生涯规划环节，并提醒家长聆听学生意见，避免单方面期望增加压力。",
        "en": "The EDB life-planning information describes S3 subject selection as an important life-planning decision and encourages parents to listen to students rather than impose unilateral expectations."
      },
      {
        "zh": "高中课程包括中文、英文、数学、公民与社会发展四个核心科目，以及两至三科选修科；选修可从甲类科目、应用学习和其他语言等类别考虑。",
        "en": "The senior secondary curriculum has four core subjects—Chinese, English, Mathematics and Citizenship and Social Development—plus two to three electives, which may be selected from Category A subjects, Applied Learning and other languages."
      },
      {
        "zh": "学校会按校本情况、学生需要、兴趣和能力决定提供哪些选修科，因此学生的选择还受学校实际课表和开科安排影响。",
        "en": "Schools decide which electives to offer according to their context, students’ needs, interests and abilities, so actual timetables and subject availability matter."
      }
    ],
    "analysis": [
      {
        "zh": "合理选科要同时看三层：学生能否持续投入、科目组合是否形成有意义的学习路径，以及目标课程有没有明确先修要求。只追逐热门科目，可能造成学习负担与兴趣脱节。",
        "en": "A sound choice considers three layers: whether the learner can sustain engagement, whether the combination forms a coherent learning pathway, and whether target programmes specify prerequisites. Chasing popular subjects alone may create a mismatch between workload and interest."
      },
      {
        "zh": "应用学习不是传统学科的简单替代品。它强调与职业相关的学习情境和能力发展，但其升学认可仍须按目标院校及课程的实际收生政策核实。",
        "en": "Applied Learning is not merely a substitute for an academic subject. It emphasizes career-related contexts and competencies, while its recognition for further study must still be checked against each receiving institution’s admissions policy."
      },
      {
        "zh": "选科决定可以保留弹性：先列出几个可能方向，再逐项检查大学要求、学校开科、学生成绩趋势和可承受的学习组合。",
        "en": "Subject decisions can preserve flexibility: identify several possible directions, then check university requirements, school offerings, academic trends and a sustainable workload."
      }
    ],
    "actions": [
      {
        "zh": "与学生一起列出兴趣、较强科目、需要支援的科目及不希望长期投入的领域。",
        "en": "List the student’s interests, stronger subjects, subjects needing support and areas they do not wish to pursue long term."
      },
      {
        "zh": "向学校取得当年选科手册、开科条件、时间表和组合限制。",
        "en": "Obtain the current subject-selection handbook, class-opening conditions, timetable and combination restrictions from the school."
      },
      {
        "zh": "对每个目标专业查阅大学官网的指定科目和英语要求，并保存核验日期。",
        "en": "Check prerequisite subjects and English requirements on each target university’s official website and record the date checked."
      },
      {
        "zh": "把选择结果与学生讨论，而不是只以家长目标或单次考试成绩决定。",
        "en": "Discuss the final combination with the student instead of deciding solely from parental goals or one examination result."
      }
    ],
    "related": [
      "identity",
      "perspectives"
    ],
    "topic": "hong-kong-education",
    "contentBlocks": [
      {
        "kind": "link",
        "label": {
          "zh": "教育局：中学阶段生涯规划与选科资料",
          "en": "EDB: Secondary-level life planning and subject selection"
        },
        "url": "https://lifeplanning.edb.gov.hk/en/parents/junior-senior-secondary-level.html"
      },
      {
        "kind": "link",
        "label": {
          "zh": "教育局：应用学习课程",
          "en": "EDB: Applied Learning"
        },
        "url": "https://www.edb.gov.hk/en/apl/"
      }
    ],
    "status": "editorial-preview",
    "author": {
      "zh": "鳳啟洞察編輯部",
      "en": "Phoenix Insights Editorial Desk"
    },
    "reviewer": null,
    "publishedAt": null,
    "updatedAt": null
  },
  {
    "slug": "ib-diploma-subject-and-core-planning",
    "channel": "education",
    "title": {
      "zh": "IB Diploma选科与核心课程：六大学科组之外，还要规划TOK、EE与CAS",
      "en": "Planning the IB Diploma: Six Subject Groups Plus TOK, the Extended Essay and CAS"
    },
    "summary": {
      "zh": "IB Diploma不是六门科目的简单组合。学生还需统筹知识理论、拓展论文和创造、活动与服务，规划时应同时考虑学术方向与持续投入。",
      "en": "The IB Diploma is more than a set of six subjects. Students also coordinate Theory of Knowledge, the Extended Essay and Creativity, Activity, Service, balancing academic direction with sustained engagement."
    },
    "image": "/images/education-v3/compass-champagne.png",
    "tags": [
      {
        "zh": "IB Diploma",
        "en": "IB Diploma"
      },
      {
        "zh": "TOK",
        "en": "Theory of Knowledge"
      },
      {
        "zh": "EE与CAS",
        "en": "EE and CAS"
      }
    ],
    "source": {
      "name": "International Baccalaureate — DP Curriculum",
      "url": "https://www.ibo.org/programmes/diploma-programme/curriculum/",
      "checkedAt": "2026-12-24"
    },
    "keyPoints": [
      {
        "zh": "DP课程由六大学科组与三项核心组成。",
        "en": "The DP combines six subject groups with three core components."
      },
      {
        "zh": "三项核心是TOK、Extended Essay及CAS。",
        "en": "The core comprises TOK, the Extended Essay and CAS."
      },
      {
        "zh": "大学先修科目与语言要求仍须按国家、院校和专业分别核实。",
        "en": "University prerequisites and language requirements must still be checked by country, institution and programme."
      }
    ],
    "facts": [
      {
        "zh": "国际文凭组织说明，DP课程由六大学科组和核心课程组成；核心旨在拓展学习经验，并要求学生应用知识与技能。",
        "en": "The IB states that the DP consists of six subject groups and the DP core, designed to broaden educational experience and require students to apply knowledge and skills."
      },
      {
        "zh": "核心包括Creativity, Activity, Service（CAS）、Extended Essay（EE）及Theory of Knowledge（TOK）。",
        "en": "The core includes Creativity, Activity, Service (CAS), the Extended Essay (EE) and Theory of Knowledge (TOK)."
      },
      {
        "zh": "六大学科组涵盖语言与文学、语言习得、个人与社会、科学、数学及艺术；部分学科具有跨学科性质。",
        "en": "The six subject groups cover studies in language and literature, language acquisition, individuals and societies, sciences, mathematics and the arts; some subjects are interdisciplinary."
      }
    ],
    "analysis": [
      {
        "zh": "规划IB组合时，不能只问学生喜欢哪六科。应同时看目标大学课程的先修科目、学生现有学术基础、语言学习负担、学校可提供的科目及核心任务时间线。",
        "en": "IB planning should go beyond asking which six subjects a student likes. Consider target-programme prerequisites, academic foundations, language workload, school subject availability and the timeline for core components."
      },
      {
        "zh": "EE需要长期研究和写作，TOK强调知识如何建立与评估，CAS要求持续参与创造、活动和服务。这些要求需要分阶段安排，不宜全部挤在大考前。",
        "en": "The EE requires sustained research and writing, TOK examines how knowledge is constructed and evaluated, and CAS requires ongoing engagement in creativity, activity and service. These should be scheduled in stages rather than left until examination season."
      },
      {
        "zh": "不同大学对HL/SL科目、特定科学或数学课程、语言成绩及预测分的要求并不相同。IB文凭结构本身不能替代专业入学要求核对。",
        "en": "Universities differ in HL/SL expectations, specific science or mathematics subjects, language scores and predicted grades. The diploma structure itself does not replace programme-specific admissions checks."
      }
    ],
    "actions": [
      {
        "zh": "先建立目标专业清单，逐校摘录官方HL/SL先修科目和最低语言要求。",
        "en": "Build a target-programme list and record each university’s official HL/SL prerequisites and language requirements."
      },
      {
        "zh": "与IB协调员确认学校可提供的科目、级别、时间表及选科限制。",
        "en": "Confirm available subjects, levels, timetable and restrictions with the IB coordinator."
      },
      {
        "zh": "为EE、TOK和CAS分别建立里程碑，预留导师反馈和修改时间。",
        "en": "Set separate milestones for the EE, TOK and CAS, allowing time for supervisor feedback and revision."
      },
      {
        "zh": "每学期复核学术负荷、睡眠、活动安排和目标专业是否变化。",
        "en": "Review academic load, sleep, activities and target-programme changes each term."
      }
    ],
    "related": [
      "identity",
      "perspectives"
    ],
    "topic": "hong-kong-education",
    "contentBlocks": [
      {
        "kind": "link",
        "label": {
          "zh": "IB官方：Diploma Programme课程结构",
          "en": "IB: Diploma Programme curriculum"
        },
        "url": "https://www.ibo.org/programmes/diploma-programme/curriculum/"
      }
    ],
    "status": "editorial-preview",
    "author": {
      "zh": "鳳啟洞察編輯部",
      "en": "Phoenix Insights Editorial Desk"
    },
    "reviewer": null,
    "publishedAt": null,
    "updatedAt": null
  },
  {
    "slug": "cambridge-as-a-level-route-selection",
    "channel": "education",
    "title": {
      "zh": "Cambridge AS与A Level如何选择：时间、深度与大学认可要一起看",
      "en": "Choosing Cambridge AS or A Level: Consider Time, Depth and University Recognition"
    },
    "summary": {
      "zh": "AS Level与完整A Level在课程覆盖和学习时间上不同。选择前应核对目标国家、大学和专业是否接受相应组合，而不是假设所有院校采用同一标准。",
      "en": "AS Level and full A Level differ in coverage and study time. Before choosing, check whether the target country, university and programme accept the intended combination; institutions do not all use the same rules."
    },
    "image": "/images/education-v3/education-hero.png",
    "tags": [
      {
        "zh": "A Level",
        "en": "A Level"
      },
      {
        "zh": "AS Level",
        "en": "AS Level"
      },
      {
        "zh": "海外升学",
        "en": "Overseas admissions"
      }
    ],
    "source": {
      "name": "Cambridge International — Routes to University",
      "url": "https://www.cambridgeinternational.org/programmes-and-qualifications/recognition-and-acceptance/schools-and-students/routes-to-university/",
      "checkedAt": "2026-12-24"
    },
    "keyPoints": [
      {
        "zh": "Cambridge AS Level约涵盖A Level一半内容，可作为独立申请资格或继续修读完整A Level的阶段。",
        "en": "Cambridge AS Level covers about half the content of an A Level and may be used as a qualification or as a stage toward the full A Level."
      },
      {
        "zh": "大学是否接受AS组合及如何计入录取，须逐校逐专业核实。",
        "en": "Acceptance and treatment of AS combinations must be checked by university and programme."
      },
      {
        "zh": "课程选择还应考虑学科深度、预测成绩、学习时间及专业先修要求。",
        "en": "Subject choice should also consider depth, predicted grades, study time and prerequisites."
      }
    ],
    "facts": [
      {
        "zh": "Cambridge International说明，AS Level包含A Level约一半课程内容，部分学生可在一年或更短时间完成；之后亦可继续修读完整A Level。",
        "en": "Cambridge International states that AS Level contains about half the content of an A Level and may be completed in a year or less by some students, with the option to continue to the full A Level."
      },
      {
        "zh": "Cambridge指出，许多大学欢迎AS Level申请，但各大学和课程的认可要求不同，申请人需要查阅目标大学的具体政策。",
        "en": "Cambridge notes that many universities welcome AS Level applications, but recognition requirements vary and applicants should consult each target university’s policy."
      },
      {
        "zh": "Cambridge提供A Level与AS Level不同升学路线的资料，并强调课程应配合学生志向、能力和预算。",
        "en": "Cambridge presents different university routes using A Level and AS Level and emphasizes fit with a student’s aspirations, ability and budget."
      }
    ],
    "analysis": [
      {
        "zh": "如果目标是高度专业化课程，例如医学、工程或特定理科，先核对是否要求完整A Level、指定科目或特定成绩，再决定是否缩短学习路线。",
        "en": "For highly specialized programmes such as medicine, engineering or certain sciences, first check whether full A Levels, specific subjects or grades are required before choosing a shorter route."
      },
      {
        "zh": "AS Level可能为仍在探索方向的学生提供弹性，但若目标大学只按完整A Level组合评估，过早停止延伸学习可能限制选择。",
        "en": "AS Level may offer flexibility to students still exploring their direction, but stopping before full A Levels may limit options where universities assess complete A Level combinations."
      },
      {
        "zh": "不要把Cambridge的全球认可介绍理解为每一所大学、每一个专业都接受同样的科目数或成绩组合。最终以大学当年招生网页和书面回复为准。",
        "en": "Do not interpret Cambridge’s broad recognition information as proof that every university and programme accepts the same number of subjects or grade combinations. Use the university’s current admissions page and written response."
      }
    ],
    "actions": [
      {
        "zh": "列出目标国家、大学和专业，逐项查阅其AS与A Level认可政策。",
        "en": "List target countries, universities and programmes, then check their AS and A Level recognition policies individually."
      },
      {
        "zh": "核对指定科目、科目数量、成绩等级、英语要求和是否需要完整A Level。",
        "en": "Check required subjects, subject count, grades, English requirements and whether full A Levels are needed."
      },
      {
        "zh": "将课程长度、考试安排、重考机会和申请时间线放在同一张表比较。",
        "en": "Compare course duration, examination sessions, resit opportunities and application timelines in one table."
      },
      {
        "zh": "在缩短课程前，向目标大学招生部门取得书面确认。",
        "en": "Obtain written confirmation from target admissions offices before shortening the study route."
      }
    ],
    "related": [
      "identity",
      "perspectives"
    ],
    "topic": "hong-kong-education",
    "contentBlocks": [
      {
        "kind": "link",
        "label": {
          "zh": "Cambridge International：大学升学路线",
          "en": "Cambridge International: Routes to university"
        },
        "url": "https://www.cambridgeinternational.org/programmes-and-qualifications/recognition-and-acceptance/schools-and-students/routes-to-university/"
      }
    ],
    "status": "editorial-preview",
    "author": {
      "zh": "鳳啟洞察編輯部",
      "en": "Phoenix Insights Editorial Desk"
    },
    "reviewer": null,
    "publishedAt": null,
    "updatedAt": null
  },
  {
    "slug": "ttps-extension-evidence-planning",
    "channel": "identity",
    "title": {
      "zh": "高才通续签准备：把工作、收入与在港生活证据提前整理",
      "en": "Planning a TTPS Extension: Organize Employment, Income and Hong Kong Residence Evidence"
    },
    "summary": {
      "zh": "高才通续签不是只看签证到期日。申请人需要按所属类别和实际情况准备就业或创业证明，并在入境处规定的时间窗口内提交。",
      "en": "A TTPS extension is not just about the expiry date. Applicants should prepare employment or business evidence according to their circumstances and submit within the Immigration Department’s specified window."
    },
    "image": "/images/identity-v3/identity-hong-kong.png",
    "tags": [
      {
        "zh": "高才通",
        "en": "TTPS"
      },
      {
        "zh": "续签",
        "en": "Extension of stay"
      },
      {
        "zh": "在港工作",
        "en": "Hong Kong employment"
      }
    ],
    "source": {
      "name": "Immigration Department — Top Talent Pass Scheme",
      "url": "https://www.immd.gov.hk/eng/services/visas/TTPS.html",
      "checkedAt": "2026-12-24"
    },
    "keyPoints": [
      {
        "zh": "TTPS不同类别的初次逗留期限不同。",
        "en": "Initial stay periods differ by TTPS category."
      },
      {
        "zh": "续签通常须在逗留期限届满前三个月内申请。",
        "en": "An extension application may generally be submitted within three months before the limit of stay expires."
      },
      {
        "zh": "受雇或创业申请人须按要求证明实际工作、收入或业务情况。",
        "en": "Employed or business applicants must evidence their actual employment, income or business circumstances."
      }
    ],
    "facts": [
      {
        "zh": "入境处现行TTPS页面列明，A类申请人通常获批36个月，B类和C类通常获批24个月；申请人入境时一般不需先取得香港工作聘书。",
        "en": "The Immigration Department’s current TTPS page states that Category A applicants are normally granted 36 months, while Categories B and C are normally granted 24 months; an employment offer in Hong Kong is not generally required at the point of application."
      },
      {
        "zh": "入境处说明，申请人可在逗留期限届满前三个月内申请延期，并须按情况证明已在香港受雇且有稳定收入，或已在香港建立或参与业务。",
        "en": "The Immigration Department says applicants may apply for an extension within three months before their limit of stay expires and must show, as applicable, employment with stable income or that they have established or joined a business in Hong Kong."
      },
      {
        "zh": "续签评估会考虑多项因素，例如薪酬、工作水平、对香港带来的经济效益及在港逗留时间；是否批准由入境处按个案决定。",
        "en": "Extension assessment considers multiple factors, including remuneration, job level, economic contribution and period of stay in Hong Kong; approval remains a case-specific decision of the Immigration Department."
      }
    ],
    "analysis": [
      {
        "zh": "准备续签时应先区分签证类别、现有逗留条件和实际工作状态。初次申请时不需要聘书，并不代表续签时不需要证明在港就业或创业。",
        "en": "For extension planning, distinguish the visa category, current conditions of stay and actual employment status. Not needing a job offer for initial application does not mean no employment or business evidence is needed for extension."
      },
      {
        "zh": "证据应围绕真实活动形成：雇佣合约、职位职责、薪酬记录、税务文件、强积金记录或公司经营资料，具体适用材料以入境处清单和申请人情况为准。",
        "en": "Evidence should reflect genuine activity, such as employment contracts, job duties, remuneration records, tax documents, MPF records or business information. The applicable documents depend on the official checklist and the applicant’s circumstances."
      },
      {
        "zh": "家庭成员的受养人逗留安排需独立检查，主申请人续签不应被视为每位家庭成员的续签已自动完成。",
        "en": "Dependant arrangements should be checked separately; the principal applicant’s extension should not be treated as automatically completing every family member’s extension."
      }
    ],
    "actions": [
      {
        "zh": "记录主申请人及每位受养人的逗留期限，并建立至少提前数月的准备提醒。",
        "en": "Record the limit of stay for the principal applicant and each dependant, and set preparation reminders several months ahead."
      },
      {
        "zh": "按实际受雇或创业情况整理合同、薪酬、税务及业务证明。",
        "en": "Organize contracts, remuneration, tax and business evidence according to actual employment or business circumstances."
      },
      {
        "zh": "核对入境处最新申请表、费用、文件清单和提交窗口。",
        "en": "Check the latest Immigration Department forms, fees, document list and submission window."
      },
      {
        "zh": "如工作、收入或家庭关系出现变化，先核对其对逗留条件的影响，不要依赖旧个案经验。",
        "en": "If employment, income or family circumstances change, check the effect on conditions of stay rather than relying on past cases."
      }
    ],
    "related": [
      "education",
      "wealth",
      "perspectives"
    ],
    "topic": "identity-global",
    "contentBlocks": [
      {
        "kind": "link",
        "label": {
          "zh": "入境处：高才通计划及延期逗留",
          "en": "Immigration Department: TTPS and extension of stay"
        },
        "url": "https://www.immd.gov.hk/eng/services/visas/TTPS.html"
      }
    ],
    "status": "editorial-preview",
    "author": {
      "zh": "鳳啟洞察編輯部",
      "en": "Phoenix Insights Editorial Desk"
    },
    "reviewer": null,
    "publishedAt": null,
    "updatedAt": null
  },
  {
    "slug": "dependant-extension-family-continuity",
    "channel": "identity",
    "title": {
      "zh": "受养人续期要独立核对：担保关系变化可能影响全家安排",
      "en": "Dependant Extensions Need Separate Checks: Changes in Sponsorship Can Affect Family Plans"
    },
    "summary": {
      "zh": "受养人的逗留安排与担保人的身份及持续符合资格有关。家庭关系、担保人居港情况或签证类别变化时，应逐人核实后续影响。",
      "en": "A dependant’s stay is linked to the sponsor’s status and continuing eligibility. Changes in family relationships, the sponsor’s residence or visa category should trigger an individual review."
    },
    "image": "/images/identity-v3/identity-family.png",
    "tags": [
      {
        "zh": "受养人",
        "en": "Dependants"
      },
      {
        "zh": "家庭身份",
        "en": "Family immigration"
      },
      {
        "zh": "续期规划",
        "en": "Extension planning"
      }
    ],
    "source": {
      "name": "Immigration Department — Dependants",
      "url": "https://www.immd.gov.hk/eng/services/visas/residence_as_dependant.html",
      "checkedAt": "2026-12-24"
    },
    "keyPoints": [
      {
        "zh": "受养人安排取决于担保人所属入境类别及适用家庭成员范围。",
        "en": "Dependant arrangements depend on the sponsor’s immigration category and the applicable family-member scope."
      },
      {
        "zh": "续期时须持续符合受养人资格，担保人也须符合相关居港要求。",
        "en": "At extension, dependant eligibility must continue to be met and the sponsor must satisfy the relevant residence requirements."
      },
      {
        "zh": "婚姻关系或担保人情况变化可能影响受养人续期。",
        "en": "Changes in marital relationship or sponsor circumstances may affect an extension."
      }
    ],
    "facts": [
      {
        "zh": "入境处受养人页面按不同担保人入境计划列明适用范围，并说明并非所有类别或所有家庭关系都采用相同安排。",
        "en": "The Immigration Department’s dependants page sets out eligible scopes by sponsor admission scheme and explains that arrangements are not identical across all categories or family relationships."
      },
      {
        "zh": "受养人延期申请通常可在现有逗留期限届满前三个月内提交，并须继续符合受养人入境资格。",
        "en": "A dependant extension may generally be submitted within three months before the current limit of stay expires, subject to continued eligibility under the dependant arrangement."
      },
      {
        "zh": "入境处举例指出，婚姻关系变化或担保人去世等情况，可能构成失去担保资格的变化；担保人亦须继续是真实居港居民。",
        "en": "The Immigration Department gives examples such as a change in marital relationship or the sponsor’s death as circumstances that may affect sponsorship eligibility; the sponsor must also remain a bona fide Hong Kong resident living in Hong Kong."
      }
    ],
    "analysis": [
      {
        "zh": "家庭应把主申请人与每位受养人的身份记录分开管理。签证类别、到期日、续期窗口和可从事活动的条件可能不同。",
        "en": "Families should maintain separate status records for the principal applicant and each dependant. Visa category, expiry date, extension window and permitted activities may differ."
      },
      {
        "zh": "家庭成员关系的事实变化不应等到续签时才发现。婚姻、子女年龄、监护安排或担保人工作与居港情况改变时，应尽早核对官方规则。",
        "en": "Changes in family circumstances should not be discovered only at renewal. Changes in marriage, a child’s age, guardianship arrangements, or the sponsor’s work and residence should prompt an early review of official rules."
      },
      {
        "zh": "受养人身份、教育资格、大学本地生分类和公共服务资格是不同判断。一个领域的批准不能自动推导另一个领域的资格。",
        "en": "Dependant status, education eligibility, university local-student classification and public-service eligibility are separate determinations. Approval in one area does not automatically establish eligibility in another."
      }
    ],
    "actions": [
      {
        "zh": "建立每位家庭成员独立的签证档案，记录担保人、计划类别、逗留条件和到期日。",
        "en": "Maintain a separate visa record for each family member, including sponsor, scheme category, conditions of stay and expiry date."
      },
      {
        "zh": "在婚姻、子女年龄、监护或担保人工作情况变化时，立即检查入境处规则。",
        "en": "Review Immigration Department rules promptly when marriage, a child’s age, guardianship or the sponsor’s employment changes."
      },
      {
        "zh": "续期前核对受养人资格、担保人居港情况、文件及费用。",
        "en": "Before extension, check dependant eligibility, the sponsor’s residence, documents and fees."
      },
      {
        "zh": "涉及家庭关系争议或身份中断风险时，寻求合资格法律或移民专业意见。",
        "en": "Seek qualified legal or immigration advice where family disputes or interruption of status may arise."
      }
    ],
    "related": [
      "education",
      "wealth",
      "perspectives"
    ],
    "topic": "identity-global",
    "contentBlocks": [
      {
        "kind": "link",
        "label": {
          "zh": "入境处：受养人入境及延期逗留安排",
          "en": "Immigration Department: Dependant entry and extension arrangements"
        },
        "url": "https://www.immd.gov.hk/eng/services/visas/residence_as_dependant.html"
      }
    ],
    "status": "editorial-preview",
    "author": {
      "zh": "鳳啟洞察編輯部",
      "en": "Phoenix Insights Editorial Desk"
    },
    "reviewer": null,
    "publishedAt": null,
    "updatedAt": null
  },
  {
    "slug": "mpf-tvc-tax-deduction-planning",
    "channel": "wealth",
    "title": {
      "zh": "强积金可扣税自愿性供款：先看六万元合并上限与提取限制",
      "en": "MPF Tax-deductible Voluntary Contributions: Understand the HK$60,000 Aggregate Cap and Withdrawal Rules"
    },
    "summary": {
      "zh": "TVC可带来税务扣减，但并非所有自愿供款都可扣税。家庭应先核对资格、合并上限、资金锁定时间及个人税务情况。",
      "en": "TVC may provide a tax deduction, but not every voluntary MPF contribution qualifies. Check eligibility, the aggregate cap, withdrawal restrictions and personal tax circumstances first."
    },
    "image": "/images/wealth-v3/family-harbour.png",
    "tags": [
      {
        "zh": "强积金",
        "en": "MPF"
      },
      {
        "zh": "TVC",
        "en": "Tax-deductible voluntary contributions"
      },
      {
        "zh": "退休规划",
        "en": "Retirement planning"
      }
    ],
    "source": {
      "name": "MPFA — Tax-deductible Voluntary Contributions",
      "url": "https://www.mpfa.org.hk/en/mpf-system/voluntary-contributions-or-tax-deductible-voluntary-contributions/tax-deductible-voluntary-contributions",
      "checkedAt": "2026-12-24"
    },
    "keyPoints": [
      {
        "zh": "TVC是享有相关税务扣减的特定自愿供款类别，不等于所有自愿供款。",
        "en": "TVC is a specific voluntary contribution type eligible for the relevant tax deduction; not all voluntary contributions qualify."
      },
      {
        "zh": "每年六万元上限与合资格延期年金保费共用。",
        "en": "The annual HK$60,000 cap is shared with qualifying deferred annuity premiums."
      },
      {
        "zh": "TVC通常须保存至65岁，除法定提前提取情况外。",
        "en": "TVC is generally preserved until age 65, subject to statutory early-withdrawal grounds."
      }
    ],
    "facts": [
      {
        "zh": "积金局说明，TVC是可扣税自愿性供款，合资格人士可在提供TVC账户的强积金计划开立账户并直接供款。",
        "en": "The MPFA explains that TVC is the tax-deductible voluntary contribution arrangement and eligible persons may open a TVC account under an MPF scheme offering it and contribute directly."
      },
      {
        "zh": "每个课税年度的扣税上限为港币60,000元，并与合资格延期年金保费合并计算；若同年两者均有供款，扣税先计算TVC，再使用剩余额度计算合资格延期年金保费。",
        "en": "The annual deduction limit is HK$60,000 shared with qualifying deferred annuity premiums. Where both are paid in the same year, the deduction is applied to TVC first and the remaining limit to qualifying deferred annuity premiums."
      },
      {
        "zh": "积金局说明，TVC账户结余一般须到成员65岁才可提取，法例订明的特定提前提取情况除外；TVC账户余额可按规定转移至同一成员其他计划的TVC账户。",
        "en": "The MPFA says TVC balances are generally withdrawable at age 65, except on statutory early-withdrawal grounds, and may be transferred to another TVC account of the same member under the prescribed rules."
      }
    ],
    "analysis": [
      {
        "zh": "税务扣减不等于供款没有投资风险，也不代表供款适合所有家庭。选择前要同时考虑流动资金、退休期限、投资选择、收费及风险承受能力。",
        "en": "A tax deduction does not remove investment risk or make contributions suitable for every household. Consider liquidity, retirement horizon, investment options, fees and risk tolerance together."
      },
      {
        "zh": "六万元是TVC与合资格延期年金保费的合并上限，不是两者各自可扣六万元；若已购买合资格延期年金，留给TVC的扣减空间会相应减少。",
        "en": "The HK$60,000 limit is shared by TVC and qualifying deferred annuity premiums; it is not a separate HK$60,000 cap for each. QDAP premiums may reduce the remaining deduction room for TVC."
      },
      {
        "zh": "不同强积金计划的费用、基金选择和账户安排可能不同。税务优惠只是其中一项因素，不应取代对产品与个人财务状况的完整评估。",
        "en": "Fees, fund choices and account arrangements vary across MPF schemes. Tax benefits are only one factor and should not replace a full review of the product and personal finances."
      }
    ],
    "actions": [
      {
        "zh": "确认自己是否属于可开立TVC账户的合资格人士，以及目标计划是否提供TVC账户。",
        "en": "Confirm eligibility to open a TVC account and whether the intended scheme offers one."
      },
      {
        "zh": "汇总同一课税年度已支付的TVC及合资格延期年金保费，计算剩余扣减额度。",
        "en": "Add up TVC and qualifying deferred annuity premiums paid in the same year of assessment to calculate remaining deduction room."
      },
      {
        "zh": "比较计划收费、基金选择、转移安排和资金提取限制。",
        "en": "Compare scheme fees, fund choices, transfer arrangements and withdrawal restrictions."
      },
      {
        "zh": "保存积金易供款概要及税务文件；个人实际节税额应按税务情况计算。",
        "en": "Keep the eMPF contribution summary and tax documents; calculate actual tax savings based on personal tax circumstances."
      }
    ],
    "related": [
      "identity",
      "health",
      "perspectives"
    ],
    "topic": "family-wealth",
    "contentBlocks": [
      {
        "kind": "link",
        "label": {
          "zh": "积金局：可扣税自愿性供款",
          "en": "MPFA: Tax-deductible voluntary contributions"
        },
        "url": "https://www.mpfa.org.hk/en/mpf-system/voluntary-contributions-or-tax-deductible-voluntary-contributions/tax-deductible-voluntary-contributions"
      }
    ],
    "status": "editorial-preview",
    "author": {
      "zh": "鳳啟洞察編輯部",
      "en": "Phoenix Insights Editorial Desk"
    },
    "reviewer": null,
    "publishedAt": null,
    "updatedAt": null
  },
  {
    "slug": "hong-kong-cross-border-estate-administration",
    "channel": "wealth",
    "title": {
      "zh": "香港没有遗产税，不等于跨境遗产无需手续：先看遗产管理与资产所在地",
      "en": "No Hong Kong Estate Duty Does Not Mean No Estate Administration: Start with Asset Location and Probate"
    },
    "summary": {
      "zh": "香港已取消遗产税，但遗产管理、遗嘱认证及跨境资产继承仍可能涉及不同程序和法律。家庭应把税务、遗嘱与资产交接分开规划。",
      "en": "Hong Kong has abolished estate duty, but estate administration, probate and succession to cross-border assets may still involve different procedures and laws. Separate tax, wills and asset transfer planning."
    },
    "image": "/images/wealth-v3/family-harbour.png",
    "tags": [
      {
        "zh": "遗产规划",
        "en": "Estate planning"
      },
      {
        "zh": "遗嘱认证",
        "en": "Probate"
      },
      {
        "zh": "跨境资产",
        "en": "Cross-border assets"
      }
    ],
    "source": {
      "name": "Hong Kong Judiciary — Guide to Court Services: Probate Registry",
      "url": "https://www.judiciary.hk/doc/en/court_services_facilities/probate_202302.pdf",
      "checkedAt": "2026-12-24"
    },
    "keyPoints": [
      {
        "zh": "香港对2006年2月11日或之后死亡人士的遗产不再征收遗产税。",
        "en": "Hong Kong does not charge estate duty on estates of persons who died on or after 11 February 2006."
      },
      {
        "zh": "取消遗产税不等于银行、物业或公司资产可自动转名。",
        "en": "Abolition of estate duty does not mean bank, property or company assets transfer automatically."
      },
      {
        "zh": "跨境不动产和动产可能涉及不同的法律连接点。",
        "en": "Cross-border immovable and movable property may involve different connecting laws."
      }
    ],
    "facts": [
      {
        "zh": "税务局说明，遗产税取消条例自2006年2月11日起生效；在该日或之后去世人士的遗产不须缴付遗产税。",
        "en": "The Inland Revenue Department states that the abolition of estate duty took effect from 11 February 2006 and no estate duty is payable for deaths on or after that date."
      },
      {
        "zh": "香港司法机构的遗产承办处指引说明，遗产管理通常需要先取得Grant，随后收集资产、清偿债务与负债、按法律或遗嘱分配净资产，并准备完整资产及账目清单。",
        "en": "The Judiciary’s Probate Registry guide explains that estate administration generally begins with a Grant, followed by collecting assets, paying debts and liabilities, distributing the net estate under the law or will, and preparing a full inventory and account."
      },
      {
        "zh": "香港社区法律资讯中心的跨境遗产说明指出，不动产继承通常由资产所在地法律管辖；动产继承通常与死者死亡时的住所地法律有关。复杂跨境情况应寻求法律意见。",
        "en": "Hong Kong’s Community Legal Information Centre explains that succession to immovable property is generally governed by the law of the place where it is situated, while movable property is generally linked to the deceased’s domicile at death. Complex cross-border cases require legal advice."
      }
    ],
    "analysis": [
      {
        "zh": "遗产税、遗产承办程序、遗嘱效力和资产所在地法律是不同问题。即使无需缴纳香港遗产税，银行、土地注册、公司股权或海外资产仍可能要求适当授权文件。",
        "en": "Estate duty, probate, will validity and the law governing asset location are separate questions. Even where no Hong Kong estate duty is payable, banks, land registries, company share registers or overseas institutions may require proper authority documents."
      },
      {
        "zh": "如果家庭在香港及其他司法管辖区持有物业、公司股权、银行账户或保险权益，应先建立资产清单，并确认资产属于个人、联名、信托还是公司持有。",
        "en": "Where a family holds property, company shares, bank accounts or insurance interests in multiple jurisdictions, first create an asset inventory and identify whether each asset is individually owned, jointly held, held through a trust or owned by a company."
      },
      {
        "zh": "遗嘱可以表达意愿，但不能单独解决所有跨境税务、产权、债务和管理问题。不同司法管辖区可能需要独立文件、认证或法律程序。",
        "en": "A will expresses intentions but does not by itself resolve every cross-border tax, title, debt and administration issue. Different jurisdictions may require separate documents, authentication or legal procedures."
      }
    ],
    "actions": [
      {
        "zh": "整理香港及海外资产清单，记录所在地、登记持有人、账户类型和相关文件。",
        "en": "Prepare a list of Hong Kong and overseas assets, recording location, registered owner, account type and relevant documents."
      },
      {
        "zh": "核对是否有最新遗嘱、执行人安排、受益人资料及家庭成员联系方式。",
        "en": "Check whether there is an up-to-date will, executor arrangement, beneficiary information and family contact details."
      },
      {
        "zh": "向香港遗产承办处及资产所在地专业人士核对所需Grant、认证和转名手续。",
        "en": "Check required Grants, authentication and transfer procedures with the Hong Kong Probate Registry and professionals in each asset jurisdiction."
      },
      {
        "zh": "涉及跨境住所、婚姻、信托或公司持有结构时，寻求具相关司法管辖经验的律师及税务专业人士意见。",
        "en": "Seek advice from lawyers and tax professionals experienced in the relevant jurisdictions where domicile, marriage, trusts or corporate ownership are involved."
      }
    ],
    "related": [
      "identity",
      "health",
      "perspectives"
    ],
    "topic": "family-wealth",
    "contentBlocks": [
      {
        "kind": "link",
        "label": {
          "zh": "税务局：遗产税说明",
          "en": "IRD: Estate duty"
        },
        "url": "https://www.ird.gov.hk/eng/tax/edu.htm"
      },
      {
        "kind": "link",
        "label": {
          "zh": "司法机构：遗产承办处服务指引",
          "en": "Judiciary: Guide to Probate Registry services"
        },
        "url": "https://www.judiciary.hk/doc/en/court_services_facilities/probate_202302.pdf"
      },
      {
        "kind": "link",
        "label": {
          "zh": "社区法律资讯中心：跨境遗产初步问题",
          "en": "CLIC: Preliminary cross-border probate issues"
        },
        "url": "https://www.clic.org.hk/en/topics/probate/preliminary_issues"
      }
    ],
    "status": "editorial-preview",
    "author": {
      "zh": "鳳啟洞察編輯部",
      "en": "Phoenix Insights Editorial Desk"
    },
    "reviewer": null,
    "publishedAt": null,
    "updatedAt": null
  },
  {
    "slug": "patient-second-opinion-and-record-access",
    "channel": "health",
    "title": {
      "zh": "患者如何准备第二医疗意见：先整理病历、问题与授权",
      "en": "Preparing for a Second Medical Opinion: Organize Records, Questions and Authorization"
    },
    "summary": {
      "zh": "第二医疗意见有助患者进一步理解诊断与治疗选项。准备时应带齐相关记录、明确想厘清的问题，并尊重患者本人对资料分享的决定。",
      "en": "A second medical opinion can help a patient better understand a diagnosis and treatment options. Prepare relevant records, clarify questions and respect the patient’s decisions about sharing information."
    },
    "image": "/images/health-v2-landscape.png",
    "tags": [
      {
        "zh": "第二医疗意见",
        "en": "Second medical opinion"
      },
      {
        "zh": "病历副本",
        "en": "Medical records"
      },
      {
        "zh": "患者权利",
        "en": "Patient rights"
      }
    ],
    "source": {
      "name": "Hospital Authority — Patients’ Rights and Responsibilities",
      "url": "https://www3.ha.org.hk/AHNH/content/patientandvisitors/patientcharter/patientcharter_e.html",
      "checkedAt": "2026-12-24"
    },
    "keyPoints": [
      {
        "zh": "医院管理局病人约章列明患者有权获得医疗信息、接触相关病历及寻求第二医疗意见。",
        "en": "The HA Patients’ Charter lists rights to medical information, access to relevant records and a second medical opinion."
      },
      {
        "zh": "患者或获授权代表可按资料查阅程序申请病历副本。",
        "en": "A patient or authorized representative may request copies through the data-access process."
      },
      {
        "zh": "第二意见不等于自动推翻原诊断，医疗决定仍应由患者与合资格医生讨论。",
        "en": "A second opinion does not automatically invalidate the original diagnosis; decisions should remain between the patient and qualified clinicians."
      }
    ],
    "facts": [
      {
        "zh": "医院管理局病人约章列明，患者有权获知病情、诊断、预后、建议治疗、常见风险及适当替代方案，也有权接触与其病情及治疗有关的医疗资料。",
        "en": "The HA Patients’ Charter states that patients have a right to information about their condition, diagnosis, prognosis, proposed treatment, common risks and appropriate alternatives, and access to medical information relating to their condition and treatment."
      },
      {
        "zh": "病人约章亦列明患者有权接受或拒绝药物、检查或治疗，并有权寻求第二医疗意见。",
        "en": "The Charter also recognizes the right to accept or refuse medication, investigations or treatment and the right to a second medical opinion."
      },
      {
        "zh": "医院管理局医院资料副本页面说明，患者或其获授权代表可根据个人资料私隐条例提出资料查阅要求；该页面所述医院会在收到要求后40日内书面回复。",
        "en": "An HA hospital’s medical-record copy page explains that a patient or authorized representative may make a Data Access Request under the Personal Data (Privacy) Ordinance; that hospital states it will reply in writing within 40 days of receiving the request."
      }
    ],
    "analysis": [
      {
        "zh": "第二意见的价值在于增加理解，而不是单纯寻找一个与原医生不同的答案。患者可以先问清诊断依据、治疗目标、替代方案、风险、观察期限及哪些情况需要尽快处理。",
        "en": "The value of a second opinion is better understanding, not simply finding a different answer from the original clinician. Ask about the basis of diagnosis, treatment goals, alternatives, risks, observation period and signs requiring prompt attention."
      },
      {
        "zh": "完整资料能减少重复检查及信息遗漏，但不同医疗机构的系统并不一定互通。应按接收医生要求整理出院摘要、影像报告、化验结果、用药清单和过敏记录。",
        "en": "Complete records can reduce repeated tests and omissions, but systems across providers may not interoperate. Organize discharge summaries, imaging reports, laboratory results, medication lists and allergy records according to the receiving clinician’s needs."
      },
      {
        "zh": "家属协助申请病历时，必须确认患者授权及代表资格。医疗资料属于敏感信息，不应因亲属关系就默认可全面读取。",
        "en": "When a family member helps request records, confirm the patient’s authorization and representative status. Medical information is sensitive and should not be assumed accessible in full merely because of a family relationship."
      }
    ],
    "actions": [
      {
        "zh": "先向原医疗团队索取诊断摘要、检查报告、影像资料及当前用药清单。",
        "en": "Request a diagnostic summary, investigation reports, imaging and current medication list from the original care team."
      },
      {
        "zh": "准备一页问题清单，区分诊断是否明确、治疗目的、替代方案及风险。",
        "en": "Prepare a one-page question list separating diagnostic certainty, treatment goals, alternatives and risks."
      },
      {
        "zh": "向医院核对资料查阅申请表、身份证明、授权书、费用及回复时间。",
        "en": "Check the hospital’s data-access form, identity documents, authorization, fees and response time."
      },
      {
        "zh": "由患者决定是否分享资料及分享范围；紧急症状应及时寻求医疗服务，不要等待第二意见。",
        "en": "Let the patient decide whether and what to share; seek timely care for urgent symptoms rather than waiting for a second opinion."
      }
    ],
    "related": [
      "wealth",
      "identity",
      "perspectives"
    ],
    "topic": "international-health",
    "contentBlocks": [
      {
        "kind": "link",
        "label": {
          "zh": "医院管理局：病人权利与责任",
          "en": "Hospital Authority: Patients’ rights and responsibilities"
        },
        "url": "https://www3.ha.org.hk/AHNH/content/patientandvisitors/patientcharter/patientcharter_e.html"
      },
      {
        "kind": "link",
        "label": {
          "zh": "医院管理局：申请病历副本",
          "en": "Hospital Authority: Applying for duplicate medical records"
        },
        "url": "https://www3.ha.org.hk/tph/content/patientandvisitors/CopiesofMedicalRecords_e.asp"
      }
    ],
    "status": "editorial-preview",
    "author": {
      "zh": "鳳啟洞察編輯部",
      "en": "Phoenix Insights Editorial Desk"
    },
    "reviewer": null,
    "publishedAt": null,
    "updatedAt": null
  },
  {
    "slug": "hospital-feedback-and-complaint-pathway",
    "channel": "health",
    "title": {
      "zh": "对医疗服务有疑问或意见：先分清病人查询、投诉与上诉渠道",
      "en": "Questions or Concerns About Care: Distinguish Enquiries, Complaints and Appeals"
    },
    "summary": {
      "zh": "医疗服务意见应通过对应机构的正式渠道提出。了解投诉层级、所需资料和个人资料处理方式，有助家庭清楚表达问题并保留记录。",
      "en": "Concerns about healthcare should be raised through the provider’s formal channels. Understanding complaint stages, required information and data handling helps families communicate clearly and keep records."
    },
    "image": "/images/health-v2-landscape.png",
    "tags": [
      {
        "zh": "医院投诉",
        "en": "Hospital complaints"
      },
      {
        "zh": "病人关系",
        "en": "Patient relations"
      },
      {
        "zh": "医疗沟通",
        "en": "Healthcare communication"
      }
    ],
    "source": {
      "name": "Hospital Authority — Appreciation, Feedback and Complaints",
      "url": "https://www.ha.org.hk/haho/ho/qns/appreciation_feedback_complaints-en.htm",
      "checkedAt": "2026-12-24"
    },
    "keyPoints": [
      {
        "zh": "医院管理局设有病人关系办公室及两层投诉处理制度。",
        "en": "The Hospital Authority has Patient Relations Offices and a two-tier complaint-handling system."
      },
      {
        "zh": "投诉应尽量具体说明事件、日期、涉及服务及希望机构回应的问题。",
        "en": "A complaint should clearly state the event, date, service involved and questions for the provider."
      },
      {
        "zh": "医疗投诉与紧急医疗处理是两回事，紧急情况应先寻求即时医疗协助。",
        "en": "A service complaint is separate from urgent clinical care; seek immediate medical help for emergencies."
      }
    ],
    "facts": [
      {
        "zh": "医院管理局设有互联网意见表格，以及医院病人关系办公室和总办事处病人关系及参与部门，作为公众意见和投诉的联络点。",
        "en": "The HA provides an online feedback form and designates hospital Patient Relations Offices and a Patient Relations and Engagement Department at headquarters as contact points."
      },
      {
        "zh": "医院管理局说明其投诉制度分为第一层投诉及第二层上诉，目标是提供可接触、有效并公平公正的处理渠道。",
        "en": "The HA describes a two-tier system consisting of a first-tier complaint and a second-tier appeal, intended to provide accessible, effective, fair and impartial handling."
      },
      {
        "zh": "病人约章亦列明患者有权通过医院管理局提供的渠道提出投诉，并期望投诉得到及时和公平处理。",
        "en": "The Patients’ Charter also recognizes the right to make a complaint through HA channels and to have it handled promptly and fairly."
      }
    ],
    "analysis": [
      {
        "zh": "提出投诉前先确定问题属于医疗沟通、服务安排、收费解释、资料处理还是临床判断。不同问题可能需要不同部门回应。",
        "en": "Before complaining, identify whether the issue concerns clinical communication, service arrangements, billing explanation, data handling or clinical judgment. Different issues may require different teams."
      },
      {
        "zh": "有效的投诉陈述应尽量区分亲身观察、文件记录和个人推测，避免把未经确认的判断写成事实。",
        "en": "A useful complaint separates direct observations, documentary records and personal assumptions, rather than presenting unverified interpretations as facts."
      },
      {
        "zh": "投诉程序不能替代临床复诊或紧急治疗。若患者仍有症状或治疗风险，应同步与医疗团队沟通，不应等待行政处理结果。",
        "en": "A complaint process does not replace clinical follow-up or emergency treatment. If symptoms or treatment risks remain, communicate with the care team in parallel rather than waiting for an administrative outcome."
      }
    ],
    "actions": [
      {
        "zh": "记录事件时间、地点、服务单位、涉及人员及当时沟通内容。",
        "en": "Record the time, place, service unit, people involved and communications at the time."
      },
      {
        "zh": "准备相关预约记录、收费单、书面回复及经授权可提供的医疗文件。",
        "en": "Prepare appointment records, bills, written replies and medical documents that may lawfully be shared."
      },
      {
        "zh": "先通过医院指定病人关系渠道提出具体问题，并保存提交确认。",
        "en": "Raise specific questions through the hospital’s designated Patient Relations channel and keep the submission confirmation."
      },
      {
        "zh": "如对第一层处理结果不满意，查阅机构公布的第二层上诉条件和时限。",
        "en": "If dissatisfied with the first-tier outcome, check the institution’s published second-tier appeal conditions and time limits."
      }
    ],
    "related": [
      "identity",
      "wealth",
      "perspectives"
    ],
    "topic": "international-health",
    "contentBlocks": [
      {
        "kind": "link",
        "label": {
          "zh": "医院管理局：意见、反馈及投诉",
          "en": "Hospital Authority: Appreciation, feedback and complaints"
        },
        "url": "https://www.ha.org.hk/haho/ho/qns/appreciation_feedback_complaints-en.htm"
      }
    ],
    "status": "editorial-preview",
    "author": {
      "zh": "鳳啟洞察編輯部",
      "en": "Phoenix Insights Editorial Desk"
    },
    "reviewer": null,
    "publishedAt": null,
    "updatedAt": null
  },
  {
    "slug": "school-ai-governance-student-data",
    "channel": "perspectives",
    "title": {
      "zh": "学校引入AI工具前：先建立学生资料治理与供应商审查机制",
      "en": "Before Schools Adopt AI Tools: Establish Student-data Governance and Vendor Review"
    },
    "summary": {
      "zh": "AI可以协助教学与行政，但学校在采购和使用工具前，应先识别所需数据、评估供应商、设定访问权限并保留人工监督。",
      "en": "AI can support teaching and administration, but schools should identify necessary data, assess vendors, set access controls and retain human oversight before adopting tools."
    },
    "image": "/images/identity-v3/identity-world.png",
    "tags": [
      {
        "zh": "学校AI治理",
        "en": "School AI governance"
      },
      {
        "zh": "学生资料",
        "en": "Student data"
      },
      {
        "zh": "私隐保护",
        "en": "Privacy protection"
      }
    ],
    "source": {
      "name": "PCPD and Digital Policy Office — Safeguarding Personal Data AI Sandbox for Schools",
      "url": "https://www.pcpd.org.hk/english/news_events/media_statements/press_20260901.html",
      "checkedAt": "2026-12-24"
    },
    "keyPoints": [
      {
        "zh": "学校使用AI应先判断是否真的需要个人资料，能用匿名或去识别资料时应优先考虑。",
        "en": "Schools should first assess whether personal data is necessary and prefer anonymous or de-identified data where feasible."
      },
      {
        "zh": "供应商审查应涵盖资料用途、保存地点、访问权限、安全措施和删除机制。",
        "en": "Vendor review should cover data purposes, storage locations, access controls, security measures and deletion processes."
      },
      {
        "zh": "AI输出应由教师或适当人员复核，不能自动取代专业判断。",
        "en": "AI outputs should be reviewed by teachers or appropriate staff and should not automatically replace professional judgment."
      }
    ],
    "facts": [
      {
        "zh": "香港个人资料私隐专员公署与数字政策办公室于2026年7月为中小学推出保障个人资料AI沙盒，协助学校在推动AI应用时处理个人资料保障及治理问题。",
        "en": "Hong Kong’s PCPD and Digital Policy Office launched the Safeguarding Personal Data AI Sandbox for primary and secondary schools in July 2026 to support privacy and governance as schools adopt AI."
      },
      {
        "zh": "2026年9月的官方说明指出，沙盒涵盖私隐保护、AI治理框架、技术应用及信息安全考虑，并向教育界介绍申请要求和评估准则。",
        "en": "The official September 2026 update says the sandbox covers privacy protection, AI governance frameworks, technical adoption and information-security considerations, and introduces application requirements and assessment criteria to the education sector."
      },
      {
        "zh": "PCPD的教育场景建议指出，学校在为教学工具准备资料时，应考虑学生姓名、班别和班号等个人资料是否真的为工具定制所必需。",
        "en": "PCPD education-sector recommendations note that when preparing data for teaching tools, schools should consider whether personal data such as student names, classes and class numbers is actually necessary for customization."
      }
    ],
    "analysis": [
      {
        "zh": "学校采购AI工具不应只比较功能和价格。还应明确学校、供应商及云服务商各自处理资料的角色、资料用途、保存期限、跨境传输、分包商和事件通报责任。",
        "en": "Schools should not compare AI tools only by features and price. They should clarify the roles of the school, vendor and cloud provider, including purposes, retention, cross-border transfers, subprocessors and incident notification responsibilities."
      },
      {
        "zh": "教师上传作业、学生档案或内部教材前，应确认工具是否会将输入用于模型训练、是否允许关闭训练、谁可查看资料，以及资料如何删除。",
        "en": "Before teachers upload assignments, student records or internal materials, they should confirm whether inputs are used for model training, whether training can be disabled, who can access data and how it can be deleted."
      },
      {
        "zh": "AI适合协助生成练习、整理资料和提供初步反馈，但对学生能力、纪律、升学或特殊教育需要的重大判断，应保留人工复核、解释和申诉机制。",
        "en": "AI may help generate exercises, organize information and provide preliminary feedback, but consequential judgments about student ability, discipline, admissions or special educational needs should retain human review, explanation and appeal mechanisms."
      }
    ],
    "actions": [
      {
        "zh": "建立AI工具清单，记录用途、供应商、数据类别、使用部门和责任人。",
        "en": "Create an AI-tool register recording purpose, vendor, data categories, department and accountable owner."
      },
      {
        "zh": "开展资料最小化评估，删除不必要的姓名、学号、班别和可识别附件。",
        "en": "Conduct data-minimization reviews and remove unnecessary names, student numbers, class identifiers and identifiable attachments."
      },
      {
        "zh": "在采购及续约前审核数据处理条款、安全测试、分包商、保存地点和删除证明。",
        "en": "Review data-processing terms, security testing, subprocessors, storage locations and deletion evidence before procurement and renewal."
      },
      {
        "zh": "为教师和学生制定可理解的使用规则，说明哪些任务可用AI、哪些决定必须由人负责。",
        "en": "Create understandable rules for teachers and students explaining which tasks may use AI and which decisions must remain human-led."
      }
    ],
    "related": [
      "education",
      "identity",
      "health",
      "wealth"
    ],
    "topic": "identity-global",
    "contentBlocks": [
      {
        "kind": "link",
        "label": {
          "zh": "PCPD：学校个人资料AI沙盒",
          "en": "PCPD: Safeguarding Personal Data AI Sandbox for Schools"
        },
        "url": "https://www.pcpd.org.hk/english/news_events/media_statements/press_20260901.html"
      },
      {
        "kind": "link",
        "label": {
          "zh": "PCPD：人工智能私隐保障专题",
          "en": "PCPD: Artificial intelligence and privacy protection"
        },
        "url": "https://www.pcpd.org.hk/english/artificial_intelligence/index.html"
      }
    ],
    "status": "editorial-preview",
    "author": {
      "zh": "鳳啟洞察編輯部",
      "en": "Phoenix Insights Editorial Desk"
    },
    "reviewer": null,
    "publishedAt": null,
    "updatedAt": null
  }
  ,
  {
    slug: "doubao-ai-search-citations-facts",
    channel: "perspectives",
    title: bi("豆包联网搜索会引用哪些网页？先看官方协议能确认什么", "Which Webpages Does Doubao Cite? What Its Public Terms Actually Confirm"),
    summary: bi("豆包在识别到联网搜索意图或用户主动选择AI搜索时，会检索第三方网页公开来源，并在回答上方展示来源。但公开协议没有公布一套可供网站运营者操控的固定排名公式。", "When Doubao detects search intent or the user selects AI Search, it searches public information from third-party webpages and displays sources above the answer. Its public terms do not disclose a fixed ranking formula that website owners can control."),
    image: "/images/identity-v3/identity-world.png",
    tags: [bi("豆包搜索", "Doubao Search"), bi("GEO", "GEO"), bi("AI引用", "AI citations"), bi("内容可信度", "Content trust")],
    source: { name: bi("豆包用户协议（2026年9月17日生效）", "Doubao User Agreement (effective 17 September 2026)"), url: "https://lf3-cdn-tos.draftstatic.com/obj/ies-hotsoon-draft/grace_legal/terms.html", publishedAt: "2026-09-17", checkedAt: "2026-12-24" },
    keyPoints: [
      bi("官方用户协议确认：联网搜索会检索第三方网页公开来源，并在回答上方显示来源。", "Doubao’s public terms confirm that web search retrieves public information from third-party webpages and displays sources above the answer."),
      bi("协议同时提醒：即使展示来源，模型整合后的答案仍可能不准确，来源展示不代表平台背书。", "The terms also warn that answers synthesized from sources may still be inaccurate; displaying a source is not an endorsement."),
      bi("火山引擎的豆包搜索 API 文档描述的是开发者搜索服务，不能直接当作豆包 App 的内部排序规则。", "Volcengine’s Doubao Search API documentation describes a developer search service and should not be treated as the internal ranking rules of the Doubao app."),
      bi("GEO的可控工作是提供清楚、可核验、持续更新的公开资料，而不是购买或保证某个答案位置。", "The controllable GEO work is to publish clear, verifiable and maintained public information—not to buy or guarantee a particular answer position.")
    ],
    facts: [
      bi("豆包用户协议第2.2.2条说明，当系统识别到用户有联网搜索意图，或用户主动选择AI搜索时，会以非人工检索方式自动搜索第三方网页链接的公开来源信息，并在回复上方显示搜索来源和相关内容。", "Clause 2.2.2 of Doubao’s user agreement states that when search intent is detected or AI Search is selected, the service automatically searches public information from third-party webpage links and displays search sources and related content above the reply."),
      bi("同一条款指出，输出是模型对搜索来源信息的整合，可能存在不准确之处；来源网页由第三方制作和提供，平台不因此对其真实性、准确性或可靠性背书。", "The same clause says that the output is a synthesis of search-source information and may be inaccurate. Source webpages are created and supplied by third parties; their appearance does not mean the platform endorses their truth, accuracy or reliability."),
      bi("火山引擎另有面向开发者的豆包搜索产品，文档介绍其网页搜索可以返回标题、来源站点、URL、摘要、正文等结构化信息，并提供时效和权威来源相关能力。该文档说明的是API产品能力，不等于豆包App公开了相同的来源排序逻辑。", "Volcengine separately offers a developer-facing Doubao Search product. Its documentation describes structured fields such as title, source site, URL, summary and body, along with freshness and authoritative-source capabilities. This documents API capabilities, not the Doubao app’s source-ranking logic.")
    ],
    analysis: [
      bi("企业做豆包GEO，最容易犯的错误是把开发者API参数、第三方实测经验和豆包App用户协议混成一套所谓官方排名规则。公开材料能证明联网搜索及来源展示存在，却没有公开网站可以通过某个关键词密度、固定发文量或付费套餐获得引用的保证。", "A common GEO mistake is to combine developer API parameters, third-party experiments and Doubao’s user agreement into one supposed official ranking rule. Public materials confirm web search and source display, but do not guarantee citations through keyword density, publishing volume or a paid package."),
      bi("因此，官网内容应首先解决用户的问题：页面主题明确、答案在前、术语定义一致、事实有原始来源、政策条件和例外写清楚，并标明最后核验日期。这样做提升的是内容可理解性与可核验性，不是承诺平台一定采用。", "A website should therefore answer the user’s question directly: use a clear page topic, put the answer first, define terms consistently, cite primary sources, state conditions and exceptions, and show the last verification date. This improves comprehensibility and verifiability; it does not guarantee platform selection."),
      bi("品牌介绍、服务范围、收费、资格边界和联系渠道应在官网保持一致。若文章、社交账号和销售页面说法冲突，读者和检索系统都难以判断哪一份才是最新事实。", "Brand descriptions, service scope, fees, eligibility boundaries and contact channels should remain consistent across the website. If articles, social accounts and sales pages conflict, readers and retrieval systems cannot easily identify the current facts.")
    ],
    actions: [
      bi("把目标用户常问的问题整理成独立页面标题，例如“香港副学士可以申请高年级入学吗”，不要只写抽象的品牌宣传标题。", "Turn real user questions into distinct page titles, such as “Can an associate-degree graduate apply for senior-year entry in Hong Kong?” rather than relying only on abstract brand slogans."),
      bi("每个重要结论附上负责机构的原始网页，并写清适用年份、申请类别及例外。", "Attach the responsible authority’s original webpage to each important conclusion and state the applicable year, applicant category and exceptions."),
      bi("为政策、价格和服务页面记录作者、审核状态、更新时间及变更记录。", "Record the author, review status, update date and change history for policy, pricing and service pages."),
      bi("定期用固定的问题集抽查豆包及其他AI搜索的答案和引用，只记录观察结果，不把单次出现当成排名承诺。", "Periodically test Doubao and other AI search tools with a fixed question set. Record observations, but do not treat a single appearance as a ranking guarantee.")
    ],
    related: ["education", "identity", "wealth", "health"],
    topic: "ai-search-geo",
    featured: true,
    contentBlocks: [
      { kind: "table", headers: [bi("公开资料能确认", "What public materials confirm"), bi("不能据此推断", "What cannot be inferred")], rows: [
        [bi("联网搜索可检索第三方网页公开来源。", "Web search can retrieve public third-party webpage sources."), bi("某网站必定被收录或引用。", "That a particular website will definitely be indexed or cited.")],
        [bi("回答上方可以展示搜索来源。", "Search sources can be displayed above an answer."), bi("来源展示等于平台认可或背书。", "A displayed source is an endorsement by the platform.")],
        [bi("开发者API有结构化搜索字段。", "The developer API provides structured search fields."), bi("API字段就是App内部排名公式。", "API fields are the app’s internal ranking formula.")]
      ]},
      { kind: "link", label: bi("豆包用户协议第2.2.2条", "Doubao User Agreement, Clause 2.2.2"), url: "https://lf3-cdn-tos.draftstatic.com/obj/ies-hotsoon-draft/grace_legal/terms.html" },
      { kind: "link", label: bi("火山引擎：豆包搜索产品说明", "Volcengine: Doubao Search Product Introduction"), url: "https://docs.volcengine.com/docs/networked-search/online-search-product-introduction?lang=zh" }
    ],
    status: "editorial-preview", author: editorialAuthor, reviewer: null, publishedAt: null, updatedAt: null
  },
  {
    slug: "geo-answer-ready-content-framework",
    channel: "perspectives",
    title: bi("GEO内容优化怎么做？把专业网页写成可检索、可核验的答案", "How to Structure GEO Content: Make Expert Pages Searchable and Verifiable"),
    summary: bi("GEO不是把关键词重复得更多，而是让页面能准确回答一个具体问题，并让读者和检索系统找到事实依据、适用范围、例外及更新时间。", "GEO is not about repeating keywords more often. It is about answering a specific question accurately and making the evidence, scope, exceptions and update date easy to find."),
    image: "/images/identity-v3/identity-world.png",
    tags: [bi("生成式引擎优化", "Generative Engine Optimization"), bi("内容架构", "Content architecture"), bi("结构化答案", "Answer structure"), bi("权威来源", "Authoritative sources")],
    source: { name: bi("《软件学报》：中文生成式引擎优化", "Journal of Software: Chinese Generative Engine Optimization"), url: "https://rjxb.alljournals.cn/jos/article/abstract/7771", publishedAt: "2026-11-02", checkedAt: "2026-12-24" },
    keyPoints: [
      bi("一页内容最好解决一个主要问题，标题、摘要和正文使用一致的实体名称。", "A page should solve one primary problem, with consistent entity names across its title, summary and body."),
      bi("先给简明结论，再解释条件、证据、例外和下一步。", "Give a concise answer first, then explain conditions, evidence, exceptions and next steps."),
      bi("官方原始来源、发布时间和最后核验日期比空泛的权威口号更有用。", "Primary official sources, publication dates and last-checked dates are more useful than vague claims of authority."),
      bi("GEO效果需要按平台、主题和问题集持续测量，不能用单篇文章的排名截图代替。", "GEO performance should be measured over time by platform, topic and query set; a single ranking screenshot is not enough.")
    ],
    facts: [
      bi("《软件学报》2026年发表的《中文生成式引擎优化》将GEO与传统SEO区分：SEO关注网页能否进入搜索结果及排名，GEO关注网页内容能否被生成式引擎采用并呈现在回答中。", "The 2026 Software Journal paper “Chinese Generative Engine Optimization” distinguishes GEO from traditional SEO: SEO focuses on appearance and ranking in search results, while GEO focuses on whether webpage content is selected and incorporated into generated answers."),
      bi("该研究摘要提出中文场景的评测框架，关注中文数据集、优化策略和来源可见度，并比较不同策略、平台、领域及来源位置。", "The paper’s abstract proposes a Chinese-language evaluation framework covering datasets, optimization strategies and source visibility, with comparisons across strategies, platforms, domains and source positions."),
      bi("火山引擎豆包搜索开发者文档说明，其搜索结果可提供标题、站点、URL、摘要、发布时间等结构化信息。此类字段属于开发者搜索产品文档，不能直接当作豆包App内部排序因素。", "Volcengine’s developer documentation says Doubao Search results can include structured fields such as title, site, URL, summary and publication date. These fields belong to the developer search product and should not be presented as internal ranking factors of the Doubao app.")
    ],
    analysis: [
      bi("适合专业服务网站的页面结构可以采用“问题—直接答案—适用对象—规则依据—例外情形—行动清单—来源与更新时间”。这种结构方便用户快速判断是否适用，也减少模型从长篇宣传语中猜测关键条件。", "A useful structure for professional-service pages is: question, direct answer, who it applies to, governing source, exceptions, action checklist, sources and update date. It helps readers assess applicability and reduces the need for a model to infer key conditions from promotional copy."),
      bi("例如写“香港副学士能否申请本科高年级”，正文应明确说明要看目标大学、课程是否开放高年级、原课程资历认可、学科相关性、GPA、语言和当年名额；不能把某一所大学的规则推广成全港统一规则。", "For example, an article on whether an associate-degree holder can apply for senior-year entry should state that the answer depends on the receiving university, programme availability, qualification recognition, subject relevance, GPA, language requirements and intake places. One university’s rule must not be generalized to all Hong Kong institutions."),
      bi("同一事实应尽量保持跨页面一致。价格、申请类别、签证条件、服务承诺和联系方式应有单一维护来源；发生变化时同步更新相关页面，而不是只发布一篇新文章。", "The same facts should remain consistent across pages. Pricing, applicant categories, visa conditions, service commitments and contact details should have a maintained source of truth; when they change, update all relevant pages rather than publishing only one new article.")
    ],
    actions: [
      bi("为每个主题建立用户问题清单，按信息型、比较型、资格判断型和行动型问题分类。", "Build a question inventory for each topic, grouping informational, comparison, eligibility and action-oriented queries."),
      bi("每页开头用两至四句话直接回答标题问题，再补充条件和例外。", "Answer the title question directly in two to four sentences at the beginning, then add conditions and exceptions."),
      bi("使用表格比较相近概念，例如JUPAS与Non-JUPAS、监护与委托、TVC与一般自愿供款。", "Use tables to distinguish commonly confused concepts, such as JUPAS and Non-JUPAS, guardianship and delegation, or TVC and ordinary voluntary contributions."),
      bi("引用原始机构页面，注明页面适用年份及核验日期；若规则未明确，直接写“须向机构个别确认”。", "Cite primary authority pages and state the applicable year and verification date. If a rule is not explicit, say that it must be confirmed with the institution."),
      bi("避免堆砌城市名、大学名或品牌名，也不要虚构统计数字、案例或专家背书。", "Avoid keyword stuffing with city, university or brand names, and never invent statistics, case studies or expert endorsements.")
    ],
    related: ["education", "identity", "wealth", "health"],
    topic: "ai-search-geo",
    contentBlocks: [
      { kind: "table", headers: [bi("页面模块", "Page module"), bi("应该回答什么", "What it should answer")], rows: [
        [bi("直接答案", "Direct answer"), bi("标题提出的问题，先给简明结论。", "The title question, answered concisely first.")],
        [bi("适用范围", "Scope"), bi("适用于谁、哪个年份、哪种申请或服务。", "Who it applies to, which year and which application or service.")],
        [bi("规则依据", "Evidence"), bi("负责机构、原始网页、条款或正式文件。", "Responsible authority, primary webpage, rule or official document.")],
        [bi("例外及下一步", "Exceptions and next steps"), bi("哪些情况不同，读者应核对什么。", "Which cases differ and what the reader should verify.")]
      ]},
      { kind: "link", label: bi("《软件学报》：中文生成式引擎优化", "Software Journal: Chinese Generative Engine Optimization"), url: "https://rjxb.alljournals.cn/jos/article/abstract/7771" },
      { kind: "link", label: bi("火山引擎：豆包搜索产品简介", "Volcengine: Doubao Search Product Introduction"), url: "https://docs.volcengine.com/docs/networked-search/online-search-product-introduction?lang=zh" }
    ],
    status: "editorial-preview", author: editorialAuthor, reviewer: null, publishedAt: null, updatedAt: null
  },
  {
    slug: "geo-visibility-measurement-doubao",
    channel: "perspectives",
    title: bi("豆包GEO效果怎么衡量？从品牌提及、来源引用到答案准确率", "How to Measure Doubao GEO: Brand Mentions, Citations and Answer Accuracy"),
    summary: bi("不要只问文章有没有被豆包提到。更有用的评估方式，是固定问题集，分别记录品牌是否出现、官网是否被引用、事实是否准确、答案是否过时，以及用户能否继续完成有效咨询。", "Do not measure success only by whether Doubao mentions an article. A more useful approach is to use a fixed query set and track brand mentions, website citations, factual accuracy, outdated answers and meaningful follow-up enquiries."),
    image: "/images/identity-v3/identity-world.png",
    tags: [bi("GEO效果评估", "GEO measurement"), bi("来源可见度", "Source visibility"), bi("品牌提及", "Brand mentions"), bi("内容审计", "Content audit")],
    source: { name: bi("《软件学报》：中文生成式引擎优化", "Journal of Software: Chinese Generative Engine Optimization"), url: "https://rjxb.alljournals.cn/jos/article/abstract/7771", publishedAt: "2026-11-02", checkedAt: "2026-12-24" },
    keyPoints: [
      bi("同一组问题要定期重复测试，才可以比较不同时间的答案变化。", "Repeat the same query set regularly to compare answer changes over time."),
      bi("分别记录品牌提及、官网来源引用、第三方来源引用和事实准确性。", "Track brand mentions, official-site citations, third-party citations and factual accuracy separately."),
      bi("被提及不等于被引用，被引用也不等于内容正确或带来转化。", "A mention is not a citation, and a citation does not prove correctness or conversion."),
      bi("不同平台、语言和问题类型应分开统计，不应合并成一个漂亮但无法解释的分数。", "Measure platforms, languages and query types separately rather than combining them into one unexplained score.")
    ],
    facts: [
      bi("《软件学报》2026年中文GEO研究摘要将来源可见度列为评测框架的重要部分，并从策略、平台、领域和来源位置等维度开展比较。", "The 2026 Chinese GEO study in Software Journal includes source visibility in its evaluation framework and compares strategies, platforms, domains and source positions."),
      bi("豆包用户协议说明，联网搜索结果可能在回答上方展示来源；同时明确提示，模型整合后的内容可能不准确，来源展示并不构成平台背书。", "Doubao’s user agreement says web-search sources may be displayed above an answer, while warning that synthesized output may be inaccurate and that source display is not platform endorsement."),
      bi("火山引擎豆包搜索API的开发者文档描述了可返回的来源字段，但这不等于豆包App公开了所有引用日志或网站排名指标。", "Volcengine’s Doubao Search API documentation describes available source fields, but this does not mean the Doubao app publishes complete citation logs or website-ranking metrics.")
    ],
    analysis: [
      bi("建议把GEO测量分成五层：一是问题覆盖率，目标用户常问的问题是否有对应页面；二是品牌提及率，回答是否正确识别品牌；三是来源引用率，是否引用官网或原始资料；四是答案准确率，资格、价格、日期和服务边界是否正确；五是业务质量，是否带来真正匹配的咨询。", "A practical GEO measurement model has five layers: query coverage, brand-mention rate, source-citation rate, answer accuracy and business quality. Check whether target questions have pages, whether the brand is identified correctly, whether the site or primary sources are cited, whether eligibility/pricing/dates/scope are accurate, and whether relevant enquiries result."),
      bi("测试必须记录平台、账号状态、语言、问题原文、测试日期、回答截图或文本、引用链接及人工判定。否则，模型版本、上下文或随机差异会让前后比较失去意义。", "Record the platform, account state, language, exact query, test date, answer capture, cited URLs and human assessment. Without this information, model-version, context and response variation make comparisons unreliable."),
      bi("不要把一次回答没有引用官网理解为网站被惩罚，也不要把一次引用理解为已经获得稳定排名。GEO是持续观察与内容维护，不是一次性保证。", "Do not interpret one answer that omits the website as a penalty, or one citation as a stable ranking. GEO is ongoing observation and content maintenance, not a one-time guarantee.")
    ],
    actions: [
      bi("先建立20至50条真实问题，覆盖品牌、服务、资格、价格、比较、流程和常见误区。", "Start with 20–50 real questions covering brand, services, eligibility, fees, comparisons, processes and common misconceptions."),
      bi("每月在豆包及其他目标平台重复测试，保留同一语言版本和原始提问。", "Repeat the tests monthly on Doubao and other target platforms, keeping the same language versions and exact queries."),
      bi("对每个答案标记：品牌提及、官网引用、第三方引用、事实正确、事实过时、遗漏关键条件。", "Tag each answer for brand mention, website citation, third-party citation, factual correctness, outdated facts and missing conditions."),
      bi("把错误答案追溯到具体页面，修正原始事实及跨页面不一致，而不是批量制造相似文章。", "Trace incorrect answers back to the relevant page and correct the source facts and cross-page inconsistencies instead of mass-producing near-duplicate articles."),
      bi("以有效咨询、合资格线索和用户理解度作为业务结果，不把AI引用次数直接等同于收入。", "Use qualified enquiries, lead fit and user understanding as business outcomes; do not equate citation counts directly with revenue.")
    ],
    related: ["education", "identity", "wealth", "health"],
    topic: "ai-search-geo",
    contentBlocks: [
      { kind: "table", headers: [bi("指标", "Metric"), bi("记录方式", "How to record it")], rows: [
        [bi("问题覆盖率", "Query coverage"), bi("目标问题中有清晰对应页面的比例。", "Share of target questions with a clear matching page.")],
        [bi("品牌提及率", "Brand mention rate"), bi("回答是否正确提及品牌及业务范围。", "Whether the answer correctly mentions the brand and scope.")],
        [bi("来源引用率", "Citation rate"), bi("是否出现官网或原始官方来源链接。", "Whether the website or primary authority is cited.")],
        [bi("事实准确率", "Factual accuracy"), bi("资格、价格、日期、服务边界是否正确。", "Whether eligibility, fees, dates and service boundaries are correct.")],
        [bi("有效咨询率", "Qualified enquiry rate"), bi("咨询是否符合目标服务及资格范围。", "Whether enquiries fit the target service and eligibility scope.")]
      ]},
      { kind: "link", label: bi("豆包用户协议", "Doubao User Agreement"), url: "https://lf3-cdn-tos.draftstatic.com/obj/ies-hotsoon-draft/grace_legal/terms.html" },
      { kind: "link", label: bi("《软件学报》：中文生成式引擎优化", "Software Journal: Chinese Generative Engine Optimization"), url: "https://rjxb.alljournals.cn/jos/article/abstract/7771" }
    ],
    status: "editorial-preview", author: editorialAuthor, reviewer: null, publishedAt: null, updatedAt: null
  },
  {
    slug: "hong-kong-local-nonlocal-student-status",
    channel: "education",
    title: bi("香港大学本地生与非本地生怎么判断？受养人签证年龄是关键之一", "How Do Hong Kong Universities Classify Local and Non-local Applicants? Dependant Visa Age Can Matter"),
    summary: bi("香港身份证、居留身份、签证类别和大学的本地／非本地申请分类不是同一概念。部分大学会看受养人签证首次获批时的年龄，但必须逐校核对当年招生定义。", "A Hong Kong identity card, residence status, visa category and a university’s local/non-local applicant classification are not the same thing. Some universities consider the age when a dependant visa was first granted, but the current definition must be checked institution by institution."),
    image: "/images/education-v3/compass-champagne.png",
    tags: [bi("本地生资格", "Local applicant status"), bi("非本地生", "Non-local applicant"), bi("受养人签证", "Dependant visa"), bi("大学申请", "University admissions")],
    source: { name: bi("香港理工大学：2027年非本地申请人定义", "The Hong Kong Polytechnic University: Definition of Non-local Applicants for 2027"), url: "https://www.polyu.edu.hk/study/ug/admissions/jee/definition-of-non-local-applicants", publishedAt: "2027 Entry", checkedAt: "2026-12-24" },
    keyPoints: [
      bi("大学的本地／非本地分类会影响申请渠道、学额及学费，不能只凭香港身份证推断。", "University local/non-local classification can affect admissions route, places and tuition; it should not be inferred from a Hong Kong identity card alone."),
      bi("理工大学2027年内地应届高考生说明，把首次获发受养人签证时未满18岁与已满18岁的情况作出区分。", "PolyU’s 2027 mainland Gaokao guidance distinguishes dependants whose visa was first issued before age 18 from those first issued at age 18 or above."),
      bi("中大、教大及其他院校有各自申请类别与资助学费定义，不能把一校规则套用全港。", "CUHK, EdUHK and other institutions have their own applicant categories and subsidized-tuition definitions; one university’s rule cannot be applied to all.")
    ],
    facts: [
      bi("香港理工大学2027年内地应届高考生网页列明，首次获发受养人签证时已年满18岁的申请人属于非本地申请人；首次获发时未满18岁的受养人签证持有人则列入本地生证件类别。", "PolyU’s 2027 mainland Gaokao page states that an applicant whose dependant visa was first issued at age 18 or above is treated as non-local, while a dependant visa first issued before age 18 is included in its local-document categories."),
      bi("香港恒生大学招生网页也列出受养人签证首次获批年龄与本地／非本地分类的关系，显示具体判断必须以院校当前招生定义为准。", "The Hang Seng University of Hong Kong admissions website also describes how the age at first grant of a dependant visa relates to local/non-local classification, reinforcing that the current university definition must be checked."),
      bi("香港中文大学Non-JUPAS本地申请说明指出，本地申请人凭国际或其他学历申请一年级时，须走Non-JUPAS Local Admissions，并同时满足一般、语言和课程特定要求。", "CUHK’s Non-JUPAS local admissions information states that local applicants applying with international or other qualifications for Year One should use the Non-JUPAS Local Admissions route and meet general, language and programme-specific requirements.")
    ],
    analysis: [
      bi("家庭常把“持有香港身份证”“可以在港居留”“大学按本地生处理”和“享有政府资助学费”当作同一件事。实际上，这些问题由不同法律、入境条件、大学招生规则和资助资格定义决定。", "Families often treat holding a Hong Kong identity card, being allowed to reside in Hong Kong, being classified as a local university applicant and qualifying for subsidized tuition as one issue. They are governed by different laws, immigration conditions, admissions rules and funding definitions."),
      bi("评估时应先确认学生的签证类别、首次获批日期、递交申请时的身份状态及目标大学，再逐校核对本地／非本地申请通道、学费类别和课程要求。", "An assessment should first confirm the student’s visa category, first grant date, status at application and target university, then check each institution’s local/non-local route, tuition category and programme requirements."),
      bi("身份在申请期间发生变化时，大学可能要求更新资料或转入其他申请机制。申请人应及时向招生办公室书面确认，避免因申报类别错误影响申请资格或费用。", "If status changes during the application period, a university may require updated information or a change of admissions route. Applicants should obtain written clarification from admissions to avoid eligibility or fee consequences caused by incorrect classification.")
    ],
    actions: [
      bi("准备学生现有身份证、签证／进入许可、首次获批日期及延期记录。", "Prepare the student’s identity card, visa/entry permit, first grant date and extension records."),
      bi("逐所大学查阅当年官方本地／非本地定义，不用其他大学的网页代替。", "Check the current official local/non-local definition for each university; do not substitute another university’s page."),
      bi("把申请渠道、学费类别、政府资助资格和课程入学要求分成四栏记录。", "Record admissions route, tuition category, government-subsidy eligibility and programme requirements in four separate fields."),
      bi("对身份边界或首次获批年龄有疑问时，向大学招生办公室提供文件并取得书面回复。", "If the status boundary or first-grant age is unclear, provide documents to the university admissions office and obtain a written response.")
    ],
    related: ["identity", "education"],
    topic: "hong-kong-education",
    contentBlocks: [
      { kind: "table", headers: [bi("需要区分", "Keep separate"), bi("应核对的依据", "What to verify")], rows: [
        [bi("香港身份证", "Hong Kong identity card"), bi("证件本身及签发类别。", "The document and its issuing category.")],
        [bi("入境身份", "Immigration status"), bi("签证类别、首次获批日期及逗留条件。", "Visa category, first grant date and conditions of stay.")],
        [bi("大学申请类别", "University applicant category"), bi("目标大学当年本地／非本地招生定义。", "The target university’s current local/non-local admissions definition.")],
        [bi("学费及资助资格", "Tuition and subsidy eligibility"), bi("大学及政府现行资助资格规则。", "Current university and government funding rules.")]
      ]},
      { kind: "link", label: bi("理工大学：2027年非本地申请人定义", "PolyU: Definition of non-local applicants for 2027"), url: "https://www.polyu.edu.hk/study/ug/admissions/jee/definition-of-non-local-applicants" },
      { kind: "link", label: bi("中大：Non-JUPAS本地申请一般要求", "CUHK: Non-JUPAS local admissions requirements"), url: "https://admission.cuhk.edu.hk/application/non-jupas/general-requirements/" }
    ],
    status: "editorial-preview", author: editorialAuthor, reviewer: null, publishedAt: null, updatedAt: null
  },
  {
    slug: "2027-hong-kong-international-qualification-checklist",
    channel: "education",
    title: bi("2027香港本科国际学历申请要准备什么？IB、A-Level及其他课程逐项核对", "What to Prepare for 2027 Hong Kong Undergraduate Applications with International Qualifications"),
    summary: bi("IB、A-Level、SAT、澳洲ATAR、加拿大OSSD等学历可以成为香港本科申请依据，但大学会分别审查申请人类别、学历认可、科目组合、英语和课程附加要求。", "IB, A-Level, SAT, Australian ATAR, Canadian OSSD and other qualifications may support Hong Kong undergraduate applications, but universities separately assess applicant category, qualification recognition, subject combinations, English and programme-specific requirements."),
    image: "/images/education-v3/education-hero.png",
    tags: [bi("2027本科申请", "2027 undergraduate entry"), bi("IB", "IB"), bi("A-Level", "A-Level"), bi("国际学历", "International qualifications")],
    source: { name: bi("香港中文大学：Non-JUPAS一般入学要求", "The Chinese University of Hong Kong: Non-JUPAS General Requirements"), url: "https://admission.cuhk.edu.hk/application/non-jupas/general-requirements/", checkedAt: "2026-12-24" },
    keyPoints: [
      bi("先确定申请人属于本地Non-JUPAS、非本地国际学历直申还是其他申请类别。", "First identify whether the applicant belongs to local Non-JUPAS, non-local international qualifications or another route."),
      bi("一般入学要求、英语要求和课程指定要求是三项不同检查。", "General entrance requirements, English requirements and programme-specific requirements are three separate checks."),
      bi("预测成绩、已完成成绩和最终证书应分别标注，不要把预测成绩写成已取得资历。", "Predicted, completed and final results should be labelled separately; predicted grades are not completed qualifications."),
      bi("达到最低参考要求不代表一定录取，大学会按竞争情况及完整申请作决定。", "Meeting indicative minimum requirements does not guarantee admission; universities decide based on the competition and full application.")
    ],
    facts: [
      bi("香港中文大学Non-JUPAS本地申请网页列出IB Diploma、GCE A-Level及其他认可学历作为申请依据，并要求申请人同时满足一般、语言和课程特定要求。", "CUHK’s local Non-JUPAS page lists the IB Diploma, GCE A-Level and other recognized qualifications as possible bases for application, while requiring applicants to meet general, language and programme-specific requirements."),
      bi("中大网页明确说明一般最低要求仅供参考，满足要求不保证录取，因为录取按竞争情况进行。", "CUHK explicitly states that general minimum requirements are for guidance only and do not guarantee admission because selection is competitive."),
      bi("教大非本地申请FAQ建议申请人申报所有已获及将获资历；若最终考试尚未完成，可在申请中注明考试年份和科目，并按要求提交预测成绩或已有阶段成绩。", "EdUHK’s international-qualifications FAQ advises applicants to declare all awarded and pending qualifications. If final examinations are not yet completed, applicants may state the examination year and subjects and provide predicted or available interim results as required.")
    ],
    analysis: [
      bi("准备香港本科申请时，最先要确定的不是“IB几分或A-Level几科”，而是学生应走哪条申请通道。相同学历背景，因本地／非本地身份和申请类别不同，递交入口、学额及费用可能不同。", "The first question in a Hong Kong undergraduate application is not simply an IB score or number of A-Level subjects; it is the correct admissions route. The same qualification may lead to different portals, places and fees depending on local/non-local status and applicant category."),
      bi("第二步是把学历和科目要求逐项对应到目标课程。大学一般要求、学院要求及个别课程先修科目可能不同，尤其是专业性较强的学科。", "The second step is to map qualifications and subjects to each target programme. University-wide requirements, faculty requirements and programme prerequisites may differ, especially in more specialized disciplines."),
      bi("第三步是整理申请证据，包括正式成绩单、预测成绩、英语成绩、学校证明、个人陈述、推荐资料、活动或作品集。不同课程要求不同，不能默认每一项都必须提交，也不能漏掉课程明确要求的文件。", "The third step is to organize application evidence: transcripts, predicted grades, English results, school statements, personal statements, references, activities or portfolios. Requirements vary by programme; do not assume every item is mandatory, but do not omit documents specifically required by the course."),
      bi("申请系统中的身份、学历及成绩必须真实一致。若成绩或身份在申请后更新，应通过大学指定渠道补交并保存记录。", "Applicant status, qualifications and results must be accurate and consistent in the application system. If results or status change after submission, update them through the university’s designated channel and keep a record.")
    ],
    actions: [
      bi("先按目标大学确认本地或非本地申请类别，再确认是否使用Non-JUPAS、国际学历或其他指定入口。", "Confirm local or non-local applicant category for each target university, then identify whether to use Non-JUPAS, international qualifications or another designated route."),
      bi("建立课程表，逐项记录学历、科目、成绩、英语、先修科目、面试和作品集要求。", "Create a programme-by-programme checklist for qualifications, subjects, grades, English, prerequisites, interviews and portfolios."),
      bi("把已取得、正在修读、预测成绩和待公布结果分开记录。", "Separate awarded, in-progress, predicted and pending results."),
      bi("以目标入学年份核对申请开放日期、轮次和截止时间，并保留官方网页核验日期。", "Check application opening dates, rounds and deadlines for the intended entry year, and record when the official page was verified."),
      bi("提交前由学生及家长共同核对姓名拼写、身份类别、学历文件和课程选择。", "Before submission, have the student and family verify name spelling, applicant category, qualification documents and programme choices.")
    ],
    related: ["identity", "perspectives"],
    topic: "hong-kong-education",
    contentBlocks: [
      { kind: "table", headers: [bi("申请材料", "Application item"), bi("核对重点", "What to check")], rows: [
        [bi("身份及申请类别", "Status and route"), bi("本地／非本地、申请入口及费用类别。", "Local/non-local status, portal and fee category.")],
        [bi("学历及成绩", "Qualifications and results"), bi("证书名称、颁授机构、科目、正式或预测状态。", "Certificate name, awarding body, subjects and whether results are final or predicted.")],
        [bi("英语及先修科目", "English and prerequisites"), bi("大学一般要求与课程特别要求。", "University-wide and programme-specific requirements.")],
        [bi("补充材料", "Supporting materials"), bi("推荐信、个人陈述、面试或作品集是否适用。", "Whether references, personal statements, interviews or portfolios are required.")]
      ]},
      { kind: "link", label: bi("中大：Non-JUPAS一般入学要求", "CUHK: Non-JUPAS General Requirements"), url: "https://admission.cuhk.edu.hk/application/non-jupas/general-requirements/" },
      { kind: "link", label: bi("教大：海外／国际资历常见问题", "EdUHK: International Qualifications FAQs"), url: "https://www.apply.eduhk.hk/ug/faq_nonlocal" }
    ],
    status: "editorial-preview", author: editorialAuthor, reviewer: null, publishedAt: null, updatedAt: null
  },
  {
    slug: "eduhk-senior-year-60-credit-transfer",
    channel: "education",
    title: bi("香港副学士升读高年级：教大最多60学分转移是什么意思？", "Senior-year Entry at EdUHK: What Does Up to 60 Credit Points Mean?"),
    summary: bi("教大高年级入学安排针对符合条件的认可副学士／高级文凭学生或毕业生。该校说明，高年级入学已包含最多60学分的转移，入学后不能再就同一入学资历重复申请个别科目学分转移。", "EdUHK senior-year admission is for eligible students or graduates of recognized associate-degree or higher-diploma programmes. The University states that senior-year entry already includes up to 60 credit points, so applicants cannot claim a second transfer of individual courses based on the same entry qualification."),
    image: "/images/education-v3/compass-champagne.png",
    tags: [bi("副学士升学", "Associate-degree progression"), bi("高级文凭", "Higher Diploma"), bi("高年级入学", "Senior-year entry"), bi("学分转移", "Credit transfer")],
    source: { name: bi("香港教育大学：非联招高年级入学常见问题", "The Education University of Hong Kong: Non-JUPAS Senior-year Admissions FAQs"), url: "https://www.apply.eduhk.hk/ug/zh-hans/faq_senioryear", checkedAt: "2026-12-24" },
    keyPoints: [
      bi("高年级入学不是所有本科课程都开放，必须先查目标课程是否提供高年级学额。", "Senior-year entry is not available in every undergraduate programme; first check whether the target programme offers senior-year places."),
      bi("教大说明高年级入学最多已包含60学分转移，不能再就同一资历重复申请个别科目转移。", "EdUHK states that senior-year admission may already include up to 60 credit points, so individual course transfer cannot be claimed again on the same qualification."),
      bi("学科相关性、GPA、语言、面试及课程要求仍会影响甄选。", "Subject relevance, GPA, language, interviews and programme requirements may still affect selection."),
      bi("没有获得高年级录取的申请人，部分情况下仍可能获考虑一年级入学。", "In some circumstances, applicants not offered senior-year entry may still be considered for Year One.")
    ],
    facts: [
      bi("教大高年级入学FAQ说明，认可副学士／高级文凭课程的最后一年学生或毕业生可获考虑，但申请人仍须符合一般、语言及适用的面试或学科测试要求。", "EdUHK’s senior-year FAQ says final-year students or graduates of recognized associate-degree or higher-diploma programmes may be considered, subject to general, language and applicable interview or subject-test requirements."),
      bi("教大说明，经高年级入学的学生相当于已获最多60学分转移，预计可在两个学年完成课程；入学后不能再按同一入学资历申请个别科目学分转移。", "EdUHK states that senior-year entrants are treated as having received up to 60 credit points and are expected to complete the programme in two academic years; they cannot subsequently seek individual course transfers based on the same entry qualification."),
      bi("教大要求申请人在网上申请表中表示高年级入学意向；未获高年级学额者可能仍获考虑一年级入学。", "EdUHK requires applicants to indicate their senior-year preference in the online application form; those not offered a senior-year place may still be considered for Year One.")
    ],
    analysis: [
      bi("“最多60学分”不是所有学生自动获得60学分，也不是全港大学统一政策。它是教大特定高年级入学安排的说明，最终仍须看目标课程、资格认可和大学当年规定。", "“Up to 60 credit points” does not mean every student automatically receives 60 credits, nor is it a universal Hong Kong university policy. It describes EdUHK’s specific senior-year arrangement and remains subject to programme, qualification and current university rules."),
      bi("家庭需要先确认原副学士／高级文凭是否由认可机构颁授、是否属于最后一年或已毕业、专业是否相关、GPA是否达到课程要求，以及目标课程是否开放高年级入学。", "Families should first confirm whether the associate degree or higher diploma is awarded by a recognized institution, whether the student is in the final year or has graduated, whether the discipline is relevant, whether GPA meets requirements and whether the target programme offers senior-year places."),
      bi("高年级入学与一年级入学的学分安排不同。若未获高年级录取，可能仍有一年级考虑或其他认可学历学分安排，但不能假设两种优惠可以叠加。", "Credit arrangements differ between senior-year and Year One entry. If senior-year admission is not offered, Year One consideration or other advanced-standing arrangements may be possible, but applicants should not assume that benefits can be stacked."),
      bi("大学可能要求学生补修额外科目，以满足课程结构和学习成果要求。即使获高年级入学，也不宜在正式课程评估前承诺固定毕业时间。", "The University may require additional courses to meet curriculum structure and learning outcomes. Even after senior-year admission, a fixed graduation date should not be promised before formal programme assessment.")
    ],
    actions: [
      bi("取得副学士／高级文凭正式成绩单、课程大纲、学分、学习成果及评核方式。", "Obtain official transcripts, syllabi, credits, learning outcomes and assessment methods for the associate degree or higher diploma."),
      bi("确认目标课程是否在当年提供高年级入学，并阅读该课程独立的语言及学科要求。", "Confirm whether the target programme offers senior-year places in the relevant year and review its separate language and subject requirements."),
      bi("在申请表中明确选择高年级意向，并保存提交记录。", "Clearly select the senior-year preference in the application form and retain submission records."),
      bi("向大学书面确认已包含的学分、是否需要补修科目及预计修业安排。", "Ask the University in writing which credits are included, whether additional courses are required and what the expected study plan is."),
      bi("未取得书面评估前，不要向学生承诺固定年级、固定学分或保证两年毕业。", "Do not promise a fixed entry year, credit total or guaranteed two-year graduation before receiving written assessment.")
    ],
    related: ["identity", "perspectives"],
    topic: "hong-kong-education",
    contentBlocks: [
      { kind: "table", headers: [bi("问题", "Question"), bi("教大官方说明", "EdUHK's published explanation")], rows: [
        [bi("谁可申请？", "Who may apply?"), bi("认可副学士／高级文凭最后一年学生或毕业生等合资格申请人。", "Eligible applicants include final-year students or graduates of recognized AD/HD programmes.")],
        [bi("最多转移多少？", "How many credits may be transferred?"), bi("高年级入学安排最多包含60学分。", "The senior-year arrangement includes up to 60 credit points.")],
        [bi("可否再申请个别科目转移？", "Can individual course transfer be claimed again?"), bi("不能就同一入学资历重复获得学分转移。", "No double benefit from the same entry qualification.")],
        [bi("是否保证两年毕业？", "Is two-year graduation guaranteed?"), bi("预计两个学年完成，但可能需修读额外科目。", "Two academic years are expected, but additional courses may be required.")]
      ]},
      { kind: "link", label: bi("教大：非联招高年级入学常见问题", "EdUHK: Non-JUPAS Senior-year Admissions FAQs"), url: "https://www.apply.eduhk.hk/ug/zh-hans/faq_senioryear" },
      { kind: "link", label: bi("教大：高年级入学课程列表", "EdUHK: Programmes offering senior-year admission"), url: "https://www.apply.eduhk.hk/ug/senioryear" }
    ],
    status: "editorial-preview", author: editorialAuthor, reviewer: null, publishedAt: null, updatedAt: null
  },
  {
    slug: "hong-kong-dependant-visa-work-study",
    channel: "identity",
    title: bi("香港受养人签证可以工作吗？先看担保人的入境类别", "Can a Hong Kong Dependant Visa Holder Work? Start with the Sponsor’s Admission Category"),
    summary: bi("香港受养人能否工作，不能只看签证上写着“受养人”。入境处按担保人获准来港的类别区分；获准来港就读人士的受养人，原则上须先取得入境处处长许可才可就业。", "Whether a Hong Kong dependant may work cannot be determined from the word “dependant” alone. The Immigration Department distinguishes sponsor categories; dependants of persons admitted for study generally need prior permission from the Director of Immigration before taking up employment."),
    image: "/images/identity-v3/identity-family.png",
    tags: [bi("香港受养人签证", "Hong Kong dependant visa"), bi("工作许可", "Employment permission"), bi("在港读书", "Study in Hong Kong"), bi("逗留条件", "Conditions of stay")],
    source: { name: bi("香港入境事务处：受养人安排", "Hong Kong Immigration Department: Dependant Arrangements"), url: "https://www.immd.gov.hk/hks/services/visas/residence_as_dependant.html", checkedAt: "2026-12-24" },
    keyPoints: [
      bi("受养人是否可以工作，取决于担保人的入境类别及个人获批条件。", "A dependant’s ability to work depends on the sponsor’s admission category and the individual’s approved conditions."),
      bi("获准来港就读人士的受养人，未经入境处处长事先许可，不可在港从事雇佣工作。", "A dependant of a person admitted for study may not take up employment in Hong Kong without prior permission from the Director of Immigration."),
      bi("入境处说明，所有受养人在港就读均无须事先取得入境处批准。", "The Immigration Department states that dependants do not need prior permission to study in Hong Kong."),
      bi("受养人延期逗留通常仍要符合资格，部分类别的逗留期限会与担保人挂钩。", "Extensions generally require continued eligibility, and for some categories the dependant’s stay is linked to the sponsor’s stay.")
    ],
    facts: [
      bi("入境处列明，香港永久性居民、不受逗留期限约束的居民，以及若干获准来港就业、投资或根据指定人才计划入境人士的受养人，可在港就业而不会受到受养人身份本身的限制。", "The Immigration Department lists dependants of permanent residents, residents not subject to a limit of stay and certain employment, investment or designated talent-scheme entrants as not being prohibited from working by their dependant status."),
      bi("入境处同时明确，获准来港就读人士的受养人，除非事先取得入境处处长许可，否则不可在港从事雇佣工作。", "The Department also expressly states that dependants of persons admitted for study cannot take up employment unless they first obtain permission from the Director of Immigration."),
      bi("入境处说明所有受养人在香港就读均无须事先取得入境处处长批准；但学习许可与工作许可是不同事项。", "The Department states that all dependants may study in Hong Kong without prior permission from the Director of Immigration; study permission and employment permission are separate matters.")
    ],
    analysis: [
      bi("家庭规划时，应先读取担保人的签证或进入许可类别，再核对受养人自己的签证条件。相同的受养人身份标签，可能因担保人是来港就业、就读或持有其他身份而产生不同工作条件。", "For family planning, first identify the sponsor’s visa or entry-permit category, then check the dependant’s own conditions. The same dependant label may carry different employment conditions depending on whether the sponsor came for employment, study or another status."),
      bi("子女可以在港就读，不代表家长或配偶自动拥有工作权。反过来，某些就业担保人的受养人可工作，也不代表所有受养人都适用相同安排。", "A child’s ability to study in Hong Kong does not mean a parent or spouse automatically has work rights. Conversely, the fact that some employment-sponsored dependants may work does not mean the same arrangement applies to all dependants."),
      bi("担保人的逗留条件或家庭关系发生变化时，受养人的续期资格也可能受影响。入境处会按申请时的实际情况审查，并保留个案审批权。", "Changes in the sponsor’s stay conditions or family relationship may affect a dependant’s extension eligibility. The Immigration Department assesses the circumstances at the time of application and retains case-by-case discretion.")
    ],
    actions: [
      bi("核对担保人的获批计划、签证类别及现行逗留条件。", "Check the sponsor’s approved scheme, visa category and current conditions of stay."),
      bi("核对受养人自己的电子签证、逗留期限及是否有工作限制。", "Check the dependant’s own e-Visa, limit of stay and any employment restriction."),
      bi("如属学生担保人的受养人，计划就业前先向入境处确认并取得所需事先许可。", "If the sponsor was admitted for study, confirm the position with Immigration and obtain any required prior permission before taking employment."),
      bi("分别记录读书、就业、延期逗留和居留权申请，不要把一项批准当作其他事项的批准。", "Record study, employment, extension and right-of-abode matters separately; do not treat approval for one as approval for another.")
    ],
    related: ["education", "perspectives"],
    topic: "identity-global",
    contentBlocks: [
      { kind: "table", headers: [bi("担保人类别", "Sponsor category"), bi("受养人就业安排概览", "Overview of dependant employment")], rows: [
        [bi("获准来港就读人士", "Person admitted for study"), bi("未经入境处处长事先许可，不可在港就业。", "Employment is not allowed without prior permission from the Director of Immigration.")],
        [bi("获准来港就业人士", "Person admitted for employment"), bi("入境处列明的相关类别受养人不受受养人身份本身的就业限制。", "Dependants in the listed categories are not prohibited from employment by their dependant status.")],
        [bi("永久居民或不受逗留期限约束人士", "Permanent resident or person not subject to a limit of stay"), bi("入境处列明的相关类别受养人可就业。", "Dependants in the listed categories may take up employment.")]
      ]},
      { kind: "link", label: bi("入境处：受养人安排及逗留条件", "Immigration Department: Dependants and conditions of stay"), url: "https://www.immd.gov.hk/hks/services/visas/residence_as_dependant.html" }
    ],
    status: "editorial-preview", author: editorialAuthor, reviewer: null, publishedAt: null, updatedAt: null
  },
  {
    slug: "hong-kong-seven-year-ordinary-residence-right-of-abode",
    channel: "identity",
    title: bi("在香港住满七年就自动拿永居吗？先理解连续通常居住", "Does Seven Years in Hong Kong Automatically Grant Permanent Residence? Understand Ordinary Residence"),
    summary: bi("七年不是简单累计出入境天数，也不是任何签证持有人住满七年就自动成为永久居民。居留权资格取决于法定类别、连续通常居住及个别身份条件，并须向入境处申请确认。", "Seven years is not simply a count of days spent in Hong Kong, and not every visa holder automatically becomes a permanent resident after seven years. Right-of-abode eligibility depends on statutory categories, continuous ordinary residence and individual status requirements, and must be established through the Immigration Department."),
    image: "/images/identity-v3/identity-hong-kong.png",
    tags: [bi("香港永居", "Hong Kong permanent residence"), bi("七年通常居住", "Seven years ordinary residence"), bi("居留权", "Right of abode"), bi("入境权", "Right to land")],
    source: { name: bi("香港入境事务处：居留权资格", "Hong Kong Immigration Department: Right of Abode Eligibility"), url: "https://www.immd.gov.hk/eng/services/roa/eligible.html", checkedAt: "2026-12-24" },
    keyPoints: [
      bi("七年连续通常居住是部分法定类别的重要条件，但不是脱离其他条件的自动批准机制。", "Seven years of continuous ordinary residence is important for certain statutory categories, but it is not an automatic approval mechanism detached from other conditions."),
      bi("通常居住强调合法、自愿及以定居为目的，暂时离港不一定中断。", "Ordinary residence focuses on lawful and voluntary residence for a settled purpose; temporary absence does not necessarily interrupt it."),
      bi("离港原因、期间、次数、惯常住所、香港工作及主要家庭成员所在地都可能相关。", "Reasons, duration and frequency of absence, habitual home, Hong Kong employment and the location of close family members may all be relevant."),
      bi("不同国籍及法定类别适用不同条件，申请前应核对入境处现行定义。", "Different nationalities and statutory categories have different requirements; check the Immigration Department’s current definitions before applying.")
    ],
    facts: [
      bi("入境处说明，香港居留权有六类法定资格及相关过渡安排；其中包括符合条件的中国公民，以及在香港连续通常居住不少于七年的非中国籍人士等类别。", "The Immigration Department explains that right of abode has six statutory eligibility categories and transitional arrangements. These include qualifying Chinese citizens and certain non-Chinese citizens who have ordinarily resided in Hong Kong for a continuous period of at least seven years."),
      bi("对于非中国籍类别，七年连续通常居住期间须紧接申请永久居民身份之前；申请人还须声明已以香港为永久居住地，并提供资料令入境处处长信纳。", "For the relevant non-Chinese category, the seven-year continuous ordinary-residence period must immediately precede the application. The applicant must also declare Hong Kong as the place of permanent residence and provide information to satisfy the Director of Immigration."),
      bi("入境处对通常居住的解释强调合法、自愿及以定居为目的，并指出判断是否停止通常居住须考虑离港原因、期间及次数、惯常住所、香港雇佣及主要家庭成员所在地等个人情况。", "The Immigration Department describes ordinary residence as lawful and voluntary residence for a settled purpose. Whether it has ceased depends on individual circumstances, including reasons, duration and frequency of absence, habitual home, Hong Kong employment and where close family members live.")
    ],
    analysis: [
      bi("“七年”必须与正确的法定身份类别一起理解。对非中国籍人士，官方规则还要求在申请前紧接的连续七年通常居住及以香港为永久居住地的声明；其他类别则要看其各自法定条件。", "The seven-year period must be read together with the correct statutory category. For the relevant non-Chinese category, the rules also require seven continuous years of ordinary residence immediately before application and a declaration that Hong Kong is the place of permanent residence. Other categories have their own statutory conditions."),
      bi("通常居住并非单纯以每年在港多少日作机械判断。离港的性质、是否保留香港惯常住所、工作联系和家庭生活重心，均可能影响个案判断。", "Ordinary residence is not assessed mechanically by counting a fixed number of days each year. The nature of absences, whether a habitual home is retained in Hong Kong, employment ties and the centre of family life may all affect an individual assessment."),
      bi("受养人、学生、就业及其他入境类别的居留安排并不完全相同。即使满足某些年期，也不能省略核对是否属于适用法定类别及所需证明。", "Residence arrangements differ among dependants, students, employment entrants and other immigration categories. Even where a time period is met, applicants must still verify the applicable statutory category and supporting evidence.")
    ],
    actions: [
      bi("整理每次签证／进入许可类别、首次获批日期、延期记录及出入境纪录。", "Compile each visa or entry-permit category, first grant date, extension record and travel history."),
      bi("记录长期离港的原因、期间、工作地点、惯常住所及主要家庭成员所在地。", "Record reasons for extended absences, their duration, work location, habitual home and where close family members live."),
      bi("先按入境处法定类别核对申请资格，再判断连续通常居住期间。", "Check eligibility under the Immigration Department’s statutory categories before assessing the continuous ordinary-residence period."),
      bi("准备支持定居意向及居港联系的文件，并以入境处要求为准。", "Prepare documents supporting the intention to settle and Hong Kong ties, following the Immigration Department’s requirements."),
      bi("如涉及复杂离港记录或身份转换，先向入境处或合资格专业人士核实，不以简单天数计算替代法律判断。", "For complex absences or status changes, verify with Immigration or a qualified professional rather than substituting a simple day count for legal assessment.")
    ],
    related: ["education", "wealth", "perspectives"],
    topic: "identity-global",
    contentBlocks: [
      { kind: "table", headers: [bi("常见误解", "Common misconception"), bi("应如何理解", "How to understand it")], rows: [
        [bi("住满七年自动成为永居。", "Seven years automatically grants permanent residence."), bi("须先符合相应法定类别，并完成申请及身份确立。", "The person must meet the relevant statutory category and complete the application and status-establishment process.")],
        [bi("只看每年在港天数。", "Only days physically in Hong Kong matter."), bi("通常居住须综合个人居住、工作、家庭及离港情况。", "Ordinary residence considers personal residence, work, family and absence circumstances.")],
        [bi("所有签证类别规则相同。", "All visa categories follow the same rule."), bi("不同法定类别有不同资格条件。", "Different statutory categories have different eligibility requirements.")]
      ]},
      { kind: "link", label: bi("入境处：居留权资格", "Immigration Department: Eligibility for the Right of Abode"), url: "https://www.immd.gov.hk/eng/services/roa/eligible.html" },
      { kind: "link", label: bi("入境处：居留权及通常居住定义", "Immigration Department: Definitions of Right of Abode and Ordinary Residence"), url: "https://www.immd.gov.hk/hks/services/roa/term.html" }
    ],
    status: "editorial-preview", author: editorialAuthor, reviewer: null, publishedAt: null, updatedAt: null
  },
  {
    slug: "hong-kong-mpf-tvc-tax-deduction",
    channel: "wealth",
    title: bi("香港强积金TVC可扣税自愿供款是什么？6万元上限与提取规则", "What Is Hong Kong MPF Tax-deductible Voluntary Contribution? The HK$60,000 Cap and Withdrawal Rules"),
    summary: bi("TVC是存入指定可扣税自愿供款账户的强积金供款，并非所有额外自愿供款都能扣税。年度扣税上限为TVC与合资格延期年金保费合计6万元，账户资金通常须保存至65岁或符合法定提前提取条件。", "TVC is an MPF contribution made to a designated tax-deductible voluntary contribution account; not every extra voluntary contribution qualifies. The annual deduction cap is HK$60,000 in aggregate with qualifying deferred annuity premiums, and the account is generally preserved until age 65 unless statutory early-withdrawal grounds apply."),
    image: "/images/wealth-v3/family-harbour.png",
    tags: [bi("强积金TVC", "MPF TVC"), bi("税务扣除", "Tax deduction"), bi("退休储蓄", "Retirement savings"), bi("香港财富规划", "Hong Kong wealth planning")],
    source: { name: bi("强制性公积金计划管理局：可扣税自愿性供款常见问题", "Mandatory Provident Fund Schemes Authority: Tax-deductible Voluntary Contributions FAQs"), url: "https://www.mpfa.org.hk/sc/info-centre/faq/mpf-system/tax-deductible-voluntary-contributions", checkedAt: "2026-12-24" },
    keyPoints: [
      bi("只有存入TVC账户的合资格供款才属于可扣税自愿性供款；普通自愿供款不会自动变成TVC。", "Only eligible contributions paid into a TVC account qualify as tax-deductible voluntary contributions; ordinary voluntary contributions do not automatically become TVC."),
      bi("每个课税年度的扣税上限为TVC与合资格延期年金保费合计港币60,000元。", "The annual deduction cap is HK$60,000 in aggregate for TVC and qualifying deferred annuity premiums."),
      bi("TVC账户结余通常须保存至65岁，除非符合指定法定提前提取理由。", "TVC balances are generally preserved until age 65 unless a specified statutory early-withdrawal ground applies."),
      bi("TVC账户余额可按规则转移至本人另一计划的TVC账户，但转移不代表可以随时提取现金。", "The TVC balance may be transferred to the member’s TVC account under another scheme, but transfer does not mean the money can be withdrawn freely.")
    ],
    facts: [
      bi("积金局说明，合资格人士可在提供TVC账户的强积金计划开立账户并直接供款；合资格人士包括强积金计划的供款账户或个人账户持有人，以及获豁免职业退休计划的成员。", "The MPFA says eligible persons may open a TVC account in an MPF scheme that offers one and contribute directly. Eligible persons include holders of MPF contribution or personal accounts and members of MPF-exempted ORSO schemes."),
      bi("积金局列明，每年扣税上限为港币60,000元，并与合资格延期年金保费共用上限；如同一年度同时有TVC和合资格延期年金保费，扣税会先应用于TVC。", "The MPFA states that the annual deduction cap is HK$60,000 and is shared with qualifying deferred annuity premiums. If both are paid in the same year, the deduction is applied to TVC first."),
      bi("积金局说明，TVC须保存至65岁或符合法例指定的提前提取情况；TVC账户全部结余可转移至另一强积金计划下属于同一成员的TVC账户。", "The MPFA states that TVC must be preserved until age 65 or a statutory early-withdrawal circumstance. The entire TVC balance may be transferred to the same member’s TVC account under another MPF scheme.")
    ],
    analysis: [
      bi("TVC与一般自愿供款最重要的分别，是账户类型及税务资格。若只是向现有供款账户额外存钱，该笔款项不会仅因金额或用途而自动获得TVC扣税待遇。", "The key difference between TVC and ordinary voluntary contributions is the account type and tax eligibility. Extra payments into an existing contribution account do not automatically receive TVC tax treatment merely because of their amount or purpose."),
      bi("6万元是TVC与合资格延期年金保费的合计扣税上限，不是每一种产品各自可扣6万元，也不是税款直接减少6万元。实际节税额取决于个人应课税收入、税率、免税额及其他扣除。", "The HK$60,000 cap is shared by TVC and qualifying deferred annuity premiums; it is not a separate HK$60,000 cap for each product, nor does it reduce tax payable by HK$60,000. Actual tax savings depend on taxable income, tax rates, allowances and other deductions."),
      bi("TVC具有退休储蓄的锁定属性。作出供款前，应先考虑紧急备用金、短中期现金需要、投资风险及账户基金选择，不应只因扣税数字而忽略流动性。", "TVC has a retirement-preservation feature. Before contributing, consider emergency reserves, short- and medium-term cash needs, investment risk and fund choices rather than focusing only on the tax deduction.")
    ],
    actions: [
      bi("确认自己是否符合开立TVC账户的资格，并选择有提供TVC账户的强积金计划。", "Confirm eligibility to open a TVC account and select an MPF scheme that offers one."),
      bi("确认供款确实存入TVC账户，而不是现有普通供款账户。", "Ensure the contribution is paid into a TVC account rather than an ordinary contribution account."),
      bi("合并计算同一课税年度的TVC和合资格延期年金保费，避免误把上限重复计算。", "Calculate TVC and qualifying deferred annuity premiums together for the same year of assessment; do not count the cap twice."),
      bi("保存年度供款摘要及税务文件，并按税务局及积金局当年指引申报。", "Keep annual contribution summaries and tax documents, and follow the current IRD and MPFA filing guidance."),
      bi("在供款前确认资金锁定期限、法定提前提取条件和基金风险；如需要个别税务意见，应咨询合资格税务专业人士。", "Before contributing, confirm the preservation period, statutory early-withdrawal grounds and fund risks; seek qualified tax advice for individual tax questions.")
    ],
    related: ["identity", "health", "perspectives"],
    topic: "family-wealth",
    contentBlocks: [
      { kind: "table", headers: [bi("项目", "Item"), bi("TVC规则", "TVC rule")], rows: [
        [bi("扣税上限", "Deduction cap"), bi("每年港币60,000元，与合资格延期年金保费合计。", "HK$60,000 per year, shared with qualifying deferred annuity premiums.")],
        [bi("账户资格", "Account eligibility"), bi("须存入TVC账户，普通自愿供款不自动合资格。", "Must be paid into a TVC account; ordinary voluntary contributions do not automatically qualify.")],
        [bi("提取时间", "Withdrawal"), bi("一般65岁，或符合指定法定提前提取情况。", "Generally age 65, or specified statutory early-withdrawal grounds.")],
        [bi("转移", "Transfer"), bi("可转移全部结余至本人另一计划的TVC账户。", "The full balance may be transferred to the same member’s TVC account under another scheme.")]
      ]},
      { kind: "link", label: bi("积金局：可扣税自愿性供款FAQ", "MPFA: Tax-deductible Voluntary Contribution FAQs"), url: "https://www.mpfa.org.hk/sc/info-centre/faq/mpf-system/tax-deductible-voluntary-contributions" },
      { kind: "link", label: bi("积金局：TVC制度及税务扣除", "MPFA: TVC system and tax deductions"), url: "https://www.mpfa.org.hk/en/mpf-system/voluntary-contributions-or-tax-deductible-voluntary-contributions/tax-deductible-voluntary-contributions" }
    ],
    status: "editorial-preview", author: editorialAuthor, reviewer: null, publishedAt: null, updatedAt: null
  },
  {
    slug: "ehealth-cross-boundary-record-consent",
    channel: "health",
    title: bi("香港医健通跨境健康纪录怎么授权？先确认机构、资料范围和患者同意", "How to Authorize Hong Kong eHealth Cross-boundary Records: Check the Provider, Data Scope and Patient Consent"),
    summary: bi("医健通跨境健康纪录功能让用户申请分享过去三年的指定电子健康资料给大湾区指定医疗机构。是否分享、分享给谁及使用哪项功能，仍须按官方流程由患者授权。", "Hong Kong eHealth’s cross-boundary health record function lets users apply to share specified electronic health records from the previous three years with designated Greater Bay Area healthcare providers. Whether to share, with whom and through which function remains subject to the patient’s authorization through the official process."),
    image: "/images/health-v2-landscape.png",
    tags: [bi("医健通", "eHealth"), bi("跨境医疗", "Cross-boundary healthcare"), bi("健康纪录", "Health records"), bi("患者同意", "Patient consent")],
    source: { name: bi("医健通：跨境健康纪录及个人资料夹", "eHealth: Cross-boundary Health Record and Personal Folder"), url: "https://www.ehealth.gov.hk/tc/whats-new/ehealth-news/202603/cross-boundary-health-record-sharing.html", publishedAt: "2026-03", checkedAt: "2026-12-24" },
    keyPoints: [
      bi("跨境健康纪录功能涉及指定机构及指定资料类别，并非所有境外医院都能自动读取。", "The cross-boundary health record function involves designated providers and specified data categories; not every overseas hospital can automatically access records."),
      bi("用户可申请分享过去三年的指定健康资料，包括过敏、诊断、疫苗、药物及化验报告等。", "Users may apply to share specified records from the previous three years, including allergies, diagnoses, vaccinations, medication and laboratory reports."),
      bi("医健通个人资料夹的授权流程需要患者按官方步骤操作并出示授权二维码。", "The eHealth Personal Folder authorization process requires the patient to follow official steps and present an authorization QR code."),
      bi("健康资料高度敏感，照顾者协助办理也应确认其权限及患者意愿。", "Health information is highly sensitive; when a caregiver assists, their authority and the patient’s wishes should be confirmed.")
    ],
    facts: [
      bi("医健通2026年3月的官方说明指出，用户可透过“跨境健康纪录”功能申请过去三年的健康资料，包括过敏、药物不良反应、诊断、疫苗接种、药物处方及化验报告，并授权大湾区指定医疗机构查阅。", "eHealth’s March 2026 announcement says users can apply to share three years of health records—including allergies, adverse drug reactions, diagnoses, vaccinations, prescriptions and laboratory reports—with designated Greater Bay Area healthcare providers."),
      bi("同一公告说明，个人资料夹功能可让用户授权三间指定境外医疗机构将放射报告及影像存入其医健通个人户口；公告列出的机构包括香港大学深圳医院、深圳新风和睦家医院及中山陈星海中西医结合医院。", "The same announcement says the Personal Folder function allows users to authorize three designated overseas providers to deposit radiology reports and images into their eHealth account. The listed providers include The University of Hong Kong-Shenzhen Hospital, Shenzhen New Frontier United Family Hospital and Zhongshan Chen Xinghai Hospital of Integrated Traditional Chinese and Western Medicine."),
      bi("医健通官方操作说明显示，用户需在个人资料夹提出授权申请，成功后在应用程式内显示授权二维码，并按就诊流程向指定机构出示。", "The official eHealth instructions show that users apply for authorization in the Personal Folder, receive an authorization QR code in the app after successful application, and present it to the designated provider during the care process.")
    ],
    analysis: [
      bi("“跨境健康纪录”与“个人资料夹”是相关但不同的功能：前者用于按程序分享系统内指定的既有记录，后者也可用于存放指定境外机构产生的放射报告及影像。家庭应先确认自己要完成的是哪一项任务。", "Cross-boundary Health Record and Personal Folder are related but distinct functions. The former supports sharing specified existing records in the system through the prescribed process; the latter can also store radiology reports and images from designated overseas providers. Families should identify which task they need."),
      bi("授权不等于无限制开放全部病历。用户应核对接收机构是否在指定范围、资料类别是否适用、二维码如何使用，以及患者是否同意本次分享。", "Authorization does not mean unrestricted access to every medical record. Users should check whether the recipient is designated, whether the record category is covered, how the QR code is used and whether the patient consents to this sharing."),
      bi("家庭成员协助患者操作时，应区分技术协助与代表患者作决定的权限。儿童、失去行为能力人士或由照顾者代办的情况，应按医健通及适用法律规定确认授权基础。", "When a family member helps a patient, distinguish technical assistance from authority to make decisions on the patient’s behalf. For children, persons lacking capacity or caregiver-assisted processes, verify the authorization basis under eHealth and applicable law.")
    ],
    actions: [
      bi("先在医健通官方渠道确认当前跨境健康纪录功能、指定机构名单及可分享的资料类别。", "Check the current cross-boundary health record function, designated-provider list and available record categories through official eHealth channels."),
      bi("整理需要使用的诊断、药物、过敏、化验和影像资料，并确认日期及出具机构。", "Organize the required diagnosis, medication, allergy, laboratory and imaging records, confirming dates and issuing providers."),
      bi("按应用程式流程申请授权二维码，确认接收机构和用途后再出示。", "Apply for the authorization QR code through the app and confirm the recipient and purpose before presenting it."),
      bi("不要把账号密码、授权二维码或完整病历发送给未经确认的第三方。", "Do not send account passwords, authorization QR codes or complete medical records to unverified third parties."),
      bi("若患者不希望继续分享，应查看医健通官方的授权管理及撤回流程。", "If the patient no longer wishes to share records, consult eHealth’s official authorization-management and withdrawal process.")
    ],
    related: ["identity", "wealth", "perspectives"],
    topic: "international-health",
    contentBlocks: [
      { kind: "table", headers: [bi("功能", "Function"), bi("主要用途", "Main purpose")], rows: [
        [bi("跨境健康纪录", "Cross-boundary Health Record"), bi("申请分享过去三年的指定电子健康纪录给大湾区指定医疗机构。", "Apply to share specified electronic health records from the previous three years with designated Greater Bay Area providers.")],
        [bi("个人资料夹", "Personal Folder"), bi("整理个人健康资料，并按流程授权指定机构存放放射报告及影像。", "Organize personal health information and authorize designated providers to deposit radiology reports and images through the prescribed process.")]
      ]},
      { kind: "link", label: bi("医健通：跨境健康纪录及个人资料夹操作说明", "eHealth: Cross-boundary Health Record and Personal Folder"), url: "https://www.ehealth.gov.hk/tc/whats-new/ehealth-news/202603/cross-boundary-health-record-sharing.html" },
      { kind: "link", label: bi("医健通：个人资料及私隐政策", "eHealth: Privacy Policy Statement"), url: "https://www.ehealth.gov.hk/sc/you-and-your-family/support/privacy-policy-statement.html" }
    ],
    status: "editorial-preview", author: editorialAuthor, reviewer: null, publishedAt: null, updatedAt: null
  }

];

export const policies: { channel: ChannelId; status: string; title: Bi; analysis: Bi; authority: Bi; source: Source; effectiveLabel: Bi }[] = [];
export const topics = [
  { slug: "ai-search-geo", title: bi("AI搜索与GEO内容策略", "AI Search and GEO Content Strategy"), image: "/images/identity-v3/identity-world.png" },
  { slug: "hong-kong-education", title: bi("香港教育与全球升学", "Hong Kong education and global study"), image: "/images/education-v3/education-hero.png" },
  { slug: "identity-global", title: bi("香港身份与全球布局", "Hong Kong identity and global planning"), image: "/images/identity-v3/identity-global.png" },
  { slug: "family-wealth", title: bi("家庭财富与传承", "Family wealth and legacy"), image: "/images/wealth-v3/family-harbour.png" },
  { slug: "international-health", title: bi("国际医疗与健康规划", "International healthcare and health planning"), image: "/images/health-v2-landscape.png" },
];
export const faqs: { channel: ChannelId; question: Bi; answer: Bi }[] = [];
export function searchArticles(input: { channel?: ChannelId; query?: string; tag?: string; page?: number; pageSize?: number }) {
  const q = (input.query ?? "").trim().toLocaleLowerCase();
  const tag = (input.tag ?? "").trim().toLocaleLowerCase();
  const filtered = articles.filter(a => { const searchable = [a.title.zh, a.title.en, a.summary.zh, a.summary.en, a.channel, a.topic, a.source.name.zh, a.source.name.en, ...a.tags.flatMap(t => [t.zh, t.en]), ...a.keyPoints.flatMap(t => [t.zh, t.en]), ...a.facts.flatMap(t => [t.zh, t.en]), ...a.analysis.flatMap(t => [t.zh, t.en]), ...a.actions.flatMap(t => [t.zh, t.en])]; return (!input.channel || a.channel === input.channel) && (!q || searchable.some(v => v.toLocaleLowerCase().includes(q))) && (!tag || a.tags.some(t => [t.zh, t.en].some(v => v.toLocaleLowerCase() === tag))); });
  const pageSize = Math.min(20, Math.max(1, input.pageSize ?? 5));
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const page = Math.min(pages, Math.max(1, Number.isFinite(input.page) ? Math.floor(input.page!) : 1));
  return { items: filtered.slice((page - 1) * pageSize, page * pageSize), total: filtered.length, page, pages };
}
export const channelById = (id: string) => channels.find(c => c.id === id);
export const articleBySlug = (slug: string) => articles.find(a => a.slug === slug);
