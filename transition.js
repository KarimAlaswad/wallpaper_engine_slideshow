
window.lastSelectedEasing = -1;
window.transitionEasingOptions = [0,1,2,3,4];
function transition( timingFunc )
{
	this.totalDuration = -1;
	this.currentDuration = -1;
	this.progress = 0;
	
	this.elements = [];
	
	this.started = false;
	
	
	var curves = [
		"ease-in-out",
		"cubic-bezier(0.5, 0, 1, 0.5)", // ease in
		"cubic-bezier(0, 0.5, 0.5, 1)", // ease out
		"linear", // linear
		"cubic-bezier(.5,1.75,.5,-0.75)", // bounce
	];
	
	var curveIdx = 0;
	if( window.transitionEasingOptions.length )
	{
		curveIdx = window.transitionEasingOptions[ Math.floor( Math.random() * window.transitionEasingOptions.length ) ];
	}
	else {
		curveIdx = Math.floor( Math.random() * curves.length );
	}
	if( window.lastSelectedEasing > -1 )
	{
		curveIdx = window.lastSelectedEasing;
		window.lastSelectedEasing = -1;		
	}
    this.transitionTiming = timingFunc || curves[ curveIdx ];
}

transition.prototype = 
{
	initialize: function( duration )
	{
		this.totalDuration = duration;
		this.currentDuration = -1;
		this.progress = 0;
		this.started = false;
		 
		myClipPath.empty();
		var rect = svg.createRect (-0.2, -0.2, 1.4, 1.4 );
		rect.setAttributeNS( null, 'fill', 'black' );
		myClipPath.append( rect );
		this.elements = [];
	},
	resume: function()
	{
		for( var i = 0; i < this.elements.length; i++ )
		{
			this.elements[ i ][ 1 ].resume( this.elements[ i ][ 0 ] );
		}
	},
	pause: function()
	{
		for( var i = 0; i < this.elements.length; i++ )
		{
			this.elements[ i ][ 1 ].pause( this.elements[ i ][ 0 ] );
		}
	},
	reverse: function()
	{
		for( var i = 0; i < this.elements.length; i++ )
		{
			this.elements[ i ][ 1 ].reverse();
		}
	},
	setElement: function(el) 
	{ 
		for( var i = 0; i < this.elements.length; i++ )
		{
			if( !this.elements[i][ 0 ] ) {
				this.elements[i][ 0 ] = el;
			}
		}
	},
	update: function( timeDiff )
	{
		
		//console.log( this.progress.toFixed(1) + ' = ( ' + this.currentDuration.toFixed(1) + ' + ' + timeDiff.toFixed(1)   + ' )  / ' + this.totalDuration.toFixed(1) );
		
		if( this.currentDuration === -1 )
		{
			this.currentDuration = 0;
			// set everything to initial values
			for( var i = 0; i < this.elements.length; i++ )
			{
				this.elements[i][ 1 ].updateElement( this.elements[i][ 0 ],0 );
			}
		}
		else {
			this.currentDuration += timeDiff;
		}
		
		if( this.progress >= 1 ) return false;		
		this.progress = this.currentDuration / this.totalDuration ;
		
		if( !this.started ) {
			for( var i = 0; i < this.elements.length; i++ )
			{
				if( this.totalDuration == 0 ) 
				{
					this.elements[i][ 1 ].updateElement( this.elements[i][ 0 ], 1 );
				}
				this.elements[i][ 1 ].playInit( this.elements[i][ 0 ], this.totalDuration );
			}
			this.started = true;
			setTimeout( () => {
				for( var i = 0; i < this.elements.length; i++ )
				{
					this.elements[i][ 1 ].play( this.elements[i][ 0 ], this.totalDuration );
				}
			}, 100 );
				
		}
		
		if( this.progress >= 1 ) return false;
		return true;
		
	},
	deinitialize: function()
	{
		for( var i = 0; i < this.elements.length; i++ )
		{
			this.elements[i][ 1 ].reset(this.elements[i][ 0 ]);
			this.elements[i][ 1 ].remove();
		}
	},
	isComplete: function()
	{
		var errorComplete = this.currentDuration >= this.totalDuration + 2000;
		if( errorComplete ) {
			return true;
		}
		
		var isComplete = this.currentDuration >= this.totalDuration;
		//console.error( ( isComplete ? 'true' : 'false' ) + " : " + this.elements.length );
		if( !isComplete )
		{
			return false;
		}
		
		for( var i = 0; i < this.elements.length; i++ )
		{
			isComplete &= this.elements[i][1].isComplete();
		}
		//console.error( ( isComplete ? 'true' : ' false' )  );
		return isComplete;
	},
	addRectAnimation: function( sx, sy, sw, sh, ex, ey, ew, eh, sp, ep )
	{
		var sp = typeof( sp ) !== 'undefined' ? Math.max( 0, Math.min( 1, sp ) ) : 0;
		var ep = typeof( ep ) !== 'undefined' ? Math.max( 0, Math.min( 1, ep ) ) : 1;
		var s = { 
			x: sx + 'px',
			y: sy + 'px',
			width: sw + 'px',
			height: sh + 'px'
		};
		var e = { 
			x: ex + 'px',
			y: ey + 'px',
			width: ew + 'px',
			height: eh + 'px'
		};
		var attrAnim = new attribTransition( s, e, sp, ep, this.transitionTiming );
		
		
		var rect = svg.createRect (sx, sy, sw, sh );
		myClipPath.append( rect );
		
		this.elements.push( [rect, attrAnim ] );
	},
	addRectAnimationSimple: function( s, e, sp, ep )
	{
		var sp = typeof( sp ) !== 'undefined' ? Math.max( 0, Math.min( 1, sp ) ) : 0;
		var ep = typeof( ep ) !== 'undefined' ? Math.max( 0, Math.min( 1, ep ) ) : 1;
		var attrAnim = new attribTransition( s, e, sp, ep, this.transitionTiming );
		
		
		var rect = svg.createRect ( s.x, s.y, s.width, s.height );
		myClipPath.append( rect );
		
		this.elements.push( [rect, attrAnim ] );
	},
	addEllipseAnimation: function( sx, sy, sw, sh, ex, ey, ew, eh, sp, ep )
	{
		var sp = typeof( sp ) !== 'undefined' ? Math.max( 0, Math.min( 1, sp ) ) : 0;
		var ep = typeof( ep ) !== 'undefined' ? Math.max( 0, Math.min( 1, ep ) ) : 1;
		var s = { 
			cx: sx + 'px',
			cy: sy + 'px',
			rx: sw + 'px',
			ry: sh + 'px'
		};
		var e = { 
			cx: ex + 'px',
			cy: ey + 'px',
			rx: ew + 'px',
			ry: eh + 'px'
		};
		var attrAnim = new attribTransition( s, e, sp, ep, this.transitionTiming );
		
		var rect = svg.createEllipse( sx, sy, sw, sh );
		myClipPath.append( rect );
		
		this.elements.push( [rect, attrAnim ] );
	},
	addEllipseAnimationSimple: function( s, e, sp, ep )
	{
		var sp = typeof( sp ) !== 'undefined' ? Math.max( 0, Math.min( 1, sp ) ) : 0;
		var ep = typeof( ep ) !== 'undefined' ? Math.max( 0, Math.min( 1, ep ) ) : 1;
		var attrAnim = new attribTransition( s, e, sp, ep, this.transitionTiming );
		
		
		var rect = svg.createEllipse ( s.cx, s.cy, s.rx, s.ry ) ;
		myClipPath.append( rect );
		
		this.elements.push( [rect, attrAnim ] );
	},
	addOpacity: function( el, sp, ep )
	{
		var sp = typeof( sp ) !== 'undefined' ? Math.max( 0, Math.min( 1, sp ) ) : 0;
		var ep = typeof( ep ) !== 'undefined' ? Math.max( 0, Math.min( 1, ep ) ) : 1;
		var s = { 
			opacity: sp
		};
		var e = { 
			opacity: ep
		};
		
		var attrAnim = new attribTransition( s, e, sp, ep, this.transitionTiming );
		
		
		//var rect = svg.createRect (sx, sy, sw, sh );
		//myClipPath.append( rect );
		
		this.elements.push( [null, attrAnim ] );
	},
	/*
	addRectGradient: function()
	{
		var grad = svg.createGradient ();
		var rect = svg.createRect ( 0, 0, 1, 1 );
		
		var svgAnim = svg.createAnimation( 'offset', '0', '1' );
		
		//var attrAnim1 = new attribTransition( {'stop-opacity':'0'}, {'stop-opacity':'1'}, 0, 0.5, this.transitionTiming );
		//var attrAnim2 = new attribTransition( {'stop-opacity':'0'}, {'stop-opacity':'1'}, 0.5, 1, this.transitionTiming );
		
		rect.setAttributeNS(null, 'fill', 'url(#'+grad.getAttributeNS( null, 'id' )+')');
		//rect.url(#grad1)
		myClipPath.append( grad );
		myClipPath.append( rect );
		
		//console.warn( grad.childNodes[0] );
		grad.childNodes[0].appendChild( svgAnim );
		
		//console.log( grad );
		//this.elements.push( [grad.childNodes[0], attrAnim1 ] );
		//this.elements.push( [grad.childNodes[1], attrAnim2 ] );
		
	},*/
	addCenteredPolygonAnimation: function( points, sp, ep )
	{
		var sp = typeof( sp ) !== 'undefined' ? Math.max( 0, Math.min( 1, sp ) ) : 0;
		var ep = typeof( ep ) !== 'undefined' ? Math.max( 0, Math.min( 1, ep ) ) : 1;
		var s = { 
			transform: 'scale( 0, 0 )',
			'transform-origin': 'center'
		};
		var e = { 
			transform: 'scale( 1, 1 )',
			'transform-origin': 'center'
		};
		
		var attrAnim = new attribTransition( s, e, sp, ep, this.transitionTiming );
		
		var rect = svg.createPolygon( points ) ;
		myClipPath.append( rect );
		
		
		this.elements.push( [rect, attrAnim ] );
	}
};