import React, { useState } from "react";

import {
  View,
  Text,
  TextInput,
  Modal,
  Pressable,
  StyleSheet,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useDispatch, useSelector } from "react-redux";

import Colors from "../constants/Color";
import { deleteUserAsync } from "../../features/user/userSlice";
import { resetQuestions } from "../../features/question/questionSlice";

const DeleteAccount = () => {
  const dispatch = useDispatch();

  const [visible, setVisible] = useState(false);
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState(null);

  const { deleteAccountLoading, logOutLoading } = useSelector(
    (state) => state.user,
  );

  const isDeleting = deleteAccountLoading === "loading";
  const isLoggingOut = logOutLoading === "loading";

  const canDelete =
    confirmation.trim() === "DELETE" && !isDeleting && !isLoggingOut;

  const openModal = () => {
    setConfirmation("");
    setError(null);
    setVisible(true);
  };

  const closeModal = () => {
    if (isDeleting) return;

    setVisible(false);
    setConfirmation("");
    setError(null);
  };

  const handleDeleteAccount = async () => {
    if (!canDelete) return;

    setError(null);

    try {
      await dispatch(deleteUserAsync()).unwrap();
      dispatch(resetQuestions());

      // No manual navigation is required.
      // Auth navigator automatically displays Sign-In.
    } catch (err) {
      console.log(err);
      setError(err?.message || "Unable to delete account. Try again.");
    }
  };

  return (
    <>
      {/* Delete Account Card */}

      <View style={styles.container}>
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Ionicons name="trash-outline" size={23} color={Colors.wrongIcon} />
          </View>

          <View style={styles.headerContent}>
            <Text style={styles.title}>Delete account</Text>

            <Text style={styles.subtitle}>Permanent account deletion</Text>
          </View>
        </View>

        <Text style={styles.description}>
          Permanently delete your account, quiz progress, attempt history and
          statistics. This action cannot be undone.
        </Text>

        <Pressable
          onPress={openModal}
          disabled={isDeleting || isLoggingOut}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.deleteButton,
            pressed && styles.pressed,
            (isDeleting || isLoggingOut) && styles.disabled,
          ]}
        >
          <Ionicons name="trash-outline" size={18} color={Colors.wrongText} />

          <Text style={styles.deleteButtonText}>Delete my account</Text>
        </Pressable>
      </View>

      {/* Confirmation Modal */}

      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={closeModal}
        statusBarTranslucent
      >
        <KeyboardAvoidingView
          style={styles.overlay}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <ScrollView
            contentContainerStyle={styles.modalScroll}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.modalContainer}>
              <View style={styles.warningIcon}>
                <Ionicons
                  name="warning-outline"
                  size={29}
                  color={Colors.wrongIcon}
                />
              </View>

              <Text style={styles.modalTitle}>Delete your account?</Text>

              <Text style={styles.modalDescription}>
                Your AgriQuiz account and all associated quiz progress will be
                permanently deleted.
              </Text>

              <View style={styles.warningBox}>
                <Ionicons
                  name="information-circle-outline"
                  size={20}
                  color={Colors.wrongIcon}
                />

                <Text style={styles.warningText}>
                  This action is irreversible. Your saved progress cannot be
                  recovered.
                </Text>
              </View>

              <Text style={styles.inputLabel}>Type DELETE to confirm</Text>

              <TextInput
                value={confirmation}
                onChangeText={setConfirmation}
                placeholder="DELETE"
                placeholderTextColor={Colors.textMuted}
                autoCapitalize="characters"
                autoCorrect={false}
                editable={!isDeleting}
                accessibilityLabel="Type DELETE to confirm"
                style={styles.input}
              />

              {!!error && (
                <Text style={styles.errorText} accessibilityLiveRegion="polite">
                  {error}
                </Text>
              )}

              <View style={styles.actions}>
                <Pressable
                  onPress={closeModal}
                  disabled={isDeleting}
                  accessibilityRole="button"
                  style={[styles.cancelButton, isDeleting && styles.disabled]}
                >
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </Pressable>

                <Pressable
                  onPress={handleDeleteAccount}
                  disabled={!canDelete}
                  accessibilityRole="button"
                  accessibilityState={{
                    disabled: !canDelete,
                    busy: isDeleting,
                  }}
                  style={[
                    styles.confirmButton,
                    !canDelete && !isDeleting && styles.disabled,
                  ]}
                >
                  {isDeleting ? (
                    <ActivityIndicator
                      size="small"
                      color={Colors.textInverse}
                    />
                  ) : (
                    <Text style={styles.confirmButtonText}>
                      Delete permanently
                    </Text>
                  )}
                </Pressable>
              </View>

              {isDeleting && (
                <Text style={styles.loadingText}>
                  Deleting your account. Please wait...
                </Text>
              )}
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </Modal>
    </>
  );
};

export default DeleteAccount;

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 16,
    padding: 16,
    gap: 16,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: Colors.wrongBackground,
    alignItems: "center",
    justifyContent: "center",
  },

  headerContent: {
    flex: 1,
    gap: 4,
  },

  title: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.textPrimary,
  },

  subtitle: {
    fontSize: 12,
    color: Colors.textSecondary,
  },

  description: {
    fontSize: 14,
    lineHeight: 22,
    color: Colors.feedbackText,
  },

  deleteButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.wrongBackground,
    borderColor: Colors.wrongBorder,
    borderWidth: 1,
    borderRadius: 10,
    minHeight: 48,
    padding: 12,
    gap: 8,
  },

  deleteButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.wrongText,
  },

  pressed: {
    opacity: 0.7,
  },

  disabled: {
    opacity: 0.45,
  },

  overlay: {
    flex: 1,
    backgroundColor: Colors.overlay,
  },

  modalScroll: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    paddingVertical: 40,
  },

  modalContainer: {
    width: "100%",
    maxWidth: 440,
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 22,
    padding: 22,
    gap: 16,
  },

  warningIcon: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: Colors.wrongBackground,
    alignItems: "center",
    justifyContent: "center",
  },

  modalTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: Colors.textPrimary,
  },

  modalDescription: {
    fontSize: 14,
    lineHeight: 22,
    color: Colors.textSecondary,
  },

  warningBox: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: Colors.wrongBackground,
    borderRadius: 10,
    padding: 12,
    gap: 9,
  },

  warningText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 20,
    color: Colors.wrongText,
  },

  inputLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.textPrimary,
  },

  input: {
    borderWidth: 1,
    borderColor: Colors.borderStrong,
    borderRadius: 10,
    minHeight: 50,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: Colors.textPrimary,
    backgroundColor: Colors.surfaceSecondary,
  },

  actions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 4,
  },

  cancelButton: {
    flex: 1,
    minWidth: 100,
    minHeight: 48,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.borderStrong,
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
  },

  cancelButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.textPrimary,
  },

  confirmButton: {
    flex: 1.5,
    minWidth: 140,
    minHeight: 48,
    backgroundColor: Colors.wrongIcon,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
  },

  confirmButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.textInverse,
    textAlign: "center",
  },

  errorText: {
    fontSize: 13,
    lineHeight: 20,
    color: Colors.wrongText,
  },

  loadingText: {
    fontSize: 12,
    color: Colors.textSecondary,
    textAlign: "center",
  },
});
