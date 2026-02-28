import mongoose from 'mongoose';

const subscriberSchema = new mongoose.Schema({
  igUserId:  { type: String, required: true, unique: true },
  username:  { type: String },
  optedIn:   { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('Subscriber', subscriberSchema);