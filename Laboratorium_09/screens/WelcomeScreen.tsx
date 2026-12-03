import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Props = {
  onAccept: () => void;
};

export default function WelcomeScreen({ onAccept }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        { paddingTop: 24 + insets.top, paddingBottom: 24 + insets.bottom },
      ]}
    >
      <View style={styles.content}>
        <Text style={styles.title}>Zanim zaczniemy</Text>
        <Text style={styles.text}>
          Aplikacja przechowuje wyniki quizów wyłącznie na tym urządzeniu.
          Wynik zawiera podany pseudonim, liczbę punktów i nazwę testu.
        </Text>
        <Text style={styles.text}>
          Ten ekran pojawia się tylko przy pierwszym uruchomieniu.
        </Text>
      </View>

      <Pressable style={styles.button} onPress={onAccept}>
        <Text style={styles.buttonText}>Akceptuję</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24, backgroundColor: '#fff' },
  content: { flex: 1, gap: 12 },
  title: { fontSize: 28, fontWeight: '700', color: '#1f3a5f' },
  text: { fontSize: 15, lineHeight: 22, color: '#444' },
  button: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: '#1f3a5f',
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});