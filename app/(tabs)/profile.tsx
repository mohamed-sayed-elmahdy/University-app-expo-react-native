import React from "react";
import { Text, View } from "react-native";
import { styles } from "../../styles/global";

export default function Profile() {
  return (
    <View style={[styles.container, { paddingTop: 20 }]}> 
      <View style={styles.content}>
        <Text style={{ fontSize: 20, fontWeight: "700", marginBottom: 8 }}>Profile</Text>
        <Text>Profile page content goes here.</Text>
      </View>
    </View>
  );
}
