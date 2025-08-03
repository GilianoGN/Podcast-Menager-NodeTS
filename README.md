# Podcast Manager API
### Descrição
Esta é uma __API REST__ desenvolvida em __Node.js__ e __TypeScript__ para gerenciar e centralizar episódios de podcasts em vídeo. A aplicação foi concebida com uma arquitetura clara e modular, permitindo a listagem, filtragem por nome e por categoria, simulando um serviço de streaming como o Netflix.

-------
### Funcionalidades
A API oferece os seguintes endpoints:

* _GET /list_: Retorna todos os episódios de podcasts disponíveis.

* _GET /episodes?name=[nome]_: Filtra episódios pelo nome do podcast.

* _GET /category?name=[categoria]_: Filtra episódios por categoria, como _saude_, _esporte_, _humor_, etc.

----
### Arquitetura da Aplicação
A arquitetura do projeto segue um padrão de __separação de responsabilidades__ para garantir a manutenibilidade e a clareza do código. O fluxo de dados é bem definido, como pode ser visto no diagrama a seguir:

```
Snippet de código
```
```mermaid
graph TD
    A[Cliente] -->|Requisição GET /list| B(server.ts);
    B --> C(app.ts);
    C -->|Direciona a requisição| D[podscasts-controllers.ts];
    D --> E[services/list-episodes-service];
    E --> F[Retorno JSON];

    A -->|Requisição GET /episodes?name=...| B;
    A -->|Requisição GET /category?name=...| B;

    D --> G[services/filter-episodes-service];
    G --> F;

    D --> H[services/filter-category-service];
    H --> F;

    style A fill:#f9f,stroke:#333,stroke-width:2px;
    style B fill:#bbf,stroke:#333,stroke-width:2px;
    style C fill:#bbf,stroke:#333,stroke-width:2px;
    style D fill:#bbf,stroke:#333,stroke-width:2px;
    style E fill:#ccf,stroke:#333,stroke-width:2px;
    style F fill:#9f9,stroke:#333,stroke-width:2px;
    style G fill:#ccf,stroke:#333,stroke-width:2px;
    style H fill:#ccf,stroke:#333,stroke-width:2px;
```

* _server.ts_: É o ponto de entrada da aplicação. Ele cria e inicia o servidor HTTP.

* _app.ts_: Atua como o __roteador principal__. Ele recebe as requisições, analisa a URL e o método, e as direciona para o controller apropriado.

* _podcasts-controllers.ts_: Contém a lógica de controle. Cada função aqui lida com um endpoint específico, chama o serviço correspondente e prepara a resposta JSON.

* _services_: Esta pasta (implícita na arquitetura) conteria a lógica de negócio real, como buscar dados e aplicar filtros.


------
### Como Executar
Para rodar a aplicação localmente, siga os passos abaixo:

1. Certifique-se de ter o __Node.js__ e o __npm__ instalados.

2. Instale as dependências do projeto:

```Bash
npm install
```

3. Inicie o servidor de desenvolvimento:

```Bash
npm run start:dev
```
4. A aplicação estará disponível em _http://localhost:3333_ (ou na porta configurada nas variáveis de ambiente).

### Exemplo de uso com curl:

* Listar todos os episódios:

```Bash
curl http://localhost:3333/list
```

* Filtrar por nome do podcast "Flow":

```Bash
curl "http://localhost:3333/episodes?name=Flow"
```

* Filtrar por categoria "saúde":

```Bash
curl "http://localhost:3333/category?name=sa%C3%BAde"
```