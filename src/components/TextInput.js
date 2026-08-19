import React, { useState } from 'react';

function TextInput() {
    const [text, setText] = useState('');

    const handleChange = (event) => {
        setText(event.target.value);
    };

    return (
        <div className="text-input">
            <h1>Text Input</h1>
            <input
                type="text"
                id="text"
                value={text}
                onChange={handleChange}
            />
            <p>Entered Text: {text}</p>
        </div>
    );
}

export default TextInput;
