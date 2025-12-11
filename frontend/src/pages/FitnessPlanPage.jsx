import React, {useState} from 'react'; 
import FeatureComponent from '../components/FeatureComponent';
import { Button, Input, Select, Card, Navigation } from '../components/FeatureComponent';
import { ChefHat, Dumbbell, ShoppingCart, User, Home, ArrowRight } from 'lucide-react'; 

const FitnessPage = ({ setCurrentPage }) => {
  const [loading, setLoading] = useState(false);
  const [workoutPlan, setWorkoutPlan] = useState(null);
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
  const currentPage = 'fitness';
  const handleGenerate = async () => {
    setLoading(true);
    setTimeout(() => {
      setWorkoutPlan({
        weeks: [
          {
            day: 'Monday - Upper Body',
            exercises: [
              { name: 'Push-ups', sets: 3, reps: 12, rest: '60s' },
              { name: 'Dumbbell Rows', sets: 3, reps: 10, rest: '60s' },
              { name: 'Shoulder Press', sets: 3, reps: 10, rest: '60s' }
            ]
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
      <h1 className="w-full text-4xl font-bold text-gray-800 mb-8">Fitness Routine Generator</h1>
      
      <Card className="mb-8">
        <h2 className="text-2xl font-bold mb-6">Workout Preferences</h2>
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <Select
            label="Fitness Level"
            value={userProfile.fitnessLevel}
            onChange={(e) => setUserProfile({...userProfile, fitnessLevel: e.target.value})}
            options={[
              { value: 'beginner', label: 'Beginner' },
              { value: 'intermediate', label: 'Intermediate' },
              { value: 'advanced', label: 'Advanced' }
            ]}
            required
          />
          <Select
            label="Available Equipment"
            value={userProfile.equipment}
            onChange={(e) => setUserProfile({...userProfile, equipment: e.target.value})}
            options={[
              { value: 'none', label: 'No Equipment' },
              { value: 'basic', label: 'Basic (Dumbbells)' },
              { value: 'full', label: 'Full Gym Access' }
            ]}
            required
          />
          <Input
            label="Time Available (minutes/day)"
            type="number"
            value={userProfile.timeAvailable}
            onChange={(e) => setUserProfile({...userProfile, timeAvailable: e.target.value})}
            placeholder="30"
            required
          />
          <Select
            label="Workout Goal"
            value={userProfile.workoutGoal}
            onChange={(e) => setUserProfile({...userProfile, workoutGoal: e.target.value})}
            options={[
              { value: 'strength', label: 'Build Strength' },
              { value: 'endurance', label: 'Improve Endurance' },
              { value: 'weight_loss', label: 'Weight Loss' },
              { value: 'general', label: 'General Fitness' }
            ]}
            required
          />
        </div>
        <Button onClick={handleGenerate} disabled={loading}>
          {loading ? 'Generating...' : 'Generate Workout Plan'}
          <Dumbbell size={20} />
        </Button>
      </Card>

      {workoutPlan && (
        <Card className="w-full max-w-none">
          <h2 className="text-2xl font-bold mb-6">Your Weekly Workout Plan</h2>
          {workoutPlan.weeks.map((day, idx) => (
            <div key={idx} className="mb-6 border-b pb-6 last:border-b-0">
              <h3 className="text-xl font-bold mb-4 text-emerald-600">{day.day}</h3>
              <div className="space-y-3">
                {day.exercises.map((exercise, i) => (
                  <div key={i} className="bg-gray-50 p-4 rounded-lg flex justify-between items-center">
                    <div>
                      <h4 className="font-bold text-lg">{exercise.name}</h4>
                      <p className="text-gray-600 text-sm">
                        {exercise.sets} sets × {exercise.reps} reps • Rest: {exercise.rest}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </Card>
      )}
    </div>
  );
};

export default FitnessPage