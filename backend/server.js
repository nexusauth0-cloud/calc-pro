import express from 'express';
import cors from 'cors';
import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '1mb' }));

let db;
try {
  db = new Database(join(__dirname, 'calcpro.db'));
  db.pragma('journal_mode = WAL');
  db.exec(`
    CREATE TABLE IF NOT EXISTS history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      type TEXT NOT NULL DEFAULT 'calc',
      expression TEXT,
      result TEXT,
      metadata TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);
  console.log('Database initialized');
} catch (err) {
  console.warn('Using in-memory storage (no SQLite):', err.message);
}

const memoryStore = { history: [], settings: {} };

app.get('/api/history', (req, res) => {
  try {
    const { type, limit = 50, offset = 0 } = req.query;
    let rows;
    if (db) {
      if (type) {
        rows = db.prepare('SELECT * FROM history WHERE type = ? ORDER BY created_at DESC LIMIT ? OFFSET ?').all(type, Number(limit), Number(offset));
      } else {
        rows = db.prepare('SELECT * FROM history ORDER BY created_at DESC LIMIT ? OFFSET ?').all(Number(limit), Number(offset));
      }
    } else {
      let filtered = memoryStore.history;
      if (type) filtered = filtered.filter(h => h.type === type);
      rows = filtered.slice(Number(offset), Number(offset) + Number(limit));
    }
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/history', (req, res) => {
  try {
    const { type, expression, result, metadata } = req.body;
    if (db) {
      const stmt = db.prepare('INSERT INTO history (type, expression, result, metadata) VALUES (?, ?, ?, ?)');
      const info = stmt.run(type || 'calc', expression || '', String(result), metadata ? JSON.stringify(metadata) : null);
      res.json({ success: true, id: info.lastInsertRowid });
    } else {
      const entry = { id: Date.now(), type: type || 'calc', expression, result, metadata, created_at: new Date().toISOString() };
      memoryStore.history.unshift(entry);
      res.json({ success: true, id: entry.id });
    }
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.delete('/api/history/:id', (req, res) => {
  try {
    const { id } = req.params;
    if (db) {
      db.prepare('DELETE FROM history WHERE id = ?').run(id);
    } else {
      memoryStore.history = memoryStore.history.filter(h => h.id !== Number(id));
    }
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.delete('/api/history', (req, res) => {
  try {
    const { type } = req.query;
    if (db) {
      if (type) db.prepare('DELETE FROM history WHERE type = ?').run(type);
      else db.prepare('DELETE FROM history').run();
    } else {
      if (type) memoryStore.history = memoryStore.history.filter(h => h.type !== type);
      else memoryStore.history = [];
    }
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/settings', (req, res) => {
  try {
    const { key } = req.query;
    if (db) {
      if (key) {
        const row = db.prepare('SELECT * FROM settings WHERE key = ?').get(key);
        res.json({ success: true, data: row || null });
      } else {
        const rows = db.prepare('SELECT * FROM settings').all();
        res.json({ success: true, data: rows });
      }
    } else {
      if (key) res.json({ success: true, data: memoryStore.settings[key] ? { key, value: memoryStore.settings[key] } : null });
      else res.json({ success: true, data: Object.entries(memoryStore.settings).map(([k, v]) => ({ key: k, value: v })) });
    }
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/settings', (req, res) => {
  try {
    const { key, value } = req.body;
    if (!key) return res.status(400).json({ success: false, error: 'Key is required' });
    if (db) {
      db.prepare('INSERT OR REPLACE INTO settings (key, value, updated_at) VALUES (?, ?, CURRENT_TIMESTAMP)').run(key, JSON.stringify(value));
    } else {
      memoryStore.settings[key] = value;
    }
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', db: !!db, uptime: process.uptime() });
});

app.listen(PORT, () => {
  console.log(`CalcPro backend running on http://localhost:${PORT}`);
});
