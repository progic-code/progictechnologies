import type {
  EventItem,
  InitiativeItem,
  MediaItem,
  PressItem,
  SiteProfile,
} from "./types";

export const DEFAULT_PROFILE: SiteProfile = {
  name: "Dineshkumar",
  title: "[Party Role / Designation]",
  party: "Bharatiya Janata Party (BJP)",
  constituency: "[Constituency / District, State]",
  tagline: "Committed to grassroots service, transparent governance, and inclusive national progress.",
  shortBio:
    "Dedicated public representative and grassroots organizer working closely with citizens, youth, and senior party leadership to advance community welfare and nation-building initiatives.",
  fullBio:
    "Dineshkumar is a committed public leader dedicated to strengthening grassroots outreach, supporting youth empowerment, and accelerating community development across [Constituency / District, State]. Through consistent field engagement, public grievance redressal, and active participation in Bharatiya Janata Party organizational programs, this portfolio documents key milestones, leadership interactions, media presence, and ongoing service initiatives.\n\nAll role designations, office contact details, and regional metadata are intentionally masked in this preview and can be updated anytime from the Admin Panel.",
  quote:
    "True leadership is measured not by position, but by the trust of the people and the consistency of service at the grassroots.",
  heroImageUrl: "/images/hero-leader.jpg",
  email: "office@[masked-domain].in",
  phone: "+91 XXXXX XXXXX",
  whatsapp: "+91 XXXXX XXXXX",
  officeAddress: "[Office Building / Street Name], [City / District], [State] - [XXXXXX]",
  officeHours: "Mon – Sat · 10:00 AM – 6:00 PM (Jan Sunwai: [Day/Time])",
  mapEmbedUrl: "",
  social: {
    twitter: "https://x.com/",
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    youtube: "https://youtube.com/",
  },
  stats: [
    { label: "Years of Public Service", value: 12, suffix: "+" },
    { label: "Public Programs Led", value: 340, suffix: "+" },
    { label: "Citizens Connected", value: 50, suffix: "K+" },
    { label: "Community Initiatives", value: 85, suffix: "+" },
  ],
  timeline: [
    {
      year: "[Year – Present]",
      role: "[Current Party Designation]",
      description:
        "Leading constituency outreach, booth-level coordination, and regular public grievance resolution drives across [Region].",
    },
    {
      year: "[Year – Year]",
      role: "[Senior Organizational Role]",
      description:
        "Coordinated large-scale public awareness campaigns, youth leadership conventions, and welfare scheme registration camps.",
    },
    {
      year: "[Year – Year]",
      role: "[Community / Youth Wing Role]",
      description:
        "Built volunteer networks focused on education support, health camps, cleanliness drives, and civic participation.",
    },
    {
      year: "[Year]",
      role: "Entry into Public Service",
      description:
        "Began active grassroots work inspired by the vision of Sabka Saath, Sabka Vikas, Sabka Vishwas, Sabka Prayas.",
    },
  ],
};

export const SEED_MEDIA_ITEMS: MediaItem[] = [
  {
    id: "seed-1",
    title: "Strategic Meeting with Senior Leadership",
    description:
      "Reviewed upcoming organizational milestones, booth-level outreach metrics, and regional welfare priorities with senior party leadership.",
    imageUrl: "/images/highlight-meeting.jpg",
    category: "Senior Leaders",
    kind: "both",
    date: "2026-11-18",
    location: "[City / State Headquarters]",
    featured: true,
    createdAt: 1763424000000,
  },
  {
    id: "seed-2",
    title: "Public Outreach & Citizen Rally",
    description:
      "Addressed thousands of local residents, volunteers, and party workers during the regional public outreach yatra.",
    imageUrl: "/images/highlight-rally.jpg",
    category: "Rallies",
    kind: "both",
    date: "2026-10-29",
    location: "[Constituency Grounds]",
    featured: true,
    createdAt: 1761696000000,
  },
  {
    id: "seed-3",
    title: "Community Health & Welfare Camp",
    description:
      "Organized a free medical screening and welfare scheme enrollment camp serving families across multiple wards.",
    imageUrl: "/images/highlight-community.jpg",
    category: "Community Work",
    kind: "both",
    date: "2026-09-14",
    location: "[Community Hall, District]",
    featured: true,
    createdAt: 1757808000000,
  },
  {
    id: "seed-4",
    title: "Youth Leadership & Volunteer Summit",
    description:
      "Interactive dialogue with young volunteers on civic innovation, digital outreach, and grassroots participation.",
    imageUrl: "/images/highlight-meeting.jpg",
    category: "Events",
    kind: "gallery",
    date: "2026-08-22",
    location: "[Convention Center]",
    featured: false,
    createdAt: 1755820800000,
  },
  {
    id: "seed-5",
    title: "Regional Press Briefing on Development",
    description:
      "Presented quarterly progress updates on community welfare programs and answered questions from print and broadcast journalists.",
    imageUrl: "/images/highlight-rally.jpg",
    category: "Media",
    kind: "highlight",
    date: "2026-07-10",
    location: "[Press Club, City]",
    featured: false,
    createdAt: 1752105600000,
  },
  {
    id: "seed-6",
    title: "Cleanliness & Civic Awareness Drive",
    description:
      "Joined local residents and sanitation volunteers for a morning cleanliness and tree-plantation drive.",
    imageUrl: "/images/highlight-community.jpg",
    category: "Community Work",
    kind: "gallery",
    date: "2026-06-05",
    location: "[Ward / Public Park]",
    featured: false,
    createdAt: 1749081600000,
  },
];

export const SEED_EVENTS: EventItem[] = [
  {
    id: "evt-1",
    title: "Weekly Jan Sunwai (Public Grievance Meet)",
    description:
      "Open-door session for citizens to raise civic concerns, welfare queries, and local development suggestions directly.",
    date: "2026-12-27",
    time: "10:00 AM – 1:00 PM",
    location: "[Public Office, Masked Address]",
    category: "Public Hearing",
    status: "upcoming",
    createdAt: 1766000000000,
  },
  {
    id: "evt-2",
    title: "Booth Workers Coordination Convention",
    description:
      "Reviewing organizational readiness, volunteer onboarding, and neighborhood outreach plans with booth presidents.",
    date: "2027-01-09",
    time: "4:00 PM – 6:30 PM",
    location: "[District Auditorium]",
    category: "Organization",
    status: "upcoming",
    createdAt: 1765900000000,
  },
  {
    id: "evt-3",
    title: "Youth & Student Empowerment Forum",
    description:
      "Career guidance, skill development scheme awareness, and open Q&A with students and young entrepreneurs.",
    date: "2027-01-18",
    time: "11:00 AM – 2:00 PM",
    location: "[City Community Hall]",
    category: "Youth Outreach",
    status: "upcoming",
    createdAt: 1765800000000,
  },
  {
    id: "evt-4",
    title: "Annual Community Health Drive",
    description:
      "Successfully facilitated general health checkups, eye screenings, and nutrition awareness for over 800 attendees.",
    date: "2026-09-14",
    time: "9:00 AM – 4:00 PM",
    location: "[Ward Community Center]",
    category: "Welfare Camp",
    status: "completed",
    createdAt: 1757808000000,
  },
];

export const SEED_PRESS: PressItem[] = [
  {
    id: "press-1",
    title: "Grassroots Outreach Drive Gains Strong Citizen Response",
    outlet: "[Regional Daily Newspaper]",
    summary:
      "Coverage highlighting door-to-door welfare awareness programs and booth-level volunteer participation led by Dineshkumar.",
    date: "2026-11-12",
    type: "News",
    url: "",
    imageUrl: "/images/highlight-rally.jpg",
    createdAt: 1762905600000,
  },
  {
    id: "press-2",
    title: "In Conversation: Youth Participation & Local Governance",
    outlet: "[State News Channel]",
    summary:
      "Interview discussing practical civic initiatives, digital transparency, and empowering first-time voters.",
    date: "2026-10-04",
    type: "Interview",
    url: "",
    imageUrl: "/images/highlight-meeting.jpg",
    createdAt: 1759536000000,
  },
  {
    id: "press-3",
    title: "Keynote Address at Regional Organizational Meet",
    outlet: "Official Transcript",
    summary:
      "Remarks emphasizing disciplined teamwork, responsive public service, and consistent citizen engagement.",
    date: "2026-08-19",
    type: "Speech",
    url: "",
    imageUrl: "/images/highlight-community.jpg",
    createdAt: 1755561600000,
  },
  {
    id: "press-4",
    title: "Press Statement: Civic Infrastructure & Welfare Support",
    outlet: "Office Press Release",
    summary:
      "Official update outlining completed public service camps and upcoming quarterly outreach commitments.",
    date: "2026-07-02",
    type: "Press Release",
    url: "",
    createdAt: 1751414400000,
  },
];

export const SEED_INITIATIVES: InitiativeItem[] = [
  {
    id: "init-1",
    title: "Welfare Scheme Facilitation Helpdesk",
    category: "Governance & Welfare",
    summary:
      "Dedicated weekly assistance desk helping families understand eligibility, paperwork, and enrollment for central and state welfare schemes.",
    impactMetric: "2,400+ Citizens Assisted",
    status: "Ongoing",
    imageUrl: "/images/highlight-community.jpg",
    createdAt: 1760000000000,
  },
  {
    id: "init-2",
    title: "Mobile Health & Eye Screening Camps",
    category: "Healthcare",
    summary:
      "Regular ward-level medical camps partnering with volunteer doctors to deliver preventive checkups and consultations.",
    impactMetric: "18 Camps Conducted",
    status: "Ongoing",
    imageUrl: "/images/highlight-community.jpg",
    createdAt: 1758000000000,
  },
  {
    id: "init-3",
    title: "Youth Skill & Digital Literacy Workshops",
    category: "Youth & Education",
    summary:
      "Practical weekend workshops introducing students and job-seekers to digital tools, resume building, and entrepreneurship programs.",
    impactMetric: "950+ Youth Trained",
    status: "Completed",
    imageUrl: "/images/highlight-meeting.jpg",
    createdAt: 1754000000000,
  },
  {
    id: "init-4",
    title: "Green Ward & Cleanliness Abhiyan",
    category: "Civic Environment",
    summary:
      "Monthly community drives focused on waste segregation awareness, tree plantation, and rejuvenating local public spaces.",
    impactMetric: "3,000+ Saplings Planted",
    status: "Planned",
    imageUrl: "/images/highlight-rally.jpg",
    createdAt: 1751000000000,
  },
];
