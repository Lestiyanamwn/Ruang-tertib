
/* =====================================
   RUANG-TERTIB
   SUPABASE CONNECTION
===================================== */

const SUPABASE_URL =
  'https://xzgasedoablkdbqrmpmu.supabase.co';

const SUPABASE_PUBLISHABLE_KEY =
  'sb_publishable_EKp08cln6909lrWVUNa1Ug_XDI0JpeK';

window.rtSupabase = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

console.log('Ruang-Tertib: Supabase connected');
