export type Project = {slug:string;title:string;category:string;summary:string;description:string;technologies:string[];theme:string;cover:string;gallery:string;status:'Personal project'|'Concept';featured:boolean;live?:string;github?:string;approach:{title:string;text:string}[]};
export const projects:Project[]=[
 {slug:'cineverse',title:'CineVerse',category:'MOVIE DISCOVERY',summary:'A little less searching. A little more cinema.',description:'A movie discovery experience for exploring films and television. CineVerse brings featured titles, ratings and a personal library into a dark, cinema-inspired interface. It is a discovery application, not a streaming service.',technologies:['HTML','CSS','JavaScript','Firebase','TMDB API'],theme:'cinema',cover:'/mockups/cineverse-wide.webp',gallery:'/mockups/cineverse-detail.webp',status:'Personal project',featured:true,live:'https://cineverse-uu.vercel.app',approach:[{title:'Discovery first',text:'The featured title establishes a clear starting point, with movie collections providing a more visual way to explore.'},{title:'A focused interface',text:'A dark palette and restrained accent color give the film artwork room to lead the page.'},{title:'Connected content',text:'The project brings together JavaScript, TMDB data and Firebase, with its original technology stack preserved.'}]},
 {slug:'freelancerflow',title:'FreelancerFlow',category:'PRODUCTIVITY / WEB APPLICATION',summary:'Room for the work. Space for everything else.',description:'A workspace for independent work, bringing clients, projects, tasks, deadlines and invoices into one overview. The interface uses clear navigation and a consistent dashboard layout to keep everyday administration easy to find.',technologies:['HTML','CSS','JavaScript','Firebase'],theme:'workspace',cover:'/mockups/freelancerflow-wide.webp',gallery:'/mockups/freelancerflow-detail.webp',status:'Personal project',featured:true,live:'https://freelancer-flow-ruddy.vercel.app',approach:[{title:'A single overview',text:'Project, client and invoice information is grouped into a common workspace with an overview at its centre.'},{title:'Consistent navigation',text:'A persistent sidebar connects clients, projects, tasks, deadlines and business administration.'},{title:'Quiet visual hierarchy',text:'Muted surfaces, violet highlights and clear labels distinguish navigation, actions and supporting information.'}]}
,{"slug":"pick-and-wear","title":"Pick & Wear","category":"E-COMMERCE INTERFACE","summary":"A lifestyle storefront with category browsing, product search and a shopping cart.","description":"A multi-page storefront presenting fashion, accessories, technology and lifestyle products. The JavaScript source implements product rendering, search, a cart and a wishlist, with browser storage for cart and wishlist state.","technologies":["HTML5","CSS3","JavaScript"],"theme":"workspace","cover":"/images/projects/pick-and-wear.webp","gallery":"/images/projects/pick-and-wear.webp","status":"Personal project","featured":true,"live":"https://pick-and-wear.vercel.app/","approach":[{"title":"The experience","text":"Product and category browsing."},{"title":"The interaction","text":"Product search."},{"title":"The implementation","text":"Cart and wishlist stored in the browser."}]},
{"slug":"my-blog-app","title":"My Blog App","category":"REACT LEARNING PROJECT","summary":"A React practice app for writing, editing and reacting to posts.","description":"A learning project built with React and Vite. Posts can be created, edited and deleted, and readers can switch between like and dislike reactions. Post data lives in React state and resets when the page reloads.","technologies":["React","JavaScript","CSS3","Material UI"],"theme":"workspace","cover":"/images/projects/blog.webp","gallery":"/images/projects/blog.webp","status":"Personal project","featured":true,"live":"https://stately-tartufo-954fdc.netlify.app/","approach":[{"title":"The experience","text":"Create, edit and delete posts."},{"title":"The interaction","text":"Like and dislike reactions."},{"title":"The implementation","text":"Form validation."}]},
{"slug":"notes-app","title":"Notes App","category":"JAVASCRIPT LEARNING PROJECT","summary":"A notes app with email sign-in and note creation using Firebase.","description":"A JavaScript practice project with registration, login and logout using Firebase Authentication. Notes are created in Firestore and displayed with their author and timestamp. The supplied screenshot shows the notes dashboard.","technologies":["HTML5","CSS3","JavaScript","Firebase"],"theme":"workspace","cover":"/images/projects/notes.webp","gallery":"/images/projects/notes.webp","status":"Personal project","featured":true,"live":"https://magenta-florentine-24d311.netlify.app/","approach":[{"title":"The experience","text":"Email and password authentication."},{"title":"The interaction","text":"Create and display notes."},{"title":"The implementation","text":"Firestore data storage."}]}
];
export type Graphic = {file:string;title:string;type:string;category:string;width:number;height:number};
export const graphics:Graphic[] = [
  {
    "file": "/images/burger.webp",
    "title": "Burger — promotional poster",
    "type": "Food & beverage",
    "category": "Poster & Visual Design",
    "width": 764,
    "height": 1080
  },
  {
    "file": "/images/nexify.webp",
    "title": "Nexify — social campaign study",
    "type": "Social media",
    "category": "Poster & Visual Design",
    "width": 800,
    "height": 1000
  },
  {
    "file": "/images/karachi.webp",
    "title": "Discover Karachi — travel poster",
    "type": "Travel & editorial",
    "category": "Poster & Visual Design",
    "width": 800,
    "height": 800
  },
  {
    "file": "/images/new-year.webp",
    "title": "New Year — typography study",
    "type": "Poster design",
    "category": "Poster & Visual Design",
    "width": 800,
    "height": 1000
  },
  {
    "file": "/images/projects/pure-roots-flyer.webp",
    "title": "Pure Roots — A5 flyer",
    "type": "Print design",
    "category": "Branding & Print",
    "width": 864,
    "height": 1226
  },
  {
    "file": "/images/projects/pure-roots-billboard.webp",
    "title": "Pure Roots — billboard",
    "type": "Outdoor advertising",
    "category": "Branding & Print",
    "width": 1600,
    "height": 1095
  },
  {
    "file": "/images/projects/pure-roots-standee.webp",
    "title": "Pure Roots — standee",
    "type": "Print design",
    "category": "Branding & Print",
    "width": 720,
    "height": 1440
  },
  {
    "file": "/images/projects/pure-roots-id.webp",
    "title": "Pure Roots — identity cards",
    "type": "Brand identity",
    "category": "Branding & Print",
    "width": 1132,
    "height": 1800
  },
  {
    "file": "/images/projects/pure-roots-social.webp",
    "title": "Pure Roots — social campaign",
    "type": "Social media",
    "category": "Branding & Print",
    "width": 1254,
    "height": 1254
  },
  {
    "file": "/images/projects/pure-roots-stationery.webp",
    "title": "Pure Roots — stationery",
    "type": "Brand identity",
    "category": "Branding & Print",
    "width": 816,
    "height": 1297
  },
  {
    "file": "/images/projects/pure-roots-visiting.webp",
    "title": "Pure Roots — business cards",
    "type": "Brand identity",
    "category": "Branding & Print",
    "width": 1600,
    "height": 911
  },
  {
    "file": "/images/projects/car-wash.webp",
    "title": "Drive In, Drive Out — car wash",
    "type": "Advertising study",
    "category": "Poster & Visual Design",
    "width": 1600,
    "height": 914
  },
  {
    "file": "/images/projects/double-exposure.webp",
    "title": "Double Exposure — portrait study",
    "type": "Photo composition",
    "category": "Poster & Visual Design",
    "width": 1500,
    "height": 1477
  },
  {
    "file": "/images/projects/smart-watch.webp",
    "title": "Smart Move — smartwatch",
    "type": "Product advertising",
    "category": "Poster & Visual Design",
    "width": 1600,
    "height": 1600
  },
  {
    "file": "/images/projects/next-cola.webp",
    "title": "NEXT Cola — product poster",
    "type": "Food & beverage",
    "category": "Poster & Visual Design",
    "width": 1600,
    "height": 1600
  },
  {
    "file": "/images/projects/design-trends.webp",
    "title": "Design Trends — editorial graphic",
    "type": "Social media",
    "category": "Poster & Visual Design",
    "width": 865,
    "height": 1080
  },
  {
    "file": "/images/projects/instagram-bio.webp",
    "title": "Instagram Bio Audit — social graphic",
    "type": "Social media",
    "category": "Poster & Visual Design",
    "width": 1080,
    "height": 1350
  },
  {
    "file": "/images/projects/next-studio-banner.webp",
    "title": "NEXT Studio — brand banner",
    "type": "Brand presentation",
    "category": "Studio & Identity",
    "width": 1600,
    "height": 900
  },
  {
    "file": "/images/projects/next-studio-dark.webp",
    "title": "NEXT Studio — dark identity",
    "type": "Logo design",
    "category": "Studio & Identity",
    "width": 1600,
    "height": 1600
  },
  {
    "file": "/images/projects/next-studio-light.webp",
    "title": "NEXT Studio — light identity",
    "type": "Logo design",
    "category": "Studio & Identity",
    "width": 1600,
    "height": 1600
  },
  {
    "file": "/images/projects/next-studio-workspace.webp",
    "title": "NEXT Studio — neon workspace",
    "type": "Brand visualization",
    "category": "Studio & Identity",
    "width": 1600,
    "height": 900
  },
  {
    "file": "/images/projects/next-studio-desk.webp",
    "title": "NEXT Studio — creative desk",
    "type": "Brand visualization",
    "category": "Studio & Identity",
    "width": 1600,
    "height": 533
  }
];
export const archiveGraphics = [
 '/images/projects/pure-roots-visiting.webp',
 '/images/projects/next-cola.webp',
 '/images/burger.webp',
 '/images/projects/pure-roots-social.webp',
 '/images/projects/pure-roots-billboard.webp',
 '/images/projects/smart-watch.webp',
 '/images/projects/car-wash.webp',
 '/images/projects/next-studio-banner.webp',
].map(file => graphics.find(art => art.file === file)!);
