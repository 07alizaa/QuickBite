import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import QuickBiteCart from './Pages/QuickBiteCart';
import QuickBiteCheckout from './Pages/QuickBiteCheckout';
import QuickBiteConfirmation from './Pages/OrderConfirmation';
import QuickBiteProfile from './Pages/QuickBiteProfile';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<QuickBiteCart />} />
        <Route path="/checkout" element={<QuickBiteCheckout />} />
        <Route path="/confirmation" element={<QuickBiteConfirmation />} />
        <Route path="/profile" element={<QuickBiteProfile />} />
      </Routes>
    </Router>
  );
};

export default App;
