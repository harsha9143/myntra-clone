import { useSelector } from "react-redux";
import BagItem from "./BagItem";
import BagSummary from "./BagSummary";
import EmptyCart from "./EmptyCart";
const Bag = () => {
  const bagItems = useSelector((store) => store.bag);
  const allItems = useSelector((store) => store.items);
  const items = allItems.filter((item) => bagItems.includes(item.id));

  return (
    <main style={{ margin: "50px 0px" }}>
      <div className="bag-page">
        <div className="bag-items-container">
          {items.length === 0 && <EmptyCart />}
          {items.map((item) => (
            <BagItem item={item} key={item.id} />
          ))}
        </div>
        <BagSummary />
      </div>
    </main>
  );
};

export default Bag;
