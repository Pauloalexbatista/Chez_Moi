import { useEffect, useState } from 'react';
import { collection, query, where, getDocs, limit } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useFamily } from '../contexts/FamilyContext';
import type { Session, Dish } from '../types';
import { doc, getDoc } from 'firebase/firestore';

interface MealRecord {
    date: string;
    dishName: string;
    sessionId: string;
}

export const MealHistory = () => {
    const { family } = useFamily();
    const [history, setHistory] = useState<MealRecord[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHistory = async () => {
            if (!family) return;

            try {
                // Get last 10 decided sessions
                const sessionsRef = collection(db, 'sessions');
                const q = query(
                    sessionsRef,
                    where('familyId', '==', family.id),
                    where('status', '==', 'decided'),
                    // orderBy('createdAt', 'desc'), // Requires index, doing client side sort for now
                    limit(20)
                );

                const snapshot = await getDocs(q);
                const sessions = snapshot.docs.map(d => ({ id: d.id, ...d.data() } as Session));

                // Sort client side
                sessions.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

                const historyItems: MealRecord[] = [];

                for (const session of sessions) {
                    if (session.candidateDishId) {
                        // We could optimize this by fetching all dishes at once or caching
                        // For now, fetch one by one is okay for small history
                        const dishDoc = await getDoc(doc(db, 'dishes', session.candidateDishId));
                        if (dishDoc.exists()) {
                            const dish = dishDoc.data() as Dish;
                            historyItems.push({
                                date: session.createdAt,
                                dishName: dish.name,
                                sessionId: session.id
                            });
                        }
                    }
                }

                setHistory(historyItems);
            } catch (error) {
                console.error("Error fetching history:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchHistory();
    }, [family]);

    if (loading) return <div className="text-center p-4 text-gray-500">Loading history...</div>;

    if (history.length === 0) {
        return <div className="text-center p-4 text-gray-500">No meals cooked yet!</div>;
    }

    return (
        <div className="space-y-3">
            {history.map((item) => (
                <div key={item.sessionId} className="flex justify-between items-center p-3 bg-white rounded-lg border border-primary-100 shadow-sm">
                    <span className="font-medium text-primary-900">{item.dishName}</span>
                    <span className="text-xs text-gray-500">
                        {new Date(item.date).toLocaleDateString()}
                    </span>
                </div>
            ))}
        </div>
    );
};
