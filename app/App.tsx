import { StatusBar } from 'expo-status-bar';
import { View, StyleSheet } from 'react-native';
import Timer from '../src/widgets/timer/ui/Timer';

export default function App() {
  return (
    <View style={styles.container}>
      <Timer />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#121212',
  },
});
