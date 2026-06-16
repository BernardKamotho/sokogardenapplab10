import React, { useState } from 'react'

const Addproducts = () => {
  // step 1: Declare your hooks
  const[product_name, setProductName] = useState("")
  const[product_description, setProductDescription] = useState("")
  const[product_cost, setProductCost] = useState("")
  const[product_photo, setProductPhoto] = useState("")


  return (
    <div className='row justify-content-center mt-4'>
       <div className='col-md-6 p-4 card shadow'>
          <h2>Add Product</h2>

          <form action="">

            {/* step 2: Test the hooks */}

            <input type="text"
            placeholder='Enter the name of the product'
            value={product_name}
            onChange={(e) => setProductName(e.target.value)}
            className='form-control'
            required /> <br />

            {/* {product_name} */}

            <input type="text"
            placeholder='Enter product description'
            className='form-control'
            value={product_description}
            onChange={(e) => setProductDescription(e.target.value)}
            required /> <br />

            {/* {product_description} */}

            <input type="number"
            placeholder='Enter the price of the product'
            className='form-control'
            value={product_cost}
            onChange={(e) => setProductCost(e.target.value)}
            required /> <br />

            {/* {product_cost} */}
            
            <label >Product Photo</label>
            <input type="file"
            accept='image/*'
            onChange={(e) => setProductPhoto(e.target.files[0])}
            className='form-control' /> <br />

            <input type="submit"
            value="Add Product"
            className='btn btn-info' />
          </form>
       </div>
    </div>
  )
}

export default Addproducts
