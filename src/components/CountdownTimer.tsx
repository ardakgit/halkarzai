'use client';

import { useState, useEffect } from 'react';

export default function CountdownTimer({ targetDateStr, compact = false }: { targetDateStr?: string; compact?: boolean }) {
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    const [isActive, setIsActive] = useState(true);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        // Mock: 2 gün sonra 17:00'da bitiyor (gerçek tarih parse edilebilir)
        const target = new Date();
        target.setDate(target.getDate() + 2);
        target.setHours(17, 0, 0, 0);

        const tick = () => {
            const now = new Date();
            const diff = target.getTime() - now.getTime();
            if (diff <= 0) {
                setIsActive(false);
                setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
                return;
            }
            setTimeLeft({
                days: Math.floor(diff / 86400000),
                hours: Math.floor((diff % 86400000) / 3600000),
                minutes: Math.floor((diff % 3600000) / 60000),
                seconds: Math.floor((diff % 60000) / 1000),
            });
        };

        tick();
        const id = setInterval(tick, 1000);
        return () => clearInterval(id);
    }, [targetDateStr]);

    if (!mounted) return null;

    if (!isActive) {
        return (
            <div className="inline-flex items-center gap-1.5 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-bold px-3 py-1.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400 inline-block" />
                Talep Toplama Bitti
            </div>
        );
    }

    if (compact) {
        // Kart içi küçük versiyon — sadece kalan süreyi gösterir
        return (
            <div className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-400/90">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                </svg>
                {timeLeft.days > 0 && <span>{timeLeft.days}g </span>}
                <span>{String(timeLeft.hours).padStart(2, '0')}:{String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}</span>
                <span className="text-slate-500 font-normal">kaldı</span>
            </div>
        );
    }

    // Detay sayfası büyük versiyon
    return (
        <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse inline-block" />
                <span className="text-[11px] text-slate-500 font-bold uppercase tracking-widest">Bitiş</span>
            </div>
            <div className="flex items-center gap-1">
                {timeLeft.days > 0 && (
                    <>
                        <TimeUnit value={timeLeft.days} label="gün" highlight />
                        <Colon />
                    </>
                )}
                <TimeUnit value={timeLeft.hours} label="sa" />
                <Colon />
                <TimeUnit value={timeLeft.minutes} label="dk" />
                <Colon />
                <TimeUnit value={timeLeft.seconds} label="sn" pulse />
            </div>
        </div>
    );
}

function Colon() {
    return <span className="text-slate-600 font-black text-sm pb-2 animate-pulse">:</span>;
}

function TimeUnit({ value, label, highlight = false, pulse = false }: { value: number; label: string; highlight?: boolean; pulse?: boolean }) {
    return (
        <div className="flex flex-col items-center min-w-[36px] bg-slate-900/80 border border-slate-700/60 rounded-lg px-2 py-1.5 shadow-sm">
            <span className={`text-sm font-black font-mono tabular-nums leading-none ${highlight ? 'text-sky-400' : pulse ? 'text-amber-400' : 'text-slate-100'}`}>
                {String(value).padStart(2, '0')}
            </span>
            <span className="text-[8px] text-slate-500 font-bold tracking-widest uppercase mt-0.5">{label}</span>
        </div>
    );
}
