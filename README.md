# AI-First CRM - Healthcare Professional (HCP) Interaction Management

An AI-powered Customer Relationship Management (CRM) application designed to help pharmaceutical sales representatives efficiently log, manage, and analyze Healthcare Professional (HCP) interactions. The application combines a modern React frontend with a FastAPI backend and integrates Large Language Models (LLMs) to automate interaction analysis and provide intelligent recommendations.

---

## Features

### Dashboard

- View all logged HCP interactions.
- Display interaction statistics including:
  - Total Interactions
  - Positive Interactions
  - Neutral Interactions
  - Negative Interactions

- View interaction summaries with expandable details.

### AI Assisted Interaction Logging

Users can describe an interaction in natural language.

The AI automatically extracts structured CRM information, including:

- HCP Name
- Interaction Type
- Date
- Time
- Attendees
- Topics Discussed
- Interaction Summary
- Products Discussed
- Sentiment Analysis
- Follow-up Action

The extracted information is presented in a structured form and stored in the database.

### Edit Interaction

Users can modify existing interactions using natural language instructions.

Example:

> Change the doctor's name to Dr. Rahul Sharma and mention that he requested product samples.

The AI updates the stored interaction accordingly.

### AI Insights

Generate intelligent insights for every interaction, including:

- Engagement Level
- Risk Level
- Next Best Action

### AI Follow-up Generator

Automatically generates professional follow-up recommendations based on the interaction.

### Product Recommendation Engine

Based on the discussion with the healthcare professional, the AI recommends relevant pharmaceutical products along with:

- Product Name
- Description
- Dosage Form
- Key Benefits

---

# Technology Stack

## Frontend

- React.js
- Vite
- Tailwind CSS
- Axios
- React Hooks

## Backend

- FastAPI
- Python 3.12
- SQLAlchemy ORM
- Alembic
- PostgreSQL

## AI

- LangGraph
- LangChain
- Groq LLM

---

# Project Architecture

```text
React Frontend
        │
        │ REST API
        ▼
FastAPI Backend
        │
        ├──────────────► LangGraph Agent
        │                       │
        │                       ▼
        │                 Groq Large Language Model
        │
        ▼
PostgreSQL Database
```

---

# AI Workflow

1. User enters a conversation describing an HCP interaction.
2. FastAPI receives the request.
3. LangGraph invokes the AI agent.
4. The LLM extracts structured CRM information.
5. The backend validates the response.
6. The interaction is stored in PostgreSQL.
7. Users can later:
   - Edit the interaction
   - Generate follow-up actions
   - Generate AI insights
   - Receive product recommendations

---

# Backend Structure

```text
app/
│
├── agents/
│   ├── crm_agent.py
│   ├── graph.py
│   ├── nodes.py
│   ├── state.py
│   ├── tools.py
│   └── llm.py
│
├── api/
│   └── v1/
│       └── routes/
│
├── database/
│
├── models/
│
├── services/
│
└── main.py
```

---

# Frontend Structure

```text
src/
│
├── api/
├── components/
├── pages/
├── assets/
├── App.jsx
└── main.jsx
```

---

# AI Tools Implemented

### Log Interaction

Extracts structured CRM information from natural language.

### Edit Interaction

Updates stored interactions using natural language instructions.

### Generate Follow-up

Creates professional follow-up recommendations.

### AI Insights

Analyzes the interaction and generates:

- Engagement Level
- Risk Level
- Next Best Action

### Product Recommendation

Suggests relevant pharmaceutical products based on the interaction.

---

# Database

The application uses PostgreSQL to store interaction records.

Each interaction contains:

- HCP Name
- Interaction Type
- Date
- Time
- Attendees
- Topics Discussed
- Interaction Summary
- Products Discussed
- Sentiment
- Follow-up Action
- Created Timestamp

---

# REST API Endpoints

## Log Interaction

```http
POST /api/v1/ai/log-interaction
```

---

## Get All Interactions

```http
GET /api/v1/ai/interactions
```

---

## Edit Interaction

```http
PUT /api/v1/ai/edit-interaction
```

---

## Generate Follow-up

```http
POST /api/v1/ai/generate-followup
```

---

## AI Insights

```http
POST /api/v1/ai/interaction-insights
```

---

## Product Recommendation

```http
POST /api/v1/ai/recommend-product
```

---

# Installation

## Backend

```bash
git clone <repository-url>

cd backend

python -m venv venv

source venv/bin/activate

pip install -r requirements.txt

uvicorn app.main:app --reload
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

---

# Environment Variables

Backend

```env
DATABASE_URL=

GROQ_API_KEY=

SECRET_KEY=
```

Frontend

```env
VITE_API_URL=
```

---

# Future Improvements

- User Authentication and Authorization
- Role-Based Access Control
- Advanced Search and Filtering
- Analytics Dashboard
- Export Interactions to PDF/Excel
- Notification and Reminder System
- File Upload Support
- Voice-to-Text Interaction Logging
- Real-Time Collaboration
- AI Chat Assistant for CRM Operations

---

# Project Highlights

- AI-powered CRM designed specifically for Healthcare Professional interactions.
- Natural language interaction logging using Large Language Models.
- Modular backend architecture using FastAPI and LangGraph.
- Modern React frontend with responsive UI.
- Intelligent AI features including interaction editing, follow-up generation, insights, and product recommendations.
- PostgreSQL database with SQLAlchemy ORM and Alembic migrations.
- Clean separation between frontend, backend, AI agent, and database layers for scalability and maintainability.
