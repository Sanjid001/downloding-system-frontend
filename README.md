# Cygnova Nexus Downloading System

## Local Run Instructions

1. Install Python dependencies:
   ```bash
   python -m pip install -r requirements.txt
   ```

2. Install frontend dependencies:
   ```bash
   cd frontend
   npm install
   ```

3. Build the frontend UI:
   ```bash
   npm run build
   ```

4. Start the system with the desktop launcher:
   ```bash
   cd ..
   python launcher.py
   ```

If you want to run only the frontend in development mode:

```bash
cd frontend
npm run dev
```

## Notes

- The frontend now uses `outputFileTracingRoot` in `frontend/next.config.mjs` to avoid workspace root detection issues.
- The main fix was in `frontend/components/process-system-page.tsx` so the UI build completes successfully.
- Use `http://localhost:3000` for the frontend dev server and `http://localhost:8080` for the backend FastAPI server.
