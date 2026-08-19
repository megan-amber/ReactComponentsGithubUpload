import React, { useState } from 'react';

function Todo() {
    //state variables
    const [todos, setTodos] = useState([]);
    const [inputValue, setInputValue] = useState('');

    //handler to update state variable when input variable changes
    function handleInputChange(event) {
        setInputValue(event.target.value);
    }

    //handler to add new todo item to the list; checks to make sure value isn't empty
    function handleSubmit() {
        if(inputValue.trim()) {
            setTodos([...todos, inputValue.trim()]);
            setInputValue('');
        }
    }

    //handler to remove todo item from the list based on its index
    function handleDelete(index) {
        setTodos(todos.filter((_, i) => i !== index));
    }

    return (
        <div className="todo">
            <h1>Todo List</h1>
            <input
                type="text"
                value={inputValue}
                onChange={handleInputChange}
            />
            <button 
                onClick={handleSubmit}
                style={{ marginLeft: '10px', padding: '5px 10px', cursor: 'pointer' }}
            >
                Add Todo
            </button>
            <ul>
                {todos.map((todo, index) => (
                    <li key={index}>
                        {todo}
                        <button 
                            onClick={() => handleDelete(index)}
                            style={{ marginLeft: '10px', padding: '5px 10px', cursor: 'pointer' }}
                        >
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Todo;