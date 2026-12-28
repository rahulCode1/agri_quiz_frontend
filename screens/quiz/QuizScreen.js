import React, { useEffect, useCallback, useState, useRef } from "react";

import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";

import Colors from "../../components/constants/Color";
import QuizList from "../../components/quiz/QuizList";

import { getQuestionsAsync } from "../../features/question/questionSlice";

const QuestionScreen = () => {
  const dispatch = useDispatch();

  const { question, stats, pagination, questionLoading, error } = useSelector(
    (state) => state.question,
  );

  const [isRefreshing, setIsRefreshing] = useState(false);

  const failedCursorRef = useRef(null);

  const isLoading = questionLoading === "loading";

  const { nextCursor, hasMore } = pagination;

  // Initial question fetch
  useEffect(() => {
    if (questionLoading === "idle") {
      dispatch(getQuestionsAsync());
    }
  }, [dispatch, questionLoading]);

  // Fetch next page
  const loadMoreQuestions = useCallback(() => {
    if (!hasMore || !nextCursor || isLoading || isRefreshing) {
      return;
    }

    failedCursorRef.current = nextCursor;

    dispatch(
      getQuestionsAsync({
        cursorId: nextCursor,
      }),
    );


  }, [dispatch, hasMore, nextCursor, isLoading, isRefreshing]);

  // Pull to refresh
  const refreshQuestions = useCallback(async () => {
    if (isLoading || isRefreshing) return;

    failedCursorRef.current = null;

    setIsRefreshing(true);

    try {
      await dispatch(getQuestionsAsync()).unwrap();
    } catch (err) {
      console.log("Refresh failed:", err.message);
    } finally {
      setIsRefreshing(false);
    }
  }, [dispatch, isLoading, isRefreshing]);

  // Retry failed request
  const retryQuestions = useCallback(() => {
    if (isLoading || isRefreshing) return;

    dispatch(
      getQuestionsAsync({
        cursorId: failedCursorRef.current,
      }),
    );
  }, [dispatch, isLoading, isRefreshing]);

  return (
    <SafeAreaView style={styles.container} edges={["left", "right", "bottom"]}>
      <QuizList
        questions={question}
        stats={stats}
        hasMore={hasMore}
        isLoading={isLoading}
        isRefreshing={isRefreshing}
        error={error}
        onLoadMore={loadMoreQuestions}
        onRefresh={refreshQuestions}
        onRetry={retryQuestions}
      />
    </SafeAreaView>
  );
};

export default QuestionScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.screenBackground,
  },
});
