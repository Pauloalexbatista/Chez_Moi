import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { FamilyOnboarding } from './pages/FamilyOnboarding';
import { Onboarding } from './pages/Onboarding';
import { ProtectedRoute } from './components/ProtectedRoute';
import { useAuth } from './contexts/AuthContext';
import { useFamily } from './contexts/FamilyContext';
import { Button } from './components/Button';

import { ChefDashboard } from './pages/ChefDashboard';
import { MemberDashboard } from './pages/MemberDashboard';
import { seedDishes } from './scripts/seedDishes';

const Dashboard = () => {
  const { currentUser } = useAuth();
  const { family } = useFamily();

  if (!family) {
    return <FamilyOnboarding />;
  }

  const handleSeed = async () => {
    if (confirm('This will add 50+ dishes to the database. Continue?')) {
      await seedDishes();
      alert('Dishes seeded!');
    }
  };

  // If current user is the chef, show Chef Dashboard
  if (family.currentChefId === currentUser?.uid) {
    return (
      <div className="min-h-screen bg-primary-50 p-4 md:p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-serif text-primary-900">Chef's Kitchen</h1>
          <div className="flex gap-2">
            <Button onClick={handleSeed} variant="ghost" className="text-xs">
              Seed DB
            </Button>
            <div className="text-sm text-gray-500">
              Family: {family.name}
            </div>
          </div>
        </div>
        <ChefDashboard />
      </div>
    );
  }

  // Otherwise, show Member Dashboard
  // Otherwise, show Member Dashboard
  return <MemberDashboard />;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/onboarding"
          element={
            <ProtectedRoute>
              <Onboarding />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
