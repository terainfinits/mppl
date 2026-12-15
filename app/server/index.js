import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import { createDatabase } from './db.js';
import { createAttachAuth, createAuthRouter, createAuthState } from './auth.js';
import { createCatalogRouter } from './routes/catalog.js';
import { createSyncRouter } from './routes/sync.js';
import { createTransferRouter } from './routes/transfer.js';
import { createDashboardRouter, getLanAddresses } from './routes/dashboard.js';
import { createIncentivesRouter } from './routes/incentives.js';
import { createVacanciesRouter } from './routes/vacancies.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientDistDir = path.resolve(__dirname, '..', 'client', 'dist');

export function createApp(db, portRef = { port: 3000 }) {
  const app = express();
  const authState = createAuthState();
  app.use(cors());
  app.use(express.json({ limit: '5mb' }));
  app.use(createAttachAuth(authState));

  app.use('/api/auth', createAuthRouter(db, authState));
  app.use('/api', createCatalogRouter(db));
  app.use('/api/sync', createSyncRouter(db));
  app.use('/api/transfer', createTransferRouter(db));
  app.use('/api/dashboard', createDashboardRouter(db, portRef));
  app.use('/api/incentives', createIncentivesRouter(db));
  app.use('/api/vacancies', createVacanciesRouter(db));

  // Serve built Android PWA & Desktop Dashboard when present
  if (fs.existsSync(clientDistDir)) {
    app.use(express.static(clientDistDir));
    app.get(/^(?!\/api\/).*/, (_req, res) => {
      res.sendFile(path.join(clientDistDir, 'index.html'));
    });
  } else {
    app.get('/', (_req, res) => {
      res.json({
        service: 'VokasiLink Indonesia API Server',
        note: 'Client PWA belum dibuild. Jalankan `npm run build` di folder app/.',
      });
    });
  }

  return app;
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  const port = Number(process.env.PORT) || 3000;
  const portRef = { port };
  const db = createDatabase();
  const app = createApp(db, portRef);

  app.listen(port, '0.0.0.0', () => {
    console.log('\n==============================================================');
    console.log('  VokasiLink Indonesia — Offline-First Sync Server & Dashboard');
    console.log('==============================================================');
    console.log(`  Local (Laptop):   http://localhost:${port}`);
    for (const ip of getLanAddresses()) {
      console.log(`  LAN (${ip.interface}): http://${ip.address}:${port}`);
    }
    console.log('  Database:         SQLite (node:sqlite) — data/vokasilink.db');
    console.log('==============================================================\n');
  });
}
