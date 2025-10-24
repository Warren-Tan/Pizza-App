import React from 'react';
import ReactDOM from 'react-dom/client';

function App() { //Parent Component
  return (
    <>
      <Header />
      <Pizza />
      <Pizza />
      <Pizza />
    </>
  );
}

function Header() {
  return <h1>Tower of Pizza's</h1>;
}

function Pizza() {
  return (
    <div>
      <h2>Pizza Slice</h2>
      <img src="/pizzas/salamino.jpg" alt="Pizza Slice" width="117" />
      <button>+1</button>
      <button>-1</button>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);

