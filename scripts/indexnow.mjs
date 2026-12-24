/**
 * IndexNow URL submission script for atlantaplumbings.com
 *
 * USAGE:
 *   Run ONLY AFTER deploying so the verification key file is live at:
 *   https://atlantaplumbings.com/8f4c2a91d6b74e03a5c19f27b84d6e50.txt
 *
 *   Command:
 *     npm run indexnow
 */

const HOST = 'atlantaplumbings.com';
const KEY = '8f4c2a91d6b74e03a5c19f27b84d6e50';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const URL_LIST = [
  'https://atlantaplumbings.com/',
  'https://atlantaplumbings.com/plumber-atlanta-open-now',
  'https://atlantaplumbings.com/blog/georgia-plumbing-permits-when-required',
  'https://atlantaplumbings.com/quote',
  'https://atlantaplumbings.com/services'
];

async function submit() {
  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: URL_LIST
  };

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload)
  });

  const body = await res.text();
  console.log(`IndexNow HTTP ${res.status}${body ? `\n${body}` : ''}`);

  if (res.status !== 200 && res.status !== 202) {
    process.exit(1);
  }
}

submit().catch((err) => {
  console.error('IndexNow submission failed:', err);
  process.exit(1);
});
