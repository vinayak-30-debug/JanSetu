# JanSetu: Bharat Benefits Navigator

JanSetu helps people explore government welfare schemes, check profile-based eligibility, and review suggested documents. The repository contains a FastAPI backend, a React and Vite frontend, and a local JSON policy and citizen demo dataset.

## What is implemented

- Scheme search and eligibility checks using the bundled policy data and rule engine.
- An optional LLM explanation layer with online and offline modes.
- Citizen lookup through a tokenized identifier flow, with OTP verification for Aadhaar-linked lookup.
- A dashboard for eligible schemes, document advice, recommendations, and claim readiness.
- A seeded scikit-learn predictor. Its score is based on synthetic sample data and is illustrative; it is not trained on real claim outcomes and must not be treated as an approval guarantee.

The demo registry and policy files are sample data. Do not load real Aadhaar or other sensitive citizen data into this project without a security and privacy review.

## Project layout

- `backend/app`: API, eligibility and decision logic, authentication, and Aadhaar vault code.
- `backend/data`: local citizen and policy data, including state and central schemes.
- `frontend_repo`: React, TypeScript, and Vite web app.

## Requirements

- Python 3.10 or newer.
- Node.js and npm.
- Twilio Verify credentials to use the OTP flow.
- MongoDB is optional for local development; the backend can use its bundled JSON data when MongoDB is disabled or unavailable.
- An LLM API key is optional. Offline mode does not need one.

## Run the backend

Run these commands from the repository root:

```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
Copy-Item .env.example .env
```

On macOS or Linux, activate with `source .venv/bin/activate` instead.

Edit `backend/.env` for your setup. For local JSON data, set:

```dotenv
USE_MONGO=false
LLM_MODE=offline
```

To use OTP, set `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, and `TWILIO_VERIFY_SERVICE_SID`. For online explanations, set the relevant `GEMINI_API_KEY` and/or `OPENROUTER_API_KEY`. MongoDB can be enabled with `USE_MONGO=true` and a suitable `MONGO_URI`.

Start the API from the `backend` directory so relative data paths resolve correctly:

```powershell
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

The health endpoint is `http://127.0.0.1:8000/api/v1/health`.

## Run the frontend

In a second terminal, from the repository root:

```powershell
cd frontend_repo
npm ci
npm run dev
```

Vite serves the app at `http://localhost:8080`. The frontend uses `http://<current-host>:8000/api/v1` by default. To point it elsewhere, create `frontend_repo/.env.local` with:

```dotenv
VITE_API_BASE_URL=http://localhost:8000/api/v1
```

The backend's `FRONTEND_ORIGINS` setting must include the frontend origin when it differs from the defaults. Cookie-based OTP sessions also require credentialed CORS, which the backend enables for configured origins.

## API overview

- `GET /api/v1/health`: service health.
- `POST /api/v1/auth/send-otp` and `POST /api/v1/auth/verify-otp`: OTP verification.
- `POST /api/v1/citizen/lookup`: lookup by Aadhaar, VID, or UID token.
- `POST /api/v1/query`: scheme eligibility and guidance.
- `GET /api/v1/policies/all` and `GET /api/v1/policies/search`: scheme catalog and search.

Interactive API documentation is available at `http://127.0.0.1:8000/docs` while the backend is running.

## Frontend commands

From `frontend_repo`:

```sh
npm run build
npm run lint
npm test
```

## Configuration and deployment notes

- Keep `.env`, API keys, Twilio credentials, and production secrets out of version control.
- Before setting `DEBUG=false`, configure strong `SECRET_KEY` and `PII_ENCRYPTION_KEY` values, production `FRONTEND_ORIGINS`, MongoDB, and Twilio Verify. Review the authentication and data storage code before using real citizen records.
- The embedding model used by policy retrieval may need to download on the backend's first startup.

## License

No `LICENSE` file is currently present in this repository. Add the intended license before describing the project as MIT licensed.
