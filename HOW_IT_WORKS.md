# How it Works: UNFOLD System Architecture

This document provides a detailed breakdown of the **UNFOLD** Career Intelligence Engine, explaining the architecture, data flow, and key logic steps.

## 1. System Overview

UNFOLD is a full-stack web application designed to help users identify their ideal career path. It uses a **React Main Frontend** for user interaction and a **Node.js/Express Backend** for intelligence processing and data persistence.

### High-Level Architecture
```mermaid
graph LR
    User[User browser] <--> Frontend[React App (Port 8080)]
    Frontend <--> API[Backend API (Port 3000)]
    API <--> Logic[Intelligence Engine]
    API <--> DB[(SQLite Database)]
    Logic <--> JSON[Static Data Files]
```

---

## 2. Component Breakdown

### A. Frontend (Client-Side)
- **Tech Stack**: React, Vite, Tailwind CSS, Shadcn UI.
- **Responsibility**: Collects user input and displays visual roadmaps.
- **Key Pages**:
    - `Profile.tsx`: Multi-step form to collect interests, skills, and goals.
    - `Roadmap.tsx`: Displays the generated 4-phase career plan.
    - `Dashboard.tsx`: Metrics on career readiness and skill gaps.

### B. Backend (Server-Side)
- **Tech Stack**: Node.js, Express.
- **Responsibility**: Handles business logic, data processing, and storage.
- **Key Endpoints**:
    - `POST /profile`: Saves user data to SQLite.
    - `POST /career-intelligence`: Matches user to careers based on patterns.
    - `POST /roadmap`: Generates a structured timeline.
    - `POST /gap-analysis`: Identifies missing skills.

### C. Database (Persistence)
- **Tech**: SQLite (`database.sqlite`).
- **Data Stored**: User profiles (Interests, Skills, Education, etc.).
- **Schema**:
    - `id` (UUID)
    - `interests` (JSON Array)
    - `skills` (JSON Array)
    - `education_level` (String)

### D. Data Layer (Intelligence)
- **Source**: `/data/student_profiles.json` & `/data/career_outcomes.json`.
- **Purpose**: Acts as the "training data" for the intelligence engine to find patterns (e.g., "Users who know React and Node often become Full Stack Developers").

---

## 3. Step-by-Step Data Flow

### Step 1: User Profile Creation
1.  **User Action**: Enters skills (e.g., "JavaScript") and interests on the frontend.
2.  **Frontend**: Sends `POST /profile` with JSON payload.
3.  **Backend**:
    -   Validates input.
    -   Generates a UUID.
    -   **Saves to SQLite**: Inserts the record into the `users` table.
4.  **Result**: Profile is persistently stored.

### Step 2: Generating Intelligence & Recommendations
1.  **Trigger**: Immediately after profile creation.
2.  **Backend Logic**:
    -   Loads `student_profiles.json` (Peer Group).
    -   **Similarity Search**: Uses **Jaccard Similarity** to find the top 10 historical profiles that match the user's skills/interests.
    -   **Outcome Analysis**: Checks `career_outcomes.json` for those peers.
    -   **Aggregation**: Calculates which careers had the highest success rate among similar peers.
3.  **Result**: Returns a list of "Recommended Careers" with a confidence score (e.g., "Full Stack Developer: 85%").

### Step 3: Gap Analysis
1.  **Logic**: Compares **User Skills** vs. **Required Skills** for the target career.
2.  **Backend**: Returns a list of `missing_skills` prioritized by importance (High/Medium/Low).

### Step 4: Roadmap Generation
1.  **Logic**: Breaks down the journey into 4 phases:
    -   **Phase 1: Foundation (0-3 months)**: Basics based on missing "High Priority" skills.
    -   **Phase 2: Skill Building (3-12 months)**: Project-based learning.
    -   **Phase 3: Exposure**: Internships and networking.
    -   **Phase 4: Positioning**: Leadership and specialization.
2.  **Result**: A structured JSON object sent to the frontend to render the Roadmap UI.

---

## 4. Updates & Feedback Loop
The system supports dynamic updates via `POST /roadmap-update`:
-   **Input**: User feedback text (e.g., "I hate coding" or "This is too hard").
-   **Logic**: Simple sentiment/keyword analysis.
    -   *"Hate/Boring"* -> **Suggest Pivot** (Recommend new career).
    -   *"Hard/Stuck"* -> **Adjust Difficulty** (Add ease-in steps).
    -   *"Good"* -> **Continue**.

---

## 5. Development Workflow

To run the entire system, we use a unified command:
```bash
npm start
```
This uses `concurrently` to run:
1.  `npm run api`: Starts Node server on Port 3000.
2.  `npm run dev`: Starts Vite dev server on Port 8080.
