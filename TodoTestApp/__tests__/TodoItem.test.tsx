import React from "react";
import { fireEvent, render } from "@testing-library/react-native";

import TodoItem from "../src/components/TodoItem";
import { Todo } from "../src/types/todo";

describe("TodoItem", () => {
  const baseTodo: Todo = {
    id: "todo-1",
    title: "Ship code review for TodoTestApp",
    description: "Polish copy before shipping",
    isCompleted: false,
  };

  it("renders todo text and matches snapshot", () => {
    const { getByText, toJSON } = render(
      <TodoItem todo={baseTodo} onDelete={jest.fn()} onToggle={jest.fn()} />
    );

    expect(getByText(baseTodo.title)).toBeTruthy();
    expect(toJSON()).toMatchSnapshot();
  });

  it("invokes toggle handler when row pressed", () => {
    const onToggle = jest.fn();
    const { getByTestId } = render(
      <TodoItem todo={baseTodo} onDelete={jest.fn()} onToggle={onToggle} />
    );

    fireEvent.press(getByTestId(`todo-toggle-${baseTodo.id}`));

    expect(onToggle).toHaveBeenCalledWith(baseTodo.id);
  });
});
