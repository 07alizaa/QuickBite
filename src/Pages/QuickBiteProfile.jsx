import React, { useState } from 'react';
import { 
  User, MapPin, Phone, Mail, Edit, Settings, Heart, Clock, 
  Receipt, Star, ArrowRight, Home, CreditCard, Bell, Shield,
  Calendar, Truck, ChevronRight, Plus, Filter
} from 'lucide-react';

const QuickBiteProfile = () => {
  const [activeTab, setActiveTab] = useState('profile');

  const userInfo = {
    name: 'Monkey D Luffy',
    email: 'luffy@email.com',
    phone: '+977-123-456789',
    address: '123 Main Street, Kathmandu, Nepal',
    joinDate: 'January 2024',
    totalOrders: 47,
    totalSpent: 152850,
    favoriteRestaurants: 8,
    profileImage: 'https://i.pinimg.com/736x/0d/98/b2/0d98b2916254548f2c79a57eb8768969.jpg'
  };

  const orderHistory = [
    {
      id: '#QB2024071501',
      date: '2024-07-15',
      time: '2:30 PM',
      restaurant: 'Italian Kitchen',
      items: ['Fettuccine Alfredo', 'Margherita Pizza x2'],
      total: 6997,
      status: 'delivered',
      rating: 5,
      image: 'https://i.pinimg.com/736x/2f/bf/94/2fbf945b871b86e3caa17df393ad8501.jpg'
    },
    {
      id: '#QB2024071401',
      date: '2024-07-14',
      time: '7:45 PM',
      restaurant: 'Spice Garden',
      items: ['Chicken Biryani', 'Garlic Naan', 'Lassi'],
      total: 4250,
      status: 'delivered',
      rating: 4,
      image: 'https://i.pinimg.com/736x/be/04/a8/be04a81dd02f8802bcc92c67cc713a98.jpg'
    },
    {
      id: '#QB2024071301',
      date: '2024-07-13',
      time: '12:15 PM',
      restaurant: 'Burger Palace',
      items: ['Classic Burger', 'Fries', 'Coke'],
      total: 1850,
      status: 'delivered',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=100&h=100&fit=crop'
    },
    {
      id: '#QB2024071201',
      date: '2024-07-12',
      time: '6:20 PM',
      restaurant: 'Sushi Corner',
      items: ['California Roll', 'Salmon Nigiri', 'Miso Soup'],
      total: 3450,
      status: 'delivered',
      rating: 4,
      image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=100&h=100&fit=crop'
    },
    {
      id: '#QB2024071101',
      date: '2024-07-11',
      time: '1:00 PM',
      restaurant: 'Thai Express',
      items: ['Pad Thai', 'Tom Yum Soup', 'Spring Rolls'],
      total: 2890,
      status: 'delivered',
      rating: 5,
      image: 'https://i.pinimg.com/736x/95/75/f7/9575f76121c2904a9ef74528d34719fc.jpg'
    }
  ];

  const favoriteRestaurants = [
    {
      name: 'Italian Kitchen',
      cuisine: 'Italian',
      rating: 4.8,
      orders: 12,
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=150&h=150&fit=crop'
    },
    {
      name: 'Spice Garden',
      cuisine: 'Indian',
      rating: 4.6,
      orders: 8,
      image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=150&h=150&fit=crop'
    },
    {
      name: 'Burger Palace',
      cuisine: 'American',
      rating: 4.7,
      orders: 6,
      image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=150&h=150&fit=crop'
    },
    {
      name: 'Sushi Corner',
      cuisine: 'Japanese',
      rating: 4.9,
      orders: 4,
      image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=150&h=150&fit=crop'
    }
  ];

  const formatPrice = (price) => `Rs. ${price.toLocaleString()}`;

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered': return 'text-green-600 bg-green-100';
      case 'preparing': return 'text-orange-600 bg-orange-100';
      case 'cancelled': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'text-yellow-500 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-50 to-yellow-50 border-b border-orange-200">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">QB</span>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  <span className="text-orange-500">Quick</span> <span className="text-green-500">Bite</span>
                </h1>
                <p className="text-gray-600 text-sm">My Account</p>
              </div>
            </div>
            <button className="bg-white hover:bg-orange-50 text-orange-600 font-semibold py-2 px-4 rounded-2xl transition-all duration-200 border border-orange-200">
              <Home className="w-4 h-4 inline mr-2" />
              Back to Home
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Profile Header */}
        <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-3xl shadow-lg border border-orange-200 p-8 mb-8">
          <div className="flex flex-col md:flex-row items-center space-y-6 md:space-y-0 md:space-x-8">
            <div className="relative">
              <img
                src={userInfo.profileImage}
                alt="Profile"
                className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
              />
              <button className="absolute -bottom-2 -right-2 w-10 h-10 bg-orange-500 hover:bg-orange-600 text-white rounded-full flex items-center justify-center shadow-lg transition-all duration-200">
                <Edit className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">{userInfo.name}</h2>
              <p className="text-gray-600 mb-4">Member since {userInfo.joinDate}</p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white rounded-2xl p-4 border border-orange-200">
                  <div className="text-2xl font-bold text-orange-600">{userInfo.totalOrders}</div>
                  <div className="text-sm text-gray-600">Total Orders</div>
                </div>
                <div className="bg-white rounded-2xl p-4 border border-orange-200">
                  <div className="text-2xl font-bold text-green-600">{formatPrice(userInfo.totalSpent)}</div>
                  <div className="text-sm text-gray-600">Total Spent</div>
                </div>
                <div className="bg-white rounded-2xl p-4 border border-orange-200">
                  <div className="text-2xl font-bold text-purple-600">{userInfo.favoriteRestaurants}</div>
                  <div className="text-sm text-gray-600">Favorites</div>
                </div>
                <div className="bg-white rounded-2xl p-4 border border-orange-200">
                  <div className="text-2xl font-bold text-blue-600">4.8</div>
                  <div className="text-sm text-gray-600">Avg Rating</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-2 mb-8 bg-gradient-to-r from-orange-50 to-yellow-50 p-2 rounded-2xl border border-orange-200">
          {[
            { id: 'profile', label: 'Profile', icon: User },
            { id: 'orders', label: 'Order History', icon: Receipt },
            { id: 'favorites', label: 'Favorites', icon: Heart },
            { id: 'settings', label: 'Settings', icon: Settings }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-semibold transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-white text-orange-600 shadow-md border border-orange-200'
                  : 'text-gray-600 hover:text-orange-600'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'profile' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Personal Information */}
            <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-3xl shadow-lg border border-orange-200 p-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900">Personal Information</h3>
                <button className="bg-orange-500 hover:bg-orange-600 text-white p-2 rounded-xl transition-all duration-200">
                  <Edit className="w-5 h-5" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-orange-600" />
                  <div>
                    <p className="text-sm text-gray-600">Email</p>
                    <p className="font-semibold text-gray-900">{userInfo.email}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-orange-600" />
                  <div>
                    <p className="text-sm text-gray-600">Phone</p>
                    <p className="font-semibold text-gray-900">{userInfo.phone}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-orange-600" />
                  <div>
                    <p className="text-sm text-gray-600">Address</p>
                    <p className="font-semibold text-gray-900">{userInfo.address}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-3xl shadow-lg border border-orange-200 p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h3>
              
              <div className="space-y-4">
                <button className="w-full bg-white hover:bg-orange-50 text-left p-4 rounded-2xl border border-orange-200 transition-all duration-200 group">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <CreditCard className="w-5 h-5 text-orange-600" />
                      <div>
                        <p className="font-semibold text-gray-900">Payment Methods</p>
                        <p className="text-sm text-gray-600">Manage your cards and wallets</p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-orange-600" />
                  </div>
                </button>
                
                <button className="w-full bg-white hover:bg-orange-50 text-left p-4 rounded-2xl border border-orange-200 transition-all duration-200 group">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Bell className="w-5 h-5 text-orange-600" />
                      <div>
                        <p className="font-semibold text-gray-900">Notifications</p>
                        <p className="text-sm text-gray-600">Manage your preferences</p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-orange-600" />
                  </div>
                </button>
                
                <button className="w-full bg-white hover:bg-orange-50 text-left p-4 rounded-2xl border border-orange-200 transition-all duration-200 group">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Shield className="w-5 h-5 text-orange-600" />
                      <div>
                        <p className="font-semibold text-gray-900">Privacy & Security</p>
                        <p className="text-sm text-gray-600">Update your security settings</p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-orange-600" />
                  </div>
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Order History</h3>
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-xl transition-all duration-200 flex items-center space-x-2">
                <Filter className="w-4 h-4" />
                <span>Filter</span>
              </button>
            </div>
            
            <div className="space-y-4">
              {orderHistory.map((order) => (
                <div key={order.id} className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-3xl shadow-lg border border-orange-200 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <img
                        src={order.image}
                        alt="Order"
                        className="w-16 h-16 rounded-xl object-cover"
                      />
                      <div>
                        <h4 className="text-lg font-bold text-gray-900">{order.restaurant}</h4>
                        <p className="text-sm text-gray-600">{order.id}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <Calendar className="w-4 h-4 text-gray-500" />
                          <span className="text-sm text-gray-600">{order.date} at {order.time}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-xl font-bold text-orange-600">{formatPrice(order.total)}</div>
                      <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}>
                        <Truck className="w-4 h-4 mr-1" />
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </div>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <p className="text-gray-600 text-sm mb-2">Items ordered:</p>
                    <p className="text-gray-900 font-medium">{order.items.join(', ')}</p>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-600">Rating:</span>
                      <div className="flex">
                        {renderStars(order.rating)}
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <button className="bg-white hover:bg-orange-50 text-orange-600 font-semibold py-2 px-4 rounded-xl transition-all duration-200 border border-orange-200">
                        Reorder
                      </button>
                      <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-xl transition-all duration-200">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'favorites' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Favorite Restaurants</h3>
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-xl transition-all duration-200 flex items-center space-x-2">
                <Plus className="w-4 h-4" />
                <span>Add More</span>
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {favoriteRestaurants.map((restaurant, index) => (
                <div key={index} className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-3xl shadow-lg border border-orange-200 p-6 hover:shadow-xl transition-all duration-200">
                  <div className="relative mb-4">
                    <img
                      src={restaurant.image}
                      alt={restaurant.name}
                      className="w-full h-32 object-cover rounded-2xl"
                    />
                    <button className="absolute top-2 right-2 w-8 h-8 bg-white bg-opacity-90 rounded-full flex items-center justify-center shadow-md">
                      <Heart className="w-4 h-4 text-red-500 fill-current" />
                    </button>
                  </div>
                  
                  <h4 className="text-lg font-bold text-gray-900 mb-1">{restaurant.name}</h4>
                  <p className="text-sm text-gray-600 mb-3">{restaurant.cuisine} Cuisine</p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="text-sm font-semibold text-gray-900">{restaurant.rating}</span>
                    </div>
                    <span className="text-sm text-gray-600">{restaurant.orders} orders</span>
                  </div>
                  
                  <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-xl transition-all duration-200">
                    Order Now
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-3xl shadow-lg border border-orange-200 p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Account Settings</h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900">Email Notifications</p>
                    <p className="text-sm text-gray-600">Receive order updates via email</p>
                  </div>
                  <button className="w-12 h-6 bg-orange-500 rounded-full relative transition-all duration-200">
                    <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 right-0.5 shadow-md"></div>
                  </button>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900">SMS Notifications</p>
                    <p className="text-sm text-gray-600">Get text messages for order status</p>
                  </div>
                  <button className="w-12 h-6 bg-gray-300 rounded-full relative transition-all duration-200">
                    <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 left-0.5 shadow-md"></div>
                  </button>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900">Push Notifications</p>
                    <p className="text-sm text-gray-600">App notifications on your device</p>
                  </div>
                  <button className="w-12 h-6 bg-orange-500 rounded-full relative transition-all duration-200">
                    <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 right-0.5 shadow-md"></div>
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-3xl shadow-lg border border-orange-200 p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Privacy & Security</h3>
              
              <div className="space-y-4">
                <button className="w-full bg-white hover:bg-orange-50 text-left p-4 rounded-2xl border border-orange-200 transition-all duration-200 group">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-gray-900">Change Password</p>
                      <p className="text-sm text-gray-600">Update your account password</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-orange-600" />
                  </div>
                </button>
                
                <button className="w-full bg-white hover:bg-orange-50 text-left p-4 rounded-2xl border border-orange-200 transition-all duration-200 group">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-gray-900">Two-Factor Authentication</p>
                      <p className="text-sm text-gray-600">Add extra security to your account</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-orange-600" />
                  </div>
                </button>
                
                <button className="w-full bg-white hover:bg-orange-50 text-left p-4 rounded-2xl border border-orange-200 transition-all duration-200 group">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-gray-900">Delete Account</p>
                      <p className="text-sm text-gray-600">Permanently remove your account</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-orange-600" />
                  </div>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuickBiteProfile;