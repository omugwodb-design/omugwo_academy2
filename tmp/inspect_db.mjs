
import 'dotenv/config';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseServiceKey = process.env.VITE_SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function inspectFunction() {
  const { data, error } = await supabase.rpc('inspect_function', { function_name: 'create_enrollment' });
  
  if (error) {
    // If inspect_function doesn't exist, try raw SQL
    const { data: rawData, error: rawError } = await supabase.from('_pg_proc').select('*').limit(1); // just a test
    
    // Actually, let's use a common way to get function definition
    const { data: funcData, error: funcError } = await supabase.rpc('get_function_definition', { name: 'create_enrollment' }).maybeSingle();
    
    if (funcError) {
       // Fallback to manual check of parameters if possible
       console.log('Could not get function definition, trying to list functions from pg_proc');
       const { data: pgData, error: pgError } = await supabase.from('pg_proc').select('proname, prosrc').eq('proname', 'create_enrollment');
       console.log('pg_proc check:', pgError || pgData);
    } else {
       console.log('Function definition:', funcData);
    }
  } else {
    console.log('Inspect Result:', data);
  }
}

// Since I don't know if inspect_function exists, I'll use a safer approach:
async function saferInspect() {
    const { data, error } = await supabase.from('pg_proc').select('*').limit(1);
    console.log('Can I access pg_proc? ', !error);
    
    const { data: routines, error: routinesError } = await supabase
        .from('information_schema.routines')
        .select('*')
        .eq('routine_name', 'create_enrollment');
        
    console.log('Routines check:', routinesError || routines);
}

saferInspect();
