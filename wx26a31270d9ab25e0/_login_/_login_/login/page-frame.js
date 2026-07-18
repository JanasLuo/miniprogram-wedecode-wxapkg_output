     var __subPageFrameStartTime__ = __subPageFrameStartTime__ || Date.now();      var __webviewId__ = __webviewId__;      var __wxAppCode__= __wxAppCode__ || {};      var __WXML_GLOBAL__= __WXML_GLOBAL__ || {entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};      var __vd_version_info__=__vd_version_info__||{};      
     /*v0.5vv_20211229_syb_scopedata*/window.__wcc_version__='v0.5vv_20211229_syb_scopedata';window.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx1=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx1:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx1 || [];
function gz$gwx1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_1)return __WXML_GLOBAL__.ops_cached.$gwx1_1
__WXML_GLOBAL__.ops_cached.$gwx1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'baxiaTmp'])
Z([[7],[3,'showWebView']])
Z([3,'onMessage'])
Z([[7],[3,'webViewSrc']])
Z([3,'baxia-auth-container'])
Z([3,'baxia-auth-txt'])
Z([3,'请允许授权，以进行下一步操作'])
Z([3,'baxia-auth-txt-detail'])
Z([3,'获取您的公开信息（昵称、头像、性别、地区）'])
Z([[7],[3,'canIUse']])
Z([3,'bindGetUserProfile'])
Z([3,'baxia-auth-btn'])
Z([3,'primary'])
Z([3,'授权'])
Z([3,'bindGetUserInfo'])
Z(z[11])
Z([3,'getUserInfo'])
Z(z[12])
Z(z[13])
})(__WXML_GLOBAL__.ops_cached.$gwx1_1);return __WXML_GLOBAL__.ops_cached.$gwx1_1
}
function gz$gwx1_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_2)return __WXML_GLOBAL__.ops_cached.$gwx1_2
__WXML_GLOBAL__.ops_cached.$gwx1_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[10],[[7],[3,'tmpData']]])
Z([3,'baxiaTmp'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_2);return __WXML_GLOBAL__.ops_cached.$gwx1_2
}
function gz$gwx1_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_3)return __WXML_GLOBAL__.ops_cached.$gwx1_3
__WXML_GLOBAL__.ops_cached.$gwx1_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_3);return __WXML_GLOBAL__.ops_cached.$gwx1_3
}
function gz$gwx1_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_4)return __WXML_GLOBAL__.ops_cached.$gwx1_4
__WXML_GLOBAL__.ops_cached.$gwx1_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'config']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_4);return __WXML_GLOBAL__.ops_cached.$gwx1_4
}
function gz$gwx1_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_5)return __WXML_GLOBAL__.ops_cached.$gwx1_5
__WXML_GLOBAL__.ops_cached.$gwx1_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showWebView']])
Z([3,'onMessage'])
Z([[7],[3,'url']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_5);return __WXML_GLOBAL__.ops_cached.$gwx1_5
}
function gz$gwx1_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_6)return __WXML_GLOBAL__.ops_cached.$gwx1_6
__WXML_GLOBAL__.ops_cached.$gwx1_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'login-container'])
Z([[2,'==='],[[7],[3,'currentPage']],[[6],[[7],[3,'PAGE']],[3,'BIND_LOGIN_PAGE']]])
Z([3,'userinfo-login-page'])
Z([3,'logo-container'])
Z([3,'logo'])
Z([[6],[[7],[3,'config']],[3,'logo']])
Z([3,'tips'])
Z([a,[[6],[[7],[3,'lang']],[3,'loginTipText']]])
Z([3,'handleLoginTap'])
Z([3,'login-btn-container'])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'config']],[3,'forceAgreeProtocol']]],[[7],[3,'loginProtocolChecked']]])
Z([3,'false'])
Z([3,'phoneLogin'])
Z([3,'btn login-btn'])
Z([3,'getPhoneNumber'])
Z([3,'btn-icon'])
Z([[6],[[7],[3,'lang']],[3,'loginBtnIcon']])
Z([a,[[6],[[7],[3,'lang']],[3,'loginBtnText']]])
Z([3,'displayProtocolDlg'])
Z(z[13])
Z(z[15])
Z(z[16])
Z([a,z[17][1]])
Z([[7],[3,'protocolDlgVisible']])
Z([3,'protocol-dialog-mask'])
Z([3,'dialog-container'])
Z([3,'dialog-content'])
Z([3,'dlg-protocol-tip'])
Z([3,'为了更好地保障您的合法权益，请您阅读并同意以下协议'])
Z([[6],[[7],[3,'lang']],[3,'loginProtocol']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'url']])
Z([3,'tapLoginProtocol'])
Z([3,'dlg-protocol'])
Z(z[31])
Z([a,[[2,'||'],[[6],[[7],[3,'item']],[3,'text']],[[7],[3,'item']]]])
Z([3,'dialog-footer'])
Z([3,'hideProtocolDlg'])
Z([3,'dialog-cancel'])
Z([3,'不同意'])
Z([[7],[3,'dlgAuthPhoneNumber']])
Z(z[12])
Z([3,'dialog-confirm'])
Z(z[14])
Z([3,'同意'])
Z(z[12])
Z(z[42])
Z(z[44])
Z([3,'otherPhoneLogin'])
Z([3,'other-number-btn'])
Z([a,[[6],[[7],[3,'lang']],[3,'useAnotherPhone']]])
Z(z[29])
Z([3,'login-protocols'])
Z([[6],[[7],[3,'config']],[3,'forceAgreeProtocol']])
Z(z[32])
Z([a,[3,'protocol-checkbox'],[[2,'?:'],[[7],[3,'loginProtocolChecked']],[1,' protocol-checkbox-checked'],[1,'']]])
Z([3,'protocol-container'])
Z(z[29])
Z(z[30])
Z(z[32])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'url']],[1,'login-protocol'],[1,'']])
Z(z[31])
Z([a,z[35][1]])
Z([[2,'==='],[[7],[3,'currentPage']],[[6],[[7],[3,'PAGE']],[3,'PHONE_NUMBER_INPUT_PAGE']]])
Z([3,'phone-number-verify-page'])
Z([[6],[[7],[3,'config']],[3,'bindPhoneLogo']])
Z([3,'phone-bind-logo-container'])
Z([3,'bind-logo'])
Z(z[65])
Z([3,'phone-number-input-con'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'countryAreaConfig']],[[6],[[7],[3,'countryAreaConfig']],[3,'countryList']]],[[2,'>'],[[6],[[6],[[7],[3,'countryAreaConfig']],[3,'countryList']],[3,'length']],[1,0]]])
Z([3,'pickPhoneCodeSelect'])
Z([3,'area-picker'])
Z([[6],[[7],[3,'countryAreaConfig']],[3,'countryList']])
Z([3,'combineCode'])
Z([[7],[3,'index']])
Z([3,'picker-text'])
Z([a,[3,'+'],[[7],[3,'phoneCode']]])
Z([3,'picker-logo'])
Z([[6],[[7],[3,'lang']],[3,'pickerLogo']])
Z([3,'area-code'])
Z([3,'+86'])
Z([3,'handlePhoneNumberInput'])
Z([3,'phone-number-input'])
Z([[7],[3,'isMaskPhoneNumber']])
Z([3,'请输入手机号'])
Z([3,'color: #999'])
Z([3,'number'])
Z([[7],[3,'phoneNumber']])
Z([3,'clearPhoneNumber'])
Z([3,'phone-number-clear'])
Z([3,'#C9C9C9'])
Z([3,'18'])
Z([3,'cancel'])
Z([3,'sendVerifyCode'])
Z([3,'btn reg-submit-btn'])
Z([a,[[6],[[7],[3,'lang']],[3,'regBtnText']]])
Z([[6],[[7],[3,'lang']],[3,'regProtocol']])
Z([3,'reg-protocols'])
Z(z[53])
Z([3,'tapRegProtocol'])
Z([a,z[55][1],[[2,'?:'],[[7],[3,'regProtocolChecked']],[1,' protocol-checkbox-checked'],[1,'']]])
Z(z[56])
Z(z[97])
Z(z[30])
Z(z[100])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'url']],[1,'reg-protocol'],[1,'']])
Z(z[31])
Z([a,z[35][1]])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[28])
Z(z[97])
Z(z[30])
Z(z[31])
Z(z[32])
Z(z[33])
Z(z[31])
Z([a,z[35][1]])
Z(z[36])
Z(z[37])
Z(z[38])
Z(z[39])
Z([3,'agreeRegProtocol'])
Z(z[42])
Z(z[44])
Z([[2,'==='],[[7],[3,'currentPage']],[[6],[[7],[3,'PAGE']],[3,'VERIFY_CODE_PAGE']]])
Z([3,'verify-code-page'])
Z([3,'verify-code-title'])
Z([3,'输入验证码'])
Z([3,'verify-code-subtitle'])
Z([3,' 验证码已发送到 '])
Z([3,'verify-code-phone-number'])
Z([a,[[7],[3,'spacePhoneNumber']]])
Z([3,' ，请稍候 '])
Z([3,'handleVerifyCodeBlur'])
Z([3,'handleVerifyCodeFocus'])
Z([3,'handleVerifyCodeInput'])
Z([3,'real-verify-code-input'])
Z([3,'4'])
Z(z[87])
Z([[7],[3,'verifyCode']])
Z([3,'verify-code-input-container'])
Z([[4],[[5],[[5],[[5],[[5],[1,0]],[1,1]],[1,2]],[1,3]]])
Z([3,'item'])
Z([3,'verify-code-input'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'index']],[[6],[[7],[3,'verifyCode']],[3,'length']]],[[2,'==='],[[7],[3,'verifyCodeInputStatus']],[1,'focus']]])
Z([3,'input-cursor'])
Z([a,[3,' '],[[6],[[7],[3,'verifyCode']],[[7],[3,'index']]],[3,' ']])
Z([[2,'>'],[[7],[3,'counter']],[1,0]])
Z([3,'verify-code-counter'])
Z([3,'seconds'])
Z([a,[[7],[3,'counter']],[3,'秒']])
Z([3,'后重新获取验证码'])
Z([3,'resendVerifyCode'])
Z([3,'verify-code-resend-btn'])
Z([3,'重新获取验证码'])
Z([[7],[3,'toastVisible']])
Z([3,'login-toast'])
Z([3,'toast-text'])
Z([a,[[7],[3,'toastText']]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_6);return __WXML_GLOBAL__.ops_cached.$gwx1_6
}
__WXML_GLOBAL__.ops_set.$gwx1=z;
__WXML_GLOBAL__.ops_init.$gwx1=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./login/Baxia/webview/baxia.wxml','./login/Baxia/webview/index.wxml','./baxia.wxml','./login/H5Login/index.wxml','./login/Login/index.wxml','./login/miniapp-native/mini-app-login-component/h5-container/index.wxml','./login/miniapp-native/mini-app-login-component/login/index.wxml'];d_[x[0]]={}
d_[x[0]]["baxiaTmp"]=function(e,s,r,gg){
var z=gz$gwx1_1()
var b=x[0]+':baxiaTmp'
r.wxVkey=b
gg.f=$gdc(f_["./login/Baxia/webview/baxia.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'web-view',['bindmessage',2,'src',1],[],e,s,gg)
_(oB,xC)
}
else{oB.wxVkey=2
var oD=_n('view')
_rz(z,oD,'class',4,e,s,gg)
var cF=_n('view')
_rz(z,cF,'class',5,e,s,gg)
var hG=_n('text')
var oH=_oz(z,6,e,s,gg)
_(hG,oH)
_(cF,hG)
_(oD,cF)
var cI=_n('view')
_rz(z,cI,'class',7,e,s,gg)
var oJ=_n('text')
var lK=_oz(z,8,e,s,gg)
_(oJ,lK)
_(cI,oJ)
_(oD,cI)
var fE=_v()
_(oD,fE)
if(_oz(z,9,e,s,gg)){fE.wxVkey=1
var aL=_mz(z,'button',['bindtap',10,'class',1,'type',2],[],e,s,gg)
var tM=_oz(z,13,e,s,gg)
_(aL,tM)
_(fE,aL)
}
else{fE.wxVkey=2
var eN=_mz(z,'button',['bindgetuserinfo',14,'class',1,'openType',2,'type',3],[],e,s,gg)
var bO=_oz(z,18,e,s,gg)
_(eN,bO)
_(fE,eN)
}
fE.wxXCkey=1
_(oB,oD)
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
var z=gz$gwx1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx1_2()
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
var z=gz$gwx1_3()
var cI=_n('login-h5-container')
_(r,cI)
return r
}
e_[x[3]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx1_4()
var lK=_n('login')
_rz(z,lK,'config',0,e,s,gg)
_(r,lK)
return r
}
e_[x[4]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx1_5()
var tM=_v()
_(r,tM)
if(_oz(z,0,e,s,gg)){tM.wxVkey=1
var eN=_mz(z,'web-view',['bindmessage',1,'src',1],[],e,s,gg)
_(tM,eN)
}
tM.wxXCkey=1
return r
}
e_[x[5]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx1_6()
var oP=_n('view')
_rz(z,oP,'class',0,e,s,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,1,e,s,gg)){xQ.wxVkey=1
var hU=_n('view')
_rz(z,hU,'class',2,e,s,gg)
var oX=_n('view')
_rz(z,oX,'class',3,e,s,gg)
var lY=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(oX,lY)
_(hU,oX)
var aZ=_n('view')
_rz(z,aZ,'class',6,e,s,gg)
var t1=_oz(z,7,e,s,gg)
_(aZ,t1)
_(hU,aZ)
var e2=_mz(z,'view',['bindtap',8,'class',1],[],e,s,gg)
var b3=_v()
_(e2,b3)
if(_oz(z,10,e,s,gg)){b3.wxVkey=1
var o4=_mz(z,'button',[':phone-number-no-quota-toast',11,'bindgetphonenumber',1,'class',2,'openType',3],[],e,s,gg)
var x5=_mz(z,'image',['class',15,'src',1],[],e,s,gg)
_(o4,x5)
var o6=_n('text')
var f7=_oz(z,17,e,s,gg)
_(o6,f7)
_(o4,o6)
_(b3,o4)
}
else{b3.wxVkey=2
var c8=_mz(z,'button',['bindtap',18,'class',1],[],e,s,gg)
var h9=_mz(z,'image',['class',20,'src',1],[],e,s,gg)
_(c8,h9)
var o0=_n('text')
var cAB=_oz(z,22,e,s,gg)
_(o0,cAB)
_(c8,o0)
_(b3,c8)
}
b3.wxXCkey=1
_(hU,e2)
var oV=_v()
_(hU,oV)
if(_oz(z,23,e,s,gg)){oV.wxVkey=1
var oBB=_n('view')
_rz(z,oBB,'class',24,e,s,gg)
var lCB=_n('view')
_rz(z,lCB,'class',25,e,s,gg)
var aDB=_n('view')
_rz(z,aDB,'class',26,e,s,gg)
var tEB=_n('text')
_rz(z,tEB,'class',27,e,s,gg)
var eFB=_oz(z,28,e,s,gg)
_(tEB,eFB)
_(aDB,tEB)
var bGB=_v()
_(aDB,bGB)
var oHB=function(oJB,xIB,fKB,gg){
var hMB=_v()
_(fKB,hMB)
if(_oz(z,31,oJB,xIB,gg)){hMB.wxVkey=1
var oNB=_mz(z,'text',['bindtap',32,'class',1,'data-url',2],[],oJB,xIB,gg)
var cOB=_oz(z,35,oJB,xIB,gg)
_(oNB,cOB)
_(hMB,oNB)
}
hMB.wxXCkey=1
return fKB
}
bGB.wxXCkey=2
_2z(z,29,oHB,e,s,gg,bGB,'item','index','index')
_(lCB,aDB)
var oPB=_n('view')
_rz(z,oPB,'class',36,e,s,gg)
var aRB=_mz(z,'view',['bindtap',37,'class',1],[],e,s,gg)
var tSB=_oz(z,39,e,s,gg)
_(aRB,tSB)
_(oPB,aRB)
var lQB=_v()
_(oPB,lQB)
if(_oz(z,40,e,s,gg)){lQB.wxVkey=1
var eTB=_mz(z,'button',['bindgetphonenumber',41,'class',1,'openType',2],[],e,s,gg)
var bUB=_oz(z,44,e,s,gg)
_(eTB,bUB)
_(lQB,eTB)
}
else{lQB.wxVkey=2
var oVB=_mz(z,'view',['bindtap',45,'class',1],[],e,s,gg)
var xWB=_oz(z,47,e,s,gg)
_(oVB,xWB)
_(lQB,oVB)
}
lQB.wxXCkey=1
_(lCB,oPB)
_(oBB,lCB)
_(oV,oBB)
}
var oXB=_mz(z,'view',['bindtap',48,'class',1],[],e,s,gg)
var fYB=_oz(z,50,e,s,gg)
_(oXB,fYB)
_(hU,oXB)
var cW=_v()
_(hU,cW)
if(_oz(z,51,e,s,gg)){cW.wxVkey=1
var cZB=_n('view')
_rz(z,cZB,'class',52,e,s,gg)
var h1B=_v()
_(cZB,h1B)
if(_oz(z,53,e,s,gg)){h1B.wxVkey=1
var o2B=_mz(z,'view',['bindtap',54,'class',1],[],e,s,gg)
_(h1B,o2B)
}
var c3B=_n('view')
_rz(z,c3B,'class',56,e,s,gg)
var o4B=_v()
_(c3B,o4B)
var l5B=function(t7B,a6B,e8B,gg){
var o0B=_mz(z,'text',['bindtap',59,'class',1,'data-url',2],[],t7B,a6B,gg)
var xAC=_oz(z,62,t7B,a6B,gg)
_(o0B,xAC)
_(e8B,o0B)
return e8B
}
o4B.wxXCkey=2
_2z(z,57,l5B,e,s,gg,o4B,'item','index','index')
_(cZB,c3B)
h1B.wxXCkey=1
_(cW,cZB)
}
oV.wxXCkey=1
cW.wxXCkey=1
_(xQ,hU)
}
var oR=_v()
_(oP,oR)
if(_oz(z,63,e,s,gg)){oR.wxVkey=1
var oBC=_n('view')
_rz(z,oBC,'class',64,e,s,gg)
var fCC=_v()
_(oBC,fCC)
if(_oz(z,65,e,s,gg)){fCC.wxVkey=1
var oFC=_n('view')
_rz(z,oFC,'class',66,e,s,gg)
var cGC=_mz(z,'image',['class',67,'src',1],[],e,s,gg)
_(oFC,cGC)
_(fCC,oFC)
}
var oHC=_n('view')
_rz(z,oHC,'class',69,e,s,gg)
var lIC=_v()
_(oHC,lIC)
if(_oz(z,70,e,s,gg)){lIC.wxVkey=1
var aJC=_mz(z,'picker',['bindchange',71,'class',1,'range',2,'rangeKey',3,'value',4],[],e,s,gg)
var tKC=_n('text')
_rz(z,tKC,'class',76,e,s,gg)
var eLC=_oz(z,77,e,s,gg)
_(tKC,eLC)
_(aJC,tKC)
var bMC=_mz(z,'image',['class',78,'src',1],[],e,s,gg)
_(aJC,bMC)
_(lIC,aJC)
}
else{lIC.wxVkey=2
var oNC=_n('view')
_rz(z,oNC,'class',80,e,s,gg)
var xOC=_oz(z,81,e,s,gg)
_(oNC,xOC)
_(lIC,oNC)
}
var oPC=_mz(z,'input',['focus',-1,'bindinput',82,'class',1,'disabled',2,'placeholder',3,'placeholderStyle',4,'type',5,'value',6],[],e,s,gg)
_(oHC,oPC)
var fQC=_mz(z,'icon',['bindtap',89,'class',1,'color',2,'size',3,'type',4],[],e,s,gg)
_(oHC,fQC)
lIC.wxXCkey=1
_(oBC,oHC)
var cRC=_mz(z,'button',['bindtap',94,'class',1],[],e,s,gg)
var hSC=_oz(z,96,e,s,gg)
_(cRC,hSC)
_(oBC,cRC)
var cDC=_v()
_(oBC,cDC)
if(_oz(z,97,e,s,gg)){cDC.wxVkey=1
var oTC=_n('view')
_rz(z,oTC,'class',98,e,s,gg)
var cUC=_v()
_(oTC,cUC)
if(_oz(z,99,e,s,gg)){cUC.wxVkey=1
var oVC=_mz(z,'view',['bindtap',100,'class',1],[],e,s,gg)
_(cUC,oVC)
}
var lWC=_n('view')
_rz(z,lWC,'class',102,e,s,gg)
var aXC=_v()
_(lWC,aXC)
var tYC=function(b1C,eZC,o2C,gg){
var o4C=_mz(z,'text',['bindtap',105,'class',1,'data-url',2],[],b1C,eZC,gg)
var f5C=_oz(z,108,b1C,eZC,gg)
_(o4C,f5C)
_(o2C,o4C)
return o2C
}
aXC.wxXCkey=2
_2z(z,103,tYC,e,s,gg,aXC,'item','index','index')
_(oTC,lWC)
cUC.wxXCkey=1
_(cDC,oTC)
}
var hEC=_v()
_(oBC,hEC)
if(_oz(z,109,e,s,gg)){hEC.wxVkey=1
var c6C=_n('view')
_rz(z,c6C,'class',110,e,s,gg)
var h7C=_n('view')
_rz(z,h7C,'class',111,e,s,gg)
var o8C=_n('view')
_rz(z,o8C,'class',112,e,s,gg)
var c9C=_n('text')
_rz(z,c9C,'class',113,e,s,gg)
var o0C=_oz(z,114,e,s,gg)
_(c9C,o0C)
_(o8C,c9C)
var lAD=_v()
_(o8C,lAD)
var aBD=function(eDD,tCD,bED,gg){
var xGD=_v()
_(bED,xGD)
if(_oz(z,117,eDD,tCD,gg)){xGD.wxVkey=1
var oHD=_mz(z,'text',['bindtap',118,'class',1,'data-url',2],[],eDD,tCD,gg)
var fID=_oz(z,121,eDD,tCD,gg)
_(oHD,fID)
_(xGD,oHD)
}
xGD.wxXCkey=1
return bED
}
lAD.wxXCkey=2
_2z(z,115,aBD,e,s,gg,lAD,'item','index','index')
_(h7C,o8C)
var cJD=_n('view')
_rz(z,cJD,'class',122,e,s,gg)
var hKD=_mz(z,'view',['bindtap',123,'class',1],[],e,s,gg)
var oLD=_oz(z,125,e,s,gg)
_(hKD,oLD)
_(cJD,hKD)
var cMD=_mz(z,'view',['bindtap',126,'class',1],[],e,s,gg)
var oND=_oz(z,128,e,s,gg)
_(cMD,oND)
_(cJD,cMD)
_(h7C,cJD)
_(c6C,h7C)
_(hEC,c6C)
}
fCC.wxXCkey=1
cDC.wxXCkey=1
hEC.wxXCkey=1
_(oR,oBC)
}
var fS=_v()
_(oP,fS)
if(_oz(z,129,e,s,gg)){fS.wxVkey=1
var lOD=_n('view')
_rz(z,lOD,'class',130,e,s,gg)
var tQD=_n('view')
_rz(z,tQD,'class',131,e,s,gg)
var eRD=_oz(z,132,e,s,gg)
_(tQD,eRD)
_(lOD,tQD)
var bSD=_n('view')
_rz(z,bSD,'class',133,e,s,gg)
var oTD=_oz(z,134,e,s,gg)
_(bSD,oTD)
var xUD=_n('text')
_rz(z,xUD,'class',135,e,s,gg)
var oVD=_oz(z,136,e,s,gg)
_(xUD,oVD)
_(bSD,xUD)
var fWD=_oz(z,137,e,s,gg)
_(bSD,fWD)
_(lOD,bSD)
var cXD=_mz(z,'input',['focus',-1,'bindblur',138,'bindfocus',1,'bindinput',2,'class',3,'maxlength',4,'type',5,'value',6],[],e,s,gg)
_(lOD,cXD)
var hYD=_n('view')
_rz(z,hYD,'class',145,e,s,gg)
var oZD=_v()
_(hYD,oZD)
var c1D=function(l3D,o2D,a4D,gg){
var e6D=_n('view')
_rz(z,e6D,'class',148,l3D,o2D,gg)
var b7D=_v()
_(e6D,b7D)
if(_oz(z,149,l3D,o2D,gg)){b7D.wxVkey=1
var o8D=_n('view')
_rz(z,o8D,'class',150,l3D,o2D,gg)
_(b7D,o8D)
}
var x9D=_oz(z,151,l3D,o2D,gg)
_(e6D,x9D)
b7D.wxXCkey=1
_(a4D,e6D)
return a4D
}
oZD.wxXCkey=2
_2z(z,146,c1D,e,s,gg,oZD,'item','index','item')
_(lOD,hYD)
var aPD=_v()
_(lOD,aPD)
if(_oz(z,152,e,s,gg)){aPD.wxVkey=1
var o0D=_n('view')
_rz(z,o0D,'class',153,e,s,gg)
var fAE=_n('text')
_rz(z,fAE,'class',154,e,s,gg)
var cBE=_oz(z,155,e,s,gg)
_(fAE,cBE)
_(o0D,fAE)
var hCE=_oz(z,156,e,s,gg)
_(o0D,hCE)
_(aPD,o0D)
}
else{aPD.wxVkey=2
var oDE=_mz(z,'view',['bindtap',157,'class',1],[],e,s,gg)
var cEE=_oz(z,159,e,s,gg)
_(oDE,cEE)
_(aPD,oDE)
}
aPD.wxXCkey=1
_(fS,lOD)
}
var cT=_v()
_(oP,cT)
if(_oz(z,160,e,s,gg)){cT.wxVkey=1
var oFE=_n('view')
_rz(z,oFE,'class',161,e,s,gg)
var lGE=_n('text')
_rz(z,lGE,'class',162,e,s,gg)
var aHE=_oz(z,163,e,s,gg)
_(lGE,aHE)
_(oFE,lGE)
_(cT,oFE)
}
xQ.wxXCkey=1
oR.wxXCkey=1
fS.wxXCkey=1
cT.wxXCkey=1
_(r,oP)
return r
}
e_[x[6]]={f:m5,j:[],i:[],ti:[],ic:[]}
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
setCssToHead([])();setCssToHead([],undefined,{path:"./login/app.wxss"})(); 
     		__wxAppCode__['login/Baxia/webview/index.wxss'] = setCssToHead(["body{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:100%;-webkit-justify-content:center;justify-content:center}\n.",[1],"baxia-auth-container,body{width:100%}\n.",[1],"baxia-auth-btn{margin-bottom:30px;width:calc(100% - 60px)!important}\n.",[1],"baxia-auth-txt{margin-left:30px}\n.",[1],"baxia-auth-txt-detail{color:gray;font-size:14px;margin:30px 0 30px 30px}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./login/Baxia/webview/index.wxss:1:174)",{path:"./login/Baxia/webview/index.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['login/Baxia/webview/index.wxml'] = [ $gwx1, './login/Baxia/webview/index.wxml' ];
		else __wxAppCode__['login/Baxia/webview/index.wxml'] = $gwx1( './login/Baxia/webview/index.wxml' );
				__wxAppCode__['login/H5Login/index.wxss'] = setCssToHead([],undefined,{path:"./login/H5Login/index.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['login/H5Login/index.wxml'] = [ $gwx1, './login/H5Login/index.wxml' ];
		else __wxAppCode__['login/H5Login/index.wxml'] = $gwx1( './login/H5Login/index.wxml' );
				__wxAppCode__['login/Login/index.wxss'] = setCssToHead([".",[1],"userinfo-login-page{--btn-primary-background:#09afff;--btn-text-main-color:#09afff;--color-primary:#09afff;--color-brand-3:#09afff;--color-text1-2:#999;--color-text1-3:#999;--color-text1-4:#111}\n.",[1],"login-container .",[1],"reg-protocols{display:none}\n.",[1],"login-container .",[1],"logo{border-radius:0}\n.",[1],"login-container .",[1],"tips{color:#000;font-size:",[0,36],";font-weight:500;line-height:",[0,48],"}\n.",[1],"login-container .",[1],"other-number-btn{-webkit-align-items:center;align-items:center;border:",[0,2]," solid var(--btn-primary-background);border-radius:",[0,48],";display:-webkit-flex;display:flex;height:",[0,100],";-webkit-justify-content:center;justify-content:center;margin:",[0,30]," auto 0;width:",[0,678],"}\n.",[1],"protocol-checkbox{border:1px solid var(--color-subtitle)!important}\n.",[1],"protocol-checkbox.",[1],"protocol-checkbox-checked{border:1px solid var(--color-primary)!important}\n.",[1],"btn-icon{display:none}\n",],undefined,{path:"./login/Login/index.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['login/Login/index.wxml'] = [ $gwx1, './login/Login/index.wxml' ];
		else __wxAppCode__['login/Login/index.wxml'] = $gwx1( './login/Login/index.wxml' );
				__wxAppCode__['login/miniapp-native/mini-app-login-component/h5-container/index.wxss'] = setCssToHead([],undefined,{path:"./login/miniapp-native/mini-app-login-component/h5-container/index.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['login/miniapp-native/mini-app-login-component/h5-container/index.wxml'] = [ $gwx1, './login/miniapp-native/mini-app-login-component/h5-container/index.wxml' ];
		else __wxAppCode__['login/miniapp-native/mini-app-login-component/h5-container/index.wxml'] = $gwx1( './login/miniapp-native/mini-app-login-component/h5-container/index.wxml' );
				__wxAppCode__['login/miniapp-native/mini-app-login-component/login/index.wxss'] = setCssToHead([".",[1],"login-container{--color-primary:var(--color-brand-3,#ff5f00);--color-title:var(--color-text1-2,#999);--color-subtitle:var(--color-text1-3,#999);--color-dark:var(--color-text1-4,#111);background-color:#e4eaee;height:100vh;overflow:auto;position:relative;width:",[0,750],"}\n.",[1],"logo-container{display:-webkit-flex;display:flex;-webkit-justify-content:space-around;justify-content:space-around;padding-bottom:",[0,35],";padding-top:",[0,185],"}\n.",[1],"logo{border-radius:50%;height:",[0,145],";width:",[0,145],"}\n.",[1],"tips{color:var(--color-title);font-family:PingFangSC-Regular;font-size:",[0,32],";font-weight:lighter;text-align:center;width:100%}\nwx-button.",[1],"btn{background-color:var(--btn-primary-background,var(--color-primary));border-radius:",[0,50],";color:#fff;font-size:",[0,32],";height:",[0,100],";line-height:",[0,100],";margin-left:auto;margin-right:auto;overflow:hidden;width:",[0,678],"}\n.",[1],"btn-icon{height:",[0,35],";margin-right:",[0,10],";width:",[0,42],"}\n.",[1],"login-btn-container{margin:auto;width:",[0,678],"}\n.",[1],"login-btn{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;margin-top:",[0,110],"}\n.",[1],"other-number-btn{color:var(--btn-text-main-color,var(--color-primary));font-family:PingFangSC-Medium;font-size:",[0,32],";margin-top:",[0,70],";text-align:center}\n.",[1],"login-protocols{color:var(--color-subtitle);display:-webkit-flex;display:flex;font-size:",[0,24],";line-height:1.5;margin:",[0,70]," auto 0;width:",[0,680],"}\n.",[1],"protocol-checkbox{-webkit-align-items:center;align-items:center;border:",[0,1]," solid var(--color-subtitle);border-radius:50%;display:-webkit-flex;display:flex;height:",[0,25],";-webkit-justify-content:center;justify-content:center;margin-right:",[0,10],";margin-top:",[0,1],";width:",[0,25],"}\n.",[1],"protocol-checkbox.",[1],"protocol-checkbox-checked{border:",[0,1]," solid var(--color-primary)}\n.",[1],"protocol-checkbox.",[1],"protocol-checkbox-checked::before{background-color:var(--color-primary);border-radius:50%;content:\x22\x22;display:block;height:",[0,20],";width:",[0,20],"}\n.",[1],"protocol-container{-webkit-flex:1;flex:1}\n.",[1],"login-protocol{color:var(--btn-text-main-color,var(--color-primary))}\n.",[1],"protocol-dialog-mask{background-color:rgba(0,0,0,.5);bottom:0;left:0;position:fixed;right:0;top:0}\n.",[1],"protocol-dialog-mask .",[1],"dialog-container{background-color:#fff;border-radius:",[0,10],";left:",[0,135],";position:relative;top:",[0,500],";width:",[0,480],"}\n.",[1],"protocol-dialog-mask .",[1],"dialog-content{padding:",[0,40],"}\n.",[1],"protocol-dialog-mask .",[1],"dialog-footer{border-top:",[0,1]," solid #f3f3f3;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;width:100%}\n.",[1],"protocol-dialog-mask .",[1],"dialog-cancel,.",[1],"protocol-dialog-mask .",[1],"dialog-confirm{-webkit-flex-grow:1;flex-grow:1;font-size:",[0,28],";height:",[0,84],";line-height:",[0,84],";text-align:center}\n.",[1],"protocol-dialog-mask .",[1],"dialog-confirm{background-color:#fff;border-left:",[0,1]," solid #f3f3f3;border-radius:0;color:#576b95}\n.",[1],"protocol-dialog-mask .",[1],"dialog-confirm::after{border:none;border-radius:0}\n.",[1],"protocol-dialog-mask .",[1],"dlg-protocol-tip{color:#999;font-size:",[0,26],"}\n.",[1],"protocol-dialog-mask .",[1],"dlg-protocol{color:#111;font-size:",[0,26],"}\n.",[1],"phone-number-verify-page{margin-top:",[0,35],"}\n.",[1],"phone-bind-logo-container{display:-webkit-flex;display:flex;-webkit-justify-content:space-around;justify-content:space-around;padding-bottom:",[0,120],";padding-top:",[0,157],"}\n.",[1],"bind-logo{border-radius:50%;height:",[0,160],";width:",[0,160],"}\n.",[1],"phone-number-input-con{border-bottom:",[0,1]," solid #ccc;color:var(--color-dark);display:-webkit-flex;display:flex;font-family:PingFangSC-Regular;font-size:",[0,32],";height:",[0,100],";line-height:",[0,100],";margin:0 auto;width:",[0,686],"}\n.",[1],"area-picker{display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;margin-right:",[0,25],"}\n.",[1],"picker-logo{height:",[0,30],";width:",[0,30],"}\n.",[1],"area-code{margin-right:",[0,25],"}\n.",[1],"phone-number-input{background-color:initial;margin-top:",[0,28],";padding:0;width:",[0,400],";z-index:0}\n.",[1],"phone-number-clear{margin-left:",[0,100],";margin-top:",[0,15],"}\n.",[1],"reg-submit-btn{background-color:var(--btn-primary-background,var(--color-primary));background-image:none;margin-bottom:",[0,50],";margin-top:",[0,50],"}\n.",[1],"reg-protocols{color:var(--color-subtitle);display:-webkit-flex;display:flex;font-family:PingFangSC-Regular;font-size:",[0,24],";line-height:1.5;margin:0 auto;width:",[0,680],"}\n.",[1],"reg-protocol{color:var(--btn-text-main-color,var(--color-primary))}\n.",[1],"verify-code-title{color:var(--color-dark);font-size:",[0,60],";line-height:1;margin-top:",[0,70],";text-align:center}\n.",[1],"verify-code-subtitle{color:var(--color-subtitle);font-size:",[0,28],";line-height:1;margin-top:",[0,50],";text-align:center}\n.",[1],"real-verify-code-input{background-color:initial;height:",[0,190],";left:",[0,-250],";position:fixed;top:",[0,270],";width:",[0,1000],"}\n.",[1],"verify-code-phone-number{color:var(--color-dark)}\n.",[1],"verify-code-input-container{display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;margin:",[0,80]," auto 0;width:",[0,620],"}\n.",[1],"verify-code-input{-webkit-align-items:center;align-items:center;background-color:#fff;border-radius:",[0,28],";display:-webkit-flex;display:flex;font-size:",[0,80],";height:",[0,160],";-webkit-justify-content:center;justify-content:center;width:",[0,143],"}\n@-webkit-keyframes cursor-flicker{0%{opacity:0}\n50%{opacity:1}\n100%{opacity:0}\n}@keyframes cursor-flicker{0%{opacity:0}\n50%{opacity:1}\n100%{opacity:0}\n}.",[1],"verify-code-input .",[1],"input-cursor{-webkit-animation-duration:2s;animation-duration:2s;-webkit-animation-iteration-count:infinite;animation-iteration-count:infinite;-webkit-animation-name:cursor-flicker;animation-name:cursor-flicker;background-color:var(--btn-text-main-color,var(--color-primary));height:",[0,80],";width:",[0,6],"}\n.",[1],"verify-code-counter{color:var(--color-subtitle);font-size:",[0,28],";margin-top:",[0,70],";text-align:center}\n.",[1],"verify-code-counter .",[1],"seconds{color:var(--color-dark)}\n.",[1],"verify-code-resend-btn{color:var(--btn-text-main-color,var(--color-primary));font-size:",[0,28],";margin-top:",[0,70],";text-align:center}\n@-webkit-keyframes toast-fadeIn{0%{opacity:0}\n30%{opacity:1}\n80%{opacity:1}\n100%{opacity:0}\n}@keyframes toast-fadeIn{0%{opacity:0}\n30%{opacity:1}\n80%{opacity:1}\n100%{opacity:0}\n}.",[1],"login-toast{-webkit-align-items:center;align-items:center;-webkit-animation:toast-fadeIn 2s;animation:toast-fadeIn 2s;-webkit-animation-fill-mode:forwards;animation-fill-mode:forwards;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;left:50%;position:fixed;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:90%;z-index:999}\n.",[1],"login-toast .",[1],"toast-text{background:rgba(0,0,0,.65);border-radius:",[0,25],";color:#fff;font-family:PingFangSC;font-size:",[0,32],";line-height:",[0,50],";max-width:100%;padding:",[0,20]," ",[0,30],";position:absolute;text-align:center}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./login/miniapp-native/mini-app-login-component/login/index.wxss:1:602)",{path:"./login/miniapp-native/mini-app-login-component/login/index.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['login/miniapp-native/mini-app-login-component/login/index.wxml'] = [ $gwx1, './login/miniapp-native/mini-app-login-component/login/index.wxml' ];
		else __wxAppCode__['login/miniapp-native/mini-app-login-component/login/index.wxml'] = $gwx1( './login/miniapp-native/mini-app-login-component/login/index.wxml' );
		 
     ;var __subPageFrameEndTime__ = Date.now() 	 