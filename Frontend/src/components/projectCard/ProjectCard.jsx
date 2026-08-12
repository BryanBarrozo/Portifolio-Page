import styles from './ProjectCard.module.css'

function ProjectCard({title, src, alt, description, technologies}) {
    return (
        <article className={styles.card}>
            <img
                className={styles.image}
                src={src}
                alt={alt}
            />

            <div className={styles.content}>
                <h3 className={styles.title}>{title}</h3>

                <p className={styles.description}>{description}</p>

                <div className={styles.techs}>
                    <span>{technologies[0]}</span>
                    <span>{technologies[1]}</span>
                    <span>{technologies[2]}</span>
                </div>
            </div>
        </article>
    )
}

export default ProjectCard;