Este é um artigo de exemplo. Ele existe para você ver como se escreve e como fica; apague quando publicar o seu primeiro.

## Três passos

1. Crie uma pasta em `content/articles/` com o nome curto do artigo, por exemplo `suavizacao-gaussiana`.
2. Dentro dela, escreva o texto em `pt.md`. Se quiser traduzir, adicione `es.md` e `en.md`.
3. Adicione uma entrada em `content/articles.js` com o mesmo nome da pasta, a data, o título e um resumo.

Se um artigo só existir em um idioma, o site mostra mesmo assim e avisa o leitor de que não há tradução.

## O que você pode escrever

O texto é Markdown. Você tem **negrito**, *itálico*, [links](https://www.linkedin.com/in/joaogabrielgsl) e `código em linha`.

> As citações ficam assim. Use para a ideia que você quer que alguém lembre.

Os blocos de código preservam os espaços:

```python
import pandas as pd

vendas = pd.read_csv("vendas.csv")
print(vendas.groupby("pais")["valor"].sum())
```

Tabelas também funcionam:

| Formato | Para que serve |
| --- | --- |
| `## Título` | Seções do artigo |
| `![texto](foto.jpg)` | Imagens salvas na mesma pasta |
| `---` | Uma linha de separação |

### Imagens

Salve a imagem na pasta do artigo e escreva `![Descrição](nome.jpg)`. O caminho é relativo a essa pasta, então não precisa escrever mais nada.

---

É isso. Quando tiver o primeiro artigo de verdade, troque `draft: true` por `draft: false` na entrada dele no índice.
