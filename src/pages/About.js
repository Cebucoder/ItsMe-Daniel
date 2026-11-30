import Me from '../images/Me.jpg';
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaBootstrap,
  FaReact,
  FaGitAlt,
  FaPhp,
  FaWordpress,
  FaCpanel 

} from "react-icons/fa";

import {
  SiJquery,
  SiElementor,
  SiGooglegemini ,
  SiFilezilla ,
  SiHostinger,
  SiWebflow 
} from "react-icons/si";

import { 
    BsOpenai,
    BsClaude 
 } 
from "react-icons/bs";

const languages = [

    { name: "HTML", icon: <FaHtml5 />, className: "html" },
    { name: "CSS", icon: <FaCss3Alt />, className: "css" },
    { name: "jQuery", icon: <SiJquery />, className: "jquery" },
    { name: "JavaScript", icon: <FaJs />, className: "javascript" },
    { name: "Bootstrap", icon: <FaBootstrap />, className: "bootstrap" },
    { name: "React", icon: <FaReact />, className: "react" },
    { name: "PHP", icon: <FaPhp />, className: "php" },

];

const cmsTool = [
    { name: "WordPress", icon: <FaWordpress />, className: "wordpress" },
    { name: "Elementor", icon: <SiElementor />, className: "elementor" },
    { name: "Webflow", icon: <SiWebflow  />, className: "webflow" },
]

const devTools = [
    { name: "Git", icon: <FaGitAlt />, className: "git" },
    { name: "cPanel", icon: <FaCpanel  />, className: "cpanel" },
    { name: "FTP", icon: <SiFilezilla />, className: "ftp" },
    { name: "Hostinger", icon: <SiHostinger />, className: "hostinger" },
]
const aiTools = [
    { name: "ChatGPT", icon: <BsOpenai />, className: "chatgpt" },
    { name: "Claude", icon: <BsClaude  />, className: "claude" },
    { name: "Gemini", icon: <SiGooglegemini  />, className: "gemini" },
]

const About = () => {
    return (
        <div className="About-container">

            {/* <!-- about --> */}

            <div className="about" id="about">
                <div className="about-header">
                    <h2>About Me </h2>
                    <span className="line"></span>
                </div>
            </div>

            {/* <!-- about-mother-cont --> */}
            <div className="about-mother-cont">
                <div className="about-me">
                    <p>Hello! I'm a Front-End Web Developer with 4+ years of experience building modern, responsive, and high-performing websites. I specialize in WordPress development, custom website design, website optimization, debugging, and website security, including malware detection and removal.</p>

                    <p>I help businesses improve their online presence by delivering reliable web solutions, resolving technical issues, and maintaining secure, functional, and user-friendly websites. From custom development to troubleshooting and security cleanup, I focus on providing practical solutions that meet client needs.</p>

                    <p> Explore my projects on <a className="about-line" href="https://github.com/Cebucoder">Github </a> and connect with me <a className="about-line" href="https://www.linkedin.com/in/daniel-abellana/">Linkedin</a>. </p>

                    <p> Here are a few basic technologies I’ve been learning recently:</p>

                    {/* <div className="mylang">
                        <span><div className="arrow"></div> Html</span>
                        <span><div className="arrow"></div> Css</span>
                        <span><div className="arrow"></div> Jquery</span>
                        <span><div className="arrow"></div> Javascript</span>
                        <span><div className="arrow"></div> Bootstrap</span>
                        <span><div className="arrow"></div> React</span>
                        <span><div className="arrow"></div> Git</span>
                        <span><div className="arrow"></div> Laravel</span>
                        <span><div className="arrow"></div> PHP</span>
                        <span><div className="arrow"></div> WordPress</span>
                        <span><div className="arrow"></div> Elementor</span>
                    </div> */}
                        <h2 className='my_lang_cat about-line'>Tech Stacks</h2>
                    <div className="mylang">
                        {languages.map((language) => (
                            <span className="lang-item" key={language.name}>
                            <span className={`lang-icon ${language.className}`}>
                                {language.icon}
                            </span>
                            {language.name}
                            </span>
                        ))}
                        </div>

                        <h2 className='my_lang_cat about-line'>CMS/Builder</h2>
                    <div className="mylang">
                        {cmsTool.map((cmsTool) => (
                            <span className="lang-item" key={cmsTool.name}>
                            <span className={`lang-icon ${cmsTool.className}`}>
                                {cmsTool.icon}
                            </span>
                            {cmsTool.name}
                            </span>
                        ))}
                        </div>

                         <h2 className='my_lang_cat about-line'>Ai Tools</h2>
                    <div className="mylang">
                        {aiTools.map((aiTools) => (
                            <span className="lang-item" key={aiTools.name}>
                            <span className={`lang-icon ${aiTools.className}`}>
                                {aiTools.icon}
                            </span>
                            {aiTools.name}
                            </span>
                        ))}
                        </div>

                         <h2 className='my_lang_cat about-line'>Development & Hosting Tools.</h2>
                    <div className="mylang">
                        {devTools.map((devTools) => (
                            <span className="lang-item" key={devTools.name}>
                            <span className={`lang-icon ${devTools.className}`}>
                                {devTools.icon}
                            </span>
                            {devTools.name}
                            </span>
                        ))}
                        </div>


                </div>
                <div className="myimage">
                    <img src={Me} alt="" />
                    <div className="box1"></div>
                    <div className="box2"></div>
                    <div className="box3"></div>
                    <div className="box4"></div>
                </div>
            </div>

            {/* <!-- side social media icon --> */}
            <div className="social-cont">
                <a href="https://github.com/Cebucoder" target="blank"><i title="Github" className="fa-brands fa-github"></i></a>
                <a href="https://www.linkedin.com/in/daniel-abellana-543330271/" target="blank"><i title="Linkedin-in" className="fa-brands fa-linkedin-in"></i></a>
                <a href="https://www.facebook.com/templateventures" target="blank"><i title="Facebok page" className="fa-brands fa-facebook"></i></a>
                <div className="line"></div>
            </div>
            {/* <!-- side social media icon --> */}

            {/* <!-- side social media icon --> */}
            <div className="link-cont">
                <a href="" title="My Email">templateventures@gmail.com</a>
                <div className="line"></div>
            </div>
            {/* <!-- side social media icon --> */}

        </div>
    );
}

export default About;

