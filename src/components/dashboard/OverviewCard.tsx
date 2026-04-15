import { OVERVIEW } from '@/src/data/dashboard';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const STATUS_COLORS: Record<string, string> = {
  'In Progress': '#F5A623',
  'Complete': '#2BB673',
  'Pending': '#FF6B6B',
};

export function OverviewCard() {
  const { date, assigned, completed, status, progressPercent } = OVERVIEW;
  const statusColor = STATUS_COLORS[status] ?? '#999';

  return (
    <View style={styles.section}>
      {/* Header row */}
      <View style={styles.headerRow}>
        <Text style={styles.sectionTitle}>Today's Overview</Text>
        <View style={styles.dateBadge}>
          <Text style={styles.dateText}>{date}</Text>
        </View>
      </View>

      {/* Stats card */}
      <View style={styles.card}>
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={styles.statLabel}>Assigned Cleaning:</Text>
            <Text style={[styles.statValue, { color: '#0767B6' }]}>{assigned}</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statLabel}>Completed Cleanings:</Text>
            <Text style={[styles.statValue, { color: '#2BB673' }]}>{completed}</Text>
          </View>
        </View>

        {/* Status + percentage */}
        <View style={styles.statusRow}>
          <Text style={styles.cleaningStatusLabel}>
            Cleaning Status:{' '}
            <Text style={[styles.statusValue, { color: statusColor }]}>{status}</Text>
          </Text>
          <Text style={styles.percent}>{progressPercent}%</Text>
        </View>

        {/* Progress bar */}
        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${progressPercent}%`,
                backgroundColor: progressPercent === 100 ? '#2BB673' : '#2BB673',
              },
            ]}
          />
          <View
            style={[
              styles.progressTail,
              { width: `${100 - progressPercent}%`, backgroundColor: '#F5A623' },
            ]}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginBottom: 20 },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: '#0D0D0D' },
  dateBadge: {
    borderWidth: 1,
    borderColor: '#0767B6',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  dateText: { fontSize: 11, color: '#0767B6', fontWeight: '500' },
  card: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 14,
    padding: 16,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  stat: { gap: 4 },
  statLabel: { fontSize: 13, fontWeight: '600', color: '#333' },
  statValue: { fontSize: 28, fontWeight: '800' },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  cleaningStatusLabel: { fontSize: 13, color: '#555' },
  statusValue: { fontWeight: '700', fontSize: 13 },
  percent: { fontSize: 13, fontWeight: '600', color: '#333' },
  progressTrack: {
    flexDirection: 'row',
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
    backgroundColor: '#E0E0E0',
  },
  progressFill: { borderRadius: 4 },
  progressTail: { borderRadius: 4 },
});
