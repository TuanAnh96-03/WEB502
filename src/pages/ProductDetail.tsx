import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import type { IProduct } from '../interfaces/Product';
import axios from 'axios';

function ProductDetail() {
    const {id} = useParams();
    const [product, setProduct] = useState<IProduct>()

    useEffect(()=>{
      const getProductById = async ()=>{
        try{
          if(!id)
            return;

          const {data} = await axios.get(`http://localhost:3000/products/${id}`)
          if(data){
            setProduct(data)
          }
        }
        catch(error){

        }
      }
      getProductById()
    },[id])

  return (
  <>
    {product && (
      <div className="max-w-4xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      <img
        src={product.image}
        alt={product.name}
        className="w-full rounded"
      />

      <div>
        <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
        <p className="text-red-500 text-xl mb-2">
          {product.price.toLocaleString()} VNĐ
        </p>
        <p className="mb-2">Đánh giá: ⭐ {product.rating}</p>
        <p>Số lượng còn: {product.quantity}</p>

        <div className="mt-4 flex gap-4">
          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Mua ngay
          </button>
          <button className="border px-4 py-2 rounded">
            Quay lại
          </button>
        </div>
      </div>
    </div>
    )}
  </>
  )
}

export default ProductDetail
