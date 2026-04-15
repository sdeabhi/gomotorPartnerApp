import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import {
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar as RNStatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const STATUS_BAR_HEIGHT = Platform.OS === 'android' ? (RNStatusBar.currentHeight ?? 0) : 0;
const BRAND_BLUE = '#0767B6';

type TabType = 'Daily' | 'Weekly' | 'Monthly';

interface EarningItem {
  id: string;
  title: string;
  subtitle?: string;
  totalReward: string;
  icCars: number;
  icReward: string;
  ecCars: number;
  ecReward: string;
  showViewDetails?: boolean;
}

const MONTHLY_DATA: EarningItem[] = [
  {
    id: 'm1',
    title: 'Mar 2026',
    totalReward: '5348',
    icCars: 50,
    icReward: '3000',
    ecCars: 50,
    ecReward: '2348',
    showViewDetails: true,
  },
  {
    id: 'm2',
    title: 'Feb 2026',
    totalReward: '4348',
    icCars: 40,
    icReward: '2000',
    ecCars: 50,
    ecReward: '2348',
    showViewDetails: true,
  },
  {
    id: 'm3',
    title: 'Jan 2026',
    totalReward: '6348',
    icCars: 65,
    icReward: '3000',
    ecCars: 55,
    ecReward: '3348',
    showViewDetails: true,
  },
];

const WEEKLY_DATA: EarningItem[] = [
  {
    id: 'w1',
    title: 'Week No.13',
    subtitle: '05 Mar 2026 - 12 Mar 2026',
    totalReward: '3348',
    icCars: 30,
    icReward: '2000',
    ecCars: 50,
    ecReward: '1348',
    showViewDetails: true,
  },
  {
    id: 'w2',
    title: 'Week No.12',
    subtitle: '19 Feb 2026 - 26 Feb 2026',
    totalReward: '4120',
    icCars: 42,
    icReward: '2500',
    ecCars: 60,
    ecReward: '1620',
    showViewDetails: true,
  },
];

const DAILY_DATA: EarningItem[] = [
  {
    id: 'd1',
    title: '12 Mar 2026',
    totalReward: '348',
    icCars: 14,
    icReward: '248',
    ecCars: 10,
    ecReward: '100',
  },
  {
    id: 'd2',
    title: '11 Mar 2026',
    totalReward: '230',
    icCars: 10,
    icReward: '150',
    ecCars: 7,
    ecReward: '80',
  },
  {
    id: 'd3',
    title: '10 Mar 2026',
    totalReward: '500',
    icCars: 15,
    icReward: '300',
    ecCars: 12,
    ecReward: '200',
  },
  {
    id: 'd4',
    title: '09 Mar 2026',
    totalReward: '650',
    icCars: 10,
    icReward: '400',
    ecCars: 7,
    ecReward: '250',
  },
];

export default function EarningsScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabType>('Monthly');

  const data = activeTab === 'Monthly' ? MONTHLY_DATA : activeTab === 'Weekly' ? WEEKLY_DATA : DAILY_DATA;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerInner}>
          <TouchableOpacity 
            style={styles.backBtn} 
            onPress={() => router.back()}
            activeOpacity={0.7}
          >
            <Ionicons name="arrow-back" size={20} color="#FFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>My Earnings</Text>
        </View>
      </View>

      {/* Tab Switcher - Matches design with white bar and blue pill */}
      <View style={styles.tabWrapper}>
        <View style={styles.tabContainer}>
          {(['Daily', 'Weekly', 'Monthly'] as TabType[]).map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.tabItem, activeTab === tab && styles.tabItemActive]}
              onPress={() => setActiveTab(tab)}
              activeOpacity={0.9}
            >
              <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <ScrollView 
        contentContainerStyle={styles.scrollContent} 
        showsVerticalScrollIndicator={false}
      >
        {/* Sub Header for Monthly View */}
        {activeTab === 'Monthly' && (
          <View style={styles.subHeaderRow}>
            <Text style={styles.periodTitle}>Mar 2026</Text>
            <TouchableOpacity style={styles.selectorBtn} activeOpacity={0.7}>
              <Text style={styles.selectorText}>Select Month</Text>
              <Ionicons name="chevron-down" size={16} color="#555" />
            </TouchableOpacity>
          </View>
        )}

        {/* List of Earning Cards */}
        {data.map((item) => (
          <EarningCard key={item.id} item={item} />
        ))}
        
        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

function EarningCard({ item }: { item: EarningItem }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.cardTitleCol}>
          <Text style={styles.cardTitle}>{item.title}</Text>
          {!!item.subtitle && <Text style={styles.cardSubtitle}>{item.subtitle}</Text>}
        </View>
        <View style={styles.rewardBadge}>
          <Text style={styles.rewardText}>Rs. {item.totalReward}/-</Text>
        </View>
      </View>

      {/* IC / EC metrics boxes */}
      <View style={styles.breakdownRow}>
        <View style={styles.breakdownBox}>
          <Text style={styles.breakdownType}>IC</Text>
          <Text style={styles.breakdownCount}>Total Cars: {item.icCars}</Text>
          <Text style={styles.breakdownMoney}>{item.icReward}/-</Text>
        </View>
        <View style={styles.breakdownBox}>
          <Text style={styles.breakdownType}>EC</Text>
          <Text style={styles.breakdownCount}>Total Cars: {item.ecCars}</Text>
          <Text style={styles.breakdownMoney}>{item.ecReward}/-</Text>
        </View>
      </View>

      {item.showViewDetails && (
        <TouchableOpacity style={styles.viewDetailsBtn} activeOpacity={0.8}>
          <Text style={styles.viewDetailsText}>View details</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F6F8', paddingTop: STATUS_BAR_HEIGHT },
  
  header: {
    backgroundColor: BRAND_BLUE,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 20,
  },
  headerInner: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  backBtn: {
    width: 38, height: 38, borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center', alignItems: 'center',
  },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#FFF' },

  /* Tab Switcher - Refined styling */
  tabWrapper: {
    backgroundColor: '#FFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    padding: 2,
    height: 50,
  },
  tabItem: {
    flex: 1,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  tabItemActive: {
    backgroundColor: BRAND_BLUE,
  },
  tabText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  tabTextActive: {
    color: '#FFF',
  },

  /* Scrollable Content */
  scrollContent: { paddingHorizontal: 16, paddingTop: 16 },

  subHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  periodTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: BRAND_BLUE,
  },
  selectorBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  selectorText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '600',
  },

  /* Card Component - Design refinements */
  card: {
    backgroundColor: '#EBF5FF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#AED5FF',
    /* Subtle shadow */
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  cardTitleCol: { flex: 1 },
  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#333',
  },
  cardSubtitle: {
    fontSize: 11,
    color: '#999',
    marginTop: 3,
    fontWeight: '500',
  },
  rewardBadge: {
    backgroundColor: '#D1FADF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  rewardText: {
    color: '#027A48',
    fontSize: 18,
    fontWeight: '800',
  },

  breakdownRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  breakdownBox: {
    flex: 1,
    backgroundColor: '#FFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#AED5FF',
    paddingVertical: 14,
    paddingHorizontal: 10,
    alignItems: 'center',
  },
  breakdownType: {
    fontSize: 19,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  breakdownCount: {
    fontSize: 12,
    color: '#555',
    marginTop: 4,
    fontWeight: '600',
  },
  breakdownMoney: {
    fontSize: 17,
    fontWeight: '700',
    color: BRAND_BLUE,
    marginTop: 6,
  },

  viewDetailsBtn: {
    backgroundColor: BRAND_BLUE,
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 4,
  },
  viewDetailsText: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
