
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    Button,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

import { api } from "../../src/api";
import GardenDecor from "../../src/components/GardenDecor";
import { Password } from "../../src/ui";

export default function Register() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function register() {
    if (
      !name.trim() ||
      !email.trim() ||
      password.length < 8 ||
      password !== confirm
    ) {
      setError(
        "Lengkapi data dan samakan password (minimal 8 karakter)"
      );
      return;
    }

    setBusy(true);
    setError("");

    try {
      await api("/api/auth/register", "POST", {
        name,
        email,
        password,
      });

      router.replace("/login");
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <View style={styles.container}>
      <GardenDecor />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.card}>
            <Text style={styles.flower}>🌷 🍓 🌸</Text>

            <Text style={styles.title}>
              Create Account
            </Text>

            <Text style={styles.subtitle}>
              Let's make your little diary together
            </Text>

            <View style={styles.form}>
              <Text style={styles.label}>Nama Lengkap</Text>

              <TextInput
                style={styles.input}
                placeholder="Masukkan nama kamu"
                placeholderTextColor="#A2B1A5"
                value={name}
                onChangeText={setName}
              />

              <Text style={styles.label}>Email</Text>

              <TextInput
                style={styles.input}
                placeholder="Masukkan email kamu"
                placeholderTextColor="#A2B1A5"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
              />

              <Text style={styles.label}>Password</Text>

              <Password
                value={password}
                onChange={setPassword}
              />

              <Text style={styles.label}>Ulangi Password</Text>

              <Password
                value={confirm}
                onChange={setConfirm}
                label="Ulangi password"
              />

              <View style={styles.button}>
                <Button
                  title={busy ? "Memproses..." : "Daftar ♡"}
                  onPress={register}
                  disabled={busy}
                  color="#C97891"
                />
              </View>

              {!!error && (
                <Text style={styles.error}>{error}</Text>
              )}

              <Text style={styles.registerText}>
                Sudah punya akun?
              </Text>

              <Text
                style={styles.link}
                onPress={() => router.replace("/login")}
              >
                Kembali ke Login ♡
              </Text>
            </View>

            <Text style={styles.footer}>
              Made with love 🌷
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF9F5",
  },
  scroll: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 22,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 26,
    padding: 24,
    borderWidth: 1,
    borderColor: "#F4DCE5",
    shadowColor: "#C97891",
    shadowOpacity: 0.12,
    shadowRadius: 15,
    elevation: 5,
  },
  flower: {
    fontSize: 34,
    textAlign: "center",
    marginBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    color: "#52675A",
  },
  subtitle: {
    fontSize: 13,
    textAlign: "center",
    color: "#9AAB9F",
    marginTop: 8,
    marginBottom: 25,
  },
  form: {
    gap: 12,
  },
  label: {
    color: "#52675A",
    fontWeight: "600",
    fontSize: 14,
  },
  input: {
    backgroundColor: "#FFF9F5",
    borderWidth: 1,
    borderColor: "#E8DCE0",
    borderRadius: 14,
    padding: 13,
    color: "#52675A",
    fontSize: 15,
  },
  button: {
    backgroundColor: "#F8DDE7",
    borderRadius: 14,
    overflow: "hidden",
    marginTop: 10,
    paddingVertical: 3,
  },
  error: {
    color: "#C05B79",
    textAlign: "center",
  },
  registerText: {
    textAlign: "center",
    color: "#87978A",
    marginTop: 12,
  },
  link: {
    color: "#C97891",
    textAlign: "center",
    fontWeight: "bold",
  },
  footer: {
    color: "#B6A5A9",
    textAlign: "center",
    marginTop: 25,
    fontSize: 12,
  },
});
