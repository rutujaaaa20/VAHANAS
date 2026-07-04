import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";

import {
  getPendingDrivers,
  approveDriver,
  rejectDriver,
} from "@/services/adminService";

export default function ManageDrivers() {
  const [drivers, setDrivers] = useState<any[]>([]);

  const loadDrivers = async () => {
    try {
      const data = await getPendingDrivers();
      setDrivers(data);
    } catch (error) {
      Alert.alert("Error", "Failed to load drivers.");
    }
  };

  useEffect(() => {
    loadDrivers();
  }, []);

  const handleApprove = async (uid: string) => {
    await approveDriver(uid);
    Alert.alert("Success", "Driver approved.");
    loadDrivers();
  };

  const handleReject = async (uid: string) => {
    Alert.alert(
      "Reject Driver",
      "Are you sure you want to reject this driver?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reject",
          style: "destructive",
          onPress: async () => {
            await rejectDriver(uid);
            Alert.alert("Rejected", "Driver rejected.");
            loadDrivers();
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Pending Driver Requests</Text>

      {drivers.length === 0 ? (
        <Text style={styles.emptyText}>
          No pending driver requests.
        </Text>
      ) : (
        <FlatList
          data={drivers}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.email}>{item.email}</Text>

              <View style={styles.buttonRow}>
                <TouchableOpacity
                  style={styles.approveButton}
                  onPress={() => handleApprove(item.id)}
                >
                  <Text style={styles.buttonText}>Approve</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.rejectButton}
                  onPress={() => handleReject(item.id)}
                >
                  <Text style={styles.buttonText}>Reject</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      )}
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
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 50,
    marginBottom: 20,
  },

  emptyText: {
    textAlign: "center",
    marginTop: 50,
    fontSize: 16,
    color: "gray",
  },

  card: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
  },

  name: {
    fontSize: 18,
    fontWeight: "bold",
  },

  email: {
    color: "gray",
    marginTop: 5,
    marginBottom: 15,
  },

  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  approveButton: {
    flex: 1,
    backgroundColor: "#16A34A",
    padding: 12,
    borderRadius: 8,
    marginRight: 8,
    alignItems: "center",
  },

  rejectButton: {
    flex: 1,
    backgroundColor: "#DC2626",
    padding: 12,
    borderRadius: 8,
    marginLeft: 8,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
});