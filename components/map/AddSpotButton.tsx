import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, opacity, radii, shadows } from '../../theme';

type AddSpotButtonProps = {
  bottomOffset: number;
  onPress: () => void;
};

export function AddSpotButton({ bottomOffset, onPress }: AddSpotButtonProps) {
  return (
    <Pressable
      accessibilityLabel="Add a spot"
      hitSlop={10}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { bottom: bottomOffset },
        pressed ? styles.pressed : null,
      ]}
    >
      <View style={styles.iconWrap}>
        <Ionicons color={colors.text.inverse} name="add" size={16} />
      </View>
      <Text style={styles.label}>Add a spot</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    backgroundColor: colors.surface.overlayStrong,
    borderColor: colors.border.overlay,
    borderRadius: radii.pill,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 10,
    left: 16,
    paddingHorizontal: 12,
    paddingVertical: 11,
    position: 'absolute',
    ...shadows.overlay,
  },
  pressed: {
    opacity: opacity.pressedSoft,
  },
  iconWrap: {
    alignItems: 'center',
    backgroundColor: colors.text.primary,
    borderRadius: radii.pill,
    height: 24,
    justifyContent: 'center',
    width: 24,
  },
  label: {
    color: colors.text.primary,
    fontSize: 14,
    fontWeight: '700',
  },
});
