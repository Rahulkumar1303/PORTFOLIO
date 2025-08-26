import React from 'react';
import "./About.css"
import Card from '../Card/Card';
import mern from "../../assets/mern.png"
import javascript from "../../assets/javascript.jpg"
import Reactjs from "../../assets/Reactjs.jpg";
import {useGSAP} from "@gsap/react"
import gsap from "gsap";
import { ScrollTrigger } from 'gsap/all';
gsap.registerPlugin(ScrollTrigger)


const About = () => {
  useGSAP(()=>{
    gsap.from(".circle",{
      x:-100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".circle",
        scroll:"body",
        scrub:2
      }
    })
    gsap.from(".line",{
      x:-100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".line",
        scroll:"body",
        scrub:2
      }
    })
    gsap.from(".aboutdetails h1",{
      x:-100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".aboutdetails h1",
        scroll:"body",
        scrub:2
      }
    })
    gsap.from(".aboutdetails ul",{
      y:100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".aboutdetails ul",
        scroll:"body",
        scrub:2
      }
    })
  })
  return (
    <div id='about'>
        <div className="leftabout">
            <div className="circle-line">
                <div className="circle"></div>
                <div className="line"></div>
                <div className="circle"></div>
                <div className="line"></div>
                <div className="circle"></div>
            </div>
            <div className="aboutdetails">
                <div className="personalinfo">
                    <h1>Personal Info</h1>
                    <ul>
                        <li>
                          <span>NAME</span>:RAHUL KUMAR
                        </li>
                        <li>
                          <span>AGE</span>:23
                        </li>
                        <li>
                          <span>GENDER</span>:MALE
                        </li>
                        <li>
                          <span>LANGUAGE KNOWN</span>:HINDI,ENGLISH
                        </li>
                    </ul>
                </div>
                <div className="education">
                    <h1>EDUCATION</h1>
                    <ul>
                        <li>
                          <span>DEGREE</span>:BCA
                        </li>
                        <li>
                          <span>BRANCH</span>:COMPUTER SCIENCE
                        </li>
                        <li>
                          <span>CGPA</span>:6.2
                        </li>
                    </ul>
                </div>
                <div className="Skills">
                    <h1>SKILLS</h1>
                    <ul>
                        <li>
                          MERN STACK WEB DEVELOPER
                        </li>
                        <li>
                         JAVASCRIPT
                        </li>
                        <li>
                         REACT
                        </li>
                    </ul>
                </div>
            </div>
        </div>
        <div className="rightabout">
            <Card  title="MERN STACK WEB DEVELOPER" image={mern}/>
            <Card  title="JAVASCRIPT"  image={javascript}/>
            <Card  title="REACT"  image={Reactjs}/>
        </div>
    </div>
  )
}

export default About