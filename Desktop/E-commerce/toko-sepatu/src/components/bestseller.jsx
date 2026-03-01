
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts } from "../utils/api";

function numberWithCommas(x) {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

const Bestseller = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts().then(data => setProducts(data));
  }, []);

  const masukKeranjang = (menu) => {
    // Implementasi keranjang di sini
    alert(`Masuk keranjang: ${menu.nama}`);
  };

    return (
      <div className="bg-white">
        <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">Produk Terlaris Minggu Ini</h2>

          <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
            {products.map((product) => (
              <Link key={product.id} to={`/product/${product.id}`} className="group relative hover:no-underline">
                <img
                  alt={product.nama}
                  src={
                    product.gambar.startsWith('http')
                      ? product.gambar
                      : `/assets/images/${product.brand.toLowerCase()}/${product.gambar}`
                  }
                  className="aspect-square w-full rounded-md bg-gray-200 object-cover group-hover:opacity-75 lg:aspect-auto lg:h-80"
                />
                <div className="mt-4">
                  <h3 className="text-base text-gray-700 font-medium">
                    {product.nama}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">Rp. {numberWithCommas(product.harga)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
};

export default Bestseller;