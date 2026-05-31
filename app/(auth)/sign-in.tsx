import { useAuth, useSignIn } from "@clerk/expo";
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

export default function SignIn() {
  const { signIn, fetchStatus, errors } = useSignIn();
  const { isSignedIn } = useAuth();

  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [captchaCode, setCaptchaCode] = useState("");

  const isLoading = fetchStatus === "fetching";

  if (signIn.status === "complete" || isSignedIn) {
    return null;
  }

  const onSignInHandler = async () => {
    const { error } = await signIn.password({
      emailAddress: email,
      password,
    });
    if (error) {
      alert("Error during sign-in:" + error.message);
      return;
    }

    if (signIn.status === "complete") {
      await signIn.finalize({
        navigate: ({ session, decorateUrl }) => {
          if (session?.currentTask) {
            console.log(
              "User has an active session task:",
              session.currentTask,
            );
            return;
          }
          const url = decorateUrl("/");
          router.replace(url as any);
        },
      });
    } else if (signIn.status === "needs_second_factor") {
      // Handle 2FA flow if needed
      alert(
        "Two-factor authentication is required. Please complete the verification.",
      );
      await signIn.mfa.sendPhoneCode();
    } else if (signIn.status === "needs_client_trust") {
      // Handle trusted device flow if needed
      const emailCodeFactor = signIn.supportedSecondFactors.find(
        (factor) => factor.strategy === "email_code",
      );

      if (emailCodeFactor) {
        await signIn.mfa.sendEmailCode();
      } else {
        alert(
          "Your account requires additional verification, but no supported factors were found.",
        );
      }
    }
  };

  const onVerifyCodeHandler = async () => {
    const { error } = await signIn.mfa.verifyEmailCode({
      code: captchaCode,
    });
    if (error) {
      alert("Error during code verification: " + error.message);
      return;
    }

    if (signIn.status === "complete") {
      await signIn.finalize({
        navigate: ({ decorateUrl }) => {
          const url = decorateUrl("/");
          router.replace(url as any);
        },
      });
    }
  };

  if (signIn.status === "needs_client_trust") {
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
          onPress={() => signIn.mfa.sendEmailCode()}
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
        <Image
          source={require("../../assets/images/app-icon.png")}
          className="w-32 h-32 mb-4"
          resizeMode="contain"
        />
        <Text className="text-3xl font-bold mb-4">Welcome Back 👋</Text>
        <Text className="text-gray-500 mb-8">
          Sign in to explore your dream home with Apurva Real Estate.
        </Text>

        <View className="flex gap-3 mb-4">
          <TextInput
            placeholder="email address"
            value={email}
            onChangeText={setEmail}
            placeholderTextColor="#9CA3AF"
            keyboardType="email-address"
            className="border border-gray-300 rounded-xl px-4 py-3 flex-1"
            autoCapitalize="none"
          />
          {errors?.fields.identifier && (
            <Text className="text-red-500 text-sm mt-1">
              {errors.fields.identifier.message}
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
            onPress={onSignInHandler}
            disabled={isLoading}
            className="bg-blue-500 rounded-xl py-3 px-4"
          >
            {isLoading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text className="text-white text-center font-bold">Sign In</Text>
            )}
          </TouchableOpacity>

          <View className="flex-row justify-center mt-4">
            <Text className="text-gray-500">Don&apos;t have an account? </Text>
            <Link href="/sign-up">
              <Text className="text-blue-500 font-bold">Sign Up</Text>
            </Link>
          </View>

          <View nativeID="clerk-captcha" className="mt-4" />
        </View>
      </View>
    </ScrollView>
  );
}
