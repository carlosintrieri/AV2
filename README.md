# ✈️ AEROCODE - Sistema de Gestão de Produção Aeronáutica

## 📋 Sobre o Projeto

**AEROCODE** é um sistema completo de gestão de produção aeronáutica desenvolvido em React. O sistema permite o acompanhamento em tempo real da fabricação de aeronaves, monitoramento de métricas operacionais, gestão de recursos e alertas de produção.

---

## 🎯 User Flow - Documentação Visual

O fluxo de navegação do sistema está documentado no **relatório de wireframes** (`Relatorio_Aerocode_DEFINITIVO.pdf` - Página 13), que ilustra visualmente como o usuário navega pelas diferentes seções:

### 📊 Diagrama de Fluxo:
                   ┌─────────────────┐
                   │      🔵 LOGIN    │
                   │   Tela Inicial   │
                   └────────┬─────────┘
                            │
                            │ Autenticação
                            ▼
                   ┌─────────────────┐
                   │    🟢 DASHBOARD  │
                   │    Visão Geral   │
                   └──────┬─────┬─────┘
                          │     │
                          │     │
                ┌─────────▼┐   ┌──────────────┐
                │  🟡PROJETOS │   │   🟣 RECURSOS  │
                │  Aeronaves │   │   Materiais   │
                └──────┬─────┘   └──────┬───────┘
                       │               │
                       │   Selecionar  │
                       ▼               ▼
                   ┌──────────────────────────┐
                   │        🔴 DETALHES       │
                   │         Produção         │
                   └──────────────────────────┘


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
└── package.json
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
# Clone o repositório
git clone https://github.com/carlosintrieri/AV2.git

# Entre na pasta
cd aerocode

# Instale as dependências
npm install

# Execute o projeto
npm start
```

O sistema estará disponível em: **http://localhost:3000**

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

## 🎯 Próximos Passos (Roadmap)

- [ ] Implementar autenticação real (JWT)
- [ ] Backend com Node.js + Express
- [ ] Banco de dados (MongoDB/PostgreSQL)
- [ ] Sistema de notificações em tempo real
- [ ] Relatórios em PDF
- [ ] Dashboard analytics avançado
- [ ] Módulo de controle de qualidade
- [ ] Integração com APIs de fornecedores

---

## 📄 Documentação Adicional

### Wireframes e User Flow:
📎 **Arquivo:** `Relatorio_Aerocode_DEFINITIVO.pdf`
- Página 8-12: Wireframes das telas
- **Página 13**: User Flow completo

### Componentes:
- **Header.jsx**: Navegação principal com logo e menu
- **ProjectContext.jsx**: Gerenciamento de estado global

---

## 👥 Autor

Desenvolvido como parte do sistema de gestão aeronáutica AEROCODE.

---

## 📝 Licença

Este projeto é privado e de uso interno.

---

## 🆘 Suporte

Para dúvidas ou sugestões, consulte a documentação completa no PDF anexo.

---

**🛫 AEROCODE - Gestão de Produção Aeronáutica de Excelência**

---

**✈️ Voe alto com AEROCODE!**
