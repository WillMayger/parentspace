import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, opacity, radii, shadows } from '../../theme';

type RecenterButtonProps = {
  bottomOffset: number;
  onPress: () => void;
};

export function RecenterButton({ bottomOffset, onPress }: RecenterButtonProps) {
  return (
    <Pressable
      accessibilityLabel="Recenter map"
      hitSlop={10}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { bottom: bottomOffset },
        pressed ? styles.pressed : null,
      ]}
    >
      <Text style={styles.icon}>◎</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.96)',
    borderRadius: radii.pill,
    bottom: 24,
    height: 56,
    justifyContent: 'center',
    position: 'absolute',
    right: 16,
    ...shadows.overlay,
    width: 56,
  },
  pressed: {
    opacity: opacity.pressedSoft,
  },
  icon: {
    color: colors.text.primary,
    fontSize: 22,
    fontWeight: '700',
  },
});
