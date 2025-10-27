let overlay = document.getElementById("overlay");
let submit=document.getElementById(`submit`)
let finish_the_test_Structure=document.getElementsByClassName(`finish_the_test_Structure`)[0]
let Back_to_Home_finish_the_test_Structure=document.getElementsByClassName(`Back_to_Home_finish_the_test_Structure`)[0]
let Continue_the_Exam_finish_the_test_Structure=document.getElementsByClassName(`Continue_the_Exam_finish_the_test_Structure`)[0]
let Confirm_section_switch=document.getElementsByClassName(`Confirm_section_switch`)[0]
let Cancel_Confirm_section_switch=document.getElementsByClassName(`Cancel_Confirm_section_switch`)[0]
let switchParts=document.getElementById(`switchParts`)
let exit =document.getElementById(`exit`)
let Exit_prompt_Notification=document.getElementsByClassName(`Exit_prompt_Notification`)[0]
let Exit_prompt_Notification_btn=document.getElementsByClassName(`Exit_prompt_Notification_btn`)[0]
let Exit_prompt_Notification_none=document.getElementsByClassName(`Exit_prompt_Notification_none`)[0]
submit.onclick=function(){
    finish_the_test_Structure.style.display=`flex`
    overlay.style.display = "block";
    Back_to_Home_finish_the_test_Structure.onclick=function(){
        // window.location.href=`http://127.0.0.1:5500/nhom-1/flow5/html_flow5/Homepage.html`
          overlay.style.display = "none";
            finish_the_test_Structure.style.display=`none`
    }
    Continue_the_Exam_finish_the_test_Structure.onclick=function(){
         finish_the_test_Structure.style.display=`none`
         overlay.style.display = "none";
    }
}
switchParts.onclick=function(){
    Confirm_section_switch.style.display='flex'
    overlay.style.display = "block";
    Cancel_Confirm_section_switch.onclick=function(){
        Confirm_section_switch.style.display='none' 
        overlay.style.display = "none";
    }
}
exit.onclick=function(){
    Exit_prompt_Notification.style.display=`flex` 
    overlay.style.display = "block";
    Exit_prompt_Notification_none.onclick=function(){
        Exit_prompt_Notification.style.display=`none` 
        overlay.style.display = "none";
    }
    Exit_prompt_Notification_btn.onclick=function(){
        Exit_prompt_Notification.style.display=`none` 
        // window.location.href=`http://127.0.0.1:5500/nhom-1/flow3/pages/Subject_list.html`
        overlay.style.display = "none";
    }
}


