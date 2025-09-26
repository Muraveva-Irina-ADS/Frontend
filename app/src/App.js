import React, { useState } from 'react';
import { save } from './api/Api';

function App() {
    const [inputText, setInputText] = useState('');

    const handleSend = async () => {
        try {
            const data = await save(inputText);
            console.log(data)
        }
        catch (e) {
        console.error('Ошибка при взаимодействии с сервером:', e);
        const message = e.response?.data?.error || 'Произошла ошибка';
        alert(message);
        }
    };
    return (
        <div>
            <h1>Отправка текста на сервер</h1>
            <input type="text" value={inputText} onChange={(e) => setInputText(e.target.value)} placeholder="Введите текст" />
            <button onClick={handleSend}>Отправить</button>
        </div>
    );
}

export default App;