import Header from './components/Header';
import About from './components/About';
import ArticleList from './components/ArticleList';
import logoImg from './assets/dev.png';

function App() {
  const posts = [
    {
      title: "Why I Started This Blog",
      date: "Aug 1, 2026",
      preview: "I wanted a place to document what I'm learning as I explore web development."
    },
    {
      title: "My First Week Learning React",
      date: "Aug 2, 2026",
      preview: "Components, props, and a lot of console errors — but it's starting to click."
    }
  ];

  return (
    <div className="App">
      <Header name="Taby's Corner" />
      <About
        image={logoImg}
        about="Hi, I'm Taby — a software engineering student sharing what I learn about web development."
      />
      <ArticleList posts={posts} />
    </div>
  );
}

export default App;