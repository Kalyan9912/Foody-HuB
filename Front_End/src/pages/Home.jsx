import Navbar from '../components/Navbar/Navbar'
import Hero from '../components/Hero/Hero'
import FoodCard from '../components/FoodCard/FoodCard'
import Footer from '../components/Footer/Footer'

function Home() {

  const foods = [
    {
      name: "Burger",
      image: "/images/burger.jpg",
      price: "$12"
    },
    {
      name: "Pizza",
      image: "/images/pizza.jpg",
      price: "$15"
    },
    {
      name: "Biryani",
      image: "/images/biryani.jpg",
      price: "$18"
    }
  ]

  return (
    <>
      <Navbar />

      <Hero />

      <div className="food-container">

        {
          foods.map((food, index) => (
            <FoodCard
              key={index}
              food={food}
            />
          ))
        }

      </div>

      <Footer />
    </>
  )
}

export default Home
