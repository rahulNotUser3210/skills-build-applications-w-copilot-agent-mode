import express from 'express';
import mongoose from 'mongoose';

const app = express();
app.use(express.json());

const port = Number(process.env.PORT) || 8000;
const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/octofit_db';

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

async function start(): Promise<void> {
  try {
    await mongoose.connect(mongoUri);
    app.listen(port, () => {
      console.log(`Octofit backend listening on port ${port}`);
    });
  } catch (error) {
    console.error('Failed to start backend service', error);
    process.exit(1);
  }
}

void start();
