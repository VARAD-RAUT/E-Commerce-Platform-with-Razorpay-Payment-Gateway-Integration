import React, { useContext, useEffect, useState } from "react";
import AppContext from "../../context/AppContext";
import { Link } from "react-router-dom";

const RelatedProduct = ({ category }) => {
  const { products } = useContext(AppContext);
  const [relatedProduct, setRelatedProduct] = useState([]);

  useEffect(() => {
    setRelatedProduct(
      products.filter(
        (data) => data?.category?.toLowerCase() == category?.toLowerCase()
      )
    );
  }, [category, products]);

  return (
    <>
      <div className="container text-center">
        <h1>Related Products</h1>
        <div
          className="d-flex bg-dark justify-content-center align-items-center bg-light"
          style={{ padding: "20px" }}
        >
          <div className="row g-4 justify-content-center">
            {relatedProduct?.map((product) => (
              <div
                key={product._id}
                className="col-md-4 d-flex justify-content-center align-items-center"
              >
                <div
                  className="card bg-dark text-light text-center"
                  style={{ width: "60rem", border: "2px solid white" }}
                >
                  <Link
                    to={`/product/${product._id}`}
                    className="d-flex justify-content-center align-items-center p-3"
                  >
                    <img
                      src={product.imgSrc}
                      className="card-img-top"
                      alt={product.title}
                      style={{
                        width: "200px",
                        height: "200px",
                        borderRadius: "10px",
                        border: "2px solid red",
                        objectFit: "cover",
                      }}
                    />
                  </Link>
                  <div className="card-body">
                    <h5 className="card-title">{product.title}</h5>
                    <p className="card-text">
                     
                    </p>

                    <div className="my-3">
                      <button className="btn btn-primary mx-2">
                        {product.price} {"Rs"}
                      </button>

                      <button className="btn btn-warning">Add to Cart</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default RelatedProduct;
