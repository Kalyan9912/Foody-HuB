import './FoodCard.css'

function FoodCard({ food }) {

  return (
    <div className="card">

      <img
        src={food.image}
        alt={food.name}
      />

      <h2>{food.name}</h2>

      <p>{food.price}</p>

      <button>Add To Cart</button>

    </div>
  )
}

export default FoodCard
