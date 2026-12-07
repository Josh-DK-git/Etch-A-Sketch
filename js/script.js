console.log("Testing");
let body=document.querySelector("body");
function generateDivs()
{
	let container=document.createElement("div");
	let widthScreen=window.innerWidth;
	let gridSpace=widthScreen/16-5;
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
	container.setAttribute("style","width:"+widthScreen.toString()+"px;height:"+widthScreen.toString()+"px;");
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
	}
}
generateDivs();
