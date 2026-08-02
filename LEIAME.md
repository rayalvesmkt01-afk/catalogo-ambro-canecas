# Catálogo de Artes — Canecas Ambro

Site simples e independente para mostrar as fotos das artes de caneca, organizadas por categoria e identificadas pelo código. Não depende do projeto Next.js/Firebase que já existe nesta pasta — é só abrir e usar.

## Estrutura

```
catalogo-artes-canecas/
├── index.html          → a página do catálogo (não precisa mexer)
├── css/estilo.css       → visual do site (só mexa se quiser mudar cores/layout)
├── js/app.js            → lógica do site (não precisa mexer)
├── js/dados.js          → ⭐ O ÚNICO ARQUIVO QUE VOCÊ EDITA ⭐
├── imagens/              → pasta onde ficam TODAS as fotos das canecas
└── logo-ambro.png        → logo exibida no topo
```

## Categorias atuais

O catálogo tem 1905 artes (canecas, azulejos e a base para quadros), organizadas nestas 28 categorias (`id` usado no arquivo → nome exibido no botão):

| id | nome no site | prefixo do código |
|---|---|---|
| `alfabeto` | Alfabeto | `CAN-ALF-###` |
| `amizade` | Amizade | `CAN-AMI-###` / `CAN-AM2-###` |
| `aniversario` | Aniversário | `CAN-ANI-###` / `CAN-AN2-###` |
| `autismo` | Autismo | `CAN-AUS-###` |
| `azulejos` | Azulejos | `CAN-AZU-###` |
| `batizado` | Batizado | `CAN-BAT-###` |
| `desenhos` | Desenhos | `CAN-DES-###` |
| `filmes` | Filmes | `CAN-FIL-###` |
| `frases` | Frases | `CAN-FRA-###` / `CAN-FR2-###` |
| `funko` | Funko | `CAN-FUN-###` |
| `games` | Games | `CAN-GAM-###` |
| `kombi` | Kombi | `CAN-KOM-###` |
| `lgbt` | LGBT | `CAN-LGB-###` |
| `marcas-automotivas` | Marcas Automotivas | `CAN-AUT-###` |
| `militar` | Militar | `CAN-MIL-###` |
| `moto-club` | Moto Club | `CAN-MOT-###` |
| `musica` | Música | `CAN-MUS-###` |
| `natal` | Natal | `CAN-NAT-###` |
| `personagens` | Personagens | `CAN-DIS-###` |
| `personalizadas` | Personalizadas | `CAN-PER-###` |
| `power-rangers` | Power Rangers | `CAN-PWR-###` |
| `princesas` | Princesas | `CAN-PRI-###` |
| `profissoes` | Profissões | `CAN-PRF-###` |
| `quadros` | Quadros | `CAN-QUA-###` (ainda sem artes cadastradas) |
| `religiao` | Religião | `CAN-REL-###` |
| `series` | Séries | `CAN-SER-###` |
| `signos` | Signos | `CAN-SIG-###` |

Os prefixos são só uma convenção para você continuar organizado — o site não exige nenhum formato específico de código, é só o texto que aparece embaixo da foto.

⚠️ **Atenção ao criar prefixos novos**: use sempre 3 letras que ainda não aparecem na tabela acima. Um prefixo repetido (ex: usar `AUT` de novo) sobrescreve as fotos de outra categoria que já usa esse prefixo, porque os nomes de arquivo ficam iguais.

## Como cadastrar uma foto nova

1. **Coloque a foto** dentro da pasta `imagens/`.
   - Nomeie o arquivo com o próprio código, ex: `CAN-AMI-022.jpg` (o próximo número livre da categoria "Amizade" — confira o maior número já usado na tabela acima ou com Ctrl+F no `dados.js`).
2. **Abra o arquivo `js/dados.js`** em qualquer editor de texto (Bloco de Notas serve).
3. Na lista `ARTES`, adicione uma linha nova, copiando o padrão de uma já existente:

   ```js
   { codigo: "CAN-AMI-022", categoria: "amizade", imagem: "imagens/CAN-AMI-022.jpg" },
   ```

   - `codigo` → o código que vai aparecer embaixo da foto.
   - `categoria` → o `id` de uma das categorias da tabela acima (use o `id`, não o nome. Ex: para "Dia a Dia/Música" use `"musica"`).
   - `imagem` → o caminho da foto que você colocou em `imagens/`.
4. Salve o arquivo e atualize a página no navegador. Pronto — a foto já aparece no catálogo e no filtro da categoria escolhida.

## Como criar uma categoria nova

1. Abra `js/dados.js`.
2. Na lista `CATEGORIAS`, no topo do arquivo, adicione uma linha nova:

   ```js
   { id: "formatura", nome: "Formatura" },
   ```

   - `id` → um identificador curto, sem espaços/acentos (só você vê isso, é usado internamente).
   - `nome` → o texto que vai aparecer no botão do site.
3. Salve. O botão da categoria nova já aparece automaticamente, junto com o "Todos".

## De onde vieram as artes já cadastradas

Foram importadas automaticamente de várias pastas de mockup no Downloads (a pasta `Artes Para Sublimação em Canecas`, além de pastas de canecas/azulejos com fotos e temas variados) — os arquivos originais não foram alterados nem apagados. As imagens em `imagens/` aqui são cópias, redimensionadas e comprimidas (máx. 900px, JPEG) para o site carregar rápido.

Não entrou no catálogo: material de divulgação/marketing (várias fotos do mesmo produto, fotos com espaço para foto do cliente sem ser um "template" reutilizável, templates de mockup em branco), a pasta de camisetas (fora do escopo de canecas/azulejos/quadros) e as capas de agenda/mockups duplos do conjunto "Alfabeto Floral".

Se cadastrar fotos novas manualmente, não precisa comprimir à mão — mas fotos muito grandes (vários MB, resolução de câmera/impressão) deixam o site mais lento para carregar. O ideal é manter as fotos por volta de 700–900px no lado maior.

## Como visualizar o catálogo

Dê duplo clique no arquivo `index.html` — ele abre direto no navegador (Chrome, Edge, etc.), sem precisar instalar nada.

## Como publicar online

Como é um site simples (HTML/CSS/JS), você pode publicar toda a pasta `catalogo-artes-canecas` em qualquer serviço de hospedagem gratuita de sites estáticos, por exemplo:

- **Netlify** ou **Vercel** — arraste a pasta no painel do site deles.
- **GitHub Pages** — suba a pasta para um repositório e ative o Pages.

Não é necessário nenhum servidor, banco de dados ou configuração adicional.
