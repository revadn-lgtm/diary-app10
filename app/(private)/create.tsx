
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    Pressable,
    ScrollView,
    StatusBar,
    Text,
    TextInput,
    View,
} from "react-native";
import { today } from "../../src/api";
import GardenDecor from "../../src/components/GardenDecor";
import { runDiary } from "../../src/diarySlice";
import { useAppDispatch, useAppSelector } from "../../src/store";
import { styles } from "../../src/ui";

export default function Create() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { busy, error } = useAppSelector(s => s.diary);

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [mood, setMood] = useState(" ");

  async function save() {
    try {
      await dispatch(
        runDiary({
          method: "POST",
          data: {
            title,
            body,
            mood,
            diary_date: today(),
          },
        })
      ).unwrap();

      router.back();
    } catch {
      // error ditampilkan dari Redux
    }
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#FFF9F5" }}>
      <StatusBar barStyle="dark-content" />

      <GardenDecor />

      <ScrollView
        contentContainerStyle={{
          padding: 22,
          paddingTop: 35,
          paddingBottom: 40,
          gap: 16,
        }}
        keyboardShouldPersistTaps="handled"
      >
        <Text
          style={{
            fontSize: 30,
            fontWeight: "bold",
            color: "#52675A",
          }}
        >
          My Little Diary 🌷
        </Text>

        <Text
          style={{
            fontSize: 15,
            color: "#94A69A",
            marginBottom: 5,
          }}
        >
          Tulis cerita kecilmu hari ini 🍓
        </Text>

        <View
          style={{
            backgroundColor: "#E5F1E7",
            borderRadius: 24,
            padding: 20,
            gap: 16,
            borderWidth: 1,
            borderColor: "#D5E8D9",
          }}
        >
          <Text
            style={{
              fontSize: 20,
              fontWeight: "bold",
              color: "#52675A",
            }}
          >
            ✿ Diary Baru
          </Text>

          <Text style={{ color: "#718678", fontWeight: "600" }}>
            Judul cerita
          </Text>

          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: "#FFFFFF",
                borderColor: "#D7E8DA",
              },
            ]}
            placeholder="Hari yang menyenangkan..."
            placeholderTextColor="#A0B1A4"
            value={title}
            onChangeText={setTitle}
            maxLength={150}
          />

          <Text style={{ color: "#718678", fontWeight: "600" }}>
            Ceritakan harimu
          </Text>

          <TextInput
            style={[
              styles.input,
              {
                minHeight: 160,
                textAlignVertical: "top",
                backgroundColor: "#FFFFFF",
                borderColor: "#D7E8DA",
              },
            ]}
            multiline
            placeholder="Apa yang terjadi hari ini? 🌸"
            placeholderTextColor="#A0B1A4"
            value={body}
            onChangeText={setBody}
          />

          <Text style={{ color: "#718678", fontWeight: "600" }}>
            Mood hari ini
          </Text>

          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: "#FFFFFF",
                borderColor: "#D7E8DA",
              },
            ]}
            placeholder="Contoh: Happy, Sedih, Semangat"
            placeholderTextColor="#A0B1A4"
            value={mood}
            onChangeText={setMood}
            maxLength={20}
          />

          {error ? (
            <Text style={styles.error}>{error}</Text>
          ) : null}

          <Pressable
            onPress={save}
            disabled={busy || !title.trim() || !body.trim()}
            style={{
              backgroundColor:
                busy || !title.trim() || !body.trim()
                  ? "#D9C8CE"
                  : "#D98CA7",
              padding: 16,
              borderRadius: 18,
              alignItems: "center",
              marginTop: 5,
            }}
          >
            <Text
              style={{
                color: "#FFFFFF",
                fontWeight: "bold",
                fontSize: 16,
              }}
            >
              {busy ? "Menyimpan Diary... 🌷" : "Simpan Diary 🍓"}
            </Text>
          </Pressable>
        </View>

        <Text
          style={{
            textAlign: "center",
            color: "#94A69A",
            fontSize: 13,
            marginTop: 5,
          }}
        >
          Little memories, lovely days 🌸
        </Text>
      </ScrollView>
    </View>
  );
}
