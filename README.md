# Bella Moda — Boutique de Moda Feminina

Landing page para uma boutique de moda feminina, com visual editorial no estilo *quiet luxury*: paleta Nude Moderno (creme, grafite, areia e terracota), títulos na serifada Fraunces com texto em Inter, muito respiro e fotos em destaque. A página leva a cliente direto para o WhatsApp da loja, que é o principal canal de venda.

## Demonstração

Abra o arquivo [`index.html`](index.html) direto no navegador. O projeto não depende de build, servidor ou instalação de pacotes.

## Funcionalidades

- **Header transparente sobre o hero**, que fica sólido ao rolar, com o link da seção atual destacado.
- **Menu mobile** lateral com fundo escurecido. Enquanto ele está aberto, a página para de rolar e o resto do conteúdo fica inativo (`inert`).
- **Hero em tela cheia** com estatísticas animadas. No celular, a foto fica em cima e o texto embaixo.
- **Coleção em cards**: cada categoria abre o WhatsApp com uma mensagem pronta (ex.: "Gostaria de ver as peças de vestidos").
- **Galeria** em grid com fotos de tamanhos diferentes. A foto ampliada abre num `<dialog>` nativo.
- **FAQ** com `<details>` nativo, sem JavaScript.
- **Contato** com mapa do Google incorporado.
- **Botões flutuantes** de WhatsApp e "voltar ao topo".
- **Animações de entrada** ao rolar, com `IntersectionObserver`.

## Acessibilidade e performance

- Contraste de cores dentro do padrão WCAG AA, com os valores documentados no `:root` do `style.css`.
- Navegação completa por teclado, foco visível e link "Pular para o conteúdo".
- Respeita a preferência do sistema por menos animação (`prefers-reduced-motion`).
- Ícones em SVG embutidos na página, só os usados (cerca de 12 KB), em vez de uma biblioteca de ícones inteira.
- Imagens com `loading="lazy"`; a do hero tem `srcset` e prioridade alta.
- Fontes carregadas sem bloquear a exibição da página.

Resultado no Lighthouse (simulação de celular):

| Performance | Acessibilidade | Boas práticas | SEO |
|:-:|:-:|:-:|:-:|
| 98 | 100 | 100 | 100 |

## Tecnologias

- HTML5 semântico
- CSS3: variáveis, Grid, Flexbox e tamanhos fluidos com `clamp()`
- JavaScript puro (Vanilla JS), sem frameworks nem bibliotecas
- [Google Fonts](https://fonts.google.com/): Fraunces e Inter
- Ícones do [Font Awesome Free](https://fontawesome.com/) (licença CC BY 4.0), embutidos como SVG
- Fotos do [Unsplash](https://unsplash.com/)

## Estrutura do projeto

```
loja-roupa/
├── index.html   # Estrutura das seções e os ícones SVG
├── style.css    # Design system (cores, tipografia, espaçamentos) e estilos das seções
├── script.js    # Menu, header, link ativo, animações, galeria e contadores
└── README.md
```

## Seções da página

| Seção | Descrição |
|---|---|
| Início | Hero com chamada principal e estatísticas da loja |
| Coleção | Vestidos, blusas, calças, saias, acessórios e promoções |
| Sobre | História e diferenciais da boutique |
| Galeria | Fotos da loja e das coleções |
| Por que a Bella Moda | Diferenciais e benefícios (entrega, pagamento, fidelidade) |
| Depoimentos | Avaliações de clientes |
| FAQ | Perguntas frequentes sobre trocas, pagamento e entregas |
| Contato | WhatsApp, telefone, e-mail, endereço, horário e mapa |

## Personalizando

Telefone, WhatsApp, endereço e redes sociais são dados de exemplo. Para usar o site de verdade, troque:

- o número `5511987654321` nos links `wa.me` do `index.html`;
- o endereço no texto e no mapa (o `iframe` da seção de contato);
- os links do Instagram, Facebook, Pinterest e TikTok.

As cores e fontes ficam todas no `:root` do `style.css`.

## Como rodar localmente

```bash
git clone https://github.com/paulohashisaka/loja-roupa.git
cd loja-roupa
open index.html   # macOS
# ou dê dois cliques no arquivo index.html
```

## Autor

Desenvolvido por [Paulo Hashisaka](https://github.com/paulohashisaka) durante os estudos do [DevClub](https://devclub.com.br/).
