import { SIGNUP } from "../actions/actionsTypes";

const initialState = {
  loading: false,
  error: null,
  user: null,
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case SIGNUP.REQUEST:
      return { ...state, loading: true };
    case SIGNUP.FAILURE:
      return { ...state, loading: false, error: action.error };
    case SIGNUP.SUCCESS:
      return { ...state, loading: false, user: action.payload };
    default:
      return state;
  }
};

export default reducer;
