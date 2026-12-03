import { Ionicons } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { RootStackParamList } from "../../App";
import { getMovies } from "../api/tmdb";
import { LanguagePicker } from "../components/LanguagePicker";
import { MovieCard } from "../components/MovieCard";
import { useLocale } from "../i18n";
import { C } from "../theme";
import { Movie } from "../types";
type Props = NativeStackScreenProps<RootStackParamList, "Movies">;
export function MovieListScreen({ navigation }: Props) {
  const { t, language } = useLocale();
  const [items, setItems] = useState<Movie[]>([]);
  const [offline, setOffline] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [query, setQuery] = useState("");
  const load = useCallback(async () => {
    setLoading(true);
    const result = await getMovies(
      language === "ar" ? "ar-SA" : language === "de" ? "de-DE" : "en-US",
    );
    setItems(result.movies);
    setOffline(result.offline);
    setLoading(false);
    setRefreshing(false);
  }, [language]);
  useEffect(() => {
    load();
  }, [load]);
  const filtered = items.filter((m) =>
    m.title
      .toLocaleLowerCase(language)
      .includes(query.toLocaleLowerCase(language)),
  );
  return (
    <View style={s.page}>
      <StatusBar barStyle="light-content" />
      <ScrollView
        contentContainerStyle={s.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={s.top}>
          <View>
            <Text style={s.wordmark}>
              {t("brand")}
              <Text style={s.dot}>.</Text>
            </Text>
            <Text style={s.kicker}>{t("eyebrow")}</Text>
          </View>
          <LanguagePicker />
        </View>
        <Text style={s.headline}>{t("headline")}</Text>
        <View style={s.search}>
          <Ionicons name="search" size={17} color={C.muted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder={t("search")}
            placeholderTextColor={C.muted}
            style={s.input}
            returnKeyType="search"
          />
        </View>
        {offline && (
          <View style={s.notice}>
            <Ionicons
              name="information-circle-outline"
              size={15}
              color={C.gold}
            />
            <Text style={s.noticeText}>{t("offline")}</Text>
          </View>
        )}
        <View style={s.sectionHead}>
          <Text style={s.section}>{t("popular")}</Text>
          <View style={s.rule} />
        </View>
        {loading ? (
          <View style={s.loading}>
            <ActivityIndicator color={C.gold} />
            <Text style={s.loadingText}>{t("loading")}</Text>
          </View>
        ) : filtered.length === 0 ? (
          <Text style={s.empty}>{t("empty")}</Text>
        ) : (
          <FlatList
            horizontal
            data={filtered}
            keyExtractor={(m) => String(m.id)}
            renderItem={({ item }) => (
              <MovieCard
                movie={item}
                locale={language}
                onPress={() => navigation.navigate("Details", { movie: item })}
              />
            )}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={s.list}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={() => {
                  setRefreshing(true);
                  load();
                }}
                tintColor={C.gold}
              />
            }
          />
        )}
        <View style={s.footer}>
          <View style={s.footerLine} />
          <Text style={s.footerLabel}>{t("actions")}</Text>
        </View>
      </ScrollView>
    </View>
  );
}
const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: C.bg },
  content: { paddingTop: 62, paddingBottom: 40 },
  top: {
    paddingHorizontal: 22,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  wordmark: {
    fontSize: 20,
    letterSpacing: 5,
    color: C.text,
    fontWeight: "900",
  },
  dot: { color: C.gold },
  kicker: {
    fontSize: 8,
    letterSpacing: 2.2,
    color: C.muted,
    marginTop: 5,
    fontWeight: "700",
  },
  headline: {
    fontSize: 34,
    lineHeight: 43,
    fontWeight: "600",
    letterSpacing: -0.7,
    color: C.text,
    marginHorizontal: 22,
    marginTop: 33,
    marginBottom: 23,
  },
  search: {
    height: 48,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: C.line,
    backgroundColor: C.surface,
    marginHorizontal: 22,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 14,
  },
  input: {
    flex: 1,
    color: C.text,
    fontSize: 14,
    textAlign: "auto",
    paddingVertical: 0,
  },
  notice: {
    marginHorizontal: 22,
    marginTop: 13,
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  noticeText: { color: C.muted, fontSize: 10, flex: 1, lineHeight: 15 },
  sectionHead: {
    marginTop: 34,
    marginBottom: 17,
    marginHorizontal: 22,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  section: { fontSize: 16, color: C.text, fontWeight: "700" },
  rule: { height: 1, backgroundColor: C.line, flex: 1 },
  list: { paddingHorizontal: 22 },
  loading: {
    height: 280,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  loadingText: { color: C.muted, fontSize: 12 },
  empty: { color: C.muted, textAlign: "center", padding: 60 },
  footer: { marginTop: 38, alignItems: "center", gap: 11 },
  footerLine: { width: 34, height: 1, backgroundColor: C.goldDark },
  footerLabel: {
    fontSize: 9,
    letterSpacing: 2,
    color: C.muted,
    textTransform: "uppercase",
  },
});
