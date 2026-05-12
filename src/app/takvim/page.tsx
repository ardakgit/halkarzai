'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { db } from '@/lib/firebase';
import { collection, getDocs } from 'firebase/firestore';
import { IPO } from '@/data/ipo-data';

export default function TakvimPage() {
    const [ipos, setIpos] = useState<IPO[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchIpos = async () => {
            try {
                const cachedIpos = sessionStorage.getItem('ipos_cache');
                if (cachedIpos) {
                    setIpos(JSON.parse(cachedIpos));
                    setLoading(false);
                    return;
                }
                const querySnapshot = await getDocs(collection(db, 'ipos'));
                const data: IPO[] = [];
                querySnapshot.forEach((doc) => {
                    data.push({ ...(doc.data() as IPO) });
                });
                setIpos(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchIpos();
    }, []);

    // En yüksek puanlı aktif veya yaklaşan IPO = yıldız halka arz
    const starIpo = ipos
        .filter(i => i.status === 'Aktif' || i.status === 'Yaklaşan')
        .sort((a, b) => {
            const sa = a.score > 10 ? a.score / 10 : a.score;
            const sb = b.score > 10 ? b.score / 10 : b.score;
            return sb - sa;
        })[0];

    const activeIpos = ipos.filter(i => i.status === 'Aktif');
    const upcomingIpos = ipos.filter(i => i.status === 'Yaklaşan');
    const completedIpos = ipos.filter(i => i.status === 'Sonuçlanmış');

    return (
        <div className="container-main" style={{ maxWidth: '1100px' }}>
            <Link href="/" className="back-button">← Ana Sayfaya Dön</Link>

            <h1 className="text-3xl font-extrabold text-slate-50 mb-2 mt-4">
                Halka Arz <span className="bg-gradient-to-r from-emerald-400 to-sky-400 bg-clip-text text-transparent">Takvimi</span>
            </h1>
            <p className="text-slate-400 mb-8 text-sm">Güncel halka arz takvimi — yaklaşan, aktif ve sonuçlanmış halka arzları takip edin.</p>

            {/* Yıldız Halka Arz Banner */}
            {!loading && starIpo && (
                <div className="mb-8 rounded-2xl overflow-hidden border border-amber-500/30 bg-gradient-to-r from-slate-900 via-amber-950/20 to-slate-900 p-5 flex flex-col md:flex-row items-center gap-4">
                    <div className="flex items-center gap-3 flex-shrink-0">
                        <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-400/20 flex items-center justify-center">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="#fbbf24" stroke="#fbbf24" strokeWidth="0.5">
                                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                            </svg>
                        </div>
                        <div>
                            <div className="text-xs font-bold text-amber-400 uppercase tracking-widest mb-0.5">⭐ Haftanın Yıldız Halka Arzı</div>
                            <div className="text-slate-100 font-bold text-lg leading-tight">{starIpo.name}</div>
                        </div>
                    </div>
                    <div className="flex-1 flex flex-wrap gap-3 justify-start md:justify-end items-center">
                        <div className="text-center px-4 py-2 rounded-lg bg-amber-500/10 border border-amber-400/20">
                            <div className="text-xs text-amber-300/60 font-medium">AI Puanı</div>
                            <div className="text-amber-400 font-black text-xl">
                                {(starIpo.score > 10 ? starIpo.score / 10 : starIpo.score).toFixed(1)}<span className="text-sm font-normal opacity-60">/10</span>
                            </div>
                        </div>
                        <div className="text-center px-4 py-2 rounded-lg bg-slate-800 border border-slate-700">
                            <div className="text-xs text-slate-500 font-medium">Talep Toplama</div>
                            <div className="text-slate-200 font-bold text-sm">{starIpo.offerDate}</div>
                        </div>
                        <div className="text-center px-4 py-2 rounded-lg bg-slate-800 border border-slate-700">
                            <div className="text-xs text-slate-500 font-medium">Fiyat</div>
                            <div className="text-slate-200 font-bold text-sm">{starIpo.price}</div>
                        </div>
                        <Link href={`/detay/${starIpo.code}`} className="ml-2 inline-flex items-center gap-2 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-400/40 text-amber-300 hover:text-amber-200 font-bold px-4 py-2 rounded-xl transition-all text-sm">
                            Detaya Git →
                        </Link>
                    </div>
                </div>
            )}

            {/* IPO Lists */}
            {loading ? (
                <div className="text-center text-slate-400 py-10">Yükleniyor...</div>
            ) : (
                <div className="space-y-8">
                    {/* Aktif */}
                    {activeIpos.length > 0 && (
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                                <h3 className="text-lg font-bold text-emerald-400">Şu An Aktif — Talep Toplanıyor</h3>
                                <span className="text-xs text-slate-500 bg-slate-800 px-2 py-0.5 rounded-full">{activeIpos.length} şirket</span>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {activeIpos.map(ipo => <CalendarIPOCard key={ipo.code} ipo={ipo} isStarIpo={starIpo?.code === ipo.code} />)}
                            </div>
                        </div>
                    )}

                    {/* Yaklaşan */}
                    {upcomingIpos.length > 0 && (
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                                <h3 className="text-lg font-bold text-yellow-400">Yaklaşan Halka Arzlar</h3>
                                <span className="text-xs text-slate-500 bg-slate-800 px-2 py-0.5 rounded-full">{upcomingIpos.length} şirket</span>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {upcomingIpos.map(ipo => <CalendarIPOCard key={ipo.code} ipo={ipo} isStarIpo={starIpo?.code === ipo.code} />)}
                            </div>
                        </div>
                    )}

                    {/* Sonuçlanmış */}
                    {completedIpos.length > 0 && (
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-2.5 h-2.5 rounded-full bg-slate-400" />
                                <h3 className="text-lg font-bold text-slate-400">Sonuçlanmış Halka Arzlar</h3>
                                <span className="text-xs text-slate-500 bg-slate-800 px-2 py-0.5 rounded-full">{completedIpos.length} şirket</span>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {completedIpos.map(ipo => <CalendarIPOCard key={ipo.code} ipo={ipo} isStarIpo={false} />)}
                            </div>
                        </div>
                    )}

                    {ipos.length === 0 && (
                        <div className="text-center text-slate-500 py-16">
                            <div className="text-5xl mb-4">📅</div>
                            <div className="font-semibold">Henüz halka arz verisi yok.</div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

function CalendarIPOCard({ ipo, isStarIpo }: { ipo: IPO; isStarIpo: boolean }) {
    let statusColor = '#94a3b8';
    if (ipo.status === 'Aktif') statusColor = '#4ade80';
    if (ipo.status === 'Yaklaşan') statusColor = '#facc15';

    const normalizedScore = ipo.score > 10 ? ipo.score / 10 : ipo.score;

    let scoreColor = 'var(--score-high)';
    if (normalizedScore < 7.5) scoreColor = 'var(--score-med)';
    if (normalizedScore < 5) scoreColor = 'var(--score-low)';

    return (
        <Link
            href={`/detay/${ipo.code}`}
            className="block rounded-xl p-4 transition-all hover:bg-slate-900/80 group"
            style={{
                background: isStarIpo
                    ? 'linear-gradient(135deg, rgba(30,27,75,0.6) 0%, rgba(15,23,42,0.9) 100%)'
                    : 'rgba(15,23,42,0.5)',
                border: isStarIpo ? '1px solid rgba(251, 191, 36, 0.35)' : '1px solid rgba(51,65,85,0.8)',
            }}
        >
            <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-white flex items-center justify-center flex-shrink-0 p-1">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={`/Logolar/${ipo.logoFile}`}
                        alt={ipo.code}
                        className="w-full h-full object-contain"
                        onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            e.currentTarget.parentElement!.innerHTML = `<span style="font-size:0.65rem;font-weight:800;color:#64748b">${ipo.code.substring(0, 2)}</span>`;
                        }}
                    />
                </div>
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold text-slate-400">#{ipo.code}</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ color: statusColor, background: `${statusColor}18`, border: `1px solid ${statusColor}40` }}>
                            {ipo.status}
                        </span>
                        {isStarIpo && (
                            <span className="text-[10px] font-bold text-amber-400 flex items-center gap-0.5">
                                ⭐ Yıldız
                            </span>
                        )}
                    </div>
                    <div className="text-sm font-semibold text-slate-200 truncate group-hover:text-white transition-colors">{ipo.name}</div>
                </div>
                <div className="text-right flex-shrink-0">
                    <div className="text-xs font-black" style={{ color: scoreColor }}>{normalizedScore.toFixed(1)}<span className="text-slate-600">/10</span></div>
                    {ipo.status !== 'Sonuçlanmış' && (
                        <div className="text-[10px] text-slate-500 mt-0.5">{ipo.offerDate}</div>
                    )}
                    {ipo.status === 'Sonuçlanmış' && ipo.actualTavanCount !== undefined && (
                        <div className="text-[10px] text-emerald-500 mt-0.5 font-bold">{ipo.actualTavanCount}T ✓</div>
                    )}
                </div>
            </div>
        </Link>
    );
}
