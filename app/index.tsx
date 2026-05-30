import { useAuth } from "@clerk/expo";
import { Redirect } from "expo-router";

export default function Index() {
  const { isSignedIn, isLoaded } = useAuth();

  if (!isLoaded) {
    return null;
  }

  // redirect to the home page if the user is signed in
  if (isSignedIn) {
    return <Redirect href="/(root)/(tabs)" />;
  }
  return <Redirect href="/sign-up" />;
}
