import React, { use } from "react";
import Cousin from "./Cousin";
import { MoneyContext } from "./FamilyTree";

const Aunt = ({ asset }) => {
  const [money, setMoney] = use(MoneyContext);
  return (
    <div>
      <h3>Aunt</h3>
      <section className="flex">
        <Cousin asset={asset} name="Tampa"></Cousin>
        <Cousin name="Xo Xo"></Cousin>
      </section>
      <button onClick={() => setMoney(money + 3000)}>Add 3000 TK</button>
    </div>
  );
};

export default Aunt;
