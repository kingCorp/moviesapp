import { Ionicons } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import {
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { RootStackParamList } from "../../App";
import { imageUrl } from "../api/tmdb";
import { useLocale } from "../i18n";
import { C } from "../theme";
type Props = NativeStackScreenProps<RootStackParamList, "Details">;
export function MovieDetailScreen({ route, navigation }: Props) {
  const { movie } = route.params;
  const { t, language } = useLocale();
  const locale =
    language === "ar" ? "ar-SA" : language === "de" ? "de-DE" : "en-US";
  const date = movie.releaseDate
    ? new Intl.DateTimeFormat(locale, {
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(new Date(`${movie.releaseDate}T12:00:00`))
    : t("notRated");
  const art =
    imageUrl(movie.backdropPath, "w780") || imageUrl(movie.posterPath, "w780");
  return (
    <View style={s.page}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={s.content}>
        <View style={s.hero}>
          {art ? (
            <Image
              source={{ uri: art }}
              style={StyleSheet.absoluteFill}
              resizeMode="cover"
            />
          ) : (
            <View style={s.placeholder}>
              <Ionicons name="film-outline" size={50} color={C.goldDark} />
              <Text style={s.placeholderLabel}>FRAME · CINEMA</Text>
            </View>
          )}
          <View style={s.scrim} />
          <Pressable
            onPress={() => navigation.goBack()}
            accessibilityRole="button"
            accessibilityLabel={t("back")}
            style={s.back}
          >
            <Ionicons
              name={language === "ar" ? "arrow-forward" : "arrow-back"}
              size={20}
              color={C.text}
            />
          </Pressable>
          <Text style={s.eyebrow}>{t("detail").toUpperCase()}</Text>
        </View>
        <View style={s.body}>
          <Text style={s.title}>{movie.title}</Text>
          <View style={s.metadata}>
            <View style={s.rating}>
              <Ionicons name="star" size={15} color={C.gold} />
              <Text style={s.ratingText}>
                {movie.voteAverage > 0
                  ? new Intl.NumberFormat(locale, {
                      maximumFractionDigits: 1,
                    }).format(movie.voteAverage)
                  : t("notRated")}
              </Text>
            </View>
            <View style={s.metaDivider} />
            <View style={s.date}>
              <Text style={s.metaLabel}>{t("release")}</Text>
              <Text style={s.metaValue}>{date}</Text>
            </View>
          </View>
          <Text style={s.section}>{t("overview")}</Text>
          <Text style={s.overview}>{movie.overview || t("empty")}</Text>
          <View style={s.credit}>
            <View style={s.creditRule} />
            <Text style={s.creditText}>{t("source")}</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: C.bg },
  content: { paddingBottom: 45 },
  hero: {
    height: 330,
    backgroundColor: C.raised,
    justifyContent: "flex-end",
    padding: 24,
    overflow: "hidden",
  },
  placeholder: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  placeholderLabel: {
    fontSize: 9,
    color: C.goldDark,
    letterSpacing: 4,
    fontWeight: "700",
  },
  scrim: { ...StyleSheet.absoluteFillObject, backgroundColor: "#090b1266" },
  back: {
    position: "absolute",
    top: 58,
    start: 22,
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#111520dd",
    alignItems: "center",
    justifyContent: "center",
    borderColor: "#ffffff22",
    borderWidth: 1,
  },
  eyebrow: { color: C.gold, fontSize: 9, letterSpacing: 2, fontWeight: "800" },
  body: { paddingHorizontal: 24, paddingTop: 24 },
  title: {
    color: C.text,
    fontSize: 30,
    lineHeight: 39,
    fontWeight: "700",
    letterSpacing: -0.5,
    flexShrink: 1,
  },
  metadata: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 21,
    marginBottom: 30,
    gap: 16,
    flexWrap: "wrap",
  },
  rating: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: C.surface,
    paddingHorizontal: 11,
    paddingVertical: 9,
    borderRadius: 8,
  },
  ratingText: { fontSize: 13, color: C.text, fontWeight: "700" },
  metaDivider: { width: 1, height: 34, backgroundColor: C.line },
  date: { gap: 4, flexShrink: 1 },
  metaLabel: {
    fontSize: 8,
    color: C.muted,
    letterSpacing: 1.5,
    fontWeight: "700",
  },
  metaValue: { fontSize: 13, color: C.text, flexShrink: 1 },
  section: {
    fontSize: 9,
    letterSpacing: 2,
    color: C.gold,
    fontWeight: "800",
    marginBottom: 13,
  },
  overview: {
    fontSize: 15,
    lineHeight: 25,
    color: "#c4c6cd",
    textAlign: "auto",
  },
  credit: { alignItems: "center", marginTop: 38, gap: 12 },
  creditRule: { height: 1, width: 34, backgroundColor: C.goldDark },
  creditText: { fontSize: 10, color: C.muted, letterSpacing: 1 },
});
