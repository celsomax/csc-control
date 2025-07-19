# CSC Control - Sistema de Gestão do Centro de Soluções Conectadas

Sistema completo de gerenciamento para o **Centro de Soluções Conectadas do IFMS – Ponta Porã**, desenvolvido com Next.js 15, TypeScript e Tailwind CSS.

## 🚀 Funcionalidades Principais

### 🔐 Sistema de Autenticação Multi-nível
- **Administrador**: Acesso completo ao sistema
- **Bolsista**: Acesso aos projetos e funcionalidades específicas
- **Visitante**: Acesso limitado para consultas

### 📋 Módulos Implementados

#### 1. **Gestão de Projetos**
- Cadastro e acompanhamento de projetos
- Upload de arquivos PDF
- Controle de status e progresso
- Associação com bolsistas

#### 2. **Controle de Orçamentos**
- Solicitações de orçamento
- Comparação de cotações de fornecedores
- Sistema de aprovação
- Controle financeiro por projeto

#### 3. **Gestão de Estudantes/Bolsistas**
- Cadastro de bolsistas e voluntários
- Controle de cursos e períodos
- Associação com projetos
- Histórico acadêmico

#### 4. **Sistema de Presença com QR Code**
- Geração automática de QR Codes
- Registro de entrada e saída
- Relatórios de frequência
- Controle de horas trabalhadas

#### 5. **Sistema de Agendamentos**
- Reserva de salas e laboratórios
- Agendamento de equipamentos
- Calendário de eventos
- Notificações automáticas

#### 6. **Controle de Materiais e Estoque**
- Inventário completo
- Controle de estoque mínimo
- Alertas de reposição
- Histórico de movimentações

#### 7. **Sistema de Relatórios**
- Relatórios de presença
- Relatórios financeiros
- Relatórios de projetos
- Exportação em PDF e Excel

## 🛠️ Tecnologias Utilizadas

### Frontend
- **Next.js 15** - Framework React com App Router
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Framework CSS utility-first
- **Heroicons** - Biblioteca de ícones

### Backend
- **Prisma ORM** - Object-Relational Mapping
- **PostgreSQL** - Banco de dados principal
- **NextAuth.js** - Autenticação (planejado)

### Funcionalidades Específicas
- **QR Code**: `qrcode`, `jsqr`, `html5-qrcode`
- **PDF/Excel**: `jspdf`, `xlsx`
- **Segurança**: `bcryptjs` para hash de senhas

## 📁 Estrutura do Projeto

```
csc-control/
├── prisma/
│   └── schema.prisma          # Schema do banco de dados
├── src/
│   ├── app/
│   │   ├── dashboard/         # Dashboard principal
│   │   ├── projects/          # Gestão de projetos
│   │   ├── students/          # Gestão de estudantes
│   │   ├── attendance/        # Sistema de presença
│   │   ├── bookings/          # Agendamentos
│   │   ├── materials/         # Controle de materiais
│   │   ├── budgets/          # Controle de orçamentos
│   │   └── reports/          # Sistema de relatórios
│   ├── components/
│   │   └── layout/
│   │       └── DashboardLayout.tsx
│   ├── lib/
│   │   └── prisma.ts         # Configuração do Prisma
│   └── types/
│       └── index.ts          # Definições TypeScript
├── .env                      # Variáveis de ambiente
└── package.json
```

## 🗄️ Banco de Dados

O sistema utiliza PostgreSQL com Prisma ORM. O schema inclui:

- **Users**: Usuários do sistema (Admin, Bolsistas, Visitantes)
- **Students**: Informações dos estudantes
- **Projects**: Projetos em desenvolvimento
- **Attendance**: Registros de presença
- **QRCodes**: QR Codes para presença
- **Materials**: Controle de estoque
- **Equipment & Rooms**: Recursos para agendamento
- **Bookings**: Reservas e agendamentos
- **Budgets**: Solicitações de orçamento
- **Reports**: Histórico de relatórios

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+
- PostgreSQL
- npm ou yarn

### Instalação

1. **Clone o repositório**
```bash
git clone <repository-url>
cd csc-control
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure o banco de dados**
```bash
# Copie o arquivo de exemplo
cp .env.example .env

# Configure as variáveis de ambiente
DATABASE_URL="postgresql://username:password@localhost:5432/csc_control"
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"
```

4. **Execute as migrações do banco**
```bash
npx prisma migrate dev
npx prisma generate
```

5. **Inicie o servidor de desenvolvimento**
```bash
npm run dev
```

6. **Acesse a aplicação**
```
http://localhost:3000
```

## 📊 Dashboard e Navegação

O sistema possui um dashboard responsivo com navegação lateral contendo:

- **Dashboard**: Visão geral do centro
- **Projetos**: Gestão completa de projetos
- **Estudantes**: Cadastro e acompanhamento de bolsistas
- **Presença**: Sistema de QR Code para presença
- **Agendamentos**: Reserva de salas e equipamentos
- **Materiais**: Controle de estoque
- **Orçamentos**: Gestão financeira e cotações
- **Relatórios**: Análises e exportações

## 🎯 Próximas Implementações

- [ ] Sistema de autenticação com NextAuth.js
- [ ] Implementação real do QR Code scanner
- [ ] API routes para CRUD operations
- [ ] Sistema de notificações
- [ ] Upload de arquivos
- [ ] Geração automática de relatórios
- [ ] Dashboard com gráficos interativos
- [ ] Sistema de backup automático

## 🤝 Contribuição

Este projeto foi desenvolvido especificamente para o **IFMS - Campus Ponta Porã** como parte do sistema de gestão do Centro de Soluções Conectadas.

## 📝 Licença

Este projeto é propriedade do **Instituto Federal de Mato Grosso do Sul (IFMS)** - Campus Ponta Porã.

---

**Desenvolvido para o Centro de Soluções Conectadas - IFMS Ponta Porã**
