import { createContext, useState } from "react";


export const AppContext = createContext();

function AppContextProvider({ children }) {
  const [user, setUser] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  
  const state = {
    user,
    showLogin,
  };

  const actions = {
    setUser,
    setShowLogin,
  };

  return (
    <AppContext.Provider value={{ state, actions }}>
      {children}
    </AppContext.Provider>
  );
}

export default AppContextProvider;
