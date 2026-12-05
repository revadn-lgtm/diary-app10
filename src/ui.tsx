import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
    Pressable,
    StyleSheet,
    TextInput,
    View
} from "react-native";

export function Password({
  value,
  onChange,
  label = "Password",
}: {
  value: string;
  onChange: (s: string) => void;
  label?: string;
}) {
  const [visible, setVisible] = useState(false);

  return (
    <View style={styles.row}>
      <TextInput
        style={[styles.input, { flex: 1 }]}
        value={value}
        onChangeText={onChange}
        placeholder={label}
        placeholderTextColor="#9AAB9F"
        autoCapitalize="none"
        secureTextEntry={!visible}
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={
          visible ? "Sembunyikan password" : "Lihat password"
        }
        onPress={() => setVisible(!visible)}
      >
        <Ionicons
          name={visible ? "eye-off" : "eye"}
          size={24}
          color="#52675A"
        />
      </Pressable>
    </View>
  );
}

export const styles = StyleSheet.create({
  page: {
    flex: 1,
    padding: 20,
    gap: 14,
    backgroundColor: "#FFF9F5",
  },
  title: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#52675A",
    marginBottom: 8,
  },
  input: {
    padding: 13,
    borderWidth: 1,
    borderColor: "#DDE9DF",
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    color: "#52675A",
    fontSize: 15,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#DDE9DF",
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
  },
  card: {
    padding: 16,
    backgroundColor: "#DDEFE2",
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#C9E4D0",
  },
  error: {
    color: "#C05B79",
  },
});
