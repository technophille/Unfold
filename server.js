import express from 'express';
import cors from 'cors';
import { v4 as uuidv4 } from 'uuid';

import sqlite3 from 'sqlite3';

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

// Initialize Database
const db = new sqlite3.Database('database.sqlite', (err) => {
    if (err) {
        console.error('Could not connect to database', err);
    } else {
        console.log('Connected to SQLite database');
        db.run(`CREATE TABLE IF NOT EXISTS users (
            id TEXT PRIMARY KEY,
            interests TEXT,
            skills TEXT,
            education_level TEXT,
            career_goals TEXT,
            time_availability TEXT,
            created_at TEXT
        )`);
    }
});

app.post('/profile', (req, res) => {
    const { interests, skills, education_level, career_goals, time_availability } = req.body;

    // Validation
    if (!interests || !skills || !education_level || !career_goals || !time_availability) {
        return res.status(400).json({
            error: 'Missing required fields: interests, skills, education_level, career_goals, time_availability'
        });
    }

    if (!Array.isArray(interests) || !Array.isArray(skills)) {
        return res.status(400).json({
            error: 'interests and skills must be arrays'
        });
    }

    if (interests.length === 0 || skills.length === 0) {
        return res.status(400).json({
            error: 'interests and skills cannot be empty'
        });
    }

    const user_profile_id = uuidv4();
    const createdAt = new Date().toISOString();

    const query = `INSERT INTO users (id, interests, skills, education_level, career_goals, time_availability, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)`;
    const params = [
        user_profile_id,
        JSON.stringify(interests),
        JSON.stringify(skills),
        education_level,
        career_goals,
        time_availability,
        createdAt
    ];

    db.run(query, params, function (err) {
        if (err) {
            console.error("DB Insert Error:", err);
            return res.status(500).json({ error: "Failed to save profile" });
        }
        res.status(201).json({
            message: 'Profile stored successfully',
            user_profile_id
        });
    });
});

// Career Database (Indian Market Context)
const careers = [
    {
        role: "Full Stack Developer",
        keywords: ["coding", "programming", "software", "development", "web"],
        skills: ["javascript", "react", "node", "python", "html", "css"],
        education_required: ["bachelor", "b.tech", "mca", "bca"],
        min_education_level: 1 // 0: School, 1: Bachelor, 2: Master
    },
    {
        role: "Data Scientist",
        keywords: ["data", "ai", "machine learning", "statistics", "math", "analytics"],
        skills: ["python", "sql", "statistics", "pandas", "machine learning"],
        education_required: ["bachelor", "master", "phd"],
        min_education_level: 1
    },
    {
        role: "Product Manager",
        keywords: ["leadership", "management", "product", "strategy", "business"],
        skills: ["communication", "agile", "scrum", "strategy", "roadmap"],
        education_required: ["bachelor", "master", "mba"],
        min_education_level: 1
    },
    {
        role: "UX/UI Designer",
        keywords: ["design", "art", "creative", "user interface", "user experience"],
        skills: ["figma", "adobe", "prototyping", "wireframing", "visual design"],
        education_required: ["bachelor", "diploma"],
        min_education_level: 1
    },
    {
        role: "Digital Marketing Specialist",
        keywords: ["marketing", "social media", "seo", "content", "advertising"],
        skills: ["seo", "sem", "google analytics", "content writing", "social media"],
        education_required: ["bachelor", "diploma"],
        min_education_level: 0
    },
    {
        role: "Cloud Architect",
        keywords: ["cloud", "infrastructure", "aws", "azure", "devops"],
        skills: ["aws", "azure", "docker", "kubernetes", "networking"],
        education_required: ["bachelor", "b.tech"],
        min_education_level: 1
    }
];

function calculateMatch(profile, career) {
    let score = 0;
    const maxScore = 50; // Arbitrary max score for normalization
    const reasons = [];

    // Interest Match
    const interestMatches = profile.interests.filter(interest =>
        career.keywords.some(k => interest.toLowerCase().includes(k))
    );
    if (interestMatches.length > 0) {
        score += (interestMatches.length * 10);
        reasons.push(`Matches interests: ${interestMatches.join(', ')}`);
    }

    // Skill Match
    const skillMatches = profile.skills.filter(skill =>
        career.skills.some(s => skill.toLowerCase().includes(s))
    );
    if (skillMatches.length > 0) {
        score += (skillMatches.length * 5);
        reasons.push(`Matches skills: ${skillMatches.join(', ')}`);
    }

    // Education Check (Simple check)
    // We won't strictly enforce education for the score in this simple version, 
    // but could penalize if we had strict mapping. 
    // For now assuming user input is free text, so difficult to map strictly without NLP.

    // Cap score
    if (score > maxScore) score = maxScore;

    // Normalize to 0-100
    const confidence = Math.round((score / maxScore) * 100);

    return {
        role: career.role,
        reason: reasons.length > 0 ? reasons.join('. ') : "General fit based on profile.",
        confidence_score: confidence
    };
}

app.post('/recommendations', (req, res) => {
    const profile = req.body;

    // Basic validation (reuse checks or keep simple)
    if (!profile.interests || !profile.skills) {
        return res.status(400).json({ error: "Interests and skills are required for recommendations" });
    }

    const matches = careers.map(career => calculateMatch(profile, career));

    // Filter out zero confidence matches
    const validMatches = matches.filter(m => m.confidence_score > 0);

    // Sort by confidence descending
    validMatches.sort((a, b) => b.confidence_score - a.confidence_score);

    // Return top 3
    res.json(validMatches.slice(0, 3));
});

app.post('/gap-analysis', (req, res) => {
    const { target_career, current_skills } = req.body;

    if (!target_career || !current_skills || !Array.isArray(current_skills)) {
        return res.status(400).json({ error: "target_career (string) and current_skills (array) are required" });
    }

    const career = careers.find(c => c.role.toLowerCase() === target_career.toLowerCase());

    if (!career) {
        return res.status(404).json({ error: "Career not found" });
    }

    // Identify missing skills
    // Normalize to lowercase for comparison
    const normalizedCurrentSkills = current_skills.map(s => s.toLowerCase());
    const missing_skills = career.skills.filter(s => !normalizedCurrentSkills.includes(s.toLowerCase()));

    // Assign Priority
    const priority_order = missing_skills.map((skill, index) => {
        let priority = 'low';
        if (index < 2) priority = 'high';
        else if (index < 4) priority = 'medium';

        return { skill, priority };
    });

    res.json({
        required_skills: career.skills,
        missing_skills,
        priority_order
    });
});

app.post('/roadmap', (req, res) => {
    const { target_career } = req.body;

    if (!target_career) {
        return res.status(400).json({ error: "target_career is required" });
    }

    const career = careers.find(c => c.role.toLowerCase() === target_career.toLowerCase());

    if (!career) {
        return res.status(404).json({ error: "Career not found" });
    }

    // Template roadmap generator (in a real app, this would be more dynamic/AI-driven)
    const roadmap = [
        {
            phase: "1. Foundation (0–3 months)",
            objectives: "Build core theoretical understanding and basic practical skills.",
            skills_to_learn: career.skills.slice(0, 2), // First 2 skills as foundational
            recommended_actions: [
                "Complete free online courses (e.g., MDN, FreeCodeCamp, Coursera Audit).",
                "Build small practice projects (e.g., Todo List, Calculator).",
                "Join a community (e.g., Discord, Reddit) for peer learning."
            ],
            estimated_weekly_effort: "10-15 hours"
        },
        {
            phase: "2. Skill Building (3–12 months)",
            objectives: "Develop proficiency and build a portfolio.",
            skills_to_learn: career.skills.slice(2), // Remaining skills
            recommended_actions: [
                "Build 2-3 major projects for GitHub portfolio.",
                "Contribute to open source (good first issues).",
                "Solve problems on LeetCode/HackerRank."
            ],
            estimated_weekly_effort: "15-20 hours"
        },
        {
            phase: "3. Exposure (1–2 years)",
            objectives: "Gain real-world experience and networking.",
            skills_to_learn: ["Advanced Frameworks", "System Design Basics", "Soft Skills"],
            recommended_actions: [
                "Apply for internships or freelance gigs.",
                "Attend local meetups or webinars.",
                "Write technical blogs about your learning journey."
            ],
            estimated_weekly_effort: "20-30 hours (or full-time job)"
        },
        {
            phase: "4. Positioning (2–5 years)",
            objectives: "Specialize and establish authority.",
            skills_to_learn: ["Leadership", "Architecture", "Mentorship"],
            recommended_actions: [
                "Speak at conferences or host workshops.",
                "Mentor juniors.",
                "Aim for Senior/Lead roles."
            ],
            estimated_weekly_effort: "Continuous Learning"
        }
    ];

    res.json(roadmap);
});

app.post('/roadmap-update', (req, res) => {
    const { completed_skills, time_spent, user_feedback } = req.body;

    if (!completed_skills || !user_feedback) {
        return res.status(400).json({ error: "completed_skills (array) and user_feedback (string) are required" });
    }

    let decision = "continue";
    const updated_roadmap_changes = [];
    let explanation = "";
    const next_action_plan = [];

    const feedback = user_feedback.toLowerCase();

    // Pivot Check
    if (feedback.includes("hate") || feedback.includes("boring") || feedback.includes("not for me")) {
        decision = "suggest_pivot";
        explanation = "Detected misalignment with interest. It might be better to explore other careers.";
        updated_roadmap_changes.push("Pause current roadmap.");
        next_action_plan.push("Explore 'Product Manager' or 'UX/UI Designer' roles.");
    }
    // Difficulty Check
    else if (feedback.includes("hard") || feedback.includes("struggling") || feedback.includes("stuck") || feedback.includes("difficult")) {
        decision = "adjust_difficulty";
        explanation = "It seems you are facing challenges. Let's reinforce the basics.";
        updated_roadmap_changes.push("Add 2 extra weeks to Foundation phase.");
        next_action_plan.push("Review 'JavaScript Basics' on MDN.");
        next_action_plan.push("Practice 5 easy algorithm problems.");
    }
    // Continue
    else {
        decision = "continue";
        explanation = "Great progress! You are on track.";
        updated_roadmap_changes.push("Proceed to next phase: Skill Building.");
        next_action_plan.push("Start learning 'React'.");
        next_action_plan.push("Build a portfolio project.");
    }

    res.json({
        decision,
        updated_roadmap_changes,
        explanation,
        next_action_plan
    });
});

// --- Data-Driven Intelligence Engine ---
import fs from 'fs';
import path from 'path';

// Load Datasets
const dataDir = path.join(process.cwd(), 'data');
let studentProfiles = [];
let careerOutcomes = [];

try {
    if (fs.existsSync(path.join(dataDir, 'student_profiles.json'))) {
        studentProfiles = JSON.parse(fs.readFileSync(path.join(dataDir, 'student_profiles.json'), 'utf-8'));
    }
    if (fs.existsSync(path.join(dataDir, 'career_outcomes.json'))) {
        careerOutcomes = JSON.parse(fs.readFileSync(path.join(dataDir, 'career_outcomes.json'), 'utf-8'));
    }
    console.log(`Loaded ${studentProfiles.length} profiles and ${careerOutcomes.length} outcomes.`);
} catch (error) {
    console.error("Error loading mock data:", error);
}

// Helper: Calculate Jaccard Similarity for sets
function calculateSimilarity(setA, setB) {
    const intersection = new Set([...setA].filter(x => setB.has(x)));
    const union = new Set([...setA, ...setB]);
    return union.size === 0 ? 0 : intersection.size / union.size;
}

app.post('/career-intelligence', (req, res) => {
    const { interests, skills } = req.body;

    if (!interests || !skills) {
        return res.status(400).json({ error: "interests and skills are required" });
    }

    const userInterests = new Set(interests.map(i => i.toLowerCase()));
    const userSkills = new Set(skills.map(s => s.toLowerCase()));

    // 1. Find Similar Profiles (Peer Group)
    // We weigh skills more than interests for career outcome prediction
    const similarProfiles = studentProfiles.map(profile => {
        const profileSkills = new Set(profile.skills.map(s => s.toLowerCase()));
        const profileInterests = new Set(profile.interests.map(i => i.toLowerCase()));

        const skillSim = calculateSimilarity(userSkills, profileSkills);
        const interestSim = calculateSimilarity(userInterests, profileInterests);

        // Weighted similarity score
        const totalSim = (skillSim * 0.7) + (interestSim * 0.3);

        return { ...profile, similarity: totalSim };
    })
        .filter(p => p.similarity > 0.3) // Filter for at least some relevance
        .sort((a, b) => b.similarity - a.similarity)
        .slice(0, 10); // Top 10 similar peers

    if (similarProfiles.length === 0) {
        return res.json({
            recommended_careers: [],
            success_probability: 0,
            skill_gap: { missing_skills: [], priority_order: [] },
            message: "Insufficient data to make a prediction."
        });
    }

    // 2. Analyze Outcomes of Peers
    const outcomes = similarProfiles.map(p => {
        const outcome = careerOutcomes.find(o => o.profile_id === p.id);
        return outcome ? { ...outcome, peer_similarity: p.similarity } : null;
    }).filter(Boolean);

    // Group by Career
    const careerStats = {};
    outcomes.forEach(o => {
        if (!careerStats[o.career]) {
            careerStats[o.career] = { count: 0, totalSuccess: 0, weightedScore: 0 };
        }
        careerStats[o.career].count++;
        careerStats[o.career].totalSuccess += o.success_rating;
        careerStats[o.career].weightedScore += (o.success_rating * o.peer_similarity);
    });

    // Determine Best Fit Career
    const recommended_careers = Object.keys(careerStats).map(career => {
        const stats = careerStats[career];
        const avgSuccess = stats.totalSuccess / stats.count;
        // Confidence based on peer count and similarity
        const confidence = Math.min((stats.count / similarProfiles.length) * 100, 100);

        return {
            career_name: career,
            confidence: Math.round(confidence),
            data_basis: `Based on ${stats.count} similar profiles with avg success rating of ${Math.round(avgSuccess)}.`
        };
    }).sort((a, b) => b.confidence - a.confidence);

    const bestCareer = recommended_careers[0];

    // 3. Identify Skill Gaps (comparing to successful peers in best career)
    let missing_skills = [];
    if (bestCareer) {
        const successfulPeers = similarProfiles.filter(p => {
            const outcome = careerOutcomes.find(o => o.profile_id === p.id);
            return outcome && outcome.career === bestCareer.career_name && outcome.success_rating > 80;
        });

        // Collect all skills from successful peers
        const successSkills = new Set();
        successfulPeers.forEach(p => p.skills.forEach(s => successSkills.add(s.toLowerCase())));

        // Identify what user is missing
        missing_skills = [...successSkills].filter(s => !userSkills.has(s));
    }

    const priority_order = missing_skills.map(s => ({ skill: s, priority: "high" })); // Simple priority for now

    res.json({
        recommended_careers,
        success_probability: bestCareer ? bestCareer.confidence : 0, // Simplified probability
        skill_gap: {
            missing_skills,
            priority_order
        }
    });
});

app.listen(port, () => {
    console.log(`Career Planning Backend running on port ${port}`);
});
