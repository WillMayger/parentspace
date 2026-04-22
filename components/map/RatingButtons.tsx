import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { RatingValue } from './mockLocations';
import { colors, opacity, radii, status } from '../../theme';

type RatingButtonsProps = {
  confirmation: RatingValue | null;
  cooldownMessage?: string | null;
  disabled?: boolean;
  onRate: (rating: RatingValue) => void;
  selectedRating: RatingValue | null;
};

const buttonMeta: Array<{
  label: string;
  value: RatingValue;
}> = [
  { label: 'Spaces available', value: 'fine' },
  { label: 'Some taken by non-parents', value: 'some_abuse' },
  { label: 'Usually full or misused', value: 'chaos' },
];

const confirmationCopy: Record<RatingValue, string> = {
  fine: 'Thanks - added',
  some_abuse: 'Thanks - added',
  chaos: 'Thanks - added',
};

export function RatingButtons({
  confirmation,
  cooldownMessage,
  disabled = false,
  onRate,
  selectedRating,
}: RatingButtonsProps) {
  return (
    <View>
      <Text style={styles.prompt}>How were the parent spaces?</Text>

      <View style={styles.buttonRow}>
        {buttonMeta.map((button) => (
          <Pressable
            key={button.value}
            accessibilityLabel={`Rate location as ${button.label}`}
            disabled={disabled}
            onPress={() => onRate(button.value)}
            style={({ pressed }) => [
              styles.button,
              button.value === 'fine' ? styles.fineButton : null,
              button.value === 'some_abuse' ? styles.mixedButton : null,
              button.value === 'chaos' ? styles.badButton : null,
              pressed ? styles.pressed : null,
              disabled ? styles.disabledButton : null,
              selectedRating === button.value ? styles.selectedButton : null,
            ]}
          >
            <Text style={styles.buttonText}>{button.label}</Text>
          </Pressable>
        ))}
      </View>

      {confirmation ? (
        <Text style={styles.confirmation}>{confirmationCopy[confirmation]}</Text>
      ) : null}

      {cooldownMessage ? <Text style={styles.cooldown}>{cooldownMessage}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  prompt: {
    color: colors.text.primary,
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
  },
  button: {
    alignItems: 'center',
    borderRadius: radii.md,
    flex: 1,
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 8,
    paddingVertical: 10,
  },
  fineButton: {
    backgroundColor: status.good.mutedBackground,
    borderColor: status.good.fill,
    borderWidth: 1,
  },
  mixedButton: {
    backgroundColor: status.mixed.mutedBackground,
    borderColor: status.mixed.fill,
    borderWidth: 1,
  },
  badButton: {
    backgroundColor: status.bad.mutedBackground,
    borderColor: status.bad.fill,
    borderWidth: 1,
  },
  selectedButton: {
    borderColor: colors.text.primary,
    borderWidth: 1.5,
  },
  disabledButton: {
    opacity: 0.48,
  },
  pressed: {
    opacity: opacity.pressedSoft,
  },
  buttonText: {
    color: colors.text.primary,
    fontSize: 12,
    fontWeight: '800',
    lineHeight: 15,
    textAlign: 'center',
  },
  confirmation: {
    color: colors.text.success,
    fontSize: 13,
    fontWeight: '600',
    marginTop: 10,
  },
  cooldown: {
    color: colors.text.muted,
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 17,
    marginTop: 8,
  },
});
