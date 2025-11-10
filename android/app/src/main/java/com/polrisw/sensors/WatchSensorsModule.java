package com.polrisw.sensors;

import android.content.Intent;
import android.content.IntentFilter;
import android.os.BatteryManager;
import android.content.Context;
import android.hardware.Sensor;
import android.hardware.SensorEvent;
import android.hardware.SensorEventListener;
import android.hardware.SensorManager;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.Callback;

public class WatchSensorsModule extends ReactContextBaseJavaModule implements SensorEventListener {
    private final ReactApplicationContext reactContext;
    private final SensorManager sensorManager;
    private Sensor heartRateSensor;
    private Sensor stepSensor;
    private Callback heartRateCallback;
    private Callback stepCallback;

    public WatchSensorsModule(ReactApplicationContext context) {
        super(context);
        this.reactContext = context;
        sensorManager = (SensorManager) context.getSystemService(Context.SENSOR_SERVICE);

        if (sensorManager != null) {
            heartRateSensor = sensorManager.getDefaultSensor(Sensor.TYPE_HEART_RATE);
            stepSensor = sensorManager.getDefaultSensor(Sensor.TYPE_STEP_COUNTER);
        }
    }

    @Override
    public String getName() {
        return "WatchSensors";
    }

    @ReactMethod
    public void startHeartRate(Callback callback) {
        this.heartRateCallback = callback;
        if (heartRateSensor != null) {
            sensorManager.registerListener(this, heartRateSensor, SensorManager.SENSOR_DELAY_NORMAL);
        }
    }

    @ReactMethod
    public void startStepCounter(Callback callback) {
        this.stepCallback = callback;
        if (stepSensor != null) {
            sensorManager.registerListener(this, stepSensor, SensorManager.SENSOR_DELAY_NORMAL);
        }
    }

    @ReactMethod
    public void stopSensors() {
        sensorManager.unregisterListener(this);
    }

    @ReactMethod
    public void getBatteryLevel(Callback callback) {
        IntentFilter ifilter = new IntentFilter(Intent.ACTION_BATTERY_CHANGED);
        Intent batteryStatus = reactContext.registerReceiver(null, ifilter);

        int level = batteryStatus != null ? batteryStatus.getIntExtra(BatteryManager.EXTRA_LEVEL, -1) : -1;
        int scale = batteryStatus != null ? batteryStatus.getIntExtra(BatteryManager.EXTRA_SCALE, -1) : -1;

        float batteryPct = level / (float) scale * 100f;
        callback.invoke((int) batteryPct);
    }

    @Override
    public void onSensorChanged(android.hardware.SensorEvent event) {
        if (event.sensor.getType() == Sensor.TYPE_HEART_RATE && heartRateCallback != null) {
            heartRateCallback.invoke((int) event.values[0]);
        }
        if (event.sensor.getType() == Sensor.TYPE_STEP_COUNTER && stepCallback != null) {
            stepCallback.invoke((int) event.values[0]);
        }
    }

    @Override
    public void onAccuracyChanged(Sensor sensor, int accuracy) { }
}
