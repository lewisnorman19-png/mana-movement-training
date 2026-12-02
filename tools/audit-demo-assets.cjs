// Mana Movement: read-only legacy demo inventory audit.
// Run from any directory: node tools/audit-demo-assets.cjs
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
const bridge = fs.readFileSync(path.join(root, 'mana_exercise_asset_bridge_100224.js'), 'utf8');
const match = bridge.match(/const DEMOS = new Set\(`([\s\S]+?)`/);
if (!match) throw new Error('Legacy demo index not found; audit needs updating.');
const names = [...new Set(match[1].trim().split(/\s+/))];
const directory = path.join(root, 'assets', 'exercises');
const signature = Buffer.from('89504e470d0a1a0a','hex');
const hashes = new Map();
const report = names.map(slug => {
  const file = path.join(directory, slug + '-demo.png');
  if (!fs.existsSync(file)) return {slug, status:'missing'};
  const data = fs.readFileSync(file);
  if (data.length < 33 || !data.subarray(0,8).equals(signature) || data.toString('ascii',12,16) !== 'IHDR') return {slug,status:'invalid-png'};
  const sha = crypto.createHash('sha256').update(data).digest('hex');
  const duplicateOf = hashes.get(sha) || null;
  if (!duplicateOf) hashes.set(sha,slug);
  return {slug,status:duplicateOf?'duplicate-bytes':'present-unreviewed',duplicateOf,width:data.readUInt32BE(16),height:data.readUInt32BE(20),bytes:data.length};
});
const totals = report.reduce((out,row)=>(out[row.status]=(out[row.status]||0)+1,out),{});
console.log(JSON.stringify({indexed:names.length,totals,report,visualReviewRequired:true},null,2));
if (report.some(x=>x.status==='missing'||x.status==='invalid-png'||x.status==='duplicate-bytes')) process.exitCode=1;
