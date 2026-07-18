     var __subPageFrameStartTime__ = __subPageFrameStartTime__ || Date.now();      var __webviewId__ = __webviewId__;      var __wxAppCode__= __wxAppCode__ || {};      var __WXML_GLOBAL__= __WXML_GLOBAL__ || {entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};      var __vd_version_info__=__vd_version_info__||{};      
     /*v0.5vv_20211229_syb_scopedata*/window.__wcc_version__='v0.5vv_20211229_syb_scopedata';window.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx20=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx20:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx20 || [];
function gz$gwx20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_1)return __WXML_GLOBAL__.ops_cached.$gwx20_1
__WXML_GLOBAL__.ops_cached.$gwx20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'$AF0'])
Z([[7],[3,'cls']])
Z([[7],[3,'anonymousState__temp']])
Z([3,'b-inspiration-gift-product-item-img-wrap'])
Z([[7],[3,'anonymousState__temp2']])
Z([[7],[3,'$compid__2688']])
Z([[2,'!'],[[7],[3,'hasStock']]])
Z([3,'b-inspiration-gift-product-item-no-stock-wrap'])
Z([3,'b-inspiration-gift-product-item-no-stock-bg'])
Z([3,'b-inspiration-gift-product-item-no-stock-label'])
Z([3,'已售罄'])
Z([3,'b-inspiration-gift-product-item-bottom-wrapper'])
Z([3,'b-inspiration-gift-product-item-name'])
Z([a,[[7],[3,'name']]])
Z([[2,'>'],[[6],[[7],[3,'tags']],[3,'length']],[1,0]])
Z([3,'c-product-item-info-activity'])
Z([3,'_anonIdx2'])
Z([3,'tag'])
Z([[7],[3,'tags']])
Z(z[18])
Z([3,'c-activiy-name'])
Z([a,[[7],[3,'tag']]])
Z([3,'b-inspiration-gift-product-item-price-wrap'])
Z([3,'b-inspiration-gift-unit'])
Z([3,'b-inspiration-gift-product-item-price-unit'])
Z([a,[1,'¥']])
Z([3,'b-inspiration-gift-product-item-price'])
Z([a,[[2,'+'],[1,''],[[7],[3,'price']]]])
Z([[7],[3,'anonymousState__temp4']])
Z([3,'b-inspiration-gift-product-item-peoples'])
Z([a,[[2,'+'],[[7],[3,'itemSalesVolume']],[1,'人已购买']]])
Z([3,'b-inspiration-gift-product-add'])
Z([[7],[3,'addImg']])
})(__WXML_GLOBAL__.ops_cached.$gwx20_1);return __WXML_GLOBAL__.ops_cached.$gwx20_1
}
function gz$gwx20_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_2)return __WXML_GLOBAL__.ops_cached.$gwx20_2
__WXML_GLOBAL__.ops_cached.$gwx20_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'$AF0'])
Z([3,'c-product-item-hor'])
Z([3,'c-product-item-img-hor-wrap'])
Z([3,'c-product-item-img-hor'])
Z([3,'aspectFill'])
Z([[7],[3,'thumbnail']])
Z([[2,'!'],[[7],[3,'hasStock']]])
Z([3,'c-product-item-no-stock-wrap-hor'])
Z([3,'c-product-item-no-stock-bg-hor'])
Z([3,'.c-product-item-no-stock-label-hor'])
Z([3,'已售罄'])
Z([3,'c-product-item-right-hor'])
Z([3,'c-product-item-name-hor line-two'])
Z([a,[[7],[3,'name']]])
Z([3,'c-product-item-price-wrap-hor'])
Z([3,'c-product-item__info'])
Z([3,'c-product-item__info_price'])
Z([3,'c-product-item-price-hor-unit'])
Z([a,[1,'¥']])
Z([3,'c-product-item-price-hor'])
Z([a,[[2,'+'],[1,''],[[7],[3,'price']]]])
Z([[7],[3,'anonymousState__temp']])
Z([3,'c-product-item-peoples-hor'])
Z([a,[[2,'+'],[[7],[3,'itemSalesVolume']],[1,'人已购买']]])
Z([[2,'>'],[[6],[[7],[3,'tags']],[3,'length']],[1,0]])
Z([3,'c-product-item-info-activity'])
Z([3,'_anonIdx2'])
Z([3,'tag'])
Z([[7],[3,'tags']])
Z(z[28])
Z([3,'c-activiy-name'])
Z([a,[[7],[3,'tag']]])
Z([3,'c-product-add-hor'])
Z([[7],[3,'addImg']])
})(__WXML_GLOBAL__.ops_cached.$gwx20_2);return __WXML_GLOBAL__.ops_cached.$gwx20_2
}
function gz$gwx20_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_3)return __WXML_GLOBAL__.ops_cached.$gwx20_3
__WXML_GLOBAL__.ops_cached.$gwx20_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'b-mall-fusion-banner-wrap'])
Z([[7],[3,'anonymousState__temp']])
Z([1,true])
Z([3,'$AF0'])
Z(z[3])
Z([3,'b-mall-fusion-banner-body'])
Z([1,3000])
Z([[7],[3,'anonymousState__temp2']])
Z([3,'index'])
Z([3,'dt'])
Z([[7],[3,'loopArray1001']])
Z([3,'src'])
Z([[6],[[7],[3,'dt']],[3,'$compid__2693']])
Z([[2,'>'],[[6],[[7],[3,'data']],[3,'length']],[1,1]])
Z([3,'b-mall-fusion-banner-indicator'])
Z([[7],[3,'anonymousState__temp5']])
})(__WXML_GLOBAL__.ops_cached.$gwx20_3);return __WXML_GLOBAL__.ops_cached.$gwx20_3
}
function gz$gwx20_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_4)return __WXML_GLOBAL__.ops_cached.$gwx20_4
__WXML_GLOBAL__.ops_cached.$gwx20_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'b-magic-cube-wrap'])
Z([[7],[3,'anonymousState__temp']])
Z([3,'idx'])
Z([3,'dt'])
Z([[7],[3,'loopArray999']])
Z([3,'$LS__temp3'])
Z([3,'$AF0'])
Z([3,'b-magic-cube-item'])
Z([[6],[[7],[3,'dt']],[3,'_$indexKey']])
Z([3,'this'])
Z([[6],[[7],[3,'dt']],[3,'$LS__temp5']])
Z([[6],[[7],[3,'dt']],[3,'$compid__2692']])
})(__WXML_GLOBAL__.ops_cached.$gwx20_4);return __WXML_GLOBAL__.ops_cached.$gwx20_4
}
function gz$gwx20_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_5)return __WXML_GLOBAL__.ops_cached.$gwx20_5
__WXML_GLOBAL__.ops_cached.$gwx20_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'b-mall-component-a-wrap'])
Z([[7],[3,'anonymousState__temp']])
Z([[2,'&&'],[[7],[3,'publicPicUrl']],[[2,'>'],[[6],[[7],[3,'publicPicUrl']],[3,'length']],[1,0]]])
Z([3,'b-mall-component-a-top-img'])
Z([3,'aspectFill'])
Z([[7],[3,'publicPicUrl']])
Z([[7],[3,'anonymousState__temp2']])
Z([3,'b-mall-component-a-bottom'])
Z([3,'idx'])
Z([3,'md'])
Z([[7],[3,'loopArray998']])
Z([3,'name'])
Z([3,'$AF0'])
Z([3,'b-mall-component-a-bottom-item'])
Z([[6],[[7],[3,'md']],[3,'_$indexKey']])
Z([3,'this'])
Z([[6],[[7],[3,'md']],[3,'$LS__temp4']])
Z([[2,'!=='],[[7],[3,'idx']],[[2,'-'],[[6],[[7],[3,'data']],[3,'length']],[1,1]]])
Z([3,'b-mall-component-a-line'])
Z([3,'b-mall-component-a-bottom-item-img-wrap'])
Z([[6],[[7],[3,'md']],[3,'$LS__temp6']])
Z([[6],[[7],[3,'md']],[3,'hasNoStock']])
Z([3,'b-mall-component-a-bottom-item-sold-out-wrap'])
Z([3,'b-mall-component-a-bottom-item-sold-out-bg'])
Z([3,'b-mall-component-a-bottom-item-sold-out-title'])
Z([a,[[6],[[7],[3,'md']],[3,'$LS__temp8']]])
Z([3,'b-mall-component-a-bottom-item-img'])
Z(z[5])
Z([[6],[[7],[3,'md']],[3,'thumbnail']])
Z([[6],[[7],[3,'md']],[3,'$LS__temp10']])
Z([3,'b-mall-component-a-bottom-item-name-wrap'])
Z([3,'b-mall-component-a-bottom-item-name'])
Z([a,[[6],[[7],[3,'md']],[3,'name']]])
Z([[2,'>'],[[6],[[6],[[7],[3,'md']],[3,'tags']],[3,'length']],[1,0]])
Z([3,'c-product-item-info-activity'])
Z([3,'_anonIdx2'])
Z([3,'tag'])
Z([[6],[[7],[3,'md']],[3,'tags']])
Z(z[37])
Z([3,'c-activiy-name'])
Z([a,[[7],[3,'tag']]])
Z([3,'b-mall-component-a-bottom-item-price-wrap'])
Z([3,'b-mall-component-a-bottom-item-price-w'])
Z([3,'b-mall-component-a-bottom-item-price-unit'])
Z([a,[1,'¥']])
Z([3,'b-mall-component-a-bottom-item-price'])
Z([a,[[2,'+'],[1,''],[[6],[[7],[3,'md']],[3,'price']]]])
Z([[2,'==='],[[6],[[7],[3,'dict']],[[7],[3,'display']]],[1,2]])
Z([3,'b-mall-component-a-bottom-item-product-add'])
Z([[6],[[7],[3,'md']],[3,'addImg']])
})(__WXML_GLOBAL__.ops_cached.$gwx20_5);return __WXML_GLOBAL__.ops_cached.$gwx20_5
}
function gz$gwx20_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_6)return __WXML_GLOBAL__.ops_cached.$gwx20_6
__WXML_GLOBAL__.ops_cached.$gwx20_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'b-mall-component-b-wrap'])
Z([[7],[3,'anonymousState__temp']])
Z([3,'idx'])
Z([3,'dt'])
Z([[7],[3,'loopArray997']])
Z([3,'itemNo'])
Z([3,'$AF0'])
Z([[6],[[7],[3,'dt']],[3,'cls']])
Z([[6],[[7],[3,'dt']],[3,'_$indexKey']])
Z([3,'this'])
Z([3,'b-mall-component-b-top'])
Z([3,'b-mall-component-b-top-img'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'dt']],[3,'bannerUrl']])
Z([[6],[[7],[3,'dt']],[3,'$LS__temp3']])
Z([3,'b-mall-component-b-bottom'])
Z([3,'b-mall-component-b-bottom-left'])
Z([3,'b-mall-component-b-bottom-wrap'])
Z([3,'b-mall-component-b-bottom-left-name'])
Z([a,[[6],[[7],[3,'dt']],[3,'name']]])
Z([3,'b-mall-component-b-bottom-right-price-unit'])
Z([a,[1,'¥']])
Z([3,'b-mall-component-b-bottom-right-price'])
Z([a,[[2,'+'],[1,''],[[6],[[7],[3,'dt']],[3,'price']]]])
Z([[2,'>'],[[6],[[6],[[7],[3,'dt']],[3,'tags']],[3,'length']],[1,0]])
Z([3,'c-product-item-info-activity'])
Z([3,'_anonIdx2'])
Z([3,'tag'])
Z([[6],[[7],[3,'dt']],[3,'tags']])
Z(z[28])
Z([3,'c-activiy-name'])
Z([a,[[7],[3,'tag']]])
Z([3,'b-mall-component-b-bottom-right'])
Z([[6],[[7],[3,'dt']],[3,'btnCls']])
Z([3,'b-mall-component-b-bottom-right-btn-title'])
Z([a,[[6],[[7],[3,'dt']],[3,'btnTitle']]])
})(__WXML_GLOBAL__.ops_cached.$gwx20_6);return __WXML_GLOBAL__.ops_cached.$gwx20_6
}
function gz$gwx20_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_7)return __WXML_GLOBAL__.ops_cached.$gwx20_7
__WXML_GLOBAL__.ops_cached.$gwx20_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'b-mall-component-c-list'])
Z([[7],[3,'anonymousState__temp']])
Z([[2,'&&'],[[7],[3,'publicPicUrl']],[[2,'>'],[[6],[[7],[3,'publicPicUrl']],[3,'length']],[1,0]]])
Z([[7],[3,'$compid__2687']])
Z([3,'idx'])
Z([3,'dt'])
Z([[7],[3,'loopArray995']])
Z([3,'itemNo'])
Z([3,'b-mall-component-c-wrap'])
Z([3,'$AF0'])
Z([[6],[[7],[3,'dt']],[3,'cls']])
Z([[6],[[7],[3,'dt']],[3,'_$indexKey']])
Z([3,'this'])
Z([[6],[[7],[3,'dt']],[3,'$compid__2686']])
Z([3,'b-mall-component-c-bottom-product-info-wrap'])
Z([3,'b-mall-component-c-bottom-product-info-name'])
Z([a,[[6],[[7],[3,'dt']],[3,'name']]])
Z([[6],[[7],[3,'dt']],[3,'$LS__temp5']])
Z([3,'b-mall-component-c-bottom-product-info-desc'])
Z([a,[[2,'||'],[[6],[[7],[3,'dt']],[3,'subN']],[1,'']]])
Z([[2,'>'],[[6],[[6],[[7],[3,'dt']],[3,'tags']],[3,'length']],[1,0]])
Z([3,'c-product-item-info-activity'])
Z([3,'_anonIdx2'])
Z([3,'tag'])
Z([[6],[[7],[3,'dt']],[3,'tags']])
Z(z[24])
Z([3,'c-activiy-name'])
Z([a,[[7],[3,'tag']]])
Z([3,'b-mall-component-c-bottom-product-info-bottom'])
Z([3,'b-mall-component-c-bottom-product-info-price-unit'])
Z([a,[1,'¥']])
Z([3,'b-mall-component-c-bottom-product-info-price'])
Z([a,[[2,'+'],[1,''],[[6],[[7],[3,'dt']],[3,'price']]]])
Z([[6],[[7],[3,'dt']],[3,'$LS__temp3']])
Z([[6],[[7],[3,'dt']],[3,'btnCls']])
Z([3,'b-mall-component-c-bottom-product-info-btn-title'])
Z([a,[[6],[[7],[3,'dt']],[3,'btnTitle']]])
})(__WXML_GLOBAL__.ops_cached.$gwx20_7);return __WXML_GLOBAL__.ops_cached.$gwx20_7
}
function gz$gwx20_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_8)return __WXML_GLOBAL__.ops_cached.$gwx20_8
__WXML_GLOBAL__.ops_cached.$gwx20_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'b-mall-fusion-fresh-food-filter'])
Z([3,'b-mall-fusion-fresh-food-filter-left'])
Z([3,'$AF0'])
Z([3,'b-mall-fusion-fresh-food-filter-left-item'])
Z([[7],[3,'itgCls']])
Z([3,'综合'])
Z([3,'$AF1'])
Z(z[4])
Z([[7],[3,'svlCls']])
Z([3,'销量'])
Z([3,'$AF2'])
Z(z[4])
Z([[7],[3,'pCls']])
Z([3,'价格'])
Z([3,'b-mall-fusion-fresh-food-filter-left-item-arrow-wrap'])
Z([3,'b-mall-fusion-fresh-food-filter-left-item-arrow-img'])
Z([3,'aspectFill'])
Z([[7],[3,'priceImg']])
Z([[2,'!'],[[7],[3,'hiddenStyleSelector']]])
Z([3,'$AF3'])
Z([3,'b-mall-fusion-fresh-food-filter-right-img-wrap'])
Z([3,'b-mall-fusion-fresh-food-filter-right-img'])
Z(z[17])
Z([[7],[3,'styleImg']])
})(__WXML_GLOBAL__.ops_cached.$gwx20_8);return __WXML_GLOBAL__.ops_cached.$gwx20_8
}
function gz$gwx20_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_9)return __WXML_GLOBAL__.ops_cached.$gwx20_9
__WXML_GLOBAL__.ops_cached.$gwx20_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'b-mall-fusion-fresh-food-tab'])
Z([1,true])
Z([3,'idx'])
Z([3,'item'])
Z([[7],[3,'loopArray1002']])
Z([3,'$LS__temp2'])
Z([3,'$AF0'])
Z([3,'b-mall-fusion-fresh-food-tab-item'])
Z([[6],[[7],[3,'item']],[3,'_$indexKey']])
Z([3,'this'])
Z([[6],[[7],[3,'item']],[3,'labelCls']])
Z([a,[[6],[[7],[3,'item']],[3,'showCate']]])
Z([[6],[[7],[3,'item']],[3,'selected']])
Z([3,'b-mall-fusion-fresh-food-tab-item-selected'])
})(__WXML_GLOBAL__.ops_cached.$gwx20_9);return __WXML_GLOBAL__.ops_cached.$gwx20_9
}
function gz$gwx20_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_10)return __WXML_GLOBAL__.ops_cached.$gwx20_10
__WXML_GLOBAL__.ops_cached.$gwx20_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'b-mall-fusion-navigation-m'])
Z([[7],[3,'anonymousState__temp']])
Z([3,'__index0'])
Z([3,'dt'])
Z([[7],[3,'loopArray1000']])
Z([3,'logo'])
Z([3,'$AF0'])
Z([[6],[[7],[3,'dt']],[3,'_$indexKey']])
Z([3,'this'])
Z([3,'widthFix'])
Z([[6],[[7],[3,'dt']],[3,'logo']])
Z([[6],[[7],[3,'dt']],[3,'$LS__temp3']])
})(__WXML_GLOBAL__.ops_cached.$gwx20_10);return __WXML_GLOBAL__.ops_cached.$gwx20_10
}
function gz$gwx20_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_11)return __WXML_GLOBAL__.ops_cached.$gwx20_11
__WXML_GLOBAL__.ops_cached.$gwx20_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'$AF0'])
Z([3,'b-mall-fusion-banner-top-img-wrap'])
Z([[7],[3,'anonymousState__temp']])
Z([[7],[3,'$compid__2696']])
})(__WXML_GLOBAL__.ops_cached.$gwx20_11);return __WXML_GLOBAL__.ops_cached.$gwx20_11
}
function gz$gwx20_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_12)return __WXML_GLOBAL__.ops_cached.$gwx20_12
__WXML_GLOBAL__.ops_cached.$gwx20_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'==='],[[7],[3,'display']],[1,'oneRowOne']])
Z([[7],[3,'$compid__2689']])
Z([[2,'||'],[[2,'==='],[[7],[3,'display']],[1,'oneRowThree']],[[2,'==='],[[7],[3,'display']],[1,'oneRowTwo']]])
Z([[7],[3,'$compid__2690']])
Z([[2,'==='],[[7],[3,'display']],[1,'vertical']])
Z([[7],[3,'$compid__2691']])
})(__WXML_GLOBAL__.ops_cached.$gwx20_12);return __WXML_GLOBAL__.ops_cached.$gwx20_12
}
function gz$gwx20_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_13)return __WXML_GLOBAL__.ops_cached.$gwx20_13
__WXML_GLOBAL__.ops_cached.$gwx20_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'mall-fusion-top-menu-module'])
Z([[7],[3,'$compid__2694']])
Z([[7],[3,'$compid__2695']])
})(__WXML_GLOBAL__.ops_cached.$gwx20_13);return __WXML_GLOBAL__.ops_cached.$gwx20_13
}
function gz$gwx20_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_14)return __WXML_GLOBAL__.ops_cached.$gwx20_14
__WXML_GLOBAL__.ops_cached.$gwx20_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'||'],[[2,'!'],[[7],[3,'configData']]],[[2,'!'],[[6],[[7],[3,'configData']],[3,'src']]]])
Z([3,'c-coupon'])
Z([[7],[3,'anonymousState__temp']])
Z([3,'__index0'])
Z([3,'hotspot'])
Z([[7],[3,'loopArray1003']])
Z([3,'$LS__temp3'])
Z([3,'$AF0'])
Z([3,'c-coupon-hotspot'])
Z([[6],[[7],[3,'hotspot']],[3,'_$indexKey']])
Z([3,'this'])
Z([[6],[[7],[3,'hotspot']],[3,'$LS__temp5']])
Z([3,'c-coupon-img'])
Z([3,'widthFix'])
Z([[6],[[7],[3,'configData']],[3,'src']])
})(__WXML_GLOBAL__.ops_cached.$gwx20_14);return __WXML_GLOBAL__.ops_cached.$gwx20_14
}
function gz$gwx20_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_15)return __WXML_GLOBAL__.ops_cached.$gwx20_15
__WXML_GLOBAL__.ops_cached.$gwx20_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2006']])
Z([3,'p-mall-fusion-product-list-wrap'])
Z([[7],[3,'$compid__2008']])
Z([3,'$AF1'])
Z([3,'p-mall-fusion-product-list'])
Z([[7],[3,'anonymousState__temp4']])
Z([[7],[3,'scrollIntoView']])
Z([1,true])
Z(z[8])
Z([[7],[3,'anonymousState__temp3']])
Z([3,'mall-fusion-top-custom'])
Z([3,'p-mall-fusion-product-list-module-wrap'])
Z([3,'index'])
Z([3,'pm'])
Z([[7],[3,'loopArray669']])
Z([3,'$LS__temp6'])
Z(z[0])
Z([[2,'==='],[[6],[[6],[[7],[3,'pm']],[3,'$original']],[3,'id']],[1,'posterModule']])
Z([[6],[[7],[3,'pm']],[3,'$compid__1999']])
Z([[2,'==='],[[6],[[6],[[7],[3,'pm']],[3,'$original']],[3,'id']],[1,'couponsModule']])
Z([3,'$LS__temp8'])
Z([[6],[[7],[3,'pm']],[3,'$compid__2000']])
Z([[2,'==='],[[6],[[6],[[7],[3,'pm']],[3,'$original']],[3,'id']],[1,'topMenuModule']])
Z([3,'$LS__temp10'])
Z([[6],[[7],[3,'pm']],[3,'$compid__2001']])
Z([[2,'==='],[[6],[[6],[[7],[3,'pm']],[3,'$original']],[3,'id']],[1,'imageModule']])
Z([3,'$LS__temp12'])
Z([[6],[[7],[3,'pm']],[3,'$compid__2002']])
Z([[2,'==='],[[6],[[6],[[7],[3,'pm']],[3,'$original']],[3,'id']],[1,'navigationModule']])
Z([3,'$LS__temp14'])
Z([[6],[[7],[3,'pm']],[3,'$compid__2003']])
Z([[2,'==='],[[6],[[6],[[7],[3,'pm']],[3,'$original']],[3,'id']],[1,'magicModule']])
Z([3,'$LS__temp16'])
Z([[6],[[7],[3,'pm']],[3,'$compid__2004']])
Z([[2,'==='],[[6],[[6],[[7],[3,'pm']],[3,'$original']],[3,'id']],[1,'productModule']])
Z([3,'$LS__temp18'])
Z([[6],[[7],[3,'pm']],[3,'$compid__2005']])
Z([[2,'==='],[[6],[[6],[[7],[3,'pm']],[3,'$original']],[3,'id']],[1,'assistBlankModule']])
Z([3,'$LS__temp20'])
Z([[6],[[7],[3,'pm']],[3,'$LS__temp22']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[2,'>'],[[6],[[7],[3,'categoryProducts']],[3,'length']],[1,0]]])
Z([[7],[3,'itemWrapCls']])
Z([[10],[[7],[3,'anonymousState__temp']]])
Z([3,'renderClosureCategoryProducts'])
Z([[10],[[7],[3,'anonymousState__temp2']]])
Z([3,'renderClosureTips'])
Z([[2,'&&'],[[2,'<='],[[6],[[7],[3,'categoryProducts']],[3,'length']],[1,0]],[[2,'<='],[[6],[[7],[3,'pageModules']],[3,'length']],[1,0]]])
Z([[7],[3,'$compid__2009']])
Z([[7],[3,'showBagDetail']])
Z([3,'p-mall-fusion-product-bag-bg'])
Z([[2,'!'],[[7],[3,'showBagDetail']]])
Z([[7],[3,'$compid__2010']])
Z(z[49])
Z([[7],[3,'$compid__2011']])
Z([3,'skeleton'])
Z([[7],[3,'$compid__2007']])
Z(z[46])
Z([3,'p-mall-fusion-product-tip'])
Z([3,'p-mall-fusion-product-tip-label'])
Z([a,[[7],[3,'content']]])
Z([3,'renderClosureWaterfallProducts'])
Z([3,'p-mall-fusion-inspiration-gift-product-wrap'])
Z([3,'b-mall-fusion-recommend-scroll__column-1'])
Z([3,'idx'])
Z([3,'product'])
Z([[7],[3,'loopArray670']])
Z([3,'$LS__temp29'])
Z([[6],[[7],[3,'product']],[3,'$compid__2012']])
Z([3,'b-mall-fusion-recommend-scroll__column-2'])
Z(z[64])
Z(z[65])
Z([[7],[3,'loopArray671']])
Z([3,'$LS__temp31'])
Z([[6],[[7],[3,'product']],[3,'$compid__2013']])
Z(z[44])
Z([[7],[3,'isShowTwoItem']])
Z([[10],[[7],[3,'anonymousState__temp32']]])
Z(z[61])
Z([3,'p-mall-fusion-inspiration-gift-product-no-wrap'])
Z(z[64])
Z([3,'dt'])
Z([[7],[3,'loopArray672']])
Z([3,'$LS__temp34'])
Z([[6],[[7],[3,'dt']],[3,'$compid__2014']])
})(__WXML_GLOBAL__.ops_cached.$gwx20_15);return __WXML_GLOBAL__.ops_cached.$gwx20_15
}
__WXML_GLOBAL__.ops_set.$gwx20=z;
__WXML_GLOBAL__.ops_init.$gwx20=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/mall_fusion/product_list/_product_list/category_detail_item.wxml','./pages/mall_fusion/product_list/_product_list/category_detail_item_hor.wxml','./pages/mall_fusion/product_list/_product_list/image_module.wxml','./pages/mall_fusion/product_list/_product_list/magic_module.wxml','./pages/mall_fusion/product_list/_product_list/mall_component_a.wxml','./pages/mall_fusion/product_list/_product_list/mall_component_b.wxml','./pages/mall_fusion/product_list/_product_list/mall_component_c.wxml','./pages/mall_fusion/product_list/_product_list/mall_filter.wxml','./pages/mall_fusion/product_list/_product_list/mall_tab.wxml','./pages/mall_fusion/product_list/_product_list/navigation_module.wxml','./pages/mall_fusion/product_list/_product_list/poster_module.wxml','./pages/mall_fusion/product_list/_product_list/product_module.wxml','./pages/mall_fusion/product_list/_product_list/top_menu_module.wxml','./pages/mall_fusion/product_list/components/coupon_module.wxml','./pages/mall_fusion/product_list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx20_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['bindtap',1,'class',1,'style',2],[],e,s,gg)
var oD=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var cF=_n('heytea-image')
_rz(z,cF,'compid',6,e,s,gg)
_(oD,cF)
var fE=_v()
_(oD,fE)
if(_oz(z,7,e,s,gg)){fE.wxVkey=1
var hG=_n('view')
_rz(z,hG,'class',8,e,s,gg)
var oH=_n('view')
_rz(z,oH,'class',9,e,s,gg)
_(hG,oH)
var cI=_n('text')
_rz(z,cI,'class',10,e,s,gg)
var oJ=_oz(z,11,e,s,gg)
_(cI,oJ)
_(hG,cI)
_(fE,hG)
}
fE.wxXCkey=1
_(xC,oD)
var lK=_n('view')
_rz(z,lK,'class',12,e,s,gg)
var tM=_n('text')
_rz(z,tM,'class',13,e,s,gg)
var eN=_oz(z,14,e,s,gg)
_(tM,eN)
_(lK,tM)
var aL=_v()
_(lK,aL)
if(_oz(z,15,e,s,gg)){aL.wxVkey=1
var bO=_n('view')
_rz(z,bO,'class',16,e,s,gg)
var oP=_v()
_(bO,oP)
var xQ=function(fS,oR,cT,gg){
var oV=_n('text')
_rz(z,oV,'class',21,fS,oR,gg)
var cW=_oz(z,22,fS,oR,gg)
_(oV,cW)
_(cT,oV)
return cT
}
oP.wxXCkey=2
_2z(z,19,xQ,e,s,gg,oP,'tag','_anonIdx2','tag')
_(aL,bO)
}
var oX=_n('view')
_rz(z,oX,'class',23,e,s,gg)
var aZ=_n('view')
_rz(z,aZ,'class',24,e,s,gg)
var t1=_n('text')
_rz(z,t1,'class',25,e,s,gg)
var e2=_oz(z,26,e,s,gg)
_(t1,e2)
_(aZ,t1)
var b3=_n('text')
_rz(z,b3,'class',27,e,s,gg)
var o4=_oz(z,28,e,s,gg)
_(b3,o4)
_(aZ,b3)
_(oX,aZ)
var lY=_v()
_(oX,lY)
if(_oz(z,29,e,s,gg)){lY.wxVkey=1
var x5=_n('text')
_rz(z,x5,'class',30,e,s,gg)
var o6=_oz(z,31,e,s,gg)
_(x5,o6)
_(lY,x5)
}
var f7=_mz(z,'image',['class',32,'src',1],[],e,s,gg)
_(oX,f7)
lY.wxXCkey=1
_(lK,oX)
aL.wxXCkey=1
_(xC,lK)
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx20_2()
var h9=_v()
_(r,h9)
if(_oz(z,0,e,s,gg)){h9.wxVkey=1
var o0=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var cAB=_n('view')
_rz(z,cAB,'class',3,e,s,gg)
var lCB=_mz(z,'image',['class',4,'mode',1,'src',2],[],e,s,gg)
_(cAB,lCB)
var oBB=_v()
_(cAB,oBB)
if(_oz(z,7,e,s,gg)){oBB.wxVkey=1
var aDB=_n('view')
_rz(z,aDB,'class',8,e,s,gg)
var tEB=_n('view')
_rz(z,tEB,'class',9,e,s,gg)
_(aDB,tEB)
var eFB=_n('text')
_rz(z,eFB,'class',10,e,s,gg)
var bGB=_oz(z,11,e,s,gg)
_(eFB,bGB)
_(aDB,eFB)
_(oBB,aDB)
}
oBB.wxXCkey=1
_(o0,cAB)
var oHB=_n('view')
_rz(z,oHB,'class',12,e,s,gg)
var xIB=_n('view')
var oJB=_n('text')
_rz(z,oJB,'class',13,e,s,gg)
var fKB=_oz(z,14,e,s,gg)
_(oJB,fKB)
_(xIB,oJB)
_(oHB,xIB)
var cLB=_n('view')
_rz(z,cLB,'class',15,e,s,gg)
var hMB=_n('view')
_rz(z,hMB,'class',16,e,s,gg)
var cOB=_n('view')
_rz(z,cOB,'class',17,e,s,gg)
var lQB=_n('text')
_rz(z,lQB,'class',18,e,s,gg)
var aRB=_oz(z,19,e,s,gg)
_(lQB,aRB)
_(cOB,lQB)
var tSB=_n('text')
_rz(z,tSB,'class',20,e,s,gg)
var eTB=_oz(z,21,e,s,gg)
_(tSB,eTB)
_(cOB,tSB)
var oPB=_v()
_(cOB,oPB)
if(_oz(z,22,e,s,gg)){oPB.wxVkey=1
var bUB=_n('text')
_rz(z,bUB,'class',23,e,s,gg)
var oVB=_oz(z,24,e,s,gg)
_(bUB,oVB)
_(oPB,bUB)
}
oPB.wxXCkey=1
_(hMB,cOB)
var oNB=_v()
_(hMB,oNB)
if(_oz(z,25,e,s,gg)){oNB.wxVkey=1
var xWB=_n('view')
_rz(z,xWB,'class',26,e,s,gg)
var oXB=_v()
_(xWB,oXB)
var fYB=function(h1B,cZB,o2B,gg){
var o4B=_n('text')
_rz(z,o4B,'class',31,h1B,cZB,gg)
var l5B=_oz(z,32,h1B,cZB,gg)
_(o4B,l5B)
_(o2B,o4B)
return o2B
}
oXB.wxXCkey=2
_2z(z,29,fYB,e,s,gg,oXB,'tag','_anonIdx2','tag')
_(oNB,xWB)
}
oNB.wxXCkey=1
_(cLB,hMB)
var a6B=_mz(z,'image',['class',33,'src',1],[],e,s,gg)
_(cLB,a6B)
_(oHB,cLB)
_(o0,oHB)
_(h9,o0)
}
h9.wxXCkey=1
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx20_3()
var e8B=_v()
_(r,e8B)
if(_oz(z,0,e,s,gg)){e8B.wxVkey=1
var b9B=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var xAC=_mz(z,'swiper',['autoplay',3,'bindchange',1,'circular',2,'class',3,'interval',4,'style',5],[],e,s,gg)
var oBC=_v()
_(xAC,oBC)
var fCC=function(hEC,cDC,oFC,gg){
var oHC=_n('swiper-item')
var lIC=_n('heytea-image')
_rz(z,lIC,'compid',13,hEC,cDC,gg)
_(oHC,lIC)
_(oFC,oHC)
return oFC
}
oBC.wxXCkey=4
_2z(z,11,fCC,e,s,gg,oBC,'dt','index','src')
_(b9B,xAC)
var o0B=_v()
_(b9B,o0B)
if(_oz(z,14,e,s,gg)){o0B.wxVkey=1
var aJC=_n('view')
_rz(z,aJC,'class',15,e,s,gg)
var tKC=_n('view')
_rz(z,tKC,'style',16,e,s,gg)
_(aJC,tKC)
_(o0B,aJC)
}
o0B.wxXCkey=1
_(e8B,b9B)
}
e8B.wxXCkey=1
e8B.wxXCkey=3
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx20_4()
var bMC=_v()
_(r,bMC)
if(_oz(z,0,e,s,gg)){bMC.wxVkey=1
var oNC=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var xOC=_v()
_(oNC,xOC)
var oPC=function(cRC,fQC,hSC,gg){
var cUC=_mz(z,'view',['bindtap',7,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3,'style',4],[],cRC,fQC,gg)
var oVC=_n('heytea-image')
_rz(z,oVC,'compid',12,cRC,fQC,gg)
_(cUC,oVC)
_(hSC,cUC)
return hSC
}
xOC.wxXCkey=4
_2z(z,5,oPC,e,s,gg,xOC,'dt','idx','$LS__temp3')
_(bMC,oNC)
}
bMC.wxXCkey=1
bMC.wxXCkey=3
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx20_5()
var aXC=_v()
_(r,aXC)
if(_oz(z,0,e,s,gg)){aXC.wxVkey=1
var tYC=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var eZC=_v()
_(tYC,eZC)
if(_oz(z,3,e,s,gg)){eZC.wxVkey=1
var b1C=_mz(z,'image',['class',4,'mode',1,'src',2,'style',3],[],e,s,gg)
_(eZC,b1C)
}
var o2C=_n('view')
_rz(z,o2C,'class',8,e,s,gg)
var x3C=_v()
_(o2C,x3C)
var o4C=function(c6C,f5C,h7C,gg){
var c9C=_mz(z,'view',['bindtap',13,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3,'style',4],[],c6C,f5C,gg)
var o0C=_v()
_(c9C,o0C)
if(_oz(z,18,c6C,f5C,gg)){o0C.wxVkey=1
var lAD=_n('view')
_rz(z,lAD,'class',19,c6C,f5C,gg)
_(o0C,lAD)
}
var aBD=_mz(z,'view',['class',20,'style',1],[],c6C,f5C,gg)
var tCD=_v()
_(aBD,tCD)
if(_oz(z,22,c6C,f5C,gg)){tCD.wxVkey=1
var eDD=_n('view')
_rz(z,eDD,'class',23,c6C,f5C,gg)
var bED=_n('view')
_rz(z,bED,'class',24,c6C,f5C,gg)
_(eDD,bED)
var oFD=_n('text')
_rz(z,oFD,'class',25,c6C,f5C,gg)
var xGD=_oz(z,26,c6C,f5C,gg)
_(oFD,xGD)
_(eDD,oFD)
_(tCD,eDD)
}
var oHD=_mz(z,'image',['class',27,'mode',1,'src',2,'style',3],[],c6C,f5C,gg)
_(aBD,oHD)
tCD.wxXCkey=1
_(c9C,aBD)
var fID=_n('view')
_rz(z,fID,'class',31,c6C,f5C,gg)
var hKD=_n('text')
_rz(z,hKD,'class',32,c6C,f5C,gg)
var oLD=_oz(z,33,c6C,f5C,gg)
_(hKD,oLD)
_(fID,hKD)
var cJD=_v()
_(fID,cJD)
if(_oz(z,34,c6C,f5C,gg)){cJD.wxVkey=1
var cMD=_n('view')
_rz(z,cMD,'class',35,c6C,f5C,gg)
var oND=_v()
_(cMD,oND)
var lOD=function(tQD,aPD,eRD,gg){
var oTD=_n('text')
_rz(z,oTD,'class',40,tQD,aPD,gg)
var xUD=_oz(z,41,tQD,aPD,gg)
_(oTD,xUD)
_(eRD,oTD)
return eRD
}
oND.wxXCkey=2
_2z(z,38,lOD,c6C,f5C,gg,oND,'tag','_anonIdx2','tag')
_(cJD,cMD)
}
var oVD=_n('view')
_rz(z,oVD,'class',42,c6C,f5C,gg)
var cXD=_n('view')
_rz(z,cXD,'class',43,c6C,f5C,gg)
var hYD=_n('text')
_rz(z,hYD,'class',44,c6C,f5C,gg)
var oZD=_oz(z,45,c6C,f5C,gg)
_(hYD,oZD)
_(cXD,hYD)
var c1D=_n('text')
_rz(z,c1D,'class',46,c6C,f5C,gg)
var o2D=_oz(z,47,c6C,f5C,gg)
_(c1D,o2D)
_(cXD,c1D)
_(oVD,cXD)
var fWD=_v()
_(oVD,fWD)
if(_oz(z,48,c6C,f5C,gg)){fWD.wxVkey=1
var l3D=_mz(z,'image',['class',49,'src',1],[],c6C,f5C,gg)
_(fWD,l3D)
}
fWD.wxXCkey=1
_(fID,oVD)
cJD.wxXCkey=1
_(c9C,fID)
o0C.wxXCkey=1
_(h7C,c9C)
return h7C
}
x3C.wxXCkey=2
_2z(z,11,o4C,e,s,gg,x3C,'md','idx','name')
_(tYC,o2C)
eZC.wxXCkey=1
_(aXC,tYC)
}
aXC.wxXCkey=1
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx20_6()
var t5D=_v()
_(r,t5D)
if(_oz(z,0,e,s,gg)){t5D.wxVkey=1
var e6D=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var b7D=_v()
_(e6D,b7D)
var o8D=function(o0D,x9D,fAE,gg){
var hCE=_mz(z,'view',['bindtap',7,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3],[],o0D,x9D,gg)
var oDE=_n('view')
_rz(z,oDE,'class',11,o0D,x9D,gg)
var cEE=_mz(z,'image',['class',12,'mode',1,'src',2,'style',3],[],o0D,x9D,gg)
_(oDE,cEE)
_(hCE,oDE)
var oFE=_n('view')
_rz(z,oFE,'class',16,o0D,x9D,gg)
var lGE=_n('view')
_rz(z,lGE,'class',17,o0D,x9D,gg)
var tIE=_n('view')
_rz(z,tIE,'class',18,o0D,x9D,gg)
var eJE=_n('text')
_rz(z,eJE,'class',19,o0D,x9D,gg)
var bKE=_oz(z,20,o0D,x9D,gg)
_(eJE,bKE)
_(tIE,eJE)
var oLE=_n('text')
_rz(z,oLE,'class',21,o0D,x9D,gg)
var xME=_oz(z,22,o0D,x9D,gg)
_(oLE,xME)
_(tIE,oLE)
var oNE=_n('text')
_rz(z,oNE,'class',23,o0D,x9D,gg)
var fOE=_oz(z,24,o0D,x9D,gg)
_(oNE,fOE)
_(tIE,oNE)
_(lGE,tIE)
var aHE=_v()
_(lGE,aHE)
if(_oz(z,25,o0D,x9D,gg)){aHE.wxVkey=1
var cPE=_n('view')
_rz(z,cPE,'class',26,o0D,x9D,gg)
var hQE=_v()
_(cPE,hQE)
var oRE=function(oTE,cSE,lUE,gg){
var tWE=_n('text')
_rz(z,tWE,'class',31,oTE,cSE,gg)
var eXE=_oz(z,32,oTE,cSE,gg)
_(tWE,eXE)
_(lUE,tWE)
return lUE
}
hQE.wxXCkey=2
_2z(z,29,oRE,o0D,x9D,gg,hQE,'tag','_anonIdx2','tag')
_(aHE,cPE)
}
aHE.wxXCkey=1
_(oFE,lGE)
var bYE=_n('view')
_rz(z,bYE,'class',33,o0D,x9D,gg)
var oZE=_n('view')
_rz(z,oZE,'class',34,o0D,x9D,gg)
var x1E=_n('text')
_rz(z,x1E,'class',35,o0D,x9D,gg)
var o2E=_oz(z,36,o0D,x9D,gg)
_(x1E,o2E)
_(oZE,x1E)
_(bYE,oZE)
_(oFE,bYE)
_(hCE,oFE)
_(fAE,hCE)
return fAE
}
b7D.wxXCkey=2
_2z(z,5,o8D,e,s,gg,b7D,'dt','idx','itemNo')
_(t5D,e6D)
}
t5D.wxXCkey=1
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx20_7()
var c4E=_v()
_(r,c4E)
if(_oz(z,0,e,s,gg)){c4E.wxVkey=1
var h5E=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var o6E=_v()
_(h5E,o6E)
if(_oz(z,3,e,s,gg)){o6E.wxVkey=1
var c7E=_n('heytea-image')
_rz(z,c7E,'compid',4,e,s,gg)
_(o6E,c7E)
}
var o8E=_v()
_(h5E,o8E)
var l9E=function(tAF,a0E,eBF,gg){
var oDF=_n('view')
_rz(z,oDF,'class',9,tAF,a0E,gg)
var xEF=_mz(z,'view',['bindtap',10,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3],[],tAF,a0E,gg)
var oFF=_n('heytea-image')
_rz(z,oFF,'compid',14,tAF,a0E,gg)
_(xEF,oFF)
var fGF=_n('view')
_rz(z,fGF,'class',15,tAF,a0E,gg)
var oJF=_n('text')
_rz(z,oJF,'class',16,tAF,a0E,gg)
var cKF=_oz(z,17,tAF,a0E,gg)
_(oJF,cKF)
_(fGF,oJF)
var cHF=_v()
_(fGF,cHF)
if(_oz(z,18,tAF,a0E,gg)){cHF.wxVkey=1
var oLF=_n('text')
_rz(z,oLF,'class',19,tAF,a0E,gg)
var lMF=_oz(z,20,tAF,a0E,gg)
_(oLF,lMF)
_(cHF,oLF)
}
var hIF=_v()
_(fGF,hIF)
if(_oz(z,21,tAF,a0E,gg)){hIF.wxVkey=1
var aNF=_n('view')
_rz(z,aNF,'class',22,tAF,a0E,gg)
var tOF=_v()
_(aNF,tOF)
var ePF=function(oRF,bQF,xSF,gg){
var fUF=_n('text')
_rz(z,fUF,'class',27,oRF,bQF,gg)
var cVF=_oz(z,28,oRF,bQF,gg)
_(fUF,cVF)
_(xSF,fUF)
return xSF
}
tOF.wxXCkey=2
_2z(z,25,ePF,tAF,a0E,gg,tOF,'tag','_anonIdx2','tag')
_(hIF,aNF)
}
var hWF=_n('view')
_rz(z,hWF,'class',29,tAF,a0E,gg)
var oXF=_n('text')
_rz(z,oXF,'class',30,tAF,a0E,gg)
var cYF=_oz(z,31,tAF,a0E,gg)
_(oXF,cYF)
_(hWF,oXF)
var oZF=_n('text')
_rz(z,oZF,'class',32,tAF,a0E,gg)
var l1F=_oz(z,33,tAF,a0E,gg)
_(oZF,l1F)
_(hWF,oZF)
var a2F=_n('view')
_rz(z,a2F,'style',34,tAF,a0E,gg)
_(hWF,a2F)
var t3F=_n('view')
_rz(z,t3F,'class',35,tAF,a0E,gg)
var e4F=_n('text')
_rz(z,e4F,'class',36,tAF,a0E,gg)
var b5F=_oz(z,37,tAF,a0E,gg)
_(e4F,b5F)
_(t3F,e4F)
_(hWF,t3F)
_(fGF,hWF)
cHF.wxXCkey=1
hIF.wxXCkey=1
_(xEF,fGF)
_(oDF,xEF)
_(eBF,oDF)
return eBF
}
o8E.wxXCkey=4
_2z(z,7,l9E,e,s,gg,o8E,'dt','idx','itemNo')
o6E.wxXCkey=1
o6E.wxXCkey=3
_(c4E,h5E)
}
c4E.wxXCkey=1
c4E.wxXCkey=3
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx20_8()
var x7F=_v()
_(r,x7F)
if(_oz(z,0,e,s,gg)){x7F.wxVkey=1
var o8F=_n('view')
_rz(z,o8F,'class',1,e,s,gg)
var c0F=_n('view')
_rz(z,c0F,'class',2,e,s,gg)
var hAG=_mz(z,'view',['bindtap',3,'class',1],[],e,s,gg)
var oBG=_n('text')
_rz(z,oBG,'class',5,e,s,gg)
var cCG=_oz(z,6,e,s,gg)
_(oBG,cCG)
_(hAG,oBG)
_(c0F,hAG)
var oDG=_mz(z,'view',['bindtap',7,'class',1],[],e,s,gg)
var lEG=_n('text')
_rz(z,lEG,'class',9,e,s,gg)
var aFG=_oz(z,10,e,s,gg)
_(lEG,aFG)
_(oDG,lEG)
_(c0F,oDG)
var tGG=_mz(z,'view',['bindtap',11,'class',1],[],e,s,gg)
var eHG=_n('text')
_rz(z,eHG,'class',13,e,s,gg)
var bIG=_oz(z,14,e,s,gg)
_(eHG,bIG)
_(tGG,eHG)
var oJG=_n('view')
_rz(z,oJG,'class',15,e,s,gg)
var xKG=_mz(z,'image',['class',16,'mode',1,'src',2],[],e,s,gg)
_(oJG,xKG)
_(tGG,oJG)
_(c0F,tGG)
_(o8F,c0F)
var f9F=_v()
_(o8F,f9F)
if(_oz(z,19,e,s,gg)){f9F.wxVkey=1
var oLG=_mz(z,'view',['bindtap',20,'class',1],[],e,s,gg)
var fMG=_mz(z,'image',['class',22,'mode',1,'src',2],[],e,s,gg)
_(oLG,fMG)
_(f9F,oLG)
}
f9F.wxXCkey=1
_(x7F,o8F)
}
x7F.wxXCkey=1
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx20_9()
var hOG=_v()
_(r,hOG)
if(_oz(z,0,e,s,gg)){hOG.wxVkey=1
var oPG=_mz(z,'scroll-view',['class',1,'scrollX',1],[],e,s,gg)
var cQG=_v()
_(oPG,cQG)
var oRG=function(aTG,lSG,tUG,gg){
var bWG=_mz(z,'view',['bindtap',7,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3],[],aTG,lSG,gg)
var xYG=_n('text')
_rz(z,xYG,'class',11,aTG,lSG,gg)
var oZG=_oz(z,12,aTG,lSG,gg)
_(xYG,oZG)
_(bWG,xYG)
var oXG=_v()
_(bWG,oXG)
if(_oz(z,13,aTG,lSG,gg)){oXG.wxVkey=1
var f1G=_n('view')
_rz(z,f1G,'class',14,aTG,lSG,gg)
_(oXG,f1G)
}
oXG.wxXCkey=1
_(tUG,bWG)
return tUG
}
cQG.wxXCkey=2
_2z(z,5,oRG,e,s,gg,cQG,'item','idx','$LS__temp2')
_(hOG,oPG)
}
hOG.wxXCkey=1
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx20_10()
var h3G=_v()
_(r,h3G)
if(_oz(z,0,e,s,gg)){h3G.wxVkey=1
var o4G=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var c5G=_v()
_(o4G,c5G)
var o6G=function(a8G,l7G,t9G,gg){
var bAH=_mz(z,'image',['bindtap',7,'data-e-tap-a-a',1,'data-e-tap-so',2,'mode',3,'src',4,'style',5],[],a8G,l7G,gg)
_(t9G,bAH)
return t9G
}
c5G.wxXCkey=2
_2z(z,5,o6G,e,s,gg,c5G,'dt','__index0','logo')
_(h3G,o4G)
}
h3G.wxXCkey=1
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx20_11()
var xCH=_v()
_(r,xCH)
if(_oz(z,0,e,s,gg)){xCH.wxVkey=1
var oDH=_mz(z,'view',['bindtap',1,'class',1,'style',2],[],e,s,gg)
var fEH=_n('heytea-image')
_rz(z,fEH,'compid',4,e,s,gg)
_(oDH,fEH)
_(xCH,oDH)
}
xCH.wxXCkey=1
xCH.wxXCkey=3
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx20_12()
var hGH=_v()
_(r,hGH)
if(_oz(z,0,e,s,gg)){hGH.wxVkey=1
var oHH=_v()
_(hGH,oHH)
if(_oz(z,1,e,s,gg)){oHH.wxVkey=1
var cIH=_n('mall-component-b')
_rz(z,cIH,'compid',2,e,s,gg)
_(oHH,cIH)
}
else if(_oz(z,3,e,s,gg)){oHH.wxVkey=2
var oJH=_n('mall-component-a')
_rz(z,oJH,'compid',4,e,s,gg)
_(oHH,oJH)
}
else if(_oz(z,5,e,s,gg)){oHH.wxVkey=3
var lKH=_n('mall-component-c')
_rz(z,lKH,'compid',6,e,s,gg)
_(oHH,lKH)
}
else{oHH.wxVkey=4
var aLH=_n('view')
_(oHH,aLH)
}
oHH.wxXCkey=1
oHH.wxXCkey=3
oHH.wxXCkey=3
oHH.wxXCkey=3
}
hGH.wxXCkey=1
hGH.wxXCkey=3
return r
}
e_[x[11]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx20_13()
var eNH=_v()
_(r,eNH)
if(_oz(z,0,e,s,gg)){eNH.wxVkey=1
var bOH=_n('view')
_rz(z,bOH,'class',1,e,s,gg)
var oPH=_n('mall-tab')
_rz(z,oPH,'compid',2,e,s,gg)
_(bOH,oPH)
var xQH=_n('mall-filter')
_rz(z,xQH,'compid',3,e,s,gg)
_(bOH,xQH)
_(eNH,bOH)
}
eNH.wxXCkey=1
eNH.wxXCkey=3
return r
}
e_[x[12]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx20_14()
var fSH=_v()
_(r,fSH)
if(_oz(z,0,e,s,gg)){fSH.wxVkey=1
var cTH=_v()
_(fSH,cTH)
if(_oz(z,1,e,s,gg)){cTH.wxVkey=1
var hUH=_n('view')
_(cTH,hUH)
}
else{cTH.wxVkey=2
var oVH=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var cWH=_v()
_(oVH,cWH)
var oXH=function(aZH,lYH,t1H,gg){
var b3H=_mz(z,'view',['bindtap',8,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3,'style',4],[],aZH,lYH,gg)
_(t1H,b3H)
return t1H
}
cWH.wxXCkey=2
_2z(z,6,oXH,e,s,gg,cWH,'hotspot','__index0','$LS__temp3')
var o4H=_mz(z,'image',['class',13,'mode',1,'src',2],[],e,s,gg)
_(oVH,o4H)
_(cTH,oVH)
}
cTH.wxXCkey=1
}
fSH.wxXCkey=1
return r
}
e_[x[13]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
d_[x[14]]["renderClosureTips"]=function(e,s,r,gg){
var z=gz$gwx20_15()
var b=x[14]+':renderClosureTips'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mall_fusion/product_list/index.wxml"],"",1)
if(p_[b]){_wl(b,x[14]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',58,e,s,gg)
var xC=_n('text')
_rz(z,xC,'class',59,e,s,gg)
var oD=_oz(z,60,e,s,gg)
_(xC,oD)
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[14]]["renderClosureWaterfallProducts"]=function(e,s,r,gg){
var z=gz$gwx20_15()
var b=x[14]+':renderClosureWaterfallProducts'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mall_fusion/product_list/index.wxml"],"",1)
if(p_[b]){_wl(b,x[14]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',62,e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',63,e,s,gg)
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_n('inspiration-gift-product-item')
_rz(z,oJ,'compid',68,hG,cF,gg)
_(oH,oJ)
return oH
}
oD.wxXCkey=4
_2z(z,66,fE,e,s,gg,oD,'product','idx','$LS__temp29')
_(oB,xC)
var lK=_n('view')
_rz(z,lK,'class',69,e,s,gg)
var aL=_v()
_(lK,aL)
var tM=function(bO,eN,oP,gg){
var oR=_n('inspiration-gift-product-item')
_rz(z,oR,'compid',74,bO,eN,gg)
_(oP,oR)
return oP
}
aL.wxXCkey=4
_2z(z,72,tM,e,s,gg,aL,'product','idx','$LS__temp31')
_(oB,lK)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[14]]["renderClosureCategoryProducts"]=function(e,s,r,gg){
var z=gz$gwx20_15()
var b=x[14]+':renderClosureCategoryProducts'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mall_fusion/product_list/index.wxml"],"",1)
if(p_[b]){_wl(b,x[14]);return}
p_[b]=true
try{
var oB=_n('view')
var xC=_v()
_(oB,xC)
if(_oz(z,76,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=_oz(z,78,e,s,gg)
var cF=_gd(x[14],fE,e_,d_)
if(cF){
var hG=_1z(z,77,e,s,gg) || {}
var cur_globalf=gg.f
oD.wxXCkey=3
cF(hG,hG,oD,gg)
gg.f=cur_globalf
}
else _w(fE,x[14],1,3689)
}
else{xC.wxVkey=2
var oH=_n('view')
_rz(z,oH,'class',79,e,s,gg)
var cI=_v()
_(oH,cI)
var oJ=function(aL,lK,tM,gg){
var bO=_n('inspiration-gift-product-item-hor')
_rz(z,bO,'compid',84,aL,lK,gg)
_(tM,bO)
return tM
}
cI.wxXCkey=4
_2z(z,82,oJ,e,s,gg,cI,'dt','idx','$LS__temp34')
_(xC,oH)
}
xC.wxXCkey=1
xC.wxXCkey=3
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m14=function(e,s,r,gg){
var z=gz$gwx20_15()
var o6H=_v()
_(r,o6H)
if(_oz(z,0,e,s,gg)){o6H.wxVkey=1
var f7H=_n('ht-login-wrapper')
_rz(z,f7H,'compid',1,e,s,gg)
var c8H=_n('view')
_rz(z,c8H,'class',2,e,s,gg)
var oBI=_n('ht-header-status-bar')
_rz(z,oBI,'compid',3,e,s,gg)
_(c8H,oBI)
var lCI=_mz(z,'scroll-view',['bindscrolltolower',4,'class',1,'scrollIndicatorInsets',2,'scrollIntoView',3,'scrollWithAnimation',4,'scrollY',5,'style',6],[],e,s,gg)
var eFI=_n('view')
_rz(z,eFI,'id',11,e,s,gg)
_(lCI,eFI)
var bGI=_n('view')
_rz(z,bGI,'class',12,e,s,gg)
var oHI=_v()
_(bGI,oHI)
var xII=function(fKI,oJI,cLI,gg){
var oNI=_v()
_(cLI,oNI)
if(_oz(z,17,fKI,oJI,gg)){oNI.wxVkey=1
var cOI=_v()
_(oNI,cOI)
if(_oz(z,18,fKI,oJI,gg)){cOI.wxVkey=1
var oPI=_n('view')
var lQI=_n('poster-module')
_rz(z,lQI,'compid',19,fKI,oJI,gg)
_(oPI,lQI)
_(cOI,oPI)
}
else if(_oz(z,20,fKI,oJI,gg)){cOI.wxVkey=2
var aRI=_n('view')
var tSI=_n('coupon-module')
_rz(z,tSI,'compid',22,fKI,oJI,gg)
_(aRI,tSI)
_(cOI,aRI)
}
else if(_oz(z,23,fKI,oJI,gg)){cOI.wxVkey=3
var eTI=_n('view')
var bUI=_n('top-menu-module')
_rz(z,bUI,'compid',25,fKI,oJI,gg)
_(eTI,bUI)
_(cOI,eTI)
}
else if(_oz(z,26,fKI,oJI,gg)){cOI.wxVkey=4
var oVI=_n('view')
var xWI=_n('image-module')
_rz(z,xWI,'compid',28,fKI,oJI,gg)
_(oVI,xWI)
_(cOI,oVI)
}
else if(_oz(z,29,fKI,oJI,gg)){cOI.wxVkey=5
var oXI=_n('view')
var fYI=_n('navigation-module')
_rz(z,fYI,'compid',31,fKI,oJI,gg)
_(oXI,fYI)
_(cOI,oXI)
}
else if(_oz(z,32,fKI,oJI,gg)){cOI.wxVkey=6
var cZI=_n('view')
var h1I=_n('magic-module')
_rz(z,h1I,'compid',34,fKI,oJI,gg)
_(cZI,h1I)
_(cOI,cZI)
}
else if(_oz(z,35,fKI,oJI,gg)){cOI.wxVkey=7
var o2I=_n('view')
var c3I=_n('product-module')
_rz(z,c3I,'compid',37,fKI,oJI,gg)
_(o2I,c3I)
_(cOI,o2I)
}
else if(_oz(z,38,fKI,oJI,gg)){cOI.wxVkey=8
var o4I=_n('view')
var l5I=_n('view')
_rz(z,l5I,'style',40,fKI,oJI,gg)
_(o4I,l5I)
_(cOI,o4I)
}
else{cOI.wxVkey=9
}
cOI.wxXCkey=1
cOI.wxXCkey=3
cOI.wxXCkey=3
cOI.wxXCkey=3
cOI.wxXCkey=3
cOI.wxXCkey=3
cOI.wxXCkey=3
cOI.wxXCkey=3
}
oNI.wxXCkey=1
oNI.wxXCkey=3
return cLI
}
oHI.wxXCkey=4
_2z(z,15,xII,e,s,gg,oHI,'pm','index','$LS__temp6')
_(lCI,bGI)
var aDI=_v()
_(lCI,aDI)
if(_oz(z,41,e,s,gg)){aDI.wxVkey=1
var a6I=_n('view')
_rz(z,a6I,'class',42,e,s,gg)
var t7I=_v()
_(a6I,t7I)
var e8I=_oz(z,44,e,s,gg)
var b9I=_gd(x[14],e8I,e_,d_)
if(b9I){
var o0I=_1z(z,43,e,s,gg) || {}
var cur_globalf=gg.f
t7I.wxXCkey=3
b9I(o0I,o0I,t7I,gg)
gg.f=cur_globalf
}
else _w(e8I,x[14],1,2046)
var xAJ=_v()
_(a6I,xAJ)
var oBJ=_oz(z,46,e,s,gg)
var fCJ=_gd(x[14],oBJ,e_,d_)
if(fCJ){
var cDJ=_1z(z,45,e,s,gg) || {}
var cur_globalf=gg.f
xAJ.wxXCkey=3
fCJ(cDJ,cDJ,xAJ,gg)
gg.f=cur_globalf
}
else _w(oBJ,x[14],1,2137)
_(aDI,a6I)
}
var tEI=_v()
_(lCI,tEI)
if(_oz(z,47,e,s,gg)){tEI.wxVkey=1
var hEJ=_n('bottom-line')
_rz(z,hEJ,'compid',48,e,s,gg)
_(tEI,hEJ)
}
aDI.wxXCkey=1
tEI.wxXCkey=1
tEI.wxXCkey=3
_(c8H,lCI)
var h9H=_v()
_(c8H,h9H)
if(_oz(z,49,e,s,gg)){h9H.wxVkey=1
var oFJ=_n('view')
_rz(z,oFJ,'class',50,e,s,gg)
_(h9H,oFJ)
}
var o0H=_v()
_(c8H,o0H)
if(_oz(z,51,e,s,gg)){o0H.wxVkey=1
var cGJ=_n('bag-badge')
_rz(z,cGJ,'compid',52,e,s,gg)
_(o0H,cGJ)
}
var cAI=_v()
_(c8H,cAI)
if(_oz(z,53,e,s,gg)){cAI.wxVkey=1
var oHJ=_n('mall-shopping-bag')
_rz(z,oHJ,'compid',54,e,s,gg)
_(cAI,oHJ)
}
h9H.wxXCkey=1
o0H.wxXCkey=1
o0H.wxXCkey=3
cAI.wxXCkey=1
cAI.wxXCkey=3
_(f7H,c8H)
var lIJ=_n('view')
_rz(z,lIJ,'slot',55,e,s,gg)
var aJJ=_n('loading')
_rz(z,aJJ,'compid',56,e,s,gg)
_(lIJ,aJJ)
_(f7H,lIJ)
_(o6H,f7H)
}
o6H.wxXCkey=1
o6H.wxXCkey=3
return r
}
e_[x[14]]={f:m14,j:[],i:[],ti:[],ic:[]}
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
setCssToHead(["[is\x3d\x22components/icon/icon_image\x22]{-ms-flex-align:center;-ms-flex-pack:center;align-items:center;display:-ms-inline-flexbox;display:inline-flex;justify-content:center}\n",])();setCssToHead([],undefined,{path:"./pages/mall_fusion/product_list/app.wxss"})(); 
     		__wxAppCode__['pages/mall_fusion/product_list/_product_list/category_detail_item.wxss'] = setCssToHead([".",[1],"b-inspiration-gift-product-item{background-color:#fefffa;border-radius:0;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;margin-bottom:",[0,24],";overflow:hidden}\n.",[1],"b-inspiration-gift-product-item-margin{margin-left:",[0,32],";margin-right:",[0,22],"}\n.",[1],"b-inspiration-gift-product-item-img-wrap,.",[1],"b-inspiration-gift-product-item-no-stock-wrap{-ms-flex-pack:center;-ms-flex-align:center;align-items:center;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;justify-content:center;position:relative}\n.",[1],"b-inspiration-gift-product-item-no-stock-wrap{bottom:0;-ms-flex-direction:row;flex-direction:row;height:",[0,48],";left:0;position:absolute;right:0}\n.",[1],"b-inspiration-gift-product-item-no-stock-bg{background-color:#000;bottom:0;left:0;opacity:.5;position:absolute;right:0;top:0}\n.",[1],"b-inspiration-gift-product-item-no-stock-label{color:#fefffa;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;z-index:2}\n.",[1],"b-inspiration-gift-product-item-name{-webkit-box-orient:vertical;-webkit-line-clamp:1;color:#343434;display:-webkit-box;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;margin-left:",[0,20],";margin-right:",[0,5],";margin-top:",[0,20],";overflow:hidden;text-overflow:ellipsis;word-break:break-word}\n.",[1],"b-inspiration-gift-product-item-peoples{color:#999;font-family:PingFangSC-Regular;font-size:",[0,18],";font-weight:400;margin-left:",[0,8],";margin-right:auto;margin-top:",[0,8],"}\n.",[1],"b-inspiration-gift-product-item-price-wrap,.",[1],"b-inspiration-gift-unit{-ms-flex-align:end;align-items:flex-end;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row}\n.",[1],"b-inspiration-gift-product-item-price-wrap{-ms-flex-pack:justify;justify-content:space-between;margin-bottom:",[0,20],";margin-top:",[0,12],";width:100%}\n.",[1],"b-inspiration-gift-product-item-price-unit{color:#000;font-family:Neutra Text;font-size:",[0,22],";margin-left:",[0,16],"}\n.",[1],"b-inspiration-gift-product-item-price{color:#000;font-family:Neutra Text;font-size:",[0,34],";font-weight:500;padding-top:",[0,20],"}\n.",[1],"b-inspiration-gift-product-add{-ms-flex-align:end;-ms-flex-negative:0;align-items:flex-end;flex-shrink:0;height:",[0,42],";margin-right:",[0,20],";width:",[0,42],"}\n.",[1],"b-inspiration-gift-product-item-bottom-wrapper{-ms-flex-pack:justify;-ms-flex-align:start;align-items:flex-start;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;justify-content:space-between}\n.",[1],"b-inspiration-gift-product-item-info-activity,.",[1],"c-product-item-info-activity{-ms-flex-align:center;-ms-flex-pack:start;align-items:center;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;justify-content:flex-start;margin-top:",[0,18],";padding-left:",[0,16],"}\n.",[1],"c-product-item-info-activity{margin-top:",[0,14],";padding-left:",[0,20],"}\n.",[1],"c-activiy-name{-webkit-box-orient:vertical;-webkit-line-clamp:1;border:",[0,2]," solid #cfa86c50;border-radius:0;color:#cb9964;display:-webkit-box;font-size:",[0,20],";height:",[0,30],";line-height:",[0,30],";margin-right:",[0,8],";overflow:hidden;padding:0 ",[0,8],";text-overflow:ellipsis;word-break:break-all}\n",],undefined,{path:"./pages/mall_fusion/product_list/_product_list/category_detail_item.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_list/_product_list/category_detail_item.wxml'] = [ $gwx20, './pages/mall_fusion/product_list/_product_list/category_detail_item.wxml' ];
		else __wxAppCode__['pages/mall_fusion/product_list/_product_list/category_detail_item.wxml'] = $gwx20( './pages/mall_fusion/product_list/_product_list/category_detail_item.wxml' );
				__wxAppCode__['pages/mall_fusion/product_list/_product_list/category_detail_item_hor.wxss'] = setCssToHead([".",[1],"c-product-item-hor,.",[1],"c-product-item-img-hor-wrap{-ms-flex-align:center;align-items:center;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;position:relative}\n.",[1],"c-product-item-hor{background-color:#fefffa;padding:",[0,14]," 0}\n.",[1],"c-product-item-img-hor-wrap{-ms-flex-pack:center;border-radius:0;justify-content:center;margin-left:",[0,32],";overflow:hidden}\n.",[1],"c-product-item-img-hor{height:",[0,212],";width:",[0,212],"}\n.",[1],"c-product-item-right-hor{-ms-flex-pack:justify;display:-ms-flexbox;display:flex;-ms-flex:1;flex:1;-ms-flex-direction:column;flex-direction:column;height:",[0,212],";justify-content:space-between;margin-left:",[0,24],"}\n.",[1],"c-product-item-no-stock-wrap-hor{-ms-flex-pack:center;-ms-flex-align:center;align-items:center;bottom:0;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;height:",[0,44],";justify-content:center;left:0;position:absolute;right:0}\n.",[1],"c-product-item-no-stock-bg-hor{background-color:#000;bottom:0;left:0;opacity:.5;position:absolute;right:0;top:0}\n.",[1],"c-product-item-no-stock-label-hor{color:#fefffa;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;z-index:2}\n.",[1],"c-product-item-name-hor{color:#000;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;font-family:PingFangSC-Regular;font-size:",[0,28],";font-weight:400;line-height:",[0,40],";margin-top:",[0,4],";min-height:",[0,40],";padding-right:",[0,32],"}\n.",[1],"line-two{-webkit-box-orient:vertical;-webkit-line-clamp:2;display:-webkit-box;overflow:hidden;text-overflow:ellipsis;word-break:break-all}\n.",[1],"c-product-item-peoples-hor{-ms-flex-item-align:end;align-self:flex-end;color:#999;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;margin-bottom:",[0,2],";margin-left:",[0,10],"}\n.",[1],"c-product-item-price-wrap-hor{-ms-flex-pack:justify;-ms-flex-align:end;align-items:flex-end;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;justify-content:space-between;margin-bottom:",[0,14],";margin-right:",[0,32],"}\n.",[1],"c-product-item-price-hor{color:#000;font-family:Neutra Text;font-size:",[0,34],";font-weight:500}\n.",[1],"c-product-item-price-hor-unit{color:#000;font-family:Neutra Text;font-size:",[0,22],"}\n.",[1],"c-product-add-hor{-ms-flex-item-align:end;-ms-flex-negative:0;align-self:flex-end;flex-shrink:0;height:",[0,48],";width:",[0,48],"}\n.",[1],"c-product-item-divider{background-color:#e7e7e7;bottom:0;height:",[0,1],";left:",[0,32],";position:absolute;right:",[0,32],"}\n.",[1],"c-product-item-info-activity{-ms-flex-align:center;-ms-flex-pack:start;align-items:center;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;justify-content:flex-start;margin-top:",[0,6],"}\n.",[1],"c-activiy-name{-webkit-box-orient:vertical;-webkit-line-clamp:1;border:",[0,2]," solid #cfa86c50;border-radius:0;color:#cb9964;display:-webkit-box;font-size:",[0,20],";height:",[0,30],";line-height:",[0,30],";margin-right:",[0,8],";overflow:hidden;padding:0 ",[0,8],";text-overflow:ellipsis;word-break:break-all}\n.",[1],"c-product-item__info,.",[1],"c-product-item__info_price{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column}\n.",[1],"c-product-item__info_price{-ms-flex-align:end;align-items:flex-end;-ms-flex-direction:row;flex-direction:row}\n",],undefined,{path:"./pages/mall_fusion/product_list/_product_list/category_detail_item_hor.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_list/_product_list/category_detail_item_hor.wxml'] = [ $gwx20, './pages/mall_fusion/product_list/_product_list/category_detail_item_hor.wxml' ];
		else __wxAppCode__['pages/mall_fusion/product_list/_product_list/category_detail_item_hor.wxml'] = $gwx20( './pages/mall_fusion/product_list/_product_list/category_detail_item_hor.wxml' );
				__wxAppCode__['pages/mall_fusion/product_list/_product_list/image_module.wxss'] = setCssToHead([".",[1],"b-mall-fusion-banner-wrap{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;height:",[0,932],";overflow:hidden;position:relative;width:",[0,750],"}\n.",[1],"b-mall-fusion-banner-indicator{-ms-flex-pack:start;background-color:#999;bottom:",[0,20],";display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;height:",[0,4],";justify-content:flex-start;position:absolute;right:",[0,40],";width:",[0,120],"}\n.",[1],"b-mall-fusion-banner-top-img{height:",[0,308],";width:100%}\n.",[1],"b-mall-fusion-banner-body,.",[1],"b-mall-fusion-banner-item-img{width:100%}\n.",[1],"b-mall-fusion-body{background-color:#adff2f;height:100%;width:100%}\n.",[1],"b-mall-fusion-banner-btn-wrap{-ms-flex-align:center;-ms-flex-pack:distribute;align-items:center;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;height:",[0,228],";justify-content:space-around}\n.",[1],"b-mall-fusion-banner-btn-img{height:",[0,104],";width:",[0,312],"}\n",],undefined,{path:"./pages/mall_fusion/product_list/_product_list/image_module.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_list/_product_list/image_module.wxml'] = [ $gwx20, './pages/mall_fusion/product_list/_product_list/image_module.wxml' ];
		else __wxAppCode__['pages/mall_fusion/product_list/_product_list/image_module.wxml'] = $gwx20( './pages/mall_fusion/product_list/_product_list/image_module.wxml' );
				__wxAppCode__['pages/mall_fusion/product_list/_product_list/magic_module.wxss'] = setCssToHead([".",[1],"b-magic-cube-item,.",[1],"b-magic-cube-wrap{display:-ms-flexbox;display:flex;overflow:hidden}\n.",[1],"b-magic-cube-wrap{-ms-flex-direction:column;flex-direction:column;position:relative;width:100%}\n.",[1],"b-magic-cube-item{background-color:#fefffa;-ms-flex-direction:row;flex-direction:row;position:absolute}\n.",[1],"b-magic-cube-item-img{height:100%;width:100%}\n.",[1],"b-magic-cube-wrap-rn{background:#fefffa;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;padding-bottom:",[0,20],";padding-top:",[0,20],";width:100%}\n",],undefined,{path:"./pages/mall_fusion/product_list/_product_list/magic_module.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_list/_product_list/magic_module.wxml'] = [ $gwx20, './pages/mall_fusion/product_list/_product_list/magic_module.wxml' ];
		else __wxAppCode__['pages/mall_fusion/product_list/_product_list/magic_module.wxml'] = $gwx20( './pages/mall_fusion/product_list/_product_list/magic_module.wxml' );
				__wxAppCode__['pages/mall_fusion/product_list/_product_list/mall_component_a.wxss'] = setCssToHead([".",[1],"b-mall-component-a-wrap{-ms-flex-item-align:stretch;align-self:stretch;background-color:#fefffa;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;overflow:hidden}\n.",[1],"b-mall-component-a-top{-ms-flex-pack:center;-ms-flex-align:center;align-items:center;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;height:",[0,304],";justify-content:center}\n.",[1],"b-mall-component-a-top-img{height:",[0,304],";overflow:hidden;width:100%}\n.",[1],"b-mall-component-a-bottom{-ms-flex-pack:start;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;-ms-flex-wrap:wrap;flex-wrap:wrap;justify-content:flex-start;margin-top:",[0,8],"}\n.",[1],"b-mall-component-a-line{background-color:#ebebeb;bottom:",[0,20],";height:",[0,334],";position:absolute;right:0;top:",[0,20],";width:",[0,2],";z-index:1}\n.",[1],"b-mall-component-a-bottom-item{background-color:#fefffa;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;overflow:hidden;position:relative}\n.",[1],"b-mall-component-a-bottom-item-placeholder{height:",[0,8],";width:",[0,8],"}\n.",[1],"b-mall-component-a-bottom-item-img-wrap{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;position:relative}\n.",[1],"b-mall-component-a-bottom-item-sold-out-wrap{-ms-flex-pack:center;-ms-flex-align:center;align-items:center;bottom:0;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;height:",[0,36],";justify-content:center;left:0;position:absolute;right:0}\n.",[1],"b-mall-component-a-bottom-item-sold-out-bg{background-color:rgba(0,0,0,.5);bottom:0;left:0;position:absolute;right:0;top:0;z-index:1}\n.",[1],"b-mall-component-a-bottom-item-sold-out-title{color:#fefffa;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;z-index:2}\n.",[1],"b-mall-component-a-bottom-item-name-wrap{-ms-flex-pack:justify;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;height:100%;justify-content:space-between;margin-bottom:",[0,16],";margin-left:",[0,16],";margin-top:",[0,12],"}\n.",[1],"b-mall-component-a-bottom-item-name{-webkit-box-orient:vertical;-webkit-line-clamp:1;color:#000;display:-webkit-box;flex-shrink:0;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;overflow:hidden;text-overflow:ellipsis;word-break:break-all}\n.",[1],"b-mall-component-a-bottom-item-price-wrap{-ms-flex-align:start;-ms-flex-pack:justify;align-items:flex-start;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;height:100%;justify-content:space-between;margin-top:",[0,10],"}\n.",[1],"b-mall-component-a-bottom-item-product-add{height:",[0,40],";margin-right:",[0,20],";width:",[0,40],"}\n.",[1],"b-mall-component-a-bottom-item-price{color:#000;font-family:Neutra Text;font-size:",[0,28],";font-weight:500}\n.",[1],"b-mall-component-a-bottom-item-price-w{-ms-flex-align:end;align-items:flex-end;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row}\n.",[1],"b-mall-component-a-bottom-item-price-unit{color:#000;font-size:",[0,20],";padding-bottom:",[0,1],"}\n.",[1],"c-product-item-info-activity{-ms-flex-align:center;-ms-flex-pack:start;align-items:center;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;justify-content:flex-start;margin-top:",[0,8],"}\n.",[1],"c-activiy-name{-webkit-box-orient:vertical;-webkit-line-clamp:1;border:",[0,2]," solid #cfa86c50;color:#cb9964;display:-webkit-box;font-size:",[0,20],";height:",[0,30],";line-height:",[0,30],";margin-right:",[0,8],";overflow:hidden;padding:0 ",[0,8],";text-overflow:ellipsis;word-break:break-all}\n",],undefined,{path:"./pages/mall_fusion/product_list/_product_list/mall_component_a.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_list/_product_list/mall_component_a.wxml'] = [ $gwx20, './pages/mall_fusion/product_list/_product_list/mall_component_a.wxml' ];
		else __wxAppCode__['pages/mall_fusion/product_list/_product_list/mall_component_a.wxml'] = $gwx20( './pages/mall_fusion/product_list/_product_list/mall_component_a.wxml' );
				__wxAppCode__['pages/mall_fusion/product_list/_product_list/mall_component_b.wxss'] = setCssToHead([".",[1],"b-mall-component-b-item-wrap,.",[1],"b-mall-component-b-wrap{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column}\n.",[1],"b-mall-component-b-item-margin{margin-bottom:",[0,20],"}\n.",[1],"b-mall-component-b-top{-ms-flex-align:center;-ms-flex-pack:center;align-items:center;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;justify-content:center}\n.",[1],"b-mall-component-b-top-img{background-color:#fefffa;border-top-left-radius:",[0,8],";border-top-right-radius:",[0,8],";height:",[0,302],";width:100%}\n.",[1],"b-mall-component-b-bottom{-ms-flex-pack:justify;-ms-flex-align:center;align-items:center;background-color:#fefffa;border-bottom-left-radius:",[0,8],";border-bottom-right-radius:",[0,8],";display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;justify-content:space-between}\n.",[1],"b-mall-component-b-bottom-left{-ms-flex-align:start;-ms-flex-pack:center;align-items:flex-start;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;justify-content:center;margin:",[0,32]," 0 ",[0,32]," ",[0,24],"}\n.",[1],"b-mall-component-b-bottom-wrap{-ms-flex-align:end;-ms-flex-pack:start;align-items:flex-end;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;justify-content:flex-start}\n.",[1],"b-mall-component-b-bottom-left-name{-webkit-box-orient:vertical;-webkit-line-clamp:1;color:#111;display:-webkit-box;font-family:PingFangSC-Medium;font-size:",[0,32],";font-weight:500;max-width:",[0,400],";overflow:hidden;text-overflow:ellipsis;word-break:break-word}\n.",[1],"b-mall-component-b-bottom-left-subtitle{color:#999;font-family:PingFangSC-Regular;font-size:",[0,22],";font-weight:400}\n.",[1],"b-mall-component-b-bottom-right{-ms-flex-align:end;align-items:flex-end;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;margin-left:",[0,8],"}\n.",[1],"b-mall-component-b-bottom-right-price-unit{color:#000;font-family:Neutra Text;font-size:",[0,22],";font-weight:400}\n.",[1],"b-mall-component-b-bottom-right-price{color:#000;font-family:Neutra Text;font-size:",[0,34],";font-weight:500;margin-right:",[0,16],"}\n.",[1],"b-mall-component-b-bottom-right-btn{-ms-flex-pack:center;-ms-flex-align:center;align-items:center;background-color:#000;border-radius:",[0,4],";display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;height:",[0,64],";justify-content:center;margin-right:",[0,24],";width:",[0,144],"}\n.",[1],"b-mall-component-b-bottom-right-btn-disable{background-color:#ccc}\n.",[1],"b-mall-component-b-bottom-right-btn-title{color:#fefffa;font-size:",[0,24],";font-weight:400}\n.",[1],"c-product-item-info-activity{-ms-flex-align:center;-ms-flex-pack:start;align-items:center;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;justify-content:flex-start;margin-top:",[0,8],"}\n.",[1],"c-activiy-name{-webkit-box-orient:vertical;-webkit-line-clamp:1;border:",[0,2]," solid #cfa86c50;color:#cb9964;display:-webkit-box;font-size:",[0,20],";height:",[0,30],";line-height:",[0,30],";margin-right:",[0,8],";overflow:hidden;padding:0 ",[0,8],";text-overflow:ellipsis;word-break:break-all}\n",],undefined,{path:"./pages/mall_fusion/product_list/_product_list/mall_component_b.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_list/_product_list/mall_component_b.wxml'] = [ $gwx20, './pages/mall_fusion/product_list/_product_list/mall_component_b.wxml' ];
		else __wxAppCode__['pages/mall_fusion/product_list/_product_list/mall_component_b.wxml'] = $gwx20( './pages/mall_fusion/product_list/_product_list/mall_component_b.wxml' );
				__wxAppCode__['pages/mall_fusion/product_list/_product_list/mall_component_c.wxss'] = setCssToHead([".",[1],"b-mall-component-c-list{-ms-flex-align:center;align-items:center;overflow:hidden}\n.",[1],"b-mall-component-c-list,.",[1],"b-mall-component-c-wrap{-ms-flex-item-align:stretch;align-self:stretch;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column}\n.",[1],"b-mall-component-c-top{-ms-flex-align:center;-ms-flex-pack:center;align-items:center;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;justify-content:center}\n.",[1],"b-mall-component-c-top-img{height:",[0,302],";overflow:hidden;width:100%}\n.",[1],"b-mall-component-c-bottom{-ms-flex-align:center;align-items:center;background-color:#fefffa;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;height:",[0,280],";overflow:hidden}\n.",[1],"b-mall-component-c-bottom-img{height:",[0,236],";margin-left:",[0,24],";width:",[0,236],"}\n.",[1],"b-mall-component-c-bottom-product-info-wrap{-ms-flex-pack:center;-ms-flex-item-align:stretch;align-self:stretch;display:-ms-flexbox;display:flex;-ms-flex:1;flex:1;-ms-flex-direction:column;flex-direction:column;justify-content:center;margin-left:",[0,24],";margin-right:",[0,40],";padding-bottom:",[0,24],";padding-top:",[0,24],"}\n.",[1],"b-mall-component-c-bottom-product-info-name{-webkit-box-orient:vertical;-webkit-line-clamp:1;color:#000;display:-webkit-box;font-size:",[0,32],";overflow:hidden;text-overflow:ellipsis;word-break:break-word}\n.",[1],"b-mall-component-c-bottom-product-info-desc{color:#999;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;margin-top:",[0,4],";width:",[0,368],"}\n.",[1],"b-mall-component-c-bottom-product-info-price-unit{color:#000;font-family:Neutra Text;font-size:",[0,22],";padding-bottom:",[0,2],"}\n.",[1],"b-mall-component-c-bottom-product-info-price{color:#000;font-family:Neutra Text;font-size:",[0,32],"}\n.",[1],"b-mall-component-c-bottom-product-info-btn{-ms-flex-pack:center;-ms-flex-align:center;align-items:center;background-color:#000;border-radius:",[0,4],";display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;height:",[0,64],";justify-content:center;margin-top:",[0,16],";width:",[0,144],"}\n.",[1],"b-mall-component-c-bottom-product-info-btn-disabled{background-color:#ccc}\n.",[1],"b-mall-component-c-bottom-product-info-btn-title{color:#fefffa;font-size:",[0,24],"}\n.",[1],"b-mall-component-c-bottom-product-info-bottom,.",[1],"c-product-item-info-activity{-ms-flex-pack:start;-ms-flex-align:end;align-items:flex-end;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;justify-content:flex-start}\n.",[1],"c-product-item-info-activity{-ms-flex-align:center;align-items:center;margin-top:",[0,8],"}\n.",[1],"c-activiy-name{-webkit-box-orient:vertical;-webkit-line-clamp:1;border:",[0,2]," solid #cfa86c50;color:#cb9964;display:-webkit-box;font-size:",[0,20],";height:",[0,30],";line-height:",[0,30],";margin-right:",[0,8],";overflow:hidden;padding:0 ",[0,8],";text-overflow:ellipsis;word-break:break-all}\n",],undefined,{path:"./pages/mall_fusion/product_list/_product_list/mall_component_c.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_list/_product_list/mall_component_c.wxml'] = [ $gwx20, './pages/mall_fusion/product_list/_product_list/mall_component_c.wxml' ];
		else __wxAppCode__['pages/mall_fusion/product_list/_product_list/mall_component_c.wxml'] = $gwx20( './pages/mall_fusion/product_list/_product_list/mall_component_c.wxml' );
				__wxAppCode__['pages/mall_fusion/product_list/_product_list/mall_filter.wxss'] = setCssToHead([".",[1],"b-mall-fusion-fresh-food-filter{-ms-flex-pack:justify;-ms-flex-align:center;align-items:center;background-color:#fefffa;border-bottom:",[0,2]," solid #eee;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;height:",[0,88],";justify-content:space-between}\n.",[1],"b-mall-fusion-fresh-food-filter-left,.",[1],"b-mall-fusion-fresh-food-filter-left-item{-ms-flex-item-align:stretch;align-self:stretch;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row}\n.",[1],"b-mall-fusion-fresh-food-filter-left{margin-left:",[0,32],"}\n.",[1],"b-mall-fusion-fresh-food-filter-left-item{-ms-flex-align:center;align-items:center;margin-right:",[0,64],"}\n.",[1],"b-mall-fusion-fresh-food-filter-left-item-label{color:#999;font-family:PingFangSC-Regular;font-size:",[0,28],";font-weight:400}\n.",[1],"b-mall-fusion-fresh-food-filter-left-item-label-selected{color:#000}\n.",[1],"b-mall-fusion-fresh-food-filter-left-item-arrow-wrap{-ms-flex-align:center;-ms-flex-pack:distribute;align-items:center;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;height:",[0,20],";justify-content:space-around;margin-left:",[0,8],"}\n.",[1],"b-mall-fusion-fresh-food-filter-left-item-arrow-img{height:",[0,32],";width:",[0,32],"}\n.",[1],"b-mall-fusion-fresh-food-filter-right-img-wrap{background:0 0;height:",[0,40],";margin-right:",[0,30],";width:",[0,40],"}\n.",[1],"b-mall-fusion-fresh-food-filter-right-img{height:",[0,32],";width:",[0,32],"}\n",],undefined,{path:"./pages/mall_fusion/product_list/_product_list/mall_filter.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_list/_product_list/mall_filter.wxml'] = [ $gwx20, './pages/mall_fusion/product_list/_product_list/mall_filter.wxml' ];
		else __wxAppCode__['pages/mall_fusion/product_list/_product_list/mall_filter.wxml'] = $gwx20( './pages/mall_fusion/product_list/_product_list/mall_filter.wxml' );
				__wxAppCode__['pages/mall_fusion/product_list/_product_list/mall_tab.wxss'] = setCssToHead([".",[1],"b-mall-fusion-fresh-food-tab{background-color:#fefffa;border-bottom:solid;border-bottom-color:#eee;border-bottom-width:",[0,2],";height:",[0,104],";line-height:",[0,104],";white-space:nowrap;width:100%}\n.",[1],"b-mall-fusion-fresh-food-tab-show{opacity:1;pointer-events:all}\n.",[1],"b-mall-fusion-fresh-food-tab-hidden{opacity:0;pointer-events:none}\n.",[1],"b-mall-fusion-fresh-food-tab-label{color:#999;font-family:PingFangSC-Regular;font-size:",[0,32],";font-weight:400}\n.",[1],"b-mall-fusion-fresh-food-tab-label-selected{color:#000;font-family:PingFangSC-Medium;font-size:",[0,32],";font-weight:500}\n.",[1],"b-mall-fusion-fresh-food-tab-placeholder-item{display:inline-block;height:",[0,104],";vertical-align:middle;width:",[0,32],"}\n.",[1],"b-mall-fusion-fresh-food-tab-item{-ms-flex-align:center;-ms-flex-pack:center;align-items:center;background-color:#fefffa;display:inline-block;-ms-flex-direction:column;flex-direction:column;height:",[0,104],";justify-content:center;padding-left:",[0,30],";padding-right:",[0,30],";position:relative}\n.",[1],"b-mall-fusion-fresh-food-tab-item-selected{background-color:#000;bottom:0;height:",[0,4],";left:0;position:absolute;right:0}\n",],undefined,{path:"./pages/mall_fusion/product_list/_product_list/mall_tab.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_list/_product_list/mall_tab.wxml'] = [ $gwx20, './pages/mall_fusion/product_list/_product_list/mall_tab.wxml' ];
		else __wxAppCode__['pages/mall_fusion/product_list/_product_list/mall_tab.wxml'] = $gwx20( './pages/mall_fusion/product_list/_product_list/mall_tab.wxml' );
				__wxAppCode__['pages/mall_fusion/product_list/_product_list/navigation_module.wxss'] = setCssToHead([".",[1],"b-mall-fusion-navigation-m{-ms-flex-align:center;align-items:center;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;overflow:hidden}\n",],undefined,{path:"./pages/mall_fusion/product_list/_product_list/navigation_module.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_list/_product_list/navigation_module.wxml'] = [ $gwx20, './pages/mall_fusion/product_list/_product_list/navigation_module.wxml' ];
		else __wxAppCode__['pages/mall_fusion/product_list/_product_list/navigation_module.wxml'] = $gwx20( './pages/mall_fusion/product_list/_product_list/navigation_module.wxml' );
				__wxAppCode__['pages/mall_fusion/product_list/_product_list/poster_module.wxss'] = setCssToHead([".",[1],"b-mall-fusion-banner-top-img-wrap{display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;overflow:hidden}\n.",[1],"b-mall-fusion-banner-top-img{-ms-flex:1;flex:1;width:100%}\n",],undefined,{path:"./pages/mall_fusion/product_list/_product_list/poster_module.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_list/_product_list/poster_module.wxml'] = [ $gwx20, './pages/mall_fusion/product_list/_product_list/poster_module.wxml' ];
		else __wxAppCode__['pages/mall_fusion/product_list/_product_list/poster_module.wxml'] = $gwx20( './pages/mall_fusion/product_list/_product_list/poster_module.wxml' );
				__wxAppCode__['pages/mall_fusion/product_list/_product_list/product_module.wxss'] = setCssToHead([],undefined,{path:"./pages/mall_fusion/product_list/_product_list/product_module.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_list/_product_list/product_module.wxml'] = [ $gwx20, './pages/mall_fusion/product_list/_product_list/product_module.wxml' ];
		else __wxAppCode__['pages/mall_fusion/product_list/_product_list/product_module.wxml'] = $gwx20( './pages/mall_fusion/product_list/_product_list/product_module.wxml' );
				__wxAppCode__['pages/mall_fusion/product_list/_product_list/top_menu_module.wxss'] = setCssToHead([".",[1],"mall-fusion-top-menu-module{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column}\n",],undefined,{path:"./pages/mall_fusion/product_list/_product_list/top_menu_module.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_list/_product_list/top_menu_module.wxml'] = [ $gwx20, './pages/mall_fusion/product_list/_product_list/top_menu_module.wxml' ];
		else __wxAppCode__['pages/mall_fusion/product_list/_product_list/top_menu_module.wxml'] = $gwx20( './pages/mall_fusion/product_list/_product_list/top_menu_module.wxml' );
				__wxAppCode__['pages/mall_fusion/product_list/components/coupon_module.wxss'] = setCssToHead([".",[1],"c-coupon{position:relative}\n.",[1],"c-coupon-hotspot{position:absolute;z-index:1}\n.",[1],"c-coupon-img{width:100%}\n",],undefined,{path:"./pages/mall_fusion/product_list/components/coupon_module.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_list/components/coupon_module.wxml'] = [ $gwx20, './pages/mall_fusion/product_list/components/coupon_module.wxml' ];
		else __wxAppCode__['pages/mall_fusion/product_list/components/coupon_module.wxml'] = $gwx20( './pages/mall_fusion/product_list/components/coupon_module.wxml' );
				__wxAppCode__['pages/mall_fusion/product_list/index.wxss'] = setCssToHead([".",[1],"p-mall-fusion-product-list,.",[1],"p-mall-fusion-product-list-wrap{background-color:#f6f6f6;display:-ms-flexbox;display:flex;-ms-flex:1;flex:1;position:relative}\n.",[1],"p-mall-fusion-product-list-wrap{-ms-flex-direction:column;flex-direction:column;height:100%}\n.",[1],"p-mall-fusion-product-list{-ms-flex-direction:row;flex-direction:row;overflow:hidden;width:100%}\n.",[1],"p-mall-fusion-product-list-module-wrap{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;position:relative;z-index:10}\n.",[1],"p-mall-fusion-product-list-bg{background:-webkit-gradient(linear,left top,left bottom,from(#fefffa),to(#f6f6f6));background:-o-linear-gradient(top,#fefffa 0,#f6f6f6 100%);background:linear-gradient(180deg,#fefffa,#f6f6f6);height:",[0,2000],";left:0;position:absolute;right:0;top:",[0,500],"}\n.",[1],"p-mall-fusion-product-list-scroll{height:100%;position:relative;width:100%}\n.",[1],"p-mall-fusion-product-tip{-ms-flex-pack:center;-ms-flex-align:center;align-items:center;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;height:",[0,200],";justify-content:center;width:100%;z-index:10}\n.",[1],"p-mall-fusion-product-tip-label{color:#c2c2c2;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400}\n.",[1],"p-mall-fusion-product-back-top{-ms-flex-pack:center;-ms-flex-align:center;align-items:center;background-color:#fefffa;border-radius:",[0,40],";bottom:",[0,60],";display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;height:",[0,80],";justify-content:center;position:absolute;right:",[0,32],";width:",[0,80],";z-index:400}\n.",[1],"p-mall-fusion-product-back-top-img{height:",[0,32],";width:",[0,48],"}\n.",[1],"p-mall-fusion-product-no-wrap,.",[1],"p-mall-fusion-product-wrap{display:-ms-flexbox;display:flex;position:relative;z-index:10}\n.",[1],"p-mall-fusion-product-wrap{-ms-flex-direction:row;flex-direction:row;-ms-flex-wrap:wrap;flex-wrap:wrap}\n.",[1],"p-mall-fusion-product-no-wrap{-ms-flex-direction:column;flex-direction:column}\n.",[1],"p-mall-fusion-product-bg{height:",[0,320],";left:0;position:absolute;right:0;top:0;z-index:1}\n.",[1],"p-mall-fusion-product-bag-bg{background-color:#000;bottom:0;left:0;opacity:.6;position:absolute;right:0;top:0;z-index:30}\n.",[1],"p-mall-fusion-product-scroll-items{-webkit-box-sizing:border-box;box-sizing:border-box;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;-ms-flex-wrap:wrap;flex-wrap:wrap}\n.",[1],"p-mall-fusion-inspiration-gift-product-no-wrap{background-color:#fefffa;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;padding-top:",[0,30],"}\n.",[1],"p-mall-fusion-inspiration-gift-product-wrap{display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;-ms-flex-wrap:wrap;flex-wrap:wrap;padding-top:",[0,32],";position:relative}\n.",[1],"b-mall-fusion-recommend-scroll__column-1{margin-left:",[0,24],";margin-right:",[0,24],"}\n",],undefined,{path:"./pages/mall_fusion/product_list/index.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_list/index.wxml'] = [ $gwx20, './pages/mall_fusion/product_list/index.wxml' ];
		else __wxAppCode__['pages/mall_fusion/product_list/index.wxml'] = $gwx20( './pages/mall_fusion/product_list/index.wxml' );
		 
     ;var __subPageFrameEndTime__ = Date.now() 	 