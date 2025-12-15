import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchCategories } from '../../redux/actions/categoryActions'; // Adjust the path as necessary
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { getFullImageUrl } from '../../utils/imageUtils';
import 'bootstrap/dist/css/bootstrap.min.css';
import './CategoriesPage.css'; 
import MetaTags from '../../components/MetaTags';

const CategoriesPage = () => {
  const dispatch = useDispatch();
  const categories = useSelector((state) => state.category.categories || []);
  const loading = useSelector((state) => state.category.loading);
  const error = useSelector((state) => state.category.error);
  const { t, i18n } = useTranslation();
  const [expandedCategories, setExpandedCategories] = useState({});

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const toggleSubcategories = (categoryId) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [categoryId]: !prev[categoryId],
    }));
  };

  const renderSubcategories = (subcategories, parentId) => {
    if (!Array.isArray(subcategories) || subcategories.length === 0) return null;

    return (
      <div className="subcategories-container mt-3">
        {subcategories.map((subcategory) => (
          <div key={subcategory.id} className="mb-2">
            <button
              className="btn btn-link"
              onClick={() => toggleSubcategories(subcategory.id)}
            >
              {i18n.language === 'ar' ? subcategory.ar_name : subcategory.en_name}
            </button>
            {expandedCategories[subcategory.id] &&
              renderSubcategories(subcategory.children, subcategory.id)}
          </div>
        ))}
      </div>
    );
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>; 
  }

  return (
    <>
     <MetaTags title={t('Category')} />
    <div className="CategoriesPage container mt-4">
      <h1 className="text-center mb-4">{t('Categories')}</h1>
      <div className="row">
        {categories.map((category) => (
          <React.Fragment key={category.id}>
            <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
              <div className="card">
                <Link to={`/category/${category.id}`}>
                  <div
                    className="category-image bg-cover bg-center mb-4"
                    style={{
                      backgroundImage: `url(${category.image ? getFullImageUrl(category.image) : 'placeholder.jpg'})`,
                      height: '200px',
                      borderRadius: '5px'
                    }}
                  ></div>
                </Link>
                <div className="card-body">
                  <h2 className="h5 mb-0">
                    {i18n.language === 'ar' ? category.ar_name : category.en_name}
                  </h2>
                  <button
                    className="btn btn-primary mt-2"
                    onClick={() => toggleSubcategories(category.id)}
                  >
                    {expandedCategories[category.id] ? t('Hide Subcategories') : t('Show Subcategories')}
                  </button>
                </div>
              </div>
            </div>
            {expandedCategories[category.id] && (
              <div className="col-12">
                {renderSubcategories(category.subcategories, category.id)}
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
    </>
  );
};

export default CategoriesPage;
