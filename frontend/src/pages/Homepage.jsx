import React from 'react';
import FeatureComponent from '../components/FeatureComponent';
import { Button, Input, Select, Card, Navigation } from '../components/FeatureComponent';
import { ChefHat, Dumbbell, ShoppingCart, User, Home, ArrowRight } from 'lucide-react'; 

const Homepage = ({setCurrentPage}) => {
    const currentPage = 'home'; 
    
    return (
        <div className="min-h-screen w-full bg-white">
            <Navigation 
                currentPage={currentPage} 
                setCurrentPage={setCurrentPage} 
            />
            <div className="w-full px-8 py-8">
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-bold text-gray-800 mb-4">
                        Your AI-Powered Health Companion
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Generate personalized meal plans, fitness routines,and shopping lists tailored to your goal and lifestyle
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6 mb-12">
                    <Card className="hover:shadow-xl transition-shadow cursor-pointer" onClick={() => setCurrentPage('meal')}>
                        <ChefHat className="text-emerald-600 mb-4" size={48}/>
                        <h3 className="text-2xl text-gray-600 font-bold mb-2 ">Meal Planning</h3>
                        <p className="text-gray-600 mb-4">
                            AI-generated 7-day meal plans with calories, macros, and easy recipes
                        </p>
                        <Button variant="outline">Get Started <ArrowRight size={20}/></Button>
                    </Card>
                    <Card className="hover:shadow-xl transition-shadow cursor-pointer" onClick={() => setCurrentPage('fitness')}>
                        <Dumbbell className="text-emerald-600 mb-4" size={48} />
                        <h3 className="text-2xl text-gray-600 font-bold mb-2">Fitness Routines</h3>
                        <p className="text-gray-600 mb-4">
                        Custom workout plans based on your experience level and equipment
                        </p>
                        <Button variant="outline">Get Started <ArrowRight size={20} /></Button>
                    </Card>
                    <Card className="hover:shadow-xl transition-shadow cursor-pointer" onClick={() => setCurrentPage('shopping')}>
                        <ShoppingCart className="text-emerald-600 mb-4" size={48} />
                        <h3 className="text-2xl text-gray-600 font-bold mb-2">Shopping Lists</h3>
                        <p className="text-gray-600 mb-4">
                        Auto-generated grocery lists organized by category for easy shopping
                        </p>
                        <Button variant="outline">Get Started <ArrowRight size={20} /></Button>
                    </Card>
                </div>
                <Card className="bg-gradient-to-r from-emerald-50 to-teal-50 border-2 border-emerald-200">
                    <h3 className="text-2xl text-gray-600 font-bold mb-4">Why MealFit?</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                        <h4 className="font-semibold text-gray-600 text-lg mb-2">🎯 Personalized</h4>
                        <p className="text-gray-600">Plans tailored to your goals, dietary preferences, and lifestyle</p>
                        </div>
                        <div>
                        <h4 className="font-semibold text-gray-600 text-lg mb-2">⚡ Time-Saving</h4>
                        <p className="text-gray-600">Generate complete weekly plans in seconds, not hours</p>
                        </div>
                        <div>
                        <h4 className="font-semibold text-gray-600 text-lg mb-2">🧠 AI-Powered</h4>
                        <p className="text-gray-600">Smart recommendations based on nutritional science</p>
                        </div>
                        <div>
                        <h4 className="font-semibold text-gray-600 text-lg mb-2">📱 Simple</h4>
                        <p className="text-gray-600">Clean, intuitive interface designed for busy students</p>
                        </div>
                    </div>
                </Card>
                
                
            </div>
        </div>
    );
}

export default Homepage;