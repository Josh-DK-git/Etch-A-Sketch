//console.log("Testing");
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

if(widthScreen<=900)
{
	let h1Heading=document.querySelector("h1");
	h1Heading.remove();
	let h1=document.createElement("h1");
	h1.textContent="Etch A_Sketch";
	body.prepend(h1);
}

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
	
	container.setAttribute("style","background-color:white;border:5px dashed black;width:"+square.toString()+"px;height:"+square.toString()+"px;");
	let gridA=document.querySelectorAll(".gridA");
	let gridB=document.querySelectorAll(".gridB");
	//console.log(gridB.length);
	for(let i=0;i<gridA.length;i++)
	{
		//gridA[i].setAttribute("style","width:100%;height:"+gridSpace.toString()+"px;");
		let space=gridSpace.toString()+"px";
		//gridA[i].style.height=space;
		
		//console.log(gridA[i].style.height);
	}
	for(let grid of sheet.cssRules)
	{
		if(grid.selectorText===".gridA")
		{
			let space=gridSpace.toString()+"px";
			grid.style.height=space;
		}
	}
	//regenMouseOver(gridB);
}
let cells=new Array();
generateDivs(input);
function regenMouseOver()
{
	
	let gridB=document.querySelectorAll(".gridB");
	//stylesheet.cssRules    rule.selectorText=".className"  rule.style.color="blue"
	for(let i=0;i<gridB.length;i++)
	{
		//console.log(cells[i]);
		
		
			gridB[i].addEventListener("mouseover",black);
			cells[i]=i;
		
		
	}
}
let gribBA=document.querySelectorAll(".gridB");

let btns=document.querySelectorAll(".pixels");
let exponentCancel=gridSpaceADD;
let stop=false;
btns[0].addEventListener("click",(e)=>
{
	let switch1=true;
	input=input+2;
	gridSpaceADD=exponentCancel/input;
	let pixels=gridSpaceADD.toString()+"px";
	console.log(pixels);
	let mainDiv1=document.createElement("div");
	mainDiv1.setAttribute("class","gridA")
	
	let mainDiv2=document.createElement("div");
	mainDiv2.setAttribute("class","gridA");
	//create 16 elements + 2 each time the user increases 
	let enter=false;
	let arrayA=new Array();
	let arrayB=new Array();
	for(let i=0;i<input;i++)
	{	
		//console.log(i);
 		let gridBA=document.createElement("div");
		gridBA.setAttribute("class","gridB");
		let gridBB=document.createElement("div");
		gridBB.setAttribute("class","gridB");
		if(onOff==false)
		{	
			gridBB.addEventListener("mouseover",black);
			gridBA.addEventListener("mouseover",black);
		}
		//arrayA[i]=gridBA;
		//arrayB[i]=gridBB;
		mainDiv1.append(gridBA);
		mainDiv2.append(gridBB);
		if(i<input-1)
		{
			
			container.prepend(mainDiv1);
			container.appendChild(mainDiv2);
			for(let grid of sheet.cssRules)
			{	
				//console.log("entered");
				if(grid.selectorText==".gridB")
				{
					//console.log(grid.selectorText);
					//console.log(pixels);
					grid.style.height=pixels;
					grid.style.width=pixels;
					grid.style.padding="0";
					grid.style.margin="0";
				}
			}
		}
		let gridBA1=document.createElement("div");
		let gridBB1=document.createElement("div");
		gridBB1.setAttribute("class","gridB");
		gridBA1.setAttribute("class","gridB");
		arrayA[i]=gridBA1;
		arrayA[i]=gridBB1;
	}
	let iA=0;
	
	let gridAA=document.querySelectorAll(".gridA");
	//console.log(gridAA.length);
	for(let i=1;i<gridAA.length-1; i++)
	{
		//console.log("Testing");
		let gridB1=document.createElement("div");
		let gridB2=document.createElement("div");
		gridB1.setAttribute("class","gridB");
		gridB2.setAttribute("class","gridB");
		if(onOff==false)
		{	
			gridB1.addEventListener("mouseover",black);
			gridB2.addEventListener("mouseover",black);
		}
		gridAA[i].appendChild(gridB1);
		gridAA[i].prepend(gridB2);
		
	}
	for(let grid of sheet.cssRules)
	{
		console.log(grid.selectorText);
		if(grid.selectorText===".gridA")
		{
			grid.style.height=pixels;
			grid.style.padding="0";
			grid.style.margin="0";
			
		}
	}
	//regenMouseOver(gridB,switch1);
	
});
btns[1].addEventListener("click",(e)=>
{
	let gridA=document.querySelectorAll(".gridA");
	//gridSpaceAdd input
	//gridspace is a stored size input is the multiplecation variable
	input=input-2;
	let gridSpaceAdd1=exponentCancel/input;
	console.log(input);
	console.log(gridSpaceADD);
	let val=gridSpaceAdd1.toString()+"px";
	try
	{	
		gridA[0].remove();
		gridA[gridA.length-1].remove();
		console.log(gridA.length);
		let len=gridA.length;
		for(let i=0;i<len;i++)
		{
			let gridB=gridA[i].children;
			for(let i1=0;i1<gridB.length;i1++)
			{
				if(i1==0 || i1==gridB.length-1)
				{
					gridB[i1].remove();
				}
			}
		}
		for(let grid of sheet.cssRules)
		{
			console.log(val);
			if(grid.selectorText==".gridA")
			{
				grid.style.height=val;
				//grid.style.width=val;
			}
			if(grid.selectorText==".gridB")
			{
				grid.style.width=val;
				grid.style.height=val;
			}
		}
	}
	catch(err)
	{
		console.log(err);
	}
});
let randomColor=()=>
{
	let r=Math.floor(Math.random()*255);
	let g=Math.floor(Math.random()*255);
	let b=Math.floor(Math.random()*255);
	let string="rgb("+r.toString()+","+g.toString()+","+b.toString()+")";
	//console.log(string);
	return string;
};
let mouse1=mouseIn(randomColor());
let mouse2=mouseOut("white");
function mouseOut(color)
{
	return (val)=>{val.target.style.backgroundColor=color};
}
function mouseIn(color)
{
	return (val)=>{val.target.style.backgroundColor=randomColor()};
}
let reset=document.querySelector(".Reset");

function resetFunc()
{
	
	let gridBs=document.querySelectorAll(".gridB");
	for(let i=0;i<gridBs.length;i++)
	{
		gridBs[i].style.backgroundColor="white";
		gridBs[i].addEventListener("mouseenter",mouse1);
		gridBs[i].addEventListener("mouseleave",mouse2);
	}
}

reset.addEventListener("click",(e)=>
{
	resetFunc();
	
});

let ctrl=document.querySelector(".ctrl");
const black=colorChange("black");
function colorChange(color)
{
	console.log(stop);
	if(stop==false)
		return (e)=>{e.target.style.backgroundColor=color};
	else
		return (e)=>{};
}

function activate()
{
	stop=false;
	let gridBa=document.querySelectorAll(".gridB");
	for(let i=0;i<gridBa.length;i++)
	{
		gridBa[i].removeEventListener("mouseenter",mouse1);
		gridBa[i].removeEventListener("mouseleave",mouse2);
	}
	regenMouseOver();
	
}
function deActivate()
{
	let gridB=document.querySelectorAll(".gridB");
	for(let i=0;i<gridB.length;i++)
	{
		gridB[i].removeEventListener("mouseover",black);
		if(gridB[i].style.backgroundColor!=="black")
		{
			gridB[i].addEventListener("mouseenter",mouse1);
			gridB[i].addEventListener("mouseleave",mouse2)
		}
	}
}
let onOff=true;
window.addEventListener("keydown",(e)=>
{
	if(e.key=="Alt")
	{
		resetFunc();
	}
});

window.addEventListener("keydown",(e)=>
{
	
	if(e.key=="Control")
	{
		switch(onOff)
		{
			case true :
			{
				onOff=false;
				activate();
			}
			break;
			case false :
			{
				onOff=true;
				deActivate()
			}
			break;
		}
	}
});
ctrl.addEventListener("click",(e)=>
{
	console.log(onOff+"Activation Methods");
	switch(onOff)
	{
		case true :
		{
			onOff=false;
			activate();
		}
		break;
		case false :
		{
			onOff=true;
			deActivate()
		}
		break;
	}
});
