import Link from 'next/link';
import { IPO } from '@/data/ipo-data';
import { notFound } from 'next/navigation';
import PremiumContent from '@/components/PremiumContent';
import LotCalculator from '@/components/LotCalculator';
import FinancialChart from '@/components/FinancialChart';
import FavoriteButton from '@/components/FavoriteButton';
import CountdownTimer from '@/components/CountdownTimer';
import { db } from '@/lib/firebase';
import { collection, getDocs, doc, getDoc } from 'firebase/firestore';

interface DetailPageProps {
    params: Promise<{ code: string }>
}

export async function generateStaticParams() {
    return []; // Fetch on demand.
}

export async function generateMetadata({ params }: DetailPageProps) {
    const { code } = await params;
    
    let ipo: IPO | null = null;
    try {
        const docRef = doc(db, "ipos", code);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            ipo = docSnap.data() as IPO;
        }
    } catch (e) {
        return { title: 'Hisse Detayı | Halka Arz AI' };
    }

    if (!ipo) return { title: 'Bulunamadı | Halka Arz AI' };

    return {
        title: `${ipo.name} (${ipo.code}) Halka Arzı Alınır Mı? Tavan Tahmini`,
        description: `${ipo.name} şirketi #${ipo.code} koduyla halka arz oluyor. Kaç lot düşer, katılım endeksine uygun mu ve yapay zeka tavan tahminini öğrenin.`,
        keywords: `${ipo.code} halka arz, ${ipo.code} kaç lot düşer, ${ipo.name} halka arz, ${ipo.code} katılım endeksi, ${ipo.code} tavan bozma, halka arz yorumları`
    };
}

export default async function DetailPage({ params }: DetailPageProps) {
    const { code } = await params;

    let ipo: IPO | null = null;
    try {
        const docRef = doc(db, "ipos", code);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            ipo = docSnap.data() as IPO;
        }
    } catch (e) {
        console.error("Firestore Error Fetching IPO Details:", e);
    }

    if (!ipo) {
        notFound();
    }

    const imgPath = `/Logolar/${ipo.logoFile}`;

    // Helper styles
    let statusStyle = {};
    if (ipo.status === 'Aktif') statusStyle = { color: '#4ade80', border: '1px solid #4ade80' };
    else if (ipo.status === 'Yaklaşan') statusStyle = { color: '#facc15', border: '1px solid #facc15' };
    else statusStyle = { color: '#cbd5e1', border: '1px solid #cbd5e1' };

    // Normalize score for backward compatibility (old data: 0-100, new data: 0-10)
    const normalizedScore = ipo.score > 10 ? ipo.score / 10 : ipo.score;

    let scoreColor = 'var(--score-high)';
    if (normalizedScore < 7.5) scoreColor = 'var(--score-med)';
    if (normalizedScore < 5) scoreColor = 'var(--score-low)';

    const katilimStyle = ipo.katilimEndeksi === 'Uygun' ? { color: '#4ade80' } : { color: '#f87171' };

    return (
        <div className="detail-page-container">
            <Link href="/" className="back-button">
                ← Geri Dön
            </Link>

            <div className="detail-card">
                {/* Header */}
                <div className="detail-header">
                    <div className="detail-logo">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={imgPath} alt={ipo.code} className="object-contain" />
                    </div>
                    <div className="detail-title">
                        <h1 className="text-3xl font-bold mb-2 text-slate-50">{ipo.name}</h1>
                        <div className="detail-meta flex flex-wrap items-center gap-3">
                            <span className="font-bold text-slate-400 text-xl">#{ipo.code}</span>
                            <span className="detail-badge" style={statusStyle}>{ipo.status}</span>
                            <span className="detail-badge" style={{ border: `1px solid ${scoreColor}`, color: scoreColor }}>
                                AI Puanı: {normalizedScore.toFixed(1)}/10
                            </span>
                        </div>
                        <div className="flex flex-col md:flex-row gap-4 mt-6 md:mt-4 items-start md:items-center justify-between w-full">
                            {ipo.status === 'Aktif' || ipo.status === 'Yaklaşan' ? (
                                <CountdownTimer targetDateStr={ipo.offerDate} />
                            ) : <div></div>}
                            <div className="flex flex-col md:flex-row gap-2 w-full md:w-auto mt-2 md:mt-0">
                                <FavoriteButton ipoCode={ipo.code} />
                                <a
                                    href={`https://calendar.google.com/calendar/r/eventedit?text=${encodeURIComponent(ipo.name + " Halka Arzı")}&details=${encodeURIComponent("Halka Arz AI takibi - " + ipo.code)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs px-4 py-2 rounded-full border border-slate-600 transition-colors w-full md:w-auto"
                                >
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                                    Takvime Ekle
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Info Grid */}
                <div className="section-title text-lg font-bold text-sky-400 mb-6 uppercase tracking-wide">Hap Bilgiler</div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    <InfoCard label="Talep Toplama" value={ipo.offerDate} />
                    <InfoCard label="Halka Arz Fiyatı" value={ipo.price} />
                    <InfoCard label="Dağıtılacak Lot" value={ipo.lotCount} />
                    <InfoCard label="Dağıtım Yöntemi" value={ipo.distribution} />
                    <InfoCard label="Konsorsiyum Lideri" value={ipo.leader} />
                    <InfoCard label="Katılım Endeksi" value={ipo.katilimEndeksi} valueStyle={{ fontWeight: 700, ...katilimStyle }} />
                    <InfoCard label="Pazar" value={ipo.market} />
                    <InfoCard label="İşlem Tarihi" value={ipo.tradeDate} />
                </div>

                {/* Custom Calculator Slider */}
                <LotCalculator priceStr={ipo.price} lotCountStr={ipo.lotCount} />

                {/* Detailed Info */}
                <div className="detail-section">
                    <DetailBlock title="Halka Arz Şekli" items={ipo.ipoShape} />
                    <DetailBlock title="Fonun Kullanım Yeri" items={ipo.fundUse} />
                    <DetailBlock title="Tahsisat Grupları" items={ipo.allocation} />

                    <div className="detail-block col-span-full">
                        <div className="flex items-center gap-3 mb-2 border-b border-white/10 pb-2 text-orange-400">
                            <span className="text-xl">📊</span>
                            <span className="font-bold text-base md:text-lg">Finansal Büyüme Raporu</span>
                        </div>
                        {ipo.financials && <FinancialChart data={ipo.financials} />}
                        <span className="text-xs text-slate-500 mt-2 block">* Grafikte gösterilen veriler Milyon TL bazındadır.</span>
                    </div>

                    <div className="detail-block">
                        <div className="font-bold text-orange-400 mb-4 border-b border-white/10 pb-2">Fiyat İstikrarı</div>
                        <div className="text-slate-400 text-sm">{ipo.priceStability || 'Bilgi yok.'}</div>
                    </div>

                    <DetailBlock title="Satmama Taahhüdü" items={ipo.commitment} />
                </div>

                {/* Company Info */}
                <div className="mt-10 pt-8 border-t border-white/10">
                    <div className="section-title text-lg font-bold text-sky-400 mb-6 uppercase tracking-wide">Şirket Hakkında</div>
                    <div className="text-slate-50 font-bold text-xl mb-4">{ipo.name}</div>
                    <div className="bg-slate-800/40 p-5 rounded-xl border border-white/5 text-slate-300 leading-relaxed mb-6">
                        {ipo.companyInfo.about}
                    </div>

                    {ipo.companyInfo.activities && (
                        <div className="bg-slate-800/40 p-5 rounded-xl border border-white/5 text-slate-300 leading-relaxed mb-6">
                            <div className="font-bold text-slate-400 mb-3 text-sm uppercase">Faaliyet Alanları</div>
                            <ul className="list-disc pl-5 space-y-2">
                                {ipo.companyInfo.activities.map((a, i) => (
                                    <li key={i}>{a}</li>
                                ))}
                            </ul>
                        </div>
                    )}

                    <div className="flex gap-6 text-sm text-slate-500 mt-4">
                        <span>Şehir: {ipo.companyInfo.city}</span>
                        <span>Kuruluş: {ipo.companyInfo.date}</span>
                    </div>
                </div>

                {/* AI Review (Mocked Premium Lock) */}
                {ipo.aiAnalysis && (
                    <div className="mt-10">
                        <div className="flex items-center gap-3 mb-6 p-6 rounded-t-2xl bg-slate-800/30 border-b border-white/5">
                            <svg className="w-8 h-8 text-sky-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"></path>
                                <path d="M12 6v6l4 2"></path>
                            </svg>
                            <h3 className="text-xl font-bold text-slate-50">Yapay Zekanın Yorumu</h3>
                        </div>

                        <PremiumContent aiAnalysis={ipo.aiAnalysis} />
                    </div>
                )}

            </div>
        </div>
    );
}

// Sub-components for cleaner code
function InfoCard({ label, value, valueStyle }: { label: string, value?: string, valueStyle?: React.CSSProperties }) {
    return (
        <div className="bg-slate-900/50 border border-white/5 rounded-xl p-4 flex flex-col gap-1">
            <span className="text-xs text-slate-500 font-medium">{label}</span>
            <span className="text-slate-200 font-semibold text-sm" style={valueStyle}>{value || '-'}</span>
        </div>
    );
}

function DetailBlock({ title, items }: { title: string, items?: string[] }) {
    return (
        <div className="detail-block">
            <div className="font-bold text-orange-400 mb-4 border-b border-white/10 pb-2">{title}</div>
            {items && items.length > 0 ? (
                <ul className="space-y-2 text-sm text-slate-300">
                    {items.map((item, i) => (
                        <li key={i} className="flex gap-2">
                            <span className="text-sky-500/50">•</span>
                            <span>{item}</span>
                        </li>
                    ))}
                </ul>
            ) : (
                <div className="text-slate-500 text-sm">Bilgi yok.</div>
            )}
        </div>
    );
}
