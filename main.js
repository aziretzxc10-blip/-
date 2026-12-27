let monsters = [
    {
        id: 1,
        name: "Fire Dragon",
        element: "Огонь",
        rarity: "Легендарный",
        power: 95,
        hp: 100,
        image: "https://robohash.org/dragon?set=set2"
    },
    {
        id: 2,
        name: "Water Beast",
        element: "Вода",
        rarity: "Редкий",
        power: 75,
        hp: 100,
        image: "https://robohash.org/water?set=set2"
    },
    {
        id: 3,
        name: "Forest Monster",
        element: "Природа",
        rarity: "Обычный",
        power: 45,
        hp: 100,
        image: "https://robohash.org/forest?set=set2"
    },
    {
        id: 4,
        name: "Thunder Wolf",
        element: "Электричество",
        rarity: "Легендарный",
        power: 90,
        hp: 100,
        image: "https://robohash.org/wolf?set=set2"
    },
    {
        id: 5,
        name: "Ice Dragon",
        element: "Вода",
        rarity: "Редкий",
        power: 80,
        hp: 100,
        image: "https://robohash.org/ice?set=set2"
    },
    {
        id: 6,
        name: "Dark Monster",
        element: "Тьма",
        rarity: "Легендарный",
        power: 100,
        hp: 100,
        image: "https://robohash.org/dark?set=set2"
    },
    {
        id: 7,
        name: "Little Fire",
        element: "Огонь",
        rarity: "Обычный",
        power: 30,
        hp: 100,
        image: "https://robohash.org/fire?set=set2"
    },
    {
        id: 8,
        name: "Stone Golem",
        element: "Земля",
        rarity: "Редкий",
        power: 65,
        hp: 100,
        image: "https://robohash.org/golem?set=set2"
    },
    {
        id: 9,
        name: "Electric Bird",
        element: "Электричество",
        rarity: "Обычный",
        power: 55,
        hp: 100,
        image: "https://robohash.org/bird?set=set2"
    },
    {
        id: 10,
        name: "Shadow Dragon",
        element: "Тьма",
        rarity: "Легендарный",
        power: 98,
        hp: 100,
        image: "https://robohash.org/shadow?set=set2"
    }
];

let search = document.querySelector("#search");
let randomBtn = document.querySelector("#random");
let fightBtn = document.querySelector("#fight");
let info = document.querySelector("#info");
let arena = document.querySelector("#arena");
let collection = document.querySelector("#collection");
let total = document.querySelector("#total");

let favorities = [];
let wins = 0;


// СОЗДАНИЕ КАРТОЧКИ

function createCard(monster) {

    let card = document.createElement("div");
    card.classList.add("card");
    card.setAttribute("data-id", monster.id);

    let img = document.createElement("img");
    img.setAttribute("src", monster.image);
    img.setAttribute("alt", monster.name);

    let title = document.createElement("h3");
    title.textContent = monster.name;

    let element = document.createElement("p");
    element.textContent = "Стихия: " + monster.element;

    let rarity = document.createElement("p");
    rarity.textContent = "Редкость: " + monster.rarity;

    let power = document.createElement("p");
    power.textContent = "Сила: " + monster.power;

    let hp = document.createElement("p");
    hp.textContent = "HP: " + monster.hp;

    let favoriteBtn = document.createElement("button");

    if (favorities.includes(monster.id)) {
        favoriteBtn.textContent = "В избранном";
    } else {
        favoriteBtn.textContent = "В избранное";
    }

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Удалить";


    // ИЗБРАННОЕ

    favoriteBtn.addEventListener("click", function () {

        if (favorities.includes(monster.id)) {

            favorities = favorities.filter(function (id) {
                return id !== monster.id;
            });

        } else {

            favorities.push(monster.id);

        }

        renderMonsters();

    });


    // УДАЛЕНИЕ

    deleteBtn.addEventListener("click", function () {

        monsters = monsters.filter(function (item) {
            return item.id !== monster.id;
        });

        favorities = favorities.filter(function (id) {
            return id !== monster.id;
        });

        renderMonsters();

        info.textContent = "Монстр удален";

    });

    // ИЗМЕНЕНИЕ

    let editBtn = document.createElement("button")
    editBtn.textContent = "Изменить"

    let nameInput = document.createElement("input")
    nameInput.value = monster.name
    let powerInput = document.createElement("input")
    powerInput.type = "number";
    powerInput.value = monster.power;
    let hpInput = document.createElement("input")
    hpInput.type = "number"
    hpInput.value = monster.hp
    let saveBtn = document.createElement("button")
    saveBtn.textContent = "Сохранить"




    editBtn.addEventListener("click", function(){
        card.append(
            nameInput,
            powerInput,
            hpInput,
            saveBtn
        )
    })
    
    saveBtn.addEventListener("click", function(){
        if(nameInput.value.trim()===""){
            info.textContent = "Введите имя монстра"
            return;
        }
        if(
            powerInput.value === "" ||
            hpInput.value === "" ||
            Number(powerInput.value) < 0 ||
            Number(hpInput.value) < 0 
        ){
            info.textContent = "Введите правильное значение";
            return;
        }
        monster.name = nameInput.value.trim();
        monster.power = Number(powerInput.value)
        monster.hp = Number(hpInput.value)
        renderMonsters()
        info.textContent = "Монстр успешно изменён!"
    })

    card.append(
        img,
        title,
        element,
        rarity,
        power,
        hp,
        favoriteBtn,
        editBtn,
        deleteBtn
    );

    return card;
}


// ПОКАЗ МОНСТРОВ

function renderMonsters() {

    collection.innerHTML = "";

    monsters.forEach(function (monster) {

        let card = createCard(monster);

        collection.append(card);

    });

    total.textContent = monsters.length;

}


search.addEventListener("input", function(){
    let value = search.value.toLowerCase();
    let result = monsters.filter(function(monster){
        return monster.name.toLowerCase().includes(value)
    })
    collection.innerHTML = "";
    result.forEach(function(monster){
        collection.append(createCard(monster))
    })

    total.textContent = result.length
})

let favoriteesBtn = document.createElement("button")
favoriteesBtn.textContent = "Показать избранных"

document.body.insertBefore(favoriteesBtn,collection);
favoriteesBtn.addEventListener("click", function(monster){
    let result1 = monsters.filter(function(monster){
        return favorities.includes(monster.id)

    })
    collection.innerHTML = "";
    result1.forEach(function(monster){
        collection.append(createCard(monster))
    })
    total.textContent = result1.length
})





// ЗАПУСК

renderMonsters();