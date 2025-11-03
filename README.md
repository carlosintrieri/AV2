# ✈️ AEROCODE - Sistema de Gestão de Produção Aeronáutica

## 📋 Sobre o Projeto

**AEROCODE** é um sistema completo de gestão de produção aeronáutica desenvolvido em React como uma Single Page Application (SPA). O sistema permite o acompanhamento em tempo real da fabricação de aeronaves, monitoramento de métricas operacionais, gestão de recursos e alertas de produção.


### ATENÇÃO: para abrir o PDF da atividade, clique com o botão direito no Visual Code e em "Reveal in File Explorer". Ele abrirá no Explorer, possível de ser visto normalmente!



### 🎯 Atividade Avaliativa 2 - Desenvolvimento de GUI Web

Este projeto foi desenvolvido como parte da **Atividade de Avaliação Individual 2**, ministrada pelo Prof. Dr. Gerson Penha, com os seguintes objetivos:

1. ✅ Criação de wireframes do sistema (baixa fidelidade e user flow)
2. ✅ Desenvolvimento de interface gráfica web (GUI)
3. ✅ Implementação como Single Page Application (SPA) em React
4. ✅ Protótipo navegável sem backend

---

## 🎯 User Flow - Documentação Visual

O fluxo de navegação do sistema está documentado no **relatório de wireframes** (`Relatorio_Aerocode_CarlosIntrieri.pdf`), que ilustra visualmente como o usuário navega pelas diferentes seções:

### 📊 Diagrama de Fluxo:

```
┌─────────────────┐
│   🔵 LOGIN      │
│  Tela Inicial   │
└────────┬────────┘
         │ Autenticação
         ▼
┌─────────────────┐
│ 🟢 DASHBOARD    │
│  Visão Geral    │
└────┬───────┬────┘
     │       │
     │       │
┌────▼─────┐ │ ┌──────▼─────┐
│🟡PROJETOS│ │ │🟣 RECURSOS │
│Aeronaves │ │ │  Materiais │
└────┬─────┘ │ └────────────┘
     │       │
     │Selecionar
     ▼
┌─────────────────┐
│  🔴 DETALHES    │
│    Produção     │
└─────────────────┘
```

---

## 🚀 Funcionalidades Principais

### 1. 🔵 **LOGIN** (`/login`)
- Tela de autenticação com logo AEROCODE
- Campos: Email e Senha
- Opção "Lembrar-me"
- Link "Esqueci minha senha"
- Design clean com gradiente azul

**Arquivo:** `src/pages/Login.jsx`

---

### 2. 🟢 **DASHBOARD** (`/dashboard`)
Visão geral do sistema com métricas em tempo real:

#### Métricas Principais:
- ✈️ **Aeronaves em Produção** - Total de projetos ativos
- ✅ **Taxa de Conclusão** - Média de progresso (%)
- ⚡ **Eficiência Operacional** - Performance média (%)
- ⚠️ **Alertas Ativos** - Soma de todos os alertas

#### Recursos:
- 📊 **Gráfico de Produção** - Últimos 6 meses
- 📝 **Atividades Recentes** - Timeline de eventos
- 🔗 **Dados sincronizados** com ProjectContext

**Arquivo:** `src/pages/Dashboard.jsx`

---

### 3. 🟡 **PROJETOS** (`/projects`)
Gestão completa de aeronaves em produção:

#### Funcionalidades:
- 🔍 **Busca** por nome de projeto
- 🎯 **Filtros** personalizados
- ➕ **Adicionar Nova Aeronave** (modal)
- 📋 **Cards de Projetos** com:
  - Imagem da aeronave
  - Modelo (Boeing, Airbus, etc.)
  - Barra de progresso
  - Métricas: Eficiência e Alertas
  - Link com Dashboard

#### Banner de Conexão:
```
🔊 Conexão Ativa com Dashboard
Todas as aeronaves aqui impactam as métricas em tempo real
```

**Arquivo:** `src/pages/Projects.jsx`

---

### 4. 🟣 **RECURSOS** (`/resources`)
Gestão de materiais, fornecedores e equipes:

- 📦 **Materiais** (Alumínio, Titânio, Compósitos, etc.)
- 🏢 **Fornecedores**
- 👥 **Equipe**
- 🔧 **Equipamentos**
- ⚠️ **Alertas de Estoque**

**Arquivo:** `src/pages/Resources.jsx`

---

### 5. 🔴 **DETALHES DE PRODUÇÃO** (`/production/:id`)
Visão detalhada de cada aeronave:

- 🛩️ **Imagem do avião**
- 📊 **Informações do modelo**
- ⚙️ **Status de produção**
- 📈 **Etapas de fabricação**
- 📅 **Linha do tempo**
- ✏️ **Ações**: Editar, Relatório, Alertas, Aprovar

**Arquivo:** `src/pages/ProductionDetails.jsx`

---

## 🧩 Arquitetura do Sistema

### 📂 Estrutura de Pastas:
```
aerocode/
├── public/
│   └── index.html
├── src/
│   ├── App.jsx                 # Rotas principais
│   ├── App.css                 # Estilos globais (Tailwind)
│   ├── index.js                # Entry point
│   ├── components/
│   │   └── Header.jsx          # Header de navegação
│   ├── pages/
│   │   ├── Login.jsx           # 🔵 Tela de login
│   │   ├── Dashboard.jsx       # 🟢 Dashboard principal
│   │   ├── Projects.jsx        # 🟡 Lista de projetos
│   │   ├── ProductionDetails.jsx # 🔴 Detalhes da produção
│   │   └── Resources.jsx       # 🟣 Gestão de recursos
│   └── context/
│       └── ProjectContext.jsx  # Estado global
├── package.json
├── tailwind.config.js
└── README.md
```

---

## 🔗 Context API - Estado Global

O sistema utiliza **React Context API** para gerenciar o estado global:

```javascript
// ProjectContext.jsx
- projects[]          // Lista de aeronaves
- addProject()        // Adiciona nova aeronave
- getDashboardMetrics() // Calcula métricas do Dashboard
- getChartData()      // Dados para o gráfico
```

### Fluxo de Dados:
```
Projects (adiciona) → Context → Dashboard (atualiza métricas)
```

---

## 🛠️ Tecnologias Utilizadas

### Frontend:
- ⚛️ **React 18** - Framework principal
- 🎨 **Tailwind CSS** - Estilização
- 🧭 **React Router DOM** - Navegação
- 📦 **Context API** - Gerenciamento de estado

### Bibliotecas:
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.x",
  "tailwindcss": "^3.x"
}
```

---

## 🚀 Como Executar o Projeto

### Pré-requisitos:
- Node.js (v16 ou superior)
- npm ou yarn

### Instalação:

```bash
# 1. Clone o repositório ou extraia os arquivos
cd aerocode

# 2. Instale as dependências
npm install

# 3. Execute o projeto em modo desenvolvimento
npm start
```

O sistema estará disponível em: **http://localhost:3000**

### Build para Produção:

```bash
# Gerar build otimizado
npm run build

# Servir build em produção (requer servidor HTTP)
npx serve -s build
```

---

## 📱 Responsividade

O sistema é **totalmente responsivo** com breakpoints:

- 📱 **Mobile**: < 640px
- 📱 **Tablet**: 640px - 1024px
- 🖥️ **Desktop**: > 1024px

Classes Tailwind utilizadas:
- `sm:` - Small (640px+)
- `md:` - Medium (768px+)
- `lg:` - Large (1024px+)

---

## 🎨 Paleta de Cores

```css
🔵 Azul (Primary)   - #2563EB (rgb(37, 99, 235))   - Login, Links
🟢 Verde (Success)  - #22C55E (rgb(34, 197, 94))   - Dashboard
🟡 Amarelo (Warning)- #EAB308 (rgb(234, 179, 8))   - Projetos
🟣 Roxo (Info)      - #9333EA (rgb(147, 51, 234))  - Recursos
🔴 Vermelho (Danger)- #DC2626 (rgb(220, 38, 38))   - Detalhes/Alertas
⚪ Cinza (Neutral)  - #F9FAFB → #111827            - Backgrounds
```

---

## 📊 Relacionamento User Flow ↔ Código

| User Flow (PDF) | Rota React | Componente | Cor |
|----------------|------------|------------|-----|
| LOGIN | `/login` | `Login.jsx` | 🔵 Azul |
| DASHBOARD | `/dashboard` | `Dashboard.jsx` | 🟢 Verde |
| PROJETOS | `/projects` | `Projects.jsx` | 🟡 Amarelo |
| RECURSOS | `/resources` | `Resources.jsx` | 🟣 Roxo |
| DETALHES | `/production/:id` | `ProductionDetails.jsx` | 🔴 Vermelho |

---

## 🔄 Fluxo de Navegação Detalhado

### 1. **Usuário acessa o sistema:**
```
http://localhost:3000 → Redireciona para /login
```

### 2. **Faz login:**
```
/login → (clica "ENTRAR") → /dashboard
```

### 3. **Visualiza métricas no Dashboard:**
```
/dashboard → Vê: Aeronaves (6), Conclusão (60%), Eficiência (80%), Alertas (7)
```

### 4. **Acessa lista de projetos:**
```
Header → "Projetos" → /projects
```

### 5. **Seleciona uma aeronave:**
```
/projects → (clica em card) → /production/1
```

### 6. **Adiciona nova aeronave:**
```
/projects → "+ Nova Aeronave" → Modal → Preenche → Dashboard atualiza
```

### 7. **Acessa recursos:**
```
Header → "Recursos" → /resources
```

---

## 📈 Métricas Dinâmicas (Dashboard ↔ Projects)

O **Dashboard** é alimentado pelos dados de **Projects** através do Context:

```javascript
// Quando adiciona projeto em Projects.jsx:
addProject({
  name: "Boeing 737",
  progress: 75,      // → Afeta "Taxa de Conclusão"
  efficiency: 88,    // → Afeta "Eficiência Operacional"
  alerts: 1          // → Afeta "Alertas Ativos"
})

// Dashboard.jsx recalcula automaticamente:
getDashboardMetrics() → {
  totalAircraft: 7,        // +1
  avgCompletion: 62%,      // Média atualizada
  efficiency: 81%,         // Média atualizada
  alerts: 8                // Soma atualizada
}
```

---

## 📄 Documentação Adicional

### Wireframes e User Flow:
📎 **Arquivo:** `Relatorio_Aerocode_CarlosIntrieri.pdf`
- **Seção 1-4**: Introdução, Requisitos, Público-alvo, Objetivos
- **Seção 5**: Wireframes das telas (baixa fidelidade)
- **Seção 6**: User Flow completo (diagrama com setas)
- **Seção 7**: Hierarquia de informações
- **Seção 8**: Justificativas de design
- **Seção 9**: Tecnologias utilizadas

### Wireframes Visuais:
📎 **Arquivo:** `Relatorio_Aerocode_CarlosIntrieri.pdf`
- **Páginas 8-12**: Wireframes visuais de cada tela
- **Página 13**: User Flow visual com caixas coloridas e setas

---

## 🎯 Requisitos da Atividade

### ✅ Etapa 1: Relatório PDF (CONCLUÍDO)
- [x] Wireframes de baixa fidelidade
- [x] Descrição de requisitos
- [x] Análise de público-alvo
- [x] Objetivos do projeto
- [x] Fluxo de navegação (user flow)
- [x] Hierarquia de informações
- [x] Justificativas de design

**Arquivo gerado:** `Relatorio_Aerocode_CarlosIntrieri.pdf`

### ✅ Etapa 2: Aplicação React (CONCLUÍDO)
- [x] Single Page Application (SPA)
- [x] Framework React
- [x] Protótipo navegável
- [x] Sem backend (frontend only)
- [x] Compatível com Windows 10+, Ubuntu 24.04+

**Pasta do projeto:** `aerocode/`

---

## 💻 Compatibilidade

### Sistemas Operacionais:
- ✅ Windows 10 ou superior
- ✅ Linux Ubuntu 24.04.03 ou superior
- ✅ Distribuições Linux derivadas do Ubuntu

### Navegadores:
- ✅ Google Chrome (90+)
- ✅ Mozilla Firefox (88+)
- ✅ Microsoft Edge (90+)
- ✅ Safari (14+)

---

## 📦 Entregáveis da Atividade

### 1. Relatório PDF Completo ✅
- **Arquivo:** `Relatorio_Aerocode_CarlosIntrieri.pdf`
- **Conteúdo:** 
  - Introdução
  - Análise de requisitos (funcionais e não-funcionais)
  - Perfil de público-alvo detalhado
  - Objetivos gerais e específicos
  - Descrição dos wireframes
  - Fluxo de navegação completo
  - Hierarquia de informações por tela
  - Justificativas de design (arquitetura, visual, UX)
  - Tecnologias utilizadas
  - Conclusão e próximos passos

### 2. Wireframes Visuais ✅
- **Arquivo:** `Relatorio_Aerocode_CarlosIntrieri.pdf`
- **Conteúdo:**
  - Páginas 8-12: Wireframes de cada tela
  - Página 13: User Flow com diagrama visual

### 3. Código React Completo ✅
- **Pasta:** `aerocode/`
- **Estrutura:**
  - `src/pages/` - 5 telas principais
  - `src/components/` - Header reutilizável
  - `src/context/` - Estado global
  - `package.json` - Dependências
  - `README.md` - Este arquivo

---

## 🎓 Informações Acadêmicas

**Atividade:** Avaliação Individual 2  
**Professor:** Eng. Dr. Gerson Penha  
**Disciplina:** [Desenvolvimento de Interfaces Gráficas / Web Design]  
**Instituição:** [Sua Instituição]  
**Data de Entrega:** [Inserir data]

---

## 🔐 Credenciais de Teste

Como o sistema não possui backend, qualquer email/senha pode ser utilizado para login:

```
Email: usuario@exemplo.com
Senha: qualquer_senha
```

---

## 🆘 Suporte e Dúvidas

Para dúvidas sobre o projeto:
1. Consulte o relatório PDF completo
2. Revise os wireframes visuais
3. Analise os comentários no código React

---

## 📝 Notas Importantes

### Por que não tem backend?
Conforme especificação da atividade, esta é a **Etapa 2** que consiste em desenvolver **apenas o front-end** como um protótipo navegável. O backend será implementado em etapas futuras.

### Como os dados são gerenciados?
Todos os dados estão **em memória** através do Context API. Ao recarregar a página, os dados retornam ao estado inicial (6 aeronaves pré-cadastradas).

### Por que usar `:id` nas rotas sem backend?
O `:id` é um **parâmetro de rota do React Router** (client-side), não um endpoint HTTP. O componente captura o ID da URL e busca os dados no Context (memória).

---

**🛫 AEROCODE - Gestão de Produção Aeronáutica de Excelência**

---

## ✈️ Voe alto com AEROCODE!
