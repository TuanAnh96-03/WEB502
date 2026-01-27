import React, { useEffect, useState } from "react"
import axios from "axios"
import type { IProduct } from "../interfaces/Product"

function Home() {
  const [products, setProducts] = useState<IProduct[]>([])

  useEffect(() => {
    const getAllProducts = async () => {
      try {
        const { data } = await axios.get(`http://localhost:3000/products`)
        setProducts(data)
      } catch (error) {
        console.error("Lỗi khi lấy dữ liệu sản phẩm:", error)
      }
    }

    getAllProducts()
  }, [])

  // 4 sản phẩm đánh giá cao nhất (giảm dần b-a)
  const topRating = [...products]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4)

  // 4 sản phẩm đắt nhất (giảm dần b-a)
  const topPrice = [...products]
    .sort((a, b) => b.price - a.price)
    .slice(0, 4)

  // 4 sản phẩm số lượng ít nhất (tăng dần a-b)
  const lowQuantity = [...products]
    .sort((a, b) => a.quantity - b.quantity)
    .slice(0, 4)

  const renderProducts = (list: IProduct[]) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-10">
      {list.map((p) => (
        <div
          key={p.id}
          className="border rounded-lg p-4 bg-white shadow hover:shadow-lg transition flex flex-col"
        >
          <img
            src={p.image}
            alt={p.name}
            className="w-full h-44 object-cover rounded mb-3 transition-transform hover:scale-105"
          />

          <h3 className="font-semibold text-lg">{p.name}</h3>
          <p className="text-yellow-500">⭐ {p.rating}</p>
          <p className="text-red-500 font-medium mb-3">
            {p.price.toLocaleString()} VNĐ
          </p>

          {/* Buttons */}
          <div className="mt-auto flex gap-2">
            <button className="flex-1 bg-green-500 text-white py-2 rounded hover:bg-green-600 transition">
              Mua
            </button>

            <button className="flex-1 border border-blue-500 text-blue-500 py-2 rounded hover:bg-blue-500 hover:text-white transition">
              Chi tiết
            </button>
          </div>
        </div>
      ))}
    </div>
  )

  return (
    <div className="container mx-auto px-4">
      <h2 className="text-2xl font-bold mb-4">⭐ Đánh giá cao nhất</h2>
      {renderProducts(topRating)}

      <h2 className="text-2xl font-bold mb-4">💰 Giá cao nhất</h2>
      {renderProducts(topPrice)}

      <h2 className="text-2xl font-bold mb-4">⚠️ Số lượng ít nhất</h2>
      {renderProducts(lowQuantity)}
    </div>
  )
}

export default Home
