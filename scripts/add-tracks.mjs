import { readFileSync, writeFileSync } from 'node:fs';

const picks = [
  { term: 'The Fate of Ophelia Taylor Swift', pick: (r) => r.collectionName === 'The Life of a Showgirl' },
  { term: 'Heat Waves Glass Animals', pick: (r) => r.collectionName === 'Dreamland' && r.trackName === 'Heat Waves' },
  { term: 'I Think They Call This Love Matthew Ifield', pick: (r) => r.artistName === 'Matthew Ifield' },
  { term: 'CO2 Prateek Kuhad', pick: (r) => r.collectionName === 'The Way That Lovers Do' && r.trackName === 'Co2' },
  {
    term: 'Tera Hone Laga Hoon Pritam Ajab Prem',
    pick: (r) => r.trackName === 'Tera Hone Laga Hoon' && r.collectionName?.includes('Ajab Prem'),
  },
  { term: 'For A Reason Karan Aujla Ikky', pick: (r) => r.collectionName === 'P-POP CULTURE' },
  { term: 'double take dhruv single', pick: (r) => r.collectionName === 'double take - Single' },
];

const newTracks = [];
for (const p of picks) {
  const url = `https://itunes.apple.com/search?term=${encodeURIComponent(p.term)}&media=music&limit=10`;
  const res = await fetch(url);
  const data = await res.json();
  const match = data.results.find(p.pick) ?? data.results[0];
  if (!match) {
    console.error('NO MATCH for', p.term);
    continue;
  }
  newTracks.push({
    title: match.trackName,
    artist: match.artistName,
    album: match.collectionName,
    previewUrl: match.previewUrl,
    artwork: match.artworkUrl100.replace('100x100bb', '600x600bb'),
    durationMs: match.trackTimeMillis,
  });
  console.log('picked:', match.trackName, '—', match.artistName);
}

const src = readFileSync('src/data/tracks.ts', 'utf8');
const marker = 'export const tracks: Track[] = [';
const idx = src.indexOf(marker);
const before = src.slice(0, idx + marker.length);
const rest = src.slice(idx + marker.length);
const closeIdx = rest.lastIndexOf('];');
const existingBody = rest.slice(0, closeIdx);

const newBody = newTracks.map((t) => '  ' + JSON.stringify(t)).join(',\n');
const merged = `${before}${existingBody.replace(/[,\s]+$/, '')},\n${newBody},\n];\n`;

writeFileSync('src/data/tracks.ts', merged);
console.log(`\nAppended ${newTracks.length} tracks to src/data/tracks.ts`);
