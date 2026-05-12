import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../modules/screens/home/view/home-screen';
import CreateTodo from '../modules/screens/create-todo/view/create-todo';
 
 
const Stack = createNativeStackNavigator();

export default function AppStack() {
  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Enter To-Do" component={CreateTodo} />
     </Stack.Navigator>
  );
}