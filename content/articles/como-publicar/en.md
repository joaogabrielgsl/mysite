This is a sample article. It exists so you can see how articles are written and how they look; delete it when you publish your first real one.

## Three steps

1. Create a folder in `content/articles/` with the article's short name, for example `gaussian-smoothing`.
2. Inside it, write the text in `en.md`. To translate it, add `es.md` and `pt.md`.
3. Add an entry in `content/articles.js` with the same folder name, the date, the title and a summary.

If an article exists in only one language, the site still shows it and tells the reader it has not been translated.

## What you can write

The text is Markdown. You get **bold**, *italic*, [links](https://www.linkedin.com/in/joaogabrielgsl) and `inline code`.

> Quotes look like this. Use them for the idea you want someone to remember.

Code blocks keep their spacing:

```python
import pandas as pd

sales = pd.read_csv("sales.csv")
print(sales.groupby("country")["amount"].sum())
```

Tables work too:

| Format | What it is for |
| --- | --- |
| `## Title` | Sections of the article |
| `![text](photo.jpg)` | Images saved in the same folder |
| `---` | A dividing line |

### Images

Save the image in the article's folder and write `![Description](name.jpg)`. The path is relative to that folder, so there is nothing else to type.

---

That is all. When you have your first real article, change `draft: true` to `draft: false` in its index entry.
