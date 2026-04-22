import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, opacity, radii, shadows } from '../../theme';

type MapAddModeOverlayProps = {
  bottomInset: number;
  onCancel: () => void;
  onConfirm: () => void;
};

export function MapAddModeOverlay({
  bottomInset,
  onCancel,
  onConfirm,
}: MapAddModeOverlayProps) {
  return (
    <View style={[styles.wrapper, { bottom: bottomInset + 18 }]}>
      <View style={styles.card}>
        <Text style={styles.title}>Place the pin on the car park</Text>

        <View style={styles.actions}>
          <Pressable
            accessibilityLabel="Cancel adding a spot"
            onPress={onCancel}
            style={({ pressed }) => [styles.secondaryButton, pressed ? styles.pressed : null]}
          >
            <Text style={styles.secondaryText}>Cancel</Text>
          </Pressable>

          <Pressable
            accessibilityLabel="Use this location"
            onPress={onConfirm}
            style={({ pressed }) => [styles.primaryButton, pressed ? styles.pressed : null]}
          >
            <Text style={styles.primaryText}>Use this location</Text>
          </Pressable>
        </View>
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
    backgroundColor: colors.surface.overlayStrong,
    borderColor: colors.border.overlay,
    borderRadius: radii.xl,
    borderWidth: 1,
    padding: 14,
    ...shadows.overlay,
  },
  title: {
    color: colors.text.primary,
    fontSize: 16,
    fontWeight: '700',
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },
  primaryButton: {
    alignItems: 'center',
    backgroundColor: colors.text.accentDark,
    borderRadius: radii.lg,
    flex: 1.35,
    justifyContent: 'center',
    minHeight: 46,
    paddingHorizontal: 14,
  },
  primaryText: {
    color: colors.text.inverse,
    fontSize: 14,
    fontWeight: '700',
  },
  secondaryButton: {
    alignItems: 'center',
    backgroundColor: colors.background.subtle,
    borderColor: colors.border.subtle,
    borderRadius: radii.lg,
    borderWidth: 1,
    flex: 1,
    justifyContent: 'center',
    minHeight: 46,
    paddingHorizontal: 14,
  },
  secondaryText: {
    color: colors.text.secondary,
    fontSize: 14,
    fontWeight: '700',
  },
  pressed: {
    opacity: opacity.pressedSoft,
  },
});
