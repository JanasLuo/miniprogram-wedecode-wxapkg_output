	var __wxAppConsole__ = console;definePlugin("plugin://wx95a7d2b78cf30f98", function(define, require, module, exports, global, wx, App, Page, Component, Behavior, getApp, getCurrentPages, console, requireMiniProgram, WXWebAssembly, __wxCodeSpace__) {            var __vd_version_info__=__vd_version_info__||{};            if (typeof console === 'undefined') {console=__wxAppConsole__; };			
			/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx_wx95a7d2b78cf30f98=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx_wx95a7d2b78cf30f98:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx_wx95a7d2b78cf30f98 || [];
function gz$gwx_wx95a7d2b78cf30f98_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx95a7d2b78cf30f98_1)return __WXML_GLOBAL__.ops_cached.$gwx_wx95a7d2b78cf30f98_1
__WXML_GLOBAL__.ops_cached.$gwx_wx95a7d2b78cf30f98_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'autopause']])
Z(z[0])
Z([[7],[3,'autoplay']])
Z([[7],[3,'backgroundMute']])
Z([3,'onEnterpictureinpicture'])
Z([3,'onFullscreenChange'])
Z([3,'onLeavepictureinpicture'])
Z([3,'onNetStatus'])
Z([3,'onPlayEvent'])
Z([[7],[3,'debug']])
Z([[7],[3,'enableRecvMessage']])
Z([3,'video-livePlayer'])
Z([[7],[3,'maxCache']])
Z([[7],[3,'minCache']])
Z([[7],[3,'mode']])
Z([[7],[3,'muted']])
Z([[7],[3,'objectFit']])
Z([[7],[3,'orientation']])
Z([[7],[3,'pictureInPictureMode']])
Z([[7],[3,'soundMode']])
Z([[7],[3,'playUrl']])
Z([3,'width:100%;height:100%; position:absolute;'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx95a7d2b78cf30f98_1);return __WXML_GLOBAL__.ops_cached.$gwx_wx95a7d2b78cf30f98_1
}
function gz$gwx_wx95a7d2b78cf30f98_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx95a7d2b78cf30f98_2)return __WXML_GLOBAL__.ops_cached.$gwx_wx95a7d2b78cf30f98_2
__WXML_GLOBAL__.ops_cached.$gwx_wx95a7d2b78cf30f98_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'aspect']])
Z([[7],[3,'audioQuality']])
Z([[7],[3,'autoFocus']])
Z([[7],[3,'autopush']])
Z([[7],[3,'backgroundMute']])
Z([[7],[3,'beauty']])
Z([[7],[3,'beautyStyle']])
Z([3,'onBgmComplete'])
Z([3,'onBgmProgress'])
Z([3,'onBgmStart'])
Z([3,'onError'])
Z([3,'onNetStatus'])
Z([3,'onPushEvent'])
Z([[7],[3,'customEffect']])
Z([[7],[3,'debug']])
Z([[7],[3,'devicePosition']])
Z([[7],[3,'enableCamera']])
Z([[7],[3,'enableVideoCustomRender']])
Z([[7],[3,'eyeBigness']])
Z([[7],[3,'faceThinness']])
Z([[7],[3,'filter']])
Z([3,'camera-push'])
Z([[7],[3,'maxBitrate']])
Z([[7],[3,'minBitrate']])
Z([[7],[3,'mirror']])
Z([[7],[3,'mode']])
Z([[7],[3,'muted']])
Z([[7],[3,'orientation']])
Z([[7],[3,'pictureInPictureMode']])
Z([[7],[3,'skinSmoothness']])
Z([[7],[3,'skinWhiteness']])
Z([3,'width:100%;height:100%;position:absolute;'])
Z([[7],[3,'pushUrl']])
Z([[7],[3,'waitingImage']])
Z([[7],[3,'whiteness']])
Z([[7],[3,'zoom']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx95a7d2b78cf30f98_2);return __WXML_GLOBAL__.ops_cached.$gwx_wx95a7d2b78cf30f98_2
}
__WXML_GLOBAL__.ops_set.$gwx_wx95a7d2b78cf30f98=z;
__WXML_GLOBAL__.ops_init.$gwx_wx95a7d2b78cf30f98=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./components/live-room-play/play.wxml','./components/live-room-push/push.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_wx95a7d2b78cf30f98_1()
var oB=_mz(z,'live-player',['autoPauseIfNavigate',0,'autoPauseIfOpenNative',1,'autoplay',1,'backgroundMute',2,'bindenterpictureinpicture',3,'bindfullscreenchange',4,'bindleavepictureinpicture',5,'bindnetstatus',6,'bindstatechange',7,'debug',8,'enableRecvMessage',9,'id',10,'maxCache',11,'minCache',12,'mode',13,'muted',14,'objectFit',15,'orientation',16,'pictureInPictureMode',17,'soundMode',18,'src',19,'style',20],[],e,s,gg)
var xC=_n('slot')
_(oB,xC)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx_wx95a7d2b78cf30f98_2()
var fE=_mz(z,'live-pusher',['aspect',0,'audioQuality',1,'autoFocus',1,'autopush',2,'backgroundMute',3,'beauty',4,'beautyStyle',5,'bindbgmcomplete',6,'bindbgmprogress',7,'bindbgmstart',8,'binderror',9,'bindnetstatus',10,'bindstatechange',11,'customEffect',12,'debug',13,'devicePosition',14,'enableCamera',15,'enableVideoCustomRender',16,'eyeBigness',17,'faceThinness',18,'filter',19,'id',20,'maxBitrate',21,'minBitrate',22,'mirror',23,'mode',24,'muted',25,'orientation',26,'pictureInPictureMode',27,'skinSmoothness',28,'skinWhiteness',29,'style',30,'url',31,'waitingImage',32,'whiteness',33,'zoom',34],[],e,s,gg)
var cF=_n('slot')
_(fE,cF)
_(r,fE)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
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

				global.__wxAppCode__['plugin-private://wx95a7d2b78cf30f98/components/live-room-play/play.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx95a7d2b78cf30f98/components/live-room-play/play.wxml'] = [$gwx_wx95a7d2b78cf30f98, './components/live-room-play/play.wxml' ];else global.__wxAppCode__['plugin-private://wx95a7d2b78cf30f98/components/live-room-play/play.wxml'] = $gwx_wx95a7d2b78cf30f98( './components/live-room-play/play.wxml' );
		global.__wxAppCode__['plugin-private://wx95a7d2b78cf30f98/components/live-room-push/push.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx95a7d2b78cf30f98/components/live-room-push/push.wxml'] = [$gwx_wx95a7d2b78cf30f98, './components/live-room-push/push.wxml' ];else global.__wxAppCode__['plugin-private://wx95a7d2b78cf30f98/components/live-room-push/push.wxml'] = $gwx_wx95a7d2b78cf30f98( './components/live-room-push/push.wxml' );
		global.__wxAppCode__['plugin-private://wx95a7d2b78cf30f98/plugin.json'] = {"publicComponents":{"live-room-play":"components/live-room-play/play","live-room-push":"components/live-room-push/push"},"main":"index.js"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx95a7d2b78cf30f98/plugin.wxml'] = [$gwx_wx95a7d2b78cf30f98, './plugin.wxml' ];else global.__wxAppCode__['plugin-private://wx95a7d2b78cf30f98/plugin.wxml'] = $gwx_wx95a7d2b78cf30f98( './plugin.wxml' );
	
				define("@babel/runtime/helpers/defineProperty.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _defineProperty(e,r,n){return r in e?Object.defineProperty(e,r,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[r]=n,e}module.exports=_defineProperty; 
 			}); 
		define("@babel/runtime/helpers/typeof.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _typeof(o){return"function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?module.exports=_typeof=function(o){return typeof o}:module.exports=_typeof=function(o){return o&&"function"==typeof Symbol&&o.constructor===Symbol&&o!==Symbol.prototype?"symbol":typeof o},_typeof(o)}module.exports=_typeof; 
 			}); 
		define("api/data.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e={wxappid_whitelist:["wx32540bd863b27570","wx9b62cce063818e51","wxe05853c8bf6c73e3","wx2672757b4553d5d7","wxfa3e859ceb6f8e63","wx7ac3b756c6103521","wx99239a1c7de2627d"]};module.exports={getData:function(){return e},setData:function(t){e=function(e){for(var t=Array.prototype.slice.call(arguments,1),r=0;r<t.length;r+=1){var a=t[r];for(var c in a)a.hasOwnProperty(c)&&(e[c]=a[c])}return e}({},e=e||{},t)}}; 
 			}); 
		define("api/instance.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e,t=require("../@babel/runtime/helpers/defineProperty"),n=require("./data.js");module.exports=(t(e={liveRoomInstance:null,setLiveRoomPushInstance:null,livePusher:null,setLivePusher:function(e){this.livePusher=e},getLivePusher:function(){return this.livePusher},setLiveRoomInstance:function(e){this.liveRoomInstance=e},getLiveRoomInstance:function(){return this.liveRoomInstance}},"setLiveRoomPushInstance",(function(e){this.liveRoomPushInstance=e})),t(e,"getLiveRoomPushInstance",(function(){return this.liveRoomPushInstance})),t(e,"getConstant",(function(){return require("../constant/Constant.js")})),t(e,"setTestEnv",(function(e){n.setData({testEnv:1==e||1==e?1:0})})),t(e,"getBaseUrl",(function(){var e=n.getData();return e.testEnv&&1==e.testEnv?"https://test-bizlive.myqcloud.com/":"https://bizlive.myqcloud.com/"})),e); 
 			}); 
		define("components/libs/circular-json.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var r=require("../../@babel/runtime/helpers/typeof"),e=function(e,n){var t="\\x"+("0"+"~".charCodeAt(0).toString(16)).slice(-2),i="\\"+t,c=new n(t,"g"),a=new n(i,"g"),u=new n("(?:^|([^\\\\]))"+i),o=[].indexOf||function(r){for(var e=this.length;e--&&this[e]!==r;);return e},s=String;function l(r,e,n){return e instanceof Array?function(r,e,n){for(var t=0,i=e.length;t<i;t++)e[t]=l(r,e[t],n);return e}(r,e,n):e instanceof s?e.length?n.hasOwnProperty(e)?n[e]:n[e]=function(r,e){for(var n=0,t=e.length;n<t;r=r[e[n++].replace(a,"~")]);return r}(r,e.split("~")):r:e instanceof Object?function(r,e,n){for(var t in e)e.hasOwnProperty(t)&&(e[t]=l(r,e[t],n));return e}(r,e,n):e}var f={stringify:function(e,n,a,u){return f.parser.stringify(e,function(e,n,a){var u,s,l=!1,f=!!n,p=[],h=[e],g=[e],v=[a?"~":"[Circular]"],y=e,w=1;return f&&(s="object"===r(n)?function(r,e){return""!==r&&n.indexOf(r)<0?void 0:e}:n),function(e,n){return f&&(n=s.call(this,e,n)),l?(y!==this&&(u=w-o.call(h,this)-1,w-=u,h.splice(w,h.length),p.splice(w-1,p.length),y=this),"object"===r(n)&&n?(o.call(h,n)<0&&h.push(y=n),w=h.length,(u=o.call(g,n))<0?(u=g.push(n)-1,a?(p.push((""+e).replace(c,t)),v[u]="~"+p.join("~")):v[u]=v[0]):n=v[u]):"string"==typeof n&&a&&(n=n.replace(t,i).replace("~",t))):l=!0,n}}(e,n,!u),a)},parse:function(r,e){return f.parser.parse(r,function(r){return function(e,n){var c="string"==typeof n;return c&&"~"===n.charAt(0)?new s(n.slice(1)):(""===e&&(n=l(n,n,{})),c&&(n=n.replace(u,"$1~").replace(i,t)),r?r.call(this,e,n):n)}}(e))},parser:e};return f}(JSON,RegExp);module.exports=e; 
 			}); 
		define("components/libs/moment.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../../@babel/runtime/helpers/typeof");!function(e,n){"object"==("undefined"==typeof exports?"undefined":t(exports))&&"undefined"!=typeof module?module.exports=n():"function"==typeof define&&define.amd?define(n):(void 0).moment=n()}(0,(function(){function e(){return Ht.apply(null,arguments)}function n(t){return"[object Array]"===Object.prototype.toString.call(t)}function i(t){return t instanceof Date||"[object Date]"===Object.prototype.toString.call(t)}function r(t,e){return Object.prototype.hasOwnProperty.call(t,e)}function s(t,e){for(var n in e)r(e,n)&&(t[n]=e[n]);return r(e,"toString")&&(t.toString=e.toString),r(e,"valueOf")&&(t.valueOf=e.valueOf),t}function o(t,e,n,i){return nt(t,e,n,i,!0).utc()}function a(t){return null==t._pf&&(t._pf={empty:!1,unusedTokens:[],unusedInput:[],overflow:-2,charsLeftOver:0,nullInput:!1,invalidMonth:null,invalidFormat:!1,userInvalidated:!1,iso:!1}),t._pf}function u(t){if(null==t._isValid){var e=a(t);t._isValid=!(isNaN(t._d.getTime())||!(e.overflow<0)||e.empty||e.invalidMonth||e.invalidWeekday||e.nullInput||e.invalidFormat||e.userInvalidated),t._strict&&(t._isValid=t._isValid&&0===e.charsLeftOver&&0===e.unusedTokens.length&&void 0===e.bigHour)}return t._isValid}function d(t){var e=o(NaN);return null!=t?s(a(e),t):a(e).userInvalidated=!0,e}function l(t,e){var n,i,r;if(void 0!==e._isAMomentObject&&(t._isAMomentObject=e._isAMomentObject),void 0!==e._i&&(t._i=e._i),void 0!==e._f&&(t._f=e._f),void 0!==e._l&&(t._l=e._l),void 0!==e._strict&&(t._strict=e._strict),void 0!==e._tzm&&(t._tzm=e._tzm),void 0!==e._isUTC&&(t._isUTC=e._isUTC),void 0!==e._offset&&(t._offset=e._offset),void 0!==e._pf&&(t._pf=a(e)),void 0!==e._locale&&(t._locale=e._locale),It.length>0)for(n in It)void 0!==(r=e[i=It[n]])&&(t[i]=r);return t}function c(t){l(this,t),this._d=new Date(null!=t._d?t._d.getTime():NaN),!1===At&&(At=!0,e.updateOffset(this),At=!1)}function h(t){return t instanceof c||null!=t&&null!=t._isAMomentObject}function f(t){return 0>t?Math.ceil(t):Math.floor(t)}function m(t){var e=+t,n=0;return 0!==e&&isFinite(e)&&(n=f(e)),n}function _(t,e,n){var i,r=Math.min(t.length,e.length),s=Math.abs(t.length-e.length),o=0;for(i=0;r>i;i++)(n&&t[i]!==e[i]||!n&&m(t[i])!==m(e[i]))&&o++;return o+s}function y(){}function p(t){return t?t.toLowerCase().replace("_","-"):t}function v(t){var e=null;if(!zt[t]&&"undefined"!=typeof module&&module&&module.exports)try{e=Lt._abbr,require("./locale/"+t),g(e)}catch(t){}return zt[t]}function g(t,e){var n;return t&&((n=void 0===e?M(t):D(t,e))&&(Lt=n)),Lt._abbr}function D(t,e){return null!==e?(e.abbr=t,zt[t]=zt[t]||new y,zt[t].set(e),g(t),zt[t]):(delete zt[t],null)}function M(t){var e;if(t&&t._locale&&t._locale._abbr&&(t=t._locale._abbr),!t)return Lt;if(!n(t)){if(e=v(t))return e;t=[t]}return function(t){for(var e,n,i,r,s=0;s<t.length;){for(e=(r=p(t[s]).split("-")).length,n=(n=p(t[s+1]))?n.split("-"):null;e>0;){if(i=v(r.slice(0,e).join("-")))return i;if(n&&n.length>=e&&_(r,n,!0)>=e-1)break;e--}s++}return null}(t)}function Y(t,e){var n=t.toLowerCase();Nt[n]=Nt[n+"s"]=Nt[e]=t}function w(t){return"string"==typeof t?Nt[t]||Nt[t.toLowerCase()]:void 0}function S(t){var e,n,i={};for(n in t)r(t,n)&&((e=w(n))&&(i[e]=t[n]));return i}function k(t,n){return function(i){return null!=i?(b(this,t,i),e.updateOffset(this,n),this):T(this,t)}}function T(t,e){return t._d["get"+(t._isUTC?"UTC":"")+e]()}function b(t,e,n){return t._d["set"+(t._isUTC?"UTC":"")+e](n)}function O(e,n){var i;if("object"==t(e))for(i in e)this.set(i,e[i]);else if("function"==typeof this[e=w(e)])return this[e](n);return this}function U(t,e,n){var i=""+Math.abs(t),r=e-i.length;return(t>=0?n?"+":"":"-")+Math.pow(10,Math.max(0,r)).toString().substr(1)+i}function W(t,e,n,i){var r=i;"string"==typeof i&&(r=function(){return this[i]()}),t&&(Vt[t]=r),e&&(Vt[e[0]]=function(){return U(r.apply(this,arguments),e[1],e[2])}),n&&(Vt[n]=function(){return this.localeData().ordinal(r.apply(this,arguments),t)})}function C(t){return t.match(/\[[\s\S]/)?t.replace(/^\[|\]$/g,""):t.replace(/\\/g,"")}function G(t,e){return t.isValid()?(e=F(e,t.localeData()),Et[e]=Et[e]||function(t){var e,n,i=t.match(Zt);for(e=0,n=i.length;n>e;e++)Vt[i[e]]?i[e]=Vt[i[e]]:i[e]=C(i[e]);return function(r){var s="";for(e=0;n>e;e++)s+=i[e]instanceof Function?i[e].call(r,t):i[e];return s}}(e),Et[e](t)):t.localeData().invalidDate()}function F(t,e){function n(t){return e.longDateFormat(t)||t}var i=5;for(jt.lastIndex=0;i>=0&&jt.test(t);)t=t.replace(jt,n),jt.lastIndex=0,i-=1;return t}function P(t,e,n){se[t]=function(t){return"function"==typeof t&&"[object Function]"===Object.prototype.toString.call(t)}(e)?e:function(t){return t&&n?n:e}}function x(t,e){return r(se,t)?se[t](e._strict,e._locale):new RegExp(function(t){return t.replace("\\","").replace(/\\(\[)|\\(\])|\[([^\]\[]*)\]|\\(.)/g,(function(t,e,n,i,r){return e||n||i||r})).replace(/[-\/\\^$*+?.()|[\]{}]/g,"\\$&")}(t))}function H(t,e){var n,i=e;for("string"==typeof t&&(t=[t]),"number"==typeof e&&(i=function(t,n){n[e]=m(t)}),n=0;n<t.length;n++)oe[t[n]]=i}function L(t,e){H(t,(function(t,n,i,r){i._w=i._w||{},e(t,i._w,i,r)}))}function I(t,e,n){null!=e&&r(oe,t)&&oe[t](e,n._a,n,t)}function A(t,e){return new Date(Date.UTC(t,e+1,0)).getUTCDate()}function z(t,e){var n;return"string"==typeof e&&"number"!=typeof(e=t.localeData().monthsParse(e))||(n=Math.min(t.date(),A(t.year(),e)),t._d["set"+(t._isUTC?"UTC":"")+"Month"](e,n)),t}function N(t){return null!=t?(z(this,t),e.updateOffset(this,!0),this):T(this,"Month")}function Z(t){var e,n=t._a;return n&&-2===a(t).overflow&&(e=n[ue]<0||n[ue]>11?ue:n[de]<1||n[de]>A(n[ae],n[ue])?de:n[le]<0||n[le]>24||24===n[le]&&(0!==n[ce]||0!==n[he]||0!==n[fe])?le:n[ce]<0||n[ce]>59?ce:n[he]<0||n[he]>59?he:n[fe]<0||n[fe]>999?fe:-1,a(t)._overflowDayOfYear&&(ae>e||e>de)&&(e=de),a(t).overflow=e),t}function j(t){!1===e.suppressDeprecationWarnings&&"undefined"!=typeof console&&console.warn&&console.warn("Deprecation warning: "+t)}function E(t,e){var n=!0;return s((function(){return n&&(j(t+"\n"+(new Error).stack),n=!1),e.apply(this,arguments)}),e)}function V(t){var e,n,i=t._i,r=pe.exec(i);if(r){for(a(t).iso=!0,e=0,n=ve.length;n>e;e++)if(ve[e][1].exec(i)){t._f=ve[e][0];break}for(e=0,n=ge.length;n>e;e++)if(ge[e][1].exec(i)){t._f+=(r[6]||" ")+ge[e][0];break}i.match(ie)&&(t._f+="Z"),K(t)}else t._isValid=!1}function q(t,e,n,i,r,s,o){var a=new Date(t,e,n,i,r,s,o);return 1970>t&&a.setFullYear(t),a}function J(t){var e=new Date(Date.UTC.apply(null,arguments));return 1970>t&&e.setUTCFullYear(t),e}function $(t){return R(t)?366:365}function R(t){return t%4==0&&t%100!=0||t%400==0}function B(t,e,n){var i,r=n-e,s=n-t.day();return s>r&&(s-=7),r-7>s&&(s+=7),i=it(t).add(s,"d"),{week:Math.ceil(i.dayOfYear()/7),year:i.year()}}function Q(t,e,n){return null!=t?t:null!=e?e:n}function X(t){var e,n,i,r,s=[];if(!t._d){for(i=function(t){var e=new Date;return t._useUTC?[e.getUTCFullYear(),e.getUTCMonth(),e.getUTCDate()]:[e.getFullYear(),e.getMonth(),e.getDate()]}(t),t._w&&null==t._a[de]&&null==t._a[ue]&&function(t){var e,n,i,r,s,o,a;null!=(e=t._w).GG||null!=e.W||null!=e.E?(s=1,o=4,n=Q(e.GG,t._a[ae],B(it(),1,4).year),i=Q(e.W,1),r=Q(e.E,1)):(s=t._locale._week.dow,o=t._locale._week.doy,n=Q(e.gg,t._a[ae],B(it(),s,o).year),i=Q(e.w,1),null!=e.d?(r=e.d,s>r&&++i):r=null!=e.e?e.e+s:s),a=function(t,e,n,i,r){var s,o=6+r-i,a=J(t,0,1+o).getUTCDay();return r>a&&(a+=7),{year:(s=1+o+7*(e-1)-a+(n=null!=n?1*n:r))>0?t:t-1,dayOfYear:s>0?s:$(t-1)+s}}(n,i,r,o,s),t._a[ae]=a.year,t._dayOfYear=a.dayOfYear}(t),t._dayOfYear&&(r=Q(t._a[ae],i[ae]),t._dayOfYear>$(r)&&(a(t)._overflowDayOfYear=!0),n=J(r,0,t._dayOfYear),t._a[ue]=n.getUTCMonth(),t._a[de]=n.getUTCDate()),e=0;3>e&&null==t._a[e];++e)t._a[e]=s[e]=i[e];for(;7>e;e++)t._a[e]=s[e]=null==t._a[e]?2===e?1:0:t._a[e];24===t._a[le]&&0===t._a[ce]&&0===t._a[he]&&0===t._a[fe]&&(t._nextDay=!0,t._a[le]=0),t._d=(t._useUTC?J:q).apply(null,s),null!=t._tzm&&t._d.setUTCMinutes(t._d.getUTCMinutes()-t._tzm),t._nextDay&&(t._a[le]=24)}}function K(t){if(t._f!==e.ISO_8601){t._a=[],a(t).empty=!0;var n,i,r,s,o,u=""+t._i,d=u.length,l=0;for(r=F(t._f,t._locale).match(Zt)||[],n=0;n<r.length;n++)s=r[n],(i=(u.match(x(s,t))||[])[0])&&((o=u.substr(0,u.indexOf(i))).length>0&&a(t).unusedInput.push(o),u=u.slice(u.indexOf(i)+i.length),l+=i.length),Vt[s]?(i?a(t).empty=!1:a(t).unusedTokens.push(s),I(s,i,t)):t._strict&&!i&&a(t).unusedTokens.push(s);a(t).charsLeftOver=d-l,u.length>0&&a(t).unusedInput.push(u),!0===a(t).bigHour&&t._a[le]<=12&&t._a[le]>0&&(a(t).bigHour=void 0),t._a[le]=function(t,e,n){var i;return null==n?e:null!=t.meridiemHour?t.meridiemHour(e,n):null!=t.isPM?((i=t.isPM(n))&&12>e&&(e+=12),i||12!==e||(e=0),e):e}(t._locale,t._a[le],t._meridiem),X(t),Z(t)}else V(t)}function tt(t){var e=t._i,r=t._f;return t._locale=t._locale||M(t._l),null===e||void 0===r&&""===e?d({nullInput:!0}):("string"==typeof e&&(t._i=e=t._locale.preparse(e)),h(e)?new c(Z(e)):(n(r)?function(t){var e,n,i,r,o;if(0===t._f.length)return a(t).invalidFormat=!0,void(t._d=new Date(NaN));for(r=0;r<t._f.length;r++)o=0,e=l({},t),null!=t._useUTC&&(e._useUTC=t._useUTC),e._f=t._f[r],K(e),u(e)&&(o+=a(e).charsLeftOver,o+=10*a(e).unusedTokens.length,a(e).score=o,(null==i||i>o)&&(i=o,n=e));s(t,n||e)}(t):r?K(t):i(e)?t._d=e:et(t),t))}function et(r){var s=r._i;void 0===s?r._d=new Date:i(s)?r._d=new Date(+s):"string"==typeof s?function(t){var n=De.exec(t._i);null!==n?t._d=new Date(+n[1]):(V(t),!1===t._isValid&&(delete t._isValid,e.createFromInputFallback(t)))}(r):n(s)?(r._a=function(t,e){var n,i=[];for(n=0;n<t.length;++n)i.push(e(t[n],n));return i}(s.slice(0),(function(t){return parseInt(t,10)})),X(r)):"object"==t(s)?function(t){if(!t._d){var e=S(t._i);t._a=[e.year,e.month,e.day||e.date,e.hour,e.minute,e.second,e.millisecond],X(t)}}(r):"number"==typeof s?r._d=new Date(s):e.createFromInputFallback(r)}function nt(t,e,n,i,r){var s={};return"boolean"==typeof n&&(i=n,n=void 0),s._isAMomentObject=!0,s._useUTC=s._isUTC=r,s._l=n,s._i=t,s._f=e,s._strict=i,function(t){var e=new c(Z(tt(t)));return e._nextDay&&(e.add(1,"d"),e._nextDay=void 0),e}(s)}function it(t,e,n,i){return nt(t,e,n,i,!1)}function rt(t,e){var i,r;if(1===e.length&&n(e[0])&&(e=e[0]),!e.length)return it();for(i=e[0],r=1;r<e.length;++r)(!e[r].isValid()||e[r][t](i))&&(i=e[r]);return i}function st(t){var e=S(t),n=e.year||0,i=e.quarter||0,r=e.month||0,s=e.week||0,o=e.day||0,a=e.hour||0,u=e.minute||0,d=e.second||0,l=e.millisecond||0;this._milliseconds=+l+1e3*d+6e4*u+36e5*a,this._days=+o+7*s,this._months=+r+3*i+12*n,this._data={},this._locale=M(),this._bubble()}function ot(t){return t instanceof st}function at(t,e){W(t,0,0,(function(){var t=this.utcOffset(),n="+";return 0>t&&(t=-t,n="-"),n+U(~~(t/60),2)+e+U(~~t%60,2)}))}function ut(t){var e=(t||"").match(ie)||[],n=((e[e.length-1]||[])+"").match(Se)||["-",0,0],i=60*n[1]+m(n[2]);return"+"===n[0]?i:-i}function dt(t,n){var r,s;return n._isUTC?(r=n.clone(),s=(h(t)||i(t)?+t:+it(t))-+r,r._d.setTime(+r._d+s),e.updateOffset(r,!1),r):it(t).local()}function lt(t){return 15*-Math.round(t._d.getTimezoneOffset()/15)}function ct(){return this._isUTC&&0===this._offset}function ht(e,n){var i,s,o,a=e,u=null;return ot(e)?a={ms:e._milliseconds,d:e._days,M:e._months}:"number"==typeof e?(a={},n?a[n]=e:a.milliseconds=e):(u=ke.exec(e))?(i="-"===u[1]?-1:1,a={y:0,d:m(u[de])*i,h:m(u[le])*i,m:m(u[ce])*i,s:m(u[he])*i,ms:m(u[fe])*i}):(u=Te.exec(e))?(i="-"===u[1]?-1:1,a={y:ft(u[2],i),M:ft(u[3],i),d:ft(u[4],i),h:ft(u[5],i),m:ft(u[6],i),s:ft(u[7],i),w:ft(u[8],i)}):null==a?a={}:"object"==t(a)&&("from"in a||"to"in a)&&(o=function(t,e){var n;return e=dt(e,t),t.isBefore(e)?n=mt(t,e):((n=mt(e,t)).milliseconds=-n.milliseconds,n.months=-n.months),n}(it(a.from),it(a.to)),(a={}).ms=o.milliseconds,a.M=o.months),s=new st(a),ot(e)&&r(e,"_locale")&&(s._locale=e._locale),s}function ft(t,e){var n=t&&parseFloat(t.replace(",","."));return(isNaN(n)?0:n)*e}function mt(t,e){var n={milliseconds:0,months:0};return n.months=e.month()-t.month()+12*(e.year()-t.year()),t.clone().add(n.months,"M").isAfter(e)&&--n.months,n.milliseconds=+e-+t.clone().add(n.months,"M"),n}function _t(t,e){return function(n,i){var r;return null===i||isNaN(+i)||(function(t,e){ye[t]||(j(e),ye[t]=!0)}(e,"moment()."+e+"(period, number) is deprecated. Please use moment()."+e+"(number, period)."),r=n,n=i,i=r),yt(this,ht(n="string"==typeof n?+n:n,i),t),this}}function yt(t,n,i,r){var s=n._milliseconds,o=n._days,a=n._months;r=null==r||r,s&&t._d.setTime(+t._d+s*i),o&&b(t,"Date",T(t,"Date")+o*i),a&&z(t,T(t,"Month")+a*i),r&&e.updateOffset(t,o||a)}function pt(){var t=this.clone().utc();return 0<t.year()&&t.year()<=9999?"function"==typeof Date.prototype.toISOString?this.toDate().toISOString():G(t,"YYYY-MM-DD[T]HH:mm:ss.SSS[Z]"):G(t,"YYYYYY-MM-DD[T]HH:mm:ss.SSS[Z]")}function vt(t){var e;return void 0===t?this._locale._abbr:(null!=(e=M(t))&&(this._locale=e),this)}function gt(){return this._locale}function Dt(t,e){W(0,[t,t.length],0,e)}function Mt(t,e,n){return B(it([t,11,31+e-n]),e,n).week}function Yt(t,e){W(t,0,0,(function(){return this.localeData().meridiem(this.hours(),this.minutes(),e)}))}function wt(t,e){return e._meridiemParse}function St(t,e){e[fe]=m(1e3*("0."+t))}function kt(t){return t}function Tt(t,e,n,i){var r=M(),s=o().set(i,e);return r[n](s,t)}function bt(t,e,n,i,r){if("number"==typeof t&&(e=t,t=void 0),t=t||"",null!=e)return Tt(t,e,n,r);var s,o=[];for(s=0;i>s;s++)o[s]=Tt(t,s,n,r);return o}function Ot(t,e,n,i){var r=ht(e,n);return t._milliseconds+=i*r._milliseconds,t._days+=i*r._days,t._months+=i*r._months,t._bubble()}function Ut(t){return 0>t?Math.floor(t):Math.ceil(t)}function Wt(t){return 4800*t/146097}function Ct(t){return 146097*t/4800}function Gt(t){return function(){return this.as(t)}}function Ft(t){return function(){return this._data[t]}}function Pt(t,e,n,i,r){return r.relativeTime(e||1,!!n,t,i)}function xt(){var t,e,n=an(this._milliseconds)/1e3,i=an(this._days),r=an(this._months);t=f(n/60),e=f(t/60),n%=60,t%=60;var s=f(r/12),o=r%=12,a=i,u=e,d=t,l=n,c=this.asSeconds();return c?(0>c?"-":"")+"P"+(s?s+"Y":"")+(o?o+"M":"")+(a?a+"D":"")+(u||d||l?"T":"")+(u?u+"H":"")+(d?d+"M":"")+(l?l+"S":""):"P0D"}var Ht,Lt,It=e.momentProperties=[],At=!1,zt={},Nt={},Zt=/(\[[^\[]*\])|(\\)?(Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Q|YYYYYY|YYYYY|YYYY|YY|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|.)/g,jt=/(\[[^\[]*\])|(\\)?(LTS|LT|LL?L?L?|l{1,4})/g,Et={},Vt={},qt=/\d/,Jt=/\d\d/,$t=/\d{3}/,Rt=/\d{4}/,Bt=/[+-]?\d{6}/,Qt=/\d\d?/,Xt=/\d{1,3}/,Kt=/\d{1,4}/,te=/[+-]?\d{1,6}/,ee=/\d+/,ne=/[+-]?\d+/,ie=/Z|[+-]\d\d:?\d\d/gi,re=/[0-9]*['a-z\u00A0-\u05FF\u0700-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]+|[\u0600-\u06FF\/]+(\s*?[\u0600-\u06FF]+){1,2}/i,se={},oe={},ae=0,ue=1,de=2,le=3,ce=4,he=5,fe=6;W("M",["MM",2],"Mo",(function(){return this.month()+1})),W("MMM",0,0,(function(t){return this.localeData().monthsShort(this,t)})),W("MMMM",0,0,(function(t){return this.localeData().months(this,t)})),Y("month","M"),P("M",Qt),P("MM",Qt,Jt),P("MMM",re),P("MMMM",re),H(["M","MM"],(function(t,e){e[ue]=m(t)-1})),H(["MMM","MMMM"],(function(t,e,n,i){var r=n._locale.monthsParse(t,i,n._strict);null!=r?e[ue]=r:a(n).invalidMonth=t}));var me="January_February_March_April_May_June_July_August_September_October_November_December".split("_"),_e="Jan_Feb_Mar_Apr_May_Jun_Jul_Aug_Sep_Oct_Nov_Dec".split("_"),ye={};e.suppressDeprecationWarnings=!1;var pe=/^\s*(?:[+-]\d{6}|\d{4})-(?:(\d\d-\d\d)|(W\d\d$)|(W\d\d-\d)|(\d\d\d))((T| )(\d\d(:\d\d(:\d\d(\.\d+)?)?)?)?([\+\-]\d\d(?::?\d\d)?|\s*Z)?)?$/,ve=[["YYYYYY-MM-DD",/[+-]\d{6}-\d{2}-\d{2}/],["YYYY-MM-DD",/\d{4}-\d{2}-\d{2}/],["GGGG-[W]WW-E",/\d{4}-W\d{2}-\d/],["GGGG-[W]WW",/\d{4}-W\d{2}/],["YYYY-DDD",/\d{4}-\d{3}/]],ge=[["HH:mm:ss.SSSS",/(T| )\d\d:\d\d:\d\d\.\d+/],["HH:mm:ss",/(T| )\d\d:\d\d:\d\d/],["HH:mm",/(T| )\d\d:\d\d/],["HH",/(T| )\d\d/]],De=/^\/?Date\((\-?\d+)/i;e.createFromInputFallback=E("moment construction falls back to js Date. This is discouraged and will be removed in upcoming major release. Please refer to https://github.com/moment/moment/issues/1407 for more info.",(function(t){t._d=new Date(t._i+(t._useUTC?" UTC":""))})),W(0,["YY",2],0,(function(){return this.year()%100})),W(0,["YYYY",4],0,"year"),W(0,["YYYYY",5],0,"year"),W(0,["YYYYYY",6,!0],0,"year"),Y("year","y"),P("Y",ne),P("YY",Qt,Jt),P("YYYY",Kt,Rt),P("YYYYY",te,Bt),P("YYYYYY",te,Bt),H(["YYYYY","YYYYYY"],ae),H("YYYY",(function(t,n){n[ae]=2===t.length?e.parseTwoDigitYear(t):m(t)})),H("YY",(function(t,n){n[ae]=e.parseTwoDigitYear(t)})),e.parseTwoDigitYear=function(t){return m(t)+(m(t)>68?1900:2e3)};var Me=k("FullYear",!1);W("w",["ww",2],"wo","week"),W("W",["WW",2],"Wo","isoWeek"),Y("week","w"),Y("isoWeek","W"),P("w",Qt),P("ww",Qt,Jt),P("W",Qt),P("WW",Qt,Jt),L(["w","ww","W","WW"],(function(t,e,n,i){e[i.substr(0,1)]=m(t)}));W("DDD",["DDDD",3],"DDDo","dayOfYear"),Y("dayOfYear","DDD"),P("DDD",Xt),P("DDDD",$t),H(["DDD","DDDD"],(function(t,e,n){n._dayOfYear=m(t)})),e.ISO_8601=function(){};var Ye=E("moment().min is deprecated, use moment.min instead. https://github.com/moment/moment/issues/1548",(function(){var t=it.apply(null,arguments);return this>t?this:t})),we=E("moment().max is deprecated, use moment.max instead. https://github.com/moment/moment/issues/1548",(function(){var t=it.apply(null,arguments);return t>this?this:t}));at("Z",":"),at("ZZ",""),P("Z",ie),P("ZZ",ie),H(["Z","ZZ"],(function(t,e,n){n._useUTC=!0,n._tzm=ut(t)}));var Se=/([\+\-]|\d\d)/gi;e.updateOffset=function(){};var ke=/(\-)?(?:(\d*)\.)?(\d+)\:(\d+)(?:\:(\d+)\.?(\d{3})?)?/,Te=/^(-)?P(?:(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?|([0-9,.]*)W)$/;ht.fn=st.prototype;var be=_t(1,"add"),Oe=_t(-1,"subtract");e.defaultFormat="YYYY-MM-DDTHH:mm:ssZ";var Ue=E("moment().lang() is deprecated. Instead, use moment().localeData() to get the language configuration. Use moment().locale() to change languages.",(function(t){return void 0===t?this.localeData():this.locale(t)}));W(0,["gg",2],0,(function(){return this.weekYear()%100})),W(0,["GG",2],0,(function(){return this.isoWeekYear()%100})),Dt("gggg","weekYear"),Dt("ggggg","weekYear"),Dt("GGGG","isoWeekYear"),Dt("GGGGG","isoWeekYear"),Y("weekYear","gg"),Y("isoWeekYear","GG"),P("G",ne),P("g",ne),P("GG",Qt,Jt),P("gg",Qt,Jt),P("GGGG",Kt,Rt),P("gggg",Kt,Rt),P("GGGGG",te,Bt),P("ggggg",te,Bt),L(["gggg","ggggg","GGGG","GGGGG"],(function(t,e,n,i){e[i.substr(0,2)]=m(t)})),L(["gg","GG"],(function(t,n,i,r){n[r]=e.parseTwoDigitYear(t)})),W("Q",0,0,"quarter"),Y("quarter","Q"),P("Q",qt),H("Q",(function(t,e){e[ue]=3*(m(t)-1)})),W("D",["DD",2],"Do","date"),Y("date","D"),P("D",Qt),P("DD",Qt,Jt),P("Do",(function(t,e){return t?e._ordinalParse:e._ordinalParseLenient})),H(["D","DD"],de),H("Do",(function(t,e){e[de]=m(t.match(Qt)[0])}));var We=k("Date",!0);W("d",0,"do","day"),W("dd",0,0,(function(t){return this.localeData().weekdaysMin(this,t)})),W("ddd",0,0,(function(t){return this.localeData().weekdaysShort(this,t)})),W("dddd",0,0,(function(t){return this.localeData().weekdays(this,t)})),W("e",0,0,"weekday"),W("E",0,0,"isoWeekday"),Y("day","d"),Y("weekday","e"),Y("isoWeekday","E"),P("d",Qt),P("e",Qt),P("E",Qt),P("dd",re),P("ddd",re),P("dddd",re),L(["dd","ddd","dddd"],(function(t,e,n){var i=n._locale.weekdaysParse(t);null!=i?e.d=i:a(n).invalidWeekday=t})),L(["d","e","E"],(function(t,e,n,i){e[i]=m(t)}));var Ce="Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),Ge="Sun_Mon_Tue_Wed_Thu_Fri_Sat".split("_"),Fe="Su_Mo_Tu_We_Th_Fr_Sa".split("_");W("H",["HH",2],0,"hour"),W("h",["hh",2],0,(function(){return this.hours()%12||12})),Yt("a",!0),Yt("A",!1),Y("hour","h"),P("a",wt),P("A",wt),P("H",Qt),P("h",Qt),P("HH",Qt,Jt),P("hh",Qt,Jt),H(["H","HH"],le),H(["a","A"],(function(t,e,n){n._isPm=n._locale.isPM(t),n._meridiem=t})),H(["h","hh"],(function(t,e,n){e[le]=m(t),a(n).bigHour=!0}));var Pe=k("Hours",!0);W("m",["mm",2],0,"minute"),Y("minute","m"),P("m",Qt),P("mm",Qt,Jt),H(["m","mm"],ce);var xe=k("Minutes",!1);W("s",["ss",2],0,"second"),Y("second","s"),P("s",Qt),P("ss",Qt,Jt),H(["s","ss"],he);var He,Le=k("Seconds",!1);for(W("S",0,0,(function(){return~~(this.millisecond()/100)})),W(0,["SS",2],0,(function(){return~~(this.millisecond()/10)})),W(0,["SSS",3],0,"millisecond"),W(0,["SSSS",4],0,(function(){return 10*this.millisecond()})),W(0,["SSSSS",5],0,(function(){return 100*this.millisecond()})),W(0,["SSSSSS",6],0,(function(){return 1e3*this.millisecond()})),W(0,["SSSSSSS",7],0,(function(){return 1e4*this.millisecond()})),W(0,["SSSSSSSS",8],0,(function(){return 1e5*this.millisecond()})),W(0,["SSSSSSSSS",9],0,(function(){return 1e6*this.millisecond()})),Y("millisecond","ms"),P("S",Xt,qt),P("SS",Xt,Jt),P("SSS",Xt,$t),He="SSSS";He.length<=9;He+="S")P(He,ee);for(He="S";He.length<=9;He+="S")H(He,St);var Ie=k("Milliseconds",!1);W("z",0,0,"zoneAbbr"),W("zz",0,0,"zoneName");var Ae=c.prototype;Ae.add=be,Ae.calendar=function(t,e){var n=t||it(),i=dt(n,this).startOf("day"),r=this.diff(i,"days",!0),s=-6>r?"sameElse":-1>r?"lastWeek":0>r?"lastDay":1>r?"sameDay":2>r?"nextDay":7>r?"nextWeek":"sameElse";return this.format(e&&e[s]||this.localeData().calendar(s,this,it(n)))},Ae.clone=function(){return new c(this)},Ae.diff=function(t,e,n){var i,r,s=dt(t,this),o=6e4*(s.utcOffset()-this.utcOffset());return"year"===(e=w(e))||"month"===e||"quarter"===e?(r=function(t,e){var n,i,r=12*(e.year()-t.year())+(e.month()-t.month()),s=t.clone().add(r,"months");return 0>e-s?(n=t.clone().add(r-1,"months"),i=(e-s)/(s-n)):(n=t.clone().add(r+1,"months"),i=(e-s)/(n-s)),-(r+i)}(this,s),"quarter"===e?r/=3:"year"===e&&(r/=12)):(i=this-s,r="second"===e?i/1e3:"minute"===e?i/6e4:"hour"===e?i/36e5:"day"===e?(i-o)/864e5:"week"===e?(i-o)/6048e5:i),n?r:f(r)},Ae.endOf=function(t){return void 0===(t=w(t))||"millisecond"===t?this:this.startOf(t).add(1,"isoWeek"===t?"week":t).subtract(1,"ms")},Ae.format=function(t){var n=G(this,t||e.defaultFormat);return this.localeData().postformat(n)},Ae.from=function(t,e){return this.isValid()?ht({to:this,from:t}).locale(this.locale()).humanize(!e):this.localeData().invalidDate()},Ae.fromNow=function(t){return this.from(it(),t)},Ae.to=function(t,e){return this.isValid()?ht({from:this,to:t}).locale(this.locale()).humanize(!e):this.localeData().invalidDate()},Ae.toNow=function(t){return this.to(it(),t)},Ae.get=O,Ae.invalidAt=function(){return a(this).overflow},Ae.isAfter=function(t,e){return"millisecond"===(e=w(void 0!==e?e:"millisecond"))?+this>+(t=h(t)?t:it(t)):(h(t)?+t:+it(t))<+this.clone().startOf(e)},Ae.isBefore=function(t,e){var n;return"millisecond"===(e=w(void 0!==e?e:"millisecond"))?+(t=h(t)?t:it(t))>+this:(n=h(t)?+t:+it(t),+this.clone().endOf(e)<n)},Ae.isBetween=function(t,e,n){return this.isAfter(t,n)&&this.isBefore(e,n)},Ae.isSame=function(t,e){var n;return"millisecond"===(e=w(e||"millisecond"))?+this==+(t=h(t)?t:it(t)):(n=+it(t),+this.clone().startOf(e)<=n&&n<=+this.clone().endOf(e))},Ae.isValid=function(){return u(this)},Ae.lang=Ue,Ae.locale=vt,Ae.localeData=gt,Ae.max=we,Ae.min=Ye,Ae.parsingFlags=function(){return s({},a(this))},Ae.set=O,Ae.startOf=function(t){switch(t=w(t)){case"year":this.month(0);case"quarter":case"month":this.date(1);case"week":case"isoWeek":case"day":this.hours(0);case"hour":this.minutes(0);case"minute":this.seconds(0);case"second":this.milliseconds(0)}return"week"===t&&this.weekday(0),"isoWeek"===t&&this.isoWeekday(1),"quarter"===t&&this.month(3*Math.floor(this.month()/3)),this},Ae.subtract=Oe,Ae.toArray=function(){var t=this;return[t.year(),t.month(),t.date(),t.hour(),t.minute(),t.second(),t.millisecond()]},Ae.toObject=function(){var t=this;return{years:t.year(),months:t.month(),date:t.date(),hours:t.hours(),minutes:t.minutes(),seconds:t.seconds(),milliseconds:t.milliseconds()}},Ae.toDate=function(){return this._offset?new Date(+this):this._d},Ae.toISOString=pt,Ae.toJSON=pt,Ae.toString=function(){return this.clone().locale("en").format("ddd MMM DD YYYY HH:mm:ss [GMT]ZZ")},Ae.unix=function(){return Math.floor(+this/1e3)},Ae.valueOf=function(){return+this._d-6e4*(this._offset||0)},Ae.year=Me,Ae.isLeapYear=function(){return R(this.year())},Ae.weekYear=function(t){var e=B(this,this.localeData()._week.dow,this.localeData()._week.doy).year;return null==t?e:this.add(t-e,"y")},Ae.isoWeekYear=function(t){var e=B(this,1,4).year;return null==t?e:this.add(t-e,"y")},Ae.quarter=Ae.quarters=function(t){return null==t?Math.ceil((this.month()+1)/3):this.month(3*(t-1)+this.month()%3)},Ae.month=N,Ae.daysInMonth=function(){return A(this.year(),this.month())},Ae.week=Ae.weeks=function(t){var e=this.localeData().week(this);return null==t?e:this.add(7*(t-e),"d")},Ae.isoWeek=Ae.isoWeeks=function(t){var e=B(this,1,4).week;return null==t?e:this.add(7*(t-e),"d")},Ae.weeksInYear=function(){var t=this.localeData()._week;return Mt(this.year(),t.dow,t.doy)},Ae.isoWeeksInYear=function(){return Mt(this.year(),1,4)},Ae.date=We,Ae.day=Ae.days=function(t){var e=this._isUTC?this._d.getUTCDay():this._d.getDay();return null!=t?(t=function(t,e){return"string"!=typeof t?t:isNaN(t)?"number"==typeof(t=e.weekdaysParse(t))?t:null:parseInt(t,10)}(t,this.localeData()),this.add(t-e,"d")):e},Ae.weekday=function(t){var e=(this.day()+7-this.localeData()._week.dow)%7;return null==t?e:this.add(t-e,"d")},Ae.isoWeekday=function(t){return null==t?this.day()||7:this.day(this.day()%7?t:t-7)},Ae.dayOfYear=function(t){var e=Math.round((this.clone().startOf("day")-this.clone().startOf("year"))/864e5)+1;return null==t?e:this.add(t-e,"d")},Ae.hour=Ae.hours=Pe,Ae.minute=Ae.minutes=xe,Ae.second=Ae.seconds=Le,Ae.millisecond=Ae.milliseconds=Ie,Ae.utcOffset=function(t,n){var i,r=this._offset||0;return null!=t?("string"==typeof t&&(t=ut(t)),Math.abs(t)<16&&(t*=60),!this._isUTC&&n&&(i=lt(this)),this._offset=t,this._isUTC=!0,null!=i&&this.add(i,"m"),r!==t&&(!n||this._changeInProgress?yt(this,ht(t-r,"m"),1,!1):this._changeInProgress||(this._changeInProgress=!0,e.updateOffset(this,!0),this._changeInProgress=null)),this):this._isUTC?r:lt(this)},Ae.utc=function(t){return this.utcOffset(0,t)},Ae.local=function(t){return this._isUTC&&(this.utcOffset(0,t),this._isUTC=!1,t&&this.subtract(lt(this),"m")),this},Ae.parseZone=function(){return this._tzm?this.utcOffset(this._tzm):"string"==typeof this._i&&this.utcOffset(ut(this._i)),this},Ae.hasAlignedHourOffset=function(t){return t=t?it(t).utcOffset():0,(this.utcOffset()-t)%60==0},Ae.isDST=function(){return this.utcOffset()>this.clone().month(0).utcOffset()||this.utcOffset()>this.clone().month(5).utcOffset()},Ae.isDSTShifted=function(){if(void 0!==this._isDSTShifted)return this._isDSTShifted;var t={};if(l(t,this),(t=tt(t))._a){var e=t._isUTC?o(t._a):it(t._a);this._isDSTShifted=this.isValid()&&_(t._a,e.toArray())>0}else this._isDSTShifted=!1;return this._isDSTShifted},Ae.isLocal=function(){return!this._isUTC},Ae.isUtcOffset=function(){return this._isUTC},Ae.isUtc=ct,Ae.isUTC=ct,Ae.zoneAbbr=function(){return this._isUTC?"UTC":""},Ae.zoneName=function(){return this._isUTC?"Coordinated Universal Time":""},Ae.dates=E("dates accessor is deprecated. Use date instead.",We),Ae.months=E("months accessor is deprecated. Use month instead",N),Ae.years=E("years accessor is deprecated. Use year instead",Me),Ae.zone=E("moment().zone is deprecated, use moment().utcOffset instead. https://github.com/moment/moment/issues/1779",(function(t,e){return null!=t?("string"!=typeof t&&(t=-t),this.utcOffset(t,e),this):-this.utcOffset()}));var ze=Ae,Ne=y.prototype;Ne._calendar={sameDay:"[Today at] LT",nextDay:"[Tomorrow at] LT",nextWeek:"dddd [at] LT",lastDay:"[Yesterday at] LT",lastWeek:"[Last] dddd [at] LT",sameElse:"L"},Ne.calendar=function(t,e,n){var i=this._calendar[t];return"function"==typeof i?i.call(e,n):i},Ne._longDateFormat={LTS:"h:mm:ss A",LT:"h:mm A",L:"MM/DD/YYYY",LL:"MMMM D, YYYY",LLL:"MMMM D, YYYY h:mm A",LLLL:"dddd, MMMM D, YYYY h:mm A"},Ne.longDateFormat=function(t){var e=this._longDateFormat[t],n=this._longDateFormat[t.toUpperCase()];return e||!n?e:(this._longDateFormat[t]=n.replace(/MMMM|MM|DD|dddd/g,(function(t){return t.slice(1)})),this._longDateFormat[t])},Ne._invalidDate="Invalid date",Ne.invalidDate=function(){return this._invalidDate},Ne._ordinal="%d",Ne.ordinal=function(t){return this._ordinal.replace("%d",t)},Ne._ordinalParse=/\d{1,2}/,Ne.preparse=kt,Ne.postformat=kt,Ne._relativeTime={future:"in %s",past:"%s ago",s:"a few seconds",m:"a minute",mm:"%d minutes",h:"an hour",hh:"%d hours",d:"a day",dd:"%d days",M:"a month",MM:"%d months",y:"a year",yy:"%d years"},Ne.relativeTime=function(t,e,n,i){var r=this._relativeTime[n];return"function"==typeof r?r(t,e,n,i):r.replace(/%d/i,t)},Ne.pastFuture=function(t,e){var n=this._relativeTime[t>0?"future":"past"];return"function"==typeof n?n(e):n.replace(/%s/i,e)},Ne.set=function(t){var e,n;for(n in t)"function"==typeof(e=t[n])?this[n]=e:this["_"+n]=e;this._ordinalParseLenient=new RegExp(this._ordinalParse.source+"|"+/\d{1,2}/.source)},Ne.months=function(t){return this._months[t.month()]},Ne._months=me,Ne.monthsShort=function(t){return this._monthsShort[t.month()]},Ne._monthsShort=_e,Ne.monthsParse=function(t,e,n){var i,r,s;for(this._monthsParse||(this._monthsParse=[],this._longMonthsParse=[],this._shortMonthsParse=[]),i=0;12>i;i++){if(r=o([2e3,i]),n&&!this._longMonthsParse[i]&&(this._longMonthsParse[i]=new RegExp("^"+this.months(r,"").replace(".","")+"$","i"),this._shortMonthsParse[i]=new RegExp("^"+this.monthsShort(r,"").replace(".","")+"$","i")),n||this._monthsParse[i]||(s="^"+this.months(r,"")+"|^"+this.monthsShort(r,""),this._monthsParse[i]=new RegExp(s.replace(".",""),"i")),n&&"MMMM"===e&&this._longMonthsParse[i].test(t))return i;if(n&&"MMM"===e&&this._shortMonthsParse[i].test(t))return i;if(!n&&this._monthsParse[i].test(t))return i}},Ne.week=function(t){return B(t,this._week.dow,this._week.doy).week},Ne._week={dow:0,doy:6},Ne.firstDayOfYear=function(){return this._week.doy},Ne.firstDayOfWeek=function(){return this._week.dow},Ne.weekdays=function(t){return this._weekdays[t.day()]},Ne._weekdays=Ce,Ne.weekdaysMin=function(t){return this._weekdaysMin[t.day()]},Ne._weekdaysMin=Fe,Ne.weekdaysShort=function(t){return this._weekdaysShort[t.day()]},Ne._weekdaysShort=Ge,Ne.weekdaysParse=function(t){var e,n,i;for(this._weekdaysParse=this._weekdaysParse||[],e=0;7>e;e++)if(this._weekdaysParse[e]||(n=it([2e3,1]).day(e),i="^"+this.weekdays(n,"")+"|^"+this.weekdaysShort(n,"")+"|^"+this.weekdaysMin(n,""),this._weekdaysParse[e]=new RegExp(i.replace(".",""),"i")),this._weekdaysParse[e].test(t))return e},Ne.isPM=function(t){return"p"===(t+"").toLowerCase().charAt(0)},Ne._meridiemParse=/[ap]\.?m?\.?/i,Ne.meridiem=function(t,e,n){return t>11?n?"pm":"PM":n?"am":"AM"},g("en",{ordinalParse:/\d{1,2}(th|st|nd|rd)/,ordinal:function(t){var e=t%10;return t+(1===m(t%100/10)?"th":1===e?"st":2===e?"nd":3===e?"rd":"th")}}),e.lang=E("moment.lang is deprecated. Use moment.locale instead.",g),e.langData=E("moment.langData is deprecated. Use moment.localeData instead.",M);var Ze=Math.abs,je=Gt("ms"),Ee=Gt("s"),Ve=Gt("m"),qe=Gt("h"),Je=Gt("d"),$e=Gt("w"),Re=Gt("M"),Be=Gt("y"),Qe=Ft("milliseconds"),Xe=Ft("seconds"),Ke=Ft("minutes"),tn=Ft("hours"),en=Ft("days"),nn=Ft("months"),rn=Ft("years"),sn=Math.round,on={s:45,m:45,h:22,d:26,M:11},an=Math.abs,un=st.prototype;return un.abs=function(){var t=this._data;return this._milliseconds=Ze(this._milliseconds),this._days=Ze(this._days),this._months=Ze(this._months),t.milliseconds=Ze(t.milliseconds),t.seconds=Ze(t.seconds),t.minutes=Ze(t.minutes),t.hours=Ze(t.hours),t.months=Ze(t.months),t.years=Ze(t.years),this},un.add=function(t,e){return Ot(this,t,e,1)},un.subtract=function(t,e){return Ot(this,t,e,-1)},un.as=function(t){var e,n,i=this._milliseconds;if("month"===(t=w(t))||"year"===t)return e=this._days+i/864e5,n=this._months+Wt(e),"month"===t?n:n/12;switch(e=this._days+Math.round(Ct(this._months)),t){case"week":return e/7+i/6048e5;case"day":return e+i/864e5;case"hour":return 24*e+i/36e5;case"minute":return 1440*e+i/6e4;case"second":return 86400*e+i/1e3;case"millisecond":return Math.floor(864e5*e)+i;default:throw new Error("Unknown unit "+t)}},un.asMilliseconds=je,un.asSeconds=Ee,un.asMinutes=Ve,un.asHours=qe,un.asDays=Je,un.asWeeks=$e,un.asMonths=Re,un.asYears=Be,un.valueOf=function(){return this._milliseconds+864e5*this._days+this._months%12*2592e6+31536e6*m(this._months/12)},un._bubble=function(){var t,e,n,i,r,s=this._milliseconds,o=this._days,a=this._months,u=this._data;return s>=0&&o>=0&&a>=0||0>=s&&0>=o&&0>=a||(s+=864e5*Ut(Ct(a)+o),o=0,a=0),u.milliseconds=s%1e3,t=f(s/1e3),u.seconds=t%60,e=f(t/60),u.minutes=e%60,n=f(e/60),u.hours=n%24,o+=f(n/24),a+=r=f(Wt(o)),o-=Ut(Ct(r)),i=f(a/12),a%=12,u.days=o,u.months=a,u.years=i,this},un.get=function(t){return this[(t=w(t))+"s"]()},un.milliseconds=Qe,un.seconds=Xe,un.minutes=Ke,un.hours=tn,un.days=en,un.weeks=function(){return f(this.days()/7)},un.months=nn,un.years=rn,un.humanize=function(t){var e=this.localeData(),n=function(t,e,n){var i=ht(t).abs(),r=sn(i.as("s")),s=sn(i.as("m")),o=sn(i.as("h")),a=sn(i.as("d")),u=sn(i.as("M")),d=sn(i.as("y")),l=r<on.s&&["s",r]||1===s&&["m"]||s<on.m&&["mm",s]||1===o&&["h"]||o<on.h&&["hh",o]||1===a&&["d"]||a<on.d&&["dd",a]||1===u&&["M"]||u<on.M&&["MM",u]||1===d&&["y"]||["yy",d];return l[2]=e,l[3]=+t>0,l[4]=n,Pt.apply(null,l)}(this,!t,e);return t&&(n=e.pastFuture(+this,n)),e.postformat(n)},un.toISOString=xt,un.toString=xt,un.toJSON=xt,un.locale=vt,un.localeData=gt,un.toIsoString=E("toIsoString() is deprecated. Please use toISOString() instead (notice the capitals)",xt),un.lang=Ue,W("X",0,0,"unix"),W("x",0,0,"valueOf"),P("x",ne),P("X",/[+-]?\d+(\.\d{1,3})?/),H("X",(function(t,e,n){n._d=new Date(1e3*parseFloat(t,10))})),H("x",(function(t,e,n){n._d=new Date(m(t))})),e.version="2.10.6",function(t){Ht=t}(it),e.fn=ze,e.min=function(){var t=[].slice.call(arguments,0);return rt("isBefore",t)},e.max=function(){var t=[].slice.call(arguments,0);return rt("isAfter",t)},e.utc=o,e.unix=function(t){return it(1e3*t)},e.months=function(t,e){return bt(t,e,"months",12,"month")},e.isDate=i,e.locale=g,e.invalid=d,e.duration=ht,e.isMoment=h,e.weekdays=function(t,e){return bt(t,e,"weekdays",7,"day")},e.parseZone=function(){return it.apply(null,arguments).parseZone()},e.localeData=M,e.isDuration=ot,e.monthsShort=function(t,e){return bt(t,e,"monthsShort",12,"month")},e.weekdaysMin=function(t,e){return bt(t,e,"weekdaysMin",7,"day")},e.defineLocale=D,e.weekdaysShort=function(t,e){return bt(t,e,"weekdaysShort",7,"day")},e.normalizeUnits=w,e.relativeTimeThreshold=function(t,e){return void 0!==on[t]&&(void 0===e?on[t]:(on[t]=e,!0))},e})); 
 			}); 
		define("constant/Constant.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var E={IM:{LOGIN_EVENT:"login_event",JOIN_GROUP_EVENT:"join_group_event",CONNECTION_EVENT:"connection_event",BIG_GROUP_MSG_NOTIFY:"big_group_msg_notify",MSG_NOTIFY:"msg_notify",GROUP_SYSTEM_NOTIFYS:"group_system_notifys",GROUP_INFO_CHANGE_NOTIFY:"group_info_change_notify",KICKED:"kicked"},ROOM:{ERROR_OPEN_CAMERA:-4,ERROR_OPEN_MIC:-5,ERROR_PUSH_DISCONNECT:-6,ERROR_CAMERA_MIC_PERMISSION:-7,ERROR_EXCEEDS_THE_MAX_MEMBER:-8,ERROR_REQUEST_ROOM_SIG:-9,ERROR_JOIN_ROOM:-10,SUCC_PUSH:10,SUCC_JOIN_ROOM:11,SUCC_MEMBERS_LIST:12,NETWORK_CHANGE:13,PUSHER_LOADING:14,PUSHER_PLAY:15,PLAYER_LOADING:16,PLAYER_PLAY:17,PLAYER_DISCONNECT:18,EXIT_ROOM:19},BOARD:{VERIFY_SDK_ERROR:String(-4e3),REAL_TIME_DATA:String(4001),ADD_BOARD:String(4002),DELETE_BOARD:String(4003),SWITCH_BOARD:String(4004),ADD_GROUP:String(4005),DELETE_GROUP:String(4006),SWITCH_GROUP:String(4007),ADD_DATA_ERROR:String(4008),IMG_START_LOAD:String(4009),IMG_LOAD:String(4010),IMG_ERROR:String(4011),IMG_ABORT:String(4012),HISTROY_DATA_COMPLETE:String(4013),VERIFY_SDK_SUCC:String(4014),CANVAS_MOUSEDOWN:String(4015),CANVAS_MOUSEMOVE:String(4016),CANVAS_MOUSEUP:String(4017),CANVAS_MOUSELEAVE:String(4018)},EVENT:{BOARD:{TEB_INIT:"TEB_INIT",TEB_OPERATE_CANUNDO_STATUS_CHANGED:"TEB_OPERATE_CANUNDO_STATUS_CHANGED",TEB_OPERATE_CANREDO_STATUS_CHANGED:"TEB_OPERATE_CANREDO_STATUS_CHANGED",TEB_ADDBOARD:"TEB_ADDBOARD",TEB_SYNCDATA:"TEB_SYNCDATA",TEB_ERROR:"TEB_ERROR",TEB_WARNING:"TEB_WARNING",TEB_HISTROYDATA_SYNCCOMPLETED:"TEB_HISTROYDATA_SYNCCOMPLETED",TEB_IMAGE_STATUS_CHANGED:"TEB_IMAGE_STATUS_CHANGED",TEB_H5BACKGROUND_STATUS_CHANGED:"TEB_H5BACKGROUND_STATUS_CHANGED",TEB_DELETEBOARD:"TEB_DELETEBOARD",TEB_GOTOBOARD:"TEB_GOTOBOARD",TEB_ADDH5PPTFILE:"TEB_ADDH5PPTFILE",TEB_ADDFILE:"TEB_ADDFILE",TEB_DELETEFILE:"TEB_DELETEFILE",TEB_FILEUPLOADSTATUS:"TEB_FILEUPLOADSTATUS",TEB_SWITCHFILE:"TEB_SWITCHFILE",TEB_SETBACKGROUNDIMAGE:"TEB_SETBACKGROUNDIMAGE",TEB_FILEUPLOADPROGRESS:"TEB_FILEUPLOADPROGRESS"}}};module.exports=E; 
 			}); 
		define("index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("./api/instance.js");module.exports={instance:e}; 
 			}); 
		define("utils/base64.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var r={_keyStr:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",encode:function(e){var t,o,a,h,n,d,i,C="",f=0;for(e=r._utf8_encode(e);f<e.length;)h=(t=e.charCodeAt(f++))>>2,n=(3&t)<<4|(o=e.charCodeAt(f++))>>4,d=(15&o)<<2|(a=e.charCodeAt(f++))>>6,i=63&a,isNaN(o)?d=i=64:isNaN(a)&&(i=64),C=C+this._keyStr.charAt(h)+this._keyStr.charAt(n)+this._keyStr.charAt(d)+this._keyStr.charAt(i);return C},decode:function(e){var t,o,a,h,n,d,i="",C=0;for(e=e.replace(/[^A-Za-z0-9\+\/\=]/g,"");C<e.length;)t=this._keyStr.indexOf(e.charAt(C++))<<2|(h=this._keyStr.indexOf(e.charAt(C++)))>>4,o=(15&h)<<4|(n=this._keyStr.indexOf(e.charAt(C++)))>>2,a=(3&n)<<6|(d=this._keyStr.indexOf(e.charAt(C++))),i+=String.fromCharCode(t),64!=n&&(i+=String.fromCharCode(o)),64!=d&&(i+=String.fromCharCode(a));return i=r._utf8_decode(i)},_utf8_encode:function(r){r=r.replace(/\r\n/g,"\n");for(var e="",t=0;t<r.length;t++){var o=r.charCodeAt(t);o<128?e+=String.fromCharCode(o):o>127&&o<2048?(e+=String.fromCharCode(o>>6|192),e+=String.fromCharCode(63&o|128)):(e+=String.fromCharCode(o>>12|224),e+=String.fromCharCode(o>>6&63|128),e+=String.fromCharCode(63&o|128))}return e},_utf8_decode:function(r){var e="",t=0,o=0,a=0;for(o=0;t<r.length;)if((o=r.charCodeAt(t))<128)e+=String.fromCharCode(o),t++;else if(o>191&&o<224)a=r.charCodeAt(t+1),e+=String.fromCharCode((31&o)<<6|63&a),t+=2;else{a=r.charCodeAt(t+1);var h=r.charCodeAt(t+2);e+=String.fromCharCode((15&o)<<12|(63&a)<<6|63&h),t+=3}return e}};module.exports=r; 
 			}); 
		define("utils/constants.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports={WX_HEADER_CODE:"X-WX-Code",WX_HEADER_ENCRYPTED_DATA:"X-WX-Encrypted-Data",WX_HEADER_IV:"X-WX-IV",WX_HEADER_ID:"X-WX-Id",WX_HEADER_SKEY:"X-WX-Skey",HEADER_SKEY:"skey",HEADER_SEQ:"seq",WX_SESSION_MAGIC_ID:"F2C224D4-2BCE-4C64-AF9F-A6D872000D1A",ERR_INVALID_PARAMS:"ERR_INVALID_PARAMS",ERR_WX_LOGIN_FAILED:"ERR_WX_LOGIN_FAILED",ERR_WX_GET_USER_INFO:"ERR_WX_GET_USER_INFO",ERR_LOGIN_TIMEOUT:"ERR_LOGIN_TIMEOUT",ERR_LOGIN_FAILED:"ERR_LOGIN_FAILED",ERR_AUTO_LOGIN_FAILED:"ERR_AUTO_LOGIN_FAILED",ERR_LOGIN_SESSION_NOT_RECEIVED:"ERR_LOGIN_MISSING_SESSION",ERR_SESSION_INVALID:"ERR_SESSION_INVALID",ERR_CHECK_LOGIN_FAILED:"ERR_CHECK_LOGIN_FAILED",Time:"Tx-Time",Secret:"Tx-Secret",BIZKEY:"bizkeyaafe3707990f79b59da67097f8"}; 
 			}); 
		define("utils/encrypt.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports=function(){var e=require("tea.js"),a=require("rsa.js"),c=require("base64.js");function r(e){return function(e){return g(f(i(e),8*e.length))}(e)}function f(e,a){e[a>>5]|=128<<a%32,e[14+(a+64>>>9<<4)]=a;for(var c=1732584193,r=-271733879,f=-1732584194,n=271733878,i=0;i<e.length;i+=16){var g=c,h=r,s=f,l=n;c=t(c,r,f,n,e[i+0],7,-680876936),n=t(n,c,r,f,e[i+1],12,-389564586),f=t(f,n,c,r,e[i+2],17,606105819),r=t(r,f,n,c,e[i+3],22,-1044525330),c=t(c,r,f,n,e[i+4],7,-176418897),n=t(n,c,r,f,e[i+5],12,1200080426),f=t(f,n,c,r,e[i+6],17,-1473231341),r=t(r,f,n,c,e[i+7],22,-45705983),c=t(c,r,f,n,e[i+8],7,1770035416),n=t(n,c,r,f,e[i+9],12,-1958414417),f=t(f,n,c,r,e[i+10],17,-42063),r=t(r,f,n,c,e[i+11],22,-1990404162),c=t(c,r,f,n,e[i+12],7,1804603682),n=t(n,c,r,f,e[i+13],12,-40341101),f=t(f,n,c,r,e[i+14],17,-1502002290),c=d(c,r=t(r,f,n,c,e[i+15],22,1236535329),f,n,e[i+1],5,-165796510),n=d(n,c,r,f,e[i+6],9,-1069501632),f=d(f,n,c,r,e[i+11],14,643717713),r=d(r,f,n,c,e[i+0],20,-373897302),c=d(c,r,f,n,e[i+5],5,-701558691),n=d(n,c,r,f,e[i+10],9,38016083),f=d(f,n,c,r,e[i+15],14,-660478335),r=d(r,f,n,c,e[i+4],20,-405537848),c=d(c,r,f,n,e[i+9],5,568446438),n=d(n,c,r,f,e[i+14],9,-1019803690),f=d(f,n,c,r,e[i+3],14,-187363961),r=d(r,f,n,c,e[i+8],20,1163531501),c=d(c,r,f,n,e[i+13],5,-1444681467),n=d(n,c,r,f,e[i+2],9,-51403784),f=d(f,n,c,r,e[i+7],14,1735328473),c=b(c,r=d(r,f,n,c,e[i+12],20,-1926607734),f,n,e[i+5],4,-378558),n=b(n,c,r,f,e[i+8],11,-2022574463),f=b(f,n,c,r,e[i+11],16,1839030562),r=b(r,f,n,c,e[i+14],23,-35309556),c=b(c,r,f,n,e[i+1],4,-1530992060),n=b(n,c,r,f,e[i+4],11,1272893353),f=b(f,n,c,r,e[i+7],16,-155497632),r=b(r,f,n,c,e[i+10],23,-1094730640),c=b(c,r,f,n,e[i+13],4,681279174),n=b(n,c,r,f,e[i+0],11,-358537222),f=b(f,n,c,r,e[i+3],16,-722521979),r=b(r,f,n,c,e[i+6],23,76029189),c=b(c,r,f,n,e[i+9],4,-640364487),n=b(n,c,r,f,e[i+12],11,-421815835),f=b(f,n,c,r,e[i+15],16,530742520),c=u(c,r=b(r,f,n,c,e[i+2],23,-995338651),f,n,e[i+0],6,-198630844),n=u(n,c,r,f,e[i+7],10,1126891415),f=u(f,n,c,r,e[i+14],15,-1416354905),r=u(r,f,n,c,e[i+5],21,-57434055),c=u(c,r,f,n,e[i+12],6,1700485571),n=u(n,c,r,f,e[i+3],10,-1894986606),f=u(f,n,c,r,e[i+10],15,-1051523),r=u(r,f,n,c,e[i+1],21,-2054922799),c=u(c,r,f,n,e[i+8],6,1873313359),n=u(n,c,r,f,e[i+15],10,-30611744),f=u(f,n,c,r,e[i+6],15,-1560198380),r=u(r,f,n,c,e[i+13],21,1309151649),c=u(c,r,f,n,e[i+4],6,-145523070),n=u(n,c,r,f,e[i+11],10,-1120210379),f=u(f,n,c,r,e[i+2],15,718787259),r=u(r,f,n,c,e[i+9],21,-343485551),c=o(c,g),r=o(r,h),f=o(f,s),n=o(n,l)}return Array(c,r,f,n)}function n(e,a,c,r,f,n){return o((t=o(o(a,e),o(r,n)))<<(d=f)|t>>>32-d,c);var t,d}function t(e,a,c,r,f,t,d){return n(a&c|~a&r,e,a,f,t,d)}function d(e,a,c,r,f,t,d){return n(a&r|c&~r,e,a,f,t,d)}function b(e,a,c,r,f,t,d){return n(a^c^r,e,a,f,t,d)}function u(e,a,c,r,f,t,d){return n(c^(a|~r),e,a,f,t,d)}function o(e,a){var c=(65535&e)+(65535&a);return(e>>16)+(a>>16)+(c>>16)<<16|65535&c}function i(e){for(var a=Array(),c=0;c<8*e.length;c+=8)a[c>>5]|=(255&e.charCodeAt(c/8))<<c%32;return a}function g(e){for(var a="0123456789ABCDEF",c="",r=0;r<4*e.length;r++)c+=a.charAt(e[r>>2]>>r%4*8+4&15)+a.charAt(e[r>>2]>>r%4*8&15);return c}function h(e){for(var a=[],c=0;c<e.length;c+=2)a.push(String.fromCharCode(parseInt(e.substr(c,2),16)));return a.join("")}function s(e){return(e=c.encode(h(e))).replace(/[\/\+=]/g,(function(e){return{"/":"-","+":"*","=":"_"}[e]}))}return{getEncPwd:function(c){for(var f=c.vcode||"",n=r(c.pwd||""),t=r(h(n)+c.salt),d=e.strToBytes(f.toUpperCase(),!0),b=Number(d.length/2).toString(16),u=e.strToBytes(c.id),o=Number(u.length/2).toString(16),i=Number(c.sdkAppid).toString(16),g=Number(0).toString(16);b.length<4;)b="0"+b;for(;o.length<4;)o="0"+o;for(;i.length<8;)i="0"+i;for(;g.length<8;)g="0"+g;e.initkey(t);var l=e.encrypt(n+o+u+i+g+b+d);return e.initkey(""),s(a.encrypt(h(l),"00988f6fe99e3d7c72b8b8a1cc9563e9750f5815316de064b531a0bfaa4dd5c2a5ea1f0e9b6e87bbcd19f445a13afada991a8ef60b812c628019741e4337933fb68438d93b62a538da25884627d3d46e6c62a5a41d30a7167a3a1ce5f6ecc3353db98b14a04ce2f777f335223134a900caa74fa79d9ab2c20ce19aaac9c24a82c847fa2eed0704553f75e030d93aa721186576cf5c344015ddc384b6b37add7139531af060548be8060a4bb075cc842bb190343c7f5e0e0b03fe1ca46c29b0df0bec7345888028df47f71fe44a0bd9cb8aed6282c095a75c57b6a604600886744b2965138730b27cf7d173381f0e53523aa1ced6864c09f7cc4135d45c5d4cfcbd","10001"))},getRSAH1:function(e){var c=r(e=e||function(){for(var e="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",a="",c=0;c<16;c++)a+=e[Math.round(1e3*Math.random())%e.length];return a}());return s(a.encrypt(h(c),"00ccaa91239f0a10fae03522fe6fdc6194007809732b07cb89e04dee9b4fdb9186787659fdf308be6efbc8aa147ffd8b5e4d61aba8a7e40e08af759751e1acc207a3988ce381cca6dfac4c75af1acda8bb3c09dce7a3d43fc23c95eecf56ca0c0c7a7eaeb019c912877757fe23ab28ac7060ee5409da3f0b5f079901475b11ac7d6c5cea1e7bd26a324674878cc31094b62eb407247f3e7f2070bb76a919883eaa114b0a40ea1341bf99dfd131d77343fd113f3a294fc0e19d9cc06989b98a0c14677e589ac41dd414283a3cf7685089d92770e7fde43c6aa443f2822c52fdbba309ea819bea8e4c2f1fac03930081ffd5189de9f025e15c4a1c466b761ba8e7f3","10001"))},md5:r}}(); 
 			}); 
		define("utils/request.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../@babel/runtime/helpers/typeof"),r=require("./constants"),n=require("./encrypt"),t=function(){};function a(e){for(var r=Array.prototype.slice.call(arguments,1),n=0;n<r.length;n+=1){var t=r[n];for(var a in t)t.hasOwnProperty(a)&&(e[a]=t[a])}return e}function o(o,l){if("object"===e(l)&&"function"==typeof o){l.login;var u,c=l.success||t,i=l.fail||t,s=l.complete||t,f=(l.success_login,l.header||{}),p=function(){c.apply(null,arguments),s.apply(null,arguments)},d=function(e){i.call(null,e),s.call(null,e)};u=function(e){var t={};if(e){var a=parseInt((new Date).getTime()/1e3),o="bizkeyaafe3707990f79b59da67097f8"+JSON.stringify(e)+a;t[r.Time]=a.toString(),t[r.Secret]=n.md5(o)}return t}(l.data),console.debug("req:",u,l.data?l.data:l.formData),o(a({},l,{header:a({},f,u),success:function(e){var r=e.data;l.formData&&(r=JSON.parse(r)),console.debug("ack:",e),p.apply(null,arguments)},fail:function(e){d(e)},complete:t}))}else{var y="请求传参应为 object 类型，但实际传了 "+e(l)+" 类型";console.error(y)}}module.exports={request:function(e){return o(wx.request,e)},uploadFile:function(e){return o(wx.uploadFile,e)}}; 
 			}); 
		define("utils/rsa.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports=function(){function t(){this.n=null,this.e=0,this.d=null,this.p=null,this.q=null,this.dmp1=null,this.dmq1=null,this.coeff=null}t.prototype.doPublic=function(t){return t.modPowInt(this.e,this.n)},t.prototype.setPublic=function(t,s){null!=t&&null!=s&&t.length>0&&s.length>0?(this.n=new i(t,16),this.e=parseInt(s,16)):uv_alert("Invalid RSA public key")},t.prototype.encrypt=function(t){var s=function(t,s){if(s<t.length+11)return uv_alert("Message too long for RSA"),null;for(var r=new Array,o=t.length-1;o>=0&&s>0;){var h=t.charCodeAt(o--);r[--s]=h}r[--s]=0;for(var n=new T,e=new Array;s>2;){for(e[0]=0;0==e[0];)n.nextBytes(e);r[--s]=e[0]}return r[--s]=2,r[--s]=0,new i(r)}(t,this.n.bitLength()+7>>3);if(null==s)return null;var r=this.doPublic(s);if(null==r)return null;var o=r.toString(16);return 0==(1&o.length)?o:"0"+o};function i(t,i,s){null!=t&&("number"==typeof t?this.fromNumber(t,i,s):null==i&&"string"!=typeof t?this.fromString(t,256):this.fromString(t,i))}function s(){return new i(null)}i.prototype.am=function(t,i,s,r,o,h){for(var n=16383&i,e=i>>14;--h>=0;){var u=16383&this[t],f=this[t++]>>14,p=e*u+f*n;o=((u=n*u+((16383&p)<<14)+s[r]+o)>>28)+(p>>14)+e*f,s[r++]=268435455&u}return o},i.prototype.DB=28,i.prototype.DM=268435455,i.prototype.DV=1<<28;i.prototype.FV=Math.pow(2,52),i.prototype.F1=24,i.prototype.F2=4;var r,o,h,n,e,u=new Array;for(r="0".charCodeAt(0),o=0;o<=9;++o)u[r++]=o;for(r="a".charCodeAt(0),o=10;o<36;++o)u[r++]=o;for(r="A".charCodeAt(0),o=10;o<36;++o)u[r++]=o;function f(t){return"0123456789abcdefghijklmnopqrstuvwxyz".charAt(t)}function p(t,i){var s=u[t.charCodeAt(i)];return null==s?-1:s}function a(t){var i=s();return i.fromInt(t),i}function l(t){var i,s=1;return 0!=(i=t>>>16)&&(t=i,s+=16),0!=(i=t>>8)&&(t=i,s+=8),0!=(i=t>>4)&&(t=i,s+=4),0!=(i=t>>2)&&(t=i,s+=2),0!=(i=t>>1)&&(t=i,s+=1),s}function c(t){this.m=t}function m(t){this.m=t,this.mp=t.invDigit(),this.mpl=32767&this.mp,this.mph=this.mp>>15,this.um=(1<<t.DB-15)-1,this.mt2=2*t.t}function v(){var t;t=(new Date).getTime(),n[e++]^=255&t,n[e++]^=t>>8&255,n[e++]^=t>>16&255,n[e++]^=t>>24&255,e>=d&&(e-=d)}if(c.prototype.convert=function(t){return t.s<0||t.compareTo(this.m)>=0?t.mod(this.m):t},c.prototype.revert=function(t){return t},c.prototype.reduce=function(t){t.divRemTo(this.m,null,t)},c.prototype.mulTo=function(t,i,s){t.multiplyTo(i,s),this.reduce(s)},c.prototype.sqrTo=function(t,i){t.squareTo(i),this.reduce(i)},m.prototype.convert=function(t){var r=s();return t.abs().dlShiftTo(this.m.t,r),r.divRemTo(this.m,null,r),t.s<0&&r.compareTo(i.ZERO)>0&&this.m.subTo(r,r),r},m.prototype.revert=function(t){var i=s();return t.copyTo(i),this.reduce(i),i},m.prototype.reduce=function(t){for(;t.t<=this.mt2;)t[t.t++]=0;for(var i=0;i<this.m.t;++i){var s=32767&t[i],r=s*this.mpl+((s*this.mph+(t[i]>>15)*this.mpl&this.um)<<15)&t.DM;for(t[s=i+this.m.t]+=this.m.am(0,r,t,i,0,this.m.t);t[s]>=t.DV;)t[s]-=t.DV,t[++s]++}t.clamp(),t.drShiftTo(this.m.t,t),t.compareTo(this.m)>=0&&t.subTo(this.m,t)},m.prototype.mulTo=function(t,i,s){t.multiplyTo(i,s),this.reduce(s)},m.prototype.sqrTo=function(t,i){t.squareTo(i),this.reduce(i)},i.prototype.copyTo=function(t){for(var i=this.t-1;i>=0;--i)t[i]=this[i];t.t=this.t,t.s=this.s},i.prototype.fromInt=function(t){this.t=1,this.s=t<0?-1:0,t>0?this[0]=t:t<-1?this[0]=t+DV:this.t=0},i.prototype.fromString=function(t,s){var r;if(16==s)r=4;else if(8==s)r=3;else if(256==s)r=8;else if(2==s)r=1;else if(32==s)r=5;else{if(4!=s)return void this.fromRadix(t,s);r=2}this.t=0,this.s=0;for(var o=t.length,h=!1,n=0;--o>=0;){var e=8==r?255&t[o]:p(t,o);e<0?"-"==t.charAt(o)&&(h=!0):(h=!1,0==n?this[this.t++]=e:n+r>this.DB?(this[this.t-1]|=(e&(1<<this.DB-n)-1)<<n,this[this.t++]=e>>this.DB-n):this[this.t-1]|=e<<n,(n+=r)>=this.DB&&(n-=this.DB))}8==r&&0!=(128&t[0])&&(this.s=-1,n>0&&(this[this.t-1]|=(1<<this.DB-n)-1<<n)),this.clamp(),h&&i.ZERO.subTo(this,this)},i.prototype.clamp=function(){for(var t=this.s&this.DM;this.t>0&&this[this.t-1]==t;)--this.t},i.prototype.dlShiftTo=function(t,i){var s;for(s=this.t-1;s>=0;--s)i[s+t]=this[s];for(s=t-1;s>=0;--s)i[s]=0;i.t=this.t+t,i.s=this.s},i.prototype.drShiftTo=function(t,i){for(var s=t;s<this.t;++s)i[s-t]=this[s];i.t=Math.max(this.t-t,0),i.s=this.s},i.prototype.lShiftTo=function(t,i){var s,r=t%this.DB,o=this.DB-r,h=(1<<o)-1,n=Math.floor(t/this.DB),e=this.s<<r&this.DM;for(s=this.t-1;s>=0;--s)i[s+n+1]=this[s]>>o|e,e=(this[s]&h)<<r;for(s=n-1;s>=0;--s)i[s]=0;i[n]=e,i.t=this.t+n+1,i.s=this.s,i.clamp()},i.prototype.rShiftTo=function(t,i){i.s=this.s;var s=Math.floor(t/this.DB);if(s>=this.t)i.t=0;else{var r=t%this.DB,o=this.DB-r,h=(1<<r)-1;i[0]=this[s]>>r;for(var n=s+1;n<this.t;++n)i[n-s-1]|=(this[n]&h)<<o,i[n-s]=this[n]>>r;r>0&&(i[this.t-s-1]|=(this.s&h)<<o),i.t=this.t-s,i.clamp()}},i.prototype.subTo=function(t,i){for(var s=0,r=0,o=Math.min(t.t,this.t);s<o;)r+=this[s]-t[s],i[s++]=r&this.DM,r>>=this.DB;if(t.t<this.t){for(r-=t.s;s<this.t;)r+=this[s],i[s++]=r&this.DM,r>>=this.DB;r+=this.s}else{for(r+=this.s;s<t.t;)r-=t[s],i[s++]=r&this.DM,r>>=this.DB;r-=t.s}i.s=r<0?-1:0,r<-1?i[s++]=this.DV+r:r>0&&(i[s++]=r),i.t=s,i.clamp()},i.prototype.multiplyTo=function(t,s){var r=this.abs(),o=t.abs(),h=r.t;for(s.t=h+o.t;--h>=0;)s[h]=0;for(h=0;h<o.t;++h)s[h+r.t]=r.am(0,o[h],s,h,0,r.t);s.s=0,s.clamp(),this.s!=t.s&&i.ZERO.subTo(s,s)},i.prototype.squareTo=function(t){for(var i=this.abs(),s=t.t=2*i.t;--s>=0;)t[s]=0;for(s=0;s<i.t-1;++s){var r=i.am(s,i[s],t,2*s,0,1);(t[s+i.t]+=i.am(s+1,2*i[s],t,2*s+1,r,i.t-s-1))>=i.DV&&(t[s+i.t]-=i.DV,t[s+i.t+1]=1)}t.t>0&&(t[t.t-1]+=i.am(s,i[s],t,2*s,0,1)),t.s=0,t.clamp()},i.prototype.divRemTo=function(t,r,o){var h=t.abs();if(!(h.t<=0)){var n=this.abs();if(n.t<h.t)return null!=r&&r.fromInt(0),void(null!=o&&this.copyTo(o));null==o&&(o=s());var e=s(),u=this.s,f=t.s,p=this.DB-l(h[h.t-1]);p>0?(h.lShiftTo(p,e),n.lShiftTo(p,o)):(h.copyTo(e),n.copyTo(o));var a=e.t,c=e[a-1];if(0!=c){var m=c*(1<<this.F1)+(a>1?e[a-2]>>this.F2:0),v=this.FV/m,y=(1<<this.F1)/m,D=1<<this.F2,T=o.t,B=T-a,d=null==r?s():r;for(e.dlShiftTo(B,d),o.compareTo(d)>=0&&(o[o.t++]=1,o.subTo(d,o)),i.ONE.dlShiftTo(a,d),d.subTo(e,e);e.t<a;)e[e.t++]=0;for(;--B>=0;){var A=o[--T]==c?this.DM:Math.floor(o[T]*v+(o[T-1]+D)*y);if((o[T]+=e.am(0,A,o,B,0,a))<A)for(e.dlShiftTo(B,d),o.subTo(d,o);o[T]<--A;)o.subTo(d,o)}null!=r&&(o.drShiftTo(a,r),u!=f&&i.ZERO.subTo(r,r)),o.t=a,o.clamp(),p>0&&o.rShiftTo(p,o),u<0&&i.ZERO.subTo(o,o)}}},i.prototype.invDigit=function(){if(this.t<1)return 0;var t=this[0];if(0==(1&t))return 0;var i=3&t;return(i=(i=(i=(i=i*(2-(15&t)*i)&15)*(2-(255&t)*i)&255)*(2-((65535&t)*i&65535))&65535)*(2-t*i%this.DV)%this.DV)>0?this.DV-i:-i},i.prototype.isEven=function(){return 0==(this.t>0?1&this[0]:this.s)},i.prototype.exp=function(t,r){if(t>4294967295||t<1)return i.ONE;var o=s(),h=s(),n=r.convert(this),e=l(t)-1;for(n.copyTo(o);--e>=0;)if(r.sqrTo(o,h),(t&1<<e)>0)r.mulTo(h,n,o);else{var u=o;o=h,h=u}return r.revert(o)},i.prototype.toString=function(t){if(this.s<0)return"-"+this.negate().toString(t);var i;if(16==t)i=4;else if(8==t)i=3;else if(2==t)i=1;else if(32==t)i=5;else{if(4!=t)return this.toRadix(t);i=2}var s,r=(1<<i)-1,o=!1,h="",n=this.t,e=this.DB-n*this.DB%i;if(n-- >0)for(e<this.DB&&(s=this[n]>>e)>0&&(o=!0,h=f(s));n>=0;)e<i?(s=(this[n]&(1<<e)-1)<<i-e,s|=this[--n]>>(e+=this.DB-i)):(s=this[n]>>(e-=i)&r,e<=0&&(e+=this.DB,--n)),s>0&&(o=!0),o&&(h+=f(s));return o?h:"0"},i.prototype.negate=function(){var t=s();return i.ZERO.subTo(this,t),t},i.prototype.abs=function(){return this.s<0?this.negate():this},i.prototype.compareTo=function(t){var i=this.s-t.s;if(0!=i)return i;var s=this.t;if(0!=(i=s-t.t))return i;for(;--s>=0;)if(0!=(i=this[s]-t[s]))return i;return 0},i.prototype.bitLength=function(){return this.t<=0?0:this.DB*(this.t-1)+l(this[this.t-1]^this.s&this.DM)},i.prototype.mod=function(t){var r=s();return this.abs().divRemTo(t,null,r),this.s<0&&r.compareTo(i.ZERO)>0&&t.subTo(r,r),r},i.prototype.modPowInt=function(t,i){var s;return s=t<256||i.isEven()?new c(i):new m(i),this.exp(t,s)},i.ZERO=a(0),i.ONE=a(1),null==n){var y;for(n=new Array,e=0;e<d;)y=Math.floor(65536*Math.random()),n[e++]=y>>>8,n[e++]=255&y;e=0,v()}function D(){if(null==h){for(v(),(h=new B).init(n),e=0;e<n.length;++e)n[e]=0;e=0}return h.next()}function T(){}function B(){this.i=0,this.j=0,this.S=new Array}T.prototype.nextBytes=function(t){var i;for(i=0;i<t.length;++i)t[i]=D()},B.prototype.init=function(t){var i,s,r;for(i=0;i<256;++i)this.S[i]=i;for(s=0,i=0;i<256;++i)s=s+this.S[i]+t[i%t.length]&255,r=this.S[i],this.S[i]=this.S[s],this.S[s]=r;this.i=0,this.j=0},B.prototype.next=function(){var t;return this.i=this.i+1&255,this.j=this.j+this.S[this.i]&255,t=this.S[this.i],this.S[this.i]=this.S[this.j],this.S[this.j]=t,this.S[t+this.S[this.i]&255]};var d=256;return{encrypt:function(i,s,r){s=s||"F20CE00BAE5361F8FA3AE9CEFA495362FF7DA1BA628F64A347F0A8C012BF0B254A30CD92ABFFE7A6EE0DC424CB6166F8819EFA5BCCB20EDFB4AD02E412CCF579B1CA711D55B8B0B3AEB60153D5E0693A2A86F3167D7847A0CB8B00004716A9095D9BADC977CBB804DBDCBA6029A9710869A453F27DFDDF83C016D928B3CBF4C7",r=r||"3";var o=new t;return o.setPublic(s,r),o.encrypt(i)}}}(); 
 			}); 
		define("utils/tea.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var r=require("base64.js"),n="",t=0,e=[],o=[],u=0,a=0,f=[],h=[],i=!0;function c(){return Math.round(4294967295*Math.random())}function A(r,n,t){(!t||t>4)&&(t=4);for(var e=0,o=n;o<n+t;o++)e<<=8,e|=r[o];return(4294967295&e)>>>0}function l(r,n,t){r[n+3]=t>>0&255,r[n+2]=t>>8&255,r[n+1]=t>>16&255,r[n+0]=t>>24&255}function s(r){if(!r)return"";for(var n="",t=0;t<r.length;t++){var e=Number(r[t]).toString(16);1==e.length&&(e="0"+e),n+=e}return n}function g(r){e=new Array(8),o=new Array(8),u=a=0,i=!0,t=0;var n=r.length,h=0;0!=(t=(n+10)%8)&&(t=8-t),f=new Array(n+t+10),e[0]=255&(248&c()|t);for(var A=1;A<=t;A++)e[A]=255&c();t++;for(A=0;A<8;A++)o[A]=0;for(h=1;h<=2;)t<8&&(e[t++]=255&c(),h++),8==t&&v();for(A=0;n>0;)t<8&&(e[t++]=r[A++],n--),8==t&&v();for(h=1;h<=7;)t<8&&(e[t++]=0,h++),8==t&&v();return f}function v(){for(var r=0;r<8;r++)e[r]^=i?o[r]:f[a+r];var h=function(r){var t=16,e=A(r,0,4),o=A(r,4,4),u=A(n,0,4),a=A(n,4,4),f=A(n,8,4),h=A(n,12,4),i=0;for(;t-- >0;)o=(4294967295&(o+=((e=(4294967295&(e+=(o<<4)+u^o+(i=(4294967295&(i+=2654435769))>>>0)^(o>>>5)+a))>>>0)<<4)+f^e+i^(e>>>5)+h))>>>0;var c=new Array(8);return l(c,0,e),l(c,4,o),c}(e);for(r=0;r<8;r++)f[u+r]=h[r]^o[r],o[r]=e[r];a=u,u+=8,t=0,i=!1}function C(r){for(var t=16,e=A(r,0,4),o=A(r,4,4),u=A(n,0,4),a=A(n,4,4),f=A(n,8,4),h=A(n,12,4),i=3816266640;t-- >0;)e=(4294967295&(e-=((o=(4294967295&(o-=(e<<4)+f^e+i^(e>>>5)+h))>>>0)<<4)+u^o+i^(o>>>5)+a))>>>0,i=(4294967295&(i-=2654435769))>>>0;var c=new Array(8);return l(c,0,e),l(c,4,o),c}function d(){h.length;for(var r=0;r<8;r++)o[r]^=h[u+r];return o=C(o),u+=8,t=0,!0}function y(r,n){var t=[];if(n)for(var e=0;e<r.length;e++)t[e]=255&r.charCodeAt(e);else{var o=0;for(e=0;e<r.length;e+=2)t[o++]=parseInt(r.substr(e,2),16)}return t}var p={encrypt:function(r,n){return s(g(y(r,n)))},enAsBase64:function(n,t){for(var e=g(y(n,t)),o="",u=0;u<e.length;u++)o+=String.fromCharCode(e[u]);return r.encode(o)},decrypt:function(r){return s(function(r){var n=0,e=new Array(8),i=r.length;if(h=r,i%8!=0||i<16)return null;if(o=C(r),(n=i-(t=7&o[0])-10)<0)return null;for(var c=0;c<e.length;c++)e[c]=0;f=new Array(n),a=0,u=8,t++;for(var A=1;A<=2;)if(t<8&&(t++,A++),8==t&&(e=r,!d()))return null;for(c=0;0!=n;)if(t<8&&(f[c]=255&(e[a+t]^o[t]),c++,n--,t++),8==t&&(e=r,a=u-8,!d()))return null;for(A=1;A<8;A++){if(t<8){if(0!=(e[a+t]^o[t]))return null;t++}if(8==t&&(e=r,a=u,!d()))return null}return f}(y(r,!1)))},initkey:function(r,t){n=y(r,t)},bytesToStr:function(r){for(var n="",t=0;t<r.length;t+=2)n+=String.fromCharCode(parseInt(r.substr(t,2),16));return n},strToBytes:function(r,n){if(!r)return"";n&&(r=function(r){var n,t,e=[],o=r.length;for(n=0;n<o;n++)(t=r.charCodeAt(n))>0&&t<=127?e.push(r.charAt(n)):t>=128&&t<=2047?e.push(String.fromCharCode(192|t>>6&31),String.fromCharCode(128|63&t)):t>=2048&&t<=65535&&e.push(String.fromCharCode(224|t>>12&15),String.fromCharCode(128|t>>6&63),String.fromCharCode(128|63&t));return e.join("")}(r));for(var t=[],e=0;e<r.length;e++)t[e]=r.charCodeAt(e);return s(t)},bytesInStr:s,dataFromStr:y};r={PADCHAR:"=",ALPHA:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",getbyte:function(r,n){var t=r.charCodeAt(n);if(t>255)throw"INVALID_CHARACTER_ERR: DOM Exception 5";return t},encode:function(n){if(1!=arguments.length)throw"SyntaxError: Not enough arguments";var t,e,o=r.PADCHAR,u=r.ALPHA,a=r.getbyte,f=[],h=(n=""+n).length-n.length%3;if(0==n.length)return n;for(t=0;t<h;t+=3)e=a(n,t)<<16|a(n,t+1)<<8|a(n,t+2),f.push(u.charAt(e>>18)),f.push(u.charAt(e>>12&63)),f.push(u.charAt(e>>6&63)),f.push(u.charAt(63&e));switch(n.length-h){case 1:e=a(n,t)<<16,f.push(u.charAt(e>>18)+u.charAt(e>>12&63)+o+o);break;case 2:e=a(n,t)<<16|a(n,t+1)<<8,f.push(u.charAt(e>>18)+u.charAt(e>>12&63)+u.charAt(e>>6&63)+o)}return f.join("")}};module.exports=p; 
 			}); 
		define("utils/util.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../components/libs/moment"),t=require("./request");e.locale("zh-cn");var r=function(e){return(e=e.toString())[1]?e:"0"+e};module.exports={formatTime:function(e){var t=e.getFullYear(),n=e.getMonth()+1,u=e.getDate(),o=e.getHours(),i=e.getMinutes(),a=e.getSeconds();return[t,n,u].map(r).join("/")+" "+[o,i,a].map(r).join(":")},diffTime:function(t,r){if(!t||!r)return"";var n=e(t),u=e(r),o=e.duration(e(u-n)),i=o.hours()-8,a=o.minutes(),s="";return i&&(s+=i+"时"),a&&(s+=a+"分"),s+=(o.seconds()||0)+"秒"},getCurrentPageUrl:function(){var e=getCurrentPages();return e[e.length-1].route},request:t.request,getRequestSeq:function(){return 1e3*parseInt((new Date).getTime()/1e3)+Math.floor(1e3*Math.random())},trim:function(e){return e.replace(/(^\s*)|(\s*$)/g,"")}}; 
 			}); 
		global.__wxAppCurrentFile__ = 'plugin-private://wx95a7d2b78cf30f98/components/live-room-play/play.js';global.__wxRouteBegin = true; 	define("components/live-room-play/play.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../api/instance.js"),t=require("../../utils/util.js"),a=require("../../api/data.js");Component({properties:{liveAppID:{type:Number,value:0},playUrl:{type:String,value:"not set",observer:function(e,a,n){this.data.playUrl=t.trim(e)}},orientation:{type:String,value:"vertical"},objectFit:{type:String,value:"contain"},minCache:{type:Number,value:1},maxCache:{type:Number,value:3},mode:{type:String,value:"live"},muted:{type:Boolean,value:!1},soundMode:{type:String,value:"speaker"},backgroundMuted:{type:Boolean,value:!1},debug:{type:Boolean,value:!1},roomID:{type:String,value:""},sdkAppID:{type:Number,value:0},accountType:{type:String,value:"not set"},userID:{type:String,value:"not set"},userSig:{type:String,value:"not set"},nickName:{type:String,value:"not set"},avatar:{type:String,value:"not set"},autoplay:{type:Boolean,value:!1},autopause:{type:Boolean,value:!0},pictureInPictureMode:{type:[Array,String],value:[],observer:function(e,t,a){this.data.pictureInPictureMode=e}},enableRecvMessage:{type:Boolean,value:!1}},data:{fullScreen:!1,playContext:"",hasJoinGroup:!1,pass:!1,ERROR_CHECK_WHITELIST:-1},ready:function(){console.log("ready"),this.data.playContext||(this.data.playContext=wx.createLivePlayerContext("video-livePlayer",this)),this.data.autoplay&&this.start()},detached:function(){console.log("组件 detached"),this.stop(),wx.setKeepScreenOn({keepScreenOn:!1})},attached:function(){var t=this;console.log("组件 attached"),wx.setKeepScreenOn({keepScreenOn:!0});var a={start:t.start.bind(t),stop:t.stop.bind(t),requestFullScreen:t.requestFullScreen.bind(t),pause:function(){t.data.playContext||(t.data.playContext=wx.createLivePlayerContext("video-livePlayer",t)),t.data.playContext.pause()},resume:function(){t.data.playContext||(t.data.playContext=wx.createLivePlayerContext("video-livePlayer",t)),t.data.playContext.resume()},mute:function(){t.data.playContext||(t.data.playContext=wx.createLivePlayerContext("video-livePlayer",t)),t.data.playContext.mute()},snapshot:function(e){t.data.playContext||(t.data.playContext=wx.createLivePlayerContext("video-livePlayer",t)),t.data.playContext.snapshot(e)},exitPictureInPicture:function(){t.data.playContext||(t.data.playContext=wx.createLivePlayerContext("video-livePlayer",t)),t.data.playContext.exitPictureInPicture()}};e.setLiveRoomInstance(a),t.triggerEvent("AttachedEvent",{tag:"live-room-play",code:0,detail:{instance:e.getLiveRoomInstance()}},{}),t.triggerEvent("attachedevent",{tag:"live-room-play",code:0,detail:{instance:e.getLiveRoomInstance()}},{})},methods:{start:function(){var e=this,t=this;t.data.playUrl.indexOf("?");console.log("start"),t.requestWhiteList((function(){t.data.playContext||(t.data.playContext=wx.createLivePlayerContext("video-livePlayer",t)),e.setData({pass:!0}),t.data.playContext.play()}),(function(a){t.data.playContext&&t.data.playContext.stop(),e.setData({pass:!1})}))},stop:function(){this.data.playContext||(this.data.playContext=wx.createLivePlayerContext("video-livePlayer",this)),this.data.playContext&&this.data.playContext.stop()},requestFullScreen:function(e,t){this.data.playContext||(this.data.playContext=wx.createLivePlayerContext("video-livePlayer",this)),e?this.data.playContext.requestFullScreen({direction:t||0}):this.data.playContext.exitFullScreen({})},requestWhiteList:function(n,i){var l=this;if(l.data.liveAppID<=0||0==l.data.playUrl.length)console.error("缺少必要的参数liveAppID或者playUrl");else{var o=e.getBaseUrl()+"biz/v2/plug-api",r=wx.getAccountInfoSync();if(a.getData().wxappid_whitelist.indexOf(r.miniProgram.appId)>=0)n&&n();else{var d={Seq:t.getRequestSeq().toString(),Interface:"playAuth",Appid:l.data.liveAppID,Para:{PlayUrl:l.data.playUrl}};t.request({url:o,data:d,method:"POST",success:function(e){0==e.data.Code?n&&n():(i&&i(e.data.Code),l.postPlayErrorEvent(l.data.ERROR_CHECK_WHITELIST,"白名单校验失败:"+e.data.Msg))},fail:function(e){i&&i(-1),l.postPlayErrorEvent(l.data.ERROR_CHECK_WHITELIST,"白名单校验失败，请检查您的网络，并重试")}})}}},onPlayEvent:function(e){this.data.pass?(this.triggerEvent("PlayEvent",{tag:"playEvent",code:e.detail.code,detail:e.detail},{}),this.triggerEvent("playevent",{tag:"playevent",code:e.detail.code,detail:e.detail},{})):this.data.playContext&&this.data.playContext.stop()},onNetStatus:function(e){this.triggerEvent("NetStatus",{tag:"netStatus",code:e.detail.code,detail:e.detail},{}),this.triggerEvent("netstatus",{tag:"netstatus",code:e.detail.code,detail:e.detail},{})},onFullscreenChange:function(e){this.triggerEvent("fullscreenChangeEvent",{tag:"fullscreenChangeEvent",code:e.detail.code,detail:e.detail},{}),this.triggerEvent("fullscreenchangeevent",{tag:"fullscreenChangeEvent",code:e.detail.code,detail:e.detail},{})},postPlayErrorEvent:function(e,t){this.triggerEvent("PlayEvent",{tag:"error",code:e,detail:t},{}),this.triggerEvent("playevent",{tag:"error",code:e,detail:t},{})},onEnterpictureinpicture:function(e){this.triggerEvent("enterpictureinpicture",{tag:"enterpictureinpicture",code:e.detail.code,detail:e.detail},{})},onLeavepictureinpicture:function(e){this.triggerEvent("leavepictureinpicture",{tag:"leavepictureinpicture",code:e.detail.code,detail:e.detail},{})}}}); 
 			}); 	require("components/live-room-play/play.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx95a7d2b78cf30f98/components/live-room-push/push.js';global.__wxRouteBegin = true; 	define("components/live-room-push/push.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../../api/instance.js"),e=require("../../utils/util.js"),a=require("../../api/data.js");Component({properties:{liveAppID:{type:Number,value:0},pushUrl:{type:String,value:"not set",observer:function(t,a,n){this.data.pushUrl=e.trim(t)}},orientation:{type:String,value:"vertical"},mode:{type:String,value:"SD"},waitingImage:{type:String,value:"not set"},enableCamera:{type:Boolean,value:!0},beauty:{type:Number,value:0},whiteness:{type:Number,value:0},muted:{type:Boolean,value:!1},backgroundMute:{type:Boolean,value:!1},debug:{type:Boolean,value:!1},autoFocus:{type:Boolean,value:!0},aspect:{type:String,value:"9:16"},minBitrate:{type:Number,value:200},maxBitrate:{type:Number,value:1e3},zoom:{type:Boolean,value:!1},devicePosition:{type:String,value:"front"},roomID:{type:String,value:""},sdkAppID:{type:Number,value:0},accountType:{type:String,value:"not set"},userID:{type:String,value:"not set"},userSig:{type:String,value:"not set"},nickName:{type:String,value:"not set"},avatar:{type:String,value:"not set"},audioQuality:{type:String,value:"high"},mirror:{type:Boolean,value:!1},autopush:{type:Boolean,value:!0},beautyStyle:{type:String,value:"smooth"},filter:{type:String,value:"standard"},customEffect:{type:Boolean,value:!1},enableVideoCustomRender:{type:Boolean,value:!1},skinWhiteness:{type:Number,value:0},skinSmoothness:{type:Number,value:0},faceThinness:{type:Number,value:0},eyeBigness:{type:Number,value:0},pictureInPictureMode:{type:[Array,String],value:[]}},data:{pushContext:"",hasJoinGroup:!1,ERROR_CHECK_WHITELIST:-1},ready:function(){this.data.pushContext||(this.data.pushContext=wx.createLivePusherContext("camera-push",this)),t.setLivePusher(this.data.pushContext)},detached:function(){console.log("组件 detached"),this.stop(),wx.setKeepScreenOn({keepScreenOn:!1})},attached:function(){var e=this;console.log("组件 attached"),wx.setKeepScreenOn({keepScreenOn:!0}),t.setLivePusher(wx.createLivePusherContext("camera-push",e));var a={start:e.start.bind(e),stop:e.stop.bind(e),pause:function(t){e.data.pushContext||(e.data.pushContext=wx.createLivePusherContext("camera-push",e)),e.data.pushContext.pause(t)},resume:function(t){e.data.pushContext||(e.data.pushContext=wx.createLivePusherContext("camera-push",e)),e.data.pushContext.resume(t)},snapshot:function(t){e.data.pushContext||(e.data.pushContext=wx.createLivePusherContext("camera-push",e)),e.data.pushContext.snapshot(t)},switchCamera:function(t){e.data.pushContext||(e.data.pushContext=wx.createLivePusherContext("camera-push",e)),e.data.pushContext.switchCamera(t)},toggleTorch:function(t){e.data.pushContext||(e.data.pushContext=wx.createLivePusherContext("camera-push",e)),e.data.pushContext.toggleTorch(t)},playBGM:function(t){e.data.pushContext||(e.data.pushContext=wx.createLivePusherContext("camera-push",e)),e.data.pushContext.playBGM(t)},stopBGM:function(t){e.data.pushContext||(e.data.pushContext=wx.createLivePusherContext("camera-push",e)),e.data.pushContext.stopBGM(t)},pauseBGM:function(t){e.data.pushContext||(e.data.pushContext=wx.createLivePusherContext("camera-push",e)),e.data.pushContext.pauseBGM(t)},resumeBGM:function(){e.data.pushContext||(e.data.pushContext=wx.createLivePusherContext("camera-push",e)),e.data.pushContext.resumeBGM()},setBGMVolume:function(t){e.data.pushContext||(e.data.pushContext=wx.createLivePusherContext("camera-push",e)),e.data.pushContext.setBGMVolume(t)},startPreview:function(t){e.data.pushContext||(e.data.pushContext=wx.createLivePusherContext("camera-push",e)),e.data.pushContext.startPreview(t)},stopPreview:function(t){e.data.pushContext||(e.data.pushContext=wx.createLivePusherContext("camera-push",e)),e.data.pushContext.stopPreview(t)},applyFilter:function(t){e.data.pushContext||(e.data.pushContext=wx.createLivePusherContext("camera-push",e)),e.data.pushContext.applyFilter(t)},applySticker:function(t){e.data.pushContext||(e.data.pushContext=wx.createLivePusherContext("camera-push",e)),e.data.pushContext.applySticker(t)},clearFilters:function(t){e.data.pushContext||(e.data.pushContext=wx.createLivePusherContext("camera-push",e)),e.data.pushContext.clearFilters(t)},clearStickers:function(t){e.data.pushContext||(e.data.pushContext=wx.createLivePusherContext("camera-push",e)),e.data.pushContext.clearStickers(t)}};t.setLiveRoomPushInstance(a),e.triggerEvent("AttachedEvent",{tag:"live-room-push",code:0,detail:{instance:t.getLiveRoomPushInstance()}},{})},methods:{start:function(){var t=this;t.data.pushUrl.indexOf("?");t.requestWhiteList((function(){t.data.pushContext||(t.data.pushContext=wx.createLivePusherContext("camera-push",t)),t.data.pushContext.start()}),(function(t){}))},stop:function(){this.data.pushContext||(this.data.pushContext=wx.createLivePusherContext("camera-push",this)),this.data.pushContext.stop()},requestWhiteList:function(n,s){var o=this,r=wx.getAccountInfoSync();if(a.getData().wxappid_whitelist.indexOf(r.miniProgram.appId)>=0)n&&n();else{var u=t.getBaseUrl()+"biz/v2/plug-api",i={Seq:e.getRequestSeq().toString(),Interface:"pushAuth",Appid:o.data.liveAppID,Para:{PushUrl:o.data.pushUrl}};e.request({url:u,data:i,method:"POST",success:function(t){0==t.data.Code?n&&n():(s&&s(t.data.Code),o.postPushErrorEvent(o.data.ERROR_CHECK_WHITELIST,"白名单校验失败:"+t.data.Msg))},fail:function(t){s&&s(-1),o.postPushErrorEvent(o.data.ERROR_CHECK_WHITELIST,"白名单校验失败，请检查您的网络，并重试")}})}},onPushEvent:function(t){this.triggerEvent("PushEvent",{tag:"pushEvent",code:t.detail.code,detail:t.detail},{}),this.triggerEvent("pushevent",{tag:"pushevent",code:t.detail.code,detail:t.detail},{})},onNetStatus:function(t){this.triggerEvent("NetStatus",{tag:"netStatus",code:t.detail.code,detail:t.detail},{}),this.triggerEvent("netstatus",{tag:"netstatus",code:t.detail.code,detail:t.detail},{})},onError:function(t){this.triggerEvent("Error",{tag:"error",code:t.detail.code,detail:t.detail},{}),this.triggerEvent("error",{tag:"error",code:t.detail.code,detail:t.detail},{})},onBgmStart:function(t){this.triggerEvent("BgmStart",{tag:"bgmStart",code:t.detail.code,detail:t.detail},{}),this.triggerEvent("bgmstart",{tag:"bgmstart",code:t.detail.code,detail:t.detail},{})},onBgmProgress:function(t){this.triggerEvent("BgmProgress",{tag:"bgmProgress",code:t.detail.code,detail:t.detail},{}),this.triggerEvent("bgmprogress",{tag:"bgmprogress",code:t.detail.code,detail:t.detail},{})},onBgmComplete:function(t){this.triggerEvent("BgmComplete",{tag:"bgmComplete",code:t.detail.code,detail:t.detail},{}),this.triggerEvent("bgmcomplete",{tag:"bgmcomplete",code:t.detail.code,detail:t.detail},{})},postPushErrorEvent:function(t,e){this.triggerEvent("PushEvent",{tag:"error",code:t,detail:e},{}),this.triggerEvent("pushevent",{tag:"error",code:t,detail:e},{})}}}); 
 			}); 	require("components/live-room-push/push.js");
 	
			;global.publishDomainComponents({"plugin://wx95a7d2b78cf30f98/live-room-play":"plugin-private://wx95a7d2b78cf30f98/components/live-room-play/play","plugin://wx95a7d2b78cf30f98/live-room-push":"plugin-private://wx95a7d2b78cf30f98/components/live-room-push/push",});
				module.exports = function() {
		return require('index.js')
	}
			});
	requirePlugin("plugin://wx95a7d2b78cf30f98");
/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx23 || [];
__WXML_GLOBAL__.ops_set.$gwx23=z;
__WXML_GLOBAL__.ops_init.$gwx23=true;
var nv_require=function(){var nnm={"p_./pages/live/webcastRoom/index.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/live/webcastRoom/components/livePlayer/index.wxml']={};
f_['./pages/live/webcastRoom/components/livePlayer/index.wxml']['indexFunction'] =f_['./pages/live/webcastRoom/index.wxs'] || nv_require("p_./pages/live/webcastRoom/index.wxs");
f_['./pages/live/webcastRoom/components/livePlayer/index.wxml']['indexFunction']();

f_['./pages/live/webcastRoom/index.wxs'] = nv_require("p_./pages/live/webcastRoom/index.wxs");
function np_0(){var nv_module={nv_exports:{}};function nv_getIconImage(nv_liveStatus,nv_clipId){if (nv_liveStatus == 0){return('https://dimg04.c-ctrip.com/images/1qv3s12000ciafgf2B593.gif')};if (nv_liveStatus == 12){return('https://dimg04.c-ctrip.com/images/1qv0x12000gqr2im57429.png')};if (nv_liveStatus == 6){return('https://dimg04.c-ctrip.com/images/1qv0712000gqqxlgkDD65.png')}};nv_module.nv_exports = ({nv_getIconImage:nv_getIconImage,});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx23();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/live/webcastRoom/service/request.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../cwx/cwx.js");module.exports={searchLiveInfoList:function(s,t){return wx.j("w1Z"),new Promise((function(t,n){wx.j("9kG"),e.cwx.request({url:"/restapi/soa2/13184/json/searchLiveInfoList",data:s,success:function(e){wx.j("4W0"),t(e.data)},fail:function(e){wx.j("67v"),n(e)}})}))},getMessages:function(s,t){return wx.j("Vzv"),new Promise((function(t,n){wx.j("W0c"),e.cwx.request({url:"/restapi/soa2/13256/json/getMessages",data:{nextMessageKey:s.nextMessageKey,liveId:s.liveId},success:function(e){wx.j("zw4"),t(null==e?void 0:e.data)},fail:function(e){wx.j("xtN"),n(e)}})}))}};
},{isPage:false,isComponent:false,currentFile:'pages/live/webcastRoom/service/request.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/live/webcastRoom/utils/const.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.MessageTypeConst=void 0;exports.MessageTypeConst={Notice:0,Message:1,Fabulous:2,Join:3,Exit:4,Kick:5,Gag:6,At:7,Follow:8,Share:9,Poi:10,End:11,Reward:12,Mission:13,Cutoff:14,Gift:15,Alert:16,Drift:17,Notify:19,V_REWARD:101,STAT_LIVE:102,REFRESH_SHELVES:103,SHOW_SHOP_CARD:104,HIDE_SHOP_CARD:105,TOP_MESSAGE:106,TEMP_MESSAGE:108,SHOW_LOTTERY:109,SHOW_LOTTERY_RESULT:110,HIDE_LOTTERY:200,SHOW_HOTBANNER:201,HIDE_HOTBANNER:202,RELOAD_DATA:203,CHANGE_PULLSTREAM:204,REFRESH_LIVE:205,MICROCONNECT:300,ASK_GOODS_EXPLAIN:207,REPLY_TO_COMMENTS:111,SHOW_ACTIVITY:401,HIDE_ACTIVITY:402,ACTIVITY_MESSAGE:403,ORDER_MESSAGE:404};
},{isPage:false,isComponent:false,currentFile:'pages/live/webcastRoom/utils/const.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/live/webcastRoom/utils/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.addParamsToUrl=function(r,t){wx.j("Zss");var n=r.split("?"),o=e(n,2),a=o[0],c=o[1],s=(c=c||"").split("&").reduce((function(r,t){wx.j("z0t");var n=t.split("="),o=e(n,2),a=o[0],c=o[1];return a&&(r[a]=c),r}),{});for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(s[i]&&delete s[i],t[i]&&(s[i]=encodeURIComponent(t[i])));return c=Object.keys(s).map((function(e){return wx.j("Kqw"),"".concat(e,"=").concat(s[e])})).join("&"),a+(c.length?"?":"")+c};var e=require("../../../../@babel/runtime/helpers/slicedToArray");
},{isPage:false,isComponent:false,currentFile:'pages/live/webcastRoom/utils/index.js'});