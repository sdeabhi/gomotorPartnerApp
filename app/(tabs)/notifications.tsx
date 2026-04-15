import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import {
  Platform,
  SafeAreaView,
  SectionList,
  StatusBar as RNStatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const STATUS_BAR_HEIGHT = Platform.OS === 'android' ? (RNStatusBar.currentHeight ?? 0) : 0;
const BRAND_BLUE = '#0767B6';

const MOCK_NOTIFICATIONS = [
  {
    title: 'Today',
    data: [
      { id: 'n1', title: 'Call Alert for you', desc: 'Latin words, combined with a handful of model sentence structures, to generate', time: 'Today' },
    ],
  },
  {
    title: 'Yesterday',
    data: [
      { id: 'n2', title: 'Recharge Now with 10 % Discount.', desc: 'There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form', time: 'Yesterday' },
      { id: 'n3', title: 'New Country new eSIM', desc: 'Complete your test to personalise the application for you', time: 'Yesterday' },
    ],
  },
  {
    title: '20th Nov 22',
    data: [
      { id: 'n4', title: 'Recharge Now with 10 % Discount.', desc: 'There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form', time: '20th Nov 22' },
      { id: 'n5', title: 'New Country new eSIM', desc: 'Complete your test to personalise the application for you', time: '20th Nov 22' },
      { id: 'n6', title: 'Boost', desc: 'Complete your test to personalise the application for you', time: '20th Nov 22' },
      { id: 'n7', title: 'Boost', desc: 'There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form', time: '20th Nov 22' },
    ],
  },
];

export default function NotificationsScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'Compliants' | 'Generals'>('Compliants');

  const bellColor = activeTab === 'Compliants' ? '#FF3B30' : BRAND_BLUE;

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
          <Text style={styles.headerTitle}>Notifications</Text>
        </View>
      </View>

      {/* Tab Switcher */}
      <View style={styles.tabSwitcher}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'Compliants' && styles.activeTab]} 
          onPress={() => setActiveTab('Compliants')}
        >
          <Text style={[styles.tabText, activeTab === 'Compliants' && styles.activeTabText]}>Compliants</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'Generals' && styles.activeTab]} 
          onPress={() => setActiveTab('Generals')}
        >
          <Text style={[styles.tabText, activeTab === 'Generals' && styles.activeTabText]}>Generals</Text>
        </TouchableOpacity>
      </View>

      <SectionList
        sections={MOCK_NOTIFICATIONS}
        keyExtractor={(item) => item.id}
        stickySectionHeadersEnabled={false}
        contentContainerStyle={styles.list}
        renderSectionHeader={({ section: { title } }) => (
          <Text style={styles.sectionHeader}>{title}</Text>
        )}
        renderItem={({ item }) => (
          <NotificationItem item={item} bellColor={bellColor} />
        )}
      />
    </SafeAreaView>
  );
}

function NotificationItem({ item, bellColor }: { item: any, bellColor: string }) {
  return (
    <TouchableOpacity style={styles.itemContainer} activeOpacity={0.7}>
      <View style={styles.bellIconContainer}>
        <View style={[styles.bellCircle, { backgroundColor: bellColor }]}>
          <Ionicons name="notifications" size={20} color="#FFF" />
        </View>
      </View>
      
      <View style={styles.itemContent}>
        <Text style={styles.itemTitle}>{item.title}</Text>
        <Text style={styles.itemDesc}>{item.desc}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#FFF', 
    paddingTop: STATUS_BAR_HEIGHT 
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

  /* Tab Switcher */
  tabSwitcher: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  tab: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeTab: {
    backgroundColor: BRAND_BLUE,
  },
  tabText: {
    fontSize: 16,
    fontWeight: '600',
    color: BRAND_BLUE,
  },
  activeTabText: {
    color: '#FFF',
  },

  /* List & Sections */
  list: { 
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  sectionHeader: {
    fontSize: 13,
    color: '#9E9E9E',
    marginTop: 15,
    marginBottom: 8,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 12,
    gap: 12,
  },
  bellIconContainer: {
    marginTop: 2,
  },
  bellCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemContent: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  itemDesc: {
    fontSize: 13,
    color: '#757575',
    lineHeight: 18,
  },
});


