===============================================================================
ZENITH ACADEMIA — DOCUMENTAÇÃO COMPLETA DO PROJETO
===============================================================================

Projeto: Site institucional Zenith Academia
Tipo: Landing page responsiva de página única
Idioma: Português do Brasil
Empresa: Zenith Academia LTDA
CNPJ: 54.330.309/0001-79
Localização: Venâncio Aires — Rio Grande do Sul
Última reformulação: Julho de 2026


===============================================================================
1. VISÃO GERAL
===============================================================================

O projeto é o site institucional e comercial da Zenith Academia.

A versão atual foi reconstruída como uma landing page de página única. As
informações principais são apresentadas em uma jornada contínua, com navegação
por âncoras e mudanças visuais conforme o visitante avança pelo site.

O objetivo do site é:

- Apresentar a academia de forma moderna e profissional;
- Fortalecer a identidade visual da Zenith;
- Mostrar a estrutura e os diferenciais da academia;
- Apresentar modalidades e horários;
- Explicar como funciona o primeiro treino;
- Facilitar o contato pelo WhatsApp;
- Direcionar alunos para o zntSystem;
- Informar endereço, localização e redes sociais;
- Converter visitantes em novos alunos.

O projeto não utiliza várias páginas institucionais independentes. A navegação
principal acontece dentro do arquivo index.html, por meio das seguintes âncoras:

- #inicio
- #meu-treino
- #experiencia
- #estrutura
- #modalidades
- #horarios
- #contato

As páginas antigas foram preservadas somente como redirecionamentos, evitando
que links já divulgados deixem de funcionar.


===============================================================================
2. TECNOLOGIAS E LINGUAGENS
===============================================================================

2.1. HTML5

O HTML é responsável pela estrutura e pelo conteúdo do site.

Foram utilizados:

- Elementos semânticos;
- Cabeçalho;
- Navegação;
- Conteúdo principal;
- Seções;
- Artigos;
- Listas;
- Botões;
- Rodapé;
- Imagens responsivas;
- Janela de diálogo para a galeria;
- Metadados para SEO;
- Dados estruturados em JSON-LD.

Arquivo principal:

- index.html


2.2. CSS3

O CSS é responsável pelo sistema visual, layout, responsividade, estados,
animações e adaptação para diferentes dispositivos.

Recursos utilizados:

- Variáveis CSS;
- CSS Grid;
- Flexbox;
- Media queries;
- Tipografia responsiva com clamp();
- Animações com @keyframes;
- Transições;
- Elementos fixos;
- Cabeçalho com backdrop-filter;
- Gradientes;
- Máscaras visuais;
- Controle de preferência de movimento;
- Estados de foco;
- Estilos específicos para desktop, tablet e celular.

Arquivo:

- assets/css/style.css


2.3. JavaScript

O JavaScript controla as interações e os comportamentos dinâmicos da página.

O projeto utiliza JavaScript puro, também chamado de Vanilla JavaScript.
Não são usados frameworks ou bibliotecas externas.

Funcionalidades controladas pelo JavaScript:

- Barra de progresso do scroll;
- Mudança visual do cabeçalho;
- Menu mobile;
- Bloqueio do scroll quando o menu está aberto;
- Animações de entrada;
- Identificação da seção visível;
- Destaque automático do item ativo no menu;
- Troca de conteúdo das modalidades;
- Filtro de horários por dia;
- Galeria com ampliação;
- Fechamento da galeria;
- Exibição do botão flutuante de WhatsApp;
- Atualização automática do ano no rodapé;
- Movimento sutil da imagem principal.

Arquivo:

- assets/js/app.js


2.4. JSON-LD

O arquivo index.html contém dados estruturados no formato JSON-LD.

Esses dados ajudam mecanismos de busca a entender que a Zenith é uma academia
e incluem:

- Nome da empresa;
- Tipo de estabelecimento;
- Telefone;
- Endereço;
- Imagem;
- Site;
- Instagram.


2.5. XML

O arquivo sitemap.xml informa aos mecanismos de busca qual é o endereço
principal que deve ser indexado.

Arquivo:

- sitemap.xml


2.6. TXT

O arquivo robots.txt informa aos mecanismos de busca que o site pode ser
rastreado e aponta para o sitemap.

Arquivo:

- robots.txt


===============================================================================
3. ARQUITETURA DO PROJETO
===============================================================================

Estrutura geral:

Zenith_Site/
|
|-- index.html
|-- 404.html
|-- obrigado.html
|-- sobre.html
|-- aulas.html
|-- horarios.html
|-- primeiro-treino.html
|-- contato.html
|-- sitemap.xml
|-- robots.txt
|-- README.md
|-- readme.txt
|
`-- assets/
    |
    |-- css/
    |   `-- style.css
    |
    |-- js/
    |   |-- app.js
    |   `-- zenith-imc.js
    |
    `-- img/
        |-- logo.png
        |-- galeria1.jpg
        |-- galeria2.jpg
        |-- galeria3.jpg
        |-- galeria4.jpg
        |-- favicon.png
        |-- favicon-32.png
        |-- favicon-192.png
        |-- apple-touch-icon.png
        |-- modalidade-musculacao.jpg
        |-- modalidade-bodycombat.jpg
        |-- modalidade-bodypump.jpg
        |-- modalidade-bodybalance.jpg
        |-- modalidade-powerjump.jpg
        |-- modalidade-funcional-dance.jpg
        |-- texture1.png
        |-- texture2.png
        |-- texture3.png
        |-- texture4.png
        |-- texture5.png
        `-- texture6.png


3.1. Arquivos ativos

index.html

- Página principal;
- Contém todas as seções institucionais;
- Concentra SEO, navegação e integrações.

assets/css/style.css

- Sistema visual completo;
- Layout desktop;
- Layout para tablet;
- Layout mobile;
- Animações;
- Componentes;
- Estados interativos.

assets/js/app.js

- Todas as interações da landing page;
- Não possui dependências externas.

assets/img/logo.png

- Logo oficial da Zenith;
- Utilizado no cabeçalho, rodapé e interface do zntSystem.

assets/img/favicon.png, favicon-32.png, favicon-192.png e apple-touch-icon.png

- Utilizam somente o símbolo quadrado da Zenith;
- Evitam a distorção do logo horizontal nas abas do navegador;
- Possuem versões específicas para Chrome, outros navegadores e atalhos móveis.

assets/img/galeria1.jpg até galeria4.jpg

- Fotografias reais da academia;
- Utilizadas no hero, experiência e galeria.

assets/img/modalidade-*.jpg

- Seis imagens ilustrativas geradas especificamente para as modalidades;
- Possuem uma direção fotográfica consistente com preto, grafite e verde;
- Representam Musculação, BODYCOMBAT, BODYPUMP, BODYBALANCE, POWERJUMP e
  Funcional & Dance;
- Foram otimizadas em JPEG para utilização na web.

404.html

- Página exibida quando um endereço não existe;
- Não deve ser indexada.

obrigado.html

- Página auxiliar de confirmação de contato;
- Não deve ser indexada.

sitemap.xml

- Mapa de indexação;
- Aponta para a landing page principal.

robots.txt

- Configuração de rastreamento.


3.2. Arquivos de compatibilidade

Os arquivos abaixo representam páginas da versão antiga:

- sobre.html
- aulas.html
- horarios.html
- primeiro-treino.html
- contato.html

Eles não possuem mais conteúdo institucional completo. Cada um redireciona para
a seção correspondente da landing page.

Mapeamento:

- sobre.html -> /#experiencia
- aulas.html -> /#modalidades
- horarios.html -> /#horarios
- primeiro-treino.html -> /#experiencia
- contato.html -> /#contato


3.3. Arquivos legados não carregados

Os seguintes arquivos continuam armazenados no projeto, mas não são carregados
pela nova landing page:

- assets/js/zenith-imc.js
- assets/img/texture1.png
- assets/img/texture2.png
- assets/img/texture3.png
- assets/img/texture4.png
- assets/img/texture5.png
- assets/img/texture6.png

O arquivo zenith-imc.js pertence à antiga calculadora de IMC.

As texturas pertencem ao antigo sistema visual multipágina.

Eles podem ser removidos futuramente caso não seja necessário manter um
histórico local desses recursos.


===============================================================================
4. IDENTIDADE VISUAL
===============================================================================

4.1. Conceito

A direção visual combina:

- Performance;
- Força;
- Tecnologia;
- Movimento;
- Organização;
- Proximidade;
- Posicionamento corporativo.

O site evita excesso de cartões, blocos repetidos, fundos pesados e chamadas
concorrentes.

A composição utiliza grandes títulos, áreas amplas, fotografias reais e
contraste elevado.


4.2. Marca

O logo original da Zenith foi preservado.

O posicionamento “Reach Your Best” também foi mantido e incorporado ao conceito
da página.


4.3. Paleta de cores

Cores principais:

- Preto principal: #080A08
- Preto secundário: #101310
- Grafite: #181C18
- Verde Zenith: #C9FF00
- Verde claro: #DDFF64
- Fundo claro: #F2F3ED
- Branco: #FFFFFF
- Cinza de apoio: #A4AAA2

Uso das cores:

- Preto e grafite sustentam o visual premium;
- Verde é usado em ações, indicadores e destaques;
- Branco é usado nos títulos e textos principais;
- Fundo claro cria contraste entre blocos institucionais;
- Cinzas são utilizados em textos secundários.


4.4. Tipografia

Fontes utilizadas:

- Manrope;
- DM Sans.

Manrope:

- Títulos;
- Números;
- Destaques;
- Botões;
- Elementos de impacto.

DM Sans:

- Parágrafos;
- Textos auxiliares;
- Navegação;
- Informações;
- Legendas.

As fontes são carregadas pelo Google Fonts.

Também existem fontes de sistema como alternativa caso o serviço externo não
esteja disponível.


4.5. Fotografia

As fotografias reais da academia são utilizadas como elemento central.

Tratamentos aplicados:

- Recorte responsivo;
- Controle de posição;
- Escurecimento;
- Contraste;
- Sobreposição de gradientes;
- Ampliação suave;
- Mudança de escala;
- Galeria em composição editorial.


===============================================================================
5. ESTRUTURA VISUAL DA LANDING PAGE
===============================================================================

5.1. Barra de progresso

Uma linha verde fixa no topo acompanha o progresso do visitante.

Ela:

- Começa vazia;
- Cresce conforme o scroll;
- Utiliza a cor verde da Zenith;
- Possui brilho discreto;
- Não interfere na navegação.


5.2. Cabeçalho

O cabeçalho fica fixo.

No início:

- Possui fundo transparente;
- Mantém o hero visualmente aberto.

Depois do scroll:

- Recebe fundo preto translúcido;
- Utiliza desfoque;
- Adiciona uma borda inferior;
- Melhora a leitura da navegação.

Itens:

- Logo;
- Experiência;
- Estrutura;
- Modalidades;
- Horários;
- Contato;
- Meu treino;
- Começar agora.


5.3. Menu mobile

Em telas menores:

- O menu horizontal é substituído por um botão;
- A navegação abre em tela cheia;
- Os links ficam maiores;
- O scroll da página é bloqueado;
- O menu fecha ao selecionar uma seção;
- O menu fecha com a tecla Escape;
- O ícone se transforma em um “X”.


5.4. Hero

É a primeira seção da página.

Contém:

- Fotografia real da academia;
- Identificação da cidade;
- Título “Alcance o seu melhor”;
- Texto institucional;
- Botão para agendar o primeiro treino;
- Link para conhecer a academia;
- Horário de funcionamento;
- Localização;
- Referência ao zntSystem;
- Indicador de scroll.

O hero possui:

- Gradientes;
- Grade visual;
- Movimento sutil da fotografia;
- Animações de entrada;
- Adaptação completa para celular.


5.5. zntSystem

Esta seção aparece logo depois das modalidades e continua entre os primeiros
conteúdos da página para que alunos encontrem rapidamente o acesso ao
aplicativo de treino.

Contém:

- Explicação curta;
- Botão de acesso externo;
- Representação visual de um aplicativo;
- Lista ilustrativa de exercícios;
- Identidade Zenith.

O zntSystem não faz parte deste código. O acesso é externo.


5.6. Faixa de diferenciais

Faixa verde horizontal com movimento contínuo.

Conteúdos:

- Musculação;
- Aulas coletivas;
- Acompanhamento;
- Treino digital.


5.7. Experiência Zenith

Apresenta a proposta da academia.

Contém:

- Texto institucional resumido;
- Fotografia da marca;
- Orientação que acompanha;
- Estrutura para evoluir;
- Energia que conecta.


5.8. Primeiro treino

Apresenta o processo inicial em três etapas:

1. Conversa inicial;
2. Treino orientado;
3. Evolução contínua.

A seção foi incorporada à experiência, evitando a necessidade de uma página
separada.


5.9. Estrutura

Apresenta a academia por meio de uma galeria editorial.

Funcionalidades:

- Imagens em diferentes dimensões;
- Efeito de aproximação;
- Legendas;
- Botões acessíveis;
- Ampliação em janela modal;
- Fechamento por botão;
- Fechamento ao selecionar o fundo;
- Fechamento com a tecla Escape, por comportamento nativo do dialog.


5.10. Modalidades

Modalidades apresentadas:

- Musculação;
- BODYCOMBAT;
- BODYPUMP;
- BODYBALANCE;
- POWERJUMP;
- Funcional e Dance.

A seção utiliza uma interface interativa.

As modalidades são apresentadas imediatamente depois do hero, tornando a parte
mais visual e interativa uma das primeiras experiências do visitante.

Ao selecionar uma modalidade:

- O botão ativo é atualizado;
- A imagem é alterada;
- O título é alterado;
- As características são alteradas;
- A descrição é alterada;
- O estado acessível aria-selected é atualizado;
- O card sempre retorna para a imagem frontal.
- No celular, a página conduz suavemente o visitante até o card selecionado.

Ao tocar ou clicar no card:

- A imagem gira em três dimensões;
- A explicação aparece no verso, sem ficar abaixo da área visível;
- O visitante pode tocar novamente para retornar à fotografia;
- O controle funciona com mouse, toque e teclado;
- O link para experimentar a modalidade só entra na ordem de foco quando o
  verso está visível.

Em computadores com mouse:

- O card gira automaticamente quando o ponteiro entra na imagem;
- A fotografia retorna quando o ponteiro deixa o card;
- Não é necessário clicar;
- O conteúdo continua acessível pelo teclado.

Os espaçamentos e a altura do card também respondem à altura disponível na
tela. Em notebooks com menos altura, títulos, margens e o card são reduzidos
para manter a área interativa visível ao acessar a âncora.


5.11. Horários

Funcionamento:

- Segunda a sexta: 05:00 até 22:00;
- Sábado: 08:00 até 11:00 e 14:00 até 17:00;
- Feriados: 14:00 até 17:00;
- Domingo: fechado.

Aulas coletivas:

- Organizadas de segunda a sexta;
- Exibidas por abas;
- Atualizadas sem recarregar a página;
- Apresentam hora, modalidade e duração quando disponível.

Grade atual:

- Segunda: 19:00 BODYCOMBAT e 20:00 POWERJUMP;
- Terça: 18:15 BODYPUMP e 19:00 BODYPUMP;
- Quarta: 18:15 Funcional e 19:00 POWERJUMP;
- Quinta: 12:00 BODYPUMP e 19:00 BODYBALANCE;
- Sexta: 19:00 BODYPUMP HEAVY.


5.12. Contato

Contém:

- Chamada para primeiro treino;
- WhatsApp;
- Endereço;
- Rota no Google Maps;
- Instagram;
- Mapa incorporado;
- Informações de localização.

Endereço:

Rua Conde D'Eu, 1182
Centro
Venâncio Aires — RS
CEP 95800-000

WhatsApp:

(51) 99016-4661

Instagram:

@zenith.academia


5.13. Rodapé

Contém:

- Logo;
- Posicionamento da marca;
- Links principais;
- Acesso ao zntSystem;
- Razão social;
- CNPJ;
- Ano atualizado automaticamente;
- Link para voltar ao topo.


5.14. Botão flutuante

Depois que o visitante avança pela página, um botão de WhatsApp aparece no
canto inferior.

No desktop:

- Exibe ícone e texto.

No celular:

- Exibe somente o ícone;
- Utiliza formato circular;
- Ocupa menos espaço.


===============================================================================
6. FUNCIONALIDADES JAVASCRIPT
===============================================================================

6.1. Progresso da página

O JavaScript calcula:

- Altura total do documento;
- Altura da janela;
- Posição atual do scroll;
- Percentual percorrido.

O valor é aplicado na escala horizontal da barra superior.


6.2. Estado do cabeçalho

Ao ultrapassar 20 pixels de scroll:

- A classe “scrolled” é adicionada;
- O fundo e a borda do cabeçalho são ativados.


6.3. Movimento do hero

Quando permitido pelo dispositivo:

- A fotografia principal se desloca suavemente;
- O deslocamento possui limite;
- A atualização utiliza requestAnimationFrame.


6.4. Scroll reveal

Os elementos com a classe “reveal” são observados pelo IntersectionObserver.

Quando entram na área visível:

- Recebem a classe “in-view”;
- Tornam-se visíveis;
- Sobem suavemente;
- Deixam de ser observados.


6.5. Scroll spy

O IntersectionObserver também identifica a seção atual.

O menu:

- Destaca o link correspondente;
- Adiciona aria-current;
- Remove o estado dos demais links.


6.6. Menu responsivo

O JavaScript:

- Abre e fecha o menu;
- Atualiza aria-expanded;
- Controla a classe “open”;
- Controla a classe “menu-open” no body;
- Fecha ao clicar em um link;
- Fecha com Escape.


6.7. Modalidades

As informações das modalidades ficam armazenadas em um objeto JavaScript.

Cada modalidade possui:

- Título;
- Características;
- Descrição;
- Imagem;
- Texto alternativo.


6.8. Horários

Os horários ficam armazenados em um objeto JavaScript organizado por dia.

Ao selecionar uma aba:

- A lista é reconstruída;
- O dia ativo é atualizado;
- Uma animação curta é aplicada às linhas.


6.9. Galeria

A galeria utiliza o elemento HTML dialog.

O JavaScript:

- Lê o caminho da imagem;
- Atualiza a imagem ampliada;
- Atualiza o texto alternativo;
- Abre o dialog;
- Fecha pelo botão;
- Fecha ao clicar no fundo.


6.10. Ano automático

O ano do rodapé é preenchido por:

new Date().getFullYear()

Não é necessário atualizar o ano manualmente.


===============================================================================
7. RESPONSIVIDADE
===============================================================================

O site foi desenvolvido para:

- Monitores grandes;
- Notebooks;
- Tablets;
- Celulares;
- Dispositivos com orientação vertical ou horizontal.


7.1. Desktop

Características:

- Menu horizontal;
- Botão “Começar agora” no cabeçalho;
- Grandes títulos;
- Seções em duas colunas;
- Galeria assimétrica;
- Conteúdo amplo;
- Informações distribuídas horizontalmente.


7.2. Tablet

Características:

- Menu mobile;
- Redução de títulos;
- Reorganização de grades;
- Horários em blocos;
- Ajustes na seção zntSystem;
- Redução de espaçamentos.


7.3. Celular

Características:

- Menu em tela cheia;
- Hero vertical;
- Botão principal com largura completa;
- Informações secundárias reduzidas;
- Seções em uma coluna;
- Galeria reorganizada;
- Modalidades empilhadas;
- Horários simplificados;
- zntSystem reposicionado;
- Contato e mapa em uma coluna;
- Rodapé vertical;
- WhatsApp circular.


7.4. Pontos de adaptação

Media queries principais:

- Até 1060 pixels;
- Até 760 pixels.


===============================================================================
8. ACESSIBILIDADE
===============================================================================

Recursos implementados:

- Idioma pt-BR;
- Hierarquia de títulos;
- Navegação semântica;
- Link para pular ao conteúdo;
- Textos alternativos em todas as imagens;
- Rótulos para botões;
- aria-expanded no menu;
- aria-controls;
- aria-current;
- aria-selected;
- aria-live para atualizações;
- Foco visível;
- Contraste elevado;
- Tecla Escape no menu;
- Elemento dialog para a galeria;
- Links externos identificados;
- Compatibilidade com teclado.


8.1. Movimento reduzido

Quando o sistema do visitante informa prefers-reduced-motion:

- O scroll suave é desativado;
- Animações são praticamente removidas;
- Transições são reduzidas;
- Conteúdos permanecem visíveis;
- O movimento do hero é desativado.


===============================================================================
9. SEO E COMPARTILHAMENTO
===============================================================================

O index.html contém:

- Title;
- Meta description;
- Canonical;
- Theme color;
- Open Graph title;
- Open Graph description;
- Open Graph image;
- Open Graph URL;
- Open Graph locale;
- Dados estruturados;
- HTML em português;
- Conteúdo semântico.


9.1. Canonical

Endereço principal configurado:

https://zenithacademia.netlify.app/


9.2. Open Graph

O Open Graph controla como o site pode aparecer em:

- WhatsApp;
- Facebook;
- LinkedIn;
- Aplicativos que geram prévia de links.


9.3. Páginas não indexáveis

As páginas abaixo possuem noindex:

- 404.html;
- obrigado.html.


9.4. Sitemap

O sitemap possui somente a landing page principal, evitando a indexação das
páginas antigas de redirecionamento.


===============================================================================
10. INTEGRAÇÕES EXTERNAS
===============================================================================

10.1. WhatsApp

Número:

5551990164661

Formato utilizado:

https://wa.me/5551990164661

Alguns links possuem mensagens pré-preenchidas.


10.2. Instagram

https://www.instagram.com/zenith.academia/


10.3. zntSystem

https://academiazenith.com.br/zntSystem/index.php?class=LoginForm

O sistema é externo e não é controlado pelo código da landing page.


10.4. Google Maps

O site utiliza:

- Mapa incorporado;
- Link externo para traçar rota.


10.5. Google Fonts

Fontes carregadas:

- DM Sans;
- Manrope.


===============================================================================
11. SEGURANÇA
===============================================================================

Links que abrem uma nova aba utilizam:

- target="_blank";
- rel="noopener".

O atributo noopener impede que a página externa controle a aba original.

O site:

- Não possui login próprio;
- Não armazena senhas;
- Não possui banco de dados;
- Não utiliza cookies personalizados;
- Não coleta dados diretamente na landing page atual;
- Não executa código de terceiros além de fontes e mapa;
- Não contém chaves ou credenciais.


===============================================================================
12. DESEMPENHO
===============================================================================

Medidas implementadas:

- Projeto sem framework;
- Projeto sem dependências de pacote;
- JavaScript único e leve;
- CSS único;
- Imagens abaixo da primeira dobra com loading="lazy";
- Imagem principal com prioridade alta;
- Uso de requestAnimationFrame no scroll;
- IntersectionObserver;
- Fontes com preconnect;
- Texturas antigas não carregadas;
- Calculadora de IMC não carregada;
- Animações feitas principalmente com transform e opacity.


12.1. Melhorias futuras possíveis

- Converter fotografias JPG para WebP ou AVIF;
- Criar versões diferentes para desktop e mobile;
- Criar srcset para imagens responsivas;
- Hospedar fontes localmente;
- Remover definitivamente arquivos legados;
- Utilizar CDN;
- Adicionar cache configurado pelo provedor;
- Criar uma imagem Open Graph específica no formato 1200 x 630.


===============================================================================
13. EXECUÇÃO LOCAL
===============================================================================

O projeto não possui instalação ou compilação.

Opção simples:

1. Abrir a pasta do projeto;
2. Abrir index.html em um navegador moderno.

Também é possível servir a pasta com qualquer servidor HTTP estático.

Não existem:

- package.json;
- node_modules;
- processo de build;
- framework;
- dependências obrigatórias.


===============================================================================
14. PUBLICAÇÃO
===============================================================================

O projeto pode ser publicado diretamente em:

- Netlify;
- Vercel;
- GitHub Pages;
- Cloudflare Pages;
- Servidor Apache;
- Servidor Nginx;
- Qualquer hospedagem de arquivos estáticos.

Arquivo de entrada:

- index.html

Diretório de publicação:

- Raiz do projeto.

Não existe uma etapa de build.


14.1. Antes de publicar

Confirmar:

- Telefone;
- Endereço;
- Horários;
- Grade de aulas;
- Modalidades disponíveis;
- Instagram;
- Link do zntSystem;
- Domínio oficial;
- Imagem de compartilhamento;
- CNPJ.


14.2. Domínio

Os metadados atuais utilizam:

https://zenithacademia.netlify.app/

Se o domínio for alterado, atualizar:

- Canonical no index.html;
- Open Graph URL;
- Open Graph image;
- JSON-LD;
- sitemap.xml;
- robots.txt.


===============================================================================
15. MANUTENÇÃO DE CONTEÚDO
===============================================================================

15.1. Alterar telefone

Pesquisar no projeto por:

5551990164661

Também atualizar o telefone visível:

(51) 99016-4661


15.2. Alterar endereço

Atualizar:

- Texto da seção de contato;
- Link para rota;
- URL do mapa;
- Dados estruturados JSON-LD.


15.3. Alterar horários da academia

Editar o bloco “opening-hours” no index.html.


15.4. Alterar horários das aulas

Editar o objeto “schedules” no arquivo:

assets/js/app.js

Estrutura:

dia: [
  ["horário", "modalidade", "duração"]
]


15.5. Alterar modalidades

É necessário atualizar:

- Botões em index.html;
- Objeto modalityData em assets/js/app.js.

Cada modalidade possui:

- title;
- tag;
- description;
- image;
- alt.


15.6. Alterar imagens

As imagens ficam em:

assets/img/

Ao substituir uma imagem:

- Manter um nome de arquivo consistente;
- Atualizar width e height no HTML;
- Atualizar o texto alternativo;
- Otimizar o peso;
- Testar recorte no desktop e no celular.


15.7. Alterar cores

As cores principais são variáveis no início de:

assets/css/style.css

Variáveis:

- --ink;
- --ink-2;
- --ink-3;
- --lime;
- --lime-soft;
- --paper;
- --white;
- --muted;
- --line;
- --dark-line.


===============================================================================
16. VALIDAÇÕES REALIZADAS
===============================================================================

Na conclusão da reformulação foram verificados:

- Sintaxe do JavaScript;
- Quantidade e unicidade dos IDs;
- Existência de todas as âncoras;
- Integridade das chaves do CSS;
- Referências locais;
- Textos alternativos;
- Links externos;
- Compatibilidade dos redirecionamentos;
- Composição visual em desktop;
- Composição visual em tela móvel;
- Proporção do logo;
- Estado do repositório.

Resultados:

- Nenhum erro de sintaxe JavaScript;
- Nenhum ID duplicado;
- Nenhuma âncora ausente;
- Nenhuma referência local quebrada;
- Todas as imagens possuem atributo alt;
- CSS estruturalmente íntegro.


===============================================================================
17. LIMITAÇÕES ATUAIS
===============================================================================

- O site não possui painel administrativo;
- O conteúdo deve ser alterado diretamente nos arquivos;
- O mapa depende do Google Maps;
- As fontes dependem do Google Fonts;
- O zntSystem é externo;
- A grade de horários não é sincronizada com um banco de dados;
- O WhatsApp depende do número e do serviço externo;
- Não existe integração automática com avaliações;
- Não existe sistema de planos ou pagamentos;
- Não existe formulário ativo na landing page;
- As fotografias disponíveis são predominantemente verticais.


===============================================================================
18. POSSÍVEIS EVOLUÇÕES
===============================================================================

- Adicionar planos e valores;
- Adicionar depoimentos reais;
- Integrar avaliações verificadas;
- Criar painel para horários;
- Adicionar formulário com consentimento;
- Integrar CRM;
- Adicionar rastreamento de conversão;
- Adicionar Google Analytics;
- Adicionar Meta Pixel;
- Criar política de privacidade;
- Criar imagens profissionais horizontais;
- Integrar agenda de aula experimental;
- Criar área de notícias;
- Usar domínio próprio;
- Adicionar monitoramento de disponibilidade;
- Automatizar testes de acessibilidade;
- Automatizar auditorias de desempenho.


===============================================================================
19. RESUMO TÉCNICO
===============================================================================

Tipo:

- Site institucional estático;
- Landing page;
- Página única;
- Responsivo.

Linguagens:

- HTML5;
- CSS3;
- JavaScript;
- JSON-LD;
- XML.

Bibliotecas:

- Nenhuma.

Frameworks:

- Nenhum.

Build:

- Não existe.

Banco de dados:

- Não existe.

Backend:

- Não existe.

Hospedagem:

- Compatível com qualquer hospedagem estática.

Integrações:

- WhatsApp;
- Instagram;
- Google Maps;
- Google Fonts;
- zntSystem.

Objetivo principal:

- Apresentação institucional e conversão de novos alunos.


===============================================================================
20. CONCLUSÃO
===============================================================================

O site da Zenith Academia foi reformulado para oferecer uma experiência mais
limpa, moderna, corporativa e dinâmica.

A nova estrutura concentra toda a comunicação institucional em uma única
página, melhora a navegação, reduz repetições e prioriza as ações mais
importantes:

- Conhecer a academia;
- Entender os diferenciais;
- Consultar modalidades;
- Ver horários;
- Acessar o treino;
- Entrar em contato;
- Agendar o primeiro treino.

O projeto está organizado, documentado e pronto para publicação em uma
hospedagem estática.

===============================================================================
FIM DA DOCUMENTAÇÃO
===============================================================================
