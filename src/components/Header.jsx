import React from 'react';
import styles from './Header.module.css';

const Header = () => {
  return (
    
    <div className={styles.headerView}>
      
      
      <div className={styles.header}>
        {}
        <h1>abid</h1> 
      </div>

      <nav className={styles.nav}>
        <ul className={styles.navList}>
          <li><a href="#">Home</a></li>
          <li><a href="#">About</a></li>
          <li><a href="#">Contact</a></li>
        </ul>
      </nav>
      
    </div>
  );
}

export default Header;