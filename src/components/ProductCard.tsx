import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS } from '../colors';
import { ProductType } from '../types';

interface Props {
  product: ProductType;
  onPress?: () => void;
  onActionPress?: () => void;
}

export default function ProductCard({ product, onPress, onActionPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <View style={styles.imageWrapper}>
        <View style={styles.image}>
          <Text style={styles.imageEmoji}>🛒</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{product.discountPercent}%</Text>
          <Text style={styles.badgeOff}>OFF</Text>
        </View>
      </View>

      <View style={styles.details}>
        <Text style={styles.brand}>{product.brand}</Text>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.size}>{product.size}</Text>
        <View style={styles.priceRow}>
          <Text style={styles.price}>₹{product.price}</Text>
          <Text style={styles.originalPrice}>₹{product.originalPrice}</Text>
        </View>
      </View>

      <TouchableOpacity
        style={product.hasOptions ? styles.optionsBtn : styles.addBtn}
        onPress={onActionPress}
        activeOpacity={0.85}>
        <Text style={product.hasOptions ? styles.optionsBtnText : styles.addBtnText}>
          {product.hasOptions ? '2 options ▾' : 'Add'}
        </Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 112,
    backgroundColor: COLORS.white,
    borderRadius: 10,
    marginRight: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.gray5,
  },
  imageWrapper: {
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 90,
    backgroundColor: COLORS.gray6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageEmoji: {
    fontSize: 36,
  },
  badge: {
    position: 'absolute',
    top: 0,
    left: 0,
    backgroundColor: COLORS.tealDark,
    paddingHorizontal: 5,
    paddingVertical: 3,
    alignItems: 'center',
  },
  badgeText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: '700',
    lineHeight: 12,
  },
  badgeOff: {
    color: COLORS.white,
    fontSize: 9,
    fontWeight: '600',
    lineHeight: 11,
  },
  details: {
    padding: 8,
    flex: 1,
  },
  brand: {
    fontSize: 10,
    color: COLORS.gray2,
    marginBottom: 2,
  },
  name: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.black,
    lineHeight: 16,
    marginBottom: 3,
  },
  size: {
    fontSize: 11,
    color: COLORS.gray2,
    marginBottom: 4,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 6,
  },
  price: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.black,
  },
  originalPrice: {
    fontSize: 11,
    color: COLORS.gray3,
    textDecorationLine: 'line-through',
  },
  addBtn: {
    margin: 8,
    marginTop: 0,
    backgroundColor: COLORS.green,
    borderRadius: 6,
    paddingVertical: 7,
    alignItems: 'center',
  },
  addBtnText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '700',
  },
  optionsBtn: {
    margin: 8,
    marginTop: 0,
    borderWidth: 1.5,
    borderColor: COLORS.green,
    borderRadius: 6,
    paddingVertical: 6,
    alignItems: 'center',
  },
  optionsBtnText: {
    color: COLORS.green,
    fontSize: 12,
    fontWeight: '700',
  },
});
