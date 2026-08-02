# Taby's Corner — Personal Blog

A simple personal blog built with React + Vite, showcasing reusable component design with props-driven content.

## About the Project

This blog was built as a learning project to practice breaking a design into clean, reusable React components. Each component receives its content via props rather than hardcoded text, making the app easy to update and extend.

## Component Structure

```
App
├── Header
├── About
└── ArticleList
    └── Article
```

- **Header** — displays the blog's name in an `<h1>` inside a `<header>` element (`name` prop)
- **About** — displays a logo image and short bio inside an `<aside>` element (`image`, `about` props)
- **ArticleList** — renders a list of `Article` components inside a `<main>` element, one for each post passed down (`posts` prop)
- **Article** — displays a single post's title, date, and preview text inside an `<article>` element (`title`, `date`, `preview` props)

![Blog homepage](./screenshots/blog-preview.png)![Blog homepage](./screenshots/blog-preview.png)
