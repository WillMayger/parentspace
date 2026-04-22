import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, opacity, radii, shadows } from '../../theme';

type MapHeaderOverlayProps = {
  helperText?: string;
  onBack: () => void;
  topInset: number;
  title?: string;
};

export function MapHeaderOverlay({
  helperText = 'Tap a spot to see parent space availability',
  onBack,
  topInset,
  title = 'Nearby parent parking',
}: MapHeaderOverlayProps) {
  return (
    <View style={[styles.wrapper, { top: topInset + 10 }]}>
      <View style={styles.card}>
        <View style={styles.row}>
          <View style={styles.titleRow}>
            <Pressable
              accessibilityLabel="Go back"
              hitSlop={10}
              onPress={onBack}
              style={({ pressed }) => [styles.backButton, pressed ? styles.pressed : null]}
            >
              <Ionicons color={colors.text.primary} name="arrow-back" size={16} />
            </Pressable>
            <Text style={styles.title}>{title}</Text>
          </View>

          <View style={styles.pill}>
            <Text style={styles.pillText}>Demo data</Text>
          </View>
        </View>

        <Text style={styles.helperText}>{helperText}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    left: 16,
    position: 'absolute',
    right: 16,
  },
  card: {
    backgroundColor: 'rgba(255, 250, 244, 0.9)',
    borderColor: colors.border.overlay,
    borderRadius: radii.xl,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
    ...shadows.overlay,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  titleRow: {
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    gap: 8,
    marginRight: 10,
  },
  backButton: {
    alignItems: 'center',
    backgroundColor: 'rgba(238, 242, 247, 0.9)',
    borderRadius: radii.pill,
    height: 32,
    justifyContent: 'center',
    width: 32,
  },
  pressed: {
    opacity: opacity.pressedSoft,
  },
  title: {
    color: colors.text.primary,
    flexShrink: 1,
    fontSize: 19,
    fontWeight: '700',
    lineHeight: 24,
  },
  pill: {
    backgroundColor: 'rgba(237, 242, 247, 0.9)',
    borderRadius: radii.pill,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  pillText: {
    color: colors.text.secondary,
    fontSize: 11,
    fontWeight: '600',
  },
  helperText: {
    color: colors.text.muted,
    fontSize: 12,
    lineHeight: 16,
    marginTop: 4,
  },
});
