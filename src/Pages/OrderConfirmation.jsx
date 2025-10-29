import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { CheckCircle, Clock, MapPin, Phone, Receipt, Star, ArrowRight, Home, Truck, CreditCard, Wallet, Banknote } from 'lucide-react';
import logo from '../assets/logo.png'; // Adjust the path as necessary

const OrderConfirmation = () => {
  const location = useLocation();
  const [orderStatus, setOrderStatus] = useState('confirmed');
  const [estimatedTime, setEstimatedTime] = useState(25);

  // Check if we have state from navigation (from checkout page)
  if (!location.state) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-orange-50 to-yellow-50">
        <div className="bg-white p-8 rounded-3xl shadow-lg border border-orange-200 max-w-md text-center">
          <CheckCircle className="w-16 h-16 text-orange-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">No Order Found</h2>
          <p className="text-gray-600 mb-6">Please complete your checkout first</p>
          <button 
            onClick={() => window.location.href = '/'}
            className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-6 rounded-xl"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  // Extract data from checkout page
  const { formData, orderItems, subtotal, deliveryFee, total } = location.state;

  useEffect(() => {
    const timer = setInterval(() => {
      setEstimatedTime((prev) => Math.max(0, prev - 1));
    }, 60000); // Decrease by 1 minute every minute

    return () => clearInterval(timer);
  }, []);

  // Prepare order details from checkout data
  const orderDetails = {
    orderId: `#QB${new Date().getFullYear()}${(new Date().getMonth() + 1).toString().padStart(2, '0')}${new Date().getDate().toString().padStart(2, '0')}${Math.floor(Math.random() * 100).toString().padStart(2, '0')}`,
    totalAmount: total,
    items: orderItems,
    restaurant: 'Italian Kitchen',
    customerInfo: {
      name: formData.fullName,
      phone: formData.phone,
      address: formData.address,
      landmark: formData.landmark || ''
    },
    paymentMethod: formData.paymentMethod === 'card' ? 'Credit Card' : 
                  formData.paymentMethod === 'esewa' ? 'eSewa' : 'Cash on Delivery',
    orderTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  };

  const statusSteps = [
    { id: 'confirmed', label: 'Order Confirmed', icon: CheckCircle, completed: true },
    { id: 'preparing', label: 'Preparing', icon: Clock, completed: orderStatus !== 'confirmed' },
    { id: 'ready', label: 'Ready for Pickup', icon: Receipt, completed: false },
    { id: 'delivered', label: 'Delivered', icon: Truck, completed: false }
  ];

  const formatPrice = (price) => `Rs. ${price.toLocaleString()}`;

  // Payment method icon component
  const PaymentIcon = () => {
    switch(formData.paymentMethod) {
      case 'card':
        return <CreditCard className="w-5 h-5 text-blue-600" />;
      case 'esewa':
        return <Wallet className="w-5 h-5 text-green-600" />;
      case 'cod':
        return <Banknote className="w-5 h-5 text-orange-600" />;
      default:
        return <CreditCard className="w-5 h-5 text-blue-600" />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-50 to-yellow-50 border-b border-orange-200">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">QB</span>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  <span className="text-orange-500">Quick</span> <span className="text-green-500">Bite</span>
                </h1>
                <p className="text-gray-600 text-sm">Order Confirmation</p>
              </div>
            </div>
            <button className="bg-white hover:bg-orange-50 text-orange-600 font-semibold py-2 px-4 rounded-2xl transition-all duration-200 border border-orange-200">
              <Home className="w-4 h-4 inline mr-2" />
              Back to Home
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Success Message */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Order Confirmed!</h2>
          <p className="text-gray-600 text-lg">Thank you for your order. We're preparing your delicious meal.</p>
          <div className="bg-gradient-to-r from-orange-100 to-yellow-100 rounded-2xl p-4 mt-4 inline-block">
            <p className="text-orange-700 font-semibold">Order ID: {orderDetails.orderId}</p>
          </div>
        </div>

        {/* Estimated Time */}
        <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-3xl shadow-lg border border-orange-200 p-8 mb-8">
          <div className="text-center">
            <Clock className="w-12 h-12 text-orange-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Estimated Delivery Time</h3>
            <div className="text-4xl font-bold text-orange-600 mb-2">{estimatedTime} min</div>
            <p className="text-gray-600">Your order will be delivered by {new Date(Date.now() + estimatedTime * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
          </div>
        </div>

        {/* Order Status */}
        <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-3xl shadow-lg border border-orange-200 p-8 mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Order Status</h3>
          <div className="space-y-4">
            {statusSteps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`flex items-center justify-center w-12 h-12 rounded-full transition-all duration-300 ${
                  step.completed
                    ? 'bg-green-500 text-white shadow-lg'
                    : step.id === orderStatus
                    ? 'bg-orange-500 text-white shadow-lg animate-pulse'
                    : 'bg-gray-200 text-gray-400'
                }`}>
                  <step.icon size={20} />
                </div>
                <div className="ml-4 flex-1">
                  <p className={`font-semibold ${step.completed || step.id === orderStatus ? 'text-gray-900' : 'text-gray-400'}`}>
                    {step.label}
                  </p>
                  {step.id === 'confirmed' && step.completed && (
                    <p className="text-sm text-gray-600">Order placed at {orderDetails.orderTime}</p>
                  )}
                </div>
                {step.completed && (
                  <CheckCircle className="w-6 h-6 text-green-500" />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Order Details */}
          <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-3xl shadow-lg border border-orange-200 p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Order Details</h3>
            
            <div className="space-y-4 mb-6">
              {orderDetails.items.map((item) => (
                <div key={item.id} className="flex items-center space-x-4 bg-white rounded-2xl p-4 border border-orange-200">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-xl"
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">{item.name}</h4>
                    <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                  </div>
                  <p className="font-bold text-gray-900">{formatPrice(item.price)}</p>
                </div>
              ))}
            </div>

            <div className="border-t border-orange-200 pt-4">
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-semibold text-gray-900">{formatPrice(orderDetails.totalAmount)}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Delivery Fee</span>
                <span className="font-semibold text-green-600">Free</span>
              </div>
              <div className="flex justify-between text-lg font-bold border-t border-orange-200 pt-2">
                <span className="text-gray-900">Total</span>
                <span className="text-orange-600">{formatPrice(orderDetails.totalAmount)}</span>
              </div>
            </div>
          </div>

          {/* Customer & Restaurant Info */}
          <div className="space-y-6">
            {/* Delivery Information */}
            <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-3xl shadow-lg border border-orange-200 p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Delivery Information</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-orange-600" />
                  <div>
                    <p className="font-semibold text-gray-900">{orderDetails.customerInfo.name}</p>
                    <p className="text-sm text-gray-600">{orderDetails.customerInfo.address}</p>
                    {orderDetails.customerInfo.landmark && (
                      <p className="text-sm text-gray-600">Landmark: {orderDetails.customerInfo.landmark}</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-orange-600" />
                  <p className="text-gray-900">{orderDetails.customerInfo.phone}</p>
                </div>
              </div>
            </div>

            {/* Restaurant Information */}
            <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-3xl shadow-lg border border-orange-200 p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Restaurant</h3>
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg overflow-hidden">
                  <img
                    src={logo}
                    alt="Italian Kitchen Logo"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-gray-900">{orderDetails.restaurant}</h4>
                  <p className="text-sm text-gray-600">Authentic Italian Cuisine</p>
                  <div className="flex items-center mt-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span className="text-sm text-gray-600 ml-2">5.0 (324 reviews)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Information */}
            <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-3xl shadow-lg border border-orange-200 p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Payment Method</h3>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <PaymentIcon />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{orderDetails.paymentMethod}</p>
                  <p className="text-sm text-gray-600">Payment completed</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold py-3 px-8 rounded-2xl transition-all duration-200 shadow-lg hover:shadow-xl">
            Track Order
            <ArrowRight className="w-4 h-4 inline ml-2" />
          </button>
          <button className="bg-white hover:bg-orange-50 text-orange-600 font-semibold py-3 px-8 rounded-2xl transition-all duration-200 border border-orange-200">
            Order Again
          </button>
        </div>

        {/* Footer Note */}
        <div className="mt-8 text-center">
          <p className="text-gray-600 text-sm">
            Need help? Contact us at <span className="text-orange-600 font-semibold">+977-1-234-5678</span> or <span className="text-orange-600 font-semibold">support@quickbite.com</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;