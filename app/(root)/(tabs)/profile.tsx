import { useAuth } from "@clerk/expo";
import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

export default function Profile() {
  const { signOut } = useAuth();

  const onSignOutHandler = async () => {
    try {
      await signOut();
      router.replace("/sign-in");
    } catch (error) {
      alert("Error during sign-out: " + error);
    }
  };

  return (
    <View className="flex h-full w-full items-center justify-center">
      <Text className="text-2xl font-bold">Profile</Text>
      <TouchableOpacity
        onPress={onSignOutHandler}
        className="mt-4 rounded bg-red-500 px-4 py-2"
      >
        <Text className="text-white font-bold">Sign Out</Text>
      </TouchableOpacity>
    </View>
  );
}
