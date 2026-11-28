import { createClient } from '@supabase/supabase-js';

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL ||
  'https://qjldfdbgmnmjweuouqey.supabase.co';
const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  'sb_publishable_KEbHGXHoeFJFn0tijMSr_g_wWWIdN2d';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
