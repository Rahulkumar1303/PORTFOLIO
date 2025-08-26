import React from "react";
import "./Home.css";
import man from "../../assets/man.png";
import { TypeAnimation } from "react-type-animation";
import {useGSAP} from "@gsap/react"
import gsap from "gsap"

const Home = () => {
  useGSAP(()=>{
    let tl1=gsap.timeline()
    tl1.from(".line1",{
      y:80,
      duration:1,
      opacity:0
  })
  tl1.from(".line2",{
      y:80,
      duration:1,
      opacity:0,
      stagger:1
  })
  tl1.from(".line3",{
    y:80,
    duration:1,
    opacity:0,
    stagger:1
})
gsap.from(".righthome img",{
  x:200,
  duration:1,
  opacity:0,
})
  })
  return (
    <div id="home">
      <div className="lefthome">
        <div className="homedetails">
          <div className="line1">I'M</div>
          <div className="line2">RAHUL KUMAR</div>
          <div className="line3">
            <TypeAnimation
              sequence={[
                "WEB DEVELOPER", // type
                1000, // wait 1s
                "REACT DEVELOPER",
                1000,
              ]}
              speed={50}
              repeat={Infinity}
            />
          </div>
          <button>HIRE ME</button>
        </div>
      </div>
      <div className="righthome">
        <img src={man} alt="" />
      </div>
    </div>
  );
};

export default Home;
