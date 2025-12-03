import React, { createContext, useContext, useEffect, useState } from 'react';
import { collection, addDoc, query, where, onSnapshot, updateDoc, doc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useFamily } from './FamilyContext';
import { useAuth } from './AuthContext';
import type { Session, Vote } from '../types';

interface SessionContextType {
    currentSession: Session | null;
    loading: boolean;
    startSession: (candidateDishId: string) => Promise<void>;
    endSession: () => Promise<void>;
    castVote: (vote: Vote) => Promise<void>;
    confirmDish: () => Promise<void>;
}

const SessionContext = createContext<SessionContextType | null>(null);

export const useSession = () => {
    const context = useContext(SessionContext);
    if (!context) throw new Error('useSession must be used within a SessionProvider');
    return context;
};

export const SessionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { family } = useFamily();
    const { currentUser } = useAuth();
    const [currentSession, setCurrentSession] = useState<Session | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!family) {
            setCurrentSession(null);
            setLoading(false);
            return;
        }

        // Listen for active sessions for this family
        const sessionsRef = collection(db, 'sessions');
        const q = query(
            sessionsRef,
            where('familyId', '==', family.id),
            // We fetch more and filter client side to avoid index requirements for now
            // Ideally we would orderBy('createdAt', 'desc')
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            if (!snapshot.empty) {
                // Client-side sort to get the latest session
                const sessions = snapshot.docs.map(d => ({ id: d.id, ...d.data() } as Session));
                sessions.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

                // We are interested in the latest session if it's suggesting, voting, or decided recently
                // For now, just take the latest one
                setCurrentSession(sessions[0]);
            } else {
                setCurrentSession(null);
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, [family]);

    const startSession = async (candidateDishId: string) => {
        if (!family) return;

        // Close any existing sessions first (optional cleanup)

        await addDoc(collection(db, 'sessions'), {
            familyId: family.id,
            status: 'voting',
            candidateDishId,
            votes: {},
            createdAt: new Date().toISOString()
        });
    };

    const endSession = async () => {
        if (!currentSession) return;
        await updateDoc(doc(db, 'sessions', currentSession.id), {
            status: 'decided'
        });
    };

    const castVote = async (vote: Vote) => {
        if (!currentSession || !currentUser) return;

        const sessionRef = doc(db, 'sessions', currentSession.id);
        // We use dot notation to update a specific key in the map
        await updateDoc(sessionRef, {
            [`votes.${currentUser.uid}`]: vote
        });
    };

    const confirmDish = async () => {
        if (!currentSession) return;
        // Mark session as decided
        await updateDoc(doc(db, 'sessions', currentSession.id), {
            status: 'decided'
        });

        // Update dish last served date
        if (currentSession.candidateDishId) {
            await updateDoc(doc(db, 'dishes', currentSession.candidateDishId), {
                lastServedDate: new Date().toISOString()
            });
        }
    };

    return (
        <SessionContext.Provider value={{ currentSession, loading, startSession, endSession, castVote, confirmDish }}>
            {children}
        </SessionContext.Provider>
    );
};
