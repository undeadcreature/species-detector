import * as Speech from 'expo-speech';
import { BIRD_SPECIES_INFO } from '@/constants/birdSpecies';

/**
 * Speak the detected bird name using text-to-speech
 */
export async function speakBirdName(
  birdId: string,
  confidence: number
): Promise<void> {
  const birdInfo = BIRD_SPECIES_INFO[birdId];

  if (!birdInfo) {
    Speech.speak('Bird detected, but species information not available');
    return;
  }

  const confidenceText =
    confidence >= 80
      ? 'with high confidence'
      : confidence >= 60
        ? 'with moderate confidence'
        : 'with low confidence';

  const message = `Detected: ${birdInfo.commonName}, ${confidenceText}. Confidence: ${Math.round(confidence)} percent.`;

  Speech.speak(message, {
    language: 'en-US',
    pitch: 1.0,
    rate: 0.9,
  });
}

/**
 * Stop any ongoing speech
 */
export function stopSpeaking(): void {
  Speech.stop();
}

/**
 * Check if speech is currently active
 */
export async function isSpeaking(): Promise<boolean> {
  return await Speech.isSpeakingAsync();
}

/**
 * Speak bird facts
 */
export function speakBirdFacts(birdId: string): void {
  const birdInfo = BIRD_SPECIES_INFO[birdId];

  if (!birdInfo || !birdInfo.funFacts.length) {
    return;
  }

  const factsMessage = `Here are some facts about ${birdInfo.commonName}. ${birdInfo.funFacts.join('. ')}`;

  Speech.speak(factsMessage, {
    language: 'en-US',
    pitch: 1.0,
    rate: 0.85,
  });
}
