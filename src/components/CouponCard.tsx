import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS } from '../colors';
import { CouponType } from '../types';

interface Props {
  coupon: CouponType;
  onToggle: (id: string) => void;
}

export default function CouponCard({ coupon, onToggle }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.circle}>
        <Text style={styles.circleAmount}>₹{coupon.discount}</Text>
        <Text style={styles.circleOff}>OFF</Text>
      </View>
      <Text style={styles.description} numberOfLines={2}>
        {coupon.description}
      </Text>
      <Text style={styles.code}>{coupon.code}</Text>
      <TouchableOpacity
        style={coupon.applied ? styles.appliedBtn : styles.applyBtn}
        onPress={() => onToggle(coupon.id)}>
        <Text style={coupon.applied ? styles.appliedText : styles.applyText}>
          {coupon.applied ? '✓ APPLIED' : 'APPLY'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 110,
    alignItems: 'center',
    marginRight: 16,
  },
  circle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: COLORS.teal,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  circleAmount: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '800',
    lineHeight: 18,
  },
  circleOff: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: '700',
  },
  description: {
    fontSize: 10,
    color: COLORS.gray2,
    textAlign: 'center',
    marginBottom: 4,
    lineHeight: 14,
  },
  code: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.black,
    marginBottom: 8,
  },
  applyBtn: {
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  applyText: {
    color: COLORS.orange,
    fontSize: 13,
    fontWeight: '700',
  },
  appliedBtn: {
    backgroundColor: COLORS.orange,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  appliedText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '700',
  },
});
