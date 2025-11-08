import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import MenuScreen from "./app/MenuScreen";
import ReceiptScreen from "./app/ReceiptScreen";

const Stack = createNativeStackNavigator();

function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Image
        source={require("./assets/images/logo.jpg")}
        style={styles.logo}
      />
      <Text style={styles.greeting}>☕ Welcome to KaffeeRush Ordering!</Text>
      <Text style={styles.subtitle}>Your favorite café, now just a tap away.</Text>

      <TouchableOpacity
        style={styles.startButton}
        onPress={() => navigation.navigate("Menu")}
      >
        <Text style={styles.startText}>Proceed to Order</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Menu"
          component={MenuScreen}
          options={{
            title: "Menu",
            headerStyle: { backgroundColor: "#6F4E37" },
            headerTintColor: "#fff",
          }}
        />
        <Stack.Screen
          name="Receipt"
          component={ReceiptScreen}
          options={{
            title: "Receipt",
            headerStyle: { backgroundColor: "#6F4E37" },
            headerTintColor: "#fff",
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFF8E7",
    padding: 20,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 20,
    borderRadius: 60,
  },
  greeting: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#4B2E05",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "#6B4F3A",
    textAlign: "center",
    marginBottom: 30,
    marginTop: 5,
  },
  startButton: {
    backgroundColor: "#6F4E37",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  startText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
