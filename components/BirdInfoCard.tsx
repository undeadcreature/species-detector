import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Volume2 } from 'lucide-react-native';
import { BIRD_SPECIES_INFO } from '@/constants/birdSpecies';
import { speakBirdFacts } from '@/utils/audioUtils';

interface BirdInfoCardProps {
  birdId: string;
  confidence: number;
}

export default function BirdInfoCard({
  birdId,
  confidence,
}: BirdInfoCardProps) {
  const birdInfo = BIRD_SPECIES_INFO[birdId];

  if (!birdInfo) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Bird information not available</Text>
      </View>
    );
  }

  const handleSpeakFacts = () => {
    speakBirdFacts(birdId);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Text style={styles.commonName}>{birdInfo.commonName}</Text>
          <Text style={styles.scientificName}>{birdInfo.scientificName}</Text>
        </View>
        <TouchableOpacity
          style={styles.speakerButton}
          onPress={handleSpeakFacts}
          accessibilityLabel="Listen to bird facts">
          <Volume2 size={24} color="#4CAF50" />
        </TouchableOpacity>
      </View>

      <View style={styles.confidenceContainer}>
        <Text style={styles.confidenceLabel}>Confidence</Text>
        <Text style={styles.confidenceValue}>{confidence.toFixed(1)}%</Text>
      </View>

      <View style={styles.progressBarContainer}>
        <View
          style={[styles.progressBar, { width: `${Math.min(confidence, 100)}%` }]}
        />
      </View>

      <View style={styles.factsContainer}>
        <Text style={styles.factsTitle}>Fun Facts:</Text>
        {birdInfo.funFacts.map((fact, index) => (
          <Text key={index} style={styles.factText}>
            • {fact}
          </Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#2a2a2a',
    borderRadius: 16,
    padding: 20,
    margin: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  titleContainer: {
    flex: 1,
  },
  commonName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  scientificName: {
    fontSize: 16,
    fontStyle: 'italic',
    color: '#aaa',
  },
  speakerButton: {
    padding: 8,
    backgroundColor: '#333',
    borderRadius: 8,
  },
  confidenceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  confidenceLabel: {
    fontSize: 16,
    color: '#ccc',
    fontWeight: '600',
  },
  confidenceValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#4CAF50',
  },
  progressBarContainer: {
    height: 12,
    backgroundColor: '#444',
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 20,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 6,
  },
  factsContainer: {
    marginTop: 8,
  },
  factsTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 12,
  },
  factText: {
    fontSize: 15,
    color: '#ddd',
    lineHeight: 24,
    marginBottom: 8,
  },
  errorText: {
    fontSize: 16,
    color: '#ff6b6b',
    textAlign: 'center',
  },
});
