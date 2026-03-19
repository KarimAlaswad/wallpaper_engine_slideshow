
var keyframeAnim = function( name, styleElement )
{
	this.name = name;
	this.styleElement = styleElement;
}

keyframeAnim.prototype = {
	play: function() {},
	pause: function() {},
	resume: function() {},
	reset: function() {},
	remove: function() {
		var self = this;
		var el = this.styleElement;
		//setTimeout( function() { 
		setTimeout( function() { 
			el.parentNode.removeChild( el );
		}, 10000 );
		
		//}, 1 );
		
		this.styleElement = null;
		this.name = '';
	
	}
}


keyframeAnim.createStyleElement = function( id )
{
	var head = document.head||document.getElementsByTagName("head")[0];;
	var style = document.createElement( 'style' );
	style.id = id;
	
	head.appendChild( style );
	return style;				
}


keyframeAnim.generate = function(frameData)
{
	var frameName = frameData.name || "";
    var css = "@keyframes " + frameName + " {";

    for (var key in frameData) {
        if (key !== "name" ) {
            css += key + " {";

            for (var property in frameData[key]) {
                css += property + ":" + frameData[key][property] + ";";
            }

            css += "}";
        }
    }
    
    css += "}";

    var frameStyle = document.getElementById(frameData.name || '');
    if( !frameStyle  ) { 
        frameStyle = keyframeAnim.createStyleElement(frameName);
    }

    if (frameStyle) {
        frameStyle.innerText = css;
    } 
    
    
    return new keyframeAnim( frameName, frameStyle );
}


keyframeAnim.reset = function( el, callback ) 
{
	el.style.animationPlayState = 'paused';
	el.style.animation = 'none';

    if (callback) {
        setTimeout(callback, 1);
    }
}

keyframeAnim.pause = function( el )
{	
	el.style.animationPlayState = 'paused';
}

keyframeAnim.resume = function( el )
{
	el.style.animationPlayState = 'running';
}

keyframeAnim.play = function( el, name, options, callback )
{
	if( typeof options !== 'object' ) options = {};
	
	var timings = [
		"ease-in-out",
		"cubic-bezier(.5,1.75,.5,-0.75)",
		"cubic-bezier(0, 0.7, 0.3, 1)",
		"cubic-bezier(0.7, 0, 1, 0.3)",
	];
	
	var opts = {
        duration: '1s',
        timingFunction: "ease-in-out",
        //timingFunction: timings[ Math.floor( Math.random() * timings.length ) ],
        delay: '0s',
        iterationCount: 1,
        direction: "normal",
        fillMode: "forwards"
    };
    for( var i in opts ) {
	    if( options.hasOwnProperty( i ) ) {
	    	opts[ i ] = options[ i ];	
	    }
    }
    
	el.style.animation = name +' '+ opts.duration +' '+ opts.timingFunction +' '+ opts.delay +' '+ opts.iterationCount +' '+ opts.direction +' '+ opts.fillMode;
	
    if (callback) {
        setTimeout(callback, 1);
    }
}