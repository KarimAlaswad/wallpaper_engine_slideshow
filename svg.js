

var svg = {};
svg.ns = 'http://www.w3.org/2000/svg';
svg.createCircle = function( x, y, r )
{
	var el = document.createElementNS(svg.ns, 'circle');
	el.setAttributeNS(null, 'cx', x);
	el.setAttributeNS(null, 'cy', y);
	el.setAttributeNS(null, 'r', r);
	el.setAttributeNS(null, 'fill', 'white');
	return el;
};
svg.createEllipse = function( x, y, rx, ry )
{
	var el = document.createElementNS(svg.ns, 'ellipse');
	el.setAttributeNS(null, 'cx', x);
	el.setAttributeNS(null, 'cy', y);
	el.setAttributeNS(null, 'rx', rx);
	el.setAttributeNS(null, 'ry', ry);
	el.setAttributeNS(null, 'fill', 'white');
	return el;
};
svg.createRect = function( x, y, w, h )
{
	var el = document.createElementNS(svg.ns, 'rect');
	el.setAttributeNS(null, 'x', x);
	el.setAttributeNS(null, 'y', y);
	el.setAttributeNS(null, 'width', w);
	el.setAttributeNS(null, 'height', h);
	el.setAttributeNS(null, 'fill', 'white');
	return el;
};
svg.createPolygon = function( points )
{
	var el = document.createElementNS(svg.ns, 'polygon');
	el.setAttributeNS(null, 'points', points );
	el.setAttributeNS(null, 'stroke-width', 0);
	el.setAttributeNS(null, 'fill', 'white');
	return el;
};
svg.createGradient = function( x, y, w, h )
{
	var el = document.createElementNS(svg.ns, 'linearGradient');
	el.setAttributeNS(null, 'id', 'mygrad');
	el.setAttributeNS(null, 'x1', '0%');
	el.setAttributeNS(null, 'y1', '0%');
	el.setAttributeNS(null, 'x2', '100%');
	el.setAttributeNS(null, 'y2', '0%');
	
	var stop1 = document.createElementNS(svg.ns, 'stop');
	var stop2 = document.createElementNS(svg.ns, 'stop');
	
	stop1.setAttributeNS( null, 'offset', '0%' );
	stop2.setAttributeNS( null, 'offset', '100%' );
	
	stop1.setAttributeNS(null, 'style', "stop-color:rgb(0,0,0);stop-opacity:1;");
	stop2.setAttributeNS(null, 'style', "stop-color:rgb(255,255,255);stop-opacity:1;");
	
    el.appendChild(stop1);
    el.appendChild(stop2);
	return el;
};
svg.createAnimation = function( attr, from, to, start, end  )
{
	var el = document.createElementNS(svg.ns, 'animate');
	//el.setAttributeNS(null, 'attributeType', "XML");
	el.setAttributeNS(null, 'attributeName', attr);
	el.setAttributeNS(null, 'from', from);
	el.setAttributeNS(null, 'to', to);
	el.setAttributeNS(null, 'begin', 'indefinite');
	el.setAttributeNS(null, 'dur', '1s');
	el.setAttributeNS(null, 'fill', 'freeze');
	el.setAttributeNS(null, 'repeatCount', '0');
	
	return el;
};

	