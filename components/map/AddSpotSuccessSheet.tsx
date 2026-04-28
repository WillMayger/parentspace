import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, opacity, radii, shadows } from '../../theme';

type AddSpotSuccessSheetProps = {
  bottomInset: number;
  onAddRating: () => void;
  onViewOnMap: () => void;
};

export function AddSpotSuccessSheet({
  bottomInset,
  onAddRating,
  onViewOnMap,
}: AddSpotSuccessSheetProps) {
  return (
    <View pointerEvents="box-none" style={styles.wrapper}>
      <View style={[styles.card, { bottom: bottomInset + 18 }]}>
        <Text style={styles.title}>Spot added</Text>
        <Text style={styles.body}>
          It’ll show as a new spot until it gets its first rating.
        </Text>

        <View style={styles.actions}>
          <Pressable
            accessibilityLabel="View on map"
            onPress={onViewOnMap}
            style={({ pressed }) => [styles.secondaryButton, pressed ? styles.pressed : null]}
          >
            <Text style={styles.secondaryText}>View on map</Text>
          </Pressable>

          <Pressable
            accessibilityLabel="Add rating"
            onPress={onAddRating}
            style={({ pressed }) => [styles.primaryButton, pressed ? styles.pressed : null]}
          >
            <Text style={styles.primaryText}>Add rating</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    ...StyleSheet.absoluteFillObject,
  },
  card: {
    backgroundColor: colors.surface.overlayStrong,
    borderColor: colors.border.overlay,
    borderRadius: radii.xxl,
    borderWidth: 1,
    left: 16,
    padding: 16,
    position: 'absolute',
    right: 16,
    ...shadows.overlay,
  },
  title: {
    color: colors.text.primary,
    fontSize: 20,
    fontWeight: '700',
  },
  body: {
    color: colors.text.secondary,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 4,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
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
  },
  secondaryText: {
    color: colors.text.secondary,
    fontSize: 14,
    fontWeight: '700',
  },
  primaryButton: {
    alignItems: 'center',
    backgroundColor: colors.text.accentDark,
    borderRadius: radii.lg,
    flex: 1,
    justifyContent: 'center',
    minHeight: 46,
  },
  primaryText: {
    color: colors.text.inverse,
    fontSize: 14,
    fontWeight: '700',
  },
  pressed: {
    opacity: opacity.pressedSoft,
  },
});
