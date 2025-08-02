import { FEEDLIST } from "./actionsTypes";
import { feedlist } from "../../api/feed.service.js";

const request = () => ({ type: FEEDLIST.REQUEST });
const failure = (error) => ({ type: FEEDLIST.FAILURE, error });
const success = (obj) => ({ type: FEEDLIST.SUCCESS, obj });


export const getAllFeeds = (payload) => {
  return (dispatch) => {
    dispatch(request());
    return feedlist(payload)
      .then((res) => {
        const obj = {
          'data': res?.feedUsers,
          // 'next': response.next,
          // "isLoadMore": next ? true : false
        }
        dispatch(success(obj));
        return Promise.resolve({ res, status: true });
      })
      .catch((error) => {
        dispatch(failure(error?.message));
        return Promise.resolve({ error: error?.message, status: false });
      });
  };
};
