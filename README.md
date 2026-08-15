# AI Internship Copilot

AI-powered resume analysis tool for students and internship seekers.

[![Live Demo](https://img.shields.io/badge/demo-live-6366F1)](https://ai-internship-copilot-rho.vercel.app)

<!-- Screenshots should be added here -->

## What It Does

AI Internship Copilot helps students and early-career job seekers understand how their resume stacks up before they hit "apply." Upload a PDF CV, optionally paste in a specific internship or job description, and Claude reads both to produce a structured, actionable career report — a compatibility score, concrete strengths and gaps, missing skills, and a study plan to close them.

It's built for students who don't have easy access to a career coach or a recruiter's honest feedback: bootcamp grads, university students preparing for internship season, and anyone who wants a second pair of eyes on their resume before submitting it.

## Key Features

- Compatibility Score
- Strengths and Weaknesses analysis
- Missing Skills detection
- Recommended Certifications
- Suggested Portfolio Projects
- Interview Question preparation
- Personalized 4-week Learning Roadmap
- Multilingual CV support
- PDF validation with magic-byte checking

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | React framework, App Router, API routes |
| React 19 | UI components |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Anthropic Claude API | CV analysis and report generation |
| Vercel | Hosting and deployment |

## How It Works

1. **Upload your CV** — upload a PDF resume (up to 5MB).
2. **Add job description** — optionally paste an internship or job description for targeted analysis.
3. **Get your analysis** — Claude analyzes your CV and returns a full career report in under 30 seconds.

## Architecture

The uploaded PDF is converted to base64 and sent directly to Claude as a `document` content block, no separate PDF text-extraction step is needed. Claude returns a single structured text response broken into 7 labeled sections (compatibility score, strengths, weaknesses, missing skills, certifications, projects, interview questions, and a 4-week roadmap). The frontend parses that text with regex to extract each section and renders it into its own component (score ring, result cards, roadmap timeline).

## Local Setup

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2. Move into the project folder:
   ```bash
   cd ai-internship-copilot
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create a `.env.local` file in the project root with your Anthropic API key:
   ```
   ANTHROPIC_API_KEY=your-key-here
   ```
5. Start the development server:
   ```bash
   npm run dev
   ```
6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `ANTHROPIC_API_KEY` | Yes | API key for the Anthropic Claude API, used to generate the CV analysis |

## Known Limitations

- PDF only (no Word/docx support)
- No user accounts or analysis history
- 5MB file size limit
- Analysis takes roughly 15–30 seconds
- Requires an active Anthropic API key with available credits

## Future Improvements

- Supabase database for analysis history
- User authentication
- Word document support
- Rate limiting
- Mobile app
