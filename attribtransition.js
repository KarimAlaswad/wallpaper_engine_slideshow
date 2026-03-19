

var ___animCounter = 0;

function attribTransition( startAttribs, endAttribs, startPerc, endPerc, timingFunc )
{
	this.s = startAttribs;
	this.e = endAttribs;
	
	this.sp = typeof( startPerc ) !== 'undefined' ? Math.max( 0, Math.min( 1, startPerc ) ) : 0;
	this.ep = typeof( endPerc ) !== 'undefined' ? Math.max( 0, Math.min( 1, endPerc ) ) : 1;
	
	if( this.ep < this.sp ) {
		var tmp = this.ep;
		this.ep = this.sp;
		this.sp = tmp;
	}
	
	this.dp = this.ep - this.sp; // perc diff
	this.lp = -1; 	// last perc
	
	this.startedAt = -1;
	this.transitionTiming = timingFunc || "ease-in-out";
	
	this.keyframeAnim = null;
	this.keyFrameAnimEnded = false;
}
attribTransition.prototype = {
	reverse: function()
	{
		var tmp = this.s;
		this.s = this.e;
		this.e = tmp;
		
		var sp = 1 - this.ep;
		var ep = 1 - this.sp;
		this.sp = sp;
		this.ep = ep;
		/*
		if( this.s.fill ) {
			this.s.fill = 'white';
			this.e.fill = 'black';
			tmp = this.s.fill;
			this.s.fill = this.e.fill;
			this.e.fill = tmp;
		}
		*/
		this.remove();
	},
	getValues: function(perc) {
		perc = Math.max( 0, Math.min( 1, perc ) );
		var results = {};
		for( var i in this.s )
		{
			results[ i ]  = parseFloat( this.s[i] ) + (  parseFloat( this.e[i])- parseFloat( this.s[i]) ) * perc;
		}
		return results;
	},
	getStartValues: function() {
		var results = {};
		for( var i in this.s )
		{
			results[ i ]  = this.s[i];
		}
		return results;
	},
	getEndValues: function() {
		var results = {};
		for( var i in this.e )
		{
			results[ i ]  = this.e[i];
		}
		return results;
	},
	updateElement: function( el, perc )
	{		
		if( perc != 0 ) return;
		/*
		perc = Math.max( 0, Math.min( 1, perc ) );
		perc = ( perc - this.sp ) / this.dp; // correct perc
		perc = Math.max( 0, Math.min( 1, perc ) ); // reclamp
		
		//if( perc != this.lp ) {
		*/
		if( perc == 0 ) {
			var results = this.getStartValues( perc );
			this.lp = perc;
			for( var i in results)
			{
				el.setAttributeNS(null, i, results[ i ] );
			}
		}
		else if( perc == 1 ) {
			var results = this.getEndValues( perc );
			this.lp = perc;
			for( var i in results)
			{
				el.setAttributeNS(null, i, results[ i ] );
			}
		}
			
		//}
	},
	remove: function()
	{
		if( this.keyframeAnim )
		{
			this.keyframeAnim.remove();
			this.keyframeAnim = null;
		}
	},
	getKeyframeAnim: function()
	{
		if( !this.keyframeAnim ) {
			this.keyframeAnim  = keyframeAnim.generate( 
			{
				name: 'attribtransition' + (___animCounter++),
				'0%': this.s,
				'100%': this.e
			});
			this.keyFrameAnimEnded = false;
		}
		return this.keyframeAnim ;
	},
	playInit: function( el, duration )
	{
		this.duration = duration;
		this.updateElement( el, 0 );
		el.onanimationend = (e) => {
			this.keyFrameAnimEnded = true;
		};
				
	},
	play: function( el, duration )
	{
		this.startedAt = performance.now();
		keyframeAnim.play( 	el, 
							this.getKeyframeAnim().name, 
							{ 
								'duration': (duration*this.dp/1000).toFixed(3) + 's', 
								'delay': (duration*this.sp/1000).toFixed(3) + 's',
								'timingFunction': this.transitionTiming
							} 
						);
	},
	isComplete()
	{
		return this.keyFrameAnimEnded || this.duration == 0;// && performance.now() - this.startedAt > this.duration + 20;
	},
	reset: function( el )
	{
		keyframeAnim.reset( el );
	},
	pause: function( el )
	{
		keyframeAnim.pause( el );
	},
	resume: function( el )
	{
		keyframeAnim.resume( el );
	}
}