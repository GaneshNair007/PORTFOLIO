export type CertProvider =
  | 'IBM'
  | 'Infosys'
  | 'Microsoft'
  | 'McKinsey'
  | 'HackerRank'
  | 'Simplilearn'
  | 'Be10x';

export type CertKind = 'Course Certificate' | 'Skill Assessment' | 'Program / Workshop';

export interface CertificationEntry {
  id: string;
  title: string;
  provider: CertProvider;
  kind: CertKind;
  issued: string;
  credentialId?: string;
  verifyUrl?: string;
  imageUrl?: string;
  note?: string;
}

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: 'infosys-supervised',
    title: 'Supervised Learning Models',
    provider: 'Infosys',
    kind: 'Course Certificate',
    issued: 'Jul 2026',
    credentialId: '190130118',
    imageUrl: '/images/certificates/infosys-supervised-learning.jpg',
  },
  {
    id: 'mckinsey-forward',
    title: 'McKinsey.org Forward Program',
    provider: 'McKinsey',
    kind: 'Program / Workshop',
    issued: 'Jun 2026',
    imageUrl: '/images/certificates/mckinsey-forward-2026.jpg',
  },
  {
    id: 'ms-ai-skills-fest',
    title: 'AI Skills Fest 2026',
    provider: 'Microsoft',
    kind: 'Program / Workshop',
    issued: 'Jun 2026',
    verifyUrl: 'https://www.credly.com/badges/b9a3672d-8381-4039-aa8a-58aa70ff14b6/linked_in_profile',
    imageUrl: '/images/certificates/microsoft-ai-skills-fest-2026.jpg',
  },
  {
    id: 'hackerrank-sql',
    title: 'SQL (Basics)',
    provider: 'HackerRank',
    kind: 'Skill Assessment',
    issued: 'Jun 2026',
    credentialId: '450B5A8706CC6',
    verifyUrl: 'https://www.hackerrank.com/certificates/450b5a870cc6',
    imageUrl: '/images/certificates/hackerrank-sql-basics.jpg',
  },
  {
    id: 'ibm-sql',
    title: 'Databases and SQL for Data Science with Python',
    provider: 'IBM',
    kind: 'Course Certificate',
    issued: 'May 2026',
    credentialId: 'L0QFECDPISWX',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/records/L0QFECDPISWX',
    imageUrl: '/images/certificates/ibm-databases-sql.jpg',
  },
  {
    id: 'infosys-preprocessing',
    title: 'Introduction to Data Preprocessing',
    provider: 'Infosys',
    kind: 'Course Certificate',
    issued: 'Mar 2026',
    imageUrl: '/images/certificates/infosys-data-preprocessing.jpg',
  },
  {
    id: 'simplilearn-c',
    title: 'C Programming Basics',
    provider: 'Simplilearn',
    kind: 'Course Certificate',
    issued: 'Mar 2026',
    credentialId: '9940425',
    verifyUrl: 'https://lms.simplilearn.com/courses/5920/C%20Programming%20Basics/certificate/download-skillup',
    imageUrl: '/images/certificates/simplilearn-c-basics.jpg',
  },
  {
    id: 'ibm-stats',
    title: 'Statistics for Data Science with Python',
    provider: 'IBM',
    kind: 'Course Certificate',
    issued: 'Mar 2026',
    credentialId: 'PKZFLXKR6FGC',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/records/PKZFLXKR6FGC',
    imageUrl: '/images/certificates/ibm-statistics-python.jpg',
  },
  {
    id: 'ibm-python-project',
    title: 'Python Project for Data Science',
    provider: 'IBM',
    kind: 'Course Certificate',
    issued: 'Mar 2026',
    credentialId: '31P9RLY6B094',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/records/31P9RLY6B094',
  },
  {
    id: 'ibm-python-ai',
    title: 'Python for Data Science, AI & Development',
    provider: 'IBM',
    kind: 'Course Certificate',
    issued: 'Feb 2026',
    credentialId: 'R9CNSAUNMVGY',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/records/R9CNSAUNMVGY',
    imageUrl: '/images/certificates/ibm-python-ai-dev.jpg',
  },
  {
    id: 'simplilearn-powerbi',
    title: 'Microsoft Power BI for Beginners',
    provider: 'Simplilearn',
    kind: 'Course Certificate',
    issued: 'Feb 2026',
    credentialId: '9816855',
    imageUrl: '/images/certificates/simplilearn-power-bi.jpg',
    note: 'Issued via Simplilearn SkillUP portal (not an official Microsoft certification).',
  },
  {
    id: 'be10x-ai-tools',
    title: 'AI Tools Workshop',
    provider: 'Be10x',
    kind: 'Program / Workshop',
    issued: 'Feb 2026',
    credentialId: '0270772f-3809-4400-b29b-1e1c61cd0997991379',
    verifyUrl: 'https://certx.in/certificate/0270772f-3809-4400-b29b-1e1c61cd0997991379',
    imageUrl: '/images/certificates/be10x-ai-tools.jpg',
  },
];
