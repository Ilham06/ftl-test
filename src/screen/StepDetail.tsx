import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useWatchSensors } from '../hooks/useWatchSensor';

const StepsDetail: React.FC = () => {
  const { startStepCounter, stopSensors } = useWatchSensors();
  const [steps, setSteps] = useState<number>(0);
  const [history, setHistory] = useState<number[]>([]);

  useEffect(() => {
    startStepCounter((val: number) => {
      setSteps(val);

      // simpan history untuk grafik sederhana
      setHistory((prev) => {
        const updated = [...prev, val];
        return updated.length > 20 ? updated.slice(-20) : updated;
      });
    });

    return () => {
      stopSensors();
    };
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>👣 Steps</Text>
      <Text style={styles.value}>{steps}</Text>

      {/* Grafik sederhana */}
      <View style={styles.graph}>
        {history.map((val, idx) => (
          <View
            key={idx}
            style={[
              styles.bar,
              {
                height: Math.min(100, val % 100), // tampilkan hanya perubahan relatif
                backgroundColor: idx === history.length - 1 ? '#0f0' : '#555',
              },
            ]}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { color: '#0f0', fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  value: { color: '#fff', fontSize: 32, marginVertical: 12 },
  graph: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 100,
    width: '100%',
    justifyContent: 'space-between',
    marginTop: 20,
    paddingHorizontal: 10,
  },
  bar: {
    width: 8,
    borderRadius: 4,
  },
});

export default StepsDetail;
