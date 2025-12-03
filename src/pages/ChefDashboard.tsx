import { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useFamily } from '../contexts/FamilyContext';
import { useSession } from '../contexts/SessionContext';
import type { Dish, TagCategory } from '../types';
import { Button } from '../components/Button';
import { TagBadge } from '../components/TagBadge';
import { TAGS } from '../data/tags';
import { MealHistory } from '../components/MealHistory';

export const ChefDashboard = () => {
    const { family } = useFamily();
    const { startSession, currentSession, confirmDish, endSession } = useSession();
    const [dishes, setDishes] = useState<Dish[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [loading, setLoading] = useState(true);
    const [filterLogistics, setFilterLogistics] = useState<string[]>([]);
    const [showHistory, setShowHistory] = useState(false);

    useEffect(() => {
        const fetchDishes = async () => {
            setLoading(true);
            try {
                const querySnapshot = await getDocs(collection(db, 'dishes'));
                const allDishes = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Dish));

                // Filter out dishes that violate family restrictions
                const safeDishes = allDishes.filter(dish => {
                    if (!family?.restrictions) return true;
                    return family.restrictions.every(req =>
                        dish.tags.restrictions.includes(req) ||
                        (!req.startsWith('Sem') && true)
                    );
                });

                // Shuffle dishes for variety
                setDishes(safeDishes.sort(() => Math.random() - 0.5));
            } catch (error) {
                console.error("Error fetching dishes:", error);
            } finally {
                setLoading(false);
            }
        };

        if (family) {
            fetchDishes();
        }
    }, [family]);

    const currentDish = dishes[currentIndex];

    const handleNext = () => {
        setCurrentIndex(prev => (prev + 1) % dishes.length);
    };

    const handleStartVote = async () => {
        if (currentDish) {
            await startSession(currentDish.id);
        }
    };

    if (loading) return <div className="p-8 text-center">Loading kitchen inventory...</div>;

    if (showHistory) {
        return (
            <div className="max-w-md mx-auto p-6">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-serif text-primary-900">Meal History</h2>
                    <Button variant="ghost" onClick={() => setShowHistory(false)}>Close</Button>
                </div>
                <MealHistory />
            </div>
        );
    }

    if (!currentDish) return <div className="p-8 text-center">No dishes found matching your criteria!</div>;

    if (currentSession) {
        const yesVotes = Object.values(currentSession.votes).filter(v => v === 'yes').length;
        const noVotes = Object.values(currentSession.votes).filter(v => v === 'no').length;
        const totalVotes = Object.keys(currentSession.votes).length;

        return (
            <div className="p-8 text-center max-w-md mx-auto">
                <h2 className="text-2xl font-serif text-primary-900 mb-4">Voting in Progress</h2>

                <div className="bg-white p-6 rounded-3xl shadow-lg border border-primary-100 mb-8">
                    <h3 className="text-xl font-medium text-primary-800 mb-2">{currentDish?.name}</h3>

                    <div className="flex justify-center gap-8 my-6">
                        <div className="text-center">
                            <div className="text-3xl font-bold text-green-600">{yesVotes}</div>
                            <div className="text-sm text-gray-500">Yum!</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-red-600">{noVotes}</div>
                            <div className="text-sm text-gray-500">Nah</div>
                        </div>
                    </div>

                    <div className="text-sm text-gray-400 mb-6">
                        {totalVotes} votes cast
                    </div>

                    <div className="grid grid-cols-1 gap-3">
                        <Button onClick={confirmDish} className="w-full">
                            Cook This! 👨‍🍳
                        </Button>
                        <Button onClick={endSession} variant="outline" className="w-full text-red-500 border-red-200 hover:bg-red-50">
                            Scrap It 🗑️
                        </Button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-md mx-auto p-6">
            <div className="flex justify-end mb-2">
                <button
                    onClick={() => setShowHistory(true)}
                    className="text-sm text-primary-600 hover:text-primary-800 underline"
                >
                    View History
                </button>
            </div>

            <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
                {TAGS.logistics.map(tag => (
                    <button
                        key={tag}
                        onClick={() => setFilterLogistics(prev =>
                            prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
                        )}
                        className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${filterLogistics.includes(tag)
                            ? 'bg-primary-500 text-white'
                            : 'bg-white border border-gray-200 text-gray-600'
                            }`}
                    >
                        {tag}
                    </button>
                ))}
            </div>

            <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-primary-100">
                <div className="h-48 bg-primary-200 flex items-center justify-center">
                    <span className="text-6xl">🍽️</span>
                </div>
                <div className="p-6">
                    <h2 className="text-2xl font-serif text-primary-900 mb-2">{currentDish.name}</h2>

                    <div className="flex flex-wrap gap-2 mb-6">
                        {Object.entries(currentDish.tags).map(([cat, tags]) =>
                            tags.map(tag => (
                                <TagBadge key={tag} label={tag} category={cat as TagCategory} />
                            ))
                        )}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Button variant="outline" onClick={handleNext}>
                            Pass
                        </Button>
                        <Button onClick={handleStartVote}>
                            Propose
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};
