import { Animated, PanResponder, Pressable, StyleSheet, Text, View } from 'react-native';
import { useEffect, useMemo, useRef, useState } from 'react';
import { colors, radii, shadows } from '../../theme';

import {
  getScoreText,
  getStatusLabel,
  getSummaryFromStatus,
  type LocationFlagReason,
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
  onReportLocation: (reason: LocationFlagReason) => void;
  onRate: (rating: RatingValue) => void;
  reportConfirmationReason?: LocationFlagReason | null;
  reportDisabled?: boolean;
  reportDisabledMessage?: string | null;
  reportSubmitting?: boolean;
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
  onReportLocation,
  onRate,
  reportConfirmationReason,
  reportDisabled = false,
  reportDisabledMessage,
  reportSubmitting = false,
  selectedRating,
}: LocationBottomSheetProps) {
  const dragY = useRef(new Animated.Value(0)).current;
  const [showReportOptions, setShowReportOptions] = useState(false);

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
          Math.abs(gestureState.dy) > 4 && Math.abs(gestureState.dy) > Math.abs(gestureState.dx),
        onPanResponderMove: (_, gestureState) => {
          dragY.setValue(Math.max(0, gestureState.dy));
        },
        onPanResponderRelease: (_, gestureState) => {
          if (gestureState.dy > 60 || gestureState.vy > 0.75) {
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

  useEffect(() => {
    if (!location) {
      setShowReportOptions(false);
    }
  }, [location]);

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
        <View style={[styles.sheet, { paddingBottom: Math.max(bottomInset, 8) }]}>
          <View {...panResponder.panHandlers} style={styles.grabArea}>
            <View style={styles.dragHandleArea}>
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

          <View style={styles.reportSection}>
            <Pressable
              disabled={reportSubmitting || reportDisabled}
              onPress={() => setShowReportOptions((current) => !current)}
              style={({ pressed }) => [
                styles.reportTrigger,
                pressed ? styles.pressed : null,
                reportSubmitting || reportDisabled ? styles.reportButtonDisabled : null,
              ]}
            >
              <Text style={styles.reportTriggerText}>Report this location</Text>
            </Pressable>

            {showReportOptions && !reportDisabled ? (
              <View style={styles.reportActions}>
                <Pressable
                  disabled={reportSubmitting}
                  onPress={() => onReportLocation('wrong_location')}
                  style={({ pressed }) => [
                    styles.reportButton,
                    pressed ? styles.pressed : null,
                    reportSubmitting ? styles.reportButtonDisabled : null,
                  ]}
                >
                  <Text style={styles.reportButtonText}>Wrong location</Text>
                </Pressable>

                <Pressable
                  disabled={reportSubmitting}
                  onPress={() => onReportLocation('no_parent_parking')}
                  style={({ pressed }) => [
                    styles.reportButton,
                    pressed ? styles.pressed : null,
                    reportSubmitting ? styles.reportButtonDisabled : null,
                  ]}
                >
                  <Text style={styles.reportButtonText}>No parent parking</Text>
                </Pressable>
              </View>
            ) : null}

            {reportConfirmationReason ? (
              <Text style={styles.reportConfirmation}>Thanks, your report was sent.</Text>
            ) : reportDisabledMessage ? (
              <Text style={styles.reportConfirmation}>{reportDisabledMessage}</Text>
            ) : null}
          </View>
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
    paddingHorizontal: 18,
    paddingTop: 8,
    ...shadows.sheet,
  },
  grabArea: {
    paddingBottom: 4,
  },
  dragHandleArea: {
    alignItems: 'center',
    paddingBottom: 10,
    paddingTop: 2,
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
    marginRight: 14,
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
    marginTop: 18,
  },
  summaryText: {
    color: colors.text.primary,
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 23,
  },
  metricRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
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
    marginTop: 18,
  },
  infoChip: {
    backgroundColor: colors.background.subtle,
    borderRadius: radii.md,
    minWidth: 88,
    opacity: 0.92,
    paddingHorizontal: 12,
    paddingVertical: 9,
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
  reportSection: {
    alignItems: 'flex-start',
    borderTopColor: colors.border.subtle,
    borderTopWidth: 1,
    marginTop: 20,
    paddingBottom: 2,
    paddingTop: 16,
  },
  reportTrigger: {
    alignItems: 'center',
    backgroundColor: colors.background.subtle,
    borderColor: colors.border.subtle,
    borderRadius: radii.pill,
    borderWidth: 1,
    justifyContent: 'center',
    minHeight: 30,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  reportTriggerText: {
    color: colors.text.muted,
    fontSize: 12,
    fontWeight: '600',
  },
  reportActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10,
  },
  reportButton: {
    alignItems: 'center',
    backgroundColor: colors.surface.mutedAlt,
    borderColor: colors.border.subtle,
    borderRadius: radii.pill,
    borderWidth: 1,
    flex: 0,
    justifyContent: 'center',
    minHeight: 30,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  reportButtonDisabled: {
    opacity: 0.45,
  },
  reportButtonText: {
    color: colors.text.muted,
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  reportConfirmation: {
    color: colors.text.secondary,
    fontSize: 12,
    fontWeight: '600',
    marginTop: 6,
  },
  pressed: {
    opacity: 0.72,
  },
});
