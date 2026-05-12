'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { auth, db } from '@/lib/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, getDoc, updateDoc, arrayUnion, arrayRemove } from 'firebase/firestore';

interface AuthContextType {
    user: User | null;
    isPremium: boolean;
    isAdmin: boolean;
    favorites: string[];
    toggleFavorite: (code: string) => Promise<void>;
    loading: boolean;
}

const AuthContext = createContext<AuthContextType>({ user: null, isPremium: false, isAdmin: false, favorites: [], toggleFavorite: async () => { }, loading: true });

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isPremium, setIsPremium] = useState(false);
    const [isAdmin, setIsAdmin] = useState(false);
    const [favorites, setFavorites] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            setUser(currentUser);
            if (currentUser) {
                // Check if user is premium in firestore
                const userDoc = await getDoc(doc(db, "users", currentUser.uid));
                if (userDoc.exists()) {
                    setIsPremium(userDoc.data().isPremium || false);
                    setIsAdmin(userDoc.data().isAdmin || false);
                    setFavorites(userDoc.data().favorites || []);
                } else {
                    setIsPremium(false);
                    setIsAdmin(false);
                    setFavorites([]);
                }
            } else {
                setIsPremium(false);
                setIsAdmin(false);
                setFavorites([]);
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const toggleFavorite = async (code: string) => {
        if (!user) return;

        const isFav = favorites.includes(code);
        const newFavs = isFav ? favorites.filter(f => f !== code) : [...favorites, code];
        setFavorites(newFavs);

        try {
            const userRef = doc(db, "users", user.uid);
            await updateDoc(userRef, {
                favorites: isFav ? arrayRemove(code) : arrayUnion(code)
            });
        } catch (error) {
            console.error("Error updating favorites", error);
            setFavorites(favorites); // revert on error
        }
    };

    return <AuthContext.Provider value={{ user, isPremium, isAdmin, favorites, toggleFavorite, loading }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
