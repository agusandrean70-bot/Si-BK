module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ success: false, message: 'Method not allowed' });
  const url = process.env.GAS_WEB_APP_URL;
  const secret = process.env.MYSIBK_VERCEL_BRIDGE_SECRET;
  if (!url || !secret) return res.status(500).json({ success: false, message: 'Konfigurasi backend belum lengkap.' });
  try {
    const upstream = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        controller: req.body && req.body.controller,
        args: req.body && Array.isArray(req.body.args) ? req.body.args : [],
        bridgeSecret: secret
      }),
      redirect: 'follow'
    });
    const text = await upstream.text();
    let payload;
    try { payload = JSON.parse(text); }
    catch (_) { payload = { success: false, message: 'Respons backend bukan JSON.', details: text.slice(0, 500) }; }
    return res.status(upstream.ok ? 200 : upstream.status).json(payload);
  } catch (error) {
    return res.status(502).json({ success: false, message: 'Koneksi ke backend gagal.' });
  }
};
