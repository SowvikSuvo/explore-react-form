import React from "react";
import useInputField from "../../hooks/useInputField";

const HookForm = () => {
  const [name, nameOnChange] = useInputField("");
  const [email, emailOnChange] = useInputField("");
  const [password, passwordOnChange] = useInputField("");
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submit", name, email, password);
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          defaultValue={name}
          onChange={nameOnChange}
          type="text"
        />
        <br />
        <input
          type="email"
          placeholder="Email"
          defaultValue={email}
          onChange={emailOnChange}
          required
        />
        <br />
        <input
          type="password"
          name="password"
          defaultValue={password}
          onChange={passwordOnChange}
          placeholder="Password"
          required
        />
        <br />
        <input type="submit" value="Submit" />
      </form>
    </div>
  );
};

export default HookForm;
