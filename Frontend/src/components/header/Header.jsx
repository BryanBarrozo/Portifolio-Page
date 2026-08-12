import styles from './Header.module.css'
import { Link } from 'react-router-dom';

function Header() {
    return (
        <header className={styles.header}>
            <Link className={styles.logo} to="/">DevPath</Link>

            <nav className={styles.nav}>
                <Link to="/" className={styles.link}> Home </Link>
                <Link to="/projects" className={styles.link}> Projects </Link>
            </nav>
        </header>
    );
}

export default Header;