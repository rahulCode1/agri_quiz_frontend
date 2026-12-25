import React, { memo } from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import Colors from "../constants/Color";

const QuizFeedback = ({ isSolved, attempts = [], explanation, error }) => {
  if (error) {
    return (
      <View
        style={[styles.container, styles.wrongContainer]}
        accessibilityLiveRegion="polite"
      >
        <Ionicons
          name="alert-circle-outline"
          size={21}
          color={Colors.wrongIcon}
        />

        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  if (!isSolved && attempts.length === 0) {
    return null;
  }

  if (!isSolved) {
    return (
      <View
        style={[styles.container, styles.wrongContainer]}
        accessibilityLiveRegion="polite"
      >
        <Ionicons
          name="close-circle-outline"
          size={21}
          color={Colors.wrongIcon}
        />

        <View style={styles.content}>
          <Text style={styles.wrongTitle}>Incorrect answer</Text>

          <Text style={styles.description}>Try another option.</Text>
        </View>
      </View>
    );
  }

  return (
    <View
      style={[styles.container, styles.correctContainer]}
      accessibilityLiveRegion="polite"
    >
      <Ionicons name="checkmark-circle" size={23} color={Colors.correctIcon} />

      <View style={styles.content}>
        <Text style={styles.correctTitle}>Correct answer</Text>

        {!!explanation && (
          <>
            <Text style={styles.explanationTitle}>Explanation</Text>

            <Text style={styles.description}>{explanation}</Text>
          </>
        )}
      </View>
    </View>
  );
};

export default memo(QuizFeedback);

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
  },

  content: {
    flex: 1,
  },

  correctContainer: {
    backgroundColor: Colors.correctBackground,
    borderColor: Colors.correctBorder,
  },

  wrongContainer: {
    backgroundColor: Colors.wrongBackground,
    borderColor: Colors.wrongBorder,
  },

  correctTitle: {
    color: Colors.correctText,
    fontSize: 15,
    fontWeight: "700",
  },

  wrongTitle: {
    color: Colors.wrongText,
    fontSize: 15,
    fontWeight: "600",
  },

  errorText: {
    flex: 1,
    color: Colors.wrongText,
    fontSize: 14,
    lineHeight: 21,
  },

  explanationTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.feedbackTitle,
    marginTop: 12,
    marginBottom: 5,
  },

  description: {
    color: Colors.feedbackText,
    fontSize: 14,
    lineHeight: 22,
    marginTop: 4,
  },
});
