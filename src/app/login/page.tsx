'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { auth } from '@/lib/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';

export default function LoginPage() {
    const router = useRouter();
    const { user, loading } = useAuth();
    const [tab, setTab] = useState<'login' | 'register'>('login');
    const [showLoginPass, setShowLoginPass] = useState(false);
    const [showRegPass, setShowRegPass] = useState(false);

    useEffect(() => {
        if (!loading && user) {
            router.push('/');
        }
    }, [user, loading, router]);

    // Auth States
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [error, setError] = useState('');
    const [kvkk, setKvkk] = useState(false);

    const mapFirebaseError = (err: any) => {
        const msg = err?.message || String(err);
        if (msg.includes('auth/invalid-credential')) return 'E-posta veya şifre hatalı.';
        if (msg.includes('auth/email-already-in-use')) return 'Bu e-posta adresi zaten kullanılıyor.';
        if (msg.includes('auth/weak-password')) return 'Şifre çok zayıf (En az 6 karakter olmalı).';
        if (msg.includes('auth/invalid-email')) return 'Geçersiz bir e-posta adresi formattı.';
        if (msg.includes('auth/too-many-requests')) return 'Çok fazla deneme yaptınız, lütfen biraz bekleyin.';
        return 'Bir hata oluştu: ' + (err.code || 'Bilinmeyen hata');
    };

    const handleLoginSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        try {
            await signInWithEmailAndPassword(auth, email, password);
            router.push('/odeme');
        } catch (err: any) {
            setError(mapFirebaseError(err));
        }
    };

    const handleRegisterSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (!kvkk) {
            setError('Devam edebilmek için Kullanıcı Sözleşmesi ve KVKK metnini onaylamalısınız.');
            return;
        }
        try {
            // Ideally we'd save 'name' to user profile or firestore, but skipping for brevity
            await createUserWithEmailAndPassword(auth, email, password);
            alert('Kayıt başarılı! Lütfen giriş yapın.');
            setTab('login');
        } catch (err: any) {
            setError(mapFirebaseError(err));
        }
    };

    const handleGoogleLogin = async () => {
        setError('');
        try {
            const provider = new GoogleAuthProvider();
            await signInWithPopup(auth, provider);
            router.push('/odeme'); // Automatically redirect to payment after google auth
        } catch (err: any) {
            setError(mapFirebaseError(err));
        }
    };

    return (
        <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            minHeight: '100vh', padding: '20px', backgroundColor: '#0f172a',
            backgroundImage: 'radial-gradient(circle at 50% 0%, rgba(139, 92, 246, 0.1) 0%, transparent 50%), radial-gradient(circle at 100% 100%, rgba(15, 23, 42, 1) 0%, transparent 50%)',
            color: '#e2e8f0'
        }}>
            <style dangerouslySetInnerHTML={{
                __html: `
                .auth-card { background: rgba(30, 41, 59, 0.6); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 24px; padding: 40px; width: 100%; max-width: 440px; backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5); animation: fadeIn 0.5s ease-out; }
                .auth-header { text-align: center; margin-bottom: 30px; }
                .auth-logo { font-size: 2rem; margin-bottom: 10px; display: inline-block; }
                .auth-title { font-size: 1.8rem; font-weight: 800; color: var(--text-primary); margin-bottom: 8px; }
                .auth-subtitle { font-size: 0.95rem; color: var(--text-secondary); }
                .auth-tabs { display: flex; margin-bottom: 30px; background: rgba(15, 23, 42, 0.5); padding: 4px; border-radius: 12px; border: 1px solid rgba(255, 255, 255, 0.05); }
                .auth-tab { flex: 1; padding: 10px; text-align: center; background: transparent; border: none; color: var(--text-secondary); font-weight: 600; cursor: pointer; border-radius: 8px; transition: all 0.2s; }
                .auth-tab.active { background: rgba(255, 255, 255, 0.1); color: white; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); }
                .input-group { margin-bottom: 20px; position: relative; }
                .input-label { display: block; margin-bottom: 8px; font-size: 0.9rem; font-weight: 500; color: var(--text-secondary); }
                .input-field { width: 100%; background: rgba(15, 23, 42, 0.6); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 12px; padding: 14px 16px; color: white; font-size: 1rem; transition: all 0.2s; font-family: 'Inter', sans-serif; }
                .input-field:focus { outline: none; border-color: #8b5cf6; box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.2); background: rgba(15, 23, 42, 0.8); }
                .input-icon-btn { position: absolute; right: 14px; top: 42px; background: none; border: none; color: var(--text-tertiary); cursor: pointer; padding: 0; display: flex; align-items: center; justify-content: center; transition: color 0.2s; }
                .input-icon-btn:hover { color: var(--text-primary); }
                .forgot-pass { display: block; text-align: right; color: #c4b5fd; font-size: 0.85rem; text-decoration: none; margin-top: -10px; margin-bottom: 24px; font-weight: 500; }
                .forgot-pass:hover { color: #a78bfa; text-decoration: underline; }
                .submit-btn { width: 100%; background: var(--accent-gradient); color: white; border: none; padding: 16px; border-radius: 12px; font-size: 1.05rem; font-weight: 700; cursor: pointer; transition: transform 0.2s, box-shadow 0.2s; margin-top: 10px; }
                .submit-btn:hover { transform: translateY(-2px); box-shadow: 0 10px 25px -5px rgba(139, 92, 246, 0.4); }
                .form-section { display: none; animation: fadeIn 0.3s ease; }
                .form-section.active { display: block; }
                @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
            `}} />

            <div className="auth-card">
                <div className="auth-header">
                    <div className="auth-logo">🤖</div>
                    <div className="auth-title">Halka Arz AI</div>
                    <div className="auth-subtitle">Premium erişim için devam et</div>
                </div>

                <div className="auth-tabs">
                    <button className={tab === 'login' ? 'auth-tab active' : 'auth-tab'} onClick={() => { setTab('login'); setError(''); }}>Giriş Yap</button>
                    <button className={tab === 'register' ? 'auth-tab active' : 'auth-tab'} onClick={() => { setTab('register'); setError(''); }}>Kayıt Ol</button>
                </div>

                {error && <div className="mb-4 text-red-400 bg-red-400/10 p-3 rounded-xl text-sm border border-red-500/20">{error}</div>}

                {/* Login Form */}
                <form id="login-form" className={`form-section ${tab === 'login' ? 'active' : ''}`} onSubmit={handleLoginSubmit}>
                    <div className="input-group">
                        <label className="input-label">E-Posta Adresi</label>
                        <input type="email" className="input-field" placeholder="ornek@email.com" required value={email} onChange={e => setEmail(e.target.value)} />
                    </div>

                    <div className="input-group">
                        <label className="input-label">Şifre</label>
                        <input type={showLoginPass ? "text" : "password"} className="input-field" placeholder="••••••••" required value={password} onChange={e => setPassword(e.target.value)} />
                        <button type="button" className="input-icon-btn" onClick={() => setShowLoginPass(!showLoginPass)} style={{ color: showLoginPass ? '#c4b5fd' : '' }}>
                            {showLoginPass ? (
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                                    <line x1="1" y1="1" x2="23" y2="23"></line>
                                </svg>
                            ) : (
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                                    <circle cx="12" cy="12" r="3"></circle>
                                </svg>
                            )}
                        </button>
                    </div>

                    <a href="#" className="forgot-pass">Şifreni mi unuttun?</a>

                    <button type="submit" className="submit-btn" style={{ marginBottom: '14px' }}>Giriş Yap</button>

                    <div className="text-center text-slate-500 text-sm mb-4">veya</div>

                    <button type="button" onClick={handleGoogleLogin} className="w-full bg-white text-slate-800 font-bold py-3 rounded-xl border border-slate-300 hover:bg-slate-50 transition-colors flex items-center justify-center gap-3">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                        </svg>
                        Google ile Giriş Yap
                    </button>
                </form>

                {/* Register Form */}
                <form id="register-form" className={`form-section ${tab === 'register' ? 'active' : ''}`} onSubmit={handleRegisterSubmit}>
                    <div className="input-group">
                        <label className="input-label">Ad Soyad</label>
                        <input type="text" className="input-field" placeholder="Adınız Soyadınız" required value={name} onChange={e => setName(e.target.value)} />
                    </div>

                    <div className="input-group">
                        <label className="input-label">E-Posta Adresi</label>
                        <input type="email" className="input-field" placeholder="ornek@email.com" required value={email} onChange={e => setEmail(e.target.value)} />
                    </div>

                    <div className="input-group">
                        <label className="input-label">Şifre</label>
                        <input type={showRegPass ? "text" : "password"} className="input-field" placeholder="••••••••" minLength={6} required value={password} onChange={e => setPassword(e.target.value)} />
                        <button type="button" className="input-icon-btn" onClick={() => setShowRegPass(!showRegPass)} style={{ color: showRegPass ? '#c4b5fd' : '' }}>
                            {showRegPass ? (
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                                    <line x1="1" y1="1" x2="23" y2="23"></line>
                                </svg>
                            ) : (
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                                    <circle cx="12" cy="12" r="3"></circle>
                                </svg>
                            )}
                        </button>
                    </div>

                    <div className="flex items-start gap-3 mt-4 mb-2 cursor-pointer pt-2">
                        <div className="flex items-center h-5">
                            <input
                                id="kvkk"
                                type="checkbox"
                                checked={kvkk}
                                onChange={(e) => setKvkk(e.target.checked)}
                                className="w-5 h-5 rounded border-slate-700 bg-slate-800 text-violet-500 focus:ring-violet-500 focus:ring-offset-slate-900 cursor-pointer"
                            />
                        </div>
                        <label htmlFor="kvkk" className="text-xs text-slate-400 cursor-pointer user-select-none">
                            <span className="text-violet-400 hover:text-violet-300 transition-colors">Kullanıcı Sözleşmesini</span> ve <span className="text-violet-400 hover:text-violet-300 transition-colors">KVKK Aydınlatma Metnini</span> okudum ve kabul ediyorum.
                        </label>
                    </div>

                    <button type="submit" className="submit-btn" style={{ marginTop: '24px' }}>Hesap Oluştur</button>
                </form>

            </div>
        </div>
    );
}
