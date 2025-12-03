import { useEffect, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../contexts/AuthContext';
import { useSession } from '../contexts/SessionContext';
import type { Dish, TagCategory } from '../types';
import { Button } from '../components/Button';
import { TagBadge } from '../components/TagBadge';

export const MemberDashboard = () => {
    const { currentUser } = useAuth();
    const { currentSession, castVote } = useSession();
    const [dish, setDish] = useState<Dish | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchDish = async () => {
            if (currentSession?.candidateDishId) {
                setLoading(true);
                try {
                    const dishDoc = await getDoc(doc(db, 'dishes', currentSession.candidateDishId));
                    if (dishDoc.exists()) {
                        setDish({ id: dishDoc.id, ...dishDoc.data() } as Dish);
                    }
                } catch (error) {
                    console.error("Error fetching dish:", error);
                } finally {
                    setLoading(false);
                }
            } else {
                setDish(null);
            }
        };

        fetchDish();
    }, [currentSession?.candidateDishId]);

    if (!currentSession) {
        return (
            <div className="min-h-screen bg-primary-50 flex flex-col items-center justify-center p-8 text-center">
                <div className="text-6xl mb-6 animate-bounce">👨‍🍳</div>
                <h1 className="text-2xl font-serif text-primary-900 mb-2">Waiting for the Chef...</h1>
                <p className="text-gray-600">Relax! The chef is looking for inspiration.</p>
            </div>
        );
    }

    if (currentSession.status === 'decided') {
        return (
            <div className="min-h-screen bg-primary-50 flex flex-col items-center justify-center p-8 text-center">
                <div className="text-6xl mb-6 animate-pulse">🎉</div>
                <h1 className="text-3xl font-serif text-primary-900 mb-2">It's Decided!</h1>
                <p className="text-xl text-primary-800 font-medium mb-8">
                    We are having <strong>{dish?.name || 'something delicious'}</strong>!
                </p>
                <p className="text-gray-500 text-sm">Bon Appétit!</p>
            </div>
        );
    }

    if (loading || !dish) {
        return <div className="p-8 text-center">Loading...</div>;
    }

    const myVote = currentUser ? currentSession.votes[currentUser.uid] : null;

    return (
        <div className="min-h-screen bg-primary-50 p-6 flex flex-col items-center justify-center">
            <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden border border-primary-100">
                <div className="h-48 bg-primary-200 flex items-center justify-center">
                    <span className="text-6xl">🍲</span>
                </div>

                <div className="p-6 text-center">
                    <h2 className="text-sm text-gray-500 uppercase tracking-wide mb-1">Chef Suggests</h2>
                    <h1 className="text-3xl font-serif text-primary-900 mb-4">{dish.name}</h1>

                    <div className="flex flex-wrap gap-2 justify-center mb-8">
                        {Object.entries(dish.tags).map(([cat, tags]) =>
                            tags.map(tag => (
                                <TagBadge key={tag} label={tag} category={cat as TagCategory} />
                            ))
                        )}
                    </div>

                    {myVote ? (
                        <div className="py-4">
                            <p className="text-lg font-medium text-primary-800">
                                You voted: {myVote === 'yes' ? '😋 Yes!' : '✋ No'}
                            </p>
                            <p className="text-sm text-gray-500 mt-2">Waiting for others...</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 gap-4">
                            <Button
                                variant="outline"
                                onClick={() => castVote('no')}
                                className="border-red-200 text-red-700 hover:bg-red-50"
                            >
                                Nah ✋
                            </Button>
                            <Button
                                onClick={() => castVote('yes')}
                                className="bg-primary-600 hover:bg-primary-700"
                            >
                                Yum! 😋
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
