     var __subPageFrameStartTime__ = __subPageFrameStartTime__ || Date.now();      var __webviewId__ = __webviewId__;      var __wxAppCode__= __wxAppCode__ || {};      var __WXML_GLOBAL__= __WXML_GLOBAL__ || {entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};      var __vd_version_info__=__vd_version_info__||{};      
     /*v0.5vv_20211229_syb_scopedata*/window.__wcc_version__='v0.5vv_20211229_syb_scopedata';window.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx4=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx4:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx4 || [];
function gz$gwx4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_1)return __WXML_GLOBAL__.ops_cached.$gwx4_1
__WXML_GLOBAL__.ops_cached.$gwx4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'option'])
Z([[2,'=='],[[7],[3,'playBgm']],[1,false]])
Z([3,'handlePlayBgm'])
Z([3,'music'])
Z([3,'widthFix'])
Z([3,'https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/tennis/logging/closeback@2x.png'])
Z([[2,'=='],[[7],[3,'playBgm']],[1,true]])
Z([3,'handlePauseBgm'])
Z([3,'music rotate'])
Z(z[4])
Z([3,'https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/tennis/logging/back@3x.png'])
Z([[7],[3,'isRuleModalShow']])
Z([3,'true'])
Z([3,'modal-rule'])
Z([3,'show-rule'])
Z([3,'modal-rulebg'])
Z([3,'https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/tennis/logging/rulebg@2x.png'])
Z([3,'rule-content'])
Z([3,'rule-content-container-text'])
Z([3,'\n                1.	活动期间：2022年4月15日00:00至2022年5月5日23:59。\n            2.	参与方式：本活动仅限FILA会员参与，会员可通过FILA官方小程序、公众号参与活动。\n            3.	玩法：\n            A、玩法一：游戏，在活动页面玩⽹球⼩游戏，每轮游戏时间1分钟，会员通过左右移动球拍接球，每接⼀球计1分，随着时间的递进，接球难度逐渐提升，直⾄会员没接到球或游戏满1分钟时游戏结束。会员在活动期间玩游戏取得的历史最⾼得分，将按1:1换算成钻⽯数计⼊“钻⽯排⾏榜”。活动期间，玩小游戏次数不限，请勿沉迷。\n            B、玩法二：抽奖，在每轮游戏结束后可参与⼀次抽奖，每人每日最多可参与3次抽奖。\n            C、玩法三：助力，活动期间可以分享助力链接邀请好友助力，好友助力成功后发起人可随机获得5-15个钻石，计入钻石排行榜。收到助力链接的会员需要点开分享内容，并点击“帮TA助力”，出现“助力成功！”字样时方可视为助力成功，每给好友助⼒一次，助力者本人可获得20FILA积分，每⼈每天最多给好友助⼒3次，且整个活动期间只能给同⼀位好友助⼒1次。\n            备注：积分指的是FILA会员积分，并非玩法一的游戏得分。\n            4.	钻⽯排⾏榜（排行榜）：排行榜将汇总会员在活动期间通过不同玩法获得的钻石总数并据此排名，钻石数相同的会员，将按照达到该钻石数的时间先后排名，排行榜将于2022年5月6日00:00停止计算。\n            5.	排行榜奖励安排与领取：排⾏榜最终排名前100名可获得奖励。排行榜第1名获得特等奖，第2-10名获得一等奖，第11-50名获得二等奖，第51-100名获得三等奖。\n            特等奖：5000元FILA礼品卡1份\n            一等奖：价值2000元的20寸拉杆箱1个\n            二等奖：价值880元的FILA KIDS品牌书包1个\n            三等奖：价值480元的Wonnie保温杯1个\n            备注：以上价值指的是相应礼品卡的面额或相应产品的吊牌标示价格。\n            奖品查看与领取：获奖会员可于2022年5月20日23:59前于活动页面-“我的奖品”中查看并领取奖品，领取方式：\n            A、领取礼品卡，请正确填写会员手机号以及微信号，然后等待客服联系，并根据客服指导领取奖品；\n            B、领取实物奖品，请于2022年5月20日23:59前正确填写收货信息（收件人姓名、收件人电话、收货人省市区和详细地址），工作人员将于陆续安排发货,部分地区由于疫情可能延迟发货。\n            6.	抽奖奖品安排与领取：\n            参与抽奖玩法的会员将有机会获得FILA满减券（满800减100电子券）或FILA会员积分，活动期间共设FILA满减券（满800减100电子券）10000张，FILA会员20积分20000份、FILA会员50积分8000份、FILA会员100积分4000份、FILA会员200积分2000份，多抽多得。\n            抽奖奖品中奖后将发放至FILA小程序会员中心卡包，会员可至FILA小程序会员个人中心查看或使用；\n            积分使用规则见FILA会员积分使用规则，积分有效期自获得之日起365天，到期未使用即失效；\n            电子券使用规则：\n            A、本券限FILA官方商城小程序使用；\n            B、本券仅限于服鞋类商品结算价抵用，不可叠加使用，不与其他优惠活动同享；\n            C、本券不可转让，不退换，不找零，不可兑换现金，逾期作废不补发；\n            D、用券购买的商品发送退货，退回实付金额；\n            E、优惠金额不开具发票。\n            F、电子券有效期：2022年4月15日-2022年5月31日。\n            7.	FILA责任限制：\n            在法律允许的最大范围内，FILA对以下事项免责：\n            A、活动期间发生任何不可抗力事件使本抽奖活动不能正常进行或需要延期的。\n            B、活动期问若发生黑客攻击、病毒侵袭、网络故障、带宽、网络设备或技术提供商的服务延迟、服务障碍或其他类似事件，致使本次抽奖活动无法正常进行或延期的。\n            C、因活动参与者自身原因，例如未按活动流程操作、遗失兑奖凭证等情形致使抽奖无效、无法核验中奖信息而不能领取奖品的。\n            8.	活动变更、暂停或取消：\n            若出现不可抗力事件或FILA无法控制的事件（例如黑客攻击、病毒侵袭、网络故障、系统故障） 导致抽奖活动无法按原计划进行的，则FILA可通过微信官方公众号通知变更、暂停或取消本次抽奖活动。\n            9.	个人信息收集和使用\n            A、FILA会员参与本活动，主办方将会根据法律法规及个人信息保护政策收集、存储和使用下列与FILA会员有关的个人信息（下称“个人信息”）\n            （1）openID，用于验证会员身份和奖励发放\n            （2）微信昵称及头像信息，用于分享好友ICON显示\n            （3）收件人姓名、电话、地址，用于寄送实物奖品\n            （3）联系方式和微信号，用于发放FILA礼品卡\n            B、主办方会遵循法规对FILA会员的个人信息保密，除以下情况外，不会将FILA会员的个人信息披露或共享给第三方：\n            （1）FILA会员同意或授权披露和/或共享或者FILA会员主动选择披露和/或共享；\n            （2）根据法律和/或政府或司法部门要求，进行共享和/或披露；\n            （3）为了实现本节第1条之目的，以更好的开展本活动，向主办方的关联方共享FILA会员必要的个人信息；\n            （4）当委托合作伙伴与FILA会员提供服务，主办方仅会出于合法、正当、必要的目的共享FILA会员的个人信息；\n            （5）特殊情况下，只有共享FILA会员的个人信息，才能确保参与者顺利参与本活动时，或处理参与者与他们的纠纷或争议时，主办方会在必要限度内披露信息；\n            10.	为确保活动顺利进行，主办方保留如下权利：\n            A、认证任何FILA会员及中奖者资格；\n            B、排除任何活动主办方认为在参与本次活动期间违反法规或本活动规则的FILA会员；\n            C、如果FILA会员违反法律法规或本活动规则，该FILA会员应自行承担由此导致的一切不利后果，包括但不限于，如因此给主办方造成不良影响，该FILA会员应负责消除影响、赔偿主办方因此遭受的一切损害或损失，包括但不限于财产损失、名誉损害及调查费、律师费、公证费、诉讼费、翻译费、交通费等因维权而产生的合理支出或费用。\n            D、如果发现FILA会员使用任何不正当手段参加本活动，包括但不限于以下情况，主办方有权在不事先通知的前提下取消其参加活动的资格和获奖资格：\n            （1）有违本活动目的和宗旨；\n            （2）不遵守本活动规则；\n            （3）影响活动正常有序进行；\n            （4）损害主办方或其相关实体的合法权益和声誉；\n            （5）在活动参与过程中提供非真实的数据或信息；\n            （6）以不正当、不公平或作弊等带有欺骗性质的手段参与活动；\n            （7）在参与活动过程中利用多个不同账户在本活动期间进行多次或多账户的提交行为或者其他虚假行为，或者在参与活动过程中进行虚假网络刷次数行为，以虚假方式以求获得更多奖品；\n            （8）主办方有证据认为的其他不正当手段或情形。\n            '])
Z([3,'handleRuleModal'])
Z([3,'btn-3'])
Z([3,' width: 350rpx; background-color:#1D2B74;'])
Z([3,' 我知道了 '])
})(__WXML_GLOBAL__.ops_cached.$gwx4_1);return __WXML_GLOBAL__.ops_cached.$gwx4_1
}
function gz$gwx4_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_2)return __WXML_GLOBAL__.ops_cached.$gwx4_2
__WXML_GLOBAL__.ops_cached.$gwx4_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container-game'])
Z([3,'bg'])
Z([[7],[3,'siteBg']])
Z([3,'plainId'])
Z([3,'canvas'])
Z([3,'width: 100vw; height: 100vh;'])
Z([[7],[3,'showMask']])
Z([3,'mask'])
Z([[2,'&&'],[[7],[3,'showModal']],[[7],[3,'startGmae']]])
Z([3,'mask-begin'])
Z([3,'Modal-wrap'])
Z([3,'Modal'])
Z([[7],[3,'ModalImg']])
Z([3,'Modal-text'])
Z([3,'Modal-text1'])
Z([3,'接中一球可得一分'])
Z([3,'Modal-text2'])
Z([3,'点击按钮左右移动球拍，'])
Z([3,'Modal-text3'])
Z([3,'开始接球吧。'])
Z([3,'gotoCount'])
Z([3,'Modal-btn'])
Z([3,'我知道了'])
Z([[2,'!'],[[7],[3,'showModal']]])
Z([3,'count'])
Z([3,'count-img'])
Z([[7],[3,'countDownImg']])
Z([3,'btn-wrap'])
Z([3,'btn-wrap-flex'])
Z([3,'left'])
Z([3,'handleTouchEnd'])
Z([3,'moveLeft'])
Z([3,'btnImg'])
Z([[7],[3,'leftButtonSrc']])
Z([3,'right'])
Z(z[30])
Z([3,'moveRight'])
Z(z[32])
Z([[7],[3,'RightButtonSrc']])
Z([3,'image-parent'])
Z([3,'score-image'])
Z([3,'aspectFill'])
Z([[7],[3,'scorePng']])
Z([3,'score'])
Z([a,[3,'我的得分：'],[[7],[3,'score']]])
Z([3,'user-header'])
Z([[6],[[7],[3,'userInfo']],[3,'avrUrl']])
Z([3,'clock-image'])
Z(z[41])
Z([[7],[3,'clock']])
Z([3,'time'])
Z([a,[[7],[3,'timeCountDownNum']],[3,'S']])
})(__WXML_GLOBAL__.ops_cached.$gwx4_2);return __WXML_GLOBAL__.ops_cached.$gwx4_2
}
function gz$gwx4_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_3)return __WXML_GLOBAL__.ops_cached.$gwx4_3
__WXML_GLOBAL__.ops_cached.$gwx4_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([3,'bg'])
Z([3,'aspectFill'])
Z([3,'https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/tennis/share/bg1@2x.png'])
Z([[7],[3,'playBgm']])
Z([3,'mask'])
Z([3,'over-con'])
Z([3,'恭喜你!'])
Z([3,'over-text1'])
Z([3,'在本次选拔赛中崭露头角'])
Z([3,'medal'])
Z([[7],[3,'medal']])
Z([3,'over-text2'])
Z([a,[[7],[3,'score']]])
Z([3,'over-text3'])
Z([3,'本次得分'])
Z([3,'over-text4'])
Z([a,[3,'历史最高得分: '],[[6],[[7],[3,'gameInfo']],[3,'highestScore']]])
Z([3,'btn-1'])
Z([3,'btn-2'])
Z([[2,'!'],[[6],[[7],[3,'drawInfo']],[3,'drawFlag']]])
Z([3,'handleDraw'])
Z([3,'bottom-1'])
Z([3,'width: 96%; height: 93rpx;background-color: red;color: white;'])
Z([3,' 抽取奖励 '])
Z(z[21])
Z(z[22])
Z([3,'width: 96%; height: 93rpx;background-color: #999999;color: white;'])
Z([3,' 已抽取 '])
Z([3,'goToGame'])
Z([3,'bottom-2'])
Z([3,'width: 96%; height: 93rpx;'])
Z([3,'再来一次'])
Z([3,'goToPrize'])
Z([3,'btn_prize'])
Z([3,'widthFix'])
Z([3,'https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/tennis/result/icon_prize.png'])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'drawInfo']],[3,'isShow']],[1,true]],[[2,'=='],[[6],[[7],[3,'drawInfo']],[3,'isSuccess']],[1,true]]])
Z([3,'true'])
Z([3,'modal'])
Z([3,'modal-bg'])
Z(z[35])
Z([3,'https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/tennis/share/suc@3x.png'])
Z([3,'handleCloseModal'])
Z([3,'modal-x'])
Z(z[35])
Z([3,'https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/tennis/prize/x@3x.png'])
Z([3,'show'])
Z([3,'color:red;  font-size: 40rpx;font-weight:bold'])
Z([3,'恭喜你获得\n'])
Z(z[48])
Z([a,[[6],[[7],[3,'drawInfo']],[3,'prizeName']],[3,'\n']])
Z(z[33])
Z([3,'btn-3'])
Z([3,'  background-color:#1D2B74;width: 350rpx;'])
Z([3,' 查看奖品 '])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'drawInfo']],[3,'isShow']],[1,true]],[[2,'=='],[[6],[[7],[3,'drawInfo']],[3,'isSuccess']],[1,false]]])
Z(z[38])
Z(z[39])
Z(z[40])
Z(z[35])
Z([3,'https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/tennis/share/fail@3x.png'])
Z([[2,'=='],[[6],[[7],[3,'drawInfo']],[3,'failCode']],[1,1001]])
Z(z[47])
Z([3,'color:#393C4B;  font-size: 40rpx;font-weight:bold;margin:10rpx 0 37rpx 0; '])
Z([3,' 抽奖失败 '])
Z([3,'color: #1D2B74;  font-size: 24rpx; '])
Z([3,'每人限抽一次\n'])
Z(z[66])
Z([3,'下次活动再来吧！\n'])
Z([[2,'=='],[[6],[[7],[3,'drawInfo']],[3,'failCode']],[1,1005]])
Z(z[47])
Z([3,'color: #393C4B;  font-size: 40rpx; font-weight:bold;margin:10rpx 0 37rpx 0; '])
Z([3,' 抽奖失败\n '])
Z([3,'color: #1D2B74;  font-size: 24rpx;'])
Z([3,'本次活动已结束，\n'])
Z(z[74])
Z([3,'前往FILA KIDS首页看看其他精彩活动吧!\n'])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'drawInfo']],[3,'failCode']],[1,1007]],[[2,'=='],[[6],[[7],[3,'drawInfo']],[3,'failCode']],[1,1008]]],[[2,'=='],[[6],[[7],[3,'drawInfo']],[3,'failCode']],[1,1009]]],[[2,'=='],[[6],[[7],[3,'drawInfo']],[3,'failCode']],[1,1010]]])
Z(z[47])
Z(z[64])
Z([3,' 未中奖 '])
Z(z[74])
Z([3,'很遗憾和奖励擦肩而过，再接再厉！\n'])
Z(z[47])
Z(z[64])
Z(z[81])
Z(z[74])
Z(z[83])
Z(z[70])
Z([3,'goToIndex'])
Z(z[53])
Z([3,' width: 350rpx; background-color:#1D2B74;'])
Z([3,' 立即前往 '])
Z(z[43])
Z(z[53])
Z(z[92])
Z([3,' 我知道了 '])
})(__WXML_GLOBAL__.ops_cached.$gwx4_3);return __WXML_GLOBAL__.ops_cached.$gwx4_3
}
function gz$gwx4_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_4)return __WXML_GLOBAL__.ops_cached.$gwx4_4
__WXML_GLOBAL__.ops_cached.$gwx4_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([3,'slide-image'])
Z([3,'https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/tennis/logging/loading.gif'])
Z([3,'width:243rpx;height:243rpx'])
Z([3,'progress'])
Z([3,'true'])
Z([3,'#09BB07'])
Z([3,'#fff'])
Z([3,'20'])
Z([3,'red'])
Z([3,'98'])
Z([3,'10'])
})(__WXML_GLOBAL__.ops_cached.$gwx4_4);return __WXML_GLOBAL__.ops_cached.$gwx4_4
}
function gz$gwx4_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_5)return __WXML_GLOBAL__.ops_cached.$gwx4_5
__WXML_GLOBAL__.ops_cached.$gwx4_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([3,'bg'])
Z([3,'aspectFitll'])
Z([3,'https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/tennis/logging/bg@3x.png'])
Z([[7],[3,'playBgm']])
Z([3,'btn-1'])
Z([[2,'!'],[[7],[3,'bindPhone']]])
Z([3,'getUserPhoneNumber'])
Z([3,'bottom-1'])
Z([3,'getPhoneNumber'])
Z([3,' 开始挑战 '])
Z([3,'startGame'])
Z(z[8])
Z([3,'开始挑战'])
Z([3,'btn-2'])
Z(z[6])
Z(z[7])
Z([3,'bottom-2'])
Z(z[9])
Z([3,' 我的奖品 '])
Z([3,'goToPrize'])
Z(z[17])
Z([3,'我的奖品'])
})(__WXML_GLOBAL__.ops_cached.$gwx4_5);return __WXML_GLOBAL__.ops_cached.$gwx4_5
}
function gz$gwx4_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_6)return __WXML_GLOBAL__.ops_cached.$gwx4_6
__WXML_GLOBAL__.ops_cached.$gwx4_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container-game'])
Z([3,'text'])
Z([3,'text-top'])
Z([3,'运动热身中'])
Z([3,'text-bottom'])
Z([3,'先选择场地和你的比赛对手吧'])
Z([3,'top-container'])
Z([3,'site'])
Z([3,'btnWrap-top-left'])
Z([3,'sitePrevious'])
Z([3,'btnImg'])
Z([[7],[3,'leftButton']])
Z([3,'siteImg'])
Z([3,'siteChange'])
Z([[7],[3,'circular']])
Z([[6],[[7],[3,'site']],[3,'count']])
Z([[7],[3,'duration']])
Z([a,[[7],[3,'nextMargin']],[3,'rpx']])
Z([a,[[7],[3,'previousMargin']],z[17][2]])
Z([[7],[3,'vertical']])
Z([[6],[[7],[3,'site']],[3,'siteSrc']])
Z([3,'*this'])
Z(z[12])
Z([[7],[3,'item']])
Z([3,'btnWrap-top-right'])
Z([3,'siteNext'])
Z(z[10])
Z([[7],[3,'rightButton']])
Z([3,'site-name'])
Z([a,[[7],[3,'siteShowName']]])
Z([3,'bottom-container'])
Z([3,'ai'])
Z([3,'btnWrap-bottom-left'])
Z([3,'aiPrevious'])
Z(z[10])
Z(z[11])
Z([3,'aiImg'])
Z([3,'aiChange'])
Z(z[14])
Z([[6],[[7],[3,'ai']],[3,'count']])
Z(z[16])
Z([a,z[17][1],z[17][2]])
Z([a,z[18][1],z[17][2]])
Z(z[19])
Z([[6],[[7],[3,'ai']],[3,'aiSrc']])
Z(z[21])
Z(z[36])
Z(z[23])
Z([3,'btnWrap-bottom-right'])
Z([3,'aiNext'])
Z(z[10])
Z(z[27])
Z([3,'ai-name'])
Z([a,[[7],[3,'aiShowName']]])
Z([3,'btn-confirm-warp'])
Z([3,'gotoGame'])
Z([3,'btn-confirm'])
Z([3,'选好了, 开始挑战'])
})(__WXML_GLOBAL__.ops_cached.$gwx4_6);return __WXML_GLOBAL__.ops_cached.$gwx4_6
}
function gz$gwx4_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_7)return __WXML_GLOBAL__.ops_cached.$gwx4_7
__WXML_GLOBAL__.ops_cached.$gwx4_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bg'])
Z([3,'https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/tennis/prize/bg@3x.png'])
Z([3,'container'])
Z([[7],[3,'playBgm']])
Z([3,'title'])
Z([3,'我的奖品'])
Z([[2,'>'],[[6],[[7],[3,'prizeItemList']],[3,'length']],[1,0]])
Z([3,'prize'])
Z([3,'scroll'])
Z([3,'lower'])
Z([3,'upper'])
Z([[7],[3,'toView']])
Z([[7],[3,'scrollTop']])
Z([3,'true'])
Z([3,'height: 100%;'])
Z([[7],[3,'prizeItemList']])
Z([3,'index'])
Z([3,'item'])
Z([3,'icon'])
Z([3,'icon-pic'])
Z([3,'widthFix'])
Z([[6],[[7],[3,'item']],[3,'prizeLogo']])
Z([3,'detail'])
Z([3,'color: #2F3C82; font-size: 30rpx ;font-weight:bold;'])
Z([a,[3,' '],[[6],[[7],[3,'item']],[3,'prizeName']],[3,' ']])
Z([3,'color: #333333; font-size: 25rpx;'])
Z([3,'margin-top:5rpx'])
Z([a,[[6],[[7],[3,'item']],[3,'createTime']]])
Z(z[26])
Z([a,z[24][1],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'prizeSource']],[1,1]],[1,'游戏抽奖'],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'prizeSource']],[1,2]],[1,'帮好友助力'],[1,'钻石排行榜领取']]],z[24][1]])
Z([3,'btn'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'prizeCode']],[1,'cash_coupon']])
Z([3,'goToTickets'])
Z([3,'btn-1'])
Z([3,' 前往查看 '])
Z([3,'padding-top:70rpx;font-size: 35rpx; color:white;'])
Z([3,'暂未获得奖品'])
Z([[2,'&&'],[[2,'=='],[[7],[3,'isFilling']],[1,true]],[[2,'||'],[[2,'||'],[[2,'=='],[[7],[3,'isPrizeCode']],[1,'CASE_20']],[[2,'=='],[[7],[3,'isPrizeCode']],[1,'BAG']]],[[2,'=='],[[7],[3,'isPrizeCode']],[1,'GLASS']]]])
Z(z[13])
Z([3,'modal'])
Z([3,'modal-bg'])
Z(z[20])
Z([3,'https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/tennis/prize/modal@3x.png'])
Z([3,'handleClose'])
Z([3,'modal-x'])
Z(z[20])
Z([3,'https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/tennis/prize/x@3x.png'])
Z([3,'modal-item'])
Z([3,'z-index: 5;'])
Z([3,'modal-icon'])
Z(z[20])
Z([[2,'?:'],[[2,'=='],[[7],[3,'isPrizeCode']],[1,'CASE_20']],[1,'https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/tennis/prize/icon6%402x.png'],[[2,'?:'],[[2,'=='],[[7],[3,'isPrizeCode']],[1,'BAG']],[1,'https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/tennis/prize/icon4%402x.png'],[1,'https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/tennis/prize/icon3%402x.png']]])
Z([3,'font-size: 30rpx;'])
Z([a,z[24][1],[[2,'?:'],[[2,'=='],[[7],[3,'isPrizeCode']],[1,'CASE_20']],[1,'20寸拉杆箱'],[[2,'?:'],[[2,'=='],[[7],[3,'isPrizeCode']],[1,'BAG']],[1,'FILA KIDS 书包'],[1,'Wonnie保温杯']]],z[24][1]])
Z([3,'fill'])
Z([3,'fill-title'])
Z([3,' margin:10rpx 0; font-size: 36rpx;'])
Z([3,'填写收货信息'])
Z([3,'fill-block'])
Z([3,'mes-item'])
Z([3,'item-msg'])
Z([3,'收件人姓名'])
Z([3,'nameInput'])
Z([3,'text'])
Z([[7],[3,'name']])
Z(z[59])
Z(z[60])
Z([3,'收件人手机'])
Z([3,'phoneInput'])
Z([3,'number'])
Z([[7],[3,'phoneNumber']])
Z(z[59])
Z(z[60])
Z([3,'收件人地址'])
Z([3,'cityInput'])
Z([[7],[3,'customItem']])
Z([3,'region'])
Z([[7],[3,'city']])
Z([[2,'=='],[[2,'!'],[[6],[[7],[3,'city']],[1,0]]],[1,'']])
Z([3,'picker'])
Z([a,[[6],[[7],[3,'city']],[1,0]],[[6],[[7],[3,'city']],[1,1]],[[6],[[7],[3,'city']],[1,2]]])
Z([[2,'=='],[[6],[[7],[3,'city']],[1,0]],[1,'']])
Z(z[79])
Z([3,'请选择省市区'])
Z(z[59])
Z([3,'height:100rpx'])
Z(z[60])
Z([3,'详细地址'])
Z([3,'areasInput'])
Z([3,'textarea'])
Z(z[63])
Z([[7],[3,'areas']])
Z([3,'handleSave'])
Z([3,'btn-2'])
Z([3,'1'])
Z([3,'保存'])
Z([[2,'&&'],[[2,'=='],[[7],[3,'isShowing']],[1,true]],[[2,'||'],[[2,'||'],[[2,'=='],[[7],[3,'isPrizeCode']],[1,'CASE_20']],[[2,'=='],[[7],[3,'isPrizeCode']],[1,'BAG']]],[[2,'=='],[[7],[3,'isPrizeCode']],[1,'GLASS']]]])
Z(z[13])
Z(z[39])
Z(z[40])
Z(z[20])
Z(z[42])
Z(z[43])
Z(z[44])
Z(z[20])
Z(z[46])
Z(z[47])
Z(z[48])
Z(z[49])
Z(z[20])
Z(z[51])
Z(z[52])
Z([a,z[24][1],z[53][2],z[24][1]])
Z([3,'show'])
Z([3,'show-title'])
Z([3,'您的收货信息已提交，'])
Z([3,'工作人员将陆续安排发货，'])
Z([3,'请耐心等待'])
Z([3,'show-block'])
Z([3,'add-item'])
Z([3,'item-title'])
Z([3,'收件人姓名：'])
Z([3,'item-content'])
Z([a,z[24][1],[[2,'?:'],[[2,'=='],[[6],[[6],[[6],[[7],[3,'prizeItemList']],[1,0]],[3,'addressVO']],[3,'userName']],[1,'']],[[6],[[7],[3,'receiptInformation']],[3,'userName']],[[6],[[6],[[6],[[7],[3,'prizeItemList']],[1,0]],[3,'addressVO']],[3,'userName']]],z[24][1]])
Z(z[119])
Z(z[120])
Z([3,'收件人手机：'])
Z(z[122])
Z([a,z[24][1],[[2,'?:'],[[2,'=='],[[6],[[6],[[6],[[7],[3,'prizeItemList']],[1,0]],[3,'addressVO']],[3,'phoneNum']],[1,'']],[[6],[[7],[3,'receiptInformation']],[3,'phoneNum']],[[6],[[6],[[6],[[7],[3,'prizeItemList']],[1,0]],[3,'addressVO']],[3,'phoneNum']]],z[24][1]])
Z(z[119])
Z(z[120])
Z([3,'收件人地址：'])
Z([3,'two-line'])
Z([a,z[24][1],[[6],[[6],[[6],[[7],[3,'prizeItemList']],[1,0]],[3,'addressVO']],[3,'city']],[[6],[[6],[[6],[[7],[3,'prizeItemList']],[1,0]],[3,'addressVO']],[3,'detailAddress']],z[24][1]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'isFilling']],[1,true]],[[2,'=='],[[7],[3,'isPrizeCode']],[1,'card']]])
Z(z[13])
Z(z[39])
Z(z[40])
Z(z[20])
Z(z[42])
Z(z[43])
Z(z[44])
Z(z[20])
Z(z[46])
Z(z[47])
Z(z[48])
Z(z[49])
Z(z[20])
Z([3,'https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/tennis/prize/icon5@2x.png'])
Z(z[52])
Z([3,'5000元FILA礼品卡'])
Z(z[54])
Z(z[55])
Z([3,'margin-top: 20rpx; font-size: 36rpx;'])
Z([3,'请填写联系方式，'])
Z(z[55])
Z([3,'margin-bottom: 60rpx;  font-size: 36rpx;'])
Z([3,'等待客服联系'])
Z(z[58])
Z(z[59])
Z(z[60])
Z([3,'手机号'])
Z(z[68])
Z(z[69])
Z([[7],[3,'phoneNum']])
Z(z[59])
Z(z[60])
Z([3,'微信号'])
Z([3,'vxInput'])
Z(z[63])
Z([[7],[3,'wxId']])
Z(z[92])
Z(z[93])
Z([3,'2'])
Z(z[95])
Z([[2,'&&'],[[2,'=='],[[7],[3,'isShowing']],[1,true]],[[2,'=='],[[7],[3,'isPrizeCode']],[1,'card']]])
Z(z[13])
Z(z[39])
Z(z[40])
Z(z[20])
Z(z[42])
Z(z[43])
Z(z[44])
Z(z[20])
Z(z[46])
Z(z[47])
Z(z[48])
Z(z[49])
Z(z[20])
Z(z[148])
Z(z[52])
Z(z[150])
Z(z[113])
Z(z[114])
Z([3,'您的信息已提交，'])
Z([3,'工作人员将于联系您，'])
Z(z[117])
Z(z[118])
Z(z[119])
Z([a,[3,' 手机号：'],z[128][2],z[24][1]])
Z(z[119])
Z([a,[3,' 微信号：'],[[2,'?:'],[[2,'=='],[[6],[[6],[[6],[[7],[3,'prizeItemList']],[1,0]],[3,'addressVO']],[3,'wxId']],[1,'']],[[6],[[7],[3,'receiptInformation']],[3,'wxId']],[[6],[[6],[[6],[[7],[3,'prizeItemList']],[1,0]],[3,'addressVO']],[3,'wxId']]],z[24][1]])
})(__WXML_GLOBAL__.ops_cached.$gwx4_7);return __WXML_GLOBAL__.ops_cached.$gwx4_7
}
function gz$gwx4_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_8)return __WXML_GLOBAL__.ops_cached.$gwx4_8
__WXML_GLOBAL__.ops_cached.$gwx4_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([3,'bg'])
Z([3,'https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/tennis/ranking/bg@2x.png'])
Z([[7],[3,'playBgm']])
Z([3,'prize-pic'])
Z([3,'prize'])
Z([3,'widthFix'])
Z([3,'https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/tennis/ranking/prize_ranking.png'])
Z([3,'font-size: 22rpx; width:100%;text-align:center'])
Z([3,'榜单截止至2022.05.06 00:00:00'])
Z([3,'font-size: 22rpx; width:100%; display:flex;text-align:center;justify-content: center'])
Z([3,'奖励自动发放，可前往'])
Z([3,'goToPrize'])
Z([3,'text-decoration-line: underline;'])
Z([3,'我的奖品'])
Z([3,'查看'])
Z([3,'rank-list'])
Z([3,'diamond'])
Z(z[6])
Z([3,'https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/tennis/ranking/dia@3x.png'])
Z([3,'title'])
Z([3,'title-1'])
Z([3,'font-size: 40rpx; font-weight:bold;'])
Z([3,'\x5c 钻石排行榜 /'])
Z([3,'title-2'])
Z([3,'font-size: 25rpx;'])
Z([3,'钻石总数\x3d最高游戏记录+累计邀请好友获得的随机钻石数'])
Z(z[24])
Z([3,'font-size: 22rpx;'])
Z([3,'（钻石数相同按时间先后排名，先到先得）'])
Z([3,'list'])
Z([3,'scroll'])
Z([3,'lower'])
Z([3,'upper'])
Z([[7],[3,'toView']])
Z([[7],[3,'scrollTop']])
Z([3,'true'])
Z([a,[3,'width: 100%;height: '],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'rankList']],[3,'length']],[1,4]],[1,'410rpx'],[1,'']],[3,';']])
Z([[7],[3,'rankList']])
Z([3,'index'])
Z([3,'item'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'rank']],[1,1]])
Z([3,'number1'])
Z(z[6])
Z([3,'https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/tennis/ranking/1.png'])
Z([3,'width: 42rpx;'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'rank']],[1,2]])
Z(z[42])
Z(z[6])
Z([3,'https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/tennis/ranking/2.png'])
Z(z[45])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'rank']],[1,3]])
Z(z[42])
Z(z[6])
Z([3,'https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/tennis/ranking/3.png'])
Z(z[45])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'rank']],[1,3]])
Z(z[42])
Z([a,[[6],[[7],[3,'item']],[3,'rank']]])
Z([3,'icon'])
Z([3,'icon-pic'])
Z(z[6])
Z([[6],[[7],[3,'item']],[3,'avrUrl']])
Z([3,'name'])
Z([a,[[6],[[7],[3,'item']],[3,'nickName']]])
Z([3,'number2'])
Z([a,[3,' '],[[6],[[7],[3,'item']],[3,'diamondNum']],[3,' ']])
Z([3,'diaIcon'])
Z(z[6])
Z([3,'https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/tennis/ranking/dia1@2x.png'])
Z([3,'width: 28rpx;'])
Z([3,'line'])
Z([[2,'!='],[[6],[[7],[3,'myRank']],[3,'rank']],[1,0]])
Z(z[40])
Z(z[42])
Z([a,[[6],[[7],[3,'myRank']],[3,'rank']]])
Z(z[59])
Z(z[60])
Z(z[6])
Z([[6],[[7],[3,'myRank']],[3,'avrUrl']])
Z(z[63])
Z([a,[[6],[[7],[3,'myRank']],[3,'nickName']]])
Z(z[65])
Z([a,z[66][1],[[6],[[7],[3,'myRank']],[3,'diamondNum']],z[66][1]])
Z(z[67])
Z(z[6])
Z(z[69])
Z(z[70])
Z([3,'tip'])
Z([[2,'=='],[[6],[[7],[3,'myRank']],[3,'rank']],[1,0]])
Z([3,'font-size: 22rpx; color: #122671;'])
Z([3,'快参与活动赢取钻石吧～'])
Z([[2,'=='],[[6],[[7],[3,'myRank']],[3,'rank']],[1,1]])
Z(z[90])
Z([3,' 你已位居榜首，继续邀请好友与下一名拉开差距吧～ '])
Z([[2,'&&'],[[2,'>='],[[6],[[7],[3,'myRank']],[3,'rank']],[1,2]],[[2,'<='],[[6],[[7],[3,'myRank']],[3,'rank']],[1,10]]])
Z(z[90])
Z([3,' 哇！你离5000元礼品卡只有一步之遥了，邀请好友冲刺第一！ '])
Z([[2,'&&'],[[2,'>='],[[6],[[7],[3,'myRank']],[3,'rank']],[1,10]],[[2,'<='],[[6],[[7],[3,'myRank']],[3,'rank']],[1,50]]])
Z(z[90])
Z([3,' 哇！你离FILA拉杆箱只有一步之遥了，邀请好友能帮你继续前进哦～ '])
Z([[2,'&&'],[[2,'>='],[[6],[[7],[3,'myRank']],[3,'rank']],[1,51]],[[2,'<='],[[6],[[7],[3,'myRank']],[3,'rank']],[1,100]]])
Z(z[90])
Z([3,' 哇！你马上就能领取FILA KIDS书包了，邀请好友能帮你前进哦～ '])
Z(z[90])
Z([a,[3,'你离上榜只有一步之遥了，再邀请'],[[7],[3,'gap']],[3,'名好友有机会上榜哦']])
Z([3,'btn-1'])
Z([3,'goToLogging'])
Z([3,'bottom-1'])
Z([3,'width: 96%;'])
Z([3,'返回首页'])
Z([3,'share'])
Z([3,'share-title'])
Z([3,'邀请记录'])
Z([[2,'>'],[[6],[[7],[3,'shareList']],[3,'length']],[1,0]])
Z(z[31])
Z(z[32])
Z(z[33])
Z(z[34])
Z(z[35])
Z(z[36])
Z([a,z[37][1],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'shareList']],[3,'length']],[1,3]],[1,'320rpx'],[1,'']],z[37][3]])
Z([3,'share-list'])
Z([[7],[3,'shareList']])
Z(z[39])
Z([3,'share-item'])
Z([3,'friendIcon'])
Z(z[60])
Z(z[6])
Z(z[62])
Z([3,'friendDetail'])
Z(z[25])
Z([a,[3,'好友'],z[64][1],[3,'给我助力']])
Z([3,'font-size: 20rpx;'])
Z([a,[[6],[[7],[3,'item']],[3,'createTime']]])
Z([3,'friendNumber'])
Z([a,[3,' +'],z[66][2],z[66][1]])
Z(z[6])
Z([3,'https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/tennis/ranking/dia2@2x.png'])
Z([3,'width: 28rpx'])
Z([3,'padding-top:60rpx;font-size: 25rpx; color:white;'])
Z([3,'暂无邀请记录，快去邀请好友吧！'])
})(__WXML_GLOBAL__.ops_cached.$gwx4_8);return __WXML_GLOBAL__.ops_cached.$gwx4_8
}
function gz$gwx4_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_9)return __WXML_GLOBAL__.ops_cached.$gwx4_9
__WXML_GLOBAL__.ops_cached.$gwx4_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([3,'bg'])
Z([3,'https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/tennis/share/bg@2x.png'])
Z([[7],[3,'playBgm']])
Z([3,'header'])
Z([3,'user-icon'])
Z([3,'widthFix'])
Z([[7],[3,'shareAvrUrl']])
Z([3,'width:137rpx'])
Z([3,'detail'])
Z([3,'font-size: 50rpx; margin: 20rpx 0;font-weight:bold; '])
Z([3,'就差你啦!'])
Z([3,'font-size: 30rpx; '])
Z([3,'帮我助力FILA KIDS“钻石杯”线上选拔赛，'])
Z(z[12])
Z([3,'大奖等你来赢!'])
Z([3,'prize'])
Z([3,'diamond'])
Z(z[6])
Z([3,'https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/tennis/ranking/dia@3x.png'])
Z([3,'width: 100%;'])
Z([3,'title'])
Z([3,'FILA大奖等你来拿！'])
Z([3,'prize-pic'])
Z(z[6])
Z([3,'https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/tennis/ranking/prize@3x.png'])
Z([[2,'!'],[[7],[3,'bindPhone']]])
Z([3,'getUserPhoneNumber'])
Z([3,'btn'])
Z([3,'getPhoneNumber'])
Z([3,'width: 450rpx;height: 93rpx;'])
Z([3,' 帮TA助力 '])
Z([[2,'!'],[[7],[3,'bindInfo']]])
Z([3,'getUserInfo'])
Z(z[33])
Z(z[28])
Z(z[33])
Z(z[30])
Z(z[31])
Z([3,'toAssistance'])
Z(z[28])
Z(z[30])
Z(z[31])
Z([[2,'||'],[[2,'||'],[[2,'=='],[[7],[3,'isSuccess']],[1,true]],[[2,'&&'],[[2,'=='],[[7],[3,'isSuccess']],[1,false]],[[2,'=='],[[7],[3,'failCode']],[1,1006]]]],[[2,'&&'],[[2,'=='],[[7],[3,'isSuccess']],[1,false]],[[2,'=='],[[7],[3,'failCode']],[1,1007]]]])
Z([3,'true'])
Z([3,'modal'])
Z([3,'modal-bg'])
Z(z[6])
Z([3,'https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/tennis/share/suc@3x.png'])
Z([3,'show'])
Z([3,'color:red;  font-size: 40rpx;font-weight:bold; margin:10rpx 0 37rpx 0;'])
Z([3,' 助力成功\n '])
Z([3,'color: #1D2B74;  font-size: 24rpx; '])
Z([3,' 恭喜你助力成功， '])
Z([[2,'&&'],[[2,'!='],[[7],[3,'failCode']],[1,1006]],[[2,'!=='],[[7],[3,'failCode']],[1,1007]]])
Z([3,'获得20FILA积分！'])
Z([3,'color: #1D2B74;  font-size: 24rpx;'])
Z([3,'参加“钻石杯”线上选拔赛，\n'])
Z(z[56])
Z([3,'更多FILA好礼等你来拿！\n'])
Z([3,'goToLoadding'])
Z([3,'btn-2'])
Z([3,'  background-color:red;'])
Z([3,'前往挑战'])
Z([3,'goToPrize'])
Z(z[61])
Z([3,'  background-color:#1D2B74;'])
Z([3,'查看奖品'])
Z([[2,'=='],[[7],[3,'isSuccess']],[1,false]])
Z(z[44])
Z(z[45])
Z(z[46])
Z(z[6])
Z([3,'https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/tennis/share/fail@3x.png'])
Z([[2,'||'],[[2,'=='],[[7],[3,'failCode']],[1,1002]],[[2,'=='],[[7],[3,'failCode']],[1,1003]]])
Z(z[49])
Z([3,'color:#393C4B;  font-size: 40rpx;font-weight:bold;margin:10rpx 0 37rpx 0; '])
Z([3,' 助力失败 '])
Z([[2,'=='],[[7],[3,'failCode']],[1,1002]])
Z(z[52])
Z([3,'今日助力次数已达上限~\n'])
Z([[2,'=='],[[7],[3,'failCode']],[1,1003]])
Z(z[52])
Z([3,'不能重复给该好友助力哦~\n'])
Z(z[56])
Z(z[57])
Z(z[56])
Z(z[59])
Z(z[49])
Z([3,'color: #393C4B;  font-size: 40rpx;font-weight:bold; margin:10rpx 0 37rpx 0; '])
Z(z[77])
Z(z[56])
Z([3,'本次活动已结束，'])
Z(z[56])
Z([3,'前往FILA KIDS首页看看其他精彩活动吧!'])
Z(z[74])
Z(z[60])
Z(z[61])
Z(z[66])
Z([3,' 前往挑战 '])
Z([3,'goToIndex'])
Z(z[61])
Z(z[66])
Z([3,' 立即前往 '])
})(__WXML_GLOBAL__.ops_cached.$gwx4_9);return __WXML_GLOBAL__.ops_cached.$gwx4_9
}
function gz$gwx4_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_10)return __WXML_GLOBAL__.ops_cached.$gwx4_10
__WXML_GLOBAL__.ops_cached.$gwx4_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([3,'slide-image'])
Z([3,'https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/tennis/logging/loading.gif'])
Z([3,'width:243rpx;height:243rpx'])
Z([3,'progress'])
Z([3,'true'])
Z([3,'#09BB07'])
Z([3,'#fff'])
Z([3,'20'])
Z([3,'red'])
Z([3,'98'])
Z([3,'10'])
})(__WXML_GLOBAL__.ops_cached.$gwx4_10);return __WXML_GLOBAL__.ops_cached.$gwx4_10
}
__WXML_GLOBAL__.ops_set.$gwx4=z;
__WXML_GLOBAL__.ops_init.$gwx4=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./packages/tennis-game/components/option/index.wxml','./packages/tennis-game/pages/game/game.wxml','./packages/tennis-game/pages/game_result/game_result.wxml','./packages/tennis-game/pages/loading/loading.wxml','./packages/tennis-game/pages/logging/logging.wxml','./packages/tennis-game/pages/prepare/prepare.wxml','./packages/tennis-game/pages/prize/prize.wxml','./packages/tennis-game/pages/ranking/ranking.wxml','./packages/tennis-game/pages/share/share.wxml','./packages/tennis-game/pages/trans/trans.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_1()
var xC=_n('view')
_rz(z,xC,'class',0,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,1,e,s,gg)){oD.wxVkey=1
var fE=_mz(z,'image',['bindtap',2,'class',1,'mode',2,'src',3],[],e,s,gg)
_(oD,fE)
}
else if(_oz(z,6,e,s,gg)){oD.wxVkey=2
var cF=_mz(z,'image',['bindtap',7,'class',1,'mode',2,'src',3],[],e,s,gg)
_(oD,cF)
}
oD.wxXCkey=1
_(r,xC)
var oB=_v()
_(r,oB)
if(_oz(z,11,e,s,gg)){oB.wxVkey=1
var hG=_mz(z,'view',['catchtouchmove',12,'class',1],[],e,s,gg)
var oH=_n('view')
_rz(z,oH,'class',14,e,s,gg)
var cI=_mz(z,'image',['class',15,'src',1],[],e,s,gg)
_(oH,cI)
var oJ=_mz(z,'scroll-view',['scrollY',-1,'class',17],[],e,s,gg)
var lK=_n('text')
_rz(z,lK,'class',18,e,s,gg)
var aL=_oz(z,19,e,s,gg)
_(lK,aL)
_(oJ,lK)
_(oH,oJ)
_(hG,oH)
var tM=_n('view')
var eN=_mz(z,'button',['bindtap',20,'class',1,'style',2],[],e,s,gg)
var bO=_oz(z,23,e,s,gg)
_(eN,bO)
_(tM,eN)
_(hG,tM)
_(oB,hG)
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx4_2()
var xQ=_n('view')
_rz(z,xQ,'class',0,e,s,gg)
var fS=_mz(z,'image',['class',1,'src',1],[],e,s,gg)
_(xQ,fS)
var cT=_mz(z,'canvas',['canvasId',3,'class',1,'style',2],[],e,s,gg)
_(xQ,cT)
var oR=_v()
_(xQ,oR)
if(_oz(z,6,e,s,gg)){oR.wxVkey=1
var hU=_n('cover-view')
_rz(z,hU,'class',7,e,s,gg)
var oV=_v()
_(hU,oV)
if(_oz(z,8,e,s,gg)){oV.wxVkey=1
var oX=_n('cover-view')
_rz(z,oX,'class',9,e,s,gg)
var lY=_n('cover-view')
_rz(z,lY,'class',10,e,s,gg)
var aZ=_mz(z,'cover-image',['class',11,'src',1],[],e,s,gg)
_(lY,aZ)
var t1=_n('cover-view')
_rz(z,t1,'class',13,e,s,gg)
var e2=_n('cover-view')
_rz(z,e2,'class',14,e,s,gg)
var b3=_oz(z,15,e,s,gg)
_(e2,b3)
_(t1,e2)
var o4=_n('cover-view')
_rz(z,o4,'class',16,e,s,gg)
var x5=_oz(z,17,e,s,gg)
_(o4,x5)
_(t1,o4)
var o6=_n('cover-view')
_rz(z,o6,'class',18,e,s,gg)
var f7=_oz(z,19,e,s,gg)
_(o6,f7)
_(t1,o6)
_(lY,t1)
var c8=_mz(z,'button',['bindtap',20,'class',1],[],e,s,gg)
var h9=_oz(z,22,e,s,gg)
_(c8,h9)
_(lY,c8)
_(oX,lY)
_(oV,oX)
}
var cW=_v()
_(hU,cW)
if(_oz(z,23,e,s,gg)){cW.wxVkey=1
var o0=_n('cover-view')
_rz(z,o0,'class',24,e,s,gg)
var cAB=_mz(z,'cover-image',['class',25,'src',1],[],e,s,gg)
_(o0,cAB)
_(cW,o0)
}
oV.wxXCkey=1
cW.wxXCkey=1
_(oR,hU)
}
var oBB=_n('cover-view')
_rz(z,oBB,'class',27,e,s,gg)
var lCB=_n('cover-view')
_rz(z,lCB,'class',28,e,s,gg)
var aDB=_n('cover-view')
_rz(z,aDB,'class',29,e,s,gg)
var tEB=_mz(z,'cover-image',['bindtouchend',30,'bindtouchstart',1,'class',2,'src',3],[],e,s,gg)
_(aDB,tEB)
_(lCB,aDB)
var eFB=_n('cover-view')
_rz(z,eFB,'class',34,e,s,gg)
var bGB=_mz(z,'cover-image',['bindtouchend',35,'bindtouchstart',1,'class',2,'src',3],[],e,s,gg)
_(eFB,bGB)
_(lCB,eFB)
_(oBB,lCB)
_(xQ,oBB)
var oHB=_n('cover-view')
_rz(z,oHB,'class',39,e,s,gg)
var xIB=_mz(z,'cover-image',['class',40,'mode',1,'src',2],[],e,s,gg)
_(oHB,xIB)
var oJB=_n('cover-view')
_rz(z,oJB,'class',43,e,s,gg)
var fKB=_oz(z,44,e,s,gg)
_(oJB,fKB)
_(oHB,oJB)
var cLB=_n('cover-view')
_rz(z,cLB,'class',45,e,s,gg)
var hMB=_n('cover-image')
_rz(z,hMB,'src',46,e,s,gg)
_(cLB,hMB)
_(oHB,cLB)
var oNB=_mz(z,'cover-image',['class',47,'mode',1,'src',2],[],e,s,gg)
_(oHB,oNB)
var cOB=_n('cover-view')
_rz(z,cOB,'class',50,e,s,gg)
var oPB=_oz(z,51,e,s,gg)
_(cOB,oPB)
_(oHB,cOB)
_(xQ,oHB)
oR.wxXCkey=1
_(r,xQ)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx4_3()
var tSB=_n('view')
_rz(z,tSB,'class',0,e,s,gg)
var eTB=_mz(z,'image',['class',1,'mode',1,'src',2],[],e,s,gg)
_(tSB,eTB)
var bUB=_n('option')
_rz(z,bUB,'playBgm',4,e,s,gg)
_(tSB,bUB)
var oVB=_n('view')
_rz(z,oVB,'class',5,e,s,gg)
var xWB=_n('view')
_rz(z,xWB,'class',6,e,s,gg)
var oXB=_oz(z,7,e,s,gg)
_(xWB,oXB)
_(oVB,xWB)
var fYB=_n('view')
_rz(z,fYB,'class',8,e,s,gg)
var cZB=_oz(z,9,e,s,gg)
_(fYB,cZB)
_(oVB,fYB)
var h1B=_mz(z,'image',['class',10,'src',1],[],e,s,gg)
_(oVB,h1B)
var o2B=_n('view')
_rz(z,o2B,'class',12,e,s,gg)
var c3B=_oz(z,13,e,s,gg)
_(o2B,c3B)
_(oVB,o2B)
var o4B=_n('view')
_rz(z,o4B,'class',14,e,s,gg)
var l5B=_oz(z,15,e,s,gg)
_(o4B,l5B)
_(oVB,o4B)
var a6B=_n('view')
_rz(z,a6B,'class',16,e,s,gg)
var t7B=_oz(z,17,e,s,gg)
_(a6B,t7B)
_(oVB,a6B)
_(tSB,oVB)
var e8B=_n('view')
_rz(z,e8B,'class',18,e,s,gg)
var b9B=_n('view')
_rz(z,b9B,'class',19,e,s,gg)
var o0B=_v()
_(b9B,o0B)
if(_oz(z,20,e,s,gg)){o0B.wxVkey=1
var xAC=_mz(z,'button',['bindtap',21,'class',1,'style',2],[],e,s,gg)
var oBC=_oz(z,24,e,s,gg)
_(xAC,oBC)
_(o0B,xAC)
}
else{o0B.wxVkey=2
var fCC=_mz(z,'button',['bindtap',25,'class',1,'style',2],[],e,s,gg)
var cDC=_oz(z,28,e,s,gg)
_(fCC,cDC)
_(o0B,fCC)
}
o0B.wxXCkey=1
_(e8B,b9B)
var hEC=_mz(z,'button',['bindtap',29,'class',1,'style',2],[],e,s,gg)
var oFC=_oz(z,32,e,s,gg)
_(hEC,oFC)
_(e8B,hEC)
_(tSB,e8B)
var cGC=_mz(z,'image',['bindtap',33,'class',1,'mode',2,'src',3],[],e,s,gg)
_(tSB,cGC)
_(r,tSB)
var aRB=_v()
_(r,aRB)
if(_oz(z,37,e,s,gg)){aRB.wxVkey=1
var oHC=_mz(z,'view',['catchtouchmove',38,'class',1],[],e,s,gg)
var lIC=_mz(z,'image',['class',40,'mode',1,'src',2],[],e,s,gg)
_(oHC,lIC)
var aJC=_mz(z,'image',['bindtap',43,'class',1,'mode',2,'src',3],[],e,s,gg)
_(oHC,aJC)
var tKC=_n('view')
_rz(z,tKC,'class',47,e,s,gg)
var eLC=_n('view')
_rz(z,eLC,'style',48,e,s,gg)
var bMC=_oz(z,49,e,s,gg)
_(eLC,bMC)
_(tKC,eLC)
var oNC=_n('view')
_rz(z,oNC,'style',50,e,s,gg)
var xOC=_oz(z,51,e,s,gg)
_(oNC,xOC)
_(tKC,oNC)
_(oHC,tKC)
var oPC=_mz(z,'button',['bindtap',52,'class',1,'style',2],[],e,s,gg)
var fQC=_oz(z,55,e,s,gg)
_(oPC,fQC)
_(oHC,oPC)
_(aRB,oHC)
}
else if(_oz(z,56,e,s,gg)){aRB.wxVkey=2
var cRC=_mz(z,'view',['catchtouchmove',57,'class',1],[],e,s,gg)
var cUC=_mz(z,'image',['class',59,'mode',1,'src',2],[],e,s,gg)
_(cRC,cUC)
var hSC=_v()
_(cRC,hSC)
if(_oz(z,62,e,s,gg)){hSC.wxVkey=1
var oVC=_n('view')
_rz(z,oVC,'class',63,e,s,gg)
var lWC=_n('view')
_rz(z,lWC,'style',64,e,s,gg)
var aXC=_oz(z,65,e,s,gg)
_(lWC,aXC)
_(oVC,lWC)
var tYC=_n('view')
_rz(z,tYC,'style',66,e,s,gg)
var eZC=_oz(z,67,e,s,gg)
_(tYC,eZC)
_(oVC,tYC)
var b1C=_n('view')
_rz(z,b1C,'style',68,e,s,gg)
var o2C=_oz(z,69,e,s,gg)
_(b1C,o2C)
_(oVC,b1C)
_(hSC,oVC)
}
else if(_oz(z,70,e,s,gg)){hSC.wxVkey=2
var x3C=_n('view')
_rz(z,x3C,'class',71,e,s,gg)
var o4C=_n('view')
_rz(z,o4C,'style',72,e,s,gg)
var f5C=_oz(z,73,e,s,gg)
_(o4C,f5C)
_(x3C,o4C)
var c6C=_n('view')
_rz(z,c6C,'style',74,e,s,gg)
var h7C=_oz(z,75,e,s,gg)
_(c6C,h7C)
_(x3C,c6C)
var o8C=_n('view')
_rz(z,o8C,'style',76,e,s,gg)
var c9C=_oz(z,77,e,s,gg)
_(o8C,c9C)
_(x3C,o8C)
_(hSC,x3C)
}
else if(_oz(z,78,e,s,gg)){hSC.wxVkey=3
var o0C=_n('view')
_rz(z,o0C,'class',79,e,s,gg)
var lAD=_n('view')
_rz(z,lAD,'style',80,e,s,gg)
var aBD=_oz(z,81,e,s,gg)
_(lAD,aBD)
_(o0C,lAD)
var tCD=_n('view')
_rz(z,tCD,'style',82,e,s,gg)
var eDD=_oz(z,83,e,s,gg)
_(tCD,eDD)
_(o0C,tCD)
_(hSC,o0C)
}
else{hSC.wxVkey=4
var bED=_n('view')
_rz(z,bED,'class',84,e,s,gg)
var oFD=_n('view')
_rz(z,oFD,'style',85,e,s,gg)
var xGD=_oz(z,86,e,s,gg)
_(oFD,xGD)
_(bED,oFD)
var oHD=_n('view')
_rz(z,oHD,'style',87,e,s,gg)
var fID=_oz(z,88,e,s,gg)
_(oHD,fID)
_(bED,oHD)
_(hSC,bED)
}
var oTC=_v()
_(cRC,oTC)
if(_oz(z,89,e,s,gg)){oTC.wxVkey=1
var cJD=_mz(z,'button',['bindtap',90,'class',1,'style',2],[],e,s,gg)
var hKD=_oz(z,93,e,s,gg)
_(cJD,hKD)
_(oTC,cJD)
}
else{oTC.wxVkey=2
var oLD=_mz(z,'button',['bindtap',94,'class',1,'style',2],[],e,s,gg)
var cMD=_oz(z,97,e,s,gg)
_(oLD,cMD)
_(oTC,oLD)
}
hSC.wxXCkey=1
oTC.wxXCkey=1
_(aRB,cRC)
}
aRB.wxXCkey=1
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx4_4()
var lOD=_n('view')
_rz(z,lOD,'class',0,e,s,gg)
var aPD=_mz(z,'image',['class',1,'src',1,'style',2],[],e,s,gg)
_(lOD,aPD)
var tQD=_n('view')
_rz(z,tQD,'class',4,e,s,gg)
var eRD=_mz(z,'progress',['active',5,'activeColor',1,'backgroundColor',2,'borderRadius',3,'color',4,'percent',5,'strokeWidth',6],[],e,s,gg)
_(tQD,eRD)
_(lOD,tQD)
_(r,lOD)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx4_5()
var oTD=_n('view')
_rz(z,oTD,'class',0,e,s,gg)
var xUD=_mz(z,'image',['class',1,'mode',1,'src',2],[],e,s,gg)
_(oTD,xUD)
var oVD=_n('option')
_rz(z,oVD,'playBgm',4,e,s,gg)
_(oTD,oVD)
var fWD=_n('view')
_rz(z,fWD,'class',5,e,s,gg)
var cXD=_v()
_(fWD,cXD)
if(_oz(z,6,e,s,gg)){cXD.wxVkey=1
var hYD=_mz(z,'button',['bindgetphonenumber',7,'class',1,'openType',2],[],e,s,gg)
var oZD=_oz(z,10,e,s,gg)
_(hYD,oZD)
_(cXD,hYD)
}
else{cXD.wxVkey=2
var c1D=_mz(z,'button',['bindtap',11,'class',1],[],e,s,gg)
var o2D=_oz(z,13,e,s,gg)
_(c1D,o2D)
_(cXD,c1D)
}
var l3D=_n('view')
_rz(z,l3D,'class',14,e,s,gg)
var a4D=_v()
_(l3D,a4D)
if(_oz(z,15,e,s,gg)){a4D.wxVkey=1
var t5D=_mz(z,'button',['bindgetphonenumber',16,'class',1,'openType',2],[],e,s,gg)
var e6D=_oz(z,19,e,s,gg)
_(t5D,e6D)
_(a4D,t5D)
}
else{a4D.wxVkey=2
var b7D=_mz(z,'button',['bindtap',20,'class',1],[],e,s,gg)
var o8D=_oz(z,22,e,s,gg)
_(b7D,o8D)
_(a4D,b7D)
}
a4D.wxXCkey=1
_(fWD,l3D)
cXD.wxXCkey=1
_(oTD,fWD)
_(r,oTD)
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx4_6()
var o0D=_n('view')
_rz(z,o0D,'class',0,e,s,gg)
var fAE=_n('view')
_rz(z,fAE,'class',1,e,s,gg)
var cBE=_n('view')
_rz(z,cBE,'class',2,e,s,gg)
var hCE=_oz(z,3,e,s,gg)
_(cBE,hCE)
_(fAE,cBE)
var oDE=_n('view')
_rz(z,oDE,'class',4,e,s,gg)
var cEE=_oz(z,5,e,s,gg)
_(oDE,cEE)
_(fAE,oDE)
_(o0D,fAE)
var oFE=_n('view')
_rz(z,oFE,'class',6,e,s,gg)
var lGE=_n('view')
_rz(z,lGE,'class',7,e,s,gg)
var aHE=_n('view')
_rz(z,aHE,'class',8,e,s,gg)
var tIE=_mz(z,'image',['bindtap',9,'class',1,'src',2],[],e,s,gg)
_(aHE,tIE)
_(lGE,aHE)
var eJE=_n('view')
_rz(z,eJE,'class',12,e,s,gg)
var bKE=_mz(z,'swiper',['bindchange',13,'circular',1,'current',2,'duration',3,'nextMargin',4,'previousMargin',5,'vertical',6],[],e,s,gg)
var oLE=_v()
_(bKE,oLE)
var xME=function(fOE,oNE,cPE,gg){
var oRE=_n('swiper-item')
var cSE=_mz(z,'image',['class',22,'src',1],[],fOE,oNE,gg)
_(oRE,cSE)
_(cPE,oRE)
return cPE
}
oLE.wxXCkey=2
_2z(z,20,xME,e,s,gg,oLE,'item','index','*this')
_(eJE,bKE)
_(lGE,eJE)
var oTE=_n('view')
_rz(z,oTE,'class',24,e,s,gg)
var lUE=_mz(z,'image',['bindtap',25,'class',1,'src',2],[],e,s,gg)
_(oTE,lUE)
_(lGE,oTE)
_(oFE,lGE)
var aVE=_n('view')
_rz(z,aVE,'class',28,e,s,gg)
var tWE=_oz(z,29,e,s,gg)
_(aVE,tWE)
_(oFE,aVE)
_(o0D,oFE)
var eXE=_n('view')
_rz(z,eXE,'class',30,e,s,gg)
var bYE=_n('view')
_rz(z,bYE,'class',31,e,s,gg)
var oZE=_n('view')
_rz(z,oZE,'class',32,e,s,gg)
var x1E=_mz(z,'image',['bindtap',33,'class',1,'src',2],[],e,s,gg)
_(oZE,x1E)
_(bYE,oZE)
var o2E=_n('view')
_rz(z,o2E,'class',36,e,s,gg)
var f3E=_mz(z,'swiper',['bindchange',37,'circular',1,'current',2,'duration',3,'nextMargin',4,'previousMargin',5,'vertical',6],[],e,s,gg)
var c4E=_v()
_(f3E,c4E)
var h5E=function(c7E,o6E,o8E,gg){
var a0E=_n('swiper-item')
var tAF=_mz(z,'image',['class',46,'src',1],[],c7E,o6E,gg)
_(a0E,tAF)
_(o8E,a0E)
return o8E
}
c4E.wxXCkey=2
_2z(z,44,h5E,e,s,gg,c4E,'item','index','*this')
_(o2E,f3E)
_(bYE,o2E)
var eBF=_n('view')
_rz(z,eBF,'class',48,e,s,gg)
var bCF=_mz(z,'image',['bindtap',49,'class',1,'src',2],[],e,s,gg)
_(eBF,bCF)
_(bYE,eBF)
_(eXE,bYE)
var oDF=_n('view')
_rz(z,oDF,'class',52,e,s,gg)
var xEF=_oz(z,53,e,s,gg)
_(oDF,xEF)
_(eXE,oDF)
_(o0D,eXE)
var oFF=_n('view')
_rz(z,oFF,'class',54,e,s,gg)
var fGF=_mz(z,'button',['bindtap',55,'class',1],[],e,s,gg)
var cHF=_oz(z,57,e,s,gg)
_(fGF,cHF)
_(oFF,fGF)
_(o0D,oFF)
_(r,o0D)
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx4_7()
var oJF=_mz(z,'image',['class',0,'src',1],[],e,s,gg)
_(r,oJF)
var cKF=_n('view')
_rz(z,cKF,'class',2,e,s,gg)
var bQF=_n('option')
_rz(z,bQF,'playBgm',3,e,s,gg)
_(cKF,bQF)
var oRF=_n('view')
_rz(z,oRF,'class',4,e,s,gg)
var xSF=_n('text')
var oTF=_oz(z,5,e,s,gg)
_(xSF,oTF)
_(oRF,xSF)
_(cKF,oRF)
var oLF=_v()
_(cKF,oLF)
if(_oz(z,6,e,s,gg)){oLF.wxVkey=1
var fUF=_n('view')
_rz(z,fUF,'class',7,e,s,gg)
var cVF=_mz(z,'scroll-view',['bindscroll',8,'bindscrolltolower',1,'bindscrolltoupper',2,'scrollIntoView',3,'scrollTop',4,'scrollY',5,'style',6],[],e,s,gg)
var hWF=_v()
_(cVF,hWF)
var oXF=function(oZF,cYF,l1F,gg){
var t3F=_n('view')
_rz(z,t3F,'class',17,oZF,cYF,gg)
var e4F=_n('view')
_rz(z,e4F,'class',18,oZF,cYF,gg)
var b5F=_mz(z,'image',['class',19,'mode',1,'src',2],[],oZF,cYF,gg)
_(e4F,b5F)
_(t3F,e4F)
var o6F=_n('view')
_rz(z,o6F,'class',22,oZF,cYF,gg)
var x7F=_n('view')
_rz(z,x7F,'style',23,oZF,cYF,gg)
var o8F=_oz(z,24,oZF,cYF,gg)
_(x7F,o8F)
_(o6F,x7F)
var f9F=_n('view')
_rz(z,f9F,'style',25,oZF,cYF,gg)
var c0F=_n('view')
_rz(z,c0F,'style',26,oZF,cYF,gg)
var hAG=_oz(z,27,oZF,cYF,gg)
_(c0F,hAG)
_(f9F,c0F)
var oBG=_n('view')
_rz(z,oBG,'style',28,oZF,cYF,gg)
var cCG=_oz(z,29,oZF,cYF,gg)
_(oBG,cCG)
_(f9F,oBG)
_(o6F,f9F)
_(t3F,o6F)
var oDG=_n('view')
_rz(z,oDG,'class',30,oZF,cYF,gg)
var lEG=_v()
_(oDG,lEG)
if(_oz(z,31,oZF,cYF,gg)){lEG.wxVkey=1
var aFG=_mz(z,'button',['bindtap',32,'class',1],[],oZF,cYF,gg)
var tGG=_oz(z,34,oZF,cYF,gg)
_(aFG,tGG)
_(lEG,aFG)
}
lEG.wxXCkey=1
_(t3F,oDG)
_(l1F,t3F)
return l1F
}
hWF.wxXCkey=2
_2z(z,15,oXF,e,s,gg,hWF,'item','index','index')
_(fUF,cVF)
_(oLF,fUF)
}
else{oLF.wxVkey=2
var eHG=_n('view')
_rz(z,eHG,'style',35,e,s,gg)
var bIG=_oz(z,36,e,s,gg)
_(eHG,bIG)
_(oLF,eHG)
}
var lMF=_v()
_(cKF,lMF)
if(_oz(z,37,e,s,gg)){lMF.wxVkey=1
var oJG=_mz(z,'view',['catchtouchmove',38,'class',1],[],e,s,gg)
var xKG=_mz(z,'image',['class',40,'mode',1,'src',2],[],e,s,gg)
_(oJG,xKG)
var oLG=_mz(z,'image',['bindtap',43,'class',1,'mode',2,'src',3],[],e,s,gg)
_(oJG,oLG)
var fMG=_mz(z,'view',['class',47,'style',1],[],e,s,gg)
var cNG=_mz(z,'image',['class',49,'mode',1,'src',2],[],e,s,gg)
_(fMG,cNG)
var hOG=_n('view')
_rz(z,hOG,'style',52,e,s,gg)
var oPG=_oz(z,53,e,s,gg)
_(hOG,oPG)
_(fMG,hOG)
_(oJG,fMG)
var cQG=_n('view')
_rz(z,cQG,'class',54,e,s,gg)
var oRG=_mz(z,'view',['class',55,'style',1],[],e,s,gg)
var lSG=_oz(z,57,e,s,gg)
_(oRG,lSG)
_(cQG,oRG)
var aTG=_n('view')
_rz(z,aTG,'class',58,e,s,gg)
var tUG=_n('view')
_rz(z,tUG,'class',59,e,s,gg)
var eVG=_n('view')
_rz(z,eVG,'class',60,e,s,gg)
var bWG=_oz(z,61,e,s,gg)
_(eVG,bWG)
_(tUG,eVG)
var oXG=_mz(z,'input',['bindblur',62,'type',1,'value',2],[],e,s,gg)
_(tUG,oXG)
_(aTG,tUG)
var xYG=_n('view')
_rz(z,xYG,'class',65,e,s,gg)
var oZG=_n('view')
_rz(z,oZG,'class',66,e,s,gg)
var f1G=_oz(z,67,e,s,gg)
_(oZG,f1G)
_(xYG,oZG)
var c2G=_mz(z,'input',['bindblur',68,'type',1,'value',2],[],e,s,gg)
_(xYG,c2G)
_(aTG,xYG)
var h3G=_n('view')
_rz(z,h3G,'class',71,e,s,gg)
var o4G=_n('view')
_rz(z,o4G,'class',72,e,s,gg)
var c5G=_oz(z,73,e,s,gg)
_(o4G,c5G)
_(h3G,o4G)
var o6G=_mz(z,'picker',['bindchange',74,'customItem',1,'mode',2,'value',3],[],e,s,gg)
var l7G=_v()
_(o6G,l7G)
if(_oz(z,78,e,s,gg)){l7G.wxVkey=1
var t9G=_n('view')
_rz(z,t9G,'class',79,e,s,gg)
var e0G=_oz(z,80,e,s,gg)
_(t9G,e0G)
_(l7G,t9G)
}
var a8G=_v()
_(o6G,a8G)
if(_oz(z,81,e,s,gg)){a8G.wxVkey=1
var bAH=_n('view')
_rz(z,bAH,'class',82,e,s,gg)
var oBH=_oz(z,83,e,s,gg)
_(bAH,oBH)
_(a8G,bAH)
}
l7G.wxXCkey=1
a8G.wxXCkey=1
_(h3G,o6G)
_(aTG,h3G)
var xCH=_mz(z,'view',['class',84,'style',1],[],e,s,gg)
var oDH=_n('view')
_rz(z,oDH,'class',86,e,s,gg)
var fEH=_oz(z,87,e,s,gg)
_(oDH,fEH)
_(xCH,oDH)
var cFH=_mz(z,'textarea',['bindinput',88,'class',1,'type',2,'value',3],[],e,s,gg)
_(xCH,cFH)
_(aTG,xCH)
_(cQG,aTG)
_(oJG,cQG)
var hGH=_mz(z,'button',['bindtap',92,'class',1,'data-code',2],[],e,s,gg)
var oHH=_oz(z,95,e,s,gg)
_(hGH,oHH)
_(oJG,hGH)
_(lMF,oJG)
}
var aNF=_v()
_(cKF,aNF)
if(_oz(z,96,e,s,gg)){aNF.wxVkey=1
var cIH=_mz(z,'view',['catchtouchmove',97,'class',1],[],e,s,gg)
var oJH=_mz(z,'image',['class',99,'mode',1,'src',2],[],e,s,gg)
_(cIH,oJH)
var lKH=_mz(z,'image',['bindtap',102,'class',1,'mode',2,'src',3],[],e,s,gg)
_(cIH,lKH)
var aLH=_mz(z,'view',['class',106,'style',1],[],e,s,gg)
var tMH=_mz(z,'image',['class',108,'mode',1,'src',2],[],e,s,gg)
_(aLH,tMH)
var eNH=_n('view')
_rz(z,eNH,'style',111,e,s,gg)
var bOH=_oz(z,112,e,s,gg)
_(eNH,bOH)
_(aLH,eNH)
_(cIH,aLH)
var oPH=_n('view')
_rz(z,oPH,'class',113,e,s,gg)
var xQH=_n('view')
_rz(z,xQH,'class',114,e,s,gg)
var oRH=_n('text')
var fSH=_oz(z,115,e,s,gg)
_(oRH,fSH)
_(xQH,oRH)
var cTH=_n('text')
var hUH=_oz(z,116,e,s,gg)
_(cTH,hUH)
_(xQH,cTH)
var oVH=_n('text')
var cWH=_oz(z,117,e,s,gg)
_(oVH,cWH)
_(xQH,oVH)
_(oPH,xQH)
var oXH=_n('view')
_rz(z,oXH,'class',118,e,s,gg)
var lYH=_n('view')
_rz(z,lYH,'class',119,e,s,gg)
var aZH=_n('view')
_rz(z,aZH,'class',120,e,s,gg)
var t1H=_oz(z,121,e,s,gg)
_(aZH,t1H)
_(lYH,aZH)
var e2H=_n('view')
_rz(z,e2H,'class',122,e,s,gg)
var b3H=_oz(z,123,e,s,gg)
_(e2H,b3H)
_(lYH,e2H)
_(oXH,lYH)
var o4H=_n('view')
_rz(z,o4H,'class',124,e,s,gg)
var x5H=_n('view')
_rz(z,x5H,'class',125,e,s,gg)
var o6H=_oz(z,126,e,s,gg)
_(x5H,o6H)
_(o4H,x5H)
var f7H=_n('view')
_rz(z,f7H,'class',127,e,s,gg)
var c8H=_oz(z,128,e,s,gg)
_(f7H,c8H)
_(o4H,f7H)
_(oXH,o4H)
var h9H=_n('view')
_rz(z,h9H,'class',129,e,s,gg)
var o0H=_n('view')
_rz(z,o0H,'class',130,e,s,gg)
var cAI=_oz(z,131,e,s,gg)
_(o0H,cAI)
_(h9H,o0H)
var oBI=_n('view')
_rz(z,oBI,'class',132,e,s,gg)
var lCI=_oz(z,133,e,s,gg)
_(oBI,lCI)
_(h9H,oBI)
_(oXH,h9H)
_(oPH,oXH)
_(cIH,oPH)
_(aNF,cIH)
}
var tOF=_v()
_(cKF,tOF)
if(_oz(z,134,e,s,gg)){tOF.wxVkey=1
var aDI=_mz(z,'view',['catchtouchmove',135,'class',1],[],e,s,gg)
var tEI=_mz(z,'image',['class',137,'mode',1,'src',2],[],e,s,gg)
_(aDI,tEI)
var eFI=_mz(z,'image',['bindtap',140,'class',1,'mode',2,'src',3],[],e,s,gg)
_(aDI,eFI)
var bGI=_mz(z,'view',['class',144,'style',1],[],e,s,gg)
var oHI=_mz(z,'image',['class',146,'mode',1,'src',2],[],e,s,gg)
_(bGI,oHI)
var xII=_n('view')
_rz(z,xII,'style',149,e,s,gg)
var oJI=_oz(z,150,e,s,gg)
_(xII,oJI)
_(bGI,xII)
_(aDI,bGI)
var fKI=_n('view')
_rz(z,fKI,'class',151,e,s,gg)
var cLI=_mz(z,'view',['class',152,'style',1],[],e,s,gg)
var hMI=_oz(z,154,e,s,gg)
_(cLI,hMI)
_(fKI,cLI)
var oNI=_mz(z,'view',['class',155,'style',1],[],e,s,gg)
var cOI=_oz(z,157,e,s,gg)
_(oNI,cOI)
_(fKI,oNI)
var oPI=_n('view')
_rz(z,oPI,'class',158,e,s,gg)
var lQI=_n('view')
_rz(z,lQI,'class',159,e,s,gg)
var aRI=_n('view')
_rz(z,aRI,'class',160,e,s,gg)
var tSI=_oz(z,161,e,s,gg)
_(aRI,tSI)
_(lQI,aRI)
var eTI=_mz(z,'input',['bindblur',162,'type',1,'value',2],[],e,s,gg)
_(lQI,eTI)
_(oPI,lQI)
var bUI=_n('view')
_rz(z,bUI,'class',165,e,s,gg)
var oVI=_n('view')
_rz(z,oVI,'class',166,e,s,gg)
var xWI=_oz(z,167,e,s,gg)
_(oVI,xWI)
_(bUI,oVI)
var oXI=_mz(z,'input',['bindblur',168,'type',1,'value',2],[],e,s,gg)
_(bUI,oXI)
_(oPI,bUI)
_(fKI,oPI)
_(aDI,fKI)
var fYI=_mz(z,'button',['bindtap',171,'class',1,'data-code',2],[],e,s,gg)
var cZI=_oz(z,174,e,s,gg)
_(fYI,cZI)
_(aDI,fYI)
_(tOF,aDI)
}
var ePF=_v()
_(cKF,ePF)
if(_oz(z,175,e,s,gg)){ePF.wxVkey=1
var h1I=_mz(z,'view',['catchtouchmove',176,'class',1],[],e,s,gg)
var o2I=_mz(z,'image',['class',178,'mode',1,'src',2],[],e,s,gg)
_(h1I,o2I)
var c3I=_mz(z,'image',['bindtap',181,'class',1,'mode',2,'src',3],[],e,s,gg)
_(h1I,c3I)
var o4I=_mz(z,'view',['class',185,'style',1],[],e,s,gg)
var l5I=_mz(z,'image',['class',187,'mode',1,'src',2],[],e,s,gg)
_(o4I,l5I)
var a6I=_n('view')
_rz(z,a6I,'style',190,e,s,gg)
var t7I=_oz(z,191,e,s,gg)
_(a6I,t7I)
_(o4I,a6I)
_(h1I,o4I)
var e8I=_n('view')
_rz(z,e8I,'class',192,e,s,gg)
var b9I=_n('view')
_rz(z,b9I,'class',193,e,s,gg)
var o0I=_n('text')
var xAJ=_oz(z,194,e,s,gg)
_(o0I,xAJ)
_(b9I,o0I)
var oBJ=_n('text')
var fCJ=_oz(z,195,e,s,gg)
_(oBJ,fCJ)
_(b9I,oBJ)
var cDJ=_n('text')
var hEJ=_oz(z,196,e,s,gg)
_(cDJ,hEJ)
_(b9I,cDJ)
_(e8I,b9I)
var oFJ=_n('view')
_rz(z,oFJ,'class',197,e,s,gg)
var cGJ=_n('view')
_rz(z,cGJ,'class',198,e,s,gg)
var oHJ=_oz(z,199,e,s,gg)
_(cGJ,oHJ)
_(oFJ,cGJ)
var lIJ=_n('view')
_rz(z,lIJ,'class',200,e,s,gg)
var aJJ=_oz(z,201,e,s,gg)
_(lIJ,aJJ)
_(oFJ,lIJ)
_(e8I,oFJ)
_(h1I,e8I)
_(ePF,h1I)
}
oLF.wxXCkey=1
lMF.wxXCkey=1
aNF.wxXCkey=1
tOF.wxXCkey=1
ePF.wxXCkey=1
_(r,cKF)
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx4_8()
var eLJ=_n('view')
_rz(z,eLJ,'class',0,e,s,gg)
var bMJ=_mz(z,'image',['class',1,'src',1],[],e,s,gg)
_(eLJ,bMJ)
var oNJ=_n('option')
_rz(z,oNJ,'playBgm',3,e,s,gg)
_(eLJ,oNJ)
var xOJ=_n('view')
_rz(z,xOJ,'class',4,e,s,gg)
var oPJ=_mz(z,'image',['class',5,'mode',1,'src',2],[],e,s,gg)
_(xOJ,oPJ)
var fQJ=_n('view')
_rz(z,fQJ,'style',8,e,s,gg)
var cRJ=_oz(z,9,e,s,gg)
_(fQJ,cRJ)
_(xOJ,fQJ)
var hSJ=_n('view')
_rz(z,hSJ,'style',10,e,s,gg)
var oTJ=_n('view')
var cUJ=_oz(z,11,e,s,gg)
_(oTJ,cUJ)
_(hSJ,oTJ)
var oVJ=_mz(z,'view',['bindtap',12,'style',1],[],e,s,gg)
var lWJ=_oz(z,14,e,s,gg)
_(oVJ,lWJ)
_(hSJ,oVJ)
var aXJ=_n('view')
var tYJ=_oz(z,15,e,s,gg)
_(aXJ,tYJ)
_(hSJ,aXJ)
_(xOJ,hSJ)
_(eLJ,xOJ)
var eZJ=_n('view')
_rz(z,eZJ,'class',16,e,s,gg)
var b1J=_mz(z,'image',['class',17,'mode',1,'src',2],[],e,s,gg)
_(eZJ,b1J)
var o2J=_n('view')
_rz(z,o2J,'class',20,e,s,gg)
var x3J=_mz(z,'text',['class',21,'style',1],[],e,s,gg)
var o4J=_oz(z,23,e,s,gg)
_(x3J,o4J)
_(o2J,x3J)
var f5J=_mz(z,'text',['class',24,'style',1],[],e,s,gg)
var c6J=_oz(z,26,e,s,gg)
_(f5J,c6J)
_(o2J,f5J)
var h7J=_mz(z,'text',['class',27,'style',1],[],e,s,gg)
var o8J=_oz(z,29,e,s,gg)
_(h7J,o8J)
_(o2J,h7J)
_(eZJ,o2J)
var c9J=_n('view')
_rz(z,c9J,'class',30,e,s,gg)
var lAK=_mz(z,'scroll-view',['bindscroll',31,'bindscrolltolower',1,'bindscrolltoupper',2,'scrollIntoView',3,'scrollTop',4,'scrollY',5,'style',6],[],e,s,gg)
var aBK=_v()
_(lAK,aBK)
var tCK=function(bEK,eDK,oFK,gg){
var oHK=_n('view')
_rz(z,oHK,'class',40,bEK,eDK,gg)
var fIK=_v()
_(oHK,fIK)
if(_oz(z,41,bEK,eDK,gg)){fIK.wxVkey=1
var cMK=_n('view')
_rz(z,cMK,'class',42,bEK,eDK,gg)
var oNK=_mz(z,'image',['mode',43,'src',1,'style',2],[],bEK,eDK,gg)
_(cMK,oNK)
_(fIK,cMK)
}
var cJK=_v()
_(oHK,cJK)
if(_oz(z,46,bEK,eDK,gg)){cJK.wxVkey=1
var lOK=_n('view')
_rz(z,lOK,'class',47,bEK,eDK,gg)
var aPK=_mz(z,'image',['mode',48,'src',1,'style',2],[],bEK,eDK,gg)
_(lOK,aPK)
_(cJK,lOK)
}
var hKK=_v()
_(oHK,hKK)
if(_oz(z,51,bEK,eDK,gg)){hKK.wxVkey=1
var tQK=_n('view')
_rz(z,tQK,'class',52,bEK,eDK,gg)
var eRK=_mz(z,'image',['mode',53,'src',1,'style',2],[],bEK,eDK,gg)
_(tQK,eRK)
_(hKK,tQK)
}
var oLK=_v()
_(oHK,oLK)
if(_oz(z,56,bEK,eDK,gg)){oLK.wxVkey=1
var bSK=_n('view')
_rz(z,bSK,'class',57,bEK,eDK,gg)
var oTK=_oz(z,58,bEK,eDK,gg)
_(bSK,oTK)
_(oLK,bSK)
}
var xUK=_n('view')
_rz(z,xUK,'class',59,bEK,eDK,gg)
var oVK=_mz(z,'image',['class',60,'mode',1,'src',2],[],bEK,eDK,gg)
_(xUK,oVK)
_(oHK,xUK)
var fWK=_n('view')
_rz(z,fWK,'class',63,bEK,eDK,gg)
var cXK=_oz(z,64,bEK,eDK,gg)
_(fWK,cXK)
_(oHK,fWK)
var hYK=_n('view')
_rz(z,hYK,'class',65,bEK,eDK,gg)
var oZK=_oz(z,66,bEK,eDK,gg)
_(hYK,oZK)
var c1K=_mz(z,'image',['class',67,'mode',1,'src',2,'style',3],[],bEK,eDK,gg)
_(hYK,c1K)
_(oHK,hYK)
fIK.wxXCkey=1
cJK.wxXCkey=1
hKK.wxXCkey=1
oLK.wxXCkey=1
_(oFK,oHK)
return oFK
}
aBK.wxXCkey=2
_2z(z,38,tCK,e,s,gg,aBK,'item','index','index')
_(c9J,lAK)
var o2K=_n('view')
_rz(z,o2K,'class',71,e,s,gg)
_(c9J,o2K)
var o0J=_v()
_(c9J,o0J)
if(_oz(z,72,e,s,gg)){o0J.wxVkey=1
var l3K=_n('view')
_rz(z,l3K,'class',73,e,s,gg)
var a4K=_n('view')
_rz(z,a4K,'class',74,e,s,gg)
var t5K=_oz(z,75,e,s,gg)
_(a4K,t5K)
_(l3K,a4K)
var e6K=_n('view')
_rz(z,e6K,'class',76,e,s,gg)
var b7K=_mz(z,'image',['class',77,'mode',1,'src',2],[],e,s,gg)
_(e6K,b7K)
_(l3K,e6K)
var o8K=_n('view')
_rz(z,o8K,'class',80,e,s,gg)
var x9K=_oz(z,81,e,s,gg)
_(o8K,x9K)
_(l3K,o8K)
var o0K=_n('view')
_rz(z,o0K,'class',82,e,s,gg)
var fAL=_oz(z,83,e,s,gg)
_(o0K,fAL)
var cBL=_mz(z,'image',['class',84,'mode',1,'src',2,'style',3],[],e,s,gg)
_(o0K,cBL)
_(l3K,o0K)
_(o0J,l3K)
}
o0J.wxXCkey=1
_(eZJ,c9J)
var hCL=_n('view')
_rz(z,hCL,'class',88,e,s,gg)
var oDL=_v()
_(hCL,oDL)
if(_oz(z,89,e,s,gg)){oDL.wxVkey=1
var cEL=_n('view')
_rz(z,cEL,'style',90,e,s,gg)
var oFL=_oz(z,91,e,s,gg)
_(cEL,oFL)
_(oDL,cEL)
}
else if(_oz(z,92,e,s,gg)){oDL.wxVkey=2
var lGL=_n('view')
_rz(z,lGL,'style',93,e,s,gg)
var aHL=_oz(z,94,e,s,gg)
_(lGL,aHL)
_(oDL,lGL)
}
else if(_oz(z,95,e,s,gg)){oDL.wxVkey=3
var tIL=_n('view')
_rz(z,tIL,'style',96,e,s,gg)
var eJL=_oz(z,97,e,s,gg)
_(tIL,eJL)
_(oDL,tIL)
}
else if(_oz(z,98,e,s,gg)){oDL.wxVkey=4
var bKL=_n('view')
_rz(z,bKL,'style',99,e,s,gg)
var oLL=_oz(z,100,e,s,gg)
_(bKL,oLL)
_(oDL,bKL)
}
else if(_oz(z,101,e,s,gg)){oDL.wxVkey=5
var xML=_n('view')
_rz(z,xML,'style',102,e,s,gg)
var oNL=_oz(z,103,e,s,gg)
_(xML,oNL)
_(oDL,xML)
}
else{oDL.wxVkey=6
var fOL=_n('view')
_rz(z,fOL,'style',104,e,s,gg)
var cPL=_oz(z,105,e,s,gg)
_(fOL,cPL)
_(oDL,fOL)
}
oDL.wxXCkey=1
_(eZJ,hCL)
_(eLJ,eZJ)
var hQL=_n('view')
_rz(z,hQL,'class',106,e,s,gg)
var oRL=_mz(z,'button',['bindtap',107,'class',1,'style',2],[],e,s,gg)
var cSL=_oz(z,110,e,s,gg)
_(oRL,cSL)
_(hQL,oRL)
_(eLJ,hQL)
var oTL=_n('view')
_rz(z,oTL,'class',111,e,s,gg)
var aVL=_n('view')
_rz(z,aVL,'class',112,e,s,gg)
var tWL=_n('text')
var eXL=_oz(z,113,e,s,gg)
_(tWL,eXL)
_(aVL,tWL)
_(oTL,aVL)
var lUL=_v()
_(oTL,lUL)
if(_oz(z,114,e,s,gg)){lUL.wxVkey=1
var bYL=_mz(z,'scroll-view',['bindscroll',115,'bindscrolltolower',1,'bindscrolltoupper',2,'scrollIntoView',3,'scrollTop',4,'scrollY',5,'style',6],[],e,s,gg)
var oZL=_n('view')
_rz(z,oZL,'class',122,e,s,gg)
var x1L=_v()
_(oZL,x1L)
var o2L=function(c4L,f3L,h5L,gg){
var c7L=_n('view')
_rz(z,c7L,'class',125,c4L,f3L,gg)
var o8L=_n('view')
_rz(z,o8L,'class',126,c4L,f3L,gg)
var l9L=_mz(z,'image',['class',127,'mode',1,'src',2],[],c4L,f3L,gg)
_(o8L,l9L)
_(c7L,o8L)
var a0L=_n('view')
_rz(z,a0L,'class',130,c4L,f3L,gg)
var tAM=_n('view')
_rz(z,tAM,'style',131,c4L,f3L,gg)
var eBM=_oz(z,132,c4L,f3L,gg)
_(tAM,eBM)
_(a0L,tAM)
var bCM=_n('view')
_rz(z,bCM,'style',133,c4L,f3L,gg)
var oDM=_oz(z,134,c4L,f3L,gg)
_(bCM,oDM)
_(a0L,bCM)
_(c7L,a0L)
var xEM=_n('view')
_rz(z,xEM,'class',135,c4L,f3L,gg)
var oFM=_oz(z,136,c4L,f3L,gg)
_(xEM,oFM)
var fGM=_mz(z,'image',['mode',137,'src',1,'style',2],[],c4L,f3L,gg)
_(xEM,fGM)
_(c7L,xEM)
_(h5L,c7L)
return h5L
}
x1L.wxXCkey=2
_2z(z,123,o2L,e,s,gg,x1L,'item','index','index')
_(bYL,oZL)
_(lUL,bYL)
}
else{lUL.wxVkey=2
var cHM=_n('view')
_rz(z,cHM,'style',140,e,s,gg)
var hIM=_oz(z,141,e,s,gg)
_(cHM,hIM)
_(lUL,cHM)
}
lUL.wxXCkey=1
_(eLJ,oTL)
_(r,eLJ)
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx4_9()
var oLM=_n('view')
_rz(z,oLM,'class',0,e,s,gg)
var aNM=_mz(z,'image',['class',1,'src',1],[],e,s,gg)
_(oLM,aNM)
var tOM=_n('option')
_rz(z,tOM,'playBgm',3,e,s,gg)
_(oLM,tOM)
var ePM=_n('view')
_rz(z,ePM,'class',4,e,s,gg)
var bQM=_mz(z,'image',['class',5,'mode',1,'src',2,'style',3],[],e,s,gg)
_(ePM,bQM)
var oRM=_n('view')
_rz(z,oRM,'class',9,e,s,gg)
var xSM=_n('view')
_rz(z,xSM,'style',10,e,s,gg)
var oTM=_oz(z,11,e,s,gg)
_(xSM,oTM)
_(oRM,xSM)
var fUM=_n('view')
_rz(z,fUM,'style',12,e,s,gg)
var cVM=_oz(z,13,e,s,gg)
_(fUM,cVM)
_(oRM,fUM)
var hWM=_n('view')
_rz(z,hWM,'style',14,e,s,gg)
var oXM=_oz(z,15,e,s,gg)
_(hWM,oXM)
_(oRM,hWM)
_(ePM,oRM)
_(oLM,ePM)
var cYM=_n('view')
_rz(z,cYM,'class',16,e,s,gg)
var oZM=_n('view')
_rz(z,oZM,'class',17,e,s,gg)
var l1M=_mz(z,'image',['mode',18,'src',1,'style',2],[],e,s,gg)
_(oZM,l1M)
_(cYM,oZM)
var a2M=_n('view')
_rz(z,a2M,'class',21,e,s,gg)
var t3M=_oz(z,22,e,s,gg)
_(a2M,t3M)
_(cYM,a2M)
var e4M=_mz(z,'image',['class',23,'mode',1,'src',2],[],e,s,gg)
_(cYM,e4M)
_(oLM,cYM)
var lMM=_v()
_(oLM,lMM)
if(_oz(z,26,e,s,gg)){lMM.wxVkey=1
var b5M=_mz(z,'button',['bindgetphonenumber',27,'class',1,'openType',2,'style',3],[],e,s,gg)
var o6M=_oz(z,31,e,s,gg)
_(b5M,o6M)
_(lMM,b5M)
}
else if(_oz(z,32,e,s,gg)){lMM.wxVkey=2
var x7M=_mz(z,'button',['bind:getuserinfo',33,'bindtap',1,'class',2,'openType',3,'style',4],[],e,s,gg)
var o8M=_oz(z,38,e,s,gg)
_(x7M,o8M)
_(lMM,x7M)
}
else{lMM.wxVkey=3
var f9M=_mz(z,'button',['bindtap',39,'class',1,'style',2],[],e,s,gg)
var c0M=_oz(z,42,e,s,gg)
_(f9M,c0M)
_(lMM,f9M)
}
lMM.wxXCkey=1
_(r,oLM)
var cKM=_v()
_(r,cKM)
if(_oz(z,43,e,s,gg)){cKM.wxVkey=1
var hAN=_mz(z,'view',['catchtouchmove',44,'class',1],[],e,s,gg)
var oBN=_mz(z,'image',['class',46,'mode',1,'src',2],[],e,s,gg)
_(hAN,oBN)
var cCN=_n('view')
_rz(z,cCN,'class',49,e,s,gg)
var oDN=_n('view')
_rz(z,oDN,'style',50,e,s,gg)
var lEN=_oz(z,51,e,s,gg)
_(oDN,lEN)
_(cCN,oDN)
var aFN=_n('view')
_rz(z,aFN,'style',52,e,s,gg)
var eHN=_oz(z,53,e,s,gg)
_(aFN,eHN)
var tGN=_v()
_(aFN,tGN)
if(_oz(z,54,e,s,gg)){tGN.wxVkey=1
var bIN=_n('text')
var oJN=_oz(z,55,e,s,gg)
_(bIN,oJN)
_(tGN,bIN)
}
tGN.wxXCkey=1
_(cCN,aFN)
var xKN=_n('view')
_rz(z,xKN,'style',56,e,s,gg)
var oLN=_oz(z,57,e,s,gg)
_(xKN,oLN)
_(cCN,xKN)
var fMN=_n('view')
_rz(z,fMN,'style',58,e,s,gg)
var cNN=_oz(z,59,e,s,gg)
_(fMN,cNN)
_(cCN,fMN)
_(hAN,cCN)
var hON=_mz(z,'button',['bindtap',60,'class',1,'style',2],[],e,s,gg)
var oPN=_oz(z,63,e,s,gg)
_(hON,oPN)
_(hAN,hON)
var cQN=_mz(z,'button',['bindtap',64,'class',1,'style',2],[],e,s,gg)
var oRN=_oz(z,67,e,s,gg)
_(cQN,oRN)
_(hAN,cQN)
_(cKM,hAN)
}
else if(_oz(z,68,e,s,gg)){cKM.wxVkey=2
var lSN=_mz(z,'view',['catchtouchmove',69,'class',1],[],e,s,gg)
var eVN=_mz(z,'image',['class',71,'mode',1,'src',2],[],e,s,gg)
_(lSN,eVN)
var aTN=_v()
_(lSN,aTN)
if(_oz(z,74,e,s,gg)){aTN.wxVkey=1
var bWN=_n('view')
_rz(z,bWN,'class',75,e,s,gg)
var oZN=_n('view')
_rz(z,oZN,'style',76,e,s,gg)
var f1N=_oz(z,77,e,s,gg)
_(oZN,f1N)
_(bWN,oZN)
var oXN=_v()
_(bWN,oXN)
if(_oz(z,78,e,s,gg)){oXN.wxVkey=1
var c2N=_n('view')
var h3N=_n('view')
_rz(z,h3N,'style',79,e,s,gg)
var o4N=_oz(z,80,e,s,gg)
_(h3N,o4N)
_(c2N,h3N)
_(oXN,c2N)
}
var xYN=_v()
_(bWN,xYN)
if(_oz(z,81,e,s,gg)){xYN.wxVkey=1
var c5N=_n('view')
var o6N=_n('view')
_rz(z,o6N,'style',82,e,s,gg)
var l7N=_oz(z,83,e,s,gg)
_(o6N,l7N)
_(c5N,o6N)
_(xYN,c5N)
}
var a8N=_n('view')
_rz(z,a8N,'style',84,e,s,gg)
var t9N=_oz(z,85,e,s,gg)
_(a8N,t9N)
_(bWN,a8N)
var e0N=_n('view')
_rz(z,e0N,'style',86,e,s,gg)
var bAO=_oz(z,87,e,s,gg)
_(e0N,bAO)
_(bWN,e0N)
oXN.wxXCkey=1
xYN.wxXCkey=1
_(aTN,bWN)
}
else{aTN.wxVkey=2
var oBO=_n('view')
_rz(z,oBO,'class',88,e,s,gg)
var xCO=_n('view')
_rz(z,xCO,'style',89,e,s,gg)
var oDO=_oz(z,90,e,s,gg)
_(xCO,oDO)
_(oBO,xCO)
var fEO=_n('view')
_rz(z,fEO,'style',91,e,s,gg)
var cFO=_oz(z,92,e,s,gg)
_(fEO,cFO)
_(oBO,fEO)
var hGO=_n('view')
_rz(z,hGO,'style',93,e,s,gg)
var oHO=_oz(z,94,e,s,gg)
_(hGO,oHO)
_(oBO,hGO)
_(aTN,oBO)
}
var tUN=_v()
_(lSN,tUN)
if(_oz(z,95,e,s,gg)){tUN.wxVkey=1
var cIO=_mz(z,'button',['bindtap',96,'class',1,'style',2],[],e,s,gg)
var oJO=_oz(z,99,e,s,gg)
_(cIO,oJO)
_(tUN,cIO)
}
else{tUN.wxVkey=2
var lKO=_mz(z,'button',['bindtap',100,'class',1,'style',2],[],e,s,gg)
var aLO=_oz(z,103,e,s,gg)
_(lKO,aLO)
_(tUN,lKO)
}
aTN.wxXCkey=1
tUN.wxXCkey=1
_(cKM,lSN)
}
cKM.wxXCkey=1
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx4_10()
var eNO=_n('view')
_rz(z,eNO,'class',0,e,s,gg)
var bOO=_mz(z,'image',['class',1,'src',1,'style',2],[],e,s,gg)
_(eNO,bOO)
var oPO=_n('view')
_rz(z,oPO,'class',4,e,s,gg)
var xQO=_mz(z,'progress',['active',5,'activeColor',1,'backgroundColor',2,'borderRadius',3,'color',4,'percent',5,'strokeWidth',6],[],e,s,gg)
_(oPO,xQO)
_(eNO,oPO)
_(r,eNO)
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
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
setCssToHead(["[is\x3d\x22@vant/weapp/dist/icon/index\x22]{-webkit-align-items:center;align-items:center;display:-webkit-inline-flex;display:inline-flex;-webkit-justify-content:center;justify-content:center}\n[is\x3d\x22@vant/weapp/dist/loading/index\x22]{font-size:0;line-height:1}\n[is\x3d\x22@vant/weapp/dist/tab/index\x22]{-webkit-flex-shrink:0;flex-shrink:0;width:100%}\n",])();setCssToHead([],undefined,{path:"./packages/tennis-game/app.wxss"})(); 
     		__wxAppCode__['packages/tennis-game/components/option/index.wxss'] = setCssToHead([".",[1],"option{align-items:center;display:flex;flex-direction:row;height:",[0,52],";margin-top:",[0,20],";position:absolute;right:0;top:0;z-index:1}\n.",[1],"rules{width:",[0,100],"}\n.",[1],"music,.",[1],"rules{margin-right:",[0,30],"}\n.",[1],"music{width:",[0,51],"}\n.",[1],"rotate{-webkit-animation:rotating 5s linear infinite;animation:rotating 5s linear infinite}\n@-webkit-keyframes rotating{0%{-webkit-transform:rotate(0)}\nto{-webkit-transform:rotate(1turn)}\n}@keyframes rotating{0%{transform:rotate(0)}\nto{transform:rotate(1turn)}\n}.",[1],"modal-rule{align-items:center;background-color:rgba(0,0,0,.85);bottom:0;display:flex;flex-direction:column;height:100%;justify-content:center;left:0;margin:0 auto;position:fixed;right:0;top:0;width:100%;z-index:3}\n.",[1],"modal-rulebg{background-size:100% 100%;height:",[0,914],";margin:0 auto;opacity:1;width:",[0,691],";z-index:4}\n.",[1],"rule-content{height:",[0,560],";margin-top:",[0,280],";position:absolute;top:",[0,0],";width:100%;z-index:6}\n.",[1],"rule-content-container-text{color:#1d2b74;display:block;font-size:",[0,24],";margin:0 ",[0,64],"}\n.",[1],"show-rule{flex-direction:column;justify-content:flex-start;line-height:",[0,40],";position:relative;width:",[0,691],"}\n.",[1],"btn-3,.",[1],"show-rule{align-items:center;display:flex;z-index:5}\n.",[1],"btn-3{border:",[0,5]," solid #fff;border-radius:",[0,50],";color:#fff;font-size:",[0,35],";height:",[0,90],";justify-content:center;margin-top:",[0,40],"}\n",],undefined,{path:"./packages/tennis-game/components/option/index.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/tennis-game/components/option/index.wxml'] = [ $gwx4, './packages/tennis-game/components/option/index.wxml' ];
		else __wxAppCode__['packages/tennis-game/components/option/index.wxml'] = $gwx4( './packages/tennis-game/components/option/index.wxml' );
				__wxAppCode__['packages/tennis-game/pages/game/game.wxss'] = setCssToHead([".",[1],"container-game{height:100vh;position:relative}\n.",[1],"bg{height:100vh;width:100%;z-index:-10}\n.",[1],"bg,.",[1],"btn-wrap,.",[1],"canvas{position:absolute}\n.",[1],"btn-wrap{bottom:50px;width:100%}\n.",[1],"btn-wrap-flex{display:flex;justify-content:space-around}\n.",[1],"btn{background-color:initial}\n.",[1],"btnImg{height:",[0,190],";width:",[0,190],"}\n.",[1],"mask{background-color:rgba(0,0,0,.8);height:100%;left:0;position:fixed;top:0;width:100%;z-index:99}\n.",[1],"mask-begin{align-items:center;display:flex;flex-flow:column;height:100%;justify-content:center}\n.",[1],"Modal-wrap{height:",[0,610],";position:relative}\n.",[1],"Modal{height:",[0,456],";width:",[0,504],"}\n.",[1],"Modal-btn{background:#db0025;border:",[0,3]," solid #fff;border-radius:",[0,45],";color:#fff;margin-top:",[0,30],";width:",[0,329],"}\n.",[1],"Modal-text{color:#1d2b74;font-size:",[0,34],";position:absolute;text-align:center;top:45%;width:100%}\n.",[1],"count{align-items:center;display:flex;height:100%;justify-content:center;width:100%}\n.",[1],"count-img{height:",[0,200],";width:",[0,200],"}\n.",[1],"text1{color:#fff;font-size:",[0,100],";font-weight:700;left:50%;top:50%;transform:translate(-50%,-50%)}\n.",[1],"hit,.",[1],"text1{position:absolute}\n.",[1],"hit{height:300px;top:",[0,700],";width:100px}\n.",[1],"over-con{font-size:",[0,82.5],";font-weight:700;top:",[0,299],"}\n.",[1],"over-con,.",[1],"over-text1{color:#fff;position:absolute;text-align:center;width:100%}\n.",[1],"over-text1{font-size:",[0,36.2],";top:",[0,397],"}\n.",[1],"over-text2{color:#5c2205;font-size:",[0,94.4],";font-weight:700;top:",[0,600],"}\n.",[1],"over-text2,.",[1],"over-text3{left:50%;position:absolute;transform:translate(-50%)}\n.",[1],"over-text3{color:#5c2105;font-size:",[0,26],";top:",[0,700],"}\n.",[1],"over-text4{top:",[0,830],";width:",[0,294],"}\n.",[1],"over-text4,.",[1],"over-text5{background-color:hsla(0,0%,100%,.2);border-radius:",[0,23],";color:#ffc625;font-size:",[0,30],";height:",[0,46],";left:50%;line-height:",[0,46],";position:absolute;text-align:center;transform:translate(-50%)}\n.",[1],"over-text5{top:",[0,890],";width:",[0,265],"}\n.",[1],"medal{height:",[0,882],";left:0;position:absolute;top:",[0,74],";width:",[0,750],"}\n.",[1],"image-parent{height:",[0,110],";position:relative;top:",[0,30],"}\n.",[1],"score-image{width:",[0,404],"}\n.",[1],"score,.",[1],"score-image{bottom:",[0,0],";height:",[0,72],";position:absolute}\n.",[1],"score{color:#fff;font-size:",[0,34],";left:",[0,137],";line-height:",[0,72],"}\n.",[1],"clock-image{height:",[0,36],";position:absolute;right:",[0,113],";top:",[0,57],";width:",[0,36],"}\n.",[1],"time{bottom:",[0,0],";color:#fff;font-size:",[0,26],";height:",[0,72],";line-height:",[0,72],";position:absolute;right:",[0,51],"}\n.",[1],"user-header{border:3px solid #fff;border-radius:100%;bottom:",[0,17],";display:block;height:",[0,80],";left:",[0,46],";overflow:hidden;position:absolute;width:",[0,80],"}\n",],undefined,{path:"./packages/tennis-game/pages/game/game.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/tennis-game/pages/game/game.wxml'] = [ $gwx4, './packages/tennis-game/pages/game/game.wxml' ];
		else __wxAppCode__['packages/tennis-game/pages/game/game.wxml'] = $gwx4( './packages/tennis-game/pages/game/game.wxml' );
				__wxAppCode__['packages/tennis-game/pages/game_result/game_result.wxss'] = setCssToHead(["body{width:100%}\n.",[1],"container{flex-direction:column;height:100vh;justify-content:space-around;margin:0 auto;padding:0}\n.",[1],"container,.",[1],"option{align-items:center;display:flex;width:100%}\n.",[1],"option{flex-direction:row;justify-content:flex-end;z-index:1}\n.",[1],"rules{height:",[0,48],";margin-right:",[0,30],";width:",[0,100],"}\n.",[1],"bg{background-size:100% 100%;height:100%;position:absolute;width:100%;z-index:0}\n.",[1],"header{align-items:center;display:flex;flex-direction:column;justify-content:flex-start;width:100%;z-index:1}\n.",[1],"icon{height:",[0,258],";width:",[0,200],"}\n.",[1],"score{margin-top:",[0,-160],";text-align:center;width:100%}\n.",[1],"detail{align-items:center;color:#ffc625;display:flex;flex-direction:row;justify-content:space-around;margin-top:",[0,60],";width:100%}\n.",[1],"detail-item{border-radius:",[0,98],";font-size:",[0,32],";padding:",[0,5]," ",[0,13],";text-align:center}\n.",[1],"prize{align-items:center;background-color:#fff;border:",[0,5]," solid #4457b4;border-radius:",[0,10],";display:flex;flex-direction:column;justify-content:flex-start;width:",[0,650],";z-index:1}\n[dir\x3dltr] .",[1],"ranking{text-align:right}\n[dir\x3drtl] .",[1],"ranking{text-align:left}\n.",[1],"ranking{display:flex;flex-direction:column;width:100%}\n.",[1],"rank-icon{display:flex;justify-content:flex-end}\n.",[1],"diamond{height:",[0,50],";width:",[0,154],"}\n.",[1],"prize-pic{height:",[0,320],";margin-top:",[0,30],";width:",[0,580],"}\n.",[1],"tip{color:#626162;font-size:",[0,22],";margin:",[0,14]," 0}\n.",[1],"title{color:#00239c;font-size:",[0,40],";font-weight:700;margin:",[0,30]," 0 ",[0,10],"}\n.",[1],"btn-1{bottom:",[0,107],";display:flex;flex-direction:column;height:",[0,216],";justify-content:space-between;position:fixed;width:",[0,483],";z-index:1}\n.",[1],"btn-2{display:flex;flex-direction:row;width:100%}\n.",[1],"bottom-1{background-color:initial;padding:",[0,0],"}\n.",[1],"bottom-1,.",[1],"bottom-2{align-items:center;border:",[0,5]," solid #fff;border-radius:",[0,98],";display:flex;font-size:",[0,40],";justify-content:center}\n.",[1],"bottom-2{background-color:#2f3c82;color:#fff;padding:",[0,2],"}\n.",[1],"btn_prize{position:absolute;right:",[0,30],";top:",[0,90],";width:",[0,51],"}\n.",[1],"shareIcon{height:",[0,40],";margin-bottom:",[0,-55],";margin-left:",[0,400],";width:",[0,120],";z-index:1}\n.",[1],"modal{background-color:rgba(0,0,0,.85);bottom:0;display:flex;flex-direction:column;height:100%;left:0;margin:0 auto;position:fixed;right:0;top:0;width:100%;z-index:3}\n.",[1],"modal-bg{background-size:100% 100%;height:",[0,578],";margin:",[0,200]," auto 0;opacity:1;width:",[0,550],";z-index:4}\n.",[1],"modal-x{height:",[0,70],";margin-left:",[0,600],";margin-top:",[0,290],";position:fixed;width:",[0,70],";z-index:6}\n.",[1],"show{flex-direction:column;margin:",[0,490]," auto 0;position:fixed;width:100%}\n.",[1],"btn-3,.",[1],"show{align-items:center;display:flex;justify-content:center;z-index:5}\n.",[1],"btn-3{border:",[0,5]," solid #fff;border-radius:",[0,50],";color:#fff;font-size:",[0,35],";height:",[0,90],";margin-top:",[0,40],"}\n.",[1],"modal-rule{align-items:center;background-color:rgba(0,0,0,.85);bottom:0;display:flex;flex-direction:column;height:100%;justify-content:center;left:0;margin:0 auto;position:fixed;right:0;top:0;width:100%;z-index:3}\n.",[1],"modal-rulebg{background-size:100% 100%;height:",[0,914],";margin:0 auto;opacity:1;width:",[0,691],";z-index:4}\n.",[1],"rule-content{height:",[0,560],";margin-top:",[0,280],";position:absolute;top:",[0,0],";width:100%;z-index:6}\n.",[1],"rule-content-container-text{color:#1d2b74;display:block;font-size:",[0,24],";margin:0 ",[0,64],"}\n.",[1],"show-rule{align-items:center;display:flex;flex-direction:column;justify-content:flex-start;line-height:",[0,40],";position:relative;width:",[0,691],";z-index:5}\n.",[1],"text-prize{color:#fff;font-size:",[0,22],";z-index:1}\n.",[1],"mask{background-color:rgba(0,0,0,.8);height:100%;left:0;position:fixed;top:0;width:100%}\n.",[1],"over-con{font-size:",[0,82.5],";font-weight:700;top:",[0,299],"}\n.",[1],"over-con,.",[1],"over-text1{color:#fff;position:absolute;text-align:center;width:100%}\n.",[1],"over-text1{font-size:",[0,36.2],";top:",[0,397],"}\n.",[1],"over-text2{color:#5c2205;font-size:",[0,94.4],";font-weight:700;top:",[0,600],"}\n.",[1],"over-text2,.",[1],"over-text3{left:50%;position:absolute;transform:translate(-50%)}\n.",[1],"over-text3{color:#5c2105;font-size:",[0,26],";top:",[0,700],"}\n.",[1],"over-text4{top:",[0,830],";width:",[0,294],"}\n.",[1],"over-text4,.",[1],"over-text5{background-color:hsla(0,0%,100%,.2);border-radius:",[0,23],";color:#ffc625;font-size:",[0,30],";height:",[0,46],";left:50%;line-height:",[0,46],";position:absolute;text-align:center;transform:translate(-50%)}\n.",[1],"over-text5{top:",[0,890],";width:",[0,265],"}\n.",[1],"medal{height:",[0,882],";left:0;position:absolute;top:",[0,74],";width:",[0,750],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packages/tennis-game/pages/game_result/game_result.wxss:1:1002)",{path:"./packages/tennis-game/pages/game_result/game_result.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/tennis-game/pages/game_result/game_result.wxml'] = [ $gwx4, './packages/tennis-game/pages/game_result/game_result.wxml' ];
		else __wxAppCode__['packages/tennis-game/pages/game_result/game_result.wxml'] = $gwx4( './packages/tennis-game/pages/game_result/game_result.wxml' );
				__wxAppCode__['packages/tennis-game/pages/loading/loading.wxss'] = setCssToHead(["body{background:#2f3c82;height:100%;width:100%}\n.",[1],"container{align-items:center;box-sizing:border-box;display:flex;flex-direction:column;height:100%;justify-content:center;padding:",[0,200]," 0}\n.",[1],"progress{width:",[0,200],"}\n.",[1],"text{font-size:large;text-align:center}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packages/tennis-game/pages/loading/loading.wxss:1:1)",{path:"./packages/tennis-game/pages/loading/loading.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/tennis-game/pages/loading/loading.wxml'] = [ $gwx4, './packages/tennis-game/pages/loading/loading.wxml' ];
		else __wxAppCode__['packages/tennis-game/pages/loading/loading.wxml'] = $gwx4( './packages/tennis-game/pages/loading/loading.wxml' );
				__wxAppCode__['packages/tennis-game/pages/logging/logging.wxss'] = setCssToHead([".",[1],"container,body{height:100%;width:100%}\n.",[1],"container{align-items:center;background-color:#5d8cad;background-image:url(https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/tennis/logging/bg_tennis.jpg);background-position:top;background-repeat:no-repeat;background-size:100%;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;margin:0 auto;padding:",[0,200]," 0}\n.",[1],"bg{background-size:100% 100%;height:100%;top:0;width:100%;z-index:-1}\n.",[1],"bg,.",[1],"btn-1{position:fixed}\n.",[1],"btn-1{bottom:",[0,107],";display:flex;flex-direction:column;width:",[0,445],"}\n.",[1],"bottom-1{background:#fff;border:",[0,3]," solid #2f3c82;border-radius:",[0,45],";color:#2f3c82;font-size:",[0,35],";font-weight:700;height:",[0,93],";line-height:",[0,87],";margin:0;padding:0;width:",[0,445],"}\n.",[1],"btn-2{display:flex;justify-content:space-between;margin-top:",[0,30],";width:100%}\n.",[1],"bottom-2{background-color:#fff;border:",[0,3]," solid #2f3c82;border-radius:",[0,45],";color:#2f3c82;font-size:",[0,35],";font-weight:700;height:",[0,93],";line-height:",[0,87],";margin:0;padding:0;width:",[0,445],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packages/tennis-game/pages/logging/logging.wxss:1:12)",{path:"./packages/tennis-game/pages/logging/logging.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/tennis-game/pages/logging/logging.wxml'] = [ $gwx4, './packages/tennis-game/pages/logging/logging.wxml' ];
		else __wxAppCode__['packages/tennis-game/pages/logging/logging.wxml'] = $gwx4( './packages/tennis-game/pages/logging/logging.wxml' );
				__wxAppCode__['packages/tennis-game/pages/prepare/prepare.wxss'] = setCssToHead([".",[1],"container-game{background-color:#2f3c82;display:flex;flex-flow:column;height:100vh;justify-content:space-around}\n.",[1],"text-top{font-size:",[0,28],";height:",[0,27],"}\n.",[1],"text-bottom,.",[1],"text-top{color:#fff;text-align:center;width:100%}\n.",[1],"text-bottom{font-size:",[0,40],";height:",[0,39],";margin-top:",[0,28],"}\n.",[1],"top-container{width:100%}\n.",[1],"site{display:flex;justify-content:center}\n.",[1],"site-name{color:#fff;font-size:",[0,33],";height:",[0,32],";margin-top:",[0,43],";text-align:center;width:100%}\n.",[1],"siteImg{height:",[0,250],";width:",[0,460],"}\n.",[1],"btnWrap-top-left,.",[1],"btnWrap-top-right{align-items:center;display:flex}\n.",[1],"bottom-container{width:100%}\n.",[1],"ai{display:flex;justify-content:center}\n.",[1],"ai-name{color:#fff;font-size:",[0,33],";height:",[0,32],";margin-top:",[0,48],";text-align:center;width:100%}\n.",[1],"btnWrap-bottom-left{align-items:center;display:flex;margin-right:",[0,70],"}\n.",[1],"btnWrap-bottom-right{align-items:center;display:flex;margin-left:",[0,95],"}\n.",[1],"btn{background-color:initial}\n.",[1],"btnImg{height:",[0,74],";width:",[0,74],"}\n.",[1],"aiImg{height:",[0,300],";width:",[0,300],"}\n.",[1],"btn-confirm,.",[1],"btn-confirm-warp{justify-content:center}\n.",[1],"btn-confirm{align-items:center;background:#db0025;border:",[0,3]," solid #fff;border-radius:",[0,45],";color:#fff;display:flex;width:",[0,445],"}\n",],undefined,{path:"./packages/tennis-game/pages/prepare/prepare.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/tennis-game/pages/prepare/prepare.wxml'] = [ $gwx4, './packages/tennis-game/pages/prepare/prepare.wxml' ];
		else __wxAppCode__['packages/tennis-game/pages/prepare/prepare.wxml'] = $gwx4( './packages/tennis-game/pages/prepare/prepare.wxml' );
				__wxAppCode__['packages/tennis-game/pages/prize/prize.wxss'] = setCssToHead([".",[1],"container,body{height:100%;width:100%}\n.",[1],"container{align-items:center;box-sizing:border-box;display:flex;flex-direction:column;justify-content:flex-start;margin:0 auto;padding:0}\n.",[1],"bg{background-size:100% 100%;height:100%;position:fixed;top:0;width:100%;z-index:-1}\n.",[1],"title{color:#fff;font-size:",[0,50],";margin-top:",[0,50],";text-align:center}\n.",[1],"prize{height:100%;margin-bottom:",[0,40],";margin-top:",[0,80],";overflow:hidden;width:82%}\n.",[1],"item{background-color:#fff;border-radius:",[0,15],";flex-direction:row;height:",[0,150],";margin-bottom:",[0,50],";width:100%}\n.",[1],"icon,.",[1],"item{display:flex}\n.",[1],"icon{align-items:center;justify-content:center;width:23%}\n.",[1],"icon-pic{width:",[0,95],"}\n.",[1],"detail{display:flex;flex-direction:column;justify-content:flex-start;margin-top:",[0,10],";padding:",[0,10]," 0;width:45%}\n.",[1],"btn{padding-right:",[0,32],";width:32%}\n.",[1],"btn,.",[1],"btn-1{align-items:center;display:flex;justify-content:center}\n.",[1],"btn-1{background-color:#2f3c82;border-radius:",[0,32],";color:#fff;font-size:",[0,25],";font-weight:700;height:45%;padding:0;width:100%}\n.",[1],"modal{background-color:rgba(0,0,0,.85);display:flex;flex-direction:column;height:100%;margin:0 auto;position:fixed;width:100%;z-index:3}\n.",[1],"modal-bg{background-size:100% 100%;margin:",[0,300]," auto 0;opacity:1;width:",[0,550],";z-index:4}\n.",[1],"modal-item{align-items:center;display:flex;flex-direction:column;justify-content:flex-start;position:fixed;width:100%;z-index:5}\n.",[1],"modal-icon{margin-bottom:",[0,10],";margin-top:",[0,230],";width:",[0,120],"}\n.",[1],"modal-x{margin-left:",[0,610],";margin-top:",[0,270],";position:fixed;width:",[0,70],";z-index:6}\n.",[1],"btn-2{align-items:center;background-color:#2f3c82;border:",[0,5]," solid #fff;border-radius:",[0,50],";color:#fff;display:flex;font-size:",[0,35],";font-weight:700;height:",[0,90],";justify-content:center;margin-top:",[0,80],";width:",[0,350],";z-index:5}\n.",[1],"fill{left:",[0,145],";position:fixed;top:",[0,440],";width:60%;z-index:5}\n.",[1],"fill,.",[1],"fill-block{align-items:center;display:flex;flex-direction:column;justify-content:flex-start}\n.",[1],"fill-block{color:#1d2b74;font-size:",[0,30],";width:100%}\n.",[1],"mes-item{align-items:center;display:flex;flex-direction:row;height:",[0,50],";justify-content:space-between;margin-bottom:",[0,22],";width:100%}\n.",[1],"item-msg{width:40%}\nwx-input,wx-picker{height:100%}\nwx-input,wx-picker,wx-textarea{border:",[0,2]," solid #bcbaba;color:#343434;width:60%}\nwx-textarea{height:",[0,80],"}\n.",[1],"picker{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"show{left:",[0,120],";position:fixed;top:",[0,430],";width:70%;z-index:5}\n.",[1],"show,.",[1],"show-title{align-items:center;display:flex;flex-direction:column;justify-content:center}\n.",[1],"show-title{color:#1d2b74;font-size:",[0,28],";margin:",[0,20]," 0}\n.",[1],"show-block{margin-top:",[0,30],";width:90%}\n.",[1],"add-item{display:flex;flex-direction:row;font-size:",[0,26],";justify-content:flex-start;margin-bottom:",[0,20],";width:100%}\n.",[1],"item-title{width:34%}\n.",[1],"item-content{width:66%}\n.",[1],"two-line{-webkit-box-orient:vertical;-webkit-line-clamp:2;display:-webkit-box;overflow:hidden;width:66%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packages/tennis-game/pages/prize/prize.wxss:1:2169)",{path:"./packages/tennis-game/pages/prize/prize.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/tennis-game/pages/prize/prize.wxml'] = [ $gwx4, './packages/tennis-game/pages/prize/prize.wxml' ];
		else __wxAppCode__['packages/tennis-game/pages/prize/prize.wxml'] = $gwx4( './packages/tennis-game/pages/prize/prize.wxml' );
				__wxAppCode__['packages/tennis-game/pages/ranking/ranking.wxss'] = setCssToHead(["body{width:100%}\n.",[1],"container{align-items:center;background-color:#2f3c82;box-sizing:border-box;display:flex;flex-direction:column;height:100%;justify-content:flex-start;margin:0 auto;padding:0;width:100%;z-index:-2}\n.",[1],"bg{background-size:100% 100%;height:",[0,1570],";position:absolute;width:100%;z-index:0}\n.",[1],"prize-pic{align-items:center;display:flex;flex-direction:column;justify-content:center;margin-top:",[0,60],";z-index:1}\n.",[1],"prize{width:",[0,589],"}\n.",[1],"rank-list{background-color:#fff;border:",[0,5]," solid #4457b4;border-radius:",[0,18],";display:flex;flex-direction:column;margin-top:",[0,20],";width:",[0,667],";z-index:1}\n.",[1],"tip{margin:0 auto ",[0,30],";text-align:center;width:65%}\n.",[1],"diamond{margin-left:",[0,-5],";margin-top:",[0,-5],";width:",[0,80],"}\n.",[1],"title{align-items:center;display:flex;flex-direction:column;justify-content:center}\n.",[1],"list{margin:",[0,20]," auto;width:",[0,493],"}\n.",[1],"item{display:flex;flex-direction:row;height:",[0,80],";margin-top:",[0,20],";width:100%}\n.",[1],"number1{align-items:center;color:#666;display:flex;flex-direction:column;font-weight:700;justify-content:center;line-height:",[0,80],";text-align:center}\n.",[1],"icon,.",[1],"number1{width:",[0,80],"}\n.",[1],"icon-pic{border-radius:",[0,40],";width:100%}\n.",[1],"name{color:#666;overflow:hidden;padding-left:",[0,20],";text-align:left;text-overflow:ellipsis;white-space:nowrap;width:",[0,270],"}\n.",[1],"name,.",[1],"number2{line-height:",[0,80],"}\n.",[1],"number2{color:#00239c;font-weight:700;text-align:center;width:",[0,170],"}\n.",[1],"line{background:#626162;height:",[0,2],";transform:scaleY(.5);width:100%}\n.",[1],"btn-1{display:flex;flex-direction:column;margin-top:",[0,20],";width:",[0,550],"}\n.",[1],"bottom-1{align-items:center;background-color:#db0025;border:",[0,3]," solid #fff;border-radius:",[0,98],";color:#fff;display:flex;font-size:",[0,35],";justify-content:center;margin-top:",[0,40],"}\n.",[1],"btn-2{display:flex;flex-direction:row;margin-top:",[0,25],";width:100%}\n.",[1],"bottom-2{background-color:#041e42;border:",[0,3]," solid #fff;border-radius:",[0,98],";color:#fff;font-size:",[0,30],";justify-content:center;padding:",[0,0],"}\n.",[1],"bottom-2,.",[1],"share{align-items:center;display:flex}\n.",[1],"share{flex-direction:column;justify-content:flex-start;margin:",[0,80]," 0;width:100%;z-index:1}\n.",[1],"share-title{color:#fff;font-size:",[0,50],"}\n.",[1],"share-list{flex-direction:column;justify-content:flex-start;margin-top:",[0,20],";width:100%}\n.",[1],"share-item,.",[1],"share-list{align-items:center;display:flex}\n.",[1],"share-item{color:#fff;flex-direction:row;height:",[0,80],";justify-content:space-around;margin:",[0,10]," 0;width:70%}\n.",[1],"friendIcon{height:100%;width:",[0,80],"}\n.",[1],"friendDetail{display:flex;flex-direction:column;height:100%;justify-content:space-around;margin-left:",[0,10],";width:55%}\n.",[1],"friendNumber{height:100%;line-height:",[0,80],";text-align:center;width:25%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packages/tennis-game/pages/ranking/ranking.wxss:1:1)",{path:"./packages/tennis-game/pages/ranking/ranking.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/tennis-game/pages/ranking/ranking.wxml'] = [ $gwx4, './packages/tennis-game/pages/ranking/ranking.wxml' ];
		else __wxAppCode__['packages/tennis-game/pages/ranking/ranking.wxml'] = $gwx4( './packages/tennis-game/pages/ranking/ranking.wxml' );
				__wxAppCode__['packages/tennis-game/pages/share/share.wxss'] = setCssToHead(["body{background-color:#80a8e3;width:100%}\n.",[1],"container{align-items:center;box-sizing:border-box;display:flex;flex-direction:column;justify-content:flex-start;margin:0 auto;padding:0;width:100%}\n.",[1],"bg{background-size:100% 100%;height:",[0,650],";position:absolute;width:100%;z-index:0}\n.",[1],"header{align-items:center;display:flex;flex-direction:column;justify-content:flex-start;margin-top:",[0,70],";z-index:1}\n.",[1],"user-icon{border-radius:",[0,90],";width:",[0,137],"}\n.",[1],"detail{color:#fff}\n.",[1],"detail,.",[1],"prize{align-items:center;display:flex;flex-direction:column;justify-content:flex-start}\n.",[1],"prize{background-color:#fff;border:",[0,5]," solid #4457b4;border-radius:",[0,10],";margin-bottom:",[0,40],";margin-top:",[0,80],";width:",[0,667],";z-index:1}\n.",[1],"diamond{height:",[0,57],";margin-left:",[0,-588],";margin-top:",[0,-5],";width:",[0,80],";z-index:3}\n.",[1],"prize-pic{margin:",[0,40]," 0;width:",[0,591],";z-index:3}\n.",[1],"title{color:#00239c;font-size:",[0,47],";font-weight:700;margin:",[0,10]," 0}\n.",[1],"btn{align-items:center;background-color:red;border:",[0,5]," solid #fff;border-radius:",[0,98],";color:#fff;justify-content:center;margin-bottom:",[0,80],";margin-top:",[0,10],";padding:",[0,0],"}\n.",[1],"btn,.",[1],"modal{display:flex}\n.",[1],"modal{background-color:rgba(0,0,0,.85);flex-direction:column;height:100%;left:0;margin:0 auto;padding:0;position:fixed;top:0;width:100%;z-index:3}\n.",[1],"modal-bg{background-size:100% 100%;margin:",[0,200]," auto 0;opacity:1;width:",[0,550],";z-index:4}\n.",[1],"show{flex-direction:column;margin:",[0,480]," auto 0;position:fixed;text-align:center;width:100%}\n.",[1],"btn-2,.",[1],"show{align-items:center;display:flex;justify-content:center;z-index:5}\n.",[1],"btn-2{border:",[0,5]," solid #fff;border-radius:",[0,50],";color:#fff;font-size:",[0,35],";height:",[0,90],";margin-top:",[0,40],";width:",[0,300],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packages/tennis-game/pages/share/share.wxss:1:1)",{path:"./packages/tennis-game/pages/share/share.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/tennis-game/pages/share/share.wxml'] = [ $gwx4, './packages/tennis-game/pages/share/share.wxml' ];
		else __wxAppCode__['packages/tennis-game/pages/share/share.wxml'] = $gwx4( './packages/tennis-game/pages/share/share.wxml' );
				__wxAppCode__['packages/tennis-game/pages/trans/trans.wxss'] = setCssToHead(["body{height:100%;width:100%}\n.",[1],"container{align-items:center;background:#2f3c82;box-sizing:border-box;display:flex;flex-direction:column;height:100vh;justify-content:center;padding:",[0,200]," 0;width:100vw}\n.",[1],"progress{width:",[0,200],"}\n.",[1],"text{font-size:large;text-align:center}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packages/tennis-game/pages/trans/trans.wxss:1:1)",{path:"./packages/tennis-game/pages/trans/trans.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/tennis-game/pages/trans/trans.wxml'] = [ $gwx4, './packages/tennis-game/pages/trans/trans.wxml' ];
		else __wxAppCode__['packages/tennis-game/pages/trans/trans.wxml'] = $gwx4( './packages/tennis-game/pages/trans/trans.wxml' );
		 
     ;var __subPageFrameEndTime__ = Date.now() 	 