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
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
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
Z([[7],[3,'isShowDownloadHeader']])
Z([3,'download-header data-v-43009572'])
Z([3,'title data-v-43009572'])
Z([3,'data-v-43009572'])
Z([a,[[6],[[7],[3,'sourceBaseInfo']],[3,'title']]])
Z([3,'user-info data-v-43009572'])
Z([3,'author data-v-43009572'])
Z([3,'作者:'])
Z([3,'nickname data-v-43009572'])
Z([a,[[6],[[7],[3,'sourceAuthorInfo']],[3,'authorNickName']]])
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[1,'collect']],[1,'data-v-43009572']],[[2,'?:'],[[7],[3,'isFavorite']],[1,'collected'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'clickFavorite']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[2,'?:'],[[7],[3,'isFavorite']],[1,'已收藏'],[1,'收藏']]],[1,'']]])
Z([3,'attr data-v-43009572'])
Z([[6],[[7],[3,'sourceBaseInfo']],[3,'isShowCopyRightIcon']])
Z([3,'vip data-v-43009572'])
Z([[2,'>'],[[6],[[7],[3,'sourceBaseInfo']],[3,'rating']],[1,0]])
Z([3,'icon-star data-v-43009572'])
Z(z[17])
Z([3,'star-num data-v-43009572'])
Z([a,[[6],[[7],[3,'sourceBaseInfo']],[3,'rating']]])
Z(z[17])
Z([3,'pipe data-v-43009572'])
Z([3,'icon-pageview data-v-43009572'])
Z([3,'pageview-num data-v-43009572'])
Z([a,[[6],[[7],[3,'sourceBaseInfo']],[3,'viewCount']]])
Z(z[23])
Z([3,'icon-download data-v-43009572'])
Z([3,'download-num data-v-43009572'])
Z([a,[[6],[[7],[3,'sourceBaseInfo']],[3,'downloadNum']]])
Z(z[23])
Z([3,'size data-v-43009572'])
Z([a,[[6],[[7],[3,'sourceBaseInfo']],[3,'fileSizeFormat']]])
Z([3,'content data-v-43009572'])
Z([3,'__l'])
Z(z[3])
Z([[6],[[7],[3,'sourceBaseInfo']],[3,'description']])
Z([3,'32e8cfa2-1'])
Z([[2,'!=='],[[7],[3,'picUrl']],[1,'']])
Z(z[10])
Z(z[3])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'jumpVipBuyPage']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'join-vip data-v-43009572'])
Z([3,'widthFix'])
Z([[7],[3,'picUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_1);return __WXML_GLOBAL__.ops_cached.$gwx1_1
}
function gz$gwx1_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_2)return __WXML_GLOBAL__.ops_cached.$gwx1_2
__WXML_GLOBAL__.ops_cached.$gwx1_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'download data-v-0f961a78'])
Z([3,'backPage'])
Z([3,'__l'])
Z([3,'__e'])
Z([3,' '])
Z([3,'data-v-0f961a78'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^backPage']],[[4],[[5],[[4],[[5],[1,'backPage']]]]]]]]])
Z([1,true])
Z(z[7])
Z([3,'download'])
Z(z[7])
Z([3,'75fb05c2-1'])
Z(z[2])
Z(z[5])
Z([[7],[3,'picUrl']])
Z([[7],[3,'sourceAuthorInfo']])
Z([[7],[3,'sourceBaseInfo']])
Z([3,'75fb05c2-2'])
Z([3,'line data-v-0f961a78'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'sourcePreview']],[[6],[[7],[3,'sourcePreview']],[3,'previewPicList']]],[[2,'>'],[[6],[[6],[[7],[3,'sourcePreview']],[3,'previewPicList']],[3,'length']],[1,0]]])
Z([3,'source-preview-area data-v-0f961a78'])
Z([3,'preview-pic-area data-v-0f961a78'])
Z([3,'preview-pic-item data-v-0f961a78'])
Z(z[3])
Z(z[5])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'previewContentPic']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'widthFix'])
Z([1,false])
Z([[6],[[6],[[7],[3,'sourcePreview']],[3,'previewPicList']],[1,0]])
Z([3,'preview-alert-block data-v-0f961a78'])
Z([3,'preview-alert-mark-area data-v-0f961a78'])
Z([[2,'!'],[[7],[3,'isLoginStatus']]])
Z(z[3])
Z([3,'preview-alert-area data-v-0f961a78'])
Z(z[25])
Z([3,'preview-alert-main-content data-v-0f961a78'])
Z([3,'preview-blue-text data-v-0f961a78'])
Z([3,'登录'])
Z([3,'后可继续阅读更多'])
Z([[7],[3,'isLoginStatus']])
Z(z[3])
Z(z[33])
Z(z[25])
Z(z[35])
Z([3,'点击图片试读'])
Z([[2,'>'],[[6],[[7],[3,'sourcePreview']],[3,'residueNum']],[1,0]])
Z([3,'preview-alert-other-content data-v-0f961a78'])
Z([a,[[2,'+'],[[2,'+'],[1,'剩余'],[[6],[[7],[3,'sourcePreview']],[3,'residueNum']]],[1,'页，下载后可阅读完整内容']]])
Z(z[19])
Z(z[18])
Z([[2,'>'],[[6],[[7],[3,'listData']],[3,'length']],[1,0]])
Z([3,'download-recommend data-v-0f961a78'])
Z([3,'list data-v-0f961a78'])
Z([3,'index'])
Z([3,'items'])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z(z[53])
Z([3,'data-report data-v-0f961a78'])
Z([[2,'?:'],[[6],[[6],[[6],[[7],[3,'items']],[3,'$orig']],[3,'report_data']],[3,'eventClick']],[[6],[[7],[3,'items']],[3,'g1']],[1,'']])
Z([[7],[3,'currentPageId']])
Z([3,'downloadRecommendExpo'])
Z([[6],[[7],[3,'items']],[3,'$orig']])
Z([[2,'?:'],[[6],[[6],[[6],[[7],[3,'items']],[3,'$orig']],[3,'report_data']],[3,'urlParams']],[[6],[[7],[3,'items']],[3,'g2']],[1,'']])
Z([3,'1003.2020.3001.6996'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'/pages/download/index?sourceAuthor\x3d'],[[6],[[6],[[7],[3,'items']],[3,'$orig']],[3,'user_name']]],[1,'\x26sourceId\x3d']],[[6],[[6],[[7],[3,'items']],[3,'$orig']],[3,'id']]])
Z([[2,'?:'],[[6],[[6],[[6],[[7],[3,'items']],[3,'$orig']],[3,'report_data']],[3,'eventView']],[[6],[[7],[3,'items']],[3,'g0']],[1,'']])
Z(z[3])
Z([3,'item data-v-0f961a78'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'goDetail']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'listData']],[1,'']],[[7],[3,'index']]]]]]]]]]]]]]]])
Z(z[2])
Z([3,'title data-v-0f961a78'])
Z([[6],[[6],[[7],[3,'items']],[3,'$orig']],[3,'nTitle']])
Z(z[7])
Z([[7],[3,'parserTagStyle']])
Z([[2,'+'],[1,'75fb05c2-3-'],[[7],[3,'index']]])
Z(z[2])
Z([3,'desc data-v-0f961a78'])
Z([[6],[[6],[[7],[3,'items']],[3,'$orig']],[3,'nDesc']])
Z(z[7])
Z(z[73])
Z([[2,'+'],[1,'75fb05c2-4-'],[[7],[3,'index']]])
Z([[2,'=='],[[7],[3,'index']],[1,4]])
Z(z[2])
Z(z[3])
Z(z[3])
Z(z[3])
Z(z[5])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^load']],[[4],[[5],[[4],[[5],[1,'adLoad']]]]]]]],[[4],[[5],[[5],[1,'^error']],[[4],[[5],[[4],[[5],[1,'adError']]]]]]]],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'adClose']]]]]]]]])
Z([3,'adunit-70256b056c85d560'])
Z([[2,'+'],[1,'75fb05c2-5-'],[[7],[3,'index']]])
Z(z[3])
Z([3,'more-recommend-btn data-v-0f961a78'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'jumpToHome']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'go-home-text data-v-0f961a78'])
Z([3,'去首页'])
Z([3,'more-text data-v-0f961a78'])
Z([3,'看看更多资源'])
Z([[2,'&&'],[[2,'>'],[[7],[3,'allCommentCount']],[1,0]],[[7],[3,'hotCommentList']]])
Z(z[2])
Z(z[3])
Z(z[5])
Z([[7],[3,'allCommentCount']])
Z([[7],[3,'hotCommentList']])
Z([[4],[[5],[[4],[[5],[[5],[1,'^commentSuccess']],[[4],[[5],[[4],[[5],[1,'commentSuccess']]]]]]]]])
Z([[7],[3,'sourceAuthor']])
Z([[7],[3,'sourceId']])
Z([3,'75fb05c2-6'])
Z([[7],[3,'isToastShow']])
Z([3,'toast-block data-v-0f961a78'])
Z([[4],[[5],[[5],[[5],[[5],[1,'toast-content']],[1,'']],[1,'data-v-0f961a78']],[[2,'?:'],[[7],[3,'isErrorShow']],[1,'errorModal'],[1,'']]]])
Z([3,'left-block data-v-0f961a78'])
Z([[2,'!'],[[7],[3,'isErrorShow']]])
Z(z[5])
Z([3,'http://csdn-minipro.oss-cn-beijing.aliyuncs.com/miniAppPackage/wximg/community/download/toast-success-icon.png'])
Z(z[5])
Z([3,'http://csdn-minipro.oss-cn-beijing.aliyuncs.com/miniAppPackage/wximg/community/download/toast-error-icon.png'])
Z(z[5])
Z([a,[[7],[3,'toastContent']]])
Z([3,'right-block data-v-0f961a78'])
Z(z[5])
Z([3,'http://csdn-minipro.oss-cn-beijing.aliyuncs.com/miniAppPackage/wximg/community/download/toast-close-icon.png'])
Z([[7],[3,'showFooter']])
Z([3,'bottom-space-block data-v-0f961a78'])
Z([[7],[3,'bottomSafeHigh']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'showFooter']],[[7],[3,'sourceId']]],[[7],[3,'flag']]],[[2,'||'],[[7],[3,'leftBtnInfo']],[[7],[3,'rightBtnInfo']]]])
Z(z[2])
Z(z[3])
Z(z[3])
Z(z[3])
Z(z[3])
Z(z[5])
Z([[7],[3,'commentStatus']])
Z([[7],[3,'commentStatusDesc']])
Z([[4],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^showAlertBlock']],[[4],[[5],[[4],[[5],[1,'showAlertBlock']]]]]]]],[[4],[[5],[[5],[1,'^clearAlertBlock']],[[4],[[5],[[4],[[5],[1,'clearAlertBlock']]]]]]]],[[4],[[5],[[5],[1,'^reloadDownloadDetail']],[[4],[[5],[[4],[[5],[1,'reloadDownloadDetail']]]]]]]],[[4],[[5],[[5],[1,'^commentSuccess']],[[4],[[5],[[4],[[5],[1,'commentSuccess']]]]]]]]])
Z([[7],[3,'fileSize']])
Z([[7],[3,'flag']])
Z([[7],[3,'jumpPageUrl']])
Z([[7],[3,'leftBtnInfo']])
Z([[7],[3,'rightBtnInfo']])
Z(z[105])
Z([3,'75fb05c2-7'])
Z([[7],[3,'showLoginModal']])
Z(z[2])
Z(z[3])
Z(z[3])
Z(z[3])
Z(z[3])
Z(z[5])
Z([[4],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^loginMarkLoginSuccess']],[[4],[[5],[[4],[[5],[1,'loginSuccessForLoginMark']]]]]]]],[[4],[[5],[[5],[1,'^loginMarkLoginFail']],[[4],[[5],[[4],[[5],[1,'loginMarkForLoginFail']]]]]]]],[[4],[[5],[[5],[1,'^closeLoginMarkModal']],[[4],[[5],[[4],[[5],[1,'closeLoginMarkModal']]]]]]]],[[4],[[5],[[5],[1,'^reserveForm']],[[4],[[5],[[4],[[5],[1,'reserveLive']]]]]]]]])
Z([3,'75fb05c2-8'])
Z(z[2])
Z(z[5])
Z(z[7])
Z([3,'75fb05c2-9'])
Z([[7],[3,'privacyConfirmModalShow']])
Z(z[2])
Z(z[5])
Z([3,'75fb05c2-10'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_2);return __WXML_GLOBAL__.ops_cached.$gwx1_2
}
function gz$gwx1_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_3)return __WXML_GLOBAL__.ops_cached.$gwx1_3
__WXML_GLOBAL__.ops_cached.$gwx1_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'express data-v-22b44106'])
Z([3,'info data-v-22b44106'])
Z([[4],[[5],[[5],[[5],[1,'content']],[1,'data-v-22b44106']],[[2,'?:'],[[2,'&&'],[[2,'!'],[[7],[3,'iSinfo']]],[[7],[3,'limit']]],[1,'hide'],[1,'']]]])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[7],[3,'text']]],[1,'']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'iSinfo']]],[[7],[3,'limit']]])
Z([3,'__e'])
Z([3,'showbtn data-v-22b44106'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'showinfo']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'ellipsis data-v-22b44106'])
Z([3,'...'])
Z([3,'text data-v-22b44106'])
Z([3,'展开全部'])
Z([[2,'&&'],[[7],[3,'iSinfo']],[[7],[3,'limit']]])
Z(z[5])
Z([3,'hidebtn data-v-22b44106'])
Z(z[7])
Z([3,'收起'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_3);return __WXML_GLOBAL__.ops_cached.$gwx1_3
}
__WXML_GLOBAL__.ops_set.$gwx1=z;
__WXML_GLOBAL__.ops_init.$gwx1=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/download/download-header.wxml','./pages/download/index.wxml','./pages/download/text-expandsion.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',1,e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',2,e,s,gg)
var cF=_n('text')
_rz(z,cF,'class',3,e,s,gg)
var hG=_oz(z,4,e,s,gg)
_(cF,hG)
_(fE,cF)
_(xC,fE)
var oH=_n('view')
_rz(z,oH,'class',5,e,s,gg)
var cI=_n('view')
_rz(z,cI,'class',6,e,s,gg)
var oJ=_oz(z,7,e,s,gg)
_(cI,oJ)
var lK=_n('text')
_rz(z,lK,'class',8,e,s,gg)
var aL=_oz(z,9,e,s,gg)
_(lK,aL)
_(cI,lK)
_(oH,cI)
var tM=_mz(z,'view',['bindtap',10,'class',1,'data-event-opts',2],[],e,s,gg)
var eN=_oz(z,13,e,s,gg)
_(tM,eN)
_(oH,tM)
_(xC,oH)
var bO=_n('view')
_rz(z,bO,'class',14,e,s,gg)
var oP=_v()
_(bO,oP)
if(_oz(z,15,e,s,gg)){oP.wxVkey=1
var cT=_n('view')
_rz(z,cT,'class',16,e,s,gg)
_(oP,cT)
}
var xQ=_v()
_(bO,xQ)
if(_oz(z,17,e,s,gg)){xQ.wxVkey=1
var hU=_n('view')
_rz(z,hU,'class',18,e,s,gg)
_(xQ,hU)
}
var oR=_v()
_(bO,oR)
if(_oz(z,19,e,s,gg)){oR.wxVkey=1
var oV=_n('view')
_rz(z,oV,'class',20,e,s,gg)
var cW=_oz(z,21,e,s,gg)
_(oV,cW)
_(oR,oV)
}
var fS=_v()
_(bO,fS)
if(_oz(z,22,e,s,gg)){fS.wxVkey=1
var oX=_n('view')
_rz(z,oX,'class',23,e,s,gg)
_(fS,oX)
}
var lY=_n('view')
_rz(z,lY,'class',24,e,s,gg)
_(bO,lY)
var aZ=_n('view')
_rz(z,aZ,'class',25,e,s,gg)
var t1=_oz(z,26,e,s,gg)
_(aZ,t1)
_(bO,aZ)
var e2=_n('view')
_rz(z,e2,'class',27,e,s,gg)
_(bO,e2)
var b3=_n('view')
_rz(z,b3,'class',28,e,s,gg)
_(bO,b3)
var o4=_n('view')
_rz(z,o4,'class',29,e,s,gg)
var x5=_oz(z,30,e,s,gg)
_(o4,x5)
_(bO,o4)
var o6=_n('view')
_rz(z,o6,'class',31,e,s,gg)
_(bO,o6)
var f7=_n('view')
_rz(z,f7,'class',32,e,s,gg)
var c8=_oz(z,33,e,s,gg)
_(f7,c8)
_(bO,f7)
oP.wxXCkey=1
xQ.wxXCkey=1
oR.wxXCkey=1
fS.wxXCkey=1
_(xC,bO)
var h9=_n('view')
_rz(z,h9,'class',34,e,s,gg)
var o0=_mz(z,'text-expandsion',['bind:__l',35,'class',1,'text',2,'vueId',3],[],e,s,gg)
_(h9,o0)
_(xC,h9)
var oD=_v()
_(xC,oD)
if(_oz(z,39,e,s,gg)){oD.wxVkey=1
var cAB=_mz(z,'view',['bindtap',40,'class',1,'data-event-opts',2],[],e,s,gg)
var oBB=_mz(z,'image',['class',43,'mode',1,'src',2],[],e,s,gg)
_(cAB,oBB)
_(oD,cAB)
}
oD.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx1_2()
var aDB=_n('view')
_rz(z,aDB,'class',0,e,s,gg)
var oNB=_mz(z,'header-bar',['backName',1,'bind:__l',1,'bind:backPage',2,'centerText',3,'class',4,'data-event-opts',5,'isSearchBox',6,'isShowBack',7,'pagename',8,'showHomeBtn',9,'vueId',10],[],e,s,gg)
_(aDB,oNB)
var cOB=_mz(z,'download-header',['bind:__l',12,'class',1,'picUrl',2,'sourceAuthorInfo',3,'sourceBaseInfo',4,'vueId',5],[],e,s,gg)
_(aDB,cOB)
var oPB=_n('view')
_rz(z,oPB,'class',18,e,s,gg)
_(aDB,oPB)
var tEB=_v()
_(aDB,tEB)
if(_oz(z,19,e,s,gg)){tEB.wxVkey=1
var lQB=_n('view')
_rz(z,lQB,'class',20,e,s,gg)
var aRB=_n('view')
_rz(z,aRB,'class',21,e,s,gg)
var tSB=_n('view')
_rz(z,tSB,'class',22,e,s,gg)
var eTB=_mz(z,'image',['catchtap',23,'class',1,'data-event-opts',2,'mode',3,'preview',4,'src',5],[],e,s,gg)
_(tSB,eTB)
_(aRB,tSB)
_(lQB,aRB)
var bUB=_n('view')
_rz(z,bUB,'class',29,e,s,gg)
var xWB=_n('view')
_rz(z,xWB,'class',30,e,s,gg)
_(bUB,xWB)
var oVB=_v()
_(bUB,oVB)
if(_oz(z,31,e,s,gg)){oVB.wxVkey=1
var oXB=_mz(z,'view',['catchtap',32,'class',1,'data-event-opts',2],[],e,s,gg)
var fYB=_n('view')
_rz(z,fYB,'class',35,e,s,gg)
var cZB=_n('label')
_rz(z,cZB,'class',36,e,s,gg)
var h1B=_oz(z,37,e,s,gg)
_(cZB,h1B)
_(fYB,cZB)
var o2B=_oz(z,38,e,s,gg)
_(fYB,o2B)
_(oXB,fYB)
_(oVB,oXB)
}
else{oVB.wxVkey=2
var c3B=_v()
_(oVB,c3B)
if(_oz(z,39,e,s,gg)){c3B.wxVkey=1
var o4B=_mz(z,'view',['catchtap',40,'class',1,'data-event-opts',2],[],e,s,gg)
var a6B=_n('view')
_rz(z,a6B,'class',43,e,s,gg)
var t7B=_oz(z,44,e,s,gg)
_(a6B,t7B)
_(o4B,a6B)
var l5B=_v()
_(o4B,l5B)
if(_oz(z,45,e,s,gg)){l5B.wxVkey=1
var e8B=_n('view')
_rz(z,e8B,'class',46,e,s,gg)
var b9B=_oz(z,47,e,s,gg)
_(e8B,b9B)
_(l5B,e8B)
}
l5B.wxXCkey=1
_(c3B,o4B)
}
c3B.wxXCkey=1
}
oVB.wxXCkey=1
_(lQB,bUB)
_(tEB,lQB)
}
var eFB=_v()
_(aDB,eFB)
if(_oz(z,48,e,s,gg)){eFB.wxVkey=1
var o0B=_n('view')
_rz(z,o0B,'class',49,e,s,gg)
_(eFB,o0B)
}
var bGB=_v()
_(aDB,bGB)
if(_oz(z,50,e,s,gg)){bGB.wxVkey=1
var xAC=_n('view')
_rz(z,xAC,'class',51,e,s,gg)
var oBC=_n('view')
_rz(z,oBC,'class',52,e,s,gg)
var fCC=_v()
_(oBC,fCC)
var cDC=function(oFC,hEC,cGC,gg){
var lIC=_mz(z,'view',['class',57,'data-report-click',1,'data-report-currentpageid',2,'data-report-eventkey',3,'data-report-item',4,'data-report-query',5,'data-report-spm',6,'data-report-url',7,'data-report-view',8],[],oFC,hEC,gg)
var tKC=_mz(z,'view',['catchtap',66,'class',1,'data-event-opts',2],[],oFC,hEC,gg)
var eLC=_mz(z,'parser',['bind:__l',69,'class',1,'html',2,'showWithAnimation',3,'tagStyle',4,'vueId',5],[],oFC,hEC,gg)
_(tKC,eLC)
var bMC=_mz(z,'parser',['bind:__l',75,'class',1,'html',2,'showWithAnimation',3,'tagStyle',4,'vueId',5],[],oFC,hEC,gg)
_(tKC,bMC)
_(lIC,tKC)
var aJC=_v()
_(lIC,aJC)
if(_oz(z,81,oFC,hEC,gg)){aJC.wxVkey=1
var oNC=_mz(z,'ad-custom',['bind:__l',82,'bind:close',1,'bind:error',2,'bind:load',3,'class',4,'data-event-opts',5,'unitId',6,'vueId',7],[],oFC,hEC,gg)
_(aJC,oNC)
}
aJC.wxXCkey=1
_(cGC,lIC)
return cGC
}
fCC.wxXCkey=4
_2z(z,55,cDC,e,s,gg,fCC,'items','index','index')
_(xAC,oBC)
_(bGB,xAC)
}
var xOC=_mz(z,'view',['catchtap',90,'class',1,'data-event-opts',2],[],e,s,gg)
var oPC=_n('text')
_rz(z,oPC,'class',93,e,s,gg)
var fQC=_oz(z,94,e,s,gg)
_(oPC,fQC)
_(xOC,oPC)
var cRC=_n('text')
_rz(z,cRC,'class',95,e,s,gg)
var hSC=_oz(z,96,e,s,gg)
_(cRC,hSC)
_(xOC,cRC)
_(aDB,xOC)
var oHB=_v()
_(aDB,oHB)
if(_oz(z,97,e,s,gg)){oHB.wxVkey=1
var oTC=_mz(z,'comment-block',['bind:__l',98,'bind:commentSuccess',1,'class',2,'commentCount',3,'commentList',4,'data-event-opts',5,'sourceAuthor',6,'sourceId',7,'vueId',8],[],e,s,gg)
_(oHB,oTC)
}
var xIB=_v()
_(aDB,xIB)
if(_oz(z,107,e,s,gg)){xIB.wxVkey=1
var cUC=_n('view')
_rz(z,cUC,'class',108,e,s,gg)
var oVC=_n('view')
_rz(z,oVC,'class',109,e,s,gg)
var lWC=_n('view')
_rz(z,lWC,'class',110,e,s,gg)
var aXC=_v()
_(lWC,aXC)
if(_oz(z,111,e,s,gg)){aXC.wxVkey=1
var tYC=_mz(z,'image',['class',112,'src',1],[],e,s,gg)
_(aXC,tYC)
}
else{aXC.wxVkey=2
var eZC=_mz(z,'image',['class',114,'src',1],[],e,s,gg)
_(aXC,eZC)
}
var b1C=_n('text')
_rz(z,b1C,'class',116,e,s,gg)
var o2C=_oz(z,117,e,s,gg)
_(b1C,o2C)
_(lWC,b1C)
aXC.wxXCkey=1
_(oVC,lWC)
var x3C=_n('view')
_rz(z,x3C,'class',118,e,s,gg)
var o4C=_mz(z,'image',['class',119,'src',1],[],e,s,gg)
_(x3C,o4C)
_(oVC,x3C)
_(cUC,oVC)
_(xIB,cUC)
}
var oJB=_v()
_(aDB,oJB)
if(_oz(z,121,e,s,gg)){oJB.wxVkey=1
var f5C=_mz(z,'view',['class',122,'style',1],[],e,s,gg)
_(oJB,f5C)
}
var fKB=_v()
_(aDB,fKB)
if(_oz(z,124,e,s,gg)){fKB.wxVkey=1
var c6C=_mz(z,'footer-bar',['bind:__l',125,'bind:clearAlertBlock',1,'bind:commentSuccess',2,'bind:reloadDownloadDetail',3,'bind:showAlertBlock',4,'class',5,'commentStatus',6,'commentStatusDesc',7,'data-event-opts',8,'fileSize',9,'flag',10,'jumpPageUrl',11,'leftBtnInfo',12,'rightBtnInfo',13,'sourceId',14,'vueId',15],[],e,s,gg)
_(fKB,c6C)
}
var cLB=_v()
_(aDB,cLB)
if(_oz(z,141,e,s,gg)){cLB.wxVkey=1
var h7C=_mz(z,'login-modal',['bind:__l',142,'bind:closeLoginMarkModal',1,'bind:loginMarkLoginFail',2,'bind:loginMarkLoginSuccess',3,'bind:reserveForm',4,'class',5,'data-event-opts',6,'vueId',7],[],e,s,gg)
_(cLB,h7C)
}
var o8C=_mz(z,'vip-tips-modal',['bind:__l',150,'class',1,'marginBottom',2,'vueId',3],[],e,s,gg)
_(aDB,o8C)
var hMB=_v()
_(aDB,hMB)
if(_oz(z,154,e,s,gg)){hMB.wxVkey=1
var c9C=_mz(z,'privacy-confirm',['bind:__l',155,'class',1,'vueId',2],[],e,s,gg)
_(hMB,c9C)
}
tEB.wxXCkey=1
eFB.wxXCkey=1
bGB.wxXCkey=1
bGB.wxXCkey=3
oHB.wxXCkey=1
oHB.wxXCkey=3
xIB.wxXCkey=1
oJB.wxXCkey=1
fKB.wxXCkey=1
fKB.wxXCkey=3
cLB.wxXCkey=1
cLB.wxXCkey=3
hMB.wxXCkey=1
hMB.wxXCkey=3
_(r,aDB)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx1_3()
var lAD=_n('view')
_rz(z,lAD,'class',0,e,s,gg)
var tCD=_n('view')
_rz(z,tCD,'class',1,e,s,gg)
var bED=_n('view')
_rz(z,bED,'class',2,e,s,gg)
var oFD=_oz(z,3,e,s,gg)
_(bED,oFD)
_(tCD,bED)
var eDD=_v()
_(tCD,eDD)
if(_oz(z,4,e,s,gg)){eDD.wxVkey=1
var xGD=_mz(z,'text',['bindtap',5,'class',1,'data-event-opts',2],[],e,s,gg)
var oHD=_n('text')
_rz(z,oHD,'class',8,e,s,gg)
var fID=_oz(z,9,e,s,gg)
_(oHD,fID)
_(xGD,oHD)
var cJD=_n('text')
_rz(z,cJD,'class',10,e,s,gg)
var hKD=_oz(z,11,e,s,gg)
_(cJD,hKD)
_(xGD,cJD)
_(eDD,xGD)
}
eDD.wxXCkey=1
_(lAD,tCD)
var aBD=_v()
_(lAD,aBD)
if(_oz(z,12,e,s,gg)){aBD.wxVkey=1
var oLD=_mz(z,'text',['bindtap',13,'class',1,'data-event-opts',2],[],e,s,gg)
var cMD=_oz(z,16,e,s,gg)
_(oLD,cMD)
_(aBD,oLD)
}
aBD.wxXCkey=1
_(r,lAD)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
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
setCssToHead(["[is\x3d\x22components/common/jyf-parser/jyf-parser\x22]{-webkit-overflow-scrolling:touch;display:block;overflow:auto}\n[is\x3d\x22components/common/jyf-parser/libs/trees\x22]{display:inline}\n[is\x3d\x22components/jyf-parser/jyf-parser\x22]{-webkit-overflow-scrolling:touch;display:block;overflow:auto}\n[is\x3d\x22components/jyf-parser/libs/trees\x22]{display:inline}\n",])();setCssToHead([],undefined,{path:"./pages/download/app.wxss"})(); 
     		__wxAppCode__['pages/download/download-header.wxss'] = setCssToHead([".",[1],"download-header.",[1],"data-v-43009572{background:#fff;padding:",[0,32]," ",[0,32]," ",[0,24],"}\n.",[1],"download-header .",[1],"title wx-text.",[1],"data-v-43009572{color:#1c1c28;font-family:PingFangSC-Medium,PingFang SC;font-size:",[0,32],";font-weight:500;line-height:",[0,48],";word-break:break-all}\n.",[1],"download-header .",[1],"user-info.",[1],"data-v-43009572{align-items:center;display:flex;justify-content:space-between;margin-top:",[0,16],"}\n.",[1],"download-header .",[1],"user-info .",[1],"author.",[1],"data-v-43009572{color:#777888;font-family:PingFangSC-Regular,PingFang SC;font-size:",[0,28],";font-weight:400;line-height:",[0,40],"}\n.",[1],"download-header .",[1],"user-info .",[1],"author .",[1],"nickname.",[1],"data-v-43009572{color:#0076ff;margin-left:",[0,10],"}\n.",[1],"download-header .",[1],"user-info .",[1],"collect.",[1],"data-v-43009572{align-items:center;border:",[0,2]," solid #ccccd8;border-radius:",[0,32],";color:#1c1c28;display:flex;font-family:PingFangSC-Regular,PingFang SC;font-size:",[0,26],";font-weight:400;height:",[0,52],";justify-content:center;min-width:",[0,112],"}\n.",[1],"download-header .",[1],"user-info .",[1],"collect.",[1],"collected.",[1],"data-v-43009572{color:#8f8fa6}\n.",[1],"download-header .",[1],"attr.",[1],"data-v-43009572{align-items:center;display:flex;margin-top:",[0,16],"}\n.",[1],"download-header .",[1],"attr .",[1],"vip.",[1],"data-v-43009572{background:url(http://csdn-minipro.oss-cn-beijing.aliyuncs.com/miniAppPackage/wximg/community/download/vip.png) no-repeat 50%;background-size:contain;height:",[0,40],";margin-right:",[0,16],";width:",[0,80],"}\n.",[1],"download-header .",[1],"attr .",[1],"icon-star.",[1],"data-v-43009572{background:url(http://csdn-minipro.oss-cn-beijing.aliyuncs.com/miniAppPackage/wximg/community/download/icon-star.png) no-repeat 50%;background-size:contain;height:",[0,24],";padding-right:",[0,10],";width:",[0,24],"}\n.",[1],"download-header .",[1],"attr .",[1],"star-num.",[1],"data-v-43009572{color:#8f8fa6;font-family:PingFangSC-Regular,PingFang SC;font-size:",[0,24],";font-weight:400;margin-left:",[0,4],"}\n.",[1],"download-header .",[1],"attr .",[1],"pipe.",[1],"data-v-43009572{background:#8f8fa6;height:",[0,20],";margin:0 ",[0,16],";width:",[0,2],"}\n.",[1],"download-header .",[1],"attr .",[1],"icon-pageview.",[1],"data-v-43009572{background:url(http://csdn-minipro.oss-cn-beijing.aliyuncs.com/miniAppPackage/wximg/community/download/icon-pageview.png) no-repeat 50%;background-size:contain;height:",[0,28],";padding-right:",[0,10],";width:",[0,28],"}\n.",[1],"download-header .",[1],"attr .",[1],"pageview-num.",[1],"data-v-43009572{color:#8f8fa6;font-family:PingFangSC-Regular,PingFang SC;font-size:",[0,24],";font-weight:400;margin-left:",[0,4],"}\n.",[1],"download-header .",[1],"attr .",[1],"icon-download.",[1],"data-v-43009572{background:url(http://csdn-minipro.oss-cn-beijing.aliyuncs.com/miniAppPackage/wximg/community/download/icon-download.png) no-repeat 50%;background-size:contain;height:",[0,28],";padding-right:",[0,10],";width:",[0,28],"}\n.",[1],"download-header .",[1],"attr .",[1],"download-num.",[1],"data-v-43009572{margin-left:",[0,4],"}\n.",[1],"download-header .",[1],"attr .",[1],"download-num.",[1],"data-v-43009572,.",[1],"download-header .",[1],"attr .",[1],"size.",[1],"data-v-43009572{color:#8f8fa6;font-family:PingFangSC-Regular,PingFang SC;font-size:",[0,24],";font-weight:400}\n.",[1],"download-header .",[1],"content.",[1],"data-v-43009572{margin-top:",[0,16],"}\n.",[1],"download-header .",[1],"join-vip.",[1],"data-v-43009572{margin-top:",[0,16],";width:100%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/download/download-header.wxss:1:100)",{path:"./pages/download/download-header.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/download/download-header.wxml'] = [ $gwx1, './pages/download/download-header.wxml' ];
		else __wxAppCode__['pages/download/download-header.wxml'] = $gwx1( './pages/download/download-header.wxml' );
				__wxAppCode__['pages/download/index.wxss'] = setCssToHead([".",[1],"line.",[1],"data-v-0f961a78{background:#f7f7fc;height:",[0,16],"}\n.",[1],"bottom-space-block.",[1],"data-v-0f961a78{height:",[0,120],";width:100%}\n.",[1],"source-preview-area.",[1],"data-v-0f961a78{padding:",[0,24]," ",[0,32]," 0;position:relative;width:calc(100vw - ",[0,64],")}\n.",[1],"source-preview-area .",[1],"preview-content-area.",[1],"data-v-0f961a78{-webkit-box-orient:vertical;-webkit-line-clamp:3;color:#555666;display:-webkit-box;font-family:PingFangSC-Regular,PingFang SC;font-size:",[0,30],";font-weight:400;line-height:",[0,48],";overflow:hidden;padding:0 ",[0,24]," ",[0,24],";text-overflow:ellipsis;width:calc(100% - ",[0,48],");word-break:break-all}\n.",[1],"source-preview-area .",[1],"preview-pic-area .",[1],"preview-pic-item wx-image.",[1],"data-v-0f961a78,.",[1],"source-preview-area .",[1],"preview-pic-area .",[1],"preview-pic-item.",[1],"data-v-0f961a78{width:100%}\n.",[1],"source-preview-area .",[1],"preview-alert-block.",[1],"data-v-0f961a78{bottom:0;left:0;position:absolute}\n.",[1],"source-preview-area .",[1],"preview-alert-block .",[1],"preview-alert-mark-area.",[1],"data-v-0f961a78{background:linear-gradient(180deg,hsla(0,0%,100%,0),hsla(0,0%,100%,.8) 54%,#fff);height:",[0,96],";margin-bottom:",[0,-2],";width:100vw}\n.",[1],"source-preview-area .",[1],"preview-alert-block .",[1],"preview-alert-area.",[1],"data-v-0f961a78{align-items:center;background-image:url(http://csdn-minipro.oss-cn-beijing.aliyuncs.com/miniAppPackage/wximg/community/download/source-preview-alert-bg.png);background-position:100%;background-repeat:no-repeat;background-size:100vw ",[0,196],";display:flex;flex-direction:column;height:",[0,196],";justify-content:center;width:100vw}\n.",[1],"source-preview-area .",[1],"preview-alert-block .",[1],"preview-alert-area .",[1],"preview-alert-main-content.",[1],"data-v-0f961a78{color:#3a4156;font-family:PingFangSC-Medium,PingFang SC;font-size:",[0,28],";font-weight:500;height:",[0,48],";line-height:",[0,48],";margin-bottom:",[0,16],";text-align:center}\n.",[1],"source-preview-area .",[1],"preview-alert-block .",[1],"preview-alert-area .",[1],"preview-blue-text.",[1],"data-v-0f961a78{color:#0076ff!important}\n.",[1],"source-preview-area .",[1],"preview-alert-block .",[1],"preview-alert-area .",[1],"preview-alert-other-content.",[1],"data-v-0f961a78{color:#777888;font-family:PingFangSC-Regular,PingFang SC;font-size:",[0,26],";font-weight:400;height:",[0,36],";line-height:",[0,36],";text-align:center}\n.",[1],"download-recommend.",[1],"data-v-0f961a78{background:#fff;margin-top:",[0,16],";padding:",[0,8]," 0}\n.",[1],"download-recommend .",[1],"list .",[1],"item.",[1],"data-v-0f961a78{border-bottom:",[0,2]," solid #f7f7fc;padding:",[0,16]," ",[0,32],"}\n.",[1],"download-recommend .",[1],"list .",[1],"item .",[1],"title.",[1],"data-v-0f961a78{color:#1c1c28;font-family:PingFangSC-Regular,PingFang SC;font-size:",[0,32],";font-weight:400;line-height:",[0,48],";word-break:break-all}\n.",[1],"download-recommend .",[1],"list .",[1],"item .",[1],"title .",[1],"keyword.",[1],"data-v-0f961a78{color:#fc5531}\n.",[1],"download-recommend .",[1],"list .",[1],"item .",[1],"desc.",[1],"data-v-0f961a78{-webkit-line-clamp:1;-webkit-box-orient:vertical;color:#999aaa;display:-webkit-box;font-family:PingFangSC-Regular,PingFang SC;font-size:",[0,28],";font-weight:400;line-height:",[0,44],";overflow:hidden;padding-top:",[0,16],";text-overflow:ellipsis}\n.",[1],"more-recommend-btn.",[1],"data-v-0f961a78{align-items:center;background:#f2f2f5;color:#8f8fa6;display:flex;font-family:PingFangSC-Regular,PingFang SC;font-size:",[0,24],";font-weight:400;height:",[0,96],";justify-content:center;line-height:",[0,96],"}\n.",[1],"more-recommend-btn .",[1],"go-home-text.",[1],"data-v-0f961a78{color:#277ccc}\n.",[1],"toast-block.",[1],"data-v-0f961a78{left:0;position:fixed;top:0;width:100%;z-index:1000}\n.",[1],"toast-block .",[1],"toast-content.",[1],"data-v-0f961a78{align-items:center;background:#f0f9ea;border:",[0,2]," solid #e1f2d8;border-radius:",[0,8],";display:flex;height:",[0,90],";justify-content:space-between;line-height:",[0,90],";margin:",[0,224]," ",[0,32]," 0;padding:0 ",[0,28],"}\n.",[1],"toast-block .",[1],"toast-content .",[1],"left-block.",[1],"data-v-0f961a78{align-items:center;display:flex}\n.",[1],"toast-block .",[1],"toast-content .",[1],"left-block wx-image.",[1],"data-v-0f961a78{height:",[0,44],";padding-right:",[0,20],";width:",[0,44],"}\n.",[1],"toast-block .",[1],"toast-content .",[1],"left-block wx-text.",[1],"data-v-0f961a78{color:#67c239;font-family:PingFangSC-Regular,PingFang SC;font-size:",[0,22],";font-weight:400}\n.",[1],"toast-block .",[1],"toast-content .",[1],"right-block.",[1],"data-v-0f961a78{align-items:center;display:flex;justify-content:center}\n.",[1],"toast-block .",[1],"toast-content .",[1],"right-block wx-image.",[1],"data-v-0f961a78{height:",[0,32],";width:",[0,32],"}\n.",[1],"toast-block .",[1],"errorModal.",[1],"data-v-0f961a78{background:#fef0f0;border:",[0,2]," solid #fde2e2}\n.",[1],"toast-block .",[1],"errorModal .",[1],"left-block wx-text.",[1],"data-v-0f961a78{color:#f56c6c}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/download/index.wxss:1:4070)",{path:"./pages/download/index.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/download/index.wxml'] = [ $gwx1, './pages/download/index.wxml' ];
		else __wxAppCode__['pages/download/index.wxml'] = $gwx1( './pages/download/index.wxml' );
				__wxAppCode__['pages/download/text-expandsion.wxss'] = setCssToHead([".",[1],"express.",[1],"data-v-22b44106{background-color:#fff;position:relative}\n.",[1],"express .",[1],"info.",[1],"data-v-22b44106,.",[1],"express.",[1],"data-v-22b44106{display:flex;flex-direction:column}\n.",[1],"express .",[1],"info .",[1],"content.",[1],"data-v-22b44106{background-color:#fff;color:#1c1c28;font-family:PingFangSC-Regular,PingFang SC;font-size:",[0,30],";font-weight:400;line-height:",[0,48],";text-align:justify;word-break:break-word}\n.",[1],"express .",[1],"info .",[1],"showbtn.",[1],"data-v-22b44106{align-items:center;background:linear-gradient(90deg,hsla(0,0%,100%,0),#fff 50%);bottom:0;display:flex;font-size:",[0,30],";justify-content:flex-end;line-height:",[0,48],";position:absolute;right:0;width:",[0,280],"}\n.",[1],"express .",[1],"info .",[1],"showbtn .",[1],"ellipsis.",[1],"data-v-22b44106{color:#1c1c28}\n.",[1],"express .",[1],"info .",[1],"showbtn .",[1],"text.",[1],"data-v-22b44106{color:#0078ff;margin-left:",[0,6],"}\n.",[1],"hidebtn.",[1],"data-v-22b44106{color:#0076ff;display:flex;flex:1;font-size:",[0,30],";justify-content:flex-end;margin-top:",[0,-48],"}\n.",[1],"hide.",[1],"data-v-22b44106{-webkit-line-clamp:4;-webkit-box-orient:vertical;display:-webkit-box;overflow:hidden;text-overflow:ellipsis;word-break:break-word}\n",],undefined,{path:"./pages/download/text-expandsion.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/download/text-expandsion.wxml'] = [ $gwx1, './pages/download/text-expandsion.wxml' ];
		else __wxAppCode__['pages/download/text-expandsion.wxml'] = $gwx1( './pages/download/text-expandsion.wxml' );
		 
     ;var __subPageFrameEndTime__ = Date.now() 	 