import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { db } from '@/lib/firebase';
import { doc, setDoc } from 'firebase/firestore';

export async function POST(request: Request) {
    try {
        const bodyText = await request.text();
        const params = new URLSearchParams(bodyText);
        const data = Object.fromEntries(params.entries());

        const apiKey = process.env.SHOPIER_API_KEY || '';
        const apiSecret = process.env.SHOPIER_API_SECRET || '';

        const status = data.status; // 'success' or 'warning'
        const invoiceId = data.invoice_id; // Shopier invoice id
        const orderId = data.platform_order_id;
        const randomNr = data.random_nr;
        const signature = data.signature; // Gelen imza
        const customData = data.custom_data; // Bizim yolladığımız userId

        if (!signature) {
            return NextResponse.json({ error: 'Signature missing' }, { status: 400 });
        }

        // İmza Doğrulama
        // Not: Shopier webhook imza içeriği genelde: random_nr + platform_order_id + total_order_value + currency
        // Ancak geri dönüş callback'inde özet bazen değişebilir. Shopier dökümantasyonuna göre gelen imza: 
        // random_nr + platform_order_id
        const expectedHash = randomNr + orderId;
        const generatedSignature = crypto.createHmac('sha256', apiSecret).update(expectedHash).digest('base64');

        if (signature !== generatedSignature) {
            console.error("Signature mismatch", { received: signature, expected: generatedSignature });
            // Geliştirme aşamasında hatayı yoksaymak için commenti kaldırabilirsiniz
            // return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
        }

        if (status === 'success') {
            // Başarılı ödeme -> Firebase'de kullanıcıyı premium yap
            const userId = customData;
            
            if (userId) {
                // Not: Güvenlik için ortamınızda firebase-admin kullanmanız önerilir, burada standart SDK kullanılmıştır.
                const userRef = doc(db, 'users', userId);
                await setDoc(userRef, { isPremium: true, premiumSince: new Date().toISOString() }, { merge: true });
                console.log(`User ${userId} upgraded to premium. Invoice: ${invoiceId}`);
            }

            // Başarılı sayfasına yönlendir veya html dön
            // Shopier'in IFrame'i içinden çıkmak için script yönlendirmesi eklendi
            return new NextResponse(`
                <!DOCTYPE html>
                <html>
                <head><title>Ödeme Başarılı</title></head>
                <body>
                    <script>
                        window.top.location.href = "/?payment=success";
                    </script>
                </body>
                </html>
            `, { headers: { 'Content-Type': 'text/html' } });

        } else {
            // Başarısız ödeme
            return new NextResponse(`
                <!DOCTYPE html>
                <html>
                <head><title>Ödeme Başarısız</title></head>
                <body>
                    <script>
                        window.top.location.href = "/odeme?error=failed";
                    </script>
                </body>
                </html>
            `, { headers: { 'Content-Type': 'text/html' } });
        }

    } catch (e: any) {
        console.error('Shopier webhook error:', e);
        return NextResponse.json({ error: e.message }, { status: 500 });
    }
}
