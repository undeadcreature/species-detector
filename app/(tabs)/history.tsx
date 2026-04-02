import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  Alert,
} from 'react-native';
import { History as HistoryIcon, Trash2, TrendingUp } from 'lucide-react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import AccessibleButton from '@/components/AccessibleButton';
import LoadingIndicator from '@/components/LoadingIndicator';
import { BirdDetection } from '@/lib/supabase';
import {
  getDetectionHistory,
  getDetectionStats,
  clearHistory,
} from '@/utils/historyUtils';
import { BIRD_SPECIES_INFO } from '@/constants/birdSpecies';

export default function HistoryScreen() {
  const [history, setHistory] = useState<BirdDetection[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [stats, setStats] = useState({
    totalDetections: 0,
    uniqueSpecies: 0,
    mostDetected: null as string | null,
  });
  const router = useRouter();

  const loadHistory = async () => {
    try {
      const detections = await getDetectionHistory();
      const detectionStats = await getDetectionStats();
      setHistory(detections);
      setStats(detectionStats);
    } catch (error) {
      console.error('Error loading history:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadHistory();
    }, [])
  );

  const onRefresh = () => {
    setRefreshing(true);
    loadHistory();
  };

  const handleClearHistory = () => {
    Alert.alert(
      'Clear History',
      'Are you sure you want to delete all detection history? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear All',
          style: 'destructive',
          onPress: async () => {
            const success = await clearHistory();
            if (success) {
              setHistory([]);
              setStats({
                totalDetections: 0,
                uniqueSpecies: 0,
                mostDetected: null,
              });
            } else {
              Alert.alert('Error', 'Failed to clear history');
            }
          },
        },
      ]
    );
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const renderHistoryItem = ({ item }: { item: BirdDetection }) => {
    const birdInfo = BIRD_SPECIES_INFO[item.bird_species];

    return (
      <TouchableOpacity
        style={styles.historyItem}
        onPress={() => {
          router.push({
            pathname: '/result',
            params: {
              species: item.bird_species,
              confidence: item.confidence.toString(),
              imageUri: item.image_uri || '',
            },
          });
        }}
        accessibilityLabel={`${birdInfo?.commonName || item.bird_species} detected on ${formatDate(item.detected_at)}`}>
        <View style={styles.itemContent}>
          <View style={styles.itemHeader}>
            <Text style={styles.itemTitle}>
              {birdInfo?.commonName || item.bird_species}
            </Text>
            <Text style={styles.confidenceText}>
              {item.confidence.toFixed(1)}%
            </Text>
          </View>
          <Text style={styles.scientificName}>
            {birdInfo?.scientificName || 'Unknown'}
          </Text>
          <Text style={styles.dateText}>{formatDate(item.detected_at)}</Text>
        </View>
        <View
          style={[
            styles.confidenceBar,
            { width: `${Math.min(item.confidence, 100)}%` },
          ]}
        />
      </TouchableOpacity>
    );
  };

  if (loading) {
    return <LoadingIndicator message="Loading history..." />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <HistoryIcon size={24} color="#4CAF50" />
          <Text style={styles.statValue}>{stats.totalDetections}</Text>
          <Text style={styles.statLabel}>Total Detections</Text>
        </View>
        <View style={styles.statCard}>
          <TrendingUp size={24} color="#2196F3" />
          <Text style={styles.statValue}>{stats.uniqueSpecies}</Text>
          <Text style={styles.statLabel}>Unique Species</Text>
        </View>
      </View>

      {stats.mostDetected && (
        <View style={styles.mostDetectedCard}>
          <Text style={styles.mostDetectedLabel}>Most Detected:</Text>
          <Text style={styles.mostDetectedValue}>
            {BIRD_SPECIES_INFO[stats.mostDetected]?.commonName ||
              stats.mostDetected}
          </Text>
        </View>
      )}

      {history.length === 0 ? (
        <View style={styles.emptyState}>
          <HistoryIcon size={64} color="#555" />
          <Text style={styles.emptyTitle}>No Detection History</Text>
          <Text style={styles.emptyText}>
            Start detecting birds to see your history here
          </Text>
        </View>
      ) : (
        <>
          <FlatList
            data={history}
            renderItem={renderHistoryItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={onRefresh}
                tintColor="#4CAF50"
              />
            }
          />
          <View style={styles.clearButtonContainer}>
            <AccessibleButton
              title="Clear All History"
              onPress={handleClearHistory}
              variant="danger"
              icon={<Trash2 size={20} color="#fff" />}
            />
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  statsContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#aaa',
    marginTop: 4,
    textAlign: 'center',
  },
  mostDetectedCard: {
    backgroundColor: '#2a2a2a',
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  mostDetectedLabel: {
    fontSize: 14,
    color: '#aaa',
  },
  mostDetectedValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#4CAF50',
  },
  listContent: {
    padding: 16,
    paddingBottom: 100,
  },
  historyItem: {
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
  },
  itemContent: {
    padding: 16,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  itemTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
    flex: 1,
  },
  confidenceText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#4CAF50',
  },
  scientificName: {
    fontSize: 14,
    fontStyle: 'italic',
    color: '#aaa',
    marginBottom: 8,
  },
  dateText: {
    fontSize: 12,
    color: '#888',
  },
  confidenceBar: {
    height: 4,
    backgroundColor: '#4CAF50',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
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
  },
  clearButtonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: '#1a1a1a',
    borderTopWidth: 1,
    borderTopColor: '#333',
  },
});
