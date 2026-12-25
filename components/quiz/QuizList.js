import React, { useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  Pressable,
  StyleSheet,
  useWindowDimensions,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import Colors from "../constants/Color";
import QuizCard from "./QuizCard";
import QuizStats from "./QuizStats";

const ItemSeparator = () => <View style={styles.separator} />;

const QuizList = ({
  questions = [],
  stats,
  hasMore = false,
  isLoading = false,
  isRefreshing = false,
  error,
  onLoadMore,
  onRefresh,
  onRetry,
  showStats = true,
}) => {
  const { width } = useWindowDimensions();

  const horizontalPadding = width >= 768 ? 24 : 12;

  const renderItem = useCallback(
    ({ item, index }) => <QuizCard question={item} index={index} />,
    [],
  );

  const keyExtractor = useCallback((item) => item._id, []);

  const handleEndReached = () => {
    if (
      isLoading ||
      isRefreshing ||
      !hasMore ||
      error ||
      questions.length === 0
    ) {
      return;
    }

    onLoadMore?.();
  };

  const renderHeader = () => (
    <View style={styles.header}>
      <Text style={styles.title}>Practice Questions</Text>

      <Text style={styles.subtitle}>Agriculture question bank</Text>

      {showStats && (
        <View style={styles.statsContainer}>
          <QuizStats stats={stats} />
        </View>
      )}
    </View>
  );

  const renderEmpty = () => {
    if (isLoading || isRefreshing) {
      return (
        <View style={styles.emptyContainer}>
          <ActivityIndicator size="large" color={Colors.primary} />

          <Text style={styles.emptyText}>Loading questions...</Text>
        </View>
      );
    }

    return (
      <View style={styles.emptyContainer}>
        <Ionicons
          name={error ? "alert-circle-outline" : "document-text-outline"}
          size={44}
          color={Colors.iconSecondary}
        />

        <Text style={styles.emptyTitle}>
          {error ? "Unable to load questions" : "No questions available"}
        </Text>

        <Text style={styles.emptyText}>
          {error || "Questions will appear here when available."}
        </Text>

        <Pressable style={styles.retryButton} onPress={onRetry}>
          <Text style={styles.retryText}>
            {error ? "Try again" : "Refresh"}
          </Text>
        </Pressable>
      </View>
    );
  };

  const renderFooter = () => {
    if (questions.length === 0) {
      return null;
    }

    if (isLoading && !isRefreshing) {
      return (
        <View style={styles.footer}>
          <ActivityIndicator size="small" color={Colors.primary} />

          <Text style={styles.footerText}>Loading more questions...</Text>
        </View>
      );
    }

    if (error) {
      return (
        <View style={styles.footer}>
          <Text style={styles.footerText}>{error}</Text>

          <Pressable style={styles.retryButton} onPress={onRetry}>
            <Text style={styles.retryText}>Try again</Text>
          </Pressable>
        </View>
      );
    }

    if (!hasMore) {
      return (
        <View style={styles.footer}>
          <Ionicons
            name="checkmark-done-outline"
            size={24}
            color={Colors.iconSecondary}
          />

          <Text style={styles.footerText}>You've reached the end.</Text>
        </View>
      );
    }

    return null;
  };

  return (
    <FlatList
      style={styles.list}
      contentContainerStyle={[
        styles.contentContainer,
        {
          paddingHorizontal: horizontalPadding,
        },
      ]}
      data={questions}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      ItemSeparatorComponent={ItemSeparator}
      ListHeaderComponent={renderHeader}
      ListEmptyComponent={renderEmpty}
      ListFooterComponent={renderFooter}
      onEndReached={handleEndReached}
      onEndReachedThreshold={0.5}
      refreshing={isRefreshing}
      onRefresh={onRefresh}
      initialNumToRender={4}
      maxToRenderPerBatch={4}
      windowSize={7}
      showsVerticalScrollIndicator={false}
    />
  );
};

export default QuizList;

const styles = StyleSheet.create({
  list: {
    flex: 1,
    backgroundColor: Colors.screenBackground,
  },

  contentContainer: {
    width: "100%",
    maxWidth: 800,
    alignSelf: "center",
    paddingTop: 16,
    paddingBottom: 30,
    flexGrow: 1,
  },

  separator: {
    height: 14,
  },

  header: {
    marginBottom: 18,
  },

  title: {
    fontSize: 25,
    fontWeight: "700",
    color: Colors.textPrimary,
  },

  subtitle: {
    color: Colors.textSecondary,
    fontSize: 13,
    marginTop: 5,
  },

  statsContainer: {
    marginTop: 18,
  },

  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
    paddingHorizontal: 20,
    gap: 12,
  },

  emptyTitle: {
    color: Colors.textPrimary,
    fontSize: 17,
    fontWeight: "600",
    textAlign: "center",
  },

  emptyText: {
    color: Colors.textSecondary,
    fontSize: 14,
    textAlign: "center",
    lineHeight: 21,
  },

  footer: {
    paddingVertical: 25,
    alignItems: "center",
    gap: 10,
  },

  footerText: {
    color: Colors.textSecondary,
    fontSize: 13,
    textAlign: "center",
  },

  retryButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 9,
    marginTop: 5,
  },

  retryText: {
    color: Colors.primaryText,
    fontSize: 14,
    fontWeight: "600",
  },
});
