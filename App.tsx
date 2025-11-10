import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './src/redux/store';

// 🧩 Import halaman yang sudah ada
import Dashboard from './src/components/Dashboard';
import HeartRateDetail from './src/screen/HeartRateDetail';
import StepsDetail from './src/screen/StepDetail';

// 🆕 Import halaman baru
import WelcomeScreen from './src/screen/WellcomeScreen';
import LoginScreen from './src/screen/LoginScreen';
import HomeScreen from './src/screen/HomeScreen';
import BookingScreen from './src/screen/BookingScreen';
import BookedRoomScreen from './src/screen/BookedRoomScreen';

export type RootStackParamList = {
  Welcome: undefined;
  Login: undefined;
  Dashboard: undefined;
  HeartRateDetail: undefined;
  StepsDetail: undefined;
  Home: undefined;
  Booking: undefined;
  BookedRoom: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName="Welcome"
            screenOptions={{ headerShown: false }}
          >
            {/* 🆕 Halaman baru */}
            <Stack.Screen name="Welcome" component={WelcomeScreen} />
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="Booking" component={BookingScreen} options={{headerShown: true}} />
            <Stack.Screen name="BookedRoom" component={BookedRoomScreen} options={{headerShown: true}} />

            {/* 🧭 Halaman existing */}
            <Stack.Screen name="Dashboard" component={Dashboard} />
            <Stack.Screen name="HeartRateDetail" component={HeartRateDetail} />
            <Stack.Screen name="StepsDetail" component={StepsDetail} />
          </Stack.Navigator>
        </NavigationContainer>
      </PersistGate>
    </Provider>
  );
};

export default App;
