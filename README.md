Tru-News: Decentralized AI pipeline delivering hyper-concise, personalized intelligence.
Tru-News is an end-to-end "Intelligence-as-a-Service" platform that automates the collection, summarization, and personalized delivery of global news. By integrating local LLMs and a custom automated backend, it provides a high-performance, $0-operational-cost alternative to commercial news aggregators.

Team Number : #1

Team Members: 
1. Amrit Kumar Nayak (Reg. no: 2301104054)
2. Kiran Kumar Jena  (Reg. no: 2301104084)
3. Alisha Maharana   (Reg. no: 2301104053)
4. Chinmay Mukhi     (Reg. no: 2301104068)

🏗️ Engineering Overview
The core challenge was to build a system that could process hundreds of articles daily without incurring massive API costs from providers like OpenAI.

🧠 Local AI & Inference Optimization and Overall Project Requiremennt Analysis
Managed by: Chinmay Mukhi

- Instead of standard cloud-based LLMs, I implemented Ollama (Gemma 3 4B) for local inference.
- Cost Efficiency: Achieved $0 token costs.
- Privacy: All summarization and classification happen on-device, ensuring user interest data never leaves the ecosystem.
- Classification Logic: Designed a robust regex-based backup system within the n8n pipeline to handle edge cases where the LLM might return inconsistent formatting.

⚙️ The Automation Engine (n8n)

Designed by: Kiran Kumar Jena and Amrit Kumar Nayak
The backend is powered by an event-driven n8n workflow that performs:

1. Poll-based Ingestion: Monitoring high-authority RSS feeds.
2. Deterministic Filtering: Removing duplicate articles via UUID hashing.
3. AI-Driven Categorization: Sorting news into Tech, Sports, Business, and World domains.

💻 Modern Frontend Architecture
Designed by: Alisha Maharana

- Next.js 15 (App Router): Leveraged Server Components for secure, direct-to-database fetching.
- Dynamic Prefetching: Used Supabase .in() queries to filter the summaries table based on user-defined JSON preferences, ensuring O(1) complexity for dashboard personalization.
- Luxury UI/UX: Built with a "Glassmorphism" aesthetic, featuring dark-mode optimization, responsive layouts, and Lucide-React iconography.

🛠️ Technical Stack
Supervised and Assisted by: Kiran Kumar Jena

- Frontend: React, Next.js 15, TypeScript, Tailwind CSS
- Database & Auth: Supabase (PostgreSQL), Row-Level Security (RLS)
- Pipeline: n8n Workflow Automation

AI Inference: Ollama (Local Llama 3)
Deployment: Self Hosted

🚀 Technical Features & Implementation
1. Secure User Preferences
Users can "Tailor their Intelligence" via a custom-built selection UI. These preferences are stored as a JSONB array in Supabase, allowing for high flexibility as new categories are added.

2. The "MyView" Engine
The dashboard performs real-time filtering. It cross-references the user's profiles.preferences with the global summaries.category to serve a unique, interest-based feed to every user.

3. Robust Data Pipeline
The system handles the "handshake" between the local AI agent and the PostgreSQL database, including error handling for null values and automatic retry logic for failed RSS fetches.


📂 Project Structure
├── src/
│   ├── app/                # Next.js App Router (MyNews, Subscription, Login)
│   ├── components/         # Reusable UI (NewsCard, Navbar, CategoryButtons)
│   └── lib/                # Supabase SSR configuration
├── backend/
│   └── workflow.json       # Exported n8n logic
├── public/                 # Assets and icons
└── tailwind.config.ts      # Custom luxury design system

📈 Future Roadmap: 

1. Multi-Language Support: Expanding the Ollama prompt to summarize international news into the user's native language.
2. Push Notifications: Integrating webhooks to alert users when a "Breaking" tech or business story hits their feed.
3. Stripe Integration: Implementing a Pro-Tier for expanded category limits.


Track our progress: View the Full Check out the [CHANGELOG](./CHANGELOG.md) to see recent updates and bug fixes.

