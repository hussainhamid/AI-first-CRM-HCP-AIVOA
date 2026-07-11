# AI-First CRM - Healthcare Professional (HCP) Interaction Management

# AI-First CRM for Healthcare Professionals (HCP)

<p align="center">
  <a href="https://aifirstcrmhcp.netlify.app/" target="_blank">
    <img src="https://img.shields.io/badge/%20Live%20Demo-Visit%20Application-blue?style=for-the-badge" />
  </a>
</p>

---

An AI-powered Customer Relationship Management (CRM) platform designed for Healthcare Professional (HCP) interactions. The application leverages Large Language Models (LLMs) to streamline interaction logging, generate intelligent follow-up suggestions, provide actionable insights, recommend relevant pharmaceutical products, and manage interaction records through an intuitive dashboard.

---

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

# Project Structure

```text
AI-first-CRM-HCP-AIVOA/
│
├── app/
│   ├── agents/
│   │   ├── crm_agent.py
│   │   ├── graph.py
│   │   ├── llm.py
│   │   ├── nodes.py
│   │   ├── state.py
│   │   └── tools.py
│   │
│   ├── api/
│   │   └── v1/
│   │       ├── router.py
│   │       └── routes/
│   │           └── ai.py
│   │
│   ├── database/
│   │
│   ├── models/
│   │
│   ├── services/
│   │
│   └── main.py
│
├── alembic/
│   ├── versions/
│   └── env.py
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── requirements.txt
├── alembic.ini
├── package.json
└── README.md
```

---

# Application Architecture

```
                           User
                            │
                            ▼
                    React + Vite Frontend
                            │
                     Axios REST Requests
                            │
                            ▼
                     FastAPI REST API
                            │
             ┌──────────────┴──────────────┐
             │                             │
             ▼                             ▼
      LangGraph AI Agent            PostgreSQL Database
             │                             ▲
             ▼                             │
      Groq Large Language Model ───────────┘
```

---

# Backend Responsibilities

- Handles all REST API endpoints.
- Stores and retrieves interaction data from PostgreSQL.
- Invokes LangGraph workflows for AI-powered operations.
- Integrates with Groq LLM for natural language understanding.
- Performs validation, database transactions, and business logic through service layers.

---

# Frontend Responsibilities

- Provides a modern, responsive dashboard for CRM users.
- Displays interaction statistics and history.
- Allows users to log interactions using natural language.
- Supports AI-assisted interaction editing.
- Displays AI-generated insights, follow-up suggestions, and product recommendations.
- Communicates with the backend using Axios over REST APIs.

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
