const initialState = {
  count: 0
};

const counterReducer = (state = initialState, action) => {
  switch (action.type) {

    case "increment":
      return {
        ...state,
        count: state.count + 1
      };

    case "decrement":
      return {
        ...state,
        count: state.count - 1
      };

    case "incrementByFive":
      return {
        ...state,
        count: state.count + action.payload
      };

    case "INCREMENTBY2":
      return {
        ...state,
        count: state.count + 2
      };

    case "DECREMENTBY2":
      return {
        ...state,
        count: state.count - 2
      };

      case "INCREMENTBY5":
        return {
            ...state,
            count: state.count + 5
        };

        case "DECREMENTBY5":
        return {
            ...state,
            count: state.count - 5
        };

      case "reset":
        return {
            ...state,
            count: 0
        };

    default:
      return state;
  }
};

export default counterReducer;
