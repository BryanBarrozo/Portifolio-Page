import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";

import Hero from "./componentsHome/hero/Hero";
import FeaturedProjects from "./componentsHome/featuredProjects/FeaturedProjects";
import TechnicalArsenal from "./componentsHome/techicalArsenal/TechnicalArsenal";


function HomePage(){


    return(
        <>
        <Header/>
        <main>
            <Hero/>
            <FeaturedProjects/>
            <TechnicalArsenal/>
        </main>
        <Footer/>
        </>
    )
}


export default HomePage;