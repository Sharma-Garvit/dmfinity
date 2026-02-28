import mongoose from 'mongoose';

const keywordSchema = new mongoose.Schema({
  keyword: { type: String, required: true, lowercase: true, trim: true },
  reply:   { type: String, required: true },
}, { timestamps: true });

export default mongoose.model('Keyword', keywordSchema);