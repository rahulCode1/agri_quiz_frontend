import {
  StyleSheet,
  Text,
  View,
  StatusBar,
  ActivityIndicator,
} from "react-native";
import GoogleSignInScreen from "./screens/GoogleSignInScreen";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Provider, useDispatch, useSelector } from "react-redux";
import PolicyScreen from "./screens/PolicyScreen";
import store from "./store/store";
import { configGoogleSignIn } from "./utils/googleSignin";
import { loadUser } from "./features/user/userSlice";
import { useEffect } from "react";
import Colors from "./components/constants/Color";
import QuizScreen from "./screens/quiz/QuizScreen";

const Stack = createNativeStackNavigator();
const BottomTabs = createBottomTabNavigator();

configGoogleSignIn();

const BottomNavigator = () => {
  return (
    <BottomTabs.Navigator initialRouteName="Quiz">
      <BottomTabs.Screen
        name="Quiz"
        component={QuizScreen}
        options={{
          headerShown: false,
        }}
      />
      <BottomTabs.Screen name="Policy" component={PolicyScreen} />
    </BottomTabs.Navigator>
  );
};

const StackNavigator = () => {
  const dispatch = useDispatch();
  const { user, initialized } = useSelector((state) => state.user);

  useEffect(() => {
    dispatch(loadUser());
  }, [dispatch]);

  if (!initialized) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {user ? (
        <Stack.Screen name="Home" component={BottomNavigator} />
      ) : (
        <Stack.Screen name="SignIn" component={GoogleSignInScreen} />
      )}

      <Stack.Screen
        name="Legal"
        component={PolicyScreen}
        options={{
          headerShown: true,
          title: "Legal & Support",
          headerStyle: {
            backgroundColor: Colors.background,
          },
          headerTintColor: Colors.textPrimary,
          headerShadowVisible: false,
        }}
      />
    </Stack.Navigator>
  );
};

export default function App() {
  return (
    <>
      <StatusBar />
      <Provider store={store}>
        <NavigationContainer>
          <StackNavigator />
        </NavigationContainer>
      </Provider>
    </>
  );
}
