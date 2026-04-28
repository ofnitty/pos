import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useApp } from '../context/AppContext';
import { CartItem } from '../types';
import { COLORS, BORDER_RADIUS, SPACING, FONT_SIZES, SHADOWS } from '../constants/theme';
import { formatCurrency } from '../context/AppContext';

interface CartSidebarProps {
  visible: boolean;
  onClose: () => void;
}

export const CartSidebar: React.FC<CartSidebarProps> = ({ visible, onClose }) => {
  const { cart, removeFromCart, updateCartItemQuantity, orderType, setOrderType, clearCart } = useApp();

  const subtotal = cart.reduce((sum, item) => sum + item.totalPrice, 0);
  const serviceFee = subtotal * 0.1;
  const total = subtotal + serviceFee;

  if (!visible) return null;

  return (
    <View style={styles.overlay}>
      <TouchableOpacity style={styles.backdrop} onPress={onClose} />
      
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Pedido Atual</Text>
          <TouchableOpacity onPress={onClose}>
            <Text style={styles.closeButton}>✕</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.orderTypeContainer}>
          <TouchableOpacity
            style={[styles.orderTypeChip, orderType === 'local' && styles.orderTypeChipActive]}
            onPress={() => setOrderType('local')}
          >
            <Text style={[styles.orderTypeText, orderType === 'local' && styles.orderTypeTextActive]}>
              No Local
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.orderTypeChip, orderType === 'takeaway' && styles.orderTypeChipActive]}
            onPress={() => setOrderType('takeaway')}
          >
            <Text style={[styles.orderTypeText, orderType === 'takeaway' && styles.orderTypeTextActive]}>
              Levar
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.orderTypeChip, orderType === 'delivery' && styles.orderTypeChipActive]}
            onPress={() => setOrderType('delivery')}
          >
            <Text style={[styles.orderTypeText, orderType === 'delivery' && styles.orderTypeTextActive]}>
              Entrega
            </Text>
          </TouchableOpacity>
        </View>

        {cart.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🛒</Text>
            <Text style={styles.emptyText}>O carrinho está vazio</Text>
          </View>
        ) : (
          <ScrollView style={styles.itemsContainer} showsVerticalScrollIndicator={false}>
            {cart.map((item) => (
              <View key={item.id} style={styles.cartItem}>
                <Image source={{ uri: item.product.image }} style={styles.itemImage} resizeMode="cover" />
                
                <View style={styles.itemDetails}>
                  <Text style={styles.itemName}>{item.product.name}</Text>
                  
                  {item.quantity > 1 && (
                    <Text style={styles.itemQuantity}>{item.quantity}x</Text>
                  )}
                  
                  {(item.variants || item.modifiers || item.optionals || item.additionals?.some(a => a.selected) || item.observations) && (
                    <View style={styles.itemOptions}>
                      {item.variants?.map((v, i) => (
                        <Text key={i} style={styles.optionText}>• {v}</Text>
                      ))}
                      {item.modifiers?.map((m, i) => (
                        <Text key={i} style={styles.optionText}>• {m}</Text>
                      ))}
                      {item.additionals?.filter(a => a.selected).map((a, i) => (
                        <Text key={i} style={styles.optionText}>• +{a.name}</Text>
                      ))}
                      {item.observations && (
                        <Text style={styles.observationText}>Obs: {item.observations}</Text>
                      )}
                    </View>
                  )}
                  
                  <Text style={styles.itemPrice}>{formatCurrency(item.totalPrice)}</Text>
                </View>

                <View style={styles.itemActions}>
                  <View style={styles.quantityControl}>
                    <TouchableOpacity
                      style={styles.quantityButton}
                      onPress={() => updateCartItemQuantity(item.id, item.quantity - 1)}
                    >
                      <Text style={styles.quantityButtonText}>−</Text>
                    </TouchableOpacity>
                    <Text style={styles.quantityValue}>{item.quantity}</Text>
                    <TouchableOpacity
                      style={styles.quantityButton}
                      onPress={() => updateCartItemQuantity(item.id, item.quantity + 1)}
                    >
                      <Text style={styles.quantityButtonText}>+</Text>
                    </TouchableOpacity>
                  </View>
                  
                  <TouchableOpacity onPress={() => removeFromCart(item.id)}>
                    <Text style={styles.removeText}>🗑️</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </ScrollView>
        )}

        {cart.length > 0 && (
          <View style={styles.footer}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <Text style={styles.summaryValue}>{formatCurrency(subtotal)}</Text>
            </View>
            
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Taxa de serviço (10%)</Text>
              <Text style={styles.summaryValue}>{formatCurrency(serviceFee)}</Text>
            </View>
            
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>{formatCurrency(total)}</Text>
            </View>

            <View style={styles.actionButtons}>
              <TouchableOpacity style={styles.secondaryButton} onPress={clearCart}>
                <Text style={styles.secondaryButtonText}>Limpar</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.checkoutButton}>
                <Text style={styles.checkoutButtonText}>Pagar {formatCurrency(total)}</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  container: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: 400,
    backgroundColor: COLORS.surface,
    ...SHADOWS.xl,
    flexDirection: 'column',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.xxl,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  title: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: '700',
    color: COLORS.text,
  },
  closeButton: {
    fontSize: FONT_SIZES.xl,
    color: COLORS.textSecondary,
  },
  orderTypeContainer: {
    flexDirection: 'row',
    gap: SPACING.sm,
    padding: SPACING.xxl,
    paddingBottom: SPACING.lg,
  },
  orderTypeChip: {
    flex: 1,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.backgroundSecondary,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  orderTypeChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  orderTypeText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '500',
    color: COLORS.textSecondary,
  },
  orderTypeTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: SPACING.lg,
  },
  emptyText: {
    fontSize: FONT_SIZES.lg,
    color: COLORS.textMuted,
  },
  itemsContainer: {
    flex: 1,
    padding: SPACING.xxl,
    paddingTop: 0,
  },
  cartItem: {
    flexDirection: 'row',
    gap: SPACING.md,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  itemImage: {
    width: 60,
    height: 60,
    borderRadius: BORDER_RADIUS.md,
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  itemQuantity: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  itemOptions: {
    marginBottom: SPACING.xs,
  },
  optionText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textMuted,
  },
  observationText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textMuted,
    fontStyle: 'italic',
  },
  itemPrice: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.primary,
  },
  itemActions: {
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: SPACING.sm,
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.backgroundSecondary,
    borderRadius: BORDER_RADIUS.md,
    overflow: 'hidden',
  },
  quantityButton: {
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityButtonText: {
    fontSize: FONT_SIZES.lg,
    color: COLORS.text,
    fontWeight: '600',
  },
  quantityValue: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.text,
    minWidth: 24,
    textAlign: 'center',
  },
  removeText: {
    fontSize: 18,
  },
  footer: {
    padding: SPACING.xxl,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.backgroundSecondary,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  summaryLabel: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
  },
  summaryValue: {
    fontSize: FONT_SIZES.md,
    color: COLORS.text,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: SPACING.md,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  totalLabel: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.text,
  },
  totalValue: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.success,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginTop: SPACING.lg,
  },
  secondaryButton: {
    flex: 1,
    paddingVertical: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  secondaryButtonText: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  checkoutButton: {
    flex: 2,
    paddingVertical: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    backgroundColor: COLORS.success,
    alignItems: 'center',
  },
  checkoutButtonText: {
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
