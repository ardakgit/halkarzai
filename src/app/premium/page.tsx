'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export default function PremiumPage() {
    const { user, isPremium } = useAuth();

    const PlanBtn = ({ plan, style }: { plan: 'monthly' | 'yearly'; style: 'primary' | 'gold' }) => {
        const href = user ? `/odeme?plan=${plan}` : `/login?redirect=/odeme?plan=${plan}`;
        const label = user
            ? (plan === 'yearly' ? '🚀 Yıllık Planı Satın Al' : '🎯 Aylık Planı Satın Al')
            : (plan === 'yearly' ? '🚀 Giriş Yap & Yıllık Başla' : 'Giriş Yap & Başla');

        if (isPremium) {
            return <button disabled style={{ width: '100%', background: 'rgba(74,222,128,0.15)', color: '#4ade80', border: '1px solid rgba(74,222,128,0.3)', padding: '15px', borderRadius: '12px', fontWeight: 700, cursor: 'default', fontSize: '1rem' }}>Zaten Premium&apos;sunuz ✨</button>;
        }

        return (
            <Link
                href={href}
                style={{
                    display: 'block',
                    textDecoration: 'none',
                    width: '100%',
                    textAlign: 'center',
                    padding: style === 'gold' ? '17px' : '15px',
                    borderRadius: '12px',
                    fontWeight: 700,
                    fontSize: style === 'gold' ? '1.05rem' : '1rem',
                    color: 'white',
                    background: style === 'gold'
                        ? 'linear-gradient(135deg, #f59e0b, #d97706)'
                        : 'linear-gradient(135deg, #7c3aed, #6d28d9)',
                    boxShadow: style === 'gold'
                        ? '0 10px 24px rgba(245,158,11,0.35)'
                        : '0 10px 24px rgba(124,58,237,0.35)',
                    transition: 'all 0.2s',
                }}
            >
                {label}
            </Link>
        );
    };

    return (
        <>
            <style dangerouslySetInnerHTML={{
                __html: `
                body { background: #0b0f1a; }
                .prem-wrap { max-width: 1080px; margin: 0 auto; padding: 80px 20px 60px; }
                .prem-hero { text-align: center; margin-bottom: 56px; }
                .prem-hero h1 { font-size: clamp(2rem, 5vw, 3rem); font-weight: 800; margin-bottom: 14px; background: linear-gradient(135deg, #a78bfa, #818cf8, #c4b5fd); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
                .prem-hero p { font-size: 1.1rem; color: #94a3b8; max-width: 560px; margin: 0 auto 32px; line-height: 1.7; }
                .ftags { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; }
                .ftag { background: rgba(30,41,59,0.7); border: 1px solid rgba(255,255,255,0.07); color: #94a3b8; font-size: 0.78rem; font-weight: 600; padding: 5px 13px; border-radius: 99px; }

                /* 3-kolon grid: Ücretsiz | Aylık (merkez, büyük) | Yıllık */
                .plans-grid { display: grid; grid-template-columns: 1fr 1.08fr 1fr; gap: 20px; align-items: start; }
                @media (max-width: 768px) { .plans-grid { grid-template-columns: 1fr; } }

                .plan-card { background: rgba(15,23,42,0.8); border: 1px solid rgba(255,255,255,0.07); border-radius: 20px; padding: 32px 28px; display: flex; flex-direction: column; position: relative; overflow: hidden; }
                .plan-card.center { background: linear-gradient(160deg, rgba(20,14,50,0.98) 0%, rgba(15,23,42,0.95) 100%); border: 1.5px solid #8b5cf6; box-shadow: 0 20px 48px -12px rgba(139,92,246,0.3); }
                .plan-card.right-side { background: linear-gradient(160deg, rgba(20,16,42,0.96) 0%, rgba(15,23,42,0.95) 100%); border: 1.5px solid rgba(245,158,11,0.5); box-shadow: 0 12px 32px -8px rgba(245,158,11,0.2); }

                .badge-band { position: absolute; top: 18px; right: -26px; font-size: 0.7rem; font-weight: 700; color: white; padding: 4px 36px; transform: rotate(45deg); }
                .badge-band.purple { background: linear-gradient(135deg,#7c3aed,#6d28d9); }
                .badge-band.gold { background: linear-gradient(135deg,#f59e0b,#d97706); }

                .plan-name { font-size: 1.15rem; font-weight: 700; color: #e2e8f0; margin-bottom: 6px; }
                .plan-price-big { font-size: 2.4rem; font-weight: 800; color: #f1f5f9; display: flex; align-items: baseline; gap: 4px; margin-bottom: 4px; }
                .plan-price-big span { font-size: 0.95rem; color: #64748b; font-weight: 500; }
                .plan-price-sub { font-size: 0.78rem; color: #64748b; margin-bottom: 20px; }
                .plan-price-sub.savings { color: #fbbf24; font-weight: 600; }

                .plan-divider { border: none; border-top: 1px solid rgba(255,255,255,0.06); margin: 18px 0; }
                .plan-features { flex: 1; margin-bottom: 24px; }
                .plan-features li { display: flex; align-items: flex-start; gap: 8px; font-size: 0.88rem; color: #94a3b8; margin-bottom: 10px; list-style: none; }
                .plan-features li .ck { color: #22c55e; font-weight: 800; flex-shrink: 0; }
                .plan-features li .xk { color: #475569; font-weight: 800; flex-shrink: 0; }
                .plan-features li.hi { color: #c4b5fd; font-weight: 600; }
                .plan-features li.go { color: #fcd34d; font-weight: 600; }
                .plan-features li.dim { opacity: 0.45; text-decoration: line-through; }

                .back-nav { position: fixed; top: 48px; left: 20px; z-index: 50; }
                .back-nav a { color: #64748b; text-decoration: none; display: flex; align-items: center; gap: 8px; font-weight: 500; background: rgba(15,23,42,0.8); border: 1px solid rgba(255,255,255,0.07); padding: 8px 14px; border-radius: 10px; backdrop-filter: blur(8px); font-size: 0.85rem; transition: color 0.2s; }
                .back-nav a:hover { color: #e2e8f0; }
                .trust { text-align: center; color: #475569; font-size: 0.82rem; margin-top: 40px; }
            `}} />

            <div className="back-nav">
                <Link href="/">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
                    Anasayfaya Dön
                </Link>
            </div>

            <div className="prem-wrap">
                {/* Hero */}
                <div className="prem-hero">
                    <h1>Halka Arz Avantajını Yakala</h1>
                    <p>Yapay zeka destekli tavan tahminleri ve detaylı izahname analizleri ile diğer yatırımcıların önüne geç.</p>
                    <div className="ftags">
                        <span className="ftag">🤖 AI Tavan Tahmini</span>
                        <span className="ftag">📊 İzahname Analizi</span>
                        <span className="ftag">🎯 10 Kriter Puanlaması</span>
                        <span className="ftag">📈 Geçmiş Başarı Takibi</span>
                        <span className="ftag">💎 Reklamsız</span>
                    </div>
                </div>

                {/* Plans: Ücretsiz | Aylık (center) | Yıllık (right) */}
                <div className="plans-grid">

                    {/* Ücretsiz */}
                    <div className="plan-card">
                        <div className="plan-name">Başlangıç</div>
                        <div className="plan-price-big">Ücretsiz<span>/sonsuza kadar</span></div>
                        <div className="plan-price-sub">Temel bilgilere erişim</div>
                        <hr className="plan-divider" />
                        <ul className="plan-features">
                            <li><span className="ck">✓</span> Temel Halka Arz Bilgileri</li>
                            <li><span className="ck">✓</span> Dağıtım ve Lot Tahmini</li>
                            <li><span className="ck">✓</span> AI Puanı Görüntüleme</li>
                            <li className="dim"><span className="xk">✕</span> AI Tavan Tahmini</li>
                            <li className="dim"><span className="xk">✕</span> Detaylı Şirket Analizi</li>
                            <li className="dim"><span className="xk">✕</span> Tavan Bozma Uyarıları</li>
                        </ul>
                        <button disabled style={{ width: '100%', background: 'rgba(255,255,255,0.05)', color: '#475569', border: '1px solid rgba(255,255,255,0.08)', padding: '14px', borderRadius: '12px', fontWeight: 600, fontSize: '0.95rem' }}>
                            Mevcut Plan
                        </button>
                    </div>

                    {/* Aylık PRO — MERKEZ / EN ÇOK TERCİH EDİLEN */}
                    <div className="plan-card center">
                        <div className="badge-band purple">EN POPÜLER</div>
                        <div className="plan-name" style={{ color: '#c4b5fd' }}>HalkarzAI Pro</div>
                        <div className="plan-price-big" style={{ color: '#e2e8f0' }}>₺99<span>/ay</span></div>
                        <div className="plan-price-sub">İptal edilebilir, taahhüt yok</div>
                        <hr className="plan-divider" />
                        <div style={{ fontSize: '0.75rem', color: '#a78bfa', fontWeight: 600, background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.2)', borderRadius: '8px', padding: '7px 12px', marginBottom: '16px' }}>
                            💡 Ücretsiz plana göre çok daha fazlası — gerçek AI analizi
                        </div>
                        <ul className="plan-features">
                            <li className="hi"><span className="ck">✓</span> 🤖 AI Tavan Serisi Tahmini</li>
                            <li className="hi"><span className="ck">✓</span> 🧠 Detaylı Yapay Zeka Yorumu</li>
                            <li><span className="ck">✓</span> 📊 Kapsamlı İzahname Analizi</li>
                            <li><span className="ck">✓</span> 🎯 Risk ve Avantaj Raporları</li>
                            <li><span className="ck">✓</span> 🔔 Tavan Bozma Uyarıları</li>
                            <li><span className="ck">✓</span> 💎 Reklamsız Deneyim</li>
                        </ul>
                        <PlanBtn plan="monthly" style="primary" />
                    </div>

                    {/* Yıllık — EN AVANTAJLI */}
                    <div className="plan-card right-side">
                        <div className="badge-band gold">EN AVANTAJLI</div>
                        <div className="plan-name" style={{ color: '#fbbf24' }}>Yıllık Avantaj ★</div>
                        <div className="plan-price-big" style={{ color: '#fcd34d' }}>₺799<span>/yıl</span></div>
                        <div className="plan-price-sub savings">Aylık sadece ₺66 — 3 Ay Bedava! 🎉</div>
                        <hr className="plan-divider" />
                        <ul className="plan-features">
                            <li><span className="ck">✓</span> Tüm Aylık Pro Özellikleri</li>
                            <li className="go"><span className="ck">★</span> 3 Ay Bedava (12 ay kullanım, 9 ay ödeme)</li>
                            <li className="go"><span className="ck">★</span> Sabit Fiyat Garantisi</li>
                            <li className="go"><span className="ck">★</span> Öncelikli Destek</li>
                            <li className="go"><span className="ck">★</span> Erken Erişim: Yeni Özellikler</li>
                        </ul>
                        <PlanBtn plan="yearly" style="gold" />
                    </div>

                </div>

                <p className="trust">*Premium üyelik istenildiği zaman iptal edilebilir. Ödemeler güvenli altyapı ile korunmaktadır.</p>
            </div>
        </>
    );
}
