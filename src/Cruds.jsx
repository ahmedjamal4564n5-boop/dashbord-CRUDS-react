import React, { useEffect, useState } from "react";
import Input from "./componit/Input";
import Table from "./componit/Table";

function Cruds() {
  const [row, setRow] = useState(() => {
    const stored = localStorage.getItem("data");
    return stored ? JSON.parse(stored) : [];
  });

  const [editItem, setEditItem] = useState(null);
  const [search, setSearch] = useState("");
  const [searchtitel, setSearchTitel] = useState("title");

  const startEdit = (item) => {
    setEditItem(item);
  };

  useEffect(() => {
    localStorage.setItem("data", JSON.stringify(row));
  }, [row]);

  const addProduct = (product) => {
    if (editItem !== null) {
      setRow((prev) =>
        prev.map((item) =>
          item.id === editItem ? { ...product, id: editItem } : item,
        ),
      );
      setEditItem(null);
    } else {
      setRow((prev) => [...prev, { ...product, id: Date.now() }]);
    }
  };

  const handlDeleteAll = () => {
    setRow([]);
  };
  const handlDelete = (index) => {
    setRow((prev) => prev.filter((_, e) => e !== index));
  };

  const filterRow = row.filter((item) => {
    if (searchtitel === "title") {
      return item.title.toLowerCase().includes(search.toLowerCase());
    } else if (searchtitel === "catogory") {
      return item.catogory.toLowerCase().includes(search.toLowerCase());
    } else {
      return item.catogory.toLowerCase().includes(search.toLowerCase());
    }
  });
  return (
    <div className="cruds lg:w-7xl">
      <div className="cruds">
        <div className="text">
          <h1>CRUDS</h1>
          <p>cewate read update delete search</p>
        </div>
        <Input
          addProduct={addProduct}
          editItem={editItem}
          row={row}
          search={search}
          setSearch={setSearch}
          setSearchTitel={setSearchTitel}
        />
        {row.length > 0 && (
          <button className="bg-purple-900 ud" onClick={handlDeleteAll}>
            Delete All ({row.length})
          </button>
        )}

        <Table
          product={filterRow}
          ondelete={handlDelete}
          onUpdete={startEdit}
          setEditItem={setEditItem}
          
        />
      </div>
    </div>
  );
}

export default Cruds;
