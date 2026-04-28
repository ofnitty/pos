import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Dimensions, Modal } from 'react-native';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/ProductCard';
import { BottomBar } from '../components/BottomBar';
import { ProductDetailModal } from '../components/ProductDetailModal';
import { CustomizeModal } from '../components/CustomizeModal';
import { CartSidebar } from '../components/CartSidebar';
import { CalculatorSidebar } from '../components/CalculatorSidebar';
import { CATEGORIES, PRODUCTS } from '../constants/data';
import { COLORS, SPACING } from '../constants/theme';

const { width } = Dimensions.get('window');
const numColumns = Math.floor(width / 200);

export const CatalogScreen: React.FC = () => {
  const {
    cart,
    addToCart,
    setCurrentScreen,
    isCartOpen,
    setIsCartOpen,
    isCalculatorOpen,
    setIsCalculatorOpen,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    selectedProduct,
    setSelectedProduct,
  } = useApp();

  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showCustomizeModal, setShowCustomizeModal] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(selectedProduct);

  const cartTotal = cart.reduce((sum, item) => sum + item.totalPrice, 0);
  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const filteredProducts = PRODUCTS.filter(product => {
    const matchesCategory = selectedCategory === 'Todos' || product.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleProductPress = (product: typeof PRODUCTS[0]) => {
    setCurrentProduct(product);
    setShowDetailModal(true);
  };

  const handleCustomize = () => {
    setShowDetailModal(false);
    setShowCustomizeModal(true);
  };

  const handleAddToCart = (
    quantity: number,
    variants?: string[],
    modifiers?: string[],
    optionals?: string[],
    additionals?: any[],
    observations?: string
  ) => {
    if (currentProduct) {
      addToCart(currentProduct, quantity, variants, modifiers, optionals, additionals, observations);
      setShowCustomizeModal(false);
      setCurrentProduct(null);
    }
  };

  const renderProduct = ({ item }: { item: typeof PRODUCTS[0] }) => (
    <View style={styles.productContainer}>
      <ProductCard product={item} onPress={() => handleProductPress(item)} />
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredProducts}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id}
        numColumns={numColumns}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.columnWrapper}
        showsVerticalScrollIndicator={false}
      />

      <BottomBar
        cartTotal={cartTotal}
        cartItemsCount={cartItemsCount}
        onBack={() => setCurrentScreen('home')}
        onSearch={() => setIsSearchExpanded(!isSearchExpanded)}
        onCalculator={() => setIsCalculatorOpen(true)}
        onFullscreen={() => {}}
        onViewOrder={() => setIsCartOpen(true)}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        categories={CATEGORIES}
        isSearchExpanded={isSearchExpanded}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <ProductDetailModal
        product={currentProduct}
        visible={showDetailModal}
        onClose={() => {
          setShowDetailModal(false);
          setCurrentProduct(null);
        }}
        onCustomize={handleCustomize}
      />

      <CustomizeModal
        product={currentProduct}
        visible={showCustomizeModal}
        onClose={() => {
          setShowCustomizeModal(false);
          setCurrentProduct(null);
        }}
        onAddToCart={handleAddToCart}
      />

      <CartSidebar
        visible={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />

      <CalculatorSidebar
        visible={isCalculatorOpen}
        onClose={() => setIsCalculatorOpen(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.backgroundSecondary,
  },
  listContent: {
    padding: SPACING.lg,
    paddingBottom: 100,
  },
  columnWrapper: {
    gap: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  productContainer: {
    flex: 1,
    maxWidth: (width - SPACING.lg * 3) / numColumns,
  },
});
