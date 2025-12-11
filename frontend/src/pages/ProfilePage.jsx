import React, {useState} from 'react'
import FeatureComponent from '../components/FeatureComponent';
import { Button, Input, Select, Card, Navigation } from '../components/FeatureComponent';
import { ChefHat, Dumbbell, ShoppingCart, User, Home, ArrowRight } from 'lucide-react'; 

const ProfilePage = ({ setCurrentPage }) => {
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
      const currentPage = 'profile';
  return (
    <div className="min-h-screen w-full bg-white max-w-none">
        <Navigation 
                    currentPage={currentPage} 
                    setCurrentPage={setCurrentPage} 
                />
      <h1 className="text-4xl font-bold text-gray-800 mb-8">Your Profile</h1>
      
      <Card className="mb-6">
        <h2 className="text-2xl font-bold mb-6">Personal Information</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-gray-50 p-4 rounded-lg">
            <span className="text-sm text-gray-500">Height</span>
            <p className="text-lg font-semibold">{userProfile.height || 'Not set'} cm</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <span className="text-sm text-gray-500">Weight</span>
            <p className="text-lg font-semibold">{userProfile.weight || 'Not set'} kg</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <span className="text-sm text-gray-500">Age</span>
            <p className="text-lg font-semibold">{userProfile.age || 'Not set'}</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <span className="text-sm text-gray-500">Goal</span>
            <p className="text-lg font-semibold capitalize">{userProfile.goal?.replace('_', ' ') || 'Not set'}</p>
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="text-2xl font-bold mb-4">Saved Plans</h2>
        <p className="text-gray-600">Your generated meal plans and workout routines will appear here.</p>
      </Card>
    </div>
  );
};

export default ProfilePage;