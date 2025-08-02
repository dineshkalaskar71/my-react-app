import { requestConnection } from "../../api/requestConnection.service";
import { LOGIN } from "./actionsTypes";

const request = () => ({ type: LOGIN.REQUEST });
const failure = (error) => ({ type: LOGIN.FAILURE, error });
const success = () => ({ type: LOGIN.SUCCESS });


export const connectionRequest = (status,touserid) => {
  return (dispatch) => {
    dispatch(request());
    return requestConnection(status,touserid)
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
