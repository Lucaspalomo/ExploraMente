# 📁 QuantoriaX — Estrutura de Pastas

## 📌 Visão Geral

A estrutura do projeto foi organizada visando:

- Clareza
- Separação de responsabilidades
- Escalabilidade
- Manutenção facilitada

---

## 🗂️ Estrutura Atual

```text
QUANTORIAX/
├── docs/
│   ├── architecture.md
│   ├── structure.md
│   └── decisions.md
│
├── public/
│   └── (arquivos públicos e favicon)
│
├── src/
│   ├── app/
│   │   ├── App.tsx
│   │   └── routes.tsx
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Layout.tsx
│   │   │   ├── Navbar.tsx
│   │   │   └── Sidebar.tsx
│   │   │
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── PageTitle.tsx
│   │   │   └── PageWrapper.tsx
│   │   │
│   │   ├── GeminiChat.tsx
│   │   └── ParticlesBackground.tsx
│   │
│   ├── features/
│   │   └── dashboard/
│   │       ├── Dashboard.tsx
│   │       └── index.ts
│   │
│   ├── simulations/
│   │   ├── AstronomyModule.tsx
│   │   ├── CodeModule.tsx
│   │   ├── MathModule.tsx
│   │   └── PhysicsModule.tsx
│   │
│   ├── services/
│   │   └── geminiService.ts
│   │
│   ├── constants.ts
│   ├── types.ts
│   ├── main.tsx
│   └── index.css
│
├── .env.local
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts


🧠 Explicação das Pastas
📂 docs/
Contém toda a documentação do projeto.
Não faz parte do bundle da aplicação.

📂 public/
Arquivos estáticos acessíveis diretamente pelo navegador.
Ex: favicon, imagens públicas.

📂 src/
Contém todo o código fonte da aplicação.

🔹 app/
Responsável por:

Configuração principal da aplicação

Rotas

Ponto central da árvore de componentes

Arquivos importantes:

App.tsx → Componente raiz

routes.tsx → Definição das rotas da aplicação

🔹 components/
Componentes reutilizáveis da aplicação.

layout/
Componentes estruturais globais:

Layout principal

Navbar

Sidebar

Responsável pela estrutura visual fixa da aplicação.

ui/
Componentes reutilizáveis e genéricos:

Botões

Cards

Wrappers

Títulos

Esses componentes não possuem lógica de negócio.

🔹 features/
Organização baseada em domínio.

Cada feature pode conter:

Componentes próprios

Lógica específica

Arquivo de exportação (index.ts)

Exemplo:
dashboard/ representa uma feature independente.

🔹 simulations/
Contém os módulos de simulação.

Cada módulo representa:

Um domínio específico

Uma experiência interativa independente

Objetivo:
Permitir expansão futura para novas simulações.

🔹 services/
Camada responsável por:

Comunicação com APIs

Lógica externa

Integrações

Mantém separação entre UI e lógica externa.

🔹 Arquivos Raiz Importantes
main.tsx → Entrada da aplicação

index.css → Estilos globais

vite.config.ts → Configuração do build

tsconfig.json → Configuração TypeScript

🎯 Organização Pensada Para
Escalar novas simulações

Adicionar estado global no futuro

Criar módulos independentes

Manter código limpo e previsível

Facilitar manutenção

🚀 Status
✔ Estrutura modular
✔ Separação clara de responsabilidades
✔ Organização baseada em domínio
✔ Preparado para crescimento