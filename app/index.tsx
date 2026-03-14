import { useFonts } from "expo-font";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import {
  Image,
  ScrollView,
  SectionList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

type SectionItem =
  | { kind: "text"; value: string }
  | { kind: "labeled"; label: string; value: string };

type ProfileSection = {
  title: string;
  data: SectionItem[];
};

const section_data: ProfileSection[] = [
  {
    title: "About",
    data: [
      {
        kind: "text",
        value:
          "Passionate about Data Science, Software Development process, and Building things that can help people.",
      },
    ],
  },
  {
    title: "Interest",
    data: [
      { kind: "text", value: "● Data Analytics/Processes" },
      { kind: "text", value: "● Full Stack Development" },
      { kind: "text", value: "● Game Development" },
    ],
  },
  {
    title: "Courses",
    data: [
      {
        kind: "labeled",
        label: "BSIS",
        value: "Bachelor of Science in Information Systems",
      },
      {
        kind: "labeled",
        label: "",
        value: "",
      },
      {
        kind: "labeled",
        label: "",
        value: "",
      },
      {
        kind: "labeled",
        label: "",
        value: "",
      },
    ],
  },
];

const styles = StyleSheet.create({
  mosttopbot: {
    top: 0,
    bottom: 0,
  },
  headerContainer: {
    padding: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: 150,
    height: 150,
    borderRadius: 100,
    margin: 50,
  },
  name: {
    fontFamily: "spacemonoBold",
    fontSize: 20,
  },
  bio: {
    fontFamily: "spacemonoReg",
    textAlign: "center",
    marginVertical: 10,
    fontSize: 13,
    letterSpacing: -1,
  },
  sectionListContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  section_header: {
    fontFamily: "spacemonoBold",
    fontSize: 18,
    color: "#000",
    marginTop: 20,
    marginBottom: 10,
  },
  section_item: {
    marginBottom: 8,
  },
  section_text: {
    fontFamily: "spacemonoReg",
    fontSize: 14,
    paddingLeft: 10,
    lineHeight: 15,
    letterSpacing: -1,
  },
  section_label: {
    fontFamily: "spacemonoBold",
    fontSize: 16,
    color: "#444",
    paddingLeft: 10,
  },
  section_value: {
    fontFamily: "spacemonoReg",
    fontSize: 14,
    paddingLeft: 15,
    color: "#000",
  },
  LVbox: {
    borderColor: "black",
    borderWidth: 2,
    borderRadius: 10,
    padding: 10,
    backgroundColor: "snow",
  },
  background: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    height: "98%",
    margin: 5,
    borderWidth: 2,
    borderRadius: 30,
    borderColor: "black",
  },
  topFade: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 100,
  },
  bottomFade: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
  },
});

export default function App() {
  const [fontsLoaded] = useFonts({
    spacemonoBold: require("../assets/fonts/SpaceMono-Bold.ttf"),
    spacemonoReg: require("../assets/fonts/SpaceMono-Regular.ttf"),
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <LinearGradient
        colors={["#ffb34f", "#fac38b", "#484646"]}
        style={styles.background}
      ></LinearGradient>
      <LinearGradient
        colors={["rgba(0,0,0,.6)", "transparent"]}
        style={styles.topFade}
        pointerEvents="none"
      />
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView style={styles.mosttopbot}>
          <View style={styles.headerContainer}>
            <Image
              source={require("../assets/prof.jpg")}
              style={styles.image}
            />
            <Text style={styles.name}>Karl Edward Sagliba</Text>
            <Text style={styles.bio}>
              Data science enthusiast interested in AI, Data Analytics, and
              Software Development
            </Text>
          </View>

          <SectionList<SectionItem, ProfileSection>
            sections={section_data}
            keyExtractor={(_, index) => index.toString()}
            renderSectionHeader={({ section }) => (
              <Text style={styles.section_header}>{section.title}</Text>
            )}
            renderItem={({ item }) => (
              <View style={styles.section_item}>
                {item.kind === "labeled" ? (
                  <>
                    <View style={styles.LVbox}>
                      <Text style={styles.section_label}>{item.label}</Text>
                      <Text style={styles.section_value}>{item.value}</Text>
                    </View>
                  </>
                ) : (
                  <Text style={styles.section_text}>{item.value}</Text>
                )}
              </View>
            )}
            contentContainerStyle={styles.sectionListContainer}
          />
        </ScrollView>
        <LinearGradient
          colors={["transparent", "rgba(0,0,0,.9)"]}
          style={styles.bottomFade}
          pointerEvents="none"
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
