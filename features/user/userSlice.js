import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SecureStore from "expo-secure-store";

import {
  GoogleSignin,
  statusCodes,
  isSuccessResponse,
  isCancelledResponse,
  isErrorWithCode,
} from "@react-native-google-signin/google-signin";
import api from "../../utils/axios";

import axios from "axios";

const BACKEND_URL = process.env.EXPO_PUBLIC_BACKEND_URL;

// Reusable function for backend authentication
const authenticateUser = async (signInResult) => {
  const googleUser = signInResult.data?.user;
  const idToken = signInResult.data?.idToken;

  if (!googleUser || !idToken) {
    throw new Error("Could not get user info or ID Token");
  }

  const res = await axios.post(`${BACKEND_URL}/auth/google`, { idToken });

  const token = res.data?.token;

  if (!token) {
    throw new Error("Authentication token not received");
  }

  const loggedInUser = res.data?.user || {
    id: googleUser.id,
    name: googleUser.name || googleUser.givenName || googleUser.email,
    email: googleUser.email,
    avatar: googleUser.photo || "",
  };

  await AsyncStorage.setItem("user_data", JSON.stringify(loggedInUser));

  await SecureStore.setItemAsync("auth_token", token);

  return loggedInUser;
};

// Reusable error handling function
const getErrorMessage = (error, fallback) => {
  return error.response?.data?.message || error.message || fallback;
};

// Load user when app starts
export const loadUser = createAsyncThunk(
  "user/loadUser",
  async (_, { rejectWithValue }) => {
    try {
      if (!GoogleSignin.hasPreviousSignIn()) {
        return null;
      }

      const result = await GoogleSignin.signInSilently();

      if (!isSuccessResponse(result)) {
        return null;
      }

      return await authenticateUser(result);
    } catch (error) {
      return rejectWithValue({
        message: getErrorMessage(error, "Failed to check login"),
      });
    }
  },
);

// Google Sign-In
export const handleGoogleSignInAsync = createAsyncThunk(
  "user/signIn",
  async (_, { rejectWithValue }) => {
    try {
      await GoogleSignin.hasPlayServices();

      const result = await GoogleSignin.signIn();

      if (isCancelledResponse(result)) {
        return rejectWithValue({
          code: "CANCELLED",
          message: "User cancelled login",
        });
      }

      if (!isSuccessResponse(result)) {
        throw new Error("Google Sign-In did not succeed");
      }

      return await authenticateUser(result);
    } catch (error) {
      console.log("Google Sign-In Error:", {
        code: error.code,
        message: error.message,
        details: error,
      });

      if (isErrorWithCode(error)) {
        switch (error.code) {
          case statusCodes.SIGN_IN_CANCELLED:
            return rejectWithValue({
              code: "CANCELLED",
              message: "User cancelled login",
            });

          case statusCodes.IN_PROGRESS:
            return rejectWithValue({
              code: "IN_PROGRESS",
              message: "Sign in already in progress",
            });

          case statusCodes.PLAY_SERVICES_NOT_AVAILABLE:
            return rejectWithValue({
              message: "Google Play Services not available",
            });
        }
      }

      return rejectWithValue({
        message: getErrorMessage(error, "Failed to login"),
      });
    }
  },
);

// Sign out
export const handleSignOutAsync = createAsyncThunk(
  "user/signOut",
  async (_, { rejectWithValue }) => {
    try {
      await GoogleSignin.signOut();
      await AsyncStorage.removeItem("user_data");
      await SecureStore.deleteItemAsync("auth_token");

      return null;
    } catch (error) {
      return rejectWithValue({
        message: getErrorMessage(error, "Failed to logout"),
      });
    }
  },
);

// Delete user
export const deleteUserAsync = createAsyncThunk(
  "user/deleteUser",

  async (_, { rejectWithValue }) => {
    let data;

    try {
      const response = await api.delete("/user/me");

      data = response.data;

      if (!data.success) {
        return rejectWithValue({
          message: data.message || "Unable to delete account",
        });
      }
    } catch (error) {
      return rejectWithValue({
        message:
          error.response?.data?.message ||
          "Unable to delete account. Please try again.",
      });
    }

    // Backend account deletion is successful.
    // Clear local authentication data.

    const cleanupResults = await Promise.allSettled([
      GoogleSignin.signOut(),

      SecureStore.deleteItemAsync("auth_token"),

      AsyncStorage.removeItem("user_data"),
    ]);

    cleanupResults.forEach((result) => {
      if (result.status === "rejected") {
        console.warn("Account cleanup failed:", result.reason);
      }
    });

    return {
      success: true,
      message: data.message,
    };
  },

  {
    condition: (_, { getState }) => {
      return getState().user.deleteAccountLoading !== "loading";
    },
  },
);

const initialState = {
  user: null,
  error: null,
  isLoading: "idle",
  logOutLoading: "idle",
  initialized: false,
  deleteAccountLoading: "idle",
  deleteAccountError: null,
};

const userSlice = createSlice({
  name: "user",

  initialState,

  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(loadUser.pending, (state) => {
        state.isLoading = "loading";
        state.error = null;
      })

      .addCase(loadUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isLoading = "success";
        state.initialized = true;
      })

      .addCase(loadUser.rejected, (state, action) => {
        state.isLoading = "reject";
        state.initialized = true;
        state.error = action.payload?.message || action.error.message;
      })

      // Google Sign-In
      .addCase(handleGoogleSignInAsync.pending, (state) => {
        state.isLoading = "loading";
        state.error = null;
      })

      .addCase(handleGoogleSignInAsync.fulfilled, (state, action) => {
        state.isLoading = "success";
        state.user = action.payload;
      })

      .addCase(handleGoogleSignInAsync.rejected, (state, action) => {
        if (
          action.payload?.code === "CANCELLED" ||
          action.payload?.code === "IN_PROGRESS"
        ) {
          state.isLoading = "idle";
          return;
        }

        state.isLoading = "reject";
        state.error =
          action.payload?.message ||
          action.error.message ||
          "Something went wrong";
      })

      // Sign out
      .addCase(handleSignOutAsync.pending, (state) => {
        state.logOutLoading = "loading";
        state.error = null;
      })

      .addCase(handleSignOutAsync.fulfilled, (state) => {
        state.user = null;
        state.logOutLoading = "success";
        state.isLoading = "idle";
      })

      .addCase(handleSignOutAsync.rejected, (state, action) => {
        state.logOutLoading = "reject";
        state.error = action.payload?.message || action.error.message;
      })

      // Delete User

      .addCase(deleteUserAsync.pending, (state) => {
        state.deleteAccountLoading = "loading";
        state.deleteAccountError = null;
      })

      .addCase(deleteUserAsync.fulfilled, () => {
        return {
          ...initialState,
          initialized: true,
          deleteAccountLoading: "success",
        };
      })

      .addCase(deleteUserAsync.rejected, (state, action) => {
        state.deleteAccountLoading = "reject";

        state.deleteAccountError =
          action.payload?.message ||
          action.error?.message ||
          "Unable to delete account";
      });
  },
});

export const { clearError } = userSlice.actions;

export default userSlice.reducer;
