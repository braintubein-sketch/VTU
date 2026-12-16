/**
 * Braintube - Notes PDFs per subject (VTU 2022 / 2025 schemes)
 *
 * Only list files that exist in client/assets/notes/, so every View / Download button works.
 * Subjects without an entry show their modules as "Coming Soon".
 *
 * To add notes for a subject:
 *   1. Put the PDFs in client/assets/notes/<CODE>/  (e.g. client/assets/notes/BCS714D/)
 *   2. Add an entry below, keyed by the subject code used in data.js / data-2025.js:
 *
 *   'BCS714D': {
 *       name: 'Big Data Analytics',
 *       modules: [
 *           { num: 1, title: 'Module title', file: 'BCS714D/BCS714D MODULE 1.pdf', size: '2.1 MB', pages: 40 },
 *           // ...one line per module PDF
 *       ],
 *       complete: { file: 'BCS714D/BCS714D ALL MODULES.pdf', size: '9.8 MB', pages: 210 }  // or null
 *   },
 *
 *   3. Bump the ?v= number on notes-extended.js in pages/subject.html so browsers load the update.
 */

const NotesExtended = {
};

if (typeof window !== 'undefined') {
    window.NotesExtended = NotesExtended;
}
