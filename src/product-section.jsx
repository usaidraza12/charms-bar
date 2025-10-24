
import { useState, useEffect } from "react"
import img1 from "./assets/my1.png"
import img2 from "./assets/my2.png"
import img3 from "./assets/my3.png"
import img4 from "./assets/my4.png"
import img5 from "./assets/my5.png"
import img6 from "./assets/my6.png"

const products = [
  { id: 1, name: "BEATZ", image: img1 },
  { id: 2, name: "DINO", image: img2 },
  { id: 3, name: "DINO", image: img3 },
  { id: 4, name: "DINO", image: img4 },
  { id: 5, name: "DINO", image: img5 },
  { id: 6, name: "DINO", image: img6 },
  { id: 7, name: "DINO", image: img2 },
  { id: 8, name: "DINO", image: img1 },
  { id: 9, name: "DINO", image: img3 },
]

const ProductGrid = ({ onSelectImage }) => {
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [isFix, setIsFix] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 150) {
        setIsFix(true)
      } else {
        setIsFix(false)
      }
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleClick = (product) => {
    setSelectedProduct(product)
  }

  return (
    <div className={`product-grid ${isFix ? "fixed-grid" : ""}`}>
      {products.map((product) => (
        <div
          key={product.id}
          className="product-item"
          onClick={() => {
            handleClick(product)
            onSelectImage(product.image)
          }}
        >
          <img src={product.image || "/placeholder.svg"} alt={product.name} className="product-image" />
          <p>{product.name}</p>
        </div>
      ))}
    </div>
  )
}

export default ProductGrid;