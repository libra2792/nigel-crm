import { eq } from 'drizzle-orm';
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

  try {
    const db = getDb();
    const rows = await db.select().from(crmStore).where(eq(crmStore.key, 'crm_main')).limit(1);
    const data = rows[0]?.data || {};

    return new Response(JSON.stringify({
      contacts: Array.isArray(data.contacts) ? data.contacts : [],
      gifts: data.gifts || {},
      sales: Array.isArray(data.sales) ? data.sales : [],
      recruit: Array.isArray(data.recruit) ? data.recruit : [],
      stages: data.stages || {},
    }), { status: 200, headers: corsHeaders });

  } catch (err) {
    console.error('Load error:', err);
    return new Response(JSON.stringify({ error: err.message, contacts: [], gifts: {}, sales: [], recruit: [], stages: {} }), {
      status: 500,
      headers: corsHeaders,
    });
  }
};

export const config = { path: '/api/load' };
