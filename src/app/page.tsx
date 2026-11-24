import { connection } from 'next/server';

export default async function Home() {
  // Opt out of static prerendering so per-request values (footer year, contact config) stay current.
  await connection();
  return <main />;
}
