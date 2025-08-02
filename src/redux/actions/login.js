import { LOGIN } from "./actionsTypes";
import { loginRequest } from "../../api/login.service.js";

const request = () => ({ type: LOGIN.REQUEST });
const failure = (error) => ({ type: LOGIN.FAILURE, error });
const success = () => ({ type: LOGIN.SUCCESS });


export const login = (payload) => {
  return (dispatch) => {
    dispatch(request());
    return loginRequest(payload)
      .then((res) => {
        dispatch(success(res));
        return Promise.resolve({ res, status: true });
      })
      .catch((error) => {
        dispatch(failure(error?.message));
        return Promise.resolve({ error: error?.message, status: false });
      });
  };
};
