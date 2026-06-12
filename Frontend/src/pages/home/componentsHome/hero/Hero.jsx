import styles from './Hero.module.css'

function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.content}>
                <h1 className={styles.title}>
                    Crafting <span>Exceptional</span> Digital Experiences
                </h1>

                <p className={styles.description}>
                    A specialized Frontend Developer dedicated to building
                    high-performance, accessible, and visually stunning web
                    applications using <span>React, Next.js</span>
                </p>
            </div>
        </section>
    )
}

export default Hero;