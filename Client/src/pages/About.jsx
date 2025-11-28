import React from "react";
import '../styles/EnvComparison.css'
import Navbar from "../components/Navbar";
import SideBar from "../components/SideBar";
import AboutComponent from "../components/AboutComponent";

function About() {
    return (
        <>
            <div>
                <Navbar />
                <div className="home-container">
                    <div className="side-bar-container">

                        <SideBar />
                    </div>
                    <div className="project-section-container">
                        <AboutComponent />

                    </div>

                </div>

            </div>

        </>
    );
}

export default About;
