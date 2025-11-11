import { View, StyleSheet } from 'react-native';
import { Link } from 'expo-router';
import { Text } from 'react-native';
export default function NotFoundScreen() {
  return (
    <>
      <View style={styles.container}>
        <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#fff' }}>Oops! That page can’t be found.</Text>
        <Link href="/(tabs)/index" style={styles.button}>
          Go back to Home screen!
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    justifyContent: 'center',
    alignItems: 'center',
  },

  button: {
    fontSize: 20,
    textDecorationLine: 'underline',
    color: '#fff',
  },
});
