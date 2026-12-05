import Link from 'next/link';
export const SECTIONS = {
  characters: ['Character library', 2, 'Edit characters and attach reference images. Characters are already saved when a series is generated; the editor comes in Phase 2.'],
  status: ['Video generation status', 3, 'Live view of image, voice and render jobs. Needs the Phase 3 worker.'],
  calendar: ['Publishing calendar', 4, 'Schedule and track posts. Needs Phase 4 platform connections.'],
  accounts: ['Social accounts', 4, 'Connect YouTube, Instagram and TikTok through their official APIs. Not connected.'],
  analytics: ['Analytics', 5, 'Views, retention and best-performing categories. Needs published posts first.'],
  automation: ['Automation settings', 6, 'Reels per day, times, budget, pause and emergency stop. Not active: nothing runs automatically yet.'],
  'api-settings': ['API and quota settings', 1, 'For now, set keys and limits in Vercel environment variables (see README).'],
};
export default function Nav() {
  return <nav><b>ReelFlow AI</b><Link href="/">Home</Link><Link href="/create">Create</Link><Link href="/series">Series</Link>
    {Object.entries(SECTIONS).map(([k, v]) => <Link key={k} href={`/${k}`}>{v[0]}</Link>)}</nav>;
}
