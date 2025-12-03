import React, { createContext, useContext, useEffect, useState } from 'react';
import { doc, onSnapshot, setDoc, updateDoc, arrayUnion, collection, addDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from './AuthContext';
import type { Family, User as UserProfile } from '../types';

interface FamilyContextType {
    family: Family | null;
    userProfile: UserProfile | null;
    loading: boolean;
    createFamily: (name: string) => Promise<void>;
    joinFamily: (familyId: string) => Promise<void>;
    designateChef: (memberId: string) => Promise<void>;
    updateFamilyRestrictions: (restrictions: string[]) => Promise<void>;
}

const FamilyContext = createContext<FamilyContextType | null>(null);

export const useFamily = () => {
    const context = useContext(FamilyContext);
    if (!context) throw new Error('useFamily must be used within a FamilyProvider');
    return context;
};

export const FamilyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { currentUser } = useAuth();
    const [family, setFamily] = useState<Family | null>(null);
    const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!currentUser) {
            setUserProfile(null);
            setFamily(null);
            setLoading(false);
            return;
        }

        // Listen to User Profile
        const userRef = doc(db, 'users', currentUser.uid);
        const unsubscribeUser = onSnapshot(userRef, (docSnap) => {
            if (docSnap.exists()) {
                const data = docSnap.data() as UserProfile;
                setUserProfile(data);
            } else {
                // Create user profile if it doesn't exist
                const newProfile: UserProfile = {
                    uid: currentUser.uid,
                    email: currentUser.email,
                    displayName: currentUser.displayName,
                    familyId: null
                };
                setDoc(userRef, newProfile);
                setUserProfile(newProfile);
            }
        });

        return () => unsubscribeUser();
    }, [currentUser]);

    useEffect(() => {
        if (!userProfile?.familyId) {
            setFamily(null);
            if (userProfile) setLoading(false); // Only stop loading if we have a profile but no family
            return;
        }

        // Listen to Family
        const familyRef = doc(db, 'families', userProfile.familyId);
        const unsubscribeFamily = onSnapshot(familyRef, (docSnap) => {
            if (docSnap.exists()) {
                // We need to include the ID in the family object
                setFamily({ id: docSnap.id, ...docSnap.data() } as Family);
            }
            setLoading(false);
        });

        return () => unsubscribeFamily();
    }, [userProfile?.familyId]);

    const createFamily = async (name: string) => {
        if (!currentUser || !userProfile) return;

        const familyRef = await addDoc(collection(db, 'families'), {
            name,
            memberIds: [currentUser.uid],
            currentChefId: currentUser.uid // Creator is default chef
        });

        await updateDoc(doc(db, 'users', currentUser.uid), {
            familyId: familyRef.id
        });
    };

    const joinFamily = async (familyId: string) => {
        if (!currentUser || !userProfile) return;

        await updateDoc(doc(db, 'families', familyId), {
            memberIds: arrayUnion(currentUser.uid)
        });

        await updateDoc(doc(db, 'users', currentUser.uid), {
            familyId
        });
    };

    const designateChef = async (memberId: string) => {
        if (!family) return;
        await updateDoc(doc(db, 'families', family.id), {
            currentChefId: memberId
        });
    };

    const updateFamilyRestrictions = async (restrictions: string[]) => {
        if (!family) return;
        await updateDoc(doc(db, 'families', family.id), {
            restrictions
        });
    };

    return (
        <FamilyContext.Provider value={{ family, userProfile, loading, createFamily, joinFamily, designateChef, updateFamilyRestrictions }}>
            {children}
        </FamilyContext.Provider>
    );
};
