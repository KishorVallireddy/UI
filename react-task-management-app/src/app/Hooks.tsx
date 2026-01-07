import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "./store";

/**
 * Typed dispatch hook
 */
export const useAppDispatch = () => useDispatch<AppDispatch>();

/**
 * Typed selector hook
 * (TSX-safe generic using function declaration)
 */
export function useAppSelector<T>(
  selector: (state: RootState) => T
): T {
  return useSelector(selector);
}
