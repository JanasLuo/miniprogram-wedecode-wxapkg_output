/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx10=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx10:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx10 || [];
function gz$gwx10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_1)return __WXML_GLOBAL__.ops_cached.$gwx10_1
__WXML_GLOBAL__.ops_cached.$gwx10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([3,'background: none; overflow: visible;'])
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_1);return __WXML_GLOBAL__.ops_cached.$gwx10_1
}
function gz$gwx10_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_2)return __WXML_GLOBAL__.ops_cached.$gwx10_2
__WXML_GLOBAL__.ops_cached.$gwx10_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx10_2);return __WXML_GLOBAL__.ops_cached.$gwx10_2
}
function gz$gwx10_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_3)return __WXML_GLOBAL__.ops_cached.$gwx10_3
__WXML_GLOBAL__.ops_cached.$gwx10_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'warning-o'])
Z([3,'20rpx'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_3);return __WXML_GLOBAL__.ops_cached.$gwx10_3
}
function gz$gwx10_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_4)return __WXML_GLOBAL__.ops_cached.$gwx10_4
__WXML_GLOBAL__.ops_cached.$gwx10_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleChange'])
Z([3,'selector'])
Z([[7],[3,'range']])
Z([3,'label'])
Z([[7],[3,'pickerValue']])
Z([3,'arrow-down'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_4);return __WXML_GLOBAL__.ops_cached.$gwx10_4
}
function gz$gwx10_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_5)return __WXML_GLOBAL__.ops_cached.$gwx10_5
__WXML_GLOBAL__.ops_cached.$gwx10_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'popShow']])
Z([[7],[3,'text']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_5);return __WXML_GLOBAL__.ops_cached.$gwx10_5
}
function gz$gwx10_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_6)return __WXML_GLOBAL__.ops_cached.$gwx10_6
__WXML_GLOBAL__.ops_cached.$gwx10_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'main'])
Z([3,'details'])
Z([[2,'!=='],[[7],[3,'type']],[[7],[3,'SHEERCOOL']]])
Z(z[2])
Z(z[2])
Z([3,'onCloseContact'])
Z([[7],[3,'showContact']])
Z([3,'z-index: 1001; background-color: transparent !important'])
Z([3,'z-index: 1001'])
Z([[7],[3,'showPoster']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_6);return __WXML_GLOBAL__.ops_cached.$gwx10_6
}
function gz$gwx10_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_7)return __WXML_GLOBAL__.ops_cached.$gwx10_7
__WXML_GLOBAL__.ops_cached.$gwx10_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'main'])
Z([3,'toRegister'])
Z([3,'暂不加入'])
Z([3,'立即加入'])
Z([[7],[3,'showRegister']])
Z([[7],[3,'ruleText']])
Z([3,'z-index: 1001; background-color: transparent !important'])
Z([3,'z-index: 1001'])
Z([[7],[3,'showPoster']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_7);return __WXML_GLOBAL__.ops_cached.$gwx10_7
}
function gz$gwx10_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_8)return __WXML_GLOBAL__.ops_cached.$gwx10_8
__WXML_GLOBAL__.ops_cached.$gwx10_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx10_8);return __WXML_GLOBAL__.ops_cached.$gwx10_8
}
function gz$gwx10_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_9)return __WXML_GLOBAL__.ops_cached.$gwx10_9
__WXML_GLOBAL__.ops_cached.$gwx10_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bg'])
Z([[2,'&&'],[[7],[3,'prizeList']],[[6],[[7],[3,'prizeList']],[3,'length']]])
Z([3,'item'])
Z([[7],[3,'prizeList']])
Z([3,'id'])
Z([3,'prize_item'])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'prize_type']],[1,10]],[[2,'!'],[[6],[[7],[3,'item']],[3,'full_address']]]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'prize_type']],[1,10]],[[6],[[7],[3,'item']],[3,'full_address']]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'prize_type']],[1,20]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'prize_type']],[1,100]])
Z([3,'onCloseSubmitAddr'])
Z([3,'background: none; overflow: visible;'])
Z([[7],[3,'showSubmitAddr']])
Z([3,'form'])
Z([3,'form-content'])
Z([3,'setConsignee'])
Z([3,'请填写收件人姓名'])
Z([[6],[[7],[3,'formData']],[3,'consignee']])
Z([[6],[[7],[3,'requiredShow']],[3,'consignee']])
Z(z[16])
Z(z[14])
Z([3,'setPhone'])
Z([3,'请填写收件人电话'])
Z([3,'number'])
Z([[6],[[7],[3,'formData']],[3,'phone']])
Z([[6],[[7],[3,'requiredShow']],[3,'phone']])
Z(z[22])
Z(z[14])
Z([3,'setAddress'])
Z([3,'请填写收件人地址'])
Z([[6],[[7],[3,'formData']],[3,'full_address']])
Z([[6],[[7],[3,'requiredShow']],[3,'full_address']])
Z(z[29])
Z([3,'onCloseAddr'])
Z(z[11])
Z([[7],[3,'showAddr']])
Z([3,'onCloseStoreInfo'])
Z(z[11])
Z([[7],[3,'showStoreInfo']])
Z([3,'onCloseContact'])
Z([[7],[3,'showContact']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_9);return __WXML_GLOBAL__.ops_cached.$gwx10_9
}
function gz$gwx10_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_10)return __WXML_GLOBAL__.ops_cached.$gwx10_10
__WXML_GLOBAL__.ops_cached.$gwx10_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'result'])
Z([[2,'&&'],[1,false],[[2,'=='],[[7],[3,'status']],[1,4]]])
Z([[2,'=='],[[7],[3,'isEnrolled']],[1,1]])
Z([3,'z-index: 1001; background-color: transparent !important'])
Z([3,'z-index: 1001'])
Z([[7],[3,'showPoster']])
Z([[7],[3,'ruleText']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_10);return __WXML_GLOBAL__.ops_cached.$gwx10_10
}
function gz$gwx10_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_11)return __WXML_GLOBAL__.ops_cached.$gwx10_11
__WXML_GLOBAL__.ops_cached.$gwx10_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container-submitinfo'])
Z([3,'form'])
Z([3,'form-content'])
Z([3,'setRealName'])
Z([[2,'||'],[[7],[3,'showAgree']],[[7],[3,'maskShow']]])
Z([3,'请填写孩子的姓名'])
Z([[6],[[7],[3,'formData']],[3,'real_name']])
Z([[6],[[7],[3,'requiredShow']],[3,'real_name']])
Z([3,'请填写姓名'])
Z(z[2])
Z([3,'setBirthYear'])
Z([3,'请填写孩子的出生年份'])
Z([[7],[3,'birthYears']])
Z([[6],[[7],[3,'formData']],[3,'birth_year']])
Z([[6],[[7],[3,'requiredShow']],[3,'birth_year']])
Z([3,'请填写出生年份'])
Z(z[2])
Z([3,'setGender'])
Z([3,'请选择孩子的性别'])
Z([[7],[3,'genders']])
Z([[6],[[7],[3,'formData']],[3,'gender']])
Z([[6],[[7],[3,'requiredShow']],[3,'gender']])
Z([3,'请填写性别'])
Z(z[2])
Z([3,'setPhone'])
Z(z[4])
Z([3,'请填写手机号码'])
Z([3,'number'])
Z([[6],[[7],[3,'formData']],[3,'phone']])
Z([[6],[[7],[3,'requiredShow']],[3,'phone']])
Z(z[26])
Z(z[2])
Z([3,'setIdCard'])
Z(z[4])
Z([3,'请填写孩子的身份证号/护照号'])
Z([[6],[[7],[3,'formData']],[3,'id_card']])
Z([[6],[[7],[3,'requiredShow']],[3,'id_card']])
Z([3,'请填写身份证号/护照号'])
Z(z[2])
Z([3,'setLevel'])
Z([3,'请选择孩子的组别'])
Z([[7],[3,'levels']])
Z([[6],[[7],[3,'formData']],[3,'level']])
Z([[6],[[7],[3,'requiredShow']],[3,'level']])
Z(z[40])
Z(z[2])
Z([3,'setCityName'])
Z(z[4])
Z([3,'请填写您所在的城市和学校名称'])
Z([[6],[[7],[3,'formData']],[3,'city_name']])
Z([[6],[[7],[3,'requiredShow']],[3,'city_name']])
Z([3,'请填写城市'])
Z([3,'setDouyinAccount'])
Z(z[4])
Z([3,'请填写您的小红书号（选填）'])
Z([[6],[[7],[3,'formData']],[3,'xiaohongshu_id']])
Z([3,'setDouyinName'])
Z(z[4])
Z([3,'请填写您的小红书昵称（选填）'])
Z([[6],[[7],[3,'formData']],[3,'xiaohongshu_nickname']])
Z([3,'form-content fc-uploader'])
Z([3,'image'])
Z([3,'handleGotImg'])
Z([3,'handleDeleteImg'])
Z([3,'handleOversize'])
Z([1,true])
Z([[7],[3,'imgList']])
Z([1,1])
Z([[2,'*'],[[2,'*'],[1,6],[1,1024]],[1,1024]])
Z([3,'plus'])
Z([[6],[[7],[3,'requiredShow']],[3,'img']])
Z([3,'请上传照片'])
Z([[7],[3,'maskShow']])
Z([3,'at-dialog'])
Z([[7],[3,'showAgree']])
Z([3,'at-dialog__container'])
Z([3,'at-dialog__footer'])
Z([3,'onAgreeCancel'])
Z([3,'width: 180rpx'])
Z([3,'large'])
Z([3,'primary'])
Z([3,'onAgreeConfirm'])
Z([3,'width: 340rpx'])
Z([[2,'>'],[[7],[3,'readed']],[1,0]])
Z(z[79])
Z(z[80])
})(__WXML_GLOBAL__.ops_cached.$gwx10_11);return __WXML_GLOBAL__.ops_cached.$gwx10_11
}
function gz$gwx10_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_12)return __WXML_GLOBAL__.ops_cached.$gwx10_12
__WXML_GLOBAL__.ops_cached.$gwx10_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container-submitinfo'])
Z([3,'form'])
Z([3,'form-content'])
Z([3,'setRealName'])
Z([[2,'||'],[[7],[3,'showAgree']],[[7],[3,'maskShow']]])
Z([3,'请填写姓名'])
Z([[6],[[7],[3,'formData']],[3,'real_name']])
Z([[6],[[7],[3,'requiredShow']],[3,'real_name']])
Z(z[5])
Z(z[2])
Z([3,'setGender'])
Z([3,'请选择性别'])
Z([[7],[3,'genders']])
Z([[6],[[7],[3,'formData']],[3,'gender']])
Z([[6],[[7],[3,'requiredShow']],[3,'gender']])
Z([3,'请填写性别'])
Z(z[2])
Z([3,'setPhone'])
Z(z[4])
Z([3,'请填写手机号码'])
Z([3,'number'])
Z([[6],[[7],[3,'formData']],[3,'phone']])
Z([[6],[[7],[3,'requiredShow']],[3,'phone']])
Z(z[19])
Z([3,'form-content fc-uploader'])
Z([3,'image'])
Z([3,'handleGotImg'])
Z([3,'handleDeleteImg'])
Z([3,'handleOversize'])
Z([1,true])
Z([[7],[3,'imgList']])
Z([1,1])
Z([[2,'*'],[[2,'*'],[1,6],[1,1024]],[1,1024]])
Z([3,'plus'])
Z([[6],[[7],[3,'requiredShow']],[3,'img']])
Z([3,'请上传照片'])
Z([[7],[3,'maskShow']])
Z([3,'at-dialog'])
Z([[7],[3,'showAgree']])
Z([3,'at-dialog__container'])
Z([3,'at-dialog__footer'])
Z([3,'onAgreeCancel'])
Z([3,'width: 180rpx'])
Z([3,'large'])
Z([3,'primary'])
Z([3,'onAgreeConfirm'])
Z([3,'width: 340rpx'])
Z([[2,'>'],[[7],[3,'readed']],[1,0]])
Z(z[43])
Z(z[44])
})(__WXML_GLOBAL__.ops_cached.$gwx10_12);return __WXML_GLOBAL__.ops_cached.$gwx10_12
}
function gz$gwx10_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_13)return __WXML_GLOBAL__.ops_cached.$gwx10_13
__WXML_GLOBAL__.ops_cached.$gwx10_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx10_13);return __WXML_GLOBAL__.ops_cached.$gwx10_13
}
__WXML_GLOBAL__.ops_set.$gwx10=z;
__WXML_GLOBAL__.ops_init.$gwx10=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./packages/ice-star/components/contact/index.wxml','./packages/ice-star/components/info-input/index.wxml','./packages/ice-star/components/info-required/index.wxml','./packages/ice-star/components/info-select/index.wxml','./packages/ice-star/components/rule/index.wxml','./packages/ice-star/pages/details/details.wxml','./packages/ice-star/pages/home/home.wxml','./packages/ice-star/pages/loading/loading.wxml','./packages/ice-star/pages/prize/prize.wxml','./packages/ice-star/pages/result/result.wxml','./packages/ice-star/pages/submitinfo/submitinfo.wxml','./packages/ice-star/pages/submitsheercool/submitsheercool.wxml','./packages/ice-star/pages/video/video.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_1()
var oB=_mz(z,'van-popup',['bindclose',0,'customStyle',1,'show',1],[],e,s,gg)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx10_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx10_3()
var fE=_mz(z,'van-icon',['name',0,'size',1],[],e,s,gg)
_(r,fE)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx10_4()
var hG=_mz(z,'picker',['bindchange',0,'mode',1,'range',1,'rangeKey',2,'value',3],[],e,s,gg)
var oH=_n('van-icon')
_rz(z,oH,'name',5,e,s,gg)
_(hG,oH)
_(r,hG)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx10_5()
var oJ=_v()
_(r,oJ)
if(_oz(z,0,e,s,gg)){oJ.wxVkey=1
var lK=_v()
_(oJ,lK)
if(_oz(z,1,e,s,gg)){lK.wxVkey=1
}
lK.wxXCkey=1
}
oJ.wxXCkey=1
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx10_6()
var tM=_n('view')
_rz(z,tM,'class',0,e,s,gg)
var bO=_n('view')
_rz(z,bO,'class',1,e,s,gg)
var oP=_v()
_(bO,oP)
if(_oz(z,2,e,s,gg)){oP.wxVkey=1
}
var xQ=_v()
_(bO,xQ)
if(_oz(z,3,e,s,gg)){xQ.wxVkey=1
}
oP.wxXCkey=1
xQ.wxXCkey=1
_(tM,bO)
var eN=_v()
_(tM,eN)
if(_oz(z,4,e,s,gg)){eN.wxVkey=1
}
var oR=_mz(z,'contact',['bindclose',5,'show',1],[],e,s,gg)
_(tM,oR)
var fS=_mz(z,'van-popup',['customStyle',7,'overlayStyle',1,'show',2],[],e,s,gg)
_(tM,fS)
eN.wxXCkey=1
_(r,tM)
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx10_7()
var hU=_n('view')
_rz(z,hU,'class',0,e,s,gg)
var oV=_mz(z,'van-dialog',['showCancelButton',-1,'useSlot',-1,'bind:confirm',1,'cancelButtonText',1,'confirmButtonText',2,'show',3],[],e,s,gg)
_(hU,oV)
var cW=_n('rule')
_rz(z,cW,'text',5,e,s,gg)
_(hU,cW)
var oX=_mz(z,'van-popup',['customStyle',6,'overlayStyle',1,'show',2],[],e,s,gg)
_(hU,oX)
_(r,hU)
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx10_8()
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx10_9()
var t1=_n('view')
_rz(z,t1,'class',0,e,s,gg)
var e2=_v()
_(t1,e2)
if(_oz(z,1,e,s,gg)){e2.wxVkey=1
var b3=_v()
_(e2,b3)
var o4=function(o6,x5,f7,gg){
var h9=_n('view')
_rz(z,h9,'class',5,o6,x5,gg)
var o0=_v()
_(h9,o0)
if(_oz(z,6,o6,x5,gg)){o0.wxVkey=1
}
var cAB=_v()
_(h9,cAB)
if(_oz(z,7,o6,x5,gg)){cAB.wxVkey=1
}
var oBB=_v()
_(h9,oBB)
if(_oz(z,8,o6,x5,gg)){oBB.wxVkey=1
}
var lCB=_v()
_(h9,lCB)
if(_oz(z,9,o6,x5,gg)){lCB.wxVkey=1
}
o0.wxXCkey=1
cAB.wxXCkey=1
oBB.wxXCkey=1
lCB.wxXCkey=1
_(f7,h9)
return f7
}
b3.wxXCkey=2
_2z(z,3,o4,e,s,gg,b3,'item','index','id')
}
else{e2.wxVkey=2
}
var aDB=_mz(z,'van-popup',['bindclose',10,'customStyle',1,'show',2],[],e,s,gg)
var tEB=_n('form')
_rz(z,tEB,'class',13,e,s,gg)
var eFB=_n('view')
_rz(z,eFB,'class',14,e,s,gg)
var oHB=_mz(z,'info-input',['bindinput',15,'placeholder',1,'value',2],[],e,s,gg)
_(eFB,oHB)
var bGB=_v()
_(eFB,bGB)
if(_oz(z,18,e,s,gg)){bGB.wxVkey=1
var xIB=_n('info-required')
_rz(z,xIB,'text',19,e,s,gg)
_(bGB,xIB)
}
bGB.wxXCkey=1
bGB.wxXCkey=3
_(tEB,eFB)
var oJB=_n('view')
_rz(z,oJB,'class',20,e,s,gg)
var cLB=_mz(z,'info-input',['bindinput',21,'placeholder',1,'type',2,'value',3],[],e,s,gg)
_(oJB,cLB)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,25,e,s,gg)){fKB.wxVkey=1
var hMB=_n('info-required')
_rz(z,hMB,'text',26,e,s,gg)
_(fKB,hMB)
}
fKB.wxXCkey=1
fKB.wxXCkey=3
_(tEB,oJB)
var oNB=_n('view')
_rz(z,oNB,'class',27,e,s,gg)
var oPB=_mz(z,'info-input',['bindinput',28,'placeholder',1,'value',2],[],e,s,gg)
_(oNB,oPB)
var cOB=_v()
_(oNB,cOB)
if(_oz(z,31,e,s,gg)){cOB.wxVkey=1
var lQB=_n('info-required')
_rz(z,lQB,'text',32,e,s,gg)
_(cOB,lQB)
}
cOB.wxXCkey=1
cOB.wxXCkey=3
_(tEB,oNB)
_(aDB,tEB)
_(t1,aDB)
var aRB=_mz(z,'van-popup',['bindclose',33,'customStyle',1,'show',2],[],e,s,gg)
_(t1,aRB)
var tSB=_mz(z,'van-popup',['bindclose',36,'customStyle',1,'show',2],[],e,s,gg)
_(t1,tSB)
var eTB=_mz(z,'contact',['bindclose',39,'show',1],[],e,s,gg)
_(t1,eTB)
e2.wxXCkey=1
_(r,t1)
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx10_10()
var oVB=_n('view')
_rz(z,oVB,'class',0,e,s,gg)
var xWB=_v()
_(oVB,xWB)
if(_oz(z,1,e,s,gg)){xWB.wxVkey=1
}
else{xWB.wxVkey=2
var oXB=_v()
_(xWB,oXB)
if(_oz(z,2,e,s,gg)){oXB.wxVkey=1
}
oXB.wxXCkey=1
}
var fYB=_mz(z,'van-popup',['customStyle',3,'overlayStyle',1,'show',2],[],e,s,gg)
_(oVB,fYB)
var cZB=_n('rule')
_rz(z,cZB,'text',6,e,s,gg)
_(oVB,cZB)
xWB.wxXCkey=1
_(r,oVB)
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx10_11()
var o2B=_n('view')
_rz(z,o2B,'class',0,e,s,gg)
var o4B=_n('form')
_rz(z,o4B,'class',1,e,s,gg)
var l5B=_n('view')
_rz(z,l5B,'class',2,e,s,gg)
var t7B=_mz(z,'info-input',['bindinput',3,'disabled',1,'placeholder',2,'value',3],[],e,s,gg)
_(l5B,t7B)
var a6B=_v()
_(l5B,a6B)
if(_oz(z,7,e,s,gg)){a6B.wxVkey=1
var e8B=_n('info-required')
_rz(z,e8B,'text',8,e,s,gg)
_(a6B,e8B)
}
a6B.wxXCkey=1
a6B.wxXCkey=3
_(o4B,l5B)
var b9B=_n('view')
_rz(z,b9B,'class',9,e,s,gg)
var xAC=_mz(z,'info-select',['bindchange',10,'placeholder',1,'range',2,'value',3],[],e,s,gg)
_(b9B,xAC)
var o0B=_v()
_(b9B,o0B)
if(_oz(z,14,e,s,gg)){o0B.wxVkey=1
var oBC=_n('info-required')
_rz(z,oBC,'text',15,e,s,gg)
_(o0B,oBC)
}
o0B.wxXCkey=1
o0B.wxXCkey=3
_(o4B,b9B)
var fCC=_n('view')
_rz(z,fCC,'class',16,e,s,gg)
var hEC=_mz(z,'info-select',['bindchange',17,'placeholder',1,'range',2,'value',3],[],e,s,gg)
_(fCC,hEC)
var cDC=_v()
_(fCC,cDC)
if(_oz(z,21,e,s,gg)){cDC.wxVkey=1
var oFC=_n('info-required')
_rz(z,oFC,'text',22,e,s,gg)
_(cDC,oFC)
}
cDC.wxXCkey=1
cDC.wxXCkey=3
_(o4B,fCC)
var cGC=_n('view')
_rz(z,cGC,'class',23,e,s,gg)
var lIC=_mz(z,'info-input',['bindinput',24,'disabled',1,'placeholder',2,'type',3,'value',4],[],e,s,gg)
_(cGC,lIC)
var oHC=_v()
_(cGC,oHC)
if(_oz(z,29,e,s,gg)){oHC.wxVkey=1
var aJC=_n('info-required')
_rz(z,aJC,'text',30,e,s,gg)
_(oHC,aJC)
}
oHC.wxXCkey=1
oHC.wxXCkey=3
_(o4B,cGC)
var tKC=_n('view')
_rz(z,tKC,'class',31,e,s,gg)
var bMC=_mz(z,'info-input',['bindinput',32,'disabled',1,'placeholder',2,'value',3],[],e,s,gg)
_(tKC,bMC)
var eLC=_v()
_(tKC,eLC)
if(_oz(z,36,e,s,gg)){eLC.wxVkey=1
var oNC=_n('info-required')
_rz(z,oNC,'text',37,e,s,gg)
_(eLC,oNC)
}
eLC.wxXCkey=1
eLC.wxXCkey=3
_(o4B,tKC)
var xOC=_n('view')
_rz(z,xOC,'class',38,e,s,gg)
var fQC=_mz(z,'info-select',['bindchange',39,'placeholder',1,'range',2,'value',3],[],e,s,gg)
_(xOC,fQC)
var oPC=_v()
_(xOC,oPC)
if(_oz(z,43,e,s,gg)){oPC.wxVkey=1
var cRC=_n('info-required')
_rz(z,cRC,'text',44,e,s,gg)
_(oPC,cRC)
}
oPC.wxXCkey=1
oPC.wxXCkey=3
_(o4B,xOC)
var hSC=_n('view')
_rz(z,hSC,'class',45,e,s,gg)
var cUC=_mz(z,'info-input',['bindinput',46,'disabled',1,'placeholder',2,'value',3],[],e,s,gg)
_(hSC,cUC)
var oTC=_v()
_(hSC,oTC)
if(_oz(z,50,e,s,gg)){oTC.wxVkey=1
var oVC=_n('info-required')
_rz(z,oVC,'text',51,e,s,gg)
_(oTC,oVC)
}
oTC.wxXCkey=1
oTC.wxXCkey=3
_(o4B,hSC)
var lWC=_mz(z,'info-input',['bindinput',52,'disabled',1,'placeholder',2,'value',3],[],e,s,gg)
_(o4B,lWC)
var aXC=_mz(z,'info-input',['bindinput',56,'disabled',1,'placeholder',2,'value',3],[],e,s,gg)
_(o4B,aXC)
var tYC=_n('view')
_rz(z,tYC,'class',60,e,s,gg)
var b1C=_mz(z,'van-uploader',['accept',61,'bind:after-read',1,'bind:delete',2,'bind:oversize',3,'deletable',4,'fileList',5,'maxCount',6,'maxSize',7,'uploadIcon',8],[],e,s,gg)
_(tYC,b1C)
var eZC=_v()
_(tYC,eZC)
if(_oz(z,70,e,s,gg)){eZC.wxVkey=1
var o2C=_n('info-required')
_rz(z,o2C,'text',71,e,s,gg)
_(eZC,o2C)
}
eZC.wxXCkey=1
eZC.wxXCkey=3
_(o4B,tYC)
_(o2B,o4B)
var c3B=_v()
_(o2B,c3B)
if(_oz(z,72,e,s,gg)){c3B.wxVkey=1
}
var x3C=_mz(z,'van-popup',['round',-1,'class',73,'show',1],[],e,s,gg)
var o4C=_mz(z,'view',['catchtouchmove',-1,'class',75],[],e,s,gg)
var f5C=_n('view')
_rz(z,f5C,'class',76,e,s,gg)
var c6C=_mz(z,'van-button',['plain',-1,'round',-1,'bind:click',77,'customStyle',1,'size',2,'type',3],[],e,s,gg)
_(f5C,c6C)
var h7C=_mz(z,'van-button',['round',-1,'bind:click',81,'customStyle',1,'disabled',2,'size',3,'type',4],[],e,s,gg)
_(f5C,h7C)
_(o4C,f5C)
_(x3C,o4C)
_(o2B,x3C)
c3B.wxXCkey=1
_(r,o2B)
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx10_12()
var c9C=_n('view')
_rz(z,c9C,'class',0,e,s,gg)
var lAD=_n('form')
_rz(z,lAD,'class',1,e,s,gg)
var aBD=_n('view')
_rz(z,aBD,'class',2,e,s,gg)
var eDD=_mz(z,'info-input',['bindinput',3,'disabled',1,'placeholder',2,'value',3],[],e,s,gg)
_(aBD,eDD)
var tCD=_v()
_(aBD,tCD)
if(_oz(z,7,e,s,gg)){tCD.wxVkey=1
var bED=_n('info-required')
_rz(z,bED,'text',8,e,s,gg)
_(tCD,bED)
}
tCD.wxXCkey=1
tCD.wxXCkey=3
_(lAD,aBD)
var oFD=_n('view')
_rz(z,oFD,'class',9,e,s,gg)
var oHD=_mz(z,'info-select',['bindchange',10,'placeholder',1,'range',2,'value',3],[],e,s,gg)
_(oFD,oHD)
var xGD=_v()
_(oFD,xGD)
if(_oz(z,14,e,s,gg)){xGD.wxVkey=1
var fID=_n('info-required')
_rz(z,fID,'text',15,e,s,gg)
_(xGD,fID)
}
xGD.wxXCkey=1
xGD.wxXCkey=3
_(lAD,oFD)
var cJD=_n('view')
_rz(z,cJD,'class',16,e,s,gg)
var oLD=_mz(z,'info-input',['bindinput',17,'disabled',1,'placeholder',2,'type',3,'value',4],[],e,s,gg)
_(cJD,oLD)
var hKD=_v()
_(cJD,hKD)
if(_oz(z,22,e,s,gg)){hKD.wxVkey=1
var cMD=_n('info-required')
_rz(z,cMD,'text',23,e,s,gg)
_(hKD,cMD)
}
hKD.wxXCkey=1
hKD.wxXCkey=3
_(lAD,cJD)
var oND=_n('view')
_rz(z,oND,'class',24,e,s,gg)
var aPD=_mz(z,'van-uploader',['accept',25,'bind:after-read',1,'bind:delete',2,'bind:oversize',3,'deletable',4,'fileList',5,'maxCount',6,'maxSize',7,'uploadIcon',8],[],e,s,gg)
_(oND,aPD)
var lOD=_v()
_(oND,lOD)
if(_oz(z,34,e,s,gg)){lOD.wxVkey=1
var tQD=_n('info-required')
_rz(z,tQD,'text',35,e,s,gg)
_(lOD,tQD)
}
lOD.wxXCkey=1
lOD.wxXCkey=3
_(lAD,oND)
_(c9C,lAD)
var o0C=_v()
_(c9C,o0C)
if(_oz(z,36,e,s,gg)){o0C.wxVkey=1
}
var eRD=_mz(z,'van-popup',['round',-1,'class',37,'show',1],[],e,s,gg)
var bSD=_mz(z,'view',['catchtouchmove',-1,'class',39],[],e,s,gg)
var oTD=_n('view')
_rz(z,oTD,'class',40,e,s,gg)
var xUD=_mz(z,'van-button',['plain',-1,'round',-1,'bind:click',41,'customStyle',1,'size',2,'type',3],[],e,s,gg)
_(oTD,xUD)
var oVD=_mz(z,'van-button',['round',-1,'bind:click',45,'customStyle',1,'disabled',2,'size',3,'type',4],[],e,s,gg)
_(oTD,oVD)
_(bSD,oTD)
_(eRD,bSD)
_(c9C,eRD)
o0C.wxXCkey=1
_(r,c9C)
return r
}
e_[x[11]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx10_13()
return r
}
e_[x[12]]={f:m12,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['packages/ice-star/components/contact/index.json'] = {"component":true,"usingComponents":{"van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ice-star/components/contact/index.wxml'] = [$gwx10, './packages/ice-star/components/contact/index.wxml'];else __wxAppCode__['packages/ice-star/components/contact/index.wxml'] = $gwx10( './packages/ice-star/components/contact/index.wxml' );
		__wxAppCode__['packages/ice-star/components/info-input/index.json'] = {"component":true,"usingComponents":{"van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ice-star/components/info-input/index.wxml'] = [$gwx10, './packages/ice-star/components/info-input/index.wxml'];else __wxAppCode__['packages/ice-star/components/info-input/index.wxml'] = $gwx10( './packages/ice-star/components/info-input/index.wxml' );
		__wxAppCode__['packages/ice-star/components/info-required/index.json'] = {"component":true,"usingComponents":{"van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ice-star/components/info-required/index.wxml'] = [$gwx10, './packages/ice-star/components/info-required/index.wxml'];else __wxAppCode__['packages/ice-star/components/info-required/index.wxml'] = $gwx10( './packages/ice-star/components/info-required/index.wxml' );
		__wxAppCode__['packages/ice-star/components/info-select/index.json'] = {"component":true,"usingComponents":{"van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ice-star/components/info-select/index.wxml'] = [$gwx10, './packages/ice-star/components/info-select/index.wxml'];else __wxAppCode__['packages/ice-star/components/info-select/index.wxml'] = $gwx10( './packages/ice-star/components/info-select/index.wxml' );
		__wxAppCode__['packages/ice-star/components/rule/index.json'] = {"component":true,"usingComponents":{"van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ice-star/components/rule/index.wxml'] = [$gwx10, './packages/ice-star/components/rule/index.wxml'];else __wxAppCode__['packages/ice-star/components/rule/index.wxml'] = $gwx10( './packages/ice-star/components/rule/index.wxml' );
		__wxAppCode__['packages/ice-star/pages/details/details.json'] = {"usingComponents":{"contact":"/packages/ice-star/components/contact/index","van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"},"navigationStyle":"default"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ice-star/pages/details/details.wxml'] = [$gwx10, './packages/ice-star/pages/details/details.wxml'];else __wxAppCode__['packages/ice-star/pages/details/details.wxml'] = $gwx10( './packages/ice-star/pages/details/details.wxml' );
		__wxAppCode__['packages/ice-star/pages/home/home.json'] = {"usingComponents":{"rule":"/packages/ice-star/components/rule/index","van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"},"navigationStyle":"default"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ice-star/pages/home/home.wxml'] = [$gwx10, './packages/ice-star/pages/home/home.wxml'];else __wxAppCode__['packages/ice-star/pages/home/home.wxml'] = $gwx10( './packages/ice-star/pages/home/home.wxml' );
		__wxAppCode__['packages/ice-star/pages/loading/loading.json'] = {"usingComponents":{"van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"},"navigationStyle":"default"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ice-star/pages/loading/loading.wxml'] = [$gwx10, './packages/ice-star/pages/loading/loading.wxml'];else __wxAppCode__['packages/ice-star/pages/loading/loading.wxml'] = $gwx10( './packages/ice-star/pages/loading/loading.wxml' );
		__wxAppCode__['packages/ice-star/pages/prize/prize.json'] = {"usingComponents":{"contact":"/packages/ice-star/components/contact/index","info-input":"/packages/ice-star/components/info-input/index","info-required":"/packages/ice-star/components/info-required/index","van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"},"navigationStyle":"default"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ice-star/pages/prize/prize.wxml'] = [$gwx10, './packages/ice-star/pages/prize/prize.wxml'];else __wxAppCode__['packages/ice-star/pages/prize/prize.wxml'] = $gwx10( './packages/ice-star/pages/prize/prize.wxml' );
		__wxAppCode__['packages/ice-star/pages/result/result.json'] = {"usingComponents":{"rule":"/packages/ice-star/components/rule/index","van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"},"navigationStyle":"default"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ice-star/pages/result/result.wxml'] = [$gwx10, './packages/ice-star/pages/result/result.wxml'];else __wxAppCode__['packages/ice-star/pages/result/result.wxml'] = $gwx10( './packages/ice-star/pages/result/result.wxml' );
		__wxAppCode__['packages/ice-star/pages/submitinfo/submitinfo.json'] = {"disableScroll":true,"navigationStyle":"default","usingComponents":{"info-select":"/packages/ice-star/components/info-select/index","info-input":"/packages/ice-star/components/info-input/index","info-required":"/packages/ice-star/components/info-required/index","van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ice-star/pages/submitinfo/submitinfo.wxml'] = [$gwx10, './packages/ice-star/pages/submitinfo/submitinfo.wxml'];else __wxAppCode__['packages/ice-star/pages/submitinfo/submitinfo.wxml'] = $gwx10( './packages/ice-star/pages/submitinfo/submitinfo.wxml' );
		__wxAppCode__['packages/ice-star/pages/submitsheercool/submitsheercool.json'] = {"disableScroll":true,"navigationStyle":"default","usingComponents":{"info-select":"/packages/ice-star/components/info-select/index","info-input":"/packages/ice-star/components/info-input/index","info-required":"/packages/ice-star/components/info-required/index","van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ice-star/pages/submitsheercool/submitsheercool.wxml'] = [$gwx10, './packages/ice-star/pages/submitsheercool/submitsheercool.wxml'];else __wxAppCode__['packages/ice-star/pages/submitsheercool/submitsheercool.wxml'] = $gwx10( './packages/ice-star/pages/submitsheercool/submitsheercool.wxml' );
		__wxAppCode__['packages/ice-star/pages/video/video.json'] = {"usingComponents":{"van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"},"navigationStyle":"default"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ice-star/pages/video/video.wxml'] = [$gwx10, './packages/ice-star/pages/video/video.wxml'];else __wxAppCode__['packages/ice-star/pages/video/video.wxml'] = $gwx10( './packages/ice-star/pages/video/video.wxml' );
	
	__wxRoute = 'packages/ice-star/components/contact/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ice-star/components/contact/index.js';	define("packages/ice-star/components/contact/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[9609],{48427:(e,o,s)=>{s(68070);var n=s(3242);Component({properties:{show:{type:Boolean,value:!1}},data:{icons:n},methods:{onClose:function(){this.triggerEvent("close")}}})},68070:(e,o,s)=>{s.r(o)}},e=>{e.O(0,[9351],(()=>(48427,e(e.s=48427)))),e.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("packages/ice-star/components/contact/index.js");
 		__wxRoute = 'packages/ice-star/components/info-input/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ice-star/components/info-input/index.js';	define("packages/ice-star/components/info-input/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[8815],{36727:(e,n,t)=>{t(22877),Component({properties:{value:{},placeholder:String,type:String,maxlength:Number,disabled:Boolean},methods:{handleInput:function(e){this.triggerEvent("input",e.detail)}}})},22877:(e,n,t)=>{t.r(n)}},e=>{e(e.s=36727)}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("packages/ice-star/components/info-input/index.js");
 		__wxRoute = 'packages/ice-star/components/info-required/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ice-star/components/info-required/index.js';	define("packages/ice-star/components/info-required/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[3404],{23211:(e,p,s)=>{s(37398),Component({properties:{text:String}})},37398:(e,p,s)=>{s.r(p)}},e=>{e(e.s=23211)}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("packages/ice-star/components/info-required/index.js");
 		__wxRoute = 'packages/ice-star/components/info-select/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ice-star/components/info-select/index.js';	define("packages/ice-star/components/info-select/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[2414],{72992:(e,a,t)=>{t(6903),Component({properties:{range:{},value:{},placeholder:String},data:{pickerValue:-1},methods:{handleChange:function(e){var a=Number(e.detail.value);this.setData({pickerValue:a}),this.triggerEvent("change",{value:a>-1?this.data.range[a].value:""})}},observers:{value:function(e){this.setData({pickerValue:this.data.range.findIndex((function(a){return a.value===e}))})}}})},6903:(e,a,t)=>{t.r(a)}},e=>{e(e.s=72992)}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("packages/ice-star/components/info-select/index.js");
 		__wxRoute = 'packages/ice-star/components/rule/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ice-star/components/rule/index.js';	define("packages/ice-star/components/rule/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[4418],{18129:(p,o,t)=>{t(22402),Component({properties:{text:{type:String,value:""}},data:{popShow:!1},methods:{popShow:function(){this.setData({popShow:!this.data.popShow})}}})},22402:(p,o,t)=>{t.r(o)}},p=>{p(p.s=18129)}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("packages/ice-star/components/rule/index.js");
 		__wxRoute = 'packages/ice-star/pages/loading/loading';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ice-star/pages/loading/loading.js';	define("packages/ice-star/pages/loading/loading.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[8979],{94705:(t,a,e)=>{var s=e(19193),i=s(e(98896)),l=s(e(40516));e(10583);var n=getApp(),o=e(34282).post,c="/gatepath/wechat.club.vote.detail",d="sheercool";Page({title:"斐凡之星loading",data:{SHEERCOOL:d,type:null,percent:80,status:1,isEnrolled:null,enrollStatus:0,activityId:null,name:null,level:null},onProgressEnd:function(t){if(100===t.detail.curPercent)if(this.data.type===d||4!=this.data.status&&7!=this.data.status){var a=encodeURIComponent(this.data.poster);wx.redirectTo({url:"../home/home?status=".concat(this.data.status,"&isEnrolled=").concat(this.data.isEnrolled,"&activityId=").concat(this.data.activityId,"&poster=").concat(a,"&type=").concat(this.data.type)})}else wx.redirectTo({url:"../result/result?status=".concat(this.data.status,"&isEnrolled=").concat(this.data.isEnrolled,"&enrollStatus=").concat(this.data.enrollStatus,"&activityId=").concat(this.data.activityId,"&name=").concat(this.data.name,"&level=").concat(this.data.level)})},getVoteDetail:function(){var t=this;return(0,l.default)(i.default.mark((function a(){var e,s,l,d;return i.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.next=2,o({url:c,data:{id:t.data.activityId}});case 2:e=a.sent,s=e.data,l=s.status,d=s.data,1===l&&(t.setData({status:d.status,isEnrolled:d.is_enrolled}),n.globalData.specialStarRule=d.content);case 7:case"end":return a.stop()}}),a)})))()},getInfo:function(){var t=this,a={url:c,data:{id:this.data.activityId}},e={url:"/gatepath/wechat.club.vote.enrollDetail",data:{id:this.data.activityId}};Promise.all([o(a),o(e)]).then((function(a){console.log(a);var e=a[0].data,s=a[1].data;1===e.status&&(t.setData({status:e.data.status,isEnrolled:e.data.is_enrolled,percent:100}),n.globalData.specialStarRule=e.data.content),1===s.status&&t.setData({enrollStatus:s.data.enroll_status,name:s.data.real_name,poster:s.data.poster,level:s.data.level})}))},onLoad:function(t){t&&t.activityId?(t.type?wx.reportEvent("sheercool_source",{source_id:t.sourceId,activity_id:t.activityId}):wx.reportEvent("ice_star_source",{source_id:t.sourceId,activity_id:t.activityId}),this.setData({activityId:t.activityId,type:t.type||""}),this.getInfo()):wx.showToast({title:"活动id不能为空",icon:"none",duration:2e3})},onShow:function(){}})},10583:(t,a,e)=>{e.r(a)}},t=>{t.O(0,[1216,9351],(()=>(94705,t(t.s=94705)))),t.O()}]);
//# sourceMappingURL=loading.js.map 
 			}); 	require("packages/ice-star/pages/loading/loading.js");
 		__wxRoute = 'packages/ice-star/pages/submitinfo/submitinfo';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ice-star/pages/submitinfo/submitinfo.js';	define("packages/ice-star/pages/submitinfo/submitinfo.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[9777],{67491:(e,t,a)=>{var n=a(19193),r=n(a(98896)),i=n(a(80843)),s=n(a(40516));function o(e,t){var a=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),a.push.apply(a,n)}return a}function l(e){for(var t=1;t<arguments.length;t++){var a=null!=arguments[t]?arguments[t]:{};t%2?o(Object(a),!0).forEach((function(t){(0,i.default)(e,t,a[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(a)):o(Object(a)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(a,t))}))}return e}a(81645);var u=getApp(),c=a(34282).post,d=a(23939).setRichImgClass;Page({title:"斐凡之星填写个人信息",data:{showAgree:!1,agree:!1,readed:5,agreementContent:"",birthYears:function(){for(var e=(new Date).getFullYear(),t=[],a=0;a<20;a++){var n=(e-a).toString();if(t.push({value:n,label:n}),n<=2004)break}return t}(),genders:[{value:"1",label:"男性"},{value:"2",label:"女性"}],levels:[{value:"小学组",label:"小学组"},{value:"中学组",label:"中学组"}],imgList:[],maskShow:!1,student:{},activityId:null,formData:{real_name:"",birth_year:"",gender:"",phone:"",id_card:"",level:"",city_name:"",xiaohongshu_id:"",xiaohongshu_nickname:"",img:""},requiredShow:{real_name:!1,birth_year:!1,gender:!1,phone:!1,id_card:!1,level:!1,city_name:!1,img:!1}},onLoad:function(e){this.setData({activityId:e.activityId,"formData.id":e.activityId})},getAgreement:function(){var e=this;return(0,s.default)(r.default.mark((function t(){var a,n,i,s;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,c({url:"/gatepath/wechat.user.passport.getAgreement",loading:!0,errorTip:!0,data:{alias:"club_bing"}});case 2:a=t.sent,n=a.data,i=n.status,s=n.data,1===i&&e.setData({agreementContent:d(s)});case 7:case"end":return t.stop()}}),t)})))()},onAgreeShow:function(){var e=this;return(0,s.default)(r.default.mark((function t(){return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e.data.agreementContent){t.next=3;break}return t.next=3,e.getAgreement();case 3:e.data.agreementContent&&(e.setData({showAgree:!0}),e.startReadTimer()),e.setData({showAgree:!0}),e.startReadTimer();case 6:case"end":return t.stop()}}),t)})))()},onAgreeConfirm:function(){this.setData({agree:!0,showAgree:!1})},onAgreeCancel:function(){this.data.readed>0&&(this.stopReadTimer(),this.setData({readed:5})),this.setData({agree:!1,showAgree:!1})},startReadTimer:function(){var e=this;this.stopReadTimer(),this.readTimer=setInterval((function(){var t=e.data.readed;t>0?e.setData({readed:t-1}):e.stopReadTimer()}),1e3)},stopReadTimer:function(){this.readTimer&&(clearInterval(this.readTimer),this.readTimer=null)},setFieldValue:function(e,t){var a;void 0===this.data.requiredShow["".concat(e)]?this.setData((0,i.default)({},"formData.".concat(e),t)):this.setData((a={},(0,i.default)(a,"formData.".concat(e),t),(0,i.default)(a,"requiredShow.".concat(e),!t),a))},setRealName:function(e){this.setFieldValue("real_name",e.detail.value)},setBirthYear:function(e){this.setFieldValue("birth_year",e.detail.value)},setGender:function(e){this.setFieldValue("gender",e.detail.value)},setLevel:function(e){this.setFieldValue("level",e.detail.value)},setPhone:function(e){this.setFieldValue("phone",e.detail.value)},setIdCard:function(e){this.setFieldValue("id_card",e.detail.value)},setCityName:function(e){this.setFieldValue("city_name",e.detail.value)},setSportYear:function(e){this.setFieldValue("sport_year",e.detail.value)},setClubName:function(e){this.setFieldValue("club_name",e.detail.value)},setHonors:function(e){this.setFieldValue("honors",e.detail)},setPublicity:function(e){this.setFieldValue("publicity",e.detail.value)},setDouyinAccount:function(e){this.setFieldValue("xiaohongshu_id",e.detail.value)},setDouyinName:function(e){this.setFieldValue("xiaohongshu_nickname",e.detail.value)},setPtrId:function(e){this.setFieldValue("ptr_id",e.detail.value)},handleGotImg:function(e){var t=this;return(0,s.default)(r.default.mark((function a(){var n,i,s,o;return r.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return n=e.detail.file,a.next=3,t.compressImg(n);case 3:return i=a.sent,console.log("压缩图片url",i),a.next=7,t.uploadImg(i);case 7:s=a.sent,o=s.url,console.log("上传图片url",o),o&&t.setData({imgList:[l(l({},n),{},{url:o})]}),t.setFieldValue("img",o);case 12:case"end":return a.stop()}}),a)})))()},handleDeleteImg:function(){this.setData({imgList:[]}),this.setFieldValue("img","")},handleOversize:function(){wx.showToast({title:"图片大小超过限制",icon:"none"})},submitInfo:function(){var e=!0;for(var t in this.data.requiredShow)this.data.formData[t]||(e=!1,this.setData((0,i.default)({},"requiredShow.".concat(t),!0)));e&&(this.data.agree?this.setData({student:this.data.formData,maskShow:!0}):this.onAgreeShow())},beforeSubmit:function(){var e,t=this;wx.requestSubscribeMessage({tmplIds:["pZ0im-XI66-WJ8mDp_sCXhLjEtWSrQNZG3Na-0CcVyU","QMa6k6AUUmCiy2YxrXkJcahhJJmtXDnQZmNiho6UcuY"],complete:(e=(0,s.default)(r.default.mark((function e(){return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.submitEnroll();case 2:case"end":return e.stop()}}),e)}))),function(){return e.apply(this,arguments)})})},submitEnroll:function(){var e=this;return(0,s.default)(r.default.mark((function t(){var a,n,i,s;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,c({url:"/gatepath/wechat.club.vote.enroll",loading:!0,errorTip:!0,data:e.data.formData});case 2:a=t.sent,n=a.data,i=n.status,s=n.data,1===i&&(wx.reLaunch({url:"../loading/loading?activityId=".concat(e.data.activityId)}),console.log("提交报名信息",s));case 7:case"end":return t.stop()}}),t)})))()},compressImg:function(e){return new Promise((function(t,a){e.size<=1048576?t(e.path):wx.compressImage({src:e.path,success:function(e){t(e.tempFilePath)},fail:function(e){wx.showToast({title:e.errMsg||"网络忙，请重试",icon:"none",duration:2e3}),a(e)}})}))},uploadImg:function(e){var t=wx.getStorageSync("session3rd");return new Promise((function(a,n){wx.showLoading({title:"上传中",mask:!0}),wx.uploadFile({url:"".concat(u.globalData.host).concat("/gatepath/wechat.club.upload.image"),filePath:e,name:"file",formData:{id_shop:u.globalData.shopId,session3rd:t},success:function(e){try{var t=JSON.parse(e.data);t.status&&1==t.status?(wx.hideLoading(),a(t.data)):(wx.showToast({title:t.msg?t.msg:"网络忙，请重试",icon:"none",duration:2e3}),n(t))}catch(e){wx.showToast({title:t.msg?t.msg:"网络忙，请重试",icon:"none",duration:2e3}),n(t)}},fail:function(e){console.log(e,"err"),wx.showToast({title:e.errMsg||"网络忙，请重试",icon:"none",duration:2e3}),n(e)}})}))},closePop:function(){this.setData({maskShow:!1})},onShareAppMessage:function(){var e=this.data.activityId;return{title:"寻找FILA KIDS凌空冰雪星，一起诠释优雅力量",imageUrl:"https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/ice_star/share.jpg",path:"/packages/ice-star/pages/loading/loading?activityId=".concat(e,"&sourceId=default_share")}}})},81645:(e,t,a)=>{a.r(t)}},e=>{e.O(0,[1216,9351],(()=>(67491,e(e.s=67491)))),e.O()}]);
//# sourceMappingURL=submitinfo.js.map 
 			}); 	require("packages/ice-star/pages/submitinfo/submitinfo.js");
 		__wxRoute = 'packages/ice-star/pages/submitsheercool/submitsheercool';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ice-star/pages/submitsheercool/submitsheercool.js';	define("packages/ice-star/pages/submitsheercool/submitsheercool.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[9619],{89555:(e,t,a)=>{var n=a(19193),r=n(a(98896)),i=n(a(80843)),s=n(a(40516));function o(e,t){var a=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),a.push.apply(a,n)}return a}function l(e){for(var t=1;t<arguments.length;t++){var a=null!=arguments[t]?arguments[t]:{};t%2?o(Object(a),!0).forEach((function(t){(0,i.default)(e,t,a[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(a)):o(Object(a)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(a,t))}))}return e}a(66852);var u=getApp(),c=a(34282).post,d=a(23939).setRichImgClass;Page({title:"冰雪星填写个人信息",data:{SHEERCOOL:"sheercool",type:null,showAgree:!1,agree:!1,readed:5,agreementContent:"",birthYears:function(){for(var e=(new Date).getFullYear(),t=[],a=0;a<20;a++){var n=(e-a).toString();if(t.push({value:n,label:n}),n<=2004)break}return t}(),genders:[{value:"1",label:"男性"},{value:"2",label:"女性"}],levels:[{value:"小学组",label:"小学组"},{value:"中学组",label:"中学组"}],imgList:[],maskShow:!1,student:{},activityId:null,formData:{real_name:"",birth_year:"-",gender:"",phone:"",id_card:"-",level:"-",city_name:"-",xiaohongshu_id:"-",xiaohongshu_nickname:"-",img:""},requiredShow:{real_name:!1,birth_year:!1,gender:!1,phone:!1,id_card:!1,level:!1,city_name:!1,img:!1}},onLoad:function(e){wx.showLoading(),this.setData({activityId:e.activityId,"formData.id":e.activityId,type:e.type}),wx.hideLoading()},getAgreement:function(){var e=this;return(0,s.default)(r.default.mark((function t(){var a,n,i,s;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,c({url:"/gatepath/wechat.user.passport.getAgreement",loading:!0,errorTip:!0,data:{alias:"club_bing"}});case 2:a=t.sent,n=a.data,i=n.status,s=n.data,1===i&&e.setData({agreementContent:d(s)});case 7:case"end":return t.stop()}}),t)})))()},onAgreeShow:function(){var e=this;return(0,s.default)(r.default.mark((function t(){return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e.data.agreementContent){t.next=3;break}return t.next=3,e.getAgreement();case 3:e.data.agreementContent&&(e.setData({showAgree:!0}),e.startReadTimer()),e.setData({showAgree:!0}),e.startReadTimer();case 6:case"end":return t.stop()}}),t)})))()},onAgreeConfirm:function(){this.setData({agree:!0,showAgree:!1})},onAgreeCancel:function(){this.data.readed>0&&(this.stopReadTimer(),this.setData({readed:5})),this.setData({agree:!1,showAgree:!1})},startReadTimer:function(){var e=this;this.stopReadTimer(),this.readTimer=setInterval((function(){var t=e.data.readed;t>0?e.setData({readed:t-1}):e.stopReadTimer()}),1e3)},stopReadTimer:function(){this.readTimer&&(clearInterval(this.readTimer),this.readTimer=null)},setFieldValue:function(e,t){var a;void 0===this.data.requiredShow["".concat(e)]?this.setData((0,i.default)({},"formData.".concat(e),t)):this.setData((a={},(0,i.default)(a,"formData.".concat(e),t),(0,i.default)(a,"requiredShow.".concat(e),!t),a))},setRealName:function(e){this.setFieldValue("real_name",e.detail.value)},setBirthYear:function(e){this.setFieldValue("birth_year",e.detail.value)},setGender:function(e){this.setFieldValue("gender",e.detail.value)},setLevel:function(e){this.setFieldValue("level",e.detail.value)},setPhone:function(e){this.setFieldValue("phone",e.detail.value)},setIdCard:function(e){this.setFieldValue("id_card",e.detail.value)},setCityName:function(e){this.setFieldValue("city_name",e.detail.value)},setSportYear:function(e){this.setFieldValue("sport_year",e.detail.value)},setClubName:function(e){this.setFieldValue("club_name",e.detail.value)},setHonors:function(e){this.setFieldValue("honors",e.detail)},setPublicity:function(e){this.setFieldValue("publicity",e.detail.value)},setDouyinAccount:function(e){this.setFieldValue("xiaohongshu_id",e.detail.value)},setDouyinName:function(e){this.setFieldValue("xiaohongshu_nickname",e.detail.value)},setPtrId:function(e){this.setFieldValue("ptr_id",e.detail.value)},handleGotImg:function(e){var t=this;return(0,s.default)(r.default.mark((function a(){var n,i,s,o;return r.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return n=e.detail.file,a.next=3,t.compressImg(n);case 3:return i=a.sent,console.log("压缩图片url",i),a.next=7,t.uploadImg(i);case 7:s=a.sent,o=s.url,console.log("上传图片url",o),o&&t.setData({imgList:[l(l({},n),{},{url:o})]}),t.setFieldValue("img",o);case 12:case"end":return a.stop()}}),a)})))()},handleDeleteImg:function(){this.setData({imgList:[]}),this.setFieldValue("img","")},handleOversize:function(){wx.showToast({title:"图片大小超过限制",icon:"none"})},submitInfo:function(){var e=!0;for(var t in this.data.requiredShow)this.data.formData[t]||(e=!1,this.setData((0,i.default)({},"requiredShow.".concat(t),!0)));e&&(this.data.agree?this.setData({student:this.data.formData,maskShow:!0}):this.onAgreeShow())},beforeSubmit:function(){var e,t=this;wx.requestSubscribeMessage({tmplIds:["pZ0im-XI66-WJ8mDp_sCXhLjEtWSrQNZG3Na-0CcVyU","QMa6k6AUUmCiy2YxrXkJcahhJJmtXDnQZmNiho6UcuY"],complete:(e=(0,s.default)(r.default.mark((function e(){return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.submitEnroll();case 2:case"end":return e.stop()}}),e)}))),function(){return e.apply(this,arguments)})})},submitEnroll:function(){var e=this;return(0,s.default)(r.default.mark((function t(){var a,n,i,s;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,c({url:"/gatepath/wechat.club.vote.enroll",loading:!0,errorTip:!0,data:e.data.formData});case 2:a=t.sent,n=a.data,i=n.status,s=n.data,1===i&&(wx.reLaunch({url:"../loading/loading?activityId=".concat(e.data.activityId,"&type=").concat(e.data.type)}),console.log("提交报名信息",s));case 7:case"end":return t.stop()}}),t)})))()},compressImg:function(e){return new Promise((function(t,a){e.size<=1048576?t(e.path):wx.compressImage({src:e.path,success:function(e){t(e.tempFilePath)},fail:function(e){wx.showToast({title:e.errMsg||"网络忙，请重试",icon:"none",duration:2e3}),a(e)}})}))},uploadImg:function(e){var t=wx.getStorageSync("session3rd");return new Promise((function(a,n){wx.showLoading({title:"上传中",mask:!0}),wx.uploadFile({url:"".concat(u.globalData.host).concat("/gatepath/wechat.club.upload.image"),filePath:e,name:"file",formData:{id_shop:u.globalData.shopId,session3rd:t},success:function(e){try{var t=JSON.parse(e.data);t.status&&1==t.status?(wx.hideLoading(),a(t.data)):(wx.showToast({title:t.msg?t.msg:"网络忙，请重试",icon:"none",duration:2e3}),n(t))}catch(e){wx.showToast({title:t.msg?t.msg:"网络忙，请重试",icon:"none",duration:2e3}),n(t)}},fail:function(e){console.log(e,"err"),wx.showToast({title:e.errMsg||"网络忙，请重试",icon:"none",duration:2e3}),n(e)}})}))},closePop:function(){this.setData({maskShow:!1})},onShareAppMessage:function(){var e=this.data.activityId;return{title:"参与FILA KIDS雪酷俱乐部开板日报名，一起诠释优雅力量",imageUrl:"https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/ice_star/sheercool/share.jpg",path:"/packages/ice-star/pages/loading/loading?activityId=".concat(e,"&sourceId=default_share")}}})},66852:(e,t,a)=>{a.r(t)}},e=>{e.O(0,[1216,9351],(()=>(89555,e(e.s=89555)))),e.O()}]);
//# sourceMappingURL=submitsheercool.js.map 
 			}); 	require("packages/ice-star/pages/submitsheercool/submitsheercool.js");
 		__wxRoute = 'packages/ice-star/pages/home/home';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ice-star/pages/home/home.js';	define("packages/ice-star/pages/home/home.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[9764],{27128:(t,e,a)=>{var s=a(19193),o=s(a(98896)),i=s(a(40516));a(76447);var n=getApp(),r=a(23939),c=r.checkRegistered,l=r.setRichImgClass,u=a(54577).savePoster,d=n.globalData.icons,p="sheercool";Page({title:"冰雪星首页",data:{icons:d,SHEERCOOL:p,type:null,disabledBtnText:"报名已结束",status:1,isEnrolled:0,userType:3,showRegister:!1,activityId:null,ruleText:"",showPoster:!1,posterPath:""},onLoad:function(t){t&&this.setData({status:t.status,isEnrolled:t.isEnrolled,activityId:t.activityId,posterPath:decodeURIComponent(t.poster),disabledBtnText:"1"===t.status?"报名未开始":"报名已结束",type:t.type,ruleText:n.globalData.specialStarRule?l(n.globalData.specialStarRule):""})},onShareAppMessage:function(){var t=this.data.activityId;return{title:this.data.type===p?"参与FILA KIDS雪酷俱乐部开板日报名，一起诠释优雅力量":"寻找FILA KIDS凌空冰雪星，一起诠释优雅力量",imageUrl:this.data.type===p?"https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/ice_star/sheercool/share.jpg":"https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/ice_star/share.jpg",path:"/packages/ice-star/pages/loading/loading?activityId=".concat(t,"&sourceId=default_share")}},toEnroll:function(){var t=this;return(0,i.default)(o.default.mark((function e(){return o.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,c();case 2:if(e.sent){e.next=5;break}return e.abrupt("return");case 5:t.data.type===p?wx.navigateTo({url:"../submitsheercool/submitsheercool?activityId=".concat(t.data.activityId,"&type=").concat(t.data.type)}):wx.navigateTo({url:"../submitinfo/submitinfo?activityId=".concat(t.data.activityId,"&type=").concat(t.data.type)});case 6:case"end":return e.stop()}}),e)})))()},toEnrollDetail:function(){wx.navigateTo({url:"../details/details?activityId=".concat(this.data.activityId,"&type=").concat(this.data.type)})},toRegister:function(){wx.navigateTo({url:"/pages/my/register/index"})},toPlayVideo:function(){wx.navigateTo({url:"../video/video"})},onPosterSave:function(){var t=this;return(0,i.default)(o.default.mark((function e(){return o.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:wx.downloadFile({url:t.data.posterPath,success:function(){var e=(0,i.default)(o.default.mark((function e(a){return o.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,u(a.tempFilePath);case 2:t.onPosterClose();case 3:case"end":return e.stop()}}),e)})));return function(t){return e.apply(this,arguments)}}()});case 1:case"end":return e.stop()}}),e)})))()},onPosterShow:function(){this.setData({showPoster:!0})},onPosterClose:function(){this.setData({showPoster:!1})}})},76447:(t,e,a)=>{a.r(e)}},t=>{t.O(0,[1216,9351],(()=>(27128,t(t.s=27128)))),t.O()}]);
//# sourceMappingURL=home.js.map 
 			}); 	require("packages/ice-star/pages/home/home.js");
 		__wxRoute = 'packages/ice-star/pages/details/details';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ice-star/pages/details/details.js';	define("packages/ice-star/pages/details/details.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[62],{69278:(t,a,e)=>{var s=e(19193),n=s(e(98896)),o=s(e(40516));e(88418);var r=getApp(),i=e(34282).post,c=e(54577).savePoster,u=r.globalData.icons,l="sheercool";Page({data:{SHEERCOOL:l,type:null,student:{},activityId:null,icons:u,showPoster:!1,posterPath:"",showContact:!1},onLoad:function(t){this.setData({activityId:t.activityId,type:t.type});var a=t.activityId;this.getEnrollDetail(a)},onShareAppMessage:function(){var t=this.data.activityId;return{title:this.data.type===l?"参与FILA KIDS雪酷俱乐部开板日报名，一起诠释优雅力量":"寻找FILA KIDS凌空冰雪星，一起诠释优雅力量",imageUrl:this.data.type===l?"https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/ice_star/sheercool/share.jpg":"https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/ice_star/share.jpg",path:"/packages/ice-star/pages/loading/loading?activityId=".concat(t,"&sourceId=default_share")}},onPreviewImg:function(){var t=this.data.student.img;wx.previewImage({current:t,urls:[t]})},onPosterSave:function(){var t=this;return(0,o.default)(n.default.mark((function a(){return n.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:wx.downloadFile({url:t.data.posterPath,success:function(){var a=(0,o.default)(n.default.mark((function a(e){return n.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.next=2,c(e.tempFilePath);case 2:t.onPosterClose();case 3:case"end":return a.stop()}}),a)})));return function(t){return a.apply(this,arguments)}}()});case 1:case"end":return a.stop()}}),a)})))()},onPosterShow:function(){this.setData({showPoster:!0})},onPosterClose:function(){this.setData({showPoster:!1})},onOpenContact:function(){this.setData({showContact:!0})},onCloseContact:function(){this.setData({showContact:!1})},getEnrollDetail:function(t){var a=this;return(0,o.default)(n.default.mark((function e(){var s,o,r,c;return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,i({url:"/gatepath/wechat.club.vote.enrollDetail",loading:!0,errorTip:!0,data:{id:t}});case 2:s=e.sent,o=s.data,r=o.status,c=o.data,1===r&&(a.setData({student:c,posterPath:c.poster}),console.log("查看报名详情",c));case 7:case"end":return e.stop()}}),e)})))()}})},88418:(t,a,e)=>{e.r(a)}},t=>{t.O(0,[1216,9351],(()=>(69278,t(t.s=69278)))),t.O()}]);
//# sourceMappingURL=details.js.map 
 			}); 	require("packages/ice-star/pages/details/details.js");
 		__wxRoute = 'packages/ice-star/pages/video/video';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ice-star/pages/video/video.js';	define("packages/ice-star/pages/video/video.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[5806],{28498:(a,e,s)=>{s(66434),Page({title:"斐凡之星视频预览",data:{},onShareAppMessage:function(){var a=this.data.activityId;return{title:"寻找FILA KIDS凌空冰雪星，一起诠释优雅力量",imageUrl:"https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/ice_star/share.jpg",path:"/packages/ice-star/pages/loading/loading?activityId=".concat(a,"&sourceId=default_share")}}})},66434:(a,e,s)=>{s.r(e)}},a=>{a(a.s=28498)}]);
//# sourceMappingURL=video.js.map 
 			}); 	require("packages/ice-star/pages/video/video.js");
 		__wxRoute = 'packages/ice-star/pages/result/result';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ice-star/pages/result/result.js';	define("packages/ice-star/pages/result/result.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[2509],{61053:(t,e,a)=>{var n=a(19193),o=n(a(98896)),i=n(a(40516));a(9865);var r=getApp(),s=a(34282).post,l=r.globalData.icons,c=a(23939).setRichImgClass,u=a(61737),d=u.createPoster,f=u.savePoster;Page({title:"斐凡之星结果公示",data:{icons:l,status:null,isEnrolled:null,enrollStatus:null,activityId:null,ruleText:null,posterPath:null,showPoster:!1},onLoad:function(t){t&&this.setData({status:t.status,isEnrolled:t.isEnrolled,name:t.name,level:t.level,enrollStatus:t.enrollStatus,activityId:t.activityId,ruleText:r.globalData.specialStarRule?c(r.globalData.specialStarRule):""})},onShareAppMessage:function(){var t=this.data.activityId;return{title:"寻找FILA KIDS凌空冰雪星，一起诠释优雅力量",imageUrl:"https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/ice_star/share.jpg",path:"/packages/ice-star/pages/loading/loading?activityId=".concat(t,"&sourceId=default_share")}},onPosterCreate:function(){var t=this;return(0,i.default)(o.default.mark((function e(){var a,n,i,r;return o.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t.data.posterPath){e.next=10;break}return e.next=3,t.getTitle();case 3:return a=e.sent,n=a.img,i=a.real_name,e.next=8,d({image:n,name:i,level:t.data.level});case 8:r=e.sent,t.setData({posterPath:r});case 10:t.onPosterShow();case 11:case"end":return e.stop()}}),e)})))()},onPosterSave:function(){var t=this;return(0,i.default)(o.default.mark((function e(){return o.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,f(t.data.posterPath);case 2:t.onPosterClose();case 3:case"end":return e.stop()}}),e)})))()},onPosterShow:function(){this.setData({showPoster:!0})},onPosterClose:function(){this.setData({showPoster:!1})},toAlbum:function(){wx.navigateTo({url:"../album/album?activityId=".concat(this.data.activityId)})},toPrize:function(){wx.navigateTo({url:"../prize/prize?activityId=".concat(this.data.activityId)})},toUploadVideo:function(){wx.navigateTo({url:"../uploadvideo/uploadvideo?activityId=".concat(this.data.activityId,"&name=").concat(this.data.name)})},getTitle:function(){var t=this;return(0,i.default)(o.default.mark((function e(){var a,n,i,r;return o.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,s({url:"/gatepath/wechat.club.vote.myTitle",loading:!0,errorTip:!0,data:{id:t.data.activityId}});case 2:if(a=e.sent,n=a.data,i=n.status,r=n.data,1!==i){e.next=8;break}return e.abrupt("return",r);case 8:case"end":return e.stop()}}),e)})))()}})},61737:(t,e,a)=>{var n=a(19193),o=n(a(98896)),i=n(a(40516)),r=getApp().globalData.ratio,s=a(54577),l=s.savePoster,c=s.roundRect;function u(){return(u=(0,i.default)(o.default.mark((function t(e){var a,n,i;return o.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.image,n=e.name,i=e.level,wx.showLoading(),t.abrupt("return",new Promise((function(t,e){wx.downloadFile({url:a,success:function(a){var o=wx.createCanvasContext("poster"),r=a.tempFilePath;o.save(),c(o,0,0,660,934,0),o.clip(),o.drawImage(r,0,0,660,934),o.restore(),d(o,{text:n,size:42,color:"#2A395B",weight:"bold",align:"center",baseline:"top",x:330,y:662}),d(o,{text:i,size:17,color:"#ffffff",weight:"normal",align:"center",baseline:"top",x:330,y:577}),o.draw(!0,(function(){wx.canvasToTempFilePath({canvasId:"poster",fileType:"jpg",success:function(e){wx.hideLoading(),t(e.tempFilePath)},fail:function(t){console.log(t),e(t)}})}))},fail:function(t){console.log(t),e(t)}})})));case 3:case"end":return t.stop()}}),t)})))).apply(this,arguments)}function d(t,e){var a=e.text,n=void 0===a?"":a,o=e.color,i=void 0===o?"#000":o,s=e.style,l=void 0===s?"normal":s,c=e.weight,u=void 0===c?"normal":c,d=e.size,f=void 0===d?14*r:d,p=e.family,v=void 0===p?"PingFangSC-Regular, PingFang SC":p,h=e.align,g=void 0===h?"left":h,m=e.baseline,w=void 0===m?"middle":m,x=e.x,P=void 0===x?0:x,y=e.y,b=void 0===y?0:y;n&&(t.fillStyle=i,t.font="".concat(l," ").concat(u," ").concat(Math.round(f)+"px"," ").concat(v),t.setTextAlign(g),t.setTextBaseline(w),t.fillText(n,P,b))}t.exports={createPoster:function(t){return u.apply(this,arguments)},savePoster:l}},9865:(t,e,a)=>{a.r(e)}},t=>{t.O(0,[1216,9351],(()=>(61053,t(t.s=61053)))),t.O()}]);
//# sourceMappingURL=result.js.map 
 			}); 	require("packages/ice-star/pages/result/result.js");
 		__wxRoute = 'packages/ice-star/pages/prize/prize';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ice-star/pages/prize/prize.js';	define("packages/ice-star/pages/prize/prize.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[1303],{78787:(t,e,a)=>{var i=a(19193),n=i(a(98896)),r=i(a(40516)),s=i(a(80843));a(77658);var o=a(34282).post,d=a(3242);Page({title:"斐凡之星我的奖品",data:{ICONS:d,showContact:!1,activityId:null,prizeList:[],showSubmitAddr:!1,showAddr:!1,showStoreInfo:!1,formData:{consignee:"",phone:"",full_address:""},requiredShow:{consignee:!1,phone:!1,full_address:!1},currentPrize:null},onLoad:function(t){t&&this.setData({activityId:t.activityId}),this.getPrizeList()},onShareAppMessage:function(){var t=this.data.activityId;return{title:"寻找FILA KIDS凌空冰雪星，一起诠释优雅力量",imageUrl:"https://deansel-1255566742.cos.ap-shanghai.myqcloud.com/filakids/ice_star/share.jpg",path:"/packages/ice-star/pages/loading/loading?activityId=".concat(t,"&sourceId=default_share")}},setFieldValue:function(t,e){var a;void 0===this.data.requiredShow["".concat(t)]?this.setData((0,s.default)({},"formData.".concat(t),e)):this.setData((a={},(0,s.default)(a,"formData.".concat(t),e),(0,s.default)(a,"requiredShow.".concat(t),!e),a))},setConsignee:function(t){this.setFieldValue("consignee",t.detail.value)},setPhone:function(t){this.setFieldValue("phone",t.detail.value)},setAddress:function(t){this.setFieldValue("full_address",t.detail.value)},onConfirmAddr:function(){var t=!0;for(var e in this.data.requiredShow)this.data.formData[e]||(t=!1,this.setData((0,s.default)({},"requiredShow.".concat(e),!0)));t&&this.fillAddress()},onCheckCoupon:function(){wx.navigateToMiniProgram({appId:"wx723bb5bb25362f6c",path:"pages/sub/user/mytickets/mytickets",envVersion:"trial"})},onOpenAddr:function(t){var e=t.currentTarget.dataset.index;this.setData({showAddr:!0,currentPrize:this.data.prizeList[e]})},onCloseAddr:function(){this.setData({showAddr:!1,currentPrize:null})},onOpenSubmitAddr:function(t){var e=t.currentTarget.dataset.index;this.setData({showSubmitAddr:!0,"formData.id":this.data.prizeList[e].id})},onCloseSubmitAddr:function(){this.setData({showSubmitAddr:!1,"formData.id":null})},onCloseStoreInfo:function(){this.setData({showStoreInfo:!1,currentPrize:null})},onOpenStoreInfo:function(t){var e=t.currentTarget.dataset.index;this.setData({showStoreInfo:!0,currentPrize:this.data.prizeList[e]})},onOpenContact:function(){this.setData({showContact:!0})},onCloseContact:function(){this.setData({showContact:!1})},getPrizeList:function(){var t=this;return(0,r.default)(n.default.mark((function e(){var a,i,r,s;return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,o({url:"/gatepath/wechat.club.vote.myPrize",loading:!0,errorTip:!0,data:{id:t.data.activityId}});case 2:a=e.sent,i=a.data,r=i.status,s=i.data,1===r&&t.setData({prizeList:s.list});case 7:case"end":return e.stop()}}),e)})))()},fillAddress:function(){var t=this;return(0,r.default)(n.default.mark((function e(){return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,o({url:"/gatepath/wechat.club.vote.fillAddress",loading:!0,errorTip:!0,data:t.data.formData});case 2:if(1!==e.sent.data.status){e.next=8;break}return e.next=7,t.getPrizeList();case 7:t.onCloseSubmitAddr();case 8:case"end":return e.stop()}}),e)})))()}})},77658:(t,e,a)=>{a.r(e)}},t=>{t.O(0,[1216,9351],(()=>(78787,t(t.s=78787)))),t.O()}]);
//# sourceMappingURL=prize.js.map 
 			}); 	require("packages/ice-star/pages/prize/prize.js");
 	