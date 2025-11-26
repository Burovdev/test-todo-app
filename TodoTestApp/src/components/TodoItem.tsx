import { memo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Todo } from "../types/todo";

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

const TodoItem = ({ todo, onToggle, onDelete }: TodoItemProps) => {
  const { id, title, description, isCompleted } = todo;
  const resolvedDescription =
    description && description.trim().length > 0
      ? description.trim()
      : "No description provided yet";

  return (
    <View style={styles.container}>
      <Pressable
        testID={`todo-toggle-${id}`}
        accessibilityRole="button"
        accessibilityState={{ checked: isCompleted }}
        style={[styles.checkbox, isCompleted && styles.checkboxChecked]}
        onPress={() => onToggle(id)}
      >
        {isCompleted && <View style={styles.checkboxDot} />}
      </Pressable>
      <Pressable style={styles.content} onPress={() => onToggle(id)}>
        <Text
          style={[styles.title, isCompleted && styles.titleCompleted]}
          numberOfLines={1}
        >
          {title}
        </Text>
        <Text
          style={[
            styles.description,
            isCompleted && styles.descriptionCompleted,
          ]}
        >
          {resolvedDescription}
        </Text>
      </Pressable>
      <Pressable
        testID={`todo-delete-${id}`}
        accessibilityRole="button"
        style={styles.deleteButton}
        onPress={() => onDelete(id)}
      >
        <Text style={styles.deleteText}>X</Text>
      </Pressable>
    </View>
  );
};

export default memo(TodoItem);

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#151822",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 4,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "#686DFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  checkboxChecked: {
    backgroundColor: "#686DFF",
  },
  checkboxDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#FAF9FF",
  },
  content: {
    flex: 1,
  },
  title: {
    color: "#FAF9FF",
    fontSize: 16,
    fontWeight: "600",
  },
  titleCompleted: {
    color: "#7C8198",
    textDecorationLine: "line-through",
  },
  description: {
    color: "#B5B9D6",
    fontSize: 13,
    marginTop: 4,
  },
  descriptionCompleted: {
    color: "#7C8198",
  },
  deleteButton: {
    marginLeft: 12,
    borderWidth: 1,
    borderColor: "#2A2F4F",
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  deleteText: {
    color: "#FF5C5C",
    fontWeight: "700",
    fontSize: 14,
  },
});
