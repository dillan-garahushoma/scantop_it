export const INITIAL_STATE = { previewId: null, selectedId: null };

export function workplaceReducer(state, action) {
  switch (action.type) {
    case "preview":
      if (state.selectedId || state.previewId === action.id) return state;
      return { ...state, previewId: action.id };
    case "endPreview":
      if (state.previewId !== action.id) return state;
      return { ...state, previewId: null };
    case "select":
      return { previewId: null, selectedId: action.id };
    case "dismiss":
      return INITIAL_STATE;
    default:
      return state;
  }
}
