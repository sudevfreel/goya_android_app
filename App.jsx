import React, { useState } from 'react';
import {
  Alert,
    Linking,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import BookingModal from './src/components/BookingModal';
import BottomNav from './src/components/BottomNav';
import OffersScreen from './src/components/OffersScreen';
import ResultsScreen from './src/components/ResultsScreen';
import SearchCard from './src/components/SearchCard';
import TripsScreen from './src/components/TripsScreen';
import {
  CITIES,
  DATE_OPTIONS,
  OFFERS,
  POPULAR_DESTINATIONS,
} from './src/data/mockData';
import { COLORS, SHADOW } from './src/theme/colors';

function GoyaBookingApp() {
  const [activeTab, setActiveTab] = useState('explore');
  const [mode, setMode] = useState('flight');
  const [showResults, setShowResults] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [appliedPromo, setAppliedPromo] = useState(OFFERS[0]);
  const [trips, setTrips] = useState([]);

  const [searchParams, setSearchParams] = useState({
    tripType: 'One Way',
    fromCity: CITIES[0], // New Delhi
    toCity: CITIES[1], // Mumbai
    hotelCity: CITIES[3], // Goa
    departDate: DATE_OPTIONS[0],
    returnDate: DATE_OPTIONS[3],
    travelers: 1,
    rooms: 1,
    cabinClass: 'Economy',
    specialFare: 'regular',
    busType: 'All Buses',
  });

  const updateParams = patch => {
    setSearchParams(prev => ({ ...prev, ...patch }));
  };

  const handleConfirmBooking = booking => {
    setTrips(prev => [booking, ...prev]);
    setSelectedItem(null);
    setShowResults(false);
    setActiveTab('trips');
    Alert.alert(
      'Booking Confirmed!',
      `Your ${booking.mode} ticket (${booking.id}) is confirmed.`,
    );
  };

  const handleCancelTrip = id => {
    setTrips(prev =>
      prev.map(t => (t.id === id ? { ...t, status: 'Cancelled' } : t)),
    );
  };

  const handleQuickDestination = dest => {
    const cityObj = CITIES.find(c => c.code === dest.code) || CITIES[3];
    if (mode === 'hotel') {
      updateParams({ hotelCity: cityObj });
    } else {
      updateParams({ toCity: cityObj });
    }
    setShowResults(true);
  };

  const renderSupport = () => (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.supportContent}>
      <View style={[styles.supportHero, SHADOW]}>
        <Text style={styles.supportBadge}>24×7 TRAVEL DESK</Text>
        <Text style={styles.supportTitle}>GoyaBooking Support</Text>
        <Text style={styles.supportSub}>
          Operated by Goyasoft Solutions Private Limited. Need help with
          cancellations, refunds, or rescheduling?
        </Text>
        <TouchableOpacity
          style={styles.webBtn}
          onPress={() => Linking.openURL('https://www.goyabooking.com/')}>
          <Text style={styles.webBtnText}>Visit goyabooking.com ↗</Text>
        </TouchableOpacity>
      </View>

      {[
        {
          title: 'Instant Refunds & Cancellations',
          desc: 'Manage or cancel confirmed trips directly from the My Trips tab.',
        },
        {
          title: 'Special Fares Support',
          desc: 'Student, Senior Citizen & Armed Forces fares are available on Flights.',
        },
        {
          title: 'Live Bus Tracking',
          desc: 'Track boarding points and operator details on all AC & Volvo routes.',
        },
      ].map(item => (
        <View key={item.title} style={[styles.infoCard, SHADOW]}>
          <Text style={styles.infoTitle}>{item.title}</Text>
          <Text style={styles.infoDesc}>{item.desc}</Text>
        </View>
      ))}
    </ScrollView>
  );

  const renderExplore = () => {
    if (showResults) {
      return (
        <ResultsScreen
          mode={mode}
          searchParams={searchParams}
          appliedPromo={appliedPromo}
          onBack={() => setShowResults(false)}
          onSelectItem={item => setSelectedItem(item)}
        />
      );
    }

    return (
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.exploreContent}
        showsVerticalScrollIndicator={false}>
        {/* Brand Header */}
        <View style={styles.heroHeader}>
          <View style={styles.brandRow}>
            <View>
              <Text style={styles.brandName}>GoyaBooking</Text>
              <Text style={styles.brandTag}>Flights • Hotels • Buses</Text>
            </View>
            {appliedPromo ? (
              <TouchableOpacity
                style={styles.promoPill}
                onPress={() => setActiveTab('offers')}>
                <Text style={styles.promoPillText}>
                  🏷️ {appliedPromo.code} (-{appliedPromo.discountPercent}%)
                </Text>
              </TouchableOpacity>
            ) : null}
          </View>
        </View>

        {/* Search Card */}
        <View style={styles.searchSection}>
          <SearchCard
            mode={mode}
            onChangeMode={setMode}
            searchParams={searchParams}
            onUpdateParams={updateParams}
            onSearch={() => setShowResults(true)}
          />
        </View>

        {/* Popular Destinations */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Popular Destinations</Text>
          <Text style={styles.sectionHint}>Tap to search</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.destRow}>
          {POPULAR_DESTINATIONS.map(dest => (
            <TouchableOpacity
              key={dest.id}
              style={[styles.destCard, SHADOW]}
              onPress={() => handleQuickDestination(dest)}
              activeOpacity={0.85}>
              <View style={styles.destCodeBadge}>
                <Text style={styles.destCode}>{dest.code}</Text>
              </View>
              <Text style={styles.destCity}>{dest.city}</Text>
              <Text style={styles.destTag}>{dest.tagline}</Text>
              <Text style={styles.destPrice}>From {dest.startingPrice}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Why GoyaBooking */}
        <View style={[styles.trustCard, SHADOW]}>
          <Text style={styles.trustTitle}>Why book with GoyaBooking?</Text>
          <View style={styles.trustGrid}>
            <View style={styles.trustItem}>
              <Text style={styles.trustIcon}>⚡</Text>
              <Text style={styles.trustLabel}>Zero Hidden Fees</Text>
            </View>
            <View style={styles.trustItem}>
              <Text style={styles.trustIcon}>🛡️</Text>
              <Text style={styles.trustLabel}>24×7 Support</Text>
            </View>
            <View style={styles.trustItem}>
              <Text style={styles.trustIcon}>💸</Text>
              <Text style={styles.trustLabel}>Instant Refunds</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={COLORS.primaryDark}
      />

      <View style={styles.body}>
        {activeTab === 'explore' ? renderExplore() : null}
        {activeTab === 'trips' ? (
          <TripsScreen
            trips={trips}
            onCancelTrip={handleCancelTrip}
            onExplore={() => {
              setShowResults(false);
              setActiveTab('explore');
            }}
          />
        ) : null}
        {activeTab === 'offers' ? (
          <OffersScreen
            appliedPromo={appliedPromo}
            onApplyPromo={offer => {
              setAppliedPromo(offer);
              setActiveTab('explore');
            }}
          />
        ) : null}
        {activeTab === 'support' ? renderSupport() : null}
      </View>

      <BottomNav
        activeTab={activeTab}
        onSelectTab={tab => {
          setActiveTab(tab);
          if (tab !== 'explore') {
            setShowResults(false);
          }
        }}
        tripCount={trips.filter(t => t.status === 'Confirmed').length}
      />

      <BookingModal
        visible={Boolean(selectedItem)}
        mode={mode}
        item={selectedItem}
        searchParams={searchParams}
        appliedPromo={appliedPromo}
        onClose={() => setSelectedItem(null)}
        onConfirm={handleConfirmBooking}
      />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <GoyaBookingApp />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },
  body: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scroll: {
    flex: 1,
  },
  exploreContent: {
    paddingBottom: 24,
  },
  heroHeader: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 48,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  brandName: {
    fontSize: 24,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  brandTag: {
    fontSize: 12,
    color: COLORS.onPrimaryMuted,
    fontWeight: '600',
    marginTop: 2,
  },
  promoPill: {
    backgroundColor: 'rgba(255,255,255,0.16)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.28)',
  },
  promoPillText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  searchSection: {
    paddingHorizontal: 16,
    marginTop: -32,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    marginTop: 22,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.text,
  },
  sectionHint: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: '600',
  },
  destRow: {
    paddingHorizontal: 16,
    gap: 12,
  },
  destCard: {
    width: 148,
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  destCodeBadge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 10,
  },
  destCode: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.primary,
  },
  destCity: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.text,
  },
  destTag: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  destPrice: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.accent,
    marginTop: 10,
  },
  trustCard: {
    marginHorizontal: 16,
    marginTop: 20,
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  trustTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 12,
  },
  trustGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  trustItem: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: COLORS.background,
    paddingVertical: 12,
    paddingHorizontal: 6,
    borderRadius: 12,
  },
  trustIcon: {
    fontSize: 20,
    marginBottom: 4,
  },
  trustLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  supportContent: {
    padding: 16,
    gap: 12,
  },
  supportHero: {
    backgroundColor: COLORS.primary,
    borderRadius: 18,
    padding: 18,
  },
  supportBadge: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.onPrimaryMuted,
    letterSpacing: 0.8,
  },
  supportTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
    marginTop: 4,
  },
  supportSub: {
    fontSize: 13,
    color: COLORS.onPrimaryMuted,
    marginTop: 6,
    lineHeight: 19,
  },
  webBtn: {
    marginTop: 14,
    alignSelf: 'flex-start',
    backgroundColor: COLORS.accent,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
  },
  webBtnText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 13,
  },
  infoCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    padding: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.text,
  },
  infoDesc: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 4,
    lineHeight: 18,
  },
});
