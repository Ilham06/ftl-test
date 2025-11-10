import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { fetchMeetings } from '../redux/slices/schedule';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import Icon from 'react-native-vector-icons/Feather';
import { logout } from '../redux/slices/auth';
import { persistor } from '../redux/store';

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const dispatch = useAppDispatch();

  const { data, loading } = useAppSelector((state) => state.schedule);
  const { userEmail } = useAppSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchMeetings());
  }, [dispatch]);

  const handleLogout = () => {
    Alert.alert('Konfirmasi Logout', 'Apakah Anda yakin ingin keluar?', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          dispatch(logout());
          await persistor.purge(); // bersihkan redux-persist
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
        },
      },
    ]);
  };

  const renderMeetingCard = ({
    waktu_mulai,
    waktu_selesai,
    nama_ruangan,
  }: {
    waktu_mulai: string;
    waktu_selesai: string;
    nama_ruangan: string;
  }) => (
    <LinearGradient
      colors={['#ffffff', '#f3f6ff']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.card}
    >
      <Text style={styles.time}>
        {waktu_mulai} - {waktu_selesai}
      </Text>
      <Text style={styles.room}>{nama_ruangan}</Text>
    </LinearGradient>
  );

  return (
    <LinearGradient
      colors={['#4A90E2', '#007AFF']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {userEmail ? userEmail.charAt(0).toUpperCase() : 'U'}
            </Text>
          </View>
          <View>
            <Text style={styles.name}>{userEmail || 'User'}</Text>
            <Text style={styles.role}>Web Developer</Text>
          </View>
        </View>

        {/* Tombol Logout */}
        <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
          <Icon name="log-out" size={22} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Title */}
      <Text style={styles.sectionTitle}>Jadwal Ruang Meeting Hari Ini</Text>

      {/* List */}
      <View style={styles.listContainer}>
        {loading ? (
          <ActivityIndicator color="#007AFF" style={{ marginTop: 20 }} />
        ) : (
          <FlatList
            data={data}
            renderItem={({ item }) => renderMeetingCard(item)}
            keyExtractor={(_, index) => index.toString()}
            contentContainerStyle={{ gap: 12, paddingBottom: 20 }}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('BookedRoom')}>
          <Text style={[styles.navIcon, styles.activeIcon]}>📅</Text>
          <Text style={styles.navLabel}>Jadwal</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Booking')}>
          <Text style={styles.navIcon}>✏️</Text>
          <Text style={styles.navLabel}>Booking</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 35,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255,255,255,0.25)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
    borderWidth: 2,
    borderColor: '#fff',
  },
  avatarText: {
    fontSize: 28,
    color: '#fff',
    fontWeight: '700',
  },
  logoutButton: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    padding: 10,
    borderRadius: 8,
  },
  name: {
    fontSize: 20,
    color: '#fff',
    fontWeight: '700',
  },
  role: {
    fontSize: 15,
    color: '#e3e9ff',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 15,
  },
  listContainer: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 16,
    padding: 16,
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 18,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  time: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  room: {
    fontSize: 14,
    fontWeight: '500',
    color: '#4b4b4b',
    marginTop: 4,
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 0.6,
    borderColor: '#DDD',
    paddingVertical: 14,
    marginTop: 10,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
  },
  navItem: {
    alignItems: 'center',
  },
  navIcon: {
    fontSize: 22,
    color: '#8E8E93',
  },
  navLabel: {
    fontSize: 13,
    color: '#8E8E93',
    marginTop: 3,
  },
  activeIcon: {
    color: '#007AFF',
  },
});
