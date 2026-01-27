import React, { useEffect, useState } from "react"
import axios from "axios"
import type { IProduct } from "../interfaces/Product"
import { Link } from "react-router-dom"
import type { ICart } from "../interfaces/ICart"

function Products() {
  const [products, setProducts] = useState<IProduct[]>([])

  useEffect(() => {
    const getAllProducts = async () => {
      try {
        const { data } = await axios.get(`http://localhost:3000/products` )
        setProducts(data)
      } catch (error) {
        console.error("Lỗi khi lấy danh sách sản phẩm:", error)
      } 
      
    }

    getAllProducts()
  }, [])

  const handleAddCart = (product: IProduct) =>{
    const data = localStorage.getItem('carts');
    let carts: ICart[]= [];
    if(data){
      carts = JSON.parse(data);
    }
    const findProduct: ICart|undefined = carts.find(item => item.id == product.id);

    if(findProduct){
      // nếu tồn tại sản phẩm -> count +=1
      findProduct.count += 1;
    } else{
      // nếu không tồn tại -> add {product và thêm count = 1}
      carts.push({
        ...product,
        count: 1
      })
    }
    localStorage.setItem('carts',JSON.stringify(carts)) // OBJECT -> JSON
    alert("Thêm sản phẩm vào giỏi hàng thành công")
  }

  return (
    <div className="container mx-auto px-4">
      <h1 className="text-3xl font-bold mb-6">🛒 Danh sách sản phẩm</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((p) => (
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
            <p className="text-red-500 font-medium mb-2">
              {p.price.toLocaleString()} VNĐ
            </p>

            {/* Buttons */}
            <div className="mt-auto flex gap-2">
              <button
                className="flex-1 bg-green-500 text-white py-2 rounded hover:bg-green-600 transition"
              >
                Mua
              </button>

              {/* <Link
                to={`/products/${p.id}`}
                className="flex-1 text-center border border-blue-500 text-blue-500 py-2 rounded hover:bg-blue-500 hover:text-white transition">
                Chi tiết
              </Link> */}

              <button onClick={()=>{
                    handleAddCart(p)
                  }} className='px-4 py-2 font-bold border-2 rounded-lg border-green-500 text-green-500 hover:bg-green-500 hover:text-white cursor-pointer'>Add cart</button>
                

              
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Products
