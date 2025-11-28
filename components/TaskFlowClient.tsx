'use client';

import { useState } from 'react';
import { Tarefa } from '@/types/tarefa';
import { useContadorDeTarefas } from '@/hooks/useContadorDeTarefas';
import NovaTarefa from '@/components/NovaTarefa';
import styles from './TaskFlowClient.module.css';

interface TaskFlowClientProps {
  tarefasIniciais: Tarefa[];
}

export default function TaskFlowClient({ tarefasIniciais }: TaskFlowClientProps) {
  const [tarefas, setTarefas] = useState<Tarefa[]>(tarefasIniciais);
  const { total, concluidas, pendentes } = useContadorDeTarefas(tarefas);

  const handleAdicionarTarefa = (novaTarefa: Omit<Tarefa, 'id' | 'dataCriacao'>) => {
    const novoId = tarefas.length > 0 ? Math.max(...tarefas.map(t => t.id)) + 1 : 1;
    const dataCriacao = new Date().toISOString().split('T')[0];
    
    setTarefas([...tarefas, {
      ...novaTarefa,
      id: novoId,
      dataCriacao,
    }]);
  };

  const handleToggleConcluida = (id: number) => {
    setTarefas(tarefas.map(tarefa => 
      tarefa.id === id 
        ? { ...tarefa, concluida: !tarefa.concluida }
        : tarefa
    ));
  };

  return (
    <div className={styles.container}>
      <div className={styles.stats}>
        <div className={styles.statCard}>
          <span className={styles.statNumber}>{total}</span>
          <span className={styles.statLabel}>Total</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statNumber}>{pendentes}</span>
          <span className={styles.statLabel}>Pendentes</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statNumber}>{concluidas}</span>
          <span className={styles.statLabel}>Concluídas</span>
        </div>
      </div>

      <NovaTarefa onAdicionarTarefa={handleAdicionarTarefa} />

      <section className={styles.tarefasSection}>
        <h2>Suas Tarefas</h2>
        {tarefas.length === 0 ? (
          <p className={styles.emptyMessage}>Nenhuma tarefa encontrada. Adicione uma nova tarefa acima!</p>
        ) : (
          <ul className={styles.tarefasList}>
            {tarefas.map((tarefa) => (
              <li key={tarefa.id} className={styles.tarefaItem}>
                <div className={styles.tarefaContent}>
                  <input
                    type="checkbox"
                    checked={tarefa.concluida}
                    onChange={() => handleToggleConcluida(tarefa.id)}
                    className={styles.checkbox}
                    aria-label={`Marcar "${tarefa.titulo}" como ${tarefa.concluida ? 'pendente' : 'concluída'}`}
                  />
                  <div className={styles.tarefaInfo}>
                    <h3 className={tarefa.concluida ? styles.concluida : ''}>
                      {tarefa.titulo}
                    </h3>
                    {tarefa.descricao && (
                      <p className={styles.descricao}>{tarefa.descricao}</p>
                    )}
                    <span className={styles.data}>
                      Criada em: {new Date(tarefa.dataCriacao).toLocaleDateString('pt-BR')}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
