import { neon } from '@neondatabase/serverless';

export default async function handler(req, res) {
  const sql = neon(process.env.DATABASE_URL);
  await sql`create table if not exists scores (id serial primary key, name text not null, score real not null)`;
  if (req.method === 'POST') {
    const name = String(req.body?.name || '').trim().slice(0, 12);
    const score = Number(req.body?.score);
    if (!name || !(score >= 3 && score < 3600)) return res.status(400).json({ error: 'bad score' });
    await sql`insert into scores (name, score) values (${name}, ${score})`;
  }
  res.status(200).json(await sql`select name, score from scores order by score limit 10`);
}
