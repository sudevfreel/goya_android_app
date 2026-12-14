import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {OFFERS} from '../data/mockData';
import {COLORS, SHADOW} from '../theme/colors';

export default function OffersScreen({appliedPromo, onApplyPromo}) {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}>
      <Text style={styles.heading}>GoyaBooking Exclusive Offers</Text>
      <Text style={styles.subheading}>
        Tap any promo code below to auto-apply it at checkout.
      </Text>

      {OFFERS.map(offer => {
        const isApplied = appliedPromo?.code === offer.code;
        return (
          <View key={offer.id} style={[styles.card, SHADOW]}>
            <View style={styles.topRow}>
              <View style={styles.modePill}>
                <Text style={styles.modeText}>{offer.mode}</Text>
              </View>
              <View style={styles.tagPill}>
                <Text style={styles.tagText}>{offer.tag}</Text>
              </View>
            </View>

            <Text style={styles.title}>{offer.title}</Text>
            <Text style={styles.subtitle}>{offer.subtitle}</Text>

            <View style={styles.bottomRow}>
              <View style={styles.codeBox}>
                <Text style={styles.codeLabel}>CODE</Text>
                <Text style={styles.codeValue}>{offer.code}</Text>
              </View>

              <TouchableOpacity
                style={[styles.applyBtn, isApplied && styles.appliedBtn]}
                onPress={() => onApplyPromo(offer)}>
                <Text
                  style={[
                    styles.applyText,
                    isApplied && styles.appliedText,
                  ]}>
                  {isApplied ? 'Applied ✓' : 'Apply Code'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: 16,
    paddingBottom: 28,
    gap: 14,
  },
  heading: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
  },
  subheading: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  modePill: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  modeText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
  },
  tagPill: {
    backgroundColor: COLORS.accentLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  tagText: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.accent,
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.text,
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 4,
    lineHeight: 18,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  codeBox: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: COLORS.primary,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: COLORS.primaryLight,
  },
  codeLabel: {
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  codeValue: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.primary,
    letterSpacing: 0.8,
  },
  applyBtn: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  appliedBtn: {
    backgroundColor: COLORS.successLight,
  },
  applyText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
  },
  appliedText: {
    color: COLORS.success,
  },
});

