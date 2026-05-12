'use client';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { auth } from '@/lib/firebase';
import { signOut } from 'firebase/auth';
import { useRouter, usePathname } from 'next/navigation';

export default function Header() {
    const { user, isPremium, loading } = useAuth();
    const router = useRouter();
    const pathname = usePathname();

    const handleSignOut = async () => {
        await signOut(auth);
        router.push('/');
    };

    const navLinks = [
        { href: '/', label: 'Halka Arzlar' },
        { href: '/takvim', label: '📅 Takvim' },
        { href: '/performans', label: '🎯 AI Performansı' },
    ];

    return (
        <header className="pt-6 md:pt-12 pb-5 max-w-6xl mx-auto px-4 relative flex flex-col items-center">
            {/* Top Left Profile Section */}
            <div className="md:absolute top-4 left-4 z-50 mb-4 md:mb-0 w-full flex justify-center md:justify-start">
                {!loading && (
                    user ? (
                        <div className="flex items-center gap-3 bg-slate-900 border border-slate-700 rounded-full pl-2 pr-4 py-1.5 shadow-md">
                            <div className="relative">
                                <div className="w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-sm">
                                    {user.email?.[0].toUpperCase() || 'U'}
                                </div>
                                {isPremium && (
                                    <div className="absolute -bottom-1 -right-1 bg-amber-500 w-4 h-4 rounded-full border-2 border-slate-900 flex items-center justify-center" title="Premium Hesap">
                                        <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                                    </div>
                                )}
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xs text-slate-300 font-medium max-w-[100px] truncate" title={user.email || ""}>{user.email?.split('@')[0]}</span>
                                {isPremium ? (
                                    <span className="text-[10px] text-amber-500 font-bold tracking-wide">PRO ÜYE</span>
                                ) : (
                                    <Link href="/premium" className="text-[10px] text-emerald-400 font-bold hover:underline">Yükselt →</Link>
                                )}
                            </div>
                            <button onClick={handleSignOut} title="Çıkış Yap" className="ml-2 text-slate-500 hover:text-rose-400 transition-colors">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
                            </button>
                        </div>
                    ) : (
                        <div className="flex gap-2">
                            <Link href="/login" className="text-sm border border-slate-600 hover:border-violet-500 text-slate-300 hover:text-white px-5 py-2 rounded-full transition-colors flex items-center gap-2">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                                Giriş Yap
                            </Link>
                        </div>
                    )
                )}
            </div>

            <div className="text-center mt-2">
                <h1 className="text-3xl md:text-5xl font-extrabold text-slate-50 mb-2 tracking-tight">
                    Halka Arz <span className="bg-gradient-to-r from-emerald-400 to-sky-400 bg-clip-text text-transparent">AI</span>
                </h1>
                <p className="text-slate-400 text-lg max-w-xl mx-auto px-2">
                    Yapay zeka destekli halka arz analiz ve yatırım platformu.
                </p>
            </div>

            {/* Navigation Tabs — Premium yok, daha temiz */}
            <nav className="flex gap-1 mt-6 bg-slate-900/60 border border-slate-700/50 p-1 rounded-xl backdrop-blur-sm">
                {navLinks.map(link => (
                    <Link
                        key={link.href}
                        href={link.href}
                        className={`px-5 py-2 text-sm font-semibold rounded-lg transition-all ${pathname === link.href
                            ? 'bg-slate-800 text-sky-400 shadow-sm'
                            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                            }`}
                    >
                        {link.label}
                    </Link>
                ))}
            </nav>
        </header>
    );
}
