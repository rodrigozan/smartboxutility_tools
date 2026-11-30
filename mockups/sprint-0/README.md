# Mockups da Sprint 0

Mockups interativos 0.1 a 0.5 do Smart Utility Box, criados com a skill `web-artifacts-builder` (React + TypeScript + Vite + Tailwind + shadcn/ui).

- Publicado em: https://claude.ai/artifact/FcfEYvtbGYHAy86pAMhfbR (privado; compartilhar pelo menu Share)
- Arquivo único: `bundle.html` (abre direto no navegador)
- Código: `src/App.tsx` (visualizador), `src/site/` (páginas, shell, dados e `site.css` com os tokens do design system)

## Rodar e gerar o bundle

```
pnpm install
pnpm dev
pnpm exec vite build
python3 inline.py
```

`inline.py` junta o JS e o CSS do `dist/` em `bundle.html`. Ele substitui o passo do Parcel do `bundle-artifact.sh`, que falha neste VPS porque o pnpm bloqueia os scripts de build do Parcel (`ERR_PNPM_IGNORED_BUILDS`).
