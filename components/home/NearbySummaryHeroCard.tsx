import { Pressable, StyleSheet, Text, View } from 'react-native';

import { getScoreTone, type HomeSummary } from './homeData';
import { colors, opacity, radii, shadows } from '../../theme';

type NearbySummaryHeroCardProps = {
  onAddMissingLocation: () => void;
  onOpenMap: () => void;
  summary: HomeSummary;
};

export function NearbySummaryHeroCard({
  onAddMissingLocation,
  onOpenMap,
  summary,
}: NearbySummaryHeroCardProps) {
  const scoreTone = getScoreTone(summary.nearbyScore);

  if (!summary.hasNearbyResults) {
    return (
      <View style={styles.card}>
        <Text style={styles.headline}>{summary.headline}</Text>
        <Text style={styles.body}>{summary.summaryText}</Text>

        <Pressable
          onPress={onAddMissingLocation}
          style={({ pressed }) => [styles.cta, pressed ? styles.pressed : null]}
        >
          <Text style={styles.ctaText}>Add a missing location</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.card}>
      <Text style={styles.headline}>{summary.headline}</Text>
      <Text style={styles.body}>{summary.summaryText}</Text>

      <View style={styles.scoreBlock}>
        <View style={styles.scoreRow}>
          <Text style={styles.scoreLabel}>Parent space availability</Text>
          <Text style={[styles.scoreValue, { color: scoreTone.color }]}>
            {summary.nearbyScore}/100
          </Text>
        </View>

        <View style={styles.track}>
          <View
            style={[
              styles.fill,
              {
                backgroundColor: scoreTone.fill,
                width: `${summary.nearbyScore}%`,
              },
            ]}
          />
        </View>
      </View>

      <Pressable onPress={onOpenMap} style={({ pressed }) => [styles.cta, pressed ? styles.pressed : null]}>
        <Text style={styles.ctaText}>Open nearby map</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fcf8f1',
    borderColor: colors.border.subtle,
    borderRadius: radii.xxl,
    borderWidth: 1,
    padding: 18,
    ...shadows.hero,
  },
  headline: {
    color: colors.text.primary,
    fontSize: 23,
    fontWeight: '700',
    lineHeight: 28,
  },
  body: {
    color: colors.text.secondary,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 10,
  },
  scoreBlock: {
    marginTop: 16,
  },
  scoreRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  scoreLabel: {
    color: colors.text.tertiary,
    fontSize: 14,
    fontWeight: '600',
  },
  scoreValue: {
    fontSize: 17,
    fontWeight: '700',
  },
  track: {
    backgroundColor: colors.track,
    borderRadius: radii.pill,
    height: 8,
    marginTop: 8,
    overflow: 'hidden',
  },
  fill: {
    borderRadius: radii.pill,
    height: '100%',
  },
  cta: {
    alignItems: 'center',
    backgroundColor: colors.text.primary,
    borderRadius: radii.lg,
    justifyContent: 'center',
    marginTop: 14,
    minHeight: 46,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  pressed: {
    opacity: opacity.pressed,
  },
  ctaText: {
    color: colors.text.inverse,
    fontSize: 16,
    fontWeight: '700',
  },
});
