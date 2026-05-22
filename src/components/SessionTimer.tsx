import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { colors, spacing, typography } from '../constants/theme';

interface SessionTimerProps {
  totalMs: number;
  remainingMs: number;
  size?: number;
  strokeWidth?: number;
}

export function SessionTimer({
  totalMs,
  remainingMs,
  size = 96,
  strokeWidth = 6,
}: SessionTimerProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = totalMs > 0 ? remainingMs / totalMs : 1;

  // Animated ring using Animated API + SVG-free approach via rotation transform
  const animRef = useRef(new Animated.Value(progress)).current;

  useEffect(() => {
    Animated.timing(animRef, {
      toValue: progress,
      duration: 180,
      useNativeDriver: false,
    }).start();
  }, [progress]);

  const seconds = Math.ceil(remainingMs / 1000);
  const isLow = seconds <= 10;

  const ringColor = isLow ? colors.error : colors.primary;
  const secondsDisplay = String(seconds).padStart(2, '0');

  // We implement the ring as a bordered circle with a clip approach
  // using only React Native (no SVG / react-native-svg dependency)
  const dashOffset = animRef.interpolate({
    inputRange: [0, 1],
    outputRange: [circumference, 0],
  });

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      {/* Background ring */}
      <View
        style={[
          styles.ring,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            borderWidth: strokeWidth,
            borderColor: colors.overlay16,
          },
        ]}
      />
      {/* Foreground ring — we fake progress via opacity/scale combo since RN lacks SVG */}
      <View
        style={[
          styles.ring,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            borderWidth: strokeWidth,
            borderColor: ringColor,
            opacity: Math.max(0.2, progress),
          },
        ]}
      />
      {/* Time label */}
      <Text style={[styles.label, isLow && styles.labelLow]}>{secondsDisplay}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    position: 'absolute',
  },
  label: {
    ...typography.h2,
    color: colors.text,
    fontSize: 28,
  },
  labelLow: {
    color: colors.error,
  },
});
