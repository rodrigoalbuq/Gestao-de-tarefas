import { Metadata } from 'next';
import { getTarefas } from '@/lib/tarefas';
import TaskFlowClient from '@/components/TaskFlowClient';

export const metadata: Metadata = {
  title: 'TaskFlow - Gerenciador de Tarefas',
  description: 'Gerencie suas tarefas de forma simples e eficiente com TaskFlow',
};

export default async function HomePage() {
  const tarefas = await getTarefas();

  return <TaskFlowClient tarefasIniciais={tarefas} />;
}
