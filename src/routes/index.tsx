import React from 'react';
import { Routes, Route } from 'react-router-dom';

import { useAuth } from '../hooks/auth';

import RoutesPublic from './RoutesPublic';
import RoutesPrivate from './RoutesPrivate';

import SignIn from '../pages/SignIn';

import Home from '../pages/Home';
import Profile from '../pages/Profile';
import User from '../pages/User';

import NotFound from '../pages/NotFound';

const AppRoutes: React.FC = () => {
  const { user } = useAuth();

  return (
    <Routes>
      <Route element={<RoutesPublic isSignin={!!user} />}>
        <Route path="/" element={<SignIn />} />
      </Route>

      <Route element={<RoutesPrivate isSignin={!!user} />}>
        <Route path="/home" element={<Home />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/user/:id" element={<User />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
