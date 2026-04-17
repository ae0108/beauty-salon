import { useSelector, useDispatch } from "react-redux";
import {
  login as loginAction,
  logout as logoutAction,
  updateUser as updateUserAction,
} from "../store/slices/authSlice";

export const useAuth = () => {
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);

  const login = (user) => dispatch(loginAction(user));
  const logout = () => dispatch(logoutAction());
  const updateUser = (user) => dispatch(updateUserAction(user));

  return {
    ...auth,
    login,
    logout,
    updateUser,
  };
};