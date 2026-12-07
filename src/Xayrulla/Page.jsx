
import React, { useState, useEffect } from 'react'

const Page = () => {
  const [selectedFood, setSelectedFood] = useState(null)
  const [deliveryOrder, setDeliveryOrder] = useState(null)
  const [time, setTime] = useState(30 * 60)

  const foods = [
    {
      name: "Burger",
      price: "25 000 so'm",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
      types: [
        { name: "Cheese Burger", image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600" },
        { name: "Double Burger", image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=600" },
        { name: "Chicken Burger", image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600" }
      ]
    },
    {
      name: "Lavash",
      price: "30 000 so'm",
      image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600",
      types: [
        { name: "Oddiy lavash", image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600" },
        { name: "Pishloqli lavash", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600" },
        { name: "Mini lavash", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600" }
      ]
    },
    {
      name: "Non kabob",
      price: "20 000 so'm",
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600",
      types: [
        { name: "Mol go'shtli", image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600" },
        { name: "Tovuqli", image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=600" },
        { name: "Achchiq", image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?w=600" }
      ]
    },
    {
      name: "Xot-dog",
      price: "18 000 so'm",
      image: "https://images.unsplash.com/photo-1612392062126-2f8e8a8c7e4b?w=600",
      types: [
        { name: "Oddiy", image: "https://images.unsplash.com/photo-1612392062126-2f8e8a8c7e4b?w=600" },
        { name: "Pishloqli", image: "https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=600" },
        { name: "Maxsus", image: "https://images.unsplash.com/photo-1599599810694-b5ac4dd5f5c5?w=600" }
      ]
    },
    {
      name: "Qazili hotdog",
      price: "38 000 so'm",
      image: "https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=600",
      types: [
        { name: "Oddiy qazi", image: "https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=600" },
        { name: "Pishloqli qazi", image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=600" },
        { name: "Maxsus qazi", image: "https://images.unsplash.com/photo-1612392062126-2f8e8a8c7e4b?w=600" }
      ]
    },
    {
      name: "Clasik xod-dog",
      price: "15 000 so'm",
      image: "https://images.unsplash.com/photo-1612392062126-2f8e8a8c7e4b?w=600",
      types: [
        { name: "Kichik", image: "https://images.unsplash.com/photo-1612392062126-2f8e8a8c7e4b?w=600" },
        { name: "Katta", image: "https://images.unsplash.com/photo-1612392062126-2f8e8a8c7e4b?w=600" },
        { name: "Pishloqli", image: "https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=600" }
      ]
    }
  ]

  const fallback = "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"

  // Dastavka buyurtmasi
  const orderFood = (foodName) => {
    setDeliveryOrder(foodName)
    setTime(30 * 60)
  }

  // Taymer
  useEffect(() => {
    if (deliveryOrder === null) return

    const timer = setInterval(() => {
      setTime((oldTime) => {
        if (oldTime <= 1) {
          clearInterval(timer)
          return 0
        }
        return oldTime - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [deliveryOrder])

  // Dastavkani yopish
  const closeDelivery = () => {
    setDeliveryOrder(null)
    setTime(30 * 60)
  }

  return (
    <div className="min-h-screen bg-black p-8">

      <h1 className="text-4xl font-bold text-center mb-10 text-white">
        Menyu 🍔
      </h1>

      {/* ASOSIY MENYU */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

        {foods.map((food, index) => (
          <div
            key={index}
            className="bg-yellow-400 rounded-2xl shadow-md text-center
            w-full h-80 overflow-hidden flex flex-col items-center
            hover:scale-105 transition-all duration-300"
          >
            <img
              src={food.image}
              alt={food.name}
              onError={(e) => {
                e.currentTarget.onerror = null
                e.currentTarget.src = fallback
              }}
              className="w-full h-44 object-cover"
            />

            <h2 className="text-2xl font-bold mt-2">
              {food.name}
            </h2>

            <p className="text-amber-800 font-semibold mt-1">
              {food.price}
            </p>

            <button
              onClick={() => {
                setSelectedFood(food)
                setDeliveryOrder(null)
              }}
              className="bg-orange-500 text-white px-6 py-2 rounded-xl mt-2 hover:bg-orange-600 transition"
            >
              Buyurtma berish
            </button>
          </div>
        ))}

      </div>

      {/* TAOM TURLARI */}
      {selectedFood && (
        <div className="mt-12 bg-white rounded-2xl p-8">

          <h2 className="text-3xl font-bold text-center mb-3">
            {selectedFood.name} turlari
          </h2>

          <p className="text-center text-gray-600 mb-6">
            Jami {selectedFood.types.length} xil turi bor
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

            {selectedFood.types.map((type, index) => (
              <div
                key={index}
                className="bg-yellow-400 rounded-xl overflow-hidden
                text-center hover:scale-105 transition-all duration-300"
              >
                <img
                  src={type.image}
                  alt={type.name}
                  onError={(e) => {
                    e.currentTarget.onerror = null
                    e.currentTarget.src = selectedFood.image
                  }}
                  className="w-full h-48 object-cover"
                />

                <h3 className="text-xl font-bold mt-3">
                  {type.name}
                </h3>

                <p className="mt-2">
                  {selectedFood.price}
                </p>

                <button
                  onClick={() => orderFood(type.name)}
                  className="bg-orange-500 text-white px-6 py-2 rounded-xl mt-3 mb-4 hover:bg-orange-600 transition"
                >
                  Dastavka berish
                </button>

              </div>
            ))}

          </div>

          <div className="text-center">
            <button
              onClick={() => setSelectedFood(null)}
              className="bg-red-500 text-white px-8 py-2 rounded-xl mt-6"
            >
              Yopish
            </button>
          </div>

        </div>
      )}

      {/* DASTAVKA KARTASI */}
      {deliveryOrder !== null && (
        <div className="mt-10 max-w-md mx-auto bg-yellow-400 rounded-2xl p-8 text-center shadow-xl">

          <h2 className="text-3xl font-bold">
            🚚 Dastavka
          </h2>

          <h3 className="text-xl font-semibold mt-4">
            {deliveryOrder}
          </h3>

          <p className="mt-4 text-gray-700">
            Buyurtmangiz yetib kelishiga:
          </p>

          <h1 className="text-5xl font-bold text-orange-600 mt-4">
            {String(Math.floor(time / 60)).padStart(2, '0')}:
            {String(time % 60).padStart(2, '0')}
          </h1>

          {time > 0 ? (
            <p className="mt-4 text-green-700 font-bold">
              Buyurtma tayyorlanmoqda!
            </p>
          ) : (
            <p className="mt-4 text-green-700 font-bold">
              Buyurtmangiz yetib keldi!
            </p>
          )}

          <button
            onClick={closeDelivery}
            className="bg-red-500 text-white px-6 py-2 rounded-xl mt-5 hover:bg-red-600"
          >
            Yopish
          </button>

        </div>
      )}

    </div>
  )
}

export default Page
  