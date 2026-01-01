# MOTTEC - Landing Page

Landing page profissional para e-book automotivo com tecnologia Stellantis.

## 🚀 Tecnologias

- **Vite** - Build tool e dev server
- **TailwindCSS** - Framework CSS utilitário
- **GSAP** - Animações avançadas
- **Swiper.js** - Carrossel de depoimentos
- **Lucide Icons** - Ícones modernos

## 📦 Instalação

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview
```

## 🌐 Deploy na Netlify

### Opção 1: Deploy via Git (Recomendado)

1. Faça push do projeto para GitHub/GitLab/Bitbucket
2. Acesse [Netlify](https://app.netlify.com)
3. Clique em "Add new site" → "Import an existing project"
4. Conecte seu repositório
5. As configurações de build serão detectadas automaticamente via `netlify.toml`
6. Clique em "Deploy site"

### Opção 2: Deploy Manual (Drag & Drop)

1. Execute o build: `npm run build`
2. Acesse [Netlify Drop](https://app.netlify.com/drop)
3. Arraste a pasta `dist` para a área de upload
4. Pronto! Seu site estará no ar

### Opção 3: Deploy via Netlify CLI

```bash
# Instalar Netlify CLI globalmente
npm install -g netlify-cli

# Login na Netlify
netlify login

# Deploy
netlify deploy --prod
```

## 📁 Estrutura do Projeto

```
mottec-landing-page/
├── assets/           # Imagens e recursos estáticos
├── src/
│   ├── main.js      # JavaScript principal
│   └── style.css    # Estilos customizados
├── index.html       # HTML principal
├── netlify.toml     # Configuração Netlify
├── vite.config.js   # Configuração Vite
├── tailwind.config.js
└── package.json
```

## ⚙️ Configurações

O arquivo `netlify.toml` já está configurado com:
- ✅ Diretório de publicação: `dist`
- ✅ Comando de build: `npm run build`
- ✅ Redirecionamentos para SPA
- ✅ Headers de segurança
- ✅ Cache otimizado para assets

## 🔧 Desenvolvimento

O projeto usa Vite para desenvolvimento rápido com Hot Module Replacement (HMR).

```bash
npm run dev
```

Acesse: `http://localhost:5173`

## 📝 Licença

Projeto privado - MOTTEC © 2024
Teste Cloudflare Pages

