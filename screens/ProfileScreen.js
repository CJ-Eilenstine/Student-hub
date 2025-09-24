import { View, Text, StyleSheet } from "react-native";
import React from "react";

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>CJ Eilenstine</Text>
      <Text style={styles.text}>Media Arts & Science Major</Text>
      <Text style={styles.text}>Web Development and Design Specialization</Text>
      <Text style={styles.text}>IUI</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backgroundColor: "lightblue",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    textAlign: "center",
  },
});
