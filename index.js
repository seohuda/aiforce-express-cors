const express = require('express');
const app = express();
// BUG: CORS not enabled
app.get('/api/data', (req, res) => res.json({ok: true}));

if (require.main === module) {
  app.listen(4000);
}

module.exports = app;
