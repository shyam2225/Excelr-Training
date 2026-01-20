import logo from './logo.svg';
import './App.css';
import Person from './components/Person';

function App() {
  const list=["shyam","basha","ramana","pavan"]
  return (
    <div className="App">
      <Person list={list}/>
    </div>
  );
}

export default App;
