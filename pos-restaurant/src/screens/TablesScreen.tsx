import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Dimensions, TouchableOpacity } from 'react-native';
import { useApp } from '../context/AppContext';
import { TableCard } from '../components/TableCard';
import { TableDetailSidebar } from '../components/TableDetailSidebar';
import { TABLES, SECTORS } from '../constants/data';
import { COLORS, BORDER_RADIUS, SPACING, FONT_SIZES } from '../constants/theme';

export const TablesScreen: React.FC = () => {
  const { setCurrentScreen, setSelectedTable, selectedSector, setSelectedSector } = useApp();
  const [selectedTableId, setSelectedTableId] = useState<string | null>(null);

  const occupiedTables = TABLES.filter(t => t.status !== 'free').length;
  const totalTables = TABLES.length;

  const filteredTables = TABLES.filter(table => table.sector === selectedSector);

  const handleTablePress = (table: typeof TABLES[0]) => {
    setSelectedTable(table);
    setSelectedTableId(table.id);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.leftSection}>
          <TouchableOpacity style={styles.backButton} onPress={() => setCurrentScreen('home')}>
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          
          <View>
            <Text style={styles.title}>Salão e Mesas</Text>
            <Text style={styles.subtitle}>
              Total: {totalTables} mesas • {occupiedTables} ocupadas
            </Text>
          </View>
        </View>

        <View style={styles.sectorsContainer}>
          {SECTORS.map((sector) => (
            <TouchableOpacity
              key={sector}
              style={[
                styles.sectorChip,
                selectedSector === sector && styles.sectorChipActive
              ]}
              onPress={() => setSelectedSector(sector)}
            >
              <Text
                style={[
                  styles.sectorText,
                  selectedSector === sector && styles.sectorTextActive
                ]}
              >
                {sector}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <FlatList
        data={filteredTables}
        renderItem={({ item }) => (
          <View style={styles.tableContainer}>
            <TableCard 
              table={item} 
              onPress={() => handleTablePress(item)} 
            />
          </View>
        )}
        keyExtractor={(item) => item.id}
        numColumns={4}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.columnWrapper}
        showsVerticalScrollIndicator={false}
      />

      <TableDetailSidebar
        visible={!!selectedTableId}
        onClose={() => {
          setSelectedTable(null);
          setSelectedTableId(null);
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.backgroundSecondary,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.xxl,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.lg,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.backgroundSecondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: FONT_SIZES.xl,
    color: COLORS.text,
  },
  title: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: '700',
    color: COLORS.text,
  },
  subtitle: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  sectorsContainer: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  sectorChip: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.backgroundSecondary,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  sectorChipActive: {
    backgroundColor: COLORS.success,
    borderColor: COLORS.success,
  },
  sectorText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '500',
    color: COLORS.textSecondary,
  },
  sectorTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  listContent: {
    padding: SPACING.xxl,
  },
  columnWrapper: {
    gap: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  tableContainer: {
    flex: 1,
    maxWidth: (Dimensions.get('window').width - SPACING.xxxl * 3) / 4,
  },
});
