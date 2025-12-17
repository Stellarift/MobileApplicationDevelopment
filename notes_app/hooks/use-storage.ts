import AsyncStorage from "@react-native-async-storage/async-storage";

export default function useAsyncStorage<T>() {

  const setItems = async (key: string, data: T[]) => {
    //сохраняет массив объектов в AsyncStorage по заданному ключу
    await AsyncStorage.setItem(key, JSON.stringify(data));
  }

  const getItems = async (key: string) => {
    //извлекает и возвращает все элементы из хранилища для указанного ключа
    const data = await AsyncStorage.getItem(key);
    if (!data) return [];
    return JSON.parse(data) as T[];
  }

  const getItem = async <K extends keyof T>(
    key: string,
    field: K,
    value: T[K]
  ): Promise<T | null> => {
    //находит первый элемент
    const data = await getItems(key);
    return data.find((item) => item[field] == value) ?? null;
  }

  const updateItem = async <K extends keyof T>(
    key: string,
    field: K,
    value: T[K],
    updater: (item: T) => T
  ): Promise<T[]> => {
    //обновляет элемент, найденный по полю и значению, с помощью функции-обновления
    const data = await getItems(key);
    const updated = data.map((item) =>
      item[field] === value ? updater(item) : item
    );
    await setItems(key, updated);
    return updated;
  }

  const deleteItem = async <K extends keyof T>(
    key: string,
    field: K,
    value: T[K]
  ): Promise<T[]> => {
    //удаляет все элементы, у которых указанное поле соответствует переданному значению
    const data = await getItems(key);
    const filData = data.filter((item) => item[field] !== value);
    setItems(key, filData);
    return filData;
  }

  return {
    getItem,
    getItems,
    setItems,
    updateItem,
    deleteItem
  }
}