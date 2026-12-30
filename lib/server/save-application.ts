import { labelOfModel, labelOfType, type PartnerApplication } from '@/lib/partners';

/**
 * Saves a partner application in our dashboard, through the backend.
 *
 *   BACKEND_URL   address of the backend, e.g. http://localhost:8100. Empty = applications are only emailed.
 *   WEBSITE_KEY   secret shared with the backend, which refuses applications without it.
 */
export async function saveApplication(a: PartnerApplication): Promise<'saved' | 'not_configured' | 'failed'> {
  const { BACKEND_URL, WEBSITE_KEY } = process.env;
  if (!BACKEND_URL || !WEBSITE_KEY) return 'not_configured';

  try {
    const res = await fetch(`${BACKEND_URL}/partner-applications`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Website-Key': WEBSITE_KEY },
      body: JSON.stringify({
        partner_type: labelOfType(a.type),
        program: labelOfModel(a.model),
        full_name: a.name,
        email: a.email,
        country: a.country,
        company: a.company,
        phone: a.phone,
        website: a.website,
        services: a.services,
        clients: a.clients,
        project_volume: a.volume,
        message: a.message,
      }),
      signal: AbortSignal.timeout(8_000),
    });
    if (res.ok) return 'saved';
    // The answer can repeat what the person typed, so only the status is logged.
    console.error('[partners] The backend did not save the application. Status:', res.status);
  } catch (err) {
    console.error('[partners] Could not reach the backend', err);
  }
  return 'failed';
}
