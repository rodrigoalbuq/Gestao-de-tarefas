import { renderHook } from '@testing-library/react';
import { useContadorDeTarefas } from '@/hooks/useContadorDeTarefas';
import { Tarefa } from '@/types/tarefa';

describe('useContadorDeTarefas', () => {
  const tarefasMock: Tarefa[] = [
    {
      id: 1,
      titulo: 'Tarefa 1',
      descricao: 'Descrição 1',
      concluida: false,
      dataCriacao: '2025-11-28',
    },
    {
      id: 2,
      titulo: 'Tarefa 2',
      descricao: 'Descrição 2',
      concluida: true,
      dataCriacao: '2025-11-27',
    },
    {
      id: 3,
      titulo: 'Tarefa 3',
      descricao: 'Descrição 3',
      concluida: true,
      dataCriacao: '2025-11-26',
    },
  ];

  it('deve retornar o total de tarefas corretamente', () => {
    const { result } = renderHook(() => useContadorDeTarefas(tarefasMock));
    
    expect(result.current.total).toBe(3);
  });

  it('deve contar tarefas concluídas corretamente', () => {
    const { result } = renderHook(() => useContadorDeTarefas(tarefasMock));
    
    expect(result.current.concluidas).toBe(2);
  });

  it('deve contar tarefas pendentes corretamente', () => {
    const { result } = renderHook(() => useContadorDeTarefas(tarefasMock));
    
    expect(result.current.pendentes).toBe(1);
  });

  it('deve retornar zeros quando não há tarefas', () => {
    const { result } = renderHook(() => useContadorDeTarefas([]));
    
    expect(result.current.total).toBe(0);
    expect(result.current.concluidas).toBe(0);
    expect(result.current.pendentes).toBe(0);
  });

  it('deve atualizar contadores quando as tarefas mudam', () => {
    const { result, rerender } = renderHook(
      ({ tarefas }) => useContadorDeTarefas(tarefas),
      { initialProps: { tarefas: tarefasMock } }
    );

    expect(result.current.total).toBe(3);
    expect(result.current.concluidas).toBe(2);

    const novasTarefas: Tarefa[] = [
      ...tarefasMock,
      {
        id: 4,
        titulo: 'Tarefa 4',
        descricao: 'Descrição 4',
        concluida: false,
        dataCriacao: '2025-11-28',
      },
    ];

    rerender({ tarefas: novasTarefas });

    expect(result.current.total).toBe(4);
    expect(result.current.pendentes).toBe(2);
  });
});
