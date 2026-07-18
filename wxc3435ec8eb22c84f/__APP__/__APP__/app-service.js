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
})(__WXML_GLOBAL__.ops_cached.$gwx_1);return __WXML_GLOBAL__.ops_cached.$gwx_1
}
function gz$gwx_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx_2)return __WXML_GLOBAL__.ops_cached.$gwx_2
__WXML_GLOBAL__.ops_cached.$gwx_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'video-list-container'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'videoList']],[3,'totalList']],[3,'length']],[[6],[[6],[[7],[3,'videoList']],[3,'playbackList']],[3,'length']]])
Z([[7],[3,'videoListWidth']])
Z([[7],[3,'iconTotalList']])
Z([[6],[[7],[3,'item']],[3,'vid']])
Z([[2,'=='],[[6],[[7],[3,'videoTabClass']],[1,0]],[1,'tab1 on']])
Z([3,'playNewVideo'])
Z([a,[3,'video-list-item '],[[2,'?:'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'videoOnPlayIdx']],[3,'idx']],[[7],[3,'index']]],[[2,'=='],[[6],[[7],[3,'videoOnPlayIdx']],[3,'tab']],[1,0]]],[1,'on'],[1,'']]])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'isPay']])
Z(z[4])
Z([[2,'+'],[1,'tua'],[[6],[[7],[3,'item']],[3,'vid']]])
Z([[6],[[7],[3,'item']],[3,'tag']])
Z([[6],[[12],[[7],[3,'getVipTagData']],[[5],[[7],[3,'item']]]],[3,'desc']])
Z([1,16])
Z([[6],[[12],[[7],[3,'getVipTagData']],[[5],[[7],[3,'item']]]],[3,'icon']])
Z([[6],[[12],[[7],[3,'getVipTagData']],[[5],[[7],[3,'item']]]],[3,'ratio']])
Z([1,11])
Z([3,'vertical-align: text-top;display: inline-block;'])
Z([[6],[[12],[[7],[3,'getVipTagData']],[[5],[[7],[3,'item']]]],[3,'type']])
Z([[7],[3,'iconPlaybackList']])
Z(z[4])
Z([[2,'!=='],[[6],[[7],[3,'videoTabClass']],[1,0]],[1,'tab1 on']])
Z(z[6])
Z([a,z[7][1],[[2,'?:'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'videoOnPlayIdx']],[3,'idx']],[[7],[3,'index']]],[[2,'=='],[[6],[[7],[3,'videoOnPlayIdx']],[3,'tab']],[1,1]]],[1,'on'],[1,'']]])
Z(z[8])
Z(z[9])
Z(z[4])
Z(z[11])
Z(z[12])
Z([[6],[[6],[[7],[3,'item']],[3,'vipTagData']],[3,'desc']])
Z(z[14])
Z([[6],[[6],[[7],[3,'item']],[3,'vipTagData']],[3,'icon']])
Z([[6],[[6],[[7],[3,'item']],[3,'vipTagData']],[3,'ratio']])
Z([1,10])
Z(z[18])
Z([[6],[[6],[[7],[3,'item']],[3,'vipTagData']],[3,'type']])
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
Z([3,'match-list match-margin'])
Z([[2,'?:'],[[2,'=='],[[7],[3,'matchType']],[1,4]],[1,'margin: 0;'],[1,'']])
Z([[2,'!='],[[7],[3,'matchType']],[1,4]])
Z([3,'match-item'])
Z([3,'onTapTeam'])
Z([3,'left-icon'])
Z([[7],[3,'leftId']])
Z([3,'icon-img'])
Z([3,'40px'])
Z([3,'aspectFit'])
Z([[7],[3,'leftBadge']])
Z(z[8])
Z([a,[3,'match-info '],[[7],[3,'matchStatus']]])
Z([[2,'!='],[[7],[3,'livePeriod']],[1,1]])
Z([[2,'=='],[[7],[3,'livePeriod']],[1,1]])
Z(z[4])
Z([3,'right-icon'])
Z([[7],[3,'rightId']])
Z(z[7])
Z(z[8])
Z(z[9])
Z([[7],[3,'rightBadge']])
Z(z[8])
Z([[2,'=='],[[7],[3,'matchType']],[1,4]])
Z([3,'n-match-info'])
Z(z[13])
Z(z[14])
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
Z([3,'day-match'])
Z([[6],[[7],[3,'vipTagData']],[3,'desc']])
Z([[6],[[7],[3,'vipTagData']],[3,'icon']])
Z([[6],[[7],[3,'vipTagData']],[3,'ratio']])
Z([3,'margin-left: 6rpx;'])
Z([[6],[[7],[3,'vipTagData']],[3,'type']])
Z([[2,'=='],[[6],[[7],[3,'match']],[3,'matchType']],[1,4]])
Z([3,'teams against'])
Z([3,'badge'])
Z([3,'aspectFit'])
Z([[6],[[7],[3,'match']],[3,'leftBadge']])
Z(z[8])
Z(z[9])
Z([[6],[[7],[3,'match']],[3,'rightBadge']])
Z([a,[3,'status '],[[2,'&&'],[[6],[[7],[3,'match']],[3,'isInPlay']],[1,'in-play']]])
Z([[6],[[7],[3,'match']],[3,'sourceText']])
Z([[6],[[7],[3,'match']],[3,'isInPlay']])
})(__WXML_GLOBAL__.ops_cached.$gwx_7);return __WXML_GLOBAL__.ops_cached.$gwx_7
}
function gz$gwx_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx_8)return __WXML_GLOBAL__.ops_cached.$gwx_8
__WXML_GLOBAL__.ops_cached.$gwx_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_onScrollToLimit'])
Z(z[0])
Z([3,'_onTouchEnd'])
Z([3,'_onTouchStart'])
Z([3,'50'])
Z([[7],[3,'toView']])
Z([3,'true'])
Z([a,[3,'height: '],[[7],[3,'scrollHeight']],[3,'px']])
Z(z[4])
Z([[2,'&&'],[[7],[3,'isEnableMore']],[[6],[[7],[3,'dates']],[3,'length']]])
Z([3,'min-height: 100%; background-color: #f3f3f7;'])
Z([[2,'!'],[[6],[[7],[3,'dates']],[3,'length']]])
Z([3,'day'])
Z([[7],[3,'dates']])
Z([3,'index'])
Z([3,'match'])
Z([[6],[[7],[3,'apiMatches']],[[7],[3,'day']]])
Z([3,'mid'])
Z([3,'day-match'])
Z([a,[3,'tua'],[[6],[[7],[3,'match']],[3,'mid']]])
Z([[7],[3,'match']])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx_8);return __WXML_GLOBAL__.ops_cached.$gwx_8
}
function gz$gwx_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx_9)return __WXML_GLOBAL__.ops_cached.$gwx_9
__WXML_GLOBAL__.ops_cached.$gwx_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleScroll'])
Z([3,'handleScrollToLimit'])
Z(z[1])
Z([3,'handleTouchEnd'])
Z([3,'handleTouchStart'])
Z([3,'true'])
Z([3,'30'])
Z(z[5])
Z([a,[3,'height: '],[[7],[3,'scrollHeight']],[3,';']])
Z([[2,'!'],[[6],[[6],[[7],[3,'quarterList']],[1,0]],[3,'length']]])
Z([3,'eventList'])
Z([[7],[3,'quarterList']])
Z([[7],[3,'index']])
Z([3,'quarter-item'])
Z([[6],[[6],[[7],[3,'eventList']],[1,0]],[3,'_showQuarter']])
Z([3,'event'])
Z([[7],[3,'eventList']])
Z([[6],[[7],[3,'event']],[3,'id']])
Z([3,'event-item'])
Z([[2,'!'],[[6],[[7],[3,'event']],[3,'_hideTitle']]])
Z([a,[3,'detail-container '],[[2,'&&'],[[6],[[7],[3,'event']],[3,'_hideTitle']],[1,'hide-title']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'event']],[3,'ctype']],[1,'1']],[[6],[[7],[3,'event']],[3,'commentator']]])
Z([3,'host-info'])
Z([[6],[[6],[[7],[3,'event']],[3,'commentator']],[3,'nick']])
Z([[6],[[6],[[7],[3,'event']],[3,'commentator']],[3,'role']])
Z([[2,'==='],[[6],[[7],[3,'event']],[3,'topIndex']],[1,'1']])
Z([[2,'&&'],[[6],[[7],[3,'event']],[3,'_teamBadgeSrc']],[[2,'!'],[[6],[[7],[3,'event']],[3,'_hideTitle']]]])
Z([3,'score-info'])
Z([3,'15px'])
Z([3,'aspectFit'])
Z([[6],[[7],[3,'event']],[3,'_teamBadgeSrc']])
Z([3,'margin-top: -12rpx; vertical-align: middle; padding-right: 24rpx;'])
Z(z[28])
Z([[6],[[7],[3,'event']],[3,'_teamName']])
Z([[2,'&&'],[[2,'&&'],[[2,'||'],[[6],[[7],[3,'event']],[3,'leftGoal']],[[6],[[7],[3,'event']],[3,'awayGoal']]],[[2,'||'],[[6],[[7],[3,'event']],[3,'rightGoal']],[[6],[[7],[3,'event']],[3,'homeGoal']]]],[[2,'||'],[[6],[[7],[3,'event']],[3,'plus']],[[6],[[7],[3,'event']],[3,'_showPlus']]]])
Z([a,[3,'event-text '],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'event']],[3,'ctype']],[1,'1']],[1,'has-time']]])
Z([[2,'!=='],[[6],[[7],[3,'event']],[3,'ctype']],[1,'1']])
Z([[6],[[7],[3,'event']],[3,'plus']])
Z([[2,'&&'],[[6],[[7],[3,'event']],[3,'image']],[[6],[[6],[[7],[3,'event']],[3,'image']],[3,'urls']]])
Z([3,'imageIndex'])
Z([3,'image'])
Z([[6],[[6],[[7],[3,'event']],[3,'image']],[3,'urls']])
Z([[7],[3,'imageIndex']])
Z([[2,'==='],[[6],[[7],[3,'image']],[3,'imageType']],[1,'1']])
Z([[2,'||'],[[6],[[7],[3,'event']],[3,'player']],[[6],[[7],[3,'event']],[3,'comment']]])
Z([3,'event-quote'])
Z([[6],[[7],[3,'event']],[3,'player']])
Z([3,'//mat1.gtimg.com/sports/kbsweb4/statics/default-player.png'])
Z([3,'40px'])
Z([[2,'||'],[[2,'||'],[[6],[[6],[[7],[3,'event']],[3,'player']],[3,'_playerIcon']],[[6],[[6],[[7],[3,'event']],[3,'player']],[3,'icon']]],[1,'https://mat1.gtimg.com/sports/kbsweb4/statics/default-player.png']])
Z(z[48])
Z([[6],[[7],[3,'event']],[3,'comment']])
Z([[6],[[7],[3,'event']],[3,'video']])
Z([[2,'&&'],[[7],[3,'isEnableMore']],[[6],[[6],[[7],[3,'quarterList']],[1,0]],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_9);return __WXML_GLOBAL__.ops_cached.$gwx_9
}
function gz$gwx_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx_10)return __WXML_GLOBAL__.ops_cached.$gwx_10
__WXML_GLOBAL__.ops_cached.$gwx_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_10);return __WXML_GLOBAL__.ops_cached.$gwx_10
}
function gz$gwx_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx_11)return __WXML_GLOBAL__.ops_cached.$gwx_11
__WXML_GLOBAL__.ops_cached.$gwx_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'className']])
Z([[2,'!'],[[7],[3,'desc']]])
Z([[7],[3,'scaleStyle']])
Z([[7],[3,'isText']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isText']]],[[7],[3,'icon']]])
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
Z([[2,'>'],[[6],[[7],[3,'linkList']],[3,'length']],[1,0]])
Z([[7],[3,'linkList']])
Z([3,'text'])
Z([[2,'>'],[[7],[3,'index']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx_13);return __WXML_GLOBAL__.ops_cached.$gwx_13
}
function gz$gwx_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx_14)return __WXML_GLOBAL__.ops_cached.$gwx_14
__WXML_GLOBAL__.ops_cached.$gwx_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'month'])
Z([3,'idx'])
Z([3,'cells'])
Z([[7],[3,'dates']])
Z(z[1])
Z(z[1])
Z([3,'cell'])
Z([[7],[3,'cells']])
Z(z[1])
Z([[10],[[7],[3,'cell']]])
Z(z[6])
Z(z[6])
Z([3,'toMatchList'])
Z([a,[3,'td container-grid month-grid '],[[7],[3,'cellClass']]])
Z([[7],[3,'dateString']])
Z([[7],[3,'matchNum']])
Z([3,'none'])
Z([[7],[3,'showInfo']])
Z([3,'handleChangeMonth'])
Z([[7],[3,'current']])
Z([a,[3,'height: '],[[2,'-'],[[7],[3,'contentHeight']],[1,103]],[3,'px']])
Z([3,'oneMonth'])
Z([[7],[3,'monthList']])
Z(z[0])
Z([[9],[[10],[[6],[[7],[3,'cachedMonthMap']],[[7],[3,'oneMonth']]]],[[8],'contentHeight',[[7],[3,'contentHeight']]]])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx_14);return __WXML_GLOBAL__.ops_cached.$gwx_14
}
function gz$gwx_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx_15)return __WXML_GLOBAL__.ops_cached.$gwx_15
__WXML_GLOBAL__.ops_cached.$gwx_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showVideo']])
Z([3,'mod_player'])
Z([[2,'||'],[[2,'||'],[[7],[3,'isPayVideo']],[[7],[3,'isNBALive']]],[[7],[3,'tvpVideoError']]])
Z([3,'video-bg-container'])
Z([a,[3,'height: '],[[7],[3,'videoHeight']]])
Z([[7],[3,'isPayVideo']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isPayVideo']]],[[7],[3,'isNBALive']]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isPayVideo']]],[[2,'!'],[[7],[3,'isNBALive']]]],[[7],[3,'tvpVideoError']]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isPayVideo']]],[[2,'!'],[[7],[3,'isNBALive']]]],[[2,'!'],[[7],[3,'tvpVideoError']]]])
Z([[2,'&&'],[[7],[3,'matchInfo']],[[2,'!'],[[7],[3,'showVideo']]]])
Z([3,'onTapTeam'])
Z([[7],[3,'gotoParamStr']])
Z([[6],[[7],[3,'matchInfo']],[3,'leftBadge']])
Z([[6],[[7],[3,'matchInfo']],[3,'leftGoal']])
Z([[6],[[7],[3,'matchInfo']],[3,'leftId']])
Z([[6],[[7],[3,'matchInfo']],[3,'leftName']])
Z([[6],[[7],[3,'matchInfo']],[3,'livePeriod']])
Z([[6],[[7],[3,'matchInfo']],[3,'liveTypeText']])
Z([[6],[[7],[3,'matchInfo']],[3,'matchDesc']])
Z([[6],[[7],[3,'matchInfo']],[3,'matchPeriod']])
Z([[6],[[7],[3,'matchInfo']],[3,'matchState']])
Z([[6],[[7],[3,'matchInfo']],[3,'matchStatus']])
Z([[6],[[7],[3,'matchInfo']],[3,'matchType']])
Z([[6],[[7],[3,'matchInfo']],[3,'rightBadge']])
Z([[6],[[7],[3,'matchInfo']],[3,'rightGoal']])
Z([[6],[[7],[3,'matchInfo']],[3,'rightId']])
Z([[6],[[7],[3,'matchInfo']],[3,'rightName']])
Z([[6],[[7],[3,'matchInfo']],[3,'startTimeStamp']])
Z([[6],[[7],[3,'matchInfo']],[3,'title']])
Z([[7],[3,'matchInfo']])
Z([3,'tabItem'])
Z([[6],[[7],[3,'gametab']],[3,'list']])
Z([3,'index'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'gametab']],[3,'dict']],[[6],[[7],[3,'tabItem']],[3,'name']]],[[6],[[6],[[6],[[7],[3,'gametab']],[3,'dict']],[[6],[[7],[3,'tabItem']],[3,'name']]],[3,'showTab']]])
Z([3,'content'])
Z(z[29])
Z([[7],[3,'gametab']])
Z(z[29])
Z([[7],[3,'mid']])
Z([[7],[3,'scrollContentHeight']])
Z([[7],[3,'updateFrequency']])
Z([3,'scroll'])
Z([[7],[3,'scrollTop']])
Z([a,z[4][1],z[39]])
Z([[2,'!='],[[6],[[7],[3,'matchInfo']],[3,'livePeriod']],[1,2]])
Z(z[0])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[14])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[28])
Z([[7],[3,'showNoData']])
Z([[7],[3,'showDetail']])
Z(z[22])
Z([[7],[3,'scoreDetail']])
Z([[7],[3,'scoreFirstCol']])
Z([[7],[3,'showMax']])
Z([[7],[3,'maxPlayers']])
Z([[7],[3,'teamInfo']])
Z([[7],[3,'showTeamEvents']])
Z([[8],'teamEvents',[[7],[3,'teamEvents']]])
Z([3,'gameTeamEvents'])
Z([[7],[3,'showTeamStat']])
Z(z[10])
Z(z[72])
Z([[7],[3,'teamStats']])
Z([[7],[3,'showTeamSquard']])
Z([[9],[[8],'teamInfo',[[7],[3,'teamInfo']]],[[8],'teamSquard',[[7],[3,'teamSquard']]]])
Z([3,'gameTeamSquard'])
Z([[7],[3,'showPlayerStat']])
Z([[9],[[9],[[9],[[9],[[8],'col1StatArr',[[7],[3,'leftPlayerStats1Col']]],[[8],'playerIdArr',[[7],[3,'leftPlayerStatsId']]]],[[8],'teamId',[[6],[[7],[3,'teamInfo']],[3,'leftId']]]],[[8],'urlArray',[[7],[3,'leftPlayerHasUrl']]]],[[8],'cid',[[6],[[7],[3,'teamInfo']],[3,'competitionId']]]])
Z([3,'gameCol1Stat'])
Z([[8],'playerStatsArr',[[7],[3,'leftPlayerStats']]])
Z([3,'gamePlayerStats'])
Z(z[83])
Z([[9],[[9],[[9],[[9],[[8],'col1StatArr',[[7],[3,'rightPlayerStats1Col']]],[[8],'playerIdArr',[[7],[3,'rightPlayerStatsId']]]],[[8],'teamId',[[6],[[7],[3,'teamInfo']],[3,'rightId']]]],[[8],'urlArray',[[7],[3,'rightPlayerHasUrl']]]],[[8],'cid',[[6],[[7],[3,'teamInfo']],[3,'competitionId']]]])
Z(z[85])
Z([[8],'playerStatsArr',[[7],[3,'rightPlayerStats']]])
Z(z[87])
Z(z[41])
Z(z[42])
Z([a,z[4][1],z[39]])
Z([[2,'=='],[[6],[[7],[3,'matchInfo']],[3,'livePeriod']],[1,2]])
Z(z[0])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[14])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[28])
Z([[2,'||'],[[6],[[7],[3,'videoList']],[3,'totalList']],[[6],[[7],[3,'videoList']],[3,'playbackList']]])
Z([3,'changeVideoTab'])
Z([3,'playNewVideo'])
Z([[7],[3,'curVid']])
Z([[7],[3,'videoList']])
Z([[7],[3,'videoListContainerWidth']])
Z([[7],[3,'videoListWidth']])
Z([[7],[3,'videoOnPlayIdx']])
Z([[7],[3,'videoTabClass']])
Z([[2,'!'],[[7],[3,'noNews']]])
Z([3,'idx'])
Z([3,'newsItem'])
Z([[7],[3,'items']])
Z([3,'newsId'])
Z([3,'readnews'])
Z([[6],[[7],[3,'newsItem']],[3,'newsId']])
Z([a,[3,'/pages/news/news?detailid\x3d'],z[132]])
Z([[6],[[7],[3,'newsItem']],[3,'imgurl1']])
Z([[7],[3,'noNews']])
Z(z[41])
Z(z[42])
Z([a,z[4][1],z[39]])
Z([[7],[3,'noHighlights']])
Z([3,'scopeData'])
Z([[7],[3,'scopeDataList']])
Z([3,'team'])
Z([[6],[[7],[3,'scopeDataList']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx_15);return __WXML_GLOBAL__.ops_cached.$gwx_15
}
function gz$gwx_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx_16)return __WXML_GLOBAL__.ops_cached.$gwx_16
__WXML_GLOBAL__.ops_cached.$gwx_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleChangeDay'])
Z([[7],[3,'current']])
Z([a,[3,'height: '],[[2,'-'],[[7],[3,'contentHeight']],[1,51]],[3,'px']])
Z([3,'oneDay'])
Z([[7],[3,'dayList']])
Z([3,'*this'])
Z([[9],[[9],[[10],[[6],[[7],[3,'cachedMatchMap']],[[7],[3,'oneDay']]]],[[8],'contentHeight',[[7],[3,'contentHeight']]]],[[8],'toView',[[7],[3,'toView']]]])
Z([3,'oneDaySchedule'])
Z(z[7])
Z([[2,'!'],[[6],[[7],[3,'list']],[3,'length']]])
Z([3,'handleScrollToLower'])
Z([3,'one-day'])
Z([3,'50'])
Z([[7],[3,'toView']])
Z([3,'true'])
Z([a,z[2][1],z[2][2],[3,'px; background-color: #ffffff; padding-bottom: 0;']])
Z([3,'matchMid'])
Z([[2,'?:'],[[7],[3,'isLoaded']],[[7],[3,'fullList']],[[7],[3,'list']]])
Z(z[16])
Z([a,[3,'tua'],[[7],[3,'matchMid']]])
Z([[6],[[7],[3,'matchMap']],[[7],[3,'matchMid']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isLoaded']]],[[2,'!=='],[[6],[[7],[3,'list']],[3,'length']],[[6],[[7],[3,'fullList']],[3,'length']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_16);return __WXML_GLOBAL__.ops_cached.$gwx_16
}
function gz$gwx_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx_17)return __WXML_GLOBAL__.ops_cached.$gwx_17
__WXML_GLOBAL__.ops_cached.$gwx_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[7],[3,'type']],[1,0]])
Z([3,'news_article'])
Z([3,'index'])
Z([3,'newsParam'])
Z([[7],[3,'newsParams']])
Z(z[2])
Z([[6],[[7],[3,'newsParam']],[3,'showimg']])
Z([[6],[[7],[3,'newsParam']],[3,'showtext']])
Z([[6],[[7],[3,'newsParam']],[3,'showvideo']])
Z([[7],[3,'tvpErrStr']])
Z([[2,'!'],[[7],[3,'tvpErrStr']]])
Z([[2,'>'],[[7],[3,'commentTotal']],[1,0]])
Z([[2,'=='],[[7],[3,'type']],[1,1]])
Z([[7],[3,'noNewsStr']])
})(__WXML_GLOBAL__.ops_cached.$gwx_17);return __WXML_GLOBAL__.ops_cached.$gwx_17
}
function gz$gwx_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx_18)return __WXML_GLOBAL__.ops_cached.$gwx_18
__WXML_GLOBAL__.ops_cached.$gwx_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_18);return __WXML_GLOBAL__.ops_cached.$gwx_18
}
function gz$gwx_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx_19)return __WXML_GLOBAL__.ops_cached.$gwx_19
__WXML_GLOBAL__.ops_cached.$gwx_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'!'],[[7],[3,'isVsSchedule']]],[[2,'>'],[[6],[[7],[3,'tabs']],[3,'length']],[1,1]]])
Z([3,'tab'])
Z([[7],[3,'tabs']])
Z([3,'path'])
Z([[6],[[7],[3,'tab']],[3,'subTabs']])
Z([3,'subTab'])
Z(z[4])
Z(z[3])
Z(z[4])
Z([3,'changeSwiper'])
Z([3,'handleTouchStart'])
Z([[7],[3,'curIdx']])
Z([a,[3,'height: '],[[2,'-'],[[7],[3,'contentHeight']],[[2,'?:'],[[7],[3,'curSubTab']],[1,79],[1,38]]],[3,'px']])
Z(z[1])
Z(z[2])
Z(z[3])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'tab']],[3,'path']],[1,'schedule']],[[6],[[7],[3,'schedule']],[3,'isFetched']]])
Z([[6],[[7],[3,'schedule']],[3,'apiMatches']])
Z([3,'handleScrollToLimit'])
Z([3,'handleTouchEnd'])
Z(z[10])
Z([[6],[[7],[3,'schedule']],[3,'dateDesc']])
Z([[6],[[7],[3,'schedule']],[3,'dates']])
Z([1,true])
Z([[6],[[7],[3,'schedule']],[3,'isPostNoMore']])
Z([[6],[[7],[3,'schedule']],[3,'isPreNoMore']])
Z(z[12][2])
Z([[7],[3,'toView']])
Z([3,'content'])
Z([3,'true'])
Z([a,z[12][1],z[12][2],z[12][3]])
Z([[2,'==='],[[6],[[7],[3,'tab']],[3,'path']],[1,'rank']])
Z([[10],[[7],[3,'teamRank']]])
Z([[7],[3,'teamRankTmpl']])
Z([[2,'==='],[[6],[[7],[3,'tab']],[3,'path']],[1,'player']])
Z([[10],[[9],[[9],[[9],[[8],'playerRank',[[7],[3,'playerRank']]],[[8],'curSubTab',[[7],[3,'curSubTab']]]],[[8],'competitionId',[[7],[3,'competitionId']]]],[[8],'pathPrefix',[[2,'+'],[[2,'+'],[1,'playerRank['],[[7],[3,'curSubTab']]],[1,'].list']]]]])
Z([3,'srPlayerRank'])
Z([[10],[[9],[[9],[[8],'playerRank',[[7],[3,'playerRank']]],[[8],'curSubTab',[[6],[[7],[3,'tab']],[3,'path']]]],[[8],'competitionId',[[7],[3,'competitionId']]]]])
Z(z[36])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isVsSchedule']]],[[2,'==='],[[6],[[7],[3,'tabs']],[3,'length']],[1,1]]],[[6],[[7],[3,'schedule']],[3,'isFetched']]])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[10])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z([[7],[3,'contentHeight']])
Z(z[27])
Z([[2,'&&'],[[7],[3,'isVsSchedule']],[[6],[[7],[3,'vsSchedule']],[3,'isFetched']]])
Z([[6],[[7],[3,'vsSchedule']],[3,'apiMatches']])
Z([[6],[[7],[3,'vsSchedule']],[3,'dateDesc']])
Z([[6],[[7],[3,'vsSchedule']],[3,'dates']])
Z(z[49])
Z(z[27])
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
Z([3,'onTouchEnd'])
Z([3,'onTouchStart'])
Z([3,'content'])
Z([[7],[3,'contentStyleStr']])
Z([3,'video'])
Z([[7],[3,'videoList']])
Z([3,'vid'])
Z([3,'onTapCover'])
Z([3,'js-video'])
Z([[6],[[7],[3,'video']],[3,'vid']])
Z([a,[3,'tua'],z[9]])
Z([[6],[[7],[3,'comment']],[3,'isHide']])
Z([[9],[[9],[[9],[[8],'vid',[[7],[3,'vid']]],[[8],'video',[[7],[3,'video']]]],[[8],'nextOne',[[7],[3,'nextOne']]]],[[8],'tvpHeight',[[7],[3,'tvpHeight']]]])
Z([3,'cover'])
Z([[9],[[9],[[8],'vid',[[7],[3,'vid']]],[[8],'video',[[7],[3,'video']]]],[[8],'nextOne',[[7],[3,'nextOne']]]])
Z([3,'detail'])
Z([a,[3,'tvp full-width '],[[7],[3,'tvpClassStr']]])
Z([[7],[3,'tvpStyleStr']])
Z([[7],[3,'tvpErrStr']])
Z([[2,'&&'],[[7],[3,'tvpUrl']],[[2,'!'],[[7],[3,'tvpErrStr']]]])
Z([[6],[[7],[3,'comment']],[3,'animateData']])
Z([3,'noop'])
Z([3,'popup'])
Z([a,[3,'height: '],[[7],[3,'popupHeight']],[3,'px;']])
Z([3,'getMoreComment'])
Z([3,'comment-list'])
Z([[6],[[7],[3,'comment']],[3,'scrollTop']])
Z([a,z[23][1],[[2,'-'],[[7],[3,'popupHeight']],[1,50]],z[23][3]])
Z([3,'0'])
Z([3,'id'])
Z([[6],[[7],[3,'comment']],[3,'commentIds']])
Z([3,'*this'])
Z([[9],[[9],[[8],'targetId',[[6],[[7],[3,'comment']],[3,'targetId']]],[[8],'commentMap',[[6],[[7],[3,'comment']],[3,'commentMap']]]],[[8],'commentItem',[[6],[[6],[[7],[3,'comment']],[3,'commentMap']],[[7],[3,'id']]]]])
Z([3,'comment-item'])
Z([[6],[[7],[3,'reply']],[3,'animateData']])
Z(z[21])
Z(z[22])
Z([a,z[23][1],z[23][2],z[23][3]])
Z([3,'reply-container'])
Z([[6],[[7],[3,'reply']],[3,'scrollTop']])
Z([a,z[23][1],z[27][2],z[23][3]])
Z(z[28])
Z([[8],'commentItem',[[6],[[6],[[7],[3,'comment']],[3,'commentMap']],[[6],[[7],[3,'reply']],[3,'commentId']]]])
Z(z[33])
Z([3,'commentItem'])
Z([[6],[[7],[3,'reply']],[3,'replyList']])
Z(z[29])
Z([[8],'commentItem',[[7],[3,'commentItem']]])
Z(z[33])
Z(z[33])
Z(z[33])
Z([3,'avatar'])
Z([3,'https://mat1.gtimg.com/sports/sports/sport_head_default.png'])
Z([3,'28px'])
Z([[6],[[6],[[7],[3,'commentItem']],[3,'userInfo']],[3,'head']])
Z([3,'border-radius: 50%;'])
Z(z[53])
Z([3,'comment-content'])
Z([[6],[[7],[3,'commentItem']],[3,'replyUser']])
Z([[2,'&&'],[[7],[3,'targetId']],[[6],[[6],[[7],[3,'commentItem']],[3,'children']],[3,'length']]])
Z([[2,'>'],[[6],[[7],[3,'commentItem']],[3,'repnum']],[1,2]])
Z(z[13])
Z(z[15])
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
Z([3,'gameCol1Stat'])
})(__WXML_GLOBAL__.ops_cached.$gwx_23);return __WXML_GLOBAL__.ops_cached.$gwx_23
}
function gz$gwx_24(){
if( __WXML_GLOBAL__.ops_cached.$gwx_24)return __WXML_GLOBAL__.ops_cached.$gwx_24
__WXML_GLOBAL__.ops_cached.$gwx_24=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'gamePlayerStats'])
})(__WXML_GLOBAL__.ops_cached.$gwx_24);return __WXML_GLOBAL__.ops_cached.$gwx_24
}
function gz$gwx_25(){
if( __WXML_GLOBAL__.ops_cached.$gwx_25)return __WXML_GLOBAL__.ops_cached.$gwx_25
__WXML_GLOBAL__.ops_cached.$gwx_25=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'gameTeamEvents'])
Z([3,'idx'])
Z([3,'eventsItem'])
Z([[7],[3,'teamEvents']])
Z(z[1])
Z([[2,'!='],[[6],[[7],[3,'eventsItem']],[3,'eventPeriod']],[1,'mid']])
Z([3,'msd-event'])
Z([[2,'=='],[[6],[[7],[3,'eventsItem']],[3,'side']],[1,'left']])
Z([[2,'!='],[[6],[[7],[3,'eventsItem']],[3,'type']],[1,'换下']])
Z([[2,'=='],[[6],[[7],[3,'eventsItem']],[3,'type']],[1,'换下']])
Z([[2,'=='],[[6],[[7],[3,'eventsItem']],[3,'side']],[1,'right']])
Z(z[8])
Z(z[9])
Z([[2,'=='],[[6],[[7],[3,'eventsItem']],[3,'eventPeriod']],[1,'mid']])
})(__WXML_GLOBAL__.ops_cached.$gwx_25);return __WXML_GLOBAL__.ops_cached.$gwx_25
}
function gz$gwx_26(){
if( __WXML_GLOBAL__.ops_cached.$gwx_26)return __WXML_GLOBAL__.ops_cached.$gwx_26
__WXML_GLOBAL__.ops_cached.$gwx_26=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'gameTeamSquard'])
})(__WXML_GLOBAL__.ops_cached.$gwx_26);return __WXML_GLOBAL__.ops_cached.$gwx_26
}
function gz$gwx_27(){
if( __WXML_GLOBAL__.ops_cached.$gwx_27)return __WXML_GLOBAL__.ops_cached.$gwx_27
__WXML_GLOBAL__.ops_cached.$gwx_27=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'srCBATeamRank'])
Z([[2,'&&'],[[7],[3,'isFetched']],[[2,'||'],[[2,'!'],[[7],[3,'idxArr']]],[[2,'!'],[[6],[[7],[3,'idxArr']],[3,'length']]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_27);return __WXML_GLOBAL__.ops_cached.$gwx_27
}
function gz$gwx_28(){
if( __WXML_GLOBAL__.ops_cached.$gwx_28)return __WXML_GLOBAL__.ops_cached.$gwx_28
__WXML_GLOBAL__.ops_cached.$gwx_28=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'srNBATeamRank'])
Z([[2,'&&'],[[7],[3,'isFetched']],[[2,'||'],[[2,'!'],[[7],[3,'idxArr']]],[[2,'!'],[[6],[[7],[3,'idxArr']],[3,'length']]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_28);return __WXML_GLOBAL__.ops_cached.$gwx_28
}
function gz$gwx_29(){
if( __WXML_GLOBAL__.ops_cached.$gwx_29)return __WXML_GLOBAL__.ops_cached.$gwx_29
__WXML_GLOBAL__.ops_cached.$gwx_29=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'srNFLTeamRank'])
Z([[2,'&&'],[[7],[3,'isFetched']],[[2,'||'],[[2,'!'],[[7],[3,'idxArr']]],[[2,'!'],[[6],[[7],[3,'idxArr']],[3,'length']]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_29);return __WXML_GLOBAL__.ops_cached.$gwx_29
}
function gz$gwx_30(){
if( __WXML_GLOBAL__.ops_cached.$gwx_30)return __WXML_GLOBAL__.ops_cached.$gwx_30
__WXML_GLOBAL__.ops_cached.$gwx_30=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'srPlayerRank'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'playerRank']],[[6],[[7],[3,'playerRank']],[[7],[3,'curSubTab']]]],[[6],[[6],[[7],[3,'playerRank']],[[7],[3,'curSubTab']]],[3,'isFetched']]],[[2,'!'],[[6],[[6],[[6],[[7],[3,'playerRank']],[[7],[3,'curSubTab']]],[3,'list']],[3,'length']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_30);return __WXML_GLOBAL__.ops_cached.$gwx_30
}
function gz$gwx_31(){
if( __WXML_GLOBAL__.ops_cached.$gwx_31)return __WXML_GLOBAL__.ops_cached.$gwx_31
__WXML_GLOBAL__.ops_cached.$gwx_31=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'srSoccerCLTeamRank'])
Z([[2,'&&'],[[7],[3,'isFetched']],[[2,'||'],[[2,'!'],[[7],[3,'idxArr']]],[[2,'!'],[[6],[[7],[3,'idxArr']],[3,'length']]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_31);return __WXML_GLOBAL__.ops_cached.$gwx_31
}
function gz$gwx_32(){
if( __WXML_GLOBAL__.ops_cached.$gwx_32)return __WXML_GLOBAL__.ops_cached.$gwx_32
__WXML_GLOBAL__.ops_cached.$gwx_32=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'srSoccerTeamRank'])
Z([[2,'&&'],[[7],[3,'isFetched']],[[2,'||'],[[2,'!'],[[7],[3,'idxArr']]],[[2,'!'],[[6],[[7],[3,'idxArr']],[3,'length']]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_32);return __WXML_GLOBAL__.ops_cached.$gwx_32
}
__WXML_GLOBAL__.ops_set.$gwx=z;
__WXML_GLOBAL__.ops_init.$gwx=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./comps/GameDetail/GameDetail.wxml','./comps/GameHighlights/GameHighlights.wxml','./comps/GameMax/GameMax.wxml','./comps/GameTeamStat/GameTeamStat.wxml','./comps/MiniItem/MiniItem.wxml','./comps/PrivatePopup/PrivatePopup.wxml','./comps/ScheduleItem/ScheduleItem.wxml','./comps/ScheduleList/ScheduleList.wxml','./comps/TextLive/TextLive.wxml','./comps/TuaImage/TuaImage.wxml','./comps/VipTag/VipTag.wxml','./game.wxml','./pages/allmatch/allmatch.wxml','./pages/calendar/calendar.wxml','./pages/game/game.wxml','/templates/gameCol1Stat.wxml','/templates/gameTeamSquard.wxml','/templates/gameTeamEvents.wxml','/templates/gamePlayerStats.wxml','./pages/index/index.wxml','./pages/news/news.wxml','./pages/player/player.wxml','./pages/searchResult/searchResult.wxml','/templates/srPlayerRank.wxml','/templates/srCBATeamRank.wxml','/templates/srNBATeamRank.wxml','/templates/srNFLTeamRank.wxml','/templates/srSoccerTeamRank.wxml','/templates/srSoccerCLTeamRank.wxml','./pages/team/team.wxml','./pages/video/video.wxml','./pages/webview/webview.wxml','./templates/gameCol1Stat.wxml','./templates/gamePlayerStats.wxml','./templates/gameTeamEvents.wxml','./templates/gameTeamSquard.wxml','./templates/srCBATeamRank.wxml','./templates/srNBATeamRank.wxml','./templates/srNFLTeamRank.wxml','./templates/srPlayerRank.wxml','./templates/srSoccerCLTeamRank.wxml','./templates/srSoccerTeamRank.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx_2()
var xC=_n('view')
_rz(z,xC,'class',0,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,1,e,s,gg)){oD.wxVkey=1
}
var fE=_n('view')
_rz(z,fE,'style',2,e,s,gg)
var cF=_v()
_(fE,cF)
var hG=function(cI,oH,oJ,gg){
var aL=_v()
_(oJ,aL)
if(_oz(z,5,cI,oH,gg)){aL.wxVkey=1
var tM=_mz(z,'view',['bindtap',6,'class',1,'data-idx',2,'data-ispay',3,'data-vid',4,'id',5],[],cI,oH,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,12,cI,oH,gg)){eN.wxVkey=1
}
var bO=_mz(z,'VipTag',['desc',13,'height',1,'icon',2,'ratio',3,'size',4,'style',5,'type',6],[],cI,oH,gg)
_(tM,bO)
eN.wxXCkey=1
_(aL,tM)
}
aL.wxXCkey=1
aL.wxXCkey=3
return oJ
}
cF.wxXCkey=4
_2z(z,3,hG,e,s,gg,cF,'item','index','{{ item.vid }}')
var oP=_v()
_(fE,oP)
var xQ=function(fS,oR,cT,gg){
var oV=_v()
_(cT,oV)
if(_oz(z,22,fS,oR,gg)){oV.wxVkey=1
var cW=_mz(z,'view',['bindtap',23,'class',1,'data-idx',2,'data-ispay',3,'data-vid',4,'id',5],[],fS,oR,gg)
var oX=_v()
_(cW,oX)
if(_oz(z,29,fS,oR,gg)){oX.wxVkey=1
}
var lY=_mz(z,'VipTag',['desc',30,'height',1,'icon',2,'ratio',3,'size',4,'style',5,'type',6],[],fS,oR,gg)
_(cW,lY)
oX.wxXCkey=1
_(oV,cW)
}
oV.wxXCkey=1
oV.wxXCkey=3
return cT
}
oP.wxXCkey=4
_2z(z,20,xQ,e,s,gg,oP,'item','index','{{ item.vid }}')
_(xC,fE)
oD.wxXCkey=1
_(r,xC)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx_4()
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx_5()
var b3=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var o4=_v()
_(b3,o4)
if(_oz(z,2,e,s,gg)){o4.wxVkey=1
var o6=_n('view')
_rz(z,o6,'class',3,e,s,gg)
var f7=_mz(z,'view',['bindtap',4,'class',1,'data-team-id',2],[],e,s,gg)
var c8=_mz(z,'TuaImage',['class',7,'height',1,'imgMode',2,'src',3,'width',4],[],e,s,gg)
_(f7,c8)
_(o6,f7)
var h9=_n('view')
_rz(z,h9,'class',12,e,s,gg)
var o0=_v()
_(h9,o0)
if(_oz(z,13,e,s,gg)){o0.wxVkey=1
}
var cAB=_v()
_(h9,cAB)
if(_oz(z,14,e,s,gg)){cAB.wxVkey=1
}
o0.wxXCkey=1
cAB.wxXCkey=1
_(o6,h9)
var oBB=_mz(z,'view',['bindtap',15,'class',1,'data-team-id',2],[],e,s,gg)
var lCB=_mz(z,'TuaImage',['class',18,'height',1,'imgMode',2,'src',3,'width',4],[],e,s,gg)
_(oBB,lCB)
_(o6,oBB)
_(o4,o6)
}
var x5=_v()
_(b3,x5)
if(_oz(z,23,e,s,gg)){x5.wxVkey=1
var aDB=_n('view')
_rz(z,aDB,'class',24,e,s,gg)
var tEB=_v()
_(aDB,tEB)
if(_oz(z,25,e,s,gg)){tEB.wxVkey=1
}
var eFB=_v()
_(aDB,eFB)
if(_oz(z,26,e,s,gg)){eFB.wxVkey=1
}
tEB.wxXCkey=1
eFB.wxXCkey=1
_(x5,aDB)
}
o4.wxXCkey=1
o4.wxXCkey=3
x5.wxXCkey=1
_(r,b3)
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx_6()
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx_7()
var xIB=_n('view')
_rz(z,xIB,'class',0,e,s,gg)
var fKB=_mz(z,'VipTag',['desc',1,'icon',1,'ratio',2,'style',3,'type',4],[],e,s,gg)
_(xIB,fKB)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,6,e,s,gg)){oJB.wxVkey=1
}
else{oJB.wxVkey=2
var cLB=_n('view')
_rz(z,cLB,'class',7,e,s,gg)
var hMB=_mz(z,'TuaImage',['class',8,'imgMode',1,'src',2],[],e,s,gg)
_(cLB,hMB)
var oNB=_mz(z,'TuaImage',['class',11,'imgMode',1,'src',2],[],e,s,gg)
_(cLB,oNB)
_(oJB,cLB)
}
var cOB=_n('view')
_rz(z,cOB,'class',14,e,s,gg)
var oPB=_v()
_(cOB,oPB)
if(_oz(z,15,e,s,gg)){oPB.wxVkey=1
}
var lQB=_v()
_(cOB,lQB)
if(_oz(z,16,e,s,gg)){lQB.wxVkey=1
}
oPB.wxXCkey=1
lQB.wxXCkey=1
_(xIB,cOB)
oJB.wxXCkey=1
oJB.wxXCkey=3
_(r,xIB)
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx_8()
var tSB=_mz(z,'scroll-view',['bindscrolltolower',0,'bindscrolltoupper',1,'bindtouchend',1,'bindtouchstart',2,'lowerThreshold',3,'scrollIntoView',4,'scrollY',5,'style',6,'upperThreshold',7],[],e,s,gg)
var eTB=_v()
_(tSB,eTB)
if(_oz(z,9,e,s,gg)){eTB.wxVkey=1
}
var oVB=_n('view')
_rz(z,oVB,'style',10,e,s,gg)
var xWB=_v()
_(oVB,xWB)
if(_oz(z,11,e,s,gg)){xWB.wxVkey=1
}
var oXB=_v()
_(oVB,oXB)
var fYB=function(h1B,cZB,o2B,gg){
var o4B=_v()
_(o2B,o4B)
var l5B=function(t7B,a6B,e8B,gg){
var o0B=_mz(z,'ScheduleItem',['class',18,'id',1,'match',2],[],t7B,a6B,gg)
_(e8B,o0B)
return e8B
}
o4B.wxXCkey=4
_2z(z,16,l5B,h1B,cZB,gg,o4B,'match','index','mid')
return o2B
}
oXB.wxXCkey=4
_2z(z,13,fYB,e,s,gg,oXB,'day','index','index')
xWB.wxXCkey=1
_(tSB,oVB)
var bUB=_v()
_(tSB,bUB)
if(_oz(z,21,e,s,gg)){bUB.wxVkey=1
}
eTB.wxXCkey=1
bUB.wxXCkey=1
_(r,tSB)
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx_9()
var oBC=_mz(z,'scroll-view',['bindscroll',0,'bindscrolltolower',1,'bindscrolltoupper',1,'bindtouchend',2,'bindtouchstart',3,'enableBackToTop',4,'lowerThreshold',5,'scrollY',6,'style',7],[],e,s,gg)
var fCC=_v()
_(oBC,fCC)
if(_oz(z,9,e,s,gg)){fCC.wxVkey=1
}
var hEC=_v()
_(oBC,hEC)
var oFC=function(oHC,cGC,lIC,gg){
var tKC=_n('view')
_rz(z,tKC,'class',13,oHC,cGC,gg)
var eLC=_v()
_(tKC,eLC)
if(_oz(z,14,oHC,cGC,gg)){eLC.wxVkey=1
}
var bMC=_v()
_(tKC,bMC)
var oNC=function(oPC,xOC,fQC,gg){
var hSC=_n('view')
_rz(z,hSC,'class',18,oPC,xOC,gg)
var oTC=_v()
_(hSC,oTC)
if(_oz(z,19,oPC,xOC,gg)){oTC.wxVkey=1
}
var cUC=_n('view')
_rz(z,cUC,'class',20,oPC,xOC,gg)
var oVC=_v()
_(cUC,oVC)
if(_oz(z,21,oPC,xOC,gg)){oVC.wxVkey=1
var b1C=_n('view')
_rz(z,b1C,'class',22,oPC,xOC,gg)
var o2C=_v()
_(b1C,o2C)
if(_oz(z,23,oPC,xOC,gg)){o2C.wxVkey=1
}
var x3C=_v()
_(b1C,x3C)
if(_oz(z,24,oPC,xOC,gg)){x3C.wxVkey=1
}
var o4C=_v()
_(b1C,o4C)
if(_oz(z,25,oPC,xOC,gg)){o4C.wxVkey=1
}
o2C.wxXCkey=1
x3C.wxXCkey=1
o4C.wxXCkey=1
_(oVC,b1C)
}
var lWC=_v()
_(cUC,lWC)
if(_oz(z,26,oPC,xOC,gg)){lWC.wxVkey=1
var f5C=_n('view')
_rz(z,f5C,'class',27,oPC,xOC,gg)
var o8C=_mz(z,'TuaImage',['height',28,'imgMode',1,'src',2,'styleStr',3,'width',4],[],oPC,xOC,gg)
_(f5C,o8C)
var c6C=_v()
_(f5C,c6C)
if(_oz(z,33,oPC,xOC,gg)){c6C.wxVkey=1
}
var h7C=_v()
_(f5C,h7C)
if(_oz(z,34,oPC,xOC,gg)){h7C.wxVkey=1
}
c6C.wxXCkey=1
h7C.wxXCkey=1
_(lWC,f5C)
}
var c9C=_n('view')
_rz(z,c9C,'class',35,oPC,xOC,gg)
var o0C=_v()
_(c9C,o0C)
if(_oz(z,36,oPC,xOC,gg)){o0C.wxVkey=1
}
var lAD=_v()
_(c9C,lAD)
if(_oz(z,37,oPC,xOC,gg)){lAD.wxVkey=1
}
o0C.wxXCkey=1
lAD.wxXCkey=1
_(cUC,c9C)
var aXC=_v()
_(cUC,aXC)
if(_oz(z,38,oPC,xOC,gg)){aXC.wxVkey=1
var aBD=_v()
_(aXC,aBD)
var tCD=function(bED,eDD,oFD,gg){
var oHD=_v()
_(oFD,oHD)
if(_oz(z,43,bED,eDD,gg)){oHD.wxVkey=1
}
oHD.wxXCkey=1
return oFD
}
aBD.wxXCkey=2
_2z(z,41,tCD,oPC,xOC,gg,aBD,'image','imageIndex','{{ imageIndex }}')
}
var tYC=_v()
_(cUC,tYC)
if(_oz(z,44,oPC,xOC,gg)){tYC.wxVkey=1
var fID=_n('view')
_rz(z,fID,'class',45,oPC,xOC,gg)
var cJD=_v()
_(fID,cJD)
if(_oz(z,46,oPC,xOC,gg)){cJD.wxVkey=1
var oLD=_mz(z,'TuaImage',['errSrc',47,'height',1,'src',2,'width',3],[],oPC,xOC,gg)
_(cJD,oLD)
}
var hKD=_v()
_(fID,hKD)
if(_oz(z,51,oPC,xOC,gg)){hKD.wxVkey=1
}
cJD.wxXCkey=1
cJD.wxXCkey=3
hKD.wxXCkey=1
_(tYC,fID)
}
var eZC=_v()
_(cUC,eZC)
if(_oz(z,52,oPC,xOC,gg)){eZC.wxVkey=1
}
oVC.wxXCkey=1
lWC.wxXCkey=1
lWC.wxXCkey=3
aXC.wxXCkey=1
tYC.wxXCkey=1
tYC.wxXCkey=3
eZC.wxXCkey=1
_(hSC,cUC)
oTC.wxXCkey=1
_(fQC,hSC)
return fQC
}
bMC.wxXCkey=4
_2z(z,16,oNC,oHC,cGC,gg,bMC,'event','index','{{ event.id }}')
eLC.wxXCkey=1
_(lIC,tKC)
return lIC
}
hEC.wxXCkey=4
_2z(z,11,oFC,e,s,gg,hEC,'eventList','index','{{ index }}')
var cDC=_v()
_(oBC,cDC)
if(_oz(z,53,e,s,gg)){cDC.wxVkey=1
}
fCC.wxXCkey=1
cDC.wxXCkey=1
_(r,oBC)
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx_10()
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx_11()
var lOD=_mz(z,'view',['class',0,'hidden',1,'style',1],[],e,s,gg)
var aPD=_v()
_(lOD,aPD)
if(_oz(z,3,e,s,gg)){aPD.wxVkey=1
}
var tQD=_v()
_(lOD,tQD)
if(_oz(z,4,e,s,gg)){tQD.wxVkey=1
}
aPD.wxXCkey=1
tQD.wxXCkey=1
_(r,lOD)
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx_12()
return r
}
e_[x[11]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx_13()
var oTD=_v()
_(r,oTD)
if(_oz(z,0,e,s,gg)){oTD.wxVkey=1
var xUD=_v()
_(oTD,xUD)
var oVD=function(cXD,fWD,hYD,gg){
var c1D=_v()
_(hYD,c1D)
if(_oz(z,3,cXD,fWD,gg)){c1D.wxVkey=1
}
c1D.wxXCkey=1
return hYD
}
xUD.wxXCkey=2
_2z(z,1,oVD,e,s,gg,xUD,'item','index','text')
}
oTD.wxXCkey=1
return r
}
e_[x[12]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
d_[x[13]]["month"]=function(e,s,r,gg){
var z=gz$gwx_14()
var b=x[13]+':month'
r.wxVkey=b
gg.f=$gdc(f_["./pages/calendar/calendar.wxml"],"",1)
if(p_[b]){_wl(b,x[13]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=function(lK,oJ,aL,gg){
var eN=_v()
_(aL,eN)
var bO=_oz(z,10,lK,oJ,gg)
var oP=_gd(x[13],bO,e_,d_)
if(oP){
var xQ=_1z(z,9,lK,oJ,gg) || {}
var cur_globalf=gg.f
eN.wxXCkey=3
oP(xQ,xQ,eN,gg)
gg.f=cur_globalf
}
else _w(bO,x[13],2,710)
return aL
}
oH.wxXCkey=2
_2z(z,7,cI,fE,oD,gg,oH,'cell','idx','idx')
return cF
}
oB.wxXCkey=2
_2z(z,3,xC,e,s,gg,oB,'cells','idx','idx')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[13]]["cell"]=function(e,s,r,gg){
var z=gz$gwx_14()
var b=x[13]+':cell'
r.wxVkey=b
gg.f=$gdc(f_["./pages/calendar/calendar.wxml"],"",1)
if(p_[b]){_wl(b,x[13]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',12,'class',1,'data-date',2,'data-matchnum',3,'hoverStyle',4],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,17,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m13=function(e,s,r,gg){
var z=gz$gwx_14()
var l3D=_mz(z,'swiper',['bindchange',18,'current',1,'style',2],[],e,s,gg)
var a4D=_v()
_(l3D,a4D)
var t5D=function(b7D,e6D,o8D,gg){
var o0D=_v()
_(o8D,o0D)
var fAE=_oz(z,25,b7D,e6D,gg)
var cBE=_gd(x[13],fAE,e_,d_)
if(cBE){
var hCE=_1z(z,24,b7D,e6D,gg) || {}
var cur_globalf=gg.f
o0D.wxXCkey=3
cBE(hCE,hCE,o0D,gg)
gg.f=cur_globalf
}
else _w(fAE,x[13],6,433)
return o8D
}
a4D.wxXCkey=2
_2z(z,22,t5D,e,s,gg,a4D,'oneMonth','index','month')
_(r,l3D)
return r
}
e_[x[13]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx_15()
var cEE=e_[x[14]].i
_ai(cEE,x[15],e_,x[14],2,2)
_ai(cEE,x[16],e_,x[14],3,2)
_ai(cEE,x[17],e_,x[14],4,2)
_ai(cEE,x[18],e_,x[14],5,2)
var oFE=_v()
_(r,oFE)
if(_oz(z,0,e,s,gg)){oFE.wxVkey=1
var tIE=_n('view')
_rz(z,tIE,'class',1,e,s,gg)
var eJE=_v()
_(tIE,eJE)
if(_oz(z,2,e,s,gg)){eJE.wxVkey=1
var oLE=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var xME=_v()
_(oLE,xME)
if(_oz(z,5,e,s,gg)){xME.wxVkey=1
}
var oNE=_v()
_(oLE,oNE)
if(_oz(z,6,e,s,gg)){oNE.wxVkey=1
}
var fOE=_v()
_(oLE,fOE)
if(_oz(z,7,e,s,gg)){fOE.wxVkey=1
}
xME.wxXCkey=1
oNE.wxXCkey=1
fOE.wxXCkey=1
_(eJE,oLE)
}
var bKE=_v()
_(tIE,bKE)
if(_oz(z,8,e,s,gg)){bKE.wxVkey=1
}
eJE.wxXCkey=1
bKE.wxXCkey=1
_(oFE,tIE)
}
var lGE=_v()
_(r,lGE)
if(_oz(z,9,e,s,gg)){lGE.wxVkey=1
var cPE=_mz(z,'MiniItem',['bind:onTapTeam',10,'gotoParamStr',1,'leftBadge',2,'leftGoal',3,'leftId',4,'leftName',5,'livePeriod',6,'liveTypeText',7,'matchDesc',8,'matchPeriod',9,'matchState',10,'matchStatus',11,'matchType',12,'rightBadge',13,'rightGoal',14,'rightId',15,'rightName',16,'startTimeStamp',17,'title',18],[],e,s,gg)
_(lGE,cPE)
}
var aHE=_v()
_(r,aHE)
if(_oz(z,29,e,s,gg)){aHE.wxVkey=1
var hQE=_v()
_(aHE,hQE)
var oRE=function(oTE,cSE,lUE,gg){
var tWE=_v()
_(lUE,tWE)
if(_oz(z,33,oTE,cSE,gg)){tWE.wxVkey=1
}
tWE.wxXCkey=1
return lUE
}
hQE.wxXCkey=2
_2z(z,31,oRE,e,s,gg,hQE,'tabItem','index','index')
}
var eXE=_n('view')
_rz(z,eXE,'class',34,e,s,gg)
var bYE=_v()
_(eXE,bYE)
if(_oz(z,35,e,s,gg)){bYE.wxVkey=1
var oZE=_mz(z,'TextLive',['gametab',36,'matchInfo',1,'mid',2,'scrollHeight',3,'updateFrequency',4],[],e,s,gg)
_(bYE,oZE)
}
var x1E=_mz(z,'scroll-view',['scrollY',-1,'bindscroll',41,'scrollTop',1,'style',2],[],e,s,gg)
var o2E=_v()
_(x1E,o2E)
if(_oz(z,44,e,s,gg)){o2E.wxVkey=1
var tAF=_v()
_(o2E,tAF)
if(_oz(z,45,e,s,gg)){tAF.wxVkey=1
var eBF=_mz(z,'MiniItem',['bind:onTapTeam',46,'gotoParamStr',1,'leftBadge',2,'leftGoal',3,'leftId',4,'leftName',5,'livePeriod',6,'liveTypeText',7,'matchDesc',8,'matchPeriod',9,'matchState',10,'matchStatus',11,'matchType',12,'rightBadge',13,'rightGoal',14,'rightId',15,'rightName',16,'startTimeStamp',17,'title',18],[],e,s,gg)
_(tAF,eBF)
}
tAF.wxXCkey=1
tAF.wxXCkey=3
}
var f3E=_v()
_(x1E,f3E)
if(_oz(z,65,e,s,gg)){f3E.wxVkey=1
}
var c4E=_v()
_(x1E,c4E)
if(_oz(z,66,e,s,gg)){c4E.wxVkey=1
var bCF=_mz(z,'GameDetail',['matchType',67,'scoreDetail',1,'scoreFirstCol',2],[],e,s,gg)
_(c4E,bCF)
}
var h5E=_v()
_(x1E,h5E)
if(_oz(z,70,e,s,gg)){h5E.wxVkey=1
var oDF=_mz(z,'GameMax',['maxPlayers',71,'teamInfo',1],[],e,s,gg)
_(h5E,oDF)
}
var o6E=_v()
_(x1E,o6E)
if(_oz(z,73,e,s,gg)){o6E.wxVkey=1
var xEF=_v()
_(o6E,xEF)
var oFF=_oz(z,75,e,s,gg)
var fGF=_gd(x[14],oFF,e_,d_)
if(fGF){
var cHF=_1z(z,74,e,s,gg) || {}
var cur_globalf=gg.f
xEF.wxXCkey=3
fGF(cHF,cHF,xEF,gg)
gg.f=cur_globalf
}
else _w(oFF,x[14],11,1647)
}
var c7E=_v()
_(x1E,c7E)
if(_oz(z,76,e,s,gg)){c7E.wxVkey=1
var hIF=_mz(z,'GameTeamStat',['bind:onTapTeam',77,'teamInfo',1,'teamStats',2],[],e,s,gg)
_(c7E,hIF)
}
var o8E=_v()
_(x1E,o8E)
if(_oz(z,80,e,s,gg)){o8E.wxVkey=1
var oJF=_v()
_(o8E,oJF)
var cKF=_oz(z,82,e,s,gg)
var oLF=_gd(x[14],cKF,e_,d_)
if(oLF){
var lMF=_1z(z,81,e,s,gg) || {}
var cur_globalf=gg.f
oJF.wxXCkey=3
oLF(lMF,lMF,oJF,gg)
gg.f=cur_globalf
}
else _w(cKF,x[14],11,1856)
}
var l9E=_v()
_(x1E,l9E)
if(_oz(z,83,e,s,gg)){l9E.wxVkey=1
var aNF=_n('view')
var tOF=_v()
_(aNF,tOF)
var ePF=_oz(z,85,e,s,gg)
var bQF=_gd(x[14],ePF,e_,d_)
if(bQF){
var oRF=_1z(z,84,e,s,gg) || {}
var cur_globalf=gg.f
tOF.wxXCkey=3
bQF(oRF,oRF,tOF,gg)
gg.f=cur_globalf
}
else _w(ePF,x[14],11,2081)
var xSF=_v()
_(aNF,xSF)
var oTF=_oz(z,87,e,s,gg)
var fUF=_gd(x[14],oTF,e_,d_)
if(fUF){
var cVF=_1z(z,86,e,s,gg) || {}
var cur_globalf=gg.f
xSF.wxXCkey=3
fUF(cVF,cVF,xSF,gg)
gg.f=cur_globalf
}
else _w(oTF,x[14],11,2358)
_(l9E,aNF)
}
var a0E=_v()
_(x1E,a0E)
if(_oz(z,88,e,s,gg)){a0E.wxVkey=1
var hWF=_n('view')
var oXF=_v()
_(hWF,oXF)
var cYF=_oz(z,90,e,s,gg)
var oZF=_gd(x[14],cYF,e_,d_)
if(oZF){
var l1F=_1z(z,89,e,s,gg) || {}
var cur_globalf=gg.f
oXF.wxXCkey=3
oZF(l1F,l1F,oXF,gg)
gg.f=cur_globalf
}
else _w(cYF,x[14],11,2627)
var a2F=_v()
_(hWF,a2F)
var t3F=_oz(z,92,e,s,gg)
var e4F=_gd(x[14],t3F,e_,d_)
if(e4F){
var b5F=_1z(z,91,e,s,gg) || {}
var cur_globalf=gg.f
a2F.wxXCkey=3
e4F(b5F,b5F,a2F,gg)
gg.f=cur_globalf
}
else _w(t3F,x[14],11,2904)
_(a0E,hWF)
}
o2E.wxXCkey=1
o2E.wxXCkey=3
f3E.wxXCkey=1
c4E.wxXCkey=1
c4E.wxXCkey=3
h5E.wxXCkey=1
h5E.wxXCkey=3
o6E.wxXCkey=1
c7E.wxXCkey=1
c7E.wxXCkey=3
o8E.wxXCkey=1
l9E.wxXCkey=1
a0E.wxXCkey=1
_(eXE,x1E)
var o6F=_mz(z,'scroll-view',['scrollY',-1,'bindscroll',93,'scrollTop',1,'style',2],[],e,s,gg)
var x7F=_v()
_(o6F,x7F)
if(_oz(z,96,e,s,gg)){x7F.wxVkey=1
var c0F=_n('view')
var hAG=_v()
_(c0F,hAG)
if(_oz(z,97,e,s,gg)){hAG.wxVkey=1
var cCG=_mz(z,'MiniItem',['bind:onTapTeam',98,'gotoParamStr',1,'leftBadge',2,'leftGoal',3,'leftId',4,'leftName',5,'livePeriod',6,'liveTypeText',7,'matchDesc',8,'matchPeriod',9,'matchState',10,'matchStatus',11,'matchType',12,'rightBadge',13,'rightGoal',14,'rightId',15,'rightName',16,'startTimeStamp',17,'title',18],[],e,s,gg)
_(hAG,cCG)
}
var oBG=_v()
_(c0F,oBG)
if(_oz(z,117,e,s,gg)){oBG.wxVkey=1
var oDG=_mz(z,'GameHighlights',['bind:changeVideoTab',118,'bind:playNewVideo',1,'curVid',2,'videoList',3,'videoListContainerWidth',4,'videoListWidth',5,'videoOnPlayIdx',6,'videoTabClass',7],[],e,s,gg)
_(oBG,oDG)
}
hAG.wxXCkey=1
hAG.wxXCkey=3
oBG.wxXCkey=1
oBG.wxXCkey=3
_(x7F,c0F)
}
var o8F=_v()
_(o6F,o8F)
if(_oz(z,126,e,s,gg)){o8F.wxVkey=1
var lEG=_v()
_(o8F,lEG)
var aFG=function(eHG,tGG,bIG,gg){
var xKG=_mz(z,'navigator',['bindtap',131,'data-id',1,'url',2],[],eHG,tGG,gg)
var oLG=_v()
_(xKG,oLG)
if(_oz(z,134,eHG,tGG,gg)){oLG.wxVkey=1
}
oLG.wxXCkey=1
_(bIG,xKG)
return bIG
}
lEG.wxXCkey=2
_2z(z,129,aFG,e,s,gg,lEG,'newsItem','idx','newsId')
}
var f9F=_v()
_(o6F,f9F)
if(_oz(z,135,e,s,gg)){f9F.wxVkey=1
}
x7F.wxXCkey=1
x7F.wxXCkey=3
o8F.wxXCkey=1
f9F.wxXCkey=1
_(eXE,o6F)
var fMG=_mz(z,'scroll-view',['scrollY',-1,'bindscroll',136,'scrollTop',1,'style',2],[],e,s,gg)
var cNG=_v()
_(fMG,cNG)
if(_oz(z,139,e,s,gg)){cNG.wxVkey=1
}
cNG.wxXCkey=1
_(eXE,fMG)
bYE.wxXCkey=1
bYE.wxXCkey=3
_(r,eXE)
var hOG=_v()
_(r,hOG)
var oPG=function(oRG,cQG,lSG,gg){
var tUG=_v()
_(lSG,tUG)
if(_oz(z,143,oRG,cQG,gg)){tUG.wxVkey=1
}
tUG.wxXCkey=1
return lSG
}
hOG.wxXCkey=2
_2z(z,141,oPG,e,s,gg,hOG,'scopeData','index','team')
oFE.wxXCkey=1
lGE.wxXCkey=1
lGE.wxXCkey=3
aHE.wxXCkey=1
cEE.pop()
cEE.pop()
cEE.pop()
cEE.pop()
return r
}
e_[x[14]]={f:m14,j:[],i:[],ti:[x[15],x[16],x[17],x[18]],ic:[]}
d_[x[19]]={}
d_[x[19]]["oneDaySchedule"]=function(e,s,r,gg){
var z=gz$gwx_16()
var b=x[19]+':oneDaySchedule'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/index.wxml"],"",1)
if(p_[b]){_wl(b,x[19]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,9,e,s,gg)){oB.wxVkey=1
}
else{oB.wxVkey=2
var xC=_mz(z,'scroll-view',['bindscrolltolower',10,'class',1,'lowerThreshold',2,'scrollIntoView',3,'scrollY',4,'style',5],[],e,s,gg)
var fE=_v()
_(xC,fE)
var cF=function(oH,hG,cI,gg){
var lK=_mz(z,'ScheduleItem',['id',19,'match',1],[],oH,hG,gg)
_(cI,lK)
return cI
}
fE.wxXCkey=4
_2z(z,17,cF,e,s,gg,fE,'matchMid','index','matchMid')
var oD=_v()
_(xC,oD)
if(_oz(z,21,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m15=function(e,s,r,gg){
var z=gz$gwx_16()
var bWG=_n('PrivatePopup')
_(r,bWG)
var oXG=_mz(z,'swiper',['bindchange',0,'current',1,'style',1],[],e,s,gg)
var xYG=_v()
_(oXG,xYG)
var oZG=function(c2G,f1G,h3G,gg){
var c5G=_v()
_(h3G,c5G)
var o6G=_oz(z,7,c2G,f1G,gg)
var l7G=_gd(x[19],o6G,e_,d_)
if(l7G){
var a8G=_1z(z,6,c2G,f1G,gg) || {}
var cur_globalf=gg.f
c5G.wxXCkey=3
l7G(a8G,a8G,c5G,gg)
gg.f=cur_globalf
}
else _w(o6G,x[19],3,529)
return h3G
}
xYG.wxXCkey=2
_2z(z,4,oZG,e,s,gg,xYG,'oneDay','index','*this')
_(r,oXG)
return r
}
e_[x[19]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[20]]={}
var m16=function(e,s,r,gg){
var z=gz$gwx_17()
var e0G=_v()
_(r,e0G)
if(_oz(z,0,e,s,gg)){e0G.wxVkey=1
var xCH=_n('view')
_rz(z,xCH,'class',1,e,s,gg)
var fEH=_v()
_(xCH,fEH)
var cFH=function(oHH,hGH,cIH,gg){
var lKH=_n('view')
var aLH=_v()
_(lKH,aLH)
if(_oz(z,6,oHH,hGH,gg)){aLH.wxVkey=1
}
var tMH=_v()
_(lKH,tMH)
if(_oz(z,7,oHH,hGH,gg)){tMH.wxVkey=1
}
var eNH=_v()
_(lKH,eNH)
if(_oz(z,8,oHH,hGH,gg)){eNH.wxVkey=1
var bOH=_v()
_(eNH,bOH)
if(_oz(z,9,oHH,hGH,gg)){bOH.wxVkey=1
}
var oPH=_v()
_(eNH,oPH)
if(_oz(z,10,oHH,hGH,gg)){oPH.wxVkey=1
}
bOH.wxXCkey=1
oPH.wxXCkey=1
}
aLH.wxXCkey=1
tMH.wxXCkey=1
eNH.wxXCkey=1
_(cIH,lKH)
return cIH
}
fEH.wxXCkey=2
_2z(z,4,cFH,e,s,gg,fEH,'newsParam','index','index')
var oDH=_v()
_(xCH,oDH)
if(_oz(z,11,e,s,gg)){oDH.wxVkey=1
}
oDH.wxXCkey=1
_(e0G,xCH)
}
var bAH=_v()
_(r,bAH)
if(_oz(z,12,e,s,gg)){bAH.wxVkey=1
}
var oBH=_v()
_(r,oBH)
if(_oz(z,13,e,s,gg)){oBH.wxVkey=1
}
e0G.wxXCkey=1
bAH.wxXCkey=1
oBH.wxXCkey=1
return r
}
e_[x[20]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[21]]={}
var m17=function(e,s,r,gg){
var z=gz$gwx_18()
return r
}
e_[x[21]]={f:m17,j:[],i:[],ti:[],ic:[]}
d_[x[22]]={}
var m18=function(e,s,r,gg){
var z=gz$gwx_19()
var fSH=e_[x[22]].i
_ai(fSH,x[23],e_,x[22],1,1)
_ai(fSH,x[24],e_,x[22],2,2)
_ai(fSH,x[25],e_,x[22],3,2)
_ai(fSH,x[26],e_,x[22],4,2)
_ai(fSH,x[27],e_,x[22],5,2)
_ai(fSH,x[28],e_,x[22],6,2)
var cTH=_v()
_(r,cTH)
if(_oz(z,0,e,s,gg)){cTH.wxVkey=1
var cWH=_v()
_(cTH,cWH)
var oXH=function(aZH,lYH,t1H,gg){
var b3H=_v()
_(t1H,b3H)
if(_oz(z,4,aZH,lYH,gg)){b3H.wxVkey=1
var o4H=_v()
_(b3H,o4H)
var x5H=function(f7H,o6H,c8H,gg){
var o0H=_v()
_(c8H,o0H)
if(_oz(z,8,f7H,o6H,gg)){o0H.wxVkey=1
}
o0H.wxXCkey=1
return c8H
}
o4H.wxXCkey=2
_2z(z,6,x5H,aZH,lYH,gg,o4H,'subTab','index','path')
}
b3H.wxXCkey=1
return t1H
}
cWH.wxXCkey=2
_2z(z,2,oXH,e,s,gg,cWH,'tab','index','path')
var cAI=_mz(z,'swiper',['bindchange',9,'bindtouchstart',1,'current',2,'style',3],[],e,s,gg)
var oBI=_v()
_(cAI,oBI)
var lCI=function(tEI,aDI,eFI,gg){
var oHI=_n('swiper-item')
var xII=_v()
_(oHI,xII)
if(_oz(z,16,tEI,aDI,gg)){xII.wxVkey=1
var oJI=_mz(z,'ScheduleList',['apiMatches',17,'bind:onScrollToLimit',1,'bind:onTouchEnd',2,'bind:onTouchstart',3,'dateDesc',4,'dates',5,'isEnableMore',6,'isPostNoMore',7,'isPreNoMore',8,'scrollHeight',9,'toView',10],[],tEI,aDI,gg)
_(xII,oJI)
}
else{xII.wxVkey=2
var fKI=_mz(z,'scroll-view',['class',28,'scrollY',1,'style',2],[],tEI,aDI,gg)
var cLI=_v()
_(fKI,cLI)
if(_oz(z,31,tEI,aDI,gg)){cLI.wxVkey=1
var oNI=_v()
_(cLI,oNI)
var cOI=_oz(z,33,tEI,aDI,gg)
var oPI=_gd(x[22],cOI,e_,d_)
if(oPI){
var lQI=_1z(z,32,tEI,aDI,gg) || {}
var cur_globalf=gg.f
oNI.wxXCkey=3
oPI(lQI,lQI,oNI,gg)
gg.f=cur_globalf
}
else _w(cOI,x[22],7,1721)
}
var hMI=_v()
_(fKI,hMI)
if(_oz(z,34,tEI,aDI,gg)){hMI.wxVkey=1
var aRI=_v()
_(hMI,aRI)
var tSI=_oz(z,36,tEI,aDI,gg)
var eTI=_gd(x[22],tSI,e_,d_)
if(eTI){
var bUI=_1z(z,35,tEI,aDI,gg) || {}
var cur_globalf=gg.f
aRI.wxXCkey=3
eTI(bUI,bUI,aRI,gg)
gg.f=cur_globalf
}
else _w(tSI,x[22],7,1818)
}
else{hMI.wxVkey=2
var oVI=_v()
_(hMI,oVI)
var xWI=_oz(z,38,tEI,aDI,gg)
var oXI=_gd(x[22],xWI,e_,d_)
if(oXI){
var fYI=_1z(z,37,tEI,aDI,gg) || {}
var cur_globalf=gg.f
oVI.wxXCkey=3
oXI(fYI,fYI,oVI,gg)
gg.f=cur_globalf
}
else _w(xWI,x[22],7,1963)
}
cLI.wxXCkey=1
hMI.wxXCkey=1
_(xII,fKI)
}
xII.wxXCkey=1
xII.wxXCkey=3
_(eFI,oHI)
return eFI
}
oBI.wxXCkey=4
_2z(z,14,lCI,e,s,gg,oBI,'tab','index','path')
_(cTH,cAI)
}
var hUH=_v()
_(r,hUH)
if(_oz(z,39,e,s,gg)){hUH.wxVkey=1
var cZI=_mz(z,'ScheduleList',['apiMatches',40,'bind:onScrollToLimit',1,'bind:onTouchEnd',2,'bind:onTouchstart',3,'dateDesc',4,'dates',5,'isEnableMore',6,'isPostNoMore',7,'isPreNoMore',8,'scrollHeight',9,'toView',10],[],e,s,gg)
_(hUH,cZI)
}
var oVH=_v()
_(r,oVH)
if(_oz(z,51,e,s,gg)){oVH.wxVkey=1
var h1I=_mz(z,'ScheduleList',['apiMatches',52,'dateDesc',1,'dates',2,'scrollHeight',3,'toView',4],[],e,s,gg)
_(oVH,h1I)
}
cTH.wxXCkey=1
cTH.wxXCkey=3
hUH.wxXCkey=1
hUH.wxXCkey=3
oVH.wxXCkey=1
oVH.wxXCkey=3
fSH.pop()
fSH.pop()
fSH.pop()
fSH.pop()
fSH.pop()
fSH.pop()
return r
}
e_[x[22]]={f:m18,j:[],i:[],ti:[x[23],x[24],x[25],x[26],x[27],x[28]],ic:[]}
d_[x[29]]={}
var m19=function(e,s,r,gg){
var z=gz$gwx_20()
return r
}
e_[x[29]]={f:m19,j:[],i:[],ti:[],ic:[]}
d_[x[30]]={}
d_[x[30]]["comment-item"]=function(e,s,r,gg){
var z=gz$gwx_21()
var b=x[30]+':comment-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/video/video.wxml"],"",1)
if(p_[b]){_wl(b,x[30]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',50,e,s,gg)
var xC=_mz(z,'TuaImage',['class',51,'errSrc',1,'height',2,'src',3,'styleStr',4,'width',5],[],e,s,gg)
_(oB,xC)
var oD=_n('view')
_rz(z,oD,'class',57,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,58,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,59,e,s,gg)){cF.wxVkey=1
var hG=_v()
_(cF,hG)
if(_oz(z,60,e,s,gg)){hG.wxVkey=1
}
hG.wxXCkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,oD)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[30]]["cover"]=function(e,s,r,gg){
var z=gz$gwx_21()
var b=x[30]+':cover'
r.wxVkey=b
gg.f=$gdc(f_["./pages/video/video.wxml"],"",1)
if(p_[b]){_wl(b,x[30]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[30]]["detail"]=function(e,s,r,gg){
var z=gz$gwx_21()
var b=x[30]+':detail'
r.wxVkey=b
gg.f=$gdc(f_["./pages/video/video.wxml"],"",1)
if(p_[b]){_wl(b,x[30]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m20=function(e,s,r,gg){
var z=gz$gwx_21()
var o4I=_mz(z,'view',['bindtouchend',0,'bindtouchstart',1,'class',1,'style',2],[],e,s,gg)
var l5I=_v()
_(o4I,l5I)
var a6I=function(e8I,t7I,b9I,gg){
var xAJ=_mz(z,'view',['bindtap',7,'class',1,'data-vid',2,'id',3],[],e8I,t7I,gg)
var oBJ=_v()
_(xAJ,oBJ)
if(_oz(z,11,e8I,t7I,gg)){oBJ.wxVkey=1
var fCJ=_v()
_(oBJ,fCJ)
var cDJ=_oz(z,13,e8I,t7I,gg)
var hEJ=_gd(x[30],cDJ,e_,d_)
if(hEJ){
var oFJ=_1z(z,12,e8I,t7I,gg) || {}
var cur_globalf=gg.f
fCJ.wxXCkey=3
hEJ(oFJ,oFJ,fCJ,gg)
gg.f=cur_globalf
}
else _w(cDJ,x[30],2,306)
}
var cGJ=_v()
_(xAJ,cGJ)
var oHJ=_oz(z,15,e8I,t7I,gg)
var lIJ=_gd(x[30],oHJ,e_,d_)
if(lIJ){
var aJJ=_1z(z,14,e8I,t7I,gg) || {}
var cur_globalf=gg.f
cGJ.wxXCkey=3
lIJ(aJJ,aJJ,cGJ,gg)
gg.f=cur_globalf
}
else _w(oHJ,x[30],2,373)
oBJ.wxXCkey=1
_(b9I,xAJ)
return b9I
}
l5I.wxXCkey=2
_2z(z,5,a6I,e,s,gg,l5I,'video','index','vid')
var tKJ=_mz(z,'view',['class',16,'style',1],[],e,s,gg)
var eLJ=_v()
_(tKJ,eLJ)
if(_oz(z,18,e,s,gg)){eLJ.wxVkey=1
}
var bMJ=_v()
_(tKJ,bMJ)
if(_oz(z,19,e,s,gg)){bMJ.wxVkey=1
}
eLJ.wxXCkey=1
bMJ.wxXCkey=1
_(o4I,tKJ)
_(r,o4I)
var oNJ=_mz(z,'view',['animation',20,'catchtouchmove',1,'class',2,'style',3],[],e,s,gg)
var xOJ=_mz(z,'scroll-view',['scrollY',-1,'bindscrolltolower',24,'class',1,'scrollTop',2,'style',3,'upperThreshold',4],[],e,s,gg)
var oPJ=_v()
_(xOJ,oPJ)
var fQJ=function(hSJ,cRJ,oTJ,gg){
var oVJ=_v()
_(oTJ,oVJ)
var lWJ=_oz(z,33,hSJ,cRJ,gg)
var aXJ=_gd(x[30],lWJ,e_,d_)
if(aXJ){
var tYJ=_1z(z,32,hSJ,cRJ,gg) || {}
var cur_globalf=gg.f
oVJ.wxXCkey=3
aXJ(tYJ,tYJ,oVJ,gg)
gg.f=cur_globalf
}
else _w(lWJ,x[30],4,530)
return oTJ
}
oPJ.wxXCkey=2
_2z(z,30,fQJ,e,s,gg,oPJ,'id','index','*this')
_(oNJ,xOJ)
_(r,oNJ)
var eZJ=_mz(z,'view',['animation',34,'catchtouchmove',1,'class',2,'style',3],[],e,s,gg)
var b1J=_mz(z,'scroll-view',['scrollY',-1,'class',38,'scrollTop',1,'style',2,'upperThreshold',3],[],e,s,gg)
var o2J=_v()
_(b1J,o2J)
var x3J=_oz(z,43,e,s,gg)
var o4J=_gd(x[30],x3J,e_,d_)
if(o4J){
var f5J=_1z(z,42,e,s,gg) || {}
var cur_globalf=gg.f
o2J.wxXCkey=3
o4J(f5J,f5J,o2J,gg)
gg.f=cur_globalf
}
else _w(x3J,x[30],6,443)
var c6J=_v()
_(b1J,c6J)
var h7J=function(c9J,o8J,o0J,gg){
var aBK=_v()
_(o0J,aBK)
var tCK=_oz(z,48,c9J,o8J,gg)
var eDK=_gd(x[30],tCK,e_,d_)
if(eDK){
var bEK=_1z(z,47,c9J,o8J,gg) || {}
var cur_globalf=gg.f
aBK.wxXCkey=3
eDK(bEK,bEK,aBK,gg)
gg.f=cur_globalf
}
else _w(tCK,x[30],6,641)
return o0J
}
c6J.wxXCkey=2
_2z(z,45,h7J,e,s,gg,c6J,'commentItem','index','id')
_(eZJ,b1J)
_(r,eZJ)
return r
}
e_[x[30]]={f:m20,j:[],i:[],ti:[],ic:[]}
d_[x[31]]={}
var m21=function(e,s,r,gg){
var z=gz$gwx_22()
return r
}
e_[x[31]]={f:m21,j:[],i:[],ti:[],ic:[]}
d_[x[32]]={}
d_[x[32]]["gameCol1Stat"]=function(e,s,r,gg){
var z=gz$gwx_23()
var b=x[32]+':gameCol1Stat'
r.wxVkey=b
gg.f=$gdc(f_["./templates/gameCol1Stat.wxml"],"",1)
if(p_[b]){_wl(b,x[32]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m22=function(e,s,r,gg){
var z=gz$gwx_23()
return r
}
e_[x[32]]={f:m22,j:[],i:[],ti:[],ic:[]}
d_[x[33]]={}
d_[x[33]]["gamePlayerStats"]=function(e,s,r,gg){
var z=gz$gwx_24()
var b=x[33]+':gamePlayerStats'
r.wxVkey=b
gg.f=$gdc(f_["./templates/gamePlayerStats.wxml"],"",1)
if(p_[b]){_wl(b,x[33]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m23=function(e,s,r,gg){
var z=gz$gwx_24()
return r
}
e_[x[33]]={f:m23,j:[],i:[],ti:[],ic:[]}
d_[x[34]]={}
d_[x[34]]["gameTeamEvents"]=function(e,s,r,gg){
var z=gz$gwx_25()
var b=x[34]+':gameTeamEvents'
r.wxVkey=b
gg.f=$gdc(f_["./templates/gameTeamEvents.wxml"],"",1)
if(p_[b]){_wl(b,x[34]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
if(_oz(z,5,fE,oD,gg)){oH.wxVkey=1
var oJ=_n('view')
_rz(z,oJ,'class',6,fE,oD,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,7,fE,oD,gg)){lK.wxVkey=1
var tM=_n('view')
var eN=_v()
_(tM,eN)
if(_oz(z,8,fE,oD,gg)){eN.wxVkey=1
}
var bO=_v()
_(tM,bO)
if(_oz(z,9,fE,oD,gg)){bO.wxVkey=1
}
eN.wxXCkey=1
bO.wxXCkey=1
_(lK,tM)
}
var aL=_v()
_(oJ,aL)
if(_oz(z,10,fE,oD,gg)){aL.wxVkey=1
var oP=_n('view')
var xQ=_v()
_(oP,xQ)
if(_oz(z,11,fE,oD,gg)){xQ.wxVkey=1
}
var oR=_v()
_(oP,oR)
if(_oz(z,12,fE,oD,gg)){oR.wxVkey=1
}
xQ.wxXCkey=1
oR.wxXCkey=1
_(aL,oP)
}
lK.wxXCkey=1
aL.wxXCkey=1
_(oH,oJ)
}
var cI=_v()
_(cF,cI)
if(_oz(z,13,fE,oD,gg)){cI.wxVkey=1
}
oH.wxXCkey=1
cI.wxXCkey=1
return cF
}
oB.wxXCkey=2
_2z(z,3,xC,e,s,gg,oB,'eventsItem','idx','idx')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m24=function(e,s,r,gg){
var z=gz$gwx_25()
return r
}
e_[x[34]]={f:m24,j:[],i:[],ti:[],ic:[]}
d_[x[35]]={}
d_[x[35]]["gameTeamSquard"]=function(e,s,r,gg){
var z=gz$gwx_26()
var b=x[35]+':gameTeamSquard'
r.wxVkey=b
gg.f=$gdc(f_["./templates/gameTeamSquard.wxml"],"",1)
if(p_[b]){_wl(b,x[35]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m25=function(e,s,r,gg){
var z=gz$gwx_26()
return r
}
e_[x[35]]={f:m25,j:[],i:[],ti:[],ic:[]}
d_[x[36]]={}
d_[x[36]]["srCBATeamRank"]=function(e,s,r,gg){
var z=gz$gwx_27()
var b=x[36]+':srCBATeamRank'
r.wxVkey=b
gg.f=$gdc(f_["./templates/srCBATeamRank.wxml"],"",1)
if(p_[b]){_wl(b,x[36]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m26=function(e,s,r,gg){
var z=gz$gwx_27()
return r
}
e_[x[36]]={f:m26,j:[],i:[],ti:[],ic:[]}
d_[x[37]]={}
d_[x[37]]["srNBATeamRank"]=function(e,s,r,gg){
var z=gz$gwx_28()
var b=x[37]+':srNBATeamRank'
r.wxVkey=b
gg.f=$gdc(f_["./templates/srNBATeamRank.wxml"],"",1)
if(p_[b]){_wl(b,x[37]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m27=function(e,s,r,gg){
var z=gz$gwx_28()
return r
}
e_[x[37]]={f:m27,j:[],i:[],ti:[],ic:[]}
d_[x[38]]={}
d_[x[38]]["srNFLTeamRank"]=function(e,s,r,gg){
var z=gz$gwx_29()
var b=x[38]+':srNFLTeamRank'
r.wxVkey=b
gg.f=$gdc(f_["./templates/srNFLTeamRank.wxml"],"",1)
if(p_[b]){_wl(b,x[38]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m28=function(e,s,r,gg){
var z=gz$gwx_29()
return r
}
e_[x[38]]={f:m28,j:[],i:[],ti:[],ic:[]}
d_[x[39]]={}
d_[x[39]]["srPlayerRank"]=function(e,s,r,gg){
var z=gz$gwx_30()
var b=x[39]+':srPlayerRank'
r.wxVkey=b
gg.f=$gdc(f_["./templates/srPlayerRank.wxml"],"",1)
if(p_[b]){_wl(b,x[39]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m29=function(e,s,r,gg){
var z=gz$gwx_30()
return r
}
e_[x[39]]={f:m29,j:[],i:[],ti:[],ic:[]}
d_[x[40]]={}
d_[x[40]]["srSoccerCLTeamRank"]=function(e,s,r,gg){
var z=gz$gwx_31()
var b=x[40]+':srSoccerCLTeamRank'
r.wxVkey=b
gg.f=$gdc(f_["./templates/srSoccerCLTeamRank.wxml"],"",1)
if(p_[b]){_wl(b,x[40]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m30=function(e,s,r,gg){
var z=gz$gwx_31()
return r
}
e_[x[40]]={f:m30,j:[],i:[],ti:[],ic:[]}
d_[x[41]]={}
d_[x[41]]["srSoccerTeamRank"]=function(e,s,r,gg){
var z=gz$gwx_32()
var b=x[41]+':srSoccerTeamRank'
r.wxVkey=b
gg.f=$gdc(f_["./templates/srSoccerTeamRank.wxml"],"",1)
if(p_[b]){_wl(b,x[41]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m31=function(e,s,r,gg){
var z=gz$gwx_32()
return r
}
e_[x[41]]={f:m31,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['comps/GameDetail/GameDetail.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['comps/GameDetail/GameDetail.wxml'] = [$gwx, './comps/GameDetail/GameDetail.wxml'];else __wxAppCode__['comps/GameDetail/GameDetail.wxml'] = $gwx( './comps/GameDetail/GameDetail.wxml' );
		__wxAppCode__['comps/GameHighlights/GameHighlights.json'] = {"component":true,"usingComponents":{"VipTag":"/comps/VipTag/VipTag"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['comps/GameHighlights/GameHighlights.wxml'] = [$gwx, './comps/GameHighlights/GameHighlights.wxml'];else __wxAppCode__['comps/GameHighlights/GameHighlights.wxml'] = $gwx( './comps/GameHighlights/GameHighlights.wxml' );
		__wxAppCode__['comps/GameMax/GameMax.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['comps/GameMax/GameMax.wxml'] = [$gwx, './comps/GameMax/GameMax.wxml'];else __wxAppCode__['comps/GameMax/GameMax.wxml'] = $gwx( './comps/GameMax/GameMax.wxml' );
		__wxAppCode__['comps/GameTeamStat/GameTeamStat.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['comps/GameTeamStat/GameTeamStat.wxml'] = [$gwx, './comps/GameTeamStat/GameTeamStat.wxml'];else __wxAppCode__['comps/GameTeamStat/GameTeamStat.wxml'] = $gwx( './comps/GameTeamStat/GameTeamStat.wxml' );
		__wxAppCode__['comps/MiniItem/MiniItem.json'] = {"component":true,"usingComponents":{"TuaImage":"/comps/TuaImage/TuaImage"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['comps/MiniItem/MiniItem.wxml'] = [$gwx, './comps/MiniItem/MiniItem.wxml'];else __wxAppCode__['comps/MiniItem/MiniItem.wxml'] = $gwx( './comps/MiniItem/MiniItem.wxml' );
		__wxAppCode__['comps/PrivatePopup/PrivatePopup.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['comps/PrivatePopup/PrivatePopup.wxml'] = [$gwx, './comps/PrivatePopup/PrivatePopup.wxml'];else __wxAppCode__['comps/PrivatePopup/PrivatePopup.wxml'] = $gwx( './comps/PrivatePopup/PrivatePopup.wxml' );
		__wxAppCode__['comps/ScheduleItem/ScheduleItem.json'] = {"component":true,"usingComponents":{"VipTag":"/comps/VipTag/VipTag","TuaImage":"/comps/TuaImage/TuaImage"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['comps/ScheduleItem/ScheduleItem.wxml'] = [$gwx, './comps/ScheduleItem/ScheduleItem.wxml'];else __wxAppCode__['comps/ScheduleItem/ScheduleItem.wxml'] = $gwx( './comps/ScheduleItem/ScheduleItem.wxml' );
		__wxAppCode__['comps/ScheduleList/ScheduleList.json'] = {"component":true,"usingComponents":{"ScheduleItem":"/comps/ScheduleItem/ScheduleItem"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['comps/ScheduleList/ScheduleList.wxml'] = [$gwx, './comps/ScheduleList/ScheduleList.wxml'];else __wxAppCode__['comps/ScheduleList/ScheduleList.wxml'] = $gwx( './comps/ScheduleList/ScheduleList.wxml' );
		__wxAppCode__['comps/TextLive/TextLive.json'] = {"component":true,"usingComponents":{"TuaImage":"/comps/TuaImage/TuaImage"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['comps/TextLive/TextLive.wxml'] = [$gwx, './comps/TextLive/TextLive.wxml'];else __wxAppCode__['comps/TextLive/TextLive.wxml'] = $gwx( './comps/TextLive/TextLive.wxml' );
		__wxAppCode__['comps/TuaImage/TuaImage.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['comps/TuaImage/TuaImage.wxml'] = [$gwx, './comps/TuaImage/TuaImage.wxml'];else __wxAppCode__['comps/TuaImage/TuaImage.wxml'] = $gwx( './comps/TuaImage/TuaImage.wxml' );
		__wxAppCode__['comps/VipTag/VipTag.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['comps/VipTag/VipTag.wxml'] = [$gwx, './comps/VipTag/VipTag.wxml'];else __wxAppCode__['comps/VipTag/VipTag.wxml'] = $gwx( './comps/VipTag/VipTag.wxml' );
		__wxAppCode__['game.json'] = {"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['game.wxml'] = [$gwx, './game.wxml'];else __wxAppCode__['game.wxml'] = $gwx( './game.wxml' );
		__wxAppCode__['pages/allmatch/allmatch.json'] = {"enablePullDownRefresh":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/allmatch/allmatch.wxml'] = [$gwx, './pages/allmatch/allmatch.wxml'];else __wxAppCode__['pages/allmatch/allmatch.wxml'] = $gwx( './pages/allmatch/allmatch.wxml' );
		__wxAppCode__['pages/calendar/calendar.json'] = {"enablePullDownRefresh":false,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/calendar/calendar.wxml'] = [$gwx, './pages/calendar/calendar.wxml'];else __wxAppCode__['pages/calendar/calendar.wxml'] = $gwx( './pages/calendar/calendar.wxml' );
		__wxAppCode__['pages/game/game.json'] = {"usingComponents":{"GameMax":"/comps/GameMax/GameMax","MiniItem":"/comps/MiniItem/MiniItem","TextLive":"/comps/TextLive/TextLive","GameDetail":"/comps/GameDetail/GameDetail","GameTeamStat":"/comps/GameTeamStat/GameTeamStat","tua-image":"/comps/TuaImage/TuaImage","GameHighlights":"/comps/GameHighlights/GameHighlights"},"enablePullDownRefresh":false};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/game/game.wxml'] = [$gwx, './pages/game/game.wxml'];else __wxAppCode__['pages/game/game.wxml'] = $gwx( './pages/game/game.wxml' );
		__wxAppCode__['pages/index/index.json'] = {"usingComponents":{"ScheduleItem":"/comps/ScheduleItem/ScheduleItem","PrivatePopup":"/comps/PrivatePopup/PrivatePopup"},"enablePullDownRefresh":false};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/index.wxml'] = [$gwx, './pages/index/index.wxml'];else __wxAppCode__['pages/index/index.wxml'] = $gwx( './pages/index/index.wxml' );
		__wxAppCode__['pages/news/news.json'] = {"enablePullDownRefresh":false,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/news/news.wxml'] = [$gwx, './pages/news/news.wxml'];else __wxAppCode__['pages/news/news.wxml'] = $gwx( './pages/news/news.wxml' );
		__wxAppCode__['pages/player/player.json'] = {"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/player/player.wxml'] = [$gwx, './pages/player/player.wxml'];else __wxAppCode__['pages/player/player.wxml'] = $gwx( './pages/player/player.wxml' );
		__wxAppCode__['pages/searchResult/searchResult.json'] = {"usingComponents":{"ScheduleList":"/comps/ScheduleList/ScheduleList"},"enablePullDownRefresh":false};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/searchResult/searchResult.wxml'] = [$gwx, './pages/searchResult/searchResult.wxml'];else __wxAppCode__['pages/searchResult/searchResult.wxml'] = $gwx( './pages/searchResult/searchResult.wxml' );
		__wxAppCode__['pages/team/team.json'] = {"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/team/team.wxml'] = [$gwx, './pages/team/team.wxml'];else __wxAppCode__['pages/team/team.wxml'] = $gwx( './pages/team/team.wxml' );
		__wxAppCode__['pages/video/video.json'] = {"usingComponents":{"TuaImage":"/comps/TuaImage/TuaImage"},"enablePullDownRefresh":false};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video/video.wxml'] = [$gwx, './pages/video/video.wxml'];else __wxAppCode__['pages/video/video.wxml'] = $gwx( './pages/video/video.wxml' );
		__wxAppCode__['pages/webview/webview.json'] = {"enablePullDownRefresh":false,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/webview/webview.wxml'] = [$gwx, './pages/webview/webview.wxml'];else __wxAppCode__['pages/webview/webview.wxml'] = $gwx( './pages/webview/webview.wxml' );
	
	define("@babel/runtime/helpers/Arrayincludes.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
Array.prototype.includes||Object.defineProperty(Array.prototype,"includes",{value:function(r,e){if(null==this)throw new TypeError('"this" is null or not defined');var t=Object(this),n=t.length>>>0;if(0==n)return!1;for(var i,o,a=0|e,u=Math.max(0<=a?a:n-Math.abs(a),0);u<n;){if((i=t[u])===(o=r)||"number"==typeof i&&"number"==typeof o&&isNaN(i)&&isNaN(o))return!0;u++}return!1}}); 
 			}); 
		define("@babel/runtime/helpers/typeof.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
function _typeof(o){return"function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?module.exports=_typeof=function(o){return typeof o}:module.exports=_typeof=function(o){return o&&"function"==typeof Symbol&&o.constructor===Symbol&&o!==Symbol.prototype?"symbol":typeof o},_typeof(o)}module.exports=_typeof; 
 			}); 
		define("chunks/runtime.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../@babel/runtime/helpers/typeof");!function(r){function t(e){for(var t,o,a=e[0],i=e[1],f=e[2],p=0,s=[];p<a.length;p++)o=a[p],Object.prototype.hasOwnProperty.call(u,o)&&u[o]&&s.push(u[o][0]),u[o]=0;for(t in i)Object.prototype.hasOwnProperty.call(i,t)&&(r[t]=i[t]);for(c&&c(e);s.length;)s.shift()();return l.push.apply(l,f||[]),n()}function n(){for(var e,r=0;r<l.length;r++){for(var t=l[r],n=!0,o=1;o<t.length;o++){var i=t[o];0!==u[i]&&(n=!1)}n&&(l.splice(r--,1),e=a(a.s=t[0]))}return e}var o={},u={0:0},l=[];function a(e){if(o[e])return o[e].exports;var t=o[e]={i:e,l:!1,exports:{}};return r[e].call(t.exports,t,t.exports,a),t.l=!0,t.exports}a.m=r,a.c=o,a.d=function(e,r,t){a.o(e,r)||Object.defineProperty(e,r,{enumerable:!0,get:t})},a.r=function(e){"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},a.t=function(r,t){if(1&t&&(r=a(r)),8&t)return r;if(4&t&&"object"==e(r)&&r&&r.__esModule)return r;var n=Object.create(null);if(a.r(n),Object.defineProperty(n,"default",{enumerable:!0,value:r}),2&t&&"string"!=typeof r)for(var o in r)a.d(n,o,function(e){return r[e]}.bind(null,o));return n},a.n=function(e){var r=e&&e.__esModule?function(){return e.default}:function(){return e};return a.d(r,"a",r),r},a.o=function(e,r){return Object.prototype.hasOwnProperty.call(e,r)},a.p="";var i=global.webpackJsonp=global.webpackJsonp||[],f=i.push.bind(i);i.push=t,i=i.slice();for(var p=0;p<i.length;p++)t(i[p]);var c=f;n()}([]); 
 			}); 
		define("chunks/scripts.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../@babel/runtime/helpers/typeof");(global.webpackJsonp=global.webpackJsonp||[]).push([[2],{1:function(e,t,n){var r=i(n(13)),o=i(n(22));function i(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(t,"__esModule",{value:!0});var a=n(262);(0,o.default)(a).forEach((function(e){"default"!==e&&"__esModule"!==e&&(0,r.default)(t,e,{enumerable:!0,get:function(){return a[e]}})}));var u=n(268);(0,o.default)(u).forEach((function(e){"default"!==e&&"__esModule"!==e&&(0,r.default)(t,e,{enumerable:!0,get:function(){return u[e]}})}));var c=n(282);(0,o.default)(c).forEach((function(e){"default"!==e&&"__esModule"!==e&&(0,r.default)(t,e,{enumerable:!0,get:function(){return c[e]}})}));var l=n(293);(0,o.default)(l).forEach((function(e){"default"!==e&&"__esModule"!==e&&(0,r.default)(t,e,{enumerable:!0,get:function(){return l[e]}})}));var s=n(294);(0,o.default)(s).forEach((function(e){"default"!==e&&"__esModule"!==e&&(0,r.default)(t,e,{enumerable:!0,get:function(){return s[e]}})}))},10:function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0}),t.playerUnionApi=t.matchUnionApi=t.textLiveApi=t.commentApi=t.playerApi=t.videoApi=t.matchApi=t.teamApi=t.newsApi=t.feedApi=t.cntvApi=t.initApi=t.kbsApi=t.mApi=void 0;var r,o=new(((r=n(184))&&r.__esModule?r:{default:r}).default);t.mApi=o.getApi(n(247).default),t.kbsApi=o.getApi(n(295).default),t.initApi=o.getApi(n(296).default),t.cntvApi=o.getApi(n(297).default),t.feedApi=o.getApi(n(298).default),t.newsApi=o.getApi(n(299).default),t.teamApi=o.getApi(n(300).default),t.matchApi=o.getApi(n(301).default),t.videoApi=o.getApi(n(302).default),t.playerApi=o.getApi(n(303).default),t.commentApi=o.getApi(n(304).default),t.textLiveApi=o.getApi(n(305).default),t.matchUnionApi=o.getApi(n(306).default),t.playerUnionApi=o.getApi(n(307).default)},145:function(e,t,n){var r=n(319);e.exports=r},146:function(e,t,n){var r=new(n(35)),o=n(211);o.onReport=function(e){a.emit("report",e)};var i=n(324),a={any:function(e){o.push(e)},saveState:function(){console.log("reporter.js","saveState"),a.emit("_save")},restoreState:function(){console.log("reporter.js","restoreState"),a.emit("_restore")},checkState:function(){console.log("reporter.js","checkState"),i.getAll().forEach(o.push),i.del()}};a.reportCache=i,r.assign(a),e.exports=a},147:function(e,t,n){e.exports={APP_NAME:{v4160:"sport.qq.com",v4159:"oddjohn",v4158:"sherrygu",v4157:"sophiachang",v4153:"yidiandian",v4152:"pvp.wx.com",v4151:"pipixia",v4150:"wechat_class",v4149:"x5.qq.com",v4148:"auto.qq.com",v4146:"wuxia.qq.com",v4145:"dnf.qq.com",v4144:"pvp.qq.com",v4143:"ke.qq.com",v4142:"qnreading",v4141:"om",v4140:"wx_reader",v4139:"news",v4138:"video"},APP_PLATFORM:{v4160:"40801",v4159:"3810801",v4158:"3710801",v4157:"3690801",v4153:"3500801",v4152:"3470801",v4151:"3450801",v4150:"3310801",v4149:"3280801",v4148:"3170801",v4146:"3140801",v4145:"3110801",v4144:"3100801",v4143:"260801",v4142:"570801",v4141:"3040801",v4140:"60801",v4139:"20801",v4138:"10801"}}},20:function(e,t,n){var r=i(n(320)),o=i(n(322));function i(e){return e&&e.__esModule?e:{default:e}}e.exports={Promise:r.default,request:o.default.get}},211:function(e,t,n){var r=n(20).request;e.exports=function(e){var t,n=!1,o=[],i=null;function a(e){~e.reportUrl.indexOf("btrace.qq.com")?r(e.reportUrl).then((function(){t.release()})).catch((function(){t.onReport&&t.onReport(e)})):t.onReport&&t.onReport(e),i=setTimeout((function(){t.release()}),3e3)}return t={release:function(e){n&&e&&e!=n||(n=!1,clearTimeout(i),o.length&&a(o.shift()))},push:function(e){n?o.push(e):(n=e,a(e))}}}()},216:function(e,t,n){var r,o,i,a,u,c=n(20).request,l=n(35),s=n(51),f=n(336),d=n(337),p="",h=0,v="",g=0,m=-1,y=1,_=-1,w=0,b="",E="",A=new l;function P(e){c(e,{header:{Cookie:"appuser="+a+"; Lturn="+i}}).then((function(e){console.log("上报成功"),console.log(e)}),(function(t){console.log("上报失败"),console.log(t),e=e+"&appuesr="+a,A.emit("report",{reportUrl:e}),console.log("用message抛出上报事件")}))}function S(e){var t=[];return e.item.forEach((function(e,n){t.push(e)})),t}function T(e){console.log("开始检查trueview贴片状态");for(var t=e.length,n=[],o=0,i=0;i<t;i++)e[i].trueviewTurn=!1,1==e[i].order_id||"FT"==e[i].type?n[i]=0:(x(e[i])&&(e[i].trueviewTurn=!0),n[i]=1,o+=1);r=1==o,console.log("trueviewCheckArr内容是："+n+",trueviewCount值是："+o)}function x(e){if(console.log("开始检查trueview开关"),e.params&&null!=e.params&&""!=e.params){var t=e.params;if(-1!=t.indexOf("richdata=")){var n=t.substr(t.indexOf("richdata=")+9);-1!=n.indexOf("&")&&(n=n.substr(0,n.indexOf("&"))),n=decodeURIComponent(n.replace(/\+/g," ")),console.log("转换出来的richdata参数是："+n);try{var r=JSON.parse(n);if(console.log("转换成json后的对象是："+r),r.plugins&&null!=r.plugins&&r.plugins.trueview&&null!=r.plugins.trueview&&"Y"==r.plugins.trueview)return console.log("trueview开关是打开的Y！"),!0}catch(e){console.log("richdata解析出错！")}}}return!1}function L(e){w=0;for(var t=0;t<e.length;t++)1!=e[t].order_id&&(w+=e[t].duration/1e3);console.log("广告总时长为："+w)}(e.exports=function(e){console.log("ad video onLoad"),console.log(e),console.log("当前rfid:"+b),e.vid&&(p=e.vid),e.live&&(h=e.live),e.chid&&(g=e.chid),e.coverid&&(v=e.coverid),e.pu&&(m=e.pu),e.openid&&(E=e.openid),console.log("openid:"+E),a=String(d(E).substr(0,16)).toUpperCase(),console.log("appuesr:"+a),i=s.get("Lturn"),console.log("Lturn:"+i),i?(i+=1,console.log("Lturn+1:"+i)):(i=Math.floor(1e3*Math.random()),console.log("create Lturn:"+i)),i>999&&(i=0),s.set("Lturn",i,72e5);var t={};return o=(new Date).getTime(),c("https://livew.l.qq.com/livemsg?ty=web&ad_type=WL&pf=H5&lt=wx&pt=0&live="+h+"&pu="+m+"&rfid="+b+"&openid="+E+"&v=TencentPlayerV3.2.19.358&plugin=1.0.0&speed=0&adaptor=2&musictxt=&chid="+g+"&st=0&resp_type=json&_t=1478361546359&rfid=&vid="+p+"&vptag=&url=&refer=&pid=&mbid=&oid=&guid=&coverid="+v,{needlogin:!0,header:{Cookie:"appuser="+a+"; Lturn="+i}}).then((function(e){u=e,e.data.adLoc&&e.data.adLoc.tpid&&(y=e.data.adLoc.tpid),t={t:"0",url:"",vid:p,coverid:v,pf:"H5",vptag:"",pid:"",chid:g,tpid:y};var n=(new Date).getTime()-o;console.log("livew请求完成，进行dp3上报,时间为:"+n),f.reportDp3(2,"WL",n,1,100,0,E,t),o=(new Date).getTime();var r=S(e.data.adList);return console.log("最终adList:"+r),T(r),L(r),r}),(function(e){console.log("livew error，再试一次");var n=(new Date).getTime()-o;return console.log("livew请求失败，进行dp3上报,时间为:"+n),f.reportDp3(2,"WL",n,1,202,0,E,t),o=(new Date).getTime(),c("https://livew.l.qq.com/livemsg?ty=web&ad_type=WL&pf=H5&lt=wx&pt=0&live="+h+"&pu="+m+"&rfid="+b+"&v=TencentPlayerV3.2.19.358&plugin=1.0.0&speed=0&adaptor=2&musictxt=&chid="+g+"&openid="+E+"&st=0&resp_type=json&_t=1478361546359&rfid=&vid="+p+"&vptag=&url=&refer=&pid=&mbid=&oid=&guid=&coverid="+v,{needlogin:!0,header:{Cookie:"appuser="+a+"; Lturn="+i}}).then((function(e){u=e,e.data.adLoc&&e.data.adLoc.tpid&&(y=e.data.adLoc.tpid),t={t:"0",url:"",vid:p,coverid:v,pf:"H5",vptag:"",pid:"",chid:g,tpid:y};var n=(new Date).getTime()-o;console.log("livew重试请求完成，进行dp3上报,时间为:"+n),f.reportDp3(2,"WL",n,1,100,0,E,t),o=(new Date).getTime();var r=S(e.data.adList);return console.log("最终adList:"+r),T(r),L(r),r}),(function(e){var n=(new Date).getTime()-o;return console.log("livew error，订单获取失败，返回空数组，进行dp3上报,时间为:"+n),f.reportDp3(2,"WL",n,1,202,0,E,t),o=(new Date).getTime(),[]}))})).then((function(e){return{adList:e=e.map((function(e,n){return function(){var n=[];if(e.reportUrlOther.reportitem)for(var i=0;i<e.reportUrlOther.reportitem.length;i++)n[i]={url:e.reportUrlOther.reportitem[i].url,time:e.reportUrlOther.reportitem[i].reporttime,isReported:!1};var a=[];if(e.reportUrlSDK.reportitem)for(i=0;i<e.reportUrlSDK.reportitem.length;i++)a[i]={url:e.reportUrlSDK.reportitem[i].url,time:e.reportUrlSDK.reportitem[i].reporttime,isReported:!1};return console.log("当前广告的trueview开关是否打开："+e.trueviewTurn),console.log("当前广告是否符合trueview条件："+r),r?(console.log("allAdDuration:"+w),_=w<=5?0:5):_=-1,console.log("skipable:"+_),{oid:e.order_id,url:e.image[0].url,reportUrl:{url:e.reportUrl,time:e.ReportTime,isReported:!1},reportUrlOther:n,reportUrlSDK:a,skipable:_,duration:e.duration/1e3,allDuration:w,onSkip:function(){console.log("当前广告被跳过了，上报智慧点10237"),f.reportWisdomPoint(10237,e.order_id,e.order_id,"");var n=(new Date).getTime()-o;console.log("当前广告被跳过，进行dp3上报,时间为:"+n),f.reportDp3(4,"WL",n,1,"",0,E,t),o=(new Date).getTime()},onTimeupdate:function(e){},onEnd:function(){var e=(new Date).getTime()-o;console.log("当前广告播放结束，进行dp3上报,时间为:"+e),f.reportDp3(5,"WL",e,1,"",0,E,t),o=(new Date).getTime(),u.data.adLoc&&u.data.adLoc.rfid&&(b=u.data.adLoc.rfid,console.log("rfid赋值成功："+b))},onStart:function(){console.log("当前广告开始播放"+e),console.log("当前广告的oid是："+this.oid);var n=(new Date).getTime()-o;if(console.log("素材加载完成，开始播放，进行dp3上报,时间为:"+n),f.reportDp3(3,"WL",n,1,"",0,E,t),o=(new Date).getTime(),this.reportUrl.url=f.updateUrlParam(this.reportUrl.url,t),this.reportUrl.time>=0&&!this.reportUrl.isReported){this.reportUrl.isReported=!0;try{P(this.reportUrl.url)}catch(e){}}for(var r=0;r<this.reportUrlOther.length;r++)if(this.reportUrlOther[r].url=f.updateUrlParam(this.reportUrlOther[r].url,t),this.reportUrlOther[r].time>=0&&!this.reportUrlOther[r].isReported){this.reportUrlOther[r].isReported=!0;try{f.pingUrl(this.reportUrlOther[r].url)}catch(e){}}for(r=0;r<this.reportUrlSDK.length;r++)if(this.reportUrlSDK[r].url=f.updateUrlParam(this.reportUrlSDK[r].url,t),this.reportUrlSDK[r].time>=0&&!this.reportUrlSDK[r].isReported){this.reportUrlSDK[r].isReported=!0;try{f.pingUrl(this.reportUrlSDK[r].url)}catch(e){}}},onError:function(){var e=(new Date).getTime()-o;console.log("当前广告播放出错，进行dp3上报,时间为:"+e),f.reportDp3(4,"WL",e,1,"",0,E,t),o=(new Date).getTime()},onReportEmpty:function(){console.log("我是空单上报，当前广告的上报地址是："+this.reportUrl.url),this.reportUrl.url=f.updateUrlParam(this.reportUrl.url,t);try{P(this.reportUrl.url)}catch(e){}for(var e=0;e<this.reportUrlOther.length;e++)if(this.reportUrlOther[e].url=f.updateUrlParam(this.reportUrlOther[e].url,t),this.reportUrlOther[e].time>=0&&!this.reportUrlOther[e].isReported){this.reportUrlOther[e].isReported=!0;try{f.pingUrl(this.reportUrlOther[e].url)}catch(e){}}for(e=0;e<this.reportUrlSDK.length;e++)if(this.reportUrlSDK[e].url=f.updateUrlParam(this.reportUrlSDK[e].url,t),this.reportUrlSDK[e].time>=0&&!this.reportUrlSDK[e].isReported){this.reportUrlSDK[e].isReported=!0;try{f.pingUrl(this.reportUrlSDK[e].url)}catch(e){}}}}}}))}})).catch((function(e){return{}}))}).reporter=f.reporter},217:function(e,t,n){var r={};r.ha=function(e){for(var t=[],n=0;n<64;)t[n]=0|4294967296*Math.abs(Math.sin(++n));function r(e,t){return((e>>1)+(t>>1)<<1)+(1&e)+(1&t)}return function(e){for(var n,o,i,a,u=[],c=decodeURIComponent(encodeURI(e)),l=c.length,s=[n=1732584193,o=-271733879,~n,~o],f=0;f<=l;)u[f>>2]|=(c.charCodeAt(f)||128)<<f++%4*8;for(u[e=16*(l+8>>6)+14]=8*l,f=0;f<e;f+=16){for(l=s,a=0;a<64;)l=[i=l[3],r(n=l[1],(i=r(r(l[0],[n&(o=l[2])|~n&i,i&n|~i&o,n^o^i,o^(n|~i)][l=a>>4]),r(t[a],u[[a,5*a+1,3*a+5,7*a][l]%16+f])))<<(l=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21][4*l+a++%4])|i>>>32-l),n,o];for(a=4;a;)s[--a]=r(s[a],l[a])}for(e="";a<32;)e+=(s[a>>3]>>4*(1^7&a++)&15).toString(16);return e}}(),r.stringToHex=function(e){for(var t="",n=new Array("0","1","2","3","4","5","6","7","8","9","a","b","c","d","e","f"),r=0;r<e.length;r++)t+=n[e.charCodeAt(r)>>4]+n[15&e.charCodeAt(r)];return t},r.hexToString=function(e){for(var t="",n="0x"==e.substr(0,2)?2:0;n<e.length;n+=2)t+=String.fromCharCode(parseInt(e.substr(n,2),16));return t},r._Seed="#$#@#*ad",r.tempcalc=function(e,t){for(var n="",r=0;r<e.length;r++)n+=String.fromCharCode(e.charCodeAt(r)^t.charCodeAt(r%4));return n},r.u1=function(e,t){for(var n="",r=t;r<e.length;r+=2)n+=e.charAt(r);return n},r._urlStr="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",r.urlenc=function(e,t,n){for(var o,i,a,u,c,l,s,f="",d=0;d<e.length;)o=e.charCodeAt(d++),i=e.charCodeAt(d++),a=e.charCodeAt(d++),15==d&&(f+="A",f+=t,f+=n),u=o>>2,c=(3&o)<<4|i>>4,l=(15&i)<<2|a>>6,s=63&a,isNaN(i)?l=s=64:isNaN(a)&&(s=64),f=f+r._urlStr.charAt(u)+r._urlStr.charAt(c)+r._urlStr.charAt(l)+r._urlStr.charAt(s);return f},r.$xx=function(e,t,n,o,i){return i=i||parseInt(+new Date/1e3),r.ha(e+t+i+r._Seed+n+"heherand")},r.$xxzb=function(e,t,n,o,i){return i=i||parseInt(+new Date/1e3),r.ha(t+"tmp123"+e+"#$$&c2*KA"+i)},r.$xxf=function(e,t,n,o,i){return i=i||parseInt(+new Date/1e3),r.ha(e+"ques"+i+"*&%$(SD!L}"+t+n)},r.$xxzbf=function(e,t,n,o,i){return i=i||parseInt(+new Date/1e3),r.ha(t+i+"*#016"+e+"zput")},e.exports=r},218:function(e,t,n){e.exports=function(e){e=e||10;var t=parseInt(+new Date)+"";if(t.length===e)return t;if(t.length>e)return t.substring(0,e);for(var n=e-t.length;n>0;)t="0"+t,n--;return t}},219:function(t,n,r){var o=s(r(220)),i=s(r(13)),a=s(r(33)),u=s(r(34)),c="function"==typeof u.default&&"symbol"==e(a.default)?function(t){return e(t)}:function(t){return t&&"function"==typeof u.default&&t.constructor===u.default&&t!==u.default.prototype?"symbol":e(t)},l=function(){function e(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),(0,i.default)(e,r.key,r)}}return function(t,n,r){return n&&e(t.prototype,n),r&&e(t,r),t}}();function s(e){return e&&e.__esModule?e:{default:e}}var f=r(35),d=1;t.exports=function(){function e(t){var n=this;!function(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}(this,e),this.mockUpdate=0,this._urlIndex=0,(0,o.default)(this,{_url:{value:t.url instanceof Array?t.url:[t.url]},_id:{value:d++},_duration:{value:t.duration},_filesize:{value:t.filesize},_charged:{value:t.charged},_preview:{value:t.preview},isad:{value:t.isad}}),(new f).assign(this);var r=null,i=null;this.on("play",(function(){r=setTimeout((function(){n.emit("timeout",1e4)}),1e4),i=setTimeout((function(){n.emit("timeout",2e4)}),2e4)}),!0),this.on("start",(function(){clearTimeout(r),clearTimeout(i)}),!0)}return l(e,[{key:"url",get:function(){return this._url[this._urlIndex]}},{key:"id",get:function(){return this._id}},{key:"duration",get:function(){return this._duration}},{key:"filesize",get:function(){return this._filesize}},{key:"preview",get:function(){return this._preview}},{key:"charged",get:function(){return this._charged}}]),l(e,[{key:"onContentEnd",value:function(){this.emit("end")}},{key:"onContentPlay",value:function(){this.emittedPlay=!0,this.emit("play")}},{key:"onContentPause",value:function(){}},{key:"onContentTimeupdate",value:function(e){this.emittedPlay&&(e&&e.target&&(e=e.detail.currentTime),!this.emittedStart&&((void 0===e?"undefined":c(e))==c(void 0)?this.mockUpdate++>5:e>0)&&(this.emit("start"),this.emittedStart=!0),this.emit.apply(this,["timeupdate",e]))}},{key:"onContentError",value:function(){if(this._url.length>this._urlIndex+1)return this._urlIndex++,void this.emit("change",this.url);this.emit.apply(this,["error"].concat([].slice.call(arguments,0)))}},{key:"onContentSkip",value:function(){this.isad&&this.emit("skip")}}]),e}()},221:function(e,t,n){var r=a(n(220)),o=a(n(13)),i=function(){function e(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),(0,o.default)(e,r.key,r)}}return function(t,n,r){return n&&e(t.prototype,n),r&&e(t,r),t}}();function a(e){return e&&e.__esModule?e:{default:e}}function u(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}var c=n(35),l=n(20).Promise;function s(e){var t=e instanceof Array?e:[].slice.call(arguments,0),n={};return t.forEach((function(e){var t=e.initialize;(0,o.default)(n,e.name,{get:function(){return t},set:function(n){var r=t;t=n,e.onChange&&e.onChange(n,r)}})})),n}e.exports=function(){function e(){for(var t=this,n=arguments.length,o=Array(n),i=0;i<n;i++)o[i]=arguments[i];u(this,e),this.started=l.defer(),(new c).assign(this);var a=this.model=new s([{name:"state",onChange:function(e,n){t.emit("statechange",e,n)},initialize:"loading"},{name:"currentContent",initialize:null}]);(0,r.default)(this,{currentContent:{get:function(){return a.currentContent}},state:{get:function(){return a.state}}}),this.flow=this.createFlow.apply(this,o),this.flow.catch((function(e){t.emit("error",e)})),["End","Play","Pause","Timeupdate","Error","Skip"].forEach((function(e){t["onContent"+e]=function(){for(var n=arguments.length,r=Array(n),o=0;o<n;o++)r[o]=arguments[o];t.emit.apply(t,["content"+e.toLowerCase()].concat(r))},t["on"+e]=function(){console.warn("不建议再使用video.on"+e+"，请使用onContent"+e),this["onContent"+e].apply(this,arguments)}}))}return i(e,[{key:"createFlow",value:function(){}},{key:"start",value:function(){return this.started.resolve(),this}},{key:"stop",value:function(){return this.started.reject(),this.off(),this}}]),e}()},247:function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0});var r=n(3),o=n(1);t.default={prefix:"m",baseUrl:r.APP_SERVER,afterFn:o.showError,commonParams:{from:"miniprogram"},showLoadingFn:wx.showNavigationBarLoading,hideLoadingFn:wx.hideNavigationBarLoading,pathList:[{name:"getConfigData",path:"/config/data",params:{key:"config.miniProgram.statement"}}]}},254:function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0}),t.APP_SERVER="https://app.sports.qq.com/",t.BASE_SERVER="https://matchweb.sports.qq.com/",t.TEST_SERVER="https://prematchweb.sports.qq.com/",t.TEST_APP_SERVER="http://presportsapp.qq.com/",t.RESOURCE_SERVER="https://resource.sports.qq.com/",t.RESOURCE_VIDEO_SERVER="https://app.sports.qq.com/",t.MIN_LOADING_TIME=500,t.WX_PROMISE_ERROR="Cannot read property 'nodeId' of undefined"},255:function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0}),t.period={0:"未开始",1:"进行中",2:"已结束",3:"延期",4:"延期",5:"取消",6:"待定"},t.livePeriod={PRE:"0",IN:"1",END:"2"},t.state={0:"pre-game",1:"in-game",2:"post-game",3:"pre-game-delay",4:"in-game-delay",5:"cancel-game"},t.liveType={NONE:"0",PLAY_BY_PLAY:"1",AUDIO:"2",VIDEO:"3",ALBUM:"4"},t.liveTypeText={0:"",1:"图文直播",2:"语音直播",3:"视频直播",4:"视频集锦"},t.gameType={FOOTBALL:"1",BASKETBALL:"2",OTHER:"3",EVENT:"4"},t.leagueType={nba:"100000",csl:"208",afc:"605",ucl:"5",pl:"8",laliga:"23",seriea:"21",bundesliga:"22",l1:"24",cba:"100008",others:"100002",nfl:"100005",ec:"3",ac:"128",fifawc:"4"}},256:function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0}),t.DEFAULT_TEAM="https://mat1.gtimg.com/sports/sports/sport_team_default.png",t.DEFAULT_AVATAR="https://mat1.gtimg.com/sports/sports/sport_head_default.png",t.basketballColor={1:"#ca1134",2:"#00753d",3:"#37474f",4:"#d1083d",5:"#860038",6:"#1061ac",7:"#0067b3",8:"#04529c",9:"#1a64b7",10:"#cc083c",11:"#00245c",12:"#1a64b7",13:"#fdb827",14:"#cc102c",15:"#05461d",16:"#005183",17:"#1a2f54",18:"#f2862c",19:"#0077bf",20:"#0061ae",21:"#e76120",22:"#ca1134",23:"#4a3f99",24:"#37474f",25:"#0a7ec2",26:"#00275e",27:"#04398f",28:"#d1083d",29:"#1a2f54",30:"#008da8"}},257:function(e,t,n){var r,o=(r=n(16))&&r.__esModule?r:{default:r};Object.defineProperty(t,"__esModule",{value:!0});var i=o.default||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},a={1:{tab:"schedule"},2:{tab:"teamSchedule"},3:{tab:"versus"},4:{tab:"rank"}},u=i({},a,{"4_2":{tab:"goal"},"4_3":{tab:"assist"}}),c=i({},a,{"4_1_1":{tab:"rank"},"4_1_2":{tab:"rank"},"4_2":{tab:"player",subTab:"point"},"4_3":{tab:"player",subTab:"rebound"},"4_4":{tab:"player",subTab:"assist"},"4_5":{tab:"player",subTab:"steal"},"4_6":{tab:"player",subTab:"blocked"}});t.RANK_TABS_TYPE_MAP={20:{path:"player",subTabs:[{path:"point",desc:"得分榜"},{path:"assist",desc:"助攻榜"},{path:"rebound",desc:"篮板榜"},{path:"steal",desc:"抢断榜"},{path:"blocked",desc:"盖帽榜"}],isUseFlex:!0},61:{path:"goal"},62:{path:"assist"}},t.WIDGET_DT_MAP={4:u,5:u,8:u,21:u,22:u,23:u,24:u,208:u,605:u,1e5:c,100008:c},t.COLUMN_ID_TO_SERVICE_TYPE_MAP={1e5:26,1:27,23:28,21:29,24:30,22:31,208:32,100008:33,5:40,605:41},t.TEAM_RANK_MAP={1:{fn:"genNBATeamRank",tmpl:"srNBATeamRank"},10:{fn:"genSoccerTeamRank",tmpl:"srSoccerTeamRank"},11:{fn:"genSoccerCLTeamRank",tmpl:"srSoccerCLTeamRank"},undefined:{fn:"genNFLTeamRank",tmpl:"srNFLTeamRank"}}},261:function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0}),t.DEFAULT_EXPIRE_TIME=t.STORAGE_KEY_PREFIX=t.STORAGE_WHITELIST=void 0;var r=n(6);t.STORAGE_WHITELIST=["newsReadedList"],t.STORAGE_KEY_PREFIX="serverDataStorage-v"+r.version+": ",t.DEFAULT_EXPIRE_TIME=30},262:function(e,t,n){var r,o=(r=n(30))&&r.__esModule?r:{default:r};function i(e){if(Array.isArray(e)){for(var t=0,n=Array(e.length);t<e.length;t++)n[t]=e[t];return n}return(0,o.default)(e)}Object.defineProperty(t,"__esModule",{value:!0}),t.compose=function(){for(var e=arguments.length,t=Array(e),n=0;n<e;n++)t[n]=arguments[n];return 0===t.length?function(e){return e}:1===t.length?t[0]:t.reduce((function(e,t){return function(){return e(t.apply(void 0,arguments))}}))},t.curry=function e(t){var n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];return function(){for(var r=arguments.length,o=Array(r),a=0;a<r;a++)o[a]=arguments[a];return(u=[].concat(i(n),o)).length===t.length?t.apply(void 0,i(u)):e(t,u);var u}},t.negate=function(e){return function(){return!e.apply(void 0,arguments)}}},268:function(e,t,n){var r=l(n(19)),o=l(n(24)),i=l(n(25)),a=l(n(16));Object.defineProperty(t,"__esModule",{value:!0});var u=a.default||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},c=function(e,t){if(Array.isArray(e))return e;if((0,o.default)(Object(e)))return function(e,t){var n=[],r=!0,o=!1,a=void 0;try{for(var u,c=(0,i.default)(e);!(r=(u=c.next()).done)&&(n.push(u.value),!t||n.length!==t);r=!0);}catch(e){o=!0,a=e}finally{try{!r&&c.return&&c.return()}finally{if(o)throw a}}return n}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")};function l(e){return e&&e.__esModule?e:{default:e}}t.showError=function(e){var t=c(e,1)[0],n=t.code,r=t.data,o=t.msg,i={icon:"loading",duration:2e3};return 999===n?wx.showToast(u({},i,{title:"网络异常"})):2===n?wx.showToast(u({},i,{title:"正在重新登录"})):(0!==n&&4!==n||!r)&&(wx.showToast(u({},i,{icon:"none",title:"接口数据异常("+n+")"})),console.log("code: "+n),console.log(r),console.log("msg",o)),{code:n,data:r}},t.fetchDataByStorage=function(e){var t=e.key,n=e.syncParams,o=function(e,t){var n={};for(var r in e)t.indexOf(r)>=0||Object.prototype.hasOwnProperty.call(e,r)&&(n[r]=e[r]);return n}(e,["key","syncParams"]);return getApp().globalConf.storage.load(u({key:t,syncParams:n},o)).catch((function(e){return wx.hideLoading(),wx.showToast({icon:"loading",title:"网络异常",duration:2e3}),r.default.reject(e)})).then((function(e){var t=e.code,n=void 0===t?0:t,o=e.data,i=e.msg,a=void 0===i?"":i;return 0===n&&o?o:r.default.reject({message:a})}))}},282:function(t,n,r){var o=g(r(49)),i=g(r(19)),a=g(r(30)),u=g(r(13)),c=g(r(16)),l=g(r(24)),s=g(r(25)),f=g(r(33)),d=g(r(34));Object.defineProperty(n,"__esModule",{value:!0}),n.formatDate=n.getObjWithoutUndefined=n.setObjByPath=n.getParamStrFromObj=n.getStrFromObjBySeparator=n.getUrlParams=n.decodeUntilEqual=n.promisifyWxApi=n.tryCatch=void 0;var p="function"==typeof d.default&&"symbol"==e(f.default)?function(t){return e(t)}:function(t){return t&&"function"==typeof d.default&&t.constructor===d.default&&t!==d.default.prototype?"symbol":e(t)},h=function(e,t){if(Array.isArray(e))return e;if((0,l.default)(Object(e)))return function(e,t){var n=[],r=!0,o=!1,i=void 0;try{for(var a,u=(0,s.default)(e);!(r=(a=u.next()).done)&&(n.push(a.value),!t||n.length!==t);r=!0);}catch(e){o=!0,i=e}finally{try{!r&&u.return&&u.return()}finally{if(o)throw i}}return n}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},v=c.default||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e};function g(e){return e&&e.__esModule?e:{default:e}}var m=r(3);function y(e){if(Array.isArray(e)){for(var t=0,n=Array(e.length);t<e.length;t++)n[t]=e[t];return n}return(0,a.default)(e)}n.tryCatch=function(e){try{e()}catch(e){if(e.message===m.WX_PROMISE_ERROR)return;throw e}},n.promisifyWxApi=function(e){return function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return new i.default((function(n,r){e(v({fail:r,success:n},t))}))}};var _=n.decodeUntilEqual=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t="";do{t=e,e=decodeURIComponent(t)}while(e!==t);return e},w=(n.getUrlParams=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t={};return e?(e.split("&").map((function(e){var n=e.split("="),r=h(n,2),o=r[0],i=r[1];t[o]=_(i)})),t):t},n.getStrFromObjBySeparator=function e(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"&";return function(){var n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return(0,o.default)(n).map((function(n){var r=h(n,2),o=r[0],i=r[1];return"object"===(void 0===i?"undefined":p(i))?e(t)(i):o+"="+encodeURIComponent(_(i))})).join(t)}});n.getParamStrFromObj=w("&"),n.setObjByPath=function(e,t,n){return(r=n,r.split(".").map((function(e){return e.split(/\[(.*?)\]/).filter((function(e){return e}))})).reduce((function(e,t){return Array.isArray(t)?[].concat(y(e),y(t)):[].concat(y(e),[t])}),[])).reduce((function(n,r,o,i){var a=i.length;return void 0===n[r]&&(n[r]=/\d/.test(r)?[]:{}),o<a-1?n[r]:(n[r]=t,e)}),e);var r},n.getObjWithoutUndefined=function e(t){return(0,o.default)(t).filter((function(e){var t=h(e,2);return t[0],null!=t[1]})).reduce((function(t,n){var r=h(n,2),o=r[0],i=r[1];return v({},t,function(e,t,n){return t in e?(0,u.default)(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}({},o,"object"===(void 0===i?"undefined":p(i))?e(i):i))}),{})},n.formatDate=function(e){var t=e.split(" "),n=h(t,2),r=n[0],o=n[1],i=r.split("-"),a=h(i,3);return a[0],a[1]+"月"+a[2]+"日 "+o.split(":").slice(0,2).join(":")}},293:function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0}),t.getYyyyMMdd=t.getYyyyM=t.getMd=t.getFormatTime=void 0;var r=n(50),o=t.getFormatTime=function(e){return function(t){return(0,r.createKDateInstance)(t).toString(e)}};t.getMd=o("M月d日"),t.getYyyyM=o("yyyy年M月"),t.getYyyyMMdd=o("yyyy-MM-dd")},294:function(e,t,n){var r=u(n(19)),o=u(n(22)),i=u(n(16));Object.defineProperty(t,"__esModule",{value:!0}),t.getWindowWidth=t.getWindowHeight=t.getWindowSize=t.genScheduleOneMatchData=t.getTargetTimeStr=t.getShareAppMessage=t.getValFromEvent=t.navigateToRealPath=void 0;var a=i.default||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e};function u(e){return e&&e.__esModule?e:{default:e}}var c=n(7),l=n(3),s=n(1),f=c.tabBar&&c.tabBar.list?c.tabBar.list.map((function(e){return e.pagePath})):[],d=f[0]||"pages/index/index";t.navigateToRealPath=function(e,t){if(e){var n=(0,o.default)(t).map((function(e){return e+"="+t[e]})).join("&"),r="/"+(0,s.decodeUntilEqual)(e)+"?"+n;wx.navigateTo({url:r})}},t.getValFromEvent=function(e){var t=e.detail,n=e.currentTarget;return a({},t,n.dataset)},t.getShareAppMessage=function(e){var t=e.path,n=void 0===t?"":t,r=e.title,o=void 0===r?"":r,i=e.failFn,u=void 0===i?null:i,c=e.options,l=void 0===c?null:c,p=e.successFn,h=void 0===p?null:p,v=function(e,t){var n={};for(var r in e)t.indexOf(r)>=0||Object.prototype.hasOwnProperty.call(e,r)&&(n[r]=e[r]);return n}(e,["path","title","failFn","options","successFn"]),g=getCurrentPages(),m=g[g.length-1],y=m.__route__,_=m.options,w=n||y,b=l||_,E=-1!==f.indexOf(w),A=E?(0,s.getParamStrFromObj)(a({},b,{__realPath:""})):(0,s.getParamStrFromObj)(a({},b,{__realPath:w})),P=E?"/"+w+"?"+A:"/"+d+"?"+A,S=o||"腾讯体育+";return console.log("share path: "+P),a({path:P,title:S,fail:function(e){var t=e.errMsg;console.log("fail: "+t),u&&u()},success:function(e){var t=e.errMsg;console.log("success: "+t),h&&h()}},v)},t.getTargetTimeStr=function(e){var t=(e=new Date(e.replace(/\-/g,"/"))).getTime(),n=new Date;n.setHours(12),n.setMinutes(0),n.setSeconds(0),n.setMilliseconds(0);var r=t-n,o=["星期日","星期一","星期二","星期三","星期四","星期五","星期六"][e.getDay()],i=e.getMonth()+1+"月"+e.getDate()+"日 "+o;return r>=1296e5||r<-1296e5?n.getFullYear()!=e.getFullYear()?e.getFullYear()+"年 "+i:""+i:r>=432e5?"明天 "+i:r<-432e5?"昨天 "+i:"今天 "+i},t.genScheduleOneMatchData=function(e){var t=e.isPay,n=e.iconType,r=e.liveSource,o=e.matchInfo,i=(o=void 0===o?e:o).mid,a=o.quarter,u=o.liveType,c=o.leftGoal,s=o.leftName,f=o.leftBadge,d=o.rightGoal,p=o.rightName,h=o.rightBadge,v=o.matchDesc,g=o.matchType,m=o.startTime,y=o.livePeriod,_=o.matchPeriod,w=o.quarterTime,b=e.startTimeDesc,E=function(e){var t=e.liveType,n=e.liveSource,r=e.livePeriod,o=e.matchPeriod,i=e.ifHasPlayback,a=e.ifHasHighlights,u="",c="",l="";return 2==+r?1==+i&&1==+a?(u="集锦,回放",c="pb-hl"):1==+a?(u="集锦",c="hl"):1==+i?(u="回放",c="pb"):(u="已结束",c="done"):0==+r?1==+t?(u="图文直播",c="pic"):3==+t?(u="视频直播",c="video"):(u="未开始",c="not-start"):1==+r&&(1!=+o&&2!=+o||(l=e.quarter+" "+e.quarterTime,1==+t?(u="图文直播",c="pic"):3==+t?(u="视频直播",c="video"):(u="",c="none"))),n&&(u=n,c="video"),{sourceText:u,sourceType:c,quarterTimeDesc:l}}({quarter:a,liveType:u,liveSource:r,livePeriod:y,matchPeriod:_,quarterTime:w,ifHasPlayback:e.ifHasPlayback,ifHasHighlights:e.ifHasHighlights}),A=E.sourceText,P=E.sourceType,S=E.quarterTimeDesc;return{mid:i,isPay:t,iconType:n,isInPlay:1==+y,leftGoal:c,leftName:s,leftBadge:f,matchDesc:v,matchType:g,rightGoal:d,rightName:p,rightBadge:h,livePeriod:y,sourceText:A,sourceType:P,startTimeDesc:b||-1!==[3,4,5,6].indexOf(+_)?l.period[_]:m.split(" ")[1].split(":").slice(0,-1).join(":"),quarterTimeDesc:S}};var p=t.getWindowSize=function(){return new r.default((function(e,t){setTimeout((function(){wx.getSystemInfo({success:function(t){var n=t.windowWidth,r=t.windowHeight;console.log("windowWidth: "+n),console.log("windowHeight: "+r),e({width:n,height:r})},fail:t})}),200)}))};t.getWindowHeight=function(){return p().then((function(e){return e.height}))},t.getWindowWidth=function(){return p().then((function(e){return e.width}))}},295:function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0});var r=n(3),o=n(1);t.default={host:r.BASE_SERVER,prefix:"kbs",afterFn:o.showError,commonParams:{from:"miniprogram"},showLoadingFn:wx.showNavigationBarLoading,hideLoadingFn:wx.hideNavigationBarLoading,pathList:[{path:"matchDetail",params:{mid:{isRequired:!0}}}]}},296:function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0});var r=n(1),o=n(3);t.default={host:o.APP_SERVER,prefix:"init",afterFn:r.showError,commonParams:{from:"miniprogram"},showLoadingFn:wx.showNavigationBarLoading,hideLoadingFn:wx.hideNavigationBarLoading,pathList:[{path:"vipConfig",params:{terminal:"mp"}}]}},297:function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0});var r=n(1),o=n(3);t.default={host:o.BASE_SERVER,prefix:"cntv",afterFn:r.showError,commonParams:{from:"miniprogram"},showLoadingFn:wx.showNavigationBarLoading,hideLoadingFn:wx.hideNavigationBarLoading,pathList:[{path:"getChannelIdByMid",params:{mid:{isRequired:!0}}}]}},298:function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0});var r=n(1),o=n(3);t.default={host:o.APP_SERVER,prefix:"feed",afterFn:r.showError,commonParams:{from:"miniprogram"},showLoadingFn:wx.showNavigationBarLoading,hideLoadingFn:wx.hideNavigationBarLoading,pathList:[{path:"index",params:{columnId:4,appvid:"5.9.2"}},{path:"list",params:{columnId:4,ids:{isRequired:!0},appvid:"5.9.2"},isShowLoading:!1}]}},299:function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0});var r=n(1),o=n(3);t.default={host:o.APP_SERVER,prefix:"news",afterFn:r.showError,commonParams:{from:"miniprogram"},showLoadingFn:wx.showNavigationBarLoading,hideLoadingFn:wx.hideNavigationBarLoading,pathList:[{path:"detail",params:{id:{isRequired:!0}}}]}},3:function(e,t,n){var r=i(n(13)),o=i(n(22));function i(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(t,"__esModule",{value:!0});var a=n(254);(0,o.default)(a).forEach((function(e){"default"!==e&&"__esModule"!==e&&(0,r.default)(t,e,{enumerable:!0,get:function(){return a[e]}})}));var u=n(255);(0,o.default)(u).forEach((function(e){"default"!==e&&"__esModule"!==e&&(0,r.default)(t,e,{enumerable:!0,get:function(){return u[e]}})}));var c=n(256);(0,o.default)(c).forEach((function(e){"default"!==e&&"__esModule"!==e&&(0,r.default)(t,e,{enumerable:!0,get:function(){return c[e]}})}));var l=n(257);(0,o.default)(l).forEach((function(e){"default"!==e&&"__esModule"!==e&&(0,r.default)(t,e,{enumerable:!0,get:function(){return l[e]}})}));var s=n(261);(0,o.default)(s).forEach((function(e){"default"!==e&&"__esModule"!==e&&(0,r.default)(t,e,{enumerable:!0,get:function(){return s[e]}})}))},300:function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0});var r=n(1),o=n(3);t.default={prefix:"team",host:o.BASE_SERVER,afterFn:r.showError,commonParams:{from:"miniprogram"},showLoadingFn:wx.showNavigationBarLoading,hideLoadingFn:wx.hideNavigationBarLoading,pathList:[{path:"baseInfo",params:{from:"h5",teamId:{isRequired:!0},competitionId:4}},{path:"matchList",params:{}},{path:"rank",params:{competitionId:{isRequired:!0}}}]}},301:function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0});var r=n(1),o=n(3);t.default={host:o.APP_SERVER,prefix:"match",afterFn:r.showError,commonParams:{from:"miniprogram"},showLoadingFn:wx.showNavigationBarLoading,hideLoadingFn:wx.hideNavigationBarLoading,pathList:[{path:"calendar",params:{month:{isRequired:!0},columnId:0}},{path:"allList",params:{date:{isRequired:!0}}},{path:"hotMatchList",params:{date:{isRequired:!0}}},{path:"columnTabs",params:{columnId:{isRequired:!0}}},{path:"list",params:{date:"",flag:0,columnId:{isRequired:!0}}},{path:"vslist",params:{teamIdsParam:""}}]}},302:function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0});var r=n(1),o=n(3);t.default={prefix:"video",host:o.APP_SERVER,afterFn:r.showError,commonParams:{from:"miniprogram"},showLoadingFn:wx.showNavigationBarLoading,hideLoadingFn:wx.hideNavigationBarLoading,pathList:[{path:"detail",params:{cid:{isRequired:!0},vid:{isRequired:!0}}}]}},303:function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0});var r=n(1),o=n(3);t.default={prefix:"player",host:o.BASE_SERVER,afterFn:r.showError,commonParams:{from:"miniprogram"},showLoadingFn:wx.showNavigationBarLoading,hideLoadingFn:wx.hideNavigationBarLoading,pathList:[{path:"rank",params:{num:25,selects:{isRequired:!0},competitionId:{isRequired:!0}}}]}},304:function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0});var r=n(1),o=n(3);t.default={host:o.APP_SERVER,prefix:"comment",afterFn:r.showError,commonParams:{from:"miniprogram"},showLoadingFn:wx.showNavigationBarLoading,hideLoadingFn:wx.hideNavigationBarLoading,pathList:[{path:"",name:"comment",params:{targetId:{isRequired:!0},pageflag:0,indexscore:0}},{path:"getRep",params:{targetId:{isRequired:!0},commentId:{isRequired:!0}}}]}},305:function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0});var r=n(3),o=n(1);t.default={host:r.BASE_SERVER,prefix:"textLive",afterFn:o.showError,commonParams:{from:"miniprogram"},showLoadingFn:wx.showNavigationBarLoading,hideLoadingFn:wx.hideNavigationBarLoading,pathList:[{path:"index",params:{competitionId:{isRequired:!0},matchId:{isRequired:!0}},isShowLoading:!1},{path:"detail",params:{competitionId:{isRequired:!0},matchId:{isRequired:!0},ids:{isRequired:!0}},isShowLoading:!1}]}},306:function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0});var r=n(1),o=n(3);t.default={prefix:"matchUnion",host:o.BASE_SERVER,afterFn:r.showError,commonParams:{from:"miniprogram"},showLoadingFn:wx.showNavigationBarLoading,hideLoadingFn:wx.hideNavigationBarLoading,pathList:[{path:"cateColumns",params:{}}]}},307:function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0});var r=n(1),o=n(3);t.default={host:o.BASE_SERVER,prefix:"playerUnion",afterFn:r.showError,commonParams:{from:"miniprogram"},showLoadingFn:wx.showNavigationBarLoading,hideLoadingFn:wx.hideNavigationBarLoading,pathList:[{path:"baseInfo",params:{playerId:{isRequired:!0},competitionId:{isRequired:!0}}}]}},319:function(e,t,n){var r=n(146),o=n(325),i=n(345),a=n(147).APP_NAME,u=e.exports=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=t.from,r=void 0===t.autoplay||t.autoplay,u=t.defn||"",c=void 0!==t.noad&&!!t.noad,l="function"==typeof t.getReportParam?t.getReportParam:"function"==typeof t.getLoginData?function(e){t.getLoginData((function(t,n){n.hc_openid=n.openid,delete n.openid,e(t,n)}))}:function(e){return e()},s=e.vid;"string"==typeof e&&(s=e);var f,d=e.cid||"",p=e.sid,h=e.pid;return f=s?o({vid:s,cid:d,from:n,defn:u,noad:c},{getReportParam:function(e){l((function(t,r){r&&(r.appname=a[n]),e(t,r)}))}}):i({sid:p,pid:h,from:n,defn:u,noad:c},{getReportParam:function(e){l((function(t,r){r&&(r.appname=a[n]),e(t,r)}))}}),r&&f.start(),f};u.on=function(e){"report"==e&&(r.off("report"),r.on.apply(r,arguments))},u.release=r.release,u.saveState=r.saveState,u.restoreState=r.restoreState,u.checkState=r.checkState},320:function(t,n,r){(function(o,i){var a,u,c,l=d(r(33)),s=d(r(34)),f="function"==typeof s.default&&"symbol"==e(l.default)?function(t){return e(t)}:function(t){return t&&"function"==typeof s.default&&t.constructor===s.default&&t!==s.default.prototype?"symbol":e(t)};function d(e){return e&&e.__esModule?e:{default:e}}c=function(){function e(e){return"function"==typeof e}var t=Array.isArray?Array.isArray:function(e){return"[object Array]"===Object.prototype.toString.call(e)},n=0,r=void 0,a=function(e,t){p[n]=e,p[n+1]=t,2===(n+=2)&&(r?r(h):_())},u="undefined"!=typeof window?window:void 0,c=u||{},l=c.MutationObserver||c.WebKitMutationObserver,s="undefined"==typeof self&&void 0!==o&&"[object process]"==={}.toString.call(o),d="undefined"!=typeof Uint8ClampedArray&&"undefined"!=typeof importScripts&&"undefined"!=typeof MessageChannel;var p=new Array(1e3);function h(){for(var e=0;e<n;e+=2)(0,p[e])(p[e+1]),p[e]=void 0,p[e+1]=void 0;n=0}var v,g,m,y,_=void 0;function w(e,t){var n=arguments,r=this,o=new this.constructor(A);void 0===o[E]&&F(o);var i,u=r._state;return u?(i=n[u-1],a((function(){return j(u,o,i,r._result)}))):O(r,o,e,t),o}function b(e){if(e&&"object"===(void 0===e?"undefined":f(e))&&e.constructor===this)return e;var t=new this(A);return x(t,e),t}s?_=function(){return o.nextTick(h)}:l?(g=0,m=new l(h),y=document.createTextNode(""),m.observe(y,{characterData:!0}),_=function(){y.data=g=++g%2}):d?((v=new MessageChannel).port1.onmessage=h,_=function(){return v.port2.postMessage(0)}):_=function(){var e=setTimeout;return function(){return e(h,1)}}();var E=Math.random().toString(36).substring(16);function A(){}var P=new U;function S(e){try{return e.then}catch(e){return P.error=e,P}}function T(t,n,r){n.constructor===t.constructor&&r===w&&n.constructor.resolve===b?function(e,t){1===t._state?R(e,t._result):2===t._state?M(e,t._result):O(t,void 0,(function(t){return x(e,t)}),(function(t){return M(e,t)}))}(t,n):r===P?M(t,P.error):void 0===r?R(t,n):e(r)?function(e,t,n){a((function(e){var r=!1,o=function(e,t,n,r){try{e.call(t,n,r)}catch(e){return e}}(n,t,(function(n){r||(r=!0,t!==n?x(e,n):R(e,n))}),(function(t){r||(r=!0,M(e,t))}),e._label);!r&&o&&(r=!0,M(e,o))}),e)}(t,n,r):R(t,n)}function x(e,t){var n;e===t?M(e,new TypeError("You cannot resolve a promise with itself")):"function"==typeof(n=t)||"object"===(void 0===n?"undefined":f(n))&&null!==n?T(e,t,S(t)):R(e,t)}function L(e){e._onerror&&e._onerror(e._result),D(e)}function R(e,t){void 0===e._state&&(e._result=t,e._state=1,0!==e._subscribers.length&&a(D,e))}function M(e,t){void 0===e._state&&(e._state=2,e._result=t,a(L,e))}function O(e,t,n,r){var o=e._subscribers,i=o.length;e._onerror=null,o[i]=t,o[i+1]=n,o[i+2]=r,0===i&&e._state&&a(D,e)}function D(e){var t=e._subscribers,n=e._state;if(0!==t.length){for(var r=void 0,o=void 0,i=e._result,a=0;a<t.length;a+=3)r=t[a],o=t[a+n],r?j(n,r,o,i):o(i);e._subscribers.length=0}}function U(){this.error=null}var q=new U;function j(t,n,r,o){var i=e(r),a=void 0,u=void 0,c=void 0,l=void 0;if(i){if((a=function(e,t){try{return e(t)}catch(e){return q.error=e,q}}(r,o))===q?(l=!0,u=a.error,a=null):c=!0,n===a)return void M(n,new TypeError("A promises callback cannot return that same promise."))}else a=o,c=!0;void 0!==n._state||(i&&c?x(n,a):l?M(n,u):1===t?R(n,a):2===t&&M(n,a))}var k=0;function F(e){e[E]=k++,e._state=void 0,e._result=void 0,e._subscribers=[]}function C(e,n){this._instanceConstructor=e,this.promise=new e(A),this.promise[E]||F(this.promise),t(n)?(this._input=n,this.length=n.length,this._remaining=n.length,this._result=new Array(this.length),0===this.length?R(this.promise,this._result):(this.length=this.length||0,this._enumerate(),0===this._remaining&&R(this.promise,this._result))):M(this.promise,new Error("Array Methods must be provided an Array"))}function I(e){this[E]=k++,this._result=this._state=void 0,this._subscribers=[],A!==e&&("function"!=typeof e&&function(){throw new TypeError("You must pass a resolver function as the first argument to the promise constructor")}(),this instanceof I?function(e,t){try{t((function(t){x(e,t)}),(function(t){M(e,t)}))}catch(t){M(e,t)}}(this,e):function(){throw new TypeError("Failed to construct 'Promise': Please use the 'new' operator, this object constructor cannot be called as a function.")}())}return C.prototype._enumerate=function(){for(var e=this.length,t=this._input,n=0;void 0===this._state&&n<e;n++)this._eachEntry(t[n],n)},C.prototype._eachEntry=function(e,t){var n=this._instanceConstructor,r=n.resolve;if(r===b){var o=S(e);if(o===w&&void 0!==e._state)this._settledAt(e._state,t,e._result);else if("function"!=typeof o)this._remaining--,this._result[t]=e;else if(n===I){var i=new n(A);T(i,e,o),this._willSettleAt(i,t)}else this._willSettleAt(new n((function(t){return t(e)})),t)}else this._willSettleAt(r(e),t)},C.prototype._settledAt=function(e,t,n){var r=this.promise;void 0===r._state&&(this._remaining--,2===e?M(r,n):this._result[t]=n),0===this._remaining&&R(r,this._result)},C.prototype._willSettleAt=function(e,t){var n=this;O(e,void 0,(function(e){return n._settledAt(1,t,e)}),(function(e){return n._settledAt(2,t,e)}))},I.all=function(e){return new C(this,e).promise},I.race=function(e){var n=this;return t(e)?new n((function(t,r){for(var o=e.length,i=0;i<o;i++)n.resolve(e[i]).then(t,r)})):new n((function(e,t){return t(new TypeError("You must pass an array to race."))}))},I.resolve=b,I.reject=function(e){var t=new this(A);return M(t,e),t},I._setScheduler=function(e){r=e},I._setAsap=function(e){a=e},I._asap=a,I.prototype={constructor:I,then:w,catch:function(e){return this.then(null,e)}},I.polyfill=function(){var e=void 0;if(void 0!==i)e=i;else if("undefined"!=typeof self)e=self;else try{e=Function("return this")()}catch(e){throw new Error("polyfill failed because global object is unavailable in this environment")}var t=e.Promise;if(t){var n=null;try{n=Object.prototype.toString.call(t.resolve())}catch(e){}if("[object Promise]"===n&&!t.cast)return}e.Promise=I},I.Promise=I,I.defer=function(){var e={};return e.promise=new I((function(t,n){e.resolve=t,e.reject=n})),e},I},"object"===f(n)&&void 0!==t?t.exports=c():void 0===(u="function"==typeof(a=c)?a.call(n,r,n,t):a)||(t.exports=u)}).call(this,r(187),r(321))},322:function(e,t,n){var r,o=(r=n(19))&&r.__esModule?r:{default:r},i=n(323),a=e.exports={request:function(e){var t;return e.success=(t=(t=e.success)||function(){},function(e){if(e&&200==e.statusCode)try{e.data=i(e.data)}catch(e){}t(e)}),wx.request(e)},get:function(e,t){return t={},new o.default((function(n,r){a.request({url:e,data:t.data||{},header:t.header||{},method:"GET",success:function(e){n(e)},fail:function(e){r(e)},needlogin:t.needlogin})}))}}},323:function(e,t,n){e.exports=function(e){if("string"!=typeof e)return e;e&&(e=e.trim()),e&&/^(data|QZOutputJson)=/.test(e)&&(e=e.replace(/^(data|QZOutputJson)=/,"").replace(/;?$/,""));try{return JSON.parse(e)}catch(e){throw new Error("parse jsonp body failed")}}},324:function(e,t,n){var r,o=(r=n(22))&&r.__esModule?r:{default:r},i=n(51),a=i.get("tvp_report")||{};t.get=function(e){return a[e]},t.set=function(e,t){a[e]=t,i.set("tvp_report",a)},t.del=function(e){e?delete a[e]:a={},i.set("tvp_report",a)},t.getAll=function(){return(0,o.default)(a).map((function(e){return a[e]}))}},325:function(t,n,r){var o=s(r(212)),i=s(r(213)),a=s(r(214)),u=s(r(215)),c=s(r(13)),l=function(){function e(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),(0,c.default)(e,r.key,r)}}return function(t,n,r){return n&&e(t.prototype,n),r&&e(t,r),t}}();function s(e){return e&&e.__esModule?e:{default:e}}function f(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function d(t,n){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!n||"object"!=e(n)&&"function"!=typeof n?t:n}var p=r(20).Promise,h=r(335),v=r(340),g=r(343),m=r(146),y=r(221);r(216).reporter.on("report",(function(e){m.any(e)}));var _=function(t){function n(){return f(this,n),d(this,(n.__proto__||(0,a.default)(n)).apply(this,arguments))}return function(t,n){if("function"!=typeof n&&null!==n)throw new TypeError("Super expression must either be null or a function, not "+e(n));t.prototype=(0,i.default)(n&&n.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),n&&(o.default?(0,o.default)(t,n):t.__proto__=n)}(n,t),l(n,[{key:"createFlow",value:function(e,t){var n=this;t=t||{};var r=e=e||{},o=r.vid,i=r.from,a=r.cid,u=r.defn,c=r.noad;"v4138"!=i&&(u="",c=!1);var l=t.getReportParam,s=new p((function(e){l?l((function(t,n){e(n&&n.hc_openid||"")})):e("")})),f=g({cid:a,vid:o},{getReportParam:l}),d=this.model;console.log("getOpenid start",Date.now());var m=s.then((function(e){return h({vid:o,from:i,cid:a,openid:e,defn:u,noad:c})})).then((function(e){d.state="ready";var t=n.playflow=v(e,n,(function(e){d.currentContent=e.currentContent,n.emit("contentchange",e)}));return f.setPlayFlow(t),f.setVideoInfo(e.videoinfo),t.on("videotimeupdate",(function(){for(var e=arguments.length,t=Array(e),r=0;r<e;r++)t[r]=arguments[r];n.emit.apply(n,["videotimeupdate"].concat(t))})),t.on("videostart",(function(){for(var e=arguments.length,t=Array(e),r=0;r<e;r++)t[r]=arguments[r];n.emit.apply(n,["videostart"].concat(t))})),n.started.promise})).then((function(){return d.state="playing",n.playflow.start()})).then((function(e){d.state="ended"})).catch((function(e){throw d.state="error",n.playflow&&n.playflow.stop(),f.error(e),e}));return this.switchDefn=function(e){return s.then((function(t){return h({vid:o,from:i,cid:a,openid:t,defn:e,noad:!0})})).then((function(e){n.playflow.switchVideo(e)}))},m}},{key:"stop",value:function(){this.model.state="ended",function e(t,n,r){null===t&&(t=Function.prototype);var o=(0,u.default)(t,n);if(void 0===o){var i=(0,a.default)(t);return null===i?void 0:e(i,n,r)}if("value"in o)return o.value;var c=o.get;return void 0!==c?c.call(r):void 0}(n.prototype.__proto__||(0,a.default)(n.prototype),"stop",this).call(this),this.playflow&&this.playflow.stop()}}]),n}(y);t.exports=function(e,t){return new _(e,t)}},335:function(e,t,n){var r=n(20).Promise,o=n(216),i=n(338);e.exports=function(e){var t=(e=e||{}).vid,n=e.cid,a=e.from,u=e.openid,c=e.defn,l=e.noad;return r.all([-1==["v4138"].indexOf(a)||l?r.resolve({}):o({coverid:n,vid:t,live:0,chid:41,pu:1,openid:u||""}),i(t,a,c)]).then((function(e){return{ad:e[0],videoinfo:e[1]}}))}},336:function(e,t,n){var r=n(35),o=(n(51),new r);(e.exports={updateUrlParam:function(e,t){try{var n=function(e){var t=e.indexOf("?"),n=new Object;if(t>=0)for(var r,o=e.substr(t+1).split("&"),i=0;i<o.length;i++)(r=o[i].split("=")).length>1?n[r[0]]=r[1]:n[r[0]]="null";return n}(e),r=e,o=!0;if(-1!=e.indexOf("?")){var i;for(i in r=e.substring(0,e.indexOf("?")),t)n[i]=t[i];for(i in n)o?(o=!1,r+="?"+i+"="+n[i]):r+="&"+i+"="+n[i]}}catch(e){r=""}return r},reportDp3:function(e,t,n,r,o,i,a,u){console.log("开始dp3上报");var c="https://dp3.qq.com/stdlog/?bid=weixin&step="+e+"&merged="+r+"&errorcode="+o+"&trycount="+i+"&openid="+a;c=this.updateUrlParam(c,u);try{this.pingUrl(c)}catch(e){console.log("dp3上报失败")}},reportWisdomPoint:function(e,t,n,r){console.log("开始智慧点上报");var o="https://t.l.qq.com?t=s&actid="+e;o+="&oid="+t+"&mid="+n+"&locid="+r;try{this.pingUrl(o)}catch(e){}},pingUrl:function(e,t,n,r){console.log("ping上报地址："+e);var i=(new Date).getTime();e=this.updateUrlParam(e,{reportTime:i}),o.emit("report",{reportUrl:e}),console.log("用message抛出上报事件")}}).reporter=o},337:function(e,t,n){var r,o=i(n(33));function i(e){return e&&e.__esModule?e:{default:e}}"function"==typeof i(n(34)).default&&o.default,function(o){function i(e,t){var n=(65535&e)+(65535&t);return(e>>16)+(t>>16)+(n>>16)<<16|65535&n}function a(e,t,n,r,o,a){return i((u=i(i(t,e),i(r,a)))<<(c=o)|u>>>32-c,n);var u,c}function u(e,t,n,r,o,i,u){return a(t&n|~t&r,e,t,o,i,u)}function c(e,t,n,r,o,i,u){return a(t&r|n&~r,e,t,o,i,u)}function l(e,t,n,r,o,i,u){return a(t^n^r,e,t,o,i,u)}function s(e,t,n,r,o,i,u){return a(n^(t|~r),e,t,o,i,u)}function f(e,t){var n,r,o,a,f;e[t>>5]|=128<<t%32,e[14+(t+64>>>9<<4)]=t;var d=1732584193,p=-271733879,h=-1732584194,v=271733878;for(n=0;n<e.length;n+=16)r=d,o=p,a=h,f=v,d=u(d,p,h,v,e[n],7,-680876936),v=u(v,d,p,h,e[n+1],12,-389564586),h=u(h,v,d,p,e[n+2],17,606105819),p=u(p,h,v,d,e[n+3],22,-1044525330),d=u(d,p,h,v,e[n+4],7,-176418897),v=u(v,d,p,h,e[n+5],12,1200080426),h=u(h,v,d,p,e[n+6],17,-1473231341),p=u(p,h,v,d,e[n+7],22,-45705983),d=u(d,p,h,v,e[n+8],7,1770035416),v=u(v,d,p,h,e[n+9],12,-1958414417),h=u(h,v,d,p,e[n+10],17,-42063),p=u(p,h,v,d,e[n+11],22,-1990404162),d=u(d,p,h,v,e[n+12],7,1804603682),v=u(v,d,p,h,e[n+13],12,-40341101),h=u(h,v,d,p,e[n+14],17,-1502002290),d=c(d,p=u(p,h,v,d,e[n+15],22,1236535329),h,v,e[n+1],5,-165796510),v=c(v,d,p,h,e[n+6],9,-1069501632),h=c(h,v,d,p,e[n+11],14,643717713),p=c(p,h,v,d,e[n],20,-373897302),d=c(d,p,h,v,e[n+5],5,-701558691),v=c(v,d,p,h,e[n+10],9,38016083),h=c(h,v,d,p,e[n+15],14,-660478335),p=c(p,h,v,d,e[n+4],20,-405537848),d=c(d,p,h,v,e[n+9],5,568446438),v=c(v,d,p,h,e[n+14],9,-1019803690),h=c(h,v,d,p,e[n+3],14,-187363961),p=c(p,h,v,d,e[n+8],20,1163531501),d=c(d,p,h,v,e[n+13],5,-1444681467),v=c(v,d,p,h,e[n+2],9,-51403784),h=c(h,v,d,p,e[n+7],14,1735328473),d=l(d,p=c(p,h,v,d,e[n+12],20,-1926607734),h,v,e[n+5],4,-378558),v=l(v,d,p,h,e[n+8],11,-2022574463),h=l(h,v,d,p,e[n+11],16,1839030562),p=l(p,h,v,d,e[n+14],23,-35309556),d=l(d,p,h,v,e[n+1],4,-1530992060),v=l(v,d,p,h,e[n+4],11,1272893353),h=l(h,v,d,p,e[n+7],16,-155497632),p=l(p,h,v,d,e[n+10],23,-1094730640),d=l(d,p,h,v,e[n+13],4,681279174),v=l(v,d,p,h,e[n],11,-358537222),h=l(h,v,d,p,e[n+3],16,-722521979),p=l(p,h,v,d,e[n+6],23,76029189),d=l(d,p,h,v,e[n+9],4,-640364487),v=l(v,d,p,h,e[n+12],11,-421815835),h=l(h,v,d,p,e[n+15],16,530742520),d=s(d,p=l(p,h,v,d,e[n+2],23,-995338651),h,v,e[n],6,-198630844),v=s(v,d,p,h,e[n+7],10,1126891415),h=s(h,v,d,p,e[n+14],15,-1416354905),p=s(p,h,v,d,e[n+5],21,-57434055),d=s(d,p,h,v,e[n+12],6,1700485571),v=s(v,d,p,h,e[n+3],10,-1894986606),h=s(h,v,d,p,e[n+10],15,-1051523),p=s(p,h,v,d,e[n+1],21,-2054922799),d=s(d,p,h,v,e[n+8],6,1873313359),v=s(v,d,p,h,e[n+15],10,-30611744),h=s(h,v,d,p,e[n+6],15,-1560198380),p=s(p,h,v,d,e[n+13],21,1309151649),d=s(d,p,h,v,e[n+4],6,-145523070),v=s(v,d,p,h,e[n+11],10,-1120210379),h=s(h,v,d,p,e[n+2],15,718787259),p=s(p,h,v,d,e[n+9],21,-343485551),d=i(d,r),p=i(p,o),h=i(h,a),v=i(v,f);return[d,p,h,v]}function d(e){var t,n="",r=32*e.length;for(t=0;t<r;t+=8)n+=String.fromCharCode(e[t>>5]>>>t%32&255);return n}function p(e){var t,n=[];for(n[(e.length>>2)-1]=void 0,t=0;t<n.length;t+=1)n[t]=0;var r=8*e.length;for(t=0;t<r;t+=8)n[t>>5]|=(255&e.charCodeAt(t/8))<<t%32;return n}function h(e){var t,n,r="";for(n=0;n<e.length;n+=1)t=e.charCodeAt(n),r+="0123456789abcdef".charAt(t>>>4&15)+"0123456789abcdef".charAt(15&t);return r}function v(e){return unescape(encodeURIComponent(e))}function g(e){return function(e){return d(f(p(e),8*e.length))}(v(e))}function m(e,t){return function(e,t){var n,r,o=p(e),i=[],a=[];for(i[15]=a[15]=void 0,o.length>16&&(o=f(o,8*e.length)),n=0;n<16;n+=1)i[n]=909522486^o[n],a[n]=1549556828^o[n];return r=f(i.concat(p(t)),512+8*t.length),d(f(a.concat(r),640))}(v(e),v(t))}function y(e,t,n){return t?n?m(t,e):h(m(t,e)):n?g(e):h(g(e))}void 0===(r=function(){return y}.call(t,n,t,e))||(e.exports=r)}()},338:function(e,t,n){var r,o=n(339),i=n(20).request,a=n(217),u=n(218),c=n(20).Promise,l=wx.getSystemInfoSync().system.match(/android/i),s="devtools"!=wx.getSystemInfoSync().platform&&!l,f=n(147).APP_PLATFORM;function d(e,t,n){r=t,n=n||"auto";var l=u(),d=a["v4138"==t?"$xx":"$xxf"](f[t],e,r,1,l),p="";d&&(p="encver="+("v4138"==t?2:300)+"&_qv_rmtv2="+d),console.log("getinfo waiting");var h="";return console.log("player.js fetch start",Date.now()),new c((function(e,t){wx.getNetworkType({success:function(t){h={"4g":4,"3g":3,"2g":2,wifi:1}[t&&t.networkType]||0,e()}})})).then((function(){return i("https://h5vv.video.qq.com/getinfo?"+p+"&defn="+n+"&platform="+f[t]+"&otype=json&sdtfrom="+t+"&_rnd="+l+"&appVer=7&"+(s?"dtype=3&":"")+"vid="+e+"&newnettype="+h,{needlogin:!0})})).catch((function(){return i("https://bkvv.video.qq.com/getinfo?"+p+"&defn="+n+"&platform="+f[t]+"&otype=json&sdtfrom="+t+"&_rnd="+l+"&appVer=7&"+(s?"dtype=3&":"")+"vid="+e+"&newnettype="+h,{needlogin:!0})})).catch((function(){var e=new Error(o[444]);throw e.em=444,e.code="G.444",e})).then((function(e){return e=e.data,console.log("getinfo result:",e),e}))}e.exports=function(){return d.apply(this,arguments).then((function(e){if(e.em){var t=new Error(o[e.em]);throw t.em=e.em,t.code="G."+e.em,t}return e})).then((function(e){var t=e.vl.vi[0],n={duration:+t.td,dltype:e.dltype,fmid:e.fl.fi.filter((function(e){return+e.sl}))[0].id,filesize:e.fl.fi.filter((function(e){return+e.sl}))[0].fs,preview:e.preview,charge:t.ch,raw:e};return t.ch<1&&(n.preview=e.preview,n.charged=t.ch),3==e.dltype?(n.url=t.ul.ui.map((function(e){return e.hls.pt?e.url+e.hls.pt+"?platform="+f[r]+"&sdtfrom="+r:""})),n.url=n.url.filter((function(e){return e}))):n.url=t.ul.ui.map((function(e){return e.url+t.fn+"?vkey="+t.fvkey+"&br="+t.br+"&fmt=auto&level="+t.level+"&platform="+f[r]+"&sdtfrom="+r})),n}))}},339:function(e,t,n){var r={};r[10001]=r[50]=r[68]=r[71]=r[73]=r[74]=r[76]=r[77]=r[445]=r[444]="啊哦，没能找到你要的节目信息~",r[51]=r[52]=r[64]=r[61]=r[62]=r[63]=r[65]=r[66]=r[69]=r[81]=r[82]=r[84]=r[86]=r[94]="啊哦，本来在这儿的视频不见了~",r[80]=r[83]="啊哦，版权原因，该视频暂时无法播放~",e.exports=r},340:function(e,t,n){var r,o=(r=n(22))&&r.__esModule?r:{default:r},i=n(20).Promise,a=n(35),u=n(219);e.exports=function(e,t,n){var r={time:0,duration:0,skipable:!1},c={},l={},s=[],f=i.defer(),d=f.promise,p=new a,h=null,v=function(e){console.log("contentchange:",e,l);var t={currentContent:e=e||h,preloadContents:s.filter((function(t){return!l[t.id]&&t!=e})),getinforaw:m.raw};e&&e.isad&&(t.progress=r),h=e,n(t)},g=e.ad,m=e.videoinfo,y=!1;(g.adList||[]).forEach((function(e){var t=e(),n=new u({url:t.url,duration:t.duration,isad:!0}),o=new i((function(e){y||(n.on("end",(function(){e(),t.onEnd()}),!0),n.on("error",(function(){e(),t.onError()}),!0),n.on("timeout",(function(){e(),t.onError()}),!0),n.on("skip",(function(){y=!0,e(),t.onSkip()}),!0),n.on("start",(function(){p.emit("adplaying",n),t.onStart()}),!0),n.on("timeupdate",(function(e){t.onTimeupdate(e)}),!0),p.on("_terminate",(function(){e()})))})).then((function(e){return l[n.id]=!0,e}));c[n.id]=n,s.push(n),r.duration+=t.duration,r.skipable=t.skipable,d=d.then((function(){return console.info("playflow: ad."+t.url),"1"==t.oid?(console.log("这是一个空单，往下走"),void t.onReportEmpty()):(v(n),o.then((function(e){r.time+=n.duration})))}))}));var _=new u({url:m.url,duration:m.duration,filesize:m.filesize,isad:!1,preview:m.preview,charged:m.charged});c[_.id]=_,s.unshift(_);var w=new i((function(e,t){var n=!1;function r(r){!n&&r.on("start",(function(){p.emit("videoplaying",r),n=!0}),!0),r.on("start",(function(){p.emit("videostart",r)})),r.on("play",(function(){p.emit("videoplay",r)})),r.on("pause",(function(){p.emit("videopause",r)})),r.on("timeupdate",(function(e){p.emit("videotimeupdate",e,m.duration)})),r.on("error",(function(e){var n=new Error(e?e.detail&&e.detail.errMsg||e.message:"播放出错");n.code="P.0",t(n)}),!0),r.on("end",e,!0),r.on("timeout",(function(e){p.emit("videotimeout",e)}))}r(_),p.on("_terminate",(function(){e()})),p.on("_changevideocontent",(function(e){_.off(),l[_.id]=!0,s.every((function(t,n){return t!=_||(s.splice(n,1,e),!1)})),r(e),v(h==_?e:null),c[e.id]=e,_=e}))})).then((function(e){return l[_.id]=!0,e}));d=d.then((function(){return _.off("change"),_.on("change",(function(){v(_)})),p.on("_changevideocontent",(function(e){_.off("change"),e.on("change",(function(){v(e)}))})),v(_),w})).then((function(){p.emit("end")})).catch((function(e){throw p.emit("error",e),e})),v(null);var b={progress:d,stop:function(){return p.emit("_terminate"),p.emit("terminate"),(0,o.default)(c).forEach((function(e){c[e].off()})),p.off(),this},start:function(){return f.resolve(),d},on:function(){return p.on.apply(p,arguments)},switchVideo:function(e){var t=e.videoinfo;m=t;var n=new u({url:t.url,duration:t.duration,filesize:t.filesize,isad:!1,preview:t.preview,charged:t.charged});p.emit("_changevideocontent",n)}};return["End","Play","Pause","Timeupdate","Error","Skip"].forEach((function(e){t.on("content"+e.toLowerCase(),(function(t){for(var n=t&&c[t]?c[t]:h,r=arguments.length,o=Array(r>1?r-1:0),i=1;i<r;i++)o[i-1]=arguments[i];n&&n["onContent"+e].apply(n,o)}))})),b}},343:function(e,t,n){var r=n(344),o=n(146),i=[5,30];function a(e){var t=!1,n=function(){t||(t=!0,e.done=t,e.apply(this,arguments))};return n.done=t,n}e.exports=function(e,t){var n,u=e.vid,c=e.cid,l=t.getReportParam||function(e){return e({})},s=null,f=0,d=0;function p(){return{iformat:s?s.dltype:0,duration:s?Math.floor(s.duration):"",defn:s?(e=s.fmid,{1:1,2:1,10001:4,10002:3,10003:2,10201:4,10202:3,10203:2,100001:2,320089:2,320091:3,320092:4,320093:5}[e]):"",playtime:d+(n?Date.now()-n:0),vid:u||"",cid:c||""};var e}var h=!1,v=!1,g=a((function(e){var t=p();t.val1=0,t.val2=0,t.val3=e,r(7,t,l)})),m=a((function(e){var t=p();t.val1=f?Date.now()-f:0,t.val2=h?0:1,t.val3=e,r(6,t,l)})),y=a((function(e,t){var n=p();n.val1=f?Date.now()-f:0,n.val2={error:3,complete:1,incomplete:v?2:0}[e],null==n.val2&&(n.val2=2),n.val3=t,r(5,n,l)})),_=null,w=a((function(e,t){o.reportCache.del("step30");var n=p();n.val1=e,n.val2=t,r(30,n,l)})),b=function(e,t){if(1e4==e){_=setTimeout((function(){w(e)}),11e3);var n=p();n.val1=e,n.val2=t,r(30,n,l,(function(e,t){o.reportCache.set("step30",t)}))}else clearTimeout(_),w(e)};return r(3,p(),l),o.on("_save",(function(){var e=p();e.val1=f?Date.now()-f:0,e.val2=v?2:0,r(5,e,l,(function(e,t){o.reportCache.set("step5",t)}))})),o.on("_restore",(function(){i.forEach((function(e){o.reportCache.del("step"+e)}))})),{setPlayFlow:a((function(e){e.on("adplaying",(function(e){h=!0,g(e.url)})),e.on("videoplay",(function(e){!f&&(f=Date.now()),n=Date.now()})),e.on("videoplaying",(function(e){v=!0,m(e.url),b(f?Date.now()-f:0,0)})),e.on("videopause",(function(){d+=Date.now()-n,n=0})),e.on("videotimeout",(function(e){b(e,1)})),e.on("terminate",(function(){y("incomplete")})),e.on("end",(function(){y("complete")})),e.on("error",(function(e){y("error","1 "+(e.code||"")+" "+e.message)}))})),setVideoInfo:a((function(e){s=e})),error:function(e){y("error","2 "+(e.code||"")+" "+e.message)}}}},344:function(t,n,r){var o=c(r(22)),i=c(r(33)),a=c(r(34)),u="function"==typeof a.default&&"symbol"==e(i.default)?function(t){return e(t)}:function(t){return t&&"function"==typeof a.default&&t.constructor===a.default&&t!==a.default.prototype?"symbol":e(t)};function c(e){return e&&e.__esModule?e:{default:e}}var l=r(211),s=wx.getSystemInfoSync();t.exports=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=arguments[2],r=arguments[3];n((function(n,i){n&&(i={}),delete i.val1,delete i.val2,delete i.val3,"object"==u(i[e])&&(["val1","val2","val3"].forEach((function(t){i[t]=i[e][t]})),delete i[e]);var a=getCurrentPages().slice(0),c=a.pop(),f=a.pop();wx.getNetworkType({success:function(n){var a={BossId:4327,Pwd:944465292,app_version:"",platform:s.platform,client_model:s.model,wx_version:s.version,network:n&&n.networkType?n.networkType:"",step:e,page_url:c&&c.$name||"",page_query:c&&c.$query||"",page_ref:f&&f.$name||""};["hc_openid","hc_appid","ptag","iformat","duration","defn","tpay","adid","playtime","page_url","page_query","page_ref","cid","vid","isvip","val1","val2","val3","appname","nick","rmd","scene","additional"].forEach((function(e){e in t&&(a[e]=t[e]),e in i&&(a[e]=i[e]),null==a[e]&&(a[e]="")})),r&&"function"==typeof r?r(null,{reportUrl:"https://btrace.qq.com/kvcollect?"+(0,o.default)(a).map((function(e){return e in a?e+"="+encodeURIComponent(a[e]):""})).filter((function(e){return e})).join("&")}):l.push({reportUrl:"https://btrace.qq.com/kvcollect?"+(0,o.default)(a).map((function(e){return e in a?e+"="+encodeURIComponent(a[e]):""})).filter((function(e){return e})).join("&")})}})}))}},345:function(t,n,r){var o=s(r(212)),i=s(r(213)),a=s(r(214)),u=s(r(215)),c=s(r(13)),l=function(){function e(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),(0,c.default)(e,r.key,r)}}return function(t,n,r){return n&&e(t.prototype,n),r&&e(t,r),t}}();function s(e){return e&&e.__esModule?e:{default:e}}function f(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function d(t,n){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!n||"object"!=e(n)&&"function"!=typeof n?t:n}var p=r(346),h=r(221),v=r(219),g=function(t){function n(){return f(this,n),d(this,(n.__proto__||(0,a.default)(n)).apply(this,arguments))}return function(t,n){if("function"!=typeof n&&null!==n)throw new TypeError("Super expression must either be null or a function, not "+e(n));t.prototype=(0,i.default)(n&&n.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),n&&(o.default?(0,o.default)(t,n):t.__proto__=n)}(n,t),l(n,[{key:"createFlow",value:function(e,t){var n=this,r=e.sid,o=e.from,i=e.pid;e.defn,e.noad;var a=null,u=p(r,i,o).then((function(e){a=new v({url:e.data.playurl}),n.emit("contentchange",{currentContent:a})}));return["End","Play","Pause","Timeupdate","Error","Skip"].forEach((function(e){n.on("content"+e.toLowerCase(),(function(t){for(var n=arguments.length,r=Array(n>1?n-1:0),o=1;o<n;o++)r[o-1]=arguments[o];a&&a["onContent"+e].apply(a,r)}))})),u}},{key:"stop",value:function(){(function e(t,n,r){null===t&&(t=Function.prototype);var o=(0,u.default)(t,n);if(void 0===o){var i=(0,a.default)(t);return null===i?void 0:e(i,n,r)}if("value"in o)return o.value;var c=o.get;return void 0!==c?c.call(r):void 0})(n.prototype.__proto__||(0,a.default)(n.prototype),"stop",this).call(this),this.playflow&&this.playflow.stop()}}]),n}(h);t.exports=function(e,t){return new g(e,t)}},346:function(e,t,n){var r=n(147).APP_PLATFORM,o=n(20).request,i=n(51),a=n(217),u=n(218),c=i.get("tvp_guid");c||(c=Math.random().toString(16).substring(2),i.set("tvp_guid",c)),e.exports=function(e,t,n,i){var l=u(),s=a["v4138"==n?"$xxzb":"$xxzbf"](r[n],e,1,1,l),f="";return s&&(f="encver="+("v4138"==n?"201":"301")+"&_qv_rmtv2="+s),o("https://info.zb.video.qq.com/?host=qq.com&cmd=2&qq=0&guid="+c+"&appVer=7&stream=2&ip=&system=1&sdtfrom="+r[n]+"&livepid="+t+"&cnlid="+e+"&_rnd="+l+"&"+f,{needlogin:!0})}},35:function(e,t,n){var r,o=(r=n(22))&&r.__esModule?r:{default:r};function i(){this._evtObjs={},this._outdatedMsgs={}}function a(){}i.prototype.on=function(e,t,n){this._evtObjs[e]||(this._evtObjs[e]=[]),this._evtObjs[e].push({handler:t,once:n});var r=this;return function(){r.off(e,t)}},i.prototype.wait=function(e,t){return this._outdatedMsgs[e]?(t.apply(null,this._outdatedMsgs[e]),a):this.on(e,t,!0)},i.prototype.off=function(e,t){var n=this;return(e?[e]:(0,o.default)(this._evtObjs)).forEach((function(e){if(t){var r=n._evtObjs[e]||[],o=[];r.forEach((function(e){e.handler!==t&&o.push(e)})),n._evtObjs[e]=o}else n._evtObjs[e]=[]})),this},i.prototype.emit=function(e){var t=Array.prototype.slice.call(arguments,1);this._outdatedMsgs[e]=t;var n=this._evtObjs[e]||[];n.forEach((function(e){if(!e.once||!e.called){e.called=!0;try{e.handler&&e.handler.apply(null,t)}catch(e){console.error(e.stack||e.message||e)}}}))},i.prototype.emitAsync=function(){var e=arguments,t=this;setTimeout((function(){t.emit.apply(t,e)}),0)},i.prototype.assign=function(e){var t=this;["on","off","wait","emit","emitAsync"].forEach((function(n){var r=t[n];e[n]=function(){return r.apply(t,arguments)}}))},(new i).assign(i),e.exports=i},50:function(t,n,r){var o=u(r(33)),i=u(r(34));Object.defineProperty(n,"__esModule",{value:!0});var a="function"==typeof i.default&&"symbol"==e(o.default)?function(t){return e(t)}:function(t){return t&&"function"==typeof i.default&&t.constructor===i.default&&t!==i.default.prototype?"symbol":e(t)};function u(e){return e&&e.__esModule?e:{default:e}}function c(){}c.prototype={create:function(e,t,n){return new Date(this.date.getFullYear()+e,this.date.getMonth()+t,this.date.getDate()+n)},getDate:function(e,t,n){return this.date=this.create(e,t,n),this},getNextDay:function(){return this.getDate(0,0,1)},getPreDay:function(){return this.getDate(0,0,-1)},jumpTo:function(e,t,n){return this.date=this.create(e,t,n),this.date},jump:function(e,t,n){return p(this.create(e,t,n))},nextDay:function(){return this.jump(0,0,1)},preDay:function(){return this.jump(0,0,-1)},firstDay:function(){return p(this.create(0,0,1-this.date.getDate()))},lastDay:function(){return p(this.create(0,1,-this.date.getDate()))},inSameMonthWith:function(e){return this.date.getMonth()===e.date.getMonth()},earlyThan:function(e){return this.date<e.date},isBetween:function(e,t){return e.date<=this.date&&this.date<=t.date},getWeekFirstDate:function(e){return this.create(0,0,-this.date.getDay()+{ch:1,en:0}[e||"en"])},getWeekLastDate:function(e){return this.create(0,0,-this.date.getDay()+{ch:1,en:0}[e||"en"]+6)},equals:function(e){return this.toString("yyyy-MM-dd")===e.toString("yyyy-MM-dd")},internationalization:function(e,t,n){var r=s;return"string"!=typeof t&&(r=t),r[e][t][n]},format:function(e,t){var n=this.date,r=n.getFullYear(),o=n.getFullYear(),i=this.internationalization("months",t||"num",n.getMonth()),a=n.getDate(),u=n.getHours(),c=n.getMinutes(),l=n.getSeconds(),s=this.internationalization("weeks",t||"num",n.getDay());return e=(e=(e=e.replace(/yyyy/g,r)).replace(/yyy/g,o)).replace(/yy/g,r%100),void 0!==t&&"num"!==t||(e=(e=(e=(e=(e=e.replace(/MM/g,d(i))).replace(/dd/g,d(a))).replace(/hh/g,d(u))).replace(/mm/g,d(c))).replace(/ss/g,d(l))),(e=(e=(e=(e=(e=e.replace(/MM|M/g,i)).replace(/dd|d/g,a)).replace(/hh|h/g,u)).replace(/mm|m/g,c)).replace(/ss|s/g,l)).replace(/w/g,s)},toString:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"yyyy-MM";return this.format(e)}};var l=function(e){return"[object String]"===Object.prototype.toString.call(e)},s={months:{num:{0:"1",1:"2",2:"3",3:"4",4:"5",5:"6",6:"7",7:"8",8:"9",9:"10",10:"11",11:"12"},en:{0:"January",1:"February",2:"March",3:"April",4:"May",5:"June",6:"July",7:"August",8:"September",9:"October",10:"November",11:"December"},ch:{0:"一月",1:"二月",2:"三月",3:"四月",4:"五月",5:"六月",6:"七月",7:"八月",8:"九月",9:"十月",10:"十一月",11:"十二月"}},weeks:{num:{0:"7",1:"1",2:"2",3:"3",4:"4",5:"5",6:"6"},en:{0:"Sunday",1:"Monday",2:"Tuesday",3:"Wednesday",4:"Thursday",5:"Friday",6:"Saturday"},ch:{0:"周日",1:"周一",2:"周二",3:"周三",4:"周四",5:"周五",6:"周六"}}},f=function(){var e=null;if(arguments.length>1||0===arguments.length);else if(1===arguments.length&&l(arguments[0]))if(Date.parse){var t=arguments[0].replace(/\d+(\s+)\d+/,(function(e,t){return e.replace(t,"T")}));e=new Date(t),-1!==t.indexOf("T")&&e.setHours(e.getHours()+e.getTimezoneOffset()/60)}else e=new Date(arguments[0].replace(/\-|\-0/g,"/"));else if("number"==typeof arguments[0])e=new Date(arguments[0]);else{if(!("object"===a(arguments[0])&&arguments[0]instanceof Date))throw Error("参数错误，不能创建 KDate 对象\n  参数是: "+[].slice.call(arguments).join(","));e=arguments[0]}return e},d=function(e){return parseInt(e,10)<10?"0"+e:e+""},p=function(){var e=new c;return e.date=f.apply(void 0,arguments),e};n.createKDateInstance=p},51:function(e,t,n){e.exports={set:function(e,t,n){wx.setStorageSync("_cache_"+e,{expr:n||0,date:+new Date,data:t})},get:function(e){e="_cache_"+e;var t=wx.getStorageSync(e);return t?t.expr&&t.expr?new Date-(t.date+t.expr)<0?t.data:(wx.removeStorageSync(e),null):t.data:null},del:function(e){e="_cache_"+e,wx.removeStorageSync(e)}}}}]); 
 			}); 
		define("chunks/vendors.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../@babel/runtime/helpers/Arrayincludes");var t=require("../@babel/runtime/helpers/typeof");(global.webpackJsonp=global.webpackJsonp||[]).push([[1],[function(t,e,r){function n(t,e,r,n,o,i,a,c){var u,s="function"==typeof t?t.options:t;if(e&&(s.render=e,s.staticRenderFns=r,s._compiled=!0),n&&(s.functional=!0),i&&(s._scopeId="data-v-"+i),a?(u=function(t){(t=t||this.$vnode&&this.$vnode.ssrContext||this.parent&&this.parent.$vnode&&this.parent.$vnode.ssrContext)||"undefined"==typeof __VUE_SSR_CONTEXT__||(t=__VUE_SSR_CONTEXT__),o&&o.call(this,t),t&&t._registeredComponents&&t._registeredComponents.add(a)},s._ssrRegister=u):o&&(u=c?function(){o.call(this,this.$root.$options.shadowRoot)}:o),u)if(s.functional){s._injectStyles=u;var f=s.render;s.render=function(t,e){return u.call(e),f(t,e)}}else{var l=s.beforeCreate;s.beforeCreate=l?[].concat(l,u):[u]}return{exports:t,options:s}}r.d(e,"a",(function(){return n}))},,function(t,e){var r=t.exports={version:"2.6.12"};"number"==typeof __e&&(__e=r)},,function(e,r,n){function o(e){return(o="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)})(e)}function i(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function a(t,e){for(var r=0;r<e.length;r++){var n=e[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,n.key,n)}}function c(t,e,r){return e&&a(t.prototype,e),r&&a(t,r),t}function u(t,e,r){return e in t?Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}):t[e]=r,t}function s(t,e){var r=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);e&&(n=n.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),r.push.apply(r,n)}return r}function f(t){for(var e=1;e<arguments.length;e++){var r=null!=arguments[e]?arguments[e]:{};e%2?s(Object(r),!0).forEach((function(e){u(t,e,r[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(r)):s(Object(r)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(r,e))}))}return t}function l(t,e){if(null==t)return{};var r,n,o=function(t,e){if(null==t)return{};var r,n,o={},i=Object.keys(t);for(n=0;n<i.length;n++)r=i[n],e.indexOf(r)>=0||(o[r]=t[r]);return o}(t,e);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(t);for(n=0;n<i.length;n++)r=i[n],e.indexOf(r)>=0||Object.prototype.propertyIsEnumerable.call(t,r)&&(o[r]=t[r])}return o}n.r(r),n.d(r,"TuaComp",(function(){return et})),n.d(r,"TuaPage",(function(){return rt}));var p=function(t){var e=t.detail,r=t.currentTarget;return f({},e,{},(void 0===r?{}:r).dataset)},h=function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},r=arguments.length>2?arguments[2]:void 0;this.triggerEvent(t,p(e),r)},d=/^__.*__$/,y=[String,Number,Boolean,Object,Array,null],v={enumerable:!0,configurable:!0},m=Object.prototype.toString,g="__dep__",b=["$data","$emit","$computed","__TUA_PATH__"],w=function(t){return function(){for(var e,r=arguments.length,n=new Array(r),o=0;o<r;o++)n[o]=arguments[o];(e=console)[t].apply(e,["[TUA-MP]:"].concat(n))}},_={log:w("log"),warn:w("warn"),error:w("error")},x=function(t){return"function"==typeof t},S=function(t){return!d.test(t)},O=function(t,e){return""===t?e:"".concat(t,".").concat(e)},j=(JSON.parse.bind(JSON),JSON.stringify.bind(JSON),function(t,e){Object.keys(t).forEach((function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(t,r))}))}),E=function(t){return t.split(".").map((function(t){return t.split(/\[(.*?)\]/).filter((function(t){return t}))})).reduce((function(t,e){return t.concat(e)}),[])},k=function(t){return function(e){return E(e).reduce((function(t,e){return t[e]}),t)}},P=function(t){var e=t.obj,r=t.path,n=t.val,o=t.isCheckDef,i=void 0!==o&&o;return E(r).reduce((function(t,e,r,o){if(i&&void 0===t[e]){var a=o.slice(0,r).reduce((function(t,e){return/\d/.test(e)?"".concat(t,"[").concat(e,"]"):"".concat(t,".").concat(e)}),"this");_.error('Property "'.concat(e,'" is not found in "').concat(a,'": ')+"Make sure that this property has initialized in the data option.")}if(r!==o.length-1)return t[e]||(t[e]=/\d/.test(e)?[]:{}),t[e];t[e]=n}),e)},A=function(t,e){var r,n,i,a=(i=(n=e)&&n.toString().match(/^\s*function (\w+)/))?i[1]:"";if(/(String|Number|Boolean)/.test(a)){var c=o(t);(r=c===a.toLowerCase())||"object"!==c||(r=t instanceof e)}else r="Object"===a?function(t){return"[object Object]"===m.call(t)}(t):"Array"===a?Array.isArray(t):t instanceof e;return{valid:r,expectedType:a}},T=function(t){return-1!==b.indexOf(t)},C=function(t){return Object.keys(t).filter(T)},M=function(t,e,r){var n=C(t).concat(C(e)).concat(C(r)).join(", ");if(n)throw Error("请勿在 data、computed、methods "+"中使用下列保留字:\n ".concat(n))},L=function(t){return function(e){var r=e.value,n=e.enumerable,o=void 0!==n&&n,i=e.configurable,a=void 0===i||i,c=l(e,["value","enumerable","configurable"]);return function(e){Object.defineProperty(e,t,f({value:r,enumerable:o,configurable:a},c))}}},I=L(g),D=L("__TUA_PATH__"),N=function(t){return function(e){return function(r){this[t]=r;var n=function(t){var e=t.prop,r=t.name,n=t.value;if(null==n)return!0;var o=[],i=e.type,a=!i;return i&&(Array.isArray(i)?i:[i]).forEach((function(t){var e=A(n,t),r=e.valid,i=e.expectedType;o.push(i),a=r})),a||_.warn('Invalid prop: type check failed for prop "'.concat(r,'".')+" Expected ".concat(o.join(", "))+", got ".concat(function(t){return m.call(t).slice(8,-1)}(n),".")),a}({prop:e,name:t,value:r}),o=e.validator;return o&&!o(r)?(_.warn('Invalid prop: custom validator check failed for prop "'.concat(t,'".')),!1):n}}},F=function(t){var e=t.name,r=t.type,n=t.value,o=t.propObj;return u({},e,{type:r,value:n,observer:N(e)(o)})},R=function(t){return Array.isArray(t)?t.map((function(t){return F({name:t,type:null,propObj:{type:null}})})).reduce((function(t,e){return f({},t,{},e)}),{}):Object.keys(t).map((function(e){var r=t[e];return-1!==y.indexOf(r)?F({name:e,type:r,propObj:{type:r}}):Array.isArray(r)?F({name:e,type:null,propObj:{type:r}}):F({name:e,type:r.type||null,value:x(r.default)?r.default():r.default,propObj:r})})).reduce((function(t,e){return f({},t,{},e)}),{})},q=function(t){var e=t.setData;Object.defineProperties(t,{setData:{get:function(){return function(e,r){Object.keys(e).forEach((function(r){P({obj:t,path:r,val:e[r],isCheckDef:!0}),P({obj:t.data,path:r,val:e[r]})})),x(r)&&Promise.resolve().then(r)}}},__setData__:{get:function(){return e}}})},U=function(t){var e=t.__wxWebviewId__,r=t.__wxExparserNodeId__,n=void 0===r?"wxExparserNodeId":r;return"".concat(e,"_").concat(n)},B=new(function(){function t(){i(this,t),this.VM_MAP=Object.create(null),this.newStateByVM=Object.create(null),this.oldStateByVM=Object.create(null)}return c(t,[{key:"updateState",value:function(t){var e=t.vm,r=t.watch,n=t.deepWatch,o=t.path,i=t.newVal,a=t.oldVal,c=U(e);this.newStateByVM=f({},this.newStateByVM,u({},c,f({},this.newStateByVM[c],u({},o,i)))),this.oldStateByVM=f({},this.oldStateByVM,u({},c,f(u({},o,a),this.oldStateByVM[c]))),this.VM_MAP[c]||(this.VM_MAP[c]={vm:e,watch:r,deepWatch:n})}},{key:"flushState",value:function(){var t=this,e=Object.keys(this.newStateByVM),r=this.newStateByVM,n=this.oldStateByVM;this.newStateByVM=Object.create(null),this.oldStateByVM=Object.create(null),e.filter((function(e){return t.VM_MAP[e]})).forEach((function(e){var o=t.VM_MAP[e],i=o.vm,a=o.watch,c=o.deepWatch,u=r[e],s=n[e],f=function(t){return function(e){return x(e)?e:e&&e.handler?x(e.handler)?e.handler:t[e.handler]:t[e]}}(i),l=i.__setData__?i.__setData__:i.setData;i.beforeUpdate&&i.beforeUpdate(),i.updated?l.call(i,u,i.updated):l.call(i,u),delete t.newStateByVM[e],delete t.oldStateByVM[e],Object.keys(u).map((function(t){return{key:t,newVal:u[t],oldVal:s[t],watchFnArr:a[t]&&a[t].map(f)}})).forEach((function(t){var e=t.key,r=t.newVal,n=t.oldVal,o=t.watchFnArr;o&&o.forEach((function(t){return t.call(i,r,n)})),Object.keys(c).filter(function(t){return function(e){return new RegExp("^"+e+"(\\.|\\[)").test(t)}}(e)).forEach((function(t){var e=k(i)(t);c[t].map(f).forEach((function(t){return t.call(i,e,e)}))}))}))}))}},{key:"deleteVm",value:function(t){var e=this,r=U(t);Promise.resolve().then((function(){delete e.VM_MAP[r]}))}}]),t}()),V=function(t,e){return function(r){var n=r.path,o=r.newVal,i=r.oldVal,a=r.isArrDirty,c=void 0!==a&&a,s=Object.keys(e).map((function(t){return Array.isArray(e[t])?u({},t,e[t]):u({},t,[e[t]])})).reduce((function(t,e){return f({},t,{},e)}),{}),l=Object.keys(s).filter((function(t){return s[t].some((function(t){return t.deep}))})).map((function(t){return u({},t,s[t].filter((function(t){return t.deep})))})).reduce((function(t,e){return f({},t,{},e)}),{});B.updateState({vm:t,watch:s,deepWatch:l,path:n,newVal:o,oldVal:i}),c&&P({obj:t,val:o,path:n}),Promise.resolve().then(B.flushState.bind(B))}},K=B.deleteVm.bind(B),J=Array.prototype,G=["pop","push","sort","shift","splice","unshift","reverse"],W=function(t){var e=t.observeDeep,r=t.asyncSetData,n=Object.create(J);return G.forEach((function(t){var o=J[t];n[t]=function(){for(var n=this,i=this.__TUA_PATH__,a=arguments.length,c=new Array(a),u=0;u<a;u++)c[u]=arguments[u];var s=o.apply(this,c);if("pop"===t)r({path:i,newVal:this,oldVal:n});else{var f=e(this,i);r({path:i,newVal:f,oldVal:n,isArrDirty:!0}),n=f}return s}})),n},z=function(t){var e=t.arr,r=t.arrayMethods;return Object.setPrototypeOf?Object.setPrototypeOf(e,r):"__proto__"in e?e.__proto__=r:j(r,e),e},H=function(){function t(){i(this,t),this.subs=[]}return c(t,[{key:"addSub",value:function(t){this.subs.indexOf(t)>-1||this.subs.push(t)}},{key:"notify",value:function(){this.subs.forEach((function(t){return t()}))}}]),t}();H.targetCb=null;var $=function t(e){var r=e.obj,n=e.targetCb;Array.isArray(r)?r.map((function(t){return t[g]&&t[g].addSub(n),t})).map((function(t){return{obj:t,targetCb:n}})).forEach(t):"object"===o(r)&&Object.keys(r).map((function(t){var e=r[t];return e[g]&&e[g].addSub(n),t})).map((function(t){return{obj:r[t],targetCb:n}})).forEach(t)},X=function(t){var e=t.obj,r=t.key,n=t.val,i=t.observeDeep,a=t.asyncSetData,c=e[g]||new H;I({value:c})(e),Object.defineProperty(e,r,f({},v,{get:function(){return H.targetCb&&(c.addSub(H.targetCb),Array.isArray(n)&&(n.map((function(t){return{obj:t,targetCb:H.targetCb}})).forEach($),n[g]=c)),n},set:function(t){var u=n,s=e.__TUA_PATH__||"",f=O(s,r);t&&u&&u[g]&&"object"===o(t)&&!t[g]&&I({value:u[g]})(t),n=i(t,f),a({path:f,newVal:t,oldVal:u}),c.notify()}}))},Y=function(t){return function e(r){var n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";if(Array.isArray(r)){var i=r.map((function(t,i){return t&&"object"===o(t)&&!t[g]&&r[g]&&(t[g]=r[g]),e(t,"".concat(n,"[").concat(i,"]"))}));i[g]=r[g],i.__TUA_PATH__=n;var a=W({observeDeep:e,asyncSetData:t});return z({arr:i,arrayMethods:a})}return null!==r&&"object"===o(r)?(D({value:n})(r),Object.keys(r).filter(S).map((function(t){var e=r[t];return e&&"object"===o(e)&&!e[g]&&r[g]&&I({value:r[g]})(e),t})).map((function(o){return{obj:r,key:o,val:e(r[o],O(n,o)),observeDeep:e,asyncSetData:t}})).forEach(X),r):r}},Q=function(t,e,r){var n=r(e);t.$data=n,j(n,t)},Z=function(t,e,r){var n=Object.create(null);Object.keys(e).forEach((function(o){var i,a,c=new H,u="function"==typeof e[o]?e[o].bind(t):e[o].get.bind(t),s=!0;Object.defineProperty(n,o,f({},v,{get:function(){return H.targetCb&&c.addSub(H.targetCb),s?(H.targetCb=function(){var e=u(t),n=JSON.stringify(e);n!==a&&(r({path:o,newVal:e,oldVal:i}),i=e,a=n,c.notify())},H.targetCb.key=o,i=u(t),a=JSON.stringify(i),H.targetCb=null,s=!1,i):i},set:function(){if(void 0===e[o].set)_.warn('Computed property "'.concat(o,'" was assigned to but it has no setter.'));else{var r=e[o].set.bind(t);r.apply(void 0,arguments)}}}))})),t.$computed=n,j(n,t),t.setData(n)},tt=function(t,e){return Object.keys(e).forEach((function(r){var n=k(t)(r);Array.isArray(e[r])?e[r].filter((function(t){return t.immediate})).forEach((function(e){var r=e.handler;(x(r)?r:t[r]).call(t,n)})):e[r].immediate&&(x(e[r].handler)?e[r].handler:t[e[r].handler]).call(t,n)}))},et=function(t){var e=t.data,r=void 0===e?{}:e,n=t.props,o=void 0===n?{}:n,i=t.watch,a=void 0===i?{}:i,c=t.methods,u=void 0===c?{}:c,s=t.computed,p=void 0===s?{}:s,d=t.properties,y=void 0===d?{}:d,v=l(t,["data","props","watch","methods","computed","properties"]);return Component(f({},v,{methods:f({},u,{$emit:h}),properties:f({},y,{},R(o)),created:function(){for(var t=arguments.length,e=new Array(t),r=0;r<t;r++)e[r]=arguments[r];v.beforeCreate&&v.beforeCreate.apply(this,e),v.created&&v.created.apply(this,e)},attached:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];v.beforeMount&&v.beforeMount.apply(this,e);var o=x(r)?r():r,i=V(this,a),c=Y(i);M(o,p,u),this.setData(o),Q(this,f({},this.data,{},o),c),Z(this,p,i),tt(this,a),q(this),v.attached&&v.attached.apply(this,e)},ready:function(){for(var t=arguments.length,e=new Array(t),r=0;r<t;r++)e[r]=arguments[r];v.ready&&v.ready.apply(this,e),v.mounted&&v.mounted.apply(this,e)},detached:function(){for(var t=arguments.length,e=new Array(t),r=0;r<t;r++)e[r]=arguments[r];v.beforeDestroy&&v.beforeDestroy.apply(this,e),K(this),v.detached&&v.detached.apply(this,e),v.destroyed&&v.destroyed.apply(this,e)}}))},rt=function(t){var e=t.data,r=void 0===e?{}:e,n=t.watch,o=void 0===n?{}:n,i=t.methods,a=void 0===i?{}:i,c=t.computed,u=void 0===c?{}:c,s=l(t,["data","watch","methods","computed"]);return Page(f({data:x(r)?r():r},s,{},a,{onLoad:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];s.beforeCreate&&s.beforeCreate.apply(this,e);var i=x(r)?r():r,c=V(this,o),f=Y(c);M(i,u,a),this.setData(i),Q(this,i,f),Z(this,u,c),tt(this,o),q(this),s.onLoad&&s.onLoad.apply(this,e),s.created&&s.created.apply(this,e)},onReady:function(){for(var t=arguments.length,e=new Array(t),r=0;r<t;r++)e[r]=arguments[r];s.beforeMount&&s.beforeMount.apply(this,e),s.onReady&&s.onReady.apply(this,e),s.mounted&&s.mounted.apply(this,e)},onUnload:function(){for(var t=arguments.length,e=new Array(t),r=0;r<t;r++)e[r]=arguments[r];s.beforeDestroy&&s.beforeDestroy.apply(this,e),K(this),s.onUnload&&s.onUnload.apply(this,e),s.destroyed&&s.destroyed.apply(this,e)}}))};_.log("Version ".concat("0.8.4"))},function(t,e,r){var n=r(8),o=r(2),i=r(18),a=r(21),c=r(27),u=function t(e,r,u){var s,f,l,p=e&t.F,h=e&t.G,d=e&t.S,y=e&t.P,v=e&t.B,m=e&t.W,g=h?o:o[r]||(o[r]={}),b=g.prototype,w=h?n:d?n[r]:(n[r]||{}).prototype;for(s in h&&(u=r),u)(f=!p&&w&&void 0!==w[s])&&c(g,s)||(l=f?w[s]:u[s],g[s]=h&&"function"!=typeof w[s]?u[s]:v&&f?i(l,n):m&&w[s]==l?function(t){var e=function(e,r,n){if(this instanceof t){switch(arguments.length){case 0:return new t;case 1:return new t(e);case 2:return new t(e,r)}return new t(e,r,n)}return t.apply(this,arguments)};return e.prototype=t.prototype,e}(l):y&&"function"==typeof l?i(Function.call,l):l,y&&((g.virtual||(g.virtual={}))[s]=l,e&t.R&&b&&!b[s]&&a(b,s,l)))};u.F=1,u.G=2,u.S=4,u.P=8,u.B=16,u.W=32,u.U=64,u.R=128,t.exports=u},,,function(t,e){var r=t.exports="undefined"!=typeof window&&window.Math==Math?window:"undefined"!=typeof self&&self.Math==Math?self:Function("return this")();"number"==typeof __g&&(__g=r)},function(t,e,r){var n=r(131)("wks"),o=r(46),i=r(8).Symbol,a="function"==typeof i;(t.exports=function(t){return n[t]||(n[t]=a&&i[t]||(a?i:o)("Symbol."+t))}).store=n},,function(e,r,n){var o=n(185),i=Object.prototype.toString;function a(t){return"[object Array]"===i.call(t)}function c(t){return void 0===t}function u(e){return null!==e&&"object"==t(e)}function s(t){if("[object Object]"!==i.call(t))return!1;var e=Object.getPrototypeOf(t);return null===e||e===Object.prototype}function f(t){return"[object Function]"===i.call(t)}function l(e,r){if(null!=e)if("object"!=t(e)&&(e=[e]),a(e))for(var n=0,o=e.length;n<o;n++)r.call(null,e[n],n,e);else for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&r.call(null,e[i],i,e)}e.exports={isArray:a,isArrayBuffer:function(t){return"[object ArrayBuffer]"===i.call(t)},isBuffer:function(t){return null!==t&&!c(t)&&null!==t.constructor&&!c(t.constructor)&&"function"==typeof t.constructor.isBuffer&&t.constructor.isBuffer(t)},isFormData:function(t){return"undefined"!=typeof FormData&&t instanceof FormData},isArrayBufferView:function(t){return"undefined"!=typeof ArrayBuffer&&ArrayBuffer.isView?ArrayBuffer.isView(t):t&&t.buffer&&t.buffer instanceof ArrayBuffer},isString:function(t){return"string"==typeof t},isNumber:function(t){return"number"==typeof t},isObject:u,isPlainObject:s,isUndefined:c,isDate:function(t){return"[object Date]"===i.call(t)},isFile:function(t){return"[object File]"===i.call(t)},isBlob:function(t){return"[object Blob]"===i.call(t)},isFunction:f,isStream:function(t){return u(t)&&f(t.pipe)},isURLSearchParams:function(t){return"undefined"!=typeof URLSearchParams&&t instanceof URLSearchParams},isStandardBrowserEnv:function(){return("undefined"==typeof navigator||"ReactNative"!==navigator.product&&"NativeScript"!==navigator.product&&"NS"!==navigator.product)&&"undefined"!=typeof window&&"undefined"!=typeof document},forEach:l,merge:function t(){var e={};function r(r,n){s(e[n])&&s(r)?e[n]=t(e[n],r):s(r)?e[n]=t({},r):a(r)?e[n]=r.slice():e[n]=r}for(var n=0,o=arguments.length;n<o;n++)l(arguments[n],r);return e},extend:function(t,e,r){return l(e,(function(e,n){t[n]=r&&"function"==typeof e?o(e,r):e})),t},trim:function(t){return t.trim?t.trim():t.replace(/^\s+|\s+$/g,"")},stripBOM:function(t){return 65279===t.charCodeAt(0)&&(t=t.slice(1)),t}}},function(t,e,r){t.exports=!r(26)((function(){return 7!=Object.defineProperty({},"a",{get:function(){return 7}}).a}))},function(t,e,r){t.exports={default:r(248),__esModule:!0}},function(t,e,r){var n=r(17),o=r(194),i=r(126),a=Object.defineProperty;e.f=r(12)?Object.defineProperty:function(t,e,r){if(n(t),e=i(e,!0),n(r),o)try{return a(t,e,r)}catch(t){}if("get"in r||"set"in r)throw TypeError("Accessors not supported!");return"value"in r&&(t[e]=r.value),t}},function(e,r){e.exports=function(e){return"object"==t(e)?null!==e:"function"==typeof e}},function(t,e,r){t.exports={default:r(258),__esModule:!0}},function(t,e,r){var n=r(15);t.exports=function(t){if(!n(t))throw TypeError(t+" is not an object!");return t}},function(t,e,r){var n=r(36);t.exports=function(t,e,r){if(n(t),void 0===e)return t;switch(r){case 1:return function(r){return t.call(e,r)};case 2:return function(r,n){return t.call(e,r,n)};case 3:return function(r,n,o){return t.call(e,r,n,o)}}return function(){return t.apply(e,arguments)}}},function(t,e,r){t.exports={default:r(269),__esModule:!0}},,function(t,e,r){var n=r(14),o=r(37);t.exports=r(12)?function(t,e,r){return n.f(t,e,o(1,r))}:function(t,e,r){return t[e]=r,t}},function(t,e,r){t.exports={default:r(250),__esModule:!0}},function(t,e,r){var n=r(128),o=r(127);t.exports=function(t){return n(o(t))}},function(t,e,r){t.exports={default:r(278),__esModule:!0}},function(t,e,r){t.exports={default:r(280),__esModule:!0}},function(t,e){t.exports=function(t){try{return!!t()}catch(t){return!0}}},function(t,e){var r={}.hasOwnProperty;t.exports=function(t,e){return r.call(t,e)}},function(t,e,r){var n=r(127);t.exports=function(t){return Object(n(t))}},function(t,e,r){var n=r(195),o=r(132);t.exports=Object.keys||function(t){return n(t,o)}},function(t,e,r){t.exports={default:r(263),__esModule:!0}},function(t,e,r){var n=r(264)(!0);r(135)(String,"String",(function(t){this._t=String(t),this._i=0}),(function(){var t,e=this._t,r=this._i;return r>=e.length?{value:void 0,done:!0}:(t=n(e,r),this._i+=t.length,{value:t,done:!1})}))},function(t,e){t.exports={}},function(t,e,r){t.exports={default:r(286),__esModule:!0}},function(t,e,r){t.exports={default:r(287),__esModule:!0}},,function(t,e){t.exports=function(t){if("function"!=typeof t)throw TypeError(t+" is not a function!");return t}},function(t,e){t.exports=function(t,e){return{enumerable:!(1&t),configurable:!(2&t),writable:!(4&t),value:e}}},function(t,e){var r={}.toString;t.exports=function(t){return r.call(t).slice(8,-1)}},function(t,e){t.exports=!0},function(t,e){e.f={}.propertyIsEnumerable},function(t,e,r){var n=r(14).f,o=r(27),i=r(9)("toStringTag");t.exports=function(t,e,r){t&&!o(t=r?t:t.prototype,i)&&n(t,i,{configurable:!0,value:e})}},function(t,e,r){r(270);for(var n=r(8),o=r(21),i=r(32),a=r(9)("toStringTag"),c="CSSRuleList,CSSStyleDeclaration,CSSValueList,ClientRectList,DOMRectList,DOMStringList,DOMTokenList,DataTransferItemList,FileList,HTMLAllCollection,HTMLCollection,HTMLFormElement,HTMLSelectElement,MediaList,MimeTypeArray,NamedNodeMap,NodeList,PaintRequestList,Plugin,PluginArray,SVGLengthList,SVGNumberList,SVGPathSegList,SVGPointList,SVGStringList,SVGTransformList,SourceBufferList,StyleSheetList,TextTrackCueList,TextTrackList,TouchList".split(","),u=0;u<c.length;u++){var s=c[u],f=n[s],l=f&&f.prototype;l&&!l[a]&&o(l,a,s),i[s]=i.Array}},function(t,e,r){var n=r(18),o=r(200),i=r(201),a=r(17),c=r(45),u=r(136),s={},f={};(e=t.exports=function(t,e,r,l,p){var h,d,y,v,m=p?function(){return t}:u(t),g=n(r,l,e?2:1),b=0;if("function"!=typeof m)throw TypeError(t+" is not iterable!");if(i(m)){for(h=c(t.length);h>b;b++)if((v=e?g(a(d=t[b])[0],d[1]):g(t[b]))===s||v===f)return v}else for(y=m.call(t);!(d=y.next()).done;)if((v=o(y,g,d.value,e))===s||v===f)return v}).BREAK=s,e.RETURN=f},,function(t,e,r){var n=r(129),o=Math.min;t.exports=function(t){return t>0?o(n(t),9007199254740991):0}},function(t,e){var r=0,n=Math.random();t.exports=function(t){return"Symbol(".concat(void 0===t?"":t,")_",(++r+n).toString(36))}},function(t,e,r){var n=r(17),o=r(197),i=r(132),a=r(130)("IE_PROTO"),c=function(){},u=function(){var t,e=r(125)("iframe"),n=i.length;for(e.style.display="none",r(198).appendChild(e),e.src="javascript:",(t=e.contentWindow.document).open(),t.write("<script>document.F=Object<\/script>"),t.close(),u=t.F;n--;)delete u.prototype[i[n]];return u()};t.exports=Object.create||function(t,e){var r;return null!==t?(c.prototype=n(t),r=new c,c.prototype=null,r[a]=t):r=u(),void 0===e?r:o(r,e)}},function(t,e,r){var n=r(38),o=r(9)("toStringTag"),i="Arguments"==n(function(){return arguments}());t.exports=function(t){var e,r,a;return void 0===t?"Undefined":null===t?"Null":"string"==typeof(r=function(t,e){try{return t[e]}catch(t){}}(e=Object(t),o))?r:i?n(e):"Object"==(a=n(e))&&"function"==typeof e.callee?"Arguments":a}},function(t,e,r){t.exports={default:r(283),__esModule:!0}},,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,function(t,e,r){(function(e){var n=r(11),o=r(233),i=r(188),a={"Content-Type":"application/x-www-form-urlencoded"};function c(t,e){!n.isUndefined(t)&&n.isUndefined(t["Content-Type"])&&(t["Content-Type"]=e)}var u,s={transitional:{silentJSONParsing:!0,forcedJSONParsing:!0,clarifyTimeoutError:!1},adapter:(("undefined"!=typeof XMLHttpRequest||void 0!==e&&"[object process]"===Object.prototype.toString.call(e))&&(u=r(189)),u),transformRequest:[function(t,e){return o(e,"Accept"),o(e,"Content-Type"),n.isFormData(t)||n.isArrayBuffer(t)||n.isBuffer(t)||n.isStream(t)||n.isFile(t)||n.isBlob(t)?t:n.isArrayBufferView(t)?t.buffer:n.isURLSearchParams(t)?(c(e,"application/x-www-form-urlencoded;charset=utf-8"),t.toString()):n.isObject(t)||e&&"application/json"===e["Content-Type"]?(c(e,"application/json"),function(t,e,r){if(n.isString(t))try{return(0,JSON.parse)(t),n.trim(t)}catch(t){if("SyntaxError"!==t.name)throw t}return(0,JSON.stringify)(t)}(t)):t}],transformResponse:[function(t){var e=this.transitional,r=e&&e.silentJSONParsing,o=e&&e.forcedJSONParsing,a=!r&&"json"===this.responseType;if(a||o&&n.isString(t)&&t.length)try{return JSON.parse(t)}catch(t){if(a){if("SyntaxError"===t.name)throw i(t,this,"E_JSON_PARSE");throw t}}return t}],timeout:0,xsrfCookieName:"XSRF-TOKEN",xsrfHeaderName:"X-XSRF-TOKEN",maxContentLength:-1,maxBodyLength:-1,validateStatus:function(t){return t>=200&&t<300},headers:{common:{Accept:"application/json, text/plain, */*"}}};n.forEach(["delete","get","head"],(function(t){s.headers[t]={}})),n.forEach(["post","put","patch"],(function(t){s.headers[t]=n.merge(a)})),t.exports=s}).call(this,r(187))},function(t,e,r){var n=r(15),o=r(8).document,i=n(o)&&n(o.createElement);t.exports=function(t){return i?o.createElement(t):{}}},function(t,e,r){var n=r(15);t.exports=function(t,e){if(!n(t))return t;var r,o;if(e&&"function"==typeof(r=t.toString)&&!n(o=r.call(t)))return o;if("function"==typeof(r=t.valueOf)&&!n(o=r.call(t)))return o;if(!e&&"function"==typeof(r=t.toString)&&!n(o=r.call(t)))return o;throw TypeError("Can't convert object to primitive value")}},function(t,e){t.exports=function(t){if(null==t)throw TypeError("Can't call method on  "+t);return t}},function(t,e,r){var n=r(38);t.exports=Object("z").propertyIsEnumerable(0)?Object:function(t){return"String"==n(t)?t.split(""):Object(t)}},function(t,e){var r=Math.ceil,n=Math.floor;t.exports=function(t){return isNaN(t=+t)?0:(t>0?n:r)(t)}},function(t,e,r){var n=r(131)("keys"),o=r(46);t.exports=function(t){return n[t]||(n[t]=o(t))}},function(t,e,r){var n=r(2),o=r(8),i=o["__core-js_shared__"]||(o["__core-js_shared__"]={});(t.exports=function(t,e){return i[t]||(i[t]=void 0!==e?e:{})})("versions",[]).push({version:n.version,mode:r(39)?"pure":"global",copyright:"© 2020 Denis Pushkarev (zloirock.ru)"})},function(t,e){t.exports="constructor,hasOwnProperty,isPrototypeOf,propertyIsEnumerable,toLocaleString,toString,valueOf".split(",")},function(t,e,r){var n=r(5),o=r(2),i=r(26);t.exports=function(t,e){var r=(o.Object||{})[t]||Object[t],a={};a[t]=e(r),n(n.S+n.F*i((function(){r(1)})),"Object",a)}},function(t,e){e.f=Object.getOwnPropertySymbols},function(t,e,r){var n=r(39),o=r(5),i=r(196),a=r(21),c=r(32),u=r(265),s=r(41),f=r(199),l=r(9)("iterator"),p=!([].keys&&"next"in[].keys()),h=function(){return this};t.exports=function(t,e,r,d,y,v,m){u(r,e,d);var g,b,w,_=function(t){if(!p&&t in j)return j[t];switch(t){case"keys":case"values":return function(){return new r(this,t)}}return function(){return new r(this,t)}},x=e+" Iterator",S="values"==y,O=!1,j=t.prototype,E=j[l]||j["@@iterator"]||y&&j[y],k=E||_(y),P=y?S?_("entries"):k:void 0,A="Array"==e&&j.entries||E;if(A&&(w=f(A.call(new t)))!==Object.prototype&&w.next&&(s(w,x,!0),n||"function"==typeof w[l]||a(w,l,h)),S&&E&&"values"!==E.name&&(O=!0,k=function(){return E.call(this)}),n&&!m||!p&&!O&&j[l]||a(j,l,k),c[e]=k,c[x]=h,y)if(g={values:S?k:_("values"),keys:v?k:_("keys"),entries:P},m)for(b in g)b in j||i(j,b,g[b]);else o(o.P+o.F*(p||O),e,g);return g}},function(t,e,r){var n=r(48),o=r(9)("iterator"),i=r(32);t.exports=r(2).getIteratorMethod=function(t){if(null!=t)return t[o]||t["@@iterator"]||i[n(t)]}},function(t,e){},function(t,e){t.exports=function(t,e,r,n){if(!(t instanceof e)||void 0!==n&&n in t)throw TypeError(r+": incorrect invocation!");return t}},function(t,e,r){var n=r(36);function o(t){var e,r;this.promise=new t((function(t,n){if(void 0!==e||void 0!==r)throw TypeError("Bad Promise constructor");e=t,r=n})),this.resolve=n(e),this.reject=n(r)}t.exports.f=function(t){return new o(t)}},function(t,e,r){var n=r(21);t.exports=function(t,e,r){for(var o in e)r&&t[o]?t[o]=e[o]:n(t,o,e[o]);return t}},function(t,e,r){e.f=r(9)},function(e,r,n){var o=n(46)("meta"),i=n(15),a=n(27),c=n(14).f,u=0,s=Object.isExtensible||function(){return!0},f=!n(26)((function(){return s(Object.preventExtensions({}))})),l=function(t){c(t,o,{value:{i:"O"+ ++u,w:{}}})},p=e.exports={KEY:o,NEED:!1,fastKey:function(e,r){if(!i(e))return"symbol"==t(e)?e:("string"==typeof e?"S":"P")+e;if(!a(e,o)){if(!s(e))return"F";if(!r)return"E";l(e)}return e[o].i},getWeak:function(t,e){if(!a(t,o)){if(!s(t))return!0;if(!e)return!1;l(t)}return t[o].w},onFreeze:function(t){return f&&p.NEED&&s(t)&&!a(t,o)&&l(t),t}}},function(t,e,r){var n=r(8),o=r(2),i=r(39),a=r(141),c=r(14).f;t.exports=function(t){var e=o.Symbol||(o.Symbol=i?{}:n.Symbol||{});"_"==t.charAt(0)||t in e||c(e,t,{value:a.f(t)})}},function(t,e,r){var n=r(40),o=r(37),i=r(23),a=r(126),c=r(27),u=r(194),s=Object.getOwnPropertyDescriptor;e.f=r(12)?s:function(t,e){if(t=i(t),e=a(e,!0),u)try{return s(t,e)}catch(t){}if(c(t,e))return o(!n.f.call(t,e),t[e])}},,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,function(e,r,n){n.r(r),n.d(r,"getPreFetchFnKeysBySyncFnMap",(function(){return W})),n.d(r,"getSyncFnMapByApis",(function(){return G}));var o=n(224),i=n.n(o);function a(e){return(a="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)})(e)}function c(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function u(t,e){for(var r=0;r<e.length;r++){var n=e[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,n.key,n)}}function s(t,e,r){return e in t?Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}):t[e]=r,t}function f(t,e){var r=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);e&&(n=n.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),r.push.apply(r,n)}return r}function l(t){for(var e=1;e<arguments.length;e++){var r=null!=arguments[e]?arguments[e]:{};e%2?f(Object(r),!0).forEach((function(e){s(t,e,r[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(r)):f(Object(r)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(r,e))}))}return t}function p(t,e){if(null==t)return{};var r,n,o=function(t,e){if(null==t)return{};var r,n,o={},i=Object.keys(t);for(n=0;n<i.length;n++)r=i[n],e.indexOf(r)>=0||(o[r]=t[r]);return o}(t,e);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(t);for(n=0;n<i.length;n++)r=i[n],e.indexOf(r)>=0||Object.prototype.propertyIsEnumerable.call(t,r)&&(o[r]=t[r])}return o}function h(t,e){return function(t){if(Array.isArray(t))return t}(t)||function(t,e){var r=t&&("undefined"!=typeof Symbol&&t[Symbol.iterator]||t["@@iterator"]);if(null!=r){var n,o,i=[],a=!0,c=!1;try{for(r=r.call(t);!(a=(n=r.next()).done)&&(i.push(n.value),!e||i.length!==e);a=!0);}catch(t){c=!0,o=t}finally{try{a||null==r.return||r.return()}finally{if(c)throw o}}return i}}(t,e)||d(t,e)||function(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function d(t,e){if(t){if("string"==typeof t)return y(t,e);var r=Object.prototype.toString.call(t).slice(8,-1);return"Object"===r&&t.constructor&&(r=t.constructor.name),"Map"===r||"Set"===r?Array.from(t):"Arguments"===r||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)?y(t,e):void 0}}function y(t,e){(null==e||e>t.length)&&(e=t.length);for(var r=0,n=new Array(e);r<e;r++)n[r]=t[r];return n}var v=function t(e){return function(r){return Array.isArray(r)?r.map(e):O(Object.keys,t((function(t){return s({},t,e(r[t]))})),S)(r)}},m=function(t){return function(e){return e.join(t)}},g=function(t){return function(e){return e.concat(t)}},b=function(t){return v((function(e){return t[e]}))(Object.keys(t))},w=function(t,e){return function(r){return r.length?null==e?r.reduce(t):r.reduce(t,e):e}},_=w((function(t,e){return Array.isArray(e)?j(g,_)(e)(t):g(e)(t)}),[]),x=function(t,e){return l(l({},t),e)},S=w(x,{}),O=function(){for(var t=arguments.length,e=new Array(t),r=0;r<t;r++)e[r]=arguments[r];return 0===e.length?function(t){return t}:1===e.length?e[0]:e.reduce((function(t,e){return function(){return e(t.apply(void 0,arguments))}}))},j=function(){for(var t=arguments.length,e=new Array(t),r=0;r<t;r++)e[r]=arguments[r];return 0===e.length?function(t){return t}:1===e.length?e[0]:e.reduce((function(t,e){return function(){return t(e.apply(void 0,arguments))}}))},E=function(){return"undefined"!=typeof wx&&"function"==typeof wx.request},k=function(t){return"undefined"!=typeof FormData&&t instanceof FormData},P=function(t){for(var e=arguments.length,r=new Array(e>1?e-1:0),n=1;n<e;n++)r[n-1]=arguments[n];return"function"==typeof t?t.apply(void 0,r):t},A=function(t){return void 0===t},T=function(t){return function(){var e,r="production";if("test"!==r&&"production"!==r){for(var n=arguments.length,o=new Array(n),i=0;i<n;i++)o[i]=arguments[i];(e=console)[t].apply(e,["[TUA-API]:"].concat(o))}}},C={log:T("log"),warn:T("warn"),error:T("error")},M=["wx","axios","jsonp","custom"],L=["OPTIONS","GET","HEAD","POST","PUT","DELETE","TRACE","CONNECT"],I={"Content-Type":"application/x-www-form-urlencoded;charset=utf-8"},D="reqType or customFetch only!",N=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return O(Object.keys,v((function(e){return"".concat(encodeURIComponent(e),"=").concat(encodeURIComponent(t[e]))})),m("&"))(t)},F=function(t){var e=t.pathList,r=p(t,["pathList"]);return v((function(t){return l(l({},r),t)}))(e)};function R(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",r=null===t?"":String(t),n=null===e?"":String(e);return n?r.replace(/\/+$/,"")+"/"+n.replace(/^\/+/,""):r}var q=n(246),U=function(t,e){return t.startTime=Date.now(),e()},B=function(t,e){return e().then((function(){t.endTime=Date.now(),t.reqTime=Date.now()-t.startTime}))},V=function(t,e){return e().then((function(){var e=t.res.data;if(t.res.rawData=t.res.data,!e)return Promise.reject(Error("no data!"));if(Array.isArray(e)){var r=h(e,3),n=r[0],o=r[1],i=r[2];t.res.data={code:+n,data:o,msg:i}}else t.res.data=l(l({},e),{},{code:+e.code})}))},K=function(t,e){var r=t.req,n=r.args,o=r.params,i=r.commonParams;if("object"!==a(n))throw TypeError("the first parameter must be an object!");if(k(n)||Array.isArray(n))return t.req.reqParams=n,e();!function(t){var e=t.args,r=t.params,n=t.apiName;!Array.isArray(r)||Object.keys(e).length===r.length||C.warn("".concat(n,"：传递参数长度与 apiConfig 中配置的不同！请检查！"))}(t.req);var c=P(i,n);return t.req.reqParams=Array.isArray(o)?l(l({},c),n):l(l({},function(t){var e=t.args,r=void 0===e?{}:e,n=t.params,o=void 0===n?{}:n,i=t.apiName,c=t.commonParams,u=void 0===c?{}:c;return O(Object.keys,v((function(t){var e=o[t];return"object"===a(e)&&(e.isRequired||e.required)&&null==r[t]&&C.error(function(t,e){return"".concat(t,' must pass required param: "').concat(e,'"!')}(i,t)),s({},t,"object"===a(e)?"":e)})),w(x,u))(o)}(l(l({},t.req),{},{commonParams:c}))),n),e()},J=function(t,e){var r=t.req,n=r.path,o=r.prefix,i=r.reqParams,a=r.baseUrl,c=p(r,["path","prefix","reqParams","baseUrl"]),u=R(R(a,o),n),s=N(i),f=s?"".concat(u,"?").concat(s):u;return t.req.reqFnParams=l(l({url:u,baseUrl:a,fullUrl:f,reqParams:i},c),t.req.reqFnParams),e()},G=O(b,v(b),_,v((function(t){return s({},t.key,t)})),S),W=function(t){return O(Object.keys,(e=function(e){var r=t[e].params;return!Array.isArray(r)&&Object.keys(r).every((function(t){return"object"!==a(r[t])||!r[t].isRequired&&!r[t].required}))},function(t){return t.filter(e)}),v((function(t){return{key:t}})))(t);var e};C.log("Version: ".concat("1.7.0"));var z=function(){function t(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=e.host,n=e.baseUrl,o=void 0===n?r:n,i=e.reqType,a=e.middleware,u=void 0===a?[]:a,s=e.customFetch,f=e.axiosOptions,l=void 0===f?{}:f,p=e.jsonpOptions,h=void 0===p?{}:p,d=e.defaultErrorData,y=void 0===d?{code:999,msg:"出错啦！"}:d;if(c(this,t),this.baseUrl=o,this.reqType=void 0!==i?i.toLowerCase():E()?"wx":"axios",this.middleware=u,this.customFetch=s,this.axiosOptions=l,this.jsonpOptions=h,this.defaultErrorData=y,this._checkReqType(this.reqType),r&&C.warn("[host] will be deprecated, please use [baseUrl] instead!\n[host] 属性将被废弃, 请用 [baseUrl] 替代！"),i&&"custom"!==i&&s)throw TypeError(D);return this}var e,r;return e=t,(r=[{key:"use",value:function(t){if("function"!=typeof t)throw TypeError("middleware must be a function!");return this.middleware.push(t),this}},{key:"getApi",value:function(t){return O(F,v(this._getOneReqMap.bind(this)),S)(t)}},{key:"_reqFn",value:function(t){var e=t.url,r=t.mock,n=t.header,o=t.method,a=t.fullUrl,c=t.reqType,u=t.reqParams,s=t.callback,f=t.callbackName,h=t.axiosOptions,d=t.jsonpOptions,y=p(t,["url","mock","header","method","fullUrl","reqType","reqParams","callback","callbackName","axiosOptions","jsonpOptions"]);if(this._checkReqType(c),r){var v=l({},P(r,u));return Promise.resolve({data:v})}var m=o.toLowerCase(),g=c.toLowerCase();return"custom"===g?y.customFetch(l({url:e,data:u,method:m,header:n},y)):"wx"===g?function(t){var e,r=t.url,n=t.data,o=t.method,i=t.header,a=t.fullUrl,c=t.isShowLoading,u=void 0===c||c,s=t.showLoadingFn,f=void 0===s?function(){return wx.showLoading({title:"加载中"})}:s,h=t.hideLoadingFn,d=void 0===h?wx.hideLoading.bind(wx):h,y=p(t,["url","data","method","header","fullUrl","isShowLoading","showLoadingFn","hideLoadingFn"]);return"GET"===(o=o.toUpperCase())?C.log("Req Url: ".concat(a)):(C.log("Req Url: ".concat(r)),n&&Object.keys(n).length&&C.log("Req Data:",n)),u&&f(),-1===L.indexOf(o)?Promise.reject(Error(function(t){return'unknown method: "'.concat(t,'"!')}(o))):(e=wx.request,function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return new Promise((function(r,n){e(l({fail:n,success:r},t))}))})(l(l({},y),{},{url:r,data:n,header:i,method:o,complete:function(){u&&d(),y.complete&&y.complete()}}))}(l({url:e,fullUrl:a,data:u,method:m,header:n},y)):"axios"===g||"post"===m?function(t){var e=t.url,r=t.data,n=t.method,o=t.headers,a=t.crossDomain,c=void 0===a||a,u=t.withCredentials,s=void 0===u||u,f=t.transformRequest,h=p(t,["url","data","method","headers","crossDomain","withCredentials","transformRequest"]),d=k(r),y="post"===n.toLowerCase();return C.log("Req Url: ".concat(e)),r&&(Object.keys(r).length||d)&&C.log("Req Data:",r),A(f)&&(f=d?null:y?function(t){return JSON.stringify(t)}:N),A(o)&&(o=y?{"Content-Type":"application/json;charset=utf-8"}:I),i()(l({url:e,data:r,method:n,headers:o,crossDomain:c,withCredentials:s,transformRequest:f},h))}(l(l({},h),{},{url:"get"===m?a:e,data:"get"===m?{}:u,method:m,headers:n})):(d.charset=d.charset||"UTF-8",d.jsonpCallback=s||d.jsonpCallback,d.jsonpCallbackFunction=f||d.jsonpCallbackFunction,function(t){var e=t.url,r=t.jsonpOptions;return C.log("Jsonp Url: ".concat(e)),q(e,r).then((function(t){return t.json()})).then((function(t){return{data:t}}))}({url:a,jsonpOptions:d}))}},{key:"_checkReqType",value:function(t){if(-1===M.indexOf(t))throw TypeError(function(t){return'invalid reqType: "'.concat(t,'", ')+'support these reqTypes: ["'.concat(M.join('", "'),'"].')}(t))}},{key:"_getMiddlewareFn",value:function(t,e){var r=this,n=e?this.middleware.concat(t):t;return function(t){if(!Array.isArray(t))throw new TypeError("Middleware stack must be an array!");var e,r=function(t,e){var r="undefined"!=typeof Symbol&&t[Symbol.iterator]||t["@@iterator"];if(!r){if(Array.isArray(t)||(r=d(t))){r&&(t=r);var n=0,o=function(){};return{s:o,n:function(){return n>=t.length?{done:!0}:{done:!1,value:t[n++]}},e:function(t){throw t},f:o}}throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}var i,a=!0,c=!1;return{s:function(){r=r.call(t)},n:function(){var t=r.next();return a=t.done,t},e:function(t){c=!0,i=t},f:function(){try{a||null==r.return||r.return()}finally{if(c)throw i}}}}(t);try{for(r.s();!(e=r.n()).done;)if("function"!=typeof e.value)throw new TypeError("Middleware must be composed of functions!")}catch(t){r.e(t)}finally{r.f()}return function(e,r){var n=-1;return function o(i){if(i<=n)return Promise.reject(new Error("next() called multiple times"));n=i;var a=t[i];if(i===t.length&&(a=r),!a)return Promise.resolve();try{return Promise.resolve(a(e,o.bind(null,i+1)))}catch(t){return Promise.reject(t)}}(0)}}([U,K].concat(function(t){return function(t){if(Array.isArray(t))return y(t)}(t)||function(t){if("undefined"!=typeof Symbol&&null!=t[Symbol.iterator]||null!=t["@@iterator"])return Array.from(t)}(t)||d(t)||function(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}(n),[J,V,B,function(t,e){return e().then((function(){return r._reqFn(t.req.reqFnParams)})).catch((function(t){return{data:l({},r.defaultErrorData),error:t}})).then((function(e){t.res=e}))}]))}},{key:"_getOneReqMap",value:function(t){var e=this,r=t.type,n=t.method,o=void 0===n?r:n,i=t.mock,a=t.name,c=t.path,u=t.params,f=void 0===u?{}:u,d=t.prefix,y=t.afterFn,v=void 0===y?function(t){return h(t,1)[0]}:y,m=t.beforeFn,g=void 0===m?Promise.resolve.bind(Promise):m,b=t.middleware,w=void 0===b?[]:b,_=t.useGlobalMiddleware,x=void 0===_||_,S=p(t,["type","method","mock","name","path","params","prefix","afterFn","beforeFn","middleware","useGlobalMiddleware"]);r&&C.warn("[type] will be deprecated, please use [method] instead!\n[type] 属性将被废弃, 请用 [method] 替代！");var O=a||c;r=o=o||"get",S.reqType&&S.customFetch?("custom"!==S.reqType.toLowerCase()&&C.warn(D),S.reqType="custom"):S.customFetch||this.customFetch?S.reqType="custom":S.reqType=S.reqType||this.reqType,S.baseUrl=S.baseUrl||this.baseUrl,S.customFetch=S.customFetch||this.customFetch,S.axiosOptions=S.axiosOptions?l(l({},this.axiosOptions),S.axiosOptions):this.axiosOptions,S.jsonpOptions=S.jsonpOptions?l(l({},this.jsonpOptions),S.jsonpOptions):this.jsonpOptions;var j=function t(n){var o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},i=P(f,n=n||{}),a=l(l({type:r,path:c,params:i,prefix:d,apiName:O,fullPath:"".concat(d,"/").concat(c)},S),o);a.host=a.host||a.baseUrl,a.method=a.method||a.type,a.baseUrl=a.baseUrl||a.host;var u={req:l({args:n,mock:t.mock,reqFnParams:{}},a)},s=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};t.header&&(u.req.reqFnParams.header=t.header),t.params&&(u.req.params=Array.isArray(i)?t.params:l(l({},i),t.params))},p=e._getMiddlewareFn(w,x);return g().then(s).then((function(){return p(u)})).then((function(){return v([u.res.data,u])})).then((function(t){return u.res.error?Promise.reject(u.res.error):t||u.res.data}))};return j.key="".concat(d,"/").concat(O),j.mock=i,j.params=f,s({},O,j)}}])&&u(e.prototype,r),t}();r.default=z},function(t,e,r){t.exports=function(t,e){return function(){for(var r=new Array(arguments.length),n=0;n<r.length;n++)r[n]=arguments[n];return t.apply(e,r)}}},function(t,e,r){var n=r(11);function o(t){return encodeURIComponent(t).replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",").replace(/%20/g,"+").replace(/%5B/gi,"[").replace(/%5D/gi,"]")}t.exports=function(t,e,r){if(!e)return t;var i;if(r)i=r(e);else if(n.isURLSearchParams(e))i=e.toString();else{var a=[];n.forEach(e,(function(t,e){null!=t&&(n.isArray(t)?e+="[]":t=[t],n.forEach(t,(function(t){n.isDate(t)?t=t.toISOString():n.isObject(t)&&(t=JSON.stringify(t)),a.push(o(e)+"="+o(t))})))})),i=a.join("&")}if(i){var c=t.indexOf("#");-1!==c&&(t=t.slice(0,c)),t+=(-1===t.indexOf("?")?"?":"&")+i}return t}},function(t,e){var r,n,o=t.exports={};function i(){throw new Error("setTimeout has not been defined")}function a(){throw new Error("clearTimeout has not been defined")}function c(t){if(r===setTimeout)return setTimeout(t,0);if((r===i||!r)&&setTimeout)return r=setTimeout,setTimeout(t,0);try{return r(t,0)}catch(e){try{return r.call(null,t,0)}catch(e){return r.call(this,t,0)}}}!function(){try{r="function"==typeof setTimeout?setTimeout:i}catch(t){r=i}try{n="function"==typeof clearTimeout?clearTimeout:a}catch(t){n=a}}();var u,s=[],f=!1,l=-1;function p(){f&&u&&(f=!1,u.length?s=u.concat(s):l=-1,s.length&&h())}function h(){if(!f){var t=c(p);f=!0;for(var e=s.length;e;){for(u=s,s=[];++l<e;)u&&u[l].run();l=-1,e=s.length}u=null,f=!1,function(t){if(n===clearTimeout)return clearTimeout(t);if((n===a||!n)&&clearTimeout)return n=clearTimeout,clearTimeout(t);try{n(t)}catch(e){try{return n.call(null,t)}catch(e){return n.call(this,t)}}}(t)}}function d(t,e){this.fun=t,this.array=e}function y(){}o.nextTick=function(t){var e=new Array(arguments.length-1);if(arguments.length>1)for(var r=1;r<arguments.length;r++)e[r-1]=arguments[r];s.push(new d(t,e)),1!==s.length||f||c(h)},d.prototype.run=function(){this.fun.apply(null,this.array)},o.title="browser",o.browser=!0,o.env={},o.argv=[],o.version="",o.versions={},o.on=y,o.addListener=y,o.once=y,o.off=y,o.removeListener=y,o.removeAllListeners=y,o.emit=y,o.prependListener=y,o.prependOnceListener=y,o.listeners=function(t){return[]},o.binding=function(t){throw new Error("process.binding is not supported")},o.cwd=function(){return"/"},o.chdir=function(t){throw new Error("process.chdir is not supported")},o.umask=function(){return 0}},function(t,e,r){t.exports=function(t,e,r,n,o){return t.config=e,r&&(t.code=r),t.request=n,t.response=o,t.isAxiosError=!0,t.toJSON=function(){return{message:this.message,name:this.name,description:this.description,number:this.number,fileName:this.fileName,lineNumber:this.lineNumber,columnNumber:this.columnNumber,stack:this.stack,config:this.config,code:this.code}},t}},function(t,e,r){var n=r(11),o=r(234),i=r(235),a=r(186),c=r(236),u=r(239),s=r(240),f=r(190);t.exports=function(t){return new Promise((function(e,r){var l=t.data,p=t.headers,h=t.responseType;n.isFormData(l)&&delete p["Content-Type"];var d=new XMLHttpRequest;if(t.auth){var y=t.auth.username||"",v=t.auth.password?unescape(encodeURIComponent(t.auth.password)):"";p.Authorization="Basic "+btoa(y+":"+v)}var m=c(t.baseURL,t.url);function g(){if(d){var n="getAllResponseHeaders"in d?u(d.getAllResponseHeaders()):null,i={data:h&&"text"!==h&&"json"!==h?d.response:d.responseText,status:d.status,statusText:d.statusText,headers:n,config:t,request:d};o(e,r,i),d=null}}if(d.open(t.method.toUpperCase(),a(m,t.params,t.paramsSerializer),!0),d.timeout=t.timeout,"onloadend"in d?d.onloadend=g:d.onreadystatechange=function(){d&&4===d.readyState&&(0!==d.status||d.responseURL&&0===d.responseURL.indexOf("file:"))&&setTimeout(g)},d.onabort=function(){d&&(r(f("Request aborted",t,"ECONNABORTED",d)),d=null)},d.onerror=function(){r(f("Network Error",t,null,d)),d=null},d.ontimeout=function(){var e="timeout of "+t.timeout+"ms exceeded";t.timeoutErrorMessage&&(e=t.timeoutErrorMessage),r(f(e,t,t.transitional&&t.transitional.clarifyTimeoutError?"ETIMEDOUT":"ECONNABORTED",d)),d=null},n.isStandardBrowserEnv()){var b=(t.withCredentials||s(m))&&t.xsrfCookieName?i.read(t.xsrfCookieName):void 0;b&&(p[t.xsrfHeaderName]=b)}"setRequestHeader"in d&&n.forEach(p,(function(t,e){void 0===l&&"content-type"===e.toLowerCase()?delete p[e]:d.setRequestHeader(e,t)})),n.isUndefined(t.withCredentials)||(d.withCredentials=!!t.withCredentials),h&&"json"!==h&&(d.responseType=t.responseType),"function"==typeof t.onDownloadProgress&&d.addEventListener("progress",t.onDownloadProgress),"function"==typeof t.onUploadProgress&&d.upload&&d.upload.addEventListener("progress",t.onUploadProgress),t.cancelToken&&t.cancelToken.promise.then((function(t){d&&(d.abort(),r(t),d=null)})),l||(l=null),d.send(l)}))}},function(t,e,r){var n=r(188);t.exports=function(t,e,r,o,i){var a=new Error(t);return n(a,e,r,o,i)}},function(t,e,r){t.exports=function(t){return!(!t||!t.__CANCEL__)}},function(t,e,r){var n=r(11);t.exports=function(t,e){e=e||{};var r={},o=["url","method","data"],i=["headers","auth","proxy","params"],a=["baseURL","transformRequest","transformResponse","paramsSerializer","timeout","timeoutMessage","withCredentials","adapter","responseType","xsrfCookieName","xsrfHeaderName","onUploadProgress","onDownloadProgress","decompress","maxContentLength","maxBodyLength","maxRedirects","transport","httpAgent","httpsAgent","cancelToken","socketPath","responseEncoding"],c=["validateStatus"];function u(t,e){return n.isPlainObject(t)&&n.isPlainObject(e)?n.merge(t,e):n.isPlainObject(e)?n.merge({},e):n.isArray(e)?e.slice():e}function s(o){n.isUndefined(e[o])?n.isUndefined(t[o])||(r[o]=u(void 0,t[o])):r[o]=u(t[o],e[o])}n.forEach(o,(function(t){n.isUndefined(e[t])||(r[t]=u(void 0,e[t]))})),n.forEach(i,s),n.forEach(a,(function(o){n.isUndefined(e[o])?n.isUndefined(t[o])||(r[o]=u(void 0,t[o])):r[o]=u(void 0,e[o])})),n.forEach(c,(function(n){n in e?r[n]=u(t[n],e[n]):n in t&&(r[n]=u(void 0,t[n]))}));var f=o.concat(i).concat(a).concat(c),l=Object.keys(t).concat(Object.keys(e)).filter((function(t){return-1===f.indexOf(t)}));return n.forEach(l,s),r}},function(t,e,r){function n(t){this.message=t}n.prototype.toString=function(){return"Cancel"+(this.message?": "+this.message:"")},n.prototype.__CANCEL__=!0,t.exports=n},function(t,e,r){t.exports=!r(12)&&!r(26)((function(){return 7!=Object.defineProperty(r(125)("div"),"a",{get:function(){return 7}}).a}))},function(t,e,r){var n=r(27),o=r(23),i=r(252)(!1),a=r(130)("IE_PROTO");t.exports=function(t,e){var r,c=o(t),u=0,s=[];for(r in c)r!=a&&n(c,r)&&s.push(r);for(;e.length>u;)n(c,r=e[u++])&&(~i(s,r)||s.push(r));return s}},function(t,e,r){t.exports=r(21)},function(t,e,r){var n=r(14),o=r(17),i=r(29);t.exports=r(12)?Object.defineProperties:function(t,e){o(t);for(var r,a=i(e),c=a.length,u=0;c>u;)n.f(t,r=a[u++],e[r]);return t}},function(t,e,r){var n=r(8).document;t.exports=n&&n.documentElement},function(t,e,r){var n=r(27),o=r(28),i=r(130)("IE_PROTO"),a=Object.prototype;t.exports=Object.getPrototypeOf||function(t){return t=o(t),n(t,i)?t[i]:"function"==typeof t.constructor&&t instanceof t.constructor?t.constructor.prototype:t instanceof Object?a:null}},function(t,e,r){var n=r(17);t.exports=function(t,e,r,o){try{return o?e(n(r)[0],r[1]):e(r)}catch(e){var i=t.return;throw void 0!==i&&n(i.call(t)),e}}},function(t,e,r){var n=r(32),o=r(9)("iterator"),i=Array.prototype;t.exports=function(t){return void 0!==t&&(n.Array===t||i[o]===t)}},function(t,e,r){var n=r(9)("iterator"),o=!1;try{var i=[7][n]();i.return=function(){o=!0},Array.from(i,(function(){throw 2}))}catch(t){}t.exports=function(t,e){if(!e&&!o)return!1;var r=!1;try{var i=[7],a=i[n]();a.next=function(){return{done:r=!0}},i[n]=function(){return a},t(i)}catch(t){}return r}},function(t,e){t.exports=function(t,e){return{value:e,done:!!t}}},function(t,e,r){var n=r(17),o=r(36),i=r(9)("species");t.exports=function(t,e){var r,a=n(t).constructor;return void 0===a||null==(r=n(a)[i])?e:o(r)}},function(t,e,r){var n,o,i,a=r(18),c=r(273),u=r(198),s=r(125),f=r(8),l=f.process,p=f.setImmediate,h=f.clearImmediate,d=f.MessageChannel,y=f.Dispatch,v=0,m={},g=function(){var t=+this;if(m.hasOwnProperty(t)){var e=m[t];delete m[t],e()}},b=function(t){g.call(t.data)};p&&h||(p=function(t){for(var e=[],r=1;arguments.length>r;)e.push(arguments[r++]);return m[++v]=function(){c("function"==typeof t?t:Function(t),e)},n(v),v},h=function(t){delete m[t]},"process"==r(38)(l)?n=function(t){l.nextTick(a(g,t,1))}:y&&y.now?n=function(t){y.now(a(g,t,1))}:d?(i=(o=new d).port2,o.port1.onmessage=b,n=a(i.postMessage,i,1)):f.addEventListener&&"function"==typeof postMessage&&!f.importScripts?(n=function(t){f.postMessage(t+"","*")},f.addEventListener("message",b,!1)):n="onreadystatechange"in s("script")?function(t){u.appendChild(s("script")).onreadystatechange=function(){u.removeChild(this),g.call(t)}}:function(t){setTimeout(a(g,t,1),0)}),t.exports={set:p,clear:h}},function(t,e){t.exports=function(t){try{return{e:!1,v:t()}}catch(t){return{e:!0,v:t}}}},function(t,e,r){var n=r(17),o=r(15),i=r(139);t.exports=function(t,e){if(n(t),o(e)&&e.constructor===t)return e;var r=i.f(t);return(0,r.resolve)(e),r.promise}},function(t,e,r){var n=r(8),o=r(2),i=r(14),a=r(12),c=r(9)("species");t.exports=function(t){var e="function"==typeof o[t]?o[t]:n[t];a&&e&&!e[c]&&i.f(e,c,{configurable:!0,get:function(){return this}})}},function(t,e,r){var n=r(38);t.exports=Array.isArray||function(t){return"Array"==n(t)}},function(t,e,r){var n=r(195),o=r(132).concat("length","prototype");e.f=Object.getOwnPropertyNames||function(t){return n(t,o)}},,function(t,e,r){t.exports={default:r(326),__esModule:!0}},function(t,e,r){t.exports={default:r(329),__esModule:!0}},function(t,e,r){t.exports={default:r(331),__esModule:!0}},function(t,e,r){t.exports={default:r(333),__esModule:!0}},,,,,function(t,e,r){t.exports={default:r(341),__esModule:!0}},,function(t,e,r){t.exports={default:r(368),__esModule:!0}},function(t,e,r){var n=r(15);t.exports=function(t,e){if(!n(t)||t._t!==e)throw TypeError("Incompatible receiver, "+e+" required!");return t}},function(t,e,r){t.exports=r(228)},,,,function(t,e,r){var n=r(11),o=r(185),i=r(229),a=r(192);function c(t){var e=new i(t),r=o(i.prototype.request,e);return n.extend(r,i.prototype,e),n.extend(r,e),r}var u=c(r(124));u.Axios=i,u.create=function(t){return c(a(u.defaults,t))},u.Cancel=r(193),u.CancelToken=r(243),u.isCancel=r(191),u.all=function(t){return Promise.all(t)},u.spread=r(244),u.isAxiosError=r(245),t.exports=u,t.exports.default=u},function(t,e,r){var n=r(11),o=r(186),i=r(230),a=r(231),c=r(192),u=r(241),s=u.validators;function f(t){this.defaults=t,this.interceptors={request:new i,response:new i}}f.prototype.request=function(t){"string"==typeof t?(t=arguments[1]||{}).url=arguments[0]:t=t||{},(t=c(this.defaults,t)).method?t.method=t.method.toLowerCase():this.defaults.method?t.method=this.defaults.method.toLowerCase():t.method="get";var e=t.transitional;void 0!==e&&u.assertOptions(e,{silentJSONParsing:s.transitional(s.boolean,"1.0.0"),forcedJSONParsing:s.transitional(s.boolean,"1.0.0"),clarifyTimeoutError:s.transitional(s.boolean,"1.0.0")},!1);var r=[],n=!0;this.interceptors.request.forEach((function(e){"function"==typeof e.runWhen&&!1===e.runWhen(t)||(n=n&&e.synchronous,r.unshift(e.fulfilled,e.rejected))}));var o,i=[];if(this.interceptors.response.forEach((function(t){i.push(t.fulfilled,t.rejected)})),!n){var f=[a,void 0];for(Array.prototype.unshift.apply(f,r),f=f.concat(i),o=Promise.resolve(t);f.length;)o=o.then(f.shift(),f.shift());return o}for(var l=t;r.length;){var p=r.shift(),h=r.shift();try{l=p(l)}catch(t){h(t);break}}try{o=a(l)}catch(t){return Promise.reject(t)}for(;i.length;)o=o.then(i.shift(),i.shift());return o},f.prototype.getUri=function(t){return t=c(this.defaults,t),o(t.url,t.params,t.paramsSerializer).replace(/^\?/,"")},n.forEach(["delete","get","head","options"],(function(t){f.prototype[t]=function(e,r){return this.request(c(r||{},{method:t,url:e,data:(r||{}).data}))}})),n.forEach(["post","put","patch"],(function(t){f.prototype[t]=function(e,r,n){return this.request(c(n||{},{method:t,url:e,data:r}))}})),t.exports=f},function(t,e,r){var n=r(11);function o(){this.handlers=[]}o.prototype.use=function(t,e,r){return this.handlers.push({fulfilled:t,rejected:e,synchronous:!!r&&r.synchronous,runWhen:r?r.runWhen:null}),this.handlers.length-1},o.prototype.eject=function(t){this.handlers[t]&&(this.handlers[t]=null)},o.prototype.forEach=function(t){n.forEach(this.handlers,(function(e){null!==e&&t(e)}))},t.exports=o},function(t,e,r){var n=r(11),o=r(232),i=r(191),a=r(124);function c(t){t.cancelToken&&t.cancelToken.throwIfRequested()}t.exports=function(t){return c(t),t.headers=t.headers||{},t.data=o.call(t,t.data,t.headers,t.transformRequest),t.headers=n.merge(t.headers.common||{},t.headers[t.method]||{},t.headers),n.forEach(["delete","get","head","post","put","patch","common"],(function(e){delete t.headers[e]})),(t.adapter||a.adapter)(t).then((function(e){return c(t),e.data=o.call(t,e.data,e.headers,t.transformResponse),e}),(function(e){return i(e)||(c(t),e&&e.response&&(e.response.data=o.call(t,e.response.data,e.response.headers,t.transformResponse))),Promise.reject(e)}))}},function(t,e,r){var n=r(11),o=r(124);t.exports=function(t,e,r){var i=this||o;return n.forEach(r,(function(r){t=r.call(i,t,e)})),t}},function(t,e,r){var n=r(11);t.exports=function(t,e){n.forEach(t,(function(r,n){n!==e&&n.toUpperCase()===e.toUpperCase()&&(t[e]=r,delete t[n])}))}},function(t,e,r){var n=r(190);t.exports=function(t,e,r){var o=r.config.validateStatus;r.status&&o&&!o(r.status)?e(n("Request failed with status code "+r.status,r.config,null,r.request,r)):t(r)}},function(t,e,r){var n=r(11);t.exports=n.isStandardBrowserEnv()?{write:function(t,e,r,o,i,a){var c=[];c.push(t+"="+encodeURIComponent(e)),n.isNumber(r)&&c.push("expires="+new Date(r).toGMTString()),n.isString(o)&&c.push("path="+o),n.isString(i)&&c.push("domain="+i),!0===a&&c.push("secure"),document.cookie=c.join("; ")},read:function(t){var e=document.cookie.match(new RegExp("(^|;\\s*)("+t+")=([^;]*)"));return e?decodeURIComponent(e[3]):null},remove:function(t){this.write(t,"",Date.now()-864e5)}}:{write:function(){},read:function(){return null},remove:function(){}}},function(t,e,r){var n=r(237),o=r(238);t.exports=function(t,e){return t&&!n(e)?o(t,e):e}},function(t,e,r){t.exports=function(t){return/^([a-z][a-z\d\+\-\.]*:)?\/\//i.test(t)}},function(t,e,r){t.exports=function(t,e){return e?t.replace(/\/+$/,"")+"/"+e.replace(/^\/+/,""):t}},function(t,e,r){var n=r(11),o=["age","authorization","content-length","content-type","etag","expires","from","host","if-modified-since","if-unmodified-since","last-modified","location","max-forwards","proxy-authorization","referer","retry-after","user-agent"];t.exports=function(t){var e,r,i,a={};return t?(n.forEach(t.split("\n"),(function(t){if(i=t.indexOf(":"),e=n.trim(t.substr(0,i)).toLowerCase(),r=n.trim(t.substr(i+1)),e){if(a[e]&&o.indexOf(e)>=0)return;a[e]="set-cookie"===e?(a[e]?a[e]:[]).concat([r]):a[e]?a[e]+", "+r:r}})),a):a}},function(t,e,r){var n=r(11);t.exports=n.isStandardBrowserEnv()?function(){var t,e=/(msie|trident)/i.test(navigator.userAgent),r=document.createElement("a");function o(t){var n=t;return e&&(r.setAttribute("href",n),n=r.href),r.setAttribute("href",n),{href:r.href,protocol:r.protocol?r.protocol.replace(/:$/,""):"",host:r.host,search:r.search?r.search.replace(/^\?/,""):"",hash:r.hash?r.hash.replace(/^#/,""):"",hostname:r.hostname,port:r.port,pathname:"/"===r.pathname.charAt(0)?r.pathname:"/"+r.pathname}}return t=o(window.location.href),function(e){var r=n.isString(e)?o(e):e;return r.protocol===t.protocol&&r.host===t.host}}():function(){return!0}},function(e,r,n){var o=n(242),i={};["object","boolean","number","function","string","symbol"].forEach((function(e,r){i[e]=function(n){return t(n)===e||"a"+(r<1?"n ":" ")+e}}));var a={},c=o.version.split(".");function u(t,e){for(var r=e?e.split("."):c,n=t.split("."),o=0;o<3;o++){if(r[o]>n[o])return!0;if(r[o]<n[o])return!1}return!1}i.transitional=function(t,e,r){var n=e&&u(e);function i(t,e){return"[Axios v"+o.version+"] Transitional option '"+t+"'"+e+(r?". "+r:"")}return function(r,o,c){if(!1===t)throw new Error(i(o," has been removed in "+e));return n&&!a[o]&&(a[o]=!0,console.warn(i(o," has been deprecated since v"+e+" and will be removed in the near future"))),!t||t(r,o,c)}},e.exports={isOlderVersion:u,assertOptions:function(e,r,n){if("object"!=t(e))throw new TypeError("options must be an object");for(var o=Object.keys(e),i=o.length;i-- >0;){var a=o[i],c=r[a];if(c){var u=e[a],s=void 0===u||c(u,a,e);if(!0!==s)throw new TypeError("option "+a+" must be "+s)}else if(!0!==n)throw Error("Unknown option "+a)}},validators:i}},function(t){t.exports=JSON.parse('{"name":"axios","version":"0.21.4","description":"Promise based HTTP client for the browser and node.js","main":"index.js","scripts":{"test":"grunt test","start":"node ./sandbox/server.js","build":"NODE_ENV=production grunt build","preversion":"npm test","version":"npm run build && grunt version && git add -A dist && git add CHANGELOG.md bower.json package.json","postversion":"git push && git push --tags","examples":"node ./examples/server.js","coveralls":"cat coverage/lcov.info | ./node_modules/coveralls/bin/coveralls.js","fix":"eslint --fix lib/**/*.js"},"repository":{"type":"git","url":"https://github.com/axios/axios.git"},"keywords":["xhr","http","ajax","promise","node"],"author":"Matt Zabriskie","license":"MIT","bugs":{"url":"https://github.com/axios/axios/issues"},"homepage":"https://axios-http.com","devDependencies":{"coveralls":"^3.0.0","es6-promise":"^4.2.4","grunt":"^1.3.0","grunt-banner":"^0.6.0","grunt-cli":"^1.2.0","grunt-contrib-clean":"^1.1.0","grunt-contrib-watch":"^1.0.0","grunt-eslint":"^23.0.0","grunt-karma":"^4.0.0","grunt-mocha-test":"^0.13.3","grunt-ts":"^6.0.0-beta.19","grunt-webpack":"^4.0.2","istanbul-instrumenter-loader":"^1.0.0","jasmine-core":"^2.4.1","karma":"^6.3.2","karma-chrome-launcher":"^3.1.0","karma-firefox-launcher":"^2.1.0","karma-jasmine":"^1.1.1","karma-jasmine-ajax":"^0.1.13","karma-safari-launcher":"^1.0.0","karma-sauce-launcher":"^4.3.6","karma-sinon":"^1.0.5","karma-sourcemap-loader":"^0.3.8","karma-webpack":"^4.0.2","load-grunt-tasks":"^3.5.2","minimist":"^1.2.0","mocha":"^8.2.1","sinon":"^4.5.0","terser-webpack-plugin":"^4.2.3","typescript":"^4.0.5","url-search-params":"^0.10.0","webpack":"^4.44.2","webpack-dev-server":"^3.11.0"},"browser":{"./lib/adapters/http.js":"./lib/adapters/xhr.js"},"jsdelivr":"dist/axios.min.js","unpkg":"dist/axios.min.js","typings":"./index.d.ts","dependencies":{"follow-redirects":"^1.14.0"},"bundlesize":[{"path":"./dist/axios.min.js","threshold":"5kB"}]}')},function(t,e,r){var n=r(193);function o(t){if("function"!=typeof t)throw new TypeError("executor must be a function.");var e;this.promise=new Promise((function(t){e=t}));var r=this;t((function(t){r.reason||(r.reason=new n(t),e(r.reason))}))}o.prototype.throwIfRequested=function(){if(this.reason)throw this.reason},o.source=function(){var t;return{token:new o((function(e){t=e})),cancel:t}},t.exports=o},function(t,e,r){t.exports=function(t){return function(e){return t.apply(null,e)}}},function(e,r,n){e.exports=function(e){return"object"==t(e)&&!0===e.isAxiosError}},function(t,e,r){var n,o;void 0===(o="function"==typeof(n=function(t,e){var r="callback";function n(){return"jsonp_"+Date.now()+"_"+Math.ceil(1e5*Math.random())}function o(t){try{delete window[t]}catch(e){window[t]=void 0}}function i(t){var e=document.getElementById(t);e&&document.getElementsByTagName("head")[0].removeChild(e)}e.exports=function(t){var e=arguments.length<=1||void 0===arguments[1]?{}:arguments[1],a=t,c=e.timeout||5e3,u=e.jsonpCallback||r,s=void 0;return new Promise((function(r,f){var l=e.jsonpCallbackFunction||n(),p=u+"_"+l;window[l]=function(t){r({ok:!0,json:function(){return Promise.resolve(t)}}),s&&clearTimeout(s),i(p),o(l)},a+=-1===a.indexOf("?")?"?":"&";var h=document.createElement("script");h.setAttribute("src",""+a+u+"="+l),e.charset&&h.setAttribute("charset",e.charset),e.nonce&&h.setAttribute("nonce",e.nonce),e.referrerPolicy&&h.setAttribute("referrerPolicy",e.referrerPolicy),h.id=p,document.getElementsByTagName("head")[0].appendChild(h),s=setTimeout((function(){f(new Error("JSONP request to "+t+" timed out")),o(l),i(p),window[l]=function(){o(l)}}),c),h.onerror=function(){f(new Error("JSONP request to "+t+" failed")),o(l),i(p),s&&clearTimeout(s)}}))}})?n.apply(e,[e,t]):n)||(t.exports=o)},,function(t,e,r){r(249);var n=r(2).Object;t.exports=function(t,e,r){return n.defineProperty(t,e,r)}},function(t,e,r){var n=r(5);n(n.S+n.F*!r(12),"Object",{defineProperty:r(14).f})},function(t,e,r){r(251),t.exports=r(2).Object.keys},function(t,e,r){var n=r(28),o=r(29);r(133)("keys",(function(){return function(t){return o(n(t))}}))},function(t,e,r){var n=r(23),o=r(45),i=r(253);t.exports=function(t){return function(e,r,a){var c,u=n(e),s=o(u.length),f=i(a,s);if(t&&r!=r){for(;s>f;)if((c=u[f++])!=c)return!0}else for(;s>f;f++)if((t||f in u)&&u[f]===r)return t||f||0;return!t&&-1}}},function(t,e,r){var n=r(129),o=Math.max,i=Math.min;t.exports=function(t,e){return(t=n(t))<0?o(t+e,0):i(t,e)}},,,,,function(t,e,r){r(259),t.exports=r(2).Object.assign},function(t,e,r){var n=r(5);n(n.S+n.F,"Object",{assign:r(260)})},function(t,e,r){var n=r(12),o=r(29),i=r(134),a=r(40),c=r(28),u=r(128),s=Object.assign;t.exports=!s||r(26)((function(){var t={},e={},r=Symbol(),n="abcdefghijklmnopqrst";return t[r]=7,n.split("").forEach((function(t){e[t]=t})),7!=s({},t)[r]||Object.keys(s({},e)).join("")!=n}))?function(t,e){for(var r=c(t),s=arguments.length,f=1,l=i.f,p=a.f;s>f;)for(var h,d=u(arguments[f++]),y=l?o(d).concat(l(d)):o(d),v=y.length,m=0;v>m;)h=y[m++],n&&!p.call(d,h)||(r[h]=d[h]);return r}:s},,,function(t,e,r){r(31),r(266),t.exports=r(2).Array.from},function(t,e,r){var n=r(129),o=r(127);t.exports=function(t){return function(e,r){var i,a,c=String(o(e)),u=n(r),s=c.length;return u<0||u>=s?t?"":void 0:(i=c.charCodeAt(u))<55296||i>56319||u+1===s||(a=c.charCodeAt(u+1))<56320||a>57343?t?c.charAt(u):i:t?c.slice(u,u+2):a-56320+(i-55296<<10)+65536}}},function(t,e,r){var n=r(47),o=r(37),i=r(41),a={};r(21)(a,r(9)("iterator"),(function(){return this})),t.exports=function(t,e,r){t.prototype=n(a,{next:o(1,r)}),i(t,e+" Iterator")}},function(t,e,r){var n=r(18),o=r(5),i=r(28),a=r(200),c=r(201),u=r(45),s=r(267),f=r(136);o(o.S+o.F*!r(202)((function(t){Array.from(t)})),"Array",{from:function(t){var e,r,o,l,p=i(t),h="function"==typeof this?this:Array,d=arguments.length,y=d>1?arguments[1]:void 0,v=void 0!==y,m=0,g=f(p);if(v&&(y=n(y,d>2?arguments[2]:void 0,2)),null==g||h==Array&&c(g))for(r=new h(e=u(p.length));e>m;m++)s(r,m,v?y(p[m],m):p[m]);else for(l=g.call(p),r=new h;!(o=l.next()).done;m++)s(r,m,v?a(l,y,[o.value,m],!0):o.value);return r.length=m,r}})},function(t,e,r){var n=r(14),o=r(37);t.exports=function(t,e,r){e in t?n.f(t,e,o(0,r)):t[e]=r}},,function(t,e,r){r(137),r(31),r(42),r(272),r(276),r(277),t.exports=r(2).Promise},function(t,e,r){var n=r(271),o=r(203),i=r(32),a=r(23);t.exports=r(135)(Array,"Array",(function(t,e){this._t=a(t),this._i=0,this._k=e}),(function(){var t=this._t,e=this._k,r=this._i++;return!t||r>=t.length?(this._t=void 0,o(1)):o(0,"keys"==e?r:"values"==e?t[r]:[r,t[r]])}),"values"),i.Arguments=i.Array,n("keys"),n("values"),n("entries")},function(t,e){t.exports=function(){}},function(t,e,r){var n,o,i,a,c=r(39),u=r(8),s=r(18),f=r(48),l=r(5),p=r(15),h=r(36),d=r(138),y=r(43),v=r(204),m=r(205).set,g=r(274)(),b=r(139),w=r(206),_=r(275),x=r(207),S=u.TypeError,O=u.process,j=O&&O.versions,E=j&&j.v8||"",k=u.Promise,P="process"==f(O),A=function(){},T=o=b.f,C=!!function(){try{var t=k.resolve(1),e=(t.constructor={})[r(9)("species")]=function(t){t(A,A)};return(P||"function"==typeof PromiseRejectionEvent)&&t.then(A)instanceof e&&0!==E.indexOf("6.6")&&-1===_.indexOf("Chrome/66")}catch(t){}}(),M=function(t){var e;return!(!p(t)||"function"!=typeof(e=t.then))&&e},L=function(t,e){if(!t._n){t._n=!0;var r=t._c;g((function(){for(var n=t._v,o=1==t._s,i=0,a=function(e){var r,i,a,c=o?e.ok:e.fail,u=e.resolve,s=e.reject,f=e.domain;try{c?(o||(2==t._h&&N(t),t._h=1),!0===c?r=n:(f&&f.enter(),r=c(n),f&&(f.exit(),a=!0)),r===e.promise?s(S("Promise-chain cycle")):(i=M(r))?i.call(r,u,s):u(r)):s(n)}catch(t){f&&!a&&f.exit(),s(t)}};r.length>i;)a(r[i++]);t._c=[],t._n=!1,e&&!t._h&&I(t)}))}},I=function(t){m.call(u,(function(){var e,r,n,o=t._v,i=D(t);if(i&&(e=w((function(){P?O.emit("unhandledRejection",o,t):(r=u.onunhandledrejection)?r({promise:t,reason:o}):(n=u.console)&&n.error&&n.error("Unhandled promise rejection",o)})),t._h=P||D(t)?2:1),t._a=void 0,i&&e.e)throw e.v}))},D=function(t){return 1!==t._h&&0===(t._a||t._c).length},N=function(t){m.call(u,(function(){var e;P?O.emit("rejectionHandled",t):(e=u.onrejectionhandled)&&e({promise:t,reason:t._v})}))},F=function(t){var e=this;e._d||(e._d=!0,(e=e._w||e)._v=t,e._s=2,e._a||(e._a=e._c.slice()),L(e,!0))},R=function t(e){var r,n=this;if(!n._d){n._d=!0,n=n._w||n;try{if(n===e)throw S("Promise can't be resolved itself");(r=M(e))?g((function(){var o={_w:n,_d:!1};try{r.call(e,s(t,o,1),s(F,o,1))}catch(t){F.call(o,t)}})):(n._v=e,n._s=1,L(n,!1))}catch(e){F.call({_w:n,_d:!1},e)}}};C||(k=function(t){d(this,k,"Promise","_h"),h(t),n.call(this);try{t(s(R,this,1),s(F,this,1))}catch(t){F.call(this,t)}},(n=function(t){this._c=[],this._a=void 0,this._s=0,this._d=!1,this._v=void 0,this._h=0,this._n=!1}).prototype=r(140)(k.prototype,{then:function(t,e){var r=T(v(this,k));return r.ok="function"!=typeof t||t,r.fail="function"==typeof e&&e,r.domain=P?O.domain:void 0,this._c.push(r),this._a&&this._a.push(r),this._s&&L(this,!1),r.promise},catch:function(t){return this.then(void 0,t)}}),i=function(){var t=new n;this.promise=t,this.resolve=s(R,t,1),this.reject=s(F,t,1)},b.f=T=function(t){return t===k||t===a?new i(t):o(t)}),l(l.G+l.W+l.F*!C,{Promise:k}),r(41)(k,"Promise"),r(208)("Promise"),a=r(2).Promise,l(l.S+l.F*!C,"Promise",{reject:function(t){var e=T(this);return(0,e.reject)(t),e.promise}}),l(l.S+l.F*(c||!C),"Promise",{resolve:function(t){return x(c&&this===a?k:this,t)}}),l(l.S+l.F*!(C&&r(202)((function(t){k.all(t).catch(A)}))),"Promise",{all:function(t){var e=this,r=T(e),n=r.resolve,o=r.reject,i=w((function(){var r=[],i=0,a=1;y(t,!1,(function(t){var c=i++,u=!1;r.push(void 0),a++,e.resolve(t).then((function(t){u||(u=!0,r[c]=t,--a||n(r))}),o)})),--a||n(r)}));return i.e&&o(i.v),r.promise},race:function(t){var e=this,r=T(e),n=r.reject,o=w((function(){y(t,!1,(function(t){e.resolve(t).then(r.resolve,n)}))}));return o.e&&n(o.v),r.promise}})},function(t,e){t.exports=function(t,e,r){var n=void 0===r;switch(e.length){case 0:return n?t():t.call(r);case 1:return n?t(e[0]):t.call(r,e[0]);case 2:return n?t(e[0],e[1]):t.call(r,e[0],e[1]);case 3:return n?t(e[0],e[1],e[2]):t.call(r,e[0],e[1],e[2]);case 4:return n?t(e[0],e[1],e[2],e[3]):t.call(r,e[0],e[1],e[2],e[3])}return t.apply(r,e)}},function(t,e,r){var n=r(8),o=r(205).set,i=n.MutationObserver||n.WebKitMutationObserver,a=n.process,c=n.Promise,u="process"==r(38)(a);t.exports=function(){var t,e,r,s=function(){var n,o;for(u&&(n=a.domain)&&n.exit();t;){o=t.fn,t=t.next;try{o()}catch(n){throw t?r():e=void 0,n}}e=void 0,n&&n.enter()};if(u)r=function(){a.nextTick(s)};else if(!i||n.navigator&&n.navigator.standalone)if(c&&c.resolve){var f=c.resolve(void 0);r=function(){f.then(s)}}else r=function(){o.call(n,s)};else{var l=!0,p=document.createTextNode("");new i(s).observe(p,{characterData:!0}),r=function(){p.data=l=!l}}return function(n){var o={fn:n,next:void 0};e&&(e.next=o),t||(t=o,r()),e=o}}},function(t,e,r){var n=r(8).navigator;t.exports=n&&n.userAgent||""},function(t,e,r){var n=r(5),o=r(2),i=r(8),a=r(204),c=r(207);n(n.P+n.R,"Promise",{finally:function(t){var e=a(this,o.Promise||i.Promise),r="function"==typeof t;return this.then(r?function(r){return c(e,t()).then((function(){return r}))}:t,r?function(r){return c(e,t()).then((function(){throw r}))}:t)}})},function(t,e,r){var n=r(5),o=r(139),i=r(206);n(n.S,"Promise",{try:function(t){var e=o.f(this),r=i(t);return(r.e?e.reject:e.resolve)(r.v),e.promise}})},function(t,e,r){r(42),r(31),t.exports=r(279)},function(t,e,r){var n=r(48),o=r(9)("iterator"),i=r(32);t.exports=r(2).isIterable=function(t){var e=Object(t);return void 0!==e[o]||"@@iterator"in e||i.hasOwnProperty(n(e))}},function(t,e,r){r(42),r(31),t.exports=r(281)},function(t,e,r){var n=r(17),o=r(136);t.exports=r(2).getIterator=function(t){var e=o(t);if("function"!=typeof e)throw TypeError(t+" is not iterable!");return n(e.call(t))}},,function(t,e,r){r(284),t.exports=r(2).Object.entries},function(t,e,r){var n=r(5),o=r(285)(!0);n(n.S,"Object",{entries:function(t){return o(t)}})},function(t,e,r){var n=r(12),o=r(29),i=r(23),a=r(40).f;t.exports=function(t){return function(e){for(var r,c=i(e),u=o(c),s=u.length,f=0,l=[];s>f;)r=u[f++],n&&!a.call(c,r)||l.push(t?[r,c[r]]:c[r]);return l}}},function(t,e,r){r(31),r(42),t.exports=r(141).f("iterator")},function(t,e,r){r(288),r(137),r(291),r(292),t.exports=r(2).Symbol},function(e,r,n){var o=n(8),i=n(27),a=n(12),c=n(5),u=n(196),s=n(142).KEY,f=n(26),l=n(131),p=n(41),h=n(46),d=n(9),y=n(141),v=n(143),m=n(289),g=n(209),b=n(17),w=n(15),_=n(28),x=n(23),S=n(126),O=n(37),j=n(47),E=n(290),k=n(144),P=n(134),A=n(14),T=n(29),C=k.f,M=A.f,L=E.f,I=o.Symbol,D=o.JSON,N=D&&D.stringify,F=d("_hidden"),R=d("toPrimitive"),q={}.propertyIsEnumerable,U=l("symbol-registry"),B=l("symbols"),V=l("op-symbols"),K=Object.prototype,J="function"==typeof I&&!!P.f,G=o.QObject,W=!G||!G.prototype||!G.prototype.findChild,z=a&&f((function(){return 7!=j(M({},"a",{get:function(){return M(this,"a",{value:7}).a}})).a}))?function(t,e,r){var n=C(K,e);n&&delete K[e],M(t,e,r),n&&t!==K&&M(K,e,n)}:M,H=function(t){var e=B[t]=j(I.prototype);return e._k=t,e},$=J&&"symbol"==t(I.iterator)?function(e){return"symbol"==t(e)}:function(t){return t instanceof I},X=function t(e,r,n){return e===K&&t(V,r,n),b(e),r=S(r,!0),b(n),i(B,r)?(n.enumerable?(i(e,F)&&e[F][r]&&(e[F][r]=!1),n=j(n,{enumerable:O(0,!1)})):(i(e,F)||M(e,F,O(1,{})),e[F][r]=!0),z(e,r,n)):M(e,r,n)},Y=function(t,e){b(t);for(var r,n=m(e=x(e)),o=0,i=n.length;i>o;)X(t,r=n[o++],e[r]);return t},Q=function(t){var e=q.call(this,t=S(t,!0));return!(this===K&&i(B,t)&&!i(V,t))&&(!(e||!i(this,t)||!i(B,t)||i(this,F)&&this[F][t])||e)},Z=function(t,e){if(t=x(t),e=S(e,!0),t!==K||!i(B,e)||i(V,e)){var r=C(t,e);return!r||!i(B,e)||i(t,F)&&t[F][e]||(r.enumerable=!0),r}},tt=function(t){for(var e,r=L(x(t)),n=[],o=0;r.length>o;)i(B,e=r[o++])||e==F||e==s||n.push(e);return n},et=function(t){for(var e,r=t===K,n=L(r?V:x(t)),o=[],a=0;n.length>a;)!i(B,e=n[a++])||r&&!i(K,e)||o.push(B[e]);return o};J||(u((I=function(){if(this instanceof I)throw TypeError("Symbol is not a constructor!");var t=h(arguments.length>0?arguments[0]:void 0),e=function e(r){this===K&&e.call(V,r),i(this,F)&&i(this[F],t)&&(this[F][t]=!1),z(this,t,O(1,r))};return a&&W&&z(K,t,{configurable:!0,set:e}),H(t)}).prototype,"toString",(function(){return this._k})),k.f=Z,A.f=X,n(210).f=E.f=tt,n(40).f=Q,P.f=et,a&&!n(39)&&u(K,"propertyIsEnumerable",Q,!0),y.f=function(t){return H(d(t))}),c(c.G+c.W+c.F*!J,{Symbol:I});for(var rt="hasInstance,isConcatSpreadable,iterator,match,replace,search,species,split,toPrimitive,toStringTag,unscopables".split(","),nt=0;rt.length>nt;)d(rt[nt++]);for(var ot=T(d.store),it=0;ot.length>it;)v(ot[it++]);c(c.S+c.F*!J,"Symbol",{for:function(t){return i(U,t+="")?U[t]:U[t]=I(t)},keyFor:function(t){if(!$(t))throw TypeError(t+" is not a symbol!");for(var e in U)if(U[e]===t)return e},useSetter:function(){W=!0},useSimple:function(){W=!1}}),c(c.S+c.F*!J,"Object",{create:function(t,e){return void 0===e?j(t):Y(j(t),e)},defineProperty:X,defineProperties:Y,getOwnPropertyDescriptor:Z,getOwnPropertyNames:tt,getOwnPropertySymbols:et});var at=f((function(){P.f(1)}));c(c.S+c.F*at,"Object",{getOwnPropertySymbols:function(t){return P.f(_(t))}}),D&&c(c.S+c.F*(!J||f((function(){var t=I();return"[null]"!=N([t])||"{}"!=N({a:t})||"{}"!=N(Object(t))}))),"JSON",{stringify:function(t){for(var e,r,n=[t],o=1;arguments.length>o;)n.push(arguments[o++]);if(r=e=n[1],(w(e)||void 0!==t)&&!$(t))return g(e)||(e=function(t,e){if("function"==typeof r&&(e=r.call(this,t,e)),!$(e))return e}),n[1]=e,N.apply(D,n)}}),I.prototype[R]||n(21)(I.prototype,R,I.prototype.valueOf),p(I,"Symbol"),p(Math,"Math",!0),p(o.JSON,"JSON",!0)},function(t,e,r){var n=r(29),o=r(134),i=r(40);t.exports=function(t){var e=n(t),r=o.f;if(r)for(var a,c=r(t),u=i.f,s=0;c.length>s;)u.call(t,a=c[s++])&&e.push(a);return e}},function(e,r,n){var o=n(23),i=n(210).f,a={}.toString,c="object"==("undefined"==typeof window?"undefined":t(window))&&window&&Object.getOwnPropertyNames?Object.getOwnPropertyNames(window):[];e.exports.f=function(t){return c&&"[object Window]"==a.call(t)?function(t){try{return i(t)}catch(t){return c.slice()}}(t):i(o(t))}},function(t,e,r){r(143)("asyncIterator")},function(t,e,r){r(143)("observable")},,,,,,,,,,,,,,,,,,,,,,,,,,,,,function(e,r){var n;n=function(){return this}();try{n=n||new Function("return this")()}catch(e){"object"==("undefined"==typeof window?"undefined":t(window))&&(n=window)}e.exports=n},,,,,function(t,e,r){r(327),t.exports=r(2).Object.setPrototypeOf},function(t,e,r){var n=r(5);n(n.S,"Object",{setPrototypeOf:r(328).set})},function(t,e,r){var n=r(15),o=r(17),i=function(t,e){if(o(t),!n(e)&&null!==e)throw TypeError(e+": can't set as prototype!")};t.exports={set:Object.setPrototypeOf||("__proto__"in{}?function(t,e,n){try{(n=r(18)(Function.call,r(144).f(Object.prototype,"__proto__").set,2))(t,[]),e=!(t instanceof Array)}catch(t){e=!0}return function(t,r){return i(t,r),e?t.__proto__=r:n(t,r),t}}({},!1):void 0),check:i}},function(t,e,r){r(330);var n=r(2).Object;t.exports=function(t,e){return n.create(t,e)}},function(t,e,r){var n=r(5);n(n.S,"Object",{create:r(47)})},function(t,e,r){r(332),t.exports=r(2).Object.getPrototypeOf},function(t,e,r){var n=r(28),o=r(199);r(133)("getPrototypeOf",(function(){return function(t){return o(n(t))}}))},function(t,e,r){r(334);var n=r(2).Object;t.exports=function(t,e){return n.getOwnPropertyDescriptor(t,e)}},function(t,e,r){var n=r(23),o=r(144).f;r(133)("getOwnPropertyDescriptor",(function(){return function(t,e){return o(n(t),e)}}))},,,,,,,function(t,e,r){r(342);var n=r(2).Object;t.exports=function(t,e){return n.defineProperties(t,e)}},function(t,e,r){var n=r(5);n(n.S+n.F*!r(12),"Object",{defineProperties:r(197)})},,,,,,,,,,,,,,,,,,,,,,,,,,function(t,e,r){r(137),r(31),r(42),r(369),r(375),r(378),r(380),t.exports=r(2).Set},function(t,e,r){var n=r(370),o=r(223);t.exports=r(371)("Set",(function(t){return function(){return t(this,arguments.length>0?arguments[0]:void 0)}}),{add:function(t){return n.def(o(this,"Set"),t=0===t?0:t,t)}},n)},function(t,e,r){var n=r(14).f,o=r(47),i=r(140),a=r(18),c=r(138),u=r(43),s=r(135),f=r(203),l=r(208),p=r(12),h=r(142).fastKey,d=r(223),y=p?"_s":"size",v=function(t,e){var r,n=h(e);if("F"!==n)return t._i[n];for(r=t._f;r;r=r.n)if(r.k==e)return r};t.exports={getConstructor:function(t,e,r,s){var f=t((function(t,n){c(t,f,e,"_i"),t._t=e,t._i=o(null),t._f=void 0,t._l=void 0,t[y]=0,null!=n&&u(n,r,t[s],t)}));return i(f.prototype,{clear:function(){for(var t=d(this,e),r=t._i,n=t._f;n;n=n.n)n.r=!0,n.p&&(n.p=n.p.n=void 0),delete r[n.i];t._f=t._l=void 0,t[y]=0},delete:function(t){var r=d(this,e),n=v(r,t);if(n){var o=n.n,i=n.p;delete r._i[n.i],n.r=!0,i&&(i.n=o),o&&(o.p=i),r._f==n&&(r._f=o),r._l==n&&(r._l=i),r[y]--}return!!n},forEach:function(t){d(this,e);for(var r,n=a(t,arguments.length>1?arguments[1]:void 0,3);r=r?r.n:this._f;)for(n(r.v,r.k,this);r&&r.r;)r=r.p},has:function(t){return!!v(d(this,e),t)}}),p&&n(f.prototype,"size",{get:function(){return d(this,e)[y]}}),f},def:function(t,e,r){var n,o,i=v(t,e);return i?i.v=r:(t._l=i={i:o=h(e,!0),k:e,v:r,p:n=t._l,n:void 0,r:!1},t._f||(t._f=i),n&&(n.n=i),t[y]++,"F"!==o&&(t._i[o]=i)),t},getEntry:v,setStrong:function(t,e,r){s(t,e,(function(t,r){this._t=d(t,e),this._k=r,this._l=void 0}),(function(){for(var t=this._k,e=this._l;e&&e.r;)e=e.p;return this._t&&(this._l=e=e?e.n:this._t._f)?f(0,"keys"==t?e.k:"values"==t?e.v:[e.k,e.v]):(this._t=void 0,f(1))}),r?"entries":"values",!r,!0),l(e)}}},function(t,e,r){var n=r(8),o=r(5),i=r(142),a=r(26),c=r(21),u=r(140),s=r(43),f=r(138),l=r(15),p=r(41),h=r(14).f,d=r(372)(0),y=r(12);t.exports=function(t,e,r,v,m,g){var b=n[t],w=b,_=m?"set":"add",x=w&&w.prototype,S={};return y&&"function"==typeof w&&(g||x.forEach&&!a((function(){(new w).entries().next()})))?(w=e((function(e,r){f(e,w,t,"_c"),e._c=new b,null!=r&&s(r,m,e[_],e)})),d("add,clear,delete,forEach,get,has,set,keys,values,entries,toJSON".split(","),(function(t){var e="add"==t||"set"==t;!(t in x)||g&&"clear"==t||c(w.prototype,t,(function(r,n){if(f(this,w,t),!e&&g&&!l(r))return"get"==t&&void 0;var o=this._c[t](0===r?0:r,n);return e?this:o}))})),g||h(w.prototype,"size",{get:function(){return this._c.size}})):(w=v.getConstructor(e,t,m,_),u(w.prototype,r),i.NEED=!0),p(w,t),S[t]=w,o(o.G+o.W+o.F,S),g||v.setStrong(w,t,m),w}},function(t,e,r){var n=r(18),o=r(128),i=r(28),a=r(45),c=r(373);t.exports=function(t,e){var r=1==t,u=2==t,s=3==t,f=4==t,l=6==t,p=5==t||l,h=e||c;return function(e,c,d){for(var y,v,m=i(e),g=o(m),b=n(c,d,3),w=a(g.length),_=0,x=r?h(e,w):u?h(e,0):void 0;w>_;_++)if((p||_ in g)&&(v=b(y=g[_],_,m),t))if(r)x[_]=v;else if(v)switch(t){case 3:return!0;case 5:return y;case 6:return _;case 2:x.push(y)}else if(f)return!1;return l?-1:s||f?f:x}}},function(t,e,r){var n=r(374);t.exports=function(t,e){return new(n(t))(e)}},function(t,e,r){var n=r(15),o=r(209),i=r(9)("species");t.exports=function(t){var e;return o(t)&&("function"!=typeof(e=t.constructor)||e!==Array&&!o(e.prototype)||(e=void 0),n(e)&&null===(e=e[i])&&(e=void 0)),void 0===e?Array:e}},function(t,e,r){var n=r(5);n(n.P+n.R,"Set",{toJSON:r(376)("Set")})},function(t,e,r){var n=r(48),o=r(377);t.exports=function(t){return function(){if(n(this)!=t)throw TypeError(t+"#toJSON isn't generic");return o(this)}}},function(t,e,r){var n=r(43);t.exports=function(t,e){var r=[];return n(t,!1,r.push,r,e),r}},function(t,e,r){r(379)("Set")},function(t,e,r){var n=r(5);t.exports=function(t){n(n.S,t,{of:function(){for(var t=arguments.length,e=new Array(t);t--;)e[t]=arguments[t];return new this(e)}})}},function(t,e,r){r(381)("Set")},function(t,e,r){var n=r(5),o=r(36),i=r(18),a=r(43);t.exports=function(t){n(n.S,t,{from:function(t){var e,r,n,c,u=arguments[1];return o(this),(e=void 0!==u)&&o(u),null==t?new this:(r=[],e?(n=0,c=i(u,arguments[2],2),a(t,!1,(function(t){r.push(c(t,n++))}))):a(t,!1,r.push,r),new this(r))}})}},function(t,e,r){t.exports={default:r(383),__esModule:!0}},function(t,e,r){var n=r(2),o=n.JSON||(n.JSON={stringify:JSON.stringify});t.exports=function(t){return o.stringify.apply(o,arguments)}},,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,function(t,e,r){t.exports=r(430)},function(t,e,r){var n=function(){return this}()||Function("return this")(),o=n.regeneratorRuntime&&Object.getOwnPropertyNames(n).indexOf("regeneratorRuntime")>=0,i=o&&n.regeneratorRuntime;if(n.regeneratorRuntime=void 0,t.exports=r(431),o)n.regeneratorRuntime=i;else try{delete n.regeneratorRuntime}catch(t){n.regeneratorRuntime=void 0}},function(e,r){!function(r){var n=Object.prototype,o=n.hasOwnProperty,i="function"==typeof Symbol?Symbol:{},a=i.iterator||"@@iterator",c=i.asyncIterator||"@@asyncIterator",u=i.toStringTag||"@@toStringTag",s="object"==t(e),f=r.regeneratorRuntime;if(f)s&&(e.exports=f);else{(f=r.regeneratorRuntime=s?e.exports:{}).wrap=v;var l={},p={};p[a]=function(){return this};var h=Object.getPrototypeOf,d=h&&h(h(k([])));d&&d!==n&&o.call(d,a)&&(p=d);var y=w.prototype=g.prototype=Object.create(p);b.prototype=y.constructor=w,w.constructor=b,w[u]=b.displayName="GeneratorFunction",f.isGeneratorFunction=function(t){var e="function"==typeof t&&t.constructor;return!!e&&(e===b||"GeneratorFunction"===(e.displayName||e.name))},f.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,w):(t.__proto__=w,u in t||(t[u]="GeneratorFunction")),t.prototype=Object.create(y),t},f.awrap=function(t){return{__await:t}},_(x.prototype),x.prototype[c]=function(){return this},f.AsyncIterator=x,f.async=function(t,e,r,n){var o=new x(v(t,e,r,n));return f.isGeneratorFunction(e)?o:o.next().then((function(t){return t.done?t.value:o.next()}))},_(y),y[u]="Generator",y[a]=function(){return this},y.toString=function(){return"[object Generator]"},f.keys=function(t){var e=[];for(var r in t)e.push(r);return e.reverse(),function r(){for(;e.length;){var n=e.pop();if(n in t)return r.value=n,r.done=!1,r}return r.done=!0,r}},f.values=k,E.prototype={constructor:E,reset:function(t){if(this.prev=0,this.next=0,this.sent=this._sent=void 0,this.done=!1,this.delegate=null,this.method="next",this.arg=void 0,this.tryEntries.forEach(j),!t)for(var e in this)"t"===e.charAt(0)&&o.call(this,e)&&!isNaN(+e.slice(1))&&(this[e]=void 0)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(t){if(this.done)throw t;var e=this;function r(r,n){return a.type="throw",a.arg=t,e.next=r,n&&(e.method="next",e.arg=void 0),!!n}for(var n=this.tryEntries.length-1;n>=0;--n){var i=this.tryEntries[n],a=i.completion;if("root"===i.tryLoc)return r("end");if(i.tryLoc<=this.prev){var c=o.call(i,"catchLoc"),u=o.call(i,"finallyLoc");if(c&&u){if(this.prev<i.catchLoc)return r(i.catchLoc,!0);if(this.prev<i.finallyLoc)return r(i.finallyLoc)}else if(c){if(this.prev<i.catchLoc)return r(i.catchLoc,!0)}else{if(!u)throw new Error("try statement without catch or finally");if(this.prev<i.finallyLoc)return r(i.finallyLoc)}}}},abrupt:function(t,e){for(var r=this.tryEntries.length-1;r>=0;--r){var n=this.tryEntries[r];if(n.tryLoc<=this.prev&&o.call(n,"finallyLoc")&&this.prev<n.finallyLoc){var i=n;break}}i&&("break"===t||"continue"===t)&&i.tryLoc<=e&&e<=i.finallyLoc&&(i=null);var a=i?i.completion:{};return a.type=t,a.arg=e,i?(this.method="next",this.next=i.finallyLoc,l):this.complete(a)},complete:function(t,e){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&e&&(this.next=e),l},finish:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.finallyLoc===t)return this.complete(r.completion,r.afterLoc),j(r),l}},catch:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.tryLoc===t){var n=r.completion;if("throw"===n.type){var o=n.arg;j(r)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(t,e,r){return this.delegate={iterator:k(t),resultName:e,nextLoc:r},"next"===this.method&&(this.arg=void 0),l}}}function v(t,e,r,n){var o=e&&e.prototype instanceof g?e:g,i=Object.create(o.prototype),a=new E(n||[]);return i._invoke=function(t,e,r){var n="suspendedStart";return function(o,i){if("executing"===n)throw new Error("Generator is already running");if("completed"===n){if("throw"===o)throw i;return{value:void 0,done:!0}}for(r.method=o,r.arg=i;;){var a=r.delegate;if(a){var c=S(a,r);if(c){if(c===l)continue;return c}}if("next"===r.method)r.sent=r._sent=r.arg;else if("throw"===r.method){if("suspendedStart"===n)throw n="completed",r.arg;r.dispatchException(r.arg)}else"return"===r.method&&r.abrupt("return",r.arg);n="executing";var u=m(t,e,r);if("normal"===u.type){if(n=r.done?"completed":"suspendedYield",u.arg===l)continue;return{value:u.arg,done:r.done}}"throw"===u.type&&(n="completed",r.method="throw",r.arg=u.arg)}}}(t,r,a),i}function m(t,e,r){try{return{type:"normal",arg:t.call(e,r)}}catch(t){return{type:"throw",arg:t}}}function g(){}function b(){}function w(){}function _(t){["next","throw","return"].forEach((function(e){t[e]=function(t){return this._invoke(e,t)}}))}function x(e){var r;this._invoke=function(n,i){function a(){return new Promise((function(r,a){!function r(n,i,a,c){var u=m(e[n],e,i);if("throw"!==u.type){var s=u.arg,f=s.value;return f&&"object"==t(f)&&o.call(f,"__await")?Promise.resolve(f.__await).then((function(t){r("next",t,a,c)}),(function(t){r("throw",t,a,c)})):Promise.resolve(f).then((function(t){s.value=t,a(s)}),c)}c(u.arg)}(n,i,r,a)}))}return r=r?r.then(a,a):a()}}function S(t,e){var r=t.iterator[e.method];if(void 0===r){if(e.delegate=null,"throw"===e.method){if(t.iterator.return&&(e.method="return",e.arg=void 0,S(t,e),"throw"===e.method))return l;e.method="throw",e.arg=new TypeError("The iterator does not provide a 'throw' method")}return l}var n=m(r,t.iterator,e.arg);if("throw"===n.type)return e.method="throw",e.arg=n.arg,e.delegate=null,l;var o=n.arg;return o?o.done?(e[t.resultName]=o.value,e.next=t.nextLoc,"return"!==e.method&&(e.method="next",e.arg=void 0),e.delegate=null,l):o:(e.method="throw",e.arg=new TypeError("iterator result is not an object"),e.delegate=null,l)}function O(t){var e={tryLoc:t[0]};1 in t&&(e.catchLoc=t[1]),2 in t&&(e.finallyLoc=t[2],e.afterLoc=t[3]),this.tryEntries.push(e)}function j(t){var e=t.completion||{};e.type="normal",delete e.arg,t.completion=e}function E(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(O,this),this.reset(!0)}function k(t){if(t){var e=t[a];if(e)return e.call(t);if("function"==typeof t.next)return t;if(!isNaN(t.length)){var r=-1,n=function e(){for(;++r<t.length;)if(o.call(t,r))return e.value=t[r],e.done=!1,e;return e.value=void 0,e.done=!0,e};return n.next=n}}return{next:P}}function P(){return{value:void 0,done:!0}}}(function(){return this}()||Function("return this")())},,,,,,,,,,,,function(e,r,n){function o(e){return(o="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)})(e)}function i(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function a(t,e){for(var r=0;r<e.length;r++){var n=e[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,n.key,n)}}function c(t,e,r){return e in t?Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}):t[e]=r,t}function u(t){for(var e=1;e<arguments.length;e++){var r=null!=arguments[e]?arguments[e]:{},n=Object.keys(r);"function"==typeof Object.getOwnPropertySymbols&&(n=n.concat(Object.getOwnPropertySymbols(r).filter((function(t){return Object.getOwnPropertyDescriptor(r,t).enumerable})))),n.forEach((function(e){c(t,e,r[e])}))}return t}function s(t,e){if(null==t)return{};var r,n,o=function(t,e){if(null==t)return{};var r,n,o={},i=Object.keys(t);for(n=0;n<i.length;n++)r=i[n],e.indexOf(r)>=0||(o[r]=t[r]);return o}(t,e);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(t);for(n=0;n<i.length;n++)r=i[n],e.indexOf(r)>=0||Object.prototype.propertyIsEnumerable.call(t,r)&&(o[r]=t[r])}return o}function f(t){return function(t){if(Array.isArray(t)){for(var e=0,r=new Array(t.length);e<t.length;e++)r[e]=t[e];return r}}(t)||function(t){if(Symbol.iterator in Object(t)||"[object Arguments]"===Object.prototype.toString.call(t))return Array.from(t)}(t)||function(){throw new TypeError("Invalid attempt to spread non-iterable instance")}()}function l(t,e,r,n,o){var i={};return Object.keys(n).forEach((function(t){i[t]=n[t]})),i.enumerable=!!i.enumerable,i.configurable=!!i.configurable,("value"in i||i.initializer)&&(i.writable=!0),i=r.slice().reverse().reduce((function(r,n){return n(t,e,r)||r}),i),o&&void 0!==i.initializer&&(i.value=i.initializer?i.initializer.call(o):void 0,i.initializer=void 0),void 0===i.initializer&&(Object.defineProperty(t,e,i),i=null),i}n.r(r);var p,h=function(t){return function(){var e,r="production";if("test"!==r&&"production"!==r){for(var n=arguments.length,o=new Array(n),i=0;i<n;i++)o[i]=arguments[i];(e=console)[t].apply(e,["[TUA-STORAGE]:"].concat(o))}}},d={log:h("log"),warn:h("warn"),error:h("error")},y="Please input key or fullKey!",v="There is NO valid storageEngine specified! Please use:\n* {} (for Node.js)\n* wx (for Mini Program),\n* localStorage (for Web),\n* AsyncStorage (for React Native)\nas the storageEngine...Otherwise data would be saved in cache(Memory) and lost after reload...",m={wx:["setStorage","getStorage","removeStorage","setStorageSync","getStorageSync","getStorageInfo","removeStorageSync","getStorageInfoSync"],ls:["getItem","setItem","removeItem"],as:["getItem","setItem","getAllKeys","removeItem","multiRemove"]},g=function(t){return function(e,r,n){var o=n.value;return n.value=t(o),n}},b=g((function(t){return function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",r="string"==typeof e?{key:e}:e,n=r.key,o=void 0===n?"":n,i=r.fullKey,a=void 0===i?"":i;return""===o&&""===a?Promise.reject(Error(y)):t.call(this,e)}})),w=g((function(t){return function(e){var r=e.key,n=void 0===r?"":r,o=e.fullKey,i=void 0===o?"":o,a=e.syncParams,c=void 0===a?{}:a,f=s(e,["key","fullKey","syncParams"]),l=i||this._getQueryKeyStr({prefix:n,syncParams:c});return t.call(this,u({},f,{key:l,prefix:n,syncParams:c}))}})),_=function(t){return g((function(e){return function(r){var n=this;if(!Array.isArray(r))return e.call(this,r);var o=r.map((function(t){return e.call(n,t)}));return t?Promise.all(o):o}}))},x=_(!1),S=_(!0),O=g((function(t){return function(e){var r=e.data,n=e.expires,o=void 0===n?this.defaultExpires:n,i=s(e,["data","expires"]),a=this._isNeverExpired(o);if(!a&&o<=0)return Promise.resolve();var c={rawData:r,expires:a?this.neverExpireMark:Math.floor(Date.now()/1e3)+o};return t.call(this,u({},i,{dataToSave:c}))}})),j=function(t){return function(){return!t.apply(void 0,arguments)}},E=function(t){return"string"==typeof t?JSON.parse(t):t},k=JSON.stringify.bind(JSON),P=Promise.all.bind(Promise),A=Promise.reject.bind(Promise),T=Promise.resolve.bind(Promise);function C(){var t=this,e=this.SE,r=e.getItem,n=e.setItem,o=e.getAllKeys,i=e.removeItem,a=e.multiRemove,c=function(e){return e.bind(t.SE)},u=function(){throw Error("This storageEngine does not support Sync methods!")},s=c(r),f=c(o),l=c(i);return{_clear:function(e){return f().then(t._getKeysByWhiteList(e)).then(c(a)).catch(d.error)},_getItem:s,_setItem:function(t,e){return c(n)(t,k(e))},_getInfo:function(){return f().then((function(t){return{keys:t}}))},_getAllKeys:f,_removeItem:l,_clearSync:u,_getItemSync:u,_setItemSync:u,_getInfoSync:u,_removeItemSync:u}}function M(){var t=this,e=this.SE,r=e.getItem,n=e.setItem,o=e.removeItem,i=function(e){return function(){for(var r=arguments.length,n=new Array(r),o=0;o<r;o++)n[o]=arguments[o];return T(e.apply(t.SE,n))}},a=i(r),c=function(){return T(l())},u=i(o),s=o.bind(this.SE),l=function(){for(var e=t.SE,r=e.key,n=[],o=0,i=e.length;o<i;o++){var a=r.call(t.SE,o);n.push(a)}return n};return{_clear:function(e){var r=[].concat(f(e),f(t.whiteList)),n=function(t){return r.every((function(e){return!t.includes(e)}))};return c().then((function(t){return t.filter(n)})).then((function(t){return t.map((function(t){return u(t)}))})).then(P).catch(d.error)},_getItem:a,_getInfo:function(){return{keys:l()}},_setItem:function(t,e){return i(n)(t,k(e))},_getAllKeys:c,_removeItem:u,_clearSync:function(e){var r=l();t._getKeysByWhiteList(e)(r).map(s)},_getItemSync:function(e){return E(t.SE.getItem(e))},_setItemSync:function(e,r){return t.SE.setItem(e,k(r))},_getInfoSync:function(){return{keys:l()}},_removeItemSync:s}}function L(){var t=this,e=this.SE,r=e.getStorage,n=e.setStorage,o=e.removeStorage,i=e.getStorageInfo,a=function(e){return function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return new Promise((function(n,o){return e.call(t.SE,u({fail:o,success:n},r))}))}},c=a(o),s=a(r),f=a(n),l=function(t){return c({key:t})},p=function(){return h().then((function(t){return t.keys}))},h=a(i),d=this.SE.getStorageSync,y=this.SE.setStorageSync,v=this.SE.getStorageInfoSync,m=this.SE.removeStorageSync;return{_clear:function(e){return p().then(t._getKeysByWhiteList(e)).then((function(t){return t.map(l)})).then(P)},_setItem:function(t,e){return f({key:t,data:e})},_getItem:function(t){return s({key:t}).then((function(t){return t.data}))},_getInfo:h,_getAllKeys:p,_removeItem:l,_clearSync:function(e){var r=v().keys;t._getKeysByWhiteList(e)(r).map(m)},_setItemSync:y,_getItemSync:d,_getInfoSync:v,_removeItemSync:m}}d.log("Version: ".concat("1.8.2"));var I=(l((p=function(){function t(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=e.whiteList,n=void 0===r?[]:r,o=e.syncFnMap,a=void 0===o?Object.create(null):o,c=e.storageEngine,u=void 0===c?null:c,s=e.defaultExpires,f=void 0===s?30:s,l=e.neverExpireMark,p=void 0===l?null:l,h=e.storageKeyPrefix,d=void 0===h?"TUA_STORAGE_PREFIX: ":h,y=e.autoClearTime,v=void 0===y?60:y,m=e.isEnableAutoClear,g=void 0===m||m;if(i(this,t),this.SE=u,this.taskList=[],this.whiteList=n,this.syncFnMap=a,this.defaultExpires=f,this.neverExpireMark=p,this.storageKeyPrefix=d,this._cache=Object.create(null),this.SEMethods=this._getSEMethods(),g){var b=this._clearExpiredData.bind(this);setTimeout(b,0),setInterval(b,1e3*v)}}var e,r;return e=t,(r=[{key:"save",value:function(t){var e=t.key,r=t.dataToSave,n=t.isEnableCache;return(void 0===n||n)&&(this._cache[e]=r),this.SEMethods._setItem(e,r)}},{key:"saveSync",value:function(t){var e=t.key,r=t.dataToSave,n=t.isEnableCache,o=void 0===n||n;try{o&&(this._cache[e]=r),this.SEMethods._setItemSync(e,r)}catch(t){throw delete this._cache[e],t}}},{key:"load",value:function(t){var e=t.key,r=t.prefix,n=t.syncFn,o=void 0===n?this.syncFnMap[r]:n,i=s(t,["key","prefix","syncFn"]);return this._findData(u({key:e,syncFn:o},i))}},{key:"loadSync",value:function(t){var e=t.key,r=t.isEnableCache,n=void 0===r||r,o=this._cache[e],i=n&&o?o:this.SEMethods._getItemSync(e);if(i){var a=E(i),c=a.expires,u=a.rawData;return this._isDataExpired({expires:c})?void 0:u}}},{key:"clear",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];return this._clearFromCache(t),this.SEMethods._clear(t)}},{key:"clearSync",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];this._clearFromCache(t),this.SEMethods._clearSync(t)}},{key:"remove",value:function(t){var e=("object"===o(t)?t.fullKey:"")||this.storageKeyPrefix+t;return delete this._cache[e],this.SEMethods._removeItem(e)}},{key:"removeSync",value:function(t){var e=("object"===o(t)?t.fullKey:"")||this.storageKeyPrefix+t;delete this._cache[e],this.SEMethods._removeItemSync(e)}},{key:"getInfo",value:function(){return this.SEMethods._getInfo()}},{key:"getInfoSync",value:function(){return this.SEMethods._getInfoSync()}},{key:"_getAllCacheKeys",value:function(){return Object.keys(this._cache)}},{key:"_clearFromCache",value:function(t){var e=this,r=this._getAllCacheKeys();this._getKeysByWhiteList(t)(r).forEach((function(t){delete e._cache[t]}))}},{key:"_clearExpiredDataFromCache",value:function(){var t=this;this._getAllCacheKeys().filter((function(e){return t._isDataExpired(t._cache[e])})).map((function(e){delete t._cache[e]}))}},{key:"_clearExpiredData",value:function(){var t=this,e=this.SEMethods,r=e._getItem,n=e._getAllKeys,o=e._removeItem;return this._clearExpiredDataFromCache(),n().then((function(e){return e.map((function(e){return r(e).then(E).catch((function(){})).then(t._isDataExpired.bind(t)).then((function(t){return t?o(e):T()}))}))})).then(P)}},{key:"_findData",value:function(t){var e=this,r=t.key,n=t.isEnableCache,o=void 0===n||n,i=t.isForceUpdate,a=void 0!==i&&i,c=s(t,["key","isEnableCache","isForceUpdate"]);if(a)return this._loadData(u({key:r},c));var f=this._cache[r];return o&&f?this._loadData(u({key:r,cacheData:f},c)):this.SEMethods._getItem(r).catch((function(){return null})).then((function(t){return e._loadData(u({key:r,cacheData:t},c))}))}},{key:"_getSEMethods",value:function(){var t=this,e=function(){},r=function(){return T()},n=function(){return{keys:t._getAllCacheKeys()}},o={_clear:r,_setItem:r,_getItem:r,_getInfo:function(){return T(n())},_getAllKeys:function(){return T([])},_removeItem:r,_clearSync:e,_getInfoSync:n,_getItemSync:e,_setItemSync:e,_removeItemSync:e};if(!this.SE)return d.warn(v),o;var i=function(e){return!!t.SE[e]};if(m.wx.every(i))return L.call(this);var a=m.ls.filter(j(i)),c=m.as.filter(j(i)),u=m.wx.filter(j(i));if(a.length&&c.length&&u.length){if("{}"!==JSON.stringify(this.SE)){var s=function(t,e){return d.warn("Missing required apis for ".concat(e,":\n* ").concat(t.join("\n* ")))};s(a,"localStorage"),s(c,"AsyncStorage"),s(u,"wx"),d.warn(v)}return o}try{var f=this.SE.setItem("__TUA_STORAGE_TEST__","test"),l=!(!f||!f.then);return this.SE.removeItem("__TUA_STORAGE_TEST__"),l?C.call(this):M.call(this)}catch(t){return d.error(t),o}}},{key:"_getKeysByWhiteList",value:function(t){var e=[].concat(f(t),f(this.whiteList));return function(t){return t.filter((function(t){return e.every((function(e){return-1===t.indexOf(e)}))}))}}},{key:"_getQueryKeyStr",value:function(t){var e=t.prefix,r=t.syncParams;return this.storageKeyPrefix+(0===Object.keys(r).length?e:"".concat(e,"?").concat(function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return Object.keys(t).map((function(e){return"".concat(e,"=").concat(encodeURIComponent(t[e]))})).join("&")}(r)))}},{key:"_loadData",value:function(t){var e=this,r=t.key,n=t.syncFn,o=t.expires,i=t.cacheData,a=t.syncParams,c=t.syncOptions,l=void 0===c?[]:c,p=t.isAutoSave,h=void 0===p||p,y=function(){var t=function(t){return t.key===r},i=e.taskList.find(t),c=function(r){if(e.taskList=e.taskList.filter(j(t)),r)return d.error(r),A(r)};if(i)return i.task;var p=Array.isArray(l)?n.apply(void 0,[a].concat(f(l))):n(a,l);if(!p||!p.then)return A(Error("SyncFn MUST return a Promise!"));var y=p.then((function(t){return null==t.code&&null==t.data?{code:0,data:t}:u({},t,{code:+t.code||0})})).then((function(t){var n=t.code,i=s(t,["code"]);return c(),0===n&&h?(e.save({key:r.replace(e.storageKeyPrefix,""),data:u({code:n},i),expires:o}).catch(d.error),u({code:n},i)):u({code:n},i)})).catch(c);return e.taskList.push({key:r,task:y}),y},v=function(){return A(Error(k({key:r,syncFn:n})))};if(null==i)return n?y():v();var m=i=E(i),g=m.expires,b=m.rawData;return this._isDataExpired({expires:g})?n?y():v():T(b)}},{key:"_isDataExpired",value:function(t){if(!t)return!1;var e=t.expires,r=void 0===e?this.neverExpireMark:e;return!this._isNeverExpired(r)&&+r<Math.floor(Date.now()/1e3)}},{key:"_isNeverExpired",value:function(t){return t===this.neverExpireMark}}])&&a(e.prototype,r),t}()).prototype,"save",[S,b,w,O],Object.getOwnPropertyDescriptor(p.prototype,"save"),p.prototype),l(p.prototype,"saveSync",[S,b,w,O],Object.getOwnPropertyDescriptor(p.prototype,"saveSync"),p.prototype),l(p.prototype,"load",[S,b,w],Object.getOwnPropertyDescriptor(p.prototype,"load"),p.prototype),l(p.prototype,"loadSync",[x,b,w],Object.getOwnPropertyDescriptor(p.prototype,"loadSync"),p.prototype),l(p.prototype,"remove",[S,b],Object.getOwnPropertyDescriptor(p.prototype,"remove"),p.prototype),l(p.prototype,"removeSync",[x,b],Object.getOwnPropertyDescriptor(p.prototype,"removeSync"),p.prototype),p);I.install=function(t,e){t.prototype.$tuaStorage=new I(e)},r.default=I}]]); 
 			}); 
		define("app.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";try{require("./chunks/runtime"),require("./chunks/vendors"),require("./chunks/scripts")}catch(e){}(global.webpackJsonp=global.webpackJsonp||[]).push([[3],{121:function(e,a,t){t.r(a);var r=t(122),n=t.n(r);for(var s in r)["default"].indexOf(s)<0&&function(e){t.d(a,e,(function(){return r[e]}))}(s);a.default=n.a},122:function(e,a,t){Object.defineProperty(a,"__esModule",{value:!0});var r,n=(r=t(443))&&r.__esModule?r:{default:r},s=t(184),o=function(e){if(e&&e.__esModule)return e;var a={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(a[t]=e[t]);return a.default=e,a}(t(10)),l=t(3);t(444),a.default={globalConf:{matchDate:"",storage:new n.default({syncFnMap:(0,s.getSyncFnMapByApis)(o),whiteList:l.STORAGE_WHITELIST,storageEngine:wx,defaultExpires:l.DEFAULT_EXPIRE_TIME,storageKeyPrefix:l.STORAGE_KEY_PREFIX})},dataCache:{}}},123:function(e,a,t){},440:function(e,a,t){e.exports=t(441)},441:function(e,a,t){var r,n=(r=t(442))&&r.__esModule?r:{default:r};App(n.default)},442:function(e,a,t){t.r(a);var r=t(121);for(var n in r)["default"].indexOf(n)<0&&function(e){t.d(a,e,(function(){return r[e]}))}(n);t(445);var s=t(0),o=Object(s.a)(r.default,void 0,void 0,!1,null,null,null);a.default=o.exports},444:function(e,a,t){},445:function(e,a,t){var r=t(123);t.n(r).a},6:function(e){e.exports=JSON.parse('{"name":"sportsplus","version":"2.18.1","description":"","scripts":{"start":"tua-mp-service serve","build":"npm run clean && tua-mp-service build","wd":"cd src/searchWidget && wdcompile","clean":"rimraf dist/*"},"author":"omgweb","dependencies":{"js-md5":"^0.7.3","qqmap-wx-jssdk":"^1.0.0","tua-api":"^1.4.0","tua-mp":"^0.8.3","tua-storage":"^1.8.1"},"devDependencies":{"@tua-mp/service":"0.3.0","babel-loader":"^7.1.5","babel-plugin-transform-runtime":"^6.23.0","babel-preset-env":"^1.7.0","babel-preset-stage-0":"^6.24.1","babel-runtime":"6.26.0","css-loader":"1.0.1","file-loader":"1.1.11","miniprogram-api-typings":"^3.9.0","rimraf":"^3.0.0","sass-loader":"7.3.1","url-loader":"1.1.2","vue-loader":"15.7.1"}}')},7:function(e){e.exports=JSON.parse('{"pages":["pages/index/index","game","pages/news/news","pages/game/game","pages/team/team","pages/video/video","pages/player/player","pages/webview/webview","pages/calendar/calendar","pages/allmatch/allmatch","pages/searchResult/searchResult"],"tabBar":{"list":[{"text":"热门","pagePath":"pages/index/index","iconPath":"assets/tabbar/tab_hot_normal@3x.png","selectedIconPath":"assets/tabbar/tab_hot_press@3x.png"},{"text":"赛事","pagePath":"pages/allmatch/allmatch","iconPath":"assets/tabbar/tab_match_normal@3x.png","selectedIconPath":"assets/tabbar/tab_match_press@3x.png"}],"color":"#666666","selectedColor":"#2b7ffb","backgroundColor":"#ffffff"},"window":{"navigationBarBackgroundColor":"#0061B8","navigationBarTitleText":"腾讯体育+","backgroundColor":"#f3f3f7","backgroundTextStyle":"dark","enablePullDownRefresh":true},"debug":true,"networkTimeout":{"uploadFile":3000000}}')}},[[440,0,1,2]]]); 
 			}); 	require("app.js");
 		__wxRoute = 'comps/GameDetail/GameDetail';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'comps/GameDetail/GameDetail.js';	define("comps/GameDetail/GameDetail.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([[4],{155:function(n,t,e){var u=e(85),a=e.n(u);t.default=a.a},174:function(n,t,e){e.d(t,"a",(function(){return u})),e.d(t,"b",(function(){return a}));var u=function(){},a=[]},395:function(n,t,e){n.exports=e(396)},396:function(n,t,e){var u,a=e(4),o=(u=e(397))&&u.__esModule?u:{default:u};(0,a.TuaComp)(o.default)},397:function(n,t,e){e.r(t);var u=e(174),a=e(82);for(var o in a)["default"].indexOf(o)<0&&function(n){e.d(t,n,(function(){return a[n]}))}(o);e(398);var r=e(0),f=e(155),l=Object(r.a)(a.default,u.a,u.b,!1,null,null,null);"function"==typeof f.default&&Object(f.default)(l),t.default=l.exports},398:function(n,t,e){var u=e(84);e.n(u).a},82:function(n,t,e){e.r(t);var u=e(83),a=e.n(u);for(var o in u)["default"].indexOf(o)<0&&function(n){e.d(t,n,(function(){return u[n]}))}(o);t.default=a.a},83:function(n,t,e){Object.defineProperty(t,"__esModule",{value:!0}),t.default={props:{matchType:null,scoreDetail:Array,scoreFirstCol:Array},data:function(){return{}},methods:{}}},84:function(n,t,e){},85:function(n,t,e){n.exports=e.p+"comps/GameDetail/GameDetail.json"}},[[395,0,1]]]); 
 			}); 	require("comps/GameDetail/GameDetail.js");
 		__wxRoute = 'comps/GameHighlights/GameHighlights';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'comps/GameHighlights/GameHighlights.js';	define("comps/GameHighlights/GameHighlights.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([[5],{156:function(e,a,t){var n=t(89),i=t.n(n);a.default=i.a},175:function(e,a,t){t.d(a,"a",(function(){return n})),t.d(a,"b",(function(){return i}));var n=function(){},i=[]},399:function(e,a,t){e.exports=t(400)},400:function(e,a,t){var n,i=t(4),o=(n=t(401))&&n.__esModule?n:{default:n};(0,i.TuaComp)(o.default)},401:function(e,a,t){t.r(a);var n=t(175),i=t(86);for(var o in i)["default"].indexOf(o)<0&&function(e){t.d(a,e,(function(){return i[e]}))}(o);t(402);var r=t(0),s=t(156),u=Object(r.a)(i.default,n.a,n.b,!1,null,null,null);"function"==typeof s.default&&Object(s.default)(u),a.default=u.exports},402:function(e,a,t){var n=t(88);t.n(n).a},6:function(e){e.exports=JSON.parse('{"name":"sportsplus","version":"2.18.1","description":"","scripts":{"start":"tua-mp-service serve","build":"npm run clean && tua-mp-service build","wd":"cd src/searchWidget && wdcompile","clean":"rimraf dist/*"},"author":"omgweb","dependencies":{"js-md5":"^0.7.3","qqmap-wx-jssdk":"^1.0.0","tua-api":"^1.4.0","tua-mp":"^0.8.3","tua-storage":"^1.8.1"},"devDependencies":{"@tua-mp/service":"0.3.0","babel-loader":"^7.1.5","babel-plugin-transform-runtime":"^6.23.0","babel-preset-env":"^1.7.0","babel-preset-stage-0":"^6.24.1","babel-runtime":"6.26.0","css-loader":"1.0.1","file-loader":"1.1.11","miniprogram-api-typings":"^3.9.0","rimraf":"^3.0.0","sass-loader":"7.3.1","url-loader":"1.1.2","vue-loader":"15.7.1"}}')},7:function(e){e.exports=JSON.parse('{"pages":["pages/index/index","game","pages/news/news","pages/game/game","pages/team/team","pages/video/video","pages/player/player","pages/webview/webview","pages/calendar/calendar","pages/allmatch/allmatch","pages/searchResult/searchResult"],"tabBar":{"list":[{"text":"热门","pagePath":"pages/index/index","iconPath":"assets/tabbar/tab_hot_normal@3x.png","selectedIconPath":"assets/tabbar/tab_hot_press@3x.png"},{"text":"赛事","pagePath":"pages/allmatch/allmatch","iconPath":"assets/tabbar/tab_match_normal@3x.png","selectedIconPath":"assets/tabbar/tab_match_press@3x.png"}],"color":"#666666","selectedColor":"#2b7ffb","backgroundColor":"#ffffff"},"window":{"navigationBarBackgroundColor":"#0061B8","navigationBarTitleText":"腾讯体育+","backgroundColor":"#f3f3f7","backgroundTextStyle":"dark","enablePullDownRefresh":true},"debug":true,"networkTimeout":{"uploadFile":3000000}}')},86:function(e,a,t){t.r(a);var n=t(87),i=t.n(n);for(var o in n)["default"].indexOf(o)<0&&function(e){t.d(a,e,(function(){return n[e]}))}(o);a.default=i.a},87:function(e,a,t){var n,i=(n=t(16))&&n.__esModule?n:{default:n};Object.defineProperty(a,"__esModule",{value:!0});var o=i.default||function(e){for(var a=1;a<arguments.length;a++){var t=arguments[a];for(var n in t)Object.prototype.hasOwnProperty.call(t,n)&&(e[n]=t[n])}return e},r=t(10),s=t(1);a.default={props:{videoList:Object,videoOnPlayIdx:Object,videoTabClass:Array,curVid:String,videoListContainerWidth:String,videoListWidth:String},data:function(){return{vipConfig:{}}},computed:{iconTotalList:function(e){return e.videoList.totalList.map((function(a){return o({},a,{vipTagData:e.getVipTagData(a)})}))},iconPlaybackList:function(e){return e.videoList.playbackList.map((function(a){return o({},a,{vipTagData:e.getVipTagData(a)})}))}},mounted:function(){var e=this;(0,s.fetchDataByStorage)({key:r.initApi.vipConfig.key,expires:60}).then((function(a){e.vipConfig=a.content}))},methods:{getVipTagData:function(e){var a=e.iconType;return console.log({iconType:a}),this.vipConfig[a]||{}},changeVideoTab:function(e){this.$emit("changeVideoTab",e)},playNewVideo:function(e){this.$emit("playNewVideo",e)}}}},88:function(e,a,t){},89:function(e,a,t){e.exports=t.p+"comps/GameHighlights/GameHighlights.json"}},[[399,0,1,2]]]); 
 			}); 	require("comps/GameHighlights/GameHighlights.js");
 		__wxRoute = 'comps/GameMax/GameMax';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'comps/GameMax/GameMax.js';	define("comps/GameMax/GameMax.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([[6],{157:function(n,t,u){var a=u(93),e=u.n(a);t.default=e.a},176:function(n,t,u){u.d(t,"a",(function(){return a})),u.d(t,"b",(function(){return e}));var a=function(){},e=[]},403:function(n,t,u){n.exports=u(404)},404:function(n,t,u){var a,e=u(4),o=(a=u(405))&&a.__esModule?a:{default:a};(0,e.TuaComp)(o.default)},405:function(n,t,u){u.r(t);var a=u(176),e=u(90);for(var o in e)["default"].indexOf(o)<0&&function(n){u.d(t,n,(function(){return e[n]}))}(o);u(406);var f=u(0),r=u(157),l=Object(f.a)(e.default,a.a,a.b,!1,null,null,null);"function"==typeof r.default&&Object(r.default)(l),t.default=l.exports},406:function(n,t,u){var a=u(92);u.n(a).a},90:function(n,t,u){u.r(t);var a=u(91),e=u.n(a);for(var o in a)["default"].indexOf(o)<0&&function(n){u.d(t,n,(function(){return a[n]}))}(o);t.default=e.a},91:function(n,t,u){Object.defineProperty(t,"__esModule",{value:!0}),t.default={props:{teamInfo:null,maxPlayers:Array},data:function(){return{}},methods:{}}},92:function(n,t,u){},93:function(n,t,u){n.exports=u.p+"comps/GameMax/GameMax.json"}},[[403,0,1]]]); 
 			}); 	require("comps/GameMax/GameMax.js");
 		__wxRoute = 'comps/GameTeamStat/GameTeamStat';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'comps/GameTeamStat/GameTeamStat.js';	define("comps/GameTeamStat/GameTeamStat.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([[7],{158:function(n,t,a){var e=a(97),u=a.n(e);t.default=u.a},177:function(n,t,a){a.d(t,"a",(function(){return e})),a.d(t,"b",(function(){return u}));var e=function(){},u=[]},407:function(n,t,a){n.exports=a(408)},408:function(n,t,a){var e,u=a(4),o=(e=a(409))&&e.__esModule?e:{default:e};(0,u.TuaComp)(o.default)},409:function(n,t,a){a.r(t);var e=a(177),u=a(94);for(var o in u)["default"].indexOf(o)<0&&function(n){a.d(t,n,(function(){return u[n]}))}(o);a(410);var f=a(0),r=a(158),c=Object(f.a)(u.default,e.a,e.b,!1,null,null,null);"function"==typeof r.default&&Object(r.default)(c),t.default=c.exports},410:function(n,t,a){var e=a(96);a.n(e).a},94:function(n,t,a){a.r(t);var e=a(95),u=a.n(e);for(var o in e)["default"].indexOf(o)<0&&function(n){a.d(t,n,(function(){return e[n]}))}(o);t.default=u.a},95:function(n,t,a){Object.defineProperty(t,"__esModule",{value:!0}),t.default={props:{teamInfo:Object,teamStats:Array},data:function(){return{}},methods:{onTapTeam:function(n){this.$emit("onTapTeam",n)}}}},96:function(n,t,a){},97:function(n,t,a){n.exports=a.p+"comps/GameTeamStat/GameTeamStat.json"}},[[407,0,1]]]); 
 			}); 	require("comps/GameTeamStat/GameTeamStat.js");
 		__wxRoute = 'comps/MiniItem/MiniItem';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'comps/MiniItem/MiniItem.js';	define("comps/MiniItem/MiniItem.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([[8],{100:function(t,n,e){},101:function(t,n,e){t.exports=e.p+"comps/MiniItem/MiniItem.json"},159:function(t,n,e){var r=e(101),i=e.n(r);n.default=i.a},178:function(t,n,e){e.d(n,"a",(function(){return r})),e.d(n,"b",(function(){return i}));var r=function(){},i=[]},411:function(t,n,e){t.exports=e(412)},412:function(t,n,e){var r,i=e(4),a=(r=e(413))&&r.__esModule?r:{default:r};(0,i.TuaComp)(a.default)},413:function(t,n,e){e.r(n);var r=e(178),i=e(98);for(var a in i)["default"].indexOf(a)<0&&function(t){e.d(n,t,(function(){return i[t]}))}(a);e(414);var u=e(0),o=e(159),l=Object(u.a)(i.default,r.a,r.b,!1,null,null,null);"function"==typeof o.default&&Object(o.default)(l),n.default=l.exports},414:function(t,n,e){var r=e(100);e.n(r).a},98:function(t,n,e){e.r(n);var r=e(99),i=e.n(r);for(var a in r)["default"].indexOf(a)<0&&function(t){e.d(n,t,(function(){return r[t]}))}(a);n.default=i.a},99:function(t,n,e){var r=a(e(24)),i=a(e(25));Object.defineProperty(n,"__esModule",{value:!0});function a(t){return t&&t.__esModule?t:{default:t}}n.default={props:{gotoParamStr:String,title:String,matchDesc:String,matchType:null,livePeriod:null,matchState:String,matchStatus:String,liveTypeText:String,startTimeStamp:String,matchPeriod:String,leftId:null,leftName:String,leftGoal:String,leftBadge:String,rightId:null,rightName:String,rightGoal:String,rightBadge:String},computed:{startTimeDesc:function(){var t=function(t,n){if(Array.isArray(t))return t;if((0,r.default)(Object(t)))return function(t,n){var e=[],r=!0,a=!1,u=void 0;try{for(var o,l=(0,i.default)(t);!(r=(o=l.next()).done)&&(e.push(o.value),!n||e.length!==n);r=!0);}catch(t){a=!0,u=t}finally{try{!r&&l.return&&l.return()}finally{if(a)throw u}}return e}(t,n);throw new TypeError("Invalid attempt to destructure non-iterable instance")}(this.startTimeStamp.split(" "),1)[0];return"6"===this.matchPeriod&&t?t:this.startTimeStamp}},methods:{onTapTeam:function(t){this.$emit("onTapTeam",t)}}}}},[[411,0,1]]]); 
 			}); 	require("comps/MiniItem/MiniItem.js");
 		__wxRoute = 'comps/PrivatePopup/PrivatePopup';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'comps/PrivatePopup/PrivatePopup.js';	define("comps/PrivatePopup/PrivatePopup.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([[9],{102:function(e,t,a){a.r(t);var n=a(103),i=a.n(n);for(var o in n)["default"].indexOf(o)<0&&function(e){a.d(t,e,(function(){return n[e]}))}(o);t.default=i.a},103:function(e,t,a){Object.defineProperty(t,"__esModule",{value:!0});var n=a(10),i=a(1),o="privatePopup";t.default={data:function(){return{title:"",content:[],exitBtnText:"不同意并退出",closeBtnText:"我已阅读并同意",wrapVisible:!1,localVisible:!1}},watch:{localVisible:function(){this.localVisible?wx.hideTabBar():wx.showTabBar()}},mounted:function(){var e=this;getApp().globalConf.storage.loadSync({key:o})||(0,i.fetchDataByStorage)({key:n.mApi.getConfigData.key}).then((function(t){var a=t.data;a&&(0,i.tryCatch)((function(){var t=(JSON.parse(a)||{privatePopup:{}}).privatePopup,n=void 0===t?{}:t;e.wrapVisible=!0,e.localVisible=!0,e.title=n.title,e.content=n.content,e.exitBtnText=n.exitBtnText||e.exitBtnText,e.closeBtnText=n.closeBtnText||e.closeBtnText}))}))},methods:{exit:function(){var e=this;this.localVisible=!1,setTimeout((function(){e.wrapVisible=!1}),300),wx.exitMiniProgram()},close:function(){var e=this;getApp().globalConf.storage.saveSync({key:o,data:1,expires:null}),this.localVisible=!1,setTimeout((function(){e.wrapVisible=!1}),300)}}}},104:function(e,t,a){},105:function(e,t,a){e.exports=a.p+"comps/PrivatePopup/PrivatePopup.json"},160:function(e,t,a){var n=a(105),i=a.n(n);t.default=i.a},179:function(e,t,a){a.d(t,"a",(function(){return n})),a.d(t,"b",(function(){return i}));var n=function(){},i=[]},415:function(e,t,a){e.exports=a(416)},416:function(e,t,a){var n,i=a(4),o=(n=a(417))&&n.__esModule?n:{default:n};(0,i.TuaComp)(o.default)},417:function(e,t,a){a.r(t);var n=a(179),i=a(102);for(var o in i)["default"].indexOf(o)<0&&function(e){a.d(t,e,(function(){return i[e]}))}(o);a(418);var r=a(0),s=a(160),l=Object(r.a)(i.default,n.a,n.b,!1,null,null,null);"function"==typeof s.default&&Object(s.default)(l),t.default=l.exports},418:function(e,t,a){var n=a(104);a.n(n).a},6:function(e){e.exports=JSON.parse('{"name":"sportsplus","version":"2.18.1","description":"","scripts":{"start":"tua-mp-service serve","build":"npm run clean && tua-mp-service build","wd":"cd src/searchWidget && wdcompile","clean":"rimraf dist/*"},"author":"omgweb","dependencies":{"js-md5":"^0.7.3","qqmap-wx-jssdk":"^1.0.0","tua-api":"^1.4.0","tua-mp":"^0.8.3","tua-storage":"^1.8.1"},"devDependencies":{"@tua-mp/service":"0.3.0","babel-loader":"^7.1.5","babel-plugin-transform-runtime":"^6.23.0","babel-preset-env":"^1.7.0","babel-preset-stage-0":"^6.24.1","babel-runtime":"6.26.0","css-loader":"1.0.1","file-loader":"1.1.11","miniprogram-api-typings":"^3.9.0","rimraf":"^3.0.0","sass-loader":"7.3.1","url-loader":"1.1.2","vue-loader":"15.7.1"}}')},7:function(e){e.exports=JSON.parse('{"pages":["pages/index/index","game","pages/news/news","pages/game/game","pages/team/team","pages/video/video","pages/player/player","pages/webview/webview","pages/calendar/calendar","pages/allmatch/allmatch","pages/searchResult/searchResult"],"tabBar":{"list":[{"text":"热门","pagePath":"pages/index/index","iconPath":"assets/tabbar/tab_hot_normal@3x.png","selectedIconPath":"assets/tabbar/tab_hot_press@3x.png"},{"text":"赛事","pagePath":"pages/allmatch/allmatch","iconPath":"assets/tabbar/tab_match_normal@3x.png","selectedIconPath":"assets/tabbar/tab_match_press@3x.png"}],"color":"#666666","selectedColor":"#2b7ffb","backgroundColor":"#ffffff"},"window":{"navigationBarBackgroundColor":"#0061B8","navigationBarTitleText":"腾讯体育+","backgroundColor":"#f3f3f7","backgroundTextStyle":"dark","enablePullDownRefresh":true},"debug":true,"networkTimeout":{"uploadFile":3000000}}')}},[[415,0,1,2]]]); 
 			}); 	require("comps/PrivatePopup/PrivatePopup.js");
 		__wxRoute = 'comps/ScheduleItem/ScheduleItem';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'comps/ScheduleItem/ScheduleItem.js';	define("comps/ScheduleItem/ScheduleItem.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([[10],{106:function(e,a,t){t.r(a);var n=t(107),r=t.n(n);for(var o in n)["default"].indexOf(o)<0&&function(e){t.d(a,e,(function(){return n[e]}))}(o);a.default=r.a},107:function(e,a,t){Object.defineProperty(a,"__esModule",{value:!0});var n=t(10),r=t(1);a.default={props:{match:Object},data:function(){return{vipConfig:{}}},computed:{vipTagData:function(e){return e.vipConfig[e.match.iconType]||{}}},mounted:function(){var e=this;(0,r.fetchDataByStorage)({key:n.initApi.vipConfig.key,expires:60}).then((function(a){e.vipConfig=a.content}))}}},108:function(e,a,t){},109:function(e,a,t){e.exports=t.p+"comps/ScheduleItem/ScheduleItem.json"},161:function(e,a,t){var n=t(109),r=t.n(n);a.default=r.a},180:function(e,a,t){t.d(a,"a",(function(){return n})),t.d(a,"b",(function(){return r}));var n=function(){},r=[]},419:function(e,a,t){e.exports=t(420)},420:function(e,a,t){var n,r=t(4),o=(n=t(421))&&n.__esModule?n:{default:n};(0,r.TuaComp)(o.default)},421:function(e,a,t){t.r(a);var n=t(180),r=t(106);for(var o in r)["default"].indexOf(o)<0&&function(e){t.d(a,e,(function(){return r[e]}))}(o);t(422);var s=t(0),i=t(161),u=Object(s.a)(r.default,n.a,n.b,!1,null,null,null);"function"==typeof i.default&&Object(i.default)(u),a.default=u.exports},422:function(e,a,t){var n=t(108);t.n(n).a},6:function(e){e.exports=JSON.parse('{"name":"sportsplus","version":"2.18.1","description":"","scripts":{"start":"tua-mp-service serve","build":"npm run clean && tua-mp-service build","wd":"cd src/searchWidget && wdcompile","clean":"rimraf dist/*"},"author":"omgweb","dependencies":{"js-md5":"^0.7.3","qqmap-wx-jssdk":"^1.0.0","tua-api":"^1.4.0","tua-mp":"^0.8.3","tua-storage":"^1.8.1"},"devDependencies":{"@tua-mp/service":"0.3.0","babel-loader":"^7.1.5","babel-plugin-transform-runtime":"^6.23.0","babel-preset-env":"^1.7.0","babel-preset-stage-0":"^6.24.1","babel-runtime":"6.26.0","css-loader":"1.0.1","file-loader":"1.1.11","miniprogram-api-typings":"^3.9.0","rimraf":"^3.0.0","sass-loader":"7.3.1","url-loader":"1.1.2","vue-loader":"15.7.1"}}')},7:function(e){e.exports=JSON.parse('{"pages":["pages/index/index","game","pages/news/news","pages/game/game","pages/team/team","pages/video/video","pages/player/player","pages/webview/webview","pages/calendar/calendar","pages/allmatch/allmatch","pages/searchResult/searchResult"],"tabBar":{"list":[{"text":"热门","pagePath":"pages/index/index","iconPath":"assets/tabbar/tab_hot_normal@3x.png","selectedIconPath":"assets/tabbar/tab_hot_press@3x.png"},{"text":"赛事","pagePath":"pages/allmatch/allmatch","iconPath":"assets/tabbar/tab_match_normal@3x.png","selectedIconPath":"assets/tabbar/tab_match_press@3x.png"}],"color":"#666666","selectedColor":"#2b7ffb","backgroundColor":"#ffffff"},"window":{"navigationBarBackgroundColor":"#0061B8","navigationBarTitleText":"腾讯体育+","backgroundColor":"#f3f3f7","backgroundTextStyle":"dark","enablePullDownRefresh":true},"debug":true,"networkTimeout":{"uploadFile":3000000}}')}},[[419,0,1,2]]]); 
 			}); 	require("comps/ScheduleItem/ScheduleItem.js");
 		__wxRoute = 'comps/ScheduleList/ScheduleList';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'comps/ScheduleList/ScheduleList.js';	define("comps/ScheduleList/ScheduleList.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([[11],{110:function(t,e,n){n.r(e);var o=n(111),u=n.n(o);for(var a in o)["default"].indexOf(a)<0&&function(t){n.d(e,t,(function(){return o[t]}))}(a);e.default=u.a},111:function(t,e,n){Object.defineProperty(e,"__esModule",{value:!0}),e.default={props:{dates:{type:Array,default:[]},toView:{type:String,default:""},emptyStr:{type:String,default:"暂无数据"},dateDesc:{type:Array,default:[]},apiMatches:{type:Object,default:{}},scrollHeight:{type:Number,default:1e3},isPreNoMore:{type:Boolean,default:!1},isPostNoMore:{type:Boolean,default:!1},isEnableMore:{type:Boolean,default:!1}},methods:{_onTouchEnd:function(){this.triggerEvent("onTouchEnd")},_onTouchStart:function(){this.triggerEvent("onTouchStart")},_onScrollToLimit:function(t){var e=t.detail.direction;this.triggerEvent("onScrollToLimit",{direction:e})}}}},112:function(t,e,n){},113:function(t,e,n){t.exports=n.p+"comps/ScheduleList/ScheduleList.json"},162:function(t,e,n){var o=n(113),u=n.n(o);e.default=u.a},181:function(t,e,n){n.d(e,"a",(function(){return o})),n.d(e,"b",(function(){return u}));var o=function(){},u=[]},423:function(t,e,n){t.exports=n(424)},424:function(t,e,n){var o,u=n(4),a=(o=n(425))&&o.__esModule?o:{default:o};(0,u.TuaComp)(a.default)},425:function(t,e,n){n.r(e);var o=n(181),u=n(110);for(var a in u)["default"].indexOf(a)<0&&function(t){n.d(e,t,(function(){return u[t]}))}(a);n(426);var r=n(0),i=n(162),f=Object(r.a)(u.default,o.a,o.b,!1,null,null,null);"function"==typeof i.default&&Object(i.default)(f),e.default=f.exports},426:function(t,e,n){var o=n(112);n.n(o).a}},[[423,0,1]]]); 
 			}); 	require("comps/ScheduleList/ScheduleList.js");
 		__wxRoute = 'comps/TextLive/TextLive';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'comps/TextLive/TextLive.js';	define("comps/TextLive/TextLive.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([[12],{427:function(t,e,a){t.exports=a(428)},428:function(t,e,a){var n=s(a(429)),r=s(a(19)),i=s(a(24)),o=s(a(25));function s(t){return t&&t.__esModule?t:{default:t}}a(432);var d=a(4),l=a(10),c=a(3);function h(t){return function(){var e=t.apply(this,arguments);return new r.default((function(t,a){return function n(i,o){try{var s=e[i](o),d=s.value}catch(t){return void a(t)}if(!s.done)return r.default.resolve(d).then((function(t){n("next",t)}),(function(t){n("throw",t)}));t(d)}("next")}))}}var p,u,m=getApp().globalConf,f=["","https://mat1.gtimg.com/sports/sportAppWeb/newdcimg/hongpai.png","https://mat1.gtimg.com/sports/sportAppWeb/newdcimg/huangpai.png","https://mat1.gtimg.com/sports/sportAppWeb/newdcimg/huanren.png","https://mat1.gtimg.com/sports/sportAppWeb/newdcimg/football.png","https://mat1.gtimg.com/sports/sportAppWeb/newdcimg/shoushang.png","","https://mat1.gtimg.com/sports/sportAppWeb/newdcimg/dianqiu.png","https://mat1.gtimg.com/sports/sportAppWeb/newdcimg/wulong.png"],g=null;(0,d.TuaComp)({properties:{matchInfo:{type:Object,value:{}},gametab:{type:Object,value:{}},emptyStr:{type:String,value:"直播即将开始，敬请期待！"},mid:{type:String,value:""},scrollHeight:{type:String,value:"1000px"},updateFrequency:{type:Number,value:0}},data:{competitionId:"",matchId:"",textIndex:[],showedIndex:[],toLoadIndex:[],quarterList:[[]],pullDownLoad:!1,dataPending:!1,hasRendered:!1,isScrolling:!1,scrollTimer:null,showPlus:!1,autoLoadNewEventsTimer:null,isEnableMore:!1,isPostNoMore:!1,contentTop:0},ready:function(){var t=this,e=function(t,e){if(Array.isArray(t))return t;if((0,i.default)(Object(t)))return function(t,e){var a=[],n=!0,r=!1,i=void 0;try{for(var s,d=(0,o.default)(t);!(n=(s=d.next()).done)&&(a.push(s.value),!e||a.length!==e);n=!0);}catch(t){r=!0,i=t}finally{try{!n&&d.return&&d.return()}finally{if(r)throw i}}return a}(t,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")}(t.data.mid.split(":"),2),a=e[0],n=e[1];t.setData({competitionId:a,matchId:n}),t.data.gametab,t.fetchIndex(),g=setTimeout((function(){t.startRefresh()}),5e3)},detached:function(){this.stopRefresh(),clearTimeout(g)},methods:{handleTouchEnd:function(){},handleTouchStart:function(){},handleScroll:function(t){0===t.detail.scrollTop?(this.data.pullDownLoad=!1,this.startRefresh()):this.stopRefresh()},handleScrollToLimit:function(t){if("top"===t.detail.direction)this.data.pullDownLoad=!1,this.startRefresh();else{if(this.data.dataPending)return;this.data.pullDownLoad=!0,this.fetchDetail({matchId:this.data.matchId,competitionId:this.data.competitionId})}},fetchIndex:(u=h(n.default.mark((function t(){var e,a,r,i;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e=this.data,a=e.matchId,r=e.competitionId,t.next=4,m.storage.load({key:l.textLiveApi.index.key,expires:0,syncParams:{competitionId:r,matchId:a}});case 4:if(0!==(i=t.sent).code||this.data.dataPending){t.next=10;break}if(!(this.data.textIndex&&this.data.textIndex.length>=i.data.length)){t.next=8;break}return t.abrupt("return");case 8:this.setData({textIndex:i.data}),this.fetchDetail({matchId:a,competitionId:r});case 10:case"end":return t.stop()}}),t,this)}))),function(){return u.apply(this,arguments)}),detailIndexToLoad:function(){if(this.data.pullDownLoad&&this.data.showedIndex.length>0){if(this.data.textIndex.length===this.data.showedIndex.length)return[];for(var t=0;t<this.data.textIndex.length;t++)if(this.data.showedIndex[t]!==this.data.textIndex[t]){var e=this.data.textIndex.length<t+20?this.data.textIndex.length:t+20;return this.data.textIndex.slice(t,e)}}this.data.textIndex.length>20&&this.setData({isEnableMore:!0});var a=this.data.textIndex.length<20?this.data.textIndex.length:20;return this.data.textIndex.slice(0,a)},fetchDetail:(p=h(n.default.mark((function t(e){var a,r,i,o,s=e.matchId,d=e.competitionId;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!(this.data.textIndex.length>0)){t.next=19;break}if(a=this.detailIndexToLoad(),r=this.data.showedIndex,0!==a.length){t.next=6;break}return t.abrupt("return");case 6:return l.textLiveApi.detail.key,l.textLiveApi.index.key,t.next=9,m.storage.load({key:l.textLiveApi.detail.key,syncParams:{competitionId:d,matchId:s,ids:a.toString()}});case 9:i=t.sent,this.setData({dataPending:!1,toLoadIndex:a}),i&&0===i.code&&(this.data.pullDownLoad?(this.render({detailData:i.data}),r=r.concat(a)):(this.data.hasRendered?this.scrollUpRender({detailData:i.data}):this.render({detailData:i.data}),r=a)),o=!1,r.length,r.length>=this.data.textIndex.length&&(o=!0),this.setData({showedIndex:r,isPostNoMore:o}),t.next=19;break;case 19:case"end":return t.stop()}}),t,this)}))),function(t){return p.apply(this,arguments)}),scrollUpRender:function(t){var e=t.detailData,a=this,n=a.data.toLoadIndex.length,r=a.data.toLoadIndex.slice(-1)[0],i=a.data.showedIndex,o=a.data.quarterList.reduce((function(t,e){return t.concat(e)}));o[0],o[0]&&"1"===o[0].topIndex&&i.shift();for(var s=0;s<i.length;s++)if(i[s]===r){n=a.data.toLoadIndex.length-s;break}var d=a.data.toLoadIndex.slice(0,n-1),l=[];d.forEach((function(t){e[t]=a.eventPreprocess(e[t]),l.push(e[t])})),o[0]&&"1"===o[0].topIndex&&o.shift(),a.setData({quarterList:a.concatEvents(l.concat(o.slice(0,20-d.length))),showedIndex:i.slice(0,20)})},render:function(t){var e=t.detailData,a=this,n=this.data.quarterList.reduce((function(t,e){return t.concat(e)})),r=[],i=[];a.data.toLoadIndex,a.data.toLoadIndex.forEach((function(t){e[t]&&(e[t]=a.eventPreprocess(e[t]),"1"===e[t].topIndex?i.push(e[t]):r.push(e[t]))})),a.setData({quarterList:a.concatEvents(i.concat(n.concat(r))),hasRendered:!0,pullDownLoad:!1}),wx.hideLoading(),a.data.quarterList},startRefresh:function(){var t=this;t.stopRefresh();var e=c.livePeriod.IN===t.data.matchInfo.livePeriod?1e4:36e5,a=setInterval((function(){t.data.gametab.dict&&t.data.gametab.dict.status&&!1===t.data.gametab.dict.status.show||(t.data.isScrolling,t.data.dataPending,t.data.isScrolling||t.data.dataPending||t.fetchIndex())}),e);t.setData({autoLoadNewEventsTimer:a})},stopRefresh:function(){clearInterval(this.data.autoLoadNewEventsTimer)},eventPreprocess:function(t){if(t._processed)return t;var e=/\[(.+?)(\s(.+?))*?\]/g;if(t._processed=!0,this.data.matchInfo.matchType===c.gameType.BASKETBALL){if(t.teamId===this.data.matchInfo.leftId?t._teamBadgeSrc=this.data.matchInfo.leftBadge:t.teamId===this.data.matchInfo.rightId&&(t._teamBadgeSrc=this.data.matchInfo.rightBadge),"2"===t.ctype){var a=e.exec(t.content);a?t._teamName=a[1]:t.teamId===this.data.matchInfo.leftId?t._teamName=this.data.matchInfo.leftName:t.teamId===this.data.matchInfo.rightId&&(t._teamName=this.data.matchInfo.rightName),t._content=t.content.replace(e,"").trim()}}else t.event&&t.event.length>0&&(t._teamBadgeSrc=f[t.event[0]],t._teamBadgeSrc,"2"===t.ctype&&(t.teamId===this.data.matchInfo.leftId?t._teamName=this.data.matchInfo.leftName:t.teamId===this.data.matchInfo.rightId&&(t._teamName=this.data.matchInfo.rightName)));if(t.player&&t.player.icon&&t.player.icon.indexOf("http://")<0&&(t.player._playerIcon="//img1.gtimg.com"+t.player.icon),t.video&&t.video.duration&&(t.video._shortDuration=t.video.duration.slice(3)),t.page&&t.page.url){t.page.url;var n=t.page.url.replace(/^http:\/\//,"https://");t._url=encodeURIComponent(n)}return t},concatEvents:function(t){if(!t||t.length<2)return[t];var e=this.data.matchInfo.mid.split(":")[0]===c.leagueType.nba,a=this.data.matchInfo.matchType===c.gameType.FOOTBALL;if(!e&&!a)return[t];for(var n=[],r=t.length,i=t.length-1;i>0;i--)t[i].teamId&&t[i-1].teamId===t[i].teamId&&e&&(t[i]._hideTitle=!0,(t[i].plus||t[i]._showPlus)&&(t[i-1]._showPlus=!0)),t[i].quarter&&t[i-1].quarter!==t[i].quarter&&"1"!==t[i-1].topIndex&&(t[i]._showQuarter=!0,t[i].leftGoal||t[i].awayGoal||(t=this.findScore({events:t,i:i})),n.unshift(t.slice(i,r)),r=i);return t[0]._showQuarter=!0,c.livePeriod.IN,this.data.matchInfo.livePeriod,c.livePeriod.IN===this.data.matchInfo.livePeriod&&(t[0]._isCurrent=!0),t[0].leftGoal||t[0].awayGoal||(t=this.findScore({events:t,i:0})),n.unshift(t.slice(0,r)),n},findScore:function(t){for(var e=t.events,a=t.i,n=a+1;n<e.length;n++)if(e[n].awayGoal,e[n].leftGoal||e[n].awayGoal)return e[a].leftGoal=e[n].leftGoal,e[a].rightGoal=e[n].rightGoal,e[a].awayGoal=e[n].awayGoal,e[a].homeGoal=e[n].homeGoal,e[a].quarter=e[n].quarter,e;return e[0]._showQuarter=!1,e},previewImage:function(t){var e=t.target.dataset.src;wx.previewImage({urls:[e]})}}})},432:function(t,e,a){},6:function(t){t.exports=JSON.parse('{"name":"sportsplus","version":"2.18.1","description":"","scripts":{"start":"tua-mp-service serve","build":"npm run clean && tua-mp-service build","wd":"cd src/searchWidget && wdcompile","clean":"rimraf dist/*"},"author":"omgweb","dependencies":{"js-md5":"^0.7.3","qqmap-wx-jssdk":"^1.0.0","tua-api":"^1.4.0","tua-mp":"^0.8.3","tua-storage":"^1.8.1"},"devDependencies":{"@tua-mp/service":"0.3.0","babel-loader":"^7.1.5","babel-plugin-transform-runtime":"^6.23.0","babel-preset-env":"^1.7.0","babel-preset-stage-0":"^6.24.1","babel-runtime":"6.26.0","css-loader":"1.0.1","file-loader":"1.1.11","miniprogram-api-typings":"^3.9.0","rimraf":"^3.0.0","sass-loader":"7.3.1","url-loader":"1.1.2","vue-loader":"15.7.1"}}')},7:function(t){t.exports=JSON.parse('{"pages":["pages/index/index","game","pages/news/news","pages/game/game","pages/team/team","pages/video/video","pages/player/player","pages/webview/webview","pages/calendar/calendar","pages/allmatch/allmatch","pages/searchResult/searchResult"],"tabBar":{"list":[{"text":"热门","pagePath":"pages/index/index","iconPath":"assets/tabbar/tab_hot_normal@3x.png","selectedIconPath":"assets/tabbar/tab_hot_press@3x.png"},{"text":"赛事","pagePath":"pages/allmatch/allmatch","iconPath":"assets/tabbar/tab_match_normal@3x.png","selectedIconPath":"assets/tabbar/tab_match_press@3x.png"}],"color":"#666666","selectedColor":"#2b7ffb","backgroundColor":"#ffffff"},"window":{"navigationBarBackgroundColor":"#0061B8","navigationBarTitleText":"腾讯体育+","backgroundColor":"#f3f3f7","backgroundTextStyle":"dark","enablePullDownRefresh":true},"debug":true,"networkTimeout":{"uploadFile":3000000}}')}},[[427,0,1,2]]]); 
 			}); 	require("comps/TextLive/TextLive.js");
 		__wxRoute = 'comps/TuaImage/TuaImage';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'comps/TuaImage/TuaImage.js';	define("comps/TuaImage/TuaImage.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([[13],{114:function(t,n,e){e.r(n);var i=e(115),r=e.n(i);for(var u in i)["default"].indexOf(u)<0&&function(t){e.d(n,t,(function(){return i[t]}))}(u);n.default=r.a},115:function(t,n,e){Object.defineProperty(n,"__esModule",{value:!0}),n.default={props:{src:{type:null},errSrc:{type:String,default:"/assets/team-default.png"},width:{type:String,default:"48rpx"},height:{type:String,default:"48rpx"},styleStr:{type:String,default:""},imgMode:{type:String,default:"scaleToFill"}},data:function(){return{imgSrc:"",isLoading:!0}},computed:{imgStyleStr:function(){return"width: "+this.width+"; height: "+this.height+"; "+this.styleStr}},methods:{_onImageError:function(t){this.imgSrc=this.errSrc,this.$emit("onImageError",t)},_onImageLoad:function(t){this.isLoading=!1,this.$emit("onImageLoad",t)}}}},116:function(t,n,e){t.exports=e.p+"comps/TuaImage/TuaImage.json"},163:function(t,n,e){var i=e(116),r=e.n(i);n.default=r.a},182:function(t,n,e){e.d(n,"a",(function(){return i})),e.d(n,"b",(function(){return r}));var i=function(){},r=[]},433:function(t,n,e){t.exports=e(434)},434:function(t,n,e){var i,r=e(4),u=(i=e(435))&&i.__esModule?i:{default:i};(0,r.TuaComp)(u.default)},435:function(t,n,e){e.r(n);var i=e(182),r=e(114);for(var u in r)["default"].indexOf(u)<0&&function(t){e.d(n,t,(function(){return r[t]}))}(u);var a=e(0),o=e(163),f=Object(a.a)(r.default,i.a,i.b,!1,null,null,null);"function"==typeof o.default&&Object(o.default)(f),n.default=f.exports}},[[433,0,1]]]); 
 			}); 	require("comps/TuaImage/TuaImage.js");
 		__wxRoute = 'comps/VipTag/VipTag';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'comps/VipTag/VipTag.js';	define("comps/VipTag/VipTag.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([[14],{117:function(t,n,e){e.r(n);var u=e(118),i=e.n(u);for(var a in u)["default"].indexOf(a)<0&&function(t){e.d(n,t,(function(){return u[t]}))}(a);n.default=i.a},118:function(t,n,e){Object.defineProperty(n,"__esModule",{value:!0});n.default={name:"VIPTag",props:{desc:{type:null,default:""},type:{type:null,default:2},size:{type:null,default:8,validator:function(t){return t>=8&&t<=20}},icon:{type:null,default:""},ratio:{type:null,default:1},height:{type:null,default:12,validator:function(t){return t>0}}},computed:{scale:function(t){return t.size/12},isText:function(t){return 2==+t.type},className:function(t){return t.isText?"vip-tag-text":"vip-tag-icon"},showHeight:function(t){return t.height/t.scale},scaleStyle:function(){return"transform: scale("+this.scale+"); height: "+2*this.showHeight+"rpx; lineHeight: "+2*this.showHeight+"rpx"},iconStyle:function(){return"width: "+this.showHeight*(this.ratio||1)*2+"rpx; height: 100%"}}}},119:function(t,n,e){},120:function(t,n,e){t.exports=e.p+"comps/VipTag/VipTag.json"},164:function(t,n,e){var u=e(120),i=e.n(u);n.default=i.a},183:function(t,n,e){e.d(n,"a",(function(){return u})),e.d(n,"b",(function(){return i}));var u=function(){},i=[]},436:function(t,n,e){t.exports=e(437)},437:function(t,n,e){var u,i=e(4),a=(u=e(438))&&u.__esModule?u:{default:u};(0,i.TuaComp)(a.default)},438:function(t,n,e){e.r(n);var u=e(183),i=e(117);for(var a in i)["default"].indexOf(a)<0&&function(t){e.d(n,t,(function(){return i[t]}))}(a);e(439);var o=e(0),l=e(164),r=Object(o.a)(i.default,u.a,u.b,!1,null,null,null);"function"==typeof l.default&&Object(l.default)(r),n.default=r.exports},439:function(t,n,e){var u=e(119);e.n(u).a}},[[436,0,1]]]); 
 			}); 	require("comps/VipTag/VipTag.js");
 		__wxRoute = 'pages/index/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/index.js';	define("pages/index/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([[19],{151:function(t,e,a){var n=a(66),r=a.n(n);e.default=r.a},168:function(t,e,a){a.d(e,"a",(function(){return n})),a.d(e,"b",(function(){return r}));var n=function(){},r=[]},355:function(t,e,a){t.exports=a(356)},356:function(t,e,a){var n,r=a(4),i=(n=a(357))&&n.__esModule?n:{default:n};(0,r.TuaPage)(i.default)},357:function(t,e,a){a.r(e);var n=a(168),r=a(63);for(var i in r)["default"].indexOf(i)<0&&function(t){a.d(e,t,(function(){return r[t]}))}(i);a(358);var c=a(0),s=a(151),o=Object(c.a)(r.default,n.a,n.b,!1,null,null,null);"function"==typeof s.default&&Object(s.default)(o),e.default=o.exports},358:function(t,e,a){var n=a(65);a.n(n).a},6:function(t){t.exports=JSON.parse('{"name":"sportsplus","version":"2.18.1","description":"","scripts":{"start":"tua-mp-service serve","build":"npm run clean && tua-mp-service build","wd":"cd src/searchWidget && wdcompile","clean":"rimraf dist/*"},"author":"omgweb","dependencies":{"js-md5":"^0.7.3","qqmap-wx-jssdk":"^1.0.0","tua-api":"^1.4.0","tua-mp":"^0.8.3","tua-storage":"^1.8.1"},"devDependencies":{"@tua-mp/service":"0.3.0","babel-loader":"^7.1.5","babel-plugin-transform-runtime":"^6.23.0","babel-preset-env":"^1.7.0","babel-preset-stage-0":"^6.24.1","babel-runtime":"6.26.0","css-loader":"1.0.1","file-loader":"1.1.11","miniprogram-api-typings":"^3.9.0","rimraf":"^3.0.0","sass-loader":"7.3.1","url-loader":"1.1.2","vue-loader":"15.7.1"}}')},63:function(t,e,a){a.r(e);var n=a(64),r=a.n(n);for(var i in n)["default"].indexOf(i)<0&&function(t){a.d(e,t,(function(){return n[t]}))}(i);e.default=r.a},64:function(t,e,a){var n=l(a(49)),r=l(a(19)),i=l(a(13)),c=l(a(30)),s=l(a(24)),o=l(a(25)),u=l(a(16));Object.defineProperty(e,"__esModule",{value:!0});var d=u.default||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var n in a)Object.prototype.hasOwnProperty.call(a,n)&&(t[n]=a[n])}return t};function l(t){return t&&t.__esModule?t:{default:t}}var h=a(10),f=a(3),p=a(50),y=a(1);function g(t){if(Array.isArray(t)){for(var e=0,a=Array(t.length);e<t.length;e++)a[e]=t[e];return a}return(0,c.default)(t)}function v(t,e,a){return e in t?(0,i.default)(t,e,{value:a,enumerable:!0,configurable:!0,writable:!0}):t[e]=a,t}var m=getApp().globalConf,M=function(t){return(0,y.getMd)(t)+" "+(0,p.createKDateInstance)(t).format("w","ch")};e.default={data:function(){return{today:(0,y.getYyyyMMdd)(new Date),curday:"",toView:"",current:1,dayDesc:"",dayList:[],toViewTimer:null,enableToView:!0,contentHeight:1e3,cachedMatchMap:null,__current:1}},onLoad:function(t){var e=t.__realPath,a=function(t,e){var a={};for(var n in t)e.indexOf(n)>=0||Object.prototype.hasOwnProperty.call(t,n)&&(a[n]=t[n]);return a}(t,["__realPath"]);(0,y.navigateToRealPath)(e,a);var n=a.date,r=void 0===n?this.today:n;this.dayDesc=M(r),this.curday=r},onShow:function(){var t=this;(0,y.getWindowHeight)().then((function(e){t.contentHeight=e})),this.today=(0,y.getYyyyMMdd)(new Date),this.cachedMatchMap?this.fetchData(this.curday):this.loadIndexMatchMap()},onShareAppMessage:function(){return(0,y.getShareAppMessage)({title:"近期热门比赛",options:{date:this.curday}})},methods:{loadIndexMatchMap:function(){var t=this;return m.storage.load({key:"indexMatchMap",syncFn:function(){return r.default.resolve({})},expires:60}).then((function(e){var a=e.data;t.cachedMatchMap=a})).then((function(){return t.fetchData(t.curday,{isInit:!0})})).then((function(e){t.dayList=e}))},fetchData:function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},a=e.isNext,n=void 0===a||a,i=e.isInit,c=void 0!==i&&i,s=this.today,o=this.cachedMatchMap,u=(0,y.getYyyyMMdd)(t),d=s===u,l=o[u],h=[(0,y.getYyyyMMdd)((0,p.createKDateInstance)(u).jumpTo(0,0,-1)),u,(0,y.getYyyyMMdd)((0,p.createKDateInstance)(u).jumpTo(0,0,1))];if(!d&&l&&l.fullList)return l.fullList.length&&this.setToView(l.fullList.map((function(t){return l.matchMap[t]}))),r.default.resolve(c?h:u);var f=c?(0,y.getYyyyMMdd)((0,p.createKDateInstance)(u).jumpTo(0,0,-2)):n?(0,y.getYyyyMMdd)((0,p.createKDateInstance)(u).jumpTo(0,0,-1)):(0,y.getYyyyMMdd)((0,p.createKDateInstance)(u).jumpTo(0,0,-3));return this.fetchDataByStorage({today:s,curday:u,targetDay:f}).then((function(t){return c?h:t}))},fetchDataByStorage:function(t){var e=this,a=t.today,i=t.curday,c=t.targetDay;return m.storage.load({key:h.matchApi.hotMatchList.key,syncParams:{date:c},isAutoSave:a===i}).then((function(t){var e=t.code,a=t.data,i=(a=void 0===a?{}:a).matches;return 0!=e?r.default.reject():(0,n.default)(i).map((function(t){var e=function(t,e){if(Array.isArray(t))return t;if((0,s.default)(Object(t)))return function(t,e){var a=[],n=!0,r=!1,i=void 0;try{for(var c,s=(0,o.default)(t);!(n=(c=s.next()).done)&&(a.push(c.value),!e||a.length!==e);n=!0);}catch(t){r=!0,i=t}finally{try{!n&&s.return&&s.return()}finally{if(r)throw i}}return a}(t,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")}(t,2);return{curday:e[0],mdList:e[1].list.map(y.genScheduleOneMatchData)}}))})).then((function(t){return d({},e.cachedMatchMap,t.map((function(t){var e=t.curday,n=t.mdList;return{list:n.map((function(t){return t.mid})).slice(0,9),curday:e,fullList:n.map((function(t){return t.mid})),isLoaded:e===a,matchMap:n.reduce((function(t,e){return d({},t,v({},e.mid,e))}),{})}})).reduce((function(t,e){return d({},t,v({},e.curday,e))}),{}))})).then((function(t){if(!t[i])return{curday:i,cachedMatchMap:t};var a=t[i],n=a.fullList,r=a.matchMap;return e.setToView(n.map((function(t){return r[t]}))),{curday:i,cachedMatchMap:t}})).catch((function(){return{curday:i,cachedMatchMap:d({},e.cachedMatchMap,v({},i,{list:[],fullList:[],isLoaded:!0}))}})).then((function(t){var a=t.curday,n=t.cachedMatchMap;return e.cachedMatchMap=n,m.storage.save({key:"indexMatchMap",data:{data:n},expires:60}).catch(console.warn),a}))},handleChangeDay:function(t){var e=t.detail.current;clearTimeout(this.toViewTimer);var a=this.dayList[e],n=this.dayList.length-1;if(this.enableToView=!0,0===e){var r=(0,y.getYyyyMMdd)((0,p.createKDateInstance)(a).jumpTo(0,0,-1));this.dayDesc=M(a),this.curday=a,this.dayList=[r].concat(g(this.dayList)),this.current=1,this.__current=1,this.fetchData(r,{isNext:!1})}else if(e===n){var i=(0,y.getYyyyMMdd)((0,p.createKDateInstance)(a).jumpTo(0,0,1));this.dayDesc=M(a),this.curday=a,this.dayList=[].concat(g(this.dayList),[i]),this.current=this.dayList.length-2,this.__current=this.dayList.length-2,this.fetchData(i)}else{var c=this.dayList[e];this.dayDesc=M(c),this.curday=c,this.__current=e,this.fetchData(c)}},handleScrollToLower:function(){var t=this.today,e=this.curday,a=this.cachedMatchMap[e],n=a.list,r=a.fullList;a.isLoaded||t!==e&&n.length!==r.length&&(wx.showLoading({title:"加载中"}),this.cachedMatchMap[e].isLoaded=!0,setTimeout(wx.hideLoading,f.MIN_LOADING_TIME))},setToView:function(t){var e=this,a=this.curday,n=this.today,r=t.find((function(t){return t.isInPlay})),i=t.slice().reverse().find((function(t){return 2==+t.livePeriod})),c=r?r.mid:i?i.mid:"";if(a!==n&&(c=t[0].mid),this.enableToView){var s=setTimeout((function(){e.toView="tua"+c,e.enableToView=!1}),300);this.toViewTimer=s}},preDay:function(){this.current=this.__current-1,this.enableToView=!0},nextDay:function(){this.current=this.__current+1,this.enableToView=!0}}}},65:function(t,e,a){},66:function(t,e,a){t.exports=a.p+"pages/index/index.json"},7:function(t){t.exports=JSON.parse('{"pages":["pages/index/index","game","pages/news/news","pages/game/game","pages/team/team","pages/video/video","pages/player/player","pages/webview/webview","pages/calendar/calendar","pages/allmatch/allmatch","pages/searchResult/searchResult"],"tabBar":{"list":[{"text":"热门","pagePath":"pages/index/index","iconPath":"assets/tabbar/tab_hot_normal@3x.png","selectedIconPath":"assets/tabbar/tab_hot_press@3x.png"},{"text":"赛事","pagePath":"pages/allmatch/allmatch","iconPath":"assets/tabbar/tab_match_normal@3x.png","selectedIconPath":"assets/tabbar/tab_match_press@3x.png"}],"color":"#666666","selectedColor":"#2b7ffb","backgroundColor":"#ffffff"},"window":{"navigationBarBackgroundColor":"#0061B8","navigationBarTitleText":"腾讯体育+","backgroundColor":"#f3f3f7","backgroundTextStyle":"dark","enablePullDownRefresh":true},"debug":true,"networkTimeout":{"uploadFile":3000000}}')}},[[355,0,1,2]]]); 
 			}); 	require("pages/index/index.js");
 		__wxRoute = 'game';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'game.js';	define("game.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([[15],{446:function(e,a,t){e.exports=t(447)},447:function(e,a,t){var s=t(1);Page({onLoad:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},a=(0,s.getParamStrFromObj)(e);wx.redirectTo({url:"/pages/game/game?"+a,fail:console.log})}})},6:function(e){e.exports=JSON.parse('{"name":"sportsplus","version":"2.18.1","description":"","scripts":{"start":"tua-mp-service serve","build":"npm run clean && tua-mp-service build","wd":"cd src/searchWidget && wdcompile","clean":"rimraf dist/*"},"author":"omgweb","dependencies":{"js-md5":"^0.7.3","qqmap-wx-jssdk":"^1.0.0","tua-api":"^1.4.0","tua-mp":"^0.8.3","tua-storage":"^1.8.1"},"devDependencies":{"@tua-mp/service":"0.3.0","babel-loader":"^7.1.5","babel-plugin-transform-runtime":"^6.23.0","babel-preset-env":"^1.7.0","babel-preset-stage-0":"^6.24.1","babel-runtime":"6.26.0","css-loader":"1.0.1","file-loader":"1.1.11","miniprogram-api-typings":"^3.9.0","rimraf":"^3.0.0","sass-loader":"7.3.1","url-loader":"1.1.2","vue-loader":"15.7.1"}}')},7:function(e){e.exports=JSON.parse('{"pages":["pages/index/index","game","pages/news/news","pages/game/game","pages/team/team","pages/video/video","pages/player/player","pages/webview/webview","pages/calendar/calendar","pages/allmatch/allmatch","pages/searchResult/searchResult"],"tabBar":{"list":[{"text":"热门","pagePath":"pages/index/index","iconPath":"assets/tabbar/tab_hot_normal@3x.png","selectedIconPath":"assets/tabbar/tab_hot_press@3x.png"},{"text":"赛事","pagePath":"pages/allmatch/allmatch","iconPath":"assets/tabbar/tab_match_normal@3x.png","selectedIconPath":"assets/tabbar/tab_match_press@3x.png"}],"color":"#666666","selectedColor":"#2b7ffb","backgroundColor":"#ffffff"},"window":{"navigationBarBackgroundColor":"#0061B8","navigationBarTitleText":"腾讯体育+","backgroundColor":"#f3f3f7","backgroundTextStyle":"dark","enablePullDownRefresh":true},"debug":true,"networkTimeout":{"uploadFile":3000000}}')}},[[446,0,1,2]]]); 
 			}); 	require("game.js");
 		__wxRoute = 'pages/news/news';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/news/news.js';	define("pages/news/news.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([[20],{152:function(e,t,n){var a=n(70),o=n.n(a);t.default=o.a},169:function(e,t,n){n.d(t,"a",(function(){return a})),n.d(t,"b",(function(){return o}));var a=function(){},o=[]},359:function(e,t,n){e.exports=n(360)},360:function(e,t,n){var a,o=n(4),i=(a=n(361))&&a.__esModule?a:{default:a};(0,o.TuaPage)(i.default)},361:function(e,t,n){n.r(t);var a=n(169),o=n(67);for(var i in o)["default"].indexOf(i)<0&&function(e){n.d(t,e,(function(){return o[e]}))}(i);n(362);var s=n(0),r=n(152),u=Object(s.a)(o.default,a.a,a.b,!1,null,null,null);"function"==typeof r.default&&Object(r.default)(u),t.default=u.exports},362:function(e,t,n){var a=n(69);n.n(a).a},6:function(e){e.exports=JSON.parse('{"name":"sportsplus","version":"2.18.1","description":"","scripts":{"start":"tua-mp-service serve","build":"npm run clean && tua-mp-service build","wd":"cd src/searchWidget && wdcompile","clean":"rimraf dist/*"},"author":"omgweb","dependencies":{"js-md5":"^0.7.3","qqmap-wx-jssdk":"^1.0.0","tua-api":"^1.4.0","tua-mp":"^0.8.3","tua-storage":"^1.8.1"},"devDependencies":{"@tua-mp/service":"0.3.0","babel-loader":"^7.1.5","babel-plugin-transform-runtime":"^6.23.0","babel-preset-env":"^1.7.0","babel-preset-stage-0":"^6.24.1","babel-runtime":"6.26.0","css-loader":"1.0.1","file-loader":"1.1.11","miniprogram-api-typings":"^3.9.0","rimraf":"^3.0.0","sass-loader":"7.3.1","url-loader":"1.1.2","vue-loader":"15.7.1"}}')},67:function(e,t,n){n.r(t);var a=n(68),o=n.n(a);for(var i in a)["default"].indexOf(i)<0&&function(e){n.d(t,e,(function(){return a[e]}))}(i);t.default=o.a},68:function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0});var a,o=(a=n(145))&&a.__esModule?a:{default:a},i=n(10),s=n(1),r={0:"资讯",1:"图片"};t.default={data:function(){return{type:0,title:"",newsId:"",timeStr:"",noNewsStr:"",newsParams:[],comments:[],commentTotal:0,tvpUrl:"",tvpIsAd:!1,tvpState:"",tvpErrStr:"",isAutoPlay:!1,windowWidth:375,windowHeight:1e3}},computed:{},onLoad:function(e){var t=e.detailid;this.newsId=t,this.getNewsDetail(t)},onShow:function(){var e=this;this.setIsAutoPlay(),(0,s.getWindowSize)().then((function(t){var n=t.width,a=t.height;e.windowWidth=n,e.windowHeight=a}))},methods:{setIsAutoPlay:function(){var e=this;wx.getNetworkType({success:function(t){"wifi"===t.networkType&&(e.isAutoPlay=!0)}})},getNewsDetail:function(e){var t=this,n={key:i.newsApi.detail.key,syncParams:{id:e}};return(0,s.fetchDataByStorage)(n).then((function(e){var n=e.atype,a=e.title,o=e.content,i=e.targetId,s=e.pub_time,r=1==n,u=0==n||2==n;t.type=r?1:0,t.title=a,t.timeStr=s,t.targetId=i,t.getCommentsList(i);var d=[];o.forEach((function(e,n){var a=e.vid,o=e.img,i=e.type,s=e.info,c="img"===i,l="text"===i,p="video"===i;if(u){if(l&&d.push({type:i,content:s,showimg:!1,showtext:!0,showvideo:!1}),c){var h=o.imgurl0||o.imgurl640,f=t.windowWidth/h.width;d.push({type:i,height:f*h.height,content:h.imgurl,showimg:!0,showtext:!1,showvideo:!1})}p&&(t.videoContext=wx.createVideoContext("tvp"),t.createVideo(a),d.push({type:i,showimg:!1,showtext:!1,showvideo:!0}))}if(r){if(c){var m=o.imgurl0||o.imgurl640;d[Math.floor(n/2)]={img:m.imgurl,isVertical:+m.height>+m.width}}l&&(d[Math.floor(n/2)].content=s)}})),t.newsParams=d})).catch((function(e){var n=e.message;console.error(n),wx.showToast({title:"出错啦",icon:"loading"}),t.noNewsStr="资讯不存在或已删除"}))},getCommentsList:function(e){var t=this;wx.request({url:"https://kbs.coral.qq.com/article/"+e+"/comment?commentid=0&reqnum=20&source=5",data:{},method:"GET",success:function(e){var n=e.data.data;n&&(t.comments=n.commentid,t.commentTotal=n.total)}})},createVideo:function(e){var t=this;this.video&&this.video.stop();var n=this.video=(0,o.default)(e,{from:"v4160",getReportParam:function(e){e(null,{hc_openid:"123",rmd:"hehe"})}});n.on("error",(function(e){console.log("直播错误",e),t.tvpErrStr=e.message||"您当前的环境无法播放，请在腾讯体育客户端中观看"})),n.on("contentchange",(function(e){e.currentContent&&(console.log("contentchange",e),t.tvpUrl=e.currentContent.url,t.tvpIsAd=!!e.currentContent.isad)}))},__onTvpPlay:function(){this.video&&this.video.onContentPlay()},__onTvpPause:function(){this.video&&this.video.onContentPause()},__onTvpTimeupdate:function(e){this.video&&this.video.onContentTimeupdate(null,e)},__onTvpEnded:function(){this.video&&this.video.onContentEnd()},onShareAppMessage:function(){return(0,s.getShareAppMessage)({title:r[this.type]+" | "+(this.title||"腾讯体育+"),options:{detailid:this.newsId}})}}}},69:function(e,t,n){},7:function(e){e.exports=JSON.parse('{"pages":["pages/index/index","game","pages/news/news","pages/game/game","pages/team/team","pages/video/video","pages/player/player","pages/webview/webview","pages/calendar/calendar","pages/allmatch/allmatch","pages/searchResult/searchResult"],"tabBar":{"list":[{"text":"热门","pagePath":"pages/index/index","iconPath":"assets/tabbar/tab_hot_normal@3x.png","selectedIconPath":"assets/tabbar/tab_hot_press@3x.png"},{"text":"赛事","pagePath":"pages/allmatch/allmatch","iconPath":"assets/tabbar/tab_match_normal@3x.png","selectedIconPath":"assets/tabbar/tab_match_press@3x.png"}],"color":"#666666","selectedColor":"#2b7ffb","backgroundColor":"#ffffff"},"window":{"navigationBarBackgroundColor":"#0061B8","navigationBarTitleText":"腾讯体育+","backgroundColor":"#f3f3f7","backgroundTextStyle":"dark","enablePullDownRefresh":true},"debug":true,"networkTimeout":{"uploadFile":3000000}}')},70:function(e,t,n){e.exports=n.p+"pages/news/news.json"}},[[359,0,1,2]]]); 
 			}); 	require("pages/news/news.js");
 		__wxRoute = 'pages/game/game';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/game/game.js';	define("pages/game/game.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([[18],{150:function(t,e,a){var i=a(62),s=a.n(i);e.default=s.a},167:function(t,e,a){a.d(e,"a",(function(){return i})),a.d(e,"b",(function(){return s}));var i=function(){},s=[]},313:function(t,e,a){t.exports=a(314)},314:function(t,e,a){var i,s=a(4),o=(i=a(315))&&i.__esModule?i:{default:i};(0,s.TuaPage)(o.default)},315:function(t,e,a){a.r(e);var i=a(167),s=a(60);for(var o in s)["default"].indexOf(o)<0&&function(t){a.d(e,t,(function(){return s[t]}))}(o);var r=a(0),n=a(150),d=Object(r.a)(s.default,i.a,i.b,!1,null,null,null);"function"==typeof n.default&&Object(n.default)(d),e.default=d.exports},316:function(t,e,a){},317:function(t,e,a){},318:function(t,e,a){var i,s=(i=a(16))&&i.__esModule?i:{default:i};Object.defineProperty(e,"__esModule",{value:!0});var o=s.default||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(t[i]=a[i])}return t},r=1,n={data:{gametab:{list:[{selected:!1,tabname:"赛况",name:"status"},{selected:!0,tabname:"数据",name:"stats"},{selected:!1,tabname:"资讯",name:"news"}],dict:{status:{show:!1,showTab:!0,scrollTopPos:0},stats:{show:!0,showTab:!0,scrollTopPos:0},news:{show:!1,showTab:!0,scrollTopPos:0},highlights:{show:!1,showTab:!1,scrollTopPos:0}}}},clear:function(t){this.select({page:t,lastScrollTopPos:0,index:1})},select:function(t){var a=t.lastScrollTopPos,i=t.index,s=t.name,o=t.page;s||(s=this.data.gametab.list[i].name),this.data.gametab.list[r].selected=!1,this.data.gametab.dict[this.data.gametab.list[r].name].show=!1,this.data.gametab.dict[this.data.gametab.list[r].name].scrollTopPos=a,this.data.gametab.list[i].selected=!0,this.data.gametab.dict[s].show=!0,r=i,e.default.currentTabIndex=i,o.setData(this.data)},reset:function(t){var e=t.isPostGame,a=void 0!==e&&e,i=t.hasTextLive,s=void 0===i||i;return this.data.gametab.list,a?(this.data.gametab.list=[{selected:!1,tabname:"赛况",name:"status"},{selected:!0,tabname:"回顾",name:"news"},{selected:!1,tabname:"数据",name:"stats"}],this.data.gametab.dict={status:{show:!1,showTab:!0,scrollTopPos:0},news:{show:!0,showTab:!0,scrollTopPos:0},stats:{show:!1,showTab:!0,scrollTopPos:0},highlights:{show:!1,showTab:!1,scrollTopPos:0}}):(this.data.gametab.list=[{selected:!1,tabname:"赛况",name:"status"},{selected:!0,tabname:"数据",name:"stats"},{selected:!1,tabname:"资讯",name:"news"}],this.data.gametab.dict={status:{show:!1,showTab:!0,scrollTopPos:0},stats:{show:!0,showTab:!0,scrollTopPos:0},news:{show:!1,showTab:!0,scrollTopPos:0},highlights:{show:!1,showTab:!1,scrollTopPos:0}}),this.data.gametab.dict.status.showTab=!!s,this.data.gametab.list,this.data.gametab}};e.default=o({},n,{currentTabIndex:r})},347:function(t,e,a){Object.defineProperty(e,"__esModule",{value:!0}),e.renderNewsList=void 0;var i,s=(i=a(44))&&i.__esModule?i:{default:i},o=a(1),r=a(50);e.renderNewsList=function(t,e){s.default.req("https://app.sports.qq.com/match/relatedNews?mid="+t,(function(t){(0,o.tryCatch)((function(){var a=[];0===t.data.length?e.setData({items:[],noNews:!0}):wx.getStorage({key:"newsReadedList",success:function(i){t.data.items.forEach((function(t){t.ptime=(0,r.createKDateInstance)(t.pub_time).toString("M月d日"),["0","1","2"].indexOf(t.atype)>=0&&(-1!==i.data.indexOf(t.newsId)&&(t.readed="readed"),a.push(t))})),e.setData({items:a,noNews:0===a.length})}})}))}))}},348:function(t,e,a){Object.defineProperty(e,"__esModule",{value:!0}),e.renderHighlightsList=void 0;var i,s=(i=a(44))&&i.__esModule?i:{default:i},o=a(1);e.renderHighlightsList=function(t,e){s.default.req("https://matchweb.sports.qq.com/gif/listByMid?mid="+t,(function(a){var i=[];0===a.data.length?e.setData({noHighlights:!0}):wx.getStorage({key:"newsReadedList",success:function(s){i=i.concat(a.data).map((function(t){if(-1===s.data.indexOf(t.newsId))return t;t.readed="readed"})),(0,o.tryCatch)((function(){e.setData({mid:t,highlightItems:i,noHighlights:!1})}))}})}))}},349:function(t,e,a){Object.defineProperty(e,"__esModule",{value:!0}),e.renderStat=void 0;var i,s=(i=a(44))&&i.__esModule?i:{default:i},o=a(350),r=a(351),n=a(352),d=a(353),l=a(1);e.renderStat=function(t,e){var a=!1;s.default.req("https://matchweb.sports.qq.com/kbs/matchStat?from=miniprogram&mid="+t,(function(t){(0,l.tryCatch)((function(){var i=!1;if(t&&t.data)if(4==t.data.matchType)a=!0;else if(3==t.data.matchType)void 0===t.data.goals?a=!0:(0,d.renderDetailInType2)(t.data,e);else if(1==t.data.matchType){if(e.setData({teamInfo:t.data.teamInfo}),void 0!==t.data.teamStats&&(i=!0,(0,r.renderTeamStat)(t.data,e)),t.data.squard&&(i=!0,e.setData({showTeamSquard:!0,teamSquard:t.data.squard})),t.data.footballEvents){i=!0;for(var s=t.data.footballEvents,l=[],c={},h=0;h<s.length;h++)"换下"==s[h].type?(c=s[h]).class="sub":"换上"==s[h].type?(c.playerName2=s[h].playerName,l.push(c)):("黄牌"==s[h].type?s[h].class="yellowcard":"进球"==s[h].type?s[h].class="goal":"点球"==s[h].type?s[h].class="penalty":"红牌"==s[h].type?s[h].class="redcard":"乌龙"==s[h].type&&(s[h].class="owngoal"),l.push(s[h])),"FirstHalf"==s[h].eventPeriod&&s[h+1]&&"SecondHalf"==s[h+1].eventPeriod&&l.push({eventPeriod:"mid"});e.setData({showTeamEvents:!0,teamEvents:l})}i||(a=!0)}else void 0===t.data.periodGoals?a=!0:((0,d.renderDetaildata)(t.data,e),(0,o.renderMaxStat)(t.data,e),(0,r.renderTeamStat)(t.data,e),t.data.playerStats&&(0,n.renderPlayerstat)(t.data,e));e.setData({showNoData:a})}))}))}},350:function(t,e,a){Object.defineProperty(e,"__esModule",{value:!0}),e.renderMaxStat=function(t,e){if(t.maxPlayers){var a=[].concat(t.maxPlayers);e.setData({showMax:!0,maxPlayers:a})}}},351:function(t,e,a){Object.defineProperty(e,"__esModule",{value:!0}),e.renderTeamStat=function(t,e){var a=[];t.teamStats&&(t.teamStats.forEach((function(t){var e,i;parseInt(t.rightVal)+parseInt(t.leftVal)==0?e=i=0:(e=parseInt(t.leftVal)/(parseInt(t.rightVal)+parseInt(t.leftVal))*100,i=parseInt(t.rightVal)/(parseInt(t.rightVal)+parseInt(t.leftVal))*100);var s="",o="";e>i&&(s="blue-bar"),e<i&&(o="blue-bar"),e==i&&(s=o=""),a.push({leftVal:t.leftVal,rightVal:t.rightVal,leftBlue:s,rightBlue:o,text:t.text,leftBar:e,rightBar:i})})),e.setData({showTeamStat:!0,teamStats:a}))}},352:function(t,e,a){Object.defineProperty(e,"__esModule",{value:!0}),e.renderPlayerstat=function(t,e){var a=["球员"],i=[],s=[],o=[],r=["球员"],n=[],d=[],l=[];t.playerStats.left.forEach((function(t,e){0===e?(i.push(t.head.slice(1)),s.push("0")):(a.push(t.row[1]),i.push(t.row.slice(2)),s.push(t.ifHasUrl),o.push(t.playerId))})),e.setData({showPlayerStat:!0,leftPlayerStats1Col:a,leftPlayerStats:i,leftPlayerHasUrl:s,leftPlayerStatsId:o}),t.playerStats.right.forEach((function(t,e){0===e?(n.push(t.head.slice(1)),d.push("0")):(r.push(t.row[1]),n.push(t.row.slice(2)),d.push(t.ifHasUrl),l.push(t.playerId))})),e.setData({showPlayerStat:!0,rightPlayerStats:n,rightPlayerStats1Col:r,rightPlayerHasUrl:d,rightPlayerStatsId:l})}},353:function(t,e,a){Object.defineProperty(e,"__esModule",{value:!0}),e.renderDetailInType2=e.renderDetaildata=void 0;var i=a(1);e.renderDetaildata=function(t,e){var a=[],s=t.teamInfo,o=["球队",t.teamInfo.leftBadge,t.teamInfo.rightBadge];a=[[],[],[]];var r=t.periodGoals.rows&&t.periodGoals.rows[0].slice(1)||[],n=t.periodGoals.rows&&t.periodGoals.rows[1].slice(1)||[];r.forEach((function(e,i){"-"!==e&&(a[0].push(t.periodGoals.head[i]),a[1].push(r[i]),a[2].push(n[i]))})),0==a[1].length&&(a[1].push("-"),a[2].push("-")),(0,i.tryCatch)((function(){e.setData({showDetail:!0,teamInfo:s,scoreFirstCol:o,scoreDetail:a})}))},e.renderDetailInType2=function(t,e){var a=[],i=["球队",t.teamInfo.leftBadge,t.teamInfo.rightBadge],s=t.goals.map((function(t){return t.quarter}));a.push(s),a.push([]),a.push([]),t.goals.forEach((function(t){a[1].push(t.leftGoal),a[2].push(t.rightGoal)})),e.setData({showDetail:!0,scoreFirstCol:i,scoreDetail:a})}},354:function(t,e,a){Object.defineProperty(e,"__esModule",{value:!0}),e.isVipVideo=e.fetchVideoList=void 0;var i,s=(i=a(44))&&i.__esModule?i:{default:i},o=a(1);e.fetchVideoList=function(t,e){s.default.req("https://matchweb.sports.qq.com/kbs/matchVideoAll?mid="+t,(function(t){(t.data.totalList&&t.data.totalList.length>0||t.data.playbackList)&&(0,o.tryCatch)((function(){e&&e(t.data)}))}))},e.isVipVideo=function(t,e){s.default.req("https://matchweb.sports.qq.com/vip/webPlayer?mid="+t,(function(t){var a=!1;t[1]&&"1"===t[1].isPay&&(a=!0),e&&e(a)}))}},44:function(t,e,a){Object.defineProperty(e,"__esModule",{value:!0});var i=a(3),s=function(t,e){var a=i.STORAGE_KEY_PREFIX+t;console.log("url: "+t),wx.request({url:t,method:"POST",data:{},success:function(t){var i=t.data;e(i,{isCacheData:!1}),wx.setStorage({key:a,data:{reqData:i,lastModified:Date.now()}})},fail:function(){wx.showToast({icon:"loading",title:"网络异常"})}})},o=function(){};e.default={req:function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:o,a=arguments[2],r=i.STORAGE_KEY_PREFIX+t;a?s(t,e):wx.getStorage({key:r,success:function(a){var i=a.data,o=i.reqData,r=i.lastModified;e(o,{isCacheData:!0}),Date.now()-r>=3e4&&s(t,e)},fail:function(){s(t,e)}})}}},6:function(t){t.exports=JSON.parse('{"name":"sportsplus","version":"2.18.1","description":"","scripts":{"start":"tua-mp-service serve","build":"npm run clean && tua-mp-service build","wd":"cd src/searchWidget && wdcompile","clean":"rimraf dist/*"},"author":"omgweb","dependencies":{"js-md5":"^0.7.3","qqmap-wx-jssdk":"^1.0.0","tua-api":"^1.4.0","tua-mp":"^0.8.3","tua-storage":"^1.8.1"},"devDependencies":{"@tua-mp/service":"0.3.0","babel-loader":"^7.1.5","babel-plugin-transform-runtime":"^6.23.0","babel-preset-env":"^1.7.0","babel-preset-stage-0":"^6.24.1","babel-runtime":"6.26.0","css-loader":"1.0.1","file-loader":"1.1.11","miniprogram-api-typings":"^3.9.0","rimraf":"^3.0.0","sass-loader":"7.3.1","url-loader":"1.1.2","vue-loader":"15.7.1"}}')},60:function(t,e,a){a.r(e);var i=a(61),s=a.n(i);for(var o in i)["default"].indexOf(o)<0&&function(t){a.d(e,t,(function(){return i[t]}))}(o);e.default=s.a},61:function(t,e,a){var i,s=g(a(13)),o=g(a(16));Object.defineProperty(e,"__esModule",{value:!0});var r=o.default||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(t[i]=a[i])}return t};a(316),a(317);var n=g(a(318)),d=g(a(44)),l=g(a(145)),c=a(10),h=a(1),u=a(3),p=a(347),f=a(348),m=a(349),v=a(354);function g(t){return t&&t.__esModule?t:{default:t}}function P(t,e,a){return e in t?(0,s.default)(t,e,{value:a,enumerable:!0,configurable:!0,writable:!0}):t[e]=a,t}var y="",b=getApp(),w={},T="",I=6e4,x=0,D=getApp().globalConf;wx.getStorage({key:"newsReadedList",fail:function(t){wx.setStorage({key:"newsReadedList",data:[]})}}),e.default=(P(i={data:function(){return r({},n.default.data,{showMax:!1,showNoData:!1,showDetail:!1,showTeamStat:!1,showPlayerStat:!1,showVideo:null,videoList:{},videoOnPlayIdx:{idx:0,tab:0},videoHeight:"225px",scrollContentHeight:"340px",isPayVideo:!1,autoplay:!1,tvpUrl:"",tvpVideoError:"",tvpState:"",tvpIsAd:"",videoListWidth:"width: 100%",videoListContainerWidth:"100%",videoTabClass:["tab1 on","tab2"],scrollTop:0,updateFrequency:6e4,matchInfo:null,mid:"",competitionId:"",curVid:"",gotoParamStr:"",items:[],noNews:!1,noHighlights:!1,showTeamSquard:!1,showTeamEvents:!1,scoreDetail:[],scoreFirstCol:[],highlightItems:[],teamInfo:[],teamStats:[],teamSquard:[],teamEvents:[],matchListHeight:1e3,maxPlayers:[],leftPlayerStats:[],leftPlayerHasUrl:[],leftPlayerStatsId:[],leftPlayerStats1Col:[],rightPlayerStats:[],rightPlayerHasUrl:[],rightPlayerStatsId:[],rightPlayerStats1Col:[],scopeDataList:[],isNBA:!1,isNBALive:!1})},onLoad:function(t){var e=t.mid,a=t.vid,i=void 0===a?"":a;e=(0,h.decodeUntilEqual)(e),y=e;var s=(0,h.decodeUntilEqual)(i);this.setData({mid:e,curVid:s,competitionId:e.split(":")[0]}),D.storage.load({key:c.kbsApi.matchDetail.key,syncParams:{mid:e}}).then(this.renderPage.bind(this)).catch((function(t){if(u.WX_PROMISE_ERROR!==t.message)throw t}))},onShow:function(){this.setIsAutoPlay()},onUnload:function(){this.video&&this.video.stop(),n.default.reset()},onTapTeam:function(t){var e=(0,h.getValFromEvent)(t).teamId,a=this.data.matchInfo.competitionId;if(4==a){var i=(0,h.getParamStrFromObj)({teamId:e,competitionId:a});wx.navigateTo({url:"/pages/team/team?"+i})}},onTapPlayer:function(t){var e=(0,h.getValFromEvent)(t),a=e.playerId,i=e.playerName,s=this.data.matchInfo.competitionId;if(4==s){var o=(0,h.getParamStrFromObj)({playerId:a,playerName:i,competitionId:s});wx.navigateTo({url:"/pages/player/player?"+o})}},renderPage:function(t){var e=this,a=t.code,i=t.data;if(0===a&&i){var s=i.matchInfo||{};s.startTimeStamp=s.startTime.replace(/:\d\d$/,"").replace(/^\d{4}-/,"").replace("-","月").replace(" ","日 "),T=s.livePeriod,I=1e3*parseInt(i.updateFrequency),s.matchState=u.period[s.matchPeriod],s.livePeriod==u.livePeriod.IN?s.matchState=i.quarterDesc:s.livePeriod==u.livePeriod.PRE&&(s.liveTypeText=u.liveTypeText[s.liveType]),s.matchStatus=u.state[s.matchPeriod],s.competitionId=i.competitionId;var o=u.COLUMN_ID_TO_SERVICE_TYPE_MAP[i.competitionId];4==s.matchType?(o&&(this.scopeDataList=[{service_type:o,team:i.matchInfo.title}]),wx.getSystemInfo({success:function(t){var a=t.windowHeight;(0,h.tryCatch)((function(){e.setData({matchListHeight:a+"px"})}))}})):(o&&(this.scopeDataList=[{service_type:o,team:i.matchInfo.leftName},{service_type:o,team:i.matchInfo.rightName}]),s.livePeriod!==u.livePeriod.IN&&(s.startTimeStamp=s.startTime.replace(/:\d\d$/,"").replace(/^\d{4}-/,"").replace("-","月").replace(" ","日 ")));var r=4==s.competitionId,d=1==s.livePeriod;if(r&&d){var g=s.mid,P={key:c.cntvApi.getChannelIdByMid.key,syncParams:{mid:g}};(0,h.fetchDataByStorage)(P).then((function(t){var a=t.channelId;if(a){var i=(0,h.getParamStrFromObj)({mid:g,channelId:a});e.setData({gotoParamStr:i})}})).catch((function(t){if(u.WX_PROMISE_ERROR!==t.message)throw t}))}else this.setData({gotoParamStr:""});var b=s.mid.split(":")[0]===u.leagueType.nba,x=b&&s.livePeriod===u.livePeriod.IN;this.setData({matchInfo:s,isNBA:b,isNBALive:x});var D={};s.livePeriod===u.livePeriod.END&&(D.isPostGame=!0),i.liveIdPictureWord&&s.livePeriod!==u.livePeriod.PRE||(D.hasTextLive=!1);var S=n.default.reset(D);this.setData({gametab:S}),s.livePeriod===u.livePeriod.IN&&i.liveId&&s.liveType===u.liveType.VIDEO?(0,v.isVipVideo)(y,(function(t){t?e.setData({isPayVideo:!0,showVideo:!0}):(e.setData({showVideo:!0,isPayVideo:!1}),e.video=(0,l.default)({sid:i.liveId,pid:i.programId},{from:"v4160"}),e.video.on("contentchange",(function(t){t.currentContent&&e.setData({tvpUrl:t.currentContent.url})})),e.video.on("error",(function(t){return console.log("直播错误",t)})))}),!0):s.livePeriod!==u.livePeriod.IN&&"1"===i.ifHasVideo?(this.setData({showVideo:!0}),(0,v.fetchVideoList)(y,(function(t){var a=e.data.curVid;w=t;var i=2==s.livePeriod;e.data.isNBA&&i&&(t.playbackList=[]);var o=t.totalList,r=t.playbackList,n=!!o.length;if(o.length||r.length){var d=n?o[0].vid:r[0].vid,l=n?"1"==o[0].isPay:"1"==r[0].isPay,c=!!n;if(e.setData({videoList:t,isPayVideo:!1}),a){var h=o.findIndex((function(t){return t.vid===a})),u=r.findIndex((function(t){return t.vid===a}));-1!==h?(d=o[h].vid,l="1"==o[h].isPay,e.setData({isPayVideo:l,videoOnPlayIdx:{idx:h,tab:0}})):-1!==u&&(c=!1,d=r[u].vid,l="1"==r[u].isPay,e.setData({isPayVideo:l,videoOnPlayIdx:{idx:u,tab:1},videoTabClass:["tab1","tab2 on"]}))}else n||e.setData({videoOnPlayIdx:{idx:0,tab:1},videoTabClass:["tab1","tab2 on"]});e.setData({videoListWidth:"width:"+180*(c?o.length:r.length)+"px"}),e.videoContext=wx.createVideoContext("tvp"),e.createVideo(d),e.setData({curVid:a})}else e.setData({showVideo:!1})}))):(this.setData({showVideo:!1}),wx.getSystemInfo({success:function(t){var a=t.windowHeight;e.setData({scrollContentHeight:a-56-128+"px"})}})),n.default.clear(this),(0,h.tryCatch)((function(){(0,m.renderStat)(y,e),(0,p.renderNewsList)(y,e),(0,f.renderHighlightsList)(y,e)})),this.fetchMatchInfo()}},setIsAutoPlay:function(){var t=this;wx.getNetworkType({success:function(e){"wifi"===e.networkType&&t.setData({autoplay:!0})}})},upDatePage:function(t){console.log("upDatePage");var e=t.matchInfo;e.startTimeStamp=e.startTime.replace(/:\d\d$/,"").replace(/^\d{4}-/,"").replace("-","月").replace(" ","日 "),T=e.livePeriod,I=1e3*parseInt(t.updateFrequency),e.matchState=u.period[e.matchPeriod],e.livePeriod==u.livePeriod.IN?e.matchState=t.quarterDesc:e.livePeriod==u.livePeriod.PRE&&(e.liveTypeText=u.liveTypeText[e.liveType]),e.matchStatus=u.state[e.matchPeriod],e.competitionId=t.competitionId,4!=e.matchType&&e.livePeriod!==u.livePeriod.IN&&(e.startTimeStamp=e.startTime.replace(/:\d\d$/,"").replace(/^\d{4}-/,"").replace("-","月").replace(" ","日 ")),this.setData({matchInfo:e}),(0,m.renderStat)(y,this),this.fetchMatchInfo()},fetchMatchInfo:function(){var t=this;clearTimeout(x),x=setTimeout((function(){(0,h.tryCatch)((function(){var e,a,i;e=y,a=function(e){switch(t.setData({updateFrequency:1e3*parseInt(e.updateFrequency)}),e.matchInfo.livePeriod){case u.livePeriod.PRE:var a=new Date(e.matchInfo.startTime).getTime()-(new Date).getTime();I=a>6e5?6e5:a>6e4?6e4:1e4;break;case u.livePeriod.IN:I=1e3*parseInt(e.updateFrequency);break;case u.livePeriod.END:I=36e5}T&&T!=e.matchInfo.livePeriod?t.renderPage({code:0,data:e}):e.matchInfo.livePeriod==u.livePeriod.IN?t.upDatePage(e):t.fetchMatchInfo()},(i=b.dataCache.matchDetail)?a&&a(i):d.default.req("https://matchweb.sports.qq.com/kbs/matchDetail?mid="+e,(function(t){t.data&&(i=t.data,a&&a(i))}))}))}),I)},createVideo:function(t){var e=this;this.video&&this.video.stop();var a=this.video=(0,l.default)(t,{from:"v4160",getReportParam:function(t){t(null,{hc_openid:"123",rmd:"hehe"})}});a.on("error",(function(t){t.message!==u.WX_PROMISE_ERROR&&(console.error(t),e.setData({tvpVideoError:t.message||"您当前的环境无法播放，请在腾讯体育客户端中观看"}))})),a.on("contentchange",(function(t){t.currentContent&&(0,h.tryCatch)((function(){e.setData({tvpUrl:t.currentContent.url,tvpIsAd:!!t.currentContent.isad})}))}))},onTvpFullScreen:function(t){t.detail.fullScreen?wx.hideShareMenu():(I=10,this.fetchMatchInfo(),wx.showShareMenu())},onReady:function(){var t=this;wx.getSystemInfo({success:function(e){var a=e.windowWidth,i=e.windowHeight,s=i-53-.57*a+"px";!1===t.data.showVideo&&(s=i-56-128+"px"),t.setData({videoHeight:.57*a+"px",videoListContainerWidth:a-32+"px",scrollContentHeight:s})}})}},"onUnload",(function(){clearTimeout(x)})),P(i,"playNewVideo",(function(t){var e=(0,h.getValFromEvent)(t),a=e.vid,i=0;this.setData({curVid:a}),"tab1 on"!==this.data.videoTabClass[0]&&(i=1),this.setData({videoOnPlayIdx:{idx:e.idx,tab:i}}),a&&("1"==(0,h.getValFromEvent)(t).ispay?this.setData({isPayVideo:!0}):(this.setData({isPayVideo:!1}),this.createVideo(a)))})),P(i,"changeVideoTab",(function(t){var e=(0,h.getValFromEvent)(t).index,a=w,i=a.totalList,s=a.playbackList;"0"===e?(this.setData({videoTabClass:["tab1 on","tab2"]}),this.setData({videoListWidth:"width:"+180*i.length+"px"})):(this.setData({videoTabClass:["tab1","tab2 on"]}),this.setData({videoListWidth:"width:"+180*s.length+"px"}))})),P(i,"scroll",(function(t){this.data.scrollTop=t.detail.scrollTop})),P(i,"handleTabClick",(function(t){var e=t.currentTarget.dataset.index,a=t.currentTarget.dataset.tab;n.default.currentTabIndex!==e&&(n.default.select({index:e,name:a,lastScrollTopPos:this.data.scrollTop,page:this}),this.setData({scrollTop:this.data.gametab.dict[a].scrollTopPos}))})),P(i,"readnews",(function(t){wx.getStorage({key:"newsReadedList",success:function(e){""!==t.currentTarget.dataset.id&&(e.data.push(t.currentTarget.dataset.id),wx.setStorage({key:"newsReadedList",data:e.data}))}})})),P(i,"onShareAppMessage",(function(){var t=this.data,e=t.mid,a=t.curVid,i=t.matchInfo,s=i.title,o=i.leftGoal,r=i.leftName,n=i.matchDesc,d=i.matchType,l=i.rightGoal,c=i.rightName,u=i.startTime,p=i.livePeriod,f=void 0;if(4!=d){var m=n+" "+r+" VS "+c;f=0==p?"【预告】"+m+" "+(0,h.formatDate)(u):1==p?"【直播中】"+m:"【战报】"+n+" "+r+" "+o+":"+l+" "+c}else f="【"+(0==p?"预告":1==p?"直播中":"战报")+"】"+s;return(0,h.getShareAppMessage)({title:f,options:{mid:e,vid:a}})})),P(i,"imageError",(function(t){var e=t.currentTarget.dataset.imgPath;this.setData((0,h.setObjByPath)(this.data,u.DEFAULT_TEAM,e))})),P(i,"__onTvpPlay",(function(){this.video&&this.video.onContentPlay()})),P(i,"__onTvpPause",(function(){this.video&&this.video.onContentPause()})),P(i,"__onTvpEnded",(function(){this.video&&this.video.onContentEnd();var t,e=this.data.videoOnPlayIdx.idx+1;(t="tab1 on"==this.data.videoTabClass[0]?this.data.videoList.totalList[e]:this.data.videoList.playbackList[e])&&("1"==t.isPay?this.setData({isPayVideo:!0}):(this.setData({isPayVideo:!1}),this.createVideo(t.vid)),this.setData({videoOnPlayIdx:{idx:e,tab:this.data.videoOnPlayIdx.tab}}))})),P(i,"__onTvpTimeupdate",(function(t){this.video&&this.video.onContentTimeupdate(null,t)})),P(i,"__onTvpError",(function(t){-1!=+t.currentTarget.dataset.contentid&&-1==t.detail.errMsg.indexOf("updateVideoPlayer")&&this.video&&this.video.onContentError(null,t)})),i)},62:function(t,e,a){t.exports=a.p+"pages/game/game.json"},7:function(t){t.exports=JSON.parse('{"pages":["pages/index/index","game","pages/news/news","pages/game/game","pages/team/team","pages/video/video","pages/player/player","pages/webview/webview","pages/calendar/calendar","pages/allmatch/allmatch","pages/searchResult/searchResult"],"tabBar":{"list":[{"text":"热门","pagePath":"pages/index/index","iconPath":"assets/tabbar/tab_hot_normal@3x.png","selectedIconPath":"assets/tabbar/tab_hot_press@3x.png"},{"text":"赛事","pagePath":"pages/allmatch/allmatch","iconPath":"assets/tabbar/tab_match_normal@3x.png","selectedIconPath":"assets/tabbar/tab_match_press@3x.png"}],"color":"#666666","selectedColor":"#2b7ffb","backgroundColor":"#ffffff"},"window":{"navigationBarBackgroundColor":"#0061B8","navigationBarTitleText":"腾讯体育+","backgroundColor":"#f3f3f7","backgroundTextStyle":"dark","enablePullDownRefresh":true},"debug":true,"networkTimeout":{"uploadFile":3000000}}')}},[[313,0,1,2]]]); 
 			}); 	require("pages/game/game.js");
 		__wxRoute = 'pages/team/team';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/team/team.js';	define("pages/team/team.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([[23],{171:function(e,a,t){t.d(a,"a",(function(){return n})),t.d(a,"b",(function(){return o}));var n=function(){},o=[]},385:function(e,a,t){e.exports=t(386)},386:function(e,a,t){var n,o=t(4),r=(n=t(387))&&n.__esModule?n:{default:n};(0,o.TuaPage)(r.default)},387:function(e,a,t){t.r(a);var n=t(171),o=t(73);for(var r in o)["default"].indexOf(r)<0&&function(e){t.d(a,e,(function(){return o[e]}))}(r);var s=t(0),i=Object(s.a)(o.default,n.a,n.b,!1,null,null,null);a.default=i.exports},6:function(e){e.exports=JSON.parse('{"name":"sportsplus","version":"2.18.1","description":"","scripts":{"start":"tua-mp-service serve","build":"npm run clean && tua-mp-service build","wd":"cd src/searchWidget && wdcompile","clean":"rimraf dist/*"},"author":"omgweb","dependencies":{"js-md5":"^0.7.3","qqmap-wx-jssdk":"^1.0.0","tua-api":"^1.4.0","tua-mp":"^0.8.3","tua-storage":"^1.8.1"},"devDependencies":{"@tua-mp/service":"0.3.0","babel-loader":"^7.1.5","babel-plugin-transform-runtime":"^6.23.0","babel-preset-env":"^1.7.0","babel-preset-stage-0":"^6.24.1","babel-runtime":"6.26.0","css-loader":"1.0.1","file-loader":"1.1.11","miniprogram-api-typings":"^3.9.0","rimraf":"^3.0.0","sass-loader":"7.3.1","url-loader":"1.1.2","vue-loader":"15.7.1"}}')},7:function(e){e.exports=JSON.parse('{"pages":["pages/index/index","game","pages/news/news","pages/game/game","pages/team/team","pages/video/video","pages/player/player","pages/webview/webview","pages/calendar/calendar","pages/allmatch/allmatch","pages/searchResult/searchResult"],"tabBar":{"list":[{"text":"热门","pagePath":"pages/index/index","iconPath":"assets/tabbar/tab_hot_normal@3x.png","selectedIconPath":"assets/tabbar/tab_hot_press@3x.png"},{"text":"赛事","pagePath":"pages/allmatch/allmatch","iconPath":"assets/tabbar/tab_match_normal@3x.png","selectedIconPath":"assets/tabbar/tab_match_press@3x.png"}],"color":"#666666","selectedColor":"#2b7ffb","backgroundColor":"#ffffff"},"window":{"navigationBarBackgroundColor":"#0061B8","navigationBarTitleText":"腾讯体育+","backgroundColor":"#f3f3f7","backgroundTextStyle":"dark","enablePullDownRefresh":true},"debug":true,"networkTimeout":{"uploadFile":3000000}}')},73:function(e,a,t){t.r(a);var n=t(74),o=t.n(n);for(var r in n)["default"].indexOf(r)<0&&function(e){t.d(a,e,(function(){return n[e]}))}(r);a.default=o.a},74:function(e,a,t){Object.defineProperty(a,"__esModule",{value:!0});var n=t(1),o=t(10),r=!1;a.default={data:function(){return{url:"https://sports.qq.com/kbsweb/mobile/team.htm",teamId:"",teamName:"",competitionId:""}},computed:{syncParams:function(){return{teamId:(0,n.decodeUntilEqual)(this.teamId),competitionId:this.competitionId}}},onLoad:function(e){var a=e.teamId,t=void 0===a?"357":a,o=e.teamName,s=void 0===o?"":o,i=e.competitionId,l=void 0===i?"4":i;r=!1,this.teamId=t,this.teamName=s,this.competitionId=l,this.url+="?"+(0,n.getParamStrFromObj)(this.syncParams)},onShow:function(){this.setNavBarColor()},onUnload:function(){r=!0,wx.setNavigationBarColor({frontColor:"#ffffff",backgroundColor:"#0061B8"})},onShareAppMessage:function(){var e=this.teamName+"球队主页";return(0,n.getShareAppMessage)({title:e})},methods:{setNavBarColor:function(){var e=this,a={key:o.teamApi.baseInfo.key,expires:60,syncParams:this.syncParams};(0,n.fetchDataByStorage)(a).then((function(a){var t=a.baseInfo,n=t.cnName,o=t.enName,s=t.teamColor4H5;r||(e.teamName=n||o,wx.setNavigationBarColor({frontColor:"#ffffff",backgroundColor:s}))})).catch(console.error)}}}}},[[385,0,1,2]]]); 
 			}); 	require("pages/team/team.js");
 		__wxRoute = 'pages/video/video';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/video/video.js';	define("pages/video/video.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([[24],{153:function(t,e,i){var n=i(78),o=i.n(n);e.default=o.a},172:function(t,e,i){i.d(e,"a",(function(){return n})),i.d(e,"b",(function(){return o}));var n=function(){},o=[]},388:function(t,e,i){t.exports=i(389)},389:function(t,e,i){var n,o=i(4),r=(n=i(390))&&n.__esModule?n:{default:n};(0,o.TuaPage)(r.default)},390:function(t,e,i){i.r(e);var n=i(172),o=i(75);for(var r in o)["default"].indexOf(r)<0&&function(t){i.d(e,t,(function(){return o[t]}))}(r);i(391);var a=i(0),s=i(153),c=Object(a.a)(o.default,n.a,n.b,!1,null,null,null);"function"==typeof s.default&&Object(s.default)(c),e.default=c.exports},391:function(t,e,i){var n=i(77);i.n(n).a},6:function(t){t.exports=JSON.parse('{"name":"sportsplus","version":"2.18.1","description":"","scripts":{"start":"tua-mp-service serve","build":"npm run clean && tua-mp-service build","wd":"cd src/searchWidget && wdcompile","clean":"rimraf dist/*"},"author":"omgweb","dependencies":{"js-md5":"^0.7.3","qqmap-wx-jssdk":"^1.0.0","tua-api":"^1.4.0","tua-mp":"^0.8.3","tua-storage":"^1.8.1"},"devDependencies":{"@tua-mp/service":"0.3.0","babel-loader":"^7.1.5","babel-plugin-transform-runtime":"^6.23.0","babel-preset-env":"^1.7.0","babel-preset-stage-0":"^6.24.1","babel-runtime":"6.26.0","css-loader":"1.0.1","file-loader":"1.1.11","miniprogram-api-typings":"^3.9.0","rimraf":"^3.0.0","sass-loader":"7.3.1","url-loader":"1.1.2","vue-loader":"15.7.1"}}')},7:function(t){t.exports=JSON.parse('{"pages":["pages/index/index","game","pages/news/news","pages/game/game","pages/team/team","pages/video/video","pages/player/player","pages/webview/webview","pages/calendar/calendar","pages/allmatch/allmatch","pages/searchResult/searchResult"],"tabBar":{"list":[{"text":"热门","pagePath":"pages/index/index","iconPath":"assets/tabbar/tab_hot_normal@3x.png","selectedIconPath":"assets/tabbar/tab_hot_press@3x.png"},{"text":"赛事","pagePath":"pages/allmatch/allmatch","iconPath":"assets/tabbar/tab_match_normal@3x.png","selectedIconPath":"assets/tabbar/tab_match_press@3x.png"}],"color":"#666666","selectedColor":"#2b7ffb","backgroundColor":"#ffffff"},"window":{"navigationBarBackgroundColor":"#0061B8","navigationBarTitleText":"腾讯体育+","backgroundColor":"#f3f3f7","backgroundTextStyle":"dark","enablePullDownRefresh":true},"debug":true,"networkTimeout":{"uploadFile":3000000}}')},75:function(t,e,i){i.r(e);var n=i(76),o=i.n(n);for(var r in n)["default"].indexOf(r)<0&&function(t){i.d(e,t,(function(){return n[t]}))}(r);e.default=o.a},76:function(t,e,i){var n=f(i(222)),o=f(i(19)),r=f(i(30)),a=f(i(13)),s=f(i(24)),c=f(i(25)),d=f(i(16));Object.defineProperty(e,"__esModule",{value:!0});var l=d.default||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var n in i)Object.prototype.hasOwnProperty.call(i,n)&&(t[n]=i[n])}return t},u=function(t,e){if(Array.isArray(t))return t;if((0,s.default)(Object(t)))return function(t,e){var i=[],n=!0,o=!1,r=void 0;try{for(var a,s=(0,c.default)(t);!(n=(a=s.next()).done)&&(i.push(a.value),!e||i.length!==e);n=!0);}catch(t){o=!0,r=t}finally{try{!n&&s.return&&s.return()}finally{if(o)throw r}}return i}(t,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")},h=f(i(145)),p=i(10),m=i(1);function f(t){return t&&t.__esModule?t:{default:t}}var v=null,g=0;e.default={data:function(){return{cid:"",vid:"",title:"",nextOne:{vid:"",top:0},videoList:[],isAutoPlay:!1,lastVideoIdx:0,tvpUrl:"",tvpTop:-1e3,tvpHeight:225,tvpErrStr:"",fullScreen:!1,scrollTop:0,preScrollTop:0,hasTouchEnd:!0,contentHeight:1e3,comment:{total:0,cTitle:"",isHide:!0,targetId:"",scrollTop:0,indexscore:0,commentMap:{},commentIds:[],animateData:{},hasValue:!0},reply:{total:0,isHide:!0,commentId:"",replyList:[],scrollTop:0,animateData:{}},hasPageReset:!0,lastItemHeight:350}},computed:{curVidIdx:function(){return this.findVidIndex(this.vid)},curVidTop:function(){return this.itemHeight*this.curVidIdx},popupHeight:function(){return this.contentHeight-this.tvpHeight},tvpClassStr:function(){return this.comment.isHide?"":"show-popup"},tvpStyleStr:function(){return this.comment.isHide?"top: "+this.tvpTop+"px;":"height: "+this.contentHeight+"px;"},contentStyleStr:function(){return this.comment.isHide?"":"overflow: hidden; height: "+this.contentHeight+"px;"},hasMoreVideo:function(){return this.fullVideoList||(this.fullVideoList=[]),this.lastVideoIdx<this.fullVideoList.length},hasMoreComment:function(){return this.comment.hasValue&&this.comment.commentIds.length<this.comment.total}},onLoad:function(t){var e=this,i=t.vid,n=void 0===i?"":i,o=t.cid,r=void 0===o?"":o;this.setIsAutoPlay(),this.cid=r,(0,m.getWindowSize)().then((function(t){var i=t.width,n=t.height;e.tvpHeight=Math.floor(.57*i),e.contentHeight=n})),this.init({vid:n,cid:r})},methods:{noop:function(){},onTvpFullScreen:function(t){var e=(0,m.getValFromEvent)(t).fullScreen;this.fullScreen=e},init:function(t){var e=this,i=t.vid,n=void 0===i?"":i,o=t.cid,a=void 0===o?"":o,s={key:p.videoApi.detail.key,syncParams:{cid:a,vid:n}};(0,m.fetchDataByStorage)(s).then((function(t){var i=t.video,o=t.cover,a=(o=void 0===o?{}:o).videos,s=void 0===a?[]:a,c=o.title,d=void 0===c?i.title:c;e.title=d,i?e.fullVideoList=[i].concat(function(t){if(Array.isArray(t)){for(var e=0,i=Array(t.length);e<t.length;e++)i[e]=t[e];return i}return(0,r.default)(t)}(s.filter((function(t){var e=t.vid;return n!==e})))):(e.fullVideoList=s,n=s[0].vid),e.getMoreVideo(),e.setNextVid({vid:n,top:0}),""===e.cid&&e.onTapShowComment({currentTarget:{dataset:{targetid:i.targetId}}})})).catch((function(t){var e=t.message;console.error(e),wx.showToast({title:e,icon:"loading"})}))},getMoreComment:function(){if(this.hasMoreComment){var t={pageflag:1,indexscore:this.comment.indexscore};this.getComments(t)}},getMoreVideo:function(){this.lastVideoIdx+=10;var t=this.fullVideoList.slice(this.lastVideoIdx-10,this.lastVideoIdx);this.videoList=this.videoList.concat(t)},onReachBottom:function(){this.hasMoreVideo&&this.comment.isHide&&this.getMoreVideo()},findVidIndex:function(t){return this.videoList.findIndex((function(e){var i=e.vid;return t===i}))},onTouchStart:function(){this.hasTouchEnd=!1,this.nextOne.vid=""},onTouchEnd:function(){this.hasTouchEnd=!0,this.nextOne.vid&&this.setNextVid(this.nextOne)},setNextVid:function(t){var e=t.vid,i=t.top;if(console.log("vid",e),console.log("top",i),!this.hasTouchEnd)return this.nextOne.vid=e,void(this.nextOne.top=i);this.nextOne.vid="",this.createTvpVideo(e,i)},onPageScroll:function(t){var e=this,i=t.scrollTop;if(this.comment.isHide)if(this.hasPageReset){var n=Date.now(),o=function(){return e.setVideoHeightAndScrollTopList().then((function(){return e.activeVid(i)}))};if(n-g<600)return clearTimeout(v),void(v=setTimeout(o,300));g=n,o()}else this.hasPageReset=!0},activeVid:function(t){var e=t-this.scrollTop>0;this.scrollTop=t;var i=0,n=this.videoList.length-1;if(e){var o=this.__videoScrollTopList__.findIndex((function(e){return e>t})),r=-1===o?n:o,a=this.__videoHeightList__[r],s=this.__videoScrollTopList__[r]-t>.85*a;i=Math.min(n,s?r-1:r)}else{var c=this.__videoScrollTopList__.findIndex((function(e){return e>t}));i=c<0?n:c}console.log("activeVidIdx",i);var d=this.videoList[i].vid,l=this.__videoScrollTopList__[i];d!==this.vid?this.setNextVid({vid:d,top:l}):this.nextOne.vid=""},getRectAndSrollOffset:function(t){return new o.default((function(e){wx.createSelectorQuery().select(t).boundingClientRect().selectViewport().scrollOffset().exec(e)}))},setVideoHeightAndScrollTopList:function(){var t=this;return new o.default((function(e){wx.createSelectorQuery().selectAll(".js-video").boundingClientRect().exec((function(i){var n=u(i,1)[0],o=(void 0===n?[]:n).map((function(t){var e=t.height;return void 0===e?"":e})).filter((function(t){return t}));t.__videoHeightList__=o,t.lastItemHeight=o[o.length-1],t.__videoScrollTopList__=[];var r=0;t.__videoHeightList__.forEach((function(e){t.__videoScrollTopList__.push(r),r+=e})),e()}))}))},onTapCover:function(t){var e=this,i=t.currentTarget.dataset.vid;this.hasPageReset=!1,this.getRectAndSrollOffset("#tua"+i).then((function(t){var n=u(t,2),o=n[0],r=o.top,a=o.height,s=n[1].scrollTop,c=e.findVidIndex(i),d=(e.contentHeight-a)/2,l=0===c?0:s+r-d,h=0===c?0:l+d;e.scrollTop=l,wx.pageScrollTo({scrollTop:l}),e.createTvpVideo(i,h)}))},onTapShowAllReply:function(t){var e=this,i=t.currentTarget.dataset,n=i.targetid,o=i.commentid;this.reply.commentId=o;var r={key:p.commentApi.getRep.key,syncParams:{targetId:n,commentId:o}};(0,m.fetchDataByStorage)(r).then((function(t){var i=t.total,n=t.comments;e.reply.total=i,e.reply.replyList=n.map((function(t){var i=t.id,n=t.up,o=t.time,r=t.content,a=t.userinfo,s=a.head,c=a.nick,d=t.replyuser;return{id:i,up:n,timeStr:e.formatTime(o),content:r,userInfo:{head:s,nick:c},replyUser:"回复 "+d+": "}}))})).catch((function(t){var e=t.message;console.error(e),wx.showToast({title:e,icon:"loading"})})),this.animateReplyPopup()},getComments:function(t){var e=this,i=t.pageflag,o=void 0===i?0:i,a=t.targetId,s=void 0===a?this.comment.targetId:a,c=t.indexscore,d=void 0===c?0:c,u={key:p.commentApi.comment.key,syncParams:{pageflag:o,targetId:s,indexscore:d}};return(0,m.fetchDataByStorage)(u).then((function(t){var i=t.title,o=void 0===i?"全部评论":i,a=t.total,c=void 0===a?0:a,d=t.comment,u=(d=void 0===d?{}:d).common,h=void 0===u?{}:u,p=d.commentIds,m=void 0===p?[]:p;if(e.comment.total=c,e.comment.cTitle=o,m.length){var f=m[m.length-1],v=h[f]||{};e.comment.indexscore=v.indexscore||0}else e.comment.hasValue=!1;var g=m.filter((function(t){return"0"==h[t].parent}));e.comment.targetId===s?(e.comment.commentIds=(0,r.default)(new n.default(e.comment.commentIds.concat(g))),e.comment.commentMap=l({},e.comment.commentMap,e.mapCommentIds2DataMap(h,m))):(e.comment.hasValue=!0,e.comment.targetId=s,e.comment.commentIds=g,e.comment.commentMap=e.mapCommentIds2DataMap(h,m)),m.filter((function(t){return"0"!=h[t].parent})).forEach((function(t){var i=h[t].parent;e.comment.commentMap[i].children.push(t)}))}))},mapCommentIds2DataMap:function(t,e){var i=this;return e.map((function(e){var n=t[e],o=n.up,r=n.time,a=n.repnum,s=n.content,c=n.userinfo,d=c.head,l=c.nick,u=n.replyuser,h=void 0===u?"":u;return{id:e,up:o,repnum:a,timeStr:i.formatTime(r),content:s,userInfo:{head:d,nick:l},children:[],replyDesc:h?l+" 回复 "+h+": ":l+": "}})).reduce((function(t,e){return l({},t,(i={},o=e,(n=e.id)in i?(0,a.default)(i,n,{value:o,enumerable:!0,configurable:!0,writable:!0}):i[n]=o,i));var i,n,o}),{})},onTapShowComment:function(t){var e=t.currentTarget.dataset.targetid;this.getComments({targetId:e}).then(this.animateCommentPopup)},formatTime:function(t){var e=1e3*t;return e?new Date(e).toLocaleString():""},animatePopup:function(t){var e=this,i=wx.createAnimation({delay:0,duration:300,timingFunction:"ease-in-out"}),n=this[t].isHide,r=2*this.popupHeight,a=n?r:0,s=n?0:r;return i.translateY(a).step(),this[t].animateData=i.export(),new o.default((function(o,r){setTimeout((function(){i.translateY(s).step(),e[t].isHide=!n,e[t].animateData=i.export(),o()}),300)}))},animateReplyPopup:function(){var t=this;this.animatePopup("reply").then((function(){t.reply.isHide||(t.reply.scrollTop-=1)}))},animateCommentPopup:function(){var t=this;this.hasPageReset=!1,this.comment.isHide&&(this.preScrollTop=this.scrollTop),this.animatePopup("comment").then((function(){t.comment.isHide?(t.scrollTop=t.preScrollTop,wx.pageScrollTo({duration:0,scrollTop:t.scrollTop})):t.comment.scrollTop-=1}))},createTvpVideo:function(t,e){var i=this;t!==this.vid&&(this.TvpVideo&&this.TvpVideo.stop(),this.TvpVideo=(0,h.default)(t,{from:"v4160",getReportParam:function(t){t(null,{hc_openid:"123",rmd:"hehe"})}}),this.TvpVideo.on("contentchange",(function(n){var o=n.currentContent;o&&(i.vid=t,i.tvpUrl=o.url,i.tvpTop=e)})),this.TvpVideo.on("error",(function(n){console.log("直播错误",n),i.vid=t,i.tvpTop=e,i.tvpErrStr=n.message||"您当前的环境无法播放，请在腾讯体育客户端中观看"})))},setIsAutoPlay:function(){var t=this;wx.getNetworkType({success:function(e){"wifi"===e.networkType&&(t.isAutoPlay=!0)}})},__onTvpPlay:function(){this.TvpVideo&&this.TvpVideo.onContentPlay()},__onTvpPause:function(){this.TvpVideo&&this.TvpVideo.onContentPause()},__onTvpEnded:function(){if(this.TvpVideo&&this.TvpVideo.onContentEnd(),this.comment.isHide&&!this.fullScreen){var t=this.curVidIdx+1;if(t!==this.videoList.length){var e=this.videoList[t].vid;this.onTapCover({currentTarget:{dataset:{vid:e}}})}}},__onTvpTimeupdate:function(t){this.TvpVideo&&this.TvpVideo.onContentTimeupdate(null,t)},__onTvpError:function(t){var e=t.currentTarget,i=t.detail;-1!=+e.dataset.contentid&&-1==i.errMsg.indexOf("updateVideoPlayer")&&this.TvpVideo&&this.TvpVideo.onContentError(null,t)},onShareAppMessage:function(t){var e=t.target,i=(e=void 0===e?{}:e).dataset,n=(i=void 0===i?{}:i).vid,o=void 0===n?this.vid:n,r=i.cid,a=void 0===r?this.cid:r,s=i.title,c=void 0===s?this.title:s,d=i.url;return(0,m.getShareAppMessage)({title:"【视频】"+c,options:{vid:o,cid:a},imageUrl:d})}}}},77:function(t,e,i){},78:function(t,e,i){t.exports=i.p+"pages/video/video.json"}},[[388,0,1,2]]]); 
 			}); 	require("pages/video/video.js");
 		__wxRoute = 'pages/player/player';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/player/player.js';	define("pages/player/player.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([[21],{170:function(e,a,t){t.d(a,"a",(function(){return r})),t.d(a,"b",(function(){return n}));var r=function(){},n=[]},363:function(e,a,t){e.exports=t(364)},364:function(e,a,t){var r,n=t(4),o=(r=t(365))&&r.__esModule?r:{default:r};(0,n.TuaPage)(o.default)},365:function(e,a,t){t.r(a);var r=t(170),n=t(71);for(var o in n)["default"].indexOf(o)<0&&function(e){t.d(a,e,(function(){return n[e]}))}(o);var s=t(0),i=Object(s.a)(n.default,r.a,r.b,!1,null,null,null);a.default=i.exports},6:function(e){e.exports=JSON.parse('{"name":"sportsplus","version":"2.18.1","description":"","scripts":{"start":"tua-mp-service serve","build":"npm run clean && tua-mp-service build","wd":"cd src/searchWidget && wdcompile","clean":"rimraf dist/*"},"author":"omgweb","dependencies":{"js-md5":"^0.7.3","qqmap-wx-jssdk":"^1.0.0","tua-api":"^1.4.0","tua-mp":"^0.8.3","tua-storage":"^1.8.1"},"devDependencies":{"@tua-mp/service":"0.3.0","babel-loader":"^7.1.5","babel-plugin-transform-runtime":"^6.23.0","babel-preset-env":"^1.7.0","babel-preset-stage-0":"^6.24.1","babel-runtime":"6.26.0","css-loader":"1.0.1","file-loader":"1.1.11","miniprogram-api-typings":"^3.9.0","rimraf":"^3.0.0","sass-loader":"7.3.1","url-loader":"1.1.2","vue-loader":"15.7.1"}}')},7:function(e){e.exports=JSON.parse('{"pages":["pages/index/index","game","pages/news/news","pages/game/game","pages/team/team","pages/video/video","pages/player/player","pages/webview/webview","pages/calendar/calendar","pages/allmatch/allmatch","pages/searchResult/searchResult"],"tabBar":{"list":[{"text":"热门","pagePath":"pages/index/index","iconPath":"assets/tabbar/tab_hot_normal@3x.png","selectedIconPath":"assets/tabbar/tab_hot_press@3x.png"},{"text":"赛事","pagePath":"pages/allmatch/allmatch","iconPath":"assets/tabbar/tab_match_normal@3x.png","selectedIconPath":"assets/tabbar/tab_match_press@3x.png"}],"color":"#666666","selectedColor":"#2b7ffb","backgroundColor":"#ffffff"},"window":{"navigationBarBackgroundColor":"#0061B8","navigationBarTitleText":"腾讯体育+","backgroundColor":"#f3f3f7","backgroundTextStyle":"dark","enablePullDownRefresh":true},"debug":true,"networkTimeout":{"uploadFile":3000000}}')},71:function(e,a,t){t.r(a);var r=t(72),n=t.n(r);for(var o in r)["default"].indexOf(o)<0&&function(e){t.d(a,e,(function(){return r[e]}))}(o);a.default=n.a},72:function(e,a,t){Object.defineProperty(a,"__esModule",{value:!0});var r=t(10),n=t(1),o=!1;a.default={data:function(){return{playerId:"",playerName:"",competitionId:""}},computed:{url:function(){return"https://sports.qq.com/kbsweb/mobile/player.htm#/"+this.competitionId+"/"+this.playerId+"/info"},syncParams:function(){return{playerId:this.playerId,competitionId:this.competitionId}}},onLoad:function(e){var a=e.playerId,t=void 0===a?"":a,r=e.playerName,s=void 0===r?"":r,i=e.competitionId,l=void 0===i?"":i;o=!1,this.playerId=t,this.playerName=(0,n.decodeUntilEqual)(s),this.competitionId=l},onShow:function(){this.setNavBarColor()},onUnload:function(){o=!0,wx.setNavigationBarColor({frontColor:"#ffffff",backgroundColor:"#0061B8"})},onShareAppMessage:function(){var e=this.playerName+"个人主页";return(0,n.getShareAppMessage)({title:e})},methods:{setNavBarColor:function(){var e={key:r.playerUnionApi.baseInfo.key,expires:60,syncParams:this.syncParams};(0,n.fetchDataByStorage)(e).then((function(e){var a=e.teamInfo.teamColor4H5;o||wx.setNavigationBarColor({frontColor:"#ffffff",backgroundColor:a})})).catch(console.error)}}}}},[[363,0,1,2]]]); 
 			}); 	require("pages/player/player.js");
 		__wxRoute = 'pages/webview/webview';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/webview/webview.js';	define("pages/webview/webview.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([[25],{154:function(e,a,t){var n=t(81),r=t.n(n);a.default=r.a},173:function(e,a,t){t.d(a,"a",(function(){return n})),t.d(a,"b",(function(){return r}));var n=function(){},r=[]},392:function(e,a,t){e.exports=t(393)},393:function(e,a,t){var n,r=t(4),s=(n=t(394))&&n.__esModule?n:{default:n};(0,r.TuaPage)(s.default)},394:function(e,a,t){t.r(a);var n=t(173),r=t(79);for(var s in r)["default"].indexOf(s)<0&&function(e){t.d(a,e,(function(){return r[e]}))}(s);var o=t(0),l=t(154),u=Object(o.a)(r.default,n.a,n.b,!1,null,null,null);"function"==typeof l.default&&Object(l.default)(u),a.default=u.exports},6:function(e){e.exports=JSON.parse('{"name":"sportsplus","version":"2.18.1","description":"","scripts":{"start":"tua-mp-service serve","build":"npm run clean && tua-mp-service build","wd":"cd src/searchWidget && wdcompile","clean":"rimraf dist/*"},"author":"omgweb","dependencies":{"js-md5":"^0.7.3","qqmap-wx-jssdk":"^1.0.0","tua-api":"^1.4.0","tua-mp":"^0.8.3","tua-storage":"^1.8.1"},"devDependencies":{"@tua-mp/service":"0.3.0","babel-loader":"^7.1.5","babel-plugin-transform-runtime":"^6.23.0","babel-preset-env":"^1.7.0","babel-preset-stage-0":"^6.24.1","babel-runtime":"6.26.0","css-loader":"1.0.1","file-loader":"1.1.11","miniprogram-api-typings":"^3.9.0","rimraf":"^3.0.0","sass-loader":"7.3.1","url-loader":"1.1.2","vue-loader":"15.7.1"}}')},7:function(e){e.exports=JSON.parse('{"pages":["pages/index/index","game","pages/news/news","pages/game/game","pages/team/team","pages/video/video","pages/player/player","pages/webview/webview","pages/calendar/calendar","pages/allmatch/allmatch","pages/searchResult/searchResult"],"tabBar":{"list":[{"text":"热门","pagePath":"pages/index/index","iconPath":"assets/tabbar/tab_hot_normal@3x.png","selectedIconPath":"assets/tabbar/tab_hot_press@3x.png"},{"text":"赛事","pagePath":"pages/allmatch/allmatch","iconPath":"assets/tabbar/tab_match_normal@3x.png","selectedIconPath":"assets/tabbar/tab_match_press@3x.png"}],"color":"#666666","selectedColor":"#2b7ffb","backgroundColor":"#ffffff"},"window":{"navigationBarBackgroundColor":"#0061B8","navigationBarTitleText":"腾讯体育+","backgroundColor":"#f3f3f7","backgroundTextStyle":"dark","enablePullDownRefresh":true},"debug":true,"networkTimeout":{"uploadFile":3000000}}')},79:function(e,a,t){t.r(a);var n=t(80),r=t.n(n);for(var s in n)["default"].indexOf(s)<0&&function(e){t.d(a,e,(function(){return n[e]}))}(s);a.default=r.a},80:function(e,a,t){Object.defineProperty(a,"__esModule",{value:!0});var n=t(1);a.default={data:function(){return{url:""}},onLoad:function(e){this.url=(0,n.decodeUntilEqual)(e.url),console.log(this.url)}}},81:function(e,a,t){e.exports=t.p+"pages/webview/webview.json"}},[[392,0,1,2]]]); 
 			}); 	require("pages/webview/webview.js");
 		__wxRoute = 'pages/calendar/calendar';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/calendar/calendar.js';	define("pages/calendar/calendar.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([[17],{149:function(t,e,n){var a=n(59),r=n.n(a);e.default=r.a},166:function(t,e,n){n.d(e,"a",(function(){return a})),n.d(e,"b",(function(){return r}));var a=function(){},r=[]},309:function(t,e,n){t.exports=n(310)},310:function(t,e,n){var a,r=n(4),o=(a=n(311))&&a.__esModule?a:{default:a};(0,r.TuaPage)(o.default)},311:function(t,e,n){n.r(e);var a=n(166),r=n(56);for(var o in r)["default"].indexOf(o)<0&&function(t){n.d(e,t,(function(){return r[t]}))}(o);n(312);var i=n(0),u=n(149),s=Object(i.a)(r.default,a.a,a.b,!1,null,null,null);"function"==typeof u.default&&Object(u.default)(s),e.default=s.exports},312:function(t,e,n){var a=n(58);n.n(a).a},56:function(t,e,n){n.r(e);var a=n(57),r=n.n(a);for(var o in a)["default"].indexOf(o)<0&&function(t){n.d(e,t,(function(){return a[t]}))}(o);e.default=r.a},57:function(t,e,n){var a=h(n(49)),r=h(n(19)),o=h(n(30)),i=h(n(13)),u=h(n(24)),s=h(n(25)),c=h(n(16));Object.defineProperty(e,"__esModule",{value:!0});var l=c.default||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var a in n)Object.prototype.hasOwnProperty.call(n,a)&&(t[a]=n[a])}return t},d=function(t,e){if(Array.isArray(t))return t;if((0,u.default)(Object(t)))return function(t,e){var n=[],a=!0,r=!1,o=void 0;try{for(var i,u=(0,s.default)(t);!(a=(i=u.next()).done)&&(n.push(i.value),!e||n.length!==e);a=!0);}catch(t){r=!0,o=t}finally{try{!a&&u.return&&u.return()}finally{if(r)throw o}}return n}(t,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")};function h(t){return t&&t.__esModule?t:{default:t}}var f=n(10),p=n(1),g=n(50);function m(t,e,n){return e in t?(0,i.default)(t,e,{value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}function v(t){if(Array.isArray(t)){for(var e=0,n=Array(t.length);e<t.length;e++)n[e]=t[e];return n}return(0,o.default)(t)}var b=getApp().globalConf,y=function(t,e,n){var a=t.date.getFullYear(),r=t.date.getMonth(),o=7*e+n-t.date.getDay()+1;return(0,g.createKDateInstance)(new Date(a,r,o))},M=function(t,e,n,a){t=t||6,e=e||0;for(var r=[],o=(0,p.getYyyyMMdd)(new Date),i=e;i<t;i++){var u=[];if(y(a,i,0).inSameMonthWith(a)||y(a,i,6).inSameMonthWith(a)){for(var s=0;s<7;s++){var c=y(a,i,s),l=c.equals(o),d=c.toString("yyyy-MM-dd"),h=c.inSameMonthWith(a),f=n[d],g=f?f.number:0;u.push({day:c.toString("d"),matchNum:g,showInfo:!(0===g||!h),cellClass:(l?"month-grid-today":"")+(h?" selectable-grid":"")+(o===d?" match-viewing":""),dateString:d})}r.push(u)}}return r};e.default={data:function(){return{month:"",options:null,current:1,__current:1,monthList:[],contentHeight:1e3,cachedMonthMap:null}},onLoad:function(t){var e=this;this.options=t,wx.setNavigationBarTitle({title:"腾讯体育+"}),wx.showLoading({title:"加载中"});var n=t.date||b.curDate,a=[(0,p.getYyyyMMdd)((0,g.createKDateInstance)(n).jumpTo(0,-1,0)),n,(0,p.getYyyyMMdd)((0,g.createKDateInstance)(n).jumpTo(0,1,0))];b.storage.load({key:"calendarMonthMap",syncFn:function(){return r.default.resolve({})},expires:60}).then((function(t){var n=t.data;e.cachedMonthMap=n})).then((function(){return r.default.all(a.map(e.getCalendarNum.bind(e)))})).then((function(t){e.month=(0,p.getYyyyM)(n),e.monthList=t})).catch(console.error).then(wx.hideLoading)},onShow:function(){var t=this;(0,p.getWindowHeight)().then((function(e){t.contentHeight=e}))},onShareAppMessage:function(){return(0,p.getShareAppMessage)({title:"腾讯体育，在现场"})},methods:{handleChangeMonth:function(t){var e=this,n=t.detail.current,a=this.cachedMonthMap[this.monthList[n]].monthVal,r=this.monthList.length-1;if(0===n){var o=(0,g.createKDateInstance)(a).jumpTo(0,-1,0);this.month=this.monthList[n],this.getCalendarNum(o).then((function(t){e.monthList=[t].concat(v(e.monthList)),e.current=1,e.__current=1}))}else if(n===r){var i=(0,g.createKDateInstance)(a).jumpTo(0,1,0);this.month=this.monthList[n],this.getCalendarNum(i).then((function(t){e.monthList=[].concat(v(e.monthList),[t]),e.__current=n}))}else this.__current=n,this.month=this.monthList[n]},toMatchList:function(t){if(0!=+t.currentTarget.dataset.matchnum){var e=t.currentTarget.dataset.date;getCurrentPages().length>1?wx.reLaunch({url:"/pages/index/index?date="+e}):wx.redirectTo({url:"/pages/index/index?date="+e})}},returnToday:function(t){getCurrentPages().length>1?wx.reLaunch({url:"/pages/index/index"}):wx.redirectTo({url:"/pages/index/index"})},preMonth:function(){this.current=this.__current-1},nextMonth:function(){this.current=this.__current+1},getCalendarNum:function(t){var e=this,n=(0,p.getYyyyMMdd)(t),o=(0,p.getYyyyM)(t);return this.cachedMonthMap[o]?r.default.resolve(o):b.storage.load({key:f.matchApi.calendar.key,syncParams:{month:n},expires:60}).then((function(t){var e=t.code,i=t.data;if(0!==e||!i)return r.default.reject();var u=(0,a.default)(i).filter((function(t){return d(t,1)[0]})).map((function(t){var e=d(t,2),n=e[0],a=e[1].num;return{date:new Date(n),number:a}})),s=u.reduce((function(t,e){return l({},t,m({},(0,p.getYyyyMMdd)(e.date),e))}),{});return{month:o,monthVal:n,dates:M(6,0,s,u[0])}})).catch((function(){return{month:o,monthVal:n,dates:M(6,0,{},{date:t,number:0})}})).then((function(t){var n=t.month,a=l({},e.cachedMonthMap,m({},n,t));return e.cachedMonthMap=a,b.storage.save({key:"calendarMonthMap",data:{data:a},expires:60}).catch(console.warn),n}))}}}},58:function(t,e,n){},59:function(t,e,n){t.exports=n.p+"pages/calendar/calendar.json"},6:function(t){t.exports=JSON.parse('{"name":"sportsplus","version":"2.18.1","description":"","scripts":{"start":"tua-mp-service serve","build":"npm run clean && tua-mp-service build","wd":"cd src/searchWidget && wdcompile","clean":"rimraf dist/*"},"author":"omgweb","dependencies":{"js-md5":"^0.7.3","qqmap-wx-jssdk":"^1.0.0","tua-api":"^1.4.0","tua-mp":"^0.8.3","tua-storage":"^1.8.1"},"devDependencies":{"@tua-mp/service":"0.3.0","babel-loader":"^7.1.5","babel-plugin-transform-runtime":"^6.23.0","babel-preset-env":"^1.7.0","babel-preset-stage-0":"^6.24.1","babel-runtime":"6.26.0","css-loader":"1.0.1","file-loader":"1.1.11","miniprogram-api-typings":"^3.9.0","rimraf":"^3.0.0","sass-loader":"7.3.1","url-loader":"1.1.2","vue-loader":"15.7.1"}}')},7:function(t){t.exports=JSON.parse('{"pages":["pages/index/index","game","pages/news/news","pages/game/game","pages/team/team","pages/video/video","pages/player/player","pages/webview/webview","pages/calendar/calendar","pages/allmatch/allmatch","pages/searchResult/searchResult"],"tabBar":{"list":[{"text":"热门","pagePath":"pages/index/index","iconPath":"assets/tabbar/tab_hot_normal@3x.png","selectedIconPath":"assets/tabbar/tab_hot_press@3x.png"},{"text":"赛事","pagePath":"pages/allmatch/allmatch","iconPath":"assets/tabbar/tab_match_normal@3x.png","selectedIconPath":"assets/tabbar/tab_match_press@3x.png"}],"color":"#666666","selectedColor":"#2b7ffb","backgroundColor":"#ffffff"},"window":{"navigationBarBackgroundColor":"#0061B8","navigationBarTitleText":"腾讯体育+","backgroundColor":"#f3f3f7","backgroundTextStyle":"dark","enablePullDownRefresh":true},"debug":true,"networkTimeout":{"uploadFile":3000000}}')}},[[309,0,1,2]]]); 
 			}); 	require("pages/calendar/calendar.js");
 		__wxRoute = 'pages/allmatch/allmatch';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/allmatch/allmatch.js';	define("pages/allmatch/allmatch.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([[16],{148:function(e,a,t){var n=t(55),r=t.n(n);a.default=r.a},165:function(e,a,t){t.d(a,"a",(function(){return n})),t.d(a,"b",(function(){return r}));var n=function(){},r=[]},225:function(e,a,t){e.exports=t(226)},226:function(e,a,t){var n,r=t(4),s=(n=t(227))&&n.__esModule?n:{default:n};(0,r.TuaPage)(s.default)},227:function(e,a,t){t.r(a);var n=t(165),r=t(52);for(var s in r)["default"].indexOf(s)<0&&function(e){t.d(a,e,(function(){return r[e]}))}(s);t(308);var o=t(0),i=t(148),l=Object(o.a)(r.default,n.a,n.b,!1,null,null,null);"function"==typeof i.default&&Object(i.default)(l),a.default=l.exports},308:function(e,a,t){var n=t(54);t.n(n).a},52:function(e,a,t){t.r(a);var n=t(53),r=t.n(n);for(var s in n)["default"].indexOf(s)<0&&function(e){t.d(a,e,(function(){return n[e]}))}(s);a.default=r.a},53:function(e,a,t){Object.defineProperty(a,"__esModule",{value:!0});var n=t(10),r=t(1);a.default={data:function(){return{matchList:[],linkList:[]}},onLoad:function(){this.getCateColumns().then(this.fetchLinkList)},onPullDownRefresh:function(){this.getCateColumns(!0).catch(console.error).then(wx.stopPullDownRefresh)},methods:{fetchLinkList:function(){var e=this,a=n.mApi.getConfigData.key;(0,r.fetchDataByStorage)({key:a}).then((function(a){var t=a.data;t&&(0,r.tryCatch)((function(){var a=(JSON.parse(t)||{linkList:[]}).linkList,n=void 0===a?[]:a;e.linkList=n}))}))},getCateColumns:function(){var e=this,a=arguments.length>0&&void 0!==arguments[0]&&arguments[0];return(0,r.fetchDataByStorage)({key:n.matchUnionApi.cateColumns.key,expires:60,isForceUpdate:a}).then((function(a){e.matchList=a}))}},onShareAppMessage:function(){return(0,r.getShareAppMessage)({title:"最全的赛事类别一览"})}}},54:function(e,a,t){},55:function(e,a,t){e.exports=t.p+"pages/allmatch/allmatch.json"},6:function(e){e.exports=JSON.parse('{"name":"sportsplus","version":"2.18.1","description":"","scripts":{"start":"tua-mp-service serve","build":"npm run clean && tua-mp-service build","wd":"cd src/searchWidget && wdcompile","clean":"rimraf dist/*"},"author":"omgweb","dependencies":{"js-md5":"^0.7.3","qqmap-wx-jssdk":"^1.0.0","tua-api":"^1.4.0","tua-mp":"^0.8.3","tua-storage":"^1.8.1"},"devDependencies":{"@tua-mp/service":"0.3.0","babel-loader":"^7.1.5","babel-plugin-transform-runtime":"^6.23.0","babel-preset-env":"^1.7.0","babel-preset-stage-0":"^6.24.1","babel-runtime":"6.26.0","css-loader":"1.0.1","file-loader":"1.1.11","miniprogram-api-typings":"^3.9.0","rimraf":"^3.0.0","sass-loader":"7.3.1","url-loader":"1.1.2","vue-loader":"15.7.1"}}')},7:function(e){e.exports=JSON.parse('{"pages":["pages/index/index","game","pages/news/news","pages/game/game","pages/team/team","pages/video/video","pages/player/player","pages/webview/webview","pages/calendar/calendar","pages/allmatch/allmatch","pages/searchResult/searchResult"],"tabBar":{"list":[{"text":"热门","pagePath":"pages/index/index","iconPath":"assets/tabbar/tab_hot_normal@3x.png","selectedIconPath":"assets/tabbar/tab_hot_press@3x.png"},{"text":"赛事","pagePath":"pages/allmatch/allmatch","iconPath":"assets/tabbar/tab_match_normal@3x.png","selectedIconPath":"assets/tabbar/tab_match_press@3x.png"}],"color":"#666666","selectedColor":"#2b7ffb","backgroundColor":"#ffffff"},"window":{"navigationBarBackgroundColor":"#0061B8","navigationBarTitleText":"腾讯体育+","backgroundColor":"#f3f3f7","backgroundTextStyle":"dark","enablePullDownRefresh":true},"debug":true,"networkTimeout":{"uploadFile":3000000}}')}},[[225,0,1,2]]]); 
 			}); 	require("pages/allmatch/allmatch.js");
 		__wxRoute = 'pages/searchResult/searchResult';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/searchResult/searchResult.js';	define("pages/searchResult/searchResult.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([[22],{366:function(t,e,a){t.exports=a(367)},367:function(t,e,a){var n=m(a(22)),i=m(a(222)),r=m(a(49)),s=m(a(19)),o=m(a(382)),c=m(a(13)),u=m(a(30)),d=m(a(16)),l=m(a(24)),h=m(a(25)),f=function(t,e){if(Array.isArray(t))return t;if((0,l.default)(Object(t)))return function(t,e){var a=[],n=!0,i=!1,r=void 0;try{for(var s,o=(0,h.default)(t);!(n=(s=o.next()).done)&&(a.push(s.value),!e||a.length!==e);n=!0);}catch(t){i=!0,r=t}finally{try{!n&&o.return&&o.return()}finally{if(i)throw r}}return a}(t,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")},p=d.default||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var n in a)Object.prototype.hasOwnProperty.call(a,n)&&(t[n]=a[n])}return t};function m(t){return t&&t.__esModule?t:{default:t}}a(384);var b=a(4),g=a(1),T=a(3),v=a(10);function w(t){if(Array.isArray(t)){for(var e=0,a=Array(t.length);e<t.length;e++)a[e]=t[e];return a}return(0,u.default)(t)}function D(t,e,a){return e in t?(0,c.default)(t,e,{value:a,enumerable:!0,configurable:!0,writable:!0}):t[e]=a,t}function S(t,e){var a={};for(var n in t)e.indexOf(n)>=0||Object.prototype.hasOwnProperty.call(t,n)&&(a[n]=t[n]);return a}var y=getApp().globalConf;(0,b.TuaPage)({data:function(){return{tabs:[],title:"腾讯体育+",curIdx:0,curTab:"",curSubTab:"",isVsSchedule:!1,competitionId:"",contentHeight:1e3,toView:"",widgetToView:"",schedule:{dates:[],matches:[],apiMatches:{},isFetched:!1,isFetching:!1,isPreNoMore:!1,isPostNoMore:!1},isFetchTop:!1,hasTouchMove:!1,teamRank:{isFetched:!1},isWestTop:!0,teamRankTmpl:"srNBATeamRank",vsSchedule:{isFetched:!1},playerRank:{goal:null,point:null,steal:null,assist:null,blocked:null,rebound:null},widgetData:""}},onShow:function(){var t=this;(0,g.getWindowHeight)().then((function(e){t.setData({contentHeight:e})}))},onLoad:function(t){var e=this,a=t.tab,n=void 0===a?"schedule":a,i=t.subTab,r=void 0===i?"":i,s=t.columnId,o=void 0===s?1e5:s,c=t.widgetData,u=t.serviceType;if(c){try{c=JSON.parse((0,g.decodeUntilEqual)(c))}catch(t){}console.log("columnId",o),console.log("widgetData",c),console.log("serviceType",u);var d=c.data.jumpUrl,l=void 0===d?"":d;if("81"==u){var h=(0,g.getUrlParams)(l),f=h.columnId,p=h.competitionId,m=void 0===p?f||o:p;return void this.fetchColumnTabs(m).then((function(t){var a=t.tabs,i=t.title;(0,g.tryCatch)((function(){e.setLoadedData({tab:n,tabs:a,title:i,subTab:r,competitionId:m})}))}))}(0,g.tryCatch)((function(){e.loadWidgetData(c)}))}else this.fetchColumnTabs(o).then((function(t){var a=t.tabs,i=t.title;(0,g.tryCatch)((function(){e.setLoadedData({tab:n,tabs:a,title:i,subTab:r,competitionId:o})}))}))},loadWidgetData:function(t){var e=this;if(t){try{t=JSON.parse((0,g.decodeUntilEqual)(t))}catch(t){}console.log(t);var a=t.data,n=a.jumpUrl,i=void 0===n?"":n,r=a.matches,s=void 0===r?[]:r,c=a.subTitle,u=a.dataType,d=a.teamIdsParam,l=(0,g.getUrlParams)(i).columnId||(0,g.getUrlParams)(i).competitionId,h=T.WIDGET_DT_MAP[l][u],f=h.tab,p=h.subTab;if(3==+u||2==+u)return this.setData({title:c,vsSchedule:{},widgetData:(0,o.default)(t),isVsSchedule:!0,widgetToView:"tua"+s[0].startTime.split(" ")[0]}),this.fetchData({curTab:f,teamIdsParam:d,jumpUrl:i}),void wx.setNavigationBarTitle({title:c});var m=(0,g.getUrlParams)(i).date,b=1==+u?m||s[0].startTime.split(" ")[0]:null,v="4_1_1"===String(u),w=1==+u?m?"tua"+m:"tua"+s[0].mid:"";console.log("widgetToView: "+w),this.fetchColumnTabs(l).then((function(t){var a=t.tabs,n=t.title;e.setLoadedData({tab:f,tabs:a,date:b,flag:2,title:n,subTab:p,isWestTop:v,widgetToView:w,competitionId:l})}))}},setLoadedData:function(t){var e=t.tab,a=t.tabs,n=t.date,i=t.flag,r=t.title,s=t.subTab,o=S(t,["tab","tabs","date","flag","title","subTab"]);this.setData({tabs:a});var c=a.some((function(t){return t.path===e}))?e:"schedule",u=a.findIndex((function(t){return t.path===c})),d=s||this.getCurSubTab(c);this.setData(p({title:r,curIdx:u,curTab:c,curSubTab:d},o)),this.fetchData({curTab:c,curSubTab:d,date:n,flag:i}),wx.setNavigationBarTitle({title:r})},handleScrollToLimit:function(t){var e=t.detail.direction,a=this.data.schedule,n=a.isFetching,i=a.isPreNoMore,r=a.isPostNoMore;n||"top"===e&&i||"bottom"===e&&r||("top"!==e?this.fetchScrollData(e):this.setData({isFetchTop:!0}))},fetchScrollData:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"top";this.setData({isFetchTop:!1,"schedule.isFetching":!0});var e=this.data.schedule.dates,a=e.reduce((function(t,e){return t>e?t:e})),n=e.reduce((function(t,e){return t<e?t:e})),i="top"===t?n:a,r="top"===t?1:0;this.fetchData({curTab:"schedule",date:i,flag:r})},fetchData:function(t){var e=t.date,a=t.flag,n=t.curTab,i=t.jumpUrl,r=t.isSwipe,s=t.curSubTab,o=t.teamIdsParam,c=S(t,["date","flag","curTab","jumpUrl","isSwipe","curSubTab","teamIdsParam"]);switch(n){case"rank":this.fetchTeamRank();break;case"player":this.fetchPlayerRank(s);break;case"goal":case"assist":this.fetchPlayerRank(n);break;case"schedule":this.fetchSchedule(p({date:e,flag:a,isSwipe:r},c));break;case"versus":this.fetchVsSchedule(o);break;case"teamSchedule":this.fetchTeamSchedule(i);break;default:console.error("unknow curTab: "+n)}},fetchVsSchedule:function(t){var e=this;return y.storage.load({key:v.matchApi.vslist.key,syncParams:{teamIdsParam:t}}).then((function(t){console.log("fetchVsSchedule",t);var a=t.code,n=t.data;if(0!==a||!n.dates||!n.matches)return s.default.reject({code:a});e.setData({vsSchedule:{dates:n.dates,dateDesc:n.dates.map(g.getTargetTimeStr),isFetched:!0,apiMatches:(0,r.default)(n.matches).map((function(t){var e=f(t,2);return D({},e[0],e[1].list.map(g.genScheduleOneMatchData))})).reduce((function(t,e){return p({},t,e)}),{})}});var i=e.data.widgetToView;setTimeout((function(){return e.setData({toView:i})}),300)})).catch((function(){e.setData({vsSchedule:{dates:[],isFetched:!0}})}))},fetchSchedule:function(t){var e=this,a=t.date,n=void 0===a?"":a,i=t.flag,r=void 0===i?0:i,o=S(t,["date","flag"]);return this.setData({"schedule.isFetching":!0}),y.storage.load({key:v.matchApi.list.key,syncParams:{date:n,flag:r,columnId:this.data.competitionId}}).then((function(t){var a=t.code,i=t.data;if(0!==a)return s.default.reject({code:a});e.genScheduleData(p({data:i,date:n,flag:r,isCacheData:!1},o))}))},fetchTeamSchedule:function(t){var e=this;return y.storage.load({key:v.teamApi.matchList.key,syncParams:(0,g.getUrlParams)(t)}).then((function(t){var a=t.code,n=t.data;if(0!==a)return s.default.reject({code:a});for(var o=(0,r.default)(n).map((function(t){var e=f(t,2);return e[0],e[1]})).reduce((function(t,e){return[].concat(w(t),w(e))}),[]).map((function(t){return p({},t,{date:t.startTime.split(" ")[0],matchInfo:t})})),c=(0,u.default)(new i.default(o.map((function(t){return t.date})))),d=[],l={},h=0;h<o.length;h++){var m=o[h],b=m.date;-1!==d.indexOf(b)?l[b]=l[b].concat((0,g.genScheduleOneMatchData)(m)):l[b]=[(0,g.genScheduleOneMatchData)(m)],d=d.concat(b)}e.setData({vsSchedule:{dates:c,dateDesc:c.map(g.getTargetTimeStr),isFetched:!0,apiMatches:l}});var T=e.data.widgetToView;setTimeout((function(){return e.setData({toView:T})}),300)}))},fetchColumnTabs:function(t,e){return y.storage.load({key:v.matchApi.columnTabs.key,expires:60,syncParams:{columnId:t}}).then((function(t){var e=t.code,a=t.data,n=[{path:"schedule",desc:"赛程"}];if(0!==e)return{tabs:n,title:"腾讯体育+"};var i=a.rankTabs,r=void 0===i?[]:i,s=a.columnName,o=void 0===s?"腾讯体育+":s,c=a.needSchedule,u=r.map((function(t){return 1==+t.isTeamRank?p({},t,{path:"rank"}):p({},t,T.RANK_TABS_TYPE_MAP[t.type])})).filter((function(t){return t.path}));return{tabs:c?[].concat(n,w(u)):u,title:o}}))},fetchTeamRank:function(){var t=this,e=this.data.competitionId;return y.storage.load({key:v.teamApi.rank.key,syncParams:{competitionId:e}}).then((function(a){var n=a.code,i=a.data;if(0!==n)return s.default.reject({code:n});var r,o,c=(r=i.type,100008==+(o=e)?{fn:"genCBATeamRank",tmpl:"srCBATeamRank"}:941==+o?{fn:"genSoccerCLTeamRank",tmpl:"srSoccerCLTeamRank"}:T.TEAM_RANK_MAP[r]),u=c.fn,d=c.tmpl;t.setData({teamRankTmpl:d}),t[u](i)}))},fetchPlayerRank:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"point",a=this.data.competitionId;return y.storage.load({key:v.playerApi.rank.key,syncParams:{selects:e,competitionId:a}}).then((function(a){var n=a.code,i=a.data;if(0!=+n||""===e||!i[e])return s.default.reject({code:n});t.setData(D({},"playerRank."+e,{list:i[e].map((function(t){return p({},t,{icon:t.icon||T.DEFAULT_AVATAR})})),isFetched:!0,competitionId:t.data.competitionId}))})).catch((function(){t.setData(D({},"playerRank."+e,{list:[],isFetched:!0,competitionId:t.data.competitionId}))}))},genScheduleData:function(t){var e=this,a=t.data,n=t.date,i=t.flag,s=t.isSwipe,o=void 0!==s&&s,c=t.isCacheData,u=void 0!==c&&c,d=this.data.schedule,l=d.dates,h=void 0===l?[]:l,m=d.matches,b=void 0===m?{}:m,T=a.matches,v=a.dates.filter((function(t){return T[t]})),S={dates:[].concat(w(h),w(v.filter((function(t){return-1===h.indexOf(t)})))).sort(),matches:p({},b,T)};S.dateDesc=S.dates.map(g.getTargetTimeStr),S.apiMatches=(0,r.default)(S.matches).filter((function(t){var e=f(t,1)[0];return!/^__.*__$/.test(e)})).map((function(t){var e=f(t,2),a=e[0],n=e[1].list;return D({},a,(void 0===n?[]:n).map(g.genScheduleOneMatchData))})).reduce((function(t,e){return p({},t,e)}),{});var y=this.setToView({date:n,flag:i,dates:v,schedule:S,isCacheData:u});this.setData({schedule:p({},this.data.schedule,S,{isFetched:!0,isFetching:!1})}),this.data.hasTouchMove&&0===Number(i)||o||setTimeout((function(){return e.setData({toView:y})}),300)},setToView:function(t){var e=t.date,a=t.flag,n=t.dates,i=t.schedule,s=t.isCacheData,o="tua"+(e||n[0]);if(0===n.length&&(0==+a?i.isPostNoMore=!0:(i.isPreNoMore=!0,o="preNoMore")),this.data.hasTouchMove||(o=this.data.toView||o),!(this.data.hasTouchMove||s&&this.data.schedule.isFetched)){var c=(0,r.default)(i.apiMatches).map((function(t){var e=f(t,2);return e[0],e[1].find((function(t){return t.isInPlay}))})).filter((function(t){return t})).map((function(t){return t.mid})),u=f(c,1)[0],d=(0,r.default)(i.apiMatches).map((function(t){var e=f(t,2);return e[0],e[1].slice().reverse().find((function(t){return 2==+t.livePeriod}))})).filter((function(t){return t})).map((function(t){return t.mid}));o=this.data.widgetToView||(u?"tua"+u:d.length>0?"tua"+d.pop():o),this.data.toView=o}return console.log("toView: "+o),o},genSoccerTeamRank:function(t){var e=t.list;this.setData({teamRank:{idxArr:e.map((function(t){return p({},t,{matchNum:Number(t.winMatchCount)+Number(t.planishMatchCount)+Number(t.lostMatchCount)})})),isFetched:!0,competitionId:this.data.competitionId}})},genNFLTeamRank:function(t){var e=t.NFC,a=t.AFC,n=function(t){return p({},t,{streakDesc:t.streak.replace("W","胜").replace("L","负")})};this.setData({teamRank:{idxArr:[{cn:"国联",en:"NFC"},{cn:"美联",en:"AFC"}],trData:{NFC:e.map(n),AFC:a.map(n)},isFetched:!0,competitionId:this.data.competitionId}})},genSoccerCLTeamRank:function(t){var e=t.groups,a=t.list;this.setData({teamRank:{idxArr:e||(0,n.default)(a),trData:a,isFetched:!0,competitionId:this.data.competitionId}})},genCBATeamRank:function(t){var e=t.index,a=t.list;this.setData({teamRank:{idxArr:e.map((function(t){return t.toLowerCase()})).map((function(t){return{en:t,cn:"球队"}})),trData:{list:a},isFetched:!0,competitionId:this.data.competitionId}})},genNBATeamRank:function(t){var e=t.index,a=t.east,n=t.west;this.data.isWestTop?e.sort().reverse():e.sort();var i={idxArr:e.map((function(t){return t.toLowerCase()})).map((function(t){return{en:t,cn:{east:"东部联盟",west:"西部联盟"}[t]}})),trData:{east:a,west:n},isFetched:!0,competitionId:this.data.competitionId};this.setData({teamRank:i})},changeCurTab:function(t){var e=t.currentTarget.dataset.path,a=this.data.tabs.findIndex((function(t){return t.path===e})),n=this.getCurSubTab(e);this.setData({curIdx:a,curTab:e,curSubTab:n})},changeCurSubTab:function(t){var e=t.currentTarget.dataset.path;this.setData({curSubTab:e}),this.fetchData({curTab:"player",curSubTab:e})},getCurSubTab:function(t){var e=this.data.tabs.find((function(e){return e.path===t})).subTabs;return e&&e.length?e[0].path:""},changeSwiper:function(t){var e=t.detail.current,a=this.data.tabs[e].path,n=this.data.tabs.findIndex((function(t){return t.path===a})),i="player"!==a?this.getCurSubTab(a):this.data.curSubTab||this.getCurSubTab(a),r=""!==this.data.toView;this.setData({curIdx:n,curTab:a,curSubTab:i}),this.fetchData({curTab:a,curSubTab:i,isSwipe:r})},handleTouchEnd:function(){this.data.isFetchTop&&setTimeout(this.fetchScrollData.bind(this),300)},handleTouchStart:function(){this.data.hasTouchMove||this.data.schedule.isFetched&&this.setData({hasTouchMove:!0})},onShareAppMessage:function(){var t=this.data,e=t.tabs,a=t.title,n=t.curTab,i=t.curSubTab,r=t.widgetData,s=t.competitionId,o=(0,g.getObjWithoutUndefined)({tab:n,subTab:i,columnId:s,widgetData:(0,g.decodeUntilEqual)(r)}),c=e.length?i?e.find((function(t){return t.path===n})).subTabs.find((function(t){return t.path===i})).desc:e.find((function(t){return t.path===n})).desc+"榜":"",u="schedule"===n?a+"赛程":a+c.replace("榜榜","榜");return(0,g.getShareAppMessage)({title:u,options:o})},onTapTeam:function(t){var e=(0,g.getValFromEvent)(t),a=e.teamId,n=e.teamName,i=this.data.competitionId;if(console.log("onTapTeam: "+i+" - "+a),4==i){var r=(0,g.getParamStrFromObj)({teamId:a,teamName:n,competitionId:i});console.log(r),wx.navigateTo({url:"/pages/team/team?"+r})}},onTapPlayer:function(t){var e=(0,g.getValFromEvent)(t),a=e.playerId,n=e.playerName,i=this.data.competitionId;if(console.log("onTapPlayer: "+i+" - "+a+" - "+n),4==i){var r=(0,g.getParamStrFromObj)({playerId:a,playerName:n,competitionId:i});console.log(r),wx.navigateTo({url:"/pages/player/player?"+r})}},imageError:function(t){var e=t.currentTarget.dataset,a=e.imgType,n=e.imgPath,i="player"===a?T.DEFAULT_AVATAR:T.DEFAULT_TEAM;this.setData((0,g.setObjByPath)(this.data,i,n))}})},384:function(t,e,a){},6:function(t){t.exports=JSON.parse('{"name":"sportsplus","version":"2.18.1","description":"","scripts":{"start":"tua-mp-service serve","build":"npm run clean && tua-mp-service build","wd":"cd src/searchWidget && wdcompile","clean":"rimraf dist/*"},"author":"omgweb","dependencies":{"js-md5":"^0.7.3","qqmap-wx-jssdk":"^1.0.0","tua-api":"^1.4.0","tua-mp":"^0.8.3","tua-storage":"^1.8.1"},"devDependencies":{"@tua-mp/service":"0.3.0","babel-loader":"^7.1.5","babel-plugin-transform-runtime":"^6.23.0","babel-preset-env":"^1.7.0","babel-preset-stage-0":"^6.24.1","babel-runtime":"6.26.0","css-loader":"1.0.1","file-loader":"1.1.11","miniprogram-api-typings":"^3.9.0","rimraf":"^3.0.0","sass-loader":"7.3.1","url-loader":"1.1.2","vue-loader":"15.7.1"}}')},7:function(t){t.exports=JSON.parse('{"pages":["pages/index/index","game","pages/news/news","pages/game/game","pages/team/team","pages/video/video","pages/player/player","pages/webview/webview","pages/calendar/calendar","pages/allmatch/allmatch","pages/searchResult/searchResult"],"tabBar":{"list":[{"text":"热门","pagePath":"pages/index/index","iconPath":"assets/tabbar/tab_hot_normal@3x.png","selectedIconPath":"assets/tabbar/tab_hot_press@3x.png"},{"text":"赛事","pagePath":"pages/allmatch/allmatch","iconPath":"assets/tabbar/tab_match_normal@3x.png","selectedIconPath":"assets/tabbar/tab_match_press@3x.png"}],"color":"#666666","selectedColor":"#2b7ffb","backgroundColor":"#ffffff"},"window":{"navigationBarBackgroundColor":"#0061B8","navigationBarTitleText":"腾讯体育+","backgroundColor":"#f3f3f7","backgroundTextStyle":"dark","enablePullDownRefresh":true},"debug":true,"networkTimeout":{"uploadFile":3000000}}')}},[[366,0,1,2]]]); 
 			}); 	require("pages/searchResult/searchResult.js");
 	