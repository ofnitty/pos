import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { COLORS, BORDER_RADIUS, SPACING, FONT_SIZES } from '../constants/theme';

interface BottomBarProps {
  cartTotal: number;
  cartItemsCount: number;
  onBack: () => void;
  onSearch: () => void;
  onCalculator: () => void;
  onFullscreen: () => void;
  onViewOrder: () => void;
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  categories: string[];
  isSearchExpanded: boolean;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export const BottomBar: React.FC<BottomBarProps> = ({
  cartTotal,
  cartItemsCount,
  onBack,
  onSearch,
  onCalculator,
  onFullscreen,
  onViewOrder,
  selectedCategory,
  onSelectCategory,
  categories,
  isSearchExpanded,
  searchQuery,
  onSearchChange,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.leftSection}>
        <TouchableOpacity style={styles.iconButton} onPress={onBack}>
          <Text style={styles.icon}>←</Text>
        </TouchableOpacity>
        
        {isSearchExpanded ? (
          <View style={styles.searchInputContainer}>
            <Text style={styles.searchIcon}>🔍</Text>
            <input
              type="text"
              style={styles.searchInput as any}
              placeholder="Buscar produtos..."
              value={searchQuery}
              onChangeText={onSearchChange}
              autoFocus
            />
          </View>
        ) : (
          <TouchableOpacity style={styles.iconButton} onPress={onSearch}>
            <Text style={styles.icon}>🔍</Text>
          </TouchableOpacity>
        )}
      </View>
      
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesContainer}
        contentContainerStyle={styles.categoriesContent}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryChip,
              selectedCategory === category && styles.categoryChipActive
            ]}
            onPress={() => onSelectCategory(category)}
          >
            <Text
              style={[
                styles.categoryText,
                selectedCategory === category && styles.categoryTextActive
              ]}
            >
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      
      <View style={styles.rightSection}>
        <TouchableOpacity style={styles.iconButton} onPress={onCalculator}>
          <Text style={styles.icon}>🔢</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.iconButton} onPress={onFullscreen}>
          <Text style={styles.icon}>⛶</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[
            styles.orderButton,
            cartItemsCount === 0 && styles.orderButtonDisabled
          ]} 
          onPress={onViewOrder}
        >
          <Text style={styles.orderButtonText}>Ver Pedido</Text>
          <View style={styles.orderInfo}>
            {cartItemsCount > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{cartItemsCount}</Text>
              </View>
            )}
            <Text style={styles.orderTotal}>
              {cartItemsCount > 0 ? `• ${new Intl.NumberFormat('pt-BR', {
                style: 'currency',
                currency: 'BRL'
              }).format(cartTotal)}` : ''}
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    gap: SPACING.lg,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.backgroundSecondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    fontSize: 20,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.backgroundSecondary,
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.md,
    height: 44,
    minWidth: 200,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: SPACING.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: FONT_SIZES.md,
    border: 'none',
    outline: 'none',
    background: 'transparent',
  } as any,
  categoriesContainer: {
    flex: 1,
  },
  categoriesContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  categoryChip: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.backgroundSecondary,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  categoryChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  categoryText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '500',
    color: COLORS.textSecondary,
  },
  categoryTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  orderButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    gap: SPACING.md,
  },
  orderButtonDisabled: {
    backgroundColor: COLORS.border,
  },
  orderButtonText: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  orderInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  badge: {
    backgroundColor: '#FFFFFF',
    borderRadius: BORDER_RADIUS.full,
    minWidth: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.sm,
  },
  badgeText: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '700',
    color: COLORS.primary,
  },
  orderTotal: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
