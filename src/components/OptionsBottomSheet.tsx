import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Dimensions,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { COLORS } from '../colors';
import { ProductOptionType } from '../types';
import QuantityStepper from './QuantityStepper';

interface Props {
  visible: boolean;
  productName: string;
  options: ProductOptionType[];
  onClose: () => void;
  onConfirm: (options: ProductOptionType[]) => void;
  onOptionChange: (id: string, quantity: number) => void;
}

const SCREEN_HEIGHT = Dimensions.get('window').height;

export default function OptionsBottomSheet({
  visible,
  productName,
  options,
  onClose,
  onConfirm,
  onOptionChange,
}: Props) {
  const slideAnim = useRef(new Animated.Value(SCREEN_HEIGHT)).current;

  useEffect(() => {
    if (visible) {
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 280,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: SCREEN_HEIGHT,
        duration: 220,
        useNativeDriver: true,
      }).start();
    }
  }, [visible, slideAnim]);

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.backdrop} />
      </TouchableWithoutFeedback>

      <Animated.View
        style={[styles.sheet, { transform: [{ translateY: slideAnim }] }]}>
        {/* Handle bar */}
        <View style={styles.handleBar} />

        {/* Product title */}
        <Text style={styles.productTitle} numberOfLines={2}>
          {productName}
        </Text>
        <Text style={styles.productTitle} numberOfLines={1}>
          {productName}
        </Text>

        {/* Options list */}
        {options.map((opt, index) => (
          <View key={opt.id}>
            <View style={styles.optionRow}>
              <View style={styles.optionLeft}>
                {/* badge + image */}
                <View style={styles.optionImageWrapper}>
                  <View style={styles.optionImage}>
                    <Text style={{ fontSize: 22 }}>🛍</Text>
                  </View>
                  <View style={styles.countBadge}>
                    <Text style={styles.countBadgeText}>3</Text>
                  </View>
                </View>
                <View style={styles.optionInfo}>
                  <Text style={styles.optionSize}>{opt.size}</Text>
                  <View style={styles.optionPriceRow}>
                    <Text style={styles.optionPrice}>₹{opt.price}</Text>
                    <Text style={styles.optionOriginalPrice}>₹{opt.originalPrice}</Text>
                  </View>
                </View>
              </View>

              {opt.quantity > 0 ? (
                <QuantityStepper
                  quantity={opt.quantity}
                  size="sm"
                  onDecrement={() => onOptionChange(opt.id, Math.max(0, opt.quantity - 1))}
                  onIncrement={() => onOptionChange(opt.id, opt.quantity + 1)}
                />
              ) : (
                <TouchableOpacity
                  style={styles.addBtn}
                  onPress={() => onOptionChange(opt.id, 1)}>
                  <Text style={styles.addBtnText}>Add</Text>
                </TouchableOpacity>
              )}
            </View>
            {index < options.length - 1 && <View style={styles.optionDivider} />}
          </View>
        ))}

        {/* Confirm button */}
        <TouchableOpacity style={styles.confirmBtn} onPress={() => onConfirm(options)}>
          <Text style={styles.confirmBtnText}>Confirm</Text>
        </TouchableOpacity>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  sheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 16,
    paddingBottom: 32,
    paddingTop: 12,
  },
  handleBar: {
    width: 40,
    height: 4,
    backgroundColor: COLORS.gray4,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 16,
  },
  productTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.black,
    marginBottom: 4,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  optionImageWrapper: {
    position: 'relative',
    marginRight: 12,
  },
  optionImage: {
    width: 52,
    height: 52,
    borderRadius: 8,
    backgroundColor: COLORS.gray6,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.gray5,
  },
  countBadge: {
    position: 'absolute',
    top: -6,
    left: -6,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.orange,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countBadgeText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: '700',
  },
  optionInfo: {
    flex: 1,
  },
  optionSize: {
    fontSize: 13,
    color: COLORS.gray2,
    marginBottom: 4,
  },
  optionPriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  optionPrice: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.black,
  },
  optionOriginalPrice: {
    fontSize: 12,
    color: COLORS.gray3,
    textDecorationLine: 'line-through',
  },
  addBtn: {
    backgroundColor: COLORS.green,
    borderRadius: 8,
    paddingHorizontal: 22,
    paddingVertical: 8,
  },
  addBtnText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '700',
  },
  optionDivider: {
    height: 1,
    backgroundColor: COLORS.divider,
  },
  confirmBtn: {
    backgroundColor: COLORS.green,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 16,
  },
  confirmBtnText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
  },
});
