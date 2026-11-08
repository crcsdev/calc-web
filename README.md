# CALC — Calculadora Minimalista & Multiplataforma

[![Expo SDK](https://img.shields.io/badge/Expo-SDK%2058-blue.svg)](https://expo.dev/)
[![React Native](https://img.shields.io/badge/React%20Native-0.88-61DAFB.svg?logo=react&logoColor=white)](https://reactnative.dev/)
[![React](https://img.shields.io/badge/React-19.3-61DAFB.svg?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6.svg?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Platform Support](https://img.shields.io/badge/Platforms-iOS%20%7C%20Android%20%7C%20Web%20(PWA)-orange.svg)](#)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

**CALC** é uma aplicação de calculadora minimalista, rápida e fluida desenvolvida com **Expo** e **React Native**, projetada para oferecer uma experiência nativa impecável em dispositivos móveis (Android e iOS) e na Web como um Progressive Web App (PWA).

O projeto adota uma abordagem *mobile-first*, priorizando performance, ausência de elementos visuais desnecessários, tempos de resposta instantâneos e suporte completo a safe areas, rotação de tela e temas dinâmicos.

---

## Sumário

- [Visão Geral & Recursos](#-visão-geral--recursos)
- [Arquitetura do Projeto](#-arquitetura-do-projeto)
  - [Fluxo de Dados & Contextos](#fluxo-de-dados--contextos)
  - [Estrutura de Diretórios](#estrutura-de-diretórios)
- [Destaques Técnicos & Decisões de Engenharia](#-destaques-técnicos--decisões-de-engenharia)
- [Stack de Tecnologias](#-stack-de-tecnologias)
- [Como Executar o Projeto](#-como-executar-o-projeto)
- [Testes Automatizados](#-testes-automatizados)
- [Build e Publicação](#-build-e-publicação)
- [Licença](#-licença)

---

## 🚀 Visão Geral & Recursos

- **Cálculo com Precedência Real & Preview em Tempo Real:** Motor matemático baseado em árvore de expressões (`expr-eval`), exibindo pré-visualização instantânea do resultado antes mesmo de pressionar o botão de igualdade (`=`).
- **Repetição Inteligente de Operações:** Pressionar `=` repetidamente reaplica o último operador e operando (ex.: `5 + 2 = 7`, `=` ➔ `9`, `=` ➔ `11`).
- **Formatação Numérica Dinâmica:** Formatação com separadores de milhares e conversão de símbolos visuais (`×`, `÷`) sem travar a digitação contínua de decimais.
- **8 Esquemas de Cores (Temas):** Paletas customizadas (`black`, `white`, `blue`, `green`, `pink`, `purple`, `yellow`, `red`) com ajuste sincronizado do contraste da barra de status móvel e do navegador.
- **Histórico Persistente de Cálculos:** Salvo automaticamente em armazenamento local assíncrono (`AsyncStorage`), permitindo reutilizar resultados anteriores com um toque ou limpar a qualquer momento.
- **Internacionalização (i18n):** Suporte nativo a Português (`pt-BR`) e Inglês (`en`), com persistência e detecção automática do idioma do sistema.
- **Suporte a Teclado Físico & Área de Transferência (Web):** Digitação direta via teclado do computador, atalhos para cálculo, limpeza (`Backspace`, `Delete`, `Escape`) e cópia/cola (`Ctrl+C` / `Ctrl+V`).
- **Progressive Web App (PWA):** Manifesto web configurado (`manifest.json`), service worker registrado para caching e páginas de conformidade legal integradas.

---

## 🏛 Arquitetura do Projeto

A aplicação adota a convenção de roteamento baseada em arquivos do **Expo Router** na pasta `src/app/`, mantendo toda a lógica de negócio, componentes visuais e scripts de suporte organizados fora das rotas.

### Fluxo de Dados & Contextos

```mermaid
flowchart TD
    AppRoot["ExpoRoot / RootLayout (_layout.tsx)"]
    SW["RegisterServiceWorker (Web PWA)"]
    ThemeProvider["ThemeProvider (ColorScripts.tsx)"]
    LangProvider["LanguageProvider (TranslationData.tsx)"]
    CalcBody["CalculatorBody (Estado Principal)"]
    
    Nav["NavigationBar"]
    Screen["CalculatorScreen (Expressão + Preview)"]
    Keypad["CalculatorKeyboard (Teclado Virtual)"]
    
    MenuModal["MainMenu (Modal)"]
    ColorsModal["ColorsMenu (Modal)"]
    HistoryModal["HistoryModal (Modal)"]
    
    Storage[("AsyncStorage")]
    MathEngine["MathOperations (expr-eval)"]
    KeyboardShortcuts["useKeyboardShortcuts (Web)"]

    AppRoot --> SW
    AppRoot --> ThemeProvider
    ThemeProvider --> LangProvider
    LangProvider --> CalcBody

    CalcBody --> Nav
    CalcBody --> Screen
    CalcBody --> Keypad
    CalcBody --> MenuModal
    CalcBody --> ColorsModal
    CalcBody --> HistoryModal

    CalcBody <--> Storage
    CalcBody <--> MathEngine
    CalcBody <--> KeyboardShortcuts
    ThemeProvider <--> Storage
    LangProvider <--> Storage
```

### Estrutura de Diretórios

```
CALC/
├── assets/                    # Assets estáticos para bundling mobile
├── dist/                      # Artefatos exportados da versão Web estática
├── public/                    # Assets públicos para PWA (manifest, serviceWorker, políticas)
│   ├── policiesPages/         # Termos de uso e política de privacidade estáticas
│   ├── icon-512.png
│   ├── manifest.json
│   └── serviceWorker.js
├── src/
│   ├── app/                   # Rotas e layouts do Expo Router
│   │   ├── _layout.tsx        # Layout raiz (Providers e configuração de navegação)
│   │   └── index.tsx          # Tela principal (carrega CalculatorBody)
│   ├── components/
│   │   ├── typeScript/        # Módulos de lógica de negócio e utilitários
│   │   │   ├── Helpers.ts                # Utilitários de viewport (dvh)
│   │   │   ├── MathOperations.ts         # Avaliação, parsing e formatação matemática
│   │   │   ├── RegisterServiceWorker.ts  # Registro do Service Worker Web
│   │   │   └── UseKeyboardShortcuts.ts   # Listener de eventos de teclado e clipboard
│   │   └── typeScriptXML/     # Componentes visuais (React Native / TSX)
│   │       ├── CalculatorBody.tsx        # Orquestrador de estado e layout principal
│   │       ├── CalculatorKeyboard.tsx    # Grade de botões do teclado numérico
│   │       ├── CalculatorScreen.tsx      # Visor com scroll vertical de expressões
│   │       ├── ColorScripts.tsx          # ThemeProvider, paletas e meta tags
│   │       ├── ColorsMenu.tsx            # Modal de seleção de temas
│   │       ├── HistoryModal.tsx          # Modal de exibição do histórico de cálculos
│   │       ├── MainMenu.tsx              # Menu principal com seletor de idioma
│   │       ├── NavigationBar.tsx         # Barra superior com botões de ação
│   │       └── TranslationData.tsx       # LanguageProvider e dicionário i18n
│   └── images/                # Imagens e ícones de alta resolução
├── tests/                     # Testes automatizados (Node.js Test Runner)
│   └── modalAndStatusBar.test.mjs
├── app.json                   # Configuração do Expo e metadados de compilação
├── eas.json                   # Perfis de compilação na nuvem (EAS Build)
├── package.json               # Dependências e scripts do projeto
├── tsconfig.json              # Configurações do TypeScript e path aliases (@/*)
└── AGENTS.md                  # Diretrizes técnicas do projeto
```

---

## ⚡ Destaques Técnicos & Decisões de Engenharia

### 1. Safe Area Híbrida (Mobile Nativo vs. Web)
Em dispositivos móveis com entalhes (notches) ou Dynamic Island, o layout precisa respeitar as áreas seguras:
- **No Nativo:** Utiliza o `<SafeAreaView>` do `react-native-safe-area-context` para respeitar os limites de sistema automaticamente.
- **Na Web:** Utiliza variáveis CSS dinâmicas `env(safe-area-inset-*)` combinadas com a meta tag `viewport-fit=cover`, garantindo que o layout se adapte automaticamente a mudanças de orientação (retrato e paisagem) sem sobreposição de barras.

### 2. Prevenção de FOUC e Animações em Modais
Para evitar o Flash of Unstyled Content (FOUC) ou piscamentos de backdrop no React Native Web:
- Os modais utilizam `animationType="none"`, desativando as transições de classe CSS automáticas do RN Web que geravam atrasos descompassados de 250ms.
- A animação do backdrop e da caixa flutuante é orquestrada de forma única pelo `Animated` do React Native, garantindo que o fade-in e fade-out ocorram de forma perfeitamente sincronizada em todas as plataformas.

### 3. Sincronização Dinâmica da Barra de Status no Safari iOS
No Safari móvel, camadas com `position: fixed` tocando a borda superior (`y = 0`) podem fazer o navegador congelar a atualização da cor da barra de status durante a navegação em diálogos. 
- A aplicação utiliza um micro-deslocamento na Web somado à emissão de eventos de redimensionamento e atualização direta de `<meta name="theme-color">`, garantindo que a barra de status mude instantaneamente conforme o usuário seleciona novas cores no menu.

---

## 📦 Stack de Tecnologias

| Pacote | Versão | Finalidade |
| :--- | :--- | :--- |
| **Expo** | `~58.0.22` | Plataforma base e runtime unificado |
| **Expo Router** | `~58.0.29` | Navegação estruturada por sistema de arquivos |
| **React Native** | `0.88.1` | Framework base para componentes nativos |
| **React** | `19.3.0` | Biblioteca de interfaces e renderização |
| **react-native-web** | `^0.21.4` | Camada de compatibilidade de componentes RN para Web |
| **react-native-safe-area-context**| `~5.10.1` | Gerenciamento de áreas seguras e insets de tela |
| **expr-eval** | `^2.0.2` | Interpretador e avaliador de expressões matemáticas |
| **@react-native-async-storage/async-storage** | `2.2.0` | Armazenamento chave-valor local persistente |
| **lucide-react-native** | `^1.65.0` | Conjunto de ícones vetoriais modernos |
| **TypeScript** | `~6.0.3` | Tipagem estática e segurança em tempo de compilação |

---

## 💻 Como Executar o Projeto

### Pré-requisitos
- [Node.js](https://nodejs.org/) versão 18 ou superior instalada.
- Gerenciador de pacotes `npm` ou `bun`.

### 1. Instalar as dependências
```bash
npm install
```

> **Aviso:** Para adicionar novas dependências nativas compatíveis com a versão do Expo, utilize sempre:
> ```bash
> npx expo install <nome-do-pacote>
> ```

### 2. Iniciar o servidor de desenvolvimento
```bash
npm start
# ou
npx expo start
```

Opções de execução a partir do menu do Expo CLI:
- Pressione **`w`** para abrir no navegador (Web).
- Pressione **`a`** para abrir no emulador Android conectado.
- Pressione **`i`** para abrir no simulador iOS (macOS).
- Escaneie o QR Code com o aplicativo **Expo Go** no seu celular físico.

---

## 🧪 Testes Automatizados

O projeto inclui uma suíte de testes de regressão focada em integridade estrutural, sincronização de temas e compatibilidade de modais no ambiente Web:

```bash
npm test
```

Para executar a verificação estática de tipos (TypeScript):
```bash
npx tsc --noEmit
```

---

## 🏗 Build e Publicação

### Exportação Estática para Web
Gera a compilação estática otimizada para publicação em servidores de hospedagem (Netlify, Vercel, GitHub Pages, etc.) na pasta `dist/`:
```bash
npm run build
```

### Compilação Mobile (EAS Build)
Para gerar os binários de produção para Android (`.apk` / `.aab`) e iOS (`.ipa`):
```bash
# Compilar para Android
npx eas-cli build --platform android

# Compilar para iOS
npx eas-cli build --platform ios
```

---

## 📄 Licença

Este projeto é distribuído sob os termos da licença **MIT**. Consulte o arquivo [LICENSE](./LICENSE) para mais detalhes.
