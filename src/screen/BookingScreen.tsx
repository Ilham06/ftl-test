import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Feather';
import DateTimePicker from '@react-native-community/datetimepicker';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import LinearGradient from 'react-native-linear-gradient';
import { useAppDispatch } from '../redux/hooks';
import { addBooking } from '../redux/slices/booking';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const BookingScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const dispatch = useAppDispatch();

  const [form, setForm] = useState({
    divisi: '',
    ruangan: '',
    tanggal: '',
    mulai: '',
    selesai: '',
    peserta: '',
  });

  // date/time picker visibility
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showStartTimePicker, setShowStartTimePicker] = useState(false);
  const [showEndTimePicker, setShowEndTimePicker] = useState(false);

  const handleChange = (key: string, value: string) => {
    setForm({ ...form, [key]: value });
  };

  const handleSubmit = () => {
    if (!form.divisi || !form.ruangan || !form.tanggal) {
      Alert.alert('Peringatan', 'Mohon isi semua field utama.');
      return;
    }

    dispatch(addBooking(form));
    Alert.alert('Sukses', 'Booking berhasil disimpan!');
    navigation.navigate('BookedRoom');
  };

  const formatDate = (date: Date) => {
    return `${date.getDate().toString().padStart(2, '0')}-${(date.getMonth() + 1)
      .toString()
      .padStart(2, '0')}-${date.getFullYear()}`;
  };

  const formatTime = (date: Date) => {
    return `${date.getHours().toString().padStart(2, '0')}:${date
      .getMinutes()
      .toString()
      .padStart(2, '0')}`;
  };

  return (
    <LinearGradient
      colors={['#4A90E2', '#007AFF']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <View style={styles.formContainer}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 60 }}
        >
          <TextInput
            placeholder="Divisi"
            placeholderTextColor="#777"
            style={styles.input}
            value={form.divisi}
            onChangeText={(t) => handleChange('divisi', t)}
          />

          <TextInput
            placeholder="Ruang Meeting"
            placeholderTextColor="#777"
            style={styles.input}
            value={form.ruangan}
            onChangeText={(t) => handleChange('ruangan', t)}
          />

          {/* Input tanggal */}
          <TouchableOpacity
            style={styles.inputIconContainer}
            onPress={() => setShowDatePicker(true)}
            activeOpacity={0.8}
          >
            <TextInput
              placeholder="Tanggal Meeting"
              placeholderTextColor="#777"
              style={[styles.input, { flex: 1, marginBottom: 0 }]}
              editable={false}
              value={form.tanggal}
            />
            <Icon name="calendar" size={18} color="#777" style={styles.icon} />
          </TouchableOpacity>

          {/* Input waktu mulai */}
          <TouchableOpacity
            style={styles.inputIconContainer}
            onPress={() => setShowStartTimePicker(true)}
            activeOpacity={0.8}
          >
            <TextInput
              placeholder="Waktu Mulai Meeting"
              placeholderTextColor="#777"
              style={[styles.input, { flex: 1, marginBottom: 0 }]}
              editable={false}
              value={form.mulai}
            />
            <Icon name="clock" size={18} color="#777" style={styles.icon} />
          </TouchableOpacity>

          {/* Input waktu selesai */}
          <TouchableOpacity
            style={styles.inputIconContainer}
            onPress={() => setShowEndTimePicker(true)}
            activeOpacity={0.8}
          >
            <TextInput
              placeholder="Waktu Selesai Meeting"
              placeholderTextColor="#777"
              style={[styles.input, { flex: 1, marginBottom: 0 }]}
              editable={false}
              value={form.selesai}
            />
            <Icon name="clock" size={18} color="#777" style={styles.icon} />
          </TouchableOpacity>

          <TextInput
            placeholder="Jumlah Peserta"
            placeholderTextColor="#777"
            style={styles.input}
            keyboardType="numeric"
            value={form.peserta}
            onChangeText={(t) => handleChange('peserta', t)}
          />

          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <Text style={styles.submitText}>Submit</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Pickers */}
      {showDatePicker && (
        <DateTimePicker
          value={new Date()}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={(_, date) => {
            setShowDatePicker(false);
            if (date) handleChange('tanggal', formatDate(date));
          }}
        />
      )}

      {showStartTimePicker && (
        <DateTimePicker
          value={new Date()}
          mode="time"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={(_, date) => {
            setShowStartTimePicker(false);
            if (date) handleChange('mulai', formatTime(date));
          }}
        />
      )}

      {showEndTimePicker && (
        <DateTimePicker
          value={new Date()}
          mode="time"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={(_, date) => {
            setShowEndTimePicker(false);
            if (date) handleChange('selesai', formatTime(date));
          }}
        />
      )}
    </LinearGradient>
  );
};

export default BookingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 24,
  },
  formContainer: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    paddingHorizontal: 20,
    paddingTop: 25,
  },
  input: {
    backgroundColor: '#FAFAFA',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 13,
    fontSize: 15,
    borderWidth: 1,
    borderColor: '#EEE',
    marginBottom: 15,
    color: '#1A1A1A',
  },
  inputIconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FAFAFA',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EEE',
    marginBottom: 15,
    paddingRight: 10,
  },
  icon: {
    marginLeft: -30,
  },
  submitButton: {
    backgroundColor: '#007AFF',
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 10,
  },
  submitText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
