import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../utils/axios";
import { handleSignOutAsync } from "../user/userSlice";

export const getQuestionsAsync = createAsyncThunk(
  "question/get",

  async ({ cursorId = null } = {}, { rejectWithValue, signal }) => {
    try {
      const res = await api.get("/question", {
        params: {
          limit: 15,
          ...(cursorId && { cursor: cursorId }),
        },
        signal,
      });

      return res.data;
    } catch (err) {
      return rejectWithValue({
        message: err.response?.data?.message || "Failed to fetch questions",
      });
    }
  },

  {
    condition: (_, { getState }) => {
      const { questionLoading } = getState().question;

      return questionLoading !== "loading";
    },
  },
);

const initialState = {
  question: [],

  stats: {
    totalQuestions: 0,
    totalSolved: 0,
    totalAttempted: 0,
  },

  pagination: {
    nextCursor: null,
    hasMore: false,
    limit: 15,
  },

  questionLoading: "idle",
  currentRequestId: null,
  error: null,
};

const questionSlice = createSlice({
  name: "question",

  initialState,

  reducers: {
    resetQuestions: () => initialState,

    updateQuestionProgress: (state, action) => {
      const { questionId, progress, stats } = action.payload;

      const question = state.question.find((q) => q._id === questionId);

      if (question) {
        question.isAnswered = progress.isAnswered;
        question.isSolved = progress.isSolved;
        question.totalAttempts = progress.totalAttempts;
        question.attempts = progress.attempts;
        question.explanation = progress.explanation ?? "";
      }

      if (stats) {
        state.stats = {
          ...state.stats,
          ...stats,
        };
      }
    },
  },

  extraReducers: (builder) => {
    builder

      // Fetch questions pending
      .addCase(getQuestionsAsync.pending, (state, action) => {
        state.questionLoading = "loading";
        state.currentRequestId = action.meta.requestId;
        state.error = null;
      })

      // Fetch questions successful
      .addCase(getQuestionsAsync.fulfilled, (state, action) => {
        if (state.currentRequestId !== action.meta.requestId) {
          return;
        }

        state.questionLoading = "success";
        state.currentRequestId = null;

        const { questions, stats, pagination } = action.payload;

        const cursorId = action.meta.arg?.cursorId;

        if (cursorId) {
          // Append next page
          state.question.push(...questions);
        } else {
          // Initial fetch or refresh
          state.question = questions;
        }

        state.stats = stats;
        state.pagination = pagination;
      })

      // Fetch questions failed
      .addCase(getQuestionsAsync.rejected, (state, action) => {
        if (state.currentRequestId !== action.meta.requestId) {
          return;
        }

        state.questionLoading = "reject";
        state.currentRequestId = null;

        state.error =
          action.payload?.message ||
          action.error?.message ||
          "Failed to fetch questions";
      })

      // Reset question state after successful logout
      .addCase(handleSignOutAsync.fulfilled, () => {
        return initialState;
      });
  },
});

export const { resetQuestions,  updateQuestionProgress } = questionSlice.actions;

export default questionSlice.reducer;
