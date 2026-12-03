import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { imageUrl } from "../api/tmdb";
import { C } from "../theme";
import { Movie } from "../types";
export function MovieCard({
  movie,
  locale,
  onPress,
}: {
  movie: Movie;
  locale: string;
  onPress: () => void;
}) {
  const date = movie.releaseDate
    ? new Intl.DateTimeFormat(locale, { year: "numeric" }).format(
        new Date(`${movie.releaseDate}T12:00:00`),
      )
    : "";
  return (
    <Pressable
      onPress={onPress}
      style={s.card}
      accessibilityRole="button"
      accessibilityLabel={`${movie.title}, ${date}`}
    >
      <View style={s.poster}>
        {imageUrl(movie.posterPath) ? (
          <Image
            source={{ uri: imageUrl(movie.posterPath)! }}
            style={StyleSheet.absoluteFill}
            resizeMode="cover"
          />
        ) : (
          <View style={s.placeholder}>
            <Ionicons name="film-outline" size={32} color={C.goldDark} />
            <Text style={s.stub}>FRAME</Text>
          </View>
        )}
        <View style={s.rating}>
          <Ionicons name="star" size={11} color={C.gold} />
          <Text style={s.ratingText}>
            {new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(
              movie.voteAverage,
            )}
          </Text>
        </View>
      </View>
      <View style={s.copy}>
        <Text style={s.title}>{movie.title}</Text>
        <Text style={s.year}>
          {date || "—"} ·{" "}
          {movie.genreIds.length ? `${movie.genreIds.length} genres` : ""}
        </Text>
      </View>
    </Pressable>
  );
}
const s = StyleSheet.create({
  card: { width: 160, marginEnd: 14 },
  poster: {
    height: 224,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: C.raised,
    justifyContent: "center",
    alignItems: "center",
  },
  placeholder: { alignItems: "center", gap: 8 },
  stub: { fontSize: 9, letterSpacing: 3, color: C.goldDark, fontWeight: "800" },
  rating: {
    position: "absolute",
    top: 10,
    end: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#090b12dd",
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  ratingText: { color: C.text, fontSize: 11, fontWeight: "700" },
  copy: { paddingTop: 11 },
  title: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "700",
    color: C.text,
    minHeight: 40,
  },
  year: { fontSize: 11, color: C.muted, marginTop: 5 },
});
