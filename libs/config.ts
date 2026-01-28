export const REACT_APP_API_URL = `${process.env.REACT_APP_API_URL}`;

export const availableOptions = []; 

const thisYear = new Date().getFullYear();
export const propertyYears: any = [];

for (let i = thisYear; i <= thisYear + 5; i++) {
    propertyYears.push(String(i));
}

// Property Sortlash turlari (Kerak bo'lsa)
export const availablePropertySorts = [
    'createdAt',
    'updatedAt',
    'propertyPrice',
    'propertyViews',
    'propertyLikes',
    'propertyRank',
];

export const Messages = {
    error1: 'Something went wrong!',
    error2: 'Please login first!',
    error3: 'Please fulfill all inputs!',
    error4: 'Message is empty!',
    error5: 'Only images with jpeg, jpg, png format allowed!',
};

export const topPropertyRank = 2;