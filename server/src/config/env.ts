type Mode = 'development' | 'production';

type Env = {
  PORT: number;
  MODE: Mode;
  DATABASE_URI: string;
};

function parseMode(value: string | undefined): Mode {
  if (value === 'production' || value === 'development') {
    return value;
  }
  return 'development';
}

function getEnv(): Env {
  const PORT = Number(process.env.PORT ?? 5000);
  const MODE = parseMode(process.env.MODE);
  const DATABASE_URI = process.env.DATABASE_URI;

  if (!DATABASE_URI) {
    throw new Error('DATABASE_URL is missing in environment variables');
  }

  return { PORT, MODE, DATABASE_URI };
}

export const env = getEnv();
