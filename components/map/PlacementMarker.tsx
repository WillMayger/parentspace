import { StyleSheet, View } from 'react-native';
import { colors, radii, shadows } from '../../theme';

export function PlacementMarker() {
  return (
    <View pointerEvents="none" style={styles.wrapper}>
      <View style={styles.pinWrap}>
        <View style={styles.pinTip} />
        <View style={styles.pinBody}>
          <View style={styles.innerDot} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    left: '50%',
    marginLeft: -30,
    marginTop: -42,
    position: 'absolute',
    top: '50%',
    width: 60,
  },
  pinWrap: {
    alignItems: 'center',
    height: 72,
    position: 'relative',
    width: 60,
  },
  pinTip: {
    backgroundColor: colors.text.accentDark,
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
    borderColor: '#ffffff',
    borderWidth: 2,
    height: 22,
    position: 'absolute',
    top: 34,
    transform: [{ rotate: '45deg' }],
    width: 22,
  },
  pinBody: {
    alignItems: 'center',
    backgroundColor: colors.text.accentDark,
    borderColor: '#ffffff',
    borderRadius: 30,
    borderWidth: 2,
    height: 52,
    justifyContent: 'center',
    width: 52,
    ...shadows.marker,
  },
  innerDot: {
    backgroundColor: '#ffffff',
    borderRadius: radii.pill,
    height: 14,
    width: 14,
  },
});
