import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useEffect, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../colors';
import OptionsBottomSheet from '../components/OptionsBottomSheet';
import ProductCard from '../components/ProductCard';
import { mockProductOptions, mockSuggestedProducts } from '../data/mockData';
import { ProductOptionType, RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'ProductDetail'>;

const IMAGE_DOTS = 5;

export default function ProductDetailScreen({ route, navigation }: Props) {
  const { product } = route.params;
  const [activeDot, setActiveDot] = useState(1);
  const [sheetVisible, setSheetVisible] = useState(false);
  const [options, setOptions] = useState<ProductOptionType[]>(mockProductOptions);

  useEffect(() => {
    navigation.setOptions({
      title: product.name,
      headerRight: () => (
        <TouchableOpacity style={styles.shareBtn}>
          <Text style={styles.shareIcon}>⤴</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation, product.name]);

  function handleOptionChange(id: string, quantity: number) {
    setOptions(prev => prev.map(o => (o.id === id ? { ...o, quantity } : o)));
  }

  function handleConfirm() {
    setSheetVisible(false);
  }

  return (
    <SafeAreaView style={styles.root} edges={['bottom']}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* ── Product image card ── */}
        <View style={styles.imageCard}>
          {/* Discount badge */}
          <View style={styles.discountBadge}>
            <Text style={styles.discountPct}>{product.discountPercent}%</Text>
            <Text style={styles.discountOff}>OFF</Text>
          </View>

          {/* Image placeholder */}
          <View style={styles.imageArea}>
            <Text style={styles.imageEmoji}>🍫</Text>
          </View>

          {/* Pagination dots */}
          <View style={styles.dotsRow}>
            {Array.from({ length: IMAGE_DOTS }).map((_, i) => (
              <View
                key={i}
                style={[styles.dot, i === activeDot && styles.dotActive]}
              />
            ))}
          </View>

          {/* Product info */}
          <Text style={styles.brand}>{product.brand}</Text>
          <Text style={styles.productName}>{product.name}</Text>
          <Text style={styles.productName}>{product.name}</Text>
          <Text style={styles.size}>{product.size}</Text>
          <View style={styles.priceRow}>
            <View style={styles.priceLeft}>
              <Text style={styles.price}>₹{product.price}</Text>
              <Text style={styles.originalPrice}>₹{product.originalPrice}</Text>
            </View>
            <TouchableOpacity
              style={styles.optionsBtn}
              onPress={() => setSheetVisible(true)}>
              <Text style={styles.optionsBtnText}>2 options ▾</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ── Similar products ── */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Similiar product</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {mockSuggestedProducts.map(p => (
              <ProductCard
                key={p.id}
                product={p}
                onPress={() => navigation.push('ProductDetail', { product: p })}
                onActionPress={() => navigation.push('ProductDetail', { product: p })}
              />
            ))}
          </ScrollView>
        </View>

        {/* ── Description ── */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{product.description}</Text>
        </View>

        {/* ── Customers also bought ── */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Customers also bought</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {mockSuggestedProducts.map(p => (
              <ProductCard
                key={p.id}
                product={p}
                onPress={() => navigation.push('ProductDetail', { product: p })}
                onActionPress={() => navigation.push('ProductDetail', { product: p })}
              />
            ))}
          </ScrollView>
        </View>

      </ScrollView>

      {/* ── Options bottom sheet ── */}
      <OptionsBottomSheet
        visible={sheetVisible}
        productName={product.name}
        options={options}
        onClose={() => setSheetVisible(false)}
        onConfirm={handleConfirm}
        onOptionChange={handleOptionChange}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.screenBg,
  },
  shareBtn: {
    padding: 4,
  },
  shareIcon: {
    fontSize: 20,
    color: COLORS.gray1,
  },

  // Image card
  imageCard: {
    backgroundColor: COLORS.white,
    margin: 12,
    borderRadius: 14,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  discountBadge: {
    position: 'absolute',
    top: 0,
    left: 0,
    backgroundColor: COLORS.tealDark,
    borderTopLeftRadius: 14,
    borderBottomRightRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignItems: 'center',
  },
  discountPct: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '800',
    lineHeight: 16,
  },
  discountOff: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: '700',
    lineHeight: 14,
  },
  imageArea: {
    height: 180,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  imageEmoji: {
    fontSize: 100,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    marginBottom: 16,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.gray4,
  },
  dotActive: {
    backgroundColor: COLORS.orange,
    width: 9,
    height: 9,
    borderRadius: 5,
  },
  brand: {
    fontSize: 13,
    color: COLORS.gray2,
    marginBottom: 4,
  },
  productName: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.black,
    lineHeight: 22,
  },
  size: {
    fontSize: 13,
    color: COLORS.gray2,
    marginTop: 6,
    marginBottom: 10,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  priceLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  price: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.black,
  },
  originalPrice: {
    fontSize: 14,
    color: COLORS.gray3,
    textDecorationLine: 'line-through',
  },
  optionsBtn: {
    borderWidth: 1.5,
    borderColor: COLORS.green,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  optionsBtnText: {
    color: COLORS.green,
    fontSize: 14,
    fontWeight: '700',
  },

  // Sections
  section: {
    backgroundColor: COLORS.white,
    margin: 12,
    marginTop: 0,
    borderRadius: 12,
    padding: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.black,
    marginBottom: 12,
  },
  description: {
    fontSize: 13,
    color: COLORS.gray2,
    lineHeight: 20,
  },
});
