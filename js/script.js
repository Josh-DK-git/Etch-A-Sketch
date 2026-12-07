console.log("Testing");
let body=document.querySelector("body");
function generateDivs(input)
{
	let container=document.createElement("div");
	let widthScreen=window.innerWidth;
	let heightScreen=window.innerHeight;
	let header=document.querySelector(".header");
	let gridSpace;
	let square=0;
	widthScreen=widthScreen-100;
	heightScreen=heightScreen-100;
	if(widthScreen<heightScreen)
	{
		gridSpace=widthScreen/16;
		square=widthScreen;
	}
	else
	{
		gridSpace=heightScreen/16;
		square=heightScreen;
	}
	
	for(let i=0;i<16;i++)
	{
		let mainDiv=document.createElement("div");
		mainDiv.setAttribute("class","gridA");
		for(let b=0;b<16;b++)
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
	for(let data of gridB)
	{
		data.setAttribute("style","width:"+gridSpace.toString()+"px;height:"+gridSpace.toString()+"px;")
		data.addEventListener("mouseover",(e)=>
		{
			data.style.backgroundColor="black";
		});
	}
}
generateDivs();
