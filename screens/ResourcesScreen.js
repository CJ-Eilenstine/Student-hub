import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  Button,
} from "react-native";

const resources = [
  {
    id: "1",
    name: "Money",
    description: "Get Job.",
  },
  {
    id: "2",
    name: "Classes",
    description: "Choose 4-5.",
  },
  {
    id: "3",
    name: "Scholarships",
    description:
      "I'm sorry, did you actually expect scholarships that apply to you and your circumstances, well we have scholarships for nurses and students going to totally different degrees than you.",
  },
];

export default function ResourcesScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Resources:</Text>
      <FlatList
        data={resources}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() => navigation.navigate("Details", { resources: item })}
          >
            <Text style={styles.cardTitle}>{item.name}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "lightblue",
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
  },
  card: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
  },
});
