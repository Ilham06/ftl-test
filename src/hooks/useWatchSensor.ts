import { NativeModules } from 'react-native';
const { WatchSensors } = NativeModules;

export const useWatchSensors = () => {
  const startHeartRate = (cb: (val: number) => void) => {
    WatchSensors.startHeartRate(cb);
  };

  const startStepCounter = (cb: (val: number) => void) => {
    WatchSensors.startStepCounter(cb);
  };

  const stopSensors = () => {
    WatchSensors.stopSensors();
  };

  const getBattery = (cb: (val: number) => void) => {
    WatchSensors.getBatteryLevel(cb);
  };

  return { startHeartRate, startStepCounter, stopSensors, getBattery };
};
