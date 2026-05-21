export interface KanbanCard {
  id: bigint;
  title: string;
  description: string;
  column: string;
  createdAt: bigint;
}
