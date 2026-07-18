/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx0=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx0:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx0 || [];
function gz$gwx0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_1)return __WXML_GLOBAL__.ops_cached.$gwx0_1
__WXML_GLOBAL__.ops_cached.$gwx0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'pageTitle']])
Z([[7],[3,'alias']])
Z([3,'.main'])
Z([[7],[3,'modules']])
Z([[7],[3,'topH']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_1);return __WXML_GLOBAL__.ops_cached.$gwx0_1
}
function gz$gwx0_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_2)return __WXML_GLOBAL__.ops_cached.$gwx0_2
__WXML_GLOBAL__.ops_cached.$gwx0_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'#000'])
Z([3,'background-color:#fff'])
Z([1,false])
Z([[7],[3,'pageTitle']])
Z(z[0])
Z([[2,'==='],[[7],[3,'showPage']],[1,true]])
Z([3,'main page-safe-bottom'])
Z([3,'.main'])
Z([[7],[3,'modules']])
Z([[7],[3,'topH']])
Z([[6],[[7],[3,'tagData']],[3,'actions']])
Z([[2,'?:'],[[2,'=='],[[7],[3,'index']],[1,0]],[1,'bindAll'],[1,'bindTag']])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'k']],[[6],[[7],[3,'item']],[3,'active']]],[1,'#002965'],[1,'#969799']])
Z([3,'tag-warp'])
Z([[6],[[7],[3,'item']],[3,'k']])
Z([3,''])
Z([3,'exchange-list pt_20r'])
Z([[7],[3,'filtersList']])
Z([[9],[[9],[[10],[[7],[3,'filtersList']]],[[8],'icons',[[7],[3,'icons']]]],[[8],'title',[1,'暂无兑换商品']]])
Z([3,'more'])
Z([[2,'==='],[[7],[3,'showPage']],[1,false]])
Z([3,'fail'])
Z([3,'onPickerClose'])
Z([3,'at-picker'])
Z([3,'z-index: 10000'])
Z([3,'z-index: 1000'])
Z([3,'bottom'])
Z([[6],[[7],[3,'picker']],[3,'show']])
Z(z[22])
Z([3,'onPickerConfirm'])
Z([[6],[[7],[3,'picker']],[3,'data']])
Z(z[23])
Z([[6],[[7],[3,'picker']],[3,'title']])
Z([3,'value'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_2);return __WXML_GLOBAL__.ops_cached.$gwx0_2
}
__WXML_GLOBAL__.ops_set.$gwx0=z;
__WXML_GLOBAL__.ops_init.$gwx0=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/subject/custom/index.wxml','./pages/subject/memberActivities/index.wxml','/template/fail.wxml','/template/more.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_1()
var oB=_n('navbar')
_rz(z,oB,'title',0,e,s,gg)
_(r,oB)
var xC=_mz(z,'custom-module',['aliasName',1,'containerSelector',1,'content',2,'offsetTop',3],[],e,s,gg)
_(r,xC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx0_2()
var fE=e_[x[1]].i
_ai(fE,x[2],e_,x[1],1,1)
_ai(fE,x[3],e_,x[1],2,2)
var hG=_mz(z,'navbar',['backColor',0,'customStyle',1,'showBack',1,'title',2,'titleColor',3],[],e,s,gg)
_(r,hG)
var cF=_v()
_(r,cF)
if(_oz(z,5,e,s,gg)){cF.wxVkey=1
var oH=_n('view')
_rz(z,oH,'class',6,e,s,gg)
var cI=_mz(z,'custom-module',['containerSelector',7,'content',1,'offsetTop',2],[],e,s,gg)
_(oH,cI)
var oJ=_v()
_(oH,oJ)
var lK=function(tM,aL,eN,gg){
var oP=_mz(z,'van-tag',['round',-1,'bind:tap',11,'color',1,'customClass',2,'data-key',3,'textColor',4],[],tM,aL,gg)
_(eN,oP)
return eN
}
oJ.wxXCkey=4
_2z(z,10,lK,e,s,gg,oJ,'item','index','')
var xQ=_n('view')
_rz(z,xQ,'class',16,e,s,gg)
var oR=_n('exchangeList')
_rz(z,oR,'exchangeList',17,e,s,gg)
_(xQ,oR)
var fS=_v()
_(xQ,fS)
var cT=_oz(z,19,e,s,gg)
var hU=_gd(x[1],cT,e_,d_)
if(hU){
var oV=_1z(z,18,e,s,gg) || {}
var cur_globalf=gg.f
fS.wxXCkey=3
hU(oV,oV,fS,gg)
gg.f=cur_globalf
}
else _w(cT,x[1],4,1079)
_(oH,xQ)
_(cF,oH)
}
else if(_oz(z,20,e,s,gg)){cF.wxVkey=2
var cW=_v()
_(cF,cW)
var oX=_oz(z,21,e,s,gg)
var lY=_gd(x[1],oX,e_,d_)
if(lY){
var aZ={}
var cur_globalf=gg.f
cW.wxXCkey=3
lY(aZ,aZ,cW,gg)
gg.f=cur_globalf
}
else _w(oX,x[1],6,49)
}
var t1=_mz(z,'van-popup',['closeOnClickOverlay',-1,'round',-1,'bind:close',22,'class',1,'customStyle',2,'overlayStyle',3,'position',4,'show',5],[],e,s,gg)
var e2=_mz(z,'van-picker',['showToolbar',-1,'bind:cancel',28,'bind:confirm',1,'columns',2,'id',3,'title',4,'valueKey',5],[],e,s,gg)
_(t1,e2)
_(r,t1)
cF.wxXCkey=1
cF.wxXCkey=3
fE.pop()
fE.pop()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[x[2],x[3]],ic:[]}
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
	__wxAppCode__['pages/subject/custom/index.json'] = {"navigationBarTitleText":"斐凡成长俱乐部","usingComponents":{"van-datetime-picker":"../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../@vant/weapp/dist/toast/index","van-button":"../../../@vant/weapp/dist/button/index","van-calendar":"../../../@vant/weapp/dist/calendar/index","van-card":"../../../@vant/weapp/dist/card/index","van-cell":"../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../@vant/weapp/dist/field/index","van-icon":"../../../@vant/weapp/dist/icon/index","van-loading":"../../../@vant/weapp/dist/loading/index","van-picker":"../../../@vant/weapp/dist/picker/index","van-popup":"../../../@vant/weapp/dist/popup/index","van-search":"../../../@vant/weapp/dist/search/index","van-stepper":"../../../@vant/weapp/dist/stepper/index","van-steps":"../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../@vant/weapp/dist/tab/index","van-tabs":"../../../@vant/weapp/dist/tabs/index","van-tag":"../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../@vant/weapp/dist/empty/index","van-overlay":"../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../@vant/weapp/dist/sticky/index","van-transition":"../../../@vant/weapp/dist/transition/index","van-row":"../../../@vant/weapp/dist/row/index","van-col":"../../../@vant/weapp/dist/col/index","convert-image":"../../../components/convertImg/convertImg","navbar":"../../../components/navbar/index","nav-box":"../../../components/nav/nav-box/index","nav-holder":"../../../components/nav/nav-holder/index","nav-logo":"../../../components/nav/nav-logo/index","mp-loading":"../../../components/mp-loading/index","register-dialog":"../../../components/register-dialog/index","exchangeList":"../../../components/exchangeList/index","custom-module":"../../../components/custom-module/index","module-index":"../../../components/custom-module/module-index/index","filter-bar":"../../../components/filter-bar/filter-bar","state-tag":"../../../components/state-tag/state-tag","tabs":"../../../components/tabs/index","empty":"../../../components/empty/index","footer-bar":"../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../components/agreement-popup/agreement-popup","pagination":"../../../components/pagination/index","success":"../../../components/success/success","section-title":"../../../components/section-title/section-title","qrcode":"../../../components/qrcode/qrcode","writeoff-popup":"../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../components/radio-buttons/radio-buttons","poster-popup":"../../../components/poster-popup/poster-popup","activity-tabs":"../../../components/activity-tabs/activity-tabs","match-card":"../../../components/match-card/match-card","movable-float":"../../../components/movable-float/movable-float","event-card":"../../../components/event-card/event-card","page-holder":"../../../components/page-holder/page-holder","point-confirmation":"../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/subject/custom/index.wxml'] = [$gwx0, './pages/subject/custom/index.wxml'];else __wxAppCode__['pages/subject/custom/index.wxml'] = $gwx0( './pages/subject/custom/index.wxml' );
		__wxAppCode__['pages/subject/memberActivities/index.json'] = {"navigationBarTitleText":"FILA FITNESS CLUB","enablePullDownRefresh":true,"usingComponents":{"van-datetime-picker":"../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../@vant/weapp/dist/toast/index","van-button":"../../../@vant/weapp/dist/button/index","van-calendar":"../../../@vant/weapp/dist/calendar/index","van-card":"../../../@vant/weapp/dist/card/index","van-cell":"../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../@vant/weapp/dist/field/index","van-icon":"../../../@vant/weapp/dist/icon/index","van-loading":"../../../@vant/weapp/dist/loading/index","van-picker":"../../../@vant/weapp/dist/picker/index","van-popup":"../../../@vant/weapp/dist/popup/index","van-search":"../../../@vant/weapp/dist/search/index","van-stepper":"../../../@vant/weapp/dist/stepper/index","van-steps":"../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../@vant/weapp/dist/tab/index","van-tabs":"../../../@vant/weapp/dist/tabs/index","van-tag":"../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../@vant/weapp/dist/empty/index","van-overlay":"../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../@vant/weapp/dist/sticky/index","van-transition":"../../../@vant/weapp/dist/transition/index","van-row":"../../../@vant/weapp/dist/row/index","van-col":"../../../@vant/weapp/dist/col/index","convert-image":"../../../components/convertImg/convertImg","navbar":"../../../components/navbar/index","nav-box":"../../../components/nav/nav-box/index","nav-holder":"../../../components/nav/nav-holder/index","nav-logo":"../../../components/nav/nav-logo/index","mp-loading":"../../../components/mp-loading/index","register-dialog":"../../../components/register-dialog/index","exchangeList":"../../../components/exchangeList/index","custom-module":"../../../components/custom-module/index","module-index":"../../../components/custom-module/module-index/index","filter-bar":"../../../components/filter-bar/filter-bar","state-tag":"../../../components/state-tag/state-tag","tabs":"../../../components/tabs/index","empty":"../../../components/empty/index","footer-bar":"../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../components/agreement-popup/agreement-popup","pagination":"../../../components/pagination/index","success":"../../../components/success/success","section-title":"../../../components/section-title/section-title","qrcode":"../../../components/qrcode/qrcode","writeoff-popup":"../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../components/radio-buttons/radio-buttons","poster-popup":"../../../components/poster-popup/poster-popup","activity-tabs":"../../../components/activity-tabs/activity-tabs","match-card":"../../../components/match-card/match-card","movable-float":"../../../components/movable-float/movable-float","event-card":"../../../components/event-card/event-card","page-holder":"../../../components/page-holder/page-holder","point-confirmation":"../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/subject/memberActivities/index.wxml'] = [$gwx0, './pages/subject/memberActivities/index.wxml'];else __wxAppCode__['pages/subject/memberActivities/index.wxml'] = $gwx0( './pages/subject/memberActivities/index.wxml' );
	
	__wxRoute = 'pages/subject/memberActivities/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/subject/memberActivities/index.js';	define("pages/subject/memberActivities/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[3413],{6470:(t,a,e)=>{var i=e(19193),n=i(e(98896)),s=i(e(70050)),r=i(e(40516)),c=i(e(80843));function o(t,a){var e=Object.keys(t);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(t);a&&(i=i.filter((function(a){return Object.getOwnPropertyDescriptor(t,a).enumerable}))),e.push.apply(e,i)}return e}function l(t){for(var a=1;a<arguments.length;a++){var e=null!=arguments[a]?arguments[a]:{};a%2?o(Object(e),!0).forEach((function(a){(0,c.default)(t,a,e[a])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(e)):o(Object(e)).forEach((function(a){Object.defineProperty(t,a,Object.getOwnPropertyDescriptor(e,a))}))}return t}e(37311);var u=getApp(),f=u.globalData,d=f.icons,g=f.barH,v=f.topH,h=f.PAGE_MODULES,p=f.isiPhoneX,k=e(34282).post,w="/gatepath/wechat.point.memberactivitycenter.getWriteOffCodeExchangeList";Page({data:{icons:d,barH:g,topH:v,isiPhoneX:p,pageTitle:"会员活动中心",city:{index:0,actions:[{k:"",value:"全部",alias:"活动城市"}],active:{k:"",value:"全部",alias:"活动城市"}},type:{index:0,actions:[{k:"",value:"全部",alias:"活动类型"}],active:{k:"",value:"全部",alias:"活动类型"}},state:{index:0,actions:[{k:"",value:"全部",alias:"活动状态"}],active:{k:"",value:"全部",alias:"活动状态"}},picker:{show:!1,filter:null,title:"",data:[]},filtersList:{loading:!1,more:null,limit:10,page:1,list:[],flag:1},tagData:{actions:[{k:"0",value:"全部",active:"0"}],active:"",flag:1}},onPickerShow:function(t){var a=this,e=t.currentTarget.dataset.filter,i=this.data[e],n=i.index,s=i.actions;this.setData({picker:{show:!0,filter:e,title:s[0].alias,data:s}},(function(){wx.nextTick((function(){a.selectComponent("#at-picker").setIndexes([n])}))}))},onPickerClose:function(){this.setData({"picker.show":!1})},onPickerConfirm:function(t){var a,e=t.detail,i=e.index,n=e.value,s=this.data.picker.filter,r=this.data[s].active;n.k!==r.k?(this.setData((a={},(0,c.default)(a,"".concat(s,".index"),i),(0,c.default)(a,"".concat(s,".active"),n),(0,c.default)(a,"picker.show",!1),a)),this.getFiltersList()):this.setData({"picker.show":!1})},loadPage:function(){var t=this;return(0,r.default)(n.default.mark((function a(){var e,i,s,r;return n.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.next=2,k({url:h,success:function(){return t.setData({showPage:!0})},fail:function(){return t.setData({showPage:!1})},data:{id:"a",alias:"memberActivities"}});case 2:e=a.sent,i=e.data,s=i.status,r=i.data,1===s&&t.setData({modules:r.items});case 7:case"end":return a.stop()}}),a)})))()},getFiltersList:function(){var t=arguments,a=this;return(0,r.default)(n.default.mark((function e(){var i,r,c,o,l,u,f,d,g,v,h,p,D,b,y,m,x,P,O;return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=t.length>0&&void 0!==t[0]?t[0]:1,r=t.length>1?t[1]:void 0,c=a.data,o=c.city,l=c.type,u=c.state,f=c.tagData,d=a.data.filtersList,g=d.loading,v=d.more,0==f.active?(h="",a.setData({"tagData.flag":1})):h=f.active,!(g||1!==i&&!1===v)){e.next=9;break}return e.abrupt("return");case 9:return e.next=11,k({url:w,data:{page:i,city:o.active.k,type:l.active.k,status:u.active.k,tag:h}});case 11:p=e.sent,D=p.data,b=D.status,y=D.msg,m=D.data,1==b&&m?(m.map((function(t){t.range_user=t.range_user.split(",").sort();var a=t.range_user.length;for(var e in t.range_user){var i=t.range_user[e];1==a?t.isShow=5==i||6==i:2==a&&5==t.range_user[0]&&6==t.range_user[1]?t.isShow=!0:t.isShow=!1}return t})),x=a.data.filtersList.list,P=1===i?m:[].concat((0,s.default)(x),(0,s.default)(m)),O=""!=m,a.setData({"filtersList.list":P,"filtersList.more":O,"filtersList.page":i}),1==i&&wx.createSelectorQuery().select(".bannerWrap").boundingClientRect((function(t){if(null!=t&&t.height){var a=t.height;wx.pageScrollTo({scrollTop:a,duration:100})}})).exec()):wx.showToast({title:y,icon:"none",duration:2e3}),r&&wx.stopPullDownRefresh();case 18:case"end":return e.stop()}}),e)})))()},getFilter:function(){var t=this;return(0,r.default)(n.default.mark((function a(){var e,i,r,c,o,u,f,d,g;return n.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return e=t.data,i=e.city,r=e.type,c=e.state,o=e.tagData,a.next=3,k({url:"/gatepath/wechat.point.memberactivitycenter.getFilters",data:{}});case 3:u=a.sent,f=u.data,d=f.status,g=f.data,1==d&&t.setData({city:l(l({},i),{},{actions:[].concat((0,s.default)(i.actions),(0,s.default)(g.citys))}),type:l(l({},r),{},{actions:[].concat((0,s.default)(r.actions),(0,s.default)(g.types))}),state:l(l({},c),{},{actions:[].concat((0,s.default)(c.actions),(0,s.default)(g.status))}),tagData:l(l({},o),{},{actions:[].concat((0,s.default)(o.actions),(0,s.default)(g.tags))})});case 8:case"end":return a.stop()}}),a)})))()},bindTag:function(t){var a=t.currentTarget.dataset.key,e=this.data.tagData,i="",n=e.actions.map((function(t){return t.k==a&&t.active==a?t.active="":t.k==a&&(t.active=a),t}));e.actions.map((function(t){var a=t.active;a&&0!=a&&(i=""==i?a:i+","+a)})),n[0].active=""==i?0:"",this.setData({"tagData.active":i,"tagData.actions":n,"tagData.flag":0}),this.getFiltersList()},bindAll:function(t){var a=this.data.tagData,e=a.actions.map((function(t,a){return t.active="",t.active=0==a?0:"",t}));this.setData({"tagData.active":"0","tagData.actions":e}),1!=a.flag&&this.getFiltersList()},onLoad:function(t){this.loadPage(),this.getFilter()},onReady:function(){},onShow:function(){this.getFiltersList()},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){this.loadPage(),this.setData({city:{index:0,actions:[{k:"",value:"全部",alias:"活动城市"}],active:{k:"",value:"全部",alias:"活动城市"}},type:{index:0,actions:[{k:"",value:"全部",alias:"活动类型"}],active:{k:"",value:"全部",alias:"活动类型"}},state:{index:0,actions:[{k:"",value:"全部",alias:"活动状态"}],active:{k:"",value:"全部",alias:"活动状态"}},tagData:{actions:[{k:"0",value:"全部",active:"0"}],active:""}}),this.getFilter(),this.getFiltersList()},onReachBottom:function(){var t=this.data.filtersList.page;this.getFiltersList(parseInt(t)+1)},onShareAppMessage:function(){return l({},u.globalData.shareInfos)}})},37311:(t,a,e)=>{e.r(a)}},t=>{t.O(0,[1216,9351],(()=>(6470,t(t.s=6470)))),t.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/subject/memberActivities/index.js");
 		__wxRoute = 'pages/subject/custom/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/subject/custom/index.js';	define("pages/subject/custom/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[7497],{50212:(a,e,t)=>{var s=t(19193),n=s(t(98896)),u=s(t(40516));t(21298);var r=getApp(),i=t(9092).utmEvent,l=r.globalData,o=l.PAGE_MODULES,p=l.topH,c=t(34282).post,h=t(23939).setShareAppMessage;Page({data:{pageTitle:"",alias:"",modules:null,topH:p},onLoad:function(a){var e=a.alias,t=a.shareAlias;this.setData({alias:e,shareAlias:t,options:a}),this.loadPage(),setTimeout((function(){0==r.globalData.hasonShow&&i(r,a)}),1e3)},loadPage:function(){var a=this;return(0,u.default)(n.default.mark((function e(){var t,s,u,r;return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,c({url:o,data:{id:0,alias:a.data.alias},success:function(){return a.setData({showPage:!0})},fail:function(){return a.setData({showPage:!1})}});case 2:t=e.sent,s=t.data,u=s.status,r=s.data,1===u&&r&&a.setData({pageTitle:r.items.page.params.title||r.items.page.params.name,modules:r.items});case 7:case"end":return e.stop()}}),e)})))()},setSharepMessage:function(a){var e=this.data,t=e.alias,s=e.shareAlias,n=e.options,u="/pages/subject/custom/index?alias="+t;s&&(u=u+"&shareAlias="+s),null!=n&&n.utm_source&&(u=u+"&utm_source="+(null==n?void 0:n.utm_source)),null!=n&&n.utm_source_name&&(u=u+"&utm_source_name="+(null==n?void 0:n.utm_source_name));var i={title:this.data.pageTitle,path:u,alias:s};return h(i,r,a)},onShareAppMessage:function(){return this.setSharepMessage()},onShareTimeline:function(){return this.setSharepMessage(!0)}})},21298:(a,e,t)=>{t.r(e)}},a=>{a.O(0,[1216,9351],(()=>(50212,a(a.s=50212)))),a.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/subject/custom/index.js");
 	