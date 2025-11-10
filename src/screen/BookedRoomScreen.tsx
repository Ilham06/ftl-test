import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import LinearGradient from 'react-native-linear-gradient';
import { useAppSelector } from '../redux/hooks';

// Import DateTimePicker native
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const BookedRoomScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const localBookings = useAppSelector((state) => state.booking.bookings);

  // 🧠 State filter
  const [filters, setFilters] = useState({
    ruangan: '',
    tanggal: '',
  });

  // ⏰ State untuk datepicker
  const [showDatePicker, setShowDatePicker] = useState(false);

  // 🔍 Filter otomatis
  const filteredBookings = useMemo(() => {
    return localBookings.filter((item) => {
      const matchRuangan =
        !filters.ruangan ||
        item.ruangan?.toLowerCase().includes(filters.ruangan.toLowerCase());
      const matchTanggal =
        !filters.tanggal ||
        item.tanggal?.toLowerCase().includes(filters.tanggal.toLowerCase());
      return matchRuangan && matchTanggal;
    });
  }, [filters, localBookings]);

  // 📅 Handle pilih tanggal
  const handleDateChange = (event: DateTimePickerEvent, date?: Date) => {
    console.log('🟢 Raw event:', event);
    console.log('🟢 Raw date:', date);
  
    if (event.type === 'dismissed' || !date) {
      console.log('❌ User cancelled');
      setShowDatePicker(false);
      return;
    }
  
    const selected = new Date(date);
    const formatted = formatDate(selected);
    console.log('✅ Formatted date:', formatted);
    setFilters((prev) => ({ ...prev, tanggal: formatted }));
    setShowDatePicker(false);
  };
  

  const formatDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${day}-${month}-${year}`;
  };
  
  
  console.log(filteredBookings)

  return (
    <LinearGradient
      colors={['#4A90E2', '#007AFF']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      {/* Content */}
      <View style={styles.content}>
        {/* Filter Form */}
        <View style={styles.filterContainer}>
          {/* Ruangan */}
          <View style={styles.inputIconContainer}>
            <TextInput
              placeholder="Ruang Meeting"
              placeholderTextColor="#999"
              style={[styles.input, { flex: 1, marginBottom: 0 }]}
              value={filters.ruangan}
              onChangeText={(t) => setFilters({ ...filters, ruangan: t })}
            />
            <Icon name="search" size={18} color="#777" style={styles.icon} />
          </View>

          {/* Tanggal dengan picker */}
          <TouchableOpacity
            style={styles.inputIconContainer}
            activeOpacity={0.8}
            onPress={() => setShowDatePicker(true)}
          >
            <TextInput
              placeholder="Tanggal Meeting"
              placeholderTextColor="#999"
              style={[styles.input, { flex: 1, marginBottom: 0 }]}
              editable={false}
              value={filters.tanggal}
            />
            <Icon name="calendar" size={18} color="#777" style={styles.icon} />
          </TouchableOpacity>

          {/* DatePicker Native */}
          {showDatePicker && (
           <DateTimePicker
           value={new Date()}
           mode="date"
           display={Platform.OS === 'ios' ? 'spinner' : 'default'}
           onChange={handleDateChange}
           style={{ display: showDatePicker ? 'flex' : 'none' }}
         />
         
         
          )}
        </View>

        {/* Jadwal List */}
        <ScrollView showsVerticalScrollIndicator={false}>
          {filteredBookings.length > 0 ? (
            filteredBookings.map((item, index) => (
              <View key={index} style={styles.meetingCard}>
                <View style={styles.cardLeftBar} />
                <View style={styles.cardContent}>
                  <View>
                    <Text style={styles.meetingTime}>
                      {item.mulai || '08:00'} - {item.selesai || '09:00'}
                    </Text>
                    {item.tanggal ? (
                      <Text style={styles.meetingDate}>{item.tanggal}</Text>
                    ) : null}
                  </View>
                  <Text style={styles.meetingRoom}>
                    {item.ruangan || 'Ruang Meeting'}
                  </Text>
                </View>
              </View>
            ))
          ) : (
            <View style={styles.emptyContainer}>
              <Icon name="calendar" size={45} color="#CCC" />
              <Text style={styles.emptyText}>Tidak ada jadwal yang cocok.</Text>
            </View>
          )}
        </ScrollView>
      </View>
    </LinearGradient>
  );
};

export default BookedRoomScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 24,
  },
  content: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  filterContainer: {
    backgroundColor: '#F9F9F9',
    borderRadius: 16,
    paddingHorizontal: 15,
    paddingVertical: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#EEE',
    marginBottom: 12,
    color: '#1A1A1A',
  },
  inputIconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#EEE',
    marginBottom: 10,
    paddingRight: 10,
  },
  icon: {
    marginLeft: -30,
  },
  meetingCard: {
    backgroundColor: '#F7F8FA',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    elevation: 2,
  },
  cardLeftBar: {
    width: 6,
    backgroundColor: '#007AFF',
    height: '100%',
    borderTopLeftRadius: 12,
    borderBottomLeftRadius: 12,
  },
  cardContent: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  meetingTime: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  meetingDate: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  meetingRoom: {
    fontSize: 14,
    fontWeight: '700',
    color: '#007AFF',
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 80,
  },
  emptyText: {
    fontSize: 14,
    color: '#999',
    marginTop: 10,
  },
});
