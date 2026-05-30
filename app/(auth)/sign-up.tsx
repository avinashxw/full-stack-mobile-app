import React from "react";
import { ScrollView, Text, View } from "react-native";

export default function SignUp() {
  return (
    <ScrollView
      contentContainerStyle={{
        flexGrow: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
      className="flex-1 bg-white"
      keyboardShouldPersistTaps="handled"
    >
      <View className="p-4 rounded-lg bg-gray-100">
        <Text className="text-2xl font-bold mb-4">Sign Up</Text>
        {/* Your sign-up form goes here */}
      </View>
    </ScrollView>
  );
}
