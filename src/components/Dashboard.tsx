import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useWatchSensors } from '../hooks/useWatchSensor';
import { RootStackParamList } from '../../App';

type Nav = NativeStackNavigationProp<RootStackParamList>;

const Dashboard: React.FC = () => {
  const { startHeartRate, startStepCounter, stopSensors, getBattery } = useWatchSensors();
  const [hr, setHr] = useState<number>(0);
  const [steps, setSteps] = useState<number>(0);
  const [battery, setBattery] = useState<number>(0);

  const navigation = useNavigation<Nav>();

  useEffect(() => {
    // start heart rate
    startHeartRate((val: number) => setHr(val));
    // start steps
    startStepCounter((val: number) => setSteps(val));
    // start battery interval
    const interval = setInterval(() => {
      getBattery((val: number) => setBattery(val));
    }, 60000); // refresh tiap menit

    // first check
    getBattery((val: number) => setBattery(val));

    return () => {
      stopSensors();
      clearInterval(interval);
    };
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>⌚ Sensor Monitor</Text>
      <ScrollView contentContainerStyle={styles.scroll}>
        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('HeartRateDetail')}>
          <Text style={styles.label}>❤️ Heart Rate</Text>
          <Text style={styles.value}>{hr} bpm</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('StepsDetail')}>
          <Text style={styles.label}>👣 Steps</Text>
          <Text style={styles.value}>{steps}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <Text style={styles.label}>🔋 Battery</Text>
          <Text style={styles.value}>{battery}%</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', padding: 20 },
  header: { color: '#0f0', fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  scroll: { paddingBottom: 40 },
  card: {
    backgroundColor: '#111',
    padding: 16,
    borderRadius: 16,
    marginBottom: 14,
    alignItems: 'center',
  },
  label: { color: '#aaa', fontSize: 14 },
  value: { color: '#fff', fontSize: 22, fontWeight: '600' },
});

export default Dashboard;
