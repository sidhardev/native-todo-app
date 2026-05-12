import { FlatList, Text, TextInput, TouchableOpacity, View } from "react-native";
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

    // Load todos on screen open
    useEffect(() => {
        loadTodos();
    }, []);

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
            style={{ marginTop: 20 }}
                data={todos}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 10, marginTop: 10 }}>
                    
                    <Text style={{ color: "black", marginTop: 10 }}>
                        {item.text}
                    </Text>
                    <TouchableOpacity
                        onPress={() => {
                            const filteredTodos = todos.filter(todo => todo.id !== item.id);
                            setTodos(filteredTodos);
                            storage.set("todos", JSON.stringify(filteredTodos));
                        }}>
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