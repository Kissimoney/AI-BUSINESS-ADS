import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from "https://esm.sh/@supabase/supabase-js@2"

const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
    // Handle CORS
    if (req.method === 'OPTIONS') {
        return new Response('ok', { headers: corsHeaders })
    }

    try {
        const supabaseClient = createClient(
            Deno.env.get('SUPABASE_URL') ?? '',
            Deno.env.get('SUPABASE_ANON_KEY') ?? '',
            { global: { headers: { Authorization: req.headers.get('Authorization')! } } }
        )

        const { data: { user }, error: userError } = await supabaseClient.auth.getUser()
        if (userError || !user) throw new Error('Unauthorized')

        const { project_id, template_id, business_info, settings } = await req.json()

        // 1. Check Usage Limits
        const today = new Date().toISOString().split('T')[0]
        const { data: usageCount } = await supabaseClient.rpc('get_daily_usage', { p_user_id: user.id, p_day: today })

        // Determine limit
        const { data: sub } = await supabaseClient.from('subscriptions').select('plan').eq('user_id', user.id).eq('status', 'active').single()
        const limit = sub?.plan === 'pro' ? 50 : 3

        if ((usageCount || 0) >= limit) {
            return new Response(
                JSON.stringify({ error: 'Daily limit reached', limit, usage: usageCount }),
                { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
            )
        }

        // 2. Call Gemini API
        const GEMINI_API_KEY = Deno.env.get('GEMINI_API_KEY')
        if (!GEMINI_API_KEY) throw new Error('Missing Gemini API Key')

        const prompt = `
      You are an expert ad copywriter. Generate a JSON ad pack for:
      Business: ${business_info.name}
      Industry: ${business_info.industry}
      Offer: ${business_info.offer}
      
      Return ONLY valid JSON with keys:
      - ad_copy: { hook, body, headline, cta }
      - nano_banana_prompt: { subject, lighting, style }
      - vo3_prompt: { voice_style, script }
    `

        const geminiRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${GEMINI_API_KEY}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }]
            })
        })

        if (!geminiRes.ok) {
            throw new Error(`Gemini API Error: ${geminiRes.statusText}`)
        }

        const geminiData = await geminiRes.json()
        const textContent = geminiData.candidates?.[0]?.content?.parts?.[0]?.text || '{}'

        let outputJson
        try {
            const jsonMatch = textContent.match(/\{[\s\S]*\}/)
            outputJson = jsonMatch ? JSON.parse(jsonMatch[0]) : {}
        } catch (e) {
            outputJson = { raw: textContent, error: "JSON Parse Failed" }
        }

        // 3. Save Generation
        const { data: generation, error: insertError } = await supabaseClient
            .from('generations')
            .insert({
                user_id: user.id,
                project_id,
                template_id,
                input: { business_info, settings },
                output: outputJson,
                model: 'gemini-pro',
                status: 'success',
                tokens_used: 0 // Placeholder
            })
            .select()
            .single()

        if (insertError) throw insertError

        // 4. Increment Usage
        await supabaseClient.rpc('increment_daily_usage', { p_user_id: user.id, p_day: today })

        return new Response(
            JSON.stringify(generation),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )

    } catch (error) {
        return new Response(
            JSON.stringify({ error: error.message }),
            { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
    }
})
