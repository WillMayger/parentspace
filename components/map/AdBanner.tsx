import { StyleSheet, Text, View } from 'react-native';
import { isAdsEnabled } from '../../common/config/featureFlags';
import { colors } from '../../theme';

type AdBannerProps = {
  bottomInset: number;
  hidden?: boolean;
};

export const AD_BANNER_BASE_HEIGHT = 72;

export function AdBanner({ bottomInset, hidden = false }: AdBannerProps) {
  if (!isAdsEnabled()) {
    return null;
  }

  const shouldRenderPlaceholder = !hidden;
  const totalHeight = AD_BANNER_BASE_HEIGHT + bottomInset;

  return (
    <View style={[styles.container, { height: totalHeight, paddingBottom: bottomInset }]}>
      {shouldRenderPlaceholder ? (
        <View style={styles.placeholder}>
          <Text style={styles.placeholderText}>Ad placeholder</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: '#F8F8F8',
    borderTopColor: 'rgba(0, 0, 0, 0.05)',
    borderTopWidth: 1,
    bottom: 0,
    justifyContent: 'center',
    left: 0,
    paddingTop: 10,
    position: 'absolute',
    right: 0,
    zIndex: 1,
  },
  placeholder: {
    alignItems: 'center',
    backgroundColor: '#eef2f7',
    borderColor: 'rgba(15, 23, 42, 0.06)',
    borderRadius: 14,
    borderWidth: 1,
    height: 50,
    justifyContent: 'center',
    width: '92%',
  },
  placeholderText: {
    color: colors.text.muted,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
});
