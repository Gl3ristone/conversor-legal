import * as React from "react";
import {
  Alert,
  Image,
  Platform, 
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import "react-native-gesture-handler";

import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { enableScreens } from "react-native-screens";

import { getApp, getApps, initializeApp } from "firebase/app";
import {
  createUserWithEmailAndPassword,
  getAuth,
  signInWithEmailAndPassword,
} from "firebase/auth";

enableScreens();

const firebaseConfig = {
  apiKey: "AIzaSyAEbLF2VW-UNaTXmP3JSC5jS_N0gBKEDDs",
  authDomain: "davietomefirebase.firebaseapp.com",
  projectId: "davietomefirebase",
  storageBucket: "davietomefirebase.firebasestorage.app",
  messagingSenderId: "675434031497",
  appId: "1:675434031497:web:e430afe609443d7addd958",
  measurementId: "G-83L5H4XEMX"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);

function HomeScreen({ navigation }) {
  const [email, setEmail] = React.useState("");
  const [senha, setSenha] = React.useState("");

  const fazerLogin = async () => {
    if (!email || !senha) {
      if (Platform.OS === "web") {
        window.alert("Erro: Preencha email e senha");
      } else {
        Alert.alert("Erro", "Preencha email e senha");
      }
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email, senha);

      if (Platform.OS === "web") {
        window.alert("Login realizado com sucesso!");
        navigation.replace("Dinheiro");
      } else {
        Alert.alert("Sucesso", "Login realizado com sucesso!", [
          { text: "OK", onPress: () => navigation.replace("Dinheiro") },
        ]);
      }
    } catch (error) {
      console.log("ERRO COMPLETO:", error);
      const msgErro = error?.message || "Erro desconhecido";

      if (Platform.OS === "web") {
        window.alert("Erro: " + msgErro);
      } else {
        Alert.alert("Erro", msgErro);
      }
    }
  };

  return (
    <View style={styles.containerApp}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Bem-vindo</Text>
        <Text style={styles.headerSubtitle}>Faça seu login</Text>
      </View>

      <View style={styles.mainCard}>
        <Text style={styles.sectionTitle}>Acessar conta</Text>

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.inputModern}
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.label}>Senha</Text>
        <TextInput
          style={styles.inputModern}
          value={senha}
          onChangeText={setSenha}
          secureTextEntry
        />

        <TouchableOpacity style={styles.primaryButton} onPress={fazerLogin}>
          <Text style={styles.primaryButtonText}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => navigation.navigate("Cadastro")}
        >
          <Text style={styles.secondaryButtonText}>Criar nova conta</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function CadastroScreen({ navigation }) {
  const [email, setEmail] = React.useState("");
  const [senha, setSenha] = React.useState("");

  const cadastrar = async () => {
    if (!email || !senha) {
      if (Platform.OS === "web") {
        window.alert("Erro: Preencha email e senha");
      } else {
        Alert.alert("Erro", "Preencha email e senha");
      }
      return;
    }

    try {
      await createUserWithEmailAndPassword(auth, email, senha);

      if (Platform.OS === "web") {
        window.alert("Cadastro realizado com sucesso!");
        navigation.replace("Home");
      } else {
        Alert.alert("Sucesso", "Cadastro realizado com sucesso!", [
          { text: "OK", onPress: () => navigation.replace("Home") },
        ]);
      }
    } catch (error) {
      console.log("ERRO COMPLETO:", error);
      const msgErro = error?.message || "Erro desconhecido";

      if (Platform.OS === "web") {
        window.alert("Erro: " + msgErro);
      } else {
        Alert.alert("Erro", msgErro);
      }
    }
  };

  return (
    <View style={styles.containerApp}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Cadastro</Text>
        <Text style={styles.headerSubtitle}>Crie sua conta</Text>
      </View>

      <View style={styles.mainCard}>
        <Text style={styles.sectionTitle}>Novo usuário</Text>

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.inputModern}
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.label}>Senha</Text>
        <TextInput
          style={styles.inputModern}
          value={senha}
          onChangeText={setSenha}
          secureTextEntry
        />

        <TouchableOpacity style={styles.primaryButton} onPress={cadastrar}>
          <Text style={styles.primaryButtonText}>Cadastrar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function DinheiroScreen() {
  const [cotacao, setCotacao] = React.useState({});

  const carregarDados = () => {
    fetch("https://economia.awesomeapi.com.br/json/all")
      .then((res) => res.json())
      .then(setCotacao)
      .catch((error) => console.log(error));
  };

  React.useEffect(() => {
    carregarDados();
  }, []);

  const getFlagUrl = (code) => {
    const map = {
      USD: "us",
      EUR: "eu",
      GBP: "gb",
      ARS: "ar",
      CAD: "ca",
      AUD: "au",
      JPY: "jp",
      CHF: "ch",
      CNY: "cn",
      ILS: "il",
    };

    return map[code]
      ? `https://flagcdn.com/w80/${map[code]}.png`
      : "https://flagcdn.com/w80/br.png";
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.top}>
        <Text style={styles.title}>Convertendo</Text>
        <Text style={styles.title}>
          Dinheiros <Text style={styles.titlePro}>BARATO</Text>
        </Text>
      </View>

      <View style={styles.cardMainMoedas}>
        <Text style={styles.cardTitle}>Cotação Atual</Text>
        <TouchableOpacity style={styles.btn} onPress={carregarDados}>
          <Text style={styles.btnText}>ATUALIZE 🕛</Text>
        </TouchableOpacity>
        <Text style={styles.cardSub}>
          Atualizado:{" "}
          {new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </Text>

        {Object.keys(cotacao)
          .sort()
          .map((key, i) => {
            const item = cotacao[key];
            if (!item) return null;

            const variacao = parseFloat(item.pctChange);
            const up = variacao >= 0;

            return (
              <View key={i} style={styles.cardCurrency}>
                <View style={styles.left}>
                  <View style={styles.flagsContainer}>
                    <Image
                      source={{ uri: "https://flagcdn.com/w80/br.png" }}
                      style={styles.flagBack}
                    />
                    <Image
                      source={{ uri: getFlagUrl(item.code) }}
                      style={styles.flagFront}
                    />
                  </View>

                  <View>
                    <Text style={styles.code}>{item.code} / BRL</Text>
                    <Text style={styles.desc}>1 {item.name.split("/")[0]}</Text>
                  </View>
                </View>

                <View style={{ alignItems: "flex-end" }}>
                  <Text style={styles.value}>
                    R$ {parseFloat(item.bid).toFixed(2).replace(".", ",")}
                  </Text>

                
                </View>
              </View>
            );
          })}

        
      </View>
    </ScrollView>
  );
}

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Cadastro" component={CadastroScreen} />
        <Stack.Screen name="Dinheiro" component={DinheiroScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  containerApp: { flex: 1, backgroundColor: "#1c2854" },

  header: {
    backgroundColor: "#1c2854",
    paddingTop: 60,
    paddingBottom: 40,
    alignItems: "center",

  },

  headerTitle: { color: "#ffffffc4", fontSize: 22, fontWeight: "bold" },
  headerSubtitle: { color: "#aab4d6", fontSize: 16 },

  mainCard: {
    backgroundColor: "#838383",
    margin: 0,
    marginTop: 0,
    padding: 0,
    elevation: 5,
    borderRadius:5
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },

  label: { marginTop: 10 },

  inputModern: {
    backgroundColor: "#f9fafc",
    borderRadius: 12,
    padding: 12,
    marginTop: 5,
  },

  primaryButton: {
    backgroundColor: "#1c2854",
    padding: 15,
    borderRadius: 25,
    marginTop: 20,
    alignItems: "center",
  },

  primaryButtonText: { color: "#fff", fontWeight: "bold" },

  secondaryButton: { marginTop: 15, alignItems: "center" },
  secondaryButtonText: { color: "#2f3e9e" },

  container: { flex: 1, backgroundColor: "#f2f3f7" },

  top: {
    backgroundColor: "#1c2854",
    paddingTop: 70,
    paddingBottom: 60,
    alignItems: "center",

  },

  title: { color: "#fff", fontSize: 28, fontWeight: "bold" },
  titlePro: { color: "#00c3ff" },

  cardMainMoedas: {
    backgroundColor: "#fff",
    margin: 20,
    marginTop: -40,
    padding: 20,
  },

  cardTitle: { textAlign: "center", fontSize: 20, fontWeight: "bold" },
  cardSub: { textAlign: "center", color: "#888", marginBottom: 20 },

  cardCurrency: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 12,
    borderRadius: 0,
    borderBottomWidth:1,
    marginBottom: 10,
    backgroundColor: "#fffdfd",
    borderColor: "#000000"
  },

  left: { flexDirection: "row", alignItems: "center" },

  flagsContainer: { width: 44, height: 44, marginRight: 10, borderRadius: 10 },

  flagBack: {
    width: 28,
    height: 28,
    position: "absolute",
    bottom: 0,
    right: 0,
    borderRadius: 50
  },
  flagFront: { width: 28, height: 28, position: "absolute", top: 0, left: 0, borderRadius: 10 },

  code: { fontWeight: "bold" },
  desc: { fontSize: 12, color: "#777" },

  value: { fontWeight: "bold" },

  btn: {
    backgroundColor: "#111548",
    padding: 15,
    borderRadius: 30,
    alignItems: "center",
    marginTop: 10,
  },

  btnText: { color: "#00c3ff", fontWeight: "bold" },
});
