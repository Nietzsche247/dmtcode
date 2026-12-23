// Gate for the private OAS playbook file.
// Gate order is load-bearing: JWT -> caller resolution -> confirmed email ->
// email on the oas_viewers list -> file read. Any error at any step is a denial.
// Site admin role grants nothing here. Only the list does.
// The response is the file body itself. It never carries a storage path or link.
import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
};

const BUCKET = 'oas-private';
const OBJECT = 'oas-playbook.html';

const deny = (status: number, error: string) =>
  new Response(JSON.stringify({ error }), {
    status,
    headers: {
      ...corsHeaders,
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    },
  });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST' && req.method !== 'GET') return deny(405, 'Method not allowed.');

  try {
    const token = (req.headers.get('Authorization') ?? '').replace(/^Bearer\s+/i, '').trim();
    if (!token) return deny(401, 'Authentication required.');

    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const anonKey = Deno.env.get('SUPABASE_ANON_KEY');
    const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    if (!supabaseUrl || !anonKey || !serviceKey) {
      console.error('oas-playbook: outcome=misconfigured');
      return deny(500, 'Unavailable.');
    }

    const callerClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: `Bearer ${token}` } },
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: userData, error: userError } = await callerClient.auth.getUser(token);
    const user = userData?.user;
    if (userError || !user) return deny(401, 'Authentication required.');

    const email = (user.email ?? '').trim().toLowerCase();
    if (!email || !user.email_confirmed_at) {
      console.log(`oas-playbook: user=${user.id} outcome=denied_unconfirmed`);
      return deny(403, 'No access.');
    }

    const admin = createClient(supabaseUrl, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const { data: viewer, error: viewerError } = await admin
      .from('oas_viewers')
      .select('email')
      .eq('email', email)
      .maybeSingle();
    // A lookup error is a denial, never a pass.
    if (viewerError || !viewer || viewer.email !== email) {
      console.log(`oas-playbook: user=${user.id} outcome=denied_not_listed`);
      return deny(403, 'No access.');
    }

    const { data: file, error: fileError } = await admin.storage.from(BUCKET).download(OBJECT);
    if (fileError || !file) {
      console.error(`oas-playbook: user=${user.id} outcome=file_unavailable`);
      return deny(500, 'Unavailable.');
    }

    console.log(`oas-playbook: user=${user.id} outcome=served`);
    return new Response(await file.arrayBuffer(), {
      status: 200,
      headers: {
        ...corsHeaders,
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Robots-Tag': 'noindex, nofollow',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch (_e) {
    console.error('oas-playbook: outcome=error');
    return deny(500, 'Unavailable.');
  }
});
