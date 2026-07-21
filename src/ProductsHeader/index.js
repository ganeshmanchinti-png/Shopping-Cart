import "./index.css";
import { MdSort } from "react-icons/md";

const ProductsHeader = (props) => {
  const { activeOptionId, sortbyOptions, onChangeoptionName } = props;

  const onChangeoption = (event) => {
    onChangeoptionName(event.target.value);
  };

  return (
    <div className="products-header">
      <h1 className="some">ALL PRODUCTS</h1>
      <div className="sort-container">
        <MdSort className="sort-icon" />
        <select
          value={activeOptionId}
          className="seleting"
          onChange={onChangeoption}
        >
          {sortbyOptions.map((eachItem) => (
            <option
              className="optionname"
              key={eachItem.optionId}
              value={eachItem.optionId}
            >
              {" "}
              {eachItem.displayText}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default ProductsHeader;
