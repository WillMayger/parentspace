import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, opacity, radii } from '../../theme';

type QuickActionsSectionProps = {
  onPress: (actionTitle: string) => void;
};

const quickActions = [
  {
    icon: '↗',
    subtitle: 'Takes 2 seconds',
    title: 'Quick rating',
  },
  {
    icon: '◷',
    subtitle: 'When it is usually worst',
    title: 'Busy times',
  },
];

export function QuickActionsSection({ onPress }: QuickActionsSectionProps) {
  return (
    <View>
      <Text style={styles.sectionTitle}>Quick actions</Text>

      <View style={styles.column}>
        {quickActions.map((action) => (
          <Pressable
            key={action.title}
            onPress={() => onPress(action.title)}
            style={({ pressed }) => [styles.tile, pressed ? styles.pressed : null]}
          >
            <View style={styles.iconWrap}>
              <Text style={styles.icon}>{action.icon}</Text>
            </View>

            <View style={styles.copy}>
              <Text style={styles.title}>{action.title}</Text>
              <Text style={styles.subtitle}>{action.subtitle}</Text>
            </View>
          </Pressable>
        ))}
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
  column: {
    gap: 12,
  },
  tile: {
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.58)',
    borderColor: colors.border.subtle,
    borderWidth: 1,
    borderRadius: radii.lg,
    flexDirection: 'row',
    minHeight: 74,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  pressed: {
    opacity: opacity.pressed,
  },
  iconWrap: {
    alignItems: 'center',
    backgroundColor: 'rgba(232, 240, 238, 0.95)',
    borderRadius: radii.md,
    height: 40,
    justifyContent: 'center',
    marginRight: 12,
    width: 40,
  },
  icon: {
    color: colors.text.accentDark,
    fontSize: 20,
    fontWeight: '700',
  },
  copy: {
    flex: 1,
  },
  title: {
    color: colors.text.primary,
    fontSize: 15,
    fontWeight: '700',
  },
  subtitle: {
    color: colors.text.muted,
    fontSize: 12,
    lineHeight: 16,
    marginTop: 2,
  },
});
