// db.js - Versión Supabase
const { createClient } = supabase;
const supabaseUrl = 'https://nzhiqokuzhxkoudeobnf.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im56aGlxb2t1emh4a291ZGVvYm5mIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTA3MTE1OTUsImV4cCI6MjA2NjI4NzU5NX0.TeWsAoL9Qauax_ymVSKx6nOvWuMfrzJcGtI_-6kIan0';
const supabaseClient = createClient(supabaseUrl, supabaseKey);

// Para hacerlo disponible globalmente (o usa módulos)
window.supabase = supabaseClient;
// No necesitamos inicializar diferentes servicios como en Firebase,
// Supabase maneja todo a través del mismo cliente