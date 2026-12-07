console.log("Testing");
let body=document.querySelector("body");
function generateDivs()
{
	for(let i=0;i<16;i++)
	{
		let div=document.createElement("div");
		div.setAttribute("class","gridA");
		body.appendChild(div);
	}
}
generateDivs();
