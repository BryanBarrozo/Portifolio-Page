import styles from './TechnicalArsenal.module.css'

import TechnologyCard from './TechnologyCard';

import {
    FaReact,
    FaNodeJs,
    FaHtml5,
    FaCss3Alt,
    FaJs,
    FaGitAlt
} from 'react-icons/fa';



function TechnicalArsenal(){

    const technologies = [
        {
            name: 'React',
            icon: <FaReact />
        },
        {
            name: 'Node.js',
            icon: <FaNodeJs />
        },
        {
            name: 'JavaScript',
            icon: <FaJs />
        },
        {
            name: 'HTML',
            icon: <FaHtml5 />
        },
        {
            name: 'CSS',
            icon: <FaCss3Alt />
        },
        {
            name: 'Git',
            icon: <FaGitAlt />
        }
    ];

    return(
       <section className={styles.arsenal}>
            <h2 className={styles.title}>
                Technical Arsenal
            </h2>

            <span className={styles.line}></span>

            <div className={styles.grid}>
                {technologies.map((technology) => (
                    <TechnologyCard
                        key={technology.name}
                        icon={technology.icon}
                        name={technology.name}
                    />
                ))}
            </div>
        </section>
    )
}

export default TechnicalArsenal;