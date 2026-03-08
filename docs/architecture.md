# 🧠 QuantoriaX — Arquitetura do Projeto

## 📌 Visão Geral

QuantoriaX é uma plataforma de simulações interativas voltada para aprendizado em:

- Física
- Matemática
- Astronomia
- Programação

O objetivo é oferecer um ambiente modular, escalável e organizado, permitindo a expansão futura para novas simulações e funcionalidades.

---

## 🏗️ Stack Tecnológica

- **Vite** — Build tool moderna e rápida
- **React** — Biblioteca para construção da interface
- **TypeScript** — Tipagem estática para maior segurança
- **CSS / Tailwind (se aplicável)** — Estilização
- Arquitetura modular baseada em features

---

## 🔄 Fluxo da Aplicação

```text
main.tsx
   ↓
App.tsx
   ↓
routes.tsx
   ↓
Layout (Sidebar + Navbar)
   ↓
Pages / Simulations


🧱 Estrutura de Alto Nível
main.tsx → ponto de entrada da aplicação

App.tsx → componente principal

routes.tsx → definição das rotas

Layout → estrutura base com Sidebar e Navbar

features/ → organização por domínio

simulations/ → módulos de simulação independentes

components/ → componentes reutilizáveis

services/ → comunicação externa e lógica de integração

🎯 Padrões Arquiteturais Utilizados
1️⃣ Separação por responsabilidade
Cada pasta tem um propósito claro:

UI isolada

Lógica isolada

Simulações isoladas

2️⃣ Modularização
Cada simulação funciona como um módulo independente, permitindo:

Evolução individual

Reutilização de layout base

Escalabilidade futura

3️⃣ Layout centralizado
A aplicação utiliza um Layout principal responsável por:

Sidebar

Navbar

Área de conteúdo

Isso garante consistência visual em todas as páginas.

🚀 Preparação para Escalabilidade
A arquitetura foi pensada para:

Adicionar novas simulações facilmente

Criar estado global futuramente

Integrar APIs externas

Separar camadas de UI e lógica

📌 Status Atual da Arquitetura
✔ Estrutura base definida
✔ Layout modular implementado
✔ Rotas organizadas
✔ Simulações separadas por módulo
✔ Componentes reutilizáveis criados

🔮 Próximos Passos Arquiteturais
Criar SimulationLayout base

Implementar estado global (Context ou Zustand)

Melhorar organização de simulações

Implementar persistência futura

