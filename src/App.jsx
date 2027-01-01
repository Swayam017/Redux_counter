import { useSelector } from "react-redux";

import Header from "./components/Header";
import Auth from "./components/Auth";
import Counter from "./components/Counter";

function App() {
  const isAuthenticated = useSelector(
    (state) => state.auth.isAuthenticated
  );

  return (
    <div className="app">

      <Header />

      {isAuthenticated ? (
        <Counter />
      ) : (
        <Auth />
      )}

    </div>
  );
}

export default App;