
import 'dotenv/config';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('SUPABASE_URL or SUPABASE_ANON_KEY is missing');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function checkRpc() {
  console.log('Checking create_enrollment RPC...');
  const { data, error } = await supabase.rpc('create_enrollment', {
    p_user_id: '00000000-0000-0000-0000-000000000000',
    p_course_id: '00000000-0000-0000-0000-000000000000',
    p_status: 'active',
    p_enrolled_at: new Date().toISOString()
  });

  if (error) {
    console.error('RPC Error:', JSON.stringify(error, null, 2));
  } else {
    console.log('RPC Success:', data);
  }
}

checkRpc();
