import Grandpa from "./Grandpa";
import "./FamilyTree.css";
import { createContext, useState } from "react";

export const AssetContext = createContext("");

export const MoneyContext = createContext("");

const FamilyTree = () => {
  const [money, setMoney] = useState(0);
  const asset = "diamond";
  const newAsset = "gold";

  return (
    <div className="family-tree">
      <h2>Family Tree</h2>
      <h4>Total Family Money: {money} TK</h4>
      <MoneyContext value={[money, setMoney]}>
        <AssetContext.Provider value={newAsset}>
          <Grandpa asset={asset}></Grandpa>
        </AssetContext.Provider>
      </MoneyContext>
    </div>
  );
};

export default FamilyTree;
