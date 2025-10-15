import fs from 'fs';
import path from 'path';

export async function POST(req) {
  try {
    const contentType = req.headers.get('content-type') || '';
    if (!contentType.includes('multipart/form-data')) {
      return new Response(JSON.stringify({ error: 'Expected multipart/form-data' }), { status: 400 });
    }

    // Note: web-standard multipart parsing isn't available in Node by default here.
    // For a simple dev-only implementation, we'll read the raw buffer and try a naive parse.
    const boundaryMatch = contentType.match(/boundary=(.*)$/);
    if (!boundaryMatch) return new Response(JSON.stringify({ error: 'No boundary' }), { status: 400 });
    const boundary = boundaryMatch[1];
    const arrayBuffer = await req.arrayBuffer();
    const buf = Buffer.from(arrayBuffer);
    const parts = buf.toString('binary').split('--' + boundary);

    // Find the file part (first with filename)
    let filePart = parts.find(p => p.includes('filename="'));
    if (!filePart) return new Response(JSON.stringify({ error: 'No file found' }), { status: 400 });

    const nameMatch = filePart.match(/filename="(.+?)"/);
    const filename = nameMatch ? nameMatch[1] : `upload-${Date.now()}`;
    // extract binary after double CRLF
    const idx = filePart.indexOf('\r\n\r\n');
    const fileContent = filePart.slice(idx + 4, filePart.length - 2); // remove trailing CRLF

    const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
    if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

    const filePath = path.join(uploadsDir, filename);
    fs.writeFileSync(filePath, Buffer.from(fileContent, 'binary'));

    const publicUrl = '/uploads/' + filename;
    return new Response(JSON.stringify({ ok: true, url: publicUrl }), { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: String(err) }), { status: 500 });
  }
}
