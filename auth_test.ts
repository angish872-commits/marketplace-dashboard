
import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';

// Manual .env.local parsing
const envPath = path.resolve(process.cwd(), '.env.local');
const envContent = fs.readFileSync(envPath, 'utf-8');

const env: Record<string, string> = {};
envContent.split('\n').forEach(line => {
    const [key, value] = line.split('=');
    if (key && value) {
        env[key.trim()] = value.trim();
    }
});

const supabaseUrl = env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error('Missing env vars');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function testLogin(email: string) {
    console.log(`Testing login with ${email}...`);
    // Sanitize input to match AuthProvider logic if needed, but here we pass direct email
    // Password was 'name_dob_secret_key' format in AuthProvider
    // In previous script it was 'test-password-123', let's try both.

    // Actually, the browser entered "Test User 1" and "01/01/1990".
    // AuthProvider logic:
    // sanitizedName = "testuser1"
    // sanitizedDOB = "01011990"
    // email = "testuser1_01011990@example.com"
    // password = "testuser1_01011990_secure_pass"

    const password = email.split('@')[0] + '_secure_pass';
    console.log(`Trying password: ${password}`);

    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    });

    if (error) {
        console.error(`Failed: ${error.message}`);
    } else {
        console.log(`Success! User ID: ${data.user?.id}`);
        console.log(`Session: ${data.session?.access_token ? 'Token present' : 'No token'}`);
    }
}

async function run() {
    await testLogin('testuser1_01011990@example.com');
}

run();
