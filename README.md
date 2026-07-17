# Zenith Academia

Site institucional multipágina da Zenith Academia com aulas, horários, primeiro treino, contato, calculadora de IMC e acesso ao zntSystem externo.

## Estado do projeto

Aplicação web estática executada no navegador. O repositório não define etapa de instalação nem de compilação, salvo quando indicado abaixo.

## Funcionalidades

- Home comercial
- Aulas e horários
- Página primeiro treino
- Calculadora de IMC
- Contato
- 404, sitemap e robots
- Links para zntSystem

## Tecnologias

- HTML5
- CSS3
- JavaScript

## Estrutura principal

- `index.html — home`
- `sobre.html, aulas.html e horarios.html`
- `primeiro-treino.html`
- `contato.html e obrigado.html — formulário`
- `404.html`
- `assets/ — CSS, JS e imagens`
- `robots.txt e sitemap.xml`

## Executar localmente

Não há dependências de pacote nem comando de build registrado para este projeto. Abra `index.html` em um navegador moderno.

## Como usar

- Revise horários, contatos e links externos antes da publicação.
- Teste a calculadora de IMC.
- Envie o formulário de contato somente em ambiente que processe formulários Netlify.

## Integrações

- Formulário `contato` usa Netlify Forms e redireciona para `/obrigado.html`.
- Links de treino apontam para `academiazenith.com.br/zntSystem`.
- Compartilhamento de IMC abre WhatsApp.

## Testes

Não foi identificado script de teste automatizado. Valide manualmente os fluxos descritos em **Como usar**, em desktop e em viewport móvel.

## Publicação

O projeto não contém configuração de deploy. Sirva os arquivos estáticos preservando a estrutura de pastas e usando o arquivo de entrada indicado acima.

## Limitações e segurança

- Calculadora de IMC é informativa e não substitui avaliação profissional.
- O zntSystem é externo a este código.
- Não foi identificado `netlify.toml`; configure a hospedagem estática e o processamento do formulário no provedor.

## Repositório

[redobrai-del/thomas-projetos](https://github.com/redobrai-del/thomas-projetos)