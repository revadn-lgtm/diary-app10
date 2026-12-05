
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    FlatList,
    Pressable,
    StatusBar,
    StyleSheet,
    Text,
    View
} from "react-native";

import { signedOut } from "../../src/authSlice";
import GardenDecor from "../../src/components/GardenDecor";
import { runDiary } from "../../src/diarySlice";
import { clearToken } from "../../src/session";
import { useAppDispatch, useAppSelector } from "../../src/store";

export default function Home() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const user = useAppSelector(s => s.auth.user);
  const { entries, busy, error } = useAppSelector(s => s.diary);

  const [logoutError, setLogoutError] = useState("");
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    dispatch(runDiary({ method: "GET" }));
  }, [dispatch]);

  async function logout() {
    setLeaving(true);

    try {
      await clearToken();
      dispatch(signedOut());
    } catch {
      setLogoutError("Gagal menghapus sesi, coba lagi");
    } finally {
      setLeaving(false);
    }
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <GardenDecor />

      <View style={styles.header}>
        <Text style={styles.greeting}>Hello, {user?.name}! 🌷</Text>
        <Text style={styles.subtitle}>
          Welcome to your little garden of memories
        </Text>
        <Text style={styles.decoration}>🌸 🍓 🌼</Text>
      </View>

      <View style={styles.buttonRow}>
        <Pressable
          style={styles.addButton}
          disabled={busy || leaving}
          onPress={() => router.push("/create")}
        >
          <Text style={styles.addButtonText}>＋ Tambah Diary</Text>
        </Pressable>

        <Pressable
          style={styles.logoutButton}
          disabled={busy || leaving}
          onPress={logout}
        >
          <Text style={styles.logoutText}>Logout</Text>
        </Pressable>
      </View>

      {!!(logoutError || error) && (
        <Text style={styles.error}>{logoutError || error}</Text>
      )}

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>My Little Memories</Text>
        <Text style={styles.count}>{entries.length} catatan ♡</Text>
      </View>

      <FlatList
        data={entries}
        keyExtractor={item => String(item.id)}
        contentContainerStyle={styles.list}
        refreshing={busy}
        onRefresh={() => dispatch(runDiary({ method: "GET" }))}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyEmoji}>🍓 🌷</Text>
            <Text style={styles.emptyTitle}>Belum ada diary</Text>
            <Text style={styles.emptyText}>
              Yuk, mulai tulis cerita harimu!
            </Text>
          </View>
        }
        renderItem={({ item, index }) => (
          <Pressable
            style={[
              styles.card,
              index % 2 === 0 ? styles.greenCard : styles.pinkCard,
            ]}
            disabled={busy || leaving}
            onPress={() =>
              router.push({
                pathname: "/detail/[id]",
                params: { id: String(item.id) },
              })
            }
          >
            <View style={styles.cardTop}>
              <Text style={styles.mood}>{item.mood || "🌷"}</Text>
              <Text style={styles.date}>{item.diary_date}</Text>
            </View>

            <Text style={styles.diaryTitle}>{item.title}</Text>

            <Text style={styles.body} numberOfLines={2}>
              {item.body}
            </Text>

            <Text style={styles.readMore}>Baca selengkapnya ♡</Text>
          </Pressable>
        )}
      />

      <Text style={styles.footer}>
        Made with love in your little garden 🍓
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF9F5",
    paddingTop: 18,
    paddingHorizontal: 18,
  },
  header: {
    paddingTop: 28,
    paddingBottom: 22,
  },
  greeting: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#52675A",
  },
  subtitle: {
    color: "#94A69A",
    fontSize: 13,
    marginTop: 7,
  },
  decoration: {
    fontSize: 25,
    marginTop: 14,
  },
  buttonRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 24,
  },
  addButton: {
    flex: 1,
    backgroundColor: "#F4D3DF",
    borderRadius: 15,
    padding: 14,
    alignItems: "center",
  },
  addButtonText: {
    color: "#895366",
    fontWeight: "bold",
    fontSize: 14,
  },
  logoutButton: {
    backgroundColor: "#DDEFE2",
    borderRadius: 15,
    padding: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  logoutText: {
    color: "#52675A",
    fontWeight: "bold",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#52675A",
  },
  count: {
    fontSize: 12,
    color: "#C97891",
  },
  list: {
    paddingBottom: 20,
  },
  card: {
    borderRadius: 19,
    padding: 17,
    marginBottom: 13,
    borderWidth: 1,
  },
  greenCard: {
    backgroundColor: "#E5F1E7",
    borderColor: "#CDE3D2",
  },
  pinkCard: {
    backgroundColor: "#FCEAF0",
    borderColor: "#F2D6E0",
  },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  mood: {
    fontSize: 19,
  },
  date: {
    color: "#89998D",
    fontSize: 12,
  },
  diaryTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#52675A",
    marginBottom: 7,
  },
  body: {
    color: "#75877A",
    fontSize: 13,
    lineHeight: 20,
  },
  readMore: {
    color: "#C97891",
    fontWeight: "600",
    fontSize: 12,
    marginTop: 12,
  },
  empty: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 28,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#F4DCE5",
    marginTop: 10,
  },
  emptyEmoji: {
    fontSize: 38,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#52675A",
  },
  emptyText: {
    fontSize: 13,
    color: "#94A69A",
    marginTop: 7,
    textAlign: "center",
  },
  error: {
    color: "#C05B79",
    marginBottom: 10,
  },
  footer: {
    textAlign: "center",
    color: "#B6A5A9",
    fontSize: 11,
    paddingVertical: 12,
  },
});
