import React from 'react'
import { categories } from './CategoriesData'

const Categories = () => {
    return (
        <div>
            <h1 className='text-3xl  font-bold text-gray-900 mb-5'>Shop by Categories </h1>
            <div className='flex items-center gap-3 justify-between p-5'>
                {
                    categories.map((categorie,index) => (
                        <div key={index+1} className="card w-40 bg-base-100 card-xl shadow-sm rounded-lg ">
                            <img src={categorie.image} alt="categories" className='rounded-tl-lg rounded-tr-lg h-[100px]' />
                            <div className="p-4">
                                <h2 className=" text-sm text-[#1b1b1b] text-center font-medium">{categorie.name}</h2>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default Categories
