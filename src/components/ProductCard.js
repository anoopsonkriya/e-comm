import Link from "next/link";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

const ProductCard = ({ product }) => {
  return (
    <Card className="group h-full min-w-0 gap-0 overflow-hidden p-4 transition-all duration-300 hover:shadow-lg">
      {/* Product Image */}
      <div className="h-52 w-full shrink-0 overflow-hidden rounded-xl bg-white">
        <Link
          href={`/products/${product.id}`}
          className="flex h-full w-full items-center justify-center p-4"
        >
          <img
            src={product.image}
            alt={product.title}
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        </Link>
      </div>

      {/* Category and Title */}
      <CardHeader className="gap-2 px-0 pt-4">
        <CardDescription className="text-xs capitalize">
          {product.category}
        </CardDescription>

        <Link href={`/products/${product.id}`}>
          <CardTitle className="min-h-12 line-clamp-2 text-base leading-6">
            {product.title}
          </CardTitle>
        </Link>
      </CardHeader>

      {/* Rating and Description */}
      <CardContent className="px-0 pt-2">
        <div className="flex items-center gap-2 text-sm">
          <span className="font-medium text-amber-600 dark:text-amber-400">
            ★ {product.rating.rate}
          </span>

          <span className="text-muted-foreground">
            ({product.rating.count} reviews)
          </span>
        </div>

        <CardDescription className="mt-3 min-h-10 line-clamp-2 leading-5">
          {product.description}
        </CardDescription>
      </CardContent>

      {/* Price */}
      <CardFooter className="mt-auto px-0 pt-4">
        <p className="text-2xl font-bold">${product.price.toFixed(2)}</p>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
