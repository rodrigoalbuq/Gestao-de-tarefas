import { Tarefa } from '@/types/tarefa';
import tarefasData from '@/data/tarefas.json';

export async function getTarefas(): Promise<Tarefa[]> {
  // Simula uma chamada de API com um pequeno delay
  await new Promise(resolve => setTimeout(resolve, 100));
  return tarefasData as Tarefa[];
}
