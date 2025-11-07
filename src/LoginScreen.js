// src/LoginScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
} from "react-native";
import { auth } from "../config/firebaseConfig";
import {
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [nome, setNome] = useState("");
  const [modoCadastro, setModoCadastro] = useState(false);
  const [loading, setLoading] = useState(false);

  // Função de login (modificada para navegar pra Home)
  const handleLogin = async () => {
    if (!email || !senha) {
      Alert.alert("Atenção", "Preencha todos os campos.");
      return;
    }

    try {
      setLoading(true);
      await signInWithEmailAndPassword(auth, email, senha);
      setLoading(false);
      Alert.alert("Bem-vindo(a)!", "Login realizado com sucesso 🎉");
      // navega e substitui a pilha, assim usuário não volta pro login com "voltar"
      navigation.replace("Home");
    } catch (error) {
      setLoading(false);
      console.log(error);
      if (error.code === "auth/user-not-found") {
        Alert.alert("Erro", "Usuário não encontrado.");
      } else if (error.code === "auth/wrong-password") {
        Alert.alert("Erro", "Senha incorreta.");
      } else {
        Alert.alert("Erro", "Não foi possível fazer login.");
      }
    }
  };

  // Função de cadastro (modificada para navegar pra Home)
  const handleCadastro = async () => {
    if (!nome || !email || !senha) {
      Alert.alert("Atenção", "Preencha todos os campos para se cadastrar.");
      return;
    }

    try {
      setLoading(true);
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        senha
      );

      // adiciona displayName
      try {
        await updateProfile(userCredential.user, { displayName: nome });
      } catch (upErr) {
        console.log("Erro ao atualizar perfil:", upErr);
      }

      setLoading(false);
      Alert.alert("Sucesso", "Conta criada com sucesso 🎉");
      // navega direto pra Home
      navigation.replace("Home");
    } catch (error) {
      setLoading(false);
      console.log(error);
      if (error.code === "auth/email-already-in-use") {
        Alert.alert("Erro", "E-mail já está em uso.");
      } else if (error.code === "auth/weak-password") {
        Alert.alert("Erro", "A senha deve ter pelo menos 6 caracteres.");
      } else {
        Alert.alert("Erro", "Não foi possível criar a conta.");
      }
    }
  };

  // Recuperação de senha (mantida)
  const handleEsqueciSenha = async () => {
    if (!email) {
      Alert.alert("Atenção", "Digite seu e-mail para redefinir a senha.");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);
      Alert.alert(
        "E-mail Enviado!",
        "Verifique sua caixa de entrada para redefinir a senha."
      );
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Não foi possível enviar o e-mail de redefinição.");
    }
  };

  return (
    <View style={styles.container}>
      {/* Logo e nome do app */}
      <View style={styles.logoContainer}>
        <Image
          source={{
            uri: "https://cdn-icons-png.flaticon.com/512/5087/5087579.png",
          }}
          style={styles.logo}
        />
        <Text style={styles.logoText}>AVVI</Text>
      </View>

      <Text style={styles.title}>
        {modoCadastro ? "Crie sua conta" : "Acesse sua conta"}
      </Text>

      {modoCadastro && (
        <TextInput
          style={styles.input}
          placeholder="Nome completo"
          value={nome}
          onChangeText={setNome}
        />
      )}

      <TextInput
        style={styles.input}
        placeholder="E-mail"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Senha"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
      />

      <TouchableOpacity
        style={[styles.button, loading && { opacity: 0.7 }]}
        onPress={modoCadastro ? handleCadastro : handleLogin}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading
            ? modoCadastro
              ? "Criando..."
              : "Entrando..."
            : modoCadastro
            ? "Criar Conta"
            : "Entrar"}
        </Text>
      </TouchableOpacity>

      {!modoCadastro && (
        <TouchableOpacity onPress={handleEsqueciSenha}>
          <Text style={styles.link}>Esqueci minha senha</Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity
        onPress={() => setModoCadastro(!modoCadastro)}
        style={{ marginTop: 20 }}
      >
        <Text style={styles.switchText}>
          {modoCadastro ? "Já tem conta? Entrar" : "Não tem conta? Criar uma"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

// 🎨 Estilo pastel marrom claro
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F2E8DC",
    padding: 20,
  },
  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
  },
  logo: {
    width: 60,
    height: 60,
    marginRight: 10,
  },
  logoText: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#4E342E",
    letterSpacing: 2,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#5D4037",
    marginBottom: 20,
  },
  input: {
    width: "100%",
    height: 50,
    backgroundColor: "#fff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#BCAAA4",
    paddingHorizontal: 15,
    marginBottom: 15,
  },
  button: {
    width: "100%",
    height: 50,
    backgroundColor: "#8D6E63",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 16,
  },

  link: {
    color: "#6D4C41",
    marginTop: 15,
    textDecorationLine: "underline",
  },
  switchText: {
    color: "#4E342E",
    fontWeight: "600",
  },
});

export default LoginScreen;
         