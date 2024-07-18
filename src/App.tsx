import { useState } from "react";
import { Provider } from 'react-redux';
import MainContent from "./content/main";
import store from "./utils/store/main"
import "./global/styles/globalstyle.css"
import 'bootstrap/dist/css/bootstrap.min.css';

import './App.css'

function App() {
  const [count, setCount] = useState(0);
  return (
    <Provider store={store}>
      <MainContent />
    </Provider>
  );
}

export default App;
