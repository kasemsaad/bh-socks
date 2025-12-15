import React from 'react';
import { Helmet } from 'react-helmet';
import { useTranslation } from 'react-i18next';

const MetaTags = ({ title, description }) => {
  const { i18n } = useTranslation();
  const lang = i18n.language;

  const metaTags = {
    en: {
      defaultTitle: "bh.socks",
      description: "bh.socks - The best online store in Bahrain",
      keywords: "bh.socks, online store,Bahrain, shopping, products",
      ogTitle: "bh.socks",
      ogDescription: "bh.socks - The best online store in Bahrain",
      twitterTitle: "bh.socks",
      twitterDescription: "bh.socks - The best online store in Bahrain",
    },
    ar: {
      defaultTitle: "بي اتش",
      description: "بي اتش - أفضل متجر إلكتروني في البحرين",
      keywords: "بي اتش, متجر إلكتروني, البحرين, تسوق, منتجات",
      ogTitle: "بي اتش",
      ogDescription: "بي اتش - أفضل متجر إلكتروني في البحرين",
      twitterTitle: "بي اتش",
      twitterDescription: "بي اتش - أفضل متجر إلكتروني في البحرين",
    }
  };

  const tags = metaTags[lang] || metaTags.en;

  return (
    <Helmet>
      <html lang={lang} />
      <title>{title ? `${title} - ${tags.defaultTitle}` : tags.defaultTitle}</title>
      <meta name="description" content={description || tags.description} />
      <meta name="keywords" content={tags.keywords} />
      <meta property="og:title" content={tags.ogTitle} />
      <meta property="og:description" content={tags.ogDescription} />
      <meta property="twitter:title" content={tags.twitterTitle} />
      <meta property="twitter:description" content={tags.twitterDescription} />
    </Helmet>
  );
};

export default MetaTags;
