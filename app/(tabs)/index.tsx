import React from "react";
import {
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { styles } from "../../styles/global";
import { Ionicons } from "@expo/vector-icons";

const countries = [
  { name: "Turkey", key: "tr", flag: require("../../assets/flags/turkey.jpg") },
  { name: "Portugal", key: "pt", flag: require("../../assets/flags/portugal.jpg") },
  { name: "Spain", key: "es", flag: require("../../assets/flags/spain.jpg") },
  { name: "Italy", key: "it", flag: require("../../assets/flags/italy.jpg") },
  { name: "Italy", key: "it2", flag: require("../../assets/flags/italy.jpg") },
];

const universities = [
  { name: "Koç University", location: "Istanbul, Turkey", key: "tr", image: require("../../assets/universities/turkey.jpg"), evaluation: "4.5" },
  { name: "Koç University", location: "Istanbul, Turkey", key: "pt", image: require("../../assets/universities/turkey2.jpg"), evaluation: "4.8" },
  { name: "Koç University", location: "Istanbul, Turkey", key: "es", image: require("../../assets/universities/turkey2.jpg"), evaluation: "4.2" },
  { name: "Koç University", location: "Istanbul, Turkey", key: "it", image: require("../../assets/universities/turkey.jpg"), evaluation: "5" },
];


export default function Home() {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.greetingRow}>
          <View>
            <Text style={styles.greeting}>Hello, name 👋🏻</Text>
            <Text style={styles.subtitle}>Find A Course You Want To Learn</Text>
          </View>
        </View>

        <View style={styles.searchBar}>
          <Image source={require("../../assets/icons/searchIcon.svg")} style={styles.searchIcon} />
          <TextInput placeholder="search universities and programs" placeholderTextColor="#637381" style={styles.searchInput} />
        </View>

        <View style={styles.promoCard}>
          <View style={styles.promoText}>
            <View style={styles.promoRow}>
              <Text style={styles.promoTitle}>University with Various </Text>

              <View style={styles.scholarshipWrapper}>
                <Text style={styles.promoTitle}>Scholarships</Text>

                <Image
                  source={require("../../assets/icons/line.png")}
                  style={styles.scholarshipunderlineSvg}
                  resizeMode="contain"
                />
              </View>
            </View>

            <Text style={[styles.promoSubtitle, { marginTop: 8 }]}>+500 University</Text>

            <TouchableOpacity style={styles.checkButton}>
              <Text style={styles.checkButtonText}>Check now ↗</Text>
            </TouchableOpacity>
          </View>

          <Image
            source={require("../../assets/images/student.png")}
            style={styles.promoImage}
          />
        </View>


        <View style={styles.countriesListHeader}>
          <Text style={styles.sectionTitle}>Countries</Text>
          <Text style={{ color: "#6b7280" }}>See all</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.countriesList}
        >
          {countries.map((c) => (
            <View key={c.key} style={styles.countryItem}>
              <Image source={c.flag} style={styles.countryFlag} />
              <Text style={styles.countryText}>{c.name}</Text>
            </View>
          ))}
        </ScrollView>

        <View style={styles.UniversityMatchesHeader}>
          <Text style={styles.sectionTitle}>Personalized University Matches</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.matchesRow}>
          {universities.map((i) => (
            <View key={i.key} style={styles.matchCard}>
              <View style={styles.matchImageWrapper}>
                <Image source={i.image} style={styles.matchImage} />
              </View>

              <View style={styles.matchBody}>
                <View>
                  <Text style={styles.matchTitle}>{i.name}</Text>
                  <Text style={styles.matchSubtitle}>{i.location}</Text>
                </View>
                <View style={styles.matchInfoRight}>
                  <Text style={styles.matchEvaluation}>{i.evaluation}</Text>
                   <Ionicons name="star" style={styles.matchIcon} size={20} color="#fbbf24" />
                </View>
              </View>
            </View>
          ))}
        </ScrollView>
      </ScrollView>
    </View>
  );
}
