import { useState } from 'react';
import { useFamily } from '../contexts/FamilyContext';
import { TAGS } from '../data/tags';
import { Button } from '../components/Button';

export const Onboarding = () => {
    const { updateFamilyRestrictions } = useFamily();
    const [selectedRestrictions, setSelectedRestrictions] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);

    const toggleRestriction = (tag: string) => {
        setSelectedRestrictions(prev =>
            prev.includes(tag)
                ? prev.filter(t => t !== tag)
                : [...prev, tag]
        );
    };

    const handleSubmit = async () => {
        setLoading(true);
        try {
            await updateFamilyRestrictions(selectedRestrictions);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-primary-50">
            <div className="w-full max-w-2xl bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-8 border border-white">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-serif text-primary-900 mb-2">Dietary Preferences</h1>
                    <p className="text-gray-600">
                        Does your family have any specific restrictions?
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                    {TAGS.restrictions.map((tag) => (
                        <button
                            key={tag}
                            onClick={() => toggleRestriction(tag)}
                            className={`p-4 rounded-xl border-2 transition-all duration-200 text-sm font-medium ${selectedRestrictions.includes(tag)
                                ? 'border-primary-500 bg-primary-50 text-primary-700'
                                : 'border-gray-200 hover:border-primary-200 text-gray-600'
                                }`}
                        >
                            {tag}
                        </button>
                    ))}
                </div>

                <div className="flex justify-center">
                    <Button onClick={handleSubmit} isLoading={loading} className="w-full md:w-auto min-w-[200px]">
                        {selectedRestrictions.length === 0 ? 'No Restrictions' : 'Save Preferences'}
                    </Button>
                </div>
            </div>
        </div>
    );
};
