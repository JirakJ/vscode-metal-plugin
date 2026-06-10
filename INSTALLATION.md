# Metal Language Support Extension - Installation Guide

## Příprava pro publikování

### 1. Instalace VS Code Extension Manager (vsce)

```bash
npm install -g vsce
```

### 2. Kompilace extension

```bash
npm run compile
```

### 3. Vytvoření VSIX balíčku

```bash
vsce package
```

### 4. Lokální instalace

```bash
code --install-extension metal-language-support-1.0.0.vsix
```

## Testování extension

1. Otevřete VS Code
2. Stiskněte `F5` pro spuštění extension v Development Mode
3. Otevřete soubor `example.metal` v novém VS Code okně
4. Ověřte:
   - Syntax highlighting funguje správně
   - Snippets se zobrazují při psaní (např. `vertex` + Tab)
   - Hover tooltips fungují pro Metal funkce
   - Auto-completion nabízí Metal typy a funkce
   - File ikony se zobrazují v exploreru

## Publikování do Marketplace

1. Vytvořte účet na [Visual Studio Marketplace](https://marketplace.visualstudio.com/)
2. Vytvořte Personal Access Token v Azure DevOps
3. Přihlaste se pomocí vsce:

```bash
vsce login <publisher-name>
```

4. Publikujte extension:

```bash
vsce publish
```

## Struktura projektu

```
VSCode_Metal_plugin/
├── .vscode/              # VS Code configuration
├── images/               # Icons and graphics
├── snippets/             # Code snippets
├── src/                  # TypeScript source code
├── syntaxes/             # TextMate grammar
├── themes/               # Color themes
├── example.metal         # Example Metal file
├── language-configuration.json
├── package.json          # Extension manifest
├── README.md
├── CHANGELOG.md
└── LICENSE
```

## Funkce extension

- ✅ Syntax highlighting pro Metal Shading Language 4
- ✅ Code snippets pro shadery, kernely a common patterns
- ✅ Language configuration (auto-closing, commenting)
- ✅ Custom file ikony pro .metal a .msl soubory
- ✅ Metal Dark theme optimalizovaný pro shader code
- ✅ Hover tooltips pro Metal built-in funkce
- ✅ Auto-completion pro Metal typy a funkce
- ✅ Command pro vytvoření nového Metal souboru

## Podpora

Pro více informací o Metal Shading Language navštivte:
- [Apple Metal Documentation](https://developer.apple.com/metal/)
- [Metal Shading Language Specification](https://developer.apple.com/metal/Metal-Shading-Language-Specification.pdf)