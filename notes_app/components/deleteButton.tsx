import { Alert, Text, TouchableOpacity } from 'react-native';

export default function DeleteButton({ noteId, onDelete }: { noteId: string, onDelete: (id: string) => void }) {
  
  const handlePress = () => {
    Alert.alert(
      "Удалить заметку?",
      "Это действие нельзя отменить",
      [
        { text: "Отмена", style: "cancel" },
        { text: "Удалить", style: "destructive", onPress: () => onDelete(noteId) }
      ]
    );
  };
  
  return (
    <TouchableOpacity onPress={handlePress} style={{ padding: 10 }}>
      <Text style={{ color: 'red' }}>Удалить</Text>
    </TouchableOpacity>
  );
}