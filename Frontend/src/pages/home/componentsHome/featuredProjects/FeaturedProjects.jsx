import styles from './FeaturedProjects.module.css'
import ProjectCard from '../../../../components/projectCard/ProjectCard';

import { Link } from 'react-router-dom';

function FeaturedProjects(){
    const imagem = "https://lh3.googleusercontent.com/aida-public/AB6AXuAaSrt24YL9s0BmM6rCPbazxBNE2suzlGZ8hfmxbmL9bBFyYQgFsPdWTbfqioBKHXM21oCzLDBN33QJSC3q7K6jDfCWL5IY2UTqOtakGC40fK_dF-8psBxy_U_n5RyZc-ZqgBPLvO2LT6OIHIniQumjgnlfva7708gjUXzJgw1naUY1jSRzqx-3s634YoRssbAZZm-CVN7sTQm_pusQBYk0i1elHpJEbd4zrwu9YmIwqox4OxakggabT2OHQQPXF4n1ed1kc64lwZY"



    return(

        <section className={styles.projects}>
            <div className={styles.header}>
                <div className={styles.textContainer}>
                    <h2 className={styles.title}>Featured Projects</h2>

                    <p className={styles.description}>
                        A selection of my recent works where design meets functional excellence.
                    </p>
                </div>

                <Link className={styles.archiveLink} to="/projects">
                    View Archive
                </Link>
            </div>

            <div className={styles.cards}>
                <ProjectCard
                    title="DevStore"
                    description="E-commerce desenvolvido com React."
                    src={imagem}
                    alt="descrição"
                    technologies={['React', 'Node.js', 'MongoDB']}
                />

                <ProjectCard
                    title="DevStore"
                    description="E-commerce desenvolvido com React."
                    src={imagem}
                    alt="descrição"
                    technologies={['React', 'Node.js', 'MongoDB']}
                />

                <ProjectCard
                    title="DevStore"
                    description="E-commerce desenvolvido com React."
                    src={imagem}
                    alt="descrição"
                    technologies={['React', 'Node.js', 'MongoDB']}
                />
            </div>
        </section>  
    )
}


export default FeaturedProjects;