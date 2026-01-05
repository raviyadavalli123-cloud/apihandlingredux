import React, { useEffect, useState } from "react";
import {
  addProduct,
  deleteProductData,
  editProductData,
  fetchProducts,
} from "../redux/product/productThunkApi";
import { useDispatch, useSelector } from "react-redux";
import { updateSingleProduct } from "../redux/product/productApiSlice";

const ApiDataDisplaying = () => {
  let [productDetails, setProductDetails] = useState({
    productName: "",
    price: "",
    description: "",
    quantity: "",
  });
  let { productName, price, quantity, description } = productDetails;

  let singleProduct = useSelector(
    (state) => state.productApiStore.singleProduct
  );

  let isEdit = useSelector((state) => state.productApiStore.isEdit);
  let dispatch = useDispatch();
  let productsData = useSelector((state) => state.productApiStore.productsList);

  let handleChange = (e) => {
    let { name, value } = e.target;
    setProductDetails({ ...productDetails, [name]: value });
  };

  let handleSubmit = (e) => {
    e.preventDefault();
    if (isEdit) {
      dispatch(
        editProductData({ id: singleProduct.id, product: productDetails })
      );
    } else {
      dispatch(addProduct(productDetails));
    }
    console.log("Form Submitted");
    setProductDetails({
      productName: "",
      price: "",
      description: "",
      quantity: "",
    });
  };
  
  useEffect(() => {
    dispatch(fetchProducts());
  }, []);

  useEffect(() => {
    singleProduct &&
      setProductDetails({
        productName: singleProduct.productName,
        price: singleProduct.price,
        description: singleProduct.description,
        quantity: singleProduct.quantity,
      });
  }, [singleProduct]);

  return (
    <div className="min-h-screen py-8 px-4" style={{
      background: 'linear-gradient(135deg, #10b981 0%, #059669 50%, #047857 100%)'
    }}>
      <div className="max-w-6xl mx-auto">
        {/* Form Section - Centered Container */}
        <div className="max-w-3xl mx-auto mb-8">
          <div className="bg-white bg-opacity-95 rounded-2xl shadow-2xl p-6 md:p-8 backdrop-blur-sm">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center" style={{
              background: 'linear-gradient(135deg, #10b981 0%, #059669 50%, #047857 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              {isEdit ? "Edit Product" : "Add New Product"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-4">
                <aside className="flex flex-col">
                  <label className="text-sm font-semibold text-gray-700 mb-2">
                    Product Name
                  </label>
                  <input
                    type="text"
                    name="productName"
                    value={productName}
                    onChange={handleChange}
                    className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 outline-none transition-all duration-300"
                    placeholder="Enter product name"
                    required
                  />
                </aside>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <aside className="flex flex-col">
                    <label className="text-sm font-semibold text-gray-700 mb-2">
                      Price
                    </label>
                    <input
                      type="text"
                      name="price"
                      value={price}
                      onChange={handleChange}
                      className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 outline-none transition-all duration-300"
                      placeholder="Enter price"
                      required
                    />
                  </aside>

                  <aside className="flex flex-col">
                    <label className="text-sm font-semibold text-gray-700 mb-2">
                      Quantity
                    </label>
                    <input
                      type="text"
                      name="quantity"
                      value={quantity}
                      onChange={handleChange}
                      className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 outline-none transition-all duration-300"
                      placeholder="Enter quantity"
                      required
                    />
                  </aside>
                </div>

                <aside className="flex flex-col">
                  <label className="text-sm font-semibold text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={description}
                    onChange={handleChange}
                    rows="3"
                    className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 outline-none transition-all duration-300 resize-none"
                    placeholder="Enter product description"
                    required
                  />
                </aside>
              </div>

              <aside className="pt-2 flex justify-center">
                <button
                  type="submit"
                  className="w-full md:w-auto px-10 py-3 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300"
                  style={{
                    background: 'linear-gradient(135deg, #10b981 0%, #059669 50%, #047857 100%)'
                  }}
                >
                  {isEdit ? "Update Product" : "Add Product"}
                </button>
              </aside>
            </form>
          </div>
        </div>

        {/* Products List Section */}
        <div className="bg-white bg-opacity-95 rounded-2xl shadow-2xl p-8 backdrop-blur-sm">
          <h1 className="text-4xl font-bold mb-8" style={{
            background: 'linear-gradient(135deg, #10b981 0%, #059669 50%, #047857 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            Products
          </h1>

          <section className="space-y-4">
            {productsData?.map((product) => {
              return (
                <article
                  key={product.id}
                  className="bg-white border-2 border-emerald-100 rounded-xl p-5 hover:shadow-2xl transition-all duration-300 flex items-center justify-between gap-4"
                  style={{
                    borderImage: 'linear-gradient(135deg, #10b981, #059669, #047857) 1'
                  }}
                >
                  <div className="flex items-center gap-6 flex-1">
                    <div className="min-w-0 flex-1">
                      <p className="text-lg font-bold text-gray-800 truncate mb-1">
                        {product.productName}
                      </p>
                      <p className="text-sm text-gray-500 truncate">
                        {product.description}
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm">
                      <div className="text-center px-3 py-2 bg-emerald-50 rounded-lg">
                        <span className="font-semibold text-emerald-700 block">Price</span>
                        <span className="text-gray-800 font-bold">${product.price}</span>
                      </div>
                      <div className="text-center px-3 py-2 bg-emerald-50 rounded-lg">
                        <span className="font-semibold text-emerald-700 block">Qty</span>
                        <span className="text-gray-800 font-bold">{product.quantity}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => dispatch(updateSingleProduct(product.id))}
                      className="px-5 py-2.5 text-white text-sm font-semibold rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
                      style={{
                        background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                      }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => dispatch(deleteProductData(product.id))}
                      className="px-5 py-2.5 bg-red-500 text-white text-sm font-semibold rounded-lg shadow-md hover:bg-red-600 hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
                    >
                      Delete
                    </button>
                  </div>
                </article>
              );
            })}
          </section>

          {productsData?.length === 0 && (
            <div className="text-center py-12">
              <p className="text-xl text-gray-500 mb-2">No products available</p>
              <p className="text-gray-400">Add your first product using the form above!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ApiDataDisplaying;