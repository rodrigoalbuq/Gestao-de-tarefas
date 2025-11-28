import { render, screen } from '@testing-library/react';
import TaskFlowClient from '@/components/TaskFlowClient';
import { Tarefa } from '@/types/tarefa';

// Mock do hook useContadorDeTarefas
jest.mock('@/hooks/useContadorDeTarefas', () => ({
  useContadorDeTarefas: (tarefas: Tarefa[]) => ({
    total: tarefas.length,
    concluidas: tarefas.filter(t => t.concluida).length,
    pendentes: tarefas.filter(t => !t.concluida).length,
  }),
}));

describe('TaskFlowClient', () => {
  const tarefasMock: Tarefa[] = [
    {
      id: 1,
      titulo: 'Estudar React',
      descricao: 'Revisar conceitos de hooks',
      concluida: false,
      dataCriacao: '2025-11-28',
    },
    {
      id: 2,
      titulo: 'Fazer compras',
      descricao: 'Comprar frutas',
      concluida: true,
      dataCriacao: '2025-11-27',
    },
  ];

  it('deve exibir as estatísticas corretamente', () => {
    render(<TaskFlowClient tarefasIniciais={tarefasMock} />);
    
    expect(screen.getByText('Total')).toBeInTheDocument();
    expect(screen.getByText('Pendentes')).toBeInTheDocument();
    expect(screen.getByText('Concluídas')).toBeInTheDocument();
  });

  it('deve exibir as estatísticas corretamente', () => {
    render(<TaskFlowClient tarefasIniciais={tarefasMock} />);
    
    expect(screen.getByText('Total')).toBeInTheDocument();
    expect(screen.getByText('Pendentes')).toBeInTheDocument();
    expect(screen.getByText('Concluídas')).toBeInTheDocument();
  });

  it('deve renderizar o formulário de nova tarefa', () => {
    render(<TaskFlowClient tarefasIniciais={tarefasMock} />);
    
    expect(screen.getByText('Adicionar Nova Tarefa')).toBeInTheDocument();
  });

  it('deve renderizar todas as tarefas', () => {
    render(<TaskFlowClient tarefasIniciais={tarefasMock} />);
    
    expect(screen.getByText('Estudar React')).toBeInTheDocument();
    expect(screen.getByText('Fazer compras')).toBeInTheDocument();
  });

  it('deve renderizar as descrições das tarefas', () => {
    render(<TaskFlowClient tarefasIniciais={tarefasMock} />);
    
    expect(screen.getByText('Revisar conceitos de hooks')).toBeInTheDocument();
    expect(screen.getByText('Comprar frutas')).toBeInTheDocument();
  });

  it('deve renderizar checkboxes para cada tarefa', () => {
    render(<TaskFlowClient tarefasIniciais={tarefasMock} />);
    
    const checkboxes = screen.getAllByRole('checkbox');
    expect(checkboxes).toHaveLength(2);
  });

  it('deve marcar checkbox de tarefas concluídas', () => {
    render(<TaskFlowClient tarefasIniciais={tarefasMock} />);
    
    const checkboxes = screen.getAllByRole('checkbox');
    expect(checkboxes[0]).not.toBeChecked(); // Estudar React - não concluída
    expect(checkboxes[1]).toBeChecked(); // Fazer compras - concluída
  });

  it('deve exibir mensagem quando não há tarefas', () => {
    render(<TaskFlowClient tarefasIniciais={[]} />);
    
    expect(screen.getByText('Nenhuma tarefa encontrada. Adicione uma nova tarefa acima!')).toBeInTheDocument();
  });

  it('deve renderizar o título "Suas Tarefas"', () => {
    render(<TaskFlowClient tarefasIniciais={tarefasMock} />);
    
    expect(screen.getByText('Suas Tarefas')).toBeInTheDocument();
  });

  it('deve formatar as datas corretamente', () => {
    render(<TaskFlowClient tarefasIniciais={tarefasMock} />);
    
    const datasElements = screen.getAllByText(/Criada em:/);
    expect(datasElements).toHaveLength(2);
    expect(screen.getByText(/27\/11\/2025/)).toBeInTheDocument();
    expect(screen.getByText(/26\/11\/2025/)).toBeInTheDocument();
  });
});
