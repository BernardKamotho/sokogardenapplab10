import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Getproducts = () => {

  //step 2. Hooks
  const[loading, setLoading] = useState("")
  const[products, setProducts] = useState([])
  const[error, setError] = useState("")

    const navigate = useNavigate()

  // below is the image url
  const img_url = "https://wangui-hsk.alwaysdata.net/static/images/"

  // step 3: function to fetch
  const fetchProducts = async() =>{
    // step 4 
    setLoading("Please wait as we fetch the products...")

    // step 6
    try{
      const response = await axios.get("https://wangui-hsk.alwaysdata.net/api/getproducts")

      // step 7 
      setProducts(response.data.products)

      // step 8
      setLoading("")

      //  console.log("the response is: ", response.data.products)
    }
    catch(error){
      setLoading("")
      // console.log(error)
      setError(error.message)
    }  
  }

 

  // step 5
  useEffect(() => {fetchProducts()}, [])


  return (
    <div className='row'>

      <h3 className="text-center">Available Products</h3>

      <h3 className="text-info"> {loading} </h3>
      <h3 className="text-danger">{error}</h3>

      {/* map the products */}
      {products.map((product) => (
        <div className="col-md-3 justify-content-center mb-4">
        <div className="card shadow ">
          <img src={img_url + product.product_photo} alt="" className='product-img' />

          <h4 className='prodName' >{product.product_name}</h4>

          <p className="prodDesc">{product.product_description.slice(0, 50)}...  </p>

          <h2 className="prodCost">Kes {product.product_cost}</h2>

          <button className='btn btn-outline-info'
          onClick={() => navigate("/makepayment", {state: {product}})}
          >Purchase Now</button>
        </div>
      </div>
      ))}
    </div>
  )
}

export default Getproducts
