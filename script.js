const characters ={
  eleven:{
    img:"Characters/Eleven/banner.jpg",
    name:"Eleven",
    role:"The Telekinetic Hero",
    desc:"A mysterious girl with incredible powers, raised in a lab and struggling to find her place while protecting her friends from supernatural threats."
  },
  mike: {
    img: "Characters/Mike/banner.jpg",
    name: "Mike Wheeler",
    role: "The Loyal Friend",
    desc: "Mike is the heart of the group, always ready to lead and never afraid to risk everything for those he cares about."
  },
  dustin: {
    img: "Characters/Dustin/banner.jpg",
    name: "Dustin Henderson",
    role: "The Inventive Genius",
    desc: "Known for his intelligence, humor, and curiosity, Dustin often comes up with creative solutions to impossible problems."
  },
  lucas: {
    img: "Characters/Lucas/banner.jpg",
    name: "Lucas Sinclair",
    role: "The Brave Strategist",
    desc: "Cautious yet courageous, Lucas balances skepticism with quick thinking in dangerous situations."
  },
  will: {
    img: "Characters/Will/banner.jpg",
    name: "Will Byers",
    role: "The Boy from the Upside Down",
    desc: "After surviving the Upside Down, Will struggles with lingering trauma and strange visions."
  },
  max: {
    img: "Characters/Max/banner.jpg",
    name: "Max Mayfield",
    role: "The Fierce Skater",
    desc: "Max is bold, independent, and never afraid to stand up for herself or her friends."
  },
  hopper: {
    img: "Characters/Hopper/banner.jpg",
    name: "Jim Hopper",
    role: "The Protective Sheriff",
    desc: "Hopper is a tough, resourceful sheriff with a heart of gold, willing to do anything to protect Hawkins."
  },
  joyce: {
    img: "Characters/Joyce/banner.jpg",
    name: "Joyce Byers",
    role: "The Determined Mother",
    desc: "Joyce is relentless in uncovering the truth, especially when it comes to protecting her family."
  },
  nancy: {
    img: "Characters/Nancy/banner.jpg",
    name: "Nancy Wheeler",
    role: "The Fearless Investigator",
    desc: "Smart and determined, Nancy is always ready to uncover the truth, no matter the danger."
  },
  johnathan: {
    img: "Characters/Johnathan/banner.jpg",
    name: "Jonathan Byers",
    role: "The Quiet Photographer",
    desc: "Jonathan is observant, thoughtful, and protective of his loved ones."
  },
  steve: {
    img: "Characters/Steve/banner.jpg",
    name: "Steve Harrington",
    role: "The Unexpected Hero",
    desc: "From high school jock to unlikely hero, Steve has proven himself a loyal friend and fierce protector."
  },
  robin: {
    img: "Characters/Robin/banner.jpg",
    name: "Robin Buckley",
    role: "The Sharp-Witted Ally",
    desc: "Robin is witty, clever, and always ready with a sarcastic remark, while being brave in the face of danger."
  },
    vecna: {
    img: "Characters/Vecna/banner.jpg",
    name: "Vecna",
    role: "The Dark Sorcerer",
    desc: "A powerful and malevolent creature from the Upside Down, once human, now seeking to merge dimensions and spread chaos."
  },
  demogorgon: {
    img: "Characters/Demogorgon/banner.jpg",
    name: "Demogorgon",
    role: "The Monster from the Upside Down",
    desc: "A terrifying predatory creature that hunts in both Hawkins and the Upside Down."
  },
  brenner: {
    img: "Characters/Bernner/banner.jpg",
    name: "Dr. Martin Brenner",
    role: "The Manipulative Scientist",
    desc: "The ruthless head of Hawkins National Laboratory, responsible for experimenting on Eleven and other children."
  },
   erica:{ 
    img:"Characters/Erica/banner.jpg", 
    name:"Erica Sinclair", 
    role:"The Sharp Young Voice",
    desc:"Clever, outspoken, and fearless — Erica often steals the scene with wit and courage."
  },

  eddie:{
     img:"Characters/Eddie/banner.jpg",
      name:"Eddie Munson", 
      role:"The Rebel Guitarist",
    desc:"Leader of the Hellfire Club: loud, rebellious, and surprisingly loyal to his friends."
  },
  enzo:{
     img:"Characters/Enzo/banner.jpg",
      name:"Enzo",
       role:"The New Ally",
    desc:"A friendly, energetic presence (add your show-specific details here)."
  },
  karen:{
     img:"Characters/Karen/banner.jpg",
     name:"Karen Wheeler",
     role:"The Concerned Parent",
    desc:"Karen is protective and cares deeply for her family, often worrying for her children's safety."
  },
  mrclarke:{
     img:"Characters/Mr-Clarke/banner.jpg",
      name:"Mr. Clarke", 
      role:"The Encouraging Teacher",
    desc:"A supportive schoolteacher who values learning and helps students in tough times."
  },
  suzie:{
     img:"Characters/Suzie/banner.jpg", 
     name:"Suzie",
      role:"The Musical Match",
    desc:"Bright, cheerful, and musically talented — beloved by fans (and Dustin)."
  },
  billy:{
     img:"Characters/Billy/banner.jpg",
     name:"Billy Hargrove",
    role:"The Troubled Bully",
    desc:"Hot-headed and dangerous, Billy struggles with inner demons throughout the story."
  },
  bob:{ 
    img:"Characters/Bob/banner.jpg",
     name:"Bob Newby", 
     role:"The Kindhearted Nerd",
    desc:"Helpful, lovable, and brave — Bob sacrifices himself to protect others."
  },
  alexei:{ 
    img:"Characters/Dr-Alexei/banner.jpg",
     name:"Dr. Alexei",
      role:"The Gentle Russian",
    desc:"A sympathetic scientist who becomes an unexpected ally."
  },
  murray:{
     img:"Characters/Murray/banner.jpg",
      name:"Murray Bauman", 
      role:"The Conspiracy Ally",
    desc:"An eccentric investigator with a knack for crumbs of truth and a taste for drama."
  }
};

const modal = document.getElementById('characterModal');
const modalImg = document.getElementById('modal-img');
const modalName = document.getElementById('modal-name');
const modalRole = document.getElementById('modal-role');
const modalDesc = document.getElementById('modal-desc');
const closeBtn = document.querySelector('.close');
const playPauseBtn = document.getElementById('play-pause');
const audio = document.getElementById('theme-audio');

document.querySelectorAll('.read-more-btn').forEach(button =>{
  button.addEventListener('click', ()=>{
    const charKey = button.dataset.character;
    const char = characters[charKey];
    modalImg.src=char.img;
    modalName.textContent=char.name;
    modalRole.textContent=char.role;
    modalDesc.textContent=char.desc;
    modal.style.display='block';
  });
});

  closeBtn.addEventListener('click',()=>{
    modal.style.display = 'none'
  })


window.addEventListener('click',(event)=>{
    if(event.target == modal){
      modal.style.display='none';
    }
  })

playPauseBtn.addEventListener('click', ()=>{
  if(audio.paused){
    audio.play();
    playPauseBtn.textContent = '⏸'
  }
  else {
    audio.pause();
    playPauseBtn.textContent= ' ▶'
  }
})  
audio.addEventListener('ended', () => {
  playPauseBtn.textContent = '▶';
});

const quizQuestions = [
  {
      q: "How do you prefer to handle danger?",
    options: [
      { t: "Plan carefully and analyze", c: ["mike","jonathan","mrclarke","nancy"] },
      { t: "Jump in and protect friends", c: ["hopper","lucas","billy"] },
      { t: "Use wit and charm to defuse", c: ["steve","robin","bob"] },
      { t: "Think outside the box, strange methods", c: ["eleven","vecna","alexei"] }
    ]
  },
  {
    q: "Pick a hangout spot",
    options: [
      { t: "Arcade / Radio / Mall", c: ["max","dustin","steve"] },
      { t: "Basement with the squad", c: ["mike","dustin","lucas","will"] },
      { t: "Library or quiet place", c: ["nancy","mrclarke","jonathan"] },
      { t: "A secret hideout or lab", c: ["brenner","murray","enzo"] }
    ]
  },
  {
    q: "Your friends describe you as:",
    options: [
      { t: "Loyal and steady", c: ["mike","jonathan","will","bob"] },
      { t: "Funny and inventive", c: ["dustin","suzie","eddie"] },
      { t: "Tough and fearless", c: ["max","lucas","hopper","billy"] },
      { t: "Mysterious and intense", c: ["eleven","vecna","brenner"] }
    ]
  },
  {
    q: "Choose a skill you’d have",
    options: [
      { t: "Tech / Hacking", c: ["robin","murray","dustin","mrclarke"] },
      { t: "Fighting / Survival", c: ["hopper","lucas","eddie"] },
      { t: "Psychic / Strange power", c: ["eleven","vecna","alexei"] },
      { t: "Photography / Observant", c: ["jonathan","nancy","bob"] }
    ]
  },
  {
    q: "Pick a snack",
    options: [
      { t: "Eggos or something retro", c: ["eleven","mike","max"] },
      { t: "Pizza or burgers", c: ["steve","dustin","johnathan","eddie"] },
      { t: "Homemade comfort food", c: ["joyce","bob","hopper"] },
      { t: "Something edgy / energy drink", c: ["billy","enzo","murray"] }
    ]
  },
  {
    q: "What scares you most?",
    options: [
      { t: "Losing friends", c: ["mike","will","max","jonathan"] },
      { t: "The unknown/monsters", c: ["dustin","lucas","eleven","murray"] },
      { t: "Being powerless", c: ["eleven","bob","steve"] },
      { t: "Authority and experiments", c: ["brenner","murray","mrclarke"] }
    ]
  },
  {
    q: "Your role in a group would be:",
    options: [
      { t: "Leader / organizer", c: ["mike","hopper","nancy"] },
      { t: "Comic relief / morale", c: ["dustin","suzie","eddie"] },
      { t: "Brains / tech", c: ["mrclarke","murray","robin"] },
      { t: "Wildcard / powerful", c: ["eleven","vecna","billy"] }
    ]
  },
  {
    q: "Pick a soundtrack mood",
    options: [
      { t: "80s upbeat synth", c: ["dustin","steve","max"] },
      { t: "Dark/haunting", c: ["vecna","brenner","joyce"] },
      { t: "Melancholic/soft", c: ["jonathan","will","bob"] },
      { t: "Rebellious rock", c: ["eddie","billy","enzo"] }
    ]
  },
  {
    q: "Who would you call in an emergency?",
    options: [
      { t: "My best friend(s)", c: ["mike","dustin","lucas"] },
      { t: "The authority figure", c: ["hopper","mrclarke","brenner"] },
      { t: "Someone clever/techy", c: ["robin","murray","mrclarke"] },
      { t: "Someone unexpected and fierce", c: ["steve","max","eddie"] }
    ]
  },
  {
    q: "If the Upside Down appeared, what would you do?",
    options: [
      { t: "Protect people no matter what", c: ["hopper","joyce","mike"] },
      { t: "Research and find answers", c: ["mrclarke","murray","brenner"] },
      { t: "Use power to fight", c: ["eleven","vecna","alexei"] },
      { t: "Form a band and distract enemies", c: ["eddie","suzie","steve"] }
    ]
  }
  
];

let currentQ = 0;
let scores={};
const startBtn = document.getElementById("quiz-start");
const startScreen = document.getElementById("quiz-start-screen");
const quizContainer = document.getElementById("quiz-container");
const quizQuestion = document.getElementById("quiz-question");
const quizOptions = document.getElementById("quiz-options");
const quizProgress = document.getElementById("quiz-progress");
const resultSection = document.getElementById("quiz-result");
const resultImg = document.getElementById("result-img");
const resultName = document.getElementById("result-name");
const resultRole = document.getElementById("result-role");
const resultDesc = document.getElementById("result-desc");
const restartBtn = document.getElementById("quiz-restart");
const openCharBtn = document.getElementById("open-character");


//Start Quiz

startBtn.addEventListener('click',()=>{
  startScreen.style.display='none';
  quizContainer.style.display='block';
  currentQ=0;
  scores={};
  showQuestion();
})

//Show Question
function showQuestion(){
  const q= quizQuestions[currentQ];
  console.log(currentQ, quizQuestions);

  quizQuestion.textContent=q.q;
  quizOptions.innerHTML='';
  
  q.options.forEach((opt,i )=>{
    const btn=document.createElement('button');
    btn.className='quiz-option';
    btn.textContent=opt.t;
    btn.addEventListener('click',()=> selectOption(opt.c));
    quizOptions.appendChild(btn);
  });
  quizProgress.textContent = `Question ${currentQ +1} of ${quizQuestions.length}`;
}

//when option is selected
function selectOption(characterKeys){
  characterKeys.forEach(key=>{
    scores[key]=(scores[key]||0)+1
  });
  currentQ++
  if (currentQ<quizQuestions.length){
    quizContainer.style.opacity=0;
    setTimeout(()=>{
      showQuestion();
      quizContainer.style.opacity=1;
    },200);
  }
  else{
    showResult();
  }
}


function showResult(){
  quizContainer.style.display='none';
  const keys = Object.keys(scores);
  if(keys.length===0){
    resultName.textContent='No Result';
    resultRole.textContent='';
    resultDesc.textContent="You didn't answer any question."
    resultImg.src='';
    resultSection.style.display='block';
    return;
  }
  let top=keys[0];
  keys.forEach(k=>{
    if((scores[k]||0)>(scores[top]||0))
      top=k;
  })
  const maxScore= scores[top];
  const tie=keys.filter(k=>(scores[k]||0)===maxScore);
  if(tie.length>1) 
    top=tie[Math.floor(Math.random()*tie.length)];
  const char =characters[top]|| {
    img:'',name:"Unknown" ,role:'',desc:''
  };
  resultImg.src=char.img;
  resultName.textContent = char.name;
  resultRole.textContent = char.role;
  resultDesc.textContent = char.desc;
  resultSection.style.display = "block";

}
restartBtn.addEventListener("click", () => {
  resultSection.style.display = "none";
  startScreen.style.display = "block";
  window.scrollTo({ top: document.getElementById("quiz").offsetTop - 60, behavior: 'smooth' });
});

document.documentElement.style.scrollBehavior = "smooth";



