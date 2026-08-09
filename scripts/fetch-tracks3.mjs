const queries = [
  'Starboy The Weeknd',
  'You Belong With Me Taylor Swift',
  'Baarishein Anuv Jain',
  'Beauty And A Beat Justin Bieber',
];

for (const q of queries) {
  const url = `https://itunes.apple.com/search?term=${encodeURIComponent(q)}&media=music&limit=4`;
  const res = await fetch(url);
  const data = await res.json();
  console.log('\n=== QUERY:', q, '===');
  for (const r of data.results) {
    console.log(`- "${r.trackName}" by ${r.artistName} | album: ${r.collectionName} | preview: ${!!r.previewUrl}`);
  }
}
