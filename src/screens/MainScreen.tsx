import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { CardSwiper } from '../components/organisms/CardSwiper';
import { MatchModal } from '../components/molecules/MatchModal';
import { useRecommendedPeople } from '../hooks/useRecommendedPeople';
import { useInteractions } from '../hooks/useInteractions';
import type { Person } from '../types';

export const MainScreen: React.FC = () => {
  const { data, isLoading, error, fetchNextPage, hasNextPage } =
    useRecommendedPeople();
  const { likePerson, dislikePerson, isLiking, isDisliking } =
    useInteractions();

  // Flatten all pages of people into a single array
  const allPeople = useMemo(() => {
    if (!data?.pages) return [];
    return data.pages.flatMap((page) => page.data.data);
  }, [data]);

  const handleSwipeLeft = (index: number) => {
    const person = allPeople[index];
    if (person) {
      dislikePerson(person.id);
    }

    // Fetch next page when we're near the end
    if (index >= allPeople.length - 3 && hasNextPage) {
      fetchNextPage();
    }
  };

  const handleSwipeRight = (index: number) => {
    const person = allPeople[index];
    if (person) {
      likePerson(person.id);
    }

    // Fetch next page when we're near the end
    if (index >= allPeople.length - 3 && hasNextPage) {
      fetchNextPage();
    }
  };

  const handleSwipedAll = () => {
    if (hasNextPage) {
      fetchNextPage();
    } else {
      Alert.alert(
        'No more people',
        "You've seen all available people. Check back later!"
      );
    }
  };

  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#FE3C72" />
        <Text style={styles.loadingText}>Loading people...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Error loading people</Text>
        <Text style={styles.errorSubtext}>
          {error instanceof Error ? error.message : 'Please try again later'}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <SafeAreaView style={styles.headerSafeArea}>
        <View style={styles.header}>
          <Text style={styles.logo}>tinder</Text>
        </View>
      </SafeAreaView>

      {/* Card Swiper */}
      <View style={styles.swiperContainer}>
        <CardSwiper
          people={allPeople}
          onSwipeLeft={handleSwipeLeft}
          onSwipeRight={handleSwipeRight}
          onSwipedAll={handleSwipedAll}
        />
      </View>

      {/* Loading indicator for interactions */}
      {(isLiking || isDisliking) && (
        <View style={styles.actionLoading}>
          <ActivityIndicator size="small" color="#FE3C72" />
        </View>
      )}

      {/* Match Modal */}
      <MatchModal />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 40,
  },
  headerSafeArea: {
    backgroundColor: '#fff',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    alignItems: 'center',
    borderBottomWidth: 0,
    backgroundColor: '#fff',
  },
  logo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FE3C72',
    textTransform: 'lowercase',
    letterSpacing: 2,
  },
  swiperContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666',
  },
  errorText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ff4444',
    marginBottom: 8,
    textAlign: 'center',
  },
  errorSubtext: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  actionLoading: {
    position: 'absolute',
    top: 100,
    alignSelf: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: 10,
    borderRadius: 10,
  },
});
