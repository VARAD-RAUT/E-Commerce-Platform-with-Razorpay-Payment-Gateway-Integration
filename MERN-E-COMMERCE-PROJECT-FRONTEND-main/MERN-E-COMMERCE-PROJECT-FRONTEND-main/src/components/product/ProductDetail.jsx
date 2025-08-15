import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import RelatedProduct from "./RelatedProduct";

const ProductDetail = () => {
  const [product, setProduct] = useState([]);

  const { id } = useParams();

  const url = "http://localhost:1400/api";
  useEffect(() => {
    const fetchProduct = async () => {
      const api = await axios.get(`${url}/product/${id}`, {
        headers: {
          "Content-Type": "Application/json",
        },
        withCredentials: true,
      });

      //   console.log(api.data.product);
      setProduct(api.data.product);

      //   setProducts(api.data.products);
    };

    fetchProduct();
  }, [id]);

  return (
    <>
      <div
        className="container text-center my-5"
        style={{
          maxWidth: "1100px",
          width: "100%",
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
          border: "2px solid white",
          padding: "20px",
          borderRadius: "10px",
        }}
      >
        <div className="left">
          <img
            src={product.imgSrc}
            alt=""
            style={{
              width: "250px",
              height: "250px",
              borderRadius: "10px",
              border: "2px solid red",
            }}
          />
        </div>
        <div className="my-3">
          <h1>{product?.title}</h1>
          <p>{product?.description}</p>
          <h1>
            {product?.price} {"Rs"}
          </h1>
          {/* <h3>{product?.category}</h3> */}
          <div>
            <button
              className="btn btn-danger mx-3"
              style={{ fontWeight: "bold" }}
            >
              Buy Now
            </button>
            <button className="btn btn-warning" style={{ fontWeight: "bold" }}>
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      <RelatedProduct category={product.category} />
    </>
  );
};

export default ProductDetail;
