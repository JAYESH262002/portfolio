const fs = require('fs');
const path = require('path');

const MIME_TYPES = {
  '.pdf': 'application/pdf',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.doc': 'application/msword',
  '.odt': 'application/vnd.oasis.opendocument.text',
  '.rtf': 'application/rtf',
  '.txt': 'text/plain; charset=utf-8'
};

const EXT_PRIORITY = ['.pdf', '.docx', '.doc', '.odt', '.rtf', '.txt'];

function getExtensionRank(filename) {
  const ext = path.extname(filename).toLowerCase();
  const idx = EXT_PRIORITY.indexOf(ext);
  return idx === -1 ? EXT_PRIORITY.length : idx;
}

function listResumeFiles(resumeDir) {
  if (!fs.existsSync(resumeDir)) return [];

  return fs.readdirSync(resumeDir, { withFileTypes: true })
    .filter((entry) => {
      if (!entry.isFile()) return false;
      const name = entry.name;
      return !name.startsWith('.') && !/^readme/i.test(name) && !/^index\.html?$/i.test(name);
    })
    .map((entry) => {
      const fullPath = path.join(resumeDir, entry.name);
      const stat = fs.statSync(fullPath);
      return {
        name: entry.name,
        fullPath,
        size: stat.size,
        mtimeMs: stat.mtimeMs,
        rank: getExtensionRank(entry.name)
      };
    })
    .sort((a, b) => a.rank - b.rank || b.mtimeMs - a.mtimeMs || a.name.localeCompare(b.name));
}

function safeAsciiFilename(name) {
  return path.basename(name).replace(/["\r\n\\]/g, '_');
}

module.exports = function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const resumeDir = path.join(process.cwd(), 'resume');
  const files = listResumeFiles(resumeDir);
  const query = req.query || {};

  if (query.meta === '1') {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    if (!files.length) {
      return res.status(200).json({ found: false, files: [] });
    }
    return res.status(200).json({
      found: true,
      file: files[0].name,
      url: '/api/resume',
      files: files.map((f) => f.name)
    });
  }

  if (!files.length) {
    return res.status(404).json({ error: 'No resume file found in resume/' });
  }

  const selected = files[0];
  const ext = path.extname(selected.name).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const asciiName = safeAsciiFilename(selected.name);
  const encodedName = encodeURIComponent(selected.name);
  const isInline = query.inline === '1' && ext === '.pdf';
  const disposition = isInline ? 'inline' : 'attachment';

  res.setHeader('Content-Type', contentType);
  res.setHeader('Content-Length', String(selected.size));
  res.setHeader('Content-Disposition', `${disposition}; filename="${asciiName}"; filename*=UTF-8''${encodedName}`);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'HEAD') {
    return res.status(200).end();
  }

  return res.status(200).send(fs.readFileSync(selected.fullPath));
};
