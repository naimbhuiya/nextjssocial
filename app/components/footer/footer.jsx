"use client"

import { FontAwesomeIcon  } from "@fortawesome/react-fontawesome";
import { faPhone , faEnvelope} from '@fortawesome/free-solid-svg-icons';
import { faFacebookF, faFacebookSquare , faXTwitter } from '@fortawesome/free-brands-svg-icons';

import footer from "./Footer.module.css";







export default function Footer(){
    return(
        <>
            <div className={`bg-gray-700`} >
                <div className={`container px-4 py-5 mx-auto`}>
                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div className="">
                            <h2 className={"text-white " + `${footer.footerSiteTitle}`}>
                                {undefined || `Site Title`}
                            </h2>
                            <p className="text-white">
                                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Consequuntur, harum doloremque numquam aut veniam officia! Esse inventore laudantium error totam.
                            </p>
                        </div>
                        <div className="">
                            <h2 className={"text-white " + `${footer.footerSiteTitle}`}>
                                {undefined || `Quike links`}
                            </h2>
                            <ul className="">
                                <li><a className={`text-white`} href="#">Term & Condition</a></li>
                                <li><a className={`text-white`} href="#">Report</a></li>
                                <li><a className={`text-white`} href="#">Feedback</a></li>
                                <li><a className={`text-white`} href="#">Why Post Criminals?</a></li>
                                <li><a className={`text-white`} href="#">How to post criminals?</a></li>
                            </ul>
                        </div>
                        <div className="">
                            <h2 className={"text-white " + `${footer.footerSiteTitle}`}>
                                {undefined || `Contact Us`}
                            </h2>
                            <ul className="">
                                <li>
                                    <a 
                                        className={`text-white`} 
                                        href="#">

                                        <FontAwesomeIcon 
                                            className={`mr-2 ${footer.iconWidth}`} 
                                            icon={faPhone} />Contact us
                                    </a>
                                </li>
                                <li><a 
                                className={`text-white`}
                                 href="#">
                                    <FontAwesomeIcon className={`mr-2 ${footer.iconWidth}`}  icon={faFacebookF} />Facebooks
                                    </a></li>
                                <li><a 
                                className={`text-white`}
                                 href="#">
                                   <FontAwesomeIcon className={`mr-2 ${footer.iconWidth}`}  icon={faXTwitter} />X-Twitter</a></li>
                                <li><a 
                                className={`text-white`}
                                 href="#">
                                    <FontAwesomeIcon className={`mr-2 ${footer.iconWidth}`}  icon={faEnvelope} />example@email.com</a></li>
                                
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </>

    );
}