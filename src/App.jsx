import './App.css'
import {useState} from 'react';

function App() {
const [fruitBanana, setFruitBanana] = useState(0)
const [fruitStrawberry, setFruitStrawberry] = useState(0)
const [fruitApple, setFruitApple] = useState(0)
const [fruitKiwi, setFruitKiwi] = useState(0)

const resetFruits = () => {
    setFruitBanana(0);
    setFruitStrawberry(0);
    setFruitApple(0);
    setFruitKiwi(0);
};

    return (
        <>
            <h1>Fruitmand bezorgservice</h1>
            <ul>
                <li>🍌 Bananen
                    <button type='button' onClick={() => setFruitBanana(prev => Math.max(0, prev - 1))}>-</button>
                    {fruitBanana}
                    <button type='button' onClick={() => setFruitBanana(fruitBanana + 1)}>+</button>
                </li>
                <li>🍓 Aardbeien
                    <button type='button' onClick={() => setFruitStrawberry(prev => Math.max(0, prev - 1))}>-</button>
                    {fruitStrawberry}
                    <button type='button' onClick={() => setFruitStrawberry(fruitStrawberry + 1)}>+</button>
                </li>
                <li>🍏 Appels
                    <button type='button' onClick={() => setFruitApple(prev => Math.max(0, prev - 1))}>-</button>
                    {fruitApple}
                    <button type='button' onClick={() => setFruitApple(fruitApple + 1)}>+</button>
                </li>
                <li>🥝 Kiwi's
                    <button type='button' onClick={() => setFruitKiwi(prev => Math.max(0, prev - 1))}>-</button>
                    {fruitKiwi}
                    <button type='button' onClick={() => setFruitKiwi(fruitKiwi + 1)}>+</button>
                </li>
            </ul>
            <div className='reset-button'><button type='submit' onClick={resetFruits}>Reset</button></div>
        </>
    )
}

export default App

