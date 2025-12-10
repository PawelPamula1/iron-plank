// components/ui/TextButton.tsx
import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors, Fonts } from '@/constants';

interface TextButtonProps {
  title: string;
  onPress: () => void;
  color?: string;
  style?: ViewStyle;
}

export function TextButton({
  title,
  onPress,
  color = Colors.primary,
  style,
}: TextButtonProps) {
  return (
    <TouchableOpacity onPress={onPress} style={style} activeOpacity={0.7}>
      <Text style={[styles.text, { color }]}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  text: {
    ...Fonts.bodyLarge,
    fontWeight: '600',
  },
});
