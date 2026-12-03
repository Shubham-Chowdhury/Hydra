<div align="center">

# 🐉 HYDRA

### Explainable Multi-Agent AI for Academic Decision Support & Admissions Planning

[![Python 3.13](https://img.shields.io/badge/Python-3.13-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![NetworkX](https://img.shields.io/badge/NetworkX-3.7-4B8BBE?style=for-the-badge)](https://networkx.org/)
[![Tests](https://img.shields.io/badge/Pytest-251%20Passed-22C55E?style=for-the-badge)](backend/tests)

*Combines deterministic symbolic reasoning, NetworkX semantic graphs, A\* state-space planning, adversarial stress testing, and local ONNX neural embeddings to deliver transparent, auditable academic guidance.*

<br />

<img src="docs/screenshots/01_admissions_radar.png" alt="Hydra Admissions Radar & Real-Time Audio Equaliser" width="100%" />

</div>

---

## 📖 About

**Hydra** is an explainable AI-powered academic decision-support and admissions planning platform designed around a strict separation between **verified institutional facts** and **probabilistic estimates**.

Unlike black-box recommenders, Hydra never guesses eligibility or conflates incompatible grading scales:
- **Three-State Eligibility Model**: Every programme is classified strictly as `eligible`, `ineligible`, or `needs_review` — missing facts never silently pass a prerequisite.
- **Decoupled Dimensions**: Eligibility is evaluated independently from **INR affordability** (`total_budget_inr` vs. `estimated_total_tuition_inr`) and **preference fit**.
- **Full Auditability**: Every recommendation includes the exact rules evaluated, rules fired, facts consulted, and plain-language justifications.
- **Explicit Synthetic Labelling**: All demonstration catalogues are tagged (`SYNTHETIC_DEMO_CATALOG_NOT_OFFICIAL`) with fictional institution names and zero fabricated official university cutoffs.

---

## 📸 Platform Showcase

### 1. Central Referee Multi-Agent Orchestration
Coordinates all six specialised agents (`Twin`, `Franchise`, `Oracle`, `Heist Planner`, `Simulator`, `Boss-Fight`) plus the `Symbolic Rule Core`, enforcing a 9-tier decision hierarchy where deterministic rules always take precedence.

<img src="docs/screenshots/02_referee_synthesis.png" alt="Central Referee Multi-Agent Orchestration" width="100%" />

---

### 2. Heist Planner (A\* State-Space Pathway Search)
Formulates cost-optimal, step-by-step action plans using A\* search with an admissible $h_{\max}(n)$ lower-bound heuristic to bridge missing entrance exams (e.g., JEE Main, CLAT, IPMAT, UCEED, NATA, NEET) and subject prerequisites.

<img src="docs/screenshots/03_heist_planner.png" alt="Heist Planner A* State-Space Search" width="100%" />

---

### 3. Simulator & Boss-Fight Adversarial Stress Testing
Sandboxes admissions plans against **6 simultaneous hostile perturbations** (rank slips, tuition hikes, budget drops, cutoff tightening, missing transcripts) and bounded Monte Carlo sampling to measure plan fragility and discover surviving alternatives.

<img src="docs/screenshots/04_boss_fight.png" alt="Boss-Fight Stress Testing" width="100%" />

---

### 4. Student Digital Twin Representation
Constructs an immutable, SHA-256 fingerprinted `TwinSnapshot` across 5 completeness dimensions, separating user-supplied facts, deterministic grading normalizations, and unstated fields without speculative hallucination.

<img src="docs/screenshots/05_twin_engine.png" alt="Student Digital Twin Engine" width="100%" />

---

## 🤖 Multi-Agent Council

| Agent | Role | Core Technique |
| :--- | :--- | :--- |
| **Twin Agent** | Builds & versions the structured `TwinSnapshot` | Deterministic 11-step normalization & 5-D completeness |
| **Franchise Agents** | Represent programmes and submit suitability bids | Multi-criteria scoring & second-price auction |
| **Oracle Agent** | Forecasts future admission cutoffs with bounds | OLS lag regression + `INSUFFICIENT_VERIFIED_DATA` gating |
| **Heist Planner** | Discovers shortest-cost prerequisite action plans | A\* search with admissible $h_{\max}$ heuristic |
| **Simulator Agent** | Runs "what-if" counterfactuals & uncertainty bands | Bounded Monte Carlo sampling ($p10 \le p50 \le p90$) |
| **Boss-Fight Agent** | Stress-tests plans under adverse scenarios | 6-attack adversarial perturbation battery |
| **Central Referee** | Arbitrates conflicts & builds the reasoning bundle | 9-tier rule-supremacy arbitration |

*Plus the **Neural Interest Decoder**: dual-engine semantic interest matching using local offline `fastembed` (`all-MiniLM-L6-v2` ONNX, 384-D) with a 128-D lexical hashing fallback.*

---

## 🏗️ Architecture

Hydra enforces strict **inward-only compile-time dependencies** — domain frames, rule engines, and knowledge networks never import FastAPI or frontend code, and the React UI never computes eligibility independently.

```mermaid
flowchart LR
    UI["React 19 + TypeScript UI<br/>(Presentation & Voice Guide)"] --> API["FastAPI Routes<br/>(/api/v1/*)"]
    API --> SVC["Application Services<br/>(Referee, Planner, Simulator, Twin)"]
    SVC --> AGENTS["6 Specialised Agents +<br/>Neural Interest Decoder"]
    AGENTS --> CORE["Domain Frames · NetworkX Graph ·<br/>Deterministic Rule Engine"]
```

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS (`frontend/`)
- **Backend**: Python 3.13, FastAPI, Pydantic v2, NetworkX, NumPy, FastEmbed / ONNX Runtime (`backend/`)
- **Knowledge & Rules**: Typed Python dataclasses with slot inheritance, Three-Valued Logic requirement AST, bounded NetworkX traversal

<details>
<summary><strong>📡 Canonical API Endpoints</strong></summary>

| Method & Path | Description |
| :--- | :--- |
| `GET /api/health` | Service health and liveness check |
| `GET /api/v1/programmes` | Synthetic programme catalog with provenance tags |
| `POST /api/v1/recommendations/evaluate` | 3-state eligibility, INR affordability, fit & reasoning trace |
| `POST /api/v1/twin/construct` & `GET /api/v1/twin/{id}` | Construct and inspect Student Digital Twin snapshots |
| `POST /api/v1/franchise/auction` | Simulated programme suitability auction |
| `POST /api/v1/planner/plan` | Heist Planner A\* pathway search |
| `POST /api/v1/simulator/run` | Counterfactual & Monte Carlo simulation |
| `POST /api/v1/boss-fight/stress-test` | 6-attack adversarial stress testing |
| `POST /api/v1/oracle/forecast` & `GET /api/v1/oracle/status` | Cutoff forecasting & data-readiness gating |
| `POST /api/v1/interests/decode` & `/confirm` | Neural Interest Decoder (ONNX + lexical fallback) |
| `POST /api/v1/referee/evaluate` | Central Referee multi-agent synthesis |

</details>

---

## 🚀 Quick Start (Local Development)

### Prerequisites
- **Python 3.13** (`py -3.13` on Windows)
- **Node.js 20+** (`npm.cmd` on Windows PowerShell)

### 1. Clone & Set Up Backend
```powershell
git clone https://github.com/Shubham-Chowdhury/Hydra.git
cd Hydra

py -3.13 -m venv .venv
.venv\Scripts\activate
python -m pip install --upgrade pip
pip install -r backend/requirements.lock
```

### 2. Set Up Frontend
```powershell
cd frontend
npm.cmd install
cd ..
```

### 3. Run Hydra
Use the included launcher script or start both services manually:
```powershell
# Option A: One-command Windows launcher
.\start_hydra.cmd

# Option B: Manual terminals
# Terminal 1 (Backend on :8000)
cd backend; ..\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000

# Terminal 2 (Frontend on :5173)
cd frontend; npm.cmd run dev
```
Open **`http://localhost:5173`** in your browser.

---

## ✅ Verification

```powershell
# Backend test suite
.\.venv\Scripts\pytest backend/tests -q   # 251 passed

# Frontend production build
npm.cmd --prefix frontend run build       # tsc + vite build (0 errors)
```

---

## 📚 Documentation

- [AGENTS.md](AGENTS.md) — Engineering & verification protocol
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — 13-layer architecture & agent contracts
- [docs/ROADMAP.md](docs/ROADMAP.md) — 11-phase project roadmap
- [docs/DECISIONS.md](docs/DECISIONS.md) — Architectural Decision Records (ADRs)
- [docs/DATA_PROVENANCE.md](docs/DATA_PROVENANCE.md) — Data provenance & quarantine rules

---

## ⚠️ Disclaimer

Hydra is an academic research and educational prototype. All demonstration catalogues, institutions, and cutoffs are **synthetic** and explicitly labelled as `SYNTHETIC_DEMO_CATALOG_NOT_OFFICIAL`. Official admissions decisions must always be verified against authoritative examination and university portals.
