import { readFileSync, writeFileSync } from 'node:fs';

const picks = [
  { term: 'Starboy The Weeknd', pick: (r) => r.collectionName === 'Starboy' && r.trackName === 'Starboy (feat. Daft Punk)' },
  { term: 'You Belong With Me Taylor Swift', pick: (r) => r.collectionName === 'Fearless' && r.trackName === 'You Belong With Me' },
  { term: 'Baarishein Anuv Jain', pick: (r) => r.trackName === 'Baarishein' && r.artistName === 'Anuv Jain' && r.collectionName === 'Baarishein - Single' },
  { term: 'Beauty And A Beat Justin Bieber', pick: (r) => r.collectionName === 'Believe (Deluxe Edition)' },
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
