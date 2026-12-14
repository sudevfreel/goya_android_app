import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {COLORS, SHADOW} from '../theme/colors';

export default function TripsScreen({trips, onCancelTrip, onExplore}) {
  if (trips.length === 0) {
    return (
      <View style={styles.emptyWrap}>
        <Text style={styles.emptyIcon}>🧳</Text>
        <Text style={styles.emptyTitle}>No Bookings Yet</Text>
        <Text style={styles.emptySub}>
          Search flights, hotels, or buses on GoyaBooking to see your confirmed
          tickets here.
        </Text>
        <TouchableOpacity style={styles.exploreBtn} onPress={onExplore}>
          <Text style={styles.exploreText}>Start Exploring</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}>
      <Text style={styles.heading}>My Trips ({trips.length})</Text>
      {trips.map(trip => {
        const cancelled = trip.status === 'Cancelled';
        return (
          <View key={trip.id} style={[styles.card, SHADOW]}>
            <View style={styles.topRow}>
              <Text style={styles.pnr}>ID: {trip.id}</Text>
              <View
                style={[
                  styles.statusBadge,
                  cancelled && styles.cancelledBadge,
                ]}>
                <Text
                  style={[
                    styles.statusText,
                    cancelled && styles.cancelledText,
                  ]}>
                  {trip.status}
                </Text>
              </View>
            </View>

            <Text style={styles.title}>{trip.title}</Text>
            <Text style={styles.subtitle}>{trip.subtitle}</Text>
            <Text style={styles.traveler}>
              Traveler: {trip.travelerName} • {trip.phone}
            </Text>

            <View style={styles.bottomRow}>
              <Text style={styles.price}>
                ₹{trip.total.toLocaleString('en-IN')}
              </Text>
              {!cancelled ? (
                <TouchableOpacity
                  style={styles.cancelBtn}
                  onPress={() => onCancelTrip(trip.id)}>
                  <Text style={styles.cancelText}>Cancel Booking</Text>
                </TouchableOpacity>
              ) : null}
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
    gap: 12,
  },
  heading: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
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
    alignItems: 'center',
    marginBottom: 8,
  },
  pnr: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.primary,
  },
  statusBadge: {
    backgroundColor: COLORS.successLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  cancelledBadge: {
    backgroundColor: COLORS.dangerLight,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.success,
  },
  cancelledText: {
    color: COLORS.danger,
  },
  title: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.text,
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 3,
  },
  traveler: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 6,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  price: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.text,
  },
  cancelBtn: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
    backgroundColor: COLORS.dangerLight,
  },
  cancelText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.danger,
  },
  emptyWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 28,
    backgroundColor: COLORS.background,
  },
  emptyIcon: {
    fontSize: 44,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: COLORS.text,
  },
  emptySub: {
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 19,
  },
  exploreBtn: {
    marginTop: 18,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
  },
  exploreText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
});

