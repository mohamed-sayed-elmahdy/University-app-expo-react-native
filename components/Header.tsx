
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { styles } from "../styles/global";
import { Image } from "expo-image";

export default function Header({ setMenuVisible }: { setMenuVisible: React.Dispatch<React.SetStateAction<boolean>> }) {


  return (
    <View style={[styles.headerContainer, { backgroundColor: '#fff' }]}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => setMenuVisible(true)}
          style={styles.iconButton}
        >
         <Image source={require("../assets/icons/menu.svg")} style={styles.menuButton}  />
        </TouchableOpacity>
        <Text style={styles.title}>Home Page</Text>
        <TouchableOpacity style={styles.iconButton}>
          <Image source={require("../assets/icons/notification.svg")}  style={styles.menuButton} />
        </TouchableOpacity>
      </View>
    </View>
  );
}
