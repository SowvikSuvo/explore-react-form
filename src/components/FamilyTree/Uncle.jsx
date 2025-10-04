import React, { use } from "react";
import Cousin from "./Cousin";
import { MoneyContext } from "./FamilyTree";

const Uncle = () => {
  const [money, setMoney] = use(MoneyContext);
  return (
    <div>
      <h3>Uncle</h3>
      <section className="flex">
        <Cousin name="Rafsan"></Cousin>
        <Cousin name="Japsha"></Cousin>
      </section>
      <button onClick={() => setMoney(money + 5000)}>Add 5000 TK</button>
    </div>
  );
};

export default Uncle;
