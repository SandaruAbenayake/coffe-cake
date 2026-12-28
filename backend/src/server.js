import 'dotenv/config';
import { connectDatabase } from './config/database.js';
import app from './app.js';
const port = process.env.PORT || 5050;
connectDatabase().then(() => app.listen(port, () => console.log(`API running on ${port}`))).catch(err => { console.error(err); process.exit(1); });
