# 42. React. Contact List (Redux Toolkit)

**Author:** Kaleniuk Andrii

## Branches
- `main` — Redux Toolkit + **RTK Query**
- `rtk-on-thunk` — Redux Toolkit + **createAsyncThunk** + Axios

> **Note:** Run `npm install` when switching between branches (`axios` is only used in `rtk-on-thunk`).

## Ports
- **Frontend (Vite):** `http://localhost:3000`
- **Backend (`json-server`):** `http://localhost:5000`

If a port is already in use:
- Backend port: update `--port` in `package.json` and `BASE_URL` in `src/constants/constants.js`.
- Frontend port: update `server.port` in `vite.config.js`

## Commands
```bash
npm start          # Run json-server (5000) and Vite (3000) concurrently
npm run dev        # Run frontend only
npm run server     # Run json-server only
npm run lint       # Run ESLint with auto-fix
npm run build      # Production build
```

## Notes for Review
- **Validation:** only `FirstName` is required (whitespace is trimmed).