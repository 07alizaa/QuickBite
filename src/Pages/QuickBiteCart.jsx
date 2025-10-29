import React, { useState } from 'react';
import { Minus, Plus, Trash2, Clock, Truck, Star, MapPin, Phone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/logo.png'; 

const QuickBiteCart = () => {
  const navigate = useNavigate();

  const handleCheckout = () => {
    navigate('/checkout'); // or your defined path
  };
    
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: 'Fettuccine Alfredo',
      description: 'Creamy sauce, grilled chicken, parmesan',
      price: 2999,
      quantity: 1,
      image: 'https://i.pinimg.com/736x/2f/bf/94/2fbf945b871b86e3caa17df393ad8501.jpg',
      rating: 4.8
    },
    {
      id: 2,
      name: 'Margherita Pizza',
      description: 'Fresh basil, mozzarella, tomatoes',
      price: 1999,
      quantity: 2,
      image: 'https://i.pinimg.com/736x/cc/bb/c1/ccbbc1d1798e2ea2f38c9e8b29a00f44.jpg',
      rating: 4.9
    },
    {
      id: 3,
      name: 'Spaghetti Carbonara',
      description: 'Eggs, pecorino cheese, pancetta, black pepper',
      price: 1555,
      quantity: 1,
      image: 'https://i.pinimg.com/736x/f7/46/de/f746de84d2888d26dfeda84bad78e592.jpg',
      rating: 4.7
    },
    {
      id: 4,
      name: 'Mango Pudding',
      description: 'Fresh mango pudding with coconut milk',
      price: 499,
      quantity: 1,
      image: 'https://i.pinimg.com/736x/70/22/93/7022931a2655af78ec41a44fa0b57937.jpg',
      rating: 4.6
    }
  ]);

  const [promoCode, setPromoCode] = useState('');
  const [deliveryInstructions, setDeliveryInstructions] = useState('');
  const [selectedDelivery, setSelectedDelivery] = useState('standard');

  const updateQuantity = (id, change) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + change) }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = selectedDelivery === 'express' ? 120 : 0;
  const total = subtotal + deliveryFee;

  const formatPrice = (price) => `Rs. ${price.toLocaleString()}`;

  const recommendations = [
    {
      id: 5,
      name: 'Hot & Sour Soup',
      description: 'Traditional soup with tofu and mushrooms',
      price: 799,
      image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop',
      rating: 4.5
    },
    {
      id: 6,
      name: 'Spring Rolls',
      description: 'Crispy rolls with vegetables and mushrooms',
      price: 455,
      image: 'https://i.pinimg.com/736x/c5/36/62/c5366230b6f8153f86ec2e53a9c85fab.jpg',
      rating: 4.4
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-50 to-yellow-50 border-b border-orange-100">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">QB</span>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  <span className="text-orange-500">Quick</span> <span className="text-green-500">Bite</span>
                </h1>
                <p className="text-gray-600 text-sm">Delicious food, delivered fast</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <MapPin size={16} />
                <span>Kathmandu</span>
              </div>
              <div className="flex items-center space-x-1">
                <Phone size={16} />
                <span>+977-123-456789</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Cart Items */}
            <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-3xl shadow-lg border border-orange-200 p-8 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold text-gray-900">Your Cart</h2>
                <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-5 py-2 rounded-full text-sm font-bold shadow-lg">
                {cartItems.length} items
              </div>

              </div>

              
             {/* Restaurant Header */}
        <div className="flex items-center mb-8 p-6 bg-white rounded-2xl shadow-md border border-orange-200 hover:shadow-lg transition-all duration-300">
          {/* Logo */}
          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg overflow-hidden">
            <img
               src={logo} 
              alt="Italian Kitchen Logo"
              className="w-10 h-10 object-contain"
            />
          </div>

          {/* Text Content */}
          <div className="ml-4 flex-1">
            <h3 className="text-xl font-bold text-gray-900">Italian Kitchen</h3>
            <p className="text-gray-600 text-sm">Authentic Italian Cuisine</p>
            <div className="flex items-center mt-1">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="text-sm text-gray-600 ml-1">4.8 (2.5k reviews)</span>
            </div>
          </div>

          {/* Open/Close Status */}
          <div className="text-right">
            <span className="text-green-600 font-semibold text-sm">Open</span>
            <p className="text-gray-500 text-xs">Closes at 11 PM</p>
          </div>
        </div>

              {/* Cart Items */}
              <div className="space-y-4">
                {cartItems.map((item, index) => (
                  <div 
                    key={item.id} 
                    className="bg-white rounded-2xl p-6 shadow-md border border-orange-200 hover:shadow-lg hover:border-orange-300 transition-all duration-300 transform hover:-translate-y-1"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="relative group">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-20 object-cover rounded-2xl shadow-md group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                          {item.rating}⭐
                        </div>
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-bold text-gray-900 mb-1">{item.name}</h4>
                        <p className="text-gray-600 text-sm mb-3">{item.description}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3 bg-orange-50 rounded-full p-2">
                            <button
                              onClick={() => updateQuantity(item.id, -1)}
                              className="w-8 h-8 bg-white hover:bg-orange-100 rounded-full flex items-center justify-center transition-all duration-200 shadow-sm hover:shadow-md"
                            >
                              <Minus size={16} className="text-orange-600" />
                            </button>
                            <span className="font-bold text-gray-900 w-8 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, 1)}
                              className="w-8 h-8 bg-white hover:bg-orange-100 rounded-full flex items-center justify-center transition-all duration-200 shadow-sm hover:shadow-md"
                            >
                              <Plus size={16} className="text-orange-600" />
                            </button>
                          </div>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="w-10 h-10 bg-red-50 hover:bg-red-100 rounded-full flex items-center justify-center transition-all duration-200 group"
                          >
                            <Trash2 size={16} className="text-red-500 group-hover:scale-110 transition-transform" />
                          </button>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-gray-900">{formatPrice(item.price)}</p>
                        {item.quantity > 1 && (
                          <p className="text-sm text-gray-500">{formatPrice(item.price * item.quantity)} total</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommendations */}
            <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-3xl shadow-lg border border-orange-200 p-8 hover:shadow-xl transition-all duration-300">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">You might also like</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {recommendations.map((item, index) => (
                  <div 
                    key={item.id} 
                    className="bg-white rounded-2xl p-6 shadow-md border border-orange-200 hover:shadow-lg hover:border-orange-300 transition-all duration-300 transform hover:-translate-y-1 group"
                    style={{ animationDelay: `${index * 150}ms` }}
                  >
                    <div className="relative mb-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-32 object-cover rounded-xl group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-2 right-2 bg-white px-2 py-1 rounded-full text-xs font-bold flex items-center space-x-1">
                        <Star className="w-3 h-3 text-yellow-400 fill-current" />
                        <span>{item.rating}</span>
                      </div>
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">{item.name}</h4>
                    <p className="text-gray-600 text-sm mb-3">{item.description}</p>
                    <div className="flex items-center justify-between">
                      <p className="text-xl font-bold text-gray-900">{formatPrice(item.price)}</p>
                      <button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-2 px-6 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg">
                        Add
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-3xl shadow-lg border border-orange-200 p-8 sticky top-8 hover:shadow-xl transition-all duration-300">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Order Summary</h3>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-lg">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-bold text-gray-900">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-lg">
                  <span className="text-gray-600">Delivery Fee</span>
                  <span className="font-bold text-gray-900">{formatPrice(deliveryFee)}</span>
                </div>
                <div className="border-t border-orange-200 pt-4">
                  <div className="flex justify-between text-xl font-bold">
                    <span className="text-gray-900">Total</span>
                    <span className="text-orange-600">{formatPrice(total)}</span>
                  </div>
                </div>
              </div>

              {/* Promo Code */}
              <div className="mb-6">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    placeholder="Enter promo code"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="flex-1 px-4 py-3 border border-orange-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                  />
                  <button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold px-6 py-3 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg">
                    Apply
                  </button>
                </div>
              </div>

              {/* Delivery Options */}
              <div className="mb-6">
                <h4 className="text-lg font-bold text-gray-900 mb-4">Delivery Options</h4>
                <div className="space-y-3">
                  <div 
                    className={`flex items-center justify-between p-4 rounded-2xl border-2 cursor-pointer transition-all duration-200 ${
                      selectedDelivery === 'standard' 
                        ? 'bg-green-50 border-green-300' 
                        : 'bg-white border-orange-200 hover:border-orange-300'
                    }`}
                    onClick={() => setSelectedDelivery('standard')}
                  >
                    <div className="flex items-center space-x-3">
                      <Clock size={20} className="text-green-600" />
                      <div>
                        <p className="font-semibold text-gray-900">Standard Delivery</p>
                        <p className="text-sm text-gray-600">25-35 min • Free</p>
                      </div>
                    </div>
                    <div className={`w-4 h-4 rounded-full ${selectedDelivery === 'standard' ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                  </div>
                  <div 
                    className={`flex items-center justify-between p-4 rounded-2xl border-2 cursor-pointer transition-all duration-200 ${
                      selectedDelivery === 'express' 
                        ? 'bg-orange-50 border-orange-300' 
                        : 'bg-white border-orange-200 hover:border-orange-300'
                    }`}
                    onClick={() => setSelectedDelivery('express')}
                  >
                    <div className="flex items-center space-x-3">
                      <Truck size={20} className="text-orange-600" />
                      <div>
                        <p className="font-semibold text-gray-900">Express Delivery</p>
                        <p className="text-sm text-gray-600">15-25 min • Rs. 120</p>
                      </div>
                    </div>
                    <div className={`w-4 h-4 rounded-full ${selectedDelivery === 'express' ? 'bg-orange-500' : 'bg-gray-300'}`}></div>
                  </div>
                </div>
              </div>

              {/* Delivery Instructions */}
              <div className="mb-8">
                <h4 className="text-lg font-bold text-gray-900 mb-3">Delivery Instructions</h4>
                <textarea
                  placeholder="Add instructions for delivery (optional)"
                  value={deliveryInstructions}
                  onChange={(e) => setDeliveryInstructions(e.target.value)}
                  className="w-full px-4 py-3 border border-orange-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none h-20 transition-all duration-200"
                />
              </div>

              {/* Checkout Button */}
              <button
      onClick={handleCheckout}
      className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-4 px-6 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
    >
      Proceed to Checkout
    </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickBiteCart;