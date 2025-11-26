import { Todo } from "../types/todo";

const DEFAULT_API_URL = "http://localhost:3000/api/tasks";

const API_BASE_URL = (
  process.env.EXPO_PUBLIC_TASKS_URL ?? DEFAULT_API_URL
).replace(/\/$/, "");

type ApiResponse<Payload> = {
  success: boolean;
  data: Payload;
  message?: string;
  error?: string;
};

const request = async <Payload>(
  path: string,
  options: RequestInit = {}
): Promise<Payload> => {
  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        ...(options.headers ?? {}),
      },
      ...options,
    });

    const rawBody = await response.text();

    let payload: ApiResponse<Payload>;
    try {
      payload = rawBody
        ? (JSON.parse(rawBody) as ApiResponse<Payload>)
        : ({} as ApiResponse<Payload>);
    } catch {
      const fallbackMessage = rawBody?.trim()
        ? rawBody.trim().slice(0, 200)
        : `Unexpected response (status ${response.status})`;
      throw new Error(fallbackMessage);
    }

    if (!response.ok || payload.success === false) {
      const message =
        payload?.message ??
        payload?.error ??
        `Request failed with status ${response.status}`;
      throw new Error(message);
    }

    return payload.data;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("Unexpected network error");
  }
};

export type CreateTaskPayload = {
  title: string;
  description?: string;
  isCompleted?: boolean;
};

export type UpdateTaskPayload = Partial<CreateTaskPayload>;

export const fetchTasks = () => request<Todo[]>("");

export const createTask = (payload: CreateTaskPayload) =>
  request<Todo>("", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const updateTask = (id: string, payload: UpdateTaskPayload) =>
  request<Todo>(`/${id}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });

export const deleteTask = (id: string) =>
  request<Todo>(`/${id}`, {
    method: "DELETE",
  });
