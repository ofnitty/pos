import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Modal } from 'react-native';
import { Product } from '../types';
import { COLORS, BORDER_RADIUS, SPACING, FONT_SIZES, SHADOWS } from '../constants/theme';
import { formatCurrency } from '../context/AppContext';

interface ProductDetailModalProps {
  product: Product | null;
  visible: boolean;
  onClose: () => void;
  onCustomize: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  visible,
  onClose,
  onCustomize,
}) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  if (!product) return null;

  const allImages = product.images || [product.image];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeButtonText}>✕</Text>
          </TouchableOpacity>

          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.imageSection}>
              <Image 
                source={{ uri: allImages[selectedImageIndex] }} 
                style={styles.mainImage} 
                resizeMode="cover" 
              />
              
              {allImages.length > 1 && (
                <ScrollView 
                  horizontal 
                  showsHorizontalScrollIndicator={false}
                  style={styles.thumbnailsContainer}
                >
                  {allImages.map((img, index) => (
                    <TouchableOpacity
                      key={index}
                      style={[
                        styles.thumbnail,
                        selectedImageIndex === index && styles.thumbnailActive
                      ]}
                      onPress={() => setSelectedImageIndex(index)}
                    >
                      <Image source={{ uri: img }} style={styles.thumbnailImage} resizeMode="cover" />
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              )}
            </View>

            <View style={styles.content}>
              <View style={styles.header}>
                <View>
                  <Text style={styles.name}>{product.name}</Text>
                  <Text style={styles.category}>{product.category}</Text>
                </View>
                <Text style={styles.price}>{formatCurrency(product.price)}</Text>
              </View>

              <Text style={styles.description}>{product.description}</Text>

              {(product.hasVariants || product.hasModifiers || product.hasOptionals || product.hasAdditionals) && (
                <View style={styles.optionsSection}>
                  <Text style={styles.optionsTitle}>Opções e personalização</Text>
                  
                  <View style={styles.optionsList}>
                    {product.hasVariants && (
                      <View style={styles.optionItem}>
                        <View style={styles.optionDot} />
                        <Text style={styles.optionText}>Variantes disponíveis</Text>
                      </View>
                    )}
                    {product.hasModifiers && (
                      <View style={styles.optionItem}>
                        <View style={styles.optionDot} />
                        <Text style={styles.optionText}>Modificadores</Text>
                      </View>
                    )}
                    {product.hasOptionals && (
                      <View style={styles.optionItem}>
                        <View style={styles.optionDot} />
                        <Text style={styles.optionText}>Opcionais</Text>
                      </View>
                    )}
                    {product.hasAdditionals && (
                      <View style={styles.optionItem}>
                        <View style={styles.optionDot} />
                        <Text style={styles.optionText}>Adicionais</Text>
                      </View>
                    )}
                  </View>
                </View>
              )}

              <TouchableOpacity 
                style={styles.customizeButton}
                onPress={onCustomize}
              >
                <Text style={styles.customizeButtonText}>Personalizar e Adicionar</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    width: '90%',
    maxWidth: 500,
    maxHeight: '85%',
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.xxl,
    overflow: 'hidden',
    ...SHADOWS.xl,
  },
  closeButton: {
    position: 'absolute',
    top: SPACING.lg,
    right: SPACING.lg,
    width: 36,
    height: 36,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.backgroundSecondary,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  closeButtonText: {
    fontSize: FONT_SIZES.lg,
    color: COLORS.textSecondary,
  },
  imageSection: {
    height: 300,
    backgroundColor: COLORS.backgroundSecondary,
  },
  mainImage: {
    width: '100%',
    height: '100%',
  },
  thumbnailsContainer: {
    position: 'absolute',
    bottom: SPACING.lg,
    left: SPACING.lg,
    right: SPACING.lg,
  },
  thumbnail: {
    width: 60,
    height: 60,
    borderRadius: BORDER_RADIUS.md,
    marginRight: SPACING.sm,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  thumbnailActive: {
    borderColor: '#FFFFFF',
  },
  thumbnailImage: {
    width: '100%',
    height: '100%',
  },
  content: {
    padding: SPACING.xxl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.md,
  },
  name: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  category: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  price: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.primary,
  },
  description: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
    lineHeight: 24,
    marginBottom: SPACING.xxl,
  },
  optionsSection: {
    marginBottom: SPACING.xxl,
  },
  optionsTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  optionsList: {
    gap: SPACING.md,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  optionDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
  },
  optionText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
  },
  customizeButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
  },
  customizeButtonText: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
