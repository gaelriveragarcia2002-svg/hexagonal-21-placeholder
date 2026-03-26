export interface ComponentState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}
