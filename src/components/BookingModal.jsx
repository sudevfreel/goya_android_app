import React, {useState} from 'react';
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {COLORS} from '../theme/colors';

export default function BookingModal({
  visible,
  mode,
  item,
  searchParams,
  appliedPromo,
  onClose,
  onConfirm,
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  if (!item) {
    return null;
  }

  const multiplier =
    mode === 'hotel' ? searchParams.rooms : searchParams.travelers;
  const baseTotal = item.displayPrice * multiplier;
  const taxes = Math.round(baseTotal * 0.12);
  const grandTotal = baseTotal + taxes;

  const handleConfirm = () => {
    if (!name.trim() || !phone.trim()) {
      setError('Please enter traveler name and phone number.');
      return;
    }
    setError('');
    onConfirm({
      id: `GYB-${Math.floor(100000 + Math.random() * 900000)}`,
      mode,
      title:
        mode === 'flight'
          ? `${searchParams.fromCity.code} → ${searchParams.toCity.code}`
          : mode === 'hotel'
          ? item.name
          : `${searchParams.fromCity.name} → ${searchParams.toCity.name}`,
      subtitle:
        mode === 'flight'
          ? `${item.airline} (${item.code}) • ${searchParams.departDate}`
          : mode === 'hotel'
          ? `${searchParams.hotelCity.name} • ${searchParams.departDate} - ${searchParams.returnDate}`
          : `${item.operator} • ${searchParams.departDate}`,
      travelerName: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      total: grandTotal,
      status: 'Confirmed',
    });
    setName('');
    setEmail('');
    setPhone('');
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}>
      <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Review & Confirm</Text>
          <TouchableOpacity onPress={onClose}>
            <Text style={styles.closeText}>Cancel</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled">
          <View style={styles.summaryCard}>
            <Text style={styles.modeTag}>{mode.toUpperCase()} BOOKING</Text>
            <Text style={styles.summaryTitle}>
              {mode === 'flight'
                ? `${item.airline} • ${item.code}`
                : mode === 'hotel'
                ? item.name
                : item.operator}
            </Text>
            <Text style={styles.summarySub}>
              {mode === 'hotel'
                ? `${searchParams.hotelCity.name} • ${searchParams.rooms} Room, ${searchParams.travelers} Guest`
                : `${searchParams.fromCity.name} to ${searchParams.toCity.name} • ${searchParams.departDate}`}
            </Text>
          </View>

          <View style={styles.formCard}>
            <Text style={styles.sectionTitle}>Traveler Details</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Full Name (as per ID)"
              placeholderTextColor={COLORS.textMuted}
              style={styles.input}
            />
            <TextInput
              value={phone}
              onChangeText={setPhone}
              placeholder="Mobile Number"
              placeholderTextColor={COLORS.textMuted}
              keyboardType="phone-pad"
              style={styles.input}
            />
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Email Address (for e-ticket)"
              placeholderTextColor={COLORS.textMuted}
              keyboardType="email-address"
              autoCapitalize="none"
              style={styles.input}
            />
            {error ? <Text style={styles.errorText}>{error}</Text> : null}
          </View>

          <View style={styles.formCard}>
            <Text style={styles.sectionTitle}>Fare Breakdown</Text>
            <View style={styles.fareRow}>
              <Text style={styles.fareLabel}>
                Base Fare ({multiplier}{' '}
                {mode === 'hotel' ? 'room' : 'traveler'}
                {multiplier > 1 ? 's' : ''})
              </Text>
              <Text style={styles.fareVal}>
                ₹{baseTotal.toLocaleString('en-IN')}
              </Text>
            </View>
            {appliedPromo ? (
              <View style={styles.fareRow}>
                <Text style={styles.promoLabel}>
                  Promo Applied ({appliedPromo.code})
                </Text>
                <Text style={styles.promoVal}>
                  -{appliedPromo.discountPercent}%
                </Text>
              </View>
            ) : null}
            <View style={styles.fareRow}>
              <Text style={styles.fareLabel}>Taxes & Convenience Fee</Text>
              <Text style={styles.fareVal}>
                ₹{taxes.toLocaleString('en-IN')}
              </Text>
            </View>
            <View style={[styles.fareRow, styles.totalRow]}>
              <Text style={styles.totalLabel}>Total Payable</Text>
              <Text style={styles.totalVal}>
                ₹{grandTotal.toLocaleString('en-IN')}
              </Text>
            </View>
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity style={styles.payBtn} onPress={handleConfirm}>
            <Text style={styles.payText}>
              Confirm & Pay ₹{grandTotal.toLocaleString('en-IN')}
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.text,
  },
  closeText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primary,
  },
  content: {
    padding: 16,
    gap: 14,
  },
  summaryCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    padding: 16,
  },
  modeTag: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.onPrimaryMuted,
    letterSpacing: 0.8,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFFFFF',
    marginTop: 4,
  },
  summarySub: {
    fontSize: 13,
    color: COLORS.onPrimaryMuted,
    marginTop: 4,
  },
  formCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 10,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 2,
  },
  input: {
    height: 46,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.background,
    paddingHorizontal: 12,
    fontSize: 14,
    color: COLORS.text,
  },
  errorText: {
    fontSize: 12,
    color: COLORS.danger,
    fontWeight: '600',
  },
  fareRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  fareLabel: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  fareVal: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
  },
  promoLabel: {
    fontSize: 13,
    color: COLORS.success,
    fontWeight: '700',
  },
  promoVal: {
    fontSize: 14,
    color: COLORS.success,
    fontWeight: '800',
  },
  totalRow: {
    marginTop: 6,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  totalLabel: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.text,
  },
  totalVal: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.primary,
  },
  footer: {
    padding: 16,
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  payBtn: {
    backgroundColor: COLORS.accent,
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: 'center',
  },
  payText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
});

