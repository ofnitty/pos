import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Modal } from 'react-native';
import { useApp } from '../context/AppContext';
import { COLORS, BORDER_RADIUS, SPACING, FONT_SIZES, SHADOWS } from '../constants/theme';
import { formatCurrency, formatTime } from '../context/AppContext';
import { PROFILES } from '../constants/data';

interface TableDetailSidebarProps {
  visible: boolean;
  onClose: () => void;
}

export const TableDetailSidebar: React.FC<TableDetailSidebarProps> = ({ visible, onClose }) => {
  const { selectedTable, setSelectedTable } = useApp();
  const [showProfiles, setShowProfiles] = useState(false);
  const [showSplitBill, setShowSplitBill] = useState(false);

  if (!visible || !selectedTable) return null;

  const subtotal = selectedTable.consumedValue || 0;
  const serviceFee = subtotal * 0.1;
  const total = subtotal + serviceFee;

  // Mock items for the table
  const mockItems = [
    { id: '1', name: 'X-Bacon Supremo', quantity: 2, price: 32.90, observations: 'Ao ponto' },
    { id: '2', name: 'Batata Frita com Cheddar', quantity: 1, price: 24.90, observations: '' },
    { id: '3', name: 'Coca-Cola 350ml', quantity: 3, price: 6.90, observations: 'Gelado' },
  ];

  return (
    <>
      <View style={styles.overlay}>
        <TouchableOpacity style={styles.backdrop} onPress={onClose} />
        
        <View style={styles.container}>
          <View style={styles.header}>
            <View>
              <Text style={styles.tableNumber}>Mesa {selectedTable.number}</Text>
              <Text style={styles.sector}>{selectedTable.sector}</Text>
            </View>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.closeButton}>✕</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.infoRow}>
            <View style={styles.infoBadge}>
              <Text style={styles.infoBadgeIcon}>👤</Text>
              <Text style={styles.infoBadgeText}>
                {selectedTable.clientsCount || 0} pessoas
              </Text>
            </View>
            
            {selectedTable.occupiedSince && (
              <View style={styles.infoBadge}>
                <Text style={styles.infoBadgeIcon}>⏱️</Text>
                <Text style={styles.infoBadgeText}>
                  {formatTime(selectedTable.occupiedSince)}
                </Text>
              </View>
            )}
            
            <TouchableOpacity 
              style={styles.profilesButton}
              onPress={() => setShowProfiles(true)}
            >
              <Text style={styles.profilesButtonText}>Ver Perfis</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.itemsContainer} showsVerticalScrollIndicator={false}>
            {mockItems.map((item) => (
              <View key={item.id} style={styles.item}>
                <View style={styles.itemLeft}>
                  <Text style={styles.itemQuantity}>{item.quantity}x</Text>
                  <View>
                    <Text style={styles.itemName}>{item.name}</Text>
                    {item.observations && (
                      <Text style={styles.itemObservation}>{item.observations}</Text>
                    )}
                  </View>
                </View>
                <Text style={styles.itemPrice}>
                  {formatCurrency(item.price * item.quantity)}
                </Text>
              </View>
            ))}
          </ScrollView>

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
              <TouchableOpacity style={styles.newOrderButton}>
                <Text style={styles.newOrderButtonText}>Novo Pedido</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.splitButton}
                onPress={() => setShowSplitBill(true)}
              >
                <Text style={styles.splitButtonText}>Dividir Conta</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.payButton}>
                <Text style={styles.payButtonText}>Pagar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>

      {/* Profiles Modal */}
      <Modal
        visible={showProfiles}
        transparent
        animationType="fade"
        onRequestClose={() => setShowProfiles(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Perfis na Mesa</Text>
              <Text style={styles.modalSubtitle}>Mesa {selectedTable.number}</Text>
              <TouchableOpacity onPress={() => setShowProfiles(false)}>
                <Text style={styles.modalClose}>✕</Text>
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.profilesList}>
              {PROFILES.map((profile) => (
                <View key={profile.id} style={styles.profileItem}>
                  <View style={styles.profileAvatar}>
                    <Text style={styles.avatarText}>{profile.avatar}</Text>
                  </View>
                  
                  <View style={styles.profileInfo}>
                    <Text style={styles.profileName}>{profile.name}</Text>
                    {profile.email && (
                      <Text style={styles.profileEmail}>{profile.email}</Text>
                    )}
                    <Text style={styles.profileConsumed}>
                      Consumido: {formatCurrency(profile.consumedValue)}
                    </Text>
                  </View>
                </View>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Split Bill Modal */}
      <Modal
        visible={showSplitBill}
        transparent
        animationType="fade"
        onRequestClose={() => setShowSplitBill(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Dividir Conta</Text>
              <Text style={styles.modalSubtitle}>Mesa {selectedTable.number}</Text>
              <TouchableOpacity onPress={() => setShowSplitBill(false)}>
                <Text style={styles.modalClose}>✕</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.splitContent}>
              <Text style={styles.splitTotal}>
                Total: {formatCurrency(total)}
              </Text>

              <View style={styles.splitTabs}>
                {['Iguais', 'Por Item', 'Perfil'].map((tab) => (
                  <TouchableOpacity key={tab} style={styles.splitTab}>
                    <Text style={styles.splitTabText}>{tab}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <View style={styles.peopleControl}>
                <Text style={styles.peopleLabel}>Número de pessoas:</Text>
                <View style={styles.peopleCounter}>
                  <TouchableOpacity style={styles.counterButton}>
                    <Text style={styles.counterButtonText}>−</Text>
                  </TouchableOpacity>
                  <Text style={styles.counterValue}>3</Text>
                  <TouchableOpacity style={styles.counterButton}>
                    <Text style={styles.counterButtonText}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.perPersonBox}>
                <Text style={styles.perPersonLabel}>Total por Pessoa</Text>
                <Text style={styles.perPersonValue}>
                  {formatCurrency(total / 3)}
                </Text>
              </View>

              <TouchableOpacity style={styles.confirmButton}>
                <Text style={styles.confirmButtonText}>Confirmar e Pagar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </>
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
  tableNumber: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: '700',
    color: COLORS.text,
  },
  sector: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  closeButton: {
    fontSize: FONT_SIZES.xl,
    color: COLORS.textSecondary,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    padding: SPACING.xxl,
    paddingBottom: SPACING.lg,
  },
  infoBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    backgroundColor: COLORS.backgroundSecondary,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
  },
  infoBadgeIcon: {
    fontSize: 14,
  },
  infoBadgeText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  profilesButton: {
    marginLeft: 'auto',
  },
  profilesButtonText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.primary,
    fontWeight: '600',
  },
  itemsContainer: {
    flex: 1,
    padding: SPACING.xxl,
    paddingTop: 0,
  },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  itemLeft: {
    flexDirection: 'row',
    gap: SPACING.md,
    flex: 1,
  },
  itemQuantity: {
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
    color: COLORS.primary,
    minWidth: 30,
  },
  itemName: {
    fontSize: FONT_SIZES.md,
    fontWeight: '500',
    color: COLORS.text,
  },
  itemObservation: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textMuted,
    fontStyle: 'italic',
    marginTop: SPACING.xs,
  },
  itemPrice: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.text,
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
    gap: SPACING.sm,
    marginTop: SPACING.lg,
  },
  newOrderButton: {
    flex: 1,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
  },
  newOrderButtonText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  splitButton: {
    flex: 1,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  splitButtonText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  payButton: {
    flex: 1,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    backgroundColor: COLORS.success,
    alignItems: 'center',
  },
  payButtonText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '85%',
    maxWidth: 450,
    maxHeight: '80%',
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.xxl,
    overflow: 'hidden',
    ...SHADOWS.xl,
  },
  modalHeader: {
    padding: SPACING.xxl,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    position: 'relative',
  },
  modalTitle: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: '700',
    color: COLORS.text,
  },
  modalSubtitle: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  modalClose: {
    position: 'absolute',
    top: SPACING.xxl,
    right: SPACING.xxl,
    fontSize: FONT_SIZES.xl,
    color: COLORS.textSecondary,
  },
  profilesList: {
    padding: SPACING.xxl,
  },
  profileItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  profileAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.text,
  },
  profileEmail: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textMuted,
    marginTop: SPACING.xs,
  },
  profileConsumed: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.primary,
    fontWeight: '600',
    marginTop: SPACING.xs,
  },
  splitContent: {
    padding: SPACING.xxl,
  },
  splitTotal: {
    fontSize: FONT_SIZES.xxxl,
    fontWeight: '700',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: SPACING.xxl,
  },
  splitTabs: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.xl,
  },
  splitTab: {
    flex: 1,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.backgroundSecondary,
    alignItems: 'center',
  },
  splitTabText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '500',
    color: COLORS.textSecondary,
  },
  peopleControl: {
    marginBottom: SPACING.xl,
  },
  peopleLabel: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
    marginBottom: SPACING.md,
  },
  peopleCounter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xxl,
  },
  counterButton: {
    width: 44,
    height: 44,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.backgroundSecondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  counterButtonText: {
    fontSize: FONT_SIZES.xl,
    color: COLORS.text,
    fontWeight: '600',
  },
  counterValue: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: '700',
    color: COLORS.text,
  },
  perPersonBox: {
    backgroundColor: COLORS.success + '15',
    padding: SPACING.xl,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
    marginBottom: SPACING.xxl,
  },
  perPersonLabel: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  perPersonValue: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: '700',
    color: COLORS.success,
  },
  confirmButton: {
    backgroundColor: COLORS.success,
    paddingVertical: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
  },
  confirmButtonText: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
