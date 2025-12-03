import React, { useState } from 'react';
import { useFamily } from '../contexts/FamilyContext';
import { Button } from '../components/Button';
import { Input } from '../components/Input';

export const FamilyOnboarding = () => {
    const { createFamily, joinFamily } = useFamily();
    const [mode, setMode] = useState<'create' | 'join'>('create');
    const [name, setName] = useState('');
    const [familyId, setFamilyId] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (mode === 'create') {
                await createFamily(name);
            } else {
                await joinFamily(familyId);
            }
        } catch (error) {
            console.error(error);
            alert('Failed to ' + mode + ' family');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-primary-50">
            <div className="w-full max-w-md bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-8 border border-white">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-serif text-primary-900 mb-2">
                        {mode === 'create' ? 'Start a Kitchen' : 'Join a Kitchen'}
                    </h1>
                    <p className="text-gray-600">
                        {mode === 'create'
                            ? 'Create a space for your family meals.'
                            : 'Enter the Family ID to join.'}
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {mode === 'create' ? (
                        <Input
                            label="Family Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="The Smith Family"
                            required
                        />
                    ) : (
                        <Input
                            label="Family ID"
                            value={familyId}
                            onChange={(e) => setFamilyId(e.target.value)}
                            placeholder="Enter code..."
                            required
                        />
                    )}

                    <Button type="submit" className="w-full" isLoading={loading}>
                        {mode === 'create' ? 'Create Kitchen' : 'Join Kitchen'}
                    </Button>
                </form>

                <div className="mt-6 text-center">
                    <button
                        onClick={() => setMode(mode === 'create' ? 'join' : 'create')}
                        className="text-primary-600 font-medium hover:text-primary-700 text-sm"
                    >
                        {mode === 'create' ? 'Have a code? Join existing' : 'Want to start fresh? Create new'}
                    </button>
                </div>
            </div>
        </div>
    );
};
