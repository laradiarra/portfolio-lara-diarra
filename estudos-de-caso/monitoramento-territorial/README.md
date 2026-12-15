# Sistema de Informação e Monitoramento Territorial

Estudo de caso profissional sobre a estruturação de dados, o desenvolvimento de aplicações web e a implementação de soluções de Business Intelligence para apoiar o monitoramento de operações em território indígena.

**Áreas de atuação:** Engenharia de Dados, Desenvolvimento de Sistemas e Business Intelligence  
**Contexto institucional:** FUNAI  
**Tecnologias:** PostgreSQL, PostGIS, Supabase, Django, Python, Pandas, React, JavaScript, Power BI, Vercel e Render

## 1. Contexto e problema

As informações operacionais estavam distribuídas entre planilhas, fichas físicas e mensagens compartilhadas em grupos de WhatsApp.

A consolidação dos registros exigia a recuperação manual de informações, o preenchimento de planilhas e a elaboração recorrente de relatórios.

A gestão também demandava uma forma integrada de consultar indicadores, acompanhar a distribuição territorial das operações e subsidiar decisões logísticas.

## 2. Origem e evolução do projeto

Minha atuação começou com a consolidação de informações territoriais e logísticas em planilhas, durante o período em que trabalhei como colaboradora eventual.

Em dezembro de 2024, a experiência com a organização desses registros despertou meu interesse pela construção de um banco de dados relacional.

Iniciei os estudos sobre o assunto e, ao retornar à FUNAI em abril de 2025 como profissional celetista, passei a aplicar esses conhecimentos na estruturação da solução.

A modelagem foi desenvolvida de forma incremental, acompanhando as necessidades das equipes e a expansão das áreas atendidas.

Ao longo desse processo, a estrutura evoluiu para uma base centralizada em PostgreSQL/PostGIS, integrada a uma plataforma de registro e consulta e utilizada na produção de análises, painéis de BI, relatórios e boletins.

## 3. Minha contribuição

- Defini e implementei a modelagem inicial do banco de dados relacional.
- Digitalizei registros de fichas físicas e padronizei dados provenientes de planilhas.
- Desenvolvi scripts para tratamento, integração e validação de dados.
- Implementei consultas e relacionamentos em PostgreSQL.
- Desenvolvi funcionalidades de registro e consulta na plataforma web.
- Configurei mecanismos de autenticação e controles de acesso por módulo.
- Desenvolvi análises quantitativas e projeções logísticas.
- Desenvolvi painéis de BI em colaboração com uma profissional responsável pelo design.
- Produzi relatórios e boletins de acompanhamento e prestação de contas.

## 4. Arquitetura da solução

A base de dados foi organizada para atender às áreas de proteção social, entrega de cestas, saúde indígena, território e entrega de ferramentas.

### 4.1. Modelagem relacional

A modelagem inicial foi desenvolvida diretamente no PostgreSQL, por meio de comandos SQL executados no Supabase.

Parti das informações disponíveis nas planilhas operacionais e identifiquei entidades como bases operacionais, regiões, comunidades e entregas de cestas.

Estruturei essas entidades em tabelas relacionadas por chaves estrangeiras, permitindo que os registros de entrega referenciassem comunidades já cadastradas.

Os identificadores eram gerados no banco de dados.

A separação das informações territoriais dos registros de entrega reduziu a necessidade de repetir dados de localização e facilitou sua consulta por aplicações e ferramentas de análise.

O PostGIS foi utilizado como recurso para armazenamento e tratamento de informações geoespaciais.

### 4.2. Tratamento e integração de dados

Desenvolvi scripts em Python, utilizando Pandas e Jupyter Notebook, para tratar e integrar dados provenientes de planilhas e serviços externos.

As rotinas incluíram

- Padronização de nomes e campos textuais.
- Identificação de duplicidades e agrupamento por similaridade.
- Conversão de coordenadas geográficas.
- Cruzamento e consolidação de bases de dados.
- Tratamento de datas, quantidades e campos ausentes.
- Coleta de dados por meio de APIs.
- Preparação de arquivos para carga no banco de dados.
- Cálculos de distâncias e estimativas logísticas.

Esses processos apoiaram a organização da base relacional e a produção de análises, relatórios e indicadores operacionais.

### 4.3. Integração com sistemas externos

Inicialmente, os registros de entregas eram compartilhados em grupos de WhatsApp e consolidados manualmente em planilhas.

No contexto da articulação entre órgãos públicos, a operação passou a utilizar uma aplicação do Censipam que possuía estrutura de registro e banco de dados próprios.

Minha atuação incluiu a elaboração de documentação de uso para os operadores e o desenvolvimento de rotinas em Python para recuperar registros por meio de um endpoint da aplicação.

Utilizei Pandas para tratar os dados recuperados e apoiar sua consolidação nas planilhas de acompanhamento.

Durante a adoção da ferramenta, os operadores mantiveram registros tanto na aplicação quanto no WhatsApp.

Essa experiência contribuiu para identificar oportunidades de integração, centralização e redução de tarefas manuais.

### 4.4. Desenvolvimento da aplicação web

Em junho de 2025, surgiu a necessidade de registrar atendimentos de proteção social com campos condicionais e listas de opções dependentes das seleções anteriores.

A ferramenta utilizada na operação de entrega de cestas não contemplava essa estrutura de preenchimento.

Desenvolvi uma aplicação web utilizando React e JavaScript no front-end, Django e Python no back-end inicial e Supabase para persistência dos dados.

O formulário apresentava campos condicionais, categorias e subcategorias conforme o tipo de atendimento selecionado.

Publiquei o front-end na Vercel e o back-end no Render.

Essa foi minha primeira experiência de desenvolvimento e publicação de uma aplicação web para atender a uma necessidade operacional real.

### 4.5. Evolução da plataforma

Com o crescimento das demandas, desenvolvi funcionalidades para outras áreas e iniciei a reorganização da aplicação.

Em agosto de 2026, comecei uma refatoração para reunir os formulários em uma plataforma integrada, incorporar dashboards internos e ampliar os controles de acesso.

Em outubro de 2026, dificuldades de continuidade no uso da aplicação do Censipam reforçaram a necessidade de desenvolver um formulário próprio para as entregas de cestas.

O formulário incorporou requisitos identificados durante a operação, incluindo o registro obrigatório de evidências fotográficas e a persistência dos dados.

A primeira versão integrada foi disponibilizada em novembro de 2026.

A plataforma permaneceu em desenvolvimento, com melhorias previstas na organização dos componentes e na centralização das permissões de acesso.

### 4.6. Autenticação e controle de acesso

A autenticação foi inicialmente implementada com Django e posteriormente passou a utilizar Supabase Auth.

As contas eram criadas administrativamente, com acesso por e-mail e senha.

Implementei controles de acesso específicos por módulo.

A evolução para um modelo centralizado de autorização por papéis e escopos, incluindo perfis de gestão e operação, estava em desenvolvimento quando minha atuação na aplicação foi interrompida.

### 4.7. Fluxo de informação

1. **Fontes de dados** — fichas físicas, planilhas e sistemas externos.
2. **Tratamento** — digitalização, padronização e validação com Python e Pandas.
3. **Armazenamento** — banco de dados PostgreSQL com PostGIS.
4. **Operação** — plataforma web de registro e consulta.
5. **Análise** — indicadores e painéis de Business Intelligence.
6. **Monitoramento** — relatórios, boletins e projeções para apoio à gestão.

## 5. Business Intelligence

### 5.1. Contexto

A proposta de construir um ambiente integrado de BI surgiu de uma necessidade compartilhada com a gestão.

A consolidação dos dados para relatórios exigia consultas a diferentes fontes, tratamento de planilhas e trabalho manual recorrente.

O objetivo era facilitar o acesso aos indicadores e permitir consultas às informações operacionais e territoriais.

### 5.2. Painel de monitoramento

Desenvolvi o painel de monitoramento em Power BI em colaboração com uma profissional responsável pelo design.

Minha atuação envolveu a estruturação dos dados, a elaboração dos indicadores e o desenvolvimento das funcionalidades analíticas do painel.

O trabalho colaborativo contemplou a organização visual das informações e a apresentação dos indicadores.

O painel foi estruturado em diferentes visões de acompanhamento.

| Visão | Finalidade |
|---|---|
| Visão Geral | Acompanhamento dos principais indicadores operacionais. |
| Logística e Custos | Consulta a informações sobre entregas, custos e operação logística. |
| Vigilância Alimentar e Nutricional | Acompanhamento de indicadores nutricionais e territoriais. |
| Mapa | Visualização espacial das informações. |
| Relatórios | Organização do acesso aos materiais de acompanhamento. |

### 5.3. Adoção do BI

A entrega do primeiro painel evidenciou a importância da familiarização dos usuários com os indicadores e as funcionalidades da ferramenta.

A experiência reforçou a necessidade de considerar a capacitação dos usuários e a definição dos processos de consulta durante o planejamento de soluções de BI.

## 6. Relatórios e prestação de contas

Elaborei relatórios e boletins de acompanhamento das operações, consolidando dados sobre entregas, cobertura territorial e atividades realizadas.

Essas entregas subsidiaram a prestação de contas e a comunicação dos resultados às instâncias de gestão.

As análises envolveram o acompanhamento da distribuição das entregas ao longo do tempo, a identificação de diferenças territoriais e a consolidação de informações provenientes de diferentes fontes.

## 7. Análise de custos e planejamento logístico

Desenvolvi análises quantitativas para subsidiar o planejamento das entregas de cestas.

Utilizei Python para processar dados territoriais, converter coordenadas, calcular distâncias e elaborar projeções logísticas.

As análises consideraram parâmetros como

- Localização das comunidades e das bases operacionais.
- Distâncias entre os pontos de origem e destino.
- Quantidade prevista de cestas.
- Capacidade das aeronaves.
- Número estimado de voos.
- Tempo estimado de voo.
- Custo por hora de operação.

Em 2024, estudos realizados pela equipe de dados contribuíram para avaliar a utilização de uma base operacional em Boa Vista no atendimento a determinadas comunidades.

Os resultados subsidiaram a discussão sobre a distribuição das operações entre bases e a viabilidade de diferentes cenários logísticos.

As projeções permitiram comparar custos estimados sob diferentes condições de operação.

## 8. Resultados

- Centralização de informações anteriormente dispersas.
- Disponibilização de dados estruturados para a plataforma e as análises.
- Utilização da base pela equipe de proteção social.
- Utilização da base pela equipe de entrega de cestas para consulta e inclusão de registros.
- Desenvolvimento de painéis para acompanhamento de indicadores.
- Produção de relatórios e boletins de prestação de contas.
- Apoio ao planejamento logístico por meio de estimativas de distâncias, voos e custos.

## 9. Decisões de arquitetura e aprendizados

### 9.1. Organização do código

Na primeira versão da aplicação, concentrei a estrutura dos formulários, parte das regras de negócio e operações de acesso aos dados em componentes React.

Com a ampliação das funcionalidades, identifiquei oportunidades de separar essas responsabilidades para facilitar a manutenção e a evolução do código.

Ao revisar essa experiência à luz dos meus estudos de Engenharia de Software, reconheço a importância de modularizar componentes, organizar serviços de acesso aos dados e definir claramente as regras de negócio.

### 9.2. Evolução incremental

A solução cresceu conforme novas necessidades operacionais surgiram.

Esse processo exigiu conciliar a entrega de funcionalidades com a evolução da modelagem de dados, da autenticação e dos controles de acesso.

A experiência demonstrou a importância de documentar requisitos, validar funcionalidades e planejar a manutenção de sistemas utilizados em operações reais.

### 9.3. Integração entre dados e operação

A estruturação do banco de dados permitiu utilizar uma mesma base para registro operacional, consultas, análises e prestação de contas.

Esse trabalho ampliou minha experiência com a integração entre engenharia de dados, desenvolvimento de sistemas e Business Intelligence.

## 10. Competências demonstradas

| Área | Competências |
|---|---|
| Engenharia de Dados | ETL, integração de APIs, tratamento e validação de dados. |
| Banco de Dados | PostgreSQL, SQL, modelagem relacional e integridade referencial. |
| Geotecnologias | PostGIS, conversão de coordenadas e cálculo de distâncias. |
| Desenvolvimento Web | React, JavaScript, Django, Python e integração com Supabase. |
| Business Intelligence | Power BI, indicadores, visualização e análise de dados. |
| Planejamento | Projeções de custos e comparação de cenários logísticos. |
| Documentação | Guias de uso, relatórios técnicos e boletins. |

## 11. Nota sobre a publicação

Este estudo descreve minha contribuição profissional em nível geral, reconhecendo a participação das equipes e das instituições envolvidas.

Os sistemas e dados institucionais pertencem aos respectivos responsáveis.

Dados pessoais, códigos institucionais, credenciais e materiais restritos não são disponibilizados neste portfólio.

Eventuais exemplos técnicos e visuais publicados serão elaborados com dados fictícios e materiais autorizados.