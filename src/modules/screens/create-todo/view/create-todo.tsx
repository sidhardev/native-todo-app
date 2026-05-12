import { Alert, FlatList, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "../styles";
import { useEffect, useState } from "react";
import { storage } from "../../../../storage/storage";

type Todo = {
    id: string;
    text: string;
};

export default function CreateTodo() {

    const [todo, setTodo] = useState<string>("");
    const [todos, setTodos] = useState<Todo[]>([]);

    console.log("Current todos:", todos);
    console.log("Storage content:", storage.getString("todos"));

     useEffect(() => {
        loadTodos();
    }, []);

    const deleteTodo = (id: string) => {

        Alert.alert(
            "Delete To-Do",
            "Are you sure you want to delete this to-do?",
            [
                {
                    text: "Cancel",
                    style: "cancel"
                },
                {
                    text: "Delete",
                    style: "destructive",
                    onPress: () => {
                        const filteredTodos = todos.filter(todo => todo.id !== id);
                        setTodos(filteredTodos);
                        storage.set("todos", JSON.stringify(filteredTodos));
                    }
                }
            ]
        );
    };

    const loadTodos = () => {
        const data = storage.getString("todos");
        const parsed: Todo[] = data ? JSON.parse(data) : [];
        setTodos(parsed);
    };

    const handleAddTodo = () => {

        if (!todo.trim()) return;

        const newTodo: Todo = {
            id: Date.now().toString(),
            text: todo,
        };

        const updatedTodos: Todo[] = [...todos, newTodo];

        setTodos(updatedTodos);
        storage.set("todos", JSON.stringify(updatedTodos));

        setTodo("");
    };

    return (
        <SafeAreaView style={styles.container}>

            <TextInput
                placeholder="Enter your to-do here"
                style={styles.input}
                placeholderTextColor="grey"
                value={todo}
                onChangeText={setTodo}
            />

            <TouchableOpacity
                style={styles.button}
                onPress={handleAddTodo}
            >
                <Text style={styles.buttonText}>
                    Add To-Do
                </Text>
            </TouchableOpacity>

            <FlatList
            style={{ marginTop: 20, }}
                data={todos}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 10, marginTop: 10 }}>
                    
                    <Text style={{ color: "black", marginTop: 10 }}>
                        {item.text}
                    </Text>
                    <TouchableOpacity
                        onPress={() => deleteTodo(item.id)}>
                            <Text style={{ color: "red", marginLeft: 10, padding: 5, backgroundColor: "lightgrey", borderRadius: 5 }}>
                                Delete
                            </Text>
                        </TouchableOpacity>
                        </View>
                )}
            />

        </SafeAreaView>
    );
}