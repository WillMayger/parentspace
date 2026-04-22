import { StyleSheet, Text, View } from 'react-native';
import { colors, radii } from '../../theme';

export function HomeHeader() {
  return (
    <View style={styles.row}>
      <View style={styles.titleWrap}>
        <Text style={styles.eyebrow}>Parent parking</Text>
        <Text style={styles.title}>What&apos;s it like nearby?</Text>
      </View>

      <View style={styles.pill}>
        <Text style={styles.pillText}>Demo data</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  titleWrap: {
    flex: 1,
    marginRight: 12,
  },
  eyebrow: {
    color: colors.text.muted,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  title: {
    color: colors.text.primary,
    fontSize: 30,
    fontWeight: '700',
    lineHeight: 31,
    marginTop: 2,
  },
  pill: {
    backgroundColor: colors.surface.mutedAlt,
    borderRadius: radii.pill,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  pillText: {
    color: colors.text.secondary,
    fontSize: 12,
    fontWeight: '700',
  },
});
