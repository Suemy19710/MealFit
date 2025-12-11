import { useState } from 'react'
import { Navigation } from './components/FeatureComponent'; // Import Navigation
import Homepage from './pages/Homepage'
import MealPlanPage from './pages/MealPlanPage';
// Import other pages when ready
import FitnessPage from './pages/FitnessPlanPage';
import ShoppingListPage from './pages/ShoppingListPage';
import ProfilePage from './pages/ProfilePage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [userProfile, setUserProfile] = useState({
    height: '',
    weight: '',
    age: '',
    gender: '',
    goal: '',
    diet: '',
    fitnessLevel: '',
    equipment: '',
    timeAvailable: '',
    workoutGoal: ''
  });

  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return <Homepage setCurrentPage={setCurrentPage} />;
      case 'meal':
        return <MealPlanPage 
          setCurrentPage={setCurrentPage} 
          userProfile={userProfile} 
          setUserProfile={setUserProfile} 
        />;
      case 'fitness':
        return <FitnessPage 
          setCurrentPage={setCurrentPage} 
          userProfile={userProfile} 
          setUserProfile={setUserProfile} 
        />;
      case 'shopping':
        return <ShoppingListPage setCurrentPage={setCurrentPage} />;
      case 'profile':
        return <ProfilePage 
          setCurrentPage={setCurrentPage} 
          userProfile={userProfile} 
          setUserProfile={setUserProfile} 
        />;
      default:
        return <Homepage setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div>
       {renderPage()}
    </div>
  );
}