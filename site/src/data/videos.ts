// Our YouTube videos, newest first. The picture is the video's own thumbnail, saved in public/videos/ (960 x 540 webp),
// so that no request goes to YouTube before the visitor opens the video. Never add the upload date.
export interface Video { id: string; code: string; title: string; text: string; image: string; }
export const VIDEOS: Video[] = [
  {
    id: 'yr_CgLpRkz8', code: 'BCS301', title: 'How to pass BCS301 Maths',
    text: 'The most repeated questions of all 5 modules, from eight real VTU papers, with a Latin square solved step by step. 6 minutes.',
    image: '/videos/bcs301-how-to-pass.webp'
  },
  {
    id: 'x1lPWMh_hVY', code: '1BAIA103', title: 'How to pass 1BAIA103',
    text: 'The most repeated topics of all 5 modules, from real exam papers and VTU model papers. 5 minutes.',
    image: '/videos/1baia103-how-to-pass.webp'
  }
];
export const videoUrl = (v: Video) => `https://youtu.be/${v.id}`;
export const videosFor = (code: string) => VIDEOS.filter((v) => v.code === code);
