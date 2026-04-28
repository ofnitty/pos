import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Table } from '../types';
import { COLORS, BORDER_RADIUS, SPACING, FONT_SIZES, SHADOWS } from '../constants/theme';
import { formatCurrency, formatTime } from '../context/AppContext';

interface TableCardProps {
  table: Table;
  onPress: () => void;
}

export const TableCard: React.FC<TableCardProps> = ({ table, onPress }) => {
  const getStatusColor = () => {
    switch (table.status) {
      case 'occupied':
        return COLORS.primary;
      case 'critical':
        return COLORS.danger;
      default:
        return COLORS.border;
    }
  };

  const getStatusText = () => {
    switch (table.status) {
      case 'occupied':
        return 'Ocupada';
      case 'critical':
        return 'Atenção';
      default:
        return 'Livre';
    }
  };

  return (
    <TouchableOpacity 
      style={[
        styles.card, 
        SHADOWS.md,
        { borderColor: getStatusColor() }
      ]} 
      onPress={onPress}
      activeOpacity={0.85}
    >
      {table.consumedValue && table.consumedValue > 0 && (
        <View style={styles.consumedTag}>
          <Text style={styles.consumedText}>{formatCurrency(table.consumedValue)}</Text>
        </View>
      )}
      
      <View style={[styles.tableIcon, { backgroundColor: getStatusColor() + '20' }]}>
        <Text style={[styles.tableNumber, { color: getStatusColor() }]}>
          {table.number}
        </Text>
      </View>
      
      <Text style={[styles.statusText, { color: getStatusColor() }]}>
        {getStatusText()}
      </Text>
      
      {table.occupiedSince && (
        <View style={styles.timeBadge}>
          <Text style={styles.timeText}>{formatTime(table.occupiedSince)}</Text>
        </View>
      )}
      
      {table.clientsCount && table.clientsCount > 0 && (
        <Text style={styles.clientsText}>
          {table.clientsCount} {table.clientsCount === 1 ? 'pessoa' : 'pessoas'}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.border,
    minHeight: 140,
    justifyContent: 'center',
  },
  consumedTag: {
    position: 'absolute',
    top: -SPACING.sm,
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.full,
  },
  consumedText: {
    color: '#FFFFFF',
    fontSize: FONT_SIZES.xs,
    fontWeight: '700',
  },
  tableIcon: {
    width: 60,
    height: 60,
    borderRadius: BORDER_RADIUS.full,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  tableNumber: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: '700',
  },
  statusText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    marginBottom: SPACING.xs,
  },
  timeBadge: {
    backgroundColor: COLORS.backgroundSecondary,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.full,
    marginTop: SPACING.xs,
  },
  timeText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  clientsText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textMuted,
    marginTop: SPACING.xs,
  },
});
