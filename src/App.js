import './App.css';
import Categories from './components/Categories';
import Header from './components/Header';
import Tasks from './components/Tasks';

function App() {
  return (
    <div className="App">

      <Header />
      <Categories />
      <Tasks />
    </div>
  );
}

export default App;
