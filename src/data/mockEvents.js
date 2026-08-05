/**
 * Mock Data Repository for SMIT Events
 */
export const mockEvents = [
  {
    id: 'event-1',
    title: 'SMIT Annual Grand Hackathon 2025',
    slug: 'smit-grand-hackathon-2025',
    category: 'Hackathon',
    status: 'Upcoming',
    date: 'August 15 - 17, 2025',
    time: '09:00 AM - 06:00 PM',
    location: 'SMIT Main Campus Auditorium, Karachi',
    venue: 'Main Campus & Online Virtual Discord',
    organizer: 'SMIT Innovation & Tech Lab',
    badge: 'Flagship Event',
    speaker: 'Industry Tech Leaders & Alumni',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=800',
    summary: 'A 48-hour continuous coding marathon where SMIT students build solutions for real-world social and business challenges in AI, Web3, and FinTech.',
    description: 'Join over 1,500 talented developers, designers, and innovators competing for grand prize pools, mentorship from top software houses, and immediate job placement opportunities. Mentors from Google Developers, System Limited, and Folio3 will be on ground.',
    agenda: [
      { time: 'Day 1 - 09:00 AM', detail: 'Keynote Address & Challenge Problem Statement Reveal' },
      { time: 'Day 1 - 11:00 AM', detail: 'Hacking Begins & Mentor Speed Dating' },
      { time: 'Day 2 - 02:00 PM', detail: 'Mid-Way Project Review & Technical Checkpoint' },
      { time: 'Day 3 - 03:00 PM', detail: 'Top 10 Final Presentations & Award Ceremony' }
    ]
  },
  {
    id: 'event-2',
    title: 'Generative AI & Agentic Workflows Masterclass',
    slug: 'generative-ai-agentic-masterclass',
    category: 'Workshops',
    status: 'Upcoming',
    date: 'August 24, 2025',
    time: '04:00 PM - 07:00 PM',
    location: 'Online Live Stream & Auditorium',
    venue: 'YouTube Live & SMIT Digital Hall',
    organizer: 'SMIT AI Faculty',
    badge: 'Free Registration',
    speaker: 'Dr. Zeeshan Ali (Head of AI @ SMIT)',
    image: 'https://images.unsplash.com/photo-1591453089816-0fbb971b454c?auto=format&fit=crop&q=80&w=800',
    summary: 'Hands-on practical session covering prompt engineering, building AI Agents with LangChain, and deploying automated workflows.',
    description: 'Dive deep into modern Generative AI technologies. Learn how to connect LLMs with custom enterprise datasets using Retrieval-Augmented Generation (RAG) and automate business tasks using multi-agent systems.',
    agenda: [
      { time: '04:00 PM', detail: 'Introduction to LLMs and RAG Architecture' },
      { time: '05:00 PM', detail: 'Live Code Along: Building an AI Agent with Python' },
      { time: '06:30 PM', detail: 'Q&A, Resources Distribution & Certification' }
    ]
  },
  {
    id: 'event-3',
    title: 'SMIT Tech Career & Job Fair 2025',
    slug: 'smit-tech-career-job-fair',
    category: 'Career Fair',
    status: 'Upcoming',
    date: 'September 05, 2025',
    time: '10:00 AM - 05:00 PM',
    location: 'Expo Centre, Karachi',
    venue: 'Hall #2, Expo Centre',
    organizer: 'SMIT Placement Department',
    badge: 'Job Fair',
    speaker: 'HR Heads from 80+ Tech Companies',
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&q=80&w=800',
    summary: 'Connect directly with top software companies, IT firms, and startups actively recruiting SMIT graduates.',
    description: 'Over 80 leading IT companies including Systems Limited, 10Pointers, Contour Software, and 10Pearls will host live on-the-spot interviews for MERN stack, Python, Flutter, and Graphic Design positions.',
    agenda: [
      { time: '10:00 AM', detail: 'Doors Open & Resume Submission Counters' },
      { time: '11:30 AM', detail: 'Company Pitch Sessions & Tech Talks' },
      { time: '02:00 PM', detail: 'On-Spot Technical Interviews' },
      { time: '04:30 PM', detail: 'Closing Remarks & Offer Letters Distribution' }
    ]
  },
  {
    id: 'event-4',
    title: 'Women in Tech & Leadership Seminar',
    slug: 'women-in-tech-leadership-seminar',
    category: 'Seminars',
    status: 'Past',
    date: 'July 10, 2025',
    time: '02:00 PM - 05:00 PM',
    location: 'SMIT Girls Campus, Gulshan',
    venue: 'Gulshan Campus Auditorium',
    organizer: 'SMIT Women Empowerment Wing',
    badge: 'Inspiring',
    speaker: 'Female Leaders from Tech Ecosystem',
    image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=800',
    summary: 'Empowering female tech enthusiasts with guidance on securing remote freelance contracts and tech careers.',
    description: 'Inspiring stories, career guidance, and practical workshops led by successful women developers and tech CEOs in Pakistan.',
    agenda: [
      { time: '02:00 PM', detail: 'Opening Remarks & Keynote' },
      { time: '03:15 PM', detail: 'Panel Discussion: Overcoming Barriers in STEM' },
      { time: '04:30 PM', detail: 'Networking & Mentorship Circles' }
    ]
  }
];

export const EVENT_CATEGORIES = ['All', 'Hackathon', 'Workshops', 'Career Fair', 'Seminars'];
