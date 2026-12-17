// Static data for portfolio - this makes the site work instantly on Vercel
import bravezmImage from "@assets/image_1748447815242.png";
import bestyBoyImage from "@assets/image_1748447890581.png";  
import ahmedHellyImage from "@assets/image_1748448070181.png";
import ecoEatsImage from "@assets/eco-eats-preview.png";
import bmoToolsImage from "@assets/bmo-tools-preview.png";
import bemoraNewImage from "@assets/bemora-new.png";
import mrMohammedImage from "@assets/mr-mohammed.png";
import diaaEldenImage from "@assets/diaa-elden-shop.png";

export const staticProjects = [
  {
    id: "1",
    title: "BRAVEZM Gaming",
    description: "مشروع ويب للألعاب الإلكترونية",
    imageUrl: bravezmImage,
    liveUrl: undefined,
    githubUrl: undefined,
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    featured: true
  },
  {
    id: "2", 
    title: "BestyBoy Gaming",
    description: "مشروع ويب للألعاب",
    imageUrl: bestyBoyImage,
    liveUrl: "https://bestyboy.vercel.app",
    githubUrl: undefined,
    technologies: ["React", "Node.js", "Express"],
    featured: true
  },
  {
    id: "3",
    title: "Ahmed Helly Academy",
    description: "منصة ويب تعليمية",
    imageUrl: ahmedHellyImage, 
    liveUrl: undefined,
    githubUrl: undefined,
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    featured: true
  },
  {
    id: "4",
    title: "Eco Eats",
    description: "مشروع ويب عن الاستدامة والطعام",
    imageUrl: ecoEatsImage,
    liveUrl: undefined,
    githubUrl: undefined,
    technologies: ["React", "CSS3", "Environmental Awareness"],
    featured: false
  },
  {
    id: "5",
    title: "BMO Tools",
    description: "مجموعة أدوات ويب باللغة العربية",
    imageUrl: bmoToolsImage,
    liveUrl: "https://bmo-tools.vercel.app",
    githubUrl: undefined,
    technologies: ["React", "RTL Support", "Arabic UI"],
    featured: false
  },
  {
    id: "6",
    title: "OneTeam",
    description: "مشروع ويب لإدارة الفرق",
    imageUrl: bravezmImage,
    liveUrl: "https://oneteamss.vercel.app",
    githubUrl: undefined,
    technologies: ["React", "Team Management", "Collaboration"],
    featured: false
  },
  {
    id: "7",
    title: "Bemora",
    description: "مشروع ويب باسم Bemora",
    imageUrl: bemoraNewImage,
    liveUrl: "https://bemora.netlify.app",
    githubUrl: undefined,
    technologies: ["React", "Management", "Modern UI"],
    featured: false
  },
  {
    id: "8",
    title: "MR Mohammed",
    description: "موقع ويب باسم MR Mohammed",
    imageUrl: mrMohammedImage,
    liveUrl: undefined,
    githubUrl: undefined,
    technologies: ["React", "Business", "Consulting"],
    featured: false
  },
  {
    id: "9",
    title: "Diaa Elden Shop",
    description: "متجر ويب باسم Diaa Elden Shop",
    imageUrl: diaaEldenImage,
    liveUrl: undefined,
    githubUrl: undefined,
    technologies: ["React", "E-commerce", "Gaming"],
    featured: false
  }
];

import certificateImage from "@assets/113-alx-ai-starter-kit-certificate-mustafa-muhammad.png";

export const staticCertificates = [
  {
    id: "cert-1",
    title: "ALX AI Starter Kit Certificate",
    description: "شهادة إتمام برنامج ALX AI Starter Kit",
    imageUrl: certificateImage,
    issuer: "ALX Programme",
    date: "2025-05-22",
    issueDate: "2025-05-22",
    isVisible: true
  }
];

export const staticReviews = [];
