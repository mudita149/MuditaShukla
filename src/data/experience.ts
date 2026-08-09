export interface ExperienceItem {
  index: string;
  title: string;
  org: string;
  description: string;
}

export const experience: ExperienceItem[] = [
  {
    index: '01',
    title: 'National Semi-Finalist',
    org: 'Flipkart GRiD 8.0',
    description: 'Placed in the top 15,000 out of 165,000+ participants nationwide.',
  },
  {
    index: '02',
    title: 'Event Lead',
    org: 'Women in Dev Hackathon',
    description:
      'Spearheaded end-to-end planning and operations for a women-only hackathon with 200+ participants during the college technical fest.',
  },
  {
    index: '03',
    title: 'Technical Event Organizer',
    org: 'IoTics Club — ByteCraft, Tantrafiesta',
    description:
      "Led execution of ByteCraft, the club's flagship technical event, coordinating with a team to keep operations running smoothly.",
  },
];

export const competitiveStats = [
  { value: '650+', label: 'DSA problems solved' },
  { value: '1707', label: 'LeetCode max rating — top 13%' },
  { value: '1513', label: 'CodeChef max rating — 2★' },
];
