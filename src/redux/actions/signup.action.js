import { SIGNUP } from "./actionsTypes";
import { signUpRequest } from "../../api/signup.service";

const request = () => ({ type: SIGNUP.REQUEST });
const failure = (error) => ({ type: SIGNUP.FAILURE, error });
const success = () => ({ type: SIGNUP.SUCCESS });

export const signUp = (payload) => {
  return (dispatch) => {
    dispatch(request());
    return signUpRequest(payload)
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
