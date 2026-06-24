import "./Footer.scss";
import footerLogo from "../../images/icons/footerLogo.svg";

import footerLinks from "../../data/footerData";

import CustomInput from "../../UI/CustomInput/CustomInput";
import CustomButton from "../../UI/CustomButton/CustomButton";

const Footer = () => {
  return (
    <div className="footer-container" id="contacts">
      <img
        src={footerLogo}
        alt="footer logo"
      />
      <ul className="footer-links">
        {footerLinks.map((link) => (
          <li key={link.id} className="footer-item">
            <a className="footer-link" href={link.href}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <div className="subscribe-box">
        <form className="subscribe-form">
          <CustomInput
            placeholder="Ваша ел.адреса..."
            className="subscribe-input"
            showButton={false}
            paddingRight="10px"
          />
          <CustomButton
            name="Підписатись"
            buttonType="button"
            className="subscribe-btn"
          />
        </form>
        <p className="subscribe-note">
          *Підписавшись, Ви зможете отримувати інформацію про новинки на сайті
        </p>
      </div>
    </div>
  );
};

export default Footer;
