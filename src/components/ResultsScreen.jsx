import React, {useMemo, useState} from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  BUSES_DATA,
  FLIGHTS_DATA,
  HOTELS_DATA,
  SPECIAL_FARES,
} from '../data/mockData';
import {COLORS, SHADOW} from '../theme/colors';

const SORT_OPTIONS = [
  {id: 'cheapest', label: 'Cheapest'},
  {id: 'fastest', label: 'Fastest / Top'},
];

export default function ResultsScreen({
  mode,
  searchParams,
  appliedPromo,
  onBack,
  onSelectItem,
}) {
  const [sortBy, setSortBy] = useState('cheapest');

  const fareMultiplier = useMemo(() => {
    if (mode !== 'flight') {
      return 1;
    }
    const special = SPECIAL_FARES.find(f => f.id === searchParams.specialFare);
    const cabinMult =
      searchParams.cabinClass === 'Premium Economy'
        ? 1.45
        : searchParams.cabinClass === 'Business'
        ? 2.4
        : searchParams.cabinClass === 'First Class'
        ? 3.5
        : 1;
    return cabinMult * (1 - (special?.discount || 0));
  }, [mode, searchParams.cabinClass, searchParams.specialFare]);

  const promoDiscount = appliedPromo ? appliedPromo.discountPercent / 100 : 0;

  const items = useMemo(() => {
    if (mode === 'flight') {
      const list = FLIGHTS_DATA.map(f => {
        const unitPrice = Math.round(f.price * fareMultiplier * (1 - promoDiscount));
        return {...f, displayPrice: unitPrice};
      });
      return sortBy === 'cheapest'
        ? list.sort((a, b) => a.displayPrice - b.displayPrice)
        : list.sort((a, b) => a.durationMins - b.durationMins);
    }

    if (mode === 'hotel') {
      const list = HOTELS_DATA.map(h => ({
        ...h,
        displayPrice: Math.round(h.pricePerNight * (1 - promoDiscount)),
      }));
      return sortBy === 'cheapest'
        ? list.sort((a, b) => a.displayPrice - b.displayPrice)
        : list.sort((a, b) => b.rating - a.rating);
    }

    const filteredBuses = BUSES_DATA.filter(b => {
      if (searchParams.busType === 'AC Sleeper') {
        return b.type.includes('Sleeper');
      }
      if (searchParams.busType === 'Volvo') {
        return b.operator.includes('Volvo') || b.type.includes('Volvo');
      }
      if (searchParams.busType === 'Non-AC') {
        return b.type.includes('Non-AC');
      }
      return true;
    }).map(b => ({
      ...b,
      displayPrice: Math.round(b.price * (1 - promoDiscount)),
    }));

    return sortBy === 'cheapest'
      ? filteredBuses.sort((a, b) => a.displayPrice - b.displayPrice)
      : filteredBuses.sort((a, b) => a.durationMins - b.durationMins);
  }, [mode, sortBy, fareMultiplier, promoDiscount, searchParams.busType]);

  const headerTitle =
    mode === 'hotel'
      ? `${searchParams.hotelCity.name} Hotels`
      : `${searchParams.fromCity.code} → ${searchParams.toCity.code}`;

  const headerSub =
    mode === 'hotel'
      ? `${searchParams.departDate} - ${searchParams.returnDate} • ${searchParams.rooms} Room, ${searchParams.travelers} Guest`
      : `${searchParams.departDate} • ${searchParams.travelers} Traveler${
          searchParams.travelers > 1 ? 's' : ''
        }${mode === 'flight' ? ` • ${searchParams.cabinClass}` : ''}`;

  return (
    <View style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <View style={styles.topInfo}>
          <Text style={styles.topTitle}>{headerTitle}</Text>
          <Text style={styles.topSub} numberOfLines={1}>
            {headerSub}
          </Text>
        </View>
      </View>

      {/* Sort Bar */}
      <View style={styles.sortBar}>
        <Text style={styles.resultCount}>{items.length} options found</Text>
        <View style={styles.sortPills}>
          {SORT_OPTIONS.map(opt => {
            const active = sortBy === opt.id;
            return (
              <TouchableOpacity
                key={opt.id}
                style={[styles.sortPill, active && styles.sortPillActive]}
                onPress={() => setSortBy(opt.id)}>
                <Text
                  style={[
                    styles.sortPillText,
                    active && styles.sortPillTextActive,
                  ]}>
                  {opt.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <FlatList
        data={items}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({item}) => {
          if (mode === 'flight') {
            return (
              <TouchableOpacity
                style={[styles.card, SHADOW]}
                onPress={() => onSelectItem(item)}
                activeOpacity={0.85}>
                <View style={styles.cardTop}>
                  <Text style={styles.providerName}>
                    {item.airline} • {item.code}
                  </Text>
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{item.badge}</Text>
                  </View>
                </View>

                <View style={styles.timeRow}>
                  <View>
                    <Text style={styles.time}>{item.departTime}</Text>
                    <Text style={styles.codeSmall}>
                      {searchParams.fromCity.code}
                    </Text>
                  </View>

                  <View style={styles.durationWrap}>
                    <Text style={styles.duration}>{item.duration}</Text>
                    <View style={styles.line} />
                    <Text style={styles.stops}>{item.stops}</Text>
                  </View>

                  <View style={styles.alignRight}>
                    <Text style={styles.time}>{item.arriveTime}</Text>
                    <Text style={styles.codeSmall}>
                      {searchParams.toCity.code}
                    </Text>
                  </View>
                </View>

                <View style={styles.cardBottom}>
                  <Text style={styles.metaText}>{item.baggage}</Text>
                  <View style={styles.alignRight}>
                    <Text style={styles.price}>
                      ₹{item.displayPrice.toLocaleString('en-IN')}
                    </Text>
                    <Text style={styles.perUnit}>per adult</Text>
                  </View>
                </View>
              </TouchableOpacity>
            );
          }

          if (mode === 'hotel') {
            return (
              <TouchableOpacity
                style={[styles.card, SHADOW]}
                onPress={() => onSelectItem(item)}
                activeOpacity={0.85}>
                <View style={styles.cardTop}>
                  <View style={styles.flexOne}>
                    <Text style={styles.providerName}>{item.name}</Text>
                    <Text style={styles.metaText}>
                      {item.area}, {searchParams.hotelCity.name} •{' '}
                      {'★'.repeat(item.stars)}
                    </Text>
                  </View>
                  <View style={styles.ratingBox}>
                    <Text style={styles.ratingText}>{item.rating} ★</Text>
                  </View>
                </View>

                <View style={styles.amenitiesRow}>
                  {item.amenities.map(am => (
                    <View key={am} style={styles.amenityChip}>
                      <Text style={styles.amenityText}>{am}</Text>
                    </View>
                  ))}
                </View>

                <View style={styles.cardBottom}>
                  <Text
                    style={[
                      styles.metaText,
                      item.freeCancellation && styles.freeCancel,
                    ]}>
                    {item.freeCancellation
                      ? '✓ Free Cancellation'
                      : 'Non-refundable'}
                  </Text>
                  <View style={styles.alignRight}>
                    <Text style={styles.price}>
                      ₹{item.displayPrice.toLocaleString('en-IN')}
                    </Text>
                    <Text style={styles.perUnit}>per night</Text>
                  </View>
                </View>
              </TouchableOpacity>
            );
          }

          return (
            <TouchableOpacity
              style={[styles.card, SHADOW]}
              onPress={() => onSelectItem(item)}
              activeOpacity={0.85}>
              <View style={styles.cardTop}>
                <View style={styles.flexOne}>
                  <Text style={styles.providerName}>{item.operator}</Text>
                  <Text style={styles.metaText}>{item.type}</Text>
                </View>
                <View style={styles.ratingBox}>
                  <Text style={styles.ratingText}>{item.rating} ★</Text>
                </View>
              </View>

              <View style={styles.timeRow}>
                <View>
                  <Text style={styles.time}>{item.departTime}</Text>
                  <Text style={styles.codeSmall}>{item.boarding}</Text>
                </View>
                <View style={styles.durationWrap}>
                  <Text style={styles.duration}>{item.duration}</Text>
                  <View style={styles.line} />
                  <Text style={styles.stops}>
                    {item.seatsAvailable} seats left
                  </Text>
                </View>
                <View style={styles.alignRight}>
                  <Text style={styles.time}>{item.arriveTime}</Text>
                  <Text style={styles.codeSmall}>{item.dropping}</Text>
                </View>
              </View>

              <View style={styles.cardBottom}>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{item.badge}</Text>
                </View>
                <View style={styles.alignRight}>
                  <Text style={styles.price}>
                    ₹{item.displayPrice.toLocaleString('en-IN')}
                  </Text>
                  <Text style={styles.perUnit}>per seat</Text>
                </View>
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    paddingHorizontal: 14,
    paddingVertical: 14,
    gap: 12,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
  },
  topInfo: {
    flex: 1,
  },
  topTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
  },
  topSub: {
    color: COLORS.onPrimaryMuted,
    fontSize: 12,
    marginTop: 2,
  },
  sortBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  resultCount: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  sortPills: {
    flexDirection: 'row',
    gap: 8,
  },
  sortPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  sortPillActive: {
    backgroundColor: COLORS.primaryLight,
    borderColor: COLORS.primary,
  },
  sortPillText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  sortPillTextActive: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  list: {
    padding: 16,
    gap: 12,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
  },
  flexOne: {
    flex: 1,
  },
  providerName: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.text,
  },
  badge: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
  },
  ratingBox: {
    backgroundColor: COLORS.success,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  ratingText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 14,
  },
  time: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.text,
  },
  codeSmall: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 2,
    maxWidth: 100,
  },
  durationWrap: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  duration: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  line: {
    width: '100%',
    height: 1.5,
    backgroundColor: COLORS.border,
    marginVertical: 4,
  },
  stops: {
    fontSize: 11,
    color: COLORS.primary,
    fontWeight: '600',
  },
  amenitiesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginVertical: 12,
  },
  amenityChip: {
    backgroundColor: COLORS.background,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  amenityText: {
    fontSize: 11,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  cardBottom: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  metaText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  freeCancel: {
    color: COLORS.success,
    fontWeight: '700',
  },
  alignRight: {
    alignItems: 'flex-end',
  },
  price: {
    fontSize: 19,
    fontWeight: '800',
    color: COLORS.text,
  },
  perUnit: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
});

