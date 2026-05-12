import { Button, Text } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { styles } from "../styles";

function HomeScreen({navigation}: any) {
  return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.text}>To-Do-App</Text>
        <Button
        title="Enter To-Do"
        onPress={() => navigation.navigate('Enter To-Do')}
      />

      </SafeAreaView>
  );
}

export default HomeScreen;