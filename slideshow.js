
			
var slideshow = {};			
slideshow.paused = false;
slideshow.preload = new Image();
slideshow.preloadFile = '';
slideshow.img1WrapperInner = document.getElementById( 'img1wrapper-inner' );
slideshow.img2WrapperInner = document.getElementById( 'img2wrapper-inner' );
slideshow.img1Wrapper = document.getElementById( 'img1wrapper' );
slideshow.img2Wrapper = document.getElementById( 'img2wrapper' );
slideshow.img1bg = document.getElementById( 'img1bg' );
slideshow.img2bg = document.getElementById( 'img2bg' );
slideshow.img1 = document.getElementById( 'img1' );
slideshow.img2 = document.getElementById( 'img2' );

slideshow.filename1 = document.getElementById( 'img-filename1' );
slideshow.filename2 = document.getElementById( 'img-filename2' );
slideshow.filenameOffset = { x: 2, y : 2 };
slideshow.currentlyShown = slideshow.img1Wrapper;
slideshow.currentlyHidden = slideshow.img2Wrapper;
slideshow.currentlyAnimated = null;
slideshow.transition = null;
slideshow.inTransition = false;

slideshow.bgImg1 = document.getElementById( 'img1bg2' );
slideshow.bgImg2 = document.getElementById( 'img2bg2' );
slideshow.bgImgSettings = { 
    blur: 0, 
    saturation: 1, 
    contrast : 0.5, 
    brightness: 1, 
    scale: 1.5, 
    panning: 'forward' // forward, reverse, off
};

slideshow.preloadNextImageTimeout = null;
slideshow.panningReverse = false;
slideshow.img1Wrapper.style.display = 'none';
slideshow.img2Wrapper.style.display = 'none';
slideshow.pan1Anim = null;
slideshow.pan2Anim = null;
slideshow.pan1BgAnim = null;
slideshow.pan2BgAnim = null;
slideshow.img1Width = 1;
slideshow.img1Height = 1;
slideshow.img2Width = 1;
slideshow.img2Height = 1;
slideshow.imageSize = 'cover';
slideshow.getFilenameCallback = null;

slideshow.onTransitionStart = null;
slideshow.onTransitionEnd = null;
slideshow.onTransitionProgress = null;
slideshow.onPreloadSuccess = null;
slideshow.onPreloadFailed = null;

slideshow.onTransitionStartTimeout = null;
slideshow.onTransitionEndTimeout = null;
slideshow.onPreloadSuccessTimeout = null;
slideshow.onPreloadFailedTimeout = null;

slideshow.invokeOnTransitionStart = function()
{
	if( slideshow.onTransitionStartTimeout ) {
		clearTimeout( slideshow.onTransitionStartTimeout );
		slideshow.onTransitionStartTimeout = null;
	}
	if( slideshow.paused ) {
		slideshow.onTransitionStartTimeout = setTimeout( function() { slideshow.invokeOnTransitionStart(); } , 100 );
		return;
	}
	
	if( slideshow.onTransitionStart ) { setTimeout( () => slideshow.onTransitionStart(), 10 ); };
}

slideshow.invokeOnTransitionEnd = function()
{
	if( slideshow.onTransitionEndTimeout ) {
		clearTimeout( slideshow.onTransitionEndTimeout );
		slideshow.onTransitionEndTimeout = null;
	}
	if( slideshow.paused ) {
		slideshow.onTransitionEndTimeout = setTimeout( function() { slideshow.invokeOnTransitionEnd(); } , 100 );
		return;
	}
	
	if( slideshow.onTransitionEnd ) { slideshow.onTransitionEnd(); };
}

slideshow.invokeOnPreloadSuccess = function( f )
{
	if( slideshow.onPreloadSuccessTimeout ) {
		clearTimeout( slideshow.onPreloadSuccessTimeout );
		slideshow.onPreloadSuccessTimeout = null;
	}
	
	if( slideshow.paused ) {
		slideshow.onPreloadSuccessTimeout = setTimeout( function() { slideshow.invokeOnPreloadSuccess( f ); } , 100 );
		return;
	}
	//console.log( 'invokeOnPreloadSuccess: ' + JSON.stringify( slideshow.paused ) );
	if( slideshow.onPreloadSuccess ) { 
		//slideshow.onPreloadSuccessTimeout = setTimeout( function() { slideshow.onPreloadSuccess( f ); } , 33 );
		slideshow.onPreloadSuccess( f );
	};
}

slideshow.invokeOnPreloadFailed = function( f )
{
	if( slideshow.onPreloadFailedTimeout )  {
		clearTimeout( slideshow.onPreloadFailedTimeout );
		slideshow.onPreloadFailedTimeout = null;
	}
	if( slideshow.paused ) {
		slideshow.onPreloadFailedTimeout = setTimeout( function() { slideshow.invokeOnPreloadFailed( f ); } , 100 );
		return;
	}
	
	if( slideshow.onPreloadFailed ) { slideshow.onPreloadFailed( f ); };
}



/*
slideshow.init = function()
{
	slideshow.img1Wrapper = document.getElementById( 'img1w' );
	slideshow.img2Wrapper = document.getElementById( 'img2w' );
	slideshow.img1 = document.getElementById( 'img1' );
	slideshow.img2 = document.getElementById( 'img2' );
	
}*/
slideshow.update = function(timeDiff)
{
	//console.error( timeDiff );
	if( slideshow.paused ) return false;
	
	if( slideshow.inTransition && slideshow.transition ) {
		var isRunning = slideshow.transition.update( timeDiff );
		isRunning |= !slideshow.transition.isComplete();		
		isRunning &= timeDiff != 100000000;			
		
		if( isRunning ) {
			//slideshow.transition.progress;
			if( slideshow.onTransitionProgress ) slideshow.onTransitionProgress( slideshow.transition.progress );
			myClipPath.refreshImage( slideshow.currentlyAnimated );
			return true;
		}
		else {
			if( slideshow.onTransitionProgress ) slideshow.onTransitionProgress( slideshow.transition.progress );
			//console.log( 'update completed ' + timeDiff );
			myClipPath.refreshImage( slideshow.currentlyAnimated );
			
			var tmp = slideshow.currentlyHidden;
			slideshow.currentlyHidden = slideshow.currentlyShown;
			slideshow.currentlyShown = tmp;
			
			//setTimeout( function(){
			slideshow.transition.deinitialize();
			slideshow.currentlyHidden.style.display = 'none';
			slideshow.currentlyShown.style.display = 'block';
			//}, 10 );
			
			slideshow.currentlyHidden.style.zIndex = 1;
			slideshow.currentlyShown.style.zIndex = 2;
			//slideshow.img1Wrapper.style.clipPath = 'none';
			//slideshow.img2Wrapper.style.clipPath = 'none';
			//slideshow.img1Wrapper.style.webkitClipPath = 'none';
			//slideshow.img2Wrapper.style.webkitClipPath = 'none';
			
			//slideshow.currentlyHidden.style.display = 'none';
			//slideshow.currentlyShown.style.display = 'block';
			slideshow.inTransition = false; 
			//try { 
			slideshow.invokeOnTransitionEnd();
			//}
			//catch( ex ) { console.error( ex.message ); }
			slideshow.transition = null;
		}
	}
	return false;
};

slideshow.pause = function()
{
	//console.log( 'slideshow.pause -> ' + ( slideshow.pan1Anim ? 1 : 0 ) +  ( slideshow.pan2Anim ? 1 : 0 ) +  ( slideshow.transition ? 1 : 0 )  );
	slideshow.paused = true;
	//console.log( slideshow.transition );
	//console.log( slideshow.pan1Anim );
	//console.log( slideshow.pan2Anim );
	if( slideshow.pan1Anim ) slideshow.pan1Anim.pause( slideshow.img1 );
	if( slideshow.pan2Anim ) slideshow.pan2Anim.pause( slideshow.img2 );
	if( slideshow.pan1BgAnim ) slideshow.pan1BgAnim.pause( slideshow.bgImg1 );
	if( slideshow.pan2BgAnim ) slideshow.pan2BgAnim.pause( slideshow.bgImg2 );
	if( slideshow.transition ) slideshow.transition.pause();
}

slideshow.play = function()
{
	//console.log( 'slideshow.play -> ' + ( slideshow.pan1Anim ? 1 : 0 ) +  ( slideshow.pan2Anim ? 1 : 0 ) +  ( slideshow.transition ? 1 : 0 )  );
	slideshow.paused = false;
	
	if( slideshow.pan1Anim ) slideshow.pan1Anim.resume( slideshow.img1 );
	if( slideshow.pan2Anim ) slideshow.pan2Anim.resume( slideshow.img2 );
	if( slideshow.pan1BgAnim ) slideshow.pan1BgAnim.resume( slideshow.bgImg1 );
	if( slideshow.pan2BgAnim ) slideshow.pan2BgAnim.resume( slideshow.bgImg2 );
	if( slideshow.transition ) slideshow.transition.resume();
}


slideshow.cancelPreload = function()
{
	if( slideshow.onPreloadFailedTimeout ) {
		clearTimeout( slideshow.onPreloadFailedTimeout );
		slideshow.onPreloadFailedTimeout = null;
	}
	
	if( slideshow.onPreloadSuccessTimeout ) {
		clearTimeout( slideshow.onPreloadSuccessTimeout );
		slideshow.onPreloadSuccessTimeout = null;
	}
	if( slideshow.preloadNextImageTimeout ) {
		clearTimeout( slideshow.preloadNextImageTimeout );
		slideshow.preloadNextImageTimeout = null;
	}
	
	if( slideshow.getFilenameCallback ) {
		slideshow.getFilenameCallback = null;
	}
	if( slideshow.preloadTimeout ) {
		clearTimeout( slideshow.preloadTimeout  );
		slideshow.preloadTimeout  = null;
		slideshow.img1.onload = null;
		slideshow.img1.onerror = null;
		slideshow.img2.onload = null;
		slideshow.img2.onerror = null;
		slideshow.preload.onload = null;
		slideshow.preload.onerror = null;
		slideshow.preloadFile = '';
	}
}


slideshow.getFilename = function( data, cb )
{
	slideshow.getFilenameCallback = cb;
	if( typeof data == 'object' ) {
	    var reader = new FileReader();
	    reader.onload = function (event) {
	    	slideshow.getFilenameCallback( event.target.result );
	    	slideshow.getFilenameCallback = null;
	    }
	    reader.readAsDataURL( data );
	}
	else {
		setTimeout( function() {
			slideshow.getFilenameCallback( 'file:///' + fixFilename( data )  );
	    	slideshow.getFilenameCallback = null;
		}, 1 );
	}
}
slideshow.preloadNextImage = function( url )
{
	//console.log( 'preloadNextImage' , slideshow.inTransition );
	if( slideshow.preloadNextImageTimeout ) {
		clearTimeout( slideshow.preloadNextImageTimeout );
		slideshow.preloadNextImageTimeout = null;
	}
	
	if( slideshow.inTransition ) {
		//console.error( 'queue preload' );
		slideshow.preloadNextImageTimeout = setTimeout( function() {
			slideshow.preloadNextImage( url );
		}, 100 );
		return;
	}
	
	slideshow.cancelPreload();
	//slideshow.preload.src = '';
	
	slideshow.preloadTimeout = setTimeout( function() {
		slideshow.getFilename( url, function( filename ) {
			slideshow.preload.decoding = 'async';
			slideshow.preload.src = filename;
			slideshow.preloadFile = url;
			slideshow.preload.onload = function()
			{
				slideshow.preload.onload = null;
				slideshow.preload.onerror = null;
				// cant get the real size via svg :(
				
				if( slideshow.currentlyHidden == slideshow.img1Wrapper ) { 
					slideshow.img1Width = slideshow.preload.width;
					slideshow.img1Height = slideshow.preload.height;
					slideshow.img1.setAttributeNS(null, 'href', slideshow.preload.src ); 
                    if( slideshow.bgImg1.style.display !== 'none' ) {
                        slideshow.bgImg1.setAttributeNS(null, 'href', slideshow.img1.getAttributeNS(null, 'href') ); 
                        slideshow.repositionImage( slideshow.img1Wrapper, slideshow.bgImg1 );
                    }
					slideshow.filename1.textContent = slideshow.basename( window.unescape(filename)  );
					slideshow.preload.src = '';

			    	slideshow.img1.onload = function() {
			    		slideshow.invokeOnPreloadSuccess( slideshow.img1 );
			    	};
			    	slideshow.img1.onerror = function() {
			    		//console.error( 'failed to load' );
						slideshow.img1Width = 1;
						slideshow.img1Height = 1;
						slideshow.img1.setAttributeNS(null, 'href', '' ); 
			    		slideshow.invokeOnPreloadFailed( slideshow.img1 );
			    	}; 
				}
				else {  
					slideshow.img2Width = slideshow.preload.width;
					slideshow.img2Height = slideshow.preload.height;
					slideshow.img2.setAttributeNS(null, 'href', slideshow.preload.src ); 
                    if( slideshow.bgImg2.style.display !== 'none' ) {
                        slideshow.bgImg2.setAttributeNS(null, 'href', slideshow.img2.getAttributeNS(null, 'href') ); 
                        slideshow.repositionImage( slideshow.img2Wrapper, slideshow.bgImg2 );
                    }
					slideshow.filename2.textContent = slideshow.basename( window.unescape(filename) );
					slideshow.preload.src = '';
			    	slideshow.img2.onload = function() {
			    		slideshow.invokeOnPreloadSuccess( slideshow.img2 );
			    	}; 
			    	slideshow.img2.onerror = function() {
			    		//console.error( 'failed to load' );
						slideshow.img2Width = 1;
						slideshow.img2Height = 1;
						slideshow.img2.setAttributeNS(null, 'href', '' ); 
			    		slideshow.invokeOnPreloadFailed( slideshow.img2 );
			    	}; 
				}
			}
			
			slideshow.preload.onerror = function()
			{
				slideshow.preload.onload = null;
				slideshow.preload.onerror = null;
				slideshow.preload.src = '';
				if( slideshow.currentlyHidden == slideshow.img1Wrapper ) { 
			    	//console.error( 'failed to load' );
					slideshow.img1Width = 1;
					slideshow.img1Height = 1;
					slideshow.img1.setAttributeNS(null, 'href', '' ); 
		    		slideshow.invokeOnPreloadFailed( slideshow.img1 );
				}
				else {  
			    	//console.error( 'failed to load' );
					slideshow.img2Width = 1;
					slideshow.img2Height = 1;
					slideshow.img2.setAttributeNS(null, 'href', '' ); 
		    		slideshow.invokeOnPreloadFailed( slideshow.img2 );
				}
			}
			//slideshow.currentlyHidden.style.backgroundImage = 'url("file:///' + fixFilename( url ) + '")';
			//slideshow.currentlyHidden.style.display = 'block';
			//slideshow.currentlyHidden.style.zIndex = 1;
			//slideshow.currentlyShown.style.zIndex = 1;
			//console.log( slideshow.img1 );
		});
	}, 100 );
}

slideshow.positionImage = function( wrapper, img, panPerc, totalDisplayDuration, panHorizontal, panVertical )
{
	//console.log( wrapper.offsetWidth, wrapper.offsetHeight, wrapper.style.backgroundSize, img.width, img.height, img );
	
	//console.dir( img );
	var rect = wrapper.getBoundingClientRect();

    panHorizontal = panHorizontal || 'alternating';
    panVertical = panVertical || 'alternating';

	var w1 = wrapper.clientWidth;
	var h1 = wrapper.clientHeight;

	wrapper.setAttribute( 'viewBox', '0 0 ' + w1 + ' ' + h1 );
	wrapper.setAttribute( 'width', w1 );
	wrapper.setAttribute( 'height', h1 );
	myClipPath.setSize( w1, h1 );
    
	var w2, h2;
	if( img == slideshow.img1 ) {
		w2 = slideshow.img1Width;
		h2 = slideshow.img1Height;
	}
	else {
		w2 = slideshow.img2Width;
		h2 = slideshow.img2Height;
	}
	
	
	var r1 = w1 / h1;
	var r2 = w2 / h2;
	
	var tw = w2;
	var th = h2;
	
	switch( this.imageSize ) 
	{
		case 'stretch': 
			tw = w1;
			th = h1;
			img.setAttributeNS(null, 'preserveAspectRatio', 'none' );
			break;
		
		case 'cover':
			if( r1 > r2 ) {
				// fit to width
				tw = w1;
				th = h2 * ( w1 / w2 );
			}
			else {
				th = h1;
				tw = w2 * ( h1 / h2 );
			}
			break;
		
		case 'contain':
			if( r1 > r2 ) {
				// fit to width
				th = h1;
				tw = w2 * ( h1 / h2 );
			}
			else {
				tw = w1;
				th = h2 * ( w1 / w2 );
			}
			break;
	}
	
	
	var wm = ( w1 - tw );
	var hm = ( h1 - th );
	img.setAttributeNS(null, 'x', ( wm / 2) ); 
	img.setAttributeNS(null, 'y', ( hm / 2) ); 
	img.setAttributeNS(null, 'width', Math.floor(tw) ); 
	img.setAttributeNS(null, 'height', Math.floor(th) ); 
	
	
	if( panPerc == 0 ) {		
		if( slideshow.pan1Anim ) {
			slideshow.pan1Anim.remove();
			slideshow.pan1BgAnim.remove();
		}
		if( slideshow.pan2Anim ) {
			slideshow.pan2Anim.remove();
			slideshow.pan2BgAnim.remove();
		}
		return;
	}

	var sx = -wm/2;
	var ex = wm/2;
	var sy = -hm/2;
	var ey = hm/2;
	
	sx *= panPerc;
	ex *= panPerc;
	sy *= panPerc;
	ey *= panPerc;
	
	sx += wm/2;
	sy += hm/2;
	ex += wm/2;
	ey += hm/2;
	
	
    slideshow.panningReverse = !slideshow.panningReverse;
    if( panHorizontal == 'right' ) {
        
    }
    else if( panHorizontal == 'left' ) {
        var tx = sx;
        sx = ex;
        ex = tx;	        
    }
    else if( panHorizontal === 'alternating' ) {
        if( slideshow.panningReverse ) {
            var tx = sx;
            sx = ex;
            ex = tx;	
        }
    }

    if( panVertical == 'down' ) {
        
    }
    else if( panVertical == 'up' ) {
        var ty = sy;
        sy = ey;
        ey = ty;
        
    }
    else if( panVertical === 'alternating' ) {
        if( slideshow.panningReverse ) {
            var ty = sy;
            sy = ey;
            ey = ty;	
        }
    }


	var s = {
		'x': sx.toFixed(0),
		'y': sy.toFixed(0) 
	};
	var e = {
		'x': ex.toFixed(0),
		'y': ey.toFixed(0)
	};
    
    var panPerc2 = panPerc * Math.max( 0, slideshow.bgImgSettings.scale-1 ) / 4.0;
    if( slideshow.bgImgSettings.panning == 'off' ) {
        panPerc2 = 0;
    }
    
    //console.error( Math.sign( wm ) + ' - ' + Math.sign( hm ) );
    var sx = + ( Math.sign(wm) * panPerc2 );
    var sy = + ( Math.sign(hm) * panPerc2 );
    var ex = - ( Math.sign(wm) * panPerc2 );
    var ey = - ( Math.sign(hm) * panPerc2 );
	
	sx *= panPerc;
	ex *= panPerc;
	sy *= panPerc;
	ey *= panPerc;

    if( panHorizontal == 'right' ) {
        
    }
    else if( panHorizontal == 'left' ) {
        var tx = sx;
        sx = ex;
        ex = tx;	        
    }
    else if( panHorizontal === 'alternating' ) {
        if( slideshow.panningReverse ) {
            var tx = sx;
            sx = ex;
            ex = tx;	
        }
    }

    if( panVertical == 'down' ) {
        
    }
    else if( panVertical == 'up' ) {
        var ty = sy;
        sy = ey;
        ey = ty;
        
    }
    else if( panVertical === 'alternating' ) {
        if( slideshow.panningReverse ) {
            var ty = sy;
            sy = ey;
            ey = ty;	
        }
    }
    
	
	var sBg = {
		'transform-origin':  (50+sx*100).toFixed(3) + '% ' + (50+sy*100).toFixed(3) + '%',
	};
	var eBg = {
        'transform-origin':  (50+ex*100).toFixed(3) + '% ' + (50+ey*100).toFixed(3) + '%',
	};
	
	if( slideshow.bgImgSettings.panning == 'reverse' ) {
		var tBg = sBg;
		sBg = eBg;
		eBg = tBg;	
	}
	
	//console.log( s, e );
	var i = ( img == slideshow.img2 ) ? 2 : 1;
	if( i == 2 ) {
		if( slideshow.pan2Anim ) {
			slideshow.pan2Anim.remove();
			slideshow.pan2BgAnim.remove();
		}
		slideshow.pan2Anim = new attribTransition( s, e, 0, 1 );
		slideshow.pan2Anim.play( slideshow.img2, totalDisplayDuration );

		slideshow.pan2BgAnim = new attribTransition( sBg, eBg, 0, 1 );
		slideshow.pan2BgAnim.play( slideshow.bgImg2, totalDisplayDuration );
	}
	else {
		if( slideshow.pan1Anim ) {
			slideshow.pan1Anim.remove();
			slideshow.pan1BgAnim.remove();
		}
		slideshow.pan1Anim = new attribTransition( s, e, 0, 1 );
		slideshow.pan1Anim.play( slideshow.img1, totalDisplayDuration );
        
		slideshow.pan1BgAnim = new attribTransition( sBg, eBg, 0, 1 );
		slideshow.pan1BgAnim.play( slideshow.bgImg1, totalDisplayDuration );
	}
}

slideshow.repositionImages = function(  )
{
	slideshow.img1.style.animation = '';
	slideshow.img2.style.animation = '';
	
	
	slideshow.repositionImage( slideshow.img1Wrapper, slideshow.img1 );
	slideshow.repositionImage( slideshow.img2Wrapper, slideshow.img2 );
	slideshow.repositionImage( slideshow.img1Wrapper, slideshow.bgImg1 );
	slideshow.repositionImage( slideshow.img2Wrapper, slideshow.bgImg2 );
		
}

slideshow.repositionImage = function( wrapper, img )
{
    const d = wrapper.style.display;
    wrapper.style.display = 'block';    
	var w1 = wrapper.clientWidth;
	var h1 = wrapper.clientHeight;
    wrapper.style.display = d;
	
	wrapper.setAttribute( 'viewBox', '0 0 ' + w1 + ' ' + h1 );
	wrapper.setAttribute( 'width', w1 );
	wrapper.setAttribute( 'height', h1 );
	myClipPath.setSize( w1, h1 );
	
    var isBg = img === slideshow.bgImg1 || img === slideshow.bgImg2;
	var w2, h2;
	if( img === slideshow.img1 || img === slideshow.bgImg1 ) {
		w2 = slideshow.img1Width;
		h2 = slideshow.img1Height;
	}
	else {
		w2 = slideshow.img2Width;
		h2 = slideshow.img2Height;
	}
	
	var r1 = w1 / h1;
	var r2 = w2 / h2;
	
	var tw = w2;
	var th = h2;
	
	switch( isBg ? 'cover' : this.imageSize ) 
	{
		case 'stretch': 
			tw = w1;
			th = h1;
			img.setAttributeNS(null, 'preserveAspectRatio', 'none' );
			break;
			
		case 'cover':
			if( r1 > r2 ) {
				// fit to width
				tw = w1;
				th = h2 * ( w1 / w2 );
			}
			else {
				th = h1;
				tw = w2 * ( h1 / h2 );
			}
			break;
		
		case 'contain':
			if( r1 > r2 ) {
				// fit to width
				th = h1;
				tw = w2 * ( h1 / h2 );
			}
			else {
				tw = w1;
				th = h2 * ( w1 / w2 );
			}
			break;
	}
	
	var wm = ( w1 - tw );
	var hm = ( h1 - th );
	img.setAttributeNS(null, 'x', ( wm / 2) ); 
	img.setAttributeNS(null, 'y', ( hm / 2) ); 
	img.setAttributeNS(null, 'width', Math.floor(tw) ); 
	img.setAttributeNS(null, 'height', Math.floor(th) ); 
	
	
}

slideshow.finishTransition = function()
{
	if( !slideshow.inTransition ) return;
	
	//console.log( 'finishTransition 1' + JSON.stringify( slideshow.paused ) ) ;
	var paused = slideshow.paused;
	
	slideshow.paused = false;
	slideshow.update( 100000000 );
	
	slideshow.paused = paused;
	//console.log( 'finishTransition 2' + JSON.stringify( slideshow.paused ) ) ;
}

slideshow.startFadeIn = function( transition, panPerc, totalDisplayDuration, panHorizontal, panVertical )
{
	if( slideshow.inTransition ) return;

    panHorizontal = panHorizontal || 'alternating';
    panVertical = panVertical || 'alternating';

	slideshow.img1WrapperInner.style.mask = '';
	slideshow.img2WrapperInner.style.mask = '';
	
	if( slideshow.currentlyShown == slideshow.img1Wrapper ) { 
		slideshow.currentlyHidden = slideshow.img2Wrapper; 
		slideshow.currentlyShown = slideshow.img1Wrapper;  
	}
	else { 
		slideshow.currentlyHidden = slideshow.img1Wrapper; 
		slideshow.currentlyShown = slideshow.img2Wrapper; 
	}	
	slideshow.currentlyHidden.style.zIndex = 2;	
	slideshow.currentlyShown.style.zIndex = 1;
	
	if( slideshow.currentlyHidden == slideshow.img1Wrapper ) 
		slideshow.img1WrapperInner.style.mask = 'url( #clipping )'; 
	else 
		slideshow.img2WrapperInner.style.mask = 'url( #clipping )';
		
		
		
	slideshow.currentlyAnimated = slideshow.currentlyHidden;
	slideshow.transition = transition;

	slideshow.currentlyHidden.style.display = 'block';
	slideshow.currentlyShown.style.display = 'block';
	
	if( slideshow.currentlyHidden == slideshow.img1Wrapper ) {
		slideshow.positionImage( slideshow.img1Wrapper, slideshow.img1, panPerc, totalDisplayDuration, panHorizontal, panVertical );
	}
	else {
		slideshow.positionImage( slideshow.img2Wrapper, slideshow.img2, panPerc, totalDisplayDuration, panHorizontal, panVertical );
	}
	
	
	if( transition.totalDuration == -1 ) {
		//console.log( 'in' );
		slideshow.currentlyHidden.style.zIndex = 2;
		slideshow.currentlyShown.style.zIndex = 1;
		slideshow.img1Wrapper.style.mask = '';
		slideshow.img2Wrapper.style.mask = '';
		slideshow.invokeOnTransitionEnd();
	}
	else {
		slideshow.transition.setElement( slideshow.currentlyAnimated );
		slideshow.transition.update(0);
		myClipPath.refreshImage( slideshow.currentlyAnimated );
		
		slideshow.inTransition = true;
		slideshow.invokeOnTransitionStart();
	}
	
};

slideshow.startFadeOut = function( transition, panPerc, totalDisplayDuration, panHorizontal, panVertical )
{
	if( slideshow.inTransition ) return;

    panHorizontal = panHorizontal || 'alternating';
    panVertical = panVertical || 'alternating';

	slideshow.img1WrapperInner.style.mask = '';
	slideshow.img2WrapperInner.style.mask = '';
	
	if( slideshow.currentlyShown == slideshow.img1Wrapper ) { 
		slideshow.currentlyHidden = slideshow.img2Wrapper; 
		slideshow.currentlyShown = slideshow.img1Wrapper;
	}
	else { 
		slideshow.currentlyHidden = slideshow.img1Wrapper; 
		slideshow.currentlyShown = slideshow.img2Wrapper;  
	}	
	slideshow.currentlyHidden.style.zIndex = 1;	
	slideshow.currentlyShown.style.zIndex = 2;
	
	if( slideshow.currentlyShown == slideshow.img1Wrapper )
		slideshow.img1WrapperInner.style.mask = 'url( #clipping )'; 	
	else
		slideshow.img2WrapperInner.style.mask = 'url( #clipping )';  
		
	
	slideshow.currentlyAnimated = slideshow.currentlyShown;
	
	slideshow.transition = transition;
	slideshow.transition.reverse();
	
	slideshow.currentlyHidden.style.display = 'block';
	slideshow.currentlyShown.style.display = 'block';
	
	if( slideshow.currentlyHidden == slideshow.img1Wrapper ) {
		slideshow.positionImage( slideshow.img1Wrapper, slideshow.img1, panPerc, totalDisplayDuration, panHorizontal, panVertical );
	}
	else {
		slideshow.positionImage( slideshow.img2Wrapper, slideshow.img2, panPerc, totalDisplayDuration, panHorizontal, panVertical );
	}
	
	if( transition.totalDuration == -1 ) {
		//console.log( 'out' );
		slideshow.currentlyHidden.style.zIndex = 2;
		slideshow.currentlyShown.style.zIndex = 1;
		slideshow.img1WrapperInner.style.mask = '';
		slideshow.img2WrapperInner.style.mask = '';
		slideshow.invokeOnTransitionEnd();
	}
	else {
		slideshow.transition.setElement( slideshow.currentlyAnimated );
		slideshow.transition.update(0);
		myClipPath.refreshImage( slideshow.currentlyAnimated );

		slideshow.inTransition = true;
		slideshow.invokeOnTransitionStart();
	}
	
};

slideshow.basename = function( filename )
{
	var sep = '/';
	filename = filename.substr(filename.lastIndexOf(sep) + 1);;
	//filename = filename.substr(0,filename.lastIndexOf('.'));
	return filename;
}

slideshow.isFilenameVisible = function()
{
	return slideshow.filename1.style.display != 'none' && slideshow.filename2.style.display != 'none';
}

slideshow.positionFilename1 = function( pos )
{
	slideshow.filename1Pos = pos;
	if( pos == 'no' ) {
		slideshow.filename1.style.display = 'none';
		return;
	}
	slideshow.filename1.style.display = '';
	//<text x="5%" y="5%" id="img-filename1" style="width: 90%; font-family: sans-serif; font-weight: 400; font-size: 36px; fill: white; stroke-width: 2px; stroke: black;"></text>
	//<text x="95%" y="5%" text-anchor="end" id="img-filename2" style="font-family: sans-serif; font-weight: 400; font-size: 36px; fill: white; stroke-width: 2px; stroke: black;"></text>
	
	switch( pos )
	{
		case 'tc':
			slideshow.filename1.setAttributeNS(null, 'x', '50%');
			slideshow.filename1.setAttributeNS(null, 'y', slideshow.filenameOffset.y + '%');
			slideshow.filename1.setAttributeNS(null, 'text-anchor', 'middle');
			slideshow.filename1.setAttributeNS(null, 'alignment-baseline', 'hanging');
			break;
		case 'tr':
			slideshow.filename1.setAttributeNS(null, 'x', ( 100 - slideshow.filenameOffset.x ) + '%');
			slideshow.filename1.setAttributeNS(null, 'y', slideshow.filenameOffset.y + '%');
			slideshow.filename1.setAttributeNS(null, 'text-anchor', 'end');
			slideshow.filename1.setAttributeNS(null, 'alignment-baseline', 'hanging');
			break;
		case 'bl':
			slideshow.filename1.setAttributeNS(null, 'x', slideshow.filenameOffset.x + '%');
			slideshow.filename1.setAttributeNS(null, 'y', ( 100 - slideshow.filenameOffset.y ) + '%');
			slideshow.filename1.setAttributeNS(null, 'text-anchor', 'start');
			slideshow.filename1.setAttributeNS(null, 'alignment-baseline', 'bottom');
			break;
		case 'bc':
			slideshow.filename1.setAttributeNS(null, 'x', '50%');
			slideshow.filename1.setAttributeNS(null, 'y', ( 100 - slideshow.filenameOffset.y ) + '%');
			slideshow.filename1.setAttributeNS(null, 'text-anchor', 'middle');
			slideshow.filename1.setAttributeNS(null, 'alignment-baseline', 'bottom');
			break;
		case 'br':
			slideshow.filename1.setAttributeNS(null, 'x', ( 100 - slideshow.filenameOffset.x ) + '%');
			slideshow.filename1.setAttributeNS(null, 'y', ( 100 - slideshow.filenameOffset.y ) + '%');
			slideshow.filename1.setAttributeNS(null, 'text-anchor', 'end');
			slideshow.filename1.setAttributeNS(null, 'alignment-baseline', 'bottom');
			break;
		case 'tl':
		default:
			slideshow.filename1.setAttributeNS(null, 'x', slideshow.filenameOffset.x + '%');
			slideshow.filename1.setAttributeNS(null, 'y', slideshow.filenameOffset.y + '%');
			slideshow.filename1.setAttributeNS(null, 'text-anchor', 'start');
			slideshow.filename1.setAttributeNS(null, 'alignment-baseline', 'hanging');
			break;
	}
}

slideshow.positionFilename2 = function( pos )
{
	slideshow.filename2Pos = pos;
	if( pos == 'no' ) {
		slideshow.filename2.style.display = 'none';
		return;
	}
	slideshow.filename2.style.display = '';
	switch( pos )
	{
		case 'tc':
			slideshow.filename2.setAttributeNS(null, 'x', '50%');
			slideshow.filename2.setAttributeNS(null, 'y', slideshow.filenameOffset.y + '%');
			slideshow.filename2.setAttributeNS(null, 'text-anchor', 'middle');
			slideshow.filename2.setAttributeNS(null, 'alignment-baseline', 'hanging');
			break;
		case 'tr':
			slideshow.filename2.setAttributeNS(null, 'x', ( 100 - slideshow.filenameOffset.x ) + '%');
			slideshow.filename2.setAttributeNS(null, 'y', slideshow.filenameOffset.y + '%');
			slideshow.filename2.setAttributeNS(null, 'text-anchor', 'end');
			slideshow.filename2.setAttributeNS(null, 'alignment-baseline', 'hanging');
			break;
		case 'bl':
			slideshow.filename2.setAttributeNS(null, 'x', slideshow.filenameOffset.x + '%');
			slideshow.filename2.setAttributeNS(null, 'y', ( 100 - slideshow.filenameOffset.y ) + '%');
			slideshow.filename2.setAttributeNS(null, 'text-anchor', 'start');
			slideshow.filename2.setAttributeNS(null, 'alignment-baseline', 'bottom');
			break;
		case 'bc':
			slideshow.filename2.setAttributeNS(null, 'x', '50%');
			slideshow.filename2.setAttributeNS(null, 'y', ( 100 - slideshow.filenameOffset.y ) + '%');
			slideshow.filename2.setAttributeNS(null, 'text-anchor', 'middle');
			slideshow.filename2.setAttributeNS(null, 'alignment-baseline', 'bottom');
			break;
		case 'br':
			slideshow.filename2.setAttributeNS(null, 'x', ( 100 - slideshow.filenameOffset.x ) + '%');
			slideshow.filename2.setAttributeNS(null, 'y', ( 100 - slideshow.filenameOffset.y ) + '%');
			slideshow.filename2.setAttributeNS(null, 'text-anchor', 'end');
			slideshow.filename2.setAttributeNS(null, 'alignment-baseline', 'bottom');
			break;
		case 'tl':
		default:
			slideshow.filename2.setAttributeNS(null, 'x', slideshow.filenameOffset.x + '%');
			slideshow.filename2.setAttributeNS(null, 'y', slideshow.filenameOffset.y + '%');
			slideshow.filename2.setAttributeNS(null, 'text-anchor', 'start');
			slideshow.filename2.setAttributeNS(null, 'alignment-baseline', 'hanging');
			break;
	}
}

slideshow.useOpacity = false;
slideshow.filenameUseOpacity = function ( b )
{
	slideshow.useOpacity = b;
	slideshow.filenameOpacity( 1 );
}

slideshow.filenameOffsetX = function( x )
{
	slideshow.filenameOffset.x = x;
	slideshow.positionFilename1( slideshow.filename1Pos );
	slideshow.positionFilename2( slideshow.filename2Pos );
}

slideshow.filenameOffsetY = function( y )
{
	slideshow.filenameOffset.y = y;
	slideshow.positionFilename1( slideshow.filename1Pos );
	slideshow.positionFilename2( slideshow.filename2Pos );
}

slideshow.filenameOpacity = function( opacity )
{
	slideshow.filename1.style.opacity = opacity;
	slideshow.filename2.style.opacity = opacity;
}

slideshow.filenameFont = function( v )
{
	slideshow.filename1.style.fontFamily = v;
	slideshow.filename2.style.fontFamily = v;
}

slideshow.filenameBold = function( v )
{
	slideshow.filename1.style.fontWeight = v;
	slideshow.filename2.style.fontWeight = v;
}

slideshow.filenameSize = function( v )
{
	slideshow.filename1.style.fontSize = v + 'px';
	slideshow.filename2.style.fontSize = v + 'px';
}

slideshow.filenameColor = function( v )
{
	slideshow.filename1.style.fill = v ;
	slideshow.filename2.style.fill = v;
}

slideshow.strokeWidth = 0;
slideshow.strokeColor = 0;
slideshow.filenameStrokeWidth = function( v )
{
	slideshow.strokeWidth = v;
	slideshow.filename1.style.strokeWidth = slideshow.strokeWidth + 'em';
	slideshow.filename2.style.strokeWidth = slideshow.strokeWidth + 'em';
}

slideshow.filenameStrokeColor = function( v )
{
	slideshow.strokeColor = v;
	slideshow.filename1.style.stroke = slideshow.strokeColor ;
	slideshow.filename2.style.stroke = slideshow.strokeColor ;
}

slideshow.shadowColor = 'black';
slideshow.shadowX = 0;
slideshow.shadowY = 0;
slideshow.shadowSize = 0;
slideshow.filenameShadowColor = function( v )
{
	slideshow.shadowColor = v;
	slideshow.filename1.style.textShadow = slideshow.shadowSize == 0 ? 'none' : slideshow.getShadowCCSValue();
	slideshow.filename2.style.textShadow = slideshow.shadowSize == 0 ? 'none' : slideshow.getShadowCCSValue();
}
	

slideshow.filenameShadowX = function( v )
{
	slideshow.shadowX = v;
	slideshow.filename1.style.textShadow = slideshow.shadowSize == 0 ? 'none' : slideshow.getShadowCCSValue();
	slideshow.filename2.style.textShadow = slideshow.shadowSize == 0 ? 'none' : slideshow.getShadowCCSValue();
}
	

slideshow.filenameShadowY = function( v )
{
	slideshow.shadowY = v;
	slideshow.filename1.style.textShadow = slideshow.shadowSize == 0 ? 'none' : slideshow.getShadowCCSValue();
	slideshow.filename2.style.textShadow = slideshow.shadowSize == 0 ? 'none' : slideshow.getShadowCCSValue();
}
	

slideshow.filenameShadowSize = function( v )
{
	slideshow.shadowSize = v;
	slideshow.filename1.style.textShadow = slideshow.shadowSize == 0 ? 'none' : slideshow.getShadowCCSValue();
	slideshow.filename2.style.textShadow = slideshow.shadowSize == 0 ? 'none' : slideshow.getShadowCCSValue();
}

slideshow.getShadowCCSValue = function()
{
	return slideshow.shadowColor + ' ' + slideshow.shadowX + 'px ' + slideshow.shadowY + 'px ' + slideshow.shadowSize + 'px'
		+ ', ' + slideshow.shadowColor + ' ' + slideshow.shadowX + 'px ' + slideshow.shadowY + 'px ' + slideshow.shadowSize + 'px';
}
	
slideshow.setBackgroundImageVisible = function( setVisible )
{
    var wasVisible = slideshow.bgImg1.style.display !== 'none';
    if( wasVisible && !setVisible ) {
        slideshow.bgImg1.style.display = 'none';
        slideshow.bgImg2.style.display = 'none';
    }
    else if( !wasVisible && setVisible ) {
        slideshow.bgImg1.style.display = '';
        slideshow.bgImg2.style.display = '';
        
        // update bg1
        slideshow.bgImg1.setAttributeNS(null, 'href', slideshow.img1.getAttributeNS(null, 'href') ); 
        slideshow.repositionImage( slideshow.img1Wrapper, slideshow.bgImg1, 1 );
        
        // update bg2
        slideshow.bgImg2.setAttributeNS(null, 'href', slideshow.img2.getAttributeNS(null, 'href') ); 
        slideshow.repositionImage( slideshow.img2Wrapper, slideshow.bgImg2, 1 );
    }
}

slideshow.setBackgroundImageBlur = function( v )
{
    //style="filter:blur(10px) brightness(200%) saturate(10%); transform-origin: 50% 50%; transform: scale(150%)"
    slideshow.bgImgSettings.blur = v;
    this.updateBgImageSettings();
}

slideshow.setBackgroundImageSaturation = function( v )
{
    slideshow.bgImgSettings.saturation = v;
    this.updateBgImageSettings();
}

slideshow.setBackgroundImageBrightness = function( v )
{
    slideshow.bgImgSettings.brightness = v;
    this.updateBgImageSettings();
}

slideshow.setBackgroundImageContrast = function( v )
{
    slideshow.bgImgSettings.contrast = v;
    this.updateBgImageSettings();
}

slideshow.setBackgroundImageHueAdjustment = function( v )
{
    slideshow.bgImgSettings.hue = v;
    this.updateBgImageSettings();
}

slideshow.setBackgroundImageScale = function( v )
{
    slideshow.bgImgSettings.scale = v;
    this.updateBgImageSettings();
}

slideshow.setBackgroundImagePanning = function( v )
{
    slideshow.bgImgSettings.panning = v;
}

slideshow.updateBgImageSettings = function(  )
{
    var filter = '';
    if( slideshow.bgImgSettings.brightness != 1 ) {
        filter += ' brightness(' + (slideshow.bgImgSettings.brightness)  + ')';
    }
    if( slideshow.bgImgSettings.saturation != 1 ) {
        filter += ' saturate(' + (slideshow.bgImgSettings.saturation)  + ')';
    }
    if( slideshow.bgImgSettings.contrast != 1 ) {
        filter += ' contrast(' + (slideshow.bgImgSettings.contrast)  + ')';
    }
    if( slideshow.bgImgSettings.hue != 0 ) {
        filter += ' hue-rotate(' + Math.floor(slideshow.bgImgSettings.hue*360)  + 'deg)';
    }
    if( slideshow.bgImgSettings.blur > 0 ) {
        filter += ' blur(' + slideshow.bgImgSettings.blur + 'px)';
    }

    slideshow.bgImg1.style.filter = filter;
    slideshow.bgImg2.style.filter = filter;
    slideshow.bgImg1.style.transform = 'scale(' + Math.floor(slideshow.bgImgSettings.scale*100) + '%)';
    slideshow.bgImg2.style.transform = 'scale(' + Math.floor(slideshow.bgImgSettings.scale*100) + '%)';
}
