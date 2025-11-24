# Configuration Cloudflare pour le Serveur de Logs

Ce guide explique comment configurer et déployer l'application avec le serveur de logs sur Cloudflare.

## 🚀 Configuration du KV Namespace

### 1. Installer Wrangler CLI

```bash
npm install -g wrangler
# ou
pnpm add -g wrangler
```

### 2. Se connecter à Cloudflare

```bash
wrangler login
```

### 3. Créer le KV Namespace

```bash
# Pour la production
wrangler kv:namespace create "FAIL_LOGS"

# Pour le preview (développement)
wrangler kv:namespace create "FAIL_LOGS" --preview
```

Ces commandes vont générer des IDs. Copiez-les et remplacez dans `wrangler.toml` :

```toml
[[kv_namespaces]]
binding = "FAIL_LOGS"
id = "votre_id_de_production"  # Remplacer avec l'ID généré

[env.development.kv_namespaces]
[[env.development.kv_namespaces]]
binding = "FAIL_LOGS"
preview_id = "votre_id_de_preview"  # Remplacer avec l'ID preview généré
```

## 🌐 Configuration du DNS personnalisé

### 1. Dans le dashboard Cloudflare

1. Allez sur votre domaine `giraudet.me`
2. Cliquez sur **DNS**
3. Ajoutez un enregistrement CNAME :
   - **Type** : CNAME
   - **Name** : `thomps`
   - **Target** : `<votre-projet>.pages.dev` (l'URL de votre déploiement Cloudflare Pages)
   - **Proxy status** : Activé (orange cloud)

### 2. Dans Cloudflare Pages

1. Allez dans votre projet Cloudflare Pages
2. Cliquez sur **Custom domains**
3. Ajoutez `thomps.giraudet.me`
4. Cloudflare va vérifier automatiquement le DNS

## 📦 Déploiement

### Option A : Via Cloudflare Pages (Recommandé)

1. Connectez votre repository GitHub à Cloudflare Pages
2. Configuration du build :
   - **Framework preset** : SvelteKit
   - **Build command** : `pnpm build`
   - **Build output directory** : `.svelte-kit/cloudflare`
3. Dans **Environment variables**, ajoutez les bindings KV (se fait automatiquement si wrangler.toml est configuré)

### Option B : Via Wrangler CLI

```bash
# Build l'application
pnpm build

# Déployer
wrangler pages deploy .svelte-kit/cloudflare
```

## 🧪 Test local

```bash
# Développement local avec KV
pnpm dev
```

## 📝 Utilisation de l'API

### POST /fail - Enregistrer un nouveau log

```bash
curl -X POST https://thomps.giraudet.me/fail
```

Réponse :
```json
{
  "success": true,
  "event": {
    "id": "uuid-ici",
    "timestamp": 1234567890
  }
}
```

### GET /fail - Récupérer tous les logs

```bash
curl https://thomps.giraudet.me/fail
```

Réponse :
```json
{
  "logs": [
    {
      "id": "uuid-1",
      "timestamp": 1234567890
    },
    {
      "id": "uuid-2",
      "timestamp": 1234567800
    }
  ]
}
```

## 🎯 Limites du Free Tier

- **KV Reads** : 100,000/jour ✅
- **KV Writes** : 1,000/jour ✅
- **KV Storage** : 1 GB ✅
- **Pages Requests** : Illimités ✅

L'application stocke maximum 100 logs pour éviter de dépasser les limites.

## 🔧 Troubleshooting

### Erreur "KV namespace not configured"

Vérifiez que :
1. `wrangler.toml` contient les bons IDs de KV
2. Le binding s'appelle bien `FAIL_LOGS`
3. Vous avez redéployé après avoir modifié `wrangler.toml`

### DNS ne se résout pas

1. Attendez 5-10 minutes pour la propagation DNS
2. Vérifiez que le CNAME pointe bien vers `<projet>.pages.dev`
3. Vérifiez que le proxy Cloudflare est activé (orange cloud)

## 📚 Ressources

- [Cloudflare KV Docs](https://developers.cloudflare.com/kv/)
- [Cloudflare Pages Docs](https://developers.cloudflare.com/pages/)
- [SvelteKit Adapter Cloudflare](https://kit.svelte.dev/docs/adapter-cloudflare)
