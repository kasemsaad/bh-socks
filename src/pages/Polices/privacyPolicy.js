import React from "react";
import { useTranslation } from "react-i18next";

const ReturnPolicy = () => {
  const { t } = useTranslation();

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4 text-center">{t("titlePolicy")}</h1>
      <p className="mb-4">{t("introPolicy")}</p>

      {/* عرض الأقسام من ملف الترجمة */}
      {t("privacy_sections", { returnObjects: true }).map((section, index) => (
        <div key={index} className="mb-6">
          <h2 className="text-2xl font-semibold mt-6 mb-2">{section.title}</h2>
          <p className="whitespace-pre-line">{section.description}</p>
        </div>
      ))}
    </div>
  );
};

export default ReturnPolicy;
