
import { Link } from "expo-router";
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

import type { LoginResult } from "../../src/api";
import { api } from "../../src/api";
import { signedIn } from "../../src/authSlice";
import GardenDecor from "../../src/components/GardenDecor";
import { saveToken } from "../../src/session";
import { useAppDispatch } from "../../src/store";
import { Password } from "../../src/ui";

export default function Login() {
  const dispatch = useAppDispatch();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function login() {
    setBusy(true);
    setError("");

    try {
      const result = await api<LoginResult>(
        "/api/auth/login",
        "POST",
        { email, password }
      );

      await saveToken(result.token);
      dispatch(signedIn(result));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <View style={loginStyles.container}>
      <GardenDecor />

      <KeyboardAvoidingView
        style={loginStyles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={loginStyles.scroll}
          keyboardShouldPersistTaps="handled"
        >
          <View style={loginStyles.card}>
            <Text style={loginStyles.flower}>🌸 🍓 🌷</Text>

            <Text style={loginStyles.title}>
              My Little Diary
            </Text>

            <Text style={loginStyles.subtitle}>
              A little space for your lovely memories
            </Text>

            <View style={loginStyles.form}>
              <Text style={loginStyles.label}>Email</Text>

              <TextInput
                style={loginStyles.input}
                placeholder="Masukkan email kamu"
                placeholderTextColor="#A2B1A5"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
              />

              <Text style={loginStyles.label}>Password</Text>

              <Password
                value={password}
                onChange={setPassword}
              />

              <View style={loginStyles.button}>
                <Button
                  title={busy ? "Memproses..." : "Login ♡"}
                  onPress={login}
                  disabled={busy}
                  color="#C97891"
                />
              </View>

              {!!error && (
                <Text style={loginStyles.error}>
                  {error}
                </Text>
              )}

              <Text style={loginStyles.registerText}>
                Belum punya akun?
              </Text>

              <Link href="/register" style={loginStyles.link}>
                Daftar di sini ♡
              </Link>
            </View>

            <Text style={loginStyles.footer}>
              Made with love 🌷
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const loginStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF9F5",
  },
  flex: {
    flex: 1,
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
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    color: "#52675A",
  },
  subtitle: {
    fontSize: 13,
    textAlign: "center",
    color: "#9AAB9F",
    marginTop: 8,
    marginBottom: 28,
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
    marginTop: 28,
    fontSize: 12,
  },
});
