// submitLead — validates a website form submission and stores it in the
// `Lead` entity. Called from the frontend via the Base44 SDK:
//
//   base44.functions.invoke('submitLead', { ...formData, variant: 'consultation' })
//
// Runs on Deno in Base44's hosted backend. Deploy with `base44 deploy`
// (or `base44 functions deploy submitLead`).
import { createClientFromRequest } from 'npm:@base44/sdk';

const ALLOWED_VARIANTS = ['contact', 'consultation', 'intake'];

export default async function (req: Request): Promise<Response> {
  try {
    const base44 = createClientFromRequest(req);

    const body = await req.json().catch(() => ({}));

    const variant = String(body.variant ?? 'consultation');
    if (!ALLOWED_VARIANTS.includes(variant)) {
      return Response.json({ ok: false, error: 'Invalid form variant' }, { status: 400 });
    }

    const firstName = String(body.firstName ?? '').trim();
    const lastName = String(body.lastName ?? '').trim();
    const email = String(body.email ?? '').trim();
    const phone = String(body.phone ?? '').trim();

    if (!firstName || !lastName) {
      return Response.json({ ok: false, error: 'First and last name are required' }, { status: 400 });
    }
    if (!email && !phone) {
      return Response.json({ ok: false, error: 'An email or phone number is required' }, { status: 400 });
    }

    const lead = await base44.asServiceRole.entities.Lead.create({
      variant,
      firstName,
      lastName,
      email,
      phone,
      scoreRange: body.scoreRange ? String(body.scoreRange) : '',
      goals: Array.isArray(body.goals) ? body.goals.map(String) : [],
      message: body.message ? String(body.message).slice(0, 5000) : '',
      city: body.city ? String(body.city) : '',
      state: body.state ? String(body.state) : '',
      source: req.headers.get('referer') ?? '',
      status: 'new',
    });

    return Response.json({ ok: true, id: lead.id });
  } catch (error) {
    console.error('submitLead error:', error);
    const message = error instanceof Error ? error.message : 'Internal error';
    return Response.json({ ok: false, error: message }, { status: 500 });
  }
}
