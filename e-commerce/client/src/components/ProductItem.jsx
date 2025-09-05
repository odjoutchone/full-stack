import React, { useContext } from "react";
import { Button, Card, Badge } from "react-bootstrap";
import { CartContext } from "../context/CartContext";

const ProductItem = ({ image, name, price, _id, category }) => {
  const { addToCart } = useContext(CartContext);

  return (
    
      <Card style={{ height:"100%", boxShadow:"0 3px 6px black", textAlign:"center" }}>
      <Card.Img
        variant="top"
        src={image}
        style={{
          height: "300px",
          width: "300px",
          objectFit: "contain",
          margin: "0 auto", // centers the image
          padding:"1.5rem",
          
        }}
      />
      <Card.Body>
        <Card.Title className="d-flex justify-content-between align-items-center">
          {name}
          {category && (
            <Badge bg="info" style={{ fontSize: "0.8rem" }}>
              {category}
            </Badge>
          )}
        </Card.Title>
        <Card.Text>${price}</Card.Text>
        <Button
        style={{position:"absolute",bottom:"0", right:"10px",marginBottom:"8px"}}
          variant="success"
          onClick={() => addToCart({ image, name, price, _id })}
        >
          Add to Cart
        </Button>
      </Card.Body>
    </Card>
  );
};

export default ProductItem;
