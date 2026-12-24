import React, { useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
  LayoutAnimation,
  Platform,
  UIManager,
  ActivityIndicator,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useDispatch } from "react-redux";
import { handleSignOutAsync } from "../features/user/userSlice";
import { useSelector } from "react-redux";

import Colors from "../components/constants/Color";

const DEVELOPER = {
  name: "Rahul",
  email: "rahul7497678@gmail.com",
  phone: "+916377408633",
  address: "Sikar, Rajasthan, 332602, India",
};

const LAST_UPDATED = "24 December 2026";

if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const POLICIES = [
  {
    id: "privacy",
    title: "Privacy Policy",
    subtitle: "How we handle your personal information",
    icon: "shield-checkmark-outline",

    sections: [
      {
        title: "1. Introduction",
        text: `AgriQuiz is an educational application developed by Rahul. This Privacy Policy explains how we collect, use, store and manage your personal information when you use our application.`,
      },
      {
        title: "2. Information We Collect",
        text: `When you sign in using your Google account, we collect information necessary to create and manage your AgriQuiz account.

This may include:

• Your name
• Your email address
• Google account identifier
• Profile picture, when available
• Authentication information

You may voluntarily provide additional profile information, such as your phone number. Providing your phone number is optional and is not required to sign in.`,
      },
      {
        title: "3. How We Use Your Information",
        text: `Your personal information is used for the following purposes:

• Creating and managing your account.
• Authenticating your identity.
• Providing access to application features.
• Maintaining your user profile.
• Responding to support requests.
• Maintaining application security and functionality.

Your optional phone number is used for profile management and related support when necessary.`,
      },
      {
        title: "4. Google Sign-In",
        text: `AgriQuiz uses Google Sign-In and Google Play Services to authenticate users.

Google may process information according to its own Privacy Policy.

AgriQuiz does not receive or store your Google account password.

You can review Google's Privacy Policy using the link provided below.`,
      },
      {
        title: "5. Data Storage and Security",
        text: `Your account information may be stored in our backend database and on your device to support authentication and application functionality.

We aim to use appropriate technical and organizational safeguards to protect your personal information against unauthorized access, disclosure, modification or loss.

No electronic storage or transmission method can guarantee absolute security.`,
      },
      {
        title: "6. Third-Party Services",
        text: `AgriQuiz uses Google authentication services and backend infrastructure to provide its functionality.

Information necessary to operate these services may be processed by the relevant service providers.

AgriQuiz does not sell personal information.

Third-party services may process information under their respective privacy policies.`,
      },
      {
        title: "7. Data Retention",
        text: `We retain personal information while your account remains active and for as long as necessary to provide our services.

When you request account deletion, we will delete your account and associated personal information, except information that must be retained for legitimate legal, security or regulatory purposes.

Any required retention will be limited to the applicable purpose and period.`,
      },
      {
        title: "8. Your Privacy Rights",
        text: `You may request:

• Access to your personal information.
• Correction of inaccurate information.
• Removal of optional profile information.
• Deletion of your account and associated data.
• Information about how your data is processed.

You can exercise these rights by contacting the developer.`,
      },
      {
        title: "9. Account Deletion",
        text: `You can request permanent deletion of your AgriQuiz account through the Delete My Account option available on this page.

You may also contact us using your registered email address.

Signing out or uninstalling AgriQuiz does not automatically delete your account or information stored on our servers.`,
      },
      {
        title: "10. Changes to This Policy",
        text: `We may update this Privacy Policy when our application features, data practices or legal obligations change.

The latest version will be made available within the application and through our published Privacy Policy webpage.`,
      },
      {
        title: "11. Privacy Contact",
        text: `For questions, concerns or requests regarding your personal information, please contact:

Developer: ${DEVELOPER.name}
Email: ${DEVELOPER.email}
Address: ${DEVELOPER.address}`,
      },
    ],
  },

  {
    id: "terms",
    title: "Terms & Conditions",
    subtitle: "Guidelines for using AgriQuiz",
    icon: "document-text-outline",

    sections: [
      {
        title: "1. Acceptance of Terms",
        text: `These Terms & Conditions govern your use of AgriQuiz.

By accessing or using the application, you agree to follow these terms and applicable laws.`,
      },
      {
        title: "2. Purpose of the Application",
        text: `AgriQuiz is designed to help users practice agriculture-related questions, improve subject knowledge and prepare for examinations.

The application is intended for educational and personal learning purposes.`,
      },
      {
        title: "3. User Accounts",
        text: `You are responsible for maintaining the security of your account and providing accurate information.

You must not impersonate another person or attempt to access another user's account without authorization.`,
      },
      {
        title: "4. Acceptable Use",
        text: `Users must not:

• Attempt to compromise application security.
• Access restricted systems without authorization.
• Distribute malicious software.
• Abuse or disrupt application services.
• Use automated methods to extract content without authorization.
• Use the application for unlawful purposes.`,
      },
      {
        title: "5. Intellectual Property",
        text: `The AgriQuiz name, application design, software and original educational materials are protected by applicable intellectual property laws.

Third-party materials remain the property of their respective owners.

Users must respect applicable copyright and licensing requirements.`,
      },
      {
        title: "6. Content Accuracy",
        text: `We aim to provide useful and accurate educational content. However, questions, answers and explanations may occasionally contain errors or become outdated.

Users are encouraged to verify important information using reliable academic and official sources.`,
      },
      {
        title: "7. Service Availability",
        text: `Application features may be updated, modified or temporarily unavailable due to maintenance, technical issues or other operational requirements.`,
      },
      {
        title: "8. Limitation of Liability",
        text: `AgriQuiz is provided for educational purposes. We do not guarantee examination results, employment, admission or academic success.

Nothing in these terms limits rights or protections that cannot lawfully be excluded.`,
      },
      {
        title: "9. Account Termination",
        text: `Access may be restricted when an account is used in violation of these terms or applicable laws.

Users may request deletion of their own accounts at any time.`,
      },
      {
        title: "10. Contact",
        text: `For questions regarding these terms, contact ${DEVELOPER.email}.`,
      },
    ],
  },

  {
    id: "data",
    title: "Your Data & Privacy",
    subtitle: "Understand and manage your information",
    icon: "server-outline",

    sections: [
      {
        title: "Required Information",
        text: `Your name, email address and authentication identifiers are used to create and maintain your AgriQuiz account.`,
      },
      {
        title: "Optional Information",
        text: `Providing your phone number is voluntary.

You may request correction or removal of optional information without deleting your entire account.`,
      },
      {
        title: "Manage Your Information",
        text: `You may contact the developer to request access to, correction of or removal of your personal information.`,
      },
      {
        title: "Delete Your Information",
        text: `To permanently delete your account and associated information, use the Delete My Account option below.

Account deletion is different from signing out.`,
      },
    ],
  },

  {
    id: "disclaimer",
    title: "Educational Disclaimer",
    subtitle: "Important information about our content",
    icon: "information-circle-outline",

    sections: [
      {
        title: "Educational Purpose",
        text: `AgriQuiz is an independent educational platform designed to support agriculture-related learning and question practice.`,
      },
      {
        title: "No Official Affiliation",
        text: `AgriQuiz is not an official government application and is not affiliated with or endorsed by any government examination authority, university or recruitment organization.`,
      },
      {
        title: "Accuracy of Information",
        text: `Questions and explanations are provided for learning purposes.

We encourage users to consult official examination notifications, academic textbooks and authoritative sources for important information.`,
      },
      {
        title: "Report an Error",
        text: `If you find an incorrect question, answer or explanation, please report it to ${DEVELOPER.email} so that it can be reviewed.`,
      },
    ],
  },

  {
    id: "about",
    title: "About AgriQuiz",
    subtitle: "Our purpose and learning experience",
    icon: "leaf-outline",

    sections: [
      {
        title: "Our Mission",
        text: `AgriQuiz aims to make agriculture education and question practice more accessible, convenient and engaging.

Our goal is to help learners strengthen their concepts and build confidence through consistent practice.`,
      },
      {
        title: "Developer",
        text: `AgriQuiz is independently developed by ${DEVELOPER.name} in India.`,
      },
    ],
  },
];

const openLink = async (url) => {
  try {
    await Linking.openURL(url);
  } catch {
    Alert.alert(
      "Unable to open",
      "Please try again or contact us at " + DEVELOPER.email,
    );
  }
};

const sendEmail = (subject, body = "") => {
  const url =
    `mailto:${DEVELOPER.email}` +
    `?subject=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body)}`;

  return openLink(url);
};

// Reusable expandable policy component
const PolicyItem = ({ item, expanded, onPress }) => {
  return (
    <View style={styles.policyItem}>
      <TouchableOpacity
        style={styles.policyHeader}
        onPress={onPress}
        activeOpacity={0.7}
        accessibilityRole="button"
        accessibilityState={{ expanded }}
      >
        <View style={styles.iconBox}>
          <Ionicons name={item.icon} size={22} color={Colors.iconPrimary} />
        </View>

        <View style={styles.policyHeading}>
          <Text style={styles.policyTitle}>{item.title}</Text>

          <Text style={styles.policySubtitle}>{item.subtitle}</Text>
        </View>

        <Ionicons
          name={expanded ? "chevron-up" : "chevron-down"}
          size={18}
          color={Colors.iconSecondary}
        />
      </TouchableOpacity>

      {expanded && (
        <View style={styles.policyContent}>
          {item.sections.map((section, index) => (
            <View key={`${item.id}-${index}`} style={styles.textSection}>
              <Text style={styles.sectionHeading}>{section.title}</Text>

              <Text style={styles.paragraph}>{section.text}</Text>
            </View>
          ))}

          {item.id === "privacy" && (
            <TouchableOpacity
              style={styles.externalLink}
              onPress={() => openLink("https://policies.google.com/privacy")}
              accessibilityRole="link"
            >
              <Text style={styles.linkText}>Google's Privacy Policy</Text>

              <Ionicons
                name="open-outline"
                size={16}
                color={Colors.iconPrimary}
              />
            </TouchableOpacity>
          )}
        </View>
      )}
    </View>
  );
};

// Reusable contact row
const ContactItem = ({ icon, label, value, onPress }) => {
  const content = (
    <>
      <View style={styles.iconBox}>
        <Ionicons name={icon} size={21} color={Colors.iconPrimary} />
      </View>

      <View style={styles.contactInfo}>
        <Text style={styles.contactLabel}>{label}</Text>

        <Text style={styles.contactValue} selectable={!onPress}>
          {value}
        </Text>
      </View>

      {onPress && (
        <Ionicons
          name="chevron-forward"
          size={17}
          color={Colors.iconSecondary}
        />
      )}
    </>
  );

  if (!onPress) {
    return <View style={styles.contactItem}>{content}</View>;
  }

  return (
    <TouchableOpacity
      style={styles.contactItem}
      onPress={onPress}
      activeOpacity={0.7}
      accessibilityRole="button"
    >
      {content}
    </TouchableOpacity>
  );
};

const PolicyScreen = ({ route }) => {
  const [expandedId, setExpandedId] = useState(route?.params?.section || null);

  const toggleSection = (id) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);

    setExpandedId((previous) => (previous === id ? null : id));
  };

  const dispatch = useDispatch();

  const { user, logOutLoading } = useSelector((state) => state.user);

  const isLoggingOut = logOutLoading === "loading";

  const handleLogout = () => {
    Alert.alert("Log out?", "Are you sure you want to log out of AgriQuiz?", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Log out",
        style: "destructive",
        onPress: async () => {
          try {
            await dispatch(handleSignOutAsync()).unwrap();
          } catch (error) {
            Alert.alert("Logout failed", error?.message || "Please try again.");
          }
        },
      },
    ]);
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      "Delete your account?",
      "You can request permanent deletion of your AgriQuiz account and associated personal data. This action cannot be reversed once the deletion is completed.",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Request Deletion",
          style: "destructive",
          onPress: () =>
            sendEmail(
              "AgriQuiz Account Deletion Request",
              `Hello,

I would like to request permanent deletion of my AgriQuiz account and associated personal information.

Registered email address:

Please confirm once my account and associated data have been deleted.

Thank you.`,
            ),
        },
      ],
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={["left", "right", "bottom"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.content}>
          {/* Page header */}
          <View style={styles.header}>
            <Text style={styles.eyebrow}>AGRIQUIZ / INFORMATION</Text>

            <Text style={styles.heading}>Legal & Support</Text>

            <Text style={styles.description}>
              Your privacy, trust and learning experience matter to us.
            </Text>
          </View>

          {/* App information */}
          <View style={styles.brandCard}>
            <View style={styles.brandRow}>
              <View style={styles.logo}>
                <Ionicons
                  name="leaf-outline"
                  size={28}
                  color={Colors.textInverse}
                />
              </View>

              <View style={styles.brandInfo}>
                <Text style={styles.brandName}>AgriQuiz</Text>

                <Text style={styles.brandTagline}>Practice. Learn. Grow.</Text>
              </View>
            </View>

            <View style={styles.divider} />

            <Text style={styles.paragraph}>
              A dedicated platform for agriculture question practice, concept
              building and examination preparation.
            </Text>
          </View>

          {/* Legal policies */}
          <Text style={styles.groupLabel}>LEGAL INFORMATION</Text>

          <View style={styles.card}>
            {POLICIES.map((item, index) => (
              <React.Fragment key={item.id}>
                <PolicyItem
                  item={item}
                  expanded={expandedId === item.id}
                  onPress={() => toggleSection(item.id)}
                />

                {index !== POLICIES.length - 1 && (
                  <View style={styles.itemDivider} />
                )}
              </React.Fragment>
            ))}
          </View>

          {/* Contact information */}
          <Text style={styles.groupLabel}>CONTACT & SUPPORT</Text>

          <View style={styles.card}>
            <ContactItem
              icon="person-outline"
              label="Developer"
              value={DEVELOPER.name}
            />

            <View style={styles.itemDivider} />

            <ContactItem
              icon="mail-outline"
              label="Email support"
              value={DEVELOPER.email}
              onPress={() => sendEmail("AgriQuiz Support")}
            />

            <View style={styles.itemDivider} />

            <ContactItem
              icon="call-outline"
              label="Phone"
              value="+91 63774 08633"
              onPress={() => openLink(`tel:${DEVELOPER.phone}`)}
            />

            <View style={styles.itemDivider} />

            <ContactItem
              icon="location-outline"
              label="Developer address"
              value={DEVELOPER.address}
            />

            <View style={styles.itemDivider} />

            <ContactItem
              icon="flag-outline"
              label="Report a problem"
              value="Report incorrect content or bugs"
              onPress={() =>
                sendEmail(
                  "AgriQuiz Problem Report",
                  "Please describe the issue:\n\n",
                )
              }
            />
          </View>

          {/* Account management */}
          <Text style={styles.groupLabel}>ACCOUNT MANAGEMENT</Text>
          {user && (
            <TouchableOpacity
              style={[styles.logoutCard, isLoggingOut && { opacity: 0.6 }]}
              onPress={handleLogout}
              disabled={isLoggingOut}
              activeOpacity={0.7}
              accessibilityRole="button"
              accessibilityLabel="Log out"
            >
              <View style={styles.iconBox}>
                <Ionicons
                  name="log-out-outline"
                  size={23}
                  color={Colors.iconPrimary}
                />
              </View>

              <View style={styles.policyHeading}>
                <Text style={styles.logoutTitle}>
                  {isLoggingOut ? "Logging out..." : "Log out"}
                </Text>

                <Text style={styles.logoutDescription}>
                  Sign out of your current account
                </Text>
              </View>

              {isLoggingOut ? (
                <ActivityIndicator size="small" color={Colors.primary} />
              ) : (
                <Ionicons
                  name="chevron-forward"
                  size={18}
                  color={Colors.iconSecondary}
                />
              )}
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={styles.deleteCard}
            onPress={handleDeleteAccount}
            activeOpacity={0.75}
            accessibilityRole="button"
          >
            <View style={styles.deleteIcon}>
              <Ionicons
                name="trash-outline"
                size={23}
                color={Colors.wrongIcon}
              />
            </View>

            <View style={styles.policyHeading}>
              <Text style={styles.deleteTitle}>Delete my account</Text>

              <Text style={styles.deleteDescription}>
                Request permanent account and data deletion
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={18}
              color={Colors.wrongIcon}
            />
          </TouchableOpacity>

          <Text style={styles.deleteNote}>
            Signing out or uninstalling the app does not delete your account.
          </Text>

          {/* Footer */}
          <View style={styles.footer}>
            <Ionicons
              name="shield-checkmark-outline"
              size={23}
              color={Colors.iconSecondary}
            />

            <Text style={styles.footerTitle}>Your privacy matters.</Text>

            <Text style={styles.footerText}>Developed by {DEVELOPER.name}</Text>

            <Text style={styles.footerText}>Last updated: {LAST_UPDATED}</Text>

            <Text style={styles.copyright}>
              © {new Date().getFullYear()} AgriQuiz
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default PolicyScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 18,
    paddingTop: 24,
    paddingBottom: 30,
  },

  content: {
    width: "100%",
    maxWidth: 720,
    alignSelf: "center",
  },

  // Header
  header: {
    marginBottom: 26,
  },

  eyebrow: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.6,
    color: Colors.iconSecondary,
    marginBottom: 10,
  },

  heading: {
    fontSize: 30,
    fontWeight: "700",
    letterSpacing: -1.1,
    color: Colors.textPrimary,
    marginBottom: 8,
  },

  description: {
    fontSize: 14,
    lineHeight: 22,
    color: Colors.iconSecondary,
  },

  // Brand card
  brandCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 18,
  },

  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },

  logo: {
    width: 52,
    height: 52,
    borderRadius: 15,
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },

  brandInfo: {
    flex: 1,
  },

  brandName: {
    fontSize: 23,
    fontWeight: "700",
    letterSpacing: -0.7,
    color: Colors.textPrimary,
  },

  brandTagline: {
    fontSize: 12,
    color: Colors.iconSecondary,
    marginTop: 4,
  },

  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.borderStrong,
    marginVertical: 16,
  },

  // Group labels
  groupLabel: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.2,
    color: Colors.iconSecondary,
    marginTop: 30,
    marginBottom: 12,
    marginLeft: 3,
  },

  card: {
    backgroundColor: Colors.surface,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: "hidden",
  },

  // Policy items
  policyItem: {
    width: "100%",
  },

  policyHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 17,
    gap: 12,
    minHeight: 76,
  },

  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 11,
    backgroundColor: Colors.surfaceSecondary,
    justifyContent: "center",
    alignItems: "center",
  },

  policyHeading: {
    flex: 1,
    flexShrink: 1,
  },

  policyTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.textPrimary,
  },

  policySubtitle: {
    fontSize: 12,
    lineHeight: 18,
    color: Colors.iconSecondary,
    marginTop: 4,
  },

  itemDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.border,
    marginHorizontal: 15,
  },

  // Expanded policy
  policyContent: {
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 22,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.border,
  },

  textSection: {
    marginTop: 18,
  },

  sectionHeading: {
    fontSize: 15,
    fontWeight: "700",
    lineHeight: 22,
    color: Colors.textPrimary,
    marginBottom: 9,
  },

  paragraph: {
    fontSize: 14,
    lineHeight: 24,
    color: Colors.feedbackText,
  },

  externalLink: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginTop: 22,
    minHeight: 44,
  },

  linkText: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.primary,
    textDecorationLine: "underline",
    flexShrink: 1,
  },

  // Contact
  contactItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 16,
    gap: 12,
    minHeight: 76,
  },

  contactInfo: {
    flex: 1,
    flexShrink: 1,
  },

  contactLabel: {
    fontSize: 12,
    color: Colors.iconSecondary,
    marginBottom: 5,
  },

  contactValue: {
    fontSize: 14,
    fontWeight: "500",
    lineHeight: 21,
    color: Colors.textPrimary,
  },
  logoutCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    gap: 12,
    backgroundColor: Colors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 12,
    minHeight: 76,
  },

  logoutTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.textPrimary,
  },

  logoutDescription: {
    fontSize: 12,
    lineHeight: 18,
    color: Colors.iconSecondary,
    marginTop: 4,
  },
  // Delete account
  deleteCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    gap: 12,
    backgroundColor: Colors.wrongBackground,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.wrongBorder,
  },

  deleteIcon: {
    width: 42,
    height: 42,
    borderRadius: 11,
    backgroundColor: Colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },

  deleteTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.wrongText,
  },

  deleteDescription: {
    fontSize: 12,
    lineHeight: 18,
    color: Colors.wrongIcon,
    marginTop: 4,
  },

  deleteNote: {
    fontSize: 12,
    lineHeight: 19,
    color: Colors.iconSecondary,
    marginTop: 12,
    paddingHorizontal: 4,
  },

  // Footer
  footer: {
    alignItems: "center",
    paddingTop: 38,
    paddingBottom: 12,
    gap: 7,
  },

  footerTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.textPrimary,
    marginTop: 4,
    marginBottom: 4,
    textAlign: "center",
  },

  footerText: {
    fontSize: 12,
    lineHeight: 19,
    color: Colors.iconSecondary,
    textAlign: "center",
  },

  copyright: {
    fontSize: 11,
    color: Colors.iconSecondary,
    marginTop: 10,
    textAlign: "center",
  },
});
