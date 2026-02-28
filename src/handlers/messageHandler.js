import axios from 'axios';
import Keyword from '../models/Keyword.js';
import Subscriber from '../models/Subscriber.js';

// Save every person who messages as a subscriber
async function saveSubscriber(senderId) {
  try {
    await Subscriber.findOneAndUpdate(
      { igUserId: senderId },
      { igUserId: senderId },
      { upsert: true, new: true }
    );
  } catch (err) {
    console.error('Subscriber save error:', err.message);
  }
}

// Send a text message via Instagram Graph API
async function sendMessage(recipientId, text) {
  try {
    await axios.post(
      'https://graph.facebook.com/v19.0/me/messages',
      {
        recipient: { id: recipientId },
        message:   { text },
        messaging_type: 'RESPONSE',
      },
      {
        params:  { access_token: process.env.PAGE_ACCESS_TOKEN },
        timeout: 10000,
      }
    );
    console.log(`📤 Sent to ${recipientId}: ${text.slice(0, 50)}`);
  } catch (err) {
    console.error('❌ Send error:', err.response?.data || err.message);
  }
}

// Main handler — called for every incoming DM
export async function handleMessage(senderId, message) {
  if (message.is_echo) return;

  await saveSubscriber(senderId);

  const text = (message.text || '').trim().toLowerCase();
  if (!text) return;

  console.log(`📩 Message from ${senderId}: ${text}`);

  const match = await Keyword.findOne({ keyword: text });

  if (match) {
    await sendMessage(senderId, match.reply);
  } else {
    await sendMessage(senderId, "Hey! 👋 I didn't understand that. Try a keyword like 'price' or 'help'.");
  }
}