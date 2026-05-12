'use client';
import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

function OdemeForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { user, loading: authLoading } = useAuth();
    const [loading, setLoading] = useState(false);
    const [plan, setPlan] = useState<'monthly' | 'yearly'>('monthly');

    const [formData, setFormData] = useState({
        name: '',
        surname: '',
        phone: '',
        address: '',
    });

    useEffect(() => {
        const p = searchParams.get('plan');
        if (p === 'yearly') setPlan('yearly');
    }, [searchParams]);

    const handlePayClick = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) {
            alert('Ödeme yapabilmek için lütfen giriş yapın veya kayıt olun.');
            router.push('/login');
            return;
        }

        setLoading(true);
        try {
            // API'ye ödeme başlatma isteği at
            const reqBody = { ...formData, plan, email: user.email, userId: user.uid };
            const res = await fetch('/api/payment/shopier', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(reqBody)
            });

            if (!res.ok) {
                const errorData = await res.json();
                alert('Ödeme başlatılamadı: ' + errorData.error);
                setLoading(false);
                return;
            }

            // HTML Form döndürülecek
            const html = await res.text();
            
            // HTML formunu yeni pencerede veya aynı ekranda açmak için dokumente inject edelim
            const newWindow = window.document.open();
            newWindow.write(html);
            newWindow.close();

        } catch (error) {
            console.error(error);
            alert('Ödeme sistemine bağlanırken hata oluştu.');
            setLoading(false);
        }
    };

    const isYearly = plan === 'yearly';
    const price = isYearly ? 799 : 99;

    if (authLoading) return <div style={{ minHeight: '100vh', padding: '40px', color: 'white' }}>Yükleniyor...</div>;

    return (
        <div style={{
            backgroundColor: '#0f172a',
            backgroundImage: 'radial-gradient(circle at 50% 0%, rgba(139, 92, 246, 0.1) 0%, transparent 50%), radial-gradient(circle at 100% 100%, rgba(15, 23, 42, 1) 0%, transparent 50%)',
            minHeight: '100vh',
            padding: '40px 20px',
            color: '#e2e8f0'
        }}>
            <style dangerouslySetInnerHTML={{
                __html: `
                .payment-container { max-width: 1100px; margin: 0 auto; display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 40px; align-items: start; }
                @media (max-width: 900px) { .payment-container { grid-template-columns: 1fr; } .order-summary { order: -1; } }
                .section-title { font-size: 1.5rem; color: #f1f5f9; font-weight: 700; margin-bottom: 24px; display: flex; align-items: center; gap: 12px; }
                .payment-card { background: rgba(30, 41, 59, 0.4); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 24px; padding: 30px; backdrop-filter: blur(16px); box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2); }
                .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
                .full-width { grid-column: 1 / -1; }
                .input-group { position: relative; }
                .input-label { display: block; margin-bottom: 8px; font-size: 0.9rem; font-weight: 600; color: #94a3b8; margin-left: 4px; }
                .input-field { width: 100%; background: rgba(15, 23, 42, 0.6); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 14px; padding: 16px; color: white; font-size: 1rem; transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1); font-family: 'Inter', sans-serif; font-weight: 500; }
                .input-field:focus { outline: none; border-color: #8b5cf6; background: rgba(15, 23, 42, 0.9); box-shadow: 0 0 0 4px rgba(139, 92, 246, 0.15); }
                .summary-card { background: linear-gradient(145deg, rgba(30, 41, 59, 0.7) 0%, rgba(15, 23, 42, 0.9) 100%); border: 1px solid rgba(139, 92, 246, 0.3); border-radius: 24px; padding: 32px; position: sticky; top: 40px; box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.4); }
                .summary-header { border-bottom: 1px solid rgba(255, 255, 255, 0.1); padding-bottom: 24px; margin-bottom: 24px; }
                .summary-row { display: flex; justify-content: space-between; margin-bottom: 16px; color: #94a3b8; font-size: 1rem; }
                .summary-total { border-top: 1px solid rgba(255, 255, 255, 0.1); padding-top: 24px; margin-top: 24px; display: flex; justify-content: space-between; align-items: center; }
                .pay-btn { width: 100%; background: linear-gradient(135deg, #7c3aed, #6d28d9); color: white; border: none; padding: 20px; border-radius: 16px; font-size: 1.1rem; font-weight: 700; cursor: pointer; margin-top: 30px; transition: transform 0.2s; }
                .pay-btn:hover { transform: translateY(-3px); }
                .trust-section { margin-top: 24px; text-align: center; }
            `}} />

            <div className="payment-container">
                <form className="payment-form" onSubmit={handlePayClick}>
                    <h2 className="section-title">
                        <span style={{ background: 'rgba(139, 92, 246, 0.2)', padding: '10px', borderRadius: '12px', color: '#a78bfa' }}>📝</span>
                        Fatura Bilgileri
                    </h2>

                    <div className="payment-card">
                        <div className="form-grid">
                            <div className="input-group">
                                <label className="input-label">Adınız</label>
                                <input type="text" className="input-field" required 
                                    value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Soyadınız</label>
                                <input type="text" className="input-field" required 
                                    value={formData.surname} onChange={e => setFormData({ ...formData, surname: e.target.value })} />
                            </div>
                            <div className="input-group full-width">
                                <label className="input-label">E-Posta Adresi</label>
                                <input type="email" className="input-field" value={user?.email || "Giriş yapınız"} readOnly
                                    style={{ opacity: 0.7, cursor: 'not-allowed', borderStyle: 'dashed' }} />
                            </div>
                            <div className="input-group full-width">
                                <label className="input-label">Telefon Numarası</label>
                                <input type="tel" className="input-field" placeholder="05XX XXX XX XX" required 
                                    value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} />
                            </div>
                            <div className="input-group full-width">
                                <label className="input-label">Açık Adres</label>
                                <textarea className="input-field" placeholder="Mahalle, Sokak, No vs." rows={3} required 
                                    value={formData.address} onChange={e => setFormData({ ...formData, address: e.target.value })} />
                            </div>
                        </div>
                    </div>
                    
                    <button type="submit" className="pay-btn" disabled={loading} style={{ display: 'none' }} id="hidden-submit"></button>
                </form>

                {/* Right: Order Summary */}
                <div className="order-summary">
                    <h2 className="section-title">✨ Özet</h2>
                    <div className="summary-card">
                        <div className="summary-header">
                            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: isYearly ? '#fbbf24' : '#c4b5fd' }}>
                                {isYearly ? 'Yıllık Avantaj ★' : 'HalkarzAI Pro'}
                            </div>
                            <div style={{ color: '#94a3b8', fontSize: '0.95rem', marginTop: '4px' }}>
                                {isYearly ? 'Yıllık Tekrarlayan Ödeme (3 Ay Bedava!)' : 'Aylık Tekrarlayan Ödeme'}
                            </div>
                        </div>

                        <div className="summary-row">
                            <span>Hizmet Bedeli</span>
                            <span>{price} TL</span>
                        </div>
                        <div className="summary-row">
                            <span>KDV</span>
                            <span style={{ color: '#4ade80' }}>Dahil</span>
                        </div>

                        <div className="summary-total">
                            <span style={{ fontSize: '1.2rem', fontWeight: 700, color: '#f1f5f9' }}>Toplam Tutar</span>
                            <span style={{ fontSize: '2rem', fontWeight: 800, color: '#4ade80' }}>₺{price}</span>
                        </div>

                        <button className="pay-btn" style={{ background: isYearly ? 'linear-gradient(135deg, #f59e0b, #d97706)' : undefined }}
                                onClick={() => document.getElementById('hidden-submit')?.click()} disabled={loading}>
                            {loading ? "Shopier'e Yönlendiriliyor..." : "Shopier ile Güvenli Öde"}
                        </button>

                        <div className="trust-section">
                            <p style={{ fontSize: '0.8rem', color: '#64748b' }}>Ödeme işlemi saniyeler içinde SSL korumalı Shopier altyapısı üzerinden gerçekleştirilir.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function OdemePage() {
    return (
        <Suspense fallback={<div style={{ minHeight: '100vh', background: '#0f172a', padding: '40px', color: 'white' }}>Yükleniyor...</div>}>
            <OdemeForm />
        </Suspense>
    );
}
