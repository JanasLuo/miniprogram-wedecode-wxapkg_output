	var __wxAppConsole__ = console;definePlugin("plugin://wx63af045606be281d", function(define, require, module, exports, global, wx, App, Page, Component, Behavior, getApp, getCurrentPages, console, requireMiniProgram, WXWebAssembly, __wxCodeSpace__) {            var __vd_version_info__=__vd_version_info__||{};            if (typeof console === 'undefined') {console=__wxAppConsole__; };			
			/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx_wx63af045606be281d=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx_wx63af045606be281d:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx_wx63af045606be281d || [];
__WXML_GLOBAL__.ops_set.$gwx_wx63af045606be281d=z;
__WXML_GLOBAL__.ops_init.$gwx_wx63af045606be281d=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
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

				global.__wxAppCode__['plugin-private://wx63af045606be281d/package.json'] = {"name":"plugin","version":"1.0.0","description":"","main":"index.js","scripts":{"test":"echo \"Error: no test specified\" \x26\x26 exit 1","build":"webpack","obfuscatorPlugin":"npx javascript-obfuscator ${WORKSPACE}'/plugin/dist/turing_plugin.js' --target 'browser-no-eval' --compact true --disable-console-output false --debug-protection false --debug-protection-interval 0 --transform-object-keys true --rename-globals true --rotate-string-array true --identifier-names-generator 'mangled' --string-array true --string-array-encoding 'base64' --string-array-threshold 0.75 --control-flow-flattening false --source-map true --output ${WORKSPACE}'/plugin/dist/turing_plugin-obfuscator.js'","obfuscatorPluginLocal":"npx javascript-obfuscator './dist/turing_plugin.js' --target 'browser-no-eval' --compact true --disable-console-output false --debug-protection false --debug-protection-interval 0 --transform-object-keys true --rename-globals true --rotate-string-array true --identifier-names-generator 'mangled' --string-array true --string-array-encoding 'base64' --string-array-threshold 0.75 --control-flow-flattening false --source-map true --output './dist/turing_plugin-obfuscator.js'"},"keywords":[],"author":"","license":"ISC","devDependencies":{"@babel/core":"^7.21.0","@babel/preset-env":"^7.20.2","babel-loader":"^9.1.2","javascript-obfuscator":"^2.19.1","terser-webpack-plugin":"^5.3.6","webpack":"^5.75.0","webpack-cli":"^5.0.1","webpack-obfuscator":"^3.3.0"},"__warning__":"invalid page.json [\"name\"]、page.json [\"version\"]、page.json [\"description\"]、page.json [\"main\"]、page.json [\"scripts\"]、page.json [\"keywords\"]、page.json [\"author\"]、page.json [\"license\"]、page.json [\"devDependencies\"]"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx63af045606be281d/package.wxml'] = [$gwx_wx63af045606be281d, './package.wxml' ];else global.__wxAppCode__['plugin-private://wx63af045606be281d/package.wxml'] = $gwx_wx63af045606be281d( './package.wxml' );
		global.__wxAppCode__['plugin-private://wx63af045606be281d/plugin.json'] = {"main":"index.js"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx63af045606be281d/plugin.wxml'] = [$gwx_wx63af045606be281d, './plugin.wxml' ];else global.__wxAppCode__['plugin-private://wx63af045606be281d/plugin.wxml'] = $gwx_wx63af045606be281d( './plugin.wxml' );
	
				define("@babel/runtime/helpers/asyncToGenerator.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function asyncGeneratorStep(n,e,r,t,o,a,c){try{var i=n[a](c),u=i.value}catch(n){return void r(n)}i.done?e(u):Promise.resolve(u).then(t,o)}function _asyncToGenerator(n){return function(){var e=this,r=arguments;return new Promise(function(t,o){var a=n.apply(e,r);function c(n){asyncGeneratorStep(a,t,o,c,i,"next",n)}function i(n){asyncGeneratorStep(a,t,o,c,i,"throw",n)}c(void 0)})}}module.exports=_asyncToGenerator; 
 			}); 
		define("@babel/runtime/helpers/classCallCheck.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _classCallCheck(instance, Constructor) {
  if (!(instance instanceof Constructor)) {
    throw new TypeError("Cannot call a class as a function");
  }
}

module.exports = _classCallCheck; 
 			}); 
		define("@babel/runtime/helpers/createClass.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _defineProperties(e,r){for(var t=0;t<r.length;t++){var n=r[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}function _createClass(e,r,t){return r&&_defineProperties(e.prototype,r),t&&_defineProperties(e,t),e}module.exports=_createClass; 
 			}); 
		define("@babel/runtime/helpers/interopRequireDefault.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _interopRequireDefault(obj) {
  return obj && obj.__esModule ? obj : {
    default: obj
  };
}

module.exports = _interopRequireDefault; 
 			}); 
		define("@babel/runtime/helpers/interopRequireWildcard.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _interopRequireWildcard(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var t in e)if(Object.prototype.hasOwnProperty.call(e,t)){var o=Object.defineProperty&&Object.getOwnPropertyDescriptor?Object.getOwnPropertyDescriptor(e,t):{};o.get||o.set?Object.defineProperty(r,t,o):r[t]=e[t]}return r.default=e,r}module.exports=_interopRequireWildcard; 
 			}); 
		define("@babel/runtime/helpers/typeof.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _typeof2(o){return(_typeof2="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(o){return typeof o}:function(o){return o&&"function"==typeof Symbol&&o.constructor===Symbol&&o!==Symbol.prototype?"symbol":typeof o})(o)}function _typeof(o){return"function"==typeof Symbol&&"symbol"===_typeof2(Symbol.iterator)?module.exports=_typeof=function(o){return _typeof2(o)}:module.exports=_typeof=function(o){return o&&"function"==typeof Symbol&&o.constructor===Symbol&&o!==Symbol.prototype?"symbol":_typeof2(o)},_typeof(o)}module.exports=_typeof; 
 			}); 
		define("@babel/runtime/regenerator.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
!function(t){"use strict";var r,e=Object.prototype,n=e.hasOwnProperty,o="function"==typeof Symbol?Symbol:{},i=o.iterator||"@@iterator",a=o.asyncIterator||"@@asyncIterator",c=o.toStringTag||"@@toStringTag",u="object"==typeof module,h=t.regeneratorRuntime;if(h)u&&(module.exports=h);else{(h=t.regeneratorRuntime=u?module.exports:{}).wrap=w;var f="suspendedStart",s="suspendedYield",l="executing",p="completed",y={},v={};v[i]=function(){return this};var d=Object.getPrototypeOf,g=d&&d(d(P([])));g&&g!==e&&n.call(g,i)&&(v=g);var m=b.prototype=x.prototype=Object.create(v);E.prototype=m.constructor=b,b.constructor=E,b[c]=E.displayName="GeneratorFunction",h.isGeneratorFunction=function(t){var r="function"==typeof t&&t.constructor;return!!r&&(r===E||"GeneratorFunction"===(r.displayName||r.name))},h.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,b):(t.__proto__=b,c in t||(t[c]="GeneratorFunction")),t.prototype=Object.create(m),t},h.awrap=function(t){return{__await:t}},_(j.prototype),j.prototype[a]=function(){return this},h.AsyncIterator=j,h.async=function(t,r,e,n){var o=new j(w(t,r,e,n));return h.isGeneratorFunction(r)?o:o.next().then(function(t){return t.done?t.value:o.next()})},_(m),m[c]="Generator",m[i]=function(){return this},m.toString=function(){return"[object Generator]"},h.keys=function(t){var r=[];for(var e in t)r.push(e);return r.reverse(),function e(){for(;r.length;){var n=r.pop();if(n in t)return e.value=n,e.done=!1,e}return e.done=!0,e}},h.values=P,N.prototype={constructor:N,reset:function(t){if(this.prev=0,this.next=0,this.sent=this._sent=r,this.done=!1,this.delegate=null,this.method="next",this.arg=r,this.tryEntries.forEach(G),!t)for(var e in this)"t"===e.charAt(0)&&n.call(this,e)&&!isNaN(+e.slice(1))&&(this[e]=r)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(t){if(this.done)throw t;var e=this;function o(n,o){return c.type="throw",c.arg=t,e.next=n,o&&(e.method="next",e.arg=r),!!o}for(var i=this.tryEntries.length-1;i>=0;--i){var a=this.tryEntries[i],c=a.completion;if("root"===a.tryLoc)return o("end");if(a.tryLoc<=this.prev){var u=n.call(a,"catchLoc"),h=n.call(a,"finallyLoc");if(u&&h){if(this.prev<a.catchLoc)return o(a.catchLoc,!0);if(this.prev<a.finallyLoc)return o(a.finallyLoc)}else if(u){if(this.prev<a.catchLoc)return o(a.catchLoc,!0)}else{if(!h)throw new Error("try statement without catch or finally");if(this.prev<a.finallyLoc)return o(a.finallyLoc)}}}},abrupt:function(t,r){for(var e=this.tryEntries.length-1;e>=0;--e){var o=this.tryEntries[e];if(o.tryLoc<=this.prev&&n.call(o,"finallyLoc")&&this.prev<o.finallyLoc){var i=o;break}}i&&("break"===t||"continue"===t)&&i.tryLoc<=r&&r<=i.finallyLoc&&(i=null);var a=i?i.completion:{};return a.type=t,a.arg=r,i?(this.method="next",this.next=i.finallyLoc,y):this.complete(a)},complete:function(t,r){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&r&&(this.next=r),y},finish:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.finallyLoc===t)return this.complete(e.completion,e.afterLoc),G(e),y}},catch:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.tryLoc===t){var n=e.completion;if("throw"===n.type){var o=n.arg;G(e)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(t,e,n){return this.delegate={iterator:P(t),resultName:e,nextLoc:n},"next"===this.method&&(this.arg=r),y}}}function w(t,r,e,n){var o=r&&r.prototype instanceof x?r:x,i=Object.create(o.prototype),a=new N(n||[]);return i._invoke=function(t,r,e){var n=f;return function(o,i){if(n===l)throw new Error("Generator is already running");if(n===p){if("throw"===o)throw i;return F()}for(e.method=o,e.arg=i;;){var a=e.delegate;if(a){var c=O(a,e);if(c){if(c===y)continue;return c}}if("next"===e.method)e.sent=e._sent=e.arg;else if("throw"===e.method){if(n===f)throw n=p,e.arg;e.dispatchException(e.arg)}else"return"===e.method&&e.abrupt("return",e.arg);n=l;var u=L(t,r,e);if("normal"===u.type){if(n=e.done?p:s,u.arg===y)continue;return{value:u.arg,done:e.done}}"throw"===u.type&&(n=p,e.method="throw",e.arg=u.arg)}}}(t,e,a),i}function L(t,r,e){try{return{type:"normal",arg:t.call(r,e)}}catch(t){return{type:"throw",arg:t}}}function x(){}function E(){}function b(){}function _(t){["next","throw","return"].forEach(function(r){t[r]=function(t){return this._invoke(r,t)}})}function j(t){var r;this._invoke=function(e,o){function i(){return new Promise(function(r,i){!function r(e,o,i,a){var c=L(t[e],t,o);if("throw"!==c.type){var u=c.arg,h=u.value;return h&&"object"==typeof h&&n.call(h,"__await")?Promise.resolve(h.__await).then(function(t){r("next",t,i,a)},function(t){r("throw",t,i,a)}):Promise.resolve(h).then(function(t){u.value=t,i(u)},function(t){return r("throw",t,i,a)})}a(c.arg)}(e,o,r,i)})}return r=r?r.then(i,i):i()}}function O(t,e){var n=t.iterator[e.method];if(n===r){if(e.delegate=null,"throw"===e.method){if(t.iterator.return&&(e.method="return",e.arg=r,O(t,e),"throw"===e.method))return y;e.method="throw",e.arg=new TypeError("The iterator does not provide a 'throw' method")}return y}var o=L(n,t.iterator,e.arg);if("throw"===o.type)return e.method="throw",e.arg=o.arg,e.delegate=null,y;var i=o.arg;return i?i.done?(e[t.resultName]=i.value,e.next=t.nextLoc,"return"!==e.method&&(e.method="next",e.arg=r),e.delegate=null,y):i:(e.method="throw",e.arg=new TypeError("iterator result is not an object"),e.delegate=null,y)}function k(t){var r={tryLoc:t[0]};1 in t&&(r.catchLoc=t[1]),2 in t&&(r.finallyLoc=t[2],r.afterLoc=t[3]),this.tryEntries.push(r)}function G(t){var r=t.completion||{};r.type="normal",delete r.arg,t.completion=r}function N(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(k,this),this.reset(!0)}function P(t){if(t){var e=t[i];if(e)return e.call(t);if("function"==typeof t.next)return t;if(!isNaN(t.length)){var o=-1,a=function e(){for(;++o<t.length;)if(n.call(t,o))return e.value=t[o],e.done=!1,e;return e.value=r,e.done=!0,e};return a.next=a}}return{next:F}}function F(){return{value:r,done:!0}}}(function(){return this||"object"==typeof self&&self}()||Function("return this")()); 
 			}); 
		define("api/comm/local.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../utils/util"),e=require("../utils/uuid.js").UUIDjs,r=require("../utils/murmurhash2");module.exports={getUUID:function(r,n,i){var o=wx.getStorageSync(r);return t.isEmpty(o)&&(wx.removeStorageSync(n),wx.removeStorageSync(i),o=e.create().toString().split("-").join(""),wx.setStorageSync(r,o)),o},cacheError:function(t,e){var r;try{(r=wx.getStorageSync("__TURING_ERROR")||{})[t]=e+"",wx.setStorageSync("__TURING_ERROR",r)}catch(t){}},getErrors:function(){var t;try{(t=wx.getStorageSync("__TURING_ERROR"))&&wx.removeStorageSync("__TURING_ERROR")}catch(t){}return t},getLocal:function(t){return wx.getStorageSync(t)},setLocal:function(e,r){t.isEmpty(e)||wx.setStorageSync(e,r)},delLocal:function(e){t.isEmpty(e)||wx.removeStorage({key:e})},tTokenKey:function(t){return t+r.hash32("__TURING_TOKEN",0).toString(16)},rTokenKey:function(t){return t+r.hash32("__RISK_TOKEN",0).toString(16)},tPunishKey:function(t){return{timesk:t+r.hash32("key_turing_times_limit",0).toString(16),faildk:t+r.hash32("key_turing_faild_limit",0).toString(16)}},ticketKey:function(t){return t+"bd7dcc4c"},uidKey:function(t){return t+"f1fe7b11"},dTokenKey:function(t){return t+"d29118e0"},generateReqId:function(){return e.create().toString()},ctrFlagKey:function(t){return t+"97717caf"},buildLocalStorageKey:function(t,e){return t+e}}; 
 			}); 
		define("api/comm/packet.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireWildcard");Object.defineProperty(exports,"__esModule",{value:!0}),exports.encryptFeature=u,exports.encryptReqPacket=function(e,r,t,a){var s=Date.now(),o=u(t,"01303975070694866490574863106155",!1),c=(0,n.getLocal)(a),l=1;if((0,i.isEmpty)(c)){c=u(o,s-(s+288e5)%864e5),l=0}return{req:{content:e=u(e=JSON.stringify(e),o,!1),channel:r+"",token:c,version:"1",type:l+"",timestamp:s+""}}};var r=e(require("../utils/xxtea_new")),t=e(require("../utils/base64")),i=require("../utils/util"),n=require("./local");function u(e,n,u){if((0,i.isEmpty)(e))return e;u&&(e=e+"_"+(new Date).valueOf());var a=r.encrypt(e+"",n+"");return t.base64Encode(a)} 
 			}); 
		define("api/comm/proxy.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault");Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=e(require("../../@babel/runtime/helpers/classCallCheck")),n=e(require("../../@babel/runtime/helpers/createClass")),l=require("../statis/statis.js").default,a=require("../comm/rcode.js"),i={Handle:function(){function e(n,l){(0,t.default)(this,e),this.tag=n,this.statisName=l,this.p=null,this.queue=[]}return(0,n.default)(e,[{key:"_enqueue",value:function(e){this.queue.push(e)}},{key:"_dequeue",value:function(){return this.queue.shift()}},{key:"_getStatisHandle",value:function(e,t){return t?new l.Handle(e,this.statisName,t):null}},{key:"handleBizStartCallback",value:function(e,t){try{null!=e&&e.handleBizStart(t)}catch(e){}}},{key:"handleBizEndCallback",value:function(e,t,n){try{null!=t&&t.handleBizEnd(e,n)}catch(e){}}},{key:"_build",value:function(e){var t=this;if(!e)return null;var n=e.callback,l=e.bizImplement,i=e.channel,u=e.isStatis,r=e.timeout;return new Promise((function(e){var s=t._getStatisHandle(i,u);t.handleBizStartCallback(l,s);try{var c=setTimeout((function(){null!=l&&l.handleTimeout((function(t){e({bizImpl:l,sHandle:s,cb:n,resp:t})}))}),r);null!=l&&l.handleBiz((function(t){clearTimeout(c),e({bizImpl:l,sHandle:s,cb:n,resp:t})}),(function(){clearTimeout(c)}),s)}catch(i){var o=t.tag+" biz error";i instanceof Error&&(o=o+": "+i.message);var h={ret:a.ERROR_BIZ_CRASH,err:o};e({bizImpl:l,sHandle:s,cb:n,resp:h})}}))}},{key:"_doPromise",value:function(e){var t=this;e&&e instanceof Promise&&e.then((function(e){t.p=null,t.handleBizEndCallback(e,e.bizImpl,e.sHandle);var n=e.cb;null!=n&&n(e.resp),t._handleNext()}))}},{key:"_handleNext",value:function(){if(null==this.p){var e=this._dequeue();this.p=this._build(e),this._doPromise(this.p)}}},{key:"proxyHandle",value:function(e,t,n){var l=!(arguments.length>3&&void 0!==arguments[3])||arguments[3],a=arguments.length>4&&void 0!==arguments[4]?arguments[4]:1e4;this._enqueue({callback:e,bizImplement:t,channel:n,isStatis:l,timeout:a}),this._handleNext()}}]),e}()};exports.default=i; 
 			}); 
		define("api/comm/punish.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("./local"),e=[0,15,30,90,240,360,600,1200,2400,3200,4800,7200];module.exports={saveTimes:function(e,n){var a,l=t.getLocal(e);a=""===l||null===l?n:l+"_"+n,t.setLocal(e,a)},isLmitByTimes:function(e){var n=t.getLocal(e);return""!==n&&null!==n&&n.toString().split("_").length>30},isLimitByHalfHour:function(e){var n=t.getLocal(e);if(""===n||null===n)return!1;var a=n.split("_"),l=(new Date).getTime();return Math.abs(l-a[a.length-1])<=18e5},saveFaild:function(n){var a=t.getLocal(n);""===a||null==a?a=1:(a++,a=Math.min(a,e.length-1)),t.setLocal(n,a)},isLimitByFaild:function(n,a){var l=t.getLocal(a);if(""===l||null===l)return!1;var r=l.toString().split("_"),i=t.getLocal(n);if(""===i||null===i||i<=1)return!1;var u=function(t,e){switch(arguments.length){case 1:return parseInt(Math.random()*t+1,10);case 2:return parseInt(Math.random()*(e-t+1)+t,10);default:return 0}}(Math.max(0,e[i-1]),Math.min(e[i],e[e.length-1])),o=(new Date).getTime();return Math.abs(o-r[r.length-1])<=1e3*u},delByKey:function(e){t.delLocal(e)}}; 
 			}); 
		define("api/comm/rcode.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports={ERROR_BIZ_TIMES_LIMIT:-1000201,ERROR_BIZ_FAILD_LIMIT:-1000202,ERROR_BIZ_DETECT:-1000300,ERROR_BIZ_DETECT_NOTICKET:-1000301,ERROR_BIZ_TIME_OUT:-1000302,ERROR_BIZ_TICKET_TIME_OUT:-1000303,ERROR_BIZ_INIT_TIME_OUT:-1000304,REQUEST_INIT:-1e6,ERROR_BIZ_TICKET_REQUEST:-1000305,ERROR_BIZ_TICKET_RSP_HANDLE:-1000306,ERROR_BIZ_TICKET_REQ_HANDLE:-1000307,ERROR_BIZ_DEVICETOKEN_REQUEST:-1000308,ERROR_ACTIVATE_SIGN_INVALID_PARAM:-1000309,ERROR_ACTIVATE_SIGN_NO_SIGN_KEY:-1000310,ERROR_ACTIVATE_SIGN_NO_MATCH_SIGN_KEY:-1000311,ERROR_SIGN_EMPTY_PARAM:-1000312,ERROR_SIGN_BEFORE_ACTIVATE:-1000313,ERROR_SIGN_INVALID_SIGN_TOKEN:-1000314,CODE_DFP_TOKEN_INVALID:-17,CODE_RISK_TOKEN_INVALID_1:4,CODE_RISK_TOKEN_INVALID_2:6,ERROR_TIMEOUT:-1001,ERROR_REQUEST_ERR:-1002,ERROR_RESULT_ISEMPTY:-1003,ERROR_BIZ_CRASH:-1004,ERROR_UTOKEN_NULL:-1007,ERROR_GET_URL:-1e4,ERROR_GET_EXPAND_TOKEN:-10001,ERROR_PHONE_MASK_AUTHORIZED:-10002,ERROR_GET_DEVICETOKEN:-10003,castMaskCode:function(R){return R%-1e5-1e5}}; 
 			}); 
		define("api/comm/rmodel.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports={detectM:{ret:0,deviceToken:""},ticketM:{ret:0,ticketID:""}}; 
 			}); 
		define("api/config.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.config=void 0;exports.config={xxteaKey:[241,94,120,210,48,51,194,196,186,200,169,37,103,126,134,58],baseUrl:"https://jsonproxy.3g.qq.com/forward?cmdid=",reqUserSignKeyCMD:1754,getChannelIdCMD:1761,platform:3,signVersion:1,uuidKey:"turingmm_uuid",keyInfo:"turingmm_keyInfo",channel:"turingmm_channel",sdkVer:1}; 
 			}); 
		define("api/device/device.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports={getDeviceInfo:function(){var e=wx.getSystemInfoSync();return{1:e.system,2:e.platform,3:e.brand,4:e.model,5:e.language,6:e.screenHeight,7:e.screenWidth,8:e.pixelRatio,9:e.deviceOrientation,10:e.version,11:e.SDKVersion,12:e.batteryLevel,13:e.benchmarkLevel,14:e.fontSizeSetting}}}; 
 			}); 
		define("api/dfp/dfeature.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../utils/murmurhash2.js"),t=require("../utils/util.js"),i=require("../comm/local"),n=require("../comm/packet"),r=require("../utils/sign.js").default,a=require("../../buildConfig").BuildConfig;module.exports={initReqFeatureObj:function(r,a,s){var p,o=t.isEmpty(s[0])?"":s[0],u=t.isEmpty(s[1])?"":JSON.stringify(s[1].wifi||s[1]),l=t.isEmpty(s[2])?"":JSON.stringify(s[2].beacons||s[2]),m=s[3];t.isEmpty(m)||t.isEmpty(m.data)||(p=wx.arrayBufferToBase64(m.data));var c=s[4],y=s[5];if(!t.isEmpty(y))var d=y.cpu_id,h=y.uid;var f=s[6];t.isEmpty(f)&&(f={});var E=i.getUUID(i.uidKey(a.salt),i.tTokenKey(a.salt),i.rTokenKey(a.salt)),b=t.isEmpty(r)?E:r,g={1:n.encryptFeature(E,"01303975070694866490574863106155",!0),2:t.isEmpty(r)?"":r,4:t.isEmpty(o.platform)?"":o.platform,101:t.isEmpty(f.openid)?"":f.openid,103:t.isEmpty(o.SDKVersion)?"":o.SDKVersion,104:t.isEmpty(o.brand)?"":o.brand,105:t.isEmpty(o.model)?"":o.model,106:t.isEmpty(o.screenHeight)?"":o.screenHeight+"*"+o.screenWidth,107:t.isEmpty(o.system)?"":o.system,108:t.isEmpty(o.language)?"":o.language,109:t.isEmpty(l)?l:n.encryptFeature(l,e.hash32(b+"109",256),!0),110:t.isEmpty(u)?u:n.encryptFeature(u,e.hash32(b+"110",256),!0),111:t.isEmpty(o.version)?"":o.version,112:t.isEmpty(o.setFontSize)?"":o.setFontSize,113:t.isEmpty(f.avatar)?"":f.avatar,114:t.isEmpty(f.rawData)?"":n.encryptFeature(f.rawData,e.hash32(b+"114",256),!0),115:"",116:t.isEmpty(o.statusBarHeight)?"":o.statusBarHeight,117:t.isEmpty(o.benchmarkLevel)?"":o.benchmarkLevel,118:Number(o.albumAuthorized)||"0:"+Number(o.cameraAuthorized)+":"+Number(o.locationAuthorized)+":"+Number(o.microphoneAuthorized)+":"+Number(o.notificationAuthorized)+":"+Number(o.bluetoothEnabled)+":"+Number(o.locationEnabled)+":"+Number(o.wifiEnabled),119:"",1e3:t.isEmpty(p)?"":n.encryptFeature(e.hash32(p,256),e.hash32(b+"1000",256),!0),1001:t.isEmpty(c)?"":n.encryptFeature(e.hash32(c,256),e.hash32(b+"1001",256),!0),1002:t.isEmpty(d)?"":n.encryptFeature(d,e.hash32(b+"1002",256),!0),1003:t.isEmpty(h)?"":n.encryptFeature(h,e.hash32(b+"1003",256),!0)};return 0==a.type||null==a.type?g[101]=a.openid||"":g[119]=a.openid||"",{featureObj:g,uuid:E}},initReqConfig:function(e){var i;if(e){(i=e).clientInfo||(i.clientInfo={requestSeq:"",metaData:"",channel:"testclientchannel",buildNo:1,version:"",lc:"testclientlc",extraInfo:"",appid:"",type:""}),null==i.type?i.clientInfo.type=0:i.clientInfo.type=i.type,i.productInfo||(i.productInfo={clientVer:"",requestPackageName:""}),null==i.openid||i.openid.length,null==i.subappid||0==i.subappid.length||(i.clientInfo.appid=i.subappid);var n=wx.getAccountInfoSync();t.isEmpty(n)||t.isEmpty(n.miniProgram)||(i.clientInfo.wx_appid=n.miniProgram.appId)}else i={productInfo:{clientVer:"",requestPackageName:""},clientInfo:{requestSeq:"",metaData:"",channel:"testclientchannel",buildNo:1,version:"",lc:"testclientlc",extraInfo:"",appid:"",type:0},openid:""};return i},initContent:function(e,i,n){var s=Date.now(),p="";return t.isEmpty(e.channel)||(p=e.channel),t.isEmpty(n)?n={10:r(s,i)}:n[10]=r(s,i),{timestamp:s,requireType:e.requireType,sdkInfo:{buildno:a.buildNo,sdkver:a.sdkVersion,lc:a.lc,channel:p,platform:5},productInfo:e.productInfo,clientInfo:e.clientInfo,statisticsInfo:n||null,featureObj:i}}}; 
 			}); 
		define("api/dfp/dfp.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../utils/util.js"),t=require("../comm/local"),r=require("./dfeature"),i=require("../comm/packet"),n=require("../comm/rmodel").ticketM,a=require("../comm/punish"),o=require("../comm/rcode"),c=new(require("../comm/proxy.js").default.Handle)("tdid_dfpticket","tdid"),l=null,u=null,d=null;function I(n,a,c,d,I,s){try{var k,f=r.initReqConfig(a),D=r.initReqFeatureObj(n,a,c),p=function(n,a,o,c){var l="";e.isEmpty(n.channel)||(l=n.channel);var d=r.initContent(n,a,c);return i.encryptReqPacket(d,l,o,t.tTokenKey(u.salt))}(f,D.featureObj,D.uuid,d),m=-1;l.request(p,(function(r){try{var i="",n=0;if(200===r.statusCode){var a=r.resp;if(0==(m=a.ret)){var c=a.data.resp;if(c.extraInfo&&c.extraInfo[0],(m=c.ret)>=0){var l=c.type,d=c.token,f="";c.extraIds&&c.extraIds[0]&&(f=c.extraIds[0]),i=c.ticketID,n=c.overtime,m=0;var D={ticketID:i,lifeTime:n,openID:f};return l>=0&&!e.isEmpty(d)&&t.setLocal(t.tTokenKey(u.salt),d),l>=0&&!e.isEmpty(i)&&t.setLocal(t.ticketKey(u.salt),{ticketID:i,expire:Date.now()+1e3*n,openID:f}),void I({ret:m,data:D})}m==o.CODE_DFP_TOKEN_INVALID&&t.delLocal(t.tTokenKey(u.salt))}}m=r.statusCode?r.statusCode:m,k=new Error("request ticket fail"),r&&r.data&&r.data.resp&&r.data.resp.ret==o.CODE_DFP_TOKEN_INVALID&&t.delLocal(t.tTokenKey(u.salt))}catch(t){m=o.ERROR_BIZ_TICKET_RSP_HANDLE,k=e.getError(r)}s({ret:m,err:k})}),(function(t){s({ret:o.ERROR_BIZ_TICKET_REQUEST,err:e.getError(t)})}),u.apiUrl)}catch(t){s({ret:o.ERROR_BIZ_TICKET_REQ_HANDLE,err:e.getError(t)})}}function s(e,r,i){var c=t.tPunishKey(r.salt);if(a.isLmitByTimes(c.timesk)&&a.isLimitByHalfHour(c.timesk))return n.ret=o.ERROR_BIZ_TIMES_LIMIT,n.ticketID="",void i(n);if(a.isLimitByFaild(c.faildk,c.timesk))return n.ret=o.ERROR_BIZ_FAILD_LIMIT,n.ticketID="",void i(n);var l=(new Date).getTime();a.saveTimes(c.timesk,l),e.obtainFeature((function(e){for(var o=[],l=[],d=0;d<e.length;d++){var s=e[d];0!=s.ret?(l.push(s),o[d]=void 0):o[d]=s.res}if(l.length>0)for(var k=0;k<l.length;k++){var f=l[k];t.cacheError(f.ret,f.res)}var D=t.getErrors(),p=function(e){var r;try{r=t.getLocal(t.ticketKey(u.salt))}catch(e){}if(r&&r.ticketID&&r.ticketID.length>0){var i=r.expire;if(!e||i>Date.now())return r}return null}(!1);I(null!=p?p.ticketID:null,r,o,D,(function(e){n.ret=0,n.ticketID=e.data.ticketID,null!=e.data.openID&&null!=e.data.openID&&(n.openID=e.data.openID),a.delByKey(c.timesk),a.delByKey(c.faildk),i(n)}),(function(e){n.ret=e.ret,n.ticketID="",e.err&&(n.err=e.err),i(n),a.saveFaild(c.faildk)}))}))}function k(t){var r={handleBizStart:function(e){},handleBiz:function(t,r,i){var a=f(),o=a.ticket,c=a.tdid;if(!a.expired&&a.ticket)return n.ticketID=o,e.isEmpty(c)||(n.openID=c),void(null!=t&&t(n));s(d,u,t)},handleTimeout:function(e){n.ret=o.ERROR_BIZ_TICKET_TIME_OUT,n.ticketID="",e(n)},handleBizEnd:function(e,t){}};c.proxyHandle(t,r,u.channel,!1)}function f(){var e,r="",i=!1,n="";try{e=t.getLocal(t.ticketKey(u.salt))}catch(e){}e&&e.ticketID&&e.ticketID.length>0&&(r=e.ticketID,e.expire<=Date.now()&&(i=!0),null!=e.openID&&null!=e.openID&&(n=e.openID));return{ticket:r,expired:i,tdid:n}}module.exports={initDfp:function(e,t,r,i){l=e,u=r,d=t},getDfpTicket:function(e){var t=f();t.ticket?(null!=e&&(n.ret=0,n.ticketID=t.ticket,t.tdid&&(n.openID=t.tdid),e(n)),t.expired&&k(null)):k(e)}}; 
 			}); 
		define("api/key-manager.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../@babel/runtime/helpers/interopRequireDefault"),n=e(require("../@babel/runtime/helpers/classCallCheck")),t=e(require("../@babel/runtime/helpers/createClass")),i=require("config.js").config,a=require("uuid-manager.js"),r=wx.getAccountInfoSync().miniProgram.appId,s=function(){function e(){return(0,n.default)(this,e),this.channelId=void 0,this.keyInfo=void 0,e.instance||(this._init(),e.instance=this),e.instance}return(0,t.default)(e,[{key:"_init",value:function(){try{this.channelId=parseInt(wx.getStorageSync(i.channel)),this.channelId||(this.channelId=0)}catch(e){this.channelId=0}var e=!0;try{this.keyInfo=wx.getStorageSync(i.keyInfo),this.keyInfo?this._isKeyExpired(this.keyInfo,5)?this.keyInfo="":e=!1:this.keyInfo=""}catch(e){this.keyInfo=""}e&&this._pullAndSave()}},{key:"getKeyInfo",value:function(){return this._isKeyExpired(this.keyInfo)&&this._pullAndSave(),Object.assign({},this.keyInfo)}},{key:"getChannelId",value:function(){return this.channelId}},{key:"_isKeyExpired",value:function(e){var n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:1,t=Math.floor(Date.now()/1e3);return Math.abs(t-e.expiredDate)>=e.validTime*n}},{key:"_pullAndSave",value:function(){var e=this;this._isChannelIdInValid()?this._pullChannelId().then((function(){e._pullSignKey()})).catch((function(e){})):this._pullSignKey()}},{key:"_isChannelIdInValid",value:function(){return 0===this.channelId||isNaN(this.channelId)}},{key:"_pullSignKey",value:function(){var e=this;this._reqUserSignKeyFromServer(this.channelId).then((function(n){var t=n.resp;0===t.ret&&e._saveKeyInfo(t)})).catch((function(e){}))}},{key:"_pullChannelId",value:function(){var e=this;return new Promise((function(n,t){e._getChannelIdFromServer().then((function(i){var a=i.resp;0===a.ret?(e._saveChannelId(a),n()):t(a.ret)})).catch((function(e){t(e)}))}))}},{key:"_saveKeyInfo",value:function(e){var n=Math.floor(Date.now()/1e3);this.keyInfo=e,this.keyInfo.expiredDate=n+this.keyInfo.validTime,wx.setStorage({key:i.keyInfo,data:this.keyInfo})}},{key:"_saveChannelId",value:function(e){this.channelId=e.channelId,wx.setStorage({key:i.channel,data:this.channelId})}},{key:"_reqUserSignKeyFromServer",value:function(e){var n={fin:{apn:0,authType:0,guid:a.uuid,netType:0},req:{userId:"",channelId:e}};return this._requestQQPimServer(n,i.reqUserSignKeyCMD)}},{key:"_getChannelIdFromServer",value:function(){var e={fin:{apn:0,authType:0,guid:a.uuid,netType:0},req:{appId:r}};return this._requestQQPimServer(e,i.getChannelIdCMD)}},{key:"_requestQQPimServer",value:function(e,n){var t=this;return new Promise((function(a,r){wx.request({url:i.baseUrl+n,data:e,header:{"Content-Type":"application/json"},method:"POST",success:function(e){if(t._isHttpSuccess(e.statusCode)){var n=e.data;0==n.ret?a(n.data):r(n)}else r(e.statusCode)},fail:function(e){r(e)}})}))}},{key:"_isHttpSuccess",value:function(e){return e>=200&&e<300||304===e}}],[{key:"getInstance",value:function(){return this.instance||(this.instance=new e),this.instance}}]),e}();module.exports={KeyManager:s}; 
 			}); 
		define("api/risk/risk.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e,t=require("../../@babel/runtime/helpers/interopRequireDefault"),n=t(require("../../@babel/runtime/regenerator")),r=t(require("../../@babel/runtime/helpers/asyncToGenerator")),a=require("../utils/util"),i=require("../comm/packet"),o=require("../comm/rmodel").detectM,c=require("../comm/rcode"),s=require("../../buildConfig").BuildConfig,l=require("../comm/local"),u=require("./touchHandle"),d=require("../comm/proxy.js").default,p=require("./sign.js"),f=new d.Handle("tdid_risktoken","tdid"),m={timestamp:0,sdkInfo:"",deviceObj:{1:"",2:"",4:"",101:"",104:"",105:"",107:"",119:"",121:"",122:"",123:"",124:""},productInfo:{clientVer:"",requestPackageName:""}};function g(t,n,r){m.timestamp=(new Date).getTime(),m.deviceObj[1]=n,m.deviceObj[2]=t,0==e.type||null==e.type?m.deviceObj[101]=e.openid||"":m.deviceObj[119]=e.openid||"";var i=wx.getSystemInfoSync();m.deviceObj[4]=i.platform+"",m.deviceObj[104]=a.isEmpty(i.brand)?"":i.brand,m.deviceObj[105]=a.isEmpty(i.model)?"":i.model,m.deviceObj[107]=a.isEmpty(i.system)?"":i.system,m.deviceObj[124]=i.enableDebug,null!=r.productInfo&&null!=r.productInfo&&(m.productInfo=r.productInfo),m.sdkInfo={buildno:s.buildNo,sdkver:s.sdkVersion,lc:s.lc,channel:r.channel,platform:5};var o=function(e){var t;if(e){(t=e).clientInfo||(t.clientInfo={requestSeq:"",metaData:"",channel:"testclientchannel",buildNo:1,version:"",lc:"testclientlc",extraInfo:"",appid:"",type:""}),null==t.type?t.clientInfo.type=0:t.clientInfo.type=t.type,t.productInfo||(t.productInfo={clientVer:"",requestPackageName:""}),null==t.openid||t.openid.length,null==t.subappid||0==t.subappid.length||(t.clientInfo.appid=t.subappid);var n=wx.getAccountInfoSync();a.isEmpty(n)||a.isEmpty(n.miniProgram)||(t.clientInfo.wx_appid=n.miniProgram.appId)}else t={productInfo:{clientVer:"",requestPackageName:""},clientInfo:{requestSeq:"",metaData:"",channel:"testclientchannel",buildNo:1,version:"",lc:"testclientlc",extraInfo:"",appid:"",type:0},openid:""};return t}(e);m.clientInfo=o.clientInfo}function v(e){return new Promise((function(t,n){e.getLngAndLat(t),setTimeout((function(){t("")}),3e3)}))}function y(e){return new Promise((function(t,n){e.getWifiBssid(t),setTimeout((function(){t("")}),3e3)}))}function T(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,n=arguments.length>1?arguments[1]:void 0;if(!a.isEmpty(n)){var r=(new Date).getTime(),i=r+1e3*t,o=n+"||"+r+"||"+i;l.setLocal(l.dTokenKey(e.salt),o)}}function b(e,t,n,r,a){return k.apply(this,arguments)}function k(){return(k=(0,r.default)(n.default.mark((function t(r,s,d,f,b){var k,h,I;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(k=l.getUUID(l.uidKey(e.salt),l.tTokenKey(e.salt),l.rTokenKey(e.salt)),g(r,k,s),void 0===s.implement||null===s.implement){t.next=13;break}if(void 0===(h=s.implement).getLngAndLat){t.next=8;break}return t.next=7,v(h);case 7:m.deviceObj[121]=t.sent;case 8:if(void 0!==h.getTouchs&&(m.deviceObj[122]=u.getAllTouchs()),void 0===h.getWifiBssid){t.next=13;break}return t.next=12,y(h);case 12:m.deviceObj[123]=t.sent;case 13:I=i.encryptReqPacket(m,m.sdkInfo.channel,m.deviceObj[1],l.rTokenKey(e.salt)),d.request(I,(function(t){var n=t.resp;o.ret=c.REQUEST_INIT,n&&n.data&&n.data.resp&&(o.ret=n.data.resp.ret,o.deviceToken=n.data.resp.msgBlock,n.data.resp.signKey&&n.data.resp.signKeySeq&&p.saveSignKey(e,n.data.resp.signKeySeq,n.data.resp.signKey),b&&T(n.data.resp.overtime,o.deviceToken)),null!=f&&f(o),n.data&&n.data.resp&&!a.isEmpty(n.data.resp.token)&&l.setLocal(l.rTokenKey(e.salt),n.data.resp.token),n.data&&n.data.resp&&!a.isEmpty(n.data.resp.ctrlFlags)&&l.setLocal(l.ctrFlagKey(e.salt),n.data.resp.ctrlFlags),n.data&&n.data.resp&&(n.data.resp.ret==c.CODE_RISK_TOKEN_INVALID_1||n.data.resp.ret==c.CODE_RISK_TOKEN_INVALID_2)&&l.delLocal(l.rTokenKey(e.salt))}),(function(e){o.ret=c.ERROR_BIZ_DEVICETOKEN_REQUEST,o.deviceToken="";var t=a.getError(e);a.isEmpty(t)||(o.err=t),null!=f&&f(o)}),s.riskUrl);case 15:case"end":return t.stop()}}),t)})))).apply(this,arguments)}function h(t,n,r,i,s){var u={handleBizStart:function(e){},handleBiz:function(i,o,c){var u=l.getLocal(l.dTokenKey(e.salt));if(a.isEmpty(u))b(t,n,r,i,s);else{if(s){var d=u.split("||"),p=d[0],f=d[1],m=d[2],g=(new Date).getTime()-f,v=m-f;if(Math.abs(g)<Math.abs(v))return void i({ret:0,deviceToken:p})}b(t,n,r,i,s)}},handleTimeout:function(e){o.ret=c.ERROR_BIZ_TIME_OUT,o.deviceToken="",e(o)},handleBizEnd:function(e,t){}};f.proxyHandle(i,u,e.channel,!1)}function I(){return(I=(0,r.default)(n.default.mark((function t(r,i,s,u,d){var p,f,m,g,v,y,T,b,k;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!a.isEmpty(r)){t.next=5;break}return o.ret=c.ERROR_BIZ_DETECT_NOTICKET,o.deviceToken="",u(o),t.abrupt("return");case 5:if(d||"number"==typeof(p=l.getLocal(l.ctrFlagKey(e.salt)))&&1==p&&(d=!0),!d){t.next=27;break}if(f=l.getLocal(l.dTokenKey(e.salt)),!a.isEmpty(f)){t.next=11;break}return h(r,i,s,u,d),t.abrupt("return");case 11:if(m=f.split("||"),g=m[0],v=m[1],y=m[2],T=(new Date).getTime(),b=T-v,k=y-v,!(Math.abs(b)<Math.abs(k))){t.next=21;break}return u({ret:0,deviceToken:g}),t.abrupt("return");case 21:o.ret=0,o.deviceToken=g,null!=u&&u(o),u=null,t.next=28;break;case 27:l.delLocal(l.dTokenKey(e.salt));case 28:h(r,i,s,u,d);case 29:case"end":return t.stop()}}),t)})))).apply(this,arguments)}module.exports={initRisk:function(t){e=t;var n=t.implement;null!=n&&void 0!==n.getTouchs&&n.getTouchs({onTouch:function(e,t){if(null!==t&&null!=t){var n={viewId:"",touchTimestamp:0,touchX:0,touchY:0,targetId:0,targetOffsetLeft:0,targetOffsetTop:0,type:"",touches:null};n.viewId=e,n.touchTimestamp=t.timeStamp,n.touchX=t.detail.x?t.detail.x.toFixed(2):0,n.touchY=t.detail.y?t.detail.y.toFixed(2):0,n.targetId=t.currentTarget.id,n.targetOffsetLeft=t.currentTarget.offsetLeft?t.currentTarget.offsetLeft.toFixed(2):0,n.targetOffsetTop=t.currentTarget.offsetTop?t.currentTarget.offsetTop.toFixed(2):0,n.type=t.type,n.touches=t.touches,u.cache(n)}}})},getDeviceToken:function(e,t,n,r,a){return I.apply(this,arguments)}}; 
 			}); 
		define("api/risk/sign.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../utils/uuid").UUIDjs,e=require("../utils/util"),r=require("../comm/local"),a=require("../comm/rcode"),i=require("../utils/murmurhash2"),s=require("../utils/cryptojs/hmac-sha1"),l=require("../utils/cryptojs/enc-base64"),u=require("../utils/cryptojs/core"),o="";module.exports={saveSignKey:function(t,a,i){if(!e.isEmpty(i)&&!e.isEmpty(a)){var s=r.buildLocalStorageKey(t.salt,"a2dfb8a0"),l=r.getLocal(s);e.isEmpty(l)&&(l=[]),l.length>=20&&l.shift(),l.push(a+":"+i),r.setLocal(s,l)}},activateSign:function(t,s){if(e.isEmpty(s))return a.ERROR_BIZ_ACTIVATE_SIGN_INVALID_PARAM;var l=s.split(":");if(l.length<2)return a.ERROR_BIZ_ACTIVATE_SIGN_INVALID_PARAM;var u,n,c=l[0],_=(l[1],r.getLocal(r.buildLocalStorageKey(t.salt,"a2dfb8a0")));if(e.isEmpty(_))return a.ERROR_BIZ_ACTIVATE_SIGN_NO_SIGN_KEY;for(var g=0;g<_.length;g++){var E=_[g].split(":");if(E.length>=2)if(i.hash32(E[1],0,!1)==c){n=E[0],u=E[1];break}}if(e.isEmpty(u))return a.ERROR_BIZ_ACTIVATE_SIGN_NO_MATCH_SIGN_KEY;var f=r.getLocal(r.buildLocalStorageKey(t.salt,"6aa48df2"));if(e.isEmpty(f))o=n+";"+u+";"+s,r.setLocal(r.buildLocalStorageKey(t.salt,"6aa48df2"),o);else{var I=f.split(";");I.length>=3&&I[0]<n&&(o=n+";"+u+";"+s,r.setLocal(r.buildLocalStorageKey(t.salt,"6aa48df2"),o))}return 0},isActivate:function(t){return!e.isEmpty(r.getLocal(r.buildLocalStorageKey(t.salt,"6aa48df2")))},signData:function(i,n){var c={ret:0,msg:""};if(e.isEmpty(n))return c.ret=a.ERROR_SIGN_EMPTY_PARAM,c;if(e.isEmpty(o)&&(o=r.getLocal(r.buildLocalStorageKey(i.salt,"6aa48df2"))),e.isEmpty(o))return c.ret=a.ERROR_SIGN_BEFORE_ACTIVATE,c;var _=o.split(";");if(_.length<3)return c.ret=a.ERROR_SIGN_INVALID_SIGN_TOKEN,c;var g=_[1],E=_[2],f=""+t.randomUI32(),I=(new Date).getTime(),m={sign:l.stringify(s(n+f+I,g)),nonce:f,timestamp:I,token:E,signMethod:"HmacSHA1"};return c.ret=0,c.msg=l.stringify(u.enc.Utf8.parse(JSON.stringify(m))),c}}; 
 			}); 
		define("api/risk/touchHandle.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=new Array;module.exports={cache:function(n){e.length>=20&&e.splice(0,1),e.push(n)},clear:function(){e.length=0},getAllTouchs:function(){return JSON.stringify(e)}}; 
 			}); 
		define("api/statis/event.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports={EventId:{EId_UId_Init_Start:"EId_UId_Init_Start",EId_UId_Init_End:"EId_UId_Init_End",EId_UId_GT_Start:"EId_UId_GT_Start",EId_UId_GT_End:"EId_UId_GT_End",EId_UId_GUrl_Start:"EId_UId_GUrl_Start",EId_UId_GUrl_End:"EId_UId_GUrl_End",EId_UId_GMask_Start:"EId_UId_GMask_Start",EId_UId_GMask_End:"EId_UId_GMask_End",EId_UId_ShowAthor_Suc:"EId_UId_ShowAthor_Suc",EId_UId_DN_Start:"EId_UId_DN_Start",EId_UId_DN_End:"EId_UId_DN_End"},newDefaultEvent:function(d){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:-1,_=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"",n=arguments.length>3&&void 0!==arguments[3]?arguments[3]:0,I=arguments.length>4&&void 0!==arguments[4]?arguments[4]:"",e=(new Date).getTime(),E={id:d,content:{buildno:t,reqId:_,t:e,ret:n,msg:I}};return E.content=JSON.stringify(E.content),E},newTimeEvent:function(d){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:-1,_=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"",n=arguments.length>3&&void 0!==arguments[3]?arguments[3]:0,I=arguments.length>4&&void 0!==arguments[4]?arguments[4]:"",e=arguments.length>5&&void 0!==arguments[5]?arguments[5]:-1,E=(new Date).getTime(),r={id:d,content:{buildno:t,reqId:_,t:E,ret:n,msg:I,dur:e}};return r.content=JSON.stringify(r.content),r}}; 
 			}); 
		define("api/statis/statis.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault");Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=e(require("../../@babel/runtime/helpers/classCallCheck")),i=e(require("../../@babel/runtime/helpers/createClass")),r=require("../comm/local"),s=require("../utils/murmurhash2"),a=require("../utils/util"),n=require("./event"),u={Handle:function(){function e(i,s){var a=!(arguments.length>2&&void 0!==arguments[2])||arguments[2];(0,t.default)(this,e),this.isStatis=a,this.reqId=r.generateReqId(),this.channel=i,this.key=this._getStatisK(i+s),this.event=n,this.startTime=(new Date).getTime(),this.startConsumeTime=this.startTime}return(0,i.default)(e,[{key:"_getStatisK",value:function(e){return s.hash32(e+"",0).toString(16)+"uidsk"}},{key:"_getStatis",value:function(){var e=this.key,t=r.getLocal(e);return a.isEmpty(t)?[]:t=JSON.parse(t)}},{key:"_delStatis",value:function(){var e=this.key;r.delLocal(e)}},{key:"_reCacheStatis",value:function(e){try{if(!this.isStatis||!e)return;var t=this.key,i=r.getLocal(t);(i=(i=a.isEmpty(i)?[]:JSON.parse(i)).concat(e)).length>30&&i.shift();var s=JSON.stringify(i);r.setLocal(t,s)}catch(e){}}},{key:"getReqId",value:function(){return this.reqId}},{key:"getEvent",value:function(){return this.event}},{key:"resetStartConsumeTime",value:function(){return this.startConsumeTime=(new Date).getTime(),this.startConsumeTime}},{key:"getConsumeTime",value:function(e){return(new Date).getTime()-e}},{key:"getStartTime",value:function(){return this.startTime}},{key:"doStatis",value:function(e){try{if(!this.isStatis||!e)return;var t=this.key,i=r.getLocal(t);(i=a.isEmpty(i)?[]:JSON.parse(i)).push(e),i.length>30&&i.shift();var s=JSON.stringify(i);r.setLocal(t,s)}catch(e){}}},{key:"reportStatis",value:function(e,t){var i=this;try{if(!this.isStatis)return;var r=this._getStatis();if(!r||r.length<=0)return;var s={channel:this.channel,platform:6,events:r};this._delStatis(),e.request(s,(function(e){var t=e.resp;t&&0!=t.ret&&i._reCacheStatis(r)}),(function(e){i._reCacheStatis(r)}),t)}catch(e){}}}]),e}()};exports.default=u; 
 			}); 
		define("api/turingFd.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("./risk/risk"),i=require("../buildConfig.js").BuildConfig,t=require("./utils/networkUtil.js"),n=require("./utils/util.js"),r=require("./dfp/dfp"),a=require("./device/device"),u=require("./utils/murmurhash2"),o=require("./utils/xxtea_new"),l=require("./comm/proxy.js").default,c=require("./comm/rmodel"),d=c.ticketM,s=c.detectM,f=require("./comm/rcode"),k=require("./risk/sign"),p=null,h=null,T=null,v=new l.Handle("tdid_init","tdid"),g=!1,_=new l.Handle("tdid_ticket","tdid"),q=new l.Handle("tdid_token","tdid");function m(e){var i={handleBizStart:function(e){},handleBiz:function(e,i,t){r.getDfpTicket(e)},handleTimeout:function(e){d.ret=f.ERROR_BIZ_TICKET_TIME_OUT,d.ticketID="",e(d)},handleBizEnd:function(e,i){}};_.proxyHandle(e,i,h.channel,h.isStatis)}function I(i){var t=!(arguments.length>1&&void 0!==arguments[1])||arguments[1],n={handleBizStart:function(e){},handleBiz:function(i,n,a){r.getDfpTicket((function(n){var r=n.ticketID;if(0!=n.ret&&!r)return s.ret=n.ret,s.deviceToken="",n.err&&(s.err=n.err),void i(s);e.getDeviceToken(r,h,T,i,t)}))},handleTimeout:function(e){s.ret=f.ERROR_BIZ_TIME_OUT,s.deviceToken="",e(s)},handleBizEnd:function(e,i){}};q.proxyHandle(i,n,h.channel,h.isStatis)}module.exports={init:function(a,l,c){if(g)m(c);else{var s={handleBizStart:function(e){},handleBiz:function(c,d,s){!function(a,l,c){p=a,h=l;var d=l.apiUrl,s=l.riskUrl;h.apiUrl=o.decrypt(i.apiUrl,"turing"),h.riskUrl=o.decrypt(i.riskUrl,"turing"),h.salt=u.hash32("saas_"+h.channel+"_",0).toString(16),l.extra_network&&l.extra_network.request||(T=t.defaultNetwork),n.isEmpty(d)||(h.apiUrl=d+"/data/1938/forward",h.riskUrl=d+"/data/1941/forward",h.salt=u.hash32("private_"+h.channel+"_",0).toString(16)),n.isEmpty(d)||n.isEmpty(s)||(h.apiUrl=d,h.riskUrl=s),h.requireType=i.requireType,e.initRisk(h),r.initDfp(T,p,h,c),m(c),g=!0}(a,l,c)},handleTimeout:function(e){d.ret=f.ERROR_BIZ_INIT_TIME_OUT,d.ticketID="",e(d)},handleBizEnd:function(e,i){}};v.proxyHandle(c,s,l.channel,"boolean"!=typeof l.isStatis||l.isStatis)}},getTicket:m,getDeviceToken:function(e){I(e,!1)},getDeviceTokenV2:I,getSDKInfo:function(){return{version:i.sdkVersion,lc:i.lc,buildNo:i.buildNo,requireType:i.requireType}},getDeviceInfo:function(){return a.getDeviceInfo()},activateSign:function(e){return k.activateSign(h,e)},isActivate:function(){return k.isActivate(h)},signData:function(e){return k.signData(h,e)}}; 
 			}); 
		define("api/uniid/comm/const.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports={BIZ_FLAGS_UAID:1,BIZ_FLAGS_GW_NUMBER:2,BIZ_FLAGS_UAID_GW_NUMBER:3}; 
 			}); 
		define("api/uniid/expand/expand.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e,t,n=require("../gw/gwnet.js"),s=require("../../utils/util.js"),i=require("../../comm/rcode.js"),o=require("../../statis/statis.js").default;function r(n,r){return"post"==n.method?function(n,r){return new Promise((function(d){var a=0;r&&r instanceof o.Handle&&(r.doStatis(r.getEvent().newDefaultEvent(r.getEvent().EventId.EId_UId_DN_Start,e.buildNo,r.getReqId(),0,"doPost start")),a=r.resetStartConsumeTime());var u=s.isEmpty(n.content_type)?"":{"Content-type":"application/json"},E=JSON.parse(n.body);t.request(E,(function(t){var s=t.resp;r&&r instanceof o.Handle&&r.doStatis(r.getEvent().newTimeEvent(r.getEvent().EventId.EId_UId_DN_End,e.buildNo,r.getReqId(),0,"doPost end",r.getConsumeTime(a))),d({action_session:n.action_session,data:JSON.stringify(s)})}),(function(t){var s=JSON.stringify(t);r&&r instanceof o.Handle&&r.doStatis(r.getEvent().newTimeEvent(r.getEvent().EventId.EId_UId_DN_End,e.buildNo,r.getReqId(),i.ERROR_REQUEST_ERR,"doPost end: "+s,r.getConsumeTime(a))),d({action_session:n.action_session,err_msg:s})}),n.url,u,n.method)}))}(n,r):"jsonp"==n.method?function(n,s){return new Promise((function(i){var r=0;s&&s instanceof o.Handle&&(s.doStatis(s.getEvent().newDefaultEvent(s.getEvent().EventId.EId_UId_DN_Start,e.buildNo,s.getReqId(),0,"doJsonp start")),r=s.resetStartConsumeTime()),t.request({},(function(t){var d=t.resp,a="";if("string"==typeof d){var u=d.substring(d.indexOf("(")+1,d.lastIndexOf(")"));a=null==u||null==u||u.length<=0?"":u}else a=JSON.stringify(d);s&&s instanceof o.Handle&&s.doStatis(s.getEvent().newTimeEvent(s.getEvent().EventId.EId_UId_DN_End,e.buildNo,s.getReqId(),0,"doJsonp end",s.getConsumeTime(r))),i({action_session:n.action_session,data:a})}),(function(t){var d=JSON.stringify(t);s&&s instanceof o.Handle&&s.doStatis(s.getEvent().newTimeEvent(s.getEvent().EventId.EId_UId_DN_End,e.buildNo,s.getReqId(),t.ret,"doJsonp end: "+d,s.getConsumeTime(r))),i({action_session:n.action_session,err_msg:d})}),n.url,"","get")}))}(n,r):"trans"==n.method?function(e){return new Promise((function(t){t({action_session:e.action_session})}))}(n):void 0}function d(s,d,u,E){return new Promise((function(g){r(s,E).then((function(s){if(s.data){var r=0;E&&E instanceof o.Handle&&(E.doStatis(E.getEvent().newDefaultEvent(E.getEvent().EventId.EId_UId_GUrl_Start,e.buildNo,E.getReqId(),0,"regurl")),r=E.resetStartConsumeTime());var l={action_session:s.action_session,data:s.data};n.getGwUrl(t,e,d,20010,u,[l]).then((function(t){if(0!=t.ret){var n={ret:t.ret,msg:"from server err"};E&&E instanceof o.Handle&&E.doStatis(E.getEvent().newTimeEvent(E.getEvent().EventId.EId_UId_GUrl_End,e.buildNo,E.getReqId(),n.ret,"regurl",E.getConsumeTime(r))),g({action_session:s.action_session,err_msg:JSON.stringify(n)})}else{E&&E instanceof o.Handle&&E.doStatis(E.getEvent().newTimeEvent(E.getEvent().EventId.EId_UId_GUrl_End,e.buildNo,E.getReqId(),t.ret,"regurl",E.getConsumeTime(r)));var i=a(t.actions,d,u,E);Promise.all(i).then((function(e){g(e)}))}})).catch((function(t){var n=JSON.stringify(t);E&&E instanceof o.Handle&&E.doStatis(E.getEvent().newTimeEvent(E.getEvent().EventId.EId_UId_GUrl_End,e.buildNo,E.getReqId(),i.ERROR_GET_URL,"regurl:"+n,E.getConsumeTime(r))),g({action_session:s.action_session,err_msg:n})}))}else g({action_session:s.action_session,err_msg:s.err_msg})}))}))}function a(e,t,n,s){var i=[];for(var o in e){var a=e[o];a.continue?i.push(d(a,t,n,s)):i.push(r(a,s))}return i}module.exports={initExpand:function(n,s){e=n,t=s},getExpandToken:function(r,d,u){return new Promise((function(E){var g=0;u&&u instanceof o.Handle&&(u.doStatis(u.getEvent().newDefaultEvent(u.getEvent().EventId.EId_UId_GUrl_Start,e.buildNo,u.getReqId(),0,"first gurl")),g=u.resetStartConsumeTime()),n.getGwUrl(t,e,r,20010,d).then((function(t){if(0!=t.ret){var n=i.castMaskCode(t.ret);u&&u instanceof o.Handle&&u.doStatis(u.getEvent().newTimeEvent(u.getEvent().EventId.EId_UId_GUrl_End,e.buildNo,u.getReqId(),n,"first gurl",u.getConsumeTime(g))),E({result:n})}else{u&&u instanceof o.Handle&&u.doStatis(u.getEvent().newTimeEvent(u.getEvent().EventId.EId_UId_GUrl_End,e.buildNo,u.getReqId(),t.ret,"first gurl",u.getConsumeTime(g)));var l=a(t.actions,r,d,u);Promise.all(l).then((function(e){var n=s.toArray(e),i={result:t.ret,action_results:n,session:t.session};E(i)}))}})).catch((function(t){var n={result:i.ERROR_GET_URL,err_msg:JSON.stringify(t)};u&&u instanceof o.Handle&&u.doStatis(u.getEvent().newTimeEvent(u.getEvent().EventId.EId_UId_GUrl_End,e.buildNo,u.getReqId(),n.result,"first gurl:"+n.err_msg,u.getConsumeTime(g))),E(n)}))}))},isExpandTokenValid:function(e){return!(!(e&&0==e.result&&e.session&&e.action_results)||e.action_results.length<=0)}}; 
 			}); 
		define("api/uniid/gw/gwnet.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../comm/rcode.js");function r(r,n,t){return new Promise((function(i,o){r.request(t,(function(e){i(e.resp)}),(function(r){o({ret:e.ERROR_REQUEST_ERR,error:r})}),n)}))}module.exports={getGwUrl:function(e,n,t,i,o){var c=arguments.length>5&&void 0!==arguments[5]?arguments[5]:[],s={version:n.proto_version,channel:n.channel,client_type:i,biz_flags:t,callback_prefix:"turing",action_results:c,device_ticket:o,platform:5};return r(e,n.gwUrl,s)},getPhoneMask:function(e,n,t,i){var o=arguments.length>4&&void 0!==arguments[4]?arguments[4]:[],c={session:t,device_ticket:i,action_results:o};return r(e,n.gnUrl,c)}}; 
 			}); 
		define("api/uniid/tdiduaid.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../turingFd.js"),t=require("../utils/networkUtil.js"),n=require("../../buildConfig.js").BuildConfig,i=require("../comm/proxy.js").default,r=require("../statis/statis.js").default,o=require("../comm/rcode.js"),u=require("./expand/expand.js"),a=require("./utils/tokenutil.js"),d=require("./comm/const.js"),l=require("../utils/util"),s=t.defaultNetwork,c=null,v=new i.Handle("tdiduaid_init","tdiduaid_init"),g=!1,f=new i.Handle("tdiduaid_token","tdiduaid_token");function E(t,n){e.getDeviceTokenV2((function(e){t(e)}),n)}function T(e,t,n){u.getExpandToken(d.BIZ_FLAGS_UAID,t,n).then((function(t){e(t)}))}function R(e,t,n){var i={ret:0,deviceToken:""};if(null==t)return i.ret=o.ERROR_GET_DEVICETOKEN,void(null!=e&&e(i));if(0!=t.ret)return i.ret=t.ret,void(null!=e&&e(i));if(null!=e){var r=null==n?{result:o.ERROR_UTOKEN_NULL}:n,u=a.castToken("x1",t,r);i.deviceToken=u,e(i)}}module.exports={init:function(t,i,a){var d={handleBizStart:function(e){e&&e instanceof r.Handle&&e.doStatis(e.getEvent().newDefaultEvent(e.getEvent().EventId.EId_UId_Init_Start,n.buildNo,e.getReqId()))},handleBiz:function(r,o,a){g?e.init(t,i,r):(!function(e){c=e,e.extra_network&&!e.extra_network.request&&(s=e.extra_network),e.gwUrl||(c.gwUrl=n.gwUrl),e.gnUrl||(c.gnUrl=n.gnUrl),e.gsUrl||(c.gsUrl=n.gsUrl),c.proto_version=n.proto_version,c.buildNo=n.buildNo,u.initExpand(c,s)}(i),e.init(t,i,r),g=!0)},handleTimeout:function(e){e({ret:o.ERROR_TIMEOUT,ticketID:""})},handleBizEnd:function(e,t){if(t&&t instanceof r.Handle){var i=e?e.ret:o.ERROR_RESULT_ISEMPTY,u=e&&e.err?e.err:"";t.doStatis(t.getEvent().newTimeEvent(t.getEvent().EventId.EId_UId_Init_End,n.buildNo,t.getReqId(),i,u,(new Date).getTime()-t.getStartTime())),t.reportStatis(s,c.gsUrl)}}};v.proxyHandle(a,d,i.channel,"boolean"!=typeof i.isStatis||i.isStatis)},getTicket:function(t){e.getTicket(t)},getDeviceToken:function(t){e.getDeviceToken(t)},getDeviceTokenV2:function(t){var n=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];e.getDeviceTokenV2(t,n)},getDeviceTokenX:function(t){var i=arguments.length>1&&void 0!==arguments[1]&&arguments[1],u={riskRsp:null,uTokenRsp:null,handleBizStart:function(e){e&&e instanceof r.Handle&&e.doStatis(e.getEvent().newDefaultEvent(e.getEvent().EventId.EId_UId_GT_Start,n.buildNo,e.getReqId()))},handleBiz:function(t,n,r){var o=this;e.getTicket((function(e){var n=e.ticketID;if(!l.isEmpty(n)){var u=!1;return E((function(e){o.riskRsp=e,null==o.uTokenRsp||u||(u=!0,R(t,o.riskRsp,o.uTokenRsp))}),i),void T((function(e){o.uTokenRsp=e,null==o.riskRsp||u||(u=!0,R(t,o.riskRsp,o.uTokenRsp))}),n,r)}var a={ret:0,deviceToken:""};e.err&&(a.err=e.err),a.ret=e.ret,t(a)}))},handleTimeout:function(e){if(null==this.riskRsp){var t={ret:0,deviceToken:""};t.ret=o.ERROR_TIMEOUT,e(t)}else{var n={result:o.ERROR_TIMEOUT};R(e,this.riskRsp,n)}},handleBizEnd:function(e,t){if(t&&t instanceof r.Handle){var i=e?e.ret:o.ERROR_RESULT_ISEMPTY,u=e&&e.err?e.err:"";t.doStatis(t.getEvent().newTimeEvent(t.getEvent().EventId.EId_UId_GT_End,n.buildNo,t.getReqId(),i,u,(new Date).getTime()-t.getStartTime())),t.reportStatis(s,c.gsUrl)}}};f.proxyHandle(t,u,c.channel,c.isStatis)},getSDKInfo:function(){return e.getSDKInfo()},getDeviceInfo:function(){return e.getDeviceInfo()},activateSign:e.activateSign,signData:e.signData,isActivate:e.isActivate}; 
 			}); 
		define("api/uniid/utils/tokenutil.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("../../utils/ziputil.js");module.exports={castToken:function(t,i,n){var r={expand_token:n,device_token:i.deviceToken};return t+":"+e.zip(r)}}; 
 			}); 
		define("api/utils/base64.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports={base64Encode:function(r){for(var t,a,e,c="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",h=0,o=r.length,A="";h<o;){if(t=255&r.charCodeAt(h++),h==o){A+=c.charAt(t>>2),A+=c.charAt((3&t)<<4),A+="==";break}if(a=r.charCodeAt(h++),h==o){A+=c.charAt(t>>2),A+=c.charAt((3&t)<<4|(240&a)>>4),A+=c.charAt((15&a)<<2),A+="=";break}e=r.charCodeAt(h++),A+=c.charAt(t>>2),A+=c.charAt((3&t)<<4|(240&a)>>4),A+=c.charAt((15&a)<<2|(192&e)>>6),A+=c.charAt(63&e)}return A},base64Decode:function(r){var t,a,e,c,h,o,A,n,d,C,f=[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,62,-1,-1,-1,63,52,53,54,55,56,57,58,59,60,61,-1,-1,-1,-1,-1,-1,-1,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,-1,-1,-1,-1,-1,-1,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,-1,-1,-1,-1,-1];if((A=r.length)%4!=0)return"";if(/[^ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789\+\/\=]/.test(r))return"";for(d=A,(n="="==r.charAt(A-2)?1:"="==r.charAt(A-1)?2:0)>0&&(d-=4),d=3*(d>>2)+n,C=new Array(d),h=o=0;h<A&&-1!=(t=f[r.charCodeAt(h++)])&&-1!=(a=f[r.charCodeAt(h++)])&&(C[o++]=String.fromCharCode(t<<2|(48&a)>>4),-1!=(e=f[r.charCodeAt(h++)]))&&(C[o++]=String.fromCharCode((15&a)<<4|(60&e)>>2),-1!=(c=f[r.charCodeAt(h++)]));)C[o++]=String.fromCharCode((3&e)<<6|c);return C.join("")}}; 
 			}); 
		define("api/utils/cryptojs/core.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t,n=require("../../../@babel/runtime/helpers/interopRequireDefault")(require("../../../@babel/runtime/helpers/typeof"));t=function(){var t=t||function(t,n){var e;if("undefined"!=typeof window&&window.crypto&&(e=window.crypto),"undefined"!=typeof self&&self.crypto&&(e=self.crypto),"undefined"!=typeof globalThis&&globalThis.crypto&&(e=globalThis.crypto),!e&&"undefined"!=typeof window&&window.msCrypto&&(e=window.msCrypto),!e&&"undefined"!=typeof global&&global.crypto&&(e=global.crypto),!e&&"function"==typeof require)try{e=require("crypto")}catch(t){}var i=function(){if(e){if("function"==typeof e.getRandomValues)try{return e.getRandomValues(new Uint32Array(1))[0]}catch(t){}if("function"==typeof e.randomBytes)try{return e.randomBytes(4).readInt32LE()}catch(t){}}throw new Error("Native crypto module could not be used to get secure random number.")},r=Object.create||function(){function t(){}return function(n){var e;return t.prototype=n,e=new t,t.prototype=null,e}}(),o={},s=o.lib={},a=s.Base={extend:function(t){var n=r(this);return t&&n.mixIn(t),n.hasOwnProperty("init")&&this.init!==n.init||(n.init=function(){n.$super.init.apply(this,arguments)}),n.init.prototype=n,n.$super=this,n},create:function(){var t=this.extend();return t.init.apply(t,arguments),t},init:function(){},mixIn:function(t){for(var n in t)t.hasOwnProperty(n)&&(this[n]=t[n]);t.hasOwnProperty("toString")&&(this.toString=t.toString)},clone:function(){return this.init.prototype.extend(this)}},u=s.WordArray=a.extend({init:function(t,n){t=this.words=t||[],this.sigBytes=null!=n?n:4*t.length},toString:function(t){return(t||f).stringify(this)},concat:function(t){var n=this.words,e=t.words,i=this.sigBytes,r=t.sigBytes;if(this.clamp(),i%4)for(var o=0;o<r;o++){var s=e[o>>>2]>>>24-o%4*8&255;n[i+o>>>2]|=s<<24-(i+o)%4*8}else for(var a=0;a<r;a+=4)n[i+a>>>2]=e[a>>>2];return this.sigBytes+=r,this},clamp:function(){var n=this.words,e=this.sigBytes;n[e>>>2]&=4294967295<<32-e%4*8,n.length=t.ceil(e/4)},clone:function(){var t=a.clone.call(this);return t.words=this.words.slice(0),t},random:function(t){for(var n=[],e=0;e<t;e+=4)n.push(i());return new u.init(n,t)}}),c=o.enc={},f=c.Hex={stringify:function(t){for(var n=t.words,e=t.sigBytes,i=[],r=0;r<e;r++){var o=n[r>>>2]>>>24-r%4*8&255;i.push((o>>>4).toString(16)),i.push((15&o).toString(16))}return i.join("")},parse:function(t){for(var n=t.length,e=[],i=0;i<n;i+=2)e[i>>>3]|=parseInt(t.substr(i,2),16)<<24-i%8*4;return new u.init(e,n/2)}},p=c.Latin1={stringify:function(t){for(var n=t.words,e=t.sigBytes,i=[],r=0;r<e;r++){var o=n[r>>>2]>>>24-r%4*8&255;i.push(String.fromCharCode(o))}return i.join("")},parse:function(t){for(var n=t.length,e=[],i=0;i<n;i++)e[i>>>2]|=(255&t.charCodeAt(i))<<24-i%4*8;return new u.init(e,n)}},d=c.Utf8={stringify:function(t){try{return decodeURIComponent(escape(p.stringify(t)))}catch(t){throw new Error("Malformed UTF-8 data")}},parse:function(t){return p.parse(unescape(encodeURIComponent(t)))}},l=s.BufferedBlockAlgorithm=a.extend({reset:function(){this._data=new u.init,this._nDataBytes=0},_append:function(t){"string"==typeof t&&(t=d.parse(t)),this._data.concat(t),this._nDataBytes+=t.sigBytes},_process:function(n){var e,i=this._data,r=i.words,o=i.sigBytes,s=this.blockSize,a=o/(4*s),c=(a=n?t.ceil(a):t.max((0|a)-this._minBufferSize,0))*s,f=t.min(4*c,o);if(c){for(var p=0;p<c;p+=s)this._doProcessBlock(r,p);e=r.splice(0,c),i.sigBytes-=f}return new u.init(e,f)},clone:function(){var t=a.clone.call(this);return t._data=this._data.clone(),t},_minBufferSize:0}),h=(s.Hasher=l.extend({cfg:a.extend(),init:function(t){this.cfg=this.cfg.extend(t),this.reset()},reset:function(){l.reset.call(this),this._doReset()},update:function(t){return this._append(t),this._process(),this},finalize:function(t){return t&&this._append(t),this._doFinalize()},blockSize:16,_createHelper:function(t){return function(n,e){return new t.init(e).finalize(n)}},_createHmacHelper:function(t){return function(n,e){return new h.HMAC.init(t,e).finalize(n)}}}),o.algo={});return o}(Math);return t},"object"===("undefined"==typeof exports?"undefined":(0,n.default)(exports))?module.exports=exports=t():"function"==typeof define&&define.amd?define([],t):(void 0).CryptoJS=t(); 
 			}); 
		define("api/utils/cryptojs/enc-base64.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e,r=require("../../../@babel/runtime/helpers/interopRequireDefault")(require("../../../@babel/runtime/helpers/typeof"));e=function(e){var r,t;return t=(r=e).lib.WordArray,r.enc.Base64={stringify:function(e){var r=e.words,t=e.sigBytes,a=this._map;e.clamp();for(var i=[],n=0;n<t;n+=3)for(var o=(r[n>>>2]>>>24-n%4*8&255)<<16|(r[n+1>>>2]>>>24-(n+1)%4*8&255)<<8|r[n+2>>>2]>>>24-(n+2)%4*8&255,f=0;f<4&&n+.75*f<t;f++)i.push(a.charAt(o>>>6*(3-f)&63));var s=a.charAt(64);if(s)for(;i.length%4;)i.push(s);return i.join("")},parse:function(e){var r=e.length,a=this._map,i=this._reverseMap;if(!i){i=this._reverseMap=[];for(var n=0;n<a.length;n++)i[a.charCodeAt(n)]=n}var o=a.charAt(64);if(o){var f=e.indexOf(o);-1!==f&&(r=f)}return function(e,r,a){for(var i=[],n=0,o=0;o<r;o++)if(o%4){var f=a[e.charCodeAt(o-1)]<<o%4*2,s=a[e.charCodeAt(o)]>>>6-o%4*2,u=f|s;i[n>>>2]|=u<<24-n%4*8,n++}return t.create(i,n)}(e,r,i)},_map:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/="},e.enc.Base64},"object"===("undefined"==typeof exports?"undefined":(0,r.default)(exports))?module.exports=exports=e(require("./core")):"function"==typeof define&&define.amd?define(["./core"],e):e((void 0).CryptoJS); 
 			}); 
		define("api/utils/cryptojs/hmac-sha1.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e,r=require("../../../@babel/runtime/helpers/interopRequireDefault")(require("../../../@babel/runtime/helpers/typeof"));e=function(e){return e.HmacSHA1},"object"===("undefined"==typeof exports?"undefined":(0,r.default)(exports))?module.exports=exports=e(require("./core"),require("./sha1"),require("./hmac")):"function"==typeof define&&define.amd?define(["./core","./sha1","./hmac"],e):e((void 0).CryptoJS); 
 			}); 
		define("api/utils/cryptojs/hmac.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e,t=require("../../../@babel/runtime/helpers/interopRequireDefault")(require("../../../@babel/runtime/helpers/typeof"));e=function(e){var t,i,r;i=(t=e).lib.Base,r=t.enc.Utf8,t.algo.HMAC=i.extend({init:function(e,t){e=this._hasher=new e.init,"string"==typeof t&&(t=r.parse(t));var i=e.blockSize,n=4*i;t.sigBytes>n&&(t=e.finalize(t)),t.clamp();for(var s=this._oKey=t.clone(),o=this._iKey=t.clone(),a=s.words,f=o.words,u=0;u<i;u++)a[u]^=1549556828,f[u]^=909522486;s.sigBytes=o.sigBytes=n,this.reset()},reset:function(){var e=this._hasher;e.reset(),e.update(this._iKey)},update:function(e){return this._hasher.update(e),this},finalize:function(e){var t=this._hasher,i=t.finalize(e);return t.reset(),t.finalize(this._oKey.clone().concat(i))}})},"object"===("undefined"==typeof exports?"undefined":(0,t.default)(exports))?module.exports=exports=e(require("./core")):"function"==typeof define&&define.amd?define(["./core"],e):e((void 0).CryptoJS); 
 			}); 
		define("api/utils/cryptojs/sha1.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e,r=require("../../../@babel/runtime/helpers/interopRequireDefault")(require("../../../@babel/runtime/helpers/typeof"));e=function(e){var r,t,i,o,s,n,a;return t=(r=e).lib,i=t.WordArray,o=t.Hasher,s=r.algo,n=[],a=s.SHA1=o.extend({_doReset:function(){this._hash=new i.init([1732584193,4023233417,2562383102,271733878,3285377520])},_doProcessBlock:function(e,r){for(var t=this._hash.words,i=t[0],o=t[1],s=t[2],a=t[3],h=t[4],c=0;c<80;c++){if(c<16)n[c]=0|e[r+c];else{var l=n[c-3]^n[c-8]^n[c-14]^n[c-16];n[c]=l<<1|l>>>31}var u=(i<<5|i>>>27)+h+n[c];u+=c<20?1518500249+(o&s|~o&a):c<40?1859775393+(o^s^a):c<60?(o&s|o&a|s&a)-1894007588:(o^s^a)-899497514,h=a,a=s,s=o<<30|o>>>2,o=i,i=u}t[0]=t[0]+i|0,t[1]=t[1]+o|0,t[2]=t[2]+s|0,t[3]=t[3]+a|0,t[4]=t[4]+h|0},_doFinalize:function(){var e=this._data,r=e.words,t=8*this._nDataBytes,i=8*e.sigBytes;return r[i>>>5]|=128<<24-i%32,r[14+(i+64>>>9<<4)]=Math.floor(t/4294967296),r[15+(i+64>>>9<<4)]=t,e.sigBytes=4*r.length,this._process(),this._hash},clone:function(){var e=o.clone.call(this);return e._hash=this._hash.clone(),e}}),r.SHA1=o._createHelper(a),r.HmacSHA1=o._createHmacHelper(a),e.SHA1},"object"===("undefined"==typeof exports?"undefined":(0,r.default)(exports))?module.exports=exports=e(require("./core")):"function"==typeof define&&define.amd?define(["./core"],e):e((void 0).CryptoJS); 
 			}); 
		define("api/utils/device-util.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict"; 
 			}); 
		define("api/utils/logUtil.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports={d:function(t,e){}}; 
 			}); 
		define("api/utils/murmurhash2.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";function e(e,r){return e.charCodeAt(r++)+(e.charCodeAt(r++)<<8)+(e.charCodeAt(r++)<<16)+(e.charCodeAt(r)<<24)}function r(e,r){return e.charCodeAt(r++)+(e.charCodeAt(r++)<<8)}function t(e,r){return(65535&(e|=0))*(r|=0)+(((e>>>16)*r&65535)<<16)|0}module.exports={hash32:function(c,a){for(var o=!(arguments.length>2&&void 0!==arguments[2])||arguments[2],n=1540483477,h=24,d=a^c.length,u=c.length,s=0;u>=4;){var A=e(c,s);A=t(A,n),A=t(A^=A>>>h,n),d=t(d,n),d^=A,s+=4,u-=4}switch(u){case 3:d^=r(c,s),d=t(d^=c.charCodeAt(s+2)<<16,n);break;case 2:d=t(d^=r(c,s),n);break;case 1:d=t(d^=c.charCodeAt(s),n)}return d=t(d^=d>>>13,n),d^=d>>>15,o?d>>>0:d}}; 
 			}); 
		define("api/utils/networkUtil.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../utils/util.js"),e={request:function(e,s,u,o){var r=arguments.length>4&&void 0!==arguments[4]?arguments[4]:"",a=arguments.length>5&&void 0!==arguments[5]?arguments[5]:"post",i={url:o,method:a,data:e,success:function(t){s({statusCode:t.statusCode,resp:t.data})},fail:function(t){u(t)}};t.isEmpty(r)||(i.header=r),wx.request(i)}};module.exports={defaultNetwork:e}; 
 			}); 
		define("api/utils/pako.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../../@babel/runtime/helpers/interopRequireDefault")(require("../../@babel/runtime/helpers/typeof"));!function(e,a){"object"==("undefined"==typeof exports?"undefined":(0,t.default)(exports))&&"undefined"!=typeof module?a(exports):"function"==typeof define&&define.amd?define(["exports"],a):a((e="undefined"!=typeof globalThis?globalThis:e||self).pako={})}(void 0,(function(e){function a(t){for(var e=t.length;--e>=0;)t[e]=0}var i=new Uint8Array([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0]),n=new Uint8Array([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13]),r=new Uint8Array([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7]),s=new Uint8Array([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),o=new Array(576);a(o);var h=new Array(60);a(h);var l=new Array(512);a(l);var d=new Array(256);a(d);var _=new Array(29);a(_);var u,f,c,w=new Array(30);function m(t,e,a,i,n){this.static_tree=t,this.extra_bits=e,this.extra_base=a,this.elems=i,this.max_length=n,this.has_stree=t&&t.length}function b(t,e){this.dyn_tree=t,this.max_code=0,this.stat_desc=e}a(w);var g=function(t){return t<256?l[t]:l[256+(t>>>7)]},p=function(t,e){t.pending_buf[t.pending++]=255&e,t.pending_buf[t.pending++]=e>>>8&255},v=function(t,e,a){t.bi_valid>16-a?(t.bi_buf|=e<<t.bi_valid&65535,p(t,t.bi_buf),t.bi_buf=e>>16-t.bi_valid,t.bi_valid+=a-16):(t.bi_buf|=e<<t.bi_valid&65535,t.bi_valid+=a)},k=function(t,e,a){v(t,a[2*e],a[2*e+1])},y=function(t,e){var a=0;do{a|=1&t,t>>>=1,a<<=1}while(--e>0);return a>>>1},x=function(t,e,a){var i,n,r=new Array(16),s=0;for(i=1;i<=15;i++)s=s+a[i-1]<<1,r[i]=s;for(n=0;n<=e;n++){var o=t[2*n+1];0!==o&&(t[2*n]=y(r[o]++,o))}},z=function(t){var e;for(e=0;e<286;e++)t.dyn_ltree[2*e]=0;for(e=0;e<30;e++)t.dyn_dtree[2*e]=0;for(e=0;e<19;e++)t.bl_tree[2*e]=0;t.dyn_ltree[512]=1,t.opt_len=t.static_len=0,t.sym_next=t.matches=0},A=function(t){t.bi_valid>8?p(t,t.bi_buf):t.bi_valid>0&&(t.pending_buf[t.pending++]=t.bi_buf),t.bi_buf=0,t.bi_valid=0},E=function(t,e,a,i){var n=2*e,r=2*a;return t[n]<t[r]||t[n]===t[r]&&i[e]<=i[a]},R=function(t,e,a){for(var i=t.heap[a],n=a<<1;n<=t.heap_len&&(n<t.heap_len&&E(e,t.heap[n+1],t.heap[n],t.depth)&&n++,!E(e,i,t.heap[n],t.depth));)t.heap[a]=t.heap[n],a=n,n<<=1;t.heap[a]=i},Z=function(t,e,a){var r,s,o,h,l=0;if(0!==t.sym_next)do{r=255&t.pending_buf[t.sym_buf+l++],r+=(255&t.pending_buf[t.sym_buf+l++])<<8,s=t.pending_buf[t.sym_buf+l++],0===r?k(t,s,e):(o=d[s],k(t,o+256+1,e),0!==(h=i[o])&&(s-=_[o],v(t,s,h)),r--,o=g(r),k(t,o,a),0!==(h=n[o])&&(r-=w[o],v(t,r,h)))}while(l<t.sym_next);k(t,256,e)},U=function(t,e){var a,i,n,r=e.dyn_tree,s=e.stat_desc.static_tree,o=e.stat_desc.has_stree,h=e.stat_desc.elems,l=-1;for(t.heap_len=0,t.heap_max=573,a=0;a<h;a++)0!==r[2*a]?(t.heap[++t.heap_len]=l=a,t.depth[a]=0):r[2*a+1]=0;for(;t.heap_len<2;)r[2*(n=t.heap[++t.heap_len]=l<2?++l:0)]=1,t.depth[n]=0,t.opt_len--,o&&(t.static_len-=s[2*n+1]);for(e.max_code=l,a=t.heap_len>>1;a>=1;a--)R(t,r,a);n=h;do{a=t.heap[1],t.heap[1]=t.heap[t.heap_len--],R(t,r,1),i=t.heap[1],t.heap[--t.heap_max]=a,t.heap[--t.heap_max]=i,r[2*n]=r[2*a]+r[2*i],t.depth[n]=(t.depth[a]>=t.depth[i]?t.depth[a]:t.depth[i])+1,r[2*a+1]=r[2*i+1]=n,t.heap[1]=n++,R(t,r,1)}while(t.heap_len>=2);t.heap[--t.heap_max]=t.heap[1],function(t,e){var a,i,n,r,s,o,h=e.dyn_tree,l=e.max_code,d=e.stat_desc.static_tree,_=e.stat_desc.has_stree,u=e.stat_desc.extra_bits,f=e.stat_desc.extra_base,c=e.stat_desc.max_length,w=0;for(r=0;r<=15;r++)t.bl_count[r]=0;for(h[2*t.heap[t.heap_max]+1]=0,a=t.heap_max+1;a<573;a++)(r=h[2*h[2*(i=t.heap[a])+1]+1]+1)>c&&(r=c,w++),h[2*i+1]=r,i>l||(t.bl_count[r]++,s=0,i>=f&&(s=u[i-f]),o=h[2*i],t.opt_len+=o*(r+s),_&&(t.static_len+=o*(d[2*i+1]+s)));if(0!==w){do{for(r=c-1;0===t.bl_count[r];)r--;t.bl_count[r]--,t.bl_count[r+1]+=2,t.bl_count[c]--,w-=2}while(w>0);for(r=c;0!==r;r--)for(i=t.bl_count[r];0!==i;)(n=t.heap[--a])>l||(h[2*n+1]!==r&&(t.opt_len+=(r-h[2*n+1])*h[2*n],h[2*n+1]=r),i--)}}(t,e),x(r,l,t.bl_count)},S=function(t,e,a){var i,n,r=-1,s=e[1],o=0,h=7,l=4;for(0===s&&(h=138,l=3),e[2*(a+1)+1]=65535,i=0;i<=a;i++)n=s,s=e[2*(i+1)+1],++o<h&&n===s||(o<l?t.bl_tree[2*n]+=o:0!==n?(n!==r&&t.bl_tree[2*n]++,t.bl_tree[32]++):o<=10?t.bl_tree[34]++:t.bl_tree[36]++,o=0,r=n,0===s?(h=138,l=3):n===s?(h=6,l=3):(h=7,l=4))},T=function(t,e,a){var i,n,r=-1,s=e[1],o=0,h=7,l=4;for(0===s&&(h=138,l=3),i=0;i<=a;i++)if(n=s,s=e[2*(i+1)+1],!(++o<h&&n===s)){if(o<l)do{k(t,n,t.bl_tree)}while(0!=--o);else 0!==n?(n!==r&&(k(t,n,t.bl_tree),o--),k(t,16,t.bl_tree),v(t,o-3,2)):o<=10?(k(t,17,t.bl_tree),v(t,o-3,3)):(k(t,18,t.bl_tree),v(t,o-11,7));o=0,r=n,0===s?(h=138,l=3):n===s?(h=6,l=3):(h=7,l=4)}},D=!1,O=function(t,e,a,i){v(t,0+(i?1:0),3),A(t),p(t,a),p(t,~a),a&&t.pending_buf.set(t.window.subarray(e,e+a),t.pending),t.pending+=a},F=function(t){D||(function(){var t,e,a,s,b,g=new Array(16);for(a=0,s=0;s<28;s++)for(_[s]=a,t=0;t<1<<i[s];t++)d[a++]=s;for(d[a-1]=s,b=0,s=0;s<16;s++)for(w[s]=b,t=0;t<1<<n[s];t++)l[b++]=s;for(b>>=7;s<30;s++)for(w[s]=b<<7,t=0;t<1<<n[s]-7;t++)l[256+b++]=s;for(e=0;e<=15;e++)g[e]=0;for(t=0;t<=143;)o[2*t+1]=8,t++,g[8]++;for(;t<=255;)o[2*t+1]=9,t++,g[9]++;for(;t<=279;)o[2*t+1]=7,t++,g[7]++;for(;t<=287;)o[2*t+1]=8,t++,g[8]++;for(x(o,287,g),t=0;t<30;t++)h[2*t+1]=5,h[2*t]=y(t,5);u=new m(o,i,257,286,15),f=new m(h,n,0,30,15),c=new m(new Array(0),r,0,19,7)}(),D=!0),t.l_desc=new b(t.dyn_ltree,u),t.d_desc=new b(t.dyn_dtree,f),t.bl_desc=new b(t.bl_tree,c),t.bi_buf=0,t.bi_valid=0,z(t)},L=O,B=function(t,e,a,i){var n,r,l=0;t.level>0?(2===t.strm.data_type&&(t.strm.data_type=function(t){var e,a=4093624447;for(e=0;e<=31;e++,a>>>=1)if(1&a&&0!==t.dyn_ltree[2*e])return 0;if(0!==t.dyn_ltree[18]||0!==t.dyn_ltree[20]||0!==t.dyn_ltree[26])return 1;for(e=32;e<256;e++)if(0!==t.dyn_ltree[2*e])return 1;return 0}(t)),U(t,t.l_desc),U(t,t.d_desc),l=function(t){var e;for(S(t,t.dyn_ltree,t.l_desc.max_code),S(t,t.dyn_dtree,t.d_desc.max_code),U(t,t.bl_desc),e=18;e>=3&&0===t.bl_tree[2*s[e]+1];e--);return t.opt_len+=3*(e+1)+5+5+4,e}(t),n=t.opt_len+3+7>>>3,(r=t.static_len+3+7>>>3)<=n&&(n=r)):n=r=a+5,a+4<=n&&-1!==e?O(t,e,a,i):4===t.strategy||r===n?(v(t,2+(i?1:0),3),Z(t,o,h)):(v(t,4+(i?1:0),3),function(t,e,a,i){var n;for(v(t,e-257,5),v(t,a-1,5),v(t,i-4,4),n=0;n<i;n++)v(t,t.bl_tree[2*s[n]+1],3);T(t,t.dyn_ltree,e-1),T(t,t.dyn_dtree,a-1)}(t,t.l_desc.max_code+1,t.d_desc.max_code+1,l+1),Z(t,t.dyn_ltree,t.dyn_dtree)),z(t),i&&A(t)},N=function(t,e,a){return t.pending_buf[t.sym_buf+t.sym_next++]=e,t.pending_buf[t.sym_buf+t.sym_next++]=e>>8,t.pending_buf[t.sym_buf+t.sym_next++]=a,0===e?t.dyn_ltree[2*a]++:(t.matches++,e--,t.dyn_ltree[2*(d[a]+256+1)]++,t.dyn_dtree[2*g(e)]++),t.sym_next===t.sym_end},I=function(t){v(t,2,3),k(t,256,o),function(t){16===t.bi_valid?(p(t,t.bi_buf),t.bi_buf=0,t.bi_valid=0):t.bi_valid>=8&&(t.pending_buf[t.pending++]=255&t.bi_buf,t.bi_buf>>=8,t.bi_valid-=8)}(t)},C=function(t,e,a,i){for(var n=65535&t|0,r=t>>>16&65535|0,s=0;0!==a;){a-=s=a>2e3?2e3:a;do{r=r+(n=n+e[i++]|0)|0}while(--s);n%=65521,r%=65521}return n|r<<16|0},M=new Uint32Array(function(){for(var t,e=[],a=0;a<256;a++){t=a;for(var i=0;i<8;i++)t=1&t?3988292384^t>>>1:t>>>1;e[a]=t}return e}()),H=function(t,e,a,i){var n=M,r=i+a;t^=-1;for(var s=i;s<r;s++)t=t>>>8^n[255&(t^e[s])];return-1^t},j={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"},K={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_MEM_ERROR:-4,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8},P=F,Y=L,q=B,X=N,G=I,W=K.Z_NO_FLUSH,J=K.Z_PARTIAL_FLUSH,Q=K.Z_FULL_FLUSH,V=K.Z_FINISH,$=K.Z_BLOCK,tt=K.Z_OK,et=K.Z_STREAM_END,at=K.Z_STREAM_ERROR,it=K.Z_DATA_ERROR,nt=K.Z_BUF_ERROR,rt=K.Z_DEFAULT_COMPRESSION,st=K.Z_FILTERED,ot=K.Z_HUFFMAN_ONLY,ht=K.Z_RLE,lt=K.Z_FIXED,dt=K.Z_UNKNOWN,_t=K.Z_DEFLATED,ut=262,ft=function(t,e){return t.msg=j[e],e},ct=function(t){return 2*t-(t>4?9:0)},wt=function(t){for(var e=t.length;--e>=0;)t[e]=0},mt=function(t){var e,a,i,n=t.w_size;i=e=t.hash_size;do{a=t.head[--i],t.head[i]=a>=n?a-n:0}while(--e);i=e=n;do{a=t.prev[--i],t.prev[i]=a>=n?a-n:0}while(--e)},bt=function(t,e,a){return(e<<t.hash_shift^a)&t.hash_mask},gt=function(t){var e=t.state,a=e.pending;a>t.avail_out&&(a=t.avail_out),0!==a&&(t.output.set(e.pending_buf.subarray(e.pending_out,e.pending_out+a),t.next_out),t.next_out+=a,e.pending_out+=a,t.total_out+=a,t.avail_out-=a,e.pending-=a,0===e.pending&&(e.pending_out=0))},pt=function(t,e){q(t,t.block_start>=0?t.block_start:-1,t.strstart-t.block_start,e),t.block_start=t.strstart,gt(t.strm)},vt=function(t,e){t.pending_buf[t.pending++]=e},kt=function(t,e){t.pending_buf[t.pending++]=e>>>8&255,t.pending_buf[t.pending++]=255&e},yt=function(t,e,a,i){var n=t.avail_in;return n>i&&(n=i),0===n?0:(t.avail_in-=n,e.set(t.input.subarray(t.next_in,t.next_in+n),a),1===t.state.wrap?t.adler=C(t.adler,e,n,a):2===t.state.wrap&&(t.adler=H(t.adler,e,n,a)),t.next_in+=n,t.total_in+=n,n)},xt=function(t,e){var a,i,n=t.max_chain_length,r=t.strstart,s=t.prev_length,o=t.nice_match,h=t.strstart>t.w_size-ut?t.strstart-(t.w_size-ut):0,l=t.window,d=t.w_mask,_=t.prev,u=t.strstart+258,f=l[r+s-1],c=l[r+s];t.prev_length>=t.good_match&&(n>>=2),o>t.lookahead&&(o=t.lookahead);do{if(l[(a=e)+s]===c&&l[a+s-1]===f&&l[a]===l[r]&&l[++a]===l[r+1]){r+=2,a++;do{}while(l[++r]===l[++a]&&l[++r]===l[++a]&&l[++r]===l[++a]&&l[++r]===l[++a]&&l[++r]===l[++a]&&l[++r]===l[++a]&&l[++r]===l[++a]&&l[++r]===l[++a]&&r<u);if(i=258-(u-r),r=u-258,i>s){if(t.match_start=e,s=i,i>=o)break;f=l[r+s-1],c=l[r+s]}}}while((e=_[e&d])>h&&0!=--n);return s<=t.lookahead?s:t.lookahead},zt=function(t){var e,a,i,n=t.w_size;do{if(a=t.window_size-t.lookahead-t.strstart,t.strstart>=n+(n-ut)&&(t.window.set(t.window.subarray(n,n+n-a),0),t.match_start-=n,t.strstart-=n,t.block_start-=n,t.insert>t.strstart&&(t.insert=t.strstart),mt(t),a+=n),0===t.strm.avail_in)break;if(e=yt(t.strm,t.window,t.strstart+t.lookahead,a),t.lookahead+=e,t.lookahead+t.insert>=3)for(i=t.strstart-t.insert,t.ins_h=t.window[i],t.ins_h=bt(t,t.ins_h,t.window[i+1]);t.insert&&(t.ins_h=bt(t,t.ins_h,t.window[i+3-1]),t.prev[i&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=i,i++,t.insert--,!(t.lookahead+t.insert<3)););}while(t.lookahead<ut&&0!==t.strm.avail_in)},At=function(t,e){var a,i,n,r=t.pending_buf_size-5>t.w_size?t.w_size:t.pending_buf_size-5,s=0,o=t.strm.avail_in;do{if(a=65535,n=t.bi_valid+42>>3,t.strm.avail_out<n)break;if(n=t.strm.avail_out-n,a>(i=t.strstart-t.block_start)+t.strm.avail_in&&(a=i+t.strm.avail_in),a>n&&(a=n),a<r&&(0===a&&e!==V||e===W||a!==i+t.strm.avail_in))break;s=e===V&&a===i+t.strm.avail_in?1:0,Y(t,0,0,s),t.pending_buf[t.pending-4]=a,t.pending_buf[t.pending-3]=a>>8,t.pending_buf[t.pending-2]=~a,t.pending_buf[t.pending-1]=~a>>8,gt(t.strm),i&&(i>a&&(i=a),t.strm.output.set(t.window.subarray(t.block_start,t.block_start+i),t.strm.next_out),t.strm.next_out+=i,t.strm.avail_out-=i,t.strm.total_out+=i,t.block_start+=i,a-=i),a&&(yt(t.strm,t.strm.output,t.strm.next_out,a),t.strm.next_out+=a,t.strm.avail_out-=a,t.strm.total_out+=a)}while(0===s);return(o-=t.strm.avail_in)&&(o>=t.w_size?(t.matches=2,t.window.set(t.strm.input.subarray(t.strm.next_in-t.w_size,t.strm.next_in),0),t.strstart=t.w_size,t.insert=t.strstart):(t.window_size-t.strstart<=o&&(t.strstart-=t.w_size,t.window.set(t.window.subarray(t.w_size,t.w_size+t.strstart),0),t.matches<2&&t.matches++,t.insert>t.strstart&&(t.insert=t.strstart)),t.window.set(t.strm.input.subarray(t.strm.next_in-o,t.strm.next_in),t.strstart),t.strstart+=o,t.insert+=o>t.w_size-t.insert?t.w_size-t.insert:o),t.block_start=t.strstart),t.high_water<t.strstart&&(t.high_water=t.strstart),s?4:e!==W&&e!==V&&0===t.strm.avail_in&&t.strstart===t.block_start?2:(n=t.window_size-t.strstart,t.strm.avail_in>n&&t.block_start>=t.w_size&&(t.block_start-=t.w_size,t.strstart-=t.w_size,t.window.set(t.window.subarray(t.w_size,t.w_size+t.strstart),0),t.matches<2&&t.matches++,n+=t.w_size,t.insert>t.strstart&&(t.insert=t.strstart)),n>t.strm.avail_in&&(n=t.strm.avail_in),n&&(yt(t.strm,t.window,t.strstart,n),t.strstart+=n,t.insert+=n>t.w_size-t.insert?t.w_size-t.insert:n),t.high_water<t.strstart&&(t.high_water=t.strstart),n=t.bi_valid+42>>3,r=(n=t.pending_buf_size-n>65535?65535:t.pending_buf_size-n)>t.w_size?t.w_size:n,((i=t.strstart-t.block_start)>=r||(i||e===V)&&e!==W&&0===t.strm.avail_in&&i<=n)&&(a=i>n?n:i,s=e===V&&0===t.strm.avail_in&&a===i?1:0,Y(t,t.block_start,a,s),t.block_start+=a,gt(t.strm)),s?3:1)},Et=function(t,e){for(var a,i;;){if(t.lookahead<ut){if(zt(t),t.lookahead<ut&&e===W)return 1;if(0===t.lookahead)break}if(a=0,t.lookahead>=3&&(t.ins_h=bt(t,t.ins_h,t.window[t.strstart+3-1]),a=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart),0!==a&&t.strstart-a<=t.w_size-ut&&(t.match_length=xt(t,a)),t.match_length>=3)if(i=X(t,t.strstart-t.match_start,t.match_length-3),t.lookahead-=t.match_length,t.match_length<=t.max_lazy_match&&t.lookahead>=3){t.match_length--;do{t.strstart++,t.ins_h=bt(t,t.ins_h,t.window[t.strstart+3-1]),a=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart}while(0!=--t.match_length);t.strstart++}else t.strstart+=t.match_length,t.match_length=0,t.ins_h=t.window[t.strstart],t.ins_h=bt(t,t.ins_h,t.window[t.strstart+1]);else i=X(t,0,t.window[t.strstart]),t.lookahead--,t.strstart++;if(i&&(pt(t,!1),0===t.strm.avail_out))return 1}return t.insert=t.strstart<2?t.strstart:2,e===V?(pt(t,!0),0===t.strm.avail_out?3:4):t.sym_next&&(pt(t,!1),0===t.strm.avail_out)?1:2},Rt=function(t,e){for(var a,i,n;;){if(t.lookahead<ut){if(zt(t),t.lookahead<ut&&e===W)return 1;if(0===t.lookahead)break}if(a=0,t.lookahead>=3&&(t.ins_h=bt(t,t.ins_h,t.window[t.strstart+3-1]),a=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart),t.prev_length=t.match_length,t.prev_match=t.match_start,t.match_length=2,0!==a&&t.prev_length<t.max_lazy_match&&t.strstart-a<=t.w_size-ut&&(t.match_length=xt(t,a),t.match_length<=5&&(t.strategy===st||3===t.match_length&&t.strstart-t.match_start>4096)&&(t.match_length=2)),t.prev_length>=3&&t.match_length<=t.prev_length){n=t.strstart+t.lookahead-3,i=X(t,t.strstart-1-t.prev_match,t.prev_length-3),t.lookahead-=t.prev_length-1,t.prev_length-=2;do{++t.strstart<=n&&(t.ins_h=bt(t,t.ins_h,t.window[t.strstart+3-1]),a=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart)}while(0!=--t.prev_length);if(t.match_available=0,t.match_length=2,t.strstart++,i&&(pt(t,!1),0===t.strm.avail_out))return 1}else if(t.match_available){if((i=X(t,0,t.window[t.strstart-1]))&&pt(t,!1),t.strstart++,t.lookahead--,0===t.strm.avail_out)return 1}else t.match_available=1,t.strstart++,t.lookahead--}return t.match_available&&(i=X(t,0,t.window[t.strstart-1]),t.match_available=0),t.insert=t.strstart<2?t.strstart:2,e===V?(pt(t,!0),0===t.strm.avail_out?3:4):t.sym_next&&(pt(t,!1),0===t.strm.avail_out)?1:2};function Zt(t,e,a,i,n){this.good_length=t,this.max_lazy=e,this.nice_length=a,this.max_chain=i,this.func=n}var Ut=[new Zt(0,0,0,0,At),new Zt(4,4,8,4,Et),new Zt(4,5,16,8,Et),new Zt(4,6,32,32,Et),new Zt(4,4,16,16,Rt),new Zt(8,16,32,32,Rt),new Zt(8,16,128,128,Rt),new Zt(8,32,128,256,Rt),new Zt(32,128,258,1024,Rt),new Zt(32,258,258,4096,Rt)];function St(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=_t,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new Uint16Array(1146),this.dyn_dtree=new Uint16Array(122),this.bl_tree=new Uint16Array(78),wt(this.dyn_ltree),wt(this.dyn_dtree),wt(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new Uint16Array(16),this.heap=new Uint16Array(573),wt(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new Uint16Array(573),wt(this.depth),this.sym_buf=0,this.lit_bufsize=0,this.sym_next=0,this.sym_end=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}var Tt=function(t){if(!t)return 1;var e=t.state;return!e||e.strm!==t||42!==e.status&&57!==e.status&&69!==e.status&&73!==e.status&&91!==e.status&&103!==e.status&&113!==e.status&&666!==e.status?1:0},Dt=function(t){if(Tt(t))return ft(t,at);t.total_in=t.total_out=0,t.data_type=dt;var e=t.state;return e.pending=0,e.pending_out=0,e.wrap<0&&(e.wrap=-e.wrap),e.status=2===e.wrap?57:e.wrap?42:113,t.adler=2===e.wrap?0:1,e.last_flush=-2,P(e),tt},Ot=function(t){var e,a=Dt(t);return a===tt&&((e=t.state).window_size=2*e.w_size,wt(e.head),e.max_lazy_match=Ut[e.level].max_lazy,e.good_match=Ut[e.level].good_length,e.nice_match=Ut[e.level].nice_length,e.max_chain_length=Ut[e.level].max_chain,e.strstart=0,e.block_start=0,e.lookahead=0,e.insert=0,e.match_length=e.prev_length=2,e.match_available=0,e.ins_h=0),a},Ft=function(t,e,a,i,n,r){if(!t)return at;var s=1;if(e===rt&&(e=6),i<0?(s=0,i=-i):i>15&&(s=2,i-=16),n<1||n>9||a!==_t||i<8||i>15||e<0||e>9||r<0||r>lt||8===i&&1!==s)return ft(t,at);8===i&&(i=9);var o=new St;return t.state=o,o.strm=t,o.status=42,o.wrap=s,o.gzhead=null,o.w_bits=i,o.w_size=1<<o.w_bits,o.w_mask=o.w_size-1,o.hash_bits=n+7,o.hash_size=1<<o.hash_bits,o.hash_mask=o.hash_size-1,o.hash_shift=~~((o.hash_bits+3-1)/3),o.window=new Uint8Array(2*o.w_size),o.head=new Uint16Array(o.hash_size),o.prev=new Uint16Array(o.w_size),o.lit_bufsize=1<<n+6,o.pending_buf_size=4*o.lit_bufsize,o.pending_buf=new Uint8Array(o.pending_buf_size),o.sym_buf=o.lit_bufsize,o.sym_end=3*(o.lit_bufsize-1),o.level=e,o.strategy=r,o.method=a,Ot(t)},Lt=Ft,Bt=function(t,e){return Tt(t)||2!==t.state.wrap?at:(t.state.gzhead=e,tt)},Nt=function(t,e){if(Tt(t)||e>$||e<0)return t?ft(t,at):at;var a=t.state;if(!t.output||0!==t.avail_in&&!t.input||666===a.status&&e!==V)return ft(t,0===t.avail_out?nt:at);var i=a.last_flush;if(a.last_flush=e,0!==a.pending){if(gt(t),0===t.avail_out)return a.last_flush=-1,tt}else if(0===t.avail_in&&ct(e)<=ct(i)&&e!==V)return ft(t,nt);if(666===a.status&&0!==t.avail_in)return ft(t,nt);if(42===a.status&&0===a.wrap&&(a.status=113),42===a.status){var n=_t+(a.w_bits-8<<4)<<8;if(n|=(a.strategy>=ot||a.level<2?0:a.level<6?1:6===a.level?2:3)<<6,0!==a.strstart&&(n|=32),kt(a,n+=31-n%31),0!==a.strstart&&(kt(a,t.adler>>>16),kt(a,65535&t.adler)),t.adler=1,a.status=113,gt(t),0!==a.pending)return a.last_flush=-1,tt}if(57===a.status)if(t.adler=0,vt(a,31),vt(a,139),vt(a,8),a.gzhead)vt(a,(a.gzhead.text?1:0)+(a.gzhead.hcrc?2:0)+(a.gzhead.extra?4:0)+(a.gzhead.name?8:0)+(a.gzhead.comment?16:0)),vt(a,255&a.gzhead.time),vt(a,a.gzhead.time>>8&255),vt(a,a.gzhead.time>>16&255),vt(a,a.gzhead.time>>24&255),vt(a,9===a.level?2:a.strategy>=ot||a.level<2?4:0),vt(a,255&a.gzhead.os),a.gzhead.extra&&a.gzhead.extra.length&&(vt(a,255&a.gzhead.extra.length),vt(a,a.gzhead.extra.length>>8&255)),a.gzhead.hcrc&&(t.adler=H(t.adler,a.pending_buf,a.pending,0)),a.gzindex=0,a.status=69;else if(vt(a,0),vt(a,0),vt(a,0),vt(a,0),vt(a,0),vt(a,9===a.level?2:a.strategy>=ot||a.level<2?4:0),vt(a,3),a.status=113,gt(t),0!==a.pending)return a.last_flush=-1,tt;if(69===a.status){if(a.gzhead.extra){for(var r=a.pending,s=(65535&a.gzhead.extra.length)-a.gzindex;a.pending+s>a.pending_buf_size;){var o=a.pending_buf_size-a.pending;if(a.pending_buf.set(a.gzhead.extra.subarray(a.gzindex,a.gzindex+o),a.pending),a.pending=a.pending_buf_size,a.gzhead.hcrc&&a.pending>r&&(t.adler=H(t.adler,a.pending_buf,a.pending-r,r)),a.gzindex+=o,gt(t),0!==a.pending)return a.last_flush=-1,tt;r=0,s-=o}var h=new Uint8Array(a.gzhead.extra);a.pending_buf.set(h.subarray(a.gzindex,a.gzindex+s),a.pending),a.pending+=s,a.gzhead.hcrc&&a.pending>r&&(t.adler=H(t.adler,a.pending_buf,a.pending-r,r)),a.gzindex=0}a.status=73}if(73===a.status){if(a.gzhead.name){var l,d=a.pending;do{if(a.pending===a.pending_buf_size){if(a.gzhead.hcrc&&a.pending>d&&(t.adler=H(t.adler,a.pending_buf,a.pending-d,d)),gt(t),0!==a.pending)return a.last_flush=-1,tt;d=0}l=a.gzindex<a.gzhead.name.length?255&a.gzhead.name.charCodeAt(a.gzindex++):0,vt(a,l)}while(0!==l);a.gzhead.hcrc&&a.pending>d&&(t.adler=H(t.adler,a.pending_buf,a.pending-d,d)),a.gzindex=0}a.status=91}if(91===a.status){if(a.gzhead.comment){var _,u=a.pending;do{if(a.pending===a.pending_buf_size){if(a.gzhead.hcrc&&a.pending>u&&(t.adler=H(t.adler,a.pending_buf,a.pending-u,u)),gt(t),0!==a.pending)return a.last_flush=-1,tt;u=0}_=a.gzindex<a.gzhead.comment.length?255&a.gzhead.comment.charCodeAt(a.gzindex++):0,vt(a,_)}while(0!==_);a.gzhead.hcrc&&a.pending>u&&(t.adler=H(t.adler,a.pending_buf,a.pending-u,u))}a.status=103}if(103===a.status){if(a.gzhead.hcrc){if(a.pending+2>a.pending_buf_size&&(gt(t),0!==a.pending))return a.last_flush=-1,tt;vt(a,255&t.adler),vt(a,t.adler>>8&255),t.adler=0}if(a.status=113,gt(t),0!==a.pending)return a.last_flush=-1,tt}if(0!==t.avail_in||0!==a.lookahead||e!==W&&666!==a.status){var f=0===a.level?At(a,e):a.strategy===ot?function(t,e){for(var a;;){if(0===t.lookahead&&(zt(t),0===t.lookahead)){if(e===W)return 1;break}if(t.match_length=0,a=X(t,0,t.window[t.strstart]),t.lookahead--,t.strstart++,a&&(pt(t,!1),0===t.strm.avail_out))return 1}return t.insert=0,e===V?(pt(t,!0),0===t.strm.avail_out?3:4):t.sym_next&&(pt(t,!1),0===t.strm.avail_out)?1:2}(a,e):a.strategy===ht?function(t,e){for(var a,i,n,r,s=t.window;;){if(t.lookahead<=258){if(zt(t),t.lookahead<=258&&e===W)return 1;if(0===t.lookahead)break}if(t.match_length=0,t.lookahead>=3&&t.strstart>0&&((i=s[n=t.strstart-1])===s[++n]&&i===s[++n]&&i===s[++n])){r=t.strstart+258;do{}while(i===s[++n]&&i===s[++n]&&i===s[++n]&&i===s[++n]&&i===s[++n]&&i===s[++n]&&i===s[++n]&&i===s[++n]&&n<r);t.match_length=258-(r-n),t.match_length>t.lookahead&&(t.match_length=t.lookahead)}if(t.match_length>=3?(a=X(t,1,t.match_length-3),t.lookahead-=t.match_length,t.strstart+=t.match_length,t.match_length=0):(a=X(t,0,t.window[t.strstart]),t.lookahead--,t.strstart++),a&&(pt(t,!1),0===t.strm.avail_out))return 1}return t.insert=0,e===V?(pt(t,!0),0===t.strm.avail_out?3:4):t.sym_next&&(pt(t,!1),0===t.strm.avail_out)?1:2}(a,e):Ut[a.level].func(a,e);if(3!==f&&4!==f||(a.status=666),1===f||3===f)return 0===t.avail_out&&(a.last_flush=-1),tt;if(2===f&&(e===J?G(a):e!==$&&(Y(a,0,0,!1),e===Q&&(wt(a.head),0===a.lookahead&&(a.strstart=0,a.block_start=0,a.insert=0))),gt(t),0===t.avail_out))return a.last_flush=-1,tt}return e!==V?tt:a.wrap<=0?et:(2===a.wrap?(vt(a,255&t.adler),vt(a,t.adler>>8&255),vt(a,t.adler>>16&255),vt(a,t.adler>>24&255),vt(a,255&t.total_in),vt(a,t.total_in>>8&255),vt(a,t.total_in>>16&255),vt(a,t.total_in>>24&255)):(kt(a,t.adler>>>16),kt(a,65535&t.adler)),gt(t),a.wrap>0&&(a.wrap=-a.wrap),0!==a.pending?tt:et)},It=function(t){if(Tt(t))return at;var e=t.state.status;return t.state=null,113===e?ft(t,it):tt},Ct=function(t,e){var a=e.length;if(Tt(t))return at;var i=t.state,n=i.wrap;if(2===n||1===n&&42!==i.status||i.lookahead)return at;if(1===n&&(t.adler=C(t.adler,e,a,0)),i.wrap=0,a>=i.w_size){0===n&&(wt(i.head),i.strstart=0,i.block_start=0,i.insert=0);var r=new Uint8Array(i.w_size);r.set(e.subarray(a-i.w_size,a),0),e=r,a=i.w_size}var s=t.avail_in,o=t.next_in,h=t.input;for(t.avail_in=a,t.next_in=0,t.input=e,zt(i);i.lookahead>=3;){var l=i.strstart,d=i.lookahead-2;do{i.ins_h=bt(i,i.ins_h,i.window[l+3-1]),i.prev[l&i.w_mask]=i.head[i.ins_h],i.head[i.ins_h]=l,l++}while(--d);i.strstart=l,i.lookahead=2,zt(i)}return i.strstart+=i.lookahead,i.block_start=i.strstart,i.insert=i.lookahead,i.lookahead=0,i.match_length=i.prev_length=2,i.match_available=0,t.next_in=o,t.input=h,t.avail_in=s,i.wrap=n,tt},Mt=function(t,e){return Object.prototype.hasOwnProperty.call(t,e)},Ht=function(e){for(var a=Array.prototype.slice.call(arguments,1);a.length;){var i=a.shift();if(i){if("object"!=(0,t.default)(i))throw new TypeError(i+"must be non-object");for(var n in i)Mt(i,n)&&(e[n]=i[n])}}return e},jt=function(t){for(var e=0,a=0,i=t.length;a<i;a++)e+=t[a].length;for(var n=new Uint8Array(e),r=0,s=0,o=t.length;r<o;r++){var h=t[r];n.set(h,s),s+=h.length}return n},Kt=!0;try{String.fromCharCode.apply(null,new Uint8Array(1))}catch(e){Kt=!1}for(var Pt=new Uint8Array(256),Yt=0;Yt<256;Yt++)Pt[Yt]=Yt>=252?6:Yt>=248?5:Yt>=240?4:Yt>=224?3:Yt>=192?2:1;Pt[254]=Pt[254]=1;var qt=function(t){if("function"==typeof TextEncoder&&TextEncoder.prototype.encode)return(new TextEncoder).encode(t);var e,a,i,n,r,s=t.length,o=0;for(n=0;n<s;n++)55296==(64512&(a=t.charCodeAt(n)))&&n+1<s&&(56320==(64512&(i=t.charCodeAt(n+1)))&&(a=65536+(a-55296<<10)+(i-56320),n++)),o+=a<128?1:a<2048?2:a<65536?3:4;for(e=new Uint8Array(o),r=0,n=0;r<o;n++)55296==(64512&(a=t.charCodeAt(n)))&&n+1<s&&(56320==(64512&(i=t.charCodeAt(n+1)))&&(a=65536+(a-55296<<10)+(i-56320),n++)),a<128?e[r++]=a:a<2048?(e[r++]=192|a>>>6,e[r++]=128|63&a):a<65536?(e[r++]=224|a>>>12,e[r++]=128|a>>>6&63,e[r++]=128|63&a):(e[r++]=240|a>>>18,e[r++]=128|a>>>12&63,e[r++]=128|a>>>6&63,e[r++]=128|63&a);return e},Xt=function(t,e){var a,i,n=e||t.length;if("function"==typeof TextDecoder&&TextDecoder.prototype.decode)return(new TextDecoder).decode(t.subarray(0,e));var r=new Array(2*n);for(i=0,a=0;a<n;){var s=t[a++];if(s<128)r[i++]=s;else{var o=Pt[s];if(o>4)r[i++]=65533,a+=o-1;else{for(s&=2===o?31:3===o?15:7;o>1&&a<n;)s=s<<6|63&t[a++],o--;o>1?r[i++]=65533:s<65536?r[i++]=s:(s-=65536,r[i++]=55296|s>>10&1023,r[i++]=56320|1023&s)}}}return function(t,e){if(e<65534&&t.subarray&&Kt)return String.fromCharCode.apply(null,t.length===e?t:t.subarray(0,e));for(var a="",i=0;i<e;i++)a+=String.fromCharCode(t[i]);return a}(r,i)},Gt=function(t,e){(e=e||t.length)>t.length&&(e=t.length);for(var a=e-1;a>=0&&128==(192&t[a]);)a--;return a<0||0===a?e:a+Pt[t[a]]>e?a:e},Wt=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0},Jt=Object.prototype.toString,Qt=K.Z_NO_FLUSH,Vt=K.Z_SYNC_FLUSH,$t=K.Z_FULL_FLUSH,te=K.Z_FINISH,ee=K.Z_OK,ae=K.Z_STREAM_END,ie=K.Z_DEFAULT_COMPRESSION,ne=K.Z_DEFAULT_STRATEGY,re=K.Z_DEFLATED;function se(t){this.options=Ht({level:ie,method:re,chunkSize:16384,windowBits:15,memLevel:8,strategy:ne},t||{});var e=this.options;e.raw&&e.windowBits>0?e.windowBits=-e.windowBits:e.gzip&&e.windowBits>0&&e.windowBits<16&&(e.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new Wt,this.strm.avail_out=0;var a=Lt(this.strm,e.level,e.method,e.windowBits,e.memLevel,e.strategy);if(a!==ee)throw new Error(j[a]);if(e.header&&Bt(this.strm,e.header),e.dictionary){var i;if(i="string"==typeof e.dictionary?qt(e.dictionary):"[object ArrayBuffer]"===Jt.call(e.dictionary)?new Uint8Array(e.dictionary):e.dictionary,(a=Ct(this.strm,i))!==ee)throw new Error(j[a]);this._dict_set=!0}}function oe(t,e){var a=new se(e);if(a.push(t,!0),a.err)throw a.msg||j[a.err];return a.result}se.prototype.push=function(t,e){var a,i,n=this.strm,r=this.options.chunkSize;if(this.ended)return!1;for(i=e===~~e?e:!0===e?te:Qt,"string"==typeof t?n.input=qt(t):"[object ArrayBuffer]"===Jt.call(t)?n.input=new Uint8Array(t):n.input=t,n.next_in=0,n.avail_in=n.input.length;;)if(0===n.avail_out&&(n.output=new Uint8Array(r),n.next_out=0,n.avail_out=r),(i===Vt||i===$t)&&n.avail_out<=6)this.onData(n.output.subarray(0,n.next_out)),n.avail_out=0;else{if((a=Nt(n,i))===ae)return n.next_out>0&&this.onData(n.output.subarray(0,n.next_out)),a=It(this.strm),this.onEnd(a),this.ended=!0,a===ee;if(0!==n.avail_out){if(i>0&&n.next_out>0)this.onData(n.output.subarray(0,n.next_out)),n.avail_out=0;else if(0===n.avail_in)break}else this.onData(n.output)}return!0},se.prototype.onData=function(t){this.chunks.push(t)},se.prototype.onEnd=function(t){t===ee&&(this.result=jt(this.chunks)),this.chunks=[],this.err=t,this.msg=this.strm.msg};var he=se,le=oe,de=function(t,e){return(e=e||{}).raw=!0,oe(t,e)},_e=function(t,e){return(e=e||{}).gzip=!0,oe(t,e)},ue=16209,fe=function(t,e){var a,i,n,r,s,o,h,l,d,_,u,f,c,w,m,b,g,p,v,k,y,x,z,A,E=t.state;a=t.next_in,z=t.input,i=a+(t.avail_in-5),n=t.next_out,A=t.output,r=n-(e-t.avail_out),s=n+(t.avail_out-257),o=E.dmax,h=E.wsize,l=E.whave,d=E.wnext,_=E.window,u=E.hold,f=E.bits,c=E.lencode,w=E.distcode,m=(1<<E.lenbits)-1,b=(1<<E.distbits)-1;t:do{f<15&&(u+=z[a++]<<f,f+=8,u+=z[a++]<<f,f+=8),g=c[u&m];e:for(;;){if(u>>>=p=g>>>24,f-=p,0===(p=g>>>16&255))A[n++]=65535&g;else{if(!(16&p)){if(0==(64&p)){g=c[(65535&g)+(u&(1<<p)-1)];continue e}if(32&p){E.mode=16191;break t}t.msg="invalid literal/length code",E.mode=ue;break t}v=65535&g,(p&=15)&&(f<p&&(u+=z[a++]<<f,f+=8),v+=u&(1<<p)-1,u>>>=p,f-=p),f<15&&(u+=z[a++]<<f,f+=8,u+=z[a++]<<f,f+=8),g=w[u&b];a:for(;;){if(u>>>=p=g>>>24,f-=p,!(16&(p=g>>>16&255))){if(0==(64&p)){g=w[(65535&g)+(u&(1<<p)-1)];continue a}t.msg="invalid distance code",E.mode=ue;break t}if(k=65535&g,f<(p&=15)&&(u+=z[a++]<<f,(f+=8)<p&&(u+=z[a++]<<f,f+=8)),(k+=u&(1<<p)-1)>o){t.msg="invalid distance too far back",E.mode=ue;break t}if(u>>>=p,f-=p,k>(p=n-r)){if((p=k-p)>l&&E.sane){t.msg="invalid distance too far back",E.mode=ue;break t}if(y=0,x=_,0===d){if(y+=h-p,p<v){v-=p;do{A[n++]=_[y++]}while(--p);y=n-k,x=A}}else if(d<p){if(y+=h+d-p,(p-=d)<v){v-=p;do{A[n++]=_[y++]}while(--p);if(y=0,d<v){v-=p=d;do{A[n++]=_[y++]}while(--p);y=n-k,x=A}}}else if(y+=d-p,p<v){v-=p;do{A[n++]=_[y++]}while(--p);y=n-k,x=A}for(;v>2;)A[n++]=x[y++],A[n++]=x[y++],A[n++]=x[y++],v-=3;v&&(A[n++]=x[y++],v>1&&(A[n++]=x[y++]))}else{y=n-k;do{A[n++]=A[y++],A[n++]=A[y++],A[n++]=A[y++],v-=3}while(v>2);v&&(A[n++]=A[y++],v>1&&(A[n++]=A[y++]))}break}}break}}while(a<i&&n<s);a-=v=f>>3,u&=(1<<(f-=v<<3))-1,t.next_in=a,t.next_out=n,t.avail_in=a<i?i-a+5:5-(a-i),t.avail_out=n<s?s-n+257:257-(n-s),E.hold=u,E.bits=f},ce=new Uint16Array([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0]),we=new Uint8Array([16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78]),me=new Uint16Array([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0]),be=new Uint8Array([16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64]),ge=function(t,e,a,i,n,r,s,o){var h,l,d,_,u,f,c,w,m,b=o.bits,g=0,p=0,v=0,k=0,y=0,x=0,z=0,A=0,E=0,R=0,Z=null,U=new Uint16Array(16),S=new Uint16Array(16),T=null;for(g=0;g<=15;g++)U[g]=0;for(p=0;p<i;p++)U[e[a+p]]++;for(y=b,k=15;k>=1&&0===U[k];k--);if(y>k&&(y=k),0===k)return n[r++]=20971520,n[r++]=20971520,o.bits=1,0;for(v=1;v<k&&0===U[v];v++);for(y<v&&(y=v),A=1,g=1;g<=15;g++)if(A<<=1,(A-=U[g])<0)return-1;if(A>0&&(0===t||1!==k))return-1;for(S[1]=0,g=1;g<15;g++)S[g+1]=S[g]+U[g];for(p=0;p<i;p++)0!==e[a+p]&&(s[S[e[a+p]]++]=p);if(0===t?(Z=T=s,f=20):1===t?(Z=ce,T=we,f=257):(Z=me,T=be,f=0),R=0,p=0,g=v,u=r,x=y,z=0,d=-1,_=(E=1<<y)-1,1===t&&E>852||2===t&&E>592)return 1;for(;;){c=g-z,s[p]+1<f?(w=0,m=s[p]):s[p]>=f?(w=T[s[p]-f],m=Z[s[p]-f]):(w=96,m=0),h=1<<g-z,v=l=1<<x;do{n[u+(R>>z)+(l-=h)]=c<<24|w<<16|m|0}while(0!==l);for(h=1<<g-1;R&h;)h>>=1;if(0!==h?(R&=h-1,R+=h):R=0,p++,0==--U[g]){if(g===k)break;g=e[a+s[p]]}if(g>y&&(R&_)!==d){for(0===z&&(z=y),u+=v,A=1<<(x=g-z);x+z<k&&!((A-=U[x+z])<=0);)x++,A<<=1;if(E+=1<<x,1===t&&E>852||2===t&&E>592)return 1;n[d=R&_]=y<<24|x<<16|u-r|0}}return 0!==R&&(n[u+R]=g-z<<24|64<<16|0),o.bits=y,0},pe=K.Z_FINISH,ve=K.Z_BLOCK,ke=K.Z_TREES,ye=K.Z_OK,xe=K.Z_STREAM_END,ze=K.Z_NEED_DICT,Ae=K.Z_STREAM_ERROR,Ee=K.Z_DATA_ERROR,Re=K.Z_MEM_ERROR,Ze=K.Z_BUF_ERROR,Ue=K.Z_DEFLATED,Se=16180,Te=16190,De=16191,Oe=16199,Fe=16200,Le=16209,Be=function(t){return(t>>>24&255)+(t>>>8&65280)+((65280&t)<<8)+((255&t)<<24)};function Ne(){this.strm=null,this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new Uint16Array(320),this.work=new Uint16Array(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}var Ie,Ce,Me=function(t){if(!t)return 1;var e=t.state;return!e||e.strm!==t||e.mode<Se||e.mode>16211?1:0},He=function(t){if(Me(t))return Ae;var e=t.state;return t.total_in=t.total_out=e.total=0,t.msg="",e.wrap&&(t.adler=1&e.wrap),e.mode=Se,e.last=0,e.havedict=0,e.flags=-1,e.dmax=32768,e.head=null,e.hold=0,e.bits=0,e.lencode=e.lendyn=new Int32Array(852),e.distcode=e.distdyn=new Int32Array(592),e.sane=1,e.back=-1,ye},je=function(t){if(Me(t))return Ae;var e=t.state;return e.wsize=0,e.whave=0,e.wnext=0,He(t)},Ke=function(t,e){var a;if(Me(t))return Ae;var i=t.state;return e<0?(a=0,e=-e):(a=5+(e>>4),e<48&&(e&=15)),e&&(e<8||e>15)?Ae:(null!==i.window&&i.wbits!==e&&(i.window=null),i.wrap=a,i.wbits=e,je(t))},Pe=function(t,e){if(!t)return Ae;var a=new Ne;t.state=a,a.strm=t,a.window=null,a.mode=Se;var i=Ke(t,e);return i!==ye&&(t.state=null),i},Ye=!0,qe=function(t){if(Ye){Ie=new Int32Array(512),Ce=new Int32Array(32);for(var e=0;e<144;)t.lens[e++]=8;for(;e<256;)t.lens[e++]=9;for(;e<280;)t.lens[e++]=7;for(;e<288;)t.lens[e++]=8;for(ge(1,t.lens,0,288,Ie,0,t.work,{bits:9}),e=0;e<32;)t.lens[e++]=5;ge(2,t.lens,0,32,Ce,0,t.work,{bits:5}),Ye=!1}t.lencode=Ie,t.lenbits=9,t.distcode=Ce,t.distbits=5},Xe=function(t,e,a,i){var n,r=t.state;return null===r.window&&(r.wsize=1<<r.wbits,r.wnext=0,r.whave=0,r.window=new Uint8Array(r.wsize)),i>=r.wsize?(r.window.set(e.subarray(a-r.wsize,a),0),r.wnext=0,r.whave=r.wsize):((n=r.wsize-r.wnext)>i&&(n=i),r.window.set(e.subarray(a-i,a-i+n),r.wnext),(i-=n)?(r.window.set(e.subarray(a-i,a),0),r.wnext=i,r.whave=r.wsize):(r.wnext+=n,r.wnext===r.wsize&&(r.wnext=0),r.whave<r.wsize&&(r.whave+=n))),0},Ge=je,We=Pe,Je=function(t,e){var a,i,n,r,s,o,h,l,d,_,u,f,c,w,m,b,g,p,v,k,y,x,z,A,E=0,R=new Uint8Array(4),Z=new Uint8Array([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]);if(Me(t)||!t.output||!t.input&&0!==t.avail_in)return Ae;(a=t.state).mode===De&&(a.mode=16192),s=t.next_out,n=t.output,h=t.avail_out,r=t.next_in,i=t.input,o=t.avail_in,l=a.hold,d=a.bits,_=o,u=h,x=ye;t:for(;;)switch(a.mode){case Se:if(0===a.wrap){a.mode=16192;break}for(;d<16;){if(0===o)break t;o--,l+=i[r++]<<d,d+=8}if(2&a.wrap&&35615===l){0===a.wbits&&(a.wbits=15),a.check=0,R[0]=255&l,R[1]=l>>>8&255,a.check=H(a.check,R,2,0),l=0,d=0,a.mode=16181;break}if(a.head&&(a.head.done=!1),!(1&a.wrap)||(((255&l)<<8)+(l>>8))%31){t.msg="incorrect header check",a.mode=Le;break}if((15&l)!==Ue){t.msg="unknown compression method",a.mode=Le;break}if(d-=4,y=8+(15&(l>>>=4)),0===a.wbits&&(a.wbits=y),y>15||y>a.wbits){t.msg="invalid window size",a.mode=Le;break}a.dmax=1<<a.wbits,a.flags=0,t.adler=a.check=1,a.mode=512&l?16189:De,l=0,d=0;break;case 16181:for(;d<16;){if(0===o)break t;o--,l+=i[r++]<<d,d+=8}if(a.flags=l,(255&a.flags)!==Ue){t.msg="unknown compression method",a.mode=Le;break}if(57344&a.flags){t.msg="unknown header flags set",a.mode=Le;break}a.head&&(a.head.text=l>>8&1),512&a.flags&&4&a.wrap&&(R[0]=255&l,R[1]=l>>>8&255,a.check=H(a.check,R,2,0)),l=0,d=0,a.mode=16182;case 16182:for(;d<32;){if(0===o)break t;o--,l+=i[r++]<<d,d+=8}a.head&&(a.head.time=l),512&a.flags&&4&a.wrap&&(R[0]=255&l,R[1]=l>>>8&255,R[2]=l>>>16&255,R[3]=l>>>24&255,a.check=H(a.check,R,4,0)),l=0,d=0,a.mode=16183;case 16183:for(;d<16;){if(0===o)break t;o--,l+=i[r++]<<d,d+=8}a.head&&(a.head.xflags=255&l,a.head.os=l>>8),512&a.flags&&4&a.wrap&&(R[0]=255&l,R[1]=l>>>8&255,a.check=H(a.check,R,2,0)),l=0,d=0,a.mode=16184;case 16184:if(1024&a.flags){for(;d<16;){if(0===o)break t;o--,l+=i[r++]<<d,d+=8}a.length=l,a.head&&(a.head.extra_len=l),512&a.flags&&4&a.wrap&&(R[0]=255&l,R[1]=l>>>8&255,a.check=H(a.check,R,2,0)),l=0,d=0}else a.head&&(a.head.extra=null);a.mode=16185;case 16185:if(1024&a.flags&&((f=a.length)>o&&(f=o),f&&(a.head&&(y=a.head.extra_len-a.length,a.head.extra||(a.head.extra=new Uint8Array(a.head.extra_len)),a.head.extra.set(i.subarray(r,r+f),y)),512&a.flags&&4&a.wrap&&(a.check=H(a.check,i,f,r)),o-=f,r+=f,a.length-=f),a.length))break t;a.length=0,a.mode=16186;case 16186:if(2048&a.flags){if(0===o)break t;f=0;do{y=i[r+f++],a.head&&y&&a.length<65536&&(a.head.name+=String.fromCharCode(y))}while(y&&f<o);if(512&a.flags&&4&a.wrap&&(a.check=H(a.check,i,f,r)),o-=f,r+=f,y)break t}else a.head&&(a.head.name=null);a.length=0,a.mode=16187;case 16187:if(4096&a.flags){if(0===o)break t;f=0;do{y=i[r+f++],a.head&&y&&a.length<65536&&(a.head.comment+=String.fromCharCode(y))}while(y&&f<o);if(512&a.flags&&4&a.wrap&&(a.check=H(a.check,i,f,r)),o-=f,r+=f,y)break t}else a.head&&(a.head.comment=null);a.mode=16188;case 16188:if(512&a.flags){for(;d<16;){if(0===o)break t;o--,l+=i[r++]<<d,d+=8}if(4&a.wrap&&l!==(65535&a.check)){t.msg="header crc mismatch",a.mode=Le;break}l=0,d=0}a.head&&(a.head.hcrc=a.flags>>9&1,a.head.done=!0),t.adler=a.check=0,a.mode=De;break;case 16189:for(;d<32;){if(0===o)break t;o--,l+=i[r++]<<d,d+=8}t.adler=a.check=Be(l),l=0,d=0,a.mode=Te;case Te:if(0===a.havedict)return t.next_out=s,t.avail_out=h,t.next_in=r,t.avail_in=o,a.hold=l,a.bits=d,ze;t.adler=a.check=1,a.mode=De;case De:if(e===ve||e===ke)break t;case 16192:if(a.last){l>>>=7&d,d-=7&d,a.mode=16206;break}for(;d<3;){if(0===o)break t;o--,l+=i[r++]<<d,d+=8}switch(a.last=1&l,d-=1,3&(l>>>=1)){case 0:a.mode=16193;break;case 1:if(qe(a),a.mode=Oe,e===ke){l>>>=2,d-=2;break t}break;case 2:a.mode=16196;break;case 3:t.msg="invalid block type",a.mode=Le}l>>>=2,d-=2;break;case 16193:for(l>>>=7&d,d-=7&d;d<32;){if(0===o)break t;o--,l+=i[r++]<<d,d+=8}if((65535&l)!=(l>>>16^65535)){t.msg="invalid stored block lengths",a.mode=Le;break}if(a.length=65535&l,l=0,d=0,a.mode=16194,e===ke)break t;case 16194:a.mode=16195;case 16195:if(f=a.length){if(f>o&&(f=o),f>h&&(f=h),0===f)break t;n.set(i.subarray(r,r+f),s),o-=f,r+=f,h-=f,s+=f,a.length-=f;break}a.mode=De;break;case 16196:for(;d<14;){if(0===o)break t;o--,l+=i[r++]<<d,d+=8}if(a.nlen=257+(31&l),l>>>=5,d-=5,a.ndist=1+(31&l),l>>>=5,d-=5,a.ncode=4+(15&l),l>>>=4,d-=4,a.nlen>286||a.ndist>30){t.msg="too many length or distance symbols",a.mode=Le;break}a.have=0,a.mode=16197;case 16197:for(;a.have<a.ncode;){for(;d<3;){if(0===o)break t;o--,l+=i[r++]<<d,d+=8}a.lens[Z[a.have++]]=7&l,l>>>=3,d-=3}for(;a.have<19;)a.lens[Z[a.have++]]=0;if(a.lencode=a.lendyn,a.lenbits=7,z={bits:a.lenbits},x=ge(0,a.lens,0,19,a.lencode,0,a.work,z),a.lenbits=z.bits,x){t.msg="invalid code lengths set",a.mode=Le;break}a.have=0,a.mode=16198;case 16198:for(;a.have<a.nlen+a.ndist;){for(;b=(E=a.lencode[l&(1<<a.lenbits)-1])>>>16&255,g=65535&E,!((m=E>>>24)<=d);){if(0===o)break t;o--,l+=i[r++]<<d,d+=8}if(g<16)l>>>=m,d-=m,a.lens[a.have++]=g;else{if(16===g){for(A=m+2;d<A;){if(0===o)break t;o--,l+=i[r++]<<d,d+=8}if(l>>>=m,d-=m,0===a.have){t.msg="invalid bit length repeat",a.mode=Le;break}y=a.lens[a.have-1],f=3+(3&l),l>>>=2,d-=2}else if(17===g){for(A=m+3;d<A;){if(0===o)break t;o--,l+=i[r++]<<d,d+=8}d-=m,y=0,f=3+(7&(l>>>=m)),l>>>=3,d-=3}else{for(A=m+7;d<A;){if(0===o)break t;o--,l+=i[r++]<<d,d+=8}d-=m,y=0,f=11+(127&(l>>>=m)),l>>>=7,d-=7}if(a.have+f>a.nlen+a.ndist){t.msg="invalid bit length repeat",a.mode=Le;break}for(;f--;)a.lens[a.have++]=y}}if(a.mode===Le)break;if(0===a.lens[256]){t.msg="invalid code -- missing end-of-block",a.mode=Le;break}if(a.lenbits=9,z={bits:a.lenbits},x=ge(1,a.lens,0,a.nlen,a.lencode,0,a.work,z),a.lenbits=z.bits,x){t.msg="invalid literal/lengths set",a.mode=Le;break}if(a.distbits=6,a.distcode=a.distdyn,z={bits:a.distbits},x=ge(2,a.lens,a.nlen,a.ndist,a.distcode,0,a.work,z),a.distbits=z.bits,x){t.msg="invalid distances set",a.mode=Le;break}if(a.mode=Oe,e===ke)break t;case Oe:a.mode=Fe;case Fe:if(o>=6&&h>=258){t.next_out=s,t.avail_out=h,t.next_in=r,t.avail_in=o,a.hold=l,a.bits=d,fe(t,u),s=t.next_out,n=t.output,h=t.avail_out,r=t.next_in,i=t.input,o=t.avail_in,l=a.hold,d=a.bits,a.mode===De&&(a.back=-1);break}for(a.back=0;b=(E=a.lencode[l&(1<<a.lenbits)-1])>>>16&255,g=65535&E,!((m=E>>>24)<=d);){if(0===o)break t;o--,l+=i[r++]<<d,d+=8}if(b&&0==(240&b)){for(p=m,v=b,k=g;b=(E=a.lencode[k+((l&(1<<p+v)-1)>>p)])>>>16&255,g=65535&E,!(p+(m=E>>>24)<=d);){if(0===o)break t;o--,l+=i[r++]<<d,d+=8}l>>>=p,d-=p,a.back+=p}if(l>>>=m,d-=m,a.back+=m,a.length=g,0===b){a.mode=16205;break}if(32&b){a.back=-1,a.mode=De;break}if(64&b){t.msg="invalid literal/length code",a.mode=Le;break}a.extra=15&b,a.mode=16201;case 16201:if(a.extra){for(A=a.extra;d<A;){if(0===o)break t;o--,l+=i[r++]<<d,d+=8}a.length+=l&(1<<a.extra)-1,l>>>=a.extra,d-=a.extra,a.back+=a.extra}a.was=a.length,a.mode=16202;case 16202:for(;b=(E=a.distcode[l&(1<<a.distbits)-1])>>>16&255,g=65535&E,!((m=E>>>24)<=d);){if(0===o)break t;o--,l+=i[r++]<<d,d+=8}if(0==(240&b)){for(p=m,v=b,k=g;b=(E=a.distcode[k+((l&(1<<p+v)-1)>>p)])>>>16&255,g=65535&E,!(p+(m=E>>>24)<=d);){if(0===o)break t;o--,l+=i[r++]<<d,d+=8}l>>>=p,d-=p,a.back+=p}if(l>>>=m,d-=m,a.back+=m,64&b){t.msg="invalid distance code",a.mode=Le;break}a.offset=g,a.extra=15&b,a.mode=16203;case 16203:if(a.extra){for(A=a.extra;d<A;){if(0===o)break t;o--,l+=i[r++]<<d,d+=8}a.offset+=l&(1<<a.extra)-1,l>>>=a.extra,d-=a.extra,a.back+=a.extra}if(a.offset>a.dmax){t.msg="invalid distance too far back",a.mode=Le;break}a.mode=16204;case 16204:if(0===h)break t;if(f=u-h,a.offset>f){if((f=a.offset-f)>a.whave&&a.sane){t.msg="invalid distance too far back",a.mode=Le;break}f>a.wnext?(f-=a.wnext,c=a.wsize-f):c=a.wnext-f,f>a.length&&(f=a.length),w=a.window}else w=n,c=s-a.offset,f=a.length;f>h&&(f=h),h-=f,a.length-=f;do{n[s++]=w[c++]}while(--f);0===a.length&&(a.mode=Fe);break;case 16205:if(0===h)break t;n[s++]=a.length,h--,a.mode=Fe;break;case 16206:if(a.wrap){for(;d<32;){if(0===o)break t;o--,l|=i[r++]<<d,d+=8}if(u-=h,t.total_out+=u,a.total+=u,4&a.wrap&&u&&(t.adler=a.check=a.flags?H(a.check,n,u,s-u):C(a.check,n,u,s-u)),u=h,4&a.wrap&&(a.flags?l:Be(l))!==a.check){t.msg="incorrect data check",a.mode=Le;break}l=0,d=0}a.mode=16207;case 16207:if(a.wrap&&a.flags){for(;d<32;){if(0===o)break t;o--,l+=i[r++]<<d,d+=8}if(4&a.wrap&&l!==(4294967295&a.total)){t.msg="incorrect length check",a.mode=Le;break}l=0,d=0}a.mode=16208;case 16208:x=xe;break t;case Le:x=Ee;break t;case 16210:return Re;default:return Ae}return t.next_out=s,t.avail_out=h,t.next_in=r,t.avail_in=o,a.hold=l,a.bits=d,(a.wsize||u!==t.avail_out&&a.mode<Le&&(a.mode<16206||e!==pe))&&Xe(t,t.output,t.next_out,u-t.avail_out),_-=t.avail_in,u-=t.avail_out,t.total_in+=_,t.total_out+=u,a.total+=u,4&a.wrap&&u&&(t.adler=a.check=a.flags?H(a.check,n,u,t.next_out-u):C(a.check,n,u,t.next_out-u)),t.data_type=a.bits+(a.last?64:0)+(a.mode===De?128:0)+(a.mode===Oe||16194===a.mode?256:0),(0===_&&0===u||e===pe)&&x===ye&&(x=Ze),x},Qe=function(t){if(Me(t))return Ae;var e=t.state;return e.window&&(e.window=null),t.state=null,ye},Ve=function(t,e){if(Me(t))return Ae;var a=t.state;return 0==(2&a.wrap)?Ae:(a.head=e,e.done=!1,ye)},$e=function(t,e){var a,i=e.length;return Me(t)?Ae:0!==(a=t.state).wrap&&a.mode!==Te?Ae:a.mode===Te&&C(1,e,i,0)!==a.check?Ee:Xe(t,e,i,i)?(a.mode=16210,Re):(a.havedict=1,ye)},ta=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1},ea=Object.prototype.toString,aa=K.Z_NO_FLUSH,ia=K.Z_FINISH,na=K.Z_OK,ra=K.Z_STREAM_END,sa=K.Z_NEED_DICT,oa=K.Z_STREAM_ERROR,ha=K.Z_DATA_ERROR,la=K.Z_MEM_ERROR;function da(t){this.options=Ht({chunkSize:65536,windowBits:15,to:""},t||{});var e=this.options;e.raw&&e.windowBits>=0&&e.windowBits<16&&(e.windowBits=-e.windowBits,0===e.windowBits&&(e.windowBits=-15)),!(e.windowBits>=0&&e.windowBits<16)||t&&t.windowBits||(e.windowBits+=32),e.windowBits>15&&e.windowBits<48&&0==(15&e.windowBits)&&(e.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new Wt,this.strm.avail_out=0;var a=We(this.strm,e.windowBits);if(a!==na)throw new Error(j[a]);if(this.header=new ta,Ve(this.strm,this.header),e.dictionary&&("string"==typeof e.dictionary?e.dictionary=qt(e.dictionary):"[object ArrayBuffer]"===ea.call(e.dictionary)&&(e.dictionary=new Uint8Array(e.dictionary)),e.raw&&(a=$e(this.strm,e.dictionary))!==na))throw new Error(j[a])}function _a(t,e){var a=new da(e);if(a.push(t),a.err)throw a.msg||j[a.err];return a.result}da.prototype.push=function(t,e){var a,i,n,r=this.strm,s=this.options.chunkSize,o=this.options.dictionary;if(this.ended)return!1;for(i=e===~~e?e:!0===e?ia:aa,"[object ArrayBuffer]"===ea.call(t)?r.input=new Uint8Array(t):r.input=t,r.next_in=0,r.avail_in=r.input.length;;){for(0===r.avail_out&&(r.output=new Uint8Array(s),r.next_out=0,r.avail_out=s),(a=Je(r,i))===sa&&o&&((a=$e(r,o))===na?a=Je(r,i):a===ha&&(a=sa));r.avail_in>0&&a===ra&&r.state.wrap>0&&0!==t[r.next_in];)Ge(r),a=Je(r,i);switch(a){case oa:case ha:case sa:case la:return this.onEnd(a),this.ended=!0,!1}if(n=r.avail_out,r.next_out&&(0===r.avail_out||a===ra))if("string"===this.options.to){var h=Gt(r.output,r.next_out),l=r.next_out-h,d=Xt(r.output,h);r.next_out=l,r.avail_out=s-l,l&&r.output.set(r.output.subarray(h,h+l),0),this.onData(d)}else this.onData(r.output.length===r.next_out?r.output:r.output.subarray(0,r.next_out));if(a!==na||0!==n){if(a===ra)return a=Qe(this.strm),this.onEnd(a),this.ended=!0,!0;if(0===r.avail_in)break}}return!0},da.prototype.onData=function(t){this.chunks.push(t)},da.prototype.onEnd=function(t){t===na&&("string"===this.options.to?this.result=this.chunks.join(""):this.result=jt(this.chunks)),this.chunks=[],this.err=t,this.msg=this.strm.msg};var ua=he,fa=le,ca=de,wa=_e,ma=da,ba=_a,ga=function(t,e){return(e=e||{}).raw=!0,_a(t,e)},pa=_a,va=K,ka={Deflate:ua,deflate:fa,deflateRaw:ca,gzip:wa,Inflate:ma,inflate:ba,inflateRaw:ga,ungzip:pa,constants:va};e.Deflate=ua,e.Inflate=ma,e.constants=va,e.default=ka,e.deflate=fa,e.deflateRaw=ca,e.gzip=wa,e.inflate=ba,e.inflateRaw=ga,e.ungzip=pa,Object.defineProperty(e,"__esModule",{value:!0})})); 
 			}); 
		define("api/utils/sign.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(t,n){var u=[],a=Object.keys(n);for(var o in a){var s=a[o];u.push(n[s])}for(var i=a.length,h=t,v=parseInt(i/4)+1,f=0;f<v;f++){h=e(h);u.push(h.toString(16))}var p=u.join("");return"01"+(0,r.hash32)(p,256).toString(16)};var r=require("./murmurhash2");function e(r){return 32767&214013*r+2531011>>16} 
 			}); 
		define("api/utils/util.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports={isEmpty:function(r){return null==r||0===r.length},isMatch:function(r,t){return r===t},toArray:function r(t){for(var n=[],e=0;e<t.length;++e){var i=t[e];if(Array.isArray(i)){var o=r(i);n=n.concat(o)}else n.push(i)}return n},getError:function(r){return r?r instanceof Error?r.message:JSON.stringify(r):""}}; 
 			}); 
		define("api/utils/uuid.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";function t(){}function r(t,r){return Math.floor(Math.random()*(r-t+1))+t}t.maxFromBits=function(t){return Math.pow(2,t)},t.limitUI04=t.maxFromBits(4),t.limitUI06=t.maxFromBits(6),t.limitUI08=t.maxFromBits(8),t.limitUI12=t.maxFromBits(12),t.limitUI14=t.maxFromBits(14),t.limitUI16=t.maxFromBits(16),t.limitUI32=t.maxFromBits(32),t.limitUI40=t.maxFromBits(40),t.limitUI48=t.maxFromBits(48),t.randomUI04=function(){return r(0,t.limitUI04-1)},t.randomUI06=function(){return r(0,t.limitUI06-1)},t.randomUI08=function(){return r(0,t.limitUI08-1)},t.randomUI12=function(){return r(0,t.limitUI12-1)},t.randomUI14=function(){return r(0,t.limitUI14-1)},t.randomUI16=function(){return r(0,t.limitUI16-1)},t.randomUI32=function(){return r(0,t.limitUI32-1)},t.randomUI40=function(){return(0|Math.random()*(1<<30))+(0|1024*Math.random())*(1<<30)},t.randomUI48=function(){return(0|Math.random()*(1<<30))+(0|Math.random()*(1<<18))*(1<<30)},t.paddedString=function(t,r,n){n=n||"0";for(var i=r-(t=String(t)).length;i>0;i>>>=1,n+=n)1&i&&(t=n+t);return t},t.prototype.fromParts=function(r,n,i,e,o,a){return this.version=i>>12&15,this.hex=t.paddedString(r.toString(16),8)+"-"+t.paddedString(n.toString(16),4)+"-"+t.paddedString(i.toString(16),4)+"-"+t.paddedString(e.toString(16),2)+t.paddedString(o.toString(16),2)+"-"+t.paddedString(a.toString(16),12),this},t.prototype.toString=function(){return this.hex},t.prototype.toURN=function(){return"urn:uuid:"+this.hex},t.prototype.toBytes=function(){for(var t=this.hex.split("-"),r=[],n=0,i=0;i<t.length;i++)for(var e=0;e<t[i].length;e+=2)r[n++]=parseInt(t[i].substr(e,2),16);return r},t.prototype.equals=function(t){return t instanceof UUID&&this.hex===t.hex},t.getTimeFieldValues=function(t){var r=t-Date.UTC(1582,9,15),n=r/4294967296*1e4&268435455;return{low:1e4*(268435455&r)%4294967296,mid:65535&n,hi:n>>>16,timestamp:r}},t._create4=function(){return(new t).fromParts(t.randomUI32(),t.randomUI16(),16384|t.randomUI12(),128|t.randomUI06(),t.randomUI08(),t.randomUI48())},t._create1=function(){var r=(new Date).getTime(),n=t.randomUI14(),i=1099511627776*(1|t.randomUI08())+t.randomUI40(),e=t.randomUI04(),o=0;r!=o?(r<o&&n++,o=r,e=t.randomUI04()):Math.random()<1/4&&e<9984?e+=1+t.randomUI04():n++;var a=t.getTimeFieldValues(o),m=a.low+e,u=4095&a.hi|4096,d=(n&=16383)>>>8|128,f=255&n;return(new t).fromParts(m,a.mid,u,d,f,i)},t.create=function(t){return this["_create"+(t=t||4)]()},t.fromTime=function(r,n){n=n||!1;var i=t.getTimeFieldValues(r),e=i.low,o=4095&i.hi|4096;return!1===n?(new t).fromParts(e,i.mid,o,0,0,0):(new t).fromParts(e,i.mid,o,128|t.limitUI06,t.limitUI08-1,t.limitUI48-1)},t.firstFromTime=function(r){return t.fromTime(r,!1)},t.lastFromTime=function(r){return t.fromTime(r,!0)},t.fromURN=function(r){var n;return(n=/^(?:urn:uuid:|\{)?([0-9a-f]{8})-([0-9a-f]{4})-([0-9a-f]{4})-([0-9a-f]{2})([0-9a-f]{2})-([0-9a-f]{12})(?:\})?$/i.exec(r))?(new t).fromParts(parseInt(n[1],16),parseInt(n[2],16),parseInt(n[3],16),parseInt(n[4],16),parseInt(n[5],16),parseInt(n[6],16)):null},t.fromBytes=function(r){if(r.length<5)return null;for(var n="",i=0,e=[4,2,2,2,6],o=0;o<e.length;o++){for(var a=0;a<e[o];a++){var m=r[i++].toString(16);1==m.length&&(m="0"+m),n+=m}6!==e[o]&&(n+="-")}return t.fromURN(n)},t.fromBinary=function(r){for(var n=[],i=0;i<r.length;i++)if(n[i]=r.charCodeAt(i),n[i]>255||n[i]<0)throw new Error("Unexpected byte in binary data.");return t.fromBytes(n)},t.new=function(){return this.create(4)},t.newTS=function(){return this.create(1)},module.exports={UUIDjs:t}; 
 			}); 
		define("api/utils/xxtea.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";function r(r,e){var n=r.length,t=n<<2;if(e){var a=r[n-1];if(a<(t-=4)-3||a>t)return null;t=a}for(var o=new Uint8Array(t),i=0;i<t;++i)o[i]=r[i>>>2]>>>((3&i)<<3);return o}function e(r,e){var n,t=r.length,a=t>>>2;0!=(3&t)&&++a,e?(n=new Uint32Array(a+1))[a]=t:n=new Uint32Array(a);for(var o=0;o<t;++o)n[o>>2]|=r[o]<<((3&o)<<3);return n}function n(r,e,n,t,a,o){return(n>>>5^e<<2)+(e>>>3^n<<4)^(r^e)+(o[3&t^a]^n)}function t(r){if(r.length<16){var e=new Uint8Array(16);e.set(r),r=e}return r}module.exports={encrypt:function(a,o){return null==a||0===a.length?a:r(function(r,e){var t,a,o,i,f,c,u=r.length,s=u-1;for(a=r[s],o=0,c=0|Math.floor(6+52/u);c>0;--c){for(i=(o+=2654435769)>>>2&3,f=0;f<s;++f)t=r[f+1],a=r[f]+=n(o,t,a,f,i,e);t=r[0],a=r[s]+=n(o,t,a,f,i,e)}return r}(e(a,!0),e(t(o),!1)),!1)},decrypt:function(a,o){return null==a||0===a.length?a:r(function(r,e){var t,a,o,i,f,c=r.length,u=c-1;for(t=r[0],o=2654435769*Math.floor(6+52/c);0!==o;o-=2654435769){for(i=o>>>2&3,f=u;f>0;--f)a=r[f-1],t=r[f]-=n(o,t,a,f,i,e);a=r[u],t=r[0]-=n(o,t,a,f,i,e)}return r}(e(a,!1),e(t(o),!1)),!0)},toBytes:function(r){var e=r.length;if(0!==e){for(var n=new Uint8Array(3*e),t=0,a=0;a<e;a++){var o=r.charCodeAt(a);if(o<128)n[t++]=o;else if(o<2048)n[t++]=192|o>>6,n[t++]=128|63&o;else{if(!(o<55296||o>57343)){if(a+1<t){var i=r.codeUnitAt(a+1);if(o<56320&&56320<=i&&i<=57343){var f=65536+((56320&o)<<10|1023&i);n[t++]=240|f>>18&63,n[t++]=128|f>>12&63,n[t++]=128|f>>6&63,n[t++]=128|63&f,a++;continue}}throw new Error("Malformed string")}n[t++]=224|o>>12,n[t++]=128|o>>6&63,n[t++]=128|63&o}}return n.subarray(0,t)}},toString:function(r){for(var e=r.length,n=new Uint16Array(e),t=0,a=0,o=r.length;t<e&&a<o;t++){var i=r[a++];switch(i>>4){case 0:case 1:case 2:case 3:case 4:case 5:case 6:case 7:n[t]=i;break;case 12:case 13:if(!(a<o))throw new Error("Unfinished UTF-8 octet sequence");n[t]=(31&i)<<6|63&r[a++];break;case 14:if(!(a+1<o))throw new Error("Unfinished UTF-8 octet sequence");n[t]=(15&i)<<12|(63&r[a++])<<6|63&r[a++];break;case 15:if(!(a+2<o))throw new Error("Unfinished UTF-8 octet sequence");var f=(7&i)<<18|(63&r[a++])<<12|(63&r[a++])<<6|(63&r[a++])-65536;if(!(0<=f&&f<=1048575))throw new Error("Character outside valid Unicode range: 0x"+f.toString(16));n[t++]=f>>10&1023|55296,n[t]=1023&f|56320;break;default:throw new Error("Bad UTF-8 encoding 0x"+i.toString(16))}}return t<e&&(n=n.subarray(0,t)),String.fromCharCode.apply(String,n)}}; 
 			}); 
		define("api/utils/xxtea_new.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";function r(r,e){var t=r.length,n=t<<2;if(e){var o=r[t-1];if(o<(n-=4)-3||o>n)return null;n=o}for(var a=0;a<t;a++)r[a]=String.fromCharCode(255&r[a],r[a]>>>8&255,r[a]>>>16&255,r[a]>>>24&255);var c=r.join("");return e?c.substring(0,n):c}function e(r,e){var t,n=r.length,o=n>>2;0!=(3&n)&&++o,e?(t=new Array(o+1))[o]=n:t=new Array(o);for(var a=0;a<n;++a)t[a>>2]|=r.charCodeAt(a)<<((3&a)<<3);return t}function t(r){return 4294967295&r}function n(r,e,t,n,o,a){return(t>>>5^e<<2)+(e>>>3^t<<4)^(r^e)+(a[3&n^o]^t)}function o(r){return r.length<4&&(r.length=4),r}function a(r){if(/^[\x00-\x7f]*$/.test(r))return r;for(var e=[],t=r.length,n=0,o=0;n<t;++n,++o){var a=r.charCodeAt(n);if(a<128)e[o]=r.charAt(n);else if(a<2048)e[o]=String.fromCharCode(192|a>>6,128|63&a);else{if(!(a<55296||a>57343)){if(n+1<t){var c=r.charCodeAt(n+1);if(a<56320&&56320<=c&&c<=57343){var i=65536+((1023&a)<<10|1023&c);e[o]=String.fromCharCode(240|i>>18&63,128|i>>12&63,128|i>>6&63,128|63&i),++n;continue}}throw new Error("Malformed string")}e[o]=String.fromCharCode(224|a>>12,128|a>>6&63,128|63&a)}}return e.join("")}function c(r,e){return(null==e||e<0)&&(e=r.length),0===e?"":/^[\x00-\x7f]*$/.test(r)||!/^[\x00-\xff]*$/.test(r)?e===r.length?r:r.substr(0,e):e<32767?function(r,e){for(var t=new Array(e),n=0,o=0,a=r.length;n<e&&o<a;n++){var c=r.charCodeAt(o++);switch(c>>4){case 0:case 1:case 2:case 3:case 4:case 5:case 6:case 7:t[n]=c;break;case 12:case 13:if(!(o<a))throw new Error("Unfinished UTF-8 octet sequence");t[n]=(31&c)<<6|63&r.charCodeAt(o++);break;case 14:if(!(o+1<a))throw new Error("Unfinished UTF-8 octet sequence");t[n]=(15&c)<<12|(63&r.charCodeAt(o++))<<6|63&r.charCodeAt(o++);break;case 15:if(!(o+2<a))throw new Error("Unfinished UTF-8 octet sequence");var i=((7&c)<<18|(63&r.charCodeAt(o++))<<12|(63&r.charCodeAt(o++))<<6|63&r.charCodeAt(o++))-65536;if(!(0<=i&&i<=1048575))throw new Error("Character outside valid Unicode range: 0x"+i.toString(16));t[n++]=i>>10&1023|55296,t[n]=1023&i|56320;break;default:throw new Error("Bad UTF-8 encoding 0x"+c.toString(16))}}return n<e&&(t.length=n),String.fromCharCode.apply(String,t)}(r,e):function(r,e){for(var t=[],n=new Array(32768),o=0,a=0,c=r.length;o<e&&a<c;o++){var i=r.charCodeAt(a++);switch(i>>4){case 0:case 1:case 2:case 3:case 4:case 5:case 6:case 7:n[o]=i;break;case 12:case 13:if(!(a<c))throw new Error("Unfinished UTF-8 octet sequence");n[o]=(31&i)<<6|63&r.charCodeAt(a++);break;case 14:if(!(a+1<c))throw new Error("Unfinished UTF-8 octet sequence");n[o]=(15&i)<<12|(63&r.charCodeAt(a++))<<6|63&r.charCodeAt(a++);break;case 15:if(!(a+2<c))throw new Error("Unfinished UTF-8 octet sequence");var h=((7&i)<<18|(63&r.charCodeAt(a++))<<12|(63&r.charCodeAt(a++))<<6|63&r.charCodeAt(a++))-65536;if(!(0<=h&&h<=1048575))throw new Error("Character outside valid Unicode range: 0x"+h.toString(16));n[o++]=h>>10&1023|55296,n[o]=1023&h|56320;break;default:throw new Error("Bad UTF-8 encoding 0x"+i.toString(16))}if(o>=32766){var f=o+1;n.length=f,t[t.length]=String.fromCharCode.apply(String,n),e-=f,o=-1}}return o>0&&(n.length=o,t[t.length]=String.fromCharCode.apply(String,n)),t.join("")}(r,e)}module.exports={encrypt:function(c,i){return null==c||0===c.length?c:(c=a(c),i=a(i),r(function(r,e){var o,a,c,i,h,f,s=r.length,u=s-1;for(a=r[u],c=0,f=0|Math.floor(6+52/s);f>0;--f){for(i=(c=t(c+2654435769))>>>2&3,h=0;h<u;++h)o=r[h+1],a=r[h]=t(r[h]+n(c,o,a,h,i,e));o=r[0],a=r[u]=t(r[u]+n(c,o,a,u,i,e))}return r}(e(c,!0),o(e(i,!1))),!1))},decrypt:function(i,h){return null==i||0===i.length?i:(h=a(h),c(r(function(r,e){var o,a,c,i,h,f=r.length,s=f-1;for(o=r[0],c=t(2654435769*Math.floor(6+52/f));0!==c;c=t(c-2654435769)){for(i=c>>>2&3,h=s;h>0;--h)a=r[h-1],o=r[h]=t(r[h]-n(c,o,a,h,i,e));a=r[s],o=r[0]=t(r[0]-n(c,o,a,0,i,e))}return r}(e(i,!1),o(e(h,!1))),!0)))}}; 
 			}); 
		define("api/utils/ziputil.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var r=require("./pako.js"),e=require("./base64.js");module.exports={zip:function(n){var t=JSON.stringify(n);return function(r){for(var n,t=0,a=r.length,i="";t<a;)n=r.subarray(t,Math.min(t+32768,a)),i+=String.fromCharCode.apply(null,n),t+=32768;return e.base64Encode(i)}(r.deflate(t))},unzip:function(n){var t=function(r){for(var n=(r+"=".repeat((4-r.length%4)%4)).replace(/\-/g,"+").replace(/_/g,"/"),t=e.base64Decode(n),a=new Uint8Array(t.length),i=0;i<t.length;++i)a[i]=t.charCodeAt(i);return a}(n),a=r.inflate(t,{to:"string"});return JSON.parse(a)}}; 
 			}); 
		define("api/uuid-manager.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var x,e=require("config.js").config;try{x=wx.getStorageSync(e.uuidKey)}catch(x){}x||(x=function(){var x=Date.now();"undefined"!=typeof performance&&"function"==typeof performance.now&&(x+=performance.now());return"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,(function(e){var r=(x+16*Math.random())%16|0;return x=Math.floor(x/16),("x"===e?r:3&r|8).toString(16)}))}(),wx.setStorage({key:e.uuidKey,data:x})),module.exports={uuid:x}; 
 			}); 
		define("buildConfig.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports={BuildConfig:{buildNo:24,sdkVersion:"1.0.23",lc:"V3QM5W5472AA3EFK",requireType:0,apiUrl:"#³Ne¡Äõ\fÇTã8nt>A È¬ªH¿E)aNÚå",riskUrl:"ú\t8\0\0¢#®Oa3`â/£±\bwõÛñ#é0äH«j",proto_version:1,gwUrl:"https://gatherer.m.qq.com/gw_urls/get",gnUrl:"https://gatherer.m.qq.com/gw_parse/phone_mask",gsUrl:"https://gatherer.m.qq.com/event/report"}}; 
 			}); 
		define("index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("./api/uniid/tdiduaid.js");module.exports={init:e.init,getTicket:e.getTicket,getDeviceToken:e.getDeviceToken,getDeviceTokenV2:e.getDeviceTokenV2,getDeviceTokenX:e.getDeviceTokenX,getSDKInfo:e.getSDKInfo,getDeviceInfo:e.getDeviceInfo,activateSign:e.activateSign,signData:e.signData,isActivate:e.isActivate}; 
 			}); 
		define("webpack.config.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("path"),i=require("terser-webpack-plugin");module.exports={mode:"development",entry:"./index.js",output:{path:e.resolve(__dirname,"./dist"),publicPath:"/dist/",filename:"turing_plugin.js",libraryTarget:"commonjs2"},module:{rules:[{test:/\.js$/,loader:"babel-loader",exclude:/node_modules/}]},devtool:"source-map",optimization:{minimize:!0,minimizer:[new i]}}; 
 			}); 
	
			;global.publishDomainComponents({});
				module.exports = function() {
		return require('index.js')
	}
			});
	requirePlugin("plugin://wx63af045606be281d");
/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14 || [];
function gz$gwx14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_1)return __WXML_GLOBAL__.ops_cached.$gwx14_1
__WXML_GLOBAL__.ops_cached.$gwx14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isValid']])
Z([3,'_showSystemAnnouncement'])
Z([[7],[3,'icon']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_1);return __WXML_GLOBAL__.ops_cached.$gwx14_1
}
function gz$gwx14_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_2)return __WXML_GLOBAL__.ops_cached.$gwx14_2
__WXML_GLOBAL__.ops_cached.$gwx14_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_publicClassForm'])
Z([3,'pub-cls-form'])
Z([[2,'=='],[[7],[3,'userType']],[1,2]])
Z(z[2])
Z([3,'onPubClsInputBlur'])
Z([3,'picker'])
Z([3,'city'])
Z([3,'region'])
Z([[4],[[5],[[5],[[5],[1,18]],[1,0]],[1,0]]])
Z([[2,'!'],[[7],[3,'city']]])
})(__WXML_GLOBAL__.ops_cached.$gwx14_2);return __WXML_GLOBAL__.ops_cached.$gwx14_2
}
function gz$gwx14_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_3)return __WXML_GLOBAL__.ops_cached.$gwx14_3
__WXML_GLOBAL__.ops_cached.$gwx14_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'order'])
Z(z[0])
Z([3,'none'])
Z([[7],[3,'detailUrl']])
Z([3,'orderItemTapStats'])
Z([a,[3,'order-detail opbb flex flex-column '],[[2,'?:'],[[2,'&&'],[[7],[3,'groupBase']],[[6],[[7],[3,'groupBase']],[3,'num']]],[1,'group-order'],[1,'']]])
Z([[7],[3,'orderId']])
Z([[7],[3,'payFirstGrabFirst']])
Z([[2,'&&'],[[7],[3,'groupBase']],[[6],[[7],[3,'groupBase']],[3,'num']]])
Z([[2,'!'],[[7],[3,'systemOrder']]])
Z([3,'order-status flex flex-middle'])
Z([[2,'!'],[[7],[3,'groupInfo']]])
Z([[2,'!'],[[2,'!'],[[7],[3,'partRefundTicketOrder']]]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'statusForList']],[1,1]],[[2,'!'],[[2,'!'],[[7],[3,'countdown']]]]])
Z([[2,'=='],[[7],[3,'statusForList']],[1,9]])
Z([[7],[3,'groupInfo']])
Z([[2,'==='],[[6],[[7],[3,'groupInfo']],[3,'status']],[1,2]])
Z([[2,'==='],[[6],[[7],[3,'groupInfo']],[3,'status']],[1,3]])
})(__WXML_GLOBAL__.ops_cached.$gwx14_3);return __WXML_GLOBAL__.ops_cached.$gwx14_3
}
function gz$gwx14_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_4)return __WXML_GLOBAL__.ops_cached.$gwx14_4
__WXML_GLOBAL__.ops_cached.$gwx14_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'search-button'])
})(__WXML_GLOBAL__.ops_cached.$gwx14_4);return __WXML_GLOBAL__.ops_cached.$gwx14_4
}
function gz$gwx14_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_5)return __WXML_GLOBAL__.ops_cached.$gwx14_5
__WXML_GLOBAL__.ops_cached.$gwx14_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'realname-edit'])
Z([[7],[3,'errorTips']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_5);return __WXML_GLOBAL__.ops_cached.$gwx14_5
}
function gz$gwx14_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_6)return __WXML_GLOBAL__.ops_cached.$gwx14_6
__WXML_GLOBAL__.ops_cached.$gwx14_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'theatre'])
})(__WXML_GLOBAL__.ops_cached.$gwx14_6);return __WXML_GLOBAL__.ops_cached.$gwx14_6
}
__WXML_GLOBAL__.ops_set.$gwx14=z;
__WXML_GLOBAL__.ops_init.$gwx14=true;
var nv_require=function(){var nnm={"p_./pages/showsubs/calendar/index.wxs":np_0,"p_./pages/showsubs/comments/components/file-upload/index.wxs":np_1,"p_./pages/showsubs/components/calendar/index.wxs":np_2,"p_./pages/showsubs/components/calendar/month/index.wxs":np_3,"p_./pages/showsubs/components/calendar/utils/utils.wxs":np_4,"p_./pages/showsubs/new-calendar/components/near-perform/index.wxs":np_5,"p_./pages/showsubs/new-calendar/index.wxs":np_6,"p_./pages/showsubs/pre-ticket/components/bottom-btn/index.wxs":np_7,"p_./pages/showsubs/pre-ticket/components/show-list/index.wxs":np_8,"p_./pages/showsubs/pre-ticket/components/week-calendar/index.wxs":np_9,"p_./pages/showsubs/pre-ticket/index.wxs":np_10,"p_./pages/showsubs/pre-ticket/v2/index.wxs":np_11,"p_./pages/showsubs/ticket-level/components/bottom-btn-v2/index.wxs":np_12,"p_./pages/showsubs/ticket-level/components/bottom-btn/index.wxs":np_13,"p_./pages/showsubs/ticket-level/components/show-list-v2/index.wxs":np_14,"p_./pages/showsubs/ticket-level/components/show-list/index.wxs":np_15,"p_./pages/showsubs/ticket-level/components/week-calendar/index.wxs":np_16,"p_./pages/showsubs/ticket-level/index.wxs":np_17,"p_./pages/showsubs/ticket-level/v2/index.wxs":np_18,"p_./pages/showsubs/today/today.wxs":np_19,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/showsubs/calendar/index.wxml']={};
f_['./pages/showsubs/calendar/index.wxml']['computed'] =f_['./pages/showsubs/calendar/index.wxs'] || nv_require("p_./pages/showsubs/calendar/index.wxs");
f_['./pages/showsubs/calendar/index.wxml']['computed']();

f_['./pages/showsubs/calendar/index.wxs'] = nv_require("p_./pages/showsubs/calendar/index.wxs");
function np_0(){var nv_module={nv_exports:{}};function nv_getShowDate(nv_selectedDate){var nv_arr = [];var nv_start = nv_selectedDate[(0)] ? nv_selectedDate[(0)]:0;var nv_end = nv_selectedDate[(1)] ? nv_selectedDate[(1)]:0;if (!nv_start)return(nv_arr);;if (nv_start === nv_end)return([(nv_getDate(nv_selectedDate[(0)]).nv_getMonth() + 1) + '/' + (nv_getDate(nv_selectedDate[(0)]).nv_getDate())]);;for(var nv_i = 0;nv_i < nv_selectedDate.nv_length;nv_i++){if (nv_selectedDate[((nt_6=(nv_i),null==nt_6?undefined:'number'=== typeof nt_6?nt_6:"nv_"+nt_6))]){nv_arr.nv_push((nv_getDate(nv_selectedDate[((nt_7=(nv_i),null==nt_7?undefined:'number'=== typeof nt_7?nt_7:"nv_"+nt_7))]).nv_getMonth() + 1) + '/' + (nv_getDate(nv_selectedDate[((nt_8=(nv_i),null==nt_8?undefined:'number'=== typeof nt_8?nt_8:"nv_"+nt_8))]).nv_getDate()))}};return(nv_arr.nv_join('-'))};function nv_isSameDay(nv_selectedDate){var nv_arr = [];var nv_start = nv_selectedDate[(0)] ? nv_selectedDate[(0)]:0;var nv_end = nv_selectedDate[(1)] ? nv_selectedDate[(1)]:0;if (nv_start === nv_end)return(true);;return(false)};nv_module.nv_exports = ({nv_getShowDate:nv_getShowDate,nv_isSameDay:nv_isSameDay,});return nv_module.nv_exports;}

f_['./pages/showsubs/comments/components/file-upload/index.wxml']={};
f_['./pages/showsubs/comments/components/file-upload/index.wxml']['touch'] =f_['./pages/showsubs/comments/components/file-upload/index.wxs'] || nv_require("p_./pages/showsubs/comments/components/file-upload/index.wxs");
f_['./pages/showsubs/comments/components/file-upload/index.wxml']['touch']();

f_['./pages/showsubs/comments/components/file-upload/index.wxs'] = nv_require("p_./pages/showsubs/comments/components/file-upload/index.wxs");
function np_1(){var nv_module={nv_exports:{}};function nv_onTouchMove(nv_event,nv_ownerInstance){var nv_instance = nv_ownerInstance.nv_selectComponent('.img-move');var nv_touch = nv_event.nv_touches[(0)];nv_instance.nv_setStyle(({nv_position:'fixed',nv_top:nv_touch.nv_clientY - 55 + 'px',nv_left:nv_touch.nv_clientX - 55 + 'px',}))};nv_module.nv_exports = ({nv_onTouchMove:nv_onTouchMove,});return nv_module.nv_exports;}

f_['./pages/showsubs/components/calendar/index.wxml']={};
f_['./pages/showsubs/components/calendar/index.wxml']['computed'] =f_['./pages/showsubs/components/calendar/index.wxs'] || nv_require("p_./pages/showsubs/components/calendar/index.wxs");
f_['./pages/showsubs/components/calendar/index.wxml']['computed']();

f_['./pages/showsubs/components/calendar/index.wxs'] = nv_require("p_./pages/showsubs/components/calendar/index.wxs");
function np_2(){var nv_module={nv_exports:{}};var nv_utils = nv_require('p_./pages/showsubs/components/calendar/utils/utils.wxs')();function nv_getMonths(nv_minDate,nv_maxDate){var nv_months = [];var nv_cursor = nv_getDate(nv_minDate);nv_cursor.nv_setDate(1);do{nv_months.nv_push(nv_cursor.nv_getTime());nv_cursor.nv_setMonth(nv_cursor.nv_getMonth() + 1)}while(nv_utils.nv_compareMonth(nv_cursor,nv_getDate(nv_maxDate)) !== 1);;return(nv_months)};function nv_getWeekDays(nv_firstDayOfWeek){var nv_weekdays = ['日','一','二','三','四','五','六'];return(nv_weekdays.nv_slice(nv_firstDayOfWeek,7).nv_concat(nv_weekdays.nv_slice(0,nv_firstDayOfWeek)))};nv_module.nv_exports = ({nv_getMonths:nv_getMonths,nv_getWeekDays:nv_getWeekDays,});return nv_module.nv_exports;}

f_['./pages/showsubs/components/calendar/month/index.wxml']={};
f_['./pages/showsubs/components/calendar/month/index.wxml']['monthComputed'] =f_['./pages/showsubs/components/calendar/month/index.wxs'] || nv_require("p_./pages/showsubs/components/calendar/month/index.wxs");
f_['./pages/showsubs/components/calendar/month/index.wxml']['monthComputed']();

f_['./pages/showsubs/components/calendar/month/index.wxs'] = nv_require("p_./pages/showsubs/components/calendar/month/index.wxs");
function np_3(){var nv_module={nv_exports:{}};function nv_getOffset(nv_date,nv_firstDayOfWeek){if (!nv_date)return(0);;nv_date = nv_getDate(nv_date);var nv_realDay = nv_date.nv_getDay();return((nv_realDay + 7 - nv_firstDayOfWeek) % 7)};function nv_formatMonthTitle(nv_date){nv_date = nv_getDate(nv_date);return(nv_date.nv_getFullYear() + '年' + (nv_date.nv_getMonth() + 1) + '月')};nv_module.nv_exports = ({nv_getOffset:nv_getOffset,nv_formatMonthTitle:nv_formatMonthTitle,});return nv_module.nv_exports;}

f_['./pages/showsubs/components/calendar/utils/utils.wxs'] = nv_require("p_./pages/showsubs/components/calendar/utils/utils.wxs");
function np_4(){var nv_module={nv_exports:{}};function nv_getMonthEndDay(nv_year,nv_month){return(32 - nv_getDate(nv_year,nv_month - 1,32).nv_getDate())};function nv_compareMonth(nv_date1,nv_date2){nv_date1 = nv_getDate(nv_date1);nv_date2 = nv_getDate(nv_date2);var nv_year1 = nv_date1.nv_getFullYear();var nv_year2 = nv_date2.nv_getFullYear();var nv_month1 = nv_date1.nv_getMonth();var nv_month2 = nv_date2.nv_getMonth();if (nv_year1 === nv_year2){return(nv_month1 === nv_month2 ? 0:nv_month1 > nv_month2 ? 1:-1)};return(nv_year1 > nv_year2 ? 1:-1)};nv_module.nv_exports = ({nv_getMonthEndDay:nv_getMonthEndDay,nv_compareMonth:nv_compareMonth,});return nv_module.nv_exports;}

f_['./pages/showsubs/new-calendar/components/near-perform/index.wxml']={};
f_['./pages/showsubs/new-calendar/components/near-perform/index.wxml']['computed'] =f_['./pages/showsubs/new-calendar/components/near-perform/index.wxs'] || nv_require("p_./pages/showsubs/new-calendar/components/near-perform/index.wxs");
f_['./pages/showsubs/new-calendar/components/near-perform/index.wxml']['computed']();

f_['./pages/showsubs/new-calendar/components/near-perform/index.wxs'] = nv_require("p_./pages/showsubs/new-calendar/components/near-perform/index.wxs");
function np_5(){var nv_module={nv_exports:{}};function nv_getSelectText(nv_sortItemList,nv_sortType){for(var nv_i = 0;nv_i < nv_sortItemList.nv_length;nv_i++){var nv_item = nv_sortItemList[((nt_0=(nv_i),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))];if (nv_item.nv_sortType === nv_sortType){return(nv_item.nv_text)}};return('')};function nv_getCategoryName(nv_adVOList,nv_categoryIdList){return(nv_adVOList.nv_filter((function (nv_t){return(nv_categoryIdList.nv_indexOf(nv_t.nv_categoryId) > -1)})).nv_map((function (nv_t){return(nv_t.nv_positionName)})).nv_join('、') || '全部品类')};function nv_getClassName(nv_typeList,nv_type,nv_className){return(nv_typeList.nv_indexOf(nv_type) > -1 ? nv_className:'')};nv_module.nv_exports = ({nv_getSelectText:nv_getSelectText,nv_getCategoryName:nv_getCategoryName,nv_getClassName:nv_getClassName,});return nv_module.nv_exports;}

f_['./pages/showsubs/new-calendar/index.wxml']={};
f_['./pages/showsubs/new-calendar/index.wxml']['computed'] =f_['./pages/showsubs/new-calendar/index.wxs'] || nv_require("p_./pages/showsubs/new-calendar/index.wxs");
f_['./pages/showsubs/new-calendar/index.wxml']['computed']();

f_['./pages/showsubs/new-calendar/index.wxs'] = nv_require("p_./pages/showsubs/new-calendar/index.wxs");
function np_6(){var nv_module={nv_exports:{}};function nv_hasThisInnerTab(nv_key,nv_data){if (nv_key === 0){return(nv_data.nv_immediatelyDataList && nv_data.nv_immediatelyDataList.nv_length)} else if (nv_key === 1){return(nv_data.nv_hotDataList && nv_data.nv_hotDataList.nv_length)};return(false)};nv_module.nv_exports = ({nv_hasThisInnerTab:nv_hasThisInnerTab,});return nv_module.nv_exports;}

f_['./pages/showsubs/pre-ticket/components/bottom-btn/index.wxml']={};
f_['./pages/showsubs/pre-ticket/components/bottom-btn/index.wxml']['Computed'] =f_['./pages/showsubs/pre-ticket/components/bottom-btn/index.wxs'] || nv_require("p_./pages/showsubs/pre-ticket/components/bottom-btn/index.wxs");
f_['./pages/showsubs/pre-ticket/components/bottom-btn/index.wxml']['Computed']();

f_['./pages/showsubs/pre-ticket/components/bottom-btn/index.wxs'] = nv_require("p_./pages/showsubs/pre-ticket/components/bottom-btn/index.wxs");
function np_7(){var nv_module={nv_exports:{}};function nv_getBtnText(nv_showPriceDetail,nv_hasCalendar,nv_selectedDate,nv_selectedShowId,nv_selectedTicketId,nv_showTicketNum,nv_blackList,nv_ticketList,nv_selectedShowStatus,nv_selectedTicketStatus){if (nv_blackList.nv_indexOf(nv_selectedShowId) > -1)return('已售罄');;if (nv_isSoldOut(nv_selectedTicketId,nv_ticketList)){return('已售罄')};if (nv_selectedShowStatus === 2 || nv_selectedTicketStatus === 2){return('缺货登记')};if (nv_showTicketNum){return('预约抢票')};if (nv_hasCalendar){if (nv_selectedDate){if (nv_selectedShowId){if (nv_selectedTicketId){return('预约抢票')} else {return("请选择票档")}} else {return("请选择场次")}} else {return("请选择日期")}} else {if (nv_selectedShowId){if (nv_selectedTicketId){return('预约抢票')} else {return("请选择票档")}} else {return("请选择场次")}}};function nv_isHiddenBtn(nv_showPriceDetail,nv_hasCalendar,nv_selectedDate,nv_selectedShowId,nv_selectedTicketId,nv_showTicketNum){if (nv_showPriceDetail)return(false);;if (nv_showTicketNum){return(false)};if (nv_hasCalendar){if (nv_selectedDate){if (nv_selectedShowId){if (nv_selectedTicketId){return(true)} else {return(false)}} else {return(false)}} else {return(false)}} else {if (nv_selectedShowId){if (nv_selectedTicketId){return(true)} else {return(false)}} else {return(false)}}};function nv_isSoldOut(nv_selectedTicketId,nv_ticketList){if (nv_ticketList){var nv_ticketDtl = nv_ticketList.nv_filter((function (nv_item){return((nv_item.nv_ticketId === nv_selectedTicketId || nv_item.nv_ticketUId === nv_selectedTicketId))}));if (nv_ticketDtl && nv_ticketDtl[(0)] && nv_ticketDtl[(0)].nv_showStatus === 1){return(true)}};return(false)};function nv_getBottomAlignClass(nv_selectedTicketId,nv_showPriceDetail,nv_ticketList){return((nv_selectedTicketId || nv_showPriceDetail) && !nv_isSoldOut(nv_selectedTicketId,nv_ticketList))};nv_module.nv_exports = ({nv_getBtnText:nv_getBtnText,nv_isHiddenBtn:nv_isHiddenBtn,nv_isSoldOut:nv_isSoldOut,nv_getBottomAlignClass:nv_getBottomAlignClass,});return nv_module.nv_exports;}

f_['./pages/showsubs/pre-ticket/components/show-list/index.wxml']={};
f_['./pages/showsubs/pre-ticket/components/show-list/index.wxml']['Computed'] =f_['./pages/showsubs/pre-ticket/components/show-list/index.wxs'] || nv_require("p_./pages/showsubs/pre-ticket/components/show-list/index.wxs");
f_['./pages/showsubs/pre-ticket/components/show-list/index.wxml']['Computed']();

f_['./pages/showsubs/pre-ticket/components/show-list/index.wxs'] = nv_require("p_./pages/showsubs/pre-ticket/components/show-list/index.wxs");
function np_8(){var nv_module={nv_exports:{}};function nv_getTipMsg(nv_currentId,nv_list,nv_type){if (nv_currentId){if (nv_type === 'show'){var nv_msg = '';for(var nv_i = 0;nv_i < nv_list.nv_length;nv_i++){if (nv_list[((nt_0=(nv_i),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))].nv_showId === nv_currentId && nv_list[((nt_1=(nv_i),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))].nv_showType !== 1){nv_msg = nv_list[((nt_2=(nv_i),null==nt_2?undefined:'number'=== typeof nt_2?nt_2:"nv_"+nt_2))].nv_showNote}};return(nv_msg || '')} else {var nv_msg = '';for(var nv_i = 0;nv_i < nv_list.nv_length;nv_i++){if (nv_list[((nt_3=(nv_i),null==nt_3?undefined:'number'=== typeof nt_3?nt_3:"nv_"+nt_3))].nv_ticketId === nv_currentId || nv_list[((nt_4=(nv_i),null==nt_4?undefined:'number'=== typeof nt_4?nt_4:"nv_"+nt_4))].nv_ticketUId === nv_currentId){nv_msg = nv_list[((nt_5=(nv_i),null==nt_5?undefined:'number'=== typeof nt_5?nt_5:"nv_"+nt_5))].nv_ticketDescription}};return(nv_msg || '')}} else {return('')}};function nv_getDiscountLength(nv_discount){return(nv_discount.nv_length > 1)};function nv_getTimeStr(){return(nv_getDate().nv_getTime())};function nv_getShowStatusClass(nv_item){var nv_showClassArr = ['','soldOut','outOfStock','toSale','delay','cancel','unpaid'];return(nv_showClassArr[((nt_6=(nv_item.nv_showStatus),null==nt_6?undefined:'number'=== typeof nt_6?nt_6:"nv_"+nt_6))])};function nv_getShowTagText(nv_item,nv_isNewPre){var nv_showTagTextArr = ['','售罄','缺货登记','即将开售','延期','取消','有未付款'];var nv_tag = nv_showTagTextArr[((nt_7=(nv_item.nv_showStatus),null==nt_7?undefined:'number'=== typeof nt_7?nt_7:"nv_"+nt_7))];if (nv_tag){return(nv_tag)} else if ((!nv_item.nv_hasDiscount) && (!nv_item.nv_discountRate)){if (nv_isNewPre){return('可预约')}} else {return('')}};function nv_isSelected(nv_currentId,nv_item){if (nv_currentId){if (nv_currentId === nv_item.nv_showId || nv_currentId === nv_item.nv_ticketId || nv_currentId === nv_item.nv_ticketUId){return(true)} else {return(false)}} else {return(false)}};nv_module.nv_exports = ({nv_getTipMsg:nv_getTipMsg,nv_getDiscountLength:nv_getDiscountLength,nv_getTimeStr:nv_getTimeStr,nv_getShowTagText:nv_getShowTagText,nv_getShowStatusClass:nv_getShowStatusClass,nv_isSelected:nv_isSelected,});return nv_module.nv_exports;}

f_['./pages/showsubs/pre-ticket/components/week-calendar/index.wxml']={};
f_['./pages/showsubs/pre-ticket/components/week-calendar/index.wxml']['Computed'] =f_['./pages/showsubs/pre-ticket/components/week-calendar/index.wxs'] || nv_require("p_./pages/showsubs/pre-ticket/components/week-calendar/index.wxs");
f_['./pages/showsubs/pre-ticket/components/week-calendar/index.wxml']['Computed']();

f_['./pages/showsubs/pre-ticket/components/week-calendar/index.wxs'] = nv_require("p_./pages/showsubs/pre-ticket/components/week-calendar/index.wxs");
function np_9(){var nv_module={nv_exports:{}};function nv_getDayInfo(nv_daysInfoMap,nv_date,nv_calendarTagObj){var nv_day = ({});if (!nv_date){return(nv_day)};var nv_dayInfo = nv_daysInfoMap[((nt_0=(nv_date),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))];var nv_nowDate = nv_getDate();nv_nowDate.nv_setHours(0);nv_nowDate.nv_setMinutes(0);nv_nowDate.nv_setSeconds(0);nv_nowDate.nv_setMilliseconds(0);var nv_nowDateTime = nv_nowDate.nv_getTime();var nv_isLast = (nv_getDate(nv_date.nv_replace(nv_getRegExp('-','g'),'/')).nv_getTime() < nv_nowDateTime);if (nv_isLast || !nv_dayInfo){nv_day.nv_class = 'disabled'} else {if (nv_dayInfo.nv_showStatus === 0){if (nv_dayInfo.nv_minSellPrice != null){if (nv_dayInfo.nv_showMinPrice){nv_day.nv_priceSuffix = '低';nv_day.nv_class = 'minPrice'};nv_day.nv_middleInfo = nv_dayInfo.nv_minSellPrice + ''} else {if (nv_dayInfo.nv_showMinPrice){nv_day.nv_bottomInfo = '低价';nv_day.nv_class = 'discount minPrice'}}};if (nv_dayInfo.nv_showStatus === 1){nv_day.nv_bottomInfo = '售罄';nv_day.nv_class = 'disabled soldOut'};if (nv_dayInfo.nv_showStatus === 2){nv_day.nv_bottomInfo = '缺货登记';nv_day.nv_class = 'disabled outOfStock'};if (nv_dayInfo.nv_showStatus === 3){nv_day.nv_bottomInfo = '即将开售';nv_day.nv_class = 'disabled toSale'};if (nv_dayInfo.nv_showStatus === 4){nv_day.nv_bottomInfo = '延期';nv_day.nv_class = 'disabled delay'};if (nv_dayInfo.nv_showStatus === 5){nv_day.nv_bottomInfo = '取消';nv_day.nv_class = 'disabled cancel'};if (nv_dayInfo.nv_showStatus === 6){nv_day.nv_bottomInfo = '有未付款';nv_day.nv_class = 'disabled unpaid'};if (nv_dayInfo.nv_showStatus === 7){if (!nv_day.nv_bottomInfo){nv_day.nv_bottomInfo = '可预约';nv_day.nv_class = 'canPre'}}};var nv_year = nv_getDate(nv_date).nv_getFullYear() + '';var nv_month = nv_getDate(nv_date).nv_getMonth() + 1 + '';var nv_days = nv_getDate(nv_date).nv_getDate() + '';function nv_padStart(nv_oldStr,nv_num,nv_preStr){if (nv_oldStr.nv_length === nv_num){return(nv_oldStr)};var nv_newStr = '';for(var nv_i = 0;nv_i < nv_num - nv_oldStr.nv_length;nv_i++){nv_newStr = nv_preStr + nv_newStr};nv_newStr += nv_oldStr;return(nv_newStr)};var nv_dateStr = nv_year + '-' + nv_padStart(nv_month,2,'0') + '-' + nv_padStart(nv_days,2,'0');var nv_topInfo = '';if (nv_calendarTagObj){var nv_tagObj = nv_calendarTagObj[((nt_1=(nv_dateStr),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))] || ({});var nv_festival = nv_tagObj.nv_festival;var nv_dayTag = nv_tagObj.nv_dayTag;if (nv_festival || nv_dayTag){nv_topInfo = [nv_festival,nv_dayTag].nv_filter((function (nv_item){return(!!nv_item)})).nv_join('/')}};nv_day.nv_topInfo = nv_topInfo;return(nv_day)};nv_module.nv_exports = ({nv_getDayInfo:nv_getDayInfo,});return nv_module.nv_exports;}

f_['./pages/showsubs/pre-ticket/index.wxml']={};
f_['./pages/showsubs/pre-ticket/index.wxml']['Computed'] =f_['./pages/showsubs/pre-ticket/index.wxs'] || nv_require("p_./pages/showsubs/pre-ticket/index.wxs");
f_['./pages/showsubs/pre-ticket/index.wxml']['Computed']();

f_['./pages/showsubs/pre-ticket/index.wxs'] = nv_require("p_./pages/showsubs/pre-ticket/index.wxs");
function np_10(){var nv_module={nv_exports:{}};function nv_getMonth(nv_month){return(nv_month.nv_date.nv_split("-")[(1)])};function nv_getWeekCalendarMonth(nv_weekCalendarList,nv_swiperIndex){var nv_weekInfo = nv_weekCalendarList[((nt_1=(nv_swiperIndex),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))];var nv_length = nv_weekInfo.nv_length;return(nv_weekInfo[((nt_2=(nv_length - 1),null==nt_2?undefined:'number'=== typeof nt_2?nt_2:"nv_"+nt_2))].nv_date.nv_split("-")[(1)])};function nv_isHiddenBtn(nv_showPriceDetail,nv_hasCalendar,nv_selectedDate,nv_selectedShowId,nv_selectedTicketId,nv_showTicketNum){if (nv_showPriceDetail)return(false);;if (nv_showTicketNum){return(false)};if (nv_hasCalendar){if (nv_selectedDate){if (nv_selectedShowId){if (nv_selectedTicketId){return(true)} else {return(false)}} else {return(false)}} else {return(false)}} else {if (nv_selectedShowId){if (nv_selectedTicketId){return(true)} else {return(false)}} else {return(false)}}};nv_module.nv_exports = ({nv_getMonth:nv_getMonth,nv_getWeekCalendarMonth:nv_getWeekCalendarMonth,nv_isHiddenBtn:nv_isHiddenBtn,});return nv_module.nv_exports;}

f_['./pages/showsubs/pre-ticket/v2/index.wxml']={};
f_['./pages/showsubs/pre-ticket/v2/index.wxml']['Computed'] =f_['./pages/showsubs/pre-ticket/v2/index.wxs'] || nv_require("p_./pages/showsubs/pre-ticket/v2/index.wxs");
f_['./pages/showsubs/pre-ticket/v2/index.wxml']['Computed']();

f_['./pages/showsubs/pre-ticket/v2/index.wxs'] = nv_require("p_./pages/showsubs/pre-ticket/v2/index.wxs");
function np_11(){var nv_module={nv_exports:{}};function nv_getMonth(nv_month){return(nv_month.nv_date.nv_split("-")[(1)])};function nv_getWeekCalendarMonth(nv_weekCalendarList,nv_swiperIndex){var nv_weekInfo = nv_weekCalendarList[((nt_1=(nv_swiperIndex),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))];var nv_length = nv_weekInfo.nv_length;return(nv_weekInfo[((nt_2=(nv_length - 1),null==nt_2?undefined:'number'=== typeof nt_2?nt_2:"nv_"+nt_2))].nv_date.nv_split("-")[(1)])};function nv_isHiddenBtn(nv_showPriceDetail,nv_hasCalendar,nv_selectedDate,nv_selectedShowId,nv_selectedTicketId){if (nv_showPriceDetail)return(false);;if (nv_hasCalendar){if (nv_selectedDate){if (nv_selectedShowId){if (nv_selectedTicketId){return(true)} else {return(false)}} else {return(false)}} else {return(false)}} else {if (nv_selectedShowId){if (nv_selectedTicketId){return(true)} else {return(false)}} else {return(false)}}};nv_module.nv_exports = ({nv_getMonth:nv_getMonth,nv_getWeekCalendarMonth:nv_getWeekCalendarMonth,nv_isHiddenBtn:nv_isHiddenBtn,});return nv_module.nv_exports;}

f_['./pages/showsubs/ticket-level/components/bottom-btn-v2/index.wxml']={};
f_['./pages/showsubs/ticket-level/components/bottom-btn-v2/index.wxml']['Computed'] =f_['./pages/showsubs/ticket-level/components/bottom-btn-v2/index.wxs'] || nv_require("p_./pages/showsubs/ticket-level/components/bottom-btn-v2/index.wxs");
f_['./pages/showsubs/ticket-level/components/bottom-btn-v2/index.wxml']['Computed']();

f_['./pages/showsubs/ticket-level/components/bottom-btn-v2/index.wxs'] = nv_require("p_./pages/showsubs/ticket-level/components/bottom-btn-v2/index.wxs");
function np_12(){var nv_module={nv_exports:{}};function nv_getBtnText(nv_showPriceDetail,nv_hasCalendar,nv_selectedDate,nv_selectedShowId,nv_selectedShowStatus,nv_selectedTicketId,nv_ticketList,nv_onSaleTime,nv_selectedTicketStatus,nv_seatType,nv_onShowSaleTime){if (nv_showPriceDetail)return(nv_getConfirmText(nv_seatType,nv_selectedShowStatus));;if (nv_hasCalendar && !nv_selectedDate){return("请选择日期")};return(nv_getBtnTextByShowId(nv_selectedShowId,nv_selectedShowStatus,nv_selectedTicketId,nv_selectedTicketStatus,nv_seatType,nv_ticketList,nv_onSaleTime,nv_onShowSaleTime))};function nv_getBtnTextByShowId(nv_selectedShowId,nv_selectedShowStatus,nv_selectedTicketId,nv_selectedTicketStatus,nv_seatType,nv_ticketList,nv_onSaleTime,nv_onShowSaleTime){if (!nv_selectedShowId){return("请选择场次")};if (nv_selectedShowStatus === 4){return("场次延期")};if (nv_selectedShowStatus === 5){return("场次取消")};if (nv_seatType === 2 && nv_selectedShowStatus !== 7){return(nv_getBtnBySeat(nv_onSaleTime,nv_selectedShowId,nv_selectedShowStatus,nv_selectedTicketStatus,nv_onShowSaleTime))};if (!nv_selectedTicketId){return("请选择票档")};return(nv_getBtnTicketText(nv_selectedTicketStatus,nv_ticketList,nv_selectedTicketId,nv_onSaleTime,nv_selectedShowStatus))};function nv_getBtnBySeat(nv_onSaleTime,nv_selectedShowId,nv_selectedShowStatus,nv_selectedTicketStatus,nv_onShowSaleTime){if (nv_selectedShowStatus === 3){return(nv_onShowSaleTime)};if (nv_selectedTicketStatus === 3){return(nv_onSaleTime)};if (nv_selectedTicketStatus === 6){return('点击刷新')};if (nv_selectedShowStatus === 2 || nv_selectedTicketStatus === 2){return('缺货登记')};return('去选座')};function nv_getBtnTicketText(nv_selectedTicketStatus,nv_ticketList,nv_selectedTicketId,nv_onSaleTime,nv_selectedShowStatus){if (nv_selectedTicketStatus === 1){return('已售罄')};if (nv_selectedTicketStatus === 3){return(nv_onSaleTime)};if (nv_selectedTicketStatus === 6){return('点击刷新')};if (nv_selectedTicketStatus === 2){return('缺货登记')};if (nv_selectedShowStatus === 7){return('预约抢票')};return('确认')};function nv_getConfirmText(nv_seatType,nv_selectedShowStatus){if (nv_selectedShowStatus === 7){return('预约抢票')};if (nv_seatType === 2){return('去选座')} else {return('确认')}};function nv_getBtnClass(nv_showPriceDetail,nv_selectedTicketId,nv_selectedTicketStatus,nv_selectedShowId,nv_seatType,nv_selectedShowStatus){if (nv_showPriceDetail)return('');;if (!nv_selectedShowId){return('light-red')};if (nv_selectedShowStatus === 4 || nv_selectedShowStatus === 5){return('light-red')};if (nv_seatType === 2 && nv_selectedShowStatus !== 7){if (nv_selectedShowStatus === 3){return('light-red')};if (!nv_selectedTicketId){return(nv_getBtnClassHaveNotSlectedTicketId(nv_selectedShowStatus))};return(nv_getBtnClassSelectedTicketSeat(nv_selectedTicketStatus))};if (!nv_selectedTicketId){return('light-red')};return(nv_getBtnClassIgnoreTicket(nv_selectedTicketStatus))};function nv_getBtnClassIgnoreTicket(nv_selectedTicketStatus){if (nv_selectedTicketStatus === 3 || nv_selectedTicketStatus === 1){return('light-red')} else if (nv_selectedTicketStatus === 6){return('yellow')} else {return('')}};function nv_getBtnClassHaveNotSlectedTicketId(nv_selectedShowStatus){if (nv_selectedShowStatus === 4 || nv_selectedShowStatus === 5 || nv_selectedShowStatus === 2){return('light-red')} else {return('')}};function nv_getBtnClassSelectedTicketSeat(nv_selectedTicketStatus){if (nv_selectedTicketStatus === 3){return('light-red')} else if (nv_selectedTicketStatus === 6){return('yellow')} else {return('')}};function nv_isShowPrice(nv_selectedTicketId,nv_selectedTicketStatus,nv_showPriceDetail){if (nv_selectedTicketId){if (nv_selectedTicketStatus === 1 || nv_selectedTicketStatus === 3 || nv_selectedTicketStatus === 6){return(false)} else {return(true)}};return(nv_showPriceDetail)};nv_module.nv_exports = ({nv_getBtnText:nv_getBtnText,nv_getBtnClass:nv_getBtnClass,nv_isShowPrice:nv_isShowPrice,});return nv_module.nv_exports;}

f_['./pages/showsubs/ticket-level/components/bottom-btn/index.wxml']={};
f_['./pages/showsubs/ticket-level/components/bottom-btn/index.wxml']['Computed'] =f_['./pages/showsubs/ticket-level/components/bottom-btn/index.wxs'] || nv_require("p_./pages/showsubs/ticket-level/components/bottom-btn/index.wxs");
f_['./pages/showsubs/ticket-level/components/bottom-btn/index.wxml']['Computed']();

f_['./pages/showsubs/ticket-level/components/bottom-btn/index.wxs'] = nv_require("p_./pages/showsubs/ticket-level/components/bottom-btn/index.wxs");
function np_13(){var nv_module={nv_exports:{}};function nv_getBtnText(nv_showPriceDetail,nv_hasCalendar,nv_selectedDate,nv_selectedShowId,nv_selectedShowStatus,nv_selectedTicketId,nv_ticketList,nv_onSaleTime,nv_selectedTicketStatus){if (nv_showPriceDetail)return('确认');;if (nv_hasCalendar){if (nv_selectedDate){if (nv_selectedShowId){if (nv_selectedShowStatus === 4){return("场次延期")} else if (nv_selectedShowStatus === 5){return("场次取消")} else {if (nv_selectedTicketId){if (nv_selectedTicketStatus === 1){return('已售罄')} else if (nv_selectedTicketStatus === 2){return('缺货登记')} else if (nv_selectedTicketStatus === 3){return(nv_onSaleTime)} else if (nv_selectedTicketStatus === 6){return('点击刷新')} else {return('确认')}} else {return("请选择票档")}}} else {return("请选择场次")}} else {return("请选择日期")}} else {if (nv_selectedShowId){if (nv_selectedShowStatus === 4){return("场次延期")} else if (nv_selectedShowStatus === 5){return("场次取消")} else {if (nv_selectedTicketId){if (nv_selectedTicketStatus === 1){return('已售罄')} else if (nv_selectedTicketStatus === 2){return('缺货登记')} else if (nv_selectedTicketStatus === 3){return(nv_onSaleTime)} else if (nv_selectedTicketStatus === 6){return('点击刷新')} else {return('确认')}} else {return("请选择票档")}}} else {return("请选择场次")}}};function nv_getBtnClass(nv_showPriceDetail,nv_selectedTicketId,nv_selectedTicketStatus){if (nv_showPriceDetail)return('');;if (nv_selectedTicketId){if (nv_selectedTicketStatus === 3 || nv_selectedTicketStatus === 1){return('light-red')} else if (nv_selectedTicketStatus === 6){return('yellow')} else {return('')}} else {return('light-red')}};function nv_isShowPrice(nv_selectedTicketId,nv_selectedTicketStatus,nv_showPriceDetail){if (nv_selectedTicketId){if (nv_selectedTicketStatus === 1 || nv_selectedTicketStatus === 3 || nv_selectedTicketStatus === 6){return(false)} else {return(true)}};return(nv_showPriceDetail)};nv_module.nv_exports = ({nv_getBtnText:nv_getBtnText,nv_getBtnClass:nv_getBtnClass,nv_isShowPrice:nv_isShowPrice,});return nv_module.nv_exports;}

f_['./pages/showsubs/ticket-level/components/show-list-v2/index.wxml']={};
f_['./pages/showsubs/ticket-level/components/show-list-v2/index.wxml']['Computed'] =f_['./pages/showsubs/ticket-level/components/show-list-v2/index.wxs'] || nv_require("p_./pages/showsubs/ticket-level/components/show-list-v2/index.wxs");
f_['./pages/showsubs/ticket-level/components/show-list-v2/index.wxml']['Computed']();

f_['./pages/showsubs/ticket-level/components/show-list-v2/index.wxs'] = nv_require("p_./pages/showsubs/ticket-level/components/show-list-v2/index.wxs");
function np_14(){var nv_module={nv_exports:{}};function nv_getShowStatusClass(nv_item){if (nv_item.nv_showStatus === 0){if (nv_item.nv_hasDiscount){return('discount')}};var nv_showClassArr = ['normal','soldOut','outOfStock','toSale','delay','cancel','unpaid'];return(nv_showClassArr[((nt_0=(nv_item.nv_showStatus),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))])};function nv_getShowTagText(nv_item,nv_isSelectedPre){var nv_discountTag = '';if (nv_item.nv_showStatus === 0 || nv_item.nv_showStatus === 7){nv_discountTag = nv_getDiscounTag(nv_item.nv_promotionTags)};var nv_showTagTextArr = ['','售罄','缺货登记','即将开售','延期','取消','有未付款'];var nv_tag = nv_showTagTextArr[((nt_1=(nv_item.nv_showStatus),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))];if (nv_discountTag){return(nv_discountTag)} else if (nv_tag){return(nv_tag)} else {if (nv_item.nv_showStatus === 7 || nv_isSelectedPre){if (!nv_item.nv_discountRate){return('可预约')};return('')} else {return('')}}};function nv_getTipMsg(nv_currentId,nv_list,nv_type){if (nv_currentId){if (nv_type === 'show'){var nv_msg = '';for(var nv_i = 0;nv_i < nv_list.nv_length;nv_i++){if (nv_list[((nt_2=(nv_i),null==nt_2?undefined:'number'=== typeof nt_2?nt_2:"nv_"+nt_2))].nv_showId === nv_currentId && nv_list[((nt_3=(nv_i),null==nt_3?undefined:'number'=== typeof nt_3?nt_3:"nv_"+nt_3))].nv_showType !== 1){nv_msg = nv_list[((nt_4=(nv_i),null==nt_4?undefined:'number'=== typeof nt_4?nt_4:"nv_"+nt_4))].nv_showNote}};return(nv_msg || '')} else {var nv_msg = '';for(var nv_i = 0;nv_i < nv_list.nv_length;nv_i++){if (nv_list[((nt_5=(nv_i),null==nt_5?undefined:'number'=== typeof nt_5?nt_5:"nv_"+nt_5))].nv_ticketId === nv_currentId){nv_msg = nv_list[((nt_6=(nv_i),null==nt_6?undefined:'number'=== typeof nt_6?nt_6:"nv_"+nt_6))].nv_ticketDescription}};return(nv_msg || '')}} else {return('')}};function nv_getDiscountLength(nv_discount){return(nv_discount.nv_length > 1)};function nv_getTimeStr(){return(nv_getDate().nv_getTime())};function nv_getDiscountIcon(nv_list){var nv_val = (nv_list && nv_list.nv_filter((function (nv_item){return([6,7].nv_indexOf(nv_item.nv_type) !== -1)}))) || [];return(nv_val[(0)] && nv_val[(0)].nv_tag)};function nv_getDiscounTag(nv_list){var nv_val = (nv_list && nv_list.nv_filter((function (nv_item){return(!([6,7].nv_indexOf(nv_item.nv_type) !== -1))}))) || [];return(nv_val[(0)] && nv_val[(0)].nv_tag)};function nv_isSelected(nv_currentId,nv_item){if (nv_currentId){if (nv_currentId === nv_item.nv_showId || nv_currentId === nv_item.nv_ticketId || nv_currentId === nv_item.nv_ticketUId){return(true)} else {return(false)}} else {return(false)}};nv_module.nv_exports = ({nv_getShowStatusClass:nv_getShowStatusClass,nv_getShowTagText:nv_getShowTagText,nv_getTipMsg:nv_getTipMsg,nv_getDiscountLength:nv_getDiscountLength,nv_getDiscountIcon:nv_getDiscountIcon,nv_getDiscounTag:nv_getDiscounTag,nv_isSelected:nv_isSelected,nv_getTimeStr:nv_getTimeStr,});return nv_module.nv_exports;}

f_['./pages/showsubs/ticket-level/components/show-list/index.wxml']={};
f_['./pages/showsubs/ticket-level/components/show-list/index.wxml']['Computed'] =f_['./pages/showsubs/ticket-level/components/show-list/index.wxs'] || nv_require("p_./pages/showsubs/ticket-level/components/show-list/index.wxs");
f_['./pages/showsubs/ticket-level/components/show-list/index.wxml']['Computed']();

f_['./pages/showsubs/ticket-level/components/show-list/index.wxs'] = nv_require("p_./pages/showsubs/ticket-level/components/show-list/index.wxs");
function np_15(){var nv_module={nv_exports:{}};function nv_getShowStatusClass(nv_item){if (nv_item.nv_showStatus === 0){if (nv_item.nv_hasDiscount){return('discount')}};var nv_showClassArr = ['normal','soldOut','outOfStock','toSale','delay','cancel','unpaid'];return(nv_showClassArr[((nt_0=(nv_item.nv_showStatus),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))])};function nv_getShowTagText(nv_item){if (nv_item.nv_showStatus === 0){return(nv_getDiscounTag(nv_item.nv_promotionTags))};var nv_showTagTextArr = ['','售罄','缺货登记','即将开售','延期','取消','有未付款'];return(nv_showTagTextArr[((nt_1=(nv_item.nv_showStatus),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))])};function nv_getTipMsg(nv_currentId,nv_list,nv_type){if (nv_currentId){if (nv_type === 'show'){var nv_msg = '';for(var nv_i = 0;nv_i < nv_list.nv_length;nv_i++){if (nv_list[((nt_2=(nv_i),null==nt_2?undefined:'number'=== typeof nt_2?nt_2:"nv_"+nt_2))].nv_showId === nv_currentId && nv_list[((nt_3=(nv_i),null==nt_3?undefined:'number'=== typeof nt_3?nt_3:"nv_"+nt_3))].nv_showType !== 1){nv_msg = nv_list[((nt_4=(nv_i),null==nt_4?undefined:'number'=== typeof nt_4?nt_4:"nv_"+nt_4))].nv_showNote}};return(nv_msg || '')} else {var nv_msg = '';for(var nv_i = 0;nv_i < nv_list.nv_length;nv_i++){if (nv_list[((nt_5=(nv_i),null==nt_5?undefined:'number'=== typeof nt_5?nt_5:"nv_"+nt_5))].nv_ticketId === nv_currentId){nv_msg = nv_list[((nt_6=(nv_i),null==nt_6?undefined:'number'=== typeof nt_6?nt_6:"nv_"+nt_6))].nv_ticketDescription}};return(nv_msg || '')}} else {return('')}};function nv_getDiscountLength(nv_discount){return(nv_discount.nv_length > 1)};function nv_getDiscountIcon(nv_list){var nv_val = (nv_list && nv_list.nv_filter((function (nv_item){return([6,7].nv_indexOf(nv_item.nv_type) !== -1)}))) || [];return(nv_val[(0)] && nv_val[(0)].nv_tag)};function nv_getDiscounTag(nv_list){var nv_val = (nv_list && nv_list.nv_filter((function (nv_item){return(!([6,7].nv_indexOf(nv_item.nv_type) !== -1))}))) || [];return(nv_val[(0)] && nv_val[(0)].nv_tag)};nv_module.nv_exports = ({nv_getShowStatusClass:nv_getShowStatusClass,nv_getShowTagText:nv_getShowTagText,nv_getTipMsg:nv_getTipMsg,nv_getDiscountLength:nv_getDiscountLength,nv_getDiscountIcon:nv_getDiscountIcon,nv_getDiscounTag:nv_getDiscounTag,});return nv_module.nv_exports;}

f_['./pages/showsubs/ticket-level/components/week-calendar/index.wxs'] = nv_require("p_./pages/showsubs/ticket-level/components/week-calendar/index.wxs");
function np_16(){var nv_module={nv_exports:{}};function nv_getDayInfo(nv_daysInfoMap,nv_date,nv_calendarTagObj,nv_Date2){var nv_day = ({});if (!nv_date){return(nv_day)};var nv_dayInfo = nv_daysInfoMap[((nt_0=(nv_date),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))];var nv_nowDate = nv_getDate();nv_nowDate.nv_setHours(0);nv_nowDate.nv_setMinutes(0);nv_nowDate.nv_setSeconds(0);nv_nowDate.nv_setMilliseconds(0);var nv_nowDateTime = nv_nowDate.nv_getTime();var nv_isLast = (nv_getDate(nv_date.nv_replace(nv_getRegExp('-','g'),'/')).nv_getTime() < nv_nowDateTime);if (nv_isLast || !nv_dayInfo){nv_day.nv_class = 'disabled'} else {if (nv_dayInfo.nv_showStatus === 0){if (nv_dayInfo.nv_minSellPrice != null){if (nv_dayInfo.nv_showMinPrice){nv_day.nv_priceSuffix = '低';nv_day.nv_class = 'minPrice'};nv_day.nv_middleInfo = nv_dayInfo.nv_minSellPrice + ''} else {if (nv_dayInfo.nv_showMinPrice){nv_day.nv_bottomInfo = '低价';nv_day.nv_class = 'discount minPrice'}}};if (nv_dayInfo.nv_showStatus === 1){nv_day.nv_bottomInfo = '售罄';nv_day.nv_class = 'disabled soldOut'};if (nv_dayInfo.nv_showStatus === 2){nv_day.nv_bottomInfo = '缺货登记';nv_day.nv_class = 'disabled outOfStock'};if (nv_dayInfo.nv_showStatus === 3){nv_day.nv_bottomInfo = '即将开售';nv_day.nv_class = 'disabled toSale'};if (nv_dayInfo.nv_showStatus === 4){nv_day.nv_bottomInfo = '延期';nv_day.nv_class = 'disabled delay'};if (nv_dayInfo.nv_showStatus === 5){nv_day.nv_bottomInfo = '取消';nv_day.nv_class = 'disabled cancel'};if (nv_dayInfo.nv_showStatus === 6){nv_day.nv_bottomInfo = '有未付款';nv_day.nv_class = 'disabled unpaid'}};var nv_year = nv_getDate(nv_date).nv_getFullYear() + '';var nv_month = nv_getDate(nv_date).nv_getMonth() + 1 + '';var nv_days = nv_getDate(nv_date).nv_getDate() + '';function nv_padStart(nv_oldStr,nv_num,nv_preStr){if (nv_oldStr.nv_length === nv_num){return(nv_oldStr)};var nv_newStr = '';for(var nv_i = 0;nv_i < nv_num - nv_oldStr.nv_length;nv_i++){nv_newStr = nv_preStr + nv_newStr};nv_newStr += nv_oldStr;return(nv_newStr)};var nv_dateStr = nv_year + '-' + nv_padStart(nv_month,2,'0') + '-' + nv_padStart(nv_days,2,'0');var nv_topInfo = '';if (nv_calendarTagObj){var nv_tagObj = nv_calendarTagObj[((nt_1=(nv_dateStr),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))] || ({});var nv_festival = nv_tagObj.nv_festival;var nv_dayTag = nv_tagObj.nv_dayTag;if (nv_festival || nv_dayTag){nv_topInfo = [nv_festival,nv_dayTag].nv_filter((function (nv_item){return(!!nv_item)})).nv_join('/')}};nv_day.nv_topInfo = nv_topInfo;nv_day.nv_class = nv_day.nv_class + ' hasMiddleInfo';return(nv_day)};nv_module.nv_exports = ({nv_getDayInfo:nv_getDayInfo,});return nv_module.nv_exports;}

f_['./pages/showsubs/ticket-level/index.wxml']={};
f_['./pages/showsubs/ticket-level/index.wxml']['Computed'] =f_['./pages/showsubs/ticket-level/index.wxs'] || nv_require("p_./pages/showsubs/ticket-level/index.wxs");
f_['./pages/showsubs/ticket-level/index.wxml']['Computed']();

f_['./pages/showsubs/ticket-level/index.wxs'] = nv_require("p_./pages/showsubs/ticket-level/index.wxs");
function np_17(){var nv_module={nv_exports:{}};function nv_getMonth(nv_month){return(nv_month.nv_date.nv_split("-")[(1)])};function nv_getWeekCalendarMonth(nv_weekCalendarList,nv_swiperIndex){var nv_weekInfo = nv_weekCalendarList[((nt_1=(nv_swiperIndex),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))];var nv_length = nv_weekInfo.nv_length;return(nv_weekInfo[((nt_2=(nv_length - 1),null==nt_2?undefined:'number'=== typeof nt_2?nt_2:"nv_"+nt_2))].nv_date.nv_split("-")[(1)])};nv_module.nv_exports = ({nv_getMonth:nv_getMonth,nv_getWeekCalendarMonth:nv_getWeekCalendarMonth,});return nv_module.nv_exports;}

f_['./pages/showsubs/ticket-level/v2/index.wxml']={};
f_['./pages/showsubs/ticket-level/v2/index.wxml']['Computed'] =f_['./pages/showsubs/ticket-level/v2/index.wxs'] || nv_require("p_./pages/showsubs/ticket-level/v2/index.wxs");
f_['./pages/showsubs/ticket-level/v2/index.wxml']['Computed']();

f_['./pages/showsubs/ticket-level/v2/index.wxs'] = nv_require("p_./pages/showsubs/ticket-level/v2/index.wxs");
function np_18(){var nv_module={nv_exports:{}};function nv_getMonth(nv_month){return(nv_month.nv_date.nv_split("-")[(1)])};function nv_getWeekCalendarMonth(nv_weekCalendarList,nv_swiperIndex){var nv_weekInfo = nv_weekCalendarList[((nt_1=(nv_swiperIndex),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))];var nv_length = nv_weekInfo.nv_length;return(nv_weekInfo[((nt_2=(nv_length - 1),null==nt_2?undefined:'number'=== typeof nt_2?nt_2:"nv_"+nt_2))].nv_date.nv_split("-")[(1)])};nv_module.nv_exports = ({nv_getMonth:nv_getMonth,nv_getWeekCalendarMonth:nv_getWeekCalendarMonth,});return nv_module.nv_exports;}

f_['./pages/showsubs/today/today.wxml']={};
f_['./pages/showsubs/today/today.wxml']['tool'] =f_['./pages/showsubs/today/today.wxs'] || nv_require("p_./pages/showsubs/today/today.wxs");
f_['./pages/showsubs/today/today.wxml']['tool']();

f_['./pages/showsubs/today/today.wxs'] = nv_require("p_./pages/showsubs/today/today.wxs");
function np_19(){var nv_module={nv_exports:{}};nv_module.nv_exports.nv_showCount = (function (nv_obj){if (!nv_obj)return(false);;var nv_now = (nv_getDate()).nv_valueOf();return(nv_obj.nv_needCountDown && nv_now > nv_obj.nv_countdownTime && nv_now < nv_obj.nv_onSaleTime)});return nv_module.nv_exports;}

var x=['./pages/showsubs/components/announcement/_index.wxml','./pages/showsubs/components/public-class/_info.wxml','./pages/showsubs/order/_order.wxml','./pages/showsubs/order/search-button.wxml','./pages/showsubs/realname/realname-edit.wxml','./pages/showsubs/venue/tpl/_theatre.wxml'];d_[x[0]]={}
d_[x[0]]["_showSystemAnnouncement"]=function(e,s,r,gg){
var z=gz$gwx14_1()
var b=x[0]+':_showSystemAnnouncement'
r.wxVkey=b
gg.f=$gdc(f_["./pages/showsubs/components/announcement/_index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,2,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx14_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["_publicClassForm"]=function(e,s,r,gg){
var z=gz$gwx14_2()
var b=x[1]+':_publicClassForm'
r.wxVkey=b
gg.f=$gdc(f_["./pages/showsubs/components/public-class/_info.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
}
var fE=_mz(z,'picker',['bindchange',4,'class',1,'data-name',2,'mode',3,'value',4],[],e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,9,e,s,gg)){cF.wxVkey=1
}
cF.wxXCkey=1
_(oB,fE)
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx14_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
d_[x[2]]["order"]=function(e,s,r,gg){
var z=gz$gwx14_3()
var b=x[2]+':order'
r.wxVkey=b
gg.f=$gdc(f_["./pages/showsubs/order/_order.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_mz(z,'navigator',['class',1,'hoverClass',1,'url',2],[],e,s,gg)
var xC=_mz(z,'view',['bind:tap',4,'class',1,'data-order-id',2],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,7,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,8,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(xC,cF)
if(_oz(z,9,e,s,gg)){cF.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,xC)
var hG=_n('view')
_rz(z,hG,'class',10,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,11,e,s,gg)){oH.wxVkey=1
var lK=_v()
_(oH,lK)
if(_oz(z,12,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(oH,aL)
if(_oz(z,13,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(oH,tM)
if(_oz(z,14,e,s,gg)){tM.wxVkey=1
}
lK.wxXCkey=1
aL.wxXCkey=1
tM.wxXCkey=1
}
var cI=_v()
_(hG,cI)
if(_oz(z,15,e,s,gg)){cI.wxVkey=1
var eN=_v()
_(cI,eN)
if(_oz(z,16,e,s,gg)){eN.wxVkey=1
}
eN.wxXCkey=1
}
var oJ=_v()
_(hG,oJ)
if(_oz(z,17,e,s,gg)){oJ.wxVkey=1
}
oH.wxXCkey=1
cI.wxXCkey=1
oJ.wxXCkey=1
_(oB,hG)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx14_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
d_[x[3]]["search-button"]=function(e,s,r,gg){
var z=gz$gwx14_4()
var b=x[3]+':search-button'
r.wxVkey=b
gg.f=$gdc(f_["./pages/showsubs/order/search-button.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m3=function(e,s,r,gg){
var z=gz$gwx14_4()
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
d_[x[4]]["realname-edit"]=function(e,s,r,gg){
var z=gz$gwx14_5()
var b=x[4]+':realname-edit'
r.wxVkey=b
gg.f=$gdc(f_["./pages/showsubs/realname/realname-edit.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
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
var m4=function(e,s,r,gg){
var z=gz$gwx14_5()
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
d_[x[5]]["theatre"]=function(e,s,r,gg){
var z=gz$gwx14_6()
var b=x[5]+':theatre'
r.wxVkey=b
gg.f=$gdc(f_["./pages/showsubs/venue/tpl/_theatre.wxml"],"",1)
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
var z=gz$gwx14_6()
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/components/announcement/_index.wxml'] = [$gwx14, './pages/showsubs/components/announcement/_index.wxml'];else __wxAppCode__['pages/showsubs/components/announcement/_index.wxml'] = $gwx14( './pages/showsubs/components/announcement/_index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/components/public-class/_info.wxml'] = [$gwx14, './pages/showsubs/components/public-class/_info.wxml'];else __wxAppCode__['pages/showsubs/components/public-class/_info.wxml'] = $gwx14( './pages/showsubs/components/public-class/_info.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/order/_order.wxml'] = [$gwx14, './pages/showsubs/order/_order.wxml'];else __wxAppCode__['pages/showsubs/order/_order.wxml'] = $gwx14( './pages/showsubs/order/_order.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/order/search-button.wxml'] = [$gwx14, './pages/showsubs/order/search-button.wxml'];else __wxAppCode__['pages/showsubs/order/search-button.wxml'] = $gwx14( './pages/showsubs/order/search-button.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/realname/realname-edit.wxml'] = [$gwx14, './pages/showsubs/realname/realname-edit.wxml'];else __wxAppCode__['pages/showsubs/realname/realname-edit.wxml'] = $gwx14( './pages/showsubs/realname/realname-edit.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/venue/tpl/_theatre.wxml'] = [$gwx14, './pages/showsubs/venue/tpl/_theatre.wxml'];else __wxAppCode__['pages/showsubs/venue/tpl/_theatre.wxml'] = $gwx14( './pages/showsubs/venue/tpl/_theatre.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/showsubs/activity/group/detail/scripts/time.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";module.exports={fomatLeftTime:function(t){return{allHours:t/1e3/60/60,leftDays:this._pad(parseInt(t/1e3/60/60/24,10)),leftHours:this._pad(parseInt(t/1e3/60/60%24,10)),leftMinutes:this._pad(parseInt(t/1e3/60%60,10)),leftSeconds:this._pad(parseInt(t/1e3%60,10))}},_pad:function(t){return(t=+t)<10&&t>=0?"0"+t:t}}}();
},{isPage:false,isComponent:false,currentFile:'pages/showsubs/activity/group/detail/scripts/time.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/showsubs/components/announcement/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t,e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var r=arguments[e];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(t[n]=r[n])}return t},r=function(t,e){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,e){var r=[],n=!0,i=!1,a=void 0;try{for(var o,s=t[Symbol.iterator]();!(n=(o=s.next()).done)&&(r.push(o.value),!e||r.length!==e);n=!0);}catch(t){i=!0,a=t}finally{try{!n&&s.return&&s.return()}finally{if(i)throw a}}return r}(t,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")},n=require("../../scripts/linaConfig"),i=(t=n)&&t.__esModule?t:{default:t},a=function(t){var e=t.page,r=t.projectId;this.insertKey="ShowAnnouncement",this.page=e,this.projectId=r,this.setData(this.data),this.init()};a.prototype={data:{isValid:!1},init:function(){var t=this;(0,i.default)("systemNotice").then((function(n){var i=n.systemNotice,a=i.timeInterval,o=i.isValid,s=i.projectIds,c=void 0===s?[]:s,u=r(a,2),l=u[0],f=u[1],d=+new Date,h=d<=+new Date(f)&&d>=+new Date(l),y=!1;Array.isArray(c)&&c.length>0&&(y=c.includes(t.projectId)),t.setData(e({},i,{isValid:o&&h&&y||!1}))})).catch((function(t){}))},setData:function(t){this.page.setData(function(t,e,r){return e in t?Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}):t[e]=r,t}({},this.insertKey,e({},this.data,t)))}},module.exports=a}();
},{isPage:false,isComponent:false,currentFile:'pages/showsubs/components/announcement/_index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/showsubs/components/calendar/utils/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e%4==0&&e%100!=0||e%400==0}function t(){return(new Date).getFullYear()}function n(){return(new Date).getMonth()+1}function r(){return(new Date).getDate()}function o(e){return Number.isNaN?Number.isNaN(e):e!=e}function a(e,t){e instanceof Date||(e=new Date(e)),t instanceof Date||(t=new Date(t));var n=e.getFullYear(),r=t.getFullYear(),o=e.getMonth(),a=t.getMonth();return n===r?o===a?0:o>a?1:-1:n>r?1:-1}function u(e,t){return(e=new Date(e)).setDate(e.getDate()+t),e}function s(e){return new Date(e)}Object.defineProperty(exports,"__esModule",{value:!0}),exports.isLeapYear=e,exports.getMonthsDays=function(t,n){var r=[31,null,31,30,31,30,31,31,30,31,30,31];return r[1]=e(t)?29:28,r[n-1]},exports.getCurrentYear=t,exports.getCurrentMonth=n,exports.getCurrentDay=r,exports.getToday=function(){var e=new Date;return e.setHours(0,0,0,0),e},exports.getFirstDaysWeek=function(){return(new Date).getMonth()+1},exports.dateFormat=function(e,t){var n=t||new Date,r={"M+":n.getMonth()+1,"d+":n.getDate(),"h+":n.getHours(),"m+":n.getMinutes(),"s+":n.getSeconds(),"q+":Math.floor((n.getMonth()+3)/3)};for(var o in/(y+)/.test(e)&&(e=e.replace(RegExp.$1,(n.getFullYear()+"").substr(4-RegExp.$1.length))),r)RegExp("("+o+")").test(e)&&(e=e.replace(RegExp.$1,1===RegExp.$1.length?r[o]:("00"+r[o]).substr((""+r[o]).length)));return e},exports.isToday=function(e,o,a){return e===t()&&o===n()&&a===r()},exports.isDate=function(e){return"[object Date]"===Object.prototype.toString.call(e)&&!o(e.getTime())},exports.isNaN=o,exports.compareMonth=a,exports.compareDay=function(e,t){e instanceof Date||(e=new Date(e)),t instanceof Date||(t=new Date(t));var n=a(e,t);if(0===n){var r=e.getDate(),o=t.getDate();return r===o?0:r>o?1:-1}return n},exports.getDayByOffset=u,exports.getPrevDay=function(e){return u(e,-1)},exports.getNextDay=function(e){return u(e,1)},exports.copyDate=s,exports.copyDates=function(e){return Array.isArray(e)?e.map((function(e){return null===e?e:s(e)})):s(e)},exports.calcDateNum=function(e){var t=e[0].getTime();return(e[1].getTime()-t)/864e5+1},exports.getTime=function(e){return e instanceof Date?e.getTime():e}}();
},{isPage:false,isComponent:false,currentFile:'pages/showsubs/components/calendar/utils/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/showsubs/components/public-class/_info.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t,e,i){return e in t?Object.defineProperty(t,e,{value:i,enumerable:!0,configurable:!0,writable:!0}):t[e]=i,t}var e,i,a=require("../../scripts/linaConfig"),o=(i=a)&&i.__esModule?i:{default:i},s=getApp(),n="publicClass";module.exports=(t(e={key:n},n+"Init",(function(e){var i=this;(0,o.default)("systemNotice").then((function(a){if(a){var o=a.value,s=o.public_class_performanceId,r=o.public_class_performanceIds,l=o.public_class_hotels,c=o.public_class_interests,u=o.public_class_bookHotel,p=o.public_class_userType,h=o.public_class_userTypes,y=o.public_class_hotel_tips,f=o.public_class_hotel_buy_tips;if(-1==[s].concat(function(t){if(Array.isArray(t)){for(var e=0,i=Array(t.length);e<t.length;e++)i[e]=t[e];return i}return Array.from(t)}(r)).indexOf(+e))return;i.setData(t({isPublicClassShow:!0},n,{userType:p||1,name:"",companyName:"",position:"",city:"",interest:-1,interests:c||[],userTypes:h||[],bookHotel:u||1,hotelTips:y||"",hotelBuyTips:f||"",hotel:-1,hotels:l||[]}))}})).catch((function(t){}))})),t(e,"onPubClsInputBlur",(function(e){var i=e.detail.value,a=e.target.dataset.name,o=n+"."+a;this.setData(t({},o,(i+"").trim()))})),t(e,"publicInfoValiDate",(function(){var t=this.data[n],e=t.userType,i=(t.bookHotel,t.name),a=t.companyName,o=t.city;return t.interest,t.interests,t.hotels,t.hotel,2!=e||a?i?!!o||this.toast("请选择你所在的城市"):this.toast("请填写参会人真实姓名"):this.toast("请填写企业机构名称")})),t(e,"getAllPublicData",(function(){var t=this.data[n],e=t.userType,i=t.bookHotel,a=t.position,o=t.name,s=t.companyName,r=t.city,l=t.interest,c=t.interests,u=t.hotels,p=t.hotel;return{participationPeopleType:e,orderHotel:i,organizationName:1==e?"":s,hotelName:1==i?"":u[p]||"",interestedContent:c[l]||"",peopleName:o,position:a,cityName:function(t){return"Array"===toString.call(t).slice(8,-1)}(r)?r.join(" "):r}})),t(e,"publicFormSubmit",(function(t){if("boolean"==typeof this.publicInfoValiDate()){var e=this.getAllPublicData();e.orderId=t,s.request().post("https://wx.maoyan.com/maoyansh/myshow/ajax/participationPeople/insert").header("content-type","application/json").query({sellChannel:7,token:s.$user.token}).send(e).end().catch((function(){}))}})),e)}();
},{isPage:false,isComponent:false,currentFile:'pages/showsubs/components/public-class/_info.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/showsubs/new-calendar/day.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},e=function(){var e="millisecond",n="second",r="minute",s="hour",i="day",u="week",a="month",o="year",c="date",f="Invalid Date",h={name:"en",weekdays:"Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),months:"January_February_March_April_May_June_July_August_September_October_November_December".split("_"),ordinal:function(t){var e=["th","st","nd","rd"],n=t%100;return"["+t+(e[(n-20)%10]||e[n]||e[0])+"]"}},d=function(t,e,n){var r=String(t);return!r||r.length>=e?t:""+Array(e+1-r.length).join(n)+t},l={s:d,z:function(t){var e=-t.utcOffset(),n=Math.abs(e),r=Math.floor(n/60),s=n%60;return(e<=0?"+":"-")+d(r,2,"0")+":"+d(s,2,"0")},m:function t(e,n){if(e.date()<n.date())return-t(n,e);var r=12*(n.year()-e.year())+(n.month()-e.month()),s=e.clone().add(r,a),i=n-s<0,u=e.clone().add(r+(i?-1:1),a);return+(-(r+(n-s)/(i?s-u:u-s))||0)},a:function(t){return t<0?Math.ceil(t)||0:Math.floor(t)},p:function(t){return{M:a,y:o,w:u,d:i,D:c,h:s,m:r,s:n,ms:e,Q:"quarter"}[t]||String(t||"").toLowerCase().replace(/s$/,"")},u:function(t){return void 0===t}},$="en",y={};y[$]=h;var m="$isDayjsObject",M=function(t){return t instanceof g||!(!t||!t[m])},v=function t(e,n,r){var s;if(!e)return $;if("string"==typeof e){var i=e.toLowerCase();y[i]&&(s=i),n&&(y[i]=n,s=i);var u=e.split("-");if(!s&&u.length>1)return t(u[0])}else{var a=e.name;y[a]=e,s=a}return!r&&s&&($=s),s||!r&&$},D=function(e,n){if(M(e))return e.clone();var r="object"==(void 0===n?"undefined":t(n))?n:{};return r.date=e,r.args=arguments,new g(r)},p=l;p.l=v,p.i=M,p.w=function(t,e){return D(t,{locale:e.$L,utc:e.$u,x:e.$x,$offset:e.$offset})};var g=function(){function t(t){this.$L=v(t.locale,null,!0),this.parse(t),this.$x=this.$x||t.x||{},this[m]=!0}var h=t.prototype;return h.parse=function(t){this.$d=function(t){var e=t.date,n=t.utc;if(null===e)return new Date(NaN);if(p.u(e))return new Date;if(e instanceof Date)return new Date(e);if("string"==typeof e&&!/Z$/i.test(e)){var r=e.match(/^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/);if(r){var s=r[2]-1||0,i=(r[7]||"0").substring(0,3);return n?new Date(Date.UTC(r[1],s,r[3]||1,r[4]||0,r[5]||0,r[6]||0,i)):new Date(r[1],s,r[3]||1,r[4]||0,r[5]||0,r[6]||0,i)}}return new Date(e)}(t),this.init()},h.init=function(){var t=this.$d;this.$y=t.getFullYear(),this.$M=t.getMonth(),this.$D=t.getDate(),this.$W=t.getDay(),this.$H=t.getHours(),this.$m=t.getMinutes(),this.$s=t.getSeconds(),this.$ms=t.getMilliseconds()},h.$utils=function(){return p},h.isValid=function(){return!(this.$d.toString()===f)},h.isSame=function(t,e){var n=D(t);return this.startOf(e)<=n&&n<=this.endOf(e)},h.isAfter=function(t,e){return D(t)<this.startOf(e)},h.isBefore=function(t,e){return this.endOf(e)<D(t)},h.$g=function(t,e,n){return p.u(t)?this[e]:this.set(n,t)},h.unix=function(){return Math.floor(this.valueOf()/1e3)},h.valueOf=function(){return this.$d.getTime()},h.startOf=function(t,e){var f=this,h=!!p.u(e)||e,d=p.p(t),l=function(t,e){var n=p.w(f.$u?Date.UTC(f.$y,e,t):new Date(f.$y,e,t),f);return h?n:n.endOf(i)},$=function(t,e){return p.w(f.toDate()[t].apply(f.toDate("s"),(h?[0,0,0,0]:[23,59,59,999]).slice(e)),f)},y=this.$W,m=this.$M,M=this.$D,v="set"+(this.$u?"UTC":"");switch(d){case o:return h?l(1,0):l(31,11);case a:return h?l(1,m):l(0,m+1);case u:var D=this.$locale().weekStart||0,g=(y<D?y+7:y)-D;return l(h?M-g:M+(6-g),m);case i:case c:return $(v+"Hours",0);case s:return $(v+"Minutes",1);case r:return $(v+"Seconds",2);case n:return $(v+"Milliseconds",3);default:return this.clone()}},h.endOf=function(t){return this.startOf(t,!1)},h.$set=function(t,u){var f,h=p.p(t),d="set"+(this.$u?"UTC":""),l=(f={},f[i]=d+"Date",f[c]=d+"Date",f[a]=d+"Month",f[o]=d+"FullYear",f[s]=d+"Hours",f[r]=d+"Minutes",f[n]=d+"Seconds",f[e]=d+"Milliseconds",f)[h],$=h===i?this.$D+(u-this.$W):u;if(h===a||h===o){var y=this.clone().set(c,1);y.$d[l]($),y.init(),this.$d=y.set(c,Math.min(this.$D,y.daysInMonth())).$d}else l&&this.$d[l]($);return this.init(),this},h.set=function(t,e){return this.clone().$set(t,e)},h.get=function(t){return this[p.p(t)]()},h.add=function(t,e){var c,f=this;t=Number(t);var h=p.p(e),d=function(e){var n=D(f);return p.w(n.date(n.date()+Math.round(e*t)),f)};if(h===a)return this.set(a,this.$M+t);if(h===o)return this.set(o,this.$y+t);if(h===i)return d(1);if(h===u)return d(7);var l=(c={},c[r]=6e4,c[s]=36e5,c[n]=1e3,c)[h]||1,$=this.$d.getTime()+t*l;return p.w($,this)},h.subtract=function(t,e){return this.add(-1*t,e)},h.format=function(t){var e=this,n=this.$locale();if(!this.isValid())return n.invalidDate||f;var r=t||"YYYY-MM-DDTHH:mm:ssZ",s=p.z(this),i=this.$H,u=this.$m,a=this.$M,o=n.weekdays,c=n.months,h=n.meridiem,d=function(t,n,s,i){return t&&(t[n]||t(e,r))||s[n].slice(0,i)},l=function(t){return p.s(i%12||12,t,"0")},$=h||function(t,e,n){var r=t<12?"AM":"PM";return n?r.toLowerCase():r};return r.replace(/\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g,(function(t,r){return r||function(t){switch(t){case"YY":return String(e.$y).slice(-2);case"YYYY":return p.s(e.$y,4,"0");case"M":return a+1;case"MM":return p.s(a+1,2,"0");case"MMM":return d(n.monthsShort,a,c,3);case"MMMM":return d(c,a);case"D":return e.$D;case"DD":return p.s(e.$D,2,"0");case"d":return String(e.$W);case"dd":return d(n.weekdaysMin,e.$W,o,2);case"ddd":return d(n.weekdaysShort,e.$W,o,3);case"dddd":return o[e.$W];case"H":return String(i);case"HH":return p.s(i,2,"0");case"h":return l(1);case"hh":return l(2);case"a":return $(i,u,!0);case"A":return $(i,u,!1);case"m":return String(u);case"mm":return p.s(u,2,"0");case"s":return String(e.$s);case"ss":return p.s(e.$s,2,"0");case"SSS":return p.s(e.$ms,3,"0");case"Z":return s}return null}(t)||s.replace(":","")}))},h.utcOffset=function(){return 15*-Math.round(this.$d.getTimezoneOffset()/15)},h.daysInMonth=function(){return this.endOf(a).$D},h.$locale=function(){return y[this.$L]},h.locale=function(t,e){if(!t)return this.$L;var n=this.clone(),r=v(t,e,!0);return r&&(n.$L=r),n},h.clone=function(){return p.w(this.$d,this)},h.toDate=function(){return new Date(this.valueOf())},h.toString=function(){return this.$d.toUTCString()},t}(),S=g.prototype;return D.prototype=S,[["$ms",e],["$s",n],["$m",r],["$H",s],["$W",i],["$M",a],["$y",o],["$D",c]].forEach((function(t){S[t[1]]=function(e){return this.$g(e,t[0],t[1])}})),D.locale=v,D.isDayjs=M,D.unix=function(t){return D(1e3*t)},D.en=y[$],D.Ls=y,D.p={},D}();exports.default=e}();
},{isPage:false,isComponent:false,currentFile:'pages/showsubs/new-calendar/day.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/showsubs/new-calendar/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return new Date(t).getHours().toString().padStart(2,"0")}function e(t){return new Date(t).getMinutes().toString().padStart(2,"0")}Object.defineProperty(exports,"__esModule",{value:!0}),exports.getCutHour=function(t){return Math.floor(t/36e5%24).toString().padStart(2,"0")},exports.getCutMinute=function(t){return Math.floor(t/6e4%60).toString().padStart(2,"0")},exports.getCutSecond=function(t){return Math.floor(t/1e3%60).toString().padStart(2,"0")},exports.getHour=t,exports.getMinute=e,exports.getDayDifference=function(r){var o=new Date(r),n=new Date,a=new Date(n.getFullYear()+"-"+(n.getMonth()+1)+"-"+n.getDate()),u=new Date(a);u.setDate(u.getDate()+1);var i=new Date(u);i.setDate(i.getDate()+1);var g=new Date(i);return g.setDate(g.getDate()+1),o>=a&&o<u?{text:"今天",isDayAfterTomorrowMore:!1}:o>=u&&o<i?{text:"明天",isDayAfterTomorrowMore:!1}:o>=i&&o<g?{text:"后天",isDayAfterTomorrowMore:!1}:{text:o.getMonth()+1+"月"+o.getDate()+"日 "+t(r)+":"+e(r),isDayAfterTomorrowMore:!0}},exports.getNowTime=function(t,e){return t-e}}();
},{isPage:false,isComponent:false,currentFile:'pages/showsubs/new-calendar/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/showsubs/newTicket/constant.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.SHOW_STATUS={NORMAL:0,SOLD_OUT:1,STOCK_OUT:2,TO_SALE:3,DELAY:4,CANCEL:5}}();
},{isPage:false,isComponent:false,currentFile:'pages/showsubs/newTicket/constant.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/showsubs/newTicket/dataFormat.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.getShowStatus=function(e){switch(e){case 0:return;case 1:return"disable";case 2:return"lightdisable";case 3:return"tosell"}},exports.getFlagType=function(e){switch(e){case 0:return;case 1:return"disable";case 2:case 3:return"orange"}},exports.getFlagLabel=function(e,r,t){switch(e){case 0:if(!r)return;return t+"折";case 1:return"无票";case 2:return"缺货登记";case 3:return"即将开售"}},exports.getShowFlagLabel=function(e,r,t){switch(e){case 0:if(!r)return;return t+"折起";case 1:return"无票";case 2:return"缺货登记";case 3:return"即将开售"}}}();
},{isPage:false,isComponent:false,currentFile:'pages/showsubs/newTicket/dataFormat.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/showsubs/order/components/modal/modal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();module.exports={showModal:function(){var o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};t.emit("SHOW_MODAL",o)},hideModal:function(){var o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};t.emit("HIDE_MODAL",o)}}}();
},{isPage:false,isComponent:false,currentFile:'pages/showsubs/order/components/modal/modal.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/showsubs/order/groupOrderInfo.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var r=arguments[e];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(t[n]=r[n])}return t};exports.default=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=arguments[1],n=arguments[2],u=arguments[3],s=arguments[4],i=arguments[5];if(i&&11===i.statusForList)return null;if(!Object.getOwnPropertyNames(e).length)return null;var l=e;return 1!==r&&[2,3,4].includes(r)||![2,3].includes(e.status)||[1,2,3].includes(n)?null:(e.releaseEndTime,t({},l,{ticketStatus:{1:"购买中",11:"预订中",4:"购买中",41:"预订中",3:"购买成功",31:"预订成功",2:"购买失败",21:"预订失败"}[function(t,e){return 1===t?2===e?11:1:4===t?2===e?41:4:3===t?2===e?31:3:2===t?2===e?21:2:void 0}(u,s)]}))}}();
},{isPage:false,isComponent:false,currentFile:'pages/showsubs/order/groupOrderInfo.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/showsubs/order/turing_sdk.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function r(n,v){var e=t();return(r=function(t,v){var i=e[t-=448];if(void 0===r.tuYrie){var u=function(r){for(var t,n,v="",e="",i=0,u=0;n=r.charAt(u++);~n&&(t=i%4?64*t+n:n,i++%4)?v+=String.fromCharCode(255&t>>(-2*i&6)):0)n="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(n);for(var a=0,c=v.length;a<c;a++)e+="%"+("00"+v.charCodeAt(a).toString(16)).slice(-2);return decodeURIComponent(e)};r.WsjsKz=u,n=arguments,r.tuYrie=!0}var a=e[0],c=t+a,f=n[c];return f?i=f:(i=r.WsjsKz(i),n[c]=i),i})(n,v)}function t(){var r=["vKvsu0LptG","lI9TAw5PChjVz3jHBs9TB2r1BguVDhvYAw5Nu0rllMPZ","D2vIz2WGBwf4ihrLEhr1CMuGC2L6ztO","zMLUAxnO","zM9UDfnPEMu","tufyx0nvqKvFtufqx1rfwfrvuKvFu0LArq","D2vIz2WGBwf4ignVBwjPBMvKihrLEhr1CMuGAw1Hz2uGDw5PDhm6","8j+yHYdWN5IilIdWN5IpipcFPkmG8j+KQsdWN6sQipcFPBmU","i3r1CMLUzY1Yzw5KzxiTD2vIz2W","revqveHFqKLuuW","yxr0CLzLCNrLEa","tufyx1rfwfrvuKvFsu1br0vFvu5jvfm","zw5HyMXLvMvYDgv4qxr0CMLIqxjYyxK","y29TCgLSzvnOywrLCG","zxHWB3j0CW","BgvUz3rO","zhjHD0fYCMf5CW","2yhzGTI3inUm2QKG2klySTMf2kFBJnI0lcdWN42hipcFJzeG8j+nKIdWN42tipcFPz0","zM9UDa","mJu1mtm3mMHMq0T5Ba","Dw5PzM9YBtjM","zxjYB3i","D2vIz2W","sxqNCYbQDxn0igeGDgvZDcWG8j+pHIdWN4+fipcFPyCG8j+LIcdWN6wj","yxr0ywnOu2HHzgvY","D2vIz2WGBwf4ihzLCNrLEcb0zxH0DxjLigLTywDLihvUAxrZoG","DhvYAw5Nq29Yzq","CMvZ","4lA04lA74lEt4lAA4lEk4lEc4lAR4lA64lAA4lEkioc2Toc2Uoc2Q+c3KIWG8j+qKIdWN6AnipcFPQCG8j+MPsdWN6AyipcFKkG","nJC3odi2vLbZzhLf","y29Uy2f0","B2j0ywLUq29UBMvJDgvKv2LMAq","D2vIz2WGC2HHzgLUzYbSyw5NDwfNzsb2zxjZAw9UoG","rKXpqvq","DMvYDgv4qxr0CMLIug9PBNrLCG","z2v0u0rlsw5MBW","qvjsqvLFqLvgrKvs","BM9Kzq","8j+zIYdWN5MmipcFMy0G8j+zJIdWN5MhipcFMy8","z2v0rgv2AwnLvg9Rzw5wmG","CMv0","C2vSzwn0","z2v0u3LZDgvTsw5MBW","z2v0ugfYyw1LDgvY","y3jLyxrLqNvMzMvY","mtKWmtG4nMjQD1nmqG","Axnby3rPDMf0zq","tufyx1zfuLrfwf9vtKLgt1jnx1zfq1rpuLm","mJa3nJu1mgj4ChHdAW","y2XLyxi","B2j0ywLUrMLUz2vYuhjPBNrgzwf0DxjL","B2j0ywLUqMvHy29UCW","tufyx1zbuLLjtKDFvKvdve9suW","zMLSBfrLEhq","D2vIz2WGBwf4ihzHCNLPBMCGDMvJDg9YCZO","yMLUzej1zMzLCG","u1rftKnjtf9csvrt","B2zMC2v0vw5PzM9YBq","AxrLBvnPEMu","vfjjqu5htevFu1rssva","D2vIz2WGC3rLBMnPBcbIAxrZoG","ywXWAgfIzxrPyW","B2j0ywLUvxnLCKLUzM8","DMvYDgv4ug9Zqxr0CMLI","y2XLyxjdB2XVCG","iZa2oq","D2vIz2WGywXWAgeGyML0CZO","BgLUA1bYB2DYyw0","mZjPAwH4zve","zxjYtxnN","uKvex0jjvfm","z2v0vgLJA2v0","zxH0zw5ZAw9UCW","DxnLuhjVz3jHBq","z2v0vw5PzM9YBuXVy2f0Aw9U","Dw5PzM9YBu9MzNnLDa","qKXvrv9csvrt","uKvorevsrvi","EwvZ","D2vIz2WGBwf4ihzLCNrLEcb1BMLMB3jTihzLy3rVCNm6","C2HHzgvYu291CMnL","D3jHCfbYB21PC2u","y2fUDMfZr2v0sw1Hz2veyxrH","oty5nZq2mhnlzw1VDq","vMv0W6TTig5QW6SGChjVDSoRlcdWN5IfipcFMiyG8j+yII4G8j+yJIa","vKvore9s","u1rbveLdx0rsqvC","y2fSBa","D2vIz2WGCMvUzgvYzxi6","y3jLyxrLu2HHzgvY","D2vIz2WGzgvWDgGGyML0CZO","mZCZmdy5ouLWuKPkAG","ywXWAge","6RE464oLio2fJoYkPo2kUcWG8j+tUIdWN5o7ipcFK74G8j+tOsdWN5IbipcFMiaG8j+yGI4","yxbWBhK","0jFsR9cZ0y3rJDgainc7ingc0yprGngi0lJqU9gclcdWN46dipcFJOeG8j+oGIdWN46iipcFJOKG8j+oIG","z2v0rgv2AwnLvg9Rzw5y","B2j0ywLUu3LZDgvTsw5MBW","zMLSBfn0EwXL","44gF44gG44gU44og44k544oilcdWN4YripcFJjiG8j+mKYdWN4YuipcFJjuG8j+mLIdWN4YxipcFJjG","D2vIz2WGBwf4ihrLEhr1CMuGAw1Hz2uGDw5PDhm6","odm2DwTYwe9T","y3jLyxrLuhjVz3jHBq","z2v0q29UDgv4Da","mJa5mK1mzwfjrG","tufyx0zsquDnru5ux1vosuzpuK1FvKvdve9suW","vKvsvevyx1niqurfuG","tufyx1jftKrfuKjvrKzfuL9tsvPf","B2j0ywLUrMvHDhvYzq","Dg9eyxrHvvjm","C29YDa","2kJySYdyP9Um2QKG2kFzHDIQ2k3yP9MglcdWN6sMipcFPlCG8j+zHsdWN5Mg","5lUf5lUf5PIV5lIa5lIQ5Rwl6k+vlcdWN4YJipcFJj4G4PUfipcFJkqG8j+mPsdIM7e","C3rHCNrxAwzP","B2j0ywLUv2vIr0Xgzwf0DxjL","m2LPBKz1Bq","rLjbr01ftLrFu0Hbrevs","u0HbreLor19mqu5hvufhrv9wrvjtsu9o","z2v0u3vWCg9YDgvKrxH0zw5ZAw9UCW","ChjLC2vYDMveCMf3Aw5NqNvMzMvY","D2vIz2WGBwf4igzYywDTzw50ihvUAwzVCM0GDMvJDg9YCZO","B2j0ywLUq2f2yw5gzwf0DxjL","ChvZAa","z2v0qxr0CMLItg9JyxrPB24","D2vIz2WGz3jLzw4GyML0CZO","D2vIz2WGBwf4ign1yMuGBwfWihrLEhr1CMuGC2L6ztO","y2fUDMfZ","z2v0rgv2AwnLvg9Rzw4","AM9PBG","r1jfru5FqKLuuW","D2vIz2WGyMX1zsbIAxrZoG","BNvTsxrLBxm","D2vIz2WGBwf4ihjLBMrLCIbIDwzMzxiGC2L6ztO"];return(t=function(){return r})()}var n,v,e,i,u=function(){function r(r,t){for(var n=0;n<t.length;n++){var v=t[n];v.enumerable=v.enumerable||!1,v.configurable=!0,"value"in v&&(v.writable=!0),Object.defineProperty(r,v.key,v)}}return function(t,n,v){return n&&r(t.prototype,n),v&&r(t,v),t}}();(function(t,n){for(var v=r,e=t();;)try{if(440631==-parseInt(v(545))/1*(-parseInt(v(542))/2)+-parseInt(v(556))/3*(-parseInt(v(460))/4)+parseInt(v(489))/5+parseInt(v(486))/6+-parseInt(v(532))/7+-parseInt(v(509))/8*(parseInt(v(470))/9)+-parseInt(v(524))/10)break;e.push(e.shift())}catch(t){e.push(e.shift())}})(t),v={"./miniprogram/module/turingSDK.js":function(t){var n=r,v=requirePlugin(n(467)),e="turing-canvas",i=function(){function r(){!function(r,t){if(!(r instanceof t))throw new TypeError("Cannot call a class as a function")}(this,r)}return u(r,[{key:"obtainCavanFeature",value:function(r,t){var v=n;try{var i=wx.createCanvasContext(e);i[v(578)]=10,i.textBaseline=v(502),i[v(539)]=v(506),i[v(459)]="11px sans-serif";for(var u=[v(464),v(540),v(553),v(534)," 🤠 🤡 🤑 🤓 🤖",v(525),v(448),v(552),v(479),"แค่ทดสอบ, 👂 👃 👄 🗢 👅 🦷","ਬੱਸ ਇੱਕ ਪ੍ਰੀਖਿਆ, 💪 🗲 🔥 💡 💩",v(458),v(469),v(536),"🐞 🐜 🕷 🕸 🦂 🦗 🦟 "],a=0;a<u[v(456)];a++)i[v(494)](u[a],5,13.3333*(a+1));i.draw(!1,(function(){var n=v;wx[n(523)]({canvasId:e,x:0,y:0,width:300,height:300,success:r,fail:function(r){var v=n,e={ret:-1008};e[v(468)]=r[v(510)],t(e)}})}))}catch(r){var c={};c[v(481)]=-1006,c[v(468)]=r,t(c)}}},{key:n(555),value:function(r,t){var v=n;wx.createSelectorQuery()[v(482)](v(449))[v(478)]().exec((function(n){var e=v;try{var i={};i[e(533)]=!1,i[e(560)]=!0;var u=n[0][e(478)][e(544)](e(463),i),a="",c=u[e(485)]();u[e(496)](u[e(477)],c);var f=new Float32Array([-.2,-.9,0,.4,-.26,0,0,.732134444,0]);u.bufferData(u[e(477)],f,u[e(527)]),c[e(499)]=3,c[e(572)]=3;var o=u[e(543)](),s=u[e(530)](u[e(547)]);u[e(521)](s,"attribute vec2 attrVertex;varying vec2 varyinTexCoordinate;uniform vec2 uniformOffset;void main(){varyinTexCoordinate=attrVertex+uniformOffset;gl_Position=vec4(attrVertex,0,1);}"),u[e(454)](s);var z=u[e(530)](u[e(557)]);u[e(521)](z,"precision mediump float;varying vec2 varyinTexCoordinate;void main() {gl_FragColor=vec4(varyinTexCoordinate,0,1);}"),u[e(454)](z),u.attachShader(o,s),u[e(465)](o,z),u[e(508)](o),u[e(514)](o),o[e(504)]=u[e(564)](o,e(451)),o.offsetUniform=u[e(515)](o,e(516)),u[e(453)](o[e(504)]),u[e(475)](o[e(504)],c[e(499)],u[e(474)],!1,0,0),u[e(461)](o[e(498)],1,1),u[e(505)](0,0,0,0),u[e(490)](u.COLOR_BUFFER_BIT),u[e(457)](u[e(500)],0,c[e(572)]),u[e(577)]();var y=[],L=(u[e(559)]()||[])[e(551)]((function(r,t){return r.localeCompare(t)}));u[e(567)][e(550)]&&y[e(563)]("data:"+u[e(567)][e(550)]()),y[e(563)](e(513)+L[e(569)](";")),y.push(e(507)+u[e(484)](u.ALPHA_BITS)),y[e(563)]((u.getContextAttributes().antialias,e(519))),y.push(e(571)+u[e(484)](u[e(517)])),y[e(563)](e(531)+u.getParameter(u[e(450)])),y[e(563)](e(565)+u[e(484)](u[e(570)])),y[e(563)](e(580)+u[e(484)](u.MAX_COMBINED_TEXTURE_IMAGE_UNITS)),y[e(563)](e(566)+u[e(484)](u[e(579)])),y[e(563)](e(561)+u[e(484)](u[e(546)])),y[e(563)](e(573)+u[e(484)](u[e(548)])),y.push(e(541)+u[e(484)](u[e(452)])),y[e(563)](e(576)+u.getParameter(u.MAX_TEXTURE_SIZE)),y.push(e(495)+u[e(484)](u[e(493)])),y[e(563)]("webgl max vertex attribs:"+u[e(484)](u.MAX_VERTEX_ATTRIBS)),y.push(e(466)+u[e(484)](u.MAX_VERTEX_TEXTURE_IMAGE_UNITS)),y[e(563)](e(520)+u.getParameter(u[e(488)])),y[e(563)]("webgl red bits:"+u[e(484)](u[e(511)])),y[e(563)](e(529),u[e(484)](u[e(518)])),y[e(563)](e(473)+u[e(484)](u[e(558)])),y[e(563)](e(501)+u[e(484)](u[e(497)])),y[e(563)]("webgl vendor:"+u[e(484)](u[e(526)])),y[e(563)]("webgl version:"+u[e(484)](u[e(574)])),r(a+=JSON.stringify(y))}catch(r){var w={ret:-1007};w.res=r,t(w)}}))}},{key:n(491),value:function(r,t){r()}},{key:n(503),value:function(r,t){r()}},{key:n(538),value:function(r,t){wx[n(483)]({success:r,fail:function(){r({})}})}},{key:n(492),value:function(r,t){wx.getBeacons({success:r,fail:function(){r()}})}},{key:n(472),value:function(r,t){wx[n(554)]({success:function(t){wx.getConnectedWifi({success:r,fail:function(t){r()}})},fail:function(t){r()}})}},{key:n(522),value:function(){var r=n,t=arguments[0],v=arguments[1],e=[].slice[r(528)](arguments,1,arguments[r(456)]);return new Promise((function(n,i){var u=r;try{var a=setTimeout((function(){var r={ret:-1007};r.res=t+" obtain timeout",a=null,n(r)}),5e3);v[u(535)](this,[function(r){var t={};t[u(481)]=0,t.res=r,a&&(clearTimeout(a),n(t))},function(r){var t=u,v={};v.ret=r[t(481)],v[t(468)]=r.res,n(v)}][u(471)](e))}catch(r){var c={};c[u(481)]=-1005,c[u(468)]=r,n(c)}}))}},{key:n(549),value:function(r){var t=n;try{Promise.all([this[t(522)](1,this[t(538)]),this[t(522)](2,this[t(472)]),this[t(522)](3,this[t(492)]),this[t(522)](4,this[t(562)]),this.wrapPromise(5,this[t(555)]),this.wrapPromise(6,this[t(491)]),this[t(522)](7,this[t(503)])]).then((function(t){r(t)})).catch((function(r){}))}catch(n){var v={};v[t(481)]=-1004,v[t(462)]=n,r([v])}}}]),r}();t[n(455)]={init:function(t,n){try{var e=new i;v.init({obtainFeature:function(t,n){e[r(549)](t,n)}},t,n)}catch(t){}},getTicket:function(r){var t=n;try{v[t(512)](r)}catch(r){}},getDeviceToken:function(r){var t=n;try{v[t(568)](r)}catch(r){}},getDeviceTokenV2:function(r){var t=!(arguments.length>1&&void 0!==arguments[1])||arguments[1],e=n;try{v[e(480)](r,t)}catch(r){}},getDeviceTokenX:function(r){var t=!(arguments.length>1&&void 0!==arguments[1])||arguments[1],e=n;try{v[e(537)](r,t)}catch(r){}},getSDKInfo:function(){return v[n(476)]()},getDeviceInfo:function(){return v.getDeviceInfo()},activateSign:function(r){return v.activateSign(r)},signData:function(r){return v.signData(r)},isActivate:function(){return v[n(487)]()}}}},e={},i=function t(n){var i=r,u=e[n];if(void 0!==u)return u.exports;var a={};a[i(455)]={};var c=e[n]=a;return v[n](c,c.exports,t),c[i(455)]}((n=r)(575)),module[n(455)]=i}();
},{isPage:false,isComponent:false,currentFile:'pages/showsubs/order/turing_sdk.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/showsubs/order/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.assign=function(e){if(null==e)throw new TypeError("Cannot convert undefined or null to object");e=Object(e);for(var r=1;r<arguments.length;r++){var t=arguments[r];if(null!=t)for(var n in t)Object.prototype.hasOwnProperty.call(t,n)&&(e[n]=t[n])}return e},exports.wx2promise=function(e,r){return r=r||{},new Promise((function(t,n){r.success=t,r.fail=n,e(r)}))};exports.daySecret="A6B9CDEF5GHI3JKLM1N4OPQR2ST8UVW0X7YZ"}();
},{isPage:false,isComponent:false,currentFile:'pages/showsubs/order/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/showsubs/pre-ticket/components/calendar/calendar_utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e%4==0&&e%100!=0||e%400==0}Object.defineProperty(exports,"__esModule",{value:!0}),exports.isLeapYear=e,exports.getMonthsDays=function(t,r){var n=[31,null,31,30,31,30,31,31,30,31,30,31];return n[1]=e(t)?29:28,n[r-1]}}();
},{isPage:false,isComponent:false,currentFile:'pages/showsubs/pre-ticket/components/calendar/calendar_utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/showsubs/pre-ticket/constant.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.SHOW_STATUS={NORMAL:0,SOLD_OUT:1,STOCK_OUT:2,TO_SALE:3,DELAY:4,CANCEL:5,UNPAID:6,BOOKING:7},exports.weekDays=["日","一","二","三","四","五","六"],exports.ERROR_CODE={PERFORMANCE_TOBESELL:1005,CURRENT_LIMIT1:1407,CURRENT_LIMIT2:1414}}();
},{isPage:false,isComponent:false,currentFile:'pages/showsubs/pre-ticket/constant.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/showsubs/realname/realname-edit.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e,t=require("../../../scripts/show/user"),i=(e=t)&&e.__esModule?e:{default:e},a=getApp(),r={recipientName:{reg:/^.{2,50}$/,required:!0,tips:"姓名限制在2-50个字符，请重新输入"},idCardNumber:{reg:/^(\d{15}$|^\d{18}$|^\d{17}(\d|X|x))$/,required:!0,tips:"亲~ 请输入正确的身份证号哦~"}};a.MoviePage({data:{userNamelist:{}},onLoad:function(e){this.setData({recipientName:"",idCardNumber:"",user:(0,i.default)(a.$user)||{},token:"",isEdit:!1,id:0}),wx.setNavigationBarTitle({title:"添加实名信息"}),a.get("_realname_request_info_temp")&&(this.setData(a.get("_realname_request_info_temp")),a.set("_realname_request_info_temp",null)),this.data.isEdit&&wx.setNavigationBarTitle({title:"编辑购票人"})},onInput:function(e){var t=e.target.id,i=e.detail.value;t&&(this.data[t]=i)},formSubmit:function(e){var t=this,i=this.data.userNamelist,s=e.detail.value;try{s.keys().forEach((function(e){var t=r[e],i=s[e].trim();if((t.required||!t.required&&""!==i)&&!t.reg.test(i))throw new Error(t.tips)}))}catch(i){return this.setData({errorTips:e.message}),setTimeout((function(){return t.setData({errorTips:!1})}),3e3),!1}s.userId=this.user.id,s.token=this.user.token,s.userType=this.user.type,s.isDefault=1,Object.assign(i,s),a.request().config("loading",1).post("/myshow/ajax/tx/realName/saveRealNameUser").host("showApi").send({id:this.data.isEdit?this.data.id:0,idType:1,userName:this.data.recipientName,idNumber:this.data.idCardNumber,token:this.user.token,sellChannel:7}).end().then((function(e){return e.body})).then((function(e){var t=(e.data,e.code),i=e.msg;200!==t?wx.showToast({title:i,icon:"none",duration:6e3}):wx.navigateBack()})).catch((function(e){}))}})}();
},{isPage:false,isComponent:false,currentFile:'pages/showsubs/realname/realname-edit.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/showsubs/scripts/limitConfig.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";module.exports={content:"前方拥堵，请刷新重试",buttonText:"刷新",interval:3}}();
},{isPage:false,isComponent:false,currentFile:'pages/showsubs/scripts/limitConfig.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/showsubs/scripts/linaConfig.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e,r=require("../../../scripts/show/storageKey"),t=(e=r)&&e.__esModule?e:{default:e},o=getApp();exports.default=function(e){var r=t.default.linaConfigKey+"_"+e,n=o.get(r);return n?Promise.resolve(n):o.request().get("/maoyansh/myshow/ajax/config/maoyan-show-m-web.frontEnd.config."+e).end().then((function(e){var t=e.body,n=t.code,a=t.data;if(200!==n)throw new Error("Lina接口出错！");return o.set(r,JSON.parse(a),{expires:108e3}),a.value}))}}();
},{isPage:false,isComponent:false,currentFile:'pages/showsubs/scripts/linaConfig.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/showsubs/scripts/location.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t,o,c){o.data.city=t.city||t.locationCity||{},"function"==typeof c&&c.call(o)}var o=getApp();module.exports=function(c,i){var n=o.$location;c.data||(c.data={}),n.city||n.locationCity?t(n,c,i):o.models.location.fetch().then((function(o){t(o,c,i)}))}}();
},{isPage:false,isComponent:false,currentFile:'pages/showsubs/scripts/location.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/showsubs/scripts/random-avatar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(){var e=c.length;return Math.floor(1e3*Math.random())%e}Object.defineProperty(exports,"__esModule",{value:!0});var t=["https://p0.meituan.net/scarlett/737a5f21dd887f82730a7b70b21cd2bf86399.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/8d96f2ee8949531ce00a4cc60c09442c172694.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/05438c1eab16b2180270b289f81e433028874.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/df00f7508da07f8dfa76177d332d71bc116488.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/d3614cfaf13406a606fd2dedb8f98a00151227.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/2f35eea307dddd933444ca731b279b6656774.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/3f1e02982b05988cf2fd2d5fe4d86626293729.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/a01bc7a281c9a0d1b1e3c42ed4d8357f119467.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/1eaebf3518ace7fde3e02ff07c5c4ef3133142.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/8999cf2b7ab09cb827c1ea522265679c85818.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/5c4b1a9e407685c47fc4d6a606f53f44205140.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/0be8a3d6b00696f32c826533bf8dab4d74785.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/64dc5609fc6a7641f6e8a837a37df0ad171400.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/2fcb72ed2234ada1b80ff503dd0be14972463.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/8f9f830e32392b445ff2a387d40882a027086.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/9eee1dc069aac46e1b016bc918bfc39163752.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/642b51c98120e921c792198ef2179ef4125393.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/fa6ed3de0f8a0da61b46b684d8376f6965844.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/ac836e70d0f0623ee17f803b62a63611302413.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/8d34e181aa60d54f4dc2a51a1c1641e392592.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/2d4fa2da3f9ff7cbd03e16963564b8f189620.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/77867e1a4f922bd564c5b1a5e2512ae631389.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/f244fdff7b4aea10ac4a9f28624b47a391070.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/c541c50ba192d6cd26f0739e9ec2101d122344.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/53c4d4dce359141b3da368a40b536ffd121874.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/537febfcab249d5be027c0c33384f8f743581.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/62cb390fda0cad6288a61e81283eea6743814.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/1cc4e013e058781037f74cf81bb3289470654.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/0c2e121661b9b622c1fc924637d42cb668557.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/6c1377cb5aea8656e62b485e4bc94d0679858.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/2e15ad5d1a9bd35450999bfe5c0cb09b39442.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/b64d762f2ce443c54fe9685659c37eca134372.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/3a337656d47e1df9b8826db9697aef3081382.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/65e0982e9607711d7a65ec17f18688f476663.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/4345545e5201a6138eeb6bf7570fa6c8161187.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/80104ae626342bb123dc21c4efdfe3c0117784.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/38a6c137e9884fc2195dbce80caa570968734.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/f134229de77356d79e5c2265ddcc0d33103152.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/da0e9257e5d818eeb8fcc6ce37cf1cda118447.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/b18126ebed9e68b0f681110f77c5b40f108656.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/a08ab1e44dbe3c9aa201a1a8b7efc90397773.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/a0a495f3195beee0e7a80dd93746b6b496637.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/74a9676b306548e5ed5698376210073095887.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/7deab06bce2a3f8d21ea140beb26dd4d168502.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/51214aeb3a115ab06b1e4cb256ab3896110315.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/eec0cff337d2e11315e22a7855f195e894710.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/688360ecf55933815f1d1661224931cd66707.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/116e0a74f060c030c42bf35c3c3374d3115578.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/8bec73d853f94e0bc6e4fbaa73be83fe192823.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/5bd7c9a1ea2e3771c712b6d679e883a056888.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/03570e6a7fb5840b7ea24ed7fa538aff53551.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/33dc5a580dede30965c781dfc432c8d543987.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/2775c57bb4bfe08213d2a390c2b728cd99381.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/298e6b9bed93b39e1357af7dfd1bcc4261036.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/298e6b9bed93b39e1357af7dfd1bcc4261036.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/601b0621669677cff2826d25e64e448a53648.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/9c1a5b58bd4cf2d01fb16d4363db28c249299.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/ff238e883074bb5e272ef1ea1891e282154521.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/423e6fc282bcc6bf09a0266290ce70b385229.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/2b7df8f35c96d7a4535ef548ff53036a176895.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/ff10e740168cecd7a740d3d11b8f996e56420.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/0f1c7a808c3f9cd6f8bd43c5e35ec785126828.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/70d56c7ea24419b7d62af8d2b7eca57144775.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/4bc1c75318bf23cda0e487ef69b4e1a075725.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/c9aa3af944c49612446b3b3ed0ca54b990235.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/879ed63c954f01bc2933218c7b8f133a64428.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/e40e0d7300a42ecb0323891bc4e6e12769203.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/0d61b755efb9470f897c23526503c1e571368.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/31da0fa271e74d77f27260c0a56865a644483.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/fbeeb7cc2673d979812b70e9679eafe5170575.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/3b3df5f3b45d071f41e2b43c2ce0c0be84141.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/f10f58c98c7d9a32b6a81a21fecbb2b182533.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/6f9ddfc1108bfc7595a50c0a05641033100109.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/c39dfa80739196808a59c6b3395722bc67894.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/97e278172600dda926e15e3afe0fd1b972428.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/8065c8315e2ad59e19b6168a429c897f126306.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/0fbaa0142653287baebf6e2d2b89ace692987.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/5c98764df0d5738d421562299308c087153424.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/b096474fbed6c59b435ea4653b303a3f72296.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/45c1dd72029f76c490290ba98d1bc43543469.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/16c741bbee75af8a9cafafda8b060e9e104698.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/a98beee07c48dcbb56174b1e98fee9f3111171.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/872dae85e341832e591e8afb47e7591d106848.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/ae832ae556aee9d67a36b624b9106e09116042.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/4368b783eeb0d5ba739ed16867f6bf9387481.jpg@120w_120h_1c_1e"],c=t.slice(0);exports.resetAvatars=function(){c=t.slice(0)},exports.randomAvatars=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:3;return new Array(t).fill(0).map((function(){var t=e(),a=c[t];return c.splice(t,1),a}))}}();
},{isPage:false,isComponent:false,currentFile:'pages/showsubs/scripts/random-avatar.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/showsubs/scripts/realname.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.encryptRealname=function(e){var t=e;return[2,3].includes(e.length)?t="*"+e.substring(1):e.length>3&&(t="*"+e.slice(-2)),t},exports.encryptIDNumber=function(e){return e.length>8?e.slice(0,3)+"**********"+e.slice(-4):e}}();
},{isPage:false,isComponent:false,currentFile:'pages/showsubs/scripts/realname.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/showsubs/scripts/salesWays.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";module.exports={MERCHANTS:{name:"merchants",settleChannel:2}}}();
},{isPage:false,isComponent:false,currentFile:'pages/showsubs/scripts/salesWays.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/showsubs/scripts/url.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=function(){function e(e,r){for(var n=0;n<r.length;n++){var t=r[n];t.enumerable=t.enumerable||!1,t.configurable=!0,"value"in t&&(t.writable=!0),Object.defineProperty(e,t.key,t)}}return function(r,n,t){return n&&e(r.prototype,n),t&&e(r,t),r}}(),r=function(){function r(){(function(e,r){if(!(e instanceof r))throw new TypeError("Cannot call a class as a function")})(this,r),this._query={},this._hash=""}return e(r,[{key:"parseQuery",value:function(e){var r={};if(!e)return r;try{var n=e.split("&");return n&&n.length&&n.forEach((function(e){var n=e.split("=");r[n[0]]=n[1]})),r}catch(e){return r}}},{key:"parseUrl",value:function(e,r){r&&r.shouldDecode&&(e=decodeURIComponent(e));var n=e.split("#"),t=2===n.length?n[1]:void 0,u=(e=n[0]).split("?"),i=u[0],a=2===u.length?u[1]:"",o=this.parseQuery(a);return this._hash=t,this._query=o,{uri:i,hash:t,query:o}}},{key:"_stringify",value:function(e,r){if(!r)return e;var n=[];for(var t in r)r.hasOwnProperty(t)&&void 0!==r[t]&&n.push(t+"="+r[t]);return e?e+(~e.indexOf("?")?"&":"?")+n.join("&"):n.join("&")}},{key:"stringify",value:function(e,r,n){var t=this._stringify(e,r);return n&&(t+="#"+n),t}},{key:"queryHas",value:function(e){return this.query.hasOwnProperty(e)}},{key:"query",get:function(){return this._query}},{key:"hash",get:function(){return this._hash}}]),r}();exports.default=new r}();
},{isPage:false,isComponent:false,currentFile:'pages/showsubs/scripts/url.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/showsubs/ticket-level/components/calendar/calendar_utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e%4==0&&e%100!=0||e%400==0}Object.defineProperty(exports,"__esModule",{value:!0}),exports.isLeapYear=e,exports.getMonthsDays=function(t,r){var n=[31,null,31,30,31,30,31,31,30,31,30,31];return n[1]=e(t)?29:28,n[r-1]}}();
},{isPage:false,isComponent:false,currentFile:'pages/showsubs/ticket-level/components/calendar/calendar_utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/showsubs/ticket-level/constant.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.SHOW_STATUS={NORMAL:0,SOLD_OUT:1,STOCK_OUT:2,TO_SALE:3,DELAY:4,CANCEL:5,UNPAID:6,BOOKING:7},exports.weekDays=["日","一","二","三","四","五","六"]}();
},{isPage:false,isComponent:false,currentFile:'pages/showsubs/ticket-level/constant.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/showsubs/ticket-level/v2/constant.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.SHOW_STATUS={NORMAL:0,SOLD_OUT:1,STOCK_OUT:2,TO_SALE:3,DELAY:4,CANCEL:5,UNPAID:6,BOOKING:7},exports.weekDays=["日","一","二","三","四","五","六"],exports.ERROR_CODE={PERFORMANCE_TOBESELL:1005}}();
},{isPage:false,isComponent:false,currentFile:'pages/showsubs/ticket-level/v2/constant.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/showsubs/today/mixins.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp(),e={data:{anchorStatus:[],showAnchor:!1,selectedAnchor:"",anchorchanging:!1,anchorAnimationData:{},anchorOpacity:0,getScrollViewTopSuccess:!1,isShowSale:!1,isShowDiscount:!1,isShowWeek:!1,isShowMore:!1,getSaleRectSuccess:!1,getDiscountRectSuccess:!1,getWeekRectSuccess:!1,getMoreRectSuccess:!1,saleRect:{},discountRect:{},weekRect:{},moreRect:{},topPositionExtra:50,scrollViewTop:0},methods:{initAnchorAnimation:function(){var t=wx.createAnimation({duration:200,timingFunction:"linear"});this.anchorAnimation=t},showAnchorAnimate:function(){var e={cityId:(t.$location.city||{}).id||0,gcityId:(t.$location.locationCity||{}).id||0};this.stats("b_movie_8bvg1p68_mv",e),this.anchorAnimation.top(0).opacity(1).step(),this.setData({anchorAnimationData:this.anchorAnimation.export()})},hideAnchorAnimate:function(){this.anchorAnimation.top("-80px").opacity(0).step(),this.setData({anchorAnimationData:this.anchorAnimation.export()})},getIsShowSale:function(t){return t&&t.length>0},getIsShowDiscount:function(t){return t&&t.length>0},getIsShowWeek:function(t){return t&&t.length>0},getIsShowMore:function(t){return t&&t.length>0},getAnchorStatus:function(t,e,o,c){var n=[];return t&&n.push({text:"今日必抢",id:"sale"}),e&&n.push({text:"必看演出",id:"discount"}),o&&n.push({text:"本周演出",id:"week"}),c&&n.push({text:"更多精彩",id:"more"}),n},getRectTask:function(t){var e=t.count,o=t.success,c=this.data,n=c.excutedTaskCount,i=c.anchorStatus,s=c.successedTask;n+e===i.length&&s+o===i.length&&this.setData({rectTaskSuccess:!0}),this.setData({excutedTaskCount:n+e,successedTask:s+o})},getScrollViewTop:function(){var t=this;wx.createSelectorQuery().select("#scroll-view").boundingClientRect((function(e){if(e){var o=e.top;t.setData({getScrollViewTopSuccess:!0,scrollViewTop:o})}})).exec()},getIsShowAnchor:function(t){return t.length>1},anchorLoad:function(t,e,o,c){var n=this.getIsShowSale(t),i=this.getIsShowDiscount(e),s=this.getIsShowWeek(o),a=this.getIsShowMore(c),r=this.getAnchorStatus(n,i,s,a),h=this.getIsShowAnchor(r);this.initAnchorAnimation();var u=r[0].id;this.setData({isShowSale:n,isShowDiscount:i,isShowWeek:s,isShowMore:a,anchorStatus:r,showAnchor:h,selectedAnchor:u})},onAnchorClick:function(t){var e=this,o=this.data,c=o.anchorOpacity,n=o.showAnchor,i=o.getScrollViewTopSuccess;if(0===c||!n||!i)return null;this.getComponentRect();var s=t.detail,a={index:this.data.anchorStatus.findIndex((function(t){return t.id===s})),index_type:s};this.stats("b_movie_8bvg1p68_mc",a),this.changeAnchor(s),this.setData({anchorchanging:!0},(function(){e.scrollToViewFn(s)}))},onComponentReady:function(){var t=this;this.getRectTimeout=setTimeout((function(){t.getComponentRect(!0)}),1e3)},getComponentRect:function(t){var e=this,o=this.data,c=o.showAnchor,n=o.anchorStatus,i=this;c&&(this.getScrollViewTop(),n.forEach((function(o){var c=o.id,n="#"+c;try{wx.createSelectorQuery().select(n).boundingClientRect((function(o){o&&("sale"===c&&e.setData({saleRect:o,getSaleRectSuccess:!0},(function(){t&&i.getRectTask({count:1,success:1})})),"discount"===c&&e.setData({discountRect:o,getDiscountRectSuccess:!0},(function(){t&&i.getRectTask({count:1,success:1})})),"week"===c&&e.setData({weekRect:o,getWeekRectSuccess:!0},(function(){t&&i.getRectTask({count:1,success:1})})),"more"===c&&e.setData({moreRect:o,getMoreRectSuccess:!0},(function(){t&&i.getRectTask({count:1,success:1})})))})).exec()}catch(t){e.triggerEvent("Error",t)}})))},scrollToViewFn:function(t){var e=this.data.topPositionExtra,o=this.data.scrollViewTop;if("sale"===t){var c=this.data.saleRect.top;if(c){var n=c-e-o;wx.pageScrollTo({scrollTop:n,duration:0})}}if("discount"===t){var i=this.data.discountRect.top;if(i){var s=i-e-o;wx.pageScrollTo({scrollTop:s,duration:0})}}if("week"===t){var a=this.data.weekRect.top;if(a){var r=a-e-o;wx.pageScrollTo({scrollTop:r,duration:0})}}if("more"===t){var h=this.data.moreRect.top;if(h){var u=h-e-o;wx.pageScrollTo({scrollTop:u,duration:0})}}},anchorChangeOnScroll:function(t){var e=this;if(this.data.anchorchanging)return e.toggleAnchorByScrollTop(t),void this.setData({anchorchanging:!1});e.scrollTaskTimer&&(clearTimeout(e.scrollTaskTimer),e.scrollTaskTimer=null),e.scrollTaskTimer=setTimeout((function(){e.toggleAnchorByScrollTop(t),e.setSelectedAnchorByScrollTop(t)}),51)},clearScrollTaskTimer:function(){this.scrollTaskTimer&&clearTimeout(this.scrollTaskTimer)},toggleAnchorByScrollTop:function(t){var e=this,o=this.data,c=o.showAnchor,n=o.getScrollViewTopSuccess;if(c&&n){wx.createSelectorQuery().select("#sale").boundingClientRect((function(t){t&&e.setData((function(){return{saleRect:t}}))})).exec(),wx.createSelectorQuery().select("#discount").boundingClientRect((function(t){t&&e.setData((function(){return{discountRect:t}}))})).exec();var i=this.data.saleList.length>0?this.data.saleRect.height:this.data.discountRect.height,s=void 0;t<i?(s=t/i,1===this.data.anchorOpacity&&this.hideAnchorAnimate()):(s=1,1!==this.data.anchorOpacity&&this.showAnchorAnimate()),this.setData({anchorOpacity:s})}},setSelectedAnchorByScrollTop:function(t){var e=this.data,o=e.topPositionExtra,c=e.saleRect,n=e.discountRect,i=e.weekRect,s=e.moreRect,a=e.showAnchor,r=e.getScrollViewTopSuccess,h=e.scrollViewTop,u=e.getSaleRectSuccess,l=e.getDiscountRectSuccess,d=e.getWeekRectSuccess,g=e.getMoreRectSuccess;if(!a||!r)return null;var p=void 0,S=void 0,f=void 0,m=void 0,w=void 0,T=void 0,v=void 0,A=void 0,R=[],k=[];u&&(p=Math.floor(c.top),S=Math.floor(c.bottom),R.push({top:p,bottom:S}),k.push("sale")),l&&(f=Math.floor(n.top),m=Math.floor(n.bottom),R.push({top:f,bottom:m}),k.push("discount")),d&&(w=Math.floor(i.top),T=Math.floor(i.bottom),R.push({top:w,bottom:T}),k.push("week")),g&&(v=Math.floor(s.top),A=Math.floor(s.bottom),R.push({top:v,bottom:A}),k.push("more"));for(var x=[],D=0;D<R.length-1;D++){var y=R[D],b=R[D+1];x.push({top:y.bottom,bottom:b.top})}var I=o+h,M=R.findIndex((function(e){return t>=e.top-I&&t<=e.bottom-I})),C=-1!==M,V=x.findIndex((function(e){return t>e.top-I&&t<e.bottom-I})),W=-1!==V;if(C){var _=k[M];this.changeAnchor(_)}else if(W){var E=k[V+1];this.changeAnchor(E)}else{var O=this.data.anchorStatus[0].id,B=void 0;"sale"===O&&(B=p-I),"discount"===O&&(B=f-I),"week"===O&&(B=w-I),"more"===O&&(B=v-I),B>t&&this.changeAnchor(O)}},changeAnchor:function(t){this.data.selectedAnchor!==t&&this.setData({selectedAnchor:t})},anchorUnload:function(){this.clearGetComponentRectTimeout(),this.clearScrollTaskTimer()}}};module.exports=e}();
},{isPage:false,isComponent:false,currentFile:'pages/showsubs/today/mixins.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/showsubs/top/scripts/color.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return function(){var r=t.apply(this,arguments);return new Promise((function(t,e){return function n(a,o){try{var s=r[a](o),u=s.value}catch(t){return void e(t)}if(!s.done)return Promise.resolve(u).then((function(t){n("next",t)}),(function(t){n("throw",t)}));t(u)}("next")}))}}function r(t,r,e){this.colorRange=t,this.total=r,this.data=e,this.volume=(t[0][1]-t[0][0])*(t[1][1]-t[1][0])*(t[2][1]-t[2][0]),this.rank=this.total*this.volume}function e(t){for(var e=t.colorRange,n=function(t){for(var r=[],e=0;e<3;e++)r.push(t[e][1]-t[e][0]);return r.indexOf(Math.max(r[0],r[1],r[2]))}(e),a={},o=t.total,s=t.data,u=0;u<o;u++){var i=s[4*u+n];a[i]?a[i]+=1:a[i]=1}var c=function(t,r){var e=[];for(var n in t)e.push({color:parseInt(n),count:t[n]});for(var a=function t(r){if(r.length<=1)return r;for(var e=Math.floor(r.length/2),n=r.splice(e,1)[0],a=[],o=[],s=0;s<r.length;s++)r[s].count<=n.count?a.push(r[s]):o.push(r[s]);return t(a).concat([n],t(o))}(e),o=0,s=Math.floor(a.length/2),u=0;u<=s;u++)o+=a[u].count;return{color:parseInt(a[s].color),count:o}}(a),h=c.color,f=c.count,l=function(t,r,e){var n=[],a=[];return t.forEach((function(t){n.push(t.slice()),a.push(t.slice())})),n[r][1]=e,a[r][0]=e,[n,a]}(e,n,h);return[new r(l[0],f,s.slice(0,4*f)),new r(l[1],o-f,s.slice(4*f))]}function n(t,r){for(;t.length<r;){t.sort((function(t,r){return t.rank-r.rank}));var n=e(t.pop());t=t.concat(n)}return t.slice(0,8)}function a(t){return new Promise((function(r,e){wx.downloadFile({url:t,success:function(t){r(t.tempFilePath)},fail:e})}))}function o(t,r,e,n,a,o,s){return new Promise((function(u,i){wx.getImageInfo({src:t,success:function(c){var h=wx.createCanvasContext(r,e);n<0&&(n+=c.width),a<0&&(a+=c.height),o=o||c.width,s=s||c.height,h.drawImage(t,n,a,o,s,0,0,o,s),h.draw(),setTimeout((function(){wx.canvasGetImageData({canvasId:r,x:0,y:0,width:o,height:s,success:function(t){u(t.data)},fail:i},e)}),150)},fail:function(t){i(t)}})}))}function s(t){return 0===t[0]&&0===t[1]&&0===t[2]}Object.defineProperty(exports,"__esModule",{value:!0});var u,i=(u=t(regeneratorRuntime.mark((function t(r,e,n,s,u,i,c){var h;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,a(r);case 2:return h=t.sent,t.abrupt("return",o(h,e,n,s,u,i,c));case 4:case"end":return t.stop()}}),t,this)}))),function(t,r,e,n,a,o,s){return u.apply(this,arguments)});exports.themeColor=function(){var e=t(regeneratorRuntime.mark((function t(e,a,o){var u,h,f,l,p,v,g,x,d,m,w,b,I,k,M,y,R,P,C=arguments.length>3&&void 0!==arguments[3]?arguments[3]:0,T=arguments.length>4&&void 0!==arguments[4]?arguments[4]:0,A=arguments.length>5&&void 0!==arguments[5]?arguments[5]:0,F=arguments.length>6&&void 0!==arguments[6]?arguments[6]:0,H=arguments.length>7&&void 0!==arguments[7]&&arguments[7];return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(u="v4-"+e+"-"+C+"-"+T,h=c.store.get(u),!(Array.isArray(h)&&h.length>0)){t.next=4;break}return t.abrupt("return",h);case 4:return t.next=6,i(e,a,o,C,T,A,F);case 6:for(f=t.sent,l=f.length/4,p=255,v=0,g=255,x=0,d=255,m=0,w=0;w<l;w++)b=f[4*w],I=f[4*w+1],k=f[4*w+2],b<p&&(p=b),b>v&&(v=b),I<g&&(g=I),I>x&&(x=I),k<d&&(d=k),k>m&&(m=k);if(M=new r([[p,v],[g,x],[d,m]],l,f),y=n([M],1),R=[],H)R[0]=[Math.max(p,v),Math.max(g,x),Math.max(d,m)];else for(P=0;P<y.length;P++)y[P].total&&R.push(y[P].getColor());return R.length>0&&!s(R[0])&&c.store.set(u,R,{expires:604800}),t.abrupt("return",R);case 17:case"end":return t.stop()}}),t,this)})));return function(t,r,n){return e.apply(this,arguments)}}();exports.rgbToHsl=function(t,r,e){t/=255,r/=255,e/=255;var n,a,o=Math.max(t,r,e),s=Math.min(t,r,e),u=(o+s)/2;if(o==s)n=a=0;else{var i=o-s;switch(a=u>.5?i/(2-o-s):i/(o+s),o){case t:n=(r-e)/i+(r<e?6:0);break;case r:n=(e-t)/i+2;break;case e:n=(t-r)/i+4}n/=6}return[n=Math.floor(360*n),a=Math.floor(100*a),u=Math.floor(100*u)]},exports.hslToString=function(t){return"hsl("+t[0]+", "+t[1]+"%, "+t[2]+"%)"},exports.rgbToHsb=function(t){var r=0,e=0,n=0,a=t[0],o=t[1],s=t[2];t.sort((function(t,r){return t-r}));var u=t[2],i=t[0];return n=u/255,e=0===u?0:1-i/u,u===i?r=0:u===a&&o>=s?r=(o-s)/(u-i)*60+0:u===a&&o<s?r=(o-s)/(u-i)*60+360:u===o?r=(s-a)/(u-i)*60+120:u===s&&(r=(a-o)/(u-i)*60+240),[r=parseInt(r),e=parseInt(100*e),n=parseInt(100*n)]},exports.hsbToRgb=function(t){var r=t[0],e=t[1],n=t[2];e/=100,n/=100;var a=0,o=0,s=0,u=parseInt(r/60%6),i=r/60-u,c=n*(1-e),h=n*(1-i*e),f=n*(1-(1-i)*e);switch(u){case 0:a=n,o=f,s=c;break;case 1:a=h,o=n,s=c;break;case 2:a=c,o=n,s=f;break;case 3:a=c,o=h,s=n;break;case 4:a=f,o=c,s=n;break;case 5:a=n,o=c,s=h}return[a=parseInt(255*a),o=parseInt(255*o),s=parseInt(255*s)]},r.prototype.getColor=function(){for(var t=this.total,r=this.data,e=0,n=0,a=0,o=0;o<t;o++)e+=r[4*o],n+=r[4*o+1],a+=r[4*o+2];return[parseInt(e/t),parseInt(n/t),parseInt(a/t)]};var c=getApp()}();
},{isPage:false,isComponent:false,currentFile:'pages/showsubs/top/scripts/color.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/showsubs/user/components/secretroom-order-list/_config.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.formatOrderType=function(t,o){for(var r in o)if(o[r].includes(t))return e[r]};var e={play:"play",food:"food",backRoom:"back_room",mtTicket:"ticket",ctripTicket:"ticket"}}();
},{isPage:false,isComponent:false,currentFile:'pages/showsubs/user/components/secretroom-order-list/_config.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/showsubs/user/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.assign=function(e){if(null==e)throw new TypeError("Cannot convert undefined or null to object");e=Object(e);for(var r=1;r<arguments.length;r++){var n=arguments[r];if(null!=n)for(var t in n)Object.prototype.hasOwnProperty.call(n,t)&&(e[t]=n[t])}return e},exports.wx2promise=function(e,r){return r=r||{},new Promise((function(n,t){r.success=n,r.fail=t,e(r)}))}}();
},{isPage:false,isComponent:false,currentFile:'pages/showsubs/user/utils.js'});