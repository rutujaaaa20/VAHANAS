import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { router } from "expo-router";

import {
  getBuses,
  deleteBus,
} from "@/services/busService";

export default function ManageBuses() {
  const [buses, setBuses] = useState<any[]>([]);

  const loadBuses = async () => {
    try {
      const data = await getBuses();
      setBuses(data);
    } catch (error) {
      Alert.alert("Error", "Failed to load buses.");
    }
  };

  useEffect(() => {
    loadBuses();
  }, []);

  const handleDelete = async (id: string) => {
    Alert.alert(
      "Delete Bus",
      "Are you sure you want to delete this bus?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            await deleteBus(id);
            loadBuses();
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>🚌 Bus Management</Text>

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => router.push("/admin/addBus")}
      >
        <Text style={styles.buttonText}>+ Add Bus</Text>
      </TouchableOpacity>

      <FlatList
        data={buses}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No buses available.
          </Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.busNumber}>
              {item.busNumber}
            </Text>

            <Text>Route: {item.routeName}</Text>
            <Text>Capacity: {item.capacity}</Text>
            <Text>Status: {item.status}</Text>

            <View style={styles.row}>
              <TouchableOpacity
                style={styles.editButton}
                onPress={() =>
                  router.push({
                    pathname: "/admin/editBus",
                    params: { id: item.id },
                  })
                }
              >
                <Text style={styles.buttonText}>
                  Edit
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => handleDelete(item.id)}
              >
                <Text style={styles.buttonText}>
                  Delete
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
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

  addButton: {
    backgroundColor: "#2563EB",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "white",
    borderRadius: 10,
    padding: 16,
    marginBottom: 15,
    elevation: 2,
  },

  busNumber: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },

  row: {
    flexDirection: "row",
    marginTop: 15,
    justifyContent: "space-between",
  },

  editButton: {
    flex: 1,
    backgroundColor: "#16A34A",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginRight: 8,
  },

  deleteButton: {
    flex: 1,
    backgroundColor: "#DC2626",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginLeft: 8,
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },

  emptyText: {
    textAlign: "center",
    marginTop: 40,
    color: "gray",
  },
});