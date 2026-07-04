import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Alert,
} from "react-native";
import { router } from "expo-router";

import InputField from "@/components/ui/InputField";
import PrimaryButton from "@/components/ui/PrimaryButton";
import { addBus } from "@/services/busService";

export default function AddBus() {
  const [busNumber, setBusNumber] = useState("");
  const [routeName, setRouteName] = useState("");
  const [capacity, setCapacity] = useState("");

  const handleAddBus = async () => {
    if (!busNumber || !routeName || !capacity) {
      Alert.alert("Error", "Please fill all fields.");
      return;
    }

    if (isNaN(Number(capacity))) {
      Alert.alert("Error", "Capacity must be a number.");
      return;
    }

    try {
      await addBus(
        busNumber,
        routeName,
        Number(capacity)
      );

      Alert.alert(
        "Success",
        "Bus added successfully!",
        [
          {
            text: "OK",
            onPress: () =>
              router.replace("/admin/manageBuses"),
          },
        ]
      );
    } catch (error: any) {
      Alert.alert(
        "Error",
        error.message || "Failed to add bus."
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>🚌 Add New Bus</Text>

      <InputField
        placeholder="Bus Number (e.g. VH101)"
        value={busNumber}
        onChangeText={setBusNumber}
      />

      <InputField
        placeholder="Route Name"
        value={routeName}
        onChangeText={setRouteName}
      />

      <InputField
        placeholder="Capacity"
        value={capacity}
        onChangeText={setCapacity}
      />

      <PrimaryButton
        title="Save Bus"
        onPress={handleAddBus}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    padding: 20,
    justifyContent: "center",
  },

  heading: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
    color: "#1E3A8A",
  },
});