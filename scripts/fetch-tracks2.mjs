const queries = [
  'The Fate of Ophelia Taylor Swift',
  'Heat Waves Glass Animals',
  'I Think They Call This Love Matthew Ifield',
  'CO2 Prateek Kuhad',
  'Tera Hone Laga Hoon Pritam',
  'For A Reason Karan Aujla',
  'Double Take dhruv',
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
