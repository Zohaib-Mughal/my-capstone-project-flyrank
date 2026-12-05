import mongoose from 'mongoose';

const baseExperienceSchema = new mongoose.Schema({
  company: { type: String, required: true },
  role: { type: String, required: true },
  startDate: { type: Date },
  endDate: { type: Date },
  current: { type: Boolean, default: false },
  rawBullets: [{ type: String }] // The original, untailored descriptions
});

const baseProjectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  techStack: [{ type: String }], // e.g., ['React', 'Node.js', 'MongoDB']
  description: { type: String },
  liveUrl: { type: String },
  githubUrl: { type: String }
});

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String },
  location: { type: String },
  links: {
    github: { type: String },
    linkedin: { type: String },
    portfolio: { type: String }
  },
  skills: [{ type: String }], // Master list of technical skills
  baseExperience: [baseExperienceSchema],
  baseProjects: [baseProjectSchema]
}, { timestamps: true });

export default mongoose.model('User', userSchema);