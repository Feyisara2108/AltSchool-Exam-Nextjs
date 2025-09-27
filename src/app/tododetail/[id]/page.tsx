
















'use client';
import React from 'react';
import { useQuery } from "@tanstack/react-query";
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Todo } from '../../../types/index';

const TodoDetail: React.FC = () => {
  const params = useParams();
  const id = params.id as string;
  
  const { data: todo, isLoading, error } = useQuery<Todo, Error>({
    queryKey: ["todo", id],
    // queryFn: () => fetchTodoById(id!),
    enabled: !!id, // Only run query if id exists
  });

  if (isLoading) return <div>Loading...</div>;
  
  if (error) return <div>Error loading todo: {error.message}</div>;
  
  if (!todo) return <div>Todo not found</div>;

  return (
    <div className="todo-detail">
      <h2>{todo.title}</h2>
      <p>Status: {todo.completed ? "✅ Done" : "❌ Pending"}</p>
      <Link href="/">Back to List</Link>
    </div>
  );
};

export default TodoDetail;