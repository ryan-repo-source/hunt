import { createContext, useContext, useReducer } from "react";
import reducer from "../reducer/AuthReducer";
import secureLocalStorage from "react-secure-storage";

const AppContext = createContext();

const initialState = {
    isLoading: false,
    isError: false,
    auth: null,
};

const AuthProvider = ({ children }) => {
    const [state, dispatch] = useReducer(reducer, initialState);

    const TestFunction = () => {
        dispatch({ type: "IS_LOADING" });
        try {
            const auth = secureLocalStorage.getItem('auth');
            if (auth) {
                dispatch({ type: "AUTH", payload: JSON.parse(auth) });
            }else{
                window.location.replace('redirect url');
            }
        } catch (error) {
            console.error('Failed to retrieve user from local storage:', error);
            dispatch({ type: "IS_ERROR" });
        }
    };

    return (
        <AppContext.Provider value={{ ...state, TestFunction}}>
            {children}
        </AppContext.Provider>
    );
};

const useAuthContext = () => useContext(AppContext);

export { AuthProvider, AppContext, useAuthContext };
