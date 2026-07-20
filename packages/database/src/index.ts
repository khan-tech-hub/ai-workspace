export interface DatabaseConnectionOptions {
  url: string;
  poolSize?: number;
}

export const buildConnectionString = (options: DatabaseConnectionOptions) =>
  `${options.url}?pool_size=${options.poolSize ?? 10}`;
