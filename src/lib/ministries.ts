import { getCollection } from 'astro:content';

/** Section headings for the Ministries & Groups page, in display order. */
export const teams = {
  fellowship: { label: 'Fellowships & groups', blurb: 'Find people in the same season of life and grow together.' },
  worship: { label: 'Worship & prayer', blurb: 'The Up team: leading the church into God’s presence.' },
  serve: { label: 'Serve teams', blurb: 'The In team: caring for our church family on Sundays and all week.' },
  outreach: { label: 'Outreach', blurb: 'The Out team: taking the love of Jesus to Ibadan and beyond.' },
} as const;

export type Team = keyof typeof teams;

export async function getMinistries() {
  const all = (await getCollection('ministries')).filter((m) => !m.data.draft);
  return (Object.keys(teams) as Team[]).map((team) => ({
    team,
    ...teams[team],
    items: all.filter((m) => m.data.team === team).sort((a, b) => a.data.order - b.data.order || a.data.name.localeCompare(b.data.name)),
  }));
}
