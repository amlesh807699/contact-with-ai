import React from "react";

const Home = () => {
  const token = localStorage.getItem("token");

  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      {token ? (
        <h1>Hi, welcome to the Contact Manager with AI Search!</h1>
      ) : (
        <h2>
          Hi, please <strong>register</strong> then <strong>login</strong> to get
          full access to this contact manager.
        </h2>
      )}
    </div>
  );
};

export default Home;
