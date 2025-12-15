import { Img_BASE_URL  } from '../config/apiConfig';

export const getFullImageUrl = (imagePath) => {
  return `${Img_BASE_URL}/${imagePath}`;
};


export const defaultAvatar = '/logo.png'; 