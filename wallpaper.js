
function wallpaper( opts, onInit, onRender, onResize, onApplyGeneralProperties, onApplyUserProperties, onAudioData, onUserDirectoryFilesAddedOrChanged, onUserDirectoryFilesRemoved, onPause )
{
	this.log = typeof log !== 'undefined' ? log : null;
	this.timer = typeof timer !== 'undefined' ? timer : null;
	
	this.canvas = null;
	this.context = null;
	this.fpsLabel = null;
	
	this.noAudioDelay = null;
	
	this.settings = {
		hideFps: true,
		hideTimer: true,
		hideLog: true,
		targetFrameRate: 60, /* frames per second */
		estimateFrameRenderDuration: 2, /* in milliseconds */
		canvasScaling: 1
	};
	this.generalSettings = {};
	this.userSettings = {};
	this.audioData = [];
	
	if( typeof opts === 'object' ) {
		for( var i in opts )
		{
			if( opts.hasOwnProperty(i) && this.settings.hasOwnProperty(i) ) {
				this.settings[i] = opts[i];
			}
		}
	}

	this.frameIntervalCheck = 1000/this.settings.targetFrameRate;// - this.settings.estimateFrameRenderDuration;

	this.onInit = onInit;
	this.onRender = onRender;
	this.onResize = onResize;
	this.onPause = onPause;
	this.onApplyGeneralProperties = onApplyGeneralProperties;
	this.onApplyUserProperties = onApplyUserProperties;
	this.onAudioData = onAudioData;
	this.onUserDirectoryFilesAddedOrChanged = onUserDirectoryFilesAddedOrChanged;
	this.onUserDirectoryFilesRemoved = onUserDirectoryFilesRemoved;
	
	this.init();
}

wallpaper.prototype = {
	init: function()
	{
		var self = this;
		
		this.createFpsLabel();
		
		if( this.settings.hideFps && this.fpsLabel ) {
			this.hideFps();
		}
		if( this.settings.hideTimer && this.timer ) {
			this.hideTimer();
		}
		if( this.settings.hideLog && this.log ) {
			this.hideLog();
		}

		this.canvas = document.getElementById('canvas');
		if( this.canvas ) {
			this.canvas.style.transformOrigin = '0 0';
			if( this.settings.canvasScaling != 1 ) {
				this.canvas.style.transform = 'scale(' + (this.settings.canvasScaling+0.01) +' )'; //adding a bit in case of rounding errors that cause white lines on edge
			}
			
			this.context = this.canvas.getContext('2d');
			//this.context.translate(0.5, 0.5);
		}

		this.ticks = 0;
		this.lastFrame = performance.now();
		this.nextFrame = performance.now();
		this.fpsTimer = performance.now();

		this.refreshAll();
		
		if( this.onInit ) {
			try {
				this.onInit( this );
			}
			catch( ex ) {
				console.error( ex.message );
				//if( this.log ) this.log.append( ex );
			}
		}
		
		this.noAudioDelay = new delayed( function() {
			console.error( 'Not receiving audio from Wallpaper Engine' );
		}, 10000 );
		this.noFileData = new delayed( function() {
			console.error( 'No Files Received' );
		}, 1000 );

		var self = this;
		window.addEventListener('resize', function () { self.onWindowResize(); } );
		window.requestAnimationFrame( function() { self.animationLoop(); } );
		window.wallpaperPropertyListener = {
			applyUserProperties: function( properties ) {self.applyUserProperties( properties );},
			applyGeneralProperties: function( properties ) {self.applyGeneralProperties( properties );},
		    userDirectoryFilesAddedOrChanged: function(propertyName, changedFiles) { /*(self.noFileData.cancel()*/ self.userDirectoryFilesAddedOrChanged( propertyName, changedFiles ); },
		    userDirectoryFilesRemoved: function(propertyName, removedFiles) { self.userDirectoryFilesRemoved( propertyName, removedFiles ); },
			setPaused: function(isPaused) { self.setPaused( isPaused ); }
		};
		//this.noFileData.trigger();
	    //this.registerAudioListener();
	},
    userDirectoryFilesAddedOrChanged: function(propertyName, changedFiles) {
        
        // propertyName is a string of value customdirectory, for example
        // changedFiles contains all added (or modified) file paths
					//console.log( 'files' );
		if( this.onUserDirectoryFilesAddedOrChanged ) {
			try {
				this.onUserDirectoryFilesAddedOrChanged( this, propertyName, changedFiles  );
			} 
			catch( ex ) {
				console.error( ex.message, ex.stack );
			}
		}

    },
    userDirectoryFilesRemoved: function(propertyName, removedFiles) {
    
        // propertyName is a string of value customdirectory, for example
        // removedFiles contains all removed file paths
		if( this.onUserDirectoryFilesRemoved ) {
			try {
				this.onUserDirectoryFilesRemoved( this, propertyName, removedFiles  );
			} 
			catch( ex ) {
				console.error( ex.message, ex.stack );
			}
		}

    },
	createFpsLabel: function() 
	{
		var self = this;
		this.fpsLabel = document.createElement( 'div' );
	
		this.fpsLabel.style.position = 'fixed';
		this.fpsLabel.style.top = 0;
		this.fpsLabel.style.left= 0;
		this.fpsLabel.style.background = 'rgba( 0, 0, 0, 196 )';
		this.fpsLabel.style.color = 'white';
		this.fpsLabel.style.zIndex = '1000';
		this.fpsLabel.style.visibility = 'visible';
		
		var bodyCheckTimeout = function()
		{
			if( document.body && document.body.appendChild ) {
				document.body.appendChild( self.fpsLabel );
			}
			else {
				setTimeout( function(){ bodyCheckTimeout(); }, 100 );
			}
		};
		setTimeout( function(){ bodyCheckTimeout(); }, 100 );
		
	},
	getTargetFramerate: function(  )
	{
		return this.settings.targetFrameRate;
	},
	getTargetFrameInterval: function(  )
	{
		return this.frameIntervalCheck;
	},
	setTargetFramerate: function( fps )
	{
		//console.error( 'targetfps', fps );
		this.settings.targetFrameRate = fps;// - this.settings.estimateFrameRenderDuration;
		this.frameIntervalCheck = 1000/this.settings.targetFrameRate;// - this.settings.estimateFrameRenderDuration;
	},
	setPaused: function( isPaused )
	{
		if( this.isPaused && !isPaused ) {			
			this.lastFrame =  performance.now();
		}
		this.isPaused = isPaused;
		
		if( this.onPause ) {
			try {
				this.onPause( this, isPaused );
			}
			catch( ex ) {
				console.error( ex.message );
			}
		}
	},
	onWindowResize: function()
	{
		this.refreshAll();
		if( this.onResize ) {
			try {
				this.onResize( this );
			}
			catch( ex ) {
				console.error( ex.message );
			}
		}

	},
	registerAudioListener: function()
	{
		var self = this;
		if( window.wallpaperRegisterAudioListener ) {
			//console.log( 'registerAudioListener' );
			window.wallpaperRegisterAudioListener(function(data) { self.noAudioDelay.trigger(); self.onAudioDataReceived( data ); });
			this.noAudioDelay.trigger(); 
		}
		else {
			console.error( 'can\'t register audio listener' );
		}
	},
	onAudioDataReceived: function( data )
	{
		for( var i = 0; i < data.length; i++ ) {
			if( isNaN(data[i]) || !isFinite( data[i]) ) {
				//if( this.log ) { 
				//	this.log.append( 'data['+i+']: ' + data[i] );
				//}
				data[i] = 0;
			}
		}
		this.audioData = data;
		if( this.onAudioData ) {
			try {
				this.onAudioData( this, data );
			}
			catch( ex ) {
				console.error( ex.message );
			}
		}
		this.hideLog();
	},
	applyGeneralProperties: function( properties )
	{
		//this.hideLog();
		for( var i in properties ) {
			if( properties.hasOwnProperty( i ) ) {
			//	this.generalSettings[i] = properties[i];
			}
		}
		if(  properties.fps ) {
			var val =  Math.max( 5, Math.min( 60, 1*parseInt( properties.fps ) ) );
			this.setTargetFramerate( val );
		}
		
		//this.registerAudioListener();
		
		if( this.onApplyGeneralProperties ) {
			try {
				this.onApplyGeneralProperties( this, properties );
			} 
			catch( ex ) {
				console.error( ex.message );
			}
		}

	},
	applyUserProperties: function( properties )
	{
		//this.hideLog();
		for( var i in properties ) {
			if( properties.hasOwnProperty( i ) ) {
				//this.userSettings[i] = properties[i];
			}
		}
		
		//this.registerAudioListener();
		
		if( this.onApplyUserProperties ) { 
			try {
				this.onApplyUserProperties( this, properties );
			}
			catch( ex ) {
				console.error( ex.message );
			}
		}

	},
	refreshAll: function()
	{
		if( this.canvas ) {
			this.width = this.canvas.width = window.innerWidth/this.settings.canvasScaling;
			this.height = this.canvas.height = window.innerHeight/this.settings.canvasScaling;
		}
		else {
			this.width = window.innerWidth/this.settings.canvasScaling;
			this.height = window.innerHeight/this.settings.canvasScaling;
		}
	},
	animationLoop: function()
	{ 
		var self = this;
		
		var now = performance.now();
		var timeStep = now - this.lastFrame;

		window.requestAnimationFrame( function() { self.animationLoop(); } );
		if( now < this.nextFrame ) { // skip frame until timeStep ( in milliseconds ) has passed
			//setTimeout( function() { self.animationLoop(); } , this.nextFrame - now - 1 );
			return;
		}
		
		
		if( this.timer ) this.timer.start("wallpaper::animationLoop");
		this.lastFrame = now;
		this.nextFrame += this.frameIntervalCheck;
		if( this.nextFrame - now > this.frameIntervalCheck*2) {
			this.nextFrame = now + this.frameIntervalCheck; 
		}
		this.ticks++;

		if( this.timer ) this.timer.start("wallpaper::onRender");
		if( this.onRender ) {
			try {
				this.onRender( this, timeStep, this.ticks );
			}
			catch( ex ) {
				console.error( ex.message );
			}
		}
		if( this.timer ) this.timer.stop("wallpaper::onRender");
		this.updateFps();
		
		var now2 = performance.now();
		this.renderTimeLastTime = now2-now;
		if( this.timer ) this.timer.stop("wallpaper::animationLoop");
		//this.frameIntervalCheck = 1000/this.settings.targetFrameRate;
		//setTimeout( function() { self.animationLoop(); } ,this.nextFrame - now2 - 1  );

	},
	updateFps: function()
	{
		if( !this.fpsLabel ) return;
		
		var now = performance.now();
		this.frames++;
		if( now - this.fpsTimer > 1000 ) {		
			var frames = this.frames;
			this.fpsLabel.innerHTML = frames + ' fps / ' + this.renderTimeLastTime + ' ms last frame / ' + this.ticks + ' ticks';
			this.fpsTimer = now;
			this.frames = 0;
		}
	},
	showFps: function() { this.fpsLabel.style.display = 'block'; },
	hideFps: function() { this.fpsLabel.style.display = 'none'; },
	showLog: function() { this.log.htmlElement.style.display = 'block'; },
	hideLog: function() { this.log.htmlElement.style.display = 'none'; },
	showTimer: function() { this.timer.htmlElement.style.display = 'block'; },
	hideTimer: function() { this.timer.htmlElement.style.display = 'none'; }
};

// fake audio data if needed
if( false && !window.wallpaperRegisterAudioListener ) {
	var _wallpaperAudioInterval = null;
    window.wallpaperRegisterAudioListener = function( callback ) {
		if( callback !== null ) {
			if( _wallpaperAudioInterval ) {
				clearInterval( _wallpaperAudioInterval );
				_wallpaperAudioInterval = null;
			}
			var cnt = 0;
			_wallpaperAudioInterval = setInterval( function() {
				cnt++;
				var data = [];
				for( var i = 0; i < 64; i++ ){
					var v = 1 + (Math.sin( ( i * 14 + cnt*120 )* Math.PI / 180 )  + Math.sin( ( i * 17 + cnt*90 )* Math.PI / 180 ))/2 ; // limit range but still allow it to go above 1 to test clamping
					data[i] = v;
					data[i+64]= v;
				}
				callback( data );
			}, 33 );
		}
	};
}

function loadJSON(path, success, error)
{
    var xhr = new XMLHttpRequest();
    xhr.onreadystatechange = function()
    {
        if (xhr.readyState === XMLHttpRequest.DONE) {
            if (xhr.status === 200) {
                if (success)
                    success(JSON.parse(xhr.responseText));
            } else {
                if (error)
                    error(xhr);
            }
        }
    };
    xhr.open("GET", path, true);
    xhr.send();
}

function loadProjectJson()
{
						//window.wallpaperPropertyListener.applyUserProperties( data.general.properties );
						//return;
	loadJSON( './project.json', 
				function( data )
				{ 
					if( window.wallpaperPropertyListener && window.wallpaperPropertyListener.applyUserProperties )
					{
						window.wallpaperPropertyListener.applyUserProperties( data.general.properties );
					}
				},
				function(xhr){
					console.error( xhr );
				});
		
}

// load project settings
//loadProjectJson();



		

