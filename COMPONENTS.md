# Components

Everything the package exports. Check here before building a UI component in an app, and update this
file in the same PR that adds or changes one.

| Component     | Use it for                                                      | Example page              |
| ------------- | --------------------------------------------------------------- | ------------------------- |
| `Button`      | A button, or with `href` a link that looks like one             | `/components/button`      |
| `IconButton`  | A round icon button with a tooltip                              | `/components/icon-button` |
| `Link`        | A text link in the theme's colours                              | `/components/link`        |
| `Navbar`      | The site bar: brand, links, dropdowns, buttons and a phone menu | `/components/navbar`      |
| `Table`       | Rows and columns, with sorting, paging and clickable rows       | `/components/table`       |
| `Tooltip`     | Only the bubble, when `IconButton` doesn't fit                  | `/components/tooltip`     |
| `theme.css`   | The colour names every component uses, with light/dark values   | `/theme`                  |
| `createTheme` | Light/dark choice: stored, with a fixed default or the OS's     | `/theme`                  |
