const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

let contactFlows = {}; // { contactId: { flowId, stepIndex } }

// Mock data
let contacts = [
  { id: 1, name: 'João Silva', number: '5511999999999' },
  { id: 2, name: 'Maria Oliveira', number: '5511888888888' }
];

let flows = [
  { id: 1, name: 'Boas-vindas', steps: [{ type: 'message', content: 'Olá! Como posso ajudar?' }, { type: 'message', content: 'Digite 1 para suporte.' }] }
];

let campaigns = [
  { id: 1, name: 'Promoção Janeiro', status: 'ativa', sent: 150 }
];

// API Routes
app.get('/api/contacts', (req, res) => res.json(contacts));

app.post('/api/contacts', (req, res) => {
  const newContact = { id: contacts.length + 1, ...req.body };
  contacts.push(newContact);
  res.json(newContact);
});

app.get('/api/flows', (req, res) => res.json(flows));

app.post('/api/flows', (req, res) => {
  const newFlow = { id: flows.length + 1, ...req.body };
  flows.push(newFlow);
  res.json(newFlow);
});

app.get('/api/campaigns', (req, res) => res.json(campaigns));

app.post('/api/send-bulk', (req, res) => {
  // Mock sending bulk messages
  console.log('Enviando mensagens em massa:', req.body);
  res.json({ message: 'Mensagens enviadas com sucesso!' });
});

app.post('/api/chat', (req, res) => {
  // Mock chat response
  const { message, contactId } = req.body;
  const response = `Resposta mock para: ${message}`;
  res.json({ response });
});

// WhatsApp Business API Integration
const VERIFY_TOKEN = process.env.VERIFY_TOKEN;
const ACCESS_TOKEN = process.env.ACCESS_TOKEN;
const PHONE_NUMBER_ID = process.env.PHONE_NUMBER_ID;

app.get('/webhook', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode && token) {
    if (mode === 'subscribe' && token === VERIFY_TOKEN) {
      console.log('Webhook verificado');
      res.status(200).send(challenge);
    } else {
      res.sendStatus(403);
    }
  }
});

app.post('/webhook', (req, res) => {
  const body = req.body;
  if (body.object === 'whatsapp_business_account') {
    body.entry.forEach(entry => {
      entry.changes.forEach(change => {
        if (change.value.messages) {
          for (const message of change.value.messages) {
            const from = message.from;
            const text = message.text?.body;
            console.log('Mensagem recebida de', from, ':', text);

            // Verificar se contato existe, senão adicionar
            if (!contacts.find(c => c.number === from)) {
              contacts.push({ id: contacts.length + 1, name: `Contato ${from}`, number: from });
            }

            // Processar fluxo
            if (contactFlows[from]) {
              const { flowId, stepIndex } = contactFlows[from];
              const flow = flows.find(f => f.id === flowId);
              if (flow && stepIndex < flow.steps.length) {
                const step = flow.steps[stepIndex];
                if (step.type === 'message') {
                  await sendMessage(from, step.content);
                  contactFlows[from].stepIndex++;
                }
              } else {
                delete contactFlows[from]; // Fluxo concluído
              }
            } else {
              // Iniciar fluxo padrão se mensagem for 'oi' ou similar
              if (text && text.toLowerCase().includes('oi')) {
                contactFlows[from] = { flowId: 1, stepIndex: 0 };
                const flow = flows.find(f => f.id === 1);
                if (flow && flow.steps[0]) {
                  await sendMessage(from, flow.steps[0].content);
                  contactFlows[from].stepIndex = 1;
                }
              }
            }
          }
        }
      });
    });
    res.sendStatus(200);
  } else {
    res.sendStatus(404);
  }
});

// Função para enviar mensagem
async function sendMessage(to, message) {
  if (ACCESS_TOKEN && PHONE_NUMBER_ID) {
    try {
      const response = await fetch(`https://graph.facebook.com/v18.0/${PHONE_NUMBER_ID}/messages`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${ACCESS_TOKEN}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          to: to,
          type: 'text',
          text: { body: message }
        })
      });
      const data = await response.json();
      console.log('Mensagem enviada:', data);
    } catch (error) {
      console.error('Erro ao enviar mensagem:', error);
    }
  } else {
    console.log(`Mock: Enviando para ${to}: ${message}`);
  }
}

app.post('/api/send-message', async (req, res) => {
  const { to, message } = req.body;
  if (ACCESS_TOKEN && PHONE_NUMBER_ID) {
    try {
      const response = await fetch(`https://graph.facebook.com/v18.0/${PHONE_NUMBER_ID}/messages`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${ACCESS_TOKEN}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          to: to,
          type: 'text',
          text: { body: message }
        })
      });
      const data = await response.json();
      res.json({ success: true, data });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  } else {
    // Mock
    console.log(`Enviando mensagem para ${to}: ${message}`);
    res.json({ success: true, message: 'Mensagem enviada (mock)' });
  }
});

// Keep-alive para manter a conexão
setInterval(() => {
  console.log('Keep-alive: Conexão ativa');
  // Aqui você pode pingar a API ou verificar status
}, 300000); // A cada 5 minutos

const PORT = 3001;
app.listen(PORT, () => console.log(`Servidor backend rodando na porta ${PORT}`));