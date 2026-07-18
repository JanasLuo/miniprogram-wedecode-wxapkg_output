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
Z([[7],[3,'showModal']])
Z([3,'modal-content'])
Z([[7],[3,'showModalClose']])
})(__WXML_GLOBAL__.ops_cached.$gwx_1);return __WXML_GLOBAL__.ops_cached.$gwx_1
}
function gz$gwx_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx_2)return __WXML_GLOBAL__.ops_cached.$gwx_2
__WXML_GLOBAL__.ops_cached.$gwx_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'banner'])
Z([[2,'>'],[[6],[[7],[3,'cardDataList']],[3,'length']],[1,1]])
Z([3,'switchPage'])
Z([3,'swiper'])
Z([[6],[[7],[3,'cardDataList']],[1,0]])
Z([3,'page0'])
Z([[6],[[7],[3,'cardDataList']],[1,1]])
Z([3,'page1'])
Z(z[4])
Z(z[5])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx_2);return __WXML_GLOBAL__.ops_cached.$gwx_2
}
function gz$gwx_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx_3)return __WXML_GLOBAL__.ops_cached.$gwx_3
__WXML_GLOBAL__.ops_cached.$gwx_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[6],[[7],[3,'cardData']],[3,'currentShow']],[1,'3']])
Z([[2,'==='],[[6],[[7],[3,'cardData']],[3,'currentShow']],[1,'2']])
Z([[2,'==='],[[6],[[7],[3,'cardData']],[3,'currentShow']],[1,'5']])
})(__WXML_GLOBAL__.ops_cached.$gwx_3);return __WXML_GLOBAL__.ops_cached.$gwx_3
}
function gz$gwx_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx_4)return __WXML_GLOBAL__.ops_cached.$gwx_4
__WXML_GLOBAL__.ops_cached.$gwx_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'right_top'])
Z([3,'tapHandler'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'select_tap']],[1,1]],[1,'select'],[1,'']])
Z([3,'one'])
Z([[2,'!=='],[[7],[3,'select_tap']],[1,1]])
Z([[2,'==='],[[7],[3,'select_tap']],[1,1]])
Z(z[5])
Z(z[1])
Z([[2,'?:'],[[2,'==='],[[7],[3,'select_tap']],[1,2]],[1,'select'],[1,'']])
Z([3,'three'])
Z([[2,'!=='],[[7],[3,'select_tap']],[1,2]])
Z([[2,'==='],[[7],[3,'select_tap']],[1,2]])
Z(z[11])
})(__WXML_GLOBAL__.ops_cached.$gwx_4);return __WXML_GLOBAL__.ops_cached.$gwx_4
}
function gz$gwx_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx_5)return __WXML_GLOBAL__.ops_cached.$gwx_5
__WXML_GLOBAL__.ops_cached.$gwx_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_5);return __WXML_GLOBAL__.ops_cached.$gwx_5
}
function gz$gwx_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx_6)return __WXML_GLOBAL__.ops_cached.$gwx_6
__WXML_GLOBAL__.ops_cached.$gwx_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isWeChat']])
})(__WXML_GLOBAL__.ops_cached.$gwx_6);return __WXML_GLOBAL__.ops_cached.$gwx_6
}
function gz$gwx_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx_7)return __WXML_GLOBAL__.ops_cached.$gwx_7
__WXML_GLOBAL__.ops_cached.$gwx_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[6],[[7],[3,'screenInfo']],[3,'currentShow']],[[7],[3,'BIG']]])
Z([3,'container-big'])
Z([[7],[3,'navList']])
Z([[2,'&'],[[6],[[7],[3,'item']],[3,'id']],[[7],[3,'msgType']]])
Z([3,'switchNav'])
Z([a,[3,'list-item '],[[2,'?:'],[[2,'==='],[[7],[3,'active']],[[6],[[7],[3,'item']],[3,'id']]],[1,'active'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[2,'==='],[[7],[3,'active']],[[6],[[7],[3,'item']],[3,'id']]])
Z([3,'banner'])
Z([[2,'>'],[[6],[[7],[3,'cardDataList']],[3,'length']],[1,1]])
Z([3,'switchPage'])
Z([3,'swiper'])
Z([[7],[3,'currentCardIndex']])
Z([[6],[[7],[3,'cardDataList']],[1,0]])
Z([3,'page0'])
Z([[6],[[7],[3,'cardDataList']],[1,1]])
Z([3,'page1'])
Z(z[13])
Z(z[14])
Z(z[9])
Z([[2,'==='],[[6],[[7],[3,'screenInfo']],[3,'currentShow']],[[7],[3,'VERTICAL']]])
Z([3,'container-vertical'])
Z(z[2])
Z(z[3])
Z(z[4])
Z([a,z[5][1],z[5][2]])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[14])
Z(z[15])
Z(z[16])
Z(z[13])
Z(z[14])
Z(z[9])
Z([[2,'==='],[[6],[[7],[3,'screenInfo']],[3,'currentShow']],[[7],[3,'HORIZONTAL']]])
Z([3,'container'])
Z(z[2])
Z(z[3])
Z(z[4])
Z([a,z[5][1],z[5][2]])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[14])
Z(z[15])
Z(z[16])
Z(z[13])
Z(z[14])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx_7);return __WXML_GLOBAL__.ops_cached.$gwx_7
}
function gz$gwx_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx_8)return __WXML_GLOBAL__.ops_cached.$gwx_8
__WXML_GLOBAL__.ops_cached.$gwx_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isNetwork']])
Z([3,'isnetwork'])
Z([a,[3,'position: fixed;top: 0;left: 0;z-index: 9999; background-color: '],[[7],[3,'backgroundColor']],[3,'; width: 100vw; height: 100vh']])
Z([[2,'&&'],[[7],[3,'isNetwork']],[[2,'!'],[[7],[3,'stateErr']]]])
Z(z[2][2])
Z([3,'setNet'])
Z([3,'src'])
Z([3,'重新加载'])
Z([3,'刚刚开小差了，再试一下吧～'])
Z([[2,'&&'],[[7],[3,'isNetwork']],[[7],[3,'stateErr']]])
Z(z[2][2])
Z(z[5])
Z(z[6])
Z(z[7])
Z([3,'获取信息失败，请重试'])
Z([3,'手车互联'])
Z([[2,'==='],[[6],[[7],[3,'screenInfo']],[3,'currentShow']],[[7],[3,'VERTICAL']]])
Z([3,'send-car-two-vertical'])
Z([[2,'==='],[[7],[3,'loginStatus']],[1,2]])
Z([3,'logged-in'])
Z([a,[[7],[3,'avatar']],[3,' ']])
Z([[2,'&&'],[[7],[3,'isLogin']],[[6],[[7],[3,'poiList']],[3,'length']]])
Z([[7],[3,'isLogin']])
Z([3,'history'])
Z([[6],[[7],[3,'poiList']],[3,'length']])
Z(z[24])
Z([3,'send-car-two-bottom'])
Z(z[18])
Z(z[24])
Z([[7],[3,'poiList']])
Z([3,'goJump'])
Z([3,'news-item'])
Z([[7],[3,'index']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'msgType']],[1,8]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'msgType']],[1,1]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'msgType']],[1,4]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'msgType']],[1,5]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'msgType']],[1,6]])
Z([[2,'==='],[[7],[3,'removeAddr']],[1,1]])
Z([[7],[3,'isShowDialogBox']])
Z([[2,'!'],[[7],[3,'isAgree']]])
Z([[2,'==='],[[6],[[7],[3,'screenInfo']],[3,'currentShow']],[[7],[3,'HORIZONTAL']]])
Z([3,'send-car-two-h'])
Z(z[18])
Z(z[18])
Z(z[19])
Z(z[21])
Z(z[21])
Z(z[18])
Z([3,'send-car-two-right-h'])
Z(z[22])
Z(z[24])
Z(z[29])
Z(z[30])
Z(z[31])
Z(z[32])
Z(z[33])
Z(z[34])
Z(z[35])
Z(z[36])
Z(z[37])
Z(z[38])
Z(z[39])
Z(z[40])
Z([[2,'==='],[[6],[[7],[3,'screenInfo']],[3,'currentShow']],[[7],[3,'BIG']]])
Z([3,'send-car-two-big-container'])
Z(z[18])
Z(z[19])
Z(z[21])
Z(z[21])
Z(z[18])
Z([3,'send-car-two-right'])
Z(z[18])
Z(z[24])
Z(z[29])
Z(z[30])
Z(z[31])
Z(z[32])
Z(z[33])
Z(z[34])
Z(z[35])
Z(z[36])
Z(z[37])
Z(z[38])
Z(z[39])
Z(z[40])
Z([3,'closeModal'])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'screenInfo']],[3,'currentShow']],[[7],[3,'HORIZONTAL']]],[1,'horizontal'],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'screenInfo']],[3,'currentShow']],[[7],[3,'BIG']]],[1,'large'],[1,'']]])
Z([[7],[3,'showModal']])
Z([[7],[3,'showModalClose']])
Z([[2,'==='],[[7],[3,'modalType']],[1,'unbind']])
Z([[2,'==='],[[7],[3,'modalType']],[1,'qrcode_mini_program']])
})(__WXML_GLOBAL__.ops_cached.$gwx_8);return __WXML_GLOBAL__.ops_cached.$gwx_8
}
function gz$gwx_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx_9)return __WXML_GLOBAL__.ops_cached.$gwx_9
__WXML_GLOBAL__.ops_cached.$gwx_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'isNetworkAvailable']]])
Z([[7],[3,'backgroundColor']])
Z([3,'getNewWorkState'])
Z([3,'src'])
Z([3,'重新加载'])
Z([3,'刚刚开小差了，再试一下吧～'])
Z([[2,'==='],[[6],[[7],[3,'screenInfo']],[3,'currentShow']],[[7],[3,'VERTICAL']]])
Z([3,'bottom-vertical'])
Z([[2,'==='],[[7],[3,'loginState']],[1,2]])
Z([3,'setSpeedList'])
Z([3,'speed-wrap'])
Z([[2,'=='],[[7],[3,'speedListIndex']],[1,0]])
Z([[2,'=='],[[7],[3,'speedListIndex']],[1,1]])
Z([[2,'=='],[[7],[3,'speedListIndex']],[1,2]])
Z([[2,'=='],[[7],[3,'speedListIndex']],[1,3]])
Z([[2,'=='],[[7],[3,'speedListIndex']],[1,4]])
Z([[2,'=='],[[7],[3,'speedListIndex']],[1,5]])
Z([[2,'=='],[[7],[3,'speedListIndex']],[1,6]])
Z([[2,'==='],[[7],[3,'setTitleDialog']],[1,1]])
Z([[2,'==='],[[7],[3,'setPoiList']],[1,1]])
Z([[2,'==='],[[7],[3,'setSpeedList']],[1,1]])
Z([[2,'!'],[[7],[3,'isAgree']]])
Z([[2,'==='],[[6],[[7],[3,'screenInfo']],[3,'currentShow']],[[7],[3,'HORIZONTAL']]])
Z(z[8])
Z(z[9])
Z([[2,'=='],[[7],[3,'speedListIndex']],[1,0]])
Z([[2,'=='],[[7],[3,'speedListIndex']],[1,1]])
Z([[2,'=='],[[7],[3,'speedListIndex']],[1,2]])
Z([[2,'=='],[[7],[3,'speedListIndex']],[1,3]])
Z([[2,'=='],[[7],[3,'speedListIndex']],[1,4]])
Z([[2,'=='],[[7],[3,'speedListIndex']],[1,5]])
Z([[2,'=='],[[7],[3,'speedListIndex']],[1,6]])
Z(z[19])
Z([3,'closePoiList'])
Z([3,'poi-list-dialog'])
Z([3,'cancel'])
Z([3,'poi-list-model'])
Z([[7],[3,'poiList']])
Z([3,'index'])
Z([3,'selectPoi'])
Z([3,'news-item'])
Z([[7],[3,'index']])
Z([[2,'=='],[[7],[3,'index']],[[7],[3,'poiListIndex']]])
Z(z[20])
Z(z[18])
Z(z[21])
Z([[2,'==='],[[6],[[7],[3,'screenInfo']],[3,'currentShow']],[[7],[3,'BIG']]])
Z(z[8])
Z(z[9])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[28])
Z(z[29])
Z(z[30])
Z(z[31])
Z(z[19])
Z(z[33])
Z([3,'poi-list-dialog-big'])
Z(z[35])
Z([3,'poi-list-model-big'])
Z(z[37])
Z(z[38])
Z(z[39])
Z(z[40])
Z(z[41])
Z(z[42])
Z(z[20])
Z(z[18])
Z(z[21])
})(__WXML_GLOBAL__.ops_cached.$gwx_9);return __WXML_GLOBAL__.ops_cached.$gwx_9
}
function gz$gwx_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx_10)return __WXML_GLOBAL__.ops_cached.$gwx_10
__WXML_GLOBAL__.ops_cached.$gwx_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_10);return __WXML_GLOBAL__.ops_cached.$gwx_10
}
__WXML_GLOBAL__.ops_set.$gwx=z;
__WXML_GLOBAL__.ops_init.$gwx=true;
var nv_require=function(){var nnm={"p_./pages/handcarthome/home.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/handcarthome/handcarthome.wxml']={};
f_['./pages/handcarthome/handcarthome.wxml']['phoneCar'] =f_['./pages/handcarthome/home.wxs'] || nv_require("p_./pages/handcarthome/home.wxs");
f_['./pages/handcarthome/handcarthome.wxml']['phoneCar']();

f_['./pages/handcarthome/home.wxs'] = nv_require("p_./pages/handcarthome/home.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_phoneCarMsgArr = ['位置','餐厅','公众号','音乐','腾讯会议'];var nv_defaultImageText = "0000";var nv_phoneCarImageUrl = ({'nv_0001':'../../assets/images/screen_adapter/hand_car_location.png','nv_0011':'../../assets/images/screen_adapter/hand_car_without_music.png','nv_0101':'../../assets/images/screen_adapter/hand_car_music_location.png','nv_0111':'../../assets/images/screen_adapter/hand_car.png','nv_1111':'../../assets/images/screen_adapter/hand_car.png',});var nv_framePhoneCarImageUrl = ({'nv_0001':'../../assets/images/screen_adapter/frame_location.png','nv_0011':'../../assets/images/screen_adapter/frame_430_without_music.png','nv_0101':'../../assets/images/screen_adapter/frame_location_music.png','nv_0111':'../../assets/images/screen_adapter/frame_430.png','nv_1111':'../../assets/images/screen_adapter/frame_430.png',});var nv_calMsgArr = (function (nv_msgTypeNumber){if (!nv_msgTypeNumber){nv_msgTypeNumber = 7};var nv_binMsgType = nv_msgTypeNumber.nv_toString(2);var nv_msgArr = [];var nv_msgArrLength = nv_phoneCarMsgArr.nv_length;for(var nv_i = nv_binMsgType.nv_length - 1;nv_i >= 0;nv_i--){if (nv_binMsgType[((nt_0=(nv_i),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))] === '1' && nv_i < nv_msgArrLength){nv_msgArr.nv_push(nv_phoneCarMsgArr[((nt_1=(nv_binMsgType.nv_length - 1 - nv_i),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))])}};return(nv_msgArr)});var nv_calMsgType = (function (nv_msgTypeNumber){nv_console.nv_log('calMsgType' + nv_msgTypeNumber);var nv_msgTypeArr = nv_calMsgArr(nv_msgTypeNumber);return('将「手机微信」中的' + nv_msgTypeArr.nv_join(',') + (nv_msgTypeArr.nv_length > 1 ? '等内容':'') + '发送到车')});var nv_calImageUrl = (function (nv_msgTypeNumber){var nv_calText = nv_calImageText(nv_msgTypeNumber);var nv_imageUrl = nv_phoneCarImageUrl[((nt_2=(nv_calText.nv_join("")),null==nt_2?undefined:'number'=== typeof nt_2?nt_2:"nv_"+nt_2))];if (nv_imageUrl){return(nv_imageUrl)};return(nv_phoneCarImageUrl[("nv_"+'0011')])});function nv_calImageText(nv_msgTypeNumber){var nv_msgTypeArr = nv_calMsgArr(nv_msgTypeNumber);var nv_imageText = nv_defaultImageText.nv_split("");nv_msgTypeArr.nv_forEach((function (nv_item){if (nv_item === '位置'){nv_imageText[((nt_4=(nv_imageText.nv_length - 1),null==nt_4?undefined:'number'=== typeof nt_4?nt_4:"nv_"+nt_4))] = '1'} else if (nv_item === '餐厅' || nv_item === '公众号'){nv_imageText[((nt_5=(nv_imageText.nv_length - 2),null==nt_5?undefined:'number'=== typeof nt_5?nt_5:"nv_"+nt_5))] = '1'} else if (nv_item === '音乐'){nv_imageText[((nt_6=(nv_imageText.nv_length - 3),null==nt_6?undefined:'number'=== typeof nt_6?nt_6:"nv_"+nt_6))] = '1'} else if (nv_item === '腾讯会议'){nv_imageText[((nt_7=(nv_imageText.nv_length - 4),null==nt_7?undefined:'number'=== typeof nt_7?nt_7:"nv_"+nt_7))] = '1'}}));return(nv_imageText)};var nv_calFrameUrl = (function (nv_msgTypeNumber){var nv_calText = nv_calImageText(nv_msgTypeNumber);var nv_imageUrl = nv_framePhoneCarImageUrl[((nt_8=(nv_calText.nv_join("")),null==nt_8?undefined:'number'=== typeof nt_8?nt_8:"nv_"+nt_8))];if (nv_imageUrl){return(nv_imageUrl)};return(nv_phoneCarImageUrl[("nv_"+'0011')])});nv_module.nv_exports = ({nv_calMsgTypeFun:nv_calMsgType,nv_calImageUrlFun:nv_calImageUrl,nv_calFrameUrlFun:nv_calFrameUrl,});return nv_module.nv_exports;}

var x=['./components/custom-dailog/custom-dailog.wxml','./components/handcart-banner/handcart-banner.wxml','./components/handcart-card/handcart-card.wxml','./components/handcart-instructions/handcart-instructions.wxml','./components/handcart-not-request/handcart-not-request.wxml','./components/phone/phone.wxml','./pages/handcartexplain/handcartexplain.wxml','./pages/handcarthome/handcarthome.wxml','./pages/handcartttsplayer/handcartttsplayer.wxml','./pages/privacy/privacy.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',1,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,2,e,s,gg)){oD.wxVkey=1
}
var fE=_n('slot')
_(xC,fE)
oD.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx_2()
var hG=_n('view')
_rz(z,hG,'class',0,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,1,e,s,gg)){oH.wxVkey=1
var oJ=_mz(z,'swiper',['bindanimationfinish',2,'class',1],[],e,s,gg)
var lK=_mz(z,'card',['cardData',4,'id',1],[],e,s,gg)
_(oJ,lK)
var aL=_mz(z,'card',['cardData',6,'id',1],[],e,s,gg)
_(oJ,aL)
_(oH,oJ)
}
else{oH.wxVkey=2
var tM=_mz(z,'card',['cardData',8,'id',1],[],e,s,gg)
_(oH,tM)
}
var cI=_v()
_(hG,cI)
if(_oz(z,10,e,s,gg)){cI.wxVkey=1
}
oH.wxXCkey=1
oH.wxXCkey=3
oH.wxXCkey=3
cI.wxXCkey=1
_(r,hG)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx_3()
var bO=_v()
_(r,bO)
if(_oz(z,0,e,s,gg)){bO.wxVkey=1
}
var oP=_v()
_(r,oP)
if(_oz(z,1,e,s,gg)){oP.wxVkey=1
}
var xQ=_v()
_(r,xQ)
if(_oz(z,2,e,s,gg)){xQ.wxVkey=1
}
bO.wxXCkey=1
oP.wxXCkey=1
xQ.wxXCkey=1
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx_4()
var fS=_n('view')
_rz(z,fS,'class',0,e,s,gg)
var cT=_mz(z,'view',['bindtap',1,'class',1,'id',2],[],e,s,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,4,e,s,gg)){hU.wxVkey=1
}
var oV=_v()
_(cT,oV)
if(_oz(z,5,e,s,gg)){oV.wxVkey=1
}
var cW=_v()
_(cT,cW)
if(_oz(z,6,e,s,gg)){cW.wxVkey=1
}
hU.wxXCkey=1
oV.wxXCkey=1
cW.wxXCkey=1
_(fS,cT)
var oX=_mz(z,'view',['bindtap',7,'class',1,'id',2],[],e,s,gg)
var lY=_v()
_(oX,lY)
if(_oz(z,10,e,s,gg)){lY.wxVkey=1
}
var aZ=_v()
_(oX,aZ)
if(_oz(z,11,e,s,gg)){aZ.wxVkey=1
}
var t1=_v()
_(oX,t1)
if(_oz(z,12,e,s,gg)){t1.wxVkey=1
}
lY.wxXCkey=1
aZ.wxXCkey=1
t1.wxXCkey=1
_(fS,oX)
_(r,fS)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx_5()
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx_6()
var o4=_v()
_(r,o4)
if(_oz(z,0,e,s,gg)){o4.wxVkey=1
}
o4.wxXCkey=1
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx_7()
var o6=_v()
_(r,o6)
if(_oz(z,0,e,s,gg)){o6.wxVkey=1
var h9=_n('view')
_rz(z,h9,'class',1,e,s,gg)
var o0=_v()
_(h9,o0)
var cAB=function(lCB,oBB,aDB,gg){
var eFB=_v()
_(aDB,eFB)
if(_oz(z,3,lCB,oBB,gg)){eFB.wxVkey=1
var bGB=_mz(z,'view',['bindtap',4,'class',1,'id',2],[],lCB,oBB,gg)
var oHB=_v()
_(bGB,oHB)
if(_oz(z,7,lCB,oBB,gg)){oHB.wxVkey=1
}
oHB.wxXCkey=1
_(eFB,bGB)
}
eFB.wxXCkey=1
return aDB
}
o0.wxXCkey=2
_2z(z,2,cAB,e,s,gg,o0,'item','index','')
var xIB=_n('view')
_rz(z,xIB,'class',8,e,s,gg)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,9,e,s,gg)){oJB.wxVkey=1
var cLB=_mz(z,'swiper',['bindanimationfinish',10,'class',1,'current',2],[],e,s,gg)
var hMB=_mz(z,'card',['cardData',13,'id',1],[],e,s,gg)
_(cLB,hMB)
var oNB=_mz(z,'card',['cardData',15,'id',1],[],e,s,gg)
_(cLB,oNB)
_(oJB,cLB)
}
else{oJB.wxVkey=2
var cOB=_mz(z,'card',['cardData',17,'id',1],[],e,s,gg)
_(oJB,cOB)
}
var fKB=_v()
_(xIB,fKB)
if(_oz(z,19,e,s,gg)){fKB.wxVkey=1
}
oJB.wxXCkey=1
oJB.wxXCkey=3
oJB.wxXCkey=3
fKB.wxXCkey=1
_(h9,xIB)
_(o6,h9)
}
var f7=_v()
_(r,f7)
if(_oz(z,20,e,s,gg)){f7.wxVkey=1
var oPB=_n('view')
_rz(z,oPB,'class',21,e,s,gg)
var lQB=_v()
_(oPB,lQB)
var aRB=function(eTB,tSB,bUB,gg){
var xWB=_v()
_(bUB,xWB)
if(_oz(z,23,eTB,tSB,gg)){xWB.wxVkey=1
var oXB=_mz(z,'view',['bindtap',24,'class',1,'id',2],[],eTB,tSB,gg)
var fYB=_v()
_(oXB,fYB)
if(_oz(z,27,eTB,tSB,gg)){fYB.wxVkey=1
}
fYB.wxXCkey=1
_(xWB,oXB)
}
xWB.wxXCkey=1
return bUB
}
lQB.wxXCkey=2
_2z(z,22,aRB,e,s,gg,lQB,'item','index','')
var cZB=_n('view')
_rz(z,cZB,'class',28,e,s,gg)
var h1B=_v()
_(cZB,h1B)
if(_oz(z,29,e,s,gg)){h1B.wxVkey=1
var c3B=_mz(z,'swiper',['bindanimationfinish',30,'class',1,'current',2],[],e,s,gg)
var o4B=_mz(z,'card',['cardData',33,'id',1],[],e,s,gg)
_(c3B,o4B)
var l5B=_mz(z,'card',['cardData',35,'id',1],[],e,s,gg)
_(c3B,l5B)
_(h1B,c3B)
}
else{h1B.wxVkey=2
var a6B=_mz(z,'card',['cardData',37,'id',1],[],e,s,gg)
_(h1B,a6B)
}
var o2B=_v()
_(cZB,o2B)
if(_oz(z,39,e,s,gg)){o2B.wxVkey=1
}
h1B.wxXCkey=1
h1B.wxXCkey=3
h1B.wxXCkey=3
o2B.wxXCkey=1
_(oPB,cZB)
_(f7,oPB)
}
var c8=_v()
_(r,c8)
if(_oz(z,40,e,s,gg)){c8.wxVkey=1
var t7B=_n('view')
_rz(z,t7B,'class',41,e,s,gg)
var e8B=_v()
_(t7B,e8B)
var b9B=function(xAC,o0B,oBC,gg){
var cDC=_v()
_(oBC,cDC)
if(_oz(z,43,xAC,o0B,gg)){cDC.wxVkey=1
var hEC=_mz(z,'view',['bindtap',44,'class',1,'id',2],[],xAC,o0B,gg)
var oFC=_v()
_(hEC,oFC)
if(_oz(z,47,xAC,o0B,gg)){oFC.wxVkey=1
}
oFC.wxXCkey=1
_(cDC,hEC)
}
cDC.wxXCkey=1
return oBC
}
e8B.wxXCkey=2
_2z(z,42,b9B,e,s,gg,e8B,'item','index','')
var cGC=_n('view')
_rz(z,cGC,'class',48,e,s,gg)
var oHC=_v()
_(cGC,oHC)
if(_oz(z,49,e,s,gg)){oHC.wxVkey=1
var aJC=_mz(z,'swiper',['bindanimationfinish',50,'class',1,'current',2],[],e,s,gg)
var tKC=_mz(z,'card',['cardData',53,'id',1],[],e,s,gg)
_(aJC,tKC)
var eLC=_mz(z,'card',['cardData',55,'id',1],[],e,s,gg)
_(aJC,eLC)
_(oHC,aJC)
}
else{oHC.wxVkey=2
var bMC=_mz(z,'card',['cardData',57,'id',1],[],e,s,gg)
_(oHC,bMC)
}
var lIC=_v()
_(cGC,lIC)
if(_oz(z,59,e,s,gg)){lIC.wxVkey=1
}
oHC.wxXCkey=1
oHC.wxXCkey=3
oHC.wxXCkey=3
lIC.wxXCkey=1
_(t7B,cGC)
_(c8,t7B)
}
o6.wxXCkey=1
o6.wxXCkey=3
f7.wxXCkey=1
f7.wxXCkey=3
c8.wxXCkey=1
c8.wxXCkey=3
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx_8()
var xOC=_v()
_(r,xOC)
if(_oz(z,0,e,s,gg)){xOC.wxVkey=1
var hSC=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var oTC=_v()
_(hSC,oTC)
if(_oz(z,3,e,s,gg)){oTC.wxVkey=1
var oVC=_mz(z,'notRequest',['backgroundColor',4,'bind:setNet',1,'id',2,'setBtn',3,'setTitle',4],[],e,s,gg)
_(oTC,oVC)
}
var cUC=_v()
_(hSC,cUC)
if(_oz(z,9,e,s,gg)){cUC.wxVkey=1
var lWC=_mz(z,'notRequest',['backgroundColor',10,'bind:setNet',1,'id',2,'setBtn',3,'setTitle',4],[],e,s,gg)
_(cUC,lWC)
}
oTC.wxXCkey=1
oTC.wxXCkey=3
cUC.wxXCkey=1
cUC.wxXCkey=3
_(xOC,hSC)
}
var aXC=_n('in-phone')
_rz(z,aXC,'title',15,e,s,gg)
_(r,aXC)
var oPC=_v()
_(r,oPC)
if(_oz(z,16,e,s,gg)){oPC.wxVkey=1
var o2C=_n('view')
_rz(z,o2C,'class',17,e,s,gg)
var x3C=_v()
_(o2C,x3C)
if(_oz(z,18,e,s,gg)){x3C.wxVkey=1
var f5C=_n('view')
_rz(z,f5C,'class',19,e,s,gg)
var c6C=_v()
_(f5C,c6C)
if(_oz(z,20,e,s,gg)){c6C.wxVkey=1
}
var h7C=_v()
_(f5C,h7C)
if(_oz(z,21,e,s,gg)){h7C.wxVkey=1
}
c6C.wxXCkey=1
h7C.wxXCkey=1
_(x3C,f5C)
}
var o4C=_v()
_(o2C,o4C)
if(_oz(z,22,e,s,gg)){o4C.wxVkey=1
var o8C=_n('view')
_rz(z,o8C,'class',23,e,s,gg)
var c9C=_v()
_(o8C,c9C)
if(_oz(z,24,e,s,gg)){c9C.wxVkey=1
}
var o0C=_v()
_(o8C,o0C)
if(_oz(z,25,e,s,gg)){o0C.wxVkey=1
}
c9C.wxXCkey=1
o0C.wxXCkey=1
_(o4C,o8C)
}
var lAD=_n('view')
_rz(z,lAD,'class',26,e,s,gg)
var aBD=_v()
_(lAD,aBD)
if(_oz(z,27,e,s,gg)){aBD.wxVkey=1
var tCD=_v()
_(aBD,tCD)
if(_oz(z,28,e,s,gg)){tCD.wxVkey=1
var eDD=_v()
_(tCD,eDD)
var bED=function(xGD,oFD,oHD,gg){
var cJD=_mz(z,'view',['bindtap',30,'class',1,'id',2],[],xGD,oFD,gg)
var hKD=_v()
_(cJD,hKD)
if(_oz(z,33,xGD,oFD,gg)){hKD.wxVkey=1
}
var oLD=_v()
_(cJD,oLD)
if(_oz(z,34,xGD,oFD,gg)){oLD.wxVkey=1
}
var cMD=_v()
_(cJD,cMD)
if(_oz(z,35,xGD,oFD,gg)){cMD.wxVkey=1
}
var oND=_v()
_(cJD,oND)
if(_oz(z,36,xGD,oFD,gg)){oND.wxVkey=1
}
var lOD=_v()
_(cJD,lOD)
if(_oz(z,37,xGD,oFD,gg)){lOD.wxVkey=1
}
hKD.wxXCkey=1
oLD.wxXCkey=1
cMD.wxXCkey=1
oND.wxXCkey=1
lOD.wxXCkey=1
_(oHD,cJD)
return oHD
}
eDD.wxXCkey=2
_2z(z,29,bED,e,s,gg,eDD,'item','index','')
}
else{tCD.wxVkey=2
}
tCD.wxXCkey=1
}
else{aBD.wxVkey=2
}
aBD.wxXCkey=1
_(o2C,lAD)
x3C.wxXCkey=1
o4C.wxXCkey=1
_(oPC,o2C)
var tYC=_v()
_(oPC,tYC)
if(_oz(z,38,e,s,gg)){tYC.wxVkey=1
}
var eZC=_v()
_(oPC,eZC)
if(_oz(z,39,e,s,gg)){eZC.wxVkey=1
}
var b1C=_v()
_(oPC,b1C)
if(_oz(z,40,e,s,gg)){b1C.wxVkey=1
}
tYC.wxXCkey=1
eZC.wxXCkey=1
b1C.wxXCkey=1
}
var fQC=_v()
_(r,fQC)
if(_oz(z,41,e,s,gg)){fQC.wxVkey=1
var bSD=_n('view')
_rz(z,bSD,'class',42,e,s,gg)
var oTD=_v()
_(bSD,oTD)
if(_oz(z,43,e,s,gg)){oTD.wxVkey=1
var oVD=_v()
_(oTD,oVD)
if(_oz(z,44,e,s,gg)){oVD.wxVkey=1
var fWD=_n('view')
_rz(z,fWD,'class',45,e,s,gg)
var cXD=_v()
_(fWD,cXD)
if(_oz(z,46,e,s,gg)){cXD.wxVkey=1
}
var hYD=_v()
_(fWD,hYD)
if(_oz(z,47,e,s,gg)){hYD.wxVkey=1
}
cXD.wxXCkey=1
hYD.wxXCkey=1
_(oVD,fWD)
}
oVD.wxXCkey=1
}
var xUD=_v()
_(bSD,xUD)
if(_oz(z,48,e,s,gg)){xUD.wxVkey=1
}
var oZD=_n('view')
_rz(z,oZD,'class',49,e,s,gg)
var c1D=_v()
_(oZD,c1D)
if(_oz(z,50,e,s,gg)){c1D.wxVkey=1
var o2D=_v()
_(c1D,o2D)
if(_oz(z,51,e,s,gg)){o2D.wxVkey=1
var l3D=_v()
_(o2D,l3D)
var a4D=function(e6D,t5D,b7D,gg){
var x9D=_mz(z,'view',['bindtap',53,'class',1,'id',2],[],e6D,t5D,gg)
var o0D=_v()
_(x9D,o0D)
if(_oz(z,56,e6D,t5D,gg)){o0D.wxVkey=1
}
var fAE=_v()
_(x9D,fAE)
if(_oz(z,57,e6D,t5D,gg)){fAE.wxVkey=1
}
var cBE=_v()
_(x9D,cBE)
if(_oz(z,58,e6D,t5D,gg)){cBE.wxVkey=1
}
var hCE=_v()
_(x9D,hCE)
if(_oz(z,59,e6D,t5D,gg)){hCE.wxVkey=1
}
var oDE=_v()
_(x9D,oDE)
if(_oz(z,60,e6D,t5D,gg)){oDE.wxVkey=1
}
o0D.wxXCkey=1
fAE.wxXCkey=1
cBE.wxXCkey=1
hCE.wxXCkey=1
oDE.wxXCkey=1
_(b7D,x9D)
return b7D
}
l3D.wxXCkey=2
_2z(z,52,a4D,e,s,gg,l3D,'item','index','')
}
else{o2D.wxVkey=2
}
o2D.wxXCkey=1
}
else{c1D.wxVkey=2
}
c1D.wxXCkey=1
_(bSD,oZD)
oTD.wxXCkey=1
xUD.wxXCkey=1
_(fQC,bSD)
var aPD=_v()
_(fQC,aPD)
if(_oz(z,61,e,s,gg)){aPD.wxVkey=1
}
var tQD=_v()
_(fQC,tQD)
if(_oz(z,62,e,s,gg)){tQD.wxVkey=1
}
var eRD=_v()
_(fQC,eRD)
if(_oz(z,63,e,s,gg)){eRD.wxVkey=1
}
aPD.wxXCkey=1
tQD.wxXCkey=1
eRD.wxXCkey=1
}
var cRC=_v()
_(r,cRC)
if(_oz(z,64,e,s,gg)){cRC.wxVkey=1
var aHE=_n('view')
_rz(z,aHE,'class',65,e,s,gg)
var tIE=_v()
_(aHE,tIE)
if(_oz(z,66,e,s,gg)){tIE.wxVkey=1
var bKE=_n('view')
_rz(z,bKE,'class',67,e,s,gg)
var oLE=_v()
_(bKE,oLE)
if(_oz(z,68,e,s,gg)){oLE.wxVkey=1
}
var xME=_v()
_(bKE,xME)
if(_oz(z,69,e,s,gg)){xME.wxVkey=1
}
oLE.wxXCkey=1
xME.wxXCkey=1
_(tIE,bKE)
}
var eJE=_v()
_(aHE,eJE)
if(_oz(z,70,e,s,gg)){eJE.wxVkey=1
}
var oNE=_n('view')
_rz(z,oNE,'class',71,e,s,gg)
var fOE=_v()
_(oNE,fOE)
if(_oz(z,72,e,s,gg)){fOE.wxVkey=1
var cPE=_v()
_(fOE,cPE)
if(_oz(z,73,e,s,gg)){cPE.wxVkey=1
var hQE=_v()
_(cPE,hQE)
var oRE=function(oTE,cSE,lUE,gg){
var tWE=_mz(z,'view',['bindtap',75,'class',1,'id',2],[],oTE,cSE,gg)
var eXE=_v()
_(tWE,eXE)
if(_oz(z,78,oTE,cSE,gg)){eXE.wxVkey=1
}
var bYE=_v()
_(tWE,bYE)
if(_oz(z,79,oTE,cSE,gg)){bYE.wxVkey=1
}
var oZE=_v()
_(tWE,oZE)
if(_oz(z,80,oTE,cSE,gg)){oZE.wxVkey=1
}
var x1E=_v()
_(tWE,x1E)
if(_oz(z,81,oTE,cSE,gg)){x1E.wxVkey=1
}
var o2E=_v()
_(tWE,o2E)
if(_oz(z,82,oTE,cSE,gg)){o2E.wxVkey=1
}
eXE.wxXCkey=1
bYE.wxXCkey=1
oZE.wxXCkey=1
x1E.wxXCkey=1
o2E.wxXCkey=1
_(lUE,tWE)
return lUE
}
hQE.wxXCkey=2
_2z(z,74,oRE,e,s,gg,hQE,'item','index','')
}
else{cPE.wxVkey=2
}
cPE.wxXCkey=1
}
else{fOE.wxVkey=2
}
fOE.wxXCkey=1
_(aHE,oNE)
tIE.wxXCkey=1
eJE.wxXCkey=1
_(cRC,aHE)
var cEE=_v()
_(cRC,cEE)
if(_oz(z,83,e,s,gg)){cEE.wxVkey=1
}
var oFE=_v()
_(cRC,oFE)
if(_oz(z,84,e,s,gg)){oFE.wxVkey=1
}
var lGE=_v()
_(cRC,lGE)
if(_oz(z,85,e,s,gg)){lGE.wxVkey=1
}
cEE.wxXCkey=1
oFE.wxXCkey=1
lGE.wxXCkey=1
}
var f3E=_mz(z,'custom-dailog',['bindclose',86,'screen',1,'showModal',2,'showModalClose',3],[],e,s,gg)
var c4E=_v()
_(f3E,c4E)
if(_oz(z,90,e,s,gg)){c4E.wxVkey=1
}
var h5E=_v()
_(f3E,h5E)
if(_oz(z,91,e,s,gg)){h5E.wxVkey=1
}
c4E.wxXCkey=1
h5E.wxXCkey=1
_(r,f3E)
xOC.wxXCkey=1
xOC.wxXCkey=3
oPC.wxXCkey=1
fQC.wxXCkey=1
cRC.wxXCkey=1
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx_9()
var c7E=_v()
_(r,c7E)
if(_oz(z,0,e,s,gg)){c7E.wxVkey=1
var tAF=_mz(z,'notRequest',['backgroundColor',1,'bind:setNet',1,'id',2,'setBtn',3,'setTitle',4],[],e,s,gg)
_(c7E,tAF)
}
var o8E=_v()
_(r,o8E)
if(_oz(z,6,e,s,gg)){o8E.wxVkey=1
var xEF=_n('view')
_rz(z,xEF,'class',7,e,s,gg)
var oFF=_v()
_(xEF,oFF)
if(_oz(z,8,e,s,gg)){oFF.wxVkey=1
var cHF=_mz(z,'view',['bindtap',9,'class',1],[],e,s,gg)
var hIF=_v()
_(cHF,hIF)
if(_oz(z,11,e,s,gg)){hIF.wxVkey=1
}
var oJF=_v()
_(cHF,oJF)
if(_oz(z,12,e,s,gg)){oJF.wxVkey=1
}
var cKF=_v()
_(cHF,cKF)
if(_oz(z,13,e,s,gg)){cKF.wxVkey=1
}
var oLF=_v()
_(cHF,oLF)
if(_oz(z,14,e,s,gg)){oLF.wxVkey=1
}
var lMF=_v()
_(cHF,lMF)
if(_oz(z,15,e,s,gg)){lMF.wxVkey=1
}
var aNF=_v()
_(cHF,aNF)
if(_oz(z,16,e,s,gg)){aNF.wxVkey=1
}
var tOF=_v()
_(cHF,tOF)
if(_oz(z,17,e,s,gg)){tOF.wxVkey=1
}
hIF.wxXCkey=1
oJF.wxXCkey=1
cKF.wxXCkey=1
oLF.wxXCkey=1
lMF.wxXCkey=1
aNF.wxXCkey=1
tOF.wxXCkey=1
_(oFF,cHF)
}
var fGF=_v()
_(xEF,fGF)
if(_oz(z,18,e,s,gg)){fGF.wxVkey=1
}
oFF.wxXCkey=1
fGF.wxXCkey=1
_(o8E,xEF)
var eBF=_v()
_(o8E,eBF)
if(_oz(z,19,e,s,gg)){eBF.wxVkey=1
}
var bCF=_v()
_(o8E,bCF)
if(_oz(z,20,e,s,gg)){bCF.wxVkey=1
}
var oDF=_v()
_(o8E,oDF)
if(_oz(z,21,e,s,gg)){oDF.wxVkey=1
}
eBF.wxXCkey=1
bCF.wxXCkey=1
oDF.wxXCkey=1
}
var l9E=_v()
_(r,l9E)
if(_oz(z,22,e,s,gg)){l9E.wxVkey=1
var ePF=_v()
_(l9E,ePF)
if(_oz(z,23,e,s,gg)){ePF.wxVkey=1
var fUF=_n('view')
_rz(z,fUF,'bindtap',24,e,s,gg)
var cVF=_v()
_(fUF,cVF)
if(_oz(z,25,e,s,gg)){cVF.wxVkey=1
}
var hWF=_v()
_(fUF,hWF)
if(_oz(z,26,e,s,gg)){hWF.wxVkey=1
}
var oXF=_v()
_(fUF,oXF)
if(_oz(z,27,e,s,gg)){oXF.wxVkey=1
}
var cYF=_v()
_(fUF,cYF)
if(_oz(z,28,e,s,gg)){cYF.wxVkey=1
}
var oZF=_v()
_(fUF,oZF)
if(_oz(z,29,e,s,gg)){oZF.wxVkey=1
}
var l1F=_v()
_(fUF,l1F)
if(_oz(z,30,e,s,gg)){l1F.wxVkey=1
}
var a2F=_v()
_(fUF,a2F)
if(_oz(z,31,e,s,gg)){a2F.wxVkey=1
}
cVF.wxXCkey=1
hWF.wxXCkey=1
oXF.wxXCkey=1
cYF.wxXCkey=1
oZF.wxXCkey=1
l1F.wxXCkey=1
a2F.wxXCkey=1
_(ePF,fUF)
}
var bQF=_v()
_(l9E,bQF)
if(_oz(z,32,e,s,gg)){bQF.wxVkey=1
var t3F=_mz(z,'view',['bindtap',33,'class',1,'id',2],[],e,s,gg)
var e4F=_mz(z,'view',['bind',-1,'class',36],[],e,s,gg)
var b5F=_v()
_(e4F,b5F)
var o6F=function(o8F,x7F,f9F,gg){
var hAG=_mz(z,'view',['bindtap',39,'class',1,'id',2],[],o8F,x7F,gg)
var oBG=_v()
_(hAG,oBG)
if(_oz(z,42,o8F,x7F,gg)){oBG.wxVkey=1
}
oBG.wxXCkey=1
_(f9F,hAG)
return f9F
}
b5F.wxXCkey=2
_2z(z,37,o6F,e,s,gg,b5F,'item','index','index')
_(t3F,e4F)
_(bQF,t3F)
}
var oRF=_v()
_(l9E,oRF)
if(_oz(z,43,e,s,gg)){oRF.wxVkey=1
}
var xSF=_v()
_(l9E,xSF)
if(_oz(z,44,e,s,gg)){xSF.wxVkey=1
}
var oTF=_v()
_(l9E,oTF)
if(_oz(z,45,e,s,gg)){oTF.wxVkey=1
}
ePF.wxXCkey=1
bQF.wxXCkey=1
oRF.wxXCkey=1
xSF.wxXCkey=1
oTF.wxXCkey=1
}
var a0E=_v()
_(r,a0E)
if(_oz(z,46,e,s,gg)){a0E.wxVkey=1
var cCG=_v()
_(a0E,cCG)
if(_oz(z,47,e,s,gg)){cCG.wxVkey=1
var eHG=_n('view')
_rz(z,eHG,'bindtap',48,e,s,gg)
var bIG=_v()
_(eHG,bIG)
if(_oz(z,49,e,s,gg)){bIG.wxVkey=1
}
var oJG=_v()
_(eHG,oJG)
if(_oz(z,50,e,s,gg)){oJG.wxVkey=1
}
var xKG=_v()
_(eHG,xKG)
if(_oz(z,51,e,s,gg)){xKG.wxVkey=1
}
var oLG=_v()
_(eHG,oLG)
if(_oz(z,52,e,s,gg)){oLG.wxVkey=1
}
var fMG=_v()
_(eHG,fMG)
if(_oz(z,53,e,s,gg)){fMG.wxVkey=1
}
var cNG=_v()
_(eHG,cNG)
if(_oz(z,54,e,s,gg)){cNG.wxVkey=1
}
var hOG=_v()
_(eHG,hOG)
if(_oz(z,55,e,s,gg)){hOG.wxVkey=1
}
bIG.wxXCkey=1
oJG.wxXCkey=1
xKG.wxXCkey=1
oLG.wxXCkey=1
fMG.wxXCkey=1
cNG.wxXCkey=1
hOG.wxXCkey=1
_(cCG,eHG)
}
var oDG=_v()
_(a0E,oDG)
if(_oz(z,56,e,s,gg)){oDG.wxVkey=1
var oPG=_mz(z,'view',['bindtap',57,'class',1,'id',2],[],e,s,gg)
var cQG=_mz(z,'view',['bind',-1,'class',60],[],e,s,gg)
var oRG=_v()
_(cQG,oRG)
var lSG=function(tUG,aTG,eVG,gg){
var oXG=_mz(z,'view',['bindtap',63,'class',1,'id',2],[],tUG,aTG,gg)
var xYG=_v()
_(oXG,xYG)
if(_oz(z,66,tUG,aTG,gg)){xYG.wxVkey=1
}
xYG.wxXCkey=1
_(eVG,oXG)
return eVG
}
oRG.wxXCkey=2
_2z(z,61,lSG,e,s,gg,oRG,'item','index','index')
_(oPG,cQG)
_(oDG,oPG)
}
var lEG=_v()
_(a0E,lEG)
if(_oz(z,67,e,s,gg)){lEG.wxVkey=1
}
var aFG=_v()
_(a0E,aFG)
if(_oz(z,68,e,s,gg)){aFG.wxVkey=1
}
var tGG=_v()
_(a0E,tGG)
if(_oz(z,69,e,s,gg)){tGG.wxVkey=1
}
cCG.wxXCkey=1
oDG.wxXCkey=1
lEG.wxXCkey=1
aFG.wxXCkey=1
tGG.wxXCkey=1
}
c7E.wxXCkey=1
c7E.wxXCkey=3
o8E.wxXCkey=1
l9E.wxXCkey=1
a0E.wxXCkey=1
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx_10()
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['components/custom-dailog/custom-dailog.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['components/custom-dailog/custom-dailog.wxml'] = [$gwx, './components/custom-dailog/custom-dailog.wxml'];else __wxAppCode__['components/custom-dailog/custom-dailog.wxml'] = $gwx( './components/custom-dailog/custom-dailog.wxml' );
		__wxAppCode__['components/handcart-banner/handcart-banner.json'] = {"component":true,"usingComponents":{"card":"../handcart-card/handcart-card"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['components/handcart-banner/handcart-banner.wxml'] = [$gwx, './components/handcart-banner/handcart-banner.wxml'];else __wxAppCode__['components/handcart-banner/handcart-banner.wxml'] = $gwx( './components/handcart-banner/handcart-banner.wxml' );
		__wxAppCode__['components/handcart-card/handcart-card.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['components/handcart-card/handcart-card.wxml'] = [$gwx, './components/handcart-card/handcart-card.wxml'];else __wxAppCode__['components/handcart-card/handcart-card.wxml'] = $gwx( './components/handcart-card/handcart-card.wxml' );
		__wxAppCode__['components/handcart-instructions/handcart-instructions.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['components/handcart-instructions/handcart-instructions.wxml'] = [$gwx, './components/handcart-instructions/handcart-instructions.wxml'];else __wxAppCode__['components/handcart-instructions/handcart-instructions.wxml'] = $gwx( './components/handcart-instructions/handcart-instructions.wxml' );
		__wxAppCode__['components/handcart-not-request/handcart-not-request.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['components/handcart-not-request/handcart-not-request.wxml'] = [$gwx, './components/handcart-not-request/handcart-not-request.wxml'];else __wxAppCode__['components/handcart-not-request/handcart-not-request.wxml'] = $gwx( './components/handcart-not-request/handcart-not-request.wxml' );
		__wxAppCode__['components/phone/phone.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['components/phone/phone.wxml'] = [$gwx, './components/phone/phone.wxml'];else __wxAppCode__['components/phone/phone.wxml'] = $gwx( './components/phone/phone.wxml' );
		__wxAppCode__['pages/handcartexplain/handcartexplain.json'] = {"navigationBarTitleText":"手车互联使用说明","navigationBarTextStyle":"white","navigationStyle":"custom","pageOrientation":"auto","usingComponents":{"banner":"../../components/handcart-banner/handcart-banner","card":"../../components/handcart-card/handcart-card"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/handcartexplain/handcartexplain.wxml'] = [$gwx, './pages/handcartexplain/handcartexplain.wxml'];else __wxAppCode__['pages/handcartexplain/handcartexplain.wxml'] = $gwx( './pages/handcartexplain/handcartexplain.wxml' );
		__wxAppCode__['pages/handcarthome/handcarthome.json'] = {"navigationBarTitleText":"手车互联","navigationBarTextStyle":"white","navigationStyle":"custom","pageOrientation":"auto","usingComponents":{"notRequest":"../../components/handcart-not-request/handcart-not-request","custom-dailog":"../../components/custom-dailog/custom-dailog","in-phone":"../../components/phone/phone"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/handcarthome/handcarthome.wxml'] = [$gwx, './pages/handcarthome/handcarthome.wxml'];else __wxAppCode__['pages/handcarthome/handcarthome.wxml'] = $gwx( './pages/handcarthome/handcarthome.wxml' );
		__wxAppCode__['pages/handcartttsplayer/handcartttsplayer.json'] = {"navigationBarTitleText":"手车互联","navigationBarTextStyle":"white","navigationStyle":"custom","pageOrientation":"auto","usingComponents":{"notRequest":"../../components/handcart-not-request/handcart-not-request"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/handcartttsplayer/handcartttsplayer.wxml'] = [$gwx, './pages/handcartttsplayer/handcartttsplayer.wxml'];else __wxAppCode__['pages/handcartttsplayer/handcartttsplayer.wxml'] = $gwx( './pages/handcartttsplayer/handcartttsplayer.wxml' );
		__wxAppCode__['pages/privacy/privacy.json'] = {"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/privacy/privacy.wxml'] = [$gwx, './pages/privacy/privacy.wxml'];else __wxAppCode__['pages/privacy/privacy.wxml'] = $gwx( './pages/privacy/privacy.wxml' );
	
	define(".eslintrc.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";module.exports={env:{es6:!0,browser:!0,node:!0},ecmaFeatures:{modules:!0},parserOptions:{ecmaVersion:2018,sourceType:"module"},globals:{wx:!0,App:!0,Page:!0,getCurrentPages:!0,getApp:!0,Component:!0,requirePlugin:!0,requireMiniProgram:!0},rules:{}}; 
 			}); 
		define("@babel/runtime/helpers/arrayLikeToArray.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
function _arrayLikeToArray(r,a){(null==a||a>r.length)&&(a=r.length);for(var e=0,n=new Array(a);e<a;e++)n[e]=r[e];return n}module.exports=_arrayLikeToArray; 
 			}); 
		define("@babel/runtime/helpers/arrayWithoutHoles.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var arrayLikeToArray=require("./arrayLikeToArray");function _arrayWithoutHoles(r){if(Array.isArray(r))return arrayLikeToArray(r)}module.exports=_arrayWithoutHoles; 
 			}); 
		define("@babel/runtime/helpers/assertThisInitialized.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
function _assertThisInitialized(e){if(void 0===e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}module.exports=_assertThisInitialized; 
 			}); 
		define("@babel/runtime/helpers/asyncToGenerator.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
function asyncGeneratorStep(n,e,r,t,o,a,c){try{var i=n[a](c),u=i.value}catch(n){return void r(n)}i.done?e(u):Promise.resolve(u).then(t,o)}function _asyncToGenerator(n){return function(){var e=this,r=arguments;return new Promise((function(t,o){var a=n.apply(e,r);function c(n){asyncGeneratorStep(a,t,o,c,i,"next",n)}function i(n){asyncGeneratorStep(a,t,o,c,i,"throw",n)}c(void 0)}))}}module.exports=_asyncToGenerator; 
 			}); 
		define("@babel/runtime/helpers/classCallCheck.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
function _classCallCheck(a,l){if(!(a instanceof l))throw new TypeError("Cannot call a class as a function")}module.exports=_classCallCheck; 
 			}); 
		define("@babel/runtime/helpers/construct.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var setPrototypeOf=require("./setPrototypeOf"),isNativeReflectConstruct=require("./isNativeReflectConstruct");function _construct(t,e,r){return isNativeReflectConstruct()?module.exports=_construct=Reflect.construct.bind():module.exports=_construct=function(t,e,r){var o=[null];o.push.apply(o,e);var c=new(Function.bind.apply(t,o));return r&&setPrototypeOf(c,r.prototype),c},_construct.apply(null,arguments)}module.exports=_construct; 
 			}); 
		define("@babel/runtime/helpers/createClass.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var toPropertyKey=require("./toPropertyKey");function _defineProperties(e,r){for(var t=0;t<r.length;t++){var o=r[t];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,toPropertyKey(o.key),o)}}function _createClass(e,r,t){return r&&_defineProperties(e.prototype,r),t&&_defineProperties(e,t),Object.defineProperty(e,"prototype",{writable:!1}),e}module.exports=_createClass; 
 			}); 
		define("@babel/runtime/helpers/createSuper.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var getPrototypeOf=require("./getPrototypeOf"),isNativeReflectConstruct=require("./isNativeReflectConstruct"),possibleConstructorReturn=require("./possibleConstructorReturn");function _createSuper(t){var e=isNativeReflectConstruct();return function(){var r,o=getPrototypeOf(t);if(e){var s=getPrototypeOf(this).constructor;r=Reflect.construct(o,arguments,s)}else r=o.apply(this,arguments);return possibleConstructorReturn(this,r)}}module.exports=_createSuper; 
 			}); 
		define("@babel/runtime/helpers/defineProperty.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var toPropertyKey=require("./toPropertyKey");function _defineProperty(e,r,t){return(r=toPropertyKey(r))in e?Object.defineProperty(e,r,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[r]=t,e}module.exports=_defineProperty; 
 			}); 
		define("@babel/runtime/helpers/getPrototypeOf.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
function _getPrototypeOf(t){return module.exports=_getPrototypeOf=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)},_getPrototypeOf(t)}module.exports=_getPrototypeOf; 
 			}); 
		define("@babel/runtime/helpers/inherits.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var setPrototypeOf=require("./setPrototypeOf");function _inherits(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&setPrototypeOf(e,t)}module.exports=_inherits; 
 			}); 
		define("@babel/runtime/helpers/interopRequireDefault.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
module.exports=function(e){return e&&e.__esModule?e:{default:e}},module.exports.__esModule=!0,module.exports.default=module.exports;
 
 			}); 
		define("@babel/runtime/helpers/isNativeFunction.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
function _isNativeFunction(n){return-1!==Function.toString.call(n).indexOf("[native code]")}module.exports=_isNativeFunction; 
 			}); 
		define("@babel/runtime/helpers/isNativeReflectConstruct.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
function _isNativeReflectConstruct(){if("undefined"==typeof Reflect||!Reflect.construct)return!1;if(Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){}))),!0}catch(t){return!1}}module.exports=_isNativeReflectConstruct; 
 			}); 
		define("@babel/runtime/helpers/iterableToArray.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
function _iterableToArray(r){if("undefined"!=typeof Symbol&&null!=r[Symbol.iterator]||null!=r["@@iterator"])return Array.from(r)}module.exports=_iterableToArray; 
 			}); 
		define("@babel/runtime/helpers/nonIterableSpread.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
function _nonIterableSpread(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}module.exports=_nonIterableSpread; 
 			}); 
		define("@babel/runtime/helpers/objectSpread2.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var defineProperty=require("./defineProperty");function ownKeys(e,r){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(e);r&&(o=o.filter((function(r){return Object.getOwnPropertyDescriptor(e,r).enumerable}))),t.push.apply(t,o)}return t}function _objectSpread2(e){for(var r=1;r<arguments.length;r++){var t=null!=arguments[r]?arguments[r]:{};r%2?ownKeys(Object(t),!0).forEach((function(r){defineProperty(e,r,t[r])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):ownKeys(Object(t)).forEach((function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(t,r))}))}return e}module.exports=_objectSpread2; 
 			}); 
		define("@babel/runtime/helpers/possibleConstructorReturn.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var _typeof=require("./typeof"),assertThisInitialized=require("./assertThisInitialized");function _possibleConstructorReturn(e,r){if(r&&("object"===_typeof(r)||"function"==typeof r))return r;if(void 0!==r)throw new TypeError("Derived constructors may only return object or undefined");return assertThisInitialized(e)}module.exports=_possibleConstructorReturn; 
 			}); 
		define("@babel/runtime/helpers/regeneratorRuntime.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var t=require("./typeof");function r(){module.exports=r=function(){return e},module.exports.__esModule=!0,module.exports.default=module.exports;var e={},n=Object.prototype,o=n.hasOwnProperty,i=Object.defineProperty||function(t,r,e){t[r]=e.value},a="function"==typeof Symbol?Symbol:{},c=a.iterator||"@@iterator",u=a.asyncIterator||"@@asyncIterator",l=a.toStringTag||"@@toStringTag";function h(t,r,e){return Object.defineProperty(t,r,{value:e,enumerable:!0,configurable:!0,writable:!0}),t[r]}try{h({},"")}catch(t){h=function(t,r,e){return t[r]=e}}function f(t,r,e,n){var o=r&&r.prototype instanceof d?r:d,a=Object.create(o.prototype),c=new k(n||[]);return i(a,"_invoke",{value:E(t,e,c)}),a}function s(t,r,e){try{return{type:"normal",arg:t.call(r,e)}}catch(t){return{type:"throw",arg:t}}}e.wrap=f;var p={};function d(){}function v(){}function y(){}var g={};h(g,c,(function(){return this}));var m=Object.getPrototypeOf,w=m&&m(m(G([])));w&&w!==n&&o.call(w,c)&&(g=w);var x=y.prototype=d.prototype=Object.create(g);function L(t){["next","throw","return"].forEach((function(r){h(t,r,(function(t){return this._invoke(r,t)}))}))}function b(r,e){function n(i,a,c,u){var l=s(r[i],r,a);if("throw"!==l.type){var h=l.arg,f=h.value;return f&&"object"==t(f)&&o.call(f,"__await")?e.resolve(f.__await).then((function(t){n("next",t,c,u)}),(function(t){n("throw",t,c,u)})):e.resolve(f).then((function(t){h.value=t,c(h)}),(function(t){return n("throw",t,c,u)}))}u(l.arg)}var a;i(this,"_invoke",{value:function(t,r){function o(){return new e((function(e,o){n(t,r,e,o)}))}return a=a?a.then(o,o):o()}})}function E(t,r,e){var n="suspendedStart";return function(o,i){if("executing"===n)throw new Error("Generator is already running");if("completed"===n){if("throw"===o)throw i;return N()}for(e.method=o,e.arg=i;;){var a=e.delegate;if(a){var c=_(a,e);if(c){if(c===p)continue;return c}}if("next"===e.method)e.sent=e._sent=e.arg;else if("throw"===e.method){if("suspendedStart"===n)throw n="completed",e.arg;e.dispatchException(e.arg)}else"return"===e.method&&e.abrupt("return",e.arg);n="executing";var u=s(t,r,e);if("normal"===u.type){if(n=e.done?"completed":"suspendedYield",u.arg===p)continue;return{value:u.arg,done:e.done}}"throw"===u.type&&(n="completed",e.method="throw",e.arg=u.arg)}}}function _(t,r){var e=r.method,n=t.iterator[e];if(void 0===n)return r.delegate=null,"throw"===e&&t.iterator.return&&(r.method="return",r.arg=void 0,_(t,r),"throw"===r.method)||"return"!==e&&(r.method="throw",r.arg=new TypeError("The iterator does not provide a '"+e+"' method")),p;var o=s(n,t.iterator,r.arg);if("throw"===o.type)return r.method="throw",r.arg=o.arg,r.delegate=null,p;var i=o.arg;return i?i.done?(r[t.resultName]=i.value,r.next=t.nextLoc,"return"!==r.method&&(r.method="next",r.arg=void 0),r.delegate=null,p):i:(r.method="throw",r.arg=new TypeError("iterator result is not an object"),r.delegate=null,p)}function O(t){var r={tryLoc:t[0]};1 in t&&(r.catchLoc=t[1]),2 in t&&(r.finallyLoc=t[2],r.afterLoc=t[3]),this.tryEntries.push(r)}function j(t){var r=t.completion||{};r.type="normal",delete r.arg,t.completion=r}function k(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(O,this),this.reset(!0)}function G(t){if(t){var r=t[c];if(r)return r.call(t);if("function"==typeof t.next)return t;if(!isNaN(t.length)){var e=-1,n=function r(){for(;++e<t.length;)if(o.call(t,e))return r.value=t[e],r.done=!1,r;return r.value=void 0,r.done=!0,r};return n.next=n}}return{next:N}}function N(){return{value:void 0,done:!0}}return v.prototype=y,i(x,"constructor",{value:y,configurable:!0}),i(y,"constructor",{value:v,configurable:!0}),v.displayName=h(y,l,"GeneratorFunction"),e.isGeneratorFunction=function(t){var r="function"==typeof t&&t.constructor;return!!r&&(r===v||"GeneratorFunction"===(r.displayName||r.name))},e.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,y):(t.__proto__=y,h(t,l,"GeneratorFunction")),t.prototype=Object.create(x),t},e.awrap=function(t){return{__await:t}},L(b.prototype),h(b.prototype,u,(function(){return this})),e.AsyncIterator=b,e.async=function(t,r,n,o,i){void 0===i&&(i=Promise);var a=new b(f(t,r,n,o),i);return e.isGeneratorFunction(r)?a:a.next().then((function(t){return t.done?t.value:a.next()}))},L(x),h(x,l,"Generator"),h(x,c,(function(){return this})),h(x,"toString",(function(){return"[object Generator]"})),e.keys=function(t){var r=Object(t),e=[];for(var n in r)e.push(n);return e.reverse(),function t(){for(;e.length;){var n=e.pop();if(n in r)return t.value=n,t.done=!1,t}return t.done=!0,t}},e.values=G,k.prototype={constructor:k,reset:function(t){if(this.prev=0,this.next=0,this.sent=this._sent=void 0,this.done=!1,this.delegate=null,this.method="next",this.arg=void 0,this.tryEntries.forEach(j),!t)for(var r in this)"t"===r.charAt(0)&&o.call(this,r)&&!isNaN(+r.slice(1))&&(this[r]=void 0)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(t){if(this.done)throw t;var r=this;function e(e,n){return a.type="throw",a.arg=t,r.next=e,n&&(r.method="next",r.arg=void 0),!!n}for(var n=this.tryEntries.length-1;n>=0;--n){var i=this.tryEntries[n],a=i.completion;if("root"===i.tryLoc)return e("end");if(i.tryLoc<=this.prev){var c=o.call(i,"catchLoc"),u=o.call(i,"finallyLoc");if(c&&u){if(this.prev<i.catchLoc)return e(i.catchLoc,!0);if(this.prev<i.finallyLoc)return e(i.finallyLoc)}else if(c){if(this.prev<i.catchLoc)return e(i.catchLoc,!0)}else{if(!u)throw new Error("try statement without catch or finally");if(this.prev<i.finallyLoc)return e(i.finallyLoc)}}}},abrupt:function(t,r){for(var e=this.tryEntries.length-1;e>=0;--e){var n=this.tryEntries[e];if(n.tryLoc<=this.prev&&o.call(n,"finallyLoc")&&this.prev<n.finallyLoc){var i=n;break}}i&&("break"===t||"continue"===t)&&i.tryLoc<=r&&r<=i.finallyLoc&&(i=null);var a=i?i.completion:{};return a.type=t,a.arg=r,i?(this.method="next",this.next=i.finallyLoc,p):this.complete(a)},complete:function(t,r){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&r&&(this.next=r),p},finish:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.finallyLoc===t)return this.complete(e.completion,e.afterLoc),j(e),p}},catch:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.tryLoc===t){var n=e.completion;if("throw"===n.type){var o=n.arg;j(e)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(t,r,e){return this.delegate={iterator:G(t),resultName:r,nextLoc:e},"next"===this.method&&(this.arg=void 0),p}},e}module.exports=r,module.exports.__esModule=!0,module.exports.default=module.exports;
 
 			}); 
		define("@babel/runtime/helpers/setPrototypeOf.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
function _setPrototypeOf(t,e){return module.exports=_setPrototypeOf=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t},_setPrototypeOf(t,e)}module.exports=_setPrototypeOf; 
 			}); 
		define("@babel/runtime/helpers/toConsumableArray.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var arrayWithoutHoles=require("./arrayWithoutHoles"),iterableToArray=require("./iterableToArray"),unsupportedIterableToArray=require("./unsupportedIterableToArray"),nonIterableSpread=require("./nonIterableSpread");function _toConsumableArray(r){return arrayWithoutHoles(r)||iterableToArray(r)||unsupportedIterableToArray(r)||nonIterableSpread()}module.exports=_toConsumableArray; 
 			}); 
		define("@babel/runtime/helpers/toPrimitive.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var _typeof=require("./typeof");function _toPrimitive(r,t){if("object"!==_typeof(r)||null===r)return r;var e=r[Symbol.toPrimitive];if(void 0!==e){var i=e.call(r,t||"default");if("object"!==_typeof(i))return i;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(r)}module.exports=_toPrimitive; 
 			}); 
		define("@babel/runtime/helpers/toPropertyKey.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var _typeof=require("./typeof"),toPrimitive=require("./toPrimitive");function _toPropertyKey(r){var t=toPrimitive(r,"string");return"symbol"===_typeof(t)?t:String(t)}module.exports=_toPropertyKey; 
 			}); 
		define("@babel/runtime/helpers/typeof.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
function _typeof(o){return module.exports=_typeof="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(o){return typeof o}:function(o){return o&&"function"==typeof Symbol&&o.constructor===Symbol&&o!==Symbol.prototype?"symbol":typeof o},_typeof(o)}module.exports=_typeof; 
 			}); 
		define("@babel/runtime/helpers/unsupportedIterableToArray.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var arrayLikeToArray=require("./arrayLikeToArray");function _unsupportedIterableToArray(r,e){if(r){if("string"==typeof r)return arrayLikeToArray(r,e);var t=Object.prototype.toString.call(r).slice(8,-1);return"Object"===t&&r.constructor&&(t=r.constructor.name),"Map"===t||"Set"===t?Array.from(r):"Arguments"===t||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?arrayLikeToArray(r,e):void 0}}module.exports=_unsupportedIterableToArray; 
 			}); 
		define("@babel/runtime/helpers/wrapNativeSuper.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var getPrototypeOf=require("./getPrototypeOf"),setPrototypeOf=require("./setPrototypeOf"),isNativeFunction=require("./isNativeFunction"),construct=require("./construct");function _wrapNativeSuper(t){var e="function"==typeof Map?new Map:void 0;return module.exports=_wrapNativeSuper=function(t){if(null===t||!isNativeFunction(t))return t;if("function"!=typeof t)throw new TypeError("Super expression must either be null or a function");if(void 0!==e){if(e.has(t))return e.get(t);e.set(t,r)}function r(){return construct(t,arguments,getPrototypeOf(this).constructor)}return r.prototype=Object.create(t.prototype,{constructor:{value:r,enumerable:!1,writable:!0,configurable:!0}}),setPrototypeOf(r,t)},_wrapNativeSuper(t)}module.exports=_wrapNativeSuper; 
 			}); 
		define("utils/appUtils.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.initIsWMPF=function(){var o=wx.getSystemInfoSync().host,n=wx.getLaunchOptionsSync().scene;console.log("host",o),console.log("scene",n),null!=o&&o.env&&o.env,exports.isWMPF=e=!0;console.log("handcarthome isWMPF",e)},exports.isWMPF=void 0,exports.log=function(){for(var s,l=arguments.length,t=new Array(l),c=0;c<l;c++)t[c]=arguments[c];var i=t.join(",");e&&wmpf.Channel.invoke({command:"oem_log",data:{log_level:6,message:n+" : "+i},success:function(o){console.log("oem_log success")},fail:function(o){console.log("oem_log fail",JSON.stringify(o))}});o.info(n,i),(s=console).log.apply(s,[n+" : "].concat(t))};var o=(0,require("./log").getRealtimeLogManager)(),e=!1;exports.isWMPF=e;__wxConfig.envVersion;var n="Send2Car"; 
 			}); 
		define("utils/env.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.setEnvInfo=exports.setAuthInfo=exports.setAppPagePaths=exports.isAppPageExist=exports.getHomePage=exports.getEnvInfo=exports.getAuthInfo=exports.getAppPagePaths=void 0;var e=require("../@babel/runtime/helpers/regeneratorRuntime"),t=require("../@babel/runtime/helpers/asyncToGenerator"),r={wxAppId:"wx73da2acfe7473e89",appVersion:"",appEnv:"",client:"",cloudEnvId:""},n=void 0,o=[];exports.setAuthInfo=function(e,t){for(n=e;o.length;){var r=o.shift();t?r.reject(t):r.resolve(n)}};var s=function(){var r=t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(console.log("getAuthInfo",n),void 0===n){e.next=3;break}return e.abrupt("return",n);case 3:return e.abrupt("return",new Promise((function(e,t){return o.push({resolve:e,reject:t})})));case 4:case"end":return e.stop()}}),t)})));return function(){return r.apply(this,arguments)}}();exports.getAuthInfo=s;exports.getEnvInfo=function(){return r};exports.setEnvInfo=function(e){var t=e.wxAppId,n=e.appVersion,o=e.appEnv,s=e.client,a=e.cloudEnvId;r.wxAppId=t,r.appVersion=n,r.appEnv=o,r.client=s,r.cloudEnvId=a};var a=[],p=null;exports.getAppPagePaths=function(){return a};exports.setAppPagePaths=function(e,t){a=e;var r=t||{},n=r.isTab,o=void 0!==n&&n,s=r.path,i=void 0===s?"":s,u=r.tabs;p={isTab:o,path:i,tabs:void 0===u?[]:u}};exports.isAppPageExist=function(e){var t=e?String(e).split("?")[0]:"";if(!t||!Array.isArray(a))return!1;var r="/"===t[0]?t.substring(1):t;return a.some((function(e){return e===r||e==="/".concat(r)}))};var i="wx65cc950f42e8fff1",u="wxa7ce727b525f80b0";exports.getHomePage=function(){var e,t;if(p)return p;var r=null===(e=wx.getAccountInfoSync())||void 0===e||null===(t=e.miniProgram)||void 0===t?void 0:t.appId,n=[i,u].indexOf(r)>-1?"/modules/home/pages/index/index":"/modules/car/index/index";return p={isTab:!1,path:n,tabs:[]}}; 
 			}); 
		define("utils/log.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getRealtimeLogManager=exports.getLogManager=exports.RTLOG=exports.LOG=void 0,exports.myLog=function(){var n;(n=console).log.apply(n,arguments),i.log.apply(i,arguments),l.info.apply(l,arguments)};var n=require("../@babel/runtime/helpers/toConsumableArray"),r=null,e=null,t={debug:function(){},info:function(){},log:function(){},warn:function(){},error:function(){},addFilterMsg:function(){},setFilterMsg:function(){}};function o(){return null===r&&(r=wx.getLogManager?wx.getLogManager():t),r}function a(){return null===e&&(e=wx.getRealtimeLogManager?wx.getRealtimeLogManager():t),e}var g=function(n){return n.map((function(n){return"string"==typeof n?n:JSON.stringify(n)}))},i={debug:function(){for(var r,e=arguments.length,t=new Array(e),a=0;a<e;a++)t[a]=arguments[a];(r=o()).debug.apply(r,n(g(t)))},info:function(){for(var r,e=arguments.length,t=new Array(e),a=0;a<e;a++)t[a]=arguments[a];(r=o()).info.apply(r,n(g(t)))},log:function(){for(var r,e=arguments.length,t=new Array(e),a=0;a<e;a++)t[a]=arguments[a];(r=o()).log.apply(r,n(g(t)))},warn:function(){for(var r,e=arguments.length,t=new Array(e),a=0;a<e;a++)t[a]=arguments[a];(r=o()).warn.apply(r,n(g(t)))},error:function(){i.warn.apply(i,arguments)}};exports.LOG=i;var l={info:function(){for(var r,e=arguments.length,t=new Array(e),o=0;o<e;o++)t[o]=arguments[o];(r=a()).info.apply(r,n(g(t)))},warn:function(){for(var r,e=arguments.length,t=new Array(e),o=0;o<e;o++)t[o]=arguments[o];(r=a()).warn.apply(r,n(g(t)))},error:function(){for(var r,e=arguments.length,t=new Array(e),o=0;o<e;o++)t[o]=arguments[o];(r=a()).error.apply(r,n(g(t)))},addFilterMsg:function(n){a().addFilterMsg(n)},setFilterMsg:function(n){a().setFilterMsg(n)}};exports.RTLOG=l;exports.getLogManager=function(){return i};exports.getRealtimeLogManager=function(){return l}; 
 			}); 
		define("utils/md5.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var r=function(r){for(var n=function(r,n){var t=2147483648&r,e=2147483648&n,u=1073741824&r,o=1073741824&n,a=(1073741823&r)+(1073741823&n);return u&o?2147483648^a^t^e:u|o?1073741824&a?3221225472^a^t^e:1073741824^a^t^e:a^t^e},t=function(r){for(var n="",t=0;t<=3;t+=1){var e="0".concat((r>>>8*t&255).toString(16));n+=e.substr(e.length-2,2)}return n},e=1732584193,u=4023233417,o=2562383102,a=271733878,c=[[7,12,17,22],[5,9,14,20],[4,11,16,23],[6,10,15,21]],f="16b05af49e38d27c58be147ad0369cf207e5c3a18f6d4b29".split("").map((function(r){return parseInt(r,16)})),i=[3614090360,3905402710,606105819,3250441966,4118548399,1200080426,2821735955,4249261313,1770035416,2336552879,4294925233,2304563134,1804603682,4254626195,2792965006,1236535329,4129170786,3225465664,643717713,3921069994,3593408605,38016083,3634488961,3889429448,568446438,3275163606,4107603335,1163531501,2850285829,4243563512,1735328473,2368359562,4294588738,2272392833,1839030562,4259657740,2763975236,1272893353,4139469664,3200236656,681279174,3936430074,3572445317,76029189,3654602809,3873151461,530742520,3299628645,4096336452,1126891415,2878612391,4237533241,1700485571,2399980690,4293915773,2240044497,1873313359,4264355552,2734768916,1309151649,4149444226,3174756917,718787259,3951481745],s=function(r){var n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0;return(r+n)%4},v=function(r,n,t){return r&n|~r&t},d=function(r,n,t){return r&t|n&~t},h=function(r,n,t){return r^n^t},p=function(r,n,t){return n^(r|~t)},l=function(r){for(var n=r.length,t=16*((n+8-(n+8)%64)/64+1),e=Array(t-1),u=0;u<=n;){var o=(u-u%4)/4,a=u%4*8,c=u===n?128:r.charCodeAt(u);e[o]|=c<<a,u+=1}return e[t-2]=n<<3,e[t-1]=n>>>29,e}(function(r){for(var n=r.replace(/\r\n/g,"\n"),t=function(r){return String.fromCharCode(r)},e=[],u=0;u<n.length;u+=1){var o=n.charCodeAt(u);o<128?e.push(t(o)):o<2048?e.push(t(o>>6|192),t(63&o|128)):o<55296||o>=57344?e.push(t(o>>12|224),t(o>>6&63|128),t(63&o|128)):(o=65536+((1023&o)<<10|1023&n.charCodeAt(u+=1)),e.push(t(o>>18|240),t(o>>12&63|128),t(o>>6&63|128),t(63&o|128)))}return e.join("")}(r)),g=function(r){var t=e,g=u,b=o,C=a,x=[e,a,o,u];i.forEach((function(t,e){var u=e%16,o=e/16<<0,a=e<16?e:f[e-16],i=[v,d,h,p][o];x[s(u)]=function(r){var t,e,u=r.FN,o=r.a,a=r.b,c=r.c,f=r.d,i=r.x,s=r.s,v=r.ac,d=n(o,n(n(u(a,c,f),i),v));return n((t=d)<<(e=s)|t>>>32-e,a)}({FN:i,a:x[s(u)],b:x[s(u,3)],c:x[s(u,2)],d:x[s(u,1)],x:l[r+a],s:c[o][u%4],ac:t})})),e=n(x[0],t),u=n(x[3],g),o=n(x[2],b),a=n(x[1],C)},b=0;b<l.length;b+=16)g(b);return(t(e)+t(u)+t(o)+t(a)).toLowerCase()};exports.default=r; 
 			}); 
		define("utils/objUtils.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.JsonParseError=void 0,exports.safeJsonParse=function(r){var e=arguments.length>1&&void 0!==arguments[1]&&arguments[1];try{return JSON.parse(r)}catch(t){if(e)throw new i("JSON.parse error",r)}return r},exports.serialize=void 0;var r=require("../@babel/runtime/helpers/createClass"),e=require("../@babel/runtime/helpers/classCallCheck"),t=require("../@babel/runtime/helpers/inherits"),a=require("../@babel/runtime/helpers/createSuper"),s=require("../@babel/runtime/helpers/wrapNativeSuper");exports.serialize=function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!r)return"";var e=[];return Object.keys(r).forEach((function(t){e.push("".concat(t,"=").concat(r[t]))})),e.join("&")};var i=function(s){t(n,s);var i=a(n);function n(r,t){var a;return e(this,n),(a=i.call(this,r)).data=t,a}return r(n)}(s(Error));exports.JsonParseError=i; 
 			}); 
		define("utils/screenTypeHelper.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.VERTICAL=exports.UNKNOWN=exports.HORIZONTAL=exports.BIG=void 0,exports.getCurrentScreenType=i,exports.getRation=r,exports.horizontalBaseHeight=void 0,exports.initScreenType=function(){var i=wx.canIUse("getInvokeChannel");if((0,e.taesLog)("initScreenType called, useInvokeChannel:"+i),i){wx.getInvokeChannel().invoke({command:"apiGetScreenInfo",success:function(i){t=JSON.stringify(i.screenType),wx.setStorageSync("screenTypeFromNative",t),exports.mAvailableHeightFromNative=a=i.availableHeight,exports.mAvailableWidthFromNative=n=i.availableWidth,(0,e.taesLog)("success getScreenInfo = "+JSON.stringify(i))},fail:function(t){(0,e.taesLog)("fail getScreenType:"+JSON.stringify(t))}})}},exports.isDaZhongGPScreenType=function(){return a>966&&a<986&&n>2198&&n<2218},exports.isVerticalScreenType=function(){var t="2"===i();return(0,e.taesLog)("getCurrentScreenType isVerticalScreen: ".concat(t)),t},exports.mAvailableWidthFromNative=exports.mAvailableHeightFromNative=void 0,exports.registerScreenConfigrationChangedListener=function(i){if(wx.canIUse("getInvokeChannel")){var o=wx.getInvokeChannel();o.registerEvent({event:"screenTypeUpdate",success:function(t){(0,e.taesLog)("success screenTypeUpdate :"+JSON.stringify(t))},fail:function(t){(0,e.taesLog)("fail screenTypeUpdate:"+JSON.stringify(t))}}),o.on("screenTypeUpdate",(function(o){var s=JSON.parse(o.data.data?o.data.data:o.data?o.data:o);(0,e.taesLog)("screenTypeUpdate called, the latest screen data = "+JSON.stringify(s)),function(e){t=JSON.stringify(e.screenType),wx.setStorageSync("screenTypeFromNative",t),exports.mAvailableHeightFromNative=a=e.availableHeight,exports.mAvailableWidthFromNative=n=e.availableWidth}(s),ration=r();var c={ration:ration,screenType:t,availableHeight:a,availableWidth:n};i(c)}))}};var e=require("./utils");exports.UNKNOWN="0";exports.VERTICAL="2";exports.BIG="3";exports.HORIZONTAL="5";exports.horizontalBaseHeight=720;var t,a,n;function i(){var e="2",t=wx.getSystemInfoSync(),a=t.windowHeight,n=t.windowWidth;if(console.log("getSystemInfo",t),!a||!n)return e;var i=n/a;return console.log("aspectRatio"+i),e=i>2.2?"5":i<=1.16?"2":"3",console.log("screen---------------"+e),e}function r(){var i=wx.getSystemInfoSync().pixelRatio;(0,e.taesLog)("currScreenType = ".concat(t," availableHeight = ").concat(a,"\n    availableWidth = ").concat(n," pixelRatio = ").concat(i,"\n    "));var r=7.2;switch(t){case"2":r=14;break;case"5":case"3":default:r=7.2}return Math.min(n,a)/100/r/i}exports.mAvailableHeightFromNative=a,exports.mAvailableWidthFromNative=n; 
 			}); 
		define("utils/storage.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.clear=function(){wx.clearStorageSync()},exports.getItem=function(e){return wx.getStorageSync(e)},exports.removeItem=function(e){wx.removeStorageSync(e)},exports.setItem=function(e,t){wx.setStorageSync(e,t)}; 
 			}); 
		define("utils/user.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.requestUserInfo=function(){return q.apply(this,arguments)},exports.userLoginFn=void 0;var t=require("../@babel/runtime/helpers/classCallCheck"),r=require("../@babel/runtime/helpers/createClass"),n=require("../@babel/runtime/helpers/regeneratorRuntime"),a=require("../@babel/runtime/helpers/asyncToGenerator"),s=require("../@babel/runtime/helpers/objectSpread2"),o=require("../@babel/runtime/helpers/typeof"),u=e(require("./md5")),i=require("./env"),c=require("./objUtils"),l=1===getApp().globalData.env?"https://mycar.tai.qq.com/":"https://devmycar.tai.qq.com/",h=function(e){return Object.keys(e).sort().map((function(t){var r=e[t];return"".concat(t).concat("object"===o(r)?JSON.stringify(r):r)})).join("")},p=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};console.log("sign");var t="",r=(0,u.default)(h(e)+t);return console.log("after md5"),s(s({},e),{},{sign:r})},f=function(){var e=a(n().mark((function e(){var t,r,a,o,u,c,l,h,p,f,d,m,b,g,k,x=arguments;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t=x.length>0&&void 0!==x[0]?x[0]:{},r=!(x.length>1&&void 0!==x[1])||x[1],a=x.length>2&&void 0!==x[2]?x[2]:{},console.log("composeParam"),o="1.0",u=(0,i.getEnvInfo)(),c=u.appVersion,l=u.wxAppId,h=u.client,p=Math.random().toString(36).substr(2,10),f=Date.now(),d=Math.random().toString().slice(2,7),m=["","sinan","mycar"].indexOf(h)+7,b="".concat(f).concat(m).concat(d),e.next=13,v(t,r);case 13:return g=e.sent,k=Object.assign({version:o,appVersion:c,nonce:p,timestamp:f,seqId:b,wxAppId:l},s({},a),s({},g)),Object.keys(k).forEach((function(e){"number"==typeof k[e]&&isNaN(k[e])&&delete k[e],void 0===k[e]&&delete k[e]})),e.abrupt("return",k);case 17:case"end":return e.stop()}}),e)})));return function(){return e.apply(this,arguments)}}(),d={},v=function(){var e=a(n().mark((function e(t,r){var a,o,u,i;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(console.log("modifyAuthParam",t,r),a=s({},t),!r){e.next=8;break}return u=(o=d).userId,i=o.token,console.log("modifyAuthParam",u),a.userId=u,a.token=i,e.abrupt("return",a);case 8:return delete a.token,e.abrupt("return",a);case 10:case"end":return e.stop()}}),e)})));return function(t,r){return e.apply(this,arguments)}}(),m=function(){function e(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{withAuth:!0};t(this,e),this.host="",this.withAuth=!0,this.baseParam={},r.host&&(this.host=r.host),void 0!==r.withAuth&&(this.withAuth=!!r.withAuth),this.baseParam=r.baseParam||{}}var s,o,u,i;return r(e,[{key:"makeUrl",value:function(t){if(/^http/i.test(t))return t;var r=this.host||e.defaultHost,n=/^http/i.test(r)?r:"https://".concat(r);return"".concat(n,"/").concat(t)}},{key:"get",value:function(e,t,r){return this.doRequest(e,t,"GET",r)}},{key:"post",value:function(e,t,r){return this.doRequest(e,t,"POST",r)}},{key:"execGet",value:function(e,t,r){return this.createRequestTask(e,t,"GET",r)}},{key:"execPost",value:function(e,t,r){return this.createRequestTask(e,t,"POST",r)}},{key:"upload",value:(i=a(n().mark((function e(t,r,a,s){var o,u,i=this;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,f(a,this.withAuth,this.baseParam);case 2:return o=e.sent,e.next=5,new Promise((function(e,n){wx.uploadFile({name:"content",url:i.makeUrl(t),filePath:r,formData:p(o),header:s,success:e,fail:n})}));case 5:if("string"!=typeof(null==(u=e.sent)?void 0:u.data)){e.next=8;break}return e.abrupt("return",(0,c.safeJsonParse)(null==u?void 0:u.data));case 8:return e.abrupt("return",null==u?void 0:u.data);case 9:case"end":return e.stop()}}),e,this)}))),function(e,t,r,n){return i.apply(this,arguments)})},{key:"doRequest",value:(u=a(n().mark((function e(t){var r,a,s,o,u=arguments;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=u.length>1&&void 0!==u[1]?u[1]:{},a=u.length>2&&void 0!==u[2]?u[2]:"POST",s=u.length>3&&void 0!==u[3]?u[3]:{},e.next=5,this.createRequestTask(t,r,a,s);case 5:if("string"!=typeof(null==(o=e.sent)?void 0:o.data)){e.next=8;break}return e.abrupt("return",(0,c.safeJsonParse)(null==o?void 0:o.data));case 8:return e.abrupt("return",null==o?void 0:o.data);case 9:case"end":return e.stop()}}),e,this)}))),function(e){return u.apply(this,arguments)})},{key:"serialize",value:(o=a(n().mark((function e(t){var r,a,s,o,u,i=arguments;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=i.length>1&&void 0!==i[1]?i[1]:{},a=this.makeUrl(t),e.next=4,f(r,this.withAuth,this.baseParam);case 4:return s=e.sent,o=p(s),u=[],Object.keys(o).forEach((function(e){var t=encodeURIComponent(o[e]);u.push("".concat(e,"=").concat(t))})),u.length&&(a+=(/\?/.test(a)?"&":"?")+u.join("&")),e.abrupt("return",Promise.resolve({url:a}));case 10:case"end":return e.stop()}}),e,this)}))),function(e){return o.apply(this,arguments)})},{key:"createRequestTask",value:(s=a(n().mark((function e(t){var r,a,s,o,u,i,c=this,l=arguments;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=l.length>1&&void 0!==l[1]?l[1]:{},a=l.length>2&&void 0!==l[2]?l[2]:"POST",s=l.length>3&&void 0!==l[3]?l[3]:{},e.next=5,f(r,this.withAuth,this.baseParam);case 5:return o=e.sent,u=p(o),e.next=9,new Promise((function(e,r){wx.request({url:c.makeUrl(t),header:s,method:a,data:u,success:function(t){e(t)},fail:function(e){r(e),console.log("createRequestTask fail",e)}})}));case 9:return i=e.sent,e.abrupt("return",i);case 11:case"end":return e.stop()}}),e,this)}))),function(e){return s.apply(this,arguments)})}]),e}();m.defaultHost="";var b=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return new m(e)},g=function(){return new Promise((function(e,t){wx.login({success:function(t){var r=t.code;e(r),console.log("getCode, suc")},fail:function(){t(),console.log("getCode, fail")}})}))},k=!1,x=function(){var e=a(n().mark((function e(){var t,r;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(console.log("loginFn"),!k){e.next=3;break}return e.abrupt("return");case 3:return k=!0,t={},e.prev=5,e.next=8,w();case 8:if(10!==(r=e.sent).errCode&&r.resData.userInfo&&r.resData.userInfo.uid){e.next=13;break}return e.next=12,w();case 12:r=e.sent;case 13:0===r.errCode&&(t=r.resData.userInfo,d=s(s({},t),{},{userId:t.uid})),k=!1,e.next=20;break;case 17:e.prev=17,e.t0=e.catch(5),k=!1;case 20:return e.abrupt("return",t);case 21:case"end":return e.stop()}}),e,null,[[5,17]])})));return function(){return e.apply(this,arguments)}}();function w(){return y.apply(this,arguments)}function y(){return(y=a(n().mark((function e(){var t,r,a;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return console.log("login"),t={},e.prev=2,e.next=5,g();case 5:return r=e.sent,console.log("after getCode"),a={},"",e.next=11,b({withAuth:!1,host:l}).post("user/login",{code:r,registerSource:a,sceneId:""});case 11:t=e.sent,e.next=17;break;case 14:e.prev=14,e.t0=e.catch(2),console.error(e.t0);case 17:return e.abrupt("return",{errCode:t.errCode,resData:t.resData||{}});case 18:case"end":return e.stop()}}),e,null,[[2,14]])})))).apply(this,arguments)}function q(){return(q=a(n().mark((function e(){var t;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return console.log("requestUserInfo start"),t={},e.next=4,b({withAuth:!0,host:l}).post("user/getinfo",d);case 4:return t=e.sent,console.log("requestUserInfo",t),e.abrupt("return",t);case 7:case"end":return e.stop()}}),e)})))).apply(this,arguments)}exports.userLoginFn=x; 
 			}); 
		define("utils/util.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=function(t){return(t=t.toString())[1]?t:"0".concat(t)};module.exports={formatTime:function(e){var n=e.getFullYear(),o=e.getMonth()+1,r=e.getDate(),a=e.getHours(),c=e.getMinutes(),u=e.getSeconds();return"".concat([n,o,r].map(t).join("/")," ").concat([a,c,u].map(t).join(":"))}}; 
 			}); 
		define("utils/utils.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.formatTime=function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"Y-m-d",r=10===String(t).length?1e3*t:t,n=new Date(r),o={Y:String(n.getFullYear()),y:String(n.getFullYear()).substr(-2),m:String(n.getMonth()+1).padStart(2,0),d:String(n.getDate()).padStart(2,0),H:String(n.getHours()).padStart(2,0),h:String((n.getHours()+11)%12+1).padStart(2,0),i:String(n.getMinutes()).padStart(2,0),s:String(n.getSeconds()).padStart(2,0)},i=/[YymdHhis]/g;return e.replace(i,(function(t){return o[t]}))},exports.promisify=function(t){return function(e){for(var r=arguments.length,n=new Array(r>1?r-1:0),o=1;o<r;o++)n[o-1]=arguments[o];return new Promise((function(r,o){t.apply(void 0,[Object.assign({},e,{success:r,fail:o})].concat(n))}))}},exports.taesLog=void 0,exports.throttle=function(t,e){null!=e&&null!=e||(e=1500);var r=null;return function(){var n=+new Date;(n-r>e||!r)&&(r=n,t.apply(this,arguments))}};exports.taesLog=function(t){console.log("PhoneCar:"+JSON.stringify(t))}; 
 			}); 
		define("app.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var n=require("./utils/appUtils"),e=require("./utils/screenTypeHelper"),o="";App({onLaunch:function(){(0,n.log)("onLaunch: version,isWMPF","0.2.21-03071805",n.isWMPF),(0,n.initIsWMPF)(),this.checkForUpdate();var e=wx.getStorageSync("logs")||[];e.unshift(Date.now()),wx.setStorageSync("logs",e),wx.login({success:function(n){}})},checkForUpdate:function(){if(n.isWMPF){var e=wx.getUpdateManager();e.onCheckForUpdate((function(e){(0,n.log)("onCheckForUpdate",JSON.stringify(e)),o=e.version})),e.onUpdateReady((function(){if(!o){var t=wx.getAccountInfoSync().miniProgram;(0,n.log)("getAccountInfoSync:miniProgram",JSON.stringify(t)),o=t.version}wx.showModal({title:"更新提示",content:"新版本".concat(o,"已经准备好，是否重启应用？"),success:function(o){(0,n.log)("onUpdateReady",JSON.stringify(o)),o.confirm&&e.applyUpdate()}})})),e.onUpdateFailed((function(){(0,n.log)("onUpdateFailed")}))}},globalData:{currentShow:(0,e.getCurrentScreenType)(),userInfo:null,env:1}}); 
 			}); 	require("app.js");
 		__wxRoute = 'components/custom-dailog/custom-dailog';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'components/custom-dailog/custom-dailog.js';	define("components/custom-dailog/custom-dailog.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{showModal:{type:Boolean,value:!1},showModalClose:{type:Boolean,value:!0},screen:{type:String,value:""}},methods:{closeModal:function(){this.setData({showModal:!1}),this.triggerEvent("close")}}}); 
 			}); 	require("components/custom-dailog/custom-dailog.js");
 		__wxRoute = 'components/handcart-banner/handcart-banner';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'components/handcart-banner/handcart-banner.js';	define("components/handcart-banner/handcart-banner.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=null,e=null;Component({properties:{cardDataList:{type:Array,value:[]}},data:{currentPage:0},attached:function(){console.log("attached")},detached:function(){console.log("detached")},methods:{startInter:function(){this.setCurrentPlay(0)},stopInter:function(){var n,l,o,a;console.log("stopInter"),t=this.selectComponent("#page0"),e=this.selectComponent("#page1"),null===(n=t)||void 0===n||null===(l=n.stopAndResetInter)||void 0===l||l.call(n),null===(o=e)||void 0===o||null===(a=o.stopAndResetInter)||void 0===a||a.call(o)},switchPage:function(t){console.log("switchPage: ",JSON.stringify(t.detail)),this.setCurrentPlay(t.detail.current)},setCurrentPlay:function(n){var l=this;this.setData({currentPage:n},(function(){var n,o,a,r,s,i,c,u;(t=l.selectComponent("#page0"),e=l.selectComponent("#page1"),0==l.data.currentPage)?(null===(n=t)||void 0===n||null===(o=n.restartInter)||void 0===o||o.call(n),null===(a=e)||void 0===a||null===(r=a.stopAndResetInter)||void 0===r||r.call(a)):(null===(s=e)||void 0===s||null===(i=s.restartInter)||void 0===i||i.call(s),null===(c=t)||void 0===c||null===(u=c.stopAndResetInter)||void 0===u||u.call(c))}))}}}); 
 			}); 	require("components/handcart-banner/handcart-banner.js");
 		__wxRoute = 'components/handcart-card/handcart-card';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'components/handcart-card/handcart-card.js';	define("components/handcart-card/handcart-card.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../utils/screenTypeHelper");Component({properties:{currentStepIndex:Number,currentImageIndex:Number,cardData:{type:Object,value:{currentShow:"2"}},UNKNOWN:{type:Number,value:e.UNKNOWN},VERTICAL:{type:Number,value:e.VERTICAL},BIG:{type:Number,value:e.BIG},HORIZONTAL:{type:Number,value:e.HORIZONTAL}},data:{inter:"",isDaZhongGP:(0,e.isDaZhongGPScreenType)()},methods:{startInter:function(){var e=this;this.data.inter=setInterval((function(){var t=e.data.currentStepIndex,r=e.data.currentImageIndex;console.log("setInterval 每过".concat(3e3,"毫秒执行一次任务 currentImageIndex = ").concat(r,", currentStepIndex = ").concat(t)),(r+=1)%2==0&&(t+=1),t>2&&(t=0,r=0),e.setData({currentStepIndex:t,currentImageIndex:r})}),3e3)},stopInter:function(){clearInterval(this.data.inter)},stopAndResetInter:function(){var e=this;this.setData({currentStepIndex:0,currentImageIndex:0},(function(){e.stopInter()}))},restartInter:function(){var e=this;console.log("card parseScreenTypeData :".concat(this.data.cardData.currentShow)),this.setData({currentStepIndex:0,currentImageIndex:0},(function(){e.stopInter(),e.startInter()}))},switchTab:function(e){var t=this;console.log("switchTab: ",JSON.stringify(e.currentTarget)),e.currentTarget.id!=this.data.currentStepIndex&&this.setData({currentStepIndex:e.currentTarget.id,currentImageIndex:2*e.currentTarget.id},(function(){t.stopInter(),t.startInter()}))}}}); 
 			}); 	require("components/handcart-card/handcart-card.js");
 		__wxRoute = 'components/handcart-instructions/handcart-instructions';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'components/handcart-instructions/handcart-instructions.js';	define("components/handcart-instructions/handcart-instructions.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{select_tap:Number},methods:{swiperChange:function(e){this.triggerEvent("swiperChange",{current:e.detail.current})},tapHandler:function(e){this.triggerEvent("tapHandler",{id:e.currentTarget.id})},stopTouchMove:function(){return!1}}}); 
 			}); 	require("components/handcart-instructions/handcart-instructions.js");
 		__wxRoute = 'components/handcart-not-request/handcart-not-request';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'components/handcart-not-request/handcart-not-request.js';	define("components/handcart-not-request/handcart-not-request.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({options:{addGlobalClass:!0,styleIsolation:"isolated"},properties:{setTitle:String,setBtn:String,backgroundColor:String},data:{title:"无法连接网络，请先认证网络",btn:"设置网络"},observers:{},lifetimes:{},methods:{setNet:function(){this.triggerEvent("setNet")}}}); 
 			}); 	require("components/handcart-not-request/handcart-not-request.js");
 		__wxRoute = 'components/phone/phone';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'components/phone/phone.js';	define("components/phone/phone.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=getApp();Component({properties:{title:String},data:{isWeChat:!0,navBarHeight:t.globalData.navBarHeight,menuRight:t.globalData.menuRight,menuTop:t.globalData.menuTop,menuHeight:t.globalData.menuHeight},attached:function(){var t=wx.getSystemInfoSync().host;t&&t.env&&"WeChat"===t.env?this.setData({isWeChat:!0}):this.setData({isWeChat:!1});var e=wx.getSystemInfoSync(),a=wx.getMenuButtonBoundingClientRect();console.log(e),console.log(a),this.setData({navBarHeight:e.statusBarHeight+44,menuRight:e.screenWidth-a.right,menuTop:a.top,menuHeight:a.height})},methods:{exit:function(){wx.exitMiniProgram({success:function(){},fail:function(){}})}}}); 
 			}); 	require("components/phone/phone.js");
 		__wxRoute = 'pages/handcarthome/handcarthome';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/handcarthome/handcarthome.js';	define("pages/handcarthome/handcarthome.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e,t=require("../../@babel/runtime/helpers/interopRequireDefault").default,n=require("../../@babel/runtime/helpers/regeneratorRuntime"),o=require("../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../@babel/runtime/helpers/objectSpread2"),i=require("../../utils/screenTypeHelper"),s=require("../../utils/log"),c=require("../../utils/appUtils"),r=t(require("../../utils/md5")),g=require("../../utils/utils"),l=require("../../utils/storage"),u=require("../../utils/user"),d="http://11.167.5.128:8080/cloud",h=getApp(),f={test:{key:"68046946d0836dad0c262bc2e604a78e",clientId:"5993b1bd1a4207cf508b45bd"},formal:{key:"68046946d0836dad0c262bc2e604a78e",clientId:"5993b1bd1a4207cf508b45bd"}},S=null;function m(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=Math.floor(Date.now()/1e3),n=f.test.clientId,o=a(a({},e),{},{timestamp:t.toString(),format:"json",app_id:n,version:"1.0"}),i=v(o);return o.sign=i,(0,s.myLog)("getParams ",o),o}function v(e){var t=f.test.key,n=function(e){for(var t=Object.keys(e).sort(),n="",o=0;o<t.length;o++){var a=t[o],i=e[a];n+="".concat(a).concat(i)}return n}(e)+t,o=(0,r.default)(n).toString().toUpperCase();return(0,s.myLog)("getSign: signStr",n),o}Page({data:{stateErr:!1,isNetwork:!1,colorStyle:"dark",backgroundColor:"#151515",avatar:wx.getStorageSync("avatar")||"",name:wx.getStorageSync("nickname")||"",poiList:[],logining:!1,outloginModel:0,removeAddr:0,loginState:0,select_tap:1,time:(0,g.formatTime)((new Date).getTime(),"Y-m-d"),platform:"",miniProgramVersion:Number(wx.getStorageSync("miniProgramVersion"))||2,msgTypeNumber:7,isActivateState:!1,isLogin:!1,loginStatus:Number((0,l.getItem)("loginStatus"))||0,isActive:!1,loggedLn:!0,isShowDialogBox:!1,newsList:[],UNKNOWN:i.UNKNOWN,VERTICAL:i.VERTICAL,BIG:i.BIG,HORIZONTAL:i.HORIZONTAL,screenInfo:{currentShow:h.globalData.currentShow},showModal:!1,modalType:"",showModalClose:!0,myCarQrcode:"",tempCarQrcode:"",isAgree:!0,userId:"",getUserInfoSuc:!1},timer:null,onLoad:function(e){var t=this;return o(n().mark((function o(){var a,i,s,r,g;return n().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:(0,c.log)("handcarthome onLoad options, isLogin,loginStatus:",JSON.stringify(e),t.data.isLogin,t.data.loginStatus),a=wx.getStorageSync("agree_agreement"),i=wx.getStorageSync("loginStatus"),(0,c.log)("~~~~~~Storage agree_agreement,loginStatus:",a,i),wx.getStorageSync("agree_agreement")||t.setData({isAgree:!1}),wx.hideShareMenu(),(0,c.log)("index screenInfo.currentShow : ".concat(t.data.screenInfo.currentShow)),e.msgType&&wx.setStorageSync("explain_msgType",e.msgType),t.setData({msgTypeNumber:Number(e.msgType||Number(wx.getStorageSync("explain_msgType"))||7)}),e.miniProgramVersion?(s=e.miniProgramVersion,t.setData({miniProgramVersion:Number(s),isActivateState:e.isActivateState}),wx.setStorageSync("miniProgramVersion",e.miniProgramVersion)):(r=Number(wx.getStorageSync("miniProgramVersion"))||2,t.setData({miniProgramVersion:r},(function(){wx.setStorageSync("miniProgramVersion",r)}))),g=t,wx.canIUse("getInvokeChannel"),console.log("getInvokeChannel",1),t.channel=c.isWMPF?wmpf.Channel:wx.getInvokeChannel(),console.log("index_xiao_getActivateState0_load",1),c.isWMPF&&t.getMsgType(),t.onActivateStateUpdate(),t.channel.invoke({command:"getActivateState"}),t.channel.registerEvent({event:"onPhoneCarMsgType",success:function(e){console.log("onPhoneCarMsgType success",JSON.stringify(e))},fail:function(e){console.log("onPhoneCarMsgType fail",JSON.stringify(e))}}),t.channel.on("onPhoneCarMsgType",(function(e){console.log("onPhoneCarMsgType",JSON.stringify(e));var t=e.data.phoneCarMsgType;if(c.isWMPF){var n=JSON.parse(e.data);console.log("reswmpf",n),t=n.phoneCarMsgType}console.log("onPhoneCarMsgType",t),g.setData({msgTypeNumber:Number(t)||Number(wx.getStorageSync("explain_msgType"))||7},(function(){wx.setStorageSync("explain_msgType",g.data.msgTypeNumber)}))})),t.channel.invoke({command:"getMiniMsgType"}),t.channel.registerEvent({event:"activeQrcodeScan",success:function(e){console.log("on_activeQrcodeScan1",JSON.stringify(e))},fail:function(e){console.log("on_activeQrcodeScan_fail",e)}}),t.channel.on("activeQrcodeScan",(function(e){console.log("on_activeQrcodeScan3",JSON.stringify(e)),g.updateActive()})),t.onWechatHistoryChange(),t.getWechatHistory(),c.isWMPF&&t.getUserInfo();case 14:case"end":return n.stop()}}),o)})))()},onReady:function(){(0,i.registerScreenConfigrationChangedListener)(this.parseScreenTypeData)},parseScreenTypeData:function(e){(0,g.taesLog)("parseScreenTypeData called, the res : ".concat(JSON.stringify(e),"}")),this.setData({screenInfo:{currentShow:(0,i.getCurrentScreenType)()}}),(0,g.taesLog)("parseScreenTypeData screenInfo.currentShow = ".concat(this.data.screenInfo.currentShow))},goJump:function(e){var t=this.data.poiList[e.currentTarget.id],n=t.data;console.log("poiData.msgType",t.msgType),this.channel.invoke({command:"onInterconnectPoiClick",data:n,success:function(e){c.isWMPF&&8===t.msgType&&(console.log("tts:",e.data),wx.navigateTo({url:"/".concat(e.data)}))},fail:function(e){}}),wx.reportEvent("send2car_history_102",{})},parseJson:function(e){var t=JSON.parse(JSON.parse(JSON.parse(e).data).payload).operationMessage.operationMode.modeViews,n=JSON.parse(t[0].modeData).okButton.action,o=JSON.parse(JSON.parse(n[0].param).data);return console.log("parseJson data = ",JSON.stringify(o)),o},onShow:function(){var e=this;console.log("onshow"),wx.canIUse("getWxDeviceState")?(wx.showLoading({title:"加载中"}),console.log("index_xiao_getWxDeviceState1",1),wx.getWxDeviceState({success:function(t){e.getWxDeviceStateSuccess(t)},fail:function(t){e.getWxDeviceStateSuccessFail(t)}})):c.isWMPF||(wx.hideLoading(),console.log("index_xiao_getWxDeviceState12_不支持getWxDeviceState:"))},getWxDeviceStateSuccessFail:function(e){wx.hideLoading(),(0,l.setItem)("loginState",0),(0,l.setItem)("loginStatus",0),this.setData({loginState:0,loginStatus:0,isLogin:!1,isNetwork:!0,isActive:!1,loggedLn:!1}),console.log("index_xiao_getWxDeviceState11_getWxDeviceState_fail","网络异常，连接超时:".concat(JSON.stringify(e)))},getWxDeviceStateSuccess:function(e){if(this.setData({isNetwork:!1,stateErr:!1}),console.log("index_xiao_getWxDeviceState2",JSON.stringify(e)),0===e.err)if(console.log("wx.login"),this.getWechatHistory(),console.log("index_xiao_getWxDeviceState_getActivateState",JSON.stringify(e)),2===this.data.miniProgramVersion)if(this.setData({loggedLn:!0}),console.log("index_xiao_getActivateState_show_miniProgramVersion ","miniProgramVersion=2:：res:=".concat(JSON.stringify(e),":").concat(this.data.loginStatus)),this.channel.invoke({command:"getActivateState"}),0===e.active){if(console.log("index_xiao_getWxDeviceState15_active","未激活状态:".concat(e.active,":").concat(this.data.loginStatus)),2===this.data.loginStatus)return}else 1===e.active&&(this.setData({loginStatus:2,isActive:!1}),(0,l.setItem)("loginStatus",2),console.log("index_xiao_getWxDeviceState16_active","已激活状态:".concat(e.active,":").concat(this.data.loginStatus)));else(0,l.setItem)("loginState",2),this.setData({loginState:2});else 321===e.err?(wx.hideLoading(),this.closeModal("qrcode_mini_program"),(0,l.setItem)("loginState",0),(0,l.setItem)("loginStatus",0),this.setData({loginState:0,isLogin:!1,loginStatus:0,isActive:!1,loggedLn:!1}),console.log("index_xiao_getWxDeviceState8","未登录:".concat(this.data.loginState))):332===e.err?(this.closeModal("qrcode_mini_program"),wx.hideLoading(),(0,l.setItem)("loginState",0),(0,l.setItem)("loginStatus",0),this.setData({loginState:0,isLogin:!1,loginStatus:0,isActive:!1,loggedLn:!1}),console.log("index_xiao_getWxDeviceState9","用户与车没有绑定关系:".concat(JSON.stringify(e)))):(this.closeModal("qrcode_mini_program"),wx.hideLoading(),console.log("index_xiao_getWxDeviceState10","登录异常:".concat(JSON.stringify(e))),(0,l.setItem)("loginState",0),(0,l.setItem)("loginStatus",0),this.setData({loginState:0,loginStatus:0,isLogin:!1,isNetwork:!0,stateErr:!0,isActive:!1,loggedLn:!1}))},empty:function(){console.log("empty",c.isWMPF),c.isWMPF||this.setData({isShowDialogBox:!0})},setOrExit:function(){var e=this;console.log("index_xiao_closeActivateDialog0",0),e.channel.invoke({command:"openMinePage",success:function(t){e.setData({isShowDialogBox:!1}),console.log("index_xiao_closeActivateDialog1",JSON.stringify(t))},fail:function(e){console.log("index_xiao_closeActivateDialog2",JSON.stringify(e))}})},close:function(e){"close"===e.target.id&&(console.log("cancelFn"),this.setData({isShowDialogBox:!1}))},goMap:function(e){var t=this.data.poiList[e.currentTarget.id];console.log("goMap:".concat(JSON.stringify(t))),wx.navigateMap({destination:{latitude:null==t?void 0:t.latitude,longitude:null==t?void 0:t.longitude,address:null==t?void 0:t.name}}),!0!==(null==t?void 0:t.read)&&this.changeUnreadStat(t),wx.reportEvent("send2car_history_102",{})},changeUnreadStat:function(e){console.log("changeUnreadStat"),this.channel.invoke({command:"changeUnreadStat",data:e})},getLocalTime:function(e){console.log("nS",e);var t=new Date(parseInt(e,0)),n=t.getFullYear(),o=t.getMonth()+1,a=t.getDate(),i=new Date((new Date).getTime()-864e5),s=i.getFullYear(),c=i.getMonth()+1,r=i.getDate(),g=(new Date).getFullYear(),l=(new Date).getMonth()+1,u=(new Date).getDate();return n===s&&o===c&&a===r?"昨天".concat(o,"-").concat(a):n===g&&o===l&&a===u?"今天".concat(o,"-").concat(a):"".concat(n,"-").concat(o,"-").concat(a)},swiperChange:function(e){this.setData({select_tap:e.detail.current+1}),wx.reportEvent("send2car_intro_102",{})},removeAddrFn:function(){this.data.poiList.length&&this.setData({removeAddr:1})},confirmFn:function(){var e=this;this.channel.invoke({command:"clearWechatHistory",data:{},success:function(t){console.log("clearWechatHistory",t),e.setData({removeAddr:0,poiList:[]}),wx.reportEvent("send2car_history_101",{list_number:0}),wx.reportEvent("send2car_history_103",{})},fail:function(e){console.log("clearWechatHistory_fail",e)}})},cancelFn:function(e){"cancel"===e.target.id&&(console.log("cancelFn"),this.setData({removeAddr:0}))},goExplainFn:function(){console.log("lmoidqewoiu"),wx.navigateTo({url:"../handcartexplain/handcartexplain?miniProgramVersion=".concat(this.data.miniProgramVersion,"&isActivateState=").concat(this.data.isActivateState)}),wx.reportEvent("send2car_history_104",{})},activation:function(){var e=this;return new Promise((function(t,n){e.setData({logining:!0,avatar:"",name:""}),console.log("index_xiao_loginFn1","".concat(1));var o=e;e.channel.invoke({command:"login",data:{},success:function(n){wx.showLoading({title:"加载中"}),console.log("index_xiao_loginFn2_success","".concat(JSON.stringify(n))),e.channel.registerEvent({event:"wechatHistoryChange",success:function(e){console.log("index_xiao_loginFn11_wechatHistoryChange","".concat(JSON.stringify(e))),console.log(e)},fail:function(e){console.log("index_xiao_loginFn12_wechatHistoryChange_fail","".concat(JSON.stringify(e))),console.log("wechatHistoryChange_fail",e)}}),o.setData({logining:!1,loginState:2}),t()},fail:function(t){n(),e.setData({logining:!1}),console.log("index_xiao_loginFn13_login_fail","".concat(JSON.stringify(t)))}})}))},openActivateDialog:function(e){(0,c.log)("~~===openActivateDialog:userId",e);var t=this;if(c.isWMPF){if(!e)return void wx.showToast({title:"获取用户信息失败，请稍后重试",icon:"none"});this.channel.invoke({command:"getActivateQrCode",data:{userId:e},success:function(e){console.log("getActivateQrCode_success",JSON.stringify(e));var n=e.data,o=JSON.parse(n);console.log("data",o,o.url),t.setData({tempCarQrcode:o.url}),t.openModal("qrcode_mini_program")},fail:function(e){var t=e.data;console.log("openActivateDialog fail",t,t.errmsg)}})}else this.channel.invoke({command:"openActivateDialog"})},closeActivateDialog:function(){this.channel.invoke({command:"closeActivateDialog",success:function(e){console.log("index_xiao_getActivateState1_success_closeActivateDialog_loginFn",JSON.stringify(e))},fail:function(e){console.log("index_xiao_getActivateState2_fail_closeActivateDialog_loginFn",JSON.stringify(e))}})},updateView:function(){var t=this;return o(n().mark((function o(){return n().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:(0,c.log)("~~~~updateView,userId,isLogin",t.data.userId,t.data.isLogin),(0,l.setItem)("loginStatus",0),t.setData({loginStatus:0},(function(){console.log("index_xiao_getActivateState_loginStatus2","".concat(t.data.loginStatus),t.data.isLogin)})),t.data.isLogin||(t.data.userId?(e&&(clearTimeout(e),e=""),wx.hideLoading(),t.openActivateDialog(t.data.userId)):(e||wx.showLoading({title:"加载中"}),clearTimeout(e),e=setTimeout((function(){t.updateView()}),200)));case 4:case"end":return n.stop()}}),o)})))()},updateActive:function(){var e=this;this.setData({isActive:!0});c.isWMPF&&this.closeModal("qrcode_mini_program"),clearTimeout(this.timer),this.timer=setTimeout((function(){e.setData({isActive:!1}),c.isWMPF,e.closeActivateDialog(),e.closeModal("qrcode_mini_program"),2!==e.data.loginStatus&&wx.showToast({title:"激活超时",icon:"success",duration:2e3})}),6e4)},loginFn:function(){var e=this;c.isWMPF||2===this.data.miniProgramVersion&&1===this.data.loginStatus?this.updateView():this.activation().then((function(t){2===e.data.miniProgramVersion&&((0,l.setItem)("loginStatus",1),e.setData({loginStatus:1,isActive:!0},(function(){console.log("index_xiao_getActivateState_loginStatus1","".concat(e.data.loginStatus,":").concat(JSON.stringify(e))),console.log("index_xiao_getActivateState_miniProgramVersion1","miniProgramVersion=2")})),e.updateActive())}))},outloginFn:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:null,n=this;(0,c.log)("index_xiao_outloginFn start"),this.channel.invoke({command:"logout",data:{userId:n.data.userId},success:function(n){(0,l.removeItem)("loginState"),(0,c.log)("index_xiao_outloginFn1","".concat(JSON.stringify(n))),e.setData({loginState:0,loginStatus:1,isLogin:!1,outloginModel:0}),e.closeModal("unbind"),wx.reportEvent("send2car_avatar_101",{}),t&&t()},fail:function(t){e.setData({outloginModel:0}),wx.showToast({title:"关闭失败",icon:"none"}),e.closeModal("unbind"),console.log("index_xiao_outloginFn2","".concat(JSON.stringify(t)))}})},relogin:function(){wx.reportEvent("send2car_reactive_101",{}),console.log("relogin~~~~~~~");var e=this;this.setData({logining:!0}),wx.activeWxDevice({success:function(t){console.log("activeWxDevice",JSON.stringify(t)),0===t.err?((0,l.setItem)("loginState",2),e.setData({loginState:2,logining:!1}),console.log("激活成功")):(t.err,console.log("激活失败，用户未登录该车"),e.setData({logining:!1}),wx.showToast({title:"激活失败，用户未登录该车",icon:"none"}))},fail:function(t){console.log("激活失败"),e.setData({logining:!1}),wx.showToast({title:"激活失败，网络连接异常",icon:"none"}),console.log("activeWxDevice_fail",t)}})},tapHandler:(0,g.throttle)((function(e){var t=1;t="one"===e.currentTarget.id?1:2,this.setData({select_tap:t}),wx.reportEvent("send2car_intro_102",{})}),500),setNet:function(){console.log("index_xiao_getActivateState_setNet"),this.onShow()},onHide:function(){},onUnload:function(){this.channel.off("wechatHistoryChange",(function(){console.log("off wechatHistoryChange监听")})),this.channel.unregisterEvent({event:"wechatHistoryChange",success:function(e){console.log("unregisterEvent_wechatHistoryChange_success",e)},fail:function(e){console.log("unregisterEvent_wechatHistoryChange_fail",e)}}),this.channel.off("activeQrcodeScan",(function(){console.log("off activeQrcodeScan监听")})),this.channel.unregisterEvent({event:"activeQrcodeScan",success:function(e){console.log("unregisterEvent_activeQrcodeScan_success",e)},fail:function(e){console.log("unregisterEvent_activeQrcodeScan_fail",e)}}),this.channel.off("onActivateStateUpdate",(function(){console.log("off wechatHistoryChange监听")})),this.channel.unregisterEvent({event:"onActivateStateUpdate",success:function(e){console.log("unregisterEvent_onActivateStateUpdate_success",e)},fail:function(e){console.log("unregisterEvent_onActivateStateUpdate_fail",e)}}),this.clearTimer()},onPullDownRefresh:function(){},onReachBottom:function(){},stopTouchMove:function(){return!1},goBackPage:function(){wx.exitMiniProgram({success:function(e){}})},openShowMoreDialog:function(){wx.openShowMoreDialog({success:function(e){}})},exitMiniProgram:function(){wx.exitMiniProgram({success:function(e){}})},openModal:function(e){console.log("openModal",e),this.setData({showModal:!0,modalType:e,showModalClose:!0})},closeModal:function(e){console.log("closeModal",e),e&&e.currentTarget&&e.currentTarget.dataset&&e.currentTarget.dataset.type&&(e=e.currentTarget.dataset.type),e===this.data.modalType&&this.setData({showModal:!1})},openUnbindModal:function(){this.openModal("unbind")},myCarCodeLoad:function(e){(0,s.myLog)("myCarCodeLoad  e",e),this.data.myCarQrcode!==this.data.tempCarQrcode&&((0,s.myLog)("myCarCodeLoad  setdata",this.data.tempCarQrcode),this.setData({myCarQrcode:this.data.tempCarQrcode}))},registerByHttp:function(){(0,s.myLog)("registerByHttp");var e=this,t=m({vehicle_sn:"56666",wecar_id:"63a3ec0ff2113c027b048619"});wx.request({url:d+"/register",data:t,method:"POST",success:function(t){(0,s.myLog)("registerByHttp res",t);var n=t.data,o=n.content;if(0===n.errcode&&(o.qrCode||o.ticket)){(0,s.myLog)("set tempCarQrcode",o);var a=o.qrCode||o.ticket;e.setData({tempCarQrcode:a}),e.openModal("qrcode_mini_program"),e.getBindstateInterval(),e.updateActive()}else wx.showToast({title:"激活失败",icon:"none"})}})},getBindstateByHttp:function(){(0,s.myLog)("getBindstateByHttp");var e=this,t=m({wecar_id:"63a3ec0ff2113c027b048619"});wx.request({url:d+"/bindstate",data:t,method:"POST",success:function(t){(0,s.myLog)("registerByHttp res",t);var n=t.data,o=(n.content,n.active);e.setData({isLogin:!!o}),0===o?(e.setData({loginStatus:1}),(0,l.setItem)("loginStatus",1)):(e.setData({loginStatus:2}),(0,l.setItem)("loginStatus",2),e.clearTimer(),e.closeModal("qrcode_mini_program"))}})},unbindByHttp:function(){this.outloginFn()},getBindstateInterval:function(){var e=this;S&&clearInterval(S),S=setInterval((function(){e.getBindstateByHttp()}),1e4)},clearTimer:function(){S&&clearInterval(S)},updateWechatHistory:function(e){if(console.log("updateWechatHistory:1",e),e)if((0,c.log)("updateWechatHistory:2",e.length),e.length){var t=this;e.forEach((function(n,o){if(2===t.data.miniProgramVersion){var a={name:n.title,address:n.subTitle,time1:t.getLocalTime(n.pushTime),msgType:n.msgType,data:n.data};8==n.msgType&&(a.articleSubTitle=n.articleSubTitle,a.articleContent=n.articleContent,a.articleContentLength=n.articleContentLength,a.articleDuration=n.articleDuration,a.uuidPoi=n.uuid),e[o]=a}else e[o].time1=t.getLocalTime(n.time)})),this.setData({poiList:e})}else this.setData({poiList:e,removeAddr:0})},getWechatHistory:function(){var e=this;e.channel.invoke({command:"getWechatHistoryList",data:{},success:function(t){var n;(0,c.log)("~~getWechatHistoryList:res length",t.data.length),n=t.data&&"string"==typeof t.data?JSON.parse(t.data):t.data,e.updateWechatHistory(n)},fail:function(e){console.log("getWechatHistoryList_fail",JSON.stringify(e))}})},onWechatHistoryChange:function(){var e=this;this.channel.registerEvent({event:"wechatHistoryChange",success:function(e){(0,c.log)("~~~registerEvent_wechatHistoryChange_success",JSON.stringify(e))},fail:function(e){(0,c.log)("~~~registerEvent_wechatHistoryChange_fail",JSON.stringify(e))}}),this.channel.on("wechatHistoryChange",(function(t){(0,c.log)("on_wechatHistoryChange",JSON.stringify(t));var n,o=t.data;console.log("on_wechatHistoryChange",o),n=o&&"string"==typeof o?JSON.parse(o):t.data,console.log("on_wechatHistoryChange",n),e.updateWechatHistory(n)}))},updateActiveState:function(e){var t=e.data;"string"==typeof t&&(t=JSON.parse(t)),console.log("updateActiveState: data",t),this.data.showModal&&"qrcode_mini_program"===this.data.modalType&&t.isActivateState&&this.closeModal("qrcode_mini_program"),this.setData({isLogin:t.isActivateState}),t.isActivateState?(clearTimeout(this.timer),this.setData({loginStatus:2,isActive:!1}),(0,l.setItem)("loginStatus",2),this.getWechatHistory(),console.log("updateActiveState","".concat(this.data.isLogin).concat(this.data.loginStatus))):(this.setData({loginStatus:0}),(0,l.setItem)("loginStatus",0))},getActiveState:function(){(0,c.log)("========getActivateState start");var e=this;this.channel.invoke({command:"getActivateState",success:function(t){(0,c.log)("========getActivateState success",JSON.stringify(t)),e.updateActiveState(t)}})},onActivateStateUpdate:function(){var e=this;this.channel.registerEvent({event:"onActivateStateUpdate",success:function(e){console.log("registerEvent_ActivateStateUpdate_success",JSON.stringify(e))},fail:function(e){console.log("registerEvent_ActivateStateUpdate_fail",e)}}),this.channel.on("onActivateStateUpdate",(function(t){console.log("on_ActivateStateUpdate2",JSON.stringify(t),(new Date).getTime()),e.updateActiveState(t)}))},getUserInfo:function(){var e=this;return o(n().mark((function t(){var o,a,i,s,r,g;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return(0,c.log)("getUserInfo start"),t.next=3,(0,u.userLoginFn)();case 3:return o=t.sent,(0,c.log)("~~~getUserInfo userLoginFn",JSON.stringify(o),(new Date).getTime()),a=wx.getStorageSync("userInfo"),(0,c.log)("~~~getUserInfo userInfoStorage",JSON.stringify(a)),o&&o.uid&&((!a||a&&o.uid!==a.uid)&&(e.confirmFn(),e.outloginFn()),e.setData({userId:o.uid}),wx.setStorageSync("userInfo",o)),t.next=10,(0,u.requestUserInfo)();case 10:i=t.sent,s=i.errCode,r=i.resData,g=void 0===r?{}:r,0===s&&g.nickname&&((0,c.log)("~~~getUserInfo resData",JSON.stringify(g)),e.setData({avatar:g.headImgUrl,name:g.nickname,getUserInfoSuc:!0}),wx.setStorageSync("avatar",g.headImgUrl?g.headImgUrl:""),wx.setStorageSync("nickname",g.nickname?g.nickname:""));case 15:case"end":return t.stop()}}),t)})))()},wxLogin:function(){var e=this;wx.login({success:function(t){console.log("login_success","".concat(JSON.stringify(t))),t.code?(console.log("login_success","登录成功:".concat(t.code)),wx.getUserInfo({success:function(t){wx.hideLoading(),console.log("userinfo",JSON.stringify(t)),console.log("wxLogin_getUserInfo","getUserInfo:".concat(JSON.stringify(t))),e.setData({avatar:t.userInfo.avatarUrl,name:t.userInfo.nickName}),wx.setStorageSync("avatar",t.userInfo.avatarUrl?t.userInfo.avatarUrl:""),wx.setStorageSync("nickname",t.userInfo.nickName?t.userInfo.nickName:"")},fail:function(e){wx.hideLoading(),console.log("wxLogin_userinfo_fail","".concat(JSON.stringify(e)))}}),e.setData({logining:!1,loginState:2})):console.log("index_xiao_loginFn7_登录失败","登录失败:".concat(JSON.stringify(t)))},fail:function(e){wx.hideLoading(),console.log("wxLogin_loginfail","".concat(JSON.stringify(e)))}})},getMsgType:function(){console.log("~~~~getMsgType"),this.channel.invoke({command:"getMsgType",success:function(e){console.log("getMsgType_success",JSON.stringify(e));var t=e.data;wx.setStorageSync("explain_msgType",t)},fail:function(e){console.log("getMsgType_fail",e)}})},agreementAgree:function(){console.log("agreementAgree"),this.setData({isAgree:!0}),wx.setStorageSync("agree_agreement",!0)},agreementDisagree:function(){console.log("agreementDisagree"),wx.exitMiniProgram({success:function(e){}})},privacyWebview:function(){console.log("privacyWebview"),wx.navigateTo({url:"../privacy/privacy"})}}); 
 			}); 	require("pages/handcarthome/handcarthome.js");
 		__wxRoute = 'pages/handcartexplain/handcartexplain';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/handcartexplain/handcartexplain.js';	define("pages/handcartexplain/handcartexplain.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../@babel/runtime/helpers/defineProperty"),a=require("../../utils/screenTypeHelper"),e=require("../../utils/utils"),n=getApp(),i=null,r=null,c=0,s=[{imagePrefix:"https://moss.tai.qq.com/src/mycar/handcart/banner/",titleIcon:"ic_wechat.png",titleText:"微信会话分享「位置」到车",subTitleTextList:["长按位置链接，点击「打开」","选择车辆并发送","车机端收到通知"],imageList:["ic_tab_location_page0_0.png","ic_tab_location_page0_1.png","ic_tab_location_page0_2.png","ic_tab_location_page0_3.png","ic_tab_location_page0_4.png","ic_tab_location_page0_5.png"]},{imagePrefix:"https://moss.tai.qq.com/src/mycar/handcart/banner/",titleIcon:"ic_map.png",titleText:"腾讯地图分享「位置」到车",subTitleTextList:["打开目的地页面，点击「分享」","点击「发送到汽车」，选择车辆并发送","车机端收到通知"],imageList:["ic_tab_location_page1_0.png","ic_tab_location_page1_1.png","ic_tab_location_page1_2.png","ic_tab_location_page1_3.png","ic_tab_location_page1_4.png","ic_tab_location_page1_5.png"]}],o=[{imagePrefix:"https://moss.tai.qq.com/src/mycar/handcart/banner/",titleIcon:"ic_wechat.png",titleText:"微信会话分享「大众点评餐厅」到车",subTitleTextList:["长按餐厅链接，点击「打开」","选择车辆并发送","车机端收到通知"],imageList:["ic_tab_restaurant_page0_0.png","ic_tab_restaurant_page0_1.png","ic_tab_restaurant_page0_2.png","ic_tab_restaurant_page0_3.png","ic_tab_restaurant_page0_4.png","ic_tab_restaurant_page0_5.png"]}],_=[{imagePrefix:"https://moss.tai.qq.com/src/mycar/handcart/banner/",titleIcon:"ic_article.png",titleText:"微信公众号分享「文章」到车",subTitleTextList:["点击右上角「…」，选择在设备中打开","选择车辆并发送","车机端收到通知"],imageList:["ic_tab_article_page0_0.png","ic_tab_article_page0_1.png","ic_tab_article_page0_2.png","ic_tab_article_page0_3.png","ic_tab_article_page0_4.png","ic_tab_article_page0_5.png"]},{imagePrefix:"https://moss.tai.qq.com/src/mycar/handcart/banner/",titleIcon:"ic_wechat.png",titleText:"微信会话分享「文章」到车",subTitleTextList:["长按文章链接，点击「打开」","选择车辆并发送","车机端收到通知"],imageList:["ic_tab_article_page1_0.png","ic_tab_article_page1_1.png","ic_tab_article_page1_2.png","ic_tab_article_page1_3.png","ic_tab_article_page1_4.png","ic_tab_article_page1_5.png"]}],g=[{imagePrefix:"https://moss.tai.qq.com/src/mycar/handcart/banner/",titleIcon:"ic_wechat.png",titleText:"微信会话分享「音乐」到车",subTitleTextList:["长按音乐链接，点击「打开」","选择车辆并发送","车机端收到通知"],imageList:["ic_tab_music_page1_0.png","ic_tab_music_page1_1.png","ic_tab_music_page1_2.png","ic_tab_music_page1_3.png","ic_tab_music_page1_4.png","ic_tab_music_page1_5.png"]}],l=[{imagePrefix:"https://moss.tai.qq.com/src/mycar/handcart/banner/",titleIcon:"ic_wechat.png",titleText:"微信会话分享「会议」到车",subTitleTextList:["长按会议链接，点击「打开」","选择车辆并发送","车机端收到通知"],imageList:["ic_tab_meeting_page0_0.png","ic_tab_meeting_page0_1.png","ic_tab_meeting_page0_2.png","ic_tab_meeting_page0_3.png","ic_tab_meeting_page0_4.png","ic_tab_meeting_page0_5.png"]}];Page({data:{backgroundColor:"#151515",select_tap:1,miniProgramVersion:2,navList:[{class:"location",icon:"https://moss.tai.qq.com/src/mycar/handcart/navi-bar/ic_location.png",icon_active:"https://moss.tai.qq.com/src/mycar/handcart/navi-bar/ic_location_active.png",name:"位置",id:"1"},{class:"restaurant",icon:"https://moss.tai.qq.com/src/mycar/handcart/navi-bar/ic_restaurant.png",icon_active:"https://moss.tai.qq.com/src/mycar/handcart/navi-bar/ic_restaurant_active.png",name:"餐厅",id:"2"},{class:"article",icon:"https://moss.tai.qq.com/src/mycar/handcart/navi-bar/ic_article.png",icon_active:"https://moss.tai.qq.com/src/mycar/handcart/navi-bar/ic_article_active.png",name:"公众号",id:"4"},{class:"music",icon:"https://moss.tai.qq.com/src/mycar/handcart/navi-bar/ic_music.png",icon_active:"https://moss.tai.qq.com/src/mycar/handcart/navi-bar/ic_music_active.png",name:"音乐",id:"8"}],cardDataList:s,currentCardIndex:0,active:"1",UNKNOWN:a.UNKNOWN,VERTICAL:a.VERTICAL,BIG:a.BIG,HORIZONTAL:a.HORIZONTAL,screenInfo:{currentShow:n.globalData.currentShow}},switchNav:function(t){var a=this;console.log("switchNav: ".concat(JSON.stringify(t))),t.target.id!==this.data.active&&this.setData({active:t.target.id},(function(){a.startBannerPlay()}))},onLoad:function(t){var a=this;if(wx.hideShareMenu(),console.log("onLoad handcartexplain",JSON.stringify(t)),console.log("explain screenInfo.currentShow",this.data.screenInfo.currentShow),t.miniProgramVersion&&0!==Number(t.miniProgramVersion)&&t.msgType&&0!==Number(t.msgType))this.setData({miniProgramVersion:Number(t.miniProgramVersion),isActivateState:t.isActivateState,msgType:Number(t.msgType)},(function(){a.startBannerPlay()})),wx.setStorageSync("miniProgramVersion",t.miniProgramVersion),wx.setStorageSync("explain_msgType",t.msgType);else{var e=Number(wx.getStorageSync("miniProgramVersion"))||2,n=Number(wx.getStorageSync("explain_msgType"))||7;console.log("onLoad handcartexplain msgType = ".concat(n)),this.setData({miniProgramVersion:e,msgType:n},(function(){a.startBannerPlay()}))}console.log("onLoad handcartexplain = ".concat(this.data.miniProgramVersion,", msgType = ").concat(this.data.msgType)),1===t.flag?wx.reportEvent("send2car_intro_101",{source:1}):wx.reportEvent("send2car_intro_101",{source:2})},onUnload:function(){console.log("onUnload stopBannerPlay"),this.stopBannerPlay()},onReady:function(){(0,a.registerScreenConfigrationChangedListener)(this.parseScreenTypeData)},parseScreenTypeData:function(n){(0,e.taesLog)("parseScreenTypeData called, the res : ".concat(JSON.stringify(n),"}"));for(var i=0;i<this.data.cardDataList.length;i++)this.setData(t({},"cardDataList[".concat(i,"].currentShow"),(0,a.getCurrentScreenType)()));this.setData({screenInfo:{currentShow:(0,a.getCurrentScreenType)()}}),(0,e.taesLog)("parseScreenTypeData screenInfo.currentShow = ".concat(this.data.screenInfo.currentShow))},startBannerPlay:function(){var t=this;if(1!==this.data.miniProgramVersion){var e=this.data.active;console.log("startBannerPlay currentId = ".concat(e,", banner = ").concat(null));var n=null;switch(e){case"2":n=o;break;case"4":n=_;break;case"8":n=g;break;case"16":n=l;break;case"1":default:n=s}for(var i=0;i<n.length;i++)n[i].currentShow=(0,a.getCurrentScreenType)();console.log("~~~cardDataList",n),this.setData({cardDataList:n,currentCardIndex:0},(function(){t.startInter()}))}},stopBannerPlay:function(){this.stopInter()},startInter:function(){this.setCurrentPlay(2)},stopInter:function(){var t,a,e,n;console.log("stopInter"),i=this.selectComponent("#page0"),r=this.selectComponent("#page1"),null===(t=i)||void 0===t||null===(a=t.stopAndResetInter)||void 0===a||a.call(t),null===(e=r)||void 0===e||null===(n=e.stopAndResetInter)||void 0===n||n.call(e)},switchPage:function(t){console.log("switchPage: ",JSON.stringify(t.detail)),this.setCurrentPlay(t.detail.current)},setCurrentPlay:function(t){var a=this;this.setData({currentPage:t},(function(){if(i=a.selectComponent("#page0"),r=a.selectComponent("#page1"),2==a.data.currentPage){var e,n,s,o;null===(e=i)||void 0===e||null===(n=e.restartInter)||void 0===n||n.call(e),null===(s=r)||void 0===s||null===(o=s.stopAndResetInter)||void 0===o||o.call(s)}else{var _,g,l,p,m,u,h,d;if(t!==c)if(0==a.data.currentPage)null===(_=i)||void 0===_||null===(g=_.restartInter)||void 0===g||g.call(_),null===(l=r)||void 0===l||null===(p=l.stopAndResetInter)||void 0===p||p.call(l);else null===(m=r)||void 0===m||null===(u=m.restartInter)||void 0===u||u.call(m),null===(h=i)||void 0===h||null===(d=h.stopAndResetInter)||void 0===d||d.call(h);c=t}}))},swiperChange:function(t){this.setData({select_tap:t.detail.current+1}),wx.reportEvent("send2car_intro_102",{})},tapHandler:(0,e.throttle)((function(t){var a=1;a="one"===t.detail.id?1:2,this.setData({select_tap:a}),wx.reportEvent("send2car_intro_102",{})}),500),goBackPage:function(){var t=getCurrentPages();console.log("Current pages.length: ".concat(t.length)),1==t.length?wx.redirectTo({url:"../handcarthome/handcarthome"}):wx.navigateBack({delta:1})},openShowMoreDialog:function(){wx.openShowMoreDialog({success:function(t){}})},exitMiniProgram:function(){wx.exitMiniProgram({success:function(t){}})}}); 
 			}); 	require("pages/handcartexplain/handcartexplain.js");
 		__wxRoute = 'pages/handcartttsplayer/handcartttsplayer';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/handcartttsplayer/handcartttsplayer.js';	define("pages/handcartttsplayer/handcartttsplayer.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t,e,a=require("../../@babel/runtime/helpers/defineProperty"),i=require("../../utils/utils"),s=require("../../utils/screenTypeHelper"),n=require("../../utils/appUtils"),o=require("../../utils/user"),c=0,r=getApp(),l=!1,g=0,u="1",h=5;Page({data:{isPausing:!0,isNetworkAvailable:!0,backgroundColor:"#151515",poiList:[],speedList:[.5,.75,1,1.25,1.5],setPoiList:0,setSpeedList:0,setTitleDialog:0,poiListIndex:0,name:"",speedListIndex:2,articleDurationBase:0,articleDuration:0,inter:"",speedViewId:0,poiViewId:"cont".concat(0),loginState:2,UNKNOWN:s.UNKNOWN,VERTICAL:s.VERTICAL,BIG:s.BIG,HORIZONTAL:s.HORIZONTAL,screenInfo:{currentShow:r.globalData.currentShow},articleTitle:"",articleSubTitle:"",isAgree:!0},onLoad:function(e){var a=this;wx.getStorageSync("agree_agreement")||this.setData({isAgree:!1}),(0,n.log)("~~~~~handcartttsplayer onLoad: version,isWMPF","2023.0.2.8",n.isWMPF),wx.hideShareMenu(),l=!1,this.taesLog("ttsplayerNew screenInfo.currentShow) : ".concat(this.data.screenInfo.currentShow));var i=e.articleTitle,s=e.articleSubTitle,r=e.articleContent,g=e.articleContentLength,h=e.articleDuration;console.log("~~articleTitle",i),console.log("~~articleContent",r),console.log("~~articleContentLength",g),u=e.uuidPoi,c=g,t=r,this.setData({articleTitle:i,articleSubTitle:s,articleDurationBase:h,articleDuration:this.getTimeString(h/this.data.speedList[this.data.speedListIndex])}),e.miniProgramVersion&&wx.setStorageSync("miniProgramVersion",e.miniProgramVersion);var d=this;if((wx.canIUse("getInvokeChannel")||n.isWMPF)&&(this.channel=n.isWMPF?wmpf.Channel:wx.getInvokeChannel(),this.channel.registerEvent({event:"onTtsPlayerCurrentPositionUpdate",success:function(t){d.taesLog("success registerEvent onTtsPlayerCurrentPositionUpdate ".concat(JSON.stringify(t)))},fail:function(t){d.taesLog("fail registerEvent onTtsPlayerCurrentPositionUpdate ".concat(JSON.stringify(t)))}}),this.channel.on("onTtsPlayerCurrentPositionUpdate",(function(t){(0,n.log)("onTtsPlayerCurrentPositionUpdate",JSON.stringify(t));var e=t.data;e&&"string"==typeof e&&(e=JSON.parse(e)),setTimeout((function(){a.refreshCurrentPosition(JSON.stringify(e.currentPosition))}),1e3)})),this.channel.registerEvent({event:"wechatHistoryChange",success:function(t){d.taesLog("registerEvent wechatHistoryChange success ".concat(JSON.stringify(t)))},fail:function(t){d.taesLog("registerEvent wechatHistoryChange fail ".concat(t))}}),this.channel.on("wechatHistoryChange",(function(t){var e,i=t.data;e=i&&"string"==typeof i?JSON.parse(i):t.data,console.log("on_wechatHistoryChange",e);var s=[],n=0;if(e.forEach((function(t,e){var i={name:t.title,address:t.subTitle,time1:a.getLocalTime(t.pushTime),msgType:t.msgType,data:t.data,articleSubTitle:t.articleSubTitle,articleDurationBase:t.articleDuration,articleDuration:a.getTimeString(t.articleDuration/a.data.speedList[a.data.speedListIndex])};8==t.msgType&&(s[n]=i,n+=1)})),d.data.poiList.length<s.length){var o=s.length-d.data.poiList.length;a.setData({poiList:s,poiListIndex:Number(a.data.poiListIndex)+Number(o),poiViewId:"cont".concat(Number(a.data.poiListIndex)+Number(o))})}})),this.channel.registerEvent({event:"onTtsPlayerItemSelect",success:function(t){d.taesLog("success registerEvent onTtsPlayerItemSelect ".concat(JSON.stringify(t)))},fail:function(t){d.taesLog("fail registerEvent onTtsPlayerItemSelect ".concat(JSON.stringify(t)))}}),this.channel.on("onTtsPlayerItemSelect",(function(t){d.taesLog("onTtsPlayerItemSelect res = ".concat(JSON.stringify(t)));var e=t.data;e&&"string"==typeof e&&(e=JSON.parse(e)),d.switchPlayer(e)})),this.channel.invoke({command:"getWechatHistoryArticleList",data:{},success:function(t){var e=JSON.parse(t.data);a.taesLog("getWechatHistoryArtivleList length",e.length),e.forEach((function(t,i){var s={name:t.title,address:t.subTitle,time1:a.getLocalTime(t.pushTime),msgType:t.msgType,data:t.data,articleSubTitle:t.articleSubTitle,articleDurationBase:t.articleDuration,articleDuration:a.getTimeString(t.articleDuration/a.data.speedList[a.data.speedListIndex])};e[i]=s,t.uuid==u&&a.setData({poiListIndex:i,poiViewId:"cont".concat(i)})})),a.setData({poiList:e})},fail:function(t){a.taesLog("getWechatHistoryArtivleList_fail: ".concat(JSON.stringify(t)))}})),n.isWMPF){var f=wx.getStorageSync("userInfo");console.log("userinfo",f,f.uid),f||(f=(0,o.userLoginFn)()),this.setData({name:f.uid}),wx.setStorageSync("name",f.uid?f.uid:""),d.setData({speedListIndex:Number(wx.getStorageSync("".concat(f.uid,"_speedListIndex"))||3)-Number(1),speedViewId:"cont".concat(Number(wx.getStorageSync("".concat(f.uid,"_speedListIndex"))||3)-Number(1))})}},onReady:function(){console.log("handcartttsplayer   onReady:articleContentText",t),this.onTTSStateChange(),console.log("handcartttsplayer   onReady:currentState",e),t&&"playing"!==e&&(e="playing",this.startPlayTts(),(0,n.log)("handcartttsplayer onReady:speedListIndex",this.data.speedListIndex),this.setPlaySpeed(this.data.speedList[this.data.speedListIndex]),this.setData({isPausing:!1})),!n.isWMPF&&this.getNewWorkState(),(0,s.registerScreenConfigrationChangedListener)(this.parseScreenTypeData)},parseScreenTypeData:function(t){this.taesLog("parseScreenTypeData called, the res : ".concat(JSON.stringify(t),"}")),this.setData({screenInfo:{currentShow:(0,s.getCurrentScreenType)()}}),this.taesLog("parseScreenTypeData screenInfo.currentShow = ".concat(this.data.screenInfo.currentShow))},getNewWorkState:function(){wx.showLoading({title:"加载中"});var t=this;t.taesLog("getNewWorkState "),wx.canIUse("getWxDeviceState")?wx.getWxDeviceState({success:function(e){t.getWxDeviceStateSuccess(e)},fail:function(e){t.taesLog("getNewWorkState fail ".concat(JSON.stringify(e))),t.setData({isNetworkAvailable:!1},(function(){wx.hideLoading()}))}}):n.isWMPF?this.channel.invoke({command:"getWxDeviceState",data:"",success:function(e){var a=e.data;a&&"string"==typeof a&&(a=JSON.parse(a)),t.getWxDeviceStateSuccess(a)},fail:function(e){t.taesLog("getNewWorkState fail ".concat(JSON.stringify(e))),t.setData({isNetworkAvailable:!1},(function(){wx.hideLoading()}))}}):(this.taesLog("getNewWorkState can not use getWxDeviceState"),wx.hideLoading())},getWxDeviceStateSuccess:function(t){var e=this;e.taesLog("getNewWorkState success ".concat(JSON.stringify(t))),e.setData({isNetworkAvailable:!0},(function(){0===t.err&&wx.login({success:function(t){console.log("wx.login success",t),t.code?(console.log("wx.login 登录成功！".concat(t.code)),wx.getUserInfo({success:function(t){wx.hideLoading(),console.log("wx.login --- userinfo",t),console.log("wx.login --- index_xiao_getWxDeviceState4_getUserInfo",JSON.stringify(t)),e.setData({name:t.userInfo.nickName}),wx.setStorageSync("name",t.userInfo.nickName?t.userInfo.nickName:""),e.setData({speedListIndex:Number(wx.getStorageSync("".concat(t.userInfo.nickName,"_speedListIndex"))||3)-Number(1),speedViewId:"cont".concat(Number(wx.getStorageSync("".concat(e.data.name,"_speedListIndex"))||3)-Number(1))}),e.startPlayTts();var i=e.data.speedList[e.data.speedListIndex];e.setPlaySpeed(i),e.setData({articleDuration:e.getTimeString(e.data.articleDurationBase/i)});for(var s=0;s<e.data.poiList.length;s++)e.setData(a({},"poiList[".concat(s,"].articleDuration"),e.getTimeString(e.data.poiList[s].articleDurationBase/e.data.speedList[e.data.speedListIndex])));e.setData({loginState:2})},fail:function(t){wx.hideLoading(),console.log("wx.login --- userinfo_fail",JSON.stringify(t))}})):(wx.hideLoading(),console.log("wx.login 登录失败".concat(t)))},fail:function(t){wx.hideLoading(),console.log("wx.login onshowloginfail",JSON.stringify(t))}})}))},refreshCurrentPosition:function(t){if("playing"===e||"complete"===e||0===t){g=0===t||t===c?Number(t):Number(g)+Number(t);var a="width: "+(0!==c?g/c*100:0)+"%;";this.setData({activeProgressWidthStyle:a})}},onShow:function(){this.taesLog("onShow")},onHide:function(){this.taesLog("onHide")},onUnload:function(){l=!0,this.taesLog("onUnload"),this.stopPlayTts(),clearTimeout(this.timeOutToReset),this.channel.off("wechatHistoryChange",(function(){console.log("off wechatHistoryChange")})),this.channel.unregisterEvent({event:"wechatHistoryChange",success:function(t){console.log("unregisterEvent_wechatHistoryChange_success",t)},fail:function(t){console.log("unregisterEvent_wechatHistoryChange_fail",t)}}),this.channel.off("onTtsPlayerCurrentPositionUpdate",(function(){console.log("off onTtsPlayerCurrentPositionUpdate")})),this.channel.unregisterEvent({event:"onTtsPlayerCurrentPositionUpdate",success:function(t){console.log("unregisterEvent_onTtsPlayerCurrentPositionUpdate_success",t)},fail:function(t){console.log("unregisterEvent_onTtsPlayerCurrentPositionUpdate_fail",t)}}),this.channel.off("onTtsPlayerItemSelect",(function(){console.log("off onTtsPlayerItemSelect")})),this.channel.unregisterEvent({event:"onTtsPlayerItemSelect",success:function(t){console.log("unregisterEvent_onTtsPlayerItemSelect_success",t)},fail:function(t){console.log("unregisterEvent_onTtsPlayerItemSelect_fail",t)}}),n.isWMPF&&(this.channel.off("onTTSStateChange",(function(){console.log("off onTTSStateChange")})),this.channel.unregisterEvent({event:"onTTSStateChange",success:function(t){console.log("unregisterEvent_onTTSStateChange_success",t)},fail:function(t){console.log("unregisterEvent_onTTSStateChange_fail",t)}}))},openTitleDialog:(0,i.throttle)((function(){this.taesLog("openTitleDialog"),this.setData({setTitleDialog:1}),this.clearIntervalSpeedList(3e3)}),1e3),closeTitleDialog:function(t){this.taesLog("closeTitleDialog"),this.setData({setTitleDialog:0})},clearIntervalSpeedList:function(t){var e=this;clearInterval(this.data.inter),this.data.inter=setInterval((function(){e.setData({setTitleDialog:0})}),t)},closePoiList:function(t){this.taesLog("closePoiList"),this.clearIntervalPoiList(1e4),"cancel"!==t.target.id&&"close"!==t.target.id||this.setData({setPoiList:0})},setPoiList:(0,i.throttle)((function(){this.taesLog("setPoiList"),this.setData({setPoiList:1}),this.clearIntervalPoiList(1e6)}),1e3),clearIntervalPoiList:function(t){var e=this;clearInterval(this.data.inter),this.data.inter=setInterval((function(){e.setData({setPoiList:0})}),t)},switchPlayer:function(e){c=e.articleContentLength,t=e.articleContent,this.setData({articleTitle:e.articleTitle,articleSubTitle:e.articleSubTitle,articleDurationBase:e.articleDuration,articleDuration:this.getTimeString(e.articleDuration/this.data.speedList[this.data.speedListIndex]),articleContentText:e.articleContentText}),this.startPlayTts(),this.setPlaySpeed(this.data.speedList[this.data.speedListIndex])},swtichPriorPoi:(0,i.throttle)((function(){if(0!=this.data.poiListIndex){this.stopPlayTts(),clearTimeout(this.timeOutToReset),this.setData({poiListIndex:Number(this.data.poiListIndex)-Number(1),poiViewId:"cont".concat(Number(this.data.poiListIndex)-Number(1))});var t=this,e=this.data.poiList[this.data.poiListIndex].data;this.channel.invoke({command:"onInterconnectPoiTTSClick",data:e,success:function(e){n.isWMPF&&(console.log("onInterconnectPoiTTSClick",e),t.analysisUrlParam(e.data))},fail:function(t){}})}}),1e3),swtichNextPoi:function(){if(this.data.poiListIndex!=this.data.poiList.length-1){this.stopPlayTts(),clearTimeout(this.timeOutToReset),this.setData({poiListIndex:Number(this.data.poiListIndex)+Number(1),poiViewId:"cont".concat(Number(this.data.poiListIndex)+Number(1))});var t=this,e=this.data.poiList[this.data.poiListIndex].data;this.channel.invoke({command:"onInterconnectPoiTTSClick",data:e,success:function(e){n.isWMPF&&(console.log("onInterconnectPoiTTSClick",e),t.analysisUrlParam(e.data))},fail:function(t){}})}},selectPoi:function(t){this.stopPlayTts(),clearTimeout(this.timeOutToReset),this.data.poiListIndex=t.currentTarget.id,this.setData({poiListIndex:t.currentTarget.id});var e=this,a=this.data.poiList[t.currentTarget.id].data;this.channel.invoke({command:"onInterconnectPoiTTSClick",data:a,success:function(t){n.isWMPF&&(console.log("onInterconnectPoiTTSClick",t),e.analysisUrlParam(t.data))},fail:function(t){}})},analysisUrlParam:function(e){var a=e.slice(e.indexOf("?")+1).split("&"),i=a.length>0?{}:null;a.map((function(t){var e=t.split("=");i[e[0]]=e[1]}));var s=i.articleTitle,n=i.articleSubTitle,o=i.articleContent,r=i.articleContentLength,l=i.articleDuration;console.log("~~articleTitle",s),console.log("~~articleContent",o),console.log("~~articleContentLength",r),c=r,t=o,this.setData({articleTitle:s,articleSubTitle:n,articleDurationBase:l,articleDuration:this.getTimeString(l/this.data.speedList[this.data.speedListIndex])}),this.startPlayTts()},setSpeedList:(0,i.throttle)((function(){this.taesLog("setSpeedList"),this.setData({setSpeedList:1})}),1e3),closeSpeedList:function(t){this.taesLog("closeSpeedList"),"cancel"!==t.target.id&&"close"!==t.target.id||this.setData({setSpeedList:0})},setSpeed:function(t){h=t.currentTarget.id;var e=this.data.speedList[h];this.taesLog("setSpeed--- speed = ".concat(e)),this.setData({speedListIndex:h}),wx.setStorageSync("".concat(this.data.name,"_speedListIndex"),Number(h)+Number(1)),this.setPlaySpeed(e),this.setData({articleDuration:this.getTimeString(this.data.articleDurationBase/e)});for(var i=0;i<this.data.poiList.length;i++)this.setData(a({},"poiList[".concat(i,"].articleDuration"),this.getTimeString(this.data.poiList[i].articleDurationBase/this.data.speedList[this.data.speedListIndex])))},setSpeedLevel:function(t){var e=this.data.speedList[t];this.setData({speedListIndex:t}),this.taesLog("speedListIndex = ".concat(this.data.speedListIndex)),wx.setStorageSync("".concat(this.data.name,"_speedListIndex"),Number(t)+Number(1)),this.setPlaySpeed(e),this.setData({articleDuration:this.getTimeString(this.data.articleDurationBase/e)});for(var i=0;i<this.data.poiList.length;i++)this.setData(a({},"poiList[".concat(i,"].articleDuration"),this.getTimeString(this.data.poiList[i].articleDurationBase/this.data.speedList[this.data.speedListIndex])))},startPlayTts:function(){var e=this;if(this.taesLog("~~~~startPlayTts"),wx.canIUse("playTTS"))wx.playTTS({content:t,playAsMedia:!0,success:function(t){e.taesLog("success startPlayTts:".concat(JSON.stringify(t))),g=0},fail:function(t){e.taesLog("fail startPlayTts:".concat(JSON.stringify(t)))},complete:function(t){e.taesLog("complete startPlayTts:".concat(JSON.stringify(t)))}});else{var a=this;this.channel.invoke({command:"playTTS",data:{content:t,playAsMedia:!0},success:function(t){a.taesLog("success startPlayTts:".concat(JSON.stringify(t))),g=0},fail:function(t){a.taesLog("fail startPlayTts:".concat(JSON.stringify(t)))}})}},pausePlay:function(){var t=this;if(this.taesLog("pausePlay "),wx.canIUse("pauseTTS"))wx.pauseTTS({success:function(e){t.taesLog("success pausePlay:".concat(JSON.stringify(e)))},fail:function(e){t.taesLog("fail pausePlay:".concat(JSON.stringify(e)))},complete:function(e){t.taesLog("complete pausePlay:".concat(JSON.stringify(e)))}});else{console.log("pausePlay WMPF",n.isWMPF);var e=this;this.channel.invoke({command:"pauseTTS",success:function(t){e.taesLog("success pausePlay:".concat(JSON.stringify(t))),g=0},fail:function(t){e.taesLog("fail pausePlay:".concat(JSON.stringify(t)))}})}},resumePlay:function(){var t=this;if(this.taesLog("resumePlay "),wx.canIUse("resumeTTS"))wx.resumeTTS({success:function(e){t.taesLog("success resumePlay:".concat(JSON.stringify(e.state)))},fail:function(e){t.taesLog("fail resumePlay:".concat(JSON.stringify(e.state)))},complete:function(e){t.taesLog("complete resumePlay:".concat(JSON.stringify(e.state)))}});else{console.log("resumeTTS WMPF",n.isWMPF);var e=this;this.channel.invoke({command:"resumeTTS",success:function(t){e.taesLog("success resumeTTS:".concat(JSON.stringify(t))),g=0},fail:function(t){e.taesLog("fail resumeTTS:".concat(JSON.stringify(t)))}})}},stopPlayTts:function(){var t=this;if(this.taesLog("stopPlayTts"),wx.canIUse("stopTTS"))wx.stopTTS({success:function(e){t.taesLog("success stopPlayTts:".concat(JSON.stringify(e)))},fail:function(e){t.taesLog("fail stopPlayTts:".concat(JSON.stringify(e)))},complete:function(e){t.taesLog("complete stopPlayTts:".concat(JSON.stringify(e)))}});else{console.log("stopTTS WMPF",n.isWMPF);var a=this;this.channel.invoke({command:"stopTTS",success:function(t){a.taesLog("success stopTTS:".concat(JSON.stringify(t))),g=0},fail:function(t){a.taesLog("fail stopTTS:".concat(JSON.stringify(t)))}})}e="stopped",g=0},setPlaySpeed:function(t){var e=this;if(wx.canIUse("setPlaySpeed"))wx.setPlaySpeed({speed:t,success:function(t){e.taesLog("success setSpeed---:".concat(JSON.stringify(t)))},fail:function(t){e.taesLog("fail setSpeed---:".concat(JSON.stringify(t)))},complete:function(t){e.taesLog("complete setSpeed---:".concat(JSON.stringify(t)))}});else{console.log("setPlaySpeed WMPF",n.isWMPF);var a=this;this.channel.invoke({command:"setPlaySpeed",data:{speed:t},success:function(t){a.taesLog("success setPlaySpeed:".concat(JSON.stringify(t)))},fail:function(t){a.taesLog("fail setPlaySpeed:".concat(JSON.stringify(t)))}})}},pauseOrResumeTts:(0,i.throttle)((function(t){this.taesLog("pauseOrResumeTts currentState = ".concat(e)),"playing"===e?this.pausePlay():"paused"===e?this.resumePlay():this.startPlayTts()}),1e3),onTTSStateChangeHandle:function(t){var a=this;a.taesLog("onTTSStateChangeHandle state = ".concat(JSON.stringify(t.data)));var i=t.data;if(i&&"string"==typeof i){var s=JSON.parse(i);e=s.state}else e=t.state;if("complete"==e)a.refreshCurrentPosition(c),clearTimeout(a.timeOutToReset),a.timeOutToReset=setTimeout((function(){a.setData({isPausing:!0}),a.refreshCurrentPosition(0),a.swtichNextPoi()}),1e3);else if("playing"===e)a.setData({isPausing:!1});else if("paused"===e)a.setData({isPausing:!0});else if("stopped"===e||"error"===e)a.reset();else if("speedError"===e){a.showToast("暂不支持以该倍速播放"),a.setSpeedLevel(2),a.startPlayTts();var n=a.data.speedList;n.length=h,a.setData({speedList:n})}},onTTSStateChange:function(){this.taesLog("onTTSStateChange");var t=this;wx.canIUse("onTTSStateChange")?wx.onTTSStateChange((function(e){t.onTTSStateChangeHandle(e)})):(console.log("onTTSStateChange WMPF",n.isWMPF),this.channel.registerEvent({event:"onTTSStateChange",success:function(t){console.log("registerEvent_onTTSStateChange_success",JSON.stringify(t))},fail:function(t){console.log("registerEvent_onTTSStateChange_fail",JSON.stringify(t))}}),this.channel.on("onTTSStateChange",(function(e){console.log("on_onTTSStateChange",JSON.stringify(e)),t.onTTSStateChangeHandle(e)})))},showToast:function(t){l||wx.showToast({title:t||"刚刚开小差了，再试一下吧~",icon:"none",duration:1e3})},reset:function(t){var e=this;this.taesLog("ttsplayer reset"),clearTimeout(this.timeOutToReset),this.timeOutToReset=setTimeout((function(){e.setData({isPausing:!0}),e.refreshCurrentPosition(0)}),t||0)},getTimeString:function(t){var e=t/1e3,a=Math.floor(e/60/60),i="";a>0&&(i=a.toString());var s=(Math.floor(e/60)%60).toString();s=a>0?s.toString().padStart(2,"0"):s.toString();var n=(Math.floor(e)%60).toString().padStart(2,"0");return a>0?"".concat(i,":").concat(s,":").concat(n):"".concat(s,":").concat(n)},getLocalTime:function(t){var e=new Date(parseInt(t,0)),a=e.getFullYear(),i=e.getMonth()+1,s=e.getDate(),n=new Date((new Date).getTime()-864e5),o=n.getFullYear(),c=n.getMonth()+1,r=n.getDate(),l=(new Date).getFullYear(),g=(new Date).getMonth()+1,u=(new Date).getDate();return a===o&&i===c&&s===r?"昨天".concat(i,"-").concat(s):a===l&&i===g&&s===u?"今天".concat(i,"-").concat(s):"".concat(a,"-").concat(i,"-").concat(s)},taesLog:function(t){console.log("~~taesLog"),(0,n.log)(JSON.stringify(t))},goBackPage:function(){var t=getCurrentPages();console.log("Current pages.length: ",t.length),this.stopPlayTts(),1==t.length?wx.redirectTo({url:"../handcarthome/handcarthome"}):wx.navigateBack({delta:1})},openShowMoreDialog:function(){wx.openShowMoreDialog({success:function(t){}})},exitMiniProgram:function(){wx.exitMiniProgram({success:function(t){}})},agreementAgree:function(){console.log("agreementAgree"),this.setData({isAgree:!0}),wx.setStorageSync("agree_agreement",!0)},agreementDisagree:function(){console.log("agreementDisagree"),wx.exitMiniProgram({success:function(t){}})},privacyWebview:function(){console.log("privacyWebview"),wx.navigateTo({url:"../privacy/privacy"})}}); 
 			}); 	require("pages/handcartttsplayer/handcartttsplayer.js");
 		__wxRoute = 'pages/privacy/privacy';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/privacy/privacy.js';	define("pages/privacy/privacy.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Page({data:{},onLoad:function(n){},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}}); 
 			}); 	require("pages/privacy/privacy.js");
 	