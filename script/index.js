
const createElement = arr => {
  const htmlElements =arr.map(el => `<span class="btn">${el}</span>`);
  return htmlElements.join(" ");
}


const loadLessons =()=> {
    fetch("https://openapi.programming-hero.com/api/levels/all")
    .then(res => res.json())
    .then(json => displayLesson(json.data));
}
const removeActive =()=>{
    const lessonButton = document.querySelectorAll(".lesson-btn");
    lessonButton.forEach(btn => btn.classList.remove("active"));
}

const loadLevelWord = (id)=>{
    
    const url =`https://openapi.programming-hero.com/api/level/${id}`;
    fetch(url)
    .then(res => res.json())
    .then(data => {
       removeActive(); //remove all active class
         const clickBtn =document.getElementById(`lesson-btn-${id}`);
         
         clickBtn.classList.add("active"); //add active class

        displayLevelWord(data.data)
    });
}

const loadWordDetail=(id) =>{
    const url =`https://openapi.programming-hero.com/api/word/${id}`;
    fetch(url)
    .then(res => res.json())
    .then(details => displayWordDetails(details.data));
}

const displayWordDetails =(word)=>{
    // console.log(word);
    const detailsBox =document.getElementById('details-container');

     detailsBox.innerHTML=`
        <div>
    <h2 class="text-2xl font-bold"> ${word.word} ( <i class="fa-solid fa-microphone"></i>    :${word.pronunciation})</h2>
   </div>

   <div>
     <h2 class="font-bold ">Meaning </h2>
     <p>${word.meaning}</p>
   </div>


   <div>
     <h2 class="font-bold ">Example </h2>
     <p>${word.sentence}</p>
   </div>


   <div>
     <h2 class="font-bold ">Synonym </h2>
      <div>${createElement(word.synonyms)}</div>

     </div>

     `

    document.getElementById("word_modal").showModal();
}

const displayLevelWord =(words)=> {
    
const wordContainer = document.getElementById("word-container");
wordContainer.innerHTML="";

if(words.length == 0){
   wordContainer.innerHTML=`
   <div class="text-center col-span-full rounded-xl py-10 space-y-6">

     <img class="mx-auto" src="./assets/alert-error.png" alt="">

  <p class="text-xl font-medium text-gray-400">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
  <h1 class="text-[35px] font-semibold">নেক্সট Lesson এ যান</h1>

</div>

   
   `;
 
}

words.forEach(word => {
    
 const card = document.createElement("div");


    card.innerHTML=` 
      <div class="bg-white rounded-xl shadow-sm text-center py-10 px-5 space-y-4 ">

    <h2 class="font-bold text-2xl">${word.word ? word.word : "শব্দ পাওয়া যায়নি"}</h2>
    <p class="font-semibold ">Meaning /Pronounciation </p>
    <div class="text-2xl font-medium">"${word.meaning ? word.meaning : "অর্থ পাওয়া যায়নি"} / ${word.pronunciation ? word.pronunciation : "প্রোনুন্সিয়েশন পাওয়া যায়নি"}" </div>
    <div class="flex justify-between items-center">

      <button onclick="loadWordDetail(${word.id})" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80] rounded-xl"> <i class="fa-solid fa-circle-info"></i></button>

      <button class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80] rounded-xl"> <i class="fa-solid fa-volume-high"></i></button>

    </div>



  </div>

    
    `;
    wordContainer.append(card);

})

}

const displayLesson = (lessons) => {
     
    // 1. get the container & empty
 
const levelContainer =document.getElementById("level1-container");
levelContainer.innerHTML = "";

    // 2. get into every loadLessons
lessons.forEach(lesson => {
    
    
    // 3. create Element

const btnDiv = document.createElement("div");
btnDiv.innerHTML = `

        <button id="lesson-btn-${lesson.level_no}" onClick="loadLevelWord(${lesson.level_no})"  class="btn btn-outline btn-primary lesson-btn">
        <i class="fa-solid fa-book-open"></i> Lesson - ${lesson.level_no}</button>

`;
    // 4. append tnto container

levelContainer.append(btnDiv);


});

};

loadLessons();

document.getElementById("btn-search").addEventListener("click", () => {
  removeActive();
  const input = document.getElementById("input-search");
  const searchValue = input.value.trim().toLowerCase() ;
  console.log(searchValue);
  
  fetch("https://openapi.programming-hero.com/api/words/all")
  .then(res => res.json())
  .then(data => {
    const allWords = data.data;
    console.log(allWords);
    const filterWords = allWords.filter((word) => word.word.toLowerCase().includes(searchValue)
  );
  displayLevelWord(filterWords);
      });
  
})
