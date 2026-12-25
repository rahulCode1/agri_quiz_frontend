import React, { memo } from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import Colors from "../constants/Color";


const optionStyles = {
  default: {
    background: Colors.optionBackground,
    border: Colors.optionBorder,
    text: Colors.optionText,
    icon: Colors.optionIcon,
    iconName: "ellipse-outline",
  },

  selected: {
    background: Colors.optionSelectedBackground,
    border: Colors.optionSelectedBorder,
    text: Colors.optionText,
    icon: Colors.iconPrimary,
    iconName: "ellipse-outline",
  },

  correct: {
    background: Colors.correctBackground,
    border: Colors.correctBorder,
    text: Colors.correctText,
    icon: Colors.correctIcon,
    iconName: "checkmark-circle",
  },

  wrong: {
    background: Colors.wrongBackground,
    border: Colors.wrongBorder,
    text: Colors.wrongText,
    icon: Colors.wrongIcon,
    iconName: "close-circle",
  },
};

const QuizOption = ({
  option,
  index,
  status = "default",
  disabled = false,
  onPress,
}) => {
  const theme = optionStyles[status];

  const optionLabel = String.fromCharCode(65 + index);

  return (
    <Pressable
      disabled={disabled}
      onPress={() => onPress(option._id)}
      accessibilityRole="button"
      accessibilityLabel={`${optionLabel}. ${option.text}`}
      accessibilityState={{
        disabled,
        selected: status !== "default",
      }}
      accessibilityHint={
        status === "correct"
          ? "Correct answer"
          : status === "wrong"
            ? "Incorrect answer"
            : undefined
      }
      style={({ pressed }) => [
        styles.container,
        {
          backgroundColor: theme.background,
          borderColor: theme.border,
        },
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.optionLabel}>
        <Text style={[styles.labelText, { color: theme.text }]}>
          {optionLabel}
        </Text>
      </View>

      <Text style={[styles.optionText, { color: theme.text }]}>
        {option.text}
      </Text>

      {status === "selected" ? (
        <ActivityIndicator
          size="small"
          color={theme.icon}
        />
      ) : (
        <Ionicons
          name={theme.iconName}
          size={22}
          color={theme.icon}
        />
      )}
    </Pressable>
  );
};

export default memo(QuizOption);

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    minHeight: 58,
    gap: 12,
  },

  optionLabel: {
    width: 30,
    minHeight: 30,
    borderRadius: 8,
    backgroundColor: Colors.background,
    alignItems: "center",
    justifyContent: "center",
  },

  labelText: {
    fontSize: 13,
    fontWeight: "600",
  },

  optionText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
    fontWeight: "500",
  },

  pressed: {
    opacity: 0.7,
  },
});