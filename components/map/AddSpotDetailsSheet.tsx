import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {
  colors,
  opacity,
  radii,
  shadows,
  spacing,
  status,
} from '../../theme';
import type { LocationType } from './mockLocations';

type AddSpotDetailsSheetProps = {
  area: string;
  areaError?: string;
  bottomInset: number;
  bottomOffset?: number;
  duplicateWarning: string | null;
  isSubmitting: boolean;
  name: string;
  nameError?: string;
  onAreaChange: (value: string) => void;
  onBack: () => void;
  onNameChange: (value: string) => void;
  onSubmit: () => void;
  onTypeChange: (value: LocationType) => void;
  type: LocationType;
};

const typeOptions: { label: string; value: LocationType }[] = [
  { label: 'Supermarket', value: 'supermarket' },
  { label: 'Retail park', value: 'retail_park' },
  { label: 'Other', value: 'other' },
];

export function AddSpotDetailsSheet({
  area,
  areaError,
  bottomInset,
  bottomOffset = 0,
  duplicateWarning,
  isSubmitting,
  name,
  nameError,
  onAreaChange,
  onBack,
  onNameChange,
  onSubmit,
  onTypeChange,
  type,
}: AddSpotDetailsSheetProps) {
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={bottomOffset}
      pointerEvents="box-none"
      style={[styles.wrapper, { bottom: bottomOffset }]}
    >
      <View style={[styles.sheet, { paddingBottom: bottomInset + 12 }]}>
        <ScrollView
          bounces={false}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.handle} />

          <Text style={styles.title}>Add this spot</Text>
          <Text style={styles.supportingText}>
            Add a few details so people know what this place is.
          </Text>

          <InputField
            autoCapitalize="words"
            error={nameError}
            label="Store name"
            onChangeText={onNameChange}
            placeholder="Tesco Extra"
            value={name}
          />

          <InputField
            autoCapitalize="words"
            error={areaError}
            label="Area"
            onChangeText={onAreaChange}
            placeholder="Grove Green"
            value={area}
          />

          <View style={styles.field}>
            <Text style={styles.label}>Type</Text>

            <View style={styles.typeRow}>
              {typeOptions.map((option) => {
                const active = option.value === type;

                return (
                  <Pressable
                    accessibilityLabel={`Choose ${option.label}`}
                    key={option.value}
                    onPress={() => onTypeChange(option.value)}
                    style={({ pressed }) => [
                      styles.typeButton,
                      active ? styles.typeButtonActive : null,
                      pressed ? styles.pressed : null,
                    ]}
                  >
                    <Text
                      style={[
                        styles.typeButtonText,
                        active ? styles.typeButtonTextActive : null,
                      ]}
                    >
                      {option.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          {duplicateWarning ? <Text style={styles.warning}>{duplicateWarning}</Text> : null}

        <Text style={styles.note}>
          New spots start with limited data until someone adds the first rating.
        </Text>

          <View style={styles.actions}>
            <Pressable
              accessibilityLabel="Back to pin placement"
              disabled={isSubmitting}
              onPress={onBack}
              style={({ pressed }) => [
                styles.backButton,
                pressed && !isSubmitting ? styles.pressed : null,
                isSubmitting ? styles.disabled : null,
              ]}
            >
              <Text style={styles.backButtonText}>Back</Text>
            </Pressable>

            <Pressable
              accessibilityLabel="Add spot"
              disabled={isSubmitting}
              onPress={onSubmit}
              style={({ pressed }) => [
                styles.submitButton,
                pressed && !isSubmitting ? styles.pressed : null,
                isSubmitting ? styles.disabled : null,
              ]}
            >
              <Text style={styles.submitButtonText}>{isSubmitting ? 'Adding…' : 'Add spot'}</Text>
            </Pressable>
          </View>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}

function InputField({
  autoCapitalize,
  error,
  label,
  onChangeText,
  placeholder,
  value,
}: {
  autoCapitalize: 'none' | 'sentences' | 'words' | 'characters';
  error?: string;
  label: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  value: string;
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        autoCapitalize={autoCapitalize}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.text.muted}
        style={[styles.input, error ? styles.inputError : null]}
        value={value}
      />
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    left: 0,
    position: 'absolute',
    right: 0,
  },
  sheet: {
    backgroundColor: colors.surface.overlayStrong,
    borderTopLeftRadius: radii.sheet,
    borderTopRightRadius: radii.sheet,
    minHeight: 360,
    paddingHorizontal: 20,
    paddingTop: 10,
    ...shadows.sheet,
  },
  content: {
    paddingBottom: 4,
  },
  handle: {
    alignSelf: 'center',
    backgroundColor: '#cbd5e1',
    borderRadius: radii.pill,
    height: 5,
    marginBottom: 14,
    width: 44,
  },
  title: {
    color: colors.text.primary,
    fontSize: 22,
    fontWeight: '700',
  },
  supportingText: {
    color: colors.text.secondary,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 4,
  },
  field: {
    marginTop: 16,
  },
  label: {
    color: colors.text.primary,
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 8,
  },
  input: {
    backgroundColor: colors.background.subtle,
    borderColor: colors.border.subtle,
    borderRadius: radii.lg,
    borderWidth: 1,
    color: colors.text.primary,
    fontSize: 15,
    minHeight: 48,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  inputError: {
    borderColor: status.bad.fill,
  },
  errorText: {
    color: status.bad.strongText,
    fontSize: 12,
    fontWeight: '600',
    marginTop: 6,
  },
  typeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  typeButton: {
    backgroundColor: colors.background.subtle,
    borderColor: colors.border.subtle,
    borderRadius: radii.pill,
    borderWidth: 1,
    minHeight: 40,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  typeButtonActive: {
    backgroundColor: '#e2e8f0',
    borderColor: colors.text.accentDark,
  },
  typeButtonText: {
    color: colors.text.secondary,
    fontSize: 13,
    fontWeight: '700',
  },
  typeButtonTextActive: {
    color: colors.text.primary,
  },
  warning: {
    color: status.bad.strongText,
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 18,
    marginTop: 14,
  },
  note: {
    color: colors.text.muted,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 12,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: 20,
  },
  backButton: {
    alignItems: 'center',
    backgroundColor: colors.background.subtle,
    borderColor: colors.border.subtle,
    borderRadius: radii.lg,
    borderWidth: 1,
    flex: 1,
    justifyContent: 'center',
    minHeight: 48,
  },
  backButtonText: {
    color: colors.text.secondary,
    fontSize: 14,
    fontWeight: '700',
  },
  submitButton: {
    alignItems: 'center',
    backgroundColor: colors.text.accentDark,
    borderRadius: radii.lg,
    flex: 1.35,
    justifyContent: 'center',
    minHeight: 48,
  },
  submitButtonText: {
    color: colors.text.inverse,
    fontSize: 14,
    fontWeight: '700',
  },
  pressed: {
    opacity: opacity.pressedSoft,
  },
  disabled: {
    opacity: 0.6,
  },
});
