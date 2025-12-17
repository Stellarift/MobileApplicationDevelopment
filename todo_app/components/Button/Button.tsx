import { ReactNode } from "react";
import { Pressable, StyleSheet, ViewStyle } from "react-native";

type ButtonProps = {
  children: ReactNode;
  onPress: () => void; //функция нажатия на кнопку
  style?: ViewStyle;
  type?: "primary" | "secondary" | "danger";
}

export default function Button({ children, onPress, style, type = "primary" }: ButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        styles[type],
        style,
        pressed && styles.pressed
      ]}
    >
      {children}
    </Pressable>
  )
}

//стили кнопок
const styles = StyleSheet.create({
  base: {
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 6,
  },

  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },

  //варианты стиля
  primary: {
    backgroundColor: "#4e8cff",
  },
  secondary: {
    backgroundColor: "#777",
  },
  danger: {
    backgroundColor: "#ff6363",
  },
});