import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import ProjectCard from "../../components/projectCard/ProjectCard";
import styles from "./ProjectsPage.module.css";
//provisorio ate a implementação do backend e banco de dados
const itens = [
  {
    title: "Neo-Bank Dashboard",
    src: "/images/project1.jpg",
    alt: "Dashboard financeiro",
    description:
      "Dashboard financeiro com visualização de dados em tempo real e interface baseada em glassmorphism.",
    technologies: ["NEXT.JS", "TYPESCRIPT"],
  },
  {
    title: "Cosmos Visualizer",
    src: "/images/project2.jpg",
    alt: "Visualização de dados",
    description:
      "Experiência imersiva 3D explorando conjuntos de dados astronômicos em tempo real no navegador.",
    technologies: ["THREE.JS", "WEBGL"],
  },
  {
    title: "Flow Task Manager",
    src: "/images/project3.jpg",
    alt: "Aplicativo de gerenciamento de tarefas",
    description:
      "Aplicativo de produtividade focado em deep work, utilizando princípios de design psicológico.",
    technologies: ["TAILWIND", "REACT NATIVE"],
  },
];

function ProjectsPage() {
  return (
    <>
      <Header />

      <main className={styles.projectsPage}>
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <h1>
              Crafting{" "}
              <span className={styles.highlight}>Digital Experiences </span>
               with Technical Precision
            </h1>

            <p>
              Explore a curated selection of projects where minimalist design
              meets robust software architecture. Specializing in
              high-performance interfaces and user-centric experiences.
            </p>
          </div>
        </section>

        <section className={styles.filters}>
          <div className={styles.filterContainer}>
            <span className={styles.filterLabel}>Filtro:</span>

            <button className={`${styles.filterButton} ${styles.active}`}>
              Todos
            </button>

            <button className={styles.filterButton}>React</button>

            <button className={styles.filterButton}>Next.js</button>

            <button className={styles.filterButton}>---</button>

            <button className={styles.filterButton}>---</button>
          </div>
        </section>

        <section className={styles.projectsSection}>
          <div className={styles.projectGrid}>
            {itens.map((item, index) => (
              <ProjectCard
                key={index}
                title={item.title}
                src={item.src}
                alt={item.alt}
                description={item.description}
                technologies={item.technologies}
              />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default ProjectsPage;
