// notifi.js - Versión Supabase (Edge Function)
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const supabaseUrl = Deno.env.get('SUPABASE_URL')
const supabaseKey = Deno.env.get('SUPABASE_ANON_KEY')
const supabase = createClient(supabaseUrl, supabaseKey)

serve(async (req) => {
  // Configurar CORS
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    }})
  }

  try {
    const { table, record } = await req.json()
    
    if (table === 'movies' || table === 'series') {
      // Obtener todos los usuarios
      const { data: users, error } = await supabase
        .from('users')
        .select('email')
      
      if (error) throw error
      
      // Aquí iría la lógica para enviar notificaciones por email
      // Puedes usar un servicio como SendGrid, Mailgun, etc.
      
      return new Response(JSON.stringify({ success: true }), {
        headers: { 'Content-Type': 'application/json' },
      })
    }
    
    return new Response(JSON.stringify({ error: 'Table not monitored' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    })
  }
})

// En Supabase, crea un trigger:
/*
create trigger notify_new_content
after insert on movies
for each row execute procedure handle_new_content();

create or replace function handle_new_content()
returns trigger
language plpgsql
as $$
begin
    perform pg_notify('new_content', json_build_object(
        'type', 'movie',
        'id', NEW.id,
        'title', NEW.title
    )::text);
    return NEW;
end;
$$;
*/

// Luego en tu cliente:
const channel = supabase.channel('content_updates')
  .on('postgres_changes', {
    event: 'INSERT',
    schema: 'public',
    table: 'movies'
  }, payload => {
    console.log('Nuevo contenido:', payload.new);
    // Mostrar notificación UI
  })
  .subscribe();