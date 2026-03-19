class ValueGraph
{
	history = [];
	historySize = 0;
	
	canvas = null;
	context = null;
	
	visible = false;
	unitLabel = 'ms';
	
	constructor( size )
	{
		this.historySize = size;
		this.history = new Array( size );
		this.canvas = document.createElement('canvas');
		this.context = this.canvas.getContext('2d');
		
		this.visible = false;
		this.canvas.style.display = 'none';
		this.canvas.style.position = 'fixed';
		this.canvas.style.top = '10px';
		this.canvas.style.left = '10px';
		this.canvas.style.zIndex = '50000';
		
		document.body.appendChild( this.canvas );
		
	}
	
	append( value )
	{
		this.history.push( value );
		while( this.history.length > this.historySize )
			this.history.shift( value );
	}
	
	show()
	{
		if( !this.visible ) {
			this.visible = true;
			this.canvas.style.display = 'block';
			this.updateGraph();
		}
	}
	
	hide()
	{
		if( this.visible ) {
			this.visible = false;
			this.canvas.style.display = 'none';
		}
	}
	
	updateGraph()
	{
		if( !this.visible ) return;
		
		var w = this.historySize + 2;
		var h = 100 + 2;
		
		if( this.canvas.width !== w || this.canvas.height !== h ) {
			this.canvas.width = w;
			this.canvas.height = h;
		}
		
		this.context.fillStyle = 'black';
		this.context.fillRect( 0, 0, this.canvas.width, this.canvas.height );
		
		
		var maxVal = Math.max( ...this.history );
		var minVal = Math.min( ...this.history );
		if( minVal > 0 ) minVal = 0;
		if( maxVal < 30 ) maxVal = 30;
		
		this.context.fillStyle = 'green';
		for( var i = 0; i < this.historySize; i++ )
		{
			var val = this.history[ i ];
			var heightPerc = ( val - minVal ) / ( maxVal - minVal );
			var height = 100 * heightPerc;
			this.context.fillRect( i + 1, 101 - height, 1, height );
		}
		
		
		this.context.font = "10px Arial";
		this.context.fillStyle = 'white';
		this.context.fillText( maxVal.toFixed(0) + this.unitLabel, 1, 11);
		this.context.fillText( minVal.toFixed(0) + this.unitLabel, 1, 101);
	}
}