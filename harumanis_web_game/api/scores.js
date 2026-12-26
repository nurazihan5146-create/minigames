import { neon } from '@neondatabase/serverless';

export default async function handler(req, res) {
  const sql = neon(process.env.DATABASE_URL);
  await sql`create table if not exists pest_scores (id serial primary key, name text not null, score real not null)`;
  if (req.method === 'POST') {
    const name = String(req.body?.name || '').trim().slice(0, 12);
    const score = Number(req.body?.score);
    if (!name || !(score >= 0 && score <= 500)) return res.status(400).json({ error: 'bad score' });
    await sql`insert into pest_scores (name, score) values (${name}, ${score})`;
  }
  res.status(200).json(await sql`select name, score from pest_scores order by score desc limit 10`);
}
