import mongoose from 'mongoose';

const tailoredExperienceSchema = new mongoose.Schema({
  company: { type: String, required: true },
  role: { type: String, required: true },
  tailoredBullets: [{ type: String }] // The AI-rewritten bullet points
});

const tailoredProjectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  tailoredDescription: { type: String } // AI-condensed paragraph focusing on relevant tech
});

const tailoredResumeSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  jobId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'JobPosting', 
    required: true 
  },
  customizedExperience: [tailoredExperienceSchema],
  customizedProjects: [tailoredProjectSchema],
  missingSkills: [{ type: String }], // Skills the job asks for that the user lacks
  status: { 
    type: String, 
    enum: ['Draft', 'Final', 'Exported'], 
    default: 'Draft' 
  }
}, { timestamps: true });

export default mongoose.model('TailoredResume', tailoredResumeSchema);