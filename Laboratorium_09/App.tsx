import { NavigationContainer } from '@react-navigation/native';
import { useCallback, useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import RootNavigator from './navigation/RootNavigator';
import WelcomeScreen from './screens/WelcomeScreen';
import { acceptTerms, hasAcceptedTerms } from './storage/storage';

import * as SplashScreen from 'expo-splash-screen';

SplashScreen.preventAutoHideAsync();
SplashScreen.setOptions({ duration: 400, fade: true });

function Gate() {
  const [accepted, setAccepted] = useState<boolean | null>(null);

  useEffect(() => {
    hasAcceptedTerms()
      .then((value) => setAccepted(value === true))
      .catch(() => setAccepted(false));
  }, []);

  const handleAccept = useCallback(async () => {
    try {
      await acceptTerms();
    } catch {}
    setAccepted(true);
  }, []);

  if (accepted === null) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!accepted) {
    return <WelcomeScreen onAccept={handleAccept} />;
  }
  
  return (
    <NavigationContainer>
      <RootNavigator />
    </NavigationContainer>
  );
}

export default function App() {
  SplashScreen.hideAsync();
  
  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <Gate />
        <StatusBar style="auto" />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});