import Link from "next/link";
import Image from "next/image";
import Stars from "./Stars";
import type { Product } from "../data/products";

// The card takes one typed product as a prop. TypeScript checks every field.
export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.id}`} className="card">
      <div className="card-art">
        {product.badge && <span className="card-badge">{product.badge}</span>}
        <Image
          src={product.image}
          alt={product.name}
          width={460}
          height={345}
          className="card-img"
          sizes="(max-width: 560px) 100vw, 230px"
        />
      </div>
      <div className="card-body">
        <span className="card-category">{product.category}</span>
        <h2 className="card-name">{product.name}</h2>
        <p className="card-tagline">{product.tagline}</p>
        <Stars rating={product.rating} />
        <div className="card-foot">
          <span className="card-price">${product.price}</span>
          <span className="card-cta">View →</span>
        </div>
      </div>
    </Link>
  );
}
// The card is a link to the product page. It uses the product id to create the URL. The card displays the product image,
//  name, category, tagline, rating, and price. It also displays a badge if the product has one. The card is styled with CSS classes defined in the global stylesheet.
// The card uses the Next.js Image component to optimize the image loading. It also uses the Next.js Link component to create a client-side transition to the product page.