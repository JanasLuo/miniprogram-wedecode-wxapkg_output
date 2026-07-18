	var __wxAppConsole__ = console;definePlugin("plugin://wx4645f4f355c0521a", function(define, require, module, exports, global, wx, App, Page, Component, Behavior, getApp, getCurrentPages, console, requireMiniProgram) {            var __vd_version_info__=__vd_version_info__||{};            if (typeof console === 'undefined') {console=__wxAppConsole__; };			
			/*v0.5vv_20200413_syb_scopedata*/global.__wcc_version__='v0.5vv_20200413_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx_wx4645f4f355c0521a=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx_wx4645f4f355c0521a:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx_wx4645f4f355c0521a || [];
function gz$gwx_wx4645f4f355c0521a_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4645f4f355c0521a_1)return __WXML_GLOBAL__.ops_cached.$gwx_wx4645f4f355c0521a_1
__WXML_GLOBAL__.ops_cached.$gwx_wx4645f4f355c0521a_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'REMAX_TPL'])
Z([[6],[[7],[3,'root']],[3,'children']])
Z([3,'*this'])
Z([[9],[[9],[[8],'i',[[7],[3,'item']]],[[8],'a',[1,'']]],[[8],'adInfo',[[7],[3,'adInfo']]]])
Z([3,'REMAX_TPL_1_CONTAINER'])
Z(z[4])
Z([[9],[[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'a',[[2,'+'],[[2,'+'],[[7],[3,'a']],[1,',']],[[6],[[7],[3,'i']],[3,'type']]]]],[[8],'tid',[1,1]]],[[8],'adInfo',[[7],[3,'adInfo']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'tid']],[[5],[[5],[[6],[[7],[3,'i']],[3,'type']]],[[7],[3,'a']]]])
Z([3,'REMAX_TPL_2_CONTAINER'])
Z([[9],[[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'a',[[2,'+'],[[2,'+'],[[7],[3,'a']],[1,',']],[[6],[[7],[3,'i']],[3,'type']]]]],[[8],'tid',[1,2]]],[[8],'adInfo',[[7],[3,'adInfo']]]])
Z(z[7])
Z([3,'REMAX_TPL_3_CONTAINER'])
Z([[9],[[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'a',[[2,'+'],[[2,'+'],[[7],[3,'a']],[1,',']],[[6],[[7],[3,'i']],[3,'type']]]]],[[8],'tid',[1,3]]],[[8],'adInfo',[[7],[3,'adInfo']]]])
Z(z[7])
Z([3,'REMAX_TPL_4_CONTAINER'])
Z([[9],[[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'a',[[2,'+'],[[2,'+'],[[7],[3,'a']],[1,',']],[[6],[[7],[3,'i']],[3,'type']]]]],[[8],'tid',[1,4]]],[[8],'adInfo',[[7],[3,'adInfo']]]])
Z(z[7])
Z([3,'REMAX_TPL_5_CONTAINER'])
Z([[9],[[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'a',[[2,'+'],[[2,'+'],[[7],[3,'a']],[1,',']],[[6],[[7],[3,'i']],[3,'type']]]]],[[8],'tid',[1,5]]],[[8],'adInfo',[[7],[3,'adInfo']]]])
Z(z[7])
Z([3,'REMAX_TPL_1_view'])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'animation']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'bindanimationend']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'bindanimationiteration']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'bindanimationstart']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'bindlongpress']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'bindlongtap']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'bindtap']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'bindtouchcancel']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'bindtouchend']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'bindtouchmove']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'bindtouchstart']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'bindtransitionend']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'class']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'hideTargetId']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'showTargetId']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'targetId']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'disable-scroll']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'hidden']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'hover-class']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'hover-start-time']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'hover-stay-time']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'hover-stop-propagation']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'id']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'style']]]])
Z([[6],[[7],[3,'i']],[3,'children']])
Z(z[2])
Z([[9],[[9],[[9],[[8],'i',[[7],[3,'item']]],[[8],'a',[[7],[3,'a']]]],[[8],'tid',[[2,'+'],[[7],[3,'tid']],[1,1]]]],[[8],'adInfo',[[7],[3,'adInfo']]]])
Z([[2,'+'],[[2,'+'],[1,'REMAX_TPL_'],[[2,'+'],[[7],[3,'tid']],[1,1]]],[1,'_CONTAINER']])
Z([3,'REMAX_TPL_2_view'])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[28])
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
Z(z[41])
Z(z[42])
Z(z[43])
Z(z[44])
Z(z[45])
Z(z[2])
Z(z[47])
Z(z[48])
Z([3,'REMAX_TPL_3_view'])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[28])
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
Z(z[41])
Z(z[42])
Z(z[43])
Z(z[44])
Z(z[45])
Z(z[2])
Z(z[47])
Z(z[48])
Z([3,'REMAX_TPL_4_view'])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[28])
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
Z(z[41])
Z(z[42])
Z(z[43])
Z(z[44])
Z(z[45])
Z(z[2])
Z(z[47])
Z(z[48])
Z([3,'REMAX_TPL_5_view'])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[28])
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
Z(z[41])
Z(z[42])
Z(z[43])
Z(z[44])
Z(z[45])
Z(z[2])
Z(z[47])
Z(z[48])
Z([3,'REMAX_TPL_1_image'])
Z(z[21])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'binderror']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'bindload']]]])
Z(z[27])
Z(z[28])
Z(z[29])
Z(z[30])
Z(z[31])
Z(z[33])
Z(z[34])
Z(z[35])
Z(z[36])
Z(z[43])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'lazy-load']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'mode']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'show-menu-by-longpress']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'src']]]])
Z(z[44])
Z(z[45])
Z(z[2])
Z([[9],[[9],[[9],[[8],'i',[[6],[[6],[[7],[3,'i']],[3,'nodes']],[[7],[3,'item']]]],[[8],'a',[[7],[3,'a']]]],[[8],'tid',[[2,'+'],[[7],[3,'tid']],[1,1]]]],[[8],'adInfo',[[7],[3,'adInfo']]]])
Z(z[48])
Z([3,'REMAX_TPL_1_text'])
Z([3,'REMAX_TPL_2_text'])
Z(undefined)
Z([3,'REMAX_TPL_1_undefined'])
Z([3,'REMAX_TPL_1_navigator'])
Z(z[21])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'app-id']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'bindcomplete']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'bindfail']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'bindsuccess']]]])
Z(z[27])
Z(z[33])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'delta']]]])
Z([[7],[3,'adInfo']])
Z(z[39])
Z(z[40])
Z(z[41])
Z(z[42])
Z(z[43])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'open-type']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'path']]]])
Z(z[44])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'target']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'url']]]])
Z([[12],[[6],[[7],[3,'_h']],[3,'v']],[[5],[[6],[[6],[[7],[3,'i']],[3,'props']],[1,'version']]]])
Z(z[45])
Z(z[2])
Z([[9],[[9],[[8],'i',[[7],[3,'item']]],[[8],'a',[[7],[3,'a']]]],[[8],'tid',[[2,'+'],[[7],[3,'tid']],[1,1]]]])
Z(z[48])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4645f4f355c0521a_1);return __WXML_GLOBAL__.ops_cached.$gwx_wx4645f4f355c0521a_1
}
function gz$gwx_wx4645f4f355c0521a_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4645f4f355c0521a_2)return __WXML_GLOBAL__.ops_cached.$gwx_wx4645f4f355c0521a_2
__WXML_GLOBAL__.ops_cached.$gwx_wx4645f4f355c0521a_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[9],[[8],'root',[[7],[3,'root']]],[[8],'adInfo',[[7],[3,'adInfo']]]])
Z([3,'REMAX_TPL'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4645f4f355c0521a_2);return __WXML_GLOBAL__.ops_cached.$gwx_wx4645f4f355c0521a_2
}
function gz$gwx_wx4645f4f355c0521a_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx4645f4f355c0521a_3)return __WXML_GLOBAL__.ops_cached.$gwx_wx4645f4f355c0521a_3
__WXML_GLOBAL__.ops_cached.$gwx_wx4645f4f355c0521a_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx4645f4f355c0521a_3);return __WXML_GLOBAL__.ops_cached.$gwx_wx4645f4f355c0521a_3
}
__WXML_GLOBAL__.ops_set.$gwx_wx4645f4f355c0521a=z;
__WXML_GLOBAL__.ops_init.$gwx_wx4645f4f355c0521a=true;
var nv_require=function(){var nnm={"m_./pages/index/base.wxml:_h":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/index/base.wxml']={};
f_['./pages/index/base.wxml']['_h'] =nv_require("m_./pages/index/base.wxml:_h");
function np_0(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({nv_v:(function (nv_value){return(nv_value !== undefined ? nv_value:'')}),nv_tid:(function (nv_type,nv_ancestor){var nv_items = nv_ancestor.nv_split(',');var nv_depth = 1;for(var nv_i = 0;nv_i < nv_items.nv_length;nv_i++){if (nv_type === nv_items[((nt_0=(nv_i),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))]){nv_depth = nv_depth + 1}};var nv_id = 'REMAX_TPL_' + nv_depth + '_' + nv_type;return(nv_id)}),});return nv_module.nv_exports;}

var x=['./pages/index/base.wxml','./pages/index/index.wxml','./base.wxml','./pages/landpage/index.wxml'];d_[x[0]]={}
d_[x[0]]["REMAX_TPL"]=function(e,s,r,gg){
var z=gz$gwx_wx4645f4f355c0521a_1()
var b=x[0]+':REMAX_TPL'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,4,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,3,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],3,18)
return cF
}
oB.wxXCkey=2
_2z(z,1,xC,e,s,gg,oB,'item','index','*this')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["REMAX_TPL_1_CONTAINER"]=function(e,s,r,gg){
var z=gz$gwx_wx4645f4f355c0521a_1()
var b=x[0]+':REMAX_TPL_1_CONTAINER'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,7,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],29,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["REMAX_TPL_2_CONTAINER"]=function(e,s,r,gg){
var z=gz$gwx_wx4645f4f355c0521a_1()
var b=x[0]+':REMAX_TPL_2_CONTAINER'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,10,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,9,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],33,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["REMAX_TPL_3_CONTAINER"]=function(e,s,r,gg){
var z=gz$gwx_wx4645f4f355c0521a_1()
var b=x[0]+':REMAX_TPL_3_CONTAINER'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,13,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,12,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],37,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["REMAX_TPL_4_CONTAINER"]=function(e,s,r,gg){
var z=gz$gwx_wx4645f4f355c0521a_1()
var b=x[0]+':REMAX_TPL_4_CONTAINER'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,16,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],41,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["REMAX_TPL_5_CONTAINER"]=function(e,s,r,gg){
var z=gz$gwx_wx4645f4f355c0521a_1()
var b=x[0]+':REMAX_TPL_5_CONTAINER'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,19,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,18,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],45,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["REMAX_TPL_1_view"]=function(e,s,r,gg){
var z=gz$gwx_wx4645f4f355c0521a_1()
var b=x[0]+':REMAX_TPL_1_view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',21,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindlongtap',5,'bindtap',6,'bindtouchcancel',7,'bindtouchend',8,'bindtouchmove',9,'bindtouchstart',10,'bindtransitionend',11,'class',12,'data-hide-target-id',13,'data-show-target-id',14,'data-target-id',15,'disableScroll',16,'hidden',17,'hoverClass',18,'hoverStartTime',19,'hoverStayTime',20,'hoverStopPropagation',21,'id',22,'style',23],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,48,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,47,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],76,18)
return hG
}
xC.wxXCkey=2
_2z(z,45,oD,e,s,gg,xC,'item','index','*this')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["REMAX_TPL_2_view"]=function(e,s,r,gg){
var z=gz$gwx_wx4645f4f355c0521a_1()
var b=x[0]+':REMAX_TPL_2_view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',50,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindlongtap',5,'bindtap',6,'bindtouchcancel',7,'bindtouchend',8,'bindtouchmove',9,'bindtouchstart',10,'bindtransitionend',11,'class',12,'data-hide-target-id',13,'data-show-target-id',14,'data-target-id',15,'disableScroll',16,'hidden',17,'hoverClass',18,'hoverStartTime',19,'hoverStayTime',20,'hoverStopPropagation',21,'id',22,'style',23],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,77,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,76,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],109,18)
return hG
}
xC.wxXCkey=2
_2z(z,74,oD,e,s,gg,xC,'item','index','*this')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["REMAX_TPL_3_view"]=function(e,s,r,gg){
var z=gz$gwx_wx4645f4f355c0521a_1()
var b=x[0]+':REMAX_TPL_3_view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',79,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindlongtap',5,'bindtap',6,'bindtouchcancel',7,'bindtouchend',8,'bindtouchmove',9,'bindtouchstart',10,'bindtransitionend',11,'class',12,'data-hide-target-id',13,'data-show-target-id',14,'data-target-id',15,'disableScroll',16,'hidden',17,'hoverClass',18,'hoverStartTime',19,'hoverStayTime',20,'hoverStopPropagation',21,'id',22,'style',23],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,106,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,105,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],142,18)
return hG
}
xC.wxXCkey=2
_2z(z,103,oD,e,s,gg,xC,'item','index','*this')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["REMAX_TPL_4_view"]=function(e,s,r,gg){
var z=gz$gwx_wx4645f4f355c0521a_1()
var b=x[0]+':REMAX_TPL_4_view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',108,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindlongtap',5,'bindtap',6,'bindtouchcancel',7,'bindtouchend',8,'bindtouchmove',9,'bindtouchstart',10,'bindtransitionend',11,'class',12,'data-hide-target-id',13,'data-show-target-id',14,'data-target-id',15,'disableScroll',16,'hidden',17,'hoverClass',18,'hoverStartTime',19,'hoverStayTime',20,'hoverStopPropagation',21,'id',22,'style',23],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,135,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,134,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],175,18)
return hG
}
xC.wxXCkey=2
_2z(z,132,oD,e,s,gg,xC,'item','index','*this')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["REMAX_TPL_5_view"]=function(e,s,r,gg){
var z=gz$gwx_wx4645f4f355c0521a_1()
var b=x[0]+':REMAX_TPL_5_view'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',137,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindlongtap',5,'bindtap',6,'bindtouchcancel',7,'bindtouchend',8,'bindtouchmove',9,'bindtouchstart',10,'bindtransitionend',11,'class',12,'data-hide-target-id',13,'data-show-target-id',14,'data-target-id',15,'disableScroll',16,'hidden',17,'hoverClass',18,'hoverStartTime',19,'hoverStayTime',20,'hoverStopPropagation',21,'id',22,'style',23],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,164,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,163,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],208,18)
return hG
}
xC.wxXCkey=2
_2z(z,161,oD,e,s,gg,xC,'item','index','*this')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["REMAX_TPL_1_image"]=function(e,s,r,gg){
var z=gz$gwx_wx4645f4f355c0521a_1()
var b=x[0]+':REMAX_TPL_1_image'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'image',['animation',166,'binderror',1,'bindload',2,'bindtap',3,'bindtouchcancel',4,'bindtouchend',5,'bindtouchmove',6,'bindtouchstart',7,'class',8,'data-hide-target-id',9,'data-show-target-id',10,'data-target-id',11,'id',12,'lazyLoad',13,'mode',14,'showMenuByLongpress',15,'src',16,'style',17],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,187,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,186,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],235,20)
return hG
}
xC.wxXCkey=2
_2z(z,184,oD,e,s,gg,xC,'item','index','*this')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["REMAX_TPL_1_text"]=function(e,s,r,gg){
var z=gz$gwx_wx4645f4f355c0521a_1()
var b=x[0]+':REMAX_TPL_1_text'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["REMAX_TPL_2_text"]=function(e,s,r,gg){
var z=gz$gwx_wx4645f4f355c0521a_1()
var b=x[0]+':REMAX_TPL_2_text'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["REMAX_TPL_1_undefined"]=function(e,s,r,gg){
var z=gz$gwx_wx4645f4f355c0521a_1()
var b=x[0]+':REMAX_TPL_1_undefined'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["REMAX_TPL_1_navigator"]=function(e,s,r,gg){
var z=gz$gwx_wx4645f4f355c0521a_1()
var b=x[0]+':REMAX_TPL_1_navigator'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'navigator',['animation',193,'appId',1,'bindcomplete',2,'bindfail',3,'bindsuccess',4,'bindtap',5,'class',6,'delta',7,'extraData',8,'hoverClass',9,'hoverStartTime',10,'hoverStayTime',11,'hoverStopPropagation',12,'id',13,'openType',14,'path',15,'style',16,'target',17,'url',18,'version',19],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,216,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,215,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],294,20)
return hG
}
xC.wxXCkey=2
_2z(z,213,oD,e,s,gg,xC,'item','index','*this')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx_wx4645f4f355c0521a_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx_wx4645f4f355c0521a_2()
var xC=e_[x[1]].i
_ai(xC,x[2],e_,x[1],1,1)
var oD=_v()
_(r,oD)
var fE=_oz(z,1,e,s,gg)
var cF=_gd(x[1],fE,e_,d_)
if(cF){
var hG=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
oD.wxXCkey=3
cF(hG,hG,oD,gg)
gg.f=cur_globalf
}
else _w(fE,x[1],2,14)
xC.pop()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[x[2]],ic:[]}
d_[x[3]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx_wx4645f4f355c0521a_3()
return r
}
e_[x[3]]={f:m2,j:[],i:[],ti:[],ic:[]}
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

				global.__wxAppCode__['plugin-private://wx4645f4f355c0521a/pages/index/index.json'] = {"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4645f4f355c0521a/pages/index/index.wxml'] = [$gwx_wx4645f4f355c0521a, './pages/index/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4645f4f355c0521a/pages/index/index.wxml'] = $gwx_wx4645f4f355c0521a( './pages/index/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4645f4f355c0521a/pages/landpage/index.json'] = {"usingComponents":{},"backgroundTextStyle":"light","navigationBarBackgroundColor":"#fff","navigationBarTitleText":"恭喜","navigationBarTextStyle":"black","navigationStyle":"default"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4645f4f355c0521a/pages/landpage/index.wxml'] = [$gwx_wx4645f4f355c0521a, './pages/landpage/index.wxml' ];else global.__wxAppCode__['plugin-private://wx4645f4f355c0521a/pages/landpage/index.wxml'] = $gwx_wx4645f4f355c0521a( './pages/landpage/index.wxml' );
		global.__wxAppCode__['plugin-private://wx4645f4f355c0521a/plugin.json'] = {"publicComponents":{},"pages":{"landpage":"pages/index/index","index":"pages/index/index"},"main":"index.js"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx4645f4f355c0521a/plugin.wxml'] = [$gwx_wx4645f4f355c0521a, './plugin.wxml' ];else global.__wxAppCode__['plugin-private://wx4645f4f355c0521a/plugin.wxml'] = $gwx_wx4645f4f355c0521a( './plugin.wxml' );
	
				define("index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";module.exports={sayHello:function(){console.log("Hello plugin!")},getActivityUrl:function(){var i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=i.domain,e=void 0===o?"https://engine.aoclia.com":o,d=i.appKey,t=void 0===d?"2cpoSoLSx3A2CDpEsiKmoTowHihB":d,l=i.adslotId,n=void 0===l?"329166":l,c=i.userId,s=void 0===c?"":c,v=i.device_id;return e+"/index/activity?appKey="+t+"&adslotId="+n+"&userId="+s+"&device_id="+(void 0===v?"":v)}}; 
 			}); 
		define("pages/index/utils.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";function n(r,t){return console.log("nodes",i),i[t]?i[t]:(r.children.forEach(function(r){i[r.id]=r,n(r,t)}),i[t])}var i={};module.exports={findNodeById:n,initNodes:function(){i={}},getUrlQuery:function(){var n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";if(-1===n.indexOf("?"))return{};var i={};return n.split("?")[1].split("&").forEach(function(n){var r=n.split("=");i[r[0]]=r[1]}),i}}; 
 			}); 
		define("pages/tmpl/modal-qsk.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e={title:"全球购骑士卡会员专享",children:[{id:1,type:"view",props:{class:"mask full-wh","hover-class":"none","hover-stop-propagation":!1,"hover-start-time":50,"hover-stay-time":400},children:[{id:3,type:"image",props:{class:"pa-center rotate",style:"width:750rpx;height:750rpx;top:160rpx;",src:"https://yun.tuisnake.com/h5-mami/couponPrize/light_190805.png",alt:"logo",mode:"scaleToFill",webp:!1,"lazy-load":!1,"show-menu-by-longpress":!1},children:[]},{id:7,type:"view",props:{class:"pa-center",style:"width:750rpx;height:1206rpx;top:40rpx;","hover-class":"none","hover-stop-propagation":!1,"hover-start-time":50,"hover-stay-time":400},children:[{id:4,type:"image",props:{class:"pa-center",style:"width:100%;height:100%;",src:"https://yun.tuisnake.com/9a93886c-65c1-4b51-bb2e-a380eba3b0d8.gif",alt:"logo",mode:"scaleToFill",webp:!1,"lazy-load":!1,"show-menu-by-longpress":!1},children:[]},{id:6,type:"navigator",props:{class:"pa-center breath",style:"width:220rpx;height:224rpx;top:680rpx;",target:"miniProgram",path:"pages/entry/entry?channel_hash=a652b96f1047d25413f8eccedbb5ec0d","app-id":"wx259eac329aee6405","hover-class":"none","open-type":"navigate",bindsuccess:"_navigatorJumpSuccess",bindfail:"_navigatorJumpFail",bindtap:"couponClick",delta:1,"hover-stop-propagation":!1,"hover-start-time":50,"hover-stay-time":600},children:[{id:5,type:"image",props:{style:"width:220rpx;height:224rpx;top:680rpx;",src:"https://yun.tuisnake.com/7da816ff-4f5f-4361-8363-373815796fde.png",alt:"logo",mode:"scaleToFill",webp:!1,"lazy-load":!1,"show-menu-by-longpress":!1},children:[]}]}]}]}]};exports.default=e; 
 			}); 
		define("pages/tmpl/modal-zyb.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e={title:"作业帮直播课",children:[{id:1,type:"view",props:{class:"mask full-wh","hover-class":"none","hover-stop-propagation":!1,"hover-start-time":50,"hover-stay-time":400},children:[{id:3,type:"image",props:{class:"pa-center rotate",style:"width:750rpx;height:750rpx;top:160rpx;",src:"https://yun.tuisnake.com/h5-mami/couponPrize/light_190805.png",alt:"logo",mode:"scaleToFill",webp:!1,"lazy-load":!1,"show-menu-by-longpress":!1},children:[]},{id:7,type:"view",props:{class:"pa-center",style:"width:750rpx;height:1206rpx;top:140rpx;","hover-class":"none","hover-stop-propagation":!1,"hover-start-time":50,"hover-stay-time":400},children:[{id:4,type:"image",props:{class:"pa-center",style:"width:100%;height:100%;",src:"https://yun.tuisnake.com/118d2954-1c95-45b2-bd08-55748c77c84e.png",alt:"logo",mode:"scaleToFill",webp:!1,"lazy-load":!1,"show-menu-by-longpress":!1},children:[]},{id:6,type:"navigator",props:{class:"pa-center breath",style:"width:220rpx;height:224rpx;top:780rpx;",target:"miniProgram",path:"pages/index/index?lastfrom=yk_cps_tuia_zybzbkxxsxtxk3720ta439wx6ecf667b0a8527c2v3_01","app-id":"wxce0d276c8e591e76","hover-class":"none","open-type":"navigate",bindsuccess:"_navigatorJumpSuccess",bindfail:"_navigatorJumpFail",bindtap:"couponClick",delta:1,"hover-stop-propagation":!1,"hover-start-time":50,"hover-stay-time":600},children:[{id:5,type:"image",props:{style:"width:220rpx;height:224rpx;top:780rpx;",src:"https://yun.tuisnake.com/8175f576-3a91-4657-b5ea-dc40086c6fe1.png",alt:"logo",mode:"scaleToFill",webp:!1,"lazy-load":!1,"show-menu-by-longpress":!1},children:[]}]}]}]}]};exports.default=e; 
 			}); 
		define("pages/tmpl/modal1.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e={title:"页面标题可以自定义",children:[{id:1,type:"view",props:{class:"mask full-wh","hover-class":"none","hover-stop-propagation":!1,"hover-start-time":50,"hover-stay-time":400},children:[{id:3,type:"image",props:{class:"pa-center rotate",style:"width:750rpx;height:750rpx;top:160rpx;",src:"https://yun.tuisnake.com/h5-mami/couponPrize/light_190805.png",alt:"logo",mode:"scaleToFill",webp:!1,"lazy-load":!1,"show-menu-by-longpress":!1},children:[]},{id:7,type:"view",props:{class:"pa-center",style:"width:639rpx;height:845rpx;top:220rpx;","hover-class":"none","hover-stop-propagation":!1,"hover-start-time":50,"hover-stay-time":400},children:[{id:4,type:"image",props:{bindtap:"_closeModalIntercept",style:"width:92rpx;height:60rpx;position:absolute;top:-60rpx;right:-40rpx;z-index:1;",src:"https://yun.tuisnake.com/h5-mami/dist/close-gg.png",alt:"logo",mode:"scaleToFill",webp:!1,"lazy-load":!1,"show-menu-by-longpress":!1,hideTargetId:1,showTargetId:11},children:[]},{id:4,type:"image",props:{class:"pa-center",style:"width:100%;height:100%;",src:"https://yun.tuisnake.com/jimu-web/699b2b9e-360%E8%82%BA%E7%82%8E%E4%BF%9D%E9%9A%9C%E5%BC%B9%E5%B1%82.png",alt:"logo",mode:"scaleToFill",webp:!1,"lazy-load":!1,"show-menu-by-longpress":!1},children:[]},{id:6,type:"image",props:{class:"pa-center",style:"width:366rpx;height:56rpx;top:392rpx;",src:"https://yun.tuisnake.com/3dd9b889-a2e6-4d45-bcb5-1ce1c9e43eea.gif",alt:"logo",mode:"scaleToFill",webp:!1,"lazy-load":!1,"show-menu-by-longpress":!1},children:[]},{id:6,type:"navigator",props:{class:"pa-center breath",style:"width:253rpx;height:245rpx;top:652rpx;",target:"miniProgram",path:"pages/index/index?lastfrom=yk_cps_tuia_zybzbkgxxt03720ta439wxce0d276c8e591e76_01","app-id":"wxce0d276c8e591e76","hover-class":"none","open-type":"navigate",bindsuccess:"_navigatorJumpSuccess",bindfail:"_navigatorJumpFail",bindtap:"couponClick",delta:1,"hover-stop-propagation":!1,"hover-start-time":50,"hover-stay-time":600},children:[{id:5,type:"image",props:{style:"width:253rpx;height:245rpx;top:652rpx;",src:"https://yun.tuisnake.com/jimu-web/cccb0927-%E6%8A%A2.png",alt:"logo",mode:"scaleToFill",webp:!1,"lazy-load":!1,"show-menu-by-longpress":!1},children:[]}]}]}]},{id:11,type:"view",props:{class:"hide full-wh","hover-class":"none","hover-stop-propagation":!1,"hover-start-time":50,"hover-stay-time":400},children:[{id:3,type:"image",props:{class:"full-wh",style:"position:absolute;width:750rpx;height:1624rpx;top:0rpx;left:0rpx;",src:"https://yun.tuisnake.com/aeb36709-51d8-4ade-9ed8-b3934f7392e1.jpg",mode:"scaleToFill",webp:!1,"lazy-load":!1,"show-menu-by-longpress":!1},children:[]},{id:5,type:"navigator",props:{class:"pa-center breath",style:"width:750rpx;height:150rpx;top:1310rpx;left:18rpx;",target:"miniProgram",path:"pages/index/index?lastfrom=yk_cps_tuia_zybzbkgxxt03720ta439wxce0d276c8e591e76_01","app-id":"wxce0d276c8e591e76","hover-class":"none",bindsuccess:"_interceptBindsuccess",bindfail:"_interceptBindfail",bindtap:"_interceptClick","open-type":"navigate",delta:1,"hover-stop-propagation":!1,"hover-start-time":50,"hover-stay-time":600},children:[{id:4,type:"image",props:{style:"width:750rpx;height:150rpx;",src:"https://yun.tuisnake.com/7a08a0e6-9f96-477f-a6cc-4faa6c10693d.png",mode:"scaleToFill",webp:!1,"lazy-load":!1,"show-menu-by-longpress":!1},children:[]}]}]}]};exports.default=e; 
 			}); 
		define("util/ajax.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t={test:"activity.tuiatest.cn",pre:"activity.tuiapre.cn",prod:"activity.tuia.cn"};exports.getResult=function(e,a){var i=e.advertId,d=e.slotId,o=e.appKey,r=e.deviceId,s=e.orderId,c=e.isPreview,n=void 0!==c&&c,v=e.env,u=void 0===v?"prod":v;wx.request({url:"https://"+t[u]+"/wechat/getResult",data:{isPreview:n,advertId:i,slotId:d,appKey:o,deviceId:r,orderId:s},timeout:3e3,header:{"content-type":"application/json"},success:function(t){var e=t.data,i=e.data,o=void 0===i?{}:i;"0000000"===e.code?a(o,n,s,d,r):(wx.showToast({title:"网络异常",mask:!0}),setTimeout(function(){wx.navigateBack()},1e3))},fail:function(){wx.navigateBack()}})}; 
 			}); 
		define("util/statistics.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var o in n)Object.prototype.hasOwnProperty.call(n,o)&&(t[o]=n[o])}return t},e={test:"https://activity.tuiatest.cn",pre:"https://activity.tuiapre.cn",prod:"https://activity.tuia.cn"},n={test:"https://embedlog.duibatest.com.cn",pre:"https://embedlog.duibapre.com.cn",prod:"https://embedlog.duiba.com.cn"},o=void 0,i=function(t,e,n){n._t=Date.now();var o=t+e+"?"+Object.keys(n).map(function(t){return t+"="+encodeURIComponent(n[t])}).join("&");console.log("http",o),wx.getImageInfo({src:o})};exports.activitySingleExp=function(t){i(n[o],"/exposure/standard",t),i(e[o],"/activity/showLog",t)},exports.activitySingleClk=function(t){i(e[o],"/statistics/click",t)},exports.activityRedirect=function(t){var e="https:"+t;wx.getImageInfo({src:e})},exports.landpageSingleExp=function(t){var n=t.typeData,r=t.json;if(r.oId){var a=n.url,p=n.type;i(e[o],a,{group:1,type:p,json:JSON.stringify(r)})}},exports.landpageSingleClk=function(n){var r=n.typeData,a=n.json;if(a.oId){var p=r.url,s=r.type;i(e[o],p,{group:1,type:s,json:JSON.stringify(t({},a,{group:1}))})}},exports.initEnv=function(t){o=t}; 
 			}); 
		global.__wxAppCurrentFile__ = 'plugin-private://wx4645f4f355c0521a/pages/landpage/index.js';global.__wxRouteBegin = true; 	define("pages/landpage/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=Object.assign||function(t){for(var a=1;a<arguments.length;a++){var n=arguments[a];for(var e in n)Object.prototype.hasOwnProperty.call(n,e)&&(t[e]=n[e])}return t},a=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";if(-1===t.indexOf("?"))return{};var a={};return t.split("?")[1].split("&").forEach(function(t){var n=t.split("=");a[n[0]]=n[1]}),a},n=function(t,a){var n="a_oId="+a;return-1!==t.indexOf("?")?t+"&"+n:t+"?"+n},e=function(t,a){a._t=Date.now();var n="https://activity.tuiapre.cn"+t+"?"+Object.keys(a).map(function(t){return t+"="+encodeURIComponent(a[t])}).join("&");console.log("http",n),wx.getImageInfo({src:n})};Page({data:{log:null,appConfig:null,bgImage:"",btnImage:""},onLoad:function(t){console.log(t);var e=t.appId,o=t.url,i=t.orderId,l=t.consumerId,s=t.slotId,p=t.deviceId,r=t.userId,g=t.wxAppId,c=t.wxAppPath,d=t.bgImage,u=t.btnImage,I=t.title;c=unescape(c),d&&this.setData({bgImage:unescape(d)}),u&&this.setData({btnImage:unescape(u)}),this.data.appConfig={appId:g,path:n(c,i),extraData:{}},console.log(this.data.appConfig),I?wx.setNavigationBarTitle({title:unescape(I)}):wx.setNavigationBarTitle({title:"天天领好礼"}),o=unescape(o);var f=a(o).id;this.data.log={version:"2.0.0",url:encodeURIComponent(o),cid:l,tuiaId:i,oId:i,landId:f,slotId:s,deviceId:p,appId:e,userId:r},this.singleExp({typeData:{type:7,url:"/log/inner"},json:this.data.log}),this.singleExp({typeData:{type:49,url:"/log/landLog"},json:this.data.log})},openApp:function(){var a=this;this.singleClk({typeData:{type:110,url:"/log/landLog"},json:t({},this.data.log,{location:5,sign_type:"expose"})});var n=this.data.appConfig;wx.navigateToMiniProgram?wx.navigateToMiniProgram({appId:n.appId,path:n.path,extraData:n.extraData,success:function(){a.singleClk({typeData:{type:110,url:"/log/landLog"},json:t({},a.data.log,{location:1,sign_type:"click"})})},fail:function(){a.singleClk({typeData:{type:110,url:"/log/landLog"},json:t({},a.data.log,{location:3,sign_type:"click"})})}}):wx.showModal({title:"提示",content:"当前微信版本过低，无法使用该功能，请升级到最新微信版本后重试。"})},singleExp:function(t){var a=t.json,n=t.typeData;if(console.log("singleExp",a,n),a.oId){var o=n.url,i=n.type;e(o,{type:i,json:JSON.stringify(a)})}},singleClk:function(a){var n=a.json,o=a.typeData;if(console.log("singleClk",n,o),n.oId){var i=o.url,l=o.type;e(i,{type:l,json:JSON.stringify(t({},n,{group:1}))})}}}); 
 			}); 	require("pages/landpage/index.js");
 		global.__wxRoute = '__plugin__/wx4645f4f355c0521a/pages/index/index';global.__wxRouteBegin = true; 	global.__wxAppCurrentFile__ = 'plugin-private://wx4645f4f355c0521a/pages/index/index.js';	define("pages/index/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=Object.assign||function(t){for(var i=1;i<arguments.length;i++){var o=arguments[i];for(var a in o)Object.prototype.hasOwnProperty.call(o,a)&&(t[a]=o[a])}return t},i=require("../../util/statistics"),o=function(t){return t&&t.__esModule?t:{default:t}}(require("../tmpl/modal-qsk")),a=require("../../util/ajax"),n=require("./utils");Page({data:{log:{},md_exp:{},md_click:{},md_close:{},download:"",root:{children:[]},adInfo:{}},onLoad:function(t){var e=t.activityInfo,s=void 0===e?"{}":e,r=s=JSON.parse(s),d=r.orderId,l=r.isPreview,c=void 0!==l&&l;(0,i.initEnv)(s.env||"prod"),d||c?(0,a.getResult)(s,this.initPage):this.setData({root:o.default},function(){wx.setNavigationBarTitle({title:this.data.root.title}),this.initAnimation(this.data.root.children[0]),n.initNodes()})},initPage:function(o,a,e,s,r){if(o&&!a){var d=o.lottery,l=d.st_info_dpm_exposure,c=d.st_info_dpm_btn_get,p=d.st_info_dpm_btn_close,g=d.iosDownloadUrl;this.setData({md_exp:l,md_click:c,md_close:p,download:g,root:JSON.parse(decodeURI(o.wxMiniProgramPageNode))},function(){(0,i.activitySingleExp)(t({isMiniprogram:1},JSON.parse(this.data.md_exp))),wx.setNavigationBarTitle({title:this.data.root.title}),this.initAnimation(this.data.root.children[0]),n.initNodes()});var u=this.getoId(l),h=n.getUrlQuery(g),_=h.appId,m=h.url,f=h.consumerId,y=n.getUrlQuery(unescape(m)).id;this.data.log={version:"wx-miniProgram-plugin-2.0.3",consumerId:f,url:unescape(m),appId:_,tuiaId:u,oId:u,landId:y,slotId:s,deviceId:r,program_id:"2317998831817457907"},this.initAdInfo(u)}else a&&this.setData({root:JSON.parse(decodeURI(o.wxMiniProgramPageNode))},function(){wx.setNavigationBarTitle({title:this.data.root.title}),this.initAnimation(this.data.root.children[0]),n.initNodes()})},initAdInfo:function(t){this.setData({adInfo:{a_oId:t}})},getoId:function(t){return JSON.parse(t).orderId},_onStartAimation:function(t){var i=t.target.dataset.targetId;this.startAnimationById(i)},startAnimationById:function(t){var i=n.findNodeById(this.data.root,t);this.startAnimation(i)},startAnimation:function(t){var i=this,o=t.props._animation;o._isPending||(o._loop=o.loop,o._isPending=!0,o.delay?setTimeout(function(){i.doAnimationLoop(o)},o.delay):this.doAnimationLoop(o))},initAnimation:function(t){var i=t.props._animation;i&&i.isAutoPlay&&this.startAnimation(t);for(var o=0;o<t.children.length;o++){var a=t.children[o];this.initAnimation(a)}},doAnimationLoop:function(t){var i=this;this.animate(t.selector,t.keyframes,t.duration,function(){t._loop?(t._loop-=1,i.doAnimationLoop(t)):(t._isPending=!1,t.onAnimationEnd&&i[t.onAnimationEnd](t.target))})},_navigatorJumpSuccess:function(){var o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:1;(0,i.landpageSingleExp)({typeData:{type:110,url:"/log/landLog"},json:t({},this.data.log,{location:7,sourceType:2!==o?1:2,sign_type:"expose"})}),this._backPage()},_navigatorJumpFail:function(){var o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:1;(0,i.landpageSingleExp)({typeData:{type:110,url:"/log/landLog"},json:t({},this.data.log,{location:8,sourceType:2!==o?1:2,sign_type:"expose"})})},couponClick:function(){(0,i.landpageSingleExp)({typeData:{type:110,url:"/log/landLog"},json:t({},this.data.log,{location:9,sign_type:"expose"})}),(0,i.activitySingleClk)(t({isMiniprogram:1},JSON.parse(this.data.md_click))),(0,i.activityRedirect)(this.data.download+"&isMiniprogram=1")},_backPage:function(){wx.navigateBack()},_changeNodeDisplay:function(t){var i=t.target.dataset,o=i.showTargetId,a=i.hideTargetId,e=n.findNodeById(this.data.root,a),s=n.findNodeById(this.data.root,o);e.props.class+=" hide",s.props.class=s.props.class.replace("hide","show"),this.setData({root:this.data.root})},_closeModalIntercept:function(o){(0,i.landpageSingleClk)({typeData:{type:110,url:"/log/landLog"},json:t({},this.data.log,{location:4,sign_type:"click"})}),(0,i.landpageSingleExp)({typeData:{type:110,url:"/log/landLog"},json:t({},this.data.log,{location:5,sign_type:"expose"})}),this._changeNodeDisplay(o)},_interceptClick:function(){this.couponClick(),(0,i.landpageSingleClk)({typeData:{type:110,url:"/log/landLog"},json:t({},this.data.log,{location:6,sign_type:"click"})})},_interceptBindsuccess:function(){this._navigatorJumpSuccess(2)},_interceptBindfail:function(){this._navigatorJumpFail(2)}}); 
 			}); 
	require("pages/index/index.js");
 	
				global.publishDomainComponents({
			"plugin://wx4645f4f355c0521a/landpage":"plugin-private://wx4645f4f355c0521a/pages/index/index","plugin://wx4645f4f355c0521a/index":"plugin-private://wx4645f4f355c0521a/pages/index/index"
	})
				module.exports = function() {
		return require('index.js')
	}
			});
	requirePlugin("plugin://wx4645f4f355c0521a");
/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8 || [];
function gz$gwx8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_1)return __WXML_GLOBAL__.ops_cached.$gwx8_1
__WXML_GLOBAL__.ops_cached.$gwx8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon-item'])
Z([a,[3,'coupon-item scroll-view-stats flex'],[[2,'?:'],[[7],[3,'showUseful']],[1,''],[1,' coupon-item-disabled']]])
Z([[7],[3,'bid']])
Z([[9],[[9],[[9],[[9],[[9],[[8],'movie_id',[[7],[3,'movieId']]],[[8],'cinemaid',[[7],[3,'cinemaId']]]],[[8],'status',[[7],[3,'showUseful']]]],[[8],'type',[[7],[3,'type']]]],[[8],'index',[[7],[3,'couponIndex']]]],[[8],'custom',[[9],[[8],'couponId',[[7],[3,'code']]],[[8],'amount',[[7],[3,'value']]]]]])
Z([3,'bindCouponTap'])
Z([3,'item-price'])
Z([[7],[3,'code']])
Z([[7],[3,'couponIndex']])
Z([[7],[3,'selected']])
Z([[7],[3,'business']])
Z([[7],[3,'value']])
Z([[2,'==='],[[7],[3,'tag']],[1,1]])
Z([3,'right'])
Z(z[4])
Z([3,'flex-col-3 flex-column'])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z([3,'item-name'])
Z([[2,'==='],[[7],[3,'labelDisplayType']],[1,1]])
Z([[2,'!'],[[2,'!'],[[7],[3,'labelType']]]])
Z([[7],[3,'stamp']])
Z([[7],[3,'showRules']])
Z(z[24])
Z([[7],[3,'rules']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'displayType']],[1,2]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_1);return __WXML_GLOBAL__.ops_cached.$gwx8_1
}
function gz$gwx8_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_2)return __WXML_GLOBAL__.ops_cached.$gwx8_2
__WXML_GLOBAL__.ops_cached.$gwx8_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'e-ticket'])
Z([[7],[3,'isETicketShow']])
Z([3,'e-ticket-card'])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,7]],[[2,'==='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,8]]],[[2,'==='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,10]]])
Z([3,'e-ticket-qrcode'])
Z([[2,'>'],[[7],[3,'eTicketNum']],[1,1]])
Z(z[5])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx8_2);return __WXML_GLOBAL__.ops_cached.$gwx8_2
}
function gz$gwx8_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_3)return __WXML_GLOBAL__.ops_cached.$gwx8_3
__WXML_GLOBAL__.ops_cached.$gwx8_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'order-notify'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_3);return __WXML_GLOBAL__.ops_cached.$gwx8_3
}
function gz$gwx8_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_4)return __WXML_GLOBAL__.ops_cached.$gwx8_4
__WXML_GLOBAL__.ops_cached.$gwx8_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'price-detail'])
Z([[2,'&&'],[[7],[3,'movie']],[[6],[[7],[3,'movie']],[3,'length']]])
Z([3,'content-wrapper'])
Z([[7],[3,'movie']])
Z([[6],[[7],[3,'item']],[3,'greyDesc']])
Z([3,'subitem'])
Z([[6],[[7],[3,'item']],[3,'subs']])
Z([[6],[[7],[3,'subitem']],[3,'greyDesc']])
Z([[6],[[7],[3,'couponPackage']],[3,'select']])
Z([[6],[[7],[3,'couponPackage']],[3,'balanceCardPriceDesc']])
Z([[2,'&&'],[[6],[[7],[3,'discount']],[3,'supportUnionPay']],[[6],[[7],[3,'discount']],[3,'select']]])
Z([[6],[[7],[3,'discount']],[3,'balanceCardPriceDesc']])
Z([[6],[[7],[3,'snack']],[3,'length']])
Z([[2,'&&'],[[7],[3,'unLockPriceBalanceCard']],[[2,'!=='],[[6],[[7],[3,'unLockPriceBalanceCard']],[3,'balanceCardPreMoney']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_4);return __WXML_GLOBAL__.ops_cached.$gwx8_4
}
function gz$gwx8_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_5)return __WXML_GLOBAL__.ops_cached.$gwx8_5
__WXML_GLOBAL__.ops_cached.$gwx8_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'price-detail'])
Z([[2,'&&'],[[7],[3,'movie']],[[6],[[7],[3,'movie']],[3,'length']]])
Z([3,'modal-content'])
Z([3,'true'])
Z([[7],[3,'movie']])
Z([[6],[[7],[3,'item']],[3,'greyDesc']])
Z([3,'subitem'])
Z([[6],[[7],[3,'item']],[3,'subs']])
Z([[6],[[7],[3,'subitem']],[3,'greyDesc']])
Z([[6],[[7],[3,'couponPackage']],[3,'select']])
Z([[2,'&&'],[[6],[[7],[3,'discount']],[3,'supportUnionPay']],[[6],[[7],[3,'discount']],[3,'select']]])
Z([[6],[[7],[3,'snack']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_5);return __WXML_GLOBAL__.ops_cached.$gwx8_5
}
function gz$gwx8_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_6)return __WXML_GLOBAL__.ops_cached.$gwx8_6
__WXML_GLOBAL__.ops_cached.$gwx8_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'refund-migrate-modal'])
Z([3,'modal-content-container'])
Z([[7],[3,'refund']])
Z([3,'onTapLink'])
Z([3,'title'])
Z([[2,'?:'],[[2,'&&'],[[6],[[7],[3,'refund']],[3,'showLinkAndTable']],[[6],[[7],[3,'refund']],[3,'refundUrl']]],[[6],[[7],[3,'refund']],[3,'refundUrl']],[1,'']])
Z([[2,'&&'],[[6],[[7],[3,'refund']],[3,'showLinkAndTable']],[[6],[[7],[3,'refund']],[3,'refundUrl']]])
Z([[2,'==='],[[6],[[7],[3,'refund']],[3,'refundSupportStatus']],[1,2]])
Z([[6],[[7],[3,'refund']],[3,'refundedCount']])
Z([[7],[3,'migrate']])
Z(z[3])
Z(z[4])
Z([[2,'?:'],[[2,'&&'],[[6],[[7],[3,'migrate']],[3,'showLinkAndTable']],[[6],[[7],[3,'migrate']],[3,'migrateUrl']]],[[6],[[7],[3,'migrate']],[3,'migrateUrl']],[1,'']])
Z([[2,'&&'],[[6],[[7],[3,'migrate']],[3,'showLinkAndTable']],[[6],[[7],[3,'migrate']],[3,'migrateUrl']]])
Z([[2,'==='],[[6],[[7],[3,'migrate']],[3,'migrateSupportStatus']],[1,2]])
Z([[6],[[7],[3,'migrate']],[3,'migratedCount']])
Z([[7],[3,'others']])
Z([3,'others'])
Z([[2,'&&'],[[7],[3,'memberExtraHintTextList']],[[2,'>'],[[6],[[7],[3,'memberExtraHintTextList']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[7],[3,'refundMigrateNotes']],[[2,'>'],[[6],[[7],[3,'refundMigrateNotes']],[3,'length']],[1,1]]])
Z([[6],[[7],[3,'others']],[3,'dealRefundMigrateNote']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_6);return __WXML_GLOBAL__.ops_cached.$gwx8_6
}
function gz$gwx8_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_7)return __WXML_GLOBAL__.ops_cached.$gwx8_7
__WXML_GLOBAL__.ops_cached.$gwx8_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sales-reminder'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_7);return __WXML_GLOBAL__.ops_cached.$gwx8_7
}
function gz$gwx8_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_8)return __WXML_GLOBAL__.ops_cached.$gwx8_8
__WXML_GLOBAL__.ops_cached.$gwx8_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'seats-detail'])
Z([3,'seats'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'regionName']],[[7],[3,'show']]],[[6],[[7],[3,'show']],[3,'displayRegionName']]])
Z([3,'seat'])
Z([[7],[3,'seats']])
Z([3,'key'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'seat']],[3,'sectionName']],[[7],[3,'show']]],[[6],[[7],[3,'show']],[3,'displaySectionName']]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_8);return __WXML_GLOBAL__.ops_cached.$gwx8_8
}
function gz$gwx8_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_9)return __WXML_GLOBAL__.ops_cached.$gwx8_9
__WXML_GLOBAL__.ops_cached.$gwx8_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'seats'])
Z([3,'seat'])
Z([[7],[3,'seats']])
Z([3,'key'])
Z([[6],[[7],[3,'seat']],[3,'sectionName']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_9);return __WXML_GLOBAL__.ops_cached.$gwx8_9
}
function gz$gwx8_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_10)return __WXML_GLOBAL__.ops_cached.$gwx8_10
__WXML_GLOBAL__.ops_cached.$gwx8_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'snack-list-item'])
Z([3,'panel snack-panel snack-box scroll-view-stats'])
Z([[9],[[9],[[9],[[8],'index',[[7],[3,'index']]],[[8],'type',[[6],[[7],[3,'snackTypeEnum']],[[7],[3,'category']]]]],[[8],'deal_id',[[6],[[7],[3,'item']],[3,'dealId']]]],[[8],'custom',[[8],'position',[[6],[[7],[3,'lxCustomPositionMap']],[[6],[[7],[3,'item']],[3,'dealId']]]]]])
Z([3,'b_movie_exl3ln2n_mv'])
Z([3,'flex flex-row'])
Z([[6],[[7],[3,'item']],[3,'leftCornerNewTagUrl']])
Z([3,'snack-price-container'])
Z([[2,'||'],[[2,'<'],[[6],[[7],[3,'item']],[3,'price']],[[6],[[7],[3,'item']],[3,'value']]],[[6],[[7],[3,'item']],[3,'priceChange']]])
Z([[7],[3,'canBuyWithGoods']])
Z([3,'collectFormId'])
Z([3,'box'])
Z([[2,'!'],[[2,'&&'],[[6],[[7],[3,'selectedMap']],[[6],[[7],[3,'item']],[3,'dealId']]],[[6],[[6],[[7],[3,'selectedMap']],[[6],[[7],[3,'item']],[3,'dealId']]],[3,'quantity']]]])
Z(z[11])
Z(z[8])
Z([[2,'!'],[[7],[3,'canBuyWithGoods']]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'selectedMap']],[[6],[[7],[3,'item']],[3,'dealId']]],[[2,'>'],[[6],[[6],[[7],[3,'selectedMap']],[[6],[[7],[3,'item']],[3,'dealId']]],[3,'quantity']],[1,0]]],[[6],[[7],[3,'upgradeListMap']],[[6],[[7],[3,'item']],[3,'dealId']]]])
Z([3,'menuItem'])
Z([[6],[[6],[[7],[3,'upgradeListMap']],[[6],[[7],[3,'item']],[3,'dealId']]],[3,'list']])
Z([3,'index'])
Z([[6],[[6],[[6],[[7],[3,'upgradeListMap']],[[6],[[7],[3,'item']],[3,'dealId']]],[3,'list']],[3,'length']])
Z([3,'upgradeChoice'])
Z([[6],[[7],[3,'menuItem']],[3,'upgradeInfo']])
Z([3,'id'])
Z([3,'onChooseDealItem'])
Z([a,[3,'pack-upgrade-tag '],[[2,'?:'],[[6],[[7],[3,'upgradeChoice']],[3,'selected']],[1,'pack-upgrade-tag-chosen'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'dealId']])
Z([[6],[[7],[3,'menuItem']],[3,'itemId']])
Z([[6],[[7],[3,'upgradeChoice']],[3,'id']])
Z([[6],[[7],[3,'upgradeChoice']],[3,'raisePrice']])
Z([[6],[[7],[3,'upgradeChoice']],[3,'tag']])
Z([3,'snack-list'])
Z([[2,'>'],[[6],[[7],[3,'divideDealList']],[3,'length']],[1,0]])
Z([3,'snack-block block-item scroll-view-stats'])
Z([3,'b_movie_i1vcaarp_mv'])
Z([3,'snack-block'])
Z([[2,'||'],[[2,'!'],[[7],[3,'hideDealTitle']]],[[2,'!'],[[7],[3,'discountCardUnionPay']]]])
Z([a,[3,'panel snack-panel snack-head '],[[2,'?:'],[[2,'=='],[[6],[[6],[[7],[3,'divideDealList']],[1,0]],[3,'titleId']],[1,0]],[1,'snack-panel-top'],[1,'']]])
Z([[7],[3,'supportFastMeal']])
Z([[7],[3,'activity']])
Z([a,[3,'activity-container '],[[2,'?:'],[[7],[3,'supportFastMeal']],[1,'beheadFaseMeal'],[1,'']]])
Z([[6],[[7],[3,'dealUnionPromotion']],[3,'specifyDealPrefDesc']])
Z([3,'onGotoUrl'])
Z([3,'snack-package'])
Z([[2,'?:'],[[6],[[7],[3,'dealUnionPromotion']],[3,'specifyDealPrefDesc']],[1,''],[[6],[[7],[3,'activity']],[3,'jumpUrl']]])
Z([[2,'>'],[[7],[3,'totalCount']],[1,2]])
Z([[6],[[7],[3,'activity']],[3,'defaultValue']])
Z(z[44])
Z(z[41])
Z(z[42])
Z(z[43])
Z(z[44])
Z([[2,'&&'],[[6],[[7],[3,'activity']],[3,'couponInfoList']],[[6],[[6],[[7],[3,'activity']],[3,'couponInfoList']],[3,'length']]])
Z([[9],[[8],'dealCouponBriefList',[[6],[[7],[3,'activity']],[3,'couponInfoList']]],[[8],'cid',[1,'pages/order/buy']]])
Z([3,'deal-coupon-brief'])
Z([3,'outIndex'])
Z([3,'dealTypeItem'])
Z([[7],[3,'snackListOutSide']])
Z(z[54])
Z([[6],[[7],[3,'snackListOutSide']],[3,'length']])
Z(z[18])
Z([[4],[[5],[[7],[3,'dealTypeItem']]]])
Z(z[18])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'item',[[9],[[10],[[7],[3,'item']]],[[8],'title',[[2,'+'],[[2,'+'],[[6],[[6],[[7],[3,'dealTypeItem']],[3,'otherDealInfo']],[3,'title']],[1,' I ']],[[6],[[7],[3,'item']],[3,'title']]]]]],[[8],'index',[[7],[3,'outIndex']]]],[[8],'cinemaId',[[7],[3,'cinemaId']]]],[[8],'selectedMap',[[2,'?:'],[[7],[3,'openAllSnackListModal']],[[7],[3,'selectedMapOnOpenModal']],[[7],[3,'selectedMap']]]]],[[8],'upgradeListMap',[[2,'?:'],[[7],[3,'openAllSnackListModal']],[[7],[3,'upgradeListMapOnOpenModal']],[[7],[3,'upgradeListMap']]]]],[[8],'upgradeChoice',[[7],[3,'upgradeChoice']]]],[[8],'specialTop',[1,true]]],[[8],'category',[[6],[[6],[[7],[3,'dealTypeItem']],[3,'otherDealInfo']],[3,'titleId']]]],[[8],'discountCardUnionPay',[[7],[3,'discountCardUnionPay']]]],[[8],'hideDealTitle',[[7],[3,'hideDealTitle']]]],[[10],[[7],[3,'dealUnionPromotion']]]],[[8],'position',[1,'page']]],[[8],'snackTypeEnum',[[7],[3,'snackTypeEnum']]]],[[8],'lxCustomPositionMap',[[7],[3,'lxCustomPositionMap']]]])
Z(z[0])
Z([[7],[3,'fastMealModalShown']])
Z([[7],[3,'openAllSnackListModal']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'showAllSnackListModal',[[7],[3,'openAllSnackListModal']]],[[8],'divideDealList',[[7],[3,'divideDealList']]]],[[8],'cinemaId',[[7],[3,'cinemaId']]]],[[8],'selectedMap',[[7],[3,'selectedMap']]]],[[8],'upgradeListMap',[[7],[3,'upgradeListMap']]]],[[8],'upgradeChoice',[[7],[3,'upgradeChoice']]]],[[8],'specialTop',[1,true]]],[[8],'discountCardUnionPay',[[7],[3,'discountCardUnionPay']]]],[[8],'hideDealTitle',[[7],[3,'hideDealTitle']]]],[[8],'dealUnionPromotion',[[7],[3,'dealUnionPromotion']]]],[[8],'snackTypeEnum',[[7],[3,'snackTypeEnum']]]],[[8],'lxCustomPositionMap',[[7],[3,'lxCustomPositionMap']]]],[[8],'modalHeight',[[7],[3,'modalHeight']]]])
Z([3,'snack-list-modal'])
Z(z[67])
Z([[7],[3,'showAllSnackListModal']])
Z([3,'doNothing'])
Z(z[67])
Z([a,[3,'height:'],[[7],[3,'modalHeight']]])
Z(z[55])
Z([[7],[3,'divideDealList']])
Z(z[18])
Z([[6],[[6],[[7],[3,'dealTypeItem']],[3,'dealList']],[3,'length']])
Z(z[18])
Z([[6],[[7],[3,'dealTypeItem']],[3,'dealList']])
Z(z[18])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'item',[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'cinemaId',[[7],[3,'cinemaId']]]],[[8],'selectedMap',[[7],[3,'selectedMap']]]],[[8],'upgradeListMap',[[7],[3,'upgradeListMap']]]],[[8],'upgradeChoice',[[7],[3,'upgradeChoice']]]],[[8],'specialTop',[1,true]]],[[8],'category',[[6],[[7],[3,'dealTypeItem']],[3,'titleId']]]],[[8],'discountCardUnionPay',[[7],[3,'discountCardUnionPay']]]],[[8],'hideDealTitle',[[7],[3,'hideDealTitle']]]],[[10],[[7],[3,'dealUnionPromotion']]]],[[8],'position',[1,'dialog']]],[[8],'snackTypeEnum',[[7],[3,'snackTypeEnum']]]],[[8],'lxCustomPositionMap',[[7],[3,'lxCustomPositionMap']]]])
Z(z[0])
Z([[7],[3,'showSlideVerify']])
Z([3,'sliderVerifyEvent'])
Z([3,'slider'])
Z([3,'滑块验证'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_10);return __WXML_GLOBAL__.ops_cached.$gwx8_10
}
function gz$gwx8_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_11)return __WXML_GLOBAL__.ops_cached.$gwx8_11
__WXML_GLOBAL__.ops_cached.$gwx8_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'snack-list-item'])
Z([3,'panel snack-panel snack-box'])
Z([3,'flex flex-row'])
Z([3,'snack-price-container'])
Z([[2,'||'],[[2,'!='],[[6],[[7],[3,'item']],[3,'price']],[[6],[[7],[3,'item']],[3,'value']]],[[6],[[7],[3,'item']],[3,'priceChange']]])
Z([[7],[3,'canBuyWithGoods']])
Z([3,'collectFormId'])
Z([3,'box'])
Z([[2,'!'],[[2,'&&'],[[6],[[7],[3,'selectedMap']],[[6],[[7],[3,'item']],[3,'dealId']]],[[6],[[6],[[7],[3,'selectedMap']],[[6],[[7],[3,'item']],[3,'dealId']]],[3,'quantity']]]])
Z(z[8])
Z(z[5])
Z([[2,'!'],[[7],[3,'canBuyWithGoods']]])
Z([[6],[[7],[3,'item']],[3,'rightCornerTagUrl']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'selectedMap']],[[6],[[7],[3,'item']],[3,'dealId']]],[[2,'>'],[[6],[[6],[[7],[3,'selectedMap']],[[6],[[7],[3,'item']],[3,'dealId']]],[3,'quantity']],[1,0]]],[[6],[[7],[3,'upgradeListMap']],[[6],[[7],[3,'item']],[3,'dealId']]]])
Z([3,'menuItem'])
Z([[6],[[6],[[7],[3,'upgradeListMap']],[[6],[[7],[3,'item']],[3,'dealId']]],[3,'list']])
Z([[6],[[6],[[6],[[7],[3,'upgradeListMap']],[[6],[[7],[3,'item']],[3,'dealId']]],[3,'list']],[3,'length']])
Z([3,'upgradeChoice'])
Z([[6],[[7],[3,'menuItem']],[3,'upgradeInfo']])
Z([3,'onChooseDealItem'])
Z([a,[3,'pack-upgrade-tag '],[[2,'?:'],[[6],[[7],[3,'upgradeChoice']],[3,'selected']],[1,'pack-upgrade-tag-chosen'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'dealId']])
Z([[6],[[7],[3,'menuItem']],[3,'itemId']])
Z([[6],[[7],[3,'upgradeChoice']],[3,'id']])
Z([[6],[[7],[3,'upgradeChoice']],[3,'raisePrice']])
Z([[6],[[7],[3,'upgradeChoice']],[3,'tag']])
Z([3,'snack-list'])
Z([[2,'>'],[[6],[[7],[3,'divideDealList']],[3,'length']],[1,0]])
Z([3,'panel snack-block'])
Z([3,'snack-block'])
Z([[2,'||'],[[2,'!'],[[7],[3,'hideDealTitle']]],[[2,'!'],[[7],[3,'discountCardUnionPay']]]])
Z([a,[3,'panel snack-panel snack-head '],[[2,'?:'],[[2,'=='],[[6],[[6],[[7],[3,'divideDealList']],[1,0]],[3,'titleId']],[1,0]],[1,'snack-panel-top'],[1,'']]])
Z([[7],[3,'supportFastMeal']])
Z([[7],[3,'activity']])
Z([a,[3,'activity-container '],[[2,'?:'],[[7],[3,'supportFastMeal']],[1,'beheadFaseMeal'],[1,'']]])
Z([[6],[[7],[3,'dealUnionPromotion']],[3,'specifyDealPrefDesc']])
Z([3,'onGotoUrl'])
Z([3,'snack-package'])
Z([[2,'?:'],[[6],[[7],[3,'dealUnionPromotion']],[3,'specifyDealPrefDesc']],[1,''],[[6],[[7],[3,'activity']],[3,'jumpUrl']]])
Z([[2,'&&'],[[6],[[7],[3,'activity']],[3,'jumpUrl']],[[2,'!'],[[6],[[7],[3,'dealUnionPromotion']],[3,'specifyDealPrefDesc']]]])
Z([[6],[[7],[3,'activity']],[3,'defaultValue']])
Z(z[36])
Z(z[37])
Z(z[38])
Z([3,'snack-activity'])
Z([[6],[[7],[3,'activity']],[3,'tag']])
Z(z[39])
Z([[2,'&&'],[[6],[[7],[3,'activity']],[3,'couponInfoList']],[[6],[[6],[[7],[3,'activity']],[3,'couponInfoList']],[3,'length']]])
Z([[9],[[8],'dealCouponBriefList',[[6],[[7],[3,'activity']],[3,'couponInfoList']]],[[8],'cid',[1,'pages/order/buy']]])
Z([3,'deal-coupon-brief'])
Z([3,'snack-body'])
Z([3,'snack-list-container'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'activity']],[3,'couponInfoList']],[[6],[[6],[[7],[3,'activity']],[3,'couponInfoList']],[3,'length']]],[[2,'!'],[[7],[3,'hasRecommend']]]])
Z([3,'dealTypeItem'])
Z([[7],[3,'divideDealList']])
Z([[2,'=='],[[6],[[7],[3,'dealTypeItem']],[3,'titleId']],[1,0]])
Z([[6],[[6],[[7],[3,'dealTypeItem']],[3,'dealList']],[3,'length']])
Z([3,'index'])
Z([[6],[[7],[3,'dealTypeItem']],[3,'dealList']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'item',[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'cinemaId',[[7],[3,'cinemaId']]]],[[8],'selectedMap',[[7],[3,'selectedMap']]]],[[8],'upgradeListMap',[[7],[3,'upgradeListMap']]]],[[8],'upgradeChoice',[[7],[3,'upgradeChoice']]]],[[8],'specialTop',[1,true]]],[[8],'category',[[6],[[7],[3,'dealTypeItem']],[3,'title']]]],[[8],'discountCardUnionPay',[[7],[3,'discountCardUnionPay']]]],[[8],'hideDealTitle',[[7],[3,'hideDealTitle']]]],[[10],[[7],[3,'dealUnionPromotion']]]])
Z(z[0])
Z(z[56])
Z(z[57])
Z(z[58])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'item',[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'cinemaId',[[7],[3,'cinemaId']]]],[[8],'selectedMap',[[7],[3,'selectedMap']]]],[[8],'upgradeListMap',[[7],[3,'upgradeListMap']]]],[[8],'upgradeChoice',[[7],[3,'upgradeChoice']]]],[[8],'category',[[6],[[7],[3,'dealTypeItem']],[3,'title']]]],[[8],'discountCardUnionPay',[[7],[3,'discountCardUnionPay']]]],[[8],'hideDealTitle',[[7],[3,'hideDealTitle']]]],[[10],[[7],[3,'dealUnionPromotion']]]])
Z(z[0])
Z([[2,'!'],[[7],[3,'showAllSnackList']]])
Z([[7],[3,'priceCells']])
Z([3,'display'])
Z([[6],[[7],[3,'dealUnionPromotion']],[3,'canBuyWithGoods']])
Z([[7],[3,'fastMealModalShown']])
Z([[7],[3,'showSlideVerify']])
Z([3,'sliderVerifyEvent'])
Z([3,'slider'])
Z([3,'滑块验证'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_11);return __WXML_GLOBAL__.ops_cached.$gwx8_11
}
function gz$gwx8_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_12)return __WXML_GLOBAL__.ops_cached.$gwx8_12
__WXML_GLOBAL__.ops_cached.$gwx8_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'deal-coupon-brief'])
Z([3,'showDealCouponModal'])
Z([a,z[0],[[2,'?:'],[[2,'==='],[[7],[3,'cid']],[1,'pages/order/buy']],[1,' border-top-none'],[1,'']]])
Z(z[0])
Z([[7],[3,'dealCouponBriefList']])
Z([3,'index'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[8],'drawn',[[6],[[7],[3,'item']],[3,'status']]],[[8],'price',[[6],[[7],[3,'item']],[3,'value']]]],[[8],'rule',[[6],[[7],[3,'item']],[3,'useRule']]]],[[8],'couponType',[[6],[[7],[3,'item']],[3,'couponType']]]],[[8],'couponId',[[6],[[7],[3,'item']],[3,'couponId']]]],[[8],'index',[[7],[3,'index']]]],[[8],'showDealCouponModal',[[7],[3,'showDealCouponModal']]]])
Z([3,'tiny-coupon'])
Z(z[7])
Z(z[1])
Z([3,'tiny-coupon-wrap scroll-view-stats'])
Z([3,'b_movie_7jjt7o2a_mc'])
Z([[9],[[9],[[9],[[8],'coupon_id',[1,'undefined']],[[8],'status',[[2,'?:'],[[7],[3,'drawn']],[1,'got'],[1,'get']]]],[[8],'custom',[[8],'click_type',[[2,'?:'],[[7],[3,'drawn']],[1,'got'],[1,'get']]]]],[[8],'index',[[7],[3,'index']]]])
Z([3,'b_movie_7jjt7o2a_mv'])
Z(z[12])
Z([[2,'||'],[[2,'==='],[[7],[3,'couponType']],[1,1]],[[2,'==='],[[7],[3,'couponType']],[1,2]]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_12);return __WXML_GLOBAL__.ops_cached.$gwx8_12
}
__WXML_GLOBAL__.ops_set.$gwx8=z;
__WXML_GLOBAL__.ops_init.$gwx8=true;
var nv_require=function(){var nnm={"p_./pages/order/buy.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/order/buy.wxml']={};
f_['./pages/order/buy.wxml']['buy'] =f_['./pages/order/buy.wxs'] || nv_require("p_./pages/order/buy.wxs");
f_['./pages/order/buy.wxml']['buy']();

f_['./pages/order/buy.wxs'] = nv_require("p_./pages/order/buy.wxs");
function np_0(){var nv_module={nv_exports:{}};function nv_setTimeout(nv_func){var nv_timeout;function nv_exect(nv_event,nv_ownerInstance){nv_ownerInstance.nv_requestAnimationFrame((function (){var nv_current = Date.nv_now();if (nv_current < nv_timeout){nv_exect(nv_event,nv_ownerInstance)} else {nv_func(nv_event,nv_ownerInstance);nv_timeout = undefined}}))};return((function (nv_event,nv_ownerInstance){if (!nv_timeout){nv_exect(nv_event,nv_ownerInstance)};nv_timeout = Date.nv_now()}))};function nv_tabChange(nv_event,nv_ownerInstance){var nv_customTab = nv_ownerInstance.nv_selectComponent('.customTab');var nv_text = nv_ownerInstance.nv_selectComponent('.customTab-text');var nv_imgWhite = nv_ownerInstance.nv_selectComponent('.customTab-img-white');var nv_imgBlack = nv_ownerInstance.nv_selectComponent('.customTab-img-black');var nv_remindeBar = nv_ownerInstance.nv_selectComponent('.sales-reminder-bar');var nv_scrollTop = nv_event.nv_detail.nv_scrollTop;if (nv_remindeBar && nv_scrollTop > 20){nv_remindeBar.nv_setStyle(({'nv_display':'none',}))};if (!nv_customTab || !nv_text || !nv_imgBlack || !nv_imgWhite){return};if (nv_scrollTop > 90 && nv_customTab.nv_hasClass('customTabGradient')){nv_customTab.nv_removeClass('customTabGradient');nv_customTab.nv_addClass('customTabBlack');nv_imgWhite.nv_setStyle(({'nv_display':'none',}));nv_imgBlack.nv_setStyle(({'nv_display':'block',}));nv_text.nv_setStyle(({'nv_opacity':1,'nv_color':'#000',}))} else if (nv_scrollTop <= 90 && nv_customTab.nv_hasClass('customTabBlack')){nv_customTab.nv_removeClass('customTabBlack');nv_customTab.nv_addClass('customTabGradient');nv_imgWhite.nv_setStyle(({'nv_display':'block',}));nv_imgBlack.nv_setStyle(({'nv_display':'none',}));nv_text.nv_setStyle(({'nv_opacity':1,'nv_color':'#000',}))}};function nv_scrollToBottom(nv_event,nv_ownerInstance){var nv_customTab = nv_ownerInstance.nv_selectComponent('.customTab');var nv_text = nv_ownerInstance.nv_selectComponent('.customTab-text');var nv_scrollTop = nv_event.nv_detail.nv_scrollTop;if (!nv_customTab || !nv_text){return};if (nv_scrollTop > 90 && nv_customTab.nv_hasClass('customTabGradient')){nv_customTab.nv_removeClass('customTabGradient');nv_customTab.nv_addClass('customTabBlack');nv_text.nv_setStyle(({'nv_opacity':1,'nv_color':'#000',}))}};function nv_hasCellTemplate(nv_name){return(['discountCard','maoyanActivityAndCoupon','merchantCoupon','migrate','guidePointCard','pointCard','dealUnionPromotion','svip','balanceCard'].nv_indexOf(nv_name) > -1)};function nv_transformFenToYuan(nv_num){if (!nv_num){return(0)};return((nv_num / 100))};nv_module.nv_exports.nv_hasCellTemplate = nv_hasCellTemplate;nv_module.nv_exports.nv_tabChange = nv_setTimeout(nv_tabChange);nv_module.nv_exports.nv_scrollToBottom = nv_setTimeout(nv_scrollToBottom);nv_module.nv_exports.nv_transformFenToYuan = nv_transformFenToYuan;return nv_module.nv_exports;}

var x=['./pages/order/_coupon-item.wxml','./pages/order/_e-ticket.wxml','./pages/order/_order-notify.wxml','./pages/order/_price-detail-v2.wxml','./pages/order/_price-detail.wxml','./pages/order/_refund-migrate-modal.wxml','./pages/order/_sales-reminder.wxml','./pages/order/_seats-info-detail.wxml','./pages/order/_seats-info.wxml','./pages/order/_snack-list-v2.wxml','./tpl/deal-coupon-brief-v2.wxml','./pages/order/_snack-list.wxml','../../tpl/deal-coupon-brief.wxml','./pages/order/tpl/deal-coupon-brief-v2.wxml'];d_[x[0]]={}
d_[x[0]]["coupon-item"]=function(e,s,r,gg){
var z=gz$gwx8_1()
var b=x[0]+':coupon-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/_coupon-item.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oD=_mz(z,'view',['class',1,'data-view_bid',1,'data-view_lab',2],[],e,s,gg)
var fE=_mz(z,'view',['bindtap',4,'class',1,'data-code',2,'data-index',3,'data-selected',4,'data-type',5,'data-value',6],[],e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,11,e,s,gg)){cF.wxVkey=1
}
cF.wxXCkey=1
_(oD,fE)
var hG=_n('view')
_rz(z,hG,'class',12,e,s,gg)
var cI=_mz(z,'view',['bindtap',13,'class',1,'data-code',2,'data-index',3,'data-selected',4,'data-type',5,'data-value',6],[],e,s,gg)
var oJ=_n('view')
_rz(z,oJ,'class',20,e,s,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,21,e,s,gg)){lK.wxVkey=1
}
else{lK.wxVkey=2
var aL=_v()
_(lK,aL)
if(_oz(z,22,e,s,gg)){aL.wxVkey=1
}
aL.wxXCkey=1
}
lK.wxXCkey=1
_(cI,oJ)
_(hG,cI)
var oH=_v()
_(hG,oH)
if(_oz(z,23,e,s,gg)){oH.wxVkey=1
}
oH.wxXCkey=1
_(oD,hG)
_(r,oD)
var oB=_v()
_(r,oB)
if(_oz(z,24,e,s,gg)){oB.wxVkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,25,e,s,gg)){xC.wxVkey=1
var tM=_v()
_(xC,tM)
var eN=function(oP,bO,xQ,gg){
var fS=_v()
_(xQ,fS)
if(_oz(z,27,oP,bO,gg)){fS.wxVkey=1
}
fS.wxXCkey=1
return xQ
}
tM.wxXCkey=2
_2z(z,26,eN,e,s,gg,tM,'item','index','')
}
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx8_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["e-ticket"]=function(e,s,r,gg){
var z=gz$gwx8_2()
var b=x[1]+':e-ticket'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/_e-ticket.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var oD=_n('view')
_rz(z,oD,'class',2,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,3,e,s,gg)){fE.wxVkey=1
}
var cF=_n('view')
_rz(z,cF,'class',4,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,5,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(cF,oH)
if(_oz(z,6,e,s,gg)){oH.wxVkey=1
}
hG.wxXCkey=1
oH.wxXCkey=1
_(oD,cF)
fE.wxXCkey=1
_(oB,oD)
}
var xC=_v()
_(r,xC)
if(_oz(z,7,e,s,gg)){xC.wxVkey=1
}
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx8_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
d_[x[2]]["order-notify"]=function(e,s,r,gg){
var z=gz$gwx8_3()
var b=x[2]+':order-notify'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/_order-notify.wxml"],"",1)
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
var m2=function(e,s,r,gg){
var z=gz$gwx8_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
d_[x[3]]["price-detail"]=function(e,s,r,gg){
var z=gz$gwx8_4()
var b=x[3]+':price-detail'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/_price-detail-v2.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
var oH=_v()
_(xC,oH)
var cI=function(lK,oJ,aL,gg){
var eN=_v()
_(aL,eN)
if(_oz(z,4,lK,oJ,gg)){eN.wxVkey=1
}
var bO=_v()
_(aL,bO)
var oP=function(oR,xQ,fS,gg){
var hU=_v()
_(fS,hU)
if(_oz(z,7,oR,xQ,gg)){hU.wxVkey=1
}
hU.wxXCkey=1
return fS
}
bO.wxXCkey=2
_2z(z,6,oP,lK,oJ,gg,bO,'subitem','index','')
eN.wxXCkey=1
return aL
}
oH.wxXCkey=2
_2z(z,3,cI,e,s,gg,oH,'item','index','')
var oD=_v()
_(xC,oD)
if(_oz(z,8,e,s,gg)){oD.wxVkey=1
var oV=_v()
_(oD,oV)
if(_oz(z,9,e,s,gg)){oV.wxVkey=1
}
oV.wxXCkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,10,e,s,gg)){fE.wxVkey=1
var cW=_v()
_(fE,cW)
if(_oz(z,11,e,s,gg)){cW.wxVkey=1
}
cW.wxXCkey=1
}
var cF=_v()
_(xC,cF)
if(_oz(z,12,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(xC,hG)
if(_oz(z,13,e,s,gg)){hG.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m3=function(e,s,r,gg){
var z=gz$gwx8_4()
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
d_[x[4]]["price-detail"]=function(e,s,r,gg){
var z=gz$gwx8_5()
var b=x[4]+':price-detail'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/_price-detail.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'scroll-view',['class',2,'scrollY',1],[],e,s,gg)
var hG=_v()
_(xC,hG)
var oH=function(oJ,cI,lK,gg){
var tM=_v()
_(lK,tM)
if(_oz(z,5,oJ,cI,gg)){tM.wxVkey=1
}
var eN=_v()
_(lK,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
if(_oz(z,8,xQ,oP,gg)){cT.wxVkey=1
}
cT.wxXCkey=1
return oR
}
eN.wxXCkey=2
_2z(z,7,bO,oJ,cI,gg,eN,'subitem','index','')
tM.wxXCkey=1
return lK
}
hG.wxXCkey=2
_2z(z,4,oH,e,s,gg,hG,'item','index','')
var oD=_v()
_(xC,oD)
if(_oz(z,9,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,10,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(xC,cF)
if(_oz(z,11,e,s,gg)){cF.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,xC)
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
var z=gz$gwx8_5()
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
d_[x[5]]["refund-migrate-modal"]=function(e,s,r,gg){
var z=gz$gwx8_6()
var b=x[5]+':refund-migrate-modal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/_refund-migrate-modal.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
var cF=_mz(z,'view',['catchtap',3,'class',1,'data-href',2],[],e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,6,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(cF,oH)
if(_oz(z,7,e,s,gg)){oH.wxVkey=1
var cI=_v()
_(oH,cI)
if(_oz(z,8,e,s,gg)){cI.wxVkey=1
}
cI.wxXCkey=1
}
hG.wxXCkey=1
oH.wxXCkey=1
_(xC,cF)
}
var oD=_v()
_(oB,oD)
if(_oz(z,9,e,s,gg)){oD.wxVkey=1
var oJ=_mz(z,'view',['catchtap',10,'class',1,'data-href',2],[],e,s,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,13,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(oJ,aL)
if(_oz(z,14,e,s,gg)){aL.wxVkey=1
var tM=_v()
_(aL,tM)
if(_oz(z,15,e,s,gg)){tM.wxVkey=1
}
tM.wxXCkey=1
}
lK.wxXCkey=1
aL.wxXCkey=1
_(oD,oJ)
}
var fE=_v()
_(oB,fE)
if(_oz(z,16,e,s,gg)){fE.wxVkey=1
var eN=_n('view')
_rz(z,eN,'class',17,e,s,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,18,e,s,gg)){bO.wxVkey=1
}
var oP=_v()
_(eN,oP)
if(_oz(z,19,e,s,gg)){oP.wxVkey=1
}
var xQ=_v()
_(eN,xQ)
if(_oz(z,20,e,s,gg)){xQ.wxVkey=1
}
bO.wxXCkey=1
oP.wxXCkey=1
xQ.wxXCkey=1
_(fE,eN)
}
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m5=function(e,s,r,gg){
var z=gz$gwx8_6()
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
d_[x[6]]["sales-reminder"]=function(e,s,r,gg){
var z=gz$gwx8_7()
var b=x[6]+':sales-reminder'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/_sales-reminder.wxml"],"",1)
if(p_[b]){_wl(b,x[6]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m6=function(e,s,r,gg){
var z=gz$gwx8_7()
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
d_[x[7]]["seats-detail"]=function(e,s,r,gg){
var z=gz$gwx8_8()
var b=x[7]+':seats-detail'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/_seats-info-detail.wxml"],"",1)
if(p_[b]){_wl(b,x[7]);return}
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
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
if(_oz(z,6,hG,cF,gg)){oJ.wxVkey=1
}
oJ.wxXCkey=1
return oH
}
oD.wxXCkey=2
_2z(z,4,fE,e,s,gg,oD,'seat','index','key')
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m7=function(e,s,r,gg){
var z=gz$gwx8_8()
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
d_[x[8]]["seats"]=function(e,s,r,gg){
var z=gz$gwx8_9()
var b=x[8]+':seats'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/_seats-info.wxml"],"",1)
if(p_[b]){_wl(b,x[8]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
if(_oz(z,4,fE,oD,gg)){oH.wxVkey=1
}
oH.wxXCkey=1
return cF
}
oB.wxXCkey=2
_2z(z,2,xC,e,s,gg,oB,'seat','index','key')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m8=function(e,s,r,gg){
var z=gz$gwx8_9()
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
d_[x[9]]["snack-list-item"]=function(e,s,r,gg){
var z=gz$gwx8_10()
var b=x[9]+':snack-list-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/_snack-list-v2.wxml"],"",1)
if(p_[b]){_wl(b,x[9]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',1,'data-val_lab',1,'data-view_bid',2],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',4,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,5,e,s,gg)){fE.wxVkey=1
}
var cF=_n('view')
_rz(z,cF,'class',6,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,7,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(cF,oH)
if(_oz(z,8,e,s,gg)){oH.wxVkey=1
var oJ=_mz(z,'form',['reportSubmit',-1,'bindsubmit',9],[],e,s,gg)
var lK=_n('view')
_rz(z,lK,'class',10,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,11,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(lK,tM)
if(_oz(z,12,e,s,gg)){tM.wxVkey=1
}
var eN=_v()
_(lK,eN)
if(_oz(z,13,e,s,gg)){eN.wxVkey=1
}
aL.wxXCkey=1
tM.wxXCkey=1
eN.wxXCkey=1
_(oJ,lK)
_(oH,oJ)
}
var cI=_v()
_(cF,cI)
if(_oz(z,14,e,s,gg)){cI.wxVkey=1
}
hG.wxXCkey=1
oH.wxXCkey=1
cI.wxXCkey=1
_(oD,cF)
fE.wxXCkey=1
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,15,e,s,gg)){xC.wxVkey=1
var bO=_v()
_(xC,bO)
var oP=function(oR,xQ,fS,gg){
var hU=_v()
_(fS,hU)
if(_oz(z,19,oR,xQ,gg)){hU.wxVkey=1
var oV=_v()
_(hU,oV)
var cW=function(lY,oX,aZ,gg){
var e2=_mz(z,'view',['bindtap',23,'class',1,'data-deal',2,'data-item',3,'data-key',4],[],lY,oX,gg)
var b3=_v()
_(e2,b3)
if(_oz(z,28,lY,oX,gg)){b3.wxVkey=1
}
var o4=_v()
_(e2,o4)
if(_oz(z,29,lY,oX,gg)){o4.wxVkey=1
}
b3.wxXCkey=1
o4.wxXCkey=1
_(aZ,e2)
return aZ
}
oV.wxXCkey=2
_2z(z,21,cW,oR,xQ,gg,oV,'upgradeChoice','index','id')
}
hU.wxXCkey=1
return fS
}
bO.wxXCkey=2
_2z(z,17,oP,e,s,gg,bO,'menuItem','index','index')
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
d_[x[9]]["snack-list"]=function(e,s,r,gg){
var z=gz$gwx8_10()
var b=x[9]+':snack-list'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/_snack-list-v2.wxml"],"",1)
if(p_[b]){_wl(b,x[9]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,31,e,s,gg)){oB.wxVkey=1
var fE=_mz(z,'view',['class',32,'data-view_bid',1,'id',2],[],e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,35,e,s,gg)){cF.wxVkey=1
var oH=_n('view')
_rz(z,oH,'class',36,e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,37,e,s,gg)){cI.wxVkey=1
}
var oJ=_v()
_(oH,oJ)
if(_oz(z,38,e,s,gg)){oJ.wxVkey=1
var lK=_n('view')
_rz(z,lK,'class',39,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,40,e,s,gg)){aL.wxVkey=1
var tM=_mz(z,'view',['bindtap',41,'class',1,'data-url',2],[],e,s,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,44,e,s,gg)){eN.wxVkey=1
}
eN.wxXCkey=1
_(aL,tM)
}
else if(_oz(z,45,e,s,gg)){aL.wxVkey=2
var bO=_v()
_(aL,bO)
if(_oz(z,46,e,s,gg)){bO.wxVkey=1
}
bO.wxXCkey=1
}
else{aL.wxVkey=3
var oP=_mz(z,'view',['bindtap',47,'class',1,'data-url',2],[],e,s,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,50,e,s,gg)){xQ.wxVkey=1
}
xQ.wxXCkey=1
_(aL,oP)
}
aL.wxXCkey=1
_(oJ,lK)
}
cI.wxXCkey=1
oJ.wxXCkey=1
_(cF,oH)
}
var hG=_v()
_(fE,hG)
if(_oz(z,51,e,s,gg)){hG.wxVkey=1
var oR=_v()
_(hG,oR)
var fS=_oz(z,53,e,s,gg)
var cT=_gd(x[9],fS,e_,d_)
if(cT){
var hU=_1z(z,52,e,s,gg) || {}
var cur_globalf=gg.f
oR.wxXCkey=3
cT(hU,hU,oR,gg)
gg.f=cur_globalf
}
else _w(fS,x[9],1,6891)
}
var oV=_v()
_(fE,oV)
var cW=function(lY,oX,aZ,gg){
var e2=_v()
_(aZ,e2)
if(_oz(z,58,lY,oX,gg)){e2.wxVkey=1
var b3=_v()
_(e2,b3)
var o4=function(o6,x5,f7,gg){
var h9=_v()
_(f7,h9)
var o0=_oz(z,63,o6,x5,gg)
var cAB=_gd(x[9],o0,e_,d_)
if(cAB){
var oBB=_1z(z,62,o6,x5,gg) || {}
var cur_globalf=gg.f
h9.wxXCkey=3
cAB(oBB,oBB,h9,gg)
gg.f=cur_globalf
}
else _w(o0,x[9],1,7447)
return f7
}
b3.wxXCkey=2
_2z(z,60,o4,lY,oX,gg,b3,'item','index','index')
}
e2.wxXCkey=1
return aZ
}
oV.wxXCkey=2
_2z(z,56,cW,e,s,gg,oV,'dealTypeItem','outIndex','outIndex')
cF.wxXCkey=1
hG.wxXCkey=1
_(oB,fE)
}
var xC=_v()
_(r,xC)
if(_oz(z,64,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(r,oD)
if(_oz(z,65,e,s,gg)){oD.wxVkey=1
var lCB=_v()
_(oD,lCB)
var aDB=_oz(z,67,e,s,gg)
var tEB=_gd(x[9],aDB,e_,d_)
if(tEB){
var eFB=_1z(z,66,e,s,gg) || {}
var cur_globalf=gg.f
lCB.wxXCkey=3
tEB(eFB,eFB,lCB,gg)
gg.f=cur_globalf
}
else _w(aDB,x[9],1,8510)
}
oB.wxXCkey=1
xC.wxXCkey=1
oD.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[9]]["snack-list-modal"]=function(e,s,r,gg){
var z=gz$gwx8_10()
var b=x[9]+':snack-list-modal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/_snack-list-v2.wxml"],"",1)
if(p_[b]){_wl(b,x[9]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,69,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['catchtouchmove',70,'class',1,'style',2],[],e,s,gg)
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
if(_oz(z,76,hG,cF,gg)){oJ.wxVkey=1
var lK=_v()
_(oJ,lK)
var aL=function(eN,tM,bO,gg){
var xQ=_v()
_(bO,xQ)
var oR=_oz(z,81,eN,tM,gg)
var fS=_gd(x[9],oR,e_,d_)
if(fS){
var cT=_1z(z,80,eN,tM,gg) || {}
var cur_globalf=gg.f
xQ.wxXCkey=3
fS(cT,cT,xQ,gg)
gg.f=cur_globalf
}
else _w(oR,x[9],1,9806)
return bO
}
lK.wxXCkey=2
_2z(z,78,aL,hG,cF,gg,lK,'item','index','index')
}
oJ.wxXCkey=1
return oH
}
oD.wxXCkey=2
_2z(z,74,fE,e,s,gg,oD,'dealTypeItem','index','index')
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m9=function(e,s,r,gg){
var z=gz$gwx8_10()
var lK=e_[x[9]].i
_ai(lK,x[10],e_,x[9],1,1)
var aL=_v()
_(r,aL)
if(_oz(z,82,e,s,gg)){aL.wxVkey=1
var tM=_mz(z,'yoda-slider',['bind:sliderEvent',83,'id',1,'title',2],[],e,s,gg)
_(aL,tM)
}
aL.wxXCkey=1
aL.wxXCkey=3
lK.pop()
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[x[10]],ic:[]}
d_[x[11]]={}
d_[x[11]]["snack-list-item"]=function(e,s,r,gg){
var z=gz$gwx8_11()
var b=x[11]+':snack-list-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/_snack-list.wxml"],"",1)
if(p_[b]){_wl(b,x[11]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',2,e,s,gg)
var cF=_n('view')
_rz(z,cF,'class',3,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,4,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(cF,oH)
if(_oz(z,5,e,s,gg)){oH.wxVkey=1
var oJ=_mz(z,'form',['reportSubmit',-1,'bindsubmit',6],[],e,s,gg)
var lK=_n('view')
_rz(z,lK,'class',7,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,8,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(lK,tM)
if(_oz(z,9,e,s,gg)){tM.wxVkey=1
}
var eN=_v()
_(lK,eN)
if(_oz(z,10,e,s,gg)){eN.wxVkey=1
}
aL.wxXCkey=1
tM.wxXCkey=1
eN.wxXCkey=1
_(oJ,lK)
_(oH,oJ)
}
var cI=_v()
_(cF,cI)
if(_oz(z,11,e,s,gg)){cI.wxVkey=1
}
hG.wxXCkey=1
oH.wxXCkey=1
cI.wxXCkey=1
_(oD,cF)
var fE=_v()
_(oD,fE)
if(_oz(z,12,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,13,e,s,gg)){xC.wxVkey=1
var bO=_v()
_(xC,bO)
var oP=function(oR,xQ,fS,gg){
var hU=_v()
_(fS,hU)
if(_oz(z,16,oR,xQ,gg)){hU.wxVkey=1
var oV=_v()
_(hU,oV)
var cW=function(lY,oX,aZ,gg){
var e2=_mz(z,'view',['bindtap',19,'class',1,'data-deal',2,'data-item',3,'data-key',4],[],lY,oX,gg)
var b3=_v()
_(e2,b3)
if(_oz(z,24,lY,oX,gg)){b3.wxVkey=1
}
var o4=_v()
_(e2,o4)
if(_oz(z,25,lY,oX,gg)){o4.wxVkey=1
}
b3.wxXCkey=1
o4.wxXCkey=1
_(aZ,e2)
return aZ
}
oV.wxXCkey=2
_2z(z,18,cW,oR,xQ,gg,oV,'upgradeChoice','index','')
}
hU.wxXCkey=1
return fS
}
bO.wxXCkey=2
_2z(z,15,oP,e,s,gg,bO,'menuItem','index','')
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
d_[x[11]]["snack-list"]=function(e,s,r,gg){
var z=gz$gwx8_11()
var b=x[11]+':snack-list'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/_snack-list.wxml"],"",1)
if(p_[b]){_wl(b,x[11]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,27,e,s,gg)){oB.wxVkey=1
var oD=_mz(z,'view',['class',28,'id',1],[],e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,30,e,s,gg)){fE.wxVkey=1
var hG=_n('view')
_rz(z,hG,'class',31,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,32,e,s,gg)){oH.wxVkey=1
}
var cI=_v()
_(hG,cI)
if(_oz(z,33,e,s,gg)){cI.wxVkey=1
var oJ=_n('view')
_rz(z,oJ,'class',34,e,s,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,35,e,s,gg)){lK.wxVkey=1
var aL=_mz(z,'view',['bindtap',36,'class',1,'data-url',2],[],e,s,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,39,e,s,gg)){tM.wxVkey=1
}
tM.wxXCkey=1
_(lK,aL)
}
else if(_oz(z,40,e,s,gg)){lK.wxVkey=2
}
else{lK.wxVkey=3
var eN=_mz(z,'view',['bindtap',41,'class',1,'data-url',2],[],e,s,gg)
var bO=_n('view')
_rz(z,bO,'class',44,e,s,gg)
var oP=_v()
_(bO,oP)
if(_oz(z,45,e,s,gg)){oP.wxVkey=1
}
var xQ=_v()
_(bO,xQ)
if(_oz(z,46,e,s,gg)){xQ.wxVkey=1
}
oP.wxXCkey=1
xQ.wxXCkey=1
_(eN,bO)
_(lK,eN)
}
lK.wxXCkey=1
_(cI,oJ)
}
oH.wxXCkey=1
cI.wxXCkey=1
_(fE,hG)
}
var cF=_v()
_(oD,cF)
if(_oz(z,47,e,s,gg)){cF.wxVkey=1
var oR=_v()
_(cF,oR)
var fS=_oz(z,49,e,s,gg)
var cT=_gd(x[11],fS,e_,d_)
if(cT){
var hU=_1z(z,48,e,s,gg) || {}
var cur_globalf=gg.f
oR.wxXCkey=3
cT(hU,hU,oR,gg)
gg.f=cur_globalf
}
else _w(fS,x[11],1,7100)
}
var oV=_mz(z,'view',['class',50,'id',1],[],e,s,gg)
var cW=_v()
_(oV,cW)
if(_oz(z,52,e,s,gg)){cW.wxVkey=1
}
var lY=_v()
_(oV,lY)
var aZ=function(e2,t1,b3,gg){
var x5=_n('view')
var o6=_v()
_(x5,o6)
if(_oz(z,55,e2,t1,gg)){o6.wxVkey=1
var f7=_v()
_(o6,f7)
if(_oz(z,56,e2,t1,gg)){f7.wxVkey=1
var c8=_v()
_(f7,c8)
var h9=function(cAB,o0,oBB,gg){
var aDB=_v()
_(oBB,aDB)
var tEB=_oz(z,60,cAB,o0,gg)
var eFB=_gd(x[11],tEB,e_,d_)
if(eFB){
var bGB=_1z(z,59,cAB,o0,gg) || {}
var cur_globalf=gg.f
aDB.wxXCkey=3
eFB(bGB,bGB,aDB,gg)
gg.f=cur_globalf
}
else _w(tEB,x[11],1,7847)
return oBB
}
c8.wxXCkey=2
_2z(z,58,h9,e2,t1,gg,c8,'item','index','')
}
f7.wxXCkey=1
}
else{o6.wxVkey=2
var oHB=_v()
_(o6,oHB)
if(_oz(z,61,e2,t1,gg)){oHB.wxVkey=1
var xIB=_v()
_(oHB,xIB)
var oJB=function(cLB,fKB,hMB,gg){
var cOB=_v()
_(hMB,cOB)
var oPB=_oz(z,65,cLB,fKB,gg)
var lQB=_gd(x[11],oPB,e_,d_)
if(lQB){
var aRB=_1z(z,64,cLB,fKB,gg) || {}
var cur_globalf=gg.f
cOB.wxXCkey=3
lQB(aRB,aRB,cOB,gg)
gg.f=cur_globalf
}
else _w(oPB,x[11],1,8663)
return hMB
}
xIB.wxXCkey=2
_2z(z,63,oJB,e2,t1,gg,xIB,'item','index','')
}
oHB.wxXCkey=1
}
o6.wxXCkey=1
_(b3,x5)
return b3
}
lY.wxXCkey=2
_2z(z,54,aZ,e,s,gg,lY,'dealTypeItem','index','')
var oX=_v()
_(oV,oX)
if(_oz(z,66,e,s,gg)){oX.wxVkey=1
}
var tSB=_v()
_(oV,tSB)
var eTB=function(oVB,bUB,xWB,gg){
var fYB=_v()
_(xWB,fYB)
if(_oz(z,69,oVB,bUB,gg)){fYB.wxVkey=1
}
fYB.wxXCkey=1
return xWB
}
tSB.wxXCkey=2
_2z(z,67,eTB,e,s,gg,tSB,'item','index','display')
cW.wxXCkey=1
oX.wxXCkey=1
_(oD,oV)
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,oD)
}
var xC=_v()
_(r,xC)
if(_oz(z,70,e,s,gg)){xC.wxVkey=1
}
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m10=function(e,s,r,gg){
var z=gz$gwx8_11()
var bO=e_[x[11]].i
_ai(bO,x[12],e_,x[11],1,1)
var oP=_v()
_(r,oP)
if(_oz(z,71,e,s,gg)){oP.wxVkey=1
var xQ=_mz(z,'yoda-slider',['bind:sliderEvent',72,'id',1,'title',2],[],e,s,gg)
_(oP,xQ)
}
oP.wxXCkey=1
oP.wxXCkey=3
bO.pop()
return r
}
e_[x[11]]={f:m10,j:[],i:[],ti:[x[12]],ic:[]}
d_[x[13]]={}
d_[x[13]]["deal-coupon-brief"]=function(e,s,r,gg){
var z=gz$gwx8_12()
var b=x[13]+':deal-coupon-brief'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/tpl/deal-coupon-brief-v2.wxml"],"",1)
if(p_[b]){_wl(b,x[13]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1,'id',2],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,7,cF,fE,gg)
var lK=_gd(x[13],oJ,e_,d_)
if(lK){
var aL=_1z(z,6,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[13],1,264)
return hG
}
xC.wxXCkey=2
_2z(z,4,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[13]]["tiny-coupon"]=function(e,s,r,gg){
var z=gz$gwx8_12()
var b=x[13]+':tiny-coupon'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/tpl/deal-coupon-brief-v2.wxml"],"",1)
if(p_[b]){_wl(b,x[13]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',9,'class',1,'data-val_bid',2,'data-val_lab',3,'data-view_bid',4,'data-view_lab',5],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,15,e,s,gg)){xC.wxVkey=1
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
var m11=function(e,s,r,gg){
var z=gz$gwx8_12()
return r
}
e_[x[13]]={f:m11,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/_coupon-item.wxml'] = [$gwx8, './pages/order/_coupon-item.wxml'];else __wxAppCode__['pages/order/_coupon-item.wxml'] = $gwx8( './pages/order/_coupon-item.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/_e-ticket.wxml'] = [$gwx8, './pages/order/_e-ticket.wxml'];else __wxAppCode__['pages/order/_e-ticket.wxml'] = $gwx8( './pages/order/_e-ticket.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/_order-notify.wxml'] = [$gwx8, './pages/order/_order-notify.wxml'];else __wxAppCode__['pages/order/_order-notify.wxml'] = $gwx8( './pages/order/_order-notify.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/_price-detail-v2.wxml'] = [$gwx8, './pages/order/_price-detail-v2.wxml'];else __wxAppCode__['pages/order/_price-detail-v2.wxml'] = $gwx8( './pages/order/_price-detail-v2.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/_price-detail.wxml'] = [$gwx8, './pages/order/_price-detail.wxml'];else __wxAppCode__['pages/order/_price-detail.wxml'] = $gwx8( './pages/order/_price-detail.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/_refund-migrate-modal.wxml'] = [$gwx8, './pages/order/_refund-migrate-modal.wxml'];else __wxAppCode__['pages/order/_refund-migrate-modal.wxml'] = $gwx8( './pages/order/_refund-migrate-modal.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/_sales-reminder.wxml'] = [$gwx8, './pages/order/_sales-reminder.wxml'];else __wxAppCode__['pages/order/_sales-reminder.wxml'] = $gwx8( './pages/order/_sales-reminder.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/_seats-info-detail.wxml'] = [$gwx8, './pages/order/_seats-info-detail.wxml'];else __wxAppCode__['pages/order/_seats-info-detail.wxml'] = $gwx8( './pages/order/_seats-info-detail.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/_seats-info.wxml'] = [$gwx8, './pages/order/_seats-info.wxml'];else __wxAppCode__['pages/order/_seats-info.wxml'] = $gwx8( './pages/order/_seats-info.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/_snack-list-v2.wxml'] = [$gwx8, './pages/order/_snack-list-v2.wxml'];else __wxAppCode__['pages/order/_snack-list-v2.wxml'] = $gwx8( './pages/order/_snack-list-v2.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/_snack-list.wxml'] = [$gwx8, './pages/order/_snack-list.wxml'];else __wxAppCode__['pages/order/_snack-list.wxml'] = $gwx8( './pages/order/_snack-list.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/tpl/deal-coupon-brief-v2.wxml'] = [$gwx8, './pages/order/tpl/deal-coupon-brief-v2.wxml'];else __wxAppCode__['pages/order/tpl/deal-coupon-brief-v2.wxml'] = $gwx8( './pages/order/tpl/deal-coupon-brief-v2.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/order/_coupon-item.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},e=require("../../scripts/tpl");module.exports=e.extends({key:"couponItem",data:{showRules:!1},bindEvent:function(){},render:function(e){this.setData(t({},e))}})}();
},{isPage:false,isComponent:false,currentFile:'pages/order/_coupon-item.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/order/_e-ticket.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("../../scripts/tpl");module.exports=e.extends({key:"eTicket",data:{},bindEvent:function(){this.page.eTicketShow=this.eTicketShow.bind(this),this.page.eTicketHide=this.eTicketHide.bind(this),this.page.eTicketPrevious=this.eTicketPrevious.bind(this),this.page.eTicketNext=this.eTicketNext.bind(this)},eTicketShow:function(){this.page.setData({isETicketShow:!0});try{this.page.stats("b_movie_w3gwtb3m_mc")}catch(e){this.page.reportError(e)}},eTicketHide:function(){this.page.setData({isETicketShow:!1})},eTicketPrevious:function(){var e=this.page.data.eTicketIndex-1;this.page.setData({eTicketIndex:e})},eTicketNext:function(){var e=this.page.data.eTicketIndex+1;this.page.setData({eTicketIndex:e})}})}();
},{isPage:false,isComponent:false,currentFile:'pages/order/_e-ticket.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/order/_price-detail-v2.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("../../scripts/tpl");module.exports=e.extends({key:"PriceDetail",data:{},render:function(e){this.setData(e)}})}();
},{isPage:false,isComponent:false,currentFile:'pages/order/_price-detail-v2.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/order/_price-detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("../../scripts/tpl");module.exports=e.extends({key:"PriceDetail",data:{},render:function(e){this.setData(e)}})}();
},{isPage:false,isComponent:false,currentFile:'pages/order/_price-detail.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/order/_refund-migrate-modal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("../../scripts/tpl");module.exports=e.extends({key:"refundMigrateModal",data:{},render:function(e){var r=e.refund,t=e.migrate,i=e.others,a=e.refundMigrateTip,n=e.refundMigrateNotes;this.setData({refund:r,migrate:t,others:i,refundMigrateTip:a,refundMigrateNotes:n})}})}();
},{isPage:false,isComponent:false,currentFile:'pages/order/_refund-migrate-modal.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/order/_sales-reminder.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("../../scripts/tpl");module.exports=e.extends({key:"salesReminder",data:{},render:function(e){var t,i,r,a=(e.subTitle?e.subTitle.replace("{","{&&&").split(/{|}/g):[]).map((function(e){return{type:-1!==e.indexOf("&&&")?"light":"normal",info:e.replace("&&&","")}}));r=e.imageUrl,t=e.mainTitle,i=a,this.setData({mainTitle:t,subTitle:i,imageUrl:r})}})}();
},{isPage:false,isComponent:false,currentFile:'pages/order/_sales-reminder.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/order/_seats-info-detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("../../scripts/tpl");module.exports=e.extends({key:"seatsInfoDetail",data:{},render:function(e){var a,t,s,n=void 0;t=e.show,s=e.regionSeats&&e.regionSeats[0]&&e.regionSeats[0].regionName,a=(n=e.sectionSeats)&&n[0]&&n[0].hallName,n.forEach((function(a){a.hallName=a.hallName||e.hallName,a.key=a.sectionName+"-"+a.count,a.list=a.list.map((function(e){var a=e.rowId,t=e.columnId;return e.key=a+"_"+t,e.seatName=a+"排"+t+"座",e}))})),this.setData({seats:n,hallName:a,regionName:s,show:t})}})}();
},{isPage:false,isComponent:false,currentFile:'pages/order/_seats-info-detail.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/order/_seats-info.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return"[object Object]"===Object.prototype.toString.call(e)}var t=require("../../scripts/tpl");module.exports=t.extends({key:"seatsInfo",data:{},render:function(t){var a,n=void 0;n=e(t)&&t.seats?t.sectionSeats:t,e(n)&&(n=[n]),a=n[0]&&n[0].hallName||t.hallName,n.forEach((function(e){e.hallName=e.hallName||t.hallName,e.key=e.sectionName+"-"+e.count,e.list=e.list.map((function(e){var t=e.rowId,a=e.columnId;return e.key=t+"_"+a,e.seatName=t+"排"+a+"座",e}))})),this.setData({seats:n,hallName:a})}})}();
},{isPage:false,isComponent:false,currentFile:'pages/order/_seats-info.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/order/_snack-list-v2.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){if(Array.isArray(e)){for(var t=0,a=Array(e.length);t<e.length;t++)a[t]=e[t];return a}return Array.from(e)}function t(e,t,a){return t in e?Object.defineProperty(e,t,{value:a,enumerable:!0,configurable:!0,writable:!0}):e[t]=a,e}var a,i=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(e[i]=a[i])}return e},n=require("../../scripts/tpl"),s=require("../../scripts/cloud"),r=require("../../scripts/utils").cloneDeep,o=getApp(),d=0,l=1,c=2,u=3,h=4;module.exports=n.extends({key:"SnackList",data:{snackList:[],selectedMap:{},selectedVoucher:[],showAllSnackList:!0,openAllSnackListModal:!1,snackListOutSide:[],selectedMapOnOpenModal:{},upgradeListMapOnOpenModal:{},upgradeList:[{key:"drink",name:"爆米花",amount:"2桶",choice:[{key:"small",title:"小杯",chosen:!0},{key:"middle",title:"中杯",chosen:!1,priceTag:"+5元"},{key:"big",title:"大杯",chosen:!1,priceTag:"+10元",extraTag:"增量30%"}]}],hideDealTitle:!1,showDealCouponModal:!1,hasRecommend:!1,snackTypeEnum:(a={},t(a,d,"top"),t(a,l,"single"),t(a,c,"double"),t(a,u,"more"),t(a,h,"other"),a),modalHeight:"85%",windowHeight:603,allCardList:[],preOpenCardId:"",lxCustomPositionMap:{}},constructor:function(e){var t=this,a=e.cinemaId,i=e.channelId,s=e.token,r=e.orderId;n.apply(this,arguments),this.opts={cinemaId:a,channelId:i,token:s,orderId:r},this.setData({cinemaId:a}),o.systemInfo().then((function(e){var a=e.windowWidth,i=e.windowHeight,n=e.screenWidth,s=e.screenHeight;e.system.toLowerCase().match(/ios/)?i/a<1.6&&t.setData({hideDealTitle:!0}):s/n<2&&t.setData({hideDealTitle:!0}),i&&t.setData({windowHeight:i})}))},bindEvent:function(){this.page.onDealPlus=this.onDealPlus.bind(this),this.page.onDealMinus=this.onDealMinus.bind(this),this.page.onTapShowAllSnackList=this.onTapShowAllSnackList.bind(this),this.page.onPreviewImage=this.onPreviewImage.bind(this),this.page.onTapFastMealInfo=this.onTapFastMealInfo.bind(this),this.page.onHideFastMealModal=this.onHideFastMealModal.bind(this),this.page.onGotoUrl=this.onGotoUrl.bind(this),this.page.onSnackSwitchDiscountCard=this.onSnackSwitchDiscountCard.bind(this),this.page.onChooseDealItem=this.onChooseDealItem.bind(this),this.page.showDealCouponModal=this.showDealCouponModal.bind(this),this.page.openAllSnackListModal=this.openAllSnackListModal.bind(this),this.page.onCloseAllSnackListMask=this.onCloseAllSnackListMask.bind(this)},onGotoUrl:function(e){var t=e.currentTarget.dataset.url;""!=t&&o.goto(t)},onChooseDealItem:function(e){var t=e.currentTarget.dataset,a=t.deal,i=t.item,n=t.key,s=this.data,r=s.selectedMap,o=s.upgradeListMap;o[a].upgradeItems=0===i?n+o[a].upgradeItems.substring(1,o[a].upgradeItems.length):o[a].upgradeItems.substring(0,i)+n+o[a].upgradeItems.substring(i+1,o[a].upgradeItems.length);var d=o[a].dealIdMap[o[a].upgradeItems].dealId,l=o[a].dealIdMap[o[a].upgradeItems].price;o[a].list.forEach((function(e){e.itemId===i&&e.upgradeInfo.map((function(e){return e.selected=!1,e.id===n&&(e.selected=!0),e}))})),r[a].upgradeId=d,r[a].upgradePrice=l,this.calPrice(r),this.setData({upgradeListMap:o})},onDealPlus:function(e){var a,n=e.target.dataset,s=n.id,r=n.val_bid,o=n.index,d=n.category,l=this.data,c=(l.upgradeListMap,l.lxCustomPositionMap),u=d.click_type,h=this.data.selectedMap[s]?this.data.selectedMap[s].quantity+1:1,p=i({},this.data.selectedMap,(t(a={},s,{quantity:h,upgradeId:this.data.selectedMap[s]&&this.data.selectedMap[s].upgradeId||0,upgradePrice:this.data.selectedMap[s]&&this.data.selectedMap[s].upgradePrice||0}),t(a,"selectedId",s),a));"b_movie_exl3ln2n_mc"===r&&this.page.stats(r,{index:o,deal_id:s,custom:{click_type:u,position:c[s]}}),this.calPrice(p)},onDealMinus:function(e){var a=e.target.dataset,n=a.id,s=(a.bid,a.index,a.category,this.data.upgradeListMap),r=this.data.selectedMap[n]?this.data.selectedMap[n].quantity:0;if(!(r<=0)){var o=i({},this.data.selectedMap,t({},n,{quantity:r-1,upgradeId:this.data.selectedMap[n].upgradeId||0,upgradePrice:this.data.selectedMap[n].upgradePrice||0}));1==r&&s[n]&&(o=i({},this.data.selectedMap,t({},n,{quantity:0,upgradeId:0,upgradePrice:0})),s[n].list.forEach((function(e){e.upgradeInfo.map((function(e){return e.selected=!1,e})),e.upgradeInfo[0].selected=!0})),s[n].upgradeItems="0".repeat(s[n].upgradeItems.length),this.setData({upgradeListMap:s})),this.calPrice(o,null,!0)}},onTapShowAllSnackList:function(e){this.setData({showAllSnackList:!0})},onPreviewImage:function(e){var t=o.getPropSafely("target.dataset.img",e,null);t&&wx.previewImage({current:t,urls:[t]})},onTapFastMealInfo:function(){this.setData({fastMealModalShown:!0})},onHideFastMealModal:function(){this.setData({fastMealModalShown:!1})},setAllCardList:function(e){this.setData({allCardList:e})},setSelectedDiscountCard:function(e){var t=this;this.setData({preOpenCardId:e},(function(){t.calPrice(t.data.selectedMap,null,!1,!0)}))},changeDiscountCardPrice:function(t){var a=this,n=this.data,s=n.formatedDealList,r=n.divideDealList;t.forEach((function(t){var a=(t.dealId,s.findIndex((function(e){return e.dealId===t.dealId})));if(-1!==a){var n=i({},s[a],{discountCardPrice:t.discountCardPrice});s[a]=n}for(var o=0,d=r.length;o<d;o++){var l=r[o].dealList,c=l.findIndex((function(e){return e.dealId===t.dealId}));if(-1!==c){var u=i({},l[c],{discountCardPrice:t.discountCardPrice});l[c]=u}r[o].dealList=[].concat(e(l))}})),this.setData({formatedDealList:[].concat(e(s)),divideDealList:[].concat(e(r))},(function(){a.updateOutSideSnackList()}))},getDealList:function(e){e=e||this.data.selectedMap;var t=this.data.snackList,a=[];return t.forEach((function(t){var i=e[t.dealId]?e[t.dealId].quantity:0;if(i){var n=t.dealId,s=t.promotionId,r=t.price;e[t.dealId].upgradeId&&(n=e[t.dealId].upgradeId,r=e[t.dealId].upgradePrice),a.push({dealId:n,promotionId:s,price:r,quantity:i,supportFastMeal:!!t.supportFastMeal})}})),a},getPriceItems:function(){return this.data.priceItems||[]},getPrice:function(){return Number(this.data.allNeedPay||0)},getAvailableList:function(e){var t=this,a=e||this.data.priceCells,i=a&&a[0]&&a[0].availableList||[];return i.forEach((function(e){t.data.selectedVoucher.filter((function(t){return t.code===e.code})).length?e.selected=1:e.selected=0,(""+e.item).length>3&&(e.valueClass="price-small")})),i},getSelectedVoucherList:function(){return this.data.selectedVoucher.filter((function(e){return e}))},selectVoucher:function(t){var a=this.getAvailableList().filter((function(e){return e.code===t}))[0];if(a){if(!a.showUseful&&a.unUsefulReason)return void this.page.toast(a.unUsefulReason);var i=this.data.selectedVoucher||[];if(!i.filter((function(e){return e.code===t}))[0]){var n=[].concat(e(i),[a]);return this.calPrice(this.data.selectedMap,n)}}},unSelectVoucher:function(e){var t=this.data.selectedVoucher,a=t.filter((function(t){return t.code!==e}));if(t.length!==a.length)return this.calPrice(this.data.selectedMap,a)},onSnackSwitchDiscountCard:function(){var e=i({},this.data.selectedMap);return this.calPrice(e)},calPrice:function(e,t){var a=this,n=arguments.length>2&&void 0!==arguments[2]&&arguments[2],s=arguments.length>3&&void 0!==arguments[3]&&arguments[3],r=e.selectedId;delete e.selectedId;var d=this.getDealList(e),l=this.opts,c=l.channelId,u=l.cinemaId,h=l.orderId,p=o.getUser(),g=p.userId,f=!t;t=t||this.data.selectedVoucher;var m=this.page.data.priceCells,v=Array.isArray(m)&&m.filter((function(e){return"discountCard"===e.name}))[0];s||wx.showToast({title:"正在请求数据",icon:"loading",mask:!0});var L={userid:g,dealList:d,channelId:c,cinemaId:u,movieOrderId:h,voucherList:t.map((function(e){return{code:e.code,source:e.source,value:e.value}})),needRecommend:f,withDiscountCard:!(!v||!v.ext.withDiscountCard)};return this.data.allCardList&&this.data.allCardList.length&&(L.allCardList=this.data.allCardList),this.data.preOpenCardId&&(L.preOpenCardId=this.data.preOpenCardId),o.request().post("/gprice/moviecalculateVerOne.json").header({token:this.opts.token}).query({uuid:o.$uuidV2}).send(L).host("api").ta().end().then((function(e){var t=e.body,a=t.success,i=t.errMsg,n=t.errCode,s=t.data;return a?{data:s}:{error:{message:i,code:n}}})).then((function(s){var o=s.error,l=s.data;if(o)return a.page.toast(o.message);var c=l.allNeedPay,u=l.priceItems,h=l.priceCells,p=l.promotionInfoMap,g=l.goodsOrdersDetailList,f=void 0===g?[]:g,m=h[0],v=m.chosenVoucher,L=m.voucherToast;if(L&&!n&&a.page.toast(L),r){var I=p[r];I&&I.priceText&&I.activityPriceInfo&&1===I.activityPriceInfo.withoutPromotionQuantity&&a.page.toast(I.priceText)}if(t=v.map((function(e){return a.getAvailableList(h).filter((function(t){return t.code===e.code}))[0]})),a.emit("updateDiscountCards",l.cardReduceMap),a.emit("priceChange",{dealList:d,goodsOrdersDetailList:f}),l.priceCells&&l.priceCells.length){var M=l.priceCells[0];a.emit("snackPriceCellChange",{snackPriceCell:i({},M,{desc:M.unionDesc?M.unionDesc:M.desc}),divideDealList:l.divideDealList})}var D=+String(c).replace(/(\.\d{2})\d*$/,"$1").replace(/(\.\d*?)0+$/,"$1").replace(/(\d+)\.$/,"$1");a.setData({selectedMap:e,selectedVoucher:t,allNeedPay:D,priceItems:u,priceCells:h,isShowAllNeedPay:!!u.length})})).then((function(e){return wx.hideToast(),e})).catch((function(e){throw wx.hideToast(),a.page.reportError&&a.page.reportError(e),e}))},fetch:function(e){var t=o.$location;return o.request().get("/goods/queryDealList.json").header({token:this.opts.token}).query({cinemaId:this.opts.cinemaId,channelId:this.opts.channelId,channel:"10",movieOrderId:this.opts.orderId,relateMovieId:e.movieId,seatNum:e.seatNum,userid:o.$user.userId,ci:t.city?t.city.id:1,showTime:e.showTime}).host("api").decrawler().then((function(e){return e.body.data}))},changeDealData:function(e,t,a,i,n){t.forEach((function(a,i){n.push(a.title),a.restTitle=a.title.slice(0,-1),a.dealList=a.dealList.filter((function(e){return!e.groupDealFlag})).map((function(t,a){return t.imageUrl=t.imageUrl.replace(/(w.h\/)/,""),t.promotionPrice=t.promotionPrice.toString().replace(/¥|￥/,""),t.value=t.value.toString().replace(/¥|￥/,""),t.unionPromotionTag&&(t.unionPromotionTag=t.unionPromotionTag.replace(/{|}/g,"")),t.menus&&(t.upgradeList=t.menus[0].items.filter((function(e){return e.upgradeInfo&&e.upgradeInfo.length})),t.upgradeList.length&&(e.upgradeListMap[t.dealId]={dealIdMap:t.menus[0].dealIdMap,list:t.upgradeList,upgradeItems:"0".repeat(t.menus[0].items.length)})),t}));for(var s=0,r=0;r<=i;r++)s+=t[r].dealList.length;a.dealListNowLen=s}));for(var s=0;s<t.length;s++)if(t[s].dealListNowLen>a){if(0===s){t[0].shouldShowCount=a;for(var r=s+1;r<t.length;r++)t[r].shouldShowCount=0}else{for(var o=0;o<s;o++)t[o].shouldShowCount=t[o].dealList.length;t[s].shouldShowCount=a-t[s-1].dealListNowLen;for(var d=s+1;d<s;d++)t[d].shouldShowCount=0}break}},render:function(e){var t=this;return this.setData({movieId:e.movieId}),Object.keys(this.data.selectedMap).length?new Promise((function(e,t){e({error:{code:0,message:"选中了卖品 则不需要请求/goods/queryDealList.json 初始接口"}})})):this.fetch(e).then((function(e){var a=(t.opts.cinemaId,[]);if(e.divideDealList&&e.divideDealList.length){e.upgradeListMap={},e.allSnackList=e.divideDealList,t.changeDealData(e,e.divideDealList,e.showCount,{1:"单人",2:"双人",3:"三人"},a);var n=e.divideDealList[e.divideDealList.length-1].dealListNowLen;n>e.showCount&&(e.showAllSnackList=!1,e.remainCount=n-e.showCount)}e.supportFastMeal&&t.page.stats("b_px924i4l");var s=e.activity;return s&&s.couponInfoList&&s.couponInfoList.length&&(s.couponInfoList=s.couponInfoList.map((function(e){return e.value=e.valueForYuan,e}))),t.handleTestUser(e.divideDealList).then((function(a){if(e.divideDealList=a,e.formatedDealList=t.formatOutSideList(e.divideDealList),e.modalHeight=t.countingModalHeight(e.divideDealList,e.formatedDealList.length||0),t.setData(e),t.initOutSideSanckList(e.formatedDealList),e.priceCells&&e.priceCells.length){var n=e.priceCells[0];t.emit("snackPriceCellChange",{snackPriceCell:i({},n,{desc:n.unionDesc?n.unionDesc:n.desc}),divideDealList:e.divideDealList})}return e}))})).catch((function(e){return e}))},handleTestUser:function(e){var t=this,a=(e=e&&Array.isArray(e)?e:[]).slice();return new Promise((function(e,i){0!==a.length?t.getTestEndNumber().then((function(t){if(t.open){var i=o.getUser().mobile;-1!==t.range.indexOf(+i.substr(-1))&&(a=a.sort((function(e,t){return e.dealList[0].recommendPersonNum-t.dealList[0].recommendPersonNum}))),e(a)}else e(a)})):e(a)}))},getTestEndNumber:function(){var e=this,t={open:!1,range:[]};return new Promise((function(a,i){s.db.collection("deal-abtest").doc("eca59888-9f53-480d-83f2-207e35ce2716").get().then((function(e){if(e.data){var i=e.data.end_digits||t;a(i)}else a(i)})).catch((function(i){a(t),e.page&&e.page.reportError&&e.page.reportError(i)}))}))},resetSnackChoose:function(){if(Object.keys(this.data.selectedMap).length){var e=this.data.upgradeListMap;Object.keys(e||{}).forEach((function(t){e[t].upgradeItems="0".repeat(e[t].upgradeItems.length)})),this.setData({upgradeListMap:e}),this.calPrice({},null,!0)}},showDealCouponModal:function(){this.setData({showDealCouponModal:!0}),this.page.stats("b_movie_obi227xs_mc",{movie_id:this.data.movieId,cinemaid:this.opts.cinemaId})},onCloseAllSnackListMask:function(){this.page.stats("b_movie_3c55k63i_mc"),this.updateOutSideSnackList(),this.emit("openAllSnackListModal",!1),this.setData({openAllSnackListModal:!1})},openAllSnackListModal:function(){var e=this;this.page.stats("b_movie_16erqhxp_mc");var t=this.data,a=t.selectedMap,n=t.upgradeListMap;this.setData({openAllSnackListModal:!0,selectedMapOnOpenModal:i({},a),upgradeListMapOnOpenModal:i({},r(n||{}))},(function(){e.page.viewReport()})),this.emit("openAllSnackListModal",!0)},formatOutSideList:function(t){return t.reduce((function(t,a){var n=a.dealList,s=function(e,t){var a={};for(var i in e)t.indexOf(i)>=0||Object.prototype.hasOwnProperty.call(e,i)&&(a[i]=e[i]);return a}(a,["dealList"]);return[].concat(e(t),e(n.map((function(e){return i({},e,{otherDealInfo:s})}))))}),[])},initOutSideSanckList:function(e){var t=e.map((function(e){return e.dealId})),a={};t.forEach((function(e,t){a[e]=t<=1?"recommend":"normal"})),this.setData({snackListOutSide:e.slice(0,2),lxCustomPositionMap:a})},updateOutSideSnackList:function(){var e=this.data,t=e.selectedMap,a=(e.divideDealList,e.formatedDealList),i=a.filter((function(e){return t[e.dealId]&&t[e.dealId].quantity>0}));0===i.length?this.setData({snackListOutSide:a.slice(0,2)}):this.setData({snackListOutSide:i})},countingModalHeight:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments[1],a=this.data.windowHeight,i=parseInt(.85*a),n=parseInt(.3*a),s=e.filter((function(e){return Number(e.titleId)===d})),r=s.length?s[0].dealList.length:0,o=45*e.length,l=106*r,c=89*(t-r),u=o+l+c+53;return u>=i?"85%":u<i&&u>=n?2*u+"rpx":"30%"}})}();
},{isPage:false,isComponent:false,currentFile:'pages/order/_snack-list-v2.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/order/_snack-list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e,t,a){return t in e?Object.defineProperty(e,t,{value:a,enumerable:!0,configurable:!0,writable:!0}):e[t]=a,e}var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(e[i]=a[i])}return e},a=require("../../scripts/tpl"),i=require("../../scripts/cloud"),n=getApp();module.exports=a.extends({key:"SnackList",data:{snackList:[],selectedMap:{},selectedVoucher:[],showAllSnackList:!0,upgradeList:[{key:"drink",name:"爆米花",amount:"2桶",choice:[{key:"small",title:"小杯",chosen:!0},{key:"middle",title:"中杯",chosen:!1,priceTag:"+5元"},{key:"big",title:"大杯",chosen:!1,priceTag:"+10元",extraTag:"增量30%"}]}],hideDealTitle:!1,showDealCouponModal:!1,hasRecommend:!1},constructor:function(e){var t=this,i=e.cinemaId,s=e.channelId,r=e.token,o=e.orderId;a.apply(this,arguments),this.opts={cinemaId:i,channelId:s,token:r,orderId:o},this.setData({cinemaId:i}),n.systemInfo().then((function(e){var a=e.windowWidth,i=e.windowHeight,n=e.screenWidth,s=e.screenHeight;e.system.toLowerCase().match(/ios/)?i/a<1.6&&t.setData({hideDealTitle:!0}):s/n<2&&t.setData({hideDealTitle:!0})}))},bindEvent:function(){this.page.onDealPlus=this.onDealPlus.bind(this),this.page.onDealMinus=this.onDealMinus.bind(this),this.page.onTapShowAllSnackList=this.onTapShowAllSnackList.bind(this),this.page.onPreviewImage=this.onPreviewImage.bind(this),this.page.onTapFastMealInfo=this.onTapFastMealInfo.bind(this),this.page.onHideFastMealModal=this.onHideFastMealModal.bind(this),this.page.onGotoUrl=this.onGotoUrl.bind(this),this.page.onSnackSwitchDiscountCard=this.onSnackSwitchDiscountCard.bind(this),this.page.onChooseDealItem=this.onChooseDealItem.bind(this),this.page.showDealCouponModal=this.showDealCouponModal.bind(this)},onGotoUrl:function(e){var t=e.currentTarget.dataset.url;""!=t&&n.goto(t)},onChooseDealItem:function(e){var t=e.currentTarget.dataset,a=t.deal,i=t.item,n=t.key,s=this.data,r=s.selectedMap,o=s.upgradeListMap;o[a].upgradeItems=0===i?n+o[a].upgradeItems.substring(1,o[a].upgradeItems.length):o[a].upgradeItems.substring(0,i)+n+o[a].upgradeItems.substring(i+1,o[a].upgradeItems.length);var d=o[a].dealIdMap[o[a].upgradeItems].dealId,c=o[a].dealIdMap[o[a].upgradeItems].price;o[a].list.forEach((function(e){e.itemId===i&&e.upgradeInfo.map((function(e){return e.selected=!1,e.id===n&&(e.selected=!0),e}))})),r[a].upgradeId=d,r[a].upgradePrice=c,this.calPrice(r),this.setData({upgradeListMap:o}),this.page.stats("b_df351xe3",{cinemaid:this.page.options.cinemaId})},onDealPlus:function(a){var i,n=a.target.dataset,s=n.id,r=n.val_bid,o=n.index,d=n.category,c=this.data.upgradeListMap,l=this.data.selectedMap[s]?this.data.selectedMap[s].quantity+1:1,u=t({},this.data.selectedMap,(e(i={},s,{quantity:l,upgradeId:this.data.selectedMap[s]&&this.data.selectedMap[s].upgradeId||0,upgradePrice:this.data.selectedMap[s]&&this.data.selectedMap[s].upgradePrice||0}),e(i,"selectedId",s),i));"b_as2tcusn"===r&&this.page.stats(r,{index:o,maipin_category:d,cinemaid:this.page.options.cinemaId,deal_id:s}),"b_dq1utycd"===r&&this.page.stats(r,{cinemaid:this.page.options.cinemaId}),c[s]&&1==l&&this.page.stats("view","b_ca873juk",{cinemaid:this.page.options.cinemaId}),this.calPrice(u)},onDealMinus:function(a){var i=a.target.dataset,n=i.id,s=i.bid,r=i.index,o=i.category,d=this.data.upgradeListMap,c=this.data.selectedMap[n]?this.data.selectedMap[n].quantity:0;if(!(c<=0)){var l=t({},this.data.selectedMap,e({},n,{quantity:c-1,upgradeId:this.data.selectedMap[n].upgradeId||0,upgradePrice:this.data.selectedMap[n].upgradePrice||0}));1==c&&d[n]&&(l=t({},this.data.selectedMap,e({},n,{quantity:0,upgradeId:0,upgradePrice:0})),d[n].list.forEach((function(e){e.upgradeInfo.map((function(e){return e.selected=!1,e})),e.upgradeInfo[0].selected=!0})),d[n].upgradeItems="0".repeat(d[n].upgradeItems.length),this.setData({upgradeListMap:d})),s&&this.page.stats(s,{index:r,maipin_category:o,cinemaid:this.page.options.cinemaId,deal_id:n}),this.calPrice(l,null,!0)}},onTapShowAllSnackList:function(e){var t=e.target.dataset.bid;t&&this.page.stats(t,{cinemaid:this.page.options.cinemaId}),this.setData({showAllSnackList:!0})},onPreviewImage:function(e){var t=n.getPropSafely("target.dataset.img",e,null);t&&wx.previewImage({current:t,urls:[t]})},onTapFastMealInfo:function(){this.page.stats("b_7pamiotq"),this.setData({fastMealModalShown:!0})},onHideFastMealModal:function(){this.setData({fastMealModalShown:!1})},getDealList:function(e){e=e||this.data.selectedMap;var t=this.data.snackList,a=[];return t.forEach((function(t){var i=e[t.dealId]?e[t.dealId].quantity:0;if(i){var n=t.dealId,s=t.promotionId,r=t.price;e[t.dealId].upgradeId&&(n=e[t.dealId].upgradeId,r=e[t.dealId].upgradePrice),a.push({dealId:n,promotionId:s,price:r,quantity:i,supportFastMeal:!!t.supportFastMeal})}})),a},getPriceItems:function(){return this.data.priceItems||[]},getPrice:function(){return Number(this.data.allNeedPay||0)},getAvailableList:function(e){var t=this,a=e||this.data.priceCells,i=a&&a[0]&&a[0].availableList||[];return i.forEach((function(e){t.data.selectedVoucher.filter((function(t){return t.code===e.code})).length?e.selected=1:e.selected=0,(""+e.item).length>3&&(e.valueClass="price-small")})),i},getSelectedVoucherList:function(){return this.data.selectedVoucher.filter((function(e){return e}))},selectVoucher:function(e){var t=this.getAvailableList().filter((function(t){return t.code===e}))[0];if(t)if(t.showUseful||!t.unUsefulReason){var a=this.data.selectedVoucher||[];if(!a.filter((function(t){return t.code===e}))[0]){var i=[].concat(function(e){if(Array.isArray(e)){for(var t=0,a=Array(e.length);t<e.length;t++)a[t]=e[t];return a}return Array.from(e)}(a),[t]);return this.calPrice(this.data.selectedMap,i)}}else this.page.toast(t.unUsefulReason);else console.error("小吃优惠券"+e+"不存在")},unSelectVoucher:function(e){var t=this.data.selectedVoucher,a=t.filter((function(t){return t.code!==e}));return t.length===a.length?void console.error("小吃优惠券"+e+"未被选中"):this.calPrice(this.data.selectedMap,a)},onSnackSwitchDiscountCard:function(){var e=t({},this.data.selectedMap);return this.calPrice(e)},calPrice:function(e,t){var a=this,i=arguments.length>2&&void 0!==arguments[2]&&arguments[2],s=e.selectedId;delete e.selectedId;var r=this.getDealList(e),o=this.opts,d=o.channelId,c=o.cinemaId,l=o.orderId,u=n.getUser(),h=u.userId,p=!t;t=t||this.data.selectedVoucher;var g=this.page.data.priceCells,m=Array.isArray(g)&&g.filter((function(e){return"discountCard"===e.name}))[0];return wx.showToast({title:"正在请求数据",icon:"loading",mask:!0}),n.request().post("/gprice/moviecalculateVerOne.json").header({token:this.opts.token}).query({uuid:n.$uuidV2}).send({userid:h,dealList:r,channelId:d,cinemaId:c,movieOrderId:l,voucherList:t.map((function(e){return{code:e.code,source:e.source,value:e.value}})),needRecommend:p,withDiscountCard:!(!m||!m.ext.withDiscountCard)}).host("api").ta().end().then((function(e){var t=e.body,a=t.success,i=t.errMsg,n=t.errCode,s=t.data;return a?{data:s}:{error:{message:i,code:n}}})).then((function(n){var o=n.error,d=n.data;if(o)return a.page.toast(o.message);var c=d.allNeedPay,l=d.priceItems,u=d.priceCells,h=d.promotionInfoMap,p=u[0],g=p.chosenVoucher,m=p.voucherToast;if(m&&!i&&a.page.toast(m),s){var f=h[s];f&&f.priceText&&f.activityPriceInfo&&1===f.activityPriceInfo.withoutPromotionQuantity&&a.page.toast(f.priceText)}t=g.map((function(e){return a.getAvailableList(u).filter((function(t){return t.code===e.code}))[0]})),a.emit("priceChange",r);var I=+String(c).replace(/(\.\d{2})\d*$/,"$1").replace(/(\.\d*?)0+$/,"$1").replace(/(\d+)\.$/,"$1");a.setData({selectedMap:e,selectedVoucher:t,allNeedPay:I,priceItems:l,priceCells:u,isShowAllNeedPay:!!l.length})})).then((function(e){return wx.hideToast(),e})).catch((function(e){throw wx.hideToast(),a.page.reportError&&a.page.reportError(e),e}))},fetch:function(e){var t=n.$location;return n.request().get("/goods/queryDealList.json").header({token:this.opts.token}).query({cinemaId:this.opts.cinemaId,channelId:this.opts.channelId,channel:"10",movieOrderId:this.opts.orderId,relateMovieId:e.movieId,seatNum:e.seatNum,userid:n.$user.userId,ci:t.city?t.city.id:1}).host("api").decrawler().then((function(e){return e.body.data}))},changeDealData:function(e,t,a,i,n){var s=this;t.forEach((function(a,i){n.push(a.title),a.restTitle=a.title.slice(0,-1),a.dealList=a.dealList.filter((function(e){return!e.groupDealFlag})).map((function(t,a){return t.imageUrl=t.imageUrl.replace(/(w.h\/)/,""),t.promotionPrice=t.promotionPrice.toString().replace(/¥|￥/,""),t.value=t.value.toString().replace(/¥|￥/,""),t.unionPromotionTag&&(t.unionPromotionTag=t.unionPromotionTag.replace(/{|}/g,"")),t.menus&&(t.upgradeList=t.menus[0].items.filter((function(e){return e.upgradeInfo&&e.upgradeInfo.length})),t.upgradeList.length&&(e.upgradeListMap[t.dealId]={dealIdMap:t.menus[0].dealIdMap,list:t.upgradeList,upgradeItems:"0".repeat(t.menus[0].items.length)})),s.page.stats("view","b_yh99d46g",{cinemaid:s.page.options.cinemaId,index:a}),t}));for(var r=0,o=0;o<=i;o++)r+=t[o].dealList.length;a.dealListNowLen=r}));for(var r=0;r<t.length;r++)if(t[r].dealListNowLen>a){if(0===r){t[0].shouldShowCount=a;for(var o=r+1;o<t.length;o++)t[o].shouldShowCount=0}else{for(var d=0;d<r;d++)t[d].shouldShowCount=t[d].dealList.length;t[r].shouldShowCount=a-t[r-1].dealListNowLen;for(var c=r+1;c<r;c++)t[c].shouldShowCount=0}break}},render:function(e){var t=this;return this.setData({movieId:e.movieId}),this.fetch(e).then((function(a){var i=t.opts.cinemaId,n=[];if(a.divideDealList&&a.divideDealList.length){a.upgradeListMap={},a.allSnackList=a.divideDealList,t.changeDealData(a,a.divideDealList,a.showCount,{1:"单人",2:"双人",3:"三人"},n);var s=a.divideDealList[a.divideDealList.length-1].dealListNowLen;s>a.showCount&&(a.showAllSnackList=!1,a.remainCount=s-a.showCount,t.page.stats("view","b_mlzup0ob",{cinemaid:t.page.options.cinemaId})),n.forEach((function(e){"推荐"==e?t.page.stats("b_5cyzd9xw",{cinemaid:i,maipin_category:e}):t.page.stats("b_fn1y31i6",{cinemaid:i,maipin_category:e})})),n.length||t.page.stats("b_fn1y31i6",{cinemaid:i}),a.hasRecommend=a.divideDealList.map((function(e){return e.titleId})).indexOf(0)>-1}a.supportFastMeal&&t.page.stats("b_px924i4l");var r=a.activity;r&&r.couponInfoList&&r.couponInfoList.length&&(r.couponInfoList=r.couponInfoList.map((function(e){return 1===e.couponType&&(e.value=parseFloat((.01*e.value).toFixed(2))),e})),t.page.stats("view","b_movie_obi227xs_mv",{movie_id:e.movieId,cinemaid:i})),t.handleTestUser(a.divideDealList).then((function(e){a.divideDealList=e,t.setData(a),t.emit("reminderBar",a.showReminderBar||{})}))}))},handleTestUser:function(e){var t=this,a=(e=e&&Array.isArray(e)?e:[]).slice();return new Promise((function(e,i){0!==a.length?t.getTestEndNumber().then((function(t){if(t.open){var i=n.getUser().mobile;-1!==t.range.indexOf(+i.substr(-1))&&(a=a.sort((function(e,t){return e.dealList[0].recommendPersonNum-t.dealList[0].recommendPersonNum}))),e(a)}else e(a)})):e(a)}))},getTestEndNumber:function(){var e=this,t={open:!1,range:[]};return new Promise((function(a,n){i.db.collection("deal-abtest").doc("eca59888-9f53-480d-83f2-207e35ce2716").get().then((function(e){if(e.data){var i=e.data.end_digits||t;a(i)}else a(i)})).catch((function(i){a(t),e.page&&e.page.reportError&&e.page.reportError(i)}))}))},resetSnackChoose:function(){if(Object.keys(this.data.selectedMap).length){var e=this.data.upgradeListMap;Object.keys(e||{}).forEach((function(t){e[t].upgradeItems="0".repeat(e[t].upgradeItems.length)})),this.setData({upgradeListMap:e}),this.calPrice({},null,!0)}},showDealCouponModal:function(){this.setData({showDealCouponModal:!0}),this.page.stats("b_movie_obi227xs_mc",{movie_id:this.data.movieId,cinemaid:this.opts.cinemaId})}})}();
},{isPage:false,isComponent:false,currentFile:'pages/order/_snack-list.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/order/scripts/image.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e,t,i){return t in e?Object.defineProperty(e,t,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[t]=i,e}function t(e){if(Array.isArray(e)){for(var t=0,i=Array(e.length);t<e.length;t++)i[t]=e[t];return i}return Array.from(e)}function i(e){return new Promise((function(t,i){wx.getSetting({success:function(o){o.authSetting["scope.writePhotosAlbum"]?n(e).then((function(e){t(e)})):wx.authorize({scope:"scope.writePhotosAlbum",success:function(){n(e).then((function(e){t(e)}))},fail:function(e){wx.showModal({content:"检测到您未打开微信图片保存授权，开启授权即可保存图片",confirmText:"去开启",confirmColor:"#2FB922",success:function(t){t.confirm?wx.openSetting({success:function(t){t.authSetting["scope.writePhotosAlbum"]?wx.showToast({title:"获取权限成功，请再次点击图片保存到相册",icon:"none"}):i(e)}}):i(e)}})}})},fail:function(e){i(e)}})}))}function n(e){return wx.showLoading({title:"正在保存图片...",mask:!0}),new Promise((function(t,i){wx.saveImageToPhotosAlbum({filePath:e,success:function(e){wx.hideLoading(),t(e)},fail:function(e){wx.hideLoading(),i(e)}})}))}function o(e){return new Promise((function(t){wx.downloadFile({url:e,success:function(e){t(e.tempFilePath)}})}))}function r(e,t){var n=wx.createCanvasContext("save-image"),o=1244+x*c;n.drawImage(e,0,0,a(750),a(o)),n.drawImage(t,a(210),a(594+x*c),a(320),a(320)),n.draw(!0,(function(){wx.canvasToTempFilePath({x:0,y:0,width:750,height:o,destWidth:750,destHeight:o,canvasId:"save-image",success:function(e){i(e.tempFilePath).then((function(){wx.showToast({title:"已成功保存到相册",icon:"none"})})).catch((function(){wx.showToast({title:"保存失败，请确认相关权限已打开",icon:"none"})}))}})}))}var d=getApp(),a=d.rpx2px,h=d.px2rpx,c=46,x=-1;module.exports={saveImg:i,createImage:function(i){var n,o=this,r=i.movie,a=i.cinema,s=i.show,f=i.regionSeats,g=i.exchange,u=i.seats,l=s.displayRegionName?f[0].regionName:"",w=function(e){var t=e.regionSeats,i=e.show,n=[],o=[];x=-1;for(var r=wx.createCanvasContext("save-image"),d=0;d<t.length;d++){0!==d&&(x+=1,n.push({drawType:"text",x:268,y:416+x*c,zIndex:15,color:"#666",text:""+t[d].regionName,fontSize:26,textAlign:"left",id:13,width:59.8,height:c,lineHeight:c}));for(var a=t[d].sectionSeats,s=0;s<a.length;s++){x+=1;var f=268,g=a[s].list;i.displaySectionName&&(n.push({drawType:"text",x:f,y:416+x*c,zIndex:15,color:"#DDB860",text:""+a[s].sectionName,fontSize:26,textAlign:"left",fontWeight:"500",width:226,height:c,lineHeight:c}),f+=h(r.measureText(""+a[s].sectionName).width+h(13))),n.push({drawType:"text",x:f,y:416+x*c,zIndex:15,color:"#333",text:a[s].list[0].rowId+"排"+a[s].list[0].columnId+"座",fontSize:26,textAlign:"left",fontWeight:"500",width:226,height:c,lineHeight:c});for(var u=1;u<g.length;u++){var l=g[u],w=l.rowId,p=l.columnId;(f+=h(r.measureText(g[u-1].rowId+"排"+g[u-1].columnId+"座").width+h(15)))+h(r.measureText(w+"排"+p+"座").width)>650?(f=268,x+=1):268!==f&&(o.push({drawType:"rect",x:f,y:404+x*c,zIndex:15,backgroundColor:"#333",width:1,height:26}),f+=h(5)),n.push({drawType:"text",x:f,y:416+x*c,zIndex:15,color:"#333",text:w+"排"+p+"座",fontSize:26,textAlign:"left",fontWeight:"500",width:226,height:c,lineHeight:c})}}}return{seatsText:n,seatsRect:o}}(i),p=w.seatsText,y=w.seatsRect,m={width:750,height:1244+x*c,imgArr:[{drawType:"image",url:"https://obj.pipi.cn/festatic/common/image/fda63bf74f8fefa5c7acdbb2bf807275.png",x:24,y:176,width:702,height:24,zIndex:6,id:6},{drawType:"image",url:"https://obj.pipi.cn/festatic/common/image/48746bb42afeb86384415ce4350e11a4.png",x:24,y:460+x*c,width:702,height:50,zIndex:7,id:7},{drawType:"image",url:r.img,x:578,y:206,width:124,height:168,zIndex:11,borderRadius:15,id:11},{drawType:"image",url:"https://obj.pipi.cn/festatic/common/image/7d7336d6c383dc4ef9f088b587329cce.png",x:298,y:1158+x*c,width:156,height:45,zIndex:18,id:18}],rectArr:[{drawType:"rect",x:0,y:0,height:1244+x*c,width:750,zIndex:1,backgroundColor:r.backgroundColor,id:1},{drawType:"rect",x:24,y:42,height:300,width:702,zIndex:2,borderRadius:20,backgroundColor:"rgba(0,0,0,0.2)",id:2},{drawType:"rect",x:24,y:200,height:260+x*c,width:702,zIndex:5,backgroundColor:"#fff",id:5},{drawType:"rect",x:24,y:510+x*c,height:613,width:702,zIndex:6,backgroundColor:"#fff",borderBottomLeftRadius:20,borderBottomRightRadius:20,id:8}].concat(t(y)),textArr:[{drawType:"text",x:48,y:87,zIndex:3,color:"rgba(255,255,255,0.7)",text:a.name,fontSize:30,textAlign:"left",fontWeight:"500",id:3,width:52,height:30},{drawType:"text",x:48,y:132,zIndex:4,color:"rgba(255,255,255,0.7)",text:a.address,fontSize:26,textAlign:"left",id:4,width:138.2159423828125,height:26},{drawType:"text",x:48,y:298,zIndex:9,color:"#222",text:""+s.language+s.dim+" "+u.count+"张",fontSize:26,textAlign:"left",fontWeight:"400",id:9,width:68.24996948242188,height:26},{drawType:"text",x:48,y:248,zIndex:10,color:"#222",text:r.name,fontSize:40,textAlign:"left",fontWeight:"500",id:10,width:52,height:40},{drawType:"text",x:48,y:374,zIndex:12,color:"#666",text:s.showDateDesc,fontSize:26,textAlign:"left",id:12,width:57.26495361328125,height:26},{drawType:"text",x:48,y:417,zIndex:14,color:"#333",text:s.showStartTime+"~"+s.showEndTime,fontSize:30,textAlign:"left",fontWeight:"500",id:14,width:77.47988891601562,height:30},{drawType:"text",x:268,y:374,zIndex:13,color:"#666",text:u.hallName+" "+l,fontSize:26,textAlign:"left",id:13,width:59.79998779296875,height:26},{drawType:"text",x:206,y:566+x*c,zIndex:16,color:"#999",text:"请到影院内自助机或前台取票",fontSize:26,textAlign:"left",id:16,width:169,height:26}].concat(t(p))};g.codeList.length>1?(m.rectArr.push({drawType:"rect",x:64,y:940+x*c,height:138,width:622,zIndex:17,backgroundColor:"#fff",borderWidth:2,borderRadius:20,borderColor:"#e8e8e8",id:17}),m.textArr.push({drawType:"text",x:356,y:982+x*c,zIndex:19,color:"#666",text:""+g.codeList[0].codeValue,fontSize:26,fontWeight:"500",textAlign:"left",id:21,width:63.59590148925781,height:26},{drawType:"text",x:252,y:982+x*c,zIndex:19,color:"#666",text:g.codeList[0].codeName+"：",fontSize:26,fontWeight:"400",textAlign:"left",id:19,width:52,height:26},{drawType:"text",x:356,y:1036+x*c,zIndex:20,color:"#666",text:""+g.codeList[1].codeValue,fontSize:26,fontWeight:"400",textAlign:"left",id:20,width:52,height:26},{drawType:"text",x:252,y:1036+x*c,zIndex:20,color:"#666",text:g.codeList[1].codeName+"：",fontSize:26,fontWeight:"500",textAlign:"left",id:22,width:63.59590148925781,height:26})):(m.rectArr.push({drawType:"rect",x:64,y:950+x*c,height:89,width:622,zIndex:17,backgroundColor:"#fff",borderWidth:2,borderRadius:20,borderColor:"#e8e8e8",id:17}),m.textArr.push({drawType:"text",x:356,y:995+x*c,zIndex:19,color:"#666",text:""+g.codeList[0].codeValue,fontSize:26,fontWeight:"500",textAlign:"left",id:21,width:63.59590148925781,height:26},{drawType:"text",x:252,y:995+x*c,zIndex:19,color:"#666",text:g.codeList[0].codeName+"：",fontSize:26,fontWeight:"400",textAlign:"left",id:19,width:52,height:26})),r.eggsDesc&&(m.textArr.push((e(n={drawType:"text",x:234,y:300,zIndex:9,color:"#222",text:r.eggsDesc,fontSize:22,textAlign:"left"},"color","#936319"),e(n,"fontWeight","400"),e(n,"id",29),n)),m.rectArr.push({drawType:"rect",x:198,y:283,height:36,width:200,zIndex:6,backgroundColor:"#ffeedf",borderRadius:15,id:27}),m.imgArr.push({drawType:"image",url:"https://obj.pipi.cn/festatic/common/image/5b923df2662d6d96f140bd511f04486c.png",x:202,y:280,width:38,height:38,zIndex:18,id:28}));var z={activityId:"542E8028863C512B74F8827DBE2FE947",activityKey:"hqZBKKjUzjIJkREYbs3G8US87DsZJn3P",drawData:m};return d.request().post("/generateImage").header({"content-type":"application/json"}).proxyhost("rock").send(z).end().then((function(e){return e.body})).then(function(){var e=function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,i){return function n(o,r){try{var d=t[o](r),a=d.value}catch(e){return void i(e)}if(!d.done)return Promise.resolve(a).then((function(e){n("next",e)}),(function(e){n("throw",e)}));e(a)}("next")}))}}(regeneratorRuntime.mark((function e(t){var i;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!t.success){e.next=3;break}return i=1244+x*c,e.abrupt("return",{picHeight:i,url:t.data});case 3:return e.abrupt("return","");case 4:case"end":return e.stop()}}),e,o)})));return function(t){return e.apply(this,arguments)}}())},wxCanvasDraw:function(e,i){Promise.all([o(e),o("https://iwx.maoyan.com/qr?text="+i)]).then((function(e){r.apply(void 0,t(e))}))}}}();
},{isPage:false,isComponent:false,currentFile:'pages/order/scripts/image.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/order/scripts/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.checkBeforeAddOrder=function(){return new Promise((function(e){wx.checkBeforeAddOrder?wx.checkBeforeAddOrder({success:function(r){var t=r.data;e(t&&t.traceId?t.traceId:"")},fail:function(){e("")}}):e("")}))},exports.countDown=function(e,r,t){function o(){var o=Math.floor((e-Date.now())/1e3);if(o<0||isNaN(o))return clearInterval(n),t();r(("0"+Math.floor(o/3600)).slice(-2),("0"+Math.floor(o%3600/60)).slice(-2),("0"+o%60).slice(-2))}o();var n=setInterval(o,1e3);return function(){return clearInterval(n)}},exports.getFutureDateByMs=function(e){var r=new Date;return r.setMilliseconds(r.getMilliseconds()+e),r},exports.getTimeDeltaByMs=function(e){var r=Math.floor(e/1e3);return("0"+Math.floor(r/3600)).slice(-2)+":"+("0"+Math.floor(r%3600/60)).slice(-2)+":"+("0"+r%60).slice(-2)}}();
},{isPage:false,isComponent:false,currentFile:'pages/order/scripts/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/order/scripts/migrate.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("../../../components/toast/toast");module.exports={fetchMigrate:function(t){var n=getApp();return t?n.request().get("/order/v6/"+t+"/migrate.json").query({clientType:n.clientType,channelId:n.channelId}).header({token:n.$user.token,"content-type":"multipart/form-data"}).host("api").ta().end().then((function(t){var n=t.body.data||{},r=[];if(n.allow){for(var o=1;o<4;o++)r.push(n["explain"+o].replace(/\s/g,"，"));return{content:r}}return e.showToast(n.denyReason),{}})).catch((function(e){return e})):(e.showToast("网络异常，请稍后重试"),Promise.resolve({}))}}}();
},{isPage:false,isComponent:false,currentFile:'pages/order/scripts/migrate.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/order/scripts/order-modal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var o=getApp();module.exports={showModal:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"";o.emit("SHOW_MODAL",t,e,i)},hideModal:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"";o.emit("HIDE_MODAL",t,e,i)},removeModal:function(){o.off("SHOW_MODAL"),o.off("HIDE_MODAL")}}}();
},{isPage:false,isComponent:false,currentFile:'pages/order/scripts/order-modal.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/order/scripts/papay.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.queryPapay=function(){return e.request().get("/proxy/wxpapay/query").header({"x-host":"http://trade.pay.vip.sankuai.com"}).query({userId:e.$user.userId}).end().then((function(e){return e.body}))},exports.handlePapay=function(e,t,r){var s=JSON.parse(e);return s.success?this.toast("免密支付成功",1500,t):(this.stats("view","b_xun65q4w"),this.toast(s.errorType.msg,1500,r))};var e=getApp()}();
},{isPage:false,isComponent:false,currentFile:'pages/order/scripts/papay.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/order/scripts/share.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function s(s){var t=s.successInfo,e=s.totalStats,n=s.groupStats;e&&this.stats(e),t.shareTickets&&t.shareTickets instanceof Array&&t.shareTickets.length>0&&n&&this.stats(n)}function t(s){var t=s.bonusId,e=s.bonusCode,n=getApp(),o=n.$user.wxUserInfo.userInfo;n.request().post("/market/share/bonus/share.json").header({token:n.$user&&n.$user.token}).send({bonusId:t,bonusCode:e,nickName:o.nickName,avatarUrl:o.avatarUrl,channelId:n.channelId}).host("api").end().then((function(s){s.body&&s.body.success&&console.log("shareInfo push success!")})).catch((function(s){var t=n.page();t&&t.reportError(s)}))}getApp();module.exports=function(e){var n=this,o=e.bonusId,a=e.bonusCode,r=e.title,u=e.totalStats,c=e.groupStats,i=e.imageUrl,d=encodeURIComponent(r);return{title:r,path:"pages/bonus/result?from=friend&bonusId="+o+"&bonusCode="+a+"&title="+d,success:function(e){s.call(n,{successInfo:e,totalStats:u,groupStats:c}),t.call(n,{bonusId:o,bonusCode:a})},imageUrl:i=i||"https://p0.meituan.net/mmdb/52250e1d71c47f75b789b956383550c8104382.png"}}}();
},{isPage:false,isComponent:false,currentFile:'pages/order/scripts/share.js'});