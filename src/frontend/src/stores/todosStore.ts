import { makeLocalStore } from "@/lib/useLocalStore";

export interface Todo {
  id: string;
  title: string;
  done: boolean;
  priority: "low" | "medium" | "high";
  dueDate: string | null;
  tags: string[];
}

export interface TodosState {
  todos: Todo[];
}

const DEFAULT: TodosState = { todos: [] };

const useTodosStore = makeLocalStore<TodosState>("rnwf:todos", DEFAULT);
export default useTodosStore;
