     var __subPageFrameStartTime__ = __subPageFrameStartTime__ || Date.now();      var __webviewId__ = __webviewId__;      var __wxAppCode__= __wxAppCode__ || {};      var __WXML_GLOBAL__= __WXML_GLOBAL__ || {entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};      var __vd_version_info__=__vd_version_info__||{};      
     /*v0.5vv_20211229_syb_scopedata*/window.__wcc_version__='v0.5vv_20211229_syb_scopedata';window.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx19=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx19:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx19 || [];
function gz$gwx19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_1)return __WXML_GLOBAL__.ops_cached.$gwx19_1
__WXML_GLOBAL__.ops_cached.$gwx19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2719']])
Z([3,'p-mall-fusion-product-detail'])
Z([[2,'!'],[[7],[3,'isPc']]])
Z([[7],[3,'$compid__2721']])
Z([3,'p-mall-fusion-product-detail-scroll'])
Z([[7],[3,'anonymousState__temp7']])
Z([1,true])
Z([[7],[3,'anonymousState__temp6']])
Z([[10],[[7],[3,'anonymousState__temp']]])
Z([3,'renderClosureUrgentNotice'])
Z([[7],[3,'anonymousState__temp8']])
Z([3,'$AF1'])
Z([3,'p-mall-fusion-product-detail-swiper'])
Z([[7],[3,'anonymousState__temp9']])
Z([[7],[3,'anonymousState__temp19']])
Z([3,'_anonIdx2'])
Z([3,'mt'])
Z([[7],[3,'loopArray1016']])
Z([3,'$original'])
Z([[6],[[7],[3,'mt']],[3,'$compid__2718']])
Z([[2,'&&'],[[7],[3,'materialUrls']],[[2,'>'],[[6],[[7],[3,'materialUrls']],[3,'length']],[1,1]]])
Z([3,'p-mall-detail-dot-view'])
Z([3,'p-mall-detail-dot'])
Z([[7],[3,'anonymousState__temp10']])
Z([3,'p-mall-fusion-product-detail-name-item'])
Z([3,'p-mall-fusion-product-detail-name-item-price-content'])
Z([3,'p-mall-fusion-product-detail-name-item-price-wrap'])
Z([3,'p-mall-fusion-product-detail-name-item-price-unit'])
Z([a,[1,'¥']])
Z([3,'p-mall-fusion-product-detail-name-item-price'])
Z([a,[[2,'+'],[1,''],[[7],[3,'price']]]])
Z([[2,'!=='],[[7],[3,'labelPrice']],[[7],[3,'salePrice']]])
Z([3,'p-mall-fusion-product-detail-name-item-price-delete'])
Z([a,[[2,'+'],[1,'¥'],[[7],[3,'showLabelPrice']]]])
Z([[7],[3,'anonymousState__temp15']])
Z([3,'p-mall-fusion-product-detail-name-item-purchase-count'])
Z([a,[[2,'+'],[[7],[3,'itemSalesVolume']],[1,'人已购买']]])
Z([3,'p-mall-fusion-product-detail-name-item-name'])
Z([a,[[7],[3,'name']]])
Z([[7],[3,'anonymousState__temp16']])
Z([3,'p-mall-fusion-product-detail-name-item-desc'])
Z([a,[[7],[3,'subName']]])
Z([[7],[3,'anonymousState__temp17']])
Z([3,'p-mall-detail-line'])
Z([[7],[3,'anonymousState__temp18']])
Z([[10],[[7],[3,'anonymousState__temp2']]])
Z([3,'renderClosureItemActivity'])
Z(z[44])
Z([[10],[[7],[3,'anonymousState__temp3']]])
Z([3,'renderClosureItemInfo'])
Z(z[44])
Z([[10],[[7],[3,'anonymousState__temp4']]])
Z([3,'renderClosureItemDesc'])
Z([[7],[3,'placeholderCls']])
Z([[10],[[7],[3,'anonymousState__temp5']]])
Z([3,'renderClosureBottomItem'])
Z([[7],[3,'isShowSkuSelector']])
Z([[7],[3,'$compid__2722']])
Z([[7],[3,'showBagDetail']])
Z([[7],[3,'$compid__2723']])
Z([[7],[3,'$compid__2724']])
Z([3,'skeleton'])
Z([[7],[3,'$compid__2720']])
Z(z[56])
Z([3,'p-mall-fusion-product-detail-bottom-wrap'])
Z([3,'p-mall-fusion-product-detail-bottom'])
Z([3,'p-mall-fusion-product-detail-bottom-item-left'])
Z([[7],[3,'isLiveEntry']])
Z([3,'$AF6'])
Z([3,'p-mall-fusion-product-detail-bottom-item'])
Z([3,'p-mall-fusion-product-detail-bottom-item-img'])
Z([[2,'+'],[[6],[[6],[[7],[3,'Conf']],[3,'hosts']],[3,'cdn']],[1,'/img/mall/icon_shoppingbag1.png']])
Z([3,'p-mall-fusion-product-detail-bottom-item-label'])
Z([3,'购物袋'])
Z([[7],[3,'seletedBagCount']])
Z([3,'p-mall-fusion-product-detail-bottom-item-label-bag'])
Z([3,'p-mall-fusion-product-detail-bottom-item-label-txt'])
Z([a,[[7],[3,'seletedBagCount']]])
Z([[2,'!'],[[7],[3,'GuestState']]])
Z([3,'$AF7'])
Z(z[70])
Z(z[71])
Z([[2,'+'],[[6],[[6],[[7],[3,'Conf']],[3,'hosts']],[3,'cdn']],[1,'/img/mall/icon_kefu1.png']])
Z(z[73])
Z([a,[[7],[3,'mall_fusion_service']]])
Z([3,'$AF8'])
Z(z[70])
Z(z[71])
Z(z[83])
Z(z[73])
Z([a,z[85][1]])
Z([[7],[3,'isShowDefault']])
Z([3,'p-mall-fusion-product-detail-bottom-item-right'])
Z([3,'$AF9'])
Z([3,'p-mall-fusion-product-detail-bottom-item-right-item1'])
Z([3,'p-mall-fusion-product-detail-bottom-item-right-item1-label'])
Z([a,[[7],[3,'mall_fusion_add_to_bag']]])
Z([3,'$AF10'])
Z([3,'p-mall-fusion-product-detail-bottom-item-right-item2'])
Z([3,'p-mall-fusion-product-detail-bottom-item-right-item2-label'])
Z([a,[[7],[3,'mall_fusion_purchase_now']]])
Z([[7],[3,'isShowSoldOut']])
Z([3,'p-mall-fusion-product-detail-bottom-item-right-no-stock'])
Z([3,'p-mall-fusion-product-detail-bottom-item-right-no-stock-label'])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'isShelf']],[1,0]],[[7],[3,'mall_fusion_unshelf']],[[7],[3,'mall_fusion_sold_out']]]])
Z([[2,'!'],[[7],[3,'isSupportDelivery']]])
Z([3,'p-mall-fusion-product-detail-bottom-item-right-no-delivery'])
Z(z[104])
Z([a,[[7],[3,'mall_fusion_not_dilivery']]])
Z([[7],[3,'showBottomPadding']])
Z([3,'p-mall-fusion-product-detail-iphonex-bottom'])
Z(z[50])
Z([3,'p-mall-fusion-product-detail-item-info'])
Z([3,'p-mall-fusion-product-detail-item-info-item'])
Z([3,'p-delivery-line p-delivery-line-a'])
Z([3,'p-mall-fusion-product-detail-item-info-item-brand'])
Z([a,[[7],[3,'mall_fusion_brand']]])
Z([3,'p-mall-fusion-product-detail-item-info-item-brand-name'])
Z([a,[[2,'||'],[[7],[3,'brand']],[1,'喜茶']]])
Z([[2,'!=='],[[7],[3,'_areaStatus']],[1,null]])
Z([3,'$AF11'])
Z([3,'p-mall-fusion-product-detail-item-info-item-delivery'])
Z(z[115])
Z([3,'p-mall-fusion-product-detail-item-info-delivery'])
Z([a,[[2,'||'],[[7],[3,'mall_fusion_dilivery']],[1,'']]])
Z([3,'p-flex-between p-line-right'])
Z([3,'p-delivery-line'])
Z([[7],[3,'anonymousState__temp11']])
Z([a,[[7],[3,'mall_fusion_send_to']]])
Z([3,'p-mall-fusion-product-detail-item-info-delivery-city text-overflow-ellipsis'])
Z([1,1])
Z([a,[[2,'||'],[[7],[3,'_deliveryAddress']],[1,'']]])
Z([[7],[3,'anonymousState__temp20']])
Z([3,'p-mall-fusion-product-detail-item-info-delivery-day'])
Z([a,[[7],[3,'anonymousState__temp12']]])
Z([[2,'!'],[[7],[3,'_areaStatus']]])
Z([3,'p-mall-fusion-product-detail-item-info-delivery-day text-warning'])
Z([a,z[109][1]])
Z([3,'icon-line-right-arrow'])
Z([[2,'+'],[[6],[[6],[[7],[3,'Conf']],[3,'hosts']],[3,'cdn']],[1,'/img/common/black_arrow_right.png']])
Z([[7],[3,'anonymousState__temp21']])
Z([3,'$AF12'])
Z(z[122])
Z(z[115])
Z(z[124])
Z([a,[[7],[3,'mall_fusion_dilivery']]])
Z(z[126])
Z([3,'p-item-info-delivery-t'])
Z([3,'p-mall-fusion-product-detail-item-info-delivery-city'])
Z([a,[[2,'||'],[[7],[3,'placeOfDispatch']],[1,'广东深圳']],[3,' '],z[125][1]])
Z([[7],[3,'anonymousState__temp22']])
Z([3,'p-mall-fusion-product-detail-item-info-delivery-day p-day-a'])
Z([a,[[7],[3,'anonymousState__temp13']]])
Z(z[139])
Z(z[140])
Z([[2,'||'],[[7],[3,'_areaStatus']],[[7],[3,'isGuest']]])
Z(z[114])
Z(z[115])
Z(z[116])
Z([3,'运费'])
Z([[7],[3,'isGuest']])
Z(z[118])
Z([3,'具体运费将以结算为准'])
Z(z[118])
Z([a,[[7],[3,'freightInfo']]])
Z(z[47])
Z([3,'p-mall-fusion-product-detail-activity-wrap'])
Z([3,'mall-fusion-productactivity-discount'])
Z([3,'优惠'])
Z([3,'mall-fusion-productactivity-right-container'])
Z([[6],[[7],[3,'couponArr']],[3,'length']])
Z([3,'$AF13'])
Z([3,'mall-fusion-productactivity-right-item'])
Z([3,'mall-fusion-productactivity-tag mall-fusion-productactivity-tag-margin-right'])
Z([3,'mall-fusion-productactivity-tag-t'])
Z([3,'领券'])
Z([3,'mall-fusion-productactivity-coupon-item'])
Z([3,'_anonIdx4'])
Z([3,'coup'])
Z([[7],[3,'couponArr']])
Z([3,'couponNo'])
Z([3,'mall-fusion-productactivity-ticket'])
Z([3,'mall-fusion-productactivity-ticket-title'])
Z([a,[[6],[[7],[3,'coup']],[3,'showMsg']]])
Z([3,'icon-line-right-arrow-ticket'])
Z(z[140])
Z([[7],[3,'activityRuleText']])
Z([[7],[3,'anonymousState__temp14']])
Z([3,'mall-fusion-productactivity-tag'])
Z(z[175])
Z([3,'满减'])
Z([3,'mall-fusion-productactivity-info-wrap'])
Z([3,'mall-fusion-productactivity-info'])
Z(z[131])
Z([a,[[7],[3,'activityRuleText']]])
Z(z[53])
Z([3,'p-mall-fusion-product-detail-desc-wrap'])
Z([3,'p-mall-fusion-product-detail-desc-title'])
Z([a,[[7],[3,'mall_fusion_product_detail']]])
Z([[7],[3,'anonymousState__temp23']])
Z([[7],[3,'describe']])
Z([3,'padding-bottom: 20px;'])
Z(z[10])
Z([[7],[3,'$compid__2725']])
})(__WXML_GLOBAL__.ops_cached.$gwx19_1);return __WXML_GLOBAL__.ops_cached.$gwx19_1
}
function gz$gwx19_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_2)return __WXML_GLOBAL__.ops_cached.$gwx19_2
__WXML_GLOBAL__.ops_cached.$gwx19_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'show']])
Z([3,'discount-alert-container'])
Z([[2,'+'],[1,'discount-alert-content '],[[7],[3,'contentCls']]])
Z([3,'discount-alert-header'])
Z([3,'discount-alert-header-title'])
Z([3,'优惠'])
Z([3,'funPrivatebjihz'])
Z([3,'discount-alert-close-btn'])
Z([3,'discount-alert-close-btn-img'])
Z([[2,'+'],[[6],[[6],[[7],[3,'Config']],[3,'hosts']],[3,'cdn']],[1,'/img/mall_fusion/mall_close.png']])
Z([3,'discount-alert-scroll'])
Z([1,true])
Z([3,'discount-scroll-content'])
Z([[2,'&&'],[[7],[3,'activity']],[[7],[3,'activityRuleText']]])
Z([3,'discount-alert-subtitle'])
Z([3,'可参与活动'])
Z(z[14])
Z([3,'discount-alert-subview'])
Z([[7],[3,'anonymousState__temp']])
Z([[7],[3,'$compid__2700']])
Z([3,'discount-alert-full-text'])
Z([a,[[7],[3,'activityRuleText']]])
Z([[6],[[7],[3,'canReceiveArr']],[3,'length']])
Z(z[15])
Z([3,'可领优惠券'])
Z(z[23])
Z([[7],[3,'anonymousState__temp2']])
Z([3,'_anonIdx2'])
Z([3,'cu'])
Z([[7],[3,'loopArray1006']])
Z([[6],[[7],[3,'cu']],[3,'$compid__2698']])
Z([[6],[[7],[3,'receivedArr']],[3,'length']])
Z(z[15])
Z([3,'已领优惠券'])
Z([3,'_anonIdx4'])
Z(z[29])
Z([[7],[3,'loopArray1007']])
Z([[6],[[7],[3,'cu']],[3,'$compid__2699']])
Z([3,'discount-alert-bottom'])
Z(z[7])
Z([3,'discount-alert-bg'])
})(__WXML_GLOBAL__.ops_cached.$gwx19_2);return __WXML_GLOBAL__.ops_cached.$gwx19_2
}
function gz$gwx19_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_3)return __WXML_GLOBAL__.ops_cached.$gwx19_3
__WXML_GLOBAL__.ops_cached.$gwx19_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'discount-tag-container'])
Z([3,'discount-tag-title'])
Z([a,[[7],[3,'title']]])
})(__WXML_GLOBAL__.ops_cached.$gwx19_3);return __WXML_GLOBAL__.ops_cached.$gwx19_3
}
function gz$gwx19_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_4)return __WXML_GLOBAL__.ops_cached.$gwx19_4
__WXML_GLOBAL__.ops_cached.$gwx19_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'renderGetBtn'])
Z([[2,'==='],[[7],[3,'status']],[1,1]])
Z([3,'funPrivatebjiez'])
Z([3,'discount-ticket-right-btn'])
Z([3,'discount-ticket-right-btn-title'])
Z([3,'立即领取'])
Z([[2,'==='],[[7],[3,'status']],[1,2]])
Z([3,'funPrivatebjifz'])
Z([3,'discount-ticket-right-btn-canuse'])
Z([3,'discount-ticket-right-btn-title discount-ticket-right-btn-title-canuse'])
Z([3,'可用商品'])
Z([[2,'==='],[[7],[3,'status']],[1,3]])
Z([3,'discount-ticket-right-btn discount-ticket-right-btn-invalid'])
Z(z[4])
Z(z[5])
Z([[2,'==='],[[7],[3,'status']],[1,4]])
Z(z[12])
Z(z[4])
Z(z[5])
Z([[7],[3,'$taroCompReady']])
Z([3,'discount-ticket-container'])
Z([3,'discount-ticket-content-left'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'discountUnit']],[1,'元']],[1,'discount-ticket-unit '],[1,'discount-ticket-price-title ']])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'discountUnit']],[1,'元']],[1,'¥'],[[7],[3,'discountText']]]])
Z([[2,'?:'],[[2,'==='],[[7],[3,'discountUnit']],[1,'元']],[1,'discount-ticket-price-title'],[1,'discount-ticket-unit']])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'discountUnit']],[1,'元']],[[7],[3,'discountText']],[[7],[3,'discountUnit']]]])
Z([3,'discount-ticket-middle-view'])
Z([3,'discount-ticket-middle-title'])
Z([a,[[7],[3,'threshold']]])
Z([3,'discount-ticket-middle-sub'])
Z([a,[[7],[3,'anonymousState__temp2']]])
Z([3,'discount-ticket-seperater-line'])
Z([3,'discount-ticket-right-view'])
Z([[2,'!=='],[[7],[3,'status']],[1,1]])
Z([3,'discount-ticket-right-view-img'])
Z([3,'discount-ticket-right-view-img-t'])
Z([[7],[3,'anonymousState__temp3']])
Z([[10],[[7],[3,'anonymousState__temp']]])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx19_4);return __WXML_GLOBAL__.ops_cached.$gwx19_4
}
function gz$gwx19_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_5)return __WXML_GLOBAL__.ops_cached.$gwx19_5
__WXML_GLOBAL__.ops_cached.$gwx19_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__1819']])
})(__WXML_GLOBAL__.ops_cached.$gwx19_5);return __WXML_GLOBAL__.ops_cached.$gwx19_5
}
function gz$gwx19_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_6)return __WXML_GLOBAL__.ops_cached.$gwx19_6
__WXML_GLOBAL__.ops_cached.$gwx19_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'mall-fusion-detail-sku-selector-bg'])
Z([3,'$AF0'])
Z([3,'mall-fusion-detail-sku-selector-bg1'])
Z([3,'mall-fusion-detail-sku-selector'])
Z([[7],[3,'anonymousState__temp3']])
Z([[10],[[7],[3,'anonymousState__temp']]])
Z([3,'renderClosureHeader'])
Z([3,'mall-fusion-detail-sku-selector-scroll'])
Z([1,true])
Z([3,'__index2'])
Z([3,'skuTree'])
Z([[7],[3,'loopArray1004']])
Z([3,'keyId'])
Z([3,'mall-fusion-detail-sku-selector-sku-section'])
Z([3,'mall-fusion-detail-sku-selector-sku-section-title'])
Z([a,[[6],[[7],[3,'skuTree']],[3,'keyName']]])
Z([3,'mall-fusion-detail-sku-selector-sku-section-btn-wrap'])
Z([3,'__index1'])
Z([3,'tree'])
Z([[6],[[7],[3,'skuTree']],[3,'$AC__152']])
Z([3,'valId'])
Z([3,'$AF1'])
Z([[6],[[7],[3,'tree']],[3,'valCls']])
Z([[6],[[7],[3,'tree']],[3,'_$indexKey']])
Z([3,'this'])
Z([[6],[[7],[3,'tree']],[3,'valTextCls']])
Z([a,[[6],[[7],[3,'tree']],[3,'valName']]])
Z([[10],[[7],[3,'anonymousState__temp2']]])
Z([3,'renderClosurePurchaseCount'])
Z([3,'$AF3'])
Z([[7],[3,'confirmBtnCls']])
Z([3,'mall-fusion-detail-sku-selector-confirm-btn-label'])
Z([a,[[7],[3,'confirmBtnText']]])
Z(z[29])
Z([3,'mall-fusion-detail-sku-selector-purchase-count-wrap'])
Z([3,'flex'])
Z([3,'mall-fusion-detail-sku-selector-purchase-counter-title'])
Z([a,[[7],[3,'mall_fusion_purchase_num']]])
Z([[7],[3,'tipsCss']])
Z([a,[3,'('],[[7],[3,'tipsString']],[3,')']])
Z([3,'mall-fusion-detail-sku-selector-purchase-counter'])
Z([3,'$AF4'])
Z([3,'mall-fusion-detail-sku-selector-purchase-counter-item'])
Z(z[43])
Z([[7],[3,'anonymousState__temp4']])
Z([3,'mall-fusion-detail-sku-selector-purchase-count-label'])
Z([a,[[7],[3,'count']]])
Z([3,'$AF5'])
Z(z[43])
Z(z[43])
Z([[2,'+'],[[6],[[6],[[7],[3,'Conf']],[3,'hosts']],[3,'cdn']],[[7],[3,'addIconUrl']]])
Z(z[7])
Z([3,'mall-fusion-detail-sku-selector-header'])
Z([3,'mall-fusion-detail-sku-selector-header-img'])
Z([3,'aspectFill'])
Z([[7],[3,'hImgUrl']])
Z([3,'mall-fusion-detail-sku-selector-header-right'])
Z([3,'mall-fusion-detail-sku-selector-header-right-name'])
Z([a,[[7],[3,'nm']]])
Z([[7],[3,'anonymousState__temp8']])
Z([3,'mall-fusion-detail-sku-selector-header-right-desc'])
Z([a,[[7],[3,'desc']]])
Z([3,'mall-fusion-detail-sku-selector-header-right-price-wrap'])
Z([3,'mall-fusion-detail-sku-selector-header-right-price-unit'])
Z([a,[[7],[3,'anonymousState__temp5']]])
Z([3,'mall-fusion-detail-sku-selector-header-right-price'])
Z([a,[[7],[3,'anonymousState__temp6']]])
Z([[2,'!=='],[[7],[3,'sPrice']],[[7],[3,'lPrice']]])
Z([3,'mall-fusion-detail-sku-selector-header-right-price-delete'])
Z([a,[[7],[3,'anonymousState__temp7']]])
Z([3,'$AF6'])
Z([3,'mall-fusion-detail-sku-selector-header-close-wrapper'])
Z([3,'mall-fusion-detail-sku-selector-header-close'])
Z([[2,'+'],[[6],[[6],[[7],[3,'Conf']],[3,'hosts']],[3,'cdn']],[1,'/img/index/v2/icon_close.png']])
})(__WXML_GLOBAL__.ops_cached.$gwx19_6);return __WXML_GLOBAL__.ops_cached.$gwx19_6
}
__WXML_GLOBAL__.ops_set.$gwx19=z;
__WXML_GLOBAL__.ops_init.$gwx19=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/mall_fusion/product_detail/_detail/detail.wxml','./pages/mall_fusion/product_detail/_detail/discountAlert/index.wxml','./pages/mall_fusion/product_detail/_detail/discountTag/index.wxml','./pages/mall_fusion/product_detail/_detail/discountTicket/index.wxml','./pages/mall_fusion/product_detail/index.wxml','./pages/mall_fusion/product_detail/sku_selector.wxml'];d_[x[0]]={}
d_[x[0]]["renderClosureBottomItem"]=function(e,s,r,gg){
var z=gz$gwx19_1()
var b=x[0]+':renderClosureBottomItem'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mall_fusion/product_detail/_detail/detail.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',65,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',66,e,s,gg)
var oH=_n('view')
_rz(z,oH,'class',67,e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,68,e,s,gg)){cI.wxVkey=1
var oJ=_n('view')
_(cI,oJ)
}
else{cI.wxVkey=2
var lK=_mz(z,'view',['bindtap',69,'class',1],[],e,s,gg)
var tM=_mz(z,'image',['class',71,'src',1],[],e,s,gg)
_(lK,tM)
var eN=_n('text')
_rz(z,eN,'class',73,e,s,gg)
var bO=_oz(z,74,e,s,gg)
_(eN,bO)
_(lK,eN)
var aL=_v()
_(lK,aL)
if(_oz(z,75,e,s,gg)){aL.wxVkey=1
var oP=_n('view')
_rz(z,oP,'class',76,e,s,gg)
var xQ=_n('text')
_rz(z,xQ,'class',77,e,s,gg)
var oR=_oz(z,78,e,s,gg)
_(xQ,oR)
_(oP,xQ)
_(aL,oP)
}
aL.wxXCkey=1
_(cI,lK)
}
cI.wxXCkey=1
var fS=_v()
_(oH,fS)
if(_oz(z,79,e,s,gg)){fS.wxVkey=1
var cT=_mz(z,'view',['bindtap',80,'class',1],[],e,s,gg)
var hU=_mz(z,'image',['class',82,'src',1],[],e,s,gg)
_(cT,hU)
var oV=_n('text')
_rz(z,oV,'class',84,e,s,gg)
var cW=_oz(z,85,e,s,gg)
_(oV,cW)
_(cT,oV)
_(fS,cT)
}
else{fS.wxVkey=2
var oX=_mz(z,'view',['bindtap',86,'class',1],[],e,s,gg)
var lY=_mz(z,'image',['class',88,'src',1],[],e,s,gg)
_(oX,lY)
var aZ=_n('text')
_rz(z,aZ,'class',90,e,s,gg)
var t1=_oz(z,91,e,s,gg)
_(aZ,t1)
_(oX,aZ)
_(fS,oX)
}
fS.wxXCkey=1
_(oD,oH)
var fE=_v()
_(oD,fE)
if(_oz(z,92,e,s,gg)){fE.wxVkey=1
var e2=_n('view')
_rz(z,e2,'class',93,e,s,gg)
var b3=_mz(z,'view',['bindtap',94,'class',1],[],e,s,gg)
var o4=_n('text')
_rz(z,o4,'class',96,e,s,gg)
var x5=_oz(z,97,e,s,gg)
_(o4,x5)
_(b3,o4)
_(e2,b3)
var o6=_mz(z,'view',['bindtap',98,'class',1],[],e,s,gg)
var f7=_n('text')
_rz(z,f7,'class',100,e,s,gg)
var c8=_oz(z,101,e,s,gg)
_(f7,c8)
_(o6,f7)
_(e2,o6)
_(fE,e2)
}
var cF=_v()
_(oD,cF)
if(_oz(z,102,e,s,gg)){cF.wxVkey=1
var h9=_n('view')
_rz(z,h9,'class',103,e,s,gg)
var o0=_n('text')
_rz(z,o0,'class',104,e,s,gg)
var cAB=_oz(z,105,e,s,gg)
_(o0,cAB)
_(h9,o0)
_(cF,h9)
}
var hG=_v()
_(oD,hG)
if(_oz(z,106,e,s,gg)){hG.wxVkey=1
var oBB=_n('view')
_rz(z,oBB,'class',107,e,s,gg)
var lCB=_n('text')
_rz(z,lCB,'class',108,e,s,gg)
var aDB=_oz(z,109,e,s,gg)
_(lCB,aDB)
_(oBB,lCB)
_(hG,oBB)
}
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,110,e,s,gg)){xC.wxVkey=1
var tEB=_n('view')
_rz(z,tEB,'class',111,e,s,gg)
_(xC,tEB)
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
d_[x[0]]["renderClosureItemInfo"]=function(e,s,r,gg){
var z=gz$gwx19_1()
var b=x[0]+':renderClosureItemInfo'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mall_fusion/product_detail/_detail/detail.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',113,e,s,gg)
var cF=_n('view')
_rz(z,cF,'class',114,e,s,gg)
var hG=_n('view')
_rz(z,hG,'class',115,e,s,gg)
var oH=_n('text')
_rz(z,oH,'class',116,e,s,gg)
var cI=_oz(z,117,e,s,gg)
_(oH,cI)
_(hG,oH)
_(cF,hG)
var oJ=_n('text')
_rz(z,oJ,'class',118,e,s,gg)
var lK=_oz(z,119,e,s,gg)
_(oJ,lK)
_(cF,oJ)
_(oB,cF)
var xC=_v()
_(oB,xC)
if(_oz(z,120,e,s,gg)){xC.wxVkey=1
var aL=_mz(z,'view',['bindtap',121,'class',1],[],e,s,gg)
var tM=_n('view')
_rz(z,tM,'class',123,e,s,gg)
var eN=_n('text')
_rz(z,eN,'class',124,e,s,gg)
var bO=_oz(z,125,e,s,gg)
_(eN,bO)
_(tM,eN)
_(aL,tM)
var oP=_n('view')
_rz(z,oP,'class',126,e,s,gg)
var xQ=_n('view')
var oR=_n('view')
_rz(z,oR,'class',127,e,s,gg)
var fS=_n('text')
_rz(z,fS,'class',128,e,s,gg)
var cT=_oz(z,129,e,s,gg)
_(fS,cT)
_(oR,fS)
var hU=_mz(z,'text',['class',130,'numberOfLines',1],[],e,s,gg)
var oV=_oz(z,132,e,s,gg)
_(hU,oV)
_(oR,hU)
_(xQ,oR)
var cW=_n('view')
var oX=_v()
_(cW,oX)
if(_oz(z,133,e,s,gg)){oX.wxVkey=1
var aZ=_n('text')
_rz(z,aZ,'class',134,e,s,gg)
var t1=_oz(z,135,e,s,gg)
_(aZ,t1)
_(oX,aZ)
}
var lY=_v()
_(cW,lY)
if(_oz(z,136,e,s,gg)){lY.wxVkey=1
var e2=_n('text')
_rz(z,e2,'class',137,e,s,gg)
var b3=_oz(z,138,e,s,gg)
_(e2,b3)
_(lY,e2)
}
oX.wxXCkey=1
lY.wxXCkey=1
_(xQ,cW)
_(oP,xQ)
var o4=_n('view')
var x5=_mz(z,'image',['class',139,'src',1],[],e,s,gg)
_(o4,x5)
_(oP,o4)
_(aL,oP)
_(xC,aL)
}
var oD=_v()
_(oB,oD)
if(_oz(z,141,e,s,gg)){oD.wxVkey=1
var o6=_mz(z,'view',['bindtap',142,'class',1],[],e,s,gg)
var f7=_n('view')
_rz(z,f7,'class',144,e,s,gg)
var c8=_n('text')
_rz(z,c8,'class',145,e,s,gg)
var h9=_oz(z,146,e,s,gg)
_(c8,h9)
_(f7,c8)
_(o6,f7)
var o0=_n('view')
_rz(z,o0,'class',147,e,s,gg)
var cAB=_n('view')
_rz(z,cAB,'class',148,e,s,gg)
var lCB=_n('text')
_rz(z,lCB,'class',149,e,s,gg)
var aDB=_oz(z,150,e,s,gg)
_(lCB,aDB)
_(cAB,lCB)
var oBB=_v()
_(cAB,oBB)
if(_oz(z,151,e,s,gg)){oBB.wxVkey=1
var tEB=_n('text')
_rz(z,tEB,'class',152,e,s,gg)
var eFB=_oz(z,153,e,s,gg)
_(tEB,eFB)
_(oBB,tEB)
}
oBB.wxXCkey=1
_(o0,cAB)
var bGB=_n('view')
var oHB=_mz(z,'image',['class',154,'src',1],[],e,s,gg)
_(bGB,oHB)
_(o0,bGB)
_(o6,o0)
_(oD,o6)
}
var fE=_v()
_(oB,fE)
if(_oz(z,156,e,s,gg)){fE.wxVkey=1
var xIB=_n('view')
_rz(z,xIB,'class',157,e,s,gg)
var oJB=_n('view')
_rz(z,oJB,'class',158,e,s,gg)
var fKB=_n('text')
_rz(z,fKB,'class',159,e,s,gg)
var cLB=_oz(z,160,e,s,gg)
_(fKB,cLB)
_(oJB,fKB)
_(xIB,oJB)
var hMB=_v()
_(xIB,hMB)
if(_oz(z,161,e,s,gg)){hMB.wxVkey=1
var oNB=_n('text')
_rz(z,oNB,'class',162,e,s,gg)
var cOB=_oz(z,163,e,s,gg)
_(oNB,cOB)
_(hMB,oNB)
}
else{hMB.wxVkey=2
var oPB=_n('text')
_rz(z,oPB,'class',164,e,s,gg)
var lQB=_oz(z,165,e,s,gg)
_(oPB,lQB)
_(hMB,oPB)
}
hMB.wxXCkey=1
_(fE,xIB)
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
d_[x[0]]["renderClosureItemActivity"]=function(e,s,r,gg){
var z=gz$gwx19_1()
var b=x[0]+':renderClosureItemActivity'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mall_fusion/product_detail/_detail/detail.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',167,e,s,gg)
var xC=_n('text')
_rz(z,xC,'class',168,e,s,gg)
var oD=_oz(z,169,e,s,gg)
_(xC,oD)
_(oB,xC)
var fE=_n('view')
_rz(z,fE,'class',170,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,171,e,s,gg)){cF.wxVkey=1
var oH=_mz(z,'view',['bindtap',172,'class',1],[],e,s,gg)
var cI=_n('view')
_rz(z,cI,'class',174,e,s,gg)
var oJ=_n('text')
_rz(z,oJ,'class',175,e,s,gg)
var lK=_oz(z,176,e,s,gg)
_(oJ,lK)
_(cI,oJ)
_(oH,cI)
var aL=_n('view')
_rz(z,aL,'class',177,e,s,gg)
var tM=_v()
_(aL,tM)
var eN=function(oP,bO,xQ,gg){
var fS=_n('view')
_rz(z,fS,'class',182,oP,bO,gg)
var cT=_n('text')
_rz(z,cT,'class',183,oP,bO,gg)
var hU=_oz(z,184,oP,bO,gg)
_(cT,hU)
_(fS,cT)
_(xQ,fS)
return xQ
}
tM.wxXCkey=2
_2z(z,180,eN,e,s,gg,tM,'coup','_anonIdx4','couponNo')
_(oH,aL)
var oV=_mz(z,'image',['class',185,'src',1],[],e,s,gg)
_(oH,oV)
_(cF,oH)
}
var hG=_v()
_(fE,hG)
if(_oz(z,187,e,s,gg)){hG.wxVkey=1
var cW=_n('view')
_rz(z,cW,'class',188,e,s,gg)
var oX=_n('view')
_rz(z,oX,'class',189,e,s,gg)
var lY=_n('text')
_rz(z,lY,'class',190,e,s,gg)
var aZ=_oz(z,191,e,s,gg)
_(lY,aZ)
_(oX,lY)
_(cW,oX)
var t1=_n('view')
_rz(z,t1,'class',192,e,s,gg)
var e2=_mz(z,'text',['class',193,'numberOfLines',1],[],e,s,gg)
var b3=_oz(z,195,e,s,gg)
_(e2,b3)
_(t1,e2)
_(cW,t1)
_(hG,cW)
}
cF.wxXCkey=1
hG.wxXCkey=1
_(oB,fE)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["renderClosureItemDesc"]=function(e,s,r,gg){
var z=gz$gwx19_1()
var b=x[0]+':renderClosureItemDesc'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mall_fusion/product_detail/_detail/detail.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',197,e,s,gg)
var oD=_n('text')
_rz(z,oD,'class',198,e,s,gg)
var fE=_oz(z,199,e,s,gg)
_(oD,fE)
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,200,e,s,gg)){xC.wxVkey=1
var cF=_mz(z,'rich-text',['nodes',201,'style',1],[],e,s,gg)
_(xC,cF)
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
d_[x[0]]["renderClosureUrgentNotice"]=function(e,s,r,gg){
var z=gz$gwx19_1()
var b=x[0]+':renderClosureUrgentNotice'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mall_fusion/product_detail/_detail/detail.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('urgent-notice')
_rz(z,oB,'compid',204,e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx19_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_n('ht-login-wrapper')
_rz(z,xC,'compid',1,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',2,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,3,e,s,gg)){fE.wxVkey=1
var oH=_n('ht-header-status-bar')
_rz(z,oH,'compid',4,e,s,gg)
_(fE,oH)
}
var cI=_mz(z,'scroll-view',['class',5,'scrollIndicatorInsets',1,'scrollY',2,'style',3],[],e,s,gg)
var aL=_v()
_(cI,aL)
var tM=_oz(z,10,e,s,gg)
var eN=_gd(x[0],tM,e_,d_)
if(eN){
var bO=_1z(z,9,e,s,gg) || {}
var cur_globalf=gg.f
aL.wxXCkey=3
eN(bO,bO,aL,gg)
gg.f=cur_globalf
}
else _w(tM,x[0],1,403)
var oP=_n('view')
_rz(z,oP,'style',11,e,s,gg)
var oR=_mz(z,'swiper',['bindchange',12,'class',1,'style',2],[],e,s,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,15,e,s,gg)){fS.wxVkey=1
var cT=_v()
_(fS,cT)
var hU=function(cW,oV,oX,gg){
var aZ=_n('swiper-item')
var t1=_n('heytea-image')
_rz(z,t1,'compid',20,cW,oV,gg)
_(aZ,t1)
_(oX,aZ)
return oX
}
cT.wxXCkey=4
_2z(z,18,hU,e,s,gg,cT,'mt','_anonIdx2','$original')
}
fS.wxXCkey=1
fS.wxXCkey=3
_(oP,oR)
var xQ=_v()
_(oP,xQ)
if(_oz(z,21,e,s,gg)){xQ.wxVkey=1
var e2=_n('view')
_rz(z,e2,'class',22,e,s,gg)
var b3=_mz(z,'view',['class',23,'style',1],[],e,s,gg)
_(e2,b3)
_(xQ,e2)
}
xQ.wxXCkey=1
_(cI,oP)
var o4=_n('view')
_rz(z,o4,'class',25,e,s,gg)
var o6=_n('view')
_rz(z,o6,'class',26,e,s,gg)
var c8=_n('view')
_rz(z,c8,'class',27,e,s,gg)
var o0=_n('text')
_rz(z,o0,'class',28,e,s,gg)
var cAB=_oz(z,29,e,s,gg)
_(o0,cAB)
_(c8,o0)
var oBB=_n('text')
_rz(z,oBB,'class',30,e,s,gg)
var lCB=_oz(z,31,e,s,gg)
_(oBB,lCB)
_(c8,oBB)
var h9=_v()
_(c8,h9)
if(_oz(z,32,e,s,gg)){h9.wxVkey=1
var aDB=_n('text')
_rz(z,aDB,'class',33,e,s,gg)
var tEB=_oz(z,34,e,s,gg)
_(aDB,tEB)
_(h9,aDB)
}
h9.wxXCkey=1
_(o6,c8)
var f7=_v()
_(o6,f7)
if(_oz(z,35,e,s,gg)){f7.wxVkey=1
var eFB=_n('text')
_rz(z,eFB,'class',36,e,s,gg)
var bGB=_oz(z,37,e,s,gg)
_(eFB,bGB)
_(f7,eFB)
}
f7.wxXCkey=1
_(o4,o6)
var oHB=_n('text')
_rz(z,oHB,'class',38,e,s,gg)
var xIB=_oz(z,39,e,s,gg)
_(oHB,xIB)
_(o4,oHB)
var x5=_v()
_(o4,x5)
if(_oz(z,40,e,s,gg)){x5.wxVkey=1
var oJB=_n('text')
_rz(z,oJB,'class',41,e,s,gg)
var fKB=_oz(z,42,e,s,gg)
_(oJB,fKB)
_(x5,oJB)
}
x5.wxXCkey=1
_(cI,o4)
var oJ=_v()
_(cI,oJ)
if(_oz(z,43,e,s,gg)){oJ.wxVkey=1
var cLB=_n('view')
_rz(z,cLB,'class',44,e,s,gg)
_(oJ,cLB)
}
var lK=_v()
_(cI,lK)
if(_oz(z,45,e,s,gg)){lK.wxVkey=1
var hMB=_v()
_(lK,hMB)
var oNB=_oz(z,47,e,s,gg)
var cOB=_gd(x[0],oNB,e_,d_)
if(cOB){
var oPB=_1z(z,46,e,s,gg) || {}
var cur_globalf=gg.f
hMB.wxXCkey=3
cOB(oPB,oPB,hMB,gg)
gg.f=cur_globalf
}
else _w(oNB,x[0],1,2065)
}
var lQB=_n('view')
_rz(z,lQB,'class',48,e,s,gg)
_(cI,lQB)
var aRB=_v()
_(cI,aRB)
var tSB=_oz(z,50,e,s,gg)
var eTB=_gd(x[0],tSB,e_,d_)
if(eTB){
var bUB=_1z(z,49,e,s,gg) || {}
var cur_globalf=gg.f
aRB.wxXCkey=3
eTB(bUB,bUB,aRB,gg)
gg.f=cur_globalf
}
else _w(tSB,x[0],1,2201)
var oVB=_n('view')
_rz(z,oVB,'class',51,e,s,gg)
_(cI,oVB)
var xWB=_v()
_(cI,xWB)
var oXB=_oz(z,53,e,s,gg)
var fYB=_gd(x[0],oXB,e_,d_)
if(fYB){
var cZB=_1z(z,52,e,s,gg) || {}
var cur_globalf=gg.f
xWB.wxXCkey=3
fYB(cZB,cZB,xWB,gg)
gg.f=cur_globalf
}
else _w(oXB,x[0],1,2325)
var h1B=_n('view')
_rz(z,h1B,'class',54,e,s,gg)
_(cI,h1B)
oJ.wxXCkey=1
lK.wxXCkey=1
_(oD,cI)
var o2B=_v()
_(oD,o2B)
var c3B=_oz(z,56,e,s,gg)
var o4B=_gd(x[0],c3B,e_,d_)
if(o4B){
var l5B=_1z(z,55,e,s,gg) || {}
var cur_globalf=gg.f
o2B.wxXCkey=3
o4B(l5B,l5B,o2B,gg)
gg.f=cur_globalf
}
else _w(c3B,x[0],1,2463)
var cF=_v()
_(oD,cF)
if(_oz(z,57,e,s,gg)){cF.wxVkey=1
var a6B=_n('sku-selector')
_rz(z,a6B,'compid',58,e,s,gg)
_(cF,a6B)
}
var hG=_v()
_(oD,hG)
if(_oz(z,59,e,s,gg)){hG.wxVkey=1
var t7B=_n('mall-shopping-bag')
_rz(z,t7B,'compid',60,e,s,gg)
_(hG,t7B)
}
var e8B=_n('discount-alert')
_rz(z,e8B,'compid',61,e,s,gg)
_(oD,e8B)
fE.wxXCkey=1
fE.wxXCkey=3
cF.wxXCkey=1
cF.wxXCkey=3
hG.wxXCkey=1
hG.wxXCkey=3
_(xC,oD)
var b9B=_n('view')
_rz(z,b9B,'slot',62,e,s,gg)
var o0B=_n('loading')
_rz(z,o0B,'compid',63,e,s,gg)
_(b9B,o0B)
_(xC,b9B)
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx19_2()
var oBC=_v()
_(r,oBC)
if(_oz(z,0,e,s,gg)){oBC.wxVkey=1
var fCC=_v()
_(oBC,fCC)
if(_oz(z,1,e,s,gg)){fCC.wxVkey=1
var cDC=_n('view')
_rz(z,cDC,'class',2,e,s,gg)
var hEC=_n('view')
_rz(z,hEC,'class',3,e,s,gg)
var oFC=_n('view')
_rz(z,oFC,'class',4,e,s,gg)
var cGC=_n('text')
_rz(z,cGC,'class',5,e,s,gg)
var oHC=_oz(z,6,e,s,gg)
_(cGC,oHC)
_(oFC,cGC)
_(hEC,oFC)
var lIC=_mz(z,'view',['bindtap',7,'class',1],[],e,s,gg)
var aJC=_mz(z,'image',['class',9,'src',1],[],e,s,gg)
_(lIC,aJC)
_(hEC,lIC)
var tKC=_mz(z,'scroll-view',['class',11,'scrollY',1],[],e,s,gg)
var eLC=_n('view')
_rz(z,eLC,'class',13,e,s,gg)
var bMC=_v()
_(eLC,bMC)
if(_oz(z,14,e,s,gg)){bMC.wxVkey=1
var cRC=_n('text')
_rz(z,cRC,'class',15,e,s,gg)
var hSC=_oz(z,16,e,s,gg)
_(cRC,hSC)
_(bMC,cRC)
}
var oNC=_v()
_(eLC,oNC)
if(_oz(z,17,e,s,gg)){oNC.wxVkey=1
var oTC=_mz(z,'view',['class',18,'style',1],[],e,s,gg)
var cUC=_n('dis-tag')
_rz(z,cUC,'compid',20,e,s,gg)
_(oTC,cUC)
var oVC=_n('text')
_rz(z,oVC,'class',21,e,s,gg)
var lWC=_oz(z,22,e,s,gg)
_(oVC,lWC)
_(oTC,oVC)
_(oNC,oTC)
}
var xOC=_v()
_(eLC,xOC)
if(_oz(z,23,e,s,gg)){xOC.wxVkey=1
var aXC=_n('text')
_rz(z,aXC,'class',24,e,s,gg)
var tYC=_oz(z,25,e,s,gg)
_(aXC,tYC)
_(xOC,aXC)
}
var oPC=_v()
_(eLC,oPC)
if(_oz(z,26,e,s,gg)){oPC.wxVkey=1
var eZC=_n('view')
_rz(z,eZC,'style',27,e,s,gg)
var b1C=_v()
_(eZC,b1C)
var o2C=function(o4C,x3C,f5C,gg){
var h7C=_n('ticket')
_rz(z,h7C,'compid',31,o4C,x3C,gg)
_(f5C,h7C)
return f5C
}
b1C.wxXCkey=4
_2z(z,30,o2C,e,s,gg,b1C,'cu','_anonIdx2','')
_(oPC,eZC)
}
var fQC=_v()
_(eLC,fQC)
if(_oz(z,32,e,s,gg)){fQC.wxVkey=1
var o8C=_n('text')
_rz(z,o8C,'class',33,e,s,gg)
var c9C=_oz(z,34,e,s,gg)
_(o8C,c9C)
_(fQC,o8C)
}
var o0C=_v()
_(eLC,o0C)
var lAD=function(tCD,aBD,eDD,gg){
var oFD=_n('ticket')
_rz(z,oFD,'compid',38,tCD,aBD,gg)
_(eDD,oFD)
return eDD
}
o0C.wxXCkey=4
_2z(z,37,lAD,e,s,gg,o0C,'cu','_anonIdx4','')
var xGD=_n('view')
_rz(z,xGD,'class',39,e,s,gg)
_(eLC,xGD)
bMC.wxXCkey=1
oNC.wxXCkey=1
oNC.wxXCkey=3
xOC.wxXCkey=1
oPC.wxXCkey=1
oPC.wxXCkey=3
fQC.wxXCkey=1
_(tKC,eLC)
_(hEC,tKC)
_(cDC,hEC)
var oHD=_mz(z,'view',['bindtap',40,'class',1],[],e,s,gg)
_(cDC,oHD)
_(fCC,cDC)
}
fCC.wxXCkey=1
fCC.wxXCkey=3
}
oBC.wxXCkey=1
oBC.wxXCkey=3
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx19_3()
var cJD=_v()
_(r,cJD)
if(_oz(z,0,e,s,gg)){cJD.wxVkey=1
var hKD=_n('view')
_rz(z,hKD,'class',1,e,s,gg)
var oLD=_n('text')
_rz(z,oLD,'class',2,e,s,gg)
var cMD=_oz(z,3,e,s,gg)
_(oLD,cMD)
_(hKD,oLD)
_(cJD,hKD)
}
cJD.wxXCkey=1
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
d_[x[3]]["renderGetBtn"]=function(e,s,r,gg){
var z=gz$gwx19_4()
var b=x[3]+':renderGetBtn'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mall_fusion/product_detail/_detail/discountTicket/index.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var oD=_n('text')
_rz(z,oD,'class',4,e,s,gg)
var fE=_oz(z,5,e,s,gg)
_(oD,fE)
_(xC,oD)
_(oB,xC)
}
else if(_oz(z,6,e,s,gg)){oB.wxVkey=2
var cF=_mz(z,'view',['bindtap',7,'class',1],[],e,s,gg)
var hG=_n('text')
_rz(z,hG,'class',9,e,s,gg)
var oH=_oz(z,10,e,s,gg)
_(hG,oH)
_(cF,hG)
_(oB,cF)
}
else if(_oz(z,11,e,s,gg)){oB.wxVkey=3
var cI=_n('view')
_rz(z,cI,'class',12,e,s,gg)
var oJ=_n('text')
_rz(z,oJ,'class',13,e,s,gg)
var lK=_oz(z,14,e,s,gg)
_(oJ,lK)
_(cI,oJ)
_(oB,cI)
}
else if(_oz(z,15,e,s,gg)){oB.wxVkey=4
var aL=_n('view')
_rz(z,aL,'class',16,e,s,gg)
var tM=_n('text')
_rz(z,tM,'class',17,e,s,gg)
var eN=_oz(z,18,e,s,gg)
_(tM,eN)
_(aL,tM)
_(oB,aL)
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
var z=gz$gwx19_4()
var lOD=_v()
_(r,lOD)
if(_oz(z,19,e,s,gg)){lOD.wxVkey=1
var aPD=_n('view')
_rz(z,aPD,'class',20,e,s,gg)
var tQD=_n('view')
_rz(z,tQD,'class',21,e,s,gg)
var eRD=_n('text')
_rz(z,eRD,'class',22,e,s,gg)
var bSD=_oz(z,23,e,s,gg)
_(eRD,bSD)
_(tQD,eRD)
var oTD=_n('text')
_rz(z,oTD,'class',24,e,s,gg)
var xUD=_oz(z,25,e,s,gg)
_(oTD,xUD)
_(tQD,oTD)
_(aPD,tQD)
var oVD=_n('view')
_rz(z,oVD,'class',26,e,s,gg)
var fWD=_n('text')
_rz(z,fWD,'class',27,e,s,gg)
var cXD=_oz(z,28,e,s,gg)
_(fWD,cXD)
_(oVD,fWD)
var hYD=_n('text')
_rz(z,hYD,'class',29,e,s,gg)
var oZD=_oz(z,30,e,s,gg)
_(hYD,oZD)
_(oVD,hYD)
_(aPD,oVD)
var c1D=_n('view')
_rz(z,c1D,'class',31,e,s,gg)
_(aPD,c1D)
var o2D=_n('view')
_rz(z,o2D,'class',32,e,s,gg)
var l3D=_v()
_(o2D,l3D)
if(_oz(z,33,e,s,gg)){l3D.wxVkey=1
var a4D=_n('view')
_rz(z,a4D,'class',34,e,s,gg)
var t5D=_mz(z,'image',['class',35,'src',1],[],e,s,gg)
_(a4D,t5D)
_(l3D,a4D)
}
var e6D=_v()
_(o2D,e6D)
var b7D=_oz(z,38,e,s,gg)
var o8D=_gd(x[3],b7D,e_,d_)
if(o8D){
var x9D=_1z(z,37,e,s,gg) || {}
var cur_globalf=gg.f
e6D.wxXCkey=3
o8D(x9D,x9D,e6D,gg)
gg.f=cur_globalf
}
else _w(b7D,x[3],1,1762)
l3D.wxXCkey=1
_(aPD,o2D)
_(lOD,aPD)
}
lOD.wxXCkey=1
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx19_5()
var fAE=_v()
_(r,fAE)
if(_oz(z,0,e,s,gg)){fAE.wxVkey=1
var cBE=_n('detail')
_rz(z,cBE,'compid',1,e,s,gg)
_(fAE,cBE)
}
fAE.wxXCkey=1
fAE.wxXCkey=3
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
d_[x[5]]["renderClosurePurchaseCount"]=function(e,s,r,gg){
var z=gz$gwx19_6()
var b=x[5]+':renderClosurePurchaseCount'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mall_fusion/product_detail/sku_selector.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',35,e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',36,e,s,gg)
var oD=_n('text')
_rz(z,oD,'class',37,e,s,gg)
var fE=_oz(z,38,e,s,gg)
_(oD,fE)
_(xC,oD)
var cF=_n('text')
_rz(z,cF,'class',39,e,s,gg)
var hG=_oz(z,40,e,s,gg)
_(cF,hG)
_(xC,cF)
_(oB,xC)
var oH=_n('view')
_rz(z,oH,'class',41,e,s,gg)
var cI=_mz(z,'view',['bindtap',42,'class',1],[],e,s,gg)
var oJ=_mz(z,'image',['class',44,'src',1],[],e,s,gg)
_(cI,oJ)
_(oH,cI)
var lK=_n('text')
_rz(z,lK,'class',46,e,s,gg)
var aL=_oz(z,47,e,s,gg)
_(lK,aL)
_(oH,lK)
var tM=_mz(z,'view',['bindtap',48,'class',1],[],e,s,gg)
var eN=_mz(z,'image',['class',50,'src',1],[],e,s,gg)
_(tM,eN)
_(oH,tM)
_(oB,oH)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[5]]["renderClosureHeader"]=function(e,s,r,gg){
var z=gz$gwx19_6()
var b=x[5]+':renderClosureHeader'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mall_fusion/product_detail/sku_selector.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',53,e,s,gg)
var xC=_mz(z,'image',['class',54,'mode',1,'src',2],[],e,s,gg)
_(oB,xC)
var oD=_n('view')
_rz(z,oD,'class',57,e,s,gg)
var cF=_n('text')
_rz(z,cF,'class',58,e,s,gg)
var hG=_oz(z,59,e,s,gg)
_(cF,hG)
_(oD,cF)
var fE=_v()
_(oD,fE)
if(_oz(z,60,e,s,gg)){fE.wxVkey=1
var oH=_n('text')
_rz(z,oH,'class',61,e,s,gg)
var cI=_oz(z,62,e,s,gg)
_(oH,cI)
_(fE,oH)
}
var oJ=_n('view')
_rz(z,oJ,'class',63,e,s,gg)
var aL=_n('text')
_rz(z,aL,'class',64,e,s,gg)
var tM=_oz(z,65,e,s,gg)
_(aL,tM)
_(oJ,aL)
var eN=_n('text')
_rz(z,eN,'class',66,e,s,gg)
var bO=_oz(z,67,e,s,gg)
_(eN,bO)
_(oJ,eN)
var lK=_v()
_(oJ,lK)
if(_oz(z,68,e,s,gg)){lK.wxVkey=1
var oP=_n('text')
_rz(z,oP,'class',69,e,s,gg)
var xQ=_oz(z,70,e,s,gg)
_(oP,xQ)
_(lK,oP)
}
lK.wxXCkey=1
_(oD,oJ)
fE.wxXCkey=1
_(oB,oD)
var oR=_mz(z,'view',['bindtap',71,'class',1],[],e,s,gg)
var fS=_mz(z,'image',['class',73,'src',1],[],e,s,gg)
_(oR,fS)
_(oB,oR)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m5=function(e,s,r,gg){
var z=gz$gwx19_6()
var oDE=_v()
_(r,oDE)
if(_oz(z,0,e,s,gg)){oDE.wxVkey=1
var cEE=_n('view')
_rz(z,cEE,'class',1,e,s,gg)
var oFE=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
_(cEE,oFE)
var lGE=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var aHE=_v()
_(lGE,aHE)
var tIE=_oz(z,7,e,s,gg)
var eJE=_gd(x[5],tIE,e_,d_)
if(eJE){
var bKE=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
aHE.wxXCkey=3
eJE(bKE,bKE,aHE,gg)
gg.f=cur_globalf
}
else _w(tIE,x[5],1,248)
var oLE=_mz(z,'scroll-view',['class',8,'scrollY',1],[],e,s,gg)
var xME=_v()
_(oLE,xME)
var oNE=function(cPE,fOE,hQE,gg){
var cSE=_n('view')
_rz(z,cSE,'class',14,cPE,fOE,gg)
var oTE=_n('text')
_rz(z,oTE,'class',15,cPE,fOE,gg)
var lUE=_oz(z,16,cPE,fOE,gg)
_(oTE,lUE)
_(cSE,oTE)
var aVE=_n('view')
_rz(z,aVE,'class',17,cPE,fOE,gg)
var tWE=_v()
_(aVE,tWE)
var eXE=function(oZE,bYE,x1E,gg){
var f3E=_mz(z,'view',['bindtap',22,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3],[],oZE,bYE,gg)
var c4E=_n('text')
_rz(z,c4E,'class',26,oZE,bYE,gg)
var h5E=_oz(z,27,oZE,bYE,gg)
_(c4E,h5E)
_(f3E,c4E)
_(x1E,f3E)
return x1E
}
tWE.wxXCkey=2
_2z(z,20,eXE,cPE,fOE,gg,tWE,'tree','__index1','valId')
_(cSE,aVE)
_(hQE,cSE)
return hQE
}
xME.wxXCkey=2
_2z(z,12,oNE,e,s,gg,xME,'skuTree','__index2','keyId')
var o6E=_v()
_(oLE,o6E)
var c7E=_oz(z,29,e,s,gg)
var o8E=_gd(x[5],c7E,e_,d_)
if(o8E){
var l9E=_1z(z,28,e,s,gg) || {}
var cur_globalf=gg.f
o6E.wxXCkey=3
o8E(l9E,l9E,o6E,gg)
gg.f=cur_globalf
}
else _w(c7E,x[5],1,981)
_(lGE,oLE)
var a0E=_mz(z,'view',['bindtap',30,'class',1],[],e,s,gg)
var tAF=_n('text')
_rz(z,tAF,'class',32,e,s,gg)
var eBF=_oz(z,33,e,s,gg)
_(tAF,eBF)
_(a0E,tAF)
_(lGE,a0E)
_(cEE,lGE)
_(oDE,cEE)
}
oDE.wxXCkey=1
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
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
setCssToHead(["[is\x3d\x22components/icon/icon_image\x22]{-ms-flex-align:center;-ms-flex-pack:center;align-items:center;display:-ms-inline-flexbox;display:inline-flex;justify-content:center}\n",])();setCssToHead([],undefined,{path:"./pages/mall_fusion/product_detail/app.wxss"})(); 
     		__wxAppCode__['pages/mall_fusion/product_detail/_detail/detail.wxss'] = setCssToHead(["@-webkit-keyframes bgOpacityAnim{0%{opacity:0}\nto{opacity:.5}\n}@keyframes bgOpacityAnim{0%{opacity:0}\nto{opacity:.5}\n}.",[1],"p-mall-fusion-product-detail{-ms-flex-pack:center;display:-ms-flexbox;display:flex;-ms-flex:1;flex:1;-ms-flex-direction:column;flex-direction:column;height:100%;justify-content:center;position:relative}\n.",[1],"p-mall-fusion-product-detail-scroll{background-color:#fefffa;-ms-flex:1;flex:1;overflow:hidden}\n.",[1],"p-mall-fusion-product-detail-scroll-placeholder{height:",[0,140],";width:100%}\n.",[1],"p-mall-fusion-product-detail-scroll-placeholder-ipx{height:",[0,208],"}\n.",[1],"p-mall-fusion-product-detail-swiper{position:relative;width:100%}\n.",[1],"p-mall-detail-dot-view{background-color:rgba(0,0,0,.3);bottom:",[0,20],";height:",[0,4],";position:absolute;right:",[0,40],";width:",[0,120],";z-index:10}\n.",[1],"p-mall-detail-dot{background-color:#111;height:",[0,4],"}\n.",[1],"p-mall-fusion-product-detail-swiper-img{width:100%}\n.",[1],"p-flex-between{-ms-flex-pack:justify;-ms-flex-align:center;align-items:center;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;justify-content:space-between}\n.",[1],"p-line-right{-ms-flex-align:start;align-items:flex-start;-ms-flex:1;flex:1;width:100%}\n.",[1],"p-mall-fusion-product-detail-name-item{background-color:#fefffa;-webkit-box-sizing:border-box;box-sizing:border-box;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;padding-bottom:",[0,44],"}\n.",[1],"icon-line-right-arrow{display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;margin-right:",[0,40],";margin-top:",[0,8],"}\n.",[1],"icon-line-right-arrow,.",[1],"icon-line-right-arrow-ticket{height:",[0,32],";width:",[0,32],"}\n.",[1],"mall-fusion-fill-view{display:-ms-flexbox;display:flex;-ms-flex:1;flex:1;-ms-flex-direction:row;flex-direction:row}\n.",[1],"p-mall-fusion-product-detail-name-item-price-content,.",[1],"p-mall-fusion-product-detail-name-item-price-wrap{-ms-flex-align:center;align-items:center;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row}\n.",[1],"p-mall-fusion-product-detail-name-item-price-content{-ms-flex-pack:justify;justify-content:space-between;margin-top:",[0,48],"}\n.",[1],"p-mall-fusion-product-detail-name-item-price-wrap{margin-left:",[0,40],"}\n.",[1],"p-mall-fusion-product-detail-name-item-price,.",[1],"p-mall-fusion-product-detail-name-item-price-unit{color:#000;font-family:Neutra Text;font-size:",[0,36],";font-weight:400}\n.",[1],"p-mall-fusion-product-detail-name-item-price{font-size:",[0,48],"}\n.",[1],"p-mall-fusion-product-detail-name-item-purchase-count{color:#666;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;margin-right:",[0,32],"}\n.",[1],"p-mall-fusion-product-detail-name-item-price-delete{color:#999;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;margin-left:",[0,14],";-webkit-text-decoration-line:line-through;text-decoration-line:line-through}\n.",[1],"p-mall-fusion-product-detail-name-item-name{color:#000;font-family:PingFangSC-Medium;font-size:",[0,40],";font-weight:500;margin-left:",[0,40],";margin-right:",[0,16],";margin-top:",[0,12],"}\n.",[1],"p-mall-fusion-product-detail-name-item-desc{color:#000;font-family:PingFangSC-Regular;font-size:",[0,28],";font-weight:400;margin-left:",[0,40],";margin-top:",[0,16],"}\n.",[1],"p-mall-fusion-product-detail-item-info{background-color:#fefffa;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;padding-bottom:",[0,20],";padding-top:",[0,20],"}\n.",[1],"p-mall-fusion-product-detail-item-info-item{-ms-flex-align:center;align-items:center;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;height:",[0,88],";line-height:",[0,88],";margin-left:",[0,40],";position:relative}\n.",[1],"p-mall-fusion-product-detail-item-info-item-delivery{display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;margin-left:",[0,40],";padding:",[0,24]," 0}\n.",[1],"p-margin-lr{margin-right:",[0,16],"}\n.",[1],"p-text-a{color:#999;font-size:",[0,28],";line-height:",[0,48],"}\n.",[1],"p-delivery-line,.",[1],"p-delivery-line-a{display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row}\n.",[1],"p-delivery-line-a{width:",[0,116],"}\n.",[1],"text-warning{color:#e25e5c}\n.",[1],"p-mall-fusion-product-detail-item-info-item-seckill{color:#999;font-size:",[0,26],";font-weight:400;width:",[0,116],"}\n.",[1],"p-mall-fusion-product-detail-item-info-seckill,.",[1],"p-mall-fusion-product-detail-item-info-seckill-tag-box{-ms-flex-align:center;align-items:center;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row}\n.",[1],"p-mall-fusion-product-detail-item-info-seckill{-ms-flex:1;flex:1;position:relative}\n.",[1],"p-mall-fusion-product-detail-item-info-seckill-tag-box{background-color:rgba(226,94,92,.12);border-radius:",[0,4],";height:",[0,36],";margin-right:",[0,24],";min-width:",[0,40],";padding-left:",[0,8],";padding-right:",[0,8],"}\n.",[1],"p-mall-fusion-product-detail-item-info-seckill-tag-image{height:",[0,24],";margin-right:",[0,6],";width:",[0,24],"}\n.",[1],"p-mall-fusion-product-detail-item-info-seckill-tag-text{color:#e25e5c;font-size:",[0,20],";font-weight:400;line-height:",[0,36],"}\n.",[1],"p-mall-fusion-product-detail-item-info-item-seckill-name{color:#999;font-size:",[0,26],";font-weight:400;line-height:",[0,36],"}\n.",[1],"p-mall-fusion-product-detail-item-info-item-seckill-arrow{height:",[0,30],";position:absolute;right:",[0,32],";top:",[0,8],";width:",[0,30],"}\n.",[1],"p-mall-fusion-product-detail-item-info-item-brand,.",[1],"p-mall-fusion-product-detail-item-info-item-brand-name{color:#666;font-family:PingFangSC-Regular;font-size:",[0,28],";font-weight:400}\n.",[1],"p-mall-fusion-product-detail-item-info-item-brand-name{color:#000;-ms-flex:1;flex:1}\n.",[1],"p-mall-fusion-product-detail-item-info-delivery{color:#666;font-family:PingFangSC-Regular;font-size:",[0,28],";font-weight:400;line-height:",[0,48],";width:",[0,116],"}\n.",[1],"p-mall-fusion-product-detail-item-info-body{-ms-flex:1;flex:1}\n.",[1],"p-mall-fusion-product-detail-item-info-delivery-city{color:#000;font-family:PingFangSC-Regular;font-size:",[0,28],";font-weight:400;line-height:",[0,48],";max-width:",[0,400],"}\n.",[1],"p-mall-fusion-product-detail-item-info-delivery-divider{background:#e7e7e7;height:",[0,24],";margin-left:",[0,24],";margin-right:",[0,24],";width:",[0,2],"}\n.",[1],"p-mall-fusion-product-detail-item-info-delivery-fee{color:#343434;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400}\n.",[1],"p-mall-fusion-product-detail-item-info-delivery-day{color:#999;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;line-height:",[0,32],";margin-top:",[0,16],"}\n.",[1],"p-mall-fusion-product-detail-desc-wrap{-ms-flex-align:center;align-items:center;background-color:#fefffa;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;height:auto;margin-top:",[0,16],"}\n.",[1],"p-mall-fusion-product-detail-desc-title{color:#000;font-size:",[0,36],";font-weight:500;margin-bottom:",[0,28],";margin-top:",[0,70],";padding-left:",[0,80],";text-align:left;width:100%}\n.",[1],"p-mall-fusion-product-detail-desc-img{width:100%}\n.",[1],"p-mall-fusion-product-detail-bottom-wrap{border-top:",[0,1]," solid #00000010;bottom:0;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;left:0;position:absolute;right:0}\n.",[1],"p-mall-fusion-product-detail-bottom,.",[1],"p-mall-fusion-product-detail-iphonex-bottom{background-color:#fefffa;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row}\n.",[1],"p-mall-fusion-product-detail-bottom{-ms-flex-align:center;-ms-flex-pack:justify;align-items:center;height:",[0,112],";justify-content:space-between}\n.",[1],"p-mall-fusion-product-detail-iphonex-bottom{height:",[0,68],";width:100%}\n.",[1],"p-mall-fusion-product-detail-bottom-item,.",[1],"p-mall-fusion-product-detail-bottom-item-left{-ms-flex-align:center;align-items:center;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row}\n.",[1],"p-mall-fusion-product-detail-bottom-item{-ms-flex-direction:column;flex-direction:column;margin-left:",[0,48],";position:relative}\n.",[1],"p-mall-fusion-product-detail-bottom-item-contact-btn{bottom:0;left:0;opacity:0;position:absolute;right:0;top:0}\n.",[1],"p-mall-fusion-product-detail-bottom-item-img{height:",[0,48],";width:",[0,48],"}\n.",[1],"p-mall-fusion-product-detail-bottom-item-label{color:#5d5d5d;font-family:PingFangSC-Regular;font-size:",[0,22],";font-weight:400;margin-top:",[0,2],"}\n.",[1],"p-mall-fusion-product-detail-bottom-item-label-bag{-ms-flex-pack:center;-ms-flex-align:center;align-items:center;background-color:#cb9964;border-radius:",[0,14],";display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;height:",[0,28],";justify-content:center;position:absolute;right:",[0,-6],";top:",[0,-8],";width:",[0,28],";z-index:10}\n.",[1],"p-mall-fusion-product-detail-bottom-item-label-txt{color:#fefffa;font-family:Neutra Text;font-size:",[0,20],";padding-top:",[0,4],"}\n.",[1],"p-mall-fusion-product-detail-bottom-item-right{-ms-flex-item-align:stretch;-ms-flex-align:center;align-items:center;align-self:stretch;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row}\n.",[1],"p-mall-fusion-product-detail-bottom-item-right-no-delivery,.",[1],"p-mall-fusion-product-detail-bottom-item-right-no-stock{-ms-flex-pack:center;border-radius:",[0,4],";display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;justify-content:center}\n.",[1],"p-mall-fusion-product-detail-bottom-item-right-no-stock{-ms-flex-align:center;align-items:center;background-color:#d7a871;height:",[0,80],";margin-right:",[0,24],";opacity:.5;width:",[0,400],"}\n.",[1],"p-mall-fusion-product-detail-bottom-item-right-no-delivery{background-color:#edd3b8;line-height:",[0,80],";margin-right:",[0,32],";text-align:center;width:",[0,480],"}\n.",[1],"p-mall-fusion-product-detail-bottom-item-right-no-stock-label{color:#fefffa;font-family:PingFangSC-Regular;font-size:",[0,28],";font-weight:400;line-height:",[0,80],";margin:auto}\n.",[1],"p-mall-fusion-product-detail-bottom-item-right-item1{-ms-flex-align:center;-ms-flex-pack:center;align-items:center;border:",[0,2]," solid #000;border-radius:",[0,4],";-webkit-box-sizing:border-box;box-sizing:border-box;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;height:",[0,80],";justify-content:center;width:",[0,232],"}\n.",[1],"p-mall-fusion-product-detail-bottom-item-right-item1-label{color:#000;font-size:",[0,28],";font-weight:400}\n.",[1],"p-mall-fusion-product-detail-bottom-item-right-item2{-ms-flex-align:center;-ms-flex-pack:center;align-items:center;background-color:#000;border-radius:",[0,4],";-webkit-box-sizing:border-box;box-sizing:border-box;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;height:",[0,80],";justify-content:center;margin-left:",[0,16],";margin-right:",[0,24],";width:",[0,232],"}\n.",[1],"p-mall-fusion-product-detail-bottom-item-right-item2-label{color:#fefffa;font-size:",[0,28],";font-weight:400}\n.",[1],"p-mall-fusion-product-detail-bottom-item-right-item3{-ms-flex-align:center;-ms-flex-pack:center;align-items:center;background-color:#d7a871;border-radius:",[0,4],";display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;height:",[0,80],";justify-content:center;margin-left:",[0,16],";margin-right:",[0,24],";width:",[0,480],"}\n.",[1],"p-mall-fusion-product-detail-bag-bg,.",[1],"p-mall-fusion-product-detail-bg{background-color:#000;bottom:0;left:0;opacity:.6;position:absolute;right:0;top:0}\n.",[1],"p-mall-fusion-product-detail-bg{-webkit-animation:bgOpacityAnim .2s ease forwards;animation:bgOpacityAnim .2s ease forwards}\n.",[1],"text-overflow-ellipsis{overflow:hidden;-o-text-overflow:ellipsis;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"seckill-count-dwon-box{-ms-flex-align:center;-ms-flex-pack:justify;align-items:center;background:-o-linear-gradient(321deg,#ebaf6c 0,#f4c389 100%);background:linear-gradient(129deg,#ebaf6c,#f4c389);-webkit-box-sizing:border-box;box-sizing:border-box;height:",[0,124],";justify-content:space-between;padding-left:",[0,32],";padding-right:",[0,32],";width:100%}\n.",[1],"seckill-count-dwon-box,.",[1],"seckill-price-box,.",[1],"seckill-price-info-box{display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row}\n.",[1],"seckill-price-info-box{-ms-flex-align:center;-ms-flex-pack:center;align-items:center;justify-content:center}\n.",[1],"seckill-price-box{-ms-flex-align:end;align-items:flex-end}\n.",[1],"seckill-price{color:#fff;font-size:",[0,52],";font-weight:600;line-height:",[0,52],"}\n.",[1],"seckill-origin-price{color:#fff;font-size:",[0,26],";font-weight:400;line-height:",[0,40],";margin-left:",[0,12],";text-decoration:line-through}\n.",[1],"seckill-tag-price{-ms-flex-align:center;-ms-flex-pack:center;align-items:center;background-color:#dba871;border-radius:",[0,4],";display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;height:",[0,36],";justify-content:center;margin-left:",[0,32],";min-width:",[0,46],";padding-left:",[0,8],";padding-right:",[0,8],"}\n.",[1],"seckill-tag-text{color:#fff;font-size:",[0,20],";font-weight:400}\n.",[1],"seckill-count-time{-ms-flex-pack:distribute;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;justify-content:space-around}\n.",[1],"seckill-count-tip{color:#fff;font-size:",[0,26],";font-weight:400;line-height:",[0,36],"}\n.",[1],"seckill-shop-info{-ms-flex-pack:distribute;background-color:#fefffa;-webkit-box-sizing:border-box;box-sizing:border-box;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;height:",[0,152],";justify-content:space-around;padding:",[0,24]," ",[0,32],";width:100%}\n.",[1],"seckill-shop-name{color:#343434;font-size:",[0,36],";font-weight:500;line-height:",[0,48],"}\n.",[1],"seckill-shop-useing{color:#999;font-size:",[0,24],";font-weight:400;line-height:",[0,32],"}\n.",[1],"p-mall-fusion-product-detail-activity-wrap{-ms-flex-align:center;align-items:center;background-color:#fefffa;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;padding:",[0,36]," ",[0,40],"}\n.",[1],"p-mall-detail-line{background-color:rgba(0,0,0,.1);height:",[0,1],";margin-left:",[0,40],";width:",[0,710],"}\n.",[1],"mall-fusion-productactivity-tag-margin-right{margin-right:",[0,10],"}\n.",[1],"mall-fusion-productactivity-right-container{display:-ms-flexbox;display:flex;-ms-flex:1;flex:1;-ms-flex-direction:column;flex-direction:column}\n.",[1],"mall-fusion-productactivity-coupon-item,.",[1],"mall-fusion-productactivity-right-item{-ms-flex-align:center;-ms-flex-pack:start;align-items:center;display:-ms-flexbox;display:flex;-ms-flex:1;flex:1;-ms-flex-direction:row;flex-direction:row;justify-content:flex-start}\n.",[1],"mall-fusion-productactivity-coupon-item{-ms-flex-wrap:wrap;flex-wrap:wrap}\n.",[1],"mall-fusion-productactivity-right-item-bottom{margin-top:",[0,30],"}\n.",[1],"mall-fusion-productactivity-ticket{-ms-flex-pack:center;-ms-flex-align:center;align-items:center;border:",[0,2]," solid #cfa86c50;border-radius:",[0,2],";-webkit-box-sizing:border-box;box-sizing:border-box;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;height:",[0,36],";justify-content:center;margin-bottom:",[0,5],";margin-left:",[0,6],";margin-top:",[0,5],";padding-left:",[0,10],";padding-right:",[0,10],"}\n.",[1],"mall-fusion-productactivity-ticket-title{color:#cb9964;font-size:",[0,24],"}\n.",[1],"mall-fusion-productactivity-discount{color:#666;font-size:",[0,28],";width:",[0,116],"}\n.",[1],"mall-fusion-productactivity-tag{-ms-flex-align:center;-ms-flex-pack:center;align-items:center;background-color:#cb9964;border-radius:",[0,2],";display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;height:",[0,36],";justify-content:center;padding-left:",[0,10],";padding-right:",[0,10],"}\n.",[1],"mall-fusion-productactivity-tag-t{color:#fefffa;font-size:",[0,24],"}\n.",[1],"mall-fusion-productactivity-info{-webkit-line-clamp:1;-webkit-box-orient:vertical;color:#343434;display:-webkit-box;font-size:",[0,26],";overflow:hidden}\n.",[1],"mall-fusion-productactivity-info-wrap{display:-ms-flexbox;display:flex;-ms-flex:1;flex:1;-ms-flex-direction:row;flex-direction:row;margin-left:",[0,16],"}\n.",[1],"p-item-info-delivery-t{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column}\n",],undefined,{path:"./pages/mall_fusion/product_detail/_detail/detail.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_detail/_detail/detail.wxml'] = [ $gwx19, './pages/mall_fusion/product_detail/_detail/detail.wxml' ];
		else __wxAppCode__['pages/mall_fusion/product_detail/_detail/detail.wxml'] = $gwx19( './pages/mall_fusion/product_detail/_detail/detail.wxml' );
				__wxAppCode__['pages/mall_fusion/product_detail/_detail/discountAlert/index.wxss'] = setCssToHead([".",[1],"discount-alert-bg,.",[1],"discount-alert-container{bottom:0;left:0;position:absolute;right:0;top:0}\n.",[1],"discount-alert-bg{background-color:rgba(0,0,0,.5);z-index:449}\n.",[1],"discount-alert-content{-ms-flex-pack:start;-ms-flex-align:start;align-items:flex-start;background-color:#f6f6f6;border-top-left-radius:",[0,20],";border-top-right-radius:",[0,20],";display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;height:70%;justify-content:flex-start;left:0;position:absolute;right:0;top:100%;-webkit-transition:top .2s ease-in-out;-o-transition:top .2s ease-in-out;transition:top .2s ease-in-out;width:100%;z-index:450}\n.",[1],"discount-alert-content-show{top:30%}\n.",[1],"discount-alert-scroll,.",[1],"discount-scroll-content{display:-ms-flexbox;display:flex;-ms-flex:1;flex:1;width:100%}\n.",[1],"discount-alert-scroll{-ms-flex-direction:row;flex-direction:row;height:100%}\n.",[1],"discount-scroll-content{-ms-flex-pack:start;-ms-flex-align:start;align-items:flex-start;-ms-flex-direction:column;flex-direction:column;justify-content:flex-start}\n.",[1],"discount-alert-header{-ms-flex-align:center;-ms-flex-pack:center;-ms-flex-negative:0;align-items:center;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;flex-shrink:0;height:",[0,112],";justify-content:center;line-height:",[0,112],";width:100%}\n.",[1],"discount-alert-header-title{color:#343434;font-size:",[0,32],";font-weight:500}\n.",[1],"discount-alert-close-btn{-ms-flex-pack:center;-ms-flex-align:center;align-items:center;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;height:",[0,112],";justify-content:center;position:absolute;right:0;top:0;width:",[0,112],";z-index:10}\n.",[1],"discount-alert-close-btn-img{height:",[0,48],";width:",[0,48],"}\n.",[1],"discount-alert-subtitle{color:#999;font-size:",[0,26],";padding-left:",[0,32],"}\n.",[1],"discount-alert-subview{-ms-flex-pack:start;-ms-flex-align:center;align-items:center;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;justify-content:flex-start;margin-left:",[0,32],";margin-right:",[0,32],";margin-top:",[0,28],"}\n.",[1],"discount-alert-full-text{color:#343434;font-size:",[0,26],";margin-left:",[0,16],"}\n.",[1],"discount-alert-bottom{height:",[0,200],";width:100%}\n",],undefined,{path:"./pages/mall_fusion/product_detail/_detail/discountAlert/index.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_detail/_detail/discountAlert/index.wxml'] = [ $gwx19, './pages/mall_fusion/product_detail/_detail/discountAlert/index.wxml' ];
		else __wxAppCode__['pages/mall_fusion/product_detail/_detail/discountAlert/index.wxml'] = $gwx19( './pages/mall_fusion/product_detail/_detail/discountAlert/index.wxml' );
				__wxAppCode__['pages/mall_fusion/product_detail/_detail/discountTag/index.wxss'] = setCssToHead([".",[1],"discount-tag-container{background-color:#d7a871;border-radius:",[0,4],";display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;padding:",[0,2]," ",[0,8],"}\n.",[1],"discount-tag-title{color:#fefffa;display:block;font-size:",[0,20],"}\n",],undefined,{path:"./pages/mall_fusion/product_detail/_detail/discountTag/index.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_detail/_detail/discountTag/index.wxml'] = [ $gwx19, './pages/mall_fusion/product_detail/_detail/discountTag/index.wxml' ];
		else __wxAppCode__['pages/mall_fusion/product_detail/_detail/discountTag/index.wxml'] = $gwx19( './pages/mall_fusion/product_detail/_detail/discountTag/index.wxml' );
				__wxAppCode__['pages/mall_fusion/product_detail/_detail/discountTicket/index.wxss'] = setCssToHead([".",[1],"discount-ticket-container,.",[1],"discount-ticket-content-left{-ms-flex-align:center;align-items:center;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;margin-left:",[0,24],"}\n.",[1],"discount-ticket-container{-ms-flex-pack:start;background-image:url(http://static.heytea.com/taro_trial/v1/img/coupon/coupon_bg.png);background-position:50%;background-repeat:no-repeat;background-size:cover;height:",[0,192],";justify-content:flex-start;margin-top:",[0,20],";position:relative;width:",[0,702],"}\n.",[1],"discount-ticket-content-left{-ms-flex-pack:center;justify-content:center;width:",[0,172],"}\n.",[1],"discount-ticket-price-title{color:#343434;font-family:Neutra Text;font-size:",[0,64],";font-weight:500}\n.",[1],"discount-ticket-left-img3{height:",[0,212],";left:",[0,-6],";position:relative;top:",[0,8],";width:",[0,26],";z-index:1}\n.",[1],"discount-ticket-margin-left{margin-left:",[0,52],";margin-right:",[0,6],"}\n.",[1],"discount-ticket-unit{color:#343434;font-size:",[0,44],";font-weight:500;padding-left:",[0,4],";padding-right:",[0,4],"}\n.",[1],"discount-ticket-middle-view{-ms-flex-pack:center;-ms-flex-align:start;align-items:flex-start;display:-ms-flexbox;display:flex;-ms-flex:1;flex:1;-ms-flex-direction:column;flex-direction:column;justify-content:center;margin-bottom:",[0,8],"}\n.",[1],"discount-ticket-middle-title{color:#343434;font-size:",[0,26],";font-weight:500}\n.",[1],"discount-ticket-middle-sub{color:#343434;font-size:",[0,24],";margin-top:",[0,4],"}\n.",[1],"discount-ticket-seperater-line{height:",[0,162],";width:",[0,2],"}\n.",[1],"discount-ticket-right-btn,.",[1],"discount-ticket-right-btn-canuse,.",[1],"discount-ticket-right-view{-ms-flex-pack:center;-ms-flex-align:center;align-items:center;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;height:",[0,176],";justify-content:center;width:",[0,208],"}\n.",[1],"discount-ticket-right-btn,.",[1],"discount-ticket-right-btn-canuse{height:",[0,52],";width:",[0,140],";z-index:2}\n.",[1],"discount-ticket-right-btn{background-color:#dda25e;border-radius:",[0,28],"}\n.",[1],"discount-ticket-right-btn-canuse{border:",[0,2]," solid #dba871;border-radius:",[0,52],";font-family:Neutra Text;font-size:",[0,44],"}\n.",[1],"discount-ticket-right-btn-getted{border:",[0,2]," solid #dba871}\n.",[1],"discount-ticket-right-btn-invalid{background-color:#999}\n.",[1],"discount-ticket-right-btn-title{color:#fefffa;font-size:",[0,24],";font-weight:500}\n.",[1],"discount-ticket-right-btn-title-canuse{color:#dba871}\n.",[1],"discount-ticket-right-view-img{height:",[0,108],";position:absolute;right:0;top:",[0,-32],";width:",[0,108],";z-index:1}\n.",[1],"discount-ticket-right-view-img-t{height:100%;width:100%}\n",],undefined,{path:"./pages/mall_fusion/product_detail/_detail/discountTicket/index.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_detail/_detail/discountTicket/index.wxml'] = [ $gwx19, './pages/mall_fusion/product_detail/_detail/discountTicket/index.wxml' ];
		else __wxAppCode__['pages/mall_fusion/product_detail/_detail/discountTicket/index.wxml'] = $gwx19( './pages/mall_fusion/product_detail/_detail/discountTicket/index.wxml' );
				__wxAppCode__['pages/mall_fusion/product_detail/index.wxss'] = setCssToHead([],undefined,{path:"./pages/mall_fusion/product_detail/index.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_detail/index.wxml'] = [ $gwx19, './pages/mall_fusion/product_detail/index.wxml' ];
		else __wxAppCode__['pages/mall_fusion/product_detail/index.wxml'] = $gwx19( './pages/mall_fusion/product_detail/index.wxml' );
				__wxAppCode__['pages/mall_fusion/product_detail/sku_selector.wxss'] = setCssToHead(["@-webkit-keyframes bgOpacityAnim{0%{opacity:0}\nto{opacity:.5}\n}@keyframes bgOpacityAnim{0%{opacity:0}\nto{opacity:.5}\n}@-webkit-keyframes mallScaleUpAnim{0%{-webkit-transform:scale(0);transform:scale(0)}\nto{-webkit-transform:scale(1);transform:scale(1)}\n}@keyframes mallScaleUpAnim{0%{-webkit-transform:scale(0);transform:scale(0)}\nto{-webkit-transform:scale(1);transform:scale(1)}\n}.",[1],"mall-fusion-detail-sku-selector-bg{-ms-flex-pack:end;-ms-flex-align:center;align-items:center;bottom:0;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;justify-content:flex-end;left:0;position:absolute;right:0;top:0}\n.",[1],"mall-fusion-detail-sku-selector-bg1{background-color:rgba(0,0,0,.6);bottom:0;left:0;position:absolute;right:0;top:0}\n.",[1],"mall-fusion-detail-sku-selector{background-color:#fefffa;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;width:",[0,750],";z-index:100}\n.",[1],"flex{display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row}\n.",[1],"mall-fusion-detail-sku-selector-scroll{-ms-flex:1;flex:1;overflow:hidden;width:100%}\n.",[1],"mall-fusion-detail-sku-selector-header{-ms-flex-align:start;align-items:flex-start;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;padding-top:",[0,40],";position:relative}\n.",[1],"mall-fusion-detail-sku-selector-header-close-wrapper{height:",[0,56],";position:absolute;right:",[0,24],";top:",[0,24],";width:",[0,56],"}\n.",[1],"mall-fusion-detail-sku-selector-header-close{height:",[0,56],";width:",[0,56],"}\n.",[1],"mall-fusion-detail-sku-selector-header-img{-ms-flex-align:start;align-items:flex-start;border-radius:",[0,4],";display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;height:",[0,160],";margin-left:",[0,40],";width:",[0,160],"}\n.",[1],"mall-fusion-detail-sku-selector-header-right{display:-ms-flexbox;display:flex;-ms-flex:1;flex:1;-ms-flex-direction:column;flex-direction:column;margin-left:",[0,32],";margin-right:",[0,86],"}\n.",[1],"mall-fusion-detail-sku-selector-header-right-price-wrap{-ms-flex-align:center;align-items:center;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;margin-top:",[0,20],"}\n.",[1],"mall-fusion-detail-sku-selector-header-right-price-unit{color:#000;font-family:Neutra Text;font-size:",[0,22],";font-weight:400}\n.",[1],"mall-fusion-detail-sku-selector-header-right-price{color:#000;font-family:Neutra Text;font-size:",[0,36],";font-weight:500}\n.",[1],"mall-fusion-detail-sku-selector-header-right-price-delete{color:#999;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;margin-left:",[0,14],";-webkit-text-decoration-line:line-through;text-decoration-line:line-through}\n.",[1],"mall-fusion-detail-sku-selector-header-right-name{color:#000;font-family:PingFangSC-Semibold;font-size:",[0,32],";font-weight:500}\n.",[1],"mall-fusion-detail-sku-selector-header-right-desc{color:#666;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;margin-top:",[0,10],"}\n.",[1],"mall-fusion-detail-sku-selector-purchase-count-wrap{-ms-flex-pack:justify;height:",[0,60],";justify-content:space-between;margin:",[0,40],"}\n.",[1],"mall-fusion-detail-sku-selector-purchase-count-wrap,.",[1],"mall-fusion-detail-sku-selector-purchase-counter{-ms-flex-align:center;align-items:center;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row}\n.",[1],"mall-fusion-detail-sku-selector-purchase-counter-title{color:#898989;font-family:PingFangSC-Regular;font-size:",[0,28],";font-weight:400;line-height:",[0,60],"}\n.",[1],"c-title-a{color:#d7a871;font-size:",[0,24],";margin-left:",[0,8],"}\n.",[1],"mall-fusion-detail-sku-selector-purchase-counter-item{height:",[0,48],";width:",[0,48],"}\n.",[1],"mall-fusion-detail-sku-selector-purchase-count-label{color:#111;font-family:Neutra Text;font-size:",[0,34],";font-weight:500;margin-left:",[0,28],";margin-right:",[0,28],";padding-top:",[0,8],"}\n.",[1],"mall-fusion-detail-sku-selector-confirm-btn{-ms-flex-pack:center;-ms-flex-align:center;align-items:center;background-color:#000;border-radius:",[0,4],";display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;height:",[0,104],";justify-content:center;margin-bottom:",[0,80],";margin-left:",[0,40],";margin-right:",[0,40],"}\n.",[1],"mall-fusion-detail-sku-selector-confirm-btn-no-stock{background-color:#999}\n.",[1],"mall-fusion-detail-sku-selector-confirm-btn-label{color:#fefffa;font-family:PingFangSC-Regular;font-size:",[0,32],";font-weight:400}\n.",[1],"mall-fusion-detail-sku-selector-sku-section{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;margin-left:",[0,40],";margin-right:",[0,40],";margin-top:",[0,40],"}\n.",[1],"mall-fusion-detail-sku-selector-sku-section-title{color:#666;font-family:PingFangSC-Regular;font-size:",[0,28],";font-weight:400;margin-bottom:",[0,16],"}\n.",[1],"mall-fusion-detail-sku-selector-sku-section-btn-wrap{display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;-ms-flex-wrap:wrap;flex-wrap:wrap}\n.",[1],"mall-fusion-detail-sku-selector-sku-section-btn{-ms-flex-pack:center;-ms-flex-align:center;align-items:center;background-color:#f5f5f7;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;justify-content:center;margin-bottom:",[0,24],";margin-right:",[0,24],";padding:",[0,14]," ",[0,40],"}\n.",[1],"mall-fusion-detail-sku-selector-sku-section-btn-sel{background-color:#000}\n.",[1],"mall-fusion-detail-sku-selector-sku-section-btn-title{color:#5d5d5d;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400}\n.",[1],"mall-fusion-detail-sku-selector-sku-section-btn-title-sel{color:#fefffa}\n.",[1],"c-hide{display:none}\n",],undefined,{path:"./pages/mall_fusion/product_detail/sku_selector.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_detail/sku_selector.wxml'] = [ $gwx19, './pages/mall_fusion/product_detail/sku_selector.wxml' ];
		else __wxAppCode__['pages/mall_fusion/product_detail/sku_selector.wxml'] = $gwx19( './pages/mall_fusion/product_detail/sku_selector.wxml' );
		 
     ;var __subPageFrameEndTime__ = Date.now() 	 