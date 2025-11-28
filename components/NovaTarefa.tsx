'use client';

import { useState, FormEvent } from 'react';
import { Tarefa } from '@/types/tarefa';
import styles from './NovaTarefa.module.css';

interface NovaTarefaProps {
  onAdicionarTarefa: (tarefa: Omit<Tarefa, 'id' | 'dataCriacao'>) => void;
}

export default function NovaTarefa({ onAdicionarTarefa }: NovaTarefaProps) {
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!titulo.trim()) {
      return;
    }

    onAdicionarTarefa({
      titulo: titulo.trim(),
      descricao: descricao.trim(),
      concluida: false,
    });

    setTitulo('');
    setDescricao('');
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <h2>Adicionar Nova Tarefa</h2>
      
      <div className={styles.formGroup}>
        <label htmlFor="titulo">Título*</label>
        <input
          type="text"
          id="titulo"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          placeholder="Digite o título da tarefa"
          className={styles.input}
        />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="descricao">Descrição</label>
        <textarea
          id="descricao"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          placeholder="Digite a descrição da tarefa (opcional)"
          className={styles.textarea}
          rows={3}
        />
      </div>

      <button 
        type="submit" 
        className={styles.button}
        disabled={!titulo.trim()}
      >
        Adicionar Tarefa
      </button>
    </form>
  );
}
