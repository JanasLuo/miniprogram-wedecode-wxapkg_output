	var __wxAppData = __wxAppData || {}; 	var __wxRoute = __wxRoute || ""; 	var __wxRouteBegin = __wxRouteBegin || ""; 	var __wxAppCode__ = __wxAppCode__ || {};	var global = global || {};	var __WXML_GLOBAL__=__WXML_GLOBAL__ || {};	var __wxAppCurrentFile__=__wxAppCurrentFile__||""; 	var Component = Component || function(){};	var definePlugin = definePlugin || function(){};	var requirePlugin = requirePlugin || function(){};	var Behavior = Behavior || function(){};	var __vd_version_info__ = __vd_version_info__ || {};
	/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx:"+m)}
function _wl(tname,prefix){_wp(prefix+':-1:-1:-1: Template `' + tname + '` is being called recursively, will be stop.')}
$gwn=console.warn;
$gwl=console.log;
function $gwh()
{
function x()
{
}
x.prototype = 
{
hn: function( obj, all )
{
if( typeof(obj) == 'object' )
{
var cnt=0;
var any1=false,any2=false;
for(var x in obj)
{
any1=any1|x==='__value__';
any2=any2|x==='__wxspec__';
cnt++;
if(cnt>2)break;
}
return cnt == 2 && any1 && any2 && ( all || obj.__wxspec__ !== 'm' || this.hn(obj.__value__) === 'h' ) ? "h" : "n";
}
return "n";
},
nh: function( obj, special )
{
return { __value__: obj, __wxspec__: special ? special : true }
},
rv: function( obj )
{
return this.hn(obj,true)==='n'?obj:this.rv(obj.__value__);
},
hm: function( obj )
{
if( typeof(obj) == 'object' )
{
var cnt=0;
var any1=false,any2=false;
for(var x in obj)
{
any1=any1|x==='__value__';
any2=any2|x==='__wxspec__';
cnt++;
if(cnt>2)break;
}
return cnt == 2 && any1 && any2 && (obj.__wxspec__ === 'm' || this.hm(obj.__value__) );
}
return false;
}
}
return new x;
}
wh=$gwh();
function $gstack(s){
var tmp=s.split('\n '+' '+' '+' ');
for(var i=0;i<tmp.length;++i){
if(0==i) continue;
if(")"===tmp[i][tmp[i].length-1])
tmp[i]=tmp[i].replace(/\s\(.*\)$/,"");
else
tmp[i]="at anonymous function";
}
return tmp.join('\n '+' '+' '+' ');
}
function $gwrt( should_pass_type_info )
{
function ArithmeticEv( ops, e, s, g, o )
{
var _f = false;
var rop = ops[0][1];
var _a,_b,_c,_d, _aa, _bb;
switch( rop )
{
case '?:':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? rev( ops[2], e, s, g, o, _f ) : rev( ops[3], e, s, g, o, _f );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '&&':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? rev( ops[2], e, s, g, o, _f ) : wh.rv( _a );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '||':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? wh.rv(_a) : rev( ops[2], e, s, g, o, _f );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '+':
case '*':
case '/':
case '%':
case '|':
case '^':
case '&':
case '===':
case '==':
case '!=':
case '!==':
case '>=':
case '<=':
case '>':
case '<':
case '<<':
case '>>':
_a = rev( ops[1], e, s, g, o, _f );
_b = rev( ops[2], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) === 'h' || wh.hn( _b ) === 'h');
switch( rop )
{
case '+':
_d = wh.rv( _a ) + wh.rv( _b );
break;
case '*':
_d = wh.rv( _a ) * wh.rv( _b );
break;
case '/':
_d = wh.rv( _a ) / wh.rv( _b );
break;
case '%':
_d = wh.rv( _a ) % wh.rv( _b );
break;
case '|':
_d = wh.rv( _a ) | wh.rv( _b );
break;
case '^':
_d = wh.rv( _a ) ^ wh.rv( _b );
break;
case '&':
_d = wh.rv( _a ) & wh.rv( _b );
break;
case '===':
_d = wh.rv( _a ) === wh.rv( _b );
break;
case '==':
_d = wh.rv( _a ) == wh.rv( _b );
break;
case '!=':
_d = wh.rv( _a ) != wh.rv( _b );
break;
case '!==':
_d = wh.rv( _a ) !== wh.rv( _b );
break;
case '>=':
_d = wh.rv( _a ) >= wh.rv( _b );
break;
case '<=':
_d = wh.rv( _a ) <= wh.rv( _b );
break;
case '>':
_d = wh.rv( _a ) > wh.rv( _b );
break;
case '<':
_d = wh.rv( _a ) < wh.rv( _b );
break;
case '<<':
_d = wh.rv( _a ) << wh.rv( _b );
break;
case '>>':
_d = wh.rv( _a ) >> wh.rv( _b );
break;
default:
break;
}
return _c ? wh.nh( _d, "c" ) : _d;
break;
case '-':
_a = ops.length === 3 ? rev( ops[1], e, s, g, o, _f ) : 0;
_b = ops.length === 3 ? rev( ops[2], e, s, g, o, _f ) : rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) === 'h' || wh.hn( _b ) === 'h');
_d = _c ? wh.rv( _a ) - wh.rv( _b ) : _a - _b;
return _c ? wh.nh( _d, "c" ) : _d;
break;
case '!':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) == 'h');
_d = !wh.rv(_a);
return _c ? wh.nh( _d, "c" ) : _d;
case '~':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) == 'h');
_d = ~wh.rv(_a);
return _c ? wh.nh( _d, "c" ) : _d;
default:
$gwn('unrecognized op' + rop );
}
}
function rev( ops, e, s, g, o, newap )
{
var op = ops[0];
var _f = false;
if ( typeof newap !== "undefined" ) o.ap = newap;
if( typeof(op)==='object' )
{
var vop=op[0];
var _a, _aa, _b, _bb, _c, _d, _s, _e, _ta, _tb, _td;
switch(vop)
{
case 2:
return ArithmeticEv(ops,e,s,g,o);
break;
case 4: 
return rev( ops[1], e, s, g, o, _f );
break;
case 5: 
switch( ops.length )
{
case 2: 
_a = rev( ops[1],e,s,g,o,_f );
return should_pass_type_info?[_a]:[wh.rv(_a)];
return [_a];
break;
case 1: 
return [];
break;
default:
_a = rev( ops[1],e,s,g,o,_f );
_b = rev( ops[2],e,s,g,o,_f );
_a.push( 
should_pass_type_info ?
_b :
wh.rv( _b )
);
return _a;
break;
}
break;
case 6:
_a = rev(ops[1],e,s,g,o);
var ap = o.ap;
_ta = wh.hn(_a)==='h';
_aa = _ta ? wh.rv(_a) : _a;
o.is_affected |= _ta;
if( should_pass_type_info )
{
if( _aa===null || typeof(_aa) === 'undefined' )
{
return _ta ? wh.nh(undefined, 'e') : undefined;
}
_b = rev(ops[2],e,s,g,o,_f);
_tb = wh.hn(_b) === 'h';
_bb = _tb ? wh.rv(_b) : _b;
o.ap = ap;
o.is_affected |= _tb;
if( _bb===null || typeof(_bb) === 'undefined' || 
_bb === "__proto__" || _bb === "prototype" || _bb === "caller" ) 
{
return (_ta || _tb) ? wh.nh(undefined, 'e') : undefined;
}
_d = _aa[_bb];
if ( typeof _d === 'function' && !ap ) _d = undefined;
_td = wh.hn(_d)==='h';
o.is_affected |= _td;
return (_ta || _tb) ? (_td ? _d : wh.nh(_d, 'e')) : _d;
}
else
{
if( _aa===null || typeof(_aa) === 'undefined' )
{
return undefined;
}
_b = rev(ops[2],e,s,g,o,_f);
_tb = wh.hn(_b) === 'h';
_bb = _tb ? wh.rv(_b) : _b;
o.ap = ap;
o.is_affected |= _tb;
if( _bb===null || typeof(_bb) === 'undefined' || 
_bb === "__proto__" || _bb === "prototype" || _bb === "caller" ) 
{
return undefined;
}
_d = _aa[_bb];
if ( typeof _d === 'function' && !ap ) _d = undefined;
_td = wh.hn(_d)==='h';
o.is_affected |= _td;
return _td ? wh.rv(_d) : _d;
}
case 7: 
switch(ops[1][0])
{
case 11:
o.is_affected |= wh.hn(g)==='h';
return g;
case 3:
_s = wh.rv( s );
_e = wh.rv( e );
_b = ops[1][1];
if (g && g.f && g.f.hasOwnProperty(_b) )
{
_a = g.f;
o.ap = true;
}
else
{
_a = _s && _s.hasOwnProperty(_b) ? 
s : (_e && _e.hasOwnProperty(_b) ? e : undefined );
}
if( should_pass_type_info )
{
if( _a )
{
_ta = wh.hn(_a) === 'h';
_aa = _ta ? wh.rv( _a ) : _a;
_d = _aa[_b];
_td = wh.hn(_d) === 'h';
o.is_affected |= _ta || _td;
_d = _ta && !_td ? wh.nh(_d,'e') : _d;
return _d;
}
}
else
{
if( _a )
{
_ta = wh.hn(_a) === 'h';
_aa = _ta ? wh.rv( _a ) : _a;
_d = _aa[_b];
_td = wh.hn(_d) === 'h';
o.is_affected |= _ta || _td;
return wh.rv(_d);
}
}
return undefined;
}
break;
case 8: 
_a = {};
_a[ops[1]] = rev(ops[2],e,s,g,o,_f);
return _a;
break;
case 9: 
_a = rev(ops[1],e,s,g,o,_f);
_b = rev(ops[2],e,s,g,o,_f);
function merge( _a, _b, _ow )
{
var ka, _bbk;
_ta = wh.hn(_a)==='h';
_tb = wh.hn(_b)==='h';
_aa = wh.rv(_a);
_bb = wh.rv(_b);
for(var k in _bb)
{
if ( _ow || !_aa.hasOwnProperty(k) )
{
_aa[k] = should_pass_type_info ? (_tb ? wh.nh(_bb[k],'e') : _bb[k]) : wh.rv(_bb[k]);
}
}
return _a;
}
var _c = _a
var _ow = true
if ( typeof(ops[1][0]) === "object" && ops[1][0][0] === 10 ) {
_a = _b
_b = _c
_ow = false
}
if ( typeof(ops[1][0]) === "object" && ops[1][0][0] === 10 ) {
var _r = {}
return merge( merge( _r, _a, _ow ), _b, _ow );
}
else
return merge( _a, _b, _ow );
break;
case 10:
_a = rev(ops[1],e,s,g,o,_f);
_a = should_pass_type_info ? _a : wh.rv( _a );
return _a ;
break;
case 12:
var _r;
_a = rev(ops[1],e,s,g,o);
if ( !o.ap )
{
return should_pass_type_info && wh.hn(_a)==='h' ? wh.nh( _r, 'f' ) : _r;
}
var ap = o.ap;
_b = rev(ops[2],e,s,g,o,_f);
o.ap = ap;
_ta = wh.hn(_a)==='h';
_tb = _ca(_b);
_aa = wh.rv(_a);	
_bb = wh.rv(_b); snap_bb=$gdc(_bb,"nv_");
try{
_r = typeof _aa === "function" ? $gdc(_aa.apply(null, snap_bb)) : undefined;
} catch (e){
e.message = e.message.replace(/nv_/g,"");
e.stack = e.stack.substring(0,e.stack.indexOf("\n", e.stack.lastIndexOf("at nv_")));
e.stack = e.stack.replace(/\snv_/g," "); 
e.stack = $gstack(e.stack);	
if(g.debugInfo)
{
e.stack += "\n "+" "+" "+" at "+g.debugInfo[0]+":"+g.debugInfo[1]+":"+g.debugInfo[2];
console.error(e);
}
_r = undefined;
}
return should_pass_type_info && (_tb || _ta) ? wh.nh( _r, 'f' ) : _r;
}
}
else
{
if( op === 3 || op === 1) return ops[1];
else if( op === 11 ) 
{
var _a='';
for( var i = 1 ; i < ops.length ; i++ )
{
var xp = wh.rv(rev(ops[i],e,s,g,o,_f));
_a += typeof(xp) === 'undefined' ? '' : xp;
}
return _a;
}
}
}
function wrapper( ops, e, s, g, o, newap )
{
if( ops[0] == '11182016' )
{
g.debugInfo = ops[2];
return rev( ops[1], e, s, g, o, newap );
}
else
{
g.debugInfo = null;
return rev( ops, e, s, g, o, newap );
}
}
return wrapper;
}
gra=$gwrt(true); 
grb=$gwrt(false); 
function TestTest( expr, ops, e,s,g, expect_a, expect_b, expect_affected )
{
{
var o = {is_affected:false};
var a = gra( ops, e,s,g, o );
if( JSON.stringify(a) != JSON.stringify( expect_a )
|| o.is_affected != expect_affected )
{
console.warn( "A. " + expr + " get result " + JSON.stringify(a) + ", " + o.is_affected + ", but " + JSON.stringify( expect_a ) + ", " + expect_affected + " is expected" );
}
}
{
var o = {is_affected:false};
var a = grb( ops, e,s,g, o );
if( JSON.stringify(a) != JSON.stringify( expect_b )
|| o.is_affected != expect_affected )
{
console.warn( "B. " + expr + " get result " + JSON.stringify(a) + ", " + o.is_affected + ", but " + JSON.stringify( expect_b ) + ", " + expect_affected + " is expected" );
}
}
}

function wfor( to_iter, func, env, _s, global, father, itemname, indexname, keyname )
{
var _n = wh.hn( to_iter ) === 'n'; 
var scope = wh.rv( _s ); 
var has_old_item = scope.hasOwnProperty(itemname);
var has_old_index = scope.hasOwnProperty(indexname);
var old_item = scope[itemname];
var old_index = scope[indexname];
var full = Object.prototype.toString.call(wh.rv(to_iter));
var type = full[8]; 
if( type === 'N' && full[10] === 'l' ) type = 'X'; 
var _y;
if( _n )
{
if( type === 'A' ) 
{
var r_iter_item;
for( var i = 0 ; i < to_iter.length ; i++ )
{
scope[itemname] = to_iter[i];
scope[indexname] = _n ? i : wh.nh(i, 'h');
r_iter_item = wh.rv(to_iter[i]);
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'O' ) 
{
var i = 0;
var r_iter_item;
for( var k in to_iter )
{
scope[itemname] = to_iter[k];
scope[indexname] = _n ? k : wh.nh(k, 'h');
r_iter_item = wh.rv(to_iter[k]);
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env,scope,_y,global );
i++;
}
}
else if( type === 'S' ) 
{
for( var i = 0 ; i < to_iter.length ; i++ )
{
scope[itemname] = to_iter[i];
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( to_iter[i] + i );
_(father,_y);
func( env,scope,_y,global );
}
}
else if( type === 'N' ) 
{
for( var i = 0 ; i < to_iter ; i++ )
{
scope[itemname] = i;
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( i );
_(father,_y);
func(env,scope,_y,global);
}
}
else
{
}
}
else
{
var r_to_iter = wh.rv(to_iter);
var r_iter_item, iter_item;
if( type === 'A' ) 
{
for( var i = 0 ; i < r_to_iter.length ; i++ )
{
iter_item = r_to_iter[i];
iter_item = wh.hn(iter_item)==='n' ? wh.nh(iter_item,'h') : iter_item;
r_iter_item = wh.rv( iter_item );
scope[itemname] = iter_item
scope[indexname] = _n ? i : wh.nh(i, 'h');
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'O' ) 
{
var i=0;
for( var k in r_to_iter )
{
iter_item = r_to_iter[k];
iter_item = wh.hn(iter_item)==='n'? wh.nh(iter_item,'h') : iter_item;
r_iter_item = wh.rv( iter_item );
scope[itemname] = iter_item;
scope[indexname] = _n ? k : wh.nh(k, 'h');
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y=_v(key);
_(father,_y);
func( env, scope, _y, global );
i++
}
}
else if( type === 'S' ) 
{
for( var i = 0 ; i < r_to_iter.length ; i++ )
{
iter_item = wh.nh(r_to_iter[i],'h');
scope[itemname] = iter_item;
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( to_iter[i] + i );
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'N' ) 
{
for( var i = 0 ; i < r_to_iter ; i++ )
{
iter_item = wh.nh(i,'h');
scope[itemname] = iter_item;
scope[indexname]= _n ? i : wh.nh(i,'h');
_y = _v( i );
_(father,_y);
func(env,scope,_y,global);
}
}
else
{
}
}
if(has_old_item)
{
scope[itemname]=old_item;
}
else
{
delete scope[itemname];
}
if(has_old_index)
{
scope[indexname]=old_index;
}
else
{
delete scope[indexname];
}
}

function _ca(o)
{ 
if ( wh.hn(o) == 'h' ) return true;
if ( typeof o !== "object" ) return false;
for(var i in o){ 
if ( o.hasOwnProperty(i) ){
if (_ca(o[i])) return true;
}
}
return false;
}
function _da( node, attrname, opindex, raw, o )
{
var isaffected = false;
var value = $gdc( raw, "", 2 );
if ( o.ap && value && value.constructor===Function ) 
{
attrname = "$wxs:" + attrname; 
node.attr["$gdc"] = $gdc;
}
if ( o.is_affected || _ca(raw) ) 
{
node.n.push( attrname );
node.raw[attrname] = raw;
}
node.attr[attrname] = value;
}
function _r( node, attrname, opindex, env, scope, global ) 
{
global.opindex=opindex;
var o = {}, _env;
var a = grb( z[opindex], env, scope, global, o );
_da( node, attrname, opindex, a, o );
}
function _rz( z, node, attrname, opindex, env, scope, global ) 
{
global.opindex=opindex;
var o = {}, _env;
var a = grb( z[opindex], env, scope, global, o );
_da( node, attrname, opindex, a, o );
}
function _o( opindex, env, scope, global )
{
global.opindex=opindex;
var nothing = {};
var r = grb( z[opindex], env, scope, global, nothing );
return (r&&r.constructor===Function) ? undefined : r;
}
function _oz( z, opindex, env, scope, global )
{
global.opindex=opindex;
var nothing = {};
var r = grb( z[opindex], env, scope, global, nothing );
return (r&&r.constructor===Function) ? undefined : r;
}
function _1( opindex, env, scope, global, o )
{
var o = o || {};
global.opindex=opindex;
return gra( z[opindex], env, scope, global, o );
}
function _1z( z, opindex, env, scope, global, o )
{
var o = o || {};
global.opindex=opindex;
return gra( z[opindex], env, scope, global, o );
}
function _2( opindex, func, env, scope, global, father, itemname, indexname, keyname )
{
var o = {};
var to_iter = _1( opindex, env, scope, global );
wfor( to_iter, func, env, scope, global, father, itemname, indexname, keyname );
}
function _2z( z, opindex, func, env, scope, global, father, itemname, indexname, keyname )
{
var o = {};
var to_iter = _1z( z, opindex, env, scope, global );
wfor( to_iter, func, env, scope, global, father, itemname, indexname, keyname );
}


function _m(tag,attrs,generics,env,scope,global)
{
var tmp=_n(tag);
var base=0;
for(var i = 0 ; i < attrs.length ; i+=2 )
{
if(base+attrs[i+1]<0)
{
tmp.attr[attrs[i]]=true;
}
else
{
_r(tmp,attrs[i],base+attrs[i+1],env,scope,global);
if(base===0)base=attrs[i+1];
}
}
for(var i=0;i<generics.length;i+=2)
{
if(base+generics[i+1]<0)
{
tmp.generics[generics[i]]="";
}
else
{
var $t=grb(z[base+generics[i+1]],env,scope,global);
if ($t!="") $t="wx-"+$t;
tmp.generics[generics[i]]=$t;
if(base===0)base=generics[i+1];
}
}
return tmp;
}
function _mz(z,tag,attrs,generics,env,scope,global)
{
var tmp=_n(tag);
var base=0;
for(var i = 0 ; i < attrs.length ; i+=2 )
{
if(base+attrs[i+1]<0)
{
tmp.attr[attrs[i]]=true;
}
else
{
_rz(z, tmp,attrs[i],base+attrs[i+1],env,scope,global);
if(base===0)base=attrs[i+1];
}
}
for(var i=0;i<generics.length;i+=2)
{
if(base+generics[i+1]<0)
{
tmp.generics[generics[i]]="";
}
else
{
var $t=grb(z[base+generics[i+1]],env,scope,global);
if ($t!="") $t="wx-"+$t;
tmp.generics[generics[i]]=$t;
if(base===0)base=generics[i+1];
}
}
return tmp;
}

var nf_init=function(){
if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){
nf_init_Object();nf_init_Function();nf_init_Array();nf_init_String();nf_init_Boolean();nf_init_Number();nf_init_Math();nf_init_Date();nf_init_RegExp();
}
if(typeof __WXML_GLOBAL__!=="undefined") __WXML_GLOBAL__.wxs_nf_init=true;
};
var nf_init_Object=function(){
Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"})
Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return "[object Object]"}})
}
var nf_init_Function=function(){
Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"})
Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length;},set:function(){}});
Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return "[function Function]"}})
}
var nf_init_Array=function(){
Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join();}})
Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(s){
s=undefined==s?',':s;
var r="";
for(var i=0;i<this.length;++i){
if(0!=i) r+=s;
if(null==this[i]||undefined==this[i]) r+='';	
else if(typeof this[i]=='function') r+=this[i].nv_toString();
else if(typeof this[i]=='object'&&this[i].nv_constructor==="Array") r+=this[i].nv_join();
else r+=this[i].toString();
}
return r;
}})
Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"})
Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat})
Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop})
Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push})
Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse})
Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift})
Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice})
Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort})
Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice})
Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift})
Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf})
Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf})
Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every})
Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some})
Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach})
Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map})
Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter})
Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce})
Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight})
Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length;},set:function(value){this.length=value;}});
}
var nf_init_String=function(){
Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"})
Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString})
Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf})
Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt})
Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt})
Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat})
Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf})
Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf})
Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare})
Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match})
Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace})
Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search})
Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice})
Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split})
Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring})
Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase})
Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase})
Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase})
Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase})
Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim})
Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length;},set:function(value){this.length=value;}});
}
var nf_init_Boolean=function(){
Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"})
Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString})
Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})
}
var nf_init_Number=function(){
Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE})
Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE})
Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY})
Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY})
Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"})
Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString})
Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString})
Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf})
Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed})
Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential})
Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})
}
var nf_init_Math=function(){
Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E})
Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10})
Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2})
Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E})
Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E})
Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI})
Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2})
Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2})
Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs})
Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos})
Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin})
Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan})
Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2})
Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil})
Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos})
Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp})
Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor})
Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log})
Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max})
Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min})
Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow})
Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random})
Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round})
Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin})
Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt})
Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})
}
var nf_init_Date=function(){
Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"})
Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse})
Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC})
Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now})
Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString})
Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString})
Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString})
Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString})
Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString})
Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString})
Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf})
Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime})
Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear})
Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear})
Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth})
Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth})
Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate})
Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate})
Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay})
Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay})
Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours})
Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours})
Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes})
Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes})
Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds})
Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds})
Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds})
Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds})
Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset})
Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime})
Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds})
Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds})
Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds})
Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds})
Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes})
Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes})
Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours})
Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours})
Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate})
Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate})
Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth})
Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth})
Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear})
Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear})
Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString})
Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString})
Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})
}
var nf_init_RegExp=function(){
Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"})
Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec})
Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test})
Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString})
Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex;},set:function(v){this.lastIndex=v;}});
}
nf_init();
var nv_getDate=function(){var args=Array.prototype.slice.call(arguments);args.unshift(Date);return new(Function.prototype.bind.apply(Date, args));}
var nv_getRegExp=function(){var args=Array.prototype.slice.call(arguments);args.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp, args));}
var nv_console={}
nv_console.nv_log=function(){var res="WXSRT:";for(var i=0;i<arguments.length;++i)res+=arguments[i]+" ";console.log(res);}
var nv_parseInt = parseInt, nv_parseFloat = parseFloat, nv_isNaN = isNaN, nv_isFinite = isFinite, nv_decodeURI = decodeURI, nv_decodeURIComponent = decodeURIComponent, nv_encodeURI = encodeURI, nv_encodeURIComponent = encodeURIComponent;
function $gdc(o,p,r) {
o=wh.rv(o);
if(o===null||o===undefined) return o;
if(typeof o==="string"||typeof o==="boolean"||typeof o==="number") return o;
if(o.constructor===Object){
var copy={};
for(var k in o)
if(Object.prototype.hasOwnProperty.call(o,k))
if(undefined===p) copy[k.substring(3)]=$gdc(o[k],p,r);
else copy[p+k]=$gdc(o[k],p,r);
return copy;
}
if(o.constructor===Array){
var copy=[];
for(var i=0;i<o.length;i++) copy.push($gdc(o[i],p,r));
return copy;
}
if(o.constructor===Date){
var copy=new Date();
copy.setTime(o.getTime());
return copy;
}
if(o.constructor===RegExp){
var f="";
if(o.global) f+="g";
if(o.ignoreCase) f+="i";
if(o.multiline) f+="m";
return (new RegExp(o.source,f));
}
if(r&&typeof o==="function"){
if ( r == 1 ) return $gdc(o(),undefined, 2);
if ( r == 2 ) return o;
}
return null;
}
var nv_JSON={}
nv_JSON.nv_stringify=function(o){
JSON.stringify(o);
return JSON.stringify($gdc(o));
}
nv_JSON.nv_parse=function(o){
if(o===undefined) return undefined;
var t=JSON.parse(o);
return $gdc(t,'nv_');
}

function _af(p, a, r, c){
p.extraAttr = {"t_action": a, "t_rawid": r };
if ( typeof(c) != 'undefined' ) p.extraAttr.t_cid = c;
}

function _ai(i,p,e,me,r,c){var x=_grp(p,e,me);if(x)i.push(x);else{i.push('');_wp(me+':import:'+r+':'+c+': Path `'+p+'` not found from `'+me+'`.')}}
function _grp(p,e,me){if(p[0]!='/'){var mepart=me.split('/');mepart.pop();var ppart=p.split('/');for(var i=0;i<ppart.length;i++){if( ppart[i]=='..')mepart.pop();else if(!ppart[i]||ppart[i]=='.')continue;else mepart.push(ppart[i]);}p=mepart.join('/');}if(me[0]=='.'&&p[0]=='/')p='.'+p;if(e[p])return p;if(e[p+'.wxml'])return p+'.wxml';}
function _gd(p,c,e,d){if(!c)return;if(d[p][c])return d[p][c];for(var x=e[p].i.length-1;x>=0;x--){if(e[p].i[x]&&d[e[p].i[x]][c])return d[e[p].i[x]][c]};for(var x=e[p].ti.length-1;x>=0;x--){var q=_grp(e[p].ti[x],e,p);if(q&&d[q][c])return d[q][c]}var ii=_gapi(e,p);for(var x=0;x<ii.length;x++){if(ii[x]&&d[ii[x]][c])return d[ii[x]][c]}for(var k=e[p].j.length-1;k>=0;k--)if(e[p].j[k]){for(var q=e[e[p].j[k]].ti.length-1;q>=0;q--){var pp=_grp(e[e[p].j[k]].ti[q],e,p);if(pp&&d[pp][c]){return d[pp][c]}}}}
function _gapi(e,p){if(!p)return [];if($gaic[p]){return $gaic[p]};var ret=[],q=[],h=0,t=0,put={},visited={};q.push(p);visited[p]=true;t++;while(h<t){var a=q[h++];for(var i=0;i<e[a].ic.length;i++){var nd=e[a].ic[i];var np=_grp(nd,e,a);if(np&&!visited[np]){visited[np]=true;q.push(np);t++;}}for(var i=0;a!=p&&i<e[a].ti.length;i++){var ni=e[a].ti[i];var nm=_grp(ni,e,a);if(nm&&!put[nm]){put[nm]=true;ret.push(nm);}}}$gaic[p]=ret;return ret;}
var $ixc={};function _ic(p,ent,me,e,s,r,gg){var x=_grp(p,ent,me);ent[me].j.push(x);if(x){if($ixc[x]){_wp('-1:include:-1:-1: `'+p+'` is being included in a loop, will be stop.');return;}$ixc[x]=true;try{ent[x].f(e,s,r,gg)}catch(e){}$ixc[x]=false;}else{_wp(me+':include:-1:-1: Included path `'+p+'` not found from `'+me+'`.')}}
function _w(tn,f,line,c){_wp(f+':template:'+line+':'+c+': Template `'+tn+'` not found.');}function _ev(dom){var changed=false;delete dom.properities;delete dom.n;if(dom.children){do{changed=false;var newch = [];for(var i=0;i<dom.children.length;i++){var ch=dom.children[i];if( ch.tag=='virtual'){changed=true;for(var j=0;ch.children&&j<ch.children.length;j++){newch.push(ch.children[j]);}}else { newch.push(ch); } } dom.children = newch; }while(changed);for(var i=0;i<dom.children.length;i++){_ev(dom.children[i]);}} return dom; }
function _tsd( root )
{
if( root.tag == "wx-wx-scope" ) 
{
root.tag = "virtual";
root.wxCkey = "11";
root['wxScopeData'] = root.attr['wx:scope-data'];
delete root.n;
delete root.raw;
delete root.generics;
delete root.attr;
}
for( var i = 0 ; root.children && i < root.children.length ; i++ )
{
_tsd( root.children[i] );
}
return root;
}

var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx || [];
function gz$gwx_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_1)return __WXML_GLOBAL__.ops_cached.$gwx_1
__WXML_GLOBAL__.ops_cached.$gwx_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[7],[3,'adxtype']],[1,'mobilebanner']])
Z([3,'_bannerTapEvent'])
Z([a,[3,'mtg-banner-warp '],[[7],[3,'position']],[3,' '],[[7],[3,'fixedType']],[3,' type'],[[7],[3,'adxtype']]])
Z([[6],[[7],[3,'app']],[3,'id']])
Z([[2,'!'],[[7],[3,'isShow']]])
Z([[2,'=='],[[7],[3,'closeable']],[1,'true']])
Z([[2,'=='],[[7],[3,'adxtype']],[1,'offerwall']])
Z([[2,'=='],[[7],[3,'adxtype']],[1,'rewardimg']])
Z(z[7])
Z([[8],'mtgLoggerList',[[7],[3,'mtgLoggerList']]])
Z([3,'mtg-logger'])
})(__WXML_GLOBAL__.ops_cached.$gwx_1);return __WXML_GLOBAL__.ops_cached.$gwx_1
}
function gz$gwx_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx_2)return __WXML_GLOBAL__.ops_cached.$gwx_2
__WXML_GLOBAL__.ops_cached.$gwx_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'mtg-logger'])
})(__WXML_GLOBAL__.ops_cached.$gwx_2);return __WXML_GLOBAL__.ops_cached.$gwx_2
}
function gz$gwx_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx_3)return __WXML_GLOBAL__.ops_cached.$gwx_3
__WXML_GLOBAL__.ops_cached.$gwx_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_3);return __WXML_GLOBAL__.ops_cached.$gwx_3
}
function gz$gwx_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx_4)return __WXML_GLOBAL__.ops_cached.$gwx_4
__WXML_GLOBAL__.ops_cached.$gwx_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_4);return __WXML_GLOBAL__.ops_cached.$gwx_4
}
function gz$gwx_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx_5)return __WXML_GLOBAL__.ops_cached.$gwx_5
__WXML_GLOBAL__.ops_cached.$gwx_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'container'])
Z([3,'whiteboard'])
Z([3,'ariIndex'])
Z([3,'i'])
Z([3,'dayair'])
Z([[7],[3,'airdaily']])
Z([[2,'=='],[[7],[3,'actived']],[[6],[[7],[3,'dayair']],[3,'refday']]])
Z([[2,'=='],[[7],[3,'actived']],[[7],[3,'absday']]])
Z([[2,'||'],[[2,'=='],[[7],[3,'actived']],[[7],[3,'absday']]],[[2,'=='],[[7],[3,'actived']],[[2,'+'],[[7],[3,'absday']],[1,1]]]])
Z([[7],[3,'aqiHourly']])
Z([[6],[[7],[3,'weather']],[3,'spread']])
Z([[6],[[7],[3,'typhoonObj']],[3,'adImgShow']])
Z([[7],[3,'authRequired']])
})(__WXML_GLOBAL__.ops_cached.$gwx_5);return __WXML_GLOBAL__.ops_cached.$gwx_5
}
function gz$gwx_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx_6)return __WXML_GLOBAL__.ops_cached.$gwx_6
__WXML_GLOBAL__.ops_cached.$gwx_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_6);return __WXML_GLOBAL__.ops_cached.$gwx_6
}
function gz$gwx_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx_7)return __WXML_GLOBAL__.ops_cached.$gwx_7
__WXML_GLOBAL__.ops_cached.$gwx_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_7);return __WXML_GLOBAL__.ops_cached.$gwx_7
}
function gz$gwx_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx_8)return __WXML_GLOBAL__.ops_cached.$gwx_8
__WXML_GLOBAL__.ops_cached.$gwx_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_8);return __WXML_GLOBAL__.ops_cached.$gwx_8
}
function gz$gwx_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx_9)return __WXML_GLOBAL__.ops_cached.$gwx_9
__WXML_GLOBAL__.ops_cached.$gwx_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_9);return __WXML_GLOBAL__.ops_cached.$gwx_9
}
function gz$gwx_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx_10)return __WXML_GLOBAL__.ops_cached.$gwx_10
__WXML_GLOBAL__.ops_cached.$gwx_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'whiteboard'])
Z([[7],[3,'notice']])
Z([[2,'>'],[[6],[[7],[3,'levely']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx_10);return __WXML_GLOBAL__.ops_cached.$gwx_10
}
function gz$gwx_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx_11)return __WXML_GLOBAL__.ops_cached.$gwx_11
__WXML_GLOBAL__.ops_cached.$gwx_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_11);return __WXML_GLOBAL__.ops_cached.$gwx_11
}
function gz$gwx_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx_12)return __WXML_GLOBAL__.ops_cached.$gwx_12
__WXML_GLOBAL__.ops_cached.$gwx_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_12);return __WXML_GLOBAL__.ops_cached.$gwx_12
}
function gz$gwx_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx_13)return __WXML_GLOBAL__.ops_cached.$gwx_13
__WXML_GLOBAL__.ops_cached.$gwx_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_13);return __WXML_GLOBAL__.ops_cached.$gwx_13
}
function gz$gwx_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx_14)return __WXML_GLOBAL__.ops_cached.$gwx_14
__WXML_GLOBAL__.ops_cached.$gwx_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_14);return __WXML_GLOBAL__.ops_cached.$gwx_14
}
function gz$gwx_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx_15)return __WXML_GLOBAL__.ops_cached.$gwx_15
__WXML_GLOBAL__.ops_cached.$gwx_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'whiteboard'])
Z([[7],[3,'isDayHour']])
Z([[6],[[7],[3,'typhoonObj']],[3,'adImgShow']])
Z(z[3])
Z([[7],[3,'showHourly']])
Z([[6],[[7],[3,'day']],[3,'index']])
})(__WXML_GLOBAL__.ops_cached.$gwx_15);return __WXML_GLOBAL__.ops_cached.$gwx_15
}
function gz$gwx_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx_16)return __WXML_GLOBAL__.ops_cached.$gwx_16
__WXML_GLOBAL__.ops_cached.$gwx_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'whiteboard'])
Z([[6],[[7],[3,'typhoonObj']],[3,'adImgShow']])
Z([3,'idx'])
Z([3,'rows'])
Z([[7],[3,'fourty']])
Z([3,'_'])
Z([3,'idxWeek'])
Z([3,'col'])
Z([[7],[3,'rows']])
Z(z[6])
Z([3,'onTapDay'])
Z([a,[3,'weather frame '],[[2,'?:'],[[6],[[7],[3,'col']],[3,'isEmpty']],[1,'bgc'],[[2,'?:'],[[6],[[7],[3,'col']],[3,'temperature']],[[2,'?:'],[[6],[[7],[3,'col']],[3,'ishint']],[1,'bgt'],[[2,'?:'],[[2,'=='],[[7],[3,'today']],[[6],[[7],[3,'col']],[3,'absday']]],[1,'bgd'],[1,'']]],[1,'bgd']]]])
Z([[6],[[7],[3,'col']],[3,'absday']])
Z([[6],[[7],[3,'col']],[3,'isRainDay']])
Z([a,[3,'box'],[[2,'?:'],[[6],[[7],[3,'col']],[3,'temperature']],[1,''],[1,' nograph']]])
Z([[2,'?:'],[[6],[[6],[[7],[3,'col']],[3,'weather']],[1,0]],[1,true],[[7],[3,'flase']]])
Z([[2,'?:'],[[6],[[6],[[7],[3,'col']],[3,'weather']],[1,1]],[1,true],[[7],[3,'flase']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_16);return __WXML_GLOBAL__.ops_cached.$gwx_16
}
function gz$gwx_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx_17)return __WXML_GLOBAL__.ops_cached.$gwx_17
__WXML_GLOBAL__.ops_cached.$gwx_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([a,[3,'container '],[[2,'?:'],[[7],[3,'isDayHour']],[1,''],[1,'nightboardBg']]])
Z([a,[3,'whiteboard '],[[2,'?:'],[[7],[3,'isDayHour']],[1,''],[1,'skBoard']]])
Z([3,'overflow: hidden;'])
Z([[7],[3,'isDayHour']])
Z([3,'brief brief-alarm'])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'alarms']],[3,'length']],[1,0]],[[2,'<='],[[6],[[7],[3,'alarms']],[3,'length']],[1,2]]])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'alarms']],[3,'length']],[1,0]],[[2,'>'],[[6],[[7],[3,'alarms']],[3,'length']],[1,2]]])
Z([[6],[[7],[3,'typhoonObj']],[3,'newsvideo']])
Z([[6],[[7],[3,'typhoonObj']],[3,'newstop']])
Z([3,'skCaseModel leftFlex '])
Z([[2,'=='],[[7],[3,'isplay']],[1,false]])
Z([[2,'=='],[[7],[3,'isplay']],[1,true]])
Z([3,'index'])
Z([3,'day'])
Z([[7],[3,'daily3']])
Z([3,'daily3'])
Z([3,'onTapDay'])
Z([a,[3,'twoDaysEach '],[[2,'?:'],[[2,'>='],[[6],[[7],[3,'day']],[3,'absday']],[[7],[3,'absday']]],[1,'border-left2'],[1,'']],[3,' '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'day']],[3,'absday']],[[7],[3,'absday']]],[1,'todayCur'],[1,'']]])
Z([[6],[[7],[3,'day']],[3,'absday']])
Z([[2,'>='],[[6],[[7],[3,'day']],[3,'absday']],[[7],[3,'absday']]])
Z([[6],[[7],[3,'typhoonObj']],[3,'tuiguangShow']])
Z([[6],[[7],[3,'observe']],[3,'hasTyphoonActived']])
Z(z[22])
Z(z[22])
Z(z[22])
Z([[7],[3,'showRainfall']])
Z(z[26])
Z(z[26])
Z(z[26])
Z([[2,'&&'],[[2,'&&'],[1,false],[[7],[3,'showAdModel']]],[[6],[[7],[3,'typhoonObj']],[3,'adMinShow']]])
Z([[6],[[7],[3,'typhoonObj']],[3,'adImgShow']])
Z([[2,'!'],[[6],[[7],[3,'typhoonObj']],[3,'adImgShow']]])
Z([3,'hourScroll'])
Z([3,'cont1'])
Z([[7],[3,'scrollNowLeft']])
Z([3,'true'])
Z([3,'hourIndex'])
Z([3,'hour'])
Z([[7],[3,'hourly']])
Z([3,'hourly'])
Z([[2,'=='],[[7],[3,'hourhideIndex']],[[7],[3,'hourIndex']]])
Z([1,false])
Z(z[42])
Z([3,'lifeIndex'])
Z(z[13])
Z([3,'idx'])
Z([[6],[[6],[[7],[3,'observe']],[3,'index']],[3,'list']])
Z([3,'observeIndexList'])
Z([3,'lifeIndex-item'])
Z([[2,'=='],[[6],[[7],[3,'idx']],[3,'shortName']],[1,'洗车']])
Z([[2,'=='],[[6],[[7],[3,'idx']],[3,'shortName']],[1,'过敏']])
Z([[2,'=='],[[6],[[7],[3,'idx']],[3,'shortName']],[1,'感冒']])
Z([[2,'=='],[[6],[[7],[3,'idx']],[3,'shortName']],[1,'污染扩散']])
Z([[2,'=='],[[6],[[7],[3,'idx']],[3,'shortName']],[1,'运动']])
Z([[6],[[7],[3,'huafenObj']],[3,'show']])
Z(z[55])
Z([[6],[[7],[3,'typhoonObj']],[3,'bottomBarShow']])
Z(z[57])
Z(z[57])
Z(z[57])
Z([[7],[3,'addTips']])
Z([[7],[3,'videoControls']])
Z([[2,'&&'],[[6],[[7],[3,'typhoonObj']],[3,'bottomBarShow']],[[7],[3,'videoControls']]])
Z([[7],[3,'authRequired']])
Z([[7],[3,'error']])
})(__WXML_GLOBAL__.ops_cached.$gwx_17);return __WXML_GLOBAL__.ops_cached.$gwx_17
}
function gz$gwx_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx_18)return __WXML_GLOBAL__.ops_cached.$gwx_18
__WXML_GLOBAL__.ops_cached.$gwx_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'container'])
Z([3,'whiteboard'])
Z([3,'overflow: hidden;'])
Z([3,'brief brief-alarm'])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'alarms']],[3,'length']],[1,0]],[[2,'<='],[[6],[[7],[3,'alarms']],[3,'length']],[1,2]]])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'alarms']],[3,'length']],[1,0]],[[2,'>'],[[6],[[7],[3,'alarms']],[3,'length']],[1,2]]])
Z([[2,'!='],[[6],[[6],[[7],[3,'observe']],[3,'air']],[3,'aqi']],[1,'']])
Z([[7],[3,'showRainfall']])
Z(z[2])
Z([[7],[3,'showAirQuality']])
Z([3,'now'])
Z([[2,'=='],[[7],[3,'airActived']],[[7],[3,'absday']]])
Z(z[12])
Z([[2,'!'],[[7],[3,'tempArcImage']]])
Z([[6],[[7],[3,'observe']],[3,'hasTyphoonActived']])
Z([3,'onTapTodayLife'])
Z([3,'title-lr'])
Z([[2,'!'],[[7],[3,'isDaytime']]])
Z([[2,'||'],[[7],[3,'isDaytime']],[[7],[3,'showTodayLife']]])
Z([3,'onTapTodayMore'])
Z(z[17])
Z(z[18])
Z([[2,'||'],[[7],[3,'isDaytime']],[[7],[3,'showTodayMore']]])
Z([[7],[3,'addTips']])
Z([[7],[3,'authRequired']])
Z([[7],[3,'error']])
})(__WXML_GLOBAL__.ops_cached.$gwx_18);return __WXML_GLOBAL__.ops_cached.$gwx_18
}
function gz$gwx_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx_19)return __WXML_GLOBAL__.ops_cached.$gwx_19
__WXML_GLOBAL__.ops_cached.$gwx_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([[7],[3,'focusInput']])
Z([a,[3,'content '],[[2,'?:'],[[7],[3,'focusInput']],[1,''],[1,'']]])
Z([3,'float:left;'])
Z([[2,'!'],[[7],[3,'search']]])
Z([3,'idx'])
Z([3,'location'])
Z([[7],[3,'locations']])
Z([3,'_'])
Z([[2,'<'],[[7],[3,'idx']],[[2,'-'],[[6],[[7],[3,'locations']],[3,'length']],[1,1]]])
Z(z[5])
Z(z[6])
Z([[7],[3,'searchResult']])
Z([[2,'<'],[[7],[3,'idx']],[[2,'-'],[[6],[[7],[3,'searchResult']],[3,'length']],[1,1]]])
Z([[7],[3,'authRequired']])
})(__WXML_GLOBAL__.ops_cached.$gwx_19);return __WXML_GLOBAL__.ops_cached.$gwx_19
}
function gz$gwx_20(){
if( __WXML_GLOBAL__.ops_cached.$gwx_20)return __WXML_GLOBAL__.ops_cached.$gwx_20
__WXML_GLOBAL__.ops_cached.$gwx_20=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_20);return __WXML_GLOBAL__.ops_cached.$gwx_20
}
function gz$gwx_21(){
if( __WXML_GLOBAL__.ops_cached.$gwx_21)return __WXML_GLOBAL__.ops_cached.$gwx_21
__WXML_GLOBAL__.ops_cached.$gwx_21=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_21);return __WXML_GLOBAL__.ops_cached.$gwx_21
}
function gz$gwx_22(){
if( __WXML_GLOBAL__.ops_cached.$gwx_22)return __WXML_GLOBAL__.ops_cached.$gwx_22
__WXML_GLOBAL__.ops_cached.$gwx_22=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_22);return __WXML_GLOBAL__.ops_cached.$gwx_22
}
function gz$gwx_23(){
if( __WXML_GLOBAL__.ops_cached.$gwx_23)return __WXML_GLOBAL__.ops_cached.$gwx_23
__WXML_GLOBAL__.ops_cached.$gwx_23=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([[7],[3,'showRadarInfo']])
Z([[7],[3,'showPredictInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx_23);return __WXML_GLOBAL__.ops_cached.$gwx_23
}
function gz$gwx_24(){
if( __WXML_GLOBAL__.ops_cached.$gwx_24)return __WXML_GLOBAL__.ops_cached.$gwx_24
__WXML_GLOBAL__.ops_cached.$gwx_24=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_24);return __WXML_GLOBAL__.ops_cached.$gwx_24
}
function gz$gwx_25(){
if( __WXML_GLOBAL__.ops_cached.$gwx_25)return __WXML_GLOBAL__.ops_cached.$gwx_25
__WXML_GLOBAL__.ops_cached.$gwx_25=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_25);return __WXML_GLOBAL__.ops_cached.$gwx_25
}
function gz$gwx_26(){
if( __WXML_GLOBAL__.ops_cached.$gwx_26)return __WXML_GLOBAL__.ops_cached.$gwx_26
__WXML_GLOBAL__.ops_cached.$gwx_26=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_26);return __WXML_GLOBAL__.ops_cached.$gwx_26
}
function gz$gwx_27(){
if( __WXML_GLOBAL__.ops_cached.$gwx_27)return __WXML_GLOBAL__.ops_cached.$gwx_27
__WXML_GLOBAL__.ops_cached.$gwx_27=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_27);return __WXML_GLOBAL__.ops_cached.$gwx_27
}
function gz$gwx_28(){
if( __WXML_GLOBAL__.ops_cached.$gwx_28)return __WXML_GLOBAL__.ops_cached.$gwx_28
__WXML_GLOBAL__.ops_cached.$gwx_28=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container whiteboard'])
Z([[2,'=='],[[7],[3,'currentTab']],[1,0]])
Z([[2,'=='],[[7],[3,'currentTab']],[1,1]])
Z([[2,'=='],[[7],[3,'currentTab']],[1,2]])
Z([[2,'=='],[[7],[3,'currentTab']],[1,3]])
})(__WXML_GLOBAL__.ops_cached.$gwx_28);return __WXML_GLOBAL__.ops_cached.$gwx_28
}
function gz$gwx_29(){
if( __WXML_GLOBAL__.ops_cached.$gwx_29)return __WXML_GLOBAL__.ops_cached.$gwx_29
__WXML_GLOBAL__.ops_cached.$gwx_29=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_29);return __WXML_GLOBAL__.ops_cached.$gwx_29
}
function gz$gwx_30(){
if( __WXML_GLOBAL__.ops_cached.$gwx_30)return __WXML_GLOBAL__.ops_cached.$gwx_30
__WXML_GLOBAL__.ops_cached.$gwx_30=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_30);return __WXML_GLOBAL__.ops_cached.$gwx_30
}
function gz$gwx_31(){
if( __WXML_GLOBAL__.ops_cached.$gwx_31)return __WXML_GLOBAL__.ops_cached.$gwx_31
__WXML_GLOBAL__.ops_cached.$gwx_31=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_31);return __WXML_GLOBAL__.ops_cached.$gwx_31
}
function gz$gwx_32(){
if( __WXML_GLOBAL__.ops_cached.$gwx_32)return __WXML_GLOBAL__.ops_cached.$gwx_32
__WXML_GLOBAL__.ops_cached.$gwx_32=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_32);return __WXML_GLOBAL__.ops_cached.$gwx_32
}
function gz$gwx_33(){
if( __WXML_GLOBAL__.ops_cached.$gwx_33)return __WXML_GLOBAL__.ops_cached.$gwx_33
__WXML_GLOBAL__.ops_cached.$gwx_33=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_33);return __WXML_GLOBAL__.ops_cached.$gwx_33
}
function gz$gwx_34(){
if( __WXML_GLOBAL__.ops_cached.$gwx_34)return __WXML_GLOBAL__.ops_cached.$gwx_34
__WXML_GLOBAL__.ops_cached.$gwx_34=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_34);return __WXML_GLOBAL__.ops_cached.$gwx_34
}
function gz$gwx_35(){
if( __WXML_GLOBAL__.ops_cached.$gwx_35)return __WXML_GLOBAL__.ops_cached.$gwx_35
__WXML_GLOBAL__.ops_cached.$gwx_35=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_35);return __WXML_GLOBAL__.ops_cached.$gwx_35
}
function gz$gwx_36(){
if( __WXML_GLOBAL__.ops_cached.$gwx_36)return __WXML_GLOBAL__.ops_cached.$gwx_36
__WXML_GLOBAL__.ops_cached.$gwx_36=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_36);return __WXML_GLOBAL__.ops_cached.$gwx_36
}
function gz$gwx_37(){
if( __WXML_GLOBAL__.ops_cached.$gwx_37)return __WXML_GLOBAL__.ops_cached.$gwx_37
__WXML_GLOBAL__.ops_cached.$gwx_37=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_37);return __WXML_GLOBAL__.ops_cached.$gwx_37
}
__WXML_GLOBAL__.ops_set.$gwx=z;
__WXML_GLOBAL__.ops_init.$gwx=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./components/mtgadx/mtgadx.wxml','./mtglogger.wxml','./components/mtgadx/mtglogger.wxml','./pages/aboutUs.wxml','./pages/adslotId.wxml','./pages/air.wxml','./pages/air/difference.wxml','./pages/air/explain.wxml','./pages/air/level.wxml','./pages/air/tips.wxml','./pages/alarm.wxml','./pages/birthday/birthday.wxml','./pages/contactUs.wxml','./pages/contentNList.wxml','./pages/contentVList.wxml','./pages/detail.wxml','./pages/fourty.wxml','./pages/index.wxml','./pages/index/index.wxml','./pages/locate.wxml','./pages/more.wxml','./pages/newsvideo/newstop.wxml','./pages/newsvideo/newsvideo.wxml','./pages/rainfall.wxml','./pages/rainfall/level.wxml','./pages/rainfall/radar.wxml','./pages/saveimg.wxml','./pages/tuia/index.wxml','./pages/weathericon/weathericon.wxml','./pages/wind/level.wxml','./pages/zsDetail/fankui.wxml','./pages/zsDetail/ganmao.wxml','./pages/zsDetail/guomin.wxml','./pages/zsDetail/huafen.wxml','./pages/zsDetail/wuran.wxml','./pages/zsDetail/xiche.wxml','./pages/zsDetail/yundong.wxml','./pages/zsDetail/ziwaixian.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_1()
var oB=e_[x[0]].i
var xC=_v()
_(r,xC)
if(_oz(z,0,e,s,gg)){xC.wxVkey=1
var hG=_mz(z,'view',['bindtap',1,'class',1,'data-offerid',2,'hidden',3],[],e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,5,e,s,gg)){oH.wxVkey=1
}
oH.wxXCkey=1
_(xC,hG)
}
var oD=_v()
_(r,oD)
if(_oz(z,6,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(r,fE)
if(_oz(z,7,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(r,cF)
if(_oz(z,8,e,s,gg)){cF.wxVkey=1
}
_ai(oB,x[1],e_,x[0],9,2)
var cI=_v()
_(r,cI)
var oJ=_oz(z,10,e,s,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,9,e,s,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],10,14)
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
d_[x[2]]={}
d_[x[2]]["mtg-logger"]=function(e,s,r,gg){
var z=gz$gwx_2()
var b=x[2]+':mtg-logger'
r.wxVkey=b
gg.f=$gdc(f_["./components/mtgadx/mtglogger.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx_2()
return r
}
e_[x[2]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx_3()
return r
}
e_[x[3]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx_4()
return r
}
e_[x[4]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx_5()
var xQ=_v()
_(r,xQ)
if(_oz(z,0,e,s,gg)){xQ.wxVkey=1
var fS=_n('view')
_rz(z,fS,'class',1,e,s,gg)
var hU=_n('view')
_rz(z,hU,'class',2,e,s,gg)
var oX=_n('view')
_rz(z,oX,'class',3,e,s,gg)
var aZ=_v()
_(oX,aZ)
var t1=function(b3,e2,o4,gg){
var o6=_v()
_(o4,o6)
if(_oz(z,7,b3,e2,gg)){o6.wxVkey=1
}
o6.wxXCkey=1
return o4
}
aZ.wxXCkey=2
_2z(z,6,t1,e,s,gg,aZ,'dayair','i','')
var lY=_v()
_(oX,lY)
if(_oz(z,8,e,s,gg)){lY.wxVkey=1
}
lY.wxXCkey=1
_(hU,oX)
var oV=_v()
_(hU,oV)
if(_oz(z,9,e,s,gg)){oV.wxVkey=1
var f7=_v()
_(oV,f7)
if(_oz(z,10,e,s,gg)){f7.wxVkey=1
}
f7.wxXCkey=1
}
var cW=_v()
_(hU,cW)
if(_oz(z,11,e,s,gg)){cW.wxVkey=1
}
oV.wxXCkey=1
cW.wxXCkey=1
_(fS,hU)
var cT=_v()
_(fS,cT)
if(_oz(z,12,e,s,gg)){cT.wxVkey=1
}
cT.wxXCkey=1
_(xQ,fS)
}
var oR=_v()
_(r,oR)
if(_oz(z,13,e,s,gg)){oR.wxVkey=1
}
xQ.wxXCkey=1
oR.wxXCkey=1
return r
}
e_[x[5]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx_6()
return r
}
e_[x[6]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx_7()
return r
}
e_[x[7]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx_8()
return r
}
e_[x[8]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx_9()
return r
}
e_[x[9]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx_10()
var lCB=_n('view')
_rz(z,lCB,'class',0,e,s,gg)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,1,e,s,gg)){aDB.wxVkey=1
}
var tEB=_v()
_(lCB,tEB)
if(_oz(z,2,e,s,gg)){tEB.wxVkey=1
}
aDB.wxXCkey=1
tEB.wxXCkey=1
_(r,lCB)
return r
}
e_[x[10]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx_11()
return r
}
e_[x[11]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx_12()
return r
}
e_[x[12]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx_13()
return r
}
e_[x[13]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx_14()
return r
}
e_[x[14]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx_15()
var fKB=_v()
_(r,fKB)
if(_oz(z,0,e,s,gg)){fKB.wxVkey=1
var cLB=_n('view')
_rz(z,cLB,'class',1,e,s,gg)
var hMB=_v()
_(cLB,hMB)
if(_oz(z,2,e,s,gg)){hMB.wxVkey=1
}
var oNB=_v()
_(cLB,oNB)
if(_oz(z,3,e,s,gg)){oNB.wxVkey=1
}
var cOB=_v()
_(cLB,cOB)
if(_oz(z,4,e,s,gg)){cOB.wxVkey=1
}
var oPB=_v()
_(cLB,oPB)
if(_oz(z,5,e,s,gg)){oPB.wxVkey=1
}
var lQB=_v()
_(cLB,lQB)
if(_oz(z,6,e,s,gg)){lQB.wxVkey=1
}
hMB.wxXCkey=1
oNB.wxXCkey=1
cOB.wxXCkey=1
oPB.wxXCkey=1
lQB.wxXCkey=1
_(fKB,cLB)
}
fKB.wxXCkey=1
return r
}
e_[x[15]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
var m15=function(e,s,r,gg){
var z=gz$gwx_16()
var tSB=_v()
_(r,tSB)
if(_oz(z,0,e,s,gg)){tSB.wxVkey=1
var eTB=_n('view')
_rz(z,eTB,'class',1,e,s,gg)
var bUB=_v()
_(eTB,bUB)
if(_oz(z,2,e,s,gg)){bUB.wxVkey=1
}
var oVB=_v()
_(eTB,oVB)
var xWB=function(fYB,oXB,cZB,gg){
var o2B=_v()
_(cZB,o2B)
var c3B=function(l5B,o4B,a6B,gg){
var e8B=_mz(z,'view',['bindtap',11,'class',1,'data-absday',2],[],l5B,o4B,gg)
var b9B=_v()
_(e8B,b9B)
if(_oz(z,14,l5B,o4B,gg)){b9B.wxVkey=1
}
var o0B=_n('view')
_rz(z,o0B,'class',15,l5B,o4B,gg)
var xAC=_v()
_(o0B,xAC)
if(_oz(z,16,l5B,o4B,gg)){xAC.wxVkey=1
}
var oBC=_v()
_(o0B,oBC)
if(_oz(z,17,l5B,o4B,gg)){oBC.wxVkey=1
}
xAC.wxXCkey=1
oBC.wxXCkey=1
_(e8B,o0B)
b9B.wxXCkey=1
_(a6B,e8B)
return a6B
}
o2B.wxXCkey=2
_2z(z,9,c3B,fYB,oXB,gg,o2B,'col','idxWeek','_')
return cZB
}
oVB.wxXCkey=2
_2z(z,5,xWB,e,s,gg,oVB,'rows','idx','_')
bUB.wxXCkey=1
_(tSB,eTB)
}
tSB.wxXCkey=1
return r
}
e_[x[16]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
var m16=function(e,s,r,gg){
var z=gz$gwx_17()
var cDC=_v()
_(r,cDC)
if(_oz(z,0,e,s,gg)){cDC.wxVkey=1
var lIC=_n('view')
_rz(z,lIC,'class',1,e,s,gg)
var o2C=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var x3C=_v()
_(o2C,x3C)
if(_oz(z,4,e,s,gg)){x3C.wxVkey=1
}
var c6C=_n('view')
_rz(z,c6C,'class',5,e,s,gg)
var h7C=_v()
_(c6C,h7C)
if(_oz(z,6,e,s,gg)){h7C.wxVkey=1
}
var o8C=_v()
_(c6C,o8C)
if(_oz(z,7,e,s,gg)){o8C.wxVkey=1
}
h7C.wxXCkey=1
o8C.wxXCkey=1
_(o2C,c6C)
var o4C=_v()
_(o2C,o4C)
if(_oz(z,8,e,s,gg)){o4C.wxVkey=1
}
var f5C=_v()
_(o2C,f5C)
if(_oz(z,9,e,s,gg)){f5C.wxVkey=1
}
var c9C=_n('view')
_rz(z,c9C,'class',10,e,s,gg)
var o0C=_v()
_(c9C,o0C)
if(_oz(z,11,e,s,gg)){o0C.wxVkey=1
}
var lAD=_v()
_(c9C,lAD)
if(_oz(z,12,e,s,gg)){lAD.wxVkey=1
}
o0C.wxXCkey=1
lAD.wxXCkey=1
_(o2C,c9C)
var aBD=_v()
_(o2C,aBD)
var tCD=function(bED,eDD,oFD,gg){
var oHD=_mz(z,'view',['bindtap',17,'class',1,'data-absday',2],[],bED,eDD,gg)
var fID=_v()
_(oHD,fID)
if(_oz(z,20,bED,eDD,gg)){fID.wxVkey=1
}
fID.wxXCkey=1
_(oFD,oHD)
return oFD
}
aBD.wxXCkey=2
_2z(z,15,tCD,e,s,gg,aBD,'day','index','daily3')
x3C.wxXCkey=1
o4C.wxXCkey=1
f5C.wxXCkey=1
_(lIC,o2C)
var aJC=_v()
_(lIC,aJC)
if(_oz(z,21,e,s,gg)){aJC.wxVkey=1
}
var tKC=_v()
_(lIC,tKC)
if(_oz(z,22,e,s,gg)){tKC.wxVkey=1
}
var eLC=_v()
_(lIC,eLC)
if(_oz(z,23,e,s,gg)){eLC.wxVkey=1
}
var bMC=_v()
_(lIC,bMC)
if(_oz(z,24,e,s,gg)){bMC.wxVkey=1
}
var oNC=_v()
_(lIC,oNC)
if(_oz(z,25,e,s,gg)){oNC.wxVkey=1
}
var xOC=_v()
_(lIC,xOC)
if(_oz(z,26,e,s,gg)){xOC.wxVkey=1
}
var oPC=_v()
_(lIC,oPC)
if(_oz(z,27,e,s,gg)){oPC.wxVkey=1
}
var fQC=_v()
_(lIC,fQC)
if(_oz(z,28,e,s,gg)){fQC.wxVkey=1
}
var cRC=_v()
_(lIC,cRC)
if(_oz(z,29,e,s,gg)){cRC.wxVkey=1
}
var hSC=_v()
_(lIC,hSC)
if(_oz(z,30,e,s,gg)){hSC.wxVkey=1
}
var oTC=_v()
_(lIC,oTC)
if(_oz(z,31,e,s,gg)){oTC.wxVkey=1
}
var cUC=_v()
_(lIC,cUC)
if(_oz(z,32,e,s,gg)){cUC.wxVkey=1
}
var cJD=_mz(z,'scroll-view',['bindscroll',33,'class',1,'scrollLeft',2,'scrollX',3],[],e,s,gg)
var hKD=_v()
_(cJD,hKD)
var oLD=function(oND,cMD,lOD,gg){
var tQD=_v()
_(lOD,tQD)
if(_oz(z,41,oND,cMD,gg)){tQD.wxVkey=1
}
tQD.wxXCkey=1
return lOD
}
hKD.wxXCkey=2
_2z(z,39,oLD,e,s,gg,hKD,'hour','hourIndex','hourly')
_(lIC,cJD)
var oVC=_v()
_(lIC,oVC)
if(_oz(z,42,e,s,gg)){oVC.wxVkey=1
var eRD=_v()
_(oVC,eRD)
if(_oz(z,43,e,s,gg)){eRD.wxVkey=1
}
eRD.wxXCkey=1
}
var bSD=_n('view')
_rz(z,bSD,'class',44,e,s,gg)
var oVD=_v()
_(bSD,oVD)
var fWD=function(hYD,cXD,oZD,gg){
var o2D=_n('view')
_rz(z,o2D,'class',49,hYD,cXD,gg)
var l3D=_v()
_(o2D,l3D)
if(_oz(z,50,hYD,cXD,gg)){l3D.wxVkey=1
}
var a4D=_v()
_(o2D,a4D)
if(_oz(z,51,hYD,cXD,gg)){a4D.wxVkey=1
}
var t5D=_v()
_(o2D,t5D)
if(_oz(z,52,hYD,cXD,gg)){t5D.wxVkey=1
}
var e6D=_v()
_(o2D,e6D)
if(_oz(z,53,hYD,cXD,gg)){e6D.wxVkey=1
}
var b7D=_v()
_(o2D,b7D)
if(_oz(z,54,hYD,cXD,gg)){b7D.wxVkey=1
}
l3D.wxXCkey=1
a4D.wxXCkey=1
t5D.wxXCkey=1
e6D.wxXCkey=1
b7D.wxXCkey=1
_(oZD,o2D)
return oZD
}
oVD.wxXCkey=2
_2z(z,47,fWD,e,s,gg,oVD,'idx','index','observeIndexList')
var oTD=_v()
_(bSD,oTD)
if(_oz(z,55,e,s,gg)){oTD.wxVkey=1
}
var xUD=_v()
_(bSD,xUD)
if(_oz(z,56,e,s,gg)){xUD.wxVkey=1
}
oTD.wxXCkey=1
xUD.wxXCkey=1
_(lIC,bSD)
var lWC=_v()
_(lIC,lWC)
if(_oz(z,57,e,s,gg)){lWC.wxVkey=1
}
var aXC=_v()
_(lIC,aXC)
if(_oz(z,58,e,s,gg)){aXC.wxVkey=1
}
var tYC=_v()
_(lIC,tYC)
if(_oz(z,59,e,s,gg)){tYC.wxVkey=1
}
var eZC=_v()
_(lIC,eZC)
if(_oz(z,60,e,s,gg)){eZC.wxVkey=1
}
var b1C=_v()
_(lIC,b1C)
if(_oz(z,61,e,s,gg)){b1C.wxVkey=1
}
aJC.wxXCkey=1
tKC.wxXCkey=1
eLC.wxXCkey=1
bMC.wxXCkey=1
oNC.wxXCkey=1
xOC.wxXCkey=1
oPC.wxXCkey=1
fQC.wxXCkey=1
cRC.wxXCkey=1
hSC.wxXCkey=1
oTC.wxXCkey=1
cUC.wxXCkey=1
oVC.wxXCkey=1
lWC.wxXCkey=1
aXC.wxXCkey=1
tYC.wxXCkey=1
eZC.wxXCkey=1
b1C.wxXCkey=1
_(cDC,lIC)
}
var hEC=_v()
_(r,hEC)
if(_oz(z,62,e,s,gg)){hEC.wxVkey=1
}
var oFC=_v()
_(r,oFC)
if(_oz(z,63,e,s,gg)){oFC.wxVkey=1
}
var cGC=_v()
_(r,cGC)
if(_oz(z,64,e,s,gg)){cGC.wxVkey=1
}
var oHC=_v()
_(r,oHC)
if(_oz(z,65,e,s,gg)){oHC.wxVkey=1
}
cDC.wxXCkey=1
hEC.wxXCkey=1
oFC.wxXCkey=1
cGC.wxXCkey=1
oHC.wxXCkey=1
return r
}
e_[x[17]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[18]]={}
var m17=function(e,s,r,gg){
var z=gz$gwx_18()
var x9D=_v()
_(r,x9D)
if(_oz(z,0,e,s,gg)){x9D.wxVkey=1
var cBE=_n('view')
_rz(z,cBE,'class',1,e,s,gg)
var cEE=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var lGE=_n('view')
_rz(z,lGE,'class',4,e,s,gg)
var aHE=_v()
_(lGE,aHE)
if(_oz(z,5,e,s,gg)){aHE.wxVkey=1
}
var tIE=_v()
_(lGE,tIE)
if(_oz(z,6,e,s,gg)){tIE.wxVkey=1
}
aHE.wxXCkey=1
tIE.wxXCkey=1
_(cEE,lGE)
var oFE=_v()
_(cEE,oFE)
if(_oz(z,7,e,s,gg)){oFE.wxVkey=1
}
oFE.wxXCkey=1
_(cBE,cEE)
var hCE=_v()
_(cBE,hCE)
if(_oz(z,8,e,s,gg)){hCE.wxVkey=1
}
var eJE=_n('view')
_rz(z,eJE,'class',9,e,s,gg)
var bKE=_v()
_(eJE,bKE)
if(_oz(z,10,e,s,gg)){bKE.wxVkey=1
var cPE=_n('view')
_rz(z,cPE,'class',11,e,s,gg)
var hQE=_v()
_(cPE,hQE)
if(_oz(z,12,e,s,gg)){hQE.wxVkey=1
}
var oRE=_v()
_(cPE,oRE)
if(_oz(z,13,e,s,gg)){oRE.wxVkey=1
}
hQE.wxXCkey=1
oRE.wxXCkey=1
_(bKE,cPE)
}
var oLE=_v()
_(eJE,oLE)
if(_oz(z,14,e,s,gg)){oLE.wxVkey=1
}
var xME=_v()
_(eJE,xME)
if(_oz(z,15,e,s,gg)){xME.wxVkey=1
}
var cSE=_mz(z,'view',['bindtap',16,'class',1],[],e,s,gg)
var oTE=_v()
_(cSE,oTE)
if(_oz(z,18,e,s,gg)){oTE.wxVkey=1
}
oTE.wxXCkey=1
_(eJE,cSE)
var oNE=_v()
_(eJE,oNE)
if(_oz(z,19,e,s,gg)){oNE.wxVkey=1
}
var lUE=_mz(z,'view',['bindtap',20,'class',1],[],e,s,gg)
var aVE=_v()
_(lUE,aVE)
if(_oz(z,22,e,s,gg)){aVE.wxVkey=1
}
aVE.wxXCkey=1
_(eJE,lUE)
var fOE=_v()
_(eJE,fOE)
if(_oz(z,23,e,s,gg)){fOE.wxVkey=1
}
bKE.wxXCkey=1
oLE.wxXCkey=1
xME.wxXCkey=1
oNE.wxXCkey=1
fOE.wxXCkey=1
_(cBE,eJE)
var oDE=_v()
_(cBE,oDE)
if(_oz(z,24,e,s,gg)){oDE.wxVkey=1
}
hCE.wxXCkey=1
oDE.wxXCkey=1
_(x9D,cBE)
}
var o0D=_v()
_(r,o0D)
if(_oz(z,25,e,s,gg)){o0D.wxVkey=1
}
var fAE=_v()
_(r,fAE)
if(_oz(z,26,e,s,gg)){fAE.wxVkey=1
}
x9D.wxXCkey=1
o0D.wxXCkey=1
fAE.wxXCkey=1
return r
}
e_[x[18]]={f:m17,j:[],i:[],ti:[],ic:[]}
d_[x[19]]={}
var m18=function(e,s,r,gg){
var z=gz$gwx_19()
var eXE=_v()
_(r,eXE)
if(_oz(z,0,e,s,gg)){eXE.wxVkey=1
var oZE=_v()
_(eXE,oZE)
if(_oz(z,1,e,s,gg)){oZE.wxVkey=1
}
var x1E=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var o2E=_v()
_(x1E,o2E)
if(_oz(z,4,e,s,gg)){o2E.wxVkey=1
var f3E=_v()
_(o2E,f3E)
var c4E=function(o6E,h5E,c7E,gg){
var l9E=_v()
_(c7E,l9E)
if(_oz(z,9,o6E,h5E,gg)){l9E.wxVkey=1
}
l9E.wxXCkey=1
return c7E
}
f3E.wxXCkey=2
_2z(z,7,c4E,e,s,gg,f3E,'location','idx','_')
}
else{o2E.wxVkey=2
var a0E=_v()
_(o2E,a0E)
var tAF=function(bCF,eBF,oDF,gg){
var oFF=_v()
_(oDF,oFF)
if(_oz(z,13,bCF,eBF,gg)){oFF.wxVkey=1
}
oFF.wxXCkey=1
return oDF
}
a0E.wxXCkey=2
_2z(z,12,tAF,e,s,gg,a0E,'location','idx','')
}
o2E.wxXCkey=1
_(eXE,x1E)
oZE.wxXCkey=1
}
var bYE=_v()
_(r,bYE)
if(_oz(z,14,e,s,gg)){bYE.wxVkey=1
}
eXE.wxXCkey=1
bYE.wxXCkey=1
return r
}
e_[x[19]]={f:m18,j:[],i:[],ti:[],ic:[]}
d_[x[20]]={}
var m19=function(e,s,r,gg){
var z=gz$gwx_20()
return r
}
e_[x[20]]={f:m19,j:[],i:[],ti:[],ic:[]}
d_[x[21]]={}
var m20=function(e,s,r,gg){
var z=gz$gwx_21()
return r
}
e_[x[21]]={f:m20,j:[],i:[],ti:[],ic:[]}
d_[x[22]]={}
var m21=function(e,s,r,gg){
var z=gz$gwx_22()
return r
}
e_[x[22]]={f:m21,j:[],i:[],ti:[],ic:[]}
d_[x[23]]={}
var m22=function(e,s,r,gg){
var z=gz$gwx_23()
var cKF=_n('view')
_rz(z,cKF,'class',0,e,s,gg)
var oLF=_v()
_(cKF,oLF)
if(_oz(z,1,e,s,gg)){oLF.wxVkey=1
}
var lMF=_v()
_(cKF,lMF)
if(_oz(z,2,e,s,gg)){lMF.wxVkey=1
}
oLF.wxXCkey=1
lMF.wxXCkey=1
_(r,cKF)
return r
}
e_[x[23]]={f:m22,j:[],i:[],ti:[],ic:[]}
d_[x[24]]={}
var m23=function(e,s,r,gg){
var z=gz$gwx_24()
return r
}
e_[x[24]]={f:m23,j:[],i:[],ti:[],ic:[]}
d_[x[25]]={}
var m24=function(e,s,r,gg){
var z=gz$gwx_25()
return r
}
e_[x[25]]={f:m24,j:[],i:[],ti:[],ic:[]}
d_[x[26]]={}
var m25=function(e,s,r,gg){
var z=gz$gwx_26()
return r
}
e_[x[26]]={f:m25,j:[],i:[],ti:[],ic:[]}
d_[x[27]]={}
var m26=function(e,s,r,gg){
var z=gz$gwx_27()
return r
}
e_[x[27]]={f:m26,j:[],i:[],ti:[],ic:[]}
d_[x[28]]={}
var m27=function(e,s,r,gg){
var z=gz$gwx_28()
var xSF=_n('view')
_rz(z,xSF,'class',0,e,s,gg)
var oTF=_v()
_(xSF,oTF)
if(_oz(z,1,e,s,gg)){oTF.wxVkey=1
}
var fUF=_v()
_(xSF,fUF)
if(_oz(z,2,e,s,gg)){fUF.wxVkey=1
}
var cVF=_v()
_(xSF,cVF)
if(_oz(z,3,e,s,gg)){cVF.wxVkey=1
}
var hWF=_v()
_(xSF,hWF)
if(_oz(z,4,e,s,gg)){hWF.wxVkey=1
}
oTF.wxXCkey=1
fUF.wxXCkey=1
cVF.wxXCkey=1
hWF.wxXCkey=1
_(r,xSF)
return r
}
e_[x[28]]={f:m27,j:[],i:[],ti:[],ic:[]}
d_[x[29]]={}
var m28=function(e,s,r,gg){
var z=gz$gwx_29()
return r
}
e_[x[29]]={f:m28,j:[],i:[],ti:[],ic:[]}
d_[x[30]]={}
var m29=function(e,s,r,gg){
var z=gz$gwx_30()
return r
}
e_[x[30]]={f:m29,j:[],i:[],ti:[],ic:[]}
d_[x[31]]={}
var m30=function(e,s,r,gg){
var z=gz$gwx_31()
return r
}
e_[x[31]]={f:m30,j:[],i:[],ti:[],ic:[]}
d_[x[32]]={}
var m31=function(e,s,r,gg){
var z=gz$gwx_32()
return r
}
e_[x[32]]={f:m31,j:[],i:[],ti:[],ic:[]}
d_[x[33]]={}
var m32=function(e,s,r,gg){
var z=gz$gwx_33()
return r
}
e_[x[33]]={f:m32,j:[],i:[],ti:[],ic:[]}
d_[x[34]]={}
var m33=function(e,s,r,gg){
var z=gz$gwx_34()
return r
}
e_[x[34]]={f:m33,j:[],i:[],ti:[],ic:[]}
d_[x[35]]={}
var m34=function(e,s,r,gg){
var z=gz$gwx_35()
return r
}
e_[x[35]]={f:m34,j:[],i:[],ti:[],ic:[]}
d_[x[36]]={}
var m35=function(e,s,r,gg){
var z=gz$gwx_36()
return r
}
e_[x[36]]={f:m35,j:[],i:[],ti:[],ic:[]}
d_[x[37]]={}
var m36=function(e,s,r,gg){
var z=gz$gwx_37()
return r
}
e_[x[37]]={f:m36,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
return root;
}
}
}
	__wxAppCode__['components/mtgadx/mtgadx.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['components/mtgadx/mtgadx.wxml'] = [$gwx, './components/mtgadx/mtgadx.wxml'];else __wxAppCode__['components/mtgadx/mtgadx.wxml'] = $gwx( './components/mtgadx/mtgadx.wxml' );
		__wxAppCode__['pages/aboutUs.json'] = {"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/aboutUs.wxml'] = [$gwx, './pages/aboutUs.wxml'];else __wxAppCode__['pages/aboutUs.wxml'] = $gwx( './pages/aboutUs.wxml' );
		__wxAppCode__['pages/adslotId.json'] = {"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/adslotId.wxml'] = [$gwx, './pages/adslotId.wxml'];else __wxAppCode__['pages/adslotId.wxml'] = $gwx( './pages/adslotId.wxml' );
		__wxAppCode__['pages/air.json'] = {"navigationBarTitleText":"空气质量","usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/air.wxml'] = [$gwx, './pages/air.wxml'];else __wxAppCode__['pages/air.wxml'] = $gwx( './pages/air.wxml' );
		__wxAppCode__['pages/air/difference.json'] = {"navigationBarTitleText":"小知识","usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/air/difference.wxml'] = [$gwx, './pages/air/difference.wxml'];else __wxAppCode__['pages/air/difference.wxml'] = $gwx( './pages/air/difference.wxml' );
		__wxAppCode__['pages/air/explain.json'] = {"navigationBarTitleText":"小知识","usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/air/explain.wxml'] = [$gwx, './pages/air/explain.wxml'];else __wxAppCode__['pages/air/explain.wxml'] = $gwx( './pages/air/explain.wxml' );
		__wxAppCode__['pages/air/level.json'] = {"navigationBarTitleText":"小知识","usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/air/level.wxml'] = [$gwx, './pages/air/level.wxml'];else __wxAppCode__['pages/air/level.wxml'] = $gwx( './pages/air/level.wxml' );
		__wxAppCode__['pages/air/tips.json'] = {"navigationBarTitleText":"小知识","usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/air/tips.wxml'] = [$gwx, './pages/air/tips.wxml'];else __wxAppCode__['pages/air/tips.wxml'] = $gwx( './pages/air/tips.wxml' );
		__wxAppCode__['pages/alarm.json'] = {"navigationBarTitleText":"天气预警","usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/alarm.wxml'] = [$gwx, './pages/alarm.wxml'];else __wxAppCode__['pages/alarm.wxml'] = $gwx( './pages/alarm.wxml' );
		__wxAppCode__['pages/birthday/birthday.json'] = {"navigationBarTitleText":"生日天气","usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/birthday/birthday.wxml'] = [$gwx, './pages/birthday/birthday.wxml'];else __wxAppCode__['pages/birthday/birthday.wxml'] = $gwx( './pages/birthday/birthday.wxml' );
		__wxAppCode__['pages/contactUs.json'] = {"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/contactUs.wxml'] = [$gwx, './pages/contactUs.wxml'];else __wxAppCode__['pages/contactUs.wxml'] = $gwx( './pages/contactUs.wxml' );
		__wxAppCode__['pages/contentNList.json'] = {"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/contentNList.wxml'] = [$gwx, './pages/contentNList.wxml'];else __wxAppCode__['pages/contentNList.wxml'] = $gwx( './pages/contentNList.wxml' );
		__wxAppCode__['pages/contentVList.json'] = {"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/contentVList.wxml'] = [$gwx, './pages/contentVList.wxml'];else __wxAppCode__['pages/contentVList.wxml'] = $gwx( './pages/contentVList.wxml' );
		__wxAppCode__['pages/detail.json'] = {"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/detail.wxml'] = [$gwx, './pages/detail.wxml'];else __wxAppCode__['pages/detail.wxml'] = $gwx( './pages/detail.wxml' );
		__wxAppCode__['pages/fourty.json'] = {"navigationBarTitleText":"未来40天","usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/fourty.wxml'] = [$gwx, './pages/fourty.wxml'];else __wxAppCode__['pages/fourty.wxml'] = $gwx( './pages/fourty.wxml' );
		__wxAppCode__['pages/index.json'] = {"navigationBarTitleText":"中国天气","enablePullDownRefresh":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index.wxml'] = [$gwx, './pages/index.wxml'];else __wxAppCode__['pages/index.wxml'] = $gwx( './pages/index.wxml' );
		__wxAppCode__['pages/index/index.json'] = {"navigationBarTitleText":"中国天气","enablePullDownRefresh":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/index.wxml'] = [$gwx, './pages/index/index.wxml'];else __wxAppCode__['pages/index/index.wxml'] = $gwx( './pages/index/index.wxml' );
		__wxAppCode__['pages/locate.json'] = {"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/locate.wxml'] = [$gwx, './pages/locate.wxml'];else __wxAppCode__['pages/locate.wxml'] = $gwx( './pages/locate.wxml' );
		__wxAppCode__['pages/more.json'] = {"navigationBarTitleText":"更多栏目、小知识","usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/more.wxml'] = [$gwx, './pages/more.wxml'];else __wxAppCode__['pages/more.wxml'] = $gwx( './pages/more.wxml' );
		__wxAppCode__['pages/newsvideo/newstop.json'] = {"navigationBarTitleText":"热点资讯","usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/newsvideo/newstop.wxml'] = [$gwx, './pages/newsvideo/newstop.wxml'];else __wxAppCode__['pages/newsvideo/newstop.wxml'] = $gwx( './pages/newsvideo/newstop.wxml' );
		__wxAppCode__['pages/newsvideo/newsvideo.json'] = {"navigationBarTitleText":"热点资讯","usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/newsvideo/newsvideo.wxml'] = [$gwx, './pages/newsvideo/newsvideo.wxml'];else __wxAppCode__['pages/newsvideo/newsvideo.wxml'] = $gwx( './pages/newsvideo/newsvideo.wxml' );
		__wxAppCode__['pages/rainfall.json'] = {"navigationBarTitleText":"未来2小时降水","usingComponents":{"mtgadx":"../components/mtgadx/mtgadx"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/rainfall.wxml'] = [$gwx, './pages/rainfall.wxml'];else __wxAppCode__['pages/rainfall.wxml'] = $gwx( './pages/rainfall.wxml' );
		__wxAppCode__['pages/rainfall/level.json'] = {"navigationBarTitleText":"小知识","usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/rainfall/level.wxml'] = [$gwx, './pages/rainfall/level.wxml'];else __wxAppCode__['pages/rainfall/level.wxml'] = $gwx( './pages/rainfall/level.wxml' );
		__wxAppCode__['pages/rainfall/radar.json'] = {"navigationBarTitleText":"降水雷达图","disableScroll":false,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/rainfall/radar.wxml'] = [$gwx, './pages/rainfall/radar.wxml'];else __wxAppCode__['pages/rainfall/radar.wxml'] = $gwx( './pages/rainfall/radar.wxml' );
		__wxAppCode__['pages/saveimg.json'] = {"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/saveimg.wxml'] = [$gwx, './pages/saveimg.wxml'];else __wxAppCode__['pages/saveimg.wxml'] = $gwx( './pages/saveimg.wxml' );
		__wxAppCode__['pages/tuia/index.json'] = {"usingComponents":{},"backgroundTextStyle":"light","navigationBarBackgroundColor":"#fff","navigationBarTitleText":"恭喜","navigationBarTextStyle":"black","navigationStyle":"default"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/tuia/index.wxml'] = [$gwx, './pages/tuia/index.wxml'];else __wxAppCode__['pages/tuia/index.wxml'] = $gwx( './pages/tuia/index.wxml' );
		__wxAppCode__['pages/weathericon/weathericon.json'] = {"navigationBarTitleText":"小知识","usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/weathericon/weathericon.wxml'] = [$gwx, './pages/weathericon/weathericon.wxml'];else __wxAppCode__['pages/weathericon/weathericon.wxml'] = $gwx( './pages/weathericon/weathericon.wxml' );
		__wxAppCode__['pages/wind/level.json'] = {"navigationBarTitleText":"小知识","usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/wind/level.wxml'] = [$gwx, './pages/wind/level.wxml'];else __wxAppCode__['pages/wind/level.wxml'] = $gwx( './pages/wind/level.wxml' );
		__wxAppCode__['pages/zsDetail/fankui.json'] = {"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/zsDetail/fankui.wxml'] = [$gwx, './pages/zsDetail/fankui.wxml'];else __wxAppCode__['pages/zsDetail/fankui.wxml'] = $gwx( './pages/zsDetail/fankui.wxml' );
		__wxAppCode__['pages/zsDetail/ganmao.json'] = {"navigationBarTitleText":"感冒指数","usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/zsDetail/ganmao.wxml'] = [$gwx, './pages/zsDetail/ganmao.wxml'];else __wxAppCode__['pages/zsDetail/ganmao.wxml'] = $gwx( './pages/zsDetail/ganmao.wxml' );
		__wxAppCode__['pages/zsDetail/guomin.json'] = {"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/zsDetail/guomin.wxml'] = [$gwx, './pages/zsDetail/guomin.wxml'];else __wxAppCode__['pages/zsDetail/guomin.wxml'] = $gwx( './pages/zsDetail/guomin.wxml' );
		__wxAppCode__['pages/zsDetail/huafen.json'] = {"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/zsDetail/huafen.wxml'] = [$gwx, './pages/zsDetail/huafen.wxml'];else __wxAppCode__['pages/zsDetail/huafen.wxml'] = $gwx( './pages/zsDetail/huafen.wxml' );
		__wxAppCode__['pages/zsDetail/wuran.json'] = {"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/zsDetail/wuran.wxml'] = [$gwx, './pages/zsDetail/wuran.wxml'];else __wxAppCode__['pages/zsDetail/wuran.wxml'] = $gwx( './pages/zsDetail/wuran.wxml' );
		__wxAppCode__['pages/zsDetail/xiche.json'] = {"navigationBarTitleText":"洗车指数","usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/zsDetail/xiche.wxml'] = [$gwx, './pages/zsDetail/xiche.wxml'];else __wxAppCode__['pages/zsDetail/xiche.wxml'] = $gwx( './pages/zsDetail/xiche.wxml' );
		__wxAppCode__['pages/zsDetail/yundong.json'] = {"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/zsDetail/yundong.wxml'] = [$gwx, './pages/zsDetail/yundong.wxml'];else __wxAppCode__['pages/zsDetail/yundong.wxml'] = $gwx( './pages/zsDetail/yundong.wxml' );
		__wxAppCode__['pages/zsDetail/ziwaixian.json'] = {"navigationBarTitleText":"紫外线指数","usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/zsDetail/ziwaixian.wxml'] = [$gwx, './pages/zsDetail/ziwaixian.wxml'];else __wxAppCode__['pages/zsDetail/ziwaixian.wxml'] = $gwx( './pages/zsDetail/ziwaixian.wxml' );
	
	define("@babel/runtime/helpers/arrayLikeToArray.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
function _arrayLikeToArray(r,a){(null==a||a>r.length)&&(a=r.length);for(var e=0,n=new Array(a);e<a;e++)n[e]=r[e];return n}module.exports=_arrayLikeToArray; 
 			}); 
		define("@babel/runtime/helpers/arrayWithHoles.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
function _arrayWithHoles(r){if(Array.isArray(r))return r}module.exports=_arrayWithHoles; 
 			}); 
		define("@babel/runtime/helpers/arrayWithoutHoles.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var arrayLikeToArray=require("./arrayLikeToArray");function _arrayWithoutHoles(r){if(Array.isArray(r))return arrayLikeToArray(r)}module.exports=_arrayWithoutHoles; 
 			}); 
		define("@babel/runtime/helpers/classCallCheck.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
function _classCallCheck(a,l){if(!(a instanceof l))throw new TypeError("Cannot call a class as a function")}module.exports=_classCallCheck; 
 			}); 
		define("@babel/runtime/helpers/createClass.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
function _defineProperties(e,r){for(var t=0;t<r.length;t++){var n=r[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}function _createClass(e,r,t){return r&&_defineProperties(e.prototype,r),t&&_defineProperties(e,t),e}module.exports=_createClass; 
 			}); 
		define("@babel/runtime/helpers/defineProperty.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
function _defineProperty(e,r,n){return r in e?Object.defineProperty(e,r,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[r]=n,e}module.exports=_defineProperty; 
 			}); 
		define("@babel/runtime/helpers/interopRequireDefault.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
function _interopRequireDefault(e){return e&&e.__esModule?e:{default:e}}module.exports=_interopRequireDefault; 
 			}); 
		define("@babel/runtime/helpers/iterableToArray.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
function _iterableToArray(r){if("undefined"!=typeof Symbol&&Symbol.iterator in Object(r))return Array.from(r)}module.exports=_iterableToArray; 
 			}); 
		define("@babel/runtime/helpers/iterableToArrayLimit.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
function _iterableToArrayLimit(r,t){if("undefined"!=typeof Symbol&&Symbol.iterator in Object(r)){var e=[],i=!0,o=!1,l=void 0;try{for(var n,a=r[Symbol.iterator]();!(i=(n=a.next()).done)&&(e.push(n.value),!t||e.length!==t);i=!0);}catch(r){o=!0,l=r}finally{try{i||null==a.return||a.return()}finally{if(o)throw l}}return e}}module.exports=_iterableToArrayLimit; 
 			}); 
		define("@babel/runtime/helpers/nonIterableRest.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
function _nonIterableRest(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}module.exports=_nonIterableRest; 
 			}); 
		define("@babel/runtime/helpers/nonIterableSpread.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
function _nonIterableSpread(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}module.exports=_nonIterableSpread; 
 			}); 
		define("@babel/runtime/helpers/objectSpread2.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var defineProperty=require("./defineProperty");function ownKeys(e,r){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(e);r&&(o=o.filter((function(r){return Object.getOwnPropertyDescriptor(e,r).enumerable}))),t.push.apply(t,o)}return t}function _objectSpread2(e){for(var r=1;r<arguments.length;r++){var t=null!=arguments[r]?arguments[r]:{};r%2?ownKeys(Object(t),!0).forEach((function(r){defineProperty(e,r,t[r])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):ownKeys(Object(t)).forEach((function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(t,r))}))}return e}module.exports=_objectSpread2; 
 			}); 
		define("@babel/runtime/helpers/slicedToArray.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var arrayWithHoles=require("./arrayWithHoles"),iterableToArrayLimit=require("./iterableToArrayLimit"),unsupportedIterableToArray=require("./unsupportedIterableToArray"),nonIterableRest=require("./nonIterableRest");function _slicedToArray(r,e){return arrayWithHoles(r)||iterableToArrayLimit(r,e)||unsupportedIterableToArray(r,e)||nonIterableRest()}module.exports=_slicedToArray; 
 			}); 
		define("@babel/runtime/helpers/toConsumableArray.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var arrayWithoutHoles=require("./arrayWithoutHoles"),iterableToArray=require("./iterableToArray"),unsupportedIterableToArray=require("./unsupportedIterableToArray"),nonIterableSpread=require("./nonIterableSpread");function _toConsumableArray(r){return arrayWithoutHoles(r)||iterableToArray(r)||unsupportedIterableToArray(r)||nonIterableSpread()}module.exports=_toConsumableArray; 
 			}); 
		define("@babel/runtime/helpers/typeof.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
function _typeof(o){return"function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?module.exports=_typeof=function(o){return typeof o}:module.exports=_typeof=function(o){return o&&"function"==typeof Symbol&&o.constructor===Symbol&&o!==Symbol.prototype?"symbol":typeof o},_typeof(o)}module.exports=_typeof; 
 			}); 
		define("@babel/runtime/helpers/unsupportedIterableToArray.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var arrayLikeToArray=require("./arrayLikeToArray");function _unsupportedIterableToArray(r,e){if(r){if("string"==typeof r)return arrayLikeToArray(r,e);var t=Object.prototype.toString.call(r).slice(8,-1);return"Object"===t&&r.constructor&&(t=r.constructor.name),"Map"===t||"Set"===t?Array.from(r):"Arguments"===t||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?arrayLikeToArray(r,e):void 0}}module.exports=_unsupportedIterableToArray; 
 			}); 
		define("components/mtgadx/mtgdata.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";module.exports={navigateToMiniProgramAppIdList:["wx0288a8ba29bfdaf5","wx61b8d7b5db42381d","wxf80ce13e5c5b2b0b","wxb740286dc4f9504e","wx42d64997b0fe3c99","wx34b348b28b933474","wx2a63aa6f58a7e1a2","wx654c4800bddbda4c","wxd1299be1df3b5e67","wxd1874c425e342948","wxbff2457fc591329e","wxca891e29a36402c5"]}; 
 			}); 
		define("components/mtgadx/mtglogger.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../@babel/runtime/helpers/classCallCheck"),e=require("../../@babel/runtime/helpers/createClass"),a=function(){function a(e,s){t(this,a),this.page=e,this.defaultCallback=s||function(){},this.callbacks={},this.imgInfo={},this.page.data.mtgLoggerList=[],this.page._imgOnLoad=this._imgOnLoad.bind(this),this.page._imgOnLoadError=this._imgOnLoadError.bind(this)}return e(a,[{key:"post",value:function(t,e,a){if(wx._mtgsdk.isdebug&&console.log("post:"+t),t){if(1==a){if(this.postSet=this.postSet||{},1==this.postSet[t])return;this.postSet[t]=!0}var s=this.page.data.mtgLoggerList,i=this.imgInfo[t];e&&(this.callbacks[t]=e),i?this._runCallback(null,{src:t,width:i.width,height:i.height}):-1==s.indexOf(t)&&(s.push(t),this.page.setData({mtgLoggerList:s}))}}},{key:"lpImpression",value:function(t){var e="https://analytics.rayjump.com/?ver=v2_1_2&key=5000201&";for(var a in t)e+=a+"="+encodeURIComponent(t[a])+"&";e+="ts="+(new Date).getTime(),this.post(e)}},{key:"lpClick",value:function(t){var e="https://analytics.rayjump.com/?ver=v2_1_2&key=5000202&";for(var a in t)e+=a+"="+encodeURIComponent(t[a])+"&";e+="ts="+(new Date).getTime(),this.post(e)}},{key:"boxPv",value:function(t){var e="https://analytics.rayjump.com/?ver=v2_1_2&key=5000203&";for(var a in t)e+=a+"="+encodeURIComponent(t[a])+"&";e+="ts="+(new Date).getTime(),this.post(e)}},{key:"boxOfferClick",value:function(t){var e="https://analytics.rayjump.com/?ver=v2_1_2&key=5000204&";for(var a in t)e+=a+"="+encodeURIComponent(t[a])+"&";e+="ts="+(new Date).getTime(),this.post(e)}},{key:"sdkImpression",value:function(t){var e="https://analytics.rayjump.com/?ver=v2_1_2&key=5000205&action=impression&";for(var a in t)e+=a+"="+encodeURIComponent(t[a])+"&";e+="ts="+(new Date).getTime(),this.post(e)}},{key:"sdkClick",value:function(t){var e="https://analytics.rayjump.com/?ver=v2_1_2&key=5000206&action=click&";for(var a in t)e+=a+"="+encodeURIComponent(t[a])+"&";e+="ts="+(new Date).getTime(),this.post(e)}},{key:"sdkShowQR",value:function(t){var e="https://analytics.rayjump.com/?ver=v2_1_2&key=5000209&action=showqrcode&";for(var a in t)e+=a+"="+encodeURIComponent(t[a])+"&";e+="ts="+(new Date).getTime(),this.post(e)}},{key:"sdkClose",value:function(t){var e="https://analytics.rayjump.com/?ver=v2_1_2&key=5000207&action=close&";for(var a in t)e+=a+"="+encodeURIComponent(t[a])+"&";e+="ts="+(new Date).getTime(),this.post(e)}},{key:"sdkJumpEnd",value:function(t){var e="https://analytics.rayjump.com/?ver=v2_1_2&key=5000208&action=close&result="+t.result+"&";for(var a in t)e+=a+"="+encodeURIComponent(t[a])+"&";e+="ts="+(new Date).getTime(),this.post(e)}},{key:"_imgOnLoad",value:function(t){var e=t.currentTarget.dataset.src;this._removeFromLoadList(e),this._runCallback("Loading failed",{src:e})}},{key:"_imgOnLoadError",value:function(t){var e=t.currentTarget.dataset.src;this._removeFromLoadList(e),this._runCallback("Loading failed",{src:e})}},{key:"_removeFromLoadList",value:function(t){var e=this.page.data.mtgLoggerList;e.splice(e.indexOf(t),1),this.page.setData({mtgLoggerList:e})}},{key:"_runCallback",value:function(t,e){(this.callbacks[e.src]||this.defaultCallback)(t,e),delete this.callbacks[e.src]}}]),a}();module.exports=a; 
 			}); 
		define("components/mtgadx/mtgoffer.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var a=require("../../@babel/runtime/helpers/typeof"),e=require("./mtgutils"),t=(require("./mtglogger.js"),require("./mtgdata.js"),{config:{units:{},viewLimit:5,maxOffset:10,fcaTime:86400,getpf:1,aqn:1,vcn:3,defaultCarouselInterval:30,plct:3600,ttct:1,pcrn:100},getOffer:function(a){var t=this;if(t.config.plct=e.cache.getStorageSync({key:"mtg_plct"})||3600,"rewardimg"==a.adxtype){var i=a.errorCallback;a.fail=function(e){t.getRtOffer(a,(function(){i(e)}))};var c=a.callback;a.callback=function(e){t.checkDailyPlayCap(a.unitid,e.app.daily_play_cap)?i({code:1038}):(c(e),t.removeCacheOffer([e.app.id],a.unitid))},a.errorCallback=a.fail,t.getCacheOffer(a)}else t.getRtOffer(a,(function(){t.getCacheOffer(a)}))},getRtOffer:function(a,t){var i=this;wx.getNetworkType({success:function(c){wx.getSystemInfo({success:function(n){var r=9;c.networkType.toLowerCase().indexOf("wifi")>=0&&(r=9),c.networkType.toLowerCase().indexOf("4g")>=0&&(r=4),c.networkType.toLowerCase().indexOf("3g")>=0&&(r=3),c.networkType.toLowerCase().indexOf("2g")>=0&&(r=2);var f=n.system.toLowerCase().indexOf("ios")>=0?2:1,o=n.windowWidth>n.windowHeight?2:1,d=a.appid?a.appid:1==f?a.appaid:a.appiid,s=a.unitid?a.unitid:1==f?a.unitaid:a.unitiid,g=a.sign?a.sign:1==f?a.signa:a.signi,l=a.adnum?a.adnum:1,u="offset_key_"+d+s,y="maxOffset_key_"+d+s,p="vcn_key_"+d+s;function h(c){var f=i.getOfferFcIds(s),m={appid:d,sign:g,orientation:o,adnum:l,unitid:s,network:r,type:a.adxtype,imagesize:a.imagesize,model:n.model,offset:c,brand:n.brand,wxversion:n.version,isdebug:a.isdebug,excludeIds:f};m.callback=function(n){var r=0;if(f&&i.removeCacheOffer(JSON.parse(f),s),1==n.data.status){i.config.maxOffset=n.data.data.setting.offset,i.config.vcn=n.data.data.setting.vcn,e.cache.setStorage({key:y,data:i.config.maxOffset}),e.cache.setStorage({key:p,data:i.config.vcn}),i.config.plct=n.data.data.setting.plct;var o=n.data.data.setting.refresh_fq;o="number"==typeof o?o:i.config.defaultCarouselInterval,e.cache.setStorageSync({key:"mtg_plct",data:i.config.plct});for(var d=0,g=n.data.data.ads.length;d<g;d++)n.data.data.ads[d].only_impression_url=n.data.data.only_impression_url,n.data.data.ads[d].carouselInterval=o,n.data.data.ads[d].gif_ctd=n.data.data.setting.gif_ctd,n.data.data.ads[d].daily_play_cap=n.data.data.setting.daily_play_cap;if("native"==a.adxtype){for(var m=0,v=n.data.data.ads.length;m<v;m++)n.data.data.ads[m].only_impression_url=n.data.data.only_impression_url,n.data.data.ads[m].icon_img=n.data.data.setting.icon_img,n.data.data.ads[m].icon_t=n.data.data.setting.icon_t,n.data.data.ads[m].carouselInterval=o;i.handleOfferArray(n.data.data.ads,a),i.saveCacheWallOffer(n.data.data.ads,a.unitid)}else{var k=n.data.data.ads[0];k.carouselInterval=o,i.handleOffer(k,a),i.saveCacheOffer(n.data.data.ads,s,k.id)}c<i.config.maxOffset-l&&(r=c+l)}else 0!=c?h(0):t&&t();e.cache.setStorage({key:u,data:r})},"offerwall"==a.adxtype&&(m.callback=function(c){if(1==c.data.status){i.config.plct=c.data.data.setting.plct;var n=c.data.data.setting.refresh_fq;n="number"==typeof n?n:i.config.defaultCarouselInterval,e.cache.setStorageSync({key:"mtg_plct",data:i.config.plct});for(var r=0,f=c.data.data.ads.length;r<f;r++)c.data.data.ads[r].only_impression_url=c.data.data.only_impression_url,c.data.data.ads[r].icon_img=c.data.data.setting.icon_img,c.data.data.ads[r].icon_t=c.data.data.setting.icon_t,c.data.data.ads[r].carouselInterval=n;i.handleOfferArray(c.data.data.ads,a),i.saveCacheWallOffer(c.data.data.ads,a.unitid)}else t&&t()},m.offset=0),t&&(m.fail=t),e.getOffer(m)}function m(){e.cache.getStorage({key:u,success:function(a){h(a.data||0)},fail:function(a){h(0)}}),e.cache.getStorage({key:p,success:function(a){i.config.vcn=a.data||i.config.vcn}})}i.config.units[s]={offerfcKey:"mtgadunitfc"+d+s,offerCacheKey:"mtgadunitcache"+d+s},a.platform=f,e.cache.getStorage({key:y,success:function(a){i.config.maxOffset=a.data||i.config.maxOffset,m()},fail:function(){m()}})}})}})},getCacheOffer:function(a){var t=this,i=a.appid?a.appid:1==platform?a.appaid:a.appiid,c=a.unitid?a.unitid:1==platform?a.unitaid:a.unitiid;a.sign?a.sign:1==platform?a.signa:a.signi;t.config.units[c]={offerfcKey:"mtgadunitfc"+i+c,offerCacheKey:"mtgadunitcache"+i+c},"offerwall"!=a.adxtype&&"native"!=a.adxtype?t.updateCacheOffer(a,(function(i){var n=0,r=0;for(var f in i){var o=i[f],d=o.cacheDate*((t.config.viewLimit-o.viewCount)/t.config.viewLimit);d>n&&(n=d,r=o.data.id)}if(0!=n){var s=i[r].data;i[r].viewCount=i[r].viewCount?i[r].viewCount+1:1,e.cache.setStorage({key:t.config.units[c].offerCacheKey,data:i}),t.handleOffer(s,a)}else a.errorCallback&&a.errorCallback({msg:"no offer"})})):e.cache.getStorage({key:t.config.units[c].offerCacheKey,success:function(e){e.data.length>0&&t.handleOfferArray(t.sortOfferArrayByWeight(c,e.data),a)},fail:function(e){a.errorCallback&&a.errorCallback({msg:"no offer"})}})},sortOfferArrayByWeight:function(a,t){(new Date).getTime();var i=e.cache.getStorageSync({key:this.config.units[a].offerfcKey});return t.sort((function(a,e){return(i[a.id]?i[a.id].fcaArray[i[a.id].fcaArray.length-1]:0)-(i[e.id]?i[e.id].fcaArray[i[e.id].fcaArray.length-1]:0)}))},saveCacheWallOffer:function(a,t){a.length>0&&e.cache.setStorage({key:this.config.units[t].offerCacheKey,data:a})},saveCacheOffer:function(a,t,i){var c=this;if(a.length>0){var n=function(n){var r=n.data,f=(new Date).getTime();a.forEach((function(a){var e=a.id;r[e]?(r[e].data=a,r[e].cacheDate=f):r[e]={data:a,cacheDate:f,viewCount:0},i&&i==e&&(r[e].viewCount=r[e].viewCount+1)}));var o=[];for(var d in r){var s=r[d];f-s.cacheDate>1e3*c.config.plct?delete r[d]:o.push(s)}o.sort((function(a,e){return e.cacheDate-a.cacheDate})),o.length>c.config.vcn&&(o=o.slice(0,c.config.vcn));var g={};o.forEach((function(a){g[a.data.id]=a})),e.cache.setStorage({key:c.config.units[t].offerCacheKey,data:g})};e.cache.getStorage({key:c.config.units[t].offerCacheKey,success:n,fail:function(){n({data:{}})}})}},pushOfferFc:function(a,t,i){var c=this;if(a.length>0){var n=function(n){var r=n.data,f=(new Date).getTime();a.forEach((function(a){var n=a.id,o=a.fca;if(r[n]=r[n]||{fcaArray:[]},r[n].fcaTime=c.config.fcaTime,r[n].fca=o,1==i)r[n].fcaArray.length>0?r[n].fcaArray[r[n].fcaArray.length-1]=f:r[n].fcaArray.push(f);else{for(;r[n].fcaArray.length>o-1&&r[n].fcaArray.length>0;)r[n].fcaArray.shift();r[n].fcaArray.push(f)}e.cache.setStorage({key:c.config.units[t].offerfcKey,data:r})}))};e.cache.getStorage({key:c.config.units[t].offerfcKey,success:n,fail:function(){n({data:{}})}})}},checkDailyPlayCap:function(a,t,i,c){var n="mtgadx_daily_play_cap_"+a,r=e.cache.getStorageSync({key:n}),f=!1,o=Math.floor((new Date).getTime()/864e5);return t=t||r.cap,r&&r.day&&r.day==o?r.day==o&&(r.impression>=t&&(f=!0),r.cap=t):r={day:o,impression:0,cap:t},e.cache.setStorageSync({key:n,data:r}),f?i&&i():c&&c(),f},pushDailyPlayCap:function(a){var t="mtgadx_daily_play_cap_"+a,i=e.cache.getStorageSync({key:t});i.impression=i.impression?i.impression+1:1,e.cache.setStorageSync({key:t,data:i})},getOfferFcIds:function(a){var t=[],i=e.cache.getStorageSync({key:this.config.units[a].offerfcKey}),c=(new Date).getTime();for(var n in i){var r=i[n].fca,f=i[n].fcaTime,o=i[n].fcaArray;o.length>=r&&e.dateDiff(o[0],c,"second")<f&&t.push(parseInt(n))}return JSON.stringify(t)},removeCacheOffer:function(t,i){var c=e.cache.getStorageSync({key:this.config.units[i].offerCacheKey});"object"!=a(c)&&(c={});for(var n=0,r=t.length;n<r;n++)c[t[n]]&&delete c[t[n]];e.cache.setStorageSync({key:this.config.units[i].offerCacheKey,data:c})},updateCacheOffer:function(a,t){var i=this,c=a.appid?a.appid:1==platform?a.appaid:a.appiid,n=a.unitid?a.unitid:1==platform?a.unitaid:a.unitiid;a.sign?a.sign:1==platform?a.signa:a.signi;i.config.units[n]={offerfcKey:"mtgadunitfc"+c+n,offerCacheKey:"mtgadunitcache"+c+n},e.cache.getStorage({key:i.config.units[n].offerCacheKey,success:function(a){var c=a.data,r=(new Date).getTime(),f={};for(var o in c){var d=c[o];r-d.cacheDate<=1e3*i.config.plct&&(f[o]=d)}e.cache.setStorageSync({key:i.config.units[n].offerCacheKey,data:f}),t(f)},fail:function(e){a.fail&&a.fail({callback:t})}})},handleOffer:function(a,t){var i=e.getTargetByUrl(a.click_url);if(i&&a.ext_img){e.getQueryString(i.wxpath,"wxappid");i.qrcode_url=a.ext_img,t.callback({platform:t.platform,clickMode:1,app:a,target:i,fixedType:"true"==t.fixed?"float":"inherit",isShow:!0,loadedComplete:!0})}},handleOfferArray:function(a,t){for(var i=[],c=0,n=a.length;c<n;c++){var r=a[c],f=e.getTargetByUrl(r.click_url);if(!f)return;e.getQueryString(f.wxpath,"wxappid");f.qrcode_url=r.ext_img,i.push({platform:t.platform,clickMode:1,app:r,target:f,fixedType:"true"==t.fixed?"float":"inherit",isShow:!0,loadedComplete:!0})}i.length>0?t.callback(i):t.errorCallback&&t.errorCallback({msg:"no offer"})}});module.exports=t; 
 			}); 
		define("components/mtgadx/mtgutils.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../@babel/runtime/helpers/defineProperty"),t={getQueryString:function(e,t){for(var a={},n=(-1!=e.indexOf("?")?e.substring(e.indexOf("?")+1,e.length):e).split("&"),r=0;r<n.length;r++)a[n[r].split("=")[0]]=n[r].split("=")[1];return e.indexOf("?"),a[t]},getTargetByUrl:function(e){var t={},a=this.getQueryString(e,"path");if(!a)return null;a=decodeURIComponent(a);var n=this.getQueryString(a,"lpappid");n=n||"wx3a5959588371a3f9";var r=this.getQueryString(a,"wxappid"),i=this.getQueryString(a,"wxpath");return i=i?decodeURIComponent(i):"pages/index/index",r?(i=0==i.indexOf("/")?i:"/"+i,t.wxappid=r,t.wxpath=i,t):null},getOffer:function(t){var a,n=t.appid,r=t.unitid,i=t.sign,o=(t.type,t.imagesize),s=t.model,c=(t.wxversion,t.network),u=t.offset,g=t.brand,d=t.adnum||1,l=t.excludeIds,f="android"==(s=s.toLowerCase().indexOf("iphone")>=0||s.toLowerCase().indexOf("ipad")>=0?"iphone":"android")?1:2,p=(Math.floor(1e3*Math.random()),"https://wx.rayjump.com/openapi/jssdkad");1==t.isdebug&&console.log("request url: "+p),wx.request({url:p,method:"get",dataType:"json",header:{"Content-Type":"json"},data:(a={ver:"v2_1_2",ping_mode:1,app_id:n,only_impression:1,unit_id:r,sign:i,offset:u,platform:f,os_version:"10.0.2",network_type:c,image_size:o,ad_num:d,http_req:2,orientation:t.orientation,model:encodeURIComponent(t.model),brand:g,ncp:"a90a6bffb70d95562baa43cf7fd6bf18"},e(a,"ping_mode",1),e(a,"exclude_ids",l),e(a,"cc","cn"),a),success:function(e){1==t.isdebug&&console.log("respone: "+JSON.stringify(e)),t.callback&&t.callback(e)},fail:function(e){t.fail&&t.fail()}})},dateDiff:function(e,t,a){var n=0,r=t-e>0?1:-1;switch(a){case"second":n=parseInt((e-t)/1e3);break;case"minute":n=parseInt((e-t)/6e4);break;case"hour":n=parseInt((e-t)/36e5);break;case"day":n=parseInt((e-t)/864e5);break;case"week":n=parseInt((e-t)/864e5*7);break;case"month":n=e.getMonth()+1+12*(e.getFullYear()-t.getFullYear())-(t.getMonth()+1);break;case"year":n=e.getFullYear()-t.getFullYear()}return r*Math.abs(n)},getAverageRGB:function(e){wx.downloadFile({url:e.imgUrl,header:{},success:function(t){!function(t,a){var n,r,i,o,s=e.canvasid,c=-4,u={r:0,g:0,b:0},g=0;i=e.imgSize.height,r=e.imgSize.width;var d=wx.createSelectorQuery().in(e.this);setTimeout((function(){d.select("#"+s).boundingClientRect((function(d){var l=wx.createCanvasContext(s,e.this);l.drawImage(t,0,0,r,i,0,0,400,400),l.draw(),setTimeout((function(){try{wx.canvasGetImageData({canvasId:s,x:0,y:0,width:400,height:400,success:function(e){for(n=e.data,o=n.length;(c+=40)<o;)++g,u.r+=n[c],u.g+=n[c+1],u.b+=n[c+2];u.r=~~(u.r/g),u.g=~~(u.g/g),u.b=~~(u.b/g),a(u)},fail:function(e){a({r:0,g:0,b:0})}},e.this)}catch(e){a({r:0,g:0,b:0})}}),50)})).exec()}),50)}(t.tempFilePath,(function(t){e.success&&e.success(t)}))},fail:function(t){e.error&&e.error(null)},complete:function(e){}})},cache:{virtualStorage:{},storageKey:"mtgadx_",setStorage:function(e){wx.setStorage({key:this.storageKey+e.key,data:e.data})},setStorageSync:function(e){wx.setStorageSync(this.storageKey+e.key,e.data)},getStorage:function(e){var t={key:this.storageKey+e.key};e.success&&(t.success=e.success),e.fail&&(t.fail=e.fail),wx.getStorage(t)},getStorageSync:function(e){return wx.getStorageSync(this.storageKey+e.key)}}};module.exports=t; 
 			}); 
		define("data/alarms.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";module.exports={"01":[{undefine:!0},{description:"24小时内可能或已经受热带气旋影响，平均风力达6级以上，或阵风8级以上并可能持续。",notice:"勿高空作业 回港避风 加固门窗"},{description:"24小时内可能或已经受热带气旋影响，平均风力达8级以上，或阵风10级以上并可能持续。",notice:"勿高空作业 加固港口设施 加固门窗 减少外出"},{description:"12小时内可能或已经受热带气旋影响，平均风力达10级以上，或阵风12级以上并可能持续。",notice:"停课停业 回港避风 加固港口设施 加固门窗 勿外出 防山洪 提防风力减弱后骤强"},{description:"6小时内可能或已经受热带气旋影响，平均风力达12级以上，或阵风达14级以上并可能持续。",notice:"停课停业 回港避风 加固港口设施 加固门窗 勿外出 防山洪 提防风力减弱后骤强"}],"02":[{description:"12小时内降雨量将达50毫米以上，或已达50毫米以上且降雨可能持续。",notice:"司机提防路面积水 农田、鱼塘准备排涝"},{description:"6小时内降雨量将达50毫米以上，或已达50毫米以上且降雨可能持续。",notice:"危险路段交通管制 切断危险的室外电源 勿在空旷地户外作业 勿入危房 农田、鱼塘排涝"},{description:"3小时内降雨量将达50毫米以上，或已达50毫米以上且降雨可能持续。",notice:"危险路段交通管制 切断危险的室外电源 勿户外作业,危险地带停课停业 农田、鱼塘排涝 防山洪、滑坡、泥石流"},{description:"3小时内降雨量将达100毫米以上，或已达100毫米以上且降雨可能持续。",notice:"危险路段交通管制 切断危险的室外电源 勿户外作业 停课停业 农田、鱼塘排涝 防山洪、滑坡、泥石流"}],"03":[{description:"12小时内降雪量将达4毫米以上，或者已达4毫米以上且降雪持续。",notice:"防寒防滑 小心驾驶 加固棚架"},{description:"12小时内降雪量将达6毫米以上，或者已达6毫米以上且降雪持续。",notice:"防寒防滑 小心驾驶 加固棚架"},{description:"6小时内降雪量将达10毫米以上，或者已达10毫米以上且降雪持续。",notice:"减少外出 加固棚架 牲畜入栏"},{description:"6小时内降雪量将达15毫米以上，或者已达15毫米以上且降雪持续。",notice:"减少外出 加固棚架 牲畜入栏 必要时停课停业 飞机、火车、高速公路可能暂停"}],"04":[{description:"48小时内最低气温将要下降8°以上，最低气温小于等于4°，陆地平均风力可达5级以上，或已经达到上述情况，并可能持续。",notice:"添衣保暖 热带水产、作物防寒"},{description:"24小时内最低气温将要下降10°以上，最低气温小于等于4°，陆地平均风力可达6级以上，或已经达到上述情况，并可能持续。",notice:"添衣保暖 照顾老、弱、病人士 牲畜、家禽防寒 热带水产、作物防寒"},{description:"24小时内最低气温将要下降12°以上，最低气温小于等于0°，陆地平均风力可达6级以上，或已经达到上述情况，并可能持续。",notice:"添衣保暖 照顾老、弱、病人士 农、牧、水产业防寒"},{description:"24小时内最低气温将要下降16°以上，最低气温小于等于0°，陆地平均风力可达6级以上，或已经达到上述情况，并可能持续。",notice:"添衣保暖 照顾老、弱、病人士 农、牧、水产业防寒"}],"05":[{description:"24小时内可能受大风影响，平均风力可达6级以上，或阵风7级以上；或已经受大风影响，平均风力为6~7级，或者阵风7~8级，并可能持续。",notice:"关门窗 加固围板、棚架 回港避风 避免骑自行车 勿在广告牌下停留"},{description:"12小时内可能受大风影响，平均风力可达8级以上，或阵风9级以上；或已经受大风影响，平均风力为8~9级，或者阵风9~10级，并可能持续。",notice:"避免外出 切断危险的室外电源 勿高空作业 回港避风，加固港口设施"},{description:"6小时内可能受大风影响，平均风力可达10级以上，或阵风11级以上；或已经受大风影响，平均风力为10~11级，或者阵风11~12级，并可能持续。",notice:"酌情停课停业 安置室外易受影响物品 回港避风，加固港口设施 切断危险的室外电源"},{description:"6小时内可能受大风影响，平均风力可达12级以上，或阵风13级以上；或已经受大风影响，平均风力为12级以上，或者阵风13级以上，并可能持续。",notice:"避免外出 安置室外易受影响物品 回港避风，加固港口设施 切断危险的室外电源"}],"06":[{undefine:!0},{description:"12小时内可能出现沙尘暴天气（能见度小于1000米），或者已经出现沙尘暴天气并可能持续。",notice:"关门窗 安置室外易受影响物品 密封精密仪器 带口罩 呼吸道疾病患者勿外出"},{description:"6小时内可能出现强沙尘暴天气（能见度小于500米），或者已经出现强沙尘暴天气并可能持续。",notice:"避免骑自行车 停止高空、水上作业 小心驾驶 带口罩"},{description:"6小时内可能出现强沙尘暴天气（能见度小于50米），或者已经出现强沙尘暴天气并可能持续。",notice:"避免外出 学校、幼儿园推迟上、下学至沙尘暴结束 飞机、火车、高速公路可能暂停"}],"07":[{undefine:!0},{description:"连续三天日最高气温将在35°以上。",notice:"避免午后外出 照顾老、弱、病、幼人士"},{description:"24小时内最高气温将升至37°以上。",notice:"避免午后外出 照顾老、弱、病、幼人士"},{description:"24小时内最高气温将升至40°以上。",notice:"避免午后外出 照顾老、弱、病、幼人士"}],"08":[{undefine:!0},{undefine:!0},{description:"预计未来一周综合气象干旱指数达到重旱（气象干旱为25~50年一遇），或者某一县（区）有40%以上的农作物受旱。干旱指标等级划分，以国家标准《气象干旱等级》（GB/T20481-2006）中的综合气象干旱指数为标准。",notice:"限制大量农业灌溉用水 人工增雨"},{description:"预计未来一周综合气象干旱指数达到特旱（气象干旱为50年以上一遇），或者某一县（区）有60%以上的农作物受旱。干旱指标等级划分，以国家标准《气象干旱等级》（GB/T20481-2006）中的综合气象干旱指数为标准。",notice:"限时或限量供应生活用水 缩小或阶段性停止农业灌溉供水 人工增雨"}],"09":[{undefine:!0},{description:"6小时内可能发生雷电活动，可能会造成雷电灾害事故。",notice:"避免户外活动"},{description:"2小时内发生雷电活动的可能性很大，或者已经受雷电活动影响，且可能持续，出现雷电灾害事故的可能性比较大。 ",notice:"避免户外活动 关门窗 躲入汽车内 切断危险电源 远离树木、电杆、塔吊 在空旷地不要打伞 避免把农具、羽毛球拍等扛在肩上"},{description:"2小时内发生雷电活动的可能性非常大，或者已经有强烈的雷电活动发生，且可能持续，出现雷电灾害事故的可能性非常大。",notice:"避免户外活动 关门窗 躲入汽车内 勿接触水管、铁丝网、金属门窗、建筑物外墙 远离电线等带电设备 避免使用老旧的电视、电话等电器"}],10:[{undefine:!0},{undefine:!0},{description:"6小时内可能出现冰雹天气，并可能造成雹灾。",notice:"人、牲畜避免暴露于户外 保护汽车外壳"},{description:"2小时内出现冰雹可能性极大，并可能造成重雹灾。",notice:"人、牲畜避免暴露于户外 保护汽车外壳"}],11:[{description:"48小时内地面最低温度将要下降到0°以下，对农业将产生影响，或已经达到上述情况，并可能持续。",notice:"农作物、花卉、瓜果、林业育种需防护"},{description:"24小时内地面最低温度将要下降到零下3°以下，对农业将产生严重影响，或已经达到上述情况，并可能持续。",notice:"对农作物、林业育种需田间灌溉 蔬菜、花卉、瓜果需覆盖、喷洒防冻液"},{description:"24小时内地面最低温度将要下降到零下5°以下，对农业将产生严重影响，或已经达到上述情况，并将持续。",notice:"农作物、花卉、瓜果、林业育种需积极防护"},{undefine:!0}],12:[{undefine:!0},{description:"12小时内可能出现能见度小于500米的雾，或者已经出现能见度小于500米、大于等于200米的雾并将持续。",notice:"小心驾驶"},{description:"6小时内可能出现能见度小于200米的雾，或者已经出现能见度小于200米、大于等于50米的雾并将持续。",notice:"严格控制车速 减少户外活动"},{description:"2小时内可能出现能见度小于50米的雾，或者已经出现能见度小于50米的雾并将持续。",notice:"避免外出 飞机、高速公路、轮渡可能暂停 车辆尽快进入安全区域停靠"}],13:[{undefine:!0},{description:"12小时内可能出现能见度小于3000米的霾，或者已经出现能见度小于3000米的霾且可能持续。",notice:"小心驾驶 带口罩 呼吸道疾病患者减少外出"},{description:"6小时内可能出现能见度小于2000米的霾，或者已经出现能见度小于2000米的霾且可能持续。",notice:"小心驾驶 带口罩 减少外出 呼吸道疾病患者避免外出"},{undefine:!0}],14:[{undefine:!0},{description:"当路表温度低于0°，出现降水，12小时内可能出现对交通有影响的道路结冰。",notice:"小心驾驶 避免骑自行车 注意防滑"},{description:"当路表温度低于0°，出现降水，6小时内可能出现对交通有较大影响的道路结冰。",notice:"慢速行驶 避免骑自行车 注意防滑"},{description:"当路表温度低于0°，出现降水，2小时内可能出现或者已经出现对交通有很大影响的道路结冰。",notice:"部分路段可能关闭 避免外出"}],name:{"01":"台风","02":"暴雨","03":"暴雪","04":"寒潮","05":"大风","06":"沙尘暴","07":"高温","08":"干旱","09":"雷电",10:"冰雹",11:"霜冻",12:"大雾",13:"霾",14:"道路结冰"},color:["蓝色","黄色","橙色","红色"],colorCode:["b","y","o","r"],level:["一般","较重","严重","特别严重"],indices:["01","02","03","04"],levelCode:["4","3","2","1"]}; 
 			}); 
		define("share/graph.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../utils/util.js"),t=getApp(),l=["#d8d8d8","#727272","rgba(229,229,229,0.7)","#f6f6f6","#ccc","#8e8e8e","#f2f2f2"],n=[0,50,100,150,200,300,500],a=[["#ebf7e7","#51c116","#043300"],["#f7f2da","#e2b700","#333203"],["#f9ece4","#fd7e23","#3f2304"],["#f9e4e4","#ea3d56","#5e160e"],["#fce8ed","#97084c","#60071e"],["#f9eaf0","#7d0425","#720c35"]];function o(e){return e*t.rpxRatio}function r(e){for(var t=i(e),a=e/500*360,o=[],r=0,f=n[0]/500*360,x=1;x<n.length;x++)r=n[x]/500*360,a>f&&a<=r?(o.push({s:f,e:a,c:t[1]}),o.push({s:a,e:r,c:l[0]})):r<=a?o.push({s:f,e:r,c:t[1]}):r>=a&&o.push({s:f,e:r,c:l[0]}),f=r+1;return o[0].s+=.5,o[o.length-1].e-=.5,o}function i(e){var t,l;return e=parseInt(e),(t=[].concat(n)).push(e),l=(t=t.sort((function(e,t){return e-t}))).indexOf(e)-1,a[l]}function f(e){return Math.PI*((90+e)/180)}var x=0;module.exports={px:o,toColor:i,segmentalize:r,radian:f,maxSegment:function(e){Math.min.apply(null,e);var t=Math.max.apply(null,e),l=[].concat(n);return l.push(t),l.sort((function(e,t){return e-t})),Math.max(2,l.indexOf(t))},roundRect:function(e,t,l,n,a,o){if(void 0===o&&(o=5),"number"==typeof o)o={tl:o,tr:o,br:o,bl:o};else{var r={tl:0,tr:0,br:0,bl:0};for(var i in r)o[i]=o[i]||r[i]}e.moveTo(t+o.tl,l),e.lineTo(t+n-o.tr,l),e.quadraticCurveTo(t+n,l,t+n,l+o.tr),e.lineTo(t+n,l+a-o.br),e.quadraticCurveTo(t+n,l+a,t+n-o.br,l+a),e.lineTo(t+o.bl,l+a),e.quadraticCurveTo(t,l+a,t,l+a-o.bl),e.lineTo(t,l+o.tl),e.quadraticCurveTo(t,l,t+o.tl,l),e.closePath()},drawCanvasIntoImage:function(e,t,l,n){return new Promise((function(a,o){!function e(t,l,n,a,o,r){setTimeout((function(){wx.canvasToTempFilePath({canvasId:t,x:0,y:0,width:n,height:a,success:function(e){x=0,console.log("saving snapshot:",e.tempFilePath),o(e.tempFilePath)},fail:function(i){++x>50?(console.log(i,"trying",x,"times"),r(i),x=0):e(t,l,n,a,o,r)}},l)}),50)}(e,t,l,n,a,o)}))},drawAQIGraph:function(e,t){var n=i(t.aqi)||["#f2f2f2","#f2f2f2",l[1]],a=o(10),x=o(85),u={x:a+x,y:a+x},h=r(t.aqi);e.fillStyle=n[0],e.beginPath(),e.arc(u.x,u.y,x,0,2*Math.PI,!0),e.fill(),e.fillStyle=l[1],e.textAlign="center",e.setFontSize(o(26)),e.textBaseline="bottom",e.fillText("AQI",u.x,u.y-o(28)),e.fillStyle=n[2],e.setFontSize(o(36)),e.textBaseline="top",e.fillText(t.aqi,u.x,u.y+o(26)),e.textBaseline="middle",e.fillText(t.aqid,u.x,u.y),e.lineWidth=o(2),e.strokeStyle=l[0],e.beginPath(),e.moveTo(u.x,u.y+x),e.lineTo(u.x,u.y+x-o(8)),e.stroke(),e.lineWidth=a,e.lineCap="butt";for(var p=0;p<h.length;p++)e.strokeStyle=h[p].c,e.beginPath(),e.arc(u.x,u.y,x+a/2,f(h[p].s),f(h[p].e)),e.stroke();e.draw()},drawHourlyGraph:function(t,l,n){for(var a=[],r=o(10),i=o(100),f=o(l.length<10&&parseInt(l[0].hour)<8?211:141),x=0;x<l.length;x++)a.push(l[x].temperature);var u=Math.max.apply(null,a),h=Math.min.apply(null,a),p=o(i/Math.max(1,u-h)),s=[];for(x=0;x<a.length;x++)s.push({x:f*(x+.5),y:r+(i-(a[x]-h)*p)});t.strokeStyle="#ffceb3",t.lineWidth=o(4),t.fillStyle="#000",t.setFontSize(o(28)),t.textBaseline="bottom",t.textAlign="center",t.beginPath(),t.moveTo(s[0].x,s[0].y),t.fillText(a[0]+"°",s[0].x+o(4),s[0].y-o(5));var c=null;for(x=1;x<s.length;x++)c=e.ctrlPoint(s,x-1,.01,.01),t.bezierCurveTo(c.pa.x,c.pa.y,c.pb.x,c.pb.y,s[x].x,s[x].y),t.fillText(a[x]+"°",s[x].x,s[x].y-o(5));t.stroke(),t.draw(),n&&n()},drawTwoDayGraph:function(t,l){for(var n=[l[0].temperature[1]],a=o(50),r=o(30),i=o(32),f=o(-58),x=o(216),u=o(128),h=o(80),p=new Date,s=60*p.getHours()+p.getMinutes(),c=0;c<l.length;c++)n.push(l[c].temperature[0],l[c].temperature[1]);n.pop();var y=Math.max.apply(null,n),m=Math.min.apply(null,n),T=h/Math.max(1,y-m),v=[],b=0;for(c=0;c<n.length;c++)v.push({x:f+x/2*c,y:h-(n[c]-m)*T});var g=u+x/1440*s,d=o(4);t.fillStyle="#ccc",t.beginPath(),t.rect(u,b,x,d),t.moveTo(g-o(16),b),t.lineTo(g+o(16),b),t.lineTo(g,d+o(12)),t.lineTo(g-o(16),b),t.closePath(),t.fill(),b+=a,t.fillStyle="#000",t.setFontSize(i),t.fontWeight=600,t.textBaseline="top",t.textAlign="center",t.fillText("今天",u+x/2,b-o(4)),t.fillText("明天",u+x/2+x,b-o(4));var S=u+x/2+x;t.strokeStyle="#ccc",t.lineWidth=o(4),t.beginPath(),t.moveTo(S+o(44),b+o(4)),t.lineTo(S+o(54),b+o(14)),t.lineTo(S+o(44),b+o(24)),t.stroke();var P=b+i+r+i+h+r+i;t.strokeStyle="#ccc",t.lineWidth=o(1),t.beginPath(),t.moveTo(u,b),t.lineTo(u,P),t.moveTo(u+x,b),t.lineTo(u+x,P),t.moveTo(u+2*x,b),t.lineTo(u+2*x,P),t.stroke(),b+=i+r,t.strokeStyle="#ffceb3",t.lineWidth=o(4),t.fillStyle="#000",t.textBaseline="bottom",t.textAlign="center",b+=i,t.beginPath(),t.moveTo(v[0].x,b+v[0].y);var M=null;for(c=1;c<v.length;c++)M=e.ctrlPoint(v,c-1),t.bezierCurveTo(M.pa.x,b+M.pa.y,M.pb.x,b+M.pb.y,v[c].x,b+v[c].y),t.fillText(n[c]+"°",v[c].x+o(6),b+v[c].y-(c%2==0?o(4):0));b+=2*r+h,t.fillStyle="#000",t.fontWeight=300,t.textBaseline="bottom",t.textAlign="center",t.fillText(l[1].weatherText,u+x/2,b),t.fillText(l[2].weatherText,u+x/2+x,b),t.stroke(),t.draw()},drawDay:function(t,l){for(var n=[],a=o(-168),r=o(100),i=o(50),f=0,x=0;x<l.length;x++)n.push(l[x].temperature[0],l[x].temperature[1]);n.pop();var u=Math.max.apply(null,n),h=Math.min.apply(null,n),p=r/Math.max(1,u-h),s=o(252),c=[];for(x=0;x<n.length;x++)c.push({x:a+s*x,y:r-(n[x]-h)*p});var y=f+i+r+0+o(4);t.strokeStyle="#ccc",t.lineWidth=o(1),t.beginPath(),t.moveTo(o(1),f),t.lineTo(o(1),y),t.moveTo(o(1)+2*s,f),t.lineTo(o(1)+2*s,y),t.stroke(),t.strokeStyle="#ffceb3",t.lineWidth=o(4),t.fillStyle="#000",t.setFontSize(i),t.textBaseline="bottom",t.textAlign="center",f+=i,t.beginPath(),t.moveTo(c[0].x,f+c[0].y);var m=null;for(x=1;x<c.length;x++)m=e.ctrlPoint(c,x-1),t.bezierCurveTo(m.pa.x,f+m.pa.y,m.pb.x,f+m.pb.y,c[x].x,f+c[x].y),t.fillText(n[x]+"°",c[x].x-o(10),f+c[x].y);t.stroke(),t.draw()},drawFiveDays:function(t,l){for(var n=[],a=o(-90),r=o(100),i=0,f=o(32),x=0;x<l.length;x++)n.push(l[x].temperature[0],l[x].temperature[1]);n.pop();var u=Math.max.apply(null,n),h=Math.min.apply(null,n),p=Math.min(r/Math.max(1,u-h)),s=[];for(x=0;x<n.length;x++)s.push({x:a+o(75)*(x+.5),y:r-(n[x]-h)*p});t.strokeStyle="#ffceb3",t.lineWidth=o(4),t.fillStyle="#000",t.setFontSize(f),t.textBaseline="bottom",t.textAlign="center",i+=f,t.beginPath(),t.moveTo(s[0].x,i+s[0].y),t.fillText(n[0]+"°",s[0].x,i+s[0].y);var c=null;for(x=1;x<s.length;x++)c=e.ctrlPoint(s,x-1),t.bezierCurveTo(c.pa.x,i+c.pa.y,c.pb.x,i+c.pb.y,s[x].x,i+s[x].y),t.textBaseline=x%2==0?"bottom":"top",t.fillText(n[x]+"°",s[x].x+(x%2!=0?o(14):0),i+s[x].y);t.stroke(),t.draw()},drawTemps:function(t,l){for(var n=[],a=o(-64),r=o(100),i=0,f=o(28),x=0;x<l.length;x++)n.push(l[x]);var u=Math.max.apply(null,n),h=Math.min.apply(null,n),p=r/Math.max(1,u-h),s=[];for(x=0;x<n.length;x++)s.push({x:a+o(54)*(x+.5),y:r-(n[x]-h)*p});t.strokeStyle="#ffceb3",t.lineWidth=o(4),t.fillStyle="#000",t.setFontSize(f),t.textBaseline="bottom",t.textAlign="center",i+=f+o(6),t.beginPath(),t.moveTo(s[0].x,i+s[0].y),t.fillText(n[0]+"°",s[0].x,i+s[0].y);var c=null;for(x=1;x<s.length;x++)c=e.ctrlPoint(s,x-1),t.bezierCurveTo(c.pa.x,i+c.pa.y,c.pb.x,i+c.pb.y,s[x].x,i+s[x].y),t.textBaseline=x%2==0?"bottom":"top",t.fillText(n[x]+"°",s[x].x+(x%2!=0?o(14):0),i+s[x].y);t.stroke(),t.draw()}}; 
 			}); 
		define("utils/cache.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e={},o={},n=-1;function c(c,i,t,u){console.log("downloading: ",t,u),wx.downloadFile({url:u,success:function(a){200==a.statusCode?(console.log("cache image to:",a.tempFilePath),e[u]=a.tempFilePath,o[u]=1,c({id:t,file:e[u]}),n>-1&&clearTimeout(n),n=setTimeout((function(){l(),n=-1}),1e3)):i(null)},fail:function(e){i(null)}})}function i(e,o){wx.getFileInfo({filePath:e,success:function(e){o(!0)},fail:function(e){console.log("er:",e),o(!1)}})}function l(){var o=[];for(var n in e)o.push({url:n,file:e[n]});wx.setStorage({key:"_cache_images",data:o,success:function(e){console.log("update file cache success.")},fail:function(e){console.error("update file cache failed",e)}})}module.exports={localized:function(n,l){return new Promise((function(t,u){e[l]?i(e[l],(function(i){if(i)return o[l]=1,void t({id:n,file:e[l]});delete e[l],c(t,u,n,l)})):c(t,u,n,l)}))},load:function(){wx.getStorage({key:"_cache_images",success:function(o){console.log("load image cache success"),o.data.map((function(o){i(o.file,(function(n){n&&(e[o.url]=o.file)}))})),setTimeout((function(){l()}),1e3)},fail:function(e){console.log("load image cache failed",e)}})},purge:function(){for(var n in e)o[n]||delete e[n];l()}}; 
 			}); 
		define("utils/data.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t="https://mpv2.weather.com.cn/v2";module.exports={byCoordinate:function(n,e){return new Promise((function(o,c){wx.request({url:"".concat(t,"/?lat=").concat(n,"&lng=").concat(e),header:{"content-type":"application/json"},success:function(t){200==t.statusCode?o(t.data):c(new Error("internal error."+t.statusCode))},fail:function(t){c(t)}})}))},byStation:function(n){return new Promise((function(e,o){wx.request({url:"".concat(t,"/?station=").concat(n.id,"&city=").concat(n.city,"&province=").concat(n.province,"&district=").concat(n.district),header:{"content-type":"application/json"},success:function(t){200==t.statusCode?e(t.data):o(new Error("internal error."+t.statusCode))},fail:function(t){o(t)}})}))},geodecode:function(t,n){return new Promise((function(e,o){wx.request({url:"https://mpv2.weather.com.cn/loc?lat=".concat(t,"&lng=").concat(n),header:{"content-type":"application/json"},success:function(c){if(200==c.statusCode){var r=c.data.location,i={lat:t,lng:n,name:r.street||r.district,city:r.city,province:r.province,district:r.district};e(i)}else console.error(c),o(new Error("status not zero"))},fail:function(t){console.error(t),o(t)}})}))},geoseggest:function(t){return new Promise((function(n,e){wx.request({url:"https://miniprogram.weather.com.cn/test/api/city?cityname="+t,header:{"content-type":"application/json"},success:function(t){n(t.data)},fail:function(t){e(t)}})}))},nationAQI:function(){return new Promise((function(n,e){console.log("request aqi"),wx.request({url:"".concat(t,"/aqi"),header:{"content-type":"application/json"},success:function(t){200==t.statusCode?n(t.data):e(new Error("internal error."+t.statusCode))},fail:function(t){e(t)}})}))}}; 
 			}); 
		define("utils/geo.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";function t(t,a){return a<72.004||a>137.8347||t<.8293||t>55.8271}function a(a,n){var i=.006693421622965943,r=6378245,u=3.141592653589793;if(t(a,n))a,n;else{var e=function(t,a){var n=3.141592653589793,i=2*t-100+3*a+.2*a*a+.1*t*a+.2*Math.sqrt(Math.abs(t));return i+=2*(20*Math.sin(6*t*n)+20*Math.sin(2*t*n))/3,i+=2*(20*Math.sin(a*n)+40*Math.sin(a/3*n))/3,i+=2*(160*Math.sin(a/12*n)+320*Math.sin(a*n/30))/3}(n-105,a-35),o=function(t,a){var n=3.141592653589793,i=300+t+2*a+.1*t*t+.1*t*a+.1*Math.sqrt(Math.abs(t));return i+=2*(20*Math.sin(6*t*n)+20*Math.sin(2*t*n))/3,i+=2*(20*Math.sin(t*n)+40*Math.sin(t/3*n))/3,i+=2*(150*Math.sin(t/12*n)+300*Math.sin(t/30*n))/3}(n-105,a-35),h=a/180*u,M=Math.sin(h);M=1-i*M*M;var s=Math.sqrt(M);a+=e=180*e/(r*(1-i)/(M*s)*u),n+=o=180*o/(r/s*Math.cos(h)*u)}return{latitude:a,longitude:n}}function n(t,a,n){return t.latitude>=Math.min(a.latitude,n.latitude)&&t.latitude<=Math.max(a.latitude,n.latitude)&&t.longitude>=Math.min(a.longitude,n.longitude)&&t.longitude<=Math.max(a.longitude,n.longitude)}module.exports={isLocationOutOfChina:t,transformFromWGSToGCJ:a,transformFromGCJToBaidu:function(t,a){var n=3.141592653589793,i=Math.sqrt(a*a+t*t)+2e-5*Math.sqrt(t*n),r=Math.atan2(t,a)+3e-6*Math.cos(a*n);return{latitude:i*Math.sin(r)+.006,longitude:i*Math.cos(r)+.0065}},transformFromBaiduToGCJ:function(t,a){var n=52.35987755982988,i=a-.0065,r=t-.006,u=Math.sqrt(i*i+r*r)-2e-5*Math.sin(r*n),e=Math.atan2(r,i)-3e-6*Math.cos(i*n);return{latitude:u*Math.sin(e),longitude:u*Math.cos(e)}},transformFromGCJToWGS:function(t,i){for(var r=t-.5,u=t+.5,e=i-.5,o=i+.5,h=1,M=30;;){var s=a(r,e),l=a(r,o),d=a(u,e),c=a((r+u)/2,(e+o)/2);if(h=Math.abs(c.latitude-t)+Math.abs(c.longitude-i),M--<=0||h<=1e-5)return{latitude:(r+u)/2,longitude:(e+o)/2};n({latitude:t,longitude:i},s,c)?(u=(r+u)/2,o=(e+o)/2):n({latitude:t,longitude:i},l,c)?(u=(r+u)/2,e=(e+o)/2):n({latitude:t,longitude:i},d,c)?(r=(r+u)/2,o=(e+o)/2):(r=(r+u)/2,e=(e+o)/2)}},toMercator:function(t){var a={};a.x=t.lng*Math.PI/180*6378137;var n=t.lat*Math.PI/180;return a.y=3189068.5*Math.log((1+Math.sin(n))/(1-Math.sin(n))),a},toLatLng:function(t){var a={};a.lng=t.x/20037508.34*180;var n=t.y/20037508.34*180;return a.lat=180/Math.PI*(2*Math.atan(Math.exp(n*Math.PI/180))-Math.PI/2),a}}; 
 			}); 
		define("utils/md5.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";function n(n,r){var t=(65535&n)+(65535&r);return(n>>16)+(r>>16)+(t>>16)<<16|65535&t}function r(r,t,e,u,o,c){return n((f=n(n(t,r),n(u,c)))<<(i=o)|f>>>32-i,e);var f,i}function t(n,t,e,u,o,c,f){return r(t&e|~t&u,n,t,o,c,f)}function e(n,t,e,u,o,c,f){return r(t&u|e&~u,n,t,o,c,f)}function u(n,t,e,u,o,c,f){return r(t^e^u,n,t,o,c,f)}function o(n,t,e,u,o,c,f){return r(e^(t|~u),n,t,o,c,f)}function c(r,c){r[c>>5]|=128<<c%32,r[14+(c+64>>>9<<4)]=c;var f,i,a,h,l,d=1732584193,g=-271733879,v=-1732584194,s=271733878;for(f=0;f<r.length;f+=16)i=d,a=g,h=v,l=s,d=t(d,g,v,s,r[f],7,-680876936),s=t(s,d,g,v,r[f+1],12,-389564586),v=t(v,s,d,g,r[f+2],17,606105819),g=t(g,v,s,d,r[f+3],22,-1044525330),d=t(d,g,v,s,r[f+4],7,-176418897),s=t(s,d,g,v,r[f+5],12,1200080426),v=t(v,s,d,g,r[f+6],17,-1473231341),g=t(g,v,s,d,r[f+7],22,-45705983),d=t(d,g,v,s,r[f+8],7,1770035416),s=t(s,d,g,v,r[f+9],12,-1958414417),v=t(v,s,d,g,r[f+10],17,-42063),g=t(g,v,s,d,r[f+11],22,-1990404162),d=t(d,g,v,s,r[f+12],7,1804603682),s=t(s,d,g,v,r[f+13],12,-40341101),v=t(v,s,d,g,r[f+14],17,-1502002290),d=e(d,g=t(g,v,s,d,r[f+15],22,1236535329),v,s,r[f+1],5,-165796510),s=e(s,d,g,v,r[f+6],9,-1069501632),v=e(v,s,d,g,r[f+11],14,643717713),g=e(g,v,s,d,r[f],20,-373897302),d=e(d,g,v,s,r[f+5],5,-701558691),s=e(s,d,g,v,r[f+10],9,38016083),v=e(v,s,d,g,r[f+15],14,-660478335),g=e(g,v,s,d,r[f+4],20,-405537848),d=e(d,g,v,s,r[f+9],5,568446438),s=e(s,d,g,v,r[f+14],9,-1019803690),v=e(v,s,d,g,r[f+3],14,-187363961),g=e(g,v,s,d,r[f+8],20,1163531501),d=e(d,g,v,s,r[f+13],5,-1444681467),s=e(s,d,g,v,r[f+2],9,-51403784),v=e(v,s,d,g,r[f+7],14,1735328473),d=u(d,g=e(g,v,s,d,r[f+12],20,-1926607734),v,s,r[f+5],4,-378558),s=u(s,d,g,v,r[f+8],11,-2022574463),v=u(v,s,d,g,r[f+11],16,1839030562),g=u(g,v,s,d,r[f+14],23,-35309556),d=u(d,g,v,s,r[f+1],4,-1530992060),s=u(s,d,g,v,r[f+4],11,1272893353),v=u(v,s,d,g,r[f+7],16,-155497632),g=u(g,v,s,d,r[f+10],23,-1094730640),d=u(d,g,v,s,r[f+13],4,681279174),s=u(s,d,g,v,r[f],11,-358537222),v=u(v,s,d,g,r[f+3],16,-722521979),g=u(g,v,s,d,r[f+6],23,76029189),d=u(d,g,v,s,r[f+9],4,-640364487),s=u(s,d,g,v,r[f+12],11,-421815835),v=u(v,s,d,g,r[f+15],16,530742520),d=o(d,g=u(g,v,s,d,r[f+2],23,-995338651),v,s,r[f],6,-198630844),s=o(s,d,g,v,r[f+7],10,1126891415),v=o(v,s,d,g,r[f+14],15,-1416354905),g=o(g,v,s,d,r[f+5],21,-57434055),d=o(d,g,v,s,r[f+12],6,1700485571),s=o(s,d,g,v,r[f+3],10,-1894986606),v=o(v,s,d,g,r[f+10],15,-1051523),g=o(g,v,s,d,r[f+1],21,-2054922799),d=o(d,g,v,s,r[f+8],6,1873313359),s=o(s,d,g,v,r[f+15],10,-30611744),v=o(v,s,d,g,r[f+6],15,-1560198380),g=o(g,v,s,d,r[f+13],21,1309151649),d=o(d,g,v,s,r[f+4],6,-145523070),s=o(s,d,g,v,r[f+11],10,-1120210379),v=o(v,s,d,g,r[f+2],15,718787259),g=o(g,v,s,d,r[f+9],21,-343485551),d=n(d,i),g=n(g,a),v=n(v,h),s=n(s,l);return[d,g,v,s]}function f(n){var r,t="";for(r=0;r<32*n.length;r+=8)t+=String.fromCharCode(n[r>>5]>>>r%32&255);return t}function i(n){var r,t=[];for(t[(n.length>>2)-1]=void 0,r=0;r<t.length;r+=1)t[r]=0;for(r=0;r<8*n.length;r+=8)t[r>>5]|=(255&n.charCodeAt(r/8))<<r%32;return t}function a(n){var r,t,e="";for(t=0;t<n.length;t+=1)r=n.charCodeAt(t),e+="0123456789abcdef".charAt(r>>>4&15)+"0123456789abcdef".charAt(15&r);return e}function h(n){return unescape(encodeURIComponent(n))}function l(n){return function(n){return f(c(i(n),8*n.length))}(h(n))}function d(n,r){return function(n,r){var t,e,u=i(n),o=[],a=[];for(o[15]=a[15]=void 0,u.length>16&&(u=c(u,8*n.length)),t=0;t<16;t+=1)o[t]=909522486^u[t],a[t]=1549556828^u[t];return e=c(o.concat(i(r)),512+8*r.length),f(c(a.concat(e),640))}(h(n),h(r))}Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(n,r,t){if(!r)return t?l(n):a(l(n));if(!t)return a(d(r,n));return d(r,n)}; 
 			}); 
		define("utils/util.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../@babel/runtime/helpers/slicedToArray");function e(t){return(t=t.toString())[1]?t:"0"+t}function n(t){return[t.getMonth()+1,t.getDate()].map(e).join(".")}function r(t){var e=t?t.getTime():(new Date).getTime();return Math.floor(e/36e5)}function a(t){return{x:(t.lng+180)/360*256,y:(1-Math.log(Math.tan(t.lat*Math.PI/180)+1/Math.cos(t.lat*Math.PI/180))/Math.PI)/2*Math.pow(2,0)*256}}module.exports={formatNumber:e,formatTime:function(t){var n=t.getFullYear(),r=t.getMonth()+1,a=t.getDate(),o=t.getHours(),i=t.getMinutes(),u=t.getSeconds();return[n,r,a].map(e).join("/")+" "+[o,i,u].map(e).join(":")},shortDate:n,shortTime:function(t){return[t.getHours(),t.getMinutes()].map(e).join(":")},dateFromString:function(e){var n=e.split(/[ :-]/gi),r=t(n,5),a=r[0],o=r[1],i=r[2],u=r[3],s=r[4];return new Date(a,o-1,i,u,s,0)},toAbsDay:function(t){var e=t?t.getTime():(new Date).getTime();return Math.floor((e+288e5)/864e5)},toAbsHour:r,toAbsMinute:function(t){var e=t?t.getTime():(new Date).getTime();return Math.floor(e/6e4)},beginHourOfDay:function(t){var e=new Date;return t=t||0,e.setMilliseconds(0),e.setSeconds(0),e.setMinutes(0),e.setHours(0),e.setDate(e.getDate()+t),r(e)},absToShortDate:function(t){return n(new Date(864e5*t-288e5))},toPixel:function(t,e,n){var r=a(n),o=a(t);return{x:Math.floor((o.x-r.x)*e),y:Math.floor((o.y-r.y)*e)}},toLatLng:function(t,e,n){var r=a(n),o={};return o.x=t.x/e+r.x,o.y=t.y/e+r.y,function(t){var e=t.x/256*360-180,n=Math.PI-2*Math.PI*t.y/256;return{lat:180/Math.PI*Math.atan(.5*(Math.exp(n)-Math.exp(-n))),lng:e}}(o)},combineText:function(t){var e=t[0],n=t[1];return e==n?e:e+"转"+n},ctrlPoint:function(t,e,n,r){if(n&&r||(n=.15,r=.15),e<1)var a=t[0].x+(t[1].x-t[0].x)*n,o=t[0].y+(t[1].y-t[0].y)*n;else a=t[e].x+(t[e+1].x-t[e-1].x)*n,o=t[e].y+(t[e+1].y-t[e-1].y)*n;if(e>t.length-3)var i=t.length-1,u=t[i].x-(t[i].x-t[i-1].x)*r,s=t[i].y-(t[i].y-t[i-1].y)*r;else u=t[e+1].x-(t[e+2].x-t[e].x)*r,s=t[e+1].y-(t[e+2].y-t[e].y)*r;return{pa:{x:a,y:o},pb:{x:u,y:s}}},extend:function(t){var e={};for(var n in t)e[n]=t[n];return e}}; 
 			}); 
		define("app.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("@babel/runtime/helpers/interopRequireDefault"),o=require("@babel/runtime/helpers/objectSpread2"),e=t(require("utils/md5.js")),a=require("utils/data.js"),n=require("utils/util.js"),i=require("utils/cache.js"),r={uv:"紫外线",carwash:"洗车",allergy:"过敏",cold:"感冒",sport:"运动",spread:"污染扩散"},d={"d00-":"00.svg","n00-":"000.svg","d01-":"01.svg","n01-":"001.svg","d02-,n02-":"02.svg","d03-d04-d07-d19-d21-,n03-n04-n07-n19-n21-":"03-04-07-19-21.svg","d05-,n05-":"05.svg","d06-,n06-":"06.svg","d08-d22-d301-,n08-n22-n301-":"08-22-301.svg","d09-d10-d11-d12-d23-d24-d25-,n09-n10-n11-n12-n23-n24-n25-":"09-10-11-12-23-24-25.svg","d13-d14-d26-,n13-n14-n26-":"13-14-26.svg","d15-d27-d302-,n15-n27-n302-":"15-27-302.svg","d16-d17-d28-,n16-n17-n28-":"16-17-28.svg","d18-d32-d49-d57-d58-,n18-n32-n49-n57-n58-":"18-32-49-57-58.svg","d20-d29-d30-d31-,n20-n29-n30-n31-":"20-29-30-31.svg","d53-d54-d55-d56-,n53-n54-n55-n56-":"53-54-55-56.svg"},s=null;function l(t){for(var o in d)if(o.indexOf(t+"-")>-1)return d[o];return""}function c(t){var o=t.match(/(\d{1,2})月(\d{1,2})日/gi);if(!o)return[];for(var e=[],a=0;a<o.length;a++){var i=o[a].match(/(\d{1,2})月(\d{1,2})日/i),r=parseInt(i[1])-1,d=parseInt(i[2]),s=new Date;r<s.getMonth()&&s.setFullYear(s.getFullYear()+1),s.setMonth(r,d),e.push(n.toAbsDay(s))}return e}App({onLaunch:function(){(s=this).cache=i,s.video={},s.typhoonObj={},s.isIos=!1,s.isDayHour=!0,i.load();var t=new Date;(t.getHours()>=18||t.getHours()<6)&&(s.isDayHour=!0),wx.getSystemInfo({success:function(t){"ios"==t.platform?s.isIos=!0:s.isIos=!1}}),wx.getSystemInfo({success:function(t){s.model=t.model,s.android=t.system.toLowerCase().indexOf("android")>-1,s.windowWidth=t.windowWidth,s.rpxRatio=t.windowWidth/750}}),wx.getSetting?wx.getSetting({success:function(t){t.authSetting&&t.authSetting["scope.userLocation"]&&(s.authRequired=!1,console.log("got setting"))}}):s.authRequired=!1},makeMd5Code:function(t){return(0,e.default)(t)},dataRaw:null,dataCooked:null,dataStatus:"none",dataTempstamp:0,nationAQIPoints:null,gpsLocation:{},currentLocation:null,selectedLocation:null,locationChanged:!0,userSelect:!1,windowWidth:0,rpxRatio:0,authRequired:!0,cook:function(t){s.dataStatus="cooking",s.dataRaw=t,s.dataCooked={};n.toAbsHour();var e=n.toAbsDay();n.beginHourOfDay();if(s.currentLocation)s.currentLocation.lat=t.location.lat,s.currentLocation.lng=t.location.lng;else{var a=t.location,d="";(a.district||a.street)&&(d=a.street||a.district);var u={lat:a.lat,lng:a.lng,name:d,city:a.city,province:a.province,district:a.district};s.gpsLocation=u,s.currentLocation=n.extend(u)}for(var p={},h=[],g=null,f=null,v=null,w=0;w<t.tips.length;w++)t.tips[w].tipsTrend=t.tips[w].tipsTrend.replace(/<\/?\w+>/g,""),t.tips[w].tipsRange=t.tips[w].tipsRange.replace(/<\/?\w+>/g,""),t.tips[w].hintDay=c(t.tips[w].tipsTrend+t.tips[w].tipsRange),p[t.tips[w].type]=t.tips[w];for(var y in s.dataCooked.tips=p,t.daily){if((g=t.daily[y]).absday=y,g.index)for(w=(f=g.index.list).length-1;w>=0;w--)f[w].shortName=r[f[w].id],"uv"==f[w].id&&(g.uv=f[w],f.splice(w,1));g.windCode&&("0"==g.windCode[0]&&(g.wind[0]="风力"),"0"==g.windCode[1]&&(g.wind[1]="风力"),g.weatherText=n.combineText(g.weatherDescription),g.windText=n.combineText([g.wind[0]+g.windlevel[0],g.wind[1]+g.windlevel[1]]),g.weatherBG=l(g.weather[0]))}var b,m=null,x=null;for(var C in t.hourly)v=t.hourly[C],(m=Math.floor((parseInt(C)+8)/24))!=x&&(null!=x&&t.daily[x]&&(t.daily[x].precipitation=0==b?"0.0":Math.round(100*b)/100),b=0,x=m),b+=parseFloat(parseFloat(v.precipitation||0).toFixed(2));t.observe.air||(t.observe.air={aqi:"",aqic:"--",aqid:"--"});for(w=0;w<6;w++)(g=t.daily[e+w-1].air)?(g.refday==e&&((g=t.observe.air).refday=e,t.daily[e+w-1].air=g),(g=o({},g)).actived=g.refday==e,g.shortDay=n.absToShortDate(e+w-1),h.push(g)):w>0&&(g={aqi:"",aqil:-1,aqic:"--",aqid:"--",refday:e+w-1,shortDay:n.absToShortDate(e+w-1),actived:1==w},t.daily[e+w-1].air=g,h.length<5&&h.push(g));var k=!(!t.precipitation||!t.precipitation.msg)&&-1==t.precipitation.msg.indexOf("不会下");if(t.precipitation&&t.precipitation.msg&&t.precipitation.msg.indexOf("雷达数据还在收集中")>-1&&(k=!1),s.dataCooked.radarImages=[],k)for(w=0;w<t.radar.length;w++)s.dataCooked.radarImages.push(t.radar[w]),i.localized(w,t.radar[w].url).then((function(t){s.dataCooked.radarImages[t.id].file=t.file}));for(var S in setTimeout((function(){i.purge()}),1e4),t.observe.air)"?"==t.observe.air[S]&&(t.observe.air[S]="--");for(var L,T=!1,q=[],D=["10130","10128","10123","10121","10119","10102","10131","10112","10122","10124","10125","10109","10103"],I=!1,R=0;R<D.length;R++)t.location.station.substr(0,5)==D[R]&&(I=!0);if(t.typhoon&&I)for(w=0;w<t.typhoon.length;w++)T=T||"stop"!=t.typhoon[w].status,"stop"!=t.typhoon[w].status&&q.push(t.typhoon[w].name_zh+" "+t.typhoon[w].name_en);else T=!1;t.observe.visibility=Math.round(t.observe.visibility/100)/10,t.observe.sun=t.daily[e].sun,t.observe.uv=t.daily[e].uv,t.observe.index=t.daily[e].index,t.observe.spread=t.daily[e].spread,t.observe.weatherCode="n"==(L=t.observe.weatherCode)[0]&&-1==["n00","n01","n03","n013"].indexOf(L)?"d"+L.substr(1):L,t.observe.weatherBG=l(t.observe.weatherCode),t.observe.precipitation=t.daily[e].precipitation,s.dataCooked.daily=t.daily,s.dataCooked.location=t.location,s.dataCooked.airdaily=h,s.dataCooked.observe=t.observe,s.dataCooked.alarm=t.alarm,s.dataCooked.hourly=t.hourly,s.dataCooked.precipitation=t.precipitation,s.dataCooked.rainfall=k,s.dataCooked.typhoon=t.typhoon,s.dataCooked.observe.hasTyphoonActived=T,s.dataCooked.observe.typhoonNames=q.join("、"),s.dataCooked.fog=t.fog,s.dataCooked.haze=t.haze,s.dataCooked.dust=t.dust,s.dataStatus="done",s.dataTempstamp=(new Date).getTime()},load:function(t,o,e,n){var i=this;s.dataStatus="loading",wx.showToast({icon:"loading",duration:2e4}),a.byCoordinate(t,o).then((function(t){i.cook(t),wx.hideToast(),wx.stopPullDownRefresh(),e()})).catch((function(t){console.log(t),wx.hideToast(),wx.stopPullDownRefresh(),s.dataStatus="invalid",n({error:t})}))},loadStation:function(t,o,e){var n=this;s.dataStatus="loading",wx.showToast({icon:"loading",duration:15e3}),s.station=null,a.byStation(t).then((function(t){n.cook(t),wx.hideToast(),wx.stopPullDownRefresh(),o()})).catch((function(t){console.log(t),wx.hideToast(),wx.stopPullDownRefresh(),s.dataStatus="invalid",e({error:t})}))},data:function(){return new Promise((function(t,e){if("done"!=s.dataStatus||s.locationChanged){var a=wx.getStorageSync("firstUser");if(s.userSelect)if(s.station)console.log("load data by searching station"),s.currentLocation=o({},s.station),s.loadStation(s.station,t,e);else{console.log("load data by user selected location");var n=s.selectedLocation,i=n.lat,r=n.lng;s.currentLocation=o({},s.selectedLocation),s.load(i,r,t,e)}else if(s.dataStatus="locating",wx.showToast({icon:"loading",duration:2e4}),"first"==a){s.currentLocation=null,s.selectedLocation=null,console.log("load data by default location"),s.load(39.95,116.29,t,e)}else wx.getLocation({type:"gcj02",success:function(o){var a=o.latitude,n=o.longitude;0==a&&(a=39.95,n=116.29),s.currentLocation=null,s.selectedLocation=null,console.log("load data by gps location"),s.load(a,n,t,e)},fail:function(o){s.currentLocation=null,s.selectedLocation=null,console.log("load data by default location"),s.load(39.95,116.29,t,e)}})}else t()}))},nationAQI:function(){return new Promise((function(t,o){s.nationAQIPoints?t():a.nationAQI().then((function(e){if(0==e.errcode){var a=require("share/graph.js"),n=e.data.map((function(t){if("?"!=t.aqi){var o=a.toColor(t.aqi);return{latitude:t.lat,longitude:t.lng,fillColor:o[1],color:o[1],strokeWidth:1,radius:2e4}}}));s.nationAQIPoints=n.filter((function(t){return t})),t()}else console.log("data errcode",e.errcode),o()})).catch((function(t){console.log(t),o()}))}))}}); 
 			}); 	require("app.js");
 		__wxRoute = 'components/mtgadx/mtgadx';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'components/mtgadx/mtgadx.js';	define("components/mtgadx/mtgadx.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e,t=require("../../@babel/runtime/helpers/defineProperty"),r=require("./mtgutils"),i=require("./mtgoffer.js"),a=require("./mtglogger.js"),n=require("./mtgdata.js");wx._mtgsdk=wx._mtgsdk||{events:{loadedCallback:"onload",errorCallback:"onerror",closeCallback:"onclose",rewardedCallback:"onreward"},errors:(e={EXCEPTION_RETURN_EMPTY:{code:1003,msg:"return empty"},EXCEPTION_PARAMS_ERROR:{code:1006,msg:"params error"},EXCEPTION_TIMEOUT:{code:1007,msg:"request timeout"}},t(e,"EXCEPTION_PARAMS_ERROR",{code:1006,msg:"params error"}),t(e,"EXCEPTION_CAP_BLOCK",{code:1038,msg:"cap block"}),t(e,"EXCEPTION_LOAD_FAIL",{code:2001,msg:"resource load error"}),e)},Component({options:{multipleSlots:!0},onLoad:function(){},ready:function(e){},attached:function(){var e=this;e.logger=new a(this,null);"mobilebanner"==e.properties.adxtype?0==e.properties.fixed.length&&(e.properties.fixed="true"):"native"==e.properties.adxtype?0==e.properties.fixed.length&&(e.properties.fixed="true"):e.properties.adxtype,wx.getNetworkType({success:function(t){wx.getSystemInfo({success:function(r){var a=9;t.networkType.toLowerCase().indexOf("wifi")>=0&&(a=9),t.networkType.toLowerCase().indexOf("4g")>=0&&(a=4),t.networkType.toLowerCase().indexOf("3g")>=0&&(a=3),t.networkType.toLowerCase().indexOf("2g")>=0&&(a=2),e.setData({windowHeight:r.windowHeight,windowWidth:r.windowWidth,network:t.networkType});var s=r.system.toLowerCase().indexOf("ios")>=0?2:1,o=e.properties.appid,p=e.properties.unitid,d=e.properties.sign,g="mobilebanner"==e.properties.adxtype||"native"==e.properties.adxtype||"offerwall"==e.properties.adxtype||"rewardimg"==e.properties.adxtype?e.properties.adxtype:"mobilebanner";wx._mtgsdk.bannerSet=wx._mtgsdk.bannerSet?wx._mtgsdk.bannerSet:{},wx._mtgsdk.isdebug=e.properties.isdebug,wx._mtgsdk.bannerSet[p]=wx._mtgsdk.bannerSet[p]?Object.assign(wx._mtgsdk.bannerSet[p],{appid:o,unitid:p,adxtype:g}):Object.assign(e.data.banner,{appid:o,unitid:p,adxtype:g});var l={appid:o,unitid:p,sign:d,adnum:1,adxtype:g,fixed:!0,network:a,model:r.model,brand:r.brand,wxversion:r.version,isdebug:e.properties.isdebug,errorCallback:function(t){var r=t&&1038==t.code?wx._mtgsdk.errors.EXCEPTION_CAP_BLOCK:wx._mtgsdk.errors.EXCEPTION_RETURN_EMPTY;e.triggerEvent(wx._mtgsdk.events.errorCallback,r),e.onADError&&e.onADError(r)}};"mobilebanner"==g&&(l.callback=function(t){var r=!wx._mtgsdk.bannerSet[p].offerid||e.data.isShow;wx._mtgsdk.bannerSet[p].offerid=t.app.id,wx._mtgsdk.bannerSet[p].qrImgUrl=t.app.ext_img,wx._mtgsdk.bannerSet[p].target=t.target,wx._mtgsdk.bannerSet[p].offer=t.app,wx._mtgsdk.bannerSet[p].carouselInterval=e.properties.carousel>0?e.properties.carousel:t.app.carouselInterval?t.app.carouselInterval:30;var i=t.app.image_size.split("x");wx._mtgsdk.bannerSet[p].orgSize={width:parseInt(i[0]),height:parseInt(i[1])},wx._mtgsdk.bannerSet[p].isReady=!0,t.clickMode=wx.navigateToMiniProgram&&n.navigateToMiniProgramAppIdList.indexOf(t.target.wxappid)>=0?0:1,e.setData({platform:s,clickMode:t.clickMode,app:t.app,target:t.target,fixedType:"true"==e.properties.fixed?"float":"inherit",isShow:r,loadedComplete:!0},(function(){e.properties.firstShow&&(e.triggerEvent(wx._mtgsdk.events.loadedCallback,{}),e.startCarousel(),e.setObserver(e))}))}),"offerwall"==g&&(l.callback=function(t){if(t.length&&0!=t.length){var r=t[0].app.icon_img,i=t[0].app.icon_t,a=e.properties.unitid;wx._mtgsdk.bannerSet[a].bannerArray=[];for(var o=0,p=t.length;o<p;o++){var d=t[o];if(!(n.navigateToMiniProgramAppIdList.indexOf(d.target.wxappid)<0)||d.app.image_url&&0!=d.app.image_url.length){var g=wx.navigateToMiniProgram&&n.navigateToMiniProgramAppIdList.indexOf(d.target.wxappid)>=0?0:1;wx._mtgsdk.bannerSet[a].bannerArray=wx._mtgsdk.bannerSet[a].bannerArray||[];var l=d.app.image_size.split("x");d.app.ctatext=d.app.ctatext.substring(0,4),wx._mtgsdk.bannerSet[a].bannerArray.push({offerid:d.app.id,qrImgUrl:d.app.image_url,target:d.target,offer:d.app,clickMode:g,orgSize:{width:parseInt(l[0]),height:parseInt(l[1])},isReady:!0})}}var f="0"==e.properties.width?"100px":parseInt(e.properties.width)+"px",c=parseInt(e.properties.height)?parseInt(e.properties.height)+"px":f;e.setData({platform:s,bannerArray:wx._mtgsdk.bannerSet[a].bannerArray,fixedType:"true"==e.properties.fixed?"float":"inherit",offerwallIcon:{icon_t:i,icon_img:r,left:e.properties.left,top:e.properties.top,width:f,height:c,headercolor:e.properties.headercolor,headertextcolor:e.properties.headertextcolor,headertextsize:e.properties.headertextsize,collapse:e.data.offerwallIcon.collapse},isShow:!0,loadedComplete:!0},(function(){e.triggerEvent(wx._mtgsdk.events.loadedCallback,{})}))}}),"native"==g&&(l.adnum=e.properties.maxadnum,l.callback=function(t){wx._mtgsdk.bannerSet[p].bannerArray=[];var r=t[0].app.image_size.split("x");wx._mtgsdk.bannerSet[p].orgSize={width:parseInt(r[0]),height:parseInt(r[1])};for(var i=[],a=!wx._mtgsdk.bannerSet[p].offerid||e.data.isShow,o=0,d=t.length;o<d&&o<e.properties.maxadnum;o++){var g=t[o];g.app.clickMode=wx.navigateToMiniProgram&&n.navigateToMiniProgramAppIdList.indexOf(g.target.wxappid)>=0?0:1;var l=g.app.id;wx._mtgsdk.bannerSet[p].bannerArray.push({offerid:l,qrImgUrl:g.app.ext_img,target:g.target,offer:g.app});var f={offerid:l,title:g.app.title,desc:g.app.desc,icon:g.app.icon_url,image_url:g.app.image_url,image_size:g.app.image_size,ctatext:g.app.ctatext};i.push(f)}wx._mtgsdk.bannerSet[p].isReady=!0,wx._mtgsdk.bannerSet[p].loadedCallback&&wx._mtgsdk.bannerSet[p].loadedCallback(i),e.setData({platform:s,fixedType:"true"==e.properties.fixed?"float":"inherit",isShow:!0,loadedComplete:a,offerData:i},(function(){e.triggerEvent(wx._mtgsdk.events.loadedCallback,{}),e.setObserver(e)}))}),"rewardimg"==g&&(l.callback=function(t){if(i.checkDailyPlayCap(p,t.app.daily_play_cap))return e.triggerEvent(wx._mtgsdk.events.errorCallback,wx._mtgsdk.errors.EXCEPTION_CAP_BLOCK),!1;wx._mtgsdk.bannerSet[p].offerid=t.app.id,wx._mtgsdk.bannerSet[p].qrImgUrl=t.app.ext_img,wx._mtgsdk.bannerSet[p].target=t.target,wx._mtgsdk.bannerSet[p].offer=t.app,wx._mtgsdk.bannerSet[p].carouselInterval=e.properties.carousel>0?e.properties.carousel:t.app.carouselInterval?t.app.carouselInterval:30;var r=t.app.image_size.split("x");wx._mtgsdk.bannerSet[p].orgSize={width:parseInt(r[0]),height:parseInt(r[1])},wx._mtgsdk.bannerSet[p].isReady=!0,t.clickMode=wx.navigateToMiniProgram&&n.navigateToMiniProgramAppIdList.indexOf(t.target.wxappid)>=0?0:1,e.setData({platform:s,clickMode:t.clickMode,app:t.app,target:t.target,fixedType:"true"==e.properties.fixed?"float":"inherit",isShow:!1,loadedComplete:!0},(function(){e.properties.firstShow&&(e.triggerEvent(wx._mtgsdk.events.loadedCallback,{}),e.onADLoaded&&e.onADLoaded(),e.startCarousel(),e.setData({readyToShow:!0}))}))}),i.getOffer(l),wx._mtgsdk.bannerSet[p].getOfferAction=l}})}})},moved:function(){},detached:function(){this._observer&&this._observer.disconnect()},properties:{appid:{type:String,value:""},unitid:{type:String,value:""},sign:{type:String,value:""},maxadnum:{type:Number,value:1},left:{type:Number,value:0},top:{type:Number,value:0},width:{type:String,value:0},height:{type:String,value:0},appaid:{type:String,value:""},unitaid:{type:String,value:""},signa:{type:String,value:""},appiid:{type:String,value:""},unitiid:{type:String,value:""},signi:{type:String,value:""},adxtype:{type:String,value:1},position:{type:String,value:"bottom"},fixed:{type:String,value:""},autoshow:{type:String,value:"false"},closeable:{type:String,value:"false"},isdebug:{type:Boolean,value:!1},headercolor:{type:String,value:"#5FC432"},headertextcolor:{type:String,value:"#ffffff"},headertextsize:{type:String,value:"24px"},carousel:{type:Number,value:30},templateid:{type:String,value:""}},data:{app:{},adxtype:"",posture:"",isShow:!1,isVisible:!1,firstShow:!0,clickMode:0,platform:1,imageUrl:null,mtgLoggerList:[],loadedComplete:!1,readyToShow:!1,fixedType:"float",star:"./mtgstar.png",logo:"./mtglogo.png",target:{wxappid:"",wxpath:""},midpageImages:{icon:!1,background:!1},midepageBackgroundColor:"rgb(0,0,0)",midpageAnimate:{animateWidth:0,animateHeight:0},offerwallIcon:{icon_img:"",icon_t:"",left:0,top:0,width:100,height:100,collapse:!0},reward_count:10,bannerArray:[],bannerSet:{},banner:{position:"bottom",bannerImage:null,offer:null,qrImgUrl:"",area:{startX:0,endX:320,startY:0,endY:50},adxtype:"mobilebanner",isShow:!1,isReady:!1}},methods:{setObserver:function(e){if("mobilebanner"==e.properties.adxtype||"native"==e.properties.adxtype){var t="native"==e.properties.adxtype?e.properties.templateid:e.id;e._observer=wx.createIntersectionObserver(),e._observer.relativeToViewport().observe("#"+t,(function(t){var r=t.intersectionRatio>0;e.setData({isVisible:r}),e.properties.isShow&&setTimeout((function(){e._setImpression()}),30)}))}},startCarousel:function(){var e=this;if("mobilebanner"==e.properties.adxtype){var t=e.properties.unitid,r=wx._mtgsdk.bannerSet[t].isReady,i=wx._mtgsdk.bannerSet[t].isShow,a=wx._mtgsdk.bannerSet[t].carouselInterval||e.properties.carousel||30;setTimeout((function(){a>=5&&(r&&i&&e.refresh(),e.startCarousel())}),1e3*a)}},refresh:function(){var e=this.properties.unitid;this.setData({loadedComplete:!1,firstShow:!1},(function(){i.getOffer(wx._mtgsdk.bannerSet[e].getOfferAction)}))},getOffer:function(e){var t=this,r=this.properties.unitid,i={doOnShow:function(){t._setImpression()},doOnClick:function(e){var r=e.currentTarget.dataset.offerid;t.properties.unitid;0==t._getKeyByOfferId(r,"clickMode")?t._catchClickNavigator(r):t._catchClickView(r)},doOnClose:function(){t._doOnClose()}};if(1==this.data.loadedComplete){var a=this.data.offerData;e({offerData:a,offerAction:i})}else wx._mtgsdk.bannerSet=wx._mtgsdk.bannerSet||{},wx._mtgsdk.bannerSet[r]=wx._mtgsdk.bannerSet[r]||{},wx._mtgsdk.bannerSet[r].loadedCallback=function(t){e({offerData:t,offerAction:i})}},_getAppid:function(){return this.properties.appid?this.properties.appid:1==this.data.platform?this.properties.appaid:this.properties.appiid},_getUnitid:function(){return this.properties.unitid?this.properties.unitid:1==this.data.platform==1?this.properties.unitaid:this.properties.unitiid},show:function(){"offerwall"==this.properties.adxtype||1==this.data.loadedComplete?(this.setData({isShow:!0}),this._setImpression()):this.setData({readyToShow:!0})},_openOfferwall:function(){var e=Object.assign(this.data.offerwallIcon,{collapse:!1});this.setData({offerwallIcon:e}),this._setImpression()},_closeOfferwall:function(){var e=Object.assign(this.data.offerwallIcon,{collapse:!0});this.setData({offerwallIcon:e}),this.logger.sdkClose({appid:this._getAppid(),unitid:this._getUnitid(),viewtype:this.properties.adxtype,offerid:"offerwall"})},_setImpression:function(){if("mobilebanner"!=this.properties.adxtype&&"native"!=this.properties.adxtype||0!=this.data.isVisible){var e=this.properties.unitid;if(this.logger&&("mobilebanner"!=wx._mtgsdk.bannerSet[e].adxtype||wx._mtgsdk.bannerSet[e].offer)&&("offerwall"!=wx._mtgsdk.bannerSet[e].adxtype&&"native"!=wx._mtgsdk.bannerSet[e].adxtype||wx._mtgsdk.bannerSet[e].bannerArray)){var t=null;"mobilebanner"==wx._mtgsdk.bannerSet[e].adxtype&&(t=wx._mtgsdk.bannerSet[e].offer.impression_url),"native"==wx._mtgsdk.bannerSet[e].adxtype&&1==this.properties.maxadnum&&(t=wx._mtgsdk.bannerSet[e].bannerArray[0].offer.impression_url);var r="offerwall"==wx._mtgsdk.bannerSet[e].adxtype||"native"==wx._mtgsdk.bannerSet[e].adxtype?wx._mtgsdk.bannerSet[e].bannerArray[0].offer.only_impression_url:wx._mtgsdk.bannerSet[e].offer.only_impression_url;t&&this.logger.post(t,null,!0),this.logger.post(r,null,!0);var a="offerwall"==wx._mtgsdk.bannerSet[e].adxtype||"native"==wx._mtgsdk.bannerSet[e].adxtype?"mutil_offer":wx._mtgsdk.bannerSet[e].offerid;"native"==wx._mtgsdk.bannerSet[e].adxtype&&1==this.properties.maxadnum&&(a=wx._mtgsdk.bannerSet[e].bannerArray[0].offer.id),wx._mtgsdk.bannerSet[e].isShow=!0,this.logger.sdkImpression({appid:wx._mtgsdk.bannerSet[e].appid,unitid:wx._mtgsdk.bannerSet[e].unitid,viewtype:wx._mtgsdk.bannerSet[e].adxtype,offerid:a}),"mobilebanner"==wx._mtgsdk.bannerSet[e].adxtype&&i.pushOfferFc([wx._mtgsdk.bannerSet[e].offer],e),"native"==wx._mtgsdk.bannerSet[e].adxtype&&1==this.properties.maxadnum&&i.pushOfferFc([wx._mtgsdk.bannerSet[e].bannerArray[0].offer],e)}}},_getBannerById:function(e){for(var t=this.properties.unitid,r=null,i=wx._mtgsdk.bannerSet[t].bannerArray,a=0,n=i.length;a<n;a++)e.toString()==i[a].offerid.toString()&&((r=i[a]).unitid=t);return r},_getKeyByOfferId:function(e,t){var r=this._getBannerById(e);return r?r.offer[t]:""},_catchClickNavigator:function(e){var t=this,r=t.properties.unitid,i="offerwall"!=t.properties.adxtype&&"native"!=this.properties.adxtype?t.data.app.notice_url:t._getKeyByOfferId(e,"notice_url"),a="offerwall"!=t.properties.adxtype&&"native"!=this.properties.adxtype?wx._mtgsdk.bannerSet[r]:t._getBannerById(e);t.logger.post(i,null,!0),t.logger.sdkClick({appid:t._getAppid(),unitid:t._getUnitid(),viewtype:t.properties.adxtype,offerid:e}),wx.navigateToMiniProgram({appId:a.target.wxappid,path:a.target.wxpath,success:function(){t.logger.sdkJumpEnd({appid:t._getAppid(),unitid:t._getUnitid(),viewtype:t.properties.adxtype,offerid:e,result:1})},fail:function(r){t.logger.sdkJumpEnd({appid:t._getAppid(),unitid:t._getUnitid(),viewtype:t.properties.adxtype,offerid:e,msg:r.errMsg,result:2})}})},_catchClickView:function(e){var t=this,r="offerwall"!=this.properties.adxtype&&"native"!=this.properties.adxtype?this.data.app.notice_url:this._getKeyByOfferId(e,"notice_url"),i="offerwall"!=this.properties.adxtype&&"native"!=this.properties.adxtype?this.data.target.qrcode_url:this._getBannerById(e).qrImgUrl;this.logger.post(r,null,!0),this.logger.sdkClick({appid:this._getAppid(),unitid:this._getUnitid(),viewtype:this.properties.adxtype,offerid:e}),this.logger.sdkShowQR({appid:this._getAppid(),unitid:this._getUnitid(),viewtype:this.properties.adxtype,offerid:e}),wx.previewImage({current:i,urls:[i],success_:function(){t._jumpsuccess(e)},fail:function(){t._jumpfail(e)}})},_close:function(){this.setData({isShow:!1}),this._doOnClose(),this.triggerEvent(wx._mtgsdk.events.closeCallback,{}),"rewardimg"==this.properties.adxtype&&this.refresh(),this.onADClose&&this.onADClose()},_doOnClose:function(){if(this.logger){var e=this.properties.unitid,t="mobilebanner"==wx._mtgsdk.bannerSet[e].adxtype?wx._mtgsdk.bannerSet[e].offerid:"mutil_offer";"native"==wx._mtgsdk.bannerSet[e].adxtype&&1==this.properties.maxadnum&&(t=wx._mtgsdk.bannerSet[e].bannerArray[0].offer.id),wx._mtgsdk.bannerSet[e].isShow=!1,this.logger.sdkClose({appid:wx._mtgsdk.bannerSet[e].appid,unitid:wx._mtgsdk.bannerSet[e].unitid,viewtype:wx._mtgsdk.bannerSet[e].adxtype,offerid:t})}},_bannerTapEvent:function(e){wx._mtgsdk.appthis=this;var t=e.currentTarget.dataset.offerid;if("mobilebanner"==this.properties.adxtype||"rewardimg"==this.properties.adxtype)0==this.data.clickMode?this._catchClickNavigator(t):this._catchClickView(t),1==this.properties.fixed&&this._close(t);else if("offerwall"==this.properties.adxtype){var r=this._getBannerById(t);r&&(0==r.clickMode?this._catchClickNavigator(t):this._catchClickView(t))}},_midpageTopBannerTapEvent:function(){0==this.data.clickMode?this._catchClickNavigator():this._catchClickView()},_midpageButtonTapEvent:function(){0==this.data.clickMode?this._catchClickNavigator():this._catchClickView()},_jumpsuccess:function(e){wx._mtgsdk.appthis.triggerEvent("navigatesuccess",{}),wx._mtgsdk.appthis.logger.sdkJumpEnd({appid:wx._mtgsdk.appthis._getAppid(),unitid:wx._mtgsdk.appthis._getUnitid(),viewtype:wx._mtgsdk.appthis.properties.adxtype,offerid:e,result:"success"}),me.logger.sdkShowQR({appid:wx._mtgsdk.appthis._getAppid(),unitid:wx._mtgsdk.appthis._getUnitid(),viewtype:wx._mtgsdk.appthis.properties.adxtype,offerid:e}),wx._mtgsdk.appthis.properties.isdebug&&console.log("navigatesuccess")},_jumpfail:function(e){wx._mtgsdk.appthis.triggerEvent("navigatefail",{}),wx._mtgsdk.appthis.logger.sdkJumpEnd({appid:wx._mtgsdk.appthis._getAppid(),unitid:wx._mtgsdk.appthis._getUnitid(),viewtype:wx._mtgsdk.appthis.properties.adxtype,offerid:wx._mtgsdk.appthis.data.app.id,result:"fail"}),wx._mtgsdk.appthis.properties.isdebug&&console.log("navigatefail")},_loadResourceSuccess:function(e){if("mobilebanner"==this.properties.adxtype||"native"==this.properties.adxtype)this.setData({isShow:!0,loadedComplete:!0}),this._setImpression();else if("offerwall"==this.properties.adxtype){var t=this.data.midpageImages;t[e.currentTarget.dataset.image]=!0,"true"==this.properties.autoshow&&1==t.icon&&1==t.background&&this.setData({isShow:!0}),1==t.icon&&1==t.background&&(this.setData({loadedComplete:!0}),1==this.data.readyToShow&&this.show()),this.setData({midpageImages:t})}else if("rewardimg"==this.properties.adxtype&&"icon"==e.currentTarget.id){var i=this.properties.unitid,a=wx._mtgsdk.bannerSet[i].offer,n=this;r.getAverageRGB({canvasid:"mtgadxcanvas"+n.properties.adxtype,imgUrl:a.icon_url,imgSize:{width:e.detail.width,height:e.detail.height},this:this,success:function(e){n.setData({midepageBackgroundColor:"rgb("+e.r+","+e.g+","+e.b+")"})}})}},_loadResourceError:function(e){wx._mtgsdk.appthis.triggerEvent(wx._mtgsdk.events.errorCallback,wx._mtgsdk.errors.EXCEPTION_LOAD_FAIL),this.onADError&&this.onADError(wx._mtgsdk.errors.EXCEPTION_LOAD_FAIL)},_calculateImgSize:function(e){this.properties.unitid;var t=wx.getSystemInfoSync().windowWidth,r=wx.getSystemInfoSync().windowHeight,i=t>r?"horizontal":"vertical",a=e.detail.width,n=e.detail.height,s=a>n?.8:1,o=t*(s="vertical"==i?1:s),p=r*(t>r?.75:.583)*(a>n?.8:1);if(o/p>a/n){var d=p*a/n;this.setData({midpageAnimate:{animateWidth:d,animateHeight:p},posture:i})}else{var g=n*o/a;this.setData({midpageAnimate:{animateWidth:o,animateHeight:g},posture:i})}this._loadResourceSuccess(e)},_startRewardCount:function(){var e=this,t=this.properties.unitid,r=wx._mtgsdk.bannerSet[t].offer.gif_ctd,i=wx._mtgsdk.bannerSet[t].offer.id;this._doRewardCount({ctd:r,beforeCounting:function(){e.setData({reward_count:r})},onCounting:function(t){e.setData({reward_count:t})},onCountEnd:function(t){e.setData({reward_count:0}),0==e.properties.clickMode?e._catchClickNavigator(i):e._catchClickView(i),e.triggerEvent(wx._mtgsdk.events.rewardedCallback,{}),e.onADReward&&e.onADReward()}})},_doRewardCount:function(e){var t=e.ctd;e.beforeCounting&&e.beforeCounting();!function t(r){setTimeout((function(){(r-=1)>0?(e.onCounting&&e.onCounting(r),t(r)):e.onCountEnd&&e.onCountEnd(e.ctd)}),1e3)}(t)},onADError:function(){},onADClose:function(){},onADReward:function(){},onADLoaded:function(){},showRewardAD:function(){var e=this,t=this.properties.unitid;if(i.checkDailyPlayCap(t,null))return this.onADError&&this.onADError(wx._mtgsdk.errors.EXCEPTION_CAP_BLOCK),{result:!1,msg:wx._mtgsdk.errors.EXCEPTION_CAP_BLOCK.msg};var r="show success";return e.properties.readyToShow?e.setData({isShow:!0},(function(){i.pushDailyPlayCap(t),e._startRewardCount(),e._setImpression()})):r="not ready",{result:!1,msg:r}}}}); 
 			}); 	require("components/mtgadx/mtgadx.js");
 		__wxRoute = 'pages/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index.js';	define("pages/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t,a=require("../@babel/runtime/helpers/defineProperty"),e=require("../@babel/runtime/helpers/objectSpread2"),i=require("../utils/util.js"),o=require("../share/graph.js"),n=getApp(),r=(o.px,3e3),s=2601,l={lat:53.5606,lng:73.446},d=!1,h=!1;function c(t,a,e,i,o,n){var r=(e-t)/2,s=Math.atan((e-t)/Math.abs(i-a)),l=Math.atan((o-e)/Math.abs(i-n));s=a<i?Math.PI-s:s,l=n<i?Math.PI-l:l;var d=Math.PI/2-(s+l)%(2*Math.PI)/2;return{x1:e-r*Math.sin(d+s),y1:i+r*Math.cos(d+s),x2:e,y2:i}}function u(t){if(t.indexOf("https")>-1)return t;var a=t.indexOf("://");return"https"+t.substring(a,t.length)}Page((a(t={data:{observe:{},location:{},hourlyToday:[],hourlyNextday:[],alarms:[],precipitation:{},fourty:[[]],tips:{},scrollLeft:0,graphHeight:0,visible:!1,error:!1,todayRainSnow:!1,authRequired:!1,animationData:{},radar:{playing:!1,begin:"00:00",end:"00:00",progress:0},video:{},isplay:!1,isIos:!1,videoControls:!0,maskHidden:!1,hourhideIndex:0,hourLeft:0,showAdModel:!0},scrollCanvas:function(t){t.detail.scrollLeft;this.setData({canvasLen:0})},closeAd:function(){this.setData({showAdModel:!1})},getRatio:function(){var t=0;return wx.getSystemInfo({success:function(a){t=a.windowWidth/750}}),t},hourScroll:function(t){this.setData({hourhideIndex:parseInt(t.detail.scrollLeft/70),hourLeft:2*t.detail.scrollLeft+70})},createNewImg:function(){console.log("createNewImg");var t=this.getRatio(),a=this,e=wx.createCanvasContext("mycanvas");wx.getImageInfo({src:"https://i.i8tq.com/weChart/share/jieqi/share_xiaoxue2019.png",success:function(o){console.log("getImageInfo");var r=o.path;e.drawImage(r,0,0,604*t,1002*t);var s=n.dataCooked.observe.update+"实况";e.setFontSize(16*t),e.setFillStyle("#fff"),e.setTextAlign("left"),e.fillText(s,60*t,785*t),e.stroke(),e.save(),e.font="normal bold 20px sans-serif",e.setFontSize(25*t),e.setFillStyle("#fff"),e.setTextAlign("left"),e.fillText(n.dataCooked.location.city+n.dataCooked.location.district,60*t,817*t),e.stroke(),e.restore(),e.setFontSize(48*t),e.setFillStyle("#fff"),e.setTextAlign("right"),e.fillText(n.dataCooked.observe.temperature+"℃",480*t,815*t),e.stroke(),e.drawImage("/img/"+n.dataCooked.observe.weatherCode+".png",505*t,775*t,45*t,45*t);var l=i.toAbsDay();e.setFontSize(20*t),e.setFillStyle("#fff"),e.setTextAlign("left"),e.fillText(n.dataCooked.daily[l].shortday+" "+n.dataCooked.daily[l].dayofweek,60*t,865*t),e.stroke(),e.drawImage("/img/"+n.dataCooked.daily[l].weather[0]+".png",250*t,840*t,30*t,30*t),e.drawImage("/img/"+n.dataCooked.daily[l].weather[1]+".png",290*t,840*t,30*t,30*t),e.setFontSize(20*t),e.setFillStyle("#fff"),e.setTextAlign("right");var d="";n.dataCooked.daily[l].air.aqic&&(d=" 空气质量 "+n.dataCooked.daily[l].air.aqic),e.fillText(n.dataCooked.daily[l].temperature[0]+"/"+n.dataCooked.daily[l].temperature[1]+" ℃ "+d,550*t,865*t),e.stroke(),e.draw(!1,(function(){wx.canvasToTempFilePath({canvasId:"mycanvas",success:function(t){console.log("canvasToTempFilePath");var e=t.tempFilePath;a.setData({imagePath:e,canvasHidden:!0})},fail:function(t){this.setData({maskHidden:!1})}})}))},fail:function(t){this.setData({maskHidden:!1})}})},createShareImg:function(){console.log("createNewImg");var t=n.dataCooked.observe.weatherBG.replace(".svg",".png"),a=this.getRatio(),o=this;function r(t,a,e,i,o,n,r){t.save(),0==r?(t.setFillStyle("#9CCA7F"),t.setStrokeStyle("#9CCA7F")):1==r?(t.setFillStyle("#F9DA65"),t.setStrokeStyle("#F9DA65")):2==r?(t.setFillStyle("#F29F39"),t.setStrokeStyle("#F29F39")):3==r?(t.setFillStyle("#DB555E"),t.setStrokeStyle("#DB555E")):4==r?(t.setFillStyle("#BA3779"),t.setStrokeStyle("#BA3779")):5==r&&(t.setFillStyle("#881326"),t.setStrokeStyle("#881326")),t.setLineJoin("round"),t.setLineWidth(n),t.strokeRect(a+n/2,e+n/2,i-n,o-n),t.fillRect(a+n,e+n,i-2*n,o-2*n),t.stroke(),t.closePath()}var s=[],l=i.toAbsDay();for(var d in n.dataCooked.daily)if(n.dataCooked.daily[d].temperature&&n.dataCooked.daily[d].weather&&s.length<3){var h=e({},n.dataCooked.daily[d]);if(parseInt(d)==l)h.dayofweek="今天",h.todayDateF=h.shortday.split(".")[0]+"/"+h.shortday.split(".")[1],s.push(h);else if(parseInt(d)==l-1){h.dayofweek="昨天";var c=new Date;c.setTime(c.getTime()-864e5),h.todayDateF=(c.getMonth()+1<10?"0"+(c.getMonth()+1):c.getMonth()+1)+"/"+(c.getDate()<10?"0"+c.getDate():c.getDate()),s.push(h)}else if(parseInt(d)==l+1){h.dayofweek="明天";var u=new Date;u.setTime(u.getTime()+864e5),h.todayDateF=(u.getMonth()+1<10?"0"+(u.getMonth()+1):u.getMonth()+1)+"/"+(u.getDate()<10?"0"+u.getDate():u.getDate()),s.push(h)}else n.dataCooked.daily[d].air&&n.dataCooked.daily[d].dayofweek&&(h.todayDateF=h.shortday.split(".")[0]+"/"+h.shortday.split(".")[1],h.todayWeek=h.dayofweek,s.push(h))}var g=wx.createCanvasContext("mycanvas");wx.getImageInfo({src:"https://i.i8tq.com/weChart/share/shareBgFcs/"+t,success:function(t){var e=t.path;g.drawImage(e,0,0,590*a,1050*a);var l="",d=30*(l=n.dataCooked.location.city&&n.dataCooked.location.district&&n.dataCooked.location.street?n.dataCooked.location.city+" "+n.dataCooked.location.district+" "+n.dataCooked.location.street:n.dataCooked.location.city&&n.dataCooked.location.district?n.dataCooked.location.city+" "+n.dataCooked.location.district:n.dataCooked.location.city&&n.dataCooked.location.street?n.dataCooked.location.city+" "+n.dataCooked.location.street:n.dataCooked.location.city+" ").length;!function(t,a,e,i,o,n){t.save(),t.setFillStyle("rgba(255, 255, 255, 0)"),t.setStrokeStyle("rgba(255, 255, 255, 0.5)"),t.setLineJoin("round"),t.setLineWidth(n),t.strokeRect(a+n/2,e+n/2,i-n,o-n),t.fillRect(a+n,e+n,i-2*n,o-2*n),t.stroke(),t.closePath()}(g,(590-d)/2*a,30*a,d*a,60*a,30);var h=i.toAbsDay(),c=n.dataCooked.daily[h].shortday.split(".")[0]+"月"+n.dataCooked.daily[h].shortday.split(".")[1]+"日 "+n.dataCooked.daily[h].dayofweek+" "+n.dataCooked.observe.update;g.setFontSize(24*a),g.setFillStyle("#000"),g.setTextAlign("center"),g.fillText(c,295*a,130*a),g.stroke(),g.save(),g.font="normal bold 20px sans-serif",g.setFontSize(26*a),g.setFillStyle("#000"),g.setTextAlign("center"),g.fillText(l,295*a,72*a),g.stroke(),g.restore(),g.drawImage("/img/"+n.dataCooked.observe.weatherCode+".png",170*a,170*a,100*a,100*a),g.setFontSize(60*a),g.setFillStyle("#000"),g.setTextAlign("left"),g.fillText(n.dataCooked.observe.temperature+"℃",330*a,245*a),g.stroke(),g.font="normal bold 20px sans-serif",g.setFontSize(35*a),g.setFillStyle("#000"),g.setTextAlign("center"),g.fillText(n.dataCooked.observe.weatherText,290*a,310*a),g.stroke(),g.font="normal 20px sans-serif",g.setFontSize(26*a),g.setFillStyle("#000"),g.setTextAlign("center"),g.fillText(n.dataCooked.observe.wind+" "+n.dataCooked.observe.windlevel,295*a,370*a),g.fillText("天气常变，请关注出行与健康~",295*a,420*a),g.stroke(),g.font="normal 20px sans-serif",g.setFontSize(24*a),g.setFillStyle("#666"),g.setTextAlign("center"),g.fillText(s[0].dayofweek,98*a,735*a),g.fillText(s[0].temperature[0]+"/"+s[0].temperature[1]+"℃",98*a,840*a),g.stroke(),g.setFontSize(16*a),g.setFillStyle("#999"),g.setTextAlign("center"),g.fillText(s[0].todayDateF,98*a,760*a),g.stroke(),g.drawImage("/img/"+s[0].weather[0]+".png",50*a,770*a,40*a,40*a),g.drawImage("/img/"+s[0].weather[1]+".png",100*a,770*a,40*a,40*a),null!=s[0].air.aqil&&""!==s[0].air.aqil&&s[0].air.aqil>=0&&r(g,70*a,855*a,50*a,15*a,15*a,s[0].air.aqil),g.font="normal 20px sans-serif",g.setFontSize(24*a),g.setFillStyle("#000"),g.setTextAlign("center"),g.fillText(s[1].dayofweek,294*a,735*a),g.fillText(s[1].temperature[0]+"/"+s[1].temperature[1]+"℃",294*a,840*a),g.stroke(),g.setFontSize(16*a),g.setFillStyle("#333"),g.setTextAlign("center"),g.fillText(s[1].todayDateF,294*a,760*a),g.stroke(),g.drawImage("/img/"+s[1].weather[0]+".png",245*a,770*a,40*a,40*a),g.drawImage("/img/"+s[1].weather[1]+".png",295*a,770*a,40*a,40*a),null!=s[1].air.aqil&&""!==s[1].air.aqil&&s[1].air.aqil>=0&&r(g,266*a,855*a,50*a,15*a,15*a,s[1].air.aqil),g.font="normal 20px sans-serif",g.setFontSize(24*a),g.setFillStyle("#666"),g.setTextAlign("center"),g.fillText(s[2].dayofweek,490*a,735*a),g.fillText(s[2].temperature[0]+"/"+s[2].temperature[1]+"℃",490*a,840*a),g.stroke(),g.setFontSize(16*a),g.setFillStyle("#999"),g.setTextAlign("center"),g.fillText(s[2].todayDateF,490*a,760*a),g.stroke(),g.drawImage("/img/"+s[2].weather[0]+".png",445*a,770*a,40*a,40*a),g.drawImage("/img/"+s[2].weather[1]+".png",495*a,770*a,40*a,40*a),null!=s[2].air.aqil&&""!==s[2].air.aqil&&s[2].air.aqil>=0&&r(g,462*a,855*a,50*a,15*a,15*a,s[2].air.aqil),g.draw(!1,(function(){wx.canvasToTempFilePath({canvasId:"mycanvas",success:function(t){console.log("canvasToTempFilePath");var a=t.tempFilePath;o.setData({imagePath:a,canvasHidden:!0})},fail:function(t){this.setData({maskHidden:!1})}})}))},fail:function(t){this.setData({maskHidden:!1})}})},baocun:function(){var t=this;wx.getSetting({success:function(a){a.authSetting["scope.writePhotosAlbum"]?t.savaImageToPhoto():wx.authorize({scope:"scope.writePhotosAlbum",success:function(){t.savaImageToPhoto()},fail:function(){wx.openSetting({success:function(a){t.savaImageToPhoto()}})}})}})},savaImageToPhoto:function(){var t=this;wx.saveImageToPhotosAlbum({filePath:t.data.imagePath,success:function(a){wx.showModal({content:"海报已保存到相册，赶紧晒一下吧~",showCancel:!1,confirmText:"好的",confirmColor:"#333",success:function(a){a.confirm&&t.setData({maskHidden:!1})},fail:function(t){console.log(t)}})},fail:function(t){console.log(t)}})},guanbi:function(){this.setData({maskHidden:!1})},formSubmit:function(t){var a=this;this.setData({maskHidden:!1}),wx.showToast({title:"海报生成中...",icon:"loading",duration:1e3}),setTimeout((function(){wx.hideToast(),a.createShareImg(),a.setData({maskHidden:!0})}),1e3)},screenChange:function(t){t.detail.fullScreen?this.setData({videoControls:!1}):this.setData({videoControls:!0})},phoneCall:function(t){wx.makePhoneCall({phoneNumber:t.currentTarget.dataset.replyPhone,success:function(){console.log("成功拨打电话")}})},onHourlyGraph:function(){var t=this;o.drawCanvasIntoImage("canvasTempArc",this,this.hourlyWidth,o.px(134)).then((function(a){t.setData({tempArcImage:a}),console.log("load saved snapshot:",a)})).catch((function(t){console.log("load saved snapshot failed",t)}))},drawImageAt:function(){if(!this.clearly){var t=this.radarGraph,a=this.radarImages[this.radarCurrIdx].file;a&&(t.imageSmoothingQuality="high",t.setGlobalAlpha(.6),t.drawImage(a,this.origin.x,this.origin.y,this.size.width,this.size.height,this.pdraw.x,this.pdraw.y,this.radarViewport.width,this.height),t.draw())}},drawRadarGraph:function(){if(null!=this.radarImages&&0!=this.radarImages.length&&null!=this.center&&null!=this.northeast&&null!=this.southwest&&null!=this.radarViewport){var t=i.toPixel(this.center,68.439,l),a=i.toPixel(this.northeast,68.439,l),e=i.toPixel(this.southwest,68.439,l);this.size={width:a.x-e.x,height:e.y-a.y},this.ratio=this.size.width/this.radarViewport.width,this.size.height=this.radarViewport.height*this.ratio,this.height=Math.min(this.size.height/this.ratio,s/this.ratio),this.origin={x:t.x-this.size.width/2,y:t.y-this.size.height/2},this.size.width=Math.min(r,this.size.width),this.size.height=Math.min(s,this.size.height),this.pdraw={x:0,y:0},this.origin.x<0&&(this.pdraw.x=-this.origin.x/this.ratio,this.origin.x=0),this.origin.y<0&&(this.pdraw.y=-this.origin.y/this.ratio,this.origin.y=0),this.center=null,this.northeast=null,this.southwest=null,this.clearly=!1,this.drawImageAt()}},updateRadarGraph:function(){this.origin&&this.drawImageAt()},preprocess:function(){for(var t=this,a=n.dataCooked,r=i.toAbsDay(),s=i.beginHourOfDay(),l=[],d={},u=null,g=0;g<a.alarm.length;g++)(u=a.alarm[g]).alarmIcon=a.alarm[g].acode+""+a.alarm[g].level,u.timestamp=i.dateFromString(u.time).getTime(),d[u.name]&&d[u.name].city||(d[u.name]=u);for(var p in d)l.unshift(d[p]);var f=[],y=new Date;y.setDate(y.getDate()+1);var m=new Date;m.setDate(m.getDate()+2);var v=null,x=[],w=(new Date).getHours(),C=w+48,T=0,k=0;for(g=0;g<C||f.length<6;g++)(v=a.hourly[s+g])&&v.weatherText&&(v=e({},v),24==g?v.hour=y.getDate()+"日"+g%24+":00":48==g?v.hour=m.getDate()+"日"+g%24+":00":g==w?(v.hour="现在",T=70*k):v.hour=g%24+":00",f.push(v),k++);for(var D=0;D<f.length;D++)x.push(f[D].temperature);!function(t,a){var e=wx.createCanvasContext("hourLine");e.clearRect(0,0,t,140),e.setLineWidth(2),e.setFontSize(16),e.setLineCap("round"),e.setFillStyle("#635EE8"),e.setStrokeStyle("#B6C2FF");var i=(t+25)/a.length,o=Math.max.apply({},a),n=Math.min.apply({},a),r=40/(o-n);o==n&&(r=0),e.beginPath(),e.moveTo(25,(o-a[0])*r+20),e.arc(26,(o-a[0])*r+20,3,0,2*Math.PI),e.fillText(a[0]+"°",20,(o-a[0])*r+12);for(var s=1;s<a.length;s++){var l=i*s+25,d=(o-a[s])*r+20;e.lineTo(l,d),e.arc(l,d,3,0,2*Math.PI),e.fillText(a[s]+"°",l-12,d-8)}for(e.stroke(),e.closePath(),e.beginPath(),e.arc(26,(o-a[0])*r+20,1,0,2*Math.PI),e.setStrokeStyle("#fff"),e.stroke(),e.closePath(),s=1;s<a.length;s++){l=i*s+25,d=(o-a[s])*r+20;e.beginPath(),e.arc(l,d,1,0,2*Math.PI),e.setStrokeStyle("#fff"),e.stroke(),e.closePath()}e.draw()}(o.px(140*f.length),x);var I=[],S=[];for(var b in a.daily)if(parseInt(b)>=r-1){if(I.length<15){var F=e({},a.daily[b]);if(parseInt(b)==r)F.dayofweek="今天";else if(parseInt(b)==r+1)F.dayofweek="明天";else if(parseInt(b)==r-1){F.dayofweek="昨天",(j=new Date).setTime(j.getTime()-864e5),F.shortday=(j.getMonth()+1<10?"0"+(j.getMonth()+1):j.getMonth()+1)+"."+(j.getDate()<10?"0"+j.getDate():j.getDate())}I.push(F)}S.length<6&&S.push(a.daily[b])}for(var A=[],P=[],M=0;M<I.length;M++)A.push(I[M].temperature[0]),P.push(I[M].temperature[1]);!function(t,a){var e=wx.createContext();e.clearRect(0,0,t,50),e.setLineWidth(2),e.setFontSize(14),e.setLineCap("round"),n.isDayHour?e.setFillStyle("#000"):e.setFillStyle("#fff"),e.setStrokeStyle("#ff9c00");var i=(t+5)/a.length,o=Math.max.apply({},a),r=Math.min.apply({},a),s=20/(o-r);o==r&&(s=0),e.moveTo(25,(o-a[0])*s+18),e.arc(26,(o-a[0])*s+18,0,0,2*Math.PI),e.fillText(a[0]+"°",18,(o-a[0])*s+12);for(var l=1;l<a.length;l++){var d=i*l+25,h=(o-a[l])*s+24,u=i*(l-1)+25,g=(o-a[l-1])*s+24;if(l<a.length-1)var p=i*(l+1)+25,f=(o-a[l+1])*s+24;else p=i*(l+1)+25,f=(o-a[l])*s+24;var y=c(u,g,d,h,p,f);e.quadraticCurveTo(y.x1,y.y1,y.x2,y.y2),e.arc(d,h,0,0,2*Math.PI),e.fillText(a[l]+"°",d-12,h-8)}e.stroke(),wx.drawCanvas({canvasId:"daytime",actions:e.getActions()})}(o.px(150*I.length),A),function(t,a){var e=wx.createContext();e.clearRect(0,0,t,50),e.setLineWidth(2),e.setFontSize(14),e.setLineCap("round"),n.isDayHour?e.setFillStyle("#000"):e.setFillStyle("#fff"),e.setStrokeStyle("#93A1E8");var i=(t+5)/a.length,o=Math.max.apply({},a),r=Math.min.apply({},a),s=20/(o-r);o==r&&(s=0),e.moveTo(25,(o-a[0])*s+3),e.arc(26,(o-a[0])*s+3,0,0,2*Math.PI),e.fillText(a[0]+"°",18,(o-a[0])*s+18);for(var l=1;l<a.length;l++){var d=i*l+25,h=(o-a[l])*s+3,u=i*(l-1)+25,g=(o-a[l-1])*s+3;if(l<a.length-1)var p=i*(l+1)+25,f=(o-a[l+1])*s+3;else p=i*(l+1)+25,f=(o-a[l])*s+3;var y=c(u,g,d,h,p,f);e.quadraticCurveTo(y.x1,y.y1,y.x2,y.y2),e.arc(d,h,0,0,2*Math.PI),e.fillText(a[l]+"°",d-12,h+18)}e.stroke(),wx.drawCanvas({canvasId:"night",actions:e.getActions()})}(o.px(150*I.length),P),S.unshift(a.daily[r-1]);var R=[];for(var b in a.daily)if(parseInt(b)>=r&&R.length<2){var q=e({},a.daily[b]);q.todayWeek=q.dayofweek,q.todayDate=q.shortday.split(".")[0]+"月"+q.shortday.split(".")[1]+"日",q.todayDateF=q.shortday.split(".")[0]+"/"+q.shortday.split(".")[1],parseInt(b)==r?q.dayofweek="今天":parseInt(b)==r+1&&(q.dayofweek="明天"),R.push(q)}var L=[];for(var b in a.daily)if(a.daily[b].temperature&&a.daily[b].weather&&L.length<3){var z=e({},a.daily[b]);if(parseInt(b)==r)z.dayofweek="今天",z.todayDateF=z.shortday.split(".")[0]+"/"+z.shortday.split(".")[1],L.push(z);else if(parseInt(b)==r-1){var j;z.dayofweek="昨天",(j=new Date).setTime(j.getTime()-864e5),z.todayDateF=(j.getMonth()+1<10?"0"+(j.getMonth()+1):j.getMonth()+1)+"/"+(j.getDate()<10?"0"+j.getDate():j.getDate()),L.push(z)}else a.daily[b].air&&a.daily[b].dayofweek&&(z.todayDateF=z.shortday.split(".")[0]+"/"+z.shortday.split(".")[1],z.todayWeek=z.dayofweek,L.push(z))}var G,H,B,E=0;function W(t){var a="";return"03"==t||"04"==t||"05"==t||"06"==t||"07"==t||"08"==t||"09"==t||"10"==t||"11"==t||"12"==t||"21"==t||"22"==t||"23"==t||"24"==t||"25"==t||"19"==t||"301"==t||"97"==t?a="rain":"13"!=t&&"14"!=t&&"15"!=t&&"16"!=t&&"17"!=t&&"26"!=t&&"27"!=t&&"28"!=t&&"302"!=t&&"98"!=t||(a="snow"),a}for(var b in a.daily)parseInt(b)>=r&&(G=a.daily[b].weather,H=void 0,B=void 0,H=G[0].substr(1),B=G[1].substr(1),(W(H)||W(B))&&E++);a.airdaily[0].aqil>1||a.airdaily[1].aqil;var N=[],O=a.daily[r+1];N.push(e({},a.daily[r-1])),N.push(e({},a.daily[r])),N.push(e({},O)),N.push(e({},a.daily[r+2]));var _=(new Date).getHours()<20;this.setData({tempArcImage:null}),this.hourlyWidth=o.px(140*f.length),a.rainfall&&a.radarImages.length>0?(this.radarImages=a.radarImages,this.radarCurrIdx=0,this.radarPlayCount=0,this.radar={begin:i.shortTime(new Date(6e4*a.radarImages[0].minute)),end:i.shortTime(new Date(6e4*a.radarImages[a.radarImages.length-1].minute)),progress:0,playing:!1}):this.radar={begin:"",end:"",progress:0,playing:!1},this.rainfall=a.rainfall,setTimeout((function(){if(o.drawTwoDayGraph(t.twoDayContext,N),o.drawAQIGraph(t.aqiContext,a.observe.air),o.drawHourlyGraph(t.tempContext,f,(function(){return t.onHourlyGraph()})),N.shift(),o.drawDay(t.nextdayContext,N),o.drawFiveDays(t.fiveDayContext,S),!h){var e=t,i=wx.createAnimation({timingFunction:"linear"});setTimeout((function(){i.opacity(.95).step(),e.setData({addTips:!0,isAndroid:n.android}),e.setData({animationData:i.export()}),setTimeout((function(){i.opacity(0).step(),e.setData({animationData:i.export()})}),4e3),setTimeout((function(){e.setData({addTips:!1})}),4500)}),500),h=!0}}),10),setTimeout((function(){t.getMapRegion()}),200);var U=!0;if(this.jumpTarget){var J="";switch(this.jumpTarget){case"air":J="/pages/air";break;case"rainfall":J="/pages/rainfall?force=1";break;case"fourty":J="/pages/fourty";break;case"detail":J="/pages/detail?day="+this.jumpExtra}U=!1,setTimeout((function(){wx.navigateTo({url:J})}),20),this.jumpExtra=null,this.jumpTarget=null,this.jumpDone=!0}this.jumpStatic&&(U=!1,this.jumpStatic=null);var V=parseInt(a.observe.air.aqi);V=V<=5?0:V<=200?10*parseInt((V+5)/10):V<=300?20*parseInt((V+10)/20):V<=500?40*parseInt((V+20)/40):500,this.registerAudioContext(a.location.station);var Q="",X=null;a.rainfall?(Q=a.precipitation.msg,X=a.precipitation):(Q=a.precipitation?a.precipitation.msg:"",X=null);var Y=["101270501","101190601","101080301","101120501","101280101","101090201","101010100","101170101","101160101","101060101","101110101","101180101","101100101","101070101","101130101","101080101","101121701","101120301","101090402","101080201","101080701","101050101","101170101","101081101","101310101","101030100","101150101","101090701","101040100","101200101","101090101","101290101","101090711","101070201","101210101","101120101"],Z=a.location.station,K={show:!1,city:"101010100"};for(M=0;M<Y.length;M++)(Z.substring(0,7)==Y[M].substring(0,7)||"10101"==Z.substring(0,5)&&Z.substring(0,5)==Y[M].substring(0,5)||"10103"==Z.substring(0,5)&&Z.substring(0,5)==Y[M].substring(0,5)||"10104"==Z.substring(0,5)&&Z.substring(0,5)==Y[M].substring(0,5))&&(K.show=!0,K.city=Y[M]);return{absday:r,airActived:r,observe:a.observe,nextday:O,location:n.currentLocation,alarms:l,daily5:I,daily2:R,daily3:L,hourly:f,tips:a.tips,dailyair:a.airdaily,precipitation:X,visible:U,authRequired:!1,error:!1,tempGraphWidth:this.hourlyWidth+15,scrollLeft:0,isDaytime:_,showTodayLife:_,showTodayMore:_,showRainfall:a.rainfall,showAirQuality:!0,video:n.video,typhoonObj:n.typhoonObj,airImgCode:V,isIos:n.isIos,isDayHour:n.isDayHour,rainTips:Q,rainNum:E,scrollNowLeft:T,cityId:a.location.station,huafenObj:K}},nextRadarImage:function(){null==this.radarImages||0==this.radarImages.length||d||(this.radarCurrIdx++,this.radar.playing=!0,this.radarCurrIdx>=this.radarImages.length&&(this.radarCurrIdx=0,this.radarPlayCount++,this.pauseRadarPlay()),this.radar.progress=this.radarCurrIdx/(this.radarImages.length-1),this.setData({radar:this.radar}),this.updateRadarGraph())},startRadarPlay:function(){var t=this;this.radarPlayIntv>-1&&clearInterval(this.radarPlayIntv),this.radar.playing=!0,this.setData({radar:this.radar}),this.radarPlayIntv=setInterval((function(){t.nextRadarImage()}),500)},pauseRadarPlay:function(){this.radarPlayIntv>-1&&(clearInterval(this.radarPlayIntv),this.radarPlayIntv=-1,this.radar.playing=!1,this.setData({radar:this.radar}))},onLoad:function(t){wx.getStorageSync("firstUser")?wx.setStorageSync("firstUser","next"):wx.setStorageSync("firstUser","first");var a=t.lat,e=t.lng,o=t.name,r=t.district,s=t.city,l=t.province,d=t.target,h=t.extra,c=t.widgetData,u=t.wxParamData,g=t.searchData,p=c?JSON.parse(decodeURIComponent(c)):null,f=u?JSON.parse(decodeURIComponent(u)):null,y=g?JSON.parse(decodeURIComponent(g)):null,m=null;if(wx.createInterstitialAd&&((m=wx.createInterstitialAd({adUnitId:"adunit-f950d1f9238f559e"})).onLoad((function(){})),m.onError((function(t){})),m.onClose((function(){}))),m&&m.show().catch((function(t){console.error(t)})),this.timerIdScroll=-1,p&&p.station&&p.city&&f&&f.slot_list){for(var v={},x=0;x<f.slot_list.length;x++)v[f.slot_list[x].key]=f.slot_list[x].value;var w=i.toAbsDay(new Date(v.begin_date)),C=i.toAbsDay(new Date(v.end_date)),T=i.toAbsDay();n.userSelect=!0,n.locationChanged=!0,console.log("load by station",p.station,p.city,p.district,p.province),n.station={id:p.station,province:p.province,city:p.city,district:p.district},w==C?w!=T&&console.log("go fifteen days page"):console.log("go fifteen days page")}else y&&y.station&&y.city?(n.userSelect=!0,n.locationChanged=!0,console.log("load by station",y.station,y.city,y.district,y.province),n.station={id:y.station,province:y.province,city:y.city,district:y.district},2==y.type&&console.log("go fifteen days page")):a&&e&&s&&(n.selectedLocation={lat:a,lng:e,name:o,district:r,city:s,province:l},n.userSelect=!0,n.locationChanged=!0,n.hideInBackground=!1);if(d){var k="";switch(d){case"airtips":k="/pages/air/tips";break;case"airlevel":k="/pages/air/level";break;case"airdiff":k="/pages/air/difference";break;case"airexplain":k="/pages/air/explain";break;case"rainlevel":k="/pages/rainfall/level";break;case"windlevel":k="/pages/wind/level";break;default:k=""}k?(wx.navigateTo({url:k}),this.jumpStatic=!0,this.jumpDone=!0):(this.jumpTarget=d,this.jumpExtra=h)}},onReady:function(){this.aqiContext=wx.createCanvasContext("aqiCanvas"),this.tempContext=wx.createCanvasContext("canvasTempArc"),this.twoDayContext=wx.createCanvasContext("twoDaysGraph"),this.nextdayContext=wx.createCanvasContext("nextdayGraph"),this.fiveDayContext=wx.createCanvasContext("canvasFive"),this.radarContext=wx.createMapContext("mapRadar"),this.radarGraph=wx.createCanvasContext("radarGraph")},onShow:function(){var t=this;this.aqiContext=wx.createCanvasContext("aqiCanvas"),this.tempContext=wx.createCanvasContext("canvasTempArc"),this.twoDayContext=wx.createCanvasContext("twoDaysGraph"),this.nextdayContext=wx.createCanvasContext("nextdayGraph"),this.fiveDayContext=wx.createCanvasContext("canvasFive"),this.radarContext=wx.createMapContext("mapRadar"),this.radarGraph=wx.createCanvasContext("radarGraph"),(null==n.currentLocation||n.locationChanged||n.hideInBackground)&&(n.hideInBackground&&!n.locationChanged||(this.dataTempstamp=0),n.data().then((function(){n.dataTempstamp!=t.dataTempstamp&&(t.setData(t.preprocess()),t.dataTempstamp=n.dataTempstamp)})).catch((function(a){a.authRequired?(t.setData({visible:!1,authRequired:!0}),wx.hideToast()):t.setData({visible:!1,error:!0})})),n.locationChanged=!1,n.hideInBackground=!1,null==this.jumpStatic&&this.jumpDone&&(this.setData({visible:!0}),this.jumpDone=null))},registerAudioContext:function(t){var a=this;this.innerAudioContext=wx.createInnerAudioContext(),this.innerAudioContext.src="https://wxvoice.weather.com.cn/voice/"+t+".mp3",this.innerAudioContext.onPlay((function(){console.log("播放中")})),this.innerAudioContext.onEnded((function(t){a.setData({isplay:!1}),console.log("i am onEnded")})),this.innerAudioContext.onError((function(t){console.log("播放音频失败"+t)})),this.innerAudioContext.onStop((function(t){console.log("播放结束!")}))},audioplay:function(){this.innerAudioContext.play(),this.setData({isplay:!0})},audiostop:function(){this.innerAudioContext.stop(),this.setData({isplay:!1})},onHide:function(){n.hideInBackground=!0,this.pauseRadarPlay(),this.innerAudioContext.stop()},onPullDownRefresh:function(){var t=this;n.dataStatus="invalid",n.data().then((function(){t.setData(t.preprocess()),t.dataTempstamp=n.dataTempstamp,wx.hideToast()}))},onShareAppMessage:function(){var t=(new Date).getHours(),a="";t>=7&&t<12?a="上午好，全新一天能量满，关注天气重健康":t>=12&&t<19?a="下午好，下午天气变化，关注有防范":a="晚上好，夜晚天气多变，请注意健康",a="中国天气";var e=n.currentLocation,i=e.lat,o=e.lng,r=e.name,s=e.district,l=e.city,d=e.province;return{title:a,path:"pages/index?lat=".concat(i,"&lng=").concat(o,"&name=").concat(r,"&district=").concat(s,"&city=").concat(l,"&province=").concat(d),success:function(t){},fail:function(t){}}},onTapAlarm:function(t){var a=t.currentTarget.dataset.name;wx.navigateTo({url:"/pages/alarm?name="+a})},onTapOpenSetting:function(t){var a=this;wx.openSetting({success:function(t){t.authSetting&&t.authSetting["scope.userLocation"]&&(n.authRequired=!1,a.onPullDownRefresh())}})},onTapDate:function(t){var a=this,e=t.currentTarget.dataset.day;i.toAbsDay();this.selectedDay=e,this.setData({airActived:e}),setTimeout((function(){o.drawAQIGraph(a.aqiContext,n.dataCooked.daily[e].air)}),10)},onTapTwoDaysGraph:function(t){var a=t.touches[0].clientX,e=(t.touches[0].clientY,i.toAbsDay()+1);a>o.px(354)&&wx.navigateTo({url:"/pages/detail?day="+e})},onTapTomorrow:function(t){var a=i.toAbsDay()+1;wx.navigateTo({url:"/pages/detail?day="+a})}},"onTapAlarm",(function(t){var a=t.currentTarget.dataset.name;wx.navigateTo({url:"/pages/alarm?name="+a})})),a(t,"getMapRegion",(function(){this.onRegionChange({type:"end",causedBy:"update"})})),a(t,"onRegionChange",(function(t){var a=this;if("end"==t.type&&("update"==t.causedBy||"scale"==t.causedBy)){var e=this;if(null==this.radarViewport){var i=wx.createSelectorQuery();i.select("#mapRadar").boundingClientRect(),i.exec((function(t){var a=t[0];a&&(e.radarViewport={x:a.left,y:a.top,width:a.width,height:a.height},e.drawRadarGraph())}))}setTimeout((function(){a.radarContext.getRegion({success:function(t){a.northeast={lat:t.northeast.latitude,lng:t.northeast.longitude},a.southwest={lat:t.southwest.latitude,lng:t.southwest.longitude},e.drawRadarGraph()}}),a.radarContext.getCenterLocation({success:function(t){a.center={lat:t.latitude,lng:t.longitude},e.drawRadarGraph()}})}),100)}})),a(t,"onMapUpdated",(function(t){console.log(t)})),a(t,"onPageScroll",(function(t){var a=this;this.rainfall&&t.scrollTop>300&&!this.radar.playing&&0==this.radarPlayCount&&this.startRadarPlay(),d=!0,this.timerIdScroll>-1&&clearTimeout(this.timerIdScroll),this.timerIdScroll=setTimeout((function(){d=!1,a.timerIdScroll=-1}),500)})),a(t,"onTapRadarPlay",(function(t){this.radar.playing?this.pauseRadarPlay():this.startRadarPlay()})),a(t,"onTapRadarZoomIn",(function(t){console.log("pop to browser"),wx.navigateTo({url:"/pages/rainfall/radar"})})),a(t,"onTapTodayMore",(function(t){this.data.isDaytime||this.setData({showTodayMore:!this.data.showTodayMore})})),a(t,"onTapTodayLife",(function(t){this.data.isDaytime||this.setData({showTodayLife:!this.data.showTodayLife})})),a(t,"onTapDay",(function(t){var a=i.toAbsDay(),e=t.currentTarget.dataset.absday,o=n.dataCooked.daily[e];o&&o.absday>=a&&wx.navigateTo({url:"/pages/detail?day="+e})})),a(t,"onTapDayCanvas",(function(t){var a=i.toAbsDay(),e=t.currentTarget.dataset.days,n=(t.currentTarget.dataset.left,t.changedTouches[0]),r=e[Math.floor(n.clientX/o.px(150))];r&&r.absday!=a&&wx.navigateTo({url:"/pages/detail?day="+r.absday})})),a(t,"onTapRetry",(function(t){this.setData({error:!1}),this.onShow()})),a(t,"videoErrorCallback",(function(t){console.log("视频错误信息:"),console.log(t.detail.errMsg)})),t)),new Promise((function(t,a){wx.request({url:"https://e.weather.com.cn/pubm/video_lianbo_2021.htm",header:{"content-type":"application/json"},success:function(a){t(JSON.parse(a.data.trim().substring(11,a.data.length-3)))},fail:function(t){a(t)}})})).then((function(t){var a={};if(t.data[0].url.length>0)var e=u(t.data[0].url);else e=u(t.data[1].url);var i=e.replace("vod","video"),o=i.substring(26,i.length),r=(new Date).getTime(),s=o+"jushi"+r,l=i+"?token="+n.makeMd5Code(s)+"&time="+r;a.picUrl="https://i.tq121.com.cn/i/picList/wf_spring_h.jpg",a.url=l,n.video=a})),new Promise((function(t,a){wx.request({url:"https://e.weather.com.cn/weChat/typhoonNull.json",header:{"content-type":"application/json"},success:function(a){t(a)},fail:function(t){a(t)}})})).then((function(t){n.typhoonObj=t.data})); 
 			}); 	require("pages/index.js");
 		__wxRoute = 'pages/birthday/birthday';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/birthday/birthday.js';	define("pages/birthday/birthday.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Page({data:{},onLoad:function(n){},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}}); 
 			}); 	require("pages/birthday/birthday.js");
 		__wxRoute = 'pages/weathericon/weathericon';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/weathericon/weathericon.js';	define("pages/weathericon/weathericon.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";getApp();Page({data:{navTab:["常规","雨雪","雾和霾","沙尘"],currentTab:0},onLoad:function(t){},onReady:function(){},onPullDownRefresh:function(){},onReachBottom:function(){this.getData()},onShareAppMessage:function(){},currentTab:function(t){this.data.currentTab!=t.currentTarget.dataset.idx&&this.setData({currentTab:t.currentTarget.dataset.idx})}}); 
 			}); 	require("pages/weathericon/weathericon.js");
 		__wxRoute = 'pages/newsvideo/newsvideo';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/newsvideo/newsvideo.js';	define("pages/newsvideo/newsvideo.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Page({data:{},onLoad:function(n){},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}}); 
 			}); 	require("pages/newsvideo/newsvideo.js");
 		__wxRoute = 'pages/newsvideo/newstop';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/newsvideo/newstop.js';	define("pages/newsvideo/newstop.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Page({data:{},onLoad:function(n){},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}}); 
 			}); 	require("pages/newsvideo/newstop.js");
 		__wxRoute = 'pages/index/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/index.js';	define("pages/index/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var a,t=require("../../@babel/runtime/helpers/defineProperty"),e=require("../../@babel/runtime/helpers/objectSpread2"),i=require("../../utils/util.js"),r=require("../../share/graph.js"),n=getApp(),s=(r.px,3e3),o=2601,h={lat:53.5606,lng:73.446},d=!1,l=!1,c=!1;Page((t(a={data:{observe:{},location:{},hourlyToday:[],hourlyNextday:[],alarms:[],precipitation:{},fourty:[[]],tips:{},scrollLeft:0,graphHeight:0,visible:!1,error:!1,todayRainSnow:!1,authRequired:!1,animationData:{},radar:{playing:!1,begin:"00:00",end:"00:00",progress:0}},onHourlyGraph:function(){var a=this;r.drawCanvasIntoImage("canvasTempArc",this,this.hourlyWidth,r.px(134)).then((function(t){a.setData({tempArcImage:t}),console.log("load saved snapshot:",t)})).catch((function(a){console.log("load saved snapshot failed",a)}))},drawImageAt:function(){if(!this.clearly){var a=this.radarGraph,t=this.radarImages[this.radarCurrIdx].file;t&&(a.imageSmoothingQuality="high",a.setGlobalAlpha(.6),a.drawImage(t,this.origin.x,this.origin.y,this.size.width,this.size.height,this.pdraw.x,this.pdraw.y,this.radarViewport.width,this.height),a.draw())}},drawRadarGraph:function(){if(null!=this.radarImages&&0!=this.radarImages.length&&null!=this.center&&null!=this.northeast&&null!=this.southwest&&null!=this.radarViewport){var a=i.toPixel(this.center,68.439,h),t=i.toPixel(this.northeast,68.439,h),e=i.toPixel(this.southwest,68.439,h);this.size={width:t.x-e.x,height:e.y-t.y},this.ratio=this.size.width/this.radarViewport.width,this.size.height=this.radarViewport.height*this.ratio,this.height=Math.min(this.size.height/this.ratio,o/this.ratio),this.origin={x:a.x-this.size.width/2,y:a.y-this.size.height/2},this.size.width=Math.min(s,this.size.width),this.size.height=Math.min(o,this.size.height),this.pdraw={x:0,y:0},this.origin.x<0&&(this.pdraw.x=-this.origin.x/this.ratio,this.origin.x=0),this.origin.y<0&&(this.pdraw.y=-this.origin.y/this.ratio,this.origin.y=0),this.center=null,this.northeast=null,this.southwest=null,this.clearly=!1,this.drawImageAt()}},updateRadarGraph:function(){this.origin&&this.drawImageAt()},preprocess:function(){for(var a=this,t=n.dataCooked,s=i.toAbsDay(),o=i.beginHourOfDay(),h=[],d={},c=null,u=0;u<t.alarm.length;u++)(c=t.alarm[u]).timestamp=i.dateFromString(c.time).getTime(),d[c.name]&&d[c.name].city||(d[c.name]=c);for(var p in d)h.unshift(d[p]);var g=[],y=null;for(u=0;u<24||g.length<6;u++)(y=t.hourly[o+u])&&y.weatherText&&((y=e({},y)).hour=24==u?(new Date).getDate()+"日"+u%24:u%24+"",g.push(y));var m=[],f=[];for(var v in t.daily)if(parseInt(v)>=s){if(m.length<5){var x=e({},t.daily[v]);parseInt(v)==s?x.dayofweek="今天":parseInt(v)==s+1&&(x.dayofweek="明天"),m.push(x)}f.length<6&&f.push(t.daily[v])}f.unshift(t.daily[s-1]);var w=t.airdaily[0].aqil>1||t.airdaily[1].aqil>1,C=[],T=t.daily[s+1];C.push(e({},t.daily[s-1])),C.push(e({},t.daily[s])),C.push(e({},T)),C.push(e({},t.daily[s+2]));var D=(new Date).getHours()<20;this.setData({tempArcImage:null}),this.hourlyWidth=r.px(140*g.length),t.rainfall&&t.radarImages.length>0?(this.radarImages=t.radarImages,this.radarCurrIdx=0,this.radarPlayCount=0,this.radar={begin:i.shortTime(new Date(6e4*t.radarImages[0].minute)),end:i.shortTime(new Date(6e4*t.radarImages[t.radarImages.length-1].minute)),progress:0,playing:!1}):this.radar={begin:"",end:"",progress:0,playing:!1},this.rainfall=t.rainfall,setTimeout((function(){if(r.drawTwoDayGraph(a.twoDayContext,C),r.drawAQIGraph(a.aqiContext,t.observe.air),r.drawHourlyGraph(a.tempContext,g,(function(){return a.onHourlyGraph()})),C.shift(),r.drawDay(a.nextdayContext,C),r.drawFiveDays(a.fiveDayContext,f),!l){var e=a,i=wx.createAnimation({timingFunction:"linear"});setTimeout((function(){i.opacity(.95).step(),e.setData({addTips:!0,isAndroid:n.android}),e.setData({animationData:i.export()}),setTimeout((function(){i.opacity(0).step(),e.setData({animationData:i.export()})}),4e3),setTimeout((function(){e.setData({addTips:!1})}),4500)}),500),l=!0}}),10),setTimeout((function(){a.getMapRegion()}),200);var I=!0;if(this.jumpTarget){var b="";switch(this.jumpTarget){case"air":b="/pages/air";break;case"rainfall":b="/pages/rainfall?force=1";break;case"fourty":b="/pages/fourty";break;case"detail":b="/pages/detail?day="+this.jumpExtra}I=!1,setTimeout((function(){wx.navigateTo({url:b})}),20),this.jumpExtra=null,this.jumpTarget=null,this.jumpDone=!0}return this.jumpStatic&&(I=!1,this.jumpStatic=null),{absday:s,airActived:s,observe:t.observe,nextday:T,location:n.currentLocation,alarms:h,daily5:m,hourly:g,tips:t.tips,dailyair:t.airdaily,precipitation:t.precipitation,visible:I,authRequired:!1,error:!1,tempGraphWidth:this.hourlyWidth,scrollLeft:0,isDaytime:D,showTodayLife:D,showTodayMore:D,showRainfall:t.rainfall,showAirQuality:w}},nextRadarImage:function(){null==this.radarImages||0==this.radarImages.length||d||(this.radarCurrIdx++,this.radar.playing=!0,this.radarCurrIdx>=this.radarImages.length&&(this.radarCurrIdx=0,this.radarPlayCount++,this.pauseRadarPlay()),this.radar.progress=this.radarCurrIdx/(this.radarImages.length-1),this.setData({radar:this.radar}),this.updateRadarGraph())},startRadarPlay:function(){var a=this;this.radarPlayIntv>-1&&clearInterval(this.radarPlayIntv),this.radar.playing=!0,this.setData({radar:this.radar}),this.radarPlayIntv=setInterval((function(){a.nextRadarImage()}),500)},pauseRadarPlay:function(){this.radarPlayIntv>-1&&(clearInterval(this.radarPlayIntv),this.radarPlayIntv=-1,this.radar.playing=!1,this.setData({radar:this.radar}))},onLoad:function(a){if(null!=wx.reLaunch){c=!0;var t=[];return Object.keys(a).map((function(e,i){t.push(encodeURIComponent(e)+"="+a[e])})),void wx.reLaunch({url:"/pages/index"+(t.length>0?"?"+t.join("&"):"")})}var e=a.lat,r=a.lng,s=a.name,o=a.district,h=a.city,d=a.province,l=a.target,u=a.extra,p=a.widgetData,g=a.wxParamData,y=a.searchData,m=p?JSON.parse(decodeURIComponent(p)):null,f=g?JSON.parse(decodeURIComponent(g)):null,v=y?JSON.parse(decodeURIComponent(y)):null;if(this.timerIdScroll=-1,m&&m.station&&m.city&&f&&f.slot_list){for(var x={},w=0;w<f.slot_list.length;w++)x[f.slot_list[w].key]=f.slot_list[w].value;var C=i.toAbsDay(new Date(x.begin_date)),T=i.toAbsDay(new Date(x.end_date)),D=i.toAbsDay();n.userSelect=!0,n.locationChanged=!0,console.log("load by station",m.station,m.city,m.district,m.province),n.station={id:m.station,province:m.province,city:m.city,district:m.district},C==T?C!=D&&console.log("go fifteen days page"):console.log("go fifteen days page")}else v&&v.station&&v.city?(n.userSelect=!0,n.locationChanged=!0,console.log("load by station",v.station,v.city,v.district,v.province),n.station={id:v.station,province:v.province,city:v.city,district:v.district},2==v.type&&console.log("go fifteen days page")):e&&r&&h&&(n.selectedLocation={lat:e,lng:r,name:s,district:o,city:h,province:d},n.userSelect=!0,n.locationChanged=!0,n.hideInBackground=!1);if(l){var I="";switch(l){case"airtips":I="/pages/air/tips";break;case"airlevel":I="/pages/air/level";break;case"airdiff":I="/pages/air/difference";break;case"airexplain":I="/pages/air/explain";break;case"rainlevel":I="/pages/rainfall/level";break;case"windlevel":I="/pages/wind/level";break;default:I=""}I?(wx.navigateTo({url:I}),this.jumpStatic=!0,this.jumpDone=!0):(this.jumpTarget=l,this.jumpExtra=u)}},onReady:function(){c||(this.aqiContext=wx.createCanvasContext("aqiCanvas"),this.tempContext=wx.createCanvasContext("canvasTempArc"),this.twoDayContext=wx.createCanvasContext("twoDaysGraph"),this.nextdayContext=wx.createCanvasContext("nextdayGraph"),this.fiveDayContext=wx.createCanvasContext("canvasFive"),this.radarContext=wx.createMapContext("mapRadar"),this.radarGraph=wx.createCanvasContext("radarGraph"))},onShow:function(){var a=this;c||(this.aqiContext=wx.createCanvasContext("aqiCanvas"),this.tempContext=wx.createCanvasContext("canvasTempArc"),this.twoDayContext=wx.createCanvasContext("twoDaysGraph"),this.nextdayContext=wx.createCanvasContext("nextdayGraph"),this.fiveDayContext=wx.createCanvasContext("canvasFive"),this.radarContext=wx.createMapContext("mapRadar"),this.radarGraph=wx.createCanvasContext("radarGraph"),(null==n.currentLocation||n.locationChanged||n.hideInBackground)&&(n.hideInBackground&&!n.locationChanged||(this.dataTempstamp=0),n.data().then((function(){n.dataTempstamp!=a.dataTempstamp&&(a.setData(a.preprocess()),a.dataTempstamp=n.dataTempstamp)})).catch((function(t){t.authRequired?(a.setData({visible:!1,authRequired:!0}),wx.hideToast()):a.setData({visible:!1,error:!0})})),n.locationChanged=!1,n.hideInBackground=!1,null==this.jumpStatic&&this.jumpDone&&(this.setData({visible:!0}),this.jumpDone=null)))},onHide:function(){c||(n.hideInBackground=!0,this.pauseRadarPlay())},onPullDownRefresh:function(){var a=this;if(!c){n.dataStatus="invalid",n.data().then((function(){a.setData(a.preprocess()),a.dataTempstamp=n.dataTempstamp,wx.hideToast()}))}},onShareAppMessage:function(){if(!c){var a=n.currentLocation,t=a.lat,e=a.lng,i=a.name,r=a.district,s=a.city,o=a.province;return{title:"中国天气",path:"pages/index?lat=".concat(t,"&lng=").concat(e,"&name=").concat(i,"&district=").concat(r,"&city=").concat(s,"&province=").concat(o),success:function(a){},fail:function(a){}}}},onTapAlarm:function(a){var t=a.currentTarget.dataset.name;wx.navigateTo({url:"/pages/alarm?name="+t})},onTapOpenSetting:function(a){var t=this;wx.openSetting({success:function(a){a.authSetting&&a.authSetting["scope.userLocation"]&&(n.authRequired=!1,t.onPullDownRefresh())}})},onTapDate:function(a){var t=this,e=a.currentTarget.dataset.day;i.toAbsDay();this.selectedDay=e,this.setData({airActived:e}),setTimeout((function(){r.drawAQIGraph(t.aqiContext,n.dataCooked.daily[e].air)}),10)},onTapTwoDaysGraph:function(a){var t=a.touches[0].clientX,e=(a.touches[0].clientY,i.toAbsDay()+1);t>r.px(354)&&wx.navigateTo({url:"/pages/detail?day="+e})},onTapTomorrow:function(a){var t=i.toAbsDay()+1;wx.navigateTo({url:"/pages/detail?day="+t})}},"onTapAlarm",(function(a){var t=a.currentTarget.dataset.name;wx.navigateTo({url:"/pages/alarm?name="+t})})),t(a,"getMapRegion",(function(){this.onRegionChange({type:"end",causedBy:"update"})})),t(a,"onRegionChange",(function(a){var t=this;if("end"==a.type&&("update"==a.causedBy||"scale"==a.causedBy)){var e=this;if(null==this.radarViewport){var i=wx.createSelectorQuery();i.select("#mapRadar").boundingClientRect(),i.exec((function(a){var t=a[0];t&&(e.radarViewport={x:t.left,y:t.top,width:t.width,height:t.height},e.drawRadarGraph())}))}setTimeout((function(){t.radarContext.getRegion({success:function(a){t.northeast={lat:a.northeast.latitude,lng:a.northeast.longitude},t.southwest={lat:a.southwest.latitude,lng:a.southwest.longitude},e.drawRadarGraph()}}),t.radarContext.getCenterLocation({success:function(a){t.center={lat:a.latitude,lng:a.longitude},e.drawRadarGraph()}})}),100)}})),t(a,"onMapUpdated",(function(a){console.log(a)})),t(a,"onPageScroll",(function(a){var t=this;this.rainfall&&a.scrollTop>300&&!this.radar.playing&&0==this.radarPlayCount&&this.startRadarPlay(),d=!0,this.timerIdScroll>-1&&clearTimeout(this.timerIdScroll),this.timerIdScroll=setTimeout((function(){d=!1,t.timerIdScroll=-1}),500)})),t(a,"onTapRadarPlay",(function(a){this.radar.playing?this.pauseRadarPlay():this.startRadarPlay()})),t(a,"onTapRadarZoomIn",(function(a){console.log("pop to browser"),wx.navigateTo({url:"/pages/rainfall/radar"})})),t(a,"onTapTodayMore",(function(a){this.data.isDaytime||this.setData({showTodayMore:!this.data.showTodayMore})})),t(a,"onTapTodayLife",(function(a){this.data.isDaytime||this.setData({showTodayLife:!this.data.showTodayLife})})),t(a,"onTapDay",(function(a){var t=i.toAbsDay(),e=a.currentTarget.dataset.absday,r=n.dataCooked.daily[e];r&&r.absday!=t&&wx.navigateTo({url:"/pages/detail?day="+e})})),t(a,"onTapDayCanvas",(function(a){var t=i.toAbsDay(),e=a.currentTarget.dataset.days,n=(a.currentTarget.dataset.left,a.changedTouches[0]),s=e[Math.floor(n.clientX/r.px(150))];s&&s.absday!=t&&wx.navigateTo({url:"/pages/detail?day="+s.absday})})),t(a,"onTapRetry",(function(a){this.setData({error:!1}),this.onShow()})),a)); 
 			}); 	require("pages/index/index.js");
 		__wxRoute = 'pages/fourty';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/fourty.js';	define("pages/fourty.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../@babel/runtime/helpers/objectSpread2"),e=require("../@babel/runtime/helpers/slicedToArray"),a=require("../share/graph.js"),n=require("../utils/util.js"),r=getApp();Page({data:{},drawTempGraph:function(t){var n=e(t,3),r=n[0],s=n[1],o=n[2];s.unshift(r[r.length-2],r[r.length-1]),s.push(o[0],o[1]),o.unshift(s[s.length-2],s[s.length-1]),a.drawTemps(this.graphTempContexts[0],r),a.drawTemps(this.graphTempContexts[1],s),a.drawTemps(this.graphTempContexts[2],o)},preprocess:function(){var e=n.toAbsDay(),s=(n.toAbsHour(),r.dataCooked),o=null,i=[[],[],[]],p=0,h=0,c=0,u=[[]],g=((new Date).getDay()||7)-1,l=new Date;l.setDate(l.getDate()-g);for(var d=0;d<g;d++)0==d?u[0].push({dayText:l.getMonth()+1+"月",isEmpty:!0}):u[0].push({dayText:l.getDate()+"",isEmpty:!0}),l.setDate(l.getDate()+1);var m=0,T=g,x=null,y=0,f=0,C=[];function w(t){var e="";return"03"==t||"04"==t||"05"==t||"06"==t||"07"==t||"08"==t||"09"==t||"10"==t||"11"==t||"12"==t||"21"==t||"22"==t||"23"==t||"24"==t||"25"==t||"19"==t||"301"==t||"97"==t?e="rain":"13"!=t&&"14"!=t&&"15"!=t&&"16"!=t&&"17"!=t&&"26"!=t&&"27"!=t&&"28"!=t&&"302"!=t&&"98"!=t||(e="snow"),e}function v(t){var e=t[0].substr(1),a=t[1].substr(1);return!(!w(e)&&!w(a))}for(var D in s.daily)c=parseInt(D),1==(o=new Date(864e5*c-288e5)).getDate()?s.daily[D].dayText=o.getMonth()+1+"月":s.daily[D].dayText=c==e?"今天":o.getDate()+"",(x=t({},s.daily[D])).ishint=s.tips[40].hintDay.indexOf(c)>-1,c>=e?(v(s.daily[D].weather)&&f++,x.isRainDay=v(s.daily[D].weather),C.push(parseInt(x.temperature[0])),u[m=Math.floor(T/7)]||(u[m]=[]),y>15||i[m].push(parseInt(x.temperature[0]),parseInt(x.temperature[1])),u[m].push(x),15==y&&(h=u[m].length),T++,y++):c==e-1&&(i[0].push(parseInt(x.temperature[0]),parseInt(x.temperature[1])),y++,p=T);var b=u.length-1;if(u[b].length<7){d=0;for(var M=7-u[b].length;d<M;d++)o.setDate(o.getDate()+1),u[b].push({dayText:o.getDate()+"",isEmpty:!0})}var S,A,I=0,_=0,j="";for(d=1;d<C.length;d++)C[d]-C[d-1]>=4&&I++,C[d]-C[d-1]<=-4&&_++;s.tips[40].tipsTrend.indexOf("未来40天")>-1?j=(S=0==I?"":"，"+I+"次升温")+(A=0==_?"":"，"+_+"次降温"):(j="未来40天有"+(S=0==I?"":"，"+I+"次升温")+(A=0==_?"":"，"+_+"次降温"),""==S&&""==A&&(j=""));var q=a.px,H=[{left:p*q(107),width:(7-p)*q(107)},{left:0,width:7*q(107)},{left:0,width:h*q(107)}];return{visible:!0,location:r.currentLocation,today:e,fourty:u,graphSize:H,tips:s.tips,tempStr:j,isDayHour:r.isDayHour,typhoonObj:r.typhoonObj,rainNum:f}},onLoad:function(t){wx.showShareMenu&&wx.showShareMenu({withShareTicket:!1})},onReady:function(){this.graphTempContexts=this.graphTempContexts||[],this.graphTempContexts.splice(0,this.graphTempContexts.length),this.graphTempContexts[0]=wx.createCanvasContext("graphTemp_0",this),this.graphTempContexts[1]=wx.createCanvasContext("graphTemp_1",this),this.graphTempContexts[2]=wx.createCanvasContext("graphTemp_2",this)},statementTips:function(){wx.showModal({title:"提示",content:"16-40天预报数据来源于国家气候中心，是根据全球数值天气预报模式客观预报系统加工而成，未经预报员主观订正，反应未来一段时间内天气变化趋势，具有一定的不确定性，供公众参考，欲知更加准确的天气预报需随时关注短期天气预报和最新预报信息更新。",showCancel:!1})},onShow:function(){var t=this;this.graphTempContexts=this.graphTempContexts||[],this.graphTempContexts.splice(0,this.graphTempContexts.length),this.graphTempContexts[0]=wx.createCanvasContext("graphTemp_0",this),this.graphTempContexts[1]=wx.createCanvasContext("graphTemp_1",this),this.graphTempContexts[2]=wx.createCanvasContext("graphTemp_2",this),r.data().then((function(){r.dataTempstamp!=t.dataTempstamp&&(t.setData(t.preprocess()),t.dataTempstamp=r.dataTempstamp)})).catch((function(t){console.log(t)})),r.locationChanged=!1},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){var t=r.currentLocation,e=t.lat,a=t.lng,n=t.name,s=t.district,o=t.city,i=t.province;return{title:"未来40天预报",path:"pages/index?target=fourty&lat=".concat(e,"&lng=").concat(a,"&name=").concat(n,"&district=").concat(s,"&city=").concat(o,"&province=").concat(i),success:function(t){},fail:function(t){}}},onTapDay:function(t){n.toAbsDay();var e=t.currentTarget.dataset.absday,a=r.dataCooked.daily[e];a&&a.temperature&&wx.navigateTo({url:"/pages/detail?day="+e})},onTapCanvas:function(t){var e=n.toAbsDay(),r=t.currentTarget.dataset.days,s=(t.currentTarget.dataset.left,t.changedTouches[0]),o=r[Math.floor(s.clientX/a.px(107))];o&&o.absday-e<15&&o.absday!=e&&wx.navigateTo({url:"/pages/detail?day="+o.absday})}}); 
 			}); 	require("pages/fourty.js");
 		__wxRoute = 'pages/alarm';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/alarm.js';	define("pages/alarm.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../data/alarms.js"),a=getApp();Page({data:{},onLoad:function(l){for(var o=l.name,n=a.dataCooked,t=[],i=null,r=null,c=0;c<n.alarm.length;c++)(i=n.alarm[c]).name==o&&(r=i,t.push(i),!r.city&&i.city&&(r=i));var d=[];if("00"!=r.acode){var s=e[r.acode],m=e.indices.indexOf(r.level);for(c=0;c<s.length;c++)s[c].undefine||d.push({color:e.color[c],colorCode:e.colorCode[c],level:e.level[c],notice:s[c].description,levelCode:e.levelCode[c]});this.setData({alarms:t,notice:s[m].undefine?"":s[m].notice.split(" ").join("\n"),levely:d,name:r.name})}else this.setData({alarms:t,notice:"",levely:d,name:r.name})}}); 
 			}); 	require("pages/alarm.js");
 		__wxRoute = 'pages/locate';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/locate.js';	define("pages/locate.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t,e,a,n,i,o,c=require("../@babel/runtime/helpers/interopRequireDefault"),s=require("../@babel/runtime/helpers/objectSpread2"),r=c(require("../utils/data.js")),u=getApp();Page({data:{locations:[],gpsLocation:{},searchResult:[],search:!1,focusInput:!1,visible:!0,authRequired:!1},onShow:function(){t=this,"first"==wx.getStorageSync("firstUser")?wx.getLocation({type:"gcj02",success:function(e){console.log("get location",e);var a=e.latitude,n=e.longitude;r.default.geodecode(a,n).then((function(e){var i={lat:a,lng:n,name:e.street||e.district,city:e.city,province:e.province,district:e.district};u.gpsLocation=s({},i),t.setData({gpsLocation:i,visible:!0,authRequired:!1})})).catch((function(t){console.log(t)}))},fail:function(e){u.authRequired&&t.setData({authRequired:!0,visible:!1})}}):u.gpsLocation&&u.gpsLocation.name?this.setData({gpsLocation:u.gpsLocation}):wx.getLocation({type:"gcj02",success:function(e){console.log("get location",e);var a=e.latitude,n=e.longitude;r.default.geodecode(a,n).then((function(e){var i={lat:a,lng:n,name:e.street||e.district,city:e.city,province:e.province,district:e.district};u.gpsLocation=s({},i),t.setData({gpsLocation:i,visible:!0,authRequired:!1})})).catch((function(t){console.log(t)}))},fail:function(e){u.authRequired&&t.setData({authRequired:!0,visible:!1})}}),this.loadCache()},onLoad:function(){},wxCurrentTap:function(t){"first"==wx.getStorageSync("firstUser")?(u.selectedLocation={lat:t.currentTarget.dataset.lat,lng:t.currentTarget.dataset.lon,name:t.currentTarget.dataset.name,province:t.currentTarget.dataset.province,city:t.currentTarget.dataset.city,district:t.currentTarget.dataset.district},console.log("switch to cached location"),this.pushAddress(u.selectedLocation),u.locationChanged=!0,u.userSelect=!0,u.backToTop=!0):(u.userSelect=!1,u.locationChanged=!0,console.log("switch to current gps location")),wx.navigateBack()},wxItemTap:function(t){u.selectedLocation={lat:t.currentTarget.dataset.lat,lng:t.currentTarget.dataset.lon,name:t.currentTarget.dataset.name,province:t.currentTarget.dataset.province,city:t.currentTarget.dataset.city,district:t.currentTarget.dataset.district},console.log("switch to cached location"),this.pushAddress(u.selectedLocation),u.locationChanged=!0,u.userSelect=!0,u.backToTop=!0,wx.navigateBack()},wxClearItem:function(t){var e=parseInt(t.target.id);this.removeByIndex(e)},onSearchFocus:function(t){this.onSearching=!0,this.setData({focusInput:!0})},onInputBlur:function(t){this.onSearching=!1,this.setData({search:!!this.inputValue,focusInput:!!this.inputValue})},onTapCancel:function(t){this.onSearching=!1,this.inputValue="",this.setData({search:!1,inputValue:"",focusInput:!1})},getSearch:(e=function(e){if(this.onSearching){var a=encodeURIComponent(e.detail.value);this.inputValue=a,a.length>0?r.default.geoseggest(a).then((function(e){if("success"===e.status&&e.result){var a=e.result.filter((function(t){if(t.location&&""!==t.location.lat)return t}));t.setData({searchResult:a,search:!0})}})).catch((function(t){console.error(t)})):t.setData({search:!1})}},a=100,i=e,o=!0,function(){var t=arguments,e=this;if(o)return i.apply(e,t),void(o=!1);n||(n=setTimeout((function(){clearTimeout(n),n=null,i.apply(e,t)}),a||1e3))}),updateCache:function(){wx.setStorage({key:"_history_locations",data:this.data.locations,success:function(t){console.log("update location cache success.")},fail:function(t){console.error("update location cache failed",t)}})},loadCache:function(){var t=this.data.locations,e=this;wx.getStorage({key:"_history_locations",success:function(a){t.splice(0,t.length),console.log("load cache success"),a.data.map((function(e){t.push(e)})),e.setData({locations:t})},fail:function(t){console.log("load cache failed",t)}})},pushAddress:function(t){var e=0,a=this.data.locations;a.some((function(a,n){return e=n,a.name==t.name&&a.city==t.city}))?this.popByIndex(e):(a.unshift(t),a.length>6&&a.pop(),this.updateCache())},popByIndex:function(t){var e=this.data.locations;e.unshift(e.splice(t,1)[0]),this.updateCache()},removeByIndex:function(t){var e=this.data.locations;e.splice(t,1),this.setData({locations:e}),this.updateCache()},onTapOpenSetting:function(t){wx.openSetting({success:function(t){t.authSetting&&t.authSetting["scope.userLocation"]&&(u.authRequired=!1)}})}}); 
 			}); 	require("pages/locate.js");
 		__wxRoute = 'pages/detail';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/detail.js';	define("pages/detail.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../@babel/runtime/helpers/objectSpread2"),a=require("../utils/util.js"),e=require("../share/graph.js"),o=getApp();Page({data:{visible:!1},onHourlyGraph:function(){var t=this;e.drawCanvasIntoImage("hourlyTempGraph",this,this.hourlyWidth,e.px(134)).then((function(a){t.setData({hourlyTempImage:a}),console.log("load saved snapshot:",a)})).catch((function(t){console.log("load saved snapshot failed",t)}))},preprocess:function(){var n=this,i=o.dataCooked,r=a.toAbsDay(),s=a.beginHourOfDay(this.day-r),h=i.daily[this.day],l=[],c=i.daily[this.day+1];this.day==r?this.title="今天  "+h.shortday:this.title=(this.day==r+1?"明天 ":h.dayofweek)+" "+h.shortday,wx.setNavigationBarTitle({title:this.title}),l.push(t({},i.daily[this.day-1])),l.push(t({},i.daily[this.day])),l.push(t({},c));for(var p=[],u=null,d=0;d<24;d++)(u=i.hourly[s+d])&&u.weatherText&&((u=t({},u)).hour=24==d?(new Date).getDate()+"日"+d%24+":00":d%24+":00",p.push(u));for(var y=[],f=0;f<p.length;f++)y.push(p[f].temperature);var v=p.length>1,x=p.length<10,m=(x?210:840)+"rpx";this.setData({hourlyTempImage:null}),this.hourlyWidth=e.px(x?210:140)*p.length;var g=140,C=52.5;x?(g=210,C=52.5):(g=140,C=35),function(t,a,e){var o=wx.createContext();o.setLineWidth(2),o.setFontSize(16),o.setLineCap("round"),o.setFillStyle("#635EE8"),o.setStrokeStyle("#B6C2FF");var n=(t+10)/a.length,i=Math.max.apply({},a),r=Math.min.apply({},a),s=40/(i-r);i==r&&(s=0),o.moveTo(e,(i-a[0])*s+20),o.arc(e,(i-a[0])*s+20,3,0,2*Math.PI),o.fillText(a[0]+"°",e-5,(i-a[0])*s+12);for(var h=1;h<a.length;h++){var l=n*h+e,c=(i-a[h])*s+20;o.lineTo(l,c),o.arc(l,c,3,0,2*Math.PI),o.fillText(a[h]+"°",l-10,c-7)}for(o.stroke(),o.closePath(),o.beginPath(),o.arc(e,(i-a[0])*s+20,1,0,2*Math.PI),o.setStrokeStyle("#fff"),o.stroke(),o.closePath(),h=1;h<a.length;h++){l=n*h+e,c=(i-a[h])*s+20;o.beginPath(),o.arc(l,c,1,0,2*Math.PI),o.setStrokeStyle("#fff"),o.stroke(),o.closePath()}wx.drawCanvas({canvasId:"hourLine",actions:o.getActions()})}(e.px(p.length*g),y,C),setTimeout((function(){h.air&&e.drawAQIGraph(n.aqiContext,h.air),e.drawDay(n.dayTempContext,l),v&&e.drawHourlyGraph(n.hourlyTempContext,p,(function(){return n.onHourlyGraph()}))}),10);var w=0;h.air&&(w=(w=parseInt(h.air.aqi))<=5?0:w<=200?10*parseInt((w+5)/10):w<=300?20*parseInt((w+10)/20):w<=500?40*parseInt((w+20)/40):500),console.log("widenMode"+x);var T,I,b,S=0;function D(t){var a="";return"03"==t||"04"==t||"05"==t||"06"==t||"07"==t||"08"==t||"09"==t||"10"==t||"11"==t||"12"==t||"21"==t||"22"==t||"23"==t||"24"==t||"25"==t||"19"==t||"301"==t||"97"==t?a="rain":"13"!=t&&"14"!=t&&"15"!=t&&"16"!=t&&"17"!=t&&"26"!=t&&"27"!=t&&"28"!=t&&"302"!=t&&"98"!=t||(a="snow"),a}for(var P in i.daily)parseInt(P)>=r&&(T=i.daily[P].weather,I=void 0,b=void 0,I=T[0].substr(1),b=T[1].substr(1),(D(I)||D(b))&&S++);return{visible:!0,location:o.currentLocation,day:h,showHourly:v,hourly:p,hourlyGraphWidth:this.hourlyWidth,istoday:this.day==r,widen:x,scrollLeft:m,isDayHour:o.isDayHour,typhoonObj:o.typhoonObj,airImgCode:w,rainNum:S,tips:i.tips}},onLoad:function(t){this.day=parseInt(t.day)||a.toAbsDay(),wx.showShareMenu&&wx.showShareMenu({withShareTicket:!1})},onReady:function(){this.dayTempContext=wx.createCanvasContext("dayTempGraph",this),this.hourlyTempContext=wx.createCanvasContext("hourlyTempGraph",this),this.aqiContext=wx.createCanvasContext("aqiCanvas",this)},onShow:function(){var t=this;this.dayTempContext=wx.createCanvasContext("dayTempGraph",this),this.hourlyTempContext=wx.createCanvasContext("hourlyTempGraph",this),this.aqiContext=wx.createCanvasContext("aqiCanvas",this),o.data().then((function(){o.dataTempstamp!=t.dataTempstamp&&(t.setData(t.preprocess()),t.dataTempstamp=o.dataTempstamp)})).catch((function(t){console.log(t)})),o.locationChanged=!1},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){var t=o.currentLocation,a=t.lat,e=t.lng,n=t.name,i=t.district,r=t.city,s=t.province;return{title:this.title,path:"pages/index?target=detail&lat=".concat(a,"&lng=").concat(e,"&name=").concat(n,"&district=").concat(i,"&city=").concat(r,"&province=").concat(s,"&extra=").concat(this.day),success:function(t){},fail:function(t){}}}}); 
 			}); 	require("pages/detail.js");
 		__wxRoute = 'pages/air';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/air.js';	define("pages/air.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../@babel/runtime/helpers/objectSpread2"),a=require("../@babel/runtime/helpers/toConsumableArray"),e=require("../share/graph.js"),o=require("../utils/util.js"),i=getApp(),r=[50,50,50,50,100,200],n=["#d8d8d8","#727272","rgba(229,229,229,0.7)","#f6f6f6","#ccc","#8e8e8e","#f2f2f2"],s=[["#ebf7e7","#51c116","#043300"],["#f7f2da","#e2b700","#333203"],["#f9ece4","#fd7e23","#3f2304"],["#f9e4e4","#ea3d56","#5e160e"],["#fce8ed","#97084c","#60071e"],["#f9eaf0","#7d0425","#720c35"]];function l(t){var a=r,e=0;t=parseInt(t);for(var o=0;o<a.length;o++){if(!(t>=a[o])){e+=t/a[o]*50;break}t-=a[o],e+=50}return e}Page({data:{weather:{},absday:0,actived:0,detail:{},daily:[],location:null,visible:!1,authRequired:!1,aqiHourly:!1},drawHourlyGraph:function(t,a,i){for(var r=e.px,l=this.hourlyContext,h={x:r(22),y:r(70)},u=r(670),y=u/24,c=r(50),d=r(8),f={},g=!1,p=0;p<t.length;p++)f[t[p].hours]=t[p],t[p].aqh&&p!=t.length-1&&(g=!0);this.setData({aqiHourly:g}),l.setFontSize(r(28)),l.textAlign="center",l.textBaseline="top";var x=i||o.beginHourOfDay(),v=(o.toAbsHour(),Math.min(t.length,24)),m=null,b=null,H=(p=0,x);for(p=0;H<x+v;H++,p++)(b=f[H])?(m=e.toColor(parseInt(b.aqi)),l.fillStyle=m[1],l.beginPath(),l.rect(h.x+y*p,h.y+a*c-r(b.aqh),y-r(2),r(b.aqh)),l.fill()):(l.fillStyle=n[3],l.beginPath(),l.rect(h.x+y*p,h.y,y-r(2),c*a),l.fill());l.strokeStyle=n[2],l.lineWidth=r(1),l.beginPath();for(p=0;p<a;p++)l.moveTo(h.x,h.y+c*p),l.lineTo(h.x+u,h.y+c*p);l.stroke(),l.strokeStyle=n[4],l.lineWidth=r(1),l.fillStyle=n[5],l.beginPath(),l.moveTo(h.x,h.y+c*a),l.lineTo(h.x+u,h.y+c*a);for(p=0;p<=24;p++)p%6==0&&(l.moveTo(h.x+y*p-(0==p?r(1):0),h.y+a*c-(0==p?r(8):0)),l.lineTo(h.x+y*p-(0==p?r(1):0),h.y+a*c+r(8)),l.fillText(p+"时",h.x+y*p,h.y+a*c+r(8)));l.moveTo(h.x+24*y,h.y+a*c-r(8)),l.lineTo(h.x+24*y,h.y+a*c+r(8)),l.stroke(),l.fillStyle=n[5],l.fillText("24时",h.x+24*y,h.y+a*c+r(8));for(p=0;p<a;p++)l.fillStyle=s[a-p-1][1],l.beginPath(),l.rect(h.x-d-r(6),h.y+c*p,d,c),l.fill();this.hourlyActions=l.actions,l.draw()},drawHourlyAddon:function(t){if(this.hourlyActions&&null!=t&&0!=t.aqi){var i=e.px,r=this.hourlyContext,s=i(22),l=(i(70),i(670)),h=l/24,u=i(50),y=this.maxSeg*u;if(r.actions=a(this.hourlyActions),t){var c=(t.hours-o.beginHourOfDay())%24,d=s+(c+.5)*h-i(2);r.lineStyle=n[4],r.lineWidth=i(4),r.beginPath(),r.moveTo(d,i(50)),r.lineTo(d,i(70)+(y-i(t.aqh))),r.stroke();var f=Math.min(s+l-i(300),Math.max(0,d-i(150)));r.fillStyle=n[6],r.beginPath(),e.roundRect(r,f,0,i(300),i(50),6),r.fill(),r.fillStyle="#000",r.setFontSize(i(32)),r.textAlign="center",r.textBaseline="top",r.fillText(c+"时 "+t.aqi+" "+t.aqid,f+i(150),i(6)),r.draw()}else r.draw()}},preprocess:function(){var a=this,r=o.toAbsDay(),n=o.toAbsHour(),s=i.dataCooked,h=this.absday||r,u=null,y=[],c={},d=[],f=[],g=o.beginHourOfDay(1);for(var p in s.hourly)(u=t({},s.hourly[p].air)).hours=p,s.hourly[p].air?(u.aqh=l(u.aqi),y.push(u),u.hours>=g?f.length<24&&f.push(u.aqi):d.push(u.aqi)):((u={aqi:0}).aqh=l(u.aqi),y.push(u),u.hours>=g?f.length<24&&f.push(u.aqi):d.push(u.aqi)),c[p]=u;var x=e.maxSegment(h==r?d:f);this.todayAQIs=d,this.nextdayAQIs=f,this.hourlyHeight=50*x+70+40,this.hourly=y,this.maxSeg=x,this.selectedDay=h,this.hourlyByHour=c;var v="fog";this.graphs={},this.graphs.fog={url:null},this.graphs.haze={url:null},this.graphs.dust={url:null},s.dust&&Array.isArray(s.dust)&&(s.dust.reverse(),this.graphs.dust=s.dust[0],v="dust"),s.haze&&Array.isArray(s.haze)&&(s.haze.reverse(),this.graphs.haze=s.haze[0],v="haze"),s.fog&&Array.isArray(s.fog)&&(s.fog.reverse(),this.graphs.fog=s.fog[0],v="fog"),setTimeout((function(){e.drawAQIGraph(a.aqiContext,i.dataCooked.daily[h].air),a.drawHourlyGraph(y,x,o.beginHourOfDay(h-r))}),10);var m=(new Date).getHours();setTimeout((function(){a.drawHourlyAddon(a.selectedDay==r&&m<23?a.hourlyByHour[n+1]:null)}),20);for(var b=[],H=0;H<s.airdaily.length;H++){var T=parseInt(s.airdaily[H].aqi);T=T<=5?0:T<=200?10*parseInt((T+5)/10):T<=300?20*parseInt((T+10)/20):T<=500?40*parseInt((T+20)/40):500,b.push(T)}return{absday:r,actived:h,airdaily:s.airdaily,detail:s.observe.air,observe:s.observe,weather:i.dataCooked.daily[this.selectedDay],location:i.currentLocation,hourlyHeight:this.hourlyHeight,visible:!0,typhoonObj:i.typhoonObj,authRequired:!1,nationType:v,nationSummary:this.graphs[v]?this.graphs[v].url:null,airImgCodeArray:b}},onLoad:function(t){var a=t.absday;this.absday=a,wx.showShareMenu&&wx.showShareMenu({withShareTicket:!1})},onReady:function(){this.aqiContext=wx.createCanvasContext("aqiCanvas"),this.hourlyContext=wx.createCanvasContext("hourlyCanvas")},onShow:function(){var t=this;this.aqiContext=wx.createCanvasContext("aqiCanvas"),this.hourlyContext=wx.createCanvasContext("hourlyCanvas"),i.data().then((function(){i.dataTempstamp!=t.dataTempstamp&&(t.setData(t.preprocess()),t.dataTempstamp=i.dataTempstamp)})).catch((function(t){console.log(t)})),i.locationChanged=!1},onHide:function(){i.hideInBackground=!0},onPullDownRefresh:function(){this.loadData().then((function(){wx.stopPullDownRefresh()}))},onTapDate:function(t){var a=this,r=t.currentTarget.dataset.day,n=o.toAbsDay(),s=e.maxSegment(n==r?this.todayAQIs:this.nextdayAQIs);this.hourlyHeight=50*s+70+40,this.maxSeg=s,this.selectedDay=r,this.setData({actived:r,hourlyHeight:this.hourlyHeight,weather:i.dataCooked.daily[r]}),setTimeout((function(){e.drawAQIGraph(a.aqiContext,i.dataCooked.daily[r].air),a.drawHourlyGraph(a.hourly,a.maxSeg,o.beginHourOfDay(r-n))}),10),setTimeout((function(){var t=(new Date).getHours(),e=o.toAbsHour();a.drawHourlyAddon(a.selectedDay==n&&t<23?a.hourlyByHour[e+1]:null)}),20)},onTouchMoveHourly:function(t){var a=e.px,o=a(22),i=(a(70),a(670)/24),r=t.changedTouches[0],n=Math.floor((r.x-o)/i),s=24*this.selectedDay-8+n,l=this.hourlyByHour[s];this.drawHourlyAddon(n>=0&&n<24?l:null)},onTouchStartHourly:function(t){this.onTouchMoveHourly(t)},onTouchEndHourly:function(t){var a=o.toAbsHour(),e=o.toAbsDay(),i=(new Date).getHours()>=23?null:this.hourlyByHour[a+1];this.drawHourlyAddon(this.selectedDay==e?i:null)},onTouchCancelHourly:function(t){this.onTouchEndHourly(t)},onTapType:function(t){var a=this,e=t.currentTarget.dataset.type;"aqi"==e?i.nationAQI().then((function(){console.log("aqi points"),a.setData({nationType:e,nationSummary:"",scale:Math.floor(10*getApp().rpxRatio)-2,aqiPoints:i.nationAQIPoints})})).catch((function(){console.log("aqi error"),a.setData({nationType:e,nationSummary:"",aqiPoints:null})})):this.setData({nationType:e,nationSummary:this.graphs[e]?this.graphs[e].url:null})},onShareAppMessage:function(t){if(i.currentLocation){var a=i.currentLocation,e=a.lat,o=a.lng,r=a.name,n=a.district,s=a.city,l=a.province;return{title:"空气质量",path:"pages/index?target=air&lat=".concat(e,"&lng=").concat(o,"&name=").concat(r,"&district=").concat(n,"&city=").concat(s,"&province=").concat(l),success:function(t){},fail:function(t){}}}return{title:"空气质量",path:"pages/index?target=air",success:function(t){},fail:function(t){}}},onTapOpenSetting:function(t){wx.openSetting({success:function(t){t.authSetting&&t.authSetting["scope.userLocation"]&&(i.authRequired=!1)}})}}); 
 			}); 	require("pages/air.js");
 		__wxRoute = 'pages/air/tips';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/air/tips.js';	define("pages/air/tips.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Page({onLoad:function(e){wx.showShareMenu&&wx.showShareMenu({withShareTicket:!1})},onShareAppMessage:function(e){return{title:"中国天气",path:"pages/index?target=airtips",success:function(e){},fail:function(e){}}}}); 
 			}); 	require("pages/air/tips.js");
 		__wxRoute = 'pages/air/level';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/air/level.js';	define("pages/air/level.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Page({onLoad:function(e){wx.showShareMenu&&wx.showShareMenu({withShareTicket:!1})},onShareAppMessage:function(e){return{title:"中国天气",path:"pages/index?target=airlevel",success:function(e){},fail:function(e){}}}}); 
 			}); 	require("pages/air/level.js");
 		__wxRoute = 'pages/air/difference';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/air/difference.js';	define("pages/air/difference.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Page({onLoad:function(e){wx.showShareMenu&&wx.showShareMenu({withShareTicket:!1})},onShareAppMessage:function(e){return{title:"中国天气",path:"pages/index?target=airdiff",success:function(e){},fail:function(e){}}}}); 
 			}); 	require("pages/air/difference.js");
 		__wxRoute = 'pages/air/explain';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/air/explain.js';	define("pages/air/explain.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Page({onLoad:function(e){wx.showShareMenu&&wx.showShareMenu({withShareTicket:!1})},onShareAppMessage:function(e){return{title:"中国天气",path:"pages/index?target=airexplain",success:function(e){},fail:function(e){}}}}); 
 			}); 	require("pages/air/explain.js");
 		__wxRoute = 'pages/wind/level';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/wind/level.js';	define("pages/wind/level.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";getApp();Page({data:{},onLoad:function(){wx.showShareMenu&&wx.showShareMenu({withShareTicket:!1})},onShareAppMessage:function(e){return{title:"中国天气",path:"pages/index?target=windlevel",success:function(e){},fail:function(e){}}}}); 
 			}); 	require("pages/wind/level.js");
 		__wxRoute = 'pages/rainfall/level';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/rainfall/level.js';	define("pages/rainfall/level.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";getApp();Page({data:{},onLoad:function(e){wx.showShareMenu&&wx.showShareMenu({withShareTicket:!1})},onShareAppMessage:function(e){return{title:"中国天气",path:"pages/index?target=rainlevel",success:function(e){},fail:function(e){}}}}); 
 			}); 	require("pages/rainfall/level.js");
 		__wxRoute = 'pages/rainfall/radar';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/rainfall/radar.js';	define("pages/rainfall/radar.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var a=require("../../utils/util.js"),t=require("../../share/graph.js"),r=(require("../../utils/geo.js"),getApp()),i=(t.px,3e3),e=2601,s={lat:53.5606,lng:73.446};Page({data:{polygons:null,circles:null,scale:8},clearRadarGraph:function(){var a=this.radarGraph;this.clearly=!0,a.setGlobalAlpha(.4),a.fillStyle="#ffffff",a.beginPath(),a.rect(0,0,1e3,1e3),a.fill(),a.draw()},drawImageAt:function(){if(!this.clearly){var a=this.radarGraph,t=this.radarImages[this.radarCurrIdx].file;t?(a.imageSmoothingQuality="high",a.setGlobalAlpha(.6),a.drawImage(t,this.origin.x,this.origin.y,this.size.width,this.size.height,this.pdraw.x,this.pdraw.y,this.radarViewport.width,this.height),a.draw()):console.error("url undefined")}},drawRadarGraph:function(){if(null!=this.radarImages&&0!=this.radarImages.length&&null!=this.center&&null!=this.northeast&&null!=this.southwest&&null!=this.radarViewport){var t=a.toPixel(this.center,68.439,s),r=a.toPixel(this.northeast,68.439,s),h=a.toPixel(this.southwest,68.439,s);this.size={width:r.x-h.x,height:h.y-r.y},this.ratio=this.size.width/this.radarViewport.width,this.size.height=this.radarViewport.height*this.ratio,this.height=Math.min(this.size.height/this.ratio,e/this.ratio),this.origin={x:t.x-this.size.width/2,y:t.y-this.size.height/2},this.size.width=Math.min(i,this.size.width),this.size.height=Math.min(e,this.size.height),this.pdraw={x:0,y:0},this.origin.x<0&&(this.pdraw.x=-this.origin.x/this.ratio,this.origin.x=0),this.origin.y<0&&(this.pdraw.y=-this.origin.y/this.ratio,this.origin.y=0),this.center=null,this.northeast=null,this.southwest=null,this.clearly=!1,this.drawImageAt()}},updateRadarGraph:function(){this.origin&&this.drawImageAt()},preprocess:function(){var t=this,i=r.dataCooked;return this.radarImages=i.radarImages,this.radarCurrIdx=0,this.radarPlayCount=0,this.radar={progress:0,playing:!1},this.radarImages&&this.radarImages.length>0&&(this.radar.begin=a.shortTime(new Date(6e4*i.radarImages[0].minute)),this.radar.end=a.shortTime(new Date(6e4*i.radarImages[i.radarImages.length-1].minute))),setTimeout((function(){t.getMapRegion(),t.startRadarPlay()}),500),{visible:!0,relocated:!1,radar:this.radar,location:r.currentLocation,iphonex:r.model.toLowerCase().indexOf("iphone x")>-1}},nextRadarImage:function(){null!=this.radarImages&&0!=this.radarImages.length&&(this.radarCurrIdx++,this.radar.playing=!0,this.radarCurrIdx>=this.radarImages.length&&(this.radarCurrIdx=0,this.radarPlayCount++,this.pauseRadarPlay()),this.radar.progress=this.radarCurrIdx/(this.radarImages.length-1),this.setData({radar:this.radar}),this.updateRadarGraph())},startRadarPlay:function(){var a=this;this.radarPlayIntv>-1&&clearInterval(this.radarPlayIntv),this.radar.playing=!0,this.setData({radar:this.radar}),this.radarPlayIntv=setInterval((function(){a.nextRadarImage()}),500)},pauseRadarPlay:function(){this.radarPlayIntv>-1&&(clearInterval(this.radarPlayIntv),this.radarPlayIntv=-1,this.radar.playing=!1,this.setData({radar:this.radar}))},onReady:function(){this.radarContext=wx.createMapContext("mapRadar"),this.radarGraph=wx.createCanvasContext("radarGraph")},onLoad:function(a){wx.hideShareMenu()},onShow:function(){var a=this;this.radarContext=wx.createMapContext("mapRadar"),this.radarGraph=wx.createCanvasContext("radarGraph"),r.data().then((function(){r.dataTempstamp!=a.dataTempstamp&&(a.setData(a.preprocess()),a.dataTempstamp=r.dataTempstamp)})).catch((function(a){console.log(a)}))},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(a){},getMapRegion:function(){this.onRegionChange({type:"end",causedBy:"update"})},onRegionChange:function(a){var t=this;if("begin"==a.type)this.clearRadarGraph();else if("end"==a.type){var r=this;if(null==this.radarViewport){var i=wx.createSelectorQuery();i.select("#mapRadar").boundingClientRect(),i.exec((function(a){var t=a[0];t&&(r.radarViewport={x:t.left,y:t.top,width:t.width,height:t.height},r.drawRadarGraph())}))}setTimeout((function(){t.radarContext.getRegion({success:function(a){t.northeast={lat:a.northeast.latitude,lng:a.northeast.longitude},t.southwest={lat:a.southwest.latitude,lng:a.southwest.longitude},r.drawRadarGraph()}}),t.radarContext.getCenterLocation({success:function(a){t.center={lat:a.latitude,lng:a.longitude},r.drawRadarGraph()}})}),100)}"end"==a.type&&"drag"==a.causedBy&&this.setData({relocated:!0})},onTapRadarPlay:function(a){this.radar.playing?this.pauseRadarPlay():this.startRadarPlay()},onTapRadarZoomOut:function(a){wx.navigateBack({})},onTapLocate:function(a){console.log(this.data.scale),this.setData({location:r.currentLocation,relocated:!1})},zoomOut:function(a){console.log("scale==="+this.data.scale),this.setData({scale:--this.data.scale})},zoomIn:function(a){console.log("scale==="+this.data.scale),this.setData({scale:++this.data.scale})}}); 
 			}); 	require("pages/rainfall/radar.js");
 		__wxRoute = 'pages/rainfall';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/rainfall.js';	define("pages/rainfall.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../utils/util.js"),a=(require("../share/graph.js"),getApp()),e={rain:["小雨","中雨","大雨","暴雨","大暴雨","   "],snow:["小雪","中雪","大雪","暴雪","大暴雪","   "]},r={rain:[.2,.3,.7,2.8,4],snow:[.04,.09,.17,.7,2.3]},i=3e3,n=2601,s={lat:53.5606,lng:73.446},h=0,o=0;function l(t,a){for(var e=r[a],i=0,n=0;n<e.length;n++){if(!(t>=e[n])){i+=t/e[n]*50;break}t-=e[n],i+=50}return i}function d(t,a,e,r){if(e&&r||(e=.2,r=.2),a<1)var i=t[0].x+(t[1].x-t[0].x)*e,n=t[0].y+(t[1].y-t[0].y)*e;else i=t[a].x+(t[a+1].x-t[a-1].x)*e,n=t[a].y+(t[a+1].y-t[a-1].y)*e;if(a>t.length-3)var s=t.length-1,h=t[s].x-(t[s].x-t[s-1].x)*r,o=t[s].y-(t[s].y-t[s-1].y)*r;else h=t[a+1].x-(t[a+2].x-t[a].x)*r,o=t[a+1].y-(t[a+2].y-t[a].y)*r;return{pa:{x:i,y:n},pb:{x:h,y:o}}}function u(t){return t*a.rpxRatio}Page({data:{},drawGraph:function(a,r,i,n){var s=this.preciContext,h=u(688),l=e[a.physical].slice(0,o).reverse(),g=u(26),c={start:l[0].length*g+u(6),end:h},p=(c.end-c.start)/(r.length-1),f=u(50)*o;s.setFontSize(g),s.setTextAlign("right"),s.setTextBaseline("middle"),s.setFillStyle("#8e8e8e"),s.beginPath(),s.setStrokeStyle("#e5e5e5"),s.setLineWidth(u(1));for(var x=0,m=0;m<l.length;m++)s.fillText(l[m],l[m].length*g,u(50)*(m+.5)),"   "!=l[m]&&(s.moveTo(c.start,u(50)*(m+1)+x),s.lineTo(c.end,u(50)*(m+1)+x)),m==l.length-2&&(s.stroke(),s.beginPath(),s.setStrokeStyle("#cccccc"),s.setLineWidth(u(2)),x+=1);var y,w,I=u(50)*m+x;y=-u(8),w=u(12),s.setTextBaseline("top"),s.setTextAlign("left");for(m=0;m<r.length;m++)0==m?(s.fillText(t.formatNumber(r[m].hour)+":"+t.formatNumber(r[m].minute),c.start+p*m+u(4),I+u(4)),s.setTextAlign("right"),s.moveTo(c.start+p*m,I+y),s.lineTo(c.start+p*m,I+w)):m==r.length-1&&(s.fillText(t.formatNumber(r[m].hour)+":"+t.formatNumber(r[m].minute),c.start+p*m-u(4),I+u(4)),s.moveTo(c.start+p*m,I+y),s.lineTo(c.start+p*m,I+w));s.stroke();var v=[],T=null;for(m=0;m<i.length;m++)v.push({x:c.start+p*m,y:Math.max(5,f-u(i[m]))});s.beginPath(),s.fillStyle="rgba(0,189,255,.2)",s.moveTo(v[0].x,v[0].y);for(m=1;m<v.length;m++)T=d(v,m-1),s.bezierCurveTo(T.pa.x,Math.min(T.pa.y,f+x),T.pb.x,Math.min(T.pb.y,f+x),v[m].x,v[m].y);s.lineTo(v[v.length-1].x,f+x),s.lineTo(v[0].x,f+x),s.lineTo(v[0].x,v[0].y),s.fill(),s.beginPath(),s.setStrokeStyle("rgba(0,73,178,.7)"),s.setLineWidth(u(3)),s.moveTo(v[0].x,v[0].y);for(m=1;m<v.length;m++)T=d(v,m-1),s.bezierCurveTo(T.pa.x,Math.min(T.pa.y,f),T.pb.x,Math.min(T.pb.y,f),v[m].x,v[m].y);s.stroke(),s.draw()},drawImageAt:function(){if(!this.clearly&&this.radarImages&&this.radarImages[this.radarCurrIdx]){var t=this.radarGraph,a=this.radarImages[this.radarCurrIdx].file;a?(t.imageSmoothingQuality="high",t.setGlobalAlpha(.6),t.drawImage(a,this.origin.x,this.origin.y,this.size.width,this.size.height,this.pdraw.x,this.pdraw.y,this.radarViewport.width,this.height),t.draw()):console.error("url undefined")}},drawRadarGraph:function(){if(null!=this.radarImages&&null!=this.center&&null!=this.northeast&&null!=this.southwest&&null!=this.radarViewport){var a=t.toPixel(this.center,68.439,s),e=t.toPixel(this.northeast,68.439,s),r=t.toPixel(this.southwest,68.439,s);this.size={width:e.x-r.x,height:r.y-e.y},this.ratio=this.size.width/this.radarViewport.width,this.size.height=this.radarViewport.height*this.ratio,this.height=Math.min(this.size.height/this.ratio,n/this.ratio),this.origin={x:a.x-this.size.width/2,y:a.y-this.size.height/2},this.size.width=Math.min(i,this.size.width),this.size.height=Math.min(n,this.size.height),this.pdraw={x:0,y:0},this.origin.x<0&&(this.pdraw.x=-this.origin.x/this.ratio,this.origin.x=0),this.origin.y<0&&(this.pdraw.y=-this.origin.y/this.ratio,this.origin.y=0),this.center=null,this.northeast=null,this.southwest=null,this.clearly=!1,this.drawImageAt()}},updateRadarGraph:function(){this.origin&&this.drawImageAt()},preprocess:function(){var e=this,i=a.dataCooked,n=[];if(0==i.radarImages.length){for(var s=a.dataRaw,d=a.cache,u=0;u<s.radar.length;u++)i.radarImages.push(s.radar[u]),d.localized(u,s.radar[u].url).then((function(t){i.radarImages[t.id].file=t.file}));i.radarImages.length>0&&n.push(new Date(6e4*i.radarImages[0].minute),new Date(6e4*i.radarImages[i.radarImages.length-1].minute))}else n.push(new Date(6e4*i.radarImages[0].minute),new Date(6e4*i.radarImages[i.radarImages.length-1].minute));if(i.precipitation){var g=i.precipitation,c=[],p=[],f=null;g.rainSnow="未来2小时不会下雨"!=g.msg;for(u=0;u<g.times.length;u++)f=t.dateFromString(g.times[u]),c.push({hour:f.getHours(),minute:f.getMinutes()}),p.push(g.values[u]);Math.min.apply(null,p);var x=Math.max.apply(null,p),m=function(t,a){for(var e=r[a],i=t,n=0,s=0;s<e.length&&(n=s+1,!((i-=e[s])<e[s]));s++);return i>0&&n++,{level:n=Math.max(3,n),height:50*n+34}}(x,g.ph),y=m.level,w=m.height;h=w,o=y;for(u=0;u<p.length;u++)p[u]=l(p[u],g.ph);0==x&&(i.observe.weatherText.indexOf("雪")>-1||parseInt(i.observe.temperature)<-2)&&(g.ph="snow"),setTimeout((function(){e.drawGraph({physical:g.ph},c,p,n)}),10)}return this.radarImages=i.radarImages,this.radarCurrIdx=0,this.radarPlayCount=0,this.radar={progress:0,playing:!1},n.length>0&&(this.radar.begin=t.shortTime(n[0]),this.radar.end=t.shortTime(n[1])),setTimeout((function(){e.getMapRegion(),e.startRadarPlay()}),100),{visible:!0,location:a.currentLocation,precipitation:i.precipitation,graphHeight:h,showPredictInfo:!1,showRadarInfo:!1,radar:this.radar}},nextRadarImage:function(){null!=this.radarImages&&0!=this.radarImages.length&&(this.radarCurrIdx++,this.radar.playing=!0,this.radarCurrIdx>=this.radarImages.length&&(this.radarCurrIdx=0,this.radarPlayCount++,this.pauseRadarPlay()),this.radar.progress=this.radarCurrIdx/(this.radarImages.length-1),this.setData({radar:this.radar}),this.updateRadarGraph())},startRadarPlay:function(){var t=this;this.radarPlayIntv>-1&&clearInterval(this.radarPlayIntv),this.radar.playing=!0,this.setData({radar:this.radar}),this.radarPlayIntv=setInterval((function(){t.nextRadarImage()}),500)},pauseRadarPlay:function(){this.radarPlayIntv>-1&&(clearInterval(this.radarPlayIntv),this.radarPlayIntv=-1,this.radar.playing=!1,this.setData({radar:this.radar}))},onLoad:function(t){var a=t.force;this.force=a,wx.showShareMenu&&wx.showShareMenu({withShareTicket:!1})},onReady:function(){this.radarGraph=wx.createCanvasContext("radarGraph"),this.radarContext=wx.createMapContext("mapRadar"),this.preciContext=wx.createCanvasContext("preciCanvas")},onShow:function(){var t=this;this.radarGraph=wx.createCanvasContext("radarGraph"),this.radarContext=wx.createMapContext("mapRadar"),this.preciContext=wx.createCanvasContext("preciCanvas"),a.data().then((function(){a.dataTempstamp!=t.dataTempstamp&&(t.setData({location:a.currentLocation}),setTimeout((function(){t.setData(t.preprocess())}),300),t.dataTempstamp=a.dataTempstamp)})).catch((function(t){console.log(t)})),a.locationChanged=!1},onHide:function(){this.pauseRadarPlay()},onPullDownRefresh:function(t){},getMapRegion:function(){this.onRegionChange({type:"end",causedBy:"update"})},onRegionChange:function(t){var a=this;if("end"==t.type&&("update"==t.causedBy||"scale"==t.causedBy)){var e=this;if(null==this.radarViewport){var r=wx.createSelectorQuery();r.select("#mapRadar").boundingClientRect(),r.exec((function(t){var a=t[0];a&&(e.radarViewport={x:a.left,y:a.top,width:a.width,height:a.height},e.drawRadarGraph())}))}setTimeout((function(){a.radarContext.getRegion({success:function(t){a.northeast={lat:t.northeast.latitude,lng:t.northeast.longitude},a.southwest={lat:t.southwest.latitude,lng:t.southwest.longitude},e.drawRadarGraph()}}),a.radarContext.getCenterLocation({success:function(t){a.center={lat:t.latitude,lng:t.longitude},e.drawRadarGraph()}})}),100)}},onTapRadarPlay:function(t){this.radar.playing?this.pauseRadarPlay():this.startRadarPlay()},onTapRadarZoomIn:function(t){console.log("pop to browser"),wx.navigateTo({url:"/pages/rainfall/radar"})},onTapTogglePredictTips:function(t){this.setData({showPredictInfo:!this.data.showPredictInfo})},onTapClosePredictInfo:function(t){t.touches[0].clientX>330&&this.setData({showPredictInfo:!this.data.showPredictInfo})},onTapToggleRadarTips:function(t){this.setData({showRadarInfo:!this.data.showRadarInfo})},onTapCloseRadarInfo:function(t){t.touches[0].clientX>330&&this.setData({showRadarInfo:!this.data.showRadarInfo})},onShareAppMessage:function(t){var e=a.currentLocation,r=e.lat,i=e.lng,n=e.name,s=e.district,h=e.city,o=e.province;return{title:"未来2小时降水",path:"pages/index?target=rainfall&lat=".concat(r,"&lng=").concat(i,"&name=").concat(n,"&district=").concat(s,"&city=").concat(h,"&province=").concat(o),success:function(t){},fail:function(t){}}}}); 
 			}); 	require("pages/rainfall.js");
 		__wxRoute = 'pages/more';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/more.js';	define("pages/more.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";getApp();Page({data:{},onLoad:function(){}}); 
 			}); 	require("pages/more.js");
 		__wxRoute = 'pages/contentNList';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/contentNList.js';	define("pages/contentNList.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var n=getApp();Page({data:{newsList:""},onLoad:function(o){this.setData({newsList:n.typhoonObj.newsList})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){},preprocess:function(){}}); 
 			}); 	require("pages/contentNList.js");
 		__wxRoute = 'pages/contentVList';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/contentVList.js';	define("pages/contentVList.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var n=getApp();Page({data:{videoList:""},onLoad:function(o){this.setData({videoList:n.typhoonObj.videoList})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}}); 
 			}); 	require("pages/contentVList.js");
 		__wxRoute = 'pages/aboutUs';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/aboutUs.js';	define("pages/aboutUs.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Page({data:{},phoneCall:function(n){wx.makePhoneCall({phoneNumber:n.currentTarget.dataset.replyPhone,success:function(){console.log("成功拨打电话")}})},onLoad:function(n){},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}}); 
 			}); 	require("pages/aboutUs.js");
 		__wxRoute = 'pages/contactUs';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/contactUs.js';	define("pages/contactUs.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Page({data:{},phoneCall:function(n){wx.makePhoneCall({phoneNumber:n.currentTarget.dataset.replyPhone,success:function(){console.log("成功拨打电话")}})},onLoad:function(n){},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}}); 
 			}); 	require("pages/contactUs.js");
 		__wxRoute = 'pages/saveimg';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/saveimg.js';	define("pages/saveimg.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../@babel/runtime/helpers/defineProperty");getApp();Page({data:e({img:"../img/gobg.png",wechat:"../img/wechat.png",quan:"../img/quan.png",code:"E7AI98",inputValue:"",maskHidden:!1,name:"",touxiang:""},"code","E7A93C"),bindKeyInput:function(e){this.setData({inputValue:e.detail.value})},btnclick:function(){var e=this.data.inputValue;wx.showToast({title:e,icon:"none",duration:2e3})},onLoad:function(e){var t=this,n=this;wx.getUserInfo({success:function(e){console.log(e.userInfo,"huoqudao le "),t.setData({name:e.userInfo.nickName}),wx.downloadFile({url:e.userInfo.avatarUrl,success:function(e){200===e.statusCode&&(console.log(e,"reererererer"),n.setData({touxiang:e.tempFilePath}))}})}})},createNewImg:function(){var e=this,t=wx.createCanvasContext("mycanvas");t.setFillStyle("#ffe200"),t.fillRect(0,0,375,667);t.drawImage("/img/gobg.png",0,0,375,183);console.log("/img/01.png","path1");t.drawImage("/img/txquan.png",126,186,120,120);t.setFontSize(24),t.setFillStyle("#333333"),t.setTextAlign("center"),t.fillText("张晓通",185,340),t.stroke(),t.setFontSize(14),t.setFillStyle("#333333"),t.setTextAlign("center"),t.fillText("邀请你一起去吃面",185,370),t.stroke(),t.drawImage("/img/heise.png",48,390,280,84),t.setFontSize(40),t.setFillStyle("#ffe200"),t.setTextAlign("center"),t.fillText(e.data.inputValue,185,435),t.stroke(),t.drawImage("/img/wenziBg.png",25,520,184,82),t.setFontSize(12),t.setFillStyle("#333"),t.setTextAlign("left"),t.fillText("进入小程序输入朋友的邀请",35,540),t.stroke(),t.setFontSize(12),t.setFillStyle("#333"),t.setTextAlign("left"),t.fillText("码，朋友和你各自获得通用",35,560),t.stroke(),t.setFontSize(12),t.setFillStyle("#333"),t.setTextAlign("left"),t.fillText("优惠券1张哦~",35,580),t.stroke(),t.drawImage("/img/wenxin.png",248,578,90,25),t.arc(186,246,50,0,2*Math.PI),t.strokeStyle="#ffe200",t.clip(),t.drawImage("/img/01.png",136,196,100,100),t.draw(),setTimeout((function(){wx.canvasToTempFilePath({canvasId:"mycanvas",success:function(t){var n=t.tempFilePath;e.setData({imagePath:n,canvasHidden:!0})},fail:function(e){console.log(e)}})}),200)},baocun:function(){var e=this;wx.saveImageToPhotosAlbum({filePath:e.data.imagePath,success:function(t){wx.showModal({content:"图片已保存到相册，赶紧晒一下吧~",showCancel:!1,confirmText:"好的",confirmColor:"#333",success:function(t){t.confirm&&(console.log("用户点击确定"),e.setData({maskHidden:!1}))},fail:function(e){console.log(11111)}})}})},guanbi:function(){this.setData({maskHidden:!1})},formSubmit:function(e){var t=this;this.setData({maskHidden:!1}),wx.showToast({title:"图片生成中...",icon:"loading",duration:1e3}),setTimeout((function(){wx.hideToast(),t.createNewImg(),t.setData({maskHidden:!0})}),1e3)},onReady:function(){},onShow:function(){var e=this,t=this;wx.getUserInfo({success:function(n){console.log(n.userInfo,"huoqudao le "),e.setData({name:n.userInfo.nickName}),wx.downloadFile({url:n.userInfo.avatarUrl,success:function(e){200===e.statusCode&&(console.log(e,"reererererer"),t.setData({touxiang:e.tempFilePath}))}})}})},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(e){return{title:"这个是我分享出来的东西",success:function(e){console.log(e,"转发成功")},fail:function(e){console.log(e,"转发失败")}}}}); 
 			}); 	require("pages/saveimg.js");
 		__wxRoute = 'pages/adslotId';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/adslotId.js';	define("pages/adslotId.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var n=getApp();Page({data:{adPages:""},onLoad:function(n){},onReady:function(){},onShow:function(){this.setData({adPages:n.typhoonObj.adPages})},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}}); 
 			}); 	require("pages/adslotId.js");
 		__wxRoute = 'pages/tuia/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/tuia/index.js';	define("pages/tuia/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var a=require("../../@babel/runtime/helpers/objectSpread2"),t=function(a,t){var n="a_oId=".concat(t);return-1!==a.indexOf("?")?a+"&".concat(n):a+"?".concat(n)},n=function(a,t){t._t=Date.now();var n=Object.keys(t).map((function(a){return"".concat(a,"=").concat(encodeURIComponent(t[a]))})).join("&"),e="https://activity.yuyiya.com"+a+"?".concat(n);console.log("http",e),wx.getImageInfo({src:e})};Page({data:{log:null,appConfig:null,bgImage:"https://yun.tuisnake.com/h5-mani/wxapplandpage1/7845a013-f58a-4018-9160-651357127a83.png",btnImage:"https://yun.tuisnake.com/h5-mani/wxapplandpage1/f174eac0-bbde-437f-a45b-8c74811e74f4.png"},onLoad:function(a){var n=a.appId,e=a.url,o=a.orderId,i=a.consumerId,p=a.slotId,l=a.deviceId,s=a.userId,g=a.wxAppId,c=a.wxAppPath,r=a.bgImage,d=a.btnImage,u=a.title;c=unescape(c),r&&this.setData({bgImage:unescape(r),btnImage:unescape(d)}),this.data.appConfig={appId:g,path:t(c,o),extraData:{}},u?wx.setNavigationBarTitle({title:unescape(u)}):wx.setNavigationBarTitle({title:"天天领好礼"});var I=function(){var a=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";if(-1===a.indexOf("?"))return{};var t=a.split("?")[1],n=t.split("&"),e={};return n.forEach((function(a){var t=a.split("=");e[t[0]]=t[1]})),e}(e=unescape(e)).id;this.data.log={url:encodeURIComponent(e),cid:i,tuiaId:o,oId:o,landId:I,slotId:p,deviceId:l,appId:n,userId:s},this.singleExp({typeData:{type:7,url:"/log/inner"},json:this.data.log}),this.singleExp({typeData:{type:49,url:"/log/landLog"},json:this.data.log})},openApp:function(){var t=this;this.singleClk({typeData:{type:110,url:"/log/landLog"},json:a(a({},this.data.log),{},{location:5,sign_type:"expose"})});var n=this.data.appConfig;wx.navigateToMiniProgram?wx.navigateToMiniProgram({appId:n.appId,path:n.path,extraData:n.extraData,success:function(){t.singleClk({typeData:{type:110,url:"/log/landLog"},json:a(a({},t.data.log),{},{location:1,sign_type:"click"})})},fail:function(){t.singleClk({typeData:{type:110,url:"/log/landLog"},json:a(a({},t.data.log),{},{location:3,sign_type:"click"})})}}):wx.showModal({title:"提示",content:"当前微信版本过低，无法使用该功能，请升级到最新微信版本后重试。"})},singleExp:function(a){var t=a.json,e=a.typeData;if(console.log("singleExp",t,e),t.oId){var o=e.url,i=e.type;n(o,{type:i,json:JSON.stringify(t)})}},singleClk:function(t){var e=t.json,o=t.typeData;if(console.log("singleClk",e,o),e.oId){var i=o.url,p=o.type;n(i,{type:p,json:JSON.stringify(a(a({},e),{},{group:1}))})}}}); 
 			}); 	require("pages/tuia/index.js");
 		__wxRoute = 'pages/zsDetail/xiche';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/zsDetail/xiche.js';	define("pages/zsDetail/xiche.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Page({data:{cityId:"101010100"},onLoad:function(n){this.setData({cityId:n.cityId})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}}); 
 			}); 	require("pages/zsDetail/xiche.js");
 		__wxRoute = 'pages/zsDetail/ganmao';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/zsDetail/ganmao.js';	define("pages/zsDetail/ganmao.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Page({data:{cityId:"101010100",type:"gm"},onLoad:function(n){this.setData({cityId:n.cityId,type:n.type})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}}); 
 			}); 	require("pages/zsDetail/ganmao.js");
 		__wxRoute = 'pages/zsDetail/wuran';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/zsDetail/wuran.js';	define("pages/zsDetail/wuran.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Page({data:{cityId:"101010100"},onLoad:function(n){this.setData({cityId:n.cityId})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}}); 
 			}); 	require("pages/zsDetail/wuran.js");
 		__wxRoute = 'pages/zsDetail/huafen';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/zsDetail/huafen.js';	define("pages/zsDetail/huafen.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Page({data:{cityId:"101010100"},onLoad:function(n){this.setData({cityId:n.cityId})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}}); 
 			}); 	require("pages/zsDetail/huafen.js");
 		__wxRoute = 'pages/zsDetail/guomin';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/zsDetail/guomin.js';	define("pages/zsDetail/guomin.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Page({data:{cityId:"101010100"},onLoad:function(n){this.setData({cityId:n.cityId})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}}); 
 			}); 	require("pages/zsDetail/guomin.js");
 		__wxRoute = 'pages/zsDetail/yundong';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/zsDetail/yundong.js';	define("pages/zsDetail/yundong.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Page({data:{lat:"39.94872260066795",lng:"116.33551099169459"},onLoad:function(n){this.setData({lat:n.lat,lng:n.lng})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}}); 
 			}); 	require("pages/zsDetail/yundong.js");
 		__wxRoute = 'pages/zsDetail/ziwaixian';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/zsDetail/ziwaixian.js';	define("pages/zsDetail/ziwaixian.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Page({data:{lat:"39.94872260066795",lng:"116.33551099169459"},onLoad:function(n){this.setData({lat:n.lat,lng:n.lng})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}}); 
 			}); 	require("pages/zsDetail/ziwaixian.js");
 		__wxRoute = 'pages/zsDetail/fankui';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/zsDetail/fankui.js';	define("pages/zsDetail/fankui.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Page({data:{cityId:"101010100",lng:"116.391",lat:"39.904"},onLoad:function(n){this.setData({cityId:n.cityId,lng:n.lng,lat:n.lat})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}}); 
 			}); 	require("pages/zsDetail/fankui.js");
 	