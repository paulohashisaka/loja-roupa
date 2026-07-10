# Bella Moda — Boutique de Moda Feminina

Landing page para uma boutique de moda feminina, com visual elegante inspirado em marcas de luxo: paleta bordô e dourado envelhecido, tipografia serifada (Playfair Display) combinada com uma sans moderna (Inter), animações suaves ao rolar a página e interações de UI cuidadosas.

## Demonstração

Abra o arquivo [`index.html`](index.html) diretamente no navegador — o projeto não depende de build, servidor ou instalação de pacotes.

## Funcionalidades

- **Header fixo com efeito glass** (blur) e destaque automático do link ativo conforme a rolagem.
- **Menu responsivo** para dispositivos móveis (abre/fecha em overlay lateral).
- **Hero** com estatísticas animadas (contadores) e efeito parallax no fundo.
- **Galeria de imagens** com modal (lightbox) ao clicar em cada foto.
- **Cartões de categorias** com efeito de tilt 3D ao passar o mouse.
- **Depoimentos** de clientes com destaque visual ao passar o mouse.
- **FAQ em acordeão** acessível (navegável por teclado, com `aria-expanded`).
- **Botão "voltar ao topo"** que aparece após rolagem.
- Animações de entrada (fade/zoom) via `IntersectionObserver`, sem dependências externas.

## Tecnologias

- HTML5 semântico
- CSS3 (variáveis customizadas, Grid e Flexbox, media queries para responsividade)
- JavaScript puro (Vanilla JS, sem frameworks)
- [Font Awesome](https://fontawesome.com/) para ícones
- [Google Fonts](https://fonts.google.com/) — Playfair Display e Inter

## Estrutura do projeto

```
loja-roupa/
├── index.html   # Estrutura das seções (header, hero, sobre, galeria, categorias, depoimentos, FAQ, contato, footer)
├── style.css    # Design system (cores, tipografia, componentes) e responsividade
├── script.js    # Interações: menu, FAQ, scroll, galeria, contadores, animações
└── README.md
```

## Seções da página

| Seção | Descrição |
|---|---|
| Início | Hero com chamada principal e estatísticas da loja |
| Sobre | História e diferenciais da boutique |
| Galeria | Fotos do espaço e das coleções |
| Categorias | Vestidos, blusas, calças, saias, acessórios e promoções |
| Diferenciais | Motivos para escolher a Bella Moda |
| Depoimentos | Avaliações de clientes |
| FAQ | Perguntas frequentes sobre trocas, pagamento e entregas |
| Contato | Telefone, WhatsApp, e-mail, endereço, horário e redes sociais |

## Como rodar localmente

```bash
git clone https://github.com/paulohashisaka/loja-roupa.git
cd loja-roupa
open index.html   # macOS
# ou apenas dê duplo clique no arquivo index.html
```

## Autor

Desenvolvido por [Paulo Hashisaka](https://github.com/paulohashisaka) durante os estudos do [DevClub](https://devclub.com.br/).
