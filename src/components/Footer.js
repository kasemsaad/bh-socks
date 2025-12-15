import React from 'react';
import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  // faFacebook,
  // faTwitter,
  faInstagram,
  // faLinkedin,
} from '@fortawesome/free-brands-svg-icons';
import './css/Footer.css';
import logo from "../assets/icons/Screenshot_2025-02-05_190510-removebg-preview.png";
import pay from "../assets/icons/pay.png";
import master from "../assets/icons/master.png";
import visa from "../assets/icons/visa.png";
import gpay from "../assets/icons/gpay.png";
import logos_amex from "../assets/icons/logos_amex.png";
import benfit from "../assets/icons/benfit.png";

function Footer() {
  const { t } = useTranslation();

  const importantLinks = [
    // { key: 'AboutSitra', label: t('AboutSitra'),url:'https://www.instagram.com/bh.socks?igsh=aXd3d3h3Nmh6b2Yz&utm_source=qr' },
    // { key: 'FAQ', label: t('FAQ') ,url:'https://www.instagram.com/bh.socks?igsh=aXd3d3h3Nmh6b2Yz&utm_source=qr' },
    // { key: 'BranchAddresses', label: t('BranchAddresses') ,url:'https://www.instagram.com/bh.socks?igsh=aXd3d3h3Nmh6b2Yz&utm_source=qr' },
    { key: 'ReturnPolicy', label: t('footerPolicy') ,url:'privacyPolicy' },
    { key: 'ShippingPolicy', label: t('footerterms') ,url:'Terms&Conditions' },
    // { key: 'Blog', label: t('Blog') ,url:'https://www.instagram.com/bh.socks?igsh=aXd3d3h3Nmh6b2Yz&utm_source=qr' },
  ];

  const socialMediaLinks = [
    { icon: faInstagram, url: 'https://www.instagram.com/bh.socks?igsh=aXd3d3h3Nmh6b2Yz&utm_source=qr' },
    // { icon: faFacebook, url: 'https://www.facebook.com/example' },
    // { icon: faTwitter, url: 'https://www.twitter.com/example' },
    // { icon: faLinkedin, url: 'https://www.linkedin.com/example' },
  ];

  const logoUrls = [
   {url: pay},
    {url:master},
    {url:visa},
    {url:gpay},
    {url:logos_amex},
    {url:benfit},
  
  ];

  const renderSocialMediaIcons = () => (
    <div className="flex justify- 4">
      {socialMediaLinks.map((item, index) => (
        <a
          key={index}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-white hover:text-blue-500  transition duration-300"
        >
          <FontAwesomeIcon icon={item.icon} size="lg" />
        </a>
      ))}
    </div>
  );

  const renderLogos = () => (
    <div className='grid grid-cols-7 items-center justify-center'>
{logoUrls.map((url, index) => (
  <div className="mt-4 flex col-span-2 items-center justify-center" >
        <img key={index} src={`${url.url}`} alt={`Logo ${index + 1}`} className="" />
      </div>
      ))}
      </div>
  );

  return (
    <footer className="bg-gray-500 bg-opacity-75 pt-8">
      <div className="container mx-auto  text-center text-white">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-4">
      
        <div className=" sm:flex-row justify-center items-center mb-4">
          <div className="flex justify-start sm:justify-center w-full sm:w-auto">
            <img src={logo} alt="Logo" className="h-20 mr-4 mb-4 sm:mb-0" />
          </div>
          <div className="text-center flex flex-col items-center sm:flex-1">
            <p>&copy; 2025 {t('Home')}. All rights reserved.</p>
              {/* {renderLogos()} */}
          </div>
        </div>
       
          <div>
            <h3 className="text-xl font-bold mb-4 text-left ">{t('Important_links')}</h3>
            <ul className='text-left'>
              {importantLinks.map((link) => (
                <li key={link.key}>
                  <a  href={`${link.url}`} className="hover:text-blue-500 transition duration-300 text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            {renderSocialMediaIcons()}

          </div>
          {/* <div>
            <h3 className="text-xl font-bold mb-4 text-left">{t('Offers & Products')}</h3>
            <ul className='text-left'>
              <li><a href="https://www.instagram.com/bh.socks?igsh=aXd3d3h3Nmh6b2Yz&utm_source=qr" className="hover:text-blue-500   transition duration-300 text-white ">{t('Offers')}</a></li>
              <li><a href="https://www.instagram.com/bh.socks?igsh=aXd3d3h3Nmh6b2Yz&utm_source=qr" className="hover:text-blue-500   transition duration-300 text-white">{t('New Products')}</a></li>
              <li><a href="https://www.instagram.com/bh.socks?igsh=aXd3d3h3Nmh6b2Yz&utm_source=qr" className="hover:text-blue-500   transition duration-300 text-white">{t('Best Sellers')}</a></li>
            </ul>
          </div> */}
      
          <div>
            <h3 className="text-xl font-bold mb-4 ">{t('Stay Connected')}</h3>
            <form className="flex flex-col sm:flex-row items-center justify-center">
              <div className="flex flex-col sm:flex-row w-full sm:w-auto">
                <input
                  type="email"
                  placeholder={t('Enter your email')}
                  className="p-2 border border-gray-300 rounded-s text-black flex-grow"
                />
                <button className="p-2 bg-black text-white rounded-e hover:bg-blue-600 transition duration-300">
                  {t('Subscribe')}
                </button>
              </div>
            </form>
          </div>
          <div className=" sm:flex-row justify-center items-center mb-4">
         
         <div className="text-center flex flex-col items-center sm:flex-1">
             {renderLogos()}
         </div>
       </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
