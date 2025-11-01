import express from 'express';

const app = express();
const PORT = process.env.PORT || 3000; // Environment variable names are case-sensitive

app.get('/', (req, res) => {
    res.json({ message: 'hello from a container',
    service: 'hello-node',
    pod: process.env.POD_NAME || 'unknown',
    time: new Date().toISOString(),
    }); // JSON must have key-value pairs
});
app.get('/readyz', (req, res) => res.status(200).send('ready'));
app.get('/healthz', (req, res) => res.status(200).send('ok'));
app.listen(PORT, () => console.log(`Listening on port ${PORT}`));
