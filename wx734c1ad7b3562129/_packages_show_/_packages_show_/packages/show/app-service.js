/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx13=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx13:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx13 || [];
function gz$gwx13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_1)return __WXML_GLOBAL__.ops_cached.$gwx13_1
__WXML_GLOBAL__.ops_cached.$gwx13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'address-edit'])
Z([[7],[3,'showPicker']])
Z([[7],[3,'errorTips']])
})(__WXML_GLOBAL__.ops_cached.$gwx13_1);return __WXML_GLOBAL__.ops_cached.$gwx13_1
}
function gz$gwx13_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_2)return __WXML_GLOBAL__.ops_cached.$gwx13_2
__WXML_GLOBAL__.ops_cached.$gwx13_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'address'])
Z([[2,'&&'],[[7],[3,'addresses']],[[6],[[7],[3,'addresses']],[3,'length']]])
Z(z[0])
Z([[7],[3,'addresses']])
Z([3,'recipientAddressId'])
Z([3,'drawEnd'])
Z([3,'drawMove'])
Z([3,'drawStart'])
Z([3,'onTapAddress'])
Z([a,[3,'addr-item '],[[2,'?:'],[[6],[[7],[3,'address']],[3,'isDefault']],[1,'selected'],[1,'']],[3,' real-name-item '],[[2,'?:'],[[6],[[7],[3,'address']],[3,'isMoving']],[1,'swipered'],[1,'']]])
Z([[7],[3,'address']])
Z([[7],[3,'index']])
Z([3,'addr-info'])
Z(z[11])
Z([[2,'?:'],[[6],[[7],[3,'address']],[3,'isDefault']],[1,'#ff6633'],[1,'#e8e8e8']])
Z([3,'20'])
Z([3,'success'])
Z(z[1])
Z([[2,'&&'],[[2,'!'],[[7],[3,'editing']]],[[2,'||'],[[2,'!'],[[7],[3,'addresses']]],[[2,'<'],[[6],[[7],[3,'addresses']],[3,'length']],[1,5]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx13_2);return __WXML_GLOBAL__.ops_cached.$gwx13_2
}
function gz$gwx13_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_3)return __WXML_GLOBAL__.ops_cached.$gwx13_3
__WXML_GLOBAL__.ops_cached.$gwx13_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupons'])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'coupons']],[3,'length']]]])
Z([3,'coupons-wrapper'])
Z([3,'true'])
Z([3,'s'])
Z([[7],[3,'coupons']])
Z([[7],[3,'index']])
Z([3,'selectCoupon'])
Z([a,[3,'coupon '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'s']],[3,'status']],[1,0]],[[6],[[7],[3,'s']],[3,'available']]],[1,''],[1,'disabled']]])
Z(z[6])
Z([[2,'?:'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'s']],[3,'couponId']],[[6],[[6],[[7],[3,'coupon']],[3,'selectedCoupon']],[3,'couponId']]],[[6],[[7],[3,'coupon']],[3,'isSelected']]],[1,'#EF4238'],[[2,'?:'],[[2,'||'],[[2,'!='],[[6],[[7],[3,'s']],[3,'status']],[1,0]],[[2,'!'],[[6],[[7],[3,'s']],[3,'available']]]],[1,'#e8e8e8'],[1,'#c9c9c9']]])
Z([3,'20'])
Z([3,'success'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'couponsLoading']]],[[2,'!'],[[6],[[7],[3,'coupons']],[3,'length']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx13_3);return __WXML_GLOBAL__.ops_cached.$gwx13_3
}
function gz$gwx13_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_4)return __WXML_GLOBAL__.ops_cached.$gwx13_4
__WXML_GLOBAL__.ops_cached.$gwx13_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'page show'])
Z([3,'panel'])
Z([3,'show-info'])
Z([[6],[[7],[3,'performance']],[3,'priceRange']])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'performance']],[3,'inventoryCount']],[1,0]],[[2,'<='],[[6],[[7],[3,'performance']],[3,'inventoryCount']],[1,10]]])
Z([3,'list-view'])
Z([[2,'!='],[[6],[[7],[3,'performance']],[3,'showTimeRange']],[1,null]])
Z([3,'onTapAddress'])
Z([3,'list-view-item'])
Z([[2,'&&'],[[6],[[7],[3,'performance']],[3,'seatUrl']],[[2,'!=='],[1,''],[[6],[[7],[3,'performance']],[3,'seatUrl']]]])
Z([[6],[[7],[3,'performance']],[3,'detail']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'style']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,1]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,2]])
Z([[2,'&&'],[[7],[3,'richText']],[[6],[[7],[3,'performance']],[3,'ticketNotes']]])
Z([[6],[[7],[3,'performance']],[3,'ticketNotes']])
Z([[7],[3,'showClockAlert']])
Z([[7],[3,'showMask']])
Z([[7],[3,'showToast']])
Z([[2,'&&'],[[6],[[7],[3,'performance']],[3,'performanceLabelVO']],[[7],[3,'showBuyBtn']]])
Z([3,'fixed fixed-bottom'])
Z([[2,'!='],[[6],[[6],[[7],[3,'performance']],[3,'performanceLabelVO']],[3,'saleLabel']],[1,1]])
Z([[2,'&&'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'performance']],[3,'seatType']],[1,1]],[[2,'=='],[[6],[[7],[3,'performance']],[3,'seatType']],[1,2]]],[[2,'||'],[[2,'=='],[[6],[[6],[[7],[3,'performance']],[3,'performanceLabelVO']],[3,'saleLabel']],[1,2]],[[2,'=='],[[6],[[6],[[7],[3,'performance']],[3,'performanceLabelVO']],[3,'saleLabel']],[1,3]]]])
Z([[2,'&&'],[[2,'!='],[[6],[[7],[3,'performance']],[3,'seatType']],[1,1]],[[2,'||'],[[2,'=='],[[6],[[6],[[7],[3,'performance']],[3,'performanceLabelVO']],[3,'saleLabel']],[1,2]],[[2,'=='],[[6],[[6],[[7],[3,'performance']],[3,'performanceLabelVO']],[3,'saleLabel']],[1,3]]]])
Z([[2,'==='],[[6],[[6],[[7],[3,'performance']],[3,'performanceLabelVO']],[3,'saleLabel']],[1,1]])
Z([a,[3,'presell '],[[7],[3,'presellClass']]])
Z([[6],[[7],[3,'performance']],[3,'saleRemindVO']])
Z([3,'toClockAlert'])
Z([3,'countdown_clock'])
Z([[2,'!'],[[6],[[6],[[7],[3,'performance']],[3,'saleRemindVO']],[3,'register']]])
Z([[6],[[6],[[7],[3,'performance']],[3,'saleRemindVO']],[3,'register']])
Z([3,'toastOnsale'])
Z([3,'presell-btn'])
Z([3,'none'])
Z([[7],[3,'saleTime']])
Z([[2,'!'],[[7],[3,'saleTime']]])
Z([3,'countdown'])
Z([[6],[[7],[3,'leftTimeObj']],[3,'days']])
Z(z[39])
Z([[6],[[7],[3,'leftTimeObj']],[3,'hours']])
Z(z[41])
Z([[6],[[7],[3,'leftTimeObj']],[3,'minutes']])
Z(z[43])
Z([[6],[[7],[3,'leftTimeObj']],[3,'seconds']])
Z([[2,'=='],[[6],[[6],[[7],[3,'performance']],[3,'performanceLabelVO']],[3,'saleLabel']],[1,4]])
Z([[2,'=='],[[6],[[6],[[7],[3,'performance']],[3,'performanceLabelVO']],[3,'saleLabel']],[1,5]])
})(__WXML_GLOBAL__.ops_cached.$gwx13_4);return __WXML_GLOBAL__.ops_cached.$gwx13_4
}
function gz$gwx13_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_5)return __WXML_GLOBAL__.ops_cached.$gwx13_5
__WXML_GLOBAL__.ops_cached.$gwx13_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'page '],[[2,'?:'],[[2,'==='],[[7],[3,'appName']],[1,'dp']],[1,'dp-page'],[1,'']]])
Z([[2,'==='],[[7],[3,'appName']],[1,'dp']])
Z([3,'onTapNavi'])
Z([3,'top-search'])
Z([3,'/pages/search/index'])
Z([3,'none'])
Z([3,'#c9c9c9'])
Z([3,'13'])
Z([3,'search'])
Z([[2,'!'],[[2,'!'],[[2,'&&'],[[7],[3,'canIUseWebView']],[[6],[[7],[3,'banners']],[3,'length']]]]])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'categories']],[3,'length']]]])
Z([[2,'!'],[[2,'!'],[[2,'&&'],[[7],[3,'canIUseWebView']],[[6],[[7],[3,'my_homepage_zhongtong']],[3,'length']]]]])
Z([[2,'!'],[[2,'!'],[[2,'&&'],[[7],[3,'canIUseWebView']],[[2,'||'],[[2,'>='],[[6],[[7],[3,'my_homepage_rb1']],[3,'length']],[1,2]],[[2,'>='],[[6],[[7],[3,'my_homepage_rb2']],[3,'length']],[1,3]]]]]])
Z([3,'discovery-content'])
Z([[2,'>='],[[6],[[7],[3,'my_homepage_rb1']],[3,'length']],[1,2]])
Z([[2,'>='],[[6],[[7],[3,'my_homepage_rb2']],[3,'length']],[1,3]])
Z([[2,'!'],[[2,'!'],[[7],[3,'hasHot']]]])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'performances']],[3,'length']]]])
Z([3,'recommend'])
Z([[2,'!'],[[2,'!'],[[7],[3,'showSortPanel']]]])
Z(z[17])
Z([3,'recommend-list'])
Z([3,'performance'])
Z([[7],[3,'performances']])
Z([[6],[[7],[3,'performance']],[3,'performanceId']])
Z([[9],[[10],[[7],[3,'performance']]],[[8],'index',[[7],[3,'index']]]])
Z([3,'show'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_5);return __WXML_GLOBAL__.ops_cached.$gwx13_5
}
function gz$gwx13_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_6)return __WXML_GLOBAL__.ops_cached.$gwx13_6
__WXML_GLOBAL__.ops_cached.$gwx13_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onTapNavi'])
Z([3,'top-search'])
Z([3,'/pages/search/index'])
Z([3,'none'])
Z([3,'#c9c9c9'])
Z([3,'13'])
Z([3,'search'])
Z([[7],[3,'categories']])
Z([3,'menu'])
Z([3,'categories'])
Z([3,'horizontal'])
Z([a,[3,'view-'],[[6],[[7],[3,'category']],[3,'categoryId']]])
Z([[7],[3,'showSortPanel']])
Z([3,'banners.length'])
Z([[9],[[8],'swiperOptions',[[7],[3,'swiperOptions']]],[[8],'banners',[[7],[3,'banners']]]])
Z([3,'banner'])
Z([[2,'!'],[[7],[3,'emptyList']]])
Z([3,'list'])
Z([3,'performance'])
Z([[7],[3,'performances']])
Z([[7],[3,'index']])
Z([[9],[[10],[[7],[3,'performance']]],[[8],'index',[[7],[3,'index']]]])
Z([3,'show'])
Z([[2,'&&'],[[7],[3,'fetchIndex']],[[7],[3,'fetchMore']]])
Z([[2,'&&'],[[2,'>='],[[6],[[7],[3,'performances']],[3,'length']],[1,5]],[[2,'!'],[[7],[3,'fetchMore']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx13_6);return __WXML_GLOBAL__.ops_cached.$gwx13_6
}
function gz$gwx13_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_7)return __WXML_GLOBAL__.ops_cached.$gwx13_7
__WXML_GLOBAL__.ops_cached.$gwx13_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'show'])
Z([3,'onTapNavi'])
Z([3,'show clearfix'])
Z([a,[3,'/pages/detail/index?id\x3d'],[[7],[3,'performanceId']]])
Z([3,'list_item_click'])
Z([a,[3,'{ index: '],[[2,'+'],[[7],[3,'index']],[1,1]],[3,', id: '],z[3][2],[3,' }']])
Z([3,'none'])
Z([[2,'?:'],[[7],[3,'redir']],[1,'redirect'],[1,'navigate']])
Z([3,'show-info flex flex-column'])
Z([[7],[3,'priceRange']])
Z([3,'show-bottom'])
Z([[2,'&&'],[[7],[3,'seatType']],[[2,'!=='],[[7],[3,'seatType']],[1,0]]])
Z([[2,'&&'],[[2,'>'],[[7],[3,'inventoryCount']],[1,0]],[[2,'<='],[[7],[3,'inventoryCount']],[1,10]]])
})(__WXML_GLOBAL__.ops_cached.$gwx13_7);return __WXML_GLOBAL__.ops_cached.$gwx13_7
}
function gz$gwx13_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_8)return __WXML_GLOBAL__.ops_cached.$gwx13_8
__WXML_GLOBAL__.ops_cached.$gwx13_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'dataLoaded']])
Z([[6],[[7],[3,'show']],[3,'showNote']])
Z([3,'take-way-container'])
Z([[6],[[7],[3,'fetchTicketMethod']],[3,'needId']])
Z([[2,'||'],[[2,'||'],[[6],[[7],[3,'fetchTicketMethod']],[3,'fetchAddress']],[[6],[[7],[3,'fetchTicketMethod']],[3,'fetchTime']]],[[6],[[7],[3,'fetchTicketMethod']],[3,'tips']]])
Z([3,'ticket-m-tips-wrap'])
Z([[6],[[7],[3,'fetchTicketMethod']],[3,'fetchAddress']])
Z([[6],[[7],[3,'fetchTicketMethod']],[3,'fetchTime']])
Z([[6],[[7],[3,'fetchTicketMethod']],[3,'tips']])
Z([[7],[3,'needRealName']])
Z([[2,'==='],[[6],[[7],[3,'fetchTicketMethod']],[3,'fetchType']],[1,2]])
Z([[2,'&&'],[[7],[3,'salesplan']],[[2,'!='],[[6],[[7],[3,'salesplan']],[3,'totalAmount']],[1,0]]])
Z([[7],[3,'errorTips']])
Z([[6],[[7],[3,'popupStack']],[3,'length']])
Z([3,'popup-container'])
Z([3,'popup-header'])
Z([[2,'>'],[[6],[[7],[3,'popupStack']],[3,'length']],[1,1]])
Z([3,'popupBack'])
Z([3,'popup-header-back'])
Z([3,'closePopup'])
Z([3,'popup-header-close'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'coupon',[[7],[3,'coupon']]],[[8],'coupons',[[7],[3,'coupons']]]],[[8],'couponsLoading',[[7],[3,'couponsLoading']]]],[[8],'selectedCid',[[7],[3,'selectedCid']]]],[[8],'realNameList',[[7],[3,'realNameList']]]],[[8],'realNameListLoading',[[7],[3,'realNameListLoading']]]],[[8],'selectedRealNameList',[[7],[3,'selectedRealNameList']]]],[[8],'addresses',[[7],[3,'addresses']]]],[[8],'showPicker',[[7],[3,'showPicker']]]],[[8],'address',[[7],[3,'address']]]],[[8],'cities',[[7],[3,'cities']]]],[[8],'provinces',[[7],[3,'provinces']]]],[[8],'districts',[[7],[3,'districts']]]],[[8],'submiting',[[7],[3,'submiting']]]],[[8],'errorTips',[[7],[3,'errorTips']]]],[[8],'id',[[7],[3,'id']]]],[[8],'idCardNumber',[[7],[3,'idCardNumber']]]],[[8],'isEdit',[[7],[3,'isEdit']]]],[[8],'recipientName',[[7],[3,'recipientName']]]],[[8],'token',[[7],[3,'token']]]])
Z([[6],[[6],[[7],[3,'popupStack']],[[2,'-'],[[6],[[7],[3,'popupStack']],[3,'length']],[1,1]]],[3,'type']])
})(__WXML_GLOBAL__.ops_cached.$gwx13_8);return __WXML_GLOBAL__.ops_cached.$gwx13_8
}
function gz$gwx13_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_9)return __WXML_GLOBAL__.ops_cached.$gwx13_9
__WXML_GLOBAL__.ops_cached.$gwx13_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'orderLoaded']])
Z([3,'page'])
Z([[2,'&&'],[[7],[3,'ShowAnnouncement']],[[6],[[7],[3,'ShowAnnouncement']],[3,'isValid']]])
Z([[10],[[7],[3,'ShowAnnouncement']]])
Z([3,'_showSystemAnnouncement'])
Z([[2,'=='],[[6],[[7],[3,'order']],[3,'finalType']],[1,1]])
Z([[2,'=='],[[6],[[7],[3,'order']],[3,'sellStatus']],[1,2]])
Z([[2,'!'],[[2,'!'],[[7],[3,'countDown']]]])
Z([3,'orange'])
Z([3,'28'])
Z([3,'waiting'])
Z([[2,'!'],[[7],[3,'countDown']]])
Z(z[9])
Z([3,'warn'])
Z([[2,'=='],[[6],[[7],[3,'order']],[3,'finalType']],[1,2]])
Z(z[9])
Z(z[13])
Z([[2,'=='],[[6],[[7],[3,'order']],[3,'finalType']],[1,3]])
Z(z[9])
Z(z[13])
Z([[2,'=='],[[6],[[7],[3,'order']],[3,'finalType']],[1,4]])
Z(z[8])
Z(z[9])
Z(z[10])
Z([[2,'=='],[[6],[[7],[3,'order']],[3,'finalType']],[1,5]])
Z(z[9])
Z([3,'success'])
Z([[2,'=='],[[6],[[7],[3,'order']],[3,'finalType']],[1,6]])
Z(z[9])
Z(z[13])
Z([[2,'=='],[[6],[[7],[3,'order']],[3,'finalType']],[1,8]])
Z(z[6])
Z([3,'order-status flex flex-middle waiting alone'])
Z(z[8])
Z(z[9])
Z(z[10])
Z([[2,'&&'],[[7],[3,'isPublicClassShow']],[[7],[3,'configData']]])
Z([[2,'=='],[[6],[[7],[3,'order']],[3,'finalType']],[1,14]])
Z(z[9])
Z(z[26])
Z([[2,'=='],[[6],[[7],[3,'order']],[3,'finalType']],[1,9]])
Z(z[6])
Z(z[8])
Z(z[9])
Z(z[10])
Z([[2,'=='],[[6],[[7],[3,'order']],[3,'finalType']],[1,15]])
Z(z[9])
Z(z[26])
Z([[2,'=='],[[6],[[7],[3,'order']],[3,'finalType']],[1,7]])
Z(z[6])
Z(z[8])
Z(z[9])
Z(z[10])
Z([[2,'=='],[[6],[[7],[3,'order']],[3,'finalType']],[1,11]])
Z(z[9])
Z(z[26])
Z([[2,'=='],[[6],[[7],[3,'order']],[3,'finalType']],[1,12]])
Z(z[9])
Z(z[26])
Z([[2,'!'],[[2,'!'],[[6],[[6],[[7],[3,'order']],[3,'deliveryVO']],[3,'expressNo']]]])
Z([[2,'=='],[[6],[[7],[3,'order']],[3,'finalType']],[1,13]])
Z(z[9])
Z(z[26])
Z(z[59])
Z([[2,'=='],[[6],[[7],[3,'order']],[3,'finalType']],[1,10]])
Z(z[9])
Z(z[13])
Z([[6],[[7],[3,'order']],[3,'isDigitalOrder']])
Z([3,'list-view'])
Z([[6],[[6],[[7],[3,'order']],[3,'deliveryVO']],[3,'tips']])
Z([3,'index'])
Z([[6],[[7],[3,'order']],[3,'orderTicketVOS']])
Z(z[70])
Z([[2,'&&'],[[6],[[7],[3,'order']],[3,'orderTicketVOS']],[[2,'=='],[[6],[[7],[3,'order']],[3,'finalType']],[1,14]]])
Z([3,'onTapOpenQrcode'])
Z([3,'list-view-item ticket-qrcodes'])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'isOpened']])
Z([[2,'&&'],[[6],[[7],[3,'order']],[3,'_seatNameList']],[[6],[[6],[[7],[3,'order']],[3,'_seatNameList']],[3,'length']]])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'order']],[3,'isDigitalOrder']]],[[2,'!'],[[6],[[7],[3,'order']],[3,'isExpressOrder']]]])
Z(z[68])
Z(z[69])
Z([[6],[[6],[[7],[3,'order']],[3,'deliveryVO']],[3,'recipientIdNo']])
Z(z[78])
Z([[2,'&&'],[[6],[[7],[3,'order']],[3,'deliveryVO']],[[6],[[6],[[7],[3,'order']],[3,'deliveryVO']],[3,'fetchCode']]])
Z([[2,'&&'],[[6],[[7],[3,'order']],[3,'deliveryVO']],[[6],[[6],[[7],[3,'order']],[3,'deliveryVO']],[3,'fetchQrCode']]])
Z([[6],[[6],[[7],[3,'order']],[3,'deliveryVO']],[3,'localeAddress']])
Z([[6],[[6],[[7],[3,'order']],[3,'deliveryVO']],[3,'fetchTimeLimit']])
Z([[6],[[7],[3,'order']],[3,'isExpressOrder']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'order']],[3,'refundStatus']],[1,0]],[[2,'=='],[[6],[[7],[3,'order']],[3,'payStatus']],[1,1]]],[[2,'!='],[[6],[[7],[3,'order']],[3,'ticketStatus']],[1,2]]],[[2,'>='],[[6],[[7],[3,'order']],[3,'deliverStatus']],[1,3]]],[[6],[[6],[[7],[3,'order']],[3,'deliveryVO']],[3,'expressNo']]])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'order']],[3,'finalType']],[1,14]],[[7],[3,'isPublicClassShow']]],[[6],[[7],[3,'publicClass']],[3,'checked']]])
Z([3,'onTapToInvoicePage'])
Z([a,[3,'public-class-ticket '],[[2,'?:'],[[6],[[7],[3,'publicClass']],[3,'alreadyInvoice']],[1,'disabled'],[1,'']]])
Z([3,'default'])
Z([[2,'!'],[[6],[[7],[3,'publicClass']],[3,'alreadyInvoice']]])
Z([[2,'&&'],[[6],[[7],[3,'publicClass']],[3,'alreadyInvoice']],[[2,'=='],[[6],[[7],[3,'publicClass']],[3,'curStatus']],[1,3]]])
Z([[2,'&&'],[[6],[[7],[3,'publicClass']],[3,'alreadyInvoice']],[[2,'!='],[[6],[[7],[3,'publicClass']],[3,'curStatus']],[1,3]]])
Z([3,'baseInfo-container'])
Z([3,'onTapNavi'])
Z([3,'show opbb list-view-item'])
Z([a,[3,'/pages/detail/index?id\x3d'],[[6],[[7],[3,'order']],[3,'performanceId']],[3,'\x26f\x3dorder']])
Z([3,'redirect'])
Z([[6],[[7],[3,'order']],[3,'showNote']])
Z([[6],[[7],[3,'order']],[3,'salesPlanName']])
Z([3,'count-container'])
Z([[2,'&&'],[[6],[[7],[3,'order']],[3,'orderDiscountDetailVOs']],[[6],[[6],[[7],[3,'order']],[3,'orderDiscountDetailVOs']],[1,0]]])
Z(z[88])
Z([[7],[3,'errorTips']])
})(__WXML_GLOBAL__.ops_cached.$gwx13_9);return __WXML_GLOBAL__.ops_cached.$gwx13_9
}
function gz$gwx13_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_10)return __WXML_GLOBAL__.ops_cached.$gwx13_10
__WXML_GLOBAL__.ops_cached.$gwx13_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'realname'])
Z([3,'realName'])
Z([[7],[3,'realNameList']])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'realNameList']],[3,'length']]]])
Z([3,'realnameDrawEnd'])
Z([3,'realnameDrawMove'])
Z([3,'realnameDrawStart'])
Z([a,[3,'real-name-item '],[[2,'?:'],[[6],[[7],[3,'realName']],[3,'isMoving']],[1,'swipered'],[1,'']]])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'realNameList']],[3,'length']])
Z([3,'selectRealName'])
Z([3,'checkbox'])
Z(z[8])
Z([[2,'?:'],[[6],[[7],[3,'realName']],[3,'isSelected']],[1,'#ff6633'],[[2,'?:'],[[2,'||'],[[2,'!='],[[6],[[7],[3,'s']],[3,'status']],[1,0]],[[2,'!'],[[6],[[7],[3,'s']],[3,'available']]]],[1,'#e8e8e8'],[1,'#c9c9c9']]])
Z([3,'20'])
Z([3,'success'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'realNameListLoading']]],[[2,'!'],[[6],[[7],[3,'realNameList']],[3,'length']]]])
Z([[7],[3,'errorTips']])
})(__WXML_GLOBAL__.ops_cached.$gwx13_10);return __WXML_GLOBAL__.ops_cached.$gwx13_10
}
function gz$gwx13_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_11)return __WXML_GLOBAL__.ops_cached.$gwx13_11
__WXML_GLOBAL__.ops_cached.$gwx13_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'realname-edit'])
Z([[7],[3,'errorTips']])
})(__WXML_GLOBAL__.ops_cached.$gwx13_11);return __WXML_GLOBAL__.ops_cached.$gwx13_11
}
function gz$gwx13_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_12)return __WXML_GLOBAL__.ops_cached.$gwx13_12
__WXML_GLOBAL__.ops_cached.$gwx13_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'search-form'])
Z([3,'#c9c9c9'])
Z([3,'14'])
Z([3,'search'])
Z([[2,'&&'],[[7],[3,'key']],[[2,'!='],[1,''],[[7],[3,'key']]]])
Z([[7],[3,'showHistory']])
Z([3,'onTapOther'])
Z([3,'search-history'])
Z([3,'item'])
Z([[7],[3,'histories']])
Z([[7],[3,'index']])
Z([3,'onTapHisItem'])
Z(z[8])
Z([[7],[3,'item']])
Z([3,'#999'])
Z([3,'16'])
Z([3,'waiting_circle'])
Z([[2,'&&'],[[7],[3,'result']],[[6],[[7],[3,'result']],[3,'length']]])
Z([3,'onLoadList'])
Z([3,'result-list list-view'])
Z([3,'true'])
Z(z[8])
Z([[7],[3,'result']])
Z(z[10])
Z([[9],[[10],[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]])
Z([3,'show'])
Z([[2,'&&'],[[7],[3,'padding']],[[7],[3,'hasMore']]])
Z([[2,'&&'],[[2,'>='],[[6],[[7],[3,'result']],[3,'length']],[1,5]],[[2,'!'],[[7],[3,'hasMore']]]])
Z([[2,'&&'],[[7],[3,'hasRequested']],[[2,'!'],[[6],[[7],[3,'result']],[3,'length']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx13_12);return __WXML_GLOBAL__.ops_cached.$gwx13_12
}
function gz$gwx13_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_13)return __WXML_GLOBAL__.ops_cached.$gwx13_13
__WXML_GLOBAL__.ops_cached.$gwx13_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'dataLoaded']])
Z([[7],[3,'openShows']])
Z([3,'onTapOperaShows'])
Z([3,'show-list'])
Z([3,'index'])
Z([3,'show'])
Z([[7],[3,'shows']])
Z([[7],[3,'index']])
Z([3,'onTapShow'])
Z([3,'show-item sinline-b'])
Z(z[7])
Z([[2,'=='],[[6],[[7],[3,'show']],[3,'showId']],[[7],[3,'sId']]])
Z([3,''])
Z([3,'16'])
Z([3,'success_no_circle'])
Z([3,'area-img'])
Z([[7],[3,'areaImgLoading']])
Z([[7],[3,'areaImgErr']])
Z([[7],[3,'areaImg']])
Z([3,'onTapTicket'])
Z([3,'sec-title'])
Z([[2,'>'],[[6],[[7],[3,'ticketData']],[3,'length']],[1,5]])
})(__WXML_GLOBAL__.ops_cached.$gwx13_13);return __WXML_GLOBAL__.ops_cached.$gwx13_13
}
function gz$gwx13_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_14)return __WXML_GLOBAL__.ops_cached.$gwx13_14
__WXML_GLOBAL__.ops_cached.$gwx13_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'dataLoaded']])
Z([3,'touchcancel'])
Z([3,'touchend'])
Z([3,'touchmove'])
Z([3,'touchstart'])
Z([3,'section'])
Z([3,'onSeatTap'])
Z([3,'seats-wrap'])
Z([a,[3,'transform:scale('],[[6],[[7],[3,'seatsTrans']],[3,'scale']],[3,') translate3d('],[[6],[[7],[3,'seatsTrans']],[3,'x']],[3,'px,'],[[6],[[7],[3,'seatsTrans']],[3,'y']],[3,'px,0); transition-duration: '],[[6],[[7],[3,'seatsTrans']],[3,'duration']],[3,'s; transform-origin: '],[[6],[[7],[3,'seatsTrans']],[3,'originX']],[3,'% '],[[6],[[7],[3,'seatsTrans']],[3,'originY']],[3,'%']])
Z([3,'index'])
Z([[7],[3,'seats']])
Z(z[9])
Z([[2,'&&'],[[7],[3,'item']],[[6],[[7],[3,'item']],[3,'length']]])
Z([3,'sIndex'])
Z([3,'seat'])
Z([[7],[3,'item']])
Z([[7],[3,'seat']])
Z([[2,'=='],[[6],[[7],[3,'seat']],[3,'status']],[1,1]])
Z([[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'seat']],[3,'status']],[1,0]],[[2,'=='],[[6],[[7],[3,'seat']],[3,'status']],[1,3]]],[[2,'=='],[[6],[[7],[3,'seat']],[3,'status']],[1,2]]])
Z([[2,'!'],[[7],[3,'seat']]])
Z([3,'footer'])
Z([[2,'&&'],[[7],[3,'showSelectedSeats']],[[6],[[7],[3,'selectSeats']],[3,'length']]])
Z([3,'onTapShowSelectedSeats'])
Z([3,'price-block'])
Z([[6],[[7],[3,'selectSeats']],[3,'length']])
Z(z[24])
})(__WXML_GLOBAL__.ops_cached.$gwx13_14);return __WXML_GLOBAL__.ops_cached.$gwx13_14
}
function gz$gwx13_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_15)return __WXML_GLOBAL__.ops_cached.$gwx13_15
__WXML_GLOBAL__.ops_cached.$gwx13_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'white-background'])
Z([3,'toggleSelect'])
Z([3,'shows-container'])
Z([3,'show'])
Z([3,'lineIndex'])
Z([3,'line'])
Z([[7],[3,'lines']])
Z([[7],[3,'index']])
Z([3,'index'])
Z([3,'s'])
Z([[7],[3,'line']])
Z(z[7])
Z([3,'selectShow'])
Z([a,[3,'blocktime'],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'s']],[3,'showType']],[1,1]],[1,''],[1,'-through']],[[2,'?:'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'s']],[3,'showType']],[1,1]],[[6],[[7],[3,'s']],[3,'showNote']]],[1,'-shownote'],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'s']],[3,'hasInventory']],[1,''],[1,'disabled']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'s']],[3,'showId']],[[7],[3,'sId']]],[1,'selected'],[1,'']]])
Z([[6],[[7],[3,'s']],[3,'hasInventory']])
Z(z[7])
Z([[7],[3,'lineIndex']])
Z([[7],[3,'s']])
Z([[2,'!='],[[6],[[7],[3,'s']],[3,'showType']],[1,1]])
Z([[6],[[7],[3,'s']],[3,'showNote']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'s']],[3,'showType']],[1,1]],[[6],[[7],[3,'s']],[3,'showNote']]])
Z(z[19])
Z([[2,'&&'],[[7],[3,'needMore']],[[2,'!'],[[7],[3,'isOpened']]]])
Z([[2,'&&'],[[7],[3,'needMore']],[[7],[3,'isOpened']]])
Z([[2,'&&'],[[7],[3,'salesplans']],[[6],[[7],[3,'salesplans']],[3,'length']]])
Z([[2,'==='],[[7],[3,'alertSelect']],[1,'select']])
Z(z[9])
Z([[7],[3,'salesplans']])
Z(z[7])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'s']],[3,'maxBuyLimit']]],[[2,'&&'],[[6],[[7],[3,'s']],[3,'maxBuyLimit']],[[2,'<='],[[7],[3,'num']],[[6],[[7],[3,'s']],[3,'maxBuyLimit']]]]])
Z([3,'selectSalesplan'])
Z([3,'salesplan'])
Z(z[14])
Z(z[7])
Z([[2,'&&'],[[6],[[7],[3,'s']],[3,'name']],[[2,'!=='],[1,''],[[6],[[7],[3,'s']],[3,'name']]]])
Z([[2,'!'],[[6],[[7],[3,'s']],[3,'def']]])
Z([3,'right'])
Z(z[14])
Z([3,'price-wrap'])
Z([[2,'>'],[[6],[[7],[3,'s']],[3,'countPrice']],[[2,'*'],[[2,'*'],[[6],[[7],[3,'s']],[3,'ticketPrice']],[[7],[3,'num']]],[[2,'?:'],[[6],[[7],[3,'s']],[3,'set']],[[6],[[7],[3,'s']],[3,'setNum']],[1,1]]]])
Z([[2,'<'],[[6],[[7],[3,'s']],[3,'countPrice']],[[2,'*'],[[2,'*'],[[6],[[7],[3,'s']],[3,'ticketPrice']],[[7],[3,'num']]],[[2,'?:'],[[6],[[7],[3,'s']],[3,'set']],[[6],[[7],[3,'s']],[3,'setNum']],[1,1]]]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'s']],[3,'set']]],[[6],[[7],[3,'s']],[3,'ticketPrice']]],[[2,'>'],[[2,'*'],[[6],[[7],[3,'s']],[3,'ticketPrice']],[[7],[3,'num']]],[[6],[[7],[3,'s']],[3,'countPrice']]]])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'s']],[3,'salesPlanId']],[[7],[3,'spId']]],[1,'#FF6633'],[1,'#BBBBBB']])
Z([3,'20'])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'s']],[3,'salesPlanId']],[[7],[3,'spId']]],[1,'success'],[1,'circle']])
})(__WXML_GLOBAL__.ops_cached.$gwx13_15);return __WXML_GLOBAL__.ops_cached.$gwx13_15
}
function gz$gwx13_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_16)return __WXML_GLOBAL__.ops_cached.$gwx13_16
__WXML_GLOBAL__.ops_cached.$gwx13_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'banner'])
Z([[6],[[7],[3,'banners']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx13_16);return __WXML_GLOBAL__.ops_cached.$gwx13_16
}
function gz$gwx13_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_17)return __WXML_GLOBAL__.ops_cached.$gwx13_17
__WXML_GLOBAL__.ops_cached.$gwx13_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx13_17);return __WXML_GLOBAL__.ops_cached.$gwx13_17
}
__WXML_GLOBAL__.ops_set.$gwx13=z;
__WXML_GLOBAL__.ops_init.$gwx13=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./packages/show/pages/address/address-edit.wxml','./packages/show/pages/address/index.wxml','./packages/show/pages/coupon/index.wxml','./packages/show/pages/detail/index.wxml','./packages/show/pages/index/index.wxml','../list/tpl/_show.wxml','./packages/show/pages/list/index.wxml','../tpl/_banner.wxml','./packages/show/pages/list/tpl/_show.wxml','./packages/show/pages/order/confirm.wxml','../address/index','../address/address-edit','../coupon/index','../realname/index','../realname/realname-edit','./packages/show/pages/order/index.wxml','../components/announcement/_index','./packages/show/pages/realname/index.wxml','./packages/show/pages/realname/realname-edit.wxml','./packages/show/pages/search/index.wxml','./packages/show/pages/seats/area.wxml','./packages/show/pages/seats/seats.wxml','./packages/show/pages/ticket/ticket.wxml','./packages/show/pages/tpl/_banner.wxml','./packages/show/pages/webview/webview.wxml'];d_[x[0]]={}
d_[x[0]]["address-edit"]=function(e,s,r,gg){
var z=gz$gwx13_1()
var b=x[0]+':address-edit'
r.wxVkey=b
gg.f=$gdc(f_["./packages/show/pages/address/address-edit.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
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
var z=gz$gwx13_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["address"]=function(e,s,r,gg){
var z=gz$gwx13_2()
var b=x[1]+':address'
r.wxVkey=b
gg.f=$gdc(f_["./packages/show/pages/address/index.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var oD=_v()
_(oB,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_mz(z,'view',['bindtouchend',5,'bindtouchmove',1,'bindtouchstart',2,'catchtap',3,'class',4,'data-address',5,'data-index',6],[],hG,cF,gg)
var lK=_mz(z,'view',['class',12,'data-index',1],[],hG,cF,gg)
var tM=_mz(z,'icon',['color',14,'size',1,'type',2],[],hG,cF,gg)
_(lK,tM)
var aL=_v()
_(lK,aL)
if(_oz(z,17,hG,cF,gg)){aL.wxVkey=1
}
aL.wxXCkey=1
_(oJ,lK)
_(oH,oJ)
return oH
}
oD.wxXCkey=4
_2z(z,3,fE,e,s,gg,oD,'address','index','recipientAddressId')
var xC=_v()
_(oB,xC)
if(_oz(z,18,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
}
else{oB.wxVkey=2
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx13_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
d_[x[2]]["coupons"]=function(e,s,r,gg){
var z=gz$gwx13_3()
var b=x[2]+':coupons'
r.wxVkey=b
gg.f=$gdc(f_["./packages/show/pages/coupon/index.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'scroll-view',['class',2,'scrollY',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_mz(z,'view',['bindtap',7,'class',1,'data-index',2],[],hG,cF,gg)
var lK=_mz(z,'icon',['color',10,'size',1,'type',2],[],hG,cF,gg)
_(oJ,lK)
_(oH,oJ)
return oH
}
oD.wxXCkey=4
_2z(z,5,fE,e,s,gg,oD,'s','index','{{index}}')
_(oB,xC)
}
else if(_oz(z,13,e,s,gg)){oB.wxVkey=2
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx13_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx13_4()
var fE=_v()
_(r,fE)
if(_oz(z,0,e,s,gg)){fE.wxVkey=1
var cF=_n('view')
_rz(z,cF,'class',1,e,s,gg)
var aL=_n('view')
_rz(z,aL,'class',2,e,s,gg)
var tM=_n('view')
_rz(z,tM,'class',3,e,s,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,4,e,s,gg)){eN.wxVkey=1
var bO=_v()
_(eN,bO)
if(_oz(z,5,e,s,gg)){bO.wxVkey=1
}
bO.wxXCkey=1
}
else{eN.wxVkey=2
}
eN.wxXCkey=1
_(aL,tM)
var oP=_n('view')
_rz(z,oP,'class',6,e,s,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,7,e,s,gg)){xQ.wxVkey=1
}
var oR=_mz(z,'navigator',['bindtap',8,'class',1],[],e,s,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,10,e,s,gg)){fS.wxVkey=1
}
fS.wxXCkey=1
_(oP,oR)
xQ.wxXCkey=1
_(aL,oP)
_(cF,aL)
var cT=_v()
_(cF,cT)
var hU=function(cW,oV,oX,gg){
var aZ=_n('view')
_rz(z,aZ,'style',13,cW,oV,gg)
var t1=_v()
_(aZ,t1)
if(_oz(z,14,cW,oV,gg)){t1.wxVkey=1
}
var e2=_v()
_(aZ,e2)
if(_oz(z,15,cW,oV,gg)){e2.wxVkey=1
}
t1.wxXCkey=1
e2.wxXCkey=1
_(oX,aZ)
return oX
}
cT.wxXCkey=2
_2z(z,11,hU,e,s,gg,cT,'item','index','{{ index }}')
var hG=_v()
_(cF,hG)
if(_oz(z,16,e,s,gg)){hG.wxVkey=1
var b3=_n('rich-text')
_rz(z,b3,'nodes',17,e,s,gg)
_(hG,b3)
}
var oH=_v()
_(cF,oH)
if(_oz(z,18,e,s,gg)){oH.wxVkey=1
}
var cI=_v()
_(cF,cI)
if(_oz(z,19,e,s,gg)){cI.wxVkey=1
}
var oJ=_v()
_(cF,oJ)
if(_oz(z,20,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cF,lK)
if(_oz(z,21,e,s,gg)){lK.wxVkey=1
var o4=_n('view')
_rz(z,o4,'class',22,e,s,gg)
var x5=_v()
_(o4,x5)
if(_oz(z,23,e,s,gg)){x5.wxVkey=1
var h9=_n('view')
var o0=_v()
_(h9,o0)
if(_oz(z,24,e,s,gg)){o0.wxVkey=1
}
var cAB=_v()
_(h9,cAB)
if(_oz(z,25,e,s,gg)){cAB.wxVkey=1
}
o0.wxXCkey=1
cAB.wxXCkey=1
_(x5,h9)
}
var o6=_v()
_(o4,o6)
if(_oz(z,26,e,s,gg)){o6.wxVkey=1
var oBB=_n('view')
_rz(z,oBB,'class',27,e,s,gg)
var lCB=_v()
_(oBB,lCB)
if(_oz(z,28,e,s,gg)){lCB.wxVkey=1
var aDB=_mz(z,'view',['bindtap',29,'class',1],[],e,s,gg)
var tEB=_v()
_(aDB,tEB)
if(_oz(z,31,e,s,gg)){tEB.wxVkey=1
}
var eFB=_v()
_(aDB,eFB)
if(_oz(z,32,e,s,gg)){eFB.wxVkey=1
}
tEB.wxXCkey=1
eFB.wxXCkey=1
_(lCB,aDB)
}
var bGB=_mz(z,'view',['bindtap',33,'class',1,'hoverClass',2],[],e,s,gg)
var oHB=_v()
_(bGB,oHB)
if(_oz(z,36,e,s,gg)){oHB.wxVkey=1
}
var xIB=_v()
_(bGB,xIB)
if(_oz(z,37,e,s,gg)){xIB.wxVkey=1
}
var oJB=_n('view')
_rz(z,oJB,'class',38,e,s,gg)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,39,e,s,gg)){fKB.wxVkey=1
}
var cLB=_v()
_(oJB,cLB)
if(_oz(z,40,e,s,gg)){cLB.wxVkey=1
}
var hMB=_v()
_(oJB,hMB)
if(_oz(z,41,e,s,gg)){hMB.wxVkey=1
}
var oNB=_v()
_(oJB,oNB)
if(_oz(z,42,e,s,gg)){oNB.wxVkey=1
}
var cOB=_v()
_(oJB,cOB)
if(_oz(z,43,e,s,gg)){cOB.wxVkey=1
}
var oPB=_v()
_(oJB,oPB)
if(_oz(z,44,e,s,gg)){oPB.wxVkey=1
}
var lQB=_v()
_(oJB,lQB)
if(_oz(z,45,e,s,gg)){lQB.wxVkey=1
}
fKB.wxXCkey=1
cLB.wxXCkey=1
hMB.wxXCkey=1
oNB.wxXCkey=1
cOB.wxXCkey=1
oPB.wxXCkey=1
lQB.wxXCkey=1
_(bGB,oJB)
oHB.wxXCkey=1
xIB.wxXCkey=1
_(oBB,bGB)
lCB.wxXCkey=1
_(o6,oBB)
}
var f7=_v()
_(o4,f7)
if(_oz(z,46,e,s,gg)){f7.wxVkey=1
}
var c8=_v()
_(o4,c8)
if(_oz(z,47,e,s,gg)){c8.wxVkey=1
}
x5.wxXCkey=1
o6.wxXCkey=1
f7.wxXCkey=1
c8.wxXCkey=1
_(lK,o4)
}
hG.wxXCkey=1
hG.wxXCkey=3
oH.wxXCkey=1
cI.wxXCkey=1
oJ.wxXCkey=1
lK.wxXCkey=1
_(fE,cF)
}
fE.wxXCkey=1
fE.wxXCkey=3
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx13_5()
var tSB=e_[x[4]].i
_ai(tSB,x[5],e_,x[4],1,1)
var eTB=_n('view')
_rz(z,eTB,'class',0,e,s,gg)
var bUB=_v()
_(eTB,bUB)
if(_oz(z,1,e,s,gg)){bUB.wxVkey=1
}
var o2B=_mz(z,'navigator',['catchtap',2,'class',1,'data-url',2,'hoverClass',3],[],e,s,gg)
var c3B=_mz(z,'icon',['color',6,'size',1,'type',2],[],e,s,gg)
_(o2B,c3B)
_(eTB,o2B)
var oVB=_v()
_(eTB,oVB)
if(_oz(z,9,e,s,gg)){oVB.wxVkey=1
}
var xWB=_v()
_(eTB,xWB)
if(_oz(z,10,e,s,gg)){xWB.wxVkey=1
}
var oXB=_v()
_(eTB,oXB)
if(_oz(z,11,e,s,gg)){oXB.wxVkey=1
}
var fYB=_v()
_(eTB,fYB)
if(_oz(z,12,e,s,gg)){fYB.wxVkey=1
var o4B=_n('view')
_rz(z,o4B,'class',13,e,s,gg)
var l5B=_v()
_(o4B,l5B)
if(_oz(z,14,e,s,gg)){l5B.wxVkey=1
}
var a6B=_v()
_(o4B,a6B)
if(_oz(z,15,e,s,gg)){a6B.wxVkey=1
}
l5B.wxXCkey=1
a6B.wxXCkey=1
_(fYB,o4B)
}
var cZB=_v()
_(eTB,cZB)
if(_oz(z,16,e,s,gg)){cZB.wxVkey=1
}
var h1B=_v()
_(eTB,h1B)
if(_oz(z,17,e,s,gg)){h1B.wxVkey=1
var t7B=_n('view')
_rz(z,t7B,'class',18,e,s,gg)
var e8B=_v()
_(t7B,e8B)
if(_oz(z,19,e,s,gg)){e8B.wxVkey=1
}
var b9B=_v()
_(t7B,b9B)
if(_oz(z,20,e,s,gg)){b9B.wxVkey=1
var o0B=_mz(z,'scroll-view',['scrollY',-1,'class',21],[],e,s,gg)
var xAC=_v()
_(o0B,xAC)
var oBC=function(cDC,fCC,hEC,gg){
var cGC=_v()
_(hEC,cGC)
var oHC=_oz(z,26,cDC,fCC,gg)
var lIC=_gd(x[4],oHC,e_,d_)
if(lIC){
var aJC=_1z(z,25,cDC,fCC,gg) || {}
var cur_globalf=gg.f
cGC.wxXCkey=3
lIC(aJC,aJC,cGC,gg)
gg.f=cur_globalf
}
else _w(oHC,x[4],1,5222)
return hEC
}
xAC.wxXCkey=2
_2z(z,23,oBC,e,s,gg,xAC,'performance','index','{{performance.performanceId}}')
_(b9B,o0B)
}
e8B.wxXCkey=1
b9B.wxXCkey=1
b9B.wxXCkey=3
_(h1B,t7B)
}
bUB.wxXCkey=1
oVB.wxXCkey=1
xWB.wxXCkey=1
oXB.wxXCkey=1
fYB.wxXCkey=1
cZB.wxXCkey=1
h1B.wxXCkey=1
h1B.wxXCkey=3
_(r,eTB)
tSB.pop()
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[x[5]],ic:[]}
d_[x[6]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx13_6()
var eLC=e_[x[6]].i
_ai(eLC,x[5],e_,x[6],1,1)
_ai(eLC,x[7],e_,x[6],1,39)
var oPC=_mz(z,'navigator',['catchtap',0,'class',1,'data-url',1,'hoverClass',2],[],e,s,gg)
var fQC=_mz(z,'icon',['color',4,'size',1,'type',2],[],e,s,gg)
_(oPC,fQC)
_(r,oPC)
var bMC=_v()
_(r,bMC)
if(_oz(z,7,e,s,gg)){bMC.wxVkey=1
var cRC=_n('view')
_rz(z,cRC,'class',8,e,s,gg)
var oTC=_mz(z,'scroll-view',['scrollWithAnimation',-1,'scrollX',-1,'class',9,'direction',1,'scrollIntoView',2],[],e,s,gg)
_(cRC,oTC)
var hSC=_v()
_(cRC,hSC)
if(_oz(z,12,e,s,gg)){hSC.wxVkey=1
}
hSC.wxXCkey=1
_(bMC,cRC)
}
var oNC=_v()
_(r,oNC)
if(_oz(z,13,e,s,gg)){oNC.wxVkey=1
var cUC=_v()
_(oNC,cUC)
var oVC=_oz(z,15,e,s,gg)
var lWC=_gd(x[6],oVC,e_,d_)
if(lWC){
var aXC=_1z(z,14,e,s,gg) || {}
var cur_globalf=gg.f
cUC.wxXCkey=3
lWC(aXC,aXC,cUC,gg)
gg.f=cur_globalf
}
else _w(oVC,x[6],1,1112)
}
var xOC=_v()
_(r,xOC)
if(_oz(z,16,e,s,gg)){xOC.wxVkey=1
var tYC=_mz(z,'scroll-view',['scrollY',-1,'class',17],[],e,s,gg)
var o2C=_v()
_(tYC,o2C)
var x3C=function(f5C,o4C,c6C,gg){
var o8C=_v()
_(c6C,o8C)
var c9C=_oz(z,22,f5C,o4C,gg)
var o0C=_gd(x[6],c9C,e_,d_)
if(o0C){
var lAD=_1z(z,21,f5C,o4C,gg) || {}
var cur_globalf=gg.f
o8C.wxXCkey=3
o0C(lAD,lAD,o8C,gg)
gg.f=cur_globalf
}
else _w(c9C,x[6],1,1388)
return c6C
}
o2C.wxXCkey=2
_2z(z,19,x3C,e,s,gg,o2C,'performance','index','{{ index }}')
var eZC=_v()
_(tYC,eZC)
if(_oz(z,23,e,s,gg)){eZC.wxVkey=1
}
var b1C=_v()
_(tYC,b1C)
if(_oz(z,24,e,s,gg)){b1C.wxVkey=1
}
eZC.wxXCkey=1
b1C.wxXCkey=1
_(xOC,tYC)
}
else{xOC.wxVkey=2
}
bMC.wxXCkey=1
bMC.wxXCkey=3
oNC.wxXCkey=1
xOC.wxXCkey=1
xOC.wxXCkey=3
eLC.pop()
eLC.pop()
return r
}
e_[x[6]]={f:m5,j:[],i:[],ti:[x[5],x[7]],ic:[]}
d_[x[8]]={}
d_[x[8]]["show"]=function(e,s,r,gg){
var z=gz$gwx13_7()
var b=x[8]+':show'
r.wxVkey=b
gg.f=$gdc(f_["./packages/show/pages/list/tpl/_show.wxml"],"",1)
if(p_[b]){_wl(b,x[8]);return}
p_[b]=true
try{
var oB=_mz(z,'navigator',['catchtap',1,'class',1,'data-url',2,'data-val_bid',3,'data-val_lab',4,'hoverClass',5,'openType',6],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',8,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,9,e,s,gg)){oD.wxVkey=1
var fE=_n('view')
_rz(z,fE,'class',10,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,11,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(fE,hG)
if(_oz(z,12,e,s,gg)){hG.wxVkey=1
}
cF.wxXCkey=1
hG.wxXCkey=1
_(oD,fE)
}
else{oD.wxVkey=2
}
oD.wxXCkey=1
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m6=function(e,s,r,gg){
var z=gz$gwx13_7()
return r
}
e_[x[8]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx13_8()
var eDD=e_[x[9]].i
_ai(eDD,x[10],e_,x[9],1,1)
_ai(eDD,x[11],e_,x[9],1,33)
_ai(eDD,x[12],e_,x[9],1,72)
_ai(eDD,x[13],e_,x[9],1,103)
_ai(eDD,x[14],e_,x[9],1,136)
var bED=_v()
_(r,bED)
if(_oz(z,0,e,s,gg)){bED.wxVkey=1
var xGD=_v()
_(bED,xGD)
if(_oz(z,1,e,s,gg)){xGD.wxVkey=1
}
var oLD=_n('view')
_rz(z,oLD,'class',2,e,s,gg)
var cMD=_v()
_(oLD,cMD)
if(_oz(z,3,e,s,gg)){cMD.wxVkey=1
}
var oND=_v()
_(oLD,oND)
if(_oz(z,4,e,s,gg)){oND.wxVkey=1
var lOD=_n('view')
_rz(z,lOD,'class',5,e,s,gg)
var aPD=_v()
_(lOD,aPD)
if(_oz(z,6,e,s,gg)){aPD.wxVkey=1
}
var tQD=_v()
_(lOD,tQD)
if(_oz(z,7,e,s,gg)){tQD.wxVkey=1
}
var eRD=_v()
_(lOD,eRD)
if(_oz(z,8,e,s,gg)){eRD.wxVkey=1
}
aPD.wxXCkey=1
tQD.wxXCkey=1
eRD.wxXCkey=1
_(oND,lOD)
}
cMD.wxXCkey=1
oND.wxXCkey=1
_(bED,oLD)
var oHD=_v()
_(bED,oHD)
if(_oz(z,9,e,s,gg)){oHD.wxVkey=1
}
var fID=_v()
_(bED,fID)
if(_oz(z,10,e,s,gg)){fID.wxVkey=1
}
var cJD=_v()
_(bED,cJD)
if(_oz(z,11,e,s,gg)){cJD.wxVkey=1
}
var hKD=_v()
_(bED,hKD)
if(_oz(z,12,e,s,gg)){hKD.wxVkey=1
}
xGD.wxXCkey=1
oHD.wxXCkey=1
fID.wxXCkey=1
cJD.wxXCkey=1
hKD.wxXCkey=1
}
var oFD=_v()
_(r,oFD)
if(_oz(z,13,e,s,gg)){oFD.wxVkey=1
var bSD=_n('view')
_rz(z,bSD,'class',14,e,s,gg)
var oTD=_n('view')
_rz(z,oTD,'class',15,e,s,gg)
var xUD=_v()
_(oTD,xUD)
if(_oz(z,16,e,s,gg)){xUD.wxVkey=1
var oVD=_mz(z,'icon',['bindtap',17,'class',1],[],e,s,gg)
_(xUD,oVD)
}
var fWD=_mz(z,'icon',['bindtap',19,'class',1],[],e,s,gg)
_(oTD,fWD)
xUD.wxXCkey=1
xUD.wxXCkey=3
_(bSD,oTD)
var cXD=_v()
_(bSD,cXD)
var hYD=_oz(z,22,e,s,gg)
var oZD=_gd(x[9],hYD,e_,d_)
if(oZD){
var c1D=_1z(z,21,e,s,gg) || {}
var cur_globalf=gg.f
cXD.wxXCkey=3
oZD(c1D,c1D,cXD,gg)
gg.f=cur_globalf
}
else _w(hYD,x[9],1,5853)
_(oFD,bSD)
}
bED.wxXCkey=1
oFD.wxXCkey=1
oFD.wxXCkey=3
eDD.pop()
eDD.pop()
eDD.pop()
eDD.pop()
eDD.pop()
return r
}
e_[x[9]]={f:m7,j:[],i:[],ti:[x[10],x[11],x[12],x[13],x[14]],ic:[]}
d_[x[15]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx13_9()
var l3D=e_[x[15]].i
_ai(l3D,x[16],e_,x[15],1,1)
var a4D=_v()
_(r,a4D)
if(_oz(z,0,e,s,gg)){a4D.wxVkey=1
var t5D=_n('view')
_rz(z,t5D,'class',1,e,s,gg)
var e6D=_v()
_(t5D,e6D)
if(_oz(z,2,e,s,gg)){e6D.wxVkey=1
var hQE=_v()
_(e6D,hQE)
var oRE=_oz(z,4,e,s,gg)
var cSE=_gd(x[15],oRE,e_,d_)
if(cSE){
var oTE=_1z(z,3,e,s,gg) || {}
var cur_globalf=gg.f
hQE.wxXCkey=3
cSE(oTE,oTE,hQE,gg)
gg.f=cur_globalf
}
else _w(oRE,x[15],1,105)
}
var b7D=_v()
_(t5D,b7D)
if(_oz(z,5,e,s,gg)){b7D.wxVkey=1
var lUE=_v()
_(b7D,lUE)
if(_oz(z,6,e,s,gg)){lUE.wxVkey=1
}
var aVE=_v()
_(b7D,aVE)
if(_oz(z,7,e,s,gg)){aVE.wxVkey=1
var eXE=_mz(z,'icon',['color',8,'size',1,'type',2],[],e,s,gg)
_(aVE,eXE)
}
var tWE=_v()
_(b7D,tWE)
if(_oz(z,11,e,s,gg)){tWE.wxVkey=1
var bYE=_mz(z,'icon',['size',12,'type',1],[],e,s,gg)
_(tWE,bYE)
}
lUE.wxXCkey=1
aVE.wxXCkey=1
aVE.wxXCkey=3
tWE.wxXCkey=1
tWE.wxXCkey=3
}
var o8D=_v()
_(t5D,o8D)
if(_oz(z,14,e,s,gg)){o8D.wxVkey=1
var oZE=_mz(z,'icon',['size',15,'type',1],[],e,s,gg)
_(o8D,oZE)
}
var x9D=_v()
_(t5D,x9D)
if(_oz(z,17,e,s,gg)){x9D.wxVkey=1
var x1E=_mz(z,'icon',['size',18,'type',1],[],e,s,gg)
_(x9D,x1E)
}
var o0D=_v()
_(t5D,o0D)
if(_oz(z,20,e,s,gg)){o0D.wxVkey=1
var o2E=_mz(z,'icon',['color',21,'size',1,'type',2],[],e,s,gg)
_(o0D,o2E)
}
var fAE=_v()
_(t5D,fAE)
if(_oz(z,24,e,s,gg)){fAE.wxVkey=1
var f3E=_mz(z,'icon',['size',25,'type',1],[],e,s,gg)
_(fAE,f3E)
}
var cBE=_v()
_(t5D,cBE)
if(_oz(z,27,e,s,gg)){cBE.wxVkey=1
var c4E=_mz(z,'icon',['size',28,'type',1],[],e,s,gg)
_(cBE,c4E)
}
var hCE=_v()
_(t5D,hCE)
if(_oz(z,30,e,s,gg)){hCE.wxVkey=1
var h5E=_v()
_(hCE,h5E)
if(_oz(z,31,e,s,gg)){h5E.wxVkey=1
}
var o6E=_n('view')
_rz(z,o6E,'class',32,e,s,gg)
var o8E=_mz(z,'icon',['color',33,'size',1,'type',2],[],e,s,gg)
_(o6E,o8E)
var c7E=_v()
_(o6E,c7E)
if(_oz(z,36,e,s,gg)){c7E.wxVkey=1
}
c7E.wxXCkey=1
_(hCE,o6E)
h5E.wxXCkey=1
}
var oDE=_v()
_(t5D,oDE)
if(_oz(z,37,e,s,gg)){oDE.wxVkey=1
var l9E=_mz(z,'icon',['size',38,'type',1],[],e,s,gg)
_(oDE,l9E)
}
var cEE=_v()
_(t5D,cEE)
if(_oz(z,40,e,s,gg)){cEE.wxVkey=1
var a0E=_v()
_(cEE,a0E)
if(_oz(z,41,e,s,gg)){a0E.wxVkey=1
}
var tAF=_mz(z,'icon',['color',42,'size',1,'type',2],[],e,s,gg)
_(cEE,tAF)
a0E.wxXCkey=1
}
var oFE=_v()
_(t5D,oFE)
if(_oz(z,45,e,s,gg)){oFE.wxVkey=1
var eBF=_mz(z,'icon',['size',46,'type',1],[],e,s,gg)
_(oFE,eBF)
}
var lGE=_v()
_(t5D,lGE)
if(_oz(z,48,e,s,gg)){lGE.wxVkey=1
var bCF=_v()
_(lGE,bCF)
if(_oz(z,49,e,s,gg)){bCF.wxVkey=1
}
var oDF=_mz(z,'icon',['color',50,'size',1,'type',2],[],e,s,gg)
_(lGE,oDF)
bCF.wxXCkey=1
}
var aHE=_v()
_(t5D,aHE)
if(_oz(z,53,e,s,gg)){aHE.wxVkey=1
var xEF=_mz(z,'icon',['size',54,'type',1],[],e,s,gg)
_(aHE,xEF)
}
var tIE=_v()
_(t5D,tIE)
if(_oz(z,56,e,s,gg)){tIE.wxVkey=1
var fGF=_mz(z,'icon',['size',57,'type',1],[],e,s,gg)
_(tIE,fGF)
var oFF=_v()
_(tIE,oFF)
if(_oz(z,59,e,s,gg)){oFF.wxVkey=1
}
oFF.wxXCkey=1
}
var eJE=_v()
_(t5D,eJE)
if(_oz(z,60,e,s,gg)){eJE.wxVkey=1
var hIF=_mz(z,'icon',['size',61,'type',1],[],e,s,gg)
_(eJE,hIF)
var cHF=_v()
_(eJE,cHF)
if(_oz(z,63,e,s,gg)){cHF.wxVkey=1
}
cHF.wxXCkey=1
}
var bKE=_v()
_(t5D,bKE)
if(_oz(z,64,e,s,gg)){bKE.wxVkey=1
var oJF=_mz(z,'icon',['size',65,'type',1],[],e,s,gg)
_(bKE,oJF)
}
var oLE=_v()
_(t5D,oLE)
if(_oz(z,67,e,s,gg)){oLE.wxVkey=1
var cKF=_n('view')
_rz(z,cKF,'class',68,e,s,gg)
var oLF=_v()
_(cKF,oLF)
if(_oz(z,69,e,s,gg)){oLF.wxVkey=1
}
var aNF=_v()
_(cKF,aNF)
var tOF=function(bQF,ePF,oRF,gg){
var oTF=_v()
_(oRF,oTF)
if(_oz(z,73,bQF,ePF,gg)){oTF.wxVkey=1
var fUF=_mz(z,'view',['bindtap',74,'class',1,'data-index',2],[],bQF,ePF,gg)
var cVF=_v()
_(fUF,cVF)
if(_oz(z,77,bQF,ePF,gg)){cVF.wxVkey=1
}
cVF.wxXCkey=1
_(oTF,fUF)
}
oTF.wxXCkey=1
return oRF
}
aNF.wxXCkey=2
_2z(z,71,tOF,e,s,gg,aNF,'item','index','index')
var lMF=_v()
_(cKF,lMF)
if(_oz(z,78,e,s,gg)){lMF.wxVkey=1
}
oLF.wxXCkey=1
lMF.wxXCkey=1
_(oLE,cKF)
}
var xME=_v()
_(t5D,xME)
if(_oz(z,79,e,s,gg)){xME.wxVkey=1
var hWF=_n('view')
_rz(z,hWF,'class',80,e,s,gg)
var oXF=_v()
_(hWF,oXF)
if(_oz(z,81,e,s,gg)){oXF.wxVkey=1
}
var cYF=_v()
_(hWF,cYF)
if(_oz(z,82,e,s,gg)){cYF.wxVkey=1
}
var oZF=_v()
_(hWF,oZF)
if(_oz(z,83,e,s,gg)){oZF.wxVkey=1
}
var l1F=_v()
_(hWF,l1F)
if(_oz(z,84,e,s,gg)){l1F.wxVkey=1
}
var a2F=_v()
_(hWF,a2F)
if(_oz(z,85,e,s,gg)){a2F.wxVkey=1
}
var t3F=_v()
_(hWF,t3F)
if(_oz(z,86,e,s,gg)){t3F.wxVkey=1
}
var e4F=_v()
_(hWF,e4F)
if(_oz(z,87,e,s,gg)){e4F.wxVkey=1
}
oXF.wxXCkey=1
cYF.wxXCkey=1
oZF.wxXCkey=1
l1F.wxXCkey=1
a2F.wxXCkey=1
t3F.wxXCkey=1
e4F.wxXCkey=1
_(xME,hWF)
}
var oNE=_v()
_(t5D,oNE)
if(_oz(z,88,e,s,gg)){oNE.wxVkey=1
var b5F=_v()
_(oNE,b5F)
if(_oz(z,89,e,s,gg)){b5F.wxVkey=1
}
b5F.wxXCkey=1
}
var fOE=_v()
_(t5D,fOE)
if(_oz(z,90,e,s,gg)){fOE.wxVkey=1
var o6F=_mz(z,'button',['bindtap',91,'class',1,'type',2],[],e,s,gg)
var x7F=_v()
_(o6F,x7F)
if(_oz(z,94,e,s,gg)){x7F.wxVkey=1
}
var o8F=_v()
_(o6F,o8F)
if(_oz(z,95,e,s,gg)){o8F.wxVkey=1
}
var f9F=_v()
_(o6F,f9F)
if(_oz(z,96,e,s,gg)){f9F.wxVkey=1
}
x7F.wxXCkey=1
o8F.wxXCkey=1
f9F.wxXCkey=1
_(fOE,o6F)
}
var c0F=_n('view')
_rz(z,c0F,'class',97,e,s,gg)
var oBG=_mz(z,'navigator',['catchtap',98,'class',1,'data-url',2,'openType',3],[],e,s,gg)
var cCG=_v()
_(oBG,cCG)
if(_oz(z,102,e,s,gg)){cCG.wxVkey=1
}
cCG.wxXCkey=1
_(c0F,oBG)
var hAG=_v()
_(c0F,hAG)
if(_oz(z,103,e,s,gg)){hAG.wxVkey=1
}
hAG.wxXCkey=1
_(t5D,c0F)
var oDG=_n('view')
_rz(z,oDG,'class',104,e,s,gg)
var lEG=_v()
_(oDG,lEG)
if(_oz(z,105,e,s,gg)){lEG.wxVkey=1
}
var aFG=_v()
_(oDG,aFG)
if(_oz(z,106,e,s,gg)){aFG.wxVkey=1
}
lEG.wxXCkey=1
aFG.wxXCkey=1
_(t5D,oDG)
var cPE=_v()
_(t5D,cPE)
if(_oz(z,107,e,s,gg)){cPE.wxVkey=1
}
e6D.wxXCkey=1
b7D.wxXCkey=1
b7D.wxXCkey=3
o8D.wxXCkey=1
o8D.wxXCkey=3
x9D.wxXCkey=1
x9D.wxXCkey=3
o0D.wxXCkey=1
o0D.wxXCkey=3
fAE.wxXCkey=1
fAE.wxXCkey=3
cBE.wxXCkey=1
cBE.wxXCkey=3
hCE.wxXCkey=1
hCE.wxXCkey=3
oDE.wxXCkey=1
oDE.wxXCkey=3
cEE.wxXCkey=1
cEE.wxXCkey=3
oFE.wxXCkey=1
oFE.wxXCkey=3
lGE.wxXCkey=1
lGE.wxXCkey=3
aHE.wxXCkey=1
aHE.wxXCkey=3
tIE.wxXCkey=1
tIE.wxXCkey=3
eJE.wxXCkey=1
eJE.wxXCkey=3
bKE.wxXCkey=1
bKE.wxXCkey=3
oLE.wxXCkey=1
xME.wxXCkey=1
oNE.wxXCkey=1
fOE.wxXCkey=1
cPE.wxXCkey=1
_(a4D,t5D)
}
a4D.wxXCkey=1
a4D.wxXCkey=3
l3D.pop()
return r
}
e_[x[15]]={f:m8,j:[],i:[],ti:[x[16]],ic:[]}
d_[x[17]]={}
d_[x[17]]["realname"]=function(e,s,r,gg){
var z=gz$gwx13_10()
var b=x[17]+':realname'
r.wxVkey=b
gg.f=$gdc(f_["./packages/show/pages/realname/index.wxml"],"",1)
if(p_[b]){_wl(b,x[17]);return}
p_[b]=true
try{
var oD=_v()
_(r,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
if(_oz(z,3,hG,cF,gg)){oJ.wxVkey=1
var lK=_mz(z,'view',['bindtouchend',4,'bindtouchmove',1,'bindtouchstart',2,'class',3,'data-index',4,'data-length',5],[],hG,cF,gg)
var aL=_mz(z,'view',['bindtap',10,'class',1,'data-index',2],[],hG,cF,gg)
var tM=_mz(z,'icon',['color',13,'size',1,'type',2],[],hG,cF,gg)
_(aL,tM)
_(lK,aL)
_(oJ,lK)
}
oJ.wxXCkey=1
oJ.wxXCkey=3
return oH
}
oD.wxXCkey=4
_2z(z,2,fE,e,s,gg,oD,'realName','index','')
var oB=_v()
_(r,oB)
if(_oz(z,16,e,s,gg)){oB.wxVkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,17,e,s,gg)){xC.wxVkey=1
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
var m9=function(e,s,r,gg){
var z=gz$gwx13_10()
return r
}
e_[x[17]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[18]]={}
d_[x[18]]["realname-edit"]=function(e,s,r,gg){
var z=gz$gwx13_11()
var b=x[18]+':realname-edit'
r.wxVkey=b
gg.f=$gdc(f_["./packages/show/pages/realname/realname-edit.wxml"],"",1)
if(p_[b]){_wl(b,x[18]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m10=function(e,s,r,gg){
var z=gz$gwx13_11()
return r
}
e_[x[18]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[19]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx13_12()
var oJG=e_[x[19]].i
_ai(oJG,x[5],e_,x[19],1,1)
var oLG=_n('form')
_rz(z,oLG,'class',0,e,s,gg)
var cNG=_mz(z,'icon',['color',1,'size',1,'type',2],[],e,s,gg)
_(oLG,cNG)
var fMG=_v()
_(oLG,fMG)
if(_oz(z,4,e,s,gg)){fMG.wxVkey=1
}
fMG.wxXCkey=1
_(r,oLG)
var xKG=_v()
_(r,xKG)
if(_oz(z,5,e,s,gg)){xKG.wxVkey=1
var hOG=_mz(z,'view',['bindtap',6,'class',1],[],e,s,gg)
var oPG=_v()
_(hOG,oPG)
var cQG=function(lSG,oRG,aTG,gg){
var eVG=_mz(z,'view',['catchtap',11,'class',1,'data-key',2],[],lSG,oRG,gg)
var bWG=_mz(z,'icon',['color',14,'size',1,'type',2],[],lSG,oRG,gg)
_(eVG,bWG)
_(aTG,eVG)
return aTG
}
oPG.wxXCkey=4
_2z(z,9,cQG,e,s,gg,oPG,'item','index','{{index}}')
_(xKG,hOG)
}
else{xKG.wxVkey=2
var oXG=_v()
_(xKG,oXG)
if(_oz(z,17,e,s,gg)){oXG.wxVkey=1
var xYG=_mz(z,'scroll-view',['bindscrolltolower',18,'class',1,'scrollY',2],[],e,s,gg)
var c2G=_v()
_(xYG,c2G)
var h3G=function(c5G,o4G,o6G,gg){
var a8G=_v()
_(o6G,a8G)
var t9G=_oz(z,25,c5G,o4G,gg)
var e0G=_gd(x[19],t9G,e_,d_)
if(e0G){
var bAH=_1z(z,24,c5G,o4G,gg) || {}
var cur_globalf=gg.f
a8G.wxXCkey=3
e0G(bAH,bAH,a8G,gg)
gg.f=cur_globalf
}
else _w(t9G,x[19],1,1334)
return o6G
}
c2G.wxXCkey=2
_2z(z,22,h3G,e,s,gg,c2G,'item','index','{{ index }}')
var oZG=_v()
_(xYG,oZG)
if(_oz(z,26,e,s,gg)){oZG.wxVkey=1
}
var f1G=_v()
_(xYG,f1G)
if(_oz(z,27,e,s,gg)){f1G.wxVkey=1
}
oZG.wxXCkey=1
f1G.wxXCkey=1
_(oXG,xYG)
}
else if(_oz(z,28,e,s,gg)){oXG.wxVkey=2
}
oXG.wxXCkey=1
oXG.wxXCkey=3
}
xKG.wxXCkey=1
xKG.wxXCkey=3
xKG.wxXCkey=3
oJG.pop()
return r
}
e_[x[19]]={f:m11,j:[],i:[],ti:[x[5]],ic:[]}
d_[x[20]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx13_13()
var xCH=_v()
_(r,xCH)
if(_oz(z,0,e,s,gg)){xCH.wxVkey=1
var oDH=_v()
_(xCH,oDH)
if(_oz(z,1,e,s,gg)){oDH.wxVkey=1
var fEH=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var cFH=_v()
_(fEH,cFH)
var hGH=function(cIH,oHH,oJH,gg){
var aLH=_mz(z,'view',['catchtap',8,'class',1,'data-index',2],[],cIH,oHH,gg)
var tMH=_v()
_(aLH,tMH)
if(_oz(z,11,cIH,oHH,gg)){tMH.wxVkey=1
var eNH=_mz(z,'icon',['color',12,'size',1,'type',2],[],cIH,oHH,gg)
_(tMH,eNH)
}
tMH.wxXCkey=1
tMH.wxXCkey=3
_(oJH,aLH)
return oJH
}
cFH.wxXCkey=4
_2z(z,6,hGH,e,s,gg,cFH,'show','index','{{index}}')
_(oDH,fEH)
}
var bOH=_n('view')
_rz(z,bOH,'class',15,e,s,gg)
var oPH=_v()
_(bOH,oPH)
if(_oz(z,16,e,s,gg)){oPH.wxVkey=1
}
var xQH=_v()
_(bOH,xQH)
if(_oz(z,17,e,s,gg)){xQH.wxVkey=1
}
var oRH=_v()
_(bOH,oRH)
if(_oz(z,18,e,s,gg)){oRH.wxVkey=1
}
oPH.wxXCkey=1
xQH.wxXCkey=1
oRH.wxXCkey=1
_(xCH,bOH)
var fSH=_mz(z,'view',['catchtap',19,'class',1],[],e,s,gg)
var cTH=_v()
_(fSH,cTH)
if(_oz(z,21,e,s,gg)){cTH.wxVkey=1
}
cTH.wxXCkey=1
_(xCH,fSH)
oDH.wxXCkey=1
oDH.wxXCkey=3
}
xCH.wxXCkey=1
xCH.wxXCkey=3
return r
}
e_[x[20]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[21]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx13_14()
var oVH=_v()
_(r,oVH)
if(_oz(z,0,e,s,gg)){oVH.wxVkey=1
var cWH=_mz(z,'view',['bindtouchcancel',1,'bindtouchend',1,'bindtouchmove',2,'bindtouchstart',3,'class',4],[],e,s,gg)
var oXH=_mz(z,'view',['catchtap',6,'class',1,'style',2],[],e,s,gg)
var lYH=_v()
_(oXH,lYH)
var aZH=function(e2H,t1H,b3H,gg){
var x5H=_v()
_(b3H,x5H)
if(_oz(z,12,e2H,t1H,gg)){x5H.wxVkey=1
var o6H=_v()
_(x5H,o6H)
var f7H=function(h9H,c8H,o0H,gg){
var oBI=_v()
_(o0H,oBI)
if(_oz(z,16,h9H,c8H,gg)){oBI.wxVkey=1
var lCI=_v()
_(oBI,lCI)
if(_oz(z,17,h9H,c8H,gg)){lCI.wxVkey=1
}
var aDI=_v()
_(oBI,aDI)
if(_oz(z,18,h9H,c8H,gg)){aDI.wxVkey=1
}
lCI.wxXCkey=1
aDI.wxXCkey=1
}
else if(_oz(z,19,h9H,c8H,gg)){oBI.wxVkey=2
}
oBI.wxXCkey=1
return o0H
}
o6H.wxXCkey=2
_2z(z,15,f7H,e2H,t1H,gg,o6H,'seat','sIndex','')
}
x5H.wxXCkey=1
return b3H
}
lYH.wxXCkey=2
_2z(z,10,aZH,e,s,gg,lYH,'item','index','index')
_(cWH,oXH)
_(oVH,cWH)
var tEI=_n('view')
_rz(z,tEI,'class',20,e,s,gg)
var eFI=_v()
_(tEI,eFI)
if(_oz(z,21,e,s,gg)){eFI.wxVkey=1
}
var bGI=_mz(z,'view',['bindtap',22,'class',1],[],e,s,gg)
var oHI=_v()
_(bGI,oHI)
if(_oz(z,24,e,s,gg)){oHI.wxVkey=1
}
var xII=_v()
_(bGI,xII)
if(_oz(z,25,e,s,gg)){xII.wxVkey=1
}
oHI.wxXCkey=1
xII.wxXCkey=1
_(tEI,bGI)
eFI.wxXCkey=1
_(oVH,tEI)
}
oVH.wxXCkey=1
return r
}
e_[x[21]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[22]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx13_15()
var fKI=_n('view')
_rz(z,fKI,'class',0,e,s,gg)
var oPI=_mz(z,'view',['bindtap',1,'class',1,'data-select',2],[],e,s,gg)
var lQI=_v()
_(oPI,lQI)
var aRI=function(eTI,tSI,bUI,gg){
var xWI=_v()
_(bUI,xWI)
var oXI=function(cZI,fYI,h1I,gg){
var c3I=_mz(z,'view',['catchtap',12,'class',1,'data-has-inventory',2,'data-index',3,'data-line',4,'data-show',5],[],cZI,fYI,gg)
var o4I=_v()
_(c3I,o4I)
if(_oz(z,18,cZI,fYI,gg)){o4I.wxVkey=1
var l5I=_v()
_(o4I,l5I)
if(_oz(z,19,cZI,fYI,gg)){l5I.wxVkey=1
}
l5I.wxXCkey=1
}
else if(_oz(z,20,cZI,fYI,gg)){o4I.wxVkey=2
var a6I=_v()
_(o4I,a6I)
if(_oz(z,21,cZI,fYI,gg)){a6I.wxVkey=1
}
a6I.wxXCkey=1
}
else{o4I.wxVkey=3
}
o4I.wxXCkey=1
_(h1I,c3I)
return h1I
}
xWI.wxXCkey=2
_2z(z,10,oXI,eTI,tSI,gg,xWI,'s','index','{{index}}')
return bUI
}
lQI.wxXCkey=2
_2z(z,6,aRI,e,s,gg,lQI,'line','lineIndex','{{index}}')
_(fKI,oPI)
var cLI=_v()
_(fKI,cLI)
if(_oz(z,22,e,s,gg)){cLI.wxVkey=1
}
var hMI=_v()
_(fKI,hMI)
if(_oz(z,23,e,s,gg)){hMI.wxVkey=1
}
var oNI=_v()
_(fKI,oNI)
if(_oz(z,24,e,s,gg)){oNI.wxVkey=1
}
var cOI=_v()
_(fKI,cOI)
if(_oz(z,25,e,s,gg)){cOI.wxVkey=1
}
var t7I=_v()
_(fKI,t7I)
var e8I=function(o0I,b9I,xAJ,gg){
var fCJ=_v()
_(xAJ,fCJ)
if(_oz(z,29,o0I,b9I,gg)){fCJ.wxVkey=1
var cDJ=_mz(z,'view',['bindtap',30,'class',1,'data-has-inventory',2,'data-index',3],[],o0I,b9I,gg)
var hEJ=_v()
_(cDJ,hEJ)
if(_oz(z,34,o0I,b9I,gg)){hEJ.wxVkey=1
}
var oFJ=_v()
_(cDJ,oFJ)
if(_oz(z,35,o0I,b9I,gg)){oFJ.wxVkey=1
var cGJ=_n('view')
_rz(z,cGJ,'class',36,o0I,b9I,gg)
var oHJ=_v()
_(cGJ,oHJ)
if(_oz(z,37,o0I,b9I,gg)){oHJ.wxVkey=1
var lIJ=_n('view')
_rz(z,lIJ,'class',38,o0I,b9I,gg)
var aJJ=_v()
_(lIJ,aJJ)
if(_oz(z,39,o0I,b9I,gg)){aJJ.wxVkey=1
}
var tKJ=_v()
_(lIJ,tKJ)
if(_oz(z,40,o0I,b9I,gg)){tKJ.wxVkey=1
}
var eLJ=_v()
_(lIJ,eLJ)
if(_oz(z,41,o0I,b9I,gg)){eLJ.wxVkey=1
}
aJJ.wxXCkey=1
tKJ.wxXCkey=1
eLJ.wxXCkey=1
_(oHJ,lIJ)
var bMJ=_mz(z,'icon',['color',42,'size',1,'type',2],[],o0I,b9I,gg)
_(oHJ,bMJ)
}
else{oHJ.wxVkey=2
}
oHJ.wxXCkey=1
oHJ.wxXCkey=3
_(oFJ,cGJ)
}
hEJ.wxXCkey=1
oFJ.wxXCkey=1
oFJ.wxXCkey=3
_(fCJ,cDJ)
}
fCJ.wxXCkey=1
fCJ.wxXCkey=3
return xAJ
}
t7I.wxXCkey=4
_2z(z,27,e8I,e,s,gg,t7I,'s','index','{{index}}')
cLI.wxXCkey=1
hMI.wxXCkey=1
oNI.wxXCkey=1
cOI.wxXCkey=1
_(r,fKI)
return r
}
e_[x[22]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[23]]={}
d_[x[23]]["banner"]=function(e,s,r,gg){
var z=gz$gwx13_16()
var b=x[23]+':banner'
r.wxVkey=b
gg.f=$gdc(f_["./packages/show/pages/tpl/_banner.wxml"],"",1)
if(p_[b]){_wl(b,x[23]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m15=function(e,s,r,gg){
var z=gz$gwx13_16()
return r
}
e_[x[23]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[24]]={}
var m16=function(e,s,r,gg){
var z=gz$gwx13_17()
return r
}
e_[x[24]]={f:m16,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['packages/show/pages/detail/index.json'] = {"navigationBarTitleText":"演出详情","usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/show/pages/detail/index.wxml'] = [$gwx13, './packages/show/pages/detail/index.wxml'];else __wxAppCode__['packages/show/pages/detail/index.wxml'] = $gwx13( './packages/show/pages/detail/index.wxml' );
		__wxAppCode__['packages/show/pages/index/index.json'] = {"enablePullDownRefresh":true,"navigationBarTitleText":"演出","usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/show/pages/index/index.wxml'] = [$gwx13, './packages/show/pages/index/index.wxml'];else __wxAppCode__['packages/show/pages/index/index.wxml'] = $gwx13( './packages/show/pages/index/index.wxml' );
		__wxAppCode__['packages/show/pages/list/index.json'] = {"navigationBarTitleText":"演出列表","usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/show/pages/list/index.wxml'] = [$gwx13, './packages/show/pages/list/index.wxml'];else __wxAppCode__['packages/show/pages/list/index.wxml'] = $gwx13( './packages/show/pages/list/index.wxml' );
		__wxAppCode__['packages/show/pages/order/confirm.json'] = {"navigationBarTitleText":"确认订单","usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/show/pages/order/confirm.wxml'] = [$gwx13, './packages/show/pages/order/confirm.wxml'];else __wxAppCode__['packages/show/pages/order/confirm.wxml'] = $gwx13( './packages/show/pages/order/confirm.wxml' );
		__wxAppCode__['packages/show/pages/order/index.json'] = {"enablePullDownRefresh":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/show/pages/order/index.wxml'] = [$gwx13, './packages/show/pages/order/index.wxml'];else __wxAppCode__['packages/show/pages/order/index.wxml'] = $gwx13( './packages/show/pages/order/index.wxml' );
		__wxAppCode__['packages/show/pages/search/index.json'] = {"navigationBarTitleText":"搜索","enablePullDownRefresh":false,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/show/pages/search/index.wxml'] = [$gwx13, './packages/show/pages/search/index.wxml'];else __wxAppCode__['packages/show/pages/search/index.wxml'] = $gwx13( './packages/show/pages/search/index.wxml' );
		__wxAppCode__['packages/show/pages/seats/area.json'] = {"disableScroll":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/show/pages/seats/area.wxml'] = [$gwx13, './packages/show/pages/seats/area.wxml'];else __wxAppCode__['packages/show/pages/seats/area.wxml'] = $gwx13( './packages/show/pages/seats/area.wxml' );
		__wxAppCode__['packages/show/pages/seats/seats.json'] = {"disableScroll":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/show/pages/seats/seats.wxml'] = [$gwx13, './packages/show/pages/seats/seats.wxml'];else __wxAppCode__['packages/show/pages/seats/seats.wxml'] = $gwx13( './packages/show/pages/seats/seats.wxml' );
		__wxAppCode__['packages/show/pages/ticket/ticket.json'] = {"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/show/pages/ticket/ticket.wxml'] = [$gwx13, './packages/show/pages/ticket/ticket.wxml'];else __wxAppCode__['packages/show/pages/ticket/ticket.wxml'] = $gwx13( './packages/show/pages/ticket/ticket.wxml' );
		__wxAppCode__['packages/show/pages/webview/webview.json'] = {"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/show/pages/webview/webview.wxml'] = [$gwx13, './packages/show/pages/webview/webview.wxml'];else __wxAppCode__['packages/show/pages/webview/webview.wxml'] = $gwx13( './packages/show/pages/webview/webview.wxml' );
	
	define("packages/show/app-dp.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var i=require("./app-extend"),t=(require("./scripts/location"),getApp()),n={init:function(){var n,e=this;i.init.call(this),this.wxAppChannelId=3,this.name="点评",this.theme="#FF6633",this.loginPath="/pages/login/login",this.$uuid=null===(n=t.bridge.getIdSync())||void 0===n?void 0:n.uuid,this.$location={};try{this.$location=JSON.parse(JSON.stringify(t.bridge.getLbsSync()||{}))}catch(i){}this.$location.city={},this.$user={},setTimeout((function(i){e.systemInfo()}),0)},off:function(){},uuid:function(){return Promise.resolve(this.$uuid)},location:function(){var i=this,n=t.bridge.getCitySync(),e=t.bridge.getLocCitySync()||{},o=t.bridge.getLbsSync()||{},r=o.latitude,c=o.longitude,s=e.cityId,u=(e.cityEnName,e.cityName),a=e.cityPyName;return Promise.resolve().then((function(){Object.assign(i.$location,{city:{id:n.cityId,nm:n.cityName},locationCity:{lng:c,lat:r,id:s,nm:u,py:a}})}))},user:function(){var i,n=this,e=null;t.bridge.getToken()&&(this.$user={openId:null===(i=t.bridge.getIdSync())||void 0===i?void 0:i.openId,token:t.bridge.getToken(),isBindMobile:!!t.bridge.getToken(),wxUserInfo:{userInfo:t.bridge.getWxUser()||{}}});return e||(e=new Promise((function(i,t){n.$user&&n.$user.token&&i(n.$user),t(Error("not login"))}))),e.then((function(){e=null})).catch((function(i){console.error(i),e=null})),e},logout:function(){i.logout&&i.logout.apply(this,arguments),this.handleInvalidToken()},handleInvalidToken:function(){var i=this;Promise.resolve(t.bridge.login()).then((function(){return i.user()}))},onBeforePageLoad:function(){var i=this;this.isInit||(this.init(),this.isInit=!0);var n=t.bridge.getCityAsync().then((function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!i.$location||!i.$location.city||!i.$location.city.id||i.$location.city.nm!==t.cityName)return i.location()})).catch((function(t){return i.location()}));return this.user().catch((function(){})),n},onBeforePageShow:function(){this.user().catch((function(i){}))}},e=Object.create(t);Object.assign(e,i,n),t.__showApp=e,e.dpApp=t; 
 			}); 
		define("packages/show/app-extend.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../@babel/runtime/helpers/Arrayincludes");var t,e=require("../../@babel/runtime/helpers/typeof"),n="function"==typeof Symbol&&"symbol"===e(Symbol.iterator)?function(t){return e(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":e(t)},i=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var i in n)Object.prototype.hasOwnProperty.call(n,i)&&(t[i]=n[i])}return t},r=require("./scripts/request"),o=(t=r)&&t.__esModule?t:{default:t};var u=require("./config/dp"),s=require("./scripts/store"),c=require("./scripts/promisify"),a=require("./scripts/attach"),h=require("./scripts/user"),f=require("./models/location");var p={navigate:wx.navigateTo,redirect:wx.redirectTo,switchTab:wx.switchTab};function l(t){var e="navigate";t.url&&(e=t.type||e,t=t.url);var n=this.pages();if(-1===t)wx.navigateBack();else{var i=p[e];n.length>=10&&(i=wx.redirectTo,t=t+(t.includes("?")?"&":"?")+"_redirect=1"),0===t.indexOf("http")&&wx.canIUse("web-view")&&(t="/pages/webview/webview?url="+encodeURIComponent(t)),u.gotoPrefix&&"/"===t[0]&&(t=u.gotoPrefix+t),i({url:t})}return this}var d,y,m=module.exports={init:function(){var t=this;this.channelId=u.channelId,this.appName=u.name,this.lxAppname=u.lxAppname,this.clientType="wechat_small_program",this.$location=f._data,this.$user={},this.$debug=!1,this.$theme="my",this.url="https://wx.maoyan.com",this.appId=u.appid,this.config=u,this.isIphoneX=!1;try{var e=wx.getSystemInfoSync();this.isIphoneX=/iphone\s{0,1}x/gi.test(e.model)}catch(t){}this.uuid(),setTimeout((function(){t.getUser(),t.systemInfo()}),0),this.clearOutdate(),f.on("locationChange",(function(e){t._cityToastDisabled=!0})),this.models={location:f};var n=s.get("city");n&&f.changeCity(n),this.store=s},onBeforePageLoad:function(){},num:function(t){return t>1e4&&(t=(t/=1e4).toFixed(1)+"万"),t},goto:(d="",y=null,function(t){t!==d&&(clearTimeout(y),l.call(this,t),d=t,y=setTimeout((function(){d=""}),300))}),navigateTo:function(t){t.type="navigate",this.goto(t)},redirectTo:function(t){t.type="redirect",this.goto(t)},rpx2px:function(t){var e=void 0;return this.$systemInfo&&(e=this.$systemInfo.screenWidth?this.$systemInfo.screenWidth:this.$systemInfo.windowWidth),t*(e=e||375)/750},attach:function(t,e){Object.keys(e).forEach((function(n){if(t[n])throw Error("key："+n+"重复");t[n]=e[n]}))},distance:function(t){var e=this.$location,n=e.latitude*Math.PI/180,i=t.lat*Math.PI/180,r=n-i,o=e.longitude*Math.PI/180-t.lng*Math.PI/180,u=12756.274*Math.asin(Math.sqrt(Math.pow(Math.sin(r/2),2)+Math.cos(n)*Math.cos(i)*Math.pow(Math.sin(o/2),2)));return Math.round(10*u)/10},checkLocationAuth:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},n=e.modalOpt,r=e.silence;return wx.getSetting?new Promise((function(e,o){t.wx2promiseify(wx.getNetworkType).then((function(t){"none"===t.networkType&&e(!0)})).catch((function(t){return o(t)})),t.wx2promiseify(wx.getSetting).then((function(e){if(e.authSetting){var o=e.authSetting["scope.userLocation"];if(r){if(!0===o)return!0;throw Error("用户未授权定位")}if(!1!==o)return!0}if(r)throw Error("用户拒绝打开定位");return t.wx2promiseify(wx.showModal,i({content:"需要先授权定位才可获取您的位置信息",showCancel:!0,confirmText:"打开定位"},n||{})).then((function(e){if(e.confirm)return t.wx2promiseify(wx.openSetting);throw Error("用户拒绝打开定位")})).then((function(t){if(t.authSetting&&t.authSetting["scope.userLocation"])return!0;throw Error("获取定位授权失败")}))})).then((function(t){return e(t)})).catch((function(t){return o(t)}))})):Promise.resolve(!0)},star:function(t){for(var e=[];e.length<parseInt(t,10);)e.push("full");for(t>parseInt(t,10)&&e.push("half");e.length<5;)e.push("empty");return e},queryStringify:function(t){return t?Object.keys(t).map((function(e){return e+"="+(t[e]?encodeURIComponent(t[e]):"")})).join("&"):""},shareParams:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e={utm_source:"share_"+u.name};return e=i({},e,t),this.queryStringify(e)},pages:function(){return getCurrentPages()},page:function(t){var e=this.pages();return(t=t||-1)<0&&(t=e.length+t),e[t]},title:function(t){return"string"==typeof t?(this.$title=t,this.wx2promiseify(wx.setNavigationBarTitle,{title:t})):this.$title},network:function(t){return"function"==typeof t?this.wx2callback(wx.getNetworkType)((function(e,n){t(e,n.networkType)})):this.wx2promiseify(wx.getNetworkType).then((function(t){return t.networkType}))},require:function(t){function e(e){return t.apply(this,arguments)}return e.toString=function(){return t.toString()},e}((function(t){return require("./"+t)})),uuid:function(t){var e=this;return new Promise((function(n,i){return e.$uuid?(t&&t(e.$uuid),n(e.$uuid)):(e.$uuid=s.get("uuid"),e.$uuid?(t&&t(e.$uuid),n(e.$uuid)):void e.request().post("https://apimobile.meituan.com/uuid/v1/register").end().then((function(t){return t.body.uuid})).then((function(r){r?(n(r),s.set("uuid",e.$uuid=r),t&&t(null,r)):(i(r),t&&t(r))})).catch(i))}))},systemInfo:function(){return this.$systemInfo||(this.$systemInfo=wx.getSystemInfoSync()),this.$systemInfo},img:function(t,e,r){if(!t)return t;t=(t=t.replace("/w.h/","/")).split("@")[0],void 0===e&&(e={}),"number"==typeof e&&(e={w:e,h:r}),e=i({l:1,e:1,c:1},e),this.$systemInfo||(this.$systemInfo=wx.getSystemInfoSync());var o=this.$systemInfo?this.$systemInfo.pixelRatio:2;return e.w&&(e.w=parseInt(e.w/2*o,10)),e.h&&(e.h=parseInt(e.h/2*o,10)),"object"===(void 0===e?"undefined":n(e))&&(t+="@",t+=Object.keys(e).map((function(t){return e[t]+t})).join("_")),t},price:function(t){return isNaN(t)?t:Number(Number(t).toFixed(2))},code:function(t){if(!t||!t.length)return t;for(var e=t.length,n=0,i=[];n<e;)i.push(t.slice(n,n+4)),n+=4;return i.join(" ")},noRepeatPromise:function(t){var e=void 0;return function(){function n(){e=null}if(e)return e;for(var i=arguments.length,r=Array(i),o=0;o<i;o++)r[o]=arguments[o];(e=t.apply(this,r))&&e.then?e.then(n,n):e=null,setTimeout((function(){e=null}),1e4)}},wx2promiseify:c.wx2promise,request:o.default,wx2callback:function(t){var e=this;return function(n,i){if("function"==typeof(n=n||{})&&(i=n,n={}),"function"!=typeof i)throw new TypeError("callback must be a function");return n.success=function(t){return i(null,t)},n.fail=function(t){return i(t)},t(n),e}},deviceInfoByQQ:function(t){return t&&"object"===(void 0===t?"undefined":n(t))&&(t=JSON.stringify(t)),JSON.stringify({identityInfo:{appid:this.appId,openid:this.$user?this.$user.openId:""},user_type:"wx",wechatRiskParams:t})},collectFormId:function(t,e){this.$user.openId&&this.request().post("/wxapp/formId").header("content-type","application/json").send({appId:this.appId,openId:this.$user.openId,formId:t,count:e}).end()},updateCode:function(){var t=this;this.wx2promiseify(wx.login).then((function(e){t._code=e.code}))},getCode:function(){return this._code},getPropSafely:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:null,i=t.split(".");return i.reduce((function(t,e){return t&&t[e]?t[e]:n}),e)}};a(m,s),a(m,h); 
 			}); 
		define("packages/show/config/dp.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";module.exports={name:"dp",lxAppname:"dianping_wxapp",channelId:60006,appid:"wx734c1ad7b3562129",wxAppChannelId:3,message:{buySuccess:"pKTWUWayhLFUNoqzMrWm6EF9ImUdth2WCSYyE7asYzM"},gotoPrefix:"/packages/show",disableLocate:!0,disableMobileInput:!0,requestUrlPrefix:"https://m.dianping.com/myshow/ajax",sellChannel:12,storagePrefix:"mysh_show_"}; 
 			}); 
		define("packages/show/config/show/showConfig.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";module.exports={seatColors:["#F0DB69","#87DB4A","#73C5F8","#EC84DF","#FAA1A0","#F9AB48","#70E1D3","#9DA6F8","#CAA982","#FF6464"],showFromParams:["fromTag","_fromTag","utm_source"],showFromKeyStore:"_show_from_key",reqUrlPrefix:"https://wx.maoyan.com/maoyansh/myshow/ajax",reqUrlPrefixBeta:"https://m.51ping.com/myshow/ajax"}; 
 			}); 
		define("packages/show/models/location.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../scripts/event"),i=require("../scripts/promisify"),e=require("../scripts/request"),a=require("../scripts/location"),n={_data:{},get:function(){return this._data},fetch:function(t){var i=this;return this._locate(t).then((function(t){return i._locationCity(t)})).then((function(t){return i._changeLocation(t),i._changeLocationCity(t),t})).catch((function(t){throw i.emit("error",t),t}))},_locate:function(t){return new Date-(this.lastLocationTime||0)<5e3?this.locationPromise:this._data.latitude&&!t?Promise.resolve(this._data):(this.lastLocationTime=+new Date,this.locationPromise=i.wx2promise(wx.getLocation).then((function(t){return{latitude:t.latitude,longitude:t.longitude}})),this.locationPromise)},_locationCityCache:{},_locationCity:function(t){var i=this,a=t.latitude,n=t.longitude,o=[a,n].join("-");return this._locationCityCache[o]?Promise.resolve(this._locationCityCache[o]):e().get("https://apimobile.meituan.com/group/v1/city/latlng/"+[a,n].join(",")+"?tag=1").header("content-type","application/json").end().then((function(t){var e=t.body,r=e.data,c=e.error;if(c){var s=new Error(c.message);throw s.code=c.code,s}return i._locationCityCache[o]={latitude:a,longitude:n,locationCity:{id:r.id,nm:r.openCityName},address:""+r.district+r.detail},i._locationCityCache[o]}))},_changeLocation:function(t){var i=t.latitude,e=t.longitude,a=this._data;o(a.latitude,i)&&o(a.longitude,e)||this.emit("locationChange",t),this._data=Object.assign(this._data,{latitude:i,longitude:e})},_changeLocationCity:function(t){var i=t.locationCity,e=t.address,a=this._data.locationCity;this._data=Object.assign(this._data,{locationCity:i,address:e}),a&&a.id===i.id||this.emit("locationCityChange",i,a)},changeCity:function(t){var i=this._data.city;this._data=Object.assign(this._data,{city:t}),i&&i.id===t.id||this.emit("cityChange",t,i)},changeCityByName:function(t){var i=this;return a.getCitysFromCache().then((function(e){var a,n,o=e.nameMap[t];if(o&&o.id)return i.changeCity(o),o;throw a=1,(n=new Error("city not found")).code=a,n}))}};function o(t,i){return(t=Number(t).toFixed(4))===(i=Number(i).toFixed(4))}t.attach(n),module.exports=n; 
 			}); 
		define("packages/show/scripts/api-config.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../config/dp"),i=require("./store"),n=i.get("apiEnv")||"prod",e=[{match:function(t){return 0===t.url.indexOf("https://ad.maoyan.com")},staging:"http://ad.movie.st.sankuai.com"},{match:function(t){return 0===t.url.indexOf("https://api.maoyan.com")},staging:"http://api.be.movie.st.sankuai.com",isPrefixApi:!0},{match:function(t){return"http://maoyanapi.vip.sankuai.com"===t.header["x-host"]},staging:"http://api.be.movie.st.sankuai.com",isPrefixApi:!0}];module.exports={getApiEnv:function(){return n},setApiEnv:function(t){n=t,i.set("apiEnv",t)},prod2Staging:function(t){for(var i=0,n=e.length;i<n;i++){var a=e[i];if(a.match(t)){a.transform?a.transform(t):(a.staging&&(0===t.url.indexOf("https://")&&(t.url=t.url.replace(/https:\/\/[^/]*/,"/proxy")),t.header["x-host"]=a.staging),a.isPrefixApi&&(t.url=t.url.replace(/\/(host)?proxy\//,"$&api/")));break}}},get queryConfig(){var i=getApp().__showApp,n=i.$user,e=i.$location;return n=n||{},e=e||{},{sellChannel:t.sellChannel,token:n.token||"",cityId:(e.city||{}).id||1}}}; 
 			}); 
		define("packages/show/scripts/attach.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";module.exports=function(o,r){Object.keys(r).forEach((function(t){if(o[t])throw Error("key："+t+"重复");o[t]=r[t]}))}; 
 			}); 
		define("packages/show/scripts/date2.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../@babel/runtime/helpers/typeof"),t="function"==typeof Symbol&&"symbol"===e(Symbol.iterator)?function(t){return e(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":e(t)};function r(e){if(!(this instanceof r))return new r(e);switch(e instanceof Date&&(this.date=e),void 0===e?"undefined":t(e)){case"string":this.date=this.parse(e);break;case"object":this.date=this.create(e);break;default:this.date=new Date(e||null),this.bjDate=new Date(e+60*((new Date).getTimezoneOffset()+480)*1e3)}this.bjDate||(this.bjDate=this.date)}r.prototype.parse=function(e,t){var r={},a={fullYear:1,year:2,month:3,date:4,time:5,hour:6,minute:7,second:8},o=/((\d{4})-(\d{2})-(\d{2}))?\s?((\d{2}):(\d{2}):(\d{2}))?/.exec(e);for(var n in a)o[a[n]]&&(r[n]=o[a[n]]);return this.create(r)},r.prototype.create=function(e){var t=+e.year,r=+e.month-1,a=+e.date,o=+e.hour,n=+e.minute,s=+e.second,i=new Date(0);return t&&i.setYear(t),r&&i.setMonth(r),a&&i.setDate(a),o&&i.setHours(o),n&&i.setMinutes(n),s&&i.setSeconds(s),i},r.prototype.bjNow=function(){return new Date(Date.now()+60*((new Date).getTimezoneOffset()+480)*1e3)},r.prototype.toString=function(e){var t=this;if(void 0===e)return this.bjDate.toString();var r,a,o,n,s=this,i={"M+":this.bjDate.getMonth()+1,"d+":this.bjDate.getDate(),"h+":this.bjDate.getHours()%12==0?12:this.bjDate.getHours()%12,"H+":this.bjDate.getHours(),"m+":this.bjDate.getMinutes(),"s+":this.bjDate.getSeconds(),"q+":Math.floor((this.bjDate.getMonth()+3)/3),S:this.bjDate.getMilliseconds(),E:(r=s.bjNow(),a=s.bjDate.getDay(),o=Math.floor((new Date(+s.bjDate).setHours(0,0,0,0)-r.setHours(0,0,0,0))/864e5),n=["周日","周一","周二","周三","周四","周五","周六"],["今天"][o]||(0===a||6===a)&&o<7&&n[a]||["","明天","后天"][o]||r.getDay()<=a&&o<7&&n[a]||""),T:function(){var e=s.bjNow(),r=e-s.bjDate.getTime();if(r<6e4)return"刚刚";if(r<36e5)return Math.floor(r/6e4)+"分钟前";if(r<864e5)return Math.floor(r/36e5)+"小时前";if(r<6048e5)return Math.floor(r/864e5)+"天前";var a=t.bjDate.getMonth()+1,o=t.bjDate.getDate(),n=(a<10?"0"+a:a)+"-"+(o<10?"0"+o:o);return t.bjDate.getFullYear()===e.getFullYear()?n:t.bjDate.getFullYear()+"-"+n}()};for(var u in/(y+)/.test(e)&&(e=e.replace(RegExp.$1,(this.bjDate.getFullYear()+"").substr(4-RegExp.$1.length))),i)new RegExp("("+u+")").test(e)&&(e=e.replace(RegExp.$1,1==RegExp.$1.length?i[u]:("00"+i[u]).substr((""+i[u]).length)));return e},module.exports=r; 
 			}); 
		define("packages/show/scripts/event.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";module.exports={on:function(t,e){var n=this._events[t]||[];return n.push(e),this._events[t]=n,this},off:function(t,e){if(!t&&!e)return this._events={},this;if(!e)return delete this._events[t],this;var n=this._events[t];return n&&(this._events[t]=n.filter((function(t){return t!==e}))),this},emit:function(t){for(var e=arguments.length,n=Array(e>1?e-1:0),i=1;i<e;i++)n[i-1]=arguments[i];var r=this._events[t]||[];r.forEach((function(t){t.apply(void 0,n)}))},attach:function(t){for(var e=["_events","on","off","emit"],n=0;n<e.length;n++){var i=e[n];if(t[i])throw Error("event attach fail, attr '"+i+"' exist")}t._events={},t.on=this.on,t.off=this.off,t.emit=this.emit}}; 
 			}); 
		define("packages/show/scripts/location.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=["上海","北京","广州","深圳","武汉","天津","西安","南京","杭州","成都","重庆"];var e,i={getLocation:function(t){var e=getApp().__showApp;return new Date-(this.lastLocationTime||0)<5e3?this.locationPromise:e.$location.latitude&&!t?Promise.resolve(e.$location):e.page().locationDisabled?Promise.reject(Error("locate forbidden")):(this.lastLocationTime=+new Date,this.locationPromise=function(t){var e=this;return new Promise((function(i,n){t.call(e,{success:function(t){i(t)},fail:function(t){n(t)},complete:function(t){"getLocation:cancel"===t.errMsg&&n(Error(t.errMsg))}})}))}(wx.getLocation).then((function(t){return e.$location.latitude=t.latitude,e.$location.longitude=t.longitude,e.$location.speed=t.speed,e.$location.accuracy=t.accuracy,e.$location})).catch((function(t){throw delete e.$location.latitude,delete e.$location.longitude,delete e.$location.speed,delete e.$location.accuracy,delete e.$location.locationCity,"getLocation:fail auth deny"===t.errMsg&&e.set("location-auth-deny",1,43200),t})),this.locationPromise)},getCitys:function(){var t=getApp().__showApp;return t.request().get("https://wx.maoyan.com/wxapi/dianying/cities.json").header({"x-host":"http://maoyanapi.vip.sankuai.com"}).end().then((function(e){var i=e.body.cts;if(i.length<500)throw new Error("cities length less than 500");t.$debug||(i=i.filter((function(t){return 8e3!==t.id})));for(var n={},o={},r={},a=65;a<=90;a++)r[String.fromCharCode(a)]=[];for(var c=0,s=i.length;c<s;c++){var l=i[c];n[l.nm]=l,o[l.id]=l,r[l.py[0].toUpperCase()].push(l)}return Object.keys(r).forEach((function(t){r[t].length||delete r[t]})),{nameMap:n,idMap:o,letterMap:r}}))},getCitysFromCache:(e=void 0,function(){var t=getApp().__showApp;if(e)return e;var i=t.get("citys");return i&&Object.keys(i.nameMap).length>500?Promise.resolve(i):e=this.getCitys().then((function(i){return e=null,t.set("citys",i,{expires:600}),i})).catch((function(t){throw e=null,t}))}),getHotCitys:function(){return this.getCitysFromCache().then((function(e){var i=e.nameMap;return t.map((function(t){return i[t]}))}))},addCitys:function(t){var e=getApp().__showApp;if(t.id){t.id=Number(t.id);var i=e.get("historyCityList")||[];return(i=i.filter((function(e){return e.id!==t.id}))).unshift(t),i=i.slice(0,2),e.set("historyCityList",i),i}}};module.exports=i; 
 			}); 
		define("packages/show/scripts/login.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=Object.assign||function(e){for(var n=1;n<arguments.length;n++){var t=arguments[n];for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r])}return e},n={wxapp:"movie",wallet:"maoyan"},t={fetchWechatLoginInfo:function(){var e=this,t=getApp().__showApp;if(this._wechatPromise)return this._wechatPromise;function r(e,r){var o=this;return t.$wxUserInfo=r,r.code=e,r.appName=n[t.appName]||"movie",t.request().post("/hostproxy/user/v2/weapplogin").query({uuid:t.$uuid,risk_platform:13,risk_partner:138}).header("content-type","application/x-www-form-urlencoded").header("x-host","http://open.vip.sankuai.com").send({code:r.code,appName:r.appName,rawData:r.rawData,signature:r.signature,encryptedData:r.encryptedData,iv:r.iv}).end().then((function(e){return t.$openId=e.body.openId,e})).catch((function(e){throw t.$openId=e.res.data.openId,delete o._wechatPromise,~e.message.indexOf("未绑定")&&(e.message=""),e}))}return this._wechatPromise=t.wx2promiseify(wx.login).then((function(e){return e.code})).then((function(e){return t.wx2promiseify(wx.getUserInfo).then(r.bind(t,e))})).catch((function(n){throw delete e._wechatPromise,n})),this._wechatPromise},getMaoyanMobileByToken:function(e){return getApp().__showApp.request().get("/user/mobile").header({token:e}).end().then((function(e){return e.body}))},wxUser:function(){var n=getApp().__showApp;function t(t,r){return n.$wxUser=e({},t,{openId:r}),n.$wxUser}return n.$wxUser?Promise.resolve(n.$wxUser):n.$user.token&&n.$user.wxUserInfo?Promise.resolve(t(n.$user.wxUserInfo.userInfo,n.$user.openId)):(n.$wxUser=n.get("wxUser"),n.$wxUser?Promise.resolve(n.$wxUser):this.fetchWechatLoginInfo().then((function(){var e=t(n.$wxUserInfo.userInfo,n.$openId);return n.set("wxUser",e,{expires:86400}),e})))},openId:function(){var e=getApp().__showApp;return e.$openId?Promise.resolve():e.wx2promiseify(wx.login).then((function(e){return e.code})).then((function(n){return e.request().get("/openid").query({code:n,appid:e.appId}).end().then((function(n){e.$openId=n.body.openid})).catch((function(e){throw e}))})).catch((function(e){throw e}))},isPermissionDeny:function(e){return e&&e.errMsg&&e.errMsg.match(/getUserInfo[:|\s]fail[:|\s]auth (deny|cancel)/)},reGetPermission:function(){return new Promise((function(e,n){if(wx.openSetting)wx.showModal({title:"授权提示",content:"要先允许使用 [用户信息] 才可以登录哦",showCancel:!0,confirmText:"去设置",success:function(t){if(t.confirm)wx.openSetting({success:function(t){if(t.authSetting["scope.userInfo"])e();else{var r=new Error("授权失败");r.type="FAIL",n(r)}}});else{var r=new Error("未授权");r.type="DENY",n(r)}}});else{wx.showModal({title:"授权提示",content:"要先微信授权才可以登录哦，请10分钟后再试",showCancel:!1,confirmText:"我知道了"});var t=new Error("未授权");t.type="DENY",n(t)}}))}};module.exports=t; 
 			}); 
		define("packages/show/scripts/page.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../../@babel/runtime/helpers/typeof"),o="function"==typeof Symbol&&"symbol"===t(Symbol.iterator)?function(o){return t(o)}:function(o){return o&&"function"==typeof Symbol&&o.constructor===Symbol&&o!==Symbol.prototype?"symbol":t(o)},e=(require("./location"),require("../tpl/toast")),r=(require("./attach"),require("../app-dp"),require("./stats-init")),n=require("../config/dp"),i=getApp().__showApp;function a(t){return function(){for(var o=this,e=arguments.length,r=Array(e),n=0;n<e;n++)r[n]=arguments[n];for(var i=Promise.resolve(!0),a=0,s=function(){var e=t[a++];e&&(i=i.then((function(){return e.apply(o,r)})))};a<t.length;)s();return i=i.catch((function(t){throw console.error("err",t),t}))}}function s(t){var o=getApp().__showApp;t.disableStats||(r(o,n),o.stats(t)),t.onBeforeLoad=a([o.onBeforePageLoad&&o.onBeforePageLoad.bind(o),function(){this.setData({isIphoneX:o.isIphoneX,disableMobileInput:o.config.disableMobileInput,appName:o.appName})},t.onBeforeLoad]),t.onBeforeShow=a([o.onBeforePageShow&&o.onBeforePageShow.bind(o),function(){o.$user.token&&o._loginReturnUrl&&1===o._loginReturnUrl.indexOf(o.page().route)&&(o._loginCallback&&o._loginCallback(),delete o._loginCallback,delete o._loginReturnUrl,delete o._isPageFull)}.bind(this),t.onBeforeShow]);var e=function(t){var o=t.onLoad,e=t.onShow,r=t.onReady,n=t.onBeforeLoad,i=t.onBeforeShow,a=!1,s=[];function l(t){s.push(t)}function c(){var t=!0,o=!1,e=void 0;try{for(var r,n=s[Symbol.iterator]();!(t=(r=n.next()).done);t=!0){r.value.call(this)}}catch(t){o=!0,e=t}finally{try{!t&&n.return&&n.return()}finally{if(o)throw e}}s=[]}if(i){var u=e;e=function(){for(var t=this,o=arguments.length,r=Array(o),n=0;n<o;n++)r[n]=arguments[n];var a=i.apply(this,r),s=void 0;if(e)return a.then?a.then((function(){s=u.apply(t,r)})):s=u.apply(this,r),s}}if(n){var h=o;o=function(){for(var t=this,e=arguments.length,r=Array(e),i=0;i<e;i++)r[i]=arguments[i];var s=n.apply(this,r),l=void 0;if(a=!1,o)return s.then?s.then((function(){l=h.apply(t,r),a=!0,c.call(t)})).catch((function(t){throw console.error(t),t})):(l=h.apply(this,r),a=!0,c.call(this)),l}}var p=e;e&&(e=function(){if(!a)return l(p);p.call(this)});var f=r;return r&&(r=function(){if(!a)return l(f);f.call(this)}),{onLoad:o,onShow:e,onReady:r}}(t),i=e.onLoad,l=e.onShow,c=e.onReady;i&&(t.onLoad=i),l&&(t.onShow=l),c&&(t.onReady=c);var u=t.onLoad;for(var h in t.onLoad=function(t){this._options=t,t&&Object.keys(t).forEach((function(o){t[o]=decodeURIComponent(t[o])})),u&&u.call(this,t)},t)this[h]=t[h];return s.Page(this)}s.prototype.toast=e,s.prototype.dialog=function(t,e,r){var n={};return"object"===(void 0===t?"undefined":o(t))&&(t=(n=t).title,e=n.content,r=e),n.title=t,n.content=e,n.complete=function(t){var o=null;-1===t.errMsg.indexOf("showModal:ok")&&((o=new Error(t.errMsg)).res=t),r(o,t)},wx.showModal(n),this},s.prototype.createModal=function(t,o){var e=this,r=this.data,n={display:!1};return r[t]=n,this.setData(r),{show:function(){for(var o in n.display=!0,r)n[o]=r[o];r[t]=n,e.setData(r)},hide:function(){for(var o in n.display=!1,r)n[o]=r[o];r[t]=n,e.setData(r)}}},s.prototype.onTapModalOverlay=function(t){var o=t.target,e=this.data,r=e[o.id];r&&(r.display=!1,e[o.id]=r,this.setData(e))},s.prototype.loading=function(t){return!arguments.length||t?wx.showToast({title:"数据加载中",icon:"loading",duration:1e4}):wx.hideToast(),this},s.prototype.toastError=function(t){var o=new Error(t);return o.type=4,o},s.prototype.handleError=function(t,o){if(console.error(t),"boolean"==typeof t||"page"==t){var e=o;o=t,t=e}return this.loading(null),t instanceof Error?4==t.type||3==t.type?this.toast(t.message):o?this.onPullDownRefresh?this.showErrorPage(t.errType):(this.showErrorToast(t.errType),setTimeout((function(){wx.navigateBack()}),3e3)):t.errType&&this.showErrorToast(t.errType):this.toast(t),this},s.prototype.showErrorPage=function(t){return this.setData({networkError:{errPage:!0,err_title:"数据获取失败",err_content:"请检查网络后刷新"},serverError:{errPage:!0,err_title:"服务器异常，请稍后再试",err_content:""}}[t]),this},s.prototype.showErrorToast=function(t){var o={networkError:"网络异常, 请稍后再试",serverError:"服务器异常，请稍后再试"};return o[t]&&this.toast(o[t]),this},s.prototype.hideErrorPage=function(){return this.setData({errPage:!1}),this},s.prototype.tapRefresh=function(){return this.loading(),this.onPullDownRefresh(),this},s.prototype.onTapNavi=function(t){var o=this,e=getApp().__showApp,r=t.currentTarget.dataset,n=r.url,i=r.needLogin,a=r.loginWarn,s=r.needCity,l=r.val_bid,c=r.val_lab,u=Promise.resolve(!0);if(this.naviMiddlewares&&this.naviMiddlewares.length){var h=!0,p=!1,f=void 0;try{for(var d,y=function(){var e=d.value;u=u.then((function(){return e.call(o,t)}))},g=this.naviMiddlewares[Symbol.iterator]();!(h=(d=g.next()).done);h=!0)y()}catch(t){p=!0,f=t}finally{try{!h&&g.return&&g.return()}finally{if(p)throw f}}}s&&(e.$location.city||e.get("city")||(u=u.then((function(){return e.checkLocationAuth({modalOpt:{content:"需要先授权定位才可获取您的位置信息噢"}})})))),i&&(u=u.then((function(){return new Promise((function(t,o){e.checkLogin({warn:a,path:n,success:function(){t(!0)}})}))}))),u.then((function(){l&&o.stats&&o.stats(l,c),e.goto(n)}))},s.prototype.onTapModalTrigger=function(){this.setData({licenceModalVisible:!0})},s.prototype.licenceModalChange=function(){this.setData({licenceModalVisible:!1})},s.prototype.collectFormId=function(t){getApp().__showApp.collectFormId(t.detail.formId)},s.prototype.doNothing=function(){},module.exports=i.MoviePage=function(t){function e(t){return new s(t)}return s.Page=s.Page||Page,"object"===(void 0===t?"undefined":o(t))&&e(t),e}; 
 			}); 
		define("packages/show/scripts/polyfill.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes"),String.prototype.includes=String.prototype.includes||function(r){return-1!==this.indexOf(r)},Array.prototype.includes=Array.prototype.includes||function(r){return-1!==this.indexOf(r)}; 
 			}); 
		define("packages/show/scripts/promisify.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";module.exports={wx2promise:function(e,s){return s=s||{},new Promise((function(i,n){s.success=i,s.fail=n,e(s)}))}}; 
 			}); 
		define("packages/show/scripts/request.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/typeof"),r=Object.assign||function(e){for(var r=1;r<arguments.length;r++){var t=arguments[r];for(var o in t)Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o])}return e},t="function"==typeof Symbol&&"symbol"===e(Symbol.iterator)?function(r){return e(r)}:function(r){return r&&"function"==typeof Symbol&&r.constructor===Symbol&&r!==Symbol.prototype?"symbol":e(r)},o=require("../config/dp"),n=require("./api-config");require("./polyfill");var a=[],i={},s=[],u=o.requestUrlPrefix||"https://wx.maoyan.com/maoyansh/myshow/ajax";module.exports=function(e,o,p,d){var l=getApp().__showApp;"object"===(void 0===e?"undefined":t(e))&&(o=e.url,e.data,e.header,e=e.method);var c="prod";try{c=getApp().__showApp.$debug?n.getApiEnv():"prod"}catch(e){console.error(e)}var f={method:e,url:o,header:{"X-Requested-With":"wxapp"},data:{},query:{}};try{var h=function(){var e=getApp().__showApp,r=e.page(),t=e.pages().slice(-2)[0];return{"x-wxa-page":r.route,"x-wxa-query":r.options?encodeURIComponent(JSON.stringify(r.options)):void 0,"x-wxa-referer":t.route}}();Object.assign(f.header,h)}catch(e){console.error(e)}var y={config:function(e,r){return 2===arguments.length?(f.options=f.options||{},f.options[e]=r):f.options=e,y},header:function(e,t){return 2===arguments.length?f.header[e]=t:f.header=r({},f.header,e),y},query:function(e,t){return 2===arguments.length?f.query[e]=t:f.query=r({},f.query,e,n.queryConfig),y},send:function(e,r){return 2===arguments.length?f.data[e]=r:f.data=e,y},end:function(e){if(f.options&&f.options.key){if(i[f.options.key])return Promise.reject();i[f.options.key]=!0}var r=new Promise((function(r,t){e||(e=function(e,o){if(e)return t(e);r(o)})}));function o(e){Object.keys(e).forEach((function(r){if(void 0===e[r]&&("TOKEN"===r.toUpperCase()?e[r]="":delete e[r]),"object"===t(e[r])&&"application/json"!==f.header["content-type"])try{e[r]=JSON.stringify(e[r])}catch(e){}}))}return"staging"===c&&n.prod2Staging(f),f.header["content-type"]||(f.method&&"GET"!=f.method.toUpperCase()?f.header["content-type"]="application/x-www-form-urlencoded":f.header["content-type"]="multipart/form-data"),o(f.header),o(f.query),o(f.data),Object.keys(f.query).forEach((function(e){f.url+=(f.url.includes("?")?"&":"?")+[encodeURIComponent(e),encodeURIComponent(f.query[e])].join("=")})),function(e){var r=getApp().__showApp;if(~["dp"].indexOf(r.config.name)){var t=!0,o=!1,n=void 0;try{for(var a,i=[{public:"https://api.maoyan.com",private:"http://maoyanapi.vip.sankuai.com"}][Symbol.iterator]();!(t=(a=i.next()).done);t=!0){var s=a.value;0===e.url.indexOf(s.public)&&(e.url="/proxy"+e.url.split(s.public)[1],e.header["x-host"]=s.private)}}catch(e){o=!0,n=e}finally{try{!t&&i.return&&i.return()}finally{if(o)throw n}}}}(f),f.url.includes("//")||(f.url=u+f.url),f.timestamp=+new Date,f.complete=function(r){var t=a.indexOf(f);for(a.splice(t,1),t=0;t<a.length;t++){var o=a[t];if("pending"===o.status){wx.request(o),delete o.status;break}}r.statusCode=r.statusCode||0;var n=null;if(r.errMsg.includes("request:fail")&&((n=new Error(r.errMsg)).name="Network Error",n.type=1,n.errType="networkError",n.res=r),r.errMsg.includes("request:ok")){var s=parseInt(r.statusCode/100,10);if([4,5].includes(s))(n=new Error(r.errMsg)).name="Server Error",n.type=2,n.errType="serverError",n.res=r;else if(r.data&&r.data.error)(n=new Error(r.data.error.message)).name="Internal Error",n.type=3,n.errType="otherError",n.res=r,[401].includes(r.data.error.code)&&l&&l.logout();else{var u=getCurrentPages().slice(-1)[0];u&&u.hideErrorPage()}}f.options&&(f.options.loading&&wx.hideToast(),f.options.barLoading&&wx.hideNavigationBarLoading());var p={request:f,timestamp:+new Date,header:r.header,body:r.data,statusCode:parseInt(r.statusCode,10)};e&&e(n,p),f.options&&f.options.key&&setTimeout((function(){delete i[f.options.key]}),100),wx.stopPullDownRefresh()},f.options&&(f.options.loading&&wx.showToast({icon:"loading",title:"加载中...",duration:1e4}),f.options.barLoading&&wx.showNavigationBarLoading()),a.push(f),a.length>4?f.status="pending":wx.request(f),s>100&&s.clear(),s.push(f),r}};return"get post put delete".split(" ").forEach((function(e){y[e]=function(r){return f.url=f.url||r,f.method=(f.method||e).toUpperCase(),y}})),y}; 
 			}); 
		define("packages/show/scripts/show/activity.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=/(op|i)\.meituan\.com/,t=/[?&]\w+=/,i=/^http:\/\//,o=/https?:\/\/(\w+:{0,1}\w*@)?(\S+)(:[0-9]+)?(\/|\/([\w#!:.?+=&%@!\-/]))?/,a=/show-detail/;module.exports=function(n){var r=getApp().__showApp,s=void 0;if("string"==typeof n||n instanceof String)s=n;else{var p=n.currentTarget.dataset.webView,l=p.link,d=p.adTitle,w=p.adSubTitle,c=void 0;if(c=i.test(l)?l.replace("http","https"):l,e.test(c)){var g=c+(t.test(c)?"&":"?")+"_from=miniProgram_movieshow&adTitle="+d+"&adSubTitle="+w;s="/pages/webview/webview?url="+encodeURIComponent(g)}else if(o.test(c)&&a.test(c)){s="/pages/detail/index?id="+function(e,t){e=e.replace(/[[]]/g,"\\$&");var i=new RegExp("[?&]"+e+"(=([^&#]*)|&|#|$)").exec(t);return i?i[2]?decodeURIComponent(i[2].replace(/\+/g," ")):"":null}("data",c)}}s?r.goto(s):console.log("[错误]:非法链接")}; 
 			}); 
		define("packages/show/scripts/show/location.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=getApp().__showApp;function o(t,o,c){o.data.city=t.city||t.locationCity||{},"function"==typeof c&&c.call(o)}module.exports=function(c,i){var a=t.$location;c.data||(c.data={}),a.city||a.locationCity?o(a,c,i):t.models.location.fetch().then((function(t){o(t,c,i)}))}; 
 			}); 
		define("packages/show/scripts/show/user.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";module.exports=function(e){var c={};return Object.keys(e).forEach((function(n){"wxUserInfo"===n?Object.keys(e[n]).forEach((function(o){"userInfo"===o?Object.keys(e[n][o]).forEach((function(t){c[t]=e[n][o][t]})):c[o]=e[n][o]})):c[n]=e[n]})),c}; 
 			}); 
		define("packages/show/scripts/show/utils.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.assign=function(e){if(null==e)throw new TypeError("Cannot convert undefined or null to object");e=Object(e);for(var r=1;r<arguments.length;r++){var n=arguments[r];if(null!=n)for(var t in n)Object.prototype.hasOwnProperty.call(n,t)&&(e[t]=n[t])}return e},exports.wx2promise=function(e,r){return r=r||{},new Promise((function(n,t){r.success=n,r.fail=t,e(r)}))}; 
 			}); 
		define("packages/show/scripts/stats-init.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("./stats.js");module.exports=function(t,o){t.stats||(t.stats=e({channel:"movie",appnm:o.lxAppname||o.name,url:"https://report.meituan.com/",uid:function(){return this&&this.$user&&this.$user.userId||""},injectFilter:function(e){var t=!0;return t=t&&!/^(fetch|onPullDownRefresh|format|getMovie|getShowDates|getCinemas|getShows|getDealList|touchstart|touchend|formSubmit|submitOrder|fill|changeCity|onTouchStartSubmit|movieChange|touchmove|getHotMovie|getSearchHistory|getPhotos|secondsToTime|numberToHumanReadable|getNetworkType|listenNetwork|getTypes|getTicketOrders|getGoodsOrders|getMyCoupons|getMyCards|getWishList|getWatchedMovies|getEgg|applyRefund|doNothing|check|onPageScroll|getKeyword|onBannerChagne)/.test(e)}}))}; 
 			}); 
		define("packages/show/scripts/stats.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";!function(t){module.exports=function(t){if(wx.removeStorageSync("stats_utm"),!e){var n=wx.getSystemInfoSync(),o=/(\w+)\s*([\d+.]+)?/.exec(n.system);e={sdk_ver:"wx_stats_2.0",ch:"weixin",ct:o&&o[1].toLowerCase(),os:o&&o[2],lch:n.platform,ua:"MicroMessengerWXA ("+n.model+"; "+n.system+"; "+n.pixelRatio+"dpr; language/"+n.language+") "+n.platform+"/"+n.version+" NetType/",sc:n.windowHeight+"*"+n.windowWidth},wx.getNetworkType({success:function(t){e.ua.replace(/(NetType\/).*/,"$1"+t.networkType.toUpperCase())}})}return function(e){!function(t,e){var n,o={},u={val_cid:e.val_cid||(void 0!==__wxRoute?__wxRoute:""),val_val:function(){return l({},o,e.val_val)}};e.stats=function(e,n,a){"order"!==e&&"pay"!==e&&(a=n,n=e,e="mge"),i(t,l({nm:e,val_bid:n,val_lab:a},u))},r(e,"onLoad",(function(t,e,n){if("{}"!==JSON.stringify(n[0]||{})){var a={utm_source:n[0].utm_source,utm_medium:n[0].utm_medium,utm_term:n[0].utm_term,utm_content:n[0].utm_content,utm_campaign:n[0].utm_campaign};"{}"!==JSON.stringify(a)&&c("stats_utm",a),o.custom=l({},o.custom,n[0])}e.apply(this,n)})),r(e,"onShow",(function(e,a,r){n=+new Date,u.req_id=1e3*n+(1e3*Math.random()|0),setTimeout((function(){i(t,l({nm:"mpt",val_act:"pageview"},u))}),100),a.apply(this,r)})),r(e,"onHide",(function(e,a,r){setTimeout((function(){i(t,l({isauto:1,nm:"report",val_act:"quit",val_bid:"pagehide",val_lab:{duration:new Date-n}},u))}),100),a.apply(this,r)}));var s=function(n){var r=!a[n]&&"function"==typeof e[n];return t.injectFilter&&(r=r&&t.injectFilter(n)),r};for(var v in e)(e.hasOwnProperty(v)&&s(v)||e[v+"_val_bid"])&&r(e,v,(function(n,a,r){var o=r[0],s=o&&o.currentTarget?o.currentTarget:{dataset:{}};return setTimeout((function(){i(t,l({event_type:o&&"tap"===o.type?"click":void 0,nm:"mge",val_bid:s.dataset&&s.dataset.val_bid||e[n+"_val_bid"]||n,val_lab:s.dataset&&s.dataset.val_lab,val_act:s.id||void 0},u))}),100),a.apply(this,r)}))}(t,e)}};var e,n,a={stats:1,data:1,onLoad:1,onReady:1,onShow:1,onHide:1,onPullDownRefresh:1,onUnload:1};function r(t,e,n){var a=t[e]||o;t[e]=function(){var t=[].slice.call(arguments,0);return n.call(this,e,a,t)}}function o(){}function i(t,n){if(!n.val_cid)throw new Error("val_cid 是必须的");if("mpt"!==n.nm&&!n.val_bid&&!n.val_act)throw new Error("非mpt事件的 val_bid 或 val_act 是必须的");var a;"function"==typeof n.val_val&&(n.val_val=n.val_val()),"string"==typeof n.val_lab&&(n.val_lab=function(t){if(null==t)return;if(t=((t||"")+"").replace(/(\w+):/g,'"$1":').replace(/'/g,'"'))try{t=JSON.parse(t)}catch(t){console.error(t)}return t}(n.val_lab)),null==n.tm&&(n.tm=+new Date),null==n.seq&&(n.seq=(d++,+(v+"000".slice((d+"").length)+d))),null==n.nt&&(n.nt=0),null==n.isauto&&(n.isauto=0),t.env||(t.env=l({category:"data_sdk_"+t.channel,appnm:t.appnm,app:t.app,uuid:c("stats_uuid",p)},e)),t.env.utm=c("stats_utm")||void 0,t.env.msid=c("stats_msid",_),(a=wx.getStorageSync("stats_msid")).expires=+new Date+216e5,c("stats_msid",a);var r=t.uid&&t.uid();r&&(t.env.uid=r),wx.getNetworkType({success:function(e){t.env.net=e.networkType.toUpperCase(),t.env.ua=t.env.ua.replace(/(NetType\/).*/,"$1"+t.env.net),t.noPending?function(t,e){wx.request({method:"POST",url:(t.url?t.url:"https://report.meituan.com/")+"?stats_sdk",data:[l({evs:[e]},t.env)],header:t.header?t.header():{"X-Host":"http://report.vip.sankuai.com"}})}(t,n):s(t,n)}})}var u=null;function s(t,e,a){var r=c("stats_evs",(function(){return[]}));if(e)r.push(e);else if(a){do{e=r.shift()}while(e&&e.seq<a);e=null,a=null}t?c("stats_opts",t):t=c("stats_opts"),c("stats_evs",r),clearTimeout(u),u=setTimeout((function(){r[0]&&!n&&(n=1,wx.request({method:"POST",url:t.url+"?stats_sdk",data:[l({evs:r},t.env)],header:t.header?t.header():{"X-Host":"http://report.vip.sankuai.com"},success:function(t){t.statusCode+""=="200"&&(a=r.slice(-1)[0].seq)},complete:function(){n=0,a?s(null,null,a):setTimeout(s,3e4)}}))}),200)}function l(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var a in n)n.hasOwnProperty(a)&&(t[a]=n[a])}return t}function c(t,e,n){if(void 0===e||"function"==typeof e){var a=e;return(e=wx.getStorageSync(t))&&e.__v&&(e=e.expires<+new Date?"":e.__v),""===e&&a&&void 0!==(e=a(n=a.length?{}:null))&&c(t,e,n),e}n&&(n.__v=e,e=n),wx.setStorageSync(t,e)}var v=+new Date,d=0;function p(){var t,n,a=function(){for(var t=1*new Date,e=0;t===1*new Date&&e<200;)e++;return t.toString(16)+e.toString(16)},r=+(Math.random()+"").slice(2),o=e.ua||"",i=[],u=0;function s(t,e){var n,a=0;for(n=0;n<e.length;n++)a|=i[n]<<8*n;return t^a}for(t=0;t<o.length;t++)n=o.charCodeAt(t),i.unshift(255&n),i.length>=4&&(u=s(u,i),i=[]);i.length>0&&(u=s(u,i)),o=u;var l=0;return e.sc&&(l=+(l=e.sc.split("*"))[0]*+l[1]),[a(),r,o,l,a()].map((function(t){return t.toString(16)})).join("-")}function _(t){var e=function(){return Math.floor(65536*(1+Math.random())).toString(16).slice(1)};return t.expires=+new Date+216e5,e()+e()+e()+e()+e()+e()+e()}}(); 
 			}); 
		define("packages/show/scripts/store.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e,t=require("../config/dp"),r=(e=t)&&e.__esModule?e:{default:e};var a=r.default.storagePrefix||"";module.exports={get:function(e){var t=this;if(e=a+e){var r=wx.getStorageSync(e);if(r&&r.expires){if(r.timestamp+1e3*r.expires<new Date)return this.remove(e),"";r=r.value}return r}return((wx.getStorageSync("_")||{}).keys||[]).reduce((function(e,r){return e[r]=t.get(r),e}),{})},set:function(e,t,r){e=a+e;var n=r&&r.expires,s=wx.getStorageSync("_")||{};if(s.keys=s.keys||[],null===e)wx.clearStorage(),s.keys=[];else{if(!e)return console.error("storage","invalid key "+e),this;-1===s.keys.indexOf(e)&&s.keys.push(e),n&&(t={value:t,expires:n,timestamp:+new Date}),wx.setStorageSync(e,t)}return s.timestamp=+new Date,wx.setStorageSync("_",s),this},update:function(e,t){e=a+e;var r=wx.getStorageSync(e);return r.expires?r.value=t:r=t,wx.setStorageSync(e,r),this},remove:function(e){e=a+e;var t=wx.getStorageSync("_");(t=t||{}).keys=t.keys||[];var r=t.keys.indexOf(e);-1!==r&&t.keys.splice(r,1),wx.setStorageSync("_",t),wx.removeStorageSync&&wx.removeStorageSync(e)},clearOutdate:function(){var e=this;wx.getStorageInfo({success:function(t){var r=t.keys;Array.isArray(r)&&r.forEach((function(t){e.get(t)}))}})}}; 
 			}); 
		define("packages/show/scripts/user.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("./store"),n=require("./login");module.exports={user:function(){var e=getApp().__showApp,n=this.getUser();return n&&n.token?(e.$user=n,Promise.resolve(n)):(e.$user={},Promise.reject(Error("未登录")))},getUser:function(){var n=getApp().__showApp;return n.$user.token?n.$user:(n.$user=e.get("user")||{},n.$user.openId||(n.$user={},e.remove("user")),n.$user.token?n.$user:null)},saveUser:function(n){var r=getApp().__showApp;n=n||r.$user,r.$user=n,e.set("user",r.$user,{expires:7776e3})},setMobile:function(n){var r=getApp().__showApp;r.$user.mobile=n,e.update("user",r.$user)},logout:function(){var n=getApp().__showApp;e.remove("user"),n.$user={}},openid:function(){var e=getApp().__showApp;return e.$openId?Promise.resolve(e.$openId):e.wx2promiseify(wx.login).then((function(e){return e.code})).then((function(n){return e.request().get("/openid").query({code:n,appid:e.config.appid}).end().then((function(n){return e.$openId=n.body.openid,e.$openId})).catch((function(e){throw e}))})).catch((function(e){throw e}))},checkLogin:function(e,r){var t=this,o="",i="",u=getApp().__showApp;"function"!=typeof e&&(r=e.fail,o=e.warn,i=e.path,e=e.success);var s=u.page(),p={wallet:function(e){var n=e.warn,r=e.path;return"/pages/user/login?"+u.queryStringify({warn:n,path:r})},dp:function(e){e.path;return"/pages/mobile/mobile"}};var a=this.getUser();if(a&&a.token&&a.openId)return e&&e.call(s);~["wxapp"].indexOf(u.appName)?function(){var n=u.queryStringify(s._options),r="/"+s.route+"?"+n;10===u.pages().length&&(u._isPageFull=!0),i=i||r;var t=p[u.appName]({warn:o,path:i});u.goto(t),u._loginReturnUrl=r||"/"+s.route,u._loginCallback=e}.call(u):~["dp"].indexOf(u.appName)?u.dpApp.init([{name:"token",level:1},{name:"openId",level:1}]).then((function(){return t.user()})).then(e).catch(r):"wallet"===u.appName&&function r(){return n.fetchWechatLoginInfo().then((function(e){var n=e.body,r=n.error,o=n.data;if(r){var i=new Error(r.message);throw i.code=r.code,i}var s={token:o.token,userId:o.userId,mobile:o.mobile,openId:u.$openId,wxUserInfo:u.$wxUserInfo||{}};return t.saveUser(s),s})).then((function(r){return r.mobile?(e(r),r):n.getMaoyanMobileByToken(r.token).then((function(n){return n&&n.mobile&&(r.mobile=n.mobile,t.setMobile(n.mobile)),e(r),r})).catch((function(n){return e(r),r}))})).catch((function(e){if(n.isPermissionDeny(e))return n.reGetPermission().then((function(){return r()}));throw e}))}().catch((function(e){var n="登录失败，请稍后重试";e.errMsg&&(n=e.errMsg),"otherError"===e.errType&&(n=e.message),s.toast?s.toast(n):wx.showModal({content:n,showCancel:!1,confirmText:"知道了"}),r(e)}))},login:function(){var e=this;return new Promise((function(n,r){e.checkLogin({success:n,fail:r})}))},getPhoneNumber:function(e,n,r){var t=getApp().__showApp,o=e.detail,i=o.encryptedData,u=o.iv;if("function"==typeof n&&(r=n,n=""),n=n||t.getCode(),!e.detail.errMsg||e.detail.errMsg.indexOf("getPhoneNumber:ok")<0)return r&&r.call();t.request().get("/wechat/wxapp/phone").query({appid:t.appId,code:n,encryptedData:i,iv:u}).end().then((function(e){r&&r.call(null,e.body.phoneNumber)})).catch((function(e){r&&r.call()}))}}; 
 			}); 
		define("packages/show/tpl/toast.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";module.exports=function(t,s){var e=this;return"string"!=typeof t?console.error("不允许toast非字符串",t):(this.setData({toast:t}),clearTimeout(this._toastTimer),this._toastTimer=setTimeout((function(){e.setData({toast:""})}),s||2500),this)}; 
 			}); 
		define("packages/show/vendors/finger.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";function t(t){return Math.sqrt(t.x*t.x+t.y*t.y)}function i(i,s){var h=function(i,s){var h=t(i)*t(s);if(0===h)return 0;var n=function(t,i){return t.x*i.x+t.y*i.y}(i,s)/h;return n>1&&(n=1),Math.acos(n)}(i,s);return function(t,i){return t.x*i.y-i.x*t.y}(i,s)>0&&(h*=-1),180*h/Math.PI}var s=function(t){this.preV={x:null,y:null},this.pinchStartLen=null,this.scale=1,this.isDoubleTap=!1,this.rotate=t.rotate||function(){},this.touchStart=t.touchStart||function(){},this.multipointStart=t.multipointStart||function(){},this.multipointEnd=t.multipointEnd||function(){},this.pinch=t.pinch||function(){},this.swipe=t.swipe||function(){},this.tap=t.tap||function(){},this.doubleTap=t.doubleTap||function(){},this.longTap=t.longTap||function(){},this.singleTap=t.singleTap||function(){},this.pressMove=t.pressMove||function(){},this.touchMove=t.touchMove||function(){},this.touchEnd=t.touchEnd||function(){},this.touchCancel=t.touchCancel||function(){},this.delta=null,this.last=null,this.now=null,this.tapTimeout=null,this.touchTimeout=null,this.longTapTimeout=null,this.swipeTimeout=null,this.x1=this.x2=this.y1=this.y2=null,this.preTapPosition={x:null,y:null}};s.prototype={start:function(i){if(i.touches){this.now=Date.now(),this.x1=i.touches[0].pageX,this.y1=i.touches[0].pageY,this.delta=this.now-(this.last||this.now),this.touchStart(i),null!==this.preTapPosition.x&&(this.isDoubleTap=this.delta>0&&this.delta<=250&&Math.abs(this.preTapPosition.x-this.x1)<30&&Math.abs(this.preTapPosition.y-this.y1)<30),this.preTapPosition.x=this.x1,this.preTapPosition.y=this.y1,this.last=this.now;var s=this.preV;if(i.touches.length>1){this._cancelLongTap();var h={x:i.touches[1].pageX-this.x1,y:i.touches[1].pageY-this.y1};s.x=h.x,s.y=h.y,this.pinchStartLen=t(s),this.multipointStart(i)}this.longTapTimeout=setTimeout(function(){this.longTap(i)}.bind(this),750)}},move:function(s){if(s.touches){var h=this.preV,n=s.touches.length,e=s.touches[0].pageX,o=s.touches[0].pageY;if(this.isDoubleTap=!1,n>1){var u={x:s.touches[1].pageX-e,y:s.touches[1].pageY-o};null!==h.x&&(this.pinchStartLen>0&&(s.scale=t(u)/this.pinchStartLen,this.pinch(s)),s.angle=i(u,h),this.rotate(s)),h.x=u.x,h.y=u.y}else null!==this.x2?(s.deltaX=e-this.x2,s.deltaY=o-this.y2):(s.deltaX=0,s.deltaY=0),this.pressMove(s);this.touchMove(s),this._cancelLongTap(),this.x2=e,this.y2=o,s.touches.length>1&&this._cancelLongTap()}},end:function(t){this._cancelLongTap();var i=this;t.touches.length<2&&this.multipointEnd(t),this.touchEnd(t),this.x2&&Math.abs(this.x1-this.x2)>30||this.y2&&Math.abs(this.preV.y-this.y2)>30?(t.direction=this._swipeDirection(this.x1,this.x2,this.y1,this.y2),this.swipeTimeout=setTimeout((function(){i.swipe(t)}),0)):this.tapTimeout=setTimeout((function(){i.tap(t),i.isDoubleTap?(i.doubleTap(t),clearTimeout(i.touchTimeout),i.isDoubleTap=!1):i.touchTimeout=setTimeout((function(){i.singleTap(t)}),250)}),0),this.preV.x=0,this.preV.y=0,this.scale=1,this.pinchStartLen=null,this.x1=this.x2=this.y1=this.y2=null},cancel:function(t){clearTimeout(this.touchTimeout),clearTimeout(this.tapTimeout),clearTimeout(this.longTapTimeout),clearTimeout(this.swipeTimeout),this.preV.x=0,this.preV.y=0,this.scale=1,this.pinchStartLen=null,this.x1=this.x2=this.y1=this.y2=null,this.touchCancel(t)},_cancelLongTap:function(){clearTimeout(this.longTapTimeout)},_swipeDirection:function(t,i,s,h){return Math.abs(t-i)>=Math.abs(s-h)?t-i>0?"Left":"Right":s-h>0?"Up":"Down"}},module.exports=s; 
 			}); 
		__wxRoute = 'packages/show/pages/index/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/show/pages/index/index.js';	define("packages/show/pages/index/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=a(require("../../scripts/show/user")),e=a(require("../../scripts/show/activity"));function a(t){return t&&t.__esModule?t:{default:t}}require("../../scripts/page");var n=getApp().__showApp,o={0:{categoryId:0,categoryName:"全部"},1:{categoryId:1,categoryName:"演唱会",icon:"https://p0.meituan.net/moviesh/d077942a36df5eb122fda256730257221188.png"},2:{categoryId:2,categoryName:"体育赛事",icon:"https://p0.meituan.net/moviesh/b76018ef877d90a5138bf57d941cd2421620.png"},3:{categoryId:3,categoryName:"戏曲艺术",icon:"https://p0.meituan.net/moviesh/3727ba98ae64fe4daf8617054ea3f5c61628.png"},4:{categoryId:4,categoryName:"话剧歌剧",icon:"https://p0.meituan.net/moviesh/7114b1529182c0a123d8c58b00a7bad61410.png"},5:{categoryId:5,categoryName:"舞蹈芭蕾",icon:"https://p1.meituan.net/moviesh/38dbbe07f64eca5244f4f5c8207938511228.png"},6:{categoryId:6,categoryName:"音乐会",icon:"https://p1.meituan.net/moviesh/cc10a9b65e4635ff0bacd656e592891e1220.png"},7:{categoryId:7,categoryName:"亲子演出",icon:"https://p1.meituan.net/moviesh/5663680e1ba859f0edf9ab1c18925ddb1434.png"},8:{categoryId:8,categoryName:"更多精彩",icon:"https://p0.meituan.net/moviesh/cef66f030cff78b39981c6d5f61290661149.png"},9:{categoryId:9,categoryName:"休闲展览",icon:"https://p1.meituan.net/moviesh/94fdb69cda72112e0b26e2bc06dbf0bb1329.png"},"-2":{categoryId:-2,categoryName:"相声",search:!0,icon:"https://p1.meituan.net/moviesh/342ae341691d8cab4ae5ce7ccb3ea06a1551.png"},"-1":{categoryId:-1,categoryName:"开心麻花",search:!0,icon:"https://p0.meituan.net/moviesh/810d5973f130d066f41d6766722b94d42605.png"}},s=[1,4,9,7,3,6,5,2,-1,8],i=[1,4,9,7,3,6,5,-1,-2,8];n.MoviePage({jumpToActivity:e.default,data:{canIUseWebView:wx.canIUse("web-view"),swiperOptions:{indicatorDots:!0,autoplay:!0,circular:!0,interval:5e3,duration:500},sortTypes:[{sortType:4,name:"当前热门",subs:[]},{sortType:1,name:"最新上架",subs:[]},{sortType:5,name:"折扣演出",subs:[]},{sortType:-1,name:"全部时间",subs:[{subId:0,name:"全部时间"},{subId:1,name:"今天"},{subId:2,name:"明天"},{subId:3,name:"本周末"},{subId:4,name:"一周内"},{subId:5,name:"一个月内"}]}],subSorts:[],sortType:4,subId:0,showSortPanel:!1,paging:{pageNo:0,pageSize:10,hasMore:!0}},onLoad:function(){this.user=(0,t.default)(n.$user)||{}},onShow:function(){var t=this;n.location().then((function(e){t.setAndGetDatas()}))},getCategories:function(){var t="dp"===n.appName?s:i,e=[];t.forEach((function(t){var a=o[t];a.search&&(a.url="/pages/search/index?key="+encodeURIComponent(a.categoryName)),e.push(a)})),this.setData({categories:e})},setCategories:function(){},getHotTheatres:function(){var t=this;n.request().config("loading",1).get("/hotShop/hotShopList").query({pageNo:1,pageSize:2,performanceNumber:2,sellChannel:7,token:this.user.token,cityId:this.data.city?this.data.city.id:0}).end().then((function(t){return t.body.data})).then((function(e){var a=e&&e[0]&&e[0].firstPagePerformance,n=e&&e[1]&&e[1].firstPagePerformance,o=!!(a&&n&&a.length>=2&&n.length>=2);t.setData({hasHot:o,theatres:e})}))},getRecommendList:function(t,e){var a=this;n.request().config("loading",1).get("/performances/0;st="+t+";p=1;s=10;tft=0").query({pageNo:1,pageSize:2,performanceNumber:2,sellChannel:7,token:this.user.token,cityId:this.data.city?this.data.city.id:0}).end().then((function(t){return t.body.data})).then((function(t){var e=t&&t[0]&&t[0].firstPagePerformance,a=t&&t[1]&&t[1].firstPagePerformance;return{hasHot:e&&e.length>=2&&a&&a.length>=2,theatres:t}})).then((function(t){var e=t.hasHot,n=t.theatres;a.setData({hasHot:e,theatres:n})}))},getOperationData:function(){var t=this;n.request().config("loading",1).get("/advertisements/batchFetch?positionList=SI-1,my_homepage_zhongtong,my_homepage_rb1,my_homepage_rb2").query({sellChannel:7,cityId:this.data.city?this.data.city.id:0}).end().then((function(t){return t.body.data})).then((function(e){var a=e.my_homepage_zhongtong,n=e.my_homepage_rb1,o=e.my_homepage_rb2;if("dp"===t.data.appName){var s=/https?:\/\/h5\.(dianping|51ping)\.com\/app/;e["SI-1"]=(e["SI-1"]||[]).filter((function(t){return s.test(t.link)})),a=(a||[]).filter((function(t){return s.test(t.link)})),n=(n||[]).filter((function(t){return s.test(t.link)})),o=(o||[]).filter((function(t){return s.test(t.link)}))}return t.setData({banners:e["SI-1"],my_homepage_zhongtong:a,my_homepage_rb1:n.slice(0,2),my_homepage_rb2:o.slice(0,3)}),e}))},setAndGetDatas:function(){var t=this.data.city,e=n.$location,a=e.city,o=(e.address,e.latitude),s=e.longitude,i=e.locationCity,r=a||i||{};r.lat=o,r.lng=s,t&&t.id==r.id||(this.setData({city:r}),this.getCategories(),this.getOperationData(),this.getHotTheatres(),this.onPullDownRefresh())},onPullDownRefresh:function(){this.getFirstPage()},onReachBottom:function(){this.data.paging.hasMore&&this.getNextPage()},getNextPage:function(){this.data.paging.pageNo++,this._getShows()},toDpPageMovie:function(){wx.redirectTo({url:"/packages/movie/pages/home/index"})},getFirstPage:function(){this.data.paging.pageNo=1,this._getShows(!0)},_getShows:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]&&arguments[0],a=this.data,o=a.paging,s=o.pageNo,i=o.pageSize,r=a.sortType,c=a.subId,g=a.city,h=g.id,d=g.lat,p=g.lng,u=a.listLoading;if(!u)return this.setData({listLoading:!0}),n.request().config("loading",e?1:0).get("/performances/0;st="+r+";tft="+c+";p="+s+";s="+i).query({cityId:h||0,lat:d||0,lng:p||0,sellChannel:7,token:this.user.token}).end().then((function(a){var n=a.body,o=n.code,s=n.data,i=void 0===s?[]:s,r=n.paging;r.pageNo,r.hasMore;if(t.setData({listLoading:!1}),200===o){var c=e?i:t.data.performances.concat(i);t.setData({performances:c,showSortPanel:!1,paging:a.body.paging})}}))},onShareAppMessage:function(){return{title:"猫眼演出赛事",desc:"演出赛事一网打尽，精彩生活现在开始~",path:"/packages/show/pages/index/index"}},filterRecommendList:function(t){var e=t.currentTarget,a=this.data,n=(a.sortTypes,a.showSortPanel),o=e.dataset.sortItem,s=o.sortType,i=o.subs;-1===s?this.setData({subSorts:i,showSortPanel:!n}):(this.setData({subSorts:i,sortType:s,showSortPanel:!1}),this.getFirstPage())},sortRecommendList:function(t){var e=t.currentTarget,a=this.data,n=(a.subSorts,a.sortTypes),o=e.dataset.subItem,s=o.subId,i=o.name,r=n.map((function(t){return-1===t.sortType&&(t.name=i),t}));this.setData({subId:s,sortTypes:r}),this.getFirstPage()},showSortPanel:function(){this.setData({showSortPanel:!0})},hideSortPanel:function(){this.setData({showSortPanel:!1})},toggleSortPanel:function(){this.setData({showSortPanel:!this.data.showSortPanel})}}); 
 			}); 	require("packages/show/pages/index/index.js");
 		__wxRoute = 'packages/show/pages/list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/show/pages/list/index.js';	define("packages/show/pages/list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=a(require("../../scripts/show/user")),e=a(require("../../scripts/show/activity"));function a(t){return t&&t.__esModule?t:{default:t}}require("../../scripts/page");var n=getApp().__showApp,o={1:"ychbanner",2:"tyssbanner",3:"xqysbanner",4:"hjgjbanner",5:"blwdbanner",6:"yyhbanner",7:"qzycbanner",8:"gdjcbanner",9:"xxzlbanner"};n.MoviePage({jumpToActivity:e.default,data:{sort:0,sortMap:{0:"智能排序",3:"距离最近",4:"销量最高"},swiperOptions:{indicatorDots:!0,autoplay:!0,circular:!0,interval:5e3,duration:500},showSortPanel:!1,scrollTop:0,fetchKey:"performances",emptyList:!1},onLoad:function(e){var a=this;this.setData({sort:0,performances:[],fetchIndex:0,fetchMore:!0}),this.city=n.$location.city||n.$location.locationCity,this.user=(0,t.default)(n.$user)||{},n.request().config("loading",1).get("/performance/navigation").query({cityId:this.city&&this.city.id||0,sellChannel:7,token:this.user.token}).end().then((function(t){return t.body.data})).then((function(t){(t||[]).forEach((function(e){t.filter((function(t){return t.categoryId===e.categoryId})).length||t.push(e)}));var n=t.filter((function(t){return t.categoryId==e.categoryId}))[0];t.filter((function(t){return 8===t.categoryId}))[0].categoryName="更多精彩",a.setData({categories:t,category:n}),a.onLoadMore(),a.loadBanner(n.categoryId)}))},onShow:function(){this.setData({menu:""})},loadBanner:function(t){var e=this;o[t]&&n.request().get("/advertisements/"+o[t]).query({cityId:this.city&&this.city.id||0,sellChannel:7,token:this.user.token}).end().then((function(t){return t.body.data})).then((function(t){if("dp"===e.data.appName){var a=/https?:\/\/h5\.(dianping|51ping)\.com\/app/;t=(t||[]).filter((function(t){return a.test(t.link)}))}e.setData({banners:t})}))},onLoadMore:function(){var t=this;if((void 0===this.data.fetchMore||this.data.fetchMore)&&!this.data.listLoading){this.setData({listLoading:!0});var e=this.data.fetchIndex+1,a=this.data,o=a.sort,r=a.category;return n.request().config("loading",1===e?1:0).get("/performances/"+r.categoryId+";p="+e+";s=20;st="+o).query({cityId:this.city&&this.city.id||0,lat:this.city&&this.city.lat||0,lng:this.city&&this.city.lng||0,sellChannel:7,token:this.user.token}).end().then((function(e){return t.setData({listLoading:!1}),{list:e.body.data,hasMore:!!e.body.paging&&e.body.paging.hasMore}})).then((function(a){var n=a.list,o=a.hasMore;if(n&&n.length){var r={};t.data.fetchIndex++;var i=t.data.fetchKey;t.data[i]=t.data[i],n=t.data[i].concat(n),r.fetchIndex=e,r[i]=n,r.fetchMore=o,r.emptyList=!1,t.setData(r)}else 1===e&&t.setData({emptyList:!0})}))}},onReachBottom:function(){this.onLoadMore()},onTapMenu:function(t){var e=t.target.dataset.kind;e&&this.data.menu!=e||(e=""),this.setData({menu:e})},onTapSort:function(t){this.setData({showSortPanel:!this.data.showSortPanel})},onTapSortItem:function(t){var e=t.target.dataset.sort;this.setData({sort:e,menu:"",showSortPanel:!1,scrollTop:0,performances:[],fetchIndex:0,fetchMore:!0}),this.onLoadMore()},onTapCategory:function(t){var e=t.target.dataset.category;this.setData({category:e,menu:"",scrollTop:0,performances:[],fetchIndex:0,fetchMore:!0}),this.onLoadMore(),this.loadBanner(e.categoryId)},onShareAppMessage:function(){return{title:"【猫眼演出】为你多渠道网罗各种精彩演出",desc:"不再错过你爱豆的任何一场演出，快来点击吧！",path:"/packages/show/pages/list/index?categoryId="+this.data.category.categoryId}}}); 
 			}); 	require("packages/show/pages/list/index.js");
 		__wxRoute = 'packages/show/pages/detail/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/show/pages/detail/index.js';	define("packages/show/pages/detail/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e,a,t=require("../../scripts/show/user"),n=(a=t)&&a.__esModule?a:{default:a};function o(e,a,t){return a in e?Object.defineProperty(e,a,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[a]=t,e}require("../../scripts/page");var s=getApp().__showApp;s.MoviePage((o(e={data:{performance:null,phoneToRegist:"",allowSubmit:!1,presellClass:"",normalBtnTxt:"立即购票",classType:0,classMap:{1:"only-clock",2:"only-countdown",3:"all",4:"usual"},saleTime:null,leftTimeObj:null,mistiming:0,showClockAlert:!1,showMask:!1,showToast:!1,toastMsg:"",show:!1,richText:wx.canIUse("rich-text")},onLoad:function(e){var a=this;if(e.q)try{var t=decodeURIComponent(e.q),o=this.getUrlParams(t)||{},i=o.id,r=o.fromTag,l=o.utm_source,m=o._fromTag;if(!i)return this.errorModal();if(e.id=i,r=r||m||l)return s.goto({url:"/pages/detail/index?id="+e.id+"&utm_source="+r,type:"redirect"})}catch(e){this.errorModal()}s.request().config("loading",1).get("/performance/"+e.id+";detail=2;poi=false").query({sellChannel:7,token:(0,n.default)(s.$user).token}).end().then((function(e){return a.setData({mistiming:new Date-(e.header.ServerTime||e.header.servertime)}),e})).then((function(e){return e.body.data})).then((function(t){try{t.detail=JSON.parse(t.detail)}catch(e){t.detail=[]}if(t.detail.forEach((function(e){var a=e.content;2==e.type&&!/@/.test(a)&&/\.meituan\.(com|net)/.test(a)&&(e.content=a+"@720w")})),a.setData({performance:t,showBuyBtn:"order"!=e.f,id:e.id,show:!0}),a.data.performance.saleRemindVO&&a.data.performance.saleRemindVO.phoneNumber&&a.setData({phoneToRegist:a.data.performance.saleRemindVO.phoneNumber}),1==a.data.performance.performanceLabelVO.saleLabel&&a.data.performance.saleRemindVO.onSaleTime){var n=new Date(a.data.performance.saleRemindVO.onSaleTime),o=n.getMonth()+1,s=n.getDate(),i=n.getHours(),r=n.getMinutes();a.setData({"saleTime.month":o>9?o:"0"+o,"saleTime.day":s>9?s:"0"+s,"saleTime.hour":i>9?i:"0"+i,"saleTime.minute":r>9?r:"0"+r})}1==a.data.performance.performanceLabelVO.saleLabel&&a.data.performance.saleRemindVO&&a.getLeftTime()})).catch((function(e){a.errorModal()}))},changeToSale:function(e){(new Date).getTime(),e.data.mistiming;var a=e.data.performance.saleRemindVO,t=[3,2][a.onSaleStatus-1],n=["立即购票","立即预订"][a.onSaleStatus-1];e.setData({"performance.performanceLabelVO.saleLabel":t,normalBtnTxt:n})},checkSaleTime:function(e){var a=(new Date).getTime()+e.data.mistiming,t=e.data.performance.saleRemindVO,n=0;t.onSaleTime&&t.countdownTime?a>=t.countdownTime&&a<=t.onSaleTime?(e.setData({commonText:e.data.saleTime.month+":"+e.data.saleTime.day+e.data.saleTime.hour+":"+e.data.saleTime.minute+"开售"}),n=t.needRemind?3:2,e.setLeftTime(e.data.performance.saleRemindVO.onSaleTime-(new Date).getTime()+e.data.mistiming,e)):a<t.countdownTime?(n=t.needRemind?1:4,e.setData({commonText:e.data.saleTime.month+":"+e.data.saleTime.day+e.data.saleTime.hour+":"+e.data.saleTime.minute+"开售"})):a>=t.onSaleTime&&this.changeToSale(e):t.countdownTime||(n=t.needRemind?1:4,t.onSaleTime?(e.setData({commonText:e.data.saleTime.month+":"+e.data.saleTime.day+e.data.saleTime.hour+":"+e.data.saleTime.minute+"准时开售"}),a>=t.onSaleTime&&this.changeToSale(e)):e.setData({commonText:"即将开售"})),e.setData({presellClass:e.data.classMap[n]?e.data.classMap[n]:""})},getLeftTime:function(){var e=this;this.checkSaleTime(e);var a=setInterval((function(){1!==e.data.performance.performanceLabelVO.saleLabel?clearInterval(a):e.checkSaleTime(e)}),1e3)},setLeftTime:function(e,a){var t=e/1e3/60/60,n=parseInt(e/1e3/60/60/24,10),o=parseInt(e/1e3/60/60%24,10),s=parseInt(e/1e3/60%60,10),i=parseInt(e/1e3%60,10);a.setData({"leftTimeObj.minutes":s>9?s:"0"+s,"leftTimeObj.seconds":i>9?i:"0"+i}),t>48?a.setData({"leftTimeObj.days":n>9?n:"0"+n,"leftTimeObj.hours":o>9?o:"0"+o}):a.setData({"leftTimeObj.days":0,"leftTimeObj.hours":t>=24?o+24:o>9?o:"0"+o})},toClockAlert:function(){this.setData({showClockAlert:!0,showMask:!0}),this.data.performance.saleRemindVO&&this.data.performance.saleRemindVO.phoneNumber&&this.setData({allowSubmit:!0,phoneToRegist:this.data.performance.saleRemindVO.phoneNumber})},closeRemind:function(){this.setData({showClockAlert:!1,showMask:!1,phoneToRegist:""})},toastOnsale:function(){this.toast("还未开售，请耐心等待哦")},phoneInput:function(e){var a=e.detail,t=a.value;a.cursor;t?this.setData({phoneToRegist:t,allowSubmit:!0}):this.setData({phoneToRegist:"",allowSubmit:!1})},registerPhone:function(){var e=this;this.data.allowSubmit&&(/^1\d{10}$/.test(parseInt(this.data.phoneToRegist))?s.request().post("/messagepush/save").query({token:(0,n.default)(s.$user).token,sellChannel:7}).header("content-type","application/json").send(JSON.stringify({performanceId:this.data.performance.performanceId,phoneNumber:this.data.phoneToRegist})).end().then((function(e){return e.body})).then((function(a){a.data;var t=a.code;a.msg;200===t?(e.setData({showClockAlert:!1,showMask:!1,phoneToRegist:"","performance.saleRemindVO.register":!0}),e.toast("开售提醒设置成功")):e.toast(a.msg||"开售提醒设置失败")})).catch((function(e){})):this.toast("请填写正确的手机号码"))},toast:function(e){var a=this;this.setData({showToast:!0,toastMsg:e||"成功"}),setTimeout((function(){a.setData({showToast:!1})}),3e3)}},"closeRemind",(function(){this.setData({showClockAlert:!1,showMask:!1})})),o(e,"getUrlParams",(function(e){for(var a={},t=new RegExp("([\\?|&])(.+?)=([^&?]*)","ig"),n=t.exec(e);n;)a[n[2]]=n[3],n=t.exec(e);return a})),o(e,"errorModal",(function(){var e=getApp().__showApp.pages();wx.showModal({content:"项目不存在或已下架",showCancel:!1,confirmText:e.length>1?"返回":"更多精彩",success:function(a){a.confirm&&(e.length?s.goto({type:"redirect",url:"/pages/index/index"}):s.goto(-1))}})})),o(e,"onShow",(function(){getApp().__showApp.selectedCoupon&&(getApp().__showApp.selectedCoupon=null)})),o(e,"bindImgLoaded",(function(e){var a=e.detail,t=a.width,n=a.height,o=e.target.dataset.index,s=this.data.performance.detail;s[+o].w=t,s[+o].h=n,this.setData({"performance.detail":s})})),o(e,"onTapPhoto",(function(e){if(this.data.performance&&this.data.performance.seatUrl.length>0){var a=[this.data.performance.seatUrl];wx.previewImage({current:this.data.performance.seatUrl,urls:a})}})),o(e,"onTapAddress",(function(e){this.data.performance&&this.data.performance.lat>0&&this.data.performance.lng>0&&wx.openLocation({latitude:this.data.performance.lat,longitude:this.data.performance.lng,name:this.data.performance.shopName,address:this.data.performance.address})})),o(e,"onShareAppMessage",(function(){return{title:this.data.performance.name,desc:"推荐你一个超精彩演出，一起去看吧~",path:"/packages/show/pages/detail/index?id="+this.data.id}})),e)); 
 			}); 	require("packages/show/pages/detail/index.js");
 		__wxRoute = 'packages/show/pages/search/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/show/pages/search/index.js';	define("packages/show/pages/search/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t,a=require("../../scripts/show/user");(t=a)&&t.__esModule;require("../../scripts/page");var e=getApp().__showApp;e.MoviePage({config:{enablePullDownRefresh:!1,navigationBarTitleText:"搜索"},onLoad:function(t){var a=t.key;a&&(a=decodeURIComponent(a));var s=e.get("search_his_keys")||[];this.setData({key:a||"",result:[],page:1,padding:!1,hasMore:!0,hasRequested:!1,size:20,histories:s,focus:!a}),a&&this.onLoadListWrap()},onTapCancel:function(t){getApp().__showApp.goto(-1)},onInputFocus:function(t){this.setData({showHistory:!0})},onInput:function(t){var a=t.detail.value;((a=a.trim()).length>=1&&""===this.data.key||""===a)&&this.setData({key:a})},onTapOther:function(t){this.setData({showHistory:!1})},onInputConfirm:function(t){var a=t.detail.value;a=a.trim();var s=this.data.histories;if(""!==a){this.data.key=a,this.data.page=1;var i=s.indexOf(a);-1!==i&&s.splice(i,1),s.unshift(a),s=s.splice(0,6),this.setData({histories:s}),e.set("search_his_keys",s),this.onLoadListWrap()}else this.onTapOther()},onHisItemDel:function(t){var a=t.currentTarget.dataset.key,s=this.data.histories.indexOf(a);-1!==s&&(this.data.histories.splice(s,1),this.setData({histories:this.data.histories}),e.set("search_his_keys",this.data.histories))},onClearInput:function(t){this.setData({key:""})},onTapHisItem:function(t){var a=t.currentTarget.dataset.key;this.data.key=a,this.data.page=1,this.onLoadListWrap()},onLoadListWrap:function(t){var a=this;e.location().then((function(t){a.onLoadList()}))},onLoadList:function(t){var a=this;this.setData({padding:!0,showHistory:!1,key:this.data.key});var s=this.data,i=s.page,r=s.size,n=this.data.key;1==i&&(this.data.hasMore=!0),this.data.hasMore&&e.request().config("loading",1===i).get("/performances/0;st=0;p="+i+";s="+r+";k="+n).query({sellChannel:7,cityId:this.data.city?this.data.city.id:0,lat:this.data.lat?this.data.lat:0,lng:this.data.long?this.data.long:0}).end().then((function(t){return a.setData({padding:!1,focus:!1}),t.body})).then((function(t){var e=t.code,s=t.data,r=t.paging;if(200===e||1!==i){var n;if(1===i)a.data.result=s;else(n=a.data.result).push.apply(n,function(t){if(Array.isArray(t)){for(var a=0,e=Array(t.length);a<t.length;a++)e[a]=t[a];return e}return Array.from(t)}(s));a.data.hasMore=r&&r.hasMore,++a.data.page;var o=a.data.result||[];a.setData({result:o,hasRequested:!0,hasMore:a.data.hasMore})}else a.setData({result:[],hasRequested:!0})})).catch((function(t){a.setData({result:[],hasRequested:!0})}))}}); 
 			}); 	require("packages/show/pages/search/index.js");
 		__wxRoute = 'packages/show/pages/ticket/ticket';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/show/pages/ticket/ticket.js';	define("packages/show/pages/ticket/ticket.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t,e=require("../../scripts/show/user"),s=(t=e)&&t.__esModule?t:{default:t};require("../../scripts/page");var a=getApp().__showApp,n=require("../../scripts/store");a.MoviePage({data:{shows:[],remainshows:[],lastshows:[],totalshows:[],tickets:[],show:null,salesplans:[],salesplan:null,salesplansLoading:!1,ticket:null,sId:0,pId:0,tId:0,needMore:!1,isOpened:!1,lines:[],linesCount:0,showDefLines:3,remainStartLength:0,lastshowsLength:0,selectShowIndex:0,selectedShowLine:0,num:1,maxBuyLimit:6,alertSelect:"",select:""},onLoad:function(t){var e=this;console.log("ticket",t),this.user=(0,s.default)(a.$user)||{},this.options=t,wx.showToast({icon:"loading",title:"加载中..."}),Promise.all([this.getShows(),this.getDetail(),this.getAllSaleplans()]).then((function(){e.getTickets(),wx.hideToast()}))},getShows:function(){var t=this;return a.request().get("/performance/"+this.options.pId+"/shows").query({token:this.user.token,sellChannel:7}).end().then((function(t){return t.body})).then((function(e){var s=e.data;200===e.code&&t.handleShows(s)}))},handleShows:function(t){var e=JSON.parse(JSON.stringify(t)),s=e.filter((function(t){return 1==t.showType&&t.showNote})).length?2:3,a=e.filter((function(t){return 1===t.showType})),n=Math.ceil(a.length/s)+(e.length-a.length),i=new Array(n);e.forEach((function(t){if(1===t.showType){var e=i.findIndex((function(t){return!t||t[0]&&1==t[0].showType&&t.length<s}));i[e]?i[e].push(t):i[e]=[t]}else{var a=i.findIndex((function(t){return!t}));i[a]=[t]}}));var l=t.filter((function(t){return t.hasInventory}))[0]||{},o=i.findIndex((function(t){return t.find((function(t){return l.showId===t.showId}))}));this.setData({linesArray:JSON.parse(JSON.stringify(i)),lines:i.splice(0,this.data.showDefLines),shows:t,show:l,needMore:n>this.data.showDefLines,sId:l.showId,selectedShowLine:o})},getDetail:function(){var t=this;return a.request().get("/performance/"+this.options.pId).query({token:this.user.token,sellChannel:7}).end().then((function(e){t.setData({performance:e.body.data}),wx.setNavigationBarTitle({title:e.body.data.name})}))},getTickets:function(){var t=this;return a.request().get("/performance/"+this.options.pId+"/tickets").query({token:this.user.token,sellChannel:7}).end().then((function(t){return t.body})).then((function(e){var s=e.data,a=0,n=null,i=(t.data.show||{}).ticketClassIds;i&&i.length&&(a=((n=s.find((function(t){return-1!==i.indexOf(t.ticketClassId)})))||{}).ticketClassId,s.forEach((function(t,e){var s=t.ticketClassId,a=t.set,n=t.setNum,l=t.ticketPrice;t.hasInventory=-1!==i.indexOf(s),t.name=a?"套票(¥"+l+" * "+n+")":"¥"+l}))),t.originalTicketsData=JSON.parse(JSON.stringify(s)),t.setData({tickets:s,ticket:n,tId:a}),t.data.sId&&t.data.tId&&t.getSaleplans()}))},getSaleplans:function(){var t=this;this.data.sId&&this.data.tId&&(this.setData({salesplansLoading:!0}),a.request().get("/performance/show/"+this.data.sId+"/ticket/"+this.data.tId+"/salesplans").query({token:this.user.token,sellChannel:7}).end().then((function(t){return t.body})).then((function(e){var s=e.data,a=e.code;if(t.setData({salesplansLoading:!1}),200!==a)return t.toast("售卖渠道加载失败， 请稍候重新再试~"),void t.setDefSellPlan();var n,i=void 0,l=t.data.num<1||isNaN(t.data.num)?1:+t.data.num;n=(i=s.find((function(t){return t.hasInventory})))?i.salesPlanId:0,i.maxBuyLimit<0&&(i.maxBuyLimit=999),l=l>i.maxBuyLimit?i.maxBuyLimit:l,s.forEach((function(t){var e=t.hasInventory,s=t.sellPriceList,a=t.set,n=t.setNum,i=t.ticketPrice;e&&t.sellPriceList&&(t.countPrice=s[l-1],t.discount=t.countPrice/(i*l*(a?n:1))*10+"",t.discount=t.discount.slice(0,3).replace(".0",""))})),t.setData({salesplans:s,spId:n,salesplan:i,num:l,maxBuyLimit:t.min(i),totalCount:i.sellPriceList[l-1]})})).catch((function(e){t.setData({salesplansLoading:!1,salesplan:null,totalCount:0,spId:0}),t.setDefSellPlan()})))},getAllSaleplans:function(){var t=this;return a.request().get("/hasStockTpList?performanceId="+this.options.pId).query({token:this.user.token,sellChannel:7}).end().then((function(t){return t.body})).then((function(e){var s=e.data;200===e.code&&(s.forEach((function(t){t.def=!0})),t.data.defSalesplans=s,t.setDefSellPlan())}))},setDefSellPlan:function(){this.setData({salesplans:this.data.defSalesplans,salesplan:null,totalCount:0,maxBuyLimit:6,selectShowIndex:0})},min:function(t){return t.maxBuyLimit&&t.maxBuyLimit>6||-1===t.maxBuyLimit?6:t.maxBuyLimit},addnum:function(t){var e=t.currentTarget.dataset.plus,s=this.data,a=s.salesplan,n=s.maxBuyLimit,i=this.data.num+ +e;i>n&&(i=n),i<1&&(i=1);var l=this.data.salesplans;this.data.salesplan&&l.forEach((function(t){t.sellPriceList&&t.sellPriceList.length&&(t.countPrice=t.sellPriceList[+i-1],t.discount=(t.countPrice/(t.ticketPrice*i*(t.set?t.setNum:1))*10+"").slice(0,3).replace(".0",""))})),this.setData({num:i,salesplans:l,totalCount:a?a.sellPriceList[i-1]:0})},toggleSelect:function(t){var e=t.currentTarget.dataset.select;this.setData({select:this.data.select?"":e})},showMore:function(t){var e=JSON.parse(JSON.stringify(this.data.linesArray)),s=this.data.selectedShowLine+1;if(this.data.isOpened){var a=s<this.data.showDefLines?e.slice(0,this.data.showDefLines):e.slice(s-this.data.showDefLines,s);this.setData({isOpened:!1,lines:a})}else this.setData({isOpened:!0,shows:this.data.totalshows,lines:e})},toggleAlertSelect:function(t){"select"===this.data.alertSelect?this.setData({alertSelect:""}):this.setData({alertSelect:"select"})},selectSalesplan:function(t){var e=t.currentTarget.dataset,s=e.index;if(e.hasInventory){var a=this.data.salesplans[s];this.setData({spId:a.salesPlanId,salesplan:a,maxBuyLimit:this.min(a,6),totalCount:a.sellPriceList[this.data.num-1]})}},selectShow:function(t){var e=t.currentTarget.dataset,s=(e.index,e.hasInventory),a=e.show,n=e.line;if(s){var i=this.data,l=i.ticket,o=(i.tId,i.tickets),r=a.ticketClassIds;o&&o.length&&o.forEach((function(t){t.hasInventory=-1!==r.indexOf(t.ticketClassId)})),l&&-1===r.indexOf(l.ticketClassId)&&(l=r.length>1?null:o.filter((function(t){return t.hasInventory}))[0]),this.setData({sId:a.showId,show:a,select:"",totalCount:0,selectedShowLine:n,ticket:l,tickets:o,tId:l?l.ticketClassId:0}),this.data.sId&&this.data.tId?this.getSaleplans():this.setDefSellPlan()}},selectTicket:function(t){var e=t.currentTarget.dataset,s=e.index,a=e.hasInventory,n=this.data.tickets[s];if(a&&n.ticketClassId!==this.data.tId){this.data;this.setData({tId:(n||{}).ticketClassId,ticket:n,select:""}),this.data.sId&&this.data.tId&&this.getSaleplans()}},changeNum:function(t){var e=+t.detail.value,s=this.data,a=s.salesplan,n=s.maxBuyLimit;e>n&&(e=n),(e<1||isNaN(e))&&(e=1),this.setData({num:e,totalCount:a.sellPriceList[e-1]})},tel:function(t){var e=t.currentTarget.dataset.phone;wx.showModal({title:"联系客服",content:"要拨打电话给客服"+e+"吗？",success:function(t){t.confirm&&wx.makePhoneCall({phoneNumber:e})}})},confirm:function(){var t=this;return this.data.sId?this.data.tId?this.data.spId?(wx.showToast({icon:"loading",title:"加载中...",mask:!0}),void a.login().then((function(e){var s=a.$user;s=Object.assign({},{token:s.token,openId:s.openId},(s.wxUserInfo||{}).userInfo),t.data.salesplan.totalAmount=+t.data.totalCount.toFixed(2),n.set("_ticket_info_temp",{show:t.data.show,ticket:t.data.ticket,salesplan:t.data.salesplan,maxBuyLimit:t.min(t.data.salesplan),num:t.data.num,user:s}),a.goto("/pages/order/confirm?pId="+t.options.pId)}))):this.toast("请选择购买渠道",2500):this.toast("请选择票档",2500):this.toast("请选择场次",2500)}}); 
 			}); 	require("packages/show/pages/ticket/ticket.js");
 		__wxRoute = 'packages/show/pages/order/confirm';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/show/pages/order/confirm.js';	define("packages/show/pages/order/confirm.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../@babel/runtime/helpers/Objectvalues");var e,t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var s in a)Object.prototype.hasOwnProperty.call(a,s)&&(e[s]=a[s])}return e},a=require("../../scripts/show/user"),s=(e=a)&&e.__esModule?e:{default:e},i=require("../../scripts/show/utils"),n=require("../../config/dp");require("../../scripts/page");var r=require("../../scripts/store"),d=getApp().__showApp,o={recipientName:{reg:/^.{2,50}$/,required:!0,tips:"亲~姓名长度需在2至50个字之间~"},city:{reg:/^.{2,100}$/,required:!0,tips:"亲～ 请选择下省市区信息哦～"},recipientMobileNo:{reg:/^1\d{10}$/,required:!0,tips:"亲~ 手机号须是1开头的11位数字~"},detailedAddress:{reg:/^.{3,200}$/,required:!0,tips:"亲~ 请正确填写您的详细地址哦~"},postCode:{required:!1,reg:/^\d{6}$/,tips:"亲～ 邮编输入有误~请再确认一下哦~~"}},u={recipientName:{reg:/^.{2,50}$/,required:!0,tips:"亲~姓名长度需在2至50个字之间~"},idCardNumber:{reg:/^(\d{15}$|^\d{18}$|^\d{17}(\d|X|x))$/,required:!0,tips:"亲~ 请输入正确的身份证号哦~"}};d.MoviePage({onLoad:function(e){var t=this;this.user=(0,s.default)(d.$user)||{},this.data={performance:{},show:{},ticket:{},salesplan:{},fetchTicketMethods:[],fetchTicketMethod:{},num:"",defaultAddress:null,recipientName:"",userMobileNo:"",recipientIdNo:"",coupon:null,couponsLoading:!0,needRealName:!1,maxBuyLimitPerId:1,maxBuyLimitDisplay:1,selectedRealNameList:[],lastTotalAmount:0,choosing:e.select,moveDistance:100,isMoving:!1,startX:0,endX:0,editing:!1,address:{},showPicker:!1,coupons:[],selectedCid:0,performanceId:0,categoryId:0,tpId:0,orderAmount:0,cityId:0,token:"",hasMore:!1,page:1,pageSize:30,popupStack:[],realNameListLoading:!0,ticketNumber:0,realNameList:[],selectedNameList:[],idCardNumber:"",user:(0,s.default)(d.$user)||{},isEdit:!1,id:0,isPublicClassShow:!1,couponsPage:1,couponsPageSize:300},this.options=e;var a=e.pId,i=e.isPickSeat;this.setData({pId:a,isPickSeat:!!i,dataLoaded:!0}),this.getDetail(),wx.showToast({icon:"loading",title:"加载中..."});var n=d.$location;this.setData({location:{id:(n.city||n.locationCity||{}).id||1}}),Promise.all([this.getPerformance(),this.getFetchTicketMethods(),this.getUserMobileNo(),this.getRealNameLimit()]).then((function(){t.setData({dataLoaded:!0}),t.getCouponList(),t.getUserRealNameList(),wx.hideToast(),t.setTotalAmount()}))},getPerformance:function(){var e=this;return new Promise((function(t,a){d.request().get("/performance/"+e.options.pId).query({sellChannel:7,needPoiInfo:!1,detailType:0}).end().then((function(e){return e.body})).then((function(a){var s=a.code,i=a.data;t(),200===s&&e.setData({performance:i})}))}))},getLocation:function(){var e=this,t=function(){var e=d.$location;return new Promise((function(t){return t(e)}))};return t().then((function(t){var a=t.latitude,s=t.longitude,i=t.city||t.locationCity;e.setData({location:{id:i.id||1,latitude:a,longitude:s}})})).catch((function(t){e.setData({location:{id:1}})}))},onShow:function(){this.getDefaultAddress(),d.selectedCoupon&&this.setData({coupon:d.selectedCoupon}),this.data.needRealName&&d.selectedRealNameList&&this.setData({selectedRealNameList:d.selectedRealNameList})},onHide:function(){},getDetail:function(){this.setData(d.get("_ticket_info_temp"))},getFetchTicketMethods:function(){var e=this;return d.request().get("/performance/show/salesplan/"+this.data.salesplan.salesPlanId+"/fetchTicketMethods").query({wxOpenId:this.user.openId,sellChannel:7,token:this.user.token}).end().then((function(t){e.setData({fetchTicketMethods:t.body.data,fetchTicketMethod:t.body.data[0]}),e.setTotalAmount(),(t.body.data||[]).find((function(e){return 2===e.fetchType}))}))},setTotalAmount:function(){var e=this.data,t=e.salesplan,a=(e.num,e.fetchTicketMethod),s=e.coupon,i=(e.isPickSeat,0),n=(a||{}).fee||0,r=(s||{}).selectedCoupon||{},d=0==r.status&&r.available&&s.isSelected?r.denomination:0;i=(i=(10*+t.totalAmount+10*n-10*d)/10)>=0?i:0,this.setData({lastTotalAmount:i})},getDefaultAddress:function(){var e=this,t=d.get("address");return t?(d.set("address",null),this.setData({defaultAddress:t,recipientName:(t||{}).recipientName})):d.request().get("/address/defaultAddress").query({wxOpenId:this.user.openId,sellChannel:7,token:this.user.token,userType:this.user.type}).end().then((function(e){return e.body})).then((function(a){var s=a.code,i=a.data;t=200===s&&i&&i.isDefault?i:null,e.setData({defaultAddress:t,recipientMobileNo:(t||{}).recipientMobileNo,recipientName:(t||{}).recipientName})}))},getCouponList:function(){var e=this;return d.user().then((function(t){d.set("_coupon_request_info_temp",{performanceId:e.data.performance.performanceId,categoryId:e.data.performance.categoryId,tpId:e.data.salesplan.tpId,orderAmount:e.data.salesplan.sellPrice*e.data.num+e.data.fetchTicketMethod.fee,cityId:e.data.location.id,token:e.data.user.token})})),d.request().get("/coupon/list").query({wxOpenId:this.user.openId,pageSize:30,pageNo:1,performanceId:this.data.pId,categoryId:this.data.performance.categoryId,tpId:this.data.salesplan.tpId,source:2,orderAmount:this.data.salesplan.sellPrice*this.data.num+this.data.fetchTicketMethod.fee,cityId:this.data.location.id,token:this.user.token,sellChannel:7}).end().then((function(e){return e.body})).then((function(t){var a=t.data;200===t.code&&(e._buildCouponDesc(a),e.setData({coupon:null,coupons:a,couponsLoading:!1}),d.selectedCoupon?a.forEach((function(t){if(t.couponId===d.selectedCoupon.selectedCoupon.couponId)return d.selectedCoupon={selectedCoupon:t,isSelected:!0},e.setData({coupon:d.selectedCoupon,selectedCoupon:t,selectedCid:t.couponId,couponsLoading:!1}),e.setTotalAmount(),!0})):a.length&&Object.values(a).some((function(t){return!(!t||!t.available)&&(d.selectedCoupon={selectedCoupon:t,isSelected:!0},e.setData({coupon:d.selectedCoupon,selectedCid:t.couponId,couponsLoading:!1}),e.setTotalAmount(),!0)})))}))},_buildCouponDesc:function(e){for(var t=e.length-1;t>=0;t--){var a=e[t].discountRuleVOs;if(a&&a.length){for(var s="",i=a.length-1;i>=0;i--){var n=a[i],r=n.type,d=n.value,o=n.displayText;4===r&&0!=+d?e[t].displayTxt=o:0!=+d&&(s+=","+o)}s.length>0?e[t].couponDesc=s.substring(1,s.length):e[t].couponDesc="通用"}}},getRealNameLimit:function(){var e=this;return d.request().get("/realName/getRealNameLimit").query({wxOpenId:this.user.openId,performanceId:this.data.pId,sellChannel:7,tpId:this.data.salesplan.tpId,token:this.user.token}).end().then((function(e){return e.body})).then((function(t){var a=t.data;if(200===t.code&&a.needRealName){var s=Math.ceil(+e.data.num/+a.maxBuyLimitPerId);e.setData({needRealName:a.needRealName,maxBuyLimitDisplay:s,maxBuyLimitPerId:a.maxBuyLimitPerId})}}))},selectFetchTicketWay:function(e){var t=e.currentTarget.dataset.index;this.setData({fetchTicketMethod:this.data.fetchTicketMethods[t]}),this.setTotalAmount()},tel:function(e){var t=e.currentTarget.dataset.phone;wx.showModal({title:"联系客服",content:"要拨打电话给客服"+t+"吗？",success:function(e){e.confirm&&wx.makePhoneCall({phoneNumber:t})}})},getUserMobileNo:function(){var e=this;return d.request().get("/user/mobileNo").query({wxOpenId:this.user.openId,token:this.user.token,userType:this.user.type,sellChannel:7}).end().then((function(t){e.setData({userMobileNo:t.body.data})}))},onInput:function(e){var t=e.currentTarget.dataset.key;this.data[t]=e.detail.value},showTip:function(e){var t=this;this.setData({errorTips:e}),setTimeout((function(){return t.setData({errorTips:!1})}),3e3)},validate:function(){var e=this.data,t=(e.salesplan,e.userMobileNo),a=(e.num,e.user,e.location,e.fetchTicketMethod),s=(e.defaultAddress,e.recipientIdNo),i=e.recipientName;if(2===a.fetchType&&!(this.data||{}).defaultAddress)return this.showTip("请填写收货地址！");if(a.needId&&!/^(\d{15}$|^\d{18}$|^\d{17}(\d|X|x))$/.test(s))return this.showTip("请输入正确的身份证号！");if(2!==a.fetchType){if(!t||11!=t.length)return this.showTip("请输入正确的手机号！");if(!i)return this.showTip("请输入取票人姓名！")}return!0},order:function(){var e=this;if(this.validate()&&(!this.data.isPublicClassShow||!0===this.publicInfoValiDate())){var t=this.data,a=t.salesplan,s=t.userMobileNo,r=t.num,o=t.user,u=t.location,c=t.fetchTicketMethod,l=t.defaultAddress,p=t.recipientIdNo,h=t.recipientName,f=t.isPickSeat,m=t.seatsSignature;d.uuid().then((function(t){var g={clientPlatform:"ios"===wx.getSystemInfoSync().platform?2:1,userMobileNo:s||(l||{}).recipientMobileNo,dpCityId:u.id,salesPlanId:a.salesPlanId,tpId:a.tpId,salesPlanSupplyPrice:a.supplierPrice,salesPlanSellPrice:a.sellPrice,salesPlanCount:r||1,totalPrice:+(a.totalAmount+c.fee).toFixed(2),fetchTicketWayId:c.fetchTicketWayId,recipientName:h,recipientMobile:(l||{}).recipientMobileNo||s,recipientIdNo:p,recipientAddressId:(l||{}).recipientAddressId,performanceId:e.data.performance.performanceId,categoryId:e.data.performance.categoryId,dpId:t,uuid:t,version:"1.0.0",clientVersion:"1.0.0",deviceInfoByQQ:JSON.stringify({identityInfo:{appid:n.appid,openid:o.openId},user_type:"wx"})};if(f&&(g.needSeat=!0,g.seatRequest=m||[],g.areaId=e.data.area.areaId),e.data.needRealName){if(g.needRealName=!0,!e.data.selectedRealNameList||!e.data.selectedRealNameList.length)return g.realNameUserVOList="",e.showTip("请添加购票人信息");g.realNameUserVOList=JSON.stringify(e.data.selectedRealNameList)}d.selectedCoupon&&d.selectedCoupon.isSelected&&d.selectedCoupon.selectedCoupon&&(d.selectedCoupon.selectedCoupon.couponGroupId&&(g.couponGroupId=d.selectedCoupon.selectedCoupon.couponGroupId),d.selectedCoupon.selectedCoupon.couponId&&(g.couponId=d.selectedCoupon.selectedCoupon.couponId)),wx.showToast({icon:"loading",title:"正在支付...",mask:!0}),d.request().post("/order").query({token:e.user.token,wxOpenId:e.user.openId,sellChannel:7,userType:e.user.type,wxAppId:n.appid}).send(g).end().then((function(a){var s=a.body,n=s.code,r=s.data,d=s.msg;if(200===n)return e.stats("order","b_2iag0in1",{orderId:r}),e.setData({orderId:a.body.data}),e.pay(r,t);if(301===n)return wx.hideToast(),(0,i.wx2promise)(wx.showModal,{title:"提示",content:"您已有一笔待支付订单，您可现在支付或取消原订单",cancelText:"现在支付",confirmText:"取消订单"}).then((function(a){if(!a.confirm)return e.pay(r,t);e.cancel(r)}));if(303===n)try{var o=JSON.parse(d);return(0,i.wx2promise)(wx.showModal,{title:"提示",content:"该票档无"+o.length+"张连座， 场馆座位单双号分区："+o.join("、"),cancelText:"取消",confirmText:"继续支付"}).then((function(a){if(a.confirm)return e.pay(r,t);e.cancel(r)}))}catch(t){return e.showTip(d)}e.showTip(d)})).then((function(t){t&&t.redirect&&(d.goto({url:"/pages/order/index?id="+e.data.orderId+"&isPaid=true",type:"redirect"}),e.stats("pay","b_w047f3uw",{order_id:e.data.orderId}))})).catch((function(t){t.errMsg=t.errMsg||"";var a=t.message||"支付失败！";/cancel$/.test(t.errMsg)&&(a="支付取消！"),e.showTip(a)}))}))}},pay:function(e,t){var a=this;return d.request().post("/prePay/"+e).query({wxOpenId:this.user.openId,token:this.user.token,userType:this.user.type,sellChannel:7,uuid:t,wxAppId:n.appid,version:"1.0.0",clientVersion:"1.0.0",deviceInfoByQQ:JSON.stringify({identityInfo:{appid:n.appid,openid:this.data.user.openId},user_type:"wx"})}).end().then((function(e){return e.body})).then((function(e){var t=e.data,s=e.code,n=e.msg;if(wx.hideToast(),200===s){d.selectedCoupon=null;var r=JSON.parse(t.payUrl);return(0,i.wx2promise)(wx.requestPayment,r)}a.showTip(n)})).then((function(e){return e&&(e.redirect=!0),e}))},cancel:function(e){var t=this;return wx.showToast({icon:"loading",title:"正在取消原订单..."}),d.request().post("/order/cancel/"+e).query({token:this.user.token,userType:this.user.type,sellChannel:7,cancelReasonCode:2}).end().then((function(e){return 200===e.body.code&&(wx.hideToast(),t.showTip("取消成功")),200!==e.body.code&&t.showTip("订单取消失败"),200===e.body.code}))},onTapAddRealName:function(e){d.set("_realnameindex_request_info_temp",{performanceId:this.data.performance.performanceId,tpId:this.data.salesplan.tpId,ticketNumber:this.data.num,token:this.data.user.token}),this.showRealNames()},onUnload:function(){d.selectedRealNameList=[]},closePopup:function(){var e=this;setTimeout((function(){e.setData({popupStack:[]})}),100)},popupBack:function(){this.data.popupStack.pop(),this.setData({popupStack:this.data.popupStack})},showCoupons:function(){this.data.popupStack.push({type:"coupons",title:"抵用券列表",data:{coupons:this.data.coupons}}),this.setData({popupStack:this.data.popupStack})},showRealNames:function(){var e=this;this.user=(0,s.default)(d.$user)||{},r.get("_realnameindex_request_info_temp")&&(this.setData(r.get("_realnameindex_request_info_temp")),r.set("_realnameindex_request_info_temp",null)),d.selectedRealNameList&&(this.data.selectedNameList=d.selectedRealNameList),wx.showToast({icon:"loading",title:"加载中..."}),this.getUserRealNameList().then((function(){var t=e.data,a=t.realNameList,s=t.realNameListLoading,i=t.selectedRealNameList;e.data.popupStack.push({type:"realname",title:"添加实名信息",data:{realNameList:a,realNameListLoading:s,selectedRealNameList:i}}),e.setData({popupStack:e.data.popupStack}),wx.hideToast()}))},showRealnameEdit:function(){var e=!(arguments.length>0&&void 0!==arguments[0])||arguments[0],t=this.data,a=t.realNameId,s=t.recipientName,i=t.idCardNumber,n=t.submiting,r=t.errorTips;this.data.popupStack.push({type:"realname-edit",title:"添加/修改购票人",data:{recipientName:s,idCardNumber:i,submiting:n,errorTips:r}}),this.setData({realNameId:e?0:a,recipientName:e?"":s,idCardNumber:e?"":i,isEdit:!e,popupStack:this.data.popupStack})},showAddresses:function(){var e=this;e.user&&e.getAddresses().then((function(t){e.data.popupStack.push({type:"address",title:"地址列表",data:{addresses:t}}),e.setData({addresses:t,popupStack:e.data.popupStack})}))},showAddressEdit:function(e){var t=this;this.setData({address:{}}),this.user=(0,s.default)(d.$user)||{},d.request().get("/region/allRegion").query({sellChannel:7,wxOpenId:this.user.openId,token:this.user.token}).end().then((function(e){return e.body.data})).then((function(e){t.region=e})),d.user().then((function(e){return t.user=e,e})).then((function(a){void 0===e?(t.setData({address:{}}),t.getUserMobileNo()):t.fetchAddress(e)})),this.data.popupStack.push({type:"address-edit",title:"新增/编辑地址"}),this.setData({popupStack:this.data.popupStack})},getAddresses:function(){var e=this;return d.request().config("loading",1).get("/address/allAddressList").query({token:this.user.token,userId:this.user.id,userType:this.user.type,sellChannel:7}).end().then((function(e){return e.body.data})).then((function(t){return e.setData({addresses:t}),t}))},drawStart:function(e){var t=e.touches[0];this.data.startX=t.clientX},drawMove:function(e){},drawEnd:function(e){var t=e.changedTouches[0];this.data.endX=t.clientX,this.data.startX-this.data.endX>=this.data.moveDistance?this.data.isMoving=!0:this.data.isMoving=!1;var a=(e.currentTarget.dataset||{}).index;(this.data.addresses[a]||{}).isMoving=this.data.isMoving,this.setData({isMoving:this.data.isMoving,addresses:this.data.addresses})},delItem:function(e){var t=this,a=e.currentTarget.dataset.index;return d.wx2promiseify(wx.showModal,{title:"提示",content:"确定删除此用户？",cancelText:"取消",confirmText:"确定"}).then((function(e){e.confirm&&d.request().config("loading",1).post("/address/deleteAddress").send({recipientAddressId:t.data.addresses[a].recipientAddressId,wxOpenId:t.user.openId,token:t.user.token,sellChannel:7}).end().then((function(e){return e.body})).then((function(e){e.data;var s=e.code,i=e.msg;200!==s?(t.setData({errorTips:i}),setTimeout((function(){return t.setData({errorTips:!1})}),3e3)):(t.data.addresses[a].recipientAddressId===t.data.defaultAddress.recipientAddressId&&t.setData({defaultAddress:null}),t.data.addresses.splice(a,1),t.setData({addresses:t.data.addresses}))}))}))},onTapAddress:function(e){var a=this,s=this.user.token,i=e.currentTarget.dataset.address;d.request().config("loading",1).post("/address/saveAddress").query(t({},i,{token:s,sellChannel:7,isDefault:1})).end().then((function(e){return e.body})).then((function(e){e.code,e.data;var t=void 0,s=a.data.addresses.map((function(e){return i.recipientAddressId==e.recipientAddressId?(e.isDefault=1,t=e):e.isDefault=0,e}));a.setData({editing:!1,addresses:s,defaultAddress:t}),a.closePopup()}))},onTapEditAddress:function(e){this.showAddressEdit(e.currentTarget.dataset.address&&e.currentTarget.dataset.address.recipientAddressId),this.setData({editing:!this.data.editing})},onTapAddAddress:function(e){this.showAddressEdit()},onTapRemoveAddress:function(e){var t=this,a=e.currentTarget.dataset.id,s=this.user.token;d.request().config("loading",1).post("/address/deleteAddress").query({recipientAddressId:a,sellChannel:7,token:s}).end().then((function(e){return e.body})).then((function(e){var s=e.code;e.data;if(200===s){var i=t.data.addresses.filter((function(e){return!(a==e.recipientAddressId)}));t.setData({editing:!1,addresses:i})}}))},fetchAddress:function(e){var t=this;d.request().config("loading",1).get("/address/getAddressById").query({recipientAddressId:e,wxOpenId:this.user.openId,sellChannel:7,token:this.user.token}).end().then((function(e){return e.body.data})).then((function(e){t.setData({address:e})}))},getAddressEditUserMobileNo:function(){var e=this;return getApp().__showApp.request().get("/user/mobileNo").query({token:this.user.token,userType:this.user.type,sellChannel:7}).end().then((function(t){e.setData({"address.recipientMobileNo":t.body.data})}))},showCityPicker:function(e){var t=this.data.showPicker,a=(e&&e.target.dataset||{}).type,s=e&&e.detail.value||this.data.pickerState||[0,0,0];void 0===a&&(t||(s=[0,0,0]),t=!0);var i=s[0],n=s[1],r=s[2];if(0==a)return this.setData({showPicker:!1});var d=this.region.province,o=d[i],u=void 0,c=void 0,l=void 0,p=void 0;-1!==["110000","310000","120000","500000"].indexOf(""+o.value)?(u=[o],c=this.region.city[o.value]):(u=this.region.city[o.value],c=this.region.district[u[n].value]),2==a&&(t=!1,l=u[n],p=c[r],this.data.address.provinceRegionCode=o.value,this.data.address.provinceName=o.text,this.data.address.cityRegionCode=l.value,this.data.address.cityName=l.text,this.data.address.districtRegionCode=p.value,this.data.address.districtName=p.text),this.setData({address:this.data.address,showPicker:t,provinces:d,cities:u,districts:c,pickerState:s})},onAddressEditInput:function(e){var t=e.target.id,a=e.detail.value;t&&(this.data.address[t]=a)},formSubmit:function(e){var a=this,s=this.data.address,i=e.detail.value;try{Object.keys(i).forEach((function(e){var t=o[e],a=i[e].trim();if((t.required||!t.required&&""!==a)&&!t.reg.test(a))throw new Error(t.tips)}))}catch(e){return this.setData({errorTips:e.message}),setTimeout((function(){return a.setData({errorTips:!1})}),3e3),!1}i.userId=this.user.id,i.token=this.user.token,i.userType=this.user.type,i.isDefault=1,Object.assign(s,i),d.request().config("loading",1).post("/address/saveAddress").query(t({},s,{token:this.user.token,sellChannel:7})).end().then((function(e){return e.body})).then((function(e){var t=e.data,i=e.code,n=e.msg;200!==i&&(a.setData({errorTips:n}),setTimeout((function(){return a.setData({errorTips:!1})}),3e3)),a.getAddresses(),s.recipientAddressId=t,a.setData({defaultAddress:s}),a.setData({address:{}}),a.popupBack()}))},editRealName:function(e){var t=e.currentTarget.dataset.index,a=this.data.realNameList[t];this.setData({realNameId:a.id,recipientName:a.userName,idCardNumber:a.idNumber,token:this.data.token,isEdit:!0}),this.showRealnameEdit(!1)},selectRealName:function(e){var t=e.currentTarget.dataset.index;this.data.realNameList[t].isSelected?this.data.realNameList[t].isSelected=!1:this.data.realNameList[t].isSelected=!0,this.setData({realNameList:this.data.realNameList})},realnameDrawStart:function(e){var t=e.touches[0];this.data.startX=t.clientX},realnameDrawMove:function(e){},realnameDrawEnd:function(e){var t=e.changedTouches[0];this.data.endX=t.clientX,this.data.startX-this.data.endX>=this.data.moveDistance?this.data.isMoving=!0:this.data.isMoving=!1;var a=(e.currentTarget.dataset||{}).index;(this.data.realNameList[a]||{}).isMoving=this.data.isMoving,this.setData({isMoving:this.data.isMoving,realNameList:this.data.realNameList})},realnameDelItem:function(e){var t=this,a=e.currentTarget.dataset.index;return d.wx2promiseify(wx.showModal,{title:"提示",content:"确定删除此用户？",cancelText:"取消",confirmText:"确定"}).then((function(e){e.confirm&&d.request().config("loading",1).post("/realName/deleteRealNameUser").send({sellChannel:7,id:t.data.realNameList[a].id,token:t.user.token}).end().then((function(e){return e.body})).then((function(e){e.data;var s=e.code,i=e.msg;200!==s?(t.setData({errorTips:i}),setTimeout((function(){return t.setData({errorTips:!1})}),3e3)):(t.data.realNameList.splice(a,1),t.setData({recipientName:"",idCardNumber:"",token:"",isEdit:!1,realNameId:0,realNameList:t.data.realNameList}))}))}))},getUserRealNameList:function(){var e=this;return d.request().get("/realName/allRealNameUserList").query({token:this.user.token,sellChannel:7}).end().then((function(e){return e.body})).then((function(t){var a=t.data,s=t.code,i=t.msg;if(200===s){if(a&&a.length>0)for(var n=a.length-1;n>=0;n--){if(e.data.selectedNameList&&e.data.selectedNameList.length)for(var r=0;r<e.data.selectedNameList.length;r++)if(a[n].id===e.data.selectedNameList[r].id){a[n].isSelected=!0;break}a[n].idNumber.length>8?a[n].idNumberDisplay=a[n].idNumber.substring(0,3)+"**********"+a[n].idNumber.substring(a[n].idNumber.length-4,a[n].idNumber.length):a[n].idNumberDisplay=a[n].idNumber,a[n].userName.length>1?a[n].userNameDisplay="*"+a[n].userName.substring(1,a[n].userName.length):a[n].userNameDisplay=a[n].userName}e.setData({realNameList:a,realNameListLoading:!1})}else i&&e.toast(i)}))},checkCanTicket:function(){for(var e=this,t=[],a=0,s=0;s<this.data.realNameList.length;s++)this.data.realNameList[s].isSelected&&(t[a]=this.data.realNameList[s],a++);return t.length?(d.selectedRealNameList=t,d.request().post("/realName/checkCanTicket").header("content-type","application/json").query({sellChannel:7,token:this.user.token}).send(JSON.stringify({performanceId:this.data.performanceId,tpId:this.data.tpId,ticketNumber:this.data.ticketNumber,realNameUserVOList:t})).end().then((function(e){return e.body})).then((function(a){a.data;var s=a.code,i=a.msg;200===s?(e.popupBack(),e.setData({selectedRealNameList:t})):e.realnameShowTip(i)}))):(this.showTip("请选择或添加实名用户！"),!1)},realnameShowTip:function(e){var t=this;this.setData({errorTips:e}),setTimeout((function(){return t.setData({errorTips:!1})}),3e3)},onRealnameInput:function(e){var t=e.target.id,a=e.detail.value;t&&(this.data[t]=a)},realnameFormSubmit:function(e){var t=this,a=this.data.userNamelist||{},s=e.detail.value;try{Object.keys(s).forEach((function(e){var t=u[e],a=s[e].trim();if((t.required||!t.required&&""!==a)&&!t.reg.test(a))throw new Error(t.tips)}))}catch(e){return this.setData({errorTips:e.message}),setTimeout((function(){return t.setData({errorTips:!1})}),3e3),!1}s.userId=this.user.id,s.token=this.user.token,s.userType=this.user.type,s.isDefault=1,Object.assign(a,s),d.request().config("loading",1).post("/realName/saveRealNameUser").send({id:this.data.isEdit?this.data.realNameId:0,idType:1,userName:s.recipientName,idNumber:s.idCardNumber,token:this.user.token,sellChannel:7}).end().then((function(e){return e.body})).then((function(e){e.data;var a=e.code,s=e.msg;200!==a?(t.setData({errorTips:s}),setTimeout((function(){return t.setData({errorTips:!1})}),3e3)):(t.getUserRealNameList(),t.data.isEdit&&t.setData({selectedRealNameList:t.data.realNameList.filter((function(e){if(e.id===t.data.id){var a=t.data,s=a.recipientName,i=a.idCardNumber,n=i.substring(0,3),r=i.substring(i.length-4,i.length);e.userNameDisplay="*"+s.substring(1,s.length),e.idNumberDisplay=n+"**********"+r}return e.isSelected}))}),t.popupBack())}))},selectCoupon:function(e){var t=e.currentTarget.dataset.index;0===this.data.coupons[t].status&&this.data.coupons[t].available&&(this.data.selectedCid===this.data.coupons[t].couponId?(this.data.selectedCid=0,d.selectedCoupon.isSelected=!1,this.setData({coupon:d.selectedCoupon,selectedCoupon:{},selectedCid:0})):(d.selectedCoupon={selectedCoupon:this.data.coupons[t],isSelected:!0},this.setData({coupon:d.selectedCoupon,selectedCoupon:this.data.coupons[t],selectedCid:this.data.coupons[t].couponId}),this.closePopup())),this.setTotalAmount()},onLoadMoreCoupons:function(){this.data.hasMore&&!this.data.couponsLoading&&this.setData({couponsLoading:!0})}}); 
 			}); 	require("packages/show/pages/order/confirm.js");
 		__wxRoute = 'packages/show/pages/seats/area';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/show/pages/seats/area.js';	define("packages/show/pages/seats/area.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../config/show/showConfig");require("../../scripts/page");var a=getApp().__showApp,e=require("../../scripts/store");a.MoviePage({data:{pId:0,shows:[],areas:[],sId:0,aId:0,openShows:!1,areaImg:null,areaImgLoading:!1,show:null,areaImgErr:!1,tickets:[],ticketsMore:!1,dataLoaded:!1},onLoad:function(t){a.title("选择区域");var e=t.pId,s=t.seats;this.data.pId=e,this.data.showSeatType=s?1:"",this.getShows(),this.getTickets()},getShows:function(){var t=this,e=this.data,s=e.pId,r=e.showSeatType;return a.request().get("/performance/"+s+"/shows/"+r).query({sellChannel:7}).config({loading:1}).end().then((function(t){return t.body})).then((function(a){var e=a.code,s=a.data;if(200!==e||!s||!s.length)return t.toast("服务异常请稍候再试");t.setData({dataLoaded:!0});var r=s[0].showId;t.setData({shows:s,sId:r,show:s[0],areaImg:s[0].areaUrl,areaImgLoading:!0,openShows:s.length>1}),t.getAreas(!1)}))},getTickets:function(){var e=this,s=this.data,r=s.pId;s.showSeatType;return a.request().get("/performance/"+r+"/tickets").query({sellChannel:7}).end().then((function(t){return t.body})).then((function(a){var s=a.code,r=a.data;if(200!==s||!r||!r.length)return e.toast("服务异常请稍候再试");r.forEach((function(a,e){var s=e%t.seatColors.length,r=a.set,o=a.setNum,n=a.ticketPrice;a.colorFlag=t.seatColors[s],a.colorType=++s,a.name=r?n+"*"+o:n})),e.setData({ticketData:r,tickets:r.slice(0,5)})}))},onTapTicket:function(t){var a=this.data,e=a.ticketData,s=a.ticketsMore;e.length<=5||this.setData({ticketsMore:!s,tickets:s?e.slice(0,5):e})},areaImgOnLoad:function(){this.setData({areaImgLoading:!1,areaImgErr:!1})},areaImgOnError:function(){this.setData({areaImgErr:!0,areaImgLoading:!1})},getAreas:function(){var t=this,e=!(arguments.length>0&&void 0!==arguments[0])||arguments[0],s=this.data,r=(s.pId,s.sId);return e&&wx.showToast({icon:"loading",mask:!0,title:"加载中..."}),a.request().get("/show/"+r+"/areas").query({sellChannel:7}).end().then((function(t){return t.body})).then((function(a){var e=a.code,s=a.data;if(wx.hideToast(),200!==e||!s||!s.length)return t.toast("服务异常请稍候再试");s.forEach((function(t){t.areaId=t.areaId||t.sareaId})),t.setData({areas:s})}))},onShow:function(){},onHide:function(){},onTapOperaShows:function(){var t=this;setTimeout((function(){t.setData({openShows:!t.data.openShows})}),100)},onTapShow:function(t){var a=t.currentTarget.dataset.index,e=this.data.shows[a],s=e.showId;this.setData({openShows:!1}),this.data.sId!=s&&(this.setData({show:e,sId:s,areaImgErr:!1,areaImgLoading:!0,areaImg:(e.areaUrl+"&v"+ +new Date).replace(/[&?]{1,2}/,"?")}),this.getAreas())},onTapArea:function(t){var s=t.currentTarget.dataset.index,r=this.data.areas[s];if(r){var o={};this.data.ticketData.forEach((function(t){var a=t.ticketClassId,e=t.colorType;o[a]=e}));var n=this.data.show,i=n.startTimeDateFormatted,h=n.startTimeWeekFormatted,d=n.startTimeTimeFormatted;this.data.show.name=i+" "+h+" "+d,e.set("performance_show_area",{area:r,show:this.data.show,tickets:this.data.ticketData,ticketColorMap:o}),a.goto("/pages/seats/seats?pId="+this.data.pId)}}}); 
 			}); 	require("packages/show/pages/seats/area.js");
 		__wxRoute = 'packages/show/pages/seats/seats';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/show/pages/seats/seats.js';	define("packages/show/pages/seats/seats.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../scripts/page");var t=getApp().__showApp,a=require("../../scripts/store"),e=require("../../vendors/finger");t.MoviePage({data:{dataLoaded:!1,maxX:0,maxY:0,seatsTrans:{scale:1,x:0,y:0,duration:.3,originX:50,originY:50,scaleMax1:4,scaleMin:1,scaleMin1:1,scaleMax:1.8},screenWidth:0,seatWidth:25,seats:[],selectSeats:[],selectSeatIds:{},max:6,showSelectedSeats:!0,totalAmount:0,ticketsPriceMap:{},stamp:0},onLoad:function(e){var s=this;e.pId&&(this.data.pId=e.pId),t.title("选择座位");var n=a.get("performance_show_area")||{},r=n.show,i=n.area,c=n.tickets,o=n.ticketColorMap;this.setData({show:r,area:i,tickets:c,ticketColorMap:o});var l=wx.getSystemInfoSync();this.data.screenWidth=(l||{}).screenWidth||375,this.data.seatWidth=t.rpx2px(50),this.loading(),Promise.all([this.getSeats(),this.getSeatLockRecord()]).then((function(t){s.loading(!1),s.setData({dataLoaded:!0}),s.handleSeats(t[0],t[1])})).catch((function(t){s.loading(!1)})),this.handleFinger()},getSeatLockRecord:function(){var a=this;return new Promise((function(e,s){var n=(t.$user||{}).token;if(!n)return e();t.request().get("/userSeatRecord/query").query({sellChannel:7,token:n}).end().then((function(t){return t.body})).then((function(t){var s=t.code,n=t.data;if(200!==s)return e([]);var r=n||{},i=r.areaId,c=r.tpSeatIdList,o=r.sareaId,l=null;(i=i||o)&&c&&i==a.data.area.areaId?(c.forEach((function(t){(l=l||{})[t]=!0})),e(l)):e()}))}))},getSeats:function(){var a=this,e=this.data.area,s=e.areaId,n=e.tpId;return new Promise((function(e,r){t.request().get("/area/"+s+"/seats?tpId="+n).query("sellChannel",7).end().then((function(t){return t.body})).then((function(t){var s=t.code,n=t.data;return a.setData({dataLoaded:!0}),200===s&&n?n.seatVOList?(a.data.priceList=n.optimalPriceResultList,void e(n.seatVOList)):a.toast("无座位图数据"):a.toast("服务异常请稍候再试")}))}))},handleSeats:function(a,e){var s=this,n=this.data,r=(n.tickets,n.ticketColorMap),i=(n.area,n.screenWidth),c=0,o=0,l=0,d={},u=[],h={};this.seatMaps={},a.forEach((function(t,a){t.x=+t.x,t.y=+t.y,c=Math.max(t.x,c),o=Math.max(t.y,o),l=l?Math.min(t.y,l):t.y;var n=t.ticketClassId,i=r[n];t.colorType=null==i?-1:i,t.seatName=t.row+"排"+t.col+"座",d[n]||(d[n]={ticketClassId:n,colorType:t.colorType,ticketPrice:t.ticketPrice}),s.seatMaps[t.tpSeatId]=t;var p=t.tpSeatId;(e||{})[p]&&1==+t.status&&(h[p]=!0,u.push(t))})),e&&(this.setData({selectSeatIds:h,selectSeats:u}),this.getTotalAmount());for(var p=[],f=function(t){var e=a.filter((function(a){return a.x==t}));if(e.length){var s=new Array(o-l+1);e.length;e.forEach((function(t){s[t.y-l]=t})),e=s,p.push(e)}else p.push([null])},S=0;S<=c;S++)f(S);var m=(o-l+1)*this.data.seatWidth+t.rpx2px(60),I=m>i?i/m:1,v=[];Object.keys(d).forEach((function(t){v.push(d[t])})),this.setData({seats:p,maxX:c,maxY:o,minY:l,seatsWidth:m,seatTicketsArr:v,"seatsTrans.scale":I,"seatsTrans.scaleMin":I,"seatsTrans.scaleMin1":.65*I})},onResetShow:function(a){t.goto({url:"/pages/seats/area?seats=1&pId="+this.data.pId,type:"redirect"})},onSeatTap:function(t){if(!(+new Date-this.data.stamp<=300)){var a=t.target;if(a&&a.dataset&&a.dataset.seat){var e=a.dataset,s=e.seat,n=e.del;s=this.seatMaps[s];var r=this.data,i=r.selectSeatIds,c=r.selectSeats,o=r.max,l=r.seatsTrans,d=r.ticketsPriceMap,u=s,h=(u.x,u.y,u.tpSeatId),p=(u.priceId,u.status,u.type,u.tpSalesPlanID,h);if(c.length===o&&!i[p])return this.toast("已超出选座数量限制");var f=l.scale,S=l.scaleMax,m=c.findIndex((function(t){return t.tpSeatId==p}));null==n&&f<S&&this.handleScale(s),-1===m?(i[p]=!0,c.push(s)):(delete i[p],c.splice(m,1)),this.setData({selectSeatIds:i,selectSeats:c,ticketsPriceMap:d}),this.getTotalAmount()}}},onTapShowSelectedSeats:function(t){this.setData({showSelectedSeats:!this.data.showSelectedSeats})},getTotalAmount:function(){var t=this.data,a=t.priceList,e=t.selectSeats,s={};e.forEach((function(t){var a=t.tpSalesPlanID,e=s[a];s[a]={num:e?++e.num:1}}));var n=0;Object.keys(s||{}).forEach((function(t){var e=s[t].num,r=(((a||[]).find((function(a){return a.tpSalesPlanID==t}))||{}).optimalPricePools||[]).find((function(t){return t.totalSetNum===e}))||{};n+=r?r.optimalTotalPrice:0,s[t].optimalPrices=(r||{}).optimalPrices,s[t].optimalTotalPrice=(r||{}).optimalTotalPrice})),this.setData({totalAmount:+n.toFixed(2),ticketsPriceMap:s})},touchstart:function(t){this.finger.start(t)},touchmove:function(t){this.finger.move(t)},touchend:function(t){this.finger.end(t)},touchcancel:function(t){this.finger.cancel(t)},handleScale:function(a){var e=a.x,s=a.y,n=this.data,r=n.seatsTrans,i=n.maxY,c=n.minY,o=n.seatWidth,l=n.maxX,d=r.scale,u=r.scaleMax;d<u&&this.setData({"seatsTrans.x":((i-c)/2-(s-c))*t.rpx2px(2*o),"seatsTrans.y":(l/2-e)*t.rpx2px(2*o),"seatsTrans.scale":u,"seatsTrans.duration":.3})},cancelLockSeats:function(){var a=t.$user.token,e=this.data,s=(e.selectSeats,e.selectSeatIds,e.area),n=s.areaId,r=s.tpId,i=t.get("_ticket_locked_info")||{};return new Promise((function(e,s){var c=i[a];if(!c)return e();t.request().post("/seats/batchRelease").query({sellChannel:7,token:a}).header("content-type","application/json").send({tpId:r,areaId:n,tpSeatIdSignatureMap:c}).end().then((function(t){return e()}))}))},onTapSeatConfirm:function(a){var e=this,s=this.data,n=s.selectSeats,r=(s.selectSeatIds,s.area),i=s.ticketsPriceMap,c=r.areaId,o=(r.tpId,r.tpAreaId);if(!n||!n.length)return this.toast("请先选择座位");var l=[].concat(function(t){if(Array.isArray(t)){for(var a=0,e=Array(t.length);a<t.length;a++)e[a]=t[a];return e}return Array.from(t)}(n));l=l.map((function(t){return t.tpSeatId})),t.login().then((function(a){var s=t.$user,n=s.token;t.request().post("/userSeatRecord/insert").query({token:n,sellChannel:7}).header("content-type","application/json").send({tpSeatIdList:l,sareaId:c}).end();var d=e.data.selectSeats||[],u=JSON.parse(JSON.stringify(d));u=u.map((function(t){var a=t.tpSeatId,e=(t.row,t.col,t.ticketPrice),s=t.tpSalesPlanID,n=t.seatName;return{tpSalesPlanID:s,tpSeatId:a,tpAreaId:o,seatName:n,ticketPrice:e}}));var h=[];Object.keys(i).forEach((function(t){var a=(i[t]||{}).optimalPrices||[],e=u.filter((function(a){return a.tpSalesPlanID==t}));a.forEach((function(t){var a=t.setNum,s=t.optimalTPSalesPlanID,n=h.findIndex((function(t){return t.tpSalesPlanId==s}));-1!==n?h[n].seats=h[n].seats.concat(e.splice(0,+a)):h.push({tpSalesPlanId:s,seats:e.splice(0,+a)})}))})),t.store.set("_ticket_info_temp",{show:e.data.show,ticket:null,salesplan:{totalAmount:e.data.totalAmount,salesPlanId:d[0].salesPlanId,tpId:e.data.area.tpId,sellPrice:d[0].ticketPrice||1,supplierPrice:d[0].ticketPrice||1},num:d.length||1,seats:d,user:s,seatsSignature:h,area:r}),t.goto("/pages/order/confirm?pId="+e.data.show.performanceId+"&isPickSeat=1")}))},handleFinger:function(){var t=this,a=0;this.finger=new e({multipointStart:function(t){},pinch:function(e){var s=t.data.seatsTrans,n=(e.touches,e.scale);if(!(Date.now()-a<80)){var r=s.scale*n;r<s.scaleMin1||r>s.scaleMax1||(t.setData({"seatsTrans.scale":r,"seatsTrans.duration":0}),a=Date.now(),t.data.stamp=a)}},pressMove:function(a){var e=t.data.seatsTrans,s=a.deltaX,n=a.deltaY;t.setData({"seatsTrans.x":e.x+s,"seatsTrans.y":e.y+n,"seatsTrans.duration":0}),t.data.stamp=+new Date},touchEnd:function(a){var e=t.data.seatsTrans,s=e.scale,n=e.scaleMax,r=e.scaleMin,i=s;s>n?i=n:s<r&&(i=r,t.data.seatsTrans.x=0,t.data.seatsTrans.y=0),i!==s&&t.setData({"seatsTrans.scale":i,"seatsTrans.duration":.3,"seatsTrans.x":t.data.seatsTrans.x,"seatsTrans.y":t.data.seatsTrans.y})}})}}); 
 			}); 	require("packages/show/pages/seats/seats.js");
 		__wxRoute = 'packages/show/pages/order/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/show/pages/order/index.js';	define("packages/show/pages/order/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes");var e=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var r=[],a=!0,n=!1,i=void 0;try{for(var o,s=e[Symbol.iterator]();!(a=(o=s.next()).done)&&(r.push(o.value),!t||r.length!==t);a=!0);}catch(e){n=!0,i=e}finally{try{!a&&s.return&&s.return()}finally{if(n)throw i}}return r}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},t=i(require("../../scripts/date2")),r=i(require("../../scripts/show/user")),a=require("../../config/dp"),n=require("../../scripts/show/utils");function i(e){return e&&e.__esModule?e:{default:e}}require("../../scripts/page");var o=getApp().__showApp;function s(e){var t=e-Date.now();return!(t<=0)&&Math.floor(t/1e3/60)+"分钟"+Math.floor(t/1e3)%60+"秒"}o.MoviePage({data:{countDown:"",timer:null,orderLoaded:!1,isPublicClassShow:!1,configData:{},publicClass:{}},onLoad:function(e){var t=this;wx.setNavigationBarTitle({title:"订单详情"}),this.app=getApp().__showApp,o.login().then((function(a){t.user=(0,r.default)(o.$user)||{},t.options=e,t.setData({user:o.$user}),t.fetchOrder(e)}))},checkIsPublicClass:function(t){var r=this;o.request().get("https://lina.dianping.com/api/get?key=maoyansh-show-config").end().then((function(a){var n=a.body,i=n.code,o=n.data;if(200===i&&o&&o.value){var s=o.value,d=s.public_class_performanceId,c=s.public_class_performanceIds;if(r.setData({configData:o.value}),-1==[d].concat(function(e){if(Array.isArray(e)){for(var t=0,r=Array(e.length);t<e.length;t++)r[t]=e[t];return r}return Array.from(e)}(c)).indexOf(+t))return;r.setData({isPublicClassShow:!0})}Promise.all([r.publicClassCardQuery(),r.publicClassInvoiceQuery()]).then((function(t){var a=e(t,2),n=a[0],i=n.code,o=n.data,s=a[1],d=s.code,c=s.data;200==i&&200==d&&r.setData({publicClass:{checked:!0,alreadyInvoice:c.alreadyInvoice,publicOpenId:o.wxOpenId,alreadyInsertWxCard:o.alreadyInsertWxCard,curStatus:c.curStatus}})}))}))},onTapToInvoicePage:function(){this.data.publicClass.alreadyInvoice||(o.store.set("_show_config",this.data.configData),o.goto({url:"/pages/mooc/invoice?orderId="+this.options.id+"&tpOrderId="+this.data.order.tpOrderId+"&total="+this.data.order.totalPrice,type:"redirect"}))},onTapAddToCard:function(){var e=this,t=this.data.publicClass,r=t.publicOpenId;if(!t.alreadyInsertWxCard)return r?void o.request().post("/wxCardCheckcode/insert").query({sellChannel:7,token:o.$user.token,orderId:this.options.id}).config("loading",1).end().then((function(t){var r=t.body,a=r.code,n=r.data;200===a&&n?(e.setData({"publicClass.alreadyInsertWxCard":!0}),wx.showModal({content:"添加成功,可在“我-卡包”中查看",showCancel:!1})):e.toast("添加到卡包失败， 请稍候再试")})):wx.showModal({content:"关注“电影演出票儿”公众号，即可轻松加入卡包。加入后可在“我-卡包”中查看。",showCancel:!1})},publicClassCardQuery:function(){return o.request().get("/wxCardCheckcodeResult/query").query({sellChannel:7,token:o.$user.token,orderId:this.options.id}).end().then((function(e){return e.body}))},publicClassInvoiceQuery:function(){return o.request().get("/wxinvoicerResult/query").query({sellChannel:7,token:o.$user.token,orderId:this.options.id}).end().then((function(e){return e.body}))},onPullDownRefresh:function(){this.fetchOrder()},fetchOrder:function(e){var r=this;e=this.options;var a=Object.assign({},{token:this.user.token});e.isPaid&&(a.isPaid=!0),this.app.request().get("/order/detail/"+e.id).query(a).config("loading",1).end().then((function(e){var t=e.body,a=t.code,n=t.data;return 200===a&&r.setData({orderLoaded:!0}),200===a&&n&&n.performanceId,n})).then((function(e){var a=e,n=a.payStatus,i=a.ticketStatus,o=a.refundStatus,d=a.deliverStatus,c=a.deliveryVO,u=a.totalPrice,l=a.orderDiscountDetailVOs,p=2===c.fetchType,f=!!~[5].indexOf(c.fetchType);if(e.totalPrice=u-((l||[{}])[0].discountAmount||0),4==n)e.finalType=1,r.setData({countDown:s(e.payExpireTime)}),r.data.timer=setInterval((function(){r.setData({countDown:s(e.payExpireTime)})}),1e3);else if(2==n)e.finalType=2;else if(3==n)e.finalType=3;else if(1==o)e.finalType=4;else if(2==o)e.finalType=5;else if(3==o)e.finalType=6;else if(1==i||4==i)e.finalType=p?7:f?8:9;else if(2==i)e.finalType=10;else if(3==i)if(p)switch(d){case 2:e.finalType=11;break;case 3:e.finalType=12;break;case 4:e.finalType=13}else e.finalType=f?14:15;if(e.fmtOrderTime=(0,t.default)(e.createTime).toString("yyyy-MM-dd HH:mm"),((e=Object.assign({},e,{isExpressOrder:p,isDigitalOrder:f})).orderTicketVOS||[]).length&&(e.orderTicketVOS.forEach((function(e){e.isOpened=!1})),e._seatNameList=e.orderTicketVOS.filter((function(e){return e.seatName})).map((function(e){return(e.areaName||"")+e.seatName}))),e.deliveryVO=e.deliveryVO||{},e.needSeat&&e.orderTicketVOS&&e.orderTicketVOS.length){var h={};e.orderTicketVOS.forEach((function(e){var t=e.ticketPrice;h[t]?++h[t]:h[t]=1})),e.seatTicketPrice=Object.keys(h).map((function(e){return{price:e,num:h[e]}}))}r.setData({order:e}),p&&(4==n||[1,3].includes(+i))}))},callus:function(){wx.showModal({title:"联系客服",content:"立即拨打客服 1010-5335",success:function(e){e.confirm&&wx.makePhoneCall({phoneNumber:"10105335"})}})},tel:function(e){var t=e.currentTarget.dataset.phone;wx.showModal({title:"联系客服",content:"要拨打电话给客服"+t+"吗？",success:function(e){e.confirm&&wx.makePhoneCall({phoneNumber:t})}})},backToShow:function(e){var t=e.currentTarget.dataset.id;o.goto({url:"/pages/show?id="+t,type:"redirect"})},onTapOpenQrcode:function(e){var t=e.currentTarget.dataset.index,r=this.data.order.orderTicketVOS;r&&r.length&&(r[t].isOpened=!r[t].isOpened,this.setData({"order.orderTicketVOS":r}))},showTip:function(e){var t=this;this.setData({errorTips:e}),setTimeout((function(){return t.setData({errorTips:!1})}),3e3)},pay:function(e){var t=this,r=e.currentTarget.dataset.id;this.app.uuid().then((function(e){t.app.request().post("/prePay/"+r).query({wxOpenId:t.user.openId,token:t.user.token,userType:t.user.type,sellChannel:7,uuid:e,wxAppId:a.appid,version:"1.0.0",clientVersion:"1.0.0",deviceInfoByQQ:JSON.stringify({identityInfo:{appid:a.appid,openid:t.data.user.openId},user_type:"wx"})}).end().then((function(e){var t=JSON.parse(e.body.data.payUrl);return(0,n.wx2promise)(wx.requestPayment,t)})).then((function(e){o.goto({url:"/pages/order/index?id="+r+"&isPaid=true",type:"redirect"}),t.stats("pay","b_w047f3uw",{order_id:t.data.orderId})})).catch((function(e){e.errMsg=e.errMsg||"",t.showTip(/cancel$/.test(e.errMsg)?"支付取消":"支付失败")}))}))},onUnload:function(){clearInterval(this.data.timer)}}); 
 			}); 	require("packages/show/pages/order/index.js");
 		__wxRoute = 'packages/show/pages/webview/webview';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/show/pages/webview/webview.js';	define("packages/show/pages/webview/webview.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t,e=require("../../scripts/show/location"),a=(t=e)&&t.__esModule?t:{default:t};require("../../scripts/page");var i=getApp().__showApp,l=/_from/,r=/[?&]\w+=/;function o(t,e,a){var i=t,o=e.city;return i=(i=(i=i.replace(/^https?/,"https")).replace(/[&?]adTitle=[^?&]*/,"")).replace(/[&?]adSubTitle=[^?&]*/,""),l.test(i)||(i+=(r.test(i)?"&":"?")+"_from=miniProgram_movieshow"),a.token&&(i+="&_token="+a.token),o&&o.id&&(i+="&_cityId="+o.id),o&&o.lat&&(i+="&_lat="+o.lat),o&&o.lng&&(i+="&_lng="+o.lng),i}i.MoviePage({data:{url:"",adTitle:"",adSubTitle:""},onLoad:function(t){var e=t.url,l=t.adTitle,r=t.adSubTitle;(0,a.default)(this,(function(){this.setData({path:e,url:o(decodeURIComponent(e),i.$location,i.$user),adTitle:l,adSubTitle:r})}))},onShareAppMessage:function(){var t=this.data,e=t.path;return{title:t.adTitle,desc:t.adSubTitle,path:"/packages/show/pages/webview/webview?url="+e}}}); 
 			}); 	require("packages/show/pages/webview/webview.js");
 	