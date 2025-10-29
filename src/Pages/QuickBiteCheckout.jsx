import React, { useState } from 'react';
import { ArrowLeft, MapPin, Phone, CreditCard, Wallet, Clock, Shield, CheckCircle, Banknote } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const QuickBiteCheckout = () => {
  const navigate = useNavigate();
  // State to manage active step and form data
  const [activeStep, setActiveStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    landmark: '',
    paymentMethod: 'card',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    nameOnCard: ''
  });

  const orderItems = [
    {
      id: 1,
      name: 'Fettuccine Alfredo',
      quantity: 1,
      price: 2999,
      image: 'https://i.pinimg.com/736x/2f/bf/94/2fbf945b871b86e3caa17df393ad8501.jpg'
    },
    {
      id: 2,
      name: 'Margherita Pizza',
      quantity: 2,
      price: 1999,
      image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=300&h=200&fit=crop'
    }
  ];

  const subtotal = 6997;
  const deliveryFee = 0;
  const total = subtotal + deliveryFee;

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const formatPrice = (price) => `Rs. ${price.toLocaleString()}`;

  const steps = [
    { id: 1, title: 'Delivery Info', icon: MapPin },
    { id: 2, title: 'Payment', icon: CreditCard }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-50 to-yellow-50 border-b border-orange-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button className="w-10 h-10 bg-white hover:bg-orange-100 rounded-full flex items-center justify-center transition-all duration-200 shadow-md">
                <ArrowLeft size={20} className="text-orange-600" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  <span className="text-orange-500">Quick</span> <span className="text-green-500">Bite</span>
                </h1>
                <p className="text-gray-600 text-sm">Secure Checkout</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-green-500" />
              <span className="text-sm text-gray-600">SSL Secured</span>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center justify-center mb-8">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-300 ${
                activeStep >= step.id 
                  ? 'bg-orange-500 border-orange-500 text-white' 
                  : 'bg-white border-gray-300 text-gray-400'
              }`}>
                <step.icon size={20} />
              </div>
              <div className="ml-3">
                <p className={`text-sm font-medium ${activeStep >= step.id ? 'text-orange-600' : 'text-gray-400'}`}>
                  Step {step.id}
                </p>
                <p className={`text-xs ${activeStep >= step.id ? 'text-gray-900' : 'text-gray-400'}`}>
                  {step.title}
                </p>
              </div>
              {index < steps.length - 1 && (
                <div className={`w-16 h-0.5 mx-4 ${activeStep > step.id ? 'bg-orange-500' : 'bg-gray-300'}`} />
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-7">
            {/* Delivery Information */}
            {activeStep === 1 && (
              <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-3xl shadow-lg border border-orange-200 p-8 animate-fadeIn">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Delivery Information</h2>
                
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-orange-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all duration-200"
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-orange-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all duration-200"
                        placeholder="+977-123-456789"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-orange-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all duration-200"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Delivery Address</label>
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      rows="3"
                      className="w-full px-4 py-3 border border-orange-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all duration-200 resize-none"
                      placeholder="Enter your complete delivery address"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Landmark (Optional)</label>
                    <input
                      type="text"
                      name="landmark"
                      value={formData.landmark}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-orange-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all duration-200"
                      placeholder="Near temple, school, etc."
                    />
                  </div>

                  <div className="bg-white rounded-2xl p-6 border border-orange-200">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Delivery Time</h3>
                    <div className="flex items-center space-x-3 text-green-600">
                      <Clock size={20} />
                      <span className="font-semibold">25-35 minutes</span>
                      <span className="text-sm text-gray-600">• Standard Delivery (Free)</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setActiveStep(2)}
                  className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-4 px-6 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg mt-8"
                >
                  Continue to Payment
                </button>
              </div>
            )}

            {/* Payment Information */}
            {activeStep === 2 && (
              <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-3xl shadow-lg border border-orange-200 p-8 animate-fadeIn">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Payment Method</h2>
                
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div
                      className={`p-6 rounded-2xl border-2 cursor-pointer transition-all duration-200 ${
                        formData.paymentMethod === 'card'
                          ? 'bg-white border-orange-300 shadow-lg'
                          : 'bg-white border-gray-200 hover:border-orange-200'
                      }`}
                      onClick={() => setFormData({ ...formData, paymentMethod: 'card' })}
                    >
                      <div className="flex items-center space-x-3">
                        <CreditCard className="w-6 h-6 text-orange-600" />
                        <div>
                          <p className="font-semibold text-gray-900">Credit/Debit Card</p>
                          <p className="text-sm text-gray-600">Visa, Mastercard, etc.</p>
                        </div>
                      </div>
                    </div>
                    <div
                      className={`p-6 rounded-2xl border-2 cursor-pointer transition-all duration-200 ${
                        formData.paymentMethod === 'esewa'
                          ? 'bg-white border-orange-300 shadow-lg'
                          : 'bg-white border-gray-200 hover:border-orange-200'
                      }`}
                      onClick={() => setFormData({ ...formData, paymentMethod: 'esewa' })}
                    >
                      <div className="flex items-center space-x-3">
                        <Wallet className="w-6 h-6 text-green-600" />
                        <div>
                          <p className="font-semibold text-gray-900">eSewa</p>
                          <p className="text-sm text-gray-600">Digital wallet</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 gap-4">
                    <div
                      className={`p-6 rounded-2xl border-2 cursor-pointer transition-all duration-200 ${
                        formData.paymentMethod === 'cod'
                          ? 'bg-white border-orange-300 shadow-lg'
                          : 'bg-white border-gray-200 hover:border-orange-200'
                      }`}
                      onClick={() => setFormData({ ...formData, paymentMethod: 'cod' })}
                    >
                      <div className="flex items-center space-x-3">
                        <Banknote className="w-6 h-6 text-blue-600" />
                        <div>
                          <p className="font-semibold text-gray-900">Cash on Delivery</p>
                          <p className="text-sm text-gray-600">Pay when delivered</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {formData.paymentMethod === 'card' && (
                    <div className="bg-white rounded-2xl p-6 border border-orange-200 space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Card Number</label>
                        <input
                          type="text"
                          name="cardNumber"
                          value={formData.cardNumber}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-orange-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all duration-200"
                          placeholder="1234 5678 9012 3456"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date</label>
                          <input
                            type="text"
                            name="expiryDate"
                            value={formData.expiryDate}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-orange-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all duration-200"
                            placeholder="MM/YY"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">CVV</label>
                          <input
                            type="text"
                            name="cvv"
                            value={formData.cvv}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-orange-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all duration-200"
                            placeholder="123"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Name on Card</label>
                        <input
                          type="text"
                          name="nameOnCard"
                          value={formData.nameOnCard}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-orange-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all duration-200"
                          placeholder="John Doe"
                        />
                      </div>
                    </div>
                  )}

                  {formData.paymentMethod === 'esewa' && (
                    <div className="bg-white rounded-2xl p-6 border border-orange-200">
                      <div className="text-center">
                        <Wallet className="w-12 h-12 text-green-600 mx-auto mb-4" />
                        <p className="text-lg font-semibold text-gray-900 mb-2">Pay with eSewa</p>
                        <p className="text-sm text-gray-600">You will be redirected to eSewa to complete your payment</p>
                      </div>
                    </div>
                  )}

                  {formData.paymentMethod === 'cod' && (
                    <div className="bg-white rounded-2xl p-6 border border-orange-200">
                      <div className="text-center">
                        <Banknote className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                        <p className="text-lg font-semibold text-gray-900 mb-2">Cash on Delivery</p>
                        <p className="text-sm text-gray-600">Pay with cash when your order arrives at your doorstep</p>
                        <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                          <p className="text-sm text-blue-800">
                            <strong>Note:</strong> Please keep the exact amount ready for smooth delivery
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex space-x-4 mt-8">
                  <button
                    onClick={() => setActiveStep(1)}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-4 px-6 rounded-2xl transition-all duration-200"
                  >
                    Back
                  </button>
                  <button
                  onClick={() => {
                  navigate('/confirmation', {
                   state: {
                  formData,
                  orderItems,
                  subtotal,
                  deliveryFee,
                  total
                }
              });
            }}
                    className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-4 px-6 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg"
                  >
                    Place Order
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary - Extra Large Size */}
          <div className="lg:col-span-5">
            <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-3xl shadow-xl border-2 border-orange-200 p-8 sticky top-32 h-fit">
              <h3 className="text-2xl font-bold text-gray-900 mb-8">Your Order</h3>
              
              <div className="space-y-8 mb-8">
                {orderItems.map((item) => (
                  <div key={item.id} className="flex items-center space-x-6">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 object-cover rounded-xl shadow-lg"
                    />
                    <div className="flex-1">
                      <p className="font-bold text-gray-900 text-xl">{item.name}</p>
                      <p className="text-base text-gray-600 mt-2">Quantity: {item.quantity}</p>
                    </div>
                    <p className="font-bold text-gray-900 text-xl">{formatPrice(item.price)}</p>
                  </div>
                ))}
              </div>

              <div className="border-t-2 border-orange-200 pt-8 space-y-6">
                <div className="flex justify-between text-xl">
                  <span className="text-gray-700">Subtotal</span>
                  <span className="font-bold text-gray-900">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-xl">
                  <span className="text-gray-700">Delivery Fee</span>
                  <span className="font-bold text-green-600">Free</span>
                </div>
                <div className="flex justify-between text-2xl font-bold border-t-2 border-orange-200 pt-6 mt-6">
                  <span className="text-gray-900">Total Amount</span>
                  <span className="text-orange-600">{formatPrice(total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
      `}</style>
    </div>
  );
};

export default QuickBiteCheckout;