import { Assignment, AssignmentStatus } from '@/src/data/dashboard';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const STATUS_CONFIG: Record<AssignmentStatus, { label: string; color: string; bg: string }> = {
  Pending: { label: 'Pending', color: '#B8600A', bg: '#FFF3E0' },
  'In Progress': { label: 'In Progress', color: '#0767B6', bg: '#EBF2FF' },
  Complete: { label: 'Complete', color: '#1A7E4E', bg: '#E6F9F0' },
};

const BORDER_COLORS: Record<AssignmentStatus, string> = {
  Pending: '#F5A623',
  'In Progress': '#0767B6',
  Complete: '#2BB673',
};

const PROGRESS_COLORS: Record<AssignmentStatus, string> = {
  Pending: '#F5A623',
  'In Progress': '#0767B6',
  Complete: '#2BB673',
};

interface AssignmentCardProps {
  item: Assignment;
  onPress?: () => void;
}

export function AssignmentCard({ item, onPress }: AssignmentCardProps) {
  const { label, color, bg } = STATUS_CONFIG[item.status];
  const borderColor = BORDER_COLORS[item.status];
  const progressColor = PROGRESS_COLORS[item.status];

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      {/* Left colour accent */}
      <View style={[styles.accent, { backgroundColor: borderColor }]} />

      <View style={styles.body}>
        {/* Top row: icon + title + status badge */}
        <View style={styles.topRow}>
          <View style={styles.iconBox}>
            <MaterialCommunityIcons name="office-building-outline" size={24} color="#0767B6" />
          </View>
          <View style={styles.titleBlock}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.address}>{item.address}</Text>
          </View>
          <View style={[styles.badge, { backgroundColor: bg }]}>
            <MaterialCommunityIcons
              name={item.status === 'Complete' ? 'check-circle' : item.status === 'In Progress' ? 'clock-outline' : 'clock-alert-outline'}
              size={12}
              color={color}
            />
            <Text style={[styles.badgeText, { color }]}>{label}</Text>
          </View>
        </View>

        {/* Meta row */}
        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <MaterialCommunityIcons name="car-outline" size={14} color="#666" />
            <Text style={styles.metaText}>Cars: {item.totalCars}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="checkmark-circle-outline" size={14} color="#666" />
            <Text style={styles.metaText}>Cars: {item.completedCars}/{item.totalCars}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="person-outline" size={14} color="#666" />
            <Text style={styles.metaText}>{item.supervisor}</Text>
          </View>
        </View>

        {/* Progress + arrow */}
        <View style={styles.progressRow}>
          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                { width: `${item.progressPercent}%`, backgroundColor: progressColor },
              ]}
            />
          </View>
          <Ionicons name="arrow-forward" size={16} color="#999" style={styles.arrow} />
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#EBEBEB',
    marginBottom: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  accent: {
    width: 5,
  },
  body: {
    flex: 1,
    padding: 14,
    gap: 10,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#EBF2FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleBlock: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0D0D0D',
    marginBottom: 2,
  },
  address: {
    fontSize: 12,
    color: '#888',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
  },
  metaRow: {
    flexDirection: 'row',
    gap: 16,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    color: '#666',
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  progressTrack: {
    flex: 1,
    height: 6,
    backgroundColor: '#EBEBEB',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: 6,
    borderRadius: 3,
  },
  arrow: {
    marginLeft: 4,
  },
});
