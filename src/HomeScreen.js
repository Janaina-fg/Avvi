import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import { auth } from "../config/firebaseConfig";
import { signOut } from "firebase/auth";

const HomeScreen = ({ navigation }) => {
  const user = auth.currentUser;

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigation.replace("Login");
    } catch (error) {
      console.log(error);
      alert("Erro ao sair.");
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Image
          source={{
            uri: "https://cdn-icons-png.flaticon.com/512/5087/5087579.png",
          }}
          style={styles.logo}
        />
        <Text style={styles.logoText}>AVVI</Text>
      </View>

      <Text style={styles.welcomeText}>
        Bem-vindo(a), {user?.displayName || "Usuário"}!
      </Text>

      <Text style={styles.emailText}>{user?.email}</Text>

      <TouchableOpacity style={styles.button} onPress={handleLogout}>
        <Text style={styles.buttonText}>Sair</Text>
      </TouchableOpacity>
    </View>
  );
};

// 🎨 mesmo estilo pastel
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2E8DC",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 40,
  },
  logo: {
    width: 70,
    height: 70,
    marginRight: 10,
  },
  logoText: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#4E342E",
  },
  welcomeText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#5D4037",
    marginBottom: 10,
  },
  emailText: {
    fontSize: 16,
    color: "#6D4C41",
    marginBottom: 40,
  },
  button: {
    backgroundColor: "#8D6E63",
    paddingVertical: 15,
    paddingHorizontal: 50,
    borderRadius: 10,
  },
  buttonText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default HomeScreen;
