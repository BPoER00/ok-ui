import { useThemeContext } from '../theme/ThemeContext';

export const useTheme = () => {
  const context = useThemeContext();
  return context;
};