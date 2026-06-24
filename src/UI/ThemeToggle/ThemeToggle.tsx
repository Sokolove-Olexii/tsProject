import './ThemeToggle.scss';
import lightIcon from '../../images/icons/lightTheme.svg';
import nightIcon from '../../images/icons/nightTheme.svg';
import { useTheme } from '../../hooks/useTheme/useTheme';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div className={`theme-toggle ${isDark ? 'dark' : 'light'}`} onClick={toggleTheme}>
      <div className="toggle-track">
        <div className="toggle-thumb">
          <img src={isDark ? nightIcon : lightIcon} alt="theme icon" />
        </div>
      </div>
    </div>
  );
};

export default ThemeToggle;
