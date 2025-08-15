import React, { useContext, useEffect, useState } from "react";
import AppContext from "../../context/AppContext";
import { Link, useParams } from "react-router-dom";

const SearchProduct = ({  }) => {
  const { products } = useContext(AppContext);
  const [searchProduct, setSearchProduct] = useState([]);
  const {term} = useParams();

  useEffect(() => {
    setSearchProduct(
      products.filter(
        (data) => data?.title?.toLowerCase().includes(term.toLowerCase())
      )
    );
  }, [term, products]);

  return (
    <>
      <div className="container text-center">
        <div
          className="d-flex bg-dark justify-content-center align-items-center min-vh-100 bg-light"
          style={{ padding: "20px"}}
        >
          <div className="row g-4 justify-content-center">
            {searchProduct?.map((product) => (
              <div
                key={product._id}
                className="col-md-4 d-flex justify-content-center"
              >
                <div
                  className="card bg-dark text-light text-center"
                  style={{ width: "18rem", border: "2px solid white" }}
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

export default SearchProduct;
