console.log("Testing");
let body=document.querySelector("body");
let input=16;
const sheet=document.styleSheets[0];


let container=document.createElement("div");
let widthScreen=window.innerWidth;
let heightScreen=window.innerHeight;
let header=document.querySelector(".header");
let gridSpace;
let gridSpaceADD;
let square=0;

function generateDivs(input)
{
	widthScreen=widthScreen-100;
	heightScreen=heightScreen-100;
	if(widthScreen<heightScreen)
	{
		gridSpaceADD=widthScreen;
		gridSpace=widthScreen/input;
		square=widthScreen;
	}
	else
	{
		gridSpaceADD=heightScreen;
		gridSpace=heightScreen/input;
		square=heightScreen;
	}
	
	for(let i=0;i<input;i++)
	{
		let mainDiv=document.createElement("div");
		mainDiv.setAttribute("class","gridA");
		for(let b=0;b<input;b++)
		{
			let secondaryDiv=document.createElement("div");
			secondaryDiv.setAttribute("class","gridB");
			mainDiv.appendChild(secondaryDiv);
		}
		container.appendChild(mainDiv);
	}
	body.appendChild(container);
	container.setAttribute("style","border:1px solid black;width:"+square.toString()+"px;height:"+square.toString()+"px;");
	let gridA=document.querySelectorAll(".gridA");
	let gridB=document.querySelectorAll(".gridB");
	console.log(gridB.length);
	for(let i=0;i<gridA.length;i++)
	{
		gridA[i].setAttribute("style","width:100%;height:"+gridSpace.toString()+"px;");
		console.log(gridA[i].style.height);
	}
	regenMouseOver(gridB);
}
generateDivs(input);
function regenMouseOver(gridB)
{
	//stylesheet.cssRules    rule.selectorText=".className"  rule.style.color="blue"

	for(let data of gridB)
	{
		data.addEventListener("mouseover",(e)=>
		{
			for(let rules of sheet.cssRules)
			{
				if(rules.selectorText===".gridB")
				{
					rules.style.width=gridSpace.toString()+"px;";
					rules.style.height=gridSpace.toString()+"px;";
					e.target.style.backgroundColor="black";
				}
			}
		});
	}
}
let btns=document.querySelectorAll(".pixels");
let exponentCancel=gridSpaceADD;
btns[0].addEventListener("click",(e)=>
{
	input=input+2;
	gridSpaceADD=exponentCancel/input;
	
	let mainDiv1=document.createElement("div");
	mainDiv1.setAttribute("class","gridA")
	
	let mainDiv2=document.createElement("div");
	mainDiv2.setAttribute("class","gridA");
	
	let mainDiv3=document.createElement("div");
	mainDiv3.setAttribute("class","gridA");	
	
	container.prepend(mainDiv1);
	container.appendChild(mainDiv2);
	let gridA=document.querySelectorAll(".gridA");
	for(let i=0;i<gridA.length;i++)
	{
		let gridB1=document.createElement("div");
		gridB1.setAttribute("style","width:"+gridSpaceADD.toString()+"px;height:"+gridSpaceADD.toString()+"px;");
		let gridB2=document.createElement("div");
		gridB2.setAttribute("style","width:"+gridSpaceADD.toString()+"px;height:"+gridSpaceADD.toString()+"px;");
		gridA[i].prepend(gridB1);
		gridA[i].appendChild(gridB2);
		gridA[i].setAttribute("style","width:100%;height:"+gridSpaceADD.toString()+"px;");
	}
	let gridB=document.querySelectorAll(".gridB");
	regenMouseOver(gridB);
});
btns[1].addEventListener("click",(e)=>
{
	input--;
});

