import { useCallback, useEffect, useRef, useState } from "react";

import {
  createTask,
  deleteTask,
  fetchTasks,
  updateTask,
} from "../services/tasksApi";
import { Todo } from "../types/todo";

type UseTodosReturn = {
  todos: Todo[];
  loading: boolean;
  submitting: boolean;
  refreshing: boolean;
  errorMessage: string | null;
  reload: () => Promise<void>;
  refresh: () => Promise<void>;
  addTodo: (title: string, description: string) => Promise<void>;
  toggleTodo: (id: string) => void;
  removeTodo: (id: string) => void;
};

export const useTodos = (): UseTodosReturn => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const todosRef = useRef<Todo[]>([]);

  useEffect(() => {
    todosRef.current = todos;
  }, [todos]);

  const handleError = useCallback((fallback: string, error: unknown) => {
    const message = error instanceof Error ? error.message : fallback;
    setErrorMessage(message);
  }, []);

  const loadTodos = useCallback(async () => {
    try {
      const data = await fetchTasks();
      setTodos(data);
      setErrorMessage(null);
    } catch (error) {
      handleError("Unable to load tasks", error);
    }
  }, [handleError]);

  const reload = useCallback(async () => {
    setLoading(true);
    await loadTodos();
    setLoading(false);
  }, [loadTodos]);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    await loadTodos();
    setRefreshing(false);
  }, [loadTodos]);

  useEffect(() => {
    void reload();
  }, [reload]);

  const addTodo = useCallback(
    async (title: string, description: string) => {
      setSubmitting(true);
      try {
        const newTodo = await createTask({ title, description });
        setTodos((prev) => [newTodo, ...prev]);
        setErrorMessage(null);
      } catch (error) {
        handleError("Unable to create task", error);
      } finally {
        setSubmitting(false);
      }
    },
    [handleError]
  );

  const toggleTodo = useCallback(
    (id: string) => {
      const currentTodos = todosRef.current;
      const target = currentTodos.find((todo) => todo.id === id);
      if (!target) {
        return;
      }

      const toggleTask = async () => {
        const nextIsCompleted = !target.isCompleted;
        setTodos((prev) =>
          prev.map((todo) =>
            todo.id === id ? { ...todo, isCompleted: nextIsCompleted } : todo
          )
        );
        try {
          const updatedTodo = await updateTask(id, {
            isCompleted: nextIsCompleted,
          });
          setTodos((prev) =>
            prev.map((todo) => (todo.id === id ? updatedTodo : todo))
          );
          setErrorMessage(null);
        } catch (error) {
          setTodos(currentTodos);
          handleError("Unable to update task", error);
        }
      };

      void toggleTask();
    },
    [handleError]
  );

  const removeTodo = useCallback(
    (id: string) => {
      const currentTodos = todosRef.current;
      if (!currentTodos.find((todo) => todo.id === id)) {
        return;
      }

      const deleteTaskById = async () => {
        setTodos((prev) => prev.filter((todo) => todo.id !== id));
        try {
          await deleteTask(id);
          setErrorMessage(null);
        } catch (error) {
          setTodos(currentTodos);
          handleError("Unable to delete task", error);
        }
      };

      void deleteTaskById();
    },
    [handleError]
  );

  return {
    todos,
    loading,
    submitting,
    refreshing,
    errorMessage,
    reload,
    refresh,
    addTodo,
    toggleTodo,
    removeTodo,
  };
};
