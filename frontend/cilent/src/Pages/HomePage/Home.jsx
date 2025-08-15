import React from 'react'
import Carousel from '../../Components/Carousel/Carousel'
import CategoryCard from '../../Components/CategoryCard/CategoryCard'
import axios from 'axios'
import { useEffect,useState }  from 'react'
import ProductCard from '../../Components/ProductCard';
import beautyImg from '../../assets/beauty.png';
import foodImg from '../../assets/food.webp';
import electronicsImg from '../../assets/electronics.png';
import phoneImg from '../../assets/phone.jpg';
function Home() {
  const [storeProducts, setStoreProducts] = useState([]);
  useEffect(() => {
    async function getProducts() {
      // let k=await axios.get('https://dummyjson.com/products');
      let k = await axios.get('https://dummyjson.com/products?limit=50');
      console.log(k.data.products);
      setStoreProducts(k.data.products);

    }

    getProducts();
  }, []);

  return (
    <>
      <Carousel />
      <div >
      <h2>Categories</h2>
      <div className='d-flex justify-content-start column-gap-3' >
      <CategoryCard imageSrc={beautyImg} categoryName={'Beauty'}/>
      <CategoryCard imageSrc={foodImg} categoryName={'Food'}/>
      <CategoryCard imageSrc={electronicsImg} categoryName={'Electronics'}/>
      <CategoryCard imageSrc={phoneImg} categoryName={'Phones'}/>
       </div>  
      </div>
       <div>
        <h2>Products</h2>
        <div className='d-flex justify-content-start flex-wrap column-gap-3'>
        {storeProducts && storeProducts.length>1&&storeProducts.map(product => {
          return <ProductCard product={product}/>
        })}
       </div>
      </div>

    </>
  )
}

export default Home