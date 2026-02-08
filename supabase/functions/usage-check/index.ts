import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from "https://esm.sh/@supabase/supabase-js@2"

const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
    if (req.method === 'OPTIONS') {
        return new Response('ok', { headers: corsHeaders })
    }

    try {
        const supabase = createClient(
            Deno.env.get('SUPABASE_URL') ?? '',
            Deno.env.get('SUPABASE_ANON_KEY') ?? '',
            { global: { headers: { Authorization: req.headers.get('Authorization')! } } }
        )

        const { data: { user }, error: userError } = await supabase.auth.getUser()
        if (userError || !user) throw new Error('Unauthorized')

        const { data: subscription } = await supabase
            .from('subscriptions')
            .select('plan, status')
            .eq('user_id', user.id)
            .eq('status', 'active')
            .single()

        const plan = subscription?.plan || 'free'
        const limit = plan === 'pro' ? 50 : 3

        // Get daily usage
        const today = new Date().toISOString().split('T')[0]
        const { data: usageCount, error: rpcError } = await supabase
            .rpc('get_daily_usage', { p_user_id: user.id, p_day: today })

        if (rpcError) throw rpcError

        const used = usageCount || 0
        const remaining = Math.max(0, limit - used)
        const allowed = used < limit

        return new Response(
            JSON.stringify({ allowed, remaining, limit, plan, used }),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
    } catch (error) {
        return new Response(
            JSON.stringify({ error: error.message }),
            { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
    }
})
