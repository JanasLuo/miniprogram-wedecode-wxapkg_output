     var __subPageFrameStartTime__ = __subPageFrameStartTime__ || Date.now();      var __webviewId__ = __webviewId__;      var __wxAppCode__= __wxAppCode__ || {};      var __WXML_GLOBAL__= __WXML_GLOBAL__ || {entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};      var __vd_version_info__=__vd_version_info__||{};      
     /*v0.5vv_20211229_syb_scopedata*/window.__wcc_version__='v0.5vv_20211229_syb_scopedata';window.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx25=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx25:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx25 || [];
function gz$gwx25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_1)return __WXML_GLOBAL__.ops_cached.$gwx25_1
__WXML_GLOBAL__.ops_cached.$gwx25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx25_1);return __WXML_GLOBAL__.ops_cached.$gwx25_1
}
function gz$gwx25_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_2)return __WXML_GLOBAL__.ops_cached.$gwx25_2
__WXML_GLOBAL__.ops_cached.$gwx25_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'count-box'])
Z([a,[3,'width:'],[[6],[[7],[3,'_options']],[3,'width']],[3,'rpx;']])
Z([3,'viewport'])
Z([a,[3,'height:'],[[6],[[7],[3,'_options']],[3,'height']],z[1][3]])
Z([[7],[3,'animationData']])
Z([3,'colunm-wrap'])
Z([[7],[3,'columns']])
Z([3,'index'])
Z([3,'item'])
Z([a,[3,'color:'],[[6],[[7],[3,'_options']],[3,'color']],[3,';height:'],z[3][2],[3,'rpx;line-height:'],z[3][2],z[1][3],[[6],[[7],[3,'_options']],[3,'columnStyle']]])
Z([a,[[7],[3,'item']]])
})(__WXML_GLOBAL__.ops_cached.$gwx25_2);return __WXML_GLOBAL__.ops_cached.$gwx25_2
}
function gz$gwx25_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_3)return __WXML_GLOBAL__.ops_cached.$gwx25_3
__WXML_GLOBAL__.ops_cached.$gwx25_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'hide'])
Z([1,false])
Z([3,'dialog-shadow'])
Z(z[2])
Z(z[2])
Z([3,'dialog-box'])
Z([[2,'!'],[[7],[3,'extracted']]])
Z([3,'_randomMoney'])
Z([3,'dialog-main-image-wrap column'])
Z([3,'dialog-main-image'])
Z([3,'widthFix'])
Z([3,'https://assets.cumen.fun/upload/017cdaf1-c5fa-788e-eea2-d0ee249f902b/018de425-3629-5062-f058-a0d0fdfd2de4'])
Z([3,'container'])
Z([3,'info-wrap'])
Z([3,'margin-top:818rpx;'])
Z([3,'info-image'])
Z([3,'aspectFit'])
Z([[7],[3,'clubIcon']])
Z([3,'info-title'])
Z([a,[[7],[3,'clubName']]])
Z([[7],[3,'transformAnimation']])
Z(z[9])
Z([3,'opacity:0'])
Z(z[10])
Z(z[11])
Z([3,'https://assets.cumen.fun/upload/017cdaf1-c5fa-788e-eea2-d0ee249f902b/018de425-5b32-39e7-402b-2d4e89109af0'])
Z(z[13])
Z(z[14])
Z([3,'margin-top:390rpx;'])
Z(z[16])
Z(z[17])
Z(z[18])
Z(z[19])
Z([a,z[20][1]])
Z([3,'info-desc'])
Z([3,'恭喜你获得'])
Z([3,'money'])
Z([3,'animate-number'])
Z([1,15])
Z([1,588])
Z([1,0.88])
Z([[7],[3,'options']])
Z([[7],[3,'money']])
Z([3,'poem-image'])
Z(z[11])
Z([[7],[3,'poemImageUrl']])
Z([3,'desc-wrap'])
Z([3,'text normal-desc'])
Z([3,'红包现金将在抽取后第二个工作日完成打款请在'])
Z([3,'_handleToIncomeList'])
Z([3,'text underline-desc'])
Z([3,'我赚到的'])
Z(z[48])
Z([3,'中查看'])
Z(z[1])
Z([3,'dialog-close'])
Z([3,'aspectFill'])
Z([3,'../../../../../../assets/images/close-qrcode.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx25_3);return __WXML_GLOBAL__.ops_cached.$gwx25_3
}
function gz$gwx25_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_4)return __WXML_GLOBAL__.ops_cached.$gwx25_4
__WXML_GLOBAL__.ops_cached.$gwx25_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'hide'])
Z([1,false])
Z([3,'dialog-shadow'])
Z(z[2])
Z(z[2])
Z([3,'dialog-box'])
Z([3,'dialog-main-image-wrap column'])
Z([3,'dialog-main-image'])
Z([3,'widthFix'])
Z([3,'https://assets.cumen.fun/upload/017cdaf1-c5fa-788e-eea2-d0ee249f902b/018de425-5b32-39e7-402b-2d4e89109af0'])
Z([3,'container'])
Z([3,'info-wrap'])
Z([3,'margin-top:390rpx;'])
Z([3,'info-image'])
Z([3,'aspectFit'])
Z([[7],[3,'clubIcon']])
Z([3,'info-title'])
Z([a,[[7],[3,'clubName']]])
Z([3,'info-desc'])
Z([3,'恭喜你获得'])
Z([3,'money'])
Z([a,[[7],[3,'money']]])
Z([3,'poem-image'])
Z(z[9])
Z([[7],[3,'poemImageUrl']])
Z([3,'desc-wrap'])
Z([3,'text normal-desc'])
Z([3,'红包现金将在抽取后第二个工作日完成打款请在'])
Z([3,'_handleToIncomeList'])
Z([3,'text underline-desc'])
Z([3,'我赚到的'])
Z(z[27])
Z([3,'中查看'])
Z(z[1])
Z([3,'dialog-close'])
Z([3,'aspectFill'])
Z([3,'../../../../../../assets/images/close-qrcode.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx25_4);return __WXML_GLOBAL__.ops_cached.$gwx25_4
}
function gz$gwx25_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_5)return __WXML_GLOBAL__.ops_cached.$gwx25_5
__WXML_GLOBAL__.ops_cached.$gwx25_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'transparent'])
Z([1,true])
Z([3,'navbar-content'])
Z([3,'left'])
Z([[7],[3,'clubInfo']])
Z([3,'club-logo'])
Z([[6],[[6],[[7],[3,'clubInfo']],[3,'profile']],[3,'avatarUrl']])
Z([3,'club-name'])
Z([a,[[6],[[6],[[7],[3,'clubInfo']],[3,'profile']],[3,'nickname']]])
Z([3,'share-btn-container'])
Z([3,'share-btn'])
Z([3,'aspectFit'])
Z([3,'../../images/ic_share.png'])
Z([3,'trans-share-btn'])
Z([3,'share'])
Z([3,'page-root'])
Z([3,'onBindPhoneNumberSucceed'])
Z([[7],[3,'hasDataLoaded']])
Z([3,'bottom-button-container'])
Z([a,[3,'bottom:'],[[7],[3,'bottomBtnInset']],[3,'px;']])
Z([[2,'!='],[[7],[3,'eventStatus']],[1,'on-going']])
Z([[2,'!='],[[7],[3,'drawStatus']],[1,'drawn']])
Z([3,'ended-button'])
Z([3,'活动已结束'])
Z([3,'progress-container'])
Z([3,'#FF598A'])
Z(z[0])
Z([3,'40rpx'])
Z([3,'progress-bar-full'])
Z([3,'100'])
Z([3,'80rpx'])
Z([3,'progress-text'])
Z([a,[[7],[3,'progressText']]])
Z([3,'onShowMyDrawResultClicked'])
Z([3,'action-button-small'])
Z([3,'已参与抽奖'])
Z([[2,'!'],[[7],[3,'clubInfo']]])
Z([3,'onCreateClubClicked'])
Z([3,'action-button'])
Z([3,'成为主理人'])
Z([[2,'=='],[[7],[3,'drawStatus']],[1,'not-in']])
Z([3,'onCreatePostClicked'])
Z(z[38])
Z([3,'马上整活'])
Z([[2,'=='],[[7],[3,'drawStatus']],[1,'take-part']])
Z(z[24])
Z(z[25])
Z(z[0])
Z(z[27])
Z([3,'progress-bar'])
Z([[7],[3,'progress']])
Z(z[30])
Z(z[31])
Z([a,z[32][1]])
Z(z[41])
Z(z[34])
Z(z[43])
Z(z[24])
Z(z[25])
Z(z[0])
Z(z[27])
Z(z[28])
Z(z[29])
Z(z[30])
Z(z[31])
Z([a,z[32][1]])
Z([[2,'=='],[[7],[3,'drawStatus']],[1,'can-draw']])
Z([3,'onWithdrawRedpocketClicked'])
Z(z[34])
Z([3,'抽踏春红包'])
Z(z[33])
Z(z[34])
Z(z[35])
Z([3,'onRulesBtnClicked'])
Z([3,'rules-btn'])
Z([a,[3,'top:'],[[7],[3,'rulesBtnTop']],z[19][3]])
Z([3,'规则'])
Z([3,'onRulesClosed'])
Z(z[77])
Z([3,'0'])
Z([3,''])
Z(z[1])
Z([3,'活动规则说明'])
Z([[7],[3,'showRulesPopup']])
Z([3,'rules-scroll-view'])
Z(z[1])
Z(z[1])
Z([1,false])
Z([3,'rules-image'])
Z([3,'widthFix'])
Z([[7],[3,'rulesImage']])
Z([3,'onDrawClosed'])
Z([3,'animation-dialog'])
Z([3,'money-dialog'])
Z([3,'injectedmodalid'])
Z([3,'injecteddialogid'])
Z([3,'injectedimgdialogid'])
Z([3,'_handleCloseBottomSheet'])
Z(z[97])
Z([3,'injectedbottomsheetid'])
Z([[7],[3,'keyboardHeight']])
Z([3,'injectedactionsheetid'])
Z([3,'onInjectedErrorStateRetryClicked'])
Z([3,'injectederrorstate'])
})(__WXML_GLOBAL__.ops_cached.$gwx25_5);return __WXML_GLOBAL__.ops_cached.$gwx25_5
}
__WXML_GLOBAL__.ops_set.$gwx25=z;
__WXML_GLOBAL__.ops_init.$gwx25=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./packages/limited-time-events/components/recall-event-prompt-dialog/recall-event-prompt-dialog.wxml','./packages/limited-time-events/pages/recall-event/components/animate-number/animate-number.wxml','./packages/limited-time-events/pages/recall-event/components/animation-image-dialog/animation-image-dialog.wxml','./packages/limited-time-events/pages/recall-event/components/money-dialog/money-dialog.wxml','./packages/limited-time-events/pages/recall-event/recall-event.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx25_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx25_2()
var xC=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oD=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var fE=_mz(z,'view',['animation',4,'calss',1],[],e,s,gg)
var cF=_v()
_(fE,cF)
var hG=function(cI,oH,oJ,gg){
var aL=_mz(z,'view',['class',8,'style',1],[],cI,oH,gg)
var tM=_oz(z,10,cI,oH,gg)
_(aL,tM)
_(oJ,aL)
return oJ
}
cF.wxXCkey=2
_2z(z,6,hG,e,s,gg,cF,'item','index','index')
_(oD,fE)
_(xC,oD)
_(r,xC)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx25_3()
var bO=_v()
_(r,bO)
if(_oz(z,0,e,s,gg)){bO.wxVkey=1
var oP=_mz(z,'view',['bindtap',1,'catchtouchmove',1,'class',2],[],e,s,gg)
var xQ=_mz(z,'view',['catchtap',4,'catchtouchmove',1,'class',2],[],e,s,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,7,e,s,gg)){oR.wxVkey=1
var fS=_mz(z,'view',['bindtap',8,'class',1],[],e,s,gg)
var cT=_mz(z,'image',['class',10,'mode',1,'src',2],[],e,s,gg)
_(fS,cT)
var hU=_n('view')
_rz(z,hU,'class',13,e,s,gg)
var oV=_mz(z,'view',['class',14,'style',1],[],e,s,gg)
var cW=_mz(z,'image',['class',16,'mode',1,'src',2],[],e,s,gg)
_(oV,cW)
var oX=_n('view')
_rz(z,oX,'class',19,e,s,gg)
var lY=_oz(z,20,e,s,gg)
_(oX,lY)
_(oV,oX)
_(hU,oV)
_(fS,hU)
_(oR,fS)
}
else{oR.wxVkey=2
var aZ=_mz(z,'view',['animation',21,'class',1,'style',2],[],e,s,gg)
var t1=_mz(z,'image',['class',24,'mode',1,'src',2],[],e,s,gg)
_(aZ,t1)
var e2=_n('view')
_rz(z,e2,'class',27,e,s,gg)
var b3=_mz(z,'view',['class',28,'style',1],[],e,s,gg)
var o4=_mz(z,'image',['class',30,'mode',1,'src',2],[],e,s,gg)
_(b3,o4)
var x5=_n('view')
_rz(z,x5,'class',33,e,s,gg)
var o6=_oz(z,34,e,s,gg)
_(x5,o6)
_(b3,x5)
var f7=_n('view')
_rz(z,f7,'class',35,e,s,gg)
var c8=_oz(z,36,e,s,gg)
_(f7,c8)
_(b3,f7)
_(e2,b3)
var h9=_n('view')
_rz(z,h9,'class',37,e,s,gg)
var o0=_mz(z,'animate-number',['id',38,'len',1,'max',2,'min',3,'options',4,'value',5],[],e,s,gg)
_(h9,o0)
_(e2,h9)
var cAB=_mz(z,'image',['class',44,'mode',1,'src',2],[],e,s,gg)
_(e2,cAB)
var oBB=_n('view')
_rz(z,oBB,'class',47,e,s,gg)
var lCB=_n('view')
_rz(z,lCB,'class',48,e,s,gg)
var aDB=_oz(z,49,e,s,gg)
_(lCB,aDB)
_(oBB,lCB)
var tEB=_mz(z,'view',['bindtap',50,'class',1],[],e,s,gg)
var eFB=_oz(z,52,e,s,gg)
_(tEB,eFB)
_(oBB,tEB)
var bGB=_n('view')
_rz(z,bGB,'class',53,e,s,gg)
var oHB=_oz(z,54,e,s,gg)
_(bGB,oHB)
_(oBB,bGB)
_(e2,oBB)
_(aZ,e2)
_(oR,aZ)
}
var xIB=_mz(z,'image',['bindtap',55,'class',1,'mode',2,'src',3],[],e,s,gg)
_(xQ,xIB)
oR.wxXCkey=1
oR.wxXCkey=3
_(oP,xQ)
_(bO,oP)
}
bO.wxXCkey=1
bO.wxXCkey=3
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx25_4()
var fKB=_v()
_(r,fKB)
if(_oz(z,0,e,s,gg)){fKB.wxVkey=1
var cLB=_mz(z,'view',['bindtap',1,'catchtouchmove',1,'class',2],[],e,s,gg)
var hMB=_mz(z,'view',['catchtap',4,'catchtouchmove',1,'class',2],[],e,s,gg)
var oNB=_n('view')
_rz(z,oNB,'class',7,e,s,gg)
var cOB=_mz(z,'image',['class',8,'mode',1,'src',2],[],e,s,gg)
_(oNB,cOB)
var oPB=_n('view')
_rz(z,oPB,'class',11,e,s,gg)
var lQB=_mz(z,'view',['class',12,'style',1],[],e,s,gg)
var aRB=_mz(z,'image',['class',14,'mode',1,'src',2],[],e,s,gg)
_(lQB,aRB)
var tSB=_n('view')
_rz(z,tSB,'class',17,e,s,gg)
var eTB=_oz(z,18,e,s,gg)
_(tSB,eTB)
_(lQB,tSB)
var bUB=_n('view')
_rz(z,bUB,'class',19,e,s,gg)
var oVB=_oz(z,20,e,s,gg)
_(bUB,oVB)
_(lQB,bUB)
_(oPB,lQB)
var xWB=_n('view')
_rz(z,xWB,'class',21,e,s,gg)
var oXB=_oz(z,22,e,s,gg)
_(xWB,oXB)
_(oPB,xWB)
var fYB=_mz(z,'image',['class',23,'mode',1,'src',2],[],e,s,gg)
_(oPB,fYB)
var cZB=_n('view')
_rz(z,cZB,'class',26,e,s,gg)
var h1B=_n('view')
_rz(z,h1B,'class',27,e,s,gg)
var o2B=_oz(z,28,e,s,gg)
_(h1B,o2B)
_(cZB,h1B)
var c3B=_mz(z,'view',['bindtap',29,'class',1],[],e,s,gg)
var o4B=_oz(z,31,e,s,gg)
_(c3B,o4B)
_(cZB,c3B)
var l5B=_n('view')
_rz(z,l5B,'class',32,e,s,gg)
var a6B=_oz(z,33,e,s,gg)
_(l5B,a6B)
_(cZB,l5B)
_(oPB,cZB)
_(oNB,oPB)
_(hMB,oNB)
var t7B=_mz(z,'image',['bindtap',34,'class',1,'mode',2,'src',3],[],e,s,gg)
_(hMB,t7B)
_(cLB,hMB)
_(fKB,cLB)
}
fKB.wxXCkey=1
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx25_5()
var b9B=_mz(z,'cm-navbar',['background',0,'darkMode',1],[],e,s,gg)
var o0B=_mz(z,'view',['class',2,'slot',1],[],e,s,gg)
var xAC=_v()
_(o0B,xAC)
if(_oz(z,4,e,s,gg)){xAC.wxVkey=1
var oBC=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(xAC,oBC)
var fCC=_n('view')
_rz(z,fCC,'class',7,e,s,gg)
var cDC=_oz(z,8,e,s,gg)
_(fCC,cDC)
_(xAC,fCC)
}
var hEC=_n('view')
_rz(z,hEC,'class',9,e,s,gg)
var oFC=_mz(z,'image',['class',10,'mode',1,'src',2],[],e,s,gg)
_(hEC,oFC)
var cGC=_mz(z,'button',['class',13,'openType',1],[],e,s,gg)
_(hEC,cGC)
_(o0B,hEC)
xAC.wxXCkey=1
_(b9B,o0B)
_(r,b9B)
var oHC=_n('view')
_rz(z,oHC,'class',15,e,s,gg)
var lIC=_mz(z,'check-point',['phonenumber',-1,'bind:onSuccess',16],[],e,s,gg)
var aJC=_v()
_(lIC,aJC)
if(_oz(z,17,e,s,gg)){aJC.wxVkey=1
var tKC=_mz(z,'view',['class',18,'style',1],[],e,s,gg)
var eLC=_v()
_(tKC,eLC)
if(_oz(z,20,e,s,gg)){eLC.wxVkey=1
var bMC=_v()
_(eLC,bMC)
if(_oz(z,21,e,s,gg)){bMC.wxVkey=1
var oNC=_n('view')
_rz(z,oNC,'class',22,e,s,gg)
var xOC=_oz(z,23,e,s,gg)
_(oNC,xOC)
_(bMC,oNC)
}
else{bMC.wxVkey=2
var oPC=_n('view')
_rz(z,oPC,'class',24,e,s,gg)
var fQC=_mz(z,'progress',['activeColor',25,'backgroundColor',1,'borderRadius',2,'class',3,'percent',4,'strokeWidth',5],[],e,s,gg)
_(oPC,fQC)
var cRC=_n('view')
_rz(z,cRC,'class',31,e,s,gg)
var hSC=_oz(z,32,e,s,gg)
_(cRC,hSC)
_(oPC,cRC)
var oTC=_mz(z,'view',['bind:tap',33,'class',1],[],e,s,gg)
var cUC=_oz(z,35,e,s,gg)
_(oTC,cUC)
_(oPC,oTC)
_(bMC,oPC)
}
bMC.wxXCkey=1
}
else{eLC.wxVkey=2
var oVC=_v()
_(eLC,oVC)
if(_oz(z,36,e,s,gg)){oVC.wxVkey=1
var lWC=_mz(z,'view',['bind:tap',37,'class',1],[],e,s,gg)
var aXC=_oz(z,39,e,s,gg)
_(lWC,aXC)
_(oVC,lWC)
}
else if(_oz(z,40,e,s,gg)){oVC.wxVkey=2
var tYC=_mz(z,'view',['bind:tap',41,'class',1],[],e,s,gg)
var eZC=_oz(z,43,e,s,gg)
_(tYC,eZC)
_(oVC,tYC)
}
else if(_oz(z,44,e,s,gg)){oVC.wxVkey=3
var b1C=_n('view')
_rz(z,b1C,'class',45,e,s,gg)
var o2C=_mz(z,'progress',['activeColor',46,'backgroundColor',1,'borderRadius',2,'class',3,'percent',4,'strokeWidth',5],[],e,s,gg)
_(b1C,o2C)
var x3C=_n('view')
_rz(z,x3C,'class',52,e,s,gg)
var o4C=_oz(z,53,e,s,gg)
_(x3C,o4C)
_(b1C,x3C)
var f5C=_mz(z,'view',['bind:tap',54,'class',1],[],e,s,gg)
var c6C=_oz(z,56,e,s,gg)
_(f5C,c6C)
_(b1C,f5C)
_(oVC,b1C)
}
else{oVC.wxVkey=4
var h7C=_n('view')
_rz(z,h7C,'class',57,e,s,gg)
var c9C=_mz(z,'progress',['activeColor',58,'backgroundColor',1,'borderRadius',2,'class',3,'percent',4,'strokeWidth',5],[],e,s,gg)
_(h7C,c9C)
var o0C=_n('view')
_rz(z,o0C,'class',64,e,s,gg)
var lAD=_oz(z,65,e,s,gg)
_(o0C,lAD)
_(h7C,o0C)
var o8C=_v()
_(h7C,o8C)
if(_oz(z,66,e,s,gg)){o8C.wxVkey=1
var aBD=_mz(z,'view',['bind:tap',67,'class',1],[],e,s,gg)
var tCD=_oz(z,69,e,s,gg)
_(aBD,tCD)
_(o8C,aBD)
}
else{o8C.wxVkey=2
var eDD=_mz(z,'view',['bind:tap',70,'class',1],[],e,s,gg)
var bED=_oz(z,72,e,s,gg)
_(eDD,bED)
_(o8C,eDD)
}
o8C.wxXCkey=1
_(oVC,h7C)
}
oVC.wxXCkey=1
}
eLC.wxXCkey=1
_(aJC,tKC)
}
aJC.wxXCkey=1
_(oHC,lIC)
_(r,oHC)
var oFD=_mz(z,'view',['bind:tap',73,'class',1,'style',2],[],e,s,gg)
var xGD=_oz(z,76,e,s,gg)
_(oFD,xGD)
_(r,oFD)
var oHD=_mz(z,'cm-bottom-sheet',['bind:onClose',77,'bind:onConfirm',1,'contentPadding',2,'leftTitle',3,'showCloseIcon',4,'title',5,'visible',6],[],e,s,gg)
var fID=_mz(z,'scroll-view',['class',84,'enhanced',1,'scrollY',2,'showScrollbar',3],[],e,s,gg)
var cJD=_mz(z,'image',['class',88,'mode',1,'src',2],[],e,s,gg)
_(fID,cJD)
_(oHD,fID)
_(r,oHD)
var hKD=_mz(z,'animation-image-dialog',['bind:close',91,'id',1],[],e,s,gg)
_(r,hKD)
var oLD=_n('money-dialog')
_rz(z,oLD,'id',93,e,s,gg)
_(r,oLD)
var cMD=_n('modal')
_rz(z,cMD,'id',94,e,s,gg)
_(r,cMD)
var oND=_n('cm-dialog')
_rz(z,oND,'id',95,e,s,gg)
_(r,oND)
var lOD=_n('cm-dialog-img')
_rz(z,lOD,'id',96,e,s,gg)
_(r,lOD)
var aPD=_mz(z,'cm-bottom-sheet2',['bind:close',97,'bind:confirm',1,'id',2,'keyboardHeight',3],[],e,s,gg)
_(r,aPD)
var tQD=_n('cm-actionsheet')
_rz(z,tQD,'id',101,e,s,gg)
_(r,tQD)
var eRD=_mz(z,'error-state',['bind:onRetry',102,'id',1],[],e,s,gg)
_(r,eRD)
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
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
setCssToHead([])();setCssToHead([],undefined,{path:"./packages/limited-time-events/app.wxss"})(); 
     		__wxAppCode__['packages/limited-time-events/components/recall-event-prompt-dialog/recall-event-prompt-dialog.wxss'] = setCssToHead([],undefined,{path:"./packages/limited-time-events/components/recall-event-prompt-dialog/recall-event-prompt-dialog.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/limited-time-events/components/recall-event-prompt-dialog/recall-event-prompt-dialog.wxml'] = [ $gwx25, './packages/limited-time-events/components/recall-event-prompt-dialog/recall-event-prompt-dialog.wxml' ];
		else __wxAppCode__['packages/limited-time-events/components/recall-event-prompt-dialog/recall-event-prompt-dialog.wxml'] = $gwx25( './packages/limited-time-events/components/recall-event-prompt-dialog/recall-event-prompt-dialog.wxml' );
				__wxAppCode__['packages/limited-time-events/pages/recall-event/components/animate-number/animate-number.wxss'] = setCssToHead([".",[1],"count-box{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:100%;-webkit-justify-content:center;justify-content:center;width:100%}\n.",[1],"count-box .",[1],"viewport{overflow:hidden;width:100%}\n.",[1],"count-box .",[1],"viewport .",[1],"column-wrap,.",[1],"viewport{width:100%}\n.",[1],"viewport{height:",[0,180],"}\n.",[1],"count-box .",[1],"viewport .",[1],"column-wrap .",[1],"item{font-size:",[0,128],";font-weight:500;text-align:center;width:100%}\n",],undefined,{path:"./packages/limited-time-events/pages/recall-event/components/animate-number/animate-number.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/limited-time-events/pages/recall-event/components/animate-number/animate-number.wxml'] = [ $gwx25, './packages/limited-time-events/pages/recall-event/components/animate-number/animate-number.wxml' ];
		else __wxAppCode__['packages/limited-time-events/pages/recall-event/components/animate-number/animate-number.wxml'] = $gwx25( './packages/limited-time-events/pages/recall-event/components/animate-number/animate-number.wxml' );
				__wxAppCode__['packages/limited-time-events/pages/recall-event/components/animation-image-dialog/animation-image-dialog.wxss'] = setCssToHead([".",[1],"filled{height:100%;width:100%}\n.",[1],"gradient-text-primary{-webkit-text-fill-color:transparent;text-fill-color:transparent;background:linear-gradient(270deg,#1ffd91 -33%,#abff92);-webkit-background-clip:text;background-clip:text;font-family:Alibaba-PuHuiTi-H}\n.",[1],"center-in-parent{left:50%;position:absolute;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%)}\n.",[1],"dialog-shadow{background-color:rgba(0,0,0,.3);height:100vh;left:0;position:fixed;top:0;width:100vw;z-index:10000}\n.",[1],"dialog-shadow,.",[1],"dialog-shadow .",[1],"dialog-box{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center}\n.",[1],"dialog-shadow .",[1],"dialog-box{background-color:initial;position:relative;width:100%}\n.",[1],"dialog-shadow .",[1],"dialog-box .",[1],"dialog-main-image-wrap{display:-webkit-flex;display:flex;height:auto;-webkit-justify-content:center;justify-content:center;width:",[0,566],"}\n.",[1],"dialog-shadow .",[1],"dialog-box .",[1],"dialog-main-image-wrap .",[1],"dialog-main-image{display:block;height:auto;width:100%}\n.",[1],"dialog-shadow .",[1],"dialog-box .",[1],"end{-webkit-align-items:flex-end;align-items:flex-end}\n.",[1],"dialog-shadow .",[1],"dialog-box .",[1],"column{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:flex-start;justify-content:flex-start}\n.",[1],"dialog-shadow .",[1],"dialog-box .",[1],"dialog-close{height:",[0,64],";margin-top:",[0,40],";width:",[0,64],"}\n.",[1],"dialog-shadow .",[1],"dialog-box .",[1],"container{-webkit-flex-direction:column;flex-direction:column;margin-top:",[0,0],";position:absolute;width:",[0,566],"}\n.",[1],"dialog-shadow .",[1],"dialog-box .",[1],"container,.",[1],"dialog-shadow .",[1],"dialog-box .",[1],"info-wrap{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:flex-start;justify-content:flex-start}\n.",[1],"dialog-shadow .",[1],"dialog-box .",[1],"info-wrap{-webkit-flex-direction:row;flex-direction:row}\n.",[1],"dialog-shadow .",[1],"dialog-box .",[1],"info-image{background-color:#7fffd4;border-radius:",[0,20],";height:",[0,40],";width:",[0,40],"}\n.",[1],"dialog-shadow .",[1],"dialog-box .",[1],"info-title{color:#edcc9a;font-family:Alibaba PuHuiTi 2;font-size:",[0,24],";font-weight:700;line-height:normal;margin-left:",[0,4],"}\n.",[1],"dialog-shadow .",[1],"dialog-box .",[1],"info-desc{color:#edcc9a;font-family:Alibaba PuHuiTi 2;font-size:",[0,24],";font-weight:400;margin-left:",[0,8],"}\n.",[1],"dialog-shadow .",[1],"dialog-box .",[1],"money{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;margin-top:",[0,10],";width:",[0,450],"}\n.",[1],"dialog-shadow .",[1],"dialog-box .",[1],"poem-image{height:auto;margin-top:",[0,20],";width:",[0,428],"}\n.",[1],"dialog-shadow .",[1],"dialog-box .",[1],"desc-wrap{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;display:inline;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:flex-start;justify-content:flex-start;line-height:",[0,32],";margin-left:",[0,90],";margin-right:",[0,90],";margin-top:",[0,8],";text-align:center}\n.",[1],"dialog-shadow .",[1],"dialog-box .",[1],"text{color:#edcc9a;display:inline;font-family:Alibaba PuHuiTi 2;font-size:",[0,20],"}\n.",[1],"dialog-shadow .",[1],"dialog-box .",[1],"normal-desc{font-weight:400}\n.",[1],"dialog-shadow .",[1],"dialog-box .",[1],"underline-desc{font-weight:900;text-decoration:underline}\n",],undefined,{path:"./packages/limited-time-events/pages/recall-event/components/animation-image-dialog/animation-image-dialog.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/limited-time-events/pages/recall-event/components/animation-image-dialog/animation-image-dialog.wxml'] = [ $gwx25, './packages/limited-time-events/pages/recall-event/components/animation-image-dialog/animation-image-dialog.wxml' ];
		else __wxAppCode__['packages/limited-time-events/pages/recall-event/components/animation-image-dialog/animation-image-dialog.wxml'] = $gwx25( './packages/limited-time-events/pages/recall-event/components/animation-image-dialog/animation-image-dialog.wxml' );
				__wxAppCode__['packages/limited-time-events/pages/recall-event/components/money-dialog/money-dialog.wxss'] = setCssToHead([".",[1],"filled{height:100%;width:100%}\n.",[1],"gradient-text-primary{-webkit-text-fill-color:transparent;text-fill-color:transparent;background:linear-gradient(270deg,#1ffd91 -33%,#abff92);-webkit-background-clip:text;background-clip:text;font-family:Alibaba-PuHuiTi-H}\n.",[1],"center-in-parent{left:50%;position:absolute;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%)}\n.",[1],"dialog-shadow{background-color:rgba(0,0,0,.3);height:100vh;left:0;position:fixed;top:0;width:100vw;z-index:10000}\n.",[1],"dialog-shadow,.",[1],"dialog-shadow .",[1],"dialog-box{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center}\n.",[1],"dialog-shadow .",[1],"dialog-box{background-color:initial;position:relative;width:100%}\n.",[1],"dialog-shadow .",[1],"dialog-box .",[1],"dialog-main-image-wrap{display:-webkit-flex;display:flex;height:auto;-webkit-justify-content:center;justify-content:center;width:",[0,566],"}\n.",[1],"dialog-shadow .",[1],"dialog-box .",[1],"dialog-main-image-wrap .",[1],"dialog-main-image{display:block;height:auto;width:100%}\n.",[1],"dialog-shadow .",[1],"dialog-box .",[1],"end{-webkit-align-items:flex-end;align-items:flex-end}\n.",[1],"dialog-shadow .",[1],"dialog-box .",[1],"column{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:flex-start;justify-content:flex-start}\n.",[1],"dialog-shadow .",[1],"dialog-box .",[1],"dialog-close{height:",[0,64],";margin-top:",[0,40],";width:",[0,64],"}\n.",[1],"dialog-shadow .",[1],"dialog-box .",[1],"container{-webkit-flex-direction:column;flex-direction:column;margin-top:",[0,0],";position:absolute;width:",[0,566],"}\n.",[1],"dialog-shadow .",[1],"dialog-box .",[1],"container,.",[1],"dialog-shadow .",[1],"dialog-box .",[1],"info-wrap{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:flex-start;justify-content:flex-start}\n.",[1],"dialog-shadow .",[1],"dialog-box .",[1],"info-wrap{-webkit-flex-direction:row;flex-direction:row}\n.",[1],"dialog-shadow .",[1],"dialog-box .",[1],"info-image{background-color:#7fffd4;border-radius:",[0,20],";height:",[0,40],";width:",[0,40],"}\n.",[1],"dialog-shadow .",[1],"dialog-box .",[1],"info-title{color:#edcc9a;font-family:Alibaba PuHuiTi 2;font-size:",[0,24],";font-weight:700;line-height:normal;margin-left:",[0,4],"}\n.",[1],"dialog-shadow .",[1],"dialog-box .",[1],"info-desc{color:#edcc9a;font-family:Alibaba PuHuiTi 2;font-size:",[0,24],";font-weight:400;margin-left:",[0,8],"}\n.",[1],"dialog-shadow .",[1],"dialog-box .",[1],"money{-webkit-align-items:center;align-items:center;color:#edcc9a;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;font-family:Alibaba PuHuiTi 2;font-size:",[0,128],";font-weight:500;-webkit-justify-content:center;justify-content:center;text-align:center;width:",[0,450],"}\n.",[1],"dialog-shadow .",[1],"dialog-box .",[1],"poem-image{height:auto;width:",[0,428],"}\n.",[1],"dialog-shadow .",[1],"dialog-box .",[1],"desc-wrap{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;display:inline;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:flex-start;justify-content:flex-start;line-height:",[0,32],";margin-left:",[0,90],";margin-right:",[0,90],";margin-top:",[0,8],";text-align:center}\n.",[1],"dialog-shadow .",[1],"dialog-box .",[1],"text{color:#edcc9a;display:inline;font-family:Alibaba PuHuiTi 2;font-size:",[0,20],"}\n.",[1],"dialog-shadow .",[1],"dialog-box .",[1],"normal-desc{font-weight:400}\n.",[1],"dialog-shadow .",[1],"dialog-box .",[1],"underline-desc{font-weight:900;text-decoration:underline}\n",],undefined,{path:"./packages/limited-time-events/pages/recall-event/components/money-dialog/money-dialog.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/limited-time-events/pages/recall-event/components/money-dialog/money-dialog.wxml'] = [ $gwx25, './packages/limited-time-events/pages/recall-event/components/money-dialog/money-dialog.wxml' ];
		else __wxAppCode__['packages/limited-time-events/pages/recall-event/components/money-dialog/money-dialog.wxml'] = $gwx25( './packages/limited-time-events/pages/recall-event/components/money-dialog/money-dialog.wxml' );
				__wxAppCode__['packages/limited-time-events/pages/recall-event/recall-event.wxss'] = setCssToHead([".",[1],"filled{height:100%;width:100%}\n.",[1],"gradient-text-primary{-webkit-text-fill-color:transparent;text-fill-color:transparent;background:linear-gradient(270deg,#1ffd91 -33%,#abff92);-webkit-background-clip:text;background-clip:text;font-family:Alibaba-PuHuiTi-H}\n.",[1],"center-in-parent{left:50%;position:absolute;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%)}\n.",[1],"page-root{background:url(\x22https://assets.cumen.fun/upload/017cdaf1-c5fa-788e-eea2-d0ee249f902b/018de401-6935-1b3d-cef3-fbf95fafd0a2\x22);background-repeat:no-repeat;background-size:cover;height:100%;left:0;position:fixed;top:0;width:100%}\n.",[1],"navbar-content{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:flex-start;justify-content:flex-start;width:100%}\n.",[1],"club-logo{border-radius:",[0,28],";-webkit-flex-shrink:0;flex-shrink:0;height:",[0,56],";margin-left:",[0,16],";width:",[0,56],"}\n.",[1],"club-name{color:#fff;font-size:",[0,28],";font-weight:700;margin-left:",[0,16],";max-width:",[0,240],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"share-btn-container{-webkit-flex-shrink:0;flex-shrink:0;height:",[0,56],";margin-left:auto;margin-right:",[0,16],";padding:",[0,4],";position:relative;width:",[0,56],"}\n.",[1],"share-btn-container .",[1],"share-btn{height:100%;width:100%}\n.",[1],"share-btn-container .",[1],"trans-share-btn{height:100%;opacity:0;position:absolute;right:0;top:0;width:100%}\n.",[1],"rules-btn{-webkit-align-items:center;align-items:center;background-color:#8aff41;border-bottom-left-radius:",[0,16],";border-top-left-radius:",[0,16],";color:#222;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;font-size:",[0,24],";font-weight:500;height:",[0,88],";-webkit-justify-content:center;justify-content:center;line-height:",[0,24],";position:fixed;right:0;text-align:center;text-orientation:upright;width:",[0,40],";word-spacing:2px;-webkit-writing-mode:vertical-lr;writing-mode:vertical-lr}\n.",[1],"rules-scroll-view{height:",[0,1000],";padding-bottom:env(safe-area-inset-bottom);width:100%}\n.",[1],"rules-image{height:auto;width:100%}\n.",[1],"bottom-button-container{left:",[0,32],";position:fixed;width:calc(100% - ",[0,64],")}\n.",[1],"action-button,.",[1],"action-button-small,.",[1],"ended-button{background-color:#222;border-radius:",[0,44],";color:#8aff41;font-family:Alibaba-PuHuiTi-H;font-size:",[0,32],";font-weight:900;height:",[0,88],";line-height:",[0,88],";text-align:center;width:100%}\n.",[1],"action-button-small{-webkit-flex-shrink:0;flex-shrink:0;height:",[0,80],";line-height:",[0,80],";margin-left:auto;width:",[0,334],";z-index:2}\n.",[1],"ended-button{background-color:#f7f7f7;color:#a3a3a3}\n.",[1],"progress-container{-webkit-align-items:center;align-items:center;background-color:#fff;border-radius:",[0,44],";display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,88],";-webkit-justify-content:flex-start;justify-content:flex-start;padding-left:",[0,4],";padding-right:",[0,4],";width:100%}\n.",[1],"progress-container .",[1],"progress-bar{-webkit-flex-grow:1;flex-grow:1;height:100%}\n.",[1],"progress-container .",[1],"progress-bar-full{-webkit-flex-grow:0;flex-grow:0;left:",[0,4],";position:absolute;top:calc((100% - ",[0,80],") / 2);width:calc(100% - ",[0,334]," + ",[0,60],");z-index:1}\n.",[1],"progress-container .",[1],"progress-text{font-family:Alibaba-PuHuiTi-H;font-size:",[0,28],";left:",[0,32],";line-height:",[0,88],";position:absolute;top:0;z-index:2}\n",],undefined,{path:"./packages/limited-time-events/pages/recall-event/recall-event.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/limited-time-events/pages/recall-event/recall-event.wxml'] = [ $gwx25, './packages/limited-time-events/pages/recall-event/recall-event.wxml' ];
		else __wxAppCode__['packages/limited-time-events/pages/recall-event/recall-event.wxml'] = $gwx25( './packages/limited-time-events/pages/recall-event/recall-event.wxml' );
		 
     ;var __subPageFrameEndTime__ = Date.now() 	 