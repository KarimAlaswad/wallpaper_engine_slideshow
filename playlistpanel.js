
"use strict";

function playlistPanel( playlist )
{
	var self = this;
	this.playlist = playlist;
	
	this.currentVisibleIdx = 0;
	this.focusPlaylistOnIdx = -1; // -1 = focus on current/next .. >= 0 is fixed view
	//this.currentIdx = -1; // -1 = focus on current/next .. >= 0 is fixed view
	this.resetFileListTimeout = null;
	
	this.x = 'l'; // l, c, r 
	this.y = 't'; // t, m, b
	this.width = 300;
	this.height = 350;
	this.offsetX = 5;
	this.offsetY = 5;
	
	this.divPanelWrapper = null;
	this.divPanel = null;
	this.divStats = null;
	this.divPlaylist = null;
	
	this.onFileClick = null;
	this.onFileClickHandler = function() {
		if( self.onFileClick ) { 
			self.onFileClick( this ); 
		}
	}
	
	this.init();
}

playlistPanel.prototype = {
	init: function()
	{
		var self = this;
		
		this.divPanelWrapper = document.createElement( 'div' );
		this.divPanelWrapper.id = 'playlist-panel-wrapper';
		
		this.divPanel = document.createElement( 'div' );
		this.divPanel.id = 'playlist-panel';
		
		this.divStats = document.createElement( 'div' );
		this.divStats.id = 'playlist-stats';
		
		this.divWrapper = document.createElement( 'div' );
		this.divWrapper.id = 'playlist-wrapper';
		
		this.divPlaylist = document.createElement( 'ol' );
		this.divPlaylist.id = 'playlist';
		
		this.btnUp = htmlToElements( 
			'<button id="playlist-scroll-up" class="btn">'
			+ '		<span style="width: 0; height: 0; border-right: solid transparent; border-top: solid transparent; border-left: solid transparent; border-width: 8px; position: absolute; left: 3px; top: -2px;"></span>'
			+ '	</button>'
		);
		
		this.btnDown = htmlToElements( 
			'<button id="playlist-scroll-down" class="btn">'
			+ '		<span style="width: 0; height: 0; border-right: solid transparent; border-left: solid transparent; border-bottom: solid transparent; border-width: 8px; position: absolute; left: 3px; top: 8px;"></span>'
			+ '	</button>'
		);
		
		this.progressBar = htmlToElements( 
			'<div id="playlist-progress"></div>'
		);
		
		this.progressIndicator = htmlToElements( 
			'<div id="playlist-progress-indicator"></div>'
		);
		
		this.btnSearch = htmlToElements( 
			'<button id="playlist-btn-search" class="btn">'
			+ '		<span style="width: 7px; height: 7px; border: 2px solid black; position: absolute; top: 4px; left: 4px; border-radius: 6px; "></span>'
			+ '		<span style="width: 2px; height: 8px; display: inline-block; background: black; position: absolute; top: 13px; left: 14px; border: none; transform: rotate( -45deg ) "></span>'
			+ '	</button>'
		);
		this.btnSearch.id = 'playlist-search';
		
		this.divPanelWrapper.appendChild( this.divPanel );
		
		this.divPanel.appendChild( this.divStats );
		this.divPanel.appendChild( this.divWrapper );
		
		this.progressBar.appendChild( this.progressIndicator );
		
		this.divWrapper.appendChild( this.divPlaylist );
		this.divWrapper.appendChild( this.btnUp );
		this.divWrapper.appendChild( this.btnDown );
		this.divWrapper.appendChild( this.progressBar );
		this.divWrapper.appendChild( this.btnSearch );
		
		document.body.appendChild( this.divPanelWrapper );
		
		this.btnSearch.onclick = function()
		{
			// 41809
			var v = prompt("Search: ( leave empty & click ok to show all )");
			if( v === null ) return; // canceled
			
			v = v.trim();
			if( !v ) {
				// show all
				self.playlist.copyAllImagesToPlaylist();
			}
			else {
				// search for files containing v
				self.playlist.searchPlaylist( v );
			}
			var el = self.divPlaylist.querySelector('li:first-child');
			if( el && self.onFileClick ) {
				self.onFileClick( el );
			}
		}
		
		this.btnUp.onclick = function()
		{
			var idx = self.focusPlaylistOnIdx;
			if( idx < 0 ) {
				var el = self.divPlaylist.querySelector('.current');		
				idx = Array.prototype.indexOf.call( self.divPlaylist.childNodes, el );
			}
			if( idx < 0 ) idx = 0;
			
			var idxOld = idx;
			idx -= 11;
			if( idx < 6 ) {
				if( idxOld > 0 ) idx = 0;
				else idx = self.playlist.playlist.length-1;		
			}
			
			self._updateFileList( idx );
			self._updateProgressIndicator();
		}
		
		this.btnDown.onclick = function()
		{
			var idx = self.focusPlaylistOnIdx;
			if( idx < 0 ) {
				var el = self.divPlaylist.querySelector('.current');		
				idx = Array.prototype.indexOf.call( self.divPlaylist.childNodes, el );
			}
			if( idx < 0 ) idx = 0;
			
			var idxOld = idx;
			idx += 11;
			if( idx >= self.playlist.playlist.length ) {
				if( idxOld < self.playlist.playlist.length-6 ) idx = self.playlist.playlist.length-6;
				else idx = 0;
			}
			
			self._updateFileList( idx );
			self._updateProgressIndicator();
		}
		
		
		this.progressBar.onclick = function( e )
		{
			var pos, maxHeight;
			
			if( e.target === self.progressIndicator ) {
				maxHeight = self.progressBar.offsetHeight;
				pos = Math.max( 0, Math.min( maxHeight, e.offsetY + self.progressIndicator.offsetTop ) ); 
			}
			else if( e.target === self.progressBar ) {
				maxHeight = self.progressBar.offsetHeight - 10;
				pos = Math.max( 0, Math.min( maxHeight, e.offsetY - 5 ) ); // 5 px at top and bottom will go to begin and end
			}
			else {
				return;
			}
			
			console.log( pos, maxHeight );
		
			
			var maxHeight = self.progressBar.offsetHeight - 10;
			
			var perc = pos / maxHeight;
			
			var idx = Math.round( perc * self.playlist.length() );
			
			
			self._updateFileList( idx );
			self._updateProgressIndicator();
		};
		/*
		this.divPanel = document.getElementById( 'playlist-panel' );
		this.divStats = document.getElementById( 'playlist-stats' );
		this.divPlaylist = document.getElementById( 'playlist' );
		*/
	},
	show: function()
	{
		this.divPanelWrapper.style.display = 'block';
	},
	hide: function()
	{
		this.divPanelWrapper.style.display = 'none';
	},
	setPositionFromConfig( configValue )
	{
		var xy = configValue.split('');
		this.x = xy[ 1 ]
		this.y = xy[ 0 ];
		this._updatePosition();
	},
	setWidth( w )
	{
		this.width = w;
		this._updatePosition();
	},
	setHeight( w )
	{
		this.height = w;
		this._updatePosition();
	},
	setOffsetX( ox )
	{
		this.offsetX = ox;
		this._updatePosition();
	},
	setOffsetY( oy )
	{
		this.offsetY = oy;
		this._updatePosition();
	},
    _updatePosition()
	{
		this.divPanel.style.width = this.width + 'px';
		this.divPanel.style.height = this.height + 'px';
		
		switch( this.x ) 
		{
			case 'l': 
				this.divPanel.style.left = this.offsetX + 'px';
				this.divPanel.style.right = 'auto';
				
				this.divPanelWrapper.style.left = '0';
				this.divPanelWrapper.style.right = 'auto';
				break;
			case 'c': 
				this.divPanel.style.left = ( this.width / -2  + this.offsetX ) + 'px';
				this.divPanel.style.right = 'auto';
				
				this.divPanelWrapper.style.left = '50%';
				this.divPanelWrapper.style.right = 'auto';
				break;
			case 'r': 
				this.divPanel.style.left = 'auto';
				this.divPanel.style.right = this.offsetX + 'px';
				
				this.divPanelWrapper.style.left = 'auto';
				this.divPanelWrapper.style.right = '0';
				break;
		}
		
		switch( this.y ) 
		{
			case 't': 
				this.divPanel.style.top = this.offsetY + 'px';
				this.divPanel.style.bottom = 'auto';
				
				this.divPanelWrapper.style.top = '0';
				this.divPanelWrapper.style.bottom = 'auto';
				break;
			case 'r': 
				this.divPanel.style.top = ( this.height / -2 + this.offsetY ) + 'px';
				this.divPanel.style.bottom = 'auto';
				
				this.divPanelWrapper.style.top = '50%';
				this.divPanelWrapper.style.bottom = 'auto';
				break;
			case 'b': 
				this.divPanel.style.top = 'auto';
				this.divPanel.style.bottom = this.offsetY + 'px';
				
				this.divPanelWrapper.style.top = 'auto';
				this.divPanelWrapper.style.bottom = '0';
				break;
		}
		
		this._updateFileList( this.currentVisibleIdx );
	},
	updateList: function()
	{
		//console.error( 'update' );
		try {
			// remove all 
			while( this.divPlaylist.childNodes.length ) {
				this.divPlaylist.removeChild( this.divPlaylist.childNodes[ 0 ] );
			}
			
			// add new 
			for( var i = 0; i < this.playlist.playlist.length; i++ )
			{
				this._insertItemAt( i, this.playlist.playlist[ i ] );
			}
		}
		catch( ex ) {  /*console.error( ex.message );*/  }
        
		this._updateStats();
		this.renumberItems();
		this._updateProgressIndicator();
		this._updateFileList( this.currentVisibleIdx );
	},
	_insertItemAt: function( idx, item )
	{
		var newItem = this._createPlaylistEntry( item );
        newItem.style.display = 'none';
        newItem._file = item;
			
		if( idx < 0 ) idx = 0;
		if( idx >= 0 && idx < this.divPlaylist.childNodes.length ) {
			this.divPlaylist.insertBefore( newItem, this.divPlaylist.childNodes[ idx ] );
		}
		else {
			this.divPlaylist.appendChild( newItem );
		}
	},
	_removeItemAt: function( idx )
	{
		if( idx >= 0 && idx < this.divPlaylist.childNodes.length ) {
			this.divPlaylist.removeChild( this.divPlaylist.childNodes[ idx ] );
			//this.renumberItems();
		}
	},
	_removeItem: function( file )
	{
		if( file == null ) return;
		
		file = typeof file == 'object' ? file.name : file;		
		var el = this.divPlaylist.querySelectorAll('li[data-file="' + CSS.escape( file ) + '"]');
        this.divPlaylist.remove( el );
	},
	renumberItems: function()
	{
		var l = this.divPlaylist.childNodes.length;
		for( var i = 0; i < l; i++ ) {
			this.divPlaylist.childNodes[ i ].value = i+1;
		}
		
		var decimals = Math.floor( Math.log10( l ) ) + 1;
		this.divPlaylist.style.paddingLeft = ( decimals * 10 + 15 ) + 'px';
		//console.warn( decimals );
	},
	_createPlaylistEntry: function( item )
	{
		var li = document.createElement( 'li' );
		var fn = typeof item == 'object' ? item.name : item;
		
		var textnode = document.createTextNode( window.unescape(fn.replace( /^(.+)[\\\\/]/, '' )) ); // strip folder name
		li.appendChild( textnode );							
		//li.value = i+1;
		li.setAttribute('data-file', fn ); 
		li.onclick = this.onFileClickHandler;
		li.style.display = 'block';//idx > 0 ? 'none' : 'none';
		return li;
	},
	markFileAsCurrent: function( file )
	{
		//this.renumberItems(); // todo: needs better solution
		
		//console.error( 'set current: ' + file );
		var el = this.divPlaylist.querySelector('.current');
		if( el ) {
			//console.error( 'remove from: ' + el.className );
			el.className = el.className.replace(/\bhighlight\b/,'');
			el.className = el.className.replace(/\bcurrent\b/,'');
		}
				
		if( file == null ) return;
		
		file = typeof file == 'object' ? file.name : file;
		
		var el = this.divPlaylist.querySelector('li[data-file="' + CSS.escape( file ) + '"]');
		if( !el ) {
			//console.error( 'didnt find next: ' + file );
			return;
		}
		//console.error( 'add to ' + el.className );
		el.className = (el.className + " current").trim();
		//console.error( el.className );
		
		var idx = Array.prototype.indexOf.call( this.divPlaylist.childNodes, el );
		if( this.focusPlaylistOnIdx < 0 ) {
			this._updateFileList( idx, true );
		}
		//this.divPanel.scrollTop = el.offsetTop ;
			
		this._updateStats();
		this._updateProgressIndicator();
	},
	markFileAsNext: function( file, highlight )
	{
		highlight = highlight || false;
		//this.renumberItems(); // todo: needs better solution
		
				
		//console.error( 'set next: ' + file );
		var el = this.divPlaylist.querySelector('.next');
		if( el ) {
			//console.error( 'remove from: ' + el.className );
			el.className = el.className.replace(/\bhighlight\b/,'');
			el.className = el.className.replace(/\bnext\b/,'');
			//console.error( el.className );
		}
		
		if( file == null ) return;
		
		file = typeof file == 'object' ? file.name : file;
		
		var el = this.divPlaylist.querySelector('li[data-file="' + CSS.escape( file ) + '"]');
		if( !el ) {
			console.error( 'didnt find next: ' + file );
			return;
		}
		//console.error( 'add to ' + el.className );
		el.className = (el.className + " next").trim();
		if( highlight ) el.className = (el.className + " highlight").trim();
		//console.error( el.className );
		var el2 = this.divPlaylist.querySelector('li.current');
		var idx = Array.prototype.indexOf.call(this.divPlaylist.childNodes, el);
		var idx2 = Array.prototype.indexOf.call(this.divPlaylist.childNodes, el2);
		
		if( el2 && idx < idx2 ) {
			return;
		}
		
		//if( this.focusPlaylistOnIdx < 0 )
			this._updateFileList( idx, true );
	},
	markFileAsTransitionTarget: function( file )
	{
		//this.renumberItems(); // todo: needs better solution
		
		file = typeof file == 'object' ? file.name : file;
				
		//console.error( 'set next: ' + file );
		var el = this.divPlaylist.querySelector('.transitioning');
		if( el ) {
			//console.error( 'remove from: ' + el.className );
			el.className = el.className.replace(/\bhighlight\b/,'');
			el.className = el.className.replace(/\btransitioning\b/,'');
			//console.error( el.className );
		}
		
		var el = this.divPlaylist.querySelector('li[data-file="' + CSS.escape( file ) + '"]');
		if( !el ) {
			//console.error( 'didnt find transitioning: ' + file );
			return;
		}
		//console.error( 'add to ' + el.className );
		el.className = (el.className + " transitioning").trim();
		//console.error( el.className );
			
	},
	markAsUpdating: function()
	{
		//console.error( 'mark as updating' );
		this.divStats.innerHTML =  'Updating file list: ' + this.playlist.images.length + " images";
	},
	_updateStats: function()
	{
		var cnt = this.playlist.playlist.length;
		var currEl = this.divPlaylist.querySelector('li.current');
		
		var idx = Array.prototype.indexOf.call(this.divPlaylist.childNodes, currEl);
		if( idx >= 0 ) {
			this.divStats.innerHTML = 'image #' + (idx+1) + " out of  " + cnt + ' images<br>';
		}
		else {
			this.divStats.innerHTML =  cnt + ' images<br>';
		}
		if( this.playlist.searchString ) {
			var span = document.createElement( 'span' );
			span.innerText = this.playlist.searchString;
			this.divStats.innerHTML = this.divStats.innerHTML + 'matching: ';
			this.divStats.appendChild( span );
		}
	},			
	_updateProgressIndicator: function()
	{
		var cnt = this.playlist.playlist.length;;
		if( cnt == 0 ) {
			this.progressIndicator.style.display = 'none';
			return;
		}
		this.progressIndicator.style.display = '';
		
		var ph = this.progressBar.scrollHeight;
		var percVisible = 12 / ( cnt );
		if( percVisible > 1 ) percVisible = 1;
		var pih = percVisible * ph;
		if( pih < 5 ) pih = 5;
		
		
		this.progressIndicator.style.height = pih + 'px';
			
		var idx = this.focusPlaylistOnIdx;
		if( idx < 0 ) {
			var currEl = this.divPlaylist.querySelector('li.current');
			if( currEl ) {
				var idx = Array.prototype.indexOf.call(this.divPlaylist.childNodes, currEl);			
			}
		}
		if( idx >= 0 ) {
			var hRemaining = ph - pih;
			var top = ( idx - 5 ) * hRemaining / ( cnt - 12 );
			if( top < 0 ) top = 0;
			if( top >= hRemaining ) top = hRemaining;
			this.progressIndicator.style.top = top + 'px';
		}
		else {
			this.progressIndicator.style.top = '0px';
		}
	},
	_updateFileList: function( idx, dontUpdate )
	{
		var self = this;
			
		dontUpdate = dontUpdate || false;
		if( !dontUpdate ) {
			this.focusPlaylistOnIdx = idx;
			
			if( this.resetFileListTimeout ) {
				clearTimeout( this.resetFileListTimeout );
			} 
			
			this.resetFileListTimeout = setTimeout( function() {
				self.focusPlaylistOnIdx = -1;
			}, 10 * 1000 );
		}
		
		
		if( idx >= 0 ) {
			this.currentVisibleIdx = idx;
			var visibleItems = Math.floor( ( this.height - 48 /* stats pael */ - 40 /* top/bottom margin */ ) / 20 /* line height */ );
			var visibleTopCount= Math.ceil( ( visibleItems - 1 ) / 2 ) ;
			var visibleBottomCount = Math.floor( ( visibleItems - 1 ) / 2 ) ;
			
			if( (visibleItems & 1) !== 0 ) { 
				// adjust for uneven amount
				visibleTopCount++;
				visibleBottomCount--;
			}
			
			var min = idx - visibleTopCount;
			var max = idx + visibleBottomCount;
			if( max >= this.divPlaylist.childNodes.length ) {
				min -= ( max - this.divPlaylist.childNodes.length );
				max = this.divPlaylist.childNodes.length;
			}
			if( min < 0 ) {
				max += -min;
				min = 0;
			}
			for( var i = 0; i < this.divPlaylist.childNodes.length; i++ ) 
			{
				if( i >= min && i <= max )
				{
					this.divPlaylist.childNodes[i].style.display = 'list-item';
				}
				else {
					this.divPlaylist.childNodes[i].style.display = 'none';
				}
			} 
		}
	}
}