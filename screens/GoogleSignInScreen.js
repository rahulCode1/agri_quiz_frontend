import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Alert,
  ActivityIndicator,
  StatusBar,
  ScrollView,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { GoogleSigninButton } from "@react-native-google-signin/google-signin";
import { useDispatch, useSelector } from "react-redux";

import { handleGoogleSignInAsync } from "../features/user/userSlice";
import Colors from "../components/constants/Color";

const GoogleSignInScreen = ({ navigation }) => {
  const dispatch = useDispatch();

  const { isLoading } = useSelector((state) => state.user);

  const loading = isLoading === "loading";

  const handleGoogleSignIn = async () => {
    try {
      await dispatch(handleGoogleSignInAsync()).unwrap();
    } catch (error) {
      if (error.code === "CANCELLED" || error.code === "IN_PROGRESS") {
        return;
      }

      Alert.alert("Sign-in failed", error.message || "Please try again.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* Brand and introduction */}

        <View style={styles.heroSection}>
          <View style={styles.logo}>
            <Ionicons
              name="leaf-outline"
              size={38}
              color={Colors.textInverse}
            />
          </View>

          <Text style={styles.appName}>AgriQuiz</Text>

          <Text style={styles.description}>
            Agriculture question practice for academic, competitive, entrance
            and recruitment exams.
          </Text>
        </View>
        {/* Sign-in section */}
        <View style={styles.authSection}>
          {loading ? (
            <ActivityIndicator size="large" color={Colors.primary} />
          ) : (
            <GoogleSigninButton
              style={styles.googleButton}
              size={GoogleSigninButton.Size.Wide}
              color={GoogleSigninButton.Color.Light}
              onPress={handleGoogleSignIn}
              disabled={loading}
            />
          )}

          <View style={styles.securityRow}>
            <Ionicons
              name="shield-checkmark-outline"
              size={15}
              color={Colors.iconSecondary}
            />

            <Text style={styles.securityText}>Secure sign-in with Google</Text>
          </View>
        </View>

        <Text style={styles.legalText}>
          By continuing, you agree to our{" "}
          <Text
            style={styles.legalLink}
            onPress={() =>
              navigation.navigate("Legal", {
                section: "terms",
              })
            }
          >
            Terms & Conditions
          </Text>{" "}
          and acknowledge our{" "}
          <Text
            style={styles.legalLink}
            onPress={() =>
              navigation.navigate("Legal", {
                section: "privacy",
              })
            }
          >
            Privacy Policy
          </Text>
          .
        </Text>

        {/* Footer */}
        <Text style={styles.footer}>
          A little progress every day goes a long way.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

export default GoogleSignInScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  content: {
    flexGrow: 1,
    paddingHorizontal: 28,
    paddingTop: 24,
    paddingBottom: 24,
  },

  heroSection: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 40,
  },

  logo: {
    width: 80,
    height: 80,
    borderRadius: 24,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 18,
  },

  appName: {
    fontSize: 32,
    fontWeight: "700",
    letterSpacing: -1.2,
    color: Colors.textPrimary,
  },

  tagline: {
    fontSize: 10,
    fontWeight: "600",
    letterSpacing: 2,
    color: Colors.iconSecondary,
    marginTop: 10,
  },

  heading: {
    fontSize: 32,
    fontWeight: "700",
    lineHeight: 40,
    letterSpacing: -1.3,
    color: Colors.textPrimary,
    textAlign: "center",
    marginTop: 42,
  },

  description: {
    fontSize: 15,
    lineHeight: 25,
    color: Colors.iconSecondary,
    textAlign: "center",
    marginTop: 16,
    maxWidth: 310,
  },

  authSection: {
    alignItems: "center",
    marginTop: 24,
    marginBottom: 32,
    minHeight: 100,
    justifyContent: "center",
  },

  googleButton: {
    width: "100%",
    maxWidth: 340,
    height: 58,
  },

  securityRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    marginTop: 14,
  },
  legalText: {
    fontSize: 12,
    lineHeight: 20,
    textAlign: "center",
    color: Colors.iconSecondary,
    marginTop: 18,
    paddingHorizontal: 8,
  },

  legalLink: {
    fontWeight: "600",
    color: Colors.textPrimary,
    textDecorationLine: "underline",
  },
  securityText: {
    fontSize: 12,
    color: Colors.iconSecondary,
    fontWeight: "500",
  },

  footer: {
    fontSize: 11,
    lineHeight: 18,
    color: Colors.iconSecondary,
    textAlign: "center",
    marginTop: 12,
  },
});
