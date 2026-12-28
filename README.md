# Portal da Paróquia Nossa Senhora Aparecida

Site institucional da Paróquia Nossa Senhora Aparecida, com informações gerais, liturgia diária, horários de missas, notícias, acervo de fotos históricas, links de contato e conteúdo do Jubileu de Prata.

## Apresentação do projeto

Este projeto é um portal web responsivo para centralizar informações e serviços da Paróquia Nossa Senhora Aparecida, em Maringá — PR. O público pode consultar horários, acompanhar notícias e conteúdos religiosos, conhecer as comunidades e entrar em contato com a secretaria por canais digitais.

## Funcionalidades do site

### Páginas e serviços

| Rota | Funcionalidades |
| --- | --- |
| `/` | Página inicial com apresentação da paróquia, atalhos para serviços, previsão do tempo de Maringá, liturgia do dia, santo do dia, notícias recentes e links para agenda, Jubileu e eventos. Exibe também a contagem regressiva do Jubileu. |
| `/a-paroquia` | Apresenta a missão, a visão, os valores, a padroeira, o pároco, os diáconos e as comunidades eclesiais de base (CEBs). Inclui mapa interativo com áreas e marcadores importados de arquivo KML. |
| `/capela-nossa-senhora-de-fatima` | Apresenta a comunidade da Capela Nossa Senhora de Fátima, seus horários de celebração, um carrossel de fotos da capela, uma galeria de casamentos e acesso ao WhatsApp da secretaria. |
| `/centro-catequetico` | Apresenta os caminhos de formação cristã, vídeo institucional, conteúdos de catequese expansíveis, leituras gratuitas e links para fontes oficiais da Igreja. Direciona dúvidas e inscrições para a secretaria. |
| `/historia` | Exibe marcos da história paroquial em uma linha do tempo e um acervo de fotografias históricas. |
| `/noticias` | Lista notícias, permite filtrar por categoria e apresenta título, resumo, autoria, data e imagem. |
| `/noticias/:slug` | Exibe uma notícia completa, permite compartilhá-la pelo recurso nativo do dispositivo ou copiar seu link e apresenta até três notícias relacionadas. |
| `/agenda` | Direciona ao calendário completo mantido pela Arquidiocese de Maringá. |
| `/horarios` | Apresenta horários de missas, confissões, adoração, secretaria e outros atendimentos, além de atalhos para localização e contato. |
| `/ave12` | Reúne informações, objetivos, programação, oração em texto e áudio e conteúdo multimídia do Jubileu de Prata. A programação pode ser atualizada pelo banco de dados. |
| `/show-de-premios` | Apresenta informações do evento, premiações, perguntas frequentes e links para compra de cartelas, secretaria e regulamento. |
| `/regulamento` | Exibe as regras do Show de Prêmios e permite imprimir ou salvar o documento como PDF pelo navegador. |
| `/camisetas` | Apresenta a camiseta do Jubileu, tamanhos e valor; o pedido é encaminhado pelo WhatsApp oficial. |
| `/contato` | Reúne telefone, WhatsApp, e-mail, endereço, redes sociais, canal de avisos e mapa incorporado. |
| `/faq` | Apresenta perguntas e respostas em formato expansível sobre serviços e atividades da paróquia. |
| `/link-bio` | Página compacta para acesso rápido pelo celular: horários da matriz e da capela, devoções, confissões, grupos de oração, contatos, localização e acesso ao Show de Prêmios. Permite copiar a chave Pix para dízimos e ofertas; não processa pagamentos. |
| `/galeria` | Rota antiga que redireciona para a página inicial; o acervo de fotos históricas está em `/historia`. |
| `/sitemap.xml` | Disponibiliza o mapa de páginas do site para mecanismos de busca. |

### Recursos compartilhados

- **Navegação responsiva:** menu principal em telas grandes e menu compacto em dispositivos móveis; cabeçalho e rodapé com links internos e canais oficiais.
- **Ajuda rápida:** botão flutuante com perguntas frequentes, resposta selecionada, acesso ao FAQ completo e link para o WhatsApp. O widget não usa inteligência artificial: as respostas vêm do FAQ cadastrado.
- **Contagem do Jubileu:** contador de dias, horas, minutos e segundos até o próximo 26 de janeiro, às 20h no fuso de São Paulo. Também aparece em um pop-up com efeito de vidro (glassmorphism) somente em telas desktop (largura mínima de 1024 px), que pode ser fechado.
- **Liturgia:** nos demais dias, a página inicial consulta a liturgia diária. Aos sábados, mostra a celebração e as leituras do domingo seguinte, correspondentes à missa da vigília; essa exceção não se aplica aos outros dias.
- **Mapa das CEBs:** apresenta polígonos e pontos do KML sobre o mapa OpenStreetMap, com marcadores selecionáveis. Em celulares, o arraste com um dedo fica desativado para permitir a rolagem da página; o zoom do mapa continua disponível.
- **Dados atualizados:** notícias, horários, perguntas frequentes, linha do tempo, programação do Jubileu e prêmios podem ser carregados do Neon. Se a consulta ao banco falhar ou a variável do banco não estiver configurada, esses conteúdos usam os dados locais de demonstração.
- **Conteúdo externo:** previsão do tempo via Open-Meteo, santo do dia via A12, liturgia diária via serviço externo e calendário completo via Arquidiocese de Maringá.
- **Compartilhamento e contato:** links de telefone, e-mail, WhatsApp, redes sociais, localização, calendário, ingressos e compra de camiseta encaminham o usuário aos respectivos serviços.
- **Metadados e indexação:** páginas com títulos e descrições próprios; FAQ e notícias incluem dados estruturados, e o site publica um sitemap.

### Endpoints da aplicação

| Endpoint | Função |
| --- | --- |
| `GET /api/countdown` | Retorna a data-alvo e o tempo restante para o próximo 26 de janeiro às 20h em São Paulo. |
| `GET /api/sunday-liturgy?date=AAAA-MM-DD` | Retorna em JSON a data e o HTML da página arquivada de um domingo válido. A página inicial usa esse endpoint aos sábados para exibir a liturgia da missa dominical. |
| `GET /api/catequese` | Retorna em JSON os conteúdos, livros e fontes da biblioteca catequética. |

## Tecnologias

- React 19
- TypeScript
- Vite e Nitro
- TanStack Start / TanStack Router
- Tailwind CSS e componentes Radix UI
- Neon PostgreSQL para dados de conteúdo
- Leaflet e OpenStreetMap para o mapa das CEBs

## Requisitos

- Node.js 20+
- npm

## Instalação

```bash
npm install
```

## Executando localmente

```bash
npm run dev
```

O projeto ficará disponível em http://localhost:3000 (ou na porta informada pelo Vite).

O widget de clima usa a API gratuita do [Open-Meteo](https://open-meteo.com/) para Maringá, sem exigir chave de API.

## Scripts disponíveis

```bash
npm run dev       # inicia o ambiente de desenvolvimento
npm run build     # gera a build de produção
npm run preview   # visualiza a build após executar o build
npm run lint      # executa a análise estática
npm run format    # formata o código com Prettier
npm run db:seed   # recria os dados de exemplo no banco; use somente em ambiente de teste
```

## Estrutura principal

- src/routes: páginas do site
- src/components: componentes reutilizáveis
- src/data/site.ts: conteúdo centralizado da paróquia
- src/lib: serviços e integrações
- src/assets: imagens e mídias
- public: arquivos estáticos

## Observações

- O conteúdo principal do site, como endereço, telefone, horários e textos institucionais, está centralizado em src/data/site.ts.
- Para alterações visuais gerais, confira os componentes em src/components e os estilos em src/styles.css.

## Notícias no Neon

As notícias são lidas da tabela `news`. Para cada notícia, `category` define o tema, `body` contém os parágrafos em formato JSON e `cover_url` guarda a URL direta e pública da imagem. As imagens devem estar hospedadas em um serviço acessível publicamente; o Neon armazena a URL, não o arquivo da imagem. Sem `cover_url`, o site usa uma das imagens padrão definidas em `cover` (`igreja`, `interior` ou `comunidade`). Se a URL do banco não carregar, a página informa o problema em vez de trocar silenciosamente pela capa padrão. Não execute `npm run db:seed` para atualizar notícias em um banco com conteúdo próprio: o script recria os dados de exemplo.

Antes de usar `cover_url` em um banco existente, execute uma vez o SQL em `database/migrations/001-news-cover-url.sql` no Neon SQL Editor. Para adicionar uma notícia, use o Neon SQL Editor:

Para atualizar os horários de batizados em um banco existente, execute `database/migrations/002-baptism-schedule.sql` no Neon SQL Editor.

```sql
INSERT INTO news (slug, title, excerpt, body, category, author, date, cover, cover_url)
VALUES (
  'encontro-da-juventude',
  'Jovens se preparam para encontro diocesano',
  'A comunidade se prepara para participar do encontro da Arquidiocese.',
  '["Os jovens da paróquia estão organizando a participação no encontro diocesano.", "As inscrições podem ser feitas na secretaria paroquial."]'::jsonb,
  'Juventude',
  'PASCOM Aparecida',
  CURRENT_DATE,
  'comunidade',
  'https://seu-dominio.com/imagens/encontro-da-juventude.jpg'
);
```

Use um `slug` único para cada notícia. A categoria define os filtros e também prioriza notícias do mesmo tema em “Leia também”.

Para adicionar links dentro de um parágrafo, use Markdown no campo `body`, por exemplo: `[Inscreva-se](https://exemplo.com/inscricao)`. Links internos também são aceitos, como `[Horários](/horarios)`. URLs externas precisam começar com `http://` ou `https://`; links com outros esquemas não são renderizados como links.

## Conteúdos gratuitos de catequese

A página Centro Catequético exibe resumos gratuitos sobre fundamentos da catequese, Bíblia, Jesus Cristo, sacramentos, oração e liturgia; leituras gratuitas do Vaticano; e links oficiais de formação da CNBB e de evangelização do A12. A página da CNBB sobre o Documento 107 também disponibiliza slides gratuitos, enquanto a edição integral do documento pode ter condições próprias de acesso. O endpoint público `GET /api/catequese` retorna esses dados em JSON, no formato `{ "data": { "contents": [...], "books": [...], "sources": [...] } }`. Os conteúdos ficam em `src/data/site.ts`.

## Programação do Jubileu no Neon

A seção de programação da página do Jubileu de Prata lê os eventos da tabela `agenda` cuja categoria seja `Jubileu de Prata`. Para adicionar uma atividade, use o Neon SQL Editor:

```sql
INSERT INTO agenda (category, title, date, time, place)
VALUES ('Jubileu de Prata', 'NOME DA ATIVIDADE', 'AAAA-MM-DD', 'HORÁRIO', 'LOCAL');
```

Substitua os valores de exemplo e insira uma linha para cada atividade. Não execute `npm run db:seed` em um banco com conteúdo próprio, pois ele apaga e recria os dados de exemplo.

## Data do Show de Prêmios no Neon

A data e o horário exibidos na página `/show-de-premios` são lidos da tabela `event_settings`. Execute uma vez a migration `database/migrations/003-show-prizes-event.sql` e atualize os valores diretamente pelo SQL Editor:

```sql
UPDATE event_settings
SET value = '2027-04-11'
WHERE key = 'show_prizes_date';

UPDATE event_settings
SET value = '17h'
WHERE key = 'show_prizes_time';
```

## Deploy na Vercel

1. Envie o projeto para um repositório Git e importe esse repositório na Vercel.
2. Deixe o framework ser detectado como **TanStack Start**. Não configure um diretório de saída estático; o plugin Nitro gera o formato de deploy do servidor.
3. Em **Settings → Environment Variables**, configure `DATABASE_URL` com a conexão do Neon (depois de trocar a credencial que foi compartilhada). O clima do Open-Meteo não exige variável secreta.
4. Faça o deploy. Depois de alterar uma variável, faça um novo redeploy para ela valer.

O projeto registra o plugin Nitro em `vite.config.ts`; ele é necessário para a Vercel gerar as funções do servidor e atender rotas como `/noticias/slug`. Não rode `npm run db:seed` no deploy, pois ele substitui o conteúdo pelas notícias de exemplo.
