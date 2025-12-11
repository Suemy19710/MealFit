import React, {useState} from 'react';
import FeatureComponent from '../components/FeatureComponent';
import { Button, Input, Select, Card, Navigation } from '../components/FeatureComponent';
import { ChefHat, Dumbbell, ShoppingCart, User, Home, ArrowRight } from 'lucide-react'; 

const MealPlanPage = ({setCurrentPage}) => {
  const [loading, setLoading] = useState(false);
  const [mealPlan, setMealPlan] = useState(null);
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
  const currentPage = 'meal';
  
  const handleGenerate = async () => {
    setLoading(true);
    setTimeout(() => {
      setMealPlan({
        days: [
          {
            day: 'Monday',
            meals: {
              breakfast: { name: 'Oatmeal with Berries', calories: 350, protein: 12, carbs: 55, fats: 8 },
              lunch: { name: 'Grilled Chicken Salad', calories: 450, protein: 35, carbs: 30, fats: 18 },
              dinner: { name: 'Salmon with Quinoa', calories: 550, protein: 40, carbs: 45, fats: 22 },
              snack: { name: 'Greek Yogurt', calories: 150, protein: 15, carbs: 12, fats: 5 }
            }
          },
          {
            day: 'Tuesday',
            meals: {
              breakfast: { name: 'Avocado Toast with Eggs', calories: 400, protein: 18, carbs: 45, fats: 20 },
              lunch: { name: 'Turkey Wrap', calories: 380, protein: 25, carbs: 35, fats: 15 },
              dinner: { name: 'Beef Stir-fry with Rice', calories: 520, protein: 30, carbs: 50, fats: 22 },
              snack: { name: 'Protein Shake', calories: 180, protein: 25, carbs: 8, fats: 5 }
            }
          },
          {
            day: 'Wednesday',
            meals: {
              breakfast: { name: 'Greek Yogurt Parfait', calories: 320, protein: 20, carbs: 40, fats: 10 },
              lunch: { name: 'Tuna Salad', calories: 420, protein: 35, carbs: 15, fats: 25 },
              dinner: { name: 'Chicken Breast with Sweet Potato', calories: 480, protein: 45, carbs: 40, fats: 15 },
              snack: { name: 'Apple with Almond Butter', calories: 200, protein: 5, carbs: 25, fats: 12 }
            }
          },
          {
            day: 'Thursday',
            meals: {
              breakfast: { name: 'Smoothie Bowl', calories: 380, protein: 15, carbs: 55, fats: 12 },
              lunch: { name: 'Quinoa Salad', calories: 450, protein: 18, carbs: 60, fats: 18 },
              dinner: { name: 'Grilled Salmon with Asparagus', calories: 520, protein: 42, carbs: 20, fats: 30 },
              snack: { name: 'Cottage Cheese', calories: 160, protein: 20, carbs: 8, fats: 6 }
            }
          },
          {
            day: 'Friday',
            meals: {
              breakfast: { name: 'Egg White Omelette', calories: 280, protein: 25, carbs: 8, fats: 18 },
              lunch: { name: 'Chicken Avocado Sandwich', calories: 520, protein: 35, carbs: 45, fats: 25 },
              dinner: { name: 'Shrimp Pasta', calories: 580, protein: 30, carbs: 65, fats: 22 },
              snack: { name: 'Dark Chocolate', calories: 150, protein: 3, carbs: 15, fats: 10 }
            }
          },
          {
            day: 'Saturday',
            meals: {
              breakfast: { name: 'Pancakes with Berries', calories: 420, protein: 15, carbs: 65, fats: 12 },
              lunch: { name: 'Beef Burger (no bun)', calories: 480, protein: 40, carbs: 10, fats: 32 },
              dinner: { name: 'Steak with Roasted Vegetables', calories: 550, protein: 45, carbs: 25, fats: 35 },
              snack: { name: 'Mixed Nuts', calories: 200, protein: 8, carbs: 10, fats: 18 }
            }
          },
          {
            day: 'Sunday',
            meals: {
              breakfast: { name: 'Breakfast Burrito', calories: 450, protein: 22, carbs: 40, fats: 25 },
              lunch: { name: 'Mediterranean Bowl', calories: 520, protein: 28, carbs: 55, fats: 22 },
              dinner: { name: 'Baked Chicken with Mashed Cauliflower', calories: 480, protein: 40, carbs: 20, fats: 28 },
              snack: { name: 'Rice Cakes with Peanut Butter', calories: 220, protein: 8, carbs: 25, fats: 12 }
            }
          }
        ]
      });
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen w-full bg-white max-w-none">
      <Navigation 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
      />
      
      <div className="w-full px-4 md:px-8 py-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Meal Plan Generator</h1>
        
        {/* First Card - User Information */}
        <Card className="bg-white w-full max-w-none">
          <h2 className="text-2xl font-bold mb-6">Your Information</h2>
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <Input
              label="Height (cm)"
              type="number"
              value={userProfile.height}
              onChange={(e) => setUserProfile({...userProfile, height: e.target.value})}
              placeholder="170"
              required
              className="w-full"
            />
            <Input
              label="Weight (kg)"
              type="number"
              value={userProfile.weight}
              onChange={(e) => setUserProfile({...userProfile, weight: e.target.value})}
              placeholder="70"
              required
              className="w-full"
            />
            <Input
              label="Age"
              type="number"
              value={userProfile.age}
              onChange={(e) => setUserProfile({...userProfile, age: e.target.value})}
              placeholder="25"
              required
              className="w-full"
            />
            <Select
              label="Gender"
              value={userProfile.gender}
              onChange={(e) => setUserProfile({...userProfile, gender: e.target.value})}
              options={[
                { value: 'male', label: 'Male' },
                { value: 'female', label: 'Female' },
                { value: 'other', label: 'Other' }
              ]}
              required
              className="w-full"
            />
            <Select
              label="Goal"
              value={userProfile.goal}
              onChange={(e) => setUserProfile({...userProfile, goal: e.target.value})}
              options={[
                { value: 'weight_loss', label: 'Weight Loss' },
                { value: 'maintenance', label: 'Maintenance' },
                { value: 'muscle_gain', label: 'Muscle Gain' }
              ]}
              required
              className="w-full"
            />
            <Select
              label="Dietary Preference"
              value={userProfile.diet}
              onChange={(e) => setUserProfile({...userProfile, diet: e.target.value})}
              options={[
                { value: 'omnivore', label: 'Omnivore' },
                { value: 'vegetarian', label: 'Vegetarian' },
                { value: 'vegan', label: 'Vegan' },
                { value: 'keto', label: 'Keto' },
                { value: 'paleo', label: 'Paleo' }
              ]}
              required
              className="w-full"
            />
          </div>
          <Button 
            onClick={handleGenerate} 
            disabled={loading}
           
          >
            {loading ? 'Generating...' : 'Generate Meal Plan'}
            <ChefHat size={20} />
          </Button>
        </Card>

        {mealPlan && (
          <Card className="w-full max-w-none">
            <h2 className="text-2xl font-bold mb-6">Your 7-Day Meal Plan</h2>
            <div className="space-y-8">
              {mealPlan.days.map(day => (
                <div key={day.day} className="border border-gray-200 rounded-lg p-4 md:p-6 bg-white shadow-sm">
                  <h3 className="text-xl font-bold mb-4 text-emerald-600">{day.day}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {Object.entries(day.meals).map(([mealType, meal]) => (
                      <div key={mealType} className="bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition-colors">
                        <div className="flex flex-col h-full">
                          <div className="flex-1">
                            <div className="flex justify-between items-start mb-3">
                              <div>
                                <span className="text-sm font-semibold text-gray-500 uppercase block mb-1">{mealType}</span>
                                <h4 className="text-lg font-bold text-gray-800">{meal.name}</h4>
                              </div>
                              <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-semibold whitespace-nowrap">
                                {meal.calories} cal
                              </span>
                            </div>
                            <div className="grid grid-cols-3 gap-2 text-sm text-gray-600">
                              <div className="text-center">
                                <div className="font-semibold">{meal.protein}g</div>
                                <div className="text-xs text-gray-500">Protein</div>
                              </div>
                              <div className="text-center">
                                <div className="font-semibold">{meal.carbs}g</div>
                                <div className="text-xs text-gray-500">Carbs</div>
                              </div>
                              <div className="text-center">
                                <div className="font-semibold">{meal.fats}g</div>
                                <div className="text-xs text-gray-500">Fats</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            
            {/* Summary Section */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <h3 className="text-xl font-bold mb-4">Weekly Summary</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-emerald-50 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-emerald-700">~2,800</div>
                  <div className="text-sm text-gray-600">Avg Daily Calories</div>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-blue-700">~190g</div>
                  <div className="text-sm text-gray-600">Avg Daily Protein</div>
                </div>
                <div className="bg-amber-50 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-amber-700">~280g</div>
                  <div className="text-sm text-gray-600">Avg Daily Carbs</div>
                </div>
                <div className="bg-rose-50 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-rose-700">~95g</div>
                  <div className="text-sm text-gray-600">Avg Daily Fats</div>
                </div>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default MealPlanPage;