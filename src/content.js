// Every word on the page lives here, so it can be changed in one place.

export const ME = {
  name: 'Koduri Shripaad',
  email: 'shripaad17@gmail.com',
  whatsapp: 'https://wa.me/917893155092?text=' + encodeURIComponent("Hi Shripaad, I saw your website and I'd like to talk about a project."),
  linkedin: 'https://www.linkedin.com/in/shripaad-koduri/',
  instagram: 'https://www.instagram.com/shripaad_17/',
  github: 'https://github.com/shripaad1707'
};

export const NAV = [
  ['Portfolio', '#websites'],
  ['About', '#how-i-work'],
  ['Skills', '#skills'],
  ['Contact', '#contact']
];

export const SCREEN = [
  { title: 'STILLWOOD', sub: 'Furniture for Modern Living', img: 'img/hero/c-stillwood.webp', href: 'https://stillwood-main.vercel.app' },
  { title: 'VEX', sub: 'Sneaker Brand', img: 'img/hero/c-vex.webp', href: '#video' },
  { title: 'Lumino', sub: 'Compact Camera', img: 'img/hero/c-lumino.webp', href: 'https://lumino-main.vercel.app' },
  { title: 'Skyline Villas', sub: 'Real Estate', img: 'img/hero/c-skyline.webp', href: 'https://skylinevillas-puce.vercel.app/' }
];

export const SKILLS = [
  ['Websites', 'Fast, clear and built around what you sell', '#websites'],
  ['AI automation', 'Enquiries, emails and invoices handled', '#automation'],
  ['Video', 'Launch films and short ads', '#video'],
  ['3D models', 'Your product, from any angle', '#3d-models'],
  ['Apps', 'Software made for how you work', '#apps']
];

export const SITES = [
  { id: 'stillwood', name: 'Stillwood', text: 'A furniture maker’s site that opens inside a tablet and turns its pages like a book.', href: 'https://stillwood-main.vercel.app', poster: 'img/sites/stillwood.webp', clip: 'clips/stillwood.mp4' },
  { id: 'lumino', name: 'Lumino', text: 'A camera launch page. The 3D camera turns and opens as you scroll.', href: 'https://lumino-main.vercel.app', poster: 'img/sites/lumino.webp', clip: 'clips/lumino.mp4' },
  { id: 'skyline', name: 'Skyline Villas', text: 'A property site with a villa you can turn in 3D and an assistant that answers questions.', href: 'https://skylinevillas-puce.vercel.app/', poster: 'img/sites/skyline.webp', clip: 'clips/skyline.mp4' }
];

export const FILMS = {
  reel: { title: 'Showreel', src: 'films/showreel.mp4' },
  vexon: { id: 'vexon', title: 'VEXON H1', text: 'Launch film for a concept headphone brand.', more: 'The headphones are 3D, down to the parts inside the ear cup. The same 3D model is in every scene.', time: '1 min 30', poster: 'img/video/vexon.webp', clip: 'clips/vexon.mp4', src: 'films/vexon-film.mp4', captions: 'films/vexon-film.vtt' },
  nolen: { id: 'nolen', title: 'NOLEN Drift Shirt', text: 'Launch film for a concept clothing brand.', more: 'The cloth, the stitching and the buttons are all 3D. No shirt was sewn and no camera was used.', time: '1 min 04', poster: 'img/video/nolen.webp', clip: 'clips/nolen.mp4', src: 'films/nolen-film.mp4', captions: 'films/nolen-film.vtt' },
  vex: { id: 'vex', title: 'VEX One', text: 'Launch film for a running shoe.', time: '1 min 06', poster: 'img/video/vex.webp', clip: 'clips/vex.mp4', src: 'films/vex-film.mp4', captions: 'films/vex-film.vtt' },
  relay: { id: 'relay', title: 'Relay AI', text: 'Launch film for my own software.', time: '1 min 30', poster: 'img/video/relay.webp', clip: 'clips/relay.mp4', src: 'media/relay-film.mp4', captions: 'media/relay-film.vtt' }
};

export const ADS = [
  { id: 'ad1', title: 'Skin balm, ten second ad', poster: 'img/video/ad1.webp', clip: 'media/ugc-ad1.mp4' },
  { id: 'ad2', title: 'Hot sauce, ten second ad', poster: 'img/video/ad2.webp', clip: 'media/ugc-ad2.mp4' },
  { id: 'ad3', title: 'Deodorant cream, ten second ad', poster: 'img/video/ad3.webp', clip: 'media/ugc-ad3.mp4' },
  { id: 'ad4', title: 'Body butter, ten second ad', poster: 'img/video/ad4.webp', clip: 'media/ugc-ad4.mp4' }
];

export const MODELS = [
  { name: 'VEXON H1', kind: 'Wireless headphones', shots: [['img/3d/vexon_q.webp', 'The headphones from the front left'], ['img/3d/vexon_parts.webp', 'The ear cup opened into its parts'], ['img/3d/vexon_port.webp', 'The buttons and the charging port']] },
  { name: 'VEX One', kind: 'Running shoe', shots: [['img/3d/vex_front3.webp', 'Front view of the shoe'], ['img/3d/vex_side.webp', 'Side view of the shoe'], ['img/3d/vex_heel.webp', 'Heel of the shoe']] },
  { name: 'Lumino One', kind: 'Compact camera', site: 'https://lumino-main.vercel.app', shots: [['img/3d/lumino_q.webp', 'Front view of the camera'], ['img/3d/lumino_back.webp', 'Back of the camera with its screen'], ['img/3d/lumino_top.webp', 'The camera from above']] },
  { name: 'Skyline Villas', kind: 'Three-storey home', site: 'https://skylinevillas-puce.vercel.app/', shots: [['img/3d/villa_q.webp', 'The villa and its garden'], ['img/3d/villa_close.webp', 'The front of the villa'], ['img/3d/villa_air.webp', 'The villa from above']] }
];

export const CHAT = [
  ['them', 'so can i schedule a visit tmr?'],
  ['bot', 'Here are some available slots for your site visit:', ['1. Tue, 26 May at 10:00 am', '2. Tue, 26 May at 11:00 am', '3. Tue, 26 May at 12:00 pm', '4. Tue, 26 May at 1:00 pm']],
  ['them', 'slot4'],
  ['bot', 'Your site visit has been successfully confirmed']
];

export const EMAILS = [
  ['Need AI Automation for Lead Follow-Up', 'Hot', 'Replied'],
  ['Looking for CRM & Automation Support', 'Warm', 'Replied'],
  ['We Will Connect Next Month', 'Warm', 'Pending']
];

export const INVOICES = [
  ['INV-RE-001', 'Rahul Sharma', '₹86,15,000', 'Completed'],
  ['INV-RE-002', 'Priya Reddy', '₹62,80,000', 'Completed'],
  ['INV-RE-003', 'Arjun Kumar', '₹45,80,000', 'Pending']
];

// one product, step by step
export const FLOW = [
  { title: 'I build it in 3D', text: 'Your product is modelled once in Blender. Everything after this uses the same model.', img: 'img/3d/vex_front3.webp', alt: 'A 3D model of a running shoe' },
  { title: 'I film the model', text: 'The same model becomes the launch film and the short ads. No studio, no shoot day.', img: 'img/video/vex.webp', alt: 'The same shoe landing in rain, from its launch film' },
  { title: 'I build the website around it', text: 'The model turns on the page as people scroll, with short clips from the film beside it.', img: 'img/sites/lumino.webp', alt: 'The Lumino website, built around a 3D camera', href: 'https://lumino-main.vercel.app' },
  { title: 'I automate the replies', text: 'When people ask about it, they get an answer, and you get the lead.', chat: true }
];

export const STEPS = [
  ['Tell me what you need', 'A message is enough. I reply within one working day.'],
  ['Agree a plan and a fixed price', 'You know the cost and the date before anything starts.'],
  ['See it while I build it', 'You get early versions and tell me what to change.'],
  ['Go live', 'I launch it with you and hand over everything.']
];
