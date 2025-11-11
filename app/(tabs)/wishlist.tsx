import React from "react";
import { Text, View } from "react-native";
import { styles } from "../../styles/global";

export default function Wishlist() {
  return (
    <View style={[styles.container, { paddingTop: 20 }]}> 
      <View style={styles.content}>
        <Text style={{ fontSize: 20, fontWeight: "700", marginBottom: 8 }}>Wishlist</Text>
        <Text>Wishlist page content goes here.</Text>
      </View>
    </View>
  );
}
