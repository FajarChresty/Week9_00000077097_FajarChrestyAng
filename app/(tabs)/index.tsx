import { Camera } from "expo-camera";
import * as FileSystem from "expo-file-system";
import * as ImagePicker from "expo-image-picker";
import * as MediaLibrary from "expo-media-library";
import React, { useState } from "react";
import {
  Alert,
  Button,
  Image,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function HomeScreen() {
  const [image, setImage] = useState<string | null>(null);

  const openCamera = async () => {
    const { status } = await Camera.requestCameraPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Izin Ditolak", "Aplikasi butuh izin kamera!");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const openGallery = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Izin Ditolak", "Aplikasi butuh izin galeri!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const saveImage = async () => {
    if (!image) {
      Alert.alert("Info", "Pilih atau ambil foto terlebih dahulu");
      return;
    }

    if (Platform.OS === "web") {
      Alert.alert("Error", "Gunakan HP, bukan web");
      return;
    }

    try {
      const { status } = await MediaLibrary.requestPermissionsAsync(false, ["photo"]);
      if (status !== "granted") {
        Alert.alert("Gagal", "Permission tidak diberikan");
        return;
      }

      const fileName = `photo_${Date.now()}.jpg`;
      const destPath = FileSystem.documentDirectory + fileName;

      await FileSystem.copyAsync({
        from: image,
        to: destPath,
      });

      await MediaLibrary.saveToLibraryAsync(destPath);

      Alert.alert("Berhasil!", "Foto tersimpan di gallery");
    } catch (error: any) {
      console.error("ERROR saveImage:", error);
      Alert.alert("Error", `Gagal menyimpan foto: ${error?.message ?? error}`);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.text}>Fajar Chresty Ang - 00000077097</Text>

      <View style={styles.button}>
        <Button title="OPEN CAMERA" onPress={openCamera} />
      </View>

      <View style={styles.button}>
        <Button title="OPEN GALLERY" onPress={openGallery} />
      </View>

      {image && (
        <View style={styles.previewContainer}>
          <Image source={{ uri: image }} style={styles.image} />
          <View style={[styles.button, { marginTop: 15 }]}>
            <Button title="SAVE IMAGE" color="#28a745" onPress={saveImage} />
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fcfcfc",
  },
  text: {
    fontSize: 16,
    marginBottom: 20,
    fontWeight: "bold",
    color: "#333",
  },
  button: {
    marginVertical: 5,
    width: 160,
  },
  previewContainer: {
    alignItems: "center",
    marginTop: 10,
  },
  image: {
    width: 250,
    height: 200,
    marginTop: 20,
    backgroundColor: "#eee",
  },
});