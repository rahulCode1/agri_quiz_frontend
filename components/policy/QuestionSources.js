import React, { useState } from "react";

import {
  View,
  Text,
  Pressable,
  StyleSheet,
  LayoutAnimation,
  useWindowDimensions,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import Colors from "../constants/Color";

const SOURCES = [
  {
    id: "ncert",
    icon: "book-outline",
    title: "NCERT & CBSE",
    description:
      "NCERT textbooks, CBSE curriculum and relevant educational materials.",
  },
  {
    id: "boards",
    icon: "school-outline",
    title: "State & Central Education Boards",
    description:
      "Examination papers and educational resources from recognized state and central education boards.",
  },
  {
    id: "previous-papers",
    icon: "document-text-outline",
    title: "Previous Years' Question Papers",
    description:
      "Previous years' competitive, entrance, recruitment and academic examination papers.",
  },
  {
    id: "reference-books",
    icon: "library-outline",
    title: "Standard Reference Books",
    description:
      "Recognized agriculture textbooks, academic books and relevant reference materials.",
  },
  {
    id: "institutions",
    icon: "leaf-outline",
    title: "Agricultural Institutions",
    description:
      "Relevant educational and research publications from ICAR, agricultural universities and other recognized institutions.",
  },
];

// Reusable source item

const SourceItem = ({ icon, title, description }) => {
  return (
    <View style={styles.sourceItem}>
      <View style={styles.sourceIconContainer}>
        <Ionicons
          name={icon}
          size={21}
          color={Colors.iconPrimary}
        />
      </View>

      <View style={styles.sourceContent}>
        <Text style={styles.sourceTitle}>
          {title}
        </Text>

        <Text style={styles.sourceDescription}>
          {description}
        </Text>
      </View>
    </View>
  );
};

// Reusable information section

const InfoSection = ({ icon, title, description }) => {
  return (
    <View style={styles.infoSection}>
      <Ionicons
        name={icon}
        size={21}
        color={Colors.iconSecondary}
      />

      <View style={styles.infoContent}>
        <Text style={styles.infoTitle}>
          {title}
        </Text>

        <Text style={styles.description}>
          {description}
        </Text>
      </View>
    </View>
  );
};

// Main component

const QuestionSources = ({ defaultExpanded = false }) => {
  const [expanded, setExpanded] = useState(defaultExpanded);

  const { width } = useWindowDimensions();

  const isTablet = width >= 768;

  const toggleExpanded = () => {
    LayoutAnimation.configureNext(
      LayoutAnimation.Presets.easeInEaseOut
    );

    setExpanded((previous) => !previous);
  };

  return (
    <View
      style={[
        styles.container,
        isTablet && styles.tabletContainer,
      ]}
    >
      {/* Expandable header */}

      <Pressable
        onPress={toggleExpanded}
        accessibilityRole="button"
        accessibilityState={{ expanded }}
        accessibilityLabel="Question Sources and Quality"
        style={({ pressed }) => [
          styles.header,
          isTablet && styles.tabletHeader,
          pressed && styles.pressed,
        ]}
      >
        <View style={styles.headerIcon}>
          <Ionicons
            name="book-outline"
            size={25}
            color={Colors.correctIcon}
          />
        </View>

        <View style={styles.headerContent}>
          <Text style={styles.title}>
            Question Sources & Quality
          </Text>

          <Text style={styles.subtitle}>
            Trusted resources. Carefully verified.
          </Text>
        </View>

        <Ionicons
          name={expanded ? "chevron-up" : "chevron-down"}
          size={20}
          color={Colors.iconSecondary}
        />
      </Pressable>

      {/* Expandable content */}

      {expanded && (
        <View
          style={[
            styles.content,
            isTablet && styles.tabletContent,
          ]}
        >
          <View style={styles.divider} />

          {/* Introduction */}

          <Text style={styles.description}>
            AgriQuiz is committed to providing reliable,
            accurate and exam-oriented educational content
            to help students prepare confidently for
            academic, competitive, entrance and recruitment
            examinations.
          </Text>

          {/* Educational sources */}

          <Text style={styles.sectionTitle}>
            Our educational sources
          </Text>

          <Text style={styles.description}>
            Our question bank is developed using relevant
            educational materials and trusted academic
            references, including:
          </Text>

          <View style={styles.sourcesContainer}>
            {SOURCES.map((source) => (
              <SourceItem
                key={source.id}
                icon={source.icon}
                title={source.title}
                description={source.description}
              />
            ))}
          </View>

          {/* Verification */}

          <View style={styles.verificationContainer}>
            <View style={styles.verificationHeader}>
              <Ionicons
                name="shield-checkmark-outline"
                size={25}
                color={Colors.correctIcon}
              />

              <Text style={styles.verificationTitle}>
                Multi-step verification
              </Text>
            </View>

            <Text style={styles.verificationDescription}>
              Questions, answers and explanations are
              cross-checked against relevant educational
              references through multiple verification
              checks to improve accuracy, clarity and
              reliability.
            </Text>

            <View style={styles.verificationList}>
              {[
                "Reference-based question preparation",
                "Answer accuracy checks",
                "Cross-verification of information",
                "Review of explanations and relevance",
              ].map((item) => (
                <View key={item} style={styles.checkItem}>
                  <Ionicons
                    name="checkmark-circle-outline"
                    size={18}
                    color={Colors.correctIcon}
                  />

                  <Text style={styles.checkText}>
                    {item}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {/* Additional information */}

          <InfoSection
            icon="refresh-outline"
            title="Continuous improvement"
            description="We aim to regularly review and update our question bank to improve content quality, correct errors and maintain relevance to examination requirements."
          />

          <InfoSection
            icon="flag-outline"
            title="Report incorrect content"
            description="If you find an incorrect question, answer or explanation, please contact our support team. Your feedback helps us improve the learning experience for everyone."
          />

          <View style={styles.divider} />

          {/* Disclaimer */}

          <View style={styles.disclaimerContainer}>
            <Ionicons
              name="information-circle-outline"
              size={20}
              color={Colors.iconSecondary}
            />

            <View style={styles.infoContent}>
              <Text style={styles.disclaimerTitle}>
                Disclaimer
              </Text>

              <Text style={styles.disclaimerText}>
                AgriQuiz is an independent educational
                platform and is not officially affiliated
                with, endorsed by or associated with NCERT,
                CBSE, ICAR, any education board or government
                examination authority.
              </Text>

              <Text style={styles.disclaimerText}>
                While we strive to maintain accuracy,
                occasional errors may occur. Students are
                encouraged to refer to official educational
                materials and examination notifications
                when necessary.
              </Text>
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

export default QuestionSources;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 16,
    overflow: "hidden",
    alignSelf: "center",
  },

  tabletContainer: {
    maxWidth: 850,
    borderRadius: 20,
  },

  // Header

  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    gap: 12,
    minHeight: 80,
  },

  tabletHeader: {
    padding: 22,
  },

  pressed: {
    opacity: 0.7,
  },

  headerIcon: {
    width: 46,
    height: 46,
    borderRadius: 13,
    backgroundColor: Colors.correctBackground,
    alignItems: "center",
    justifyContent: "center",
  },

  headerContent: {
    flex: 1,
    gap: 5,
  },

  title: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.textPrimary,
    lineHeight: 22,
  },

  subtitle: {
    fontSize: 12,
    color: Colors.textSecondary,
    lineHeight: 18,
  },

  // Content

  content: {
    paddingHorizontal: 16,
    paddingBottom: 20,
    gap: 16,
  },

  tabletContent: {
    paddingHorizontal: 24,
    paddingBottom: 24,
    gap: 20,
  },

  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.divider,
  },

  description: {
    fontSize: 14,
    lineHeight: 23,
    color: Colors.feedbackText,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.textPrimary,
  },

  // Sources

  sourcesContainer: {
    gap: 10,
  },

  sourceItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: Colors.surfaceSecondary,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 12,
    gap: 12,
  },

  sourceIconContainer: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: Colors.background,
    alignItems: "center",
    justifyContent: "center",
  },

  sourceContent: {
    flex: 1,
    gap: 5,
  },

  sourceTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.textPrimary,
    lineHeight: 21,
  },

  sourceDescription: {
    fontSize: 13,
    lineHeight: 20,
    color: Colors.feedbackText,
  },

  // Verification

  verificationContainer: {
    backgroundColor: Colors.correctBackground,
    borderWidth: 1,
    borderColor: Colors.correctBorder,
    borderRadius: 14,
    padding: 16,
    gap: 12,
  },

  verificationHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  verificationTitle: {
    flex: 1,
    fontSize: 15,
    fontWeight: "600",
    color: Colors.correctText,
    lineHeight: 22,
  },

  verificationDescription: {
    fontSize: 13,
    lineHeight: 22,
    color: Colors.correctText,
  },

  verificationList: {
    gap: 10,
    marginTop: 4,
  },

  checkItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 9,
  },

  checkText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 19,
    color: Colors.correctText,
  },

  // Information sections

  infoSection: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    paddingVertical: 4,
  },

  infoContent: {
    flex: 1,
    gap: 7,
  },

  infoTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.textPrimary,
    lineHeight: 21,
  },

  // Disclaimer

  disclaimerContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: Colors.feedbackBackground,
    borderRadius: 12,
    padding: 14,
    gap: 10,
  },

  disclaimerTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.feedbackTitle,
  },

  disclaimerText: {
    fontSize: 12,
    lineHeight: 20,
    color: Colors.feedbackText,
  },
});