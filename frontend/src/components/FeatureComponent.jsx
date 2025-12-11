import React, {useState} from 'react'; 
import { ChefHat, Dumbbell, ShoppingCart, User, Home, ArrowRight } from 'lucide-react'; 


export const Button = ({children, onClick, variant = 'primary', className='', disabled = false}) => {
    const baseStyle = "px-6 py-3 rounded-lg font-semibold transition-all duration-200 flex items-center gap-2 justify-center"; 
    
    const variants = {
        primary: "bg-emerald-600 text-white hover:bg-emerald-700 disabled:bg-gray-400",
        secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300", 
        outline: "border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50"
    };

    return (
        <button
            onClick = {onClick}
            disabled = {disabled}
            className={`${baseStyle} ${variants[variant]} ${className}`}
        >
            {children}
        </button>
    ); 
}; 

export const Input = ({ label, type = 'text', value, onChange, placeholder, required = false }) => {
    return (
        <div className="flex flex-col gap-2">
        <label className="font-medium text-gray-700">
            {label} {required && <span className="text-red-500">*</span>}
        </label>
        <input
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            className="px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:outline-none transition-colors"
        />
        </div>
    );
};

export const Select = ({ label, value, onChange, options, required = false}) => {
    return (
        <div className="flex flex-col gap-2">
            <label className="font-medium text-gray-700">
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            <select
                value={value}
                onChange={onChange}
                required={required}
                className="px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:outline-none transition-colors bg-white"
            >
                <option value="">Select...</option>
                {options.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
            </select>
        </div>
    );
}; 

export const Card = ({ children, className = '' }) => {
    return (
        <div className={`bg-white rounded-xl shadow-lg p-6 ${className}`}>
            {children}
        </div>
    );
};

export const Navigation = ({ currentPage, setCurrentPage }) => {
    const navItems = [
        { id: 'home', label: 'Home', icon: Home },
        { id: 'meal', label: 'Meal Plan', icon: ChefHat },
        { id: 'fitness', label: 'Fitness', icon: Dumbbell },
        { id: 'shopping', label: 'Shopping List', icon: ShoppingCart },
        { id: 'profile', label: 'Profile', icon: User }
    ];

    return (
        <nav className="w-full bg-white shadow-md">
            <div className="w-full px-4 flex items-center justify-between h-16">
                
                {/* Logo */}
                <div className="flex items-center gap-2">
                    <ChefHat className="text-emerald-600" size={32} />
                    <span className="text-2xl font-bold text-gray-800">MealFit</span>
                </div>

                {/* Navigation Buttons */}
                <div className="flex gap-2">
                    {navItems.map(item => {
                        const Icon = item.icon;
                        const isActive = currentPage === item.id;

                        return (
                            <button
                                key={item.id}
                                onClick={() => setCurrentPage(item.id)}
                                className={`
                                    flex items-center gap-2 px-4 py-2 rounded-lg transition-all
                                    ${isActive 
                                        ? 'bg-emerald-600 text-white shadow-md' 
                                        : 'text-gray-700 hover:bg-gray-100'
                                    }
                                `}
                            >
                                <Icon size={20} />
                                <span className="hidden md:inline">{item.label}</span>
                            </button>
                        );
                    })}
                </div>

            </div>
        </nav>
    );
};

const FeatureComponent = () => {
    return (
        <div>
            <h1>Feature Component</h1>
        </div>
    );
};

export default FeatureComponent;