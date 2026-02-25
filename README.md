# Autonomous HR Operations & Retention Center

Welcome to the **Autonomous HR Operations & Retention Center**. This application serves as a next-generation HR Analytics tool that combines hard data (predictive analytics) with generative AI workflows. It identifies employee attrition risks in real-time and orchestrates intelligent, policy-compliant intervention strategies using **Groq**'s ultra-fast LLMs.

---

## 🔥 Key Features

1. **Predictive Workforce Analytics**
   - **Data Ingestion**: Support for drag-and-drop and manual file browsing for quick CSV ingest.
   - **Real-time Insights**: View *Attrition Risk* split by department via Recharts Donut charts, and detect overwork clusters using the *Hours vs. Satisfaction* Scatter Plot.
   - **Key Driver Explanations**: Surfaces ML-driven insights instantly, highlighting the precise variables (e.g., `hoursWorked > 60` or `satisfactionScore < 2.5`) heavily impacting flight risk.
   - **High-Risk Watchlist**: Automatically flags critical employees (Attrition Risk > 80%).

2. **Policy Knowledge Base (RAG Ready)**
   - Upload or paste your raw **Employee Handbook** (Markdown/TXT setup).
   - This "Ground Truth" text acts as the structural bounds for our generative AI Agent, ensuring intervention strategies are legally and corporately compliant.

3. **Multi-Agentic Intervention Pipeline**
   - **Agent 1 (Senior HR Data Analyst)**: Digests raw employee telemetry instantly into a root-cause burnout brief.
   - **Agent 2 (HR Operations Manager)**: Cross-references the Analyst brief with the local Policy Knowledge Base to draft a concrete, strictly-compliant 3-step intervention plan.

4. **Beautiful Modern UI**
   - Built on React + Tailwind CSS v4.
   - Implements *Glassmorphism* aesthetics, automatic Dark/Light mode syncing, and fluid `framer-motion` animations.

---

## 🏗️ Architecture & Flow

### Agentic Pipeline Flow

```mermaid
sequenceDiagram
    participant User
    participant Dashboard
    participant System as App Engine
    participant GroqAPI as Groq LLM (llama-3.3-70b-versatile)
    participant PolicyKB as Knowledge Base (Local State)

    User->>Dashboard: Uploads Workforce CSV
    Dashboard-->>User: Displays Dashboard & High-Risk Watchlist
    User->>Dashboard: Clicks "Initiate Agentic Review" (Emp #104)
    Dashboard->>System: Triggers Intervention Pipeline

    System->>GroqAPI: [AGENT-1: Data Analyst] Send Emp #104 Metrics
    GroqAPI-->>System: Returns Root-Cause Brief
    System->>System: Updates UI ("Analyst Agent reviewing...")

    System->>PolicyKB: Retrieve Employee Handbook Text
    System->>GroqAPI: [AGENT-2: HR Ops Manager] Send Analyst Brief + Handbook Text
    GroqAPI-->>System: Returns 3-Step Compliant Intervention Plan
    System->>System: Updates UI ("Manager Agent consulting handbook...")

    System-->>User: Renders Final Report Modal
    User->>System: Clicks "Download Brief"
    System-->>User: Exports TXT File
```

---

## 🚀 How to Run Locally

### Prerequisites
- Node.js (v20+ recommended)
- `npm` or `yarn`

### Setup

1. **Clone & Install**
   Navigate into the root directory and install all React + Vite dependencies:
   ```bash
   npm install
   ```

2. **Run Development Server**
   Start the powerful Vite HMR server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173/` (or whichever port Vite outputs in your terminal).

3. **Authenticate AI Access**
   - Click the **Settings & API** tab on the left sidebar.
   - Get a free API Key from [Groq Console](https://console.groq.com/keys).
   - Enter the API key. We configured the app to use `llama-3.3-70b-versatile` for incredibly fast reasoning speeds.

4. **Test the Workflow**
   - Go to the **Dashboard** and click **"Browse Files"** to load the simulated initial data.
   - Head over to **Company Policies** and simply drop in some mock markdown (e.g., standard PTO or performance management policies).
   - Return to the **Dashboard**, and select **"Initiate Agentic Review"** on any highly critical profile to see the agent pipeline work its magic!

---

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4 + Framer Motion (micro-animations / layout transitions)
- **Icons**: Lucide React
- **Charts**: Recharts (Responsive SVG data viz)
- **AI Brain**: Groq API (`llama-3.3-70b-versatile`) for instant inference capabilities.
