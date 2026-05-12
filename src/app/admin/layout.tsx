'use client';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const { user, isAdmin, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && (!user || !isAdmin)) router.push('/');
    }, [user, isAdmin, loading, router]);

    if (loading) {
        return (
            <div className="min-h-screen bg-[#080d14] flex items-center justify-center">
                <div className="flex items-center gap-3 text-slate-400">
                    <div className="w-5 h-5 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
                    Yetki kontrolü...
                </div>
            </div>
        );
    }

    if (!user || !isAdmin) {
        return (
            <div className="min-h-screen bg-[#080d14] flex items-center justify-center flex-col gap-4">
                <div className="text-5xl">🔒</div>
                <div className="text-slate-300 font-bold">Yetkisiz Erişim</div>
                <a href="/" className="text-sm text-violet-400 hover:text-violet-300">Ana Sayfaya Dön →</a>
            </div>
        );
    }

    return <>{children}</>;
}
