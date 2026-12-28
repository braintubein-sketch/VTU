// Site-wide settings: change these in one place.
export const SITE = {
  name: 'Braintube',
  url: 'https://braintube.site',
  tagline: 'Free VTU notes, SIMP questions, syllabus and SGPA tools',
  description:
    'Free VTU notes, SIMP (important) questions with answers, syllabus and SGPA/CGPA calculators for the 2022 and 2025 schemes, all branches and semesters.',
  email: 'braintube.in@gmail.com',
  whatsapp: 'https://whatsapp.com/channel/0029VbBLfm7K5cDDwzRUOc00',
  telegram: 'https://t.me/braintubevtu',
  youtube: 'https://www.youtube.com/@braintube-v9w',
  instagram: 'https://www.instagram.com/braintube_vtu/',
  // WhatsApp community and its year-wise groups (invite links). To change a link, edit it here only.
  community: 'https://chat.whatsapp.com/ICVRvC45uGLChbHdG733oS',
  groups: [
    { year: 1, label: '1st Year', sems: 'Semesters 1 and 2', url: 'https://chat.whatsapp.com/KP6ExoYx5OdCNeEcWE3H4D' },
    { year: 2, label: '2nd Year', sems: 'Semesters 3 and 4', url: 'https://chat.whatsapp.com/EM37kpPh4hLID7wEuWX1J0' },
    { year: 3, label: '3rd Year', sems: 'Semesters 5 and 6', url: 'https://chat.whatsapp.com/CvIOs9u6df18Svp0RVaH2M' },
    { year: 4, label: 'Final Year', sems: 'Semesters 7 and 8', url: 'https://chat.whatsapp.com/B9py8Rz9JHG6TreCG8bpU2' }
  ],
  // Google Search Console ownership tag: keep it, or the site loses verification
  googleVerification: '2z3dNUz6FzmMe0W0c6LFRFhiempB92H8OcAx9VgMDaU',
  // Google AdSense publisher id (also in public/ads.txt)
  adsenseClient: 'ca-pub-2703338145574896',
  // Backend that receives contributed notes
  apiBase: 'https://braintube-api.onrender.com',
  vtuSyllabusUrl: 'https://vtu.ac.in/en/b-e-scheme-syllabus/',
  vtuResultsUrl: 'https://results.vtu.ac.in/'
};

/** WhatsApp group for a semester: 1-2 first year, 3-4 second, 5-6 third, 7-8 final. */
export const groupForSem = (sem: number) => SITE.groups[Math.min(4, Math.max(1, Math.ceil(sem / 2))) - 1];
