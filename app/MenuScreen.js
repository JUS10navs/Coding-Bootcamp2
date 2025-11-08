import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const categories = ["Frappe", "Hot Coffee", "Milk Tea", "Snacks", "Iced"];

const products = [
  { id: "1", name: "Caramel Frappe", price: 120, category: "Frappe", image: require("../assets/frappe.jpg") },
  { id: "2", name: "Choco Chips Frappe", price: 120, category: "Frappe", image: require("../assets/frappe.jpg") },
  { id: "3", name: "Cappuccino", price: 100, category: "Hot Coffee", image: require("../assets/hotcoffee.jpg") },
  { id: "4", name: "Hokkaido Milk Tea", price: 90, category: "Milk Tea", image: require("../assets/milktea.jpg") },
  { id: "5", name: "Cookies", price: 60, category: "Snacks", image: require("../assets/snacks.jpg") },
  { id: "6", name: "Iced Mocha", price: 110, category: "Iced", image: require("../assets/iced.jpg") },
];

export default function MenuScreen({ navigation }) {
  const [selectedCategory, setSelectedCategory] = useState("Frappe");
  const [cart, setCart] = useState([]);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      const storedCart = await AsyncStorage.getItem("cart");
      if (storedCart) setCart(JSON.parse(storedCart));
    } catch (e) {
      console.log("Failed to load cart", e);
    }
  };

  const saveCart = async (newCart) => {
    try {
      await AsyncStorage.setItem("cart", JSON.stringify(newCart));
    } catch (e) {
      console.log("Failed to save cart", e);
    }
  };

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);
    let newCart;
    if (existing) {
      newCart = cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      newCart = [...cart, { ...product, quantity: 1 }];
    }
    setCart(newCart);
    saveCart(newCart);
  };

  const updateQuantity = (id, change) => {
    const newCart = cart
      .map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + change) }
          : item
      )
      .filter((item) => item.quantity > 0);
    setCart(newCart);
    saveCart(newCart);
  };

  const removeFromCart = (id) => {
    const newCart = cart.filter((item) => item.id !== id);
    setCart(newCart);
    saveCart(newCart);
  };

  const getTotal = () =>
    cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const checkout = () => {
    if (cart.length === 0) {
      Alert.alert("Cart is empty", "Please add items before checkout.");
      return;
    }
    const total = getTotal();
    navigation.navigate("Receipt", { cart, total });
    setCart([]);
    saveCart([]);
  };

  const renderProduct = ({ item }) => (
    <TouchableOpacity style={styles.productCard} onPress={() => addToCart(item)}>
      <Image source={item.image} style={styles.productImage} />
      <Text style={styles.productName}>{item.name}</Text>
      <Text style={styles.productPrice}>₱{item.price}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Category Header with connected background */}
      <View style={styles.categoryBackground}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryContainer}
        >
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[
                styles.categoryButton,
                selectedCategory === cat && styles.selectedCategory,
              ]}
              onPress={() => setSelectedCategory(cat)}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === cat && styles.selectedText,
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Product List */}
      <FlatList
        data={products.filter((p) => p.category === selectedCategory)}
        keyExtractor={(item) => item.id}
        numColumns={2}
        renderItem={renderProduct}
        contentContainerStyle={styles.productList}
      />

      {/* Cart Section */}
      <View style={styles.cartContainer}>
        <Text style={styles.cartTitle}>🛒 Your Cart</Text>
        {cart.length === 0 ? (
          <Text style={styles.emptyCart}>No items yet</Text>
        ) : (
          cart.map((item) => (
            <View key={item.id} style={styles.cartItem}>
              <Text style={styles.cartText}>
                {item.name} x {item.quantity}
              </Text>
              <View style={styles.cartActions}>
                <TouchableOpacity
                  onPress={() => updateQuantity(item.id, 1)}
                  style={styles.cartButton}
                >
                  <Text>+</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => updateQuantity(item.id, -1)}
                  style={styles.cartButton}
                >
                  <Text>-</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => removeFromCart(item.id)}
                  style={styles.cartButton}
                >
                  <Text>🗑</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
        <Text style={styles.total}>Total: ₱{getTotal()}</Text>
        <TouchableOpacity style={styles.checkoutBtn} onPress={checkout}>
          <Text style={styles.checkoutText}>Checkout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF8E7" },

  // Connected category background
  categoryBackground: {
    backgroundColor: "#E8D5B7",
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    paddingVertical: 5,
    elevation: 3,
  },

  categoryContainer: {
    flexDirection: "row",
    paddingHorizontal: 10,
    alignItems: "center",
  },
  categoryButton: {
    backgroundColor: "#ddd",
    paddingVertical: 4,
    paddingHorizontal: 14,
    borderRadius: 10,
    marginHorizontal: 4,
  },
  selectedCategory: {
    backgroundColor: "#6F4E37",
  },
  categoryText: {
    color: "#333",
    fontWeight: "500",
  },
  selectedText: {
    color: "#fff",
  },

  productList: {
    paddingHorizontal: 8,
    paddingTop: 10,
  },
  productCard: {
    flex: 1,
    margin: 8,
    padding: 10,
    backgroundColor: "#fff",
    borderRadius: 10,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  productImage: { width: 90, height: 90, borderRadius: 10, marginBottom: 8 },
  productName: { fontSize: 14, fontWeight: "bold", textAlign: "center" },
  productPrice: { fontSize: 13, color: "#6F4E37" },

  cartContainer: {
    borderTopWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fff",
    padding: 10,
  },
  cartTitle: { fontSize: 16, fontWeight: "bold", color: "#4B2E05" },
  emptyCart: { color: "#999", marginVertical: 5 },
  cartItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 4,
  },
  cartText: { fontSize: 14 },
  cartActions: { flexDirection: "row" },
  cartButton: {
    marginLeft: 5,
    backgroundColor: "#eee",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 5,
  },
  total: { marginTop: 8, fontWeight: "bold", fontSize: 15, color: "#4B2E05" },
  checkoutBtn: {
    backgroundColor: "#6F4E37",
    padding: 10,
    borderRadius: 8,
    marginTop: 6,
    alignItems: "center",
  },
  checkoutText: { color: "#fff", fontWeight: "bold" },
});
