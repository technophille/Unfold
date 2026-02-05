#!/bin/bash

BASE_URL="http://localhost:3000"

echo "Testing Career Planning Backend at $BASE_URL..."

# Test 1: Valid Profile
echo "Test 1: Valid Profile"
RESPONSE=$(curl -s -X POST "$BASE_URL/profile" \
  -H "Content-Type: application/json" \
  -d '{
    "interests": ["coding", "AI"],
    "skills": ["Python", "JavaScript"],
    "education_level": "Master",
    "career_goals": "AI Architect",
    "time_availability": "20 hours/week"
  }')
echo "Response: $RESPONSE"

if echo "$RESPONSE" | grep -q "user_profile_id"; then
  echo "✅ Test 1 Passed"
else
  echo "❌ Test 1 Failed"
fi
echo "--------------------------------"

# Test 2: Recommendations
echo "Test 2: Recommendations"
RESPONSE=$(curl -s -X POST "$BASE_URL/recommendations" \
  -H "Content-Type: application/json" \
  -d '{
    "interests": ["coding", "development"],
    "skills": ["javascript", "react"],
    "education_level": "Bachelor",
    "career_goals": "Software Engineer",
    "time_availability": "Full-time"
  }')
echo "Response: $RESPONSE"

if echo "$RESPONSE" | grep -q "Full Stack Developer"; then
  echo "✅ Test 2 Passed"
else
  echo "❌ Test 2 Failed"
fi
echo "--------------------------------"

# Test 3: Gap Analysis
echo "Test 3: Gap Analysis"
RESPONSE=$(curl -s -X POST "$BASE_URL/gap-analysis" \
  -H "Content-Type: application/json" \
  -d '{
    "target_career": "Full Stack Developer",
    "current_skills": ["JavaScript", "HTML"]
  }')
echo "Response: $RESPONSE"

if echo "$RESPONSE" | grep -q "missing_skills"; then
  echo "✅ Test 3 Passed"
else
  echo "❌ Test 3 Failed"
fi
echo "--------------------------------"

# Test 4: Roadmap
echo "Test 4: Roadmap"
RESPONSE=$(curl -s -X POST "$BASE_URL/roadmap" \
  -H "Content-Type: application/json" \
  -d '{
    "target_career": "Full Stack Developer"
  }')
echo "Response: $RESPONSE"

if echo "$RESPONSE" | grep -q "Foundation"; then
  echo "✅ Test 4 Passed"
else
  echo "❌ Test 4 Failed"
fi
echo "--------------------------------"

# Test 5: Roadmap Update (Difficulty)
echo "Test 5: Roadmap Update (Difficuly)"
RESPONSE=$(curl -s -X POST "$BASE_URL/roadmap-update" \
  -H "Content-Type: application/json" \
  -d '{
    "completed_skills": ["HTML"],
    "time_spent": "10 hours",
    "user_feedback": "I am struggling with CSS, it is hard."
  }')
echo "Response: $RESPONSE"

if echo "$RESPONSE" | grep -q "adjust_difficulty"; then
  echo "✅ Test 5 Passed (Difficulty)"
else
  echo "❌ Test 5 Failed"
fi
echo "--------------------------------"

# Test 6: Roadmap Update (Pivot)
echo "Test 6: Roadmap Update (Pivot)"
RESPONSE=$(curl -s -X POST "$BASE_URL/roadmap-update" \
  -H "Content-Type: application/json" \
  -d '{
    "completed_skills": ["HTML"],
    "time_spent": "5 hours",
    "user_feedback": "This is boring and I hate it."
  }')
echo "Response: $RESPONSE"

if echo "$RESPONSE" | grep -q "suggest_pivot"; then
  echo "✅ Test 6 Passed (Pivot)"
else
  echo "❌ Test 6 Failed"
fi
echo "--------------------------------"

# Test 7: Career Intelligence
echo "Test 7: Career Intelligence"
RESPONSE=$(curl -s -X POST "$BASE_URL/career-intelligence" \
  -H "Content-Type: application/json" \
  -d '{
    "interests": ["coding", "problem solving"],
    "skills": ["javascript", "html"]
  }')
echo "Response: $RESPONSE"

if echo "$RESPONSE" | grep -q "recommended_careers"; then
  echo "✅ Test 7 Passed"
else
  echo "❌ Test 7 Failed"
fi
echo "--------------------------------"
