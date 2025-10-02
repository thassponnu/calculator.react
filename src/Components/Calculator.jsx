import React, { useEffect, useState } from 'react';


const Calculator = () => {
  const [firstNumber, setFirstNumber] = useState();
  const [secondNumber, setSecondNumber] = useState();
  const [result, setResult] = useState(0);

  useEffect (()=> {
    fetchData()
     },[])
  
      const fetchData=async()=>{
    try{
      const res=await axios.get('https://api.zippopotam.us/us/33162');
      SVGMetadataElement(res.data);
      console.log(res.data);
    }
    catch(err){
      console.error(err);
    }
     };
    
  
  
  const addNumber = () => {
    setResult(firstNumber + secondNumber);
    setFirstNumber(0);
    setSecondNumber(0);
  };

  return (
    <div>
      <input
        type="number"
        placeholder="First Number"
        value={firstNumber}
        onChange={(e) => setFirstNumber(Number(e.target.value))}
      />

      <input
        type="number"
        placeholder="Second Number"
        value={secondNumber}
        onChange={(e) => setSecondNumber(Number(e.target.value))}
      />
      <br />

      <button onClick={addNumber}>Add</button>
      <br />

      <input
        type="number"
        placeholder="Result Number"
        value={result}
        disabled
      />
    </div>
  );
};

export default Calculator;


