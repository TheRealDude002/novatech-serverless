// Dev-only entry point — boots the same lib/app.js on a local port so
// `npm run dev` works like a normal Express app. NOT deployed: Vercel only
// builds functions under api/, which import lib/app.js directly.
import 'dotenv/config';
import app from './lib/app.js';
import { connectDB } from './lib/config/db.js';

const PORT = process.env.PORT || 5000;

const start = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`\n  NovaTech API (local dev)`);
      console.log(`  Listening on: http://localhost:${PORT}`);
      console.log(`  Health check: http://localhost:${PORT}/api/health\n`);
    });
  } catch (err) {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
};

start();

process.on('unhandledRejection', (err) => {
  console.error('Unhandled rejection:', err.message);
  process.exit(1);
});
