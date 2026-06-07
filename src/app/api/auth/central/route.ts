import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// This is a local mock for the "Central Routing Database".
// In a true production deployment, this should be a Central Supabase instance.
// It maps user Email -> { supabaseUrl, supabaseAnonKey } securely.

const DB_PATH = path.join(process.cwd(), 'central_routing_db.json');

interface UserRoutingData {
  email: string;
  supabaseUrl: string;
  supabaseAnonKey: string;
}

// Ensure the local JSON DB exists
function initDb() {
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify({ users: [] }));
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, email, supabaseUrl, supabaseAnonKey } = body;

    initDb();
    const dbContent = fs.readFileSync(DB_PATH, 'utf-8');
    const db = JSON.parse(dbContent);

    if (action === 'register') {
      // Check if user already exists
      const existingUser = db.users.find((u: UserRoutingData) => u.email === email);
      if (existingUser) {
        return NextResponse.json({ error: 'User already configured. Please log in.' }, { status: 400 });
      }

      // Add to Central DB
      db.users.push({ email, supabaseUrl, supabaseAnonKey });
      fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));

      return NextResponse.json({ success: true, message: 'Routing configuration saved.' });
    } 
    
    if (action === 'login') {
      // Fetch user's personal BYOD credentials
      const user = db.users.find((u: UserRoutingData) => u.email === email);
      if (!user) {
        return NextResponse.json({ error: 'User not found in Central Routing Database.' }, { status: 404 });
      }

      return NextResponse.json({ 
        success: true, 
        supabaseUrl: user.supabaseUrl, 
        supabaseAnonKey: user.supabaseAnonKey 
      });
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });

  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
