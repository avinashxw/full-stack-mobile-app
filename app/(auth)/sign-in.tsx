import React from "react";
import { Text, View } from "react-native";

export default function SignIn() {
  return (
    <View className="flex h-full w-full items-center justify-center">
      <Text className="text-2xl font-bold">Sign In</Text>
      <Text className="text-lg text-gray-500">Please sign in to continue</Text>
    </View>
  );
}
