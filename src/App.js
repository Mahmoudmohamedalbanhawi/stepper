import './App.css';
import React, { useState } from 'react';
const messages = [
  "Learn React ⚛️",
  "Apply for jobs 💼",
  "Invest your new income 🤑",
];

function App() {
  const [step , setStep] = useState(0);
  const [show, setShow] = useState(true);
  function handleNext()
  {
    if (step < messages.length -1) {
      setStep(step + 1);
    }
  }
  function handlePrevious()
  {
    if(step > 0)
    {
      setStep(step -1 );
    }
  }
function handleClose()
{
  setShow(!show)
}
  return (
    <React.Fragment>
      <div>
        <button className='close' onClick={handleClose}>x</button>
      </div>
      {show && (
        <div className='container d-flex h-100 '>
    <div className='steps'>
      <div className='numbers'>
      <div className={`${step + 1 >= 1 ? 'active' : ''}`}>1</div>
      <div className={`${step +1 >= 2 ? 'active' : ''}`}>2</div>
      <div className={`${step +1 >= 3 ? 'active' : ''}`}>3</div>
      </div>
      <div className='d-flex flex-column '>
        <div >
          <p className='font-weight-bold  fs-20'> Step: {step +1}</p>
        </div>
        <div>
        <p className='font-weight-bold fs-20'>
          {messages[step]}
        </p>

        </div>

      </div>
      <div className='buttons space-between'>
        <button className='btn btn-primary' onClick={handlePrevious}>Previous</button>
        <button className='btn btn-primary' onClick={handleNext}>Next</button>
      </div>
      
    </div>
    </div>
      )}
    
    </React.Fragment>
    
  );
}

export default App;
