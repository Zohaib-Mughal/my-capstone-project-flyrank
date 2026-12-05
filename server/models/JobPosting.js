import mongoose from 'mongoose';

const jobPostingSchema = new mongoose.Schema({
  companyName: { type: String, required: true },
  roleTitle: { type: String, required: true },
  jobUrl: { type: String },
  rawDescription: { type: String, required: true },
  extractedKeywords: [{ type: String }], // e.g., ['REST APIs', 'Express', 'Vite']
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model('JobPosting', jobPostingSchema);