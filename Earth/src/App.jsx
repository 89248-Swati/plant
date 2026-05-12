import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Trendy from './components/Trendy/Trendy'
import bgImage from "./assets/backgroundPlant.jpg";
import PlantCard from './components/PlantCard/PlantCard'
import TopSellingPlants from './components/TopSellingPlants/TopSellingPlants'
import CustomerReview from './components/CustomerReview/CustomerReview'
import BestPlants from './components/BestPlants/BestPlants'
import Footer from './components/Footer/Footer'

function App() {
  const [count, setCount] = useState(0)

 return (
  <div
  className="relative h-screen bg-cover bg-center bg-no-repeat overflow-x-hidden"
  style={{
    backgroundImage: `url(${bgImage})`,
  }}
>
   
      <Navbar />
      <Hero />
      <Trendy />
      <PlantCard/>
      <TopSellingPlants/>
      <CustomerReview/>
      <BestPlants/>
      <Footer/>
    </div>
  )
}

export default App
