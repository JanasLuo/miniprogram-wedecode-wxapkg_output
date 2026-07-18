	var __wxAppConsole__ = console;definePlugin("plugin://wxa16657d57059e0f0", function(define, require, module, exports, global, wx, App, Page, Component, Behavior, getApp, getCurrentPages, console, requireMiniProgram, WXWebAssembly, __wxCodeSpace__) {            var __vd_version_info__=__vd_version_info__||{};            if (typeof console === 'undefined') {console=__wxAppConsole__; };			
			/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx_wxa16657d57059e0f0=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx_wxa16657d57059e0f0:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx_wxa16657d57059e0f0 || [];
function gz$gwx_wxa16657d57059e0f0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wxa16657d57059e0f0_1)return __WXML_GLOBAL__.ops_cached.$gwx_wxa16657d57059e0f0_1
__WXML_GLOBAL__.ops_cached.$gwx_wxa16657d57059e0f0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onTapClose'])
Z([3,'catchTouch'])
Z([a,[3,'agreement-dialog '],[[7],[3,'platform']],[3,'-font']])
Z([1,false])
Z([3,'agreement-ext-dialog'])
Z([1,true])
Z([[7],[3,'show']])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx_wxa16657d57059e0f0_1);return __WXML_GLOBAL__.ops_cached.$gwx_wxa16657d57059e0f0_1
}
function gz$gwx_wxa16657d57059e0f0_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wxa16657d57059e0f0_2)return __WXML_GLOBAL__.ops_cached.$gwx_wxa16657d57059e0f0_2
__WXML_GLOBAL__.ops_cached.$gwx_wxa16657d57059e0f0_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'wrapperShow']])
Z([3,'true'])
Z([3,'dialog'])
Z([[7],[3,'mask']])
Z([3,'onMaskMouseMove'])
Z([a,[3,'weui-half-screen-dialog '],[[2,'?:'],[[7],[3,'innerShow']],[1,'weui-animate-slide-up'],[1,'weui-animate-slide-down']],[3,' '],[[7],[3,'extClass']]])
Z([[7],[3,'showHeader']])
Z([3,'weui-half-screen-dialog__hd'])
Z([[7],[3,'closabled']])
Z([3,'weui-half-screen-dialog__hd__main'])
Z([[7],[3,'title']])
Z([3,'title'])
Z([3,'right'])
Z([3,'weui-half-screen-dialog__bd'])
Z([[7],[3,'desc']])
Z([3,'desc'])
Z([[7],[3,'showFooter']])
Z([3,'weui-half-screen-dialog__ft'])
Z([[2,'&&'],[[7],[3,'buttons']],[[6],[[7],[3,'buttons']],[3,'length']]])
Z([3,'footer'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wxa16657d57059e0f0_2);return __WXML_GLOBAL__.ops_cached.$gwx_wxa16657d57059e0f0_2
}
function gz$gwx_wxa16657d57059e0f0_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wxa16657d57059e0f0_3)return __WXML_GLOBAL__.ops_cached.$gwx_wxa16657d57059e0f0_3
__WXML_GLOBAL__.ops_cached.$gwx_wxa16657d57059e0f0_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'container msg-container '],[[7],[3,'platform']],[3,'-font']])
Z([3,'header'])
Z([[7],[3,'title']])
Z([[7],[3,'desc']])
Z([[7],[3,'secondary']])
Z([[7],[3,'bottomLink']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wxa16657d57059e0f0_3);return __WXML_GLOBAL__.ops_cached.$gwx_wxa16657d57059e0f0_3
}
function gz$gwx_wxa16657d57059e0f0_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wxa16657d57059e0f0_4)return __WXML_GLOBAL__.ops_cached.$gwx_wxa16657d57059e0f0_4
__WXML_GLOBAL__.ops_cached.$gwx_wxa16657d57059e0f0_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'container '],[[7],[3,'platform']],[3,'-font']])
Z([3,'onHideDialog'])
Z([3,'verify-dialog'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'showAgreementDialog']]],[[7],[3,'showDialog']]])
Z([1,false])
Z(z[4])
Z([3,'verify-dialog-desc'])
Z(z[6])
Z([3,'desc'])
Z([a,[[2,'?:'],[[7],[3,'startAnimate']],[[2,'+'],[[2,'+'],[1,'opacity:0;height:'],[[7],[3,'height']]],[1,';']],[1,'']],[[2,'?:'],[[6],[[7],[3,'cgiWording']],[3,'isSysErr']],[1,'max-height:292px;'],[1,'']]])
Z([[2,'!'],[[7],[3,'loading']]])
Z([[6],[[7],[3,'cgiWording']],[3,'isSysErr']])
Z([[6],[[7],[3,'cgiWording']],[3,'desc']])
Z([1,''])
Z(z[13])
Z(z[4])
Z([[6],[[7],[3,'cgiWording']],[3,'title']])
Z([3,'error'])
Z([[2,'!'],[[7],[3,'showAuth']]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isQuick']]],[[2,'==='],[[7],[3,'modelBindStatus']],[[6],[[7],[3,'BIND_STATUS']],[3,'BIND']]]],[[2,'||'],[[2,'==='],[[7],[3,'xuexinBindStatus']],[[6],[[7],[3,'BIND_STATUS']],[3,'UNBIND']]],[[2,'==='],[[7],[3,'xuexinBindStatus']],[[6],[[7],[3,'BIND_STATUS']],[3,'NOT_EXIST']]]]])
Z([3,'onTapComplementPrimary'])
Z([3,'onTapComplementSecondary'])
Z([3,'该权益需前往“学信网”补充学籍验证后使用'])
Z([[7],[3,'complementMiniProgram']])
Z([3,'去验证'])
Z([3,'暂不验证'])
Z([3,'请补充学籍验证信息'])
Z([3,'info'])
Z([[2,'==='],[[7],[3,'bindStatus']],[[6],[[7],[3,'BIND_STATUS']],[3,'FAIL']]])
Z([3,'onTapFailPrimary'])
Z([3,'onTapFailSecondary'])
Z(z[12])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'baseResp']],[3,'ret']],[1,180110]],[[7],[3,'failGraduateMiniProgram']],[[7],[3,'failMiniProgram']]])
Z([[6],[[7],[3,'cgiWording']],[3,'primary']])
Z([[6],[[7],[3,'cgiWording']],[3,'secondary']])
Z(z[16])
Z(z[17])
Z([[2,'==='],[[7],[3,'bindStatus']],[[6],[[7],[3,'BIND_STATUS']],[3,'BIND']]])
Z([3,'onTapSuccessPrimary'])
Z([3,'你的学生身份已验证'])
Z([3,'返回'])
Z(z[13])
Z([3,'验证成功'])
Z([3,'success_circle'])
Z([[2,'==='],[[7],[3,'bindStatus']],[[6],[[7],[3,'BIND_STATUS']],[3,'AUDITING']]])
Z([3,'onTapAuditBottomLink'])
Z([3,'onTapAuditPrimary'])
Z([3,'了解详情'])
Z([[7],[3,'auditMiniProgram']])
Z([3,'你的学生身份信息正在审核中'])
Z(z[40])
Z(z[13])
Z([3,'审核中'])
Z([3,'waiting'])
Z(z[20])
Z(z[21])
Z(z[23])
Z([3,'去补充'])
Z([3,'暂不补充'])
Z([3,'请补充学生身份信息'])
Z(z[27])
Z([[6],[[7],[3,'authorizeInfo']],[3,'agreement']])
Z([3,'onAgreementClose'])
Z([3,'onAgreementIconClose'])
Z([[7],[3,'showAgreementDialog']])
Z([[6],[[7],[3,'authorizeInfo']],[3,'agreementTitle']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wxa16657d57059e0f0_4);return __WXML_GLOBAL__.ops_cached.$gwx_wxa16657d57059e0f0_4
}
__WXML_GLOBAL__.ops_set.$gwx_wxa16657d57059e0f0=z;
__WXML_GLOBAL__.ops_init.$gwx_wxa16657d57059e0f0=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./components/agreement/agreement.wxml','./components/half-screen-dialog/half-screen-dialog.wxml','./components/msg/msg.wxml','./components/verify/verify.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_wxa16657d57059e0f0_1()
var oB=_mz(z,'half-screen-dialog',['bindclose',0,'catchtouchmove',1,'class',1,'closabled',2,'extClass',3,'maskClosable',4,'show',5,'showFooter',6],[],e,s,gg)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx_wxa16657d57059e0f0_2()
var oD=_v()
_(r,oD)
if(_oz(z,0,e,s,gg)){oD.wxVkey=1
var fE=_mz(z,'view',['ariaModal',1,'ariaRole',1],[],e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,3,e,s,gg)){cF.wxVkey=1
}
var hG=_mz(z,'view',['catch:touchmove',4,'class',1],[],e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,6,e,s,gg)){oH.wxVkey=1
var oJ=_n('view')
_rz(z,oJ,'class',7,e,s,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,8,e,s,gg)){lK.wxVkey=1
}
var aL=_n('view')
_rz(z,aL,'class',9,e,s,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,10,e,s,gg)){tM.wxVkey=1
}
else{tM.wxVkey=2
var eN=_n('slot')
_rz(z,eN,'name',11,e,s,gg)
_(tM,eN)
}
tM.wxXCkey=1
_(oJ,aL)
var bO=_n('slot')
_rz(z,bO,'name',12,e,s,gg)
_(oJ,bO)
lK.wxXCkey=1
_(oH,oJ)
}
var oP=_n('view')
_rz(z,oP,'class',13,e,s,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,14,e,s,gg)){xQ.wxVkey=1
}
else{xQ.wxVkey=2
var oR=_n('slot')
_rz(z,oR,'name',15,e,s,gg)
_(xQ,oR)
}
xQ.wxXCkey=1
_(hG,oP)
var cI=_v()
_(hG,cI)
if(_oz(z,16,e,s,gg)){cI.wxVkey=1
var fS=_n('view')
_rz(z,fS,'class',17,e,s,gg)
var cT=_v()
_(fS,cT)
if(_oz(z,18,e,s,gg)){cT.wxVkey=1
}
else{cT.wxVkey=2
var hU=_n('slot')
_rz(z,hU,'name',19,e,s,gg)
_(cT,hU)
}
cT.wxXCkey=1
_(cI,fS)
}
oH.wxXCkey=1
cI.wxXCkey=1
_(fE,hG)
cF.wxXCkey=1
_(oD,fE)
}
oD.wxXCkey=1
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx_wxa16657d57059e0f0_3()
var cW=_n('view')
_rz(z,cW,'class',0,e,s,gg)
var aZ=_n('view')
_rz(z,aZ,'class',1,e,s,gg)
var t1=_v()
_(aZ,t1)
if(_oz(z,2,e,s,gg)){t1.wxVkey=1
}
var e2=_v()
_(aZ,e2)
if(_oz(z,3,e,s,gg)){e2.wxVkey=1
}
t1.wxXCkey=1
e2.wxXCkey=1
_(cW,aZ)
var oX=_v()
_(cW,oX)
if(_oz(z,4,e,s,gg)){oX.wxVkey=1
}
var lY=_v()
_(cW,lY)
if(_oz(z,5,e,s,gg)){lY.wxVkey=1
}
oX.wxXCkey=1
lY.wxXCkey=1
_(r,cW)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx_wxa16657d57059e0f0_4()
var o4=_n('view')
_rz(z,o4,'class',0,e,s,gg)
var x5=_mz(z,'half-screen-dialog',['bind:close',1,'extClass',1,'show',2,'showFooter',3,'showHeader',4],[],e,s,gg)
var o6=_mz(z,'view',['class',6,'id',1,'slot',2,'style',3],[],e,s,gg)
var f7=_v()
_(o6,f7)
if(_oz(z,10,e,s,gg)){f7.wxVkey=1
var c8=_v()
_(f7,c8)
if(_oz(z,11,e,s,gg)){c8.wxVkey=1
var h9=_mz(z,'mp-msg',['desc',12,'primary',1,'secondary',2,'showBottom',3,'title',4,'type',5],[],e,s,gg)
_(c8,h9)
}
else if(_oz(z,18,e,s,gg)){c8.wxVkey=2
var o0=_v()
_(c8,o0)
if(_oz(z,19,e,s,gg)){o0.wxVkey=1
var cAB=_mz(z,'mp-msg',['bind:tapPrimary',20,'bind:tapSecondary',1,'desc',2,'miniProgram',3,'primary',4,'secondary',5,'title',6,'type',7],[],e,s,gg)
_(o0,cAB)
}
else if(_oz(z,28,e,s,gg)){o0.wxVkey=2
var oBB=_mz(z,'mp-msg',['bind:tapPrimary',29,'bind:tapSecondary',1,'desc',2,'miniProgram',3,'primary',4,'secondary',5,'title',6,'type',7],[],e,s,gg)
_(o0,oBB)
}
else if(_oz(z,37,e,s,gg)){o0.wxVkey=3
var lCB=_mz(z,'mp-msg',['bind:tapPrimary',38,'desc',1,'primary',2,'secondary',3,'title',4,'type',5],[],e,s,gg)
_(o0,lCB)
}
else if(_oz(z,44,e,s,gg)){o0.wxVkey=4
var aDB=_mz(z,'mp-msg',['bind:tapBottom',45,'bind:tapPrimary',1,'bottomLink',2,'bottomMiniProgram',3,'desc',4,'primary',5,'secondary',6,'title',7,'type',8],[],e,s,gg)
_(o0,aDB)
}
else{o0.wxVkey=5
var tEB=_mz(z,'mp-msg',['bind:tapPrimary',54,'bind:tapSecondary',1,'miniProgram',2,'primary',3,'secondary',4,'title',5,'type',6],[],e,s,gg)
_(o0,tEB)
}
o0.wxXCkey=1
o0.wxXCkey=3
o0.wxXCkey=3
o0.wxXCkey=3
o0.wxXCkey=3
o0.wxXCkey=3
}
else{c8.wxVkey=3
}
c8.wxXCkey=1
c8.wxXCkey=3
c8.wxXCkey=3
}
else{f7.wxVkey=2
}
f7.wxXCkey=1
f7.wxXCkey=3
_(x5,o6)
_(o4,x5)
var eFB=_mz(z,'agreement',['agreement',61,'bind:close',1,'bind:iconClose',2,'show',3,'title',4],[],e,s,gg)
_(o4,eFB)
_(r,o4)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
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

				global.__wxAppCode__['plugin-private://wxa16657d57059e0f0/components/agreement/agreement.json'] = {"component":true,"usingComponents":{"half-screen-dialog":"../half-screen-dialog/half-screen-dialog"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wxa16657d57059e0f0/components/agreement/agreement.wxml'] = [$gwx_wxa16657d57059e0f0, './components/agreement/agreement.wxml' ];else global.__wxAppCode__['plugin-private://wxa16657d57059e0f0/components/agreement/agreement.wxml'] = $gwx_wxa16657d57059e0f0( './components/agreement/agreement.wxml' );
		global.__wxAppCode__['plugin-private://wxa16657d57059e0f0/components/half-screen-dialog/half-screen-dialog.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wxa16657d57059e0f0/components/half-screen-dialog/half-screen-dialog.wxml'] = [$gwx_wxa16657d57059e0f0, './components/half-screen-dialog/half-screen-dialog.wxml' ];else global.__wxAppCode__['plugin-private://wxa16657d57059e0f0/components/half-screen-dialog/half-screen-dialog.wxml'] = $gwx_wxa16657d57059e0f0( './components/half-screen-dialog/half-screen-dialog.wxml' );
		global.__wxAppCode__['plugin-private://wxa16657d57059e0f0/components/msg/msg.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wxa16657d57059e0f0/components/msg/msg.wxml'] = [$gwx_wxa16657d57059e0f0, './components/msg/msg.wxml' ];else global.__wxAppCode__['plugin-private://wxa16657d57059e0f0/components/msg/msg.wxml'] = $gwx_wxa16657d57059e0f0( './components/msg/msg.wxml' );
		global.__wxAppCode__['plugin-private://wxa16657d57059e0f0/components/verify/verify.json'] = {"component":true,"usingComponents":{"half-screen-dialog":"../half-screen-dialog/half-screen-dialog","mp-msg":"../msg/msg","agreement":"../agreement/agreement"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wxa16657d57059e0f0/components/verify/verify.wxml'] = [$gwx_wxa16657d57059e0f0, './components/verify/verify.wxml' ];else global.__wxAppCode__['plugin-private://wxa16657d57059e0f0/components/verify/verify.wxml'] = $gwx_wxa16657d57059e0f0( './components/verify/verify.wxml' );
		global.__wxAppCode__['plugin-private://wxa16657d57059e0f0/plugin.json'] = {"publicComponents":{"verify":"components/verify/verify"},"main":"main.js"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wxa16657d57059e0f0/plugin.wxml'] = [$gwx_wxa16657d57059e0f0, './plugin.wxml' ];else global.__wxAppCode__['plugin-private://wxa16657d57059e0f0/plugin.wxml'] = $gwx_wxa16657d57059e0f0( './plugin.wxml' );
	
				define("_commons/0.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
module.exports=function(e){var t={},r={0:0};function n(r){if(t[r])return t[r].exports;var o=t[r]={i:r,l:!1,exports:{}};return e[r].call(o.exports,o,o.exports,n),o.l=!0,o.exports}return n.m=e,n.c=t,n.d=function(e,t,r){n.o(e,t)||Object.defineProperty(e,t,{enumerable:!0,get:r})},n.r=function(e){"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},n.t=function(e,t){if(1&t&&(e=n(e)),8&t)return e;if(4&t&&"object"==typeof e&&e&&e.__esModule)return e;var r=Object.create(null);if(n.r(r),Object.defineProperty(r,"default",{enumerable:!0,value:e}),2&t&&"string"!=typeof e)for(var o in e)n.d(r,o,function(t){return e[t]}.bind(null,o));return r},n.n=function(e){var t=e&&e.__esModule?function(){return e.default}:function(){return e};return n.d(t,"a",t),t},n.o=function(e,t){return Object.prototype.hasOwnProperty.call(e,t)},n.p="",n.oe=function(e){process.nextTick((function(){throw e}))},function(t){for(var o,u,l,f,i,c,p,a,s,d,y,b=0,g=0,v=[];b<t.length;++b){for(f=(l=t[b]).ids,c=l.modules,p=l.entries||[],o=0;o<f.length;o++)i=f[o],r[i]=0;for(a in c)Object.prototype.hasOwnProperty.call(c,a)&&(e[a]=c[a]);v.push.apply(v,p||[])}for(;g<v.length;g++){for(s=v[g],d=!0,o=1;o<s.length;o++)y=s[o],0!==r[y]&&(d=!1);d&&(v.splice(g--,1),u=n(n.s=s[0]))}return u}}([]); 
 			}); 
		define("_commons/1.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
module.exports={ids:[1],modules:[function(e,t,n){"use strict";n.d(t,"a",(function(){return r})),n.d(t,"d",(function(){return o})),n.d(t,"e",(function(){return c})),n.d(t,"f",(function(){return i})),n.d(t,"g",(function(){return a})),n.d(t,"h",(function(){return u})),n.d(t,"b",(function(){return s})),n.d(t,"c",(function(){return f}));var r="https://mp.weixin.qq.com",o="https://oa.m.tencent.com",c={API_REQUEST_FAIL:-1024,REQUEST_TIMEOUT:-1025,CGI_DATA_ERROR:-1026,REQUEST_NETWORK_FAIL:-1027,API_LOGIN_FAIL:-1028,CGI_AUTH_FAILED:3,CGI_AUTH_FAILED_23:23,SESSION_EXPIRE:200003,PASS_TICKET_AUTH_FAILED:1200,CGI_AUTH_FAILED_1201:1201,CGI_AUTH_FAILED_1202:1202},i={SESSION:"app-session",SYSTEM_INFO:"system-info",GEO:"geo-location",GEO_CITY:"geo-city",CGI:"CGI:",TIMESTAMP:"timestamp"},a="X-WEAPP-BIZ-VERSION",u="X-WECHAT-UIN",s="CONTENT-TYPE",f={FORM:"application/x-www-form-urlencoded",JSON:"application/json"}},function(e,t,n){"use strict";n.d(t,"d",(function(){return C})),n.d(t,"b",(function(){return Z})),n.d(t,"f",(function(){return re})),n.d(t,"c",(function(){return Y})),n.d(t,"h",(function(){return de})),n.d(t,"i",(function(){return le})),n.d(t,"a",(function(){return ye})),n.d(t,"e",(function(){return ve})),n.d(t,"g",(function(){return we}));var r=n(3),o=n.n(r),c=n(8),i=n.n(c),a=n(11),u=n(4),s=n(7),f=n(9),l=n(13),p=n(12),d=n(2),g=n(10),y=n(14);function v(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),n.push.apply(n,r)}return n}function O(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?v(Object(n),!0).forEach((function(t){o()(e,t,n[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):v(Object(n)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))}))}return e}var b=3e3,m=null,w=!1,h=[],P="",j=null,S=null,I={},x=null,_="",E=null,k=null,T=null,A=null,D=null,N=function(e,t){return void 0===t?e:t},C=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};P=N(P,e.uin),b=N(b,e.reportDelay),m=N(m,e.sample),j=N(j,e.tableId),S=N(S,e.monitorId),void 0!==e.monitor&&(I=O(O({},I),e.monitor)),x=N(x,e.badjsId),_=N(_,e.streamInterface),T=N(T,e.serviceType),E=N(E,e.retCodeModule),k=N(k,e.retCodeDomain),A="mmbizintp:".concat(_),void 0!==e.uin||P||(P=u.b.uin||u.b.openId||""),"function"==typeof e.monitorFunction&&(D=e.monitorFunction)},R=function(e,t){var n=0,r=h.length;if(t=t||2e3,h[0]){for(var o=0;o<r;o++){var c=h.shift();c&&(c.isTicking=!1,c((function(){++n===r&&e&&!e.isCalled&&(e.isCalled=!0,e())})))}e&&setTimeout((function(){e.isCalled||(e.isCalled=!0,e())}),t)}else e&&e();w=!1},F=function(e){e.isTicking||(e.isTicking=!0,h.push(e)),w||(setTimeout(R,b),w=!0)},L=function(){return d.a.plugin?Object(g.e)():s.a.codeType?f.a.login().then((function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};console.debug("wx.login res:",e);var t=e.code;return t?Promise.resolve(t):Promise.reject(e)})):Promise.reject(new l.a(y.a.NO_CODE_TYPE))},M=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(e.url)return m>0&&1!==m&&-1===["idkey","monitor"].indexOf(e.type)&&Math.random()>m?Promise.resolve():new Promise((function(t,n){var r=e.method||"GET",o=O({},e.data);function c(c){c&&c.pass_ticket?e.url=Object(p.g)(e.url,Object(p.e)(c)):c?e.url=Object(p.g)(e.url,"codetype=".concat(s.a.codeType,"&code=").concat(c)):d.a.plugin?e.url=Object(p.g)(e.url,"pass_ticket=".concat(u.b.pass_ticket||"")):e.url=Object(p.g)(e.url,"wxa_session=".concat(u.b.wxaSession||"")),wx.request({method:r,url:e.url,data:o,success:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=e.data||{},o=r.base_resp,c=void 0===o?{}:o,i=c.ret;void 0===i||0===i?(Object(u.e)(Object(a.camelizeKeys)(c)),t(e)):n(e)},fail:function(e){n(e)}})}"GET"===r&&(o._ts=Date.now()),Object(u.d)()?c():L().then((function(e){c(e)})).catch((function(e){console.error("report send error",e),c()}))}));console.warn("request url can't be empty!")},G=n(0),U="".concat(G.a,"/intp/ossattr"),V={};function J(e){var t=Object.keys(V);t&&t.length?t.forEach((function(t){if(V[t]&&V[t].length){var n=V[t].join(",");V[t]=[],M({type:"idkey",url:U,data:{action:"oss",f:"json",id:t,key:n}},e)}})):e&&e()}var K=function(e,t,n){if(void 0===t||"boolean"==typeof t){if(!j)return void console.warn("必须初始化ID或者显性传入");n=t,t=e,e=j}if(n)return M({type:"idkey",url:U,data:{action:"oss",f:"json",id:e,key:t}});V[e]?V[e].push(t):V[e]=[t],F(J)},z=[],Y=function(e,t,n){if(x||n){z.push({msg:e,level:t||4});try{!function(e){if(z.length){var t={id:e||x,uin:P,from:""};for(var n in z)if(z.hasOwnProperty(n)){var r=z[n];t["msg["+n+"]"]=r.msg,t["level["+n+"]"]=r.level||4}M({type:"badjs",url:"https://badjs.weixinbridge.com/badjs",data:t}),z=[]}}(n||x)}catch(e){console.error(e)}}else console.warn("必须初始化ID或者显性传入")},q=n(5);function H(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),n.push.apply(n,r)}return n}function W(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?H(Object(n),!0).forEach((function(t){o()(e,t,n[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):H(Object(n)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))}))}return e}var B="".concat(G.a,"/intp/mmdata?action=reportmultimon"),Q=null,X=[],Z={appLaunch:"app launch",pageLoad:function(e){return"page ".concat(e," load")},pagePV:function(e){return"page ".concat(e," pv")},pageRender:function(e){return"page ".concat(e," render")},apiTime:function(e){return"api time ".concat(e)},apiSuccess:function(e){return"api success ".concat(e)},apiFail:function(e){return"api fail ".concat(e)},apiCancel:function(e){return"api cancel ".concat(e)},cgiTime:function(e){return"cgi time ".concat(e)},cgiSuccess:function(e){return"cgi success ".concat(e)},cgiFail:function(e){return"cgi fail ".concat(e)},cgiTimeout:function(e){return"cgi timeout ".concat(e)}},$=function(e){"unknown"===Q.network&&(Q.network=d.a.networkType);var t=W(W(W({},Q),I),e);return void 0!==t.ret&&(t.ret=String(t.ret)),t.msg&&"object"===i()(t.msg)&&(t.msg=JSON.stringify(t.msg)),t},ee=function(e){var t={id:e.id};delete e.id,"unknown"===Q.network&&(Q.network=d.a.networkType);var n=W(W(W({},Q),I),e);return void 0!==n.ret&&(n.ret=String(n.ret)),n.msg&&"object"===i()(n.msg)&&(n.msg=JSON.stringify(n.msg)),t.item=Object.keys(n).map((function(e){var t=n[e],r={key:Object(a.decamelize)(e),value:n[e]};return"string"==typeof t?r.value=t:"number"==typeof t?(r.value=t,r.valueType=Number.isInteger(t)?1:2):r.value=String(t),r})),t},te=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];if(D)return D(e.map((function(e){return $(e)}))),Promise.resolve();if(!Object(u.d)()){K(110548,85);var t="monitor no session";console.debug(t),Math.random()<.01&&Y("[".concat(t,"]").concat(JSON.stringify(e.slice(0,4))))}return M({type:"monitor",method:"POST",url:B,data:{multi_mon_list:e.map((function(e){return ee(e)}))}}).catch((function(t){console.error("多维监控上报失败！",t,e)})),Promise.resolve()},ne=function(){Object(q.f)(X)||te(X).then((function(){X=[]})).catch((function(e){console.error("monitor reportQueue send fail",e)}))},re=function(e,t,n){e?(void 0===t?t={}:"boolean"==typeof t&&(n=t,t={}),S||t.id||D?(!t.id&&(t.id=S),t.action=e,Q||(Q={wechatVersion:d.a.version||"",libVersion:d.a.SDKVersion||"",weappVersion:d.a.weappVersion||s.a.weappVersion||"",system:d.a.platform||"unknown",systemVersion:(d.a.system||"").replace(/\w+ /,""),brand:d.a.brand||"",model:d.a.model||"",network:d.a.networkType||"unknown",scene:d.a.scene||0,bizuin:d.a.referrerInfo&&d.a.referrerInfo.appId||""}),n?te([t]):(X.push(t),F(ne))):console.warn("no monitor id and monitor function!")):console.warn("no action!")};function oe(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),n.push.apply(n,r)}return n}function ce(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?oe(Object(n),!0).forEach((function(t){o()(e,t,n[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):oe(Object(n)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))}))}return e}var ie=[],ae="".concat(G.a,"/intp/mmdata?action=reportclick"),ue=function(e){Object(q.f)(ie)||fe(ie).then((function(){ie=[]})).catch((function(e){console.error("stream reportQueue send fail",e)}))},se=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return Object(a.decamelizeKeys)(ce({interfaceName:"".concat(_),serviceType:T,source:2},e))},fe=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];if(!T||!_)return console.warn("clickstream send fail, ServiceType and StreamInterface is required"),Promise.resolve();if(!Object(u.d)()){K(110548,86);var t="clickstream no session";console.debug(t),Math.random()<.01&&Y("[".concat(t,"]").concat(JSON.stringify(e.slice(0,4))))}return M({type:"stream",url:ae,method:"POST",data:{clickstream_list:e.map((function(e){return se(e)}))}}).catch((function(e){console.error("点击流上报失败！",e)})),Promise.resolve()},le=function(e,t){if(e){"string"==typeof e&&(e={action:e}),void 0!==e.errCode&&(e.errcode=String(e.errCode));try{var n=ce({},function(e){if(!e.extParam)return{};var t;if("object"===i()(e.extParam)&&"[object Array]"!==Object.prototype.toString.call(e.extParam))return e.extParam;if("string"==typeof e.extParam)try{t=JSON.parse(e.extParam)}catch(n){console.warn("parse data.extParam fail",n),t={content:e.extParam}}else t={content:e.extParam};return t}(e));n.feOccurTime=Date.now(),n.severOccurTime=Object(q.c)(),e.extParam=JSON.stringify(n)}catch(e){console.error(e)}if(t)return fe([e]);ie.push(e),F(ue)}else console.warn("no data!")},pe={},de=function(e){e.pid&&e.speeds&&(!e.speeds.length>0&&(e.speeds=[e.speeds]),e.speeds.forEach((function(t){return function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=t.sid,r=t.time;void 0!==e&&void 0!==n&&void 0!==r&&(pe[e]=pe[e]||{},pe[e][n]=pe[e][n]||[],(r=parseInt(r,10))<0||n>20&&pe[e][n].push(r))}(e.pid,t)})))};"".concat(G.a,"/wxaintp/report");var ge=function(){var e=d.a.ios,t=d.a.android;return e?10:t?9:0},ye={ON_ERROR:"on error",WEAPP_SDK:"weapp sdk",UNHANDLED_REJECTION:"unhandled rejection",CODE_ERROR:"code error",PAGE_NOT_FOUND:"page not found",IMG_FAIL:"img error",API_FAIL:"api fail",LOGIN_FAIL:"api login fail",LOCATION_FAIL:"api location fail",GEO_FAIL:"geo fail",PAY_FAIL:"api pay fail",FACE_FAIL:"api face fail"},ve=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"",r=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"";if(A){if(e)try{var o={mid:A,name:t||ye.CODE_ERROR,view:r};if("string"==typeof e)o.msg=e,o.key=n;else if("object"===i()(e)){var c=JSON.stringify(e),a=e.name,u=void 0===a?"":a,s=e.message,f=void 0===s?"":s;o.key=u,o.msg=f,o.stack=c}Oe(o)}catch(e){console.error(e)}}else console.warn("必须设置mid")},Oe=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};e.client_version=d.a.version||"",e.device_type=d.a.platform||"",e.browser_id=ge(),e.network_id=d.a.networkType||"",e.uin=P,wx.request({method:"POST",url:"https://badjs.weixinbridge.com/report",data:e,header:{"content-type":"application/x-www-form-urlencoded; charset=UTF-8"},success:function(){console.log("badjs上报成功")},fail:function(e){console.log("badjs上报失败")}})};function be(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),n.push.apply(n,r)}return n}function me(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?be(Object(n),!0).forEach((function(t){o()(e,t,n[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):be(Object(n)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))}))}return e}var we=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=arguments.length>2?arguments[2]:void 0;!t.errCode||n&&n.ret||((n=n||{}).ret=t.errCode),!t.costTime||n&&n.costTime||((n=n||{}).costTime=t.costTime),re(e,n),le(me({action:e},t))}},function(e,t,n){"use strict";n.d(t,"a",(function(){return c})),n.d(t,"b",(function(){return i})),n(1);var r=n(6),o=n(0),c={},i=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";try{var t=Date.now();c=wx.getSystemInfoSync();var n=Date.now()-t,i=wx.getLaunchOptionsSync()||{};if(c.scene=i.scene||0,c.referrerInfo=i.referrerInfo||{},c.launchOption=i,console.debug("wx.getSystemInfoSync cost:",n,"launchOption",i),"function"==typeof wx.getAccountInfoSync){var u=wx.getAccountInfoSync(),s=u||{},f=s.miniProgram,l=void 0===f?{}:f,p=s.plugin;console.debug(">>>>getAccountInfoSync",u),c.miniProgram=l,p&&(c.plugin=p),c.weappVersion=p?p.version:l.version}e&&(c.weappVersion=e);var d=(c.platform||"").toLowerCase();c.ios="ios"===d,c.android="android"===d,c.model.includes("iPad")&&(c.brand="iPad"),console.debug(">>>>SystemInfo",c),r.a.set(o.f.SYSTEM_INFO,c).catch((function(e){return console.error(e)}))}catch(e){console.error("wx.getSystemInfoSync:",e)}return a(),c},a=function(){var e=Date.now();wx.getNetworkType({success:function(t){var n=Date.now()-e,i=t.networkType||"unknown";console.log("wx.getNetworkType:",i),console.debug("wx.getNetworkType cost:",n),c.networkType=i,r.a.set(o.f.SYSTEM_INFO,c).catch((function(e){return console.error(e)}))},fail:function(e){console.error("wx.getNetworkType fail:",e)}})}},function(e,t){e.exports=function(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}},function(e,t,n){"use strict";n.d(t,"c",(function(){return p})),n.d(t,"e",(function(){return g})),n.d(t,"a",(function(){return y})),n.d(t,"d",(function(){return O}));var r=n(3),o=n.n(r),c=n(6),i=n(0),a=n(1),u=n(2);function s(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),n.push.apply(n,r)}return n}var f={wxaSession:"",expire:0,openId:"",uin:"",pass_ticket:"",passkey:""},l=c.a.getSync(i.f.SESSION)||function(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?s(Object(n),!0).forEach((function(t){o()(e,t,n[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):s(Object(n)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))}))}return e}({},f),p=function(){return{pass_ticket:l.pass_ticket,passkey:l.passkey}},d=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};l.uin=e.uin||l.uin||"",l.openId=e.openId||l.openId||"",l.pass_ticket=e.pass_ticket||l.pass_ticket||"",l.passkey=e.passkey||l.passkey||"",(e.uin||e.openId)&&Object(a.d)({uin:e.openId||e.uin})},g=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};u.a.plugin?d(e):!e.wxaSession&&l.wxaSession||(l.expire=1e3*(e.wxaSessionExpire||0),l.wxaSession=e.wxaSession,l.openId=e.openId||"",l.uin=e.uin||"",(e.uin||e.openId)&&Object(a.d)({uin:e.openId||e.uin}),c.a.setSync(i.f.SESSION,l))},y=function(){u.a.plugin&&(l.uin=f.uin,l.openId=f.openId,l.passkey=f.passkey,l.pass_ticket=f.pass_ticket),l.expire=f.expire,l.wxaSession=f.wxaSession,l.openId=f.openId,l.uin=f.uin,console.debug(">>>>clearSession",l),c.a.removeSync(i.f.SESSION)},v=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return!!(l||e).pass_ticket},O=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return u.a.plugin?v(e):Boolean((l||e).wxaSession&&(l||e).expire>Date.now()+200)};t.b=l},function(e,t,n){"use strict";n.d(t,"i",(function(){return i.f})),n.d(t,"h",(function(){return i.e})),n.d(t,"k",(function(){return i.g})),n.d(t,"g",(function(){return i.d})),n.d(t,"a",(function(){return i.a})),n.d(t,"b",(function(){return i.b})),n.d(t,"d",(function(){return i.c})),n.d(t,"f",(function(){return a})),n.d(t,"e",(function(){return s})),n.d(t,"j",(function(){return f})),n.d(t,"c",(function(){return l}));var r=n(6),o=function(){return e=Date.now(),Math.floor(e/1e3);var e},c=n(0),i=n(12),a=function(e){return!(e&&e.length)},u=null,s=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.baseResp,n=void 0===t?{}:t,r=void 0===n.ret?n.retcode:n.ret;return void 0===r&&(r=void 0===e.ret?e.retcode:e.ret),r},f=function(e){var t=o();r.a.set(c.f.TIMESTAMP,u={server:e,client:t}).catch((function(e){return console.error(e)}))},l=function(){var e=u||r.a.getSync(c.f.TIMESTAMP),t=o();return e&&e.server?e.server+t-e.client:0}},function(e,t,n){"use strict";var r=n(9),o=n(1),c=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=arguments.length>2?arguments[2]:void 0,r="Storage.".concat(e," fail"),c="".concat(r,".").concat(n?" key=".concat(n):"",":");console.error(c,t),t.errMsg&&t.errMsg.includes("data not found")||(Object(o.f)(r),Object(o.c)("".concat(c," ").concat(JSON.stringify(t))),Object(o.e)("".concat(c," ").concat(JSON.stringify(t)),o.a.API_FAIL,r))};t.a={get:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";return r.a.getStorage({key:e}).then((function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return console.debug("Storage.get key=".concat(e,":"),t),Promise.resolve(t.data)})).catch((function(t){return c("get",t,e),Promise.resolve(null)}))},getSync:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";try{return wx.getStorageSync(e)}catch(t){return c("getSync",t,e),null}},set:function(e,t){return e&&t?r.a.setStorage({key:e,data:t}).then((function(t){return console.debug("Storage.set key=".concat(e,":"),t),Promise.resolve(t)})).catch((function(t){return c("set",t,e),Promise.resolve(t)})):Promise.resolve()},setSync:function(e,t){if(e&&void 0!==t)try{return wx.setStorageSync(e,t)}catch(t){c("setSync",t,e)}},remove:function(e){return e?r.a.removeStorage({key:e}).then((function(t){return console.debug("Storage.remove key=".concat(e,":"),t),Promise.resolve(t)}),(function(t){return c("remove",t,e),Promise.resolve(t)})):Promise.resolve()},removeSync:function(e){if(e)try{wx.removeStorageSync(e)}catch(t){c("removeSync",t,e)}},getInfo:function(){return r.a.getStorageInfo({}).then((function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return console.debug("Storage.getInfo:",e),Promise.resolve(e.data)})).catch((function(e){return c("getInfo",e),Promise.reject(e)}))},getInfoSync:function(){try{return wx.getStorageInfoSync()}catch(e){return c("getInfoSync",e),null}},clear:function(){return r.a.clearStorage({}).then((function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return console.debug("Storage.clear:",e),Promise.resolve()})).catch((function(e){return c("clear",e),Promise.reject(e)}))},clearSync:function(){try{return wx.clearStorageSync()}catch(e){return c("clearSync",e),null}}}},function(e,t,n){"use strict";n.d(t,"b",(function(){return i}));var r=n(1),o=n(2),c={codeType:null,weappVersion:null,appKey:null},i=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};Object(o.b)(e.weappVersion),e.codeType||o.a.plugin?(c.codeType=e.codeType,e.weappVersion&&(c.weappVersion=e.weappVersion),e.report&&Object(r.d)(e.report),e.appKey&&(c.appKey=e.appKey)):console.warn("必须设置codeType！")};t.a=c},function(e,t){function n(t){return"function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?e.exports=n=function(e){return typeof e}:e.exports=n=function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},n(t)}e.exports=n},function(e,t,n){"use strict";var r=n(3),o=n.n(r),c=n(8),i=n.n(c),a=n(1);function u(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),n.push.apply(n,r)}return n}function s(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?u(Object(n),!0).forEach((function(t){o()(e,t,n[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):u(Object(n)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))}))}return e}var f={},l=["canIUse","nextTick","reportMonitor","reportAnalytics","createWorker"],p=["getFileInfo","setStorage"],d=["getStorage","getStorageSync"];Object.keys(wx).forEach((function(e){l.indexOf(e)>-1||/^on|off|\w+Sync|create\w+Context|get\w+Manager$/.test(e)?f[e]=function(){try{return wx[e].apply(wx,arguments)}catch(t){console.error("API ".concat(e," exception:"),t)}}:f[e]=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return new Promise((function(n,r){var o=null;t.success=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};-1===p.indexOf(e)&&console.debug("API ".concat(e," success:"),t),["login"].indexOf(e)>-1&&console.debug("API ".concat(e," success resolve:"),i()(n),n);try{n(t)}catch(e){throw e}},t.fail=function(){var n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};-1===e.indexOf("Storage")&&console.error("API ".concat(e," fail:"),n),["login"].indexOf(e)>-1&&console.debug("API ".concat(e," fail reject:"),i()(r),r);var c=n.errMsg||"";if(-1===d.indexOf(e)&&-1===c.indexOf("cancel")){var u=Date.now()-o,f=s({},t);delete f.success,delete f.fail,delete f.complete,Object(a.g)(a.b.apiFail(e),{costTime:u,errCode:String(n.errCode||-1),extParam:JSON.stringify({params:f,res:n})},{msg:n})}try{r(n)}catch(t){var l="[Promise exception]API ".concat(e," fail reject: ").concat(t);throw console.error(l),Object(a.c)(l),Object(a.e)(l,a.a.API_FAIL,e),t}},t.complete=function(){-1===p.indexOf(e)&&console.debug("API ".concat(e," cost:"),Date.now()-o)},o=Date.now();try{wx[e](t)}catch(t){console.error("API ".concat(e," exception:"),t)}}))}})),t.a=f},function(e,t,n){"use strict";n.d(t,"a",(function(){return f})),n.d(t,"b",(function(){return p})),n.d(t,"c",(function(){return d})),n.d(t,"e",(function(){return g}));var r=n(9),o=n(7),c=n(0),i=n(1),a=n(13),u=n(14),s=n(4),f="",l=function(e){var t=c.e.API_LOGIN_FAIL,n=e.errMsg||JSON.stringify(e);return{baseResp:{ret:t,errMsg:n},ret:t,errMsg:n}},p=function(){f=""},d=function(){f=""};function g(){return new Promise((function(e,t){wx.operateWXData({apiName:"getGetPasskey",reqData:{action:"webapi_getpasskey",content:"{}"},complete:function(n){console.debug("getGetPasskey resp",n);var r=n.err_code,o=void 0===r?0:r,c=n.rawData,a=0===o;if(Object(i.g)("getPasskey ".concat(a?"success":"fail"),{errCode:o,extParam:{rawData:c}},{ret:o,msg:c}),a)try{var u=JSON.parse(c);console.debug("getGetPasskey rawData",u),Object(s.e)(u),e(u)}catch(e){t({ret:-3,rawData:c})}else t({ret:o})}})}))}t.d=function(){if(!o.a.codeType)return Promise.reject(new a.a(u.a.NO_CODE_TYPE));var e=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};console.error(e,t),Object(i.g)(e,{extParam:{res:t}}),Object(i.c)("[".concat(e,"]").concat(JSON.stringify(t))),Object(i.e)(JSON.stringify(t),i.a.LOGIN_FAIL,e,t.errMsg||"")},t=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};console.debug("wx.login res:",t);var n=t.code;return n?(Object(i.g)(i.b.apiSuccess("login"),{extParam:{code:n}}),f=n,Promise.resolve(n)):(e("wx.login err no code",t),Promise.reject(t))};return r.a.login().then(t).catch((function(){var n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return e("wx.login err 1st",n),r.a.login().then(t).catch((function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};throw e("wx.login err 2nd",t),l(t)}))}))}},function(e,t,n){var r,o,c,i,a,u,s,f,l,p,d,g,y,v,O;c=function(e,t,n){if(!l(t)||d(t)||g(t)||y(t)||f(t))return t;var r,o=0,i=0;if(p(t))for(r=[],i=t.length;o<i;o++)r.push(c(e,t[o],n));else for(var a in r={},t)Object.prototype.hasOwnProperty.call(t,a)&&(r[e(a,n)]=c(e,t[a],n));return r},i=function(e){return v(e)?e:(e=e.replace(/[\-_\s]+(.)?/g,(function(e,t){return t?t.toUpperCase():""}))).substr(0,1).toLowerCase()+e.substr(1)},a=function(e){var t=i(e);return t.substr(0,1).toUpperCase()+t.substr(1)},u=function(e,t){return function(e,t){var n=(t=t||{}).separator||"_",r=t.split||/(?=[A-Z])/;return e.split(r).join(n)}(e,t).toLowerCase()},s=Object.prototype.toString,f=function(e){return"function"==typeof e},l=function(e){return e===Object(e)},p=function(e){return"[object Array]"==s.call(e)},d=function(e){return"[object Date]"==s.call(e)},g=function(e){return"[object RegExp]"==s.call(e)},y=function(e){return"[object Boolean]"==s.call(e)},v=function(e){return(e-=0)==e},O=function(e,t){var n=t&&"process"in t?t.process:t;return"function"!=typeof n?e:function(t,r){return n(t,e,r)}},void 0===(o="function"==typeof(r={camelize:i,decamelize:u,pascalize:a,depascalize:u,camelizeKeys:function(e,t){return c(O(i,t),e)},decamelizeKeys:function(e,t){return c(O(u,t),e,t)},pascalizeKeys:function(e,t){return c(O(a,t),e)},depascalizeKeys:function(){return this.decamelizeKeys.apply(this,arguments)}})?r.call(t,n,t,e):r)||(e.exports=o)},function(e,t,n){"use strict";n.d(t,"f",(function(){return u})),n.d(t,"e",(function(){return s})),n.d(t,"g",(function(){return f})),n.d(t,"d",(function(){return p})),n.d(t,"a",(function(){return d})),n.d(t,"b",(function(){return g})),n.d(t,"c",(function(){return y}));var r=n(3),o=n.n(r),c=n(0);function i(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),n.push.apply(n,r)}return n}function a(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?i(Object(n),!0).forEach((function(t){o()(e,t,n[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):i(Object(n)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))}))}return e}var u=function(e){return e?e.split("&").reduce((function(e,t){var n=t.split("=");return e[n[0]]=n[1],e}),{}):{}},s=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return Object.keys(e).reduce((function(t,n){return t+"".concat(t?"&":"").concat(n,"=").concat(encodeURIComponent(e[n]))}),"")},f=function(e,t){return"".concat(e).concat(e.includes("?")?"&":"?").concat(t)},l=function(e){return/^\/[^\/].*/.test(e)},p=function(e){return l||/^https:\/\/mp\.weixin\.qq\.com/.test(e)},d=function(e){return l(e)?"".concat(c.a).concat(e):e},g=function(e,t){return p(e)?"".concat(c.d,"/an:").concat(t).concat(e):e},y=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};p(e)&&(e=e.replace(/\/\w+/,"")),e.includes("?");var n=u(e.includes("?")?e.split("?")[1]:""),r=a(a({},n),t);return"".concat(e.replace(/\?.*/,"")).concat(r.action?"?action=".concat(r.action):"")}},function(e,t,n){"use strict";n.d(t,"a",(function(){return g}));var r=n(15),o=n.n(r),c=n(16),i=n.n(c),a=n(24),u=n.n(a),s=n(25),f=n.n(s),l=n(17),p=n.n(l),d=n(26),g=function(e){u()(n,e);var t=function(e){var t=function(){if("undefined"==typeof Reflect||!Reflect.construct)return!1;if(Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){}))),!0}catch(e){return!1}}();return function(){var n,r=p()(e);if(t){var o=p()(this).constructor;n=Reflect.construct(r,arguments,o)}else n=r.apply(this,arguments);return f()(this,n)}}(n);function n(e){var r;return i()(this,n),(r=t.call(this,e.msg)).name="FEError",r.message=e.msg||"",r.code=e.code||"",r.constructor=n,r.__proto__=n.prototype,r}return o()(n)}(n.n(d)()(Error))},function(e,t,n){"use strict";t.a={NO_CODE_TYPE:{code:"E10000",msg:"must init codeType"},API_LOGIN_ERR:{code:"E11000",msg:"wx.login err"},CGI_LOGIN_ERR:{code:"E11100",msg:"cgi login err"},API_FACE_NO_SUPPORT:{code:"E12000",msg:"wx.checkIsSupportFacialRecognition fail"},API_FACE_CANCEL:{code:"E12100",msg:"wx.startFacialRecognitionVerify cancel"},API_PAY_CANCEL:{code:"E12100",msg:"wx.requestPayment cancel"},API_VERIFY_PASSWORD_CANCEL:{code:"E12200",msg:"wx.verifyPaymentPassword cancel"},API_BIND_PAYMENT_CARD_CANCEL:{code:"E12300",msg:"wx.bindPaymentCard cancel"}}},function(e,t){function n(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}e.exports=function(e,t,r){return t&&n(e.prototype,t),r&&n(e,r),e}},function(e,t){e.exports=function(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}},function(e,t){function n(t){return e.exports=n=Object.setPrototypeOf?Object.getPrototypeOf:function(e){return e.__proto__||Object.getPrototypeOf(e)},n(t)}e.exports=n},function(e,t){function n(t,r){return e.exports=n=Object.setPrototypeOf||function(e,t){return e.__proto__=t,e},n(t,r)}e.exports=n},,,,,,function(e,t,n){var r=n(18);e.exports=function(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),t&&r(e,t)}},function(e,t,n){var r=n(8),o=n(39);e.exports=function(e,t){return!t||"object"!==r(t)&&"function"!=typeof t?o(e):t}},function(e,t,n){var r=n(17),o=n(18),c=n(40),i=n(41);function a(t){var n="function"==typeof Map?new Map:void 0;return e.exports=a=function(e){if(null===e||!c(e))return e;if("function"!=typeof e)throw new TypeError("Super expression must either be null or a function");if(void 0!==n){if(n.has(e))return n.get(e);n.set(e,t)}function t(){return i(e,arguments,r(this).constructor)}return t.prototype=Object.create(e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),o(t,e)},a(t)}e.exports=a},,,,,,,,,,,,,function(e,t){e.exports=function(e){if(void 0===e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}},function(e,t){e.exports=function(e){return-1!==Function.toString.call(e).indexOf("[native code]")}},function(e,t,n){var r=n(18),o=n(42);function c(t,n,i){return o()?e.exports=c=Reflect.construct:e.exports=c=function(e,t,n){var o=[null];o.push.apply(o,t);var c=new(Function.bind.apply(e,o));return n&&r(c,n.prototype),c},c.apply(null,arguments)}e.exports=c},function(e,t){e.exports=function(){if("undefined"==typeof Reflect||!Reflect.construct)return!1;if(Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return Date.prototype.toString.call(Reflect.construct(Date,[],(function(){}))),!0}catch(e){return!1}}}]}; 
 			}); 
		define("main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
module.exports=require("./_commons/0.js")([{ids:[6],modules:{67:function(e,n,r){"use strict";function t(){return"0.1.5"}r.r(n),r.d(n,"getVersion",(function(){return t}))}},entries:[[67,0]]}]); 
 			}); 
		global.__wxAppCurrentFile__ = 'plugin-private://wxa16657d57059e0f0/components/agreement/agreement.js';global.__wxRouteBegin = true; 	define("components/agreement/agreement.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),{ids:[2],modules:{23:function(e,t,o){e.exports=o(66)},66:function(e,t,o){"use strict";o.r(t);var s=o(2);Component({options:{styleIsolation:"isolated"},properties:{show:{type:Boolean,value:!1},agreement:{type:String,value:""},title:{type:String,value:""}},data:{platform:s.a.platform},lifetimes:{},methods:{onTapClose:function(){this.setData({show:!1}),this.triggerEvent("close")},onTapIconClose:function(){this.setData({show:!1}),this.triggerEvent("iconClose")}}})}},entries:[[23,0,1]]}]); 
 			}); 	require("components/agreement/agreement.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wxa16657d57059e0f0/components/half-screen-dialog/half-screen-dialog.js';global.__wxRouteBegin = true; 	define("components/half-screen-dialog/half-screen-dialog.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
module.exports=require("../../_commons/0.js")([{ids:[3],modules:{21:function(e,t,o){e.exports=o(50)},50:function(e,t){Component({options:{multipleSlots:!0,styleIsolation:"isolated"},properties:{closabled:{type:Boolean,value:!0},closeType:{type:String,value:""},title:{type:String,value:""},subTitle:{type:String,value:""},extClass:{type:String,value:""},desc:{type:String,value:""},tips:{type:String,value:""},maskClosable:{type:Boolean,value:!0},mask:{type:Boolean,value:!0},show:{type:Boolean,value:!1,filter:"_showChange"},showHeader:{type:Boolean,value:!0},showFooter:{type:Boolean,value:!0},buttons:{type:Array,value:[]}},data:{wrapperShow:!1,innerShow:!1},lifetimes:{ready:function(){this._showChange(this.data.show)}},methods:{_showChange:function(e){var t=this;e?this.setData({wrapperShow:!0,innerShow:!0}):(this.setData({innerShow:!1}),setTimeout((function(){t.properties.show||t.setData({wrapperShow:!1})}),300))},close:function(e){var t=e.currentTarget.dataset.type;(this.data.maskClosable||"close"===t)&&(this.setData({show:!1}),this.triggerEvent("close"))},buttonTap:function(e){var t=e.currentTarget.dataset.index;this.triggerEvent("buttontap",{index:t,item:this.data.buttons[t]},{})},onMaskMouseMove:function(){}}})}},entries:[[21,0]]}]); 
 			}); 	require("components/half-screen-dialog/half-screen-dialog.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wxa16657d57059e0f0/components/msg/msg.js';global.__wxRouteBegin = true; 	define("components/msg/msg.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),{ids:[4],modules:{22:function(t,e,r){t.exports=r(58)},58:function(t,e,r){"use strict";r.r(e);var o=r(2);Component({options:{styleIsolation:"isolated"},properties:{type:{type:String,value:"error"},title:{type:String,value:""},desc:{type:String,value:""},primary:{type:String,value:""},secondary:{type:String,value:""},miniProgram:{type:Object,value:{}},bottomLink:{type:String,value:""},bottomMiniProgram:{type:Object,value:{}}},data:{wrapperShow:!1,innerShow:!1,platform:"",version:"release"},lifetimes:{attached:function(){this.setData({platform:o.a.platform,version:this.getEnvVersion()})}},methods:{onTapPrimary:function(){this.triggerEvent("tapPrimary")},onTapSecondary:function(){this.triggerEvent("tapSecondary")},onTapBottomLink:function(){this.triggerEvent("tapBottom")},getEnvVersion:function(){return"release"}}})}},entries:[[22,0,1]]}]); 
 			}); 	require("components/msg/msg.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wxa16657d57059e0f0/components/verify/verify.js';global.__wxRouteBegin = true; 	define("components/verify/verify.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),{ids:[5],modules:{20:function(e,t,a){e.exports=a(68)},38:function(e,t){Object.entries||(Object.entries=function(e){for(var t=Object.keys(e),a=t.length,i=new Array(a);a--;)i[a]=[t[a],e[t[a]]];return i}),Array.prototype.includes||Object.defineProperty(Array.prototype,"includes",{value:function(e,t){if(null==this)throw new TypeError('"this" is null or not defined');var a=Object(this),i=a.length>>>0;if(0===i)return!1;for(var r,n,o=0|t,s=Math.max(o>=0?o:i-Math.abs(o),0);s<i;){if((r=a[s])===(n=e)||"number"==typeof r&&"number"==typeof n&&isNaN(r)&&isNaN(n))return!0;s++}return!1}}),String.prototype.includes||Object.defineProperty(String.prototype,"includes",{value:function(e,t){return"number"!=typeof t&&(t=0),!(t+e.length>this.length)&&-1!==this.indexOf(e,t)}}),Number.isInteger=Number.isInteger||function(e){return"number"==typeof e&&isFinite(e)&&Math.floor(e)===e}},68:function(e,t,a){"use strict";a.r(t);var i=a(3),r=a.n(i),n=(a(38),a(7)),o=a(4),s=a(1),c=a(2),u=!1,d=a(8),l=a.n(d),h=a(11),p=a(9),g=a(6),m=a(5),f=(a(13),a(14),a(10)),y=a(0),b=a(16),D=a.n(b),v=a(15),O=a.n(v);function T(e,t){var a=Object.keys(e);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);t&&(i=i.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),a.push.apply(a,i)}return a}function S(e){for(var t=1;t<arguments.length;t++){var a=null!=arguments[t]?arguments[t]:{};t%2?T(Object(a),!0).forEach((function(t){r()(e,t,a[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(a)):T(Object(a)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(a,t))}))}return e}var w=function(e){var t=e.reqData;t||(t=e.data||{}),!t.header&&e.header&&(t.header=e.header);var a=e.apiName;a||(a=e.url.replace(/^\?.*$/g,""));var i=e.url?e.url.replace(/^[^\?]+\??/g,""):"";i&&(t=S(S({},Object(m.i)(i)),t));var r=null;return console.debug("wx.operateWXData ".concat(a," reqData"),t),wx.operateWXData({reqData:t,apiName:a,success:function(t){console.debug("wx.operateWXData ".concat(a," success"),t),r=function(e){try{var t;return{data:S(S({},JSON.parse(e.rawData)),{},{base_resp:{ret:+e.err_code||+(null===(t=e.respData)||void 0===t?void 0:t.err_no)||0,err_msg:e.errMsg}}),statusCode:200}}catch(t){return console.error("[wx.operateWXData] handleResp err",t),e}}(t),e.success&&e.success(r)},fail:function(t){console.debug("wx.operateWXData ".concat(a," fail"),t),r=function(e){return{baseResp:{ret:e.err_code,errMsg:e.errMsg}}}(t),e.fail&&e.fail(r)},complete:function(t){console.debug("wx.operateWXData ".concat(a," complete"),r||t),e.complete&&e.complete(r||t)}}),{abort:function(){console.log("operateWXData abort")}}};function j(e,t){var a=Object.keys(e);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);t&&(i=i.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),a.push.apply(a,i)}return a}function I(e){for(var t=1;t<arguments.length;t++){var a=null!=arguments[t]?arguments[t]:{};t%2?j(Object(a),!0).forEach((function(t){r()(e,t,a[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(a)):j(Object(a)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(a,t))}))}return e}var k=["asyncget","reportpage","reportclick","reportmultimon"],C=new(function(){function e(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};D()(this,e),this.cache={},this.cacheKeyMap=new Map,this.defaultCacheTime=t.defaultCacheTime||36e5,this.cacheEnable=!1}return O()(e,[{key:"init",value:function(){this.cacheEnable=!0,this.getCacheKeyMapFromLocalStorage(),this.clearExpireValueTimeout()}},{key:"getCacheKeyMapFromLocalStorage",value:function(){var e=this;try{JSON.parse(g.a.getSync("cache_key_map")).forEach((function(t){e.cacheKeyMap.set(t.key,t.value)}))}catch(e){}}},{key:"setCacheKeyMapToLocalStorage",value:function(){try{var e=[];this.cacheKeyMap.forEach((function(t,a){e.push({key:a,value:t})})),g.a.setSync("cache_key_map",JSON.stringify(e))}catch(e){}}},{key:"getParsedKey",value:function(e,t){var a=this.generateKey();return this.findKey(a)?this.getParsedKey(e,t):(this.cacheKeyMap.set(a,{originKey:e,expireTime:Date.now()+t}),this.setCacheKeyMapToLocalStorage(),a)}},{key:"generateKey",value:function(){for(var e="",t=["0","1","2","3","4","5","6","7","8","9","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"],a=0;a<6;a++)e+=t[Math.round(Math.random()*(t.length-1))];return e}},{key:"findKey",value:function(e){return this.cacheKeyMap.get(e)}},{key:"findKeyByOption",value:function(e){var t="";return this.cacheKeyMap.forEach((function(a,i){if(a.originKey===e)return t=i,i})),t}},{key:"getKeyByCacheItem",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.options,a=e.url,i=e.data,r=void 0===i?"{}":i;if(t&&a)return e.cacheKeyRule?e.cacheKeyRule({options:t,path:a.replace(/\?.*$/,""),query:Object(m.i)(a),data:JSON.parse(r||"{}")}):"".concat(a,"_").concat(r)}},{key:"get",value:function(e){try{if(!this.cacheEnable)return null;var t=this.getKeyByCacheItem(e);if(!t)return null;var a,i=this.findKeyByOption(t);if("memory"===e.type){if(!(a=this.cache[i]))return null;if(Date.now()-a.expireTime>0)return this.cache[i]=null,null;console.debug("DataCacheCenter get key",i,"matchItem",a||"undefined","originalKey",t);try{return JSON.parse(a.value)}catch(e){return null}}else try{var r=g.a.getSync(i);if(console.debug("DataCacheCenter get key",i,"matchItem",r||"undefined","originalKey",t),!r)return null;var n=JSON.parse(r);return Date.now()-n.expireTime>0?(wx.removeStorageSync(i),null):n.value}catch(e){return console.error("DataCacheCenter get key err",e),null}}catch(e){return console.error("DataCacheCenter get key err 111",e),null}}},{key:"set",value:function(e){var t=this.getKeyByCacheItem(e);try{if(!this.cacheEnable)return;if(!t)return;e.key=t;var a=e.expireTime||this.defaultCacheTime,i=this.findKeyByOption(t);e.key=i||this.getParsedKey(t,a),console.debug("DataCacheCenter set key",e.key,"matchItem",e.value,"originalKey",t),"memory"===e.type?this.cache[e.key]={type:"memory",value:JSON.stringify(e.value),expireTime:Date.now()+a}:(g.a.setSync(e.key,JSON.stringify({expireTime:Date.now()+a,value:e.value})),this.cacheKeyMap.set(e.key,{originKey:t,expireTime:Date.now()+a}),this.setCacheKeyMapToLocalStorage())}catch(t){console.error("DataCacheCenter set data err",t,"cacheItem",e,"key",e.key,"originalKey")}}},{key:"clear",value:function(){for(key in this.cache)"localStorage"===this.cache[key].type&&wx.removeStorageSync(key);this.cache={},this.cacheKeyMap.clear()}},{key:"clearExpireValueTimeout",value:function(){var e=this;this.clearTimerId||(this.clearTimerId=setTimeout((function(){e.clearTimerId=null,e.clearExpireValue()}),3e3))}},{key:"clearExpireValue",value:function(){var e=this,t=[];this.cacheKeyMap.forEach((function(e,a){e.expireTime<Date.now()&&t.push(a)})),console.debug("DataCacheCenter clearExpireValue",t),t.forEach((function(t,a){a<5&&(wx.removeStorageSync(t),console.debug("DataCacheCenter removeStorageSync",t),e.cacheKeyMap.delete(t))})),t.length&&this.setCacheKeyMapToLocalStorage(),t.length>5&&this.clearExpireValueTimeout()}},{key:"setCacheEnable",value:function(e){this.cacheEnable=e}}]),e}());C.init();var x=function(e,t,a,i){if(i&&!e.isUseOperateWxData){e.url=Object(m.a)(e.url||"");var r=e.header||{},s=r[y.b]||r[y.b.toLowerCase()]||"";"POST"===t&&s.toLowerCase()===y.c.JSON?a&&a.pass_ticket?e.url=Object(m.k)(e.url,Object(m.h)(a)):e.url=Object(m.k)(e.url,a?"codetype=".concat(n.a.codeType,"&code=").concat(a):"wxa_session=".concat(o.b.wxaSession)):a&&a.pass_ticket?e.needPasskey?e.data=I(I({},e.data),a):e.data=I(I({},e.data),{},{pass_ticket:a.pass_ticket}):e.data=I(I({},e.data),{},a?{codetype:n.a.codeType,code:a}:{wxa_session:o.b.wxaSession}),a&&Object(f.c)(),e.header=I({},e.header);var u=c.a.weappVersion||n.a.weappVersion;u&&(e.header[y.g]=u),o.b.uin&&(e.header[y.h]=o.b.uin)}},_=function(e){var t=e.reject,a=e.isInternalApi,i=e.cgiUrl,r=e.method,n=e.requestData,o=e.startTime,c=e.reportData,u=e.needMonitorReport,d=e.options,h=void 0===d?"":d,p=e.originData,g=void 0===p?"":p,m=e.err;console.error("request ".concat(i," fail:"),m);var f=c.retCode,b=Date.now()-o,D=f===y.e.REQUEST_TIMEOUT?s.b.cgiTimeout(i):s.b.cgiFail(i);return a&&u&&Object(s.f)(D,{ret:f,costTime:b,msg:m,options:h,reqData:g}),Object(s.i)({action:D,costTime:b,errCode:f,extParam:I(I({cgiUrl:i,method:r},c),{},{request:n,response:m,options:h})}),m&&"object"===l()(m)?m.baseResp||(m.baseResp={ret:f}):m={baseResp:{ret:f,errMsg:String(m)}},t(m)},P=function(e,t){return e||1e3*(t?10:15)},R=function(e){var t=!0;return k.map((function(a){e.indexOf(a)>0&&(t=!1)})),t},E=function(){try{wx.hideLoading()}catch(e){}},A=function e(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},a=arguments.length>1?arguments[1]:void 0,i=JSON.stringify(t.data||{}),r=Date.now(),n=Number(t.showLoadingTimeOut)||z.showLoadingTimeOut,c=!0,u=null,d=t.useCache?Object.assign({},z.useCache,t.useCache):t.useCache;function l(){t.showLoading&&(c=!1,Date.now()-r<n&&(clearTimeout(u),u=null),E())}return d&&d.expire&&(d.expire=1e3*d.expire),t.showLoading&&(clearTimeout(u),u=null,u=setTimeout((function(){z.logDebug&&console.debug("--cgi show loading--",t),c&&wx.showLoading({mask:t.loadingMask||!0,title:t.loadingTitle||"加载中"})}),n)),new Promise((function(r,n){var c=!1,u=t.url;t.__originalUrl=u;var p=!!t.isUseOperateWxData||Object(m.g)(u),g=(t.method||"GET").toUpperCase();"POST"===g&&(t.header=I({[y.b]:"json"===t.contentType?y.c.JSON:y.c.FORM},t.header)),x(t,g,a,p),t.needMonitorReport=void 0===t.needMonitorReport||t.needMonitorReport,t.data=t.noHumps?t.data:Object(h.decamelizeKeys)(t.data);var f,b=t.isUseOperateWxData?t.url:Object(m.d)(u,t.data),D=!1;d&&(z.logDebug&&console.debug("DataCacheCenter get options",{url:u,data:i,useCache:d,options:t}),(f=C.get({url:u,data:i,useCache:d,options:t}))&&(l(),d.handleCache&&d.handleCache(f),d.resolveRequestData||r(f),D=!0)),t.header||(t.header={});var v=[];for(var O in K)v.push("".concat(O,"=").concat(K[O]||""));t.header.Cookie=t.header.Cookie?"".concat(t.header.Cookie,";").concat(v.join(";")):v.join(";"),z.logDebug&&console.debug("request ".concat(b," params:"),t.data,"cookie:",t.header.cookie);var T=null,S=null;function j(){var e=[];return d&&e.push("useCache=1"),D&&e.push("isCached=1"),e.join("&")}var k=function(e,a){_({options:j(),reject:n,cgiUrl:b,isInternalApi:p,method:g,requestData:t.data,startTime:T,err:e,reportData:a,needMonitorReport:t.needMonitorReport,originData:i})};t.success=function(e){if(l(),!c){z.logDebug&&console.debug("request ".concat(b," success:"),e);var a=e.statusCode,n=e.profile,v=e.header,O=t.noHumps?e.data||{}:Object(h.camelizeKeys)(e.data||{});t.noHumps&&O.base_resp&&(O.baseResp=Object(h.camelizeKeys)(O.base_resp));var w=O.baseResp,I=void 0===w?{}:w;if(S=Object(m.e)(O),a>=200&&a<300||304===a)if(D&&!d.resolveRequestData)0===S&&C.set({options:t,url:u,data:i,value:O,expireTime:d.expire,type:d.cacheType});else if(p||/^(https|http):\/\/mp.weixin.qq.com.*/.test(u))if(0===S){Object(o.e)(I),r(O),I.timestamp&&Object(m.j)(I.timestamp),1===I.dyeFlag&&(z.logDebug&&console.debug("当前是染色用户"),Object(s.d)({sample:1}));var x=Date.now()-T;if(t.needMonitorReport){var _={cgiUrl:b,method:g};t.needProfileReport&&(_.profile=n,_.header=v),_.options=j(),t.needResponseDataReport&&(_.data=O,f&&(_.cacheRes=f)),Object(s.g)(s.b.cgiSuccess(b),{costTime:x,errCode:S,extParam:_},{reqData:i,respData:JSON.stringify(_),options:j()})}d&&C.set({options:t,url:u,data:i,value:O,expireTime:d.expire,type:t.cacheType})}else k(O,{retCode:S||-1,statusCode:a,profile:n,header:v});else r(O),d&&C.set({options:t,url:u,data:i,value:O,expireTime:t.cacheTime,type:d.cacheType});else k(O,{retCode:S||y.e.REQUEST_NETWORK_FAIL,statusCode:a,profile:n,header:v})}},t.fail=function(i){if(l(),z.logDebug&&console.debug("request ".concat(b," fail:"),i),!c){if(!t.reTry&&(t.reTry=2),!t.currenTime&&(t.currenTime=1),t.currenTime<t.reTry&&R(t.url))return t.currenTime=t.currenTime+1,t.url=t.__originalUrl,e(I({},t),a).then((function(e){r(e)})).catch((function(e){n(e)}));S=y.e.API_REQUEST_FAIL,k(i,{retCode:S,statusCode:S})}},t.complete=function(){if(l(),z.logDebug&&console.debug("request ".concat(b," complete")),!c){var e=Date.now()-T;z.logDebug&&console.debug("request ".concat(b," cost:"),e),M&&clearTimeout(M),t.speed&&t.speed.pid&&t.speed.sid&&Object(s.h)({pid:t.speed.pid,speeds:{sid:t.speed.sid,time:e}})}},T=Date.now();var E={};t.needResponseDataReport&&t.data&&(E.reqData=JSON.stringify(t.data)),p&&t.needMonitorReport&&Object(s.f)(s.b.cgiTime(b),E);var A=t.isUseOperateWxData?w(t):wx.request(t),M=setTimeout((function(){if(l(),z.logDebug&&console.debug("request ".concat(b," timeout")),S=y.e.REQUEST_TIMEOUT,c=!0,A.abort(),!t.reTry&&(t.reTry=2),!t.currenTime&&(t.currenTime=1),t.currenTime<t.reTry&&R(t.url))return t.currenTime=t.currenTime+1,t.url=t.__originalUrl,e(t,a).then((function(e){r(e)})).catch((function(e){n(e)}));k("custom timeout",{retCode:S,statusCode:S})}),P(t.timeout,p))}))},M=function(e){return e.isUseOperateWxData?A(e,res):c.a.plugin?Object(f.e)().then((function(t){return A(e,t)})):Object(f.d)().then((function(t){return A(e,t)}))},N=function(e,t){return A(e,t).catch((function(t){return a=Object(m.e)(t),[y.e.CGI_AUTH_FAILED,y.e.CGI_AUTH_FAILED_23,y.e.SESSION_EXPIRE,y.e.PASS_TICKET_AUTH_FAILED,y.e.CGI_AUTH_FAILED_1201,y.e.CGI_AUTH_FAILED_1202].includes(a)?(Object(s.f)("auth failed"),Object(f.b)(),Object(o.a)(),e.url=e.__originalUrl,"object"===l()(e.data)&&e.data&&(delete e.data.wxa_session,delete e.data.code,delete e.data.pass_ticket),M(e)):Promise.reject(t);var a}))},K={},U=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return c.a.plugin?!Object(m.g)(e.url)||Object(o.d)()?N(e,Object(o.c)()):M(e):!Object(m.g)(e.url)||Object(o.d)()?N(e):f.a?p.a.checkSession().then((function(){return N(e,f.a)}),(function(){return M(e)})):M(e)},z={showLoadingTimeOut:0,useCache:{resolveRequestData:!0},logDebug:!0};function B(e,t){var a=Object.keys(e);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);t&&(i=i.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),a.push.apply(a,i)}return a}function q(e){for(var t=1;t<arguments.length;t++){var a=null!=arguments[t]?arguments[t]:{};t%2?B(Object(a),!0).forEach((function(t){r()(e,t,a[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(a)):B(Object(a)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(a,t))}))}return e}var L=wx.getAccountInfoSync?wx.getAccountInfoSync():{},F=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return e.data||(e.data={}),e.data.f="json",e.data.is_new_ticket=1,e.data.appid=L.miniProgram?L.miniProgram.appId:"",e.data.pluginVersion=L.plugin?L.plugin.version:"0.1.5",e.data.weappEnvVersion=L.miniProgram?L.miniProgram.envVersion:"",U(q({},e))},J={NOT_EXIST:1,AUDITING:2,BIND:3,FAIL:4,UNBIND:5},Q=[{ret:18e3,title:"操作失败",desc:"该用户人脸身份信息不通过"},{ret:18001,title:"验证不通过",desc:"该用户正在审核中",primary:"重新验证",secondary:"取消验证"},{ret:18002,title:"验证不通过",desc:"该学生身份已绑定其他微信号，学生身份一年仅可修改一次，如需修改请解除绑定。",primary:"重新验证",secondary:"取消验证"},{ret:18003,title:"验证不通过",desc:"每个学生身份同时段内仅可绑定一个微信号，一年只能修改一次。",primary:"重新验证",secondary:"取消验证"},{ret:18010,title:"验证不通过",desc:"在线验证码无效",primary:"重新验证",secondary:"取消验证"},{ret:18011,title:"验证不通过",desc:"已过学生毕业时间",primary:"重新验证",secondary:"取消验证"},{ret:180110,title:"验证不通过",desc:"已过学生毕业时间",primary:"重新绑定",secondary:"取消验证"},{ret:18012,title:"验证不通过",desc:"学生信息和操作人信息不匹配",primary:"重新验证",secondary:"取消验证"},{ret:18013,title:"验证不通过",desc:"在线验证码已过期，请登录学信网续期或重新生成",primary:"重新验证",secondary:"取消验证"},{ret:18014,title:"验证不通过",desc:"申请绑定的学生类型不符合要求",primary:"重新验证",secondary:"取消验证"},{ret:18019,title:"验证不通过",desc:"未知错误",primary:"重新验证",secondary:"取消验证"},{ret:18020,title:"你暂时不能解除绑定",desc:"每个学生身份同时段内仅可绑定一个微信号，一年只能修改一次，近一年内首次绑定时间为 {lastUnbindTime}。"},{ret:18021,title:"解绑失败",desc:"学生姓名与身份证信息不符"},{ret:18090,title:"验证不通过",desc:"未知错误",primary:"重新验证",secondary:"取消验证"}];function W(e){if(!e)return"";var t=new Date(1e3*e);return"".concat(t.getFullYear(),"年").concat(t.getMonth()+1,"月").concat(t.getDate(),"日")}function X(e){var t=e.ret,a=e.errMsg,i=e.tipContent,r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(0===t)return{ret:0};var n=Q.find((function(e){return e.ret===t}));return n?(n.desc=i||n.desc.replace("{lastUnbindTime}",W(r.lastUnbindTime)),n):{isSysErr:!0,ret:t,title:a||"验证不通过",desc:"".concat(a||"系统失败，请稍后再试","[").concat(t,"]"),primary:"重新验证",secondary:"取消验证"}}var H="index-authorize-data",V="https://wximg.qq.com/cityservices/res/icon/studentCheck/user_photos_nor.svg",G=[],Y=null;function $(){if(G.length){clearTimeout(Y),Y=null;var e=G;return G=[],F({url:"/intp/mmdata?action=reportstudentidentity",needMonitorReport:!1,header:{"CONTENT-TYPE":"application/json"},method:"POST",data:e})}}var Z=function(e){var t=arguments.length>1&&void 0!==arguments[1]&&arguments[1];try{if(e.appid=c.a.miniProgram&&c.a.miniProgram.appId||"",console.debug(">>>>>bizReport send request",e),G=G.concat(e),t)return $(isPost);if(G.length>5)return $();Y||setTimeout((function(){$()}),2e3)}catch(e){return Promise.reject(e)}};function ee(e,t){var a=Object.keys(e);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);t&&(i=i.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),a.push.apply(a,i)}return a}function te(e){for(var t=1;t<arguments.length;t++){var a=null!=arguments[t]?arguments[t]:{};t%2?ee(Object(a),!0).forEach((function(t){r()(e,t,a[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(a)):ee(Object(a)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(a,t))}))}return e}!function(){if(!u){var e="";if(wx.getAccountInfoSync){var t=wx.getAccountInfoSync();e=t.plugin&&t.plugin.version,t.miniProgram&&t.miniProgram.appId}Object(n.b)({codeType:"studentcheck-plugin",weappVersion:"0.1.5",report:{uin:o.b.uin||o.b.openId||"",reportDelay:3e3,monitorId:8376,streamInterface:"weapp-student-check",serviceType:0,monitor:{plugin_version:e}}}),console.log("init plugin version",e),u=!0}}();var ae={loading:!1,platform:c.a.platform,showDialog:!1,showAuth:!0,startAnimate:!1,checked:!0,showAgreementDialog:!1,_needRefresh:!1,_submitting:!1,height:"auto"};Component({properties:{show:{type:Boolean,value:!1},isQuick:{type:Boolean,value:!1}},options:{styleIsolation:"isolated"},data:te(te({},ae),{},{BIND_STATUS:J,complementMiniProgram:{appId:"wxa16657d57059e0f0",path:"/pages/bind/bind?from=plugin_bind&"},auditMiniProgram:{appId:"wxa16657d57059e0f0",path:"/pages/detail/detail?from=plugin_detail&"},failMiniProgram:{appId:"wxa16657d57059e0f0",path:"/pages/bind/bind?from=plugin_fail&"},failGraduateMiniProgram:{appId:"wxa16657d57059e0f0",path:"/pages/index/index?from=plugin_fail_graduate&"},customData:{enterTime:0,lastBindStatus:J.NOT_EXIST},headimgurl:V}),pageLifetimes:{show:function(){console.log("onShow",this.data._needRefresh),Object(s.f)("component verify page onShow",{msg:JSON.stringify({needRefresh:this.data._needRefresh})}),this.data._needRefresh&&this.refreshData()}},lifetimes:{attached:function(){this.addIsUseModel2Path(),Object(s.f)("component verify attached",{msg:JSON.stringify({isQuick:this.data.isQuick})})}},methods:{refreshData:function(){var e=this;this.initData(!1).then((function(t){var a=e.data,i=a.customData,r=i.lastBindStatus,n=i.enterTime;r!==a.bindStatus&&(e.data.customData.lastBindStatus=e.data.bindStatus,r===J.FAIL?e.bizReport(113,{stayTime:Date.now()-n}):r===J.AUDITING?e.bizReport(114,{stayTime:Date.now()-n}):r!==J.NOT_EXIST&&r!==J.UNBIND||e.bizReport(115,{stayTime:Date.now()-n}))}))},getAgreementInfo:function(e){var t=te(te({},e.authorizeInfo||{}),{},{agreementTitle:this.data.isQuick?e.authorizeInfo.quickAgreementTitle:e.authorizeInfo.agreementTitle,agreement:this.data.isQuick?e.authorizeInfo.quickAgreement:e.authorizeInfo.agreement});return delete t.quickAgreement,delete t.quickAgreementTitle,t},initData:function(){var e=this;return console.log("attached"),F({url:"/intp/studentidentity?action=getuserauthorizeinfo",data:{isQuick:this.data.isQuick?1:0}}).then((function(t){return console.log("initData res",t),/^http/.test(t.headimgurl)||(console.log("headimgurl not http",t.headimgurl),t.headimgurl=V),e.setData(te(te(te({},t),{},{loading:!1},e.mergeStatus(t)),{},{authorizeInfo:e.getAgreementInfo(t)})),Object(s.f)("plugin getStudentInfo succ",{msg:JSON.stringify(te(te({},e.data),{},{authorizeInfo:null}))}),t})).catch((function(t){console.error("studentidentity get err",t);var a=t.baseResp,i=void 0===a?{}:a,r=t.tipContent;console.error("studentidentity get failWording",X(te(te({},i),{},{tipContent:r}))),/^http/.test(t.headimgurl)||(console.log("headimgurl not http",t.headimgurl),t.headimgurl=V);var n=J.FAIL;return 18011===i.ret?(n=J.FAIL,i.ret=180110):t.bindStatus&&(n=t.bindStatus),e.setData(te(te(te({isStudent:!1,loading:!1},t),{},{bindStatus:n,cgiWording:X(te(te({},i),{},{tipContent:r}))},e.mergeStatus(t)),{},{authorizeInfo:e.getAgreementInfo(t)})),Object(s.f)("plugin getStudentInfo err",{msg:JSON.stringify(te(te({},e.data),{},{authorizeInfo:null}))}),t}))},addIsUseModel2Path:function(){var e=this,t={};["failGraduateMiniProgram","failMiniProgram","auditMiniProgram","complementMiniProgram"].forEach((function(a){t["".concat(a,".path")]=e.data[a].path.replace(/isUseModel=\d/,"")+"isUseModel=".concat(e.data.isQuick?1:0)})),this.setData(te({},t))},mergeStatus:function(e){return e.bindStatus||(e.bindStatus=J.NOT_EXIST),e.modelBindStatus||(e.modelBindStatus=J.NOT_EXIST),this.data.isQuick&&e.bindStatus!==J.BIND&&e.bindStatus!==J.FAIL?e.bindStatus===J.AUDITING&&e.modelBindStatus!==J.BIND?{bindStatus:e.bindStatus,xuexinBindStatus:e.bindStatus,modelBindStatus:e.modelBindStatus}:{bindStatus:e.modelBindStatus,xuexinBindStatus:e.bindStatus,modelBindStatus:e.modelBindStatus}:{bindStatus:e.bindStatus,xuexinBindStatus:e.bindStatus,modelBindStatus:e.modelBindStatus}},onCheckChange:function(){this.setData({checked:!this.data.checked})},onShowAgreement:function(){this.setData({showAgreementDialog:!0})},onReject:function(){this.triggerEvent("reject"),this.hideDialog(),this.bizReport(102,{stayTime:Date.now()-this.data.customData.enterTime})},onAuth:function(){var e=this;if(!this.data._submitting){this.data._submitting=!0;var t=this.data,a=t.isStudent,i=t.bindStatus;a&&i===J.BIND?(this.hideDialog(!1),this.bizReport(109,{stayTime:Date.now()-this.data.customData.enterTime})):this.setData({showAuth:!1,startAnimate:!0},(function(){e.showAnimate()})),F({method:"POST",url:"/intp/studentidentity?action=submitauthorize",data:{isAuthorize:1,isQuick:this.data.isQuick?1:0}}).then((function(t){e.data._submitting=!1,Object(s.f)("plugin submitauthorize",{msg:JSON.stringify(t)}),e.bizReport(101,{stayTime:Date.now()-e.data.customData.enterTime});var i=e.data.bindStatus;i===J.FAIL?(e.bizReport(110),e.data.customData.enterTime=Date.now()):i===J.AUDITING?(e.bizReport(106),e.data.customData.enterTime=Date.now()):(e.bizReport(103),e.data.customData.enterTime=Date.now()),e.triggerEvent("auth",{wx_studentcheck_code:t.wxStudentcheckCode}),a&&i===J.BIND&&e.triggerEvent("close")})).catch((function(t){console.error("submitauthorize fail",t),Object(s.f)("plugin submitauthorize err",{msg:JSON.stringify(t)}),e.data._submitting=!1}))}},showAnimate:function(){var e=this;this.animate("#verify-dialog-desc",[{opacity:0,height:this.data.height},{opacity:1,height:"376px"}],150,(function(){console.log("complete"),e.clearAnimation("#verify-dialog-desc"),e.setData({startAnimate:!1})}))},onHideDialog:function(){this.hideDialog(),this.bizReport(116,{stayTime:Date.now()-this.data.customData.enterTime})},hideDialog:function(){var e=!(arguments.length>0&&void 0!==arguments[0])||arguments[0];this.setData(te({show:!1,showDialog:!1},ae)),console.log("hideDialog",this.data),e&&this.triggerEvent("close")},bizReport:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};Z(te(te({entrance:e,bindStatus:this.data.bindStatus},t),{},{ext1:this.data.isQuick?1:0,modelBindStatus:this.data.modelBindStatus,xuexinBindStatus:this.data.xuexinBindStatus})),t.stayTime&&(this.data.customData.stayTime=Date.now())},onTapFailPrimary:function(){console.log("onTapFailPrimary"),this.data._needRefresh=!0,this.bizReport(112,{stayTime:Date.now()-this.data.customData.enterTime})},onTapFailSecondary:function(){this.hideDialog(),this.bizReport(111,{stayTime:Date.now()-this.data.customData.enterTime})},onTapAuditPrimary:function(){this.hideDialog(),this.bizReport(107,{stayTime:Date.now()-this.data.customData.enterTime})},onTapAuditBottomLink:function(){console.log("onTapAuditBottomLink"),this.data._needRefresh=!0,this.bizReport(108,{stayTime:Date.now()-this.data.customData.enterTime})},onTapComplementSecondary:function(){this.hideDialog(),this.bizReport(104,{stayTime:Date.now()-this.data.customData.enterTime})},onTapComplementPrimary:function(){console.log("onTapComplementPrimary"),this.data._needRefresh=!0,this.bizReport(105,{stayTime:Date.now()-this.data.customData.enterTime})},onTapSuccessPrimary:function(){this.hideDialog(),this.bizReport(117,{stayTime:Date.now()-this.data.customData.enterTime})},onAgreementClose:function(){this.setData({showAgreementDialog:!1,showDialog:!1,show:!1}),this.triggerEvent("close")},onAgreementIconClose:function(){this.setData({showAgreementDialog:!1,showDialog:!0,show:!0})},calcHeight:function(){var e=this;this.createSelectorQuery().select("#verify-dialog-desc").boundingClientRect().exec((function(t){t[0]&&e.setData({height:t[0].height+"px"})}))}},observers:{show:function(e){var t=this;if(this.setData({showDialog:e}),e){var a=g.a.getSync(H);a?this.setData(te(te({},a),{},{loading:!1})):this.setData({loading:!0}),this.initData().then((function(e){g.a.setSync(H,e),t.calcHeight(),t.data.customData.lastBindStatus=t.data.bindStatus,t.bizReport(100)})).catch((function(){t.calcHeight()})),this.data.customData.enterTime=Date.now()}},isQuick:function(){this.addIsUseModel2Path()}}})}},entries:[[20,0,1]]}]); 
 			}); 	require("components/verify/verify.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wxa16657d57059e0f0/plugin.js';global.__wxRouteBegin = true; 	define("plugin.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
module.exports=require("./_commons/0.js")([{ids:[7],modules:{19:function(e,o,s){},27:function(e,o,s){e.exports=s(19)}},entries:[[27,0]]}]); 
 			}); 	require("plugin.js");
 	
			;global.publishDomainComponents({"plugin://wxa16657d57059e0f0/verify":"plugin-private://wxa16657d57059e0f0/components/verify/verify",});
				module.exports = function() {
		return require('main.js')
	}
			});
	requirePlugin("plugin://wxa16657d57059e0f0");
/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx37=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx37:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx37 || [];
function gz$gwx37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_1)return __WXML_GLOBAL__.ops_cached.$gwx37_1
__WXML_GLOBAL__.ops_cached.$gwx37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2293']])
Z([[7],[3,'$compid__2294']])
Z([[7],[3,'visible']])
Z([[7],[3,'showLoginByPhoneNumber']])
Z([[7],[3,'$compid__2295']])
Z([[7],[3,'$compid__2296']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_1);return __WXML_GLOBAL__.ops_cached.$gwx37_1
}
function gz$gwx37_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_2)return __WXML_GLOBAL__.ops_cached.$gwx37_2
__WXML_GLOBAL__.ops_cached.$gwx37_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'login-modal'])
Z([[2,'!'],[[7],[3,'isForce']]])
Z([[7],[3,'$compid__2305']])
Z([3,'$AF2'])
Z([3,'login-btn login-btn-login'])
Z([[2,'&&'],[[7],[3,'showGetPhoneBtn']],[[7],[3,'canGetPhoneNumber']]])
Z([[6],[[7],[3,'state']],[3,'showUnbindWarm']])
Z([[7],[3,'$compid__2306']])
Z([[6],[[7],[3,'state']],[3,'showSmsModal']])
Z([[10],[[7],[3,'anonymousState__temp']]])
Z([3,'renderClosureSmsCodeModal'])
Z([[6],[[7],[3,'state']],[3,'showConflictModal']])
Z([[10],[[7],[3,'anonymousState__temp2']]])
Z([3,'renderClosureAlipayConflictModal'])
Z(z[11])
Z([[7],[3,'$compid__2307']])
Z(z[14])
Z([[7],[3,'$compid__2308']])
Z([[7],[3,'$compid__2309']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_2);return __WXML_GLOBAL__.ops_cached.$gwx37_2
}
function gz$gwx37_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_3)return __WXML_GLOBAL__.ops_cached.$gwx37_3
__WXML_GLOBAL__.ops_cached.$gwx37_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'login-sms'])
Z([[2,'!'],[[7],[3,'isForce']]])
Z([[7],[3,'isFromMessage']])
Z([[10],[[7],[3,'anonymousState__temp']]])
Z([3,'renderClosureTip'])
Z(z[3])
Z([[7],[3,'isNotSignPrivacy']])
Z([[7],[3,'$compid__2310']])
Z([[7],[3,'showUnbindWarm']])
Z([[7],[3,'$compid__2311']])
Z([[6],[[7],[3,'state']],[3,'showConflictModal']])
Z([[10],[[7],[3,'anonymousState__temp2']]])
Z([3,'renderClosureAlipayConflictModal'])
Z(z[5])
Z(z[13])
Z([[7],[3,'$compid__2312']])
Z([[7],[3,'$compid__2313']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_3);return __WXML_GLOBAL__.ops_cached.$gwx37_3
}
function gz$gwx37_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_4)return __WXML_GLOBAL__.ops_cached.$gwx37_4
__WXML_GLOBAL__.ops_cached.$gwx37_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2292']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_4);return __WXML_GLOBAL__.ops_cached.$gwx37_4
}
function gz$gwx37_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_5)return __WXML_GLOBAL__.ops_cached.$gwx37_5
__WXML_GLOBAL__.ops_cached.$gwx37_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'card-progress'])
Z([[2,'!'],[[7],[3,'showProcess']]])
Z([[7],[3,'isShowPlanet']])
Z([[10],[[7],[3,'anonymousState__temp']]])
Z([3,'renderGantan'])
Z([[7],[3,'showProcess']])
Z([[2,'&&'],[[2,'<'],[[7],[3,'index']],[1,3]],[[7],[3,'showProcess']]])
Z(z[6])
Z(z[3])
Z([[10],[[7],[3,'anonymousState__temp2']]])
Z(z[5])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx37_5);return __WXML_GLOBAL__.ops_cached.$gwx37_5
}
function gz$gwx37_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_6)return __WXML_GLOBAL__.ops_cached.$gwx37_6
__WXML_GLOBAL__.ops_cached.$gwx37_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'anonymousState__temp4']])
Z([3,'$AF0'])
Z([3,'planet'])
Z([3,'n'])
Z([3,'item'])
Z([[7],[3,'loopArray766']])
Z(z[0])
Z([[6],[[7],[3,'item']],[3,'$original']])
Z([[10],[[6],[[7],[3,'item']],[3,'$LS__temp2']]])
Z([3,'renderProgress'])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx37_6);return __WXML_GLOBAL__.ops_cached.$gwx37_6
}
function gz$gwx37_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_7)return __WXML_GLOBAL__.ops_cached.$gwx37_7
__WXML_GLOBAL__.ops_cached.$gwx37_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2316']])
Z([3,'$AF0'])
Z([3,'level-desc-modal'])
Z([[2,'==='],[[7],[3,'type']],[1,1]])
Z([[6],[[6],[[7],[3,'levelDesc']],[[7],[3,'descKey']]],[3,'topText']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'levelDesc']],[[7],[3,'descKey']]],[[6],[[6],[[7],[3,'levelDesc']],[[7],[3,'descKey']]],[3,'bottomText']]],[[6],[[6],[[6],[[7],[3,'levelDesc']],[[7],[3,'descKey']]],[3,'bottomText']],[3,'length']]])
Z([3,'$AF1'])
Z([3,'bottom-href'])
Z([[7],[3,'$compid__2317']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_7);return __WXML_GLOBAL__.ops_cached.$gwx37_7
}
function gz$gwx37_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_8)return __WXML_GLOBAL__.ops_cached.$gwx37_8
__WXML_GLOBAL__.ops_cached.$gwx37_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_8);return __WXML_GLOBAL__.ops_cached.$gwx37_8
}
function gz$gwx37_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_9)return __WXML_GLOBAL__.ops_cached.$gwx37_9
__WXML_GLOBAL__.ops_cached.$gwx37_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'$AF0'])
Z([3,'member-center-main-center-swiper'])
Z([[7],[3,'current']])
Z([3,'30px'])
Z(z[4])
Z([3,'index'])
Z([3,'_'])
Z([[7],[3,'loopArray767']])
Z([3,'$LS__temp2'])
Z([3,'$AF1'])
Z([3,'member-center-main-center-swiper-item'])
Z([[6],[[7],[3,'_']],[3,'_$indexKey']])
Z([3,'this'])
Z([[2,'+'],[1,'member-center-info'],[[2,'?:'],[[2,'!=='],[[7],[3,'index']],[[2,'||'],[[7],[3,'current']],[1,0]]],[1,' not-cur-card'],[1,'']]])
Z([[6],[[7],[3,'_']],[3,'isShowCurLabel']])
Z([[2,'&&'],[[2,'&&'],[[2,'||'],[[6],[[7],[3,'_']],[3,'isCur']],[[2,'&&'],[[2,'==='],[[7],[3,'index']],[1,4]],[[6],[[7],[3,'_']],[3,'isExperiencing']]]],[[7],[3,'auditTime']]],[[2,'>'],[[7],[3,'index']],[1,0]]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'index']],[1,4]],[[6],[[7],[3,'_']],[3,'isExperiencing']]])
Z([[6],[[7],[3,'_']],[3,'$compid__2318']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_9);return __WXML_GLOBAL__.ops_cached.$gwx37_9
}
function gz$gwx37_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_10)return __WXML_GLOBAL__.ops_cached.$gwx37_10
__WXML_GLOBAL__.ops_cached.$gwx37_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'benefit-item-content'])
Z([[7],[3,'isBigTitle']])
Z([[7],[3,'tipList']])
Z([[10],[[7],[3,'anonymousState__temp']]])
Z([3,'renderCurTxt'])
Z([[2,'&&'],[[7],[3,'currentItem']],[[2,'>'],[[6],[[7],[3,'currentItem']],[3,'length']],[1,0]]])
Z([3,'i'])
Z([3,'item'])
Z([[7],[3,'loopArray769']])
Z([3,'$LS__temp5'])
Z([[7],[3,'itemStyle']])
Z([3,'handleRedirect'])
Z([3,'benefit-order-item'])
Z([[6],[[7],[3,'item']],[3,'$original']])
Z([3,'this'])
Z([3,'benefit-order-item-l'])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'isOn']]])
Z([[6],[[7],[3,'item']],[3,'$LS__temp32']])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx37_10);return __WXML_GLOBAL__.ops_cached.$gwx37_10
}
function gz$gwx37_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_11)return __WXML_GLOBAL__.ops_cached.$gwx37_11
__WXML_GLOBAL__.ops_cached.$gwx37_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'+'],[1,'student-member-banner'],[[2,'?:'],[[2,'!'],[[7],[3,'showStdFissionBanner']]],[1,' student-member-banner-nobanner'],[1,'']]])
Z([3,'student-member-banner-card'])
Z([[2,'+'],[1,'time-box '],[[2,'?:'],[[7],[3,'isYoung']],[1,'time-young-box'],[1,'']]])
Z([[2,'&&'],[[7],[3,'carTxtIsRenew']],[[7],[3,'isStudent']]])
Z([[7],[3,'cardTxtIsNotRenew']])
Z([[7],[3,'isExpired']])
Z([[7],[3,'showStdFissionBanner']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_11);return __WXML_GLOBAL__.ops_cached.$gwx37_11
}
function gz$gwx37_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_12)return __WXML_GLOBAL__.ops_cached.$gwx37_12
__WXML_GLOBAL__.ops_cached.$gwx37_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'isLoading']])
Z([3,'$AF0'])
Z([1,true])
Z([3,'student-member'])
Z(z[3])
Z(z[3])
Z([3,'student-member-main'])
Z([[7],[3,'$compid__2346']])
Z([[2,'==='],[[7],[3,'studentMemberType']],[1,2]])
Z([[7],[3,'$compid__2347']])
Z([3,'student-member-mainbox-container'])
Z([[2,'&&'],[[7],[3,'authenticatePack']],[[2,'!=='],[[7],[3,'couponStatus']],[1,2]]])
Z([[7],[3,'$compid__2348']])
Z([[2,'==='],[[7],[3,'stdStatus']],[1,1]])
Z([[7],[3,'$compid__2349']])
Z([[2,'&&'],[[2,'==='],[[7],[3,'stdStatus']],[1,1]],[[2,'>'],[[7],[3,'countDownTime']],[1,0]]])
Z(z[14])
Z([[7],[3,'$compid__2350']])
Z([[7],[3,'$compid__2351']])
Z([[2,'&&'],[[7],[3,'authenticatePack']],[[2,'==='],[[7],[3,'couponStatus']],[1,2]]])
Z([[7],[3,'$compid__2352']])
Z([[2,'!'],[[2,'&&'],[[2,'==='],[[7],[3,'studentMemberType']],[1,2]],[[2,'!'],[[2,'||'],[[7],[3,'youngDaysCloseExpired']],[[7],[3,'youngExpired']]]]]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'studentMemberType']],[1,2]],[[2,'||'],[[7],[3,'youngDaysCloseExpired']],[[7],[3,'youngExpired']]]])
Z([[2,'==='],[[7],[3,'studentMemberType']],[1,1]])
Z([[2,'!'],[[2,'&&'],[[2,'==='],[[7],[3,'stdStatus']],[1,1]],[[2,'>'],[[7],[3,'days']],[1,30]]]])
Z([3,'$AF5'])
Z([[2,'+'],[1,'student-member-bottom '],[[2,'?:'],[[7],[3,'isVR']],[1,'isXRBottom'],[1,'']]])
Z(z[25])
Z([[2,'&&'],[[2,'==='],[[7],[3,'studentMemberType']],[1,1]],[[7],[3,'showWeChatGuidePop']]])
Z([[10],[[7],[3,'anonymousState__temp']]])
Z([3,'renderClosureWeChatGuideModal'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'studentMemberType']],[1,1]],[[7],[3,'couponLimitData']]])
Z([[7],[3,'$compid__2353']])
Z(z[31])
Z([[7],[3,'$compid__2354']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_12);return __WXML_GLOBAL__.ops_cached.$gwx37_12
}
function gz$gwx37_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_13)return __WXML_GLOBAL__.ops_cached.$gwx37_13
__WXML_GLOBAL__.ops_cached.$gwx37_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'anonymousState__temp3']])
Z([[7],[3,'$compid__3079']])
Z([[7],[3,'showBadge']])
Z([3,'$AF1'])
Z([3,'student-wrapper'])
Z([[7],[3,'anonymousState__temp4']])
Z([[7],[3,'$compid__3080']])
Z([3,'onScroll'])
Z([[2,'+'],[1,'member-center-main-scroll '],[[2,'?:'],[[7],[3,'isCenterTab']],[1,'member-hide'],[1,'']]])
Z([1,true])
Z([[7],[3,'scrollIntoView']])
Z([[7],[3,'scrollY']])
Z([3,'member-center-main-center-content'])
Z([[10],[[7],[3,'anonymousState__temp']]])
Z([3,'renderLevelThresholdAnnouncement'])
Z([3,'member-center-main-center'])
Z([[7],[3,'$compid__3081']])
Z([[2,'>'],[[7],[3,'current']],[1,0]])
Z([[10],[[7],[3,'anonymousState__temp2']]])
Z([3,'renderUpgrade'])
Z([3,'i'])
Z([3,'item'])
Z([[7],[3,'loopArray1154']])
Z([3,'$LS__temp9'])
Z([[6],[[7],[3,'item']],[3,'$compid__3078']])
Z([[7],[3,'$compid__3082']])
Z([[7],[3,'$compid__3083']])
Z([[2,'!'],[[7],[3,'isDescribe']]])
Z([[7],[3,'$compid__3084']])
Z([3,'renderUserBox'])
Z(z[20])
Z([[7],[3,'isCurLevelCard']])
Z([[2,'&&'],[[7],[3,'couponList']],[[2,'>'],[[6],[[7],[3,'couponList']],[3,'length']],[1,0]]])
Z(z[21])
Z([3,'v'])
Z([[7],[3,'loopArray1155']])
Z([3,'$LS__temp22'])
Z([[6],[[7],[3,'v']],[3,'desc']])
Z(z[15])
})(__WXML_GLOBAL__.ops_cached.$gwx37_13);return __WXML_GLOBAL__.ops_cached.$gwx37_13
}
function gz$gwx37_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_14)return __WXML_GLOBAL__.ops_cached.$gwx37_14
__WXML_GLOBAL__.ops_cached.$gwx37_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'renderMaterialPrivilegeBtn'])
Z([[7],[3,'$taroCompReady']])
Z([[2,'||'],[[2,'!'],[[7],[3,'data']]],[[2,'!'],[[7],[3,'swiperData']]]])
Z([3,'privilege-container'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'loopArray1156']])
Z([3,'$LS__temp5'])
Z([3,'handleTabClick'])
Z([3,'privilege-header-item'])
Z([[7],[3,'index']])
Z([3,'this'])
Z([[2,'+'],[1,'scroll-'],[[7],[3,'index']]])
Z([[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'data']],[3,'length']],[1,1]]])
Z([3,'privilege-content-wrapper'])
Z([3,'$AF1'])
Z([3,'onSwiperChange'])
Z([3,'privilege-swiper'])
Z([[7],[3,'swiperSelectIndex']])
Z([3,'24px'])
Z(z[19])
Z([1,false])
Z(z[4])
Z(z[5])
Z([[7],[3,'loopArray1157']])
Z([3,'$LS__temp7'])
Z([[6],[[7],[3,'item']],[3,'$compid__3085']])
Z([[7],[3,'current']])
Z(z[4])
Z([3,'p'])
Z([[7],[3,'loopArray1158']])
Z([3,'$LS__temp13'])
Z([3,'privilege-des-view-wrapper'])
Z([[7],[3,'isFirstTab']])
Z([[6],[[6],[[7],[3,'p']],[3,'$original']],[3,'benefitCount']])
Z([[6],[[6],[[7],[3,'p']],[3,'$original']],[3,'balanceDesc']])
Z([[2,'&&'],[[7],[3,'isSendPrivilegeBtn']],[[7],[3,'btnName']]])
Z([[7],[3,'isPrivilegeBtn']])
Z([[10],[[7],[3,'anonymousState__temp3']]])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx37_14);return __WXML_GLOBAL__.ops_cached.$gwx37_14
}
function gz$gwx37_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_15)return __WXML_GLOBAL__.ops_cached.$gwx37_15
__WXML_GLOBAL__.ops_cached.$gwx37_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'visible']])
Z([[7],[3,'$compid__2286']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_15);return __WXML_GLOBAL__.ops_cached.$gwx37_15
}
function gz$gwx37_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_16)return __WXML_GLOBAL__.ops_cached.$gwx37_16
__WXML_GLOBAL__.ops_cached.$gwx37_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'visible']])
Z([[7],[3,'$compid__2285']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_16);return __WXML_GLOBAL__.ops_cached.$gwx37_16
}
function gz$gwx37_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_17)return __WXML_GLOBAL__.ops_cached.$gwx37_17
__WXML_GLOBAL__.ops_cached.$gwx37_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'>'],[[6],[[7],[3,'finishUsers']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx37_17);return __WXML_GLOBAL__.ops_cached.$gwx37_17
}
function gz$gwx37_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_18)return __WXML_GLOBAL__.ops_cached.$gwx37_18
__WXML_GLOBAL__.ops_cached.$gwx37_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_18);return __WXML_GLOBAL__.ops_cached.$gwx37_18
}
function gz$gwx37_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_19)return __WXML_GLOBAL__.ops_cached.$gwx37_19
__WXML_GLOBAL__.ops_cached.$gwx37_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2290']])
Z([[7],[3,'$compid__2291']])
Z([[7],[3,'btnTxt']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_19);return __WXML_GLOBAL__.ops_cached.$gwx37_19
}
function gz$gwx37_20(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_20)return __WXML_GLOBAL__.ops_cached.$gwx37_20
__WXML_GLOBAL__.ops_cached.$gwx37_20=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'user-host'])
Z([3,'main'])
Z([3,'main-center'])
Z([[10],[[7],[3,'anonymousState__temp']]])
Z([3,'renderClosureDealTitle'])
Z([[7],[3,'isShowPoke']])
Z([[7],[3,'isFinish']])
Z([[7],[3,'isShareBtn']])
Z([3,'$AF0'])
Z([[2,'+'],[1,'button'],[[2,'?:'],[[7],[3,'isDisBtn']],[1,' grayButton'],[1,'']]])
Z([3,'share'])
Z([[7],[3,'anonymousState__temp5']])
Z([[7],[3,'isBtnTip']])
Z([3,'$AF1'])
Z([[2,'+'],[1,'button'],[[2,'?:'],[[2,'||'],[[7],[3,'isDisBtn']],[[7],[3,'isSub']]],[1,' grayButton'],[1,'']]])
Z([[7],[3,'anonymousState__temp8']])
Z(z[13])
Z([[2,'==='],[[7],[3,'periodDateType']],[1,1]])
Z([[7],[3,'$compid__2289']])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx37_20);return __WXML_GLOBAL__.ops_cached.$gwx37_20
}
function gz$gwx37_21(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_21)return __WXML_GLOBAL__.ops_cached.$gwx37_21
__WXML_GLOBAL__.ops_cached.$gwx37_21=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'&&'],[[7],[3,'invitedInfo']],[[2,'>'],[[6],[[7],[3,'invitedInfo']],[3,'length']],[1,0]]])
Z([3,'idx'])
Z([3,'invitee'])
Z([[7],[3,'loopArray749']])
Z([3,'$LS__temp2'])
Z([[6],[[7],[3,'invitee']],[3,'isShowDesc']])
Z([[6],[[7],[3,'invitee']],[3,'isTimeStart']])
Z([[6],[[7],[3,'invitee']],[3,'$compid__2287']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_21);return __WXML_GLOBAL__.ops_cached.$gwx37_21
}
function gz$gwx37_22(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_22)return __WXML_GLOBAL__.ops_cached.$gwx37_22
__WXML_GLOBAL__.ops_cached.$gwx37_22=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2288']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_22);return __WXML_GLOBAL__.ops_cached.$gwx37_22
}
function gz$gwx37_23(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_23)return __WXML_GLOBAL__.ops_cached.$gwx37_23
__WXML_GLOBAL__.ops_cached.$gwx37_23=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'&&'],[[2,'&&'],[[2,'||'],[[7],[3,'isNoStores']],[[7],[3,'isLocationInvalid']]],[[7],[3,'location']]],[[2,'!'],[[7],[3,'loading']]]])
Z([[7],[3,'$compid__3031']])
Z([[2,'&&'],[[7],[3,'isActivityEnd']],[[2,'||'],[[7],[3,'is_guest']],[[2,'!'],[[7],[3,'isReceived']]]]])
Z([[7],[3,'$compid__3032']])
Z([[7],[3,'$compid__3033']])
Z([3,'new-user-fission'])
Z([[7],[3,'scrollAble']])
Z([[7],[3,'$compid__3034']])
Z([[10],[[7],[3,'anonymousState__temp']]])
Z([3,'renderClosureClientUser'])
Z([[7],[3,'$compid__3035']])
Z([[7],[3,'$compid__3036']])
Z([3,'renderClosureGiverMsg'])
Z([3,'renderClosureCoupon'])
Z([3,'client-coupon-comp'])
Z([3,'client-coupon-comp-box'])
Z([[7],[3,'showOpacity']])
Z([[7],[3,'mask']])
Z([[6],[[7],[3,'footer']],[3,'linkText']])
Z([3,'renderClosureRecommend'])
Z([3,'renderClosureActRule'])
Z([3,'renderClosureAlertPopContent'])
Z(z[10])
Z([3,'new-user-fission-client'])
Z([[10],[[7],[3,'anonymousState__temp9']]])
Z(z[13])
Z([[10],[[7],[3,'anonymousState__temp10']]])
Z(z[14])
Z([[10],[[7],[3,'anonymousState__temp11']]])
Z(z[20])
Z([[10],[[7],[3,'anonymousState__temp12']]])
Z(z[21])
Z([[7],[3,'$compid__3037']])
Z([[10],[[7],[3,'anonymousState__temp13']]])
Z(z[22])
Z([[7],[3,'$compid__3038']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_23);return __WXML_GLOBAL__.ops_cached.$gwx37_23
}
function gz$gwx37_24(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_24)return __WXML_GLOBAL__.ops_cached.$gwx37_24
__WXML_GLOBAL__.ops_cached.$gwx37_24=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2982']])
Z([[7],[3,'isEndingPage']])
Z([[7],[3,'$compid__2983']])
Z(z[2])
Z([[7],[3,'$compid__2984']])
Z([1,false])
Z([3,'new-user-fission'])
Z([[7],[3,'scrollAble']])
Z([[7],[3,'$compid__2985']])
Z([3,'new-user-fission-front'])
Z([[7],[3,'$compid__2986']])
Z([[7],[3,'$compid__2987']])
Z([[7],[3,'$compid__2988']])
Z([[7],[3,'$compid__2989']])
Z([[7],[3,'$compid__2990']])
Z([[7],[3,'$compid__2991']])
Z([[7],[3,'$compid__2981']])
Z([[7],[3,'$compid__2992']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_24);return __WXML_GLOBAL__.ops_cached.$gwx37_24
}
function gz$gwx37_25(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_25)return __WXML_GLOBAL__.ops_cached.$gwx37_25
__WXML_GLOBAL__.ops_cached.$gwx37_25=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'!'],[[7],[3,'benefitContrastDetail']]])
Z([[7],[3,'$compid__2284']])
Z([[2,'>'],[[6],[[7],[3,'benefitArr']],[3,'length']],[1,1]])
Z([[10],[[7],[3,'anonymousState__temp']]])
Z([3,'renderClosureBenefitView'])
Z([[10],[[7],[3,'anonymousState__temp2']]])
Z(z[5])
Z([3,'renderClosureActivityDataView'])
Z(z[5])
Z([3,'n'])
Z([3,'b'])
Z([[7],[3,'loopArray747']])
Z([3,'$original'])
Z([[6],[[7],[3,'b']],[3,'currentContrast']])
Z([3,'$AF2'])
Z([3,'premium-benefit-change-benefit'])
Z([[6],[[7],[3,'b']],[3,'_$indexKey']])
Z([3,'this'])
Z([[2,'==='],[[7],[3,'n']],[1,1]])
Z([[10],[[6],[[7],[3,'b']],[3,'$LS__temp5']]])
Z(z[8])
Z([3,'$AF3'])
Z(z[16])
Z([[6],[[7],[3,'b']],[3,'_$indexKey2']])
Z(z[18])
Z(z[19])
Z([[10],[[6],[[7],[3,'b']],[3,'$LS__temp7']]])
Z(z[8])
})(__WXML_GLOBAL__.ops_cached.$gwx37_25);return __WXML_GLOBAL__.ops_cached.$gwx37_25
}
function gz$gwx37_26(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_26)return __WXML_GLOBAL__.ops_cached.$gwx37_26
__WXML_GLOBAL__.ops_cached.$gwx37_26=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2283']])
Z([3,'$AF1'])
Z([3,'$AF0'])
Z([3,'premium-benefit'])
Z([3,'$AF2'])
Z([3,'premium-benefit-box'])
Z([1,true])
Z([3,'$AF5'])
Z([3,'premium-benefit-box-main'])
Z([[7],[3,'curIdx']])
Z([3,'n'])
Z([3,'k'])
Z([[7],[3,'loopArray744']])
Z([3,'$LS__temp9'])
Z([3,'adjust-box'])
Z([[2,'==='],[[7],[3,'n']],[1,1]])
Z([[2,'==='],[[7],[3,'curIdx']],[1,1]])
Z([[10],[[6],[[7],[3,'k']],[3,'$LS__temp2']]])
Z([3,'renderClosureActivityBtn'])
Z([[7],[3,'isNoExpireMember']])
Z([[10],[[6],[[7],[3,'k']],[3,'$LS__temp4']]])
Z([3,'renderClosureBtn'])
Z(z[22])
Z(z[19])
})(__WXML_GLOBAL__.ops_cached.$gwx37_26);return __WXML_GLOBAL__.ops_cached.$gwx37_26
}
function gz$gwx37_27(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_27)return __WXML_GLOBAL__.ops_cached.$gwx37_27
__WXML_GLOBAL__.ops_cached.$gwx37_27=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'!'],[[6],[[7],[3,'bottomBtns']],[3,'length']]])
Z([3,'__index0'])
Z([3,'e'])
Z([[7],[3,'loopArray745']])
Z([3,'type'])
Z([3,'$AF0'])
Z([[6],[[7],[3,'e']],[3,'$LS__temp2']])
Z([[6],[[7],[3,'e']],[3,'_$indexKey']])
Z([3,'this'])
Z([[6],[[6],[[7],[3,'e']],[3,'$original']],[3,'price']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_27);return __WXML_GLOBAL__.ops_cached.$gwx37_27
}
function gz$gwx37_28(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_28)return __WXML_GLOBAL__.ops_cached.$gwx37_28
__WXML_GLOBAL__.ops_cached.$gwx37_28=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'showTitle']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_28);return __WXML_GLOBAL__.ops_cached.$gwx37_28
}
function gz$gwx37_29(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_29)return __WXML_GLOBAL__.ops_cached.$gwx37_29
__WXML_GLOBAL__.ops_cached.$gwx37_29=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2282']])
Z([3,'$AF0'])
Z([3,'m-modal'])
Z([[7],[3,'anonymousState__temp']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'coupons']],[[2,'>'],[[6],[[7],[3,'coupons']],[3,'length']],[1,0]]],[[2,'>'],[[6],[[7],[3,'hasImgCoupon']],[3,'length']],[1,0]]])
Z([3,'n'])
Z([3,'item'])
Z([[7],[3,'loopArray742']])
Z([3,'$LS__temp5'])
Z([[6],[[6],[[7],[3,'item']],[3,'$original']],[3,'img']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_29);return __WXML_GLOBAL__.ops_cached.$gwx37_29
}
function gz$gwx37_30(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_30)return __WXML_GLOBAL__.ops_cached.$gwx37_30
__WXML_GLOBAL__.ops_cached.$gwx37_30=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'point-card'])
Z([3,'point-card-front'])
Z([[7],[3,'anonymousState__temp']])
Z([[7],[3,'isOpen']])
Z(z[4])
Z([3,'idx'])
Z([3,'p'])
Z([[7],[3,'loopArray741']])
Z([3,'$LS__temp6'])
Z([[2,'<'],[[7],[3,'idx']],[[7],[3,'fixedPoint']]])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'status']],[1,2]],[[2,'==='],[[7],[3,'progressSt']],[1,0]]],[[7],[3,'isOpen']]])
})(__WXML_GLOBAL__.ops_cached.$gwx37_30);return __WXML_GLOBAL__.ops_cached.$gwx37_30
}
function gz$gwx37_31(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_31)return __WXML_GLOBAL__.ops_cached.$gwx37_31
__WXML_GLOBAL__.ops_cached.$gwx37_31=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_31);return __WXML_GLOBAL__.ops_cached.$gwx37_31
}
function gz$gwx37_32(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_32)return __WXML_GLOBAL__.ops_cached.$gwx37_32
__WXML_GLOBAL__.ops_cached.$gwx37_32=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2993']])
Z([[7],[3,'$compid__2994']])
Z([[7],[3,'loading']])
Z([[7],[3,'$compid__2995']])
Z([[7],[3,'$compid__2996']])
Z([3,'handleScroll'])
Z([3,'p-page'])
Z([1,true])
Z([[10],[[7],[3,'anonymousState__temp']]])
Z([3,'renderPremiumMember'])
Z([[10],[[7],[3,'anonymousState__temp2']]])
Z([3,'renderPrivilege'])
Z([[2,'&&'],[[6],[[7],[3,'notes']],[3,'length']],[[2,'!'],[[7],[3,'isNoExpireMember']]]])
Z([[7],[3,'$compid__2997']])
Z([[10],[[7],[3,'anonymousState__temp3']]])
Z([3,'renderPremiumMemberNavigator'])
Z([[7],[3,'$compid__2998']])
Z([[7],[3,'$compid__2999']])
Z([[7],[3,'$compid__3000']])
Z([[7],[3,'benefitContrastDetail']])
Z([[7],[3,'$compid__3001']])
Z([[7],[3,'paySuccessModal']])
Z([[7],[3,'$compid__3002']])
Z(z[10])
Z([3,'p-premium-detail'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isActivateMember']]],[[6],[[7],[3,'premiumMemberComboList']],[3,'length']]])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'loopArray1140']])
Z([3,'skuId'])
Z([3,'$AF8'])
Z([[6],[[7],[3,'item']],[3,'$LS__temp9']])
Z([[6],[[7],[3,'item']],[3,'_$indexKey']])
Z([3,'this'])
Z([[6],[[6],[[7],[3,'item']],[3,'$original']],[3,'linePrice']])
Z([[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'$original']],[3,'effectiveType']],[1,1]])
Z([[7],[3,'memberDetail']])
Z([[7],[3,'showChangePrivilegeBtn']])
Z(z[38])
Z(z[12])
Z([[2,'!'],[[6],[[7],[3,'privilegeList']],[3,'length']]])
Z(z[27])
Z(z[28])
Z([[7],[3,'loopArray1141']])
Z([3,'id'])
Z([3,'$AF10'])
Z([3,'p-collect-container'])
Z([[6],[[7],[3,'item']],[3,'_$indexKey2']])
Z(z[34])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'$original']],[3,'id']],[[6],[[7],[3,'EPrivilegeType']],[3,'Coupon']]],[[7],[3,'isNoExpireMember']]],[[7],[3,'isWeapp']]])
Z([[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'$original']],[3,'id']],[[6],[[7],[3,'EPrivilegeType']],[3,'CollectCard']]])
Z([[10],[[6],[[7],[3,'item']],[3,'$LS__temp12']]])
Z([3,'renderCollectCard'])
Z(z[53])
Z([[7],[3,'$compid__3003']])
Z(z[16])
})(__WXML_GLOBAL__.ops_cached.$gwx37_32);return __WXML_GLOBAL__.ops_cached.$gwx37_32
}
function gz$gwx37_33(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_33)return __WXML_GLOBAL__.ops_cached.$gwx37_33
__WXML_GLOBAL__.ops_cached.$gwx37_33=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2980']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_33);return __WXML_GLOBAL__.ops_cached.$gwx37_33
}
function gz$gwx37_34(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_34)return __WXML_GLOBAL__.ops_cached.$gwx37_34
__WXML_GLOBAL__.ops_cached.$gwx37_34=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'loading']])
Z([3,'p-record'])
Z([[6],[[7],[3,'record']],[3,'length']])
Z([3,'_anonIdx2'])
Z([3,'item'])
Z([[7],[3,'loopArray1138']])
Z([3,'cardNo'])
Z([3,'p-record-item-title-line'])
Z([[6],[[7],[3,'item']],[3,'isDisable']])
Z([[6],[[6],[[7],[3,'item']],[3,'$original']],[3,'cardAmount']])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx37_34);return __WXML_GLOBAL__.ops_cached.$gwx37_34
}
function gz$gwx37_35(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_35)return __WXML_GLOBAL__.ops_cached.$gwx37_35
__WXML_GLOBAL__.ops_cached.$gwx37_35=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'loading']])
Z([3,'p-record'])
Z([[6],[[7],[3,'record']],[3,'length']])
Z([3,'_anonIdx2'])
Z([3,'item'])
Z([[7],[3,'loopArray1136']])
Z([3,'cardNo'])
Z([3,'p-record-item-title-line'])
Z([[6],[[7],[3,'item']],[3,'isDisable']])
Z([[6],[[6],[[7],[3,'item']],[3,'$original']],[3,'cardAmount']])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx37_35);return __WXML_GLOBAL__.ops_cached.$gwx37_35
}
function gz$gwx37_36(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_36)return __WXML_GLOBAL__.ops_cached.$gwx37_36
__WXML_GLOBAL__.ops_cached.$gwx37_36=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'renderMaterialPrivilegeBtn'])
Z([[7],[3,'$taroCompReady']])
Z([3,'privilege-container'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'loopArray1172']])
Z([3,'$LS__temp4'])
Z([3,'handleTitleOnClick'])
Z([3,'privilege-header-item'])
Z([[7],[3,'index']])
Z([3,'this'])
Z([[2,'+'],[1,'scroll-'],[[7],[3,'index']]])
Z([[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'data']],[3,'length']],[1,1]]])
Z([3,'privilege-content-wrapper'])
Z([[6],[[6],[[7],[3,'cateCard']],[[7],[3,'cardIndex']]],[1,'privilege']])
Z(z[3])
Z([3,'p'])
Z([[7],[3,'loopArray1174']])
Z([3,'$LS__temp14'])
Z([3,'privilege-des-view-wrapper'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'p']],[3,'$original']],[3,'times']],[[2,'!=='],[[6],[[7],[3,'p']],[3,'code']],[1,'1040001']]])
Z([[6],[[7],[3,'p']],[3,'isShowNomalExpLabel']])
Z([[6],[[7],[3,'p']],[3,'$LS__temp41']])
Z([[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'data']],[[7],[3,'titleIndex']]],[3,'id']],[1,'7']],[[2,'==='],[[6],[[6],[[7],[3,'cateCard']],[[7],[3,'cardIndex']]],[1,'code']],[1,'1030001']]])
Z([[2,'&&'],[[7],[3,'showAddMaterialBtn']],[[7],[3,'isSubBtn']]])
Z([[10],[[7],[3,'anonymousState__temp2']]])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx37_36);return __WXML_GLOBAL__.ops_cached.$gwx37_36
}
function gz$gwx37_37(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_37)return __WXML_GLOBAL__.ops_cached.$gwx37_37
__WXML_GLOBAL__.ops_cached.$gwx37_37=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_37);return __WXML_GLOBAL__.ops_cached.$gwx37_37
}
function gz$gwx37_38(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_38)return __WXML_GLOBAL__.ops_cached.$gwx37_38
__WXML_GLOBAL__.ops_cached.$gwx37_38=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2302']])
Z([3,'$AF0'])
Z([3,'auth-react-model'])
Z([3,'$AF1'])
Z([3,'auth-react-model-main'])
Z([[7],[3,'isPackShow']])
Z([[7],[3,'$compid__2303']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_38);return __WXML_GLOBAL__.ops_cached.$gwx37_38
}
function gz$gwx37_39(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_39)return __WXML_GLOBAL__.ops_cached.$gwx37_39
__WXML_GLOBAL__.ops_cached.$gwx37_39=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_39);return __WXML_GLOBAL__.ops_cached.$gwx37_39
}
function gz$gwx37_40(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_40)return __WXML_GLOBAL__.ops_cached.$gwx37_40
__WXML_GLOBAL__.ops_cached.$gwx37_40=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2315']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_40);return __WXML_GLOBAL__.ops_cached.$gwx37_40
}
function gz$gwx37_41(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_41)return __WXML_GLOBAL__.ops_cached.$gwx37_41
__WXML_GLOBAL__.ops_cached.$gwx37_41=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'student-member-main-box'])
Z([[7],[3,'anonymousState__temp']])
Z([3,'student-member-main-box_title'])
Z([[7],[3,'anonymousState__temp2']])
Z([[2,'||'],[[7],[3,'tip']],[[7],[3,'button']]])
Z([[7],[3,'button']])
Z([3,'$AF0'])
Z([3,'button'])
Z([[7],[3,'btnIcon']])
Z([[6],[[7],[3,'studentPackList']],[3,'length']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'loopArray763']])
Z([3,'$LS__temp8'])
Z([3,'$AF1'])
Z([3,'student-member-main-box_content'])
Z([[6],[[7],[3,'item']],[3,'_$indexKey']])
Z([3,'this'])
Z([[6],[[7],[3,'item']],[3,'$LS__temp6']])
Z([[7],[3,'leftHeadTxt']])
Z([[2,'&&'],[[6],[[6],[[7],[3,'item']],[3,'$original']],[3,'stuCouponPack']],[[6],[[6],[[7],[3,'item']],[3,'$original']],[3,'stuCouponPackPic']]])
Z([[7],[3,'label']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_41);return __WXML_GLOBAL__.ops_cached.$gwx37_41
}
function gz$gwx37_42(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_42)return __WXML_GLOBAL__.ops_cached.$gwx37_42
__WXML_GLOBAL__.ops_cached.$gwx37_42=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'isLoading']])
Z([[7],[3,'$compid__3086']])
Z([3,'student-member-wrapper'])
Z([3,'$AF1'])
Z([3,'student-member'])
Z([1,true])
Z([[7],[3,'$compid__3087']])
Z([[7],[3,'$compid__3088']])
Z([3,'student-member-main'])
Z([[2,'==='],[[7],[3,'stdStatus']],[1,1]])
Z([[7],[3,'showStdFissionBanner']])
Z([[7],[3,'showBoast']])
Z([[2,'&&'],[[7],[3,'authenticatePack']],[[2,'!=='],[[7],[3,'couponStatus']],[1,2]]])
Z([[7],[3,'$compid__3089']])
Z(z[10])
Z([[7],[3,'$compid__3090']])
Z([[2,'&&'],[[2,'==='],[[7],[3,'stdStatus']],[1,1]],[[2,'>'],[[7],[3,'countDownTime']],[1,0]]])
Z(z[10])
Z([[7],[3,'$compid__3091']])
Z([[7],[3,'$compid__3092']])
Z([[2,'&&'],[[7],[3,'authenticatePack']],[[2,'==='],[[7],[3,'couponStatus']],[1,2]]])
Z([[7],[3,'$compid__3093']])
Z([[7],[3,'showShareEnrty']])
Z([[7],[3,'showVRBootom']])
Z([3,'$AF7'])
Z([[2,'+'],[1,'student-member-bottom '],[[2,'?:'],[[7],[3,'isVR']],[1,'isXRBottom'],[1,'']]])
Z([[7],[3,'bubbleTxt']])
Z([[7],[3,'showToAuthorizeTip']])
Z([[10],[[7],[3,'anonymousState__temp']]])
Z([3,'renderClosureToAuthorizedToast'])
Z([[2,'!=='],[[7],[3,'stdStatus']],[1,1]])
Z([[2,'==='],[[7],[3,'stdStatus']],[1,0]])
Z([[2,'||'],[[2,'==='],[[7],[3,'stdStatus']],[1,0]],[[2,'==='],[[7],[3,'identityType']],[1,2]]])
Z([[7],[3,'showWeChatGuidePop']])
Z([[10],[[7],[3,'anonymousState__temp2']]])
Z([3,'renderClosureWeChatGuideModal'])
Z([[7],[3,'couponLimitData']])
Z([[7],[3,'$compid__3094']])
Z([[7],[3,'$compid__3095']])
Z(z[6])
Z(z[6])
Z(z[6])
Z([3,'$AF14'])
Z([3,'$AF16'])
Z([3,'$AF15'])
Z(z[6])
Z([[7],[3,'isShowWxStdVerify']])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'is_guest']]],[[2,'==='],[[7],[3,'stdStatus']],[1,1]]],[[2,'>'],[[7],[3,'days']],[1,30]]])
Z([[7],[3,'$compid__3096']])
Z(z[30])
Z(z[36])
Z([[7],[3,'$compid__3097']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_42);return __WXML_GLOBAL__.ops_cached.$gwx37_42
}
function gz$gwx37_43(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_43)return __WXML_GLOBAL__.ops_cached.$gwx37_43
__WXML_GLOBAL__.ops_cached.$gwx37_43=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2971']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_43);return __WXML_GLOBAL__.ops_cached.$gwx37_43
}
function gz$gwx37_44(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_44)return __WXML_GLOBAL__.ops_cached.$gwx37_44
__WXML_GLOBAL__.ops_cached.$gwx37_44=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'$AF0'])
Z([1,false])
Z([3,'student-rule'])
Z([1,true])
Z([[7],[3,'$compid__2972']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_44);return __WXML_GLOBAL__.ops_cached.$gwx37_44
}
function gz$gwx37_45(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_45)return __WXML_GLOBAL__.ops_cached.$gwx37_45
__WXML_GLOBAL__.ops_cached.$gwx37_45=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2300']])
Z([[2,'!'],[[7],[3,'oneBtn']]])
})(__WXML_GLOBAL__.ops_cached.$gwx37_45);return __WXML_GLOBAL__.ops_cached.$gwx37_45
}
function gz$gwx37_46(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_46)return __WXML_GLOBAL__.ops_cached.$gwx37_46
__WXML_GLOBAL__.ops_cached.$gwx37_46=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'&&'],[[7],[3,'assistList']],[[2,'>'],[[6],[[7],[3,'assistList']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx37_46);return __WXML_GLOBAL__.ops_cached.$gwx37_46
}
function gz$gwx37_47(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_47)return __WXML_GLOBAL__.ops_cached.$gwx37_47
__WXML_GLOBAL__.ops_cached.$gwx37_47=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'client-fission'])
Z([[2,'&&'],[[7],[3,'ClientBgAry']],[[2,'>'],[[6],[[7],[3,'ClientBgAry']],[3,'length']],[1,0]]])
Z([[2,'!'],[[7],[3,'is_guest']]])
Z([1,true])
Z(z[4])
Z(z[4])
Z([3,'$AF1'])
Z([3,'$AF3'])
Z([3,'$AF2'])
Z([[7],[3,'isShowWxStdVerify']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_47);return __WXML_GLOBAL__.ops_cached.$gwx37_47
}
function gz$gwx37_48(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_48)return __WXML_GLOBAL__.ops_cached.$gwx37_48
__WXML_GLOBAL__.ops_cached.$gwx37_48=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'host-student-front'])
Z([3,'host-student-front-content'])
Z([[7],[3,'inviterBenefitPic']])
Z([[2,'&&'],[[7],[3,'isActivityEnd']],[1,true]])
Z([3,'$AF0'])
Z([[2,'+'],[1,'std-subscribe-btn '],[[2,'?:'],[[7],[3,'isSub']],[1,'std-subscribe-btn-actived'],[1,'']]])
Z([[2,'!'],[[7],[3,'isSub']]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isActivityEnd']]],[[2,'!'],[[7],[3,'isLimit']]]],[[7],[3,'inviterIdentityUnSuccess']]])
Z([[2,'&&'],[[7],[3,'assistList']],[[2,'>'],[[6],[[7],[3,'assistList']],[3,'length']],[1,0]]])
Z([[7],[3,'$compid__2304']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_48);return __WXML_GLOBAL__.ops_cached.$gwx37_48
}
function gz$gwx37_49(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_49)return __WXML_GLOBAL__.ops_cached.$gwx37_49
__WXML_GLOBAL__.ops_cached.$gwx37_49=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2301']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_49);return __WXML_GLOBAL__.ops_cached.$gwx37_49
}
function gz$gwx37_50(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_50)return __WXML_GLOBAL__.ops_cached.$gwx37_50
__WXML_GLOBAL__.ops_cached.$gwx37_50=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__3069']])
Z([[7],[3,'loading']])
Z([[7],[3,'$compid__3070']])
Z([[2,'||'],[[7],[3,'isGuestActEnd']],[[7],[3,'isActivityNotStart']]])
Z([[10],[[7],[3,'anonymousState__temp']]])
Z([3,'renderClosureActivityEndOrNotStart'])
Z([3,'$AF1'])
Z([1,false])
Z([[2,'+'],[1,'student-fission '],[[2,'?:'],[[7],[3,'isHost']],[1,'host-bg'],[1,'client-bg']]])
Z([1,true])
Z([[2,'==='],[[7],[3,'IpageStatus']],[1,1]])
Z([[7],[3,'$compid__3071']])
Z([[7],[3,'$compid__3072']])
Z([[7],[3,'isXR']])
Z([[2,'!'],[[7],[3,'isActivityEnd']]])
Z([[7],[3,'$compid__3073']])
Z([[2,'!'],[[7],[3,'is_guest']]])
Z([[10],[[7],[3,'anonymousState__temp2']]])
Z([3,'renderClosureClientSuccessModal'])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'is_guest']]],[[2,'!'],[[7],[3,'isActivityEnd']]]],[[2,'!'],[[7],[3,'isActivityNotStart']]]])
Z([[7],[3,'$compid__3074']])
Z([[7],[3,'$compid__3075']])
Z(z[6])
Z([[7],[3,'isActivityEnd']])
Z([[7],[3,'$compid__3076']])
Z(z[19])
Z([[7],[3,'$compid__3077']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_50);return __WXML_GLOBAL__.ops_cached.$gwx37_50
}
function gz$gwx37_51(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_51)return __WXML_GLOBAL__.ops_cached.$gwx37_51
__WXML_GLOBAL__.ops_cached.$gwx37_51=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2297']])
Z([3,'subscribe-modal'])
Z([[7],[3,'anonymousState__temp']])
Z([[7],[3,'desc']])
Z([[7],[3,'imgSrc']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_51);return __WXML_GLOBAL__.ops_cached.$gwx37_51
}
function gz$gwx37_52(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_52)return __WXML_GLOBAL__.ops_cached.$gwx37_52
__WXML_GLOBAL__.ops_cached.$gwx37_52=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2298']])
Z([[7],[3,'activeExpireTime']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_52);return __WXML_GLOBAL__.ops_cached.$gwx37_52
}
function gz$gwx37_53(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_53)return __WXML_GLOBAL__.ops_cached.$gwx37_53
__WXML_GLOBAL__.ops_cached.$gwx37_53=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_53);return __WXML_GLOBAL__.ops_cached.$gwx37_53
}
function gz$gwx37_54(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_54)return __WXML_GLOBAL__.ops_cached.$gwx37_54
__WXML_GLOBAL__.ops_cached.$gwx37_54=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2314']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_54);return __WXML_GLOBAL__.ops_cached.$gwx37_54
}
function gz$gwx37_55(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_55)return __WXML_GLOBAL__.ops_cached.$gwx37_55
__WXML_GLOBAL__.ops_cached.$gwx37_55=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'isReceive']])
Z([3,'$AF0'])
Z([3,'card-swiper'])
Z([[7],[3,'curTab']])
Z([3,'14px'])
Z(z[5])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'loopArray761']])
Z([3,'$LS__temp3'])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx37_55);return __WXML_GLOBAL__.ops_cached.$gwx37_55
}
function gz$gwx37_56(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_56)return __WXML_GLOBAL__.ops_cached.$gwx37_56
__WXML_GLOBAL__.ops_cached.$gwx37_56=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2299']])
Z([[7],[3,'bcardList']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'loopArray754']])
Z([3,'$LS__temp5'])
Z([3,'$AF1'])
Z([[2,'+'],[1,'card-wrap '],[[2,'?:'],[[2,'==='],[[7],[3,'isActiveIndex']],[[7],[3,'index']]],[1,'active-card'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'_$indexKey']])
Z([3,'this'])
Z([[2,'==='],[[7],[3,'isActiveIndex']],[[7],[3,'index']]])
})(__WXML_GLOBAL__.ops_cached.$gwx37_56);return __WXML_GLOBAL__.ops_cached.$gwx37_56
}
function gz$gwx37_57(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_57)return __WXML_GLOBAL__.ops_cached.$gwx37_57
__WXML_GLOBAL__.ops_cached.$gwx37_57=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'give-record-page'])
Z([[2,'!'],[[7],[3,'len']]])
Z([[7],[3,'len']])
Z([3,'i'])
Z([3,'record'])
Z([[7],[3,'loopArray1150']])
Z([3,'cardNo'])
Z([3,'give-item-box'])
Z([[6],[[7],[3,'record']],[3,'isExp']])
Z([[6],[[7],[3,'record']],[3,'isBtn']])
Z([[7],[3,'$compid__3039']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_57);return __WXML_GLOBAL__.ops_cached.$gwx37_57
}
function gz$gwx37_58(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_58)return __WXML_GLOBAL__.ops_cached.$gwx37_58
__WXML_GLOBAL__.ops_cached.$gwx37_58=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'content'])
Z([[2,'!'],[[7],[3,'sender']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'sender']],[[7],[3,'infoConf']]],[[6],[[7],[3,'infoConf']],[3,'txt']]])
Z([3,'n'])
Z([3,'v'])
Z([[7],[3,'loopArray758']])
Z([3,'$LS__temp2'])
Z([[2,'&&'],[[7],[3,'sender']],[[2,'==='],[[7],[3,'n']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx37_58);return __WXML_GLOBAL__.ops_cached.$gwx37_58
}
function gz$gwx37_59(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_59)return __WXML_GLOBAL__.ops_cached.$gwx37_59
__WXML_GLOBAL__.ops_cached.$gwx37_59=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'index'])
Z([3,'data'])
Z([[7],[3,'loopArray762']])
Z([3,'$LS__temp2'])
Z([3,'$AF0'])
Z([[6],[[7],[3,'data']],[3,'activeCls']])
Z([[6],[[7],[3,'data']],[3,'_$indexKey']])
Z([3,'this'])
Z([[6],[[6],[[7],[3,'data']],[3,'$original']],[3,'cardCountCanGive']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_59);return __WXML_GLOBAL__.ops_cached.$gwx37_59
}
function gz$gwx37_60(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_60)return __WXML_GLOBAL__.ops_cached.$gwx37_60
__WXML_GLOBAL__.ops_cached.$gwx37_60=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_60);return __WXML_GLOBAL__.ops_cached.$gwx37_60
}
function gz$gwx37_61(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_61)return __WXML_GLOBAL__.ops_cached.$gwx37_61
__WXML_GLOBAL__.ops_cached.$gwx37_61=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__3004']])
Z([3,'vip'])
Z([1,false])
Z([3,'vip-scroll'])
Z([1,true])
Z([[10],[[7],[3,'anonymousState__temp']]])
Z([3,'renderHeader'])
Z([3,'vip-scroll-fg'])
Z([[7],[3,'isReceiveArg']])
Z([[7],[3,'$compid__3005']])
Z([[7],[3,'$compid__3006']])
Z([[7],[3,'$compid__3007']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'bcardName']],[[7],[3,'cardCountGiving']]],[[2,'!'],[[7],[3,'isReceiveArg']]]])
Z([[7],[3,'$compid__3008']])
Z([[7],[3,'$compid__3009']])
Z([[7],[3,'$compid__3010']])
Z([[7],[3,'$compid__3011']])
Z([[7],[3,'$compid__3012']])
Z([[7],[3,'$compid__3013']])
Z([[7],[3,'$compid__3014']])
Z([[7],[3,'$compid__3015']])
Z(z[7])
Z([[7],[3,'$compid__3016']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_61);return __WXML_GLOBAL__.ops_cached.$gwx37_61
}
function gz$gwx37_62(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_62)return __WXML_GLOBAL__.ops_cached.$gwx37_62
__WXML_GLOBAL__.ops_cached.$gwx37_62=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'n'])
Z([3,'v'])
Z([[7],[3,'loopArray759']])
Z([3,'$LS__temp2'])
Z([[6],[[7],[3,'v']],[3,'$original']])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'n']],[1,1]],[[2,'==='],[[7],[3,'n']],[1,2]]],[[2,'==='],[[7],[3,'n']],[1,4]]],[[2,'==='],[[7],[3,'n']],[1,5]]])
})(__WXML_GLOBAL__.ops_cached.$gwx37_62);return __WXML_GLOBAL__.ops_cached.$gwx37_62
}
function gz$gwx37_63(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_63)return __WXML_GLOBAL__.ops_cached.$gwx37_63
__WXML_GLOBAL__.ops_cached.$gwx37_63=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'!'],[[7],[3,'isGiverExp']]])
})(__WXML_GLOBAL__.ops_cached.$gwx37_63);return __WXML_GLOBAL__.ops_cached.$gwx37_63
}
function gz$gwx37_64(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_64)return __WXML_GLOBAL__.ops_cached.$gwx37_64
__WXML_GLOBAL__.ops_cached.$gwx37_64=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'isLoading']])
Z([3,'young-member'])
Z([1,true])
Z([[7],[3,'$compid__2973']])
Z([[2,'&&'],[[7],[3,'pageItems']],[[2,'>'],[[6],[[7],[3,'pageItems']],[3,'length']],[1,0]]])
Z([3,'i'])
Z([3,'v'])
Z([[7],[3,'loopArray1132']])
Z([3,'$LS__temp3'])
Z([[6],[[7],[3,'v']],[3,'$LS__temp9']])
Z([[7],[3,'$compid__2974']])
Z([3,'$AF1'])
Z([3,'young-member-stop-modal'])
Z([3,'$AF3'])
Z([3,'young-close-btn'])
Z([[7],[3,'$compid__2975']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_64);return __WXML_GLOBAL__.ops_cached.$gwx37_64
}
function gz$gwx37_65(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_65)return __WXML_GLOBAL__.ops_cached.$gwx37_65
__WXML_GLOBAL__.ops_cached.$gwx37_65=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2976']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_65);return __WXML_GLOBAL__.ops_cached.$gwx37_65
}
__WXML_GLOBAL__.ops_set.$gwx37=z;
__WXML_GLOBAL__.ops_init.$gwx37=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/new_member/login_wrapper_v2/index.wxml','./pages/new_member/login_wrapper_v2/login_bind_phone.wxml','./pages/new_member/login_wrapper_v2/login_phone_smscode.wxml','./pages/new_member/login_wrapper_v2/unbind_box.wxml','./pages/new_member/member_center/_member_center/CardProgress/CardProgress.wxml','./pages/new_member/member_center/_member_center/ExtraPrograssPlanet/ExtraPrograssPlanet.wxml','./pages/new_member/member_center/_member_center/LevelDescModal/index.wxml','./pages/new_member/member_center/_member_center/MemberCenterNavbar/MemberCenterNavbar.wxml','./pages/new_member/member_center/_member_center/SwiperCard/SwiperCard.wxml','./pages/new_member/member_center/_member_center/benefit_item/benefit_item.wxml','./pages/new_member/member_center/_member_center/student_member/card/Card.wxml','./pages/new_member/member_center/_member_center/student_member/index.wxml','./pages/new_member/member_center/member_center.wxml','./pages/new_member/new_privilege/index.wxml','./pages/new_member/new_user_fission/_new_user_fission/AlertModal/index.wxml','./pages/new_member/new_user_fission/_new_user_fission/AlertPop/index.wxml','./pages/new_member/new_user_fission/_new_user_fission/CompleteFrd/index.wxml','./pages/new_member/new_user_fission/_new_user_fission/Countdownbox/index.wxml','./pages/new_member/new_user_fission/_new_user_fission/DefaultPage/index.wxml','./pages/new_member/new_user_fission/_new_user_fission/HostUser/index.wxml','./pages/new_member/new_user_fission/_new_user_fission/InvitedFrdList/index.wxml','./pages/new_member/new_user_fission/_new_user_fission/NewUserFissionRule/index.wxml','./pages/new_member/new_user_fission/clientPage.wxml','./pages/new_member/new_user_fission/index.wxml','./pages/new_member/premium-member/_premium-member/BenefitChangeModal/index.wxml','./pages/new_member/premium-member/_premium-member/BenefitModal/index.wxml','./pages/new_member/premium-member/_premium-member/BottomBar/index.wxml','./pages/new_member/premium-member/_premium-member/Notice/index.wxml','./pages/new_member/premium-member/_premium-member/PaySuccessModal/index.wxml','./pages/new_member/premium-member/_premium-member/collect_card/index.wxml','./pages/new_member/premium-member/_premium-member/title_bar/index.wxml','./pages/new_member/premium-member/index.wxml','./pages/new_member/premium-member/purchase_notes/index.wxml','./pages/new_member/premium-member/record/index.wxml','./pages/new_member/premium-member/recordV2/index.wxml','./pages/new_member/privilege/index.wxml','./pages/new_member/student_member/StdText.wxml','./pages/new_member/student_member/_student_member/AuthReactModel/AuthReactModel.wxml','./pages/new_member/student_member/_student_member/Countdownbox/index.wxml','./pages/new_member/student_member/_student_member/CouponLimitModal/CouponLimitModal.wxml','./pages/new_member/student_member/_student_member/MainBox/MainBox.wxml','./pages/new_member/student_member/index.wxml','./pages/new_member/student_member/studentAuthGuide.wxml','./pages/new_member/student_member/studentRule.wxml','./pages/new_member/student_member/student_fission/_student_fission/AlertModal/index.wxml','./pages/new_member/student_member/student_fission/_student_fission/AssistCom/index.wxml','./pages/new_member/student_member/student_fission/_student_fission/ClientStudent/index.wxml','./pages/new_member/student_member/student_fission/_student_fission/HostStudent/index.wxml','./pages/new_member/student_member/student_fission/_student_fission/ShareModal/index.wxml','./pages/new_member/student_member/student_fission/index.wxml','./pages/new_member/subscribe_modal/index.wxml','./pages/new_member/vip_experience/ActiveSuccessModal/index.wxml','./pages/new_member/vip_experience/SendingFloat/SendingFloat.wxml','./pages/new_member/vip_experience/ShareModal/index.wxml','./pages/new_member/vip_experience/card/card.wxml','./pages/new_member/vip_experience/card_select_modal/index.wxml','./pages/new_member/vip_experience/give_record/index.wxml','./pages/new_member/vip_experience/rule_intro/rule_intro.wxml','./pages/new_member/vip_experience/tab/index.wxml','./pages/new_member/vip_experience/vip_bottom/vip_bottom.wxml','./pages/new_member/vip_experience/vip_experience.wxml','./pages/new_member/vip_experience/vip_info/vip_info.wxml','./pages/new_member/vip_experience/vip_user/vip_user.wxml','./pages/new_member/young_member/index.wxml','./pages/new_member/young_member/rules/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx37_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
var oD=_n('slot')
_(xC,oD)
var fE=_n('maintain')
_rz(z,fE,'compid',1,e,s,gg)
_(xC,fE)
var cF=_n('ht-modal')
_rz(z,cF,'compid',2,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,3,e,s,gg)){hG.wxVkey=1
var oH=_v()
_(hG,oH)
if(_oz(z,4,e,s,gg)){oH.wxVkey=1
var cI=_n('login-phone-sms-code')
_rz(z,cI,'compid',5,e,s,gg)
_(oH,cI)
}
else{oH.wxVkey=2
var oJ=_n('login-bind-phone')
_rz(z,oJ,'compid',6,e,s,gg)
_(oH,oJ)
}
oH.wxXCkey=1
oH.wxXCkey=3
oH.wxXCkey=3
}
hG.wxXCkey=1
hG.wxXCkey=3
_(xC,cF)
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["renderClosureSmsCodeModal"]=function(e,s,r,gg){
var z=gz$gwx37_2()
var b=x[1]+':renderClosureSmsCodeModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/new_member/login_wrapper_v2/login_bind_phone.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_n('ht-modal')
_rz(z,oB,'compid',16,e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["renderClosureAlipayConflictModal"]=function(e,s,r,gg){
var z=gz$gwx37_2()
var b=x[1]+':renderClosureAlipayConflictModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/new_member/login_wrapper_v2/login_bind_phone.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_n('ht-modal')
_rz(z,oB,'compid',18,e,s,gg)
var xC=_n('service-content')
_rz(z,xC,'compid',19,e,s,gg)
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx37_2()
var aL=_v()
_(r,aL)
if(_oz(z,0,e,s,gg)){aL.wxVkey=1
var tM=_n('view')
_rz(z,tM,'class',1,e,s,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,2,e,s,gg)){eN.wxVkey=1
}
var oR=_n('protocol-tip')
_rz(z,oR,'compid',3,e,s,gg)
_(tM,oR)
var fS=_mz(z,'view',['bindtap',4,'class',1],[],e,s,gg)
var cT=_v()
_(fS,cT)
if(_oz(z,6,e,s,gg)){cT.wxVkey=1
}
cT.wxXCkey=1
_(tM,fS)
var bO=_v()
_(tM,bO)
if(_oz(z,7,e,s,gg)){bO.wxVkey=1
var hU=_n('unbind-box')
_rz(z,hU,'compid',8,e,s,gg)
_(bO,hU)
}
var oP=_v()
_(tM,oP)
if(_oz(z,9,e,s,gg)){oP.wxVkey=1
var oV=_v()
_(oP,oV)
var cW=_oz(z,11,e,s,gg)
var oX=_gd(x[1],cW,e_,d_)
if(oX){
var lY=_1z(z,10,e,s,gg) || {}
var cur_globalf=gg.f
oV.wxXCkey=3
oX(lY,lY,oV,gg)
gg.f=cur_globalf
}
else _w(cW,x[1],1,1091)
}
var xQ=_v()
_(tM,xQ)
if(_oz(z,12,e,s,gg)){xQ.wxVkey=1
var aZ=_v()
_(xQ,aZ)
var t1=_oz(z,14,e,s,gg)
var e2=_gd(x[1],t1,e_,d_)
if(e2){
var b3=_1z(z,13,e,s,gg) || {}
var cur_globalf=gg.f
aZ.wxXCkey=3
e2(b3,b3,aZ,gg)
gg.f=cur_globalf
}
else _w(t1,x[1],1,1229)
}
eN.wxXCkey=1
bO.wxXCkey=1
bO.wxXCkey=3
oP.wxXCkey=1
xQ.wxXCkey=1
_(aL,tM)
}
aL.wxXCkey=1
aL.wxXCkey=3
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
d_[x[2]]["renderClosureTip"]=function(e,s,r,gg){
var z=gz$gwx37_3()
var b=x[2]+':renderClosureTip'
r.wxVkey=b
gg.f=$gdc(f_["./pages/new_member/login_wrapper_v2/login_phone_smscode.wxml"],"",1)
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
d_[x[2]]["renderClosureAlipayConflictModal"]=function(e,s,r,gg){
var z=gz$gwx37_3()
var b=x[2]+':renderClosureAlipayConflictModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/new_member/login_wrapper_v2/login_phone_smscode.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_n('ht-modal')
_rz(z,oB,'compid',16,e,s,gg)
var xC=_n('service-content')
_rz(z,xC,'compid',17,e,s,gg)
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx37_3()
var x5=_v()
_(r,x5)
if(_oz(z,0,e,s,gg)){x5.wxVkey=1
var o6=_n('view')
_rz(z,o6,'class',1,e,s,gg)
var f7=_v()
_(o6,f7)
if(_oz(z,2,e,s,gg)){f7.wxVkey=1
}
var c8=_v()
_(o6,c8)
if(_oz(z,3,e,s,gg)){c8.wxVkey=1
var lCB=_v()
_(c8,lCB)
var aDB=_oz(z,5,e,s,gg)
var tEB=_gd(x[2],aDB,e_,d_)
if(tEB){
var eFB=_1z(z,4,e,s,gg) || {}
var cur_globalf=gg.f
lCB.wxXCkey=3
tEB(eFB,eFB,lCB,gg)
gg.f=cur_globalf
}
else _w(aDB,x[2],1,391)
}
var h9=_v()
_(o6,h9)
if(_oz(z,6,e,s,gg)){h9.wxVkey=1
}
var o0=_v()
_(o6,o0)
if(_oz(z,7,e,s,gg)){o0.wxVkey=1
var bGB=_n('protocol-tip')
_rz(z,bGB,'compid',8,e,s,gg)
_(o0,bGB)
}
var cAB=_v()
_(o6,cAB)
if(_oz(z,9,e,s,gg)){cAB.wxVkey=1
var oHB=_n('unbind-box')
_rz(z,oHB,'compid',10,e,s,gg)
_(cAB,oHB)
}
var oBB=_v()
_(o6,oBB)
if(_oz(z,11,e,s,gg)){oBB.wxVkey=1
var xIB=_v()
_(oBB,xIB)
var oJB=_oz(z,13,e,s,gg)
var fKB=_gd(x[2],oJB,e_,d_)
if(fKB){
var cLB=_1z(z,12,e,s,gg) || {}
var cur_globalf=gg.f
xIB.wxXCkey=3
fKB(cLB,cLB,xIB,gg)
gg.f=cur_globalf
}
else _w(oJB,x[2],1,2330)
}
f7.wxXCkey=1
c8.wxXCkey=1
h9.wxXCkey=1
o0.wxXCkey=1
o0.wxXCkey=3
cAB.wxXCkey=1
cAB.wxXCkey=3
oBB.wxXCkey=1
_(x5,o6)
}
x5.wxXCkey=1
x5.wxXCkey=3
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx37_4()
var oNB=_v()
_(r,oNB)
if(_oz(z,0,e,s,gg)){oNB.wxVkey=1
var cOB=_n('service-content')
_rz(z,cOB,'compid',1,e,s,gg)
_(oNB,cOB)
}
oNB.wxXCkey=1
oNB.wxXCkey=3
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
d_[x[4]]["renderGantan"]=function(e,s,r,gg){
var z=gz$gwx37_5()
var b=x[4]+':renderGantan'
r.wxVkey=b
gg.f=$gdc(f_["./pages/new_member/member_center/_member_center/CardProgress/CardProgress.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m4=function(e,s,r,gg){
var z=gz$gwx37_5()
var lQB=_v()
_(r,lQB)
if(_oz(z,0,e,s,gg)){lQB.wxVkey=1
var aRB=_n('view')
_rz(z,aRB,'class',1,e,s,gg)
var tSB=_v()
_(aRB,tSB)
if(_oz(z,2,e,s,gg)){tSB.wxVkey=1
var oVB=_v()
_(tSB,oVB)
if(_oz(z,3,e,s,gg)){oVB.wxVkey=1
var xWB=_v()
_(oVB,xWB)
var oXB=_oz(z,5,e,s,gg)
var fYB=_gd(x[4],oXB,e_,d_)
if(fYB){
var cZB=_1z(z,4,e,s,gg) || {}
var cur_globalf=gg.f
xWB.wxXCkey=3
fYB(cZB,cZB,xWB,gg)
gg.f=cur_globalf
}
else _w(oXB,x[4],1,267)
}
oVB.wxXCkey=1
}
var eTB=_v()
_(aRB,eTB)
if(_oz(z,6,e,s,gg)){eTB.wxVkey=1
var h1B=_v()
_(eTB,h1B)
if(_oz(z,7,e,s,gg)){h1B.wxVkey=1
}
h1B.wxXCkey=1
}
var bUB=_v()
_(aRB,bUB)
if(_oz(z,8,e,s,gg)){bUB.wxVkey=1
var o2B=_v()
_(bUB,o2B)
if(_oz(z,9,e,s,gg)){o2B.wxVkey=1
var c3B=_v()
_(o2B,c3B)
var o4B=_oz(z,11,e,s,gg)
var l5B=_gd(x[4],o4B,e_,d_)
if(l5B){
var a6B=_1z(z,10,e,s,gg) || {}
var cur_globalf=gg.f
c3B.wxXCkey=3
l5B(a6B,a6B,c3B,gg)
gg.f=cur_globalf
}
else _w(o4B,x[4],1,1166)
}
else{o2B.wxVkey=2
}
o2B.wxXCkey=1
}
tSB.wxXCkey=1
eTB.wxXCkey=1
bUB.wxXCkey=1
_(lQB,aRB)
}
lQB.wxXCkey=1
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
d_[x[5]]["renderProgress"]=function(e,s,r,gg){
var z=gz$gwx37_6()
var b=x[5]+':renderProgress'
r.wxVkey=b
gg.f=$gdc(f_["./pages/new_member/member_center/_member_center/ExtraPrograssPlanet/ExtraPrograssPlanet.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m5=function(e,s,r,gg){
var z=gz$gwx37_6()
var e8B=_v()
_(r,e8B)
if(_oz(z,0,e,s,gg)){e8B.wxVkey=1
var b9B=_v()
_(e8B,b9B)
if(_oz(z,1,e,s,gg)){b9B.wxVkey=1
var o0B=_mz(z,'view',['catchtap',2,'class',1],[],e,s,gg)
var xAC=_v()
_(o0B,xAC)
var oBC=function(cDC,fCC,hEC,gg){
var cGC=_v()
_(hEC,cGC)
if(_oz(z,7,cDC,fCC,gg)){cGC.wxVkey=1
var oHC=_v()
_(cGC,oHC)
if(_oz(z,8,cDC,fCC,gg)){oHC.wxVkey=1
var lIC=_v()
_(oHC,lIC)
var aJC=_oz(z,10,cDC,fCC,gg)
var tKC=_gd(x[5],aJC,e_,d_)
if(tKC){
var eLC=_1z(z,9,cDC,fCC,gg) || {}
var cur_globalf=gg.f
lIC.wxXCkey=3
tKC(eLC,eLC,lIC,gg)
gg.f=cur_globalf
}
else _w(aJC,x[5],1,365)
}
else{oHC.wxVkey=2
}
oHC.wxXCkey=1
}
cGC.wxXCkey=1
return hEC
}
xAC.wxXCkey=2
_2z(z,6,oBC,e,s,gg,xAC,'item','n','')
_(b9B,o0B)
}
b9B.wxXCkey=1
}
e8B.wxXCkey=1
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx37_7()
var oNC=_v()
_(r,oNC)
if(_oz(z,0,e,s,gg)){oNC.wxVkey=1
var xOC=_n('content-sheet')
_rz(z,xOC,'compid',1,e,s,gg)
var oPC=_mz(z,'view',['catchtouchmove',2,'class',1],[],e,s,gg)
var fQC=_v()
_(oPC,fQC)
if(_oz(z,4,e,s,gg)){fQC.wxVkey=1
}
else{fQC.wxVkey=2
var cRC=_v()
_(fQC,cRC)
if(_oz(z,5,e,s,gg)){cRC.wxVkey=1
}
var oTC=_n('slot')
_(fQC,oTC)
var hSC=_v()
_(fQC,hSC)
if(_oz(z,6,e,s,gg)){hSC.wxVkey=1
}
cRC.wxXCkey=1
hSC.wxXCkey=1
}
fQC.wxXCkey=1
var cUC=_mz(z,'view',['bindtap',7,'class',1],[],e,s,gg)
var oVC=_n('icon-image')
_rz(z,oVC,'compid',9,e,s,gg)
_(cUC,oVC)
_(oPC,cUC)
_(xOC,oPC)
_(oNC,xOC)
}
oNC.wxXCkey=1
oNC.wxXCkey=3
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx37_8()
var aXC=_v()
_(r,aXC)
if(_oz(z,0,e,s,gg)){aXC.wxVkey=1
}
aXC.wxXCkey=1
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx37_9()
var eZC=_v()
_(r,eZC)
if(_oz(z,0,e,s,gg)){eZC.wxVkey=1
var b1C=_mz(z,'swiper',['bindchange',1,'class',1,'current',2,'nextMargin',3,'previousMargin',4],[],e,s,gg)
var o2C=_v()
_(b1C,o2C)
var x3C=function(f5C,o4C,c6C,gg){
var o8C=_mz(z,'view',['bindtap',10,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3],[],f5C,o4C,gg)
var c9C=_n('view')
_rz(z,c9C,'class',14,f5C,o4C,gg)
var o0C=_v()
_(c9C,o0C)
if(_oz(z,15,f5C,o4C,gg)){o0C.wxVkey=1
}
var lAD=_v()
_(c9C,lAD)
if(_oz(z,16,f5C,o4C,gg)){lAD.wxVkey=1
var aBD=_v()
_(lAD,aBD)
if(_oz(z,17,f5C,o4C,gg)){aBD.wxVkey=1
}
aBD.wxXCkey=1
}
var tCD=_n('card-progress')
_rz(z,tCD,'compid',18,f5C,o4C,gg)
_(c9C,tCD)
o0C.wxXCkey=1
lAD.wxXCkey=1
_(o8C,c9C)
_(c6C,o8C)
return c6C
}
o2C.wxXCkey=4
_2z(z,8,x3C,e,s,gg,o2C,'_','index','$LS__temp2')
_(eZC,b1C)
}
eZC.wxXCkey=1
eZC.wxXCkey=3
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
d_[x[9]]["renderCurTxt"]=function(e,s,r,gg){
var z=gz$gwx37_10()
var b=x[9]+':renderCurTxt'
r.wxVkey=b
gg.f=$gdc(f_["./pages/new_member/member_center/_member_center/benefit_item/benefit_item.wxml"],"",1)
if(p_[b]){_wl(b,x[9]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m9=function(e,s,r,gg){
var z=gz$gwx37_10()
var bED=_v()
_(r,bED)
if(_oz(z,0,e,s,gg)){bED.wxVkey=1
var oFD=_n('view')
_rz(z,oFD,'class',1,e,s,gg)
var xGD=_v()
_(oFD,xGD)
if(_oz(z,2,e,s,gg)){xGD.wxVkey=1
var fID=_v()
_(xGD,fID)
if(_oz(z,3,e,s,gg)){fID.wxVkey=1
var cJD=_v()
_(fID,cJD)
var hKD=_oz(z,5,e,s,gg)
var oLD=_gd(x[9],hKD,e_,d_)
if(oLD){
var cMD=_1z(z,4,e,s,gg) || {}
var cur_globalf=gg.f
cJD.wxXCkey=3
oLD(cMD,cMD,cJD,gg)
gg.f=cur_globalf
}
else _w(hKD,x[9],1,217)
}
fID.wxXCkey=1
}
var oHD=_v()
_(oFD,oHD)
if(_oz(z,6,e,s,gg)){oHD.wxVkey=1
var oND=_v()
_(oHD,oND)
var lOD=function(tQD,aPD,eRD,gg){
var oTD=_v()
_(eRD,oTD)
if(_oz(z,11,tQD,aPD,gg)){oTD.wxVkey=1
var xUD=_mz(z,'view',['bindtap',12,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3],[],tQD,aPD,gg)
var oVD=_n('view')
_rz(z,oVD,'class',16,tQD,aPD,gg)
var fWD=_v()
_(oVD,fWD)
if(_oz(z,17,tQD,aPD,gg)){fWD.wxVkey=1
}
var cXD=_v()
_(oVD,cXD)
if(_oz(z,18,tQD,aPD,gg)){cXD.wxVkey=1
}
fWD.wxXCkey=1
cXD.wxXCkey=1
_(xUD,oVD)
_(oTD,xUD)
}
else{oTD.wxVkey=2
}
oTD.wxXCkey=1
return eRD
}
oND.wxXCkey=2
_2z(z,9,lOD,e,s,gg,oND,'item','i','$LS__temp5')
}
xGD.wxXCkey=1
oHD.wxXCkey=1
_(bED,oFD)
}
bED.wxXCkey=1
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx37_11()
var oZD=_v()
_(r,oZD)
if(_oz(z,0,e,s,gg)){oZD.wxVkey=1
var c1D=_n('view')
_rz(z,c1D,'class',1,e,s,gg)
var l3D=_n('view')
_rz(z,l3D,'class',2,e,s,gg)
var t5D=_n('view')
_rz(z,t5D,'class',3,e,s,gg)
var e6D=_v()
_(t5D,e6D)
if(_oz(z,4,e,s,gg)){e6D.wxVkey=1
}
var b7D=_v()
_(t5D,b7D)
if(_oz(z,5,e,s,gg)){b7D.wxVkey=1
}
e6D.wxXCkey=1
b7D.wxXCkey=1
_(l3D,t5D)
var a4D=_v()
_(l3D,a4D)
if(_oz(z,6,e,s,gg)){a4D.wxVkey=1
}
a4D.wxXCkey=1
_(c1D,l3D)
var o2D=_v()
_(c1D,o2D)
if(_oz(z,7,e,s,gg)){o2D.wxVkey=1
}
o2D.wxXCkey=1
_(oZD,c1D)
}
oZD.wxXCkey=1
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
d_[x[11]]["renderClosureWeChatGuideModal"]=function(e,s,r,gg){
var z=gz$gwx37_12()
var b=x[11]+':renderClosureWeChatGuideModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/new_member/member_center/_member_center/student_member/index.wxml"],"",1)
if(p_[b]){_wl(b,x[11]);return}
p_[b]=true
try{
var oB=_n('ht-modal')
_rz(z,oB,'compid',35,e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m11=function(e,s,r,gg){
var z=gz$gwx37_12()
var x9D=_v()
_(r,x9D)
if(_oz(z,0,e,s,gg)){x9D.wxVkey=1
var o0D=_v()
_(x9D,o0D)
if(_oz(z,1,e,s,gg)){o0D.wxVkey=1
}
else{o0D.wxVkey=2
var cBE=_mz(z,'scroll-view',['bindscroll',2,'bounces',1,'class',2,'enhanced',3,'scrollY',4],[],e,s,gg)
var lGE=_n('view')
_rz(z,lGE,'class',7,e,s,gg)
var aHE=_n('card')
_rz(z,aHE,'compid',8,e,s,gg)
_(lGE,aHE)
var tIE=_v()
_(lGE,tIE)
if(_oz(z,9,e,s,gg)){tIE.wxVkey=1
var eJE=_n('main-box')
_rz(z,eJE,'compid',10,e,s,gg)
_(tIE,eJE)
}
else{tIE.wxVkey=2
var bKE=_n('view')
_rz(z,bKE,'class',11,e,s,gg)
var oLE=_v()
_(bKE,oLE)
if(_oz(z,12,e,s,gg)){oLE.wxVkey=1
var oNE=_n('main-box')
_rz(z,oNE,'compid',13,e,s,gg)
var fOE=_v()
_(oNE,fOE)
if(_oz(z,14,e,s,gg)){fOE.wxVkey=1
var oRE=_n('countdownbox')
_rz(z,oRE,'compid',15,e,s,gg)
_(fOE,oRE)
}
var cPE=_v()
_(oNE,cPE)
if(_oz(z,16,e,s,gg)){cPE.wxVkey=1
}
var hQE=_v()
_(oNE,hQE)
if(_oz(z,17,e,s,gg)){hQE.wxVkey=1
}
fOE.wxXCkey=1
fOE.wxXCkey=3
cPE.wxXCkey=1
hQE.wxXCkey=1
_(oLE,oNE)
}
var cSE=_n('main-box')
_rz(z,cSE,'compid',18,e,s,gg)
_(bKE,cSE)
var oTE=_n('main-box')
_rz(z,oTE,'compid',19,e,s,gg)
_(bKE,oTE)
var xME=_v()
_(bKE,xME)
if(_oz(z,20,e,s,gg)){xME.wxVkey=1
var lUE=_n('main-box')
_rz(z,lUE,'compid',21,e,s,gg)
_(xME,lUE)
}
oLE.wxXCkey=1
oLE.wxXCkey=3
xME.wxXCkey=1
xME.wxXCkey=3
_(tIE,bKE)
}
tIE.wxXCkey=1
tIE.wxXCkey=3
tIE.wxXCkey=3
_(cBE,lGE)
var hCE=_v()
_(cBE,hCE)
if(_oz(z,22,e,s,gg)){hCE.wxVkey=1
}
var oDE=_v()
_(cBE,oDE)
if(_oz(z,23,e,s,gg)){oDE.wxVkey=1
}
var cEE=_v()
_(cBE,cEE)
if(_oz(z,24,e,s,gg)){cEE.wxVkey=1
var aVE=_v()
_(cEE,aVE)
if(_oz(z,25,e,s,gg)){aVE.wxVkey=1
var tWE=_mz(z,'view',['bindtap',26,'class',1],[],e,s,gg)
var eXE=_v()
_(tWE,eXE)
if(_oz(z,28,e,s,gg)){eXE.wxVkey=1
}
eXE.wxXCkey=1
_(aVE,tWE)
}
aVE.wxXCkey=1
}
var oFE=_v()
_(cBE,oFE)
if(_oz(z,29,e,s,gg)){oFE.wxVkey=1
var bYE=_v()
_(oFE,bYE)
var oZE=_oz(z,31,e,s,gg)
var x1E=_gd(x[11],oZE,e_,d_)
if(x1E){
var o2E=_1z(z,30,e,s,gg) || {}
var cur_globalf=gg.f
bYE.wxXCkey=3
x1E(o2E,o2E,bYE,gg)
gg.f=cur_globalf
}
else _w(oZE,x[11],1,2827)
}
hCE.wxXCkey=1
oDE.wxXCkey=1
cEE.wxXCkey=1
oFE.wxXCkey=1
_(o0D,cBE)
var fAE=_v()
_(o0D,fAE)
if(_oz(z,32,e,s,gg)){fAE.wxVkey=1
var f3E=_n('coupon-limit-modal')
_rz(z,f3E,'compid',33,e,s,gg)
_(fAE,f3E)
}
fAE.wxXCkey=1
fAE.wxXCkey=3
}
o0D.wxXCkey=1
o0D.wxXCkey=3
}
x9D.wxXCkey=1
x9D.wxXCkey=3
return r
}
e_[x[11]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
d_[x[12]]["renderUserBox"]=function(e,s,r,gg){
var z=gz$gwx37_13()
var b=x[12]+':renderUserBox'
r.wxVkey=b
gg.f=$gdc(f_["./pages/new_member/member_center/member_center.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[12]]["renderUpgrade"]=function(e,s,r,gg){
var z=gz$gwx37_13()
var b=x[12]+':renderUpgrade'
r.wxVkey=b
gg.f=$gdc(f_["./pages/new_member/member_center/member_center.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,32,e,s,gg)){oB.wxVkey=1
}
else{oB.wxVkey=2
var xC=_v()
_(oB,xC)
if(_oz(z,33,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
if(_oz(z,38,hG,cF,gg)){oJ.wxVkey=1
}
oJ.wxXCkey=1
return oH
}
oD.wxXCkey=2
_2z(z,36,fE,e,s,gg,oD,'v','i','$LS__temp22')
}
xC.wxXCkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[12]]["renderLevelThresholdAnnouncement"]=function(e,s,r,gg){
var z=gz$gwx37_13()
var b=x[12]+':renderLevelThresholdAnnouncement'
r.wxVkey=b
gg.f=$gdc(f_["./pages/new_member/member_center/member_center.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m12=function(e,s,r,gg){
var z=gz$gwx37_13()
var h5E=_v()
_(r,h5E)
if(_oz(z,0,e,s,gg)){h5E.wxVkey=1
var o6E=_n('view')
_rz(z,o6E,'style',1,e,s,gg)
var o8E=_n('member-center-navbar')
_rz(z,o8E,'compid',2,e,s,gg)
_(o6E,o8E)
var c7E=_v()
_(o6E,c7E)
if(_oz(z,3,e,s,gg)){c7E.wxVkey=1
var l9E=_mz(z,'view',['catchtap',4,'class',1,'style',2],[],e,s,gg)
var a0E=_n('student-member')
_rz(z,a0E,'compid',7,e,s,gg)
_(l9E,a0E)
_(c7E,l9E)
}
var tAF=_mz(z,'scroll-view',['bindscroll',8,'class',1,'enhanced',2,'scrollIntoView',3,'scrollY',4],[],e,s,gg)
var eBF=_n('view')
_rz(z,eBF,'class',13,e,s,gg)
var bCF=_v()
_(eBF,bCF)
var oDF=_oz(z,15,e,s,gg)
var xEF=_gd(x[12],oDF,e_,d_)
if(xEF){
var oFF=_1z(z,14,e,s,gg) || {}
var cur_globalf=gg.f
bCF.wxXCkey=3
xEF(oFF,oFF,bCF,gg)
gg.f=cur_globalf
}
else _w(oDF,x[12],1,819)
var fGF=_n('view')
_rz(z,fGF,'class',16,e,s,gg)
var hIF=_n('swiper-card')
_rz(z,hIF,'compid',17,e,s,gg)
_(fGF,hIF)
var cHF=_v()
_(fGF,cHF)
if(_oz(z,18,e,s,gg)){cHF.wxVkey=1
var oJF=_v()
_(cHF,oJF)
var cKF=_oz(z,20,e,s,gg)
var oLF=_gd(x[12],cKF,e_,d_)
if(oLF){
var lMF=_1z(z,19,e,s,gg) || {}
var cur_globalf=gg.f
oJF.wxXCkey=3
oLF(lMF,lMF,oJF,gg)
gg.f=cur_globalf
}
else _w(cKF,x[12],1,1096)
}
cHF.wxXCkey=1
_(eBF,fGF)
var aNF=_v()
_(eBF,aNF)
var tOF=function(bQF,ePF,oRF,gg){
var oTF=_n('benefit-item')
_rz(z,oTF,'compid',25,bQF,ePF,gg)
_(oRF,oTF)
return oRF
}
aNF.wxXCkey=4
_2z(z,23,tOF,e,s,gg,aNF,'item','i','$LS__temp9')
var fUF=_n('benefit-item')
_rz(z,fUF,'compid',26,e,s,gg)
_(eBF,fUF)
_(tAF,eBF)
var cVF=_n('level-desc-modal')
_rz(z,cVF,'compid',27,e,s,gg)
var hWF=_v()
_(cVF,hWF)
if(_oz(z,28,e,s,gg)){hWF.wxVkey=1
var oXF=_n('extra-prograss-planet')
_rz(z,oXF,'compid',29,e,s,gg)
_(hWF,oXF)
}
else{hWF.wxVkey=2
}
hWF.wxXCkey=1
hWF.wxXCkey=3
_(tAF,cVF)
_(o6E,tAF)
c7E.wxXCkey=1
c7E.wxXCkey=3
_(h5E,o6E)
}
h5E.wxXCkey=1
h5E.wxXCkey=3
return r
}
e_[x[12]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
d_[x[13]]["renderMaterialPrivilegeBtn"]=function(e,s,r,gg){
var z=gz$gwx37_14()
var b=x[13]+':renderMaterialPrivilegeBtn'
r.wxVkey=b
gg.f=$gdc(f_["./pages/new_member/new_privilege/index.wxml"],"",1)
if(p_[b]){_wl(b,x[13]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m13=function(e,s,r,gg){
var z=gz$gwx37_14()
var oZF=_v()
_(r,oZF)
if(_oz(z,1,e,s,gg)){oZF.wxVkey=1
var l1F=_v()
_(oZF,l1F)
if(_oz(z,2,e,s,gg)){l1F.wxVkey=1
}
else{l1F.wxVkey=2
var a2F=_n('view')
_rz(z,a2F,'class',3,e,s,gg)
var t3F=_v()
_(a2F,t3F)
var e4F=function(o6F,b5F,x7F,gg){
var f9F=_mz(z,'view',['bindtap',8,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3,'id',4],[],o6F,b5F,gg)
var c0F=_v()
_(f9F,c0F)
if(_oz(z,13,o6F,b5F,gg)){c0F.wxVkey=1
}
c0F.wxXCkey=1
_(x7F,f9F)
return x7F
}
t3F.wxXCkey=2
_2z(z,6,e4F,e,s,gg,t3F,'item','index','$LS__temp5')
var hAG=_n('view')
_rz(z,hAG,'class',14,e,s,gg)
var lEG=_mz(z,'swiper',['bindanimationend',15,'bindanimationfinish',1,'class',2,'current',3,'nextMargin',4,'previousMargin',5,'vertical',6],[],e,s,gg)
var aFG=_v()
_(lEG,aFG)
var tGG=function(bIG,eHG,oJG,gg){
var oLG=_n('heytea-image')
_rz(z,oLG,'compid',26,bIG,eHG,gg)
_(oJG,oLG)
return oJG
}
aFG.wxXCkey=4
_2z(z,24,tGG,e,s,gg,aFG,'item','index','$LS__temp7')
_(hAG,lEG)
var oBG=_v()
_(hAG,oBG)
if(_oz(z,27,e,s,gg)){oBG.wxVkey=1
var fMG=_v()
_(oBG,fMG)
var cNG=function(oPG,hOG,cQG,gg){
var lSG=_n('view')
_rz(z,lSG,'class',32,oPG,hOG,gg)
var tUG=_v()
_(lSG,tUG)
if(_oz(z,33,oPG,hOG,gg)){tUG.wxVkey=1
}
else{tUG.wxVkey=2
var eVG=_v()
_(tUG,eVG)
if(_oz(z,34,oPG,hOG,gg)){eVG.wxVkey=1
}
eVG.wxXCkey=1
}
tUG.wxXCkey=1
var aTG=_v()
_(lSG,aTG)
if(_oz(z,35,oPG,hOG,gg)){aTG.wxVkey=1
}
aTG.wxXCkey=1
_(cQG,lSG)
return cQG
}
fMG.wxXCkey=2
_2z(z,30,cNG,e,s,gg,fMG,'p','index','$LS__temp13')
}
var cCG=_v()
_(hAG,cCG)
if(_oz(z,36,e,s,gg)){cCG.wxVkey=1
}
var oDG=_v()
_(hAG,oDG)
if(_oz(z,37,e,s,gg)){oDG.wxVkey=1
var bWG=_v()
_(oDG,bWG)
var oXG=_oz(z,39,e,s,gg)
var xYG=_gd(x[13],oXG,e_,d_)
if(xYG){
var oZG=_1z(z,38,e,s,gg) || {}
var cur_globalf=gg.f
bWG.wxXCkey=3
xYG(oZG,oZG,bWG,gg)
gg.f=cur_globalf
}
else _w(oXG,x[13],1,3233)
}
oBG.wxXCkey=1
cCG.wxXCkey=1
oDG.wxXCkey=1
_(a2F,hAG)
_(l1F,a2F)
}
l1F.wxXCkey=1
l1F.wxXCkey=3
}
oZF.wxXCkey=1
oZF.wxXCkey=3
return r
}
e_[x[13]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx37_15()
var c2G=_v()
_(r,c2G)
if(_oz(z,0,e,s,gg)){c2G.wxVkey=1
var h3G=_v()
_(c2G,h3G)
if(_oz(z,1,e,s,gg)){h3G.wxVkey=1
var o4G=_n('ht-modal')
_rz(z,o4G,'compid',2,e,s,gg)
_(h3G,o4G)
}
h3G.wxXCkey=1
h3G.wxXCkey=3
}
c2G.wxXCkey=1
c2G.wxXCkey=3
return r
}
e_[x[14]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
var m15=function(e,s,r,gg){
var z=gz$gwx37_16()
var o6G=_v()
_(r,o6G)
if(_oz(z,0,e,s,gg)){o6G.wxVkey=1
var l7G=_v()
_(o6G,l7G)
if(_oz(z,1,e,s,gg)){l7G.wxVkey=1
var a8G=_n('ht-modal')
_rz(z,a8G,'compid',2,e,s,gg)
var t9G=_n('slot')
_(a8G,t9G)
_(l7G,a8G)
}
l7G.wxXCkey=1
l7G.wxXCkey=3
}
o6G.wxXCkey=1
o6G.wxXCkey=3
return r
}
e_[x[15]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
var m16=function(e,s,r,gg){
var z=gz$gwx37_17()
var bAH=_v()
_(r,bAH)
if(_oz(z,0,e,s,gg)){bAH.wxVkey=1
var oBH=_v()
_(bAH,oBH)
if(_oz(z,1,e,s,gg)){oBH.wxVkey=1
}
oBH.wxXCkey=1
}
bAH.wxXCkey=1
return r
}
e_[x[16]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
var m17=function(e,s,r,gg){
var z=gz$gwx37_18()
var oDH=_v()
_(r,oDH)
if(_oz(z,0,e,s,gg)){oDH.wxVkey=1
}
oDH.wxXCkey=1
return r
}
e_[x[17]]={f:m17,j:[],i:[],ti:[],ic:[]}
d_[x[18]]={}
var m18=function(e,s,r,gg){
var z=gz$gwx37_19()
var cFH=_v()
_(r,cFH)
if(_oz(z,0,e,s,gg)){cFH.wxVkey=1
var hGH=_n('login-wrapper')
_rz(z,hGH,'compid',1,e,s,gg)
var cIH=_n('navbar')
_rz(z,cIH,'compid',2,e,s,gg)
_(hGH,cIH)
var oHH=_v()
_(hGH,oHH)
if(_oz(z,3,e,s,gg)){oHH.wxVkey=1
}
oHH.wxXCkey=1
_(cFH,hGH)
}
cFH.wxXCkey=1
cFH.wxXCkey=3
return r
}
e_[x[18]]={f:m18,j:[],i:[],ti:[],ic:[]}
d_[x[19]]={}
d_[x[19]]["renderClosureDealTitle"]=function(e,s,r,gg){
var z=gz$gwx37_20()
var b=x[19]+':renderClosureDealTitle'
r.wxVkey=b
gg.f=$gdc(f_["./pages/new_member/new_user_fission/_new_user_fission/HostUser/index.wxml"],"",1)
if(p_[b]){_wl(b,x[19]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m19=function(e,s,r,gg){
var z=gz$gwx37_20()
var lKH=_v()
_(r,lKH)
if(_oz(z,0,e,s,gg)){lKH.wxVkey=1
var aLH=_n('view')
_rz(z,aLH,'class',1,e,s,gg)
var tMH=_n('view')
_rz(z,tMH,'class',2,e,s,gg)
var eNH=_n('view')
_rz(z,eNH,'class',3,e,s,gg)
var xQH=_v()
_(eNH,xQH)
var oRH=_oz(z,5,e,s,gg)
var fSH=_gd(x[19],oRH,e_,d_)
if(fSH){
var cTH=_1z(z,4,e,s,gg) || {}
var cur_globalf=gg.f
xQH.wxXCkey=3
fSH(cTH,cTH,xQH,gg)
gg.f=cur_globalf
}
else _w(oRH,x[19],1,116)
var bOH=_v()
_(eNH,bOH)
if(_oz(z,6,e,s,gg)){bOH.wxVkey=1
}
var oPH=_v()
_(eNH,oPH)
if(_oz(z,7,e,s,gg)){oPH.wxVkey=1
}
bOH.wxXCkey=1
oPH.wxXCkey=1
_(tMH,eNH)
var hUH=_v()
_(tMH,hUH)
if(_oz(z,8,e,s,gg)){hUH.wxVkey=1
var oVH=_mz(z,'button',['bindtap',9,'class',1,'openType',2,'style',3],[],e,s,gg)
var cWH=_v()
_(oVH,cWH)
if(_oz(z,13,e,s,gg)){cWH.wxVkey=1
}
cWH.wxXCkey=1
_(hUH,oVH)
}
else{hUH.wxVkey=2
var oXH=_mz(z,'view',['bindtap',14,'class',1,'style',2],[],e,s,gg)
var lYH=_v()
_(oXH,lYH)
if(_oz(z,17,e,s,gg)){lYH.wxVkey=1
}
lYH.wxXCkey=1
_(hUH,oXH)
}
hUH.wxXCkey=1
_(aLH,tMH)
var aZH=_v()
_(aLH,aZH)
if(_oz(z,18,e,s,gg)){aZH.wxVkey=1
var t1H=_n('countdownbox')
_rz(z,t1H,'compid',19,e,s,gg)
_(aZH,t1H)
}
else{aZH.wxVkey=2
}
aZH.wxXCkey=1
aZH.wxXCkey=3
_(lKH,aLH)
}
lKH.wxXCkey=1
lKH.wxXCkey=3
return r
}
e_[x[19]]={f:m19,j:[],i:[],ti:[],ic:[]}
d_[x[20]]={}
var m20=function(e,s,r,gg){
var z=gz$gwx37_21()
var b3H=_v()
_(r,b3H)
if(_oz(z,0,e,s,gg)){b3H.wxVkey=1
var o4H=_v()
_(b3H,o4H)
if(_oz(z,1,e,s,gg)){o4H.wxVkey=1
var x5H=_v()
_(o4H,x5H)
var o6H=function(c8H,f7H,h9H,gg){
var cAI=_v()
_(h9H,cAI)
if(_oz(z,6,c8H,f7H,gg)){cAI.wxVkey=1
var oBI=_v()
_(cAI,oBI)
if(_oz(z,7,c8H,f7H,gg)){oBI.wxVkey=1
var lCI=_n('countdownbox')
_rz(z,lCI,'compid',8,c8H,f7H,gg)
_(oBI,lCI)
}
else{oBI.wxVkey=2
}
oBI.wxXCkey=1
oBI.wxXCkey=3
}
cAI.wxXCkey=1
cAI.wxXCkey=3
return h9H
}
x5H.wxXCkey=4
_2z(z,4,o6H,e,s,gg,x5H,'invitee','idx','$LS__temp2')
}
o4H.wxXCkey=1
o4H.wxXCkey=3
}
b3H.wxXCkey=1
b3H.wxXCkey=3
return r
}
e_[x[20]]={f:m20,j:[],i:[],ti:[],ic:[]}
d_[x[21]]={}
var m21=function(e,s,r,gg){
var z=gz$gwx37_22()
var tEI=_v()
_(r,tEI)
if(_oz(z,0,e,s,gg)){tEI.wxVkey=1
var eFI=_n('ht-modal')
_rz(z,eFI,'compid',1,e,s,gg)
_(tEI,eFI)
}
tEI.wxXCkey=1
tEI.wxXCkey=3
return r
}
e_[x[21]]={f:m21,j:[],i:[],ti:[],ic:[]}
d_[x[22]]={}
d_[x[22]]["renderClosureGiverMsg"]=function(e,s,r,gg){
var z=gz$gwx37_23()
var b=x[22]+':renderClosureGiverMsg'
r.wxVkey=b
gg.f=$gdc(f_["./pages/new_member/new_user_fission/clientPage.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[22]]["renderClosureCoupon"]=function(e,s,r,gg){
var z=gz$gwx37_23()
var b=x[22]+':renderClosureCoupon'
r.wxVkey=b
gg.f=$gdc(f_["./pages/new_member/new_user_fission/clientPage.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',15,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',16,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,17,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,18,e,s,gg)){cF.wxVkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,19,e,s,gg)){xC.wxVkey=1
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
d_[x[22]]["renderClosureRecommend"]=function(e,s,r,gg){
var z=gz$gwx37_23()
var b=x[22]+':renderClosureRecommend'
r.wxVkey=b
gg.f=$gdc(f_["./pages/new_member/new_user_fission/clientPage.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[22]]["renderClosureActRule"]=function(e,s,r,gg){
var z=gz$gwx37_23()
var b=x[22]+':renderClosureActRule'
r.wxVkey=b
gg.f=$gdc(f_["./pages/new_member/new_user_fission/clientPage.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[22]]["renderClosureAlertPopContent"]=function(e,s,r,gg){
var z=gz$gwx37_23()
var b=x[22]+':renderClosureAlertPopContent'
r.wxVkey=b
gg.f=$gdc(f_["./pages/new_member/new_user_fission/clientPage.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[22]]["renderClosureClientUser"]=function(e,s,r,gg){
var z=gz$gwx37_23()
var b=x[22]+':renderClosureClientUser'
r.wxVkey=b
gg.f=$gdc(f_["./pages/new_member/new_user_fission/clientPage.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',24,e,s,gg)
var xC=_v()
_(oB,xC)
var oD=_oz(z,26,e,s,gg)
var fE=_gd(x[22],oD,e_,d_)
if(fE){
var cF=_1z(z,25,e,s,gg) || {}
var cur_globalf=gg.f
xC.wxXCkey=3
fE(cF,cF,xC,gg)
gg.f=cur_globalf
}
else _w(oD,x[22],1,3957)
var hG=_v()
_(oB,hG)
var oH=_oz(z,28,e,s,gg)
var cI=_gd(x[22],oH,e_,d_)
if(cI){
var oJ=_1z(z,27,e,s,gg) || {}
var cur_globalf=gg.f
hG.wxXCkey=3
cI(oJ,oJ,hG,gg)
gg.f=cur_globalf
}
else _w(oH,x[22],1,4041)
var lK=_v()
_(oB,lK)
var aL=_oz(z,30,e,s,gg)
var tM=_gd(x[22],aL,e_,d_)
if(tM){
var eN=_1z(z,29,e,s,gg) || {}
var cur_globalf=gg.f
lK.wxXCkey=3
tM(eN,eN,lK,gg)
gg.f=cur_globalf
}
else _w(aL,x[22],1,4124)
var bO=_v()
_(oB,bO)
var oP=_oz(z,32,e,s,gg)
var xQ=_gd(x[22],oP,e_,d_)
if(xQ){
var oR=_1z(z,31,e,s,gg) || {}
var cur_globalf=gg.f
bO.wxXCkey=3
xQ(oR,oR,bO,gg)
gg.f=cur_globalf
}
else _w(oP,x[22],1,4210)
var fS=_n('alert-pop')
_rz(z,fS,'compid',33,e,s,gg)
var cT=_v()
_(fS,cT)
var hU=_oz(z,35,e,s,gg)
var oV=_gd(x[22],hU,e_,d_)
if(oV){
var cW=_1z(z,34,e,s,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[22],1,4332)
_(oB,fS)
var oX=_n('alert-modal')
_rz(z,oX,'compid',36,e,s,gg)
_(oB,oX)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m22=function(e,s,r,gg){
var z=gz$gwx37_23()
var oHI=_v()
_(r,oHI)
if(_oz(z,0,e,s,gg)){oHI.wxVkey=1
var xII=_v()
_(oHI,xII)
if(_oz(z,1,e,s,gg)){xII.wxVkey=1
var oJI=_n('default-page')
_rz(z,oJI,'compid',2,e,s,gg)
_(xII,oJI)
}
else if(_oz(z,3,e,s,gg)){xII.wxVkey=2
var fKI=_n('default-page')
_rz(z,fKI,'compid',4,e,s,gg)
_(xII,fKI)
}
else{xII.wxVkey=3
var cLI=_n('login-wrapper')
_rz(z,cLI,'compid',5,e,s,gg)
var hMI=_mz(z,'scroll-view',['class',6,'scrollY',1],[],e,s,gg)
var oNI=_n('navbar')
_rz(z,oNI,'compid',8,e,s,gg)
_(hMI,oNI)
var cOI=_v()
_(hMI,cOI)
var oPI=_oz(z,10,e,s,gg)
var lQI=_gd(x[22],oPI,e_,d_)
if(lQI){
var aRI=_1z(z,9,e,s,gg) || {}
var cur_globalf=gg.f
cOI.wxXCkey=3
lQI(aRI,aRI,cOI,gg)
gg.f=cur_globalf
}
else _w(oPI,x[22],1,683)
var tSI=_n('loading')
_rz(z,tSI,'compid',11,e,s,gg)
_(hMI,tSI)
_(cLI,hMI)
var eTI=_n('subscribe-modal')
_rz(z,eTI,'compid',12,e,s,gg)
_(cLI,eTI)
_(xII,cLI)
}
xII.wxXCkey=1
xII.wxXCkey=3
xII.wxXCkey=3
xII.wxXCkey=3
}
oHI.wxXCkey=1
oHI.wxXCkey=3
return r
}
e_[x[22]]={f:m22,j:[],i:[],ti:[],ic:[]}
d_[x[23]]={}
var m23=function(e,s,r,gg){
var z=gz$gwx37_24()
var oVI=_v()
_(r,oVI)
if(_oz(z,0,e,s,gg)){oVI.wxVkey=1
var xWI=_n('login-wrapper')
_rz(z,xWI,'compid',1,e,s,gg)
var oXI=_v()
_(xWI,oXI)
if(_oz(z,2,e,s,gg)){oXI.wxVkey=1
var fYI=_n('navbar')
_rz(z,fYI,'compid',3,e,s,gg)
_(oXI,fYI)
}
var cZI=_v()
_(xWI,cZI)
if(_oz(z,4,e,s,gg)){cZI.wxVkey=1
var h1I=_n('default-page')
_rz(z,h1I,'compid',5,e,s,gg)
_(cZI,h1I)
}
else{cZI.wxVkey=2
var o2I=_mz(z,'scroll-view',['bounces',6,'class',1,'scrollY',2],[],e,s,gg)
var c3I=_n('navbar')
_rz(z,c3I,'compid',9,e,s,gg)
_(o2I,c3I)
var o4I=_n('view')
_rz(z,o4I,'class',10,e,s,gg)
var l5I=_n('host-user')
_rz(z,l5I,'compid',11,e,s,gg)
_(o4I,l5I)
var a6I=_n('complete-frd')
_rz(z,a6I,'compid',12,e,s,gg)
_(o4I,a6I)
var t7I=_n('invited-frd-list')
_rz(z,t7I,'compid',13,e,s,gg)
_(o4I,t7I)
var e8I=_n('new-user-fission-rule')
_rz(z,e8I,'compid',14,e,s,gg)
_(o4I,e8I)
_(o2I,o4I)
var b9I=_n('alert-modal')
_rz(z,b9I,'compid',15,e,s,gg)
_(o2I,b9I)
var o0I=_n('ht-modal')
_rz(z,o0I,'compid',16,e,s,gg)
_(o2I,o0I)
_(cZI,o2I)
}
cZI.wxXCkey=1
cZI.wxXCkey=3
cZI.wxXCkey=3
var xAJ=_n('subscribe-modal')
_rz(z,xAJ,'compid',17,e,s,gg)
_(xWI,xAJ)
var oBJ=_n('loading')
_rz(z,oBJ,'compid',18,e,s,gg)
_(xWI,oBJ)
oXI.wxXCkey=1
oXI.wxXCkey=3
_(oVI,xWI)
}
oVI.wxXCkey=1
oVI.wxXCkey=3
return r
}
e_[x[23]]={f:m23,j:[],i:[],ti:[],ic:[]}
d_[x[24]]={}
d_[x[24]]["renderClosureActivityDataView"]=function(e,s,r,gg){
var z=gz$gwx37_25()
var b=x[24]+':renderClosureActivityDataView'
r.wxVkey=b
gg.f=$gdc(f_["./pages/new_member/premium-member/_premium-member/BenefitChangeModal/index.wxml"],"",1)
if(p_[b]){_wl(b,x[24]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[24]]["renderClosureBenefitView"]=function(e,s,r,gg){
var z=gz$gwx37_25()
var b=x[24]+':renderClosureBenefitView'
r.wxVkey=b
gg.f=$gdc(f_["./pages/new_member/premium-member/_premium-member/BenefitChangeModal/index.wxml"],"",1)
if(p_[b]){_wl(b,x[24]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
if(_oz(z,14,fE,oD,gg)){oH.wxVkey=1
var cI=_n('view')
var oJ=_mz(z,'view',['bindtap',15,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3],[],fE,oD,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,19,fE,oD,gg)){lK.wxVkey=1
var aL=_v()
_(lK,aL)
var tM=_oz(z,21,fE,oD,gg)
var eN=_gd(x[24],tM,e_,d_)
if(eN){
var bO=_1z(z,20,fE,oD,gg) || {}
var cur_globalf=gg.f
aL.wxXCkey=3
eN(bO,bO,aL,gg)
gg.f=cur_globalf
}
else _w(tM,x[24],1,2135)
}
lK.wxXCkey=1
_(cI,oJ)
var oP=_mz(z,'view',['bindtap',22,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3],[],fE,oD,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,26,fE,oD,gg)){xQ.wxVkey=1
var oR=_v()
_(xQ,oR)
var fS=_oz(z,28,fE,oD,gg)
var cT=_gd(x[24],fS,e_,d_)
if(cT){
var hU=_1z(z,27,fE,oD,gg) || {}
var cur_globalf=gg.f
oR.wxXCkey=3
cT(hU,hU,oR,gg)
gg.f=cur_globalf
}
else _w(fS,x[24],1,2624)
}
xQ.wxXCkey=1
_(cI,oP)
_(oH,cI)
}
oH.wxXCkey=1
return cF
}
oB.wxXCkey=2
_2z(z,12,xC,e,s,gg,oB,'b','n','$original')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m24=function(e,s,r,gg){
var z=gz$gwx37_25()
var cDJ=_v()
_(r,cDJ)
if(_oz(z,0,e,s,gg)){cDJ.wxVkey=1
var hEJ=_v()
_(cDJ,hEJ)
if(_oz(z,1,e,s,gg)){hEJ.wxVkey=1
}
else{hEJ.wxVkey=2
var oFJ=_n('ht-modal')
_rz(z,oFJ,'compid',2,e,s,gg)
var cGJ=_v()
_(oFJ,cGJ)
if(_oz(z,3,e,s,gg)){cGJ.wxVkey=1
var oHJ=_v()
_(cGJ,oHJ)
var lIJ=_oz(z,5,e,s,gg)
var aJJ=_gd(x[24],lIJ,e_,d_)
if(aJJ){
var tKJ=_1z(z,4,e,s,gg) || {}
var cur_globalf=gg.f
oHJ.wxXCkey=3
aJJ(tKJ,tKJ,oHJ,gg)
gg.f=cur_globalf
}
else _w(lIJ,x[24],1,471)
}
else{cGJ.wxVkey=2
var eLJ=_v()
_(cGJ,eLJ)
var bMJ=_oz(z,7,e,s,gg)
var oNJ=_gd(x[24],bMJ,e_,d_)
if(oNJ){
var xOJ=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
eLJ.wxXCkey=3
oNJ(xOJ,xOJ,eLJ,gg)
gg.f=cur_globalf
}
else _w(bMJ,x[24],1,643)
}
cGJ.wxXCkey=1
_(hEJ,oFJ)
}
hEJ.wxXCkey=1
hEJ.wxXCkey=3
}
cDJ.wxXCkey=1
cDJ.wxXCkey=3
return r
}
e_[x[24]]={f:m24,j:[],i:[],ti:[],ic:[]}
d_[x[25]]={}
d_[x[25]]["renderClosureBtn"]=function(e,s,r,gg){
var z=gz$gwx37_26()
var b=x[25]+':renderClosureBtn'
r.wxVkey=b
gg.f=$gdc(f_["./pages/new_member/premium-member/_premium-member/BenefitModal/index.wxml"],"",1)
if(p_[b]){_wl(b,x[25]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[25]]["renderClosureActivityBtn"]=function(e,s,r,gg){
var z=gz$gwx37_26()
var b=x[25]+':renderClosureActivityBtn'
r.wxVkey=b
gg.f=$gdc(f_["./pages/new_member/premium-member/_premium-member/BenefitModal/index.wxml"],"",1)
if(p_[b]){_wl(b,x[25]);return}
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
var z=gz$gwx37_26()
var fQJ=_v()
_(r,fQJ)
if(_oz(z,0,e,s,gg)){fQJ.wxVkey=1
var cRJ=_n('ht-modal')
_rz(z,cRJ,'compid',1,e,s,gg)
var hSJ=_mz(z,'view',['catchtap',2,'catchtouchmove',1,'class',2],[],e,s,gg)
var oTJ=_mz(z,'view',['catchtap',5,'class',1],[],e,s,gg)
var cUJ=_mz(z,'swiper',['adjustHeight',7,'bindchange',1,'class',2,'current',3],[],e,s,gg)
var oVJ=_v()
_(cUJ,oVJ)
var lWJ=function(tYJ,aXJ,eZJ,gg){
var o2J=_n('view')
_rz(z,o2J,'class',15,tYJ,aXJ,gg)
var x3J=_v()
_(o2J,x3J)
if(_oz(z,16,tYJ,aXJ,gg)){x3J.wxVkey=1
}
var o4J=_v()
_(o2J,o4J)
if(_oz(z,17,tYJ,aXJ,gg)){o4J.wxVkey=1
var f5J=_v()
_(o4J,f5J)
var c6J=_oz(z,19,tYJ,aXJ,gg)
var h7J=_gd(x[25],c6J,e_,d_)
if(h7J){
var o8J=_1z(z,18,tYJ,aXJ,gg) || {}
var cur_globalf=gg.f
f5J.wxXCkey=3
h7J(o8J,o8J,f5J,gg)
gg.f=cur_globalf
}
else _w(c6J,x[25],1,1370)
}
else{o4J.wxVkey=2
var c9J=_v()
_(o4J,c9J)
if(_oz(z,20,tYJ,aXJ,gg)){c9J.wxVkey=1
var o0J=_v()
_(c9J,o0J)
var lAK=_oz(z,22,tYJ,aXJ,gg)
var aBK=_gd(x[25],lAK,e_,d_)
if(aBK){
var tCK=_1z(z,21,tYJ,aXJ,gg) || {}
var cur_globalf=gg.f
o0J.wxXCkey=3
aBK(tCK,tCK,o0J,gg)
gg.f=cur_globalf
}
else _w(lAK,x[25],1,1514)
}
else{c9J.wxVkey=2
}
c9J.wxXCkey=1
}
o4J.wxXCkey=1
x3J.wxXCkey=1
_(eZJ,o2J)
return eZJ
}
oVJ.wxXCkey=2
_2z(z,13,lWJ,e,s,gg,oVJ,'k','n','$LS__temp9')
_(oTJ,cUJ)
_(hSJ,oTJ)
_(cRJ,hSJ)
_(fQJ,cRJ)
}
fQJ.wxXCkey=1
fQJ.wxXCkey=3
return r
}
e_[x[25]]={f:m25,j:[],i:[],ti:[],ic:[]}
d_[x[26]]={}
var m26=function(e,s,r,gg){
var z=gz$gwx37_27()
var bEK=_v()
_(r,bEK)
if(_oz(z,0,e,s,gg)){bEK.wxVkey=1
var oFK=_v()
_(bEK,oFK)
if(_oz(z,1,e,s,gg)){oFK.wxVkey=1
}
else{oFK.wxVkey=2
var xGK=_v()
_(oFK,xGK)
var oHK=function(cJK,fIK,hKK,gg){
var cMK=_mz(z,'view',['bindtap',6,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3],[],cJK,fIK,gg)
var oNK=_v()
_(cMK,oNK)
if(_oz(z,10,cJK,fIK,gg)){oNK.wxVkey=1
}
oNK.wxXCkey=1
_(hKK,cMK)
return hKK
}
xGK.wxXCkey=2
_2z(z,4,oHK,e,s,gg,xGK,'e','__index0','type')
}
oFK.wxXCkey=1
}
bEK.wxXCkey=1
return r
}
e_[x[26]]={f:m26,j:[],i:[],ti:[],ic:[]}
d_[x[27]]={}
var m27=function(e,s,r,gg){
var z=gz$gwx37_28()
var aPK=_v()
_(r,aPK)
if(_oz(z,0,e,s,gg)){aPK.wxVkey=1
var tQK=_v()
_(aPK,tQK)
if(_oz(z,1,e,s,gg)){tQK.wxVkey=1
}
tQK.wxXCkey=1
}
aPK.wxXCkey=1
return r
}
e_[x[27]]={f:m27,j:[],i:[],ti:[],ic:[]}
d_[x[28]]={}
var m28=function(e,s,r,gg){
var z=gz$gwx37_29()
var bSK=_v()
_(r,bSK)
if(_oz(z,0,e,s,gg)){bSK.wxVkey=1
var oTK=_n('ht-modal')
_rz(z,oTK,'compid',1,e,s,gg)
var xUK=_mz(z,'view',['catchtouchmove',2,'class',1,'style',2],[],e,s,gg)
var oVK=_v()
_(xUK,oVK)
if(_oz(z,5,e,s,gg)){oVK.wxVkey=1
var fWK=_v()
_(oVK,fWK)
var cXK=function(oZK,hYK,c1K,gg){
var l3K=_v()
_(c1K,l3K)
if(_oz(z,10,oZK,hYK,gg)){l3K.wxVkey=1
}
l3K.wxXCkey=1
return c1K
}
fWK.wxXCkey=2
_2z(z,8,cXK,e,s,gg,fWK,'item','n','$LS__temp5')
}
oVK.wxXCkey=1
_(oTK,xUK)
_(bSK,oTK)
}
bSK.wxXCkey=1
bSK.wxXCkey=3
return r
}
e_[x[28]]={f:m28,j:[],i:[],ti:[],ic:[]}
d_[x[29]]={}
var m29=function(e,s,r,gg){
var z=gz$gwx37_30()
var t5K=_v()
_(r,t5K)
if(_oz(z,0,e,s,gg)){t5K.wxVkey=1
var e6K=_n('view')
_rz(z,e6K,'class',1,e,s,gg)
var o8K=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var x9K=_v()
_(o8K,x9K)
if(_oz(z,4,e,s,gg)){x9K.wxVkey=1
}
var o0K=_v()
_(o8K,o0K)
if(_oz(z,5,e,s,gg)){o0K.wxVkey=1
var fAL=_v()
_(o0K,fAL)
var cBL=function(oDL,hCL,cEL,gg){
var lGL=_v()
_(cEL,lGL)
if(_oz(z,10,oDL,hCL,gg)){lGL.wxVkey=1
}
lGL.wxXCkey=1
return cEL
}
fAL.wxXCkey=2
_2z(z,8,cBL,e,s,gg,fAL,'p','idx','$LS__temp6')
}
x9K.wxXCkey=1
o0K.wxXCkey=1
_(e6K,o8K)
var b7K=_v()
_(e6K,b7K)
if(_oz(z,11,e,s,gg)){b7K.wxVkey=1
}
b7K.wxXCkey=1
_(t5K,e6K)
}
t5K.wxXCkey=1
return r
}
e_[x[29]]={f:m29,j:[],i:[],ti:[],ic:[]}
d_[x[30]]={}
var m30=function(e,s,r,gg){
var z=gz$gwx37_31()
var tIL=_v()
_(r,tIL)
if(_oz(z,0,e,s,gg)){tIL.wxVkey=1
}
tIL.wxXCkey=1
return r
}
e_[x[30]]={f:m30,j:[],i:[],ti:[],ic:[]}
d_[x[31]]={}
d_[x[31]]["renderPremiumMember"]=function(e,s,r,gg){
var z=gz$gwx37_32()
var b=x[31]+':renderPremiumMember'
r.wxVkey=b
gg.f=$gdc(f_["./pages/new_member/premium-member/index.wxml"],"",1)
if(p_[b]){_wl(b,x[31]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',25,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,26,e,s,gg)){xC.wxVkey=1
var hG=_v()
_(xC,hG)
var oH=function(oJ,cI,lK,gg){
var tM=_mz(z,'view',['bindtap',31,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3],[],oJ,cI,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,35,oJ,cI,gg)){eN.wxVkey=1
}
var bO=_v()
_(tM,bO)
if(_oz(z,36,oJ,cI,gg)){bO.wxVkey=1
}
eN.wxXCkey=1
bO.wxXCkey=1
_(lK,tM)
return lK
}
hG.wxXCkey=2
_2z(z,29,oH,e,s,gg,hG,'item','index','skuId')
}
var oD=_v()
_(oB,oD)
if(_oz(z,37,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(oB,fE)
if(_oz(z,38,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oB,cF)
if(_oz(z,39,e,s,gg)){cF.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[31]]["renderPrivilege"]=function(e,s,r,gg){
var z=gz$gwx37_32()
var b=x[31]+':renderPrivilege'
r.wxVkey=b
gg.f=$gdc(f_["./pages/new_member/premium-member/index.wxml"],"",1)
if(p_[b]){_wl(b,x[31]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,41,e,s,gg)){oB.wxVkey=1
}
else{oB.wxVkey=2
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_mz(z,'view',['bindtap',46,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3],[],cF,fE,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,50,cF,fE,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,51,cF,fE,gg)){lK.wxVkey=1
var aL=_v()
_(lK,aL)
var tM=_oz(z,53,cF,fE,gg)
var eN=_gd(x[31],tM,e_,d_)
if(eN){
var bO=_1z(z,52,cF,fE,gg) || {}
var cur_globalf=gg.f
aL.wxXCkey=3
eN(bO,bO,aL,gg)
gg.f=cur_globalf
}
else _w(tM,x[31],1,4849)
}
else{lK.wxVkey=2
}
lK.wxXCkey=1
oJ.wxXCkey=1
_(hG,cI)
return hG
}
xC.wxXCkey=2
_2z(z,44,oD,e,s,gg,xC,'item','index','id')
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[31]]["renderCollectCard"]=function(e,s,r,gg){
var z=gz$gwx37_32()
var b=x[31]+':renderCollectCard'
r.wxVkey=b
gg.f=$gdc(f_["./pages/new_member/premium-member/index.wxml"],"",1)
if(p_[b]){_wl(b,x[31]);return}
p_[b]=true
try{
var oB=_n('point-collect-card')
_rz(z,oB,'compid',55,e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[31]]["renderPremiumMemberNavigator"]=function(e,s,r,gg){
var z=gz$gwx37_32()
var b=x[31]+':renderPremiumMemberNavigator'
r.wxVkey=b
gg.f=$gdc(f_["./pages/new_member/premium-member/index.wxml"],"",1)
if(p_[b]){_wl(b,x[31]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m31=function(e,s,r,gg){
var z=gz$gwx37_32()
var bKL=_v()
_(r,bKL)
if(_oz(z,0,e,s,gg)){bKL.wxVkey=1
var oLL=_n('login-wrapper')
_rz(z,oLL,'compid',1,e,s,gg)
var cPL=_n('heytea-components')
_rz(z,cPL,'compid',2,e,s,gg)
_(oLL,cPL)
var xML=_v()
_(oLL,xML)
if(_oz(z,3,e,s,gg)){xML.wxVkey=1
var hQL=_n('loading')
_rz(z,hQL,'compid',4,e,s,gg)
_(xML,hQL)
}
var oRL=_n('title-bar')
_rz(z,oRL,'compid',5,e,s,gg)
_(oLL,oRL)
var cSL=_mz(z,'scroll-view',['bindscroll',6,'class',1,'scrollY',2],[],e,s,gg)
var lUL=_v()
_(cSL,lUL)
var aVL=_oz(z,10,e,s,gg)
var tWL=_gd(x[31],aVL,e_,d_)
if(tWL){
var eXL=_1z(z,9,e,s,gg) || {}
var cur_globalf=gg.f
lUL.wxXCkey=3
tWL(eXL,eXL,lUL,gg)
gg.f=cur_globalf
}
else _w(aVL,x[31],1,483)
var bYL=_v()
_(cSL,bYL)
var oZL=_oz(z,12,e,s,gg)
var x1L=_gd(x[31],oZL,e_,d_)
if(x1L){
var o2L=_1z(z,11,e,s,gg) || {}
var cur_globalf=gg.f
bYL.wxXCkey=3
x1L(o2L,o2L,bYL,gg)
gg.f=cur_globalf
}
else _w(oZL,x[31],1,564)
var oTL=_v()
_(cSL,oTL)
if(_oz(z,13,e,s,gg)){oTL.wxVkey=1
var f3L=_n('notice')
_rz(z,f3L,'compid',14,e,s,gg)
_(oTL,f3L)
}
var c4L=_v()
_(cSL,c4L)
var h5L=_oz(z,16,e,s,gg)
var o6L=_gd(x[31],h5L,e_,d_)
if(o6L){
var c7L=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
c4L.wxXCkey=3
o6L(c7L,c7L,c4L,gg)
gg.f=cur_globalf
}
else _w(h5L,x[31],1,747)
oTL.wxXCkey=1
oTL.wxXCkey=3
_(oLL,cSL)
var o8L=_n('bottom-bar')
_rz(z,o8L,'compid',17,e,s,gg)
_(oLL,o8L)
var l9L=_n('benefit-modal')
_rz(z,l9L,'compid',18,e,s,gg)
_(oLL,l9L)
var a0L=_n('subscribe-modal')
_rz(z,a0L,'compid',19,e,s,gg)
_(oLL,a0L)
var oNL=_v()
_(oLL,oNL)
if(_oz(z,20,e,s,gg)){oNL.wxVkey=1
var tAM=_n('benefit-change-modal')
_rz(z,tAM,'compid',21,e,s,gg)
_(oNL,tAM)
}
var fOL=_v()
_(oLL,fOL)
if(_oz(z,22,e,s,gg)){fOL.wxVkey=1
var eBM=_n('pay-success-modal')
_rz(z,eBM,'compid',23,e,s,gg)
_(fOL,eBM)
}
xML.wxXCkey=1
xML.wxXCkey=3
oNL.wxXCkey=1
oNL.wxXCkey=3
fOL.wxXCkey=1
fOL.wxXCkey=3
_(bKL,oLL)
}
bKL.wxXCkey=1
bKL.wxXCkey=3
return r
}
e_[x[31]]={f:m31,j:[],i:[],ti:[],ic:[]}
d_[x[32]]={}
var m32=function(e,s,r,gg){
var z=gz$gwx37_33()
var oDM=_v()
_(r,oDM)
if(_oz(z,0,e,s,gg)){oDM.wxVkey=1
var xEM=_n('notes')
_rz(z,xEM,'compid',1,e,s,gg)
_(oDM,xEM)
}
oDM.wxXCkey=1
oDM.wxXCkey=3
return r
}
e_[x[32]]={f:m32,j:[],i:[],ti:[],ic:[]}
d_[x[33]]={}
var m33=function(e,s,r,gg){
var z=gz$gwx37_34()
var fGM=_v()
_(r,fGM)
if(_oz(z,0,e,s,gg)){fGM.wxVkey=1
var cHM=_v()
_(fGM,cHM)
if(_oz(z,1,e,s,gg)){cHM.wxVkey=1
}
else{cHM.wxVkey=2
var hIM=_n('view')
_rz(z,hIM,'class',2,e,s,gg)
var cKM=_v()
_(hIM,cKM)
if(_oz(z,3,e,s,gg)){cKM.wxVkey=1
var oLM=_v()
_(cKM,oLM)
var lMM=function(tOM,aNM,ePM,gg){
var oRM=_n('view')
_rz(z,oRM,'class',8,tOM,aNM,gg)
var xSM=_v()
_(oRM,xSM)
if(_oz(z,9,tOM,aNM,gg)){xSM.wxVkey=1
}
var oTM=_v()
_(oRM,oTM)
if(_oz(z,10,tOM,aNM,gg)){oTM.wxVkey=1
}
xSM.wxXCkey=1
oTM.wxXCkey=1
_(ePM,oRM)
return ePM
}
oLM.wxXCkey=2
_2z(z,6,lMM,e,s,gg,oLM,'item','_anonIdx2','cardNo')
}
else{cKM.wxVkey=2
}
cKM.wxXCkey=1
var oJM=_v()
_(hIM,oJM)
if(_oz(z,11,e,s,gg)){oJM.wxVkey=1
}
oJM.wxXCkey=1
_(cHM,hIM)
}
cHM.wxXCkey=1
}
fGM.wxXCkey=1
return r
}
e_[x[33]]={f:m33,j:[],i:[],ti:[],ic:[]}
d_[x[34]]={}
var m34=function(e,s,r,gg){
var z=gz$gwx37_35()
var cVM=_v()
_(r,cVM)
if(_oz(z,0,e,s,gg)){cVM.wxVkey=1
var hWM=_v()
_(cVM,hWM)
if(_oz(z,1,e,s,gg)){hWM.wxVkey=1
}
else{hWM.wxVkey=2
var oXM=_n('view')
_rz(z,oXM,'class',2,e,s,gg)
var oZM=_v()
_(oXM,oZM)
if(_oz(z,3,e,s,gg)){oZM.wxVkey=1
var l1M=_v()
_(oZM,l1M)
var a2M=function(e4M,t3M,b5M,gg){
var x7M=_n('view')
_rz(z,x7M,'class',8,e4M,t3M,gg)
var o8M=_v()
_(x7M,o8M)
if(_oz(z,9,e4M,t3M,gg)){o8M.wxVkey=1
}
var f9M=_v()
_(x7M,f9M)
if(_oz(z,10,e4M,t3M,gg)){f9M.wxVkey=1
}
o8M.wxXCkey=1
f9M.wxXCkey=1
_(b5M,x7M)
return b5M
}
l1M.wxXCkey=2
_2z(z,6,a2M,e,s,gg,l1M,'item','_anonIdx2','cardNo')
}
else{oZM.wxVkey=2
}
oZM.wxXCkey=1
var cYM=_v()
_(oXM,cYM)
if(_oz(z,11,e,s,gg)){cYM.wxVkey=1
}
cYM.wxXCkey=1
_(hWM,oXM)
}
hWM.wxXCkey=1
}
cVM.wxXCkey=1
return r
}
e_[x[34]]={f:m34,j:[],i:[],ti:[],ic:[]}
d_[x[35]]={}
d_[x[35]]["renderMaterialPrivilegeBtn"]=function(e,s,r,gg){
var z=gz$gwx37_36()
var b=x[35]+':renderMaterialPrivilegeBtn'
r.wxVkey=b
gg.f=$gdc(f_["./pages/new_member/privilege/index.wxml"],"",1)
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
var m35=function(e,s,r,gg){
var z=gz$gwx37_36()
var hAN=_v()
_(r,hAN)
if(_oz(z,1,e,s,gg)){hAN.wxVkey=1
var oBN=_n('view')
_rz(z,oBN,'class',2,e,s,gg)
var cCN=_v()
_(oBN,cCN)
var oDN=function(aFN,lEN,tGN,gg){
var bIN=_mz(z,'view',['bindtap',7,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3,'id',4],[],aFN,lEN,gg)
var oJN=_v()
_(bIN,oJN)
if(_oz(z,12,aFN,lEN,gg)){oJN.wxVkey=1
}
oJN.wxXCkey=1
_(tGN,bIN)
return tGN
}
cCN.wxXCkey=2
_2z(z,5,oDN,e,s,gg,cCN,'item','index','$LS__temp4')
var xKN=_n('view')
_rz(z,xKN,'class',13,e,s,gg)
var oLN=_v()
_(xKN,oLN)
if(_oz(z,14,e,s,gg)){oLN.wxVkey=1
var hON=_v()
_(oLN,hON)
var oPN=function(oRN,cQN,lSN,gg){
var tUN=_n('view')
_rz(z,tUN,'class',19,oRN,cQN,gg)
var eVN=_v()
_(tUN,eVN)
if(_oz(z,20,oRN,cQN,gg)){eVN.wxVkey=1
}
var bWN=_v()
_(tUN,bWN)
if(_oz(z,21,oRN,cQN,gg)){bWN.wxVkey=1
}
var oXN=_v()
_(tUN,oXN)
if(_oz(z,22,oRN,cQN,gg)){oXN.wxVkey=1
}
eVN.wxXCkey=1
bWN.wxXCkey=1
oXN.wxXCkey=1
_(lSN,tUN)
return lSN
}
hON.wxXCkey=2
_2z(z,17,oPN,e,s,gg,hON,'p','index','$LS__temp14')
}
var fMN=_v()
_(xKN,fMN)
if(_oz(z,23,e,s,gg)){fMN.wxVkey=1
}
var cNN=_v()
_(xKN,cNN)
if(_oz(z,24,e,s,gg)){cNN.wxVkey=1
var xYN=_v()
_(cNN,xYN)
var oZN=_oz(z,26,e,s,gg)
var f1N=_gd(x[35],oZN,e_,d_)
if(f1N){
var c2N=_1z(z,25,e,s,gg) || {}
var cur_globalf=gg.f
xYN.wxXCkey=3
f1N(c2N,c2N,xYN,gg)
gg.f=cur_globalf
}
else _w(oZN,x[35],1,3810)
}
oLN.wxXCkey=1
fMN.wxXCkey=1
cNN.wxXCkey=1
_(oBN,xKN)
_(hAN,oBN)
}
hAN.wxXCkey=1
return r
}
e_[x[35]]={f:m35,j:[],i:[],ti:[],ic:[]}
d_[x[36]]={}
var m36=function(e,s,r,gg){
var z=gz$gwx37_37()
var o4N=_v()
_(r,o4N)
if(_oz(z,0,e,s,gg)){o4N.wxVkey=1
}
o4N.wxXCkey=1
return r
}
e_[x[36]]={f:m36,j:[],i:[],ti:[],ic:[]}
d_[x[37]]={}
var m37=function(e,s,r,gg){
var z=gz$gwx37_38()
var o6N=_v()
_(r,o6N)
if(_oz(z,0,e,s,gg)){o6N.wxVkey=1
var l7N=_n('ht-modal')
_rz(z,l7N,'compid',1,e,s,gg)
var a8N=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var t9N=_mz(z,'view',['catchtap',4,'class',1],[],e,s,gg)
var e0N=_v()
_(t9N,e0N)
if(_oz(z,6,e,s,gg)){e0N.wxVkey=1
var bAO=_n('countdownbox')
_rz(z,bAO,'compid',7,e,s,gg)
_(e0N,bAO)
}
e0N.wxXCkey=1
e0N.wxXCkey=3
_(a8N,t9N)
_(l7N,a8N)
_(o6N,l7N)
}
o6N.wxXCkey=1
o6N.wxXCkey=3
return r
}
e_[x[37]]={f:m37,j:[],i:[],ti:[],ic:[]}
d_[x[38]]={}
var m38=function(e,s,r,gg){
var z=gz$gwx37_39()
var xCO=_v()
_(r,xCO)
if(_oz(z,0,e,s,gg)){xCO.wxVkey=1
}
xCO.wxXCkey=1
return r
}
e_[x[38]]={f:m38,j:[],i:[],ti:[],ic:[]}
d_[x[39]]={}
var m39=function(e,s,r,gg){
var z=gz$gwx37_40()
var fEO=_v()
_(r,fEO)
if(_oz(z,0,e,s,gg)){fEO.wxVkey=1
var cFO=_n('ht-modal')
_rz(z,cFO,'compid',1,e,s,gg)
_(fEO,cFO)
}
fEO.wxXCkey=1
fEO.wxXCkey=3
return r
}
e_[x[39]]={f:m39,j:[],i:[],ti:[],ic:[]}
d_[x[40]]={}
var m40=function(e,s,r,gg){
var z=gz$gwx37_41()
var oHO=_v()
_(r,oHO)
if(_oz(z,0,e,s,gg)){oHO.wxVkey=1
var cIO=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var lKO=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var aLO=_v()
_(lKO,aLO)
if(_oz(z,5,e,s,gg)){aLO.wxVkey=1
}
var tMO=_v()
_(lKO,tMO)
if(_oz(z,6,e,s,gg)){tMO.wxVkey=1
var eNO=_mz(z,'view',['bindtap',7,'class',1],[],e,s,gg)
var bOO=_v()
_(eNO,bOO)
if(_oz(z,9,e,s,gg)){bOO.wxVkey=1
}
bOO.wxXCkey=1
_(tMO,eNO)
}
aLO.wxXCkey=1
tMO.wxXCkey=1
_(cIO,lKO)
var oJO=_v()
_(cIO,oJO)
if(_oz(z,10,e,s,gg)){oJO.wxVkey=1
var oPO=_v()
_(oJO,oPO)
var xQO=function(fSO,oRO,cTO,gg){
var oVO=_mz(z,'view',['bindtap',15,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3,'style',4],[],fSO,oRO,gg)
var cWO=_v()
_(oVO,cWO)
if(_oz(z,20,fSO,oRO,gg)){cWO.wxVkey=1
}
var oXO=_v()
_(oVO,oXO)
if(_oz(z,21,fSO,oRO,gg)){oXO.wxVkey=1
}
var lYO=_v()
_(oVO,lYO)
if(_oz(z,22,fSO,oRO,gg)){lYO.wxVkey=1
}
var aZO=_n('slot')
_(oVO,aZO)
cWO.wxXCkey=1
oXO.wxXCkey=1
lYO.wxXCkey=1
_(cTO,oVO)
return cTO
}
oPO.wxXCkey=2
_2z(z,13,xQO,e,s,gg,oPO,'item','index','$LS__temp8')
}
oJO.wxXCkey=1
_(oHO,cIO)
}
oHO.wxXCkey=1
return r
}
e_[x[40]]={f:m40,j:[],i:[],ti:[],ic:[]}
d_[x[41]]={}
d_[x[41]]["renderClosureToAuthorizedToast"]=function(e,s,r,gg){
var z=gz$gwx37_42()
var b=x[41]+':renderClosureToAuthorizedToast'
r.wxVkey=b
gg.f=$gdc(f_["./pages/new_member/student_member/index.wxml"],"",1)
if(p_[b]){_wl(b,x[41]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[41]]["renderClosureWeChatGuideModal"]=function(e,s,r,gg){
var z=gz$gwx37_42()
var b=x[41]+':renderClosureWeChatGuideModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/new_member/student_member/index.wxml"],"",1)
if(p_[b]){_wl(b,x[41]);return}
p_[b]=true
try{
var oB=_n('ht-modal')
_rz(z,oB,'compid',52,e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m41=function(e,s,r,gg){
var z=gz$gwx37_42()
var e2O=_v()
_(r,e2O)
if(_oz(z,0,e,s,gg)){e2O.wxVkey=1
var b3O=_v()
_(e2O,b3O)
if(_oz(z,1,e,s,gg)){b3O.wxVkey=1
}
else{b3O.wxVkey=2
var o4O=_n('login-wrapper-v-2')
_rz(z,o4O,'compid',2,e,s,gg)
var x5O=_n('view')
_rz(z,x5O,'class',3,e,s,gg)
var c8O=_mz(z,'scroll-view',['bindscroll',4,'class',1,'scrollY',2],[],e,s,gg)
var cAP=_n('navbar')
_rz(z,cAP,'compid',7,e,s,gg)
_(c8O,cAP)
var oBP=_n('urgent-notice')
_rz(z,oBP,'compid',8,e,s,gg)
_(c8O,oBP)
var lCP=_n('view')
_rz(z,lCP,'class',9,e,s,gg)
var aDP=_v()
_(lCP,aDP)
if(_oz(z,10,e,s,gg)){aDP.wxVkey=1
}
var tEP=_v()
_(lCP,tEP)
if(_oz(z,11,e,s,gg)){tEP.wxVkey=1
}
var eFP=_v()
_(lCP,eFP)
if(_oz(z,12,e,s,gg)){eFP.wxVkey=1
}
var bGP=_v()
_(lCP,bGP)
if(_oz(z,13,e,s,gg)){bGP.wxVkey=1
var oJP=_n('main-box')
_rz(z,oJP,'compid',14,e,s,gg)
var fKP=_v()
_(oJP,fKP)
if(_oz(z,15,e,s,gg)){fKP.wxVkey=1
var oNP=_n('countdownbox')
_rz(z,oNP,'compid',16,e,s,gg)
_(fKP,oNP)
}
var cLP=_v()
_(oJP,cLP)
if(_oz(z,17,e,s,gg)){cLP.wxVkey=1
}
var hMP=_v()
_(oJP,hMP)
if(_oz(z,18,e,s,gg)){hMP.wxVkey=1
}
fKP.wxXCkey=1
fKP.wxXCkey=3
cLP.wxXCkey=1
hMP.wxXCkey=1
_(bGP,oJP)
}
var cOP=_n('main-box')
_rz(z,cOP,'compid',19,e,s,gg)
_(lCP,cOP)
var oPP=_n('main-box')
_rz(z,oPP,'compid',20,e,s,gg)
_(lCP,oPP)
var oHP=_v()
_(lCP,oHP)
if(_oz(z,21,e,s,gg)){oHP.wxVkey=1
var lQP=_n('main-box')
_rz(z,lQP,'compid',22,e,s,gg)
_(oHP,lQP)
}
var xIP=_v()
_(lCP,xIP)
if(_oz(z,23,e,s,gg)){xIP.wxVkey=1
}
aDP.wxXCkey=1
tEP.wxXCkey=1
eFP.wxXCkey=1
bGP.wxXCkey=1
bGP.wxXCkey=3
oHP.wxXCkey=1
oHP.wxXCkey=3
xIP.wxXCkey=1
_(c8O,lCP)
var h9O=_v()
_(c8O,h9O)
if(_oz(z,24,e,s,gg)){h9O.wxVkey=1
var aRP=_mz(z,'view',['bindtap',25,'class',1],[],e,s,gg)
var tSP=_v()
_(aRP,tSP)
if(_oz(z,27,e,s,gg)){tSP.wxVkey=1
}
var eTP=_v()
_(aRP,eTP)
if(_oz(z,28,e,s,gg)){eTP.wxVkey=1
var oVP=_v()
_(eTP,oVP)
var xWP=_oz(z,30,e,s,gg)
var oXP=_gd(x[41],xWP,e_,d_)
if(oXP){
var fYP=_1z(z,29,e,s,gg) || {}
var cur_globalf=gg.f
oVP.wxXCkey=3
oXP(fYP,fYP,oVP,gg)
gg.f=cur_globalf
}
else _w(xWP,x[41],1,2685)
}
var bUP=_v()
_(aRP,bUP)
if(_oz(z,31,e,s,gg)){bUP.wxVkey=1
var cZP=_v()
_(bUP,cZP)
if(_oz(z,32,e,s,gg)){cZP.wxVkey=1
}
var h1P=_v()
_(bUP,h1P)
if(_oz(z,33,e,s,gg)){h1P.wxVkey=1
}
cZP.wxXCkey=1
h1P.wxXCkey=1
}
tSP.wxXCkey=1
eTP.wxXCkey=1
bUP.wxXCkey=1
_(h9O,aRP)
}
var o0O=_v()
_(c8O,o0O)
if(_oz(z,34,e,s,gg)){o0O.wxVkey=1
var o2P=_v()
_(o0O,o2P)
var c3P=_oz(z,36,e,s,gg)
var o4P=_gd(x[41],c3P,e_,d_)
if(o4P){
var l5P=_1z(z,35,e,s,gg) || {}
var cur_globalf=gg.f
o2P.wxXCkey=3
o4P(l5P,l5P,o2P,gg)
gg.f=cur_globalf
}
else _w(c3P,x[41],1,3356)
}
h9O.wxXCkey=1
o0O.wxXCkey=1
_(x5O,c8O)
var o6O=_v()
_(x5O,o6O)
if(_oz(z,37,e,s,gg)){o6O.wxVkey=1
var a6P=_n('coupon-limit-modal')
_rz(z,a6P,'compid',38,e,s,gg)
_(o6O,a6P)
}
var t7P=_n('auth-react-model')
_rz(z,t7P,'compid',39,e,s,gg)
_(x5O,t7P)
var e8P=_mz(z,'student-verify',['__fn_onauth',40,'__fn_onclose',1,'__fn_onreject',2,'bindauth',3,'bindclose',4,'bindreject',5,'isQuick',6,'show',7],[],e,s,gg)
_(x5O,e8P)
var f7O=_v()
_(x5O,f7O)
if(_oz(z,48,e,s,gg)){f7O.wxVkey=1
var b9P=_n('subscribe-modal')
_rz(z,b9P,'compid',49,e,s,gg)
_(f7O,b9P)
}
o6O.wxXCkey=1
o6O.wxXCkey=3
f7O.wxXCkey=1
f7O.wxXCkey=3
_(o4O,x5O)
_(b3O,o4O)
}
b3O.wxXCkey=1
b3O.wxXCkey=3
}
e2O.wxXCkey=1
e2O.wxXCkey=3
return r
}
e_[x[41]]={f:m41,j:[],i:[],ti:[],ic:[]}
d_[x[42]]={}
var m42=function(e,s,r,gg){
var z=gz$gwx37_43()
var xAQ=_v()
_(r,xAQ)
if(_oz(z,0,e,s,gg)){xAQ.wxVkey=1
var oBQ=_n('navbar')
_rz(z,oBQ,'compid',1,e,s,gg)
_(xAQ,oBQ)
}
xAQ.wxXCkey=1
xAQ.wxXCkey=3
return r
}
e_[x[42]]={f:m42,j:[],i:[],ti:[],ic:[]}
d_[x[43]]={}
var m43=function(e,s,r,gg){
var z=gz$gwx37_44()
var cDQ=_v()
_(r,cDQ)
if(_oz(z,0,e,s,gg)){cDQ.wxVkey=1
var hEQ=_mz(z,'scroll-view',['bindscroll',1,'bounces',1,'class',2,'scrollY',3],[],e,s,gg)
var oFQ=_n('navbar')
_rz(z,oFQ,'compid',5,e,s,gg)
_(hEQ,oFQ)
_(cDQ,hEQ)
}
cDQ.wxXCkey=1
cDQ.wxXCkey=3
return r
}
e_[x[43]]={f:m43,j:[],i:[],ti:[],ic:[]}
d_[x[44]]={}
var m44=function(e,s,r,gg){
var z=gz$gwx37_45()
var oHQ=_v()
_(r,oHQ)
if(_oz(z,0,e,s,gg)){oHQ.wxVkey=1
var lIQ=_n('ht-modal')
_rz(z,lIQ,'compid',1,e,s,gg)
var aJQ=_v()
_(lIQ,aJQ)
if(_oz(z,2,e,s,gg)){aJQ.wxVkey=1
}
aJQ.wxXCkey=1
_(oHQ,lIQ)
}
oHQ.wxXCkey=1
oHQ.wxXCkey=3
return r
}
e_[x[44]]={f:m44,j:[],i:[],ti:[],ic:[]}
d_[x[45]]={}
var m45=function(e,s,r,gg){
var z=gz$gwx37_46()
var eLQ=_v()
_(r,eLQ)
if(_oz(z,0,e,s,gg)){eLQ.wxVkey=1
var bMQ=_v()
_(eLQ,bMQ)
if(_oz(z,1,e,s,gg)){bMQ.wxVkey=1
}
bMQ.wxXCkey=1
}
eLQ.wxXCkey=1
return r
}
e_[x[45]]={f:m45,j:[],i:[],ti:[],ic:[]}
d_[x[46]]={}
var m46=function(e,s,r,gg){
var z=gz$gwx37_47()
var xOQ=_v()
_(r,xOQ)
if(_oz(z,0,e,s,gg)){xOQ.wxVkey=1
var oPQ=_n('view')
_rz(z,oPQ,'class',1,e,s,gg)
var fQQ=_v()
_(oPQ,fQQ)
if(_oz(z,2,e,s,gg)){fQQ.wxVkey=1
}
var cRQ=_v()
_(oPQ,cRQ)
if(_oz(z,3,e,s,gg)){cRQ.wxVkey=1
}
var hSQ=_mz(z,'student-verify',['__fn_onauth',4,'__fn_onclose',1,'__fn_onreject',2,'bindauth',3,'bindclose',4,'bindreject',5,'show',6],[],e,s,gg)
_(oPQ,hSQ)
fQQ.wxXCkey=1
cRQ.wxXCkey=1
_(xOQ,oPQ)
}
xOQ.wxXCkey=1
xOQ.wxXCkey=3
return r
}
e_[x[46]]={f:m46,j:[],i:[],ti:[],ic:[]}
d_[x[47]]={}
var m47=function(e,s,r,gg){
var z=gz$gwx37_48()
var cUQ=_v()
_(r,cUQ)
if(_oz(z,0,e,s,gg)){cUQ.wxVkey=1
var oVQ=_n('view')
_rz(z,oVQ,'class',1,e,s,gg)
var aXQ=_n('view')
_rz(z,aXQ,'class',2,e,s,gg)
var tYQ=_v()
_(aXQ,tYQ)
if(_oz(z,3,e,s,gg)){tYQ.wxVkey=1
}
var b1Q=_v()
_(aXQ,b1Q)
if(_oz(z,4,e,s,gg)){b1Q.wxVkey=1
var o2Q=_mz(z,'view',['bindtap',5,'class',1],[],e,s,gg)
var x3Q=_v()
_(o2Q,x3Q)
if(_oz(z,7,e,s,gg)){x3Q.wxVkey=1
}
x3Q.wxXCkey=1
_(b1Q,o2Q)
}
else{b1Q.wxVkey=2
}
b1Q.wxXCkey=1
var eZQ=_v()
_(aXQ,eZQ)
if(_oz(z,8,e,s,gg)){eZQ.wxVkey=1
}
tYQ.wxXCkey=1
eZQ.wxXCkey=1
_(oVQ,aXQ)
var lWQ=_v()
_(oVQ,lWQ)
if(_oz(z,9,e,s,gg)){lWQ.wxVkey=1
var o4Q=_n('assist-com')
_rz(z,o4Q,'compid',10,e,s,gg)
_(lWQ,o4Q)
}
lWQ.wxXCkey=1
lWQ.wxXCkey=3
_(cUQ,oVQ)
}
cUQ.wxXCkey=1
cUQ.wxXCkey=3
return r
}
e_[x[47]]={f:m47,j:[],i:[],ti:[],ic:[]}
d_[x[48]]={}
var m48=function(e,s,r,gg){
var z=gz$gwx37_49()
var c6Q=_v()
_(r,c6Q)
if(_oz(z,0,e,s,gg)){c6Q.wxVkey=1
var h7Q=_n('ht-modal')
_rz(z,h7Q,'compid',1,e,s,gg)
_(c6Q,h7Q)
}
c6Q.wxXCkey=1
c6Q.wxXCkey=3
return r
}
e_[x[48]]={f:m48,j:[],i:[],ti:[],ic:[]}
d_[x[49]]={}
d_[x[49]]["renderClosureActivityEndOrNotStart"]=function(e,s,r,gg){
var z=gz$gwx37_50()
var b=x[49]+':renderClosureActivityEndOrNotStart'
r.wxVkey=b
gg.f=$gdc(f_["./pages/new_member/student_member/student_fission/index.wxml"],"",1)
if(p_[b]){_wl(b,x[49]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,24,e,s,gg)){oB.wxVkey=1
var xC=_n('alert-modal')
_rz(z,xC,'compid',25,e,s,gg)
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
d_[x[49]]["renderClosureClientSuccessModal"]=function(e,s,r,gg){
var z=gz$gwx37_50()
var b=x[49]+':renderClosureClientSuccessModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/new_member/student_member/student_fission/index.wxml"],"",1)
if(p_[b]){_wl(b,x[49]);return}
p_[b]=true
try{
var oB=_n('ht-modal')
_rz(z,oB,'compid',27,e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m49=function(e,s,r,gg){
var z=gz$gwx37_50()
var c9Q=_v()
_(r,c9Q)
if(_oz(z,0,e,s,gg)){c9Q.wxVkey=1
var o0Q=_n('login-wrapper-v-2')
_rz(z,o0Q,'compid',1,e,s,gg)
var lAR=_v()
_(o0Q,lAR)
if(_oz(z,2,e,s,gg)){lAR.wxVkey=1
}
else{lAR.wxVkey=2
var aBR=_n('navbar')
_rz(z,aBR,'compid',3,e,s,gg)
_(lAR,aBR)
var tCR=_v()
_(lAR,tCR)
if(_oz(z,4,e,s,gg)){tCR.wxVkey=1
var eDR=_v()
_(tCR,eDR)
var bER=_oz(z,6,e,s,gg)
var oFR=_gd(x[49],bER,e_,d_)
if(oFR){
var xGR=_1z(z,5,e,s,gg) || {}
var cur_globalf=gg.f
eDR.wxXCkey=3
oFR(xGR,xGR,eDR,gg)
gg.f=cur_globalf
}
else _w(bER,x[49],1,298)
}
else{tCR.wxVkey=2
var hKR=_mz(z,'scroll-view',['bindscroll',7,'bounces',1,'class',2,'scrollY',3],[],e,s,gg)
var cMR=_v()
_(hKR,cMR)
if(_oz(z,11,e,s,gg)){cMR.wxVkey=1
var oNR=_n('host-student')
_rz(z,oNR,'compid',12,e,s,gg)
_(cMR,oNR)
}
else{cMR.wxVkey=2
var lOR=_n('client-student')
_rz(z,lOR,'compid',13,e,s,gg)
_(cMR,lOR)
}
cMR.wxXCkey=1
cMR.wxXCkey=3
cMR.wxXCkey=3
var oLR=_v()
_(hKR,oLR)
if(_oz(z,14,e,s,gg)){oLR.wxVkey=1
}
oLR.wxXCkey=1
_(tCR,hKR)
var oHR=_v()
_(tCR,oHR)
if(_oz(z,15,e,s,gg)){oHR.wxVkey=1
var aPR=_n('share-modal')
_rz(z,aPR,'compid',16,e,s,gg)
_(oHR,aPR)
}
var fIR=_v()
_(tCR,fIR)
if(_oz(z,17,e,s,gg)){fIR.wxVkey=1
var tQR=_v()
_(fIR,tQR)
var eRR=_oz(z,19,e,s,gg)
var bSR=_gd(x[49],eRR,e_,d_)
if(bSR){
var oTR=_1z(z,18,e,s,gg) || {}
var cur_globalf=gg.f
tQR.wxXCkey=3
bSR(oTR,oTR,tQR,gg)
gg.f=cur_globalf
}
else _w(eRR,x[49],1,1016)
}
var cJR=_v()
_(tCR,cJR)
if(_oz(z,20,e,s,gg)){cJR.wxVkey=1
var xUR=_n('alert-modal')
_rz(z,xUR,'compid',21,e,s,gg)
_(cJR,xUR)
}
oHR.wxXCkey=1
oHR.wxXCkey=3
fIR.wxXCkey=1
cJR.wxXCkey=1
cJR.wxXCkey=3
}
tCR.wxXCkey=1
tCR.wxXCkey=3
var oVR=_n('subscribe-modal')
_rz(z,oVR,'compid',22,e,s,gg)
_(lAR,oVR)
}
lAR.wxXCkey=1
lAR.wxXCkey=3
_(c9Q,o0Q)
}
c9Q.wxXCkey=1
c9Q.wxXCkey=3
return r
}
e_[x[49]]={f:m49,j:[],i:[],ti:[],ic:[]}
d_[x[50]]={}
var m50=function(e,s,r,gg){
var z=gz$gwx37_51()
var cXR=_v()
_(r,cXR)
if(_oz(z,0,e,s,gg)){cXR.wxVkey=1
var hYR=_n('ht-modal')
_rz(z,hYR,'compid',1,e,s,gg)
var oZR=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var c1R=_v()
_(oZR,c1R)
if(_oz(z,4,e,s,gg)){c1R.wxVkey=1
}
var o2R=_v()
_(oZR,o2R)
if(_oz(z,5,e,s,gg)){o2R.wxVkey=1
}
c1R.wxXCkey=1
o2R.wxXCkey=1
_(hYR,oZR)
_(cXR,hYR)
}
cXR.wxXCkey=1
cXR.wxXCkey=3
return r
}
e_[x[50]]={f:m50,j:[],i:[],ti:[],ic:[]}
d_[x[51]]={}
var m51=function(e,s,r,gg){
var z=gz$gwx37_52()
var a4R=_v()
_(r,a4R)
if(_oz(z,0,e,s,gg)){a4R.wxVkey=1
var t5R=_n('ht-modal')
_rz(z,t5R,'compid',1,e,s,gg)
var e6R=_v()
_(t5R,e6R)
if(_oz(z,2,e,s,gg)){e6R.wxVkey=1
}
e6R.wxXCkey=1
_(a4R,t5R)
}
a4R.wxXCkey=1
a4R.wxXCkey=3
return r
}
e_[x[51]]={f:m51,j:[],i:[],ti:[],ic:[]}
d_[x[52]]={}
var m52=function(e,s,r,gg){
var z=gz$gwx37_53()
var o8R=_v()
_(r,o8R)
if(_oz(z,0,e,s,gg)){o8R.wxVkey=1
}
o8R.wxXCkey=1
return r
}
e_[x[52]]={f:m52,j:[],i:[],ti:[],ic:[]}
d_[x[53]]={}
var m53=function(e,s,r,gg){
var z=gz$gwx37_54()
var o0R=_v()
_(r,o0R)
if(_oz(z,0,e,s,gg)){o0R.wxVkey=1
var fAS=_n('ht-modal')
_rz(z,fAS,'compid',1,e,s,gg)
_(o0R,fAS)
}
o0R.wxXCkey=1
o0R.wxXCkey=3
return r
}
e_[x[53]]={f:m53,j:[],i:[],ti:[],ic:[]}
d_[x[54]]={}
var m54=function(e,s,r,gg){
var z=gz$gwx37_55()
var hCS=_v()
_(r,hCS)
if(_oz(z,0,e,s,gg)){hCS.wxVkey=1
var oDS=_v()
_(hCS,oDS)
if(_oz(z,1,e,s,gg)){oDS.wxVkey=1
}
else{oDS.wxVkey=2
var cES=_mz(z,'swiper',['bindchange',2,'class',1,'current',2,'nextMargin',3,'previousMargin',4],[],e,s,gg)
var oFS=_v()
_(cES,oFS)
var lGS=function(tIS,aHS,eJS,gg){
var oLS=_v()
_(eJS,oLS)
if(_oz(z,11,tIS,aHS,gg)){oLS.wxVkey=1
}
oLS.wxXCkey=1
return eJS
}
oFS.wxXCkey=2
_2z(z,9,lGS,e,s,gg,oFS,'item','index','$LS__temp3')
_(oDS,cES)
}
oDS.wxXCkey=1
}
hCS.wxXCkey=1
return r
}
e_[x[54]]={f:m54,j:[],i:[],ti:[],ic:[]}
d_[x[55]]={}
var m55=function(e,s,r,gg){
var z=gz$gwx37_56()
var oNS=_v()
_(r,oNS)
if(_oz(z,0,e,s,gg)){oNS.wxVkey=1
var fOS=_n('content-sheet')
_rz(z,fOS,'compid',1,e,s,gg)
var cPS=_v()
_(fOS,cPS)
if(_oz(z,2,e,s,gg)){cPS.wxVkey=1
var hQS=_v()
_(cPS,hQS)
var oRS=function(oTS,cSS,lUS,gg){
var tWS=_mz(z,'view',['bindtap',7,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3],[],oTS,cSS,gg)
var eXS=_v()
_(tWS,eXS)
if(_oz(z,11,oTS,cSS,gg)){eXS.wxVkey=1
}
eXS.wxXCkey=1
_(lUS,tWS)
return lUS
}
hQS.wxXCkey=2
_2z(z,5,oRS,e,s,gg,hQS,'item','index','$LS__temp5')
}
cPS.wxXCkey=1
_(oNS,fOS)
}
oNS.wxXCkey=1
oNS.wxXCkey=3
return r
}
e_[x[55]]={f:m55,j:[],i:[],ti:[],ic:[]}
d_[x[56]]={}
var m56=function(e,s,r,gg){
var z=gz$gwx37_57()
var oZS=_v()
_(r,oZS)
if(_oz(z,0,e,s,gg)){oZS.wxVkey=1
var x1S=_n('view')
_rz(z,x1S,'class',1,e,s,gg)
var o2S=_v()
_(x1S,o2S)
if(_oz(z,2,e,s,gg)){o2S.wxVkey=1
}
var f3S=_v()
_(x1S,f3S)
if(_oz(z,3,e,s,gg)){f3S.wxVkey=1
var c4S=_v()
_(f3S,c4S)
var h5S=function(c7S,o6S,o8S,gg){
var a0S=_n('view')
_rz(z,a0S,'class',8,c7S,o6S,gg)
var tAT=_v()
_(a0S,tAT)
if(_oz(z,9,c7S,o6S,gg)){tAT.wxVkey=1
}
var eBT=_v()
_(a0S,eBT)
if(_oz(z,10,c7S,o6S,gg)){eBT.wxVkey=1
}
tAT.wxXCkey=1
eBT.wxXCkey=1
_(o8S,a0S)
return o8S
}
c4S.wxXCkey=2
_2z(z,6,h5S,e,s,gg,c4S,'record','i','cardNo')
}
var bCT=_n('share-modal')
_rz(z,bCT,'compid',11,e,s,gg)
_(x1S,bCT)
o2S.wxXCkey=1
f3S.wxXCkey=1
_(oZS,x1S)
}
oZS.wxXCkey=1
oZS.wxXCkey=3
return r
}
e_[x[56]]={f:m56,j:[],i:[],ti:[],ic:[]}
d_[x[57]]={}
var m57=function(e,s,r,gg){
var z=gz$gwx37_58()
var xET=_v()
_(r,xET)
if(_oz(z,0,e,s,gg)){xET.wxVkey=1
var oFT=_n('view')
_rz(z,oFT,'class',1,e,s,gg)
var fGT=_v()
_(oFT,fGT)
if(_oz(z,2,e,s,gg)){fGT.wxVkey=1
}
var cHT=_v()
_(oFT,cHT)
if(_oz(z,3,e,s,gg)){cHT.wxVkey=1
var hIT=_v()
_(cHT,hIT)
var oJT=function(oLT,cKT,lMT,gg){
var tOT=_v()
_(lMT,tOT)
if(_oz(z,8,oLT,cKT,gg)){tOT.wxVkey=1
}
tOT.wxXCkey=1
return lMT
}
hIT.wxXCkey=2
_2z(z,6,oJT,e,s,gg,hIT,'v','n','$LS__temp2')
}
fGT.wxXCkey=1
cHT.wxXCkey=1
_(xET,oFT)
}
xET.wxXCkey=1
return r
}
e_[x[57]]={f:m57,j:[],i:[],ti:[],ic:[]}
d_[x[58]]={}
var m58=function(e,s,r,gg){
var z=gz$gwx37_59()
var bQT=_v()
_(r,bQT)
if(_oz(z,0,e,s,gg)){bQT.wxVkey=1
var oRT=_v()
_(bQT,oRT)
var xST=function(fUT,oTT,cVT,gg){
var oXT=_mz(z,'view',['bindtap',5,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3],[],fUT,oTT,gg)
var cYT=_v()
_(oXT,cYT)
if(_oz(z,9,fUT,oTT,gg)){cYT.wxVkey=1
}
cYT.wxXCkey=1
_(cVT,oXT)
return cVT
}
oRT.wxXCkey=2
_2z(z,3,xST,e,s,gg,oRT,'data','index','$LS__temp2')
}
bQT.wxXCkey=1
return r
}
e_[x[58]]={f:m58,j:[],i:[],ti:[],ic:[]}
d_[x[59]]={}
var m59=function(e,s,r,gg){
var z=gz$gwx37_60()
var l1T=_v()
_(r,l1T)
if(_oz(z,0,e,s,gg)){l1T.wxVkey=1
}
l1T.wxXCkey=1
return r
}
e_[x[59]]={f:m59,j:[],i:[],ti:[],ic:[]}
d_[x[60]]={}
d_[x[60]]["renderHeader"]=function(e,s,r,gg){
var z=gz$gwx37_61()
var b=x[60]+':renderHeader'
r.wxVkey=b
gg.f=$gdc(f_["./pages/new_member/vip_experience/vip_experience.wxml"],"",1)
if(p_[b]){_wl(b,x[60]);return}
p_[b]=true
try{
var oB=_n('navbar')
_rz(z,oB,'compid',23,e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m60=function(e,s,r,gg){
var z=gz$gwx37_61()
var t3T=_v()
_(r,t3T)
if(_oz(z,0,e,s,gg)){t3T.wxVkey=1
var e4T=_n('login-wrapper')
_rz(z,e4T,'compid',1,e,s,gg)
var b5T=_n('view')
_rz(z,b5T,'class',2,e,s,gg)
var o6T=_mz(z,'scroll-view',['bounces',3,'class',1,'scrollY',2],[],e,s,gg)
var x7T=_v()
_(o6T,x7T)
var o8T=_oz(z,7,e,s,gg)
var f9T=_gd(x[60],o8T,e_,d_)
if(f9T){
var c0T=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
x7T.wxXCkey=3
f9T(c0T,c0T,x7T,gg)
gg.f=cur_globalf
}
else _w(o8T,x[60],1,179)
var hAU=_n('view')
_rz(z,hAU,'class',8,e,s,gg)
var cCU=_v()
_(hAU,cCU)
if(_oz(z,9,e,s,gg)){cCU.wxVkey=1
var oDU=_n('vip-user')
_rz(z,oDU,'compid',10,e,s,gg)
_(cCU,oDU)
}
else{cCU.wxVkey=2
var lEU=_n('tab-component')
_rz(z,lEU,'compid',11,e,s,gg)
_(cCU,lEU)
}
cCU.wxXCkey=1
cCU.wxXCkey=3
cCU.wxXCkey=3
var aFU=_n('card')
_rz(z,aFU,'compid',12,e,s,gg)
_(hAU,aFU)
var oBU=_v()
_(hAU,oBU)
if(_oz(z,13,e,s,gg)){oBU.wxVkey=1
var tGU=_n('sending-float')
_rz(z,tGU,'compid',14,e,s,gg)
_(oBU,tGU)
}
var eHU=_n('vip-info')
_rz(z,eHU,'compid',15,e,s,gg)
_(hAU,eHU)
var bIU=_n('rule-intro')
_rz(z,bIU,'compid',16,e,s,gg)
_(hAU,bIU)
oBU.wxXCkey=1
oBU.wxXCkey=3
_(o6T,hAU)
var oJU=_n('vip-bottom')
_rz(z,oJU,'compid',17,e,s,gg)
_(o6T,oJU)
var xKU=_n('share-modal')
_rz(z,xKU,'compid',18,e,s,gg)
_(o6T,xKU)
var oLU=_n('ht-modal')
_rz(z,oLU,'compid',19,e,s,gg)
_(o6T,oLU)
_(b5T,o6T)
var fMU=_n('card-select-modal')
_rz(z,fMU,'compid',20,e,s,gg)
_(b5T,fMU)
var cNU=_n('active-success-modal')
_rz(z,cNU,'compid',21,e,s,gg)
_(b5T,cNU)
_(e4T,b5T)
_(t3T,e4T)
}
t3T.wxXCkey=1
t3T.wxXCkey=3
return r
}
e_[x[60]]={f:m60,j:[],i:[],ti:[],ic:[]}
d_[x[61]]={}
var m61=function(e,s,r,gg){
var z=gz$gwx37_62()
var oPU=_v()
_(r,oPU)
if(_oz(z,0,e,s,gg)){oPU.wxVkey=1
var cQU=_v()
_(oPU,cQU)
var oRU=function(aTU,lSU,tUU,gg){
var bWU=_v()
_(tUU,bWU)
if(_oz(z,5,aTU,lSU,gg)){bWU.wxVkey=1
var oXU=_v()
_(bWU,oXU)
if(_oz(z,6,aTU,lSU,gg)){oXU.wxVkey=1
}
oXU.wxXCkey=1
}
bWU.wxXCkey=1
return tUU
}
cQU.wxXCkey=2
_2z(z,3,oRU,e,s,gg,cQU,'v','n','$LS__temp2')
}
oPU.wxXCkey=1
return r
}
e_[x[61]]={f:m61,j:[],i:[],ti:[],ic:[]}
d_[x[62]]={}
var m62=function(e,s,r,gg){
var z=gz$gwx37_63()
var oZU=_v()
_(r,oZU)
if(_oz(z,0,e,s,gg)){oZU.wxVkey=1
var f1U=_v()
_(oZU,f1U)
if(_oz(z,1,e,s,gg)){f1U.wxVkey=1
}
f1U.wxXCkey=1
}
oZU.wxXCkey=1
return r
}
e_[x[62]]={f:m62,j:[],i:[],ti:[],ic:[]}
d_[x[63]]={}
var m63=function(e,s,r,gg){
var z=gz$gwx37_64()
var h3U=_v()
_(r,h3U)
if(_oz(z,0,e,s,gg)){h3U.wxVkey=1
var o4U=_v()
_(h3U,o4U)
if(_oz(z,1,e,s,gg)){o4U.wxVkey=1
}
else{o4U.wxVkey=2
var c5U=_mz(z,'scroll-view',['class',2,'scrollY',1],[],e,s,gg)
var l7U=_n('navbar')
_rz(z,l7U,'compid',4,e,s,gg)
_(c5U,l7U)
var o6U=_v()
_(c5U,o6U)
if(_oz(z,5,e,s,gg)){o6U.wxVkey=1
var a8U=_v()
_(o6U,a8U)
var t9U=function(bAV,e0U,oBV,gg){
var oDV=_v()
_(oBV,oDV)
if(_oz(z,10,bAV,e0U,gg)){oDV.wxVkey=1
}
oDV.wxXCkey=1
return oBV
}
a8U.wxXCkey=2
_2z(z,8,t9U,e,s,gg,a8U,'v','i','$LS__temp3')
}
var fEV=_n('ht-modal')
_rz(z,fEV,'compid',11,e,s,gg)
var cFV=_mz(z,'view',['catchtouchmove',12,'class',1],[],e,s,gg)
var hGV=_mz(z,'view',['bindtap',14,'class',1],[],e,s,gg)
var oHV=_n('heytea-image')
_rz(z,oHV,'compid',16,e,s,gg)
_(hGV,oHV)
_(cFV,hGV)
_(fEV,cFV)
_(c5U,fEV)
o6U.wxXCkey=1
_(o4U,c5U)
}
o4U.wxXCkey=1
o4U.wxXCkey=3
}
h3U.wxXCkey=1
h3U.wxXCkey=3
return r
}
e_[x[63]]={f:m63,j:[],i:[],ti:[],ic:[]}
d_[x[64]]={}
var m64=function(e,s,r,gg){
var z=gz$gwx37_65()
var oJV=_v()
_(r,oJV)
if(_oz(z,0,e,s,gg)){oJV.wxVkey=1
var lKV=_n('loading')
_rz(z,lKV,'compid',1,e,s,gg)
_(oJV,lKV)
}
oJV.wxXCkey=1
oJV.wxXCkey=3
return r
}
e_[x[64]]={f:m64,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['pages/new_member/login_wrapper_v2/index.json'] = {"component":true,"usingComponents":{"maintain":"../../../components/common/maintain","ht-modal":"../../../components/modal/modal","login-phone-sms-code":"./login_phone_smscode","login-bind-phone":"./login_bind_phone"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/login_wrapper_v2/index.wxml'] = [$gwx37, './pages/new_member/login_wrapper_v2/index.wxml'];else __wxAppCode__['pages/new_member/login_wrapper_v2/index.wxml'] = $gwx37( './pages/new_member/login_wrapper_v2/index.wxml' );
		__wxAppCode__['pages/new_member/login_wrapper_v2/login_bind_phone.json'] = {"component":true,"usingComponents":{"protocol-tip":"../../../components/login_modal/protocol_tip","unbind-box":"./unbind_box","ht-modal":"../../../components/modal/modal","service-content":"../../../components/service_content/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/login_wrapper_v2/login_bind_phone.wxml'] = [$gwx37, './pages/new_member/login_wrapper_v2/login_bind_phone.wxml'];else __wxAppCode__['pages/new_member/login_wrapper_v2/login_bind_phone.wxml'] = $gwx37( './pages/new_member/login_wrapper_v2/login_bind_phone.wxml' );
		__wxAppCode__['pages/new_member/login_wrapper_v2/login_phone_smscode.json'] = {"component":true,"usingComponents":{"protocol-tip":"../../../components/login_modal/protocol_tip","unbind-box":"./unbind_box","ht-modal":"../../../components/modal/modal","service-content":"../../../components/service_content/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/login_wrapper_v2/login_phone_smscode.wxml'] = [$gwx37, './pages/new_member/login_wrapper_v2/login_phone_smscode.wxml'];else __wxAppCode__['pages/new_member/login_wrapper_v2/login_phone_smscode.wxml'] = $gwx37( './pages/new_member/login_wrapper_v2/login_phone_smscode.wxml' );
		__wxAppCode__['pages/new_member/login_wrapper_v2/unbind_box.json'] = {"component":true,"usingComponents":{"service-content":"../../../components/service_content/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/login_wrapper_v2/unbind_box.wxml'] = [$gwx37, './pages/new_member/login_wrapper_v2/unbind_box.wxml'];else __wxAppCode__['pages/new_member/login_wrapper_v2/unbind_box.wxml'] = $gwx37( './pages/new_member/login_wrapper_v2/unbind_box.wxml' );
		__wxAppCode__['pages/new_member/member_center/_member_center/CardProgress/CardProgress.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/member_center/_member_center/CardProgress/CardProgress.wxml'] = [$gwx37, './pages/new_member/member_center/_member_center/CardProgress/CardProgress.wxml'];else __wxAppCode__['pages/new_member/member_center/_member_center/CardProgress/CardProgress.wxml'] = $gwx37( './pages/new_member/member_center/_member_center/CardProgress/CardProgress.wxml' );
		__wxAppCode__['pages/new_member/member_center/_member_center/ExtraPrograssPlanet/ExtraPrograssPlanet.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/member_center/_member_center/ExtraPrograssPlanet/ExtraPrograssPlanet.wxml'] = [$gwx37, './pages/new_member/member_center/_member_center/ExtraPrograssPlanet/ExtraPrograssPlanet.wxml'];else __wxAppCode__['pages/new_member/member_center/_member_center/ExtraPrograssPlanet/ExtraPrograssPlanet.wxml'] = $gwx37( './pages/new_member/member_center/_member_center/ExtraPrograssPlanet/ExtraPrograssPlanet.wxml' );
		__wxAppCode__['pages/new_member/member_center/_member_center/LevelDescModal/index.json'] = {"component":true,"usingComponents":{"content-sheet":"../../../../../components/content_sheet/content_sheet","icon-image":"../../../../../components/icon/icon_image"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/member_center/_member_center/LevelDescModal/index.wxml'] = [$gwx37, './pages/new_member/member_center/_member_center/LevelDescModal/index.wxml'];else __wxAppCode__['pages/new_member/member_center/_member_center/LevelDescModal/index.wxml'] = $gwx37( './pages/new_member/member_center/_member_center/LevelDescModal/index.wxml' );
		__wxAppCode__['pages/new_member/member_center/_member_center/MemberCenterNavbar/MemberCenterNavbar.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/member_center/_member_center/MemberCenterNavbar/MemberCenterNavbar.wxml'] = [$gwx37, './pages/new_member/member_center/_member_center/MemberCenterNavbar/MemberCenterNavbar.wxml'];else __wxAppCode__['pages/new_member/member_center/_member_center/MemberCenterNavbar/MemberCenterNavbar.wxml'] = $gwx37( './pages/new_member/member_center/_member_center/MemberCenterNavbar/MemberCenterNavbar.wxml' );
		__wxAppCode__['pages/new_member/member_center/_member_center/SwiperCard/SwiperCard.json'] = {"component":true,"usingComponents":{"card-progress":"../CardProgress/CardProgress"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/member_center/_member_center/SwiperCard/SwiperCard.wxml'] = [$gwx37, './pages/new_member/member_center/_member_center/SwiperCard/SwiperCard.wxml'];else __wxAppCode__['pages/new_member/member_center/_member_center/SwiperCard/SwiperCard.wxml'] = $gwx37( './pages/new_member/member_center/_member_center/SwiperCard/SwiperCard.wxml' );
		__wxAppCode__['pages/new_member/member_center/_member_center/benefit_item/benefit_item.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/member_center/_member_center/benefit_item/benefit_item.wxml'] = [$gwx37, './pages/new_member/member_center/_member_center/benefit_item/benefit_item.wxml'];else __wxAppCode__['pages/new_member/member_center/_member_center/benefit_item/benefit_item.wxml'] = $gwx37( './pages/new_member/member_center/_member_center/benefit_item/benefit_item.wxml' );
		__wxAppCode__['pages/new_member/member_center/_member_center/student_member/card/Card.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/member_center/_member_center/student_member/card/Card.wxml'] = [$gwx37, './pages/new_member/member_center/_member_center/student_member/card/Card.wxml'];else __wxAppCode__['pages/new_member/member_center/_member_center/student_member/card/Card.wxml'] = $gwx37( './pages/new_member/member_center/_member_center/student_member/card/Card.wxml' );
		__wxAppCode__['pages/new_member/member_center/_member_center/student_member/index.json'] = {"component":true,"usingComponents":{"card":"./card/Card","main-box":"../../../student_member/_student_member/MainBox/MainBox","countdownbox":"../../../student_member/_student_member/Countdownbox/index","coupon-limit-modal":"../../../student_member/_student_member/CouponLimitModal/CouponLimitModal","ht-modal":"../../../../../components/modal/modal"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/member_center/_member_center/student_member/index.wxml'] = [$gwx37, './pages/new_member/member_center/_member_center/student_member/index.wxml'];else __wxAppCode__['pages/new_member/member_center/_member_center/student_member/index.wxml'] = $gwx37( './pages/new_member/member_center/_member_center/student_member/index.wxml' );
		__wxAppCode__['pages/new_member/member_center/member_center.json'] = {"usingComponents":{"member-center-navbar":"./_member_center/MemberCenterNavbar/MemberCenterNavbar","student-member":"./_member_center/student_member/index","swiper-card":"./_member_center/SwiperCard/SwiperCard","benefit-item":"./_member_center/benefit_item/benefit_item","level-desc-modal":"./_member_center/LevelDescModal/index","extra-prograss-planet":"./_member_center/ExtraPrograssPlanet/ExtraPrograssPlanet"},"allowsBounceVertical":"NO","navigationStyle":"custom","transparentTitle":"always","titlePenetrate":"YES","navigationBarTextStyle":"black"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/member_center/member_center.wxml'] = [$gwx37, './pages/new_member/member_center/member_center.wxml'];else __wxAppCode__['pages/new_member/member_center/member_center.wxml'] = $gwx37( './pages/new_member/member_center/member_center.wxml' );
		__wxAppCode__['pages/new_member/new_privilege/index.json'] = {"usingComponents":{"heytea-image":"../../../components/heyteaImage/index"},"disableScroll":false,"backgroundColor":"#FEFFFA"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/new_privilege/index.wxml'] = [$gwx37, './pages/new_member/new_privilege/index.wxml'];else __wxAppCode__['pages/new_member/new_privilege/index.wxml'] = $gwx37( './pages/new_member/new_privilege/index.wxml' );
		__wxAppCode__['pages/new_member/new_user_fission/_new_user_fission/AlertModal/index.json'] = {"component":true,"usingComponents":{"ht-modal":"../../../../../components/modal/modal"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/new_user_fission/_new_user_fission/AlertModal/index.wxml'] = [$gwx37, './pages/new_member/new_user_fission/_new_user_fission/AlertModal/index.wxml'];else __wxAppCode__['pages/new_member/new_user_fission/_new_user_fission/AlertModal/index.wxml'] = $gwx37( './pages/new_member/new_user_fission/_new_user_fission/AlertModal/index.wxml' );
		__wxAppCode__['pages/new_member/new_user_fission/_new_user_fission/AlertPop/index.json'] = {"component":true,"usingComponents":{"ht-modal":"../../../../../components/modal/modal"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/new_user_fission/_new_user_fission/AlertPop/index.wxml'] = [$gwx37, './pages/new_member/new_user_fission/_new_user_fission/AlertPop/index.wxml'];else __wxAppCode__['pages/new_member/new_user_fission/_new_user_fission/AlertPop/index.wxml'] = $gwx37( './pages/new_member/new_user_fission/_new_user_fission/AlertPop/index.wxml' );
		__wxAppCode__['pages/new_member/new_user_fission/_new_user_fission/CompleteFrd/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/new_user_fission/_new_user_fission/CompleteFrd/index.wxml'] = [$gwx37, './pages/new_member/new_user_fission/_new_user_fission/CompleteFrd/index.wxml'];else __wxAppCode__['pages/new_member/new_user_fission/_new_user_fission/CompleteFrd/index.wxml'] = $gwx37( './pages/new_member/new_user_fission/_new_user_fission/CompleteFrd/index.wxml' );
		__wxAppCode__['pages/new_member/new_user_fission/_new_user_fission/Countdownbox/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/new_user_fission/_new_user_fission/Countdownbox/index.wxml'] = [$gwx37, './pages/new_member/new_user_fission/_new_user_fission/Countdownbox/index.wxml'];else __wxAppCode__['pages/new_member/new_user_fission/_new_user_fission/Countdownbox/index.wxml'] = $gwx37( './pages/new_member/new_user_fission/_new_user_fission/Countdownbox/index.wxml' );
		__wxAppCode__['pages/new_member/new_user_fission/_new_user_fission/DefaultPage/index.json'] = {"component":true,"usingComponents":{"login-wrapper":"../../../../../components/login_wrapper/index","navbar":"../../../../../components/Navbar/Navbar"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/new_user_fission/_new_user_fission/DefaultPage/index.wxml'] = [$gwx37, './pages/new_member/new_user_fission/_new_user_fission/DefaultPage/index.wxml'];else __wxAppCode__['pages/new_member/new_user_fission/_new_user_fission/DefaultPage/index.wxml'] = $gwx37( './pages/new_member/new_user_fission/_new_user_fission/DefaultPage/index.wxml' );
		__wxAppCode__['pages/new_member/new_user_fission/_new_user_fission/HostUser/index.json'] = {"component":true,"usingComponents":{"countdownbox":"../Countdownbox/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/new_user_fission/_new_user_fission/HostUser/index.wxml'] = [$gwx37, './pages/new_member/new_user_fission/_new_user_fission/HostUser/index.wxml'];else __wxAppCode__['pages/new_member/new_user_fission/_new_user_fission/HostUser/index.wxml'] = $gwx37( './pages/new_member/new_user_fission/_new_user_fission/HostUser/index.wxml' );
		__wxAppCode__['pages/new_member/new_user_fission/_new_user_fission/InvitedFrdList/index.json'] = {"component":true,"usingComponents":{"countdownbox":"../Countdownbox/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/new_user_fission/_new_user_fission/InvitedFrdList/index.wxml'] = [$gwx37, './pages/new_member/new_user_fission/_new_user_fission/InvitedFrdList/index.wxml'];else __wxAppCode__['pages/new_member/new_user_fission/_new_user_fission/InvitedFrdList/index.wxml'] = $gwx37( './pages/new_member/new_user_fission/_new_user_fission/InvitedFrdList/index.wxml' );
		__wxAppCode__['pages/new_member/new_user_fission/_new_user_fission/NewUserFissionRule/index.json'] = {"component":true,"usingComponents":{"ht-modal":"../../../../../components/modal/modal"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/new_user_fission/_new_user_fission/NewUserFissionRule/index.wxml'] = [$gwx37, './pages/new_member/new_user_fission/_new_user_fission/NewUserFissionRule/index.wxml'];else __wxAppCode__['pages/new_member/new_user_fission/_new_user_fission/NewUserFissionRule/index.wxml'] = $gwx37( './pages/new_member/new_user_fission/_new_user_fission/NewUserFissionRule/index.wxml' );
		__wxAppCode__['pages/new_member/new_user_fission/clientPage.json'] = {"usingComponents":{"default-page":"./_new_user_fission/DefaultPage/index","login-wrapper":"../../../components/login_wrapper/index","navbar":"../../../components/Navbar/Navbar","loading":"../../../components/loading/index","subscribe-modal":"../subscribe_modal/index","alert-pop":"./_new_user_fission/AlertPop/index","alert-modal":"./_new_user_fission/AlertModal/index"},"titlePenetrate":"YES","navigationStyle":"custom","transparentTitle":"always","navigationBarTitleText":"","disableScroll":true,"allowsBounceVertical":"NO"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/new_user_fission/clientPage.wxml'] = [$gwx37, './pages/new_member/new_user_fission/clientPage.wxml'];else __wxAppCode__['pages/new_member/new_user_fission/clientPage.wxml'] = $gwx37( './pages/new_member/new_user_fission/clientPage.wxml' );
		__wxAppCode__['pages/new_member/new_user_fission/index.json'] = {"usingComponents":{"login-wrapper":"../../../components/login_wrapper/index","navbar":"../../../components/Navbar/Navbar","default-page":"./_new_user_fission/DefaultPage/index","host-user":"./_new_user_fission/HostUser/index","complete-frd":"./_new_user_fission/CompleteFrd/index","invited-frd-list":"./_new_user_fission/InvitedFrdList/index","new-user-fission-rule":"./_new_user_fission/NewUserFissionRule/index","alert-modal":"./_new_user_fission/AlertModal/index","ht-modal":"../../../components/modal/modal","loading":"../../../components/loading/index","subscribe-modal":"../subscribe_modal/index"},"titlePenetrate":"YES","navigationStyle":"custom","transparentTitle":"always","navigationBarTitleText":"","disableScroll":true,"allowsBounceVertical":"NO"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/new_user_fission/index.wxml'] = [$gwx37, './pages/new_member/new_user_fission/index.wxml'];else __wxAppCode__['pages/new_member/new_user_fission/index.wxml'] = $gwx37( './pages/new_member/new_user_fission/index.wxml' );
		__wxAppCode__['pages/new_member/premium-member/_premium-member/BenefitChangeModal/index.json'] = {"component":true,"usingComponents":{"ht-modal":"../../../../../components/modal/modal"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/premium-member/_premium-member/BenefitChangeModal/index.wxml'] = [$gwx37, './pages/new_member/premium-member/_premium-member/BenefitChangeModal/index.wxml'];else __wxAppCode__['pages/new_member/premium-member/_premium-member/BenefitChangeModal/index.wxml'] = $gwx37( './pages/new_member/premium-member/_premium-member/BenefitChangeModal/index.wxml' );
		__wxAppCode__['pages/new_member/premium-member/_premium-member/BenefitModal/index.json'] = {"component":true,"usingComponents":{"ht-modal":"../../../../../components/modal/modal"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/premium-member/_premium-member/BenefitModal/index.wxml'] = [$gwx37, './pages/new_member/premium-member/_premium-member/BenefitModal/index.wxml'];else __wxAppCode__['pages/new_member/premium-member/_premium-member/BenefitModal/index.wxml'] = $gwx37( './pages/new_member/premium-member/_premium-member/BenefitModal/index.wxml' );
		__wxAppCode__['pages/new_member/premium-member/_premium-member/BottomBar/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/premium-member/_premium-member/BottomBar/index.wxml'] = [$gwx37, './pages/new_member/premium-member/_premium-member/BottomBar/index.wxml'];else __wxAppCode__['pages/new_member/premium-member/_premium-member/BottomBar/index.wxml'] = $gwx37( './pages/new_member/premium-member/_premium-member/BottomBar/index.wxml' );
		__wxAppCode__['pages/new_member/premium-member/_premium-member/Notice/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/premium-member/_premium-member/Notice/index.wxml'] = [$gwx37, './pages/new_member/premium-member/_premium-member/Notice/index.wxml'];else __wxAppCode__['pages/new_member/premium-member/_premium-member/Notice/index.wxml'] = $gwx37( './pages/new_member/premium-member/_premium-member/Notice/index.wxml' );
		__wxAppCode__['pages/new_member/premium-member/_premium-member/PaySuccessModal/index.json'] = {"component":true,"usingComponents":{"ht-modal":"../../../../../components/modal/modal"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/premium-member/_premium-member/PaySuccessModal/index.wxml'] = [$gwx37, './pages/new_member/premium-member/_premium-member/PaySuccessModal/index.wxml'];else __wxAppCode__['pages/new_member/premium-member/_premium-member/PaySuccessModal/index.wxml'] = $gwx37( './pages/new_member/premium-member/_premium-member/PaySuccessModal/index.wxml' );
		__wxAppCode__['pages/new_member/premium-member/_premium-member/collect_card/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/premium-member/_premium-member/collect_card/index.wxml'] = [$gwx37, './pages/new_member/premium-member/_premium-member/collect_card/index.wxml'];else __wxAppCode__['pages/new_member/premium-member/_premium-member/collect_card/index.wxml'] = $gwx37( './pages/new_member/premium-member/_premium-member/collect_card/index.wxml' );
		__wxAppCode__['pages/new_member/premium-member/_premium-member/title_bar/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/premium-member/_premium-member/title_bar/index.wxml'] = [$gwx37, './pages/new_member/premium-member/_premium-member/title_bar/index.wxml'];else __wxAppCode__['pages/new_member/premium-member/_premium-member/title_bar/index.wxml'] = $gwx37( './pages/new_member/premium-member/_premium-member/title_bar/index.wxml' );
		__wxAppCode__['pages/new_member/premium-member/index.json'] = {"usingComponents":{"login-wrapper":"../../../components/login_wrapper/index","heytea-components":"../../../components/heyteaComponents/index","loading":"../../../components/loading/index","title-bar":"./_premium-member/title_bar/index","notice":"./_premium-member/Notice/index","bottom-bar":"./_premium-member/BottomBar/index","benefit-modal":"./_premium-member/BenefitModal/index","subscribe-modal":"../../../components/subscribe_modal/index","benefit-change-modal":"./_premium-member/BenefitChangeModal/index","pay-success-modal":"./_premium-member/PaySuccessModal/index","point-collect-card":"./_premium-member/collect_card/index"},"navigationBarTitleText":"","disableScroll":false,"navigationStyle":"custom","titlePenetrate":"YES","transparentTitle":"auto","allowsBounceVertical":"NO"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/premium-member/index.wxml'] = [$gwx37, './pages/new_member/premium-member/index.wxml'];else __wxAppCode__['pages/new_member/premium-member/index.wxml'] = $gwx37( './pages/new_member/premium-member/index.wxml' );
		__wxAppCode__['pages/new_member/premium-member/purchase_notes/index.json'] = {"usingComponents":{"notes":"../_premium-member/Notice/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/premium-member/purchase_notes/index.wxml'] = [$gwx37, './pages/new_member/premium-member/purchase_notes/index.wxml'];else __wxAppCode__['pages/new_member/premium-member/purchase_notes/index.wxml'] = $gwx37( './pages/new_member/premium-member/purchase_notes/index.wxml' );
		__wxAppCode__['pages/new_member/premium-member/record/index.json'] = {"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/premium-member/record/index.wxml'] = [$gwx37, './pages/new_member/premium-member/record/index.wxml'];else __wxAppCode__['pages/new_member/premium-member/record/index.wxml'] = $gwx37( './pages/new_member/premium-member/record/index.wxml' );
		__wxAppCode__['pages/new_member/premium-member/recordV2/index.json'] = {"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/premium-member/recordV2/index.wxml'] = [$gwx37, './pages/new_member/premium-member/recordV2/index.wxml'];else __wxAppCode__['pages/new_member/premium-member/recordV2/index.wxml'] = $gwx37( './pages/new_member/premium-member/recordV2/index.wxml' );
		__wxAppCode__['pages/new_member/privilege/index.json'] = {"usingComponents":{},"disableScroll":false};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/privilege/index.wxml'] = [$gwx37, './pages/new_member/privilege/index.wxml'];else __wxAppCode__['pages/new_member/privilege/index.wxml'] = $gwx37( './pages/new_member/privilege/index.wxml' );
		__wxAppCode__['pages/new_member/student_member/StdText.json'] = {"usingComponents":{},"navigationStyle":"custom","transparentTitle":"always","titlePenetrate":"YES","componentPlaceholder":{"loginwrapper":"view","AlipayStudentCertification":"View"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/student_member/StdText.wxml'] = [$gwx37, './pages/new_member/student_member/StdText.wxml'];else __wxAppCode__['pages/new_member/student_member/StdText.wxml'] = $gwx37( './pages/new_member/student_member/StdText.wxml' );
		__wxAppCode__['pages/new_member/student_member/_student_member/AuthReactModel/AuthReactModel.json'] = {"component":true,"usingComponents":{"ht-modal":"../../../../../components/modal/modal","countdownbox":"../Countdownbox/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/student_member/_student_member/AuthReactModel/AuthReactModel.wxml'] = [$gwx37, './pages/new_member/student_member/_student_member/AuthReactModel/AuthReactModel.wxml'];else __wxAppCode__['pages/new_member/student_member/_student_member/AuthReactModel/AuthReactModel.wxml'] = $gwx37( './pages/new_member/student_member/_student_member/AuthReactModel/AuthReactModel.wxml' );
		__wxAppCode__['pages/new_member/student_member/_student_member/Countdownbox/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/student_member/_student_member/Countdownbox/index.wxml'] = [$gwx37, './pages/new_member/student_member/_student_member/Countdownbox/index.wxml'];else __wxAppCode__['pages/new_member/student_member/_student_member/Countdownbox/index.wxml'] = $gwx37( './pages/new_member/student_member/_student_member/Countdownbox/index.wxml' );
		__wxAppCode__['pages/new_member/student_member/_student_member/CouponLimitModal/CouponLimitModal.json'] = {"component":true,"usingComponents":{"ht-modal":"../../../../../components/modal/modal"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/student_member/_student_member/CouponLimitModal/CouponLimitModal.wxml'] = [$gwx37, './pages/new_member/student_member/_student_member/CouponLimitModal/CouponLimitModal.wxml'];else __wxAppCode__['pages/new_member/student_member/_student_member/CouponLimitModal/CouponLimitModal.wxml'] = $gwx37( './pages/new_member/student_member/_student_member/CouponLimitModal/CouponLimitModal.wxml' );
		__wxAppCode__['pages/new_member/student_member/_student_member/MainBox/MainBox.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/student_member/_student_member/MainBox/MainBox.wxml'] = [$gwx37, './pages/new_member/student_member/_student_member/MainBox/MainBox.wxml'];else __wxAppCode__['pages/new_member/student_member/_student_member/MainBox/MainBox.wxml'] = $gwx37( './pages/new_member/student_member/_student_member/MainBox/MainBox.wxml' );
		__wxAppCode__['pages/new_member/student_member/index.json'] = {"usingComponents":{"login-wrapper-v-2":"../login_wrapper_v2/index","navbar":"../../../components/Navbar/Navbar","urgent-notice":"../../../components/urgent_notice/index","main-box":"./_student_member/MainBox/MainBox","countdownbox":"./_student_member/Countdownbox/index","coupon-limit-modal":"./_student_member/CouponLimitModal/CouponLimitModal","auth-react-model":"./_student_member/AuthReactModel/AuthReactModel","subscribe-modal":"../subscribe_modal/index","ht-modal":"../../../components/modal/modal","student-verify":"plugin://wxa16657d57059e0f0/verify"},"navigationStyle":"custom","transparentTitle":"always","titlePenetrate":"YES","navigationBarTitleText":"学子卡","navigationBarBackgroundColor":"#000000","componentPlaceholder":{"AlipayStudentCertification":"View"},"disableScroll":true};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/student_member/index.wxml'] = [$gwx37, './pages/new_member/student_member/index.wxml'];else __wxAppCode__['pages/new_member/student_member/index.wxml'] = $gwx37( './pages/new_member/student_member/index.wxml' );
		__wxAppCode__['pages/new_member/student_member/studentAuthGuide.json'] = {"usingComponents":{"navbar":"../../../components/Navbar/Navbar"},"navigationStyle":"custom","transparentTitle":"always","titlePenetrate":"YES"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/student_member/studentAuthGuide.wxml'] = [$gwx37, './pages/new_member/student_member/studentAuthGuide.wxml'];else __wxAppCode__['pages/new_member/student_member/studentAuthGuide.wxml'] = $gwx37( './pages/new_member/student_member/studentAuthGuide.wxml' );
		__wxAppCode__['pages/new_member/student_member/studentRule.json'] = {"usingComponents":{"navbar":"../../../components/Navbar/Navbar"},"titlePenetrate":"YES","navigationStyle":"custom","transparentTitle":"always","navigationBarTitleText":"规则说明","disableScroll":true,"allowsBounceVertical":"NO"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/student_member/studentRule.wxml'] = [$gwx37, './pages/new_member/student_member/studentRule.wxml'];else __wxAppCode__['pages/new_member/student_member/studentRule.wxml'] = $gwx37( './pages/new_member/student_member/studentRule.wxml' );
		__wxAppCode__['pages/new_member/student_member/student_fission/_student_fission/AlertModal/index.json'] = {"component":true,"usingComponents":{"ht-modal":"../../../../../../components/modal/modal"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/student_member/student_fission/_student_fission/AlertModal/index.wxml'] = [$gwx37, './pages/new_member/student_member/student_fission/_student_fission/AlertModal/index.wxml'];else __wxAppCode__['pages/new_member/student_member/student_fission/_student_fission/AlertModal/index.wxml'] = $gwx37( './pages/new_member/student_member/student_fission/_student_fission/AlertModal/index.wxml' );
		__wxAppCode__['pages/new_member/student_member/student_fission/_student_fission/AssistCom/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/student_member/student_fission/_student_fission/AssistCom/index.wxml'] = [$gwx37, './pages/new_member/student_member/student_fission/_student_fission/AssistCom/index.wxml'];else __wxAppCode__['pages/new_member/student_member/student_fission/_student_fission/AssistCom/index.wxml'] = $gwx37( './pages/new_member/student_member/student_fission/_student_fission/AssistCom/index.wxml' );
		__wxAppCode__['pages/new_member/student_member/student_fission/_student_fission/ClientStudent/index.json'] = {"component":true,"usingComponents":{"student-verify":"plugin://wxa16657d57059e0f0/verify"},"titlePenetrate":"YES","navigationStyle":"custom","transparentTitle":"always","disableScroll":true,"allowsBounceVertical":"NO"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/student_member/student_fission/_student_fission/ClientStudent/index.wxml'] = [$gwx37, './pages/new_member/student_member/student_fission/_student_fission/ClientStudent/index.wxml'];else __wxAppCode__['pages/new_member/student_member/student_fission/_student_fission/ClientStudent/index.wxml'] = $gwx37( './pages/new_member/student_member/student_fission/_student_fission/ClientStudent/index.wxml' );
		__wxAppCode__['pages/new_member/student_member/student_fission/_student_fission/HostStudent/index.json'] = {"component":true,"usingComponents":{"assist-com":"../AssistCom/index"},"titlePenetrate":"YES","navigationStyle":"custom","transparentTitle":"always","disableScroll":true,"allowsBounceVertical":"NO"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/student_member/student_fission/_student_fission/HostStudent/index.wxml'] = [$gwx37, './pages/new_member/student_member/student_fission/_student_fission/HostStudent/index.wxml'];else __wxAppCode__['pages/new_member/student_member/student_fission/_student_fission/HostStudent/index.wxml'] = $gwx37( './pages/new_member/student_member/student_fission/_student_fission/HostStudent/index.wxml' );
		__wxAppCode__['pages/new_member/student_member/student_fission/_student_fission/ShareModal/index.json'] = {"component":true,"usingComponents":{"ht-modal":"../../../../../../components/modal/modal"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/student_member/student_fission/_student_fission/ShareModal/index.wxml'] = [$gwx37, './pages/new_member/student_member/student_fission/_student_fission/ShareModal/index.wxml'];else __wxAppCode__['pages/new_member/student_member/student_fission/_student_fission/ShareModal/index.wxml'] = $gwx37( './pages/new_member/student_member/student_fission/_student_fission/ShareModal/index.wxml' );
		__wxAppCode__['pages/new_member/student_member/student_fission/index.json'] = {"usingComponents":{"login-wrapper-v-2":"../../login_wrapper_v2/index","navbar":"../../../../components/Navbar/Navbar","host-student":"./_student_fission/HostStudent/index","client-student":"./_student_fission/ClientStudent/index","share-modal":"./_student_fission/ShareModal/index","alert-modal":"./_student_fission/AlertModal/index","subscribe-modal":"../../subscribe_modal/index","ht-modal":"../../../../components/modal/modal"},"titlePenetrate":"YES","navigationStyle":"custom","transparentTitle":"always","disableScroll":true,"allowsBounceVertical":"NO"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/student_member/student_fission/index.wxml'] = [$gwx37, './pages/new_member/student_member/student_fission/index.wxml'];else __wxAppCode__['pages/new_member/student_member/student_fission/index.wxml'] = $gwx37( './pages/new_member/student_member/student_fission/index.wxml' );
		__wxAppCode__['pages/new_member/subscribe_modal/index.json'] = {"component":true,"usingComponents":{"ht-modal":"../../../components/modal/modal"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/subscribe_modal/index.wxml'] = [$gwx37, './pages/new_member/subscribe_modal/index.wxml'];else __wxAppCode__['pages/new_member/subscribe_modal/index.wxml'] = $gwx37( './pages/new_member/subscribe_modal/index.wxml' );
		__wxAppCode__['pages/new_member/vip_experience/ActiveSuccessModal/index.json'] = {"component":true,"usingComponents":{"ht-modal":"../../../../components/modal/modal"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/vip_experience/ActiveSuccessModal/index.wxml'] = [$gwx37, './pages/new_member/vip_experience/ActiveSuccessModal/index.wxml'];else __wxAppCode__['pages/new_member/vip_experience/ActiveSuccessModal/index.wxml'] = $gwx37( './pages/new_member/vip_experience/ActiveSuccessModal/index.wxml' );
		__wxAppCode__['pages/new_member/vip_experience/SendingFloat/SendingFloat.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/vip_experience/SendingFloat/SendingFloat.wxml'] = [$gwx37, './pages/new_member/vip_experience/SendingFloat/SendingFloat.wxml'];else __wxAppCode__['pages/new_member/vip_experience/SendingFloat/SendingFloat.wxml'] = $gwx37( './pages/new_member/vip_experience/SendingFloat/SendingFloat.wxml' );
		__wxAppCode__['pages/new_member/vip_experience/ShareModal/index.json'] = {"component":true,"usingComponents":{"ht-modal":"../../../../components/modal/modal"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/vip_experience/ShareModal/index.wxml'] = [$gwx37, './pages/new_member/vip_experience/ShareModal/index.wxml'];else __wxAppCode__['pages/new_member/vip_experience/ShareModal/index.wxml'] = $gwx37( './pages/new_member/vip_experience/ShareModal/index.wxml' );
		__wxAppCode__['pages/new_member/vip_experience/card/card.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/vip_experience/card/card.wxml'] = [$gwx37, './pages/new_member/vip_experience/card/card.wxml'];else __wxAppCode__['pages/new_member/vip_experience/card/card.wxml'] = $gwx37( './pages/new_member/vip_experience/card/card.wxml' );
		__wxAppCode__['pages/new_member/vip_experience/card_select_modal/index.json'] = {"component":true,"usingComponents":{"content-sheet":"../../../../components/content_sheet/content_sheet"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/vip_experience/card_select_modal/index.wxml'] = [$gwx37, './pages/new_member/vip_experience/card_select_modal/index.wxml'];else __wxAppCode__['pages/new_member/vip_experience/card_select_modal/index.wxml'] = $gwx37( './pages/new_member/vip_experience/card_select_modal/index.wxml' );
		__wxAppCode__['pages/new_member/vip_experience/give_record/index.json'] = {"usingComponents":{"share-modal":"../ShareModal/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/vip_experience/give_record/index.wxml'] = [$gwx37, './pages/new_member/vip_experience/give_record/index.wxml'];else __wxAppCode__['pages/new_member/vip_experience/give_record/index.wxml'] = $gwx37( './pages/new_member/vip_experience/give_record/index.wxml' );
		__wxAppCode__['pages/new_member/vip_experience/rule_intro/rule_intro.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/vip_experience/rule_intro/rule_intro.wxml'] = [$gwx37, './pages/new_member/vip_experience/rule_intro/rule_intro.wxml'];else __wxAppCode__['pages/new_member/vip_experience/rule_intro/rule_intro.wxml'] = $gwx37( './pages/new_member/vip_experience/rule_intro/rule_intro.wxml' );
		__wxAppCode__['pages/new_member/vip_experience/tab/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/vip_experience/tab/index.wxml'] = [$gwx37, './pages/new_member/vip_experience/tab/index.wxml'];else __wxAppCode__['pages/new_member/vip_experience/tab/index.wxml'] = $gwx37( './pages/new_member/vip_experience/tab/index.wxml' );
		__wxAppCode__['pages/new_member/vip_experience/vip_bottom/vip_bottom.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/vip_experience/vip_bottom/vip_bottom.wxml'] = [$gwx37, './pages/new_member/vip_experience/vip_bottom/vip_bottom.wxml'];else __wxAppCode__['pages/new_member/vip_experience/vip_bottom/vip_bottom.wxml'] = $gwx37( './pages/new_member/vip_experience/vip_bottom/vip_bottom.wxml' );
		__wxAppCode__['pages/new_member/vip_experience/vip_experience.json'] = {"usingComponents":{"login-wrapper":"../../../components/login_wrapper/index","vip-user":"./vip_user/vip_user","tab-component":"./tab/index","card":"./card/card","sending-float":"./SendingFloat/SendingFloat","vip-info":"./vip_info/vip_info","rule-intro":"./rule_intro/rule_intro","vip-bottom":"./vip_bottom/vip_bottom","share-modal":"./ShareModal/index","ht-modal":"../../../components/modal/modal","card-select-modal":"./card_select_modal/index","active-success-modal":"./ActiveSuccessModal/index","navbar":"../../../components/Navbar/Navbar"},"navigationBarTitleText":"","navigationBarBackgroundColor":"#FEFFFA","titleBarColor":"#FEFFFA","navigationBarTextStyle":"white","allowsBounceVertical":"NO","navigationStyle":"custom","transparentTitle":"always","titlePenetrate":"YES"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/vip_experience/vip_experience.wxml'] = [$gwx37, './pages/new_member/vip_experience/vip_experience.wxml'];else __wxAppCode__['pages/new_member/vip_experience/vip_experience.wxml'] = $gwx37( './pages/new_member/vip_experience/vip_experience.wxml' );
		__wxAppCode__['pages/new_member/vip_experience/vip_info/vip_info.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/vip_experience/vip_info/vip_info.wxml'] = [$gwx37, './pages/new_member/vip_experience/vip_info/vip_info.wxml'];else __wxAppCode__['pages/new_member/vip_experience/vip_info/vip_info.wxml'] = $gwx37( './pages/new_member/vip_experience/vip_info/vip_info.wxml' );
		__wxAppCode__['pages/new_member/vip_experience/vip_user/vip_user.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/vip_experience/vip_user/vip_user.wxml'] = [$gwx37, './pages/new_member/vip_experience/vip_user/vip_user.wxml'];else __wxAppCode__['pages/new_member/vip_experience/vip_user/vip_user.wxml'] = $gwx37( './pages/new_member/vip_experience/vip_user/vip_user.wxml' );
		__wxAppCode__['pages/new_member/young_member/index.json'] = {"usingComponents":{"navbar":"../../../components/Navbar/Navbar","ht-modal":"../../../components/modal/modal","heytea-image":"../../../components/heyteaImage/index"},"navigationStyle":"custom","transparentTitle":"always","titlePenetrate":"YES","navigationBarTitleText":"","navigationBarBackgroundColor":"#000000"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/young_member/index.wxml'] = [$gwx37, './pages/new_member/young_member/index.wxml'];else __wxAppCode__['pages/new_member/young_member/index.wxml'] = $gwx37( './pages/new_member/young_member/index.wxml' );
		__wxAppCode__['pages/new_member/young_member/rules/index.json'] = {"usingComponents":{"loading":"../../../../components/loading/index"},"disableScroll":true};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/new_member/young_member/rules/index.wxml'] = [$gwx37, './pages/new_member/young_member/rules/index.wxml'];else __wxAppCode__['pages/new_member/young_member/rules/index.wxml'] = $gwx37( './pages/new_member/young_member/rules/index.wxml' );
	
	define("pages/new_member/newMemberCommon.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[4],{115:function(e,n,t){t.d(n,"f",(function(){return i})),t.d(n,"e",(function(){return r})),t.d(n,"g",(function(){return c})),t.d(n,"d",(function(){return o})),t.d(n,"b",(function(){return m})),t.d(n,"c",(function(){return u})),t.d(n,"a",(function(){return d})),n=t(61);var i=[{levelTitle:"见习贵宾",levelBg:"/img/new_member/center/img_bg_lv1_04.png",levelFg:"/img/new_member/center/card_icon_vip1.png",txtColor:"#7F6F89",processColor:"#7F6F89",processBgColor:"rgba(255,255,255,0.4)",expColor:"#7F6F89",maxColor:"#7F6F89",explainColor:"#7F6F89",swiperCardBg:"/img/new_member/center/img_card02_vip1.png?v=6"},{levelTitle:"进阶贵宾",levelBg:"/img/new_member/center/img_bg_lv2_04.png",levelFg:"/img/new_member/center/card_icon_vip2.png",txtColor:"#128349",processColor:"#128349",processBgColor:"rgba(255,255,255,0.4)",expColor:"#128349",maxColor:"#128349",explainColor:"#128349",swiperCardBg:"/img/new_member/center/img_card02_vip2.png?v=6"},{levelTitle:"高阶贵宾",levelBg:"/img/new_member/center/img_bg_lv3_03.png",levelFg:"/img/new_member/center/card_icon_vip3.png",txtColor:"#D66546",processColor:"#D66546",processBgColor:"rgba(255,255,255,0.4)",expColor:"#D66546",maxColor:"#D66546",explainColor:"#D66546",swiperCardBg:"/img/new_member/center/img_card02_vip3.png?v=6"},{levelTitle:"资深贵宾",levelBg:"/img/new_member/center/img_bg_lv4_03.png",levelFg:"/img/new_member/center/card_icon_vip4.png",txtColor:"#A47A3A",processColor:"#A47A3A",processBgColor:"rgba(255,255,255,0.4)",expColor:"#A47A3A",maxColor:"#A47A3A",explainColor:"#A47A3A",swiperCardBg:"/img/new_member/center/img_card02_vip4.png?v=6"},{levelTitle:"黑卡贵宾",levelBg:"/img/new_member/center/img_bg_lv5_03.png",levelFg:"/img/new_member/center/card_icon_vip5_03.png",txtColor:"#EDD19C",processColor:"#EDD19C",processBgColor:"rgba(255,255,255,0.4)",expColor:"#EDD19C",maxColor:"#EDD19C",explainColor:"#ECCD9F",swiperCardBg:"/img/new_member/center/img_card02_vip5.png?v=6"}],r=[{key:"levelBenefit",title:"等级尊享权益",titleIns:"开通礼包",tipList:["注册成为品茶实习生即可享","升级至初级品茶师时可享","升级至中级品茶师时可享","升级至高级品茶师时可享","升级至品茶大师时可享"],levelName:["见习贵宾","进阶贵宾","高阶贵宾","资深贵宾","黑卡贵宾"],tipCount:function(e){return[1,4,6,9,1<arguments.length&&void 0!==arguments[1]&&arguments[1]?6:12][e]},privilegeCount:[1,3,8,12,16],weeklyContents:[{name:"周一",icon:"/img/new_member/benefit/icon/deliver",extra:"领券免配送费",benefitCode:0,cardIndex:0,unit:"张",getCount:function(e){return[1,1,1,1,1<arguments.length&&void 0!==arguments[1]&&arguments[1]&&5!==arguments[2]?0:1][e]},limitLevel:1},{name:"周二",icon:"/img/new_member/benefit/icon/jialiao",extra:"免费加倍果肉",benefitCode:0,cardIndex:1,unit:"次",getCount:function(e){return[0,0,1,1,1][e]},limitLevel:3},{name:"周三",icon:"/img/new_member/benefit/icon/seckill",extra:"积分秒杀",benefitCode:0,cardIndex:2,unit:"次",getCount:function(e){return[0,1,1,1,1<arguments.length&&void 0!==arguments[1]&&arguments[1]&&5!==arguments[2]?0:1][e]},limitLevel:2},{name:"周四",icon:"/img/new_member/benefit/icon/pindan",extra:"一起喝随机立减",benefitCode:0,cardIndex:3,unit:"次",getCount:function(e){return[0,1,1,1,1<arguments.length&&void 0!==arguments[1]&&arguments[1]&&5!==arguments[2]?0:1][e]},limitLevel:2}]}],c={orderBenefitCodes:["1010006","1010002","1010004","1040001","1010001","1020001","1030001","1030003","1010015","1010005"],orderBenefitContents:{1010006:{keyCode:"1010006",name:"生日饮茶有礼",icon:"/img/new_member/benefit/icon/birthday-enjoy",getExtra:function(e){switch(e){case 1:case 2:return"享单杯8折";case 3:return"享单杯5折";case 4:return"享立减20元&订单优先制作";case 5:return"享立减30元&订单优先制作";default:return""}},desc:"升至进阶贵宾可解锁",benefitCode:1,cardIndex:0,getCount:function(e){return[0,1,1,1,1<arguments.length&&void 0!==arguments[1]&&arguments[1]?0:1][e]},limitLevel:3},1010002:{keyCode:"1010002",name:"一起喝免配送费",icon:"/img/new_member/benefit/icon/pindan-free-deliver",getExtra:function(e){return 3<e?5===e?"4次/年":"2次/年":"1次/年"},desc:"升至高阶贵宾可解锁",benefitCode:1,cardIndex:2,getCount:function(e){return[0,0,1,1,1<arguments.length&&void 0!==arguments[1]&&arguments[1]?0:1][e]},limitLevel:3},1010004:{keyCode:"1010004",name:"一起喝立减",icon:"/img/new_member/benefit/icon/pindan-free-order",getExtra:function(e){return e<5?"满88立减10":"满88立减15"},desc:"升至资深贵宾可解锁",benefitCode:1,cardIndex:1,getCount:function(e){return[0,0,0,1,1][e]},limitLevel:4},1040001:{keyCode:"1040001",name:"喜卡专享折扣",icon:"/img/new_member/benefit/icon/buy-card-discount",getExtra:function(e){return e<5?"95折购卡":"92折购卡"},desc:"升至资深贵宾可解锁",benefitCode:1,cardIndex:3,getCount:function(e){return[0,0,0,1,1][e]},limitLevel:4},1010001:{keyCode:"1010001",name:"新品优先制作",icon:"/img/new_member/benefit/icon/new-product-priority",getExtra:function(e){return"12次/年"},desc:"升至资深贵宾可解锁",benefitCode:2,cardIndex:0,getCount:function(e){return[0,0,0,1,1<arguments.length&&void 0!==arguments[1]&&arguments[1]?0:1][e]},limitLevel:4,titleLabel:function(e){return 3===e?2:1}},1020001:{keyCode:"1020001",name:"繁忙点单通道",icon:"/img/new_member/benefit/icon/busy-order",getExtra:function(e){return"3次/月"},desc:"升至黑卡贵宾可解锁",benefitCode:2,cardIndex:1,getCount:function(e){return[0,0,0,0,1<arguments.length&&void 0!==arguments[1]&&arguments[1]?0:1][e]},limitLevel:5,titleLabel:function(e){return 1}},1030001:{keyCode:"1030001",name:"黑卡体验卡赠送",icon:"/img/new_member/benefit/icon/exp-send",getExtra:function(e){return"2张/年"},desc:"升至黑卡贵宾可解锁",benefitCode:2,cardIndex:2,getCount:function(e){return[0,0,0,0,1<arguments.length&&void 0!==arguments[1]&&arguments[1]?0:1][e]},limitLevel:5,titleLabel:function(e){return 1}},1030003:{keyCode:"1030003",name:"黑卡个性定制",icon:"/img/new_member/benefit/icon/black-card-diy",getExtra:function(e){return"无限次"},desc:"升至黑卡贵宾可解锁",benefitCode:2,cardIndex:3,getCount:function(e){return[0,0,0,0,1<arguments.length&&void 0!==arguments[1]&&arguments[1]?0:1][e]},limitLevel:5,titleLabel:function(e){return 1}}},bCardOrderBenefitContents:{1010001:{keyCode:"1010001",name:"新品优先制作",icon:"/img/new_member/benefit/icon/new-product-priority",getExtra:function(e){return"12次/年"},desc:"升至资深贵宾可解锁",benefitCode:2,cardIndex:0,getCount:function(e){return[0,0,0,1,1<arguments.length&&void 0!==arguments[1]&&arguments[1]?0:1][e]},limitLevel:4,titleLabel:function(e){return 3===e?2:1}},1020001:{keyCode:"1020001",name:"繁忙点单通道",icon:"/img/new_member/benefit/icon/busy-order",getExtra:function(e){return"3次/月"},desc:"升至黑卡贵宾可解锁",benefitCode:2,cardIndex:1,getCount:function(e){return[0,0,0,0,1<arguments.length&&void 0!==arguments[1]&&arguments[1]?0:1][e]},limitLevel:5,titleLabel:function(e){return 1}},1030001:{keyCode:"1030001",name:"黑卡体验卡赠送",icon:"/img/new_member/benefit/icon/exp-send",getExtra:function(e){return"2张/年"},desc:"升至黑卡贵宾可解锁",benefitCode:2,cardIndex:2,getCount:function(e){return[0,0,0,0,1<arguments.length&&void 0!==arguments[1]&&arguments[1]?0:1][e]},limitLevel:5,titleLabel:function(e){return 1}},1010006:{keyCode:"1010006",name:"生日饮茶有礼",icon:"/img/new_member/benefit/icon/birthday-enjoy",getExtra:function(e){switch(e){case 1:case 2:return"享单杯8折";case 3:return"享单杯5折";case 4:return"享立减20元&订单优先制作";case 5:return"享立减30元&订单优先制作";default:return""}},desc:"升至进阶贵宾可解锁",benefitCode:1,cardIndex:0,getCount:function(e){return[0,1,1,1,1<arguments.length&&void 0!==arguments[1]&&arguments[1]?0:1][e]},limitLevel:3},1010004:{keyCode:"1010004",name:"一起喝立减",icon:"/img/new_member/benefit/icon/pindan-free-order",getExtra:function(e){return e<5?"满88立减10":"满88立减15"},desc:"升至资深贵宾可解锁",benefitCode:1,cardIndex:1,getCount:function(e){return[0,0,0,1,1][e]},limitLevel:4},1010002:{keyCode:"1010002",name:"一起喝免配送费",icon:"/img/new_member/benefit/icon/pindan-free-deliver",getExtra:function(e){return 3<e?5===e?"4次/年":"2次/年":"1次/年"},desc:"升至高阶贵宾可解锁",benefitCode:1,cardIndex:2,getCount:function(e){return[0,0,1,1,1<arguments.length&&void 0!==arguments[1]&&arguments[1]?0:1][e]},limitLevel:3},1040001:{keyCode:"1040001",name:"喜卡专享折扣",icon:"/img/new_member/benefit/icon/buy-card-discount",getExtra:function(e){return e<5?"95折购卡":"92折购卡"},desc:"升至资深贵宾可解锁",benefitCode:1,cardIndex:3,getCount:function(e){return[0,0,0,1,1][e]},limitLevel:4},1030003:{keyCode:"1030003",name:"黑卡个性定制",icon:"/img/new_member/benefit/icon/black-card-diy",getExtra:function(e){return"无限次"},desc:"升至黑卡贵宾可解锁",benefitCode:2,cardIndex:3,getCount:function(e){return[0,0,0,0,1<arguments.length&&void 0!==arguments[1]&&arguments[1]?0:1][e]},limitLevel:5,titleLabel:function(e){return 1}}}},o={lv1:{topText:`注册喜茶GO，即可成为${n.e[1]}，消费满1元可升至${n.e[2]}。`},lv2:{topText:`${n.e[2]}从升级当天开始计算，等级有效期为365天，有效期内达到升级门槛，即可升至新等级。若有效期内未升至新等级，到期后成长值将从${n.e[2]}等级的初始值重新累计，但${n.e[2]}等级将被保留，不会被降级为${n.e[1]}。`},lv3:{topText:n.e[3]+"从升级当天开始计算，等级有效期为365天，有效期内达到升级门槛，即可升至新等级。若有效期内未升至新等级，到期后将依据有效期内累计的成长值进行重新计算、复审并变更等级。同时，在重新定级后，成长值从新定等级的初始值重新累计。"},lv4:{topText:`${n.e[4]}从升级当天开始计算，等级有效期为365天。有效期内完成以下任务，即可升级为${n.e[5]}。`,bottomText:[`升至${n.e[5]}除满足等级所需的成长值以外，还需在当前等级有效期内累计购买不少于12次（单笔订单实付满11元计入有效次数）、注册喜茶GO时间不少于180天。`,"若有效期内未升至新等级，到期后将依据有效期内累计的成长值进行重新计算、复审并变更等级。同时，在重新定级后，成长值从新定等级的初始值重新累计。"]},notlv5:{bottomText:["完成以下升级任务，即可升级","• 成长值≥2200","• 在等级有效期内累计购买不少于12次（单笔订单实付满11元计入有效次数）","• 注册喜茶GO时间不少于180天"]},isExp:{bottomText:[`正在体验部分${n.e[5]}等级特权，完成以下升级任务，即可成为`+n.e[5],"• 成长值≥2200","• 在等级有效期内累计购买不少于12次（单笔订单实付满11元计入有效次数）","• 注册喜茶GO时间不少于180天"]},lv5:{topText:`${n.e[5]}从升级当天开始计算，等级有效期为365天。有效期内完成以下任务，等级到期后继续享有${n.e[5]}。`,bottomText:[n.e[5]+"保级所需的成长值除大于1500之外，还需在当前等级有效期内的12个月累计购买不少于12次（单笔订单实付满11元计入有效次数）。","若有效期内未达到保级门槛，到期后将依据有效期内累计的成长值进行重新计算、复审并变更等级。同时，在重新定级后，成长值从新定等级的初始值重新累计。"]},isKeepLevel:{topText:`恭喜完成所有保级任务，保级成功。当前等级有效期到期后，继续享有${n.e[5]}。`,bottomText:[n.e[5]+"从升级当天开始计算，等级有效期为365天。有效期内达到保级门槛，即可保级。若有效期内未达到保级门槛，到期后将依据有效期内累计的成长值进行重新计算、复审并变更等级。同时，在重新定级后，成长值从新定等级的初始值重新累计。"]},isDescribe:{bottomText:["注册为喜茶贵宾，即享有贵宾特权；贵宾等级越高，特权越丰富。","我们将根据自身业务发展情况，不断对当前的特权内容进行优选汰换、升级迭代，并不断创新贵宾特权的类型和内容，提供更好的贵宾服务和消费体验。"]}},m=[{levelName:"见习贵宾",couponList:[]},{levelName:"进阶贵宾",couponList:[{name:"3元现金券",desc:"指定商品可用",group:"饮品券"}]},{levelName:"高阶贵宾",couponList:[{name:"第二杯半价",desc:"指定商品可用",group:"饮品券"},{name:"免配送费",desc:"外卖可用",group:"配送费券"}]},{levelName:"资深贵宾",couponList:[{name:"买一赠一",desc:"指定商品可用",group:"饮品券"},{name:"免配送费",desc:"外卖可用",group:"配送费券"}]},{levelName:"黑卡贵宾",couponList:[{name:"赠饮",desc:"指定商品可用",group:"饮品券"},{name:"优先券",desc:"茶饮订单可用",group:"优先券"}]}],u=[{title:"1.升至更高等级时，将获得相应的升级礼，每个等级的升级礼不同：",content:["升至「进阶贵宾」可获得：3元饮品现金券x1","升至「高阶贵宾」可获得：第二杯半价券x1、免配送费券x1","升至「资深贵宾」可获得：买一赠一券x1、免配送费券x1","升至「黑卡贵宾」可获得：赠饮券x1、优先券x1"]},{title:"2.升级礼仅在低等级往高等级升级时获得：",content:["若等级有效期到期后，重定级后降级，则不享受升级礼。"]},{title:"3.升级礼仅在每年首次升至该等级时发放：",content:["等级有效期内重复升级，不支持多次发放升级礼。"]},{title:"4.升级礼券仅可使用一次，有效期以券面时间为准。",content:[]}],d=function(e,n){var t,i;if(e)return t=[],i=n,e.forEach((function(e){var n=e.benefitNo;n&&i[n]&&(n=i[n],t.push(Object.assign(n,e)))})),t}},122:function(e,n,t){var i,r,c,o;t.d(n,"d",(function(){return i})),t.d(n,"c",(function(){return r})),t.d(n,"b",(function(){return c})),t.d(n,"a",(function(){return o})),(t=i=i||{})[t.Coupon=0]="Coupon",t[t.CollectCard=1]="CollectCard",t[t.GroupMeal=2]="GroupMeal",(n=r=r||{})[n.Pickout=0]="Pickout",n[n.Active=1]="Active",n[n.Renew=2]="Renew",(t=c=c||{})[t.White=0]="White",t[t.Golden=1]="Golden",(n=o=o||{})[n.open_notice=0]="open_notice",n[n.open_record=1]="open_record",n[n.renew_manage=2]="renew_manage"},133:function(e,n,t){t.d(n,"a",(function(){return r})),t.d(n,"f",(function(){return c})),t.d(n,"g",(function(){return o})),t.d(n,"c",(function(){return m})),t.d(n,"b",(function(){return u})),t.d(n,"h",(function(){return d})),t.d(n,"d",(function(){return a})),t.d(n,"e",(function(){return l}));var i=t(11),r=["免费开通学子卡","查看我的学生权益","重新开通","审核中...审核更新需1-3天","重新开通"],c=["unverify05","verified08","unverify05","unverify05","expired02"],o=[{tip:function(e){return 4===e?"暂停发放":"每周一发放"},img:function(e){return 1===e?Object(i.c)("/img/new_member/student_member/new_banner04/std-privilege9.png?v=3",-1):Object(i.c)("/img/new_member/student_member/new_banner04/std-privilege9-unVerify.png?v=3",-1)}}],m=["unverified04","verified05","unverified03","unverified03","Expired02"],u=["","","","已超过24小时未返回审核结果，可刷新试试","",""],d=(Object(i.c)("/img/new_member/student_member/new_banner07/studentRule110-ali.png?v=2",-1),Object(i.c)("/img/new_member/student_member/new_banner07/studentRule210-ali.png?v=2",-1),Object(i.c)("/img/new_member/student_member/new_banner07/studentRule310-ali.png?v=3",-1),Object(i.c)("/img/new_member/student_member/new_banner07/studentRule410-ali.png?v=2",-1),Object(i.c)("/img/new_member/student_member/new_banner07/studentRule510-ali.png?v=2",-1),[""+Object(i.c)("/img/new_member/student_member/new_banner07/studentRule111-wx.png?v=1",-1),""+Object(i.c)("/img/new_member/student_member/new_banner07/studentRule211-wx.png?v=1",-1),""+Object(i.c)("/img/new_member/student_member/new_banner07/studentRule311-wx.png?v=2",-1),""+Object(i.c)("/img/new_member/student_member/new_banner07/studentRule411-wx.png?v=1",-1),""+Object(i.c)("/img/new_member/student_member/new_banner07/studentRule511-wx.png?v=1",-1)]),a=[{title:"已开通学子卡，无法接受好友邀请",desc:"邀请更多「新同学」免费开通学子卡\n还可以获得额外奖券",cancelTxt:"回到首页",confirmTxt:"立即邀请"},{title:"暂不符合邀请资格，无法接受邀请",desc:"免费开通学子卡，解锁三大学生尊享权益",cancelTxt:"回到首页",confirmTxt:"免费开通"},{title:"邀请已失效",desc:"免费开通学子卡，解锁三项学生尊享权益",cancelTxt:"回到首页",confirmTxt:"了解更多"},{title:"开通学子卡解锁学子权益",desc:"Hey你已是老朋友，不符合助力条件，\n可继续开通学子卡，解锁三大学子权益",cancelTxt:"回到首页",confirmTxt:"立即开通"},{title:"活动已结束",desc:"继续认证学生身份，解锁三大学生尊享权益",cancelTxt:"我已不是学生",confirmTxt:"继续认证"},{title:"活动已结束",desc:"查看我的学生权益",cancelTxt:"回到首页",confirmTxt:"立即查看"},{title:"",desc:"开通喜茶学子卡，可获得活动资格",cancelTxt:"回到首页",confirmTxt:"立即开通"}],l=["",["有效期至：","身份即将失效，请重新认证"],"","","重新认证可继续享有特权"]},202:function(e,n,t){t.d(n,"c",(function(){return i})),t.d(n,"a",(function(){return r})),t.d(n,"b",(function(){return c})),n=t(61);var i={card30:[{title:"喜卡折扣",content:"体验卡有效期内，购买喜卡卡面金额不超过200元时，享「黑卡贵宾」专属折扣特权",pic:"/img/new_member/vip_experience/vip-pic-new01.png",iconName:"喜卡折扣",iconUrl:"/img/new_member/benefit/icon/buy-card-discount-white.png",desc:"92折"},{title:"一起喝立减",content:"发起包含「2人」及以上的一起喝订单，商品金额满88元享1次立减特权，减免15元",pic:"/img/new_member/vip_experience/vip-pic-party.png",iconName:"一起喝立减",iconUrl:"/img/new_member/v4/benefit/icon_jian_white.png",desc:"满88立减15"},{title:"专属喜卡",content:"体验卡有效期内，享购买「黑卡贵宾」专属喜卡卡面特权",pic:"/img/new_member/vip_experience/vip-pic-diy-cup.png",iconName:"专属喜卡",iconUrl:"/img/new_member/benefit/icon_customized-white.png",desc:"任选卡面"},{title:"周二免费加倍果肉",content:"周二首单在茶饮中加料，可享1次免费加1个小料特权",pic:"/img/new_member/vip_experience/vip-pic-exclusive-card.png",iconName:"周二免费加倍果肉",iconUrl:"/img/new_member/benefit/icon/jialiao-white.png",desc:"1次"},{title:"繁忙点单",content:"当门店繁忙小程序无法下单茶饮时，享1次「黑卡贵宾」正常点单特权",pic:"/img/new_member/vip_experience/vip-pic-order-exit01.png",iconName:"繁忙点单",iconUrl:"/img/new_member/benefit/icon_order-white.png",desc:"1次特权"},{title:"新品优先制作",content:"上新当天购买新品，可享优先制作特权（订单含1杯及以上新品，整单饮品不超过10杯）。",pic:"/img/new_member/vip_experience/vip-pic-order-exit01.png",iconName:"新品优先制作",iconUrl:"/img/new_member/benefit/icon/new-product-priority-white.png",desc:"3次"}],card7:[{title:"喜卡折扣",content:"体验卡有效期内，购买喜卡卡面金额不超过100元时，享「黑卡贵宾」专属折扣特权",pic:"/img/new_member/vip_experience/vip-pic-new01.png",iconName:"喜卡折扣",iconUrl:"/img/new_member/benefit/icon/buy-card-discount-white.png",desc:"92折"},{title:"一起喝立减",content:"发起包含「2人」及以上的一起喝订单，商品金额满88元享1次立减特权，减免10元，限周四使用",pic:"/img/new_member/vip_experience/vip-pic-party.png",iconName:"一起喝立减",iconUrl:"/img/new_member/v4/benefit/icon_jian_white.png",desc:"满88立减10"},{title:"专属喜卡",content:"体验卡有效期内，享购买「黑卡贵宾」专属喜卡卡面特权",pic:"/img/new_member/vip_experience/vip-pic-diy-cup.png",iconName:"专属喜卡",iconUrl:"/img/new_member/benefit/icon_customized-white.png",desc:"任选卡面"},{title:"周二免费加倍果肉",content:"周二首单在茶饮中加料，可享1次免费加1个小料特权",pic:"/img/new_member/vip_experience/vip-pic-exclusive-card.png",iconName:"周二免费加倍果肉",iconUrl:"/img/new_member/benefit/icon/jialiao-white.png",desc:"1次"},{title:"繁忙点单",content:"当门店繁忙小程序无法下单茶饮时，享1次「黑卡贵宾」正常点单特权",pic:"/img/new_member/vip_experience/vip-pic-order-exit01.png",iconName:"繁忙点单",iconUrl:"/img/new_member/benefit/icon_order-white.png",desc:"1次特权"}]},r={client:{card7:{txtExtra:[`1.${n.e[5]}获得7天特权体验卡后，可赠送给好友。每张特权体验卡的有效期为7天，自好友领取之日起生效。`,"\n\n2.因退款退单导致的降级，或等级有效期到期后未达到保级门槛导致的降级，未赠送出去的7天特权体验卡将无法继续赠送，不可再次赠送。已经赠送出去但好友还未领取的特权体验卡将不可继续领取；已成功赠送并被好友激活使用的特权体验卡不受影响。"],txt:[]},card30:{txtExtra:[`1.当升至${n.e[5]}后，在等级有效期内可获得2张特权体验卡赠送给好友。每张特权体验卡的有效期为30天，自好友领取之日起生效。若保级成功，下一年继续享有VIP.黑卡，将再次获得2张特权体验卡。同时，在当前等级有效期内未赠送的特权体验卡将自动失效。`,`\n\n2.在一个自然年内，每个${n.e[5]}最多获得2张特权体验卡赠送给好友。若在一个自然年内，因退款退单或其他原因导致反复升级至VIP.黑卡，在每次升级时，系统将根据该自然年内已赠送的特权体验卡张数再进行发放。\n\n3.因退款退单导致的降级，或等级有效期到期后未达到保级门槛导致的降级，未赠送出去的特权体验卡将会被回收，不可再次赠送。已经赠送出去但好友还未领取的特权体验卡将不可继续领取；已成功赠送并被好友激活使用的特权体验卡不受影响。`],txt:[]}},host:{card7:{txtExtra:[],txt:[`1.每张特权体验卡的有效期为7天，自领取日起生效。领取7天特权体验卡后，将自动激活成为${n.e[5]}体验身份，当前已享有的等级特权和等级有效期不会受影响。`,`2.在同一时间内，每个用户至多支持领取激活2张7天特权体验卡。若当前已是${n.e[5]}及黑卡体验会员，仅可赠送给好友一起体验。`]},card30:{txtExtra:[],txt:[`1.当升至${n.e[5]}后，在等级有效期内可获得2张特权体验卡赠送给好友。每张特权体验卡的有效期为30天，自好友领取之日起生效。若保级成功，下一年继续享有${n.e[5]}，将再次获得2张特权体验卡。同时，在当前等级有效期内未赠送的特权体验卡将自动失效。`,`2.在一个自然年内，每个${n.e[5]}最多获得2张特权体验卡赠送给好友。若在一个自然年内，因退款退单或其他原因导致反复升级至${n.e[5]}，在每次升级时，系统将根据该自然年内已赠送的特权体验卡张数再进行发放。`,"3.因退款退单导致的降级，或等级有效期到期后未达到保级门槛导致的降级，未赠送出去的特权体验卡将会被回收，不可再次赠送。已经赠送出去但好友还未领取的特权体验卡将不可继续领取；已成功赠送并被好友激活使用的特权体验卡不受影响。"]}}},c=["领取即可激活，提前体验黑卡特权","你已是黑卡贵宾身份，无法领取体验卡","你正在黑卡体验中，无法领取体验卡","来晚一步，体验卡已被他人领取","你已领取成功，快去体验黑卡特权吧","来晚一步，体验卡已被取消赠送","来晚一步，体验卡已失效","来晚一步，体验卡已过期","来晚一步，体验卡已超时退回"]},224:function(e,n,t){t.d(n,"c",(function(){return u})),t.d(n,"b",(function(){return l})),t.d(n,"a",(function(){return g})),n=t(2);var i=t.n(n),r=(n=t(8),t.n(n)),c=(n=t(0),t.n(n)),o=t(120),m=void 0;function u(e){var n,t=this;return new Promise((n=r()(i.a.mark((function n(r,m){var u,d;return i.a.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(e)return n.next=3,Object(o.q)();n.next=6;break;case 3:n.t0=n.sent,n.next=9;break;case 6:return n.next=8,Object(o.p)();case 8:n.t0=n.sent;case 9:u=(d=n.t0).code,d=d.msg,0===u?r(!0):(c.a.showToast({title:d,icon:"none"}),m(null));case 12:case"end":return n.stop()}}),n,t)}))),function(e,t){return n.apply(this,arguments)}))}d=r()(i.a.mark((function e(n,t){var r,c,u=2<arguments.length&&void 0!==arguments[2]?arguments[2]:function(){};return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t)return e.next=3,Object(o.f)({studentCheckcode:n,version:2});e.next=6;break;case 3:e.t0=e.sent,e.next=9;break;case 6:return e.next=8,Object(o.e)({studentCheckcode:n,version:2});case 8:e.t0=e.sent;case 9:r=(c=e.t0).code,c=c.data,e.next=0===r?15:18;break;case 15:if(c&&1===c.identityStatus){e.next=17;break}return e.abrupt("return");case 17:u&&u();case 18:case"end":return e.stop()}}),e,m)})));var d,a,l=function(e,n){return d.apply(this,arguments)},g=(r()(i.a.mark((function e(n){var t;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Object(o.c)({authNo:n});case 2:(t=e.sent).code,t=t.msg;case 5:case"end":return e.stop()}}),e,m)}))),a=r()(i.a.mark((function e(n,t){var r,u;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Object(o.d)({studentCheckcode:n,version:2});case 2:r=(u=e.sent).code,u=u.msg,0===r?t&&t():c.a.showToast({title:u,icon:"none"});case 5:case"end":return e.stop()}}),e,m)}))),function(e,n){return a.apply(this,arguments)})},95:function(e,n,t){t.d(n,"f",(function(){return i})),t.d(n,"e",(function(){return r})),t.d(n,"a",(function(){return c})),t.d(n,"g",(function(){return o})),t.d(n,"h",(function(){return m})),t.d(n,"i",(function(){return u})),t.d(n,"j",(function(){return d})),t.d(n,"k",(function(){return a})),t.d(n,"c",(function(){return l})),t.d(n,"b",(function(){return g})),t.d(n,"d",(function(){return b})),n=t(11);var i=["","等TA完成点单","已完成","未在限定时间内完成首杯/首杯订单已退款","已结束"],r=[{imgSrc:Object(n.c)("/img/new_member/student_fission/empty.png"),desc:"活动已结束",btnTxt:["订阅下次贵宾活动","去点单页"]},{imgSrc:Object(n.c)("/img/new_member/new_user_fission/no_store03.png"),desc:"抱歉, 您所在的城市暂无喜茶门店\n暂不可参与活动",btnTxt:["去首页"]},{imgSrc:Object(n.c)("/img/new_member/student_fission/empty.png"),desc:"活动已结束",btnTxt:["去点单页"]}],c=[{title:"福利仅限新人领取",content:"你可发起邀请，赢 9.9元喝喜茶",btnTxt:["回首页","立即参与"]},{title:"福利仅限新人领取",content:"你已发起邀请, 正在参与活动",btnTxt:["回首页","查看活动"]},{title:"邀请仅限老用户发起",content:"你是新人，可接受他人的邀请",btnTxt:"我知道了"},{title:"活动太火爆了，请稍后再试",content:"",btnTxt:"我知道了"}],o=[""+Object(n.c)("/img/new_member/new_user_fission/host-bg105.png",-1),""+Object(n.c)("/img/new_member/new_user_fission/host-bg203.png",-1),""+Object(n.c)("/img/new_member/new_user_fission/host-bg303.png",-1)],m=["邀新朋友喝喜茶",function(e){return e?"已达上限，可提醒好友点单":"邀新朋友喝喜茶"},"订阅下期活动","订阅下期活动","订阅下期活动"],u=["","","邀请已达成，你的礼券已发放","因好友退款，奖励回收","未在活动时间内完成，已失效"],d=[{title:"1.如何找到「新人好友」？",txt:"*新人, 指未注册喜茶GO小程序/喜茶APP  或已注册未消费过的用户\n把邀请链接分享至好友或群， 只要好友点击进入链接，可领取新人福利的即为新人"},{title:"2.「新人好友」领取的福利是什么？",txt:"福利为「邀请有喜-5元现金券」，满10元可用，券适用于喜茶全场饮品。"},{title:"3.「新人好友」必须用券下单才算邀请成功吗？",txt:"不需要，好友下单购买「任一现制饮品」，订单完成后即视为邀请成功。"},{title:"4.可否同时邀请多位好友？",txt:"活动期间，可同时邀请10位新人好友，其中任1位新人好友完成首笔茶饮订单，即视为邀请成功。"},{title:"5.参与活动可以获取几张礼券 ？",txt:"活动期间，同一位老会员用户最多可获取1张礼券，多邀不多得。"},{title:"6.「9.9元喝喜茶券」适用的指定饮品有哪些?",txt:"适用范围以券面商品为准。包含多肉葡萄冻(首创)，多肉青提，多肉桃李(首创)，轻芒芒甘露 (首创)，烤黑糖波波牛乳(首创) 等及其他热销品。"}],a=[{title:"一、活动简介",txt:"活动时间：2023年8月25日 9:00 -9月30日23:59\n活动渠道：微信喜茶GO小程序\n活动介绍：在活动期间，喜茶老会员通过活动渠道进入活动页面，根据页面指引通过微信分享的方式邀请新人好友，邀请成功后，邀请人与受邀人将按照本规则获得相应奖励。\n*喜茶老会员： 活动开始前在喜茶GO小程序/喜茶APP有消费行为的用户\n*新人好友： 指未注册喜茶GO小程序/喜茶APP  或已注册未消费过的用户"},{title:"二、奖励规则",txt:'1.邀请人奖励\n1)  在活动期间，老会员通过点击活动页面内“邀新朋友喝喜茶”按钮，发出链接邀请新人好友，有任意2位新人好友接受邀请后在指定助力时限内完成首笔茶饮订单即视为邀请成功,  邀请成功后邀请人可得“邀请人礼券"，礼券具体适用商品及规则以券面展示为准，过期不予补发。\n*指定助力时限：新人接收邀请后能帮助邀请人完成活动的下单时限， 每位好友的助力时限不一致，实际以活动页面-受邀好友记录中展示为准。\n*首笔茶饮订单：订单内包含任一现制茶饮商品的订单。\n2) 活动期间， 老会员最多可同时邀请10位新人好友 ,同一位老会员用户最多可获取1张“邀请人礼券”，多邀不多得。\n3）系统在2位受邀人首笔茶饮订单完成后的24h内，将礼券发放至邀请人的喜茶账户，若超过24小时未收到福利礼券，可联系喜茶客服。\n4)   若受邀人在首笔茶饮订单完成后退单，将回收已发放的“邀请人礼券”。\n2.受邀人奖励\n1）在活动期间，新人通过点击老会员好友的邀请链接领取“受邀人礼券"，领取礼券即视为接受对方邀请，成为受邀人。“受邀人礼券“具体使用商品及规则以券面展示为准，过期不予补发。\n2）在同一时间内，同1位新人用户仅可接受1位老会员的邀请，领券后邀请关系开始直至券失效或 新人完成首单后结束。 待邀请关系结束后方可接受他人邀请。\n3）“受邀人礼券“具体使用商品及规则以券面展示为准，过期不予补发。'},{title:"三、注意事项",txt:"1. 同一用户:是指喜茶账户、手机号、终端设备号、收货人姓名、联系方式、IP地址等与用户身份相关的信息，其中任意一项或数项存在相同、相似、通过特定标记形成批量信息、或其他非真实有效等情形的，均将被认定为同一用户，按活动规则中的同一用户处理。\n2.如用户存在违规行为（包括但不限于以不正当手获取利益以所获得权益进行盈利、刷单、虚假交易、机器作弊、批量注册、违背诚实信用等），喜茶有权根据情节严重程度对用户进行处罚，包括但不限于取消用户的参与资格、撤销相关违规交易、不予发放奖励、收回奖励，依法追究其法律责任等。\n3.如出现不可抗力或情势变更的情况（包括但不限于重大灾害事件、活动受政府机关指令需要停止举办或调整的、活动遭受严重网络攻击或因系统故障需要暂停举办的），则喜茶有权终止/中止活动。"}],l=[Object(n.c)("/img/new_member/new_user_fission/client_bg103.png"),Object(n.c)("/img/new_member/new_user_fission/client_bg203.png"),Object(n.c)("/img/new_member/new_user_fission/client_bg303.png")],g=[{title:"谁可以领取「新人福利」？",desc:"新人福利仅未注册过喜茶GO小程序/喜茶APP, 或已注册未消费过的用户（同一手机号视为同一个用户）。"},{title:"「新人福利」是什么？",desc:"「新人福利」为「邀请有喜-5元现金券」，满10元可用，券适用于喜茶全场饮品。"},{title:"可否同时接受多位好友邀请？",desc:"在同一时间内，同一位新人用户仅可接受一位老贵宾用户的邀请。点击链接领取新人福利后邀请关系开始，直至券失效后结束。待原邀请关系结束后，方可接受他人邀请。"}],b={statusTips:["送你一张喜茶5元券，快去喝一杯~","很遗憾,来晚一步\n邀请已失效.... "],fg:Object(n.c)("/img/new_member/new_user_fission/client_coupon_fg05.png"),bg:Object(n.c)("/img/new_member/new_user_fission/client_coupon_bg05.png"),opacity:Object(n.c)("/img/new_member/new_user_fission/client_coupon_opacity02.png"),mask:[Object(n.c)("/img/new_member/new_user_fission/client_coupon_mask02.png"),Object(n.c)("/img/new_member/new_user_fission/client_coupon_mask02_gray.png")],btn:[{text:"立即收下"},{text:"立即喝一杯"},{text:"暂时无法领取",className:"grayButton"},{text:"了解时令新品"}],footer:[{text:"已放入喜茶券账户",linkText:"去查看"},{text:"仅限有喜茶门店的城市参与，请开启您的定位",linkText:"去开启"}]}}}]); 
 			}); 
		__wxRoute = 'pages/new_member/login_wrapper_v2/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/login_wrapper_v2/index.js';	define("pages/new_member/login_wrapper_v2/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[689],{1176:function(e,t,n){e.exports=n.p+"pages/new_member/login_wrapper_v2/index.wxml"},3015:function(e,t,n){n(1176)},3516:function(e,t,n){n.r(t),n(3015),t=n(2);var o,i=n.n(t),s=(t=n(8),n.n(t)),a=(t=n(16),n.n(t)),c=(t=n(1),n.n(t)),r=(t=n(5),n.n(t)),u=(t=n(6),t=n.n(t),n(3)),p=n.n(u),h=(u=n(9),n.n(u)),_=(u=n(7),u=n.n(u),n(0)),m=n.n(_),l=n(20),f=n(120),d=n(14),b=n(13),g=n(36),y=[500001,500002,503001],$=[1002,401011,-1],v=!1;function O(){var e,t;r()(this,O);for(var n=arguments.length,o=Array(n),i=0;i<n;i++)o[i]=arguments[i];return(t=e=p()(this,(e=O.__proto__||Object.getPrototypeOf(O)).call.apply(e,[this].concat(o)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","$compid__2293","$compid__2294","$compid__2295","$compid__2296","visible","showLoginByPhoneNumber"],e.customComponents=["Maintain","HtModal","LoginPhoneSmsCode","LoginBindPhone"],p()(e,t)}o=m.a.Component,u()(O,o),t()(O,[{key:"_constructor",value:function(e){h()(O.prototype.__proto__||Object.getPrototypeOf(O.prototype),"_constructor",this).call(this,e),this.$$refs=new m.a.RefsArray}},{key:"_createData",value:function(){var e,t=this,n=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),o=Object(_.genCompid)(n+"$compid__2293"),r=(o=c()(o,2))[0],u=(o=o[1],Object(_.genCompid)(n+"$compid__2294")),p=(u=c()(u,2))[0],h=(u=u[1],Object(_.genCompid)(n+"$compid__2295")),m=(h=c()(h,2))[0],l=(h=h[1],n=Object(_.genCompid)(n+"$compid__2296"),(n=c()(n,2))[0]),O=(n=n[1],this.__props),w=Object(_.useReducer)((function(e,t){return a()({},e,t)}),{visible:!1,isCheck:!1,showLoginByPhoneNumber:!1,mainData:{}}),F=(w=c()(w,2))[0],j=w[1],C=(w=O.identityPath,O.loginForce),k=O.withOutResForce,A=O.resMainData,P=O.showLoginByPhoneNumber,x=(O=O.onReLoad,F.visible),L=F.isCheck,B=F.showLoginByPhoneNumber,M=d.a.currentIdentityPath,D=d.a.isForceLogin,N=d.a.loginCloseAction,S=((F=F.mainData)||{}).code,R=(R=d.a.showLogin)&&M===w,E=(M=S&&-1!==$.indexOf(S),Boolean(R||M)),I=void 0===(z=(Object(_.useEffect)((function(){return function(){N()}}),[]),Object(_.useEffect)((function(){j({mainData:A})}),[A]),Object(_.useEffect)((function(){j({visible:E})}),[E]),Object(_.useEffect)((function(){x||j({isCheck:!1})}),[x]),Object(_.useEffect)((function(){P&&x&&Boolean(J.current)&&j({showLoginByPhoneNumber:!0})}),[x,P]),w=g.b.getInstance().studentMessageParams||{}).key)?"":z,z=void 0===(z=w.phone)?"":z,J=(w=void 0===(w=w.zone)?"86":w,Object(_.useRef)(z)),U=Object(_.useRef)(w),q=(e=s()(i.a.mark((function e(){var n,o,s,c,r;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=decodeURIComponent(I),e.next=3,Object(f.i)(n);case 3:if(s=void 0===(s=(n=e.sent).data)?{}:s,0===(o=n.code)&&s){e.next=10;break}return J.current="",e.abrupt("return");case 10:0===o&&s&&(c=(r=s||{}).phone,r=void 0===(r=r.zone)?"86":r,J.current=c=void 0===c?"":c,U.current=r,g.b.getInstance().studentMessageParams=a()({},g.b.getInstance().studentMessageParams,{phone:c,zone:r}));case 11:case"end":return e.stop()}}),e,t)}))),function(){return e.apply(this,arguments)});return Object(_.useEffect)((function(){I&&q()}),[I]),z=function(){j({visible:!1,showLoginByPhoneNumber:!1,mainData:{}}),j({mainData:{}})},w=function(e){j({isCheck:e})},k=k||(M?!!C:!!R&&D),v!==E&&E&&b.a.postUserBase({type:"show",eventId:"8.162.1.1",data:{trigger_scenario:"b"}}),v=E,M=S&&(-1!==y.indexOf(S)||500<=S&&S<600)&&F?{}:{display:"none"},C=Object(_.internal_inline_style)(M),R=x?Object(_.internal_inline_style)({position:"relative",width:"100%",height:"100%"}):null,D=x?Object(_.internal_inline_style)({position:"absolute",top:"0px",left:"0px",width:"100%",height:"100%"}):null,this.$AF0=z,this.$AF1=z,this.$AF2=w,this.$AF3=z,this.$AF4=w,this.$AF5=function(){j({showLoginByPhoneNumber:!0})},_.propsManager.set({result:F,reFetchData:O},o,r),_.propsManager.set({visible:x},u,p),x&&B&&_.propsManager.set({isCheck:L,onClose:this.$AF1,onCheck:this.$AF2,isForce:k,defaultPhone:J.current,defaultZone:U.current},h,m),x&&!B&&_.propsManager.set({isCheck:L,onClose:this.$AF3,onCheck:this.$AF4,onClickLoginByOthersPhone:this.$AF5,isForce:k},n,l),Object.assign(this.__state,{anonymousState__temp:C,anonymousState__temp2:R,anonymousState__temp3:D,$compid__2293:o,$compid__2294:u,$compid__2295:h,$compid__2296:n,visible:x,showLoginByPhoneNumber:B}),this.__state}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){}},{key:"$AF2",value:function(e){}},{key:"$AF3",value:function(e){}},{key:"$AF4",value:function(e){}},{key:"$AF5",value:function(e){}}]),o=u=O,u.$$events=["$AF0"],u.$$componentPath="pages/new_member/login_wrapper_v2/index",t=o,Object(l.inject)("user")(Object(l.observer)(t)),Component(n(0).default.createComponent(t))}},[[3516,0,1,2,3]]]); 
 			}); 	require("pages/new_member/login_wrapper_v2/index.js");
 		__wxRoute = 'pages/new_member/login_wrapper_v2/login_bind_phone';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/login_wrapper_v2/login_bind_phone.js';	define("pages/new_member/login_wrapper_v2/login_bind_phone.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[690],{1179:function(e,n,t){e.exports=t.p+"pages/new_member/login_wrapper_v2/login_bind_phone.wxml"},3020:function(e,n,t){t(1179)},3021:function(e,n,t){},3504:function(e,n,t){t.r(n),t(3020),n=t(2);var o=t.n(n),a=(n=t(8),t.n(n)),r=(n=t(16),t.n(n)),i=(n=t(1),t.n(n)),c=(n=t(5),t.n(n)),s=(n=t(6),n=t.n(n),t(3)),u=t.n(s),p=(s=t(9),t.n(s)),l=(s=t(7),s=t.n(s),t(0)),d=t.n(l),_=t(20),f=t(94),m=t(47),h=t(4),g=t(10),v=t(14),b=t(12),w=t(18),y=t(32),$=t(86),k=t(13),C=t(38),A=(t(3021),h.c.hosts.cdn),F=h.c.routes,x=h.c.localStorageKeys,O=[500001,500002,503001];function S(){var e,n;c()(this,S);for(var t=arguments.length,o=Array(t),a=0;a<t;a++)o[a]=arguments[a];return(n=e=u()(this,(e=S.__proto__||Object.getPrototypeOf(S)).call.apply(e,[this].concat(o)))).$usedState=["$compid__2305","$compid__2306","isForce","cdn","showGetPhoneBtn","canGetPhoneNumber","state","anonymousState__temp","anonymousState__temp2"],e.customComponents=["ProtocolTip","UnbindBox","HtModal","ServiceContent"],u()(e,n)}h=d.a.Component,s()(S,h),n()(S,[{key:"_constructor",value:function(e){p()(S.prototype.__proto__||Object.getPrototypeOf(S.prototype),"_constructor",this).call(this,e),this.$$refs=new d.a.RefsArray}},{key:"_createData",value:function(){var e,n,t,c,s=this,u=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),p=Object(l.genCompid)(u+"$compid__2305"),d=(p=i()(p,2))[0],_=(p=p[1],Object(l.genCompid)(u+"$compid__2306")),h=(_=i()(_,2))[0],S=(_=_[1],(P=this.__props).isCheck),j=P.onClose,M=P.onCheck,T=P.onClickLoginByOthersPhone,P=void 0!==(P=P.isForce)&&P,U=(U=g.a.getLang(B=v.a.lang,"userCenter")).center_phone_nickname,E=g.a.getLang(B,"common").common_send_fail,B=Object(l.useState)(!1),z=(B=i()(B,2))[0],I=B[1],N=(B=Object(l.useReducer)((function(e,n){return r()({},e,n)}),{avatarUrl:A+"/img/common/icon_avatar_default.png",nickName:U,showUnbindWarm:!1,countdownCur:60,counting:!1,showSmsModal:!1,showConflictModal:!1,conflict_code:"",alipayErrMsg:"",alipayErrCode:""}),(U=i()(B,2))[0]),G=U[1],D=Object(l.useRef)(),H=(Object(l.useEffect)((function(){return Object(f.h)().then((function(e){var n=e.code;e=e.data,0===n&&e&&I(!!e.permit)})),function(){D.current&&clearInterval(D.current)}}),[]),function(){G({showUnbindWarm:!0})}),L=(B=function(){G({showUnbindWarm:!1})},e=a()(o.a.mark((function e(n,t,a){var r;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n)return b.a.showToast({title:"登录失败",icon:"none"}),e.abrupt("return");e.next=3;break;case 3:return r=v.a.loginHandleCallBack,e.next=6,Object(y.c)(x.loginUserData,{avatarUrl:t,nickName:a});case 6:r();case 7:case"end":return e.stop()}}),e,s)}))),function(n,t,o){return e.apply(this,arguments)}),R=function(e){var n=e.guest,t=void 0===(t=e.avatarUrl)?"":t,o=void 0===(o=e.nickName)?"":o,a=v.a.setToken,r=v.a.updateGuest,i={token:i=e.token,expired_at:e.expired_at};(0,v.a.setUser)(Object.assign(v.a.userInfo,{is_guest:n,avatar_url:t,name:o,bindEmail:e.bindEmail,bindPhone:e.bindPhone})),a(i),r(n),L(n,t,o)},J=(n=a()(o.a.mark((function e(n){var t,a,r;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,b.a.showLoading({title:"登录中"}),e.next=4,Object(f.f)(n);case 4:if(r=e.sent,b.a.hideLoading(),t=(r=r||{}).code,a=r.data,r=void 0===(r=r.msg)?"":r,0===(t=void 0===t?-1:t)&&a)return R(a),k.a.postUserBase({type:"show",eventId:"8.312.1.1"}),e.abrupt("return");e.next=12;break;case 12:if(505115===t)return b.a.showModal({title:"该手机号已绑定在另一个喜茶GO账户上",content:"",cancelText:"换手机号",confirmText:"查看详情",confirmColor:"#DEB07F",onCancelPress:function(){T()},onConfirmPress:function(){G({showSmsModal:!0})}}),k.a.postUserBase({type:"show",eventId:"8.200.1.13"}),e.abrupt("return");e.next=16;break;case 16:if(505126===t)return b.a.showModal({title:r,content:"",confirmText:"重新输入",confirmColor:"#DEB07F",onConfirmPress:function(){T()}}),e.abrupt("return");e.next=19;break;case 19:if(505113===t)return H(),e.abrupt("return");e.next=22;break;case 22:O.includes(t)||b.a.showToast({title:r,icon:"none"}),e.next=29;break;case 25:e.prev=25,e.t0=e.catch(0),b.a.showToast({title:E,icon:"none"}),C.a.pointScriptError({page:"pages/login/login_bind_phone/index",error:e.t0});case 29:case"end":return e.stop()}}),e,s,[[0,25]])}))),function(e){return n.apply(this,arguments)}),W=(U=function(e){var n=$.c.getSource($.a.wxAdClickId);k.a.postUserBase({type:"click",eventId:"8.162.2.2"}),n&&k.a.postUserBase({type:"click",eventId:"8.162.2.4",data:{wx_ad_click_id:n,wx_ad_action_type:"REGISTER"}});try{var t=e.detail,o=t.errMsg,a=t.errno;"getPhoneNumber:ok"===o?J({iv:t.iv,encryptedData:t.encryptedData,loginType:"AUTH_PHONE"}):1400001===a?w.b.to(F.loginPhoneSmscode+"?checked=1"):"getPhoneNumber:fail user deny"!==o&&(b.a.showToast({title:o,icon:"none"}),C.a.pointScriptError({page:"pages/login/login_bind_phone/index",error:o}))}catch(e){b.a.showToast({title:"登录失败",icon:"none"}),C.a.pointScriptError({page:"pages/login/login_bind_phone/index",error:e})}},a()(o.a.mark((function e(){return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:k.a.postUserBase({type:"click",eventId:"8.162.2.2"}),my.getPhoneNumber({success:function(e){e=JSON.parse(e.response),J(e={iv:e.sign,encryptedData:e.response,loginType:"AUTH_PHONE"})},fail:function(e){b.a.showToast({title:JSON.stringify(e),icon:"none"})}});case 2:case"end":return e.stop()}}),e,s)}))),function(){G({counting:!0}),D.current=setInterval((function(){var e=N.countdownCur;0<e?G({countdownCur:e-1}):(G({counting:!1,countdownCur:60}),D.current&&clearInterval(D.current))}),1e3)}),q=(t=a()(o.a.mark((function e(){var n,t;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(void 0!==(n=N.counting)&&n)return e.abrupt("return");e.next=3;break;case 3:return e.next=5,Object(m.e)();case 5:t=(n=e.sent).msg,0===n.code?(G({countdownCur:60}),W()):b.a.showToast({title:t});case 8:case"end":return e.stop()}}),e,s)}))),function(){return t.apply(this,arguments)}),K=function(e){G({conflict_code:e=e.detail.value})},Q=(c=a()(o.a.mark((function e(){var n,t,a;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(6===(n=void 0===(n=N.conflict_code)?"":n).length)return e.next=4,Object(f.d)(n);e.next=7;break;case 4:t=(a=(a=e.sent)||{}).code,a=a.msg,0===t?(G({showSmsModal:!1,conflict_code:""}),w.b.to(F.loginConflict+"?code="+n)):b.a.showToast({title:a});case 7:case"end":return e.stop()}}),e,s)}))),function(){return c.apply(this,arguments)}),V=function(e){return function(){var n,t=Object(l.genCompid)(e+"$compid__2308"),o=(t=i()(t,2))[0],a=(t=t[1],Object(l.genCompid)(e+"$compid__2309")),r=(a=i()(a,2))[0],c=(a=a[1],N.showConflictModal),u=N.alipayErrMsg,p=void 0,d="";return d=505140===(n=N.alipayErrCode)?(p="您要登录的喜茶GO账号已绑定其他支付宝账号","01"):505141===n?(p="当前支付宝账号已绑定其他喜茶账号","02"):(p="您要登录的喜茶GO账号已绑定其他支付宝账号","03"),d=A+`/img/my/alipay_login_err_${d}.png`,s.$AF10=n=function(){G({showConflictModal:!1})},s.$AF11=n,l.propsManager.set({visible:c},t,o),l.propsManager.set({onCallBack:s.$AF11},a,r),{anonymousState__temp5:d,anonymousState__temp6:{color:"#3d88ec"},$compid__2308:t,$compid__2309:a,text:p,alipayErrMsg:u}}},X=S,Y=N.showSmsModal?function(e){return function(){var n=Object(l.genCompid)(e+"$compid__2307"),t=(n=i()(n,2))[0],o=(n=n[1],N.countdownCur),a=N.counting,r=(s.$AF6=K,s.$AF7=q,s.$AF8=Q,s.$AF9=function(){G({showSmsModal:!1})},A+"/img/common/icon-close.png");return l.propsManager.set({gravity:"center",visible:!0},n,t),{anonymousState__temp3:{display:"flex",flex:1},anonymousState__temp4:r,$compid__2307:n,counting:a,countdownCur:o}}}(u+"bfjdzzzzzz")():null;return V=N.showConflictModal?V(u+"bfjezzzzzz")():null,this.$AF0=j,this.$AF1=M,this.$AF2=function(){S?z||b.a.showToast({title:g.a.getLang("","login").login_get_phone_limit_tip}):b.a.showToast({title:"请先阅读并勾选协议"})},this.$AF3=U,this.$AF4=B,this.$AF5=function(){T&&T(),k.a.postUserBase({type:"click",eventId:"8.162.2.3"})},l.propsManager.set({marginTop:48,isCheck:S,onCheck:this.$AF1},p,d),N.showUnbindWarm&&l.propsManager.set({onClose:this.$AF4,onClick:this.$AF5},_,h),Object.assign(this.__state,{$compid__2305:p,$compid__2306:_,isForce:P,cdn:A,showGetPhoneBtn:X,canGetPhoneNumber:z,state:N,anonymousState__temp:Y,anonymousState__temp2:V}),this.__state}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){}},{key:"$AF2",value:function(e){}},{key:"$AF3",value:function(e){}},{key:"$AF4",value:function(e){}},{key:"$AF5",value:function(e){}},{key:"$AF6",value:function(e){}},{key:"$AF7",value:function(e){}},{key:"$AF8",value:function(e){}},{key:"$AF9",value:function(e){}},{key:"$AF10",value:function(e){}},{key:"$AF11",value:function(e){}}]),h=s=S,s.$$events=["$AF0","$AF2","$AF3","$AF6","$AF7","$AF8","$AF9","$AF10"],s.$$componentPath="pages/new_member/login_wrapper_v2/login_bind_phone",n=h,Object(_.inject)("user")(Object(_.observer)(n)),Component(t(0).default.createComponent(n))}},[[3504,0,1,2,3]]]); 
 			}); 	require("pages/new_member/login_wrapper_v2/login_bind_phone.js");
 		__wxRoute = 'pages/new_member/login_wrapper_v2/login_phone_smscode';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/login_wrapper_v2/login_phone_smscode.js';	define("pages/new_member/login_wrapper_v2/login_phone_smscode.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[691],{1177:function(e,n,t){e.exports=t.p+"pages/new_member/login_wrapper_v2/login_phone_smscode.wxml"},3016:function(e,n,t){t(1177)},3017:function(e,n,t){},3509:function(e,n,t){t.r(n),t(3016),n=t(2);var o=t.n(n),a=(n=t(8),t.n(n)),s=(n=t(16),t.n(n)),r=(n=t(1),t.n(n)),i=(n=t(5),t.n(n)),c=(n=t(6),n=t.n(n),t(3)),u=t.n(c),p=(c=t(9),t.n(c)),h=(c=t(7),c=t.n(c),t(0)),l=t.n(h),d=t(20),_=t(47),m=t(94),g=t(18),f=t(12),v=t(14),C=t(10),b=t(4),k=t(38),y=t(13),$=t(86),S=t(29),w=t(36),P=(t(3017),t(125)),F=b.c.hosts.cdn,A=b.c.routes,x=b.c.eventNames,O=[500001,500002,503001];function j(){var e,n;i()(this,j);for(var t=arguments.length,o=Array(t),a=0;a<t;a++)o[a]=arguments[a];return(n=e=u()(this,(e=j.__proto__||Object.getPrototypeOf(j)).call.apply(e,[this].concat(o)))).$usedState=["$compid__2310","$compid__2311","isForce","cdn","isFromMessage","anonymousState__temp","phone","center_phone_login_input1","isClickChangePhone","smsCode","center_phone_login_input2","countdown","canSandSms","isNotSignPrivacy","havePhone","haveSmsCode","showUnbindWarm","state","anonymousState__temp2","title","desc","zone","changePhoneBtnTxt","center_phone_login_sms","btnText"],e.customComponents=["ProtocolTip","UnbindBox","HtModal","ServiceContent"],u()(e,n)}b=l.a.Component,c()(j,b),n()(j,[{key:"_constructor",value:function(e){p()(j.prototype.__proto__||Object.getPrototypeOf(j.prototype),"_constructor",this).call(this,e),this.$$refs=new l.a.RefsArray}},{key:"_createData",value:function(){var e,n,t=this,i=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),c=Object(h.genCompid)(i+"$compid__2310"),u=(c=r()(c,2))[0],p=(c=c[1],Object(h.genCompid)(i+"$compid__2311")),d=(p=r()(p,2))[0],b=(p=p[1],(E=this.__props).isCheck),j=E.onClose,z=E.onCheck,M=void 0!==(M=E.isForce)&&M,T=E.defaultPhone,I=E.defaultZone,E=w.b.getInstance().studentMessageParams.key,B=Boolean(void 0===E?"":E)&&Boolean(T),U=(E=v.a.lang,Object(h.useReducer)((function(e,n){return s()({},e,n)}),{canSandSms:!1,zone:"86",havePhone:!1,haveSmsCode:!1,showUnbindWarm:!1,userProtocol:void 0,privacyProtocol:void 0,phone:"",smsCode:"",isClickChangePhone:!1,showConflictModal:!1,alipayErrMsg:"",alipayErrCode:""})),L=(U=r()(U,2))[0],N=U[1],W=(U=Object(h.useState)(0),(U=r()(U,2))[0]),G=U[1],R=Object(h.useRef)(),D=(U=C.a.getLang(E,"userCenter")).center_phone_login_button,H=U.center_phone_login_input1,J=U.center_phone_login_input2,q=U.center_phone_login_sms,Z=U.login_placeholder_phone,K=(U=C.a.getLang(E,"common")).loading_text,Q=U.common_send_success,V=U.common_reload_failed,X=U.common_loading,Y=(E=D,Object(h.useEffect)((function(){return N({zone:l.a.zoneCode||"86"}),y.a.postUserBase({type:"show",eventId:"1.29.1.1"}),y.a.postUserBase({type:"show",eventId:"8.162.3.1"}),w.b.getInstance().studentMessageParams=s()({},w.b.getInstance().studentMessageParams,{isChangePhone:!1}),S.a.on(x.zoneCode,(function(e){return N({zone:e||"86"}),!1})),function(){S.a.off(x.zoneCode)}}),[]),Object(h.useEffect)((function(){N({phone:T,zone:I,canSandSms:!0,havePhone:!!T})}),[T,I]),U=function(){B&&!de||Object(g.g)(A.zoneSelect)},D=function(e){N((e=e.detail.value)&&0<e.length?{canSandSms:!0,havePhone:!0,phone:e}:{canSandSms:!1,havePhone:!1})},e=a()(o.a.mark((function e(){var n,a,s,r,i;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,s=L.canSandSms,n=L.phone,a=L.zone,0<W||!s)return e.abrupt("return");e.next=4;break;case 4:if(n){e.next=7;break}return f.a.showToast({title:Z,icon:"none"}),e.abrupt("return");case 7:return f.a.showLoading({title:K}),e.next=10,Object(_.t)({phone:Object(P.a)(n),zone:a,phoneHasError:!0,cryptoLevel:2});case 10:if(s=e.sent,f.a.hideLoading(),r=(i=s||{}).code,i=void 0===(i=i.msg)?"":i,0===(r=void 0===r?-1:r))return f.a.showToast({title:Q,icon:"none"}),ee(60),e.abrupt("return");e.next=17;break;case 17:f.a.showToast({title:i,icon:"none"}),e.next=24;break;case 20:e.prev=20,e.t0=e.catch(0),f.a.showToast({title:V,icon:"none"}),k.a.pointScriptError({page:"pages/login/login_phone_smscode/index",error:e.t0});case 24:case"end":return e.stop()}}),e,t,[[0,20]])}))),function(){return e.apply(this,arguments)}),ee=(Object(h.useEffect)((function(){W<=0&&R.current&&clearInterval(R.current)}),[W]),function(e){0<e&&(G(e),R.current=setInterval((function(){G((function(e){return e-1}))}),1e3))}),ne=function(e){var n=e.guest,t=e.avatarUrl,o=e.nickName,a=v.a.setToken,s=v.a.updateGuest,r={token:r=e.token,expired_at:e.expired_at};(0,v.a.setUser)(Object.assign(v.a.userInfo,{is_guest:n,avatar_url:void 0===t?"":t,name:void 0===o?"":o,bindEmail:e.bindEmail,bindPhone:e.bindPhone})),a(r),s(n),te(n)},te=function(e){e?f.a.showToast({title:V,icon:"none"}):(0,v.a.loginHandleCallBack)()},oe=function(){var e=L.phone;y.a.postUserBase({type:"show",eventId:"8.162.3.3"}),f.a.showModal({title:"手机号"+e+"已绑定在另一个喜茶GO账户",content:"",cancelText:"换手机号",confirmText:"查看详情",confirmColor:"#DEB07F",onCancelPress:function(){y.a.postUserBase({type:"click",eventId:"8.162.3.4"}),R.current&&clearInterval(R.current),N({phone:"",smsCode:"",havePhone:!1,haveSmsCode:!1,canSandSms:!1}),G(0)},onConfirmPress:function(){g.b.to(A.loginConflict),y.a.postUserBase({type:"click",eventId:"8.162.3.5"})}})},ae=(n=a()(o.a.mark((function e(){var n,a,s,r,i,c,u,p,h;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=L.phone,a=L.smsCode,s=L.zone,i=v.a.isNotSignPrivacy,!b&&i)return f.a.showToast({title:"请先阅读并勾选协议"}),e.abrupt("return");e.next=5;break;case 5:return y.a.postUserBase({type:"click",eventId:"8.162.3.2"}),e.prev=6,f.a.showLoading({title:X}),r=$.c.getSource($.a.wxAdClickId),i=Object(P.a)(n),c={channel:"A",phone:i,smsCode:a,loginType:"APP_CODE",zone:s,cryptoLevel:2},e.next=13,Object(m.f)(c);case 13:if(c=e.sent,f.a.hideLoading(),u=(h=c||{}).code,p=h.data,h=h.msg,0===(u=void 0===u?-1:u)&&p)return ne(p),r&&y.a.postUserBase({type:"click",eventId:"8.162.2.4",data:{wx_ad_click_id:r,wx_ad_action_type:"REGISTER"}}),e.abrupt("return");e.next=20;break;case 20:if(505115===u)return oe(),e.abrupt("return");e.next=23;break;case 23:if(505126===u)return f.a.showModal({title:h,content:"",confirmText:"重新输入",confirmColor:"#DEB07F",onConfirmPress:function(){R.current&&clearInterval(R.current),N({phone:"",smsCode:"",havePhone:!1,haveSmsCode:!1,canSandSms:!1}),G(0)}}),e.abrupt("return");e.next=26;break;case 26:if(505113===u)return N({showUnbindWarm:!0}),e.abrupt("return");e.next=29;break;case 29:O.includes(u)||f.a.showToast({title:h||V,icon:"none"}),e.next=36;break;case 32:e.prev=32,e.t0=e.catch(6),f.a.showToast({title:V,icon:"none"}),k.a.pointScriptError({page:"pages/login/login_phone_smscode/index",error:e.t0});case 36:case"end":return e.stop()}}),e,t,[[6,32]])}))),function(){return n.apply(this,arguments)}),se=function(e){return function(){var n,o=Object(h.genCompid)(e+"$compid__2312"),a=(o=r()(o,2))[0],s=(o=o[1],Object(h.genCompid)(e+"$compid__2313")),i=(s=r()(s,2))[0],c=(s=s[1],L.showConflictModal),u=L.alipayErrMsg,p=void 0,l="";return l=505140===(n=L.alipayErrCode)?(p="您要登录的喜茶GO账号已绑定其他支付宝账号","01"):505141===n?(p="当前支付宝账号已绑定其他喜茶账号","02"):(p="您要登录的喜茶GO账号已绑定其他支付宝账号","03"),l=F+`/img/my/alipay_login_err_${l}.png`,t.$AF9=n=function(){N({showConflictModal:!1})},t.$AF10=n,h.propsManager.set({visible:c},o,a),h.propsManager.set({onCallBack:t.$AF10},s,i),{anonymousState__temp3:l,anonymousState__temp4:{color:"#3d88ec"},$compid__2312:o,$compid__2313:s,text:p,alipayErrMsg:u}}},re=L.canSandSms,ie=L.havePhone,ce=L.haveSmsCode,ue=L.zone,pe=L.showUnbindWarm,he=L.phone,le=L.smsCode,de=L.isClickChangePhone,_e=v.a.isNotSignPrivacy,me=de?"恢复默认":"更换手机",ge=B?function(){var e=L.isClickChangePhone;return B||e?{isClickChangePhone:e}:null}():null;return se=L.showConflictModal?se(i+"bfjgzzzzzz")():null,this.$AF0=j,this.$AF1=U,this.$AF2=D,this.$AF3=function(){var e=L.isClickChangePhone,n=L.zone,t=e?T:"";w.b.getInstance().studentMessageParams=s()({},w.b.getInstance().studentMessageParams,{isChangePhone:!e}),N({isClickChangePhone:!e,phone:t,zone:e?I:n,canSandSms:e,havePhone:!!t})},this.$AF4=function(e){N((e=e.detail.value)&&0<e.length?{haveSmsCode:!0,smsCode:e}:{haveSmsCode:!1})},this.$AF5=Y,this.$AF6=z,this.$AF7=ae,this.$AF8=function(){N({showUnbindWarm:!1})},_e&&h.propsManager.set({marginTop:48,isCheck:b,onCheck:this.$AF6},c,u),pe&&h.propsManager.set({onButton:this.$AF8},p,d),Object.assign(this.__state,{$compid__2310:c,$compid__2311:p,isForce:M,cdn:F,isFromMessage:B,anonymousState__temp:ge,phone:he,center_phone_login_input1:H,isClickChangePhone:de,smsCode:le,center_phone_login_input2:J,countdown:W,canSandSms:re,isNotSignPrivacy:_e,havePhone:ie,haveSmsCode:ce,showUnbindWarm:pe,state:L,anonymousState__temp2:se,title:"手机号登录",desc:"登录后即可体验，更好的贵宾服务",zone:ue,changePhoneBtnTxt:me,center_phone_login_sms:q,btnText:E}),this.__state}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){}},{key:"$AF2",value:function(e){}},{key:"$AF3",value:function(e){}},{key:"$AF4",value:function(e){}},{key:"$AF5",value:function(e){}},{key:"$AF6",value:function(e){}},{key:"$AF7",value:function(e){}},{key:"$AF8",value:function(e){}},{key:"$AF9",value:function(e){}},{key:"$AF10",value:function(e){}}]),b=c=j,c.$$events=["$AF0","$AF1","$AF2","$AF3","$AF4","$AF5","$AF7","$AF9"],c.$$componentPath="pages/new_member/login_wrapper_v2/login_phone_smscode",n=b,Object(d.inject)("user")(Object(d.observer)(n)),Component(t(0).default.createComponent(n))}},[[3509,0,1,2,3]]]); 
 			}); 	require("pages/new_member/login_wrapper_v2/login_phone_smscode.js");
 		__wxRoute = 'pages/new_member/login_wrapper_v2/unbind_box';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/login_wrapper_v2/unbind_box.js';	define("pages/new_member/login_wrapper_v2/unbind_box.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[692],{1178:function(e,n,t){e.exports=t.p+"pages/new_member/login_wrapper_v2/unbind_box.wxml"},3018:function(e,n,t){t(1178)},3019:function(e,n,t){},3508:function(e,n,t){t.r(n),t(3018),n=t(1);var o=t.n(n),_=(n=t(5),t.n(n)),r=(n=t(6),n=t.n(n),t(3)),i=t.n(r),c=(r=t(9),t.n(r)),p=(r=t(7),r=t.n(r),t(0)),s=t.n(p),a=t(20),u=t(14),h=t(10),b=t(4),d=(t(3019),b.c.hosts.cdn);function l(){var e,n;_()(this,l);for(var t=arguments.length,o=Array(t),r=0;r<t;r++)o[r]=arguments[r];return(n=e=i()(this,(e=l.__proto__||Object.getPrototypeOf(l)).call.apply(e,[this].concat(o)))).$usedState=["$compid__2292","cdn","center_phone_unbind_text1","center_phone_unbind_text2","center_phone_unbind_service"],e.customComponents=["ServiceContent"],i()(e,n)}b=s.a.Component,r()(l,b),n()(l,[{key:"_constructor",value:function(e){c()(l.prototype.__proto__||Object.getPrototypeOf(l.prototype),"_constructor",this).call(this,e),this.$$refs=new s.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var e=this.$prefix,n=(e=Object(p.genCompid)(e+"$compid__2292"),(e=o()(e,2))[0]),t=(e=e[1],(c=this.__props).onClose),_=c.onClick,r=(c=h.a.getLang(c=u.a.lang,"userCenter")).center_phone_unbind_text1,i=c.center_phone_unbind_text2,c=c.center_phone_unbind_service;return this.$AF0=function(){t&&t(),_&&_()},this.$AF1=t,p.propsManager.set({title:"登录"},e,n),Object.assign(this.__state,{$compid__2292:e,cdn:d,center_phone_unbind_text1:r,center_phone_unbind_text2:i,center_phone_unbind_service:c}),this.__state}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){}}]),b=r=l,r.$$events=["$AF0","$AF1"],r.$$componentPath="pages/new_member/login_wrapper_v2/unbind_box",n=b,Object(a.inject)("user")(Object(a.observer)(n)),Component(t(0).default.createComponent(n))}},[[3508,0,1,2,3]]]); 
 			}); 	require("pages/new_member/login_wrapper_v2/unbind_box.js");
 		__wxRoute = 'pages/new_member/member_center/_member_center/CardProgress/CardProgress';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/member_center/_member_center/CardProgress/CardProgress.js';	define("pages/new_member/member_center/_member_center/CardProgress/CardProgress.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[693],{1162:function(e,t,n){e.exports=n.p+"pages/new_member/member_center/_member_center/CardProgress/CardProgress.wxml"},2987:function(e,t,n){n(1162)},2988:function(e,t,n){},3707:function(e,t,n){n.r(t),n(2987),t=n(5);var r,o=n.n(t),a=(t=n(6),t=n.n(t),n(3)),s=n.n(a),l=(a=n(9),n.n(a)),m=(a=n(7),a=n.n(a),n(0)),i=n.n(m),_=n(4),c=n(115),p=n(13),u=(n(2988),_.c.hosts.cdn);function x(){var e,t;o()(this,x);for(var n=arguments.length,r=Array(n),a=0;a<n;a++)r[a]=arguments[a];return(t=e=s()(this,(t=x.__proto__||Object.getPrototypeOf(x)).call.apply(t,[this].concat(r)))).$usedState=["anonymousState__temp3","anonymousState__temp4","anonymousState__temp5","anonymousState__temp6","showProcess","isShowPlanet","anonymousState__temp","index","levelPercent","memberCenter","anonymousState__temp2","cdn","singleTxt","curExps","MaxExps","finalTxt","level","exps","maxExp","isKeepLevel","levels","minExp"],e.toMemberRule=function(t){t.stopPropagation(),t=e.props.level,i.a.navigateTo({url:_.u.memberExpsDetail}),p.a.postUserBase({type:"click",eventId:"8.148.2.2",data:{level_id:"lv"+t}})},e.computedNeedExp=function(){var t,n,r=e.props,o=void 0===(n=r.index)?0:n,a=void 0===(n=r.level)?1:n,s=r.maxExp-r.exps;return 0<(n=(t=void 0===(t=r.levels)?[]:t).filter((function(e,t){return a-1<t&&t<o}))).length&&n.forEach((function(e,t){s=e.maxExp-e.minExp+s})),s},e.getGantanImgSrc=function(e){var t="member_center_icon_gantan01";switch(!0){case[0,1].includes(e):t="member_center_icon_gantan02";break;case[4].includes(e):t="member_center_icon_gantan01_vips"}return u+"/img/new_member/center/"+t+".png"},e.customComponents=[],s()(e,t)}r=m.Component,a()(x,r),t()(x,[{key:"_constructor",value:function(){l()(x.prototype.__proto__||Object.getPrototypeOf(x.prototype),"_constructor",this).apply(this,arguments),this.$$refs=new i.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var e=this.$prefix,t=(i=this.__props).index,n=i.levelPercent,r=i.maxExp,o=i.isKeepLevel,a=t+1<(p=i.level),s=p<t+1,l=1<p&&p===t+1,i=Number(i.exps),_=(r=Number(r),Number(r-i)),p=(o=5===p&&o,s=s?this.computedNeedExp():0,o=o?"保级成功，到期后可继续享有黑卡贵宾特权":["消费1元可升级至下一级，升级后额外解锁3项特权","还需"+_+"成长值升级至下一级，升级后额外解锁2项特权","还需"+_+"成长值可升至资深贵宾，额外解锁3项特权","完成3项升级任务可升至黑卡贵宾，额外解锁3项特权 ","完成2项保级任务，可继续享有黑卡贵宾特权"][p-1],_=a?"已超越该等级":["消费满1元可升至进阶贵宾","再累积"+s+"成长值成为进阶贵宾","再累积"+s+"成长值成为高阶贵宾","再累积"+s+"成长值成为资深贵宾","完成3项升级任务成为黑卡贵宾"][t],s=(a=t+1===p||4===t)?this._createGantanData(e+"bgaczzzzzz")(t):null,l&&a?this._createGantanData(e+"bgadzzzzzz")(t):null),x=(e=l?null:Object(m.internal_inline_style)({color:c.f[t].txtColor}),t<3&&l?Object(m.internal_inline_style)({color:c.f[t].expColor}):null),b=t<3&&l?Object(m.internal_inline_style)({color:c.f[t].maxColor}):null,v=l?Object(m.internal_inline_style)({color:c.f[t].explainColor}):null;return Object.assign(this.__state,{anonymousState__temp3:e,anonymousState__temp4:x,anonymousState__temp5:b,anonymousState__temp6:v,showProcess:l,isShowPlanet:a,anonymousState__temp:s,index:t,levelPercent:n,memberCenter:c.f,anonymousState__temp2:p,cdn:u,singleTxt:_,curExps:i,MaxExps:r,finalTxt:o}),this.__state}},{key:"_createGantanData",value:function(e){return function(e){return{imgSrc:u+"/img/new_member/v3/member_center/icon_member_center_card_tip_lv"+(e+1)+".png"}}}}]),r=a=x,a.$$events=["toMemberRule"],a.$$componentPath="pages/new_member/member_center/_member_center/CardProgress/CardProgress",(t=r).defaultProps={level:1,index:0},Component(n(0).default.createComponent(t))}},[[3707,0,1,2,4,3]]]); 
 			}); 	require("pages/new_member/member_center/_member_center/CardProgress/CardProgress.js");
 		__wxRoute = 'pages/new_member/member_center/_member_center/ExtraPrograssPlanet/ExtraPrograssPlanet';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/member_center/_member_center/ExtraPrograssPlanet/ExtraPrograssPlanet.js';	define("pages/new_member/member_center/_member_center/ExtraPrograssPlanet/ExtraPrograssPlanet.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[694],{1165:function(e,t,n){e.exports=n.p+"pages/new_member/member_center/_member_center/ExtraPrograssPlanet/ExtraPrograssPlanet.wxml"},2993:function(e,t,n){n(1165)},2994:function(e,t,n){},3624:function(e,t,n){n.r(t),n(2993),t=n(5);var r,a=n.n(t),o=(t=n(6),t=n.n(t),n(3)),s=n.n(o),i=(o=n(9),n.n(o)),p=(o=n(7),o=n.n(o),n(0)),l=n.n(p),c=n(4),u=(n(2994),c.c.hosts.cdn);function m(){var e,t;a()(this,m);for(var n=arguments.length,r=Array(n),o=0;o<n;o++)r[o]=arguments[o];return(t=e=s()(this,(t=m.__proto__||Object.getPrototypeOf(m)).call.apply(t,[this].concat(r)))).$usedState=["anonymousState__temp4","loopArray766","cdn","$AC__116","level","levels","exps","yearConsumeTimes","current","maxExp","registerDays"],e.toMemberRule=function(e){l.a.navigateTo({url:c.u.memberExpsDetail})},e.computedAccumulateLevels=function(){var t=(r=e.props).levels,n=r.level,r=r.exps,a=(t=t&&0<t.length?t.filter((function(e,t){return t<n-1})):[],0);return t.map((function(e){return a+=e.maxExp-e.minExp})),a=r+a},e.dealData=function(){var t=(i=e.props).yearConsumeTimes,n=i.current,r=i.maxExp,a=i.exps,o=i.registerDays,s=i.level,i=i.levels,p=e.computedAccumulateLevels(),l=5===s;return i=l?9999<r?9999:r:i&&i[4]?i[4].minExp:0,p=l?a:p,4===s&&n+1===s?[{name:"成长值",startTxt:a,EndTxt:r,percent:100*(1<a/r?1:a/r)},{name:"消费",startTxt:t,EndTxt:"12次",percent:1<t/12?100:t/12*100},{name:"注册",startTxt:o,EndTxt:"180天",percent:1<o/180?100:o/180*100}]:l&&n+1===s?[{name:"成长值",startTxt:p,EndTxt:i,percent:100*(1<p/i?1:p/i)},{name:"消费",startTxt:t,EndTxt:"12次",percent:1<t/12?100:t/12*100}]:[]},e.customComponents=[],s()(e,t)}r=p.Component,o()(m,r),t()(m,[{key:"_constructor",value:function(){i()(m.prototype.__proto__||Object.getPrototypeOf(m.prototype),"_constructor",this).apply(this,arguments),this.$$refs=new l.a.RefsArray}},{key:"handleRedirect",value:function(e){}},{key:"_createData",value:function(){var e=this,t=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),n=(this.$AF0=function(e){e.preventDefault(),e.stopPropagation()},this.dealData().length),r=n?this.dealData():[],a=n?this.dealData().map((function(n,r){var a=null;return{$LS__temp2:a=(n={$original:Object(p.internal_get_original)(n)}).$original?e.dealData().length?e._createProgressData(t+"bgabzzzzzz"+r)(n.$original.name,n.$original.startTxt,n.$original.EndTxt,n.$original.percent,r):null:a,$original:n.$original}})):[];return Object.assign(this.__state,{anonymousState__temp4:n,loopArray766:a,cdn:u,$AC__116:r}),this.__state}},{key:"_createProgressData",value:function(e){return function(e,t,n,r,a){return{anonymousState__temp3:a+"strip",percent:r,name:e,startTxt:t,EndTxt:n}}}},{key:"$AF0",value:function(e){e.stopPropagation()}}]),r=o=m,o.$$events=["$AF0"],o.$$componentPath="pages/new_member/member_center/_member_center/ExtraPrograssPlanet/ExtraPrograssPlanet",(t=r).defaultProps={index:0,maxExp:300,exps:0,yearConsumeTimes:0},Component(n(0).default.createComponent(t))}},[[3624,0,1,2,3]]]); 
 			}); 	require("pages/new_member/member_center/_member_center/ExtraPrograssPlanet/ExtraPrograssPlanet.js");
 		__wxRoute = 'pages/new_member/member_center/_member_center/LevelDescModal/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/member_center/_member_center/LevelDescModal/index.js';	define("pages/new_member/member_center/_member_center/LevelDescModal/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[695],{1164:function(e,t,o){e.exports=o.p+"pages/new_member/member_center/_member_center/LevelDescModal/index.wxml"},2991:function(e,t,o){o(1164)},2992:function(e,t,o){},3705:function(e,t,o){o.r(t),o(2991),t=o(1);var n,i=o.n(t),r=(t=o(5),o.n(t)),s=(t=o(6),t=o.n(t),o(3)),a=o.n(s),c=(s=o(9),o.n(s)),p=(s=o(7),s=o.n(s),o(0)),l=o.n(p),_=o(115),m=o(4);function u(){var e,t;r()(this,u);for(var o=arguments.length,n=Array(o),i=0;i<o;i++)n[i]=arguments[i];return(t=e=a()(this,(e=u.__proto__||Object.getPrototypeOf(u)).call.apply(e,[this].concat(n)))).$usedState=["anonymousState__temp","levelDesc","loopArray765","$compid__2316","$compid__2317","type","centerUpgradeDesc","descKey","linkTxt","children","visible","onClose","level","isExperienceMember","current","isKeepLevel","isDescribe","titleTxt"],e.customComponents=["ContentSheet","IconImage"],a()(e,t)}o(2992),n=l.a.Component,s()(u,n),t()(u,[{key:"_constructor",value:function(e){c()(u.prototype.__proto__||Object.getPrototypeOf(u.prototype),"_constructor",this).call(this,e),this.$$refs=new l.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var e=this.$prefix,t=Object(p.genCompid)(e+"$compid__2316"),o=(t=i()(t,2))[0],n=(t=t[1],e=Object(p.genCompid)(e+"$compid__2317"),(e=i()(e,2))[0]),r=(e=e[1],(g=this.__props).visible),s=g.level,a=g.isExperienceMember,c=g.current,u=g.isKeepLevel,b=g.isDescribe,d=g.linkTxt,v=void 0===(v=g.titleTxt)?"":v,h=void 0===(g=g.type)?0:g,g=Object(p.useState)(""),$=(g=i()(g,2))[0],f=g[1],x=(Object(p.useEffect)((function(){switch(!0){case b:f("isDescribe");break;case[0,1,2,3].includes(c):f("lv"+s);break;case a&&5!==s:f("isExp");break;case u&&5===s:f("isKeepLevel");break;case 5===s:f("lv5");break;case 5!==s:f("notlv5");break;default:f("")}}),[c,s,a,u,b]),g=function(){var e=b?m.u.questionCommon+"?name=common":m.u.memberExpsDetail;1===h&&(e=m.u.coupon),l.a.navigateTo({url:e})},Object(p.useCallback)((function(e){e.stopPropagation()}),[]));return v=""+(v||"贵宾特权说明"),this.$AF0=x,this.$AF1=g,x=_.d[$]&&_.d[$].bottomText&&_.d[$].bottomText.length?_.d[$].bottomText.map((function(e,t){return e={$original:Object(p.internal_get_original)(e)},{$LS__temp3:_.d[$]&&_.d[$].bottomText&&_.d[$].bottomText.length?"level_desc_"+t:null,$original:e.$original}})):[],p.propsManager.set({visible:r,title:v,onClickClose:this.__props.onClose},t,o),p.propsManager.set({type:"arrowRightGold"},e,n),Object.assign(this.__state,{anonymousState__temp:v,levelDesc:_.d,loopArray765:x,$compid__2316:t,$compid__2317:e,type:h,centerUpgradeDesc:_.c,descKey:$,linkTxt:d}),this.__state}},{key:"$AF0",value:function(e){e.stopPropagation()}},{key:"$AF1",value:function(e){}}]),n=s=u,s.$$events=["$AF0","$AF1"],s.$$componentPath="pages/new_member/member_center/_member_center/LevelDescModal/index",t=n,Component(o(0).default.createComponent(t))}},[[3705,0,1,2,4,3]]]); 
 			}); 	require("pages/new_member/member_center/_member_center/LevelDescModal/index.js");
 		__wxRoute = 'pages/new_member/member_center/_member_center/MemberCenterNavbar/MemberCenterNavbar';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/member_center/_member_center/MemberCenterNavbar/MemberCenterNavbar.js';	define("pages/new_member/member_center/_member_center/MemberCenterNavbar/MemberCenterNavbar.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[696],{1155:function(t,e,n){t.exports=n.p+"pages/new_member/member_center/_member_center/MemberCenterNavbar/MemberCenterNavbar.wxml"},2973:function(t,e,n){n(1155)},2974:function(t,e,n){},3717:function(t,e,n){n.r(e),n(2973),e=n(5);var o=n.n(e),r=(e=n(6),e=n.n(e),n(3)),a=n.n(r),i=(r=n(9),n.n(r)),s=(r=n(7),r=n.n(r),n(0)),p=n.n(s),c=n(20),b=n(4),l=n(19),m=n(14),_=(n(2974),n(13)),u=b.c.hosts.cdn,d=b.c.routes;function h(){var t,e;o()(this,h);for(var n=arguments.length,r=Array(n),i=0;i<n;i++)r[i]=arguments[i];return(e=t=a()(this,(e=h.__proto__||Object.getPrototypeOf(h)).call.apply(e,[this].concat(r)))).$usedState=["anonymousState__temp","loopArray768","isPosition","fontColor","bgColor","darkIcon","cdn","actIndex","onlyMemberCenter","tabTxtAry","paddingTop","isHome","isPadding","children","studentType","diyNavigate"],t.back=function(e){e.stopPropagation(),(e=!(!t.props||!t.props.diyNavigate)&&t.props.diyNavigate)?e():p.a.navigateBack()},t.home=function(){p.a.switchTab({url:d.home})},t.clickTab=function(e){t.props.onlyMemberCenter||(1===e&&t.point("click"),t.props.onClickTab&&t.props.onClickTab(e))},t.point=function(t){_.a.postUserBase({eventId:"8.209.2.1",type:t,data:{student_type:((m.a||{}).studentInfo||{}).isStudent?0:1}})},t.$AF0Map={},t.customComponents=[],a()(t,e)}b=s.Component,r()(h,b),e()(h,[{key:"_constructor",value:function(t){i()(h.prototype.__proto__||Object.getPrototypeOf(h.prototype),"_constructor",this).call(this,t),this.state={paddingTop:0},this.$$refs=new p.a.RefsArray}},{key:"componentWillMount",value:function(){var t=Object(l.f)();this.setState({paddingTop:t.statusBarHeight||0}),this.point("show")}},{key:"_createData",value:function(){var t=this,e=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.__state.paddingTop),n=void 0!==(n=(c=this.__props).isPosition)&&n,o=c.fontColor,r=c.bgColor,a=void 0!==(a=c.darkIcon)&&a,i=void 0===(i=c.actIndex)?0:i,p=c.onlyMemberCenter,c=c.studentType,b=(c=(p=void 0!==p&&p)?[""]:["阿喜卡",2===(void 0===c?1:c)?"学子卡YOUNG":"学子卡"],e=Object(s.internal_inline_style)({height:e+"px"}),c.map((function(e,n){e={$original:Object(s.internal_get_original)(e)};var o="bgagz"+n;return t.$AF0Map[o]=function(){t.clickTab(n)},{_$indexKey:o,$LS__temp3:"member-center-tab-item"+n,$original:e.$original}})));return Object.assign(this.__state,{anonymousState__temp:e,loopArray768:b,isPosition:n,fontColor:o,bgColor:r,darkIcon:a,cdn:u,actIndex:i,onlyMemberCenter:p,tabTxtAry:c}),this.__state}},{key:"$AF0",value:function(t){for(var e,n=arguments.length,o=Array(1<n?n-1:0),r=1;r<n;r++)o[r-1]=arguments[r];return this.$AF0Map[t]&&(e=this.$AF0Map)[t].apply(e,o)}}]),b=r=h,r.$$events=["back","$AF0"],r.$$componentPath="pages/new_member/member_center/_member_center/MemberCenterNavbar/MemberCenterNavbar",e=b,Object(c.inject)("user")(Object(c.observer)(e)),Component(n(0).default.createComponent(e))}},[[3717,0,1,2,3]]]); 
 			}); 	require("pages/new_member/member_center/_member_center/MemberCenterNavbar/MemberCenterNavbar.js");
 		__wxRoute = 'pages/new_member/member_center/_member_center/SwiperCard/SwiperCard';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/member_center/_member_center/SwiperCard/SwiperCard.js';	define("pages/new_member/member_center/_member_center/SwiperCard/SwiperCard.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[697],{1161:function(e,t,n){e.exports=n.p+"pages/new_member/member_center/_member_center/SwiperCard/SwiperCard.wxml"},2985:function(e,t,n){n(1161)},2986:function(e,t,n){},3708:function(e,t,n){n.r(t),n(2985),t=n(1);var r=n.n(t),i=(t=n(5),n.n(t)),o=(t=n(6),t=n.n(t),n(3)),a=n.n(o),p=(o=n(9),n.n(o)),s=(o=n(7),o=n.n(o),n(0)),c=n.n(s),l=n(13),m=n(4),u=n(115),_=(n(2986),m.c.hosts.cdn);function d(){var e,t;i()(this,d);for(var n=arguments.length,r=Array(n),o=0;o<n;o++)r[o]=arguments[o];return(t=e=a()(this,(e=d.__proto__||Object.getPrototypeOf(d)).call.apply(e,[this].concat(r)))).$usedState=["loopArray767","current","memberCenter","auditTime","needAudit","experienceDate"],e.$AF1Map={},e.customComponents=["CardProgress"],a()(e,t)}m=c.a.Component,o()(d,m),t()(d,[{key:"_constructor",value:function(e){p()(d.prototype.__proto__||Object.getPrototypeOf(d.prototype),"_constructor",this).call(this,e),this.$$refs=new c.a.RefsArray}},{key:"_createData",value:function(){var e=this,t=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),n=(y=this.__props).current,i=y.togglePlanet,o=y.changeSwiper,a=(y=(v=y.growAccount)||{}).level,p=y.auditTime,c=y.levelPercent,m=y.maxExp,d=y.exps,f=y.nextLevelExp,h=y.isKeepLevel,x=y.levels,g=y.minExp,$=y.isExperience,v=y.experienceDate,b=y.yearConsumeTimes,y=y.needAudit,C=function(e,t){t&&(i&&i(),l.a.postUserBase({type:"click",eventId:"8.148.2.3",data:{level_id:"lv"+a}}),e.stopPropagation())},w=(this.$AF0=function(e){o&&o(e)},u.f.map((function(i,o){i={$original:Object(s.internal_get_original)(i)};var l=o+1===a,v=o+1===a,y=l||4===n,w=1===$&&4===n&&5!==a,A=_+u.f[o].swiperCardBg,S="swiper-item"+o,F="bgaez"+o,O=(e.$AF1Map[F]=function(e){return C(e,y)},v?Object(s.internal_inline_style)({color:u.f[o].txtColor}):null),k=(l||4===o&&w)&&p&&0<o?Object(s.internal_inline_style)({color:u.f[o].txtColor}):null,E=Object(s.genCompid)(t+"bgafzzzzzz"+o,!0),L=(E=r()(E,2))[0];return s.propsManager.set({level:a,index:o,levelPercent:c,maxExp:m,exps:d,nextLevelExp:f,isKeepLevel:h,yearConsumeTimes:b,levels:x,minExp:g},E=E[1],L),{isCur:l,isShowCurLabel:v,clickCardShowModal:y,isExperiencing:w,cardImg:A,$LS__temp2:S,_$indexKey:F,$LS__temp4:O,$LS__temp6:k,$compid__2318:E,$original:i.$original}})));return Object.assign(this.__state,{loopArray767:w,current:n,memberCenter:u.f,auditTime:p,needAudit:y,experienceDate:v}),this.__state}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){for(var t,n=arguments.length,r=Array(1<n?n-1:0),i=1;i<n;i++)r[i-1]=arguments[i];return this.$AF1Map[e]&&(t=this.$AF1Map)[e].apply(t,r)}}]),m=o=d,o.$$events=["$AF0","$AF1"],o.$$componentPath="pages/new_member/member_center/_member_center/SwiperCard/SwiperCard",t=m,Component(n(0).default.createComponent(t))}},[[3708,0,1,2,4,3]]]); 
 			}); 	require("pages/new_member/member_center/_member_center/SwiperCard/SwiperCard.js");
 		__wxRoute = 'pages/new_member/member_center/_member_center/benefit_item/benefit_item';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/member_center/_member_center/benefit_item/benefit_item.js';	define("pages/new_member/member_center/_member_center/benefit_item/benefit_item.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[698],{1163:function(e,t,n){e.exports=n.p+"pages/new_member/member_center/_member_center/benefit_item/benefit_item.wxml"},2989:function(e,t,n){n(1163)},2990:function(e,t,n){},3706:function(e,t,n){n.r(t),n(2989),t=n(16);var i,o=n.n(t),r=(t=n(5),n.n(t)),l=(t=n(6),t=n.n(t),n(3)),a=n.n(l),s=(l=n(9),n.n(l)),p=(l=n(7),l=n.n(l),n(0)),c=n.n(p),_=n(4),u=n(115),m=n(11),b=n(19),g=(n(2990),_.c.routes);function f(){var e,t;r()(this,f);for(var n=arguments.length,i=Array(n),o=0;o<n;o++)i[o]=arguments[o];return(t=e=a()(this,(t=f.__proto__||Object.getPrototypeOf(f)).call.apply(t,[this].concat(i)))).$usedState=["anonymousState__temp2","anonymousState__temp3","loopArray769","isBigTitle","tipList","anonymousState__temp","currentItem","itemStyle","index","Conf","itemBoxCss","key","sectionTitle","Item","isExperienceMember","isExperience","orderItem","spellDiscountClearIs","sectionTitleStyle","iconBoxStyle","titleStyle","subTitleStyle","user","level","spellDiscountCount"],e.handleClkDescribe=function(t){t.stopPropagation(),e.props.onClickDescribe&&e.props.onClickDescribe()},e.toBenefitDetail=function(){c.a.navigateTo({url:g.privilegeDetailPage+"?initIndex=0"})},e.toMemberRule=function(){c.a.navigateTo({url:g.memberRule+"?showOtherIntro=1"})},e.getBenefitCount=function(t){var n=(t||{}).balance,i=(t=t&&Number(t.benefitNo),void 0===(i=(o=e.props).spellDiscountCount)?"":i),o=o.isExperienceMember&&4===o.index;return 1040001===t?(o?"体验额度":"")+"剩"+parseInt(n)+"元":1010004===t?(o?"体验":"")+"剩"+parseInt(i)+"次":1030003===t?(o?"体验":"")+"无限次":(o?"体验":"")+"剩"+parseInt(n)+"次"},e.$AF0Map={},e.customComponents=[],a()(e,t)}i=p.Component,l()(f,i),t()(f,[{key:"_constructor",value:function(){s()(f.prototype.__proto__||Object.getPrototypeOf(f.prototype),"_constructor",this).apply(this,arguments),this.$$refs=new c.a.RefsArray}},{key:"handleRedirect",value:function(e){this.props.onClickItem(e)}},{key:"_createData",value:function(){var e=this,t=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),n=(l=(w=this.__props).Item).key,i=l.tipList,r=l.tipCount,l=l.levelName,a=w.isExperienceMember,s=w.isExperience,f=w.itemStyle,h=w.isBigTitle,y=w.sectionTitle,d=void 0===(C=w.orderItem)?[]:C,v=void 0===(C=w.spellDiscountClearIs)?0:C,C=void 0===(C=w.sectionTitleStyle)?{}:C,x=void 0===(x=w.iconBoxStyle)?{}:x,$=void 0===(j=w.titleStyle)?{}:j,S=void 0===(j=w.subTitleStyle)?{}:j,I=(void 0===(j=w.user)?{userInfo:{birthday:""}}:j).userInfo.birthday,O=(w=this.__props).level,k=w.index,j=O===k+1,w=4===k,L={width:"25%"},T=this.__props.Item&&this.__props.Item.weeklyContents?this.__props.Item.weeklyContents:4===k?d?Object(u.a)(d,this.__props.Item.bCardOrderBenefitContents):this.__props.Item.bCardOrderBenefitContents:d?Object(u.a)(d,this.__props.Item.orderBenefitContents):this.__props.Item.orderBenefitContents;return t=i?this._createCurTxtData(t+"bgahzzzzzz")(j,r,k,a,w,s,l,O):null,j=Object(p.internal_inline_style)(C),r=Object(p.internal_inline_style)(x),a=T&&0<T.length?T.map((function(t,n){var i=void 0===(i=(y=(t={$original:Object(p.internal_get_original)(t)}).$original||{name:"",icon:"",extra:"",getCount:function(){},getExtra:function(){},titleLabel:function(){return 0}}).name)?"":i,r=void 0===(r=y.icon)?"":r,l=void 0===(l=y.extra)?"":l,a=y.unit,u=y.getCount,h=void 0===(h=y.getExtra)?function(){}:h,y=void 0===(y=y.titleLabel)?function(){return 0}:y,C=Number(t.$original.benefitNo),x=1010004===C,j=k+1===O,w=d&&t.$original,B=w?x&&f?v:w.clearIs:0,A=u(k,s,O),E=4===k&&s,D=(j||E)&&f?B:A,F=4===k,P=(j||E)&&!I,M=P&&2<=O&&5!==O&&1010006===C||P&&1010006===C&&5===O,z=Object(m.c)(r+(D?F?"-yellow.png":"-white.png":"-lock.png")+"?v=8"),N=T&&0<T.length?"benefit-item-block"+n:null,R=T&&0<T.length&&f?Object(p.internal_inline_style)(D?{marginTop:Object(b.j)(16)+"px"}:{marginTop:Object(b.j)(16)+"px",background:"#F0EFEB"}):null,J=y(k)&&f?"title-label-"+(2===y(k)?"exp":"black"):null,V=y(k)&&f?_.c.hosts.cdn+"/img/new_member/benefit/icon/member-center-benefit-label"+(2===y(k)?"-exp":"")+".png":null,q=T&&0<T.length&&f?h(k+1):null,K="bgaiz"+n,G=(e.$AF0Map[K]=function(e){return e.stopPropagation(),c.a.navigateTo({url:g.personProfile})},T&&0<T.length&&M?Object(m.c)("/img/new_member/center/yellow-right-arrow.png",-1):null),H=T&&0<T.length?(j||E)&&D?e.getBenefitCount(w):"":null,Q=(n=T&&0<T.length?i+n:null,T&&0<T.length?Object(p.internal_inline_style)(L):null),U=T&&0<T.length?Object(p.internal_inline_style)(D?{}:{background:"#F0EFEB"}):null,W=T&&0<T.length?Object(p.internal_inline_style)(D?o()({},$,{color:"#000"}):o()({color:"rgba(0,0,0,0.3)"},$)):null,X=T&&0<T.length?Object(p.internal_inline_style)(D?o()({},S,{color:"#000"}):o()({color:"rgba(0,0,0,0.3)"},S)):null,Y=y(k);return{unit:a,getCount:u,name:i,icon:r,extra:l,getExtra:h,titleLabel:y,benefitNo:C,isSumBenefit:x,isCurLevelCard:j,curOpenItem:w,curIconOpenState:B,notCurCardOpenState:A,isExp:E,isOn:D,isVips:F,birthday_guidance:P,show_birthday_guidance:M,iconSrc:z,$LS__temp5:N,$LS__temp7:R,$LS__temp9:J,$LS__temp11:V,$LS__temp13:q,_$indexKey:K,$LS__temp15:G,$LS__temp17:H,$LS__temp19:n,$LS__temp21:Q,$LS__temp23:U,$LS__temp25:W,$LS__temp27:X,$LS__temp32:Y,$original:t.$original}})):[],Object.assign(this.__state,{anonymousState__temp2:j,anonymousState__temp3:r,loopArray769:a,isBigTitle:h,tipList:i,anonymousState__temp:t,currentItem:T,itemStyle:f,index:k,Conf:_.c,itemBoxCss:"benefit-item-box",key:n,sectionTitle:y}),this.__state}},{key:"_createCurTxtData",value:function(e){var t=this;return function(e,n,i,o,r,l,a,s){var p,c,_=o&&4===i;return s=o&&i===s-1,(e||_)&&(t.$AF1=function(e){return t.handleClkDescribe(e)},p=n(i,o,l),c=Object(m.c)("/img/new_member/center/member-center-upgrade-icon-info.png")),{_$anonymousState__temp:p,_$anonymousState__temp2:c,anonymousState__temp30:n=n(i,o,l)||1,spcExp:_,expAndCurLevel:s,isCur:e,isVip:r,levelName:a,index:i}}}},{key:"$AF0",value:function(e){for(var t,n=arguments.length,i=Array(1<n?n-1:0),o=1;o<n;o++)i[o-1]=arguments[o];return"object"==typeof i&&i.stopPropagation&&i.stopPropagation(),this.$AF0Map[e]&&(t=this.$AF0Map)[e].apply(t,i)}},{key:"$AF1",value:function(e){}}]),i=l=f,l.$$events=["handleRedirect","$AF0","$AF1"],l.$$componentPath="pages/new_member/member_center/_member_center/benefit_item/benefit_item",(t=i).defaultProps={Item:{},onClickItem:function(){return null},level:0,memberType:0,index:0,isExperience:0},Component(n(0).default.createComponent(t))}},[[3706,0,1,2,4,3]]]); 
 			}); 	require("pages/new_member/member_center/_member_center/benefit_item/benefit_item.js");
 		__wxRoute = 'pages/new_member/member_center/_member_center/student_member/card/Card';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/member_center/_member_center/student_member/card/Card.js';	define("pages/new_member/member_center/_member_center/student_member/card/Card.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[699],{1157:function(e,t,n){e.exports=n.p+"pages/new_member/member_center/_member_center/student_member/card/Card.wxml"},2977:function(e,t,n){n(1157)},2978:function(e,t,n){},3715:function(e,t,n){n.r(t),n(2977),t=n(5);var a,o=n.n(t),s=(t=n(6),t=n.n(t),n(3)),r=n.n(s),m=(s=n(9),n.n(s)),i=(s=n(7),s=n.n(s),n(0)),c=n.n(i),_=n(11),u=n(13),p=n(4),y=n(19),l=n(55),d=n(133),b=n(45);function h(){var e,t;o()(this,h);for(var n=arguments.length,a=Array(n),s=0;s<n;s++)a[s]=arguments[s];return(t=e=r()(this,(e=h.__proto__||Object.getPrototypeOf(h)).call.apply(e,[this].concat(a)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","anonymousState__temp5","anonymousState__temp6","anonymousState__temp7","anonymousState__temp8","anonymousState__temp9","anonymousState__temp10","anonymousState__temp11","showStdFissionBanner","isYoung","carTxtIsRenew","isStudent","isExpired","cardTxtIsNotRenew","identityEntrancePic","stdStatus","days","centerCardTxt"],e.customComponents=[],r()(e,t)}n(2978),a=c.a.Component,s()(h,a),t()(h,[{key:"_constructor",value:function(e){m()(h.prototype.__proto__||Object.getPrototypeOf(h.prototype),"_constructor",this).call(this,e),this.$$refs=new c.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var e=void 0!==(A=(g=this.__props).pageShow)&&A,t=g.stdStatus,n=2===(A=g.studentMemberType),a=1===A,o=(w=(w=g.detailData)||{}).days,s=w.limitedAt,r=w.identityEntrancePic,m=w.assistActivityUrl,h=(g=g.youngDetailData||{}).days,S=g.pageConfig,g=g.limitedAt,f=(S=void 0===S?{headerImg:"",headerFontColor:""}:S).headerImg,v=(S=S.headerFontColor,w.assistActivity&&Boolean(r)&&a),w=n?h:a?o:0,O=(h=n?g:a?s:"",o=1===t&&w<=30,g=1===t&&30<w,s=4===t,Object(i.useEffect)((function(){e&&v&&a&&u.a.postUserBase({type:"show",eventId:"8.209.2.3"})}),[e,v]),function(){n&&u.a.postUserBase({type:"click",eventId:"8.311.2.2"}),c.a.navigateTo({url:a?p.u.studentMemberRule:p.u.youngMemberRules})}),j=Object(b.a)((function(){u.a.postUserBase({type:"click",eventId:"8.202.1.1"}),u.a.postUserBase({type:"click",eventId:"8.209.2.3"}),c.a.navigateTo({url:m})}),500),$=""+Object(_.c)("/img/new_member/center/member-center-vip-bg.png",-1),A=""+(2===A?Object(_.c)(f,-1):Object(_.c)("/img/new_member/student_member/new_banner04/student-member-banner-card02.png?v=1",-1)),x=(f=o&&a?Object(l.h)(h,"YYYY.MM.DD"):null,Object(i.internal_inline_style)({marginTop:Object(y.j)(12)+"px"})),F=n&&(o||s)?s?"已失效":Number(w)<=1?"今天到期失效":Number(w)+"天后即将失效":null,C=(S=n&&(o||s)?Object(i.internal_inline_style)({color:S}):null,Object(i.internal_inline_style)(n?{color:"#000000"}:{})),k=(h=g?Object(l.h)(h,"YYYY.MM.DD"):null,s?Object(i.internal_inline_style)(n?{opacity:.6}:{}):null),I=(this.$AF0=O,n?""+Object(_.c)("/img/common/icon/icon-about-white.png",-1):null);return this.$AF1=O,O=""+Object(_.c)("/img/common/icon/icon-about-white.png",-1),this.$AF2=j,Object.assign(this.__state,{anonymousState__temp:$,anonymousState__temp2:A,anonymousState__temp3:f,anonymousState__temp4:x,anonymousState__temp5:F,anonymousState__temp6:S,anonymousState__temp7:C,anonymousState__temp8:h,anonymousState__temp9:k,anonymousState__temp10:I,anonymousState__temp11:O,showStdFissionBanner:v,isYoung:n,carTxtIsRenew:o,isStudent:a,isExpired:s,cardTxtIsNotRenew:g,identityEntrancePic:r,stdStatus:t,days:w,centerCardTxt:d.e}),this.__state}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){}},{key:"$AF2",value:function(e){}}]),a=s=h,s.$$events=["$AF0","$AF1","$AF2"],s.$$componentPath="pages/new_member/member_center/_member_center/student_member/card/Card",t=a,Component(n(0).default.createComponent(t))}},[[3715,0,1,2,4,3]]]); 
 			}); 	require("pages/new_member/member_center/_member_center/student_member/card/Card.js");
 		__wxRoute = 'pages/new_member/member_center/_member_center/student_member/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/member_center/_member_center/student_member/index.js';	define("pages/new_member/member_center/_member_center/student_member/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[700],{1156:function(t,e,n){t.exports=n.p+"pages/new_member/member_center/_member_center/student_member/index.wxml"},2975:function(t,e,n){n(1156)},2976:function(t,e,n){},3716:function(t,e,n){n.r(e),n(2975),e=n(2);var o=n.n(e),a=(e=n(8),n.n(e)),s=(e=n(1),n.n(e)),u=(e=n(5),n.n(e)),c=(e=n(6),e=n.n(e),n(3)),i=n.n(c),r=(c=n(9),n.n(c)),p=(c=n(7),c=n.n(c),n(0)),m=n.n(p),_=n(20),d=n(4),b=n(14),l=n(166),y=n(13),f=n(11),g=n(120),h=n(26),S=n(44),j=n(19),v=n(153),O=n(84),w=n(133),k=n(241),$=n(18),x=(n(2976),d.c.routes),C=S.b.hasSafeArea,F=["","长按保存，微信扫一扫添加好友","长按保存，微信扫一扫加入门店社群"];function T(){var t,e;u()(this,T);for(var n=arguments.length,o=Array(n),a=0;a<n;a++)o[a]=arguments[a];return(e=t=i()(this,(t=T.__proto__||Object.getPrototypeOf(T)).call.apply(t,[this].concat(o)))).config={},t.$usedState=["anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","anonymousState__temp5","anonymousState__temp6","anonymousState__temp7","anonymousState__temp8","anonymousState__temp9","anonymousState__temp10","anonymousState__temp11","anonymousState__temp12","anonymousState__temp13","anonymousState__temp14","anonymousState__temp15","anonymousState__temp16","anonymousState__temp17","anonymousState__temp18","anonymousState__temp19","$compid__2346","$compid__2347","$compid__2348","$compid__2349","$compid__2350","$compid__2351","$compid__2352","$compid__2353","isLoading","studentMemberType","authenticatePack","couponStatus","stdStatus","countDownTime","youngDaysCloseExpired","youngExpired","isVR","is_guest","days","showWeChatGuidePop","anonymousState__temp","couponLimitData"],t.customComponents=["Card","MainBox","Countdownbox","CouponLimitModal","HtModal"],i()(t,e)}d=m.a.Component,c()(T,d),e()(T,[{key:"_constructor",value:function(t){r()(T.prototype.__proto__||Object.getPrototypeOf(T.prototype),"_constructor",this).call(this,t),this.$$refs=new m.a.RefsArray}},{key:"_createData",value:function(){var t,e,n,u,c=this,i=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),r=Object(p.genCompid)(i+"$compid__2346"),_=(r=s()(r,2))[0],d=(r=r[1],Object(p.genCompid)(i+"$compid__2347")),T=(d=s()(d,2))[0],A=(d=d[1],Object(p.genCompid)(i+"$compid__2348")),P=(A=s()(A,2))[0],I=(A=A[1],Object(p.genCompid)(i+"$compid__2349")),B=(I=s()(I,2))[0],M=(I=I[1],Object(p.genCompid)(i+"$compid__2350")),U=(M=s()(M,2))[0],E=(M=M[1],Object(p.genCompid)(i+"$compid__2351")),L=(E=s()(E,2))[0],D=(E=E[1],Object(p.genCompid)(i+"$compid__2352")),N=(D=s()(D,2))[0],R=(D=D[1],Object(p.genCompid)(i+"$compid__2353")),z=(R=s()(R,2))[0],G=(R=R[1],void 0!==(q=(Y=this.__props).pageShow)&&q),q=Y.onScroll,H=Y.studentInfoProp,V=(Y=b.a.userInfo).is_guest,J=Y.phone,W=Y.user_main_id,Y=(Y=Object(p.useRouter)()).path,K=Object(p.useState)(0),Q=(K=s()(K,2))[0],X=K[1],Z=(K=Object(p.useState)(!0),(K=s()(K,2))[0]),tt=K[1],et=(K=Object(p.useState)(!1),(K=s()(K,2))[0]),nt=K[1],ot=(K=Object(p.useState)(null),(K=s()(K,2))[0]),at=K[1],st=(K=Object(p.useState)({}),(K=s()(K,2))[0]),ut=K[1],ct=(K=Object(p.useState)(0),(K=s()(K,2))[0]),it=K[1],rt=(K=Object(p.useState)(!1),(K=s()(K,2))[0]),pt=K[1],mt=(K=Object(p.useState)(!1),(K=s()(K,2))[0]),_t=K[1],dt=(K=Object(p.useState)(!1),(K=s()(K,2))[0]),bt=(K=Object(p.useState)(!1),(K=s()(K,2))[0]),lt=K[1],yt=(K=Object(p.useState)(""),(K=s()(K,2))[0]),ft=K[1],gt=(K=Object(p.useState)(0),(K=s()(K,2))[0]),ht=K[1],St=(K=Object(p.useState)({}),K=s()(K,2),Object(p.useRef)()),jt=Object(p.useRef)(),vt=Object(p.useRef)(!1),Ot=Object(p.useRef)(!0),wt=Object(p.useRef)(Date.now()),kt=(Object(p.useEffect)((function(){G&&H&&H.identityType&&xt(!0)}),[Y,G,et,H]),Object(p.useEffect)((function(){var t;ot&&1===gt&&(t=ot.days,1===Q)&&(t=1===Q&&(!(30<t)||Boolean(vt.current)),_t(t))}),[Q,ot]),Object(p.useEffect)((function(){return m.a.setNavigationBarColor({frontColor:"#000000",backgroundColor:"#F0F0F0"}),1===gt&&$t(),function(){St.current&&clearTimeout(St.current),jt.current&&clearTimeout(jt.current),tt(!1),nt(!0)}}),[]),function(){try{Ot.current&&(Ot.current=!1,Object(O.b)(2010,Date.now()-wt.current))}catch(t){h.a.script(t,"student_member/index",{msg:"reportPerformanceFn"})}}),$t=function(){(0,l.a.getActivityCheck)(v.a.STD_FISSION)},xt=function(){Ct()},Ct=(t=a()(o.a.mark((function t(){var e,n;return o.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(H&&H.identityType){t.next=4;break}return t.abrupt("return");case 4:e=(n=H||b.a.studentInfo).identityType,n=n.identityStatus,e&&(ht(e),X(n),1===e?(Tt(!0,(function(){}),!0),y.a.postUserBase({type:"show",eventId:"8.200.1.1"})):2===e&&(Ft(),y.a.postUserBase({type:"show",eventId:"8.311.2.1",data:{student_status:4===n?2:n}}),y.a.postUserBase({type:"show",eventId:4===n?"8.311.2.3":"8.311.2.4",data:{student_status:4===n?2:n}})));case 6:case"end":return t.stop()}}),t,c)}))),function(){return t.apply(this,arguments)}),Ft=(e=a()(o.a.mark((function t(){var e,n,a,s,u;return o.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,Object(k.a)();case 3:n=(e=t.sent).code,e=e.data,0===n&&e&&(a=e.qrCodeType,s=e.days,s=1===(n=e.identityStatus)&&s<=30,u=4===n,X(n),ut(e),tt(!1),a&&F[a]&&y.a.postUserBase({type:"show",eventId:"8.311.2.5"}),s||u)&&y.a.postUserBase({type:"show",eventId:"8.311.2.6"}),t.next=11;break;case 8:t.prev=8,t.t0=t.catch(0),h.a.script(t.t0,"/student_member/index");case 11:case"end":return t.stop()}}),t,c,[[0,8]])}))),function(){return e.apply(this,arguments)}),Tt=(n=a()(o.a.mark((function t(e,n){var a,s,u;return o.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,Object(g.m)();case 3:s=(a=t.sent).code,a=a.data,0===s&&a&&(u=a.authenticateCouponNo,X(s=a.identityStatus),at(a),tt(!1),it(Date.now()),1===s&&u&&At(u),n&&n(s),e)&&3===a.identityStatus&&1!==a.days&&(jt.current=setTimeout((function(){m.a.showToast({title:"还未完成审核，请耐心等候...",icon:"none"})}),1e3)),t.next=11;break;case 8:t.prev=8,t.t0=t.catch(0),h.a.script(t.t0,"/student_member/index");case 11:kt();case 12:case"end":return t.stop()}}),t,c,[[0,8]])}))),function(t,e){return n.apply(this,arguments)}),At=(K=function(t){var e=1<arguments.length&&void 0!==arguments[1]?arguments[1]:1;return t?{btnTxt:"登录后开通",couponImg:w.f[0]}:3===Number(e)&&1<Et?{btnTxt:"刷新一下，获取最新认证结果",couponImg:w.f[e||1]}:{btnTxt:w.a[e||1],couponImg:w.f[e||1]}},u=a()(o.a.mark((function t(e){var n,a;return o.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,Object(g.h)({couponNo:e});case 2:a=(n=t.sent).code,n=n.data,0===a&&n&&ft(a=n.productShow);case 5:case"end":return t.stop()}}),t,c)}))),function(t){return u.apply(this,arguments)}),Pt=(Y=function(){y.a.postUserBase({type:"click",eventId:"8.209.2.4"}),m.a.switchTab({url:x.index})},et=function(){var t="";1===gt?(y.a.postUserBase({type:"click",eventId:"8.209.2.7",data:{student_type:1===Q?0:1}}),t=""+x.studentMember):2===gt&&(y.a.postUserBase({type:"click",eventId:"8.311.2.6"}),t=x.youngMemberRules+"?type=3"),m.a.navigateTo({url:t})},function(t){var e={txt:"",btnTxt:"",style:{},img:"",cardTxt:""};return mt?30<t?(e.txt="专属好券不再错过",e.btnTxt=dt?"已开启提醒":"开启提醒",e.style={width:Object(j.j)(20)+"px",height:Object(j.j)(20)+"px",lineHeight:Object(j.j)(56)+"px"},dt||(e.img=""+Object(f.c)("/img/new_member/student_member/icon-sub01.png",-1))):(e.txt=1===t?"明天即将失效，请重新认证":t+"天后即将失效，请尽快重新认证",e.btnTxt="去认证",e.style={width:Object(j.j)(24)+"px",height:Object(j.j)(24)+"px",lineHeight:Object(j.j)(56)+"px",marginLeft:Object(j.j)(4)+"px"},e.img=""+Object(f.c)("/img/new_member/student_member/std-member-share-btn-icon01.png",-1)):e.txt=1===Q?"专属好券不再错过":"每周可享专属礼券",e}),It=function(t){lt(t)},Bt=function(t){return function(){var e=Object(p.genCompid)(t+"$compid__2354"),n=(e=s()(e,2))[0],o=(e=e[1],Object(f.c)("/img/new_member/student_member/icon-alipay.png",-1));return c.$AF6=function(){pt(!1)},c.$AF7=function(){m.a.navigateTo({url:x.studentMemberGuide+"?phone="+(J||"")})},p.propsManager.set({visible:!0},e,n),{anonymousState__temp20:o,$compid__2354:e}}},Mt=(zt=ot||{}).authenticatePack,Ut=zt.couponRemainderTime,Et=zt.days,Lt=zt.couponStatus,Dt=zt.studentPackList,Nt=zt.identityEntrancePic,Rt=zt.assistActivity,zt=zt.couponName,Gt=[0,2,3].includes(Q)||V,qt=(Vt=(Vt=(Jt=st||{}).pageConfig)||{}).benefitImg,Ht=Vt.buttonColor,Vt=Vt.noteImg,Jt=2===gt&&1===Q&&Jt.days<=30,Wt=2===gt&&4===Q,Yt=Rt&&Boolean(Nt),Kt=(Rt={superValue:[{stuCouponPack:!0,stuCouponPackPic:"/img/new_member/student_member/new_banner04/std-coupon-paidcoupon01.png"}],openGift:[{stuCouponPackPic:"/img/new_member/student_member/new_banner04/coupon-"+K(V,Q).couponImg+".png?v=222",stuCouponPack:!0}],openGiftUnverfy:[{stuCouponPackPic:"/img/new_member/student_member/new_banner04/coupon-expired02.png?v=12",stuCouponPack:!0,className:"LitSizeCoupon"}],weekEquity:[{stuCouponPackPic:w.g[0].img(Q),stuCouponPack:!0,stuCouponPackUrl:x.coupon}]},Nt={coupon:[{stuCouponPack:!0,stuCouponPackPic:qt}]},K=function(){2===gt&&(1===Q?(y.a.postUserBase({type:"click",eventId:"8.311.2.4"}),m.a.switchTab({url:x.index})):4===Q&&(y.a.postUserBase({type:"click",eventId:"8.311.2.3"}),$.b.to(x.YoungMember)))},Object(p.useEffect)((function(){G&&(y.a.postUserBase({type:"show",eventId:"8.209.2.6"}),y.a.postUserBase({type:"show",eventId:"8.209.2.75"}))}),[G]),Object(p.useEffect)((function(){G&&y.a.postUserBase({type:"show",eventId:"8.209.2.2",data:{student_type:1===Q?0:1}})}),[G,Q]),Object(p.useEffect)((function(){G&&Yt&&y.a.postUserBase({type:"show",eventId:"8.209.2.3"})}),[G,Yt]),Object(p.useEffect)((function(){G&&Mt&&2!==Lt&&1===Q&&y.a.postUserBase({type:"show",eventId:"8.209.2.4"})}),[G,Mt,Lt,Q]),Object(p.useEffect)((function(){!G||1===Q&&30<Et||y.a.postUserBase({type:"show",eventId:"8.209.2.7",data:{student_type:1===Q?0:1}})}),[G,Q,Et]),qt=1===gt&&rt?Bt(i+"bgbezzzzzz")():null,Bt=Z?""+Object(f.c)("/img/new_member/student_member/student-member-loading.gif?v=13",-1):null,this.$AF0=q,i=2===gt?{height:Object(j.j)(230)+"px",width:Object(j.j)(694)+"px"}:null,this.$AF1=K,q=2===gt?Object(p.internal_inline_style)({backgroundColor:Ht}):null,K=2===gt?Object(f.c)("/img/new_member/young/icon/btn-arrow.png?v=1",-1):null,Ht=2===gt?""+Object(f.c)(Vt,-1):null,Vt=Mt&&2!==Lt?Gt?"首次开通立享":"":null,Mt&&2!==Lt?{backgroundColor:"#F67681"}:null),Qt=1===Q?{color:"#A16A44"}:null,Xt=(this.$AF2=function(){return It(!0)},this.$AF3=Y,Y=Pt(Et).btnTxt,Pt=Pt(Et).txt,w.g[0].tip(Q)),Zt=4===Q?{backgroundColor:"#999999",color:"#FEFFFA"}:{},te=function(){1===Q&&(y.a.postUserBase({type:"click",eventId:"8.200.1.22",data:{user_main_id:W}}),y.a.postUserBase({type:"click",eventId:"8.209.2.75"}),m.a.navigateTo({url:x.coupon}))},ee=4===Q?{backgroundColor:"#999999"}:{},ne=function(t){return function(t){y.a.postUserBase({type:"click",eventId:"8.209.2.6"}),m.a.navigateTo({url:t})}(t)},oe=Mt&&2===Lt?{height:Object(j.j)(300)+"px"}:null,ae=(this.$AF4=et,2===gt&&(Jt||Wt)?""+Object(f.c)("/img/new_member/young/young-bottom-link-img07.png",-1):null),se=(this.$AF5=et,"student-member-bottom_button "+(3!==Q||V||1!==Number(Et)?"":"grayButton")+" "+(S.b.hasSafeArea?"":"student-member-bottom_button_mb"));return Z||p.propsManager.set({detailData:ot,youngDetailData:st,pageShow:G,stdStatus:Q,studentMemberType:gt},r,_),Z||2!==gt||p.propsManager.set({title:"每周权益",tip:"每周一发放学子专属礼券",studentPackList:Nt.coupon,marginTopNumber:0,contentStyle:i},d,T),!Z&&2!==gt&&Mt&&2!==Lt&&p.propsManager.set({title:"开通有礼",tip:Vt,studentPackList:Rt.openGift,label:Gt?"限时赠送":"",leftHeadTxt:zt,labelStyle:Kt,marginTopNumber:0},A,P),!Z&&2!==gt&&Mt&&2!==Lt&&1===Q&&p.propsManager.set({start:!0,style:Qt,cancelCountdown:Ut,requestTime:ct},I,B),Z||2===gt||p.propsManager.set({title:"每周权益",button:Y,tip:Pt,buttonFun:et,label:Xt,studentPackList:Rt.weekEquity,labelStyle:Zt,contentClkFun:te,marginTopNumber:Mt&&2!==Lt?30:0},M,U),Z||2===gt||p.propsManager.set({title:"超值券包",studentPackList:Dt&&Dt.length?Dt:Rt.superValue,tip:"学子专享购买资格，不定期更新",label:"仅限学子购买",labelStyle:ee,contentClkFun:ne},E,L),!Z&&2!==gt&&Mt&&2===Lt&&p.propsManager.set({title:"开通有礼",boxStyle:oe,leftHeadTxt:zt,couponStatus:Lt,studentPackList:Rt.openGiftUnverfy,label:"已发放"},D,N),!Z&&1===gt&&yt&&p.propsManager.set({couponLimitString:yt,isOpenCouponLimitModal:bt,toggleModal:It},R,z),Object.assign(this.__state,{anonymousState__temp2:Bt,anonymousState__temp3:i,anonymousState__temp4:q,anonymousState__temp5:K,anonymousState__temp6:Ht,anonymousState__temp7:Vt,anonymousState__temp8:Kt,anonymousState__temp9:Qt,anonymousState__temp10:Y,anonymousState__temp11:Pt,anonymousState__temp12:Xt,anonymousState__temp13:Zt,anonymousState__temp14:te,anonymousState__temp15:ee,anonymousState__temp16:ne,anonymousState__temp17:oe,anonymousState__temp18:ae,anonymousState__temp19:se,$compid__2346:r,$compid__2347:d,$compid__2348:A,$compid__2349:I,$compid__2350:M,$compid__2351:E,$compid__2352:D,$compid__2353:R,isLoading:Z,studentMemberType:gt,authenticatePack:Mt,couponStatus:Lt,stdStatus:Q,countDownTime:ct,youngDaysCloseExpired:Jt,youngExpired:Wt,isVR:C,is_guest:V,days:Et,showWeChatGuidePop:rt,anonymousState__temp:qt,couponLimitData:yt}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){}},{key:"$AF2",value:function(t){}},{key:"$AF3",value:function(t){}},{key:"$AF4",value:function(t){}},{key:"$AF5",value:function(t){}},{key:"$AF6",value:function(t){}},{key:"$AF7",value:function(t){}}]),d=c=T,c.$$events=["$AF0","$AF1","$AF2","$AF3","$AF4","$AF5","$AF6","$AF7"],c.$$componentPath="pages/new_member/member_center/_member_center/student_member/index",(e=d).config={},Object(_.inject)("user","activityStore")(Object(_.observer)(e)),Component(n(0).default.createComponent(e))}},[[3716,0,1,2,4,3]]]); 
 			}); 	require("pages/new_member/member_center/_member_center/student_member/index.js");
 		__wxRoute = 'pages/new_member/new_user_fission/_new_user_fission/AlertModal/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/new_user_fission/_new_user_fission/AlertModal/index.js';	define("pages/new_member/new_user_fission/_new_user_fission/AlertModal/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[703],{1193:function(t,e,n){t.exports=n.p+"pages/new_member/new_user_fission/_new_user_fission/AlertModal/index.wxml"},3048:function(t,e,n){n(1193)},3049:function(t,e,n){},3398:function(t,e,n){n.r(e),n(3048),e=n(1);var o,i=n.n(e),r=(e=n(5),n.n(e)),s=(e=n(6),e=n.n(e),n(3)),a=n.n(s),p=(s=n(9),n.n(s)),_=(s=n(7),s=n.n(s),n(0)),c=n.n(_),l=(n(3049),n(95));function u(){var t,e;r()(this,u);for(var n=arguments.length,o=Array(n),i=0;i<n;i++)o[i]=arguments[i];return(e=t=a()(this,(t=u.__proto__||Object.getPrototypeOf(u)).call.apply(t,[this].concat(o)))).$usedState=["anonymousState__temp","loopArray748","$compid__2286","visible","btnTxt","title","content"],t.$AF0Map={},t.customComponents=["HtModal"],a()(t,e)}o=c.a.Component,s()(u,o),e()(u,[{key:"_constructor",value:function(t){p()(u.prototype.__proto__||Object.getPrototypeOf(u.prototype),"_constructor",this).call(this,t),this.$$refs=new c.a.RefsArray}},{key:"_createData",value:function(){var t=this,e=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),n=(e=Object(_.genCompid)(e+"$compid__2286"),(e=i()(e,2))[0]),o=(e=e[1],(f=this.__props).visible),r=f.firstBtnFn,s=f.secondBtnFn,a=function(){r&&r()},p=function(){s&&s()},c=void 0===(c=(f=l.a[f.alertType]||{}).title)?"":c,u=void 0===(u=f.content)?"":u,f=void 0===(f=f.btnTxt)?"":f,$=(this.$AF1=a,Array.isArray(f)),h=$?f.map((function(e,n){e={$original:Object(_.internal_get_original)(e)};var o="bfihz"+n;return t.$AF0Map[o]=0===n?a:p,{_$indexKey:o,$original:e.$original}})):[];return o&&_.propsManager.set({visible:!0,backgroundColor:"rgba(0, 0, 0, 0.7)"},e,n),Object.assign(this.__state,{anonymousState__temp:$,loopArray748:h,$compid__2286:e,visible:o,btnTxt:f,title:c,content:u}),this.__state}},{key:"$AF0",value:function(t){for(var e,n=arguments.length,o=Array(1<n?n-1:0),i=1;i<n;i++)o[i-1]=arguments[i];return this.$AF0Map[t]&&(e=this.$AF0Map)[t].apply(e,o)}},{key:"$AF1",value:function(t){}}]),o=s=u,s.$$events=["$AF0","$AF1"],s.$$componentPath="pages/new_member/new_user_fission/_new_user_fission/AlertModal/index",e=o,Component(n(0).default.createComponent(e))}},[[3398,0,1,2,4,3]]]); 
 			}); 	require("pages/new_member/new_user_fission/_new_user_fission/AlertModal/index.js");
 		__wxRoute = 'pages/new_member/new_user_fission/_new_user_fission/AlertPop/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/new_user_fission/_new_user_fission/AlertPop/index.js';	define("pages/new_member/new_user_fission/_new_user_fission/AlertPop/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[704],{1194:function(t,e,n){t.exports=n.p+"pages/new_member/new_user_fission/_new_user_fission/AlertPop/index.wxml"},3050:function(t,e,n){n(1194)},3051:function(t,e,n){},3397:function(t,e,n){n.r(e),n(3050),e=n(1);var o,s=n.n(e),i=(e=n(5),n.n(e)),r=(e=n(6),e=n.n(e),n(3)),p=n.n(r),_=(r=n(9),n.n(r)),a=(r=n(7),r=n.n(r),n(0)),c=n.n(a);function u(){var t,e;i()(this,u);for(var n=arguments.length,o=Array(n),s=0;s<n;s++)o[s]=arguments[s];return(e=t=p()(this,(t=u.__proto__||Object.getPrototypeOf(u)).call.apply(t,[this].concat(o)))).$usedState=["$compid__2285","visible","btnTxt"],t.customComponents=["HtModal"],p()(t,e)}n(3051),o=c.a.Component,r()(u,o),e()(u,[{key:"_constructor",value:function(t){_()(u.prototype.__proto__||Object.getPrototypeOf(u.prototype),"_constructor",this).call(this,t),this.$$refs=new c.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.$prefix,e=(t=Object(a.genCompid)(t+"$compid__2285"),(t=s()(t,2))[0]),n=(t=t[1],this.__props),o=void 0===(o=n.btnTxt)?"":o,i=n.visible,r=n.onClickBtn;return this.$AF0=function(){r&&r()},i&&a.propsManager.set({visible:!0,backgroundColor:"rgba(0, 0, 0, 0.7)"},t,e),Object.assign(this.__state,{$compid__2285:t,visible:i,btnTxt:o}),this.__state}},{key:"$AF0",value:function(t){}}]),o=r=u,r.$$events=["$AF0"],r.$$componentPath="pages/new_member/new_user_fission/_new_user_fission/AlertPop/index",e=o,Component(n(0).default.createComponent(e))}},[[3397,0,1,2]]]); 
 			}); 	require("pages/new_member/new_user_fission/_new_user_fission/AlertPop/index.js");
 		__wxRoute = 'pages/new_member/new_user_fission/_new_user_fission/CompleteFrd/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/new_user_fission/_new_user_fission/CompleteFrd/index.js';	define("pages/new_member/new_user_fission/_new_user_fission/CompleteFrd/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[705],{1190:function(e,t,n){e.exports=n.p+"pages/new_member/new_user_fission/_new_user_fission/CompleteFrd/index.wxml"},3042:function(e,t,n){n(1190)},3043:function(e,t,n){},3447:function(e,t,n){n.r(t),n(3042),t=n(2);var o,r=n.n(t),s=(t=n(8),n.n(t)),i=(t=n(1),n.n(t)),a=(t=n(5),n.n(t)),c=(t=n(6),t=n.n(t),n(3)),p=n.n(c),_=(c=n(9),n.n(c)),u=(c=n(7),c=n.n(c),n(0)),m=n.n(u),f=n(187),h=n(11);function l(){var e,t;a()(this,l);for(var n=arguments.length,o=Array(n),r=0;r<n;r++)o[r]=arguments[r];return(t=e=p()(this,(e=l.__proto__||Object.getPrototypeOf(l)).call.apply(e,[this].concat(o)))).$usedState=["loopArray752","finishUsers"],e.customComponents=[],p()(e,t)}n(3043),o=m.a.Component,c()(l,o),t()(l,[{key:"_constructor",value:function(e){_()(l.prototype.__proto__||Object.getPrototypeOf(l.prototype),"_constructor",this).call(this,e),this.$$refs=new m.a.RefsArray}},{key:"_createData",value:function(){var e,t=this,n=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.__props.pageIsShow),o=Object(u.useState)([]),a=(o=i()(o,2))[0],c=o[1],p=(Object(u.useEffect)((function(){n&&p()}),[n]),e=s()(r.a.mark((function e(){var n,o;return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Object(f.e)();case 2:n=(o=e.sent).code,o=o.data,0===(void 0===n?-1:n)&&o&&c(o);case 7:case"end":return e.stop()}}),e,t)}))),function(){return e.apply(this,arguments)});return o=0<a.length?a.map((function(e,t){var n=(e={$original:Object(u.internal_get_original)(e)}).$original;return{headUrl:n.headUrl,nickName:n.nickName,shopName:n.shopName,finishDate:n.finishDate,productName:n.productName,$LS__temp2:0<a.length?Object(h.c)("img/new_member/new_user_fission/icon_location.png"):null,$LS__temp4:0<a.length?Object(h.c)("img/new_member/new_user_fission/icon_ok_stamp01.png"):null,$original:e.$original}})):[],Object.assign(this.__state,{loopArray752:o,finishUsers:a}),this.__state}}]),o=c=l,c.$$events=[],c.$$componentPath="pages/new_member/new_user_fission/_new_user_fission/CompleteFrd/index",t=o,Component(n(0).default.createComponent(t))}},[[3447,0,1,2,3]]]); 
 			}); 	require("pages/new_member/new_user_fission/_new_user_fission/CompleteFrd/index.js");
 		__wxRoute = 'pages/new_member/new_user_fission/_new_user_fission/Countdownbox/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/new_user_fission/_new_user_fission/Countdownbox/index.js';	define("pages/new_member/new_user_fission/_new_user_fission/Countdownbox/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[706],{1189:function(e,t,n){e.exports=n.p+"pages/new_member/new_user_fission/_new_user_fission/Countdownbox/index.wxml"},3040:function(e,t,n){n(1189)},3041:function(e,t,n){},3451:function(e,t,n){n.r(t),n(3040),t=n(1);var o,r=n.n(t),s=(t=n(5),n.n(t)),i=(t=n(6),t=n.n(t),n(3)),u=n.n(i),a=(i=n(9),n.n(i)),c=(i=n(7),i=n.n(i),n(0)),_=n.n(c),p=n(55);function m(){var e,t;s()(this,m);for(var n=arguments.length,o=Array(n),r=0;r<n;r++)o[r]=arguments[r];return(t=e=u()(this,(e=m.__proto__||Object.getPrototypeOf(m)).call.apply(e,[this].concat(o)))).$usedState=["anonymousState__temp","start","countdownTime"],e.customComponents=[],u()(e,t)}n(3041),o=_.a.Component,i()(m,o),t()(m,[{key:"_constructor",value:function(e){a()(m.prototype.__proto__||Object.getPrototypeOf(m.prototype),"_constructor",this).call(this,e),this.$$refs=new _.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var e=void 0!==(i=(s=this.__props||{}).start)&&i,t=void 0===(i=s.cancelCountdown)?0:i,n=void 0===(i=s.requestTime)?0:i,o=s.againReCurrentOrder,s=void 0===(i=s.style)?{}:i,i=Object(c.useState)(""),u=(i=r()(i,2))[0],a=i[1],_=Object(c.useRef)();return Object(c.useEffect)((function(){var r;if(e)return r=n,_.current=setInterval((function(){r+=1e3;var e=Object(p.b)(n,r,1e3*Number(t),!0,!0);a(e),"00   00   00"!==e&&0!==Number(t)||(o&&o(),clearTimeout(_.current))}),1e3),function(){clearTimeout(_.current)};clearTimeout(_.current)}),[e,t,n,o]),Object(c.useEffect)((function(){var r;e&&"00   00   00"!==u&&0<t&&n||(r=setTimeout((function(){o&&o(),clearTimeout(_.current),clearTimeout(r)}),100))}),[t,u,e,n,o]),i=Object(c.internal_inline_style)(s),Object.assign(this.__state,{anonymousState__temp:i,start:e,countdownTime:u}),this.__state}}]),o=i=m,i.$$events=[],i.$$componentPath="pages/new_member/new_user_fission/_new_user_fission/Countdownbox/index",t=o,_.a.memo(t),Component(n(0).default.createComponent(t))}},[[3451,0,1,2,3]]]); 
 			}); 	require("pages/new_member/new_user_fission/_new_user_fission/Countdownbox/index.js");
 		__wxRoute = 'pages/new_member/new_user_fission/_new_user_fission/DefaultPage/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/new_user_fission/_new_user_fission/DefaultPage/index.js';	define("pages/new_member/new_user_fission/_new_user_fission/DefaultPage/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[707],{1187:function(t,e,n){t.exports=n.p+"pages/new_member/new_user_fission/_new_user_fission/DefaultPage/index.wxml"},3036:function(t,e,n){n(1187)},3037:function(t,e,n){},3460:function(t,e,n){n.r(e),n(3036),e=n(1);var o,i=n.n(e),r=(e=n(5),n.n(e)),a=(e=n(6),e=n.n(e),n(3)),s=n.n(a),p=(a=n(9),n.n(a)),_=(a=n(7),a=n.n(a),n(0)),c=n.n(_);function u(){var t,e;r()(this,u);for(var n=arguments.length,o=Array(n),i=0;i<n;i++)o[i]=arguments[i];return(e=t=s()(this,(t=u.__proto__||Object.getPrototypeOf(u)).call.apply(t,[this].concat(o)))).$usedState=["loopArray753","$compid__2290","$compid__2291","imgSrc","isDefaultGray","btnTxt","desc"],t.$AF0Map={},t.customComponents=["LoginWrapper","Navbar"],s()(t,e)}n(3037),o=c.a.Component,a()(u,o),e()(u,[{key:"_constructor",value:function(t){p()(u.prototype.__proto__||Object.getPrototypeOf(u.prototype),"_constructor",this).call(this,t),this.$$refs=new c.a.RefsArray}},{key:"_createData",value:function(){var t=this,e=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),n=Object(_.genCompid)(e+"$compid__2290"),o=(n=i()(n,2))[0],r=(n=n[1],e=Object(_.genCompid)(e+"$compid__2291"),(e=i()(e,2))[0]),a=(e=e[1],void 0===(a=(m=this.__props).imgSrc)?"":a),s=void 0===(s=m.desc)?"":s,p=void 0===(l=m.btnTxt)?[""]:l,u=m.onClick,f=void 0===(l=m.secondBtnFun)?function(){}:l,l=void 0===(l=m.identityPath)?"":l,m=void 0!==(m=m.isDefaultGray)&&m,d=1===c.a.getCurrentPages().length,g=p?p.map((function(e,n){e={$original:Object(_.internal_get_original)(e)};var o=p?"fission-end-btn-"+n:null,i="bfjaz"+n;return t.$AF0Map[i]=function(){return function(t){1===t&&f?f&&f():u&&u()}(n)},{$LS__temp2:o,_$indexKey:i,$original:e.$original}})):[];return _.propsManager.set({identityPath:l},n,o),_.propsManager.set({isHome:d,darkIcon:!0},e,r),Object.assign(this.__state,{loopArray753:g,$compid__2290:n,$compid__2291:e,imgSrc:a,isDefaultGray:m,btnTxt:p,desc:s}),this.__state}},{key:"$AF0",value:function(t){for(var e,n=arguments.length,o=Array(1<n?n-1:0),i=1;i<n;i++)o[i-1]=arguments[i];return this.$AF0Map[t]&&(e=this.$AF0Map)[t].apply(e,o)}}]),o=a=u,a.$$events=["$AF0"],a.$$componentPath="pages/new_member/new_user_fission/_new_user_fission/DefaultPage/index",e=o,Component(n(0).default.createComponent(e))}},[[3460,0,1,2]]]); 
 			}); 	require("pages/new_member/new_user_fission/_new_user_fission/DefaultPage/index.js");
 		__wxRoute = 'pages/new_member/new_user_fission/_new_user_fission/HostUser/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/new_user_fission/_new_user_fission/HostUser/index.js';	define("pages/new_member/new_user_fission/_new_user_fission/HostUser/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[708],{1188:function(t,e,n){t.exports=n.p+"pages/new_member/new_user_fission/_new_user_fission/HostUser/index.wxml"},3038:function(t,e,n){n(1188)},3039:function(t,e,n){},3459:function(t,e,n){n.r(e),n(3038),e=n(1);var o=n.n(e),s=(e=n(5),n.n(e)),i=(e=n(6),e=n.n(e),n(3)),a=n.n(i),_=(i=n(9),n.n(i)),m=(i=n(7),i=n.n(i),n(0)),r=n.n(m),p=n(11),u=n(19),c=n(95),l=n(14),y=n(4),h=(n(3039),y.c.routes),S=[2,3,4];function b(){var t,e;s()(this,b);for(var n=arguments.length,o=Array(n),i=0;i<n;i++)o[i]=arguments[i];return(e=t=a()(this,(t=b.__proto__||Object.getPrototypeOf(b)).call.apply(t,[this].concat(o)))).$usedState=["anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","anonymousState__temp5","anonymousState__temp6","anonymousState__temp7","anonymousState__temp8","anonymousState__temp9","anonymousState__temp10","anonymousState__temp11","$compid__2289","anonymousState__temp","isExpired","isShowPoke","isFinish","isShareBtn","isDisBtn","isBtnTip","isSub","periodDateType","periodStart","periodEnd","hostData","is_guest","loginFeedBack","clickFun"],t.customComponents=["Countdownbox"],a()(t,e)}y=r.a.Component,i()(b,y),e()(b,[{key:"_constructor",value:function(t){_()(b.prototype.__proto__||Object.getPrototypeOf(b.prototype),"_constructor",this).call(this,t),this.$$refs=new r.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.$prefix,e=(t=Object(m.genCompid)(t+"$compid__2289"),(t=o()(t,2))[0]),n=(t=t[1],(_=this.__props).hostData),s=_.is_guest,i=_.loginFeedBack,a=_.clickFun,_=_.isSub,r=(n=n||{}).taskState,y=n.needHelpCount,b=n.helpCount,g=n.inviteLimit,d=n.periodEnd,f=n.periodDateType,w=n.periodEndSecond,$=n.activityState,k=(n=n.periodStart,!s&&S.includes(r)),j=2===r,O=3===r||4===r,F=(0!==r&&1===r&&Number(b),[0,1].includes(r)&&!g),x=0<w&&1===f,v=1===r,C=($=0===$||g&&1===r,!s&&(1===r&&!g||0===r)),B=function(){s?l.a.checkLoginPipeline({triggerPath:h.NewUserFission,loginCallBack:function(){i&&i()}}):a&&a()},D={anonymousState__temp12:0<Number(b)&&Number(y)>Number(b)?"再邀":"邀",anonymousState__temp13:Number(y)-Number(b),hostTitleUnnomal:c.i,taskState:r},T=""+Object(p.c)("/img/new_member/new_user_fission/host-front-bg03.png",-1),A=""+Object(p.c)("/img/new_member/new_user_fission/host-front-front06.png",-1),N=k?""+Object(p.c)("/img/new_member/new_user_fission/host-coupon01-"+(j?"light":"gray")+".png",-1):null,P=C?Object(m.internal_inline_style)(j?{marginTop:Object(u.j)(720)+"px"}:{}):null,E=(this.$AF0=B,C?v?c.h[1](g):c.h[r]:null),U=F&&C?Object(p.c)("/img/new_member/new_user_fission/host-button-tag.png",-1):null,H=Object(m.internal_inline_style)(j?{marginTop:Object(u.j)(720)+"px"}:{});return this.$AF1=B,B=v?c.h[1](g):_?"已订阅下期活动":c.h[r],v=F?Object(p.c)("/img/new_member/new_user_fission/host-button-tag.png",-1):null,g=1===f?Date.now():null,1===f&&m.propsManager.set({start:x,cancelCountdown:w,requestTime:g},t,e),Object.assign(this.__state,{anonymousState__temp2:T,anonymousState__temp3:A,anonymousState__temp4:N,anonymousState__temp5:P,anonymousState__temp6:E,anonymousState__temp7:U,anonymousState__temp8:H,anonymousState__temp9:B,anonymousState__temp10:v,anonymousState__temp11:g,$compid__2289:t,anonymousState__temp:D,isExpired:O,isShowPoke:k,isFinish:j,isShareBtn:C,isDisBtn:$,isBtnTip:F,isSub:_,periodDateType:f,periodStart:n,periodEnd:d}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){}}]),y=i=b,i.$$events=["$AF0","$AF1"],i.$$componentPath="pages/new_member/new_user_fission/_new_user_fission/HostUser/index",e=y,Component(n(0).default.createComponent(e))}},[[3459,0,1,2,4,3]]]); 
 			}); 	require("pages/new_member/new_user_fission/_new_user_fission/HostUser/index.js");
 		__wxRoute = 'pages/new_member/new_user_fission/_new_user_fission/InvitedFrdList/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/new_user_fission/_new_user_fission/InvitedFrdList/index.js';	define("pages/new_member/new_user_fission/_new_user_fission/InvitedFrdList/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[709],{1191:function(t,e,n){t.exports=n.p+"pages/new_member/new_user_fission/_new_user_fission/InvitedFrdList/index.wxml"},3044:function(t,e,n){n(1191)},3045:function(t,e,n){},3425:function(t,e,n){n.r(e),n(3044),e=n(2);var i,o=n.n(e),r=(e=n(8),n.n(e)),s=(e=n(1),n.n(e)),a=(e=n(5),n.n(e)),c=(e=n(6),e=n.n(e),n(3)),p=n.n(c),_=(c=n(9),n.n(c)),u=(c=n(7),c=n.n(c),n(0)),l=n.n(u),f=n(187),h=n(95),g=n(19);function m(){var t,e;a()(this,m);for(var n=arguments.length,i=Array(n),o=0;o<n;o++)i[o]=arguments[o];return(e=t=p()(this,(t=m.__proto__||Object.getPrototypeOf(m)).call.apply(t,[this].concat(i)))).$usedState=["loopArray749","invitedInfo","INVITED_STATUS"],t.customComponents=["Countdownbox"],p()(t,e)}n(3045),i=l.a.Component,c()(m,i),e()(m,[{key:"_constructor",value:function(t){_()(m.prototype.__proto__||Object.getPrototypeOf(m.prototype),"_constructor",this).call(this,t),this.$$refs=new l.a.RefsArray}},{key:"_createData",value:function(){var t,e=this,n=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),i=this.__props.pageIsShow,a=Object(u.useState)([]),c=(a=s()(a,2))[0],p=a[1],_=(Object(u.useEffect)((function(){i&&_()}),[i]),t=r()(o.a.mark((function t(){var n,i;return o.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,Object(f.f)();case 2:n=(i=t.sent).code,i=i.data,0===(void 0===n?-1:n)&&i&&p(i);case 7:case"end":return t.stop()}}),t,e)}))),function(){return t.apply(this,arguments)});return a=c&&0<c.length?c.map((function(t,e){var i=(r=(t={$original:Object(u.internal_get_original)(t)}).$original).state,o=r.invalidSecond,r=r.invalidRes,a=1===i&&0<o,p=2!==i&&4!==i,_=c&&0<c.length?t.$original.nickName+"_"+e:null,l=c&&0<c.length&&a?{fontSize:Object(g.j)(24)+"px",color:"#666666",fontWeight:400,marginRight:Object(g.j)(6)+"px",fontFamily:"ping-fang"}:null,f=c&&0<c.length&&a?Date.now():null,h=(e=Object(u.genCompid)(n+"bfiizzzzzz"+e,!0),(e=s()(e,2))[0]);return e=e[1],c&&0<c.length&&p&&a&&u.propsManager.set({style:l,start:a,cancelCountdown:o,requestTime:f},e,h),{state:i,invalidSecond:o,invalidRes:r,isTimeStart:a,isShowDesc:p,$LS__temp2:_,$LS__temp4:l,$LS__temp6:f,$compid__2287:e,$original:t.$original}})):[],Object.assign(this.__state,{loopArray749:a,invitedInfo:c,INVITED_STATUS:h.f}),this.__state}}]),i=c=m,c.$$events=[],c.$$componentPath="pages/new_member/new_user_fission/_new_user_fission/InvitedFrdList/index",e=i,Component(n(0).default.createComponent(e))}},[[3425,0,1,2,4,3]]]); 
 			}); 	require("pages/new_member/new_user_fission/_new_user_fission/InvitedFrdList/index.js");
 		__wxRoute = 'pages/new_member/new_user_fission/_new_user_fission/NewUserFissionRule/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/new_user_fission/_new_user_fission/NewUserFissionRule/index.js';	define("pages/new_member/new_user_fission/_new_user_fission/NewUserFissionRule/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[710],{1192:function(e,t,n){e.exports=n.p+"pages/new_member/new_user_fission/_new_user_fission/NewUserFissionRule/index.wxml"},3046:function(e,t,n){n(1192)},3047:function(e,t,n){},3422:function(e,t,n){n.r(t),n(3046),t=n(1);var o,r=n.n(t),i=(t=n(5),n.n(t)),s=(t=n(6),t=n.n(t),n(3)),a=n.n(s),_=(s=n(9),n.n(s)),u=(s=n(7),s=n.n(s),n(0)),p=n.n(u),c=n(11),l=n(95);function m(){var e,t;i()(this,m);for(var n=arguments.length,o=Array(n),r=0;r<n;r++)o[r]=arguments[r];return(t=e=a()(this,(e=m.__proto__||Object.getPrototypeOf(m)).call.apply(e,[this].concat(o)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp7","loopArray750","loopArray751","$compid__2288","newMemberRule","newMemberRuleDetail"],e.customComponents=["HtModal"],a()(e,t)}n(3047),o=p.a.Component,s()(m,o),t()(m,[{key:"_constructor",value:function(e){_()(m.prototype.__proto__||Object.getPrototypeOf(m.prototype),"_constructor",this).call(this,e),this.$$refs=new p.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var e=this.$prefix,t=(e=Object(u.genCompid)(e+"$compid__2288"),(e=r()(e,2))[0]),n=(e=e[1],this.__props.setScrollAble),o=Object(u.useState)(!1),i=(o=r()(o,2))[0],s=o[1],a=(Object(u.useEffect)((function(){n(!i)}),[i]),this.$AF0=function(){s(!0)},o=""+Object(c.c)("/img/new_member/new_user_fission/new-user-rule-arrow.png",-1),""+Object(c.c)("/img/new_member/new_user_fission/new-user-rule-pic5.png",-1)),_=(this.$AF1=function(e){s(!1),e.stopPropagation(),e.preventDefault()},this.$AF2=function(e){e.stopPropagation(),e.preventDefault()},this.$AF3=function(){s(!1)},""+Object(c.c)("/img/new_member/new_user_fission/new-user-rule-close.png",-1)),p=l.j.map((function(e,t){return{$LS__temp4:"newUserRule-"+t,$original:(e={$original:Object(u.internal_get_original)(e)}).$original}})),m=l.k.map((function(e,t){return{$LS__temp6:"rule-detail"+t,$original:(e={$original:Object(u.internal_get_original)(e)}).$original}}));return u.propsManager.set({visible:i,cancelable:!0,backgroundColor:"rgba(0, 0, 0, 0.7)"},e,t),Object.assign(this.__state,{anonymousState__temp:o,anonymousState__temp2:a,anonymousState__temp7:_,loopArray750:p,loopArray751:m,$compid__2288:e,newMemberRule:l.j,newMemberRuleDetail:l.k}),this.__state}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){e.stopPropagation()}},{key:"$AF2",value:function(e){e.stopPropagation()}},{key:"$AF3",value:function(e){}}]),o=s=m,s.$$events=["$AF0","$AF1","$AF2","$AF3"],s.$$componentPath="pages/new_member/new_user_fission/_new_user_fission/NewUserFissionRule/index",t=o,Component(n(0).default.createComponent(t))}},[[3422,0,1,2,4,3]]]); 
 			}); 	require("pages/new_member/new_user_fission/_new_user_fission/NewUserFissionRule/index.js");
 		__wxRoute = 'pages/new_member/premium-member/_premium-member/BenefitChangeModal/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/premium-member/_premium-member/BenefitChangeModal/index.js';	define("pages/new_member/premium-member/_premium-member/BenefitChangeModal/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[713],{1199:function(t,e,n){t.exports=n.p+"pages/new_member/premium-member/_premium-member/BenefitChangeModal/index.wxml"},3060:function(t,e,n){n(1199)},3061:function(t,e,n){},3357:function(t,e,n){n.r(e),n(3060),e=n(1);var i,o=n.n(e),r=(e=n(5),n.n(e)),a=(e=n(6),e=n.n(e),n(3)),s=n.n(a),p=(a=n(9),n.n(a)),c=(a=n(7),a=n.n(a),n(0)),m=n.n(c),u=n(11),l=n(4),_=n(18),f=n(13),y=(n(3061),["金领红包","多喝多享"]);function b(){var t,e;r()(this,b);for(var n=arguments.length,i=Array(n),o=0;o<n;o++)i[o]=arguments[o];return(e=t=s()(this,(t=b.__proto__||Object.getPrototypeOf(b)).call.apply(t,[this].concat(i)))).$usedState=["anonymousState__temp3","$compid__2284","benefitContrastDetail","benefitArr","anonymousState__temp","anonymousState__temp2","visible","handleRenew"],t.$AF2Map={},t.$AF3Map={},t.customComponents=["HtModal"],s()(t,e)}i=m.a.Component,a()(b,i),e()(b,[{key:"_constructor",value:function(t){p()(b.prototype.__proto__||Object.getPrototypeOf(b.prototype),"_constructor",this).call(this,t),this.$$refs=new m.a.RefsArray}},{key:"_createData",value:function(){var t,e,n,i,r,a=this,s=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),p=Object(c.genCompid)(s+"$compid__2284"),m=(p=o()(p,2))[0],b=(p=p[1],this.__props),$=b.visible,v=b.onClose,h=b.benefitContrastDetail,A=b.handleRenew;return h?(b=function(){v&&a.__props.onClose()},t=function(t,e,n){f.a.postUserBase({type:t,eventId:e,data:n||{}})},e=function(){A&&A(),t("click","8.308.2.17",{})},n=function(t,e,n){t&&0!==n&&(e=(n="CURRENCY"===e)?t.currentActivityNo:t.originalActivityNo,n=n?t.currentTaskNo:t.originalTaskNo,t&&t.activityNo&&t.taskNo||_.b.to(l.u.pointCollectDetail+"?activityNo="+(e||"")+"&taskNo="+n))},r=function(t){return function(){return{loopArray747:y.map((function(t,e){t={$original:Object(c.internal_get_original)(t)};var i=1===e?h.activityContrast:h.periodContrast,o=1===e&&i?function(t){return{activityTitle:t.activityTitle,activityPeriod:t.activityPeriod,targetPoints:t.targetPoints}}(i.originalActivityData):null,r=1===e&&i?function(t){return{activityTitle:t.activityTitle,activityPeriod:t.activityPeriod,targetPoints:t.targetPoints}}(i.currentActivityData):null,s="bfifz"+e,p=(a.$AF2Map[s]=function(){return n(i,"ORIGINAL",e)},i?Object(u.c)("img/new_member/premium_member/arrow_bottom.png"):null),m="bfigz"+e;return a.$AF3Map[m]=function(){return n(i,"CURRENCY",e)},{currentContrast:i,$LS__temp5:o,$LS__temp7:r,_$indexKey:s,$LS__temp9:p,_$indexKey2:m,$original:t.$original}})),benefitArr:y}}},i=1<y.length?r(s+"bfibzzzzzz")():null,r=r(s+"bficzzzzzz")(),this.$AF0=e,this.$AF1=b,s=Object(u.c)("/img/new_member/premium_member/p-member-modal-close.png"),c.propsManager.set({visible:$},p,m),Object.assign(this.__state,{anonymousState__temp3:s,$compid__2284:p,benefitContrastDetail:h,benefitArr:y,anonymousState__temp:i,anonymousState__temp2:r}),this.__state):null}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){}},{key:"$AF2",value:function(t){for(var e,n=arguments.length,i=Array(1<n?n-1:0),o=1;o<n;o++)i[o-1]=arguments[o];return this.$AF2Map[t]&&(e=this.$AF2Map)[t].apply(e,i)}},{key:"$AF3",value:function(t){for(var e,n=arguments.length,i=Array(1<n?n-1:0),o=1;o<n;o++)i[o-1]=arguments[o];return this.$AF3Map[t]&&(e=this.$AF3Map)[t].apply(e,i)}}]),i=a=b,a.$$events=["$AF0","$AF1","$AF2","$AF3"],a.multipleSlots=!0,a.$$componentPath="pages/new_member/premium-member/_premium-member/BenefitChangeModal/index",e=i,Component(n(0).default.createComponent(e))}},[[3357,0,1,2,3]]]); 
 			}); 	require("pages/new_member/premium-member/_premium-member/BenefitChangeModal/index.js");
 		__wxRoute = 'pages/new_member/premium-member/_premium-member/BenefitModal/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/premium-member/_premium-member/BenefitModal/index.js';	define("pages/new_member/premium-member/_premium-member/BenefitModal/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[714],{1198:function(e,t,i){e.exports=i.p+"pages/new_member/premium-member/_premium-member/BenefitModal/index.wxml"},3058:function(e,t,i){i(1198)},3059:function(e,t,i){},3244:function(e,t,i){i.r(t),i(3058),t=i(1);var n,r=i.n(t),o=(t=i(5),i.n(t)),a=(t=i(6),t=i.n(t),i(3)),m=i.n(a),p=(a=i(9),i.n(a)),c=(a=i(7),a=i.n(a),i(0)),u=i.n(c),s=i(11),l=i(4),b=i(18),_=i(13),f=(i(3059),["金领红包","多喝多享","团餐折扣"]);function $(){var e,t;o()(this,$);for(var i=arguments.length,n=Array(i),r=0;r<i;r++)n[r]=arguments[r];return(t=e=m()(this,(e=$.__proto__||Object.getPrototypeOf($)).call.apply(e,[this].concat(n)))).$usedState=["anonymousState__temp5","loopArray743","loopArray744","$compid__2283","curIdx","tabTxt","$AC__114","isNoExpireMember","title","index","visible","pageInfo","memberStatus"],e.$AF4Map={},e.customComponents=["HtModal"],m()(e,t)}n=u.a.Component,a()($,n),t()($,[{key:"_constructor",value:function(e){p()($.prototype.__proto__||Object.getPrototypeOf($.prototype),"_constructor",this).call(this,e),this.$$refs=new u.a.RefsArray}},{key:"_createData",value:function(){var e=this,t=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),i=(t=Object(c.genCompid)(t+"$compid__2283"),(t=r()(t,2))[0]),n=(t=t[1],(k=this.__props).title),o=void 0===(y=k.index)?0:y,a=k.visible,m=k.onClose,p=k.pageInfo,u=k.isNoExpireMember,$=k.memberStatus,y=Object(c.useState)(o),v=(k=r()(y,2))[0],g=k[1],A=(Object(c.useEffect)((function(){a&&(g(o),h("show","8.308.2.8",{card_status:Number($)+1,privilege_type:Number(o)+1}),1!==o&&!u||h("show","8.308.2.9",{card_status:Number($)+1,privilege_type:Number(o)+1}))}),[a]),function(){m&&e.__props.onClose()}),d=function(e,t){b.b.to(e),h("click","8.308.2.9",{card_status:Number($)+1,privilege_type:t})},h=function(e,t,i){_.a.postUserBase({type:e,eventId:t,data:i||{}})},F=(y=Object(c.useCallback)((function(e){e.stopPropagation()}),[]),function(t){return function(){var t=(o=p[1]||{activityData:{activityNo:"",activityTitle:"",activityPeriod:0,taskNo:"",collectPoints:0},activityNo:""}).activityNo,i=void 0===(i=(o=(i=o.activityData)||{activityNo:"",activityTitle:"",activityPeriod:0,taskNo:"",collectPoints:0,targetPoints:0,paymentThreshold:0}).activityTitle)?"":i,n=void 0===(r=o.taskNo)?"":r,r=o.collectPoints,o=void 0===(o=o.paymentThreshold)?0:o;return e.$AF8=function(){return function(e,t){b.b.to(l.u.pointCollectDetail+"?activityNo="+(e||"")+"&taskNo="+t),h("click","8.308.2.9",{card_status:Number($)+1,privilege_type:2})}(t,n)},{activityTitle:i,paymentThreshold:o}}}),k=(this.$AF0=y,this.$AF1=function(e){A(),e.stopPropagation()},this.$AF2=function(e){return e.stopPropagation()},this.$AF3=A,Object(s.c)("/img/new_member/premium_member/p-member-modal-close.png")),w=(this.$AF5=function(e){return g(e.detail.current)},y=[{title:"金领红包",banner:"/img/new_member/premium_member/p-benefit-benefit.png",benefitIntro:"开卡当日及有效期内每周一，系统将自动发放【5元现金券】至你的喜茶账户，90天共发放14次，发完即止；每张券自发放之日起生效，有效期7天；此券可用于喜茶【点单】页所有商品及套餐。 "},{title:"多喝多享",banner:"/img/new_member/premium_member/p-benefit-activity.png",benefitIntro:"开卡成功后自动参与活动，在活动有效期内完成任务，即可解锁对应的奖励。在90天会员有效期内，最多只能参与1次活动。活动内容不定期更新，具体以开卡、续费时页面介绍为准。在开通自动续费的情况下，若活动内容发生变更，喜茶会以短信方式告知、同时会在页面中展示前后活动差异，敬请留意。"},{title:"团餐折扣",banner:"/img/new_member/premium_member/p-benefit-activity.png",benefitIntro:"开卡成功后即享有团餐折扣95折权益，预定团餐时选择【金领卡】权益即可进行抵扣。有效期内不限使用次数，全系列饮品可用，优惠金额不封顶。"}],f.map((function(t,i){t={$original:Object(c.internal_get_original)(t)};var n="p-member-b-modal-"+i,r="bfhjz"+i;return e.$AF4Map[r]=function(){return g(i)},{$LS__temp7:n,_$indexKey:r,$original:t.$original}}))),x=[{title:"金领红包",banner:"/img/new_member/premium_member/p-benefit-benefit.png",benefitIntro:"开卡当日及有效期内每周一，系统将自动发放【5元现金券】至你的喜茶账户，90天共发放14次，发完即止；每张券自发放之日起生效，有效期7天；此券可用于喜茶【点单】页所有商品及套餐。 "},{title:"多喝多享",banner:"/img/new_member/premium_member/p-benefit-activity.png",benefitIntro:"开卡成功后自动参与活动，在活动有效期内完成任务，即可解锁对应的奖励。在90天会员有效期内，最多只能参与1次活动。活动内容不定期更新，具体以开卡、续费时页面介绍为准。在开通自动续费的情况下，若活动内容发生变更，喜茶会以短信方式告知、同时会在页面中展示前后活动差异，敬请留意。"},{title:"团餐折扣",banner:"/img/new_member/premium_member/p-benefit-activity.png",benefitIntro:"开卡成功后即享有团餐折扣95折权益，预定团餐时选择【金领卡】权益即可进行抵扣。有效期内不限使用次数，全系列饮品可用，优惠金额不封顶。"}].map((function(t,i){t={$original:Object(c.internal_get_original)(t)};var n,r=(n=p&&0<p.length&&p[i]||{desc:"",img:""}).desc;return{img:n=n.img,desc:void 0===r?"":r,$LS__temp2:1===v?F()():null,$LS__temp4:u?function(){var t="",i="";return 0===v?(t=l.u.coupon,i="查看喜茶券",e.$AF6=function(){return d(t,1)}):2===v&&(t=l.u.groupMealActivity,i="预定团餐",e.$AF7=function(){return d(t,3)}),{txt:i,curIdx:v}}():null,$LS__temp9:"p-benefit-swiper-item-"+i,$LS__temp11:Object(s.c)(n),$original:t.$original}}));return c.propsManager.set({visible:a},t,i),Object.assign(this.__state,{anonymousState__temp5:k,loopArray743:w,loopArray744:x,$compid__2283:t,curIdx:v,tabTxt:f,$AC__114:y,isNoExpireMember:u,title:n}),this.__state}},{key:"$AF0",value:function(e){e.stopPropagation()}},{key:"$AF1",value:function(e){e.stopPropagation()}},{key:"$AF2",value:function(e){e.stopPropagation()}},{key:"$AF3",value:function(e){}},{key:"$AF4",value:function(e){for(var t,i=arguments.length,n=Array(1<i?i-1:0),r=1;r<i;r++)n[r-1]=arguments[r];return this.$AF4Map[e]&&(t=this.$AF4Map)[e].apply(t,n)}},{key:"$AF5",value:function(e){}},{key:"$AF6",value:function(e){}},{key:"$AF7",value:function(e){}},{key:"$AF8",value:function(e){}}]),n=a=$,a.$$events=["$AF0","$AF1","$AF2","$AF3","$AF4","$AF5","$AF6","$AF7","$AF8"],a.multipleSlots=!0,a.$$componentPath="pages/new_member/premium-member/_premium-member/BenefitModal/index",t=n,Component(i(0).default.createComponent(t))}},[[3244,0,1,2,3]]]); 
 			}); 	require("pages/new_member/premium-member/_premium-member/BenefitModal/index.js");
 		__wxRoute = 'pages/new_member/premium-member/_premium-member/BottomBar/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/premium-member/_premium-member/BottomBar/index.js';	define("pages/new_member/premium-member/_premium-member/BottomBar/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[715],{1197:function(t,e,n){t.exports=n.p+"pages/new_member/premium-member/_premium-member/BottomBar/index.wxml"},3056:function(t,e,n){n(1197)},3057:function(t,e,n){},3374:function(t,e,n){n.r(e),n(3056),e=n(5);var o=n.n(e),r=(e=n(6),e=n.n(e),n(3)),a=n.n(r),i=(r=n(9),n.n(r)),p=(r=n(7),r=n.n(r),n(0)),s=n.n(p),m=n(33),_=n.n(m),c=n(122);function u(){var t,e;o()(this,u);for(var n=arguments.length,r=Array(n),i=0;i<n;i++)r[i]=arguments[i];return(e=t=a()(this,(t=u.__proto__||Object.getPrototypeOf(u)).call.apply(t,[this].concat(r)))).$usedState=["loopArray745","bottomBtns"],t.$AF0Map={},t.customComponents=[],a()(t,e)}n(3057),m=s.a.Component,r()(u,m),e()(u,[{key:"_constructor",value:function(t){i()(u.prototype.__proto__||Object.getPrototypeOf(u.prototype),"_constructor",this).call(this,t),this.$$refs=new s.a.RefsArray}},{key:"_createData",value:function(){var t,e=this,n=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.__props),o=n.onBottomBtnClick;return(t=void 0===(t=n.bottomBtns)?[]:t).length?(n=t.map((function(t,n){t={$original:Object(p.internal_get_original)(t)};var r=_()("p-page-btm-bar-btn",t.$original.styleType===c.b.White?"white":"");return e.$AF0Map[n="bfiaz"+n]=function(){o(t.$original.type)},{$LS__temp2:r,_$indexKey:n,$original:t.$original}})),Object.assign(this.__state,{loopArray745:n,bottomBtns:t}),this.__state):null}},{key:"$AF0",value:function(t){for(var e,n=arguments.length,o=Array(1<n?n-1:0),r=1;r<n;r++)o[r-1]=arguments[r];return this.$AF0Map[t]&&(e=this.$AF0Map)[t].apply(e,o)}}]),m=r=u,r.$$events=["$AF0"],r.$$componentPath="pages/new_member/premium-member/_premium-member/BottomBar/index",e=m,Component(n(0).default.createComponent(e))}},[[3374,0,1,2,4]]]); 
 			}); 	require("pages/new_member/premium-member/_premium-member/BottomBar/index.js");
 		__wxRoute = 'pages/new_member/premium-member/_premium-member/Notice/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/premium-member/_premium-member/Notice/index.js';	define("pages/new_member/premium-member/_premium-member/Notice/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[716],{1196:function(e,t,n){e.exports=n.p+"pages/new_member/premium-member/_premium-member/Notice/index.wxml"},3054:function(e,t,n){n(1196)},3055:function(e,t,n){},3375:function(e,t,n){n.r(t),n(3054),t=n(1);var o,r=n.n(t),m=(t=n(5),n.n(t)),s=(t=n(6),t=n.n(t),n(3)),p=n.n(s),i=(s=n(9),n.n(s)),a=(s=n(7),s=n.n(s),n(11)),c=(n(3055),n(0)),u=n.n(c),_=n(108),b=n(4);function h(){var e,t;m()(this,h);for(var n=arguments.length,o=Array(n),r=0;r<n;r++)o[r]=arguments[r];return(t=e=p()(this,(e=h.__proto__||Object.getPrototypeOf(h)).call.apply(e,[this].concat(o)))).$usedState=["anonymousState__temp","anonymousState__temp2","showTitle","notes"],e.customComponents=[],p()(e,t)}o=u.a.Component,s()(h,o),t()(h,[{key:"_constructor",value:function(e){i()(h.prototype.__proto__||Object.getPrototypeOf(h.prototype),"_constructor",this).call(this,e),this.$$refs=new u.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var e=(t=this.__props).notes,t=t.showTitle,n=b.c.hosts.cdn,o=(n=Object(c.useState)({premium:n+"/json/protocol/喜茶付费权益购买、使用须知.pdf?t="+Date.now(),order:n+"/json/protocol/喜茶付费会员协议.pdf?t="+Date.now()}),(n=r()(n,2))[0]),m=function(e){o[e]&&Object(_.a)(o[e])},s=(n=Object(a.c)("img/new_member/premium_member/pre-sub-bg2.png"),t?Object(a.c)("img/new_member/premium_member/pre-notes-title-bg.png "):null);return this.$AF0=function(){m("order")},this.$AF1=function(){m("premium")},Object.assign(this.__state,{anonymousState__temp:n,anonymousState__temp2:s,showTitle:t,notes:e}),this.__state}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){}}]),o=s=h,s.$$events=["$AF0","$AF1"],s.$$componentPath="pages/new_member/premium-member/_premium-member/Notice/index",t=o,Component(n(0).default.createComponent(t))}},[[3375,0,1,2,3]]]); 
 			}); 	require("pages/new_member/premium-member/_premium-member/Notice/index.js");
 		__wxRoute = 'pages/new_member/premium-member/_premium-member/PaySuccessModal/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/premium-member/_premium-member/PaySuccessModal/index.js';	define("pages/new_member/premium-member/_premium-member/PaySuccessModal/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[717],{1200:function(e,t,n){e.exports=n.p+"pages/new_member/premium-member/_premium-member/PaySuccessModal/index.wxml"},3062:function(e,t,n){n(1200)},3063:function(e,t,n){},3346:function(e,t,n){n.r(t),n(3062),t=n(1);var o,i=n.n(t),a=(t=n(5),n.n(t)),r=(t=n(6),t=n.n(t),n(3)),m=n.n(r),s=(r=n(9),n.n(r)),p=(r=n(7),r=n.n(r),n(0)),c=n.n(p),u=(n(3063),n(11)),l=n(19),_=n(28),b=n(22);function g(){var e,t;a()(this,g);for(var n=arguments.length,o=Array(n),i=0;i<n;i++)o[i]=arguments[i];return(t=e=m()(this,(e=g.__proto__||Object.getPrototypeOf(g)).call.apply(e,[this].concat(o)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp6","loopArray742","$compid__2282","hasImgCoupon","title","subTitle","coupons","btnText"],e.customComponents=["HtModal"],m()(e,t)}o=c.a.Component,r()(g,o),t()(g,[{key:"_constructor",value:function(e){s()(g.prototype.__proto__||Object.getPrototypeOf(g.prototype),"_constructor",this).call(this,e),this.$$refs=new c.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var e=this.$prefix,t=(e=Object(p.genCompid)(e+"$compid__2282"),(e=i()(e,2))[0]),n=(e=e[1],void 0===(n=(g=this.__props||{}).title)?"恭喜续费成功":n),o=void 0===(o=g.subTitle)?"金领卡权益券已发放":o,a=void 0===(a=g.visible)||a,r=g.onBottonClick,m=g.onCloseIconClick,s=void 0===(g=g.coupons)?[{img:""},{img:""}]:g,c=s.filter((function(e){return e&&e.img})),g=Object(p.useState)(""),h=(g=i()(g,2))[0],y=g[1],f=(g=Object(l.j)(616+184*c.length)+"px",Object(p.useEffect)((function(){var e=_.a.getPrevRoutePath();e.includes(b.a.settlement)||e.includes(b.a.cartSettlement)?y("继续点单"):y("立即喝一杯")}),[]),Object(p.useCallback)((function(e){e.stopPropagation()}),[])),$=(g=Object(p.internal_inline_style)({height:g}),this.$AF0=f,f=Object(u.c)("img/new_member/premium_member/pre-success-modal-bg01.png"),0<c.length?Object(u.c)("img/new_member/premium_member/already-send-subtitle.png"):null);return this.$AF1=r,this.$AF2=m,r=Object(u.c)("img/new_member/premium_member/pre-modal-close-ic.png"),m=s&&0<s.length&&0<c.length?c.map((function(e,t){return e={$original:Object(p.internal_get_original)(e)},{$LS__temp5:s&&0<s.length&&0<c.length?"paySuccessCoupon"+t:null,$original:e.$original}})):[],p.propsManager.set({visible:a,gravity:"center",backgroundColor:"rgba(0,0,0,0.7)"},e,t),Object.assign(this.__state,{anonymousState__temp:g,anonymousState__temp2:f,anonymousState__temp3:$,anonymousState__temp6:r,loopArray742:m,$compid__2282:e,hasImgCoupon:c,title:n,subTitle:o,coupons:s,btnText:h}),this.__state}},{key:"$AF0",value:function(e){e.stopPropagation()}},{key:"$AF1",value:function(e){}},{key:"$AF2",value:function(e){}}]),o=r=g,r.$$events=["$AF0","$AF1","$AF2"],r.$$componentPath="pages/new_member/premium-member/_premium-member/PaySuccessModal/index",t=o,Component(n(0).default.createComponent(t))}},[[3346,0,1,2,3]]]); 
 			}); 	require("pages/new_member/premium-member/_premium-member/PaySuccessModal/index.js");
 		__wxRoute = 'pages/new_member/premium-member/_premium-member/collect_card/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/premium-member/_premium-member/collect_card/index.js';	define("pages/new_member/premium-member/_premium-member/collect_card/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[718],{1201:function(t,e,o){t.exports=o.p+"pages/new_member/premium-member/_premium-member/collect_card/index.wxml"},3064:function(t,e,o){o(1201)},3065:function(t,e,o){},3341:function(t,e,o){o.r(e),o(3064),e=o(5);var n,i=o.n(e),a=(e=o(6),e=o.n(e),o(3)),r=o.n(a),s=(a=o(9),o.n(a)),p=(a=o(7),a=o.n(a),o(0)),_=o.n(p),c=o(4),l=o(13),m=(o(3065),o(11)),u=o(18);function y(){var t,e;i()(this,y);for(var o=arguments.length,n=Array(o),a=0;a<o;a++)n[a]=arguments[a];return(e=t=r()(this,(t=y.__proto__||Object.getPrototypeOf(y)).call.apply(t,[this].concat(n)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","anonymousState__temp7","loopArray741","bgUrl","isOpen","pointArr","fixedPoint","icon","rotateArr","status","progressSt","title","des"],t.customComponents=[],r()(t,e)}n=_.a.Component,a()(y,n),e()(y,[{key:"_constructor",value:function(t){s()(y.prototype.__proto__||Object.getPrototypeOf(y.prototype),"_constructor",this).call(this,t),this.$$refs=new _.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=(d=this.__props||{}).data,e=(d=(d=d.pageInfo)&&0<d.length&&d[1]||{activityNo:"",activityData:{taskNo:""}}).activityNo,o=void 0===(d=d.activityData)?{}:d,n=void 0!==(t=(d=t||{}).isOpen)&&t,i=(t=d.totalPoint,void 0===(i=d.fixedPoint)?0:i),a=void 0===(a=d.title)?"":a,r=void 0===(r=d.des)?"":r,s=void 0===(s=d.bgUrl)?"":s,_=d.status,y=d.progressSt,d=void 0===(d=d.icon)?"":d,g=(t=new Array(void 0===t?4:t).fill("p"),function(t){t.stopPropagation(),u.b.to(c.u.pointCollectDetail+"?activityNo="+(e||"")+"&taskNo="+o.taskNo),l.a.postUserBase({type:"click",eventId:"8.306.3.1",data:{activity_id:e,user_task_code:o.taskNo}})}),f=Object(p.internal_inline_style)({justifyContent:n?"flex-start":"center"}),v=Object(p.internal_inline_style)({}),b=(this.$AF0=g,g=Object(m.c)("./img/activity/point_collect/collect_arrow_deepgray.png"),n?Object(p.internal_inline_style)({display:"flex",flex:1}):null),h=2===_&&0===y&&n?Object(m.c)("./img/activity/point_collect/end.png"):null,S=n?t.map((function(t,e){return t={$original:Object(p.internal_get_original)(t)},{$LS__temp6:n?t.$original+e:null,$original:t.$original}})):[];return Object.assign(this.__state,{anonymousState__temp:f,anonymousState__temp2:v,anonymousState__temp3:g,anonymousState__temp4:b,anonymousState__temp7:h,loopArray741:S,bgUrl:s,isOpen:n,pointArr:t,fixedPoint:i,icon:d,rotateArr:[-20,40,-40,-20,40],status:_,progressSt:y,title:a,des:r}),this.__state}},{key:"$AF0",value:function(t){t.stopPropagation()}}]),n=a=y,a.$$events=["$AF0"],a.$$componentPath="pages/new_member/premium-member/_premium-member/collect_card/index",e=n,Component(o(0).default.createComponent(e))}},[[3341,0,1,2,3]]]); 
 			}); 	require("pages/new_member/premium-member/_premium-member/collect_card/index.js");
 		__wxRoute = 'pages/new_member/premium-member/_premium-member/title_bar/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/premium-member/_premium-member/title_bar/index.js';	define("pages/new_member/premium-member/_premium-member/title_bar/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[719],{1195:function(t,e,o){t.exports=o.p+"pages/new_member/premium-member/_premium-member/title_bar/index.wxml"},3052:function(t,e,o){o(1195)},3053:function(t,e,o){},3393:function(t,e,o){o.r(e),o(3052),e=o(5);var n=o.n(e),a=(e=o(6),e=o.n(e),o(3)),r=o.n(a),i=(a=o(9),o.n(a)),m=(a=o(7),a=o.n(a),o(0)),s=o.n(m),c=o(19),_=o(18),p=o(4),u=o(11),l=(o(3053),Object(c.f)().statusBarHeight);function b(){var t,e;n()(this,b);for(var o=arguments.length,a=Array(o),i=0;i<o;i++)a[i]=arguments[i];return(e=t=r()(this,(t=b.__proto__||Object.getPrototypeOf(b)).call.apply(t,[this].concat(a)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","title"],t.customComponents=[],r()(t,e)}c=s.a.Component,a()(b,c),e()(b,[{key:"_constructor",value:function(t){i()(b.prototype.__proto__||Object.getPrototypeOf(b.prototype),"_constructor",this).call(this,t),this.$$refs=new s.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=void 0===(t=(a=this.__props).title)?"":t,e=void 0===(n=a.backgroundColor)?"white":n,o=void 0===(n=a.alipayColorMode)?"dark":n,n=void 0===(n=a.backImg)?"/img/common/ic_back2.png":n,a=void 0===(a=a.homeImg)?"/img/common/ic_home2.png":a,r=s.a.getCurrentPages(),i=function(){1===r.length?_.b.reset(p.u.home):_.b.back()},c=(Object(m.useEffect)((function(){s.a.setNavigationBarColor("dark"===o?{backgroundColor:"#FEFFFA",frontColor:"#000000"}:{backgroundColor:"#000000",frontColor:"#ffffff"})}),[o]),Object(m.useMemo)((function(){return"black"===e?"#fefffa":"black"}),[e])),b=Object(m.internal_inline_style)({width:"100%",height:l+"px",backgroundColor:e}),f=Object(m.internal_inline_style)({backgroundColor:e});return this.$AF0=i,i=1===r.length?Object(u.c)(a,-1):Object(u.c)(n,-1),a=Object(m.internal_inline_style)({color:c}),Object.assign(this.__state,{anonymousState__temp:b,anonymousState__temp2:f,anonymousState__temp3:i,anonymousState__temp4:a,title:t}),this.__state}},{key:"$AF0",value:function(t){}}]),c=a=b,a.$$events=["$AF0"],a.$$componentPath="pages/new_member/premium-member/_premium-member/title_bar/index",e=c,Component(o(0).default.createComponent(e))}},[[3393,0,1,2,3]]]); 
 			}); 	require("pages/new_member/premium-member/_premium-member/title_bar/index.js");
 		__wxRoute = 'pages/new_member/student_member/_student_member/AuthReactModel/AuthReactModel';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/student_member/_student_member/AuthReactModel/AuthReactModel.js';	define("pages/new_member/student_member/_student_member/AuthReactModel/AuthReactModel.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[726],{1180:function(t,e,n){t.exports=n.p+"pages/new_member/student_member/_student_member/AuthReactModel/AuthReactModel.wxml"},3022:function(t,e,n){n(1180)},3023:function(t,e,n){},3501:function(t,e,n){n.r(e),n(3022),e=n(1);var o,a=n.n(e),s=(e=n(5),n.n(e)),i=(e=n(6),e=n.n(e),n(3)),c=n.n(i),r=(i=n(9),n.n(i)),u=(i=n(7),i=n.n(i),n(0)),p=n.n(u),_=n(11),m=n(22),l=n(13),d=(n(3023),n(19)),h=["","去喝一杯","","","去认证"];function $(){var t,e;s()(this,$);for(var n=arguments.length,o=Array(n),a=0;a<n;a++)o[a]=arguments[a];return(e=t=c()(this,(t=$.__proto__||Object.getPrototypeOf($)).call.apply(t,[this].concat(o)))).$usedState=["anonymousState__temp","anonymousState__temp2","$compid__2302","$compid__2303","isPackShow","btnTxt","status","isOpenAuthReactModel","toggleModel","couponRemainderTime","countDownTime"],t.customComponents=["HtModal","Countdownbox"],c()(t,e)}o=p.a.Component,i()($,o),e()($,[{key:"_constructor",value:function(t){r()($.prototype.__proto__||Object.getPrototypeOf($.prototype),"_constructor",this).call(this,t),this.$$refs=new p.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.$prefix,e=Object(u.genCompid)(t+"$compid__2302"),n=(e=a()(e,2))[0],o=(e=e[1],t=Object(u.genCompid)(t+"$compid__2303"),(t=a()(t,2))[0]),s=(t=t[1],(b=this.__props).isOpenAuthReactModel),i=b.toggleModel,c=b.status,r=b.couponRemainderTime,$=b.countDownTime,b=b.isPackShow,f=(Object(u.useEffect)((function(){s&&l.a.postUserBase({type:"show",eventId:"8.200.1.12"})}),[s]),function(){1===c?(l.a.postUserBase({type:"click",eventId:"8.200.1.12"}),p.a.switchTab({url:m.a.index})):p.a.navigateTo({url:m.a.studentMember}),i(!1)}),A=(this.$AF0=function(){return i(!1)},this.$AF1=function(t){t.preventDefault(),t.stopPropagation()},this.$AF2=f,b?{fontSize:Object(d.j)(20)+"px",color:"#588DB0"}:null),g=(this.$AF3=function(){return i(!1)},""+Object(_.c)("/img/new_member/student_member/new_banner02/close3.png",-1));return this.$AF4=f,u.propsManager.set({visible:s,backgroundColor:"rgba(0,0,0,0.7)"},e,n),b&&u.propsManager.set({start:!0,style:A,cancelCountdown:r,requestTime:$},t,o),Object.assign(this.__state,{anonymousState__temp:A,anonymousState__temp2:g,$compid__2302:e,$compid__2303:t,isPackShow:b,btnTxt:h,status:c}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){t.stopPropagation()}},{key:"$AF2",value:function(t){}},{key:"$AF3",value:function(t){}},{key:"$AF4",value:function(t){}}]),o=i=$,i.$$events=["$AF0","$AF1","$AF2","$AF3","$AF4"],i.$$componentPath="pages/new_member/student_member/_student_member/AuthReactModel/AuthReactModel",e=o,Component(n(0).default.createComponent(e))}},[[3501,0,1,2,3]]]); 
 			}); 	require("pages/new_member/student_member/_student_member/AuthReactModel/AuthReactModel.js");
 		__wxRoute = 'pages/new_member/student_member/_student_member/Countdownbox/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/student_member/_student_member/Countdownbox/index.js';	define("pages/new_member/student_member/_student_member/Countdownbox/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[727],{1159:function(t,e,n){t.exports=n.p+"pages/new_member/student_member/_student_member/Countdownbox/index.wxml"},2981:function(t,e,n){n(1159)},2982:function(t,e,n){},3710:function(t,e,n){n.r(e),n(2981),e=n(1);var o,r=n.n(e),s=(e=n(5),n.n(e)),u=(e=n(6),e=n.n(e),n(3)),a=n.n(u),c=(u=n(9),n.n(u)),i=(u=n(7),u=n.n(u),n(0)),m=n.n(i),_=n(55);function p(){var t,e;s()(this,p);for(var n=arguments.length,o=Array(n),r=0;r<n;r++)o[r]=arguments[r];return(e=t=a()(this,(t=p.__proto__||Object.getPrototypeOf(p)).call.apply(t,[this].concat(o)))).$usedState=["anonymousState__temp","start","countdownTime"],t.customComponents=[],a()(t,e)}n(2982),o=m.a.Component,u()(p,o),e()(p,[{key:"_constructor",value:function(t){c()(p.prototype.__proto__||Object.getPrototypeOf(p.prototype),"_constructor",this).call(this,t),this.$$refs=new m.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=void 0!==(u=(s=this.__props||{}).start)&&u,e=void 0===(u=s.cancelCountdown)?0:u,n=void 0===(u=s.requestTime)?0:u,o=s.againReCurrentOrder,s=void 0===(u=s.style)?{}:u,u=Object(i.useState)(""),a=(u=r()(u,2))[0],c=u[1],m=Object(i.useRef)();return Object(i.useEffect)((function(){var r;if(t)return r=n,m.current=setInterval((function(){r+=1e3;var t=Object(_.b)(n,r,1e3*Number(e),!0,!0);c(t),"00   00   00"!==t&&0!==Number(e)||(o&&o(),clearTimeout(m.current))}),1e3),function(){clearTimeout(m.current)};clearTimeout(m.current)}),[t,e,n,o]),Object(i.useEffect)((function(){var r;t&&"00   00   00"!==a&&0<e&&n||(r=setTimeout((function(){o&&o(),clearTimeout(m.current),clearTimeout(r)}),100))}),[e,a,t,n,o]),u=Object(i.internal_inline_style)(s),Object.assign(this.__state,{anonymousState__temp:u,start:t,countdownTime:a}),this.__state}}]),o=u=p,u.$$events=[],u.$$componentPath="pages/new_member/student_member/_student_member/Countdownbox/index",e=o,m.a.memo(e),Component(n(0).default.createComponent(e))}},[[3710,0,1,2,3]]]); 
 			}); 	require("pages/new_member/student_member/_student_member/Countdownbox/index.js");
 		__wxRoute = 'pages/new_member/student_member/_student_member/CouponLimitModal/CouponLimitModal';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/student_member/_student_member/CouponLimitModal/CouponLimitModal.js';	define("pages/new_member/student_member/_student_member/CouponLimitModal/CouponLimitModal.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[728],{1160:function(t,o,e){t.exports=e.p+"pages/new_member/student_member/_student_member/CouponLimitModal/CouponLimitModal.wxml"},2983:function(t,o,e){e(1160)},2984:function(t,o,e){},3709:function(t,o,e){e.r(o),e(2983),o=e(1);var n=e.n(o),i=(o=e(5),e.n(o)),r=(o=e(6),o=e.n(o),e(3)),p=e.n(r),s=(r=e(9),e.n(r)),a=(r=e(7),r=e.n(r),e(0)),u=e.n(a),m=e(28);function _(){var t,o;i()(this,_);for(var e=arguments.length,n=Array(e),r=0;r<e;r++)n[r]=arguments[r];return(o=t=p()(this,(t=_.__proto__||Object.getPrototypeOf(_)).call.apply(t,[this].concat(n)))).$usedState=["$compid__2315","couponLimitString","isOpenCouponLimitModal","toggleModal"],t.customComponents=["HtModal"],p()(t,o)}e(2984),m=u.a.Component,r()(_,m),o()(_,[{key:"_constructor",value:function(t){s()(_.prototype.__proto__||Object.getPrototypeOf(_.prototype),"_constructor",this).call(this,t),this.$$refs=new u.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.$prefix,o=(t=Object(a.genCompid)(t+"$compid__2315"),(t=n()(t,2))[0]),e=(t=t[1],(r=this.__props).isOpenCouponLimitModal),i=r.toggleModal,r=void 0===(r=r.couponLimitString)?"":r;return this.$AF0=function(){return i(!1)},a.propsManager.set({visible:e,backgroundColor:"rgba(0,0,0,0.7)"},t,o),Object.assign(this.__state,{$compid__2315:t,couponLimitString:r}),this.__state}},{key:"$AF0",value:function(t){}}]),m=r=_,r.$$events=["$AF0"],r.$$componentPath="pages/new_member/student_member/_student_member/CouponLimitModal/CouponLimitModal",o=m,Component(e(0).default.createComponent(o))}},[[3709,0,1,2,3]]]); 
 			}); 	require("pages/new_member/student_member/_student_member/CouponLimitModal/CouponLimitModal.js");
 		__wxRoute = 'pages/new_member/student_member/_student_member/MainBox/MainBox';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/student_member/_student_member/MainBox/MainBox.js';	define("pages/new_member/student_member/_student_member/MainBox/MainBox.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[729],{1158:function(t,n,e){t.exports=e.p+"pages/new_member/student_member/_student_member/MainBox/MainBox.wxml"},2979:function(t,n,e){e(1158)},2980:function(t,n,e){},3714:function(t,n,e){e.r(n),e(2979),n=e(5);var o,i=e.n(n),a=(n=e(6),n=e.n(n),e(3)),l=e.n(a),u=(a=e(9),e.n(a)),r=(a=e(7),a=e.n(a),e(0)),s=e.n(r),_=e(11);function p(){var t,n;i()(this,p);for(var e=arguments.length,o=Array(e),a=0;a<e;a++)o[a]=arguments[a];return(n=t=l()(this,(t=p.__proto__||Object.getPrototypeOf(p)).call.apply(t,[this].concat(o)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","loopArray763","tip","button","btnIcon","studentPackList","leftHeadTxt","couponStatus","label","title"],t.$AF1Map={},t.customComponents=[],l()(t,n)}e(2980),o=s.a.Component,a()(p,o),n()(p,[{key:"_constructor",value:function(t){u()(p.prototype.__proto__||Object.getPrototypeOf(p.prototype),"_constructor",this).call(this,t),this.$$refs=new s.a.RefsArray}},{key:"_createData",value:function(){var t=this,n=void 0===(n=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},g=this.__props).title)?"":n,e=void 0===(e=g.tip)?"":e,o=void 0===(o=g.btnIconStyle)?null:o,i=void 0===(i=g.button)?"":i,a=void 0===(l=g.buttonFun)?function(){}:l,l=void 0===(l=g.btnIcon)?"":l,u=void 0===(c=g.studentPackList)?[]:c,s=void 0===(c=g.label)?"":c,p=void 0===(c=g.labelStyle)?{}:c,c=void 0===(c=g.buttonStyle)?{}:c,m=void 0===(y=g.contentStyle)?{}:y,b=void 0===(y=g.contentClkFun)?function(){}:y,y=void 0===(y=g.boxStyle)?{}:y,$=void 0===($=g.leftHeadTxt)?"":$,d=void 0===(d=g.couponStatus)?0:d,g=g.marginTopNumber,h=(y=Object(r.internal_inline_style)(0<Object.keys(y).length?y:{}),g=Object(r.internal_inline_style)({marginTop:null!=g?g+"px":"30px"}),this.$AF0=function(){a&&a()},c=i?Object(r.internal_inline_style)(c||{}):null,o=l?Object(r.internal_inline_style)(0<Object.keys(o).length?o:{}):null,u.length?u.map((function(n,e){n={$original:Object(r.internal_get_original)(n)};var o=u.length?Object(r.internal_inline_style)(0<Object.keys(m).length?m:{}):null,i="bgaaz"+e;return t.$AF1Map[i]=function(){return n.$original.stuCouponPackUrl&&function(t){b&&b(t)}(n.$original.stuCouponPackUrl)},{$LS__temp6:o,_$indexKey:i,$LS__temp8:u.length?n.$original.stuCouponPackUrl+"_"+e:null,$LS__temp10:n.$original.stuCouponPack&&n.$original.stuCouponPackPic?Object(_.c)(n.$original.stuCouponPackPic,-1):null,$LS__temp12:s?Object(r.internal_inline_style)(0<Object.keys(p).length?p:{}):null,$original:n.$original}})):[]);return Object.assign(this.__state,{anonymousState__temp:y,anonymousState__temp2:g,anonymousState__temp3:c,anonymousState__temp4:o,loopArray763:h,tip:e,button:i,btnIcon:l,studentPackList:u,leftHeadTxt:$,couponStatus:d,label:s,title:n}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){for(var n,e=arguments.length,o=Array(1<e?e-1:0),i=1;i<e;i++)o[i-1]=arguments[i];return this.$AF1Map[t]&&(n=this.$AF1Map)[t].apply(n,o)}}]),o=a=p,a.$$events=["$AF0","$AF1"],a.$$componentPath="pages/new_member/student_member/_student_member/MainBox/MainBox",n=o,Component(e(0).default.createComponent(n))}},[[3714,0,1,2,3]]]); 
 			}); 	require("pages/new_member/student_member/_student_member/MainBox/MainBox.js");
 		__wxRoute = 'pages/new_member/student_member/student_fission/_student_fission/AlertModal/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/student_member/student_fission/_student_fission/AlertModal/index.js';	define("pages/new_member/student_member/student_fission/_student_fission/AlertModal/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[733],{1186:function(t,e,o){t.exports=o.p+"pages/new_member/student_member/student_fission/_student_fission/AlertModal/index.wxml"},3034:function(t,e,o){o(1186)},3035:function(t,e,o){},3461:function(t,e,o){o.r(e),o(3034),e=o(1);var n=o.n(e),s=(e=o(5),o.n(e)),r=(e=o(6),e=o.n(e),o(3)),i=o.n(r),a=(r=o(9),o.n(r)),p=(r=o(7),r=o.n(r),o(0)),c=o.n(p),u=o(4),_=o(133),l=(o(3035),u.c.routes);function d(){var t,e;s()(this,d);for(var o=arguments.length,n=Array(o),r=0;r<o;r++)n[r]=arguments[r];return(e=t=i()(this,(t=d.__proto__||Object.getPrototypeOf(d)).call.apply(t,[this].concat(n)))).$usedState=["$compid__2300","oneBtn","alertTxt","type","showAlertModal","toggleModal","buttonFun","__fn_onClick"],t.customComponents=["HtModal"],i()(t,e)}u=c.a.Component,r()(d,u),e()(d,[{key:"_constructor",value:function(t){a()(d.prototype.__proto__||Object.getPrototypeOf(d.prototype),"_constructor",this).call(this,t),this.$$refs=new c.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t,e=this.$prefix,o=(e=Object(p.genCompid)(e+"$compid__2300"),(e=n()(e,2))[0]),s=(e=e[1],void 0!==(s=(a=this.__props).showAlertModal)&&s),r=void 0===(r=a.type)?0:r,i=void 0===(t=a.toggleModal)?function(){}:t,a=void 0!==(t=a.oneBtn)&&t;return this.$AF0=function(){c.a.switchTab({url:l.home}),i(!1)},p.propsManager.set({visible:s,backgroundColor:"rgba(0, 0, 0, 0.5)"},e,o),Object.assign(this.__state,{$compid__2300:e,oneBtn:a,alertTxt:_.d,type:r}),this.__state}},{key:"$AF0",value:function(t){}},{key:"funPrivatebfjcz",value:function(){return this.props.buttonFun.apply(void 0,Array.prototype.slice.call(arguments,1))}}]),u=r=d,r.$$events=["$AF0","funPrivatebfjcz"],r.$$componentPath="pages/new_member/student_member/student_fission/_student_fission/AlertModal/index",e=u,Component(o(0).default.createComponent(e))}},[[3461,0,1,2,4,3]]]); 
 			}); 	require("pages/new_member/student_member/student_fission/_student_fission/AlertModal/index.js");
 		__wxRoute = 'pages/new_member/student_member/student_fission/_student_fission/AssistCom/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/student_member/student_fission/_student_fission/AssistCom/index.js';	define("pages/new_member/student_member/student_fission/_student_fission/AssistCom/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[734],{1183:function(t,e,n){t.exports=n.p+"pages/new_member/student_member/student_fission/_student_fission/AssistCom/index.wxml"},3028:function(t,e,n){n(1183)},3029:function(t,e,n){},3464:function(t,e,n){n.r(e),n(3028),e=n(5);var s=n.n(e),i=(e=n(6),e=n.n(e),n(3)),o=n.n(i),r=(i=n(9),n.n(i)),a=(i=n(7),i=n.n(i),n(0)),p=n.n(a),c=n(20),_=n(4),u=(n(3029),n(11)),m=n(13),l=_.c.routes;function d(){var t,e;s()(this,d);for(var n=arguments.length,i=Array(n),r=0;r<n;r++)i[r]=arguments[r];return(e=t=o()(this,(t=d.__proto__||Object.getPrototypeOf(d)).call.apply(t,[this].concat(i)))).$usedState=["anonymousState__temp","loopArray756","assistList"],t.customComponents=[],o()(t,e)}_=p.a.Component,i()(d,_),e()(d,[{key:"_constructor",value:function(t){r()(d.prototype.__proto__||Object.getPrototypeOf(d.prototype),"_constructor",this).call(this,t),this.$$refs=new p.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.__props.assistList,e=(this.$AF0=function(){m.a.postUserBase({type:"click",eventId:"8.202.2.6"}),p.a.navigateTo({url:l.coupon})},""+Object(u.c)("/img/new_member/student_fission/v3/student-fission-arrow-right.png",-1)),n=t&&0<t.length?t.map((function(e,n){var s,i=(s=(e={$original:Object(a.internal_get_original)(e)}).$original).identityAvatar,o=s.identityNickName,r=s.assistTime;return{identityAvatar:void 0===i?"":i,identityNickName:void 0===o?"":o,assistTime:void 0===r?"":r,description:void 0===(s=s.description)?"":s,$LS__temp3:t&&0<t.length?"assist-"+n:null,$original:e.$original}})):[];return Object.assign(this.__state,{anonymousState__temp:e,loopArray756:n,assistList:t}),this.__state}},{key:"$AF0",value:function(t){}}]),_=i=d,i.$$events=["$AF0"],i.$$componentPath="pages/new_member/student_member/student_fission/_student_fission/AssistCom/index",e=_,Object(c.inject)("user")(Object(c.observer)(e)),Component(n(0).default.createComponent(e))}},[[3464,0,1,2,3]]]); 
 			}); 	require("pages/new_member/student_member/student_fission/_student_fission/AssistCom/index.js");
 		__wxRoute = 'pages/new_member/student_member/student_fission/_student_fission/ClientStudent/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/student_member/student_fission/_student_fission/ClientStudent/index.js';	define("pages/new_member/student_member/student_fission/_student_fission/ClientStudent/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[735],{1184:function(t,e,n){t.exports=n.p+"pages/new_member/student_member/student_fission/_student_fission/ClientStudent/index.wxml"},3030:function(t,e,n){n(1184)},3031:function(t,e,n){},3463:function(t,e,n){n.r(e),n(3030),e=n(2);var i=n.n(e),o=(e=n(8),n.n(e)),s=(e=n(1),n.n(e)),r=(e=n(5),n.n(e)),a=(e=n(6),e=n.n(e),n(3)),c=n.n(a),u=(a=n(9),n.n(a)),l=(a=n(7),a=n.n(a),n(0)),f=n.n(l),p=n(20),d=n(4),v=n(14),g=n(13),m=n(11),_=n(90),b=n(47),y=n(224),h=(n(3031),d.c.routes),$=Object(_.e)();function w(){var t,e;r()(this,w);for(var n=arguments.length,i=Array(n),o=0;o<n;o++)i[o]=arguments[o];return(e=t=c()(this,(t=w.__proto__||Object.getPrototypeOf(w)).call.apply(t,[this].concat(i)))).config={titlePenetrate:"YES",navigationStyle:"custom",transparentTitle:"always",disableScroll:!0,allowsBounceVertical:"NO",usingComponents:{"student-verify":"plugin://studentVerify/verify"}},t.$usedState=["anonymousState__temp3","loopArray755","ClientBgAry","isVR","inviterAvatar","is_guest","isShowWxStdVerify","nickName","bubbleTxt","btnTxt","ClientBgImgList","inviterNickName","clickClientBtn","ClientBgLitImgList","inviteeIdentityStatus","rateLimitFlag"],t.customComponents=[],c()(t,e)}d=f.a.Component,a()(w,d),e()(w,[{key:"_constructor",value:function(t){u()(w.prototype.__proto__||Object.getPrototypeOf(w.prototype),"_constructor",this).call(this,t),this.$$refs=new f.a.RefsArray}},{key:"_createData",value:function(){var t,e=this,n=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},k=this.__props).ClientBgImgList,r=void 0===(r=k.inviterAvatar)?"":r,a=void 0===(p=k.inviterNickName)?"":p,c=void 0!==(p=k.is_guest)&&p,u=void 0===(p=k.clickClientBtn)?function(){}:p,p=void 0===(p=k.btnTxt)?"":p,d=void 0===(d=k.bubbleTxt)?"":d,_=k.ClientBgLitImgList,w=void 0===(F=k.inviteeIdentityStatus)?0:F,A=void 0!==(F=k.rateLimitFlag)&&F,O=$?void 0===n?[]:n:void 0===_?[]:_,k=Object(l.useState)(!1),S=(F=s()(k,2))[0],j=F[1],C=Object(l.useRef)(""),x=(Object(l.useEffect)((function(){g.a.postUserBase({type:"show",eventId:"8.202.3.1"})}),[]),Object(l.useEffect)((function(){!S&&C.current&&Object(y.a)(C.current||"",(function(){C.current="",f.a.navigateTo({url:h.studentMember})}))}),[S]),t=o()(i.a.mark((function t(){var n,o,s;return i.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=v.a.setUser,t.next=3,Object(b.y)();case 3:(s=t.sent)&&(o=(s=s||{}).code,s=void 0===(s=s.data)?{}:s,0===(o=void 0===o?-1:o))&&n(s);case 5:case"end":return t.stop()}}),t,e)}))),function(){return t.apply(this,arguments)}),F=(n=function(){c?(v.a.checkLoginPipeline({triggerPath:h.studentMemberFission,loginCallBack:function(){u&&u(),x()}}),g.a.postUserBase({type:"click",eventId:"8.202.3.2"})):([0,2,4].includes(w)&&!A?Object(y.c)(!1).then((function(t){j(!0)})):f.a.navigateTo({url:h.studentMember}),g.a.postUserBase({type:"click",eventId:"8.202.3.3"}))},_=Object(l.useMemo)((function(){return 9<a.length?a.slice(0,9)+"...":a}),[a]),k=function(t){(t=void 0===(t=t.currentTarget.wx_studentcheck_code)?"":t)&&(Object(y.b)(t,!1,(function(){f.a.navigateTo({url:h.studentMember})})),function(t){C.current=t}(t))},function(t){j(!1)}),B=c?null:""+Object(m.c)("/img/new_member/student_fission/float-arrow-down.png",-1);return this.$AF0=n,this.$AF1=k,this.$AF2=F,this.$AF3=function(t){j(!1)},n=O&&0<O.length?O.map((function(t,e){return t={$original:Object(l.internal_get_original)(t)},{$LS__temp2:O&&0<O.length?"client-fission-img-"+e:null,$original:t.$original}})):[],Object.assign(this.__state,{anonymousState__temp3:B,loopArray755:n,ClientBgAry:O,isVR:$,inviterAvatar:r,is_guest:c,isShowWxStdVerify:S,nickName:_,bubbleTxt:d,btnTxt:p}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){}},{key:"$AF2",value:function(t){}},{key:"$AF3",value:function(t){}}]),a=_=w,_.$$events=["$AF0","$AF1","$AF2","$AF3"],_.$$componentPath="pages/new_member/student_member/student_fission/_student_fission/ClientStudent/index",(d=a).config={titlePenetrate:"YES",navigationStyle:"custom",transparentTitle:"always",disableScroll:!0,allowsBounceVertical:"NO",usingComponents:{"student-verify":"plugin://studentVerify/verify"}},Object(p.inject)("user")(Object(p.observer)(d)),Component(n(0).default.createComponent(d))}},[[3463,0,1,2,4,3]]]); 
 			}); 	require("pages/new_member/student_member/student_fission/_student_fission/ClientStudent/index.js");
 		__wxRoute = 'pages/new_member/student_member/student_fission/_student_fission/HostStudent/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/student_member/student_fission/_student_fission/HostStudent/index.js';	define("pages/new_member/student_member/student_fission/_student_fission/HostStudent/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[736],{1182:function(t,e,n){t.exports=n.p+"pages/new_member/student_member/student_fission/_student_fission/HostStudent/index.wxml"},3026:function(t,e,n){n(1182)},3027:function(t,e,n){},3474:function(t,e,n){n.r(e),n(3026),e=n(1);var s=n.n(e),i=(e=n(5),n.n(e)),o=(e=n(6),e=n.n(e),n(3)),a=n.n(o),c=(o=n(9),n.n(o)),u=(o=n(7),o=n.n(o),n(0)),r=n.n(u),m=n(20),_=n(4),p=n(11),l=n(14),f=n(29),b=n(13),g=n(44),d=(n(3027),_.c.routes);function S(){var t,e;i()(this,S);for(var n=arguments.length,s=Array(n),o=0;o<n;o++)s[o]=arguments[o];return(e=t=a()(this,(t=S.__proto__||Object.getPrototypeOf(S)).call.apply(t,[this].concat(s)))).config={titlePenetrate:"YES",navigationStyle:"custom",transparentTitle:"always",disableScroll:!0,allowsBounceVertical:"NO"},t.$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","anonymousState__temp5","anonymousState__temp6","$compid__2304","inviterBenefitPic","isActivityEnd","isSub","isBtnDisable","isLimit","inviterIdentityUnSuccess","assistList","txtConfig","btnTxt","clickHostShareBtn","is_guest","inviteTime","pageIsShow","loginCallback"],t.customComponents=["AssistCom"],a()(t,e)}_=r.a.Component,o()(S,_),e()(S,[{key:"_constructor",value:function(t){c()(S.prototype.__proto__||Object.getPrototypeOf(S.prototype),"_constructor",this).call(this,t),this.$$refs=new r.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.$prefix,e=(t=Object(u.genCompid)(t+"$compid__2304"),(t=s()(t,2))[0]),n=(t=t[1],(h=this.__props).clickHostShareBtn),i=h.assistList,o=h.isLimit,a=h.is_guest,c=h.isActivityEnd,m=h.inviterIdentityUnSuccess,_=h.inviteTime,S=h.pageIsShow,y=h.inviterBenefitPic,v=h.loginCallback,h=Object(u.useState)(!1),w=(h=s()(h,2))[0],O=h[1],$=(h=Object(u.useState)("0px"),(h=s()(h,2))[1]),k=(h=["每邀请1位「新同学」完成学生认证\n 即可获得1张喜茶券，多邀多得","恭喜完成！\n获得了全部"+_+"张专享礼券！"],["邀请好友开通学子卡","已达到活动上限","身份失效 暂停邀请","本次活动已结束"][_=c?3:o?1:m?2:0]),j=c||o||m,A=(Object(u.useEffect)((function(){return A(),f.a.on("setStdFissionHostSubStatus",(function(t){O(t)})),function(){f.a.off("setStdFissionHostSubStatus")}}),[]),Object(u.useEffect)((function(){S&&b.a.postUserBase({type:"show",eventId:"8.202.2.1"})}),[S]),function(){$((g.b.systemInfo.statusBarHeight||0)+44+"px")}),B=function(){a?l.a.checkLoginPipeline({triggerPath:d.studentMemberFission,loginCallBack:function(){v&&v()}}):n&&n()},x=function(){w||l.a.checkLoginPipeline({triggerPath:d.studentMemberFission,loginCallBack:function(){b.a.postUserBase({type:"click",eventId:"8.202.2.8"}),f.a.emit("studentMemberSubscribe","")}})},C=function(){b.a.postUserBase({type:"click",eventId:"8.202.2.7"}),r.a.navigateTo({url:d.studentMember})},F=""+Object(p.c)("/img/new_member/student_fission/v5/host-font-logo.png?v=1",-1),P=(_=""+Object(p.c)("/img/new_member/student_fission/v5/invite-bg-"+(1==_?0:_)+".png",-1),this.$AF0=x,x=!w&&c?Object(p.c)("img/new_member/student_fission/v3/student-subscribe-alert-icon.png"):null,""+Object(p.c)("/img/new_member/student_fission/v5/host-font-guide.png",-1));return this.$AF1=B,this.$AF2=C,B=c||o||!m?null:""+Object(p.c)("/img/new_member/student_fission/unsuccess-link-arrow.png",-1),C=Object(p.c)("/img/new_member/student_fission/v5/rule-explain.png?v=3"),i&&0<i.length&&u.propsManager.set({assistList:i},t,e),Object.assign(this.__state,{anonymousState__temp:F,anonymousState__temp2:_,anonymousState__temp3:x,anonymousState__temp4:P,anonymousState__temp5:B,anonymousState__temp6:C,$compid__2304:t,inviterBenefitPic:y,isActivityEnd:c,isSub:w,isBtnDisable:j,isLimit:o,inviterIdentityUnSuccess:m,assistList:i,txtConfig:h,btnTxt:k}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){}},{key:"$AF2",value:function(t){}}]),_=o=S,o.$$events=["$AF0","$AF1","$AF2"],o.$$componentPath="pages/new_member/student_member/student_fission/_student_fission/HostStudent/index",(e=_).config={titlePenetrate:"YES",navigationStyle:"custom",transparentTitle:"always",disableScroll:!0,allowsBounceVertical:"NO"},Object(m.inject)("user")(Object(m.observer)(e)),Component(n(0).default.createComponent(e))}},[[3474,0,1,2,3]]]); 
 			}); 	require("pages/new_member/student_member/student_fission/_student_fission/HostStudent/index.js");
 		__wxRoute = 'pages/new_member/student_member/student_fission/_student_fission/ShareModal/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/student_member/student_fission/_student_fission/ShareModal/index.js';	define("pages/new_member/student_member/student_fission/_student_fission/ShareModal/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[737],{1185:function(t,e,n){t.exports=n.p+"pages/new_member/student_member/student_fission/_student_fission/ShareModal/index.wxml"},3032:function(t,e,n){n(1185)},3033:function(t,e,n){},3462:function(t,e,n){n.r(e),n(3032),e=n(2);var s,o=n.n(e),r=(e=n(8),n.n(e)),i=(e=n(1),n.n(e)),a=(e=n(5),n.n(e)),c=(e=n(6),e=n.n(e),n(3)),u=n.n(c),p=(c=n(9),n.n(c)),_=(c=n(7),c=n.n(c),n(0)),f=n.n(_),l=n(20),m=n(12),h=n(11),b=n(29),d=n(13),$=n(82),v=n(44);function y(){var t,e;a()(this,y);for(var n=arguments.length,s=Array(n),o=0;o<n;o++)s[o]=arguments[o];return(e=t=u()(this,(t=y.__proto__||Object.getPrototypeOf(y)).call.apply(t,[this].concat(s)))).$usedState=["anonymousState__temp","$compid__2301","isXR","postUrl"],t.customComponents=["HtModal"],u()(t,e)}n(3033),s=f.a.Component,c()(y,s),e()(y,[{key:"_constructor",value:function(t){p()(y.prototype.__proto__||Object.getPrototypeOf(y.prototype),"_constructor",this).call(this,t),this.$$refs=new f.a.RefsArray}},{key:"_createData",value:function(){var t,e=this,n=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),s=(n=Object(_.genCompid)(n+"$compid__2301"),(n=i()(n,2))[0]),a=(n=n[1],void 0!==(a=(f=this.__props).visible)&&a),c=f.onClose,u=void 0===(f=f.postUrl)?"":f,p=Object(_.useRef)(""),f=(Object(_.useEffect)((function(){p.current=""}),[u]),function(){c&&c(),b.a.emit("studentMemberSubscribe","")}),l=(t=r()(o.a.mark((function t(n){return o.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,Object(h.e)(n);case 2:m.a.showToast(t.sent?{title:"已保存到相册"}:{title:"请点击右上角【...】-【设置】中打开相册权限"}),d.a.postUserBase({type:"click",eventId:"8.202.2.3"});case 5:case"end":return t.stop()}}),t,e)}))),function(e){return t.apply(this,arguments)}),y=Object($.c)((function(){var t;p.current?l(p.current):wx.downloadFile({url:u,success:(t=r()(o.a.mark((function t(n){return o.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:p.current=n.tempFilePath||"",l(p.current);case 2:case"end":return t.stop()}}),t,e)}))),function(e){return t.apply(this,arguments)})})}),300),w=v.b.hasSafeArea,A=(this.$AF0=f,this.$AF1=function(t){t.stopPropagation()},Object(h.c)("img/new_member/student_fission/share-close.png"));return this.$AF2=f,this.$AF3=y,_.propsManager.set({visible:a,backgroundColor:"rgba(0, 0, 0, 0.6)"},n,s),Object.assign(this.__state,{anonymousState__temp:A,$compid__2301:n,isXR:w,postUrl:u}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){t.stopPropagation()}},{key:"$AF2",value:function(t){}},{key:"$AF3",value:function(t){}}]),s=c=y,c.$$events=["$AF0","$AF1","$AF2","$AF3"],c.$$componentPath="pages/new_member/student_member/student_fission/_student_fission/ShareModal/index",e=s,Object(l.inject)("user")(Object(l.observer)(e)),Component(n(0).default.createComponent(e))}},[[3462,0,1,2,3]]]); 
 			}); 	require("pages/new_member/student_member/student_fission/_student_fission/ShareModal/index.js");
 		__wxRoute = 'pages/new_member/subscribe_modal/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/subscribe_modal/index.js';	define("pages/new_member/subscribe_modal/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[739],{1181:function(e,t,n){e.exports=n.p+"pages/new_member/subscribe_modal/index.wxml"},3024:function(e,t,n){n(1181)},3025:function(e,t,n){},3491:function(e,t,n){n.r(t),n(3024),t=n(2);var c=n.n(t),s=(t=n(8),n.n(t)),r=(t=n(1),n.n(t)),o=(t=n(5),n.n(t)),i=(t=n(6),t=n.n(t),n(3)),u=n.n(i),a=(i=n(9),n.n(i)),f=(i=n(7),i=n.n(i),n(0)),p=n.n(f),b=n(20),l=n(14),m=(n(12),n(4)),_=n(44),h=n(73),d=n(52),j=n(29),v=(n(3025),m.c.hosts.cdn);function O(){var e,t;o()(this,O);for(var n=arguments.length,c=Array(n),s=0;s<n;s++)c[s]=arguments[s];return(t=e=u()(this,(e=O.__proto__||Object.getPrototypeOf(O)).call.apply(e,[this].concat(c)))).config={usingComponents:{}},e.$usedState=["anonymousState__temp","anonymousState__temp2","$compid__2297","cdn","desc","imgSrc","SystemInstance","title","btnTxt"],e.customComponents=["HtModal"],u()(e,t)}m=p.a.Component,i()(O,m),t()(O,[{key:"_constructor",value:function(e){a()(O.prototype.__proto__||Object.getPrototypeOf(O.prototype),"_constructor",this).call(this,e),this.$$refs=new p.a.RefsArray}},{key:"_createData",value:function(){var e,t,n,o=this,i=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),u=(i=Object(f.genCompid)(i+"$compid__2297"),(i=r()(i,2))[0]),a=(i=i[1],(T=this.__props).sceneValue),b=void 0===(b=T.title)?"":b,m=void 0===(m=T.desc)?"":m,O=void 0===(O=T.imgSrc)?"":O,y=void 0===(y=T.btnTxt)?"去开启提醒":y,g=void 0===(A=T.isCountLimit)||A,x=T.onClose,S=T.onSuccess,w=T.onComplete,$=T.onCheckTemplateIdsLength,k=T.onCanAlwaysSubscribe,A=T.style,C=T.visible,F=T.successToast,E=void 0===(T=T.eventName)?"studentMemberSubscribe":T,T=Object(f.useState)([]),I=(T=r()(T,2))[0],M=T[1],R=(T=Object(f.useState)(!1),(T=r()(T,2))[0]),L=T[1],P=(T=Object(f.useState)(!1),(T=r()(T,2))[0]),J=T[1],q=Object(f.useState)(),B=Object(f.useRef)([]),D=Object(f.useRef)([]),H=Object(f.useRef)(!1),N=l.a.userInfo.is_guest,V=(Object(f.useEffect)((function(){return j.a.on(E,(function(){return K(),!1})),function(){j.a.off(E)}}),[]),Object(f.useEffect)((function(){q.current=a,z()}),[a]),Object(f.useEffect)((function(){g||z()}),[N]),Object(f.useEffect)((function(){J(C)}),[C]),Object(f.useEffect)((function(){$&&$(I.length)}),[I.length]),Object(f.useEffect)((function(){k&&k({isAlways:R,len:B.current.length,canSubscribe:R&&0<B.current.length})}),[R]),e=s()(c.a.mark((function e(){var t;return c.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Object(d.a)(q.current);case 2:return M(t=(t=e.sent).subscribeList),B.current=t,e.abrupt("return",t);case 7:case"end":return e.stop()}}),e,o)}))),function(){return e.apply(this,arguments)}),z=(t=s()(c.a.mark((function e(){return c.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(g){e.next=14;break}return e.next=4,Object(d.d)(q.current);case 4:if(e.t0=e.sent,e.t0){e.next=7;break}e.t0=[];case 7:if(D.current=e.t0,D.current.length<=0&&!N)return e.next=11,Object(d.b)(q.current);e.next=12;break;case 11:D.current=e.sent;case 12:e.next=17;break;case 14:return e.next=16,V();case 16:e.sent;case 17:wx.getSetting({withSubscriptions:!0,success:function(e){e=void 0===(e=e.subscriptionsSetting.itemSettings)?{}:e;var t=Object.keys(e||{})||[];e=Object.values(e||{})||[],L(0<t.length),H.current=e.every((function(e){return"reject"===e}))}});case 18:case"end":return e.stop()}}),e,o)}))),function(){return t.apply(this,arguments)}),G=function(){x&&x()},K=(n=s()(c.a.mark((function e(){return c.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:Object(d.f)(q.current,{type:"complete",func:function(e){var t,n,c=B.current.filter((function(t){return"accept"===e[t]}));g||(c=[],t=Object.values(e),n=Object.keys(e),t.forEach((function(e,t){"accept"===e&&c.push(n[t])}))),0<c.length&&(Object(h.d)({templateId:c}),Boolean(F)&&p.a.showToast({title:F,icon:"none"}),S)&&S(),G(),w&&w(),g&&V()}},B.current),J(!1);case 2:case"end":return e.stop()}}),e,o)}))),function(){return n.apply(this,arguments)});return A=void 0===(A=(T=A||{}).modal)?{}:A,T=void 0===(T=T.title)?{}:T,P=0<I.length&&!R&&P,this.$AF0=G,A=Object(f.internal_inline_style)(A),this.$AF1=G,T=Object(f.internal_inline_style)(T),this.$AF2=K,f.propsManager.set({visible:P},i,u),Object.assign(this.__state,{anonymousState__temp:A,anonymousState__temp2:T,$compid__2297:i,cdn:v,desc:m,imgSrc:O,SystemInstance:_.b,title:b,btnTxt:y}),this.__state}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){}},{key:"$AF2",value:function(e){}}]),m=i=O,i.$$events=["$AF0","$AF1","$AF2"],i.$$componentPath="pages/new_member/subscribe_modal/index",(t=m).config={usingComponents:{}},Object(b.inject)("user")(Object(b.observer)(t)),Component(n(0).default.createComponent(t))}},[[3491,0,1,2,3]]]); 
 			}); 	require("pages/new_member/subscribe_modal/index.js");
 		__wxRoute = 'pages/new_member/vip_experience/ActiveSuccessModal/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/vip_experience/ActiveSuccessModal/index.js';	define("pages/new_member/vip_experience/ActiveSuccessModal/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[740],{1175:function(e,t,n){e.exports=n.p+"pages/new_member/vip_experience/ActiveSuccessModal/index.wxml"},3013:function(e,t,n){n(1175)},3014:function(e,t,n){},3522:function(e,t,n){n.r(t),n(3013),t=n(1);var o=n.n(t),i=(t=n(5),n.n(t)),r=(t=n(6),t=n.n(t),n(3)),s=n.n(r),c=(r=n(9),n.n(r)),a=(r=n(7),r=n.n(r),n(0)),p=n.n(a),_=n(4),u=(n(3014),_.c.routes),m=_.c.hosts.cdn;function h(){var e,t;i()(this,h);for(var n=arguments.length,o=Array(n),r=0;r<n;r++)o[r]=arguments[r];return(t=e=s()(this,(e=h.__proto__||Object.getPrototypeOf(h)).call.apply(e,[this].concat(o)))).$usedState=["$compid__2298","cdn","activeExpireTime"],e.customComponents=["HtModal"],s()(e,t)}_=p.a.Component,r()(h,_),t()(h,[{key:"_constructor",value:function(e){c()(h.prototype.__proto__||Object.getPrototypeOf(h.prototype),"_constructor",this).call(this,e),this.$$refs=new p.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var e=this.$prefix,t=(e=Object(a.genCompid)(e+"$compid__2298"),(e=o()(e,2))[0]),n=(e=e[1],(r=this.__props).visible),i=r.onClose,r=r.activeExpireTime;return this.$AF0=function(){p.a.navigateTo({url:u.newMemberCenter+"?current=4"})},this.$AF1=function(){i&&i()},a.propsManager.set({visible:n,backgroundColor:"rgba(0, 0, 0, 0.8)"},e,t),Object.assign(this.__state,{$compid__2298:e,cdn:m,activeExpireTime:r}),this.__state}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){}}]),_=r=h,r.$$events=["$AF0","$AF1"],r.$$componentPath="pages/new_member/vip_experience/ActiveSuccessModal/index",t=_,Component(n(0).default.createComponent(t))}},[[3522,0,1,2,3]]]); 
 			}); 	require("pages/new_member/vip_experience/ActiveSuccessModal/index.js");
 		__wxRoute = 'pages/new_member/vip_experience/SendingFloat/SendingFloat';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/vip_experience/SendingFloat/SendingFloat.js';	define("pages/new_member/vip_experience/SendingFloat/SendingFloat.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[741],{1169:function(e,t,n){e.exports=n.p+"pages/new_member/vip_experience/SendingFloat/SendingFloat.wxml"},3001:function(e,t,n){n(1169)},3002:function(e,t,n){},3595:function(e,t,n){n.r(t),n(3001),t=n(5);var o=n.n(t),r=(t=n(6),t=n.n(t),n(3)),a=n.n(r),s=(r=n(9),n.n(r)),i=(r=n(7),r=n.n(r),n(0)),c=n.n(i),p=(i=n(4),n(3002),i.c.hosts.cdn),u=i.c.routes,_=function(){c.a.navigateTo({url:""+u.vipExperienceGiveRecord})};function m(){var e,t;o()(this,m);for(var n=arguments.length,r=Array(n),s=0;s<n;s++)r[s]=arguments[s];return(t=e=a()(this,(e=m.__proto__||Object.getPrototypeOf(m)).call.apply(e,[this].concat(r)))).$usedState=["cdn","sendingNum","cardName"],e.customComponents=[],a()(e,t)}i=c.a.Component,r()(m,i),t()(m,[{key:"_constructor",value:function(e){s()(m.prototype.__proto__||Object.getPrototypeOf(m.prototype),"_constructor",this).call(this,e),this.$$refs=new c.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var e=(t=this.__props).cardName,t=t.sendingNum;return this.$AF0=_,Object.assign(this.__state,{cdn:p,sendingNum:t,cardName:e}),this.__state}},{key:"$AF0",value:function(e){}}]),i=r=m,r.$$events=["$AF0"],r.$$componentPath="pages/new_member/vip_experience/SendingFloat/SendingFloat",t=i,Component(n(0).default.createComponent(t))}},[[3595,0,1,2,3]]]); 
 			}); 	require("pages/new_member/vip_experience/SendingFloat/SendingFloat.js");
 		__wxRoute = 'pages/new_member/vip_experience/ShareModal/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/vip_experience/ShareModal/index.js';	define("pages/new_member/vip_experience/ShareModal/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[742],{1173:function(e,t,n){e.exports=n.p+"pages/new_member/vip_experience/ShareModal/index.wxml"},3009:function(e,t,n){n(1173)},3010:function(e,t,n){},3528:function(e,t,n){n.r(t),n(3009),t=n(1);var o=n.n(t),a=(t=n(5),n.n(t)),s=(t=n(6),t=n.n(t),n(3)),r=n.n(s),i=(s=n(9),n.n(s)),c=(s=n(7),s=n.n(s),n(0)),p=n.n(c),_=n(4);function l(){var e,t;a()(this,l);for(var n=arguments.length,o=Array(n),s=0;s<n;s++)o[s]=arguments[s];return(t=e=r()(this,(e=l.__proto__||Object.getPrototypeOf(l)).call.apply(e,[this].concat(o)))).$usedState=["anonymousState__temp","anonymousState__temp2","$compid__2314","showShareModal","cancelSend","cardNo","shareIndex","toggleModal"],e.customComponents=["HtModal"],r()(e,t)}n(3010),_=p.a.Component,s()(l,_),t()(l,[{key:"_constructor",value:function(e){i()(l.prototype.__proto__||Object.getPrototypeOf(l.prototype),"_constructor",this).call(this,e),this.$$refs=new p.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var e=this.$prefix,t=(e=Object(c.genCompid)(e+"$compid__2314"),(e=o()(e,2))[0]),n=(e=e[1],(_=this.__props).showShareModal),a=_.cancelSend,s=_.cardNo,r=_.shareIndex,i=_.toggleModal,_=(this.$AF0=function(){a&&a(s,r),i&&i(!1)},Object(c.internal_inline_style)({color:"#111111"})),l=Object(c.internal_inline_style)({color:"#DBA871"});return this.$AF1=function(){i&&i(!1),p.a.showToast({icon:"none",title:"分享成功"})},c.propsManager.set({visible:n},e,t),Object.assign(this.__state,{anonymousState__temp:_,anonymousState__temp2:l,$compid__2314:e}),this.__state}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){}}]),_=s=l,s.$$events=["$AF0","$AF1"],s.$$componentPath="pages/new_member/vip_experience/ShareModal/index",t=_,Component(n(0).default.createComponent(t))}},[[3528,0,1,2,3]]]); 
 			}); 	require("pages/new_member/vip_experience/ShareModal/index.js");
 		__wxRoute = 'pages/new_member/vip_experience/card/card';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/vip_experience/card/card.js';	define("pages/new_member/vip_experience/card/card.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[743],{1168:function(e,t,n){e.exports=n.p+"pages/new_member/vip_experience/card/card.wxml"},2999:function(e,t,n){n(1168)},3e3:function(e,t,n){},3598:function(e,t,n){n.r(t),n(2999),t=n(5);var r=n.n(t),i=(t=n(6),t=n.n(t),n(3)),o=n.n(i),a=(i=n(9),n.n(i)),c=(i=n(7),i=n.n(i),n(0)),p=n.n(c),s=n(4),_=[{imgSrc:(n(3e3),(s=s.c.hosts.cdn)+"/img/new_member/v3/vip_experience/vip-card-30_02.png?v=1")},{imgSrc:s+"/img/new_member/v3/vip_experience/vip-card-7_02.png?v=1"}];function u(){var e,t;r()(this,u);for(var n=arguments.length,i=Array(n),a=0;a<n;a++)i[a]=arguments[a];return(t=e=o()(this,(e=u.__proto__||Object.getPrototypeOf(u)).call.apply(e,[this].concat(i)))).$usedState=["anonymousState__temp","loopArray761","isReceive","cards","cardTypeRecive","curTab","total"],e.customComponents=[],o()(e,t)}s=p.a.Component,i()(u,s),t()(u,[{key:"_constructor",value:function(e){a()(u.prototype.__proto__||Object.getPrototypeOf(u.prototype),"_constructor",this).call(this,e),this.$$refs=new p.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var e=(i=this.__props).isReceive,t=void 0===(n=i.total)?1:n,n=i.curTab,r=i.setCurTab,i=i.cardTypeRecive,o=function(e){r(void 0===(e=e.currentTarget.current)?0:e)},a=(e=void 0!==e&&e)?Object(c.internal_inline_style)(e?{padding:"0"}:{}):null;return this.$AF0=o,o=e?[]:_.map((function(e,n){return e={$original:Object(c.internal_get_original)(e)},{$LS__temp3:t-1<n?null:"swiper-card"+n,$original:e.$original}})),Object.assign(this.__state,{anonymousState__temp:a,loopArray761:o,isReceive:e,cards:_,cardTypeRecive:i,curTab:n,total:t}),this.__state}},{key:"$AF0",value:function(e){}}]),s=i=u,i.$$events=["$AF0"],i.$$componentPath="pages/new_member/vip_experience/card/card",t=s,Component(n(0).default.createComponent(t))}},[[3598,0,1,2,3]]]); 
 			}); 	require("pages/new_member/vip_experience/card/card.js");
 		__wxRoute = 'pages/new_member/vip_experience/card_select_modal/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/vip_experience/card_select_modal/index.js';	define("pages/new_member/vip_experience/card_select_modal/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[744],{1174:function(t,e,n){t.exports=n.p+"pages/new_member/vip_experience/card_select_modal/index.wxml"},3011:function(t,e,n){n(1174)},3012:function(t,e,n){},3527:function(t,e,n){n.r(e),n(3011),e=n(1);var a=n.n(e),o=(e=n(5),n.n(e)),r=(e=n(6),e=n.n(e),n(3)),i=n.n(r),s=(r=n(9),n.n(r)),c=(r=n(7),r=n.n(r),n(0)),p=n.n(c),_=n(155),u=n(4),l=(n(3012),u.c.hosts.cdn),m=["自用激活","立即赠送"];function d(){var t,e;o()(this,d);for(var n=arguments.length,a=Array(n),r=0;r<n;r++)a[r]=arguments[r];return(e=t=i()(this,(t=d.__proto__||Object.getPrototypeOf(d)).call.apply(t,[this].concat(a)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","loopArray754","$compid__2299","isActiveIndex","bcardList","cdn","bcardName","ECardStatus","mode","btnTxtArray"],t.$AF1Map={},t.customComponents=["ContentSheet"],i()(t,e)}u=p.a.Component,r()(d,u),e()(d,[{key:"_constructor",value:function(t){s()(d.prototype.__proto__||Object.getPrototypeOf(d.prototype),"_constructor",this).call(this,t),this.$$refs=new p.a.RefsArray}},{key:"_createData",value:function(){var t=this,e=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),n=(e=Object(c.genCompid)(e+"$compid__2299"),(e=a()(e,2))[0]),o=(e=e[1],(h=this.__props).visible),r=h.onClose,i=h.mode,s=h.selfActive,p=h.shareCard,u=h.changeActiveNo,d=void 0===($=(h=h.cardData||{}).bcardList)?[]:$,$=h.bcardName,h=Object(c.useState)(d&&d[0]&&d[0].cardNo?d[0].cardNo:""),y=(h=a()(h,2))[0],b=h[1],f=(h=Object(c.useState)(0),(h=a()(h,2))[0]),A=h[1],v=(Object(c.useEffect)((function(){u(y)}),[y]),function(t,e){A(e),b(t)}),g=(h=function(){u&&u(y),0===i?(r&&r(),s&&s(y)):(r&&r(),p&&p())},{zIndex:99}),F={backgroundColor:"#F5F6F6"},x=(this.$AF0=r,Object(c.internal_inline_style)({marginBottom:"108rpx"}));return this.$AF2=h,h=d?d.map((function(e,n){var a=(r=(e={$original:Object(c.internal_get_original)(e)}).$original).cardNo,o=r.activationEndTime,r=r.status,i=d?"card-select-"+n:null,s="bfjbz"+n;return t.$AF1Map[s]=function(){return v(a,n)},{cardNo:a,activationEndTime:o,status:r,$LS__temp5:i,_$indexKey:s,$original:e.$original}})):[],c.propsManager.set({visible:o,title:"选择体验卡",wrapperStyle:g,contentStyle:F,xrAdaptColor:"#F5F6F6",onClickClose:this.$AF0},e,n),Object.assign(this.__state,{anonymousState__temp:g,anonymousState__temp2:F,anonymousState__temp3:x,loopArray754:h,$compid__2299:e,isActiveIndex:f,bcardList:d,cdn:l,bcardName:$,ECardStatus:_.a,mode:i,btnTxtArray:m}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){for(var e,n=arguments.length,a=Array(1<n?n-1:0),o=1;o<n;o++)a[o-1]=arguments[o];return this.$AF1Map[t]&&(e=this.$AF1Map)[t].apply(e,a)}},{key:"$AF2",value:function(t){}}]),u=r=d,r.$$events=["$AF1","$AF2"],r.$$componentPath="pages/new_member/vip_experience/card_select_modal/index",e=u,Component(n(0).default.createComponent(e))}},[[3527,0,1,2,3]]]); 
 			}); 	require("pages/new_member/vip_experience/card_select_modal/index.js");
 		__wxRoute = 'pages/new_member/vip_experience/rule_intro/rule_intro';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/vip_experience/rule_intro/rule_intro.js';	define("pages/new_member/vip_experience/rule_intro/rule_intro.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[746],{1171:function(t,e,n){t.exports=n.p+"pages/new_member/vip_experience/rule_intro/rule_intro.wxml"},3005:function(t,e,n){n(1171)},3006:function(t,e,n){},3532:function(t,e,n){n.r(e),n(3005),e=n(5);var r=n.n(e),o=(e=n(6),e=n.n(e),n(3)),a=n.n(o),i=(o=n(9),n.n(o)),s=(o=n(7),o=n.n(o),n(0)),p=n.n(s),c=n(4),u=n(155),_=n(202),l=(n(3006),c.c.routes),f=function(){p.a.navigateTo({url:l.memberRule+"?toView=summaryValidTime"})};function h(){var t,e;r()(this,h);for(var n=arguments.length,o=Array(n),i=0;i<n;i++)o[i]=arguments[i];return(e=t=a()(this,(t=h.__proto__||Object.getPrototypeOf(h)).call.apply(t,[this].concat(o)))).$usedState=["infoConf","loopArray758","sender"],t.$AF1Map={},t.customComponents=[],a()(t,e)}c=p.a.Component,o()(h,c),e()(h,[{key:"_constructor",value:function(t){i()(h.prototype.__proto__||Object.getPrototypeOf(h.prototype),"_constructor",this).call(this,t),this.$$refs=new p.a.RefsArray}},{key:"_createData",value:function(){var t=this,e=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},r=this.__props).sender,n=r.cardTypeRecive,r=e?n:r.curTab,o=Object(s.useCallback)((e?_.a.host:_.a.client)[u.b[r]],[r,n]);return this.$AF0=f,r=e&&o&&o.txt?o.txt.map((function(n,r){n={$original:Object(s.internal_get_original)(n)};var a=e&&o&&o.txt?"intro"+r:null;return t.$AF1Map[r="bfjiz"+r]=f,{$LS__temp2:a,_$indexKey:r,$original:n.$original}})):[],Object.assign(this.__state,{infoConf:o,loopArray758:r,sender:e}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){for(var e,n=arguments.length,r=Array(1<n?n-1:0),o=1;o<n;o++)r[o-1]=arguments[o];return this.$AF1Map[t]&&(e=this.$AF1Map)[t].apply(e,r)}}]),c=o=h,o.$$events=["$AF0","$AF1"],o.$$componentPath="pages/new_member/vip_experience/rule_intro/rule_intro",e=c,Component(n(0).default.createComponent(e))}},[[3532,0,1,2,4,3]]]); 
 			}); 	require("pages/new_member/vip_experience/rule_intro/rule_intro.js");
 		__wxRoute = 'pages/new_member/vip_experience/tab/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/vip_experience/tab/index.js';	define("pages/new_member/vip_experience/tab/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[747],{1167:function(e,t,a){e.exports=a.p+"pages/new_member/vip_experience/tab/index.wxml"},2997:function(e,t,a){a(1167)},2998:function(e,t,a){},3599:function(e,t,a){a.r(t),a(2997),t=a(5);var n=a.n(t),r=(t=a(6),t=a.n(t),a(3)),o=a.n(r),s=(r=a(9),a.n(r)),i=(r=a(7),r=a.n(r),a(0)),c=a.n(i),p=a(4),u=a(13),_=a(155),l=a(14),f=(a(2998),p.c.routes);function h(){var e,t;n()(this,h);for(var a=arguments.length,r=Array(a),s=0;s<a;s++)r[s]=arguments[s];return(t=e=o()(this,(e=h.__proto__||Object.getPrototypeOf(h)).call.apply(e,[this].concat(r)))).$usedState=["anonymousState__temp3","loopArray762","cardsData"],e.$AF0Map={},e.customComponents=[],o()(e,t)}p=c.a.Component,r()(h,p),t()(h,[{key:"_constructor",value:function(e){s()(h.prototype.__proto__||Object.getPrototypeOf(h.prototype),"_constructor",this).call(this,e),this.$$refs=new c.a.RefsArray}},{key:"_createData",value:function(){var e=this,t=void 0===(a=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},p=this.__props).curTab)?0:a,a=p.cardsData,n=p.setCurTab,r=(p=l.a.memberExpInfo||{}).level,o=p.isExperienceMember,s=((a=void 0===a?[]:a)[t]||{}).cardCountCanGive,p=function(){c.a.navigateTo({url:f.vipExperienceGiveRecord}),u.a.postUserBase({type:"click",eventId:"8.152.1.2"})},h=function(e){return function(){n(e)}},m=Object(i.useCallback)((function(){if("card30"===_.b[t])switch(r){case 1:case 2:case 3:case 4:return"升至「黑卡贵宾」可获得2张";case 5:return s?"有"+s+"张30天体验卡可赠送":"2张体验卡都已送给好友";default:return""}else if("card7"===_.b[t])switch(r){case 1:case 2:case 3:case 4:return s?"有"+s+"张7天特权体验卡可"+(o?"赠送":"激活"):o?"暂无7天体验卡可送":"暂无7天特权体验卡可用";case 5:return s?"有"+s+"张7天特权体验卡可赠送":"暂无7天体验卡可送";default:return""}return""}),[t,r,s])();return this.$AF1=p,p=a.map((function(a,n){a={$original:Object(i.internal_get_original)(a)};var r="header-txt"+(t===n?" head-tab-active":""),o="card_"+n,s="bfjjz"+n;return e.$AF0Map[s]=h(n),{activeCls:r,$LS__temp2:o,_$indexKey:s,$original:a.$original}})),Object.assign(this.__state,{anonymousState__temp3:m,loopArray762:p,cardsData:a}),this.__state}},{key:"$AF0",value:function(e){for(var t,a=arguments.length,n=Array(1<a?a-1:0),r=1;r<a;r++)n[r-1]=arguments[r];return this.$AF0Map[e]&&(t=this.$AF0Map)[e].apply(t,n)}},{key:"$AF1",value:function(e){}}]),p=r=h,r.$$events=["$AF0","$AF1"],r.$$componentPath="pages/new_member/vip_experience/tab/index",t=p,Component(a(0).default.createComponent(t))}},[[3599,0,1,2,3]]]); 
 			}); 	require("pages/new_member/vip_experience/tab/index.js");
 		__wxRoute = 'pages/new_member/vip_experience/vip_bottom/vip_bottom';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/vip_experience/vip_bottom/vip_bottom.js';	define("pages/new_member/vip_experience/vip_bottom/vip_bottom.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[748],{1172:function(t,e,n){t.exports=n.p+"pages/new_member/vip_experience/vip_bottom/vip_bottom.wxml"},3007:function(t,e,n){n(1172)},3008:function(t,e,n){},3529:function(t,e,n){n.r(e),n(3007),e=n(1);var o=n.n(e),r=(e=n(5),n.n(e)),i=(e=n(6),e=n.n(e),n(3)),a=n.n(i),s=(i=n(9),n.n(i)),c=(i=n(7),i=n.n(i),n(0)),u=n.n(c),_=n(4),p=n(28),l=n(13),f=n(155),b=n(202),v=(n(3008),_.c.routes),m=function(){var t=p.a.checkIsIPhoneXSeries;return u.a.getSystemInfo(),t},d=["进入我的贵宾中心","赠送给好友","领取并激活"],y=["自用激活","赠送给好友"],h=["暂不可激活使用","暂不可赠送"];function g(){var t,e;r()(this,g);for(var n=arguments.length,o=Array(n),i=0;i<n;i++)o[i]=arguments[i];return(e=t=a()(this,(t=g.__proto__||Object.getPrototypeOf(g)).call.apply(t,[this].concat(o)))).$usedState=["anonymousState__temp3","loopArray757","isSend","btnStyle","btnDisStatus","doubleBtnTxtArray","btnTxt","btnStatus","disableBtnTxtArray","vipClientBottomTip","status","remark","level","isExperience","sendFun","clkInfoFun","curTab","curCardData","selfActiveFun","givingInfoVO","recieveFun","postVipSend","isGuest","clkGuestCard"],t.$AF1Map={},t.customComponents=[],a()(t,e)}_=u.a.Component,i()(g,_),e()(g,[{key:"_constructor",value:function(t){s()(g.prototype.__proto__||Object.getPrototypeOf(g.prototype),"_constructor",this).call(this,t),this.$$refs=new u.a.RefsArray}},{key:"_createData",value:function(){var t=this,e=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},T=this.__props).isSend,n=T.level,r=T.isExperience,i=T.sendFun,a=T.curTab,s=T.curCardData,_=T.selfActiveFun,p=T.givingInfoVO,g=T.recieveFun,$=T.isGuest,A=T.clkGuestCard,S=void 0===(x=(T=s||{}).cardCountCanGive)?0:x,F=void 0===(x=T.limitTime)?"":x,k=void 0===(T=(p||{}).status)?0:T,x=Object(c.useState)(0),O=(p=o()(x,2))[0],C=p[1],T=Object(c.useState)(0),j=(p=(x=o()(T,2))[0],x[1]),w=(T=Object(c.useState)(2),(x=o()(T,2))[0]),B=x[1],I=(T=Object(c.useState)(""),T=(x=o()(T,2))[0],x[1]),M=Object(c.useRef)(!1),D=(Object(c.useEffect)((function(){C(0),j(0),e?$?(C(2),j(0)):P():0!==Object.keys(s).length&&E(a,n,S,r)}),[s,a,n]),function(t){0===t?_&&_():i&&i()}),G=function(){return(new Map).set("card30_"+n+"_"+S+"_"+r,(function(){5!==n&&(C(0),j(0),I("体验卡可赠送好友，抢先体验黑卡特权"))})).set("card30_5_"+S+"_"+r,(function(){0!==S&&(j(0),C(1),I(F+"前赠送有效"))})).set("card30_5_0_"+r,(function(){C(0),j(0),I("若等级复审为黑卡贵宾可再获2张")})).set("card7_"+n+"_"+S+"_0",(function(){5!==n&&0!==S&&(C(1),j(1),B(1),I("升级至黑卡等级可赠送给好友，当前仅限自用"))})).set("card7_"+n+"_"+S+"_1",(function(){0!==S&&(C(1),j(1),B(0),I("你正在体验黑卡特权，当前仅限赠送好友"))})).set("card7_"+n+"_0_0",(function(){5!==n&&(C(0),j(0))})).set("card7_"+n+"_0_1",(function(){C(0),j(0),I("体验卡可赠送好友，抢先体验黑卡特权")})).set("card7_5_"+S+"_0",(function(){0!==S&&(C(1),j(1),B(0),I("你已经是黑卡贵宾，当前仅限赠送好友"))})).set("card7_5_0_0",(function(){C(0),j(0),I("体验卡可赠送好友，抢先体验黑卡特权")}))},P=function(){C(0===k?2:0),j(0)},E=function(t,e,n,o){t=f.b[t]+"_"+e+"_"+n+"_"+o,G().get(t)&&G().get(t).call(void 0)},R=(x=1!==p||e?d:y,this.$AF0=function(){0===O?M.current||(u.a.navigateTo({url:v.newMemberCenter+"?current="+(r?4:n-1)}),M.current=!0,setTimeout((function(){M.current=!1}),300)):e?$?A&&A():(g&&g(),l.a.postUserBase({type:"click",eventId:"8.152.1.7"})):(i&&i(),l.a.postUserBase({type:"click",eventId:"8.152.1.4"}))},"vip-bottom-tip  "+(m()?"isXRmargin":"")),V=e||0===p?[]:y.map((function(e,n){e={$original:Object(c.internal_get_original)(e)};var o="bfjhz"+n;return t.$AF1Map[o]=function(){w!==n&&D(n)},{_$indexKey:o,$LS__temp2:"doubleBtn"+n,$original:e.$original}}));return Object.assign(this.__state,{anonymousState__temp3:R,loopArray757:V,isSend:e,btnStyle:p,btnDisStatus:w,doubleBtnTxtArray:y,btnTxt:x,btnStatus:O,disableBtnTxtArray:h,vipClientBottomTip:b.b,status:k,remark:T}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){for(var e,n=arguments.length,o=Array(1<n?n-1:0),r=1;r<n;r++)o[r-1]=arguments[r];return this.$AF1Map[t]&&(e=this.$AF1Map)[t].apply(e,o)}}]),_=i=g,i.$$events=["$AF0","$AF1"],i.$$componentPath="pages/new_member/vip_experience/vip_bottom/vip_bottom",e=_,Component(n(0).default.createComponent(e))}},[[3529,0,1,2,4,3]]]); 
 			}); 	require("pages/new_member/vip_experience/vip_bottom/vip_bottom.js");
 		__wxRoute = 'pages/new_member/vip_experience/vip_info/vip_info';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/vip_experience/vip_info/vip_info.js';	define("pages/new_member/vip_experience/vip_info/vip_info.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[750],{1170:function(e,t,n){e.exports=n.p+"pages/new_member/vip_experience/vip_info/vip_info.wxml"},3003:function(e,t,n){n(1170)},3004:function(e,t,n){},3575:function(e,t,n){n.r(t),n(3003),t=n(27);var o=n.n(t),r=(t=n(5),n.n(t)),i=(t=n(6),t=n.n(t),n(3)),p=n.n(i),a=(i=n(9),n.n(i)),c=(i=n(7),i=n.n(i),n(0)),s=n.n(c),_=n(4),l=n(202),u=n(155),f=(n(3004),_.c.hosts.cdn);function h(){var e,t;r()(this,h);for(var n=arguments.length,o=Array(n),i=0;i<n;i++)o[i]=arguments[i];return(t=e=p()(this,(e=h.__proto__||Object.getPrototypeOf(h)).call.apply(e,[this].concat(o)))).$usedState=["vipInfo","loopArray759","loopArray760","sender","list","cdn","type","ECardType"],e.customComponents=[],p()(e,t)}_=s.a.Component,i()(h,_),t()(h,[{key:"_constructor",value:function(e){a()(h.prototype.__proto__||Object.getPrototypeOf(h.prototype),"_constructor",this).call(this,e),this.$$refs=new s.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var e,t,n=(t=this.__props).curTab,r=l.c[u.b[t=(e=void 0!==(e=t.sender)&&e)?t.cardTypeRecive:void 0===n?1:n]]?[].concat(o()(l.c[u.b[t]])):[];if(r&&r.length%3)for(var i=3-r.length%3;i;)r.push(null),i--;n=r.map((function(e,t){return{$LS__temp2:"icon"+t,$original:(e={$original:Object(c.internal_get_original)(e)}).$original}}));var p=l.c[u.b[t]].map((function(e,t){return{$LS__temp4:"pic"+t,$original:(e={$original:Object(c.internal_get_original)(e)}).$original}}));return Object.assign(this.__state,{vipInfo:l.c,loopArray759:n,loopArray760:p,sender:e,list:r,cdn:f,type:t,ECardType:u.b}),this.__state}}]),_=i=h,i.$$events=[],i.$$componentPath="pages/new_member/vip_experience/vip_info/vip_info",t=_,Component(n(0).default.createComponent(t))}},[[3575,0,1,2,4,3]]]); 
 			}); 	require("pages/new_member/vip_experience/vip_info/vip_info.js");
 		__wxRoute = 'pages/new_member/vip_experience/vip_user/vip_user';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/vip_experience/vip_user/vip_user.js';	define("pages/new_member/vip_experience/vip_user/vip_user.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[751],{1166:function(e,t,n){e.exports=n.p+"pages/new_member/vip_experience/vip_user/vip_user.wxml"},2995:function(e,t,n){n(1166)},2996:function(e,t,n){},3600:function(e,t,n){n.r(t),n(2995),t=n(5);var r=n.n(t),o=(t=n(6),t=n.n(t),n(3)),a=n.n(o),s=(o=n(9),n.n(o)),p=(o=n(7),o=n.n(o),n(0)),i=n.n(p),_=(p=n(4),n(114)),c=(n(2996),p.c.hosts.cdn);function u(){var e,t;r()(this,u);for(var n=arguments.length,o=Array(n),s=0;s<n;s++)o[s]=arguments[s];return(t=e=a()(this,(e=u.__proto__||Object.getPrototypeOf(u)).call.apply(e,[this].concat(o)))).$usedState=["anonymousState__temp","avatar_url","cdn","isGiverExp","name"],e.customComponents=[],a()(e,t)}p=i.a.Component,o()(u,p),t()(u,[{key:"_constructor",value:function(e){s()(u.prototype.__proto__||Object.getPrototypeOf(u.prototype),"_constructor",this).call(this,e),this.$$refs=new i.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var e=void 0===(e=(n=this.__props).avatar_url)?c+"/img/new_member/vip_experience/default-head-record.png":e,t=n.name,n=n.isGiverExp,r=Object(_.a)(5,!!n);return Object.assign(this.__state,{anonymousState__temp:r,avatar_url:e,cdn:c,isGiverExp:n,name:t}),this.__state}}]),p=o=u,o.$$events=[],o.$$componentPath="pages/new_member/vip_experience/vip_user/vip_user",t=p,Component(n(0).default.createComponent(t))}},[[3600,0,1,2,3]]]); 
 			}); 	require("pages/new_member/vip_experience/vip_user/vip_user.js");
 		__wxRoute = 'pages/new_member/member_center/member_center';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/member_center/member_center.js';	define("pages/new_member/member_center/member_center.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[701],{1759:function(e,t,n){n(530)},1760:function(e,t,n){},3510:function(e,t,n){n.r(t),n(1759),t=n(1);var o,r=n.n(t),a=(t=n(2),n.n(t)),i=(t=n(8),n.n(t)),s=(t=n(5),n.n(t)),c=(t=n(6),t=n.n(t),n(3)),l=n.n(c),p=(c=n(9),n.n(c)),u=(c=n(7),c=n.n(c),n(15)),m=n(0),d=n.n(m),h=n(20),_=n(13),f=n(14),g=n(28),b=n(4),v=n(38),y=n(19),S=n(18),w=n(11),$=n(50),T=n(104),x=n(115),C=n(60),I=(n(1760),b.c.routes);function k(){var e,t,n=this;s()(this,k);for(var o=arguments.length,r=Array(o),c=0;c<o;c++)r[c]=arguments[c];return(t=e=l()(this,(t=k.__proto__||Object.getPrototypeOf(k)).call.apply(t,[this].concat(r)))).$usedState=["anonymousState__temp3","anonymousState__temp4","anonymousState__temp5","anonymousState__temp6","anonymousState__temp7","anonymousState__temp16","anonymousState__temp17","loopArray1154","$compid__3079","$compid__3080","$compid__3081","$compid__3082","$compid__3083","$compid__3084","showBadge","scrollY","scrollIntoView","isCenterTab","anonymousState__temp","current","anonymousState__temp2","currentWeekLyConfig","Conf","isDescribe","growAccount","planetFlag","orderItem","spellDiscountClearIs","spellDiscountCount","modelLinkTxt","descModalType","descModalTxt","pageShow","headerOpacity","showThresholdTips","paddingTop","studentInfoProp","user"],e.config={allowsBounceVertical:"NO",navigationStyle:"custom",transparentTitle:"always",titlePenetrate:"YES",navigationBarTextStyle:"black"},e.isXr=function(){return g.a.checkIsIPhoneXSeries},e.fetchData=i()(a.a.mark((function t(){var o,r;return a.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return(o=e.props.user).fetchMemberInfo,o=o.studentInfo,r=void 0===(r=e.$router.params.isTab)?0:r,t.next=4,e.getAccountApi();case 4:e.postBenefitCenterInfo(),e.fetchThresholdTipsShow(),1===Number(r)&&e.fetchStudent();case 8:case"end":return t.stop()}}),t,n)}))),e.fetchThresholdTipsShow=i()(a.a.mark((function t(){var o,r;return a.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,Object($.B)("memberCenter");case 2:o=(r=t.sent).code,r=r.data,0===(void 0===o?-1:o)&&(e.setState({showThresholdTips:Boolean(r)}),_.a.postUserBase({eventId:"8.300.3.8",type:"show"}));case 7:case"end":return t.stop()}}),t,n)}))),e.fetchStudent=i()(a.a.mark((function t(){var o;return a.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=e.props.user.fetchMemberInfo,t.next=3,o();case 3:(o=t.sent)&&o.studentMember&&e.setState({studentInfoProp:o.studentMember});case 6:case"end":return t.stop()}}),t,n)}))),e.postBenefitCenterInfo=i()(a.a.mark((function t(){var o,r,i;return a.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=e.state.current,t.next=3,Object(T.i)(x.g.orderBenefitCodes||[]);case 3:r=(i=t.sent).code,i=i.data,0===r&&i&&(e.benefitInfo=i,e.setBenefitInfo(o));case 7:case"end":return t.stop()}}),t,n)}))),e.setBenefitInfo=function(t){var n=e.state.growAccount||{};e.setState({orderItem:e.benefitInfo[n.isExperience&&4===t&&5!==n.level?"newBcardBenefitVoList":"newBenefitVoList"]||[],spellDiscountClearIs:e.benefitInfo.spellDiscountClearIs,spellDiscountCount:e.benefitInfo.spellDiscountCount})},e.getAccountApi=i()(a.a.mark((function t(){var o,r;return a.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,f.a.fetchMemberExpInfo();case 3:r=((o=t.sent)||{}).level,e.setState({growAccount:o},(function(){_.a.postUserBase({type:"show",eventId:"8.148.2.1",data:{level_id:"lv"+r}})})),t.next=11;break;case 8:t.prev=8,t.t0=t.catch(0),v.a.pointScriptError({error:t.t0,page:"src/pages/new_member/member_center/member_center.tsx"});case 11:case"end":return t.stop()}}),t,n,[[0,8]])}))),e.changeSwiper=function(t){e.togglePlanet(!0,1,"查看成长值明细"),e.setState({current:t=void 0===(t=t.currentTarget.current)?e.state.current:t}),e.setBenefitInfo(t)},e.handleClickItem=function(e){S.b.to(I.privilegeDetailPageV2+"?initIndex="+e.benefitCode+"&cardIndex="+e.cardIndex)},e.toInfo=function(){(0,f.a.checkLoginPipeline)({triggerPath:I.my,loginCallBack:function(){S.b.to(I.personProfile)}},!1)},e.back=function(){d.a.navigateBack()},e.toMemberRule=function(e){S.b.to(I.memberRule+"?showOtherIntro="+(e||0))},e.togglePlanet=function(){var t=0<arguments.length&&void 0!==arguments[0]&&arguments[0];e.setState({planetFlag:!t&&!e.state.planetFlag,isDescribe:1<arguments.length&&void 0!==arguments[1]?arguments[1]:0,modelLinkTxt:2<arguments.length&&void 0!==arguments[2]?arguments[2]:"",descModalType:3<arguments.length&&void 0!==arguments[3]?arguments[3]:0,descModalTxt:4<arguments.length&&void 0!==arguments[4]?arguments[4]:"",scrollY:t})},e.closeModal=function(){e.setState({planetFlag:!1,scrollY:!0})},e.clickCenterTab=function(t){var n=e.state.isCenterTab;t!==n&&(1-n==0?(e.fetchData(),e.setState({scrollIntoView:"member-center-bg"})):(e.fetchStudent(),e.setState({scrollIntoView:""})),e.setState({isCenterTab:1-n,headerOpacity:0}))},e.$AF2Map={},e.customComponents=["MemberCenterNavbar","StudentMember","SwiperCard","BenefitItem","LevelDescModal","ExtraPrograssPlanet"],l()(e,t)}o=m.Component,c()(k,o),t()(k,[{key:"_constructor",value:function(e){var t=this;p()(k.prototype.__proto__||Object.getPrototypeOf(k.prototype),"_constructor",this).call(this,e),this.benefitInfo={},this.onScroll=Object(C.a)((function(e){var n=t.state.headerOpacity;30<(e=e.detail.scrollTop)&&1===n||e<=30&&0===n||t.setState({headerOpacity:30<e?1:0})}),100),this.state={current:0,growAccount:{isExperienceMember:!1},planetFlag:!1,isDescribe:0,orderItem:[{balance:0,benefitExperienceType:0,benefitNo:"",blackcardBanace:0,btnStatus:0,clearIs:1,level:1,showBalanceIs:1,totalBalance:1}],spellDiscountClearIs:0,spellDiscountCount:"",modelLinkTxt:"",descModalType:0,isCenterTab:0,descModalTxt:"",pageShow:!1,scrollIntoView:"",scrollY:!0,headerOpacity:0,showThresholdTips:!1,paddingTop:0,studentInfoProp:{}},this.$$refs=new d.a.RefsArray}},{key:"componentWillMount",value:function(){var e=Object(y.f)();this.setState({paddingTop:e.statusBarHeight||0})}},{key:"componentDidMount",value:function(){var e=(n=this.$router.params).cardLevel,t=n.current,n=void 0===(n=n.isTab)?0:n,o=this.props.user.memberExpInfo,r=(o||{}).level;t=t?Number(t):e?Number(e)-1:r-1,this.setState({growAccount:o,current:t,isCenterTab:Number(n),pageShow:!0})}},{key:"componentDidShow",value:function(){this.setState({pageShow:!0}),this.fetchData()}},{key:"componentDidHide",value:function(){this.setState({pageShow:!1})}},{key:"componentWillUnmount",value:function(){this.setState({pageShow:!1})}},{key:"_createData",value:function(){var e=this,t=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),n=Object(m.genCompid)(t+"$compid__3079"),o=(n=r()(n,2))[0],a=(n=n[1],Object(m.genCompid)(t+"$compid__3080")),i=(a=r()(a,2))[0],s=(a=a[1],Object(m.genCompid)(t+"$compid__3081")),c=(s=r()(s,2))[0],l=(s=s[1],Object(m.genCompid)(t+"$compid__3082")),p=(l=r()(l,2))[0],u=(l=l[1],Object(m.genCompid)(t+"$compid__3083")),d=(u=r()(u,2))[0],h=(u=u[1],Object(m.genCompid)(t+"$compid__3084")),_=(h=r()(h,2))[0],g=(h=h[1],(B=this.__state).current),v=B.growAccount,S=B.planetFlag,$=B.isDescribe,T=B.orderItem,C=B.modelLinkTxt,I=B.descModalType,k=B.spellDiscountClearIs,A=B.spellDiscountCount,M=B.isCenterTab,O=B.descModalTxt,j=B.pageShow,F=B.headerOpacity,D=B.paddingTop,B=B.studentInfoProp,P=(W=v||{}).level,L=W.memberType,z=W.maxExp,E=W.exps,N=W.yearConsumeTimes,V=W.registerDays,U=W.levels,R=W.isExperienceMember,Y=W.isExperience,W=W.isKeepLevel,K=(H=this.__props.user.studentInfo||{}).showBadge,H=H.identityType,J=x.e,X=this._createLevelThresholdAnnouncementData(t+"cddbzzzzzz")(),q=0<g?this._createUpgradeData(t+"cddczzzzzz")(g,P):null,G=Object(m.internal_inline_style)({width:"100%",height:"100%",position:"relative"}),Q=(this.$AF0=!K,this.$AF1=function(e){e.stopPropagation()},K?Object(m.internal_inline_style)({display:M?"block":"none"}):null),Z=Object(w.c)("/img/new_member/center/member-center-vip-bg.png"),ee=(D=Object(m.internal_inline_style)({height:D+44+"px"}),function(){return e.togglePlanet(!1,0,"查看成长值明细",3,"贵宾等级说明")}),te=(this.$AF3=function(){return e.togglePlanet(!1,1,"常见问题说明")},{marginBottom:Object(y.j)(20)+"px"}),ne=(this.$AF4=function(){return e.toMemberRule()},Boolean($)),oe=J.map((function(n,o){n={$original:Object(m.internal_get_original)(n)};var a="benefit-item-"+o,i="cdddz"+o,s=(e.$AF2Map[i]=function(){return e.togglePlanet(!1,1,"常见问题说明")},{whiteSpace:"nowrap"}),c={fontSize:Object(y.j)(28)+"px",marginBottom:Object(y.j)(4)+"px"},l={fontSize:Object(y.j)(24)+"px",whiteSpace:"nowrap"},p=(o=Object(m.genCompid)(t+"cddezzzzzz"+o,!0),(o=r()(o,2))[0]);return o=o[1],m.propsManager.set({Item:n.$original,index:g,memberType:L,level:P,isExperienceMember:R,isExperience:Y,onClickItem:e.handleClickItem.bind(e),onClickDescribe:e.$AF2.bind(e,i),isBigTitle:!0,itemStyle:0,sectionTitle:"每周特权",iconBoxStyle:s,titleStyle:c,subTitleStyle:l,user:f.a},o,p),{$LS__temp9:a,_$indexKey:i,$LS__temp11:s,$LS__temp13:c,$LS__temp15:l,$compid__3078:o,$original:n.$original}}));return m.propsManager.set({onClickTab:this.clickCenterTab,darkIcon:!0,actIndex:M,isPosition:!0,onlyMemberCenter:this.$AF0,bgColor:F?"#e6e6e6":"transparent",studentType:H},n,o),K&&m.propsManager.set({studentInfoProp:B,pageShow:j,onScroll:this.onScroll},a,i),m.propsManager.set({growAccount:v,current:g,togglePlanet:ee,changeSwiper:this.changeSwiper},s,c),m.propsManager.set({Item:x.g,index:g,memberType:L,level:P,isExperienceMember:R,isExperience:Y,onClickItem:this.handleClickItem.bind(this),onClickDescribe:this.$AF3,itemStyle:1,sectionTitle:"点单特权",orderItem:T,spellDiscountClearIs:k,spellDiscountCount:A,sectionTitleStyle:te,user:f.a},l,p),m.propsManager.set({visible:S,current:g,onClose:this.closeModal,level:P,isExperienceMember:R,isKeepLevel:W,yearConsumeTimes:N,exps:E,linkTxt:C,isDescribe:ne,type:I,titleTxt:O},u,d),$||m.propsManager.set({current:g,maxExp:z,exps:E,yearConsumeTimes:N,registerDays:V,levels:U,level:P},h,_),Object.assign(this.__state,{anonymousState__temp3:G,anonymousState__temp4:Q,anonymousState__temp5:Z,anonymousState__temp6:D,anonymousState__temp7:ee,anonymousState__temp16:te,anonymousState__temp17:ne,loopArray1154:oe,$compid__3079:n,$compid__3080:a,$compid__3081:s,$compid__3082:l,$compid__3083:u,$compid__3084:h,showBadge:K,anonymousState__temp:X,anonymousState__temp2:q,currentWeekLyConfig:J,Conf:b.c}),this.__state}},{key:"_createUserBoxData",value:function(e){var t=this;return function(e,n){t.$AF5=function(e){t.toInfo(),e.stopPropagation()};var o=Object(w.c)("/img/common/member-center-icon-edit.png");return t.$AF6=function(){return t.toMemberRule()},{anonymousState__temp18:o,avatar_url:e,name:n}}}},{key:"_createUpgradeData",value:function(e){var t=this;return function(e,n){n=e+1===n;var o=void 0===(o=(e=x.b[e]||[]).levelName)?"":o,r=void 0===(e=e.couponList)?[]:e;return e=n?Object(w.c)("/img/new_member/center/member-center-upgrade-rmb-icon1.png"):null,t.$AF7=function(){return t.togglePlanet(!1,1,"查看我的喜茶券",1,"升级礼说明")},{anonymousState__temp19:e,anonymousState__temp20:n?Object(w.c)("/img/new_member/center/member-center-upgrade-icon-info.png"):null,loopArray1155:n?[]:r.map((function(e,t){var n,o=(n=(e={$original:Object(m.internal_get_original)(e)}).$original).desc,a=n.group;return{desc:void 0===o?"":o,group:void 0===a?"":a,name:void 0===(n=n.name)?"":n,$LS__temp22:r&&0<r.length?"center-upgrade-"+t:null,$LS__temp24:r&&0<r.length?Object(w.c)("/img/new_member/center/member-center-upgrade-coupon.png"):null,$original:e.$original}})),isCurLevelCard:n,couponList:r,levelName:o}}}},{key:"_createLevelThresholdAnnouncementData",value:function(e){var t=this;return function(){var e,n=t.state.showThresholdTips;return n?(e=i()(a.a.mark((function e(){return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:_.a.postUserBase({eventId:"8.300.3.8",type:"click"}),Object($.bb)(1),t.setState({showThresholdTips:!1}),S.b.to(I.memberRule);case 4:case"end":return e.stop()}}),e,t)}))),t.$AF8=function(){return e.apply(this,arguments)},{showThresholdTips:n}):null}}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){e.stopPropagation()}},{key:"$AF2",value:function(e){for(var t,n=arguments.length,o=Array(1<n?n-1:0),r=1;r<n;r++)o[r-1]=arguments[r];return this.$AF2Map[e]&&(t=this.$AF2Map)[e].apply(t,o)}},{key:"$AF3",value:function(e){}},{key:"$AF4",value:function(e){}},{key:"$AF5",value:function(e){e.stopPropagation()}},{key:"$AF6",value:function(e){}},{key:"$AF7",value:function(e){}},{key:"$AF8",value:function(e){}}]),o=c=k,c.$$events=["$AF1","onScroll","$AF4","$AF5","$AF6","$AF7","$AF8"],c.$$componentPath="pages/new_member/member_center/member_center",t=o,t=Object(u.a)([Object(h.inject)("user"),h.observer],t),Component(n(0).default.createComponent(t,!0))},530:function(e,t,n){e.exports=n.p+"pages/new_member/member_center/member_center.wxml"}},[[3510,0,1,2,4,3]]]); 
 			}); 	require("pages/new_member/member_center/member_center.js");
 		__wxRoute = 'pages/new_member/privilege/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/privilege/index.js';	define("pages/new_member/privilege/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[724],{1761:function(e,t,n){n(531)},1762:function(e,t,n){},3511:function(e,t,n){n.r(t),n(1761),t=n(2);var i,a,r,l=n.n(t),c=(t=n(8),n.n(t)),s=(t=n(5),n.n(t)),o=(t=n(6),t=n.n(t),n(3)),d=n.n(o),p=(o=n(9),n.n(o)),u=(o=n(7),o=n.n(o),n(15)),g=n(0),m=n.n(g),f=n(20),v=n(4),b=n(19),I=n(11),_=n(104),h=n(13),x=n(90),y=n(73),S=n(52),w=n(138),$=n(12),P=(n(1762),{}.requestSubscribeMessage);function j(){var e,t,n=this;s()(this,j);for(var i=arguments.length,a=Array(i),r=0;r<i;r++)a[r]=arguments[r];return(t=e=d()(this,(t=j.__proto__||Object.getPrototypeOf(j)).call.apply(t,[this].concat(a)))).$usedState=["anonymousState__temp35","cateCard","loopArray1172","loopArray1173","loopArray1174","loopArray1175","scrollItemId","data","titleIndex","swiperSelIndex","swiperData","cardIndex","showAddMaterialBtn","isSubBtn","anonymousState__temp2","subTitle","vip2IsUnlock","curLevel","benefitData","materialData","hasAccept","user"],e.config={disableScroll:!1,usingComponents:{}},e.imgTips=function(e){return"1030004"===e||"2010003"===e},e.componentDidMount=c()(l.a.mark((function e(){return l.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:case"end":return e.stop()}}),e,n)}))),e.onAlipaySub=function(e){var t=e.ids,n=(e=e.other||{}).type,i=void 0===n?"":n,a=e.func;P({entityIds:t,callback(e){var n=this;return c()(l.a.mark((function r(){var c;return l.a.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:e.success&&0<(c=t.filter((function(t){return"accept"===e[t]}))).length&&"complete"===i&&a&&a(c);case 1:case"end":return n.stop()}}),r,n)})))()}})},e.getData=c()(l.a.mark((function t(){var i,a;return l.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=e.getPrivilegeNoArr(),t.next=3,Object(_.d)(i);case 3:a=void 0===(a=(i=t.sent).data)?[]:a,0===i.code&&e.setState({benefitData:a});case 6:case"end":return t.stop()}}),t,n)}))),e.getMaterialStatus=c()(l.a.mark((function t(){var i,a,r,c,s,o,d=0<arguments.length&&void 0!==arguments[0]?arguments[0]:"";return l.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:i=void 0===(i=(a=((a=e.props.user)||{}).userInfo).user_main_id)?0:i,a=a.id,r="weapp",c=e.dateFormate("YYYY-mm-dd HH:MM:SS",new Date),d&&[1030003,1040001].includes(Number(d))?(e.setState({showAddMaterialBtn:!0}),t.next=18):t.next=8;break;case 8:return t.prev=8,t.next=11,Object(_.b)("1010004"===d?"1010015":d||"1010008",r,c,0,a,i);case 11:s=(o=t.sent).code,o=o.data,0===s&&o&&e.setState({materialData:o,showAddMaterialBtn:!0}),t.next=18;break;case 16:t.prev=16,t.t0=t.catch(8);case 18:case"end":return t.stop()}}),t,n,[[8,16]])}))),e.dateFormate=function(e,t){var n,i,a={"Y+":t.getFullYear().toString(),"m+":(t.getMonth()+1).toString(),"d+":t.getDate().toString(),"H+":t.getHours().toString(),"M+":t.getMinutes().toString(),"S+":t.getSeconds().toString()};for(i in a)(n=new RegExp("("+i+")").exec(e))&&(e=e.replace(n[1],1==n[1].length?a[i]:a[i].padStart(n[1].length,"0")));return e},e.handleTitleOnClick=function(t){var n=0;e.state.data.map((function(e,i){i<t&&(n+=i=e.card.length)})),e.setState({titleIndex:t,cardIndex:0,swiperSelIndex:n,scrollItemId:"scroll-"+t})},e.onSwiperChange=function(t){var n=(l=e.state).data,i=(l=l.swiperData)[t=t.detail.current].section,a=n.findIndex((function(e){return e.id===i})),r=l[t].code,l=n[a].card.findIndex((function(e){return e.code===r}));[1010008,1010004,1010001,1030003,1040001].includes(Number(r))&&e.getMaterialStatus(r),e.setState({titleIndex:a,cardIndex:l,swiperSelIndex:t,scrollItemId:"scroll-"+a})},e.onTransition=function(t){var n,i,a,r=void 0===(r=(t.detail||{}).dx)?0:r,l=(a=e.state).titleIndex,c=a.cardIndex,s=(a=a.data)[l].card.length;0===c&&0!==l&&r<-20&&e.flag?(e.flag=!1,setTimeout((function(){e.flag=!0}),2e3),n=l-1,e.setState({cardIndex:0}),setTimeout((function(){e.setState({titleIndex:n,scrollItemId:"scroll-"+n})}),300)):c===s-1&&l!==a.length-1&&20<r&&e.flag&&(e.flag=!1,setTimeout((function(){e.flag=!0}),2e3),i=l+1,e.setState({cardIndex:0}),setTimeout((function(){e.setState({titleIndex:i,scrollItemId:"scroll-"+i})}),300))},e.isBtnFun=function(t,n,i,a,r,l){return(2<r||i&&e.isBalance("1010008",t))&&"5"===l&&"1010008"===n||!("1010001"!==n||!e.isBalance("1010001",t,!0))||"1040001"===n&&e.isBalance("1040001",t,!0)||"1030003"===n&&(5===r||i)||"1010004"===n&&e.isBalance("1010015",t)&&1===a},e.isBalance=function(t,n){var i=2<arguments.length&&void 0!==arguments[2]&&arguments[2];return!!e.cardToUseBalanceItem(t,n)&&(i?0<parseInt(e.cardToUseBalanceItem(t,n).balance):0<parseInt(e.cardToUseBalanceItem(t,n).blackcardBanace))},e.cardToUseBalanceItem=function(e,t){return t.find((function(t){return t.benefitNo===e}))},e.customComponents=[],d()(e,t)}i=g.Component,o()(j,i),t()(j,[{key:"_constructor",value:function(e){p()(j.prototype.__proto__||Object.getPrototypeOf(j.prototype),"_constructor",this).call(this,e),this.flag=!0,this.headerH=0,this.experienceCardArr=["1020003","1030004","1010004","1010005","1010001","1030003","1040001","1020001"],this.expingArr=["1020003","1030004","1030003"],this.noNumExpArr=["1020003","1030004","1030003","2010003","1010004","1040001"],this.noHighLight=["1010002","1010001"],this.state={scrollItemId:"scroll-0",titleIndex:0,cardIndex:0,curLevel:1,benefitData:[],swiperData:[],swiperSelIndex:0,materialData:null,hasAccept:!1,showAddMaterialBtn:!1,data:[{id:"0",name:"外卖特权",color:"#C9A25D",card:[{section:"0",title:"周一免配送费",code:"1010007",des:"从VIP.1开始，每周一可享1次免配送费特权（配送订单内商品金额需满29元）",img:Object(I.c)("/img/my/privilege/take1_new.png",-1),privilege:[{level:"1-5",des:"VIP.1至VIP.黑卡：均享每周一免配送费",times:"1次"}]}]},{id:"1",name:"升级礼遇",color:"#C9A25D",card:[{section:"1",title:"升级礼",code:"2010001",des:"从VIP.1升至更高等级时，将获得相应的升级礼",img:Object(I.c)("/img/my/privilege/upgrade_new.png",-1),privilege:[{level:2,des:"升至VIP.2：限定饮品9折券",times:""},{level:3,des:"升至VIP.3：第二杯半价券*1+免配送券*1",times:""},{level:4,des:"升至VIP.4：买一赠一券*1+免配送券*1",times:""},{level:5,des:"升至VIP.黑卡：赠饮券*1+优先券*1",times:""}]}]},{id:"2",name:"一起喝特权",color:"#C9A25D",card:[{section:"2",title:"周四随机立减",code:"1010003",des:"从VIP.2开始，每周四发起包含3人及以上的「一起喝」订单，首笔订单享随机立减特权",img:Object(I.c)("/img/my/privilege/pingdan1_new.png",-1),privilege:[{level:"2-5",des:"VIP.2至VIP.黑卡：每周四首单随机立减"}]},{section:"2",title:"免配送费",code:"1010002",des:"从VIP.3开始，发起包含3人及以上的「一起喝」订单，享免配送费特权",img:Object(I.c)("/img/my/privilege/pingdan2_new.png",-1),privilege:[{level:3,des:"VIP.3：免配送费",times:"1次"},{level:4,des:"VIP.4：免配送费",times:"2次"},{level:5,des:"VIP.黑卡：免配送费",times:"4次"}]},{section:"2",title:"随机赠免",code:"1010004",des:function(){return"从VIP.4开始，发起包含2人及以上的「一起喝」订单，享随机赠免特权。VIP.4赠饮金额不超过35元，VIP.黑卡免单金额不超过50元,"+(1===(0<arguments.length&&void 0!==arguments[0]?arguments[0]:0)?"7天体验卡限周四使用,免单金额不超过25元":"")},img:Object(I.c)("/img/my/privilege/pingdan3_new.png",-1),privilege:[{level:4,des:"VIP.4：随机1杯赠饮",times:"1次"},{level:5,des:"VIP.黑卡：随机1人免单",times:"1次"}],getTip:function(e,t,n,i){var a="";return 5===e?0===i?a="已激活"+t+"，可额外体验1次（剩余"+parseInt(n)+"次）":1===i&&(a="已激活"+t+"，可在周四额外体验1次（剩余"+parseInt(n)+"次）"):0===i?a="已激活"+t+"，可体验1次（剩余"+parseInt(n)+"次）":1===i&&(a="已激活"+t+"，可在周四体验1次（剩余"+parseInt(n)+"次）"),a}}]},{id:"3",name:"生日特权",color:"#C9A25D",card:[{section:"3",title:"生日额外成长值",code:"2010002",des:"从VIP.3开始，在生日当天消费额外赠送成长值（生日当天首笔订单可享）",img:Object(I.c)("/img/my/privilege/birth1_new.png",-1),privilege:[{level:3,des:"VIP.3：生日当天消费，额外赠送5%成长值"},{level:4,des:"VIP.4：生日当天消费，额外赠送10%成长值"},{level:5,des:"VIP.黑卡：生日当天消费，额外赠送15%成长值"}]},{section:"3",title:"生日饮茶有礼",code:"1010006",des:"从VIP.3开始，生日当天下单可享生日饮茶特权，特权从生日当天起，有效期7天。赠饮优惠金额不超过35元，VIP.黑卡整单优惠金额不超过50元。",img:Object(I.c)("/img/my/privilege/birth2_new.png",-1),privilege:[{level:3,des:"VIP.3：生日单品5折特权",times:"1次"},{level:4,des:"VIP.4：生日整单优先+赠饮1杯",times:"1次"},{level:5,des:"VIP.黑卡：生日整单优先+整单优惠",times:"1次"}]}]},{id:"5",name:"茶饮专属",color:"#C9A25D",card:[{section:"5",title:"周二免费加倍果肉",code:"1010008",des:"从VIP.3开始，每周二可在茶饮中选择添加任意一款小料（如爆多加倍果肉），结算时小料金额将被减免（仅限当日首单茶饮加料，免1个最高加料金额）",img:Object(I.c)("/img/my/privilege/tea_material_free.png",-1),privilege:[{level:"3-5",des:"VIP.3至VIP黑卡：每周二免费加倍果肉",times:"1次"}],getTip:function(e,t,n){return e<3?"已激活"+t+"，可体验1次":"已激活"+t+"，可额外体验1次"}},{section:"5",title:"新品优先制作",code:"1010001",des:"从VIP4开始，购买新品，享优先制作特权（订单含1杯及以上新品，整单均可享）",img:Object(I.c)("/img/my/privilege/tea_new.png",-1),privilege:[{level:4,des:"VIP.4：新品优先制作",times:"1次"},{level:5,des:"VIP.黑卡：新品优先制作",times:"3次"}]}]},{id:"6",name:"礼品卡特权",color:"#C9A25D",card:[{section:"6",title:"喜卡专属卡面",code:"1030003",des:"从VIP.4开始，可购买等级专属喜卡卡面",img:Object(I.c)("/img/my/privilege/gift_card1_new.png",-1),privilege:[{level:"4-5",des:"VIP.4至VIP.黑卡：喜卡专属卡面购买"}]},{section:"6",title:"喜卡专属折扣",code:"1040001",des:"从VIP.4开始，购买喜卡可享专属折扣",img:Object(I.c)("/img/my/privilege/gift_card2_new.png",-1),privilege:[{level:4,des:"VIP.4：95折（等级有效期内累计购买金额不超过1000元时）",times:"1次"},{level:5,des:"VIP.黑卡：92折（等级有效期内累计购买金额不超过1000元时）",times:"1次"}],getTip:function(e,t,n,i,a,r){return 4===t&&4===e?"已激活，剩余额度"+(i-a)+"元":"已激活"+n+"，可享"+(r?"100":"200")+"元92折购卡额度，剩余额度"+(5===t?i:a)+"元"}}]},{id:"7",name:"黑卡专属",color:"#C9A25D",card:[{section:"7",title:"繁忙点单通道",code:"1020001",des:"成为黑卡贵宾后，当门店制茶繁忙小程序无法正常下单茶饮时，VIP.黑卡仍可正常点单制作",img:Object(I.c)("/img/my/privilege/black_card1_new.png",-1),privilege:[{level:5,des:"VIP.黑卡：繁忙点单通道",times:"3次/月"}]},{section:"7",title:"特权体验卡",code:"1030001",des:"成为黑卡贵宾后，可向好友赠送2张「黑卡特权体验卡」。好友在体验周期内（30天）可使用部分VIP.黑卡特权",img:Object(I.c)("/img/my/privilege/black_card2_new.png",-1),privilege:[{level:5,des:"VIP.黑卡：黑卡特权体验卡",times:"2张"}]}]}]},this.$$refs=new m.a.RefsArray}},{key:"componentWillMount",value:(r=c()(l.a.mark((function e(){var t,n,i,a,r,c,s=this;return l.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:t=void 0===(i=(n=this.$router.params).initIndex)?"0":i,n=void 0===(i=n.cardIndex)?"0":i,i=((i=(i=this.props.user||{}).memberExpInfo)||{}).level,a=this.state.data,r=parseInt(n),a.map((function(e,n){e=e.card.length,n<parseInt(t)&&(r+=e)})),c=[],a.map((function(e){c=c.concat(e.card)})),this.setState({titleIndex:parseInt(t),cardIndex:parseInt(n),curLevel:i,swiperData:c,swiperSelIndex:r},(function(){s.getData(),s.getMaterialStatus()})),setTimeout((function(){s.setState({scrollItemId:"scroll-"+t})}),300),h.a.postUserBase({type:"show",eventId:"8.148.3.1",data:{level_id:i}});case 11:case"end":return e.stop()}}),e,this)}))),function(){return r.apply(this,arguments)})},{key:"componentWillUnmount",value:function(){this.alipayListener&&this.alipayListener.remove()}},{key:"getPrivilegeNoArr",value:function(){var e=[];return this.state.data.map((function(t){t.card.map((function(t){t&&t.code&&e.push(t.code)}))})),e.push("1010005"),e.push("1010015"),e}},{key:"jumpToVipExperience",value:function(){var e=((this.props.user||{}).memberExpInfo||{}).level;m.a.navigateTo({url:v.u.vipExperience}),h.a.postUserBase({type:"click",eventId:"8.148.3.2",data:{level_id:e}})}},{key:"onClickMaterialPrivilegeBtn",value:(a=c()(l.a.mark((function e(t,n){var i,a,r,s,o,d,p,u,g,f,b=this;return l.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=this.state.materialData){e.next=3;break}return e.abrupt("return");case 3:a=void 0===(s=(o=this.props.user.userInfo).user_main_id)?0:s,r=o.id,s=i.available,o=i.subscribed,d=this.dateFormate("YYYY-mm-dd HH:MM:SS",new Date),p="weapp",n||s?(u=v.u.index,e.t0=t,e.next="1010015"===e.t0?14:"1040001"===e.t0||"1030003"===e.t0?16:19):e.next=22;break;case 14:return u=v.u.index,e.abrupt("break",21);case 16:return m.a.navigateTo({url:u=v.u.giftCard}),e.abrupt("break",21);case 19:return m.a.switchTab({url:u,fail:function(){m.a.navigateTo({url:u})}}),e.abrupt("break",21);case 21:return e.abrupt("return");case 22:return g={1010008:w.a.addMaterial,1010015:w.a.addMaterial,1010001:w.a.newProduct},e.next=25,Object(S.b)(g[t]);case 25:f=e.sent,o||Object(S.f)(g[t],{type:"complete",func:(()=>{var e=c()(l.a.mark((function e(n){var i;return l.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(0<(i=f.filter((function(e){return"accept"===n[e]}))).length)return e.next=6,Object(y.d)({templateId:i});e.next=10;break;case 6:return e.next=8,Object(_.l)(t,p,d,0,r,a);case 8:b.getMaterialStatus(t),$.a.showToast({title:"已订阅特权使用提醒"});case 10:case"end":return e.stop()}}),e,b)})));return function(t){return e.apply(this,arguments)}})()});case 27:case"end":return e.stop()}}),e,this)}))),function(e,t){return a.apply(this,arguments)})},{key:"getSubTitle",value:function(){var e=this.state.titleIndex;return 1===e?"升级权益":6===e?"等级权益":"等级特权"}},{key:"_createMaterialPrivilegeBtnData",value:function(e){var t=this;return function(e){var n=1<arguments.length&&void 0!==arguments[1]?arguments[1]:0,i=(a=(t.props||{}).user.memberExpInfo||{}).level,a=a.isExperience,r=(c=t.state.materialData||{}).available,l=c.subscribed,c=c.used,s=!!n&&0<parseInt(n.balance),o="1040001"===e&&s||"1030003"===e&&(5===i||a);return t.$AF0=function(){return t.onClickMaterialPrivilegeBtn("1010004"===e?"1010015":e,o)},{anonymousState__temp:Object(g.internal_inline_style)({color:r||!l||o?"#FEFFFA":"#333"}),available:r,subscribed:l,isGoUse:o,used:c}}}},{key:"dealExpTipLable",value:function(e,t,n,i,a,r,l,c){var s="";if(e){switch(t){case"1010008":s=l.getTip(r,a?"7天特权体验卡":"30天特权体验卡",i,a);break;case"1010004":case"1010015":s=l.getTip(r,a?"7天特权体验卡":"30天特权体验卡",n,a);break;case"1020001":s="已激活"+(a?"7天特权体验卡":"30天特权体验卡")+"， 可"+(5===r?"额外":"")+"体验1次 (剩余"+i+"次)";break;case"1040001":s=l.getTip(c,r,a?"7天特权体验卡":"30天特权体验卡",i,n,a);break;default:s="已激活"+(a?"7天特权体验卡":"30天特权体验卡")+"，体验中"}return s}}},{key:"_createData",value:function(){var e=this,t=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),n=(s=this.__state).cardIndex,i=s.data,a=s.titleIndex,r=s.curLevel,l=s.benefitData,c=void 0===(c=s.swiperData)?[]:c,s=void 0!==(s=s.showAddMaterialBtn)&&s,o=(u=(this.__props.user||{}).memberExpInfo||{}).level,d=u.isExperience,p=u.bcardExperienceType,u=l.find((function(e){return"1030001"===e.benefitNo})),m=(u=!!u&&Boolean(u.clearIs)&&0<parseInt(u.balance),i[a].card),f=this.getSubTitle(),v=this.isBtnFun(l,_=m[n].code,d,p,o,i[a].id),_=s&&v?this._createMaterialPrivilegeBtnData(t+"cdgjzzzzzz")(m[n].code,this.cardToUseBalanceItem(m[n].code,l)):null,h=(this.$AF1=function(){},s=Object(g.internal_inline_style)({height:Object(x.e)()?Object(b.j)(176)+"px":Object(b.j)(108)+"px"}),t=i.map((function(e,t){return{$LS__temp4:"scrollHeader"+t,$original:(e={$original:Object(g.internal_get_original)(e)}).$original}})),c=c.map((function(e,t){var n=(e={$original:Object(g.internal_get_original)(e)}).$original.code,i=!1,a=l.find((function(e){return e.benefitNo===n})),c=((a="1010004"===n&&(a=l.find((function(e){return"1010005"===e.benefitNo})),4!==r||d||(a=l.find((function(e){return"1010004"===e.benefitNo}))),1===d)?l.find((function(e){return"1010015"===e.benefitNo})):a)&&(i=Boolean(a.clearIs)),t+="cardSwiper",Object(I.h)(e.$original.img)),s=Object(I.h)(Object(I.c)("/img/my/member_benefits/club.png",-1)),o="1010004"===e.$original.code?e.$original.des(p):e.$original.des;return{code:n,isValible:i,findItem:a,$LS__temp6:t,$LS__temp8:c,$LS__temp10:s,$LS__temp12:o,$original:e.$original}})),m[n].privilege?m[n].privilege.map((function(t,c){t={$original:Object(g.internal_get_original)(t)};var s,p,u,f,v="#666666",b=i[a].card[n].code,I=t.$original.level,_="string"==typeof I,h=void 0,x=(b&&(h=l.find((function(e){return e.benefitNo===b})),"1010004"===b&&(h=l.find((function(e){return"1010005"===e.benefitNo})),4===o&&4===I&&1!==d&&(h=l.find((function(e){return"1010004"===e.benefitNo}))),1===d)&&4!==I&&(h=l.find((function(e){return"1010015"===e.benefitNo}))),"1010008"===b&&(h=l.find((function(e){return"1010008"===e.benefitNo})))),s=h?parseInt(h.balance):0,p=h&&null!=h.blackcardBanace?parseInt(h.blackcardBanace):null,u=!!h&&Boolean(h.clearIs)&&Boolean(h.showBalanceIs),f=!h||Boolean(h.clearIs),!1),y=!1,S=(0===d||!_&&(5===I&&(y=!0),1!==d)||(y=!0),(I===o||y&&!e.noHighLight.includes(b)&&m[n].privilege.length===c+1||y&&I===o&&e.noHighLight.includes(b))&&(x=!0),f||(x=!1),1===a&&(x=!0),_&&(S=I.split("-"),r>=parseInt(S[0]))&&r<=parseInt(S[1])&&(x=!0),(I===o||"string"==typeof I)&&u&&t.$original.times&&!p&&(s||0===s&&!p&&"1010005"!==b)||I===o&&4===o&&s&&"1040001"===b),w=m[n].privilege?"cate"+c:null,$=m[n].privilege?Object(g.internal_inline_style)({color:x?v:"#cacaca",fontWeight:x?500:400}):null,P=m[n].privilege?t.$original.des.split("：")[0]:null,j=m[n].privilege?Object(g.internal_inline_style)({backgroundColor:x?v:"#cacaca"}):null,k=m[n].privilege?Object(g.internal_inline_style)({color:x?v:"#cacaca",fontWeight:x?500:400}):null,V=m[n].privilege?t.$original.des.split("：")[1]:null,O=t.$original.times&&"1040001"!==b?Object(g.internal_inline_style)({color:x?v:"#cacaca",fontWeight:x?500:400}):null,A=S?Object(g.internal_inline_style)({display:"flex"}):null,T=h&&u&&y&&(p||0===p&&0===s&&"1020001"===b||e.noNumExpArr.includes(b))&&c+1===m[n].privilege.length?Object(g.internal_inline_style)({display:"flex"}):null,B=h&&u&&y&&(p||0===p&&0===s&&"1020001"===b||e.noNumExpArr.includes(b))&&c+1===m[n].privilege.length?Object(g.internal_inline_style)({color:x||y?"#666":"#ddd"}):null,L=h&&u&&y&&(p||0===p&&0===s&&"1020001"===b||e.noNumExpArr.includes(b))&&c+1===m[n].privilege.length?e.dealExpTipLable(h.showBalanceIs,h.benefitNo,p,s,h.benefitExperienceType,o,i[a].card[n],I):null;return c=h&&u&&y&&(p||0===p&&0===s&&"1020001"===b||e.noNumExpArr.includes(b))&&c+1===m[n].privilege.length,{color:v,code:b,pLevel:I,isMerge:_,leftTimes:s,vipLeftTimes:p,isVisible:u,isLock:f,findItem:h,isHighLight:x,isExp:y,isShowNomalExpLabel:S,$LS__temp14:w,$LS__temp16:$,$LS__temp18:P,$LS__temp20:j,$LS__temp22:k,$LS__temp24:V,$LS__temp26:O,$LS__temp28:A,$LS__temp30:T,$LS__temp32:B,$LS__temp34:L,$LS__temp41:c,$original:t.$original}})):[]),y=m.map((function(e,t){return e={$original:Object(g.internal_get_original)(e)},{$LS__temp37:"indicator"+t,$LS__temp39:Object(g.internal_inline_style)({backgroundColor:n===t?"#343434":"#c2c2c2"}),$original:e.$original}}));return Object.assign(this.__state,{anonymousState__temp35:s,cateCard:m,loopArray1172:t,loopArray1173:c,loopArray1174:h,loopArray1175:y,isSubBtn:v,anonymousState__temp2:_,subTitle:f,vip2IsUnlock:u}),this.__state}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){}}]),i=o=j,o.$$events=["$AF0","handleTitleOnClick","onSwiperChange","$AF1","jumpToVipExperience"],o.$$componentPath="pages/new_member/privilege/index",t=i,t=Object(u.a)([Object(f.inject)("user"),f.observer],t),Component(n(0).default.createComponent(t,!0))},531:function(e,t,n){e.exports=n.p+"pages/new_member/privilege/index.wxml"}},[[3511,0,1,2,3]]]); 
 			}); 	require("pages/new_member/privilege/index.js");
 		__wxRoute = 'pages/new_member/new_privilege/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/new_privilege/index.js';	define("pages/new_member/new_privilege/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[702],{1763:function(e,t,n){n(532)},1764:function(e,t,n){},304:function(e,t,n){e.exports=(()=>{var e="millisecond",t="second",n="minute",r="hour",i="day",a="week",s="month",o="quarter",u="year",c="date",l="Invalid Date",f=/^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/,d=/\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g,p={name:"en",weekdays:"Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),months:"January_February_March_April_May_June_July_August_September_October_November_December".split("_"),ordinal:function(e){var t=["th","st","nd","rd"],n=e%100;return"["+e+(t[(n-20)%10]||t[n]||t[0])+"]"}},h=function(e,t,n){var r=String(e);return!r||r.length>=t?e:""+Array(t+1-r.length).join(n)+e},g={s:h,z:function(e){e=-e.utcOffset();var t=Math.abs(e),n=Math.floor(t/60);return t%=60,(e<=0?"+":"-")+h(n,2,"0")+":"+h(t,2,"0")},m:function e(t,n){var r,i,a;return t.date()<n.date()?-e(n,t):(r=12*(n.year()-t.year())+(n.month()-t.month()),a=n-(i=t.clone().add(r,s))<0,t=t.clone().add(r+(a?-1:1),s),+(-(r+(n-i)/(a?i-t:t-i))||0))},a:function(e){return e<0?Math.ceil(e)||0:Math.floor(e)},p:function(l){return{M:s,y:u,w:a,d:i,D:c,h:r,m:n,s:t,ms:e,Q:o}[l]||String(l||"").toLowerCase().replace(/s$/,"")},u:function(e){return void 0===e}},m="en",$={},v=($[m]=p,"$isDayjsObject"),b=function(e){return e instanceof w||!(!e||!e[v])},y=function e(t,n,r){var i;if(!t)return m;if("string"==typeof t){var a=t.toLowerCase();if($[a]&&(i=a),n&&($[a]=n,i=a),n=t.split("-"),!i&&1<n.length)return e(n[0])}else $[a=t.name]=t,i=a;return!r&&i&&(m=i),i||!r&&m},_=function(e,t){return b(e)?e.clone():((t="object"==typeof t?t:{}).date=e,t.args=arguments,new w(t))},S=g,w=(S.l=y,S.i=b,S.w=function(e,t){return _(e,{locale:t.$L,utc:t.$u,x:t.$x,$offset:t.$offset})},(()=>{function p(e){this.$L=y(e.locale,null,!0),this.parse(e),this.$x=this.$x||e.x||{},this[v]=!0}var h=p.prototype;return h.parse=function(e){this.$d=(()=>{var t=e.date,n=e.utc;if(null===t)return new Date(NaN);if(S.u(t))return new Date;if(!(t instanceof Date||"string"!=typeof t||/Z$/i.test(t))){var r,i,a=t.match(f);if(a)return r=a[2]-1||0,i=(a[7]||"0").substring(0,3),n?new Date(Date.UTC(a[1],r,a[3]||1,a[4]||0,a[5]||0,a[6]||0,i)):new Date(a[1],r,a[3]||1,a[4]||0,a[5]||0,a[6]||0,i)}return new Date(t)})(),this.init()},h.init=function(){var e=this.$d;this.$y=e.getFullYear(),this.$M=e.getMonth(),this.$D=e.getDate(),this.$W=e.getDay(),this.$H=e.getHours(),this.$m=e.getMinutes(),this.$s=e.getSeconds(),this.$ms=e.getMilliseconds()},h.$utils=function(){return S},h.isValid=function(){return!(this.$d.toString()===l)},h.isSame=function(e,t){return e=_(e),this.startOf(t)<=e&&e<=this.endOf(t)},h.isAfter=function(e,t){return _(e)<this.startOf(t)},h.isBefore=function(e,t){return this.endOf(t)<_(e)},h.$g=function(e,t,n){return S.u(e)?this[t]:this.set(n,e)},h.unix=function(){return Math.floor(this.valueOf()/1e3)},h.valueOf=function(){return this.$d.getTime()},h.startOf=function(e,o){var l=this,f=!!S.u(o)||o,d=(o=S.p(e),function(e,t){return t=S.w(l.$u?Date.UTC(l.$y,t,e):new Date(l.$y,t,e),l),f?t:t.endOf(i)}),p=function(e,t){return S.w(l.toDate()[e].apply(l.toDate("s"),(f?[0,0,0,0]:[23,59,59,999]).slice(t)),l)},h=this.$W,g=this.$M,m=this.$D,$="set"+(this.$u?"UTC":"");switch(o){case u:return f?d(1,0):d(31,11);case s:return f?d(1,g):d(0,g+1);case a:var v=(h<(v=this.$locale().weekStart||0)?h+7:h)-v;return d(f?m-v:m+(6-v),g);case i:case c:return p($+"Hours",0);case r:return p($+"Minutes",1);case n:return p($+"Seconds",2);case t:return p($+"Milliseconds",3);default:return this.clone()}},h.endOf=function(e){return this.startOf(e,!1)},h.$set=function(a,o){a=S.p(a);var l=((f={})[i]=(l="set"+(this.$u?"UTC":""))+"Date",f[c]=l+"Date",f[s]=l+"Month",f[u]=l+"FullYear",f[r]=l+"Hours",f[n]=l+"Minutes",f[t]=l+"Seconds",f[e]=l+"Milliseconds",f[a]),f=a===i?this.$D+(o-this.$W):o;return a===s||a===u?((o=this.clone().set(c,1)).$d[l](f),o.init(),this.$d=o.set(c,Math.min(this.$D,o.daysInMonth())).$d):l&&this.$d[l](f),this.init(),this},h.set=function(e,t){return this.clone().$set(e,t)},h.get=function(e){return this[S.p(e)]()},h.add=function(e,t){var n=this,r=function(t){var r=_(n);return S.w(r.date(r.date()+Math.round(t*e)),n)};return e=Number(e),(t=S.p(t))===s?this.set(s,this.$M+e):t===u?this.set(u,this.$y+e):t===i?r(1):t===a?r(7):(r={minute:6e4,hour:36e5,second:1e3}[t]||1,t=this.$d.getTime()+e*r,S.w(t,this))},h.subtract=function(e,t){return this.add(-1*e,t)},h.format=function(e){var t,n,r,i,a,s,o,u,c,f,p=this,h=this.$locale();return this.isValid()?(t=e||"YYYY-MM-DDTHH:mm:ssZ",n=S.z(this),r=this.$H,i=this.$m,a=this.$M,s=h.weekdays,o=h.months,u=function(e,n,r,i){return e&&(e[n]||e(p,t))||r[n].slice(0,i)},c=function(e){return S.s(r%12||12,e,"0")},f=(e=h.meridiem)||function(e,t,n){return e=e<12?"AM":"PM",n?e.toLowerCase():e},t.replace(d,(function(e,t){return t||(()=>{switch(e){case"YY":return String(p.$y).slice(-2);case"YYYY":return S.s(p.$y,4,"0");case"M":return a+1;case"MM":return S.s(a+1,2,"0");case"MMM":return u(h.monthsShort,a,o,3);case"MMMM":return u(o,a);case"D":return p.$D;case"DD":return S.s(p.$D,2,"0");case"d":return String(p.$W);case"dd":return u(h.weekdaysMin,p.$W,s,2);case"ddd":return u(h.weekdaysShort,p.$W,s,3);case"dddd":return s[p.$W];case"H":return String(r);case"HH":return S.s(r,2,"0");case"h":return c(1);case"hh":return c(2);case"a":return f(r,i,!0);case"A":return f(r,i,!1);case"m":return String(i);case"mm":return S.s(i,2,"0");case"s":return String(p.$s);case"ss":return S.s(p.$s,2,"0");case"SSS":return S.s(p.$ms,3,"0");case"Z":return n}return null})()||n.replace(":","")}))):h.invalidDate||l},h.utcOffset=function(){return 15*-Math.round(this.$d.getTimezoneOffset()/15)},h.diff=function(e,c,l){var f,d=this,p=(c=S.p(c),_(e)),h=6e4*(p.utcOffset()-this.utcOffset()),g=this-p,m=function(){return S.m(d,p)};switch(c){case u:f=m()/12;break;case s:f=m();break;case o:f=m()/3;break;case a:f=(g-h)/6048e5;break;case i:f=(g-h)/864e5;break;case r:f=g/36e5;break;case n:f=g/6e4;break;case t:f=g/1e3;break;default:f=g}return l?f:S.a(f)},h.daysInMonth=function(){return this.endOf(s).$D},h.$locale=function(){return $[this.$L]},h.locale=function(e,t){var n;return e?(n=this.clone(),(e=y(e,t,!0))&&(n.$L=e),n):this.$L},h.clone=function(){return S.w(this.$d,this)},h.toDate=function(){return new Date(this.valueOf())},h.toJSON=function(){return this.isValid()?this.toISOString():null},h.toISOString=function(){return this.$d.toISOString()},h.toString=function(){return this.$d.toUTCString()},p})()),I=w.prototype;return _.prototype=I,[["$ms",e],["$s",t],["$m",n],["$H",r],["$W",i],["$M",s],["$y",u],["$D",c]].forEach((function(e){I[e[1]]=function(t){return this.$g(t,e[0],e[1])}})),_.extend=function(e,t){return e.$i||(e(t,w,_),e.$i=!0),_},_.locale=y,_.isDayjs=b,_.unix=function(e){return _(1e3*e)},_.en=$[m],_.Ls=$,_.p={},_})()},3512:function(e,t,n){n.r(t),n(1763),t=n(1);var r,i=n.n(t),a=(t=n(2),n.n(t)),s=(t=n(8),n.n(t)),o=(t=n(5),n.n(t)),u=(t=n(6),t=n.n(t),n(3)),c=n.n(u),l=(u=n(9),n.n(u)),f=(u=n(7),u=n.n(u),n(15)),d=n(0),p=n.n(d),h=n(104),g=n(4),m=n(13),$=n(73),v=n(12),b=n(33),y=n.n(b),_=n(138),S=n(52),w=(b=n(20),n(304)),I=n.n(w),D=(n(1764),{1:"立即使用",2:"已订阅特权使用提醒",3:"已使用，订阅下周特权提醒",4:"权益可用时提醒我",5:"去赠送好友",6:"查看详情",7:"去设置生日，激活特权"});function M(){var e,t,n=this;o()(this,M);for(var r,i=arguments.length,u=Array(i),l=0;l<i;l++)u[l]=arguments[l];return(t=e=c()(this,(t=M.__proto__||Object.getPrototypeOf(M)).call.apply(t,[this].concat(u)))).$usedState=["current","loopArray1156","loopArray1157","loopArray1158","data","swiperData","scrollItemId","titleIndex","swiperSelectIndex","isFirstTab","isSendPrivilegeBtn","btnName","isPrivilegeBtn","anonymousState__temp3","user"],e.config={disableScroll:!1,usingComponents:{},backgroundColor:"#FEFFFA"},e.getPrivilegeDetailInfoApiParams=function(){var e=Object(S.c)();return e?{subscribeTemplateNew:(e=e.filter((function(e){return 25===e.type||26===e.type})))[1]&&e[1].value[0]||"",subscribeTemplateWeekly:e[0]&&e[0].value[0]||""}:null},e.postPrivilegeDetailInfoApi=s()(a.a.mark((function t(){var r,i,s;return a.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=e.getPrivilegeDetailInfoApiParams()){t.next=3;break}return t.abrupt("return");case 3:return v.a.showLoading({title:"加载中"}),t.next=6,Object(h.k)(r);case 6:if(s=t.sent,v.a.hideLoading(),i=s.code,s=s.data,0===i)return e.setState({data:s}),t.abrupt("return",s);t.next=12;break;case 12:return t.abrupt("return",null);case 13:case"end":return t.stop()}}),t,n)}))),e.handlePrivilegeDetailInfo=(r=s()(a.a.mark((function t(r){var i,s,o,u,c;return a.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:i=void 0===(o=(s=e.$router.params).initIndex)?"0":o,s=void 0===(o=s.cardIndex)?"0":o,o=((o=(o=e.props.user||{}).memberExpInfo)||{}).level,u=[],c=parseInt(s),r.forEach((function(e,t){var n=e.benefitVos.length;t<parseInt(i)&&(c+=n),e.benefitVos.forEach((function(t){t.benefitType=e.benefitBlackIs,t.privilege.forEach((function(e){return e.clearIs=t.clearIs}))})),u=u.concat(e.benefitVos)})),e.setState({swiperData:u,titleIndex:parseInt(i),swiperSelectIndex:c,scrollItemId:"scroll-"+parseInt(i)}),e.mondayBuriedPoint(parseInt(i),c),m.a.postUserBase({type:"show",eventId:"8.148.3.1",data:{level_id:o,privilege_content:c+1}});case 9:case"end":return t.stop()}}),t,n)}))),function(e){return r.apply(this,arguments)}),e.updateSwiperData=function(){e.postPrivilegeDetailInfoApi().then((function(t){var n=[];t.forEach((function(e){e.benefitVos.forEach((function(t){return t.benefitType=e.benefitBlackIs})),n=n.concat(e.benefitVos)})),e.setState({swiperData:n})}))},e.handleTabClick=function(t){var n=e.state.data,r=0;n&&n.map((function(e,n){n<t&&(r+=n=e.benefitVos.length)})),e.setState({titleIndex:t,swiperSelectIndex:r,scrollItemId:"scroll-"+t}),e.mondayBuriedPoint(t,r)},e.onSwiperChange=function(t){t=t.detail.current;var n=(i=e.state).data,r=(i=i.swiperData)&&i[t].benefitNo,i=n&&i&&n.findIndex((function(e){return!!e.benefitVos.find((function(e){return e.benefitNo===r}))}));e.setState({titleIndex:i,swiperSelectIndex:t,scrollItemId:"scroll-"+i}),e.mondayBuriedPoint(i,t)},e.mondayBuriedPoint=function(e,t){0===e&&0===t&&(e="8.313.4.3",1!==I()().day()&&(e="8.313.4.4"),m.a.postUserBase({type:"show",eventId:e}))},e.dateFormate=function(e,t){var n,r,i={"Y+":t.getFullYear().toString(),"m+":(t.getMonth()+1).toString(),"d+":t.getDate().toString(),"H+":t.getHours().toString(),"M+":t.getMinutes().toString(),"S+":t.getSeconds().toString()};for(r in i)(n=new RegExp("("+r+")").exec(e))&&(e=e.replace(n[1],1==n[1].length?i[r]:i[r].padStart(n[1].length,"0")));return e},e.getBtnName=function(e,t){e=D[e]||"";var n=I()().day();return"1010007"===t?1===n?"立即领券":"":e},e.customComponents=["HeyteaImage"],c()(e,t)}w=d.Component,u()(M,w),t()(M,[{key:"_constructor",value:function(e){l()(M.prototype.__proto__||Object.getPrototypeOf(M.prototype),"_constructor",this).call(this,e),this.isClearIs=!1,this.state={data:[],swiperData:[],titleIndex:0,scrollItemId:"scroll-0",swiperSelectIndex:0},this.$$refs=new p.a.RefsArray}},{key:"componentDidMount",value:function(){var e=this;this.postPrivilegeDetailInfoApi().then((function(t){t&&e.handlePrivilegeDetailInfo(t)}))}},{key:"componentDidShow",value:function(){var e=(t=this.state).swiperData,t=t.swiperSelectIndex;e&&e[t]&&[1,5,6].includes(e[t].btnType)&&this.postPrivilegeDetailInfoApi()}},{key:"jumpToVipExperience",value:function(e){var t=((this.props.user||{}).memberExpInfo||{}).level;p.a.navigateTo({url:g.u.vipExperience}),m.a.postUserBase("1030003"===e?{type:"click",eventId:"8.209.3.1"}:{type:"click",eventId:"8.148.3.2",data:{level_id:t}})}},{key:"onClickMaterialPrivilegeBtn",value:(r=s()(a.a.mark((function e(t,n,r){var i,o,u,c,l,f,d,b,y,w=this;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=void 0===(u=(d=(d=this.props.user).userInfo).user_main_id)?0:u,o=d.id,u=1===n,d=2===n,c=[3,4].includes(4),d)return e.abrupt("return");e.next=8;break;case 8:if(l=this.dateFormate("YYYY-mm-dd HH:MM:SS",new Date),f="weapp","1010006"===t)return e.abrupt("return",p.a.navigateTo({url:g.u.personProfile}));e.next=12;break;case 12:if("1010007"===t)return d=r.getCouponPage,m.a.postUserBase({type:"click",eventId:"8.313.4.3"}),e.abrupt("return",p.a.navigateTo({url:d}));e.next=17;break;case 17:if(u)return["1030003","1040001"].includes(t)?(p.a.navigateTo({url:g.u.giftCard}),"1030003"===t&&m.a.postUserBase({type:"click",eventId:"8.209.3.1"})):p.a.switchTab({url:g.u.index}),e.abrupt("return");e.next=20;break;case 20:return b={1010007:_.a.addMaterial,1010008:_.a.addMaterial,1010003:_.a.addMaterial,1010001:_.a.newProduct},e.next=23,Object(S.b)(b[t]);case 23:y=e.sent,c&&Object(S.f)(b[t],{type:"complete",func:(()=>{var e=s()(a.a.mark((function e(n){var r;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(0<(r=y.filter((function(e){return"accept"===n[e]}))).length)return e.next=6,Object($.d)({templateId:r});e.next=10;break;case 6:return e.next=8,Object(h.l)(t,f,l,0,o,i);case 8:w.updateSwiperData(),v.a.showToast({title:"已订阅特权使用提醒"});case 10:case"end":return e.stop()}}),e,w)})));return function(t){return e.apply(this,arguments)}})()});case 25:case"end":return e.stop()}}),e,this)}))),function(e,t,n){return r.apply(this,arguments)})},{key:"_createMaterialPrivilegeBtnData",value:function(e){var t=this;return function(e,n,r){var i,a=2===e;return n?(i=y()("privilege-bottom-share-view",a&&"privilege-bottom-share-view-invalid"),t.$AF0=function(){return t.onClickMaterialPrivilegeBtn(r.benefitNo,e,r)},{anonymousState__temp:i,anonymousState__temp2:Object(d.internal_inline_style)({color:a?"#333":"#FEFFFA"}),btnName:n}):null}}},{key:"_createData",value:function(){var e=this,t=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),n=(o=this.__state).data,r=(l=o.swiperData)[o.swiperSelectIndex],a=r?r.benefitNo:"",s="scroll-0"===o.scrollItemId,o="",u=(a=void 0,!1),c=(r&&(o=this.getBtnName(r.btnType,r.benefitNo),a=[5,6].includes(r.btnType),u=[1,2,3,4,7].includes(r.btnType)),u?this._createMaterialPrivilegeBtnData(t+"cddfzzzzzz")(r.btnType,o,r):null),l=(this.$AF1=function(){},this.$AF2=function(){return e.jumpToVipExperience(r.benefitNo)},n=n.map((function(e,t){return{$LS__temp5:"scrollHeader"+t,$original:(e={$original:Object(d.internal_get_original)(e)}).$original}})),l.map((function(e,n){var r=!!(e={$original:Object(d.internal_get_original)(e)}).$original.benefitType,a=n+"cardSwiper",s=y()("privilege-card-title",r&&"golden"),o=y()("privilege-card-des",r&&"golden"),u=(n=Object(d.genCompid)(t+"cddgzzzzzz"+n,!0),(n=i()(n,2))[0]);return d.propsManager.set({className:"privilege-card-img",mode:"scaleToFill",src:e.$original.backImgUrl},n=n[1],u),{isBlackTab:r,$LS__temp7:a,$LS__temp9:s,$LS__temp11:o,$compid__3085:n,$original:e.$original}}))),f=r?r.privilege.map((function(e,t){var n=!!(e={$original:Object(d.internal_get_original)(e)}).$original.balanceDesc,i=!e.$original.clearIs;return{isHighLight:n,isLock:i,$LS__temp13:r?"cate"+t:null,$LS__temp15:r?y()("privilege-des-view",s&&"firstTab"):null,$LS__temp17:r&&s?y()("privilege-vip",i&&"isLock"):null,$LS__temp19:r&&s?Object(d.internal_inline_style)({color:n?"#000":i?"#cacaca":"#666",fontWeight:400}):null,$LS__temp21:r?Object(d.internal_inline_style)({color:n?"#000":"#cacaca",fontWeight:n?500:400}):null,$LS__temp23:e.$original.benefitCount?Object(d.internal_inline_style)({color:n?"#000":"#cacaca",fontWeight:n?500:400}):null,$original:e.$original}})):[];return Object.assign(this.__state,{current:r,loopArray1156:n,loopArray1157:l,loopArray1158:f,isFirstTab:s,isSendPrivilegeBtn:a,btnName:o,isPrivilegeBtn:u,anonymousState__temp3:c}),this.__state}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){}},{key:"$AF2",value:function(e){}}]),w=u=M,u.$$events=["$AF0","handleTabClick","onSwiperChange","$AF1","$AF2"],u.$$componentPath="pages/new_member/new_privilege/index",t=w,t=Object(f.a)([Object(b.inject)("user"),b.observer],t),Component(n(0).default.createComponent(t,!0))},532:function(e,t,n){e.exports=n.p+"pages/new_member/new_privilege/index.wxml"}},[[3512,0,1,2,3]]]); 
 			}); 	require("pages/new_member/new_privilege/index.js");
 		__wxRoute = 'pages/new_member/vip_experience/vip_experience';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/vip_experience/vip_experience.js';	define("pages/new_member/vip_experience/vip_experience.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[749],{1765:function(e,t,a){a(533)},1766:function(e,t,a){},3513:function(e,t,a){a.r(t),a(1765),t=a(1);var i=a.n(t),n=(t=a(2),a.n(t)),o=(t=a(8),a.n(t)),c=(t=a(5),a.n(t)),s=(t=a(6),t=a.n(t),a(3)),r=a.n(s),d=(s=a(9),a.n(s)),p=(s=a(7),s=a.n(s),a(15)),u=a(0),l=a.n(u),m=a(20),v=a(14),g=a(28),_=a(4),h=a(11),f=a(158),b=a(13),S=(a(1766),_.c.routes);function C(){var e,t,a=this;c()(this,C);for(var i,s,d=arguments.length,p=Array(d),u=0;u<d;u++)p[u]=arguments[u];return(t=e=r()(this,(t=C.__proto__||Object.getPrototypeOf(C)).call.apply(t,[this].concat(p)))).$usedState=["anonymousState__temp2","anonymousState__temp3","$compid__3004","$compid__3005","$compid__3006","$compid__3007","$compid__3008","$compid__3009","$compid__3010","$compid__3011","$compid__3012","$compid__3013","$compid__3014","$compid__3015","anonymousState__temp","isReceiveArg","bcardName","cardCountGiving","headerOpacity","show_header","vipDetail","givingNum","sendCode","showShareModal","MaintainResDatas","showTipModal","curTab","cardsData","givingInfoVO","isReceive","cardSelectVisible","activeCardNo","isActiveSuccessModel","activeExpireTime","mode","user"],e.config={navigationBarTitleText:"",navigationBarBackgroundColor:"#FEFFFA",titleBarColor:"#FEFFFA",navigationBarTextStyle:"white",allowsBounceVertical:"NO",navigationStyle:"custom",transparentTitle:"always",titlePenetrate:"YES"},e.getVipDetail=(s=o()(n.a.mark((function t(i){var o,c,s,r=1<arguments.length&&void 0!==arguments[1]?arguments[1]:"";return n.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,Object(f.c)(i);case 3:o=(s=t.sent).code,c=s.data,s=s.msg,0===o&&c?e.setState({cardsData:c.list&&0<c.list.length?c.list:[],isReceive:c.isReceive,givingInfoVO:c.givingInfoVO||{},activeCardNo:r||(c.list&&0<c.list.length&&c.list[1]&&c.list[1].bcardList?c.list[1].bcardList[0].cardNo:"")},(function(){})):l.a.showToast({title:s,icon:"none"}),t.next=11;break;case 8:t.prev=8,t.t0=t.catch(0);case 11:case"end":return t.stop()}}),t,a,[[0,8]])}))),function(e){return s.apply(this,arguments)}),e.checkSendModal=function(){var t=(i=e.state).curTab,a=(i=i.cardsData[t]).cardCountCanGive,i=void 0===(i=i.bcardList)?[]:i;0===t?i&&i[0]&&e.setState({activeCardNo:t=i[0].cardNo},(function(){e.postVipSend()})):0!==a&&(1<a?e.setState({cardSelectVisible:!0,mode:1}):i&&i[0]&&e.setState({activeCardNo:t=i[0].cardNo},(function(){e.postVipSend()})))},e.cancelSend=o()(n.a.mark((function t(){var i,o;return n.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,i=e.state.activeCardNo,t.next=5,Object(f.d)(i);case 5:o=(i=t.sent).msg,0===i.code?(e.setState({sendCode:""}),e.getVipDetail()):l.a.showToast({title:o,icon:"none"}),t.next=13;break;case 10:t.prev=10,t.t0=t.catch(0);case 13:case"end":return t.stop()}}),t,a,[[0,10]])}))),e.setCurTab=function(t){e.setState({curTab:t})},e.postVipSend=o()(n.a.mark((function t(){var i,o,c,s;return n.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=e.state.activeCardNo,o=e.computedRandom(),t.next=4,Object(f.f)({cardNo:i,givingNo:o});case 4:c=(o=t.sent).data,s=o.msg,0===o.code&&c?(e.setState({sendCode:c,showShareModal:!0}),e.getVipDetail("",i)):l.a.showToast({title:s,icon:"none"});case 7:case"end":return t.stop()}}),t,a)}))),e.receiveVipCard=o()(n.a.mark((function t(){var i,o,c,s;return n.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(i=e.state.sendCode){t.next=3;break}return t.abrupt("return");case 3:return t.next=5,Object(f.e)(i);case 5:o=(s=t.sent).code,c=s.data,s=s.msg,0===o&&c?setTimeout((function(){l.a.showToast({title:"特权体验卡领取激活成功",icon:"none",duration:1e3,success:function(){setTimeout((function(){l.a.navigateTo({url:S.newMemberCenter+"?current=4"})}),2e3)}})}),1e3):(l.a.showToast({title:s,icon:"none",duration:2e3}),e.getVipDetail(i));case 8:case"end":return t.stop()}}),t,a)}))),e.clkSelfActiveFun=function(){var t=e.state,a=t.curTab;1===a&&0!==(a=t.cardsData[1].cardCountCanGive)&&(1<a?e.setState({cardSelectVisible:!0,mode:0}):e.selfAction())},e.selfAction=function(){var t=(t=e.state).cardsData[1].bcardList,a=(0<arguments.length&&void 0!==arguments[0]?arguments[0]:"")||t[0].cardNo;e.closeSelectModal(),l.a.showModal({content:"是否激活7天特权体验卡",cancelText:"取消",cancelColor:"#111111",confirmText:"确定激活",confirmColor:"#DDA25E",complete:function(t){t.confirm&&e.postSelfAction(a)}})},e.postSelfAction=(i=o()(n.a.mark((function t(i){var o,c,s;return n.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=3,Object(f.g)(i);case 3:s=(c=t.sent).code,o=c.msg,c=c.data,0===s&&c?(e.setState({isActiveSuccessModel:!0,activeExpireTime:s=c.expireTime}),e.getVipDetail("",i)):l.a.showToast({icon:"none",title:o});case 6:case"end":return t.stop()}}),t,a)}))),function(e){return i.apply(this,arguments)}),e.changeActiveCardNo=function(t){e.setState({activeCardNo:t})},e.onCloseSuccessModal=function(){e.setState({isActiveSuccessModel:!1}),e.init()},e.init=function(){var t=(a=e.$router.params||"").sendCode,a=a.tab,i=e.state.showShareModal;(0,e.props.user.fetchMemberExpInfo)(),t&&(e.setState({sendCode:t}),b.a.postUserBase({type:"show",eventId:"8.152.1.5"})),a&&e.setState({curTab:Number(a)}),i||e.getVipDetail(t),e.setState({isActiveSuccessModel:!1}),b.a.postUserBase({type:"show",eventId:"8.152.1.1"})},e.computedRandom=function(){var t=e.props.user.userInfo.id,a=(1e4*Math.random()).toFixed(0);return t=t+(new Date).getTime()+a,e.setState({givingNum:t}),t},e.isXr=function(){return g.a.checkIsIPhoneXSeries},e.toSendRecord=function(){e.props.user.userInfo.is_guest?e.clkGuestCard():l.a.navigateTo({url:S.vipExperienceGiveRecord}),b.a.postUserBase({type:"click",eventId:"8.152.1.2"})},e.clkGuestCard=function(){var t=e.state.sendCode;(0,e.props.user.checkLoginPipeline)({triggerPath:S.vipExperience,loginCallBack:function(){e.getVipDetail(t)}})},e.toInfo=function(){(0,v.a.checkLoginPipeline)({triggerPath:S.my,loginCallBack:function(){l.a.navigateTo({url:S.personProfile})}},!1)},e.back=function(){0<arguments.length&&void 0!==arguments[0]&&arguments[0]?l.a.switchTab({url:S.home}):l.a.navigateBack()},e.toggleTip=function(){e.setState({showTipModal:!e.state.showTipModal})},e.sysStatusHeight=function(){var e=(g.a.getSysInfo()||{}||{}).statusBarHeight;return void 0===e?38:e},e.onShareAppMessage=function(){var t=(a=e.state).curTab,a=a.sendCode,i=Object(h.c)("/img/new_member/vip_experience/vip_share_card_"+(t?"7":"30")+"_02.png",-1);return{title:"送你一张黑卡贵宾特权体验卡",path:S.vipExperience+"?sendCode="+a+"&tab="+t,imageUrl:i,bgImgUrl:i}},e.closeSelectModal=function(){e.setState({cardSelectVisible:!1})},e.customComponents=["LoginWrapper","VipUser","TabComponent","Card","SendingFloat","VipInfo","RuleIntro","VipBottom","ShareModal","HtModal","CardSelectModal","ActiveSuccessModal","Navbar"],r()(e,t)}_=u.Component,s()(C,_),t()(C,[{key:"_constructor",value:function(e){d()(C.prototype.__proto__||Object.getPrototypeOf(C.prototype),"_constructor",this).call(this,e),this.state={headerOpacity:0,show_header:!1,vipDetail:{gaveNum:0,givingNum:0,iconStatus:2,red:!1,remark:"体验卡可赠送好友，抢先体验黑卡特权",sendImg:null,sender:!0,senderName:null,btnStatus:0,title:""},givingNum:"",sendCode:"",showShareModal:!1,MaintainResDatas:null,showTipModal:!1,curTab:0,cardsData:[],givingInfoVO:{},isReceive:!1,cardSelectVisible:!1,activeCardNo:"",isActiveSuccessModel:!1,activeExpireTime:"",mode:0},this.$$refs=new l.a.RefsArray}},{key:"componentWillMount",value:function(){l.a.hideShareMenu()}},{key:"componentDidShow",value:function(){this.init()}},{key:"_createData",value:function(){var e=this,t=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),a=Object(u.genCompid)(t+"$compid__3004"),n=(a=i()(a,2))[0],o=(a=a[1],Object(u.genCompid)(t+"$compid__3005")),c=(o=i()(o,2))[0],s=(o=o[1],Object(u.genCompid)(t+"$compid__3006")),r=(s=i()(s,2))[0],d=(s=s[1],Object(u.genCompid)(t+"$compid__3007")),p=(d=i()(d,2))[0],l=(d=d[1],Object(u.genCompid)(t+"$compid__3008")),m=(l=i()(l,2))[0],v=(l=l[1],Object(u.genCompid)(t+"$compid__3009")),g=(v=i()(v,2))[0],_=(v=v[1],Object(u.genCompid)(t+"$compid__3010")),h=(_=i()(_,2))[0],f=(_=_[1],Object(u.genCompid)(t+"$compid__3011")),b=(f=i()(f,2))[0],C=(f=f[1],Object(u.genCompid)(t+"$compid__3012")),T=(C=i()(C,2))[0],M=(C=C[1],Object(u.genCompid)(t+"$compid__3013")),w=(M=i()(M,2))[0],$=(M=M[1],Object(u.genCompid)(t+"$compid__3014")),x=($=i()($,2))[0],y=($=$[1],Object(u.genCompid)(t+"$compid__3015")),k=(y=i()(y,2))[0],O=(y=y[1],(V=this.__props.user).userInfo.is_guest),N=(V=V.memberExpInfo).level,V=V.isExperience,D=(q=this.__state).givingInfoVO,A=q.showShareModal,j=q.showTipModal,I=q.curTab,R=q.cardsData,E=q.cardSelectVisible,F=q.isReceive,B=q.isActiveSuccessModel,P=q.activeExpireTime,G=q.mode,L=q.activeCardNo,z=(J=D||{}).sendImg,H=J.senderName,U=J.bcardType,J=J.senderBenefitType,W=void 0===(W=(X=R[I]||{}).bcardName)?"":W,X=void 0===(X=X.cardCountGiving)?0:X,q=this._createHeaderData(t+"cciizzzzzz")(),Y=(t=R&&R[I]||{},function(t){e.setState({showShareModal:t})});return u.propsManager.set({identityPath:S.vipExperience,onReLoad:this.init},a,n),F&&u.propsManager.set({avatar_url:z||"",name:H||"",isGiverExp:J},o,c),F||u.propsManager.set({curTab:I,setCurTab:this.setCurTab,cardsData:R},s,r),u.propsManager.set({curTab:I,setCurTab:this.setCurTab,isReceive:F,level:N,total:R.length,cardTypeRecive:U},d,p),W&&X&&!F&&u.propsManager.set({cardName:W,sendingNum:X},l,m),u.propsManager.set({sender:F,cardTypeRecive:U,curTab:I},v,g),u.propsManager.set({curTab:I,sender:F,cardTypeRecive:U},_,h),u.propsManager.set({sendFun:this.checkSendModal,postVipSend:this.postVipSend,recieveFun:this.receiveVipCard,selfActiveFun:this.clkSelfActiveFun,clkInfoFun:this.toggleTip,isSend:F,isExperience:V,level:N,curCardData:t,givingInfoVO:D,curTab:I,cardTypeRecive:U,isGuest:O,clkGuestCard:this.clkGuestCard},f,b),u.propsManager.set({showShareModal:A,cardNo:L,shareIndex:0,cancelSend:this.cancelSend,toggleModal:Y},C,T),u.propsManager.set({visible:j,backgroundColor:"rgba:(0,0,0,0.5)"},M,w),u.propsManager.set({onClose:this.closeSelectModal,cardData:R&&R[1],visible:E&&1===I,mode:G,selfActive:this.selfAction,shareCard:this.postVipSend,changeActiveNo:this.changeActiveCardNo},$,x),u.propsManager.set({visible:B,activeExpireTime:P,onClose:this.onCloseSuccessModal},y,k),Object.assign(this.__state,{anonymousState__temp2:t,anonymousState__temp3:Y,$compid__3004:a,$compid__3005:o,$compid__3006:s,$compid__3007:d,$compid__3008:l,$compid__3009:v,$compid__3010:_,$compid__3011:f,$compid__3012:C,$compid__3013:M,$compid__3014:$,$compid__3015:y,anonymousState__temp:q,isReceiveArg:F,bcardName:W,cardCountGiving:X}),this.__state}},{key:"_createHeaderData",value:function(e){return function(){var t=Object(u.genCompid)(e+"$compid__3016"),a=(t=i()(t,2))[0],n=(t=t[1],1===l.a.getCurrentPages().length);return u.propsManager.set({isHome:n,bgColor:"#202020",isPosition:!0,isPadding:!0},t,a),{$compid__3016:t}}}}]),_=s=C,s.$$events=["toggleTip"],s.$$componentPath="pages/new_member/vip_experience/vip_experience",t=_,t=Object(p.a)([Object(m.inject)("user"),m.observer],t),Component(a(0).default.createComponent(t,!0))},533:function(e,t,a){e.exports=a.p+"pages/new_member/vip_experience/vip_experience.wxml"}},[[3513,0,1,2,3]]]); 
 			}); 	require("pages/new_member/vip_experience/vip_experience.js");
 		__wxRoute = 'pages/new_member/vip_experience/give_record/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/vip_experience/give_record/index.js';	define("pages/new_member/vip_experience/give_record/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[745],{1767:function(e,t,n){n(534)},1768:function(e,t,n){},3514:function(e,t,n){n.r(t),n(1767),t=n(27);var r=n.n(t),a=(t=n(2),n.n(t)),i=(t=n(8),n.n(t)),o=(t=n(1),n.n(t)),c=(t=n(5),n.n(t)),s=(t=n(6),t=n.n(t),n(3)),u=n.n(s),p=(s=n(9),n.n(s)),m=(s=n(7),s=n.n(s),n(0)),l=n.n(m),d=n(158),f=n(11),_=n(14),g=n(20),b=n(4),v=(n(1768),b.c.routes),h=b.c.hosts.cdn,x=function(e){return["rgba(210, 172, 115, 1)","rgba(210, 172, 115, 1)","rgba(0, 0, 0, 0.6)","rgba(0, 0, 0, 0.4)","rgba(0, 0, 0, 0.4)","rgba(210, 172, 115, 1)"][e]},y={0:"立即激活"},$={0:"立即赠送",1:"取消赠送"},w={0:"黑卡特权发放",1:"活动奖励发放"},O=[{value:0,label:"我获得"},{value:1,label:"我送出"}];function T(){var e,t;c()(this,T);for(var n=arguments.length,r=Array(n),a=0;a<n;a++)r[a]=arguments[a];return(t=e=u()(this,(e=T.__proto__||Object.getPrototypeOf(T)).call.apply(e,[this].concat(r)))).$usedState=["anonymousState__temp3","loopArray1149","loopArray1150","$compid__3039","curTab","tabs","len","records","fromTxtArray","remarks"],e.$AF0Map={},e.$AF1Map={},e.customComponents=["ShareModal"],u()(e,t)}b=l.a.Component,s()(T,b),t()(T,[{key:"_constructor",value:function(e){p()(T.prototype.__proto__||Object.getPrototypeOf(T.prototype),"_constructor",this).call(this,e),this.$$refs=new l.a.RefsArray}},{key:"_createData",value:function(){var e,t,n,c,s,u=this,p=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),g=(p=Object(m.genCompid)(p+"$compid__3039"),(p=o()(p,2))[0]),b=(p=p[1],Object(m.useState)([])),T=(b=o()(b,2))[0],j=b[1],A=(b=Object(m.useState)(0),(b=o()(b,2))[0]),S=b[1],M=(b=Object(m.useState)(""),(b=o()(b,2))[0]),F=b[1],k=(b=Object(m.useState)(!1),(b=o()(b,2))[0]),E=b[1],N=(b=Object(m.useState)(0),(b=o()(b,2))[0]),C=b[1],I=(b=Object(m.useState)(""),(b=o()(b,2))[0]),K=b[1],L=(b=Object(m.useState)(0),(b=o()(b,2))[0]),D=b[1],B=(b=_.a.memberExpInfo).level,P=b.isExperience,z={0:{txt:"前"+(P||5===B?"可赠送":"可激活"),timeKey:"activationEndTime"},1:{txt:"前可赠送",timeKey:"activationEndTime"},2:{txt:"激活时间",timeKey:"receiveTime"},3:{txt:"过期时间",timeKey:"activationEndTime"},4:{txt:"失效时间",timeKey:"disableTime"},5:{txt:"前可赠送",timeKey:"activationEndTime"}},J=(Object(m.useEffect)((function(){l.a.setNavigationBarTitle({title:"体验卡记录"}),R(A)}),[A]),Object(m.useShareAppMessage)((function(e){if("button"===e.from)return e=Object(f.c)("/img/new_member/vip_experience/vip_share_card_"+(L?"7":"30")+".png",-1),{title:"送你一张黑卡会员特权体验卡",path:v.vipExperience+"?sendCode="+I,imageUrl:e,bgImgUrl:e}})),e=i()(a.a.mark((function e(t){return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Object(d.b)({status:t});case 2:return e.abrupt("return",e.sent.data);case 7:case"end":return e.stop()}}),e,u)}))),function(t){return e.apply(this,arguments)}),R=(t=i()(a.a.mark((function e(t){return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,J(t);case 2:j(e.sent);case 6:case"end":return e.stop()}}),e,u)}))),function(e){return t.apply(this,arguments)}),U=function(e,t,n,r){1===t?q(e,n):5===t?Q(e,n,r):0===t&&W(e,n)},q=(n=i()(a.a.mark((function e(t,n){var i,o;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Object(d.d)(t);case 2:o=(i=e.sent).code,i=i.msg,0===o?(l.a.showToast({icon:"none",title:"取消赠送成功"}),R(A),(o=[].concat(r()(T)))[n].state=2,o[n].remark=z[2],j(o)):l.a.showToast({icon:"none",title:i});case 5:case"end":return e.stop()}}),e,u)}))),function(e,t){return n.apply(this,arguments)}),G=function(){var e=_.a.userInfo.id,t=(1e4*Math.random()).toFixed(0);return e+(new Date).getTime()+t},H=(c=i()(a.a.mark((function e(t){var n,r,i;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=G(),e.next=3,Object(d.f)({cardNo:t,givingNo:n});case 3:r=(n=e.sent).data,i=n.msg,0===n.code&&r?(V(!0),K(r),R(A)):l.a.showToast({title:i,icon:"none"});case 6:case"end":return e.stop()}}),e,u)}))),function(e){return c.apply(this,arguments)}),Q=function(e,t,n){D(n),F(e),C(t),H(e)},V=function(e){E(e)},W=function(e,t){l.a.showModal({content:"是否激活7天特权体验卡",cancelText:"取消",cancelColor:"#111111",confirmText:"确定激活",confirmColor:"#DDA25E",success:function(t){t.confirm&&X(e)}})},X=(s=i()(a.a.mark((function e(t){var n,r,i;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Object(d.g)(t);case 2:n=(i=e.sent).code,r=i.msg,i=i.data,0===n&&i?(R(A),l.a.showToast({icon:"none",title:"激活成功"})):l.a.showToast({icon:"none",title:r});case 5:case"end":return e.stop()}}),e,u)}))),function(e){return s.apply(this,arguments)}),Y=Array.isArray(T)?T.length:0,Z=(b=Y?null:Object(f.c)("img/common/a-gift-none4-v2.png"),O.map((function(e,t){var n="records-tab-"+(e={$original:Object(m.internal_get_original)(e)}).$original.value;return u.$AF0Map[t="cdaez"+t]=function(e){return function(){S(e)}}(e.$original.value),{$LS__temp2:n,_$indexKey:t,$original:e.$original}}))),ee=Y?T.map((function(e,t){var n=(b=(e={$original:Object(m.internal_get_original)(e)}).$original).activationEndTime,r=b.cardName,a=b.cardNo,i=b.cardType,o=b.currentCardFrom,c=b.expireTime,s=b.receiveTime,p=b.senderName,l=b.senderImg,d=b.receiverName,_=b.receiverImg,g=b.status,b=b.expireIs,v=2===o,w=0===g||1===g||5===g,O=e.$original[z[g].timeKey],T=[0,1,5].includes(g),j=5===g||1===g?$:y,S=0===A&&0===b&&2===g,M=Y?Object(f.c)(h+"/img/new_member/vip_experience2/vip-expirence-"+(0===i?"301":"7")+"-preview02.png",-1):null,F=Y&&v?Object(m.internal_inline_style)({marginRight:"4rpx"}):null,k=Y&&v?Object(f.c)(""+((0===A?l:_)||"img/new_member/vip_experience/default-head-record.png"),-1):null,E=Y?Object(m.internal_inline_style)({color:x(g)}):null,N=Y?1===A?"已送出":function(e){return["可激活",1<arguments.length&&void 0!==arguments[1]&&arguments[1]||5===e?"赠送中":"","已激活","已过期","已失效","可赠送"][arguments[2]]}(B,Boolean(P),g):null,C="cdafz"+t;return u.$AF1Map[C]=function(){return U(a,g,t,i)},{activationEndTime:n,cardName:r,cardNo:a,cardType:i,currentCardFrom:o,expireTime:c,receiveTime:s,senderName:p,senderImg:l,receiverName:d,receiverImg:_,status:g,expireIs:b,isSend:v,isSufixTxt:w,time:O,isBtn:T,btnTxt:j,isExp:S,$LS__temp5:M,$LS__temp7:F,$LS__temp9:k,$LS__temp11:E,$LS__temp13:N,_$indexKey2:C,$original:e.$original}})):[];return m.propsManager.set({showShareModal:k,cardNo:M,shareIndex:N,cancelSend:q,toggleModal:V},p,g),Object.assign(this.__state,{anonymousState__temp3:b,loopArray1149:Z,loopArray1150:ee,$compid__3039:p,curTab:A,tabs:O,len:Y,records:T,fromTxtArray:w,remarks:z}),this.__state}},{key:"$AF0",value:function(e){for(var t,n=arguments.length,r=Array(1<n?n-1:0),a=1;a<n;a++)r[a-1]=arguments[a];return this.$AF0Map[e]&&(t=this.$AF0Map)[e].apply(t,r)}},{key:"$AF1",value:function(e){for(var t,n=arguments.length,r=Array(1<n?n-1:0),a=1;a<n;a++)r[a-1]=arguments[a];return this.$AF1Map[e]&&(t=this.$AF1Map)[e].apply(t,r)}}]),b=s=T,s.$$events=["$AF0","$AF1"],s.$$componentPath="pages/new_member/vip_experience/give_record/index",t=b,Object(g.inject)("user")(Object(g.observer)(t)),Component(n(0).default.createComponent(t,!0))},534:function(e,t,n){e.exports=n.p+"pages/new_member/vip_experience/give_record/index.wxml"}},[[3514,0,1,2,3]]]); 
 			}); 	require("pages/new_member/vip_experience/give_record/index.js");
 		__wxRoute = 'pages/new_member/student_member/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/student_member/index.js';	define("pages/new_member/student_member/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[730],{1769:function(e,t,n){n(535)},1770:function(e,t,n){},3515:function(e,t,n){n.r(t),n(1769),t=n(2);var o=n.n(t),a=(t=n(8),n.n(t)),s=(t=n(1),n.n(t)),c=(t=n(5),n.n(t)),i=(t=n(6),t=n.n(t),n(3)),u=n.n(i),r=(i=n(9),n.n(i)),p=(i=n(7),i=n.n(i),n(0)),m=n.n(p),b=n(20),_=n(4),l=n(14),d=n(166),f=n(13),y=n(11),g=n(120),h=n(26),S=n(110),v=n(67),k=n(47),j=n(36),w=n(45),O=n(29),$=n(133),x=n(44),A=n(19),F=n(153),T=n(84),C=n(87),P=n(55),M=n(60),B=(n(1770),n(224)),I=_.c.hosts.cdn,R=_.c.routes,U=x.b.hasSafeArea;function L(){var e,t;c()(this,L);for(var n=arguments.length,o=Array(n),a=0;a<n;a++)o[a]=arguments[a];return(t=e=u()(this,(e=L.__proto__||Object.getPrototypeOf(L)).call.apply(e,[this].concat(o)))).config={navigationStyle:"custom",transparentTitle:"always",titlePenetrate:"YES",navigationBarTitleText:"学子卡",navigationBarBackgroundColor:"#000000",usingComponents:{"student-verify":"plugin://studentVerify/verify"},componentPlaceholder:{AlipayStudentCertification:"View"},disableScroll:!0},e.$usedState=["anonymousState__temp3","anonymousState__temp4","anonymousState__temp5","anonymousState__temp6","anonymousState__temp7","anonymousState__temp8","anonymousState__temp9","anonymousState__temp10","anonymousState__temp11","anonymousState__temp12","anonymousState__temp13","anonymousState__temp14","anonymousState__temp15","anonymousState__temp16","anonymousState__temp17","anonymousState__temp18","anonymousState__temp19","anonymousState__temp20","anonymousState__temp21","anonymousState__temp22","anonymousState__temp23","anonymousState__temp24","anonymousState__temp25","anonymousState__temp26","anonymousState__temp27","anonymousState__temp29","$compid__3086","$compid__3087","$compid__3088","$compid__3089","$compid__3090","$compid__3091","$compid__3092","$compid__3093","$compid__3094","$compid__3095","$compid__3096","isShowWxStdVerify","isLoading","stdStatus","showStdFissionBanner","identityEntrancePic","showBoast","authenticatePack","couponStatus","countDownTime","showShareEnrty","isVR","is_guest","showVRBootom","bubbleTxt","showToAuthorizeTip","anonymousState__temp","identityType","showWeChatGuidePop","anonymousState__temp2","couponLimitData","days"],e.customComponents=["LoginWrapperV2","Navbar","UrgentNotice","MainBox","Countdownbox","CouponLimitModal","AuthReactModel","SubscribeModal","HtModal"],u()(e,t)}_=m.a.Component,i()(L,_),t()(L,[{key:"_constructor",value:function(e){r()(L.prototype.__proto__||Object.getPrototypeOf(L.prototype),"_constructor",this).call(this,e),this.$$refs=new m.a.RefsArray}},{key:"_createData",value:function(){var e,t,n,c,i,u,r,b=this,_=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),L=Object(p.genCompid)(_+"$compid__3086"),E=(L=s()(L,2))[0],N=(L=L[1],Object(p.genCompid)(_+"$compid__3087")),D=(N=s()(N,2))[0],V=(N=N[1],Object(p.genCompid)(_+"$compid__3088")),z=(V=s()(V,2))[0],H=(V=V[1],Object(p.genCompid)(_+"$compid__3089")),G=(H=s()(H,2))[0],Y=(H=H[1],Object(p.genCompid)(_+"$compid__3090")),W=(Y=s()(Y,2))[0],q=(Y=Y[1],Object(p.genCompid)(_+"$compid__3091")),J=(q=s()(q,2))[0],Z=(q=q[1],Object(p.genCompid)(_+"$compid__3092")),K=(Z=s()(Z,2))[0],Q=(Z=Z[1],Object(p.genCompid)(_+"$compid__3093")),X=(Q=s()(Q,2))[0],ee=(Q=Q[1],Object(p.genCompid)(_+"$compid__3094")),te=(ee=s()(ee,2))[0],ne=(ee=ee[1],Object(p.genCompid)(_+"$compid__3095")),oe=(ne=s()(ne,2))[0],ae=(ne=ne[1],Object(p.genCompid)(_+"$compid__3096")),se=(ae=s()(ae,2))[0],ce=(ae=ae[1],l.a.studentInfo.identityType),ie=l.a.fetchMemberInfo,ue=l.a.setUser,re=(le=l.a.userInfo).is_guest,pe=le.phone,me=le.user_main_id,be=(le=Object(p.useRouter)()).path,_e=le.params,le=Object(p.useState)(0),de=(le=s()(le,2))[0],fe=le[1],ye=(le=Object(p.useState)(null),(le=s()(le,2))[0]),ge=le[1],he=(le=Object(p.useState)(null),(le=s()(le,2))[0]),Se=le[1],ve=(le=Object(p.useState)(0),(le=s()(le,2))[0]),ke=le[1],je=(le=Object(p.useState)(!1),(le=s()(le,2))[0]),we=le[1],Oe=(le=Object(p.useState)(!1),(le=s()(le,2))[0]),$e=le[1],xe=(le=Object(p.useState)(!1),(le=s()(le,2))[0]),Ae=le[1],Fe=(le=Object(p.useState)(!1),(le=s()(le,2))[0]),Te=le[1],Ce=(le=Object(p.useState)(!1),(le=s()(le,2))[0]),Pe=le[1],Me=(le=Object(p.useState)(null),(le=s()(le,2))[0]),Be=le[1],Ie=(le=Object(p.useState)(!1),(le=s()(le,2))[1]),Re=(le=Object(p.useState)([]),(le=s()(le,2))[1]),Ue=(le=Object(p.useState)(""),(le=s()(le,2))[1]),Le=(le=Object(p.useState)(!1),le=(le=s()(le,2))[0],Object(p.useState)(!1)),Ee=(Le=s()(Le,2))[0],Ne=Le[1],De=(Le=Object(p.useState)(!1),(Le=s()(Le,2))[0]),Ve=Le[1],ze=(Le=Object(p.useState)(!0),(Le=s()(Le,2))[0]),He=Le[1],Ge=(Le=Object(p.useState)(""),(Le=s()(Le,2))[0]),Ye=Le[1],We=(Le=Object(p.useState)(""),(Le=s()(Le,2))[0]),qe=Le[1],Je=(Le=Object(p.useState)(1),(Le=s()(Le,2))[0]),Ze=Le[1],Ke=(Le=Object(p.useState)(!1),(Le=s()(Le,2))[0]),Qe=Le[1],Xe=(Le=m.a.getCurrentPages().length<=1,Object(p.useRef)()),et=Object(p.useRef)(),tt=Object(p.useRef)(null),nt=Object(p.useRef)(!1),ot=Object(p.useRef)(!1),at=Object(p.useRef)(!1),st=Object(p.useRef)(!1),ct=Object(p.useRef)(!0),it=Object(p.useRef)(Date.now()),ut=Object(p.useRef)(""),rt=Object(p.useState)(""),pt=(rt=s()(rt,2))[0],mt=rt[1],bt=(Object(p.useEffect)((function(){be===R.studentMember&&ft(!0)}),[be]),Object(p.useEffect)((function(){Ce||gt()}),[Ce]),Object(p.useEffect)((function(){var e;ye&&(e=ye.days,1===de)&&(e=1===de&&(!(30<e)||Boolean(nt.current)),Te(e))}),[de,ye]),Object(p.useEffect)((function(){Me&&Ft()}),[Me]),Object(p.useEffect)((function(){return m.a.setNavigationBarTitle({title:"学子卡"}),m.a.setNavigationBarColor({frontColor:"#000000",backgroundColor:"#F0F0F0"}),dt(),lt(),b.$scope.saveRef=bt,_e&&_e.showCertificationToast&&("1"===_e.showCertificationToast?m.a.showToast({title:"请点击认证按钮，解锁学子权益",icon:"none"}):setTimeout((function(){m.a.showToast({title:"请点击【去认证】按钮，完成续期操作",icon:"none"})}),1e3)),function(){Xe.current&&clearTimeout(Xe.current),et.current&&clearTimeout(et.current)}}),[]),Object(p.useEffect)((function(){!Ke&&ut.current&&Object(B.a)(ut.current||"",(function(){ut.current="",ft(!1,!1,!0)}))}),[Ke]),Object(p.useShareAppMessage)((function(e){"menu"===e.from&&f.a.postUserBase({type:"click",eventId:"8.200.1.20"}),e={title:"免费开通学子卡，学子饮茶更优惠",path:R.studentMember};var t=Object(y.c)("/img/new_member/student_member/new_banner04/student-share-lit-weapp-103.png?v=12",-1);return Object(y.c)("/img/new_member/student_member/new_banner04/student-share-big-weapp-103.png?v=12",-1),Object(y.c)("/img/new_member/student_member/student-share-new-alipay101",-1),e.imageUrl=t,e})),function(e){tt.current=e}),_t=function(){try{ct.current&&(ct.current=!1,Object(T.b)(2010,Date.now()-it.current))}catch(e){h.a.script(e,"student_member/index",{msg:"reportPerformanceFn"})}},lt=function(){(0,d.a.getActivityCheck)(F.a.STD_FISSION)},dt=function(){},ft=function(){var e=0<arguments.length&&void 0!==arguments[0]&&arguments[0],t=1<arguments.length&&void 0!==arguments[1]&&arguments[1],n=2<arguments.length&&void 0!==arguments[2]&&arguments[2];_e&&_e.bubbleTxt&&qe(_e.bubbleTxt),yt((function(){}),e,t,n),f.a.postUserBase({type:"show",eventId:"8.200.1.1"})},yt=(e=a()(o.a.mark((function e(t){var n,a,s,c,i,u,r=1<arguments.length&&void 0!==arguments[1]&&arguments[1],p=arguments[2],_=3<arguments.length&&void 0!==arguments[3]&&arguments[3];return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,_&&!r&&m.a.showLoading({title:""}),r&&He(!0),e.next=5,Object(g.n)();case 5:a=(n=e.sent).data,0===(s=n.code)&&a&&(c=a.popEvent,i=a.authenticateCouponNo,u=a.popEventScene,fe(s=a.identityStatus),ge(a),ke(Date.now()),Pe(c),Ze(u),1===s&&i&&ht(i),t&&t(s),p)&&3===a.identityStatus&&1!==a.days&&(et.current=setTimeout((function(){m.a.showToast({title:"还未完成审核，请耐心等候...",icon:"none"})}),1e3)),Se(n),_&&!r&&setTimeout((function(){m.a.hideLoading()}),0),r&&setTimeout((function(){He(!1)}),0),e.next=16;break;case 13:e.prev=13,e.t0=e.catch(0),h.a.script(e.t0,"/student_member/index");case 16:_t();case 17:case"end":return e.stop()}}),e,b,[[0,13]])}))),function(t){return e.apply(this,arguments)}),gt=(t=a()(o.a.mark((function e(){return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,Object(g.g)();case 3:e.next=11;break;case 8:e.prev=8,e.t0=e.catch(0),h.a.script(e.t0,"/student_member/index/postCancelPopEvent");case 11:case"end":return e.stop()}}),e,b,[[0,8]])}))),function(){return t.apply(this,arguments)}),ht=(rt=function(e,t){return e?{btnTxt:"登录后开通",couponImg:$.f[0]}:3===Number(t)&&1<Vt?{btnTxt:"刷新一下，获取最新认证结果",couponImg:$.f[t]}:{btnTxt:$.a[t],couponImg:$.f[t]}},n=a()(o.a.mark((function e(t){var n,a;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Object(g.h)({couponNo:t});case 2:a=(n=e.sent).code,n=n.data,0===a&&n&&Ye(a=n.productShow);case 5:case"end":return e.stop()}}),e,b)}))),function(e){return n.apply(this,arguments)}),St=(c=a()(o.a.mark((function e(){var t,n;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Object(k.y)();case 2:(n=e.sent)&&(t=(n=n||{}).code,n=void 0===(n=n.data)?{}:n,0===(t=void 0===t?-1:t))&&ue(n);case 4:case"end":return e.stop()}}),e,b)}))),function(){return c.apply(this,arguments)}),vt=Object(w.a)((function(e){if(re)l.a.checkLoginPipeline({triggerPath:R.studentMember,loginCallBack:function(){St(),ie&&ie(),yt((function(e){e===S.a.NOT_AUTHORIZED&&(we(!0),Xe.current=setTimeout((function(){we(!1)}),5e3))}))}}),f.a.postUserBase({type:"click",eventId:"8.200.1.2"});else switch(de){case 1:ot.current&&30<Vt?O.a.emit("studentMemberSubscribe",""):(f.a.postUserBase({type:"click",eventId:"8.200.1.4"}),m.a.navigateTo({url:R.coupon}));break;case 2:f.a.postUserBase({type:"click",eventId:"8.200.1.5"}),wt();break;case 3:if(1===Number(Vt))return;f.a.postUserBase({type:"click",eventId:"8.200.1.21",data:{user_main_id:me}}),$e(!0);break;case 0:f.a.postUserBase({type:"click",eventId:"8.200.1.3"}),wt();break;case 4:f.a.postUserBase({type:"click",eventId:"8.200.1.6"}),wt()}}),300),kt=function(){m.a.navigateTo({url:R.studentMemberRule})},jt=function(){m.a.switchTab({url:R.index})},wt=(i=a()(o.a.mark((function e(){var t;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t=1===de&&Vt<=30,(ye||{}).rateLimitFlag)return m.a.navigateTo({url:R.studentMemberGuide+"?phone="+(pe||"")}),e.abrupt("return");e.next=5;break;case 5:Object(B.c)(t).then((function(e){Qe(!0)}));case 6:case"end":return e.stop()}}),e,b)}))),function(){return i.apply(this,arguments)}),Ot=function(){ot.current?O.a.emit("studentMemberSubscribe",""):Ae(!0)},$t=function(e){Pe(e)},xt=function(e){Ie(e)},At=(a()(o.a.mark((function e(){var t,n,a,s,c,i;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,n=j.b.getInstance().studentMessageParams,t={credentialCode:(t=!!(n&&0<Object.keys(n).length)&&!n.isChangePhone&&n.key)?n.key:""},n={},1===de&&Vt<=30)return e.next=8,Object(g.l)(t);e.next=11;break;case 8:n=e.sent,e.next=20;break;case 11:if(3===de)return e.next=14,Object(g.j)();e.next=17;break;case 14:n=e.sent,e.next=20;break;case 17:return e.next=19,Object(g.k)(t);case 19:n=e.sent;case 20:s=(a=n).code,i=a.data,a=a.msg,0===s&&i?(st.current=!0,s=i.conflictData,c=i.warnFlag,i=i.warn,Re(s),-1===c?At():(xt(!0),Ue(i))):m.a.showToast({title:a,icon:"none"}),e.next=27;break;case 24:e.prev=24,e.t0=e.catch(0),h.a.script(e.t0,"/student_member/index/getAlipayPreCheck");case 27:case"end":return e.stop()}}),e,b,[[0,24]])}))),u=a()(o.a.mark((function e(){return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(tt.current){e.next=2;break}return e.abrupt("return");case 2:return e.prev=2,e.next=5,tt.current.getNewStudentInfo();case 5:Be(e.sent.studentInfo),e.next=14;break;case 11:e.prev=11,e.t0=e.catch(2),h.a.script(e.t0,"/student_member/index/checkStudentInfo");case 14:case"end":return e.stop()}}),e,b,[[2,11]])}))),function(){return u.apply(this,arguments)}),Ft=function(){var e,t,n,o=1<arguments.length&&void 0!==arguments[1]?arguments[1]:null;(st.current||o)&&(t=!!((e=j.b.getInstance().studentMessageParams)&&0<Object.keys(e).length)&&!e.isChangePhone&&e.key,o={appAuthCode:void 0===(n=Me.appAuthCode)?"":n,bizToken:void 0===(n=(o||Me).bizToken)?"":n,credentialCode:t?e.key:""},Tt(o))},Tt=(r=a()(o.a.mark((function e(t){var n,a,s,c;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,n={},1===de&&Vt<=30)return e.next=5,Object(g.b)(t);e.next=8;break;case 5:n=e.sent,e.next=17;break;case 8:if(3===de)return e.next=11,Object(g.s)(t);e.next=14;break;case 11:n=e.sent,e.next=17;break;case 14:return e.next=16,Object(g.a)(t);case 16:n=e.sent;case 17:a=(c=n).code,s=c.data,c=c.msg,0===a&&s?(st.current=!1,1===s.identityStatus&&$t(!0),ft(!1,!0)):(st.current=!1,m.a.showToast({title:c,icon:"none"})),e.next=24;break;case 21:e.prev=21,e.t0=e.catch(0),h.a.script(e.t0,"/student_member/index/postAlipayAuthComfirm");case 24:case"end":return e.stop()}}),e,b,[[0,21]])}))),function(e){return r.apply(this,arguments)}),Ct=function(e){var t=1===de&&Vt<=30;(e=void 0===(e=e.currentTarget.wx_studentcheck_code)?"":e)&&(Object(B.b)(e,t,(function(){return ft(!1,!1,!0)})),function(e){ut.current=e}(e))},Pt=function(e){var t={txt:"",btnTxt:"",style:{},img:""};return Fe?30<e?(t.txt="专属好券不再错过",t.btnTxt=Ee?"已开启提醒":"开启提醒",t.style={width:Object(A.j)(20)+"px",height:Object(A.j)(20)+"px",lineHeight:Object(A.j)(56)+"px"},Ee||(t.img=""+Object(y.c)("/img/new_member/student_member/icon-sub01.png",-1))):(t.txt=1===e?"明天即将失效，请重新认证":e+"天后即将失效，请尽快重新认证",t.btnTxt="去认证",t.style={width:Object(A.j)(24)+"px",height:Object(A.j)(24)+"px",lineHeight:Object(A.j)(56)+"px",marginLeft:Object(A.j)(4)+"px"},t.img=""+Object(y.c)("/img/new_member/student_member/std-member-share-btn-icon01.png",-1)):t.txt=1===de?"专属好券不再错过":"每周可享学子专属礼券",t},Mt=function(){f.a.postUserBase({type:"click",eventId:"8.200.1.7"})},Bt=function(e){Ve(e)},It=function(e){return function(){return{}}},Rt=function(e){return function(){var t=Object(p.genCompid)(e+"$compid__3097"),n=(t=s()(t,2))[0],o=(t=t[1],Object(y.c)("/img/new_member/student_member/icon-alipay.png",-1));return b.$AF17=function(){$e(!1)},b.$AF18=function(){m.a.navigateTo({url:R.studentMemberGuide+"?phone="+(pe||"")})},p.propsManager.set({visible:!0},t,n),{anonymousState__temp30:o,$compid__3097:t}}},Ut=Object(w.a)((function(){f.a.postUserBase({type:"click",eventId:"8.202.1.1"}),m.a.navigateTo({url:Jt})}),500),Lt=function(e){e.stopPropagation(),m.a.navigateTo({url:R.YoungMember}),f.a.postUserBase({type:"click",eventId:"8.311.4.4"})},Et=Object(M.a)((function(e){30<(e=e.detail.scrollTop)&&pt||e<=30&&!pt||mt(30<e?"#FEFFFA":"")}),100),Nt=(Zt=ye||{}).authenticatePack,Dt=Zt.couponRemainderTime,Vt=Zt.days,zt=Zt.couponStatus,Ht=Zt.auditTime,Gt=Zt.limitedAt,Yt=Zt.studentPackList,Wt=Zt.identityEntrancePic,qt=Zt.assistActivity,Jt=Zt.assistActivityUrl,Zt=Zt.couponName,Kt=[0,2,3].includes(de)||re,Qt=3===de||2===de,Xt=!(qt=qt&&Boolean(Wt))&&!re&&1===de,en={superValue:[{stuCouponPack:!0,stuCouponPackPic:"/img/new_member/student_member/new_banner04/std-coupon-paidcoupon02.png"}],openGift:[{stuCouponPackPic:"/img/new_member/student_member/new_banner04/coupon-"+rt(re,de).couponImg+".png?v=222",stuCouponPack:!0}],openGiftUnverfy:[{stuCouponPackPic:"/img/new_member/student_member/new_banner04/coupon-expired02.png?v=12",stuCouponPack:!0,className:"LitSizeCoupon"}],weekEquity:[{stuCouponPackPic:$.g[0].img(de),stuCouponPack:!0,stuCouponPackUrl:R.coupon}]},tn=void 0===(tn=(x.b.systemInfo||{}).statusBarHeight)?0:tn,nn=We||je||1!==de,on=(It=je?It()():null,Rt=Oe?Rt(_+"cddjzzzzzz")():null,_=ze?""+Object(y.c)("/img/new_member/student_member/student-member-loading02.gif",-1):null,this.$AF0=ft,this.$AF1=Et,Et=tn+x.b.rpx2px(88),tn=""+Object(y.c)("/img/new_member/student_member/new_banner04/banner-big-weapp-"+$.c[re?0:de]+".png?v=13",-1),Gt=1===de?Object(P.h)(Gt,"YYYY.MM.DD"):null,this.$AF2=kt,this.$AF3=Ut,kt=Qt?2===de?"认证失败！审核时间："+Ht:1===Number(Vt)?"审核中...审核需1-3天，结果将以短信形式通知":$.b[de]:null,Ut=Nt&&2!==zt?Kt?"首次开通立享":"":null,Ht=Nt&&2!==zt?{backgroundColor:"#F67681"}:null,1===de?{color:"#588DB0",opacity:.8}:null),an=(this.$AF4=function(){return Bt(!0)},this.$AF5=jt,jt=Pt(Vt).btnTxt,Pt(Vt).txt),sn=Pt(Vt).img,cn=(Pt=Pt(Vt).style,Fe?30<Vt?{color:Ee?"#999999":"#666666"}:{color:"#F67681"}:{}),un=$.g[0].tip(de),rn=4===de?{backgroundColor:"#999999",color:"#FEFFFA"}:{},pn=function(e){return function(e){1===de&&(f.a.postUserBase({type:"click",eventId:"8.200.1.22",data:{user_main_id:me}}),m.a.navigateTo({url:e}))}(e)},mn=4===de?{backgroundColor:"#999999"}:{},bn=function(e){return function(e){m.a.navigateTo({url:e})}(e)},_n=Nt&&2===zt?{height:Object(A.j)(300)+"px"}:null,ln=Nt&&2===zt?{backgroundColor:"#999999"}:null,dn=(this.$AF6=Mt,Mt=Xt?""+Object(y.c)("/img/new_member/student_member/std-member-share-btn-icon.png",-1):null,this.$AF7=vt,vt=We?""+Object(y.c)("/img/new_member/student_fission/float-arrow-down.png",-1):null,1!==de?"student-member-bottom_button "+(3!==de||re||1!==Number(Vt)?"":"grayButton")+" "+(x.b.hasSafeArea?"":"student-member-bottom_button_mb"):null);return rt=1!==de?rt(re,de).btnTxt:null,this.$AF8=Lt,Lt=0===de||2===ce?Object(y.c)("/img/common/arrow_gold.png"):null,this.$AF14=Ct,this.$AF15=function(e){Qe(!1)},this.$AF16=function(e){Qe(!1)},Ct=!re&&1===de&&30<Vt?I+"/img/my/member_student/img_subscribe_teach1.gif?v=123":null,this.$AF9=function(e){at.current||(nt.current=0<e,Te(0<e))},this.$AF10=function(){Ae(!1)},this.$AF11=function(){Ne(!0)},this.$AF12=function(){ot.current&&m.a.navigateTo({url:R.coupon})},this.$AF13=function(e){ot.current=e.canSubscribe,at.current=e.isAlways,Te(0<e.len&&!e.isAlways)},ze||p.propsManager.set({identityPath:R.studentMember,showLoginByPhoneNumber:le,resMainData:he,onReLoad:this.$AF0},L,E),ze||p.propsManager.set({bgColor:pt,fontColor:"#000000",isText:!0,isHome:Le,darkIcon:!0,isPosition:!0,titleTxt:"学子卡",isPadding:!0},N,D),ze||p.propsManager.set({pageId:C.a.studentMember,position:"top",customNavHeight:Et},V,z),!ze&&Nt&&2!==zt&&p.propsManager.set({title:"开通有礼",tip:Ut,studentPackList:en.openGift,label:Kt?"限时赠送":"",labelStyle:Ht,leftHeadTxt:Zt,couponStatus:zt,marginTopNumber:18},H,G),!ze&&Nt&&2!==zt&&1===de&&p.propsManager.set({start:!0,style:on,cancelCountdown:Dt,requestTime:ve},Y,W),ze||p.propsManager.set({title:"每周权益",button:jt,tip:an,buttonFun:function(){var e=void 0===(e=(ye||{}).days)?0:e;return 1===de&&30<e?(f.a.postUserBase({type:"click",eventId:"8.200.1.9"}),f.a.postUserBase({type:"show",eventId:"8.200.1.10"}),Ot(!0)):(f.a.postUserBase({type:"click",eventId:"8.200.1.8"}),wt())},btnIcon:sn,btnIconStyle:Pt,buttonStyle:cn,label:un,studentPackList:en.weekEquity,labelStyle:rn,contentClkFun:pn,marginTopNumber:Nt&&2===zt?18:30},q,J),ze||p.propsManager.set({title:"超值券包",studentPackList:Yt&&Yt.length?Yt:en.superValue,tip:"学子专享购买资格，不定期更新",label:"仅限学子购买",labelStyle:mn,contentClkFun:bn},Z,K),!ze&&Nt&&2===zt&&p.propsManager.set({title:"开通有礼",boxStyle:_n,leftHeadTxt:Zt,couponStatus:zt,studentPackList:en.openGiftUnverfy,labelStyle:ln,label:"已发放"},Q,X),!ze&&Ge&&p.propsManager.set({couponLimitString:Ge,isOpenCouponLimitModal:De,toggleModal:Bt},ee,te),ze||p.propsManager.set({isOpenAuthReactModel:Ce,status:de,toggleModel:$t,couponRemainderTime:Dt,countDownTime:ve,isPackShow:Nt&&1===Je},ne,oe),!ze&&!re&&1===de&&30<Vt&&p.propsManager.set({visible:xe,sceneValue:v.a.coupon,title:"开启优惠券到账提醒，精彩好券不再错过～",imgSrc:Ct,successToast:"已开启券提醒",onCheckTemplateIdsLength:this.$AF9,onClose:this.$AF10,onSuccess:this.$AF11,onComplete:this.$AF12,onCanAlwaysSubscribe:this.$AF13},ae,se),Object.assign(this.__state,{anonymousState__temp3:_,anonymousState__temp4:Et,anonymousState__temp5:tn,anonymousState__temp6:Gt,anonymousState__temp7:kt,anonymousState__temp8:Ut,anonymousState__temp9:Ht,anonymousState__temp10:on,anonymousState__temp11:jt,anonymousState__temp12:an,anonymousState__temp13:sn,anonymousState__temp14:Pt,anonymousState__temp15:cn,anonymousState__temp16:un,anonymousState__temp17:rn,anonymousState__temp18:pn,anonymousState__temp19:mn,anonymousState__temp20:bn,anonymousState__temp21:_n,anonymousState__temp22:ln,anonymousState__temp23:Mt,anonymousState__temp24:vt,anonymousState__temp25:dn,anonymousState__temp26:rt,anonymousState__temp27:Lt,anonymousState__temp29:Ct,$compid__3086:L,$compid__3087:N,$compid__3088:V,$compid__3089:H,$compid__3090:Y,$compid__3091:q,$compid__3092:Z,$compid__3093:Q,$compid__3094:ee,$compid__3095:ne,$compid__3096:ae,isShowWxStdVerify:Ke,isLoading:ze,stdStatus:de,showStdFissionBanner:qt,identityEntrancePic:Wt,showBoast:Qt,authenticatePack:Nt,couponStatus:zt,countDownTime:ve,showShareEnrty:Xt,isVR:U,is_guest:re,showVRBootom:nn,bubbleTxt:We,showToAuthorizeTip:je,anonymousState__temp:It,identityType:ce,showWeChatGuidePop:Oe,anonymousState__temp2:Rt,couponLimitData:Ge,days:Vt}),this.__state}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){}},{key:"$AF2",value:function(e){}},{key:"$AF3",value:function(e){}},{key:"$AF4",value:function(e){}},{key:"$AF5",value:function(e){}},{key:"$AF6",value:function(e){}},{key:"$AF7",value:function(e){}},{key:"$AF8",value:function(e){e.stopPropagation()}},{key:"$AF9",value:function(e){}},{key:"$AF10",value:function(e){}},{key:"$AF11",value:function(e){}},{key:"$AF12",value:function(e){}},{key:"$AF13",value:function(e){}},{key:"$AF14",value:function(e){}},{key:"$AF15",value:function(e){}},{key:"$AF16",value:function(e){}},{key:"$AF17",value:function(e){}},{key:"$AF18",value:function(e){}}]),_=i=L,i.$$events=["$AF14","$AF15","$AF16","$AF1","$AF2","$AF3","$AF4","$AF5","$AF6","$AF7","$AF8","$AF17","$AF18"],i.$$componentPath="pages/new_member/student_member/index",(t=_).config={navigationStyle:"custom",transparentTitle:"always",titlePenetrate:"YES",navigationBarTitleText:"学子卡",navigationBarBackgroundColor:"#000000",usingComponents:{"student-verify":"plugin://studentVerify/verify"},componentPlaceholder:{AlipayStudentCertification:"View"},disableScroll:!0},Object(b.inject)("user","activityStore")(Object(b.observer)(t)),Component(n(0).default.createComponent(t,!0))},535:function(e,t,n){e.exports=n.p+"pages/new_member/student_member/index.wxml"}},[[3515,0,1,2,4,3]]]); 
 			}); 	require("pages/new_member/student_member/index.js");
 		__wxRoute = 'pages/new_member/student_member/StdText';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/student_member/StdText.js';	define("pages/new_member/student_member/StdText.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[725],{1771:function(t,e,n){n(536)},3517:function(t,e,n){n.r(e),n(1771),e=n(2);var o,a,s,r=n.n(e),c=(e=n(8),e=n.n(e),n(5)),i=n.n(c),u=(c=n(6),c=n.n(c),n(3)),p=n.n(u),h=(u=n(9),n.n(u)),f=(u=n(7),u=n.n(u),n(0)),l=n.n(f);function m(){var t,e;i()(this,m);for(var n=arguments.length,o=Array(n),a=0;a<n;a++)o[a]=arguments[a];return(e=t=p()(this,(e=m.__proto__||Object.getPrototypeOf(m)).call.apply(e,[this].concat(o)))).$usedState=["anonymousState__temp","studentInfo"],t.config={navigationStyle:"custom",transparentTitle:"always",titlePenetrate:"YES",usingComponents:{},componentPlaceholder:{loginwrapper:"view",AlipayStudentCertification:"View"}},t.saveRef=function(e){t.authModal=e},t.customComponents=[],p()(t,e)}o=f.Component,u()(m,o),c()(m,[{key:"_constructor",value:function(t){h()(m.prototype.__proto__||Object.getPrototypeOf(m.prototype),"_constructor",this).call(this,t),this.state={studentInfo:{}},this.$$refs=new l.a.RefsArray}},{key:"componentWillMount",value:function(){this.$scope.saveRef=this.saveRef}},{key:"checkStudentInfo",value:(s=e()(r.a.mark((function t(){return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=4,this.authModal.getNewStudentInfo();case 4:t.next=11;break;case 8:t.prev=8,t.t0=t.catch(0);case 11:case"end":return t.stop()}}),t,this,[[0,8]])}))),function(){return s.apply(this,arguments)})},{key:"onSuccess",value:(a=e()(r.a.mark((function t(e){return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:case 1:case"end":return t.stop()}}),t,this)}))),function(t){return a.apply(this,arguments)})},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=Object(f.internal_inline_style)({backgroundColor:"orange",width:"100%",height:96,position:"absolute",bottom:0,left:0});return Object.assign(this.__state,{anonymousState__temp:t}),this.__state}}]),o=u=m,u.$$events=["onSuccess","checkStudentInfo"],u.$$componentPath="pages/new_member/student_member/StdText",c=o,Component(n(0).default.createComponent(c,!0))},536:function(t,e,n){t.exports=n.p+"pages/new_member/student_member/StdText.wxml"}},[[3517,0,1,2]]]); 
 			}); 	require("pages/new_member/student_member/StdText.js");
 		__wxRoute = 'pages/new_member/student_member/studentRule';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/student_member/studentRule.js';	define("pages/new_member/student_member/studentRule.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[732],{1772:function(t,e,n){n(537)},1773:function(t,e,n){},3518:function(t,e,n){n.r(e),n(1772),e=n(1);var o=n.n(e),r=(e=n(5),n.n(e)),a=(e=n(6),e=n.n(e),n(3)),i=n.n(a),s=(a=n(9),n.n(a)),l=(a=n(7),a=n.n(a),n(0)),c=n.n(l),p=n(20),u=n(133),_=n(4),m=n(60),g=(n(1773),u.h);function b(){var t,e;r()(this,b);for(var n=arguments.length,o=Array(n),a=0;a<n;a++)o[a]=arguments[a];return(e=t=i()(this,(t=b.__proto__||Object.getPrototypeOf(b)).call.apply(t,[this].concat(o)))).config={titlePenetrate:"YES",navigationStyle:"custom",transparentTitle:"always",navigationBarTitleText:"规则说明",disableScroll:!0,allowsBounceVertical:"NO"},t.$usedState=["loopArray1131","$compid__2972","ruleAry"],t.customComponents=["Navbar"],i()(t,e)}_=c.a.Component,a()(b,_),e()(b,[{key:"_constructor",value:function(t){s()(b.prototype.__proto__||Object.getPrototypeOf(b.prototype),"_constructor",this).call(this,t),this.$$refs=new c.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.$prefix,e=(t=Object(l.genCompid)(t+"$compid__2972"),(t=o()(t,2))[0]),n=(t=t[1],Object(l.useState)("")),r=(n=o()(n,2))[0],a=n[1];return n=Object(m.a)((function(t){30<(t=t.detail.scrollTop)&&r||t<=30&&!r||a(30<t?"#FEFFFA":"")}),100),this.$AF0=n,n=g.map((function(t,e){return{$LS__temp2:"ruleImg"+e,$original:(t={$original:Object(l.internal_get_original)(t)}).$original}})),l.propsManager.set({fontColor:"#000000",bgColor:r,isText:!0,darkIcon:!0,isPosition:!0,titleTxt:"规则说明",isPadding:!0},t,e),Object.assign(this.__state,{loopArray1131:n,$compid__2972:t,ruleAry:g}),this.__state}},{key:"$AF0",value:function(t){}}]),a=u=b,u.$$events=["$AF0"],u.$$componentPath="pages/new_member/student_member/studentRule",(_=a).config={titlePenetrate:"YES",navigationStyle:"custom",transparentTitle:"always",navigationBarTitleText:"规则说明",disableScroll:!0,allowsBounceVertical:"NO"},Object(p.inject)("user")(Object(p.observer)(_)),Component(n(0).default.createComponent(_,!0))},537:function(t,e,n){t.exports=n.p+"pages/new_member/student_member/studentRule.wxml"}},[[3518,0,1,2,4,3]]]); 
 			}); 	require("pages/new_member/student_member/studentRule.js");
 		__wxRoute = 'pages/new_member/student_member/student_fission/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/student_member/student_fission/index.js';	define("pages/new_member/student_member/student_fission/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[738],{1774:function(t,e,i){i(538)},1777:function(t,e,i){},3519:function(t,e,i){i.r(e),i(1774),e=i(2);var n=i.n(e),s=(e=i(8),i.n(e)),a=(e=i(1),i.n(e)),o=(e=i(5),i.n(e)),c=(e=i(6),e=i.n(e),i(3)),r=i.n(c),u=(c=i(9),i.n(c)),d=(c=i(7),c=i.n(c),i(0)),p=i.n(d),l=i(20),m=i(4),v=i(14),_=i(120),b=i(11),f=i(13),g=i(44),y=i(82),S=i(29),h=i(67),$=i(84),O=i(262),j=i(26),w=i(60),A=(i(1777),m.c.routes);function F(){var t,e;o()(this,F);for(var i=arguments.length,n=Array(i),s=0;s<i;s++)n[s]=arguments[s];return(e=t=r()(this,(t=F.__proto__||Object.getPrototypeOf(F)).call.apply(t,[this].concat(n)))).config={titlePenetrate:"YES",navigationStyle:"custom",transparentTitle:"always",disableScroll:!0,allowsBounceVertical:"NO"},t.$usedState=["anonymousState__temp3","anonymousState__temp4","$compid__3069","$compid__3070","$compid__3071","$compid__3072","$compid__3073","$compid__3074","$compid__3075","loading","isGuestActEnd","isActivityNotStart","anonymousState__temp","isHost","IpageStatus","isXR","isActivityEnd","is_guest","anonymousState__temp2"],t.customComponents=["LoginWrapperV2","Navbar","HostStudent","ClientStudent","ShareModal","AlertModal","SubscribeModal","HtModal"],r()(t,e)}m=p.a.Component,c()(F,m),e()(F,[{key:"_constructor",value:function(t){u()(F.prototype.__proto__||Object.getPrototypeOf(F.prototype),"_constructor",this).call(this,t),this.$$refs=new p.a.RefsArray}},{key:"_createData",value:function(){var t,e,i=this,o=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),c=Object(d.genCompid)(o+"$compid__3069"),r=(c=a()(c,2))[0],u=(c=c[1],Object(d.genCompid)(o+"$compid__3070")),l=(u=a()(u,2))[0],m=(u=u[1],Object(d.genCompid)(o+"$compid__3071")),F=(m=a()(m,2))[0],k=(m=m[1],Object(d.genCompid)(o+"$compid__3072")),C=(k=a()(k,2))[0],M=(k=k[1],Object(d.genCompid)(o+"$compid__3073")),x=(M=a()(M,2))[0],I=(M=M[1],Object(d.genCompid)(o+"$compid__3074")),L=(I=a()(I,2))[0],N=(I=I[1],Object(d.genCompid)(o+"$compid__3075")),T=(N=a()(N,2))[0],B=(N=N[1],v.a.fetchMemberInfo),U=(P=(P=v.a.studentInfo)||{}).isStudent,R=(z=v.a.userInfo).is_guest,P=Object(d.useState)(!0),H=(P=(z=a()(P,2))[0],z[1]),z=Object(d.useState)(""),E=(z=a()(z,2))[0],D=z[1],V=(z=Object(d.useState)(1),(z=a()(z,2))[0]),G=z[1],J=(z=Object(d.useState)({}),(z=a()(z,2))[0]),X=z[1],Y=(z=Object(d.useState)({}),(z=a()(z,2))[0]),q=z[1],W=(z=Object(d.useState)(!1),(z=a()(z,2))[0]),K=z[1],Q=(z=Object(d.useState)(!1),(z=a()(z,2))[0]),Z=z[1],tt=(z=Object(d.useState)(U?1:0),(z=a()(z,2))[0]),et=z[1],it=(z=Object(d.useState)(""),z=(z=a()(z,2))[0],Object(d.useState)("")),nt=(it=(it=a()(it,2))[0],Object(d.useState)("")),st=(nt=a()(nt,2))[0],at=nt[1],ot=(nt=Object(d.useState)(!1),(nt=a()(nt,2))[0]),ct=nt[1],rt=(nt=Object(d.useState)(!1),(nt=a()(nt,2))[0]),ut=nt[1],dt=(nt=Object(d.useState)(""),(nt=a()(nt,2))[0]),pt=nt[1],lt=Object(d.useRef)(""),mt=Object(d.useRef)(""),vt=Object(d.useRef)(null),_t=Object(d.useRef)(!0),bt=(_t.current=R,Object(d.useRouter)()).params,ft=(nt=p.a.getCurrentPages().length<=1,void 0===(ft=J.identityUsers)?[]:ft),gt=void 0===(gt=J.inviteeBenefitPic)?[]:gt,yt=void 0===(yt=J.inviterAvatar)?"":yt,St=void 0===(St=J.inviterNickName)?"":St,ht=J.inviteLimit,$t=J.inviteeIdentityStatus,Ot=J.inviterIdentityStatus,jt=J.inviteTime,wt=J.activityStatus,At=J.inviterBenefitPic,Ft=J.activityEntrancePics,kt=(J=void 0!==(J=J.rateLimitFlag)&&J,1===V),Ct=Boolean(bt&&bt.credentialCode)?1===(kt?Ot:$t):U,Mt=1===wt,xt=Object(d.useRef)(!0),It=Object(d.useRef)(Date.now()),Lt=(Object(d.useEffect)((function(){et(Ct?0:1)}),[Ct]),Object(d.useDidShow)((function(){Lt(vt.current||null),ct(!0)})),Object(d.useDidHide)((function(){ct(!1)})),t=s()(n.a.mark((function t(){var e,s=0<arguments.length&&void 0!==arguments[0]?arguments[0]:{activityNo:""};return n.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return p.a.showLoading({title:""}),t.next=3,B();case 3:if(t.t0=t.sent,t.t0){t.next=6;break}t.t0={studentMember:{identityStatus:0}};case 6:if(e=(e=t.t0).studentMember.identityStatus,bt){t.next=13;break}return H(!1),p.a.hideLoading(),t.abrupt("return");case 13:Nt(s&&s.activityNo?s:vt.current&&vt.current.activityNo?vt.current:bt,e);case 16:case"end":return t.stop()}}),t,i)}))),function(){return t.apply(this,arguments)}),Nt=(e=s()(n.a.mark((function t(){var e,s,a,o,c,r,u=0<arguments.length&&void 0!==arguments[0]?arguments[0]:{activityNo:"",credentialCode:""};return n.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return s={activityNo:s=u.activityNo},(e=void 0===(e=u.credentialCode)?"":e)&&(s.credentialCode=e,mt.current=e),t.next=5,Object(_.r)(s);case 5:a=(e=t.sent).data,0===(s=e.code)&&a&&(c=a.activityNo,r=1===(o=a.pageStatus),G(o),X(a),D(c),r?Ut(a):(2!==o||Bt(a)||setTimeout((function(){H(!1),p.a.hideLoading()}),500),2===a.activityStatus&&f.a.postUserBase({type:"show",eventId:"8.202.3.4"})),setTimeout((function(){H(!1),p.a.hideLoading()}),0)),q(e),Tt();case 10:case"end":return t.stop()}}),t,i)}))),function(){return e.apply(this,arguments)}),Tt=(U=Object(y.c)(s()(n.a.mark((function t(){var e,s,a,o;return n.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return p.a.showLoading({title:""}),t.next=3,Object(_.t)();case 3:s=t.sent,p.a.hideLoading(),e=s.code,o=s.data,s=void 0===(s=s.message)?"":s,0===e&&o&&(a=o.credentialCode,o=void 0===(o=o.playBillUrl)?"":o,lt.current=a=void 0===a?"":a,at(o),K(!0)),0!==e&&p.a.showToast({title:s,icon:"none"}),f.a.postUserBase({type:"click",eventId:"8.202.2.2"});case 9:case"end":return t.stop()}}),t,i)}))),300),function(){try{xt.current&&(xt.current=!1,Object($.b)(2011,Date.now()-It.current))}catch(t){j.a.script(t,"student_fission/index",{msg:"reportPerformanceFn"})}}),Bt=(Object(d.useShareAppMessage)((function(t){var e="activityNo="+E,i={};return lt.current&&(e+="&credentialCode="+lt.current),"menu"===t.from?(f.a.postUserBase({type:"click",eventId:"8.202.2.5"}),(i={title:"邀请新同学开通学子卡，立得9.9喝喜茶券",path:A.studentMemberFission+"?activityNo="+E,imageUrl:""}).imageUrl=Object(b.c)("/img/new_member/student_fission/v5/share-preview-weapp-b-01.png?v=1")):(f.a.postUserBase({type:"click",eventId:"8.202.2.4"}),(i={title:"邀请你免费开通学子卡，立享「第二杯半价」",path:A.studentMemberFission+"?"+e}).imageUrl=Object(b.c)("/img/new_member/student_fission/v5/share-preview-weapp-01.png?v=1")),i})),function(t){if(!_t.current)return Rt(t);2!==t.activityStatus&&t.inviteLimit&&(p.a.redirectTo({url:A.studentMember}),setTimeout((function(){return!0}),500))}),Ut=function(t){!_t.current&&t&&!t.inviteLimit&&1!==t.inviterUserStatus&&!t.inviteeHaveAuthSucceededRecord&&(et(6),Z(!0))},Rt=function(t){if(t){var e=1===t.inviteeIdentityStatus,i=3===t.inviteeIdentityStatus,n=1===t.inviteeUserStatus,s=0===t.inviteeUserStatus,a=2===t.inviterUserStatus,o=1===t.inviterIdentityStatus;if(2!==t.activityStatus)if(t.inviteeHasLockedAssistRelation)t.inviteeHaveAuthSucceededRecord&&e&&zt(!0);else if(i&&s)et(1),Z(!0),Pt("8.202.3.9","show");else if(t.inviteeHaveAuthSucceededRecord)e?(et(0),Z(!0),Pt("8.202.3.5","show")):(et(1),Z(!0),Pt("8.202.3.7","show"));else if(n)et(3),Z(!0),Pt("8.202.3.7","show");else if(a)et(2),Z(!0),Pt("8.202.3.11","show");else if(t.inviteLimit||!o)return p.a.redirectTo({url:A.studentMember}),setTimeout((function(){H(!1),p.a.hideLoading()}),500),!0;return!1}},Pt=function(t,e){f.a.postUserBase({type:e,eventId:t})},Ht=function(t){Z(t)},zt=function(t){ut(t)},Et=function(){var t=0<arguments.length&&void 0!==arguments[0]&&arguments[0];Ht(!1),p.a.navigateTo({url:A.studentMember+(t&&Object(O.isBoolean)(t)?"?bubbleTxt=1":"")})},Dt=Object(w.a)((function(t){30<(t=t.detail.scrollTop)&&dt||t<=30&&!dt||Xt||Gt&&!kt||!kt||pt(30<t?"#C9E2F5":"")}),100),Vt=function(t){return function(){var e=Object(d.genCompid)(t+"$compid__3077"),n=(e=a()(e,2))[0],s=(e=e[1],""+Object(b.c)("/img/new_member/student_fission/v5/fission-success.png?v=1",-1));return i.$AF6=function(){vt.current={activityNo:E},Lt({activityNo:E}),zt(!1)},d.propsManager.set({visible:rt,backgroundColor:"rgba(0, 0, 0, 0.5)"},e,n),{anonymousState__temp7:s,$compid__3077:e}}},Gt=0===wt,Jt=2===wt,Xt=Jt&&!kt,Yt=Xt||Gt&&!kt?"#FEFFFA":kt?"transparent":"",qt=(Ot=1<Ot,g.b.hasSafeArea),Wt=Xt||Gt?function(t){return function(){var e=Object(d.genCompid)(t+"$compid__3076"),n=(e=a()(e,2))[0],s=(e=e[1],Ct?5:4),o=2===wt,c=o?"你来晚了，活动已结束":"活动尚未开始，请稍后再来",r=o?"了解更多":"返回首页",u=function(t){Ht(t),p.a.switchTab({url:A.home})},l=Object(b.c)("/img/new_member/student_fission/empty.png"),m=(i.$AF5=function(){o?Et():u(!1)},o?!R:null);return o&&d.propsManager.set({type:s,showAlertModal:m,toggleModal:u,buttonFun:Et},e,n),{anonymousState__temp5:l,anonymousState__temp6:m,$compid__3076:e,isActivityEnd:o,contentTxt:c,btnTxt:r}}}(o+"cdcjzzzzzz")():null;return Vt=R?null:Vt(o+"cddazzzzzz")(),this.$AF0=function(){return Lt(vt.current||null)},o=2===V,this.$AF1=Dt,Dt=1===V?function(){Lt(bt)}:null,this.$AF2=function(){K(!1)},this.$AF3=function(){Mt&&Lt(vt.current||null),2===wt&&S.a.emit("setStdFissionHostSubStatus",!0)},this.$AF4=function(t){t=(t||{}).isAlways,S.a.emit("setStdFissionHostSubStatus",Boolean(t))},d.propsManager.set({identityPath:A.studentMemberFission,resMainData:Y,onReLoad:this.$AF0},c,r),P||d.propsManager.set({isHome:nt,bgColor:dt||Yt,isText:o,titleTxt:2===V?"学生会员":"",isPadding:!0,isPosition:!0,darkIcon:!0},u,l),P||Xt||Gt||1!==V||d.propsManager.set({pageIsShow:ot,is_guest:R,clickHostShareBtn:U,assistList:ft,isLimit:ht,isActivityEnd:Jt,inviterIdentityUnSuccess:Ot,inviteTime:jt,inviterBenefitPic:At,loginCallback:Dt},m,F),P||Xt||Gt||1===V||d.propsManager.set({clickClientBtn:Lt,is_guest:R,ClientBgImgList:gt,inviterAvatar:yt,inviterNickName:St,btnTxt:it,bubbleTxt:z,ClientBgLitImgList:Ft,inviteeIdentityStatus:$t,rateLimitFlag:J},k,C),P||Xt||Gt||Jt||d.propsManager.set({visible:W,onClose:this.$AF2,postUrl:st},M,x),P||Xt||Gt||R||Jt||Gt||d.propsManager.set({type:tt,showAlertModal:Q,toggleModal:Ht,buttonFun:function(){switch(tt){case 0:vt.current={activityNo:E},Lt({activityNo:E}),Z(!1),Pt("8.202.3.6","click");break;case 1:Pt("8.202.3.10","click"),Et();break;case 2:Pt("8.202.3.12","click"),Et();break;case 3:Pt("8.202.3.8","click"),Et(2!==wt);break;case 6:Et()}}},I,L),P||d.propsManager.set({visible:!1,sceneValue:Jt?h.a.stdFissionInvite:h.a.stdFissionShare,onSuccess:this.$AF3,onCanAlwaysSubscribe:this.$AF4,isCountLimit:!1,successToast:""},N,T),Object.assign(this.__state,{anonymousState__temp3:o,anonymousState__temp4:Dt,$compid__3069:c,$compid__3070:u,$compid__3071:m,$compid__3072:k,$compid__3073:M,$compid__3074:I,$compid__3075:N,loading:P,isGuestActEnd:Xt,isActivityNotStart:Gt,anonymousState__temp:Wt,isHost:kt,IpageStatus:V,isXR:qt,isActivityEnd:Jt,is_guest:R,anonymousState__temp2:Vt}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){}},{key:"$AF2",value:function(t){}},{key:"$AF3",value:function(t){}},{key:"$AF4",value:function(t){}},{key:"$AF5",value:function(t){}},{key:"$AF6",value:function(t){}}]),m=c=F,c.$$events=["$AF1","$AF5","$AF6"],c.$$componentPath="pages/new_member/student_member/student_fission/index",(e=m).config={titlePenetrate:"YES",navigationStyle:"custom",transparentTitle:"always",disableScroll:!0,allowsBounceVertical:"NO"},Object(l.inject)("user")(Object(l.observer)(e)),Component(i(0).default.createComponent(e,!0))},538:function(t,e,i){t.exports=i.p+"pages/new_member/student_member/student_fission/index.wxml"}},[[3519,0,1,2,3]]]); 
 			}); 	require("pages/new_member/student_member/student_fission/index.js");
 		__wxRoute = 'pages/new_member/new_user_fission/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/new_user_fission/index.js';	define("pages/new_member/new_user_fission/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[712],{1778:function(e,t,n){n(539)},1779:function(e,t,n){},3520:function(e,t,n){n.r(t),n(1778),t=n(2);var o,s=n.n(t),i=(t=n(8),n.n(t)),a=(t=n(1),n.n(t)),r=(t=n(5),n.n(t)),c=(t=n(6),t=n.n(t),n(3)),p=n.n(c),_=(c=n(9),n.n(c)),u=(c=n(7),c=n.n(c),n(0)),m=n.n(u),d=n(20),l=n(4),g=n(11),b=n(14),f=n(95),$=n(47),w=n(187),h=n(67),y=n(29),S=n(13),v=(n(1779),(j=o=o||{})[j.old_user=1]="old_user",j[j.new_user=2]="new_user",l.c.routes),O=[0,2,3,4],j=(j=m.a.Component,c()(F,j),t()(F,[{key:"_constructor",value:function(e){_()(F.prototype.__proto__||Object.getPrototypeOf(F.prototype),"_constructor",this).call(this,e),this.$$refs=new m.a.RefsArray}},{key:"_createData",value:function(){var e,t,n=this,r=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),c=Object(u.genCompid)(r+"$compid__2981"),p=(c=a()(c,2))[0],_=(c=c[1],Object(u.genCompid)(r+"$compid__2982")),d=(_=a()(_,2))[0],l=(_=_[1],Object(u.genCompid)(r+"$compid__2983")),j=(l=a()(l,2))[0],F=(l=l[1],Object(u.genCompid)(r+"$compid__2984")),k=(F=a()(F,2))[0],A=(F=F[1],Object(u.genCompid)(r+"$compid__2985")),C=(A=a()(A,2))[0],U=(A=A[1],Object(u.genCompid)(r+"$compid__2986")),x=(U=a()(U,2))[0],M=(U=U[1],Object(u.genCompid)(r+"$compid__2987")),P=(M=a()(M,2))[0],T=(M=M[1],Object(u.genCompid)(r+"$compid__2988")),B=(T=a()(T,2))[0],I=(T=T[1],Object(u.genCompid)(r+"$compid__2989")),N=(I=a()(I,2))[0],H=(I=I[1],Object(u.genCompid)(r+"$compid__2990")),D=(H=a()(H,2))[0],E=(H=H[1],Object(u.genCompid)(r+"$compid__2991")),L=(E=a()(E,2))[0],R=(E=E[1],r=Object(u.genCompid)(r+"$compid__2992"),(r=a()(r,2))[0]),V=(r=r[1],Object(u.useState)(!1)),J=(V=a()(V,2))[0],Y=V[1],q=(V=Object(u.useState)(null),(V=a()(V,2))[0]),G=V[1],W=(V=Object(u.useState)(0),(V=a()(V,2))[0]),z=V[1],K=(V=Object(u.useState)(0),(V=a()(V,2))[0]),Q=V[1],X=(V=Object(u.useState)(!1),(V=a()(V,2))[0]),Z=V[1],ee=(V=Object(u.useState)(!1),(V=a()(V,2))[0]),te=V[1],ne=(V=Object(u.useState)(!1),(V=a()(V,2))[0]),oe=V[1],se=(V=Object(u.useState)(!0),(V=a()(V,2))[0]),ie=V[1],ae=(V=q||{}).taskState,re=V.activityState,ce=V.taskTradeNo,pe=V.userFlag,_e=b.a.setUser,ue=(V=(V=b.a.userInfo).is_guest,0===ae&&2===re),me=1===m.a.getCurrentPages().length,de=(O.includes(ae),Object(u.useDidShow)((function(){de()})),Object(u.useShareAppMessage)((function(e){var t=Object(g.c)("/img/new_member/new_user_fission/new-user-host-menu-share03.png?v=12",-1),n=Object(g.c)("/img/new_member/new_user_fission/new-user-host-btn-share03.png?v=12",-1);return t={title:"邀新朋友喝茶，同享喜券",path:v.NewUserFission,imageUrl:t},"menu"===e.from?(t.path=v.NewUserFission,t.title="邀新朋友喝茶，同享喜券",S.a.postUserBase({type:"click",eventId:"8.206.1.3"})):(t.path=v.ClientPageFission+"?taskTradeNo="+ce,t.title="快来快来, 新人喝茶首杯减5元👇",t.imageUrl=n),t})),Object(u.useEffect)((function(){0===re?m.a.showToast({title:"活动暂未开始, 请耐心等待",icon:"none"}):(2===pe&&Y(!0),2!==ae||m.a.getStorageSync("newUserHost")||te(!0)),we()}),[q]),Object(u.useEffect)((function(){!m.a.getStorageSync("newUserHost")&&ee&&m.a.setStorageSync("newUserHost",!0)}),[ee]),function(){le(),ge(),Q(K+1)}),le=(e=i()(s.a.mark((function e(){var t,o;return s.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Object($.y)();case 2:(o=e.sent)&&(t=(o=o||{}).code,o=void 0===(o=o.data)?{}:o,0===(t=void 0===t?-1:t))&&_e(o);case 4:case"end":return e.stop()}}),e,n)}))),function(){return e.apply(this,arguments)}),ge=(t=i()(s.a.mark((function e(){var t,o;return s.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return oe(!0),e.next=3,Object(w.d)();case 3:t=(o=e.sent).code,o=o.data,0===t&&o?(G(o),z(Date.now()),oe(!1)):m.a.showToast({title:"活动太火爆了，稍后进入再试试",icon:"none"});case 8:case"end":return e.stop()}}),e,n)}))),function(){return t.apply(this,arguments)}),be=function(){y.a.emit("newUserFissionHostSubscribe","")},fe=function(){b.a.checkLoginPipeline({triggerPath:v.NewUserFission,loginCallBack:function(){de(),be()}}),S.a.postUserBase({type:"click",eventId:"8.206.3.2",data:{user_type:o[pe]}})},$e=function(){m.a.navigateTo({url:v.coupon})},we=function(){q&&ce&&ae&&pe&&S.a.postUserBase({type:"show",eventId:"8.206.1.1",data:{user_type:o[pe],invitation_task_id:ce,invitation_task_status:ae}}),ue&&S.a.postUserBase({type:"show",eventId:"8.206.3.1",data:{user_type:o[pe]}})},he=(this.$AF0=de,this.$AF1=fe,fe=q||{},function(e){ie(e)}),ye=function(){wx.exitMiniProgram&&wx.exitMiniProgram()},Se=Object(g.c)("/img/new_member/new_user_fission/host-success-img08.png"),ve=(this.$AF2=function(){te(!1)},Object(g.c)("/img/new_member/new_user_fission/host-close.png")),Oe=(this.$AF3=$e,$e=h.a[O.includes(ae)?"newUserFissionActivityAlert":"newUserFissionInvite"],this.$AF4=function(){Z(!0)},ue?[]:f.g.map((function(e,t){return{$LS__temp2:"host-bg-"+t,$original:(e={$original:Object(u.internal_get_original)(e)}).$original}})));return u.propsManager.set({visible:!1,sceneValue:$e,successToast:"",eventName:"newUserFissionHostSubscribe",onSuccess:this.$AF4},c,p),u.propsManager.set({identityPath:v.NewUserFission,onReLoad:this.$AF0},_,d),ue&&u.propsManager.set({isHome:me,darkIcon:!0,isPosition:!0},l,j),ue&&u.propsManager.set({imgSrc:f.e[0].imgSrc,desc:f.e[0].desc,btnTxt:f.e[0].btnTxt,onClick:this.$AF1,secondBtnFun:function(){m.a.switchTab({url:v.index})},isDefaultGray:X},F,k),ue||u.propsManager.set({isHome:me,darkIcon:!0,isPosition:!0},A,C),ue||u.propsManager.set({hostData:fe,is_guest:V,countDownTime:W,loginFeedBack:de,clickFun:function(){var e="8.206.1.2";0!==ae&&be(),S.a.postUserBase({type:"click",eventId:e=1<ae?"8.206.1.4":e,data:{user_type:o[pe+1],invitation_task_id:ce}})},isSub:X},U,x),ue||u.propsManager.set({pageIsShow:K},M,P),ue||u.propsManager.set({pageIsShow:K},T,B),ue||u.propsManager.set({setScrollAble:he},I,N),ue||u.propsManager.set({visible:J,alertType:2,firstBtnFn:ye},H,D),ue||u.propsManager.set({visible:ee,backgroundColor:"rgba(0, 0, 0, 0.7)"},E,L),u.propsManager.set({loading:ne,fixedUrl:"https://static.heytea.com/taro_trial/v1/img/new_member/new_user_fission/new_user_fission_gif.gif"},r,R),Object.assign(this.__state,{anonymousState__temp3:fe,anonymousState__temp4:he,anonymousState__temp5:ye,anonymousState__temp6:Se,anonymousState__temp7:ve,anonymousState__temp9:$e,loopArray1139:Oe,$compid__2981:c,$compid__2982:_,$compid__2983:l,$compid__2984:F,$compid__2985:A,$compid__2986:U,$compid__2987:M,$compid__2988:T,$compid__2989:I,$compid__2990:H,$compid__2991:E,$compid__2992:r,isEndingPage:ue,scrollAble:se,hostBgArray:f.g}),this.__state}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){}},{key:"$AF2",value:function(e){}},{key:"$AF3",value:function(e){}},{key:"$AF4",value:function(e){}}]),c=l=F,l.$$events=["$AF2","$AF3"],l.$$componentPath="pages/new_member/new_user_fission/index",c);function F(){var e,t;r()(this,F);for(var n=arguments.length,o=Array(n),s=0;s<n;s++)o[s]=arguments[s];return(t=e=p()(this,(e=F.__proto__||Object.getPrototypeOf(F)).call.apply(e,[this].concat(o)))).config={titlePenetrate:"YES",navigationStyle:"custom",transparentTitle:"always",navigationBarTitleText:"",disableScroll:!0,allowsBounceVertical:"NO"},e.$usedState=["anonymousState__temp3","anonymousState__temp4","anonymousState__temp5","anonymousState__temp6","anonymousState__temp7","anonymousState__temp9","loopArray1139","$compid__2981","$compid__2982","$compid__2983","$compid__2984","$compid__2985","$compid__2986","$compid__2987","$compid__2988","$compid__2989","$compid__2990","$compid__2991","$compid__2992","isEndingPage","scrollAble","hostBgArray"],e.customComponents=["LoginWrapper","Navbar","DefaultPage","HostUser","CompleteFrd","InvitedFrdList","NewUserFissionRule","AlertModal","HtModal","Loading","SubscribeModal"],p()(e,t)}j.config={titlePenetrate:"YES",navigationStyle:"custom",transparentTitle:"always",navigationBarTitleText:"",disableScroll:!0,allowsBounceVertical:"NO"},Object(d.inject)("user")(Object(d.observer)(j)),Component(n(0).default.createComponent(j,!0))},539:function(e,t,n){e.exports=n.p+"pages/new_member/new_user_fission/index.wxml"}},[[3520,0,1,2,4,3]]]); 
 			}); 	require("pages/new_member/new_user_fission/index.js");
 		__wxRoute = 'pages/new_member/new_user_fission/clientPage';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/new_user_fission/clientPage.js';	define("pages/new_member/new_user_fission/clientPage.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[711],{1780:function(e,t,n){n(540)},1781:function(e,t,n){},3238:function(e,t,n){n.r(t),n(1780),t=n(27);var i,a,o=n.n(t),s=(t=n(2),n.n(t)),r=(t=n(8),n.n(t)),c=(t=n(1),n.n(t)),u=(t=n(5),n.n(t)),p=(t=n(6),t=n.n(t),n(3)),_=n.n(p),l=(p=n(9),n.n(p)),d=(p=n(7),p=n.n(p),n(0)),m=n.n(d),f=n(20),b=n(14),v=n(187),g=((a=i=i||{})[a.AVAILABLE=1]="AVAILABLE",a[a.RECEIVED=2]="RECEIVED",a[a.INVITATION_EXPIRED=3]="INVITATION_EXPIRED",a[a.NO_STORES=4]="NO_STORES",a[a.ACTIVITY_END=5]="ACTIVITY_END",a[a.HAVE_OTHER_HELPER=6]="HAVE_OTHER_HELPER",a[a.OLDER=7]="OLDER",a[a.HAVE_INVITED=8]="HAVE_INVITED",a[a.NOT_LOGIN=9]="NOT_LOGIN",a[a.PHONE_HAS_PARTICIPATED=10]="PHONE_HAS_PARTICIPATED",a[a.CITY_MISMATCH=11]="CITY_MISMATCH",n(95)),A=n(18),I=n(46),O=n(4),T=n(11),E=n(29),h=n(67),y=n(13);function $(){var e,t;u()(this,$);for(var n=arguments.length,i=Array(n),a=0;a<n;a++)i[a]=arguments[a];return(t=e=_()(this,(e=$.__proto__||Object.getPrototypeOf($)).call.apply(e,[this].concat(i)))).config={titlePenetrate:"YES",navigationStyle:"custom",transparentTitle:"always",navigationBarTitleText:"",disableScroll:!0,allowsBounceVertical:"NO"},e.$usedState=["loopArray1147","$compid__3031","$compid__3032","$compid__3033","$compid__3034","$compid__3035","$compid__3036","isNoStores","isLocationInvalid","location","loading","isActivityEnd","is_guest","isReceived","scrollAble","CLIENT_BG_IMAGES","anonymousState__temp"],e.customComponents=["DefaultPage","LoginWrapper","Navbar","Loading","SubscribeModal","AlertPop","AlertModal"],_()(e,t)}n(1781),a=m.a.Component,p()($,a),t()($,[{key:"_constructor",value:function(e){l()($.prototype.__proto__||Object.getPrototypeOf($.prototype),"_constructor",this).call(this,e),this.$$refs=new m.a.RefsArray}},{key:"_createData",value:function(){var e,t,n,a,u=this,p=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),_=Object(d.genCompid)(p+"$compid__3031"),l=(_=c()(_,2))[0],f=(_=_[1],Object(d.genCompid)(p+"$compid__3032")),$=(f=c()(f,2))[0],S=(f=f[1],Object(d.genCompid)(p+"$compid__3033")),k=(S=c()(S,2))[0],N=(S=S[1],Object(d.genCompid)(p+"$compid__3034")),C=(N=c()(N,2))[0],w=(N=N[1],Object(d.genCompid)(p+"$compid__3035")),j=(w=c()(w,2))[0],x=(w=w[1],Object(d.genCompid)(p+"$compid__3036")),F=(x=c()(x,2))[0],P=(x=x[1],Object(d.useState)(h.a.coupon)),L=(P=c()(P,2))[0],R=P[1],V=(P=Object(d.useState)(null),(P=c()(P,2))[0]),B=P[1],D=(P=Object(d.useState)(null),(P=c()(P,2))[0]),M=P[1],H=(P=Object(d.useState)(!1),(P=c()(P,2))[0]),U=P[1],Y=(P=Object(d.useState)(!1),(P=c()(P,2))[0]),G=P[1],z=(P=Object(d.useState)(""),(P=c()(P,2))[0]),X=P[1],J=(P=Object(d.useState)(!0),(P=c()(P,2))[0]),q=P[1],W=(P=Object(d.useState)(!1),(P=c()(P,2))[0]),K=P[1],Q=(P=Object(d.useState)(!0),(P=c()(P,2))[0]),Z=P[1],ee=Object(d.useRef)(""),te=Object(d.useRef)(""),ne=Object(d.useRef)(!0),ie=Object(d.useRef)(null),ae=(b.a.userInfo||{}).is_guest,oe=void 0===(Se=(P=D||{}).headUrl)?"":Se,se=void 0===(Se=P.nickName)?"":Se,re=P.otherHelpInfo,ce=void 0===(Se=P.state)?1:Se,ue=ce===i.AVAILABLE,pe=ce===i.RECEIVED,_e=ce===i.INVITATION_EXPIRED,le=ce===i.ACTIVITY_END,de=ce===i.NO_STORES,me=ce===i.OLDER,fe=ce===i.HAVE_INVITED,be=ce===i.CITY_MISMATCH&&z,ve=le&&(ae||!pe),ge=(P=1===m.a.getCurrentPages().length,Object(d.useRouter)()),Ae=(Object(d.useDidShow)((function(){Ae(),Te(),Ee()})),Object(d.useEffect)((function(){Ee()}),[re]),Object(d.useEffect)((function(){Te()}),[me,fe,z]),Object(d.useEffect)((function(){ke()}),[be,ve]),Object(d.useEffect)((function(){var e=(ge.params||{}).taskTradeNo;H&&y.a.postUserBase({type:"show",eventId:"8.207.1.2",data:{invitation_task_id_b:void 0===e?"":e}})}),[H]),Object(d.useEffect)((function(){q(!(H||Y))}),[H,Y]),e=r()(s.a.mark((function e(){return s.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Oe();case 2:Ie();case 3:case"end":return e.stop()}}),e,u)}))),function(){return e.apply(this,arguments)}),Ie=(Object(d.useEffect)((function(){var e=void 0===(e=(ge.params||{}).taskTradeNo)?"":e;D&&ce&&y.a.postUserBase(de&&z?{type:"show",eventId:"8.207.3.1"}:!le||!ae&&pe?{type:"show",eventId:"8.207.1.1",data:{user_type:7===ce||8===ce?"old_user":"new_user",invitation_task_id:e,help_relation_status:ce,help_relation:ce===i.RECEIVED?1:0}}:{type:"show",eventId:"8.207.2.1",data:{user_type:7===ce||8===ce?"old_user":"new_user"}})}),[D]),t=r()(s.a.mark((function e(){var t,n,a;return s.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t=void 0===(t=(t=ge.params||{}).taskTradeNo)?"":t,Z(!0),e.next=4,Object(v.c)({taskTradeNo:t,lat:te.current,lng:ee.current});case 4:n=void 0===(n=(t=e.sent).code)?-1:n,ne.current=((a=t.data)||{}).state===i.NOT_LOGIN,0===n&&a?(M(a),ie.current=a):setTimeout((function(){m.a.showToast({title:"活动太火爆了，稍后进入再试试",icon:"none"})}),1e3),Z(!1),B(t);case 11:case"end":return e.stop()}}),e,u)}))),function(){return t.apply(this,arguments)}),Oe=(n=r()(s.a.mark((function e(){var t,n,i;return s.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(le)return e.abrupt("return");e.next=2;break;case 2:return e.next=4,Object(I.b)({isAgreeLocation:!0});case 4:n=void 0===(n=(i=(t=e.sent)||{}).longitude)?"":n,i=void 0===(i=i.latitude)?"":i,X(t?n+","+i:""),ee.current=String(n),te.current=String(i);case 9:case"end":return e.stop()}}),e,u)}))),function(){return n.apply(this,arguments)}),Te=function(){(me||fe)&&z&&G(!0)},Ee=function(){re&&U(!0)},he=function(){var e=void 0===(e=(ge.params||{}).taskTradeNo)?"":e;U(!1),A.b.reset(O.u.index+"?shopId=1076"),y.a.postUserBase({type:"click",eventId:"8.207.1.3",data:{invitation_task_id_b:e}})},ye=function(){G(!1),A.b.to(O.u.NewUserFission)},$e=function(){A.b.tab(O.u.home)},Se=function(){y.a.postUserBase({type:"click",eventId:"8.207.2.2"}),A.b.tab(O.u.index)},ke=function(){be||ve?R&&R(h.a.newUserFissionActivityAlert):R&&R(h.a.coupon)},Ne=function(e){m.a.showToast({title:e,duration:2e3,icon:"none"})},Ce=(a=r()(s.a.mark((function e(){var t,n,a;return s.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if((ie.current||{}).state!==i.AVAILABLE)return e.abrupt("return");e.next=3;break;case 3:return t=void 0===(t=(ge.params||{}).taskTradeNo)?"":t,e.next=6,Object(v.b)({taskTradeNo:t});case 6:n=(a=e.sent).code,a=a.message,0===(n=void 0===n?-1:n)?Ne("首杯福利已到账，快去下单吧"):500208===n?(G(!0),K(!0)):[500203,500205].includes(n)||Ne(a),y.a.postUserBase({type:"click",eventId:"8.207.1.5",data:{invitation_task_id_b:t}}),setTimeout((function(){Ie()}),500);case 13:case"end":return e.stop()}}),e,u)}))),function(){return a.apply(this,arguments)}),we=function(e){return function(){var e=Boolean(z),t=0,n=2,a=2,o=!1,c=(e?_e?(t=3,a=1,o=!0):ue?t=0:pe&&(t=1,a=n=0):(t=2,n=1),t=g.d.btn[t],n=g.d.footer[n]||{},a=g.d.mask[a]||"",V&&V.data.state===i.NO_STORES&&V.data.cities&&0<V.data.cities.length?1===V.data.cities.length?"仅限【"+V.data.cities[0]+"】的用户参与，请开启您的定位":"仅限指定活动城市参与（详见下方规则），请开启您的定位":n.text),p="client-coupon-comp-btn "+(t.className||"");return u.$AF5=function(){var t,n=void 0===(n=(ge.params||{}).taskTradeNo)?"":n;e&&(_e?(A.b.tab(O.u.index),y.a.postUserBase({type:"click",eventId:"8.207.1.7"})):pe?(E.a.emit("studentMemberSubscribe",""),y.a.postUserBase({type:"click",eventId:"8.207.1.6",data:{invitation_task_id_b:n}})):(ae?y.a.postUserBase({type:"click",eventId:"8.207.1.4",data:{invitation_task_id_b:n}}):Ce(),b.a.checkLoginPipeline({triggerPath:O.u.ClientPageFission,loginCallBack:(t=r()(s.a.mark((function e(){return s.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(ne.current)return e.next=3,Ie();e.next=3;break;case 3:case"end":return e.stop()}}),e,u)}))),function(){return t.apply(this,arguments)})})))},u.$AF6=function(){e?(_e||pe)&&A.b.to(O.u.coupon):m.a.openSetting()},{anonymousState__temp5:p,anonymousState__temp6:n.linkText?"client-coupon-comp-footer-link-txt "+(n.text?"client-coupon-comp-footer-link-ml":""):null,anonymousState__temp7:n.linkText?Object(T.c)("/img/new_member/new_user_fission/icon-open-arrow.png"):null,CLIENT_COUPON_CONFIG:g.d,showOpacity:o,mask:a,footer:n,btn:t,footerText:c}}},je=((de||be)&&z&&!Q&&(je="",je=V&&V.data.state===i.CITY_MISMATCH&&V.data.cities&&0<V.data.cities.length?"抱歉，活动仅限"+function(e){return e.slice(0,10).map((function(e){return"【"+e+"】"})).join(",")}([].concat(o()(V.data.cities)))+"的用户参与":g.e[1].desc,this.$AF0=$e,d.propsManager.set({imgSrc:g.e[1].imgSrc,desc:je,btnTxt:g.e[1].btnTxt,onClick:this.$AF0},_,l)),!le||!ae&&pe||(this.$AF1=Se,d.propsManager.set({imgSrc:g.e[2].imgSrc,desc:g.e[2].desc,btnTxt:g.e[2].btnTxt,identityPath:O.u.ClientPageFission,onClick:this.$AF1},f,$)),function(e){return function(){var t=Object(d.genCompid)(e+"$compid__3037"),n=(t=c()(t,2))[0],i=(t=t[1],Object(d.genCompid)(e+"$compid__3038")),a=(i=c()(i,2))[0],o=(i=i[1],W?3:fe?1:0),s=function(){var e=g.d.statusTips[_e?1:0],t=D;return t?{anonymousState__temp4:String(se),pageDataTemp:t,tip:e,isInvitationExpired:_e,headUrl:oe}:null}(),r=we()(),p=function(){var e=Object(T.c)("img/new_member/new_user_fission/client_recommend04.png");return u.$AF7=function(){A.b.tab(O.u.index)},{anonymousState__temp8:e}}(),_={CLIENT_ACTIVITY_RULE:g.b},l=function(){var e=void 0===(e=(t=re||{}).inviterHeadUrl)?"":e,t=4<(t=void 0===(t=t.inviterNickName)?"":t).length?t.substr(0,4)+"...":t;return{inviterHeadUrl:e,CLIENT_COUPON_CONFIG:g.d,nameTemp:t}}();return u.$AF8=he,d.propsManager.set({visible:H,btnTxt:"立即点单",onClickBtn:u.$AF8},t,n),d.propsManager.set({visible:Y,alertType:o,firstBtnFn:function(){(W?(K(!1),G(!1),Ie):$e)()},secondBtnFn:ye},i,a),{$compid__3037:t,$compid__3038:i,anonymousState__temp9:s,anonymousState__temp10:r,anonymousState__temp11:p,anonymousState__temp12:_,anonymousState__temp13:l}}}(p+"ccjizzzzzz")());return this.$AF2=Ae,this.$AF3=function(){L===h.a.newUserFissionActivityAlert&&A.b.tab(O.u.home)},this.$AF4=function(){L===h.a.coupon&&A.b.reset(O.u.index+"?shopId=1076")},l=g.c.map((function(e,t){return{$LS__temp3:(e={$original:Object(d.internal_get_original)(e)}).$original+"_"+t,$original:e.$original}})),d.propsManager.set({identityPath:O.u.ClientPageFission,resMainData:V,onReLoad:this.$AF2},S,k),d.propsManager.set({isHome:P,darkIcon:!0,isPosition:!0},N,C),d.propsManager.set({loading:Q,fixedUrl:"https://static.heytea.com/taro_trial/v1/img/new_member/new_user_fission/new_user_fission_gif.gif"},w,j),d.propsManager.set({visible:!1,sceneValue:L,successToast:"",onSuccess:this.$AF3,onComplete:this.$AF4},x,F),Object.assign(this.__state,{loopArray1147:l,$compid__3031:_,$compid__3032:f,$compid__3033:S,$compid__3034:N,$compid__3035:w,$compid__3036:x,isNoStores:de,isLocationInvalid:be,location:z,loading:Q,isActivityEnd:le,is_guest:ae,isReceived:pe,scrollAble:J,CLIENT_BG_IMAGES:g.c,anonymousState__temp:je}),this.__state}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){}},{key:"$AF2",value:function(e){}},{key:"$AF3",value:function(e){}},{key:"$AF4",value:function(e){}},{key:"$AF5",value:function(e){}},{key:"$AF6",value:function(e){}},{key:"$AF7",value:function(e){}},{key:"$AF8",value:function(e){}}]),a=p=$,p.$$events=["$AF5","$AF6","$AF7"],p.$$componentPath="pages/new_member/new_user_fission/clientPage",(t=a).config={titlePenetrate:"YES",navigationStyle:"custom",transparentTitle:"always",navigationBarTitleText:"",disableScroll:!0,allowsBounceVertical:"NO"},Object(f.inject)("user")(Object(f.observer)(t)),Component(n(0).default.createComponent(t,!0))},540:function(e,t,n){e.exports=n.p+"pages/new_member/new_user_fission/clientPage.wxml"}},[[3238,0,1,2,4,3]]]); 
 			}); 	require("pages/new_member/new_user_fission/clientPage.js");
 		__wxRoute = 'pages/new_member/student_member/studentAuthGuide';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/student_member/studentAuthGuide.js';	define("pages/new_member/student_member/studentAuthGuide.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[731],{1782:function(t,e,n){n(541)},1783:function(t,e,n){},3523:function(t,e,n){n.r(e),n(1782),e=n(1);var o,a=n.n(e),s=(e=n(5),n.n(e)),r=(e=n(6),e=n.n(e),n(3)),i=n.n(r),_=(r=n(9),n.n(r)),p=(r=n(7),r=n.n(r),n(0)),u=n.n(p),m=n(11),c=n(44),b=n(19);function d(){var t,e;s()(this,d);for(var n=arguments.length,o=Array(n),a=0;a<n;a++)o[a]=arguments[a];return(e=t=i()(this,(t=d.__proto__||Object.getPrototypeOf(d)).call.apply(t,[this].concat(o)))).config={navigationStyle:"custom",transparentTitle:"always",titlePenetrate:"YES"},t.$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","$compid__2971"],t.customComponents=["Navbar"],i()(t,e)}n(1783),o=u.a.Component,r()(d,o),e()(d,[{key:"_constructor",value:function(t){_()(d.prototype.__proto__||Object.getPrototypeOf(d.prototype),"_constructor",this).call(this,t),this.$$refs=new u.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.$prefix,e=(t=Object(p.genCompid)(t+"$compid__2971"),(t=a()(t,2))[0]),n=(t=t[1],Object(p.useState)(0)),o=(n=a()(n,2))[0],s=n[1],r=void 0===(n=Object(p.useRouter)().params.phone)?"":n,i=(Object(p.useEffect)((function(){s(c.b.systemInfo.statusBarHeight+88)}),[]),n=function(t){return(""+t).replace(/(\d{3})\d{4}(\d{4})/,"$1****$2")},function(){Object(b.l)({data:r})}),_=(o=Object(p.internal_inline_style)({height:c.b.rpx2pxWithUnit(o)}),Object(m.c)("img/new_member/student_member/new_banner04/student_guide102.png?v=15"));return n=n(r),this.$AF0=i,i=Object(m.c)("img/new_member/student_member/new_banner04/student_guide201.png?v=13"),p.propsManager.set({fontColor:"#FEFFFA",bgColor:"transparent",isText:!0,darkIcon:!0,isPosition:!0,isPadding:!0},t,e),Object.assign(this.__state,{anonymousState__temp:o,anonymousState__temp2:_,anonymousState__temp3:n,anonymousState__temp4:i,$compid__2971:t}),this.__state}},{key:"$AF0",value:function(t){}}]),o=r=d,r.$$events=["$AF0"],r.$$componentPath="pages/new_member/student_member/studentAuthGuide",(e=o).config={navigationStyle:"custom",transparentTitle:"always",titlePenetrate:"YES"},Component(n(0).default.createComponent(e,!0))},541:function(t,e,n){t.exports=n.p+"pages/new_member/student_member/studentAuthGuide.wxml"}},[[3523,0,1,2,3]]]); 
 			}); 	require("pages/new_member/student_member/studentAuthGuide.js");
 		__wxRoute = 'pages/new_member/premium-member/record/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/premium-member/record/index.js';	define("pages/new_member/premium-member/record/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[722],{1784:function(t,e,r){r(542)},1785:function(t,e,r){},3524:function(t,e,r){r.r(e),r(1784),e=r(5);var o=r.n(e),n=(e=r(6),e=r.n(e),r(3)),i=r.n(n),a=(n=r(9),r.n(n)),c=(n=r(7),n=r.n(n),r(0)),l=r.n(c),s=(r(1785),r(48)),p=r(180),m=r(12),u=r(114),d=r(33),g=r.n(d),_=r(18),h=r(22);function b(){var t,e;o()(this,b);for(var r=arguments.length,n=Array(r),a=0;a<r;a++)n[a]=arguments[a];return(e=t=i()(this,(e=b.__proto__||Object.getPrototypeOf(b)).call.apply(e,[this].concat(n)))).$usedState=["loopArray1138","loading","record","premiumMemberRecordEmptyBg"],t.fetchRecord=function(){Object(p.e)().then((function(e){!e.code&&e.data?t.setState({record:e.data,loading:!1}):(e.msg&&m.a.showToast({title:e.msg}),t.setState({loading:!1}))}))},t.goDrawBill=function(){_.b.to(h.a.orderInvoiceList+"?type=premiumMember")},t.customComponents=[],i()(t,e)}d=c.Component,n()(b,d),e()(b,[{key:"_constructor",value:function(){a()(b.prototype.__proto__||Object.getPrototypeOf(b.prototype),"_constructor",this).apply(this,arguments),this.state={loading:!0,record:[]},this.$$refs=new l.a.RefsArray}},{key:"componentWillMount",value:function(){Object(s.b)("开卡记录"),this.fetchRecord()}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.__state,e=t.record;return t.loading?null:(t=e.length?e.map((function(t,r){var o=3===(t={$original:Object(c.internal_get_original)(t)}).$original.cardStatus;return{isDisable:o,str:t.$original.periodStart?t.$original.periodStart+"-"+t.$original.periodEnd:"未生效",$LS__temp2:e.length?g()("p-record-item-title",o&&"disable"):null,$LS__temp4:t.$original.cardAmount&&e.length?g()("p-record-item-price",o&&"disable"):null,$LS__temp6:t.$original.cardAmount&&e.length?parseFloat(t.$original.cardAmount):null,$original:t.$original}})):[],Object.assign(this.__state,{loopArray1138:t,premiumMemberRecordEmptyBg:u.d}),this.__state)}}]),d=n=b,n.$$events=["goDrawBill"],n.$$componentPath="pages/new_member/premium-member/record/index",e=d,Component(r(0).default.createComponent(e,!0))},542:function(t,e,r){t.exports=r.p+"pages/new_member/premium-member/record/index.wxml"}},[[3524,0,1,2,3]]]); 
 			}); 	require("pages/new_member/premium-member/record/index.js");
 		__wxRoute = 'pages/new_member/premium-member/recordV2/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/premium-member/recordV2/index.js';	define("pages/new_member/premium-member/recordV2/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[723],{1786:function(t,e,r){r(543)},1787:function(t,e,r){},3525:function(t,e,r){r.r(e),r(1786),e=r(5);var o=r.n(e),n=(e=r(6),e=r.n(e),r(3)),i=r.n(n),a=(n=r(9),r.n(n)),c=(n=r(7),n=r.n(n),r(0)),l=r.n(c),s=r(48),p=r(180),m=r(12),u=r(114),d=r(33),g=r.n(d),_=r(18),h=r(22);function b(){var t,e;o()(this,b);for(var r=arguments.length,n=Array(r),a=0;a<r;a++)n[a]=arguments[a];return(e=t=i()(this,(e=b.__proto__||Object.getPrototypeOf(b)).call.apply(e,[this].concat(n)))).$usedState=["loopArray1136","loading","record","premiumMemberRecordEmptyBg"],t.fetchRecord=function(){Object(p.f)().then((function(e){!e.code&&e.data?t.setState({record:e.data,loading:!1}):(e.msg&&m.a.showToast({title:e.msg}),t.setState({loading:!1}))}))},t.goDrawBill=function(){_.b.to(h.a.orderInvoiceList+"?type=premiumMemberV2")},t.customComponents=[],i()(t,e)}r(1787),d=c.Component,n()(b,d),e()(b,[{key:"_constructor",value:function(){a()(b.prototype.__proto__||Object.getPrototypeOf(b.prototype),"_constructor",this).apply(this,arguments),this.state={loading:!0,record:[]},this.$$refs=new l.a.RefsArray}},{key:"componentWillMount",value:function(){Object(s.b)("开卡记录"),this.fetchRecord()}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.__state,e=t.record;return t.loading?null:(t=e.length?e.map((function(t,r){var o=3===(t={$original:Object(c.internal_get_original)(t)}).$original.cardStatus;return{isDisable:o,str:t.$original.periodStart?t.$original.periodStart+"-"+t.$original.periodEnd:"未生效",$LS__temp2:e.length?g()("p-record-item-title",o&&"disable"):null,$LS__temp4:t.$original.cardAmount&&e.length?g()("p-record-item-price",o&&"disable"):null,$LS__temp6:t.$original.cardAmount&&e.length?parseFloat(String(t.$original.cardAmount)):null,$original:t.$original}})):[],Object.assign(this.__state,{loopArray1136:t,premiumMemberRecordEmptyBg:u.d}),this.__state)}}]),d=n=b,n.$$events=["goDrawBill"],n.$$componentPath="pages/new_member/premium-member/recordV2/index",e=d,Component(r(0).default.createComponent(e,!0))},543:function(t,e,r){t.exports=r.p+"pages/new_member/premium-member/recordV2/index.wxml"}},[[3525,0,1,2,3]]]); 
 			}); 	require("pages/new_member/premium-member/recordV2/index.js");
 		__wxRoute = 'pages/new_member/premium-member/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/premium-member/index.js';	define("pages/new_member/premium-member/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[720],{1788:function(e,t,n){n(544)},1789:function(e,t,n){},3220:function(e,t,n){n.r(t),n(1788),t=n(16);var i=n.n(t),o=(t=n(1),n.n(t)),a=(t=n(5),n.n(t)),r=(t=n(6),t=n.n(t),n(3)),s=n.n(r),c=(r=n(9),n.n(r)),u=(r=n(7),r=n.n(r),n(15)),l=n(0),m=n.n(l),p=n(20),d=n(33),b=n.n(d),f=(d=n(34),n(22)),h=n(114),g=n(60),M=n(11),v=n(122),_=n(51),y=n(13),C=(C=_.a,r()(w,C),t()(w,[{key:"isActivateMember",get:function(){return this.memberInfo&&0!==this.memberInfo.memberStatus}},{key:"isExpireMember",get:function(){return this.memberInfo&&2===this.memberInfo.memberStatus}},{key:"isNoExpireMember",get:function(){return this.memberInfo&&1===this.memberInfo.memberStatus}},{key:"isBeExpireMember",get:function(){return this.memberInfo&&1===this.memberInfo.memberStatus&&this.memberInfo.purchaseFlag}},{key:"isShowBenefitContrast",get:function(){return this.memberInfo&&1===this.memberInfo.autoRenewal&&this.memberInfo.validDays<7}},{key:"currentSelectCombo",get:function(){var e=this.state;return e.premiumMemberComboList[e.selectComboIndex]||null}}]),w);function w(){a()(this,w);var e=s()(this,(w.__proto__||Object.getPrototypeOf(w)).apply(this,arguments));return e.defaultState={bgImg:"",premiumMemberComboList:[],selectComboIndex:0,memberDetail:null,benefitContrastDetail:null,showChangePrivilegeBtn:!1},e}C=Object(u.a)([Object(d.d)({models:{}})],C);var S=(S=_.a,r()(k,S),k);function k(){a()(this,k);var e=s()(this,(k.__proto__||Object.getPrototypeOf(k)).apply(this,arguments));return e.defaultState={loading:!0,navigatorBarList:[],bottomBtns:[],isSubCoupon:!1,paySuccessModal:null,isSubLinkBtnFlag:!1,isSubCouponAways:!1},e.sendPoint=function(e,t,n){y.a.postUserBase({type:e,eventId:t,data:n||{}})},e.computedBottomBtn=function(){var t=(r=e.premiumMemberModel).isActivateMember,n=r.isBeExpireMember,i=r.isExpireMember,o=r.currentSelectCombo,a=(r=r.memberInfo).autoRenewal,r=r.memberStatus,s=[];t?n&&!a?(s.push({title:"立即续费",type:v.c.Renew,styleType:v.b.White}),s.push({title:"去喝一杯",type:v.c.Pickout,styleType:v.b.Golden}),e.sendPoint("show","8.308.2.6",{}),e.sendPoint("show","8.308.2.7",{})):i?(s.push({title:"立即续费",price:o?o.price:0,styleType:v.b.Golden,type:v.c.Renew}),e.sendPoint("show","8.308.2.20",{})):(s.push({title:"去喝一杯",type:v.c.Pickout,styleType:v.b.Golden}),e.sendPoint("show","8.308.2.5",{card_status:Number(r)+1})):(s.push({title:"立即开卡",price:o?o.price:0,styleType:v.b.Golden,type:v.c.Active}),e.sendPoint("show","8.308.2.4",{card_status:Number(r)+1})),e.setState({bottomBtns:s})},e}S=Object(u.a)([Object(d.d)({models:{PremiumMemberModel:C}})],S);var $=($=_.a,r()(P,$),P);function P(){a()(this,P);var e=s()(this,(P.__proto__||Object.getPrototypeOf(P)).apply(this,arguments));return e.defaultState={privilegeList:[],showBenefitModal:!1,BenefitModalIdx:0,showBenefitChangeModal:!1},e}function x(){a()(this,x);var e=s()(this,(x.__proto__||Object.getPrototypeOf(x)).apply(this,arguments));return e.defaultState={notes:[]},e}$=Object(u.a)([Object(d.d)({models:{}})],$),_=_.a,r()(x,_),_=x,_=Object(u.a)([Object(d.d)({models:{}})],_);var B=n(2),A=n.n(B),O=(B=n(8),n.n(B)),j=(B=n(53),n(180)),F=n(12),I=(I=B.a,r()(D,I),D);function D(){var e=this,t=(a()(this,D),s()(this,(D.__proto__||Object.getPrototypeOf(D)).apply(this,arguments)));return t.fetchPremiumMemberDetail=O()(A.a.mark((function t(){var n;return A.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Object(j.d)({isMock:!1});case 2:if((n=e.sent)&&!n.code&&n.data)return e.abrupt("return",n.data);e.next=5;break;case 5:case"end":return e.stop()}}),t,e)}))),t.fetchVipPremiumPageInfo=O()(A.a.mark((function t(){var n;return A.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Object(j.g)({isMock:!1});case 2:if((n=e.sent)&&!n.code&&n.data)return e.abrupt("return",n.data);e.next=5;break;case 5:case"end":return e.stop()}}),t,e)}))),t.fetchGuestPremiumPageInfo=O()(A.a.mark((function t(){var n;return A.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Object(j.b)({isMock:!1});case 2:if((n=e.sent)&&!n.code&&n.data)return e.abrupt("return",n.data);e.next=5;break;case 5:case"end":return e.stop()}}),t,e)}))),t.fetchPaySuccessModal=O()(A.a.mark((function t(){var n;return A.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Object(j.c)({isMock:!1});case 2:if((n=e.sent)&&!n.code&&n.data)return e.abrupt("return",n.data);e.next=7;break;case 7:F.a.showToast({title:n&&n.msg||"",icon:"none"});case 8:case"end":return e.stop()}}),t,e)}))),t.fetchBenefitChangeData=O()(A.a.mark((function t(){var n;return A.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Object(j.a)({isMock:!1});case 2:if((n=e.sent)&&!n.code&&n.data)return e.abrupt("return",n.data);e.next=5;break;case 5:case"end":return e.stop()}}),t,e)}))),t}I=Object(u.a)([Object(d.c)({controllers:{},models:{}})],I);var T=(T=B.a,r()(L,T),L);function L(){return a()(this,L),s()(this,(L.__proto__||Object.getPrototypeOf(L)).apply(this,arguments))}T=Object(u.a)([Object(d.c)({controllers:{},models:{}})],T);var N=n(18),z=n(29),E=n(179),R=n(45),G=n(10),U=n(31),V=n(109),W=function(e,t){return{client:1,virtual_item_type:4,location:"",paid_type:"WECHAT",phone:t=t.userInfo.phone,products:[{product_id:e.productId,quantity:1,uuid:0,sku_id:e.skuId}],region:"CN",remarks:"",total_fee:Number(e.price)}},H=(O()(A.a.mark((function e(t,n){var i,o,a,r,s;return A.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=t.no,r={orderNo:o=t.transactionNo,payChannel:"wechat"},e.next=4,Object(U.dc)(r);case 4:if(0===(a=e.sent).code&&Array.isArray(a.data)){if(r=a.data.find((function(e){return"JSAPI"===e.payType})))return s=r.preCreateData,e.next=11,Object(V.d)(s);e.next=13}else e.next=15;break;case 11:0===e.sent.code?n(i,o):(F.a.hideLoading(),F.a.showToast({title:"支付已取消"}));case 13:e.next=17;break;case 15:return e.next=17,F.a.showToast({title:a.msg});case 17:case"end":return e.stop()}}),e,void 0)}))),n(38)),K=n(14),J=n(28),q=n(4);function Q(){var e,t=this,n=(a()(this,Q),s()(this,(Q.__proto__||Object.getPrototypeOf(Q)).apply(this,arguments)));return n.isPayBan=!1,n.initialize=O()(A.a.mark((function e(){var i,o,a,r,s,c,u,l,m,p,d,b,g,M,_;return A.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:i=(a=n.apiController).fetchPremiumMemberDetail,o=a.fetchVipPremiumPageInfo,a=a.fetchGuestPremiumPageInfo,r=void 0,(s=n.props.user.isGuest)?(r={memberNo:"",validDays:0,invalidDays:0,autoRenewal:0,memberStatus:0,expireTime:"",totalDiscountAmount:0},e.next=10):e.next=7;break;case 7:return e.next=9,i();case 9:r=e.sent;case 10:if(r){e.next=12;break}return e.abrupt("return");case 12:return n.premiumMemberModel.memberInfo=r,c=(s=n.premiumMemberModel).isActivateMember,u=s.isNoExpireMember,l=s.isShowBenefitContrast,e.next=16,(u?o:a)();case 16:if(m=e.sent){e.next=19;break}return e.abrupt("return");case 19:if(p=m.openingBenefit,d=void 0===(d=m.skus)?[]:d,b=[{id:v.d.Coupon,name:(b=m.periodBenefit).benefitTitle,desc:b.benefitDesc,img:b.benefitImg,subBenefitTitle:b.subBenefitTitle},{id:v.d.CollectCard,name:(g=m.activityBenefit).benefitTitle,desc:g.benefitDesc,img:g.benefitImg,bannerTitle:"消费满4单  得免费赠饮1杯",bannerDesc:"金领卡有效期内累积4单即享",activityData:g.activityData,activityNo:g.activityNo,data:g.activityData},{id:v.d.GroupMeal,name:(M=m.groupMealBenefit).benefitTitle,desc:M.benefitDesc,img:M.benefitImg,bannerTitle:"团餐95折 优惠不封顶",bannerDesc:"全系列商品均享，50杯起订"}],g=["金领卡目前为定向邀请制，仅对部分用户开放购买入口。","金领卡自会员开通之日起90日内有效，有效期内可使用金领卡内权益进行下单，逾期未使用的，视为放弃权益。金领卡内包含多项权益，各权益发放形式、有效期、使用规则详见各权益详情。","开通金领卡后，会员享有的喜贵宾特权、星球会员权益仍可正常使用。","为了给喜茶会员提供更丰富的权益，喜茶将可能适时调整权益内容，最新权益内容以金领卡页面公示为准。","金领卡权益仅限购卡人本人使用，不可退换，不可以兑换现金。","金领卡一经购买，不可延期、更换或退款。","购买金领卡按实付金额累积成长值及积分，使用金领卡发放的喜茶券时，券抵扣金额不再累积成长值和积分。"],M=[{title:"开卡记录",route:f.a.premiumMemberRecord,id:v.a.open_record}],u&&(g.length=0,M.unshift({title:"开卡须知",route:f.a.premiumMemberPurchaseNotes,id:v.a.open_notice})),l)return e.next=27,n.apiController.fetchBenefitChangeData();e.next=30;break;case 27:e.t0=e.sent,e.next=31;break;case 30:e.t0=null;case 31:_=function(){n.viewModel.updateModel({loading:!1}),n.viewModel.computedBottomBtn()},n.premiumMemberModel.updateModel({premiumMemberComboList:c?[]:d,memberDetail:c?r:null,bgImg:c?h.f:h.g,showChangePrivilegeBtn:!!l,benefitContrastDetail:e.t0||null},_),n.privilegeModel.updateModel({privilegeList:b,openingBenefit:c?null:p}),n.purchaseNotesModel.updateModel({notes:g}),n.viewModel.updateModel({navigatorBarList:M}),n.sendPoint("show","8.308.1.1",{card_status:Number(r&&r.memberStatus||0)+1});case 38:case"end":return e.stop()}}),e,t)}))),n.onSelectComboHandel=function(e){n.premiumMemberModel.updateModel({selectComboIndex:e},(function(){n.viewModel.computedBottomBtn()}))},n.checkUserLogin=function(){var e=n.props.user;return!e||!e.isGuest||(e.checkLoginPipeline({triggerPath:f.a.premiumMember,loginCallBack:function(){n.initialize()}}),!1)},n.onRouteBtnClick=function(e,t){t===v.a.open_record&&!n.checkUserLogin()||(N.b.to(e),e=n.premiumMemberModel.memberInfo.memberStatus,n.sendPoint("show",["8.308.2.1","8.308.2.2","8.308.2.3"][t],{card_status:Number(e)+1}))},n.onBottomBtnClick=Object(R.a)((e=O()(A.a.mark((function e(i){var o,a,r,s,c,u;return A.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n.checkUserLogin()){e.next=2;break}return e.abrupt("return");case 2:o=(a=(r=n.premiumMemberModel).memberInfo).memberStatus,a=a.autoRenewal,r=r.isBeExpireMember,e.t0=i,e.next=e.t0===v.c.Pickout?7:e.t0===v.c.Renew?10:e.t0===v.c.Active?28:31;break;case 7:return N.b.tab(f.a.index),n.sendPoint("click",r&&!a?"8.308.2.6":"8.308.2.5",{card_status:Number(o)+1}),e.abrupt("break",31);case 10:return e.next=12,n.apiController.fetchBenefitChangeData();case 12:if(e.t1=e.sent,e.t1){e.next=15;break}e.t1=null;case 15:if(s=e.t1){e.next=18;break}return e.abrupt("return");case 18:return c=s.hasDifference,n.premiumMemberModel.updateModel({benefitContrastDetail:s||null}),e.next=22,n.apiController.fetchGuestPremiumPageInfo();case 22:return n.premiumMemberModel.updateModel({premiumMemberComboList:u=void 0===(u=((u=e.sent)||{}).skus)?[]:u},(function(){c?n.sendPoint("show","8.308.2.16",{click_in:2}):n.handleOpenPremium()})),n.privilegeModel.updateModel({showBenefitChangeModal:c}),n.sendPoint("click",r&&!a?"8.308.2.7":"8.308.2.20",{}),e.abrupt("break",31);case 28:return n.handleOpenPremium(),n.sendPoint("click","8.308.2.4",{card_status:Number(o)+1}),e.abrupt("break",31);case 31:case"end":return e.stop()}}),e,t)}))),function(t){return e.apply(this,arguments)}),1e3),n.onChangeTipClick=function(e){n.privilegeModel.updateModel({showBenefitChangeModal:!0})},n.onBenefitModalClose=function(){n.privilegeModel.updateModel({showBenefitModal:!1})},n.toggleBenefitModal=function(e){var t,i=n.privilegeModel.state.showBenefitModal,o=n.premiumMemberModel.memberInfo,a=void 0===(a=n.privilegeModel.state.privilegeList)?[]:a,r=["8.308.1.2","8.308.1.4","8.308.1.5"];n.privilegeModel.updateModel({showBenefitModal:!i,BenefitModalIdx:e}),1<a.length&&1===e?(a=void 0===(a=(i=a[e].activityData||{}).taskStatus)?0:a,t=void 0===(t=i.targetPoints)?0:t,i=void 0===(i=i.collectPoints)?0:i,n.sendPoint("click",r[e],{card_status:Number(o&&o.memberStatus||0)+1,active_status:a+1,set_point_type:i+"/"+t})):n.sendPoint("click",r[e],{card_status:Number(o&&o.memberStatus||0)+1})},n.onClickSubButton=function(){var e,t=(e=n.viewModel.state).isSubCoupon,i=n.premiumMemberModel.memberInfo;(e=e.isSubCouponAways)&&n.viewModel.updateModel({isSubCoupon:!0}),t||(z.a.emit("memberSubscribeModelEvent",""),n.sendPoint("click","8.308.1.3",{card_status:Number(i&&i.memberStatus||0)+1}))},n.onBenefitChangeModalClose=function(){n.privilegeModel.updateModel({showBenefitChangeModal:!1})},n.onPaySuccessModalClose=function(){var e=n.viewModel.state.paySuccessModal;e&&(n.viewModel.updateModel({paySuccessModal:i()({},e,{visible:!1})}),z.a.emit("memberSubscribeModelEvent",""))},n.onSubBtnCB=function(){var e=J.a.getPrevRoutePath();e.includes(f.a.settlement)||e.includes(f.a.cartSettlement)?N.b.back():N.b.tab(f.a.index)},n.onPaySuccessModalBtnClick=function(){z.a.emit("memberSubscribeModelEvent",""),n.viewModel.updateModel({isSubLinkBtnFlag:!0});var e=n.viewModel.state.paySuccessModal;n.sendPoint("click","8.308.2.11",{card_status:e&&e.firstOpen?1:n.premiumMemberModel.isExpireMember?2:3,button_type:1})},n.onPaySuccessCb=O()(A.a.mark((function e(){var i,o,a,r;return A.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=n.premiumMemberModel.isExpireMember,e.next=3,n.apiController.fetchPaySuccessModal();case 3:(r=e.sent)&&(o=r.periodBenefit,a=r.firstOpen,r=void 0===(r=r.expireTime)?"":r,n.viewModel.updateModel({paySuccessModal:{title:(a=void 0!==a&&a)?"恭喜开卡成功":"恭喜续费成功",subTitle:a||i?"":"有效期至"+r,visible:!0,firstOpen:a,coupons:[{img:o&&o.benefitPopImg?o.benefitPopImg:""}]}}),n.sendPoint("show","8.308.2.10",{card_status:a?1:i?2:3})),r=J.a.getPrevRoutePath(),(f.a.cloudSettlement.includes(r)||f.a.cartSettlement.includes(r))&&z.a.emit(q.f.openPremuimSuccess,{}),n.initialize();case 8:case"end":return e.stop()}}),e,t)}))),n.sendPoint=function(e,t,n){y.a.postUserBase({type:e,eventId:t,data:n||{}})},n.handleOpenPremium=Object(R.a)(O()(A.a.mark((function e(){var i,o,a,r,s;return A.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=n.premiumMemberModel.currentSelectCombo,o=G.a.getLang(o=K.a.lang,"member"),i){e.next=5;break}return e.abrupt("return");case 5:if(0===(i&&i.price?Number(i.price):0))return m.a.showToast({title:"请选择金额",icon:"none"}),e.abrupt("return");e.next=9;break;case 9:if(n.isPayBan)return e.abrupt("return");e.next=11;break;case 11:return n.isPayBan=!0,m.a.showLoading({title:o.common_loading}),e.prev=13,e.next=16,Object(j.h)(W(i,K.a));case 16:a=(s=e.sent).code,r=s.data,s=void 0===(s=s.message)?"":s,0!==a?F.a.showModal({content:s,confirmText:"确定",cancelText:"取消"}):Object(E.c)(r,O()(A.a.mark((function e(){return A.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:F.a.hideLoading(),setTimeout((function(){n.onPaySuccessCb()}),300);case 2:case"end":return e.stop()}}),e,t)})))),m.a.hideLoading(),n.isPayBan=!1,e.next=24;break;case 21:e.prev=21,e.t0=e.catch(13),H.a.pointScriptError({error:e.t0,page:"/pages/new_member/premium_member/index"});case 24:case"end":return e.stop()}}),e,t,[[13,21]])}))),1e3),n.fetchSku=O()(A.a.mark((function e(){var i;return A.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.apiController.fetchGuestPremiumPageInfo();case 2:n.premiumMemberModel.updateModel({premiumMemberComboList:i=void 0===(i=((i=e.sent)||{}).skus)?[]:i});case 5:case"end":return e.stop()}}),e,t)}))),n.premiumCardStatusStyle=function(e){var t,n="",i=void 0===(t=e.validDays)?0:t,o=void 0===(t=e.memberStatus)?0:t;if(15<i)n=e.expireTime+"到期";else switch(i){case 2:n="后天到期";break;case 1:n="明天到期";break;default:n=i<1&&1===o?"今天到期":0<i?`还有${e.validDays}天到期`:`已于${e.expireTime}到期`}return{txt:n,className:""}},n.onCanAlwaysSubscribeFun=function(e){n.viewModel.updateModel({isSubCouponAways:e=e.isAlways})},n.goToCommunityLbs=function(){N.b.to(f.a.communityQrcodePage+"?channelCode=gold_collar_page"),y.a.postUserBase({eventId:"8.316.2.1",type:"click"})},n}B=B.a,r()(Q,B),t()(Q,[{key:"componentWillMount",value:function(){this.initialize()}}]),B=Q,B=Object(u.a)([Object(d.c)({controllers:{ApiController:I},models:{ViewModel:S,PrivilegeModel:$,PremiumMemberModel:C,PurchaseNotesModel:_}})],B);var Y,X=n(67),Z=(n(1789),n(19));function ee(){var e,t;a()(this,ee);for(var n=arguments.length,i=Array(n),o=0;o<n;o++)i[o]=arguments[o];return(t=e=s()(this,(e=ee.__proto__||Object.getPrototypeOf(ee)).call.apply(e,[this].concat(i)))).$usedState=["anonymousState__temp4","anonymousState__temp5","anonymousState__temp6","$compid__2993","$compid__2994","$compid__2995","$compid__2996","$compid__2997","$compid__2998","$compid__2999","$compid__3000","$compid__3001","$compid__3002","loading","premiumMemberPageBg","anonymousState__temp","anonymousState__temp2","notes","isNoExpireMember","anonymousState__temp3","benefitContrastDetail","paySuccessModal","__fn_onBenefitChangeModalClose","__fn_onSubBtnCB"],e.config={navigationBarTitleText:"",disableScroll:!1,navigationStyle:"custom",titlePenetrate:"YES",transparentTitle:"auto",allowsBounceVertical:"NO"},e.$AF8Map={},e.$AF10Map={},e.$AF11Map={},e.$AF12Map={},e.customComponents=["LoginWrapper","HeyteaComponents","Loading","TitleBar","Notice","BottomBar","BenefitModal","SubscribeModal","BenefitChangeModal","PaySuccessModal","PointCollectCard"],s()(e,t)}Y=l.PureComponent,r()(ee,Y),t()(ee,[{key:"_constructor",value:function(){var e=this;c()(ee.prototype.__proto__||Object.getPrototypeOf(ee.prototype),"_constructor",this).apply(this,arguments),this.handleScroll=Object(g.a)((function(t){e.state.titleOpacity!==(t=1<(t=t.detail.scrollTop/80)?1:t)&&e.setState({titleOpacity:t})}),100),this.$$refs=new m.a.RefsArray}},{key:"_createData",value:function(){var e=this,t=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),n=Object(l.genCompid)(t+"$compid__2993"),a=(n=o()(n,2))[0],r=(n=n[1],Object(l.genCompid)(t+"$compid__2994")),s=(r=o()(r,2))[0],c=(r=r[1],Object(l.genCompid)(t+"$compid__2995")),u=(c=o()(c,2))[0],m=(c=c[1],Object(l.genCompid)(t+"$compid__2996")),p=(m=o()(m,2))[0],d=(m=m[1],Object(l.genCompid)(t+"$compid__2997")),b=(d=o()(d,2))[0],g=(d=d[1],Object(l.genCompid)(t+"$compid__2998")),v=(g=o()(g,2))[0],_=(g=g[1],Object(l.genCompid)(t+"$compid__2999")),y=(_=o()(_,2))[0],C=(_=_[1],Object(l.genCompid)(t+"$compid__3000")),w=(C=o()(C,2))[0],S=(C=C[1],Object(l.genCompid)(t+"$compid__3001")),k=(S=o()(S,2))[0],$=(S=S[1],Object(l.genCompid)(t+"$compid__3002")),P=($=o()($,2))[0],x=($=$[1],void 0===(x=this.__state.titleOpacity)?0:x),B=void 0!==(B=(O=this.viewModel.state).loading)&&B,A=O.bottomBtns,O=O.paySuccessModal,j=this.purchaseNotesModel.state.notes,F=(T=this.privilegeModel.state).showBenefitModal,I=T.BenefitModalIdx,D=T.showBenefitChangeModal,T=T.privilegeList,L=(G=this.viewController).onBenefitModalClose,N=G.onBenefitChangeModalClose,z=G.onBottomBtnClick,E=G.onPaySuccessModalClose,R=G.onPaySuccessModalBtnClick,G=G.initialize,U=(V=this.premiumMemberModel).isNoExpireMember,V=V.memberInfo,W=void 0===(W=this.premiumMemberModel.state.benefitContrastDetail)?null:W,H={width:Object(Z.j)(360)+"px",height:Object(Z.j)(360)+"px"},K=this._createPremiumMemberData(t+"cciazzzzzz")(),J=this._createPrivilegeData(t+"ccibzzzzzz")();return t=this._createPremiumMemberNavigatorData(t+"cciczzzzzz")(),this.$AF0=G,G=B?Object(M.c)("/img/activity/point_collect/loading.gif",-1):null,x="rgba(255,255,255,"+x+")",this.$AF1=z,this.$AF2=L,this.$AF3=function(){e.viewController.onBenefitChangeModalClose(),e.viewModel.updateModel({isSubCoupon:!0},(function(){}))},this.$AF4=function(){e.viewController.onBenefitChangeModalClose(),e.viewModel.state.isSubLinkBtnFlag&&e.viewController.onSubBtnCB()},z=function(){e.viewModel.updateModel({isSubCoupon:!0})},this.$AF5=N,this.$AF6=R,this.$AF7=E,l.propsManager.set({identityPath:f.a.premiumMember,loginForce:!0,onReLoad:this.$AF0},n,a),l.propsManager.set({route:f.a.premiumMember},r,s),B&&l.propsManager.set({loading:!0,style:H,fixedUrl:G},c,u),l.propsManager.set({title:"",backgroundColor:x},m,p),j.length&&!U&&l.propsManager.set({showTitle:!0,notes:j},d,b),l.propsManager.set({bottomBtns:A,onBottomBtnClick:this.$AF1},g,v),l.propsManager.set({title:"金领卡权益",visible:F,onClose:this.$AF2,index:I,pageInfo:T,isNoExpireMember:U,memberStatus:V&&V.memberStatus},_,y),l.propsManager.set({visible:!1,sceneValue:X.a.currency,successToast:"已开启券提醒",onSuccess:this.$AF3,onCanAlwaysSubscribe:this.viewController.onCanAlwaysSubscribeFun,onComplete:this.$AF4,limitCb:z},C,w),W&&l.propsManager.set({handleRenew:this.viewController.handleOpenPremium,benefitContrastDetail:W,visible:D,onClose:this.$AF5},S,k),O&&l.propsManager.set(i()({},O,{onBottonClick:this.$AF6,onCloseIconClick:this.$AF7}),$,P),Object.assign(this.__state,{anonymousState__temp4:G,anonymousState__temp5:x,anonymousState__temp6:z,$compid__2993:n,$compid__2994:r,$compid__2995:c,$compid__2996:m,$compid__2997:d,$compid__2998:g,$compid__2999:_,$compid__3000:C,$compid__3001:S,$compid__3002:$,loading:B,premiumMemberPageBg:h.c,anonymousState__temp:K,anonymousState__temp2:J,notes:j,isNoExpireMember:U,anonymousState__temp3:t,benefitContrastDetail:W,paySuccessModal:O}),this.__state}},{key:"_createPremiumMemberData",value:function(e){var t=this;return function(){var e=(a=t.premiumMemberModel.state).bgImg,n=a.premiumMemberComboList,i=a.selectComboIndex,o=a.memberDetail,a=a.showChangePrivilegeBtn,r=(c=t.viewController).onSelectComboHandel,s=c.onChangeTipClick,c=c.premiumCardStatusStyle,u=t.premiumMemberModel.isActivateMember,m=void 0===(m=(o||{}).totalDiscountAmount)?0:m,p=(m=String(Number(m)).includes(".")?m:Number(m),!u&&n.length?Object(l.internal_inline_style)({display:"none"}):null);return c=o?c(o).txt:null,t.$AF9=s,{anonymousState__temp7:p,anonymousState__temp10:c,loopArray1140:!u&&n.length?n.map((function(e,o){e={$original:Object(l.internal_get_original)(e)};var a=!u&&n.length?b()("p-premium-detail-buy-btn","btn"+o,i===o&&"active"):null,s="ccidz"+o;return t.$AF8Map[s]=function(){r(o)},{$LS__temp9:a,_$indexKey:s,$original:e.$original}})):[],bgImg:e,isActivateMember:u,premiumMemberComboList:n,memberDetail:o,showChangePrivilegeBtn:a,showPrice:m}}}},{key:"_createPrivilegeData",value:function(e){var t=this;return function(){var n=t.privilegeModel.state.privilegeList,i=t.viewModel.state.isSubCoupon,o=(r=t.viewController).toggleBenefitModal,a=r.onClickSubButton,r=t.premiumMemberModel.isNoExpireMember;return n.length?{anonymousState__temp13:Object(M.c)("img/new_member/premium_member/pre-sub-bg1.png"),anonymousState__temp14:Object(M.c)("img/activity/pre-privilege-title.png"),loopArray1141:n.map((function(i,r){var s=(i={$original:Object(l.internal_get_original)(i)}).$original.id===v.d.CollectCard?t._createCollectCardData(e+"cciezzzzzz"+r)(n[r]):null,c="ccifz"+r,u=(t.$AF10Map[c]=function(){return o(r)},"ccigz"+r);return t.$AF11Map[u]=function(e){e.stopPropagation(),a()},{$LS__temp12:s,_$indexKey2:c,_$indexKey3:u,$LS__temp16:i.$original.id===v.d.CollectCard?Object(l.internal_inline_style)({width:"100%"}):null,$original:i.$original}})),privilegeList:n,EPrivilegeType:v.d,isNoExpireMember:r,isWeapp:!0,isSubCoupon:i}:null}}},{key:"_createCollectCardData",value:function(e){var t=this;return function(n){var i,a=Object(l.genCompid)(e+"$compid__3003"),r=(a=o()(a,2))[0],s=(c=t.premiumMemberModel).isActivateMember,c=c.isExpireMember,u="",m=(i=(i=(n=n||{}).data)||{}).activityTitle,p=void 0===(p=i.collectPoints)?0:p,d=void 0===(d=i.targetPoints)?0:d,b=void 0===(b=i.rewardName)?"":b,f=void 0===(f=i.progressStatus)?0:f,h=void 0===(h=i.taskStatus)?0:h,g=void 0===(g=i.orderDesc)?"":g,M=i.loyaltyIcon;return s&&!c?(0===f?u=0===p?"完成"+d+"笔"+g+"，得"+b:"再下"+(d-p)+"笔"+g+"，得"+b:1===f&&(u="集点完成，恭喜获得"+b),2===h&&(u=1===f?"集点完成，恭喜获得"+b:"未在指定时间内完成")):u=void 0===m?"":m,g={title:u,des:"订单实付金额满"+(void 0===(i=i.paymentThreshold)?0:i)+"元可集点",totalPoint:d,fixedPoint:p,bgUrl:void 0===(n=n.img)?"":n,status:h,isOpen:s&&!c,progressSt:f,icon:void 0===M?"":M},l.propsManager.set({data:g,pageInfo:t.privilegeModel.state.privilegeList},a=a[1],r),{$compid__3003:a}}}},{key:"_createPremiumMemberNavigatorData",value:function(e){var t=this;return function(){var e=t.viewModel.state.navigatorBarList,n=t.viewController.onRouteBtnClick;return{loopArray1142:e.map((function(e,i){var o,a=void 0===(o=(e={$original:Object(l.internal_get_original)(e)}).$original.id)?0:o;return t.$AF12Map[o="ccihz"+i]=function(){n(e.$original.route,a)},i=Object(M.c)("img/new_member/premium_member/icon_arrow_gray_32_32.png"),{id:a,_$indexKey4:o,$LS__temp18:i,$original:e.$original}})),navigatorBarList:e}}}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){}},{key:"$AF2",value:function(e){}},{key:"$AF3",value:function(e){}},{key:"$AF4",value:function(e){}},{key:"$AF5",value:function(e){}},{key:"$AF6",value:function(e){}},{key:"$AF7",value:function(e){}},{key:"$AF8",value:function(e){for(var t,n=arguments.length,i=Array(1<n?n-1:0),o=1;o<n;o++)i[o-1]=arguments[o];return this.$AF8Map[e]&&(t=this.$AF8Map)[e].apply(t,i)}},{key:"$AF9",value:function(e){}},{key:"$AF10",value:function(e){for(var t,n=arguments.length,i=Array(1<n?n-1:0),o=1;o<n;o++)i[o-1]=arguments[o];return this.$AF10Map[e]&&(t=this.$AF10Map)[e].apply(t,i)}},{key:"$AF11",value:function(e){for(var t,n=arguments.length,i=Array(1<n?n-1:0),o=1;o<n;o++)i[o-1]=arguments[o];return"object"==typeof i&&i.stopPropagation&&i.stopPropagation(),this.$AF11Map[e]&&(t=this.$AF11Map)[e].apply(t,i)}},{key:"$AF12",value:function(e){for(var t,n=arguments.length,i=Array(1<n?n-1:0),o=1;o<n;o++)i[o-1]=arguments[o];return this.$AF12Map[e]&&(t=this.$AF12Map)[e].apply(t,i)}}]),Y=r=ee,r.$$events=["handleScroll","$AF8","$AF9","$AF10","$AF11","$AF12"],r.$$componentPath="pages/new_member/premium-member/index",t=Y,t=Object(u.a)([Object(p.inject)("shoppingBagStore","user","pmsActivity","cloudShoppingBagStore","activityStore","partyStore"),p.observer,Object(d.e)({controllers:{EventController:T,ViewController:B,ApiController:I},models:{ViewModel:S,PremiumMemberModel:C,PrivilegeModel:$,PurchaseNotesModel:_}})],t),Component(n(0).default.createComponent(t,!0))},544:function(e,t,n){e.exports=n.p+"pages/new_member/premium-member/index.wxml"}},[[3220,0,1,2,4,3]]]); 
 			}); 	require("pages/new_member/premium-member/index.js");
 		__wxRoute = 'pages/new_member/premium-member/purchase_notes/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/premium-member/purchase_notes/index.js';	define("pages/new_member/premium-member/purchase_notes/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[721],{1790:function(t,e,n){n(545)},1791:function(t,e,n){},3530:function(t,e,n){n.r(e),n(1790),e=n(1);var o,s=n.n(e),r=(e=n(5),n.n(e)),p=(e=n(6),e=n.n(e),n(3)),a=n.n(p),i=(p=n(9),n.n(p)),c=(p=n(7),p=n.n(p),n(0)),_=n.n(c),m=n(48);function u(){var t,e;r()(this,u);for(var n=arguments.length,o=Array(n),s=0;s<n;s++)o[s]=arguments[s];return(e=t=a()(this,(e=u.__proto__||Object.getPrototypeOf(u)).call.apply(e,[this].concat(o)))).$usedState=["$compid__2980","notes"],t.fetchNotes=function(){t.setState({notes:["金领卡自会员开通之日起90日内有效，有效期内可使用金领卡内权益进行下单，逾期未使用的，视为放弃权益。金领卡内包含多项权益，各权益发放形式、有效期、详细使用规则详见各权益详情。","开通金领卡后，会员享有的喜贵宾特权、星球会员权益仍可正常使用。","为了给喜茶会员提供更丰富的权益，喜茶将可能适时调整权益内容，最新权益内容以金领卡页面公示为准。","金领卡权益仅限购卡人本人使用，不可退换，不可以兑换现金。","金领卡一经购买，不可延期、更换或退款。","购买金领卡按实付金额累积成长值及积分，使用金领卡发放的喜茶券时，券抵扣金额累积成长值和积分。"]})},t.customComponents=["Notes"],a()(t,e)}n(1791),o=c.Component,p()(u,o),e()(u,[{key:"_constructor",value:function(){i()(u.prototype.__proto__||Object.getPrototypeOf(u.prototype),"_constructor",this).apply(this,arguments),this.state={notes:[]},this.$$refs=new _.a.RefsArray}},{key:"componentWillMount",value:function(){Object(m.b)("开卡须知"),this.fetchNotes()}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.$prefix,e=(t=Object(c.genCompid)(t+"$compid__2980"),(t=s()(t,2))[0]);return c.propsManager.set({notes:this.__state.notes},t=t[1],e),Object.assign(this.__state,{$compid__2980:t}),this.__state}}]),o=p=u,p.$$events=[],p.$$componentPath="pages/new_member/premium-member/purchase_notes/index",e=o,Component(n(0).default.createComponent(e,!0))},545:function(t,e,n){t.exports=n.p+"pages/new_member/premium-member/purchase_notes/index.wxml"}},[[3530,0,1,2,3]]]); 
 			}); 	require("pages/new_member/premium-member/purchase_notes/index.js");
 		__wxRoute = 'pages/new_member/young_member/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/young_member/index.js';	define("pages/new_member/young_member/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[752],{1792:function(e,t,n){n(546)},1793:function(e,t,n){},3240:function(e,t,n){n.r(t),n(1792),t=n(2);var a=n.n(t),o=(t=n(8),n.n(t)),i=(t=n(1),n.n(t)),s=(t=n(5),n.n(t)),r=(t=n(6),t=n.n(t),n(3)),p=n.n(r),c=(r=n(9),n.n(r)),m=(r=n(7),r=n.n(r),n(0)),u=n.n(m),g=n(20),l=n(4),y=n(11),_=n(18),h=n(241),d={code:0,data:{identityStatus:0,identityType:0,pageConfig:{pageItems:[{img:"",linkType:0}],stuWarnPopImg:"",shareContent:{shareWeappImg:"https://static.heytea.com/taro_trial/v1/img/new_member/young/v1/young-share-weapp.png",shareAlipayBigImg:"https://static.heytea.com/taro_trial/v1/img/new_member/young/v1/young-share-alipay-big.png",shareAlipayLitImg:"https://static.heytea.com/taro_trial/v1/img/new_member/young/v1/young-share-alipay-big.png",shareText:"前端好美"}}},message:"string",requestId:"string"},b=n(13),f=(n(1793),l.c.hosts.cdn),v=l.c.routes,$={1:{cssName:"link-know-more",url:v.youngMemberRules,eventReport:"8.311.1.5"},2:{cssName:"link-young-shop-list",url:v.ChooseYoungMemberShop,eventReport:"8.311.1.3"},3:{cssName:"link-member-code",url:v.memberQrCode,eventReport:"8.311.1.4"},4:{cssName:"link-student-member",url:v.studentMember,eventReport:"8.311.4.3"}};function k(){var e,t;s()(this,k);for(var n=arguments.length,a=Array(n),o=0;o<n;o++)a[o]=arguments[o];return(t=e=p()(this,(e=k.__proto__||Object.getPrototypeOf(k)).call.apply(e,[this].concat(a)))).config={navigationStyle:"custom",transparentTitle:"always",titlePenetrate:"YES",navigationBarTitleText:"",navigationBarBackgroundColor:"#000000"},e.$usedState=["anonymousState__temp","anonymousState__temp6","anonymousState__temp7","loopArray1132","$compid__2973","$compid__2974","$compid__2975","isLoading","pageItems","dealLinkType"],e.$AF0Map={},e.customComponents=["Navbar","HtModal","HeyteaImage"],p()(e,t)}l=u.a.Component,r()(k,l),t()(k,[{key:"_constructor",value:function(e){c()(k.prototype.__proto__||Object.getPrototypeOf(k.prototype),"_constructor",this).call(this,e),this.$$refs=new u.a.RefsArray}},{key:"_createData",value:function(){var e,t=this,n=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),s=Object(m.genCompid)(n+"$compid__2973"),r=(s=i()(s,2))[0],p=(s=s[1],Object(m.genCompid)(n+"$compid__2974")),c=(p=i()(p,2))[0],u=(p=p[1],n=Object(m.genCompid)(n+"$compid__2975"),(n=i()(n,2))[0]),g=(n=n[1],Object(m.useState)(d.data)),l=(g=i()(g,2))[0],k=g[1],A=(g=Object(m.useState)(!0),(g=i()(g,2))[0]),w=g[1],O=(g=Object(m.useState)(!1),(g=i()(g,2))[0]),j=g[1],C=(Object(m.useEffect)((function(){C(),b.a.postUserBase({type:"show",eventId:"8.311.1.2"})}),[]),Object(m.useDidShow)((function(){b.a.postUserBase({type:"show",eventId:"8.311.1.2"})})),Object(m.useEffect)((function(){1===l.identityType&&b.a.postUserBase({type:"show",eventId:"8.311.1.6"})}),[l]),g=Object(m.useCallback)((function(e){e.stopPropagation()}),[]),e=o()(a.a.mark((function e(){var n,o;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Object(h.b)();case 2:if(e.t0=e.sent,e.t0){e.next=5;break}e.t0=d;case 5:n=(o=e.t0).code,o=o.data,0===n&&o&&(k(o),w(!1));case 9:case"end":return e.stop()}}),e,t)}))),function(){return e.apply(this,arguments)}),S=(Object(m.useShareAppMessage)((function(e){return"menu"===e.from&&b.a.postUserBase({type:"click",eventId:"8.311.4.1"}),{title:(e=void 0===(e=l.pageConfig.shareContent)?d.data.pageConfig.shareContent:e).shareText,path:v.YoungMember,imageUrl:e.shareWeappImg}})),function(e){e&&(b.a.postUserBase({type:"click",eventId:$[e].eventReport}),_.b.to($[e].url))}),I=function(){j(!0)},F=function(){b.a.postUserBase({type:"click",eventId:"8.311.1.6"}),_.b.to(v.studentMember)},T=l.identityType,x=(M=l.pageConfig).pageItems,M=M.stuWarnPopImg,B=A?""+Object(y.c)("/img/new_member/young/young-loading.gif?v=1",-1):null;return this.$AF1=g,g=""+Object(y.c)(M),this.$AF2=F,this.$AF3=I,this.$AF4=I,M=f+"/img/coupon/modal_close.png",F=A?[]:x.map((function(e,n){var a=(i=(e={$original:Object(m.internal_get_original)(e)}).$original).img,o=i.linkType,i=x&&0<x.length?"young-member-item"+n:null,s=x&&0<x.length?""+Object(y.c)(a):null,r=(t.$AF0Map[n="cchez"+n]=function(){return S(o)},o&&[1,2,3,4].includes(o));return{img:a,linkType:o,$LS__temp3:i,$LS__temp5:s,_$indexKey:n,$LS__temp9:r,$original:e.$original}})),A||m.propsManager.set({fontColor:"#000000",isText:!0,darkIcon:!0,isPosition:!0,titleTxt:"",isPadding:!0},s,r),A||m.propsManager.set({visible:1===T&&!O},p,c),A||m.propsManager.set({className:"young-close-btn-img",onClick:this.$AF4,src:M},n,u),Object.assign(this.__state,{anonymousState__temp:B,anonymousState__temp6:g,anonymousState__temp7:M,loopArray1132:F,$compid__2973:s,$compid__2974:p,$compid__2975:n,isLoading:A,pageItems:x,dealLinkType:$}),this.__state}},{key:"$AF0",value:function(e){for(var t,n=arguments.length,a=Array(1<n?n-1:0),o=1;o<n;o++)a[o-1]=arguments[o];return this.$AF0Map[e]&&(t=this.$AF0Map)[e].apply(t,a)}},{key:"$AF1",value:function(e){e.stopPropagation()}},{key:"$AF2",value:function(e){}},{key:"$AF3",value:function(e){}},{key:"$AF4",value:function(e){}}]),l=r=k,r.$$events=["$AF0","$AF1","$AF2","$AF3"],r.$$componentPath="pages/new_member/young_member/index",(t=l).config={navigationStyle:"custom",transparentTitle:"always",titlePenetrate:"YES",navigationBarTitleText:"",navigationBarBackgroundColor:"#000000"},Object(g.inject)("user")(Object(g.observer)(t)),Component(n(0).default.createComponent(t,!0))},546:function(e,t,n){e.exports=n.p+"pages/new_member/young_member/index.wxml"}},[[3240,0,1,2,3]]]); 
 			}); 	require("pages/new_member/young_member/index.js");
 		__wxRoute = 'pages/new_member/young_member/rules/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/new_member/young_member/rules/index.js';	define("pages/new_member/young_member/rules/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../../newMemberCommon"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[753],{1794:function(e,t,n){n(547)},1795:function(e,t,n){},3533:function(e,t,n){n.r(t),n(1794),t=n(2);var o,a=n.n(t),i=(t=n(8),n.n(t)),r=(t=n(1),n.n(t)),c=(t=n(5),n.n(t)),m=(t=n(6),t=n.n(t),n(3)),u=n.n(m),p=(m=n(9),n.n(m)),s=(m=n(7),m=n.n(m),n(11)),_=n(18),g=n(241),l=n(22),y=n(0),$=n.n(y),b=n(19),f=n(13);function h(){var e,t;c()(this,h);for(var n=arguments.length,o=Array(n),a=0;a<n;a++)o[a]=arguments[a];return(t=e=u()(this,(e=h.__proto__||Object.getPrototypeOf(h)).call.apply(e,[this].concat(o)))).config={disableScroll:!0},e.$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","anonymousState__temp5","anonymousState__temp8","anonymousState__temp9","anonymousState__temp12","anonymousState__temp13","anonymousState__temp14","anonymousState__temp17","loopArray1133","loopArray1134","loopArray1135","$compid__2976","current","benefitImgs","detailRuleImgs","guidelinesImgs"],e.$AF1Map={},e.$AF4Map={},e.$AF6Map={},e.customComponents=["Loading"],u()(e,t)}n(1795),o=$.a.Component,m()(h,o),t()(h,[{key:"_constructor",value:function(e){p()(h.prototype.__proto__||Object.getPrototypeOf(h.prototype),"_constructor",this).call(this,e),this.$$refs=new $.a.RefsArray}},{key:"_createData",value:function(){var e,t=this,n=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),o=(n=Object(y.genCompid)(n+"$compid__2976"),(n=r()(n,2))[0]),c=(n=n[1],Object(y.useState)()),m=(c=r()(c,2))[0],u=c[1],p=(c=Object(y.useState)(1),(c=r()(c,2))[0]),$=c[1],h=(c=Object(y.useState)(0),(c=r()(c,2))[0]),A=c[1],d=Object(y.useRouter)().params.type,F=(Object(y.useEffect)((function(){F(),d&&$(Number(d)),f.a.postUserBase({type:"show",eventId:"8.311.3.1"})}),[]),e=i()(a.a.mark((function e(){var n;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Object(g.c)();case 2:0===(n=e.sent).code&&n.data&&u(n.data);case 4:case"end":return e.stop()}}),e,t)}))),function(){return e.apply(this,arguments)}),S=function(e){if(e===p)return $(0);$(e)},j=(c=function(){f.a.postUserBase({type:"click",eventId:"8.311.3.2"}),_.b.to(l.a.studentMember)},function(){_.b.to(l.a.ChooseYoungMemberShop)}),O=function(){A((function(e){return e+1}))},v=(m=m||{}).benefitImgs,w=m.detailRuleImgs,k=(m=void 0===(m=m.guidelinesImgs)?[]:m,(v=void 0===v?[]:v).concat(w=void 0===w?[]:w).concat(m)),M=Object(s.c)("/img/new_member/young/young-loading.gif?v=1",-1),x={width:Object(b.j)(200)+"px",height:Object(b.j)(200)+"px"},I=(this.$AF0=function(){return S(1)},Object(s.c)("/img/new_member/young/icon/icon_book.png")),C=Object(s.c)("/img/new_member/young/icon/icon_cap.png"),R=Object(s.c)("/img/common/icon_arrow_down_black.png"),L=(this.$AF2=j,this.$AF3=function(){return S(2)},j=Object(s.c)("/img/new_member/young/icon/icon_book.png"),Object(s.c)("/img/common/icon_arrow_down_black.png")),z=(this.$AF5=function(){return S(3)},Object(s.c)("/img/new_member/young/icon/icon_book.png")),K=Object(s.c)("/img/new_member/young/icon/icon_cap.png"),P=Object(s.c)("/img/common/icon_arrow_down_black.png"),U=(this.$AF7=c,c=Object(s.c)("/img/new_member/young/icon/icon_right_black.png"),v.map((function(e,n){return e={$original:Object(y.internal_get_original)(e)},t.$AF1Map[n="cchfz"+n]=O,{_$indexKey:n,$LS__temp7:Object(s.c)(e.$original),$original:e.$original}}))),B=w.map((function(e,n){return e={$original:Object(y.internal_get_original)(e)},t.$AF4Map[n="cchgz"+n]=O,{_$indexKey2:n,$LS__temp11:Object(s.c)(e.$original),$original:e.$original}})),J=m.map((function(e,n){return e={$original:Object(y.internal_get_original)(e)},t.$AF6Map[n="cchhz"+n]=O,{_$indexKey3:n,$LS__temp16:Object(s.c)(e.$original),$original:e.$original}}));return y.propsManager.set({fixedUrl:M,style:x,loading:0===k.length||h<k.length},n,o),Object.assign(this.__state,{anonymousState__temp:M,anonymousState__temp2:x,anonymousState__temp3:I,anonymousState__temp4:C,anonymousState__temp5:R,anonymousState__temp8:j,anonymousState__temp9:L,anonymousState__temp12:z,anonymousState__temp13:K,anonymousState__temp14:P,anonymousState__temp17:c,loopArray1133:U,loopArray1134:B,loopArray1135:J,$compid__2976:n,current:p,benefitImgs:v,detailRuleImgs:w,guidelinesImgs:m}),this.__state}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){for(var t,n=arguments.length,o=Array(1<n?n-1:0),a=1;a<n;a++)o[a-1]=arguments[a];return this.$AF1Map[e]&&(t=this.$AF1Map)[e].apply(t,o)}},{key:"$AF2",value:function(e){}},{key:"$AF3",value:function(e){}},{key:"$AF4",value:function(e){for(var t,n=arguments.length,o=Array(1<n?n-1:0),a=1;a<n;a++)o[a-1]=arguments[a];return this.$AF4Map[e]&&(t=this.$AF4Map)[e].apply(t,o)}},{key:"$AF5",value:function(e){}},{key:"$AF6",value:function(e){for(var t,n=arguments.length,o=Array(1<n?n-1:0),a=1;a<n;a++)o[a-1]=arguments[a];return this.$AF6Map[e]&&(t=this.$AF6Map)[e].apply(t,o)}},{key:"$AF7",value:function(e){}}]),o=m=h,m.$$events=["$AF0","$AF1","$AF2","$AF3","$AF4","$AF5","$AF6","$AF7"],m.$$componentPath="pages/new_member/young_member/rules/index",(t=o).config={disableScroll:!0},Component(n(0).default.createComponent(t,!0))},547:function(e,t,n){e.exports=n.p+"pages/new_member/young_member/rules/index.wxml"}},[[3533,0,1,2,3]]]); 
 			}); 	require("pages/new_member/young_member/rules/index.js");
 	