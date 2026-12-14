import React, {useState} from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  CABIN_CLASSES,
  DATE_OPTIONS,
  SPECIAL_FARES,
} from '../data/mockData';
import {COLORS, SHADOW} from '../theme/colors';
import CityPickerModal from './CityPickerModal';

const MODES = [
  {id: 'flight', label: 'Flights', icon: '✈️'},
  {id: 'hotel', label: 'Hotels', icon: '🏨'},
  {id: 'bus', label: 'Buses', icon: '🚌'},
];

const BUS_FILTERS = ['All Buses', 'AC Sleeper', 'Volvo', 'Non-AC'];

export default function SearchCard({
  mode,
  onChangeMode,
  searchParams,
  onUpdateParams,
  onSearch,
}) {
  const [pickerField, setPickerField] = useState(null);

  const cycleDate = (field, current) => {
    const idx = DATE_OPTIONS.indexOf(current);
    const next = DATE_OPTIONS[(idx + 1) % DATE_OPTIONS.length];
    onUpdateParams({[field]: next});
  };

  const cycleCabin = () => {
    const idx = CABIN_CLASSES.indexOf(searchParams.cabinClass);
    const next = CABIN_CLASSES[(idx + 1) % CABIN_CLASSES.length];
    onUpdateParams({cabinClass: next});
  };

  const swapCities = () => {
    onUpdateParams({
      fromCity: searchParams.toCity,
      toCity: searchParams.fromCity,
    });
  };

  return (
    <View style={[styles.card, SHADOW]}>
      {/* Mode Switcher */}
      <View style={styles.modeTabs}>
        {MODES.map(m => {
          const active = mode === m.id;
          return (
            <TouchableOpacity
              key={m.id}
              style={[styles.modeTab, active && styles.modeTabActive]}
              onPress={() => onChangeMode(m.id)}>
              <Text style={styles.modeIcon}>{m.icon}</Text>
              <Text
                style={[styles.modeLabel, active && styles.modeLabelActive]}>
                {m.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Flight Trip Type */}
      {mode === 'flight' ? (
        <View style={styles.tripTypeRow}>
          {['One Way', 'Round Trip'].map(type => {
            const active = searchParams.tripType === type;
            return (
              <TouchableOpacity
                key={type}
                style={[styles.pill, active && styles.pillActive]}
                onPress={() => onUpdateParams({tripType: type})}>
                <Text style={[styles.pillText, active && styles.pillTextActive]}>
                  {type}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      ) : null}

      {/* Location Fields */}
      {mode === 'hotel' ? (
        <TouchableOpacity
          style={styles.fieldBox}
          onPress={() => setPickerField('hotelCity')}>
          <Text style={styles.fieldLabel}>CITY, AREA OR PROPERTY</Text>
          <Text style={styles.fieldValue}>
            {searchParams.hotelCity.name}, {searchParams.hotelCity.country}
          </Text>
          <Text style={styles.fieldSub}>
            Popular stays near {searchParams.hotelCity.airport}
          </Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.routeWrap}>
          <TouchableOpacity
            style={styles.fieldBox}
            onPress={() => setPickerField('fromCity')}>
            <Text style={styles.fieldLabel}>FROM</Text>
            <View style={styles.cityRow}>
              <Text style={styles.fieldValue}>{searchParams.fromCity.name}</Text>
              <Text style={styles.cityCode}>{searchParams.fromCity.code}</Text>
            </View>
            <Text style={styles.fieldSub} numberOfLines={1}>
              {searchParams.fromCity.airport}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.swapBtn} onPress={swapCities}>
            <Text style={styles.swapIcon}>⇅</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.fieldBox}
            onPress={() => setPickerField('toCity')}>
            <Text style={styles.fieldLabel}>TO</Text>
            <View style={styles.cityRow}>
              <Text style={styles.fieldValue}>{searchParams.toCity.name}</Text>
              <Text style={styles.cityCode}>{searchParams.toCity.code}</Text>
            </View>
            <Text style={styles.fieldSub} numberOfLines={1}>
              {searchParams.toCity.airport}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Dates Row */}
      <View style={styles.twoCol}>
        <TouchableOpacity
          style={[styles.fieldBox, styles.halfBox]}
          onPress={() => cycleDate('departDate', searchParams.departDate)}>
          <Text style={styles.fieldLabel}>
            {mode === 'hotel' ? 'CHECK-IN' : 'DEPARTURE'}
          </Text>
          <Text style={styles.fieldValueSmall}>{searchParams.departDate}</Text>
          <Text style={styles.fieldSub}>Tap to change</Text>
        </TouchableOpacity>

        {mode === 'hotel' ||
        (mode === 'flight' && searchParams.tripType === 'Round Trip') ? (
          <TouchableOpacity
            style={[styles.fieldBox, styles.halfBox]}
            onPress={() => cycleDate('returnDate', searchParams.returnDate)}>
            <Text style={styles.fieldLabel}>
              {mode === 'hotel' ? 'CHECK-OUT' : 'RETURN'}
            </Text>
            <Text style={styles.fieldValueSmall}>{searchParams.returnDate}</Text>
            <Text style={styles.fieldSub}>Tap to change</Text>
          </TouchableOpacity>
        ) : (
          <View style={[styles.fieldBox, styles.halfBox]}>
            <Text style={styles.fieldLabel}>
              {mode === 'bus' ? 'SEATS' : 'TRAVELERS'}
            </Text>
            <View style={styles.stepperRow}>
              <TouchableOpacity
                style={styles.stepBtn}
                onPress={() =>
                  onUpdateParams({
                    travelers: Math.max(1, searchParams.travelers - 1),
                  })
                }>
                <Text style={styles.stepText}>−</Text>
              </TouchableOpacity>
              <Text style={styles.stepValue}>{searchParams.travelers}</Text>
              <TouchableOpacity
                style={styles.stepBtn}
                onPress={() =>
                  onUpdateParams({
                    travelers: Math.min(9, searchParams.travelers + 1),
                  })
                }>
                <Text style={styles.stepText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>

      {/* Travelers & Class / Rooms / Bus Type */}
      {mode === 'flight' ? (
        <>
          <View style={styles.twoCol}>
            {searchParams.tripType === 'Round Trip' ? (
              <View style={[styles.fieldBox, styles.halfBox]}>
                <Text style={styles.fieldLabel}>TRAVELERS</Text>
                <View style={styles.stepperRow}>
                  <TouchableOpacity
                    style={styles.stepBtn}
                    onPress={() =>
                      onUpdateParams({
                        travelers: Math.max(1, searchParams.travelers - 1),
                      })
                    }>
                    <Text style={styles.stepText}>−</Text>
                  </TouchableOpacity>
                  <Text style={styles.stepValue}>{searchParams.travelers}</Text>
                  <TouchableOpacity
                    style={styles.stepBtn}
                    onPress={() =>
                      onUpdateParams({
                        travelers: Math.min(9, searchParams.travelers + 1),
                      })
                    }>
                    <Text style={styles.stepText}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ) : null}

            <TouchableOpacity
              style={[styles.fieldBox, styles.halfBox]}
              onPress={cycleCabin}>
              <Text style={styles.fieldLabel}>CABIN CLASS</Text>
              <Text style={styles.fieldValueSmall} numberOfLines={1}>
                {searchParams.cabinClass}
              </Text>
              <Text style={styles.fieldSub}>Tap to switch</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.specialTitle}>SPECIAL FARES</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipsRow}>
            {SPECIAL_FARES.map(fare => {
              const active = searchParams.specialFare === fare.id;
              return (
                <TouchableOpacity
                  key={fare.id}
                  style={[styles.fareChip, active && styles.fareChipActive]}
                  onPress={() => onUpdateParams({specialFare: fare.id})}>
                  <Text
                    style={[
                      styles.fareChipText,
                      active && styles.fareChipTextActive,
                    ]}>
                    {fare.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </>
      ) : null}

      {mode === 'hotel' ? (
        <View style={styles.twoCol}>
          <View style={[styles.fieldBox, styles.halfBox]}>
            <Text style={styles.fieldLabel}>ROOMS</Text>
            <View style={styles.stepperRow}>
              <TouchableOpacity
                style={styles.stepBtn}
                onPress={() =>
                  onUpdateParams({rooms: Math.max(1, searchParams.rooms - 1)})
                }>
                <Text style={styles.stepText}>−</Text>
              </TouchableOpacity>
              <Text style={styles.stepValue}>{searchParams.rooms}</Text>
              <TouchableOpacity
                style={styles.stepBtn}
                onPress={() =>
                  onUpdateParams({rooms: Math.min(5, searchParams.rooms + 1)})
                }>
                <Text style={styles.stepText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={[styles.fieldBox, styles.halfBox]}>
            <Text style={styles.fieldLabel}>GUESTS</Text>
            <View style={styles.stepperRow}>
              <TouchableOpacity
                style={styles.stepBtn}
                onPress={() =>
                  onUpdateParams({
                    travelers: Math.max(1, searchParams.travelers - 1),
                  })
                }>
                <Text style={styles.stepText}>−</Text>
              </TouchableOpacity>
              <Text style={styles.stepValue}>{searchParams.travelers}</Text>
              <TouchableOpacity
                style={styles.stepBtn}
                onPress={() =>
                  onUpdateParams({
                    travelers: Math.min(9, searchParams.travelers + 1),
                  })
                }>
                <Text style={styles.stepText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      ) : null}

      {mode === 'bus' ? (
        <>
          <Text style={styles.specialTitle}>BUS PREFERENCE</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipsRow}>
            {BUS_FILTERS.map(filter => {
              const active = searchParams.busType === filter;
              return (
                <TouchableOpacity
                  key={filter}
                  style={[styles.fareChip, active && styles.fareChipActive]}
                  onPress={() => onUpdateParams({busType: filter})}>
                  <Text
                    style={[
                      styles.fareChipText,
                      active && styles.fareChipTextActive,
                    ]}>
                    {filter}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </>
      ) : null}

      {/* Primary Search CTA */}
      <TouchableOpacity
        style={styles.searchBtn}
        onPress={onSearch}
        activeOpacity={0.85}>
        <Text style={styles.searchBtnText}>
          Search{' '}
          {mode === 'flight'
            ? 'Flights'
            : mode === 'hotel'
            ? 'Hotels'
            : 'Buses'}
        </Text>
      </TouchableOpacity>

      <CityPickerModal
        visible={Boolean(pickerField)}
        title={
          pickerField === 'fromCity'
            ? 'Select Departure City'
            : pickerField === 'toCity'
            ? 'Select Destination City'
            : 'Select Hotel City'
        }
        onClose={() => setPickerField(null)}
        onSelect={city => {
          if (pickerField) {
            onUpdateParams({[pickerField]: city});
          }
          setPickerField(null);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  modeTabs: {
    flexDirection: 'row',
    backgroundColor: COLORS.background,
    borderRadius: 14,
    padding: 4,
    marginBottom: 14,
  },
  modeTab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 11,
    gap: 6,
  },
  modeTabActive: {
    backgroundColor: COLORS.primary,
  },
  modeIcon: {
    fontSize: 15,
  },
  modeLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  modeLabelActive: {
    color: '#FFFFFF',
  },
  tripTypeRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  pill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  pillActive: {
    backgroundColor: COLORS.primaryLight,
    borderColor: COLORS.primary,
  },
  pillText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  pillTextActive: {
    color: COLORS.primary,
  },
  routeWrap: {
    gap: 10,
    position: 'relative',
  },
  swapBtn: {
    position: 'absolute',
    right: 14,
    top: '43%',
    zIndex: 5,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  swapIcon: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.primary,
  },
  fieldBox: {
    backgroundColor: COLORS.background,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  fieldLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.textMuted,
    letterSpacing: 0.6,
  },
  cityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 2,
  },
  fieldValue: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.text,
    marginTop: 2,
  },
  fieldValueSmall: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.text,
    marginTop: 4,
  },
  cityCode: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  fieldSub: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  twoCol: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10,
  },
  halfBox: {
    flex: 1,
  },
  stepperRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  stepBtn: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepText: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.primary,
  },
  stepValue: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.text,
  },
  specialTitle: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.textMuted,
    letterSpacing: 0.6,
    marginTop: 12,
    marginBottom: 8,
  },
  chipsRow: {
    gap: 8,
    paddingBottom: 4,
  },
  fareChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  fareChipActive: {
    backgroundColor: COLORS.primaryLight,
    borderColor: COLORS.primary,
  },
  fareChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  fareChipTextActive: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  searchBtn: {
    marginTop: 14,
    backgroundColor: COLORS.accent,
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: 'center',
  },
  searchBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
});

