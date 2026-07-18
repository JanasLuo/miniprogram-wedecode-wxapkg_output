	var __wxAppConsole__ = console;definePlugin("plugin://wx9e5eba73bf23a27a", function(define, require, module, exports, global, wx, App, Page, Component, Behavior, getApp, getCurrentPages, console, requireMiniProgram, WXWebAssembly, __wxCodeSpace__) {            var __vd_version_info__=__vd_version_info__||{};            if (typeof console === 'undefined') {console=__wxAppConsole__; };			
			/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx_wx9e5eba73bf23a27a=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx_wx9e5eba73bf23a27a:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx_wx9e5eba73bf23a27a || [];
function gz$gwx_wx9e5eba73bf23a27a_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx9e5eba73bf23a27a_1)return __WXML_GLOBAL__.ops_cached.$gwx_wx9e5eba73bf23a27a_1
__WXML_GLOBAL__.ops_cached.$gwx_wx9e5eba73bf23a27a_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'goods-image-panel'])
Z([[2,'>'],[[6],[[7],[3,'images']],[3,'length']],[1,1]])
Z([3,'handleSwiperChange'])
Z([3,'handleSwiperImageTap'])
Z([1,false])
Z([a,[3,'width: '],[[7],[3,'width']],[3,'px; height: '],[[2,'-'],[[7],[3,'height']],[1,2]],[3,'px;']])
Z([[7],[3,'images']])
Z([3,'unique'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'index']],[1,0]],[[7],[3,'video']]],[[6],[[7],[3,'video']],[3,'coverUrl']]],[[7],[3,'authorityInited']]])
Z([[2,'&&'],[[7],[3,'video']],[[7],[3,'authorityInited']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx9e5eba73bf23a27a_1);return __WXML_GLOBAL__.ops_cached.$gwx_wx9e5eba73bf23a27a_1
}
function gz$gwx_wx9e5eba73bf23a27a_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx9e5eba73bf23a27a_2)return __WXML_GLOBAL__.ops_cached.$gwx_wx9e5eba73bf23a27a_2
__WXML_GLOBAL__.ops_cached.$gwx_wx9e5eba73bf23a27a_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'loading']]])
Z([[7],[3,'youzanAppId']])
Z([3,'handleEnded'])
Z([3,'handlePause'])
Z([3,'handlePlay'])
Z([3,'handleUpdateTime'])
Z([3,'cap-showcase-video'])
Z([[7],[3,'componentData']])
Z([[7],[3,'kdtId']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx9e5eba73bf23a27a_2);return __WXML_GLOBAL__.ops_cached.$gwx_wx9e5eba73bf23a27a_2
}
function gz$gwx_wx9e5eba73bf23a27a_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx9e5eba73bf23a27a_3)return __WXML_GLOBAL__.ops_cached.$gwx_wx9e5eba73bf23a27a_3
__WXML_GLOBAL__.ops_cached.$gwx_wx9e5eba73bf23a27a_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showVideo']])
Z([3,'handleEnded'])
Z([3,'handleFullScreenChange'])
Z([3,'handleLoadedMetaData'])
Z([3,'handlePause'])
Z([3,'handlePlay'])
Z([3,'handleUpdateTime'])
Z([3,'handleCatchTap'])
Z([[7],[3,'customClass']])
Z([[7],[3,'controls']])
Z([[7],[3,'enableProgressGesture']])
Z([[7],[3,'customId']])
Z([[7],[3,'loop']])
Z([[7],[3,'objectFit']])
Z([[7],[3,'showCenterPlayBtn']])
Z([[7],[3,'src']])
Z([a,[3,'width: 100%; '],[[7],[3,'customStyle']]])
Z([[7],[3,'showFail']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx9e5eba73bf23a27a_3);return __WXML_GLOBAL__.ops_cached.$gwx_wx9e5eba73bf23a27a_3
}
function gz$gwx_wx9e5eba73bf23a27a_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx9e5eba73bf23a27a_4)return __WXML_GLOBAL__.ops_cached.$gwx_wx9e5eba73bf23a27a_4
__WXML_GLOBAL__.ops_cached.$gwx_wx9e5eba73bf23a27a_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'loading']]])
Z([[7],[3,'youzanAppId']])
Z([3,'handleEnded'])
Z([3,'handleMuted'])
Z([3,'handlePause'])
Z([3,'handlePlay'])
Z([3,'handleUpdateTime'])
Z([3,'handleVideoContext'])
Z([3,'cap-showcase-video'])
Z([[7],[3,'componentData']])
Z([[7],[3,'kdtId']])
Z([[7],[3,'muted']])
Z([[7],[3,'compUpdateState']])
Z([[7],[3,'videoKdtId']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx9e5eba73bf23a27a_4);return __WXML_GLOBAL__.ops_cached.$gwx_wx9e5eba73bf23a27a_4
}
function gz$gwx_wx9e5eba73bf23a27a_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx9e5eba73bf23a27a_5)return __WXML_GLOBAL__.ops_cached.$gwx_wx9e5eba73bf23a27a_5
__WXML_GLOBAL__.ops_cached.$gwx_wx9e5eba73bf23a27a_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'src']])
Z([3,'c-video'])
Z([a,[3,'height: '],[[7],[3,'height']],[3,'px;padding:0 '],[[7],[3,'pagePadding']],[3,'px;']])
Z([[2,'!'],[[7],[3,'hidePoster']]])
Z([3,'c-video__poster-wrap'])
Z([a,[3,'width:'],[[7],[3,'width']],[3,'px;border-radius:'],[[2,'?:'],[[2,'==='],[[7],[3,'videoChamfer']],[1,2]],[1,8],[1,0]],z[2][5]])
Z([[2,'||'],[[7],[3,'playStatus']],[[2,'!'],[[7],[3,'hideVideo']]]])
Z([[2,'!'],[[7],[3,'hideVideo']]])
Z([[2,'=='],[[7],[3,'progressBar']],[1,1]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'playStatus']]],[[7],[3,'hidePoster']]])
Z([[7],[3,'hidePoster']])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx9e5eba73bf23a27a_5);return __WXML_GLOBAL__.ops_cached.$gwx_wx9e5eba73bf23a27a_5
}
function gz$gwx_wx9e5eba73bf23a27a_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx9e5eba73bf23a27a_6)return __WXML_GLOBAL__.ops_cached.$gwx_wx9e5eba73bf23a27a_6
__WXML_GLOBAL__.ops_cached.$gwx_wx9e5eba73bf23a27a_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'inited']])
Z([[7],[3,'autoPlay']])
Z([3,'handleEnded'])
Z([3,'handleMuted'])
Z([3,'handlePause'])
Z([3,'handlePlay'])
Z([3,'handleUpdateTime'])
Z([3,'handleVideoContext'])
Z([3,'capVideo'])
Z([[7],[3,'hideVideo']])
Z([[7],[3,'multiSize']])
Z([[7],[3,'muted']])
Z([[7],[3,'pagePadding']])
Z([[7],[3,'poster']])
Z([[7],[3,'progressBar']])
Z([[7],[3,'sourceFrom']])
Z([[7],[3,'src']])
Z([[7],[3,'videoUpdateState']])
Z([[7],[3,'uuid']])
Z([[7],[3,'videoChamfer']])
Z([[7],[3,'videoHeight']])
Z([[7],[3,'videoWidth']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx9e5eba73bf23a27a_6);return __WXML_GLOBAL__.ops_cached.$gwx_wx9e5eba73bf23a27a_6
}
__WXML_GLOBAL__.ops_set.$gwx_wx9e5eba73bf23a27a=z;
__WXML_GLOBAL__.ops_init.$gwx_wx9e5eba73bf23a27a=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./components/video-detail/index.wxml','./components/video-showcase/index.wxml','./components/video-simple/index.wxml','./components/video/index.wxml','./shared/components/showcase/captain-components/video/index.wxml','./shared/components/showcase/video-authority/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_wx9e5eba73bf23a27a_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var oD=_mz(z,'swiper',['circular',-1,'autoplay',1,'bindchange',1,'bindtap',2,'indicatorDots',3,'style',4],[],e,s,gg)
var fE=_v()
_(oD,fE)
var cF=function(oH,hG,cI,gg){
var lK=_v()
_(cI,lK)
if(_oz(z,8,oH,hG,gg)){lK.wxVkey=1
}
lK.wxXCkey=1
return cI
}
fE.wxXCkey=2
_2z(z,6,cF,e,s,gg,fE,'item','index','unique')
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,9,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx_wx9e5eba73bf23a27a_2()
var tM=_v()
_(r,tM)
if(_oz(z,0,e,s,gg)){tM.wxVkey=1
var eN=_mz(z,'showcase-video-authority',['appId',1,'bindended',1,'bindpause',2,'bindplay',3,'bindtimeupdate',4,'class',5,'componentData',6,'kdtId',7],[],e,s,gg)
_(tM,eN)
}
tM.wxXCkey=1
tM.wxXCkey=3
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx_wx9e5eba73bf23a27a_3()
var oP=_v()
_(r,oP)
if(_oz(z,0,e,s,gg)){oP.wxVkey=1
var xQ=_mz(z,'video',['bindended',1,'bindfullscreenchange',1,'bindloadedmetadata',2,'bindpause',3,'bindplay',4,'bindtimeupdate',5,'catchtap',6,'class',7,'controls',8,'enableProgressGesture',9,'id',10,'loop',11,'objectFit',12,'showCenterPlayBtn',13,'src',14,'style',15],[],e,s,gg)
var oR=_n('slot')
_(xQ,oR)
_(oP,xQ)
}
else if(_oz(z,17,e,s,gg)){oP.wxVkey=2
}
oP.wxXCkey=1
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx_wx9e5eba73bf23a27a_4()
var cT=_v()
_(r,cT)
if(_oz(z,0,e,s,gg)){cT.wxVkey=1
var hU=_mz(z,'showcase-video-authority',['appId',1,'bindended',1,'bindmuted',2,'bindpause',3,'bindplay',4,'bindtimeupdate',5,'bindvideoContext',6,'class',7,'componentData',8,'kdtId',9,'muted',10,'updateState',11,'videoKdtId',12],[],e,s,gg)
_(cT,hU)
}
cT.wxXCkey=1
cT.wxXCkey=3
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx_wx9e5eba73bf23a27a_5()
var cW=_v()
_(r,cW)
if(_oz(z,0,e,s,gg)){cW.wxVkey=1
var oX=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var lY=_v()
_(oX,lY)
if(_oz(z,3,e,s,gg)){lY.wxVkey=1
var e2=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var b3=_v()
_(e2,b3)
if(_oz(z,6,e,s,gg)){b3.wxVkey=1
}
var o4=_v()
_(e2,o4)
if(_oz(z,7,e,s,gg)){o4.wxVkey=1
}
b3.wxXCkey=1
o4.wxXCkey=1
_(lY,e2)
}
var aZ=_v()
_(oX,aZ)
if(_oz(z,8,e,s,gg)){aZ.wxVkey=1
var x5=_n('view')
var o6=_v()
_(x5,o6)
if(_oz(z,9,e,s,gg)){o6.wxVkey=1
}
var f7=_v()
_(x5,f7)
if(_oz(z,10,e,s,gg)){f7.wxVkey=1
}
o6.wxXCkey=1
f7.wxXCkey=1
_(aZ,x5)
}
var t1=_v()
_(oX,t1)
if(_oz(z,11,e,s,gg)){t1.wxVkey=1
}
lY.wxXCkey=1
aZ.wxXCkey=1
t1.wxXCkey=1
_(cW,oX)
}
cW.wxXCkey=1
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx_wx9e5eba73bf23a27a_6()
var h9=_v()
_(r,h9)
if(_oz(z,0,e,s,gg)){h9.wxVkey=1
var o0=_mz(z,'cap-video',['autoPlay',1,'bindended',1,'bindmuted',2,'bindpause',3,'bindplay',4,'bindtimeupdate',5,'bindvideoContext',6,'class',7,'hideVideo',8,'multiSize',9,'muted',10,'pagePadding',11,'poster',12,'progressBar',13,'sourceFrom',14,'src',15,'updateState',16,'uuid',17,'videoChamfer',18,'videoHeight',19,'videoWidth',20],[],e,s,gg)
_(h9,o0)
}
h9.wxXCkey=1
h9.wxXCkey=3
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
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

				global.__wxAppCode__['plugin-private://wx9e5eba73bf23a27a/components/video-detail/index.json'] = {"component":true,"usingComponents":{"cap-video":"././../../shared/components/showcase/captain-components/video/index"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx9e5eba73bf23a27a/components/video-detail/index.wxml'] = [$gwx_wx9e5eba73bf23a27a, './components/video-detail/index.wxml' ];else global.__wxAppCode__['plugin-private://wx9e5eba73bf23a27a/components/video-detail/index.wxml'] = $gwx_wx9e5eba73bf23a27a( './components/video-detail/index.wxml' );
		global.__wxAppCode__['plugin-private://wx9e5eba73bf23a27a/components/video-showcase/index.json'] = {"component":true,"usingComponents":{"showcase-video-authority":"././../../shared/components/showcase/video-authority/index"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx9e5eba73bf23a27a/components/video-showcase/index.wxml'] = [$gwx_wx9e5eba73bf23a27a, './components/video-showcase/index.wxml' ];else global.__wxAppCode__['plugin-private://wx9e5eba73bf23a27a/components/video-showcase/index.wxml'] = $gwx_wx9e5eba73bf23a27a( './components/video-showcase/index.wxml' );
		global.__wxAppCode__['plugin-private://wx9e5eba73bf23a27a/components/video-simple/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx9e5eba73bf23a27a/components/video-simple/index.wxml'] = [$gwx_wx9e5eba73bf23a27a, './components/video-simple/index.wxml' ];else global.__wxAppCode__['plugin-private://wx9e5eba73bf23a27a/components/video-simple/index.wxml'] = $gwx_wx9e5eba73bf23a27a( './components/video-simple/index.wxml' );
		global.__wxAppCode__['plugin-private://wx9e5eba73bf23a27a/components/video/index.json'] = {"component":true,"usingComponents":{"showcase-video-authority":"././../../shared/components/showcase/video-authority/index"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx9e5eba73bf23a27a/components/video/index.wxml'] = [$gwx_wx9e5eba73bf23a27a, './components/video/index.wxml' ];else global.__wxAppCode__['plugin-private://wx9e5eba73bf23a27a/components/video/index.wxml'] = $gwx_wx9e5eba73bf23a27a( './components/video/index.wxml' );
		global.__wxAppCode__['plugin-private://wx9e5eba73bf23a27a/plugin.json'] = {"publicComponents":{"video":"components/video/index","video-simple":"components/video-simple/index","video-detail":"components/video-detail/index","video-showcase":"components/video-showcase/index"},"main":"index.js"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx9e5eba73bf23a27a/plugin.wxml'] = [$gwx_wx9e5eba73bf23a27a, './plugin.wxml' ];else global.__wxAppCode__['plugin-private://wx9e5eba73bf23a27a/plugin.wxml'] = $gwx_wx9e5eba73bf23a27a( './plugin.wxml' );
		global.__wxAppCode__['plugin-private://wx9e5eba73bf23a27a/shared/components/showcase/captain-components/video/index.json'] = {"component":true};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx9e5eba73bf23a27a/shared/components/showcase/captain-components/video/index.wxml'] = [$gwx_wx9e5eba73bf23a27a, './shared/components/showcase/captain-components/video/index.wxml' ];else global.__wxAppCode__['plugin-private://wx9e5eba73bf23a27a/shared/components/showcase/captain-components/video/index.wxml'] = $gwx_wx9e5eba73bf23a27a( './shared/components/showcase/captain-components/video/index.wxml' );
		global.__wxAppCode__['plugin-private://wx9e5eba73bf23a27a/shared/components/showcase/video-authority/index.json'] = {"component":true,"usingComponents":{"cap-video":"././../captain-components/video/index"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx9e5eba73bf23a27a/shared/components/showcase/video-authority/index.wxml'] = [$gwx_wx9e5eba73bf23a27a, './shared/components/showcase/video-authority/index.wxml' ];else global.__wxAppCode__['plugin-private://wx9e5eba73bf23a27a/shared/components/showcase/video-authority/index.wxml'] = $gwx_wx9e5eba73bf23a27a( './shared/components/showcase/video-authority/index.wxml' );
	
				define("@babel/runtime/helpers/typeof.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _typeof(o){return module.exports=_typeof="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(o){return typeof o}:function(o){return o&&"function"==typeof Symbol&&o.constructor===Symbol&&o!==Symbol.prototype?"symbol":typeof o},_typeof(o)}module.exports=_typeof; 
 			}); 
		define("commons.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("@babel/runtime/helpers/typeof");exports.ids=["commons"],exports.modules={"./node_modules/@youzan/captain-weapp/dist/packages/utils/request/base.js":function(e,o,n){n.r(o),n.d(o,"default",(function(){return i}));var t=n("./node_modules/@youzan/weapp-utils/lib/extend.js"),r=n.n(t),s=n("./node_modules/@youzan/captain-weapp/dist/packages/utils/url.js"),u=n("./node_modules/@youzan/captain-weapp/dist/packages/utils/request/cache.js"),a={method:"GET",header:{"content-type":"application/x-www-form-urlencoded"}};function i(e){return e=r()({},a,e),new Promise((function(o,n){var t={url:Object(s.default)(e.urlData),method:e.method,data:e.data,header:e.header,yzconfig:e.config,success:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};o(e)},fail:function(e){n(e)}};Object(u.default)(t)}))}},"./node_modules/@youzan/captain-weapp/dist/packages/utils/request/cache.js":function(e,o,n){n.r(o);var t=n("./node_modules/babel-runtime/helpers/extends.js"),r=n.n(t),s=n("./node_modules/@youzan/weapp-utils/lib/debounce.js"),u=n.n(s),a=n("./node_modules/@youzan/weapp-utils/lib/args.js"),i=n.n(a),c=null,l=[],d=!1;function f(e){var o=e.yzconfig,n=void 0===o?{}:o,t=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=e.url,n=void 0===o?"":o,t=e.data,r=void 0===t?{}:t;return n=(n=i.a.add(n,r)).replace(/^http(s)?:\/\/[^/]*\//,"").replace(/access_token=([^&]*)/,"").replace(/appid=([^&]*)/,"")}(e),s=m(t);s&&!n.forceRefreshCache?setTimeout((function(){var o={};n.needRefresh&&(o.refresh=!0,o.refreshPromise=j(t,r()({},e,{success:function(){}}))),e.success(r()({},s,{fromCache:!0,cacheData:o}))}),0):j(t,e)}var p=u()((function(e){wx.setStorage({key:"request-cache",data:e})}),3e3);function m(e){return d||(c=wx.getStorageSync("request-cache")||{},l=Object.keys(c)||[],d=!0),c||(c={},l=[]),c[e]}function j(e,o){return new Promise((function(n){h(r()({},o,{success:function(t){!function(e,o){if(m(e)&&(c[e]=o),l.length>20){var n=l.shift();delete c[n]}l.push(e),c[e]=o,p(c)}(e,t),o.success(t),n(t)}}))}))}function h(e){wx.request(r()({},e,{success:function(o){200!==o.statusCode?e.fail({msg:"服务器请求错误，请稍后再试"}):e.success(o.data)}}))}o.default=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=e.yzconfig,n=void 0===o?{}:o;if(n.cache)return e.method&&"GET"!==e.method?(console.warn("暂不支持非get请求缓存"),void h(e)):void f(e);h(e)}},"./node_modules/@youzan/captain-weapp/dist/packages/utils/request/token.js":function(o,n,t){t.r(n);var r=t("./node_modules/@youzan/weapp-utils/lib/map-keys-case.js"),s=t.n(r),u=t("./node_modules/@youzan/captain-weapp/dist/packages/utils/storage.js"),a=t("./node_modules/@youzan/captain-weapp/dist/packages/utils/request/base.js"),i=null,c={method:"POST",header:{"content-type":"application/x-www-form-urlencoded"}};n.default=function(o,n){var t=u.default.get("app:token");return!n&&t&&"object"===e(t)?Promise.resolve(t):function e(o){if(i)return i;return i=new Promise((function(n,t){var r=o=Object.assign({},c,o),l=r.origin,d=r.path,f=r.query,p=r.method,m=r.data,j=r.header;return Object(a.default)({urlData:{origin:l||"h5",pathname:d,query:f},method:(p||"").toUpperCase(),data:m,header:j}).then((function(r){var a=r.code,c=r.data,l=s.a.toCamelCase(c);0==+a?(u.default.set("app:token",l),i=null,n(l),o.success&&o.success(l)):135000025==+a?(setTimeout((function(){e(o)}),100),o.fail&&o.fail(l)):(t(r),o.fail&&o.fail(l))})).catch((function(e){o.fail&&o.fail({code:-1,error:e})}))}))}(o)}},"./node_modules/@youzan/captain-weapp/dist/packages/utils/storage.js":function(e,o,n){n.r(o);var t=n("./node_modules/@youzan/weapp-utils/lib/storage.js"),r=n.n(t);o.default=r()()},"./node_modules/@youzan/captain-weapp/dist/packages/utils/url.js":function(e,o,n){n.r(o),n.d(o,"toHttps",(function(){return c}));var t=n("./node_modules/@youzan/weapp-utils/lib/args.js"),r=n.n(t),s=n("./node_modules/@youzan/weapp-utils/lib/extend.js"),u=n.n(s),a={cashier:"https://cashier.youzan.com",uic:"https://uic.youzan.com",carmen:"https://open.youzan.com",h5:"https://h5.youzan.com",trade:"https://trade.youzan.com",qiniu:"https://img.yzcdn.cn",money:"https://money.youzan.com"},i={origin:"carmen",path:"",query:{}};var c=function(e){return function(e){return/^http:\/\//.test(e)}(e)&&(e=e.replace("http://","https://")),e};o.default=function(e){var o=((e=u()({},i,e)).pathname||"").startsWith("/"),n=a[e.origin]+(o?"":"/")+e.pathname;return r.a.add(n,e.query||{})}},"./node_modules/@youzan/weapp-utils/lib/args.js":function(e,o,n){o.__esModule=!0;var t=function(e){var o="";for(var n in e)""!==e[n]&&(o+=n.trim()+"="+e[n]+"&");return o?"?"+o.slice(0,o.length-1):""};function r(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",o=e.split("#"),n=o[0].split("?"),t={};return n[1]&&n[1].split("&").forEach((function(e){var o=e.split("=");t[o[0]]=o.slice(1).join("=")})),t}o.default={add:function(e,o){var n=arguments.length>2&&void 0!==arguments[2]&&arguments[2];if(!e||0===e.length||0===e.trim().indexOf("javascript"))return"";var s=e.split("#"),u=s[0].split("?"),a=r(e);return Object.keys(o).forEach((function(e){a[e.trim()]=n?encodeURIComponent(o[e]):o[e]})),e=u[0]+t(a),s[1]?e+="#"+s[1]:e},getAll:r}},"./node_modules/@youzan/weapp-utils/lib/debounce.js":function(e,o,n){o.__esModule=!0,o.default=function(e,o,n){var t=void 0,r=void 0,s=void 0,u=void 0,a=void 0,i=function i(){var c=Date.now()-u;c<o&&c>=0?t=setTimeout(i,o-c):(t=null,n||(a=e.apply(s,r),t||(s=r=null)))};function c(){s=this;for(var c=arguments.length,l=Array(c),d=0;d<c;d++)l[d]=arguments[d];r=l,u=Date.now();var f=n&&!t;return t||(t=setTimeout(i,o)),f&&(a=e.apply(s,r),s=r=null),a}return c.cancel=function(){clearTimeout(t),t=null},c}},"./node_modules/@youzan/weapp-utils/lib/each.js":function(e,o,n){o.__esModule=!0,o.default=function(e,o,n){if(null!=e)if(e.length===+e.length)for(var t=0,r=e.length;t<r;t++)o.call(n,e[t],t,e);else for(var s=Object.keys(e),u=0,a=s.length;u<a;u++)o.call(n,e[s[u]],s[u],e)}},"./node_modules/@youzan/weapp-utils/lib/event.js":function(o,n,t){n.__esModule=!0;var r=/\s+/,s=function(o,n,t,s){if(!t)return!0;if("object"===e(t)){for(var u in t)o[n].apply(o,[u,t[u]].concat(s));return!1}if(r.test(t)){for(var a=t.split(r),i=0,c=a.length;i<c;i++)o[n].apply(o,[a[i]].concat(s));return!1}return!0},u=function(e,o){var n,t=-1,r=e.length,s=o[0],u=o[1],a=o[2];switch(o.length){case 0:for(;++t<r;)(n=e[t]).callback.call(n.ctx);return;case 1:for(;++t<r;)(n=e[t]).callback.call(n.ctx,s);return;case 2:for(;++t<r;)(n=e[t]).callback.call(n.ctx,s,u);return;case 3:for(;++t<r;)(n=e[t]).callback.call(n.ctx,s,u,a);return;default:for(;++t<r;)(n=e[t]).callback.apply(n.ctx,o)}},a={on:function(e,o,n){return s(this,"on",e,[o,n])&&o?(this._events||(this._events={}),(this._events[e]||(this._events[e]=[])).push({callback:o,context:n,ctx:n||{}}),this):this},once:function(e,o,n){if(!s(this,"once",e,[o,n])||!o)return this;var t,r,u,a=this,i=(t=function(){a.off(e,i),o.apply(this,arguments)},u=!1,function(){return u||(u=!0,r=t.apply(this,arguments),t=null),r});return i._callback=o,this.on(e,i,n)},off:function(e,o,n){var t,r,u,a,i,c,l,d;if(!this._events||!s(this,"off",e,[o,n]))return this;if(!e&&!o&&!n)return this._events={},this;for(i=0,c=(a=e?[e]:Object.keys(this._events)).length;i<c;i++)if(e=a[i],u=this._events[e]){if(this._events[e]=t=[],o||n)for(l=0,d=u.length;l<d;l++)r=u[l],(o&&o!==r.callback&&o!==r.callback._callback||n&&n!==r.context)&&t.push(r);t.length||delete this._events[e]}return this},trigger:function(e){if(!this._events)return this;var o=[].slice.call(arguments,1);if(!s(this,"trigger",e,o))return this;var n=this._events[e],t=this._events.all;return n&&u(n,o),t&&u(t,arguments),this}};n.default=a},"./node_modules/@youzan/weapp-utils/lib/extend.js":function(e,o,n){o.__esModule=!0;o.default=function(e){return([].slice.call(arguments,1)||[]).forEach((function(o){if(o)for(var n in o)e[n]=o[n]})),e}},"./node_modules/@youzan/weapp-utils/lib/map-keys-case.js":function(o,n,t){n.__esModule=!0;var r,s=t("./node_modules/@youzan/weapp-utils/lib/each.js"),u=(r=s)&&r.__esModule?r:{default:r};function a(e){return/^\d+$/.test(e)?e:e.replace(/[A-Z]/g,(function(e){return"_"+e.toLowerCase()}))}function i(e){return/^\d+$/.test(e)?e:e.replace(/_[a-z]/g,(function(e){return e[1].toUpperCase()}))}n.default={toSnakeCase:function o(n){if("string"==typeof n)return a(n);if("object"===e(n)){var t={};return n instanceof Array&&(t=[]),(0,u.default)(n,(function(n,r){"object"===e(n)?t[a(r)]=o(n):t[a(r)]=n})),t}return n},toCamelCase:function o(n){if("string"==typeof n)return i(n);if("object"===e(n)){var t={};return n instanceof Array&&(t=[]),(0,u.default)(n,(function(n,r){"object"===e(n)?t[i(r)]=o(n):t[i(r)]=n})),t}return n}}},"./node_modules/@youzan/weapp-utils/lib/storage.js":function(e,o,n){o.__esModule=!0,o.default=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return{set:function(o,n,t){var r=(t=t||{}).expire||7;try{wx.setStorageSync(o,{value:n,version:e.VERSION||"",expire:Date.now()+24*r*3600*1e3})}catch(e){console.error(e)}},get:function(e){try{var o=wx.getStorageSync(e);if(o.expire>Date.now())return o.value;wx.removeStorage({key:e})}catch(e){console.error(e)}},remove:function(e){try{wx.removeStorageSync(e)}catch(e){console.error(e)}},clear:function(){try{wx.clearStorageSync()}catch(e){console.error(e)}}}}},"./node_modules/babel-runtime/core-js/object/assign.js":function(e,o,n){e.exports={default:n("./node_modules/core-js/library/fn/object/assign.js"),__esModule:!0}},"./node_modules/babel-runtime/helpers/extends.js":function(e,o,n){o.__esModule=!0;var t,r=n("./node_modules/babel-runtime/core-js/object/assign.js"),s=(t=r)&&t.__esModule?t:{default:t};o.default=s.default||function(e){for(var o=1;o<arguments.length;o++){var n=arguments[o];for(var t in n)Object.prototype.hasOwnProperty.call(n,t)&&(e[t]=n[t])}return e}},"./node_modules/core-js/library/fn/object/assign.js":function(e,o,n){n("./node_modules/core-js/library/modules/es6.object.assign.js"),e.exports=n("./node_modules/core-js/library/modules/_core.js").Object.assign},"./node_modules/core-js/library/modules/_a-function.js":function(e,o){e.exports=function(e){if("function"!=typeof e)throw TypeError(e+" is not a function!");return e}},"./node_modules/core-js/library/modules/_an-object.js":function(e,o,n){var t=n("./node_modules/core-js/library/modules/_is-object.js");e.exports=function(e){if(!t(e))throw TypeError(e+" is not an object!");return e}},"./node_modules/core-js/library/modules/_array-includes.js":function(e,o,n){var t=n("./node_modules/core-js/library/modules/_to-iobject.js"),r=n("./node_modules/core-js/library/modules/_to-length.js"),s=n("./node_modules/core-js/library/modules/_to-absolute-index.js");e.exports=function(e){return function(o,n,u){var a,i=t(o),c=r(i.length),l=s(u,c);if(e&&n!=n){for(;c>l;)if((a=i[l++])!=a)return!0}else for(;c>l;l++)if((e||l in i)&&i[l]===n)return e||l||0;return!e&&-1}}},"./node_modules/core-js/library/modules/_cof.js":function(e,o){var n={}.toString;e.exports=function(e){return n.call(e).slice(8,-1)}},"./node_modules/core-js/library/modules/_core.js":function(e,o){var n=e.exports={version:"2.6.12"};"number"==typeof __e&&(__e=n)},"./node_modules/core-js/library/modules/_ctx.js":function(e,o,n){var t=n("./node_modules/core-js/library/modules/_a-function.js");e.exports=function(e,o,n){if(t(e),void 0===o)return e;switch(n){case 1:return function(n){return e.call(o,n)};case 2:return function(n,t){return e.call(o,n,t)};case 3:return function(n,t,r){return e.call(o,n,t,r)}}return function(){return e.apply(o,arguments)}}},"./node_modules/core-js/library/modules/_defined.js":function(e,o){e.exports=function(e){if(null==e)throw TypeError("Can't call method on  "+e);return e}},"./node_modules/core-js/library/modules/_descriptors.js":function(e,o,n){e.exports=!n("./node_modules/core-js/library/modules/_fails.js")((function(){return 7!=Object.defineProperty({},"a",{get:function(){return 7}}).a}))},"./node_modules/core-js/library/modules/_dom-create.js":function(e,o,n){var t=n("./node_modules/core-js/library/modules/_is-object.js"),r=n("./node_modules/core-js/library/modules/_global.js").document,s=t(r)&&t(r.createElement);e.exports=function(e){return s?r.createElement(e):{}}},"./node_modules/core-js/library/modules/_enum-bug-keys.js":function(e,o){e.exports="constructor,hasOwnProperty,isPrototypeOf,propertyIsEnumerable,toLocaleString,toString,valueOf".split(",")},"./node_modules/core-js/library/modules/_export.js":function(e,o,n){var t=n("./node_modules/core-js/library/modules/_global.js"),r=n("./node_modules/core-js/library/modules/_core.js"),s=n("./node_modules/core-js/library/modules/_ctx.js"),u=n("./node_modules/core-js/library/modules/_hide.js"),a=n("./node_modules/core-js/library/modules/_has.js"),i=function e(o,n,i){var c,l,d,f=o&e.F,p=o&e.G,m=o&e.S,j=o&e.P,h=o&e.B,_=o&e.W,y=p?r:r[n]||(r[n]={}),b=y.prototype,g=p?t:m?t[n]:(t[n]||{}).prototype;for(c in p&&(i=n),i)(l=!f&&g&&void 0!==g[c])&&a(y,c)||(d=l?g[c]:i[c],y[c]=p&&"function"!=typeof g[c]?i[c]:h&&l?s(d,t):_&&g[c]==d?function(e){var o=function(o,n,t){if(this instanceof e){switch(arguments.length){case 0:return new e;case 1:return new e(o);case 2:return new e(o,n)}return new e(o,n,t)}return e.apply(this,arguments)};return o.prototype=e.prototype,o}(d):j&&"function"==typeof d?s(Function.call,d):d,j&&((y.virtual||(y.virtual={}))[c]=d,o&e.R&&b&&!b[c]&&u(b,c,d)))};i.F=1,i.G=2,i.S=4,i.P=8,i.B=16,i.W=32,i.U=64,i.R=128,e.exports=i},"./node_modules/core-js/library/modules/_fails.js":function(e,o){e.exports=function(e){try{return!!e()}catch(e){return!0}}},"./node_modules/core-js/library/modules/_global.js":function(e,o){var n=e.exports="undefined"!=typeof window&&window.Math==Math?window:"undefined"!=typeof self&&self.Math==Math?self:Function("return this")();"number"==typeof __g&&(__g=n)},"./node_modules/core-js/library/modules/_has.js":function(e,o){var n={}.hasOwnProperty;e.exports=function(e,o){return n.call(e,o)}},"./node_modules/core-js/library/modules/_hide.js":function(e,o,n){var t=n("./node_modules/core-js/library/modules/_object-dp.js"),r=n("./node_modules/core-js/library/modules/_property-desc.js");e.exports=n("./node_modules/core-js/library/modules/_descriptors.js")?function(e,o,n){return t.f(e,o,r(1,n))}:function(e,o,n){return e[o]=n,e}},"./node_modules/core-js/library/modules/_ie8-dom-define.js":function(e,o,n){e.exports=!n("./node_modules/core-js/library/modules/_descriptors.js")&&!n("./node_modules/core-js/library/modules/_fails.js")((function(){return 7!=Object.defineProperty(n("./node_modules/core-js/library/modules/_dom-create.js")("div"),"a",{get:function(){return 7}}).a}))},"./node_modules/core-js/library/modules/_iobject.js":function(e,o,n){var t=n("./node_modules/core-js/library/modules/_cof.js");e.exports=Object("z").propertyIsEnumerable(0)?Object:function(e){return"String"==t(e)?e.split(""):Object(e)}},"./node_modules/core-js/library/modules/_is-object.js":function(o,n){o.exports=function(o){return"object"===e(o)?null!==o:"function"==typeof o}},"./node_modules/core-js/library/modules/_library.js":function(e,o){e.exports=!0},"./node_modules/core-js/library/modules/_object-assign.js":function(e,o,n){var t=n("./node_modules/core-js/library/modules/_descriptors.js"),r=n("./node_modules/core-js/library/modules/_object-keys.js"),s=n("./node_modules/core-js/library/modules/_object-gops.js"),u=n("./node_modules/core-js/library/modules/_object-pie.js"),a=n("./node_modules/core-js/library/modules/_to-object.js"),i=n("./node_modules/core-js/library/modules/_iobject.js"),c=Object.assign;e.exports=!c||n("./node_modules/core-js/library/modules/_fails.js")((function(){var e={},o={},n=Symbol(),t="abcdefghijklmnopqrst";return e[n]=7,t.split("").forEach((function(e){o[e]=e})),7!=c({},e)[n]||Object.keys(c({},o)).join("")!=t}))?function(e,o){for(var n=a(e),c=arguments.length,l=1,d=s.f,f=u.f;c>l;)for(var p,m=i(arguments[l++]),j=d?r(m).concat(d(m)):r(m),h=j.length,_=0;h>_;)p=j[_++],t&&!f.call(m,p)||(n[p]=m[p]);return n}:c},"./node_modules/core-js/library/modules/_object-dp.js":function(e,o,n){var t=n("./node_modules/core-js/library/modules/_an-object.js"),r=n("./node_modules/core-js/library/modules/_ie8-dom-define.js"),s=n("./node_modules/core-js/library/modules/_to-primitive.js"),u=Object.defineProperty;o.f=n("./node_modules/core-js/library/modules/_descriptors.js")?Object.defineProperty:function(e,o,n){if(t(e),o=s(o,!0),t(n),r)try{return u(e,o,n)}catch(e){}if("get"in n||"set"in n)throw TypeError("Accessors not supported!");return"value"in n&&(e[o]=n.value),e}},"./node_modules/core-js/library/modules/_object-gops.js":function(e,o){o.f=Object.getOwnPropertySymbols},"./node_modules/core-js/library/modules/_object-keys-internal.js":function(e,o,n){var t=n("./node_modules/core-js/library/modules/_has.js"),r=n("./node_modules/core-js/library/modules/_to-iobject.js"),s=n("./node_modules/core-js/library/modules/_array-includes.js")(!1),u=n("./node_modules/core-js/library/modules/_shared-key.js")("IE_PROTO");e.exports=function(e,o){var n,a=r(e),i=0,c=[];for(n in a)n!=u&&t(a,n)&&c.push(n);for(;o.length>i;)t(a,n=o[i++])&&(~s(c,n)||c.push(n));return c}},"./node_modules/core-js/library/modules/_object-keys.js":function(e,o,n){var t=n("./node_modules/core-js/library/modules/_object-keys-internal.js"),r=n("./node_modules/core-js/library/modules/_enum-bug-keys.js");e.exports=Object.keys||function(e){return t(e,r)}},"./node_modules/core-js/library/modules/_object-pie.js":function(e,o){o.f={}.propertyIsEnumerable},"./node_modules/core-js/library/modules/_property-desc.js":function(e,o){e.exports=function(e,o){return{enumerable:!(1&e),configurable:!(2&e),writable:!(4&e),value:o}}},"./node_modules/core-js/library/modules/_shared-key.js":function(e,o,n){var t=n("./node_modules/core-js/library/modules/_shared.js")("keys"),r=n("./node_modules/core-js/library/modules/_uid.js");e.exports=function(e){return t[e]||(t[e]=r(e))}},"./node_modules/core-js/library/modules/_shared.js":function(e,o,n){var t=n("./node_modules/core-js/library/modules/_core.js"),r=n("./node_modules/core-js/library/modules/_global.js"),s=r["__core-js_shared__"]||(r["__core-js_shared__"]={});(e.exports=function(e,o){return s[e]||(s[e]=void 0!==o?o:{})})("versions",[]).push({version:t.version,mode:n("./node_modules/core-js/library/modules/_library.js")?"pure":"global",copyright:"© 2020 Denis Pushkarev (zloirock.ru)"})},"./node_modules/core-js/library/modules/_to-absolute-index.js":function(e,o,n){var t=n("./node_modules/core-js/library/modules/_to-integer.js"),r=Math.max,s=Math.min;e.exports=function(e,o){return(e=t(e))<0?r(e+o,0):s(e,o)}},"./node_modules/core-js/library/modules/_to-integer.js":function(e,o){var n=Math.ceil,t=Math.floor;e.exports=function(e){return isNaN(e=+e)?0:(e>0?t:n)(e)}},"./node_modules/core-js/library/modules/_to-iobject.js":function(e,o,n){var t=n("./node_modules/core-js/library/modules/_iobject.js"),r=n("./node_modules/core-js/library/modules/_defined.js");e.exports=function(e){return t(r(e))}},"./node_modules/core-js/library/modules/_to-length.js":function(e,o,n){var t=n("./node_modules/core-js/library/modules/_to-integer.js"),r=Math.min;e.exports=function(e){return e>0?r(t(e),9007199254740991):0}},"./node_modules/core-js/library/modules/_to-object.js":function(e,o,n){var t=n("./node_modules/core-js/library/modules/_defined.js");e.exports=function(e){return Object(t(e))}},"./node_modules/core-js/library/modules/_to-primitive.js":function(e,o,n){var t=n("./node_modules/core-js/library/modules/_is-object.js");e.exports=function(e,o){if(!t(e))return e;var n,r;if(o&&"function"==typeof(n=e.toString)&&!t(r=n.call(e)))return r;if("function"==typeof(n=e.valueOf)&&!t(r=n.call(e)))return r;if(!o&&"function"==typeof(n=e.toString)&&!t(r=n.call(e)))return r;throw TypeError("Can't convert object to primitive value")}},"./node_modules/core-js/library/modules/_uid.js":function(e,o){var n=0,t=Math.random();e.exports=function(e){return"Symbol(".concat(void 0===e?"":e,")_",(++n+t).toString(36))}},"./node_modules/core-js/library/modules/es6.object.assign.js":function(e,o,n){var t=n("./node_modules/core-js/library/modules/_export.js");t(t.S+t.F,"Object",{assign:n("./node_modules/core-js/library/modules/_object-assign.js")})},"./plugin/app.json":function(e,o,n){e.exports=n.p+"_/plugin/app.json"},"./plugin/behaviors/token.js":function(e,o,n){n.r(o);var t=n("./node_modules/babel-runtime/helpers/extends.js"),r=n.n(t),s=n("./plugin/shared/utils/request/index.js"),u=n("./node_modules/@youzan/weapp-utils/lib/event.js"),a=n.n(u),i=n("./plugin/utils/request/setRequestTokenParams.js"),c=n("./plugin/utils/request/token.js");o.default=Behavior({properties:{appId:String,openId:{type:String,observer:function(){this.fetchTokenAndSetData()}},shopId:Number,kdtId:Number,layout:{type:Number,value:0},sizeType:{type:Number,value:0},imageFillStyle:{type:String,value:2},showBuyButton:{type:Boolean,value:!0},buyButtonType:{type:Number,value:1},buttonText:String,extraData:{type:Object,value:{}},showCountDown:{type:Boolean,value:!0},showStockNum:{type:Boolean,value:!0},pageMargin:{type:Number,value:15},goodsMargin:{type:Number,value:10},borderRadiusType:{type:Number,value:1},textAlignType:{type:String,value:"left"},textStyleType:{type:Number,value:2},redirectType:{type:Number,value:0}},data:{loading:!0,youzanAppId:null,componentData:{}},attached:function(){this.fetchTokenAndSetData()},methods:{fetchTokenAndSetData:function(e){var o=this,n=this.data,t=n.extraData,u=n.shopId,i=n.openId,c=n.appId,l=n.kdtId;if(i&&!this.isFetching){var d=wx.getAccountInfoSync&&wx.getAccountInfoSync(),f=d&&d.miniProgram.appId?d.miniProgram.appId:c;this.isFetching=!0,this.fetchToken({pluginId:"wx9e5eba73bf23a27a",appId:f,shopId:u,openId:i,kdtId:l}).then((function(){var n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},u=n.appId,l=n.kdtId,d=n.sessionId,p=n.accessToken;s.updateToken({sessionId:d,accessToken:p}),s.updateShop({kdtId:l}),l&&c&&(t.pluginData={appId:f,openId:i},o.isFetching=!1,o.setData({kdtId:l,loading:!1,extraData:t,youzanAppId:u,componentData:r()({},o.computeComponentData())},(function(){a.a.trigger("app:token:success",n),e&&e()})))}))}},setComponentDataByKey:function(e,o){var n;this.setData(((n={})["componentData."+e]=o,n))},fetchToken:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return Object(i.default)(e),Object(c.default)()}}})},"./plugin/shared/utils/browser/system-info.js":function(e,o,n){n.r(o);var t=null;o.default=function(){return t||(t=wx.getSystemInfoSync()),t}},"./plugin/shared/utils/db.js":function(e,o,n){n.r(o);var t={},r=1;o.default={set:function(e){var o="db_"+r++;return t[o]=e,o},get:function(e){var o=t[e];return delete t[e],o}}},"./plugin/shared/utils/get-safe-app.js":function(e,o,n){n.r(o),n.d(o,"updateToken",(function(){return f})),n.d(o,"setKdtId",(function(){return p})),n.d(o,"setShopInfo",(function(){return m}));var t=n("./node_modules/babel-runtime/helpers/extends.js"),r=n.n(t),s=n("./node_modules/@youzan/weapp-utils/lib/map-keys-case.js"),u=n.n(s),a=n("./plugin/shared/utils/db.js"),i=n("./plugin/shared/utils/request/index.js"),c=function(){},l={},d={globalData:{isYouzanApp:!1,shopInfo:{isMultiStore:!1}},db:a.default,carmen:i.carmen,request:i.node,logger:{requestError:c,onError:c,getGlobal:c,appError:c},isSwitchTab:function(){return Promise.resolve(!1)},updateYouzanUserInfo:function(){},getOfflineId:function(){var e=l.shopInfo;return(void 0===e?{}:e).offlineId||0},getKdtId:function(){return l.kdtId||0},getFansType:function(){return""},getSessionId:function(){var e=l.token;return(void 0===e?{}:e).sessionId||""},getShopConfigData:function(){return new Promise((function(e){e({show_buy_btn:!0,hide_shopping_cart:!1})}))},getShopInfo:function(){return Promise.resolve({})},getImData:function(){return new Promise((function(e){e({})}))},getUserInfo:function(){},getPointsName:function(){return Promise.resolve({pointsName:"积分"})},getPoints:function(){return Object(i.node)({path:"wscump/integral/user_points.json"})}};function f(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};e=u.a.toCamelCase(e),l.token={sessionId:e.sessionId||"",accessToken:e.accessToken||""}}function p(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0;l.kdtId=e}function m(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=l.shopInfo,n=void 0===o?{}:o;l.shopInfo=r()({},n,e)}o.default=function(){return getApp?getApp():d}},"./plugin/shared/utils/request/cache.js":function(e,o,n){n.r(o),n.d(o,"readDataFromCache",(function(){return c})),n.d(o,"writeToCache",(function(){return l}));var t=n("./node_modules/@youzan/weapp-utils/lib/debounce.js"),r=n.n(t),s=n("./plugin/shared/utils/request/utils.js"),u=[],a=null,i=r()((function(){wx.setStorage({key:"request-cache",data:a})}),1500);function c(e){var o=e.url,n=e.data;return function(e){try{a||(a=wx.getStorageSync("request-cache")||{},u=Object.keys(a)||[])}catch(e){u=[],a={}}return d(a[e])}(Object(s.generateCacheKey)(o,n))}function l(e,o){var n=e.url,t=e.data,r=Object(s.generateCacheKey)(n,t);a||(u=[],a={});try{a[r]=d(o)}catch(e){return void delete a[r]}if(u.length>=20){var c=u.shift();delete a[c]}u.push(r),i()}function d(e){return e&&JSON.parse(JSON.stringify(e))}},"./plugin/shared/utils/request/index.js":function(o,n,t){t.r(n),t.d(n,"setKdtId",(function(){return k})),t.d(n,"updateShop",(function(){return w})),t.d(n,"updateToken",(function(){return I})),t.d(n,"setRequestDep",(function(){return x})),t.d(n,"node",(function(){return S})),t.d(n,"carmen",(function(){return T}));var r=t("./node_modules/babel-runtime/helpers/extends.js"),s=t.n(r),u=t("./node_modules/@youzan/weapp-utils/lib/event.js"),a=t.n(u),i=t("./node_modules/@youzan/weapp-utils/lib/extend.js"),c=t.n(i),l=t("./node_modules/@youzan/weapp-utils/lib/map-keys-case.js"),d=t.n(l),f=t("./plugin/shared/utils/url.js"),p=t("./plugin/shared/utils/request/cache.js"),m=t("./plugin/shared/utils/request/utils.js"),j={config:{},method:"GET",header:{}},h={origin:"carmen",header:{"content-type":"application/x-www-form-urlencoded"}},_={origin:"h5",header:{"content-type":"application/json"}},y={appId:"",version:"",kdtId:"",offlineId:"",accessToken:"",sessionId:"",hasShop:!1,hasToken:!1},b=[],g=[],v=[];function k(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";y.kdtId=e,y.hasKdtId=!!e;for(var o=g.pop();o;)o(),o=g.pop()}function w(e){var o=e.offlineId,n=e.kdtId;y.offlineId=o||y.offlineId||"",y.hasShop=!0,n&&k(n);for(var t=v.pop();t;)t(),t=v.pop()}function I(e){e=d.a.toCamelCase(e),y.hasToken=!0,y.tokenTime=Date.now(),y.accessToken=e.accessToken,y.sessionId=e.sessionId;for(var o=b.pop();o;)o(),o=b.pop()}function x(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};y=s()({},y,e)}function S(e){return O(e=c()({},_,e))}function T(e){if(!(e=function(e){e.api.indexOf("retail")>-1&&(e=Object.assign({},e,{query:{retail_source:"MINAPP-RETAIL-SCAN"}}));return e}(e=c()({},h,e))).api)throw new Error("Carmen 接口必须提供 api");return e.path=("/api/oauthentry/"+e.api).replace("//","/"),O(e)}function O(e){return e=c()({},j,e),new Promise((function(o,n){var t=e,r=t.success,u=t.fail,a=t.complete;e.success=function(e){try{r?r(e)&&o(e):o(e),a&&a(e)}catch(e){console.log(e)}},e.fail=function(e){u?u(e)&&n(e):n(e),a&&a(e)},q(e.config,(function(){return function(e){var o=P(e),n=e.success,t=z(o);if(e.config.cache){var r=Object(p.readDataFromCache)(o);if(o.method&&"GET"!==o.method)return console.warn("暂不支持非 GET 请求缓存"),t(!1,!0);if(e.config.forceRefreshCache||!r)return t(!0,!0);if(r&&(r.fromCache=!0),e.config.needRefresh&&r)return n(s()({},r,{cacheData:{refresh:!0,refreshPromise:t(!0,!1)}}));n(r),t(!0,!1)}else t(!1,!0)}(e)}))}))}function z(o){return function(n,t){return new Promise((function(e,n){wx.request(s()({},o,{success:e,fail:n}))})).then(function(o,n,t){return function(r){var s={code:r.code||-9999,msg:r.errMsg||r.msg||"服务器请求失败，请稍后重试",res:r.data};if(200!==r.statusCode)return a.a.trigger("request:server:fail",{requestOptions:o,response:r}),t&&o.fail(s),Promise.reject(s);r=r.data;var u="carmen"===o.origin;if(Object(m.isSuccessResponse)(r)){var i=u?r.response:r.data;"object"!==e(i)&&(console.warn("请求返回内容非对象格式，可能会导致数据丢失"),i={value:i}),n&&Object(p.writeToCache)(o,i);try{t&&o.success(i)}catch(e){a.a.trigger("request:business:fail",{requestOptions:o,response:r,error:e})}return i}return-1===(r=u?r.error_response:r).code||40010===r.code?new Promise((function(e,r){function u(){t&&o.fail(s),r()}function i(){a.a.off("auth:token:fail",u);var r=z(o=P(o._options));e(r(n,t))}if(a.a.once("auth:token:fail",u),y.hasToken&&o.requestTime<y.tokenTime)return q(o._options.config,i);y.hasToken&&(a.a.trigger("auth:login"),y.hasKdtId=!1,y.hasToken=!1,y.hasShop=!1),q(o._options.config,i)})).catch((function(e){return console.log(e)})):(a.a.trigger("request:code:fail",{requestOptions:o,response:r}),s.code=r.code,s.msg=r.msg,t&&o.fail(s),Promise.reject(s))}}(o,n,t)).catch(function(e,o,n){return function(o){var t=o.res||{},r="carmen"===e.origin?t.error_response:t;return a.a.trigger("request:api:fail",{requestOptions:e,response:r}),n&&e.fail({code:r.code||-9999,msg:r.errMsg||r.msg||"接口调用失败，请稍后重试",res:r}),Promise.reject("请求失败")}}(o,0,t))}}function q(e,o){var n=function(){if(!e.skipKdtId&&!y.hasKdtId)return g.push(o);o()},t=function(){if(!e.skipShopInfo&&!y.hasShop)return v.push(n);n()};!function(){if(!e.skipToken&&!y.hasToken)return b.push(t);t()}()}function P(e){var o=e.origin,n=e.method,t=e.query,r=void 0===t?{}:t,s=e.data,u=void 0===s?{}:s,a=e.header,i=void 0===a?{}:a,c=e.path,l=e.success,d=e.fail,p=e.config,m=p.noQuery,j=p.noStoreId;if(!o)throw new Error("所有请求必须指定 origin:",c);j||(r.store_id=y.offlineId||""),m||(r.app_id=y.appId,r.kdt_id=r.kdt_id||y.kdtId||"",r.access_token=y.accessToken||""),i["Extra-Data"]=JSON.stringify({is_weapp:1,sid:y.sessionId,version:y.version});var h=Object(f.default)({origin:o,pathname:c,query:r});return{origin:o,_options:e,requestTime:Date.now(),url:h,data:u,header:i,method:(n||"GET").toUpperCase(),success:l,fail:d}}},"./plugin/shared/utils/request/utils.js":function(e,o,n){n.r(o),n.d(o,"isSuccessResponse",(function(){return s})),n.d(o,"generateCacheKey",(function(){return u}));var t=n("./node_modules/@youzan/weapp-utils/lib/args.js"),r=n.n(t);function s(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=0===e.code,n=void 0!==e.response&&!e.error_response;return n||o}function u(e){var o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=r.a.add(e,o);return n.replace(/^http(s)?:\/\/[^/]*\//,"storage://").replace(/access_token=([^&]*)/,"").replace(/app_id=([^&]*)/,"")}},"./plugin/shared/utils/url.js":function(e,o,n){n.r(o),n.d(o,"toHttps",(function(){return c}));var t=n("./node_modules/@youzan/weapp-utils/lib/args.js"),r=n.n(t),s=n("./node_modules/@youzan/weapp-utils/lib/extend.js"),u=n.n(s),a={cashier:"https://cashier.youzan.com",uic:"https://uic.youzan.com",carmen:"https://open.youzan.com",h5:"https://h5.youzan.com",trade:"https://trade.youzan.com",qiniu:"https://img.yzcdn.cn",money:"https://money.youzan.com"},i={origin:"carmen",pathname:"",query:{}};var c=function(e){return function(e){return/^http:\/\//.test(e)}(e)&&(e=e.replace("http://","https://")),e};o.default=function(e){var o=((e=u()({},i,e)).pathname||"").startsWith("/"),n=a[e.origin]+(o?"":"/")+e.pathname;return r.a.add(n,e.query)}},"./plugin/utils/request/setRequestTokenParams.js":function(e,o,n){n.r(o);var t=n("./node_modules/@youzan/captain-weapp/dist/packages/utils/storage.js");o.default=function(e){if(e&&e.appId){var o=e.shopId,n=e.appId,r=e.openId,s=e.kdtId,u=e.pluginId;t.default.set("app:token:params",{appId:n,openId:r,shopId:o,kdtId:s,pluginId:u})}}},"./plugin/utils/request/token.js":function(e,o,n){n.r(o),n.d(o,"default",(function(){return d}));var t=n("./node_modules/babel-runtime/helpers/extends.js"),r=n.n(t),s=n("./node_modules/@youzan/captain-weapp/dist/packages/utils/request/token.js"),u=n("./node_modules/@youzan/captain-weapp/dist/packages/utils/storage.js"),a=n("./node_modules/@youzan/weapp-utils/lib/event.js"),i=n.n(a),c=n("./plugin/shared/utils/request/index.js"),l=n("./plugin/shared/utils/get-safe-app.js");function d(e){var o=u.default.get("app:token:params");return o||Promise.reject(),Object(s.default)({path:"wscuser/wx/getPluginAuthSessionKey.json",method:"post",data:o},e).then((function(e){return function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};Object(c.updateToken)({accessToken:e.accessToken,session_id:e.sessionId}),Object(c.updateShop)({kdtId:e.kdtId}),Object(c.setKdtId)(e.kdtId),Object(l.updateToken)({accessToken:e.accessToken,sessionId:e.sessionId}),Object(l.setShopInfo)({kdtId:e.kdtId}),Object(l.setKdtId)(e.kdtId)}(e),e})).catch((function(e){e.code;return Promise.reject(r()({},e,{msg:e.msg||"登录出错，请稍后重试"}))}))}i.a.on("auth:login",(function(){return d(!0)}))}}; 
 			}); 
		define("index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports={}; 
 			}); 
		define("webpack-require.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("@babel/runtime/helpers/typeof"),r={};module.exports=function(t,n){function o(e){if(r[e])return r[e].exports;var t=r[e]={i:e,l:!1,exports:{}};return n[e].call(t.exports,t,t.exports,o),t.l=!0,t.exports}return o.m=n,o.c=r,o.d=function(e,r,t){o.o(e,r)||Object.defineProperty(e,r,{enumerable:!0,get:t})},o.r=function(e){"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},o.t=function(r,t){if(1&t&&(r=o(r)),8&t)return r;if(4&t&&"object"===e(r)&&r&&r.__esModule)return r;var n=Object.create(null);if(o.r(n),Object.defineProperty(n,"default",{enumerable:!0,value:r}),2&t&&"string"!=typeof r)for(var u in r)o.d(n,u,function(e){return r[e]}.bind(null,u));return n},o.n=function(e){var r=e&&e.__esModule?function(){return e.default}:function(){return e};return o.d(r,"a",r),r},o.o=function(e,r){return Object.prototype.hasOwnProperty.call(e,r)},o.p="",o(o.s=t)}; 
 			}); 
		global.__wxAppCurrentFile__ = 'plugin-private://wx9e5eba73bf23a27a/components/video-detail/index.js';global.__wxRouteBegin = true; 	define("components/video-detail/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";require("././../../webpack-require")("./plugin/components/video-detail/index.js",Object.assign(require("././../../commons.js").modules,{"./plugin/components/video-detail/index.js":function(e,i,t){t.r(i);var o=t("./node_modules/babel-runtime/helpers/extends.js"),n=t.n(o),d=t("./plugin/shared/utils/browser/system-info.js"),a=t("./plugin/behaviors/token.js");Component({behaviors:[a.default],properties:{images:Array,video:Object},data:{authorityInited:!1,goods:{},width:0,height:0,previewIndex:1,_previewIndex:0,_videoLoaded:!1,isVideoFullscreen:!1},attached:function(){this.init()},methods:{computeComponentData:function(){return this.setData({authorityInited:!0}),{}},init:function(){var e=this.data.images,i=void 0===e?[]:e;this.setData(n()({},this.getLayoutSize(i)))},getLayoutSize:function(e){var i=Object(d.default)().windowWidth,t=0;e.forEach((function(e){var i=e.height,o=void 0===i?0:i,n=e.width,d=void 0===n?1:n;t=Math.min(1.5,Math.max(t,Math.max(.56,+o/+d)))}));var o=Math.ceil(i*t);return{width:i,height:o,picHeight:o}},handleSwiperImageTap:function(){var e=this.data.images||[],i=this.data._previewIndex||0;wx.previewImage({current:e[i].url,urls:e.map((function(e){return e.url}))})},handleSwiperChange:function(e){this.data._previewIndex=e.detail.current,this.setData({previewIndex:this._previewIndex+1})},handlePosterClicked:function(){var e=this;this.goodsVideo||(this.goodsVideo=wx.createVideoContext("goods-video-id",this)),this.setData({showVideo:!0},(function(){e.goodsVideo.exitFullScreen(),e.goodsVideo.play()}))},clearVideoTimer:function(e){var i=this;clearTimeout(this.videoControllTimer),e&&(this.videoControllTimer=setTimeout((function(){i.setData({"mainVideo.showCloseVideoBtn":!1})}),5e3))},handleVideoPlay:function(){this._videoLoaded||(this._videoLoaded=!0),this.data.isVideoFullscreen||this.setData({showCloseVideoBtn:!1})},handleVideoPause:function(){this._videoLoaded&&this.setData({showCloseVideoBtn:!0})},handleVideoEnded:function(){this._videoLoaded=!1,this.setData({showVideo:!1,showCloseVideoBtn:!1})},handleVideoTap:function(){},handleVideoClose:function(){var e=this.goodsVideo;e&&(e.seek(0),e.pause(),this.handleVideoEnded())},handleFullscreenChange:function(e){var i=e.detail.fullScreen;this.setData({isVideoFullscreen:i,showCloseVideoBtn:i})}}})}})); 
 			}); 	require("components/video-detail/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx9e5eba73bf23a27a/components/video-showcase/index.js';global.__wxRouteBegin = true; 	define("components/video-showcase/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";require("././../../webpack-require")("./plugin/components/video-showcase/index.js",Object.assign(require("././../../commons.js").modules,{"./plugin/components/video-showcase/index.js":function(e,t,n){n.r(t);var i=n("./plugin/behaviors/token.js");Component({behaviors:[i.default],properties:{componentData:Object},methods:{computeComponentData:function(){return this.data.componentData},handlePlay:function(e){var t=e.detail;this.triggerEvent("play",t)},handlePause:function(e){var t=e.detail;this.triggerEvent("pause",t)},handleEnded:function(e){var t=e.detail;this.triggerEvent("ended",t)},handleUpdateTime:function(e){var t=e.detail;this.triggerEvent("timeupdate",t)}}})}})); 
 			}); 	require("components/video-showcase/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx9e5eba73bf23a27a/components/video-simple/index.js';global.__wxRouteBegin = true; 	define("components/video-simple/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";require("././../../webpack-require")("./plugin/components/video-simple/index.js",Object.assign(require("././../../commons.js").modules,{"./plugin/components/video-simple/api.js":function(t,e,i){i.r(e),i.d(e,"getPluginAuthority",(function(){return o}));var n=i("./plugin/shared/utils/request/index.js");function o(t){return Object(n.node)({path:"/wscshop/video/pluginAuthority.json",data:t})}},"./plugin/components/video-simple/index.js":function(t,e,i){i.r(e);var n=i("./plugin/shared/utils/browser/system-info.js"),o=i("./node_modules/@youzan/weapp-utils/lib/map-keys-case.js"),a=i.n(o),s=i("./plugin/behaviors/token.js"),r=i("./plugin/components/video-simple/api.js");Component({behaviors:[s.default],properties:{customId:String,customClass:String,src:String,customStyle:String,objectFit:String,controls:Boolean,showCenterPlayBtn:Boolean,enableProgressGesture:Boolean,loop:Boolean},data:{showVideo:!1,showFail:!1,permissionImg:"https://b.yzcdn.cn/public_files/2019/04/03/ce1dedf3762a1f8042c51bc7d7de17c4.png"},attached:function(){var t=this;Object(r.getPluginAuthority)().then((function(e){var i=a.a.toCamelCase(e),n=i.isInBlackList;i.hasPluginAuthority&&!n?t.initVideo():t.setVideoDisabled()})).catch((function(){t.setVideoDisabled()}))},methods:{computeComponentData:function(){return{}},initVideo:function(){var t=Math.random().toString(36).substr(2,9),e=this.properties.customId;this.setData({showVideo:!0,height:9*Object(n.default)().windowWidth/16,id:t}),this.videoContext=wx.createVideoContext(e,this),this.triggerEvent("getcontext",this.videoContext)},setVideoDisabled:function(){this.setData({showFail:!0})},handlePlay:function(t){var e=t.detail;this.triggerEvent("play",e)},handlePause:function(t){var e=t.detail;this.triggerEvent("pause",e)},handleEnded:function(t){var e=t.detail;this.triggerEvent("ended",e)},handleUpdateTime:function(t){var e=t.detail;this.triggerEvent("timeupdate",e)},handleCatchTap:function(t){var e=t.detail;this.triggerEvent("catchtap",e)},handleFullScreenChange:function(t){var e=t.detail;this.triggerEvent("fullscreenchange",e)},handleLoadedMetaData:function(t){var e=t.detail;this.triggerEvent("loadedmetadata",e)},pause:function(){this.videoContext.pause()},play:function(){this.videoContext.play()}}})}})); 
 			}); 	require("components/video-simple/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx9e5eba73bf23a27a/components/video/index.js';global.__wxRouteBegin = true; 	define("components/video/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";require("././../../webpack-require")("./plugin/components/video/index.js",Object.assign(require("././../../commons.js").modules,{"./plugin/components/video/index.js":function(e,t,i){i.r(t);var r=i("./plugin/behaviors/token.js");Component({behaviors:[r.default],properties:{appId:String,openId:String,shopId:Number,kdtId:Number,videoKdtId:Number,multiSize:Boolean,videoId:{type:String},coverUrl:{type:String},sourceFrom:{type:Number},surfacePlot:{type:Number},customUrl:{type:String},progressBar:{type:Number},autoPlay:{type:Number},videoChamfer:{type:Number},pagePadding:{type:Number},uuid:{type:String},updateState:{type:Boolean,observer:"observerDate"},muted:{type:Boolean,value:!0}},data:{compUpdateState:!1},methods:{observerDate:function(){var e=this;this.fetchTokenAndSetData((function(){e.setData({compUpdateState:e.data.updateState})}))},computeComponentData:function(){var e=this.data,t=e.coverUrl,i=void 0===t?"":t,r=e.sourceFrom,o=void 0===r?2:r,a=e.surfacePlot,d=void 0===a?1:a,n=e.customUrl,u=e.videoId,s=e.videoKdtId,v=e.progressBar,p=void 0===v?2:v,l=e.autoPlay,m=void 0===l?2:l,c=e.videoChamfer,g=void 0===c?1:c,h=e.pagePadding;return{customUrl:n,surfacePlot:d,sourceFrom:o,progressBar:p,autoPlay:m,videoChamfer:g,pagePadding:void 0===h?0:h,multiSize:e.multiSize,uuid:e.uuid,video:{video_id:u,video_kdt_id:s,cover_url:i},surfacePlotImage:i}},handlePlay:function(e){var t=e.detail;this.triggerEvent("play",t)},handlePause:function(e){var t=e.detail;this.triggerEvent("pause",t)},handleEnded:function(e){var t=e.detail;this.triggerEvent("ended",t)},handleUpdateTime:function(e){var t=e.detail;this.triggerEvent("timeupdate",t)},handleVideoContext:function(e){var t=e.detail;this.triggerEvent("videoContext",t)},handleMuted:function(e){var t=e.detail;this.triggerEvent("muted",t)}}})}})); 
 			}); 	require("components/video/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx9e5eba73bf23a27a/shared/components/showcase/captain-components/video/index.js';global.__wxRouteBegin = true; 	define("shared/components/showcase/captain-components/video/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";require("././../../../../../webpack-require")("./plugin/shared/components/showcase/captain-components/video/index.js",Object.assign(require("././../../../../../commons.js").modules,{"./plugin/shared/components/showcase/captain-components/video/index.js":function(t,e,i){i.r(e);var a=i("./plugin/shared/utils/browser/system-info.js");Component({type:"video",properties:{src:String,poster:String,hideVideo:Boolean,sourceFrom:Number,videoWidth:Number,videoHeight:Number,progressBar:Number,autoPlay:Number,videoChamfer:Number,pagePadding:Number,multiSize:Boolean,uuid:String,objectFit:{type:String,value:"contain"},updateState:{type:Boolean,observer:"observerDate"},muted:{type:Boolean,value:!0}},data:{width:0,height:0,hornPositionRight:0,hidePoster:!1,showVideo:!1,mutedStatus:!0,playStatus:!1,videoId:"",isMutedClick:!0,isPlayClick:!0,videoContext:""},ready:function(){this.init()},methods:{observerDate:function(){var t=this,e=this.properties.muted;this.setData({hidePoster:!1,showVideo:!1,mutedStatus:e,playStatus:!1,isMutedClick:!0,isPlayClick:!0},(function(){t.init()}))},init:function(){var t=this.properties,e=t.sourceFrom,i=t.videoHeight,o=t.videoWidth,s=t.pagePadding,n=t.multiSize,d=t.uuid,r=t.poster,u=t.muted;this.setData({mutedStatus:u});var h=d||"video-id",l=wx.createVideoContext(h,this);this.handleVideoContext(l);var c=0,p=8+s,v=Object(a.default)().windowWidth-2*s;if(!n&&1===e||2===e)c=9*v/16,this.setData({width:v,height:c,hidePoster:!r,videoContext:l,hornPositionRight:p});else{var g=o/i;c=g>=.6&&g<1?4*v/3:g>=.4&&g<.6?16*v/9:g>1&&g<=1.5?3*v/4:9*v/16,this.setData({width:v,height:c,hidePoster:!r,videoContext:l,hornPositionRight:p,objectFit:"cover"})}},handleBindFull:function(t){1===this.properties.sourceFrom&&(t.detail.fullScreen&&"horizontal"===t.detail.direction?this.setData({objectFit:"contain"}):this.setData({objectFit:"cover"}))},handlePosterClick:function(){var t=this;this.data.isPlayClick&&this.setData({isPlayClick:!1},(function(){setTimeout((function(){t.setData({hidePoster:!0,isPlayClick:!0},(function(){t.play()}))}),200)}))},handleMutedClick:function(){var t=this;this.data.isMutedClick&&this.setData({isMutedClick:!1},(function(){var e=!t.data.mutedStatus;t.setData({mutedStatus:e,isMutedClick:!0},(function(){t.triggerEvent("muted",{mutedStatus:e}),t.isMutedClick=!0}))}))},handlePlayControl:function(){this.data.playStatus?this.pause():this.play()},handleVideoPlay:function(t){this.changePlayStatus(!0),this.properties.hidePoster||this.setData({hidePoster:!0}),this.triggerEvent("play",t)},handleVideoPause:function(t){this.changePlayStatus(!1),this.triggerEvent("pause",t)},handleVideoEnded:function(t){2===this.properties.autoPlay&&this.changePlayStatus(!1),this.triggerEvent("ended",t)},handleUpdateTime:function(t){this.triggerEvent("timeupdate",t)},changePlayStatus:function(t){this.setData({playStatus:t})},handleVideoContext:function(t){var e={uuid:this.properties.uuid,videoContext:t};this.triggerEvent("videoContext",e)},pause:function(){this.data.videoContext&&this.data.videoContext.pause&&this.data.videoContext.pause()},play:function(){this.data.videoContext&&this.data.videoContext.play&&this.data.videoContext.play()}}})}})); 
 			}); 	require("shared/components/showcase/captain-components/video/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx9e5eba73bf23a27a/shared/components/showcase/video-authority/index.js';global.__wxRouteBegin = true; 	define("shared/components/showcase/video-authority/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";require("././../../../../webpack-require")("./plugin/shared/components/showcase/video-authority/index.js",Object.assign(require("././../../../../commons.js").modules,{"./plugin/shared/components/showcase/behaviors/component-behavior.js":function(e,t,i){i.r(t);var a=i("./plugin/shared/components/showcase/behaviors/page-lifetimes-behavior.js");t.default=Behavior({behaviors:[a.default],properties:{componentData:{type:Object,value:{}},kdtId:Number,buyerId:Number,appId:String,offlineId:Number,pageRandomNumber:String,extraData:{type:Object,value:{}},isPlugin:Boolean}})},"./plugin/shared/components/showcase/behaviors/page-lifetimes-behavior.js":function(e,t,i){i.r(t);var a=i("./node_modules/@youzan/weapp-utils/lib/event.js"),o=i.n(a),n=function(){};t.default=Behavior({properties:{pageLifetimes:{type:Array,value:[]}},attached:function(){var e=this;this.data.pageLifetimes.forEach((function(t){o.a.on(t,e[t]||n,e)}))},detached:function(){var e=this;this.data.pageLifetimes.forEach((function(t){o.a.off(t,e[t]||n,e)}))}})},"./plugin/shared/components/showcase/video-authority/api.js":function(e,t,i){i.r(t),i.d(t,"getPlayInfo",(function(){return o})),i.d(t,"countPlay",(function(){return d})),i.d(t,"getPluginAuthority",(function(){return n}));var a=i("./plugin/shared/utils/request/index.js");function o(e){return Object(a.node)({path:"/wscshop/video/playinfo.json",data:e})}function n(e){return Object(a.node)({path:"/wscshop/video/pluginAuthority.json",data:e})}function d(e){return Object(a.node)({path:e})}},"./plugin/shared/components/showcase/video-authority/index.js":function(e,t,i){i.r(t);var a=i("./node_modules/@youzan/weapp-utils/lib/event.js"),o=i.n(a),n=i("./node_modules/@youzan/weapp-utils/lib/map-keys-case.js"),d=i.n(n),s=i("./plugin/shared/components/showcase/behaviors/component-behavior.js"),r=i("./plugin/shared/components/showcase/video-authority/api.js");Component({behaviors:[s.default],properties:{videoKdtId:Number,updateState:{type:Boolean,observer:"observerDate"},muted:{type:Boolean,value:!0}},data:{inited:!1,paid:!1,src:"",poster:"",countUrl:"",videoHeight:0,videoWidth:0,progressBar:2,autoPlay:2,videoChamfer:1,pagePadding:0,sourceFrom:1,multiSize:!1,uuid:"",isUpdate:!1,videoUpdateState:!1,hasPermission:!0,permissionImg:"https://b.yzcdn.cn/public_files/2019/04/03/ce1dedf3762a1f8042c51bc7d7de17c4.png"},attached:function(){this.pluginAuthority()},methods:{observerDate:function(){var e=this;this.setData({isUpdate:!0},(function(){e.pluginAuthority()}))},pluginAuthority:function(){var e=this,t=this.data.componentData;Object(r.getPluginAuthority)().then((function(i){var a=d.a.toCamelCase(i),o=a.isInBlackList;a.hasPluginAuthority&&!o?e.initVideo(t):e.setVideoDisabled()})).catch((function(){e.setVideoDisabled()}))},initVideo:function(e){var t=this,i=e.video,a=void 0===i?{}:i,o=e.sourceFrom,n=void 0===o?1:o,d=e.customUrl,s=void 0===d?"":d,u=e.surfacePlot,h=void 0===u?1:u,c=e.surfacePlotImage,p=void 0===c?"":c,v=e.progressBar,l=void 0===v?2:v,g=e.autoPlay,f=void 0===g?2:g,m=e.videoChamfer,b=void 0===m?1:m,y=e.pagePadding,j=void 0===y?0:y,_=e.multiSize,P=e.uuid,w=a.cover_url,D=void 0===w?"":w,I=a.video_id,O=void 0===I?0:I,S=a.video_kdt_id,U={inited:!0,progressBar:l,autoPlay:f,videoChamfer:b,pagePadding:j,sourceFrom:n,multiSize:_,uuid:P},E={};1===n?Object(r.getPlayInfo)({videoId:O,kdt_id:S||this.data.kdtId,v_kdt_id:this.data.videoKdtId}).then((function(e){if(e){var i=e.video_url,a=void 0===i?"":i,o=e.count_played_url,n=void 0===o?"":o,d=e.tencent_video_d_t_o,s=void 0===d?{}:d,r=s.cover_width,u=void 0===r?0:r,c=s.cover_height;E={src:a,countUrl:n,poster:2===h?p:D,videoHeight:void 0===c?0:c,videoWidth:u},t.handleSetData(Object.assign({},U,E))}})):(E={src:s,poster:p,inited:!0,videoHeight:0,videoWidth:0},this.handleSetData(Object.assign({},U,E))),this.initEvents()},handleSetData:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.setData(t,(function(){e.data.isUpdate&&e.setData({isUpdate:!1,videoUpdateState:e.data.updateState})}))},initEvents:function(){var e=this;o.a.on("pauseOtherVideo",(function(t){e!==t&&e.selectComponent(".capVideo").pause()}))},handlePlay:function(e){var t=e.detail;o.a.trigger("pauseOtherVideo",this),!this.data.paid&&this.data.countUrl&&(this.data.paid=!0,Object(r.countPlay)(this.data.countUrl||"")),this.triggerEvent("play",t)},handlePause:function(e){var t=e.detail;this.triggerEvent("pause",t)},handleEnded:function(e){var t=e.detail;this.triggerEvent("ended",t)},handleUpdateTime:function(e){var t=e.detail;this.triggerEvent("timeupdate",t)},handleVideoContext:function(e){var t=e.detail;this.triggerEvent("videoContext",t)},handleMuted:function(e){var t=e.detail;this.triggerEvent("muted",t)},setVideoDisabled:function(){this.setData({poster:this.data.permissionImg,hideVideo:!0,src:"placeholder.mp4",inited:!0})}}})}})); 
 			}); 	require("shared/components/showcase/video-authority/index.js");
 	
			;global.publishDomainComponents({"plugin://wx9e5eba73bf23a27a/video":"plugin-private://wx9e5eba73bf23a27a/components/video/index","plugin://wx9e5eba73bf23a27a/video-simple":"plugin-private://wx9e5eba73bf23a27a/components/video-simple/index","plugin://wx9e5eba73bf23a27a/video-detail":"plugin-private://wx9e5eba73bf23a27a/components/video-detail/index","plugin://wx9e5eba73bf23a27a/video-showcase":"plugin-private://wx9e5eba73bf23a27a/components/video-showcase/index",});
				module.exports = function() {
		return require('index.js')
	}
			});
	requirePlugin("plugin://wx9e5eba73bf23a27a");
/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx43=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx43:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx43 || [];
function gz$gwx43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_1)return __WXML_GLOBAL__.ops_cached.$gwx43_1
__WXML_GLOBAL__.ops_cached.$gwx43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'appId']])
Z([3,'handleEnded'])
Z([3,'handlePause'])
Z([3,'handlePlay'])
Z([3,'handleUpdateTime'])
Z([[7],[3,'coverUrl']])
Z([[7],[3,'customUrl']])
Z([[7],[3,'kdtId']])
Z([3,'true'])
Z([3,'oDpvq0LNzwhMGfiNRbq-NthY5oUo'])
Z([[7],[3,'pagePadding']])
Z([[7],[3,'progressBar']])
Z([[7],[3,'sourceFrom']])
Z([3,'width:100%'])
Z([[7],[3,'videoChamfer']])
Z([[7],[3,'videoId']])
Z([[7],[3,'videoKdtId']])
})(__WXML_GLOBAL__.ops_cached.$gwx43_1);return __WXML_GLOBAL__.ops_cached.$gwx43_1
}
function gz$gwx43_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_2)return __WXML_GLOBAL__.ops_cached.$gwx43_2
__WXML_GLOBAL__.ops_cached.$gwx43_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'kdtId']])
Z([[7],[3,'appId']])
Z([3,'handleVideoEnded'])
Z([3,'handlegetcontext'])
Z([3,'handleLoadedMetaData'])
Z([3,'handleTimeUpdate'])
Z([1,false])
Z([3,'video'])
Z(z[7])
Z([a,[3,'height:100%;'],[[7],[3,'videoStyle']]])
Z(z[6])
Z(z[0])
Z([1,true])
Z([[7],[3,'objectFit']])
Z([3,'oDpvq0LNzwhMGfiNRbq-NthY5oUo'])
Z(z[0])
Z(z[6])
Z([[7],[3,'src']])
})(__WXML_GLOBAL__.ops_cached.$gwx43_2);return __WXML_GLOBAL__.ops_cached.$gwx43_2
}
function gz$gwx43_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_3)return __WXML_GLOBAL__.ops_cached.$gwx43_3
__WXML_GLOBAL__.ops_cached.$gwx43_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'appId']])
Z([[6],[[7],[3,'compatibleOpt']],[3,'autoPlay']])
Z([3,'handleEnded'])
Z([3,'handleMuted'])
Z([3,'handlePause'])
Z([3,'handlePlay'])
Z([3,'handleTimeupdate'])
Z([3,'handleVideoContext'])
Z([a,[3,'plugin-video + '],[[6],[[7],[3,'opt']],[3,'uuid']]])
Z([[7],[3,'coverUrl']])
Z([[6],[[7],[3,'opt']],[3,'customUrl']])
Z([[7],[3,'kdtId']])
Z([[7],[3,'multiSize']])
Z([[6],[[7],[3,'compatibleOpt']],[3,'muted']])
Z([3,'oDpvq0LNzwhMGfiNRbq-NthY5oUo'])
Z([[6],[[7],[3,'compatibleOpt']],[3,'pagePadding']])
Z([[6],[[7],[3,'compatibleOpt']],[3,'progressBar']])
Z([[6],[[7],[3,'opt']],[3,'sourceFrom']])
Z([3,'width: 100%'])
Z([[6],[[7],[3,'opt']],[3,'surfacePlot']])
Z([[7],[3,'updateState']])
Z(z[8][2])
Z([3,'opt.video'])
Z([[6],[[7],[3,'compatibleOpt']],[3,'videoChamfer']])
Z([[6],[[6],[[7],[3,'opt']],[3,'video']],[3,'video_id']])
Z([[2,'||'],[[6],[[6],[[7],[3,'opt']],[3,'video']],[3,'video_kdt_id']],[[7],[3,'rootKdtId']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_3);return __WXML_GLOBAL__.ops_cached.$gwx43_3
}
function gz$gwx43_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_4)return __WXML_GLOBAL__.ops_cached.$gwx43_4
__WXML_GLOBAL__.ops_cached.$gwx43_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx43_4);return __WXML_GLOBAL__.ops_cached.$gwx43_4
}
__WXML_GLOBAL__.ops_set.$gwx43=z;
__WXML_GLOBAL__.ops_init.$gwx43=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./packages/async-video/components/showcase-video/index.wxml','./packages/async-video/components/video-simple/index.wxml','./packages/async-video/components/video/index.wxml','./packages/async-video/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_1()
var oB=_mz(z,'a',['appId',0,'bindended',1,'bindpause',1,'bindplay',2,'bindtimeupdate',3,'coverUrl',4,'customUrl',5,'kdtId',6,'multiSize',7,'openId',8,'pagePadding',9,'progressBar',10,'sourceFrom',11,'style',12,'videoChamfer',13,'videoId',14,'videoKdtId',15],[],e,s,gg)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx43_2()
var oD=_v()
_(r,oD)
if(_oz(z,0,e,s,gg)){oD.wxVkey=1
var fE=_mz(z,'a',['appId',1,'bind:ended',1,'bind:getcontext',2,'bind:loadedmetadata',3,'bind:timeupdate',4,'controls',5,'customClass',6,'customId',7,'customStyle',8,'enableProgressGesture',9,'kdtId',10,'loop',11,'objectFit',12,'openId',13,'shopId',14,'showCenterPlayBtn',15,'src',16],[],e,s,gg)
_(oD,fE)
}
oD.wxXCkey=1
oD.wxXCkey=3
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx43_3()
var hG=_mz(z,'a',['appId',0,'autoPlay',1,'bind:ended',1,'bind:handleMuted',2,'bind:pause',3,'bind:play',4,'bind:timeupdate',5,'bind:videoContext',6,'class',7,'coverUrl',8,'customUrl',9,'kdtId',10,'multiSize',11,'muted',12,'openId',13,'pagePadding',14,'progressBar',15,'sourceFrom',16,'style',17,'surfacePlot',18,'updateState',19,'uuid',20,'vIf',21,'videoChamfer',22,'videoId',23,'videoKdtId',24],[],e,s,gg)
_(r,hG)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx43_4()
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
	__wxAppCode__['packages/async-video/components/showcase-video/index.json'] = {"component":true,"usingComponents":{"_":"../../../../components/_/index","a":"plugin://wx9e5eba73bf23a27a/video"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-video/components/showcase-video/index.wxml'] = [$gwx43, './packages/async-video/components/showcase-video/index.wxml'];else __wxAppCode__['packages/async-video/components/showcase-video/index.wxml'] = $gwx43( './packages/async-video/components/showcase-video/index.wxml' );
		__wxAppCode__['packages/async-video/components/video-simple/index.json'] = {"component":true,"usingComponents":{"_":"../../../../components/_/index","a":"plugin://wx9e5eba73bf23a27a/video-simple"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-video/components/video-simple/index.wxml'] = [$gwx43, './packages/async-video/components/video-simple/index.wxml'];else __wxAppCode__['packages/async-video/components/video-simple/index.wxml'] = $gwx43( './packages/async-video/components/video-simple/index.wxml' );
		__wxAppCode__['packages/async-video/components/video/index.json'] = {"component":true,"usingComponents":{"_":"../../../../components/_/index","a":"plugin://wx9e5eba73bf23a27a/video"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-video/components/video/index.wxml'] = [$gwx43, './packages/async-video/components/video/index.wxml'];else __wxAppCode__['packages/async-video/components/video/index.wxml'] = $gwx43( './packages/async-video/components/video/index.wxml' );
		__wxAppCode__['packages/async-video/index.json'] = {"usingComponents":{"_":"../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-video/index.wxml'] = [$gwx43, './packages/async-video/index.wxml'];else __wxAppCode__['packages/async-video/index.wxml'] = $gwx43( './packages/async-video/index.wxml' );
	
	__wxRoute = 'packages/async-video/components/showcase-video/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-video/components/showcase-video/index.js';	define("packages/async-video/components/showcase-video/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("V/rm",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"V/rm":function(e,r,t){t.r(r);var d=t("rqVN");Object(d.b)({properties:{appId:{type:String,value:""},kdtId:{type:String,value:""},sourceFrom:{type:Number},videoId:{type:Number},videoKdtId:{type:Number},customUrl:{type:String,value:""},coverUrl:{type:String,value:""},progressBar:{type:Number},videoChamfer:{type:Number},pagePadding:{type:Number}},data:{},methods:{handlePlay(e){this.triggerEvent("play",e.detail)},handlePause(e){this.triggerEvent("pause",e.detail)},handleEnded(e){this.triggerEvent("ended",e.detail)},handleUpdateTime(e){this.triggerEvent("timeupdate",e.detail)}}})}})); 
 			}); 	require("packages/async-video/components/showcase-video/index.js");
 		__wxRoute = 'packages/async-video/components/video-simple/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-video/components/video-simple/index.js';	define("packages/async-video/components/video-simple/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("3yLK",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"3yLK":function(e,t,r){r.r(t);var i=r("rqVN");Object(i.b)({properties:{appId:{type:String,value:""},kdtId:{type:String,value:""},objectFit:{type:String},src:{type:String},videoStyle:{type:String}},data:{},methods:{handleVideoEnded(e){this.triggerEvent("ended",e.detail)},handleLoadedMetaData(e){this.triggerEvent("loadedmetadata",e.detail)},handlegetcontext(e){this.triggerEvent("getcontext",e.detail)},handleTimeUpdate(e){this.triggerEvent("timeupdate",e.detail)}}})}})); 
 			}); 	require("packages/async-video/components/video-simple/index.js");
 		__wxRoute = 'packages/async-video/components/video/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-video/components/video/index.js';	define("packages/async-video/components/video/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("1EKQ",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"1EKQ":function(e,t,i){i.r(t);var r=i("rqVN");Object(r.b)({properties:{opt:{type:Object,value:{}},coverUrl:{type:String,value:""},appId:{type:String,value:""},kdtId:{type:String,value:""},rootKdtId:{type:String,value:""},compatibleOpt:{type:Object,value:{}},updateState:{type:String,value:""},multiSize:{type:String,value:""}},data:{},methods:{handlePlay(e){this.triggerEvent("play",e.detail)},handleVideoContext(e){this.triggerEvent("videoContext",e.detail)},handlePause(e){this.triggerEvent("pause",e.detail)},handleEnded(e){this.triggerEvent("ended",e.detail)},handleTimeupdate(e){this.triggerEvent("timeupdate",e.detail)},handleMuted(e){this.triggerEvent("muted",e.detail)}}})}})); 
 			}); 	require("packages/async-video/components/video/index.js");
 		__wxRoute = 'packages/async-video/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/async-video/index.js';	define("packages/async-video/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("bwUp",{bwUp:function(r,e){Page({})}}); 
 			}); 	require("packages/async-video/index.js");
 	