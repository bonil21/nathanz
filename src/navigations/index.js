import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { useSelector } from 'react-redux';

// Import the two Navigators we just separated
import AuthNav from './AuthNav';
import MainNav from './MainNav';

export default function AppNav() {
  const authData = useSelector(state => state.auth?.data);
  const isAuthenticated = Boolean(
    authData && (authData.token || authData.access_token || authData.accessToken),
  );

  return (
    <NavigationContainer>
      {isAuthenticated ? <MainNav /> : <AuthNav />}
    </NavigationContainer>
  );
}
