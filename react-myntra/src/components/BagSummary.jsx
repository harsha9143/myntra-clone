import { useSelector } from "react-redux";

const BagSummary = () => {
  const bagItems = useSelector((store) => store.bag);
  const allItems = useSelector((store) => store.items);
  const items = allItems.filter((item) => bagItems.includes(item.id));

  const totalItem = items.length;
  const totalMRP = items.reduce((acc, item) => item.original_price + acc, 0);
  const totalDiscount = items.reduce(
    (acc, item) => item.discount_percentage + acc,
    0
  );
  const finalPayment = items.reduce((acc, item) => item.current_price + acc, 0);

  return (
    <div className="bag-summary">
      <div className="bag-details-container">
        <div className="price-header">PRICE DETAILS ({totalItem} Items) </div>
        <div className="price-item">
          <span className="price-item-tag">Total MRP</span>
          <span className="price-item-value">₹{totalMRP}</span>
        </div>
        <div className="price-item">
          <span className="price-item-tag">Discount on MRP</span>
          <span className="price-item-value priceDetail-base-discount">
            -₹{totalDiscount}
          </span>
        </div>
        <div className="price-item">
          <span className="price-item-tag">Convenience Fee</span>
          <span className="price-item-value">
            ₹{finalPayment >= 999 || finalPayment === 0 ? "0" : "99"}
          </span>
        </div>
        <hr />
        <div className="price-footer">
          <span className="price-item-tag">Total Amount</span>
          <span className="price-item-value">
            ₹
            {finalPayment >= 999 || finalPayment === 0
              ? finalPayment
              : finalPayment + 99}
          </span>
        </div>
      </div>
      <button className="btn-place-order">
        <div className="css-xjhrni">PLACE ORDER</div>
      </button>
      <p style={{ fontSize: "15px", margin: "30px" }}>
        free delivery on items above ₹999
      </p>
    </div>
  );
};

export default BagSummary;
