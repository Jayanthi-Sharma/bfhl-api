require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const bfhlRouter = require('./routes/bfhl');

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '1mb' }));

// mount routes
app.use('/', bfhlRouter);

// health check
app.get('/', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
