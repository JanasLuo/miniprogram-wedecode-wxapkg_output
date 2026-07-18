	var __wxAppConsole__ = console;definePlugin("plugin://wx3acdde82f7cf0e6e", function(define, require, module, exports, global, wx, App, Page, Component, Behavior, getApp, getCurrentPages, console, requireMiniProgram, WXWebAssembly) {            var __vd_version_info__=__vd_version_info__||{};            if (typeof console === 'undefined') {console=__wxAppConsole__; };			
			/*v0.5vv_20200413_syb_scopedata*/global.__wcc_version__='v0.5vv_20200413_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx_wx3acdde82f7cf0e6e=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx_wx3acdde82f7cf0e6e:"+m)}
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
if(o.constructor===String||o.constructor===Boolean||o.constructor===Number) return o;
if(o.constructor===Object){
var copy={};
for(var k in o)
if(o.hasOwnProperty(k))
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
if(r&&o.constructor===Function){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_wx3acdde82f7cf0e6e || [];
function gz$gwx_wx3acdde82f7cf0e6e_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx3acdde82f7cf0e6e_1)return __WXML_GLOBAL__.ops_cached.$gwx_wx3acdde82f7cf0e6e_1
__WXML_GLOBAL__.ops_cached.$gwx_wx3acdde82f7cf0e6e_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx3acdde82f7cf0e6e_1);return __WXML_GLOBAL__.ops_cached.$gwx_wx3acdde82f7cf0e6e_1
}
function gz$gwx_wx3acdde82f7cf0e6e_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx3acdde82f7cf0e6e_2)return __WXML_GLOBAL__.ops_cached.$gwx_wx3acdde82f7cf0e6e_2
__WXML_GLOBAL__.ops_cached.$gwx_wx3acdde82f7cf0e6e_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx3acdde82f7cf0e6e_2);return __WXML_GLOBAL__.ops_cached.$gwx_wx3acdde82f7cf0e6e_2
}
__WXML_GLOBAL__.ops_set.$gwx_wx3acdde82f7cf0e6e=z;
__WXML_GLOBAL__.ops_init.$gwx_wx3acdde82f7cf0e6e=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./components/captcha.wxml','./pages/hello-page.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_wx3acdde82f7cf0e6e_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx_wx3acdde82f7cf0e6e_2()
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

				global.__wxAppCode__['plugin-private://wx3acdde82f7cf0e6e/components/captcha.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx3acdde82f7cf0e6e/components/captcha.wxml'] = [$gwx_wx3acdde82f7cf0e6e, './components/captcha.wxml' ];else global.__wxAppCode__['plugin-private://wx3acdde82f7cf0e6e/components/captcha.wxml'] = $gwx_wx3acdde82f7cf0e6e( './components/captcha.wxml' );
		global.__wxAppCode__['plugin-private://wx3acdde82f7cf0e6e/package-lock.json'] = {"name":"plugin","version":"1.0.0","lockfileVersion":1,"requires":true,"dependencies":{"@tencent/aegis-core":{"version":"1.34.8","resolved":"https://mirrors.tencent.com/npm/@tencent/aegis-core/-/@tencent/aegis-core-1.34.8.tgz","integrity":"sha512-nj9sN8ak0BKclEnI/EFRrPgRP13+gmMnETwoIdZlSUDC5x9a4Ot+UlpU+vA+6nDPr33SJcLCq+3nFw1tcYGQYw\x3d\x3d"},"@tencent/aegis-mp-sdk":{"version":"1.34.8","resolved":"https://mirrors.tencent.com/npm/@tencent/aegis-mp-sdk/-/@tencent/aegis-mp-sdk-1.34.8.tgz","integrity":"sha512-fBX+cNM8k39AWiRaFRxfQme2U2oKxOd1Nu7+5VndN7ARKJqcF09o9YuvUeFbHvDZRym76+V7qwRRZzN9ZH/kFQ\x3d\x3d","requires":{"@tencent/aegis-core":"^1.34.8"}}},"__warning__":"无效的 page.json [\"name\"]、page.json [\"version\"]、page.json [\"lockfileVersion\"]、page.json [\"requires\"]、page.json [\"dependencies\"]"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx3acdde82f7cf0e6e/package-lock.wxml'] = [$gwx_wx3acdde82f7cf0e6e, './package-lock.wxml' ];else global.__wxAppCode__['plugin-private://wx3acdde82f7cf0e6e/package-lock.wxml'] = $gwx_wx3acdde82f7cf0e6e( './package-lock.wxml' );
		global.__wxAppCode__['plugin-private://wx3acdde82f7cf0e6e/package.json'] = {"name":"plugin","version":"1.0.0","description":"","main":"index.js","scripts":{"test":"echo \"Error: no test specified\" \x26\x26 exit 1"},"keywords":[],"author":"","license":"ISC","dependencies":{"@tencent/aegis-mp-sdk":"^1.34.8"},"__warning__":"无效的 page.json [\"name\"]、page.json [\"version\"]、page.json [\"description\"]、page.json [\"main\"]、page.json [\"scripts\"]、page.json [\"keywords\"]、page.json [\"author\"]、page.json [\"license\"]、page.json [\"dependencies\"]"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx3acdde82f7cf0e6e/package.wxml'] = [$gwx_wx3acdde82f7cf0e6e, './package.wxml' ];else global.__wxAppCode__['plugin-private://wx3acdde82f7cf0e6e/package.wxml'] = $gwx_wx3acdde82f7cf0e6e( './package.wxml' );
		global.__wxAppCode__['plugin-private://wx3acdde82f7cf0e6e/pages/hello-page.json'] = {};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx3acdde82f7cf0e6e/pages/hello-page.wxml'] = [$gwx_wx3acdde82f7cf0e6e, './pages/hello-page.wxml' ];else global.__wxAppCode__['plugin-private://wx3acdde82f7cf0e6e/pages/hello-page.wxml'] = $gwx_wx3acdde82f7cf0e6e( './pages/hello-page.wxml' );
		global.__wxAppCode__['plugin-private://wx3acdde82f7cf0e6e/plugin.json'] = {"publicComponents":{"captcha":"components/captcha"},"pages":{"hello-page":"pages/hello-page"},"main":"index.js"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx3acdde82f7cf0e6e/plugin.wxml'] = [$gwx_wx3acdde82f7cf0e6e, './plugin.wxml' ];else global.__wxAppCode__['plugin-private://wx3acdde82f7cf0e6e/plugin.wxml'] = $gwx_wx3acdde82f7cf0e6e( './plugin.wxml' );
	
				define("@babel/runtime/helpers/arrayLikeToArray.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _arrayLikeToArray(r,a){(null==a||a>r.length)&&(a=r.length);for(var e=0,n=new Array(a);e<a;e++)n[e]=r[e];return n}module.exports=_arrayLikeToArray; 
 			}); 
		define("@babel/runtime/helpers/arrayWithHoles.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _arrayWithHoles(r){if(Array.isArray(r))return r}module.exports=_arrayWithHoles; 
 			}); 
		define("@babel/runtime/helpers/classCallCheck.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _classCallCheck(a,l){if(!(a instanceof l))throw new TypeError("Cannot call a class as a function")}module.exports=_classCallCheck; 
 			}); 
		define("@babel/runtime/helpers/createClass.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _defineProperties(e,r){for(var t=0;t<r.length;t++){var n=r[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}function _createClass(e,r,t){return r&&_defineProperties(e.prototype,r),t&&_defineProperties(e,t),e}module.exports=_createClass; 
 			}); 
		define("@babel/runtime/helpers/interopRequireDefault.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _interopRequireDefault(e){return e&&e.__esModule?e:{default:e}}module.exports=_interopRequireDefault; 
 			}); 
		define("@babel/runtime/helpers/interopRequireWildcard.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var _typeof=require("./typeof");function _getRequireWildcardCache(){if("function"!=typeof WeakMap)return null;var e=new WeakMap;return _getRequireWildcardCache=function(){return e},e}function _interopRequireWildcard(e){if(e&&e.__esModule)return e;if(null===e||"object"!==_typeof(e)&&"function"!=typeof e)return{default:e};var r=_getRequireWildcardCache();if(r&&r.has(e))return r.get(e);var t={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if(Object.prototype.hasOwnProperty.call(e,i)){var o=n?Object.getOwnPropertyDescriptor(e,i):null;o&&(o.get||o.set)?Object.defineProperty(t,i,o):t[i]=e[i]}return t.default=e,r&&r.set(e,t),t}module.exports=_interopRequireWildcard; 
 			}); 
		define("@babel/runtime/helpers/iterableToArrayLimit.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _iterableToArrayLimit(r,t){if("undefined"!=typeof Symbol&&Symbol.iterator in Object(r)){var e=[],i=!0,o=!1,l=void 0;try{for(var n,a=r[Symbol.iterator]();!(i=(n=a.next()).done)&&(e.push(n.value),!t||e.length!==t);i=!0);}catch(r){o=!0,l=r}finally{try{i||null==a.return||a.return()}finally{if(o)throw l}}return e}}module.exports=_iterableToArrayLimit; 
 			}); 
		define("@babel/runtime/helpers/nonIterableRest.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _nonIterableRest(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}module.exports=_nonIterableRest; 
 			}); 
		define("@babel/runtime/helpers/slicedToArray.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var arrayWithHoles=require("./arrayWithHoles"),iterableToArrayLimit=require("./iterableToArrayLimit"),unsupportedIterableToArray=require("./unsupportedIterableToArray"),nonIterableRest=require("./nonIterableRest");function _slicedToArray(r,e){return arrayWithHoles(r)||iterableToArrayLimit(r,e)||unsupportedIterableToArray(r,e)||nonIterableRest()}module.exports=_slicedToArray; 
 			}); 
		define("@babel/runtime/helpers/typeof.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _typeof(o){return"function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?module.exports=_typeof=function(o){return typeof o}:module.exports=_typeof=function(o){return o&&"function"==typeof Symbol&&o.constructor===Symbol&&o!==Symbol.prototype?"symbol":typeof o},_typeof(o)}module.exports=_typeof; 
 			}); 
		define("@babel/runtime/helpers/unsupportedIterableToArray.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var arrayLikeToArray=require("./arrayLikeToArray");function _unsupportedIterableToArray(r,e){if(r){if("string"==typeof r)return arrayLikeToArray(r,e);var t=Object.prototype.toString.call(r).slice(8,-1);return"Object"===t&&r.constructor&&(t=r.constructor.name),"Map"===t||"Set"===t?Array.from(r):"Arguments"===t||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?arrayLikeToArray(r,e):void 0}}module.exports=_unsupportedIterableToArray; 
 			}); 
		define("common/event-motion.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../@babel/runtime/helpers/classCallCheck"),t=require("../@babel/runtime/helpers/createClass"),r=function(){function r(t){e(this,r),this.startPos=t}return t(r,[{key:"move",value:function(e){return[e[0]-this.startPos[0],e[1]-this.startPos[1]]}}]),r}();exports.default=r; 
 			}); 
		define("common/languge-chooser.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../@babel/runtime/helpers/classCallCheck"),t=require("../@babel/runtime/helpers/createClass"),r=function(){function r(t,a){e(this,r),this.keys=t,this.content=a,this.curLanguagePack={}}return t(r,[{key:"init",value:function(e){var t=e.toLowerCase().replace(/_/g,"-"),r=this.langExist(t);r||(r="en");for(var a=this.content[r],n=0;n<this.keys.length;n++)this.curLanguagePack[this.keys[n]]=a[n];"ar"!==r&&"he"!==r&&"iw"!==r||(this.rightToLeft=!0),this.currentLanguage=r}},{key:"langExist",value:function(e){var t=e;return/-/.test(e)&&(t=e.split("-")[0]),this.content[e]?e:!!this.content[t]&&t}},{key:"getWord",value:function(e){var t=this.curLanguagePack[e];return Array.isArray(t)?t[Math.floor(Math.random()*t.length)]:t}}]),r}();exports.default=r; 
 			}); 
		define("common/showHideBehaviors.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var s=Behavior({data:{showModalClass:"",showPopup:"",showLoading:"",showLoadingCover:"",showloadingError:"",showVerifySuccess:"",showVerifyError:"",hiddenBgClass:"hidden-bg",showTeamSloganClass:"",tip:""},methods:{showOverlay:function(){this.setData({showModalClass:"show-modal"})},hideOverlay:function(){this.setData({showModalClass:""})},showPopup:function(){this.setData({showPopup:"show-popup"})},hidePopup:function(){this.setData({showPopup:""})},showLoading:function(){this.setData({showLoading:"show-loading"})},hideLoading:function(){this.setData({showLoading:""})},hideBgByOpacity:function(){this.setData({hiddenBgClass:"hidden-bg"})},showBgWithOpacity:function(){this.setData({hiddenBgClass:""})},showTeamSlogan:function(){this.setData({showTeamSloganClass:""})},hideTeamSlogan:function(){this.setData({showTeamSloganClass:"hidden"})},showTip:function(s){this.setData({tip:s,showTeamSloganClass:"hidden"})},hideTip:function(){this.setData({tip:"",showTeamSloganClass:""})},changeCoverStatus:function(s){var o={showLoadingCover:"",showloadingError:"",showVerifySuccess:"",showVerifyError:""},a={loading:"showLoadingCover",error:"showloadingError",success:"showVerifySuccess",verifyError:"showVerifyError"}[s];a&&(o[a]="show-block"),this.setData(o)}}});exports.default=s; 
 			}); 
		define("components/language-pack.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.keys=exports.all=void 0;exports.keys=["c1","c2","c3","c4","c5","c6","c7","c8","c9","c10","c11","c12","c13","c14","c15","c16","c17","c18","c19","c20","puzzle1","puzzle2","puzzle3","puzzle4","puzzle5","puzzle6","puzzle7","puzzle8","puzzle9","puzzle10","c21","c22","c23"];var e=["点击开始验证","安全验证","验证成功，精准无敌了！","问题反馈","换一张图片","验证","请点击重新加载","网络超时，请重试","验证错误，请重新验证","验证码","返回","正在验证...","当前网络较差，请点击刷新按钮重试","图片加载失败，请点击刷新","正在验证","验证成功，精准无敌了！","刷新","关闭","反馈","刷新过多，请点击重试","请向右拖动滑块完成拼图","验证错误，请重试","拖动滑块到最右边","请再次拖动滑块到最右边","请拖动滑块到最右边","拖动下方滑块完成拼图","请控制拼图块对齐缺口","这题有点难呢，已为您更换题目",["拼图块半路丢了，再试一次吧","再试一次，拼得比上次更准些","网络恍惚了一下，再试一次吧"],"图片加载失败，请点击刷新","验证成功","刷新过多","网络恍惚了一下(+)，再试一次吧"],a=["לחצו בכדי לאמת","אימות אבטחה","האימות עבר בהצלחה","משוב","רענן","לאמת","לחצו בכדי לטעון מחדש","שגיאת זמן. אנא נסו שוב","טעות באימות. אנא נסו שוב","קוד אימות","חזרה","מאמת","רשת לא יציבה. לחצו על רענן בכדי לנסות שוב","הטעינה נכשלה. לחצו על התמונה בכדי לטעון מחדש","מאמת",["+s בוזבז. ניצחת את הבזק!","+s בוזבז. מושלם!","האימות עבר בהצלחה"],"רענן","סגור","משוב","מרענן לעתים קרובות מידי. לחצו בכדי לנסות שוב","גררו את מחוון לימין בכדי להשלים את הפאזל","טעות באימות. אנא נסו שוב","גררו את המחוון למשבצת בימין הקיצון","גררו זאת עוד פעם","גררו את המחוון למשבצת בימין הקיצון","גררו את המחוון למטה בכדי להשלים את הפאזל","הכניסו את החתיכה ישר את המשבצת","זה נראה טיפה קשה. נסו את זה במקום",["התיכה הלכה לאיבוד. נסו שוב","נסו שוב וודאו שזה מתאים יותר במדויק","רשת לא יציבה. נסו שוב"],"הטעינה נכשלה. לחצו על התמונה בכדי לרענן","האימות עבר בהצלחה","מרענן לעתים קרובות מידי","רשת לא יציבה. (+)נסו שוב"],i=["Ketuk untuk memverifikasi","Verifikasi Keamanan","Verifikasi berhasil","Masukan","Refresh","Verifikasi","Ketuk untuk memuat ulang","Waktu habis. Coba lagi.","Error verifikasi. Coba lagi.","Kode Verifikasi","Kembali","Memverifikasi...","Jaringan tidak stabil. Ketuk Refresh.","Gagal memuat. Ketuk gambar untuk merefresh.","Memverifikasi",["+s dihabiskan. Flash pun Anda kalahkan!","+s dihabiskan. Sempurna!","Verifikasi berhasil"],"Refresh","Tutup","Masukan","Terlalu sering merefresh. Ketuk untuk mencoba lagi.","Geser slider ke kanan untuk menyelesaikan puzzle.","Verifikasi gagal. Coba lagi.","Geser slider ke slot paling kanan","Geser sekali lagi","Geser slider ke slot paling kanan","Geser slider di bawah untuk menyelesaikan puzzle","Letakkan potongan puzzle ke dalam slot","Sepertinya agak sulit. Coba yang ini.",["Potongannya tidak sesuai. Coba lagi.","Coba lagi, pastikan lebih pas","Jaringan tidak stabil. Coba lagi."],"Gagal memuat. Ketuk gambar untuk merefresh.","Verifikasi berhasil","Terlalu sering merefresh.","Jaringan tidak stabil(+). Coba lagi."],r={"zh-cn":e,zh:e,"zh-hk":["點擊開始驗證","安全驗證","驗證成功，百分百精準！","問題意見反映","換一張圖片","驗證","請點擊重新加載","網絡逾時，請重試","驗證錯誤，請重新驗證","驗證碼","返回","正在驗證⋯","目前網絡較差，請點擊刷新按鈕重試","無法加載圖片，請點擊刷新","正在驗證","驗證成功，百分百精準！","刷新","關閉","意見反映","刷新次數過多，請點擊重試","請向右拖動滑塊完成拼圖","驗證錯誤，請重試","拖動滑塊到最右邊","請再次拖動滑塊到最右邊","請拖動滑塊到最右邊","拖動下方滑塊完成拼圖","請控制拼圖塊對齊缺口","這題有點難，已為你更換題目",["拼圖塊半路掉下了，再試一次吧","再試一次，要拼得比上次更準","網絡停頓了一下，再試一次吧"],"無法加載圖片，請點擊刷新","驗證成功","刷新次數過多","網絡停頓了一下(+)，再試一次吧"],"zh-tw":["點擊開始驗證","安全驗證","驗證成功，精準無敵了！","問題反映意見","換一張圖片","驗證","請點擊重新載入","網路逾時，請重試","驗證錯誤，請重新驗證","驗證碼","返回","正在驗證...","目前網路不穩，請點擊重新整理按鈕重試","圖片載入失敗，請點擊重新整理","正在驗證","驗證成功，精準無敵了！","重新整理","關閉","反映意見","重新整理次數過多，請點擊重試","請向右拖曳滑塊完成拼圖","驗證錯誤，請重試","將滑塊拖曳到最右邊","請再次將滑塊拖曳到最右邊","請將滑塊拖曳到最右邊","拖曳下方滑塊完成拼圖","請控制拼圖片對齊缺口","這題有點難，已為你更換題目",["拼圖片遺失了，請再試一次","再試一次，拼得比上次更準些","網路中斷了一下，再試一次吧"],"圖片載入失敗，請點擊重新整理","驗證成功","嘗試次數過多","網路中斷了一下(+)，再試一次吧"],en:["Tap to verify","Security Verification","Verification is successful","Feedback","Refresh","Verify","Tap to reload","Timeout. Try again.","Verification error. Try again.","Verification Code","Back","Verifying...","Unstable network. Tap Refresh to retry.","Loading failed. Tap the image to refresh.","Verifying","Verification is successful","Refresh","Close","Feedback","Refreshing too often. Tap to retry.","Drag the slider to the right to fix the puzzle.","Verification error. Try again.","Drag the slider to the rightmost slot","Drag it once more","Drag the slider to the rightmost slot","Drag the slider below to fit the puzzle piece","Put the piece right into the slot","That one seems a bit tough. Try this one.",["The piece got lost. Try again.","Try again and make it fit in more precisely","Unstable network. Try again."],"Loading failed. Tap the image to refresh.","Verification is successful","Refreshing too often","Unstable network(+). Try again."],"en-o":["Click here to verify","Security Verification","Verification success","Feedback","Refresh","Verify","Click to refresh","Network timed out. Please try again","Verification failed. Please try again","Captcha","Back","Verify...","Network is poor. Please try again later","Fail to load image, click to refresh","Verifying","Success! Great precision.","Refresh","Close","Help","Click to reopen captcha","Slide to complete the jigsaw","Verification failed. Please try again","Drag this arrow to the far right","Drag this arrow to the far right again","Please drag this arrow to the far right","Drag to complete the jigsaw","Please piece together the jigsaw","Try agian with refreshed image",["Something went wrong, please try again","Bad network connection, please try again","Our mistake, sorry to ask you try again"],"Fail to load image, click to refresh","Verification is successful","Refreshing too often","Our mistake(+), sorry to ask you try again"],ar:["انقر للتحقق","التحقق من الحماية","نجاح التحقق","تعقيب","تحديث","تحقق","انقر لإعادة اتحميل","انتهت المهلة. حاول مجددا","خلل في التحقق. أعد المحاولة","كود التحقق","عودة","جاري التحقق...","شبكة مضطربة. انقر على تحديث لإعادة المحاولة","فشل التحميل. انقر على الصورة للتحديث","جاري التحقق",["+ثا مضت. هزمت الفلاش!","+ثا مضت. رائع!","نجاح التحقق"],"تحديث","إغلاق","تعقيب","كثرة التحديث. انقر لإعادة المحاولة","اسحب المنزلقة لليمين لإتمام اللغز","خلل في التحقق. أعد المحاولة","اسحب المنزلقة إلى الفتحة في أقصى اليمين","اسحبها مرة أخرى","اسحب المنزلقة إلى الفتحة في أقصى اليمين","اسحب المنزلقة أسفله لإتمام اللغز","ضع القطعة مباشرة في الفتحة","هذه تبدو صعبة قليلا جرّب هذه",["لقد ضاعت هذه القطعة. حاول مجددا","أعد المحاولة و اجعلها تتناسب بشكل أدق","شبكة مضطربة. أعد المحاولة"],"فشل التحميل. انقر على الصورة للتحديث","نجاح التحقق","كثرة التحديث","شبكة مضطربة.(+) أعد المحاولة"],my:["အတည္ျပဳရန္ႏွိပ္ပါ","လံုၿခံဳေရးအတည္ျပဳျခင္း","အတည္ျပဳမႈ ေအာင္ျမင္ပါသည္","တုံ႔ျပန္ခ်က္","ျပန္ဖြင့္ရန္","အတည္ျပဳရန္","ျပန္ဖြင့္ရန္ႏွိပ္ပါ","ထပ္မံႀကိဳးစားပါ","အမွားအယြင္းရွိသျဖင့္ ထပ္မံႀကိဳးစားပါ","အတည္ျပဳရန္ Code","ေနာက္သို႔","အတည္ျပဳေနသည္...","ကြန္ရက္မတည္ၿငိမ္ပါ၊ ျပန္ဖြင့္ရန္ကို ႏွိပ္ပါ","ေဒတာရယူမႈ မေအာင္ျမင္ပါ။ ျပန္ဖြင့္ရန္ပံုကိုႏွိပ္ပါ","အတည္ျပဳေနသည္",["+s သံုးစြဲၿပီး။ သင္ Flash ကို အႏိုင္ယူလိုက္ပါၿပီ!","+s သံုးစြဲၿပီး။ ၿပီးျပည့္စံုပါတယ္!","အတည္ျပဳမႈ ေအာင္ျမင္ပါသည္"],"ျပန္ဖြင့္ရန္","ပိတ္ရန္","တုံ႔ျပန္ခ်က္","မၾကာခနျပန္ဖြင့္ေနရသည္။ ထပ္မံႀကိဳးစားရန္ႏွိပ္ပါ","ပေဟဠိျပည့္စံုေစရန္ စလိုက္ဒါကို ညာဘက္သို႔ဆြဲပါ","အမွားအယြင္းရွိသျဖင့္ ထပ္မံႀကိဳးစားပါ","စလိုက္ဒါကို ညာဘက္အစြန္ဆံုးကြက္သို႔ ဆြဲပါ","ေနာက္တစ္ႀကိမ္ထပ္ဆြဲပါ","စလိုက္ဒါကို ညာဘက္အစြန္ဆံုးကြက္သို႔ ဆြဲပါ","ပေဟဠိျပည့္စံုေစရန္ စလိုက္ဒါကို ေအာက္သုိ႔ဆြဲပါ","အကြက္တြင္းသို႔ မွန္ကန္ေအာင္ ထည့္သြင္းပါ","ထိုတစ္ခုက ခက္ခဲႏိုင္သျဖင့္ ဤတစ္ခုကို ႀကိဳးစားၾကည့္ပါ",["ထည့္ရမည့္အပိုင္းေပ်ာက္သြားသည္။ ထပ္မံႀကိဳးစားပါ","ထပ္မံႀကိဳးစားပါ၊ ေနရာပိုမိုတိက်ပါေစ","ကြန္ရက္မတည္ၿငိမ္ပါ၊ ထပ္မံႀကိဳးစားပါ"],"ေဒတာရယူမႈ မေအာင္ျမင္ပါ။ ျပန္ဖြင့္ရန္ပံုကိုႏွိပ္ပါ","အတည္ျပဳမႈ ေအာင္ျမင္ပါသည္","မၾကာခနျပန္ဖြင့္ေနရသည္။","ကြန္ရက္မတည္ၿငိမ္ပါ၊ ထပ္မံႀကိဳးစားပါ(+)"],fr:["Touchez pour vérifier","Vérification de sécurité","La vérification est réussie","Commentaire","Actualiser","Vérifier","Touchez pour recharger","Session expirée. Réessayez.","Erreur de vérification. Réessayez.","Code de vérification","Retour","Vérification...","Réseau instable. Touchez Actualiser pour réessayer.","Chargement échoué. Touchez l'image pour actualiser.","Vérification",["+s. Vous avez battu Lucky Luke !","+s. Parfait !","La vérification est réussie"],"Actualiser","Fermer","Commentaire","Trop actualisé. Touchez pour réessayer.","Glissez le curseur vers la droite pour terminer le puzzle.","Erreur de vérification. Réessayez.","Glissez le curseur le plus à droite possible","Glissez-la encore une fois","Glissez le curseur le plus à droite possible","Glissez le curseur ci-dessous pour terminer le puzzle","Emboîtez la pièce au bon endroit","Celui-ci était un peu dur. Essayez celui-là.",["La pièce a disparu. Réessayez.","Réessayez de mieux l'emboîter","Réseau instable. Réessayez."],"Chargement échoué. Touchez l'image pour actualiser.","La vérification est réussie","Trop actualisé","Réseau instable(+). Réessayez."],de:["Tippen zum Bestätigen","Sicherheitsbestätigung","Verifizierung erfolgreich","Feedback","Aktualisieren","Verifizieren","Tippen zum Neuladen","Zeitüberschreitung. Bitte nochmal versuchen.","Fehler bei Verifizierung. Bitte nochmal versuchen.","Verifzierung","Zurück","Wird verifziert …","Netzwerk instabil. Zum Wiederholen „Aktualisieren“.","Ladefehler. Zum Aktualisieren Bild antippen.","Wird verifiziert",["+s verbraucht. Schneller als der Blitz!","+s verbraucht. Perfekt!","Verifizierung erfolgreich"],"Aktualisieren","Schließen","Feedback","Zu oft aktualisiert. Tippen zum Wiederholen.","Um das Puzzle abzuschließen, Schieber nach rechts ziehen.","Fehler bei Verifizierung. Bitte nochmal versuchen.","Schieber in die Position ganz rechts ziehen","Noch einmal ziehen","Schieber in die Position ganz rechts ziehen","Zum Abschließen des Puzzles den Schieber unten bewegen","Das Stück rechts ins Fach stecken","Das scheint zu schwer zu sein. Versuchen Sie es hiermit.",["Das Stück ist verlorengegangen. Bitte nochmal versuchen.","Versuchen Sie es nochmal, so dass es genauer passt.","Netzwerk instabil. Bitte nochmal versuchen."],"Ladefehler. Zum Aktualisieren Bild antippen.","Verifizierung erfolgreich","Zu oft aktualisiert","Netzwerk instabil(+). Bitte nochmal versuchen."],he:a,iw:a,hi:["सत्यापित करने के लिए टैप करें","सुरक्षा सत्यापन","सत्यापन सफल","फीडबैक","रीफ्रेश करें","सत्यापित करें","रीलोड करें","टाइमआउट। पुनः प्रयास करें","सत्यापन त्रुटि। पुनः प्रयास करें","सत्यापन कोड","पीछे","सत्यापन जारी...","अस्थाई नेटवर्क। रीफ्रेश टैप कर दुबारा कोशिश करें","लोड नहीं ओ पाया। चित्र पर टैप कर रीफ्रेश करें","सत्यापित हो रहा है",["+s खर्च हुआ। आपने फ्लैश को हरा दिया!","+s खर्च हुआ। बहुत अच्छा!","सत्यापन सफल हुआ"],"रीफ्रेश करें","बंद करें","सुझाव","अक्सर रीफ्रेश हो रहा है। टैप कर दुबारा कोशिश करें।","पहेली पूरा करने के लिए स्लाइडर दाएं खींचें","सत्यापन त्रुटि। पुनः कोशिश करें","सबसे दाएं वाले खाने में स्लाईडर खींचें","इसे एक बार फिर से खींचे","सबसे दाएं खाने में स्लाइडर खींच के ले जाएं","पहेली पूरा करने के लिए स्लाइडर नीचे खींचें","इस टुकड़े को दाएं के खाने में रखें","यह थोड़ा कठिन है। इसे आजमाएं",["यह टुकड़ा खो गया है। पुनः प्रयास करें","दुबारा कोशिश करें और इसे बेहतर तरीके से मिलाएं","अस्थाई नेटवर्क। पुनः प्रयास करें"],"लोड नहीं हो पाया। रीफ्रेश करने के लिए टैप करें","सत्यापन सफल","अक्सर रीफ्रेश हो रहा है।","अस्थाई नेटवर्क। पुनः प्रयास करें(+)"],id:i,in:i,it:["Tocca per verificare","Verifica di sicurezza","Verifica completata","Opinioni","Aggiorna","Verifica","Tocca per ricaricare","Scaduto, riprova.","Errore di verifica, riprova","Codice di verifica","Indietro","Verifica in corso","Rete instabile. Tocca Aggiorna per riprovare.","Caricamento fallito. Tocca immagine per aggiornare.","Verifica in corso",["+s spesi. Hai battuto il Flash!","+s spesi. Perfetto!","Verifica completata"],"Aggiorna","Chiudi","Opinioni","Aggiornam. troppo frequente, tocca per riprovare.","Trascina dispos. scorrim. a destra per completare il puzzle.","Errore di verifica, riprova.","Trascina dispos. di scorrimento verso lo slot più a destra","Trascinalo un'altra volta","Trascina dispos. di scorrimento verso lo slot più a destra","Trascina dispos. scorrim. in basso per completare il puzzle","Inserisci il pezzo nello slot","Quello sembra difficile, prova con questo.",["Il pezzo si è perso, riprova.","Riprova e fallo entrare meglio","Rete instabile, riprova."],"Caricamento non riuscito, tocca l'immagine per aggiornare.","Verifica completata","Troppo frequente","Rete instabile(+), riprova."],ja:["タップして認証してください","セキュリティ認証","認証が正常に完了","フィードバック","更新","認証","タップして再度読み込んでください","タイムアウトしました，もう一度お試しください","認証エラー，もう一度お試しください","認証コード","戻る","認証中…","接続が不安定です，更新をタップしてください","読み込み失敗，画像をタップして更新してください","認証中",["+s秒で完成。電光石火の速さ！","+s秒で完成。完璧！","認証が正常に完了"],"更新","閉じる","フィードバック","更新頻度が高すぎます，タップして再試行してください","スライダーを右にドラッグしてパズルを完成させます","認証エラー，もう一度お試しください","スライダーを右端のスロットにドラッグしてください","もう一度ドラッグしてください","スライダーを右端のスロットにドラッグしてください","スライダーをドラッグしてパズルを完成させてください","ピースをスロットにはめてください","少し難しいようですね，こちらをお試しください",["ピースが失われました，もう一度お試しください","もう一度お試しになり，もっと正確にはめてください","接続が不安定です，もう一度お試しください"],"読み込み失敗，画像をタップして更新してください","認証が正常に完了","更新頻度が高すぎます","接続が不安定です(+)，もう一度お試しください"],ko:["탭해서 인증","보안 인증","인증 성공","피드백","새로고침","인증","탭해서 리로드","시간 초과. 다시 시도하세요. ","인증 오류. 다시 시도하세요. ","인증 코드","뒤로가기","인증 중...","네트워크가 불안정합니다. 새로고침을 탭해서 재시도. ","로딩에 실패했습니다. 이미지를 탭해서 새로고침. ","인증 중",["+s을/를 썼습니다. Flash에게 이기셨어요!","+s을/를 썼습니다. 완벽합니다!","인증 성공"],"새로고침","닫기","피드백","새로고침이 너무 잦습니다. 탭해서 재시도. ","슬라이더를 우측으로 드래그해서 퍼즐을 완료하세요","인증 오류. 다시 시도하세요. ","슬라이더를 우측 끝 슬롯으로 드래그하세요","한 번 더 드래그하세요","슬라이더를 우측 끝 슬롯으로 드래그하세요","아래 슬라이더를 드래그해서 퍼즐을 완료하세요","조각을 슬롯에 정확히 넣으세요","그건 좀 어려워 보이네요. 이걸 해 보세요. ",["조각이 없어졌습니다. 다시 시도하세요. ","다시 시도해서 정확히 맞춰 보세요","네트워크가 불안정합니다. 다시 시도하세요. "],"로딩에 실패했습니다. 이미지를 탭해서 새로고침. ","인증 성공","새로고침이 너무 잦습니다","네트워크가 불안정합니다(+). 다시 시도하세요. "],lo:["ແຕະເພື່ອຢືນຢັນ","ການຢືນຢັນຄວາມປອດໄພ","ການຢືນຢັນໄດ້ສຳເລັດແລ້ວ","ຂໍ້ສະເໜີແນະ","ຟື້ນຟູຄືນ","ຢືນຢັນ","ແຕະເພື່ອໂຫຼດ","ໝົດເວລາ. ກະລຸນາລອງໃໝ່ອີກຄັ້ງ","ການຢືນຢັນບໍ່ຖືກຕ້ອງ. ກະລຸນາລອງໃໝ່ອີກຄັ້ງ","ການຢືນຢັນລະຫັດຜ່ານ","ກັບຄືນ","ກຳລັງຢືນຢັນ...","ເຄືອຂ່າຍບໍ່ຖືກຕ້ອງ. ແທັບໃສ່ຟື້ນຟູຄືນເພື່ອລອງໃໝ່ອີກຄັ້ງ","ການດາວໂຫຼດຫຼົ້ມເຫຼວ. ແຕະໃສ່ຮູບພາບເພື່ອຟື້ນຟູຄືນໃໝ່","ກຳລັງຢືນຢັນ",["+ໃຊ້ຈ່າຍຮຽບຮ້ອຍແລ້ວ. ທ່ານຊະນະແຟລຊ!","+ໃຊ້ຈ່າຍຮຽບຮ້ອຍແລ້ວ. ສົມບູນແບບ!","ການຢືນຢັນໄດ້ສຳເລັດແລ້ວ"],"ຟື້ນຟູຄືນ","ປິດ","ຂໍ້ສະເໜີແນະ","ຟື້ນຟູຄືນເລື້ອຍໆ. ແທັບໃສ່ລອງໃໝ່ອີກຄັ້ງ","ລາກແຖບເລື່ອນໄປທາງຂວາເພື່ອສຳເລັດການປິດ","ການຢືນຢັນບໍ່ຖືກຕ້ອງ. ກະລຸນາລອງໃໝ່ອີກຄັ້ງ","ລາກແຖບເລື່ອນໄປຍັງຊ່ອງຂວາສຸດ","ລາກໄປອີກຄັ້ງໜຶ່ງ","ລາກແຖບເລື່ອນໄປຍັງຊ່ອງຂວາສຸດ","ລາກແຖບເລື່ອນໄປທາງຂວາເພື່ອສຳເລັດການປິດ","ວາງຊິ້ນສ່ວນໄວ້ໃນຊ່ອງວ່າງ","ສິ່ງນັ້ນເບິ່ງຄືວ່າບິດຍາກ. ກະລຸນາລອງອັນໃໝ່",["ຊິ້ນສ່ວນຫາຍໄປ. ກະລຸນາລອງໃໝ່ອີກຄັ້ງ","ກະລຸນາລອງໃໝ່ອີກຄັ້ງ ແລະເຮັດໃຫ້ມັນກັບເຂົ້າຫາກັນຢ່າງຖືກຕ້ອງ","ເຄືອນຂ່າຍບໍ່ຖືກຕ້ອງ. ກະລຸນາລອງໃໝ່ອີກຄັ້ງ"],"ການດາວໂຫຼດຫຼົ້ມເຫຼວ. ແຕະໃສ່ຮູບພາບເພື່ອຟື້ນຟູຄືນໃໝ່","ການຢືນຢັນໄດ້ສຳເລັດແລ້ວ","ຟື້ນຟູຄືນເລື້ອຍໆ","ເຄືອນຂ່າຍບໍ່ຖືກຕ້ອງ(+). ກະລຸນາລອງໃໝ່ອີກຄັ້ງ"],ms:["Ketik untuk sahkan","Pengesahan Keselamatan","Pengesahan berjaya","Maklum balas","Segar Semula","Sahkan","Ketik untuk muat semula","Tamat masa. Cuba lagi.","Ralat pengesahan. Cuba lagi.","Kod Pengesahan","Kembali","Mengesahkan...","Rangkaian tak stabil. Ketik Segar Semula utk cuba.","Gagal memuatkan. Ketik imej untuk segar semula.","Mengesahkan",["+s dibelanjakan. Anda sangat Pantas!","+s dibelanjakan. Sempurna!","Pengesahan berjaya"],"Segar Semula","Tutup","Maklum balas","Terlalu kerap segar semula. Ketik utk cuba semula.","Seret peluncur ke kanan untuk selesaikan teka-teki","Ralat pengesahan. Cuba lagi.","Seret peluncur ke slot paling kanan","Seret sekali lagi","Seret peluncur ke slot paling kanan","Seret peluncur di bawah untuk selesaikan teka-teki","Letakkan kepingan ke dalam slot","Nampaknya yang itu agak sukar. Cuba yang ini.",["Kepingan telah hilang. Cuba lagi.","Cuba lagi dan jadikannya sesuai dengan lebih tepat","Rangkaian tak stabil. Cuba lagi."],"Gagal memuatkan. Ketik imej untuk segar semula.","Pengesahan berjaya","Terlalu kerap segar semula","Rangkaian tak stabil(+). Cuba lagi."],pl:["Dotknij, aby zweryfikować","Weryfikacja bezpieczeństwa","Weryfikacja powiodła się","Opinia","Odśwież","Weryfikuj","Dotknij, aby wczytać ponownie","Przekroczono limit czasu. Spróbuj ponownie.","Błąd weryfikacji. Spróbuj ponownie.","Kod weryfikacyjny","Wstecz","Weryfikowanie...","Niestabilna sieć. Dotknij „Odśwież”, aby ponowić.","Błąd wczytywania. Dotknij obrazu, aby odświeżyć.","Weryfikowanie",["+s wydano. Pokonałeś(-aś) Flasha!","+s wydano. Idealnie!","Pomyślnie zweryfikowano"],"Odśwież","Zamknij","Opinia","Za często odświeżasz. Dotknij, aby ponowić.","Przeciągnij suwak w prawo, aby dokończyć układankę","Błąd weryfikacji. Spróbuj ponownie.","Przeciągnij suwak do miejsca najdalej po prawej","Przeciągnij jeszcze raz","Przeciągnij suwak do miejsca najdalej po prawej","Przeciągnij poniższy suwak, aby dokończyć układankę","Włóż kawałek na jego miejsce","Ta wydaje się trochę za trudna. Spróbuj tej.",["Kawałek się zgubił. Spróbuj ponownie.","Spróbuj ponownie i spróbuj dopasować dokładniej","Niestabilna sieć. Spróbuj ponownie."],"Logowanie nie powiodło się. Dotknij obrazu, aby odświeżyć.","Weryfikacja powiodła się","Za często odświeżasz","Niestabilna sieć(+). Spróbuj ponownie."],pt:["Toque para verificar","Verificação de Segurança","Verificado com sucesso","Feedback","Atualizar","Verificar","Toque para recarregar","Tempo esgotado. Tente de novo.","Erro na verificação. Tente de novo.","Código de Verificação","Voltar","Verificando...","Rede instável. Toque em Atualizar e tente de novo.","Falha ao carregar. Toque na imagem para atualizar.","Verificando",["+s gasto. Mais rápido que o Flash!","+s gasto. Perfeito!","Verificado com sucesso"],"Atualizar","Fechar","Feedback","Atualizando muito. Toque para tentar de novo.","Arrastre o slider para a direita para completar o puzzle.","Erro de verificação. Tente de novo.","Arrastre o slider para o slot mais à direita","Arrastre mais uma vez","Arrastre o slider para o slot mais à direita","Arrastre o slider abaixo para completar o puzzle","Coloque a peça na sua posição","Esse parece ser difícil. Tente este.",["A peça foi perdida. Tente de novo.","Tente de novo e encaixe com mais precisão","Rede instável. Tente de novo."],"Falha ao carregar. Toque na imagem para atualizar.","Verificado com sucesso","Atualizando muito","Rede instável(+). Tente de novo."],ru:["Для проверки нажмите","Проверка в целях безопасности","Проверка пройдена","Отзыв","Обновить","Проверить","Нажмите для повтора загрузки","Время вышло. Повторите попытку.","Ошибка при проверке. Повторите попытку.","Проверочный код","Назад","Проверка...","Нестабильная сеть. Для повтора нажмите Обновить.","Ошибка загрузки. Чтобы обновить, нажмите картинку.","Проверка",["Потрачено +s. Вы быстрее молнии!","Потрачено +s. Отлично!","Проверка пройдена"],"Обновить","Закрыть","Отзыв","Слишком частое обновление. Для повтора нажмите.","Передвиньте бегунок вправо, чтобы сложить паззл","Ошибка при проверке. Повторите попытку.","Передвиньте бегунок в самое правое положение","Передвиньте его еще раз","Передвиньте бегунок в самое правое положение","Передвиньте бегунок ниже, чтобы сложить паззл","Поместите деталь точно на ее место","Похоже, что эта не входит. Попробуйте другую.",["Эта деталь потерялась. Повторите попытку.","Повторите попытку и подберите ее точнее.","Нестабильная сеть. Повторите попытку."],"Ошибка загрузки. Чтобы обновить, нажмите картинку.","Проверка пройдена","Слишком частое обновление","Нестабильная сеть(+). Повторите попытку."],es:["Toca para verificar","Verificación de seguridad","Verificación correcta","Comentarios","Actualizar","Verificar","Toca para volver a cargar","Tiempo agotado. Intenta de nuevo.","Error de verificación. Intenta de nuevo.","Código de verificación","Atrás","Verificando...","Red inestable. Toca Actualizar para reintentar.","Error de carga. Toca la imagen para actualizar.","Verificando",["+s usados. ¡Has vencido al relámpago!","+s usados. ¡Perfecto!","Verificación correcta"],"Actualizar","Cerrar","Comentarios","Actualización muy frecuente. Toca para reintentar.","Arrastra el deslizador a la derecha para completar el puzzle","Error de verificación. Intenta de nuevo.","Arrastra el deslizador al espacio de la derecha","Arrastra una vez más","Arrastra el deslizador al espacio de la derecha","Arrastra el siguiente deslizador para completar el puzzle","Coloca la pieza justo en el espacio","Ese parece un poco difícil. Prueba con este.",["La pieza se ha perdido. Intenta de nuevo.","Intenta de nuevo y hazla encajar con más precisión","Red inestable. Intenta de nuevo."],"Error de carga. Toca la imagen para actualizar.","Verificación correcta","Actualización muy frecuente","Red inestable(+). Intenta de nuevo."],th:["แตะเพื่อยืนยัน","การยืนยันความปลอดภัย","การยืนยันสำเร็จแล้ว","คำติชม","รีเฟรช","ยืนยัน","แตะเพื่อโหลดซ้ำ","หมดเวลา ลองอีกครั้ง","ข้อผิดพลาดในการยืนยัน ลองอีกครั้ง","รหัสยืนยัน","กลับ","กำลังยืนยัน...","เครือข่ายไม่เสถียร แตะรีเฟรชเพื่อลองอีกครั้ง","การโหลดล้มเหลว แตะที่รูปภาพเพื่อรีเฟรช","กำลังยืนยัน",["ใช้ไปแล้ว +s คุณชนะแฟลช!","ใช้ไปแล้ว +s เพอร์เฟค!","การยืนยันสำเร็จแล้ว"],"รีเฟรช","ปิด","คำติชม","รีเฟรชบ่อยเกินไป แตะเพื่อลองใหม่","ลากแถบเลื่อนไปทางขวาเพื่อตอบปริศนาให้เสร็จสิ้น","ข้อผิดพลาดในการยืนยัน ลองอีกครั้ง","ลากแถบเลื่อนไปที่ช่องด้านขวาสุด","ลากอีกครั้ง","ลากแถบเลื่อนไปที่ช่องด้านขวาสุด","ลากแถบเลื่อนด้านล่างเพื่อตอบปริศนาให้เสร็จสิ้น","วางชิ้นส่วนในช่องที่ถูกต้อง","อันนั้นดูเหมือนจะยากหน่อย ลองอันนี้",["ชิ้นส่วนหายไป ลองอีกครั้ง","ลองอีกครั้งและทำให้มันพอดียิ่งขึ้น","เครือข่ายไม่เสถียร ลองอีกครั้ง"],"การโหลดล้มเหลว แตะที่รูปภาพเพื่อรีเฟรช","การยืนยันสำเร็จแล้ว","รีเฟรชบ่อยเกินไป","เครือข่ายไม่เสถียร(+) ลองอีกครั้ง"],tr:["Doğrulamak için dokun","Güvenlik Doğrulaması","Doğrulama başarılı","Geri bildirim","Yenile","Doğrula","Yeniden yüklemek için dokun","Zaman aşımı. Tekrar dene.","Doğrulama hatası. Tekrar dene.","Doğrulama Kodu","Geri","Doğrulanıyor","İstikrarsız bağlantı. Denemek için Yenile'ye dokun.","Yükleme başarısız. Yenilemek için görsele dokun.","Doğrulanıyor",["+s harcandı. Flash'i geçtin!","+s harcandı. Mükemmel!","Doğrulama başarılı"],"Yenile","Kapat","Geri bildirim","Yenilemeler çok sık. Tekrar denemek için dokun.","Bulmacayı çözmek için kaydırıcıyı sağa sürükle","Doğrulama hatası. Tekrar dene.","Kaydırıcıyı en sağdaki yuvaya kadar sürükle","Bir kez daha sürükle","Kaydırıcıyı en sağdaki yuvaya kadar sürükle","Bulmacayı tamamlamak için alttaki kaydırıcıyı sürükle","Parçayı yuvaya tam olarak yerleştir","Bu biraz zor görünüyor. Şunu dene.",["Parça kayboldu. Tekrar dene.","Tekrar dene ve daha iyi yerleştirmeye çalış","İstikrarsız bağlantı. Tekrar dene."],"Yükleme başarısız. Yenilemek için görsele dokun.","Doğrulama başarılı","Yenilemeler çok sık","İstikrarsız bağlantı(+). Tekrar dene."],vi:["Nhấn để xác minh","Xác minh bảo mật","Xác minh thành công","Phản hồi","Làm mới","Xác minh","Nhấn để tải lại","Đã hết giờ. Hãy thử lại.","Có lỗi xác minh. Hãy thử lại.","Mã xác minh","Quay lại","Đang xác minh...","Mạng không ổn định. Hãy nhấn Làm mới để thử lại.","Tải không thành công. Hãy nhấn vào hình để làm mới.","Đang xác minh",["+s đã sử dụng. Bạn đã thắng The Flash!","+s đã sử dụng. Thật hoàn hảo!","Xác minh thành công"],"Làm mới","Đóng","Phản hồi","Làm mới quá thường xuyên. Hãy nhấn để thử lại.","Kéo thanh trượt sang phải để hoàn tất câu đố","Có lỗi xác minh. Hãy thử lại.","Kéo thanh trượt sang vị trí ngoài cùng bên phải","Hãy kéo nó một lần nữa","Kéo thanh trượt sang vị trí ngoài cùng bên phải","Kéo thanh trượt bên dưới để hoàn tất câu đố","Đặt miếng ghép vào đúng vị trí","Cái đó có vẻ hơi khó. Hãy thử cái này.",["Mảnh ghép đã bị thất lạc. Hãy thử lại.","Hãy thử lại và ghép nó vào chính xác hơn","Mạng không ổn định. Hãy thử lại."],"Tải không thành công. Hãy nhấn vào hình để làm mới.","Xác minh thành công","Làm mới quá thường xuyên","Mạng không ổn định(+). Hãy thử lại."]};exports.all=r; 
 			}); 
		define("components/moving-item.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getNewIconItem=void 0;var s=require("../@babel/runtime/helpers/slicedToArray"),e=require("../@babel/runtime/helpers/classCallCheck"),t=require("../@babel/runtime/helpers/createClass");exports.getNewIconItem=function(s){return"rotate"===s.type?new o(s):new i(s)};var i=function(){function i(s){e(this,i);var t=s.id,o=s.initPos,n=s.initCssPos,a=s.onChange,r=s.boundary,h=s.moveConfig;this.id=t,this.onChange=a,this.boundary=r,this.moveConfig=h,this.initPos=o,this.initCssPos=n,this.startCssPos=n,this.curCssPos=n,this.boundSlaves=[],this.movingStartCssPos=[],this.savedPos=[]}return t(i,[{key:"bindSlave",value:function(s){this.boundSlaves.push(s)}},{key:"checkMoveBoundary",value:function(s,e){var t=s[0],i=s[1],o=this.startCssPos[0],n=this.startCssPos[1],a=this.moveConfig&&this.moveConfig.move_factor||[1,1],r=a[0],h=a[1],u="keep"===t?"keep":this.setInRange(o+t*r,[0,this.boundary[0]]),v="keep"===i?"keep":this.setInRange(n+i*h,[0,this.boundary[1]]),c=[u,v];if(0!==u&&u!==this.boundary[0]||(c[0]="keep"),0!==v&&v!==this.boundary[1]||(c[1]="keep"),e)for(var l=0;l<this.boundSlaves.length;l++){var C=this.boundSlaves[l].checkMoveBoundary(s);"keep"===C[0]&&(c[0]="keep"),"keep"===C[1]&&(c[1]="keep")}return this.savedPos=c,e&&this.moveItem(c,!0),c}},{key:"moveItem",value:function(e,t){var i=this.savedPos.slice(0),o=s(this.curCssPos,2),n=o[0],a=o[1];if("keep"===e[0]&&(i[0]=n),"keep"===e[1]&&(i[1]=a),this.onChange(i),this.curCssPos=i,t)for(var r=0;r<this.boundSlaves.length;r++)this.boundSlaves[r].moveItem(e)}},{key:"setInRange",value:function(s,e){var t=Math.max(s,e[0]);return Math.min(t,e[1])}},{key:"endMove",value:function(){this.startCssPos=this.curCssPos}},{key:"reInit",value:function(){this.onChange(this.initCssPos)}},{key:"resize",value:function(s){var e=s.initCssPos,t=s.boundary;this.initCssPos=e,this.startCssPos=e,this.curCssPos=e,this.boundary=t}},{key:"getReportData",value:function(s){var e=this.moveConfig&&this.moveConfig.data_type,t=[];if(e&&e.length>0)for(var i=0;i<e.length;i++){var o=e[i];if("DynAnswerType_POS"===o){var n=this.moveConfig&&this.moveConfig.move_factor||[1,1],a=n[0],r=n[1],h=parseInt(this.curCssPos[0]/s,10),u=parseInt(this.curCssPos[1]/s,10);0===a&&(h=this.initPos[0]),0===r&&(u=this.initPos[1]),t.push({elem_id:this.id,type:o,data:"".concat(h,",").concat(u)})}}return t}}]),i}(),o=t((function s(){e(this,s)})); 
 			}); 
		define("index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("@babel/runtime/helpers/interopRequireDefault")(require("./utils/verifyTicket"));module.exports={_vf:function(){e.default.apply(null,arguments)}}; 
 			}); 
		define("miniprogram_npm/@tencent/aegis-core/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e,t,n=require("../../../@babel/runtime/helpers/typeof");module.exports=(e={},t=function(t,r){if(!e[t])return require(r);if(!e[t].status){var i=e[t].m;i._exports=i._tempexports;var o=Object.getOwnPropertyDescriptor(i,"exports");o&&o.configurable&&Object.defineProperty(i,"exports",{set:function(e){"object"===n(e)&&e!==i._exports&&(i._exports.__proto__=e.__proto__,Object.keys(e).forEach((function(t){i._exports[t]=e[t]}))),i._tempexports=e},get:function(){return i._tempexports}}),e[t].status=1,e[t].func(e[t].req,i,i.exports)}return e[t].m.exports},function(t,n,r){e[t]={status:0,func:n,req:r,m:{exports:{},_tempexports:{}}}}(1628216536241,(function(e,t,r){var i,o=function(){return{version:0,delay:1e3,onError:!0,repeat:5,random:1,aid:!0,device:!0,pagePerformance:!0,webVitals:!0,speedSample:!0,hostUrl:"https://aegis.qq.com",url:"",whiteListUrl:"",pvUrl:"",speedUrl:"",customTimeUrl:"",performanceUrl:"",webVitalsUrl:"",eventUrl:""}},s=function(e,t){return void 0===t&&(t="https://aegis.qq.com"),e.url=e.url||t+"/collect",e.whiteListUrl=e.whiteListUrl||t+"/collect/whitelist",e.pvUrl=e.pvUrl||t+"/aegis/whitelist",e.speedUrl=e.speedUrl||t+"/speed",e.customTimeUrl=e.customTimeUrl||t+"/speed/custom",e.performanceUrl=e.performanceUrl||t+"/speed/performance",e.webVitalsUrl=e.webVitalsUrl||t+"/speed/webvitals",e.eventUrl=e.eventUrl||t+"/speed/events",e},u=global,c=function(){function e(){var e=this;this.emit=function(t,n){if(e){var r,i=e.EventsList[t];if(null==i?void 0:i.length){i=i.slice();for(var o=0;o<i.length;o++){r=i[o];try{var s=r.callback.apply(e,[n]);if(1===r.type&&e.remove(t,r.callback),!1===s)break}catch(e){throw e}}}return e}},this.EventsList={}}return e.prototype.indexOf=function(e,t){for(var n=0;n<e.length;n++)if(e[n].callback===t)return n;return-1},e.prototype.on=function(e,t,n){if(void 0===n&&(n=0),this){var r=this.EventsList[e];if(r||(this.EventsList[e]=[],r=this.EventsList[e]),-1===this.indexOf(r,t)){var i={name:e,type:n||0,callback:t};return r.push(i),this}return this}},e.prototype.one=function(e,t){this.on(e,t,1)},e.prototype.remove=function(e,t){if(this){var n=this.EventsList[e];if(!n)return null;if(!t){try{delete this.EventsList[e]}catch(e){}return null}if(n.length){var r=this.indexOf(n,t);n.splice(r,1)}return this}},e.prototype.clear=function(){this.EventsList={}},e}(),a=function(e){return(e=Array.isArray(e)?e:[e]).map((function(e,t){return Object.getOwnPropertyNames(e).map((function(n){return f(n)+"["+t+"]="+(void 0===e[n]?"":f(e[n]))})).join("&")})).join("&")+(e.length?"&count="+e.length:"")},f=function(e){try{return encodeURIComponent(decodeURIComponent(e))}catch(t){return e}};!function(e){e[e.number=-1]="number",e.string=""}(i||(i={}));var l,p,g=function(e,t){return"number"==typeof e||"string"==typeof e?e:t?i.string:i.number},h=function(e,t){return"string"==typeof e?e.split("?")[t?1:0]||"":e},m=function(e){return/^https/.test(e)},d=function(e){return"function"==typeof e&&/native code/.test(e.toString())},y=function(){return void 0!==window.performance&&"function"==typeof performance.clearResourceTimings&&"function"==typeof performance.getEntriesByType&&"function"==typeof performance.now},b=["application/octet-stream","application/xhtml+xml","application/xml","application/pdf","application/pkcs12","application/javascript","application/ecmascript","application/vnd.mspowerpoint","application/ogg","text/html","text/css","text/javascript","image","audio","video"],v=function(e){return b.some((function(t){return-1!==e.indexOf(t)}))},O=["ret","retcode","code"],P=function(e,t){var n;try{"string"==typeof e&&(e=JSON.parse(e)),"function"==typeof(null===(n=null==t?void 0:t.ret)||void 0===n?void 0:n.join)&&(O=[].concat(t.ret.map((function(e){return e.toLowerCase()}))));var r=Object.getOwnPropertyNames(e).filter((function(e){return-1!==O.indexOf(e.toLowerCase())}));return r.length?""+e[r[0]]:"unknown"}catch(e){return"unknown"}},R=function(e){if("string"==typeof e)return e;try{return(JSON.stringify(e,(t=[],r=[],function(e,i){if(i instanceof Error)return"Error.message: "+i.message+" \n  Error.stack: "+i.stack;if("object"==n(i)&&null!==i){var o=t.indexOf(i);if(-1!==o)return"[Circular "+r[o]+"]";t.push(i),r.push(e||"root")}return i}),4)||"undefined").replace(/"/gim,"")}catch(e){return"error happen when aegis stringify: \n "+e.message+" \n "+e.stack}var t,r},E=function(){function e(e){this.type="xhr",this.data=e}return e.prototype.sourceURL=function(){return this.data.responseURL},e.prototype.status=function(){return Number(this.data.status)},e.prototype.headers=function(){var e=this.data.getAllResponseHeaders().split("\n"),t={};return e.forEach((function(e){if(e){var n=e.split(": "),r=n[0],i=n[1].trim();t[r]=i}})),t},e}(),x=function(){function e(e,t){this.type="fetch",this.data=e||{},this.data.response=t}return e.prototype.sourceURL=function(){return this.data.url},e.prototype.status=function(){return Number(this.data.status)},e.prototype.headers=function(){var e={};return this.data.headers.forEach((function(t,n){e[n]=t})),e},e}();!function(e){e.INFO_ALL="-1",e.API_RESPONSE="1",e.INFO="2",e.ERROR="4",e.PROMISE_ERROR="8",e.AJAX_ERROR="16",e.SCRIPT_ERROR="32",e.IMAGE_ERROR="64",e.CSS_ERROR="128",e.CONSOLE_ERROR="256",e.MEDIA_ERROR="512",e.RET_ERROR="1024",e.REPORT="2048"}(l||(l={})),function(e){e.LOG="log",e.SPEED="speed",e.PERFORMANCE="performance",e.OFFLINE="offline",e.WHITE_LIST="whiteList",e.VITALS="vitals",e.PV="pv",e.CUSTOM_PV="customPV",e.EVENT="event",e.CUSTOM="custom",e.SDK_ERROR="sdkError"}(p||(p={}));var w=function(e){return function(t,n){if("number"!=typeof e&&(e=1),Math.random()<e)return n(t)}},j=function(e,t){return function(n,r){var i=t.logCreated;if("function"==typeof i){var o=n.filter((function(e){return!1!==i(e)}));return e("beforeWrite",o),r(o)}return e("beforeWrite",n),r(n)}},U=function(e){return e.filter((function(t,n){return!e.find((function(e,r){return n!==r&&t.url===e.url&&200===t.status}))}))},_=function(e,t){var n,r=[],i=e.config;return e.lifeCycle.on("destroy",(function(){r.length=0})),function(e,o){if(r.push(e),t&&r.length>=t)return r=U(r),o(r.splice(0,r.length)),void(n&&clearTimeout(n));n&&clearTimeout(n),n=setTimeout((function(){n=null,(r=U(r)).length>0&&o(r.splice(0,r.length))}),i.delay)}},T=function(e,t){return Array.isArray(e)?t(e.map((function(e){return{msg:"string"==typeof e.msg?e.msg:[].concat(e.msg).map(R).join(" "),level:e.level,trace:e.trace}}))):t({msg:"string"==typeof e.msg?e.msg:R(e.msg),level:e.level,trace:e.trace})},C=!0,L=function(e){e.level===l.INFO_ALL&&(e.level=l.INFO)},S=function(e){var t,n=!1,r=!1,i=!1,o=[];e.lifeCycle.on("onConfigChange",(function(){t&&clearTimeout(t),t=setTimeout((function(){if(!i&&e.config){i=!0,r=!1;var t=e.config,s=t.pvUrl,u=void 0===s?"":s,c=t.whiteListUrl,a=void 0===c?"":c;e.send({url:C?u:a,type:C?p.PV:p.WHITE_LIST},(function(t){r=!0;try{var i=t.data?t.data:JSON.parse(t);0===i.retcode&&(n=i.result.is_in_white_list,e.isWhiteList=n),e.isWhiteList&&o.length?A(e)(o.splice(0),(function(){})):!e.isWhiteList&&o.length&&(o.length=0);var s=e.config.onWhitelist;"function"==typeof s&&s(n)}catch(e){}}),(function(){r=!0})),C=!1,i=!1}}),e.config.uin?50:500)})),e.lifeCycle.on("destroy",(function(){o.length=0}));var s=!1;return function(e,t){if(!s&&e.some((function(e){return e.level===l.ERROR}))&&(s=!0),n||s)t(e.concat(o.splice(0)).map((function(e){return L(e),e})));else{var i=e.filter((function(e){return L(e),e.level!==l.INFO&&e.level!==l.API_RESPONSE||(r||(o.push(e),o.length>=200&&(o.length=200)),!1)}));i.length&&t(i)}}},I=function(e){var t={};return function(n,r){if(e.speedSample)if(Array.isArray(n)){var i=n.filter((function(e){var n=!t[e.url]||-1===t[e.url].indexOf(e.status);return t[e.url]=(t[e.url]||[]).concat(e.status),n}));i.length&&r(i)}else t[n.url]&&-1!==t[n.url].indexOf(n.status)||(t[n.url]=(t[n.url]||[]).concat(n.status),r(n));else r(n)}},N=function(e){var t={};return function(n,r){var i="number"==typeof e.repeat?e.repeat:5;if(0===i)return r(n);r(n.filter((function(e){return e.level!==l.ERROR&&e.level!==l.PROMISE_ERROR&&e.level!==l.AJAX_ERROR&&e.level!==l.SCRIPT_ERROR&&e.level!==l.IMAGE_ERROR&&e.level!==l.CSS_ERROR&&e.level!==l.MEDIA_ERROR||(t[e.msg]=t[e.msg]||0,t[e.msg]+=1,!(t[e.msg]>i))})))}},A=function(e){return function(t,n){e.send({url:e.config.url||"",data:a(t),method:"post",contentType:"application/x-www-form-urlencoded",type:p.LOG},(function(){var r=e.config.onReport;"function"==typeof r&&t.forEach((function(e){r(e)})),"function"==typeof n&&n([])}))}},M=function(){},k=function(e){if(!e||!e.reduce||!e.length)throw new TypeError("createPipeline need at least one function param");return 1===e.length?function(t,n){e[0](t,n||M)}:e.reduce((function(e,t){return function(n,r){return void 0===r&&(r=M),e(n,(function(e){return null==t?void 0:t(e,r)}))}}))},V=function(e,t){Object.getOwnPropertyNames(e).forEach((function(n){"function"==typeof e[n]&&"constructor"!==n&&(t?t[n]=function(){}:e[n]=function(){})}))},D=function(){function e(t){var n=this;this.config={version:0,delay:1e3,onError:!0,repeat:5,random:1,aid:!0,device:!0,pagePerformance:!0,webVitals:!0,speedSample:!0,hostUrl:"https://aegis.qq.com",url:"",whiteListUrl:"",pvUrl:"",speedUrl:"",customTimeUrl:"",performanceUrl:"",webVitalsUrl:"",eventUrl:""},this.isWhiteList=!1,this.lifeCycle=new c,this.bean={},this.normalLogPipeline=k([_(this,5),T,N(this.config),j(this.lifeCycle.emit,this.config),S(this),function(e,t){var r=JSON.parse(JSON.stringify(e));n.lifeCycle.emit("beforeReport",r);var i=n.config.beforeReport;if("function"==typeof i&&(e=e.filter((function(e){return!1!==i(e)}))),e.length)return t(e)},A(this)]),this.eventPipeline=k([_(this,5),function(e){n.send({url:n.config.eventUrl+"?"+e.map((function(e,t){var r=encodeURIComponent(e.ext1||n.config.ext1||""),i=encodeURIComponent(e.ext2||n.config.ext2||""),o=encodeURIComponent(e.ext3||n.config.ext3||"");return"event["+t+"]="+encodeURIComponent(e.name)+"&ext1["+t+"]="+r+"&ext2["+t+"]="+i+"&ext3["+t+"]="+o})).join("&"),type:p.EVENT})}]),this.timeMap={},this.customTimePipeline=k([_(this,10),function(e){n.send({url:n.config.customTimeUrl+"?payload="+encodeURIComponent(JSON.stringify({custom:e})),type:p.CUSTOM})}]),this.config=s(this.config,t.hostUrl),e.instances.push(this)}return e.prototype.init=function(t){this.setConfig(t);for(var n=0;n<e.installedPlugins.length;n++)try{e.installedPlugins[n].patch(this)}catch(e){this.sendSDKError(e)}this.lifeCycle.emit("onInited")},e.prototype.setConfig=function(e){Object.assign(this.config,e);var t=this.config,n=t.id,r=t.uin,i=t.version,o=t.ext1,s=t.ext2,u=t.ext3,c=t.aid,a=this.bean.id!==n||this.bean.uin!==r||this.bean.aid!==c;return this.bean.id=n||"",this.bean.uin=r||"",this.bean.version=i||"1.34.8",this.bean.aid=c||"",o&&(this.bean.ext1=o),s&&(this.bean.ext2=s),u&&(this.bean.ext3=u),a&&this.lifeCycle.emit("onConfigChange",this.config),this.config},e.use=function(t){-1===e.installedPlugins.indexOf(t)&&t.aegisPlugin&&e.installedPlugins.push(t)},e.unuse=function(t){var n=e.installedPlugins.indexOf(t);-1!==n&&e.installedPlugins.splice(n,1)},e.prototype.info=function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];this.normalLogPipeline({msg:e,level:l.INFO})},e.prototype.infoAll=function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];this.normalLogPipeline({msg:e,level:l.INFO_ALL})},e.prototype.report=function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];this.normalLogPipeline({msg:e,level:l.REPORT})},e.prototype.error=function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];this.normalLogPipeline({msg:e,level:l.ERROR})},e.prototype.speedLogPipeline=function(e){throw new Error('You need to override "speedLogPipeline" method')},e.prototype.reportPv=function(e){var t=this;if(e){console.warn("reportPv is deprecated, please use reportEvent");var n=""+Object.getOwnPropertyNames(this.bean).filter((function(e){return"id"!==e})).map((function(e){return e+"="+t.bean[e]})).join("&");this.send({url:this.config.url+"/"+e+"?"+n,addBean:!1,type:p.CUSTOM_PV})}},e.prototype.reportEvent=function(e){if(e){var t="string"==typeof e?{name:e,ext1:this.config.ext1||"",ext2:this.config.ext2||"",ext3:this.config.ext3||""}:e;t.name?this.eventPipeline(t):console.warn("reportEvent params error")}},e.prototype.reportTime=function(e,t){if("object"==n(e))return this.reportT(e);"string"==typeof e?"number"==typeof t?t<0||t>6e4?console.warn("reportTime: duration must between 0 and 60000"):this.submitCustomTime(e,t):console.warn("reportTime: second param must be number"):console.warn("reportTime: first param must be a string")},e.prototype.reportT=function(e){var t=e.name,n=e.duration,r=e.ext1,i=void 0===r?"":r,o=e.ext2,s=void 0===o?"":o,u=e.ext3,c=void 0===u?"":u,a=e.from,f=void 0===a?"":a;if("string"==typeof t&&"number"==typeof n&&"string"==typeof i&&"string"==typeof s&&"string"==typeof c){if(!(n<0||n>6e4))return this.submitCustomTime(t,n,i,s,c,f);console.warn("reportTime: duration must between 0 and 60000")}else console.warn("reportTime: params error")},e.prototype.time=function(e){"string"==typeof e?this.timeMap[e]?console.warn("Timer "+e+" already exists"):this.timeMap[e]=Date.now():console.warn("time: first param must be a string")},e.prototype.timeEnd=function(e){"string"==typeof e?this.timeMap[e]?(this.submitCustomTime(e,Date.now()-this.timeMap[e]),delete this.timeMap[e]):console.warn("Timer "+e+" does not exist"):console.warn("timeEnd: first param must be a string")},e.prototype.submitCustomTime=function(e,t,n,r,i,o){this.customTimePipeline({name:e,duration:t,ext1:n||this.config.ext1,ext2:r||this.config.ext2,ext3:i||this.config.ext3,from:o||void 0})},e.prototype.extendBean=function(e,t){this.bean[e]=t},e.prototype.send=function(e,t,n){throw new Error('You need to override "send" method')},e.prototype.sendSDKError=function(e){this.send({url:this.config.url+"?id=1085&msg[0]="+encodeURIComponent(R(e))+"&level[0]=2&from="+this.config.id+"&count=1&version="+this.config.id+"(1.34.8)",addBean:!1,method:"get",type:p.SDK_ERROR})},e.prototype.destroy=function(t){void 0===t&&(t=!1);var n,r,i=e.instances.indexOf(this);-1!==i&&e.instances.splice(i,1);for(var o=e.installedPlugins.length-1;o>=0;o--)try{var s=e.installedPlugins[o];s.unpatch(this),0===s.countInstance()&&(s.uninstall(),e.unuse(s),s=null)}catch(e){this.sendSDKError(e)}if(this.lifeCycle.emit("destroy"),this.lifeCycle.clear(),t)n=this,r=Object.getOwnPropertyDescriptors(n),Object.keys(r).forEach((function(e){r[e].writable&&(n[e]=null)})),Object.setPrototypeOf(this,null);else{var u=this;do{u.constructor!==Object&&V(u,this)}while(u=Object.getPrototypeOf(u));if(0===e.instances.length){var c=Object.getPrototypeOf(this).constructor;V(c),V(e)}}},e.instances=[],e.LOG_TYPE=l,e.installedPlugins=[],e}(),q=function(){function e(e){this.aegisPlugin=!0,this.name="",this.instances=[],this.inited=!1,e.$walk=this.walk.bind(this),e.$getConfig=this.getConfig.bind(this),this.option=e,this.name=e.name}return e.prototype.patch=function(e){this.canUse(e)&&this.exist(e)&&(this.instances.push(e),this.triggerInit(e),this.triggerOnNewAegis(e))},e.prototype.unpatch=function(e){var t=this.instances.indexOf(e);-1!==t&&this.instances.splice(t,1)},e.prototype.countInstance=function(){return this.instances.length},e.prototype.uninstall=function(){var e,t;null===(t=null===(e=this.option)||void 0===e?void 0:e.destroy)||void 0===t||t.apply(this)},e.prototype.walk=function(e){var t=this;this.instances.forEach((function(n){var r=t.canUse(n);r&&e(n,r)}))},e.prototype.canUse=function(e){var t=this.getConfig(e);return!(!t||"object"!=n(t))||!!t},e.prototype.getConfig=function(e){var t;return null===(t=e.config)||void 0===t?void 0:t[this.name]},e.prototype.exist=function(e){return-1===this.instances.indexOf(e)},e.prototype.triggerInit=function(e){var t,n;this.inited||(this.inited=!0,null===(n=null===(t=this.option)||void 0===t?void 0:t.init)||void 0===n||n.call(this.option,this.getConfig(e)))},e.prototype.triggerOnNewAegis=function(e){var t,n;null===(n=null===(t=this.option)||void 0===t?void 0:t.onNewAegis)||void 0===n||n.call(this.option,e,this.getConfig(e))},e}();r.__esModule||Object.defineProperty(r,"__esModule",{value:!0}),r.default=D,r.__esModule||Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"EventEmitter",{enumerable:!0,configurable:!0,get:function(){return c}}),Object.defineProperty(r,"LOG_TYPE",{enumerable:!0,configurable:!0,get:function(){return l}}),Object.defineProperty(r,"PayloadFetch",{enumerable:!0,configurable:!0,get:function(){return x}}),Object.defineProperty(r,"PayloadXHR",{enumerable:!0,configurable:!0,get:function(){return E}}),Object.defineProperty(r,"Plugin",{enumerable:!0,configurable:!0,get:function(){return q}}),Object.defineProperty(r,"ReportDefaultVal",{enumerable:!0,configurable:!0,get:function(){return i}}),Object.defineProperty(r,"SEND_TYPE",{enumerable:!0,configurable:!0,get:function(){return p}}),Object.defineProperty(r,"buildLogParam",{enumerable:!0,configurable:!0,get:function(){return a}}),Object.defineProperty(r,"canUseResourceTiming",{enumerable:!0,configurable:!0,get:function(){return y}}),Object.defineProperty(r,"createErrorLogLimitPipe",{enumerable:!0,configurable:!0,get:function(){return N}}),Object.defineProperty(r,"createPipeline",{enumerable:!0,configurable:!0,get:function(){return k}}),Object.defineProperty(r,"createRandomSamplePipe",{enumerable:!0,configurable:!0,get:function(){return w}}),Object.defineProperty(r,"createSpeedRepeatLimitPipe",{enumerable:!0,configurable:!0,get:function(){return I}}),Object.defineProperty(r,"createThrottlePipe",{enumerable:!0,configurable:!0,get:function(){return _}}),Object.defineProperty(r,"createWhitelistPipe",{enumerable:!0,configurable:!0,get:function(){return S}}),Object.defineProperty(r,"createWriteReportPipe",{enumerable:!0,configurable:!0,get:function(){return j}}),Object.defineProperty(r,"encodeOnce",{enumerable:!0,configurable:!0,get:function(){return f}}),Object.defineProperty(r,"formatNormalLogPipe",{enumerable:!0,configurable:!0,get:function(){return T}}),Object.defineProperty(r,"formatUrl",{enumerable:!0,configurable:!0,get:function(){return h}}),Object.defineProperty(r,"getDefaultConfig",{enumerable:!0,configurable:!0,get:function(){return o}}),Object.defineProperty(r,"getReportVal",{enumerable:!0,configurable:!0,get:function(){return g}}),Object.defineProperty(r,"globalAny",{enumerable:!0,configurable:!0,get:function(){return u}}),Object.defineProperty(r,"isNative",{enumerable:!0,configurable:!0,get:function(){return d}}),Object.defineProperty(r,"isRequestAsset",{enumerable:!0,configurable:!0,get:function(){return v}}),Object.defineProperty(r,"reportPipe",{enumerable:!0,configurable:!0,get:function(){return A}}),Object.defineProperty(r,"setConfigUrl",{enumerable:!0,configurable:!0,get:function(){return s}}),Object.defineProperty(r,"stringifyPlus",{enumerable:!0,configurable:!0,get:function(){return R}}),Object.defineProperty(r,"tryToGetRetCode",{enumerable:!0,configurable:!0,get:function(){return P}}),Object.defineProperty(r,"urlIsHttps",{enumerable:!0,configurable:!0,get:function(){return m}})}),(function(e){return t({}[e],e)})),t(1628216536241)); 
 			}); 
		define("miniprogram_npm/@tencent/aegis-mp-sdk/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e,t,n=require("../../../@babel/runtime/helpers/typeof");module.exports=(e={},t=function(t,i){if(!e[t])return require(i);if(!e[t].status){var o=e[t].m;o._exports=o._tempexports;var r=Object.getOwnPropertyDescriptor(o,"exports");r&&r.configurable&&Object.defineProperty(o,"exports",{set:function(e){"object"===n(e)&&e!==o._exports&&(o._exports.__proto__=e.__proto__,Object.keys(e).forEach((function(t){o._exports[t]=e[t]}))),o._tempexports=e},get:function(){return o._tempexports}}),e[t].status=1,e[t].func(e[t].req,o,o.exports)}return e[t].m.exports},function(t,n,i){e[t]={status:0,func:n,req:i,m:{exports:{},_tempexports:{}}}}(1628216536242,(function(e,t,i){!function(e,o){"object"==n(i)&&void 0!==t?t.exports=o():"function"==typeof define&&define.amd?define(o):(e="undefined"!=typeof globalThis?globalThis:e||self).Aegis=o()}(this,(function(){var e=function(t,n){return(e=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t}||function(e,t){for(var n in t)Object.prototype.hasOwnProperty.call(t,n)&&(e[n]=t[n])})(t,n)},t=function(){return(t=Object.assign||function(e){for(var t,n=1,i=arguments.length;n<i;n++)for(var o in t=arguments[n])Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o]);return e}).apply(this,arguments)},i=(r.prototype.indexOf=function(e,t){for(var n=0;n<e.length;n++)if(e[n].callback===t)return n;return-1},r.prototype.on=function(e,t,n){if(void 0===n&&(n=0),this){var i=this.EventsList[e];return i||(this.EventsList[e]=[],i=this.EventsList[e]),-1!==this.indexOf(i,t)||i.push({name:e,type:n||0,callback:t}),this}},r.prototype.one=function(e,t){this.on(e,t,1)},r.prototype.remove=function(e,t){if(this){var n=this.EventsList[e];if(!n)return null;if(t)return n.length&&(t=this.indexOf(n,t),n.splice(t,1)),this;try{delete this.EventsList[e]}catch(e){}return null}},r.prototype.clear=function(){this.EventsList={}},r),o=function(e){try{return encodeURIComponent(decodeURIComponent(e))}catch(t){return e}};function r(){var e=this;this.emit=function(t,n){if(e){var i;if(null!=(o=e.EventsList[t])&&o.length)for(var o=o.slice(),r=0;r<o.length;r++){i=o[r];try{var s=i.callback.apply(e,[n]);if(1===i.type&&e.remove(t,i.callback),!1===s)break}catch(t){throw t}}return e}},this.EventsList={}}function s(e,t){return"string"==typeof e?e.split("?")[t?1:0]||"":e}function a(e){if("string"==typeof e)return e;try{return(JSON.stringify(e,(t=[],i=[],function(e,o){if(o instanceof Error)return"Error.message: "+o.message+" \n  Error.stack: "+o.stack;if("object"==n(o)&&null!==o){var r=t.indexOf(o);if(-1!==r)return"[Circular "+i[r]+"]";t.push(o),i.push(e||"root")}return o}),4)||"undefined").replace(/"/gim,"")}catch(e){return"error happen when aegis stringify: \n "+e.message+" \n "+e.stack}var t,i}(F={})[F.number=-1]="number",F.string="";var c,u,l=["ret","retcode","code"];function f(e){return e.filter((function(t,n){return!e.find((function(e,i){return n!==i&&t.url===e.url&&200===t.status}))}))}function p(e){e.level===c.INFO_ALL&&(e.level=c.INFO)}function h(){}function d(e,t){Object.getOwnPropertyNames(e).forEach((function(n){"function"==typeof e[n]&&"constructor"!==n&&(t?t[n]=function(){}:e[n]=function(){})}))}function g(){try{var e=getCurrentPages();return(e[e.length-1]||{}).route||""}catch(e){return""}}(M=c=c||{}).INFO_ALL="-1",M.API_RESPONSE="1",M.INFO="2",M.ERROR="4",M.PROMISE_ERROR="8",M.AJAX_ERROR="16",M.SCRIPT_ERROR="32",M.IMAGE_ERROR="64",M.CSS_ERROR="128",M.CONSOLE_ERROR="256",M.MEDIA_ERROR="512",M.RET_ERROR="1024",M.REPORT="2048",(W=u=u||{}).LOG="log",W.SPEED="speed",W.PERFORMANCE="performance",W.OFFLINE="offline",W.WHITE_LIST="whiteList",W.VITALS="vitals",W.PV="pv",W.CUSTOM_PV="customPV",W.EVENT="event",W.CUSTOM="custom",W.SDK_ERROR="sdkError";var m=function(e,t){return function(n,i){var o=t.logCreated;return"function"!=typeof o?(e("beforeWrite",n),i(n)):(n=n.filter((function(e){return!1!==o(e)})),e("beforeWrite",n),i(n))}},v=function(e,t){var n,i=[],o=e.config;return e.lifeCycle.on("destroy",(function(){i.length=0})),function(e,r){if(i.push(e),t&&i.length>=t)return i=f(i),r(i.splice(0,i.length)),void(n&&clearTimeout(n));n&&clearTimeout(n),n=setTimeout((function(){n=null,0<(i=f(i)).length&&r(i.splice(0,i.length))}),o.delay)}},y=function(e,t){return Array.isArray(e)?t(e.map((function(e){return{msg:"string"==typeof e.msg?e.msg:[].concat(e.msg).map(a).join(" "),level:e.level,trace:e.trace}}))):t({msg:"string"==typeof e.msg?e.msg:a(e.msg),level:e.level,trace:e.trace})},O=!0,b=function(e){var t,n=!1,i=!1,o=!1,r=[];e.lifeCycle.on("onConfigChange",(function(){t&&clearTimeout(t),t=setTimeout((function(){var t,s;!o&&e.config&&(i=!(o=!0),t=(s=e.config).pvUrl,s=s.whiteListUrl,e.send({url:O?void 0===t?"":t:void 0===s?"":s,type:O?u.PV:u.WHITE_LIST},(function(t){i=!0;try{var o=t.data||JSON.parse(t);0===o.retcode&&(n=o.result.is_in_white_list,e.isWhiteList=n),e.isWhiteList&&r.length?x(e)(r.splice(0),(function(){})):!e.isWhiteList&&r.length&&(r.length=0);var s=e.config.onWhitelist;"function"==typeof s&&s(n)}catch(t){}}),(function(){i=!0})),o=O=!1)}),e.config.uin?50:500)})),e.lifeCycle.on("destroy",(function(){r.length=0}));var s=!1;return function(e,t){!s&&e.some((function(e){return e.level===c.ERROR}))&&(s=!0),n||s?t(e.concat(r.splice(0)).map((function(e){return p(e),e}))):(e=e.filter((function(e){return p(e),e.level!==c.INFO&&e.level!==c.API_RESPONSE||(i||(r.push(e),200<=r.length&&(r.length=200)),!1)}))).length&&t(e)}},w=function(e){var t={};return function(n,i){var o;e.speedSample?Array.isArray(n)?(o=n.filter((function(e){var n=!t[e.url]||-1===t[e.url].indexOf(e.status);return t[e.url]=(t[e.url]||[]).concat(e.status),n}))).length&&i(o):t[n.url]&&-1!==t[n.url].indexOf(n.status)||(t[n.url]=(t[n.url]||[]).concat(n.status),i(n)):i(n)}},R=function(e){var t={};return function(n,i){var o="number"==typeof e.repeat?e.repeat:5;if(0===o)return i(n);i(n.filter((function(e){return e.level!==c.ERROR&&e.level!==c.PROMISE_ERROR&&e.level!==c.AJAX_ERROR&&e.level!==c.SCRIPT_ERROR&&e.level!==c.IMAGE_ERROR&&e.level!==c.CSS_ERROR&&e.level!==c.MEDIA_ERROR||(t[e.msg]=t[e.msg]||0,t[e.msg]+=1,!(t[e.msg]>o))})))}},x=function(e){return function(t,n){var i;e.send({url:e.config.url||"",data:(i=t,(i=Array.isArray(i)?i:[i]).map((function(e,t){return Object.getOwnPropertyNames(e).map((function(n){return o(n)+"["+t+"]="+(void 0===e[n]?"":o(e[n]))})).join("&")})).join("&")+(i.length?"&count="+i.length:"")),method:"post",contentType:"application/x-www-form-urlencoded",type:u.LOG},(function(){var i=e.config.onReport;"function"==typeof i&&t.forEach((function(e){i(e)})),"function"==typeof n&&n([])}))}},P=function(e){if(!e||!e.reduce||!e.length)throw new TypeError("createPipeline need at least one function param");return 1===e.length?function(t,n){e[0](t,n||h)}:e.reduce((function(e,t){return function(n,i){return void 0===i&&(i=h),e(n,(function(e){return null==t?void 0:t(e,i)}))}}))},E=(T.prototype.init=function(e){this.setConfig(e);for(var t=0;t<T.installedPlugins.length;t++)try{T.installedPlugins[t].patch(this)}catch(e){this.sendSDKError(e)}this.lifeCycle.emit("onInited")},T.prototype.setConfig=function(e){Object.assign(this.config,e);var t=(a=this.config).id,n=a.uin,i=a.version,o=a.ext1,r=a.ext2,s=a.ext3,a=(e=a.aid,this.bean.id!==t||this.bean.uin!==n||this.bean.aid!==e);return this.bean.id=t||"",this.bean.uin=n||"",this.bean.version=i||"1.34.8",this.bean.aid=e||"",o&&(this.bean.ext1=o),r&&(this.bean.ext2=r),s&&(this.bean.ext3=s),a&&this.lifeCycle.emit("onConfigChange",this.config),this.config},T.use=function(e){-1===T.installedPlugins.indexOf(e)&&e.aegisPlugin&&T.installedPlugins.push(e)},T.unuse=function(e){-1!==(e=T.installedPlugins.indexOf(e))&&T.installedPlugins.splice(e,1)},T.prototype.info=function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];this.normalLogPipeline({msg:e,level:c.INFO})},T.prototype.infoAll=function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];this.normalLogPipeline({msg:e,level:c.INFO_ALL})},T.prototype.report=function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];this.normalLogPipeline({msg:e,level:c.REPORT})},T.prototype.error=function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];this.normalLogPipeline({msg:e,level:c.ERROR})},T.prototype.speedLogPipeline=function(e){throw new Error('You need to override "speedLogPipeline" method')},T.prototype.reportPv=function(e){var t,n=this;e&&(console.warn("reportPv is deprecated, please use reportEvent"),t=""+Object.getOwnPropertyNames(this.bean).filter((function(e){return"id"!==e})).map((function(e){return e+"="+n.bean[e]})).join("&"),this.send({url:this.config.url+"/"+e+"?"+t,addBean:!1,type:u.CUSTOM_PV}))},T.prototype.reportEvent=function(e){e&&((e="string"==typeof e?{name:e,ext1:this.config.ext1||"",ext2:this.config.ext2||"",ext3:this.config.ext3||""}:e).name?this.eventPipeline(e):console.warn("reportEvent params error"))},T.prototype.reportTime=function(e,t){if("object"==n(e))return this.reportT(e);"string"==typeof e?"number"==typeof t?t<0||6e4<t?console.warn("reportTime: duration must between 0 and 60000"):this.submitCustomTime(e,t):console.warn("reportTime: second param must be number"):console.warn("reportTime: first param must be a string")},T.prototype.reportT=function(e){var t=e.name,n=e.duration,i=void 0===(o=e.ext1)?"":o,o=void 0===(r=e.ext2)?"":r,r=void 0===(r=e.ext3)?"":r;if(e=e.from,"string"==typeof t&&"number"==typeof n&&"string"==typeof i&&"string"==typeof o&&"string"==typeof r){if(!(n<0||6e4<n))return this.submitCustomTime(t,n,i,o,r,void 0===e?"":e);console.warn("reportTime: duration must between 0 and 60000")}else console.warn("reportTime: params error")},T.prototype.time=function(e){"string"==typeof e?this.timeMap[e]?console.warn("Timer "+e+" already exists"):this.timeMap[e]=Date.now():console.warn("time: first param must be a string")},T.prototype.timeEnd=function(e){"string"==typeof e?this.timeMap[e]?(this.submitCustomTime(e,Date.now()-this.timeMap[e]),delete this.timeMap[e]):console.warn("Timer "+e+" does not exist"):console.warn("timeEnd: first param must be a string")},T.prototype.submitCustomTime=function(e,t,n,i,o,r){this.customTimePipeline({name:e,duration:t,ext1:n||this.config.ext1,ext2:i||this.config.ext2,ext3:o||this.config.ext3,from:r||void 0})},T.prototype.extendBean=function(e,t){this.bean[e]=t},T.prototype.send=function(e,t,n){throw new Error('You need to override "send" method')},T.prototype.sendSDKError=function(e){this.send({url:this.config.url+"?id=1085&msg[0]="+encodeURIComponent(a(e))+"&level[0]=2&from="+this.config.id+"&count=1&version="+this.config.id+"(1.34.8)",addBean:!1,method:"get",type:u.SDK_ERROR})},T.prototype.destroy=function(e){void 0===e&&(e=!1);var t,n,i=T.instances.indexOf(this);-1!==i&&T.instances.splice(i,1);for(var o=T.installedPlugins.length-1;0<=o;o--)try{var r=T.installedPlugins[o];r.unpatch(this),0===r.countInstance()&&(r.uninstall(),T.unuse(r),r=null)}catch(e){this.sendSDKError(e)}if(this.lifeCycle.emit("destroy"),this.lifeCycle.clear(),e)t=this,n=Object.getOwnPropertyDescriptors(t),Object.keys(n).forEach((function(e){n[e].writable&&(t[e]=null)})),Object.setPrototypeOf(this,null);else{for(var s=this;s.constructor!==Object&&d(s,this),s=Object.getPrototypeOf(s););0===T.instances.length&&(d(e=Object.getPrototypeOf(this).constructor),d(T))}},T.instances=[],T.LOG_TYPE=c,T.installedPlugins=[],T),S=(C.prototype.patch=function(e){this.canUse(e)&&this.exist(e)&&(this.instances.push(e),this.triggerInit(e),this.triggerOnNewAegis(e))},C.prototype.unpatch=function(e){-1!==(e=this.instances.indexOf(e))&&this.instances.splice(e,1)},C.prototype.countInstance=function(){return this.instances.length},C.prototype.uninstall=function(){var e;null===(e=null===(e=this.option)||void 0===e?void 0:e.destroy)||void 0===e||e.apply(this)},C.prototype.walk=function(e){var t=this;this.instances.forEach((function(n){var i=t.canUse(n);i&&e(n,i)}))},C.prototype.canUse=function(e){return!(!(e=this.getConfig(e))||"object"!=n(e))||!!e},C.prototype.getConfig=function(e){return null===(e=e.config)||void 0===e?void 0:e[this.name]},C.prototype.exist=function(e){return-1===this.instances.indexOf(e)},C.prototype.triggerInit=function(e){var t;this.inited||(this.inited=!0,null===(t=null===(t=this.option)||void 0===t?void 0:t.init)||void 0===t||t.call(this.option,this.getConfig(e)))},C.prototype.triggerOnNewAegis=function(e){var t;null===(t=null===(t=this.option)||void 0===t?void 0:t.onNewAegis)||void 0===t||t.call(this.option,e,this.getConfig(e))},C),L=function(e,n){var i={fetch:[],static:[]},o={};return Array.isArray(e)?e.forEach((function(e){i[e.type].push(e)})):i[e.type].push(e),o.payload=JSON.stringify(t({duration:i},n)),o};function C(e){this.aegisPlugin=!0,this.name="",this.instances=[],this.inited=!1,e.$walk=this.walk.bind(this),e.$getConfig=this.getConfig.bind(this),this.option=e,this.name=e.name}function T(e){var t,n=this;this.config={version:0,delay:1e3,onError:!0,repeat:5,random:1,aid:!0,device:!0,pagePerformance:!0,webVitals:!0,speedSample:!0,hostUrl:"https://aegis.qq.com",url:"",whiteListUrl:"",pvUrl:"",speedUrl:"",customTimeUrl:"",performanceUrl:"",webVitalsUrl:"",eventUrl:""},this.isWhiteList=!1,this.lifeCycle=new i,this.bean={},this.normalLogPipeline=P([v(this,5),y,R(this.config),m(this.lifeCycle.emit,this.config),b(this),function(e,t){var i=JSON.parse(JSON.stringify(e));n.lifeCycle.emit("beforeReport",i);var o=n.config.beforeReport;if((e="function"==typeof o?e.filter((function(e){return!1!==o(e)})):e).length)return t(e)},x(this)]),this.eventPipeline=P([v(this,5),function(e){n.send({url:n.config.eventUrl+"?"+e.map((function(e,t){var i=encodeURIComponent(e.ext1||n.config.ext1||""),o=encodeURIComponent(e.ext2||n.config.ext2||""),r=encodeURIComponent(e.ext3||n.config.ext3||"");return"event["+t+"]="+encodeURIComponent(e.name)+"&ext1["+t+"]="+i+"&ext2["+t+"]="+o+"&ext3["+t+"]="+r})).join("&"),type:u.EVENT})}]),this.timeMap={},this.customTimePipeline=P([v(this,10),function(e){n.send({url:n.config.customTimeUrl+"?payload="+encodeURIComponent(JSON.stringify({custom:e})),type:u.CUSTOM})}]),this.config=(t=this.config,void 0===(e=e.hostUrl)&&(e="https://aegis.qq.com"),t.url=t.url||e+"/collect",t.whiteListUrl=t.whiteListUrl||e+"/collect/whitelist",t.pvUrl=t.pvUrl||e+"/aegis/whitelist",t.speedUrl=t.speedUrl||e+"/speed",t.customTimeUrl=t.customTimeUrl||e+"/speed/custom",t.performanceUrl=t.performanceUrl||e+"/speed/performance",t.webVitalsUrl=t.webVitalsUrl||e+"/speed/webvitals",t.eventUrl=t.eventUrl||e+"/speed/events",t),T.instances.push(this)}function _(e){return J.forEach((function(t){var n;try{null===(n=t.onStart)||void 0===n||n.call(t,e)}catch(t){}})),V(t(t({},e),{success:function(t){var n;J.forEach((function(n){var i;try{null===(i=n.success)||void 0===i||i.call(n,t,e)}catch(n){}})),null===(n=e.success)||void 0===n||n.call(e,t)},fail:function(t){var n;J.forEach((function(n){var i;try{null===(i=n.fail)||void 0===i||i.call(n,t,e)}catch(n){}})),null===(n=e.fail)||void 0===n||n.call(e,t)},complete:function(t){var n;J.forEach((function(n){var i;try{null===(i=n.complete)||void 0===i||i.call(n,t,e)}catch(n){}})),null===(n=e.complete)||void 0===n||n.call(e,t)}}))}function A(e){$||function(){try{Object.defineProperty(B,"request",{get:function(){return _}})}catch(e){console.warn("无法重定义`request`，无法进行CGI测速，错误详情：",e)}finally{$=!0}}(),J.push(e)}Object.assign||Object.defineProperty(Object,"assign",{enumerable:!1,configurable:!0,writable:!0,value:function(e){if(null==e)throw new TypeError("Cannot convert first argument to object");for(var t=Object(e),n=1;n<arguments.length;n++)if(null!=(i=arguments[n]))for(var i=Object(i),o=Object.keys(Object(i)),r=0,s=o.length;r<s;r++){var a=o[r],c=Object.getOwnPropertyDescriptor(i,a);null!=c&&c.enumerable&&(t[a]=i[a])}return t}});var U,j,I=wx||qq,N=function(e){return function(e){if("1.1.1"===e)return 1;for(var t=e.split("."),n="1.1.1".split("."),i=Math.max(t.length,n.length),o=0;o<i;o++){var r=~~t[o],s=~~n[o];if(r<s)return;if(s<r)return 1}}(I.getSystemInfoSync().SDKVersion)&&I.canIUse?I.canIUse(e):!!I[e]},q=new S({name:"offlineLog",onNewAegis:function(e,t){if(I.getFileSystemManager)try{var n=e.config,i=n.id,o=void 0===i?"":i,r=n.uin,s=void 0===r?0:r,a=n.url,c=void 0===a?"":a,u=n.offlineLogLimit,l=new k({limit:u});e.lifeCycle.on("beforeWrite",(function(t){l.save2Offline(t=void 0===t?[]:t,e.config)})),l.ready((function(t){var n=(e.bean||{}).aid,i=void 0===n?"":n;!t&&o&&(s||i)&&e.send({url:c+"/offlineAuto"},(function(n){var r;n&&n.data&&(r=(n.data.toString().match(/window\._badjsOfflineAuto\('(.*)'\)/)||[])[1])&&(t||l.getLogs({id:o,uin:s},(function(t,n){t?console.error(t):e.send({url:c+"/offlineLog",data:{logs:n,secretKey:r,id:o,uin:s,aid:i},method:"post"},(function(){l.clearLogs()}))})))}))}))}catch(e){console.error(e)}else console.warn("[aegis-mp-sdk]unsupport getFileSystemManager offline log not work!")}}),k=(X.prototype.getLogs=function(e,t){var n=this.fileSystem,i=this.filePath;n.readFile({filePath:i,encoding:"utf8",fail:function(e){console.error(e)},success:function(e){e=(void 0===(e=e.data)?"":e).toString().split("\n").filter((function(e){return e})).map((function(e){return JSON.parse(e)})),t(null,e)}})},X.prototype.checkLimit=function(e,t){void 0===t&&(t=function(){});var n=this.fileSystem,i=this.filePath,o=this.limitSize;n.readFile({filePath:i,encoding:"utf8",success:function(r){if((r=(r=void 0===(r=r.data)?"":r).toString()+e).length>o){for(var s=r.split("\n"),a="",c=s.length-1;0<=c&&!(s[c]&&(a=s[c]+"\n"+a).length>o);c--);n.writeFile({filePath:i,data:a,success:t})}else n.appendFile({data:e,filePath:i,encoding:"utf8",success:t,fail:function(e){console.error(e)}})}})},X),D=I.request,F=(e(j=K,G=U=E),j.prototype=null===G?Object.create(G):(Q.prototype=G.prototype,new Q),Object.defineProperty(K.prototype,"getBean",{get:function(){var e=this;return Object.getOwnPropertyNames(this.bean).map((function(t){return t+"="+e.bean[t]})).join("&")+"&from="+encodeURIComponent(g())},enumerable:!1,configurable:!0}),K.prototype.initOfflineLog=function(){K.use(q)},K.prototype.uploadLogs=function(e,t){this.lifeCycle.emit("uploadLogs",e=void 0===e?{}:e,t=void 0===t?{}:t)},K.prototype.reportPv=function(e){var t,n=this;e&&(t=Object.getOwnPropertyNames(this.bean).filter((function(e){return"id"!==e})).map((function(e){return e+"="+n.bean[e]})).join("&")+"&from="+encodeURIComponent(g()),this.send({url:this.config.url+"/"+e+"?"+t,addBean:!1},(function(){}),(function(){})))},K.__version__="1.34.8",K.sessionID="session-"+Date.now(),K.asyncPluginIndex=0,K),M=new S({name:"aid",aid:"",init:function(e){var t=wx||qq;try{var n=!0!==e&&e||t.getStorageSync("AEGIS_ID");n||(n="xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,(function(e){var t=16*Math.random()|0;return("x"===e?t:3&t|8).toString(16)})),t.setStorageSync("AEGIS_ID",n)),this.aid=n}catch(e){}},onNewAegis:function(e){e.bean.aid=this.aid,e.config.aid=this.aid}}),B=wx||qq,J=[],V=B.request,$=!1,W=new S({name:"reportApiSpeed",override:!1,onNewAegis:function(e,t){this.override||(this.override=!0,this.hackRequest(e.config))},hackRequest:function(e){var t=this,n=0;A({onStart:function(){n=Date.now()},success:function(i,o){var r,u,f,p={method:o.method||"get",url:s(o.url),duration:Date.now()-n,status:i.statusCode,isHttps:(r=o.url,/^https/.test(r)),type:"fetch"},h="req url: "+p.url+" \n                        \nreq method: "+p.method+" \n                        \nreq param: "+a(o.data)+" \n                        \nres duration: "+p.duration+" \n                        \nres status: "+i.statusCode+" \n                        \nres data: "+JSON.stringify(i.data);t.publishNormalLog({msg:h,level:c.API_RESPONSE}),t.publishSpeedLog(p),("function"==typeof(null===(r=e.api)||void 0===r?void 0:r.retCodeHandler)?(f=(u=e.api.retCodeHandler(i.data,o.url,o,i)).code,u=u.isErr,p.ret=f,u):(u=function(e,t){var n;try{"string"==typeof e&&(e=JSON.parse(e)),"function"==typeof(null===(n=null==t?void 0:t.ret)||void 0===n?void 0:n.join)&&(l=[].concat(t.ret.map((function(e){return e.toLowerCase()}))));var i=Object.getOwnPropertyNames(e).filter((function(e){return-1!==l.indexOf(e.toLowerCase())}));return i.length?""+e[i[0]]:"unknown"}catch(e){return"unknown"}}(i.data,e.api),p.ret=u,p=(p=null===(i=e.api)||void 0===i?void 0:i.errCode)&&[].concat(p),f=(f=null===(i=e.api)||void 0===i?void 0:i.code)&&[].concat(f),p&&-1!==p.indexOf(u)||f&&-1===f.indexOf(u)||!p&&!f&&"0"!==u&&"unknown"!==u))&&t.publishNormalLog({msg:h,level:c.RET_ERROR})}})},publishSpeedLog:function(e){this.$walk((function(t){t.speedLogPipeline(e)}))},publishApiRes:function(e){this.$walk((function(t){t.normalLogPipeline(e)}))},publishNormalLog:function(e){this.$walk((function(t){t.normalLogPipeline(e)}))}}),H=wx||qq,G=(E=new S({name:"onError",init:function(){this.listenError(),this.hackRequest()},listenError:function(){var e=this;H.onError((function(t){t&&e.publishErrorLog({msg:t,level:c.ERROR})}))},publishErrorLog:function(e){this.$walk((function(t){t.normalLogPipeline(e)}))},hackRequest:function(){var e=this;A({complete:function(t,n){var i=t.errMsg,o=t.statusCode,r=t.data;t="",-1<i.indexOf("timeout")?t="timeout":-1<i.indexOf("fail")||!o||o<0?t="failed":400<=o&&(t="error"),t&&e.publishErrorLog({msg:"AJAX_ERROR: request "+t+"\n                  \nres status: "+o+"\n                  \nreq url: "+n.url+"\n                  \nreq method: "+n.method+"\n                  \nreq body: "+a(r)+".",level:c.AJAX_ERROR})}})}}),new S({name:"reportAssetSpeed",isStart:!1,onNewAegis:function(e){this.isStart||(this.isStart=!0,this.start(e))},entryTypes:["render","script"],start:function(){var e=this,t=wx||qq;t.getPerformance&&t.getPerformance().createObserver((function(t){t.getEntries().forEach((function(t){if(t.duration)switch(t.entryType){case"render":e.publishPagePerformance(t);break;case"script":e.publishAssetLog(t)}}))})).observe({entryTypes:this.entryTypes})},generateLog:function(e){return{url:s(e.path||e.moduleName)+"js",method:"get",duration:Number(e.duration.toFixed(2)),status:200,type:"static",isHttps:!0,urlQuery:"",domainLookup:0,connectTime:0}},publishAssetLog:function(e){var t=this;this.$walk((function(n){n.speedLogPipeline(t.generateLog(e))}))},publishSpeedLog:function(e){this.$walk((function(t){t.speedLogPipeline(e)}))},publishPagePerformance:function(e){var t={dnsLookup:0,tcp:0,ssl:0,ttfb:0,contentDownload:0,domParse:0,resourceDownload:0,firstScreenTiming:e.duration};this.$walk((function(e){e.send({url:e.config.performanceUrl,data:t})}))}}));function K(e){var t=U.call(this,e)||this;t.originRequest=D,t.speedLogPipeline=P([w(t.config),v(t),function(e,n){t.lifeCycle.emit("beforeReportSpeed",e);var i=t.config.beforeReportSpeed;if((e="function"==typeof i?e.filter((function(e){return!1!==i(e)})):e).length)return n(e)},function(e){t.send({url:""+t.config.speedUrl,method:"post",data:L(e,t.bean)})}]),t.requestQueue=[],t.requesting=!1,t.send=function(e,i,o){if(e.url&&t.bean.id){if(!t.requesting){t.requesting=!0;var r,s=e.url;t.config.whiteListUrl===s&&(r=i,i=function(e){null==r||r(JSON.stringify(e.data))}),!1!==e.addBean&&(s=s+(-1===s.indexOf("?")?"?":"&")+t.getBean);var a=e.method||"get",c=function(){t.requesting=!1;var e=t.requestQueue.shift();e&&t.send(e.options,e.success,e.fail)},u=e,l=t.config.onBeforeRequest;return(u=l?l(e,t):u)&&u.url?("get"===a?(s=function(e,t){if("string"!=typeof e)return"";if("object"==n(t)&&t){var i=Object.getOwnPropertyNames(t).map((function(e){var n=t[e];return e+"="+("string"==typeof n?encodeURIComponent(n):encodeURIComponent(JSON.stringify(n)))})).join("&").replace(/eval/gi,"evaI");return e+(-1===e.indexOf("?")?"?":"&")+i}return e}(s,u.data),t.originRequest({url:s,success:i,fail:o,complete:c})):("string"==typeof u.data&&(u.data=u.data.replace(/eval/gi,"evaI")),t.originRequest({url:s,header:u.contentType?{"content-type":u.contentType}:void 0,method:"POST",data:u.data,success:i,fail:o,complete:c})),!0):(s="",u||(s="Sending request blocked",console.log(s)),u.url||(s="Please handle the parameters reasonably, options.url is necessary",console.warn(s)),null==o||o(s),c(),!1)}t.requestQueue.push({options:e,success:i,fail:o})}};try{e.offlineLog&&t.initOfflineLog(),t.init(e),t.extendBean("sessionId",K.sessionID),t.extendBean("referer",(N("getLaunchOptionsSync")?I.getLaunchOptionsSync():{scene:""}).scene||"")}catch(e){console.warn(e),console.log("%c以上错误发生在初始化 Aegis 的过程中，将会影响您正常使用 Aegis，\n建议您联系 aegis-helper，进行反馈，感谢您的支持。","color: red"),t.sendSDKError(e)}return t}function Q(){this.constructor=j}function X(e){var t,n,i=this,o=(e=void 0===(e=(o=void 0===e?{}:e).path)?"/.aegis.offline.log":e,void 0===(o=o.limit)?2e4:o);this.offlineBuffer=[],this.insertLog=(t=null,n=[],function(e){n=n.concat(e),t=t||setTimeout((function(){t=null;var e,o=i.fileSystem,r=i.filePath,s=n.map((function(e){return JSON.stringify(e)})).join("\n")+"\n";s&&(e=function(e){e?i.checkLimit(s,(function(){n=[]})):o.writeFile({data:s,filePath:r,encoding:"utf8",fail:function(e){console.error(e)},success:function(){n=[]}})},o.access({path:r,success:function(){e(!0)},fail:function(){e()}}))}),2e3)}),this.ready=function(e){i.fileSystem?setTimeout((function(){e(null)}),0):(e(new Error("getFileSystemManager file")),i.offlineLog=!1)},this.clearLogs=function(){var e=i.fileSystem,t=i.filePath;e.writeFile({filePath:t,data:"",fail:function(){e.unlinkSync(t)}})},this.save2Offline=function(e,t){e=(e=Array.isArray(e)?e:[e]).map((function(e){return"string"==typeof e&&(e={msg:e}),function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];if(0===e.length)throw new TypeError("Cannot convert undefined or null to object");for(var n=Object(e[0]),i=1;i<e.length;i++){var o=e[i];if(null!==o)for(var r in o)Object.prototype.hasOwnProperty.call(o,r)&&(n[r]=o[r])}return n}({id:t.id,uin:t.uin,time:+Date.now(),version:t.version,from:g()},e)})),i.fileSystem?i.insertLog(e):(i.fileSystem||i.offlineBuffer.length||i.ready((function(e){e?console.error(e):i.offlineBuffer.length&&(i.addLogs(i.offlineBuffer),i.offlineBuffer=[])})),i.offlineBuffer=i.offlineBuffer.concat(e))},this.addLogs=function(e){i.fileSystem&&i.insertLog(e)},this.filePath=I.env.USER_DATA_PATH+e,this.fileSystem=I.getFileSystemManager(),this.limitSize=o}return new S({name:"pagePerformance"}),S=new S({name:"pagePerformance",onNewAegis:function(e){try{N("getPerformance")&&this.getFirstScreenTiming(e),this.setPagePV(e)}catch(e){}},getFirstScreenTiming:function(e){var t,n=this;I.getPerformance().createObserver((function(i){for(var o=i.getEntries(),r=0;r<o.length;r++){var s=o[r],a=s.duration<0?0:s.duration;if("firstRender"===s.name){t={dnsLookup:0,tcp:0,ssl:0,ttfb:0,contentDownload:0,domParse:0,resourceDownload:0,firstScreenTiming:a},n.publish(t,e);break}}})).observe({entryTypes:["render"]})},publish:function(e,t){var n,i,o=[],r=this.$getConfig(t),s=-1===(null===(n=t.config.performanceUrl)||void 0===n?void 0:n.indexOf("?"))?"?":"&";for(i in e)o.push(i+"="+e[i]);"function"==typeof r.urlHandler?this.$walk((function(e){e.send({url:t.config.performanceUrl+s+o.join("&")+"&from="+(encodeURIComponent(r.urlHandler())||window.location.href),beanFilter:["from"],type:u.PERFORMANCE})})):this.$walk((function(e){e.send({url:t.config.performanceUrl+s+o.join("&"),type:u.PERFORMANCE})}))},setPagePV:function(e){var t=this;I.onAppRoute&&I.onAppRoute((function(e){"appLaunch"!==e.openType&&t.$walk((function(e){e.send({url:""+e.config.pvUrl,type:u.PV})}))}))}}),F.use(E),F.use(W),F.use(M),F.use(G),F.use(S),F}))}),(function(e){return t({}[e],e)})),t(1628216536242)); 
 			}); 
		define("utils/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getImageWithRetry=void 0;var e={};exports.getImageWithRetry=function t(o){var s=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,i=o.src,r=o.onSuccess,c=o.onFail,n=o.maxTimes,a=void 0===n?3:n;e[i]?r&&r(e[i]):wx.getImageInfo({src:i,success:function(t){e[i]=t,r&&r(t)},fail:function(){(s+=1)>=a?c&&c():t(o,s)}})}; 
 			}); 
		define("utils/verifyTicket.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(t,e,c,r,s){if("TencentCaptcha"!==t)return;wx.request({url:"https://trpc-test.captcha.qq.com/verifyticket",data:{randstr:c,ticket:e,jscode:r},success:function(t){s("校验票据结果 ".concat(JSON.stringify(t.data)))},fail:function(t){s("校验票据接口错误 ".concat(JSON.stringify(t.errMsg)))}})}; 
 			}); 
		global.__wxAppCurrentFile__ = 'plugin-private://wx3acdde82f7cf0e6e/components/captcha.js';global.__wxRouteBegin = true; 	define("components/captcha.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../@babel/runtime/helpers/interopRequireWildcard"),i=require("../@babel/runtime/helpers/interopRequireDefault"),e=require("../utils/index"),n=require("./moving-item"),s=i(require("../common/event-motion")),o=i(require("../common/languge-chooser")),a=t(require("./language-pack")),r=i(require("../common/showHideBehaviors"));function c(){}new(i(require("@tencent/aegis-mp-sdk")).default)({id:"AhPIQNzsQglsmtRMoD",reportApiSpeed:!0,whiteListUrl:"",repeat:2});var h="https://t.captcha.qq.com",u=wx.getSystemInfoSync();function g(t,i,e){if("function"!=typeof i)throw new Error("验证码插件: 参数callback错误");if("function"==typeof t.show){var n=e||{};this.self=t,this.callback=i,this.options=n,this.successInit=!0}else{var s=wx.getSystemInfoSync();i({ret:3,errorMessage:"小程序基础库不支持 当前版本".concat(s.SDKVersion)})}}Component({properties:{appId:String},data:{enableDark:"",instruction:"",transitionClass:"",capthcaData:"cap",curLanguage:"",loadingErrorText:"",verifySuccessText:"",verifyErrorText:"",securityTitle:"安全验证",languageChooser:null,requesting:!1,areaBoundary:[],bgStyles:{img:"",height:0,pos:"",size:""},imgRate:1,spriteImg:"",iconBgWidth:0,iconBgHeight:0,btnBarHeight:70,iconData:[],movingItemData:{initCssPos:[],movingStartCssPos:[],curCssPos:[]},oneMotionVerify:!0},methods:{isAbortAction:function(){return!this.data.showModalClass},clearElements:function(){this.setData({iconData:[],bgStyles:{img:"",height:0,pos:"",size:""}})},getPrehandleData:function(t){var i=this;this.setData({requesting:!0}),this.changeCoverStatus("loading"),wx.request({timeout:15e3,url:"".concat(h,"/cap_union_prehandle"),data:{lang:u.language.toLowerCase().replace(/_/g,"-"),sid:this.sid,uid:this.uid,customize_aid:this.appid},success:function(e){if(!i.isAbortAction()){var n=e.data;n&&"27"===n.subcapclass?t(n):i.onError("get captcha request type error ".concat(n&&n.subcapclass||n.code," ").concat(n.message||""))}},fail:function(t){i.isAbortAction()||i.onError("get captcha request error ".concat(t&&t.errMsg))},complete:function(){i.setData({requesting:!1})}})},show:function(t){var i=this,e=t.callback,n=t.options,s=n.ready,o=n.enableDarkMode,a=n.bizState;this.callback=e,this.bizState=a,this.ready="function"==typeof s?s:c;var r=o?"dark":"";this.data.enableDark!==r&&this.setData({enableDark:r});var h=n.sid,u=n.uid,g=n.appid;this.sid=h||"",this.uid=u||"",this.appid=g||"",this.showOverlay(),this.showLoading(),this.initFromPrehandle((function(){i.ready(),i.hideLoading(),i.showPopup(),i.resizeStatusSize()}))},initFromPrehandle:function(t){var i=this;this.getPrehandleData((function(e){t&&t();var n=e.data.dyn_show_info;i.refreshLanguage(n.lang),i.refreshText(),i.initElments(e,n)}))},initElments:function(t,i){var e=this;this.clearElements(),this.initConfig(t,i);var n="".concat(h).concat(i.sprite_url);this.hideBgByOpacity(),this.loadBg({spriteUrl:n,config:i.bg_elem_cfg,onSuccess:function(t){e.isAbortAction()||e.loadIcons({imgResult:t,iconList:i.fg_elem_list,iconBindings:i.fg_binding_list,onSuccess:function(){e.isAbortAction()||setTimeout((function(){e.changeCoverStatus(),e.showBgWithOpacity()}),300)},onFail:function(){e.isAbortAction()||e.changeCoverStatus("error")}})},onFail:function(){e.isAbortAction()||e.changeCoverStatus("error")}})},initConfig:function(t,i){if(this.sess=t.sess,!this.sid){var e=t.sid;this.sid=e||""}var n=i.instruction,s=i.verify_trigger_cfg;n=n||"",this.setData({oneMotionVerify:!s,instruction:n})},loadBg:function(t){var i=this,n=function(t,e){i.bgImgResult=t,i.imgResult=t,e&&(i.bgImgResult=e),i.setBgSize((function(){a&&a(t)}))},s=t.config,o=t.spriteUrl,a=t.onSuccess,r=t.onFail;this.bgConfig=s,this.spriteUrl=o;var c=s.img_url&&"".concat(h).concat(s.img_url);this.useSprite=!c,this.imgUrl=c,(0,e.getImageWithRetry)({src:o,onSuccess:function(t){i.useSprite?n(t):(0,e.getImageWithRetry)({src:c,onSuccess:function(i){n(t,i)},onFail:function(){r&&r()}})},onFail:function(){r&&r()}})},setBgSize:function(t){var i=this,e=this.bgConfig,n=this.bgImgResult,s=this.spriteUrl,o=e.size_2d,a=o[0],r=o[1],c=e.sprite_pos,h=c[0],u=c[1];this.getElRect("#bgImg",(function(e){var c=e.width/a,g=r*c,f=n.width*c,l=n.height*c,d=h*c,p=u*c;i.setData({areaBoundary:[o[0]*c,o[1]*c],imgRate:c,bgStyles:{img:i.useSprite?s:i.imgUrl,height:g,pos:i.useSprite?"".concat(-d,"px ").concat(-p,"px"):"auto",size:i.useSprite?"".concat(f,"px ").concat(l,"px"):"".concat(n.width*c,"px ").concat(n.height*c,"px")}}),t&&t()}))},getElRect:function(t,i){this.createSelectorQuery().select(t).boundingClientRect((function(t){i(t)})).exec()},loadIcons:function(t){var i=t.iconList,e=t.iconBindings,s=t.onSuccess,o={};this.iconList=i,this.setIconStyle();for(var a=0;a<i.length;a++){var r=this.iconStylesData[a],c=i[a],h=c.id,u={moveConfig:c.move_cfg,onChange:this.getOnChangePosFn(a),id:h,initCssPos:[r.left,r.top],initPos:[c.init_pos[0],c.init_pos[1]],boundary:[this.data.areaBoundary[0]-r.width,this.data.areaBoundary[1]-r.height]},g=(0,n.getNewIconItem)(u);o[h]=g}if(this.iconInstancesMap=o,e)for(var f=0;f<e.length;f++){var l=e[f],d=l.master,p=l.slave,v=o[d],m=o[p];v.bindSlave(m)}s&&s()},setIconStyle:function(){var t=this,i=this.iconList,e=this.imgResult,n=this.spriteUrl,s=this.getIconsStyleData(i);this.iconStylesData=s,this.setData({iconData:s.map((function(i){var s=i;return s.src=n,s.bgImgWidth=e.width*t.data.imgRate,s.bgImgHeight=e.height*t.data.imgRate,s}))})},resizeIconInstance:function(){var t=this,i=this.iconInstancesMap,e=this.iconStylesData;Object.keys(i).forEach((function(i){for(var n=0;n<e.length;n++){var s=e[n];"".concat(s.id)===i&&t.iconInstancesMap[i].resize({initCssPos:[s.left,s.top],boundary:[t.data.areaBoundary[0]-s.width,t.data.areaBoundary[1]-s.height]})}}))},resizeIcons:function(){this.setIconStyle(),this.resizeIconInstance()},loadIconImgs:function(t,i){for(var n=t.length,s=[],o=!1,a=function(t,e){o||(s[t]=e,0===(n-=1)&&i(null,s))},r=function(){o||(i("err"),o=!0)},c=0;c<t.length;c++)(0,e.getImageWithRetry)({src:t[c],onSuccess:a.bind(null,c),onFail:r})},getOnChangePosFn:function(t){var i=this;return function(e){var n=e[0],s=e[1],o=i.data.iconData,a=o[t];a.left=n,a.top=s,o[t]=a,i.setData({iconData:o})}},getIconsStyleData:function(t){var i=this,e=this.data.imgRate;return this.movingItems=[],t.map((function(t,n){var s=t.id,o=t.size_2d,a=t.sprite_pos,r=t.init_pos,c=r[0]*e,h=r[1]*e;return i.movingItems.push([c,h]),{id:s,zIndex:n+1,bgPosLeft:-a[0]*e,bgPosTop:-a[1]*e,width:o[0]*e,height:o[1]*e,left:c,top:h}}))},onTouchStart:function(t){if(!this.data.requesting){var i=t.target.dataset.id,e=this.getEventPos(t),n=e[0],o=e[1];this.eventMotion=new s.default([n,o]),this.movingItem=this.iconInstancesMap[i]}},onTouchMove:function(t){if(!this.data.requesting&&this.movingItem){var i=this.getEventPos(t),e=i[0],n=i[1],s=this.eventMotion.move([e,n]);this.movingItem.checkMoveBoundary(s,!0)}},onTouchEnd:function(){var t=this;!this.data.requesting&&this.movingItem&&(this.movingItem=null,this.data.oneMotionVerify?this.verify():Object.keys(this.iconInstancesMap).forEach((function(i){t.iconInstancesMap[i].endMove()})))},refresh:function(){var t=this;this.data.requesting||this.getRefreshData((function(i){if(!t.isAbortAction()){var e=i.ret,n={0:function(){t.initElments(i,i.data)},default:function(){t.refreshMax()}},s=n.default;Object.keys(n).forEach((function(t){t==="".concat(e)&&(s=n[t])})),s()}}))},getRefreshData:function(t){var i=this;this.setData({requesting:!0}),this.changeCoverStatus("loading"),wx.request({timeout:15e3,method:"POST",header:{"content-type":"application/x-www-form-urlencoded"},url:"".concat(h,"/cap_union_new_getsig"),data:{sess:this.sess,sid:this.sid},success:function(e){if(!i.isAbortAction()){var n=e.data;t(n)}},fail:function(){i.isAbortAction()||i.changeCoverStatus("error")},complete:function(){i.setData({requesting:!1})}})},refreshMax:function(){this.initFromPrehandle()},reInitPos:function(){var t=this;this.setData({transitionClass:"transition-left"}),Object.keys(this.iconInstancesMap).forEach((function(i){t.iconInstancesMap[i].reInit()})),setTimeout((function(){t.setData({transitionClass:""})}),300)},verify:function(){var t=this;this.setData({requesting:!0});var i={0:function(i){t.verifySuccess(i)},50:function(){t.verifyFail()},9:function(){t.verifyFailRefresh()},12:function(){t.verifyError()},20:function(){t.sessionTimeout()},default:function(){t.sessionTimeout()}},e=[];Object.keys(this.iconInstancesMap).forEach((function(i){e=e.concat(t.iconInstancesMap[i].getReportData(t.data.imgRate))})),wx.request({timeout:15e3,method:"POST",url:"".concat(h,"/cap_union_new_verify"),header:{"content-type":"application/x-www-form-urlencoded"},data:{ans:JSON.stringify(e),sess:this.sess,sid:this.sid,uid:this.uid},success:function(e){if(!t.isAbortAction()){var n=e.data,s=n.errorCode,o=n.sess;t.sess=o;var a=i.default;Object.keys(i).forEach((function(t){t==="".concat(s)&&(a=i[t])})),setTimeout((function(){a(n)}),0)}},fail:function(){t.isAbortAction()||t.verifyHttpError()},complete:function(){t.setData({requesting:!1})}})},verifySuccess:function(t){var i=this,e=t.ticket,n=t.randstr;this.changeCoverStatus("success"),setTimeout((function(){i.callback({ret:0,ticket:e,randstr:n,bizState:i.bizState}),i.hideOverlay(),i.hidePopup()}),500)},verifyFail:function(){var t=this;this.showTip(this.data.languageChooser.getWord("c9")),this.reInitPos(),setTimeout((function(){t.hideTip()}),1500)},verifyFailRefresh:function(){var t=this;this.showTip(this.data.languageChooser.getWord("puzzle8")),this.refresh(),setTimeout((function(){t.hideTip()}),1500)},verifyError:function(){var t=this;this.changeCoverStatus("verifyError"),setTimeout((function(){t.refresh()}),1500)},verifyHttpError:function(){var t=this;this.changeCoverStatus("verifyError"),setTimeout((function(){t.refresh()}),1500)},sessionTimeout:function(){this.initFromPrehandle()},onError:function(t){this.hideEles(),"function"==typeof this.callback&&this.callback({ret:3,errorMessage:t,bizState:this.bizState})},hideEles:function(){this.hideLoading(),this.hidePopup(),this.hideOverlay()},close:function(){this.hideEles(),this.callback({ret:2})},getEventPos:function(t){var i=t.touches[0];return[i.clientX,i.clientY]},refreshLanguage:function(t){if(t!==this.data.curLanguage){t=t||"zh-cn";var i=this.data.languageChooser||new o.default(a.keys,a.all);i.init(t),this.setData({curLanguage:t,languageChooser:i})}},refreshText:function(){this.setData({securityTitle:this.data.languageChooser.getWord("c2"),loadingErrorText:this.data.languageChooser.getWord("c14"),verifySuccessText:this.data.languageChooser.getWord("c16"),verifyErrorText:this.data.languageChooser.getWord("puzzle9")})},resizeBtnHeight:function(t){this.setData({btnBarHeight:t})},destroy:function(){this.hideEles()},resizeStatusSize:function(){var t=this,i=4,e=0,n=0,s=function(){i>0||t.resizeBtnHeight(e-n)};this.getElRect("#popup",(function(t){i-=1,e=t.height,s()})),this.getElRect("#title",(function(t){i-=1,n+=t.height,s()})),this.getElRect("#instruction",(function(t){i-=1,n+=t.height,s()})),this.getElRect("#operationArea",(function(t){i-=1,n+=t.height,s()}))}},pageLifetimes:{resize:function(){var t=this;this.isAbortAction()||(this.onTouchEnd(),setTimeout((function(){t.resizeStatusSize(),t.setBgSize((function(){t.resizeIcons()}))}),20))}},lifetimes:{ready:function(){this.resizeStatusSize()}},behaviors:["wx://component-export",r.default],export:function(){return g.bind(null,this)}}),g.prototype.show=function(){this.successInit&&this.self.show({callback:this.callback,options:this.options})},g.prototype.destroy=function(){this.successInit&&this.self.destroy()}; 
 			}); 	require("components/captcha.js");
 		global.__wxRoute = '__plugin__/wx3acdde82f7cf0e6e/pages/hello-page';global.__wxRouteBegin = true; 	global.__wxAppCurrentFile__ = 'plugin-private://wx3acdde82f7cf0e6e/pages/hello-page.js';	define("pages/hello-page.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Page({data:{},onLoad:function(){console.log("This is a plugin page!")}}); 
 			}); 
	require("pages/hello-page.js");
 	
				global.publishDomainComponents({
			"plugin://wx3acdde82f7cf0e6e/captcha":"plugin-private://wx3acdde82f7cf0e6e/components/captcha","plugin://wx3acdde82f7cf0e6e/hello-page":"plugin-private://wx3acdde82f7cf0e6e/pages/hello-page"
	})
				module.exports = function() {
		return require('index.js')
	}
			});
	requirePlugin("plugin://wx3acdde82f7cf0e6e");
/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0 || [];
__WXML_GLOBAL__.ops_set.$gwx0=z;
__WXML_GLOBAL__.ops_init.$gwx0=true;
var nv_require=function(){var nnm={"m_./modules/account/pages/linkcar/linkcar.wxml:helper":np_0,"m_./modules/account/pages/logincar/logincar.wxml:helper":np_1,"m_./modules/account/pages/phoneauth/phoneauth.wxml:helper":np_2,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./modules/account/pages/linkcar/linkcar.wxml']={};
f_['./modules/account/pages/linkcar/linkcar.wxml']['helper'] =nv_require("m_./modules/account/pages/linkcar/linkcar.wxml:helper");
function np_0(){var nv_module={nv_exports:{}};var nv_isPhoneValid = (function (nv_phone){var nv_reg = nv_getRegExp('^1[\x5cd]{10}$','g');return(nv_reg.nv_test(nv_phone))});var nv_isCodeValid = (function (nv_code){var nv_reg = nv_getRegExp('^[\x5cd]{6}$','g');return(nv_reg.nv_test(nv_code))});var nv_linkBtnEnable = (function (nv_phone,nv_code){return(nv_isCodeValid(nv_code) && nv_isPhoneValid(nv_phone))});nv_module.nv_exports = ({nv_isPhoneValid:nv_isPhoneValid,nv_linkBtnEnable:nv_linkBtnEnable,nv_isCodeValid:nv_isCodeValid,});return nv_module.nv_exports;}

f_['./modules/account/pages/logincar/logincar.wxml']={};
f_['./modules/account/pages/logincar/logincar.wxml']['helper'] =nv_require("m_./modules/account/pages/logincar/logincar.wxml:helper");
function np_1(){var nv_module={nv_exports:{}};var nv_isPhoneValid = (function (nv_phone){var nv_reg = nv_getRegExp('^1[\x5cd]{10}$','g');return(nv_reg.nv_test(nv_phone))});var nv_isCodeValid = (function (nv_code){var nv_reg = nv_getRegExp('^[\x5cd]{6}$','g');return(nv_reg.nv_test(nv_code))});var nv_formatPhone = (function (nv_phone){var nv_arr = nv_phone.nv_split('');return(nv_arr.nv_slice(0,3).nv_join('') + '****' + nv_arr.nv_slice(7,11).nv_join(''))});var nv_phoneSetEnable = (function (nv_phone,nv_code){return(nv_isCodeValid(nv_code) && nv_isPhoneValid(nv_phone))});var nv_packageInfoMap = ({'nv_com.tencent.wecarflow':({nv_name:'爱趣听',nv_icon:'https://static.img.tai.qq.com/mp/account/logo/icon-wecarflow.png',nv_img:'./images/wecarflow.png',}),'nv_com.tencent.wecar':({nv_name:'随行',nv_icon:'https://static.img.tai.qq.com/mp/account/logo/icon-wecar.png',nv_img:'./images/wecar.png',}),'nv_com.tencent.wecar.karaoke':({nv_name:'全民k歌',nv_icon:'https://static.img.tai.qq.com/mp/account/logo/icon-wecar-karaoke.png',nv_img:'./images/karaoke.png',}),});var nv_getPackageInfo = (function (nv_packageName){return(nv_packageInfoMap[((nt_0=(nv_packageName),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))] || ({}))});nv_module.nv_exports = ({nv_isPhoneValid:nv_isPhoneValid,nv_formatPhone:nv_formatPhone,nv_phoneSetEnable:nv_phoneSetEnable,nv_getPackageInfo:nv_getPackageInfo,nv_isCodeValid:nv_isCodeValid,});return nv_module.nv_exports;}

f_['./modules/account/pages/phoneauth/phoneauth.wxml']={};
f_['./modules/account/pages/phoneauth/phoneauth.wxml']['helper'] =nv_require("m_./modules/account/pages/phoneauth/phoneauth.wxml:helper");
function np_2(){var nv_module={nv_exports:{}};var nv_isPhoneValid = (function (nv_phone){var nv_reg = nv_getRegExp('^1[\x5cd]{10}$','g');return(nv_reg.nv_test(nv_phone))});var nv_isCodeValid = (function (nv_code){var nv_reg = nv_getRegExp('^[\x5cd]{6}$','g');return(nv_reg.nv_test(nv_code))});var nv_formatPhone = (function (nv_phone){var nv_arr = nv_phone.nv_split('');return(nv_arr.nv_slice(0,3).nv_join('') + '****' + nv_arr.nv_slice(7,11).nv_join(''))});var nv_phoneSetEnable = (function (nv_phone,nv_code){return(nv_isCodeValid(nv_code) && nv_isPhoneValid(nv_phone))});var nv_packageInfoMap = ({'nv_com.tencent.wecarflow':({nv_name:'爱趣听',nv_icon:'https://static.img.tai.qq.com/mp/account/logo/icon-wecarflow.png',}),'nv_com.tencent.wecar':({nv_name:'随行',nv_icon:'https://static.img.tai.qq.com/mp/account/logo/icon-wecar.png',}),});var nv_getPackageInfo = (function (nv_packageName){return(nv_packageInfoMap[((nt_0=(nv_packageName),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))] || ({}))});nv_module.nv_exports = ({nv_isPhoneValid:nv_isPhoneValid,nv_formatPhone:nv_formatPhone,nv_phoneSetEnable:nv_phoneSetEnable,nv_getPackageInfo:nv_getPackageInfo,nv_isCodeValid:nv_isCodeValid,});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx0();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/account/components/bind-phone/BindPhoneReporter.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/classCallCheck"),r=require("../../../../@babel/runtime/helpers/createClass"),t=getApp({allowDefault:!0}),l=function(){return r((function r(){e(this,r)}),null,[{key:"report",value:function(e){return t.tms.getReporter().report({13:2,14:5,26:4,27:e})}}])}();l.actionCategory=4,l.actionEvents={WX:4001,user:4002},module.exports=l;
},{isPage:false,isComponent:false,currentFile:'modules/account/components/bind-phone/BindPhoneReporter.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/account/components/bind-phone/BindPhoneReporter.test.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("./BindPhoneReporter"))&&e.__esModule?e:{default:e};describe("BindPhoneReporter",(function(){test("it should report bind phone event correctly",(function(){var e=jest.fn();t.default.__set__("app",{tms:{getReporter:function(){return{report:e}}}});var r=t.default.__get__("app"),o=t.default.actionEvents.openFromTmplMsg;t.default.report(o),expect(r.tms.getReporter().report).lastCalledWith(expect.objectContaining({13:2,14:5,26:t.default.actionCategory,27:o}))}))}));
},{isPage:false,isComponent:false,currentFile:'modules/account/components/bind-phone/BindPhoneReporter.test.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/account/logic/Controller.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=l(require("../../../@babel/runtime/regenerator")),t=require("../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../@babel/runtime/helpers/classCallCheck"),a=require("../../../@babel/runtime/helpers/createClass"),u=l(require("./Model")),o=l(require("@tmsfe/tms-core")),c=l(require("@tmsfe/tms-runtime"));function l(e){return e&&e.__esModule?e:{default:e}}var s=getApp({allowDefault:!0}),i=s.tms.getLogManager(),d=s.tms.getRealtimeLogManager(),f=exports.default=function(){function l(){r(this,l)}return a(l,null,[{key:"showResult",value:function(e){var t=e.text,n=e.content,r=void 0===n?"":n,a=e.title,u="/modules/account/pages/showresult/showresult";u+="?title=".concat(void 0===a?"温馨提示":a,"&text=").concat(t,"&content=").concat(r),e.redirect?wx.redirectTo({url:u}):wx.navigateTo({url:u})}},{key:"report",value:function(e,t,n){return getApp({allowDefault:!0}).tms.getReporter().report({4:t,13:2,14:5,26:n,27:e})}},{key:"isIPX",value:function(){var e=wx.getSystemInfoSync();return!e||!e.model||-1!==e.model.search("iPhone X")||/unknown.*iphone/.test(e.model)}},{key:"getUserInfo",value:(f=n(e.default.mark((function n(){var r,a,o;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r={headImgUrl:"",nickname:"",phone:""},e.prev=1,e.next=4,l.getUserId();case 4:return a=e.sent,e.t0=t,e.t1=t({userId:a},r),e.next=9,u.default.queryUserInfo(a);case 9:e.t2=e.sent,r=(0,e.t0)(e.t1,e.t2),e.next=18;break;case 13:e.prev=13,e.t3=e.catch(1),o={name:"getUserInfo",param:{},err:e.t3},d.info(JSON.stringify(o)),i.log(o);case 18:return e.abrupt("return",r);case 19:case"end":return e.stop()}}),n,null,[[1,13]])}))),function(){return f.apply(this,arguments)})},{key:"checkAndUpdateUserInfo",value:(s=n(e.default.mark((function t(){var n;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,u.default.getIsUserDeleted();case 2:if(!(n=e.sent).deleted){e.next=7;break}c.default.login().then((function(e){var t="test"===o.default.getEnvInfo().appEnv?"userInfoTest":"userInfoFormal";return o.default.setAuthInfo(e),wx.setStorageSync(t,e),Promise.resolve(e)})),e.next=8;break;case 7:return e.abrupt("return",Promise.resolve(n));case 8:case"end":return e.stop()}}),t)}))),function(){return s.apply(this,arguments)})}]);var s,f}();f.ErrCodes=u.default.ErrCodes,f.query=u.default.query,f.unbind=u.default.unbind,f.getLinkedCarAccount=u.default.getLinkedCarAccount,f.getLinkStatus=u.default.getLinkStatus,f.getCachedLinkAccount=u.default.getCachedLinkAccount,f.getLinkCode=u.default.getLinkCode,f.sendSmsCode=u.default.sendSmsCode,f.linkAccount=u.default.linkAccount,f.linkTspAcct=u.default.linkTspAcct,f.unlinkAccount=u.default.unlinkAccount,f.unlinkAcct=u.default.unlinkAcct,f.request2=u.default.request2,f.getCars=u.default.getCars,f.getCurrentCar=u.default.getCurrentCar,f.requestSinan=u.default.requestSinan,f.getVAcctInfo=u.default.getVAcctInfo,f.linkAcct=u.default.linkAcct,f.updateUserInfo=u.default.updateUserInfo,f.getLoginStatus=u.default.getLoginStatus,f.getUserId=u.default.queryUserId,f.loginCar=u.default.loginCar,f.phoneCheck=u.default.phoneCheck,f.ClickTmplMsgReporter={actionCategory:5,actionEvents:{login:5001,linkAccount:5002,rmLinkAccount:5003,rmCarBind:5004}},f.LinkAccountReporter={actionCategory:2,actionEvents:{car:2001,miniPro:2002,login:2003}},f.LoginReporter={actionCategory:1,actionEvents:{openFromTmplMsg:1030,clickLoginBtn:1040,loginSucc:1050,loginFail:1060}},f.hidePhoneCenter=function(e){var t=e&&e.length;if(!t)return"";var n=Math.ceil(t/3),r=Math.floor((t-n)/2),a=t-n-r,u=e.substr(r,n).replace(/./g,"*"),o=e.substr(0,r),c=e.substr(-a);return"".concat(o).concat(u).concat(c)};
},{isPage:false,isComponent:false,currentFile:'modules/account/logic/Controller.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/account/logic/Model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e,n=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../@babel/runtime/helpers/createClass"),u=getApp({allowDefault:!0}),o=u.tms.getLogManager(),a={NET_ERR:-2,SERVER_ERR:10,OK:0,INVALID_PARAM:20,LINK_UNUSABLE:300,USER_LINKED:314,VUSER_LINKED:315};(exports.default=function(){function c(){r(this,c)}return t(c,null,[{key:"query",value:function(e,n){return new Promise((function(r,t){u.tms.createRequest().post("account/bindstatus",{wecarId:e,sceneId:n}).then((function(e){if(void 0===e.state)return o.log("/account/bindstatus 接口返回数据错误, ".concat(JSON.stringify(e))),void t(e);r(e)}))}))}},{key:"unbind",value:function(e){return c.requestSinan("account/unbindcar",{wecarId:e},"post")}},{key:"getLinkedCarAccount",value:function(e){return c.requestSinan("account/getlinkedvehicleuser",{wecarId:e},"post").then((function(r){return wx.setStorage({key:"linkedAccount",data:n({wecarId:e},r)}),r}))}},{key:"getLinkStatus",value:function(e,n,r){return c.requestSinan("account/getlinkstatus",{vUserId:n,linkCode:r,wecarId:e},"post")}},{key:"getCachedLinkAccount",value:function(){return wx.getStorageSync("linkedAccount")}},{key:"sendSmsCode",value:function(e,n){return c.requestSinan("acct/sendsms",{vUserId:n,wecarId:e},"post")}},{key:"getLinkCode",value:function(e,n){return c.requestSinan("account/sendsms",{vUserId:n,wecarId:e},"post")}},{key:"linkAccount",value:function(e,n,r,t,u,o){return c.requestSinan("account/linkvehicleuser",{vUserId:n,linkCode:t,wecarId:e,loginCode:o,smsCode:r,loginCar:!!u},"post")}},{key:"unlinkAccount",value:function(e,n){return c.requestSinan("account/unlinkvehicleuser",{vUserId:n,wecarId:e},"post").then((function(e){return wx.removeStorage({key:"linkedAccount"}),e}))}},{key:"unlinkAcct",value:function(e){return c.requestSinan("acct/unlinkacct",{vName:e},"post").then((function(e){return wx.removeStorage({key:"linkedAccount"}),e}))}},{key:"getCars",value:function(){return u.tms.getCarManager().getCarList()}},{key:"getCurrentCar",value:function(){var n=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},n=e;return n.wecar_id=n.wecarId,n.carnumber=n.plate,n.logo_url=n.v2CarLogoImg,n};return e?Promise.resolve(n(e)):c.getCars().then((function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];if(0===r.length)return e={};var t=wx.getStorageSync("appLaunchOptions")||{},u=t.query,o=void 0===u?{}:u,a=o.wecarId,c=void 0===a?"":a;return c&&r.some((function(e){return e.wecarId===c}))?(e=r.filter((function(e){return e.wecarId===c}))[0]||{},n(e)):(e=r[0]||{},n(e))}))}},{key:"requestSinan",value:function(e){var r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},t=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"post",o="get"===t?"get":"post",c=u.tms.createRequest();return c[o](e,r?n({},r):{}).then((function(e){return e&&e.errCode===a.OK?e.resData:Promise.reject(e)})).catch((function(e){var r=n({},e);return/request:fail/.test(r&&r.errMsg)&&(r.errCode=a.NET_ERR),Promise.reject(r)}))}},{key:"getVAcctInfo",value:function(e,n){if("string"!=typeof e||""===e){var r=new Error;return r.errCode=a.INVALID_PARAM,r.errMsg="车厂来源不合法",Promise.reject(r)}if("string"!=typeof n||""===n){var t=new Error;return t.errCode=a.INVALID_PARAM,t.errMsg="code不合法",Promise.reject(t)}return c.requestSinan("account/oem/info",{vehicleMaker:e,code:n},"get")}},{key:"linkAcct",value:function(e,n){if("string"!=typeof e||""===e){var r=new Error;return r.errCode=a.INVALID_PARAM,r.errMsg="车厂来源不合法",Promise.reject(r)}if("string"!=typeof n||""===n){var t=new Error;return t.errCode=a.INVALID_PARAM,t.errMsg="车厂账号ID不合法",Promise.reject(t)}return c.requestSinan("account/oem/link",{vehicleMaker:e,vUserId:n})}},{key:"linkTspAcct",value:function(e,n){return c.requestSinan("acct/linkacct",{wecarId:e,smsCode:n},"post")}},{key:"updateUserInfo",value:function(e){var r=e&&e.nickName,t="string"==typeof r?encodeURIComponent(r):"";return c.requestSinan("user/info",n(n({},e),{},{nickName:t}))}},{key:"getLoginStatus",value:function(e,n){var r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"0",t=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"",u=arguments.length>4&&void 0!==arguments[4]?arguments[4]:"",o=isNaN(r)?0:parseInt(r,10);return c.requestSinan("account/getloginstatus",{wecarId:e,loginCode:n,extraData:t,sceneType:o,ver:u})}},{key:"loginCar",value:function(e,n,r){var t=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"",u=arguments.length>4&&void 0!==arguments[4]?arguments[4]:"";return c.requestSinan("account/logincar",{wecarId:e,loginCode:n,extraData:t,sceneType:isNaN(r)?0:parseInt(r,10),ver:u})}},{key:"phoneCheck",value:function(e){return c.requestSinan("acct/phonecheck",{wecarId:e})}},{key:"queryUserId",value:function(){return u.tms.getLoginInfo().then((function(e){return e.userId}))}},{key:"queryUserInfo",value:function(e){return c.requestSinan("user/getinfo",{searchUserId:e})}},{key:"getIsUserDeleted",value:function(){return c.requestSinan("acct/isuserdeleted ",{})}}])}()).ErrCodes=a;
},{isPage:false,isComponent:false,currentFile:'modules/account/logic/Model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/account/logic/Model.test.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=n(require("../../../@babel/runtime/regenerator")),t=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=n(require("./Model"));function n(e){return e&&e.__esModule?e:{default:e}}var u=global.wx;describe("model.getLinkedCarAccount",(function(){test("调用getLinkedCarAccount时，应调用wx.setStorage",r(e.default.mark((function r(){var n;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=a.default.__get__("app"),a.default.__set__("app",t(t({},n),{},{tms:t(t({},n.tms),{},{createRequest:function(){return{post:function(){return Promise.resolve({errCode:0})}}}})})),"xxxxx",e.next=5,a.default.getLinkedCarAccount("xxxxx");case 5:expect(u.setStorage).toBeCalled();case 6:case"end":return e.stop()}}),r)})))),test("调用getCachedLinkAccount时，应调用wx.getStorageSync",r(e.default.mark((function t(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:a.default.getCachedLinkAccount(),expect(u.getStorageSync).toBeCalled();case 2:case"end":return e.stop()}}),t)})))),test("调用unlinkAccount时，应调用wx.removeStorage",r(e.default.mark((function r(){var n;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=a.default.__get__("app"),a.default.__set__("app",t(t({},n),{},{tms:t(t({},n.tms),{},{createRequest:function(){return{post:function(){return Promise.resolve({errCode:0})}}}})})),"xxxxx","12345",e.next=6,a.default.unlinkAccount("xxxxx","12345");case 6:expect(u.removeStorage).toBeCalled();case 7:case"end":return e.stop()}}),r)})))),test("调用getCars时，应调用app.tms.getCarManager",r(e.default.mark((function t(){var r;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=getApp(),e.next=3,a.default.getCars();case 3:expect(r.tms.getCarManager).toBeCalled();case 4:case"end":return e.stop()}}),t)})))),test("调用getCurrentCar时，应调用wx.getStorageSync",r(e.default.mark((function r(){var n;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=a.default.__get__("app"),a.default.__set__("app",t(t({},n),{},{tms:t(t({},n.tms),{},{getCarManager:function(){return{getCarList:function(){return Promise.resolve([])}}}})})),e.next=4,a.default.getCurrentCar();case 4:expect(u.getStorageSync).toBeCalled();case 5:case"end":return e.stop()}}),r)}))))}));
},{isPage:false,isComponent:false,currentFile:'modules/account/logic/Model.test.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/account/logic/UserPhone.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../@babel/runtime/helpers/typeof"),r=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/classCallCheck"),n=require("../../../@babel/runtime/helpers/createClass"),o=getApp({allowDefault:!0}),u=o.tms.createRequest(),s="",a=function(e){var r;switch(e){case-1:r="服务器错误";break;case 5:r="认证错误";break;case 100:r="手机号已被注册";break;case 150:r="请求太频繁";break;case 151:r="验证码错误";break;default:r=""}return r};exports.default=function(){function i(){t(this,i)}return n(i,null,[{key:"canModifyPhone",value:function(){return u.post("user/phone/inspect").then((function(e){return e&&0===e.errCode?e.resData:Promise.reject(e)}))}},{key:"getUserPhone",value:function(){return s?Promise.resolve(s):o.tms.getPhone().then((function(e){return i.setPhone(e),e}))}},{key:"getVerifyCode",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=wx.getStorageSync("userInfo")||{};return u.post("user/phone/authcode",{phone:e,checkUsed:!0,ticket:t.ticket,randstr:t.randstr,openId:n.openId}).then((function(e){var t=e.errCode;return 0===t?e:e?Promise.reject(r(r({},e),{},{errMsg:a(t)||"请稍后再试"})):Promise.reject(e)}))}},{key:"registerPhone",value:function(e,t){var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"",o=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"";return u.post("user/phone/regist",{isCipher:t?1:0,iv:n,phoneno:e,authcode:o}).then((function(n){var o=(n||{}).errCode;return 0===o?(t?i.setPhone(""):i.setPhone(e),n):n?Promise.reject(r(r({},n),{},{errMsg:a(o)||"注册失败"})):Promise.reject(n)}))}},{key:"modifyPhone",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";return u.post("user/phone/modify",{phoneno:e,authcode:t}).then((function(t){var n=(t||{}).errCode;return 0===n?(i.setPhone(e),t):t?Promise.reject(r(r({},t),{},{errMsg:a(n)||"修改失败"})):Promise.reject(t)}))}},{key:"setPhone",value:function(r){var t=e(r);if("string"!==t&&"number"!==t)throw new Error("Illeagal data type to set phone number: ".concat(t));s=String(r)}},{key:"getPhoneSync",value:function(){return s}}])}();
},{isPage:false,isComponent:false,currentFile:'modules/account/logic/UserPhone.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/account/logic/UserPhone.test.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../@babel/runtime/helpers/objectSpread2"),n=(e=require("./UserPhone"))&&e.__esModule?e:{default:e};describe("models/UserPhone test cases",(function(){describe("getUserPhone test cases",(function(){beforeEach((function(){n.default.setPhone("")})),test("it should return a rejected Promise if UserService.getPhone errors",(function(){var e={name:"mockErr"},o=n.default.__get__("app");n.default.__set__("app",t(t({},o),{},{tms:t(t({},o.tms),{},{getPhone:jest.fn().mockImplementation((function(){return Promise.reject(e)}))})}));var s=n.default.getUserPhone();expect(s).rejects.toBe(e)})),test("it should return cache phone number directly if cache exists",(function(){n.default.setPhone("1234567890");var e=n.default.getUserPhone();expect(e).resolves.toBe("1234567890")})),test("it should store phone after get user phone if no cached phone number",(function(){var e=n.default.__get__("app");n.default.__set__("app",t(t({},e),{},{tms:t(t({},e.tms),{},{getPhone:jest.fn().mockImplementation((function(){return Promise.resolve("123")}))})})),n.default.getUserPhone().then((function(e){expect(n.default.getPhoneSync()).toBe("123"),expect(e).toBe("123")}))}))})),describe("canModifyPhone test cases",(function(){test("it should return a rejected Promise if it fail to invoke api",(function(){var e={name:"mockErr"},o=n.default.__get__("API");n.default.__set__("API",t(t({},o),{},{post:jest.fn().mockImplementation((function(){return new Promise((function(t,n){return n(e)}))}))})),n.default.canModifyPhone().catch((function(t){expect(o.post).lastCalledWith("user/phone/inspect",{userId:"mockUserId"}),expect(t).toBe(e)}))})),test("it should return a rejected Promise if response error code is not OK",(function(){var e={errCode:-1},o=n.default.__get__("API");n.default.__set__("API",t(t({},o),{},{post:jest.fn().mockImplementation((function(){return new Promise((function(t){return t(e)}))}))})),n.default.canModifyPhone().catch((function(t){expect(o.post).lastCalledWith("user/phone/inspect",{userId:"mockUserId"}),expect(t).toBe(e)}))})),test("it should auth and send request to get user service info",(function(){var e={errCode:0,resData:["refuel","park"]},o=n.default.__get__("API");n.default.__set__("API",t(t({},o),{},{post:jest.fn().mockImplementation((function(){return new Promise((function(t){return t(e)}))}))})),n.default.canModifyPhone().then((function(t){expect(o.post).lastCalledWith("user/phone/inspect",{userId:"mockUserId"}),expect(t).toBe(e.resData)}))}))})),describe("setPhone test cases",(function(){test("it should throw Error if passed param is neither string nor number",(function(){expect((function(){return n.default.setPhone({})})).toThrow(/Illeagal data type to set phone number: /)})),test("it should set phone with the passed string type param",(function(){n.default.setPhone("123"),expect(n.default.getPhoneSync()).toBe("123")})),test("it should set phone with the passed number type param",(function(){n.default.setPhone(456),expect(n.default.getPhoneSync()).toBe(String(456))}))}))}));
},{isPage:false,isComponent:false,currentFile:'modules/account/logic/UserPhone.test.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/account/pages/acctinfo/logic/Controller.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=u(require("../../../../../@babel/runtime/regenerator")),r=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),t=require("../../../../../@babel/runtime/helpers/classCallCheck"),a=require("../../../../../@babel/runtime/helpers/createClass"),n=u(require("./Model"));function u(e){return e&&e.__esModule?e:{default:e}}var l=getApp({allowDefault:!0}).tms.getLogManager();exports.default=function(){return a((function e(){t(this,e)}),null,[{key:"getAcctList",value:(s=r(e.default.mark((function r(){var t,a,u,s;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t=[],e.prev=1,e.next=4,n.default.queryAcctList();case 4:a=e.sent,u=a.vehicleList,t=u||[],e.next=13;break;case 9:e.prev=9,e.t0=e.catch(1),s={name:"getAcctList",err:e.t0},l.log(s);case 13:return e.abrupt("return",t);case 14:case"end":return e.stop()}}),r,null,[[1,9]])}))),function(){return s.apply(this,arguments)})},{key:"getUserProfile",value:(u=r(e.default.mark((function r(){var t,a,u,s,c,i,o;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t={},e.prev=1,e.next=4,n.default.queryUserProfile();case 4:a=e.sent,u=a.headImgUrl,s=a.nickname,c=a.phone,i=a.userId,t.headImgUrl=u,t.nickName=s,t.phone=c,t.userId=i,e.next=19;break;case 15:e.prev=15,e.t0=e.catch(1),o={name:"getUserProfile",err:e.t0},l.log(o);case 19:return e.abrupt("return",t);case 20:case"end":return e.stop()}}),r,null,[[1,15]])}))),function(){return u.apply(this,arguments)})},{key:"doUpdateUserProfile",value:function(e){return n.default.updateUserProfile(e)}},{key:"getIsUserDeleted",value:function(){return n.default.getIsUserDeleted()}}]);var u,s}();
},{isPage:false,isComponent:false,currentFile:'modules/account/pages/acctinfo/logic/Controller.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/account/pages/acctinfo/logic/Model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../../../@babel/runtime/helpers/createClass");exports.default=function(){function r(){e(this,r)}return t(r,null,[{key:"doRequest",value:function(e,t,r){return getApp({allowDefault:!0}).tms.createRequest()[r](e,t).then((function(e){var t=e.errCode,r=e.resData;return 0!==t?Promise.reject(e):Promise.resolve(r)})).catch((function(e){return Promise.reject(e)}))}},{key:"queryAcctList",value:function(){return r.doRequest("acct/getacctlist",{},"post")}},{key:"queryUserProfile",value:function(){return r.doRequest("user/getinfo",{},"post")}},{key:"updateUserProfile",value:function(e){return r.doRequest("user/info",e,"post")}},{key:"getIsUserDeleted",value:function(){return r.doRequest("acct/isuserdeleted ",{},"post")}}])}();
},{isPage:false,isComponent:false,currentFile:'modules/account/pages/acctinfo/logic/Model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/account/pages/authafterexpired/entity.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../@babel/runtime/helpers/classCallCheck"),r=require("../../../../@babel/runtime/helpers/createClass"),t=getApp({allowDefault:!0}),n=t.tms.createRequest(),o=function(){return r((function r(){e(this,r)}),null,[{key:"refreshAuth",value:function(e){if(!e||"string"!=typeof e)throw new Error("Invalid sceneId param ".concat(e));return n.post("user/account/refreshauth",{sceneId:e}).then((function(e){return 0===e.errCode?Promise.resolve(e.resData):Promise.reject(e)}))}},{key:"queryUserInfo",value:function(e){return n.post("account/getloginstatus",{wecarId:e}).then((function(e){var r=e.errCode,t=e.resData;return 0!==r?Promise.reject(e):Promise.resolve(t)})).catch((function(e){return Promise.reject(e)}))}},{key:"getUserId",value:function(){return t.tms.getLoginInfo().then((function(e){return e.userId}))}},{key:"logoutCar",value:function(e){return n.post("acct/logoutcar",{wecarId:e}).then((function(e){var r=e.errCode,t=e.resData;return 0!==r?Promise.reject(e):Promise.resolve(t)})).catch((function(e){return Promise.reject(e)}))}}])}();o.ErrCode={MISMATCH_USERID:106,LINK_UNUSABLE:300};exports.default=o;
},{isPage:false,isComponent:false,currentFile:'modules/account/pages/authafterexpired/entity.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/account/pages/linkcar/logic/Controller.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=l(require("../../../../../@babel/runtime/regenerator")),t=require("../../../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../../../@babel/runtime/helpers/classCallCheck"),u=require("../../../../../@babel/runtime/helpers/createClass"),a=l(require("./Model")),o=l(require("../../../logic/Controller"));function l(e){return e&&e.__esModule?e:{default:e}}var c=exports.default=function(){function o(){n(this,o)}return u(o,null,[{key:"getUserId",value:function(){return a.default.queryUserId()}},{key:"formatAccountName",value:function(e){var t=e;return t?t.endsWith("账号")||(t="".concat(t,"账号")):t="车主账号",t}},{key:"getLinkStatus",value:function(e){return a.default.queryLinkStatus(e)}},{key:"preCheckWhenLink",value:function(e){return a.default.preCheckWhenLink(e)}},{key:"getUserInfo",value:(f=r(e.default.mark((function r(){var n,u,l;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={headImgUrl:"",nickname:"",phone:""},e.prev=1,e.next=4,o.getUserId();case 4:return u=e.sent,e.t0=t,e.t1=t({userId:u},n),e.next=9,a.default.queryUserInfo(u);case 9:e.t2=e.sent,n=(0,e.t0)(e.t1,e.t2),e.next=18;break;case 13:e.prev=13,e.t3=e.catch(1),l={name:"getUserInfo",param:{},err:e.t3},o.LOG.log(l),o.RTLOG.info(JSON.stringify(l));case 18:return e.abrupt("return",n);case 19:case"end":return e.stop()}}),r,null,[[1,13]])}))),function(){return f.apply(this,arguments)})},{key:"setUserInfo",value:(s=r(e.default.mark((function t(r,n){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",a.default.doSetUserInfo(r,n));case 1:case"end":return e.stop()}}),t)}))),function(e,t){return s.apply(this,arguments)})},{key:"getVerifyCode",value:function(e,t){return a.default.queryVerifyCode(e,t)}},{key:"getChannelConf",value:(c=r(e.default.mark((function t(r){var n,u;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={},e.prev=1,e.next=4,a.default.queryChannelConf(r);case 4:n=e.sent,e.next=12;break;case 7:e.prev=7,e.t0=e.catch(1),u={name:"getChannelConf",param:{wecarId:r},err:e.t0},o.LOG.log(u),o.RTLOG.info(JSON.stringify(u));case 12:return e.abrupt("return",n);case 13:case"end":return e.stop()}}),t,null,[[1,7]])}))),function(e){return c.apply(this,arguments)})},{key:"getLoginUserInfo",value:(l=r(e.default.mark((function t(r){var n,u,l,c,s;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={loginStatus:{},userInfo:{}},e.prev=1,e.next=4,a.default.queryLoginUserInfo(r);case 4:u=e.sent,l=u.loginStatus,c=u.userInfo,n.loginStatus=l,n.userInfo=c,e.next=16;break;case 11:e.prev=11,e.t0=e.catch(1),s={name:"getLoginUserInfo",param:{wecarId:r},err:e.t0},o.LOG.log(s),o.RTLOG.info(JSON.stringify(s));case 16:return e.abrupt("return",n);case 17:case"end":return e.stop()}}),t,null,[[1,11]])}))),function(e){return l.apply(this,arguments)})},{key:"loginCar",value:function(e,t){return a.default.doLoginCar(e,t)}},{key:"linkTspAcct",value:function(e,t,r,n){return a.default.linkTspAcct(e,t,r,n)}},{key:"getBmwLinkStatus",value:function(e){return a.default.getBmwLinkStatus(e)}},{key:"linkBmwAcct",value:function(e,t){return a.default.linkBmwAcct(e,t)}},{key:"logoutCar",value:function(e){return a.default.doLogoutCar(e)}}]);var l,c,s,f}();c.report=a.default.report,c.LOG=a.default.LOG,c.RTLOG=a.default.RTLOG,c.phoneCheck=o.default.phoneCheck;
},{isPage:false,isComponent:false,currentFile:'modules/account/pages/linkcar/logic/Controller.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/account/pages/linkcar/logic/Model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../../@babel/runtime/helpers/classCallCheck"),r=require("../../../../../@babel/runtime/helpers/createClass"),n=getApp({allowDefault:!0}),u=n.tms.createRequest(),o=exports.default=function(){function o(){t(this,o)}return r(o,null,[{key:"doRequest",value:function(t,r,n){return u[n](t,e({},r)).then((function(e){var t=e.errCode,r=e.resData;return 0!==t?Promise.reject(e):Promise.resolve(r)})).catch((function(e){return Promise.reject(e)}))}},{key:"queryUserId",value:function(){return n.tms.getLoginInfo().then((function(e){return e.userId}))}},{key:"queryLinkStatus",value:function(e){return o.doRequest("account/getlinkstatus",{wecarId:e},"post")}},{key:"preCheckWhenLink",value:function(e){return o.doRequest("acct/precheckwhenlink",{wecarId:e},"post")}},{key:"queryUserInfo",value:function(e){return o.doRequest("user/getinfo",{searchUserId:e},"post")}},{key:"queryVerifyCode",value:function(e,t){return o.doRequest("acct/sendsms",{vUserId:t,wecarId:e},"post")}},{key:"queryLoginUserInfo",value:function(e){return o.doRequest("acct/loginuserinfo",{wecarId:e},"post")}},{key:"queryChannelConf",value:function(e){return o.doRequest("acct/channelconf",{wecarId:e},"post")}},{key:"doSetUserInfo",value:function(e,t){return o.doRequest("user/info",{nickName:e,avatarUrl:t},"post")}},{key:"doLoginCar",value:function(e,t){return o.doRequest("acct/logincar",{wecarId:e,sceneId:t},"post")}},{key:"linkTspAcct",value:function(e,t,r,n){return o.doRequest("acct/linkacct",{wecarId:e,smsCode:t,smsAuth:r,sceneId:n},"post")}},{key:"getBmwLinkStatus",value:function(e){return o.doRequest("acct/bmwlinkstate",{channel:e},"post")}},{key:"linkBmwAcct",value:function(e,t){return o.doRequest("acct/linkbmwacct",{channel:e,vuserid:t},"post")}},{key:"doLogoutCar",value:function(e){return o.doRequest("acct/logoutcar",{wecarId:e},"post")}}])}();o.LOG=n.tms.getLogManager(),o.RTLOG=n.tms.getRealtimeLogManager(),o.report=n.tms.getReporter().report;
},{isPage:false,isComponent:false,currentFile:'modules/account/pages/linkcar/logic/Model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/account/pages/logincar/logic/Controller.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../../@babel/runtime/helpers/objectSpread2"),r=s(require("../../../../../@babel/runtime/regenerator")),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../../../@babel/runtime/helpers/classCallCheck"),a=require("../../../../../@babel/runtime/helpers/createClass"),u=s(require("./Model"));function s(e){return e&&e.__esModule?e:{default:e}}var o=exports.default=function(){function s(){n(this,s)}return a(s,null,[{key:"getUserId",value:function(){return u.default.queryUserId()}},{key:"getPhone",value:(g=t(r.default.mark((function e(){var t,n,a;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t="",e.prev=1,e.next=4,u.default.queryPhone();case 4:n=e.sent,t=n.phoneno,e.next=13;break;case 8:e.prev=8,e.t0=e.catch(1),a={name:"getPhone",param:{},err:e.t0},s.LOG.log(a),s.RTLOG.info(JSON.stringify(a));case 13:return e.abrupt("return",t);case 14:case"end":return e.stop()}}),e,null,[[1,8]])}))),function(){return g.apply(this,arguments)})},{key:"getUserInfo",value:(v=t(r.default.mark((function t(){var n,a,o;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return n={headImgUrl:"",nickname:"",phone:""},r.prev=1,r.next=4,s.getUserId();case 4:return a=r.sent,r.t0=e,r.t1=e({userId:a},n),r.next=9,u.default.queryUserInfo(a);case 9:r.t2=r.sent,n=(0,r.t0)(r.t1,r.t2),r.next=18;break;case 13:r.prev=13,r.t3=r.catch(1),o={name:"getUserInfo",param:{},err:r.t3},s.RTLOG.info(JSON.stringify(o)),s.LOG.log(o);case 18:return r.abrupt("return",n);case 19:case"end":return r.stop()}}),t,null,[[1,13]])}))),function(){return v.apply(this,arguments)})},{key:"getVerifyCode",value:function(e,r){return u.default.queryVerifyCode(e,r)}},{key:"registerPhone",value:function(e,r,t){return u.default.doRegisterPhone(e,r,t)}},{key:"getTaiQualify",value:(d=t(r.default.mark((function e(){var t,n,a,o,c;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t=!1,e.prev=1,n=wx.getStorageSync("taigift")||{},!((a=n.endTime)&&a>Date.now())){e.next=7;break}t=!0,e.next=11;break;case 7:return e.next=9,u.default.queryOrderCount();case 9:o=e.sent,t=o<=0;case 11:e.next=18;break;case 13:e.prev=13,e.t0=e.catch(1),c={name:"getChannelConf",param:{},err:e.t0},s.LOG.log(c),s.RTLOG.info(JSON.stringify(c));case 18:return e.abrupt("return",t);case 19:case"end":return e.stop()}}),e,null,[[1,13]])}))),function(){return d.apply(this,arguments)})},{key:"setPhone",value:function(e,r){return u.default.doSetPhone(e,r)}},{key:"getCarInfo",value:(p=t(r.default.mark((function e(t){var n,a;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={},e.prev=1,e.next=4,u.default.queryCarInfo(t);case 4:n=e.sent,e.next=12;break;case 7:e.prev=7,e.t0=e.catch(1),a={name:"getCarInfo",param:{wecarId:t},err:e.t0},s.LOG.log(a),s.RTLOG.info(JSON.stringify(a));case 12:return e.abrupt("return",n);case 13:case"end":return e.stop()}}),e,null,[[1,7]])}))),function(e){return p.apply(this,arguments)})},{key:"getChannelConf",value:(i=t(r.default.mark((function e(t){var n,a;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={},e.prev=1,e.next=4,u.default.queryChannelConf(t);case 4:n=e.sent,e.next=12;break;case 7:e.prev=7,e.t0=e.catch(1),a={name:"getChannelConf",param:{wecarId:t},err:e.t0},s.LOG.log(a),s.RTLOG.info(JSON.stringify(a));case 12:return e.abrupt("return",n);case 13:case"end":return e.stop()}}),e,null,[[1,7]])}))),function(e){return i.apply(this,arguments)})},{key:"getSubscribeStatus",value:(l=t(r.default.mark((function e(){var t,n,a;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t=!1,e.prev=1,e.next=4,u.default.querySubscribeStatus();case 4:n=e.sent,t=n.followStatus,e.next=13;break;case 8:e.prev=8,e.t0=e.catch(1),a={name:"getSubscribeStatus",param:{},err:e.t0},s.LOG.log(a),s.RTLOG.info(JSON.stringify(a));case 13:return e.abrupt("return",t);case 14:case"end":return e.stop()}}),e,null,[[1,8]])}))),function(){return l.apply(this,arguments)})},{key:"getLoginUserInfo",value:(f=t(r.default.mark((function e(t){var n,a,o,c,f;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={loginStatus:{},userInfo:{}},e.prev=1,e.next=4,u.default.queryLoginUserInfo(t);case 4:a=e.sent,o=a.loginStatus,c=a.userInfo,n.loginStatus=o,n.userInfo=c,e.next=16;break;case 11:e.prev=11,e.t0=e.catch(1),f={name:"getSubscribeStatus",param:{wecarId:t},err:e.t0},s.LOG.log(f),s.RTLOG.info(JSON.stringify(f));case 16:return e.abrupt("return",n);case 17:case"end":return e.stop()}}),e,null,[[1,11]])}))),function(e){return f.apply(this,arguments)})},{key:"loginCar",value:function(e,r){return u.default.doLoginCar(e,r)}},{key:"setUserInfo",value:(c=t(r.default.mark((function e(t,n){return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",u.default.doSetUserInfo(t,n));case 1:case"end":return e.stop()}}),e)}))),function(e,r){return c.apply(this,arguments)})},{key:"getCodeInfo",value:(o=t(r.default.mark((function e(t){var n,a,o,c;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={extraData:""},e.prev=1,e.next=4,u.default.doGetCodeInfo(t);case 4:a=e.sent,o=a.extraData,n.extraData=o,e.next=14;break;case 9:e.prev=9,e.t0=e.catch(1),c={name:"getCodeInfo",param:{sceneId:t},err:e.t0},s.LOG.log(c),s.RTLOG.info(JSON.stringify(c));case 14:return e.abrupt("return",n);case 15:case"end":return e.stop()}}),e,null,[[1,9]])}))),function(e){return o.apply(this,arguments)})}]);var o,c,f,l,i,p,d,v,g}();o.report=u.default.report,o.LOG=u.default.LOG,o.RTLOG=u.default.RTLOG;
},{isPage:false,isComponent:false,currentFile:'modules/account/pages/logincar/logic/Controller.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/account/pages/logincar/logic/Model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../../../@babel/runtime/helpers/createClass"),u=getApp({allowDefault:!0}),n={wxbd56b62a13d242d2:"wx8328f7e3b01ba169",wx735359beafd78b9f:"wx29d15d946a7f2351"}[u.tms.getEnvInfo().wxAppId],r=exports.default=function(){function r(){e(this,r)}return t(r,null,[{key:"doRequest",value:function(e,t,n){return u.tms.createRequest()[n](e,t).then((function(e){var t=e.errCode,u=e.resData;return 0!==t?Promise.reject(e):Promise.resolve(u)})).catch((function(e){return Promise.reject(e)}))}},{key:"queryUserId",value:function(){return u.tms.getLoginInfo().then((function(e){return e.userId}))}},{key:"queryPhone",value:function(){return r.doRequest("user/phone/fetch",{},"post")}},{key:"queryUserInfo",value:function(e){return r.doRequest("user/getinfo",{searchUserId:e},"post")}},{key:"queryVerifyCode",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},u=wx.getStorageSync("userInfo")||{};return r.doRequest("user/phone/authcode",{phone:e,checkUsed:!0,ticket:t.ticket,randstr:t.randstr,openId:u.openId},"post")}},{key:"doRegisterPhone",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",u=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"";return r.doRequest("user/phone/regist",{isCipher:1,iv:t,phoneno:e,authcode:u},"post")}},{key:"querySubscribeStatus",value:function(){return r.doRequest("user/official/followstatus",{appId:n},"post")}},{key:"queryLoginUserInfo",value:function(e){return r.doRequest("acct/loginuserinfo",{wecarId:e},"post")}},{key:"queryChannelConf",value:function(e){return r.doRequest("acct/channelconf",{wecarId:e},"post")}},{key:"queryCarInfo",value:function(e){return r.doRequest("car/getbasicinfo",{wecarId:e},"post")}},{key:"doSetPhone",value:function(e,t){return r.doRequest("user/phone/modify",{phoneno:e,authcode:t},"post")}},{key:"doSetUserInfo",value:function(e,t){return r.doRequest("user/info",{nickName:e,avatarUrl:t},"post")}},{key:"queryOrderCount",value:function(){return r.doRequest("user/order/countv2",{types:[{bussClassify:1,status:[3,5,6,7,8,9,11,21,22]},{bussClassify:3,status:[3,5,6,7,8,11,31,32,34]},{bussClassify:6,status:[3,5,6,7,8]},{bussClassify:7,status:[3,5]},{bussClassify:9,status:[3,5,6,7,8,11]},{bussClassify:12,status:[1,2,3,5,21,22]},{bussClassify:53,status:[1,2,3,5,6,7,8,9,11,31]}]},"get").then((function(e){return((null==e?void 0:e.count)||[]).reduce((function(e,t){return{count:e.count+t.count}}),{count:0}).count}))}},{key:"doLoginCar",value:function(e,t){return r.doRequest("acct/logincar",{wecarId:e,sceneId:t},"post")}},{key:"doGetCodeInfo",value:function(e){return r.doRequest("acct/getcodeinfo",{sceneId:e},"post")}}])}();r.LOG=u.tms.getLogManager(),r.RTLOG=u.tms.getRealtimeLogManager(),r.report=u.tms.getReporter().report;
},{isPage:false,isComponent:false,currentFile:'modules/account/pages/logincar/logic/Model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/account/pages/logoffstatus/logic/Controller.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e,t=require("../../../../../@babel/runtime/helpers/classCallCheck"),r=require("../../../../../@babel/runtime/helpers/createClass"),l=(e=require("./Model"))&&e.__esModule?e:{default:e};getApp({allowDefault:!0}).tms.getLogManager(),exports.default=function(){return r((function e(){t(this,e)}),null,[{key:"getIsUserDeleted",value:function(){return l.default.getIsUserDeleted()}}])}();
},{isPage:false,isComponent:false,currentFile:'modules/account/pages/logoffstatus/logic/Controller.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/account/pages/logoffstatus/logic/Model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../../../@babel/runtime/helpers/createClass");exports.default=function(){function r(){e(this,r)}return t(r,null,[{key:"doRequest",value:function(e,t,r){return getApp({allowDefault:!0}).tms.createRequest()[r](e,t).then((function(e){var t=e.errCode,r=e.resData;return 0!==t?Promise.reject(e):Promise.resolve(r)})).catch((function(e){return Promise.reject(e)}))}},{key:"getIsUserDeleted",value:function(){return r.doRequest("acct/isuserdeleted ",{},"post")}}])}();
},{isPage:false,isComponent:false,currentFile:'modules/account/pages/logoffstatus/logic/Model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/account/pages/phoneauth/logic/Controller.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=o(require("../../../../../@babel/runtime/regenerator")),r=require("../../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../../../@babel/runtime/helpers/classCallCheck"),a=require("../../../../../@babel/runtime/helpers/createClass"),u=o(require("./Model"));function o(e){return e&&e.__esModule?e:{default:e}}var s=exports.default=function(){function o(){n(this,o)}return a(o,null,[{key:"getUserInfo",value:(c=t(e.default.mark((function t(){var n,a;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={headImgUrl:"",nickname:"",phone:""},e.prev=1,e.t0=r,e.t1=r({},n),e.next=6,u.default.queryUserInfo();case 6:e.t2=e.sent,n=(0,e.t0)(e.t1,e.t2),e.next=14;break;case 10:e.prev=10,e.t3=e.catch(1),a={name:"getUserInfo",param:{},err:e.t3},o.LOG.log(a);case 14:return e.abrupt("return",n);case 15:case"end":return e.stop()}}),t,null,[[1,10]])}))),function(){return c.apply(this,arguments)})},{key:"setPhone",value:function(e,r){return u.default.doSetPhone(e,r)}},{key:"getVerifyCode",value:function(e,r){return u.default.queryVerifyCode(e,r)}},{key:"registerPhone",value:function(e,r,t){return u.default.doRegisterPhone(e,r,t)}},{key:"notifyPhoneChange",value:(l=t(e.default.mark((function r(t,n,a,s){var l;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,u.default.doNotifyPhoneChange(t,n,a,s);case 3:e.next=9;break;case 5:e.prev=5,e.t0=e.catch(0),l={name:"notifyPhoneChange",param:{scene:t,wecarId:n,packageName:a},err:e.t0},o.LOG.log(l);case 9:case"end":return e.stop()}}),r,null,[[0,5]])}))),function(e,r,t,n){return l.apply(this,arguments)})},{key:"getLoginUserInfo",value:(s=t(e.default.mark((function r(t){var n,a,s,l,c;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={loginStatus:{},userInfo:{}},e.prev=1,e.next=4,u.default.queryLoginUserInfo(t);case 4:a=e.sent,s=a.loginStatus,l=a.userInfo,n.loginStatus=s,n.userInfo=l,e.next=15;break;case 11:e.prev=11,e.t0=e.catch(1),c={name:"getSubscribeStatus",param:{wecarId:t},err:e.t0},o.LOG.log(c);case 15:return e.abrupt("return",n);case 16:case"end":return e.stop()}}),r,null,[[1,11]])}))),function(e){return s.apply(this,arguments)})}]);var s,l,c}();s.report=u.default.report,s.LOG=u.default.LOG;
},{isPage:false,isComponent:false,currentFile:'modules/account/pages/phoneauth/logic/Controller.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/account/pages/phoneauth/logic/Model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../../../@babel/runtime/helpers/createClass"),r=getApp({allowDefault:!0}),o=exports.default=function(){function o(){e(this,o)}return t(o,null,[{key:"doRequest",value:function(e,t,o){return r.tms.createRequest()[o](e,t).then((function(e){var t=e.errCode,r=e.resData;return 0!==t?Promise.reject(e):Promise.resolve(r)})).catch((function(e){return Promise.reject(e)}))}},{key:"queryUserInfo",value:function(){return o.doRequest("user/getinfo",{},"post")}},{key:"queryVerifyCode",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},r=wx.getStorageSync("userInfo")||{};return o.doRequest("user/phone/authcode",{phone:e,checkUsed:!0,ticket:t.ticket,randstr:t.randstr,openId:r.openId},"post")}},{key:"doRegisterPhone",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"";return o.doRequest("user/phone/regist",{isCipher:1,iv:t,phoneno:e,authcode:r},"post")}},{key:"doNotifyPhoneChange",value:function(e,t,r,n){return o.doRequest("acct/notifyphonechange",{sceneId:e,wecarId:t,packageName:r,state:n},"post")}},{key:"queryLoginUserInfo",value:function(e){return o.doRequest("acct/loginuserinfo",{wecarId:e},"post")}},{key:"doSetPhone",value:function(e,t){return o.doRequest("user/phone/modify",{phoneno:e,authcode:t},"post")}}])}();o.LOG=r.tms.getLogManager(),o.report=r.tms.getReporter().report;
},{isPage:false,isComponent:false,currentFile:'modules/account/pages/phoneauth/logic/Model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/account/utils/util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={throttle:function(t,l){null!=l&&null!=l||(l=1500);var n=null;return function(){var u=+new Date;(u-n>l||!n)&&(n=u,t.apply(this,arguments))}}};
},{isPage:false,isComponent:false,currentFile:'modules/account/utils/util.js'});