
module.exports = (req, res) => {
  const gasUrl = process.env.GAS_WEB_APP_URL;

  if (
    !gasUrl ||
    !/^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec(?:\?.*)?$/.test(gasUrl)
  ) {
    return res.status(500).send(
      'GAS_WEB_APP_URL belum diatur dengan URL Web App Apps Script yang valid.'
    );
  }

  const safeUrl = gasUrl
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;');

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');

  return res.status(200).send(`<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>MySiBK - BK Digital</title>
<style>
* { box-sizing: border-box; }
html, body {
  margin: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: #f7f9fc;
}
#app {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
  background: #fff;
}
</style>
</head>
<body>
<iframe
  id="app"
  src="${safeUrl}"
  title="Aplikasi MySiBK"
  allow="clipboard-read; clipboard-write; fullscreen"
  allowfullscreen>
</iframe>
</body>
</html>`);
};
