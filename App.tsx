import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// 🧩 Import halaman yang sudah ada
import Dashboard from './src/components/Dashboard';
import HeartRateDetail from './src/screen/HeartRateDetail';
import StepsDetail from './src/screen/StepDetail';

// 🆕 Import halaman baru
import WelcomeScreen from './src/screen/WellcomeScreen';
import LoginScreen from './src/screen/LoginScreen';

export type RootStackParamList = {
  Welcome: undefined;
  Login: undefined;
  Dashboard: undefined;
  HeartRateDetail: undefined;
  StepsDetail: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const App: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Welcome"
        screenOptions={{ headerShown: false }}
      >
        {/* 🆕 Halaman baru */}
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
