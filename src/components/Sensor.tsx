import React from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';

const { width } = Dimensions.get('window');
const SAFE_MARGIN = 30;

interface SensorCardProps {
  icon: string;
  label: string;
  value: string;
  onPress?: () => void;
}

const SensorCard: React.FC<SensorCardProps> = ({ icon, label, value, onPress }) => (
  <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
    <Text style={styles.icon}>{icon}</Text>
    <Text style={styles.label}>{label}</Text>
    <Text style={styles.value}>{value}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#111',
    borderRadius: 20,
    padding: 16,
    marginVertical: 10,
    width: width - SAFE_MARGIN * 2,
    alignItems: 'center',
  },
  icon: {
    fontSize: 32,
    marginBottom: 4,
  },
  label: {
    fontSize: 14,
    color: '#aaa',
    marginBottom: 2,
  },
  value: {
    fontSize: 18,
    color: '#fff',
    fontWeight: '600',
  },
});

export default SensorCard;
