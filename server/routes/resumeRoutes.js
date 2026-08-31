import express from 'express';
import { z } from 'zod';
import { generateObject } from 'ai';
import { google } from '@ai-sdk/google';

// Import Mongoose Models
import User from '../models/User.js';
import JobPosting from '../models/JobPosting.js';
import TailoredResume from '../models/TailoredResume.js';

const router = express.Router();

// Define the strict data contract for the AI
const TailoredResumeSchema = z.object({
  customizedExperience: z.array(
    z.object({
      company: z.string(),
      role: z.string(),
      tailoredBullets: z.array(z.string()).describe("3-4 bullet points tailored to the job description using strong action verbs"),
    })
  ),
  customizedProjects: z.array(
    z.object({
      title: z.string(),
      tailoredDescription: z.string().describe("A 2-sentence project summary highlighting relevant skills for this specific role"),
    })
  ),
  missingSkills: z.array(z.string()).describe("Keywords from the job description missing from the user's profile"),
});

router.post('/tailor', async (req, res) => {
  try {
    const { userId, companyName, roleTitle, rawDescription } = req.body;

    if (!userId || !companyName || !roleTitle || !rawDescription) {
      return res.status(400).json({ error: 'Missing required fields.' });
    }

    // 1. Fetch the user's master profile from MongoDB
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User profile not found.' });
    }

    // 2. Save the target job posting to MongoDB
    const jobPosting = await JobPosting.create({
      companyName,
      roleTitle,
      rawDescription
    });

    // 3. Call OpenAI to rewrite the resume based on the job description
    const { object: tailoredContent } = await generateObject({
      model: google('gemini-3.6-flash'), // Use gpt-4o-mini if you want a faster/cheaper alternative
      schema: TailoredResumeSchema,
      system: `You are an expert technical recruiter. Compare the candidate's base profile to the target job description. 
               Rewrite the experience bullets and project descriptions to highlight matching skills and terminology.
               CRITICAL: Do not invent experience, skills, or metrics that are not present in the base profile.`,
      prompt: `Job Description:\n${rawDescription}\n\nCandidate Base Profile:\n${JSON.stringify({
        skills: user.skills,
        experience: user.baseExperience,
        projects: user.baseProjects
      })}`,
    });

    // 4. Save the newly generated AI resume to MongoDB
    const tailoredResume = await TailoredResume.create({
      userId: user._id,
      jobId: jobPosting._id,
      customizedExperience: tailoredContent.customizedExperience,
      customizedProjects: tailoredContent.customizedProjects,
      missingSkills: tailoredContent.missingSkills,
      status: 'Draft'
    });

    // 5. Send the saved document back to the frontend
    return res.status(201).json({ success: true, data: tailoredResume });

  } catch (error) {
    console.error("AI Generation Error:", error);
    return res.status(500).json({ 
      error: 'Failed to tailor resume.',
      details: error.message 
    });
  }
});

export default router;