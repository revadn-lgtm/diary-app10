
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    Pressable,
    ScrollView,
    StatusBar,
    Text,
    View,
} from "react-native";
import GardenDecor from "../../../src/components/GardenDecor";
import { runDiary } from "../../../src/diarySlice";
import { useAppDispatch, useAppSelector } from "../../../src/store";
import { styles } from "../../../src/ui";

export default function Detail() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const dispatch = useAppDispatch();

  const { entries, busy, error } = useAppSelector(s => s.diary);
  const entry = entries.find(e => e.id === Number(id));

  const [confirm, setConfirm] = useState(false);

  useEffect(() => {
    dispatch(runDiary({ method: "GET" }));
  }, [dispatch]);

  async function remove() {
    if (!entry) return;

    try {
      await dispatch(
        runDiary({ method: "DELETE", id: entry.id })
      ).unwrap();

      router.replace("/");
    } catch {
      // error ditampilkan dari Redux
    }
  }

  if (!entry) {
    return (
      <View style={styles.page}>
        <StatusBar barStyle="dark-content" />
        <GardenDecor />

        <Text style={styles.title}>
          Diary tidak ditemukan 🌷
        </Text>

        <Text>
          {busy ? "Memuat diary..." : error || "Catatan tidak tersedia"}
        </Text>

        <Pressable
          onPress={() => router.replace("/")}
          style={{
            backgroundColor: "#D98CA7",
            padding: 15,
            borderRadius: 16,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "#FFFFFF", fontWeight: "bold" }}>
            Kembali ke Home
          </Text>
        </Pressable>
      </View>
    );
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
          gap: 18,
        }}
      >
        <Text
          style={{
            fontSize: 28,
            fontWeight: "bold",
            color: "#52675A",
          }}
        >
          My Diary 🌸
        </Text>

        <Text style={{ color: "#94A69A" }}>
          Sebuah cerita kecil dari harimu 🍓
        </Text>

        <View
          style={{
            backgroundColor: "#E5F1E7",
            padding: 22,
            borderRadius: 24,
            borderWidth: 1,
            borderColor: "#D5E8D9",
            gap: 18,
          }}
        >
          <Text
            style={{
              fontSize: 24,
              fontWeight: "bold",
              color: "#52675A",
            }}
          >
            {entry.mood.trim() ? `${entry.mood} ` : "🌷 "}
            {entry.title}
          </Text>

          <View
            style={{
              backgroundColor: "#F8DDE7",
              alignSelf: "flex-start",
              paddingHorizontal: 14,
              paddingVertical: 8,
              borderRadius: 14,
            }}
          >
            <Text style={{ color: "#A85D78", fontWeight: "600" }}>
              📅 {entry.diary_date}
            </Text>
          </View>

          <View
            style={{
              height: 1,
              backgroundColor: "#C9E4D0",
            }}
          />

          <Text
            style={{
              fontSize: 16,
              lineHeight: 27,
              color: "#52675A",
            }}
          >
            {entry.body}
          </Text>

          <Text
            style={{
              textAlign: "right",
              color: "#94A69A",
              marginTop: 8,
            }}
          >
            Made with love ♡
          </Text>
        </View>

        <Pressable
          disabled={busy}
          onPress={() =>
            router.push({
              pathname: "/edit/[id]",
              params: { id: String(entry.id) },
            })
          }
          style={{
            backgroundColor: "#D98CA7",
            padding: 16,
            borderRadius: 18,
            alignItems: "center",
          }}
        >
          <Text
            style={{
              color: "#FFFFFF",
              fontWeight: "bold",
              fontSize: 16,
            }}
          >
            ✏️ Edit Diary
          </Text>
        </Pressable>

        {confirm ? (
          <View
            style={{
              backgroundColor: "#F8DDE7",
              padding: 18,
              borderRadius: 20,
              gap: 12,
            }}
          >
            <Text
              style={{
                color: "#A85D78",
                fontWeight: "bold",
                fontSize: 17,
              }}
            >
              🥺 Yakin ingin menghapus diary ini?
            </Text>

            <Text style={{ color: "#A85D78" }}>
              Catatan ini akan dihapus secara permanen.
            </Text>

            <Pressable
              disabled={busy}
              onPress={remove}
              style={{
                backgroundColor: "#C05B79",
                padding: 14,
                borderRadius: 15,
                alignItems: "center",
              }}
            >
              <Text style={{ color: "#FFFFFF", fontWeight: "bold" }}>
                {busy ? "Menghapus..." : "Ya, Hapus Diary"}
              </Text>
            </Pressable>

            <Pressable
              onPress={() => setConfirm(false)}
              style={{
                backgroundColor: "#FFFFFF",
                padding: 14,
                borderRadius: 15,
                alignItems: "center",
              }}
            >
              <Text style={{ color: "#52675A", fontWeight: "bold" }}>
                Batal
              </Text>
            </Pressable>
          </View>
        ) : (
          <Pressable
            disabled={busy}
            onPress={() => setConfirm(true)}
            style={{
              backgroundColor: "#FFFFFF",
              padding: 16,
              borderRadius: 18,
              alignItems: "center",
              borderWidth: 1,
              borderColor: "#F0C7D5",
            }}
          >
            <Text
              style={{
                color: "#C05B79",
                fontWeight: "bold",
                fontSize: 16,
              }}
            >
              🗑️ Hapus Diary
            </Text>
          </Pressable>
        )}

        {error ? (
          <Text style={styles.error}>{error}</Text>
        ) : null}
      </ScrollView>
    </View>
  );
}
