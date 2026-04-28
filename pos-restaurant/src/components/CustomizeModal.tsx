import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Modal, TextInput } from 'react-native';
import { Product, Additional } from '../types';
import { COLORS, BORDER_RADIUS, SPACING, FONT_SIZES, SHADOWS } from '../constants/theme';
import { formatCurrency } from '../context/AppContext';

interface CustomizeModalProps {
  product: Product | null;
  visible: boolean;
  onClose: () => void;
  onAddToCart: (quantity: number, variants?: string[], modifiers?: string[], optionals?: string[], additionals?: Additional[], observations?: string) => void;
}

export const CustomizeModal: React.FC<CustomizeModalProps> = ({
  product,
  visible,
  onClose,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState<string | null>(null);
  const [selectedModifiers, setSelectedModifiers] = useState<string[]>([]);
  const [selectedOptionals, setSelectedOptionals] = useState<string[]>([]);
  const [additionals, setAdditionals] = useState<Additional[]>([
    { id: 'a1', name: 'Bacon Extra', price: 8.90, selected: false },
    { id: 'a2', name: 'Queijo Extra', price: 6.90, selected: false },
    { id: 'a3', name: 'Molho Especial', price: 3.90, selected: false },
  ]);
  const [observations, setObservations] = useState('');

  if (!product) return null;

  const additionalTotal = additionals.reduce((sum, adj) => adj.selected ? sum + adj.price : sum, 0);
  const totalPrice = (product.price + additionalTotal) * quantity;

  const handleAddToCart = () => {
    onAddToCart(
      quantity,
      selectedVariant ? [selectedVariant] : undefined,
      selectedModifiers.length > 0 ? selectedModifiers : undefined,
      selectedOptionals.length > 0 ? selectedOptionals : undefined,
      additionals.filter(a => a.selected),
      observations || undefined
    );
    onClose();
  };

  const toggleAdditional = (id: string) => {
    setAdditionals(prev => prev.map(a => 
      a.id === id ? { ...a, selected: !a.selected } : a
    ));
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Image source={{ uri: product.image }} style={styles.headerImage} resizeMode="cover" />
            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.content}>
            <View style={styles.productInfo}>
              <Text style={styles.name}>{product.name}</Text>
              <Text style={styles.basePrice}>Base: {formatCurrency(product.price)}</Text>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {product.hasVariants && (
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Ponto da Carne *</Text>
                  <Text style={styles.sectionSubtitle}>Escolha uma opção</Text>
                  <View style={styles.optionsGrid}>
                    {['Ao ponto', 'Bem passado', 'Mal passado', 'Médio'].map((variant) => (
                      <TouchableOpacity
                        key={variant}
                        style={[
                          styles.optionChip,
                          selectedVariant === variant && styles.optionChipActive
                        ]}
                        onPress={() => setSelectedVariant(variant)}
                      >
                        <Text
                          style={[
                            styles.optionText,
                            selectedVariant === variant && styles.optionTextActive
                          ]}
                        >
                          {variant}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              )}

              {product.hasModifiers && (
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Modificadores</Text>
                  <Text style={styles.sectionSubtitle}>Múltipla escolha</Text>
                  <View style={styles.optionsList}>
                    {['Sem cebola', 'Sem tomate', 'Sem alface', 'Maionese à parte'].map((modifier) => (
                      <TouchableOpacity
                        key={modifier}
                        style={[
                          styles.optionRow,
                          selectedModifiers.includes(modifier) && styles.optionRowActive
                        ]}
                        onPress={() => {
                          setSelectedModifiers(prev =>
                            prev.includes(modifier)
                              ? prev.filter(m => m !== modifier)
                              : [...prev, modifier]
                          );
                        }}
                      >
                        <Text style={styles.optionRowText}>{modifier}</Text>
                        <View
                          style={[
                            styles.checkbox,
                            selectedModifiers.includes(modifier) && styles.checkboxActive
                          ]}
                        >
                          {selectedModifiers.includes(modifier) && (
                            <Text style={styles.checkmark}>✓</Text>
                          )}
                        </View>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              )}

              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Adicionais</Text>
                <Text style={styles.sectionSubtitle}>Múltipla escolha com custo extra</Text>
                <View style={styles.optionsList}>
                  {additionals.map((additional) => (
                    <TouchableOpacity
                      key={additional.id}
                      style={[
                        styles.optionRow,
                        additional.selected && styles.optionRowActive
                      ]}
                      onPress={() => toggleAdditional(additional.id)}
                    >
                      <View>
                        <Text style={styles.optionRowText}>{additional.name}</Text>
                        <Text style={styles.additionalPrice}>+{formatCurrency(additional.price)}</Text>
                      </View>
                      <View
                        style={[
                          styles.checkbox,
                          additional.selected && styles.checkboxActive
                        ]}
                      >
                        {additional.selected && <Text style={styles.checkmark}>✓</Text>}
                      </View>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Observações</Text>
                <TextInput
                  style={styles.observationInput}
                  placeholder="Ex: tirar a cebola, maionese à parte..."
                  placeholderTextColor={COLORS.textMuted}
                  value={observations}
                  onChangeText={setObservations}
                  multiline
                  textAlignVertical="top"
                />
              </View>
            </ScrollView>

            <View style={styles.footer}>
              <View style={styles.quantityControl}>
                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  <Text style={styles.quantityButtonText}>−</Text>
                </TouchableOpacity>
                <Text style={styles.quantityValue}>{quantity}</Text>
                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={() => setQuantity(quantity + 1)}
                >
                  <Text style={styles.quantityButtonText}>+</Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity 
                style={[
                  styles.addButton,
                  product.hasVariants && !selectedVariant && styles.addButtonDisabled
                ]} 
                onPress={handleAddToCart}
              >
                <Text style={styles.addButtonText}>
                  Adicionar • {formatCurrency(totalPrice)}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: BORDER_RADIUS.xxl,
    borderTopRightRadius: BORDER_RADIUS.xxl,
    maxHeight: '85%',
    ...SHADOWS.xl,
  },
  header: {
    height: 120,
    position: 'relative',
  },
  headerImage: {
    width: '100%',
    height: '100%',
  },
  closeButton: {
    position: 'absolute',
    top: SPACING.md,
    right: SPACING.md,
    width: 32,
    height: 32,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: FONT_SIZES.lg,
    color: COLORS.text,
  },
  content: {
    padding: SPACING.xxl,
  },
  productInfo: {
    marginBottom: SPACING.xl,
  },
  name: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  basePrice: {
    fontSize: FONT_SIZES.md,
    color: COLORS.primary,
    fontWeight: '600',
  },
  section: {
    marginBottom: SPACING.xxl,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  sectionSubtitle: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    marginBottom: SPACING.md,
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  optionChip: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.backgroundSecondary,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  optionChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  optionText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  optionTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  optionsList: {
    gap: SPACING.sm,
  },
  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.backgroundSecondary,
  },
  optionRowActive: {
    backgroundColor: COLORS.primary + '15',
  },
  optionRowText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.text,
  },
  additionalPrice: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
  },
  observationInput: {
    backgroundColor: COLORS.backgroundSecondary,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    fontSize: FONT_SIZES.md,
    color: COLORS.text,
    minHeight: 80,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    paddingTop: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.backgroundSecondary,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
  },
  quantityButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityButtonText: {
    fontSize: FONT_SIZES.xl,
    color: COLORS.text,
    fontWeight: '600',
  },
  quantityValue: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.text,
    minWidth: 40,
    textAlign: 'center',
  },
  addButton: {
    flex: 1,
    backgroundColor: COLORS.success,
    paddingVertical: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
  },
  addButtonDisabled: {
    backgroundColor: COLORS.border,
  },
  addButtonText: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
