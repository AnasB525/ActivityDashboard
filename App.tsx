/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { ActivityIndicator, StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import StatusScreen from "./src/Screens/StatusScreen"

import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { useEffect, useState } from 'react';
import { autoLogin } from './src/Services/Autologin';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  const [ready, setReady] = useState(false);

  useEffect(() => {
    autoLogin().then(() => setReady(true)); 
  }, []);

  if (!ready) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size={60} color="#007cc4ff" />
      </View>
    );
  }
  
  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <StatusScreen/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
