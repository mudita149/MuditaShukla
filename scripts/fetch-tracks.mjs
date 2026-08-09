const queries = [
  'All Too Well Taylor Swift',
  'Khat Navjot Ahuja',
  'Bairan',
  'Cruel Summer Taylor Swift',
  'The Night We Met Lord Huron',
  'Glimpse of Us Joji',
  'Zehnaseeb Vishal Mishra',
  'Tum Se Hi Mohit Chauhan',
  'deja vu Olivia Rodrigo',
  'Heather Conan Gray',
];

for (const q of queries) {
  const url = `https://itunes.apple.com/search?term=${encodeURIComponent(q)}&media=music&limit=3`;
  const res = await fetch(url);
  const data = await res.json();
  console.log('\n=== QUERY:', q, '===');
  for (const r of data.results) {
    console.log(`- "${r.trackName}" by ${r.artistName} | album: ${r.collectionName} | preview: ${!!r.previewUrl} | art: ${r.artworkUrl100}`);
  }
}
