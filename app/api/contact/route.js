import fs from 'fs';
import path from 'path';

export async function POST(req) {
  try {
    const body = await req.json();

    // For now, append submissions to a file in data/ (development only)
    const dataDir = path.join(process.cwd(), 'data');
    if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
    const submissionsFile = path.join(dataDir, 'submissions.json');

    let current = [];
    try { current = JSON.parse(fs.readFileSync(submissionsFile, 'utf-8') || '[]'); } catch (e) { current = []; }
    current.push({ ...body, receivedAt: new Date().toISOString() });
    fs.writeFileSync(submissionsFile, JSON.stringify(current, null, 2));

    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ ok: false, error: String(err) }), { status: 500 });
  }
}
