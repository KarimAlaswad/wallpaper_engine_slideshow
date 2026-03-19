
var transitionFactory = { idx: 0 };		
transitionFactory.create = function( validTransitions, duration, x, y )
{
	if( duration < 0 ) duration = 0;

	var idx = 0;
	if( validTransitions.length ) {
		idx = validTransitions[ Math.floor( Math.random() * validTransitions.length ) ];
	}
	else {
		idx = 0;
		duration = 0;
	}
	
	idx = Math.max( 0, Math.min( 39, idx ) );
	
	//idx = Math.floor( Math.random() * 11 ) + 28;
	//idx = Math.floor( Math.random() * 40 );
	//idx = 30;
		
	//idx = Math.floor( Math.random() * 2 ) + 24;
	//transitionFactor.idx = Math.floor( (Math.random() * 100000000000) % 14 );// ( transitionFactor.idx + 1 ) % 10;
	switch( idx ) {
		case 39: 
			// plus of squares
			return transitionFactory.fromGrid( duration, x, y, [
				[  0,  1,  2,  3,  4,  5,  4,  3,  2,  1,  0],
				[  1,  1,  2,  3,  4,  6,  4,  3,  2,  1,  1],
				[  2,  2,  2,  3,  4,  7,  4,  3,  2,  1,  2],
				[  3,  3,  3,  3,  4,  8,  4,  3,  3,  3,  3],
				[  4,  4,  4,  4,  4,  9,  4,  4,  4,  4,  4],
				[  5,  6,  7,  8,  9, 10,  9,  8,  7,  6,  5],
				[  4,  4,  4,  4,  4,  9,  4,  4,  4,  4,  4],
				[  3,  3,  3,  3,  4,  8,  4,  3,  3,  3,  3],
				[  2,  2,  2,  3,  4,  7,  4,  3,  2,  1,  2],
				[  1,  1,  2,  3,  4,  6,  4,  3,  2,  1,  1],
				[  0,  1,  2,  3,  4,  5,  4,  3,  2,  1,  0],
			], 1 );
		case 38: 
			// jail of squares
			return transitionFactory.fromGrid( duration, x, y, [
				[  0,  1,  2,  3,  4,  5,  6,  7,  8,  9, 10 ],
				[ 21, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11 ],
				[ 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32 ],
				[ 43, 42, 41, 40, 39, 38, 37, 36, 35, 34, 33 ],
				[ 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54 ],
				[ 55, 56, 57, 58, 59, 60, 59, 58, 57, 56, 55 ],
				[ 54, 53, 52, 51, 50, 49, 48, 47, 46, 45, 44 ],
				[ 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43 ],
				[ 32, 31, 30, 29, 28, 27, 26, 25, 24, 23, 22 ],
				[ 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21 ],
				[ 10,  9,  8,  7,  6,  5,  4,  3,  2,  1,  0 ]

			], 1 );
		case 37: 
			// jail of squares
			return transitionFactory.fromGrid( duration, x, y, [
			    [  3,  3,  3,  3,  3,  3,  3,  3,  3,  3,  3,  3,  3],
				[  3,  2,  2,  2,  2,  2,  2,  2,  2,  2,  2,  2,  3],
				[  3,  2,  1,  1,  1,  1,  1,  1,  1,  1,  1,  2,  3],
				[  3,  2,  1,  0,  0,  0,  0,  0,  0,  0,  1,  2,  3],
				[  3,  2,  1,  0,  1,  1,  1,  1,  1,  0,  1,  2,  3],
				[  3,  2,  1,  0,  1,  2,  2,  2,  1,  0,  1,  2,  3],
				[  3,  2,  1,  0,  1,  2,  3,  2,  1,  0,  1,  2,  3],
				[  3,  2,  1,  0,  1,  2,  2,  2,  1,  0,  1,  2,  3],
				[  3,  2,  1,  0,  1,  1,  1,  1,  1,  0,  1,  2,  3],
				[  3,  2,  1,  0,  0,  0,  0,  0,  0,  0,  1,  2,  3],
				[  3,  2,  1,  1,  1,  1,  1,  1,  1,  1,  1,  2,  3],
				[  3,  2,  2,  2,  2,  2,  2,  2,  2,  2,  2,  2,  3],
			    [  3,  3,  3,  3,  3,  3,  3,  3,  3,  3,  3,  3,  3],

			], 1 );
		case 36: 
			// jail of squares
			return transitionFactory.fromGrid( duration, x, y, [
				[  0,  1,  2,  3,  4,  5,  6,  7,  6,  5,  4,  3,  2,  1,  0],
				[  7,  6,  5,  4,  3,  2,  1,  0,  1,  2,  3,  4,  5,  6,  7],
				[  0,  1,  2,  3,  4,  5,  6,  7,  6,  5,  4,  3,  2,  1,  0],
				[  7,  6,  5,  4,  3,  2,  1,  0,  1,  2,  3,  4,  5,  6,  7],
				[  0,  1,  2,  3,  4,  5,  6,  7,  6,  5,  4,  3,  2,  1,  0],
				[  7,  6,  5,  4,  3,  2,  1,  0,  1,  2,  3,  4,  5,  6,  7],
				[  0,  1,  2,  3,  4,  5,  6,  7,  6,  5,  4,  3,  2,  1,  0],
				[  7,  6,  5,  4,  3,  2,  1,  0,  1,  2,  3,  4,  5,  6,  7],
				[  0,  1,  2,  3,  4,  5,  6,  7,  6,  5,  4,  3,  2,  1,  0],
				[  7,  6,  5,  4,  3,  2,  1,  0,  1,  2,  3,  4,  5,  6,  7],
				[  0,  1,  2,  3,  4,  5,  6,  7,  6,  5,  4,  3,  2,  1,  0],
				[  7,  6,  5,  4,  3,  2,  1,  0,  1,  2,  3,  4,  5,  6,  7],
				[  0,  1,  2,  3,  4,  5,  6,  7,  6,  5,  4,  3,  2,  1,  0],
				[  7,  6,  5,  4,  3,  2,  1,  0,  1,  2,  3,  4,  5,  6,  7],
				[  0,  1,  2,  3,  4,  5,  6,  7,  6,  5,  4,  3,  2,  1,  0],

			], 1 );
			
		case 35: 
			// jail of squares
			return transitionFactory.fromGrid( duration, x, y, [
				[  0,  9,  2,  7,  4,  5,  6,  3,  8,  1, 10],
				[  10, 1,  8,  3,  6,  5,  4,  7,  2,  9,  0],
				[  0,  9,  2,  7,  4,  5,  6,  3,  8,  1, 10],
				[  10, 1,  8,  3,  6,  5,  4,  7,  2,  9,  0],
				[  0,  9,  2,  7,  4,  5,  6,  3,  8,  1, 10],
				[  10, 1,  8,  3,  6,  5,  4,  7,  2,  9,  0],
				[  0,  9,  2,  7,  4,  5,  6,  3,  8,  1, 10],
				[  10, 1,  8,  3,  6,  5,  4,  7,  2,  9,  0],
				[  0,  9,  2,  7,  4,  5,  6,  3,  8,  1, 10],
				[  10, 1,  8,  3,  6,  5,  4,  7,  2,  9,  0],
				[  0,  9,  2,  7,  4,  5,  6,  3,  8,  1, 10],

			], 1 );
		case 34: 
			// jail of squares
			return transitionFactory.fromGrid( duration, x, y, [
				[  0,  1,  2,  3,  4,  5,  6,  7,  8,  9],
				[  9,  8,  7,  6,  5,  4,  3,  2,  1,  0],
				[  0,  1,  2,  3,  4,  5,  6,  7,  8,  9],
				[  9,  8,  7,  6,  5,  4,  3,  2,  1,  0],
				[  0,  1,  2,  3,  4,  5,  6,  7,  8,  9],
				[  9,  8,  7,  6,  5,  4,  3,  2,  1,  0],
				[  0,  1,  2,  3,  4,  5,  6,  7,  8,  9],
				[  9,  8,  7,  6,  5,  4,  3,  2,  1,  0],
				[  0,  1,  2,  3,  4,  5,  6,  7,  8,  9],
				[  9,  8,  7,  6,  5,  4,  3,  2,  1,  0],

			], 2 );
		
		case 33:
			// double spiral
			return transitionFactory.fromGrid( duration, x, y, [
				[  0,  1,  2,  3,  4,  5,  6,  7,  8,  9],
				[ 32, 31, 30, 29, 28, 27, 26, 25, 24, 10],
				[ 33, 31, 32, 33, 34, 35, 36, 37, 23, 11],
				[ 34, 30,  8,  7,  6,  5,  4, 38, 22, 12],
				[ 35, 29,  9, 47, 48, 49,  3, 39, 21, 13],
				[ 36, 28, 10, 46,  0,  1,  2, 40, 20, 14],
				[ 37, 27, 11, 45, 44, 43, 42, 41, 19, 15],
				[ 38, 26, 12, 13, 14, 15, 16, 17, 18, 16],
				[ 39, 25, 24, 23, 22, 21, 20, 19, 18, 17],
				[ 40, 41, 42, 43, 44, 45, 46, 47, 48, 49],

			], false );
		/*
		case 32:
			return transitionFactory.fromGrid( duration, 10, 6, [
				[  0,  1,  2,  3,  4,  5,  6,  7,  8,  9],
				[ 17, 18, 19, 20, 21, 22, 23, 24, 25, 10],
				[ 16, 31, 32, 33, 34, 35, 36, 37, 26, 11],
				[ 15, 30, 41, 42, 43, 44, 45, 38, 27, 12],
				[ 14, 29, 40, 47, 48, 49, 46, 39, 28, 13],
				[ 13, 28, 39, 46, 49, 48, 47, 40, 29, 14],
				[ 12, 27, 38, 45, 44, 43, 42, 41, 30, 15],
				[ 11, 26, 37, 36, 35, 34, 33, 32, 31, 16],
				[ 10, 25, 24,  23, 22, 21, 20, 19, 18, 17],
				[  9,  8,  7,  6,  5,  4,  3,  2,  1,  0],

			], false );
		*/
		
		case 32:
			//  spiral
			return transitionFactory.fromGrid( duration, x, y, [
				[ 0, 1, 2, 3, 4, 5, 6, 7, 8],
				[31,32,33,34,35,36,37,38, 9],
				[30,55,56,57,58,59,60,39,10],
				[29,54,71,72,73,74,61,40,11],
				[28,53,70,79,80,75,62,41,12],
				[27,52,69,78,77,76,63,42,13],
				[26,51,68,67,66,65,64,43,14],
				[25,50,49,48,47,46,45,44,15],
				[24,23,22,21,20,19,18,17,16],

			], false );
			
		case 31:
			// cross of squares
			return transitionFactory.fromGrid( duration, x, y, [
				[ 0, 1, 2, 3, 4, 5, 6, 7, 6, 5, 4, 3, 2, 1, 0],
				[ 1, 0, 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1, 0, 1],
				[ 2, 1, 0, 1, 2, 3, 4, 5, 4, 3, 2, 1, 0, 1, 2],
				[ 3, 2, 1, 0, 1, 2, 3, 4, 3, 2, 1, 0, 1, 2, 3],
				[ 4, 3, 2, 1, 0, 1, 2, 3, 2, 1, 0, 1, 2, 3, 4],
				[ 5, 4, 3, 2, 1, 0, 1, 2, 1, 0, 1, 2, 3, 4, 5],
				[ 6, 5, 4, 3, 2, 1, 0, 1, 0, 1, 2, 3, 4, 5, 6],
				[ 7, 6, 5, 4, 3, 2, 1, 0, 1, 2, 3, 4, 5, 6, 7],
				[ 6, 5, 4, 3, 2, 1, 0, 1, 0, 1, 2, 3, 4, 5, 6],
				[ 5, 4, 3, 2, 1, 0, 1, 2, 1, 0, 1, 2, 3, 4, 5],
				[ 4, 3, 2, 1, 0, 1, 2, 3, 2, 1, 0, 1, 2, 3, 4],
				[ 3, 2, 1, 0, 1, 2, 3, 4, 3, 2, 1, 0, 1, 2, 3],
				[ 2, 1, 0, 1, 2, 3, 4, 5, 4, 3, 2, 1, 0, 1, 2],
				[ 1, 0, 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1, 0, 1],
				[ 0, 1, 2, 3, 4, 5, 6, 7, 6, 5, 4, 3, 2, 1, 0],
			], 1 );
			
		case 30:
			// diagonal of squares
			return transitionFactory.fromGrid( duration, x, y, [
				[ 0, 1, 2, 3, 4, 5, 6, 7, 8, 9,10,11,12,13],
				[ 1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9,10,11,12],
				[ 2, 1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9,10,11],
				[ 3, 2, 1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9,10],
				[ 4, 3, 2, 1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
				[ 5, 4, 3, 2, 1, 0, 1, 2, 3, 4, 5, 6, 7, 8],
				[ 6, 5, 4, 3, 2, 1, 0, 1, 2, 3, 4, 5, 6, 7],
				[ 7, 6, 5, 4, 3, 2, 1, 0, 1, 2, 3, 4, 5, 6],
				[ 8, 7, 6, 5, 4, 3, 2, 1, 0, 1, 2, 3, 4, 5],
				[ 9, 8, 7, 6, 5, 4, 3, 2, 1, 0, 1, 2, 3, 4],
				[10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0, 1, 2, 3],
				[11,10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0, 1, 2],
				[12,11,10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0, 1],
				[13,12,11,10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0],

			], false );
		
		case 29:
			// diamond of squares
			return transitionFactory.fromGrid( duration, x, y, [
				[ 0, 1, 2, 3, 4, 5, 6, 7, 6, 5, 4, 3, 2, 1, 0],
				[ 1, 2, 3, 4, 5, 6, 7, 8, 7, 6, 5, 4, 3, 2, 1],
				[ 2, 3, 4, 5, 6, 7, 8, 9, 8, 7, 6, 5, 4, 3, 2],
				[ 3, 4, 5, 6, 7, 8, 9,10, 9, 8, 7, 6, 5, 4, 3],
				[ 4, 5, 6, 7, 8, 9,10,11,10, 9, 8, 7, 6, 5, 4],
				[ 5, 6, 7, 8, 9,10,11,12,11,10, 9, 8, 7, 6, 5],
				[ 5, 6, 7, 8,10,11,12,13,12,11,10, 8, 7, 6, 5],
				[ 5, 6, 7,10,11,12,13,14,13,12,11,10, 7, 6, 5],
				[ 5, 6, 7, 8,10,11,12,13,12,11,10, 8, 7, 6, 5],
				[ 5, 6, 7, 8, 9,10,11,12,11,10, 9, 8, 7, 6, 5],
				[ 4, 5, 6, 7, 8, 9,10,11,10, 9, 8, 7, 6, 5, 4],
				[ 3, 4, 5, 6, 7, 8, 9,10, 9, 8, 7, 6, 5, 4, 3],
				[ 2, 3, 4, 5, 6, 7, 8, 9, 8, 7, 6, 5, 4, 3, 2],
				[ 1, 2, 3, 4, 5, 6, 7, 8, 7, 6, 5, 4, 3, 2, 1],
				[ 0, 1, 2, 3, 4, 5, 6, 7, 6, 5, 4, 3, 2, 1, 0],

			], 1 );
		
		case 28:
			// square of squared
			return transitionFactory.fromGrid( duration, x, y, [
				[ 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
				[ 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
				[ 0, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 0],
				[ 0, 1, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 2, 1, 0],
				[ 0, 1, 2, 3, 4, 4, 4, 4, 4, 4, 4, 3, 2, 1, 0],
				[ 0, 1, 2, 3, 4, 5, 5, 5, 5, 5, 4, 3, 2, 1, 0],
				[ 0, 1, 2, 3, 4, 5, 6, 6, 6, 5, 4, 3, 2, 1, 0],
				[ 0, 1, 2, 3, 4, 5, 6, 7, 6, 5, 4, 3, 2, 1, 0],
				[ 0, 1, 2, 3, 4, 5, 6, 6, 6, 5, 4, 3, 2, 1, 0],
				[ 0, 1, 2, 3, 4, 5, 5, 5, 5, 5, 4, 3, 2, 1, 0],
				[ 0, 1, 2, 3, 4, 4, 4, 4, 4, 4, 4, 3, 2, 1, 0],
				[ 0, 1, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 2, 1, 0],
				[ 0, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 0],
				[ 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
				[ 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],

			], 1 );
			/*
		case 28:
			// star // TODO: needs fixing
			var tr = new transition();
			tr.initialize( duration );
			var points = [
			];
			for( var i = 0; i < 10; i++ )
			{
				var x = Math.cos( i / 5 * Math.PI - Math.PI/2 ) * ( i % 2 == 0 ? 2 : 1 );
				var y = Math.sin( i / 5 * Math.PI - Math.PI/2 ) * ( i % 2 == 0 ? 2 : 1 );
				points.push( [x+0.5,y+0.5] );
			}
			
			var sw = x;
			var sh = y;
			
			if( sh < sw ) {
				sh = sh / sw;
				sw = 1;
			}
			else {
				sw = sw / sh;
				sh = 1;
				
			}
			
			var scaleWanted = 0;
			
			for( var i = 0; i < points.length; i++ )
			{
				points[i][0] -= 0.5;
				points[i][1] -= 0.5;
				points[i][0] /= sh;
				points[i][1] /= sw;
				points[i][0] += 0.5;
				points[i][1] += 0.5;
			}
			
			for( var i = 0; i < points.length; i++ )
			{
				var x = points[i][0] - 0.5;
				var y = points[i][1] - 0.5;
				if( Math.abs( x ) < 0.001 ) x = 0;
				if( Math.abs( y ) < 0.001 ) y = 0;
				
				var sx = Math.abs( sw / x );				
				var sy = Math.abs( sh / y );
				if( !isNaN( sx ) && isFinite( sx ) && sx > scaleWanted ) scaleWanted = sx;
				if( !isNaN( sy ) && isFinite( sy ) && sy > scaleWanted ) scaleWanted = sy;
			}
			
			for( var i = 0; i < points.length; i++ )
			{
				points[i][0] -= 0.5;
				points[i][1] -= 0.5;
				points[i][0] *= scaleWanted;
				points[i][1] *= scaleWanted;
				points[i][0] += 0.5;
				points[i][1] += 0.5;
			}
			
			points = points.map( function( e ) { return e.join( ' ' ); } );
			points = points.join( ' ' );
			
			
			tr.addCenteredPolygonAnimation( points, 0, 1 );
			return tr;
			*/
			
		case 27:
			// vertical bar stacking
			var tr = new transition();
			tr.initialize( duration );
			
			x *= 1;
			y *= 1;
			
			var animStepPerc = 1 / (y);
			var cellW = 1 / x;
			var cellH = 1 / y;
			var cellW2 = cellW / 2;
			var cellH2 = cellH / 2;
			
			var dir =  Math.random() >= 0.5 ? 1 : 0;
			var startMoments = [];
			var endMoments = [];
			var delays = [];
			var offset = 0;
			var duration = 0;
			var y1 = y*3 + 1;
			for( var i = 0; i < y; i++ ) {
				duration = ( y - i ) / 2;
				startMoments.push( offset );
				endMoments.push( offset + duration*2 )
				offset += duration;
			}
			
			for( var i = 0; i < x; i++ )
			{
				delays.push( y1 );
			}
			
			duration = offset + y1;
			
			
			for( var i = 0; i < y; i++ )
			{
				for( var j = 0; j < x; j++ )
				{
					if( dir == 0 ) {
						var ey = cellH * i;
							
						var delay =  Math.min( ( Math.random() * 1.5 / y ) * y1, delays[ j ] );						
						delays[ j ] -= delay;
						if( delay[ i ] < 0 ) delay[ j ] = 0;
						
						delay = y1 - delays[ j ];
							
						tr.addRectAnimation(  j * cellW - 0.005, 1.21,  cellW+0.01, cellH,
											  j * cellW - 0.005, ey,  cellW+0.01, cellH*1.01, 
											 ( startMoments[ i ] + delay ) / duration, (  endMoments[ i ] + delay ) / duration );
					}
					else {
						var ey = 1 - ( cellH * (i+1));
							
						var delay =  Math.min( ( Math.random() * 2 / y ) * y1, delays[ j ] );										
						delays[ j ] -= delay;
						if( delay[ i ] < 0 ) delay[ j ] = 0;
						
						delay = y1 - delays[ j ];
						
						//var ex = 1 - ( cellW * ( i+1 ) );
						//var ey = -0.01;
						tr.addRectAnimation( j * cellW - 0.005, -cellH-0.21, cellW+0.01, cellH, 
											 j * cellW - 0.005, ey, cellW+0.01, cellH*1.01, 
											 ( startMoments[ i ] + delay ) / duration, (  endMoments[ i ] + delay ) / duration );
					}
				}
			}
			return tr;
		case 26:
			//  horizontal bar stacking
			var tr = new transition();
			tr.initialize( duration );
			
			x *= 1;
			y *= 1;
			
			var animStepPerc = 1 / (x);
			var cellW = 1 / x;
			var cellH = 1 / y;
			var cellW2 = cellW / 2;
			var cellH2 = cellH / 2;
			
			var dir =  Math.random() >= 0.5 ? 1 : 0;
			var startMoments = [];
			var endMoments = [];
			var delays = [];
			var offset = 0;
			var duration = 0;
			var x1 = x*3 + 1;
			for( var i = 0; i < x; i++ ) {
				duration = ( x - i )/2;
				startMoments.push( offset );
				endMoments.push( offset + duration*2 );
				offset += duration;
			}
			
			for( var i = 0; i < y; i++ )
			{
				delays.push( x1 );
			}
			
			duration = offset + x1;
			
			for( var i = 0; i < x; i++ )
			{
				for( var j = 0; j < y; j++ )
				{
					if( dir == 0 ) {
						var ex = cellW * i;
						
						var delay =  Math.min( ( Math.random() * 1.5 / x ) * x1, delays[ j ] );		
						delays[ j ] -= delay;
						if( delay[ i ] < 0 ) delay[ j ] = 0;
						
						delay = x1 - delays[ j ];
						
						tr.addRectAnimation( 1.21, j * cellH - 0.005, cellW, cellH, 
											 ex, j * cellH - 0.005,  cellW*1.01, cellH*1.01, 
											 ( startMoments[ i ] + delay ) / duration, (  endMoments[ i ] + delay ) / duration );
					}
					else {
					//	var ex = 1 - ( cellW * ( i+1 ) );
						var ex = 1 - ( cellW * ( i+1 ) );;
						
						var delay =  Math.min( ( Math.random() * 2 / x ) * x1, delays[ j ] );						
						delays[ j ] -= delay;
						if( delay[ i ] < 0 ) delay[ j ] = 0;
						
						delay = x1 - delays[ j ];
						
						tr.addRectAnimation( -cellW - 0.201, j * cellH - 0.005, cellW, cellH, 
											 ex, j * cellH - 0.005,  cellW*1.01, cellH*1.01, 
											 ( startMoments[ i ] + delay ) / duration, (  endMoments[ i ] + delay ) / duration );
					}
				}
			}
			return tr;
		case 25:
			// vertical bar stacking
			var tr = new transition();
			tr.initialize( duration );
			
			x *= 1;
			y *= 1;
			
			var animStepPerc = 1 / (y);
			var cellW = 1 / x;
			var cellH = 1 / y;
			var cellW2 = cellW / 2;
			var cellH2 = cellH / 2;
			
			var dir =  Math.random() >= 0.5 ? 1 : 0;
			var startMoments = [];
			var endMoments = [];
			var offset = 0;
			for( var i = 0; i < y; i++ ) {
				var duration = ( y - i ) / 2;
				startMoments.push( offset );
				endMoments.push( offset + duration*2 )
				offset += duration;
			}
			
			for( var i = 0; i < y; i++ )
			{
				if( dir == 0 ) {
					var ex = -0.01;
					var ey = cellH * i;
					tr.addRectAnimation( -0.01, 1.01,  1.01, cellH,
										 ex, ey,  1.01, cellH*1.01, 
										 startMoments[ i ] / offset, endMoments[ i ] / offset );
				}
				else {
					var ex = -0.01;
					var ey = 1 - ( cellH * (i+1));
					//var ex = 1 - ( cellW * ( i+1 ) );
					//var ey = -0.01;
					tr.addRectAnimation(  -0.01,-cellH-0.01, 1.01, cellH, 
										 ex, ey, 1.01, cellH*1.01, 
										 startMoments[ i ] / offset, endMoments[ i ] / offset );
				}
			}
			/*
			x *= 2;
			y *= 2;
			
			var startMoments = [];
			for( var i = 0; i < y; i++ ) {
				startMoments.push(i/2);
			}
			for( var i = 0; i < y; i++ ) {
				var sti = Math.floor( Math.random() * startMoments.length );
				var st = startMoments[sti];
				startMoments.splice( sti, 1 );
				var et = st + y/2;//Math.floor( Math.random() * ( y - st - 1 ) + 1 + st );
				var sy =  cellH * i;
				//tr.addRectAnimation( sx, sy, 0.0001, 0.0001, sx-cellW2, sy-cellH2, cellW*1.01, cellH*1.01, st * animStepPerc, et * animStepPerc );
				
				tr.addRectAnimationSimple( 
					{ x: -0.01, y: sy-0.0005, width: 1.02, height: cellH+0.001, opacity: 0},
					{ x: -0.01, y: sy-0.0005, width: 1.02, height: cellH+0.001, opacity: 1}, 
					st * animStepPerc, 
					et * animStepPerc
				);
			}
			
			for( var i = 0; i < x; i++ ) {
				startMoments.push(i/2);
			}
			animStepPerc = 1 / (x);
			for( var i = 0; i < x; i++ ) {
				var sti = Math.floor( Math.random() * startMoments.length );
				var st = startMoments[sti];
				startMoments.splice( sti, 1 );
				var et = st + x/2;//Math.floor( Math.random() * ( x - st - 1 ) + 1 + st );
				var sx = cellW * i;
				//tr.addRectAnimation( sx, sy, 0.0001, 0.0001, sx-cellW2, sy-cellH2, cellW*1.01, cellH*1.01, st * animStepPerc, et * animStepPerc );
				
				tr.addRectAnimationSimple( 
					{ x: sx-0.0005, y: -0.01, width: cellW+0.001, height: 1.02, opacity: 0},
					{ x: sx-0.0005, y: -0.01, width: cellW+0.001, height: 1.02, opacity: 1}, 
					st * animStepPerc, 
					et * animStepPerc
				);
			}*/
			//tr.update( 0 );
			return tr;
		case 24:
			//  horizontal bar stacking
			var tr = new transition();
			tr.initialize( duration );
			
			x *= 1;
			y *= 1;
			
			var animStepPerc = 1 / (x);
			var cellW = 1 / x;
			var cellH = 1 / y;
			var cellW2 = cellW / 2;
			var cellH2 = cellH / 2;
			
			var dir =  Math.random() >= 0.5 ? 1 : 0;
			var startMoments = [];
			var endMoments = [];
			var offset = 0;
			for( var i = 0; i < x; i++ ) {
				var duration = ( x - i )/2;
				startMoments.push( offset );
				endMoments.push( offset + duration*2 )
				offset += duration;
			}
			
			for( var i = 0; i < x; i++ )
			{
				if( dir == 0 ) {
					var ex = cellW * i;
					var ey = -0.01;
					tr.addRectAnimation( 1.01, -0.01, cellW, 1.01, 
										 ex, ey,  cellW*1.01, 1.01, 
										 startMoments[ i ] / offset, endMoments[ i ] / offset );
				}
				else {
					var ex = 1 - ( cellW * ( i+1 ) );
					var ey = -0.01;
					tr.addRectAnimation( -cellW-0.01, -0.01, cellW, 1.01, 
										 ex, ey,  cellW*1.01, 1.01, 
										 startMoments[ i ] / offset, endMoments[ i ] / offset );
				}
			}
			return tr;
		case 23:
			// diagonal box grid fade
			var tr = new transition();
			tr.initialize( duration );
			
			var animStepPerc = 1 / (x+y+1);
			var cellW = 1 / x;
			var cellH = 1 / y;
			var cellW2 = cellW / 2;
			var cellH2 = cellH / 2;
			var b = Math.random() >= 0.5;
			for( var i = 0; i < x; i++ ) {
				for( var j = 0; j < y; j++) {
					var st = b ? ( i+j ) : ( x-1-i+j ) ;
					var et = st + 2;
					var sx = cellW2 + cellW * i;
					var sy = cellH2 + cellH * j;
					//tr.addRectAnimation( sx, sy, 0.0001, 0.0001, sx-cellW2, sy-cellH2, cellW*1.01, cellH*1.01, st * animStepPerc, et * animStepPerc );
					
					tr.addRectAnimationSimple( 
						{ x: sx-cellW2-0.0005, y: sy-cellH2-0.0005, width: cellW+0.001, height: cellH+0.001, fill: 'black'},
						{ x: sx-cellW2-0.0005, y: sy-cellH2-0.0005, width: cellW+0.001, height: cellH+0.001, fill: 'white'}, 
						st * animStepPerc, 
						et * animStepPerc
					);
				}
			}
			//tr.update( 0 );
			return tr;
		case 22:
			// left-right horizontal bar fade
			var tr = new transition();
			tr.initialize( duration );
			
			var animStepPerc = 1 / (y);
			var cellW = 1 / x;
			var cellH = 1 / y;
			var cellW2 = cellW / 2;
			var cellH2 = cellH / 2;
			for( var i = 0; i < y; i++ ) {
				var st = ( i  ) ;
				var et = st + 1;
				var sy = cellH * i;
				//tr.addRectAnimation( sx, sy, 0.0001, 0.0001, sx-cellW2, sy-cellH2, cellW*1.01, cellH*1.01, st * animStepPerc, et * animStepPerc );
				
				tr.addRectAnimationSimple( 
					{ x: -0.01, y: sy-0.0005, width: 1.02, height: cellH+0.001, fill: 'black'},
					{ x: -0.01, y: sy-0.0005, width: 1.02, height: cellH+0.001, fill: 'white'}, 
					st * animStepPerc, 
					et * animStepPerc
				);
			}
			//tr.update( 0 );
			return tr;
		case 21:
			// random horizontal bar fade
			var tr = new transition();
			tr.initialize( duration );
			
			var timings = transitionFactory.createTimingOptions( y, 2, 2 );
			var st, et;
			
			var animStepPerc = 1 / (y);
			var cellW = 1 / x;
			var cellH = 1 / y;
			var cellW2 = cellW / 2;
			var cellH2 = cellH / 2;
			for( var i = 0; i < y; i++ ) {
				[ st, et ] = timings.getRandomResult();
				//var st = Math.floor( Math.random() * y * 1 / 2 );
				//var et = Math.floor( Math.random() * ( y - st - 1 ) + 1 + st );
				var sy =  cellH * i;
				//tr.addRectAnimation( sx, sy, 0.0001, 0.0001, sx-cellW2, sy-cellH2, cellW*1.01, cellH*1.01, st * animStepPerc, et * animStepPerc );
				
				tr.addRectAnimationSimple( 
					{ x: -0.01, y: sy-0.0005, width: 1.02, height: cellH+0.001, fill: 'black'},
					{ x: -0.01, y: sy-0.0005, width: 1.02, height: cellH+0.001, fill: 'white'}, 
					st , 
					et 
				);
			}
			//tr.update( 0 );
			return tr;
		case 20:
			// left-right vertical bar fade
			var tr = new transition();
			tr.initialize( duration );
			
			var animStepPerc = 1 / (x);
			var cellW = 1 / x;
			var cellH = 1 / y;
			var cellW2 = cellW / 2;
			var cellH2 = cellH / 2;
			for( var i = 0; i < x; i++ ) {
				var st = ( i  ) ;
				var et = st + 1;
				var sx =  cellW * i;
				//tr.addRectAnimation( sx, sy, 0.0001, 0.0001, sx-cellW2, sy-cellH2, cellW*1.01, cellH*1.01, st * animStepPerc, et * animStepPerc );
				
				tr.addRectAnimationSimple( 
					{ x: sx-0.0005, y: -0.01, width: cellW+0.001, height: 1.02, fill: 'black'},
					{ x: sx-0.0005, y: -0.01, width: cellW+0.001, height: 1.02, fill: 'white'}, 
					st * animStepPerc, 
					et * animStepPerc
				);
			}
			//tr.update( 0 );
			return tr;
		case 19:
			// random vertical bar fade
			var tr = new transition();
			tr.initialize( duration );
			
			var timings = transitionFactory.createTimingOptions( x, 2, 2 );
			var st, et;
			
			var cellW = 1 / x;
			var cellH = 1 / y;
			var cellW2 = cellW / 2;
			var cellH2 = cellH / 2;
			for( var i = 0; i < x; i++ ) {
				[ st, et ] = timings.getRandomResult();
				//var st = Math.floor( Math.random() * x * 1 / 2 );
				//var et = Math.floor( Math.random() * ( x - st - 1 ) + 1 + st );
				var sx = cellW * i;
				//tr.addRectAnimation( sx, sy, 0.0001, 0.0001, sx-cellW2, sy-cellH2, cellW*1.01, cellH*1.01, st * animStepPerc, et * animStepPerc );
				
				tr.addRectAnimationSimple( 
					{ x: sx-0.0005, y: -0.01, width: cellW+0.001, height: 1.02, fill: 'black'},
					{ x: sx-0.0005, y: -0.01, width: cellW+0.001, height: 1.02, fill: 'white'}, 
					st , 
					et 
				);
			}
			//tr.update( 0 );
			return tr;
		case 18:
			// random box grid fade
			var tr = new transition();
			tr.initialize( duration );
			
			var timings = transitionFactory.createTimingOptions( x );
			var st, et;
			
			var cellW = 1 / x;
			var cellH = 1 / y;
			var cellW2 = cellW / 2;
			var cellH2 = cellH / 2;
			for( var i = 0; i < x; i++ ) {
				for( var j = 0; j < y; j++) {
					
					[ st, et ] = timings.getRandomResult();
					
					//var st = Math.floor( Math.random() * x * 1 / 2 );
					//var et = Math.floor( Math.random() * ( x - st - 1 ) + 1 + st );
					var sx = cellW2 + cellW * i;
					var sy = cellH2 + cellH * j;
					//tr.addRectAnimation( sx, sy, 0.0001, 0.0001, sx-cellW2, sy-cellH2, cellW*1.01, cellH*1.01, st * animStepPerc, et * animStepPerc );
					
					tr.addRectAnimationSimple( 
						{ x: sx-cellW2-0.0005, y: sy-cellH2-0.0005, width: cellW+0.001, height: cellH+0.001, fill: 'black'},
						{ x: sx-cellW2-0.0005, y: sy-cellH2-0.0005, width: cellW+0.001, height: cellH+0.001, fill: 'white'}, 
						st , 
						et 
					);
				}
			}
			//tr.update( 0 );
			return tr;
		case 17:
			// random ellipse grid2
			var tr = new transition();
			tr.initialize( duration );
			
			x*=1;
			y*=1;
			
			
			var timings = transitionFactory.createTimingOptions( x );
			var st, et;
			
			
			var cellW = 1 / x;
			var cellH = 1 / y;
			var cellW2 = cellW / 2;
			var cellH2 = cellH / 2;
			
			for( var i = 0; i < x; i++ ) {
				for( var j = 0; j < y; j++) {
					
					[ st, et ] = timings.getRandomResult();
					
					//var et = Math.floor( Math.random() * ( x - st - 1 ) + 1 + st );
					var sx = cellW2 + cellW * i + Math.random()/2 * cellW  - cellW2/2 ;
					var sy = cellH2 + cellH * j + Math.random()/2 * cellW  - cellW2/2;
					tr.addEllipseAnimation( sx, sy, 0.000, 0.000, sx, sy, cellW2*2, cellH2*2, st , et  );
				}
			}
			//tr.update( 0 );
			return tr;
		case 16:
			//  fade
			var tr = new transition();
			tr.initialize( duration );
			
			tr.addRectAnimationSimple( 
				{ x: -1, y: -1, width: 3, height: 3, fill: 'black'},
				{ x: -1, y: -1, width: 3, height: 3, fill: 'white'}
			);
			//tr.addRectAnimation( -1, -1, 2, 2, -1, -1, 2, 2 );
			//tr.addOpacity(  );
			return tr;
		
		case 15:
			// vertical bars
			var tr = new transition();
			tr.initialize( duration );
			
			x*=4;
			
			
			var timings = transitionFactory.createTimingOptions( x, x/2 );
			var st, et;
			
			var animStepPerc = 1 / (x);
			var cellW = 1 / x;
			var cellH = 1;
			var cellW2 = cellW / 2;
			var cellH2 = cellH / 2;
			for( var i = 0; i < x; i++ ) {
				[ st, et ] = timings.getRandomResult();
				//var st = Math.floor( Math.random() * x/2 );
				//var et = Math.floor( Math.random() * x/2 + x/2 );
				var sx = cellW * i;
				var sy = 0;
				tr.addRectAnimation( sx-0.001, -0.01, cellW+0.001, 0.0005, 
									 sx-0.001, -0.01, cellW+0.001, cellH + 0.02, 
									 st, et  );
			}
			//tr.update( 0 );
			return tr;
		case 14:
			//  horizontal bars
			var tr = new transition();
			tr.initialize( duration );
			
			y*=4;
			//var animStepPerc = 1 / (y-1);
			
			var timings = transitionFactory.createTimingOptions( y, y/2 );
			var st, et;
			
			var cellW = 1;
			var cellH = 1 / y;
			var cellW2 = cellW / 2;
			var cellH2 = cellH / 2;
			for( var i = 0; i < y; i++ ) {
				[ st, et ] = timings.getRandomResult();
				//var st = Math.floor( Math.random() * y/2 );
				//var et = 1 + Math.floor( Math.random() * y/2 + y/2 );
				var sx = 0;
				var sy = cellH * i;
				tr.addRectAnimation( -0.01, sy-0.001, 0.0005, cellH+0.001, -0.001, sy-0.001, cellW+0.002, cellH+0.001, st, et   );
			}
			//tr.update( 0 );
			return tr;
		case 13:
			// random ellipse grid
			var tr = new transition();
			tr.initialize( duration );
			
			var timings = transitionFactory.createTimingOptions( x*y, x/2 );
			var st, et;
			
			var cellW = 1 / x;
			var cellH = 1 / y;
			var cellW2 = cellW / 2;
			var cellH2 = cellH / 2;
			for( var i = 0; i < x; i++ ) {
				for( var j = 0; j < y; j++) {
					[ st, et ] = timings.getRandomResult();
					//var st = Math.floor( Math.random() * x * 1 / 2 );
					//var et = Math.floor( Math.random() * ( x - st - 1 ) + 1 + st );
					var sx = cellW2 + cellW * i;
					var sy = cellH2 + cellH * j;
					tr.addEllipseAnimation( sx, sy, 0.0001, 0.0001, sx, sy, cellW2*1.41, cellH2*1.41, st, et );
				}
			}
			//tr.update( 0 );
			return tr;
		case 12:
			// random box grid
			var tr = new transition();
			tr.initialize( duration );
			
			var timings = transitionFactory.createTimingOptions( x*y, x/2 );
			var st, et;
				
			var cellW = 1 / x;
			var cellH = 1 / y;
			var cellW2 = cellW / 2;
			var cellH2 = cellH / 2;
			for( var i = 0; i < x; i++ ) {
				for( var j = 0; j < y; j++) {
					[ st, et ] = timings.getRandomResult();
					//var st = Math.floor( Math.random() * x * 1 / 2 );
					//var et = Math.floor( Math.random() * ( x - st - 1 ) + 1 + st );
					var sx = cellW2 + cellW * i;
					var sy = cellH2 + cellH * j;
					tr.addRectAnimation( sx, sy, 0.0001, 0.0001, sx-cellW2, sy-cellH2, cellW*1.01, cellH*1.01, st, et );
				}
			}
			//tr.update( 0 );
			return tr;
		case 11:
			// vertical door
			var tr = new transition();
			tr.initialize( duration );
			tr.addRectAnimation( 0, 0.5, 1, 0.001, 0, 0, 1, 1 );
			tr.addRectAnimation( 0, 0.5, 1, 0.001, 0, 0.5, 1, 0.5 );
			//tr.update( 0 );					
			return tr;
			
		case 10: 						
			// horizontal door
			var tr = new transition();
			tr.initialize( duration );
			tr.addRectAnimation( 0.5, 0, 0.001, 1, 0, 0, 1, 1 );
			tr.addRectAnimation( 0.5, 0, 0.001, 1, 0.5, 0, 0.5, 1 );
			//tr.update( 0 );					
			return tr;
		case 9:
			// vertical jail
			var tr = new transition();
			tr.initialize( duration );
			
			var cellW = 1 / x;
			var cellH = 1;
			var cellW2 = cellW / 2;
			var cellH2 = cellH / 2;
			for( var i = 0; i < x; i++ ) {
				var sx = cellW * i;
				var sy = 0;
				if( i % 2 == 0 ) {
					tr.addRectAnimation( sx-0.001, 0, cellW+0.001, 0.01, sx-0.001, 0, cellW+0.001, cellH );
				}
				else {
					tr.addRectAnimation( sx-0.001, cellH, cellW+0.001, 0.01, sx-0.001, 0, cellW+0.001, cellH );
					
				}
			}
			//tr.update( 0 );
			return tr;
		case 8:
			//  horizontal jail
			var tr = new transition();
			tr.initialize( duration );
			
			var cellW = 1;
			var cellH = 1 / y;
			var cellW2 = cellW / 2;
			var cellH2 = cellH / 2;
			for( var i = 0; i < y; i++ ) {
				var sx = 0;
				var sy = cellH * i;
				if( i % 2 == 0 ) {
					tr.addRectAnimation( 0, sy-0.001, 0.01, cellH+0.001, 0, sy-0.001, cellW, cellH+0.001 );
				}
				else {
					tr.addRectAnimation( cellW, sy-0.001, 0.01, cellH+0.001, 0, sy-0.001, cellW, cellH+0.001 );
					
				}
			}
			//tr.update( 0 );
			return tr;
		case 7:
			// ellipse grid
			var tr = new transition();
			tr.initialize( duration );
			
			var cellW = 1 / x;
			var cellH = 1 / y;
			var cellW2 = cellW / 2;
			var cellH2 = cellH / 2;
			for( var i = 0; i < x; i++ ) {
				for( var j = 0; j < y; j++) {
					var sx = cellW2 + cellW * i;
					var sy = cellH2 + cellH * j;
					tr.addEllipseAnimation( sx, sy, 0.001, 0.001, sx, sy, cellW2*1.41, cellH2*1.41 );
				}
			}
			//tr.update( 0 );
			return tr;
		case 6:
			// ellipse from center
			var tr = new transition();
			tr.initialize( duration );
			tr.addEllipseAnimation( 0.5, 0.5, 0.001, 0.001, 0.5, 0.5, 0.707, 0.707 );
			//tr.update( 0 );
		
			return tr;
			
		case 5: 
			// vertical shutter
			var tr = new transition();
			tr.initialize( duration );
			
			var cellW = 1;
			var cellH = 1 / y;
			var cellW2 = cellW / 2;
			var cellH2 = cellH / 2;
			for( var i = 0; i < y; i++ ) {
				var sx = 0;
				var sy = cellH2 + cellH * i;
				tr.addRectAnimation( sx, sy, 1, 0.001, sx, sy-cellH2-0.001, cellW, cellH+0.001 );
			}
			//tr.update( 0 );
			return tr;
		case 4: 
			// horizontal shutter
			var tr = new transition();
			tr.initialize( duration );
			
			var cellW = 1 / x;
			var cellH = 1;
			var cellW2 = cellW / 2;
			var cellH2 = cellH / 2;
			for( var i = 0; i < x; i++ ) {
				var sx = cellW2 + cellW * i;
				var sy = 0;
				tr.addRectAnimation( sx, sy, 0.001, 1, sx-cellW2-0.001, sy, cellW+0.001, cellH );
			}
			//tr.update( 0 );
			return tr;
		case 3: 
			// square grid
			var tr = new transition();
			tr.initialize( duration );
			
			var cellW = 1 / x;
			var cellH = 1 / y;
			var cellW2 = cellW / 2;
			var cellH2 = cellH / 2;
			for( var i = 0; i < x; i++ ) {
				for( var j = 0; j < y; j++) {
					var sx = cellW2 + cellW * i;
					var sy = cellH2 + cellH * j;
					tr.addRectAnimation( sx, sy, 0.001, 0.001, sx-cellW2, sy-cellH2, cellW, cellH );
				}
			}
			//tr.update( 0 );
			return tr;
		case 2:
			// slide top/bottom
			var tr = new transition();
			tr.initialize( duration );
			tr.addRectAnimation( -0.001, 0, 1, 0.001, 0, 0, 1, 1 );
			//tr.update( 0 );
			return tr;
		case 1:
			// slide from right/left
			var tr = new transition();
			tr.initialize( duration );
			tr.addRectAnimation( -0.001, 0, 0.001, 1, 0, 0, 1, 1 );
			//tr.update( 0 );
			return tr;
		case 0:
		default:
			// vertical jail
			var tr = new transition();
			tr.initialize( duration );
			
			/*
			x*=4;
			
			var animStepPerc = 1 / (x-1);
			var cellW = 1 / x;
			var cellH = 1;
			var cellW2 = cellW / 2;
			var cellH2 = cellH / 2;
			for( var i = 0; i < x; i++ ) {
				var st = Math.floor( Math.random() * x/2 );
				var et = Math.floor( Math.random() * x/2 + x/2 );
				var sx = cellW * i;
				var sy = 0;
				tr.addRectAnimation( sx, 0, cellW, 0.01, sx, 0, cellW, cellH, st * animStepPerc, et * animStepPerc  );
			}
			//tr.update( 0 );
			return tr;*/
			// ellipse grid
			/*
			var tr = new transition();
			tr.initialize( duration );
			
			var animStepPerc = 1 / (x+3);
			var cellW = 1 / x;
			var cellH = 1 / y;
			var cellW2 = cellW / 2;
			var cellH2 = cellH / 2;
			for( var i = 0; i < x; i++ ) {
				for( var j = 0; j < y; j++) {
					var sx = cellW2 + cellW * i;
					var sy = cellH2 + cellH * j;
					tr.addEllipseAnimation( sx, sy, 0.0001, 0.0001, sx, sy, cellW2*1.41, cellH2*1.41, 
											animStepPerc*i, animStepPerc*i + animStepPerc + animStepPerc + animStepPerc );
				}
			}
			//tr.update( 0 );
			return tr;
			*/
			
			// box from center
			var tr = new transition();
			tr.initialize( duration );
			tr.addRectAnimation( 0.5, 0.5, 0.001, 0.001, -0.01, -0.01, 1.02, 1.02 );
			//tr.update( 0 );					
			return tr;
	}
}

transitionFactory.fromGrid = function( duration, w, h, grid, mayTrim )
{	
	w *= 1;
	h *= 1;
	
	var gw = grid.length; // grid width
	var gh = grid[0].length; // grid height
	
	var xFactor = Math.floor( Math.max( 0, ( w - gw ) ) / gw ) + 1; // grid = 10, w = 20 .. 
	var yFactor = Math.floor( Math.max( 0, ( h - gh ) ) / gh ) + 1;
	
	grid = transitionFactory.resizeGrid( grid, xFactor, yFactor );
	
	
	
	// random mirroring
	if( Math.random() >= 0.5 ) {
		grid = transitionFactory.mirrorGridHorizontal( grid );
	}
	if( Math.random() >= 0.5 ) {
		grid = transitionFactory.mirrorGridVertical( grid );
	}
	
	grid = transitionFactory.rotateGrid( grid, 90 * Math.floor( Math.random() * 4 ) );
	
	gw = grid.length; // grid width
	gh = grid[0].length; // grid height
	
	
	var gox = 0; // grid offset x
	var goy = 0; // grid offset y
	
	if( mayTrim || false ) {
		var trimOdd = mayTrim == 1;
		var trimEven = mayTrim == 2;
		var trimAny = mayTrim == 3;
		
		if( w > h && gw >= gh ) 
		{
			var ghTarget = Math.floor( gh * ( h / w ) );
			var odd = ghTarget % 2 == 1;
			var odd2 = yFactor % 2 == 1;
			if( ( odd && odd2 ) && trimEven ) {
				if( ghTarget < gh ) ghTarget++;
				else if( ghTarget > 1 ) ghTarget--;
			}
			else if( ( !odd || !odd2 ) && trimOdd ) {
				if( ghTarget < gh ) ghTarget++;
				else if( ghTarget > 1 ) ghTarget--;
			}
			
			goy = Math.floor( ( gh - ghTarget ) / 2 );
			gh = ghTarget;		
		}
		else if( h > w && gh >= gw ) {
		{
			var gwTarget = Math.floor( gw * ( w / h ) );
			var odd = gwTarget % 2 == 1;
			var odd2 = xFactor % 2 == 1;
			if( ( odd && odd2 ) &&  trimEven ) {
				if( gwTarget < gw ) gwTarget++;
				else if( gwTarget > 1 ) gwTarget--;
			}
			else if( ( !odd || !odd2 ) && trimOdd ) {
				if( gwTarget < gw ) gwTarget++;
				else if( gwTarget > 1 ) gwTarget--;
			}
			
			gox = Math.floor( ( gw - gwTarget ) / 2 );
			gw = gwTarget;		
		}};
	}
	
	
	
	
	var newIndex = [];
	for( var i = 0; i < gw; i++ )
	{
		for( var j = 0; j < gh; j++ ) {
			var idx = newIndex.indexOf( grid[ i + gox ][ j + goy ] );
			if( idx < 0 ) newIndex.push( grid[ i + gox ][ j + goy ] );
		}
	}
	
	
	newIndex = newIndex.sort( function(a,b) { if( a*1 < b*1 ) return -1; if( a*1 > b*1 ) return 1; return 0; }  );
	
	
	for( var i = 0; i < gw; i++ )
	{
		for( var j = 0; j < gh; j++ ) {
			grid[ i + gox ][ j + goy ] = newIndex.indexOf( grid[ i + gox ][ j + goy ] );
		}
	}
		
	
	var min = Number.POSITIVE_INFINITY;
	var max = Number.NEGATIVE_INFINITY;
	for( var i = 0; i < gw; i++ )
	{
		for( var j = 0; j < gh; j++ ) {
			var v = grid[ i + gox ][ j + goy ];
			if( v < min ) min = v;
			if( v > max ) max = v;
		}
	}
	var range = ( max - min ) ;
	
	
	var timingsFactor = 3;
	
	var timePerVal =  1 / ( range + ( 1 * timingsFactor ) );
	var timePerRect = timePerVal * timingsFactor;
	
	
	
	var cellW = 1 / gw;
	var cellH = 1 / gh;
	var cellW2 = cellW / 2;
	var cellH2 = cellH / 2;
	
	var tr = new transition();
	tr.initialize( duration );
	
	var maxRectAnimType = 4;
	var rectAnimType = Math.floor( Math.random() * ( maxRectAnimType + 1 ) );
	var randomRectAnimType = rectAnimType == 0;
	var ellipse = Math.random() >= 0.5;
	rectAnimType -= 1;
	for( var i = 0; i < gw; i++ ) {
		for( var j = 0; j < gh; j++) {
			var val = grid[ i + gox ][ j + goy ];
			val -= min;
			//val /= range;
			var st = val * timePerVal;
			var et = st + timePerRect;
			
			var sx = cellW * i;
			var sy = cellH * j;
			var sz = transitionFactory.getRectSizeAnim( !randomRectAnimType ? rectAnimType : Math.floor( Math.random() * maxRectAnimType ) );
	
			if( ellipse && false ) {
				tr.addEllipseAnimationSimple( 
					{ 	
						cx: (sx + cellW/2) + 'px', 
						cy: (sy + cellW/2) + 'px', 
						//rx: (0.0) + 'px', 
						//ry: (0.0) + 'px', 
						rx: (cellW/2 * 1.42) + 'px', 
						ry: (cellH/2 * 1.42) + 'px', 
						fill: 'black'
					},
					{ 	
						cx: (sx + cellW/2) + 'px', 
						cy: (sy + cellW/2) + 'px', 
						rx: (cellW/2 * 1.42) + 'px', 
						ry: (cellH/2 * 1.42) + 'px', 
						fill: 'white'
					}, 
					st, et
				);
			}
			else {
				tr.addRectAnimationSimple( 
					{ 	
						x: (sz[0].x * (cellW + 0.001) + sx - 0.0005) + 'px', 
						y: (sz[0].y * (cellH + 0.001) + sy - 0.0005) + 'px', 
						width:  (sz[0].w * (cellW + 0.001) ) + 'px', 
						height: (sz[0].h * (cellH + 0.001) ) + 'px', 
						fill: sz[0].c
					},
					{ 	
						x: (sz[1].x * (cellW + 0.001) + sx - 0.0005) + 'px', 
						y: (sz[1].y * (cellH + 0.001) + sy - 0.0005) + 'px', 
						width:  (sz[1].w * (cellW + 0.001) ) + 'px', 
						height: (sz[1].h * (cellH + 0.001) ) + 'px', 
						fill: sz[1].c
					}, 
					st, et
				);
			}
			/*
			tr.addRectAnimation( sz[ 0 ].x * (cellW + 0.001) + sx- 0.0005, sz[ 0 ].y * (cellH + 0.001) + sy - 0.0005, sz[0].w * (cellW + 0.001), sz[0].h * (cellH + 0.001), 
								 sz[ 1 ].x * (cellW + 0.001) + sx- 0.0005, sz[ 1 ].y * (cellH + 0.001) + sy - 0.0005, sz[1].w * (cellW + 0.001), sz[1].h * (cellH + 0.001), 
								 st , et  );*/
		}
	}
	return tr;
}

transitionFactory.getRectSizeAnim = function( rectAnimType )
{
	switch( rectAnimType ) {
		/*
		case 11:
			return [ { x: 1, y: 0, w: 0, h: 1 },  
					 { x: 0, y: 0, w: 1, h: 1 } ];
		case 10:
			return [ { x: 0, y: 0, w: 0, h: 1 },  
					 { x: 0, y: 0, w: 1, h: 1 } ];
		case 9:
			return [ { x: 0, y: 1, w: 1, h: 0 },  
					 { x: 0, y: 0, w: 1, h: 1 } ];
		case 8:
			return [ { x: 0, y: 0, w: 1, h: 0 },  
					 { x: 0, y: 0, w: 1, h: 1 } ];
		case 7:
			return [ { x: 0, y: 1, w: 0, h: 0 },  
					 { x: 0, y: 0, w: 1, h: 1 } ];
		case 6:
			return [ { x: 1, y: 1, w: 0, h: 0 },  
					 { x: 0, y: 0, w: 1, h: 1 } ];
		case 5:
			return [ { x: 1, y: 0, w: 0, h: 0 },  
					 { x: 0, y: 0, w: 1, h: 1 } ];
		case 4:
			return [ { x: 0, y: 0, w: 0, h: 0 },  
					 { x: 0, y: 0, w: 1, h: 1 } ];*/
		case 3:
			return [ { x: 0, y: 0, w: 1, h: 1, c: 'black' },  
					 { x: 0, y: 0, w: 1, h: 1, c: 'white' } ];
		case 2:
			return [ { x: 0.5, y: 0, w: 0, h: 1, c: 'white' },  
					 { x:   0, y: 0, w: 1, h: 1, c: 'white' } ];
		case 1:
			return [ { x: 0, y: 0.5, w: 1, h: 0, c: 'white' },  
					 { x: 0, y:   0, w: 1, h: 1, c: 'white' } ];
					 /*
		case 3:
		case 2:
		case 1:*/
		default:
		/*
			return [ { x: 0.5, y: 0.5, w: 0, h: 0 },  
					 { x: 0, y: 0, w: 0.75, h: 0.75 } ,  
					 { x: 0.5, y: 0.5, w: 0.25, h: 0.25 } ,  
					 { x: 0, y: 0, w: 1, h: 1 } ];*/
			return [ { x: 0.5, y: 0.5, w: 0, h: 0, c: 'white' },  
					 { x:   0, y:   0, w: 1, h: 1, c: 'white' } ];
	}	
}

transitionFactory.resizeGrid = function( grid, fx, fy )
{
	try {
		var gw = grid.length; // grid width
		var gh = grid[0].length; // grid height
		
		var newGrid = [];
		var tw = gw * Math.floor( fx );
		var th = gh * Math.floor( fy );
		
		for( var i = 0; i < tw; i++ )
		{
			newGrid[ i ] = [];
			for( var j = 0; j < th; j++ )
			{
				var k = Math.floor( i / Math.floor( fx ) );
				var l = Math.floor( j / Math.floor( fy ) );
				//console.log( i + ', ' + j  + ' = ' + k + ", " + l  + " / " + fx + " " + fy + " / " + gw + " " + gh + " / " + tw + " " + th );
				newGrid[ i ][ j ] = grid[ k ][ l ];
				
			}
		}
		
		
		return newGrid;
	}
	catch( ex ) 
	{
		console.error( ex.message );
	}
}

transitionFactory.mirrorGridHorizontal = function( grid )
{
	var gw = grid.length; // grid width
	var gh = grid[0].length; // grid height
	
	var newArray = [];
	for( var i = 0; i < gw; i++ )
	{
		newArray[ i ] = [];
		for( var j = 0; j < gh; j++ )
		{
			newArray[ i ][ j ] = grid[ gw - 1 - i][ j ];
		}	
	}
	return newArray;
}

transitionFactory.mirrorGridVertical = function( grid )
{
	var gw = grid.length; // grid width
	var gh = grid[0].length; // grid height
	
	var newArray = [];
	for( var i = 0; i < gw; i++ )
	{
		newArray[ i ] = [];
		for( var j = 0; j < gh; j++ )
		{
			newArray[ i ][ j ] = grid[ i ][ gh - 1 - j ];
		}	
	}
	return newArray;
}

transitionFactory.rotateGrid = function( grid, deg )
{
	switch( deg ) {
		case 270: 
			grid = transitionFactory.rotateGridCCW( grid );
			return grid;
		case 180: 
			grid = transitionFactory.rotateGridCCW( grid );
			grid = transitionFactory.rotateGridCCW( grid );
			return grid;
		case 90: 
			grid = transitionFactory.rotateGridCCW( grid );
			grid = transitionFactory.rotateGridCCW( grid );
			grid = transitionFactory.rotateGridCCW( grid );
			return grid;
	}	
	return grid;
}

transitionFactory.rotateGridCCW = function( grid )
{
	var gw = grid.length; // grid width
	var gh = grid[0].length; // grid height
	
	var newArray = [];
	for( var i = 0; i < gh; i++ )
	{
		newArray[ i ] = [];
		for( var j = 0; j < gw; j++ )
		{
			newArray[ i ][ j ] = grid[ j ][ gh - 1 - i ];
		}	
	}
	return newArray;
}

transitionFactory.createTimingOptions = function( steps, minSteps, maxSteps )
{
	
	var timingSteps = steps > 1 ? steps : 2;
	
	minSteps = minSteps || 2;
	maxSteps = maxSteps || 10000;
	
	if( minSteps < 1 ) minSteps = 1;
	if( minSteps > timingSteps ) minSteps = timingSteps-1;
	
	if( maxSteps < minSteps ) maxSteps = minSteps;
	
	var transitions = [];
	for( var i = 0; i < timingSteps-1; i++ )
		for( var j = i+minSteps; j <= i + maxSteps && j <= timingSteps; j++ )
			transitions.push( [ i, j ] );
		
	
	return {
		steps: timingSteps,
		toPerc: 1 / timingSteps,
		transitions: transitions,
		options: [],
		getRandomResult: function()
		{
			if( this.options.length < 1 ) this.options = this.transitions.slice( 0 );
			var idx = Math.floor( this.options.length * Math.random() );
			var t = this.options.splice( idx, 1 );
			return [ t[ 0 ][ 0 ] * this.toPerc, t[ 0 ][ 1 ] * this.toPerc ];
		}
	}
}