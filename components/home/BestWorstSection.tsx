import { Pressable, StyleSheet, Text, View } from 'react-native';

import { getScoreTone, type HomeSummary } from './homeData';
import { colors, opacity, radii } from '../../theme';

type BestWorstSectionProps = {
  onPressCard: () => void;
  summary: HomeSummary;
};

export function BestWorstSection({ onPressCard, summary }: BestWorstSectionProps) {
  const bestTone = getScoreTone(summary.bestNearby.parentScore);
  const worstTone = getScoreTone(summary.worstNearby.parentScore);

  return (
    <View>
      <Text style={styles.sectionTitle}>Best and worst nearby</Text>

      <View style={styles.row}>
        <Pressable
          onPress={onPressCard}
          style={({ pressed }) => [
            styles.card,
            styles.cardSpacing,
            { borderLeftColor: bestTone.fill },
            pressed ? styles.pressed : null,
          ]}
        >
          <Text style={styles.label}>Best nearby</Text>
          <Text numberOfLines={1} style={styles.name}>
            {summary.bestNearby.name}
          </Text>
          <Text numberOfLines={2} style={styles.body}>
            {summary.bestNearby.text}
          </Text>
          <Text style={[styles.score, { color: bestTone.color }]}>
            {summary.bestNearby.parentScore}/100
          </Text>
        </Pressable>

        <Pressable
          onPress={onPressCard}
          style={({ pressed }) => [
            styles.card,
            { borderLeftColor: worstTone.fill },
            pressed ? styles.pressed : null,
          ]}
        >
          <Text style={styles.label}>Most frustrating</Text>
          <Text numberOfLines={1} style={styles.name}>
            {summary.worstNearby.name}
          </Text>
          <Text numberOfLines={2} style={styles.body}>
            {summary.worstNearby.text}
          </Text>
          <Text style={[styles.score, { color: worstTone.color }]}>
            {summary.worstNearby.parentScore}/100
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    color: colors.text.primary,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  card: {
    backgroundColor: colors.surface.elevated,
    borderLeftWidth: 3,
    borderRadius: radii.lg,
    flex: 1,
    minHeight: 136,
    padding: 14,
  },
  cardSpacing: {},
  pressed: {
    opacity: opacity.pressed,
  },
  label: {
    color: colors.text.muted,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  name: {
    color: colors.text.primary,
    fontSize: 16,
    fontWeight: '700',
    marginTop: 8,
  },
  body: {
    color: colors.text.secondary,
    fontSize: 13,
    lineHeight: 18,
    marginTop: 6,
  },
  score: {
    fontSize: 17,
    fontWeight: '800',
    marginTop: 10,
  },
});
