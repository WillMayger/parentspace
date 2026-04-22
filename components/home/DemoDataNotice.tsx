import { StyleSheet, Text, View } from 'react-native';
import { colors, radii } from '../../theme';

export function DemoDataNotice() {
  return (
    <View style={styles.card}>
      <Text style={styles.icon}>i</Text>
      <Text style={styles.text}>
        Parent parking spots and ratings are now loading from Supabase, so new reports and added spots persist.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'flex-start',
    backgroundColor: colors.surface.muted,
    borderRadius: radii.lg,
    flexDirection: 'row',
    padding: 14,
  },
  icon: {
    color: colors.text.muted,
    fontSize: 14,
    fontWeight: '700',
    marginRight: 10,
    marginTop: 1,
  },
  text: {
    color: colors.text.muted,
    flex: 1,
    fontSize: 13,
    lineHeight: 19,
  },
});
