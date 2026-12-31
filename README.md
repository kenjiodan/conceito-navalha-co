# Navalha & Co. — Barbearia

Conceito demonstrativo de site para barbearia premium: serviços com preços, escolha de barbeiro, data e horário, e confirmação de agendamento na tela.

> **Conceito demonstrativo** — negócio fictício criado para o portfólio de
> [Daniel Kenji](https://instagram.com/devkenji.sites/) (Sites & Tráfego Pago).
> Nenhum agendamento, pedido ou reserva é enviado de verdade.

## Funcionalidades

- Serviços com preços e pré-seleção no formulário
- Barbeiros selecionáveis
- Grade de horários com horários ocupados
- Validação completa e resumo ao vivo
- Confirmação com código de reserva
- FAQ em acordeão
- Layout mobile-first, responsivo e com animações suaves ao rolar
- Sem dependências de framework: HTML, CSS e JavaScript puros

## Estrutura do projeto

```
.
├── index.html            # página principal (alvo da hospedagem)
├── 404.html              # página de erro
├── robots.txt
├── assets/
│   ├── css/
│   │   └── style.css     # estilos
│   ├── js/
│   │   └── main.js       # interações
│   └── img/
│       └── favicon.svg
└── docs/
    └── deploy.md         # como publicar
```

## Como rodar localmente

Abra o `index.html` no navegador ou sirva a pasta:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Deploy

Publicado no **Cloudflare Pages** a partir deste repositório (`conceito-navalha-co`),
branch `main`, sem build command e output na raiz. Detalhes em
[`docs/deploy.md`](docs/deploy.md). Cada commit na `main` publica uma nova versão.
