function SetSpeed()
{ 
	if (document.querySelector(".ad-showing") !== null)
	{
		document.querySelector('video').playbackRate = 16.0;
	}
	else
	{
		document.querySelector('video').playbackRate = 1.0;
	}
}

setInterval(SetSpeed, 1000);