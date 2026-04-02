import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { Search, Volume2, ChevronRight } from 'lucide-react-native';
import { BIRD_SPECIES_INFO, BirdSpecies } from '@/constants/birdSpecies';
import { speakBirdFacts } from '@/utils/audioUtils';

export default function InfoScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const allBirds = Object.values(BIRD_SPECIES_INFO);

  const filteredBirds = allBirds.filter(
    (bird) =>
      bird.commonName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bird.scientificName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleExpand = (birdId: string) => {
    setExpandedId(expandedId === birdId ? null : birdId);
  };

  const handleSpeak = (birdId: string) => {
    speakBirdFacts(birdId);
  };

  const renderBirdItem = ({ item }: { item: BirdSpecies }) => {
    const isExpanded = expandedId === item.id;

    return (
      <View style={styles.birdCard}>
        <TouchableOpacity
          style={styles.birdHeader}
          onPress={() => toggleExpand(item.id)}
          accessibilityLabel={`${item.commonName}. Tap to ${isExpanded ? 'collapse' : 'expand'} details`}>
          <View style={styles.birdTitleContainer}>
            <Text style={styles.birdName}>{item.commonName}</Text>
            <Text style={styles.scientificName}>{item.scientificName}</Text>
          </View>
          <ChevronRight
            size={24}
            color="#4CAF50"
            style={[
              styles.chevron,
              isExpanded && styles.chevronExpanded,
            ]}
          />
        </TouchableOpacity>

        {isExpanded && (
          <View style={styles.birdDetails}>
            <View style={styles.detailsHeader}>
              <Text style={styles.factsTitle}>Fun Facts:</Text>
              <TouchableOpacity
                onPress={() => handleSpeak(item.id)}
                style={styles.speakButton}
                accessibilityLabel="Listen to facts">
                <Volume2 size={20} color="#4CAF50" />
              </TouchableOpacity>
            </View>
            {item.funFacts.map((fact, index) => (
              <Text key={index} style={styles.factText}>
                • {fact}
              </Text>
            ))}
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Search size={20} color="#888" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search bird species..."
          placeholderTextColor="#888"
          value={searchQuery}
          onChangeText={setSearchQuery}
          accessibilityLabel="Search bird species"
        />
      </View>

      <View style={styles.headerInfo}>
        <Text style={styles.headerTitle}>Bird Species Database</Text>
        <Text style={styles.headerSubtitle}>
          {filteredBirds.length} of {allBirds.length} species
        </Text>
      </View>

      {filteredBirds.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>
            No birds found matching "{searchQuery}"
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredBirds}
          renderItem={renderBirdItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    margin: 16,
    marginTop: 8,
    paddingHorizontal: 16,
    borderRadius: 12,
    height: 56,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#fff',
  },
  headerInfo: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '600',
  },
  listContent: {
    padding: 16,
    paddingTop: 0,
  },
  birdCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
  },
  birdHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  birdTitleContainer: {
    flex: 1,
  },
  birdName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  scientificName: {
    fontSize: 14,
    fontStyle: 'italic',
    color: '#aaa',
  },
  chevron: {
    marginLeft: 8,
    transform: [{ rotate: '0deg' }],
  },
  chevronExpanded: {
    transform: [{ rotate: '90deg' }],
  },
  birdDetails: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: '#333',
  },
  detailsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    marginTop: 12,
  },
  factsTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
  speakButton: {
    padding: 8,
    backgroundColor: '#333',
    borderRadius: 8,
  },
  factText: {
    fontSize: 14,
    color: '#ddd',
    lineHeight: 22,
    marginBottom: 8,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 16,
    color: '#aaa',
    textAlign: 'center',
  },
});
