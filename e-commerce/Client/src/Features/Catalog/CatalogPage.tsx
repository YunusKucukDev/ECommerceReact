
import { useEffect } from 'react';

import ProductList from './ProductList'
import { fetchProducts, selectAllProduct } from './CatalogSlice';
import { useAppDispacth, useAppSelector } from '../../Store/Store';


function CatalogPage() {
const products = useAppSelector(selectAllProduct)
const dispacth = useAppDispacth();

useEffect(()=>{
  dispacth(fetchProducts())
},[])

      
  return (
    <ProductList products={products}></ProductList>
  )
}

export default CatalogPage