# Podcast Menager

### Descrição
Um app ao estilo netflix, aonde possa centralizar diferentes episódio podcasts separados por categorias

### Domínio
Podcast feitos em vídeo

### Features
- Listar os podcast em sessões de categorias
    - [saúde, fitness, mentalidade, humor]
- Filtrar episódios por nome de podcast

## Como?

#### Feature:
Listar os episódios podcast em sessões de categorias

### Como vou implementar:
Vou retornar em uma API REST (json) o:
nome do podcast, nome do episódio, imagem de capa, link, categoria
```js
[
    {
        podcastName: "Flow",
        episode: "CBUM - Flow #319",
        videoId: "pQSuQmUfS30"
        cover: "https://i.ytimg.com/vi/pQSuQmUfS30/maxresdefault.jpg",
        link: "https://www.youtube.com/watch?v=pQSuQmUfS30",
        category: ["saúde", "esporte", "bodybuilder"]
    },
    {
        podcastName: "Flow",
        episode: "RUBENS BARRICHELLO - Flow #339",
        videoId: "4KDGTdi0V4I"
        cover: "https://i.ytimg.com/vi/4KDGTdi0V4I/maxresdefault.jpg",
        link: "https://www.youtube.com/watch?v=4KDGTdi0V4I",
        category: ["esporte", "corrida"]
    }
]
```