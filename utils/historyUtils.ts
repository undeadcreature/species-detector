import { supabase, BirdDetection } from '@/lib/supabase';

/**
 * Save a bird detection to history
 */
export async function saveDetection(
  birdSpecies: string,
  confidence: number,
  imageUri?: string
): Promise<boolean> {
  try {
    const { error } = await supabase.from('bird_detections').insert({
      bird_species: birdSpecies,
      confidence: confidence,
      image_uri: imageUri || null,
      detected_at: new Date().toISOString(),
    });

    if (error) {
      console.error('Error saving detection:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error saving detection:', error);
    return false;
  }
}

/**
 * Get all detection history, sorted by most recent
 */
export async function getDetectionHistory(
  limit: number = 50
): Promise<BirdDetection[]> {
  try {
    const { data, error } = await supabase
      .from('bird_detections')
      .select('*')
      .order('detected_at', { ascending: false })
      .limit(limit);

    if (error) {
      console.error('Error fetching history:', error);
      return [];
    }

    return (data as BirdDetection[]) || [];
  } catch (error) {
    console.error('Error fetching history:', error);
    return [];
  }
}

/**
 * Get detection statistics
 */
export async function getDetectionStats(): Promise<{
  totalDetections: number;
  uniqueSpecies: number;
  mostDetected: string | null;
}> {
  try {
    const { data, error } = await supabase
      .from('bird_detections')
      .select('bird_species');

    if (error || !data) {
      return { totalDetections: 0, uniqueSpecies: 0, mostDetected: null };
    }

    const speciesCount: Record<string, number> = {};
    data.forEach((detection) => {
      const species = detection.bird_species;
      speciesCount[species] = (speciesCount[species] || 0) + 1;
    });

    const uniqueSpecies = Object.keys(speciesCount).length;
    const mostDetected =
      Object.entries(speciesCount).sort((a, b) => b[1] - a[1])[0]?.[0] || null;

    return {
      totalDetections: data.length,
      uniqueSpecies,
      mostDetected,
    };
  } catch (error) {
    console.error('Error fetching stats:', error);
    return { totalDetections: 0, uniqueSpecies: 0, mostDetected: null };
  }
}

/**
 * Clear all detection history
 */
export async function clearHistory(): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('bird_detections')
      .delete()
      .neq('id', '00000000-0000-0000-0000-000000000000');

    if (error) {
      console.error('Error clearing history:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error clearing history:', error);
    return false;
  }
}
