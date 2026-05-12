'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function FavoriteButton({ ipoCode }: { ipoCode: string }) {
    const { user, favorites, toggleFavorite } = useAuth();
    const router = useRouter();

    const isFav = favorites?.includes(ipoCode);

    const handleClick = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (!user) {
            router.push('/login');
            return;
        }
        toggleFavorite(ipoCode);
    };

    return (
        <button
            onClick={handleClick}
            className={`flex items-center gap-2 text-xs px-3 py-1.5 rounded-full border transition-colors ml-auto md:ml-0 z-20 relative ${isFav
                    ? 'bg-amber-500/10 text-amber-500 border-amber-500/50 hover:bg-amber-500/20'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-600'
                }`}
        >
            <svg width="14" height="14" viewBox="0 0 24 24" fill={isFav ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
            {isFav ? 'Takipte' : 'Takibe Al'}
        </button>
    );
}
