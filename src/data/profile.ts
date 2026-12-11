// Everything personal lives here. Content taken from Sumpf_Academic_CV.pdf (phone number deliberately left out).

export const profile = {
  name: 'Charlotte Sumpf',
  tagline: 'Educational psychology · human development · youth well-being',
  about:
    'I am a master’s student in Educational Psychology (Human Development) at McGill University in Montréal. ' +
    'I study how social and cultural contexts shape young people’s development, learning, and well-being. ' +
    'My research spans social determinants of health and academic functioning, cultural connectedness and ' +
    'resilience among Indigenous youth, and neurodevelopment in ADHD and autism.',
  photo: '/img/charlotte.jpg', // home-page circle; set to '' to show the monogram instead
  role: 'M.A. Student, Educational Psychology (Human Development)',
  institution: 'McGill University, Montréal',
  // DRAFT, derived from the CV - Charlotte should confirm or reword
  researchInterests: [
    'Social determinants of health in youth',
    'Resilience and cultural connectedness among Indigenous youth',
    'ADHD symptoms and neurodevelopment',
    'Social attention in autism',
    'Academic functioning and well-being',
  ],
  // Shown as buttons on the start page and as links in the footer. Leave a URL empty to hide it;
  // 'soon' shows it greyed out without a link (CV is still a work in progress).
  links: {
    CV: 'soon',
    Email: 'mailto:charlotte.sumpf@mail.mcgill.ca',
    LinkedIn: 'https://www.linkedin.com/in/charlotte-sumpf-bb6a1b264/',
    ResearchGate: 'https://www.researchgate.net/profile/Charlotte-Sumpf-2',
    ORCID: 'https://orcid.org/0009-0004-4174-0512',
    'Google Scholar': '',
  } as Record<string, string>,
};

// Timelines on the CV page, newest first.
//   html:     the main line; may contain <a href="...">links</a>
//   period:   shown in gray at the right of the main line
//   bullets:  descriptions, tied to the entry by a thin line on the left
//   children: sub-entries (e.g. an exchange during a degree)
export type TimelineEntry = {
  html: string;
  period?: string;
  bullets?: string[];
  children?: (string | { html: string; period?: string; bullets?: string[] })[];
};

export const educationTimeline: TimelineEntry[] = [
  {
    period: '2025 – 2027',
    html: 'M.A., Educational Psychology (Human Development), <a href="https://www.mcgill.ca">McGill University</a> (Canada).',
    bullets: [
      'GPA 4.0/4.0 · Supervisors: Prof. Jacob A. Burack and Prof. Tasmia Hai',
      'Thesis: Social determinants of health and academic functioning in youth.',
    ],
  },
  {
    period: '2021 – 2025',
    html: 'B.A., Sociology and Psychology, <a href="https://www.lmu.de/en/">Ludwig-Maximilians-University</a> (Germany).',
    bullets: [
      'Sociology (120 ECTS) and Psychology (60 ECTS); final German grade 1.5',
      'Thesis: Between Secularization and Spirituality: The Transformation of Faith Through Digitalization',
    ],
    children: [
      { period: '2023 – 2024',
        html: 'Exchange minor in Diversity and Gender Studies, <a href="https://www.maastrichtuniversity.nl">Maastricht University</a> (Netherlands).' },
    ],
  },
];

// Lab Work, Teaching & Supervision and Volunteering pages use the same layout as Awards:
// period on the left, then title, organisation and indented bullet lines.
export type Entry = { period: string; title: string; by?: string; bullets?: string[]; paragraphs?: string[]; poster?: string; logo?: string; keepWhole?: string[]; image?: { src: string; alt: string; afterWords?: number; shape?: 'wide' | 'square' } };

export const labWork: Entry[] = [
  { period: '2025 – now', title: 'Graduate Student Researcher',
    by: 'McGill Youth Study Team (MYST Lab), McGill University · Prof. Jacob A. Burack', logo: '/img/logos/labs/myst.png',
    bullets: [
      'Contribute to longitudinal, community-engaged research with Indigenous communities.',
      'Collaborate on studies of social attention in autistic youth and developmental experiences of youth in out-of-home care.',
    ] },
  { period: '2025 – now', title: 'Graduate Student Researcher',
    by: 'Cognition, Attention & Achievement Research, McGill University · Prof. Tasmia Hai', logo: '/img/logos/labs/caar.png',
    bullets: [
      'Research on social determinants of health and academic functioning in youth.',
      'Analyze structural MRI data on cortical thickness and white matter connectivity & tractography methods.',
      'ABCD Study data examining social determinants, ADHD symptoms, and neurodevelopment.',
    ] },
  { period: '2024 – 2025', title: 'Research Assistant',
    by: 'PRODO Research Group, LMU University Hospital, Munich · Dr. Belinda Platt', logo: '/img/logos/labs/prodo.png',
    bullets: [
      'CHIMPS-NET study: data entry and analysis.',
      'GuG-Auf study: supported program evaluation and co-facilitated family group interventions.',
      'CoCo study: conducted cortisol-based stress testing and managed data entry.',
    ] },
  { period: '2024 – 2025', title: 'Research Assistant',
    by: 'Toppspell Research Group, LMU University Hospital, Munich · Prof. Dr. Christina Moll', logo: '/img/logos/labs/toppspell.png',
    bullets: [
      'Administered standardized cognitive and spelling assessments to elementary school children, examining cognitive processes underlying spelling development.',
      'Conducted EEG recordings, coordinated participant assessments, and supported longitudinal data collection, entry, and quality control.',
    ] },
  { period: '2024 – 2025', title: 'Research Assistant',
    by: 'Depression Research Group, LMU University Hospital, Munich · Dr. Dr. Aline D. Scherff', logo: '/img/logos/labs/depression.png',
    bullets: [
      'BioMD-Y biobank study examining genetic, hormonal, and environmental risk and protective factors associated with depression in youth.',
      'Managed biological samples and documentation; assisted with research grant preparation and submission.',
    ] },
  { period: '2022 – 2023', title: 'Research Assistant / Lab Coordinator',
    by: 'Experimental Lab for Economics and Social Sciences (MELESSA), LMU Munich · Dr. Andrej Woerner', logo: '/img/logos/lmu.svg',
    bullets: [
      'Organized and conducted large-scale computer-based experiments, including participant recruitment, session coordination, technical setup, and data quality monitoring.',
      'Supported interdisciplinary experimental research, collaborating with multiple research groups.',
    ] },
];

// Citations: her name is set in bold automatically (see src/components/Refs.astro).
export const publications = [
  {
    title: 'Investigating interpretation bias and stress responses as risk factors in children of parents with depression',
    authors: 'Frommelt, T., Bäumler, L., Rohleder, N., Bartosch, A., Schneider, L., Sumpf, C. L., Sfärlea, A., Schulte-Körne, G., & Platt, B.',
    venue: 'BMC Psychiatry, 26(1), 576 (2026)',
    href: 'https://doi.org/10.1186/s12888-026-08408-z',
  },
  {
    title: 'Survivance as a framework for rethinking resilience with Indigenous youth',
    authors: 'Gone, J., Lai, J., Clément, E., Sumpf, C. L., & Burack, J. A.',
    venue: 'Development and Psychopathology (in press)',
    href: '',
  },
  {
    title: 'Evidence of Divergent Pathways to Similar Outcomes in Social Attention among Autistic and Nonautistic Youth',
    authors: 'Langille, L., Sumpf, C. L., Gazith, A., Stubbert, E., Tullo, Campbell, C., D., Bertone, A., & Burack, J. A.',
    venue: 'Journal of Autism and Developmental Disorders (submitted)',
    href: '',
  },
];

export const submittedManuscripts = [
  'Sumpf, C. L., Stillitano, V., Wright, D., Hortuglu, T., Hai, T., & Burack, J. A. From Risk to Assets: A Strength-Based Developmental Approach to Indigenous Social Determinants of Health among Indigenous Youth (submitted).',
  'Sumpf, C. L., Stillitano, V., Lai, J., Boatswain-Jacques, A., O’Connor, R. M., Mushquash, C. J., Wendt, D. C., & Burack, J. A. Cultural Identity and Resilience Among Indigenous Adolescents (submitted).',
];

export const inPreparation = [
  'Sumpf, C. L., Cluett, R., & Hai, T. Understanding attention-deficit/hyperactivity disorder (ADHD) symptoms and neurobiology in youth through a social determinants of health framework.',
  'Bellon, O., Lai, J., Sumpf, C. L., Clément, E., Wendt, D. C., & Burack, J. A. Land-based programs and well-being in Indigenous youth from Canada: A scoping review.',
  'Rey, G., Sumpf, C. L., Escobar, K., Cohn, T., Hoste, A., & Burack, J. A. Autism in Indigenous communities in Canada: Community perspectives and priorities.',
  'Bellon, O., Sumpf, C. L., Boatswain-Jacques, A., Bisante, P., & Burack, J. A. A longitudinal study of cultural connectedness and behavior among First Nations youth.',
];

export const oralPresentations = [
  'Sumpf, C. L., Cluett, R., Jolin, A., Burack, J. A., & Hai, T. (2026, October). Age-related variation and sex-based comparisons in insular cortical thickness in youth [Power-pitch presentation]. International Society for Tractography, Banff, Canada.',
  'Cluett, R., Sumpf, C. L., Jolin, A., Burack, J. A., & Hai, T. (2026, October). Age and socioeconomic variation in rostral and caudal anterior cingulate cortex thickness in youth [Power-pitch presentation]. International Society for Tractography, Banff, Canada.',
  'Sumpf, C. L., Lai, J., & Burack, J. A. (2026, July 13). Predictors of student well-being and success—community collaborations [Workshop presentation]. Bridging Knowledge Systems: Addressing Social and Structural Determinants of Health Through Collaborative Dialogue, Montréal, Canada.',
  'Cluett, R. G., Sumpf, C. L., & Hai, T. (2026). Caregiver-reported social determinants in the ABCD Study: Developing economic and symbolic capital indices for developmental neuroimaging research [Symposium presentation]. 19th Canadian Neuroscience Meeting, Montréal, Canada.',
  'Sumpf, C. L., & Burack, J. A. (2026, February 2). Kawawachikamach–McGill Youth Study Team (MYST) collaborative overview [Workshop presentation]. Bridging Knowledge Systems, Montréal, Canada.',
  'Sumpf, C. L., Schneider, L., Bäumler, L., Rohleder, N., Schulte-Körne, G., Platt, B., & Frommelt, T. (2025, April 9). The association between cognitive biases and stress responses in children and adolescents with a parent suffering from depression [Symposium presentation]. German Psychotherapy Congress, Berlin, Germany.',
];

// Entries with a `poster` get a "Poster" link to the PDF in public/posters.
export type Ref = string | { text: string; poster?: string; paper?: string; abstract?: string };

export const posterPresentations: Ref[] = [
  'Sumpf, C. L., Stillitano, V., Boatswain-Jacques, A., Lai, J., O’Connor, R. M., Mushquash, C. J., Wendt, D. C., & Burack, J. A. Cultural identity and resilience among Indigenous adolescents. Society for Research in Child Development, Atlanta, USA. [Submitted abstract.]',
  'Boatswain-Jacques, A., Knecht, L., Cohn, T., Sumpf, C. L., Stillitano, V., Pico, E., Bouma, A., Brodeur, D., Kelley, E., Iarocci, G., Russo, N., & Burack, J. A. Autism and autistic traits are associated with enhanced sensitivity to task-relevant probabilities in a correlated flanker. Society for Research in Child Development, Atlanta, USA. [Submitted abstract.]',
  { text: 'Sumpf, C. L., Cluett, R., & Hai, T. (2026, November 6). Understanding ADHD symptoms and neurobiology in youth through a social determinants of health framework [Poster]. Canadian ADHD Resource Alliance, Ottawa, Canada.', poster: '/posters/2026-caddra-adhd-sdoh.pdf' },
  { text: 'Sumpf, C. L., Cluett, R., Jolin, A., Burack, J. A., & Hai, T. (2026, October). Age-related variation and sex-based comparisons in insular cortical thickness in youth [Poster]. International Society for Tractography, Banff, Canada.', poster: '/posters/2026-ist-insular-cortical-thickness.pdf' },
  'Cluett, R., Sumpf, C. L., Jolin, A., Burack, J. A., & Hai, T. (2026, October). Age and socioeconomic variation in rostral and caudal anterior cingulate cortex thickness in youth [Poster]. International Society for Tractography, Banff, Canada.',
  'Sumpf, C. L., Ferraro, B., Donciu, L., Friedenberg, V., & Koestner, R. (2026, June 6). Investigating how cultural background and aspirations affect well-being among student sojourners [Poster]. Canadian Psychological Association, Montréal, Canada.',
  { text: 'Sumpf, C. L., Jolin, A., Hai, T., & Burack, J. A. (2026, June 6). Predicting academic functioning in youth using a social determinants of health framework [Poster]. Canadian Psychological Association, Montréal, Canada.', poster: '/posters/2026-cpa-academic-functioning-sdoh.pdf' },
  'Jolin, A., Cluett, R., Sumpf, C. L., Burack, J. A., & Hai, T. (2026, June 5). Association between parent and child attention skills in a community-based sample [Poster]. Canadian Psychological Association, Montréal, Canada.',
  { text: 'Sumpf, C. L., Stillitano, V., Wright, D., Hortuglu, T., Hai, T., & Burack, J. A. (2026, June 3). From risk to assets: A strengths-based developmental approach to Indigenous social determinants of health among Indigenous youth [Poster]. Canadian Developmental Psychology Conference, Montréal, Canada.', poster: '/posters/2026-cdpc-indigenous-sdoh.pdf' },
  { text: 'Sumpf, C. L., Stillitano, V., Lai, J., Boatswain-Jacques, A., O’Connor, R. M., Mushquash, C. J., Wendt, D. C., & Burack, J. A. (2026, May 28). Developmental trajectories of cultural connectedness and resilience among Indigenous youth [Poster]. Jean Piaget Society, Ottawa, Canada.', poster: '/posters/2026-jps-cultural-connectedness-resilience.pdf' },
  { text: 'Sumpf, C. L., Friedenberg, V., & Talwar, V. (2026, March 13). Racial differences in adolescent cyberbullying victimization: The moderating role of perceived school safety [Poster]. CRDH Conference, Montréal, Canada.', poster: '/posters/2026-crdh-cyberbullying-school-safety.pdf' },
  { text: 'Sumpf, C. L., Ginsberg, M., Langille, L., Gazith, A., Stubbert, E., Bertone, A., & Burack, J. A. (2025, November 14). Understanding the link between biological motion processing and social responsiveness in autism: A comparison between two measures [Poster]. SCERT Conference, Montréal, Canada.', poster: '/posters/2025-scert-biological-motion-autism.pdf' },
];

export type Award = { year: string; name: string; by: string; note?: string; poster?: string };
// Awards page: grouped by year (newest first).
export const awards: Award[] = [
  { year: '2026', name: 'CADDRA Student Award', by: 'Canadian ADHD Resource Alliance',
    note: 'Student conference award at the 2026 CADDRA ADHD Conference.' },
  { year: '2026', name: 'Academic Excellence Award', by: 'McGill University',
    note: 'Merit-based recognition of graduate academic achievement.' },
  { year: '2026', name: 'Best Poster Award', by: 'Centre for Research in Human Development Conference',
    poster: '/posters/2026-crdh-cyberbullying-school-safety.pdf' },
  { year: '2025', name: 'Canada First Research Excellence Fund (CFREF)', by: 'McGill University',
    note: 'Research-related funding.' },
  { year: '2025', name: 'Dean’s Loop Lab Award', by: 'McGill University', note: 'Graduate award.' },
  { year: '2025', name: 'Conference Presentation and Travel Grant', by: 'LMU Munich',
    note: 'Support for academic conference presentation and travel.' },
  { year: '2023 – 2024', name: 'Erasmus+ Mobility Scholarship', by: 'European Commission',
    note: 'Mobility support for the exchange semester at Maastricht University.' },
  { year: '2021', name: 'Dr. Hans Riegel Award', by: 'Dr. Hans Riegel Foundation', note: 'Academic distinction.' },
];

export const teaching: Entry[] = [
  { period: '2026 – now', title: 'Co-supervisor, Undergraduate Research Student', by: 'MYST Lab, McGill University',
    bullets: [
      'Co-supervise an undergraduate student’s thesis, providing guidance and feedback on project development and research activities.',
      'Thesis: “The Mediating Role of Physical Appearance in the Relationship Between Family Support and Perceived Self-Efficacy in Peer Interactions”.',
    ] },
  { period: '2024 – now', title: 'Workshop Facilitator — Civic Education',
    by: 'Center for Applied Policy Research (CAP) / Bavarian State Parliament, Germany',
    bullets: ['Facilitate interactive civic-education simulation workshops for high school students, guiding parliamentary decision-making and promoting understanding of democratic institutions, public policy, and state-level legislation.'] },
  { period: '2026', title: 'Guest Lecturer', by: 'Graduate Human Development Course (EDPE 502), McGill University',
    bullets: ['Delivered a graduate-level guest lecture on risk and resilience in human development, linking conceptual frameworks to developmental research.'] },
  { period: '2026', title: 'Expert Training Presentation — Neurodiversity in Schools',
    by: 'Center for Applied Policy Research (CAP) / Bavarian State Parliament, Germany',
    bullets: ['Delivered a professional-training presentation translating evidence on neurodiversity into implications for school environments, educators, and students.'] },
];

export const outreachTimeline: TimelineEntry[] = [
  { period: '2026', html: 'Community-Engaged Research Workshops: First Nations’ voices in research, Healthy Brains Healthy Lives, Montréal.',
    bullets: ['Co-organized knowledge translation workshops with First Nations communities on well-being, priorities for future research, and the inclusion of Indigenous voices in research.'] },
  { period: '2026', html: 'Expert Training Presentation: Neurodiversity in Schools, Center for Applied Policy Research (CAP) / Bavarian State Parliament.',
    bullets: ['Translated evidence on neurodiversity into implications for school environments, educators, and students.'] },
  { period: '2024 – now', html: 'Workshop Facilitator: Civic Education, Center for Applied Policy Research (CAP) / Bavarian State Parliament.',
    bullets: ['Facilitate interactive civic-education simulation workshops for high school students on democratic institutions, public policy, and state-level legislation.'] },
];

export const reviewingTimeline: TimelineEntry[] = [
  { period: '2026 – 2027', html: 'Journal Reviewer, MindPad, Student Journal of the Canadian Psychological Association.',
    bullets: ['Review student manuscripts with detailed written feedback and contribute to editorial decisions.'] },
  { period: '2026', html: 'Conference Abstract Reviewer, EGSS Conference, McGill University.' },
];

export const volunteering: Entry[] = [
  { period: '2026 – now', title: 'Co-Vice-President, Student Life',
    by: 'Education Graduate Students’ Society (EGSS), McGill University',
    logo: '/img/logos/volunteering/egss.png',
    paragraphs: [
      'I joined the EGSS council because I wanted to make graduate student life at McGill more welcoming and connected. As Co-VP of Student Life, I’d like to give students more chances to get to know people outside their program or year through coffee meetups, potlucks, and study breaks, while making it easier for them to find resources, share their work, and meet people they might want to collaborate with.',
      'Part of the role is supporting students one-on-one, which includes helping them understand their options during disputes or disciplinary procedures and representing them on non-academic matters within the Faculty of Education and across McGill. I also work with the VPs for Diversity and Equity to make our events welcoming and accessible.',
    ] },
  { period: '2026 – now', title: 'Peer Reviewer', by: 'Mind Pad, Canadian Psychological Association (CPA)',
    logo: '/img/logos/volunteering/cpa.png',
    paragraphs: [
      'I review student manuscripts for Mind Pad, a national psychology publication run by the Canadian Psychological Association’s Section for Students, and contribute to editorial decisions about which submissions are suitable for publication. What I enjoy about reviewing is giving students feedback they can use in their next draft, whether that means pointing out where an idea comes through clearly or where it could use more development.',
    ] },
  { period: '2019 – now', title: 'Co-Founder, Executive Board Member & Treasurer',
    by: 'Grafing Goes Green e.V.',
    logo: '/img/logos/volunteering/grafing-goes-green.png',
    image: { src: '/img/volunteering/grafing-goes-green.jpg', alt: 'Grafing Goes Green team at the Bürgerenergiepreis award ceremony' },
    paragraphs: [
      'When my whole high school class skipped school to join a Fridays for Future demonstration, we came back wanting to do something in our hometown. After a couple of exhausting weeks of sorting through ideas, we started Grafing Goes Green, which has since become a registered nonprofit.',
      'Our main focus has been making it easier for people to avoid single-use packaging when they eat out or shop locally. Alongside organizing community events and designing school workshops, I worked with several towns in the region to introduce a project that rewarded people for cutting down on plastic waste. As treasurer and a board member, I handle financial planning, legal matters, and formal correspondence with municipalities. Our work received the 2023 Bürgerenergiepreis Oberbayern and recognition through Projekt Nachhaltigkeit 2023, and we placed third in the 2020 Ebersberg district innovation competition.',
    ] },
  { period: '2026', title: 'Community-Engaged Research Workshops — First Nations Voices in Research',
    by: 'Healthy Brains, Healthy Lives (HBHL), McGill University',
    logo: '/img/logos/volunteering/hbhl.png', keepWhole: ['research'],
    image: { src: '/img/volunteering/first-nations-workshop.jpg', alt: 'Naskapi sign at Kawawachikamach', afterWords: 18, shape: 'wide' },
    paragraphs: [
      'As I became more involved in research with Indigenous communities, I had the opportunity to co-organize knowledge translation workshops with people from several First Nations communities. We discussed risk and resilience, autism, and what respectful research grounded in Indigenous knowledge and community priorities could look like. I especially valued the personal stories people shared with us, because hearing what mattered to them and what they wanted researchers to pay attention to reminded me why I went into research in the first place.',
    ] },
  { period: '2025', title: 'Conference Volunteer', by: 'Summit Centre for Education, Research, and Training (SCERT)',
    logo: '/img/logos/volunteering/scert.png',
    image: { src: '/img/volunteering/scert.jpg', alt: 'Flowers in a tote bag from the 2025 SCERT Conference', afterWords: 9, shape: 'square' },
    paragraphs: [
      'I volunteered at a conference on neurodevelopmental conditions organized by the Summit Centre for Education, Research, and Training (SCERT), which connects research with educational practice to support neurodivergent learners. On the day, I helped presenters and keynote speakers and kept the poster sessions running smoothly.',
    ] },
  { period: 'March 2026', title: 'Peer Reviewer', by: 'EGSS Conference, McGill University',
    logo: '/img/logos/volunteering/egss.png',
    paragraphs: [
      'Reviewing abstracts for talks and posters at the EGSS Conference gave me a chance to see what students in other programs were working on, and I especially enjoyed reading about questions I don’t usually encounter in my own research.',
    ] },
];

export const skills = [
  { group: 'Statistics', items: 'R, Stata, SPSS, Python' },
  { group: 'Neuroimaging', items: 'Structural MRI, cortical thickness (FreeSurfer, CBRAIN); diffusion MRI &amp; tractography (MRtrix3, DIPY, TractSeg, StarTrack, Trekker)' },
  { group: 'Experimental methods', items: 'EEG recording and processing, social attention tasks (BM, MOT), standardized cognitive assessments (SST), cortisol-based testing' },
  { group: 'Assessments', items: 'ADOS-2 (formal training, 2026), WIAT-4 Canadian, WASI-II, Trier Social Stress Test' },
  { group: 'Software', items: 'MAXQDA, Q-interactive, SoSci Survey, m-Path' },
  { group: 'Languages', items: 'German (native), English (fluent), French (intermediate), Italian (intermediate), Dutch (beginner)' },
];
