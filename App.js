import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { PaperProvider } from 'react-native-paper';
import { StatusBar } from 'expo-status-bar';
import { ThemeProvider } from './theme/ThemeContext';
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import EducationScreen from './screens/EducationScreen';
import ConstructionScreen from './screens/ConstructionScreen';
import MarketplaceScreen from './screens/MarketplaceScreen';
import NewsScreen from './screens/NewsScreen';
import BibleProphecyScreen from './screens/BibleProphecyScreen';
import AccommodationScreen from './screens/AccommodationScreen';
import AdminPanel from './screens/AdminPanel';

const Stack = createStackNavigator();

export default function App() {
  return (
    <ThemeProvider>
      <PaperProvider>
        <NavigationContainer>
          <Stack.Navigator initialRouteName="Login">
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="Education" component={EducationScreen} />
            <Stack.Screen name="Construction" component={ConstructionScreen} />
            <Stack.Screen name="Marketplace" component={MarketplaceScreen} />
            <Stack.Screen name="News" component={NewsScreen} />
            <Stack.Screen name="BibleProphecy" component={BibleProphecyScreen} />
            <Stack.Screen name="Accommodation" component={AccommodationScreen} />
            <Stack.Screen name="Admin" component={AdminPanel} />
          </Stack.Navigator>
          <StatusBar style="auto" />
        </NavigationContainer>
      </PaperProvider>
    </ThemeProvider>
  );
}