# 📋 TaskFlow - Resumo Técnico

## 📁 Estrutura do Projeto

```
TaskFlow/
├── app/
│   ├── globals.css              # Estilos globais minimalistas
│   ├── layout.tsx               # Layout principal do Next.js
│   └── page.tsx                 # Server Component - página inicial
│
├── components/
│   ├── Header.tsx               # Cabeçalho da aplicação
│   ├── Header.module.css        # Estilos do cabeçalho
│   ├── Footer.tsx               # Rodapé da aplicação
│   ├── Footer.module.css        # Estilos do rodapé
│   ├── NovaTarefa.tsx           # Client Component - formulário
│   ├── NovaTarefa.module.css    # Estilos do formulário
│   ├── TaskFlowClient.tsx       # Client Component - interface principal
│   └── TaskFlowClient.module.css # Estilos da interface
│
├── hooks/
│   └── useContadorDeTarefas.ts  # Hook customizado para contagem
│
├── data/
│   └── tarefas.json             # Dados simulados (3 tarefas)
│
├── lib/
│   └── tarefas.ts               # Função getTarefas()
│
├── types/
│   └── tarefa.ts                # Interface Tarefa
│
├── __tests__/
│   ├── NovaTarefa.test.tsx      # 8 testes
│   ├── TaskFlowClient.test.tsx  # 8 testes
│   └── useContadorDeTarefas.test.tsx # 5 testes
│
├── jest.config.ts               # Configuração Jest
├── jest.setup.ts                # Setup de testes
├── package.json                 # Dependências
├── tsconfig.json                # Configuração TypeScript
├── next.config.js               # Configuração Next.js
└── README.md                    # Documentação completa
```

---

## ✅ Implementação

### 1. Server Component

**`app/page.tsx`**

- Carrega tarefas usando `getTarefas()`
- Utiliza `async/await` para buscar dados
- Passa dados iniciais para o Client Component

### 2. Client Components

**`components/TaskFlowClient.tsx`**

- Gerencia estado local das tarefas com `useState`
- Implementa lógica de adicionar tarefas
- Implementa toggle de conclusão de tarefas
- Utiliza hook `useContadorDeTarefas` para estatísticas

**`components/NovaTarefa.tsx`**

- Formulário controlado com `useState` para título e descrição
- Validação: botão desabilitado quando título vazio
- Limpa campos após submissão
- Faz trim dos valores antes de enviar

### 3. Hook Customizado

**`hooks/useContadorDeTarefas.ts`**

- Recebe array de tarefas
- Retorna `{ total, concluidas, pendentes }`
- Usa `useMemo` para otimização
- Recalcula automaticamente quando tarefas mudam

### 4. Dados e Tipos

**`data/tarefas.json`**

- Mock de API com 3 tarefas iniciais

**`lib/tarefas.ts`**

- Função `getTarefas()` que simula delay de API

**`types/tarefa.ts`**

```typescript
interface Tarefa {
  id: number;
  titulo: string;
  descricao: string;
  concluida: boolean;
  dataCriacao: string;
}
```

---

## 🧪 Testes Unitários

### Configuração

- **Jest** + **Testing Library**
- **jest.config.ts**: Configuração com Next.js
- **jest.setup.ts**: Setup com @testing-library/jest-dom

### Cobertura (22 testes - 100% aprovação)

**`__tests__/NovaTarefa.test.tsx`** (8 testes)

- ✅ Renderização do formulário
- ✅ Validação de inputs
- ✅ Estado do botão (habilitado/desabilitado)
- ✅ Submissão com dados corretos
- ✅ Limpeza de campos após submissão
- ✅ Prevenção de submissão com título vazio
- ✅ Trim de espaços em branco

**`__tests__/useContadorDeTarefas.test.tsx`** (5 testes)

- ✅ Contagem total de tarefas
- ✅ Contagem de tarefas concluídas
- ✅ Contagem de tarefas pendentes
- ✅ Comportamento com array vazio
- ✅ Atualização dinâmica ao mudar tarefas
- Usa `renderHook` para testar hook isoladamente

**`__tests__/TaskFlowClient.test.tsx`** (8 testes)

- ✅ Exibição de estatísticas (Total, Pendentes, Concluídas)
- ✅ Renderização do formulário de nova tarefa
- ✅ Renderização de todas as tarefas
- ✅ Renderização de descrições
- ✅ Checkboxes para cada tarefa
- ✅ Estado correto dos checkboxes
- ✅ Mensagem quando não há tarefas
- ✅ Formatação de datas
- Usa `jest.mock` para simular o hook

---

## 📊 Resultado dos Testes

```bash
npm test

> taskflow@1.0.0 test
> jest

 PASS  __tests__/useContadorDeTarefas.test.tsx
 PASS  __tests__/NovaTarefa.test.tsx
 PASS  __tests__/TaskFlowClient.test.tsx

Test Suites: 3 passed, 3 total
Tests:       22 passed, 22 total
Snapshots:   0 total
Time:        3.574 s
```

---

## 🎯 Requisitos Atendidos

### Funcionalidades

- ✅ Exibir lista de tarefas de arquivo simulado
- ✅ Adicionar novas tarefas via formulário controlado
- ✅ Contar quantidade usando hook personalizado
- ✅ Server Component em `app/page.tsx`
- ✅ Client Component `<NovaTarefa />`
- ✅ Hook `useContadorDeTarefas`
- ✅ Dados em array local (estado React)

### Testes

- ✅ Testar `<NovaTarefa />` (validação, input, submissão)
- ✅ Testar hook com `renderHook`
- ✅ Testar renderização da página
- ✅ Verificar elementos e valores do hook
- ✅ Usar `jest.mock`, `render`, `screen`, `fireEvent`
- ✅ Cobertura dos fluxos principais

### Organização

- ✅ Estrutura com `components`, `hooks`, `__tests__`
- ✅ Jest e Testing Library
- ✅ TypeScript completo

---

## 🚀 Como Executar

```bash
# Instalar dependências
npm install

# Executar testes
npm test

# Executar em modo desenvolvimento
npm run dev
# Acesse: http://localhost:3000

# Build de produção
npm run build
npm start
```

---

## 💡 Tecnologias

- **Next.js 15** (App Router)
- **React 18** (Client/Server Components)
- **TypeScript 5.7** (tipagem completa)
- **Jest 30** (framework de testes)
- **Testing Library** (testes de componentes)
- **CSS Modules** (estilos encapsulados)

---

## 🎨 Recursos Implementados

- Header com logo e tagline
- Footer com copyright e link do desenvolvedor
- TypeScript com tipagem forte
- CSS Modules para isolamento de estilos
- Design responsivo e moderno
- Estatísticas em tempo real com gradientes
- Validação de formulário inteligente
- Feedback visual (line-through em concluídas)
- Acessibilidade com aria-labels
- Otimização com useMemo

---

**Sistema completo e testado! ✅**
