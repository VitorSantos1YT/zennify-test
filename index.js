const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.raw({ type: 'application/json' }));

app.post('/webhook-zennify', (req, res) => {
  console.log('>>> WEBHOOK ZENNIFY RECEBIDO NO RENDER <<<');
  try {
    const payload = JSON.parse(req.body.toString());
    console.log(JSON.stringify(payload, null, 2));
  } catch (e) {
    console.log('Corpo bruto:', req.body.toString());
  }
  res.setHeader('Content-Type', 'application/json');
  res.status(200).send(JSON.stringify({ source: "zennify" }));
});

app.get('/', (req, res) => {
  res.send('Servidor de teste Zennify no Render está VIVO!');
});

app.listen(PORT, () => {
  console.log(`Servidor de teste rodando na porta ${PORT}`);
});
