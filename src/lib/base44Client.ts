import { createClient } from '@base44/sdk';

/**
 * Thin wrapper around the Base44 SDK for the site's lead forms.
 *
 * - When the app is linked/deployed via the Base44 CLI, `VITE_BASE44_APP_ID`
 *   (and optionally `VITE_BASE44_APP_BASE_URL`) are injected by the CLI, and
 *   submissions are stored in the `Lead` entity through the `submitLead`
 *   backend function.
 * - Without those env vars (e.g. plain `npm run dev` before linking), the
 *   site runs in **demo mode**: submissions are logged to the console and the
 *   UI shows a clear "demo mode" note instead of silently pretending.
 */
const appId = import.meta.env.VITE_BASE44_APP_ID as string | undefined;
const serverUrl = (import.meta.env.VITE_BASE44_APP_BASE_URL as string | undefined) || undefined;

export const base44 = appId ? createClient({ appId, serverUrl }) : null;

export type LeadSubmitResult =
  | { ok: true; demo?: boolean }
  | { ok: false; demo?: boolean; error: string };

export async function submitLead(payload: Record<string, unknown>): Promise<LeadSubmitResult> {
  if (!base44) {
    console.info('[relentless] demo mode — lead captured locally (not sent):', payload);
    return { ok: true, demo: true };
  }

  try {
    const res = await base44.functions.invoke('submitLead', payload);
    if (res?.data?.ok === false) {
      return { ok: false, error: String(res.data.error ?? 'Submission failed') };
    }
    return { ok: true };
  } catch (err) {
    console.error('[relentless] lead submit failed:', err);
    const message = err instanceof Error ? err.message : 'Submission failed';
    return { ok: false, error: message };
  }
}
