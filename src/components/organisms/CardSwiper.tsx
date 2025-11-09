import React, { useRef, useState } from 'react';
import { View, StyleSheet, Text, Dimensions } from 'react-native';
import Swiper from 'react-native-deck-swiper';
import { PersonCard } from '../molecules/PersonCard';
import { IconButton } from '../atoms/IconButton';
import type { Person } from '../../types';

const { width } = Dimensions.get('window');

interface CardSwiperProps {
  people: Person[];
  onSwipeLeft: (index: number) => void;
  onSwipeRight: (index: number) => void;
  onSwipedAll: () => void;
}

export const CardSwiper: React.FC<CardSwiperProps> = ({
  people,
  onSwipeLeft,
  onSwipeRight,
  onSwipedAll,
}) => {
  const swiperRef = useRef<Swiper<Person>>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!people || people.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No more people to show</Text>
        <Text style={styles.emptySubtext}>Check back later!</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Card Swiper Area */}
      <View style={styles.cardContainer} pointerEvents="box-none">
        <Swiper
          ref={swiperRef}
          cards={people}
          renderCard={(person) => <PersonCard person={person} />}
          onSwipedLeft={onSwipeLeft}
          onSwipedRight={onSwipeRight}
          onSwipedAll={onSwipedAll}
          onSwiped={setCurrentIndex}
          cardIndex={currentIndex}
          backgroundColor="transparent"
          stackSize={3}
          stackScale={10}
          stackSeparation={14}
          animateOverlayLabelsOpacity
          animateCardOpacity
          disableTopSwipe
          disableBottomSwipe
          verticalSwipe={false}
          horizontalSwipe={true}
          overlayLabels={{
            left: {
              title: 'NOPE',
              style: {
                label: {
                  backgroundColor: '#ff4444',
                  color: '#fff',
                  fontSize: 24,
                  fontWeight: 'bold',
                  borderRadius: 10,
                  padding: 10,
                },
                wrapper: {
                  flexDirection: 'column',
                  alignItems: 'flex-end',
                  justifyContent: 'flex-start',
                  marginTop: 30,
                  marginLeft: -30,
                },
              },
            },
            right: {
              title: 'LIKE',
              style: {
                label: {
                  backgroundColor: '#4ade80',
                  color: '#fff',
                  fontSize: 24,
                  fontWeight: 'bold',
                  borderRadius: 10,
                  padding: 10,
                },
                wrapper: {
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  justifyContent: 'flex-start',
                  marginTop: 30,
                  marginLeft: 30,
                },
              },
            },
          }}
        />
      </View>

      {/* Action Buttons - Always at bottom */}
      <View style={styles.buttonsContainer}>
        <IconButton
          onPress={() => swiperRef.current?.swipeLeft()}
          size={64}
          backgroundColor="#fff"
          style={styles.buttonShadow}
        >
          <Text style={styles.nopeIcon}>✕</Text>
        </IconButton>

        <IconButton
          onPress={() => swiperRef.current?.swipeRight()}
          size={64}
          backgroundColor="#fff"
          style={styles.buttonShadow}
        >
          <Text style={styles.likeIcon}>♥</Text>
        </IconButton>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  cardContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 80,
    paddingBottom: 32,
    paddingTop: 20,
    paddingHorizontal: 20,
    backgroundColor: 'transparent',
    zIndex: 100,
    elevation: 100,
  },
  buttonShadow: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 6,
  },
  nopeIcon: {
    fontSize: 30,
    color: '#ff4458',
    fontWeight: 'bold',
  },
  likeIcon: {
    fontSize: 30,
    color: '#21e375',
  },
});
