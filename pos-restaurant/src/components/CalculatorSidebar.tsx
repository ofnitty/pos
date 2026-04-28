import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useApp } from '../context/AppContext';
import { COLORS, BORDER_RADIUS, SPACING, FONT_SIZES, SHADOWS } from '../constants/theme';

interface CalculatorSidebarProps {
  visible: boolean;
  onClose: () => void;
}

export const CalculatorSidebar: React.FC<CalculatorSidebarProps> = ({ visible, onClose }) => {
  const { calculatorValue, setCalculatorValue } = useApp();
  const [previousValue, setPreviousValue] = useState<string | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  if (!visible) return null;

  const inputDigit = (digit: string) => {
    if (waitingForOperand) {
      setCalculatorValue(digit);
      setWaitingForOperand(false);
    } else {
      setCalculatorValue(calculatorValue === '0' ? digit : calculatorValue + digit);
    }
  };

  const inputDot = () => {
    if (waitingForOperand) {
      setCalculatorValue('0.');
      setWaitingForOperand(false);
    } else if (!calculatorValue.includes('.')) {
      setCalculatorValue(calculatorValue + '.');
    }
  };

  const clear = () => {
    setCalculatorValue('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const deleteLast = () => {
    if (calculatorValue.length > 1) {
      setCalculatorValue(calculatorValue.slice(0, -1));
    } else {
      setCalculatorValue('0');
    }
  };

  const performOperation = (nextOperation: string) => {
    const inputValue = parseFloat(calculatorValue);

    if (previousValue === null) {
      setPreviousValue(calculatorValue);
    } else if (operation) {
      const currentValue = parseFloat(previousValue);
      let result: number;

      switch (operation) {
        case '+':
          result = currentValue + inputValue;
          break;
        case '-':
          result = currentValue - inputValue;
          break;
        case '×':
          result = currentValue * inputValue;
          break;
        case '÷':
          result = currentValue / inputValue;
          break;
        default:
          result = inputValue;
      }

      setCalculatorValue(String(result));
      setPreviousValue(String(result));
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const calculate = () => {
    if (!operation || previousValue === null) return;

    const inputValue = parseFloat(calculatorValue);
    const currentValue = parseFloat(previousValue);
    let result: number;

    switch (operation) {
      case '+':
        result = currentValue + inputValue;
        break;
      case '-':
        result = currentValue - inputValue;
        break;
      case '×':
        result = currentValue * inputValue;
        break;
      case '÷':
        result = currentValue / inputValue;
        break;
      default:
        result = inputValue;
    }

    setCalculatorValue(String(result));
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(true);
  };

  const Button = ({ 
    label, 
    onPress, 
    variant = 'default',
    wide = false 
  }: { 
    label: string; 
    onPress: () => void; 
    variant?: 'default' | 'operator' | 'action';
    wide?: boolean;
  }) => (
    <TouchableOpacity
      style={[
        styles.button,
        wide && styles.buttonWide,
        variant === 'operator' && styles.buttonOperator,
        variant === 'action' && styles.buttonAction,
      ]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.buttonText,
          variant === 'operator' && styles.buttonTextOperator,
          variant === 'action' && styles.buttonTextAction,
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.overlay}>
      <TouchableOpacity style={styles.backdrop} onPress={onClose} />
      
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Calculadora</Text>
          <TouchableOpacity onPress={onClose}>
            <Text style={styles.closeButton}>✕</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.display}>
          <Text style={styles.displayValue} numberOfLines={1}>
            {parseFloat(calculatorValue).toLocaleString('pt-BR', { maximumFractionDigits: 10 })}
          </Text>
        </View>

        <View style={styles keypad}>
          <Button label="AC" onPress={clear} variant="action" />
          <Button label="⌫" onPress={deleteLast} variant="action" />
          <Button label="÷" onPress={() => performOperation('÷')} variant="operator" />
          
          <Button label="7" onPress={() => inputDigit('7')} />
          <Button label="8" onPress={() => inputDigit('8')} />
          <Button label="9" onPress={() => inputDigit('9')} />
          <Button label="×" onPress={() => performOperation('×')} variant="operator" />
          
          <Button label="4" onPress={() => inputDigit('4')} />
          <Button label="5" onPress={() => inputDigit('5')} />
          <Button label="6" onPress={() => inputDigit('6')} />
          <Button label="-" onPress={() => performOperation('-')} variant="operator" />
          
          <Button label="1" onPress={() => inputDigit('1')} />
          <Button label="2" onPress={() => inputDigit('2')} />
          <Button label="3" onPress={() => inputDigit('3')} />
          <Button label="+" onPress={() => performOperation('+')} variant="operator" />
          
          <Button label="0" onPress={() => inputDigit('0')} wide />
          <Button label="." onPress={inputDot} />
          <Button label="=" onPress={calculate} variant="operator" />
        </View>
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
    width: 320,
    backgroundColor: COLORS.surface,
    ...SHADOWS.xl,
    padding: SPACING.xxl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  title: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.text,
  },
  closeButton: {
    fontSize: FONT_SIZES.xl,
    color: COLORS.textSecondary,
  },
  display: {
    backgroundColor: COLORS.backgroundSecondary,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.xl,
    marginBottom: SPACING.lg,
    minHeight: 80,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
  },
  displayValue: {
    fontSize: FONT_SIZES.xxxl,
    fontWeight: '600',
    color: COLORS.text,
  },
  keypad: {
    flex: 1,
    flexDirection: 'column',
    gap: SPACING.sm,
  },
  button: {
    height: 60,
    borderRadius: BORDER_RADIUS.lg,
    backgroundColor: COLORS.backgroundSecondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonWide: {
    gridColumn: 'span 2',
  },
  buttonOperator: {
    backgroundColor: COLORS.primary,
  },
  buttonAction: {
    backgroundColor: COLORS.border,
  },
  buttonText: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '600',
    color: COLORS.text,
  },
  buttonTextOperator: {
    color: '#FFFFFF',
  },
  buttonTextAction: {
    color: COLORS.textSecondary,
  },
});
