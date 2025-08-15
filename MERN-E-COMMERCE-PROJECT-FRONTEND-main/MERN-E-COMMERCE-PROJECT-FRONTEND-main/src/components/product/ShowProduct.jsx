import React, { useContext } from "react";
import AppContext from "../../context/AppContext";
import { Link } from "react-router-dom";

const ShowProduct = () => {
  const { products, filteredData, addToCart } = useContext(AppContext);

  return (
    <div
      className="d-flex bg-dark justify-content-center align-items-center bg-light"
      style={{ padding: "20px" }}
    >
      <div className="row g-4 justify-content-center">
        {filteredData?.map((product) => (
          <div
            key={product._id}
            className="col-md-4 d-flex justify-content-center"
          >
            <div
              className="card bg-dark text-light text-center"
              style={{ width: "20rem", border: "2px solid white" }}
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
                    border: "2px solid white",
                 
                  }}
                />
              </Link>
              <div className="card-body">
                <h5 className="card-title">{product.title}</h5>

                <div className="my-3">
                  <button className="btn btn-primary mx-2">
                    {product.price} {"Rs"}
                  </button>

                  <button
                    className="btn btn-warning"
                    onClick={() =>
                      addToCart(
                        product._id,
                        product.title,
                        product.price,
                        1,
                        product.imgSrc
                      )
                    }
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShowProduct;
