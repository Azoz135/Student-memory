let lang = "ar";

function login(){
    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;

    if(name === "" || age === ""){
        alert("املأ البيانات");
        return;
    }

    localStorage.setItem("user", name);
    window.location.href = "dashboard.html";
}

function logout(){
    localStorage.clear();
    window.location.href = "index.html";
}

// عرض الاسم
if(document.getElementById("welcome")){
    let user = localStorage.getItem("user");
    document.getElementById("welcome").innerText = "مرحباً " + user;
}

// المؤقت
let time = 1500;
let timer;
let running = false;
let sessions = 0;
let minutes = 0;
let study = true;

function updateTimer(){
    let m = Math.floor(time/60);
    let s = time%60;
    document.getElementById("timer").innerText =
    (m<10?"0":"")+m+":"+(s<10?"0":"")+s;
}

function start(){
    if(running) return;
    running = true;

    timer = setInterval(()=>{
        time--;
        minutes++;

        document.getElementById("minutes").innerText = "الدقائق: " + minutes;

        updateTimer();

        if(time<=0){
            clearInterval(timer);
            running=false;

            if(study){
                sessions++;
                document.getElementById("sessions").innerText = "الجلسات: " + sessions;
                alert("راحة 😎");
                time = 300;
            } else {
                alert("ارجع ذاكر 🔥");
                time = 1500;
            }

            study = !study;
            updateTimer();
        }

    },1000);
}

function pause(){
    clearInterval(timer);
    running=false;
}

function reset(){
    clearInterval(timer);
    running=false;
    time=1500;
    sessions=0;
    minutes=0;
    study=true;

    updateTimer();
    document.getElementById("sessions").innerText = "الجلسات: 0";
    document.getElementById("minutes").innerText = "الدقائق: 0";
}

updateTimer();