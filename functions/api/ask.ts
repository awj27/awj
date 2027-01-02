// Cloudflare Pages Function: takes a question for Andy from /ask/.
//
// POST /api/ask { question, name?, email? }. The question is kept in the D1 database bound as ASK_DB
// (schema in db/ask.sql) and emailed to Andy through Resend, with the same variables as /api/contact.
// Either one on its own counts as received, so a question is only refused when both fail.

interface Body { question?: unknown; name?: unknown; email?: unknown; website?: unknown; }

interface Env {
  ASK_DB?: D1Database;
  RESEND_API_KEY?: string;
  CONTACT_NOTIFY_EMAIL?: string;
  CONTACT_FROM_ADDRESS?: string;
}

/** Past this many in a day the questions are still kept, but not emailed: the contact form shares the email allowance. */
const EMAILS_A_DAY = 40;
const RECEIVED = 'Got it. Your question is with me.';

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  // a browser always names the site a form was sent from
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) return json({ ok: false, error: 'Please send this from andywhyte.com.' }, 403);

  let body: Body;
  try {
    body = (await request.json()) ?? {};
  } catch {
    return json({ ok: false, error: 'Invalid request body.' }, 400);
  }
  const text = (v: unknown) => (typeof v === 'string' ? v.trim() : '');

  // honeypot: say yes, so bots do not probe
  if (text(body.website)) return json({ ok: true, message: RECEIVED });

  const question = text(body.question);
  const name = text(body.name).replace(/\s+/g, ' ');
  const email = text(body.email).toLowerCase();
  if (question.length < 10) return json({ ok: false, error: 'Please write your question in a sentence.' }, 400);
  if (question.length > 1000) return json({ ok: false, error: 'Please keep it under 1,000 characters.' }, 400);
  if (name.length > 100) return json({ ok: false, error: 'Please shorten your name.' }, 400);
  if (email && (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 320)) return json({ ok: false, error: 'Please check your email address, or leave it empty.' }, 400);

  let kept = false;
  let today = 0;
  if (env.ASK_DB) {
    try {
      await env.ASK_DB.prepare('INSERT INTO questions (question, name, email) VALUES (?, ?, ?)').bind(question, name || null, email || null).run();
      kept = true;
      today = (await env.ASK_DB.prepare("SELECT COUNT(*) AS n FROM questions WHERE created_at > datetime('now', '-1 day')").first<number>('n')) ?? 0;
    } catch (e) {
      console.error('ask: could not keep the question', e);
    }
  }

  let emailed = false;
  if (env.RESEND_API_KEY && today <= EMAILS_A_DAY) {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: env.CONTACT_FROM_ADDRESS ?? 'AWJ Contact <contact@andywhyte.com>',
          to: [env.CONTACT_NOTIFY_EMAIL ?? 'hello@andywhyte.com'],
          ...(email && { reply_to: email }),
          subject: `[Ask Andy] ${question.replace(/\s+/g, ' ').slice(0, 90)}`,
          text: [question, '', `From: ${name || 'no name given'}`, `Email: ${email || 'none given'}`].join('\n'),
        }),
      });
      emailed = res.ok;
      if (!res.ok) console.error('ask: email refused', res.status);
    } catch (e) {
      console.error('ask: email failed', e);
    }
  }

  if (kept || emailed) return json({ ok: true, message: RECEIVED });
  return json({ ok: false, error: 'That did not send. Please email it to hello@andywhyte.com.' }, 502);
};

function json(payload: unknown, status = 200): Response {
  return new Response(JSON.stringify(payload), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
}
