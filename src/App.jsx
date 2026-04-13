import 'bootstrap/dist/css/bootstrap.min.css'
import Display from './component/Display'
import ButtonContainer from './component/ButtonContainer'
import "./App.css"
import { useState } from 'react'

function App() {

  const [calculator, setCalculator] = useState("");


  const onClickChange = (button) => {
    if (button === "C") {

      setCalculator("");

    } else if (button === "=") {
      const newValue = eval(calculator);
      setCalculator(newValue)

    } else if (button === "DEL") {

      const newValue = calculator.slice(0, -1);
      setCalculator(newValue);

    } else {
      const newValue = calculator + button;
      setCalculator(newValue);
    }


  }

  return (
    <>
      <div className="main">
        <Display calculator={calculator}></Display>
        <ButtonContainer haldelOnClick={onClickChange}></ButtonContainer>
      </div>
    </>
  )
}

export default App
