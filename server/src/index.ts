import express from 'express';
import cors from 'cors';
import apiRoutes from './routes/apiRoutes.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// API Routes
app.use('/api', apiRoutes);

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`⚡ [PulseWatch Server] Running on http://localhost:${PORT}`);
  console.log(`📡 [PulseWatch SSE] Telemetry Stream active at http://localhost:${PORT}/api/metrics/stream`);
});
