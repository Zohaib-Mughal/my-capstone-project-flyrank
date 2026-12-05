# FE-04 Workflow Comparison: Resume Architect Settings

For this drill, I built the core "Job Analyzer and Resume Preview" feature for my Intelligent Resume Architect capstone. 

### Round 1: Vague Prompt (feature/settings-vague)
For the first round, I used a single vague prompt: *"Build a React settings form to analyze a job description and output a tailored resume."* 
The AI generated a single, monolithic React component. It hallucinated a fake backend endpoint (`/api/generate`), lacked any loading states, and attempted to render the result by dangerously parsing a raw text string with `JSON.parse()`. There were no `<label>` tags linked to inputs, and the "Generate" button remained clickable during submission, allowing infinite duplicate requests.

### Round 2: Precise Prompt (feature/settings-precise)
For the second round, I utilized an explore-plan-code loop. I explicitly requested a Node/Express backend using the Vercel AI SDK and Zod for strict JSON schema enforcement, alongside a Tailwind v4 CSS Grid split-pane UI in React. 

**Correctness & Edge Cases:** By enforcing a Zod schema on the backend, I completely eliminated the edge case of the AI returning conversational text instead of raw data. On the frontend, the precise prompt ensured the submit button was disabled during the API call, and error states were explicitly caught and rendered in a red alert box.

**Accessibility:** The precise version included properly linked `<label>` tags for the company and role inputs, and visual indicators (a spinning `Loader2` icon from lucide-react) for screen readers and users to understand the system state.

**Review Effort & AI Mistakes Caught:** The review effort for Round 1 was essentially a complete rewrite—the code was unusable for production. Round 2 took longer to plan and prompt, but the resulting code was vastly superior. During Round 2, I caught a specific AI hallucination: the AI initially tried to use a deprecated model (`gemini-1.5-flash`), which threw an API error. I used the error logs to guide the AI to update the code to the modern `gemini-3.6-flash` model. 

Ultimately, taking the time to plan the architecture and write a precise prompt was significantly faster end-to-end than trying to fix the vague round's output.