function Table({ product , ondelete  , setEditItem}) {


  return (
    <div>
      <table className="w-7xl text-white mt-3">
        <thead className={"uppercase"}>
          <th>ID</th>
          <th>title</th>
          <th>price</th>
          <th>taxes</th>
          <th>ads</th>
          <th>discount</th>
          <th>total</th>
          <th>catogory</th>
          <th>update</th>
          <th>delete</th>
        </thead>
        <tbody>
          {product.map((e, i) => (
            <tr className="text-center" key={i}>
              <td>{i + 1}</td>
              <td>{e.title}</td>
              <td>{e.price}</td>
              <td>{e.taxes}</td>
              <td>{e.ads}</td>
              <td>{e.discount}</td>
              <td>{e.total}</td>
              <td>{e.catogory}</td>
              <td>
                <button className="bg-purple-900 " onClick={() =>  setEditItem(e.id)}>update</button>
              </td>
              <td>
                <button className="bg-purple-900" onClick={() => ondelete(i)}>delete</button>
              </td>
            </tr>
          ))}
        
        </tbody>
      </table>
    </div>
  );
}

export default Table;
