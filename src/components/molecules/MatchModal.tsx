import React from 'react';
import {
  Modal,
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from 'react-native';

const { width } = Dimensions.get('window');

export const MatchModal: React.FC = () => {
  // Temporarily disabled - will be implemented with context or props
  const matchModal = { visible: false, matchedPerson: null };

  const handleClose = () => {
    // Will be implemented later
  };

  if (!matchModal.matchedPerson) return null;

  return (
    <Modal
      visible={matchModal.visible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          {/* Match text */}
          <Text style={styles.matchText}>It's a Match!</Text>

          {/* Matched person image */}
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: matchModal.matchedPerson.pictures[0] }}
              style={styles.image}
              resizeMode="cover"
            />
          </View>

          {/* Person info */}
          <Text style={styles.name}>
            {matchModal.matchedPerson.name}, {matchModal.matchedPerson.age}
          </Text>
          <Text style={styles.location}>
            {matchModal.matchedPerson.location}
          </Text>

          {/* Message */}
          <Text style={styles.message}>
            You and {matchModal.matchedPerson.name} have liked each other!
          </Text>

          {/* Buttons */}
          <View style={styles.buttonsContainer}>
            <TouchableOpacity
              style={[styles.button, styles.secondaryButton]}
              onPress={handleClose}
            >
              <Text style={styles.secondaryButtonText}>Keep Swiping</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.primaryButton]}
              onPress={handleClose}
            >
              <Text style={styles.primaryButtonText}>Send Message</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  container: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    maxWidth: width - 40,
    width: '100%',
  },
  matchText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FE3C72',
    marginBottom: 20,
    textAlign: 'center',
  },
  imageContainer: {
    width: 150,
    height: 150,
    borderRadius: 75,
    overflow: 'hidden',
    marginBottom: 20,
    borderWidth: 4,
    borderColor: '#FE3C72',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  location: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  message: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 22,
  },
  buttonsContainer: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButton: {
    backgroundColor: '#FE3C72',
  },
  secondaryButton: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#FE3C72',
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FE3C72',
  },
});
