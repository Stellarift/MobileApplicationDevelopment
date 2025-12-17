import { Note } from "@/note";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

export default function NoteScreen() {
  const [note, setNote] = useState<Note | null>(null);
  const { id } = useLocalSearchParams<{ id: string }>();

  useEffect(() => {
    loadNote();
  }, []);

  const loadNote = async () => {
    const saved = await AsyncStorage.getItem("notes");
    if (!saved) return;

    const list: Note[] = JSON.parse(saved);
    const found = list.find((n) => n.id === id) || null;

    setNote(found);
  };

  const updateText = async (text: string) => {
    if (!note) return;

    const updated: Note = { ...note, text };
    setNote(updated);

    const saved = await AsyncStorage.getItem("notes");
    if (!saved) return;

    const list: Note[] = JSON.parse(saved);
    const newList = list.map((n) => (n.id === note.id ? updated : n));

    await AsyncStorage.setItem("notes", JSON.stringify(newList));
  };

  //функция для удаления заметки
  const deleteNote = async () => {
    if (!id) return;

    Alert.alert(
      "Удалить заметку",
      "Вы уверены, что хотите удалить эту заметку?",
      [
        {
          text: "Отмена",
          style: "cancel"
        },
        {
          text: "Удалить",
          style: "destructive",
          onPress: async () => {
            try {
              const saved = await AsyncStorage.getItem("notes");
              if (!saved) return;

              const list: Note[] = JSON.parse(saved);
              // Оставляем все заметки, кроме удаляемой
              const newList = list.filter((n) => n.id !== id);
              
              //сохраняем обновленный список
              await AsyncStorage.setItem("notes", JSON.stringify(newList));
              
              //возвращаемся на главный экран
              router.push("/");
            } catch (error) {
              console.error("Ошибка при удалении:", error);
              Alert.alert("Ошибка", "Не удалось удалить заметку");
            }
          }
        }
      ]
    );
  };

  //добавляем кнопку удаления в заголовок экрана
  useEffect(() => {
    if (note) {
      //настраиваем заголовок с кнопкой удаления
    }
  }, [note]);

  if (!note) return null;
  
  return (
    <View style={styles.container}>
      {/* Кнопка удаления в правом верхнем углу */}
      <TouchableOpacity 
        style={styles.deleteButton}
        onPress={deleteNote}
      >
        <Ionicons name="trash-outline" size={24} color="#ff3b30" />
      </TouchableOpacity>
      
      <TextInput
        multiline
        autoFocus
        value={note.text}
        onChangeText={updateText}
        style={styles.input}
        placeholder="Начните писать..."
        textAlignVertical="top"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1,
    position: 'relative'
  },
  input: {
    flex: 1,
    padding: 20,
    paddingTop: 60, //делаем отступ для кнопки
    fontSize: 18,
    lineHeight: 26,
  },
  deleteButton: {
    position: 'absolute',
    top: 10,
    right: 15,
    zIndex: 10,
    padding: 10,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 59, 48, 0.1)'
  }
});