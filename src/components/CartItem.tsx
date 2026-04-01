import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../colors';
import { CartItemType } from '../types';
import QuantityStepper from './QuantityStepper';

interface Props {
  item: CartItemType;
  onQuantityChange: (id: string, quantity: number) => void;
}

export default function CartItem({ item, onQuantityChange }: Props) {
  return (
    <View style={styles.container}>
      {/* Product image placeholder */}
      <View style={styles.image}>
        <Text style={styles.imageEmoji}>🛍</Text>
      </View>

      {/* Info */}
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>
          {item.name}
        </Text>
        <Text style={styles.variant}>{item.variant}</Text>
      </View>

      {/* Stepper + price */}
      <View style={styles.right}>
        <QuantityStepper
          quantity={item.quantity}
          onDecrement={() =>
            onQuantityChange(item.id, Math.max(0, item.quantity - 1))
          }
          onIncrement={() => onQuantityChange(item.id, item.quantity + 1)}
        />
        <View style={styles.priceRow}>
          <Text style={styles.price}>₹{item.price}</Text>
          {item.originalPrice !== item.price && (
            <Text style={styles.originalPrice}>₹{item.originalPrice}</Text>
          )}
          {item.originalPrice === item.price && (
            <Text style={styles.originalPriceStrike}>₹{item.originalPrice}</Text>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 12,
  },
  image: {
    width: 58,
    height: 58,
    borderRadius: 8,
    backgroundColor: COLORS.gray6,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    borderWidth: 1,
    borderColor: COLORS.gray5,
  },
  imageEmoji: {
    fontSize: 28,
  },
  info: {
    flex: 1,
    paddingRight: 8,
  },
  name: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.black,
    lineHeight: 18,
    marginBottom: 3,
  },
  variant: {
    fontSize: 12,
    color: COLORS.gray2,
  },
  right: {
    alignItems: 'flex-end',
    gap: 6,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  price: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.black,
  },
  originalPrice: {
    fontSize: 12,
    color: COLORS.gray3,
  },
  originalPriceStrike: {
    fontSize: 12,
    color: COLORS.gray3,
    textDecorationLine: 'line-through',
  },
});
