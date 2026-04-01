import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS } from '../colors';

interface Props {
  quantity: number;
  onDecrement: () => void;
  onIncrement: () => void;
  size?: 'sm' | 'md';
}

export default function QuantityStepper({
  quantity,
  onDecrement,
  onIncrement,
  size = 'md',
}: Props) {
  const isSmall = size === 'sm';
  return (
    <View style={[styles.container, isSmall && styles.containerSm]}>
      <TouchableOpacity
        onPress={onDecrement}
        style={[styles.btn, isSmall && styles.btnSm]}>
        <Text style={[styles.btnText, isSmall && styles.btnTextSm]}>−</Text>
      </TouchableOpacity>
      <View style={styles.divider} />
      <Text style={[styles.qty, isSmall && styles.qtySm]}>{quantity}</Text>
      <View style={styles.divider} />
      <TouchableOpacity
        onPress={onIncrement}
        style={[styles.btn, isSmall && styles.btnSm]}>
        <Text style={[styles.btnText, isSmall && styles.btnTextSm]}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.green,
    borderRadius: 6,
    overflow: 'hidden',
    height: 30,
    width: 86,
  },
  containerSm: {
    height: 26,
    width: 76,
  },
  btn: {
    width: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnSm: {
    width: 24,
  },
  btnText: {
    color: COLORS.green,
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 20,
  },
  btnTextSm: {
    fontSize: 14,
  },
  divider: {
    width: 1,
    height: '100%',
    backgroundColor: COLORS.green,
  },
  qty: {
    flex: 1,
    textAlign: 'center',
    color: COLORS.black,
    fontSize: 14,
    fontWeight: '600',
  },
  qtySm: {
    fontSize: 13,
  },
});
