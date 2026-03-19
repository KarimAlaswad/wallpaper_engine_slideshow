
function _getErrorObject(){try { throw Error('') } catch(err) { return err; }}
		
function log()
{
	this.consoleLog = null;
	this.consoleWarn = null;
	this.consoleError = null;
	this.hook();
	
	this.htmlElement = document.createElement('div');
	this.contentElement = document.createElement('pre');
	this.buttonElement = document.createElement('button');
	
	this.htmlElement.appendChild( this.contentElement );
	this.htmlElement.appendChild( this.buttonElement );
	
	this.htmlElement.style.position = 'fixed';
	this.htmlElement.style.right = 0;
	this.htmlElement.style.bottom= 0;
	this.htmlElement.style.background = 'rgba( 0, 0, 0, 196 )';
	this.htmlElement.style.color = 'white';
	this.htmlElement.style.zIndex = '1000';
	this.htmlElement.style.visibility = 'visible';
	
	this.buttonElement.style.position = 'absolute';
	this.buttonElement.style.right = 0;
	this.buttonElement.style.top= 0;
	this.buttonElement.style.color = 'red';
	this.buttonElement.style.zIndex = '1000';
	this.buttonElement.innerHTML = '&times;';
	
	this.contentElement.style.width = 800 + 'px';
	this.contentElement.style.height = 600 + 'px';
	this.contentElement.style.overflow = 'auto';
	
	var self = this;
	var bodyCheckTimeout = function()
	{
		if( document.body && document.body.appendChild ) {
			document.body.appendChild( self.htmlElement );
		}
		else {
			setTimeout( function(){ bodyCheckTimeout(); }, 100 );
		}
	};
	setTimeout( function(){ bodyCheckTimeout(); }, 100 );
	
	this.buttonElement.addEventListener('click', function() {
		self.hide();
	});
	
	this.appendLog( 'log started', '#fff' );
	
}

log.prototype = {
	show: function() { this.htmlElement.style.display = 'block'; },
	hide: function() { this.htmlElement.style.display = 'none'; },
	hook: function()
	{
		var self = this;
		
		
	    this.console = window.console;
	    this.consoleLog = window.console.log;
	    this.consoleWarn = window.console.warn;
	    this.consoleError = window.console.error;
	    
	    window.console.log = function(){
	        // do sneaky stuff
	       self.appendLog.apply( self, arguments );
	       self.consoleLog.apply(window.console, arguments);
	    };
	    window.console.warn = function(){
            // do sneaky stuff
	        self.appendWarn.apply( self, arguments );
            self.consoleWarn.apply(window.console, arguments);
        };
	    window.console.error = function(){
            // do sneaky stuff
            self.show();
	        self.appendError.apply( self, arguments );
            self.consoleError.apply(window.console, arguments);
        };
       // window.onerror = function( message, url, linenumber, columnNo, error )
       // {
        //	console.error( message, url, linenumber, columnNo, error );
  		//	return false;
        //};
	},
	clear: function()
	{
		while (myNode.firstChild) {
			this.contentElement.removeChild(this.contentElement.firstChild);
		}
	},
	appendLog: function()
	{
		try {
			var err = _getErrorObject();
			var caller_line = err.stack.split("\n")[3];
			var index = caller_line.indexOf("at ");
			var clean = caller_line.slice(index+2, caller_line.length);
			
			var caller_line2 = err.stack.split("\n")[4];
			var index2 = caller_line2.indexOf("at ");
			var clean2 = caller_line2.slice(index+2, caller_line2.length);
			
			var caller_line3 = err.stack.split("\n")[5];
			var index3 = caller_line3.indexOf("at ");
			var clean3 = caller_line3.slice(index+2, caller_line3.length);
			
			for(var i = 0; i < arguments.length; i++ ) {
				try {
					this.append( arguments[ i ], '#fff', clean, clean2, clean3 );
				}
				catch(Ex) {};
			}
		}
		catch(ex) {};
	},
	appendWarn: function()
	{
		try {
			var err = _getErrorObject();
			var caller_line = err.stack.split("\n")[4];
			var index = caller_line.indexOf("at ");
			var clean = caller_line.slice(index+2, caller_line.length);
			
			var caller_line2 = err.stack.split("\n")[5];
			var index2 = caller_line2.indexOf("at ");
			var clean2 = caller_line2.slice(index2+2, caller_line2.length);
			
			var caller_line3 = err.stack.split("\n")[6];
			var index3 = caller_line3.indexOf("at ");
			var clean3 = caller_line3.slice(index3+2, caller_line3.length);
			
			for(var i = 0; i < arguments.length; i++ ) {
				try {
					this.append( arguments[ i ], '#ff0', clean, clean2, clean3 );
				}
				catch(Ex) {};
			}
		}
		catch(ex) {};
	},
	appendError: function()
	{
		try {
		
			var err = _getErrorObject();
			var caller_line, index, clean = '',
				caller_line2, index2, clean2 = '',
				caller_line3, index3, clean3 = '';
				
			var lines = err.stack.split("\n");
			var str = '';
			for( var i in lines ) {
				try {
					if( i < 3 || i > 7 ) continue;
					var line = lines[ i ];
					line = line.slice(line.indexOf("at ")+2, line.length);
					line = line.replace( /^\s+/, '' ).replace( /(http|file).+\//, '' );
					str += ( i - 2 ) + ' : ' + line + '<br>';
				}
				catch( ex ) { }
			}
			/*
			try {
				caller_line = err.stack.split("\n")[4];
				index = caller_line.indexOf("at ");
				clean = caller_line.slice(index+2, caller_line.length);
			}
			catch( ex ) {}
			
			try {
				caller_line2 = err.stack.split("\n")[5];
				index2 = caller_line2.indexOf("at ");
				clean2 = caller_line2.slice(index2+2, caller_line2.length);
			}
			catch( ex ) {}
			
			try {
				caller_line3 = err.stack.split("\n")[6];
				index3 = caller_line3.indexOf("at ");
				clean3 = caller_line3.slice(index3+2, caller_line3.length);
			}
			catch( ex ) {}*/
			
			for(var i = 0; i < arguments.length; i++ ) {
				try {
					this.append( arguments[ i ], '#f00', str, clean2, clean3 );
				}
				catch(ex) {
					this.append( ex.message, '#f00', '', '', '' );
				};
			}
		}
		catch(ex) 
		{
			this.append( ex.message, '#f00', '', '', '' );
		};
	},
	append: function( obj, color, clean, clean2, clean3 )
	{
		var now = ( performance.now() / 1000 ) % 60;
		if( typeof obj == 'object' ) obj = JSON.stringify( obj, null, 2 );
		
		var el = document.createElement('div');
		el.innerHTML = now.toFixed(3)  + ":" + obj + "<br>" + clean;
		/*
		el.innerHTML = now.toFixed(3) 
					 + " - "
					 +  clean.replace( /^\s+/, '' ).replace( /(http|file).+\//, '' ) 
					 + ": " + obj
					 + '<br>'
					 + now.toFixed(3) 
					 + " -  "
					 + clean2.replace( /^\s+/, '' ).replace( /(http|file).+\//, '' ) ;
					 + '<br>'
					 + now.toFixed(3) 
					 + " -  "
					 + clean3.replace( /^\s+/, '' ).replace( /(http|file).+\//, '' ) ;*/
		el.style.color = color;
		
		this.contentElement.insertBefore(el, this.contentElement.firstChild);
		//this.contentElement.appendChild( el );
		while( this.contentElement.childNodes.length > 100 ) {
			this.contentElement.removeChild(this.contentElement.lastChild);
		}
	}
	
};

window.log = new log();
