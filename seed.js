import 'dotenv/config';
import mongoose from 'mongoose';

await mongoose.connect(process.env.MONGODB_URI);

const Keyword = mongoose.model('Keyword', new mongoose.Schema({ 
  keyword: String, 
  reply: String 
}));

await Keyword.create({ 
  keyword: 'price', 
  reply: '💰 Our plans:\n\n• Starter: $29/mo\n• Pro: $79/mo\n• Agency: $199/mo\n\nReply with a plan name to learn more!' 
});

console.log('✅ Keyword added!');
process.exit();