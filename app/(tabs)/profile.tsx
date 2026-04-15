import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Platform,
  StatusBar as RNStatusBar,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { getPartnerProfile, partnerLogout } from '../../src/api/auth/authApi';
import { useAuthStore } from '../../src/api/auth/useAuthStore';

const STATUS_BAR_HEIGHT = Platform.OS === 'android' ? (RNStatusBar.currentHeight ?? 0) : 0;
const BRAND_BLUE = '#0767B6';

const MENU_ITEMS = [
  { id: '1', icon: 'wallet-outline', label: 'Payment Details' },
  { id: '2', icon: 'business-outline', label: 'Service Apartments' },
  { id: '3', icon: 'construct-outline', label: 'Inventory' },
  { id: '4', icon: 'shield-outline', label: 'Insurance' },
  { id: '5', icon: 'help-buoy-outline', label: 'Grievances' },
  { id: '6', icon: 'happy-outline', label: 'Rate Us' },
];

export default function ProfileScreen() {
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);
  const [profileData, setProfileData] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await getPartnerProfile();
      if (response.status) {
        setProfileData(response.data);
      }
    } catch (error) {
      console.error('Failed to fetch profile:', error);
      Alert.alert('Error', 'Unable to fetch profile information');
    } finally {
      setLoading(false);
    }
  };

  const performLogout = async () => {
    try {
      await partnerLogout();
    } catch (error) {
      console.error('Logout API failed:', error);
    } finally {
      logout();
      router.replace('/login');
    }
  };

  const handleLogout = () => {
    if (Platform.OS === 'web') {
      const confirmed = window.confirm('Are you sure you want to logout?');
      if (confirmed) {
        performLogout();
      }
    } else {
      Alert.alert(
        'Logout',
        'Are you sure you want to logout?',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Logout',
            style: 'destructive',
            onPress: performLogout,
          },
        ]
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      {/* Brand Header */}
      <View style={styles.header}>
        <View style={styles.headerInner}>
          <TouchableOpacity
            style={styles.backBtn}
            activeOpacity={0.7}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={20} color="#000" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>My Profile</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Profile Info Section */}
        <View style={styles.profileInfoSection}>
          {loading ? (
            <View style={{ height: 150, justifyContent: 'center' }}>
              <ActivityIndicator size="large" color={BRAND_BLUE} />
            </View>
          ) : (
            <>
              <View style={styles.profileInfoContent}>
                <View style={styles.avatarWrapper}>
                  <Image
                    source={{
                      uri: profileData?.profile?.photo?.startsWith('blob:')
                        ? 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=150&auto=format&fit=crop' // Fallback for blob internal URLs if they don't resolve
                        : profileData?.profile?.photo || 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=150&auto=format&fit=crop'
                    }}
                    style={styles.avatar}
                  />
                </View>
                <TouchableOpacity style={styles.editBtn} activeOpacity={0.7}>
                  <Ionicons name="pencil-outline" size={18} color="#555" />
                </TouchableOpacity>
              </View>

              <Text style={styles.userName}>{profileData?.user?.name || 'User'}</Text>
              <Text style={styles.userRole}>{profileData?.user?.role?.name || 'Partner'}</Text>
              {/* <Text style={styles.partnerId}>{profileData?.profile?._id?.toUpperCase() || 'ID-PENDING'}</Text> */}
            </>
          )}
        </View>

        {/* Menu Items Section */}
        <View style={styles.menuSection}>
          {MENU_ITEMS.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.menuCard}
              activeOpacity={0.8}
            >
              <View style={styles.menuIconCircle}>
                <Ionicons name={item.icon as any} size={20} color={BRAND_BLUE} />
              </View>
              <Text style={styles.menuLabel}>{item.label}</Text>
              <Ionicons name="arrow-forward" size={18} color="#333" />
            </TouchableOpacity>
          ))}

          {/* Logout Button */}
          <TouchableOpacity
            style={[styles.menuCard, styles.logoutCard]}
            activeOpacity={0.8}
            onPress={handleLogout}
          >
            <View style={[styles.menuIconCircle, styles.logoutIconCircle]}>
              <Ionicons name="log-out-outline" size={20} color="#FF3B30" />
            </View>
            <Text style={[styles.menuLabel, styles.logoutLabel]}>Logout</Text>
            <Ionicons name="arrow-forward" size={18} color="#FF3B30" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
    paddingTop: STATUS_BAR_HEIGHT
  },
  scrollContent: {
    paddingBottom: 30,
  },
  /* Brand Header */
  header: {
    backgroundColor: BRAND_BLUE,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16
  },
  backBtn: {
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: '#FFF',
    justifyContent: 'center', alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFF'
  },

  /* Profile Info Section */
  profileInfoSection: {
    backgroundColor: '#F0F7FF',
    alignItems: 'center',
    paddingVertical: 24,
    width: '100%',
  },
  profileInfoContent: {
    position: 'relative',
    width: 100,
    height: 100,
    marginBottom: 12,
  },
  avatarWrapper: {
    width: 90,
    height: 90,
    borderRadius: 45,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#FFF',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  editBtn: {
    position: 'absolute',
    top: 5,
    right: -25,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#EBF4FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  userName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
    marginBottom: 4,
  },
  userRole: {
    fontSize: 14,
    color: '#888',
    marginBottom: 6,
  },
  partnerId: {
    fontSize: 12,
    color: BRAND_BLUE,
    fontWeight: '600',
  },

  /* Menu Items */
  menuSection: {
    paddingHorizontal: 16,
    marginTop: 20,
    gap: 12,
  },
  menuCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#0767B630',
    gap: 14,
  },
  menuIconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F0F7FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuLabel: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  logoutCard: {
    borderColor: '#FF3B3030',
    marginTop: 8,
  },
  logoutIconCircle: {
    backgroundColor: '#FFF1F0',
  },
  logoutLabel: {
    color: '#FF3B30',
  },
});
