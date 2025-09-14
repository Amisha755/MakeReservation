import React from 'react'
import {Link} from "react-router-dom";
import {HiOutlineArrowNarrowRight} from 'react-icons/hi'


const About = () => {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="banner">
          <div className="top">
            <h1 className="heading"> ABOUT US</h1>
            <p> The only thing we're serious about is food </p>
          </div>
          <p className='mid'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis minus aspernatur fugiat incidunt, odit placeat tempora quod commodi in consequuntur non libero, fuga similique reprehenderit ullam animi nam consequatur quo sunt. Cupiditate qui esse sunt vel temporibus? Nihil consequatur minima culpa reiciendis quo! Reiciendis, exercitationem culpa. Blanditiis nam dolores distinctio?
          </p>
          <Link to={"/"} > Explore Menu <span>
             <HiOutlineArrowNarrowRight/>
          </span>
           </Link>
        </div>
        <div className="banner">
          <img src="/about.png" alt="about"/>
        </div>
      </div>
    </section>
  );
};

export default About;