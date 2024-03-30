import React from 'react';
import { Routes, Route } from 'react-router-dom';

import SignIn from '../pages/SignIn';
import Home from '../pages/Home';
import User from '../pages/User';

const AppRoutes: React.FC = () => (
  <Routes>
    <Route path="/login" element={<SignIn />} />
    <Route path="/" element={<Home />} />
    <Route path="/user/:id" element={<User />} />
  </Routes>
);

export default AppRoutes;
