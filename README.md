# Fullstack CRUD Permit System 🛂

Este é um ecossistema completo de gestão de vistos e agências. O projeto utiliza uma arquitetura de múltiplos serviços no backend para garantir a separação de responsabilidades e escalabilidade, tudo orquestrado via Docker.

## 🛠️ Estrutura do Sistema

O projeto está organizado na pasta raiz `App-completo` e dividido da seguinte forma:

### 🖥️ Backend (Java / Spring Boot)
O backend é composto por 4 APIs independentes que gerenciam o núcleo do negócio:
- **api-agencias**: Gestão de parceiros e agências vinculadas.
- **apidepedidos**: Controle de fluxo de solicitações.
- **ApideVistos**: Gerenciamento de tipos e documentação de vistos.
- **projetoUsuariosApi**: Controle de autenticação e permissões (Master vs Comum).

### 🎨 Frontend (Angular)
- Interface moderna com visualização estilo **Kanban** para o acompanhamento dos processos em tempo real.

### 🗄️ Banco de Dados & Infra
- **PostgreSQL**: Base de dados relacional.
- **Docker Compose**: Configuração unificada para subir todos os serviços e o banco de dados simultaneamente através do container `app-completo`.

---

## 🔒 Segurança e Níveis de Acesso

O sistema implementa **RBAC (Role-Based Access Control)**:
* **Master (Admin):** Poder total de edição, exclusão e gestão de usuários.
* **Usuário Comum:** Acesso operacional para cadastro e consulta de pedidos.

---

## 🚀 Como Rodar o Projeto

1. Certifique-se de que o Docker está em execução.
2. No terminal, dentro da pasta `App-completo`:
   ```bash
   docker-compose up --build
