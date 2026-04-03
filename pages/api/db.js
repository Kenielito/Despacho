const SB_URL = 'https://wbszfscdodbxoduxcsql.supabase.co';
const SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indic3pmc2Nkb2RieG9kdXhjc3FsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ4ODc5NzIsImV4cCI6MjA5MDQ2Mzk3Mn0.jCZi7DNa3ol9-SO_ZtQ9TCict4exfAhIVSI7ErHOXsk';

async function sbFetch(path, method = 'GET', body = null) {
  const headers = {
    apikey: SB_KEY,
    Authorization: `Bearer ${SB_KEY}`,
    'Content-Type': 'application/json',
    Prefer: 'return=representation',
  };
  const res = await fetch(`${SB_URL}/rest/v1/${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`${res.status}: ${text}`);
  return text ? JSON.parse(text) : [];
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  try {
    const { action, table, data, id } = req.body;

    if (action === 'load') {
      const [inventory, dispatches, records, categories] = await Promise.all([
        sbFetch('inventory?select=*&order=id'),
        sbFetch('dispatches?select=*&order=id.desc'),
        sbFetch('records?select=*&order=closed_at.desc'),
        sbFetch('categories?select=*&order=name'),
      ]);
      return res.json({ inventory, dispatches, records, categories });
    }

    if (action === 'insert') {
      await sbFetch(table, 'POST', data);
      return res.json({ ok: true });
    }

    if (action === 'update') {
      await sbFetch(`${table}?id=eq.${id}`, 'PATCH', data);
      return res.json({ ok: true });
    }

    if (action === 'delete') {
      await sbFetch(`${table}?id=eq.${id}`, 'DELETE');
      return res.json({ ok: true });
    }

    if (action === 'delete_text') {
      await sbFetch(`${table}?name=eq.${encodeURIComponent(id)}`, 'DELETE');
      return res.json({ ok: true });
    }

    return res.status(400).json({ error: 'Unknown action' });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: e.message });
  }
}
