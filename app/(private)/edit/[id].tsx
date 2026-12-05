
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    Pressable,
    ScrollView,
    StatusBar,
    Text,
    TextInput,
    View,
} from "react-native";
import type { Diary } from "../../../src/api";
import GardenDecor from "../../../src/components/GardenDecor";
import { runDiary } from "../../../src/diarySlice";
import { useAppDispatch, useAppSelector } from "../../../src/store";
import { styles } from "../../../src/ui";

export default function Edit() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const dispatch = useAppDispatch();

  const { entries, busy, error } = useAppSelector(s => s.diary);
  const entry = entries.find(e => e.id === Number(id));

  useEffect(() => {
    dispatch(runDiary({ method: "GET" }));
  }, [dispatch]);

  if (!entry) {
    return (
      <View style={styles.page}>
        <StatusBar barStyle="dark-content" />
        <GardenDecor />

        <Text style={styles.title}>
          {busy ? "Memuat Diary... 🌷" : error || "Diary tidak ditemukan"}
        </Text>
      </View>
    );
  }

  return <EditForm key={entry.id} entry={entry} />;
}

function EditForm({ entry }: { entry: Diary }) {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const { busy, error } = useAppSelector(s => s.diary);

  const [title, setTitle] = useState(entry.title);
  const [body, setBody] = useState(entry.body);
  const [mood, setMood] = useState(entry.mood);

  async function save() {
    try {
      await dispatch(
        runDiary({
          method: "PUT",
          id: entry.id,
          data: {
            title,
            body,
            mood,
            diary_date: entry.diary_date,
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
          Edit My Diary 🌷
        </Text>

        <Text
          style={{
            color: "#94A69A",
            fontSize: 15,
            marginBottom: 5,
          }}
        >
          Ubah ceritamu menjadi kenangan yang lebih indah 🍓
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
            ✿ Perbarui Catatan
          </Text>

          <Text style={{ color: "#718678", fontWeight: "600" }}>
            Judul Diary
          </Text>

          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: "#FFFFFF",
                borderColor: "#D7E8DA",
              },
            ]}
            placeholder="Judul diary"
            placeholderTextColor="#A0B1A4"
            value={title}
            onChangeText={setTitle}
            maxLength={150}
          />

          <Text style={{ color: "#718678", fontWeight: "600" }}>
            Isi Cerita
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
            placeholder="Tulis ceritamu di sini 🌸"
            placeholderTextColor="#A0B1A4"
            value={body}
            onChangeText={setBody}
          />

          <Text style={{ color: "#718678", fontWeight: "600" }}>
            Mood
          </Text>

          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: "#FFFFFF",
                borderColor: "#D7E8DA",
              },
            ]}
            placeholder="Mood hari ini"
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
              {busy ? "Menyimpan Perubahan..." : "Simpan Perubahan 🍓"}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => router.back()}
            style={{
              backgroundColor: "#FFFFFF",
              padding: 15,
              borderRadius: 18,
              alignItems: "center",
              borderWidth: 1,
              borderColor: "#D7E8DA",
            }}
          >
            <Text style={{ color: "#52675A", fontWeight: "bold" }}>
              Batal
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
          Every little memory matters ♡
        </Text>
      </ScrollView>
    </View>
  );
}
