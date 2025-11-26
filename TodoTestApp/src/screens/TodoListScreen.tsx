import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import TodoItem from "../components/TodoItem";
import { useTodos } from "../hooks/useTodos";
import { Todo } from "../types/todo";

const MIN_TITLE_LENGTH = 5;
const MIN_DESCRIPTION_LENGTH = 5;

const TodoListScreen = () => {
  const [inputValue, setInputValue] = useState("");
  const [descriptionValue, setDescriptionValue] = useState("");
  const [titleError, setTitleError] = useState<string | null>(null);
  const [descriptionError, setDescriptionError] = useState<string | null>(null);
  const {
    todos,
    loading,
    submitting,
    refreshing,
    errorMessage,
    refresh,
    addTodo,
    toggleTodo,
    removeTodo,
  } = useTodos();

  const handleAdd = useCallback(() => {
    const value = inputValue.trim();
    const description = descriptionValue.trim();
    if (submitting) {
      return;
    }

    let hasError = false;
    if (value.length < MIN_TITLE_LENGTH) {
      setTitleError(
        `Title must be at least ${MIN_TITLE_LENGTH} characters long.`
      );
      hasError = true;
    } else {
      setTitleError(null);
    }

    if (description.length < MIN_DESCRIPTION_LENGTH) {
      setDescriptionError(
        `Description must be at least ${MIN_DESCRIPTION_LENGTH} characters long.`
      );
      hasError = true;
    } else {
      setDescriptionError(null);
    }

    if (hasError) {
      return;
    }

    const submit = async () => {
      await addTodo(value, description);
      setInputValue("");
      setDescriptionValue("");
      setTitleError(null);
      setDescriptionError(null);
    };

    void submit();
  }, [addTodo, descriptionValue, inputValue, submitting]);

  useEffect(() => {
    if (inputValue.trim().length >= MIN_TITLE_LENGTH && titleError) {
      setTitleError(null);
    }
  }, [inputValue, titleError]);

  useEffect(() => {
    if (
      descriptionValue.trim().length >= MIN_DESCRIPTION_LENGTH &&
      descriptionError
    ) {
      setDescriptionError(null);
    }
  }, [descriptionError, descriptionValue]);

  const handleToggle = useCallback(
    (id: string) => {
      toggleTodo(id);
    },
    [toggleTodo]
  );

  const handleDelete = useCallback(
    (id: string) => {
      removeTodo(id);
    },
    [removeTodo]
  );

  const completedCount = useMemo(
    () => todos.filter((todo) => todo.isCompleted).length,
    [todos]
  );
  const totalCount = todos.length;
  const completionLabel = totalCount
    ? `${completedCount}/${totalCount} completed`
    : "Add your first to-do";

  const renderItem = useCallback(
    ({ item }: { item: Todo }) => (
      <TodoItem todo={item} onToggle={handleToggle} onDelete={handleDelete} />
    ),
    [handleDelete, handleToggle]
  );

  const isAddDisabled =
    inputValue.trim().length < MIN_TITLE_LENGTH ||
    descriptionValue.trim().length < MIN_DESCRIPTION_LENGTH ||
    submitting;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.heroHeading}>
          <Text style={styles.heading}>Plan. Prioritize. Progress.</Text>
          <Text style={styles.heroSubheading}>
            Create a to-do list, set your priorities, and check off tasks as you
            complete them.
          </Text>
        </View>
        <Text style={styles.subheading}>{completionLabel}</Text>
        {errorMessage ? (
          <Text style={styles.errorText}>{errorMessage}</Text>
        ) : null}
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          keyboardVerticalOffset={24}
        >
          <View style={styles.formBlock}>
            <TextInput
              value={inputValue}
              onChangeText={setInputValue}
              placeholder="Title"
              placeholderTextColor="#6F7390"
              style={[styles.input, styles.titleInput]}
              returnKeyType="done"
              onSubmitEditing={handleAdd}
            />
            {titleError ? (
              <Text style={styles.validationText}>{titleError}</Text>
            ) : null}
            <TextInput
              value={descriptionValue}
              onChangeText={setDescriptionValue}
              placeholder="Add more context"
              placeholderTextColor="#6F7390"
              style={[styles.input, styles.descriptionInput]}
              multiline
              numberOfLines={3}
              textAlignVertical="top"
            />
            {descriptionError ? (
              <Text style={styles.validationText}>{descriptionError}</Text>
            ) : null}
            <Pressable
              testID="add-todo"
              accessibilityRole="button"
              style={[
                styles.addButton,
                isAddDisabled && styles.addButtonDisabled,
              ]}
              onPress={handleAdd}
              disabled={isAddDisabled}
            >
              <Text style={styles.addButtonText}>
                {submitting ? "Adding..." : "Add"}
              </Text>
            </Pressable>
          </View>
        </KeyboardAvoidingView>
        <FlatList
          data={todos}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={refresh}
              tintColor="#686DFF"
            />
          }
          ListEmptyComponent={
            loading ? (
              <ActivityIndicator style={styles.loader} color="#686DFF" />
            ) : (
              <Text style={styles.empty}>Your roadmap is empty.</Text>
            )
          }
        />
      </View>
    </SafeAreaView>
  );
};

export default TodoListScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#05060A",
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  heroHeading: {
    width: "100%",
    marginBottom: 12,
    gap: 4,
  },
  heading: {
    fontSize: 24,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  heroSubheading: {
    color: "#8F95B2",
    fontSize: 14,
  },
  subheading: {
    color: "#8F95B2",
    marginBottom: 24,
  },
  errorText: {
    color: "#FF6B6B",
    marginBottom: 12,
  },
  formBlock: {
    backgroundColor: "#0E1020",
    borderRadius: 16,
    padding: 16,
    gap: 12,
    marginBottom: 24,
  },
  input: {
    width: "100%",
    color: "#FFFFFF",
    fontSize: 16,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: "#151822",
  },
  titleInput: {
    minHeight: 48,
  },
  descriptionInput: {
    minHeight: 72,
  },
  addButton: {
    width: "100%",
    backgroundColor: "#686DFF",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  addButtonDisabled: {
    opacity: 0.4,
  },
  addButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  validationText: {
    color: "#FF6B6B",
    fontSize: 13,
  },
  listContent: {
    paddingBottom: 40,
  },
  loader: {
    marginTop: 40,
  },
  empty: {
    color: "#646986",
    textAlign: "center",
    marginTop: 40,
  },
});
