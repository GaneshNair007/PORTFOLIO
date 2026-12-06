export type AchievementTier =
  | 'Runner-Up'
  | 'Winner / Selected'
  | 'Finalist / Ranked'
  | 'Workshop & Community';

export interface AchievementEntry {
  id: string;
  event: string;
  organizer: string;
  year: string;
  result: string;
  tier: AchievementTier;
  project?: string;
  detail: string;
  certificateId?: string;
  imageUrl?: string;
  linkUrl?: string;
}

export const ACHIEVEMENTS: AchievementEntry[] = [
  {
    id: 'ieee-eif-2026',
    event: 'IEEE Entrepreneurship & Innovation Fellowship 2026',
    organizer: 'IEEE Maharashtra Section EIG',
    year: '2026',
    result: '2nd Place — Grand Finale',
    tier: 'Runner-Up',
    detail: 'Team achievement recognized at the IEEE Maharashtra Section EIG Grand Finale.',
    imageUrl: '/images/portrait/ganesh-ieee-trophy.jpg',
  },
  {
    id: 'flip-the-switch-2026',
    event: 'WeMakeDevs Flip the Switch 2026',
    organizer: 'WeMakeDevs x DevTools Academy (powered by Switch AI)',
    year: '2026',
    result: 'Winner — Top 20 Projects Track',
    tier: 'Winner / Selected',
    project: 'Ship Court HQ (switch-AI)',
    detail: 'Recognized in the Top 20 Projects Track (Nov 4 to 7, 2026) and selected among 20 projects for exclusive swag.',
    certificateId: 'YBCVHRKZ4P',
    imageUrl: '/images/achievements/flip-the-switch-2026.jpg',
  },
  {
    id: 'aether-hackconquest-2026',
    event: 'AETHER HackConquest 2026',
    organizer: 'TechCatalyst x TSDW (Thakur College of Engineering & Technology)',
    year: '2026',
    result: 'Top 15 (among 1,332 registrations)',
    tier: 'Finalist / Ranked',
    project: 'NAYAN',
    detail: 'Team Group from Symbiosis Institute of Technology, Pune reached Top 15 out of 1,332 registrations.',
    imageUrl: '/images/achievements/aether-hackconquest-2026.jpg',
  },
  {
    id: 'scrape-verse-2026',
    event: 'Into the Scrape-Verse 2026',
    organizer: 'WeMakeDevs x Bright Data',
    year: '2026',
    result: 'Top 50 Selected Projects (7,000+ registrations)',
    tier: 'Finalist / Ranked',
    project: 'Signal Atlas',
    detail: 'Selected among the top 50 projects across more than 7,000 hackathon registrations.',
  },
  {
    id: 'amd-devmaster-2026',
    event: 'AMD AI DevMaster Hackathon 2026',
    organizer: 'AMD',
    year: 'Aug 2026',
    result: 'Certificate of Completion — Track: Agentic AI',
    tier: 'Workshop & Community',
    project: 'Agentic_Ops / AI SRE',
    detail: 'Built and submitted the Agentic_Ops incident triage prototype in the Agentic AI track.',
    imageUrl: '/images/achievements/amd-ai-devmaster-2026.jpg',
  },
  {
    id: 'web-scraping-rank-8',
    event: 'Web Scraping Competition',
    organizer: 'External competition (event details pending confirmation)',
    year: '2026',
    result: 'Rank 8',
    tier: 'Finalist / Ranked',
    detail: 'Kept distinct from Signal Atlas pending confirmation of the original event listing.',
  },
  {
    id: 'unesco-youth-2026',
    event: 'UNESCO Youth Hackathon 2026',
    organizer: 'UNESCO',
    year: 'Oct 2026',
    result: 'Certificate of Participation',
    tier: 'Workshop & Community',
    detail: 'Submitted a project for "Play Your Part: Youth Designing the Future of Media and Information Literacy" (Oct 24, 2026).',
    imageUrl: '/images/achievements/unesco-youth-hackathon-2026.jpg',
  },
  {
    id: 'vicodathon-2026',
    event: 'ViCoDathon 2026',
    organizer: 'AB Talks',
    year: 'Aug 2026',
    result: 'Certificate of Participation',
    tier: 'Workshop & Community',
    detail: 'Participated in India’s AI Vibe Coding Hackathon (issued Aug 14, 2026).',
    certificateId: 'ABT-HK-96XBQ',
    imageUrl: '/images/achievements/vicodathon-2026.jpg',
  },
  {
    id: 'build-with-codex-2026',
    event: 'Build With Codex 2026',
    organizer: 'OpenAI / Community Workshop',
    year: '2026',
    result: 'Selected Workshop Participant',
    tier: 'Workshop & Community',
    detail: 'Selected participant at the Build With Codex 2026 engineering workshop.',
    imageUrl: '/images/portrait/ganesh-build-codex.jpg',
  },
  {
    id: 'bharat-builds-tour-2026',
    event: 'Bharat Builds Tour — First Commit, Event 01',
    organizer: 'WeMakeDevs × AWS',
    year: '20 Sep 2026',
    result: 'Certificate of Participation',
    tier: 'Workshop & Community',
    detail: 'Participated in the first Bharat Builds Tour event.',
  },
  {
    id: 'hacktoberfest-2026',
    event: 'Hacktoberfest 2026',
    organizer: 'DEV / DigitalOcean',
    year: '2026',
    result: 'Challenge Completion Badge',
    tier: 'Workshop & Community',
    project: 'CalmQueue',
    detail: 'Earned the DEV Hacktoberfest 2026 Challenge Completion badge.',
    imageUrl: '/images/achievements/hacktoberfest-2026.jpg',
  },
];
