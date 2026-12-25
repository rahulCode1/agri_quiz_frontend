import { useRef, useState } from "react";
import { useDispatch } from "react-redux";
import * as Haptics from "expo-haptics";

import api from "../utils/axios";
import { updateQuestionProgress } from "../features/question/questionSlice";

const useQuizAnswer = (question) => {
  const dispatch = useDispatch();

  const [selectedOption, setSelectedOption] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const submittingRef = useRef(false);

  const attempts = question.attempts ?? [];

  const isSolved = question.isSolved ?? false;

  const getOptionStatus = (optionId) => {
    const attempt = attempts.find((a) => a.selectedOption === optionId);

    if (attempt) {
      return attempt.isCorrect ? "correct" : "wrong";
    }

    if (selectedOption === optionId && isSubmitting) {
      return "selected";
    }

    return "default";
  };

  const submitAnswer = async (optionId) => {
    if (
      submittingRef.current ||
      isSolved ||
      attempts.some((a) => a.selectedOption === optionId)
    ) {
      return;
    }

    submittingRef.current = true;

    setSelectedOption(optionId);
    setIsSubmitting(true);
    setError(null);

    try {
      const { data } = await api.post("/question/attempt", {
        questionId: question._id,
        selectedOption: optionId,
      });

      dispatch(
        updateQuestionProgress({
          questionId: question._id,
          progress: data.progress,
          stats: data.stats,
        }),
      );

      // Haptic feedback should not affect API success
      Haptics.notificationAsync(
        data.isCorrect
          ? Haptics.NotificationFeedbackType.Success
          : Haptics.NotificationFeedbackType.Error,
      ).catch(() => {});
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to submit answer. Please try again.",
      );
    } finally {
      submittingRef.current = false;

      setIsSubmitting(false);
      setSelectedOption(null);
    }
  };

  return {
    attempts,
    isSolved,
    isSubmitting,
    selectedOption,
    error,
    getOptionStatus,
    submitAnswer,
  };
};

export default useQuizAnswer;
