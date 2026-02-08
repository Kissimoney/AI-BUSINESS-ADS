import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from "https://esm.sh/@supabase/supabase-js@2"
import Stripe from "https://esm.sh/stripe@11.1.0?target=deno"

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY') ?? '', {
    apiVersion: '2022-11-15',
    httpClient: Stripe.createFetchHttpClient(),
})
const endpointSecret = Deno.env.get('STRIPE_WEBHOOK_SECRET')

serve(async (req) => {
    const signature = req.headers.get('stripe-signature')
    if (!signature) return new Response('No signature', { status: 400 })

    try {
        const body = await req.text()
        let event
        if (endpointSecret) {
            event = stripe.webhooks.constructEvent(body, signature, endpointSecret)
        } else {
            event = JSON.parse(body) // Dev mode fallback if no secret
        }

        const supabase = createClient(
            Deno.env.get('SUPABASE_URL') ?? '',
            Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
        )

        if (event.type.startsWith('customer.subscription.')) {
            const subscription = event.data.object
            const userId = subscription.metadata.user_id

            if (!userId) {
                console.error('No user_id in metadata')
                return new Response('No user_id', { status: 200 })
            }

            // Check if exists
            const { data: existing } = await supabase
                .from('subscriptions')
                .select('id')
                .eq('stripe_subscription_id', subscription.id)
                .single()

            const status = subscription.status
            // specific logic for plan mapping
            const priceId = subscription.items.data[0].price.id
            // Mock plan logic:
            const plan = 'pro' // Access plan details via Stripe API or map priceId

            const updateData = {
                user_id: userId,
                stripe_subscription_id: subscription.id,
                stripe_customer_id: subscription.customer,
                status: status,
                plan: status === 'active' ? plan : 'free',
                current_period_end: new Date(subscription.current_period_end * 1000).toISOString()
            }

            if (existing) {
                await supabase.from('subscriptions').update(updateData).eq('id', existing.id)
            } else {
                await supabase.from('subscriptions').insert(updateData)
            }

            // Sync profile
            await supabase.from('profiles').update({
                plan: status === 'active' ? plan : 'free'
            }).eq('id', userId)
        }

        return new Response(JSON.stringify({ received: true }), { status: 200 })
    } catch (err) {
        return new Response(`Webhook Error: ${err.message}`, { status: 400 })
    }
})
