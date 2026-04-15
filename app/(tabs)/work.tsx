import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useCallback, useState } from 'react';
import {
  Modal,
  Platform,
  Pressable,
  StatusBar as RNStatusBar,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

// ─── Types ────────────────────────────────────────────────────────────────────
type CleaningType = 'IC' | 'EC';
type CarStatus = 'Pending' | 'In Progress' | 'Completed';

interface CarItem {
  id: string;
  plate: string;
  flat: string;
  type: CleaningType;
  status: CarStatus;
}

interface Apartment {
  id: string;
  name: string;
  supervisor: string;
  totalCars: number;
  cars: CarItem[];
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const INITIAL_APARTMENTS: Apartment[] = [
  {
    id: '1',
    name: 'Sunrise Heights',
    supervisor: 'Rahul Sharma',
    totalCars: 5,
    cars: [
      { id: 'c1', plate: 'DL 12 EF 5678', flat: 'Flat 401', type: 'IC', status: 'Pending' },
      { id: 'c2', plate: 'DL 12 KE 3476', flat: 'Flat 357', type: 'EC', status: 'Pending' },
      { id: 'c3', plate: 'DL 12  EU 6785', flat: 'Flat 35', type: 'IC', status: 'Pending' },
      { id: 'c4', plate: 'DL 12 KE 4648', flat: 'Flat 243', type: 'EC', status: 'Pending' },
      { id: 'c5', plate: 'DL 12 KE 0824', flat: 'Flat 978', type: 'EC', status: 'Pending' },
    ],
  },
  {
    id: '2',
    name: 'Nirwana Heights',
    supervisor: 'Amit Verma',
    totalCars: 4,
    cars: [
      { id: 'c6', plate: 'MH 04 AB 1234', flat: 'Flat 101', type: 'IC', status: 'Pending' },
      { id: 'c7', plate: 'MH 04 CD 5678', flat: 'Flat 202', type: 'EC', status: 'Pending' },
      { id: 'c8', plate: 'MH 04 EF 9012', flat: 'Flat 303', type: 'IC', status: 'Pending' },
      { id: 'c9', plate: 'MH 04 GH 3456', flat: 'Flat 404', type: 'EC', status: 'Pending' },
    ],
  },
];

const STATUS_BAR_HEIGHT = Platform.OS === 'android' ? (RNStatusBar.currentHeight ?? 0) : 0;

// ─── Shared state singleton so qr-scanner can call back ──────────────────────
// We use a simple module-level callback map to pass the result from scanner → this screen.
type CompletionCallback = (carId: string) => void;
let _pendingCompletion: CompletionCallback | null = null;

/** Called by qr-scanner.tsx after successful scan */
export function notifyCarCompleted(carId: string) {
  _pendingCompletion?.(carId);
}

// ─── Sub-components ───────────────────────────────────────────────────────────
function TypeBadge({ type }: { type: CleaningType }) {
  const isIC = type === 'IC';
  return (
    <View style={[styles.typeBadge, { backgroundColor: isIC ? '#E0F4FF' : '#F3E0FF' }]}>
      <Text style={[styles.typeBadgeMain, { color: isIC ? '#0767B6' : '#9B27AF' }]}>{type}</Text>
      <Text style={[styles.typeBadgeSub, { color: isIC ? '#0767B6' : '#9B27AF' }]}>
        {isIC ? 'Internal Cleaning' : 'External Cleaning'}
      </Text>
    </View>
  );
}

function StatusBadge({ status }: { status: CarStatus }) {
  if (status === 'Completed') return null;
  return (
    <View style={[styles.statusBadge, { backgroundColor: '#FFFDE7' }]}>
      <Ionicons name="time-outline" size={12} color="#C8A100" />
      <Text style={[styles.statusText, { color: '#C8A100' }]}>Pending</Text>
    </View>
  );
}

function CarCard({
  item,
  index,
  onStartPress,
}: {
  item: CarItem;
  index: number;
  onStartPress: (car: CarItem) => void;
}) {
  const completed = item.status === 'Completed';

  return (
    <View style={[styles.carCard, completed && styles.carCardCompleted]}>
      {completed ? (
        /* ── Completed layout ── */
        <View style={styles.completedInner}>
          <View style={styles.completedLeft}>
            <View style={styles.carRow1}>
              <Text style={styles.carIndex}>{index + 1}</Text>
              <Text style={styles.carPlate}>{item.plate}</Text>
            </View>
            <View style={styles.carRow2NoBtn}>
              <View style={styles.flatRow}>
                <Ionicons name="home-outline" size={14} color="#888" />
                <Text style={styles.flatText}>{item.flat}</Text>
              </View>
              <TypeBadge type={item.type} />
            </View>
          </View>
          <View style={styles.completedBadge}>
            <Ionicons name="checkmark-circle" size={28} color="#FFF" />
            <Text style={styles.completedText}>Completed</Text>
          </View>
        </View>
      ) : (
        /* ── Pending layout ── */
        <>
          <View style={styles.carRow1}>
            <Text style={styles.carIndex}>{index + 1}</Text>
            <Text style={styles.carPlate}>{item.plate}</Text>
            <StatusBadge status={item.status} />
          </View>
          <View style={styles.carRow2}>
            <View style={styles.flatRow}>
              <Ionicons name="home-outline" size={14} color="#888" />
              <Text style={styles.flatText}>{item.flat}</Text>
            </View>
            <TypeBadge type={item.type} />
            <TouchableOpacity
              style={styles.startBtn}
              onPress={() => onStartPress(item)}
              activeOpacity={0.8}
            >
              <Ionicons name="play" size={12} color="#FFF" />
              <Text style={styles.startBtnText}>Start</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}

function DropdownModal({
  visible,
  items,
  selectedId,
  onSelect,
  onClose,
}: {
  visible: boolean;
  items: Apartment[];
  selectedId: string;
  onSelect: (id: string) => void;
  onClose: () => void;
}) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose}>
        <View style={styles.dropdownMenu}>
          {items.map((apt) => (
            <TouchableOpacity
              key={apt.id}
              style={[styles.dropdownItem, apt.id === selectedId && styles.dropdownItemActive]}
              onPress={() => { onSelect(apt.id); onClose(); }}
            >
              <Text style={[styles.dropdownItemText, apt.id === selectedId && styles.dropdownItemTextActive]}>
                {apt.name}
              </Text>
              {apt.id === selectedId && <Ionicons name="checkmark" size={16} color="#0767B6" />}
            </TouchableOpacity>
          ))}
        </View>
      </Pressable>
    </Modal>
  );
}

// ─── Main Screen ──────────────────────────────────────────────────────────────
export default function WorkScreen() {
  const router = useRouter();
  const [selectedId, setSelectedId] = useState(INITIAL_APARTMENTS[0].id);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [apartments, setApartments] = useState<Apartment[]>(INITIAL_APARTMENTS);

  // Register completion callback so qr-scanner can call back
  const markComplete = useCallback((carId: string) => {
    setApartments((prev) =>
      prev.map((apt) => ({
        ...apt,
        cars: apt.cars.map((c) =>
          c.id === carId ? { ...c, status: 'Completed' as CarStatus } : c
        ),
      }))
    );
  }, []);

  // Set the module-level callback ref whenever markComplete changes
  React.useEffect(() => {
    _pendingCompletion = markComplete;
    return () => { _pendingCompletion = null; };
  }, [markComplete]);

  const apartment = apartments.find((a) => a.id === selectedId) ?? apartments[0];
  const completedCount = apartment.cars.filter((c) => c.status === 'Completed').length;
  const progress = apartment.totalCars > 0 ? completedCount / apartment.totalCars : 0;

  const handleStartPress = useCallback(
    (car: CarItem) => {
      router.push({
        pathname: '/qr-scanner',
        params: { plate: car.plate, carId: car.id },
      });
    },
    [router]
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      {/* ── Blue Header ── */}
      <View style={styles.header}>
        <View style={styles.headerInner}>
          <TouchableOpacity style={styles.backBtn} activeOpacity={0.7} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={20} color="#FFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Work Details</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Apartment Dropdown */}
        <TouchableOpacity style={styles.dropdown} activeOpacity={0.8} onPress={() => setDropdownOpen(true)}>
          <Text style={styles.dropdownText}>{apartment.name}</Text>
          <Ionicons name="chevron-down" size={18} color="#555" />
        </TouchableOpacity>

        {/* Progress Card */}
        <View style={styles.progressCard}>
          <View style={styles.progressCardTop}>
            <View style={styles.progressInfoCol}>
              <Text style={styles.progressLabel}>Apartment</Text>
              <View style={styles.progressValueRow}>
                <MaterialCommunityIcons name="office-building-outline" size={18} color="#0767B6" />
                <Text style={styles.progressValue}>{apartment.name}</Text>
              </View>
            </View>
            <View style={styles.progressDivider} />
            <View style={styles.progressInfoCol}>
              <Text style={styles.progressLabel}>Supervisor</Text>
              <View style={styles.progressValueRow}>
                <Ionicons name="person-outline" size={18} color="#0767B6" />
                <Text style={styles.progressValue}>{apartment.supervisor}</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.phoneBtn}>
              <Ionicons name="call-outline" size={20} color="#0767B6" />
            </TouchableOpacity>
          </View>
          <View>
            <View style={styles.progressBarRow}>
              <Text style={styles.progressBarLabel}>Work Progress</Text>
              <Text style={styles.progressBarCount}>{completedCount}/{apartment.totalCars} Cars</Text>
            </View>
            <View style={styles.progressBarBg}>
              <View style={[styles.progressBarFill, { width: `${progress * 100}%` }]} />
            </View>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Cars to Clean</Text>
        {apartment.cars.map((car, idx) => (
          <CarCard key={car.id} item={car} index={idx} onStartPress={handleStartPress} />
        ))}
        <View style={{ height: 24 }} />
      </ScrollView>

      <DropdownModal
        visible={dropdownOpen}
        items={apartments}
        selectedId={selectedId}
        onSelect={setSelectedId}
        onClose={() => setDropdownOpen(false)}
      />
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F6F8', paddingTop: STATUS_BAR_HEIGHT },

  header: {
    backgroundColor: '#0767B6',
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 18,
  },
  headerInner: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  backBtn: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center', alignItems: 'center',
  },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#FFF' },

  scrollContent: { paddingHorizontal: 16, paddingTop: 16 },

  dropdown: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: '#FFF', borderRadius: 10, paddingHorizontal: 16, paddingVertical: 14,
    marginBottom: 14, elevation: 2,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 4,
  },
  dropdownText: { fontSize: 15, fontWeight: '600', color: '#1A1A1A' },

  progressCard: {
    backgroundColor: '#FFF', borderRadius: 14, padding: 16, marginBottom: 20,
    borderWidth: 1, borderColor: '#D6E8FF', elevation: 2,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 4,
  },
  progressCardTop: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  progressInfoCol: { flex: 1 },
  progressLabel: { fontSize: 11, color: '#999', marginBottom: 4 },
  progressValueRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  progressValue: { fontSize: 14, fontWeight: '700', color: '#1A1A1A', flexShrink: 1 },
  progressDivider: { width: 1, height: 40, backgroundColor: '#E0E0E0', marginHorizontal: 12 },
  phoneBtn: {
    width: 36, height: 36, borderRadius: 18,
    borderWidth: 1.5, borderColor: '#0767B6',
    justifyContent: 'center', alignItems: 'center', marginLeft: 8,
  },
  progressBarRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  progressBarLabel: { fontSize: 12, color: '#888' },
  progressBarCount: { fontSize: 12, color: '#555', fontWeight: '600' },
  progressBarBg: { height: 8, backgroundColor: '#E8E8E8', borderRadius: 4, overflow: 'hidden' },
  progressBarFill: { height: '100%', backgroundColor: '#3CDB5A', borderRadius: 4 },

  sectionTitle: { fontSize: 17, fontWeight: '700', color: '#1A1A1A', marginBottom: 12 },

  /* Car card */
  carCard: {
    backgroundColor: '#FFF', borderRadius: 12, padding: 14, marginBottom: 10,
    borderWidth: 1.5, borderColor: '#F5C518', elevation: 1,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 3,
  },
  carCardCompleted: {
    borderColor: '#3CDB5A',
    backgroundColor: '#FFF',
  },
  carRow1: { flexDirection: 'row', alignItems: 'center', marginBottom: 10, gap: 8 },
  carIndex: { fontSize: 13, fontWeight: '700', color: '#555', minWidth: 16 },
  carPlate: { flex: 1, fontSize: 16, fontWeight: '700', color: '#1A1A1A', letterSpacing: 0.5 },
  carRow2: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  carRow2NoBtn: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  flatRow: { flexDirection: 'row', alignItems: 'center', gap: 4, minWidth: 70 },
  flatText: { fontSize: 12, color: '#777', fontWeight: '500' },

  typeBadge: {
    flexDirection: 'row', alignItems: 'center', borderRadius: 20,
    paddingHorizontal: 8, paddingVertical: 4, gap: 4, flex: 1,
  },
  typeBadgeMain: { fontSize: 12, fontWeight: '800' },
  typeBadgeSub: { fontSize: 9, fontWeight: '500' },

  statusBadge: {
    flexDirection: 'row', alignItems: 'center', borderRadius: 20,
    paddingHorizontal: 8, paddingVertical: 4, gap: 4,
  },
  statusText: { fontSize: 11, fontWeight: '600' },

  startBtn: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#0767B6',
    borderRadius: 8, paddingHorizontal: 14, paddingVertical: 8, gap: 5,
  },
  startBtnText: { color: '#FFF', fontSize: 13, fontWeight: '700' },

  /* Completed state */
  completedInner: { flexDirection: 'row', alignItems: 'center' },
  completedLeft: { flex: 1 },
  completedBadge: {
    backgroundColor: '#3CDB5A', borderRadius: 10,
    paddingVertical: 10, paddingHorizontal: 14,
    alignItems: 'center', justifyContent: 'center', gap: 4, minWidth: 90,
  },
  completedText: { color: '#FFF', fontSize: 12, fontWeight: '700' },

  /* Dropdown modal */
  overlay: {
    flex: 1, backgroundColor: 'rgba(0,0,0,0.3)', justifyContent: 'flex-start',
    paddingHorizontal: 16, paddingTop: STATUS_BAR_HEIGHT + 120,
  },
  dropdownMenu: {
    backgroundColor: '#FFF', borderRadius: 12, overflow: 'hidden', elevation: 10,
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 8,
  },
  dropdownItem: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: '#F0F0F0',
  },
  dropdownItemActive: { backgroundColor: '#EEF5FF' },
  dropdownItemText: { fontSize: 15, color: '#333', fontWeight: '500' },
  dropdownItemTextActive: { color: '#0767B6', fontWeight: '700' },
});
