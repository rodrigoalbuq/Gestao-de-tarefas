import { render, screen, fireEvent } from '@testing-library/react';
import NovaTarefa from '@/components/NovaTarefa';

describe('NovaTarefa', () => {
  it('deve renderizar o formulário corretamente', () => {
    const mockOnAdicionarTarefa = jest.fn();
    render(<NovaTarefa onAdicionarTarefa={mockOnAdicionarTarefa} />);

    expect(screen.getByText('Adicionar Nova Tarefa')).toBeInTheDocument();
    expect(screen.getByLabelText('Título*')).toBeInTheDocument();
    expect(screen.getByLabelText('Descrição')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Adicionar Tarefa' })).toBeInTheDocument();
  });

  it('deve ter o botão desabilitado quando o título está vazio', () => {
    const mockOnAdicionarTarefa = jest.fn();
    render(<NovaTarefa onAdicionarTarefa={mockOnAdicionarTarefa} />);

    const button = screen.getByRole('button', { name: 'Adicionar Tarefa' });
    expect(button).toBeDisabled();
  });

  it('deve habilitar o botão quando o título é preenchido', () => {
    const mockOnAdicionarTarefa = jest.fn();
    render(<NovaTarefa onAdicionarTarefa={mockOnAdicionarTarefa} />);

    const tituloInput = screen.getByLabelText('Título*');
    fireEvent.change(tituloInput, { target: { value: 'Nova Tarefa' } });

    const button = screen.getByRole('button', { name: 'Adicionar Tarefa' });
    expect(button).not.toBeDisabled();
  });

  it('deve chamar onAdicionarTarefa com os dados corretos ao submeter', () => {
    const mockOnAdicionarTarefa = jest.fn();
    render(<NovaTarefa onAdicionarTarefa={mockOnAdicionarTarefa} />);

    const tituloInput = screen.getByLabelText('Título*');
    const descricaoInput = screen.getByLabelText('Descrição');
    
    fireEvent.change(tituloInput, { target: { value: 'Minha Tarefa' } });
    fireEvent.change(descricaoInput, { target: { value: 'Descrição da tarefa' } });

    const form = screen.getByRole('button', { name: 'Adicionar Tarefa' }).closest('form');
    fireEvent.submit(form!);

    expect(mockOnAdicionarTarefa).toHaveBeenCalledTimes(1);
    expect(mockOnAdicionarTarefa).toHaveBeenCalledWith({
      titulo: 'Minha Tarefa',
      descricao: 'Descrição da tarefa',
      concluida: false,
    });
  });

  it('deve limpar os campos após submissão', () => {
    const mockOnAdicionarTarefa = jest.fn();
    render(<NovaTarefa onAdicionarTarefa={mockOnAdicionarTarefa} />);

    const tituloInput = screen.getByLabelText('Título*') as HTMLInputElement;
    const descricaoInput = screen.getByLabelText('Descrição') as HTMLTextAreaElement;
    
    fireEvent.change(tituloInput, { target: { value: 'Tarefa Teste' } });
    fireEvent.change(descricaoInput, { target: { value: 'Descrição teste' } });

    const form = screen.getByRole('button', { name: 'Adicionar Tarefa' }).closest('form');
    fireEvent.submit(form!);

    expect(tituloInput.value).toBe('');
    expect(descricaoInput.value).toBe('');
  });

  it('não deve submeter quando o título está vazio', () => {
    const mockOnAdicionarTarefa = jest.fn();
    render(<NovaTarefa onAdicionarTarefa={mockOnAdicionarTarefa} />);

    const form = screen.getByRole('button', { name: 'Adicionar Tarefa' }).closest('form');
    fireEvent.submit(form!);

    expect(mockOnAdicionarTarefa).not.toHaveBeenCalled();
  });

  it('deve fazer trim do título e descrição ao submeter', () => {
    const mockOnAdicionarTarefa = jest.fn();
    render(<NovaTarefa onAdicionarTarefa={mockOnAdicionarTarefa} />);

    const tituloInput = screen.getByLabelText('Título*');
    const descricaoInput = screen.getByLabelText('Descrição');
    
    fireEvent.change(tituloInput, { target: { value: '  Tarefa com espaços  ' } });
    fireEvent.change(descricaoInput, { target: { value: '  Descrição com espaços  ' } });

    const form = screen.getByRole('button', { name: 'Adicionar Tarefa' }).closest('form');
    fireEvent.submit(form!);

    expect(mockOnAdicionarTarefa).toHaveBeenCalledWith({
      titulo: 'Tarefa com espaços',
      descricao: 'Descrição com espaços',
      concluida: false,
    });
  });
});
