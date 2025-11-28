# TaskFlow - Gerenciador de Tarefas

Uma aplicação simples e eficiente para gerenciar suas tarefas, desenvolvida com Next.js 15, TypeScript e testada com Jest e Testing Library.

## 🚀 Funcionalidades

- 🎨 **Header e Footer**: Cabeçalho com logo e rodapé com informações do desenvolvedor
- ✅ **Listagem de Tarefas**: Visualize todas as suas tarefas de forma organizada
- ➕ **Adicionar Tarefas**: Formulário controlado para criar novas tarefas
- ✔️ **Marcar como Concluída**: Toggle para alternar o status das tarefas
- 📊 **Estatísticas em Tempo Real**: Contador mostrando total, pendentes e concluídas
- 🎨 **Interface Moderna**: Design responsivo e intuitivo
- 🧪 **Testes Unitários**: Cobertura completa dos componentes principais

## 📁 Estrutura do Projeto

```
├── app/
│   ├── page.tsx                 # Server Component principal
│   ├── layout.tsx               # Layout com Header e Footer
│   └── globals.css              # Estilos globais
├── components/
│   ├── Header.tsx               # Cabeçalho da aplicação
│   ├── Header.module.css        # Estilos do cabeçalho
│   ├── Footer.tsx               # Rodapé da aplicação
│   ├── Footer.module.css        # Estilos do rodapé
│   ├── NovaTarefa.tsx           # Client Component - Formulário de nova tarefa
│   ├── NovaTarefa.module.css    # Estilos do formulário
│   ├── TaskFlowClient.tsx       # Client Component - Interface principal
│   └── TaskFlowClient.module.css # Estilos da interface
├── hooks/
│   └── useContadorDeTarefas.ts  # Hook customizado para contar tarefas
├── types/
│   └── tarefa.ts                # Interface Tarefa
├── data/
│   └── tarefas.json             # Dados simulados (mock de API)
├── lib/
│   └── tarefas.ts               # Função para buscar tarefas
├── __tests__/
│   ├── NovaTarefa.test.tsx      # Testes do componente NovaTarefa
│   ├── TaskFlowClient.test.tsx  # Testes da interface principal
│   └── useContadorDeTarefas.test.tsx # Testes do hook
├── jest.config.ts               # Configuração do Jest
└── jest.setup.ts                # Setup dos testes
```

## 🛠️ Tecnologias Utilizadas

- **Next.js 15** - Framework React com App Router
- **TypeScript** - Tipagem estática
- **React 18** - Biblioteca para interfaces
- **Jest** - Framework de testes
- **Testing Library** - Testes de componentes React
- **CSS Modules** - Estilos encapsulados

## 📦 Instalação

```bash
# Instalar dependências
npm install

# Executar em modo de desenvolvimento
npm run dev

# Compilar para produção
npm run build

# Iniciar servidor de produção
npm start
```

## 🧪 Testes

```bash
# Executar todos os testes
npm test

# Executar testes em modo watch
npm run test:watch
```

### Cobertura de Testes

- ✅ **NovaTarefa Component**: 8 testes

  - Renderização do formulário
  - Validação de inputs
  - Submissão de dados
  - Limpeza de campos
  - Desabilitar botão quando inválido

- ✅ **useContadorDeTarefas Hook**: 5 testes

  - Contagem total de tarefas
  - Contagem de tarefas concluídas
  - Contagem de tarefas pendentes
  - Comportamento com lista vazia
  - Atualização dinâmica dos contadores

- ✅ **TaskFlowClient Component**: 8 testes
  - Renderização de elementos principais
  - Exibição de estatísticas
  - Renderização de tarefas
  - Estado dos checkboxes
  - Formatação de datas
  - Mensagem de lista vazia

**Total: 22 testes passando ✅**

## 📝 Uso

### Adicionar Nova Tarefa

1. Preencha o campo "Título" (obrigatório)
2. Opcionalmente, adicione uma descrição
3. Clique em "Adicionar Tarefa"

### Marcar Tarefa como Concluída

- Clique no checkbox ao lado da tarefa para alternar seu status

### Visualizar Estatísticas

- No topo da página, veja os cards com:
  - **Total**: Número total de tarefas
  - **Pendentes**: Tarefas ainda não concluídas
  - **Concluídas**: Tarefas finalizadas

## 🎯 Arquitetura

### Server Components

- `app/page.tsx`: Carrega os dados iniciais das tarefas no servidor

### Client Components

- `TaskFlowClient`: Gerencia o estado das tarefas e interações
- `NovaTarefa`: Formulário controlado para adicionar tarefas

### Hooks Customizados

- `useContadorDeTarefas`: Calcula estatísticas das tarefas usando `useMemo` para otimização

### Tipos TypeScript

```typescript
interface Tarefa {
  id: number;
  titulo: string;
  descricao: string;
  concluida: boolean;
  dataCriacao: string;
}
```

## 🎨 Estilos

A aplicação utiliza CSS Modules para encapsulamento de estilos, garantindo:

- Sem conflitos de classes CSS
- Estilos específicos por componente
- Design responsivo
- Tema moderno com gradientes e sombras

## 🚀 Deploy

A aplicação pode ser facilmente implantada em:

- **Vercel** (recomendado para Next.js)
- **Netlify**
- **AWS**
- Qualquer plataforma que suporte Node.js

## 📄 Licença

Este projeto foi criado para fins educacionais e de demonstração.

---

Desenvolvido por [Rodrigo Albuquerque](https://github.com/rodrigoalbuq) usando Next.js e TypeScript
