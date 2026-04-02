import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image as RNImage,
  Alert,
  Platform,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as Haptics from 'expo-haptics';
import { Image as ImageIcon, Upload } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import AccessibleButton from '@/components/AccessibleButton';
import LoadingIndicator from '@/components/LoadingIndicator';
import { detectBird } from '@/utils/modelUtils';
import { saveDetection } from '@/utils/historyUtils';
import { speakBirdName } from '@/utils/audioUtils';

export default function GalleryScreen() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isDetecting, setIsDetecting] = useState(false);
  const router = useRouter();

  const pickImage = async () => {
    try {
      const permissionResult =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permissionResult.granted) {
        Alert.alert(
          'Permission Required',
          'Please grant access to your photo library to select images.'
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        setSelectedImage(result.assets[0].uri);

        if (Platform.OS !== 'web') {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }
      }
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('Error', 'Failed to select image');
    }
  };

  const detectFromImage = async () => {
    if (!selectedImage) return;

    try {
      setIsDetecting(true);

      if (Platform.OS !== 'web') {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
      }

      const result = await detectBird(selectedImage);

      if (result) {
        await saveDetection(result.species, result.confidence, selectedImage);
        await speakBirdName(result.species, result.confidence);

        router.push({
          pathname: '/result',
          params: {
            species: result.species,
            confidence: result.confidence.toString(),
            imageUri: selectedImage,
          },
        });

        setSelectedImage(null);
      } else {
        Alert.alert(
          'Detection Failed',
          'Unable to detect bird in the image. Please try another image or ensure the model is loaded correctly.'
        );
      }
    } catch (error) {
      console.error('Detection error:', error);
      Alert.alert('Error', 'An error occurred during detection');
    } finally {
      setIsDetecting(false);
    }
  };

  if (isDetecting) {
    return <LoadingIndicator message="Detecting bird species..." />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {!selectedImage ? (
          <View style={styles.emptyState}>
            <ImageIcon size={80} color="#4CAF50" />
            <Text style={styles.emptyTitle}>No Image Selected</Text>
            <Text style={styles.emptyText}>
              Select an image from your gallery to identify bird species
            </Text>
          </View>
        ) : (
          <View style={styles.imageContainer}>
            <RNImage
              source={{ uri: selectedImage }}
              style={styles.image}
              resizeMode="contain"
            />
            <Text style={styles.imageLabel}>Selected Image</Text>
          </View>
        )}
      </View>

      <View style={styles.buttonContainer}>
        <AccessibleButton
          title="Select Image from Gallery"
          onPress={pickImage}
          icon={<Upload size={24} color="#fff" />}
          style={styles.button}
          variant="secondary"
        />

        {selectedImage && (
          <AccessibleButton
            title="Detect Bird Species"
            onPress={detectFromImage}
            disabled={isDetecting}
            style={styles.button}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
    marginTop: 24,
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 16,
    color: '#aaa',
    textAlign: 'center',
    lineHeight: 24,
    maxWidth: 300,
  },
  imageContainer: {
    width: '100%',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: 400,
    borderRadius: 16,
    backgroundColor: '#2a2a2a',
  },
  imageLabel: {
    fontSize: 16,
    color: '#4CAF50',
    marginTop: 16,
    fontWeight: '600',
  },
  buttonContainer: {
    padding: 20,
    gap: 12,
  },
  button: {
    width: '100%',
  },
});
