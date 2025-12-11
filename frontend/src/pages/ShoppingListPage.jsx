import React, {useState} from 'react'; 
import FeatureComponent from '../components/FeatureComponent';
import { Button, Input, Select, Card, Navigation } from '../components/FeatureComponent';
import { ChefHat, Dumbbell, ShoppingCart, User, Home, ArrowRight } from 'lucide-react'; 

const ShoppingListPage = ({setCurrentPage}) => {
  const [shoppingList] = useState({
    vegetables: ['Spinach (200g)', 'Tomatoes (500g)', 'Broccoli (300g)'],
    proteins: ['Chicken Breast (1kg)', 'Salmon (500g)', 'Eggs (12)'],
    grains: ['Brown Rice (1kg)', 'Quinoa (500g)', 'Oats (500g)'],
    dairy: ['Greek Yogurt (500g)', 'Milk (1L)', 'Cheese (200g)'],
    other: ['Olive Oil', 'Garlic', 'Black Pepper']
  });
  const currentPage = 'shopping';

  return (
    <div className="min-h-screen w-full bg-white max-w-none">
        <Navigation 
                currentPage={currentPage} 
                setCurrentPage={setCurrentPage} 
                />
      <h1 className="text-4xl font-bold text-gray-800 mb-8">Shopping List</h1>
      
      <Card>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">This Week's Groceries</h2>
          <Button variant="outline">Export PDF</Button>
        </div>

        {Object.entries(shoppingList).map(([category, items]) => (
          <div key={category} className="mb-6 last:mb-0">
            <h3 className="text-lg font-bold text-emerald-600 mb-3 capitalize">{category}</h3>
            <ul className="space-y-2">
              {items.map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg">
                  <input type="checkbox" className="w-5 h-5 text-emerald-600" />
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Card>
    </div>
  );
};

export default ShoppingListPage;