import { useDispatch, useSelector } from "react-redux";
import { bagActions } from "../store/app";
import { IoIosAddCircle } from "react-icons/io";
import { MdDelete } from "react-icons/md";

const Item = ({ item }) => {
  const bagItems = useSelector((store) => store.bag);
  const dispatch = useDispatch();
  const handleAddToBag = (id) => {
    dispatch(bagActions.addToBag(id));
  };

  const handleRemove = (id) => {
    dispatch(bagActions.removeFromBag(id));
  };

  return (
    <center>
      <div className="item-container">
        <img className="item-image" src={item.image} alt="item image" />
        <div className="rating">
          {item.rating.stars} ⭐ | {item.rating.count}
        </div>
        <div className="company-name">{item.company}</div>
        <div className="item-name">{item.item_name}</div>
        <div className="price">
          <span className="current-price">Rs {item.current_price}</span>
          <span className="original-price">Rs {item.original_price}</span>
          <span className="discount">({item.discount_percentage}% OFF)</span>
        </div>
        {!bagItems.includes(item.id) ? (
          <button
            className="btn btn-success btn-add-bag"
            onClick={() => handleAddToBag(item.id)}
          >
            <IoIosAddCircle />
            Add to Bag
          </button>
        ) : (
          <button
            className="btn btn-danger btn-add-bag"
            onClick={() => handleRemove(item.id)}
          >
            <MdDelete />
            Remove from Bag
          </button>
        )}
      </div>
    </center>
  );
};

export default Item;
