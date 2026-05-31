import { useAuth, useSignUp } from "@clerk/expo";
import { Link, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function SignUp() {
  const { signUp, fetchStatus, errors } = useSignUp();
  const { isSignedIn } = useAuth();

  const router = useRouter();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [captchaCode, setCaptchaCode] = useState("");

  const isLoading = fetchStatus === "fetching";

  if (signUp.status === "complete" || isSignedIn) {
    return null;
  }

  const onSignUpHandler = async () => {
    const { error } = await signUp.password({
      emailAddress: email,
      password,
      firstName,
      lastName,
    });
    if (error) {
      alert("Error during sign-up:" + error.message);
      return;
    }
    if (!error) await signUp.verifications.sendEmailCode();
  };

  const onVerifyCodeHandler = async () => {
    const { error } = await signUp.verifications.verifyEmailCode({
      code: captchaCode,
    });
    if (error) {
      alert("Error during code verification: " + error.message);
      return;
    }

    if (signUp.status === "complete") {
      await signUp.finalize({
        navigate: ({ decorateUrl }) => {
          const url = decorateUrl("/");
          router.replace(url as any);
        },
      });
    }
  };

  if (
    signUp.status === "missing_requirements" &&
    signUp.unverifiedFields.includes("email_address") &&
    signUp.missingFields.length === 0
  ) {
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
        <View className="p-4 w-full max-w-md">
          <Image
            source={require("../../assets/images/app-icon.png")}
            className="w-32 h-32 mb-4"
            resizeMode="contain"
          />
          <Text className="text-3xl font-bold mb-4">Verify your account!</Text>
          <Text className="text-gray-500 mb-8">We sent a code!</Text>
          <TextInput
            placeholder="enter verification code"
            keyboardType="number-pad"
            value={captchaCode}
            onChangeText={setCaptchaCode}
            placeholderTextColor="#9CA3AF"
            className="border border-gray-300 rounded-xl px-4 py-3 flex-1"
          />
        </View>
        {errors?.fields.code && (
          <Text className="text-red-500 text-sm mt-1">
            {errors.fields.code.message}
          </Text>
        )}

        <TouchableOpacity
          onPress={onVerifyCodeHandler}
          disabled={isLoading}
          className="bg-blue-500 rounded-xl py-3 px-4"
        >
          <Text className="text-white text-center font-bold">Verify Code</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => signUp.verifications.sendEmailCode()}
          className="py-2"
        >
          <Text className="text-blue-300 font-bold">Resend Code</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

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
      <View className="p-4 w-full max-w-md">
        {/* Your sign-up form goes here */}
        <Image
          source={require("../../assets/images/app-icon.png")}
          className="w-32 h-32 mb-4"
          resizeMode="contain"
        />
        <Text className="text-3xl font-bold mb-4">Create an account!</Text>
        <Text className="text-gray-500 mb-8">Find your dream home today!</Text>

        <View className="flex gap-3 mb-4">
          <TextInput
            placeholder="first name"
            value={firstName}
            onChangeText={setFirstName}
            className="border border-gray-300 rounded-xl px-4  py-3 flex-1"
            placeholderTextColor="#9CA3AF"
            autoCapitalize="words"
          />
          <TextInput
            placeholder="last name"
            value={lastName}
            onChangeText={setLastName}
            placeholderTextColor="#9CA3AF"
            autoCapitalize="words"
            className="border border-gray-300 rounded-xl px-4 py-3 flex-1"
          />
          <TextInput
            placeholder="email address"
            value={email}
            onChangeText={setEmail}
            placeholderTextColor="#9CA3AF"
            keyboardType="email-address"
            className="border border-gray-300 rounded-xl px-4 py-3 flex-1"
            autoCapitalize="none"
          />
          {errors?.fields.emailAddress && (
            <Text className="text-red-500 text-sm mt-1">
              {errors.fields.emailAddress.message}
            </Text>
          )}

          <TextInput
            placeholder="password"
            value={password}
            onChangeText={setPassword}
            placeholderTextColor="#9CA3AF"
            secureTextEntry
            className="border border-gray-300 rounded-xl px-4 py-3 flex-1"
          />
          {errors.fields.password && (
            <Text className="text-red-500 text-sm mt-1">
              {errors.fields.password.message}
            </Text>
          )}

          <TouchableOpacity
            onPress={onSignUpHandler}
            disabled={isLoading}
            className="bg-blue-500 rounded-xl py-3 px-4"
          >
            {isLoading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text className="text-white text-center font-bold">Sign Up</Text>
            )}
          </TouchableOpacity>

          <View className="flex-row justify-center mt-4">
            <Text className="text-gray-500">Already have an account? </Text>
            <Link href="/sign-in">
              <Text className="text-blue-500 font-bold">Sign In</Text>
            </Link>
          </View>

          <View nativeID="clerk-captcha" className="mt-4" />
        </View>
      </View>
    </ScrollView>
  );
}
