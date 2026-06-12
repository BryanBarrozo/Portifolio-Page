import styles from './Footer.module.css'

function Footer() {
    return (
        <footer className={styles.footer}>
            <p className={styles.logo}>DevCraft</p>

            <nav className={styles.links}>
                <a 
                href="https://github.com/BryanBarrozo" 
                target='blank ' 
                rel="noopener">
                    GitHub
                </a>
                <a 
                href="https://www.linkedin.com/in/bryan-barrozo-4864bb410/" target='blank ' 
                rel="noopener">
                    LinkedIn
                </a>
            </nav>
        </footer>
    )
}

export default Footer;