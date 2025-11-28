'use client';

import { useMemo } from 'react';
import { Tarefa } from '@/types/tarefa';

export function useContadorDeTarefas(tarefas: Tarefa[]) {
  const total = useMemo(() => tarefas.length, [tarefas]);
  
  const concluidas = useMemo(
    () => tarefas.filter(tarefa => tarefa.concluida).length,
    [tarefas]
  );
  
  const pendentes = useMemo(
    () => tarefas.filter(tarefa => !tarefa.concluida).length,
    [tarefas]
  );

  return {
    total,
    concluidas,
    pendentes,
  };
}
