import { NextResponse } from 'next/server';
import crypto from 'crypto';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { plan, name, surname, email, phone, address, userId } = body;

        const apiKey = process.env.SHOPIER_API_KEY || '';
        const apiSecret = process.env.SHOPIER_API_SECRET || '';
        const callbackUrl = process.env.SHOPIER_CALLBACK_URL || 'http://localhost:3000/api/payment/shopier/callback'; // Geliştirici ortamı için geçici URL

        if (!apiKey || !apiSecret) {
            return NextResponse.json({ error: 'Shopier API bilgileri eksik. Lütfen .env dosyanızı kontrol edin.' }, { status: 500 });
        }

        const isYearly = plan === 'yearly';
        const amount = isYearly ? 799 : 99;
        const ticketId = `ORD-${Date.now()}-${userId}`;

        const baseShopierUrl = "https://shopier.com/ShowProduct/api_pay4.php";
        
        const args: Record<string, any> = {
            API_key: apiKey,
            website_index: 1,
            platform_order_id: ticketId,
            product_name: isYearly ? 'HalkarzAI Yıllık Premium' : 'HalkarzAI Aylık Premium',
            product_type: 0, // digital
            buyer_name: name,
            buyer_surname: surname,
            buyer_email: email,
            buyer_account_age: 0,
            buyer_id_nr: 11111111111,
            buyer_phone: phone,
            billing_address: address,
            billing_city: "Istanbul",
            billing_country: "Turkey",
            billing_postcode: "34000",
            shipping_address: address,
            shipping_city: "Istanbul",
            shipping_country: "Turkey",
            shipping_postcode: "34000",
            total_order_value: amount,
            currency: 0, // 0 = TL
            platform: 0, 
            is_in_frame: 0,
            current_language: 0,
            modul_version: "1.0.4",
            random_nr: Math.floor(100000 + Math.random() * 900000)
        };

        const random_nr = args.random_nr.toString();
        const platform_order_id = args.platform_order_id.toString();
        const total_order_value = args.total_order_value.toString();
        const currency = args.currency.toString();

        // İmza oluşturma HMAC-SHA256
        const hashString = random_nr + platform_order_id + total_order_value + currency;
        const signature = crypto.createHmac('sha256', apiSecret).update(hashString).digest('base64');
        
        args['signature'] = signature;
        
        // Custom veri göndererek webhook kısmında kimin ödediğini anlayacağız
        args['custom_data'] = userId; 
        
        let htmlForm = `<!doctype html>
        <html lang="tr">
        <head>
          <meta charset="utf-8">
          <title>Ödeme Yönlendirmesi...</title>
          <style>body { background: #0f172a; color: white; display: flex; align-items: center; justify-content: center; height: 100vh; font-family: sans-serif; }</style>
        </head>
        <body>
          <div style="text-align: center;">
            <div style="margin-bottom: 20px; font-size: 24px;">Shopier güvenli ödeme sistemine yönlendiriliyorsunuz...</div>
            <div style="margin-bottom: 20px; color: #94a3b8;">Lütfen bekleyin.</div>
          </div>
          <form id="shopier_form" method="post" action="${baseShopierUrl}">`;
          
        for (const key in args) {
            htmlForm += `<input type="hidden" name="${key}" value="${args[key]}">\n`;
        }
        
        htmlForm += `</form>
          <script>
            document.getElementById("shopier_form").submit();
          </script>
        </body>
        </html>`;

        return new NextResponse(htmlForm, {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
        });

    } catch (e: any) {
        console.error(e);
        return NextResponse.json({ error: e.message }, { status: 500 });
    }
}
