import { Animated, PanResponder, StyleSheet, Text, View } from 'react-native';
import { useMemo, useRef } from 'react';
import { colors, radii, shadows } from '../../theme';

import {
  getScoreText,
  getStatusLabel,
  getSummaryFromStatus,
  type ParkingLocation,
  type RatingValue,
} from './mockLocations';
import { RatingButtons } from './RatingButtons';
import { statusColors } from './mapTheme';

type LocationBottomSheetProps = {
  animation: Animated.Value;
  bottomInset: number;
  bottomOffset?: number;
  confirmation: RatingValue | null;
  ratingCooldownMessage?: string | null;
  ratingDisabled?: boolean;
  location: ParkingLocation | null;
  onClose: () => void;
  onRate: (rating: RatingValue) => void;
  selectedRating: RatingValue | null;
};

export function LocationBottomSheet({
  animation,
  bottomInset,
  bottomOffset = 0,
  confirmation,
  location,
  ratingCooldownMessage,
  ratingDisabled = false,
  onClose,
  onRate,
  selectedRating,
}: LocationBottomSheetProps) {
  const dragY = useRef(new Animated.Value(0)).current;

  const translateY = useMemo(
    () =>
      animation.interpolate({
        inputRange: [0, 1],
        outputRange: [340, 0],
      }),
    [animation]
  );

  const opacity = useMemo(
    () =>
      animation.interpolate({
        inputRange: [0, 1],
        outputRange: [0, 1],
      }),
    [animation]
  );

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, gestureState) =>
          Math.abs(gestureState.dy) > 6 && Math.abs(gestureState.dy) > Math.abs(gestureState.dx),
        onPanResponderMove: (_, gestureState) => {
          dragY.setValue(Math.max(0, gestureState.dy));
        },
        onPanResponderRelease: (_, gestureState) => {
          if (gestureState.dy > 80 || gestureState.vy > 0.9) {
            Animated.timing(dragY, {
              duration: 140,
              toValue: 320,
              useNativeDriver: true,
            }).start(() => {
              dragY.setValue(0);
              onClose();
            });
            return;
          }

          Animated.spring(dragY, {
            damping: 18,
            mass: 0.8,
            stiffness: 190,
            toValue: 0,
            useNativeDriver: true,
          }).start();
        },
        onPanResponderTerminate: () => {
          Animated.spring(dragY, {
            damping: 18,
            mass: 0.8,
            stiffness: 190,
            toValue: 0,
            useNativeDriver: true,
          }).start();
        },
      }),
    [dragY, onClose]
  );

  return (
    <Animated.View
      pointerEvents={location ? 'auto' : 'none'}
      style={[
        styles.wrapper,
        {
          bottom: bottomOffset,
          opacity,
          transform: [{ translateY: Animated.add(translateY, dragY) }],
        },
      ]}
    >
      {location ? (
        <View style={[styles.sheet, { paddingBottom: bottomInset + 12 }]}>
          <View {...panResponder.panHandlers} style={styles.dragHandleArea}>
            <View style={styles.handle} />
          </View>

          <View style={styles.headerRow}>
            <View style={styles.titleWrap}>
              <Text style={styles.storeName}>{location.name}</Text>
              <Text numberOfLines={1} style={styles.subtitle}>
                {location.subtitle}
              </Text>
            </View>

            <View
              style={[
                styles.statusPill,
                { backgroundColor: statusColors[location.status] },
              ]}
            >
              <Text style={styles.statusPillText}>{getStatusLabel(location.status)}</Text>
            </View>
          </View>

          <View style={styles.summaryBlock}>
            <Text style={styles.summaryText}>{getSummaryFromStatus(location.status)}</Text>

            <View style={styles.metricRow}>
              <View style={styles.metricCard}>
                <Text style={styles.metricLabel}>Parent space availability</Text>
                <Text style={styles.metricValue}>{getScoreText(location.parentScore)}</Text>
              </View>
              <View style={styles.metricCard}>
                <Text style={styles.metricLabel}>Recent ratings</Text>
                <Text style={styles.metricValue}>{location.recentRatings}</Text>
              </View>
            </View>
          </View>

          {location.bestTime || location.worstTime || location.trend ? (
            <View style={styles.chipsRow}>
              {location.bestTime ? (
                <InfoChip label="Best time for parent spaces" value={location.bestTime} />
              ) : null}
              {location.worstTime ? (
                <InfoChip label="Worst time for parent spaces" value={location.worstTime} />
              ) : null}
              {location.trend ? <InfoChip label="Trend" value={location.trend} /> : null}
            </View>
          ) : null}

          <RatingButtons
            confirmation={confirmation}
            cooldownMessage={ratingCooldownMessage}
            disabled={ratingDisabled}
            onRate={onRate}
            selectedRating={selectedRating}
          />
        </View>
      ) : null}
    </Animated.View>
  );
}

function InfoChip({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoChip}>
      <Text style={styles.infoChipLabel}>{label}</Text>
      <Text style={styles.infoChipValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    left: 0,
    position: 'absolute',
    right: 0,
  },
  sheet: {
    backgroundColor: colors.surface.overlayStrong,
    borderTopLeftRadius: radii.sheet,
    borderTopRightRadius: radii.sheet,
    minHeight: 236,
    paddingHorizontal: 20,
    paddingTop: 6,
    ...shadows.sheet,
  },
  dragHandleArea: {
    alignItems: 'center',
    paddingBottom: 6,
    paddingTop: 4,
  },
  handle: {
    alignSelf: 'center',
    backgroundColor: '#cbd5e1',
    borderRadius: radii.pill,
    height: 5,
    width: 44,
  },
  headerRow: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  titleWrap: {
    flex: 1,
    marginRight: 12,
  },
  storeName: {
    color: colors.text.primary,
    fontSize: 19,
    fontWeight: '700',
    lineHeight: 24,
  },
  subtitle: {
    color: colors.text.muted,
    fontSize: 13,
    lineHeight: 18,
    marginTop: 1,
  },
  statusPill: {
    borderRadius: radii.pill,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  statusPillText: {
    color: colors.text.inverse,
    fontSize: 11,
    fontWeight: '700',
  },
  summaryBlock: {
    marginTop: 14,
  },
  summaryText: {
    color: colors.text.primary,
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 23,
  },
  metricRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },
  metricCard: {
    backgroundColor: colors.background.subtle,
    borderRadius: radii.lg,
    borderColor: colors.border.subtle,
    borderWidth: 1,
    flex: 1,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  metricLabel: {
    color: colors.text.muted,
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  metricValue: {
    color: colors.text.primary,
    fontSize: 20,
    fontWeight: '800',
    marginTop: 3,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 16,
  },
  infoChip: {
    backgroundColor: colors.background.subtle,
    borderRadius: radii.md,
    minWidth: 88,
    opacity: 0.92,
    paddingHorizontal: 11,
    paddingVertical: 8,
  },
  infoChipLabel: {
    color: colors.text.muted,
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  infoChipValue: {
    color: colors.text.primary,
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 16,
    marginTop: 3,
  },
});
