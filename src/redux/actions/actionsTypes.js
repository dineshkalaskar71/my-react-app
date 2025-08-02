const createActionTypes = (prefix) => {
  return ["REQUEST", "SUCCESS", "FAILURE", "CACHED"].reduce((acc, type) => {
    return { ...acc, [type]: `${prefix}_${type}` }
  }, {})
}


export const SIGNUP = createActionTypes("SIGNUP");
export const LOGIN = createActionTypes("LOGIN");
export const FEEDLIST = createActionTypes("FEEDLIST")