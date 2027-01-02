// Site-wide settings: change these in one place.
export const SITE = {
  name: 'VTU Star',
  url: 'https://vtustar.com',
  tagline: 'Learn. Prepare. Shine.',
  description:
    'Free VTU notes, SIMP (important) questions with answers, syllabus and SGPA/CGPA calculators for the 2022 and 2025 schemes, all branches and semesters.',
  email: 'contact@vtustar.com',
  whatsapp: 'https://whatsapp.com/channel/0029VbBLfm7K5cDDwzRUOc00',
  telegram: 'https://t.me/braintubevtu',
  youtube: 'https://www.youtube.com/@vtustarhandle',
  instagram: 'https://www.instagram.com/vtustar_edu/',
  // WhatsApp community and its year-wise groups (invite links). To change a link, edit it here only.
  community: 'https://chat.whatsapp.com/LcOSglohf5THPFHFccjcRq',
  groups: [
    { year: 1, label: '1st Year', sems: 'Semesters 1 and 2', url: 'https://chat.whatsapp.com/IFvmEz6ncy2HBlnquj741A' },
    { year: 2, label: '2nd Year', sems: 'Semesters 3 and 4', url: 'https://chat.whatsapp.com/Gz6SZBGm4XzLOW0M2kbxMu' },
    { year: 3, label: '3rd Year', sems: 'Semesters 5 and 6', url: 'https://chat.whatsapp.com/Km5QxBqMLRVKy7LiKR5b2V' },
    { year: 4, label: 'Final Year', sems: 'Semesters 7 and 8', url: 'https://chat.whatsapp.com/LG6nveHar44GH4L0b0NRtb' }
  ],
  // Google Search Console ownership tag: keep it, or the site loses verification
  googleVerification: '2z3dNUz6FzmMe0W0c6LFRFhiempB92H8OcAx9VgMDaU',
  // Google AdSense publisher id (also in public/ads.txt)
  adsenseClient: 'ca-pub-2703338145574896',
  // Notes pages have the PDF and the same notes as text. Pages with only a PDF never get ads.
  adsOnPdfPages: true,
  // Lists of links, the updates list and the upload form: Google allows no ads on pages that only lead to other pages
  adsOnListPages: false,
  // The page with project kits and prices, hidden until AdSense has approved the site.
  // To show it again: set this to true and rename src/pages/_projects to src/pages/projects.
  projectsPage: false,
  // Backend that receives contributed notes
  apiBase: 'https://braintube-api.onrender.com',
  vtuSyllabusUrl: 'https://vtu.ac.in/en/b-e-scheme-syllabus/',
  vtuResultsUrl: 'https://results.vtu.ac.in/'
};

/** WhatsApp group for a semester: 1-2 first year, 3-4 second, 5-6 third, 7-8 final. */
export const groupForSem = (sem: number) => SITE.groups[Math.min(4, Math.max(1, Math.ceil(sem / 2))) - 1];
