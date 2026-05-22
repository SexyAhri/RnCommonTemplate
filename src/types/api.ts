export type ApiResponse<T> = {
  code: number;
  message: string;
  data: T;
};

export type PaginatedData<T> = {
  list: T[];
  page: number;
  pageSize: number;
  total: number;
};
