import React, { useEffect, useState } from "react";
function Input({
  addProduct,
  editItem,
  setEditItem,
  row,
  search,
  setSearch,
  setSearchTitel,
}) {
  const [valeus, setValeus] = useState({
    title: "",
    price: "",
    taxes: "",
    ads: "",
    discount: "",
    total: "",
    catogory: "",
  });
  const totaal =valeus.price && valeus.taxes ? 
  +valeus.price + +valeus.taxes + +valeus.ads - +valeus.discount :
  "";

  const handlCreat = () => {
    if (!valeus.title.trim() ) {
    alert("Please enter product title and catogery");
    return;
  }else if(!valeus.catogory.trim()){
    alert("Please enter product  catogery");
    return;
  }
    const newproduct = { ...valeus, total: totaal };

    if (editItem) {
      addProduct({ ...newproduct, id: editItem });

      setEditItem(null);

      setValeus({
        title: "",
        price: "",
        taxes: "",
        ads: "",
        discount: "",
        catogory: "",
      });

      return;
    }

    if (valeus.count > 1) {
      for (let i = 0; i < valeus.count; i++) {
        addProduct({ ...newproduct, id: Date.now() + i });
      }
    } else {
      addProduct({ id: Date.now(), ...newproduct });
    }

  
    setValeus({
      title: "",
      price: "",
      taxes: "",
      ads: "",
      discount: "",
      catogory: "",
    });
  };

  const value = totaal > 0;

  useEffect(() => {
    if (editItem !== null) {
      const item = row.find((e) => e.id === editItem);
      setValeus(item);
    }
  }, [editItem]);

  

  return (
    <div className="form">
      <input
        type="text"
        value={valeus.title}
        onChange={(e) => {
          setValeus({ ...valeus, title: e.target.value });
        }}
        placeholder="title "
      />
      <div className="crdus">
        <input
          type="text"
          placeholder="price"
          value={valeus.price}
          onChange={(e) => {
            setValeus({ ...valeus, price: e.target.value });
          }}
        />
        <input
          type="text"
          placeholder="taxes"
          value={valeus.taxes}
          onChange={(e) => {
            setValeus({ ...valeus, taxes: e.target.value });
          }}
        />
        <input
          type="text"
          placeholder="ads"
          value={valeus.ads}
          onChange={(e) => {
            setValeus({ ...valeus, ads: e.target.value });
          }}
        />
        <input
          type="text"
          placeholder="discount"
          value={valeus.discount}
          onChange={(e) => {
            setValeus({ ...valeus, discount: e.target.value });
          }}
        />
        <div
          className="  p-2 mt-2 rounded-sm"
          value={valeus.total}
          style={{ backgroundColor: value ? "green" : "red" }}
        >
          total : {totaal}
        </div>
      </div>
      {editItem === null && (
        <input
          type="text"
          placeholder="count"
          value={valeus.count}
          onChange={(e) => {
            setValeus({ ...valeus, count: +e.target.value });
          }}
        />
      )}

      <input
        type="text"
        placeholder="catogory"
        value={valeus.catogory}
        onChange={(e) => {
          setValeus({ ...valeus, catogory: e.target.value });
        }}
      />
      <button type="submit" className="bg-purple-900" onClick={handlCreat}>
        {editItem !== null ? "Update" : "Create"}
      </button>
      <input
        type="search"
        placeholder="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="search">
        <button
          className="bg-purple-900 ud"
          onClick={() => setSearchTitel("title")}
        >
          search by title
        </button>
        <button
          className="bg-purple-900 ud"
          onClick={() => setSearchTitel("catogory")}
        >
          search by catogory
        </button>
      </div>
    </div>
  );
}

export default Input;
