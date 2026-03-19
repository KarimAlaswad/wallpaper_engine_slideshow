
var myClipPath = {};
myClipPath.elem = document.getElementById('clipping');
myClipPath.elemGroup = document.getElementById('clippingGroup');
myClipPath.empty = function() { 
	while (myClipPath.elemGroup.hasChildNodes()) {
	    myClipPath.elemGroup.removeChild(myClipPath.elemGroup.lastChild);
	}
}
myClipPath.append = function(el) { 
	myClipPath.elemGroup.appendChild( el );
}
myClipPath.refreshImage = function(image) { 
	return;
	image.style.display = 'inline-block';
	var trick = image.offsetHeight;
	image.style.display = '';
}
myClipPath.setSize = function( w, h )
{
	myClipPath.elemGroup.style.transformOrigin = '0 0';
	myClipPath.elemGroup.style.transform = 'scale( ' + w + ', ' + h + ' )';
}