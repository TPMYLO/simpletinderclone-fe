import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useSetRecoilState } from 'recoil';
import { isLoadingState } from '../store/atoms';

export const SplashScreen: React.FC = () => {
  const setIsLoading = useSetRecoilState(isLoadingState);

  useEffect(() => {
    // Simulate loading data
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>🔥</Text>
      <Text style={styles.title}>Tinder Clone</Text>
      <ActivityIndicator
        size="large"
        color="#FE3C72"
        style={styles.loader}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  logo: {
    fontSize: 80,
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FE3C72',
    marginBottom: 40,
  },
  loader: {
    marginTop: 20,
  },
});
