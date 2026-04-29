const BASE = import.meta.env.VITE_API_BASE || '/api/v1';

async function getJson(path) {
  const res = await fetch(`${BASE}${path}`);
  if (!res.ok) throw new Error(`GET ${path} failed: ${res.status}`);
  return res.json();
}

export const api = {
  profile: () => getJson('/profile'),
  skills: () => getJson('/skills'),
  experiences: () => getJson('/experiences'),
  projects: () => getJson('/projects'),
  education: () => getJson('/education'),
  certifications: () => getJson('/certifications'),
  sendContact: async (payload) => {
    const res = await fetch(`${BASE}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = new Error('Contact failed');
      err.body = data;
      err.status = res.status;
      throw err;
    }
    return data;
  }
};
