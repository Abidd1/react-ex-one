import './App.css'
import Card from './components/Card'
import Footer from './components/Footer'
import Header from './components/Header'

function App() {
  

  return (
    <>
      <Header/>
      <div className='card-container'>
      <Card/>
      <Card/>
      <Card/>
      </div>
      <Footer/>
    </>
  )
}

export default App
