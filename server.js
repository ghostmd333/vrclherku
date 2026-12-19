const express = require('express');
const path = require('path');
const proxy = require('./lib/proxy');
const app = express();
app.all('/api/heroku', proxy);
app.use(express.static(path.join(__dirname, 'public')));
app.listen(process.env.PORT || 3000, () => console.log('VIPC Ghost MD running'));
