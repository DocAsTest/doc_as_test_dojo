import './App.css';
import Demo from './Demo';
import logo_react from './logo_react.svg'
import logo_js from './logo_js.svg'

function App() {
  return (
    <div className="App">
      <header className="App-header">
        Languages: 
        <div>
          <Demo language="React" logo_image={logo_react} />
          <Demo language="JavaScript" logo_image={logo_js} />
        </div>
      </header>
    </div>
  );
}

export default App;
