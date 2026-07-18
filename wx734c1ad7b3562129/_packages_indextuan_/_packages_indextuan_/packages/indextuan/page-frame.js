     var __subPageFrameStartTime__ = __subPageFrameStartTime__ || Date.now();      var __webviewId__ = __webviewId__;      var __wxAppCode__= __wxAppCode__ || {};      var __WXML_GLOBAL__= __WXML_GLOBAL__ || {entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};      var __vd_version_info__=__vd_version_info__||{};      
     /*v0.5vv_20211229_syb_scopedata*/window.__wcc_version__='v0.5vv_20211229_syb_scopedata';window.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx14=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx14:"+m)}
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

function _gv( )
{if( typeof( window.__webview_engine_version__) == 'undefined' ) return 0.0;
return window.__webview_engine_version__;}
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
var z=__WXML_GLOBAL__.ops_set.$gwx14 || [];
function gz$gwx14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_1)return __WXML_GLOBAL__.ops_cached.$gwx14_1
__WXML_GLOBAL__.ops_cached.$gwx14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([3,'tuanMainTitle'])
Z([a,[3,'最低可享'],[[7],[3,'minDiscount']],[3,'折优惠']])
Z([[7],[3,'listView']])
Z([3,'tryAgain'])
Z([3,'onPageExceptionTap'])
Z([3,'list-card'])
Z([3,'tuan'])
Z([[7],[3,'list']])
Z([3,'index'])
Z([3,'tuanItem'])
Z([3,'navShopDetail'])
Z([3,'poiInfo'])
Z([[6],[[7],[3,'tuan']],[3,'shopId']])
Z([[6],[[7],[3,'tuan']],[3,'shopUuid']])
Z([3,'poiInfoLeft'])
Z([3,'vendor-icon margin-right-10'])
Z([3,'poiName'])
Z([a,[[6],[[7],[3,'tuan']],[3,'shopName']]])
Z([3,'poiInfoRight'])
Z([3,'poiDistance margin-right-10'])
Z([a,[[6],[[7],[3,'tuan']],[3,'distance']]])
Z([3,'right-icon'])
Z([3,'navTuanDetail'])
Z([3,'poiDetail'])
Z([[6],[[7],[3,'tuan']],[3,'campaignId']])
Z([[6],[[7],[3,'tuan']],[3,'dealId']])
Z(z[13])
Z(z[14])
Z([3,'poiImageItemWrap'])
Z([3,'poiImageItem'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'tuan']],[3,'image']])
Z([3,'poiCotent'])
Z([3,'tuanTitle'])
Z([a,[[6],[[7],[3,'tuan']],[3,'title']]])
Z([3,'tuanPriceInfo'])
Z([3,'tuanDiscountInfo'])
Z([a,[3,'tuanRequiredNum '],[[2,'?:'],[[6],[[7],[3,'tuan']],[3,'discount']],[1,'next'],[1,'']]])
Z([a,[3,'\n                                            '],[[6],[[7],[3,'tuan']],[3,'ptNumber']],[3,'\n                                        ']])
Z([[6],[[7],[3,'tuan']],[3,'discount']])
Z([3,'tuanDiscount'])
Z([a,z[39][1],[[6],[[7],[3,'tuan']],[3,'discount']],z[39][3]])
Z([3,'tuanCurrentPrice'])
Z([3,'unit'])
Z([3,'¥'])
Z([a,z[39][3],[[6],[[7],[3,'tuan']],[3,'ptPrice']],[3,'\n                                    ']])
Z([3,'tuanPurchaseNumWrap'])
Z([3,'tuanOriginalPrice'])
Z([3,'\n                                        单独买\n                                        '])
Z(z[44])
Z(z[45])
Z([a,z[39][3],[[6],[[7],[3,'tuan']],[3,'singlePrice']],z[46][3]])
Z([3,'tuanPurchaseNum'])
Z([a,[[6],[[7],[3,'tuan']],[3,'ptOrderCount']]])
})(__WXML_GLOBAL__.ops_cached.$gwx14_1);return __WXML_GLOBAL__.ops_cached.$gwx14_1
}
__WXML_GLOBAL__.ops_set.$gwx14=z;
__WXML_GLOBAL__.ops_init.$gwx14=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./packages/indextuan/pages/tuan/tuan.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',1,e,s,gg)
var oD=_oz(z,2,e,s,gg)
_(xC,oD)
_(oB,xC)
var fE=_n('view')
var cF=_mz(z,'list-view',['listview',3,'onexception',1,'ontryagain',2],[],e,s,gg)
var hG=_n('view')
_rz(z,hG,'slot',6,e,s,gg)
var oH=_v()
_(hG,oH)
var cI=function(lK,oJ,aL,gg){
var eN=_n('view')
_rz(z,eN,'class',10,lK,oJ,gg)
var bO=_mz(z,'view',['bindtap',11,'class',1,'data-shopid',2,'data-shopuuid',3],[],lK,oJ,gg)
var oP=_n('view')
_rz(z,oP,'class',15,lK,oJ,gg)
var xQ=_n('view')
_rz(z,xQ,'class',16,lK,oJ,gg)
_(oP,xQ)
var oR=_n('view')
_rz(z,oR,'class',17,lK,oJ,gg)
var fS=_oz(z,18,lK,oJ,gg)
_(oR,fS)
_(oP,oR)
_(bO,oP)
var cT=_n('view')
_rz(z,cT,'class',19,lK,oJ,gg)
var hU=_n('view')
_rz(z,hU,'class',20,lK,oJ,gg)
var oV=_oz(z,21,lK,oJ,gg)
_(hU,oV)
_(cT,hU)
var cW=_n('view')
_rz(z,cW,'class',22,lK,oJ,gg)
_(cT,cW)
_(bO,cT)
_(eN,bO)
var oX=_mz(z,'view',['bindtap',23,'class',1,'data-campaignid',2,'data-dealgroupid',3,'data-shopid',4,'data-shopuuid',5],[],lK,oJ,gg)
var lY=_n('view')
_rz(z,lY,'class',29,lK,oJ,gg)
var aZ=_mz(z,'mina-image',['class',30,'mode',1,'src',2],[],lK,oJ,gg)
_(lY,aZ)
_(oX,lY)
var t1=_n('view')
_rz(z,t1,'class',33,lK,oJ,gg)
var e2=_n('view')
_rz(z,e2,'class',34,lK,oJ,gg)
var b3=_oz(z,35,lK,oJ,gg)
_(e2,b3)
_(t1,e2)
var o4=_n('view')
_rz(z,o4,'class',36,lK,oJ,gg)
var x5=_n('view')
_rz(z,x5,'class',37,lK,oJ,gg)
var f7=_n('view')
_rz(z,f7,'class',38,lK,oJ,gg)
var c8=_oz(z,39,lK,oJ,gg)
_(f7,c8)
_(x5,f7)
var o6=_v()
_(x5,o6)
if(_oz(z,40,lK,oJ,gg)){o6.wxVkey=1
var h9=_n('view')
_rz(z,h9,'class',41,lK,oJ,gg)
var o0=_oz(z,42,lK,oJ,gg)
_(h9,o0)
_(o6,h9)
}
o6.wxXCkey=1
_(o4,x5)
var cAB=_n('view')
_rz(z,cAB,'class',43,lK,oJ,gg)
var oBB=_n('view')
_rz(z,oBB,'class',44,lK,oJ,gg)
var lCB=_oz(z,45,lK,oJ,gg)
_(oBB,lCB)
_(cAB,oBB)
var aDB=_oz(z,46,lK,oJ,gg)
_(cAB,aDB)
_(o4,cAB)
_(t1,o4)
var tEB=_n('view')
_rz(z,tEB,'class',47,lK,oJ,gg)
var eFB=_n('view')
_rz(z,eFB,'class',48,lK,oJ,gg)
var bGB=_oz(z,49,lK,oJ,gg)
_(eFB,bGB)
var oHB=_n('view')
_rz(z,oHB,'class',50,lK,oJ,gg)
var xIB=_oz(z,51,lK,oJ,gg)
_(oHB,xIB)
_(eFB,oHB)
var oJB=_oz(z,52,lK,oJ,gg)
_(eFB,oJB)
_(tEB,eFB)
var fKB=_n('view')
_rz(z,fKB,'class',53,lK,oJ,gg)
var cLB=_oz(z,54,lK,oJ,gg)
_(fKB,cLB)
_(tEB,fKB)
_(t1,tEB)
_(oX,t1)
_(eN,oX)
_(aL,eN)
return aL
}
oH.wxXCkey=4
_2z(z,8,cI,e,s,gg,oH,'tuan','index','index')
_(cF,hG)
_(fE,cF)
_(oB,fE)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
window.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(window.__webview_engine_version__)!='undefined'&&window.__webview_engine_version__+1e-6>=0.02+1e-6&&window.__mergeData__)
{
env=window.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(window.__webview_engine_version__)=='undefined'|| window.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
return root;
}
}
}
 
     var BASE_DEVICE_WIDTH = 750;
var isIOS=navigator.userAgent.match("iPhone");
var deviceWidth = window.screen.width || 375;
var deviceDPR = window.devicePixelRatio || 2;
var checkDeviceWidth = window.__checkDeviceWidth__ || function() {
var newDeviceWidth = window.screen.width || 375
var newDeviceDPR = window.devicePixelRatio || 2
var newDeviceHeight = window.screen.height || 375
if (window.screen.orientation && /^landscape/.test(window.screen.orientation.type || '')) newDeviceWidth = newDeviceHeight
if (newDeviceWidth !== deviceWidth || newDeviceDPR !== deviceDPR) {
deviceWidth = newDeviceWidth
deviceDPR = newDeviceDPR
}
}
checkDeviceWidth()
var eps = 1e-4;
var transformRPX = window.__transformRpx__ || function(number, newDeviceWidth) {
if ( number === 0 ) return 0;
number = number / BASE_DEVICE_WIDTH * ( newDeviceWidth || deviceWidth );
number = Math.floor(number + eps);
if (number === 0) {
if (deviceDPR === 1 || !isIOS) {
return 1;
} else {
return 0.5;
}
}
return number;
}
window.__rpxRecalculatingFuncs__ = window.__rpxRecalculatingFuncs__ || [];
var __COMMON_STYLESHEETS__ = __COMMON_STYLESHEETS__||{}

var setCssToHead = function(file, _xcInvalid, info) {
var Ca = {};
var css_id;
var info = info || {};
var _C = __COMMON_STYLESHEETS__
function makeup(file, opt) {
var _n = typeof(file) === "string";
if ( _n && Ca.hasOwnProperty(file)) return "";
if ( _n ) Ca[file] = 1;
var ex = _n ? _C[file] : file;
var res="";
for (var i = ex.length - 1; i >= 0; i--) {
var content = ex[i];
if (typeof(content) === "object")
{
var op = content[0];
if ( op == 0 )
res = transformRPX(content[1], opt.deviceWidth) + (window.__convertRpxToVw__ ? "vw" : "px") + res;
else if ( op == 1)
res = opt.suffix + res;
else if ( op == 2 )
res = makeup(content[1], opt) + res;
}
else
res = content + res
}
return res;
}
var styleSheetManager = window.__styleSheetManager2__
var rewritor = function(suffix, opt, style){
opt = opt || {};
suffix = suffix || "";
opt.suffix = suffix;
if ( opt.allowIllegalSelector != undefined && _xcInvalid != undefined )
{
if ( opt.allowIllegalSelector )
console.warn( "For developer:" + _xcInvalid );
else
{
console.error( _xcInvalid );
}
}
Ca={};
css = makeup(file, opt);
if (styleSheetManager) {
var key = (info.path || Math.random()) + ':' + suffix
if (!style) {
styleSheetManager.addItem(key, info.path);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, true);
});
}
styleSheetManager.setCss(key, css);
return;
}
if ( !style )
{
var head = document.head || document.getElementsByTagName('head')[0];
style = document.createElement('style');
style.type = 'text/css';
style.setAttribute( "wxss:path", info.path );
head.appendChild(style);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, style);
});
}
if (style.styleSheet) {
style.styleSheet.cssText = css;
} else {
if ( style.childNodes.length == 0 )
style.appendChild(document.createTextNode(css));
else
style.childNodes[0].nodeValue = css;
}
}
return rewritor;
}
setCssToHead(["[is\x3d\x22packages/dpmapp-gc-case/react-native/MRNComponents/ActivityIndicator/index\x22]{align-items:center;display:flex;justify-content:center}\n[is\x3d\x22packages/dpmapp-gc-deal/react-native/MRNComponents/ActivityIndicator/index\x22]{align-items:center;display:flex;justify-content:center}\n[is\x3d\x22packages/dpmapp-gc-dealdetail/react-native/MRNComponents/ActivityIndicator/index\x22]{align-items:center;display:flex;justify-content:center}\n[is\x3d\x22packages/dpmapp-gc-submitorder/react-native/MRNComponents/ActivityIndicator/index\x22]{align-items:center;display:flex;justify-content:center}\n[is\x3d\x22packages/msdeal/pages/npm/_hfe/max-imagebackground_4.0.2/lib/miniapp-wechat/index\x22]{-webkit-box-align:stretch;-webkit-box-direction:normal;-webkit-box-orient:vertical;align-items:stretch;border:0 solid #000;box-sizing:border-box;display:flex;flex-basis:auto;flex-direction:column;flex-shrink:0;margin:0;min-height:0;min-width:0;padding:0;z-index:0}\n[is\x3d\x22packages/msdeal/pages/npm/_max/mbc-animate-view_0.0.7/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22packages/msdeal/pages/npm/_max/mbc-pan-view_1.0.0/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22packages/msdeal/pages/npm/_max/mbc-scrollpicker_2.0.0/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22packages/msdeal/pages/npm/_max/mbc-sensor_0.0.6/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22packages/oversea-hotel/pages/npm/_max/mbc-animate-view_0.0.3/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22packages/oversea-hotel/pages/npm/_max/mbc-sensor_0.0.6/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22packages/rankings/components/mtd-mp/icon/index\x22]{align-items:center;display:inline-flex;justify-content:center}\n[is\x3d\x22packages/rankings/components/mtd-mp/loading/index\x22]{font-size:0;line-height:1}\n[is\x3d\x22packages/ticketOrderDetail/npm/_hfe/max-image_4.1.0/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22packages/ticketOrderDetail/npm/_hfe/max-imagebackground_4.0.2/lib/miniapp-wechat/index\x22]{-webkit-box-align:stretch;-webkit-box-direction:normal;-webkit-box-orient:vertical;align-items:stretch;border:0 solid #000;box-sizing:border-box;display:flex;flex-basis:auto;flex-direction:column;flex-shrink:0;margin:0;min-height:0;min-width:0;padding:0;z-index:0}\n[is\x3d\x22packages/ticketOrderDetail/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n",])();setCssToHead([],undefined,{path:"./packages/indextuan/app.wxss"})(); 
     		__wxAppCode__['packages/indextuan/pages/tuan/tuan.wxss'] = setCssToHead([".",[1],"margin-right-10{margin-right:",[0,10],"}\n.",[1],"container{background:#f0f0f0}\n.",[1],"tuanMainTitle{background:#fff;color:#777;font-family:PingFangSC-Regular;font-size:",[0,28],";height:",[0,40],";letter-spacing:",[0,.31],";padding-bottom:",[0,10],";position:relative;text-align:center;vertical-align:middle;width:100%;z-index:5}\n.",[1],"tuanItem{background:#fff;box-sizing:border-box;height:",[0,246],";margin-top:",[0,10],";padding:",[0,20]," ",[0,30],"}\n.",[1],"poiInfo{display:flex;flex-direction:row;height:",[0,37],";justify-content:space-between;margin-bottom:",[0,20],";padding-bottom:",[0,13],";position:relative}\n.",[1],"poiInfo:before{border-bottom:1px solid #e1e1e1;bottom:0;content:\x22\x22;left:0;position:absolute;transform:scale(.5);transform-origin:0 0;width:200%}\n.",[1],"poiInfoLeft{align-items:center;display:flex;flex:1;flex-direction:row;justify-content:flex-start;overflow:hidden}\n.",[1],"vendor-icon{background-image:url(\x22data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAAAXNSR0IArs4c6QAAAt5JREFUaAXtWD2LFEEQvZ11NRGMhDsD4dBAODTZZFGMTFQQwVSjZT8yUTATURD/gMHBfrA/wOBAFDHQ/AIjQTFQlAs8AwPFyJv98L2la2h6um9dht52pQeGqq5+1fWqumeme1ZW4hUrECsQKxCyAiVX8G63u4G+h5PJpAa55sJ5tu+WSqVtxLjXarXe2WJZE+j1epfH4/EWHA7ZnALYfidJcq3ZbL4wY+cS6HQ6RwD6gHvVBAduf0P8U+12+6fO44DeoI4pO49lI+Q/lcvli41G46OJW0S73++fHI1GLxHrBO5VcoN8rsdO9IbST4sNDk9CkScHxiYH4QOZcRNbLgFUP1v30PcEGErqHHRuwieXgHQsi4wJhJ6pOANxBgpWIC6hggUs7B5noHAJCw6Q28zNOx4+7wm231fph+3uU+xdxvuNMS9+v7HYV3gJYcd4A6S2eFOfFXBe/KzxbAn80pxmnsRw8DkneF0Xmyl1jK6bOK2tc9C5TSG5BLAEvogz9JroLqljdN0HHqeyz+a4uQSwFF4BlBII/QzOxtdNJ2mzjxhpe8anmLHXEktkLgEe2VDJgQBAatOWhCK/KTiRvvDkZB4nGTN3JqZxMBgcTdP0DdTjbPPCAG9Bjn8IqNdYberq2lHSJ76KBL5LQJHWBNiJCm+AJP8CZKTEyZA7lUrl0nA4LPnE1+v190bcaTO3hASk/sNUUe0ObNNnQvqUTFVflYP7xhuxs6ZzBjIEFP5qwRvgAh6iddr5NuADZVuT7PeNZ4z/5nLOAKr4CFnexP0Ylb4bIuO/4eB8BrC+74D0YSVD8OfbbiYHZwJ4oxwka5EhMpDYIm0cnAnYwP+iLSYQelaWfgacJzK8Afbk4cHr7EHISpOLK74zAThwM3dWOd53DbAgO7lYL+cSwnbhNjL/YfVaoFFxuOUK6fwS0wFLZw2JXMG+55hrAJ92xP6K2M+wE9j1GSeOHSuwzBX4A7sKbHZzEiMvAAAAAElFTkSuQmCC\x22);background-size:cover;height:",[0,32],";width:",[0,32],"}\n.",[1],"poiName{color:#111;flex:1;font-family:PingFangSC-Regular;font-size:",[0,26],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"poiInfoRight{align-items:center;display:flex;flex-direction:row;justify-content:flex-end}\n.",[1],"poiDistance{color:#777;font-family:PingFangSC-Regular;font-size:",[0,26],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"right-icon{background-image:url(\x22data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAASCAYAAACJgPRIAAAAAXNSR0IArs4c6QAAAVRJREFUKBV1kbFLhHAUx/39FIWgoamoqfmmRiMiUdOGaLmxhoaDluh/uK2hv+CGoMamikg0MXAL4aChKWgKOnApEEoU+77O33Ge9EDfe9/38b3f78k8z+szxvYlSTpxHOcWvmUcSq+qqlU8V0EQbLUICAQN6oJWluU1wLVZkKED833/Ap5GShg9Qrzhuu6rgDnESlXVQ/h7EgEsIvajKFoSEBNBkiRzaZo+INdr7VmW5U3btj8nEBXiOF7IsixG2KnBWNO07QZEhTAMV4qieMLYZco552d0u4aZpvkO4VSIgA9aUF2cFxD5FkTj8PWRgHDTy8aZ/jv4pBOtADe7QwdxM1rBrmEY33+dsDglz/MbjNmhMRjxhgWvA/ignKPAAJxPASNFUWwBECTrut6HP6YE9oURtmVZL+N0/KYz9WrhB8AefsNwGqCYoAGdAU8XwCOJs/YLJZWG9yRlpVkAAAAASUVORK5CYII\x3d\x22);background-repeat:no-repeat;background-size:contain;height:",[0,18],";width:",[0,9],"}\n.",[1],"poiDetail{display:flex;flex-direction:row}\n.",[1],"poiImageItemWrap{flex-basis:",[0,136],";margin-right:",[0,20],"}\n.",[1],"poiImageItem{background-image:url(\x22data:image/png;base64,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\x3d\x3d\x22);background-repeat:no-repeat;background-size:contain;display:block;height:",[0,136],";width:",[0,136],"}\n.",[1],"poiCotent{display:flex;flex-direction:column;flex-shrink:1;flex:1}\n.",[1],"tuanTitle{color:#333;font-family:PingFangSC-Semibold;font-size:",[0,32],";margin-bottom:3px;overflow:hidden;text-align:left;text-overflow:ellipsis;white-space:nowrap;width:",[0,560],"}\n.",[1],"tuanPriceInfo{height:",[0,45],";margin-bottom:3px}\n.",[1],"tuanDiscountInfo,.",[1],"tuanPriceInfo{align-items:center;display:flex;flex-direction:row}\n.",[1],"tuanDiscountInfo{box-sizing:border-box;color:#f63;font-size:",[0,22],";justify-items:center;line-height:",[0,24],";margin-right:",[0,16],";padding:",[0,6]," ",[0,12],";position:relative}\n.",[1],"tuanDiscountInfo:before{border:1px solid rgba(255,102,51,.4);border-radius:",[0,4],";box-sizing:border-box;content:\x22\x22;height:200%;left:0;pointer-events:none;position:absolute;top:0;transform:scale(.5);transform-origin:0 0;width:200%}\n.",[1],"tuanRequiredNum{position:relative}\n.",[1],"next{padding-right:",[0,10],"}\n.",[1],"next:before{border-right:1px solid #f63;content:\x22\x22;height:200%;left:0;position:absolute;top:0;transform:scale(.5);transform-origin:0 0;width:200%}\n.",[1],"tuanDiscount{box-sizing:border-box;padding-left:",[0,10],"}\n.",[1],"tuanCurrentPrice{color:#f63;display:flex;flex-direction:row;font-family:PingFangSC-Medium;font-size:",[0,32],";height:",[0,45],"}\n.",[1],"tuanPurchaseNumWrap{color:#777;display:flex;flex-direction:row;font-family:PingFangSC-Regular;font-size:",[0,26],";justify-content:space-between;margin-right:",[0,30],";text-align:left}\n.",[1],"tuanOriginalPrice{display:flex;flex:1;flex-direction:row}\n.",[1],"tuanPurchaseNum{align-self:flex-end}\n.",[1],"unit{margin-right:",[0,4],"}\n",],undefined,{path:"./packages/indextuan/pages/tuan/tuan.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/indextuan/pages/tuan/tuan.wxml'] = [ $gwx14, './packages/indextuan/pages/tuan/tuan.wxml' ];
		else __wxAppCode__['packages/indextuan/pages/tuan/tuan.wxml'] = $gwx14( './packages/indextuan/pages/tuan/tuan.wxml' );
		 
     ;var __subPageFrameEndTime__ = Date.now() 	 