import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useLocale } from "../i18n";
import { C } from "../theme";
export function LanguagePicker() {
  const { language, changeLanguage } = useLocale();
  return (
    <View style={s.row}>
      {[
        ["en", "EN"],
        ["de", "DE"],
        ["ar", "ع"],
      ].map(([id, label]) => (
        <Pressable
          key={id}
          accessibilityRole="button"
          accessibilityLabel={`Switch language to ${id}`}
          onPress={() => changeLanguage(id)}
          style={[s.item, language === id && s.active]}
        >
          <Text style={[s.label, language === id && s.selected]}>{label}</Text>
        </Pressable>
      ))}
    </View>
  );
}
const s = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: 5,
    backgroundColor: C.surface,
    padding: 4,
    borderRadius: 99,
    borderWidth: 1,
    borderColor: C.line,
  },
  item: {
    minWidth: 34,
    height: 30,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 99,
    paddingHorizontal: 8,
  },
  active: { backgroundColor: C.gold },
  label: {
    color: C.muted,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.4,
  },
  selected: { color: C.bg },
});
