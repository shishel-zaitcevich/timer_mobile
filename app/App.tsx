import { StatusBar } from 'react-native';
import { View, StyleSheet } from 'react-native';
import Timer from '../src/widgets/timer/ui/Timer';

export default function App() {
  return (
    <>
      <StatusBar
        barStyle="light-content" // белый текст и иконки
        backgroundColor="#000"
      />
      <View style={styles.container}>
        <Timer />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#121212',
    // marginTop: 45,
  },
});
