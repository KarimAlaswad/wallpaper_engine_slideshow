
function delayed( callback, timeout )
{
	var self = this;
	
	this.timeout = timeout;
	
	this.shouldTrigger = false;
	this.triggerTimeout = timeout;
	
	this.runningSince = performance.now();
	this.timeSpent = 0;
	this._timeout = null;
	
	this.onProgress = null;
	this.onProgressInterval = null;
	this.onProgressHandler = function() { self.triggerOnProgress(); }
	
	this.callback = function() { 
		self.shouldTrigger = false; 
		self.timeout = 0; 
		self.timeSpent = self.triggerTimeout; 
		clearInterval( self.onProgressInterval );
		callback(); 
	};
	
}

delayed.prototype = {
	trigger: function() { 
		this.cancel();
		
		this.shouldTrigger = true;
		this.runningSince = performance.now();
		this.timeout = this.triggerTimeout;
		this.timeSpent = 0; 
		this._timeout = setTimeout( this.callback, this.triggerTimeout );
		this.onProgressInterval = setInterval( this.onProgressHandler, 16.6 );
		
	},
	pause: function()
	{
		var timeSpent = performance.now() - this.runningSince;
		
		this.timeout = this.timeout - timeSpent;
		this.timeSpent += timeSpent;
		
		if( this.timeout < 0 ) {
			this.timeout = 0;
			this.timeSpent = this.triggerTimeout;
		}
		
		if( this._timeout )  {
			clearTimeout( this._timeout );
			this._timeout = null;
		}
		clearInterval( this.onProgressInterval );
		
	},
	resume: function()
	{
		if( this._timeout ) return;
		
		this.runningSince = performance.now();
		if( this.shouldTrigger ) {
			this._timeout = setTimeout( this.callback, this.timeout );
		}
		this.onProgressInterval = setInterval( this.onProgressHandler, 16.6 );
	},
	cancel: function() { 
		clearInterval( this.onProgressInterval );
		if( this._timeout ){
			clearTimeout( this._timeout );
			this._timeout = null;
		}
		this.shouldTrigger = false;
		this.timeout = this.triggerTimeout;		
		this.timeSpent = 0; 
	},
	timeLeft: function()
	{
		var spentUnpaused = ( this._timeout ) ? performance.now() - this.runningSince : 0;
		return this.triggerTimeout - this.timeSpent - spentUnpaused;
	},
	progress: function()
	{
		var perc = this.timeLeft() / this.triggerTimeout;
		return 1 - perc;
	},
	triggerOnProgress: function()
	{
		if( this.onProgress )
		{
			this.onProgress( this.progress() );
		}
	}
};
