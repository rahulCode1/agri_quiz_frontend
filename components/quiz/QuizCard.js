import React, { memo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  useWindowDimensions,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import Colors from "../constants/Color";
import QuizOption from "./QuizOption";
import QuizFeedback from "./QuizFeedback";
import useQuizAnswer from "../../hooks/useQuizAnswer";

const QuizCard = ({ question, index }) => {
  const { width } = useWindowDimensions();

  const [showHints, setShowHints] = useState(false);

  const {
    attempts,
    isSolved,
    isSubmitting,
    error,
    getOptionStatus,
    submitAnswer,
  } = useQuizAnswer(question);

  const hints = question.hints ?? [];

  const isTablet = width >= 768;

  return (
    <View
      style={[
        styles.card,
        {
          padding: isTablet ? 24 : 16,
        },
      ]}
    >
      {/* Question Header */}

      <View style={styles.header}>
        <View style={styles.questionNumberContainer}>
          <Text style={styles.questionNumber}>
            QUESTION {String(index + 1).padStart(2, "0")}
          </Text>

          {isSolved && (
            <Ionicons
              name="checkmark-circle"
              size={17}
              color={Colors.correctIcon}
            />
          )}
        </View>

        <View style={styles.difficultyBadge}>
          <Text style={styles.difficultyText}>{question.difficulty}</Text>
        </View>
      </View>

      {/* Question Text */}

      <Text
        style={[styles.questionText, isTablet && styles.tabletQuestionText]}
      >
        {question.question}
      </Text>

      {/* Topic */}

      {!!question.topic && (
        <View style={styles.topicContainer}>
          <Ionicons
            name="pricetag-outline"
            size={13}
            color={Colors.iconSecondary}
          />

          <Text style={styles.topicText}>{question.topic}</Text>
        </View>
      )}

      {/* Options */}

      <View style={styles.optionsContainer}>
        {question.options.map((option, optionIndex) => {
          const status = getOptionStatus(option._id);

          return (
            <QuizOption
              key={option._id}
              option={option}
              index={optionIndex}
              status={status}
              disabled={isSolved || isSubmitting || status === "wrong"}
              onPress={submitAnswer}
            />
          );
        })}
      </View>

      {/* Answer Feedback */}

      <QuizFeedback
        isSolved={isSolved}
        attempts={attempts}
        explanation={question.explanation}
        error={error}
      />

      {/* Footer */}

      <View style={styles.footer}>
        <View style={styles.attemptContainer}>
          <Ionicons
            name="refresh-outline"
            size={16}
            color={Colors.iconSecondary}
          />

          <Text style={styles.attemptText}>
            {question.totalAttempts ?? attempts.length}{" "}
            {(question.totalAttempts ?? attempts.length) === 1
              ? "attempt"
              : "attempts"}
          </Text>
        </View>

        {!isSolved && hints.length > 0 && (
          <Pressable
            onPress={() => setShowHints((prev) => !prev)}
            accessibilityRole="button"
            accessibilityState={{ expanded: showHints }}
            style={styles.hintButton}
          >
            <Ionicons
              name="bulb-outline"
              size={18}
              color={Colors.iconPrimary}
            />

            <Text style={styles.hintButtonText}>
              {showHints ? "Hide hints" : "View hints"}
            </Text>

            <Ionicons
              name={showHints ? "chevron-up" : "chevron-down"}
              size={14}
              color={Colors.iconSecondary}
            />
          </Pressable>
        )}

        {isSolved && <Text style={styles.solvedText}>Solved</Text>}
      </View>

      {/* Expandable Hints */}

      {showHints && !isSolved && hints.length > 0 && (
        <View style={styles.hintsContainer}>
          <Text style={styles.hintsTitle}>Hints</Text>

          {hints.map((hint, hintIndex) => (
            <View key={hintIndex} style={styles.hintRow}>
              <Text style={styles.hintText}>{hintIndex + 1}.</Text>

              <Text style={styles.hintContent}>{hint}</Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
};

export default memo(QuizCard);

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 16,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
  },

  questionNumberContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },

  questionNumber: {
    color: Colors.textSecondary,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1,
  },

  difficultyBadge: {
    backgroundColor: Colors.difficultyBackground,
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 7,
  },

  difficultyText: {
    color: Colors.difficultyText,
    fontSize: 12,
    fontWeight: "600",
    textTransform: "capitalize",
  },

  questionText: {
    color: Colors.textPrimary,
    fontSize: 18,
    lineHeight: 27,
    fontWeight: "600",
  },

  tabletQuestionText: {
    fontSize: 21,
    lineHeight: 31,
  },

  topicContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  topicText: {
    flex: 1,
    color: Colors.textSecondary,
    fontSize: 12,
  },

  optionsContainer: {
    gap: 10,
  },

  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.divider,
    paddingTop: 13,
  },

  attemptContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  attemptText: {
    color: Colors.textSecondary,
    fontSize: 12,
  },

  hintButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    minHeight: 44,
  },

  hintButtonText: {
    color: Colors.textPrimary,
    fontSize: 13,
    fontWeight: "500",
  },

  solvedText: {
    color: Colors.correctText,
    fontSize: 13,
    fontWeight: "600",
  },

  hintsContainer: {
    backgroundColor: Colors.feedbackBackground,
    borderWidth: 1,
    borderColor: Colors.feedbackBorder,
    borderRadius: 10,
    padding: 13,
    gap: 10,
  },

  hintsTitle: {
    color: Colors.feedbackTitle,
    fontWeight: "600",
    fontSize: 14,
  },

  hintRow: {
    flexDirection: "row",
    gap: 8,
  },

  hintText: {
    color: Colors.feedbackText,
    fontSize: 13,
    lineHeight: 21,
  },

  hintContent: {
    flex: 1,
    color: Colors.feedbackText,
    fontSize: 13,
    lineHeight: 21,
  },
});
