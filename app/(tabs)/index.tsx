import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Platform,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import { Camera, FlipHorizontal, Zap, ZapOff } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import AccessibleButton from '@/components/AccessibleButton';
import LoadingIndicator from '@/components/LoadingIndicator';
import { detectBird } from '@/utils/modelUtils';
import { saveDetection } from '@/utils/historyUtils';
import { speakBirdName } from '@/utils/audioUtils';

export default function HomeScreen() {
  const [facing, setFacing] = useState<CameraType>('back');
  const [permission, requestPermission] = useCameraPermissions();
  const [isDetecting, setIsDetecting] = useState(false);
  const [torchEnabled, setTorchEnabled] = useState(false);
  const cameraRef = useRef<CameraView>(null);
  const router = useRouter();

  if (!permission) {
    return <LoadingIndicator message="Loading camera..." />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <Camera size={64} color="#4CAF50" />
        <Text style={styles.permissionText}>
          Camera access is required for bird detection
        </Text>
        <AccessibleButton
          title="Grant Camera Permission"
          onPress={requestPermission}
          style={styles.permissionButton}
        />
      </View>
    );
  }

  const toggleCameraFacing = () => {
    setFacing((current) => (current === 'back' ? 'front' : 'back'));
  };

  const toggleTorch = () => {
    setTorchEnabled((current) => !current);
  };

  const captureAndDetect = async () => {
    if (!cameraRef.current || isDetecting) return;

    try {
      setIsDetecting(true);

      if (Platform.OS !== 'web') {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
      }

      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.8,
        base64: false,
      });

      if (!photo) {
        Alert.alert('Error', 'Failed to capture photo');
        return;
      }

      const result = await detectBird(photo.uri);

      if (result) {
        await saveDetection(result.species, result.confidence, photo.uri);
        await speakBirdName(result.species, result.confidence);

        router.push({
          pathname: '/result',
          params: {
            species: result.species,
            confidence: result.confidence.toString(),
            imageUri: photo.uri,
          },
        });
      } else {
        Alert.alert(
          'Detection Failed',
          'Unable to detect bird. Please ensure the model is loaded correctly.'
        );
      }
    } catch (error) {
      console.error('Detection error:', error);
      Alert.alert('Error', 'An error occurred during detection');
    } finally {
      setIsDetecting(false);
    }
  };

  return (
    <View style={styles.container}>
      <CameraView
        ref={cameraRef}
        style={styles.camera}
        facing={facing}
        enableTorch={torchEnabled}>
        <View style={styles.overlay}>
          <View style={styles.topControls}>
            <TouchableOpacity
              style={styles.controlButton}
              onPress={toggleTorch}
              accessibilityLabel="Toggle flashlight">
              {torchEnabled ? (
                <Zap size={28} color="#FFD700" />
              ) : (
                <ZapOff size={28} color="#fff" />
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.controlButton}
              onPress={toggleCameraFacing}
              accessibilityLabel="Flip camera">
              <FlipHorizontal size={28} color="#fff" />
            </TouchableOpacity>
          </View>

          <View style={styles.targetFrame}>
            <View style={[styles.corner, styles.topLeft]} />
            <View style={[styles.corner, styles.topRight]} />
            <View style={[styles.corner, styles.bottomLeft]} />
            <View style={[styles.corner, styles.bottomRight]} />
            <Text style={styles.targetText}>
              Point camera at bird and capture
            </Text>
          </View>

          <View style={styles.bottomControls}>
            <AccessibleButton
              title={isDetecting ? 'Detecting...' : 'Capture & Detect'}
              onPress={captureAndDetect}
              disabled={isDetecting}
              style={styles.captureButton}
            />
          </View>
        </View>
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    padding: 20,
  },
  permissionText: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
    marginVertical: 24,
    lineHeight: 26,
  },
  permissionButton: {
    minWidth: 250,
  },
  camera: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  topControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    paddingTop: 60,
  },
  controlButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  targetFrame: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 40,
  },
  corner: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderColor: '#4CAF50',
    borderWidth: 4,
  },
  topLeft: {
    top: 0,
    left: 0,
    borderRightWidth: 0,
    borderBottomWidth: 0,
  },
  topRight: {
    top: 0,
    right: 0,
    borderLeftWidth: 0,
    borderBottomWidth: 0,
  },
  bottomLeft: {
    bottom: 0,
    left: 0,
    borderRightWidth: 0,
    borderTopWidth: 0,
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    borderLeftWidth: 0,
    borderTopWidth: 0,
  },
  targetText: {
    fontSize: 16,
    color: '#fff',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: 12,
    borderRadius: 8,
    fontWeight: '600',
  },
  bottomControls: {
    padding: 20,
    paddingBottom: 40,
  },
  captureButton: {
    width: '100%',
  },
});
