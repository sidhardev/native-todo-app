import { Text } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import HomeScreen from "./modules/screens/home/view/home-screen";
import { NavigationContainer } from "@react-navigation/native";
import AppStack from "./navigations/app-stack";

function App() {
  return (
        <NavigationContainer>
          <AppStack />
        </NavigationContainer>
  );
}

export default App;