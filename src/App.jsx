import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { StrictMode } from 'react'
import Card from './Components/Card'
import { Container,Row,Col } from 'react-bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css';
import Calculator from './Components/Calculator'

function App() {
  const [count, setCount] = useState(0)

  return (
     <>
     {/* <Row>
      <Col md={3} xs={10}> 
     <Card name={'thasleema'} place={'thodupuzha'} number={7683467765} ></Card>
     </Col>
     
    <Col md={3} xs={3}>
     <Card name={'nesrin'} place={'thodupuzha'} number={3456789098}></Card>
     </Col>
     <Col md={3} xs={3}>
     <Card name={'usvath'} place={'muvattupuzha'} number={2345678788}></Card>
     </Col>
     </Row> */}
  <Calculator/>     </>
   
    
  );
      
    
  
}

export default App
