import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './models/User.js';

async function seed() {
  if (!process.env.MONGODB_URI) throw new Error('Set MONGODB_URI in server/.env first.');
  await mongoose.connect(process.env.MONGODB_URI);
  const demoUsers = [
    { name: 'Demo Citizen', email: process.env.DEMO_USER_EMAIL || 'citizen@cleanloop.local', password: process.env.DEMO_USER_PASSWORD || 'Citizen@123', role: 'Citizen' },
    { name: 'Demo Administrator', email: process.env.DEMO_ADMIN_EMAIL || 'admin@cleanloop.local', password: process.env.DEMO_ADMIN_PASSWORD || 'Admin@12345', role: 'Admin' }
  ];
  for (const item of demoUsers) {
    const passwordHash = await bcrypt.hash(item.password, 12);
    await User.findOneAndUpdate(
      { email: item.email.toLowerCase() },
      { $set: { name: item.name, email: item.email, passwordHash, role: item.role } },
      { upsert: true, new: true, runValidators: true }
    );
    console.log(`Ready: ${item.email} (${item.role})`);
  }
  await mongoose.disconnect();
}
seed().catch(async error => { console.error(error.message); await mongoose.disconnect(); process.exit(1); });
