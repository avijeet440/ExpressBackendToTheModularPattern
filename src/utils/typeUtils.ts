export type TRespone<T> = {
  statusCode: number;
  success: boolean;
  message: string;
  data?: T;
  error?: any;
};
