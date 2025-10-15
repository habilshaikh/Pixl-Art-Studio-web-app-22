import fs from 'fs';
import path from 'path';

const dataFile = path.join(process.cwd(), 'data', 'content.json');

export async function GET() {
  try {
    const raw = fs.readFileSync(dataFile, 'utf-8');
    return new Response(raw, { status: 200, headers: { 'Content-Type': 'application/json' } });
  } catch (err) {
    return new Response(JSON.stringify({ error: 'Could not read content' }), { status: 500 });
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    fs.writeFileSync(dataFile, JSON.stringify(body, null, 2), 'utf-8');
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: 'Could not save content' }), { status: 500 });
  }
}