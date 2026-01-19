/******************************************************************************/
/***   A u t h o r :   N i k o l a o s   L.   K e c h r i s                 ***/
/***   I n i t i a l   D e s i g n : February 29, 2020                      ***/
/******************************************************************************/

var currentPage = 1;
const maxPages = 3;
var mute = "off";
var soundplayer;

Audio.prototype.stop = function()
{
this.pause();
this.currentTime = 0.0;
}

function load_page(page) {
//alert(page);
	var pageurl="slides/slide"+page+".html";
	var x = document.getElementById("main_container").setAttribute("src", pageurl);
	if (mute == "off") {
		var wavurl="audio/slide"+page+".wav";
		if (soundplayer!= null) {
			soundplayer.stop();
			soundplayer = null;
		}
		soundplayer = new Audio(wavurl);
		soundplayer.play();
	}
}

function get_current_page() {
	var n = document.getElementById("current_page").value;
	if (n == null || n < 1) {
		currentPage = 1;
		document.getElementById("current_page").value = currentPage;
		return;
	}
	if (n > maxPages) {
		currentPage = maxPages;
		document.getElementById("current_page").value = currentPage;
		return;
	}
	currentPage = n;
}

function openFullscreen() {
	var elem = document.getElementById("nslide_viewer");
	if (elem.requestFullscreen) {
    	elem.requestFullscreen();
	} else if (elem.mozRequestFullScreen) { /* Firefox */
    	elem.mozRequestFullScreen();
	} else if (elem.webkitRequestFullscreen) { /* Chrome, Safari & Opera */
    	elem.webkitRequestFullscreen();
  	} else if (elem.msRequestFullscreen) { /* IE/Edge */
    	elem.msRequestFullscreen();
	}
}


// Mainly load event listeners
function load_player() {

    document.getElementById('BPlay').addEventListener('click', (e) => {
		get_current_page();
		load_page(currentPage);
    });

    document.getElementById('BReplay').addEventListener('click', (e) => {
		get_current_page();
		load_page(currentPage);
    });

    document.getElementById('BMute').addEventListener('click', (e) => {
		//alert("In BMute");
		if (mute == "on") {
			mute = "off";
			var x = document.getElementById("BMute").style.color = "#111";
		} else {
			mute = "on";
			var x = document.getElementById("BMute").style.color = "red";
		}
    });

    document.getElementById('BFullScreen').addEventListener('click', (e) => {
		openFullscreen();
    });

    document.getElementById('BPrev').addEventListener('click', (e) => {
		get_current_page();
        if (currentPage == 1)
            return;
        currentPage = Number(currentPage)-1;
        document.getElementById("current_page").value = currentPage;
        load_page(currentPage);
    });

    document.getElementById('BNext').addEventListener('click', (e) => {
		get_current_page();
        if (currentPage == maxPages)
            return;
        currentPage = Number(currentPage)+1;
        document.getElementById("current_page").value = currentPage;
        load_page(currentPage);
    });

} // end load player




/******************************************************************************/

