import React from 'react'
import { products } from '../Product/ProductData'

const BestSelling = () => {
  return (
     <div >
                <h1 className='text-3xl  font-bold text-gray-900 mb-5'>Best Selling <span className='float-right text-sm font-medium underline '>More Products  &rarr; </span></h1>
                <div className='flex gap-6 flex-wrap items-center justify-center'>
                {
                    products.map((product, index) => (
                        <div className="p-5 bg-base-100 w-80 shadow-sm" key={index+1}>
                            <figure>
                                <img
                                    src={product.image}
                                    alt="Shoes" 
                                    height={"120px"}
                                    />
                            </figure>
                            <div className='p-2'>
                                <h2 className='font-semibold text-lg pb-3'>{product.name.slice(0,35)+"..."}</h2>
                                <span className='font-semibold text-lg flex gap-1'>
                                <img src={"https://cdn-icons-png.flaticon.com/512/1828/1828884.png"} className='h-3 w-3'/>
                                <img src={"https://cdn-icons-png.flaticon.com/512/1828/1828884.png"} className='h-3 w-3'/>
                                <img src={"https://cdn-icons-png.flaticon.com/512/1828/1828884.png"} className='h-3 w-3'/>
                                <img src={"https://cdn-icons-png.flaticon.com/512/1828/1828884.png"} className='h-3 w-3'/>
                                <img src={"https://cdn-icons-png.flaticon.com/512/1828/1828884.png"} className='h-3 w-3'/>
                                </span>
                                <h5 className='text-blue-700 font-bold pt-3 text-lg'>${product.price} <span className='pl-4 text-gray-400 line-through font-medium'>$1000.00</span></h5>
                            </div>
                        </div>
                    ))
                }
                </div>
            </div>
  )
}

export default BestSelling
