import { Pressable, StyleSheet, Text, View } from 'react-native';

import { getScoreTone, getStatusTone, type HomeHighlight } from './homeData';
import { colors, opacity, radii } from '../../theme';

type NearbyHighlightCardProps = {
  highlight: HomeHighlight;
  onPress: (locationId: string) => void;
};

export function NearbyHighlightCard({ highlight, onPress }: NearbyHighlightCardProps) {
  const statusTone = getStatusTone(highlight.status);
  const scoreTone = getScoreTone(highlight.parentScore);

  return (
    <Pressable
      accessibilityLabel={`${highlight.name}, score ${highlight.parentScore} out of 100, ${highlight.summary}`}
      onPress={() => onPress(highlight.id)}
      style={({ pressed }) => [styles.card, pressed ? styles.pressed : null]}
    >
      <View style={[styles.statusDot, { backgroundColor: scoreTone.fill }]} />

      <View style={styles.main}>
        <Text numberOfLines={1} style={styles.name}>
          {highlight.name}
        </Text>
        <Text numberOfLines={1} style={styles.subtitle}>
          {highlight.subtitle}
        </Text>
        <Text numberOfLines={1} style={styles.summary}>
          {highlight.summary}
        </Text>
      </View>

      <View style={styles.scoreWrap}>
        <View style={[styles.statusBadge, { backgroundColor: statusTone.mutedBackground }]}>
          <Text style={[styles.statusBadgeText, { color: scoreTone.color }]}>
            {statusTone.label}
          </Text>
        </View>
        <Text style={[styles.score, { color: scoreTone.color }]}>{highlight.parentScore}</Text>
        <Text style={styles.scoreSuffix}>/100</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.76)',
    borderColor: colors.border.subtle,
    borderWidth: 1,
    borderRadius: radii.lg,
    flexDirection: 'row',
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  pressed: {
    opacity: opacity.pressed,
  },
  statusDot: {
    borderRadius: radii.pill,
    height: 10,
    marginRight: 10,
    width: 10,
  },
  main: {
    flex: 1,
    marginRight: 10,
  },
  name: {
    color: colors.text.primary,
    fontSize: 16,
    fontWeight: '700',
  },
  subtitle: {
    color: colors.text.muted,
    fontSize: 12,
    marginTop: 2,
  },
  summary: {
    color: colors.text.tertiary,
    fontSize: 13,
    fontWeight: '600',
    marginTop: 6,
  },
  scoreWrap: {
    alignItems: 'flex-end',
  },
  statusBadge: {
    borderRadius: radii.pill,
    marginBottom: 6,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  statusBadgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  score: {
    fontSize: 20,
    fontWeight: '800',
    lineHeight: 22,
  },
  scoreSuffix: {
    color: colors.text.muted,
    fontSize: 10,
    fontWeight: '700',
    marginTop: 1,
  },
});
