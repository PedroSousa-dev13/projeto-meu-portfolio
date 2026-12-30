# Meu Portfolio

**Pedro Sousa · Backend Developer · Portugal**

[Ver o portfolio](https://pedrosousa-dev13.gitlab.io/pessoal/projeto-meu-portfolio/) · [GitHub](https://github.com/PedroSousa-dev13) · [GitLab](https://gitlab.com/pedrosousa-dev13)

---

## Sobre

Este é o meu portfolio. Comecei por usar outro site como base porque gostei da forma como estava organizado — da clareza da navegação, da divisão por secções e da maneira simples como a informação era apresentada. A partir daí fui adaptando tudo à minha maneira.

Ao longo do caminho acrescentei também alguns pontos da minha personalidade: o gosto por metal, um visual feito de sinal — traços, ondas e picos no vermelho — em vez do típico portfolio de cartões, um player de música discreto e algumas decisões que não são muito comuns neste tipo de site. O resultado é um sítio que se parece comigo: direto, um pouco diferente e feito para durar.

Está em português e inglês. Podes mudar de idioma no topo da página.

## O que vais encontrar

- **Projetos** — coisas que construí, de automação empresarial a ferramentas para mim.
- **Certificações** — credenciais que tirei pelo caminho.
- **Trajetória** — onde trabalhei e onde estudei.
- **Dev logs** — notas sobre o que aprendi, experimentei e por vezes não correu como planeado.
- **Playlist** — as bandas que me acompanham enquanto trabalho.
- **Contacto** — se quiseres falar, é por aqui.

## Metas e planos

- Ter um sítio que sirva mesmo para mostrar trabalho, não só para "ter um portfolio".
- Ir acrescentando projetos reais e histórias por trás deles, em vez de descrições genéricas.
- Ligar o formulário de contacto a um serviço de email — hoje é apenas uma demonstração.
- Manter tudo rápido, acessível e simples de atualizar.

## Ver o projeto

🌐 **https://pedrosousa-dev13.gitlab.io/pessoal/projeto-meu-portfolio/**

O código está em https://gitlab.com/pedrosousa-dev13/pessoal/projeto-meu-portfolio.

## Captura do site

![Página inicial do portfolio](docs/screenshots/home.jpg)

## Para quem quiser mexer no código

Next.js 14, TypeScript e Tailwind CSS, com next-intl para os dois idiomas. O conteúdo todo vive em `src/lib/data.ts`; os textos de interface em `src/messages/`. O site é exportado como HTML estático e publicado no GitLab Pages através de `.gitlab-ci.yml` (com workflow de GitHub Pages em `.github/workflows/deploy.yml`).

```bash
npm ci
npm run dev       # http://localhost:3000/pt/
npm run build     # gera a pasta out/ para deploy
```

Nota: o player usa a API do YouTube para áudio — a reprodução depende de ligação externa e da política de autoplay do browser.
