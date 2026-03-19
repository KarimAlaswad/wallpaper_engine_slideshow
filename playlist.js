
"use strict";

function playlist()
{
	var self = this;
	this.onSelect = null;
	this.onShow = null;
	this.onHide = null;
	
	this.panel = new playlistPanel( this );
	this.panel.onFileClick = function( li ) 
	{ 
		if( self.onSelect ) {
			self.onSelect( li.getAttribute('data-file') );
		}
	}
	
	this.images = [];
	this.playlist = [];
	this.playlistNext = [];
	this.currentIndex = -1;
	this.lastSortStyle = 'ordered';
	this.searchString = false;
	
	this.requiresRefresh = false;
	
	this.init();
}

playlist.prototype = {
	init: function()
	{
		this.clear();
	},
	addFile: function( file )
	{
		if( this.indexInImage( file ) === -1 ) {
			this.images.push( file );			
			if( !this.searchString || -1 != file.indexOf( this.searchString ) )
			{
				this.playlist.push( file );
				this.panel._insertItemAt( this.playlist.length, file );
			}
		}
	},
	removeFile: function( file )
	{
		var idx = this.indexInImage( file );
		if( idx >=  0 ) this.images.splice( idx, 1 );
		
		var idx = this.indexInPlaylist( file );
		if( idx >=  0 ) {
			this.playlist.splice( idx, 1 );
			this.panel._removeItemAt( idx );
		}
	},
	indexInImage: function ( file )
	{
		file = typeof file == 'object' ? file.name : file;
		
		for( var i = 0; i < this.images.length; i++ )
		{
			var file2 = typeof this.images[i] == 'object' ? this.images[i].name : this.images[i];
			if( file == file2 ) {
				return i;
			}
		}
		return -1;
	},
	indexInPlaylist: function ( file )
	{
		file = typeof file == 'object' ? file.name : file;
		
		for( var i = 0; i < this.playlist.length; i++ )
		{
			var file2 = typeof this.playlist[i] == 'object' ? this.playlist[i].name : this.playlist[i];
			if( file == file2 ) {
				return i;
			}
		}
		return -1;
	},
	clear: function(  )
	{
		this.images = [];
		this.playlist = [];
		this.currentIndex = -1;
	},
	length: function()
	{
		return this.playlist.length;
	},
	hasFiles: function()
	{
		return this.images.length;
	},
	hasPlaylist: function()
	{
		return this.playlist.length;
	},
	isCurrentLastImage: function()
	{
		if( this.getCurrentIndex() == this.length() - 1 ) {
			return true;	
		}
		return false;
	},
	isCurrentFirstImage: function()
	{
		if( this.getCurrentIndex() == 0 ) {
			return true;	
		}
		return false;
	},
	getCurrentIndex: function()
	{
		if( this.currentIndex >= 0 && this.playlist.length >= this.currentIndex ) {
			return this.currentIndex;
		}
		return -1;
	},
	setCurrentIndex: function( i )
	{
		this.currentIndex = i;
		if( this.currentIndex < 0 ) {
			this.currentIndex = this.playlist.length + this.currentIndex;
		}
		if( this.currentIndex >= this.playlist.length ) {
			this.currentIndex = this.currentIndex - this.playlist.length;
		}
	},
	getCurrentFile: function() 
	{
		var idx = this.currentIndex;
		if( idx >= 0 && this.playlist.length > idx ) {
			return this.playlist[ idx ];
		}
		return null;
	},
	getFileAt: function( i )
	{
		var idx = i;
		if( idx >= 0 && this.playlist.length > idx ) {
			return this.playlist[ idx ];
		}
		return null;
	},
	getPrevFile: function() 
	{
		var idx = this.getPreviousIndex();
		if( idx >= 0 && this.playlist.length > idx ) {
			return this.playlist[ idx ];
		}
		return null;
	},
	getNextFile: function() 
	{
		var idx = this.getNextIndex();
		if( idx >= 0 && this.playlist.length > idx ) {
			return this.playlist[ idx ];
		}
		return null;
	},
	getPreviousIndex: function()
	{
		var idx = this.currentIndex;
		idx--;
		if( idx < 0 ) {
			idx = this.playlist.length - 1;
		}
		return idx;
	},
	getNextIndex: function()
	{
		var idx = this.currentIndex;
		idx++;
		if( idx >= this.playlist.length )
		{
			idx = 0;
		}
		return idx;
	},
	moveToPrev : function()
	{
		this.currentIndex = this.getPreviousIndex();			
	},
	moveToNext: function() 
	{
		this.currentIndex = this.getNextIndex();
	},
	copyAllImagesToPlaylist: function()
	{
		this.searchString = false;
		this.playlist = this.images.slice( 0 );
		this.renewPlaylist( this.lastSortStyle );
	},
	searchPlaylist: function( str )
	{
		this.searchString = str;
		this.playlist = [];
		for( var i in this.images ) 
		{
			if( -1 != this.images[i].indexOf( str ) )
			{
				this.playlist.push( this.images[ i ] );
			}
		}
		this.renewPlaylist( this.lastSortStyle );
	},
	renewPlaylist: function( sortStyle )
	{
		this.lastSortStyle = sortStyle || 'random';
		
		this.currentIndex = -1;
		if( sortStyle == 'random' ) {
			this.playlist = shuffleArray( this.playlist );
			
			var maxAttempts = 10;
			var currentFile = this.getCurrentFile();
			while( maxAttempts-- >= 0 && currentFile == this.playlist[ 0 ] ) {
				this.playlist = shuffleArray( this.playlist );
			}
			
		}
		else if( sortStyle == 'randomize_once' ) {
			this.playlist = shuffleArray( this.playlist );
		}
		else if( sortStyle == 'sorted_desc' ) {
			//console.error( 'sort in order' );
			this.playlist = this.playlist.sort( function( a, b ){
				
				var file1 = typeof a == 'object' ? a.name : a;
				var file2 = typeof b == 'object' ? b.name : b;
				if( file1 < file2 ) return 1;
				if( file1 > file2 ) return -1;
				return 0;				
			});
		}
		else {
			//console.error( 'sort in order' );
			this.playlist = this.playlist.sort( function( a, b ){
				
				var file1 = typeof a == 'object' ? a.name : a;
				var file2 = typeof b == 'object' ? b.name : b;
				if( file1 < file2 ) return -1;
				if( file1 > file2 ) return 1;
				return 0;				
			});
		}

		this.panel.updateList();
	},
	buildNextPlaylist: function( sortStyle )
	{
		if( this.lastSortStyle == 'random' ) {
			this.playlistNext = shuffleArray( this.playlist );
			
			var maxAttempts = 10;
			var currentFile = this.getCurrentFile();
			while( maxAttempts-- >= 0 && currentFile == this.playlistNext[ 0 ] ) {
				this.playlistNext = shuffleArray( this.playlistNext );
			}
			
		}
		else if( sortStyle == 'randomize_once' ) {
			this.playlistNext = this.playlist;
		}
		else {
			this.playlistNext = this.playlist;
		}
	},
	renumberPlaylist: function()
	{
		this.panel.renumberItems();
	},
	//
	// html functions
	//
	show: function()
	{
		this.panel.show();
		if( this.onShow ) this.onShow();
	},
	hide: function()
	{
		this.panel.hide();
		if( this.onHide ) this.onHide();
	},
	setPositionFromConfig( configValue )
	{
		this.panel.setPositionFromConfig( configValue );
	},
	setWidth( w )
	{
		this.panel.setWidth( w );
	},
	setHeight( h )
	{
		this.panel.setHeight( h );
	},
	setOffsetX( ox )
	{
		this.panel.setOffsetX( ox );
	},
	setOffsetY( oy )
	{
		this.panel.setOffsetY( oy );
	},
	markCurrentInPlaylist: function( file )
	{
		//console.log( 'markCurrent' );
		this.panel.markFileAsCurrent( file );
	},
	markNextInPlaylist: function( file, highlight )
	{
		//console.log( 'markNextInPlaylist' );
		this.panel.markFileAsNext( file, highlight );
			
	},
	markFileAsTransitionTarget: function( file ) 
	{
		this.panel.markFileAsTransitionTarget( file );
	},
	markAsUpdating: function()
	{
		this.panel.markAsUpdating();
	}		
}