import React, { memo } from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import Colors from "../constants/Color";

const StatItem = ({ label, value }) => (
  <View style={styles.statItem}>
    <Text style={styles.statValue}>{value}</Text>

    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const QuizStats = ({ stats = {} }) => {
  const { totalQuestions = 0, totalAttempted = 0, totalSolved = 0 } = stats;

  const percentage =
    totalQuestions > 0
      ? Math.min(100, Math.round((totalSolved / totalQuestions) * 100))
      : 0;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Your progress</Text>

        <Ionicons
          name="stats-chart-outline"
          size={20}
          color={Colors.iconSecondary}
        />
      </View>

      <View style={styles.statsRow}>
        <StatItem label="Questions" value={totalQuestions} />

        <View style={styles.divider} />

        <StatItem label="Attempted" value={totalAttempted} />

        <View style={styles.divider} />

        <StatItem label="Solved" value={totalSolved} />
      </View>

      <View style={styles.progressHeader}>
        <Text style={styles.progressLabel}>Completion</Text>

        <Text style={styles.progressValue}>{percentage}%</Text>
      </View>

      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${percentage}%` }]} />
      </View>
    </View>
  );
};

export default memo(QuizStats);

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 16,
    padding: 16,
    gap: 18,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  title: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.textPrimary,
  },

  statsRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  statItem: {
    flex: 1,
    alignItems: "center",
    gap: 5,
  },

  statValue: {
    fontSize: 23,
    fontWeight: "700",
    color: Colors.textPrimary,
    fontVariant: ["tabular-nums"],
  },

  statLabel: {
    fontSize: 11,
    color: Colors.textSecondary,
    textAlign: "center",
  },

  divider: {
    width: 1,
    height: 35,
    backgroundColor: Colors.divider,
  },

  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  progressLabel: {
    color: Colors.textSecondary,
    fontSize: 12,
  },

  progressValue: {
    color: Colors.textPrimary,
    fontWeight: "600",
    fontSize: 12,
  },

  progressTrack: {
    height: 7,
    borderRadius: 10,
    backgroundColor: Colors.progressTrack,
    overflow: "hidden",
    marginTop: -10,
  },

  progressFill: {
    height: "100%",
    borderRadius: 10,
    backgroundColor: Colors.progressFill,
  },
});
