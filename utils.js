
/*
function fixFilename (str) { return str.replace(/(%)/g, function(c) {return '%' + c.charCodeAt(0).toString(16);})
									   .replace(/(#)/g, function(c) {return '%' + c.charCodeAt(0).toString(16);}); }*/
function fixFilename (str) {
	/*
	if( !str.match(/%[\dA-Z]{2}/g) ) {
	 	return str.replace(/%/g, '%25').replace(/#/g, '%23');
	}*/
	return str;
};
			
function reduce(numerator,denominator){
  	var gcd = function gcd(a,b){ return b ? gcd(b, a%b) : a; };
  	gcd = gcd(numerator,denominator);
  	return [numerator/gcd, denominator/gcd];
}

function shuffleArray(array) {
	array = array.slice( 0 );
	// more loops, more randomness! oh my, the fun!
    for (var i = array.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var temp = array[i];
        array[i] = array[j];
        array[j] = temp;
    }
    for (var i = array.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var temp = array[i];
        array[i] = array[j];
        array[j] = temp;
    }
    for (var i = array.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var temp = array[i];
        array[i] = array[j];
        array[j] = temp;
    }
    for (var i = array.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var temp = array[i];
        array[i] = array[j];
        array[j] = temp;
    }
    return array;
}

function sortArray(array) {
	array.sort();
    return array;
}


function htmlToElements(html) {
    var template = document.createElement('template');
    template.innerHTML = html.trim();
    var  result =  template.content.childNodes;
    
    if( result.length == 1 ) return result[0];
    return result;
}