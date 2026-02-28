import express from 'express';
import { handleMessage } from '../handlers/messageHandler.js';

const router = express.Router();

// Meta webhook verification
router.get('/', (req, res) => {
  const mode      = req.query['hub.mode'];
  const token     = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode === 'subscribe' && token === process.env.VERIFY_TOKEN) {
    console.log('✅ Webhook verified');
    return res.status(200).send(challenge);
  }
  res.sendStatus(403);
});

// Receive Instagram events
router.post('/', (req, res) => {
  res.sendStatus(200);

  const body = req.body;
  if (body.object !== 'instagram' && body.object !== 'page') return;

  for (const entry of body.entry || []) {
    for (const event of entry.messaging || []) {
      if (event.message) {
        handleMessage(event.sender.id, event.message);
      }
    }
  }
});

export default router;