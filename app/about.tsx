import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '../theme';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Routing Works</Text>
      <Text style={styles.body}>
        This second screen is here so the app starts with a clean navigation foundation.
      </Text>
      <Link href="/" style={styles.link}>
        Back home
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.screen,
    backgroundColor: colors.background.subtle,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.text.primary,
  },
  body: {
    marginTop: 12,
    maxWidth: 320,
    textAlign: 'center',
    fontSize: 16,
    lineHeight: 24,
    color: colors.text.secondary,
  },
  link: {
    marginTop: 24,
    color: colors.text.accent,
    fontSize: 16,
    fontWeight: '600',
  },
});
