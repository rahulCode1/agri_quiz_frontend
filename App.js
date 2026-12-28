
import React, { useEffect } from "react";

import {
  View,
  Text,
  StatusBar,
  ActivityIndicator,
  StyleSheet,
  useWindowDimensions,
} from "react-native";

import { NavigationContainer, DefaultTheme } from "@react-navigation/native";

import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import {
  SafeAreaProvider,
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

import { Ionicons } from "@expo/vector-icons";

import { Provider, useDispatch, useSelector } from "react-redux";

import GoogleSignInScreen from "./screens/GoogleSignInScreen";
import PolicyScreen from "./screens/PolicyScreen";
import QuizScreen from "./screens/quiz/QuizScreen";

import store from "./store/store";
import { configGoogleSignIn } from "./utils/googleSignin";
import { loadUser } from "./features/user/userSlice";
import Colors from "./components/constants/Color";

const Stack = createNativeStackNavigator();
const BottomTabs = createBottomTabNavigator();

configGoogleSignIn();

// Navigation theme

const navigationTheme = {
  ...DefaultTheme,

  dark: false,

  colors: {
    ...DefaultTheme.colors,

    primary: Colors.primary,
    background: Colors.background,
    card: Colors.surface,
    text: Colors.textPrimary,
    border: Colors.border,
    notification: Colors.primary,
  },
};

// Reusable header options

const headerOptions = {
  headerShown: true,

  headerStyle: {
    backgroundColor: Colors.background,
  },

  headerTintColor: Colors.textPrimary,

  headerTitleStyle: {
    fontSize: 18,
    fontWeight: "600",
  },

  headerShadowVisible: false,
  headerTitleAlign: "center",
};

// Reusable bottom tab icon

const TabIcon = ({ focused, name, size }) => {
  return (
    <View
      style={[
        styles.tabIconContainer,
        focused && styles.activeTabIconContainer,
      ]}
    >
      <Ionicons
        name={name}
        size={size}
        color={focused ? Colors.tabActiveTint : Colors.iconSecondary}
      />
    </View>
  );
};

// Application loading screen

const AppLoadingScreen = () => {
  const { width } = useWindowDimensions();

  const isTablet = width >= 768;

  return (
    <SafeAreaView style={styles.loadingContainer}>
      <View style={styles.loadingContent}>
        <View
          style={[styles.logoContainer, isTablet && styles.tabletLogoContainer]}
        >
          <Ionicons
            name="leaf-outline"
            size={isTablet ? 46 : 36}
            color={Colors.textInverse}
          />
        </View>

        <Text style={[styles.appName, isTablet && styles.tabletAppName]}>
          AgriQuiz
        </Text>

        <Text style={styles.tagline}>Learn. Practice. Progress.</Text>

        <View style={styles.loadingIndicatorContainer}>
          <ActivityIndicator size="small" color={Colors.primary} />

          <Text style={styles.loadingText}>Preparing your experience...</Text>
        </View>
      </View>

      <View style={styles.loadingFooter}>
        <Text style={styles.footerText}>Agriculture exam preparation</Text>
      </View>
    </SafeAreaView>
  );
};

// Bottom tab navigation

const BottomNavigator = () => {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const isTablet = width >= 768;

  const bottomPadding = Math.max(insets.bottom, 8);

  return (
    <BottomTabs.Navigator
      initialRouteName="Quiz"
      screenOptions={{
        ...headerOptions,

        tabBarActiveTintColor: Colors.textPrimary,
        tabBarInactiveTintColor: Colors.textSecondary,

        tabBarHideOnKeyboard: true,

        tabBarLabelPosition: "below-icon",

        tabBarStyle: {
          backgroundColor: Colors.surface,

          borderTopWidth: 1,
          borderTopColor: Colors.border,

          height: (isTablet ? 70 : 64) + bottomPadding,

          paddingTop: 8,
          paddingBottom: bottomPadding,

          paddingHorizontal: isTablet ? width * 0.2 : 16,

          elevation: 0,
          shadowOpacity: 0,
        },

        tabBarItemStyle: {
          paddingVertical: 2,
        },

        tabBarLabelStyle: {
          fontSize: isTablet ? 13 : 11,
          fontWeight: "600",
          marginTop: 3,
        },

        tabBarIconStyle: {
          marginBottom: 2,
        },
      }}
    >
      <BottomTabs.Screen
        name="Quiz"
        component={QuizScreen}
        options={{
          headerShown: false,

          tabBarLabel: "Practice",

          tabBarIcon: ({ focused }) => (
            <TabIcon
              focused={focused}
              name={focused ? "book" : "book-outline"}
              size={isTablet ? 24 : 22}
            />
          ),
        }}
      />

      <BottomTabs.Screen
        name="Policy"
        component={PolicyScreen}
        options={{
          title: "Settings & Support",

          tabBarLabel: "Settings",

          tabBarIcon: ({ focused }) => (
            <TabIcon
              focused={focused}
              name={focused ? "settings" : "settings-outline"}
              size={isTablet ? 24 : 22}
            />
          ),
        }}
      />
    </BottomTabs.Navigator>
  );
};

// Authentication stack navigation

const StackNavigator = () => {
  const dispatch = useDispatch();

  const { user, initialized } = useSelector((state) => state.user);

  useEffect(() => {
    if (!initialized) {
      dispatch(loadUser());
    }
  }, [dispatch, initialized]);

  if (!initialized) {
    return <AppLoadingScreen />;
  }

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,

        contentStyle: {
          backgroundColor: Colors.background,
        },

        animation: "fade",
      }}
    >
      {user ? (
        <Stack.Group navigationKey="authenticated">
          <Stack.Screen name="Home" component={BottomNavigator} />

          <Stack.Screen
            name="Legal"
            component={PolicyScreen}
            options={{
              ...headerOptions,
              title: "Legal & Support",
            }}
          />
        </Stack.Group>
      ) : (
        <Stack.Group navigationKey="guest">
          <Stack.Screen name="SignIn" component={GoogleSignInScreen} />

          <Stack.Screen
            name="Legal"
            component={PolicyScreen}
            options={{
              ...headerOptions,
              title: "Legal & Support",
            }}
          />
        </Stack.Group>
      )}
    </Stack.Navigator>
  );
};

// Root application

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <StatusBar barStyle="dark-content" />

        <NavigationContainer theme={navigationTheme}>
          <StackNavigator />
        </NavigationContainer>
      </SafeAreaProvider>
    </Provider>
  );
}

// Styles

const styles = StyleSheet.create({
  // Bottom tab navigation

  tabIconContainer: {
    width: 64,
    height: 32,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
  },

  activeTabIconContainer: {
    backgroundColor: Colors.tabActiveBackground,
  },

  // Loading screen

  loadingContainer: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  loadingContent: {
    flex: 1,
    width: "100%",
    maxWidth: 480,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },

  logoContainer: {
    width: 76,
    height: 76,
    borderRadius: 24,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 22,
  },

  tabletLogoContainer: {
    width: 96,
    height: 96,
    borderRadius: 28,
  },

  appName: {
    fontSize: 32,
    fontWeight: "700",
    letterSpacing: -1.2,
    color: Colors.textPrimary,
    textAlign: "center",
  },

  tabletAppName: {
    fontSize: 40,
  },

  tagline: {
    fontSize: 14,
    fontWeight: "400",
    color: Colors.textSecondary,
    marginTop: 8,
    textAlign: "center",
  },

  loadingIndicatorContainer: {
    alignItems: "center",
    gap: 12,
    marginTop: 40,
  },

  loadingText: {
    fontSize: 12,
    color: Colors.textSecondary,
    textAlign: "center",
    lineHeight: 18,
  },

  loadingFooter: {
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 20,
  },

  footerText: {
    fontSize: 12,
    fontWeight: "400",
    color: Colors.textSecondary,
    textAlign: "center",
    letterSpacing: 0.3,
  },
});
