import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useThemeStore } from '../store/useThemeStore';
import { spacing, typography } from '../constants/theme';

interface AppHeaderProps {
  screenTitle: string;
}

export default function AppHeader({ screenTitle }: AppHeaderProps) {
  const { colors, mode } = useThemeStore();

  return (
    <View style={styles.wrapper}>
      <Text style={[styles.screenTitle, { color: colors.textSecondary }]}>{screenTitle}</Text>

      <View style={[styles.topBar, { backgroundColor: mode === 'light' ? colors.background : colors.overlay, borderBottomColor: colors.border }]}>
        <View style={styles.topBarLeft}>
          <View style={[styles.miniLogo, { backgroundColor: colors.accent }]}>
            <Text style={{ fontSize: 16, fontWeight: '700', color: colors.textInverse }}>P</Text>
          </View>
          <Text style={[typography.body, { fontWeight: '600', color: colors.textMain }]}>PayU</Text>
        </View>

        <View style={styles.topBarRight}>
          <Image
            source={require('../../assets/search_icon.png')}
            style={[styles.searchIcon, { tintColor: colors.textMain }]}
            resizeMode="contain"
          />
          <View style={styles.bellBtn}>
            <MaterialCommunityIcons name="bell-outline" size={24} color={colors.textMain} />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>2</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingTop: spacing.md,
  },
  screenTitle: {
    fontSize: 14,
    marginBottom: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  topBarLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  miniLogo: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topBarRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  searchIcon: {
    width: 18,
    height: 18,
  },
  bellBtn: {
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 20,
    height: 20,
    backgroundColor: '#d53436',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '700',
  },
});
