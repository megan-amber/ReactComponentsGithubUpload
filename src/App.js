import React from 'react';
import './App.css';
import Counter from './components/Counter';
import TextInput from './components/TextInput';
import Todo from './components/ToDo';

function App() {
  return (
    <div className="App">
      <Counter />
      <TextInput />
      <Todo />
    </div>
  );
}

export default App;
