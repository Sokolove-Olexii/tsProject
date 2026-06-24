import "./Header.scss";
import navItems from "../../data/headerData";
import { useState, useEffect } from "react";
import headLogo from "../../images/icons/headLogo.svg";
import ThemeToggle from "../../UI/ThemeToggle/ThemeToggle";

const Header = () => {
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null);
  const [userName, setUserName] = useState(
    () => localStorage.getItem("userName") || "User",
  );

  useEffect(() => {
    const updateName = () => {
      setUserName(localStorage.getItem("userName") || "User");
    };

    window.addEventListener("user-name-updated", updateName);
    return () => window.removeEventListener("user-name-updated", updateName);
  }, []);

  return (
    <section className="header-container">
      <a href="#" className="logo">
        <img src={headLogo} alt="headLogo" className="logo-icon" />
      </a>

      <ul className="left-nav">
        {navItems.map((item, index) => (
          <li
            key={index}
            className="nav-item"
            onMouseEnter={() => item.dropdown && setActiveDropdown(index)}
            onMouseLeave={() => item.dropdown && setActiveDropdown(null)}
          >
            <a href={`#${item.id}`} className="nav-title">
              {item.title}
              {item.dropdown && (
                <svg
                  className={`chevron ${activeDropdown === index ? "open" : ""}`}
                  width="12"
                  height="8"
                  viewBox="0 0 12 8"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1 1.5L6 6.5L11 1.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </a>

            {item.dropdown && activeDropdown === index && (
              <ul className="dropdown-menu">
                {item.dropdown.map((dropItem, dropIndex) => (
                  <li key={dropIndex}>
                    <a href={`#${dropItem.id}`} className="dropdown-item">
                      {dropItem.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
      <ul className="right-nav">
        <li className="nav-item">
          <ThemeToggle />
        </li>
        <li className="nav-item">
          <p>Вітаємо, {userName}!</p>
        </li>
      </ul>
    </section>
  );
};

export default Header;
