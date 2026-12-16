// Renders src/ into _site/ with values from site.json.
// Fails (and so blocks deployment) when a required value is missing or a placeholder is left over.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, copyFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const cfg = JSON.parse(readFileSync('site.json', 'utf8'));
const REQUIRED = ['company_name', 'legal_name', 'registered_address', 'contact_email', 'effective_date'];
const missing = REQUIRED.filter((k) => !String(cfg[k] ?? '').trim());
if (missing.length) {
  console.error(`site.json: brak wartości: ${missing.join(', ')}`);
  process.exit(1);
}
if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(cfg.contact_email)) {
  console.error('site.json: contact_email nie wygląda na adres e-mail');
  process.exit(1);
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const values = {
  COMPANY_NAME: esc(cfg.company_name),
  LEGAL_NAME: esc(cfg.legal_name),
  REGISTERED_ADDRESS: esc(cfg.registered_address),
  CONTACT_EMAIL: esc(cfg.contact_email),
  EFFECTIVE_DATE: esc(cfg.effective_date),
  COMPANY_ID_SENTENCE: cfg.company_id ? `, company registration number ${esc(cfg.company_id)}` : '',
  AUTHORITY_SENTENCE: cfg.supervisory_authority ? `, in particular ${esc(cfg.supervisory_authority)}` : '',
};

rmSync('_site', { recursive: true, force: true });
mkdirSync('_site');
for (const file of readdirSync('src')) {
  if (!file.endsWith('.html')) {
    copyFileSync(join('src', file), join('_site', file));
    continue;
  }
  const out = readFileSync(join('src', file), 'utf8').replace(/\{\{([A-Z_]+)\}\}/g, (m, key) => {
    if (!(key in values)) throw new Error(`${file}: nieznany placeholder ${m}`);
    return values[key];
  });
  if (out.includes('{{')) throw new Error(`${file}: został placeholder`);
  writeFileSync(join('_site', file), out);
}
console.log(`zbudowano _site/ (${readdirSync('_site').length} plików)`);
