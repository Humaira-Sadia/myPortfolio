import { motion } from "framer-motion";
import React from "react";
import Tilt from "react-parallax-tilt";

import { styles } from "../styles";
import { services, socialLinks } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";
import { SectionWrapper } from "../hoc";

const About = () => {
  const ServiceCard = ({ index, title, icon }) => {
    return (
      <Tilt className="xs:w-[250px] w-[350px] ">
        <motion.div
          variants={fadeIn("right", "spring", 0.5 * index, 0.75)}
          className="w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card"
        >
          <div
            options={{
              max: 45,
              scale: 1,
              speed: 450,
            }}
            className="bg-tertiary rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col"
          >
            <img src={icon} alt={title} className="w-16 h-16 object-contain" />
            <h3 className="text-white text-[20px] font-bold text-center">
              {title}
            </h3>
          </div>
        </motion.div>
      </Tilt>
    );
  };

  return (
    <div id="about" >
      <motion.div variants={textVariant()}>
        <p className={`${styles.heroSubText} mt-28 lg:mt-0`}>Introduction</p>
        <h2 className={`${styles.heroHeadText}`}>Overview.</h2>
      </motion.div>
      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className="mt-4 text-secondary text-[17px] leading-[30px]"
      >
        I am an AI/ML engineer with hands-on experience building enterprise-grade
        generative AI and conversational AI solutions. At Streebo, I design
        LLM-powered chatbot workflows using Azure OpenAI, GPT and Google Gemini,
        covering intent detection, entity extraction, contextual response generation
        and task automation. <br /> I integrate these assistants with enterprise
        systems through REST APIs, and I rely on prompt engineering, RAG and
        thoughtful conversation design to make them scalable and reliable. I also
        write architecture documents, technical designs and PoCs that help teams
        adopt AI faster. <br /> Alongside my AI work, I am a full-stack developer
        with experience in React, FastAPI and the MERN stack, so I can take a
        solution from model to a polished user interface. With a B.Tech in Computer
        Science and a deep-learning project in medical imaging (U-Net and CNN for
        breast cancer detection), I enjoy turning complex problems into practical,
        deployable products.
      </motion.p>
      <motion.div>
        <ul className="social relative flex gap-5 pt-4">
          {socialLinks.map((social) => {
            const Icon = social.icon;
            return (
              <li
                className="h-10 w-10 rounded-3xl flex flex-wrap justify-center items-center cursor-pointer trasition duration-500 hover:translate-x-0 text-center	hover:-translate-y-2 shadow-[#fff] bg-white
                box-border "
                key={social.id}
              >
                <a
                  className="text-[1.7em] transition duration-500 "
                  href={social.link}
                >
                  <Icon color={social.color} />
                </a>
              </li>
            );
          })}
        </ul>
      </motion.div>
      <div className="mt-20 flex flex-wrap gap-10 justify-center">
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </div>
  );
};

export default SectionWrapper(About, "about");
