export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  category: 'Clinical Practicum' | 'Therapeutic' | 'Research' | 'Volunteering';
  scope?: string;
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  details: string;
}

export const SITE = {
  name: 'Mohammed Alamour',
  shortTitle: 'Behavioral Research · Human-AI Evaluation · Clinical Psychology',
  tagline:
    'M.A. student in Clinical Psychology and trilingual behavioral researcher (Arabic, Hebrew, English), bridging empirical experimental methods, frontline clinical youth work, and human-centered AI evaluation.',
  location: "Be'er Sheva, Israel",
  workModes: 'South Israel · Remote',
  email: 'mohammed@alamourem.com',
  domain: 'https://alamourem.com',
  linkedin: 'https://www.linkedin.com/in/mohammed-alamour/',
  github: 'https://github.com/alamourem',
  cvPath: '/CV-Mohammed-Alamour-Research.pdf',
  portraitPath: '/images/mohammed-alamour-portrait.jpg',
  availabilityNote:
    'Currently open to part-time (50%–80%) research assistant, human-AI behavioral evaluation, and clinical support opportunities in Be\'er Sheva / South Israel, Remote, or relocation for strong research teams.',
};

export const HIGHLIGHTS = [
  {
    label: 'Graduate Study',
    value: 'M.A. Clinical Psychology',
    detail: 'An-Najah National University (2026–2028)',
  },
  {
    label: 'Empirical Foundation',
    value: 'B.A. Psychology & Philosophy',
    detail: 'Ben-Gurion University of the Negev',
  },
  {
    label: 'Quantitative Stack',
    value: 'R · SPSS · Python · Qualtrics',
    detail: 'Experimental design & statistical analysis',
  },
  {
    label: 'Languages',
    value: 'Arabic · Hebrew · English',
    detail: 'Native Arabic; fluent Hebrew & English',
  },
];

export const FACE_PERCEPTION_STUDY = {
  slug: '/research/face-perception-age-estimation',
  title: 'Static vs. Dynamic Facial Expressions in Age Estimation: Accuracy and Gender-Specific Bias',
  shortTitle: 'Dynamic Motion & Gender Bias in Human Age Estimation',
  institution: 'Ben-Gurion University of the Negev',
  year: '2023',
  role: 'Undergraduate Researcher',
  platform: 'Qualtrics · Repeated-Measures ANOVA',
  summary:
    'A 2×2 within-subjects experiment examining whether dynamic facial expressions (neutral-to-smile transitions) improve human age-estimation accuracy compared to static images. While motion did not improve overall accuracy, it significantly shifted directional bias across face gender—highlighting how aggregate error metrics can mask systematic perceptual bias.',
  keyMetrics: [
    { label: 'Design', value: '2 × 2', note: 'Within-subjects, 60 balanced faces' },
    { label: 'Analyzed Sample', value: 'N = 17', note: '32 recruited (BGU, ages 19–32)' },
    { label: 'Accuracy (Mode)', value: 'p = .914', note: 'No motion gain (F = 0.012)' },
    { label: 'Bias (Gender / Mode)', value: 'p = .007', note: 'Gender η² = .126 · Mode p = .048' },
  ],
  accuracy: {
    label: 'Mean Absolute Error (Accuracy)',
    unit: 'years MAE',
    directionNote: 'Lower values indicate higher accuracy (closer to actual age).',
    anova: [
      { factor: 'Face Gender', stat: 'F(1, 16) = 2.469, p = .136, η² = .046', significant: false },
      { factor: 'Presentation Mode', stat: 'F(1, 16) = 0.012, p = .914, η² < .001', significant: false },
      { factor: 'Gender × Mode', stat: 'F(1, 16) = 0.070, p = .794, η² = .001', significant: false },
    ],
    cells: {
      maleStatic: { mean: 8.53, sd: 3.57 },
      maleDynamic: { mean: 8.36, sd: 2.92 },
      femaleStatic: { mean: 9.11, sd: 3.08 },
      femaleDynamic: { mean: 9.18, sd: 3.24 },
      staticMarginal: { mean: 8.82, sd: 3.32 },
      dynamicMarginal: { mean: 8.77, sd: 3.08 },
      maleMarginal: { mean: 8.44, sd: 3.24 },
      femaleMarginal: { mean: 9.14, sd: 3.15 },
    },
    takeaway:
      'Contrary to the initial hypothesis, 2-second dynamic neutral-to-smile transitions did not improve absolute age-estimation accuracy over sequential static neutral/smiling frames (~8.8 years average absolute error in both conditions).',
  },
  bias: {
    label: 'Directional Bias (Signed Error)',
    unit: 'years signed',
    directionNote: 'Positive values = overestimating age; negative values = underestimating age; 0 = unbiased.',
    anova: [
      { factor: 'Face Gender', stat: 'F(1, 16) = 9.639, p = .007, η² = .126', significant: true },
      { factor: 'Presentation Mode', stat: 'F(1, 16) = 4.608, p = .048, η² = .080', significant: true },
      { factor: 'Gender × Mode', stat: 'F(1, 16) = 1.720, p = .208, η² = .030', significant: false },
    ],
    cells: {
      maleStatic: { mean: 3.13, sd: 5.13 },
      maleDynamic: { mean: 0.76, sd: 4.19 },
      femaleStatic: { mean: 0.39, sd: 5.61 },
      femaleDynamic: { mean: -0.18, sd: 5.7 },
      staticMarginal: { mean: 1.76, sd: 5.36 },
      dynamicMarginal: { mean: 0.29, sd: 4.94 },
      maleMarginal: { mean: 1.94, sd: 4.65 },
      femaleMarginal: { mean: 0.1, sd: 5.65 },
    },
    takeaway:
      'Both face gender (p = .007) and presentation mode (p = .048) significantly shaped directional bias: dynamic stimuli substantially reduced age overestimation for male faces (+3.13 → +0.76 yrs) while shifting female faces from slight overestimation to underestimation (+0.39 → −0.18 yrs).',
  },
  aiBridge:
    'Even when overall accuracy appears flat across conditions, modality (static vs. dynamic media) and subject gender can meaningfully shift systematic error direction. That same measurement principle applies directly to computer vision age-estimation algorithms, digital identity verification, and human-AI evaluation benchmarks.',
  references: [
    'Ambadar, Z., Schooler, J. W., & Cohn, J. F. (2005). Deciphering the enigmatic face: The importance of facial dynamics to interpreting subtle facial expressions. Psychological Science, 16(5), 403–410.',
    'Baltrusaitis, T., Mahmoud, M., & Robinson, P. (2015). Cross-dataset learning and person-specific normalisation for automatic Action Unit detection. IEEE International Conference on Automatic Face and Gesture Recognition (FG), 1–6.',
    'Bruce, V., & Young, A. (1986). Understanding face recognition. British Journal of Psychology, 77(3), 305–327.',
    'Ebner, N. C., Riediger, M., & Lindenberger, U. (2010). FACES—A database of facial expressions in young, middle-aged, and older women and men: Development and validation. Behavior Research Methods, 42(1), 351–362.',
    'Haxby, J. V., Hoffman, E. A., & Gobbini, M. I. (2000). The distributed human neural system for face perception. Trends in Cognitive Sciences, 4(6), 223–233.',
    'Hess, U., Adams, R. B., Jr., & Kleck, R. E. (2009). The face is not an empty canvas: How facial expressions interact with facial appearance. Philosophical Transactions of the Royal Society B, 364(1535), 3497–3504.',
    'Krumhuber, E., Skora, L., Küster, D., & Fou, L. (2017). A review of dynamic datasets for facial expression research. Emotion Review, 5(3), 233–242.',
    'Voelkle, M. C., Ebner, N. C., Lindenberger, U., & Riediger, M. (2012). Let me guess how old you are: Effects of age, gender, and facial expression on perceptions of age. Psychology and Aging, 27(2), 265–277.',
  ],
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Clinical Psychology Intern (Practicum)',
    organization: 'Irfad Emergency Center for Children & Youth at Risk',
    location: 'Emergency-care clinical setting',
    period: 'Oct 2026 – Present',
    category: 'Clinical Practicum',
    scope: 'Mon & Wed (half day)',
    highlights: [
      'Conduct individual therapy sessions with at-risk children and adolescents under clinical supervision.',
      'Work across multicultural family and developmental contexts in a high-sensitivity emergency-care environment.',
    ],
  },
  {
    role: 'Treatment Guide',
    organization: "Beit HaTzva'im",
    location: 'Ashdod, Israel',
    period: 'Jul 2025 – Jul 2026',
    category: 'Therapeutic',
    scope: 'Full-time',
    highlights: [
      'Supported daily living structure and routines, including chores, waking schedules, curfew adherence, and medication-schedule reminders.',
      'Assisted residents with recovery progress, job-search activities, and employment readiness.',
      'Provided consistent emotional support, active listening, and reliable day-to-day guidance.',
    ],
  },
  {
    role: 'Treatment Guide',
    organization: "Al-A'jami Center for Youth Advancement",
    location: 'Tel Aviv–Jaffa, Israel',
    period: '2025 (through Jul 2025)',
    category: 'Therapeutic',
    highlights: [
      'Guided at-risk youth (ages 10–20) in a community center setting, fostering emotional resilience and motivation.',
      'De-escalated conflicts and maintained a safe, structured environment across daily group activities.',
      'Conducted home visits for school-avoidant youth to build trust and encourage re-engagement with education.',
    ],
  },
  {
    role: 'Guide & Teacher',
    organization: 'Tamar Center',
    location: 'Rahat, Israel',
    period: '2024',
    category: 'Therapeutic',
    highlights: [
      'Guided at-risk children and facilitated resilience-building educational activities in multicultural settings.',
    ],
  },
  {
    role: 'Undergraduate Researcher — Face Perception Study',
    organization: 'Ben-Gurion University of the Negev',
    location: "Be'er Sheva, Israel",
    period: '2023',
    category: 'Research',
    highlights: [
      'Designed and executed a counterbalanced 2×2 within-subjects face-perception experiment in Qualtrics.',
      'Managed participant recruitment, protocol execution, quantitative repeated-measures ANOVA analysis, and findings presentation.',
    ],
  },
  {
    role: 'Student Volunteer',
    organization: 'SHAGI Project',
    location: "Be'er Sheva, Israel",
    period: 'Oct 2019 – May 2020',
    category: 'Volunteering',
    highlights: [
      'Taught Arabic to Jewish children and facilitated Arabic–Hebrew coexistence activities fostering mutual respect and cross-cultural collaboration.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'M.A. in Clinical Psychology',
    institution: 'An-Najah National University',
    location: '6-semester graduate program',
    period: 'Summer 2026 – Expected Jun 2028',
    details:
      'Completing 2nd semester alongside clinical practicum at Irfad Emergency Center. Currently formulating Master’s thesis hypothesis.',
  },
  {
    degree: 'B.A. in Psychology & Philosophy',
    institution: 'Ben-Gurion University of the Negev',
    location: "Be'er Sheva, Israel",
    period: '2019 – 2023',
    details:
      'Training in experimental psychology, behavioral research methods, statistical analysis, and analytical philosophy.',
  },
];

export const TOOLKIT = {
  research: {
    title: 'Research & Quantitative',
    tools: ['R', 'SPSS', 'Python', 'Qualtrics', 'Microsoft Excel'],
    methods: [
      'Within-subjects & factorial experimental design',
      'Repeated-measures ANOVA & bias/error analysis',
      'Participant recruitment & protocol management',
      'Quantitative data cleaning & research reporting',
    ],
  },
  clinical: {
    title: 'Clinical & Applied',
    tools: [
      'Individual Youth Therapy (Practicum)',
      'Crisis De-escalation',
      'Active Listening',
      'Home Visits',
      'Recovery & Routine Support',
      'Multicultural Community Work',
    ],
    methods: [
      'Therapeutic rapport with at-risk children & adolescents',
      'Structured residential & community youth guidance',
      'Cross-cultural communication across Arab & Jewish settings',
      'Ethical handling of sensitive clinical contexts',
    ],
  },
  languages: [
    { name: 'Arabic', level: 'Native', pct: 100, note: 'First language; clinical & cultural fluency' },
    { name: 'Hebrew', level: 'Fluent', pct: 95, note: 'Academic, clinical & workplace proficiency' },
    { name: 'English', level: 'Fluent', pct: 95, note: 'Scientific writing, research & global collaboration' },
  ],
};
