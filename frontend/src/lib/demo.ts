/**
 * Demo mode: runs the whole frontend without the backend.
 *
 * The live pipeline (Snowflake, Qdrant, Airflow, OpenAI) is switched off, so a
 * build with NEXT_PUBLIC_DEMO=1 answers every API call from the sample data
 * below. Nothing leaves the browser: no accounts, no email, no model calls.
 * All stories, people, companies and numbers here are invented.
 */
import type {
  AuthRole,
  AuthUser,
  BriefArchiveItem,
  CompanyDetail,
  NewsletterArchiveItem,
  StoredPersona,
  StrategicBriefEnvelope,
} from '@/lib/api';

export const IS_DEMO = process.env.NEXT_PUBLIC_DEMO === '1';
export const REPO_URL = 'https://github.com/bothrara/CurateAI';

type Json = Record<string, unknown>;
export interface DemoCall {
  method: string;
  query?: Record<string, string | number | boolean | undefined>;
  json?: unknown;
  token: string | null;
}
export interface DemoReply {
  status: number;
  body: unknown;
}

const ok = (body: unknown): DemoReply => ({ status: 200, body });
const fail = (status: number, detail: string): DemoReply => ({ status, body: { detail } });

/** YYYY-MM-DD, n days before today. */
const day = (n: number) => new Date(Date.now() - n * 86_400_000).toISOString().slice(0, 10);
const DAYS = [0, 1, 2, 3, 4].map(day);
const at = (d: string, time = '06:30:00') => `${d}T${time}Z`;

// ---- People and companies ---------------------------------------------------
export const DEMO_USERS: Record<AuthRole, AuthUser> = {
  USER: { id: 'reader-1', email: 'reader@example.com', full_name: 'Sam Reader', role: 'USER', company_id: null },
  COMPANY: {
    id: 'owner-1', email: 'content@example.com', full_name: 'Alex Content', role: 'COMPANY',
    company_id: 'company-1', company_name: 'Northwind Data (sample)',
  },
  ADMIN: { id: 'admin-1', email: 'admin@example.com', full_name: 'Demo Admin', role: 'ADMIN', company_id: null },
};

const USERS = [
  DEMO_USERS.USER,
  { ...DEMO_USERS.USER, id: 'reader-2', email: 'reader2@example.com', full_name: 'Jo Reader' },
  DEMO_USERS.COMPANY,
  DEMO_USERS.ADMIN,
];

const company: CompanyDetail = {
  id: 'company-1',
  name: 'Northwind Data (sample)',
  domain: 'example.com',
  industry: 'Data tools',
  description: 'An invented company that sells data quality software to analytics teams.',
  company_size: '51-200',
  target_audience: 'Data engineers and analytics leads',
  key_products: 'Pipeline checks, data contracts',
  content_pillars: 'Data quality, AI in analytics, engineering practice',
  competitors: 'Other data quality tools',
  tone_of_voice: 'Practical and direct',
  content_affinity_weights: {
    llms: 0.55, ai_agents: 0.6, computer_vision: 0.05, security: 0.3, hardware: 0.05,
    software_engineering: 0.65, ai_policy: 0.2, general_ai: 0.4, data_engineering: 0.95, startups: 0.25,
  },
};

const persona: StoredPersona = {
  user_id: 'reader-1',
  job_title: 'Data Engineer',
  seniority: 'Mid-level',
  persona_archetype: 'BUILDER',
  bio_summary: 'Builds data pipelines and is moving toward LLM applications.',
  explicit_category_weights: {
    llms: 0.8, ai_agents: 0.75, computer_vision: 0.1, security: 0.25, hardware: 0.05,
    software_engineering: 0.6, ai_policy: 0.15, general_ai: 0.4, data_engineering: 0.95, startups: 0.2,
  },
  behavioral_category_weights: { data_engineering: 0.7, ai_agents: 0.55, llms: 0.5, security: 0.2 },
};

// ---- Stories ----------------------------------------------------------------
interface Story {
  id: string;
  title: string;
  summary: string;
  status: string;
  score: number;
  size: number;
  before: number;
  categories: Record<string, number>;
}
const STORIES: Story[] = [
  { id: 's1', title: 'Teams test LLM agents with recorded conversations before each release', summary: 'Replaying old conversations against a new prompt shows what broke before users see it. The hard part is keeping the expected answers up to date.', status: 'BREAKING', score: 94, size: 7, before: 2, categories: { ai_agents: 0.9, llms: 0.7, software_engineering: 0.4 } },
  { id: 's2', title: 'Data contracts move from slide decks into the build', summary: 'A failed schema check now stops the deploy, the same way a failed test does. Producers find out first, not the dashboard owner.', status: 'TRENDING', score: 88, size: 5, before: 3, categories: { data_engineering: 0.95, software_engineering: 0.4 } },
  { id: 's3', title: 'Smaller models plus plain code match a larger model on form filling', summary: 'Let the model read and let code decide. Splitting the work cut cost and removed a class of quiet arithmetic errors.', status: 'TRENDING', score: 83, size: 4, before: 1, categories: { llms: 0.85, ai_agents: 0.5 } },
  { id: 's4', title: 'Incremental tables: when a full rebuild is still the better choice', summary: 'On small tables the merge costs more than it saves. A simple size check decides which path a job takes.', status: 'REGULAR', score: 76, size: 3, before: 3, categories: { data_engineering: 0.9 } },
  { id: 's5', title: 'What a prompt injection review looks like for an internal tool', summary: 'A short checklist: what can the model read, what can it write, and who approves the write.', status: 'TRENDING', score: 74, size: 4, before: 2, categories: { security: 0.85, ai_agents: 0.5 } },
  { id: 's6', title: 'Vector search with filters: put the filter before the search', summary: 'Filtering after the search can return almost nothing for small tenants. Indexing the filter field fixes it.', status: 'COMMUNITY-PICK', score: 71, size: 3, before: 1, categories: { data_engineering: 0.6, llms: 0.5 } },
  { id: 's7', title: 'Public agencies publish plain-language guides for buying AI tools', summary: 'The guides ask vendors for test results on local data and a way to switch the system off.', status: 'REGULAR', score: 62, size: 2, before: 2, categories: { ai_policy: 0.9, general_ai: 0.4 } },
  { id: 's8', title: 'Inspecting small parts with a phone camera and 100 labeled photos', summary: 'A pretrained network and a simple classifier were enough. Lighting mattered more than the model.', status: 'REGULAR', score: 58, size: 2, before: 1, categories: { computer_vision: 0.9 } },
  { id: 's9', title: 'Two-person startups are selling workflow tools to local clinics', summary: 'They win on setup time: one afternoon instead of one quarter.', status: 'REGULAR', score: 51, size: 2, before: 0, categories: { startups: 0.85, general_ai: 0.3 } },
  { id: 's10', title: 'Running a language model on a laptop: what the memory bill looks like', summary: 'Context length often costs more memory than people expect. A short table helps pick a size.', status: 'COMMUNITY-PICK', score: 47, size: 2, before: 1, categories: { hardware: 0.7, llms: 0.5 } },
];

const dot = (a: Record<string, number>, b: Record<string, number>) =>
  Object.keys(a).reduce((s, k) => s + a[k] * (b[k] ?? 0), 0);

/** Same idea as the backend: explicit interests blended with learned ones. */
function ranked() {
  const w: Record<string, number> = {};
  for (const [k, v] of Object.entries(persona.explicit_category_weights)) {
    w[k] = 0.6 * v + 0.4 * (persona.behavioral_category_weights[k] ?? v);
  }
  return STORIES.map((s) => {
    const total = Object.values(s.categories).reduce((a, b) => a + b, 0);
    return {
      cluster_id: s.id, title: s.title, summary: s.summary, source_name: 'Sample story',
      score: Math.min(0.99, 0.75 * (dot(s.categories, w) / total) + 0.25 * (s.score / 100)),
      cluster_size: s.size, categories: s.categories, trend_status: s.status,
    };
  }).sort((a, b) => b.score - a.score);
}

const trends = () =>
  STORIES.map((s) => ({
    cluster_id: s.id, title: s.title, summary: s.summary, trend_status: s.status, final_trend_score: s.score,
    cluster_size: s.size, social_popularity_score: s.score * 3, categories: s.categories, created_at: at(DAYS[0]),
    curr_day_count: s.size, prev_day_count: s.before, url: null, source_name: 'Sample story',
  }));

// ---- Newsletter ---------------------------------------------------------------
function newsletterHtml(date: string): string {
  const item = (s: { title: string; summary: string }) =>
    `<tr><td style="padding:14px 0;border-bottom:1px solid #e5e7eb"><b style="font-size:16px;color:#111827">${s.title}</b><p style="margin:6px 0 0;color:#4b5563;font-size:14px;line-height:1.5">${s.summary}</p></td></tr>`;
  const top = ranked().slice(0, 5);
  const rest = STORIES.filter((s) => !top.some((t) => t.cluster_id === s.id)).slice(0, 3);
  return `<!doctype html><body style="margin:0;background:#f3f4f6;font-family:Arial,sans-serif"><table width="100%" style="max-width:640px;margin:0 auto;background:#fff;padding:28px"><tr><td><h1 style="margin:0;font-size:24px;color:#111827">Your CurateAI brief</h1><p style="color:#6b7280;font-size:13px">${date} · sample edition</p><h2 style="font-size:15px;color:#4338ca;margin:22px 0 0">Picked for you</h2><table width="100%">${top.map(item).join('')}</table><h2 style="font-size:15px;color:#4338ca;margin:24px 0 0">Also moving today</h2><table width="100%">${rest.map(item).join('')}</table></td></tr></table></body>`;
}

const newsletters = (userId: string): NewsletterArchiveItem[] =>
  DAYS.map((d, i) => ({
    id: `n-${userId}-${d}`, user_id: userId, edition_date: d, status: 'GENERATED', generated_at: at(d),
    execution_path_taken: 'curate,write,editor_review', final_content: newsletterHtml(d), draft_content: null,
    sent_at: i ? at(d, '07:00:00') : null, delivery_status: i ? 'SENT' : null,
    delivery_recipient: i ? DEMO_USERS.USER.email : null, delivery_message_id: null,
  }));

// ---- Strategic brief --------------------------------------------------------
const TOPICS: Array<Omit<StrategicBriefEnvelope['brief'], 'content_structure' | 'internal_linking_strategy'>> = [
  { opportunity_score: 86.4, urgency_tier: 'ACT_NOW', headline: 'Own the question "who checks the AI agent\'s data?"', blue_ocean_angle: 'Most articles explain how to build agents. Few explain what happens when the tables behind them are wrong. A data quality company can answer that with real failure cases.', editorial_titles: ['Your agent is only as right as its worst table', 'Five data checks to run before you ship an agent', 'What we learned from 12 wrong answers'], primary_keywords: [{ keyword: 'agent evaluation', monthly_volume: 5400, velocity_pct: 62.5 }, { keyword: 'data contracts', monthly_volume: 2900, velocity_pct: 31.2 }, { keyword: 'llm data quality', monthly_volume: 880, velocity_pct: 48 }] },
  { opportunity_score: 73.1, urgency_tier: 'HIDDEN_GEM', headline: 'Explain when not to use incremental models', blue_ocean_angle: 'Vendors push incremental loads everywhere. An honest guide with a size table would stand out and is easy to link to.', editorial_titles: ['Full rebuild or merge? A table to decide', 'The hidden cost of small merges'], primary_keywords: [{ keyword: 'incremental models', monthly_volume: 1900, velocity_pct: 18.4 }, { keyword: 'full refresh', monthly_volume: 720, velocity_pct: -4.1 }] },
  { opportunity_score: 58.9, urgency_tier: 'MONITOR', headline: 'Filtered vector search for multi-tenant products', blue_ocean_angle: 'Interest is growing but still small. Prepare one hands-on piece and publish when volume doubles.', editorial_titles: ['Why your small customers get empty results'], primary_keywords: [{ keyword: 'filtered vector search', monthly_volume: 590, velocity_pct: 22.7 }, { keyword: 'multi-tenant search', monthly_volume: 480, velocity_pct: 6.3 }] },
];

function envelope(i: number): StrategicBriefEnvelope {
  return {
    brief: {
      ...TOPICS[i % TOPICS.length],
      content_structure: [
        { step: 1, title: 'Open with one real failure', description: 'Show the wrong answer first, then the row that caused it.' },
        { step: 2, title: 'Name the check that would have caught it', description: 'Keep it to one query the reader can copy.' },
        { step: 3, title: 'Give the trade-off', description: 'Say what the check costs and when to skip it.' },
        { step: 4, title: 'End with a checklist', description: 'Five lines the reader can paste into a review.' },
      ],
      internal_linking_strategy: 'Link to the pipeline checks page from step 2 and to the data contracts guide from the checklist.',
    },
    reference_sources: [
      { title: 'How the brief agent works', url: `${REPO_URL}#readme`, source_name: 'CurateAI repository' },
    ],
  };
}

function briefMarkdown(e: StrategicBriefEnvelope): string {
  const b = e.brief;
  return `# ${b.headline}\n\n${b.blue_ocean_angle}\n\n## Titles\n${b.editorial_titles.map((t) => `- ${t}`).join('\n')}\n\n## Structure\n${b.content_structure.map((s) => `${s.step}. **${s.title}**: ${s.description}`).join('\n')}`;
}

const briefs = (companyId: string): BriefArchiveItem[] =>
  DAYS.map((d, i) => {
    const e = envelope(i);
    return {
      id: `b-${d}`, company_id: companyId, brief_date: d, brief_content: briefMarkdown(e),
      urgency_tier: e.brief.urgency_tier, created_at: at(d), generated_at: at(d), structured_brief: e,
    };
  });

// ---- Keyword velocity ---------------------------------------------------------
const TERMS: Array<[string, number, number]> = [
  ['agent evaluation', 26, 11], ['data contracts', 21, 14], ['prompt injection', 18, 9], ['vector search', 17, 16],
  ['Delta Lake', 15, 13], ['LangGraph', 14, 8], ['small models', 13, 5], ['schema drift', 11, 10], ['MCP', 11, 6],
  ['feature store', 8, 12], ['fine-tuning', 7, 11], ['notebooks', 5, 9],
];
function velocity(date: string, topN: number) {
  const shift = Math.max(0, DAYS.indexOf(date));
  const results = TERMS.map(([entity, a, b]) => {
    const current = Math.max(1, a - shift);
    const pct = Math.round(((current - b) / b) * 1000) / 10;
    return {
      entity, current, previous: b, total_mentions: current + b, velocity_pct: pct,
      status: pct > 25 ? 'SURGING' : pct < -10 ? 'DECLINING' : 'STABLE',
    };
  }).sort((x, y) => y.velocity_pct - x.velocity_pct);
  const prev = new Date(new Date(`${date}T00:00:00Z`).getTime() - 86_400_000).toISOString().slice(0, 10);
  return { target_date: date, previous_date: prev, total: results.length, results: results.slice(0, topN) };
}

const span = (avg: number, count: number) => ({ count, sum: avg * count, avg_seconds: avg });

// ---- Router -------------------------------------------------------------------
export function demoReply(path: string, { method, query = {}, json, token }: DemoCall): DemoReply {
  const body = (json ?? {}) as Json;
  const p = path.replace(/^\/api\/v1/, '');
  const q = (k: string) => (query[k] === undefined ? undefined : String(query[k]));
  const key = `${method} ${p}`;

  if (key === 'GET /auth/me') {
    const role = token?.replace('demo:', '') as AuthRole | undefined;
    return role && DEMO_USERS[role] ? ok(DEMO_USERS[role]) : fail(401, 'Choose a demo role to continue.');
  }
  if (key === 'POST /auth/login' || key === 'POST /auth/signup') {
    const user = Object.values(DEMO_USERS).find((u) => u.email === body.email);
    return user
      ? ok({ access_token: `demo:${user.role}`, token_type: 'bearer', expires_in: 14_400, user })
      : fail(401, 'This demo has no accounts. Choose one of the three roles.');
  }

  // Reader
  if (key === 'POST /personas/feedback') {
    const cats = (body.article_categories ?? {}) as Record<string, number>;
    const step = body.feedback === 'like' ? 0.12 : body.feedback === 'dislike' ? -0.12 : -0.04;
    for (const [k, v] of Object.entries(cats)) {
      const old = persona.behavioral_category_weights[k] ?? 0.3;
      persona.behavioral_category_weights[k] = Math.min(1, Math.max(0, old + step * v));
    }
    return ok({ user_id: body.user_id, updated_categories: persona.behavioral_category_weights, message: 'Demo: weights changed in this tab only.' });
  }
  if (key === 'POST /personas/manual') {
    Object.assign(persona, { ...body, user_id: 'reader-1' });
    return ok({ user_id: 'reader-1', persona_id: 'demo', status: 'SUCCESS' });
  }
  if (key === 'POST /personas/extract') return fail(501, 'Reading a PDF needs the live backend, which is switched off in this demo.');
  if (method === 'GET' && p.startsWith('/personas/')) return ok(structuredClone(persona));
  if (method === 'PUT' && /^\/admin\/personas\/[^/]+\/categories$/.test(p)) {
    persona.explicit_category_weights = { ...persona.explicit_category_weights, ...(body as Record<string, number>) };
    return ok({ user_id: 'reader-1', explicit_category_weights: persona.explicit_category_weights });
  }
  if (method === 'PUT' && p.startsWith('/admin/personas/')) {
    if (typeof body.bio_summary === 'string') persona.bio_summary = body.bio_summary;
    if (typeof body.job_title === 'string') persona.job_title = body.job_title;
    if (typeof body.seniority === 'string') persona.seniority = body.seniority;
    return ok({ user_id: 'reader-1', status: 'SUCCESS' });
  }
  if (key === 'GET /search/recommendations') {
    return ok({ status: 'SUCCESS', results: ranked().slice(0, Number(q('limit') ?? 5)), semantic_basis: 'sample' });
  }
  if (key === 'GET /trend/top') {
    const all = trends().filter((t) => !q('status') || t.trend_status === q('status'));
    return ok({ total: all.length, results: all.slice(0, Number(q('limit') ?? 20)) });
  }

  // Newsletter
  const edition = q('edition_date') ?? DAYS[0];
  if (key === 'GET /newsletter/available-dates') return ok({ user_id: q('user_id'), dates: DAYS });
  if (key === 'GET /newsletter/preview') {
    if (!DAYS.includes(edition)) return fail(404, 'No edition for this date.');
    const sent = edition !== DAYS[0];
    return ok({
      user_id: q('user_id'), edition_date: edition, html_content: newsletterHtml(edition), already_sent: sent,
      sent_at: sent ? at(edition, '07:00:00') : null, recipient: sent ? DEMO_USERS.USER.email : null, common_count: 3, personal_count: 5,
    });
  }
  if (key === 'POST /newsletter/send') return fail(501, 'Demo: no email is sent.');
  if (key === 'POST /newsletter/b2c') {
    return ok({ status: 'SUCCESS', html_content: newsletterHtml(DAYS[0]), execution_path_taken: ['curate', 'write', 'editor_review'], already_generated: true, generated_at: at(DAYS[0]), edition_date: DAYS[0] });
  }

  // Company
  if (method === 'GET' && p === '/admin/companies') return ok({ total: 1, results: [{ ...company, created_at: at(DAYS[4]) }] });
  if (method === 'GET' && p.startsWith('/admin/companies/')) return ok({ ...company });
  if (method === 'PUT' && p.startsWith('/admin/companies/')) {
    Object.assign(company, body);
    return ok({ company_id: company.id, status: 'SUCCESS' });
  }
  if (key === 'GET /b2b/available-brief-dates') return ok({ company_id: company.id, dates: DAYS });
  if (key === 'GET /b2b/available-velocity-dates') return ok({ dates: DAYS });
  if (key === 'GET /b2b/keyword-velocity') return ok(velocity(q('date') ?? DAYS[1], Number(q('top_n') ?? 30)));
  if (key === 'GET /admin/briefs/archive') return ok({ total: DAYS.length, results: briefs(company.id) });
  if (key === 'POST /b2b/report') {
    const e = envelope(0);
    return ok({ user_id: company.id, report: briefMarkdown(e), status: 'SUCCESS', already_generated: true, generated_at: at(DAYS[0]), brief_date: DAYS[0], structured_brief: e, urgency_tier: e.brief.urgency_tier });
  }

  // Admin
  if (key === 'GET /admin/users') return ok({ total: USERS.length, results: USERS.map((u) => ({ ...u, created_at: at(DAYS[4]) })) });
  if (key === 'GET /admin/newsletters/archive') return ok({ total: DAYS.length, results: newsletters(q('user_id') ?? 'reader-1') });
  if (key === 'GET /admin/newsletters/all') {
    const d = q('date') ?? DAYS[0];
    const results = USERS.filter((u) => u.role === 'USER').map((u) => ({ id: `n-${u.id}`, user_id: u.id, edition_date: d, status: 'GENERATED', generated_at: at(d), execution_path_taken: 'curate,write,editor_review', user_email: u.email, user_full_name: u.full_name }));
    return ok({ date: d, total: results.length, results });
  }
  if (key === 'GET /admin/briefs/all') {
    const d = q('date') ?? DAYS[0];
    const b = briefs(company.id).find((x) => x.brief_date === d) ?? briefs(company.id)[0];
    return ok({ date: d, total: 1, results: [{ id: b.id, company_id: company.id, brief_date: d, urgency_tier: b.urgency_tier, generated_at: at(d), content_length: b.brief_content.length, company_name: company.name, company_domain: company.domain }] });
  }
  if (key === 'GET /admin/stats') {
    return ok({
      users: { total: USERS.length, admins: 1, companies: 1 }, companies: { total: 1 }, personas: { total: 2 },
      newsletters: { generated: 10, sent: 8, today_generated: 2 }, briefs: { generated: 5, today_generated: 1 },
      articles: { total: 170, last_24h: 34, clustered: 170 }, clusters: { total: 50, ranked: STORIES.length },
    });
  }
  if (key === 'GET /metrics/summary') {
    return ok({
      llm: { requests_by_status: { success: 46, error: 1 }, tokens_by_type: { prompt: 81_200, completion: 14_300 }, cost_usd_by_model: { 'sample-model': 0.02 } },
      agents: { newsletter_rejections: 1, node_latency: { 'node_name=curate': span(0.4, 10), 'node_name=write': span(3.1, 11), 'node_name=editor_review': span(1.8, 11), 'node_name=brief_build': span(4.2, 5) } },
      http: { endpoint_latency: {} },
      dags: { triggers_by_outcome: { accepted: 5, rejected: 0 }, trigger_latency: { 'dag_id=ingestion_dag': span(0.21, 5) } },
    });
  }
  if (key === 'GET /health') return ok({ status: 'demo', app_name: 'CurateAI demo', version: 'demo', environment: 'demo', snowflake_version: 'not connected' });
  if (key === 'GET /livez') return ok({ status: 'alive' });

  // Everything left would start a pipeline, create an account or send something.
  return fail(501, 'This action needs the live backend, which is switched off in this demo.');
}
