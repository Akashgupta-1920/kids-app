import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import AnimalGameScreen from '../screens/AnimalGameScreen';
import ResultScreen from '../screens/ResultScreen';

const Stack = createNativeStackNavigator();

/**
 * App Navigator Component
 * Manages navigation between screens
 * Uses native stack navigator for smooth transitions
 */
const AppNavigator = () => {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
                animation: 'fade',
                contentStyle: { backgroundColor: '#F8F9FA' },
            }}
        >
            <Stack.Screen
                name="Home"
                component={HomeScreen}
                options={{ gestureEnabled: false }}
            />
            <Stack.Screen
                name="AnimalGame"
                component={AnimalGameScreen}
                options={{ gestureEnabled: false }}
            />
            <Stack.Screen
                name="Result"
                component={ResultScreen}
                options={{ gestureEnabled: false }}
            />
        </Stack.Navigator>
    );
};

export default AppNavigator;