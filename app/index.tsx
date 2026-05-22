import React from "react";
import {
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function App() {
  return (
<View style={styles.container}>
{/* Header */}
<View style={styles.header}>
<Text style={styles.title}>Le Petit Souk</Text>
</View>

<Text style={styles.welcome}>BIENVENUE</Text>

<Text style={styles.subtitle}>L’Essence de Beni Mellal</Text>

{/* Image */}
<ImageBackground
source={{
uri: "https://r2.image-upload.app/tyImg/GOHxcsRh.webp"}}
style={styles.image}
>
<Text style={styles.text}>
Voyagez au coeur du maroc à travers une cuisine authentique et
généreuse. Découvrez les saveurs ensoleillées de Beni mellal,
préparées avec passion et héritage.</Text>
</ImageBackground>

{/* Button */}
<TouchableOpacity style={styles.button}>
<Text style={styles.buttonText}>Découvrir le Menu</Text>
</TouchableOpacity>

{/* Infos */}
<View style={styles.info}>
<Text style={styles.infoTitle}>🚚 Saveurs Fraiches</Text>
<Text>Produits locaux de Beni Mellal.</Text>
</View>

<View style={styles.info}>
<Text style={styles.infoTitle}>🍴 Art Culinaire</Text>
<Text>Recettes ancestrales revisitées avec modernité</Text>
</View>
</View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EEDDBE",
    padding: 20,
  },

  header: {
    backgroundColor: "#ddd",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  title: {
    fontSize: 24,
    color: "#A5642A",
    fontWeight: "bold",
  },

  welcome: {
    marginTop: 30,
    textAlign: "center",
    fontSize: 20,
    color: "#9A632D",
  },

  subtitle: {
    textAlign: "center",
    fontSize: 24,
    marginTop: 10,
    marginBottom: 20,
  },

  image: {
    height: 220,
    justifyContent: "flex-end",
    padding: 15,
    borderRadius: 10,
    overflow: "hidden",
  },

  text: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },

  button: {
  backgroundColor: "red",
    marginTop: 25,
    padding: 15,
    borderRadius: 15,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },

  info: {
    marginTop: 25,
},

infoTitle: {
fontSize: 20,
fontWeight: "bold",
marginBottom: 5,
},
});
