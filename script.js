let q = [
["Q-->1 What is LibreOffice Writer?",{"Word processing software": true,"Spreadsheet software": false,"Database software": false,"Presentation tool": false}],
["Q-->2 Which bar shows document name?",{"Menu Bar": false,"Title Bar": true,"Status Bar": false,"Toolbar": false}],
["Q-->3 Shortcut to create new document?",{"Ctrl+S": false,"Ctrl+N": true,"Ctrl+O": false,"Ctrl+P": false}],
["Q-->4 Save command is used for?",{"Open file": false,"Save file": true,"Close file": false,"Print file": false}],
["Q-->5 Save As is used for?",{"Rename file": false,"Delete file": false,"Print file": false,"Save with new name": true}],

["Q-->6 Which option prints document?",{"Ctrl+P": true,"Ctrl+S": false,"Ctrl+X": false,"Ctrl+Z": false}],
["Q-->7 Undo shortcut?",{"Ctrl+Y": false,"Ctrl+Z": true,"Ctrl+C": false,"Ctrl+V": false}],
["Q-->8 Redo shortcut?",{"Ctrl+Z": false,"Ctrl+Y": true,"Ctrl+X": false,"Ctrl+S": false}],
["Q-->9 Copy shortcut?",{"Ctrl+X": false,"Ctrl+C": true,"Ctrl+V": false,"Ctrl+Z": false}],
["Q-->10 Paste shortcut?",{"Ctrl+X": false,"Ctrl+V": true,"Ctrl+C": false,"Ctrl+A": false}],

["Q-->11 Cut shortcut?",{"Ctrl+C": false,"Ctrl+X": true,"Ctrl+V": false,"Ctrl+Z": false}],
["Q-->12 Select all shortcut?",{"Ctrl+A": true,"Ctrl+S": false,"Ctrl+P": false,"Ctrl+O": false}],
["Q-->13 Bold shortcut?",{"Ctrl+B": true,"Ctrl+I": false,"Ctrl+U": false,"Ctrl+S": false}],
["Q-->14 Italic shortcut?",{"Ctrl+B": false,"Ctrl+I": true,"Ctrl+U": false,"Ctrl+P": false}],
["Q-->15 Underline shortcut?",{"Ctrl+B": false,"Ctrl+I": false,"Ctrl+U": true,"Ctrl+P": false}],

["Q-->16 Which aligns text left?",{"Left Align": true,"Right Align": false,"Center": false,"Justify": false}],
["Q-->17 Which aligns text center?",{"Left": false,"Center": true,"Right": false,"Justify": false}],
["Q-->18 Which aligns text right?",{"Left": false,"Center": false,"Right": true,"Justify": false}],
["Q-->19 Which aligns both sides?",{"Left": false,"Right": false,"Center": false,"Justify": true}],
["Q-->20 Font size changes using?",{"Font size option": true,"Status bar": false,"Menu only": false,"File menu": false}],

["Q-->21 Spell check shortcut?",{"F1": false,"F7": true,"F2": false,"F5": false}],
["Q-->22 AutoCorrect does?",{"Fix mistakes automatically": true,"Delete text": false,"Save file": false,"Print file": false}],
["Q-->23 Header appears?",{"Top of page": true,"Bottom of page": false,"Middle": false,"Side": false}],
["Q-->24 Footer appears?",{"Top": false,"Bottom": true,"Middle": false,"Side": false}],
["Q-->25 Page Setup used for?",{"Margins setting": true,"Delete file": false,"Open file": false,"Print file": false}],

["Q-->26 Print Preview shortcut?",{"Ctrl+Shift+O": false,"Ctrl+Shift+P": true,"Ctrl+P": false,"Ctrl+O": false}],
["Q-->27 PDF export is used for?",{"Convert to PDF": true,"Delete file": false,"Open file": false,"Edit text": false}],
["Q-->28 Insert table shortcut?",{"Ctrl+F12": true,"Ctrl+F1": false,"Ctrl+F2": false,"Ctrl+F3": false}],
["Q-->29 Rows go?",{"Horizontal": true,"Vertical": false,"Diagonal": false,"None": false}],
["Q-->30 Columns go?",{"Horizontal": false,"Vertical": true,"Diagonal": false,"None": false}],

["Q-->31 Merge cells means?",{"Combine cells": true,"Delete cells": false,"Split cells": false,"Copy cells": false}],
["Q-->32 Split cells means?",{"Divide cell": true,"Merge cell": false,"Delete": false,"Copy": false}],
["Q-->33 Bullets shortcut?",{"Shift+F12": true,"Ctrl+F12": false,"Alt+F12": false,"F12": false}],
["Q-->34 Numbering shortcut?",{"Shift+F12": false,"F12": true,"Ctrl+F12": false,"Alt+F12": false}],
["Q-->35 Find shortcut?",{"Ctrl+H": false,"Ctrl+F": true,"Ctrl+R": false,"Ctrl+E": false}],

["Q-->36 Replace shortcut?",{"Ctrl+F": false,"Ctrl+H": true,"Ctrl+R": false,"Ctrl+E": false}],
["Q-->37 Status bar shows?",{"Page info": true,"Menu": false,"Toolbar": false,"File": false}],
["Q-->38 Menu bar contains?",{"Menus": true,"Images": false,"Tables": false,"Charts": false}],
["Q-->39 Toolbar contains?",{"Icons": true,"Text only": false,"Images only": false,"None": false}],
["Q-->40 Sidebar used for?",{"Formatting": true,"Deleting": false,"Saving": false,"Printing": false}],

["Q-->41 Page layout includes?",{"Margins": true,"Audio": false,"Video": false,"Code": false}],
["Q-->42 Watermark is?",{"Background text": true,"Header": false,"Footer": false,"Image": false}],
["Q-->43 Table of contents shows?",{"Headings list": true,"Images": false,"Tables": false,"Charts": false}],
["Q-->44 Mail merge is used for?",{"Bulk letters": true,"Single doc": false,"Tables": false,"Charts": false}],
["Q-->45 Macro is?",{"Automated task": true,"Manual work": false,"Delete tool": false,"Print tool": false}],

["Q-->46 Track changes shortcut?",{"Ctrl+Shift+C": true,"Ctrl+C": false,"Ctrl+T": false,"Ctrl+M": false}],
["Q-->47 Comments shortcut?",{"Ctrl+C": false,"Ctrl+Alt+C": true,"Ctrl+Shift+C": false,"Ctrl+M": false}],
["Q-->48 Zoom option used for?",{"View size": true,"Font size": false,"Page size": false,"Print": false}],
["Q-->49 Page break shortcut?",{"Enter": false,"Ctrl+Enter": true,"Shift+Enter": false,"Alt+Enter": false}],
["Q-->50 Line spacing controls?",{"Space between lines": true,"Font size": false,"Margins": false,"Page size": false}],

["Q-->51 Indentation means?",{"Text shift": true,"Delete text": false,"Copy text": false,"Paste text": false}],
["Q-->52 Styles shortcut?",{"F5": false,"F11": true,"F7": false,"F1": false}],
["Q-->53 Highlight is used for?",{"Mark text": true,"Delete": false,"Print": false,"Save": false}],
["Q-->54 Insert image shortcut?",{"Ctrl+Shift+I": true,"Ctrl+I": false,"Alt+I": false,"Shift+I": false}],
["Q-->55 File extension of writer?",{".xls": false,".odt": true,".ppt": false,".exe": false}],

["Q-->56 Open file shortcut?",{"Ctrl+O": true,"Ctrl+S": false,"Ctrl+P": false,"Ctrl+N": false}],
["Q-->57 Close document shortcut?",{"Ctrl+W": true,"Ctrl+Q": false,"Ctrl+E": false,"Ctrl+R": false}],
["Q-->58 Help shortcut?",{"F2": false,"F1": true,"F3": false,"F4": false}],
["Q-->59 Navigator shortcut?",{"F5": true,"F1": false,"F7": false,"F11": false}],
["Q-->60 Save shortcut?",{"Ctrl+P": false,"Ctrl+S": true,"Ctrl+O": false,"Ctrl+N": false}],

["Q-->61 Which changes case?",{"Format": true,"Insert": false,"View": false,"File": false}],
["Q-->62 Which is default alignment?",{"Left": true,"Right": false,"Center": false,"Justify": false}],
["Q-->63 Backspace does?",{"Delete left": true,"Delete right": false,"Enter": false,"Shift": false}],
["Q-->64 Delete key does?",{"Delete left": false,"Delete right": true,"Shift": false,"Enter": false}],
["Q-->65 Border option is in?",{"Format": true,"Insert": false,"File": false,"Edit": false}],

["Q-->66 Zoom menu in?",{"Insert": false,"View": true,"Edit": false,"File": false}],
["Q-->67 Columns option in?",{"Insert": false,"Format": true,"File": false,"Edit": false}],
["Q-->68 Page number insert?",{"Insert": true,"File": false,"Edit": false,"View": false}],
["Q-->69 Hyperlink shortcut?",{"Ctrl+K": true,"Ctrl+H": false,"Ctrl+L": false,"Ctrl+J": false}],
["Q-->70 Redo shortcut?",{"Ctrl+Y": true,"Ctrl+Z": false,"Ctrl+S": false,"Ctrl+P": false}],

["Q-->71 Insert comment?",{"Insert": true,"File": false,"Edit": false,"View": false}],
["Q-->72 Formatting marks?",{"View": true,"Insert": false,"File": false,"Edit": false}],
["Q-->73 Change font?",{"Format": true,"Insert": false,"File": false,"Edit": false}],
["Q-->74 Justify alignment?",{"Left": false,"Right": false,"Center": false,"Justify": true}],
["Q-->75 Table insert?",{"Insert": true,"File": false,"Edit": false,"View": false}],

["Q-->76 Add row?",{"Insert": false,"Table": true,"File": false,"Edit": false}],
["Q-->77 Delete column?",{"Insert": false,"Table": true,"File": false,"Edit": false}],
["Q-->78 Split table?",{"Insert": false,"Table": true,"File": false,"Edit": false}],
["Q-->79 Merge table?",{"Insert": false,"Table": true,"File": false,"Edit": false}],
["Q-->80 Resize column?",{"Insert": false,"Table": true,"File": false,"Edit": false}],

["Q-->81 Align cell?",{"Insert": false,"Table": true,"File": false,"Edit": false}],
["Q-->82 Apply shading?",{"Insert": false,"Format": true,"File": false,"Edit": false}],
["Q-->83 Bullets option?",{"Insert": false,"Format": true,"File": false,"Edit": false}],
["Q-->84 Numbering option?",{"Insert": false,"Format": true,"File": false,"Edit": false}],
["Q-->85 TOC create?",{"Insert": true,"File": false,"Edit": false,"View": false}],

["Q-->86 TOC update?",{"File": false,"Edit": false,"Insert": false,"Right click update": true}],
["Q-->87 Track changes?",{"File": false,"Edit": true,"Insert": false,"View": false}],
["Q-->88 Accept changes?",{"File": false,"Edit": true,"Insert": false,"View": false}],
["Q-->89 Reject changes?",{"File": false,"Edit": true,"Insert": false,"View": false}],
["Q-->90 LibreOffice is?",{"Paid": false,"Closed": false,"Open source": true,"Hardware": false}],

["Q-->91 Writer used for?",{"Sheets": false,"Slides": false,"Documents": true,"DB": false}],
["Q-->92 Default font?",{"Arial": false,"Liberation Serif": true,"Times": false,"Calibri": false}],
["Q-->93 Page break menu?",{"Insert": true,"File": false,"Edit": false,"View": false}],
["Q-->94 Spell check?",{"F1": false,"F2": false,"F7": true,"F3": false}],
["Q-->95 Bold option?",{"Insert": false,"Format": true,"File": false,"Edit": false}],

["Q-->96 Italic option?",{"Insert": false,"Format": true,"File": false,"Edit": false}],
["Q-->97 Underline option?",{"Insert": false,"Format": true,"File": false,"Edit": false}],
["Q-->98 Copy option?",{"File": false,"Edit": true,"Insert": false,"View": false}],
["Q-->99 Paste option?",{"File": false,"Edit": true,"Insert": false,"View": false}],
["Q-->100 Cut option?",{"File": false,"Edit": true,"Insert": false,"View": false}]
];

        let index = 0;
        let total = 0;
        let answered = new Array(q.length).fill(false);
        let selectedAnswers = new Array(q.length).fill(null);
        let que = document.getElementById("question");
        let feedback = document.getElementById("feedback");
        let h2 = document.createElement("h2");
        que.appendChild(h2);

        let buttons = [];
        let s_btn;
        let h_solov=document.getElementById("h_solov");
        for(let i=1;i<=q.length;i++){
            s_btn=document.createElement("button");
             s_btn.id=`sbtn${i}`;
            s_btn.className="sbtn";
            s_btn.textContent=i;
            h_solov.appendChild(s_btn);
        }
let tbtn=document.getElementsByClassName("sbtn")

        for (let i = 0; i < 4; i++) {
            let btn = document.createElement("button");
            btn.className = "b";
            btn.addEventListener("click", () => ans(btn.textContent));
            que.appendChild(btn);
            buttons.push(btn);
        }
    

        function render() {
            let current = q[index];
            h2.textContent = current[0];
            let options = current[1];
            let keys = Object.keys(options);
            for (let i = 0; i < 4; i++) {
                buttons[i].textContent = keys[i];
                buttons[i].disabled = answered[index];
                buttons[i].style.backgroundColor = ""; 
            }
          
        }





        
        function next() {
            index++;
            if (index >= q.length) {
                index = 0;
            }
            render();
        }

        function privious() {
            index--;
            if (index < 0) {
                index = q.length - 1;
            }
            render();
        }

        function ans(selectedAns) {
            if (answered[index]) return;
            let options = q[index][1];
            selectedAnswers[index] = selectedAns;
            answered[index] = true;
            let temp=index+1;
            document.getElementById(`sbtn${temp}`).style.backgroundColor="green"
            if (options[selectedAns]) {
                total++;
            }
            render();
        }

        function submitQuiz() {
            total = 0; // Recalculate total
            for (let i = 0; i < q.length; i++) {
                let options = q[i][1];
                let correctAnswer = Object.keys(options).find(key => options[key]);
                if (selectedAnswers[i] === correctAnswer) {
                    total++;
                }
            }
            if(confirm("Do you want a  submit in this test")){
                 feedback.value = total;
                // feedback.style.color = "blue";
                document.getElementById("form_main").style.display="block";
                document.getElementById("quiz").style.display="none";
                document.getElementById("hh_solov").style.display="none";
                
                document.getElementById("time").style.display="none";
                showCorrectAnswers();
                
            }
        }

        function showCorrectAnswers() {
            let current = q[index];
            let options = current[1];
            let keys = Object.keys(options);
            let correctAnswer = keys.find(key => options[key]);

            for (let i = 0; i < 4; i++) {
                let btn = buttons[i];
                let btnText = btn.textContent;
                btn.disabled = true; // Disable buttons after submission
                
            }
        }

        // Whenever you render, if already submitted, show correct answer
        function render() {
            let current = q[index];
            h2.textContent = current[0];
            let options = current[1];
            let keys = Object.keys(options);
            for (let i = 0; i < 4; i++) {
                let btn = buttons[i];
                btn.textContent = keys[i];
                btn.disabled = answered[index];
                btn.style.backgroundColor = "";
            }
            feedback.textContent = "";

            // If quiz already submitted, show correct answer for this question
            if (feedback.textContent !== "") {
                showCorrectAnswers();
            }
        }
        
//rule start  
let check=document.getElementById("check_box");
let btn_info=document.getElementById("info__btn");
check.addEventListener('change', function(){
    if(this.checked){
        btn_info.style.display="block";
    }
    else{
        btn_info.style.display="none";
    }
});

function quiz_start(){
    document.getElementById("quiz").style.display="block";
    document.getElementById("hh_solov").style.display="block";
    document.getElementById("detail").style.display="none";
}





// rule end 

        function from_submit(){
            var roll_no=document.getElementById("roll").value;
            var Name=document.getElementById("name").value;
            var f_name=document.getElementById("f_name").value;
            var course=document.getElementById("course").value;
            if(roll_no =="" || Name =="" || f_name =="" || course ==""){
                alert("Please fill all info");
                return;
            }
            document.getElementById("quiz").style.display="none";
            let form_main=document.getElementById("form_main");
            let sub_msg=document.getElementById("sub_msg");
            form_main.style.display="none";
            sub_msg.style.display="block";
            //document.getElementById("form").style.display="block";
        }
    

// show pass 
let check_box=document.getElementById("remember");
let pass=document.getElementById("password")
check_box.addEventListener('change', function(){
    if(this.checked){
        pass.type="text";
    }
    else{
        pass.type="password";
    }
});
// end show password

//login user
let user_name="nscitm@123"
let password=979498;
let login_name=document.getElementById("user");
function login_usar(){
    if(pass.value==password && login_name.value==user_name){
        document.getElementById("detail").style.display="block";
        document.getElementById("login").style.display="none";
        //document.getElementById("quiz").style.display="block";
        

    }else{
        alert("invalid username and password");
    }
}

        let t=document.getElementById("time");
        let total_time=60*60;
        let min=59;
        let sec=60;
       


        function show_time(){
            if(sec==0){
                t.innerHTML="Time out -->"+min+": "+sec;
                sec=60;
                min--;
            }
            t.innerHTML="Time out -->"+min+": "+sec;
            sec--;
        }
    setInterval(show_time, 1000);
    let time_up=60000*60;
    setTimeout(function(){
        alert("your exam finished");
        t.style.display="none";
        submitQuiz();
        }, time_up)
            render();
            //information();


// API call for google sheets
const scriptURL = 'https://script.google.com/macros/s/AKfycbxoa7kcaJqCGD3UXkVMs8Ls5OF1MVFUOrH8VeN6ngioEF-nD2hGtcdOleyaUS4nm8eY/exec'
            const form = document.forms['google-sheet']
          
            form.addEventListener('submit', e => {
              e.preventDefault()
              fetch(scriptURL, { method: 'POST', body: new FormData(form)})
                .then(response => alert("Thanks you ! your test submited"))
                .catch(error => console.error('Error!', error.message))
            })
            function submit__msg(){
                

            }
