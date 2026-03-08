# 🧠 QuantoriaX — Decisões Técnicas

Este documento registra as principais decisões arquiteturais e estruturais tomadas durante o desenvolvimento do projeto.

O objetivo é manter clareza técnica e justificar escolhas futuras.

---

# 1️⃣ Escolha do Vite

## Decisão
Utilizar **Vite** como ferramenta de build.

## Motivo
- Inicialização extremamente rápida
- HMR eficiente
- Configuração simples
- Melhor experiência de desenvolvimento

## Impacto
Melhora produtividade e reduz tempo de build.

---

# 2️⃣ Uso de React + TypeScript

## Decisão
Desenvolver a aplicação utilizando React com TypeScript.

## Motivo
- Componentização clara
- Forte tipagem
- Redução de bugs
- Melhor manutenção a longo prazo

## Impacto
Código mais previsível e escalável.

---

# 3️⃣ Organização por Features

## Decisão
Criar pasta `features/` para organizar funcionalidades por domínio.

## Motivo
- Separação clara de responsabilidades
- Escalabilidade futura
- Modularização

## Impacto
Facilita expansão e manutenção.

---

# 4️⃣ Separação entre UI e Layout

## Decisão
Separar componentes em:

- `components/layout`
- `components/ui`

## Motivo
- Layout contém estrutura global
- UI contém componentes reutilizáveis
- Evita mistura de responsabilidades

## Impacto
Código mais organizado e reutilizável.

---

# 5️⃣ Simulações como Módulos Independentes

## Decisão
Criar pasta `simulations/` com módulos separados.

## Motivo
- Cada simulação é um domínio isolado
- Permite evolução individual
- Facilita testes e manutenção

## Impacto
Arquitetura preparada para crescimento.

---

# 6️⃣ Layout Centralizado

## Decisão
Utilizar um componente `Layout` global contendo:

- Sidebar
- Navbar
- Área de conteúdo

## Motivo
- Consistência visual
- Facilidade de manutenção
- Melhor organização estrutural

## Impacto
Reduz repetição de código e melhora UX.

---

# 7️⃣ Documentação Desde o Início

## Decisão
Criar pasta `docs/` no início do projeto.

## Motivo
- Evitar documentação esquecida
- Manter clareza arquitetural
- Facilitar apresentação futura (portfólio)

## Impacto
Projeto mais profissional e organizado.

---

# 8️⃣ Nomeação em Inglês

## Decisão
Padronizar nomes de arquivos e pastas em inglês.

## Motivo
- Padrão da indústria
- Evita problemas com encoding
- Facilita colaboração futura

## Impacto
Projeto mais alinhado com mercado internacional.

---

# 🔮 Decisões Futuras Planejadas

- Implementar estado global (Context API ou Zustand)
- Criar SimulationLayout base
- Implementar persistência de dados
- Criar sistema de tema (dark/light)
- Implementar autenticação

---

# 📌 Observação Importante

Toda nova decisão estrutural deve ser registrada aqui.

Isso evita:

- Confusão futura
- Mudanças impulsivas
- Inconsistência arquitetural

---

# 🚀 Status Atual

✔ Estrutura modular  
✔ Separação clara de responsabilidades  
✔ Organização baseada em domínio  
✔ Documentação ativa  
✔ Arquitetura preparada para escalar  
