import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Pressable,
  Alert,
  Animated,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography } from '../../src/constants/theme';
import { useSession } from '../../src/hooks/useSession';
import { useUserStore } from '../../src/stores/userStore';
import { useSessionStore } from '../../src/stores/sessionStore';
import { NumericKeypad } from '../../src/components/NumericKeypad';
import { QuestionDisplay } from '../../src/components/QuestionDisplay';
import { SessionTimer } from '../../src/components/SessionTimer';

export default function DrillSessionScreen() {
  const user = useUserStore((s) => s.user);
  const store = useSession();
  const { phase, questions, currentIndex, config, timeRemainingMs, finishSession, reset } = store;

  const feedbackAnim = useRef(new Animated.Value(0)).current;
  const [answer, setAnswer] = React.useState('');
  const [lastCorrect, setLastCorrect] = React.useState<boolean | null>(null);

  const question = questions[currentIndex];

  const isDailyChallenge = store.config?.isDailyChallenge ?? false;

  // When phase becomes 'complete', navigate to summary
  useEffect(() => {
    if (phase === 'complete') {
      const dest = isDailyChallenge ? '/daily-challenge/result' : '/drill/summary';
      if (user) {
        finishSession(user.user_id).then(() => {
          router.replace(dest);
        });
      } else {
        router.replace(dest);
      }
    }
  }, [phase]);

  const showFeedback = (correct: boolean) => {
    setLastCorrect(correct);
    Animated.sequence([
      Animated.timing(feedbackAnim, { toValue: 1, duration: 120, useNativeDriver: true }),
      Animated.timing(feedbackAnim, { toValue: 0, duration: 300, useNativeDriver: true }),
    ]).start();
  };

  const handleSubmit = () => {
    if (!answer.trim() || !question) return;
    const { validateAnswer } = require('../../src/utils/validators');
    const correct = validateAnswer(answer, question);
    showFeedback(correct);
    store.recordAnswer(answer);
    setAnswer('');
  };

  const handleQuit = () => {
    Alert.alert('Quit session?', 'Your progress will be lost.', [
      { text: 'Stay', style: 'cancel' },
      {
        text: 'Quit',
        style: 'destructive',
        onPress: () => {
          reset();
          router.replace('/(tabs)/practice');
        },
      },
    ]);
  };

  if (!question) return null;

  const feedbackBg = feedbackAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['transparent', lastCorrect ? colors.success + '30' : colors.error + '30'],
  });

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={handleQuit} hitSlop={8} accessibilityRole="button">
          <Ionicons name="close" size={24} color={colors.textMuted} />
        </Pressable>

        {/* Progress dots */}
        <View style={styles.progressDots}>
          {questions.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                i < currentIndex
                  ? styles.dotDone
                  : i === currentIndex
                  ? styles.dotActive
                  : styles.dotPending,
              ]}
            />
          ))}
        </View>

        {config?.timed ? (
          <SessionTimer
            totalMs={(config.timeLimitSecs ?? 120) * 1000}
            remainingMs={timeRemainingMs}
            size={44}
            strokeWidth={4}
          />
        ) : (
          <Text style={styles.countText}>
            {currentIndex + 1}/{questions.length}
          </Text>
        )}
      </View>

      {/* Question area */}
      <Animated.View style={[styles.questionArea, { backgroundColor: feedbackBg }]}>
        <QuestionDisplay
          questionText={question.text}
          operationType={question.operationType}
          currentAnswer={answer}
          questionNumber={currentIndex + 1}
          totalQuestions={questions.length}
        />
      </Animated.View>

      {/* Keypad */}
      <View style={styles.keypadArea}>
        <NumericKeypad
          onPress={(v) => setAnswer((a) => a + v)}
          onDelete={() => setAnswer((a) => a.slice(0, -1))}
          onSubmit={handleSubmit}
          disabled={phase !== 'active'}
          showDecimal={question.operationType === 'DEC' || question.operationType === 'PCT'}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  progressDots: {
    flexDirection: 'row',
    gap: 4,
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    flexWrap: 'wrap',
  },
  dot: { width: 6, height: 6, borderRadius: 3 },
  dotDone: { backgroundColor: colors.success },
  dotActive: { backgroundColor: colors.primary, width: 14 },
  dotPending: { backgroundColor: colors.overlay16 },
  countText: { ...typography.caption, color: colors.textMuted, width: 44, textAlign: 'right' },
  questionArea: {
    flex: 1,
    justifyContent: 'center',
    borderRadius: radius.xl,
    marginHorizontal: spacing.md,
    marginVertical: spacing.sm,
  },
  keypadArea: {
    paddingBottom: spacing.xl,
  },
});
