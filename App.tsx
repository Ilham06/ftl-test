import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Dashboard from './src/components/Dashboard';
import HeartRateDetail from './src/screen/HeartRateDetail';
import StepsDetail from './src/screen/StepDetail';

export type RootStackParamList = {
  Dashboard: undefined;
  HeartRateDetail: undefined;
  StepsDetail: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const App: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Dashboard" component={Dashboard} />
        <Stack.Screen name="HeartRateDetail" component={HeartRateDetail} />
        <Stack.Screen name="StepsDetail" component={StepsDetail} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
