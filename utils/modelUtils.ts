import * as tf from '@tensorflow/tfjs';
import { BIRD_CLASSES, MODEL_INPUT_SIZE } from '@/constants/birdSpecies';

let model: tf.LayersModel | null = null;

export interface DetectionResult {
  species: string;
  confidence: number;
}

/**
 * Load the TensorFlow.js model
 * Note: Place your model.json file in assets/models/ directory
 */
export async function loadModel(): Promise<void> {
  try {
    if (model) return;

    // Initialize TensorFlow.js backend
    await tf.ready();

    // Load the model from assets
    // For web deployment, the model should be in the public directory
    // For development, you can use a local server or bundled model
    const modelPath = '/assets/models/model.json';
    model = await tf.loadLayersModel(modelPath);

    console.log('Model loaded successfully');
  } catch (error) {
    console.error('Error loading model:', error);
    throw new Error('Failed to load bird detection model');
  }
}

/**
 * Preprocess image for model input
 * Converts image to tensor and normalizes values
 */
function preprocessImage(imageElement: HTMLImageElement): tf.Tensor {
  return tf.tidy(() => {
    // Convert image to tensor
    let tensor = tf.browser.fromPixels(imageElement);

    // Resize to model input size
    tensor = tf.image.resizeBilinear(tensor, [MODEL_INPUT_SIZE, MODEL_INPUT_SIZE]);

    // Normalize pixel values to [0, 1]
    tensor = tensor.div(255.0);

    // Add batch dimension
    tensor = tensor.expandDims(0);

    return tensor;
  });
}

/**
 * Run inference on an image
 * Returns the detected species and confidence score
 */
export async function detectBird(
  imageUri: string
): Promise<DetectionResult | null> {
  try {
    if (!model) {
      await loadModel();
    }

    // Create image element
    const img = new Image();
    img.crossOrigin = 'anonymous';

    return new Promise((resolve, reject) => {
      img.onload = async () => {
        try {
          // Preprocess image
          const tensor = preprocessImage(img);

          // Run inference
          const predictions = (await model!.predict(tensor)) as tf.Tensor;
          const probabilities = await predictions.data();

          // Clean up tensors
          tensor.dispose();
          predictions.dispose();

          // Find the class with highest probability
          let maxProb = 0;
          let maxIndex = 0;

          for (let i = 0; i < probabilities.length; i++) {
            if (probabilities[i] > maxProb) {
              maxProb = probabilities[i];
              maxIndex = i;
            }
          }

          const result: DetectionResult = {
            species: BIRD_CLASSES[maxIndex],
            confidence: maxProb * 100,
          };

          resolve(result);
        } catch (error) {
          reject(error);
        }
      };

      img.onerror = (error) => {
        reject(new Error('Failed to load image'));
      };

      img.src = imageUri;
    });
  } catch (error) {
    console.error('Error detecting bird:', error);
    return null;
  }
}

/**
 * Get top N predictions
 */
export async function getTopPredictions(
  imageUri: string,
  topN: number = 3
): Promise<DetectionResult[]> {
  try {
    if (!model) {
      await loadModel();
    }

    const img = new Image();
    img.crossOrigin = 'anonymous';

    return new Promise((resolve, reject) => {
      img.onload = async () => {
        try {
          const tensor = preprocessImage(img);
          const predictions = (await model!.predict(tensor)) as tf.Tensor;
          const probabilities = await predictions.data();

          tensor.dispose();
          predictions.dispose();

          // Create array of {species, confidence} objects
          const results: DetectionResult[] = Array.from(probabilities)
            .map((prob, index) => ({
              species: BIRD_CLASSES[index],
              confidence: prob * 100,
            }))
            .sort((a, b) => b.confidence - a.confidence)
            .slice(0, topN);

          resolve(results);
        } catch (error) {
          reject(error);
        }
      };

      img.onerror = () => {
        reject(new Error('Failed to load image'));
      };

      img.src = imageUri;
    });
  } catch (error) {
    console.error('Error getting predictions:', error);
    return [];
  }
}

/**
 * Dispose of the model and free memory
 */
export function disposeModel(): void {
  if (model) {
    model.dispose();
    model = null;
  }
}
