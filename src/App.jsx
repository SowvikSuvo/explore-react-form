import "./App.css";
import ControlledField from "./components/ControlledField/ControlledField";
import FamilyTree from "./components/FamilyTree/FamilyTree";
import FormAction from "./components/FormAction/FormAction";
import HookForm from "./components/HookForm/HookForm";
import ProductManagement from "./components/ProductManagement/ProductManagement";
import SimpleForm from "./components/SimpleForm/SimpleForm";
import UnControlledField from "./components/UnControlledField/UnControlledField";

function App() {
  return (
    <>
      <h1>Explore React Form</h1>
      <SimpleForm></SimpleForm>
      <br />
      <FormAction></FormAction>
      <br />
      <ControlledField></ControlledField>
      <br />
      <UnControlledField></UnControlledField> <br />
      <HookForm></HookForm> <br />
      <ProductManagement></ProductManagement> <br />
      <FamilyTree></FamilyTree>
    </>
  );
}

export default App;
