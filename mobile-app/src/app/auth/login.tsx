import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";
import { router } from "expo-router";

import InputField from "@/components/ui/InputField";
import PrimaryButton from "@/components/ui/PrimaryButton";
import { Colors } from "@/constants/colors";

import { loginUser, getUserData } from "@/services/authService";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter email and password.");
      return;
    }

    try {
      // Login using Firebase Authentication
      const user = await loginUser(email, password);

      // Fetch user data from Firestore
      const userData = await getUserData(user.uid);

      if (!userData) {
        Alert.alert("Error", "User data not found.");
        return;
      }

      // Redirect based on role
switch (userData.role) {
  case "passenger":
    Alert.alert("Passenger Login");
    router.replace("/passenger/home");
    break;

  case "driver":
    Alert.alert("Driver Login");

    if (!userData.approved) {
      Alert.alert(
        "Pending Approval",
        "Your driver account is waiting for admin approval."
      );
      return;
    }

    router.replace("/driver/dashboard");
    break;

  case "admin":
    Alert.alert("Admin Login");
    router.replace("/admin/dashboard");
    break;

  default:
    Alert.alert("Error", "Invalid user role.");
}
    } catch (error: any) {
      Alert.alert("Login Failed", error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>🚌</Text>

      <Text style={styles.title}>VAHANAS</Text>

      <Text style={styles.subtitle}>
        Login to continue
      </Text>

      <InputField
        placeholder="Email Address"
        value={email}
        onChangeText={setEmail}
      />

      <InputField
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <PrimaryButton
        title="Login"
        onPress={handleLogin}
      />

      <TouchableOpacity
        onPress={() => router.push("/auth/register")}
      >
        <Text style={styles.registerText}>
          Don't have an account? Register
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: "center",
    padding: 24,
  },

  logo: {
    fontSize: 60,
    textAlign: "center",
    marginBottom: 15,
  },

  title: {
    fontSize: 34,
    fontWeight: "bold",
    textAlign: "center",
    color: Colors.primary,
  },

  subtitle: {
    textAlign: "center",
    color: Colors.gray,
    marginTop: 10,
    marginBottom: 40,
    fontSize: 16,
  },

  registerText: {
    textAlign: "center",
    marginTop: 20,
    color: Colors.primary,
    fontWeight: "600",
  },
});