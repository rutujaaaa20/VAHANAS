import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { router } from "expo-router";

import { logoutUser } from "@/services/authService";

export default function AdminDashboard() {
  const handleLogout = async () => {
    try {
      await logoutUser();
      router.replace("/auth/login");
    } catch (error: any) {
      Alert.alert("Logout Failed", error.message);
    }
  };

 const handleManageDrivers = () => {
  router.push("/admin/manageDrivers");
};

 const handleManageBuses = () => {
  router.push("/admin/manageBuses");
};

  const handleManageRoutes = () => {
    Alert.alert(
      "Coming Soon",
      "Route management will be added in Phase 3."
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>🛠 Admin Dashboard</Text>

      <Text style={styles.subHeading}>
        Welcome, Administrator
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={handleManageDrivers}
      >
        <Text style={styles.buttonText}>
          👥 Manage Driver Requests
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={handleManageBuses}
      >
        <Text style={styles.buttonText}>
          🚌 Manage Buses
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={handleManageRoutes}
      >
        <Text style={styles.buttonText}>
          🛣 Manage Routes
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.logoutButton}
        onPress={handleLogout}
      >
        <Text style={styles.buttonText}>
          Logout
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    padding: 20,
  },

  heading: {
    fontSize: 30,
    fontWeight: "bold",
    marginTop: 50,
    color: "#1E3A8A",
  },

  subHeading: {
    fontSize: 16,
    color: "#64748B",
    marginBottom: 35,
    marginTop: 8,
  },

  button: {
    backgroundColor: "#2563EB",
    padding: 16,
    borderRadius: 12,
    marginBottom: 18,
    alignItems: "center",
    elevation: 3,
  },

  logoutButton: {
    backgroundColor: "#EF4444",
    padding: 16,
    borderRadius: 12,
    marginTop: 30,
    alignItems: "center",
    elevation: 3,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});