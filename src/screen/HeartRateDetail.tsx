import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useWatchSensors } from '../hooks/useWatchSensor';

const MAX_POINTS = 20; // simpan 20 titik data terakhir

const HeartRateDetail: React.FC = () => {
  const { startHeartRate, stopSensors } = useWatchSensors();
  const [hr, setHr] = useState<number>(0);
  const [measuring, setMeasuring] = useState<boolean>(true);
  const [history, setHistory] = useState<number[]>([]);

  useEffect(() => {
    startHeartRate((val: number) => {
      setHr(val);
      if (val > 0) {
        setMeasuring(false);
        setHistory((prev) => {
          const updated = [...prev, val];
          return updated.length > MAX_POINTS ? updated.slice(-MAX_POINTS) : updated;
        });
      } else {
        setMeasuring(true);
      }
    });

    return () => {
      stopSensors();
    };
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>❤️ Heart Rate</Text>

      {measuring ? (
        <View style={styles.measureBox}>
          <ActivityIndicator size="large" color="#0f0" />
          <Text style={styles.measureText}>Measuring...</Text>
        </View>
      ) : (
        <>
          <Text style={styles.value}>{hr} bpm</Text>

          {/* Grafik sederhana */}
          <View style={styles.graph}>
            {history.map((val, idx) => (
              <View
                key={idx}
                style={[
                  styles.bar,
                  { height: Math.min(100, val), backgroundColor: idx === history.length - 1 ? '#0f0' : '#555' },
                ]}
              />
            ))}
          </View>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { color: '#0f0', fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  measureBox: { alignItems: 'center' },
  measureText: { color: '#aaa', fontSize: 16, marginTop: 10 },
  value: { color: '#fff', fontSize: 48, fontWeight: '600', marginBottom: 20 },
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

export default HeartRateDetail;
