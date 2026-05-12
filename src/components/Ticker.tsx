'use client';

import { useState, useEffect } from 'react';
import { ipoData } from '@/data/ipo-data';

interface FinancialData {
    bist: { price: number; change: number } | null;
    usd: { price: number; change: number } | null;
    eur: { price: number; change: number } | null;
    gold: { price: number; change: number } | null;
}

async function fetchRates(): Promise<FinancialData> {
    try {
        const res = await fetch('/api/finance', {
            next: { revalidate: 60 },
            signal: AbortSignal.timeout(6000),
        });

        if (res.ok) {
            const data = await res.json();
            return {
                bist: null,
                usd: data.usd,
                eur: data.eur,
                gold: data.gold,
            };
        }

        return { bist: null, usd: null, eur: null, gold: null };
    } catch {
        return { bist: null, usd: null, eur: null, gold: null };
    }
}

export default function Ticker() {
    const [data, setData] = useState<FinancialData | null>(null);

    useEffect(() => {
        // İlk yüklemede cache'den oku
        const cached = sessionStorage.getItem('ticker_data');
        const cacheTime = sessionStorage.getItem('ticker_time');
        if (cached && cacheTime && Date.now() - parseInt(cacheTime) < 60_000) {
            setData(JSON.parse(cached));
            return;
        }

        fetchRates().then(result => {
            setData(result);
            sessionStorage.setItem('ticker_data', JSON.stringify(result));
            sessionStorage.setItem('ticker_time', Date.now().toString());
        });
    }, []);

    const fmt = (v: number, decimals = 2) => v.toLocaleString('tr-TR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

    const completedWithTavan = ipoData.filter(
        ipo => ipo.status === 'Sonuçlanmış' && typeof ipo.actualTavanCount === 'number'
    );

    return (
        <div className="ticker-wrap">
            <div className="ticker">
                {/* Finansal veriler */}
                {data ? (
                    <>
                        <div className="ticker-item">
                            DOLAR: <span className="up">
                                {data.usd ? fmt(data.usd.price) : '43.50'} TL
                            </span>
                        </div>
                        <div className="ticker-item">
                            EURO: <span className="up">
                                {data.eur ? fmt(data.eur.price) : '47.20'} TL
                            </span>
                        </div>
                        <div className="ticker-item">
                            GRAM ALTIN: <span className="up">
                                {data.gold ? fmt(data.gold.price, 0) : '4.350'} TL
                            </span>
                        </div>
                    </>
                ) : (
                    <>
                        <div className="ticker-item">DOLAR: <span className="up">43.50 TL</span></div>
                        <div className="ticker-item">EURO: <span className="up">47.20 TL</span></div>
                        <div className="ticker-item">GRAM ALTIN: <span className="up">4.350 TL</span></div>
                    </>
                )}

                {/* Sonuçlanmış halka arz gerçek tavan verileri */}
                {completedWithTavan.map(ipo => {
                    const tavanCount = ipo.actualTavanCount!;
                    const changePercent = (Math.pow(1.10, tavanCount) - 1) * 100;
                    return (
                        <div className="ticker-item" key={ipo.code}>
                            {ipo.code}: <span className="up">
                                {tavanCount} Tavan (+%{changePercent.toFixed(1)})
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
