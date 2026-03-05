import { ActionTypes } from "../../../redux/constants/action-type";

const initialState = {
  products: [],
  status: "idle", // status inicial
  loading: false, // flag de carregamento
};

export const productReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case `${ActionTypes.FETCH_PRODUCTS}_FULFILLED`:
      return { ...state, status: "success", loading: false, products: payload };
    case `${ActionTypes.FETCH_PRODUCTS}_PENDING`:
      return { ...state, status: "pending", loading: true };
    case `${ActionTypes.FETCH_PRODUCTS}_REJECTED`:
      return { ...state, status: "rejected", loading: false };
    // case ActionTypes.SELECTED_PRODUCT:
    //   return state;
    // Você pode adicionar mais casos para outros tipos de ação conforme necessário
    default:
      return state;
  }
};