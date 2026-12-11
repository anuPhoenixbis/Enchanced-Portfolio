import { nanoid } from 'nanoid';
import { FaHtml5, FaJs, FaReact } from 'react-icons/fa';
import Socket from './assets/Socket.webp'
import FoodVision from './assets/FoodVision.webp'
import Comfy_store from './assets/Comfy_store.webp'
import SocialMedia from './assets/SocialMedia.webp'
import Store from './assets/Store.webp'
import GitSearchUsers from './assets/GitSearchUsers.webp'
import Roomify from './assets/Roomify.webp'
import Polaris from './assets/Polaris.webp'

export const PROFILE = {
  name: 'Anubhav Biswas',
  email: 'anubhavbiswas625@gmail.com',
  github: 'https://github.com/anuPhoenixbis',
  linkedin: 'https://www.linkedin.com/in/anubhav-biswas-39aa4928a',
};

/** Six cinematic chapters. Change names/colors freely; project assignment uses the IDs. */
/** Exact mesh names found in the supplied Infinity Stones GLB. */
export const STONE_MODEL_OBJECTS = {
  space: ['Space Stone_03 - Default_0'],
  mind: ['Mind Stone_02 - Default_0'],
  reality: ['Reality Stone_07 - Default_0'],
  power: ['Power Stone_08 - Default_0'],
  time: ['Time Stone_09 - Default_0'],
  soul: ['Soul Stone_13 - Default_0'],
};

export const STONES = [
  { id: 'space', name: 'Space', subtitle: 'Frontend & Web', accent: '#7dd3fc', modelObjectNames: STONE_MODEL_OBJECTS.space },
  { id: 'mind', name: 'Mind', subtitle: 'AI & Intelligent Apps', accent: '#c084fc', modelObjectNames: STONE_MODEL_OBJECTS.mind },
  { id: 'reality', name: 'Reality', subtitle: 'Backend & APIs', accent: '#f472b6', modelObjectNames: STONE_MODEL_OBJECTS.reality },
  { id: 'power', name: 'Power', subtitle: 'Major Builds', accent: '#fb923c', modelObjectNames: STONE_MODEL_OBJECTS.power },
  { id: 'time', name: 'Time', subtitle: 'Experiments & Growth', accent: '#facc15', modelObjectNames: STONE_MODEL_OBJECTS.time },
  { id: 'soul', name: 'Soul', subtitle: 'About & Contact', accent: '#67e8f9', modelObjectNames: STONE_MODEL_OBJECTS.soul },
];

export const links = [
  { id: nanoid(), href: '#home', text: 'home' },
  { id: nanoid(), href: '#about', text: 'about' },
  { id: nanoid(), href: '#skills', text: 'skills' },
  { id: nanoid(), href: '#projects', text: 'projects' },
];

export const skills = [
  {
    id: nanoid(),
    title: 'HTML&CSS',
    icon: <FaHtml5 className='h-16 w-16 text-sky-500' />,
    text: 'Highly skilled in HTML & CSS, adeptly crafting visually appealing and responsive websites for optimal user experiences.',
  },
  {
    id: nanoid(),
    title: 'Javascript',
    icon: <FaJs className='h-16 w-16 text-sky-500' />,
    text: 'Expertise in JavaScript, building interactive and dynamic web applications with a focus on seamless user interactions and functionality',
  },
  {
    id: nanoid(),
    title: 'React',
    icon: <FaReact className='h-16 w-16 text-sky-500' />,
    text: 'Advanced proficiency in React, developing efficient and interactive front-end applications with a strong emphasis on component-based architecture.',
  },
];

export const cinematicSkills = [
  'Java', 'JavaScript', 'React', 'Spring Boot', 'Spring Security',
  'REST APIs', 'JWT', 'MongoDB', 'Redis', 'PostgreSQL', 'Git', 'SQL',
  'Data Structures & Algorithms'
];

/**
 * `live` opens the deployed app, `repo` opens the source. Leave either one out
 * when the project has no public link, and the card hides that button.
 */
export const projects = [
  {
    id: nanoid(),
    img: Polaris,
    live: 'https://polaris-two-delta.vercel.app/',
    repo: 'https://github.com/anuPhoenixbis/polaris',
    stone: 'space',
    stack: ['React', 'TypeScript', 'AI SDK', 'PostgreSQL'],
    title: 'Polaris',
    text: 'Polaris is an AI code editor: you send a prompt and it creates a project, starts a conversation and writes code back into the editor. I built the React editor, the streaming API layer and the Postgres project store. The hard part was keeping the editor usable while a long generation runs, so the stream works in the background instead of blocking the page.',
  },
  {
    id: nanoid(),
    img: Roomify,
    live: 'https://roomify-silk.vercel.app',
    repo: 'https://github.com/anuPhoenixbis/Roomify',
    stone: 'reality',
    stack: ['React', 'Puter', 'Generative AI', 'Three.js'],
    title: 'Roomify',
    text: 'Roomify turns a flat 2D room plan into a 3D visualisation you can look around. I built the React flow, the serverless backend on Puter and the generative render step. The hard part was keeping the saved room and the generated geometry in step, so I store the room once and rebuild the scene from that data.'
  },
  {
    id: nanoid(),
    img: 'https://images.pexels.com/photos/12883026/pexels-photo-12883026.jpeg?auto=compress&cs=tinysrgb&w=800',
    repo: 'https://github.com/anuPhoenixbis/Medical-Chatbot',
    stone: 'mind',
    stack: ['Python', 'LLM', 'Vector search', 'FastAPI'],
    title: 'AI-Powered Medical Chatbot',
    text: 'A medical question bot that answers from my own document set instead of guessing from memory. I built the FastAPI service, the ingestion script and the vector search over embedded chunks. The hard part was retrieval quality: chunk size and ranking changed the answers more than the model did.'
  },
  {
    id: nanoid(),
    img: Comfy_store,
    live: 'https://anubhavcomfystore.netlify.app/',
    repo: 'https://github.com/anuPhoenixbis/Comfy-Store',
    stone: 'space',
    stack: ['React', 'Redux', 'Tailwind'],
    title: 'Comfy Store',
    text: 'Comfy Store is a storefront with a catalogue, filters, a cart and a checkout view. I built it in React with Redux and Tailwind, and kept the cart in one store instead of in each page. The hard part was shared state: filters, the cart and the sidebar all change together, so there is one source of truth and every view reads from it.'
  },
  {
    id: nanoid(),
    img: FoodVision,
    live: 'https://foodvisionmini-anubhavstream.streamlit.app/',
    repo: 'https://github.com/anuPhoenixbis/Food_Vision_Mini',
    stone: 'mind',
    stack: ['PyTorch', 'Streamlit', 'Deep learning'],
    title: 'FoodVisionMini – Image Classification App',
    text: 'FoodVisionMini names a food from a photo. I trained a PyTorch model, exported it and wrapped it in a Streamlit app with upload and live prediction. The hard part was inference inside a small container: the app has to load the full model once and still answer quickly on a free tier.'
  },
  {
    id: nanoid(),
    img: Socket,
    live: 'https://chat-app-anubhav-1fd5a99cfb1e.herokuapp.com/',
    repo: 'https://github.com/anuPhoenixbis/ChatApp_SocketIO',
    stone: 'power',
    stack: ['Node.js', 'Socket.IO', 'Express'],
    title: 'Real-Time Chat Application (Socket.IO)',
    text: 'A chat app with live messages and an online user list. I built the Node, Express and Socket.IO server and the client that keeps the connection open. The hard part was delivery: when a client reconnects, messages must not repeat or vanish, so the server owns the order and the client asks for what it missed.'
  },
  {
    id: nanoid(),
    img: SocialMedia,
    live: 'https://sociableanubhav.netlify.app/',
    repo: 'https://github.com/anuPhoenixbis/Sociable_server',
    stone: 'power',
    stack: ['MERN', 'JWT', 'MongoDB'],
    title: 'Social Media App',
    text: 'Sociable is a social feed with accounts, posts and image uploads. I built the React client, the Express and MongoDB API, JWT login and the split deployment on Netlify and Render. The hard part was that split: CORS, environment values and a sleeping backend broke login until I made each failure visible.'
  },
  {
    id: nanoid(),
    img: Store,
    live: 'https://store-project-ashy.vercel.app/',
    repo: 'https://github.com/anuPhoenixbis/Store-Project',
    stone: 'reality',
    stack: ['Next.js', 'Prisma', 'Supabase', 'Clerk'],
    title: 'Store Project',
    text: 'A store with products, a cart and orders, built on the Next.js App Router. I built the Prisma schema, the Supabase data layer and the Clerk sign-in. The hard part was the money: cart and order totals must agree after every change, so I calculate them on the server from stored cart lines, never in the browser.'
  },
  {
    id: nanoid(),
    img: GitSearchUsers,
    repo: 'https://github.com/anuPhoenixbis/github_Search_users_project',
    stone: 'time',
    stack: ['React', 'GraphQL', 'Apollo'],
    title: 'Github Search Users',
    text: 'A small app to search GitHub accounts and read their profiles. I built the React screens and the Apollo Client queries against the GitHub GraphQL API. The hard part was the API contract: GraphQL returns a shape you must ask for exactly, so I wrote the query once and mapped every profile field in one place.'
  },
];

/**
 * Optional mapping for the downloaded Infinity Stones GLB.
 *
 * Leave these arrays empty if the model's object names already contain the
 * Stone names (space, mind, reality, power, time, soul). If Blender shows
 * different names, put the relevant object-name fragments here.
 */
