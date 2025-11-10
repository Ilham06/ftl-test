import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import { useNavigation } from '@react-navigation/native';

// 🧩 Import halaman
import Dashboard from '../components/Dashboard';
import HeartRateDetail from '../screen/HeartRateDetail';
import StepsDetail from '../screen/StepDetail';
import WelcomeScreen from '../screen/WellcomeScreen';
import LoginScreen from '../screen/LoginScreen';
import HomeScreen from '../screen/HomeScreen';
import BookingScreen from '../screen/BookingScreen';
import BookedRoomScreen from '../screen/BookedRoomScreen';

// 📘 Tipe navigasi global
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

// 🔹 Custom BackButton ke Home
const BackToHomeButton = () => {
  const navigation = useNavigation<any>();
  return (
    <TouchableOpacity onPress={() => navigation.navigate('Home')}>
      <Icon name="arrow-left" size={22} color="#007AFF" style={{marginRight: 10}} />
    </TouchableOpacity>
  );
};

const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Welcome"
        screenOptions={{
          headerShown: false,
        }}
      >
        {/* Auth Flow */}
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />

        {/* Main Flow */}
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen
          name="Booking"
          component={BookingScreen}
          options={{
            headerShown: true,
            title: 'Booking Meeting',
            headerLeft: () => <BackToHomeButton />, // ⬅️ override di sini
          }}
        />
        <Stack.Screen
          name="BookedRoom"
          component={BookedRoomScreen}
          options={{
            headerShown: true,
            title: 'Jadwal Meeting',
            headerLeft: () => <BackToHomeButton />, // ⬅️ sama di sini
          }}
        />

        {/* Extra Screens */}
        <Stack.Screen name="Dashboard" component={Dashboard} />
        <Stack.Screen name="HeartRateDetail" component={HeartRateDetail} />
        <Stack.Screen name="StepsDetail" component={StepsDetail} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
