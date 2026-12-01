const express = require('express');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const docsDir = path.join(__dirname, 'docs');

app.use('/assets', express.static(path.join(__dirname, 'public/assets')));
app.use(express.static(docsDir));

app.get('*', (_req, res) => {
  res.sendFile(path.join(docsDir, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`ZipToApk listening on http://${HOST}:${PORT}`);
});
