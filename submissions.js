const submissionList=document.getElementById("submissionList");
const search=document.getElementById("search");
const clearAll=document.getElementById("clearAll");

let submissions=JSON.parse(localStorage.getItem("triporaSubmissions"))||[];

function display(data){

submissionList.innerHTML="";

if(data.length===0){

submissionList.innerHTML=`
<div class="contact-card">
<h3>No submissions found.</h3>
</div>
`;

return;

}

data.forEach((item,index)=>{

submissionList.innerHTML+=`

<div class="contact-card"
style="margin-bottom:25px;text-align:left;">

<h3>Submission ${index+1}</h3>

<p><strong>👤 Name:</strong> ${item.name}</p>

<p><strong>📧 Email:</strong> ${item.email}</p>

<p><strong>💬 Message:</strong> ${item.message}</p>

<p><strong>📅 Submitted:</strong> ${item.date}</p>

<br>

<button
class="primary-btn"
onclick="deleteSubmission(${index})">
Delete
</button>

</div>

`;

});

}

display(submissions);

search.addEventListener("keyup",()=>{

const value=search.value.toLowerCase();

const filtered=submissions.filter(item=>
item.name.toLowerCase().includes(value)
);

display(filtered);

});

function deleteSubmission(index){

submissions.splice(index,1);

localStorage.setItem("triporaSubmissions",
JSON.stringify(submissions));

display(submissions);

}

const modal=document.getElementById("deleteModal");
const cancelBtn=document.getElementById("cancelBtn");
const confirmBtn=document.getElementById("confirmBtn");

clearAll.addEventListener("click",()=>{

modal.style.display="flex";

});

cancelBtn.addEventListener("click",()=>{

modal.style.display="none";

});

confirmBtn.addEventListener("click",()=>{

localStorage.removeItem("triporaSubmissions");

submissions=[];

display(submissions);

modal.style.display="none";

});