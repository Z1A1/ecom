import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../colors';
import CartItem from '../components/CartItem';
import CouponCard from '../components/CouponCard';
import ProductCard from '../components/ProductCard';
import { mockCartItems, mockCoupons, mockProductDetail, mockSuggestedProducts } from '../data/mockData';
import { CartItemType, CouponType, RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Cart'>;

const DELIVERY_CHIPS = ["Don't ring the bell", "Don't call", 'Leave order with guard'];

export default function CartScreen({ navigation }: Props) {
  const [cartItems, setCartItems] = useState<CartItemType[]>(mockCartItems);
  const [coupons, setCoupons] = useState<CouponType[]>(mockCoupons);
  const [selectedChips, setSelectedChips] = useState<string[]>([]);
  const [instructionText, setInstructionText] = useState('');

  const itemTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = 444;
  const platformFee = 444;
  const deliveryFee = 0;
  const totalPayable = itemTotal - discount - platformFee + deliveryFee;

  function handleQuantityChange(id: string, quantity: number) {
    if (quantity === 0) {
      setCartItems(prev => prev.filter(i => i.id !== id));
    } else {
      setCartItems(prev =>
        prev.map(i => (i.id === id ? { ...i, quantity } : i)),
      );
    }
  }

  function handleCouponToggle(id: string) {
    setCoupons(prev =>
      prev.map(c => (c.id === id ? { ...c, applied: !c.applied } : { ...c, applied: false })),
    );
  }

  function toggleChip(chip: string) {
    setSelectedChips(prev =>
      prev.includes(chip) ? prev.filter(c => c !== chip) : [...prev, chip],
    );
  }

  const appliedCoupon = coupons.find(c => c.applied);

  return (
    <SafeAreaView style={styles.root} edges={['bottom']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>

        {/* ── Savings banner ── */}
        <View style={styles.savingsBanner}>
          <Text style={styles.savingsBannerText}>
            🎉 You are saving <Text style={styles.savingsBold}>₹99</Text> with this order!
          </Text>
        </View>

        {/* ── Warning banner ── */}
        <View style={styles.warningCard}>
          <View style={styles.warningInner}>
            <Text style={styles.warningIcon}>⚠️</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.warningText}>
                Your order might be delayed due to high demand
              </Text>
              <Text style={styles.warningText}>
                Your order might be delayed due to high demand
              </Text>
            </View>
          </View>
        </View>

        {/* ── Cart items card ── */}
        <View style={styles.card}>
          {cartItems.map((item, index) => (
            <View key={item.id}>
              <CartItem item={item} onQuantityChange={handleQuantityChange} />
              {index < cartItems.length - 1 && <View style={styles.divider} />}
            </View>
          ))}
        </View>

        {/* ── Did you forget? ── */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Did you forget?</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.horizontalScroll}>
            {mockSuggestedProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onPress={() => navigation.navigate('ProductDetail', { product })}
                onActionPress={() => navigation.navigate('ProductDetail', { product })}
              />
            ))}
          </ScrollView>
        </View>

        {/* ── Top coupons ── */}
        <View style={[styles.card, styles.couponCard]}>
          <Text style={styles.couponHeader}>
            <Text style={{ color: COLORS.teal }}>%</Text>
            {'  '}Top coupons for you{'  '}
            <Text style={{ color: COLORS.teal }}>%</Text>
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.horizontalScroll}>
            {coupons.map(coupon => (
              <CouponCard key={coupon.id} coupon={coupon} onToggle={handleCouponToggle} />
            ))}
          </ScrollView>

          {appliedCoupon && (
            <Text style={styles.savingsCouponText}>
              🎉 You are saving{' '}
              <Text style={styles.savingsCouponBold}>₹{appliedCoupon.discount}</Text>
              {' '}with this coupon 🎉
            </Text>
          )}

          <TouchableOpacity style={styles.viewMoreRow}>
            <Text style={styles.viewMoreText}>View more coupons and offers</Text>
            <Text style={styles.viewMoreArrow}> ›</Text>
          </TouchableOpacity>
        </View>

        {/* ── Cashback banner ── */}
        <View style={styles.card}>
          <View style={styles.cashbackRow}>
            <View style={styles.cashbackIcon}>
              <Text style={{ fontSize: 20 }}>💰</Text>
            </View>
            <Text style={styles.cashbackText}>
              Yay! You've received a cashback of{' '}
              <Text style={styles.cashbackBold}>₹200</Text>
              {'\n'}
              <Text style={styles.cashbackSub}>
                The cashback will be added in your Aforro wallet
              </Text>
            </Text>
          </View>
        </View>

        {/* ── Delivery instructions ── */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Delivery instructions</Text>
          <View style={styles.chipsRow}>
            {DELIVERY_CHIPS.map(chip => (
              <TouchableOpacity
                key={chip}
                style={[
                  styles.chip,
                  selectedChips.includes(chip) && styles.chipSelected,
                ]}
                onPress={() => toggleChip(chip)}>
                <Text
                  style={[
                    styles.chipText,
                    selectedChips.includes(chip) && styles.chipTextSelected,
                  ]}>
                  {chip}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <TextInput
            style={styles.instructionInput}
            placeholder="Type in any other instructions..."
            placeholderTextColor={COLORS.gray3}
            value={instructionText}
            onChangeText={setInstructionText}
            multiline
          />
        </View>

        {/* ── Order summary ── */}
        <View style={styles.summarySpacer} />
        <View style={styles.summaryRow}>
          <View style={styles.summaryLabelRow}>
            <Text style={styles.summaryLabel}>Item total</Text>
            <View style={styles.savedChip}>
              <Text style={styles.savedChipText}>Saved ₹20</Text>
            </View>
          </View>
          <Text style={styles.summaryValue}>₹{itemTotal}</Text>
        </View>
        <View style={styles.summaryRow}>
          <View>
            <Text style={styles.summaryLabel}>📦 Delivery fee</Text>
            <Text style={styles.freeDeliveryHint}>Add items worth ₹20 to get free delivery</Text>
          </View>
          <View style={styles.summaryRight}>
            <Text style={styles.strikeValue}>₹{itemTotal}</Text>
            <Text style={styles.freeText}> FREE</Text>
          </View>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>🏷 Discount</Text>
          <Text style={styles.summaryValueRed}>-₹{discount}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>🔖 Platform fee</Text>
          <Text style={styles.summaryValueRed}>-₹{platformFee}</Text>
        </View>
        <View style={[styles.summaryRow, styles.totalRow]}>
          <Text style={styles.totalLabel}>Total payable amount</Text>
          <Text style={styles.totalValue}>₹{totalPayable}</Text>
        </View>

        {/* ── Bottom savings wave ── */}
        <View style={styles.bottomBanner}>
          <Text style={styles.bottomBannerText}>
            You are saving <Text style={styles.bottomBannerBold}>₹99</Text> with this order!
          </Text>
        </View>

        {/* ── Cancellation policy ── */}
        <View style={styles.policyCard}>
          <Text style={styles.policyTitle}>Cancellation policy</Text>
          <Text style={styles.policyText}>
            You can cancel your order for free within the first 90 seconds. After that, a
            cancellation fee will apply.
          </Text>
        </View>

      </ScrollView>

      {/* ── Sticky bottom bar ── */}
      <View style={styles.bottomBar}>
        <View style={styles.bottomBarLeft}>
          <Text style={styles.bottomBarDelivery}>📍 Deliver in 30–60 mins ⚡</Text>
          <Text style={styles.bottomBarAddress} numberOfLines={1}>
            Home | Plot no.10, Khasra no.873, Raw...
          </Text>
          <Text style={styles.bottomBarChange}>Change</Text>
        </View>
        <View style={styles.bottomBarRight}>
          <Text style={styles.bottomBarLabel}>To Pay</Text>
          <Text style={styles.bottomBarAmount}>₹{totalPayable}</Text>
          <TouchableOpacity style={styles.proceedBtn}>
            <Text style={styles.proceedBtnText}>Proceed</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.screenBg,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 12,
  },

  // Savings banner
  savingsBanner: {
    backgroundColor: COLORS.tealBg,
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  savingsBannerText: {
    fontSize: 13,
    color: COLORS.tealDark,
    fontWeight: '500',
  },
  savingsBold: {
    fontWeight: '800',
    color: COLORS.tealDark,
  },

  // Warning
  warningCard: {
    margin: 12,
    marginBottom: 0,
    backgroundColor: COLORS.white,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: COLORS.yellow,
    padding: 12,
  },
  warningInner: {
    flexDirection: 'row',
    gap: 8,
  },
  warningIcon: {
    fontSize: 16,
    marginTop: 1,
  },
  warningText: {
    fontSize: 12,
    color: COLORS.gray1,
    lineHeight: 18,
  },

  // Cards
  card: {
    margin: 12,
    marginBottom: 0,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.divider,
    marginVertical: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.black,
    marginBottom: 12,
  },
  horizontalScroll: {
    marginHorizontal: -2,
  },

  // Coupons
  couponCard: {
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: COLORS.gray4,
  },
  couponHeader: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.black,
    textAlign: 'center',
    marginBottom: 16,
  },
  savingsCouponText: {
    textAlign: 'center',
    fontSize: 13,
    color: COLORS.gray1,
    marginTop: 14,
    marginBottom: 4,
  },
  savingsCouponBold: {
    fontWeight: '800',
    color: COLORS.green,
  },
  viewMoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
    marginTop: 8,
  },
  viewMoreText: {
    fontSize: 13,
    color: COLORS.gray1,
    fontWeight: '500',
  },
  viewMoreArrow: {
    fontSize: 16,
    color: COLORS.gray2,
  },

  // Cashback
  cashbackRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  cashbackIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.tealBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cashbackText: {
    flex: 1,
    fontSize: 13,
    color: COLORS.black,
    lineHeight: 18,
  },
  cashbackBold: {
    fontWeight: '700',
  },
  cashbackSub: {
    color: COLORS.gray2,
    fontSize: 12,
  },

  // Delivery instructions
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  chip: {
    borderWidth: 1,
    borderColor: COLORS.gray4,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  chipSelected: {
    borderColor: COLORS.green,
    backgroundColor: COLORS.greenBg,
  },
  chipText: {
    fontSize: 12,
    color: COLORS.gray2,
  },
  chipTextSelected: {
    color: COLORS.green,
    fontWeight: '600',
  },
  instructionInput: {
    borderWidth: 1,
    borderColor: COLORS.gray5,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 13,
    color: COLORS.black,
    minHeight: 40,
  },

  // Order summary
  summarySpacer: {
    height: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
  },
  summaryLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  summaryLabel: {
    fontSize: 13,
    color: COLORS.gray1,
  },
  savedChip: {
    backgroundColor: COLORS.green,
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  savedChipText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: '700',
  },
  summaryValue: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.black,
  },
  summaryValueRed: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.green,
  },
  summaryRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  strikeValue: {
    fontSize: 13,
    color: COLORS.gray3,
    textDecorationLine: 'line-through',
  },
  freeText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.green,
  },
  freeDeliveryHint: {
    fontSize: 11,
    color: COLORS.red,
    marginTop: 2,
  },
  totalRow: {
    paddingVertical: 14,
    borderBottomWidth: 0,
  },
  totalLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.black,
  },
  totalValue: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.black,
  },

  // Bottom wave banner
  bottomBanner: {
    backgroundColor: COLORS.tealBg,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    marginTop: 12,
  },
  bottomBannerText: {
    fontSize: 13,
    color: COLORS.tealDark,
    fontWeight: '500',
  },
  bottomBannerBold: {
    fontWeight: '800',
  },

  // Cancellation policy
  policyCard: {
    margin: 12,
    marginTop: 0,
    padding: 14,
  },
  policyTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.black,
    marginBottom: 6,
  },
  policyText: {
    fontSize: 12,
    color: COLORS.gray2,
    lineHeight: 18,
  },

  // Sticky bottom bar
  bottomBar: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.gray5,
    paddingHorizontal: 14,
    paddingVertical: 10,
    alignItems: 'center',
    gap: 12,
  },
  bottomBarLeft: {
    flex: 1,
  },
  bottomBarDelivery: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.gray1,
  },
  bottomBarAddress: {
    fontSize: 11,
    color: COLORS.gray2,
    marginTop: 1,
    marginBottom: 1,
  },
  bottomBarChange: {
    fontSize: 12,
    color: COLORS.green,
    fontWeight: '700',
  },
  bottomBarRight: {
    alignItems: 'flex-end',
    gap: 2,
  },
  bottomBarLabel: {
    fontSize: 11,
    color: COLORS.gray2,
  },
  bottomBarAmount: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.black,
  },
  proceedBtn: {
    backgroundColor: COLORS.green,
    borderRadius: 8,
    paddingHorizontal: 24,
    paddingVertical: 10,
    marginTop: 4,
  },
  proceedBtnText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '700',
  },
});
