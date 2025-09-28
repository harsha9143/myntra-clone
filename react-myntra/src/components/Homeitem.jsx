import { useSelector } from "react-redux";
import Item from "./Item";

const Homeitem = () => {
  const items = useSelector((store) => store.items);

  return (
    <main style={{ margin: "50px 0px" }}>
      <div className="items-container">
        {items.map((item) => (
          <Item key={item.id} item={item} />
        ))}
      </div>
    </main>
  );
};

export default Homeitem;
