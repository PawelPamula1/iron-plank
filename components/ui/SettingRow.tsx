// components/ui/SettingRow.tsx
import React, { ReactNode } from 'react';
import { View, Text, StyleSheet, Switch } from 'react-native';
import { Colors, Fonts, Spacing } from '@/constants';

interface SettingRowProps {
  label: string;
  description?: string;
  value?: boolean;
  onValueChange?: (value: boolean) => void;
  rightComponent?: ReactNode;
}

export function SettingRow({
  label,
  description,
  value,
  onValueChange,
  rightComponent,
}: SettingRowProps) {
  return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <Text style={styles.label}>{label}</Text>
        {description && <Text style={styles.description}>{description}</Text>}
      </View>
      {onValueChange && value !== undefined ? (
        <Switch
          value={value}
          onValueChange={onValueChange}
          trackColor={{ false: Colors.border, true: Colors.primary }}
          thumbColor={Colors.background}
        />
      ) : (
        rightComponent
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  textContainer: {
    flex: 1,
    marginRight: Spacing.md,
  },
  label: {
    ...Fonts.bodyLarge,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  description: {
    ...Fonts.caption,
    color: Colors.textSecondary,
  },
});
