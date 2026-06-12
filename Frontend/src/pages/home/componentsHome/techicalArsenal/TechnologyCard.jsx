import styles from './TechnologyCard.module.css'

function TechnologyCard({ icon, name }) {
    return (
        <div className={styles.card}>
            <div className={styles.iconContainer}>
                <div className={styles.icon}>
                    {icon}
                </div>
            </div>

            <span className={styles.name}>
                {name}
            </span>
        </div>
    )
}

export default TechnologyCard;