# Estrutura de Projeto - Portfólio Profissional

## Organização de Pastas

```
Portifólio/
├── src/                          # Código-fonte do projeto
│   ├── pages/                    # Páginas HTML
│   │   └── index.html           # Página principal
│   ├── styles/                   # Estilos CSS
│   │   └── style.css            # Estilos únicos
│   └── scripts/                  # Scripts JavaScript
│       └── script.js            # Lógica do frontend
│
├── assets/                       # Recursos estáticos
│   └── images/                   # Imagens do projeto
│       ├── logo.png
│       ├── avatar.png
│       ├── fundo.png
│       └── Ícones.png
│
├── public/                       # Arquivos públicos
│   └── docs/                     # Documentos e PDFs
│       └── Curriculo-Eliel.pdf
│
├── README.md                     # Documentação do projeto
├── package.json                  # Configuração do projeto
└── .gitignore                    # Arquivos ignorados pelo Git
```

## Padrão de Nomenclatura

- **Pastas**: lowercase, sem espaços (ex: `src`, `assets`, `images`)
- **Arquivos**: lowercase com extensão (ex: `index.html`, `style.css`, `script.js`)
- **Componentes**: CamelCase se reutilizável (futuro)

## Boas Práticas

✅ Separação clara de responsabilidades (conteúdo, estilo, lógica)  
✅ Estrutura escalável para crescimento do projeto  
✅ Fácil manutenção e localização de arquivos  
✅ Segurança com `.gitignore` configurado  
✅ Pronto para versionamento Git  

## Como Usar

```bash
# Iniciar um servidor local para desenvolvimento
npm start

# Ou usar sua ferramenta favorita
python -m http.server 8000
```

---
Estrutura profissional criada em 13/03/2026
