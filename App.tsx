import { StatusBar } from 'expo-status-bar';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Navigation from './src/components/Navigation';
import { Colors } from './src/constants/colors';

export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider>
        <Navigation />
        <StatusBar style="light" backgroundColor={Colors.statusBar} />
      </PaperProvider>
    </SafeAreaProvider>
  );
}
