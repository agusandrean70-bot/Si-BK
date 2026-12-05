module.exports = async (req, res) => {
  const url = process.env.GAS_WEB_APP_URL;
  if (!url) return res.status(500).send('GAS_WEB_APP_URL belum dikonfigurasi.');
  try {
    const upstream = await fetch(url, { redirect: 'follow' });
    const html = await upstream.text();
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    return res.status(upstream.status).send(html);
  } catch (error) {
    return res.status(502).send('Backend Google Apps Script tidak dapat dihubungi.');
  }
};
