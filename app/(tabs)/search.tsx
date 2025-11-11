import React from "react";
import { Text, View } from "react-native";
import { styles } from "../../styles/global";

export default function Search() {
  return (
    <View style={[styles.container, { paddingTop: 20 }]}> 
      <View style={styles.content}>
        <Text style={{ fontSize: 20, fontWeight: "700", marginBottom: 8 }}>Search</Text>
        <Text>Search page content goes here.</Text>
      </View>
    </View>
  );
}
