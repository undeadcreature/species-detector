import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image as RNImage,
  Platform,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { X } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import BirdInfoCard from '@/components/BirdInfoCard';
import AccessibleButton from '@/components/AccessibleButton';

export default function ResultScreen() {
  const params = useLocalSearchParams();
  const router = useRouter();

  const species = params.species as string;
  const confidence = parseFloat(params.confidence as string);
  const imageUri = params.imageUri as string;

  useEffect(() => {
    if (Platform.OS !== 'web') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  }, []);

  const handleClose = () => {
    router.back();
  };

  if (!species || !confidence) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Invalid detection results</Text>
        <AccessibleButton title="Go Back" onPress={handleClose} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Detection Result</Text>
        <AccessibleButton
          title="Close"
          onPress={handleClose}
          style={styles.closeButton}
          icon={<X size={24} color="#fff" />}
        />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {imageUri && (
          <View style={styles.imageContainer}>
            <RNImage
              source={{ uri: imageUri }}
              style={styles.image}
              resizeMode="cover"
            />
          </View>
        )}

        <BirdInfoCard birdId={species} confidence={confidence} />

        <View style={styles.actionContainer}>
          <Text style={styles.actionHint}>
            Detection saved to history automatically
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 60,
    paddingBottom: 16,
    backgroundColor: '#1a1a1a',
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
  },
  closeButton: {
    width: 50,
    height: 50,
    minHeight: 50,
    borderRadius: 25,
    padding: 0,
  },
  scrollView: {
    flex: 1,
  },
  imageContainer: {
    width: '100%',
    height: 300,
    backgroundColor: '#2a2a2a',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  actionContainer: {
    padding: 20,
    alignItems: 'center',
  },
  actionHint: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    padding: 20,
  },
  errorText: {
    fontSize: 18,
    color: '#ff6b6b',
    marginBottom: 24,
  },
});
