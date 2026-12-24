#!/usr/bin/env node
// User-layer local parser for Amazon / AWS Australia (`amazon.jobs`).
// Surfaces Organisational Suitability Assessment (OSA) requirements in `description`
// so `scan.mjs`'s `content_filter.negative` can reject and log them cleanly.

const ORIGIN = 'https://www.amazon.jobs';
const PAGE_SIZE = 100;
const INITIAL_MAX_PAGES = 20;
const HARD_MAX_PAGES = 50;
const OSA_RE = /organi[sz]ational\s+suitability\s+assessment/i;

const str = (v) => (typeof v === 'string' ? v.trim() : '');

function toEpochMs(raw) {
  if (!raw || typeof raw !== 'string') return undefined;
  const parsed = Date.parse(raw.replace(/\s+/g, ' ').trim());
  return Number.isNaN(parsed) ? undefined : parsed;
}

function formatLocation(job) {
  const primary = str(job.normalized_location) || str(job.location);
  const cities = primary ? [primary] : [];
  const seen = new Set(cities);
  for (const entry of Array.isArray(job.locations) ? job.locations : []) {
    let loc;
    try {
      loc = typeof entry === 'string' ? JSON.parse(entry) : entry;
    } catch {
      continue;
    }
    const spelled = str(loc?.location);
    const name = str(loc?.normalizedLocation) || spelled;
    if (name && !seen.has(name) && !seen.has(spelled)) cities.push(name);
    for (const s of [name, spelled]) if (s) seen.add(s);
  }
  return cities.join(' · ');
}

function hasOsaRequirement(job) {
  const blob = [
    job.title,
    job.description,
    job.description_short,
    job.basic_qualifications,
    job.preferred_qualifications,
  ].filter(Boolean).join('\n');
  return OSA_RE.test(blob);
}

async function main() {
  const jobs = [];
  const seen = new Set();
  let maxPages = INITIAL_MAX_PAGES;
  let total = null;

  for (let page = 0; page < maxPages; page++) {
    const url = `${ORIGIN}/en/search.json?normalized_country_code[]=AUS&sort=recent&result_limit=${PAGE_SIZE}&offset=${page * PAGE_SIZE}`;
    const res = await fetch(url, {
      redirect: 'error',
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(15_000),
    });
    if (!res.ok) throw new Error(`amazon-au HTTP ${res.status} on page ${page}`);
    const json = await res.json();
    if (!Array.isArray(json?.jobs)) {
      throw new Error(`amazon-au unexpected payload on page ${page}`);
    }
    if (total === null && Number.isInteger(json.hits)) {
      total = json.hits;
      maxPages = Math.max(maxPages, Math.min(Math.ceil(total / PAGE_SIZE) + 1, HARD_MAX_PAGES));
    }
    const postings = json.jobs;
    if (postings.length === 0) break;

    let fresh = 0;
    for (const j of postings) {
      if (!j || typeof j !== 'object') continue;
      const path = str(j.job_path);
      const title = str(j.title);
      if (!path || !title) continue;
      const jobUrl = /^https?:\/\//i.test(path)
        ? path
        : `${ORIGIN}${path.startsWith('/') ? path : `/${path}`}`;
      if (seen.has(jobUrl)) continue;
      seen.add(jobUrl);
      fresh++;
      const item = {
        title,
        url: jobUrl,
        company: str(j.company_name) || 'Amazon / AWS — Australia',
        location: formatLocation(j),
      };
      const postedAt = toEpochMs(j.posted_date);
      if (postedAt !== undefined) item.postedAt = postedAt;
      if (hasOsaRequirement(j)) {
        item.description = 'Organisational Suitability Assessment';
      }
      jobs.push(item);
    }
    if (fresh === 0 || postings.length < PAGE_SIZE) break;
  }

  process.stdout.write(JSON.stringify(jobs));
}

main().catch((err) => {
  console.error(err?.message || String(err));
  process.exit(1);
});
