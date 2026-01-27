import { useEffect, useMemo, useState } from 'react'
import type { ICart } from '../interfaces/ICart'

function Cart() {

  const [carts, setCarts] = useState<ICart[]>([])

  useEffect(() => {
    const data = localStorage.getItem('carts')
    if (data)
      setCarts(JSON.parse(data))
  }, [])

  const handleDelete = (id: string) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa")) {
      setCarts((prev: ICart[]) => {
        const newCarts = prev.filter(item => item.id != id);
        localStorage.setItem('carts', JSON.stringify(newCarts)); 
        return newCarts; 
      })
    }
  }

  const total = useMemo(() => {
    let totalPrice = 0;
    carts.forEach((item) => {
      totalPrice += item.count * item.price
    })
    return totalPrice;
  }, [carts])

  const handleDeleteAll = () => {
    if (window.confirm("Bạn có chắc chắn muốn xóa ?")) {
      setCarts([])
      localStorage.removeItem('carts')
    }
  }

  return (
    <div>
      <h1 className='text-xl text-center my-6'>Danh sách sản phẩm trong giỏ hàng</h1>

      <table className="min-w-full text-base text-left">
        <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
          <tr>
            <th className="px-4 py-2">STT</th>
            <th className="px-4 py-2">Tên sản phẩm</th>
            <th className="px-4 py-2">Hình ảnh</th>
            <th className="px-4 py-2">Số lượng</th>
            <th className="px-4 py-2">Đơn giá</th>
            <th className="px-4 py-2 text-center"></th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {carts && carts.map((item: ICart, index: number) => {
            return (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-4 py-2 font-medium">{index + 1}</td>
                <td className="px-4 py-2">{item.name}</td>
                <td className="px-4 py-2">
                  <img src={item.image} className='h-[50px]' alt="ảnh lỗi" />
                </td>
                <td className="px-4 py-2">{item.count}</td>
                <td className="px-4 py-2">{item.price}</td>
                <td className="px-4 py-2 text-center space-x-2">
                  <button 
                    onClick={() => { handleDelete(item.id) }} 
                    className="px-2 py-1 text-base text-red-600 hover:underline">
                    Xóa
                  </button>
                </td>
              </tr>
            )
          })}
        </tbody>
        <tfoot className="divide-y">
          <tr className="hover:bg-gray-50">
            <td className="px-4 py-2 font-medium" colSpan={3}>Tổng tiền</td>
            <td className="px-4 py-2 text-right" colSpan={2}>{total} vnđ</td>
            <td className="px-4 py-2 text-center space-x-2">
              <button 
                onClick={handleDeleteAll} 
                className="px-2 py-1 text-base text-red-600 hover:underline">
                Xóa tất cả
              </button>
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  )
}

export default Cart