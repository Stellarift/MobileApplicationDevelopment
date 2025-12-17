import { Todo } from "@/components/TodoItem/TodoItem";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";

const STORAGE_KEY = "todos"; //ключик

export default function useTodos() {
  const [ todos, setTodos ] = useState<Todo[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const json = await AsyncStorage.getItem(STORAGE_KEY); //данные
        if (json) setTodos(JSON.parse(json));
      } catch (e) {
        console.log("Ошибка загрузки задач:", e);
      }
    })();
  }, []);

  //cохранение задач
  const saveTodos = async (newTodos: Todo[]) => {
    setTodos(newTodos);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newTodos)); //сохранение
    } catch (e) {
      console.log("Ошибка сохранения задач:", e);
    }
  };

  //добавление задачи
  const addTodo = (text: string) => {
    if (!text.trim()) return;
    const newTodo: Todo = {
      id: Date.now().toString(),
      text,
      completed: false,
    };
    saveTodos([...todos, newTodo]);
  };

  //удаление задачи
  const deleteTodo = (id: string) => {
    saveTodos(todos.filter(t => t.id !== id));
  };

  //переключение
  const toggleTodo = (id: string) => {
    saveTodos(
      todos.map(t =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  //очистка выполненных
  const clearCompleted = () => {
    saveTodos(todos.filter(t => !t.completed));
  };

  return {
    todos,
    addTodo,
    deleteTodo,
    toggleTodo,
    clearCompleted
  }
}

