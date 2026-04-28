import React, { createContext, useContext, useState, useCallback } from 'react';
import { Product, CartItem, Table, OrderType, Additional } from '../types';
import { PRODUCTS, TABLES } from '../constants/data';

interface AppContextType {
  currentScreen: string;
  setCurrentScreen: (screen: string) => void;
  cart: CartItem[];
  addToCart: (product: Product, quantity: number, variants?: string[], modifiers?: string[], optionals?: string[], additionals?: Additional[], observations?: string) => void;
  removeFromCart: (itemId: string) => void;
  updateCartItemQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  orderType: OrderType;
  setOrderType: (type: OrderType) => void;
  selectedTable: Table | null;
  setSelectedTable: (table: Table | null) => void;
  tables: Table[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isCalculatorOpen: boolean;
  setIsCalculatorOpen: (open: boolean) => void;
  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;
  calculatorValue: string;
  setCalculatorValue: (value: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  selectedSector: string;
  setSelectedSector: (sector: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orderType, setOrderType] = useState<OrderType>('local');
  const [selectedTable, setSelectedTable] = useState<Table | null>(null);
  const [tables] = useState<Table[]>(TABLES);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [calculatorValue, setCalculatorValue] = useState('0');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [selectedSector, setSelectedSector] = useState('Principal');

  const addToCart = useCallback((
    product: Product,
    quantity: number,
    variants?: string[],
    modifiers?: string[],
    optionals?: string[],
    additionals?: Additional[],
    observations?: string
  ) => {
    const additionalTotal = additionals?.reduce((sum, adj) => adj.selected ? sum + adj.price : sum, 0) || 0;
    const totalPrice = (product.price + additionalTotal) * quantity;

    const newItem: CartItem = {
      id: `${product.id}-${Date.now()}`,
      product,
      quantity,
      variants,
      modifiers,
      optionals,
      additionals,
      observations,
      totalPrice,
    };

    setCart(prev => [...prev, newItem]);
  }, []);

  const removeFromCart = useCallback((itemId: string) => {
    setCart(prev => prev.filter(item => item.id !== itemId));
  }, []);

  const updateCartItemQuantity = useCallback((itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart(prev => prev.map(item => {
      if (item.id === itemId) {
        const additionalTotal = item.additionals?.reduce((sum, adj) => adj.selected ? sum + adj.price : sum, 0) || 0;
        return {
          ...item,
          quantity,
          totalPrice: (item.product.price + additionalTotal) * quantity,
        };
      }
      return item;
    }));
  }, [removeFromCart]);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const value = {
    currentScreen,
    setCurrentScreen,
    cart,
    addToCart,
    removeFromCart,
    updateCartItemQuantity,
    clearCart,
    orderType,
    setOrderType,
    selectedTable,
    setSelectedTable,
    tables,
    isCartOpen,
    setIsCartOpen,
    isCalculatorOpen,
    setIsCalculatorOpen,
    selectedProduct,
    setSelectedProduct,
    calculatorValue,
    setCalculatorValue,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedSector,
    setSelectedSector,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

export const formatTime = (date: Date): string => {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(minutes / 60);
  
  if (hours > 0) {
    return `${hours}h ${minutes % 60}min`;
  }
  return `${minutes}min`;
};
