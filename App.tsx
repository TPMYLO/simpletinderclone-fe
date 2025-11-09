import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RecoilRoot } from 'recoil';
import { BottomTabNavigator } from './src/navigation/BottomTabNavigator';

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      staleTime: 1000 * 60 * 5, // 5 minutes
    },
  },
});

// Main App Content (needs to be inside RecoilRoot)
const AppContent: React.FC = () => {
  return (
    <NavigationContainer>
      <BottomTabNavigator />
      <StatusBar style="dark" />
    </NavigationContainer>
  );
};

// Root App Component
export default function App() {
  return (
    <RecoilRoot>
      <QueryClientProvider client={queryClient}>
        <AppContent />
      </QueryClientProvider>
    </RecoilRoot>
  );
}
