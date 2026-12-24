import { GoogleSignin } from "@react-native-google-signin/google-signin";

const WEB_CLIENT_ID = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID;

export const configGoogleSignIn = () => {
  if (!WEB_CLIENT_ID) {
    console.error(
      "Missing EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID in .env"
    );
    return;
  }

  GoogleSignin.configure({
    webClientId: WEB_CLIENT_ID,
    offlineAccess: true,
  });
};