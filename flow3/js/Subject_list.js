let overlay = document.getElementById("overlay")
let beginTheTestNow = document.getElementsByClassName(`beginTheTestNow`)
let Notification_subject_list = document.getElementsByClassName(`Notification_subject_list`)[0]
let Go_back_structure=document.getElementsByClassName(`Go_back_structure`)[0]
let take_the_exam_structure=document.getElementsByClassName(`take_the_exam_structure`)[0]
// 
// let btn=document.getElementById(`btn`)
let Join_now_btn=document.getElementsByClassName(`Join_now_btn`)
for (let i = 0; i < beginTheTestNow.length; i++) {
    
    beginTheTestNow[i].onclick = function () {
        Notification_subject_list.style.display = `flex`
        overlay.style.display = "block";
        Go_back_structure.onclick=function(){
             Notification_subject_list.style.display = `none`
             overlay.style.display = "none";
        }
        take_the_exam_structure.onclick=function(){
            overlay.style.display = "none";
<<<<<<< HEAD
            // window.location.href=`/`
=======
            Notification_subject_list.style.display = `none`
            // window.location.href=`http://127.0.0.1:5500/nhom-1/flow3/pages/exams.html`
>>>>>>> cefb85af6990c24bc875fdae4fdde9570403e6ee
        }

    }
}
// for(let i =0;i<Join_now_btn.length;i++){
//     Join_now_btn[i].onclick=function(){
//         alert(`${i}`)
//     }
// }
