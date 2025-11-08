import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function ReceiptScreen({ route, navigation }) {
  const { cart, total } = route.params;
  const [orderNumber, setOrderNumber] = useState("");

  useEffect(() => {
    const getOrderNumber = async () => {
      try {
        const lastOrder = await AsyncStorage.getItem("lastOrderNumber");
        let newOrderNum = 1000;
        if (lastOrder !== null) newOrderNum = parseInt(lastOrder) + 1;

        await AsyncStorage.setItem("lastOrderNumber", newOrderNum.toString());
        setOrderNumber(`#${newOrderNum}`);
      } catch (error) {
        console.log("Error with order number:", error);
      }
    };
    getOrderNumber();
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.itemRow}>
      <Text style={styles.itemText}>{item.name} x {item.quantity}</Text>
      <Text style={styles.itemText}>₱{item.price * item.quantity}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>🧾 Receipt</Text>
      <Text style={styles.orderNumber}>Order No: {orderNumber}</Text>

      <FlatList
        data={cart}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
      />

      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Total:</Text>
        <Text style={styles.totalAmount}>₱{total}</Text>
      </View>

      <Text style={styles.thankYou}>☕ Thank you for your order!</Text>

      <TouchableOpacity
        style={styles.homeBtn}
        onPress={() => navigation.navigate("Menu")}
      >
        <Text style={styles.homeText}>Back to Menu</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#FFF8E7" },
  header: { fontSize: 22, fontWeight: "bold", color: "#4B2E05", textAlign: "center" },
  orderNumber: { fontSize: 16, textAlign: "center", marginBottom: 20, color: "#6B4F3A" },
  list: { marginBottom: 20 },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderColor: "#EEE",
  },
  itemText: { fontSize: 16, color: "#333" },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderColor: "#CCC",
    paddingTop: 10,
    marginTop: 10,
  },
  totalLabel: { fontSize: 18, fontWeight: "bold" },
  totalAmount: { fontSize: 18, fontWeight: "bold", color: "#4B2E05" },
  thankYou: {
    textAlign: "center",
    marginTop: 25,
    fontSize: 16,
    fontWeight: "600",
    color: "#6F4E37",
  },
  homeBtn: {
    marginTop: 30,
    backgroundColor: "#6F4E37",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  homeText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
