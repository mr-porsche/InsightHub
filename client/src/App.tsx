import { Moon, Sun } from 'lucide-react';
import { useTheme } from './hook/useTheme';

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className='min-h-screen bg-background text-foreground flex items-center justify-center'>
      <button
        onClick={toggleTheme}
        className='flex items-center gap-2 rounded-lg border px-4 py-2 hover:bg-accent transition'
      >
        {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        <span>Toggle Theme</span>
      </button>
    </div>
  );
}

export default App;
