# Image Setup Guide for Aqua Tech React Project

## 📁 File Location
Place your image file in the following location:
```
public/images/image.jpg
```

## 🖼️ Current Image Implementation
The image is displayed in the **Products page** in the "Domestic Solutions" section.

### Current Code:
```jsx
<img 
  src={process.env.PUBLIC_URL + '/images/image.jpg'} 
  alt="Components of a home RO Filter System" 
  width={150}
  className="mx-auto rounded-lg shadow-lg mb-6 hover:scale-105 transition-transform duration-300"
  onError={(e) => {
    e.target.src = "https://via.placeholder.com/150x150/3B82F6/FFFFFF?text=RO+System";
  }}
/>
```

## 🔧 How to Update

### To Change Filename:
1. Rename your image file (e.g., `ro-system.jpg`)
2. Update the src path: `'/images/ro-system.jpg'`

### To Change Location:
1. Move image to different folder (e.g., `public/assets/`)
2. Update the src path: `'/assets/image.jpg'`

### To Change Size:
- Update the `width={150}` prop to your desired width
- Or modify the CSS classes for responsive sizing

## 📍 Current Display Location
- **Page**: Products (`/products`)
- **Section**: Domestic Solutions
- **Position**: Above the "Domestic Solutions" heading
- **Styling**: Centered, rounded corners, shadow, hover effect

## 🎨 Styling Features
- ✅ Responsive design
- ✅ Rounded corners
- ✅ Drop shadow
- ✅ Hover scale effect
- ✅ Fallback placeholder if image fails to load
- ✅ Proper alt text for accessibility

## 🚀 Next Steps
1. Add your image file as `public/images/image.jpg`
2. The image will automatically appear on the Products page
3. Test the fallback by temporarily renaming the image file