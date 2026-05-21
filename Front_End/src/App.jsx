import './App.css'

function App() {

  const foods = [
    {
      id: 1,
      name: "Burger",
      price: "₹199",
      image: "/images/burger.jpg"
    },
    {
      id: 2,
      name: "Pizza",
      price: "₹299",
      image: "/images/pizza.jpg"
    },
    {
      id: 3,
      name: "Biryani",
      price: "₹249",
      image: "/images/biriyani.jpg"
    }
  ]

  return (
    <div className="app">

      <nav className="navbar">
        <h1>FoodieHub</h1>

        <ul>
          <li>Home</li>
          <li>Foods</li>
          <li>Contact</li>
        </ul>
      </nav>

      <div className="hero">
        <h2>Order Your Favorite Food</h2>
        <p>Fast Delivery at your doorstep</p>
      </div>

      <div className="food-container">

        {
          foods.map((food) => (
            <div className="food-card" key={food.id}>

              <img src={food.image} alt={food.name} />

              <h3>{food.name}</h3>

              <p>{food.price}</p>

              <button>Order Now</button>

            </div>
          ))
        }

      </div>

    </div>
  )
}

export default App
