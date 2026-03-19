
"use strict";

function controls()
{
	var self = this;
	
	
	this.controlPanel = null;
	this.btnFirst = null;
	this.btnLast = null;
	this.btnPrev = null;
	this.btnNext = null;
	this.btnPause = null;
	this.btnPlay = null;
	this.btnPlaylist = null;
	
	this.paused = false;
	this.isVert = false;
	
	this.onFirstHandler = function() { self.first(); }
	this.onLastHandler = function() { self.last(); }
	this.onPrevHandler = function() { self.prev(); }
	this.onNextHandler = function() { self.next(); }
	this.onPauseHandler = function() { self.pause(); }
	this.onPlayHandler = function() { self.play(); }
	this.onPlaylistHandler = function() { self.togglePlaylist(); }
	
	this.onFirst = null;
	this.onLast = null;
	this.onPrev = null;
	this.onNext = null;
	this.onPause = null;
	this.onPlay = null;
	this.onPlaylist = null;
	this.onFade = null;
	
	this.enabled = false;
	
	this.hiddenOpacity = 0;
	
	this.currentOpacity = 0;
	this.targetOpacity = this.hiddenOpacity;
	this.onUpdateOpacityHandler = function() { self.onUpdateOpacity(); }
	this.opacityTimeout = null;
	
	this.progress = 0;
	
	this.init();
	
}

controls.prototype = {
	init: function()
	{
		this.controlPanel = htmlToElements(
			'<div id="controls"><!--'
			+ '	--><div id="controls-buttons"><!--'
			+ '	--><button id="btn-first" class="btn">'
			+ '		<span style="width: 0px; height: 20px; border-width: 2.5px; display: inline-block; background: black;"></span>'
			+ '		<span style="width: 0; height: 0; display: inline-block; border-left: solid transparent; border-top: solid transparent; border-bottom: solid transparent; border-width: 10px; margin-left: -10px;"></span>'
			+ '	</button><!--'
			+ '	--><button id="btn-prev" class="btn">'
			+ '		<span style="width: 0; height: 0; display: inline-block; border-left: solid transparent; border-top: solid transparent; border-bottom: solid transparent; border-width: 10px; margin-left: -10px;"></span>'
			+ '		<span style="width: 0; height: 0; display: inline-block; border-left: solid transparent; border-top: solid transparent; border-bottom: solid transparent; border-width: 10px; margin-left: -10px;"></span>'
			+ '	</button><!--'
			+ '	--><button id="btn-pause" class="btn">'
			+ '		<span style="width: 0px; height: 20px; border-width: 2.5px; display: inline-block; background: black;"></span>'
			+ '		<span style="width: 0px; height: 20px; border-width: 2.5px; display: inline-block; background: black; margin-left: 2px;"></span>'
			+ '	</button><!--'
			+ '	--><button id="btn-play" class="btn">'
			+ '		<span style="width: 0; height: 0; display: inline-block;  border-right: solid transparent; border-top: solid transparent; border-bottom: solid transparent; border-width: 10px; margin-right: -10px;"></span>'
			+ '	</button><!--'
			+ '	--><button id="btn-next" class="btn">'
			+ '		<span style="width: 0; height: 0; display: inline-block;  border-right: solid transparent; border-top: solid transparent; border-bottom: solid transparent;  border-width: 10px; margin-right: -10px;"></span>'
			+ '		<span style="width: 0; height: 0; display: inline-block;  border-right: solid transparent; border-top: solid transparent; border-bottom: solid transparent;  border-width: 10px; margin-right: -10px;"></span>'
			+ '	</button><!--'
			+ '	--><button id="btn-last" class="btn">'
			+ '		<span style="width: 0; height: 0; display: inline-block;  border-right: solid transparent; border-top: solid transparent; border-bottom: solid transparent;  border-width: 10px; margin-right: -10px;"></span>'
			+ '		<span style="width: 0px; height: 20px; border-width: 2.5px; display: inline-block; background: black;"></span>'
			+ '	</button><!--'
			+ '	--><button id="btn-playlist" class="btn highlight" >'
			+ '		<span style="width: 20px; height: 0; border-width: 1px; border-style: solid; display: inline-block; margin-top: -1px;"></span>'
			+ '		<span style="width: 20px; height: 0; border-width: 1px; border-style: solid; display: inline-block; margin-top: -1px;"></span>'
			+ '		<span style="width: 20px; height: 0; border-width: 1px; border-style: solid; display: inline-block; margin-top: -1px;"></span>'
			+ '		<span style="width: 20px; height: 0; border-width: 1px; border-style: solid; display: inline-block; margin-top: -1px;"></span>'
			+ '		<span style="width: 20px; height: 0; border-width: 1px; border-style: solid; display: inline-block; margin-top: -1px;"></span>'
			+ '	</button><!--'
			+ '--></div><!--'
			+ '	--><div id="controls-progressbar-1"><div id="controls-progressbar-1-progress"></div></div><!--'
			//+ '	--><div id="controls-progressbar-2"><div id="controls-progressbar-2-progress"></div></div><!--'
			+ '	--></div>'
		);
		document.body.appendChild( this.controlPanel );
		this.btnFirst = document.getElementById( "btn-first" );
		this.btnLast = document.getElementById( "btn-last" );
		
		this.btnPrev = document.getElementById( "btn-prev" );
		this.btnNext = document.getElementById( "btn-next" );
		
		this.btnPause = document.getElementById( "btn-pause" );
		this.btnPlay = document.getElementById( "btn-play" );
		
		this.btnPlaylist = document.getElementById( "btn-playlist" );
		
		this.divProgress1Parent = document.getElementById( "controls-progressbar-1" );
		this.divProgress1 = document.getElementById( "controls-progressbar-1-progress" );
		//this.divProgress2 = document.getElementById( "controls-progressbar-2-progress" );
		
		this.btnFirst.onclick = this.onFirstHandler;
		this.btnLast.onclick = this.onLastHandler;
		
		this.btnPrev.onclick = this.onPrevHandler;
		this.btnNext.onclick = this.onNextHandler;
		
		this.btnPause.onclick = this.onPauseHandler;
		this.btnPlay.onclick = this.onPlayHandler;
		
		this.btnPlaylist.onclick = this.onPlaylistHandler;
		
		this.updateButtonVisibility();
		this.startOpacityUpdate();
		this.updateProgress();
	},
	play: function()
	{
		this.paused = false;
		this.updateButtonVisibility();
		
		if( typeof this.onPlay == 'function' ) this.onPlay();
	},
	pause: function()
	{
		this.paused = true;
		this.updateButtonVisibility();
		
		if( typeof this.onPause == 'function' ) this.onPause();
	},
	next: function()
	{
		if( typeof this.onNext == 'function' ) this.onNext();
	},
	prev: function()
	{
		if( typeof this.onPrev == 'function' ) this.onPrev();
	},
	first: function()
	{
		if( typeof this.onFirst == 'function' ) this.onFirst();
	},
	last: function()
	{
		if( typeof this.onLast == 'function' ) this.onLast();
	},
	enable: function()
	{
		this.enabled = true;
	},
	disable: function()
	{
		this.enabled = false;
		this.hide();
	},
	show: function()
	{
		if( !this.enabled ) {
			this.hide();
			return;
		}
		this.targetOpacity = 1;
		this.startOpacityUpdate();
		//this.controlPanel.style.display = 'block';
	},
	hide: function()
	{
		this.targetOpacity = this.hiddenOpacity;
		this.startOpacityUpdate();
		//this.controlPanel.style.display = 'none';
	},
	startOpacityUpdate: function()
	{
		this.currentOpacity = this.controlPanel.style.opacity*1;
		
		if( this.opacityTimeout ) clearTimeout( this.opacityTimeout );
		
		this.opacityTimeout = setTimeout( this.onUpdateOpacityHandler, 16.6 );
	},
	onUpdateOpacity: function()
	{
		this.opacityTimeout = null;
		
		var diff = this.targetOpacity - this.currentOpacity;
		if( Math.abs( diff ) < 0.0000001 ) {
			return;
		} 
		
		var dir = diff > 0 ? 1 : -1;
		this.currentOpacity = this.currentOpacity + dir * 0.05;
		
		if( dir == 1 && this.currentOpacity > this.targetOpacity ) this.currentOpacity = this.targetOpacity;
		else if( dir == -1 && this.currentOpacity < this.targetOpacity ) this.currentOpacity = this.targetOpacity;
		
		if( this.currentOpacity < 0.001 && this.controlPanel.style.display != 'none' ) {
			this.controlPanel.style.display = 'none';
			this.controlPanel.style.opacity = 0;
		}
		else if( this.controlPanel.style.display != 'block' ) {
			this.controlPanel.style.display = 'block';
			this.controlPanel.style.opacity = 1;
		}
			
		this.controlPanel.style.opacity = this.currentOpacity;	
		try { 
			if( typeof this.onFade === 'function' ) this.onFade( this.currentOpacity );
		}
		catch( ex ) {
			console.error( ex.message );
		}
		
		this.startOpacityUpdate();
	},
	getOpacity: function()
	{
		return this.currentOpacity;
	},
	showPlaylist: function()
	{
		this.btnPlaylist.className = 'btn highlight';
		if( typeof this.onPlaylist == 'function' ) this.onPlaylist( true );
	},
	hidePlaylist: function()
	{
		this.btnPlaylist.className = 'btn';
		if( typeof this.onPlaylist == 'function' ) this.onPlaylist( false );
	},
	togglePlaylist: function()
	{
		if( this.btnPlaylist.className.indexOf( 'highlight' ) != -1 ) {
			this.hidePlaylist();
		}
		else {
			this.showPlaylist();
		}
	},
	updateButtonVisibility: function()
	{
		if( this.paused ) {
			this.btnPause.style.display = 'none';
			this.btnPlay.style.display = '';
		}
		else {
			this.btnPlay.style.display = 'none';
			this.btnPause.style.display = '';
		}
	},
	setLayout: function( layout )
	{
		switch( layout ) {
			case 'left':
				this.isVert = true;
				this.controlPanel.className = 'vert left';
				this.divProgress1Parent.className = 'left';
				break;
			case 'right':
				this.isVert = true;
				this.controlPanel.className = 'vert right';
				this.divProgress1Parent.className = 'right';
				break;
			case 'top':
				this.isVert = false;
				this.controlPanel.className = 'horz top';
				this.divProgress1Parent.className = 'top';
				break;
			case 'bottom':
				this.isVert = false;
				this.controlPanel.className = 'horz bottom';
				this.divProgress1Parent.className = 'bottom';
				break;
		}
		
		this.updateProgress();
	},
	setScale: function( perc )
	{
		this.controlPanel.style.transform = 'scale(' + perc + '%)';
	},
	setPosition: function( x, y )
	{
		this.controlPanel.style.left = x + 'px';
		this.controlPanel.style.top = y + 'px';
	},
	setProgress: function( perc )
	{
		this.progress = Math.max( -1, Math.min( 1, perc ) ); //< 0 ? 1+perc : perc; // negative perc indicates transition, positive is deplaying image
		this.updateProgress(  );
	},
	updateProgress: function()
	{
		if( this.currentOpacity <= 0.001 ) return;
		
		if( this.isVert )
		{
			this.divProgress1.style.left = '0%';
			this.divProgress1.style.width = '100%';
			if( this.progress > 0 ) 
			{
				this.divProgress1.style.height = ( ( Math.abs( this.progress ) ) * 100 ) + '%';
				this.divProgress1.style.top = '0%';
			}
			else {
				this.divProgress1.style.height = ( ( 1 - Math.abs( this.progress ) ) * 100 ) + '%';
				this.divProgress1.style.top = ( ( Math.abs( this.progress ) ) * 100 ) + '%';
			}
		}
		else {
			this.divProgress1.style.top = '0%';
			this.divProgress1.style.height = '100%';
			if( this.progress > 0 ) 
			{
				this.divProgress1.style.width = ( ( Math.abs( this.progress ) ) * 100 ) + '%';
				this.divProgress1.style.left = '0%';
			}
			else {
				this.divProgress1.style.width = ( ( 1 - Math.abs( this.progress ) ) * 100 ) + '%';
				this.divProgress1.style.left = ( ( Math.abs( this.progress ) ) * 100 ) + '%';
			}
		}
	},
	
}
	