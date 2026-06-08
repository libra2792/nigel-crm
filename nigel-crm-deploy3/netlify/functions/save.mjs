import { getDb } from '../../db/index.mjs';
import { crmStore } from '../../db/schema.mjs';

export default async (req) => {
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json',
  };

  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'POST only' }), { status: 405, headers: corsHeaders });
  }

  try {
    const body = await req.json();
    const data = {
      contacts: Array.isArray(body.contacts) ? body.contacts : [],
      gifts: body.gifts && typeof body.gifts === 'object' ? body.gifts : {},
      sales: Array.isArray(body.sales) ? body.sales : [],
      recruit: Array.isArray(body.recruit) ? body.recruit : [],
      stages: body.stages && typeof body.stages === 'object' ? body.stages : {},
      savedAt: new Date().toISOString(),
    };

    const db = getDb();
    await db.insert(crmStore)
      .values({ key: 'crm_main', data })
      .onConflictDoUpdate({
        target: crmStore.key,
        set: { data, updatedAt: new Date() },
      });

    return new Response(JSON.stringify({ ok: true, saved: true }), {
      status: 200,
      headers: corsHeaders,
    });

  } catch (err) {
    console.error('Save error:', err);
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: corsHeaders,
    });
  }
};

export const config = { path: '/api/save' };
