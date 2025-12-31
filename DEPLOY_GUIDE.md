# 🚀 Guia Rápido de Deploy na Netlify

## ✅ Projeto Pronto para Deploy!

Seu projeto está 100% configurado e otimizado para publicação na Netlify.

---

## 📋 3 Formas de Publicar

### 🎯 Opção 1: Deploy Manual (MAIS RÁPIDO - Recomendado para teste)

1. **Acesse:** https://app.netlify.com/drop
2. **Arraste a pasta `dist`** para a área de upload
3. **Pronto!** Seu site estará online em segundos

> ⚠️ **Importante:** Use a pasta `dist` que já foi gerada, NÃO a pasta raiz do projeto!

---

### 🔄 Opção 2: Deploy via Git (Recomendado para produção)

#### Passo 1: Criar repositório no GitHub

```bash
# Inicializar Git (se ainda não tiver)
git init

# Adicionar todos os arquivos
git add .

# Fazer primeiro commit
git commit -m "Initial commit - MOTTEC Landing Page"

# Conectar com GitHub (substitua com seu repositório)
git remote add origin https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git

# Enviar para GitHub
git push -u origin main
```

#### Passo 2: Conectar na Netlify

1. Acesse: https://app.netlify.com
2. Clique em **"Add new site"** → **"Import an existing project"**
3. Escolha **GitHub** e autorize o acesso
4. Selecione seu repositório
5. As configurações serão detectadas automaticamente:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
6. Clique em **"Deploy site"**

✨ **Vantagem:** Cada push no GitHub atualiza automaticamente o site!

---

### 💻 Opção 3: Deploy via CLI

```bash
# Instalar Netlify CLI
npm install -g netlify-cli

# Login na Netlify
netlify login

# Fazer deploy
netlify deploy --prod
```

Quando perguntado:
- **Publish directory:** digite `dist`

---

## 🎨 Configurações Incluídas

✅ **netlify.toml** - Configuração automática de build  
✅ **Headers de segurança** - Proteção contra XSS e clickjacking  
✅ **Cache otimizado** - Assets com cache de 1 ano  
✅ **Redirecionamentos SPA** - Todas as rotas funcionam corretamente  
✅ **.gitignore** - Arquivos desnecessários excluídos  

---

## 🔧 Comandos Úteis

```bash
# Desenvolvimento local
npm run dev

# Build de produção
npm run build

# Preview do build local
npm run preview
```

---

## 📊 Tamanho do Build

- **HTML:** 47.38 kB (gzip: 10.36 kB)
- **CSS:** 50.13 kB (gzip: 9.08 kB)
- **JavaScript:** 271.90 kB (gzip: 90.92 kB)
- **Total de imagens:** ~3.2 MB

---

## 🆘 Problemas Comuns

### Build falha na Netlify?
- Verifique se o `package.json` está commitado
- Certifique-se que `node_modules` está no `.gitignore`

### Site não carrega corretamente?
- Limpe o cache do navegador
- Verifique se a pasta `dist` foi publicada corretamente

### Imagens não aparecem?
- Verifique se a pasta `assets` está dentro do projeto
- Certifique-se que os caminhos das imagens estão corretos

---

## 🎯 Próximos Passos

1. ✅ **Teste local:** `npm run build && npm run preview`
2. 🚀 **Publique:** Escolha uma das 3 opções acima
3. 🌐 **Configure domínio:** (Opcional) Adicione domínio personalizado na Netlify
4. 📊 **Analytics:** (Opcional) Ative Netlify Analytics

---

## 📞 Suporte

Se tiver problemas, verifique:
- [Documentação Netlify](https://docs.netlify.com)
- [Documentação Vite](https://vitejs.dev)

---

**Projeto:** MOTTEC Landing Page  
**Versão:** 1.0.0  
**Status:** ✅ Pronto para produção
