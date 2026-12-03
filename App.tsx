import { DarkTheme, NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useState } from "react";
import { I18nManager } from "react-native";
import { initI18n, useLocale } from "./src/i18n";
import { MovieDetailScreen } from "./src/screens/MovieDetailScreen";
import { MovieListScreen } from "./src/screens/MovieListScreen";
import { Movie } from "./src/types";

export type RootStackParamList = {
  Movies: undefined;
  Details: { movie: Movie };
};
const Stack = createNativeStackNavigator<RootStackParamList>();
const theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: "#090b12",
    card: "#111520",
    text: "#f6f4ef",
    border: "#242a37",
    primary: "#c6a46b",
  },
};

function AppNavigation() {
  const { language } = useLocale();
  useEffect(() => {
    const rtl = language === "ar";
    if (I18nManager.isRTL !== rtl) I18nManager.allowRTL(rtl);
  }, [language]);
  return (
    <NavigationContainer theme={theme}>
      <StatusBar style="light" />
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animation: "slide_from_right",
          contentStyle: { backgroundColor: "#090b12" },
        }}
      >
        <Stack.Screen name="Movies" component={MovieListScreen} />
        <Stack.Screen name="Details" component={MovieDetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    initI18n().then(() => setReady(true));
  }, []);
  return ready ? <AppNavigation /> : null;
}
