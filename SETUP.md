# Cygnova Nexus - Downloading System Setup & v0.app Integration

## Project Structure

```
downloding-system/
├── backend/              # FastAPI engine (Python)
├── frontend/             # Next.js UI (React + TypeScript)
│   ├── app/             # Pages directory
│   ├── components/      # UI components
│   ├── hooks/           # React hooks
│   ├── lib/             # Utilities & API
│   └── styles/          # CSS/TailwindCSS
├── desktop/             # Electron wrapper (launcher)
├── scripts/             # Automation scripts
└── tools/               # External tools
```

## Installation

### Backend Setup
```bash
# Install Python dependencies
python -m pip install -r requirements.txt

# Verify backend starts
cd backend
python main.py
# Should run on http://localhost:8080
```

### Frontend Setup
```bash
# Install npm packages
cd frontend
npm install

# Build for production
npm run build

# Or run in development
npm run dev
# Should run on http://localhost:3000
```

## Running the Complete System

```bash
# From project root
python launcher.py
```

This starts:
- Backend API on `http://localhost:8080`
- Frontend UI on `http://localhost:3000`
- PyWebView Desktop wrapper

## v0.app Integration

### Option 1: GitHub Import (Recommended)
1. Go to https://v0.app/
2. Create New Project → Import from GitHub
3. Connect: `Sanjid001/downloding-system`
4. Base Branch: `main`
5. Root Directory: `frontend` (this is configured in `.v0.json`)

### Option 2: Manual Component Sync

v0 is configured with `.v0.json` which maps:
- Components: `frontend/components/`
- Pages: `frontend/app/`
- UI Library: `frontend/components/ui/`
- Hooks: `frontend/hooks/`

**To use v0 components:**
1. Design/edit in v0.app
2. Copy generated component code
3. Paste into `frontend/components/`
4. Test locally: `npm run dev`
5. Commit and push

## Main System Files (Do NOT Delete)

⚠️ **Critical Files** - System won't run without these:

```
✓ backend/main.py              - FastAPI launcher
✓ frontend/next.config.mjs     - Build configuration
✓ frontend/package.json        - Dependencies
✓ desktop/desktop.py           - UI wrapper
✓ launcher.py                  - Entry point
✓ requirements.txt             - Python deps
✓ .v0.json                     - v0 configuration
```

## Troubleshooting

### Frontend Build Fails
```bash
cd frontend
npm run build
# Check: frontend/build_output should exist
```

### Backend Won't Start
```bash
python -m pip install -r requirements.txt --upgrade
cd backend
python main.py
# Should see: "Uvicorn running on http://0.0.0.0:8080"
```

### Port Already in Use
```bash
# On Windows PowerShell
Get-NetTCPConnection -LocalPort 8080 | Stop-Process -Force
# On macOS/Linux
lsof -ti:8080 | xargs kill -9
```

## Git Workflow

```bash
# Make changes to UI
cd frontend
npm run dev
# Test changes...

# Commit and push
git add .
git commit -m "Describe UI changes"
git push origin main
```

## Production Deployment

```bash
# Build frontend
cd frontend
npm run build

# Verify build artifacts
ls -la frontend/build_output

# Start system
python launcher.py
```

## Architecture Overview

- **Backend**: FastAPI + Uvicorn (Port 8080)
- **Frontend**: Next.js + React 19 + TypeScript (Port 3000)
- **Desktop**: pywebview wrapper
- **UI Design**: Tailwind CSS + Radix UI
- **Components**: Organized in `frontend/components/`

---

**Last Updated**: April 12, 2026
