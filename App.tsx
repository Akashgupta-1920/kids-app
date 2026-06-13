import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'react-native';
import AppNavigator from './src/navigations/AppNavigator';

/**
 * Main App Component
 * Wraps the entire application with NavigationContainer
 * and sets up the status bar
 */
const App = () => {
  return (
    <NavigationContainer>
      <StatusBar barStyle="light-content" backgroundColor="#6C63FF" />
      <AppNavigator />
    </NavigationContainer>
  );
};

export default App;