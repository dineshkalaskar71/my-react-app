import { FEEDLIST } from "../actions/actionsTypes";

const initialState = {
  loading: false,
  feeds: [],
  error: null,
};

const feedReducer = (state = initialState, action) => {
  switch (action.type) {
    case FEEDLIST.REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };

  case FEEDLIST.SUCCESS:  
        return {
            ...state,
             data: action.obj.data,
            // data: action.obj.isLoadMore ? [...state.data,...action.obj.data] :  action.obj.data,
            // count: action.obj.count,
            // next: action.obj.next,
             loading:false
          };    


    case FEEDLIST.FAILURE:
      return {
        ...state,
        loading: false,
        error: action.error,
      };

    default:
      return state;
  }
};

export default feedReducer;
