import React from 'react'
import useThemeStore from '../store/useTheme';

const PageLoader = () => {
const {theme} = useThemeStore();

 return (
   <div className="h-dvh flex items-center justify-center font-mono" data-theme={theme}>
     <span className="loading loading-bars loading-lg"></span>
   </div>
 );
}

export default PageLoader