/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx9=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx9:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx9 || [];
function gz$gwx9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_1)return __WXML_GLOBAL__.ops_cached.$gwx9_1
__WXML_GLOBAL__.ops_cached.$gwx9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx9_1);return __WXML_GLOBAL__.ops_cached.$gwx9_1
}
function gz$gwx9_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_2)return __WXML_GLOBAL__.ops_cached.$gwx9_2
__WXML_GLOBAL__.ops_cached.$gwx9_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'order'])
Z([[6],[[7],[3,'orderData']],[3,'showTotalFee']])
Z([[7],[3,'showOrderInfoSuspend']])
Z([3,'订单详情'])
Z([3,'info'])
Z([[7],[3,'orderInfo']])
Z(z[4])
})(__WXML_GLOBAL__.ops_cached.$gwx9_2);return __WXML_GLOBAL__.ops_cached.$gwx9_2
}
function gz$gwx9_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_3)return __WXML_GLOBAL__.ops_cached.$gwx9_3
__WXML_GLOBAL__.ops_cached.$gwx9_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'selectPayTypeFun'])
Z([a,[3,'pay-info '],[[2,'?:'],[[7],[3,'isUnusableStatus']],[1,'pay-info-unusable'],[1,'']]])
Z([[7],[3,'creditPayInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx9_3);return __WXML_GLOBAL__.ops_cached.$gwx9_3
}
function gz$gwx9_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_4)return __WXML_GLOBAL__.ops_cached.$gwx9_4
__WXML_GLOBAL__.ops_cached.$gwx9_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'selectPayTypeFun'])
Z([a,[3,'pay-info '],[[2,'?:'],[[7],[3,'isUnusableStatus']],[1,'pay-info-unusable'],[1,'']]])
Z([[7],[3,'ecnyPayInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx9_4);return __WXML_GLOBAL__.ops_cached.$gwx9_4
}
function gz$gwx9_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_5)return __WXML_GLOBAL__.ops_cached.$gwx9_5
__WXML_GLOBAL__.ops_cached.$gwx9_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'bankIndex'])
Z([3,'bank'])
Z([[7],[3,'banklist']])
Z(z[1])
Z([3,'selectBank'])
Z([[2,'?:'],[[12],[[6],[[7],[3,'tools']],[3,'cardSelected']],[[5],[[5],[[7],[3,'selectedBankIndex']]],[[7],[3,'bankIndex']]]],[1,'wallet-item checked'],[1,'wallet-item']])
Z([[7],[3,'bankIndex']])
Z([[2,'&&'],[[6],[[7],[3,'bank']],[3,'bottomlabels']],[[6],[[6],[[7],[3,'bank']],[3,'bottomlabels']],[3,'length']]])
Z([3,'labelIndex'])
Z([3,'label'])
Z([[12],[[6],[[7],[3,'tools']],[3,'getBottomLabels']],[[5],[[6],[[7],[3,'bank']],[3,'bottomlabels']]]])
Z(z[9])
Z([[2,'==='],[[6],[[7],[3,'label']],[3,'style']],[1,2]])
})(__WXML_GLOBAL__.ops_cached.$gwx9_5);return __WXML_GLOBAL__.ops_cached.$gwx9_5
}
function gz$gwx9_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_6)return __WXML_GLOBAL__.ops_cached.$gwx9_6
__WXML_GLOBAL__.ops_cached.$gwx9_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'selectPayTypeFun'])
Z([3,'pay-info'])
Z([[7],[3,'mtPayInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx9_6);return __WXML_GLOBAL__.ops_cached.$gwx9_6
}
function gz$gwx9_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_7)return __WXML_GLOBAL__.ops_cached.$gwx9_7
__WXML_GLOBAL__.ops_cached.$gwx9_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'transInfo']],[3,'bonusUseSwitch']],[[7],[3,'transInfo']]],[[6],[[7],[3,'transInfo']],[3,'labels']]],[[6],[[6],[[7],[3,'transInfo']],[3,'labels']],[3,'length']]])
Z([3,'labelIndex'])
Z([3,'label'])
Z([[2,'||'],[[12],[[6],[[6],[[7],[3,'transInfo']],[3,'labels']],[3,'slice']],[[5],[[5],[1,0]],[1,3]]],[[4],[[5]]]])
Z(z[1])
Z([[2,'&&'],[[6],[[7],[3,'label']],[3,'content']],[[2,'==='],[[6],[[7],[3,'label']],[3,'style']],[1,1]]])
})(__WXML_GLOBAL__.ops_cached.$gwx9_7);return __WXML_GLOBAL__.ops_cached.$gwx9_7
}
function gz$gwx9_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_8)return __WXML_GLOBAL__.ops_cached.$gwx9_8
__WXML_GLOBAL__.ops_cached.$gwx9_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'modal-front '],[[2,'?:'],[[7],[3,'transformModal']],[1,'transform-modal'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'cashdeskInfo']],[3,'verify_type']],[1,8]],[1,'no-password-modal'],[1,'']]])
Z([[12],[[6],[[7],[3,'tools']],[3,'compareFee']],[[5],[[5],[[7],[3,'showOriginalFee']]],[[7],[3,'showFinalFee']]]])
Z([[2,'==='],[[7],[3,'payType']],[[6],[[7],[3,'constants']],[3,'ECNY_PAY']]])
Z([3,'showECNYWallet'])
Z([3,'wallet-item'])
Z([[2,'>'],[[7],[3,'bankLength']],[1,1]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'selectedBank']],[[6],[[7],[3,'selectedBank']],[3,'bottomlabels']]],[[6],[[6],[[7],[3,'selectedBank']],[3,'bottomlabels']],[3,'length']]])
Z([3,'labelIndex'])
Z([3,'label'])
Z([[12],[[6],[[7],[3,'tools']],[3,'getBottomLabels']],[[5],[[6],[[7],[3,'selectedBank']],[3,'bottomlabels']]]])
Z(z[7])
Z([[2,'==='],[[6],[[7],[3,'label']],[3,'style']],[1,2]])
Z([[2,'==='],[[7],[3,'payType']],[[6],[[7],[3,'constants']],[3,'CREDIT_PAY']]])
Z([[7],[3,'transInfo']])
Z([[2,'==='],[[6],[[7],[3,'cashdeskInfo']],[3,'verify_type']],[[6],[[6],[[7],[3,'constants']],[3,'VERIFY_TYPE']],[3,'dynamicNoPassword']]])
Z([[2,'!=='],[[6],[[7],[3,'cashdeskInfo']],[3,'verify_type']],[[6],[[6],[[7],[3,'constants']],[3,'VERIFY_TYPE']],[3,'dynamicNoPassword']]])
Z([3,'showKeyboard'])
Z([3,'password-wrap'])
Z([[7],[3,'inputLength']])
Z([3,'index'])
Z([[2,'>='],[[6],[[7],[3,'password']],[3,'length']],[[2,'+'],[[7],[3,'index']],[1,1]]])
Z(z[15])
})(__WXML_GLOBAL__.ops_cached.$gwx9_8);return __WXML_GLOBAL__.ops_cached.$gwx9_8
}
function gz$gwx9_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_9)return __WXML_GLOBAL__.ops_cached.$gwx9_9
__WXML_GLOBAL__.ops_cached.$gwx9_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'block'])
Z([[6],[[7],[3,'orderInfo']],[3,'block']])
Z([a,[3,'block-'],[[7],[3,'index']]])
Z([[6],[[7],[3,'block']],[3,'content']])
Z([a,[3,'content-'],z[2][2]])
Z([[6],[[7],[3,'item']],[3,'item_value']])
})(__WXML_GLOBAL__.ops_cached.$gwx9_9);return __WXML_GLOBAL__.ops_cached.$gwx9_9
}
function gz$gwx9_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_10)return __WXML_GLOBAL__.ops_cached.$gwx9_10
__WXML_GLOBAL__.ops_cached.$gwx9_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx9_10);return __WXML_GLOBAL__.ops_cached.$gwx9_10
}
function gz$gwx9_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_11)return __WXML_GLOBAL__.ops_cached.$gwx9_11
__WXML_GLOBAL__.ops_cached.$gwx9_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showPayInfo']])
Z([3,'selectPayTypeFun'])
Z([[2,'?:'],[[7],[3,'isUnusableStatus']],[1,'pay-info pay-info-unusable'],[1,'pay-info']])
Z([[7],[3,'wxPayInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx9_11);return __WXML_GLOBAL__.ops_cached.$gwx9_11
}
function gz$gwx9_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_12)return __WXML_GLOBAL__.ops_cached.$gwx9_12
__WXML_GLOBAL__.ops_cached.$gwx9_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'suspend-menu-box'])
Z([[7],[3,'title']])
Z([3,'info'])
})(__WXML_GLOBAL__.ops_cached.$gwx9_12);return __WXML_GLOBAL__.ops_cached.$gwx9_12
}
function gz$gwx9_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_13)return __WXML_GLOBAL__.ops_cached.$gwx9_13
__WXML_GLOBAL__.ops_cached.$gwx9_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showPage']])
Z([3,'mt-pay-container'])
Z([[7],[3,'alreadySucceed']])
Z([3,'triggerSetPayResultInfo'])
Z([[7],[3,'orderData']])
Z([[7],[3,'wxPayInfo']])
Z([[2,'==='],[[7],[3,'selectedPayType']],[[6],[[7],[3,'constants']],[3,'WX_JSPAY']]])
Z([[7],[3,'showECNYPay']])
Z([[7],[3,'ecnyPayInfo']])
Z([[2,'==='],[[7],[3,'selectedPayType']],[[6],[[7],[3,'constants']],[3,'ECNY_PAY']]])
Z([[7],[3,'showCreditPay']])
Z([[7],[3,'creditPayInfo']])
Z([[2,'==='],[[7],[3,'selectedPayType']],[[6],[[7],[3,'constants']],[3,'CREDIT_PAY']]])
Z([[7],[3,'showMTPay']])
Z([[7],[3,'mtPayInfo']])
Z([[2,'==='],[[7],[3,'selectedPayType']],[[6],[[7],[3,'constants']],[3,'MT_BACKUP_PAY']]])
Z([[7],[3,'bonus']])
Z([[7],[3,'selectedPayType']])
Z([[2,'||'],[[7],[3,'showECNYWallet']],[[7],[3,'showPassVerify']]])
Z([3,'modal'])
Z([[7],[3,'showECNYWallet']])
Z([3,'triggerCloseECNYWallet'])
Z([3,'triggerSetECNYOrderInfo'])
Z([3,'triggerSetSelectedBank'])
Z([3,'triggerShowPassVerify'])
Z([[7],[3,'ecnyWalletInfo']])
Z([[7],[3,'originTotalFee']])
Z(z[20])
Z([[7],[3,'showPassVerify']])
Z([[7],[3,'bankLength']])
Z([3,'triggerClosePassVerify'])
Z([3,'triggerShowECNYWallet'])
Z([3,'triggerVerifySuccess'])
Z([[7],[3,'cashdeskInfo']])
Z([[7],[3,'ecnyOrderInfo']])
Z([[6],[[7],[3,'orderData']],[3,'final_fee']])
Z(z[26])
Z(z[17])
Z([[7],[3,'selectedBank']])
Z(z[28])
Z([[7],[3,'transInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx9_13);return __WXML_GLOBAL__.ops_cached.$gwx9_13
}
function gz$gwx9_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_14)return __WXML_GLOBAL__.ops_cached.$gwx9_14
__WXML_GLOBAL__.ops_cached.$gwx9_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx9_14);return __WXML_GLOBAL__.ops_cached.$gwx9_14
}
function gz$gwx9_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_15)return __WXML_GLOBAL__.ops_cached.$gwx9_15
__WXML_GLOBAL__.ops_cached.$gwx9_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'promotion-container tiny'])
Z([[7],[3,'payType']])
Z([[7],[3,'haveDiscount']])
Z([[2,'&&'],[[7],[3,'haveDiscount']],[[7],[3,'showDiscountDetail']]])
})(__WXML_GLOBAL__.ops_cached.$gwx9_15);return __WXML_GLOBAL__.ops_cached.$gwx9_15
}
__WXML_GLOBAL__.ops_set.$gwx9=z;
__WXML_GLOBAL__.ops_init.$gwx9=true;
var nv_require=function(){var nnm={"p_./packages/finance-pay/pages/cashier/wxs/mt-pay-tools.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./packages/finance-pay/pages/cashier/components/ecny-wallet/index.wxml']={};
f_['./packages/finance-pay/pages/cashier/components/ecny-wallet/index.wxml']['tools'] =f_['./packages/finance-pay/pages/cashier/wxs/mt-pay-tools.wxs'] || nv_require("p_./packages/finance-pay/pages/cashier/wxs/mt-pay-tools.wxs");
f_['./packages/finance-pay/pages/cashier/components/ecny-wallet/index.wxml']['tools']();

f_['./packages/finance-pay/pages/cashier/components/pass-verify/index.wxml']={};
f_['./packages/finance-pay/pages/cashier/components/pass-verify/index.wxml']['tools'] =f_['./packages/finance-pay/pages/cashier/wxs/mt-pay-tools.wxs'] || nv_require("p_./packages/finance-pay/pages/cashier/wxs/mt-pay-tools.wxs");
f_['./packages/finance-pay/pages/cashier/components/pass-verify/index.wxml']['tools']();

f_['./packages/finance-pay/pages/cashier/wxs/mt-pay-tools.wxs'] = nv_require("p_./packages/finance-pay/pages/cashier/wxs/mt-pay-tools.wxs");
function np_0(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({nv_getBankIcon:(function (nv_bank){nv_bank=undefined===nv_bank?({}):nv_bank;var nv_icon = nv_bank.nv_icon || ({});return((nv_bank && +nv_bank.nv_status === 1 ? nv_icon.nv_disable:nv_icon.nv_enable) || '')}),nv_getBottomLabels:(function (nv_labels){nv_labels=undefined===nv_labels?[]:nv_labels;return(nv_labels.nv_slice(0,3) || [])}),nv_cardSelected:(function (nv_selectedBankIndex,nv_bankIndex){return(Number)(nv_selectedBankIndex) === Number(nv_bankIndex)}),nv_compareFee:(function (nv_fee1,nv_fee2){return(Number)(nv_fee1 || 0) > Number(nv_fee2 || 0)}),});return nv_module.nv_exports;}

var x=['./packages/finance-pay/pages/cashier/components/bonus-pay-type/index.wxml','./packages/finance-pay/pages/cashier/components/cashier-order-fee/index.wxml','./packages/finance-pay/pages/cashier/components/credit-pay-type/index.wxml','./packages/finance-pay/pages/cashier/components/ecny-pay-type/index.wxml','./packages/finance-pay/pages/cashier/components/ecny-wallet/index.wxml','./packages/finance-pay/pages/cashier/components/mt-pay-type/index.wxml','./packages/finance-pay/pages/cashier/components/pass-mt-pay/index.wxml','./packages/finance-pay/pages/cashier/components/pass-verify/index.wxml','./packages/finance-pay/pages/cashier/components/pay-order-info/index.wxml','./packages/finance-pay/pages/cashier/components/pay-type-cell/index.wxml','./packages/finance-pay/pages/cashier/components/pay-type/index.wxml','./packages/finance-pay/pages/cashier/components/suspend-menu/index.wxml','./packages/finance-pay/pages/cashier/index.wxml','./packages/finance-pay/pages/h5/index.wxml','./packages/finance-pay/pages/promotion/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx9_2()
var xC=_n('view')
_rz(z,xC,'class',0,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,1,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,2,e,s,gg)){fE.wxVkey=1
var cF=_n('suspend-menu')
_rz(z,cF,'title',3,e,s,gg)
var hG=_n('view')
_rz(z,hG,'slot',4,e,s,gg)
var oH=_mz(z,'pay-order-info',['orderInfo',5,'slot',1],[],e,s,gg)
_(hG,oH)
_(cF,hG)
_(fE,cF)
}
oD.wxXCkey=1
fE.wxXCkey=1
fE.wxXCkey=3
_(r,xC)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx9_3()
var oJ=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var lK=_n('pay-type-cell')
_rz(z,lK,'payInfo',2,e,s,gg)
_(oJ,lK)
_(r,oJ)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx9_4()
var tM=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var eN=_n('pay-type-cell')
_rz(z,eN,'payInfo',2,e,s,gg)
_(tM,eN)
_(r,tM)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx9_5()
var oP=_n('scroll-view')
_rz(z,oP,'scrollY',0,e,s,gg)
var xQ=_v()
_(oP,xQ)
var oR=function(cT,fS,hU,gg){
var cW=_mz(z,'view',['bindtap',5,'class',1,'data-index',2],[],cT,fS,gg)
var oX=_v()
_(cW,oX)
if(_oz(z,8,cT,fS,gg)){oX.wxVkey=1
var lY=_v()
_(oX,lY)
var aZ=function(e2,t1,b3,gg){
var x5=_v()
_(b3,x5)
if(_oz(z,13,e2,t1,gg)){x5.wxVkey=1
}
x5.wxXCkey=1
return b3
}
lY.wxXCkey=2
_2z(z,11,aZ,cT,fS,gg,lY,'label','labelIndex','labelIndex')
}
oX.wxXCkey=1
_(hU,cW)
return hU
}
xQ.wxXCkey=2
_2z(z,3,oR,e,s,gg,xQ,'bank','bankIndex','bankIndex')
_(r,oP)
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx9_6()
var f7=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var c8=_n('pay-type-cell')
_rz(z,c8,'payInfo',2,e,s,gg)
_(f7,c8)
_(r,f7)
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx9_7()
var o0=_v()
_(r,o0)
if(_oz(z,0,e,s,gg)){o0.wxVkey=1
var cAB=_v()
_(o0,cAB)
var oBB=function(aDB,lCB,tEB,gg){
var bGB=_v()
_(tEB,bGB)
if(_oz(z,5,aDB,lCB,gg)){bGB.wxVkey=1
}
bGB.wxXCkey=1
return tEB
}
cAB.wxXCkey=2
_2z(z,3,oBB,e,s,gg,cAB,'label','labelIndex','labelIndex')
}
o0.wxXCkey=1
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx9_8()
var xIB=_n('view')
_rz(z,xIB,'class',0,e,s,gg)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,1,e,s,gg)){oJB.wxVkey=1
}
var fKB=_v()
_(xIB,fKB)
if(_oz(z,2,e,s,gg)){fKB.wxVkey=1
var oPB=_mz(z,'view',['bindtap',3,'class',1],[],e,s,gg)
var lQB=_v()
_(oPB,lQB)
if(_oz(z,5,e,s,gg)){lQB.wxVkey=1
}
var aRB=_v()
_(oPB,aRB)
if(_oz(z,6,e,s,gg)){aRB.wxVkey=1
var tSB=_v()
_(aRB,tSB)
var eTB=function(oVB,bUB,xWB,gg){
var fYB=_v()
_(xWB,fYB)
if(_oz(z,11,oVB,bUB,gg)){fYB.wxVkey=1
}
fYB.wxXCkey=1
return xWB
}
tSB.wxXCkey=2
_2z(z,9,eTB,e,s,gg,tSB,'label','labelIndex','labelIndex')
}
lQB.wxXCkey=1
aRB.wxXCkey=1
_(fKB,oPB)
}
var cLB=_v()
_(xIB,cLB)
if(_oz(z,12,e,s,gg)){cLB.wxVkey=1
var cZB=_n('pass-mt-pay')
_rz(z,cZB,'transInfo',13,e,s,gg)
_(cLB,cZB)
}
var hMB=_v()
_(xIB,hMB)
if(_oz(z,14,e,s,gg)){hMB.wxVkey=1
}
var oNB=_v()
_(xIB,oNB)
if(_oz(z,15,e,s,gg)){oNB.wxVkey=1
var h1B=_mz(z,'view',['catchtap',16,'class',1],[],e,s,gg)
var o2B=_v()
_(h1B,o2B)
var c3B=function(l5B,o4B,a6B,gg){
var e8B=_v()
_(a6B,e8B)
if(_oz(z,20,l5B,o4B,gg)){e8B.wxVkey=1
}
e8B.wxXCkey=1
return a6B
}
o2B.wxXCkey=2
_2z(z,18,c3B,e,s,gg,o2B,'item','index','index')
_(oNB,h1B)
}
var cOB=_v()
_(xIB,cOB)
if(_oz(z,21,e,s,gg)){cOB.wxVkey=1
}
oJB.wxXCkey=1
fKB.wxXCkey=1
cLB.wxXCkey=1
cLB.wxXCkey=3
hMB.wxXCkey=1
oNB.wxXCkey=1
cOB.wxXCkey=1
_(r,xIB)
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx9_9()
var o0B=_v()
_(r,o0B)
var xAC=function(fCC,oBC,cDC,gg){
var oFC=_v()
_(cDC,oFC)
var cGC=function(lIC,oHC,aJC,gg){
var eLC=_v()
_(aJC,eLC)
if(_oz(z,5,lIC,oHC,gg)){eLC.wxVkey=1
}
eLC.wxXCkey=1
return aJC
}
oFC.wxXCkey=2
_2z(z,3,cGC,fCC,oBC,gg,oFC,'item','index','content-{{index}}')
return cDC
}
o0B.wxXCkey=2
_2z(z,1,xAC,e,s,gg,o0B,'block','index','block-{{index}}')
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx9_10()
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx9_11()
var xOC=_v()
_(r,xOC)
if(_oz(z,0,e,s,gg)){xOC.wxVkey=1
var oPC=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var fQC=_n('pay-type-cell')
_rz(z,fQC,'payInfo',3,e,s,gg)
_(oPC,fQC)
_(xOC,oPC)
}
xOC.wxXCkey=1
xOC.wxXCkey=3
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx9_12()
var hSC=_n('view')
_rz(z,hSC,'class',0,e,s,gg)
var oTC=_v()
_(hSC,oTC)
if(_oz(z,1,e,s,gg)){oTC.wxVkey=1
}
var cUC=_n('slot')
_rz(z,cUC,'name',2,e,s,gg)
_(hSC,cUC)
oTC.wxXCkey=1
_(r,hSC)
return r
}
e_[x[11]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx9_13()
var lWC=_v()
_(r,lWC)
if(_oz(z,0,e,s,gg)){lWC.wxVkey=1
var aXC=_n('view')
_rz(z,aXC,'class',1,e,s,gg)
var x3C=_mz(z,'cashier-order-fee',['alreadySucceed',2,'bind:updateresult',1,'orderData',2],[],e,s,gg)
_(aXC,x3C)
var o4C=_mz(z,'pay-type',['payInfo',5,'selected',1],[],e,s,gg)
_(aXC,o4C)
var tYC=_v()
_(aXC,tYC)
if(_oz(z,7,e,s,gg)){tYC.wxVkey=1
var f5C=_mz(z,'ecny-pay-type',['payInfo',8,'selected',1],[],e,s,gg)
_(tYC,f5C)
}
var eZC=_v()
_(aXC,eZC)
if(_oz(z,10,e,s,gg)){eZC.wxVkey=1
var c6C=_mz(z,'credit-pay-type',['payInfo',11,'selected',1],[],e,s,gg)
_(eZC,c6C)
}
var b1C=_v()
_(aXC,b1C)
if(_oz(z,13,e,s,gg)){b1C.wxVkey=1
var h7C=_mz(z,'mt-pay-type',['payInfo',14,'selected',1],[],e,s,gg)
_(b1C,h7C)
}
var o8C=_mz(z,'bonus-pay-type',['bonus',16,'selectedPayType',1],[],e,s,gg)
_(aXC,o8C)
var o2C=_v()
_(aXC,o2C)
if(_oz(z,18,e,s,gg)){o2C.wxVkey=1
var c9C=_n('view')
_rz(z,c9C,'class',19,e,s,gg)
var o0C=_v()
_(c9C,o0C)
if(_oz(z,20,e,s,gg)){o0C.wxVkey=1
var aBD=_mz(z,'ecny-wallet',['bind:closeECNYWallet',21,'bind:setECNYOrderInfo',1,'bind:setSelectedBank',2,'bind:showPassVerify',3,'ecnyWalletInfo',4,'originalFee',5,'showECNYWallet',6],[],e,s,gg)
_(o0C,aBD)
}
var lAD=_v()
_(c9C,lAD)
if(_oz(z,28,e,s,gg)){lAD.wxVkey=1
var tCD=_mz(z,'pass-verify',['bankLength',29,'bind:closePassVerify',1,'bind:showECNYWallet',2,'bind:verifySuccess',3,'cashdeskInfo',4,'ecnyOrderInfo',5,'finalFee',6,'originalFee',7,'payType',8,'selectedBank',9,'showPassVerify',10,'transInfo',11],[],e,s,gg)
_(lAD,tCD)
}
o0C.wxXCkey=1
o0C.wxXCkey=3
lAD.wxXCkey=1
lAD.wxXCkey=3
_(o2C,c9C)
}
tYC.wxXCkey=1
tYC.wxXCkey=3
eZC.wxXCkey=1
eZC.wxXCkey=3
b1C.wxXCkey=1
b1C.wxXCkey=3
o2C.wxXCkey=1
o2C.wxXCkey=3
_(lWC,aXC)
}
lWC.wxXCkey=1
lWC.wxXCkey=3
return r
}
e_[x[12]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx9_14()
return r
}
e_[x[13]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx9_15()
var oFD=_n('view')
_rz(z,oFD,'class',0,e,s,gg)
var xGD=_v()
_(oFD,xGD)
if(_oz(z,1,e,s,gg)){xGD.wxVkey=1
}
var oHD=_v()
_(oFD,oHD)
if(_oz(z,2,e,s,gg)){oHD.wxVkey=1
}
var fID=_v()
_(oFD,fID)
if(_oz(z,3,e,s,gg)){fID.wxVkey=1
}
xGD.wxXCkey=1
oHD.wxXCkey=1
fID.wxXCkey=1
_(r,oFD)
return r
}
e_[x[14]]={f:m14,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['packages/finance-pay/pages/cashier/components/bonus-pay-type/index.json'] = {"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/finance-pay/pages/cashier/components/bonus-pay-type/index.wxml'] = [$gwx9, './packages/finance-pay/pages/cashier/components/bonus-pay-type/index.wxml'];else __wxAppCode__['packages/finance-pay/pages/cashier/components/bonus-pay-type/index.wxml'] = $gwx9( './packages/finance-pay/pages/cashier/components/bonus-pay-type/index.wxml' );
		__wxAppCode__['packages/finance-pay/pages/cashier/components/cashier-order-fee/index.json'] = {"usingComponents":{"pay-order-info":"../pay-order-info/index","suspend-menu":"../suspend-menu/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/finance-pay/pages/cashier/components/cashier-order-fee/index.wxml'] = [$gwx9, './packages/finance-pay/pages/cashier/components/cashier-order-fee/index.wxml'];else __wxAppCode__['packages/finance-pay/pages/cashier/components/cashier-order-fee/index.wxml'] = $gwx9( './packages/finance-pay/pages/cashier/components/cashier-order-fee/index.wxml' );
		__wxAppCode__['packages/finance-pay/pages/cashier/components/credit-pay-type/index.json'] = {"usingComponents":{"pay-type-cell":"../pay-type-cell/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/finance-pay/pages/cashier/components/credit-pay-type/index.wxml'] = [$gwx9, './packages/finance-pay/pages/cashier/components/credit-pay-type/index.wxml'];else __wxAppCode__['packages/finance-pay/pages/cashier/components/credit-pay-type/index.wxml'] = $gwx9( './packages/finance-pay/pages/cashier/components/credit-pay-type/index.wxml' );
		__wxAppCode__['packages/finance-pay/pages/cashier/components/ecny-pay-type/index.json'] = {"usingComponents":{"pay-type-cell":"../pay-type-cell/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/finance-pay/pages/cashier/components/ecny-pay-type/index.wxml'] = [$gwx9, './packages/finance-pay/pages/cashier/components/ecny-pay-type/index.wxml'];else __wxAppCode__['packages/finance-pay/pages/cashier/components/ecny-pay-type/index.wxml'] = $gwx9( './packages/finance-pay/pages/cashier/components/ecny-pay-type/index.wxml' );
		__wxAppCode__['packages/finance-pay/pages/cashier/components/ecny-wallet/index.json'] = {"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/finance-pay/pages/cashier/components/ecny-wallet/index.wxml'] = [$gwx9, './packages/finance-pay/pages/cashier/components/ecny-wallet/index.wxml'];else __wxAppCode__['packages/finance-pay/pages/cashier/components/ecny-wallet/index.wxml'] = $gwx9( './packages/finance-pay/pages/cashier/components/ecny-wallet/index.wxml' );
		__wxAppCode__['packages/finance-pay/pages/cashier/components/mt-pay-type/index.json'] = {"usingComponents":{"pay-type-cell":"../pay-type-cell/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/finance-pay/pages/cashier/components/mt-pay-type/index.wxml'] = [$gwx9, './packages/finance-pay/pages/cashier/components/mt-pay-type/index.wxml'];else __wxAppCode__['packages/finance-pay/pages/cashier/components/mt-pay-type/index.wxml'] = $gwx9( './packages/finance-pay/pages/cashier/components/mt-pay-type/index.wxml' );
		__wxAppCode__['packages/finance-pay/pages/cashier/components/pass-mt-pay/index.json'] = {"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/finance-pay/pages/cashier/components/pass-mt-pay/index.wxml'] = [$gwx9, './packages/finance-pay/pages/cashier/components/pass-mt-pay/index.wxml'];else __wxAppCode__['packages/finance-pay/pages/cashier/components/pass-mt-pay/index.wxml'] = $gwx9( './packages/finance-pay/pages/cashier/components/pass-mt-pay/index.wxml' );
		__wxAppCode__['packages/finance-pay/pages/cashier/components/pass-verify/index.json'] = {"usingComponents":{"pass-mt-pay":"../pass-mt-pay/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/finance-pay/pages/cashier/components/pass-verify/index.wxml'] = [$gwx9, './packages/finance-pay/pages/cashier/components/pass-verify/index.wxml'];else __wxAppCode__['packages/finance-pay/pages/cashier/components/pass-verify/index.wxml'] = $gwx9( './packages/finance-pay/pages/cashier/components/pass-verify/index.wxml' );
		__wxAppCode__['packages/finance-pay/pages/cashier/components/pay-order-info/index.json'] = {"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/finance-pay/pages/cashier/components/pay-order-info/index.wxml'] = [$gwx9, './packages/finance-pay/pages/cashier/components/pay-order-info/index.wxml'];else __wxAppCode__['packages/finance-pay/pages/cashier/components/pay-order-info/index.wxml'] = $gwx9( './packages/finance-pay/pages/cashier/components/pay-order-info/index.wxml' );
		__wxAppCode__['packages/finance-pay/pages/cashier/components/pay-type-cell/index.json'] = {"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/finance-pay/pages/cashier/components/pay-type-cell/index.wxml'] = [$gwx9, './packages/finance-pay/pages/cashier/components/pay-type-cell/index.wxml'];else __wxAppCode__['packages/finance-pay/pages/cashier/components/pay-type-cell/index.wxml'] = $gwx9( './packages/finance-pay/pages/cashier/components/pay-type-cell/index.wxml' );
		__wxAppCode__['packages/finance-pay/pages/cashier/components/pay-type/index.json'] = {"usingComponents":{"pay-type-cell":"../pay-type-cell/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/finance-pay/pages/cashier/components/pay-type/index.wxml'] = [$gwx9, './packages/finance-pay/pages/cashier/components/pay-type/index.wxml'];else __wxAppCode__['packages/finance-pay/pages/cashier/components/pay-type/index.wxml'] = $gwx9( './packages/finance-pay/pages/cashier/components/pay-type/index.wxml' );
		__wxAppCode__['packages/finance-pay/pages/cashier/components/suspend-menu/index.json'] = {"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/finance-pay/pages/cashier/components/suspend-menu/index.wxml'] = [$gwx9, './packages/finance-pay/pages/cashier/components/suspend-menu/index.wxml'];else __wxAppCode__['packages/finance-pay/pages/cashier/components/suspend-menu/index.wxml'] = $gwx9( './packages/finance-pay/pages/cashier/components/suspend-menu/index.wxml' );
		__wxAppCode__['packages/finance-pay/pages/cashier/index.json'] = {"navigationBarBackgroundColor":"#f5f5f5","backgroundColorBottom":"#f5f5f5","backgroundColorTop":"#f5f5f5","navigationBarTextStyle":"black","navigationBarTitleText":"支付订单","usingComponents":{"cashier-order-fee":"./components/cashier-order-fee/index","pay-type":"./components/pay-type/index","ecny-pay-type":"./components/ecny-pay-type/index","credit-pay-type":"./components/credit-pay-type/index","mt-pay-type":"./components/mt-pay-type/index","pay-type-cell":"./components/pay-type-cell/index","bonus-pay-type":"./components/bonus-pay-type/index","ecny-wallet":"./components/ecny-wallet/index","pass-verify":"./components/pass-verify/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/finance-pay/pages/cashier/index.wxml'] = [$gwx9, './packages/finance-pay/pages/cashier/index.wxml'];else __wxAppCode__['packages/finance-pay/pages/cashier/index.wxml'] = $gwx9( './packages/finance-pay/pages/cashier/index.wxml' );
		__wxAppCode__['packages/finance-pay/pages/h5/index.json'] = {"navigationBarBackgroundColor":"#f5f5f5","backgroundColorBottom":"#f5f5f5","backgroundColorTop":"#f5f5f5","navigationBarTextStyle":"black","usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/finance-pay/pages/h5/index.wxml'] = [$gwx9, './packages/finance-pay/pages/h5/index.wxml'];else __wxAppCode__['packages/finance-pay/pages/h5/index.wxml'] = $gwx9( './packages/finance-pay/pages/h5/index.wxml' );
		__wxAppCode__['packages/finance-pay/pages/promotion/index.json'] = {"navigationBarBackgroundColor":"#f5f5f5","backgroundColorBottom":"#f5f5f5","backgroundColorTop":"#f5f5f5","navigationBarTextStyle":"black","usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/finance-pay/pages/promotion/index.wxml'] = [$gwx9, './packages/finance-pay/pages/promotion/index.wxml'];else __wxAppCode__['packages/finance-pay/pages/promotion/index.wxml'] = $gwx9( './packages/finance-pay/pages/promotion/index.wxml' );
	
	define("packages/finance-pay/business/common-callback.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.CommonErrorLevel=void 0,exports.backMiniprogram=m,exports.backOtherMiniprogram=f,exports.callbackSDKPay=function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!s.financePay||!s.financePay.callbackSDKPay)return;s.financePay.callbackSDKPay(r,e(e({},o),{},{tradeNo:t.default.tradeno}))},exports.handleCommonError=function(r){var e=r.code,o=r.level,t=r.message;if(!o){var i=function(r){var e=new a.default("0",l.TOAST,"网络异常，请稍后重试");return(0,c.reportDetailJsError)("[js]页面内异常",{formatObj:n.default.formatError(r)},"error"),e}(r);e=i.code,o=i.level,t=i.message}var s=t;5!==o&&(s+="(".concat(e,")"));switch(o){case l.TOAST:wx.showToast({icon:"none",title:s});break;case l.MODAL_EXIT:case l.EXIT:wx.showModal({title:"提示",content:s,showCancel:!1,confirmText:"知道了",confirmColor:"#222222",success:function(r){r.confirm&&m()}});break;case l.MODAL:wx.showModal({content:s,showCancel:!1,confirmText:"知道了",confirmColor:"#222222",success:function(r){r.confirm&&console.log("用户点击知道了")}})}},exports.redirectToCurrMiniprogram=function(r){wx.redirectTo({url:r,success:function(){console.log("跳转成功")},fail:function(r){(0,c.reportDetailJsError)("收银台 redirectTo 跳转失败",{error:r},"error")}})},exports.setResultStorageSync=function(r){try{var e=t.default.merchantQueryParams.extParam,a=e?JSON.parse(e):"",i=a&&a.orderId,s=i?"".concat(i,"_").concat(r):r;wx.setStorageSync(u,JSON.stringify(o({},t.default.tradeno,s)))}catch(e){(0,c.reportDetailJsError)("setStorageSync 方法异常",{error:e,formatObj:n.default.formatError(e),key:t.default.tradeno,value:r})}};var e=require("../../../@babel/runtime/helpers/objectSpread2"),o=require("../../../@babel/runtime/helpers/defineProperty"),t=r(require("../common/env")),a=r(require("./common-error")),n=r(require("../common/util")),i=r(require("../common/constants")),c=require("../common/monitor"),s=getApp(),l=exports.CommonErrorLevel={TOAST:1,MODAL_EXIT:2,MODAL:3,EXIT:4,INLINE:5,REFRESH:6},u=i.default.FINANCE_PAY_RESULT;function f(r,e){wx.switchTab({url:"/index/pages/mt/mt",fail:function(r){(0,c.reportDetailJsError)("收银台 switchTab 跳转失败",{error:r,payStatus:e},"error")}}),wx.navigateBackMiniProgram({extraData:{tradeno:r,isPayed:e},fail:function(r){(0,c.reportDetailJsError)("收银台 navigateBackMiniProgram 跳转失败",{error:r,payStatus:e},"error")}})}function m(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:function(){};t.default.isSameMiniprogram?wx.navigateBack({delta:1,success:r}):f(t.default.tradeno,!1)} 
 			}); 
		define("packages/finance-pay/business/common-error.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../@babel/runtime/helpers/createClass"),r=require("../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../@babel/runtime/helpers/possibleConstructorReturn"),n=require("../../../@babel/runtime/helpers/getPrototypeOf"),u=require("../../../@babel/runtime/helpers/inherits");var o=function(o){function l(e,u,o){var c;return r(this,l),(c=function(e,r,u){return r=n(r),t(e,function(){if("undefined"==typeof Reflect||!Reflect.construct)return!1;if(Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(e){return!1}}()?Reflect.construct(r,u||[],n(e).constructor):r.apply(e,u))}(this,l,[o])).name="CommonError",c.code="0",c.level=1,c.code=e,c.level=u,c}return u(l,o),e(l)}(require("../../../@babel/runtime/helpers/wrapNativeSuper")(Error));exports.default=o; 
 			}); 
		define("packages/finance-pay/business/encrypt.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.encrypt=void 0;var r=require("../../../@babel/runtime/helpers/objectSpread2"),a=e(require("../common/constants")),t=e(require("../common/env")),n=e(require("../common/sm2/index"));exports.encrypt=function(e){var c=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],d=["pay_password","verify_type","auth_json","auth_json_signature"];c.length&&(d=c);var f=[],o=r({},e),i="";i=t.default.envRuntime===a.default.ENV_RUNTIME.test?"04a78b0cd259f77265c2cddda7a5f2088e90056df661e1620db12b575372e91e60b8d3326a4e6e8bf3dde9309624aa335257374f7e03f680f98e7f99296c2dc711":"044232533174f048e3ae6e6dc86ae8aa93720a5c12151863c1200499fa1a4bdbf78ff3c97b77168d66b61ae81a937df416554ec3e82cbc305c83a961ca970bfc2c";var u=1;for(var s in o)o.hasOwnProperty(s)&&""!==o[s]&&-1!==d.indexOf(s)&&(o[s]="04".concat(n.default.doEncrypt(o[s].toString(),i,u)),f.push(s));return f.length?r(r({},o),{},{encrypt_params:JSON.stringify(f),encrypt_type:3}):r({},o)}; 
 			}); 
		define("packages/finance-pay/business/subscribe.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.subscribeHandler=function(e,t){if(!e)return void console.error("不存在callback::");var u=r.default.tmplIds;if(!u||0===u.length)return void e(t);u&&u.length>3&&(u=u.slice(0,3));var i={};wx.requestSubscribeMessage({tmplIds:u,success:function(e){i.status="success",i.subscribeMessageSuccess=e},fail:function(e){i.status="fail",i.subscribeMessageFail=e},complete:function(u){i.subscribeMessageComplete=u,r.default.setSubscribeMessage(i),e(s(s({},t),{},{subscribeMessage:i}))}})};var s=require("../../../@babel/runtime/helpers/objectSpread2"),r=e(require("../common/env")); 
 			}); 
		define("packages/finance-pay/common/ajax.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var r=e(require("./util")),t=e(require("../business/common-error")),a=require("../business/common-callback"),o=require("../common/monitor"),i="ajax_business_error_callback",s="ajax_wx_fail_callback";exports.default=function(e,n){return new Promise((function(c,u){wx.showLoading({title:"加载中"}),wx.request({url:e,data:n,header:{"Content-Type":"application/x-www-form-urlencoded"},method:"POST",timeout:2e4,success:function(s){if(wx.hideLoading(),200===s.statusCode){var l=r.default.getProp(s,["data","status"],""),d=r.default.getProp(s,["data","data"],{}),f=r.default.getProp(s,["data","error"],{});if("success"===l)c(d);else{var m=f.code,p=void 0===m?0:m,g=f.message,v=void 0===g?"默认异常":g;(0,o.reportDetailAjaxError)("[server_api_业务报错]".concat(e,"-").concat(v,"(").concat(p,")"),{data:n,error:f},"info"),(0,o.reportMetric)(i,{message:"".concat(v,"(").concat(p,")")}),u(f)}}else{var x=new t.default("0",a.CommonErrorLevel.TOAST,"".concat(s.statusCode,"-").concat(s.errMsg));(0,o.reportDetailAjaxError)("[server_api_http 非 200 请求]".concat(e),{data:n,error:x,message:x&&x.toString()},"info"),u(x)}},fail:function(i){var c=new t.default("0",a.CommonErrorLevel.TOAST,i.errMsg);(0,o.reportDetailAjaxError)("[server_api_fail回调]".concat(e.split("?")[0]),{data:n,error:c,message:c&&c.toString(),formatObj:r.default.formatError(i)}),(0,o.reportMetric)(s,{message:c&&c.toString()}),u(c)},complete:function(){wx.hideLoading()}})}))}; 
 			}); 
		define("packages/finance-pay/common/analytics.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../../@babel/runtime/helpers/objectSpread2"),r=e(require("./env")),t={category:"pay"},o=function(){var e=getApp();return e&&e.lx},n=function(){return{tradeno:r.default.tradeno,from:r.default.merchantQueryParams.from,app_id:r.default.merchantQueryParams.callbackAppId,app:r.default.staticData.nb_app,source:r.default.staticData.nb_source}};module.exports={systemCheck:function(e){var n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},u=o();u&&u.systemCheck(e,a(a({},r.default.commonParams),n),t)},pageView:function(e){var r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},u=o();u&&u.pageView(e,a(a({},n()),{},{custom:r}),t)},moduleView:function(e){var r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},u=o();u&&u.moduleView(e,a(a({},n()),r),t)},moduleClick:function(e){var u=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},i=o();i&&i.moduleClick(e,a(a(a({},n()),u),{},{technology_log_version:r.default.commonParams.nb_version,priority:"normal"}),t)}}; 
 			}); 
		define("packages/finance-pay/common/constants.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../@babel/runtime/helpers/objectSpread2");exports.default=e(e(e({},{WX_JSPAY:"wxjspay",ECNY_PAY:"dcep",MT_BACKUP_PAY:"mtbackuppay",CREDIT_PAY:"creditpay",SHOW_MTPAY_EVENT:"finance-pay-show-mtpay",DATA_SWITCH_EVENT:"finance-pay-data-switch",DISABLED_BONUS_EVENT:"finance-pay-disabled-bonus",CHANGE_PAY_TYPE:"finance-pay-change-pay-type",ON_HIDE_EVENT:"finance-pay-on-hide",SHOW_MTPAY_PASSWORD_VERIFY_EVENT:"finance-pay-show-mtpay-password",FINANCE_PAY_RESULT:"FINANCE_PAY_RESULT",ON_ORDER_SUCCESS_EVENT:"ON_ORDER_SUCCESS_EVENT",COMMON_TTI_POINT:20}),{STORAGE_RESULT:{default:"default",success:"success",fail:"fail",cancel:"cancel"},TTI_POINTS:{wxde8ac0a21135c07d:21,wx77af438b3505c00e:22},CASHIER_TYPE_FOR_BUSINESS:{preposedCashier:"preposed-cashier",standardMiniprogramCashier:"standard-miniprogram-cashier",standardH5Cashier:"standard-h5-cashier"},PAY_TYPE_FOR_BUSINESS:{wx:"wxpay",mt:"mtpay"},ENV_RUNTIME:{test:"test",staging:"staging",production:"production"},PAY_TYPE_STATUS:{normal:0,weak:1,unstable:2,exceedLimit:4},VERIFY_PARAMS:{verify_type:1,verifyNo:402,partnerid:404,risk_partnerid:404,scene:628},FIND_PASSWORD_PARAMS:{riskScene:611,scene:416},VERIFY_TYPE:{password:1,dynamicNoPassword:8}}),{},{cashierTypeForBusiness:{preposedCashier:"preposed-cashier",standardMiniprogramCashier:"standard-miniprogram-cashier",standardH5Cashier:"standard-h5-cashier",exceptionCashier:"exception-cashier"},payTypeForBusiness:{wx:"wxpay",mt:"mtpay"},payResult:{default:"default",success:"success",fail:"fail",cancel:"cancel"},envRuntime:{test:"test",staging:"staging",production:"production"}}); 
 			}); 
		define("packages/finance-pay/common/env.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/classCallCheck"),s=require("../../../@babel/runtime/helpers/createClass"),i=new(function(){function i(){t(this,i),this.tradeno="",this.payToken="",this.envRuntime="",this.swimlane="",this.orderNo="",this.verifyToken="",this.promotion={},this.tmplIds=[],this.payResultInfo=[],this.subscribeMessage={},this.isSameMiniprogram=!1,this.payMemberId={},this.fromSDK="0",this.staticData={nb_platform:"touch",nb_platform_risk:"touch",nb_container:"miniprogram",nb_source:"miniprogram",nb_app:"weixin"},this.merchantQueryParams={callbackAppId:"",callbackPath:"",from:"",extParam:"",callbackType:"redirectTo",h5Scheme:"/index/pages/h5/h5?weburl=",rootPath:""},this.commonParams={source:"miniprogram",token:"",userid:"",openid:"",app_id:"",nb_appversion:"0.0.0",nb_uuid:"empty_miniprogram",nb_location:"0_0",nb_ci:0,wxSDKVersion:"",pay_success_url:"https://i.meituan.com?placeholder=financepay",nb_version:"6.2.0",sdkVersion:"4.1.7",outer_business_data:""},this.queryUrlParams={}}return s(i,[{key:"setTradeNo",value:function(e){this.tradeno=e}},{key:"setCommonParams",value:function(t){this.commonParams=e(e({},this.commonParams),t)}},{key:"setQueryUrlParams",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.queryUrlParams=e}},{key:"setEnvRuntime",value:function(e){this.envRuntime=e}},{key:"setOrderNo",value:function(e){this.orderNo=e}},{key:"setPayToken",value:function(e){this.payToken=e}},{key:"setVerifyToken",value:function(e){this.verifyToken=e}},{key:"setTmplIds",value:function(e){this.tmplIds=e}},{key:"setPromotion",value:function(e){this.promotion=e}},{key:"setPayResultInfo",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",s=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};this.payResultInfo={payResultStatus:e,resultSouceType:t,errorMessage:s}}},{key:"setSubscribeMessage",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.subscribeMessage=e}},{key:"setIsSameMiniprogram",value:function(e){this.isSameMiniprogram=e}},{key:"setPayMemberId",value:function(e){this.payMemberId=e}},{key:"setFromSDK",value:function(e){this.fromSDK=e}},{key:"setMerchantQueryParams",value:function(t){this.merchantQueryParams=e(e({},this.merchantQueryParams),t)}},{key:"setSwimlane",value:function(e){this.swimlane=e}}]),i}());exports.default=i; 
 			}); 
		define("packages/finance-pay/common/initialize.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.init=exports.h5Init=void 0;var t=require("./monitor"),r=e(require("./env")),n=e(require("./constants")),i=function(e){var r,n=(r=getCurrentPages())[r.length-1].route||"";return console.log(">>>> [initalize] <<<<",n,n.indexOf("/cashier/index")),n.indexOf("/cashier/index")>-1&&(0,t.reportDetailJsError)("[initalize]business params ".concat(n),{options:e}),e.sdkVersion?e:function(e){var t={};return Object.keys(e).forEach((function(r){t[r]=decodeURIComponent(e[r])})),t}(e)};exports.init=function(e){!function(e){var t=(e.app||getApp()).globalData.userId,n=i(e),o=n.tradeno,a=void 0===o?"":o,u=n.from,s=n.callback_app_id;r.default.setQueryUrlParams(n),r.default.setTradeNo(a),r.default.setCommonParams({tradeno:a||"",from:u,userid:t,app_id:s})}(e),(0,t.owlStart)(e.runtime===n.default.envRuntime.test)},exports.h5Init=function(e){(0,t.owlStart)(e.runtime===n.default.envRuntime.test)}; 
 			}); 
		define("packages/finance-pay/common/mitt.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e,t={all:e=e||new Map,on:function(t,n){var i=e.get(t);i?i.push(n):e.set(t,[n])},off:function(t,n){var i=e.get(t);i&&(n?i.splice(i.indexOf(n)>>>0,1):e.set(t,[]))},emit:function(t,n){var i=e.get(t);i&&i.slice().map((function(e){e(n)})),(i=e.get("*"))&&i.slice().map((function(e){e(t,n)}))}};exports.default=t; 
 			}); 
		define("packages/finance-pay/common/monitor.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.reportSpeed=exports.reportPoint=exports.reportPageLoad=exports.reportMetric=exports.reportDetailResourceError=exports.reportDetailJsError=exports.reportDetailError=exports.reportDetailAjaxError=exports.pushError=exports.owlStart=void 0;var e,o,t,a,n,p=require("../../../@babel/runtime/helpers/objectSpread2"),i=r(require("./env")),s=(exports.owlStart=function(){var r=!(arguments.length>0&&void 0!==arguments[0])||arguments[0];try{var t={project:"com.sankuai.fspfepayresource.finance.pay",devMode:r,page:{sample:1,auto:!1},resource:{sample:1,errSample:1},onErrorPush:function(r){return r.updateTags(p({},s()))}},a=getApp(),n=a&&a.owl;o=new n.OWL(t),e=o&&o.newMetric(),o&&o.resetPv()}catch(r){console.error(r)}},function(){return{fromSDK:i.default.fromSDK,tradeno:i.default.tradeno,from:i.default.merchantQueryParams.from,app_id:i.default.merchantQueryParams.callbackAppId,app:i.default.staticData.nb_app,source:i.default.staticData.nb_source,userid:i.default.commonParams.userid,nbVersion:i.default.commonParams.nb_version,sdkVersion:i.default.commonParams.sdkVersion}}),c=exports.pushError=function(r){o&&o.error.pushError(r,!0)},u=exports.reportDetailError=function(r,e,o,t){if("function"==typeof c)try{e&&e.options&&e.options.app&&delete e.options.app,c({content:""+JSON.stringify(e),category:o,sec_category:r,level:t})}catch(r){try{c({content:""+r.stack,category:"jsError",sec_category:"monitor reportDetailError 函数出现异常",level:"error"})}catch(r){}}},l=(exports.reportDetailJsError=function(r,e){var o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"info";u(r,e,"jsError",o)},exports.reportDetailAjaxError=function(r,e){var o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"error";u(r,e,"ajaxError",o)},exports.reportDetailResourceError=function(r,e){var o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"info";u(r,e,"resourceError",o)},t=1e3,a=function(){e.report(),e.clearMetric()},n=null,function(){var r=this,e=arguments;clearTimeout(n),n=setTimeout((function(){a.apply(r,e)}),t)});exports.reportMetric=function(r){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},a=arguments.length>2&&void 0!==arguments[2]?arguments[2]:1;e||(e=o&&o.newMetric()),e&&"string"==typeof r&&(e.setTags(p(p({},s()),t)),e.setMetric(r,a),l())},exports.reportPageLoad=function(){if(o)try{o.pageSpeed.pageLoad()}catch(r){console.log("finance pay page onload error:"+r.stack||r)}},exports.reportPoint=function(r){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:null;if(o){var t={position:r};e&&(t.duration=e),o.pageSpeed.addPoint(t)}},exports.reportSpeed=function(){if(o)try{o.pageSpeed.report()}catch(r){console.log("finance pay page onUnload error:"+r.stack||r)}}; 
 			}); 
		define("packages/finance-pay/common/sm2/asn1.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../../../@babel/runtime/helpers/possibleConstructorReturn"),e=require("../../../../@babel/runtime/helpers/getPrototypeOf"),r=require("../../../../@babel/runtime/helpers/inherits"),n=require("../../../../@babel/runtime/helpers/classCallCheck"),u=require("../../../../@babel/runtime/helpers/createClass");function i(r,n,u){return n=e(n),t(r,function(){if("undefined"==typeof Reflect||!Reflect.construct)return!1;if(Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(t){return!1}}()?Reflect.construct(n,u||[],e(r).constructor):n.apply(r,u))}var s=require("./jsbn").BigInteger;var o=function(){function t(){n(this,t),this.tlv=null,this.t="00",this.l="00",this.v=""}return u(t,[{key:"getEncodedHex",value:function(){return this.tlv||(this.v=this.getValue(),this.l=this.getLength(),this.tlv=this.t+this.l+this.v),this.tlv}},{key:"getLength",value:function(){var t=this.v.length/2,e=t.toString(16);return e.length%2==1&&(e="0"+e),t<128?e:(128+e.length/2).toString(16)+e}},{key:"getValue",value:function(){return""}}]),t}(),l=function(t){function e(t){var r;return n(this,e),(r=i(this,e)).t="02",t&&(r.v=function(t){var e=t.toString(16);if("-"!==e[0])e.length%2==1?e="0"+e:e.match(/^[0-7]/)||(e="00"+e);else{var r=(e=e.substr(1)).length;r%2==1?r+=1:e.match(/^[0-7]/)||(r+=2);for(var n="",u=0;u<r;u++)n+="f";e=(e=(n=new s(n,16)).xor(t).add(s.ONE)).toString(16).replace(/^-/,"")}return e}(t)),r}return r(e,o),u(e,[{key:"getValue",value:function(){return this.v}}]),e}(),c=function(t){function e(t){var r;return n(this,e),(r=i(this,e)).t="30",r.asn1Array=t,r}return r(e,o),u(e,[{key:"getValue",value:function(){return this.v=this.asn1Array.map((function(t){return t.getEncodedHex()})).join(""),this.v}}]),e}();function a(t,e){return+t[e+2]<8?1:128&+t.substr(e+2,2)}function h(t,e){var r=a(t,e),n=t.substr(e+2,2*r);return n?(+n[0]<8?new s(n,16):new s(n.substr(2),16)).intValue():-1}function f(t,e){return e+2*(a(t,e)+1)}module.exports={encodeDer:function(t,e){var r=new l(t),n=new l(e);return new c([r,n]).getEncodedHex()},decodeDer:function(t){var e=f(t,0),r=f(t,e),n=h(t,e),u=t.substr(r,2*n),i=r+u.length,o=f(t,i),l=h(t,i),c=t.substr(o,2*l);return{r:new s(u,16),s:new s(c,16)}}}; 
 			}); 
		define("packages/finance-pay/common/sm2/ec.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../../../@babel/runtime/helpers/classCallCheck"),i=require("../../../../@babel/runtime/helpers/createClass"),e=require("./jsbn").BigInteger,n=new e("3"),s=function(){function e(i,n){t(this,e),this.x=n,this.q=i}return i(e,[{key:"equals",value:function(t){return t===this||this.q.equals(t.q)&&this.x.equals(t.x)}},{key:"toBigInteger",value:function(){return this.x}},{key:"negate",value:function(){return new e(this.q,this.x.negate().mod(this.q))}},{key:"add",value:function(t){return new e(this.q,this.x.add(t.toBigInteger()).mod(this.q))}},{key:"subtract",value:function(t){return new e(this.q,this.x.subtract(t.toBigInteger()).mod(this.q))}},{key:"multiply",value:function(t){return new e(this.q,this.x.multiply(t.toBigInteger()).mod(this.q))}},{key:"divide",value:function(t){return new e(this.q,this.x.multiply(t.toBigInteger().modInverse(this.q)).mod(this.q))}},{key:"square",value:function(){return new e(this.q,this.x.square().mod(this.q))}}]),e}(),u=function(){function s(i,n,u,r){t(this,s),this.curve=i,this.x=n,this.y=u,this.z=null==r?e.ONE:r,this.zinv=null}return i(s,[{key:"getX",value:function(){return null===this.zinv&&(this.zinv=this.z.modInverse(this.curve.q)),this.curve.fromBigInteger(this.x.toBigInteger().multiply(this.zinv).mod(this.curve.q))}},{key:"getY",value:function(){return null===this.zinv&&(this.zinv=this.z.modInverse(this.curve.q)),this.curve.fromBigInteger(this.y.toBigInteger().multiply(this.zinv).mod(this.curve.q))}},{key:"equals",value:function(t){return t===this||(this.isInfinity()?t.isInfinity():t.isInfinity()?this.isInfinity():!!t.y.toBigInteger().multiply(this.z).subtract(this.y.toBigInteger().multiply(t.z)).mod(this.curve.q).equals(e.ZERO)&&t.x.toBigInteger().multiply(this.z).subtract(this.x.toBigInteger().multiply(t.z)).mod(this.curve.q).equals(e.ZERO))}},{key:"isInfinity",value:function(){return null===this.x&&null===this.y||this.z.equals(e.ZERO)&&!this.y.toBigInteger().equals(e.ZERO)}},{key:"negate",value:function(){return new s(this.curve,this.x,this.y.negate(),this.z)}},{key:"add",value:function(t){if(this.isInfinity())return t;if(t.isInfinity())return this;var i=this.x.toBigInteger(),n=this.y.toBigInteger(),u=this.z,r=t.x.toBigInteger(),l=t.y.toBigInteger(),h=t.z,o=this.curve.q,a=i.multiply(h).mod(o),m=r.multiply(u).mod(o),y=a.subtract(m),g=n.multiply(h).mod(o),c=l.multiply(u).mod(o),f=g.subtract(c);if(e.ZERO.equals(y))return e.ZERO.equals(f)?this.twice():this.curve.infinity;var v=a.add(m),q=u.multiply(h).mod(o),d=y.square().mod(o),I=y.multiply(d).mod(o),p=q.multiply(f.square()).subtract(v.multiply(d)).mod(o),B=y.multiply(p).mod(o),b=f.multiply(d.multiply(a).subtract(p)).subtract(g.multiply(I)).mod(o),x=I.multiply(q).mod(o);return new s(this.curve,this.curve.fromBigInteger(B),this.curve.fromBigInteger(b),x)}},{key:"twice",value:function(){if(this.isInfinity())return this;if(!this.y.toBigInteger().signum())return this.curve.infinity;var t=this.x.toBigInteger(),i=this.y.toBigInteger(),e=this.z,u=this.curve.q,r=this.curve.a.toBigInteger(),l=t.square().multiply(n).add(r.multiply(e.square())).mod(u),h=i.shiftLeft(1).multiply(e).mod(u),o=i.square().mod(u),a=o.multiply(t).multiply(e).mod(u),m=h.square().mod(u),y=l.square().subtract(a.shiftLeft(3)).mod(u),g=h.multiply(y).mod(u),c=l.multiply(a.shiftLeft(2).subtract(y)).subtract(m.shiftLeft(1).multiply(o)).mod(u),f=h.multiply(m).mod(u);return new s(this.curve,this.curve.fromBigInteger(g),this.curve.fromBigInteger(c),f)}},{key:"multiply",value:function(t){if(this.isInfinity())return this;if(!t.signum())return this.curve.infinity;for(var i=t.multiply(n),e=this.negate(),s=this,u=i.bitLength()-2;u>0;u--){s=s.twice();var r=i.testBit(u);r!==t.testBit(u)&&(s=s.add(r?this:e))}return s}}]),s}(),r=function(){function n(i,e,s){t(this,n),this.q=i,this.a=this.fromBigInteger(e),this.b=this.fromBigInteger(s),this.infinity=new u(this,null,null)}return i(n,[{key:"equals",value:function(t){return t===this||this.q.equals(t.q)&&this.a.equals(t.a)&&this.b.equals(t.b)}},{key:"fromBigInteger",value:function(t){return new s(this.q,t)}},{key:"decodePointHex",value:function(t){switch(parseInt(t.substr(0,2),16)){case 0:return this.infinity;case 2:case 3:return null;case 4:case 6:case 7:var i=(t.length-2)/2,n=t.substr(2,i),s=t.substr(i+2,i);return new u(this,this.fromBigInteger(new e(n,16)),this.fromBigInteger(new e(s,16)));default:return null}}}]),n}();module.exports={ECPointFp:u,ECCurveFp:r}; 
 			}); 
		define("packages/finance-pay/common/sm2/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../@babel/runtime/helpers/toConsumableArray"),t=require("./jsbn").BigInteger,r=require("./asn1"),a=r.encodeDer,n=r.decodeDer,o=require("./utils"),i=require("./sm3"),u=o.generateEcparam(),l=u.G,g=u.curve,d=u.n;function s(e,t){var r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"1234567812345678";r=o.utf8ToHex(r);var a=o.leftPad(l.curve.a.toBigInteger().toRadix(16),64),n=o.leftPad(l.curve.b.toBigInteger().toRadix(16),64),u=o.leftPad(l.getX().toBigInteger().toRadix(16),64),g=o.leftPad(l.getY().toBigInteger().toRadix(16),64);t.length>128&&(t=t.substr(2,128));var d=t.substr(0,64),s=t.substr(64,64),y=o.hexToArray(r+a+n+u+g+d+s),c=4*r.length;y.unshift(255&c),y.unshift(c>>8&255);var v=i(y);return o.arrayToHex(i(v.concat(o.hexToArray(e))))}function y(e){var r=l.multiply(new t(e,16));return"04"+o.leftPad(r.getX().toBigInteger().toString(16),64)+o.leftPad(r.getY().toBigInteger().toString(16),64)}function c(){var e=o.generateKeyPairHex(),r=g.decodePointHex(e.publicKey);return e.k=new t(e.privateKey,16),e.x1=r.getX().toBigInteger(),e}module.exports={generateKeyPairHex:o.generateKeyPairHex,doEncrypt:function(r,a){var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:1;r="string"==typeof r?o.hexToArray(o.utf8ToHex(r)):Array.prototype.slice.call(r),a=o.getGlobalCurve().decodePointHex(a);var u=o.generateKeyPairHex(),l=new t(u.privateKey,16),g=u.publicKey;g.length>128&&(g=g.substr(g.length-128));var d=a.multiply(l),s=o.hexToArray(o.leftPad(d.getX().toBigInteger().toRadix(16),64)),y=o.hexToArray(o.leftPad(d.getY().toBigInteger().toRadix(16),64)),c=o.arrayToHex(i([].concat(s,r,y))),v=1,f=0,x=[],h=[].concat(s,y),p=function(){x=i([].concat(e(h),[v>>24&255,v>>16&255,v>>8&255,255&v])),v++,f=0};p();for(var b=0,P=r.length;b<P;b++)f===x.length&&p(),r[b]^=255&x[f++];var T=o.arrayToHex(r);return 0===n?g+T+c:g+c+T},doDecrypt:function(r,a){var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:1,u=arguments.length>3&&void 0!==arguments[3]?arguments[3]:{},l=u.output,g=void 0===l?"string":l;a=new t(a,16);var d=r.substr(128,64),s=r.substr(192);0===n&&(d=r.substr(r.length-64),s=r.substr(128,r.length-128-64));var y=o.hexToArray(s),c=o.getGlobalCurve().decodePointHex("04"+r.substr(0,128)),v=c.multiply(a),f=o.hexToArray(o.leftPad(v.getX().toBigInteger().toRadix(16),64)),x=o.hexToArray(o.leftPad(v.getY().toBigInteger().toRadix(16),64)),h=1,p=0,b=[],P=[].concat(f,x),T=function(){b=i([].concat(e(P),[h>>24&255,h>>16&255,h>>8&255,255&h])),h++,p=0};T();for(var H=0,m=y.length;H<m;H++)p===b.length&&T(),y[H]^=255&b[p++];var I=o.arrayToHex(i([].concat(f,y,x)));return I===d?"array"===g?y:o.arrayToUtf8(y):"array"===g?[]:""},doSignature:function(e,r){var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},i=n.pointPool,u=n.der,l=n.hash,g=n.publicKey,v=n.userId,f="string"==typeof e?o.utf8ToHex(e):o.arrayToHex(e);l&&(f=s(f,g=g||y(r),v));var x=new t(r,16),h=new t(f,16),p=null,b=null,P=null;do{do{var T=void 0;p=(T=i&&i.length?i.pop():c()).k,b=h.add(T.x1).mod(d)}while(b.equals(t.ZERO)||b.add(p).equals(d));P=x.add(t.ONE).modInverse(d).multiply(p.subtract(b.multiply(x))).mod(d)}while(P.equals(t.ZERO));return u?a(b,P):o.leftPad(b.toString(16),64)+o.leftPad(P.toString(16),64)},doVerifySignature:function(e,r,a){var i,u,y=arguments.length>3&&void 0!==arguments[3]?arguments[3]:{},c=y.der,v=y.hash,f=y.userId,x="string"==typeof e?o.utf8ToHex(e):o.arrayToHex(e);if(v&&(x=s(x,a,f)),c){var h=n(r);i=h.r,u=h.s}else i=new t(r.substring(0,64),16),u=new t(r.substring(64),16);var p=g.decodePointHex(a),b=new t(x,16),P=i.add(u).mod(d);if(P.equals(t.ZERO))return!1;var T=l.multiply(u).add(p.multiply(P)),H=b.add(T.getX().toBigInteger()).mod(d);return i.equals(H)},getPoint:c,verifyPublicKey:o.verifyPublicKey}; 
 			}); 
		define("packages/finance-pay/common/sm2/jsbn.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(function(){var t;function i(t,i,o){null!=t&&("number"==typeof t?this.fromNumber(t,i,o):null==i&&"string"!=typeof t?this.fromString(t,256):this.fromString(t,i))}function o(){return new i(null)}var r="undefined"!=typeof navigator;r&&"Microsoft Internet Explorer"==navigator.appName?(i.prototype.am=function(t,i,o,r,s,e){for(var h=32767&i,n=i>>15;--e>=0;){var f=32767&this[t],u=this[t++]>>15,p=n*f+u*h;s=((f=h*f+((32767&p)<<15)+o[r]+(1073741823&s))>>>30)+(p>>>15)+n*u+(s>>>30),o[r++]=1073741823&f}return s},t=30):r&&"Netscape"!=navigator.appName?(i.prototype.am=function(t,i,o,r,s,e){for(;--e>=0;){var h=i*this[t++]+o[r]+s;s=Math.floor(h/67108864),o[r++]=67108863&h}return s},t=26):(i.prototype.am=function(t,i,o,r,s,e){for(var h=16383&i,n=i>>14;--e>=0;){var f=16383&this[t],u=this[t++]>>14,p=n*f+u*h;s=((f=h*f+((16383&p)<<14)+o[r]+s)>>28)+(p>>14)+n*u,o[r++]=268435455&f}return s},t=28),i.prototype.DB=t,i.prototype.DM=(1<<t)-1,i.prototype.DV=1<<t;i.prototype.FV=Math.pow(2,52),i.prototype.F1=52-t,i.prototype.F2=2*t-52;var s,e,h=new Array;for(s="0".charCodeAt(0),e=0;e<=9;++e)h[s++]=e;for(s="a".charCodeAt(0),e=10;e<36;++e)h[s++]=e;for(s="A".charCodeAt(0),e=10;e<36;++e)h[s++]=e;function n(t){return"0123456789abcdefghijklmnopqrstuvwxyz".charAt(t)}function f(t,i){var o=h[t.charCodeAt(i)];return null==o?-1:o}function u(t){var i=o();return i.fromInt(t),i}function p(t){var i,o=1;return 0!=(i=t>>>16)&&(t=i,o+=16),0!=(i=t>>8)&&(t=i,o+=8),0!=(i=t>>4)&&(t=i,o+=4),0!=(i=t>>2)&&(t=i,o+=2),0!=(i=t>>1)&&(t=i,o+=1),o}function a(t){this.m=t}function c(t){this.m=t,this.mp=t.invDigit(),this.mpl=32767&this.mp,this.mph=this.mp>>15,this.um=(1<<t.DB-15)-1,this.mt2=2*t.t}function m(t,i){return t&i}function l(t,i){return t|i}function v(t,i){return t^i}function T(t,i){return t&~i}function y(t){if(0==t)return-1;var i=0;return 0==(65535&t)&&(t>>=16,i+=16),0==(255&t)&&(t>>=8,i+=8),0==(15&t)&&(t>>=4,i+=4),0==(3&t)&&(t>>=2,i+=2),0==(1&t)&&++i,i}function d(t){for(var i=0;0!=t;)t&=t-1,++i;return i}function D(){}function g(t){return t}function b(t){this.r2=o(),this.q3=o(),i.ONE.dlShiftTo(2*t.t,this.r2),this.mu=this.r2.divide(t),this.m=t}a.prototype.convert=function(t){return t.s<0||t.compareTo(this.m)>=0?t.mod(this.m):t},a.prototype.revert=function(t){return t},a.prototype.reduce=function(t){t.divRemTo(this.m,null,t)},a.prototype.mulTo=function(t,i,o){t.multiplyTo(i,o),this.reduce(o)},a.prototype.sqrTo=function(t,i){t.squareTo(i),this.reduce(i)},c.prototype.convert=function(t){var r=o();return t.abs().dlShiftTo(this.m.t,r),r.divRemTo(this.m,null,r),t.s<0&&r.compareTo(i.ZERO)>0&&this.m.subTo(r,r),r},c.prototype.revert=function(t){var i=o();return t.copyTo(i),this.reduce(i),i},c.prototype.reduce=function(t){for(;t.t<=this.mt2;)t[t.t++]=0;for(var i=0;i<this.m.t;++i){var o=32767&t[i],r=o*this.mpl+((o*this.mph+(t[i]>>15)*this.mpl&this.um)<<15)&t.DM;for(t[o=i+this.m.t]+=this.m.am(0,r,t,i,0,this.m.t);t[o]>=t.DV;)t[o]-=t.DV,t[++o]++}t.clamp(),t.drShiftTo(this.m.t,t),t.compareTo(this.m)>=0&&t.subTo(this.m,t)},c.prototype.mulTo=function(t,i,o){t.multiplyTo(i,o),this.reduce(o)},c.prototype.sqrTo=function(t,i){t.squareTo(i),this.reduce(i)},i.prototype.copyTo=function(t){for(var i=this.t-1;i>=0;--i)t[i]=this[i];t.t=this.t,t.s=this.s},i.prototype.fromInt=function(t){this.t=1,this.s=t<0?-1:0,t>0?this[0]=t:t<-1?this[0]=t+this.DV:this.t=0},i.prototype.fromString=function(t,o){var r;if(16==o)r=4;else if(8==o)r=3;else if(256==o)r=8;else if(2==o)r=1;else if(32==o)r=5;else{if(4!=o)return void this.fromRadix(t,o);r=2}this.t=0,this.s=0;for(var s=t.length,e=!1,h=0;--s>=0;){var n=8==r?255&t[s]:f(t,s);n<0?"-"==t.charAt(s)&&(e=!0):(e=!1,0==h?this[this.t++]=n:h+r>this.DB?(this[this.t-1]|=(n&(1<<this.DB-h)-1)<<h,this[this.t++]=n>>this.DB-h):this[this.t-1]|=n<<h,(h+=r)>=this.DB&&(h-=this.DB))}8==r&&0!=(128&t[0])&&(this.s=-1,h>0&&(this[this.t-1]|=(1<<this.DB-h)-1<<h)),this.clamp(),e&&i.ZERO.subTo(this,this)},i.prototype.clamp=function(){for(var t=this.s&this.DM;this.t>0&&this[this.t-1]==t;)--this.t},i.prototype.dlShiftTo=function(t,i){var o;for(o=this.t-1;o>=0;--o)i[o+t]=this[o];for(o=t-1;o>=0;--o)i[o]=0;i.t=this.t+t,i.s=this.s},i.prototype.drShiftTo=function(t,i){for(var o=t;o<this.t;++o)i[o-t]=this[o];i.t=Math.max(this.t-t,0),i.s=this.s},i.prototype.lShiftTo=function(t,i){var o,r=t%this.DB,s=this.DB-r,e=Math.floor(t/this.DB),h=this.s<<r&this.DM;for(o=this.t-1;o>=0;--o)i[o+e+1]=this[o]>>s|h,h=(this[o]&(1<<s)-1)<<r;for(o=e-1;o>=0;--o)i[o]=0;i[e]=h,i.t=this.t+e+1,i.s=this.s,i.clamp()},i.prototype.rShiftTo=function(t,i){i.s=this.s;var o=Math.floor(t/this.DB);if(o>=this.t)i.t=0;else{var r=t%this.DB,s=this.DB-r,e=(1<<r)-1;i[0]=this[o]>>r;for(var h=o+1;h<this.t;++h)i[h-o-1]|=(this[h]&e)<<s,i[h-o]=this[h]>>r;r>0&&(i[this.t-o-1]|=(this.s&e)<<s),i.t=this.t-o,i.clamp()}},i.prototype.subTo=function(t,i){for(var o=0,r=0,s=Math.min(t.t,this.t);o<s;)r+=this[o]-t[o],i[o++]=r&this.DM,r>>=this.DB;if(t.t<this.t){for(r-=t.s;o<this.t;)r+=this[o],i[o++]=r&this.DM,r>>=this.DB;r+=this.s}else{for(r+=this.s;o<t.t;)r-=t[o],i[o++]=r&this.DM,r>>=this.DB;r-=t.s}i.s=r<0?-1:0,r<-1?i[o++]=this.DV+r:r>0&&(i[o++]=r),i.t=o,i.clamp()},i.prototype.multiplyTo=function(t,o){var r=this.abs(),s=t.abs(),e=r.t;for(o.t=e+s.t;--e>=0;)o[e]=0;for(e=0;e<s.t;++e)o[e+r.t]=r.am(0,s[e],o,e,0,r.t);o.s=0,o.clamp(),this.s!=t.s&&i.ZERO.subTo(o,o)},i.prototype.squareTo=function(t){for(var i=this.abs(),o=t.t=2*i.t;--o>=0;)t[o]=0;for(o=0;o<i.t-1;++o){var r=i.am(o,i[o],t,2*o,0,1);(t[o+i.t]+=i.am(o+1,2*i[o],t,2*o+1,r,i.t-o-1))>=i.DV&&(t[o+i.t]-=i.DV,t[o+i.t+1]=1)}t.t>0&&(t[t.t-1]+=i.am(o,i[o],t,2*o,0,1)),t.s=0,t.clamp()},i.prototype.divRemTo=function(t,r,s){var e=t.abs();if(!(e.t<=0)){var h=this.abs();if(h.t<e.t)return null!=r&&r.fromInt(0),void(null!=s&&this.copyTo(s));null==s&&(s=o());var n=o(),f=this.s,u=t.s,a=this.DB-p(e[e.t-1]);a>0?(e.lShiftTo(a,n),h.lShiftTo(a,s)):(e.copyTo(n),h.copyTo(s));var c=n.t,m=n[c-1];if(0!=m){var l=m*(1<<this.F1)+(c>1?n[c-2]>>this.F2:0),v=this.FV/l,T=(1<<this.F1)/l,y=1<<this.F2,d=s.t,D=d-c,g=null==r?o():r;for(n.dlShiftTo(D,g),s.compareTo(g)>=0&&(s[s.t++]=1,s.subTo(g,s)),i.ONE.dlShiftTo(c,g),g.subTo(n,n);n.t<c;)n[n.t++]=0;for(;--D>=0;){var b=s[--d]==m?this.DM:Math.floor(s[d]*v+(s[d-1]+y)*T);if((s[d]+=n.am(0,b,s,D,0,c))<b)for(n.dlShiftTo(D,g),s.subTo(g,s);s[d]<--b;)s.subTo(g,s)}null!=r&&(s.drShiftTo(c,r),f!=u&&i.ZERO.subTo(r,r)),s.t=c,s.clamp(),a>0&&s.rShiftTo(a,s),f<0&&i.ZERO.subTo(s,s)}}},i.prototype.invDigit=function(){if(this.t<1)return 0;var t=this[0];if(0==(1&t))return 0;var i=3&t;return(i=(i=(i=(i=i*(2-(15&t)*i)&15)*(2-(255&t)*i)&255)*(2-((65535&t)*i&65535))&65535)*(2-t*i%this.DV)%this.DV)>0?this.DV-i:-i},i.prototype.isEven=function(){return 0==(this.t>0?1&this[0]:this.s)},i.prototype.exp=function(t,r){if(t>4294967295||t<1)return i.ONE;var s=o(),e=o(),h=r.convert(this),n=p(t)-1;for(h.copyTo(s);--n>=0;)if(r.sqrTo(s,e),(t&1<<n)>0)r.mulTo(e,h,s);else{var f=s;s=e,e=f}return r.revert(s)},i.prototype.toString=function(t){if(this.s<0)return"-"+this.negate().toString(t);var i;if(16==t)i=4;else if(8==t)i=3;else if(2==t)i=1;else if(32==t)i=5;else{if(4!=t)return this.toRadix(t);i=2}var o,r=(1<<i)-1,s=!1,e="",h=this.t,f=this.DB-h*this.DB%i;if(h-- >0)for(f<this.DB&&(o=this[h]>>f)>0&&(s=!0,e=n(o));h>=0;)f<i?(o=(this[h]&(1<<f)-1)<<i-f,o|=this[--h]>>(f+=this.DB-i)):(o=this[h]>>(f-=i)&r,f<=0&&(f+=this.DB,--h)),o>0&&(s=!0),s&&(e+=n(o));return s?e:"0"},i.prototype.negate=function(){var t=o();return i.ZERO.subTo(this,t),t},i.prototype.abs=function(){return this.s<0?this.negate():this},i.prototype.compareTo=function(t){var i=this.s-t.s;if(0!=i)return i;var o=this.t;if(0!=(i=o-t.t))return this.s<0?-i:i;for(;--o>=0;)if(0!=(i=this[o]-t[o]))return i;return 0},i.prototype.bitLength=function(){return this.t<=0?0:this.DB*(this.t-1)+p(this[this.t-1]^this.s&this.DM)},i.prototype.mod=function(t){var r=o();return this.abs().divRemTo(t,null,r),this.s<0&&r.compareTo(i.ZERO)>0&&t.subTo(r,r),r},i.prototype.modPowInt=function(t,i){var o;return o=t<256||i.isEven()?new a(i):new c(i),this.exp(t,o)},i.ZERO=u(0),i.ONE=u(1),D.prototype.convert=g,D.prototype.revert=g,D.prototype.mulTo=function(t,i,o){t.multiplyTo(i,o)},D.prototype.sqrTo=function(t,i){t.squareTo(i)},b.prototype.convert=function(t){if(t.s<0||t.t>2*this.m.t)return t.mod(this.m);if(t.compareTo(this.m)<0)return t;var i=o();return t.copyTo(i),this.reduce(i),i},b.prototype.revert=function(t){return t},b.prototype.reduce=function(t){for(t.drShiftTo(this.m.t-1,this.r2),t.t>this.m.t+1&&(t.t=this.m.t+1,t.clamp()),this.mu.multiplyUpperTo(this.r2,this.m.t+1,this.q3),this.m.multiplyLowerTo(this.q3,this.m.t+1,this.r2);t.compareTo(this.r2)<0;)t.dAddOffset(1,this.m.t+1);for(t.subTo(this.r2,t);t.compareTo(this.m)>=0;)t.subTo(this.m,t)},b.prototype.mulTo=function(t,i,o){t.multiplyTo(i,o),this.reduce(o)},b.prototype.sqrTo=function(t,i){t.squareTo(i),this.reduce(i)};var S,B,w,M=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199,211,223,227,229,233,239,241,251,257,263,269,271,277,281,283,293,307,311,313,317,331,337,347,349,353,359,367,373,379,383,389,397,401,409,419,421,431,433,439,443,449,457,461,463,467,479,487,491,499,503,509,521,523,541,547,557,563,569,571,577,587,593,599,601,607,613,617,619,631,641,643,647,653,659,661,673,677,683,691,701,709,719,727,733,739,743,751,757,761,769,773,787,797,809,811,821,823,827,829,839,853,857,859,863,877,881,883,887,907,911,919,929,937,941,947,953,967,971,977,983,991,997],E=(1<<26)/M[M.length-1];function R(){var t;t=(new Date).getTime(),B[w++]^=255&t,B[w++]^=t>>8&255,B[w++]^=t>>16&255,B[w++]^=t>>24&255,w>=L&&(w-=L)}if(i.prototype.chunkSize=function(t){return Math.floor(Math.LN2*this.DB/Math.log(t))},i.prototype.toRadix=function(t){if(null==t&&(t=10),0==this.signum()||t<2||t>36)return"0";var i=this.chunkSize(t),r=Math.pow(t,i),s=u(r),e=o(),h=o(),n="";for(this.divRemTo(s,e,h);e.signum()>0;)n=(r+h.intValue()).toString(t).substr(1)+n,e.divRemTo(s,e,h);return h.intValue().toString(t)+n},i.prototype.fromRadix=function(t,o){this.fromInt(0),null==o&&(o=10);for(var r=this.chunkSize(o),s=Math.pow(o,r),e=!1,h=0,n=0,u=0;u<t.length;++u){var p=f(t,u);p<0?"-"==t.charAt(u)&&0==this.signum()&&(e=!0):(n=o*n+p,++h>=r&&(this.dMultiply(s),this.dAddOffset(n,0),h=0,n=0))}h>0&&(this.dMultiply(Math.pow(o,h)),this.dAddOffset(n,0)),e&&i.ZERO.subTo(this,this)},i.prototype.fromNumber=function(t,o,r){if("number"==typeof o)if(t<2)this.fromInt(1);else for(this.fromNumber(t,r),this.testBit(t-1)||this.bitwiseTo(i.ONE.shiftLeft(t-1),l,this),this.isEven()&&this.dAddOffset(1,0);!this.isProbablePrime(o);)this.dAddOffset(2,0),this.bitLength()>t&&this.subTo(i.ONE.shiftLeft(t-1),this);else{var s=new Array,e=7&t;s.length=1+(t>>3),o.nextBytes(s),e>0?s[0]&=(1<<e)-1:s[0]=0,this.fromString(s,256)}},i.prototype.bitwiseTo=function(t,i,o){var r,s,e=Math.min(t.t,this.t);for(r=0;r<e;++r)o[r]=i(this[r],t[r]);if(t.t<this.t){for(s=t.s&this.DM,r=e;r<this.t;++r)o[r]=i(this[r],s);o.t=this.t}else{for(s=this.s&this.DM,r=e;r<t.t;++r)o[r]=i(s,t[r]);o.t=t.t}o.s=i(this.s,t.s),o.clamp()},i.prototype.changeBit=function(t,o){var r=i.ONE.shiftLeft(t);return this.bitwiseTo(r,o,r),r},i.prototype.addTo=function(t,i){for(var o=0,r=0,s=Math.min(t.t,this.t);o<s;)r+=this[o]+t[o],i[o++]=r&this.DM,r>>=this.DB;if(t.t<this.t){for(r+=t.s;o<this.t;)r+=this[o],i[o++]=r&this.DM,r>>=this.DB;r+=this.s}else{for(r+=this.s;o<t.t;)r+=t[o],i[o++]=r&this.DM,r>>=this.DB;r+=t.s}i.s=r<0?-1:0,r>0?i[o++]=r:r<-1&&(i[o++]=this.DV+r),i.t=o,i.clamp()},i.prototype.dMultiply=function(t){this[this.t]=this.am(0,t-1,this,0,0,this.t),++this.t,this.clamp()},i.prototype.dAddOffset=function(t,i){if(0!=t){for(;this.t<=i;)this[this.t++]=0;for(this[i]+=t;this[i]>=this.DV;)this[i]-=this.DV,++i>=this.t&&(this[this.t++]=0),++this[i]}},i.prototype.multiplyLowerTo=function(t,i,o){var r,s=Math.min(this.t+t.t,i);for(o.s=0,o.t=s;s>0;)o[--s]=0;for(r=o.t-this.t;s<r;++s)o[s+this.t]=this.am(0,t[s],o,s,0,this.t);for(r=Math.min(t.t,i);s<r;++s)this.am(0,t[s],o,s,0,i-s);o.clamp()},i.prototype.multiplyUpperTo=function(t,i,o){--i;var r=o.t=this.t+t.t-i;for(o.s=0;--r>=0;)o[r]=0;for(r=Math.max(i-this.t,0);r<t.t;++r)o[this.t+r-i]=this.am(i-r,t[r],o,0,0,this.t+r-i);o.clamp(),o.drShiftTo(1,o)},i.prototype.modInt=function(t){if(t<=0)return 0;var i=this.DV%t,o=this.s<0?t-1:0;if(this.t>0)if(0==i)o=this[0]%t;else for(var r=this.t-1;r>=0;--r)o=(i*o+this[r])%t;return o},i.prototype.millerRabin=function(t){var r=this.subtract(i.ONE),s=r.getLowestSetBit();if(s<=0)return!1;var e=r.shiftRight(s);(t=t+1>>1)>M.length&&(t=M.length);for(var h=o(),n=0;n<t;++n){h.fromInt(M[Math.floor(Math.random()*M.length)]);var f=h.modPow(e,this);if(0!=f.compareTo(i.ONE)&&0!=f.compareTo(r)){for(var u=1;u++<s&&0!=f.compareTo(r);)if(0==(f=f.modPowInt(2,this)).compareTo(i.ONE))return!1;if(0!=f.compareTo(r))return!1}}return!0},i.prototype.clone=function(){var t=o();return this.copyTo(t),t},i.prototype.intValue=function(){if(this.s<0){if(1==this.t)return this[0]-this.DV;if(0==this.t)return-1}else{if(1==this.t)return this[0];if(0==this.t)return 0}return(this[1]&(1<<32-this.DB)-1)<<this.DB|this[0]},i.prototype.byteValue=function(){return 0==this.t?this.s:this[0]<<24>>24},i.prototype.shortValue=function(){return 0==this.t?this.s:this[0]<<16>>16},i.prototype.signum=function(){return this.s<0?-1:this.t<=0||1==this.t&&this[0]<=0?0:1},i.prototype.toByteArray=function(){var t=this.t,i=new Array;i[0]=this.s;var o,r=this.DB-t*this.DB%8,s=0;if(t-- >0)for(r<this.DB&&(o=this[t]>>r)!=(this.s&this.DM)>>r&&(i[s++]=o|this.s<<this.DB-r);t>=0;)r<8?(o=(this[t]&(1<<r)-1)<<8-r,o|=this[--t]>>(r+=this.DB-8)):(o=this[t]>>(r-=8)&255,r<=0&&(r+=this.DB,--t)),0!=(128&o)&&(o|=-256),0==s&&(128&this.s)!=(128&o)&&++s,(s>0||o!=this.s)&&(i[s++]=o);return i},i.prototype.equals=function(t){return 0==this.compareTo(t)},i.prototype.min=function(t){return this.compareTo(t)<0?this:t},i.prototype.max=function(t){return this.compareTo(t)>0?this:t},i.prototype.and=function(t){var i=o();return this.bitwiseTo(t,m,i),i},i.prototype.or=function(t){var i=o();return this.bitwiseTo(t,l,i),i},i.prototype.xor=function(t){var i=o();return this.bitwiseTo(t,v,i),i},i.prototype.andNot=function(t){var i=o();return this.bitwiseTo(t,T,i),i},i.prototype.not=function(){for(var t=o(),i=0;i<this.t;++i)t[i]=this.DM&~this[i];return t.t=this.t,t.s=~this.s,t},i.prototype.shiftLeft=function(t){var i=o();return t<0?this.rShiftTo(-t,i):this.lShiftTo(t,i),i},i.prototype.shiftRight=function(t){var i=o();return t<0?this.lShiftTo(-t,i):this.rShiftTo(t,i),i},i.prototype.getLowestSetBit=function(){for(var t=0;t<this.t;++t)if(0!=this[t])return t*this.DB+y(this[t]);return this.s<0?this.t*this.DB:-1},i.prototype.bitCount=function(){for(var t=0,i=this.s&this.DM,o=0;o<this.t;++o)t+=d(this[o]^i);return t},i.prototype.testBit=function(t){var i=Math.floor(t/this.DB);return i>=this.t?0!=this.s:0!=(this[i]&1<<t%this.DB)},i.prototype.setBit=function(t){return this.changeBit(t,l)},i.prototype.clearBit=function(t){return this.changeBit(t,T)},i.prototype.flipBit=function(t){return this.changeBit(t,v)},i.prototype.add=function(t){var i=o();return this.addTo(t,i),i},i.prototype.subtract=function(t){var i=o();return this.subTo(t,i),i},i.prototype.multiply=function(t){var i=o();return this.multiplyTo(t,i),i},i.prototype.divide=function(t){var i=o();return this.divRemTo(t,i,null),i},i.prototype.remainder=function(t){var i=o();return this.divRemTo(t,null,i),i},i.prototype.divideAndRemainder=function(t){var i=o(),r=o();return this.divRemTo(t,i,r),new Array(i,r)},i.prototype.modPow=function(t,i){var r,s,e=t.bitLength(),h=u(1);if(e<=0)return h;r=e<18?1:e<48?3:e<144?4:e<768?5:6,s=e<8?new a(i):i.isEven()?new b(i):new c(i);var n=new Array,f=3,m=r-1,l=(1<<r)-1;if(n[1]=s.convert(this),r>1){var v=o();for(s.sqrTo(n[1],v);f<=l;)n[f]=o(),s.mulTo(v,n[f-2],n[f]),f+=2}var T,y,d=t.t-1,D=!0,g=o();for(e=p(t[d])-1;d>=0;){for(e>=m?T=t[d]>>e-m&l:(T=(t[d]&(1<<e+1)-1)<<m-e,d>0&&(T|=t[d-1]>>this.DB+e-m)),f=r;0==(1&T);)T>>=1,--f;if((e-=f)<0&&(e+=this.DB,--d),D)n[T].copyTo(h),D=!1;else{for(;f>1;)s.sqrTo(h,g),s.sqrTo(g,h),f-=2;f>0?s.sqrTo(h,g):(y=h,h=g,g=y),s.mulTo(g,n[T],h)}for(;d>=0&&0==(t[d]&1<<e);)s.sqrTo(h,g),y=h,h=g,g=y,--e<0&&(e=this.DB-1,--d)}return s.revert(h)},i.prototype.modInverse=function(t){var o=t.isEven();if(this.isEven()&&o||0==t.signum())return i.ZERO;for(var r=t.clone(),s=this.clone(),e=u(1),h=u(0),n=u(0),f=u(1);0!=r.signum();){for(;r.isEven();)r.rShiftTo(1,r),o?(e.isEven()&&h.isEven()||(e.addTo(this,e),h.subTo(t,h)),e.rShiftTo(1,e)):h.isEven()||h.subTo(t,h),h.rShiftTo(1,h);for(;s.isEven();)s.rShiftTo(1,s),o?(n.isEven()&&f.isEven()||(n.addTo(this,n),f.subTo(t,f)),n.rShiftTo(1,n)):f.isEven()||f.subTo(t,f),f.rShiftTo(1,f);r.compareTo(s)>=0?(r.subTo(s,r),o&&e.subTo(n,e),h.subTo(f,h)):(s.subTo(r,s),o&&n.subTo(e,n),f.subTo(h,f))}return 0!=s.compareTo(i.ONE)?i.ZERO:f.compareTo(t)>=0?f.subtract(t):f.signum()<0?(f.addTo(t,f),f.signum()<0?f.add(t):f):f},i.prototype.pow=function(t){return this.exp(t,new D)},i.prototype.gcd=function(t){var i=this.s<0?this.negate():this.clone(),o=t.s<0?t.negate():t.clone();if(i.compareTo(o)<0){var r=i;i=o,o=r}var s=i.getLowestSetBit(),e=o.getLowestSetBit();if(e<0)return i;for(s<e&&(e=s),e>0&&(i.rShiftTo(e,i),o.rShiftTo(e,o));i.signum()>0;)(s=i.getLowestSetBit())>0&&i.rShiftTo(s,i),(s=o.getLowestSetBit())>0&&o.rShiftTo(s,o),i.compareTo(o)>=0?(i.subTo(o,i),i.rShiftTo(1,i)):(o.subTo(i,o),o.rShiftTo(1,o));return e>0&&o.lShiftTo(e,o),o},i.prototype.isProbablePrime=function(t){var i,o=this.abs();if(1==o.t&&o[0]<=M[M.length-1]){for(i=0;i<M.length;++i)if(o[0]==M[i])return!0;return!1}if(o.isEven())return!1;for(i=1;i<M.length;){for(var r=M[i],s=i+1;s<M.length&&r<E;)r*=M[s++];for(r=o.modInt(r);i<s;)if(r%M[i++]==0)return!1}return o.millerRabin(t)},i.prototype.square=function(){var t=o();return this.squareTo(t),t},i.prototype.Barrett=b,null==B){var O;if(B=new Array,w=0,"undefined"!=typeof window&&window.crypto)if(window.crypto.getRandomValues){var A=new Uint8Array(32);for(window.crypto.getRandomValues(A),O=0;O<32;++O)B[w++]=A[O]}else if("Netscape"==navigator.appName&&navigator.appVersion<"5"){var V=window.crypto.random(32);for(O=0;O<V.length;++O)B[w++]=255&V.charCodeAt(O)}for(;w<L;)O=Math.floor(65536*Math.random()),B[w++]=O>>>8,B[w++]=255&O;w=0,R()}function q(){if(null==S){for(R(),(S=new x).init(B),w=0;w<B.length;++w)B[w]=0;w=0}return S.next()}function N(){}function x(){this.i=0,this.j=0,this.S=new Array}N.prototype.nextBytes=function(t){var i;for(i=0;i<t.length;++i)t[i]=q()},x.prototype.init=function(t){var i,o,r;for(i=0;i<256;++i)this.S[i]=i;for(o=0,i=0;i<256;++i)o=o+this.S[i]+t[i%t.length]&255,r=this.S[i],this.S[i]=this.S[o],this.S[o]=r;this.i=0,this.j=0},x.prototype.next=function(){var t;return this.i=this.i+1&255,this.j=this.j+this.S[this.i]&255,t=this.S[this.i],this.S[this.i]=this.S[this.j],this.S[this.j]=t,this.S[t+this.S[this.i]&255]};var L=256;i.SecureRandom=N,i.BigInteger=i,"undefined"!=typeof exports?exports=module.exports=i:(this.BigInteger=i,this.SecureRandom=N)}).call(void 0); 
 			}); 
		define("packages/finance-pay/common/sm2/sm3.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";function r(r,n){for(var t=[],e=~~(n/8),o=n%8,u=0,c=r.length;u<c;u++)t[u]=(r[(u+e)%c]<<o&255)+(r[(u+e+1)%c]>>>8-o&255);return t}function n(r,n){for(var t=[],e=r.length-1;e>=0;e--)t[e]=255&(r[e]^n[e]);return t}function t(r,n){for(var t=[],e=r.length-1;e>=0;e--)t[e]=r[e]&n[e]&255;return t}function e(r,n){for(var t=[],e=r.length-1;e>=0;e--)t[e]=255&(r[e]|n[e]);return t}function o(r,n){for(var t=[],e=0,o=r.length-1;o>=0;o--){var u=r[o]+n[o]+e;u>255?(e=1,t[o]=255&u):(e=0,t[o]=255&u)}return t}function u(t){return n(n(t,r(t,9)),r(t,17))}function c(r,o,u,c){return c>=0&&c<=15?n(n(r,o),u):e(e(t(r,o),t(r,u)),t(o,u))}function a(r,o,u,c){return c>=0&&c<=15?n(n(r,o),u):e(t(r,o),t(function(r){for(var n=[],t=r.length-1;t>=0;t--)n[t]=255&~r[t];return n}(r),u))}function f(t,e){for(var f,i=[],l=[],s=0;s<16;s++){var v=4*s;i.push(e.slice(v,v+4))}for(var h=16;h<68;h++)i.push(n(n((f=n(n(i[h-16],i[h-9]),r(i[h-3],15)),n(n(f,r(f,15)),r(f,23))),r(i[h-13],7)),i[h-6]));for(var g=0;g<64;g++)l.push(n(i[g],i[g+4]));for(var p,b,I,d,m=[121,204,69,25],w=[122,135,157,138],x=t.slice(0,4),y=t.slice(4,8),A=t.slice(8,12),S=t.slice(12,16),j=t.slice(16,20),k=t.slice(20,24),q=t.slice(24,28),z=t.slice(28,32),B=0;B<64;B++){var C=B>=0&&B<=15?m:w;b=n(p=r(o(o(r(x,12),j),r(C,B)),7),r(x,12)),I=o(o(o(c(x,y,A,B),S),b),l[B]),d=o(o(o(a(j,k,q,B),z),p),i[B]),S=A,A=r(y,9),y=x,x=I,z=q,q=r(k,19),k=j,j=u(d)}return n([].concat(x,y,A,S,j,k,q,z),t)}module.exports=function(r){var n=8*r.length,t=n%512;t=t>=448?512-t%448-1:448-t-1;for(var e=new Array((t-7)/8),o=0,u=e.length;o<u;o++)e[o]=0;var c=[];n=n.toString(2);for(var a=7;a>=0;a--)if(n.length>8){var i=n.length-8;c[a]=parseInt(n.substr(i),2),n=n.substr(0,i)}else n.length>0?(c[a]=parseInt(n,2),n=""):c[a]=0;for(var l=[].concat(r,[128],e,c),s=l.length/64,v=[115,128,22,111,73,20,178,185,23,36,66,215,218,138,6,0,169,111,48,188,22,49,56,170,227,141,238,77,176,251,14,78],h=0;h<s;h++){var g=64*h;v=f(v,l.slice(g,g+64))}return v}; 
 			}); 
		define("packages/finance-pay/common/sm2/utils.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var F=require("./jsbn"),e=F.BigInteger,r=F.SecureRandom,n=require("./ec").ECCurveFp,t=new r,o=g(),a=o.curve,u=o.G,i=o.n;function g(){var F=new e("FFFFFFFEFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF00000000FFFFFFFFFFFFFFFF",16),r=new e("FFFFFFFEFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF00000000FFFFFFFFFFFFFFFC",16),t=new e("28E9FA9E9D9F5E344D5A9E4BCF6509A7F39789F515AB8F92DDBCBD414D940E93",16),o=new n(F,r,t),a=o.decodePointHex("0432C4AE2C1F1981195F9904466A39C9948FE30BBFF2660BE1715A4589334C74C7BC3736A2F4F6779C59BDCEE36B692153D0A9877CC62A474002DF32E52139F0A0");return{curve:o,G:a,n:new e("FFFFFFFEFFFFFFFFFFFFFFFFFFFFFFFF7203DF6B21C6052B53BBF40939D54123",16)}}function c(F,e){return F.length>=e?F:new Array(e-F.length+1).join("0")+F}module.exports={getGlobalCurve:function(){return a},generateEcparam:g,generateKeyPairHex:function(F,r,n){var o=(F?new e(F,r,n):new e(i.bitLength(),t)).mod(i.subtract(e.ONE)).add(e.ONE),a=c(o.toString(16),64),g=u.multiply(o);return{privateKey:a,publicKey:"04"+c(g.getX().toBigInteger().toString(16),64)+c(g.getY().toBigInteger().toString(16),64)}},utf8ToHex:function(F){for(var e=(F=unescape(encodeURIComponent(F))).length,r=[],n=0;n<e;n++)r[n>>>2]|=(255&F.charCodeAt(n))<<24-n%4*8;for(var t=[],o=0;o<e;o++){var a=r[o>>>2]>>>24-o%4*8&255;t.push((a>>>4).toString(16)),t.push((15&a).toString(16))}return t.join("")},leftPad:c,arrayToHex:function(F){return F.map((function(F){return 1===(F=F.toString(16)).length?"0"+F:F})).join("")},arrayToUtf8:function(F){for(var e=[],r=0,n=0;n<2*F.length;n+=2)e[n>>>3]|=parseInt(F[r],10)<<24-n%8*4,r++;try{for(var t=[],o=0;o<F.length;o++){var a=e[o>>>2]>>>24-o%4*8&255;t.push(String.fromCharCode(a))}return decodeURIComponent(escape(t.join("")))}catch(F){throw new Error("Malformed UTF-8 data")}},hexToArray:function(F){var e=[],r=F.length;r%2!=0&&(F=c(F,r+1)),r=F.length;for(var n=0;n<r;n+=2)e.push(parseInt(F.substr(n,2),16));return e},verifyPublicKey:function(F){var e=a.decodePointHex(F);if(!e)return!1;var r=e.getX();return e.getY().square().equals(r.multiply(r.square()).add(r.multiply(a.a)).add(a.b))}}; 
 			}); 
		define("packages/finance-pay/common/util.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("../../../@babel/runtime/helpers/createForOfIteratorHelper"),r=require("../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../@babel/runtime/helpers/typeof"),a=require("../../../@babel/runtime/helpers/classCallCheck"),i=require("../../../@babel/runtime/helpers/createClass"),u=e(require("./constants")),l=e(require("./env")),s=function(){function e(){a(this,e)}return i(e,[{key:"getProp",value:function(e,t,r){var n=null==e?void 0:this.getItem(e,t);return void 0===n?r:n}},{key:"getItem",value:function(e,t){for(var r=t.length,n=0;null!=e&&n<r;)e=e[t[n++]];return n&&n===r?e:void 0}},{key:"isObject",value:function(e){return null!==e&&"object"===n(e)}},{key:"isValidObject",value:function(e){return this.isObject(e)&&void 0!==e&&Object.keys(e).length>0}},{key:"formatError",value:function(e){return e&&this.isObject(e)?r({name:e.name||"",message:e.message||""},e):{raw_error:e}}},{key:"stringify",value:function(e){return Object.keys(e).map((function(t){return t+"="+encodeURIComponent(e[t]||"")})).join("&")}},{key:"urlParse",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",r={},n=e.indexOf("?"),a=e.substr(n+1);if(-1!=n){var i,u=a.split("&"),l=t(u);try{for(l.s();!(i=l.n()).done;){var s=i.value,o=s.split("=");r[o[0]]=o[1]}}catch(e){l.e(e)}finally{l.f()}}return r}},{key:"compareVersion",value:function(e,t){if(e===t||!e||!t)return 0;for(var r=e.split("."),n=t.split("."),a=r.length,i=n.length,u=0,l=Math.min(a,i);u<l;u++){var s=parseInt(r[u]),o=parseInt(n[u]);if(isNaN(s)&&(s=0),isNaN(o)&&(o=0),s!==o)return s>o?1:-1}return a>i?1:a<i?-1:0}},{key:"getOrigin",value:function(e){var t="https://npay.meituan.com";if((e=e||l.default.envRuntime)===u.default.ENV_RUNTIME.test){var r=l.default.swimlane?"".concat(l.default.swimlane,"-sl-"):"";t="http://".concat(r,"stable.pay.test.sankuai.com")}else e===u.default.ENV_RUNTIME.staging&&(t="https://stable-pay.st.meituan.com");return t}},{key:"atob",value:function(e){for(var t,r,n,a,i,u,l="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",s="",o=0;o<e.length;)t=l.indexOf(e.charAt(o++))<<2|(a=l.indexOf(e.charAt(o++)))>>4,r=(15&a)<<4|(i=l.indexOf(e.charAt(o++)))>>2,n=(3&i)<<6|(u=l.indexOf(e.charAt(o++))),s+=String.fromCharCode(t),64!=i&&(s+=String.fromCharCode(r)),64!=u&&(s+=String.fromCharCode(n));return s}}]),e}();exports.default=new s; 
 			}); 
		define("packages/finance-pay/pages/cashier/components/countdown-class/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("../../../../../../@babel/runtime/helpers/classCallCheck"),e=require("../../../../../../@babel/runtime/helpers/createClass"),o=function(){function o(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,a=arguments.length>2&&void 0!==arguments[2]?arguments[2]:function(){},c=arguments.length>3&&void 0!==arguments[3]?arguments[3]:function(){};t(this,o),this.totalTime=0,this.startTime=0,this.countdownTimer=0,this.timeoutCallback=void 0,this.countCallback=void 0,this.totalTime=1e3*(i-e),this.startTime=Date.now(),this.timeoutCallback=a,this.countCallback=c,this.init()}return e(o,[{key:"init",value:function(){this.clock(0)}},{key:"clock",value:function(t){var e=this;this.countdownTimer=setTimeout((function(){var t=Date.now()-e.startTime,o=e.totalTime-t;if(o<=0)e.timeoutCallback();else{e.countCallback(e.getText(o));var i=1e3-t%1e3;e.clock(i)}}),t)}},{key:"getText",value:function(t){var e=t;e/=1e3;var o=Math.floor(e%60),i=Math.floor(e/60%60),a=Math.floor(e/3600%60),c="".concat(Math.floor(a/10)).concat(Math.floor(a%10),":");return"".concat(a>0?c:"").concat(Math.floor(i/10)).concat(i%10,":").concat(Math.floor(o/10)).concat(o%10)}},{key:"clearTimer",value:function(){clearTimeout(this.countdownTimer)}}]),o}();exports.default=o; 
 			}); 
		define("packages/finance-pay/pages/cashier/components/ecny-pay-class/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var r=require("../../../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../../../@babel/runtime/helpers/classCallCheck"),i=require("../../../../../../@babel/runtime/helpers/createClass"),a=require("../../../../business/encrypt"),n=e(require("../../../../common/ajax")),u=e(require("../../../../common/env")),s=e(require("../../../../common/constants")),c=e(require("../../../../common/util")),o=s.default.VERIFY_PARAMS,l=function(){function e(){t(this,e),this.payFail=function(){},this.paySuccess=function(){}}return i(e,[{key:"startPay",value:function(e,t,i){var s=this;this.paySuccess=t,this.payFail=i;var l=(0,a.encrypt)(e);(0,n.default)("".concat(c.default.getOrigin(),"/qdbverify/publicverify"),r(r(r(r({},u.default.commonParams),u.default.staticData),l),{},{orderNo:u.default.orderNo,verify_type:o.verify_type,verifyNo:o.verifyNo,scene:o.scene,partnerid:o.partnerid,risk_partnerid:o.risk_partnerid})).then((function(e){s.paySuccess(e)})).catch((function(e){s.payFail(e)}))}}]),e}();exports.default=new l; 
 			}); 
		define("packages/finance-pay/pages/cashier/components/mt-pay-class/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("../../../../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../../../../@babel/runtime/helpers/classCallCheck"),r=require("../../../../../../@babel/runtime/helpers/createClass"),s=e(require("../../../../common/mitt")),i=e(require("../../../../common/ajax")),o=e(require("../../../../common/env")),n=e(require("../../../../common/util")),l=require("../../../../business/encrypt"),u=require("../../../../common/monitor"),c=e(require("../../../../common/constants")),h=require("../../../../business/common-callback"),y=c.default.SHOW_MTPAY_PASSWORD_VERIFY_EVENT,m=c.default.CREDIT_PAY,d=c.default.VERIFY_TYPE,f=function(){function e(){a(this,e),this.startPayParams={},this.cashierType="wallet",this.resetThrottle=function(){},this.paySuccess=function(){},this.startPaySuccessCallback=function(){},this.startPayFailCallback=function(){}}return r(e,[{key:"setCashierType",value:function(e){this.cashierType=e}},{key:"getMTPayCommonParams",value:function(){return t(t(t({},o.default.commonParams),o.default.staticData),{},{tradeno:o.default.tradeno,pay_token:o.default.payToken})}},{key:"setStartPayParams",value:function(e){var a=this.startPayParams;this.startPayParams=t(t(t({},this.getMTPayCommonParams()),a),e)}},{key:"resetStartPayParams",value:function(){this.startPayParams={}}},{key:"initMTPay",value:function(e,t,a){this.resetThrottle=a,this.paySuccess=t,this.resetStartPayParams(),this.gohellopay(e)}},{key:"gohellopay",value:function(e){var a=this,r=t(t({},this.getMTPayCommonParams()),{},{cashier_type:this.cashierType},e),s="".concat(n.default.getOrigin(),"/cashier/gohellopay");o.default.payMemberId&&(s="".concat(s,"?member_id=").concat(o.default.payMemberId)),(0,i.default)(s,r).then((function(e){a.handleGohellopayResponse(e)})).catch((function(e){(0,h.handleCommonError)(e),a.resetThrottle()}))}},{key:"handleGohellopayResponse",value:function(e){var t=e.pay_type,a={};try{a=JSON.parse(n.default.atob(e.url))}catch(t){(0,u.reportDetailJsError)("收银台 gohellopay JSON.parse 转换失败",{error:n.default.formatError(t),url:e.url},"error")}var r=a.submit_url||a.launch_url;switch(delete a.submit_url,delete a.launch_url,this.setStartPayParams(a),t){case m:this.creditPay(r)}}},{key:"creditPay",value:function(e){"/qdbdisplay/cashdesk"!==e&&"/qdbpay/directpay"!==e&&(0,u.reportDetailJsError)("[异常流程节点]月付支付后端下发异常验证"),this.startPay(e)}},{key:"startPay",value:function(e,a){var r=this,s=arguments.length>2&&void 0!==arguments[2]?arguments[2]:function(){},o=arguments.length>3&&void 0!==arguments[3]?arguments[3]:function(){};this.startPayFailCallback=o,this.startPaySuccessCallback=s;var u=this.startPayParams.verify_type,c=this.startPayParams.loading_text,y=n.default.getOrigin()+e,m=(0,l.encrypt)(t(t({},this.startPayParams),a));(0,i.default)(y,m).then((function(e){u===d.dynamicNoPassword&&c?r.toastLoadingText(c).then((function(){r.handleStartPayResponse(e)})):r.handleStartPayResponse(e)})).catch((function(e){"965001"!==e.code&&(0,h.handleCommonError)(e),r.startPayFailCallback(e),r.resetThrottle()}))}},{key:"handleStartPayResponse",value:function(e){if(e&&e.is_payed)return this.startPaySuccessCallback(),void this.paySuccess(e);e&&(e.outer_params||e.attach_params)&&(this.setStartPayParams(e.outer_params),this.setStartPayParams(e.attach_params)),e&&e.cashdesk_info&&(e.cashdesk_info.verify_type===d.password||e.cashdesk_info.verify_type===d.dynamicNoPassword)&&(this.resetThrottle(),s.default.emit(y,{show:!0,cashdeskInfo:e.cashdesk_info}))}},{key:"toastLoadingText",value:function(e){return new Promise((function(t,a){wx.showToast({icon:"none",title:e,complete:function(){setTimeout(t,1200)}})}))}}]),e}();exports.default=new f; 
 			}); 
		__wxRoute = 'packages/finance-pay/pages/cashier/components/bonus-pay-type/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/finance-pay/pages/cashier/components/bonus-pay-type/index.js';	define("packages/finance-pay/pages/cashier/components/bonus-pay-type/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../../../common/mitt")),s=e(require("../../../../common/util")),i=require("../../../../common/analytics"),u=e(require("../../../../common/constants")),o=u.default.DATA_SWITCH_EVENT,n=u.default.DISABLED_BONUS_EVENT,a=u.default.MT_BACKUP_PAY,r=u.default.ECNY_PAY;Component({properties:{selectedPayType:String,bonus:{type:Object,observer:function(){var e=this.properties.selectedPayType,t=s.default.isValidObject(this.properties.bonus),u=t&&this.properties.bonus.bonusReduce<=0||e===a||e===r,o=!u&&this.properties.bonus.bonusUseSwitch,n=this.properties.bonus.bonusReduce;this.setData({disabled:u,hasBonus:t,bonusReduce:Number.parseFloat(n).toFixed(2)}),u||this.setData({originBonusUseSwitch:o}),this.properties.bonus.bonusUseSwitch!==o&&this.setData({"bonus.bonusUseSwitch":o}),this.emitBonusSwitch(o),t&&(0,i.moduleView)("b_pay_mgniab9u_mv",{switchValue:o})}}},data:{hasBonus:!1,disabled:!1,originBonusUseSwitch:!1,bonusReduce:""},attached:function(){this.bonusDisabledListener()},methods:{switchBonus:function(e){var t=e.detail.value;this.setData({originBonusUseSwitch:t}),this.emitBonusSwitch(t),(0,i.moduleClick)("b_pay_mgniab9u_mc",{switchValue:t})},emitBonusSwitch:function(e){t.default.emit(o,{switchStatus:e})},bonusDisabledListener:function(){var e=this;t.default.on(n,(function(t){t&&e.data.hasBonus?(e.setData({disabled:!0,"bonus.bonusUseSwitch":!1}),e.emitBonusSwitch(!1)):e.data.hasBonus&&e.setData({disabled:!1,"bonus.bonusUseSwitch":e.data.originBonusUseSwitch})}))}},detached:function(){t.default.off(n)}}); 
 			}); 	require("packages/finance-pay/pages/cashier/components/bonus-pay-type/index.js");
 		__wxRoute = 'packages/finance-pay/pages/cashier/components/cashier-order-fee/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/finance-pay/pages/cashier/components/cashier-order-fee/index.js';	define("packages/finance-pay/pages/cashier/components/cashier-order-fee/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e,t=require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,o=t(require("../../../../common/mitt")),r=t(require("../../../../common/util")),a=t(require("../countdown-class/index")),s=require("../../../../business/common-callback"),i=require("../../../../common/monitor"),n=t(require("../../../../common/constants")),u=n.default.STORAGE_RESULT,d=n.default.ON_HIDE_EVENT,l=n.default.PAY_TYPE_FOR_BUSINESS,c=n.default.ON_ORDER_SUCCESS_EVENT;Component({properties:{orderData:{type:Object,observer:"getOrderData"}},data:{timeout:!1,clock:"00:00:00",orderTitleArrow:!1,orderInfo:{},showOrderInfoSuspend:!1,shouldShowModal:!0,finalFee:"",total_fee:""},pageLifetimes:{show:function(){this.setData({shouldShowModal:!0})},hide:function(){this.setData({shouldShowModal:!1})}},attached:function(){this.onHideListener(),this.onOrderSuccessListener()},detached:function(){o.default.off(d),o.default.off(c),e&&(e.clearTimer(),e=null)},methods:{getOrderData:function(){var t=this.properties.orderData.order_info;this.setData({finalFee:Number.parseFloat(this.properties.orderData.final_fee||0).toFixed(2),totalFee:Number.parseFloat(this.properties.orderData.total_fee).toFixed(2)}),r.default.isValidObject(t)&&this.setData({orderInfo:t,orderTitleArrow:!0});var o=this.properties.orderData,s=o.current_time,i=void 0===s?0:s,n=o.expire_time,u=void 0===n?0:n;u&&!e&&(e=new a.default(i,u,this.countDownTimeout.bind(this),this.onCountDown.bind(this)))},showOrderInfoModal:function(){this.data.orderTitleArrow&&this.setData({showOrderInfoSuspend:!0})},countDownTimeout:function(){var e=this;this.setData({timeout:!0}),this.data.shouldShowModal&&(wx.showModal({title:"支付超时",content:"订单已取消，请重新下单",showCancel:!1,confirmText:"知道了",confirmColor:"#222222",success:function(t){t.confirm&&(e.resetResultStorageSync(),(0,s.backMiniprogram)())}}),console.log("超时::"),this.triggerEvent("updateresult",{payResultStatus:u.fail,resultSouceType:l.mt,errorMessage:{message:"支付超时, 订单已取消，请重新下单（前端）"}}),(0,i.reportDetailJsError)("收银台支付超时",{data:"支付超时"}))},onCountDown:function(e){this.setData({clock:e})},onOrderSuccessListener:function(){var e=this;o.default.on(c,(function(){e.setData({shouldShowModal:!1})}))},onHideListener:function(){var e=this;o.default.on(d,(function(){e.setData({showOrderInfoSuspend:!1})}))},resetResultStorageSync:function(){this.data.alreadySucceed?this.triggerEvent("updateresult",{payResultStatus:u.success,resultSouceType:l.wx}):this.triggerEvent("updateresult",{payResultStatus:u.fail,resultSouceType:l.mt,errorMessage:{message:"支付超时, 订单已取消，请重新下单（前端）"}})}}}); 
 			}); 	require("packages/finance-pay/pages/cashier/components/cashier-order-fee/index.js");
 		__wxRoute = 'packages/finance-pay/pages/cashier/components/credit-pay-type/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/finance-pay/pages/cashier/components/credit-pay-type/index.js';	define("packages/finance-pay/pages/cashier/components/credit-pay-type/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../../../common/mitt")),a=require("../../../../common/monitor"),s=e(require("../../../../common/constants")),i=s.default.CHANGE_PAY_TYPE,r=s.default.PAY_TYPE_STATUS;Component({properties:{payInfo:{type:Object,observer:"getCreditPayInfo"},selected:Boolean},data:{creditPayInfo:{},isUnusableStatus:!1},methods:{getCreditPayInfo:function(){var e=this.properties.payInfo,t=e.icon,s=e.name,i=e.exceed_desc,n=e.status_info,o=e.status,u=e.pay_type,p=n;o===r.exceedLimit&&(p=i);var c=!1,l=t.enable;o!==r.weak&&o!==r.exceedLimit||((0,a.reportDetailAjaxError)("后端下发不可用月付支付"),l=t.disable,c=!0),this.setUnstableStatus(c),this.setData({creditPayInfo:{name:s,iconUrl:l,payInfoDesc:p,payType:u}})},setUnstableStatus:function(e){this.setData({isUnusableStatus:e}),this.data.isUnusableStatus&&(0,a.reportDetailJsError)("收银台月付支付不可用",{payInfo:this.properties.payInfo})},selectPayTypeFun:function(){this.data.isUnusableStatus||t.default.emit(i,this.data.creditPayInfo.payType)}}}); 
 			}); 	require("packages/finance-pay/pages/cashier/components/credit-pay-type/index.js");
 		__wxRoute = 'packages/finance-pay/pages/cashier/components/ecny-pay-type/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/finance-pay/pages/cashier/components/ecny-pay-type/index.js';	define("packages/finance-pay/pages/cashier/components/ecny-pay-type/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../../../common/mitt")),a=require("../../../../common/monitor"),s=e(require("../../../../common/constants")),n="show_ecny_pay",i=s.default.CHANGE_PAY_TYPE,o=s.default.PAY_TYPE_STATUS;Component({properties:{payInfo:{type:Object,observer:"getECNYPayInfo"},selected:{type:Boolean}},data:{ecnyPayInfo:{},isUnusableStatus:!1},ready:function(){(0,a.reportMetric)(n)},methods:{getECNYPayInfo:function(){var e=this.properties.payInfo,t=e.icon,a=e.name,s=e.exceed_desc,n=e.status_info,i=e.status,r=e.pay_type,u=n;i===o.exceedLimit&&(u=s);var p=!1,y=t.enable;i!==o.weak&&i!==o.exceedLimit||(y=t.disable,p=!0),this.setUnstableStatus(p),this.setData({ecnyPayInfo:{name:a,iconUrl:y,payInfoDesc:u,payType:r}})},setUnstableStatus:function(e){this.setData({isUnusableStatus:e}),this.data.isUnusableStatus&&(0,a.reportDetailJsError)("收银台数币支付不可用",{payInfo:this.properties.payInfo})},selectPayTypeFun:function(){this.data.isUnusableStatus||t.default.emit(i,this.data.ecnyPayInfo.payType)}}}); 
 			}); 	require("packages/finance-pay/pages/cashier/components/ecny-pay-type/index.js");
 		__wxRoute = 'packages/finance-pay/pages/cashier/components/ecny-wallet/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/finance-pay/pages/cashier/components/ecny-wallet/index.js';	define("packages/finance-pay/pages/cashier/components/ecny-wallet/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=(0,require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../../common/util"));Component({properties:{originalFee:{type:Number,value:0},ecnyWalletInfo:{type:Object,value:{}},showECNYWallet:{type:Boolean,value:!1}},data:{selectedBankIndex:-1,totalFee:0,banklist:[],selectedBank:{},transformWallet:!1},ready:function(){this.setSelectedBankIndex(),this.setFee(),this.setData({transformWallet:this.properties.showECNYWallet})},methods:{submitECNYPay:function(){this.triggerEvent("submitECNYPay")},showPassVerify:function(){this.triggerEvent("showPassVerify")},closeECNYWallet:function(){this.triggerEvent("closeECNYWallet")},getBankIcon:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return t&&1==+t.status?e.default.getProp(t,["icon","disable"],""):e.default.getProp(t,["icon","enable"],"")},selectBank:function(t){var a=t.currentTarget.dataset.index,n=e.default.getProp(this.properties,["ecnyWalletInfo","banklist"],[]);this.setData({selectedBankIndex:a,selectedBank:n[a]}),this.setFee(),this.closeECNYWallet(),this.triggerEvent("setSelectedBank",{selectedBank:this.data.selectedBank})},setSelectedBankIndex:function(){var t=e.default.getProp(this.properties,["ecnyWalletInfo","banklist"],[]),a=t.findIndex((function(e){return e.selected}));this.setData({selectedBankIndex:a,selectedBank:t[a]})},setFee:function(){var t=e.default.getProp(this.properties,["ecnyWalletInfo","banklist"],[]),a=e.default.getProp(this.data,["selectedBank","discounts","no_balance","reduce"],0),n=this.properties.originalFee||0,s=0;s=n-a>0?(n-a).toFixed(2):0,this.setData({banklist:t,totalFee:s}),this.triggerEvent("setECNYOrderInfo",{ecnyOrderInfo:{totalFee:s}})}}}); 
 			}); 	require("packages/finance-pay/pages/cashier/components/ecny-wallet/index.js");
 		__wxRoute = 'packages/finance-pay/pages/cashier/components/mt-pay-type/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/finance-pay/pages/cashier/components/mt-pay-type/index.js';	define("packages/finance-pay/pages/cashier/components/mt-pay-type/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../../../common/mitt")),o=require("../../../../common/monitor"),a=e(require("../../../../common/constants")).default.CHANGE_PAY_TYPE,n="show_mt_pay";Component({properties:{payInfo:{type:Object,observer:"getMtPayInfo"},selected:Boolean},data:{mtPayInfo:{}},ready:function(){(0,o.reportMetric)(n),(0,o.reportDetailJsError)("展示美团支付")},methods:{getMtPayInfo:function(){var e=this.properties.payInfo,t=e.icon,o=e.name,a=e.status_info,n=e.pay_type;this.setData({mtPayInfo:{name:o,iconUrl:t.enable,payInfoDesc:a,payType:n}})},selectPayTypeFun:function(){t.default.emit(a,this.data.mtPayInfo.payType)}}}); 
 			}); 	require("packages/finance-pay/pages/cashier/components/mt-pay-type/index.js");
 		__wxRoute = 'packages/finance-pay/pages/cashier/components/pass-mt-pay/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/finance-pay/pages/cashier/components/pass-mt-pay/index.js';	define("packages/finance-pay/pages/cashier/components/pass-mt-pay/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{transInfo:Object}}); 
 			}); 	require("packages/finance-pay/pages/cashier/components/pass-mt-pay/index.js");
 		__wxRoute = 'packages/finance-pay/pages/cashier/components/pass-verify/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/finance-pay/pages/cashier/components/pass-verify/index.js';	define("packages/finance-pay/pages/cashier/components/pass-verify/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../../../@babel/runtime/helpers/objectSpread2"),a=e(require("../../../../common/sm2/index")),r=e(require("../../../../common/env")),s=e(require("../../../../common/util")),i=e(require("../../../../common/constants")),o=require("../../../../common/monitor"),n=require("../../../../business/common-callback"),c=e(require("../mt-pay-class/index")),u=e(require("../ecny-pay-class/index")),l=i.default.VERIFY_PARAMS,f=i.default.FIND_PASSWORD_PARAMS,d=i.default.ENV_RUNTIME,p=i.default.ECNY_PAY,h=i.default.CREDIT_PAY,y=[];Component({properties:{bankLength:{type:Number,value:0},payType:{type:String,value:""},originalFee:{type:Number,value:{}},finalFee:{type:Number,value:{}},cashdeskInfo:{type:Object,value:{}},transInfo:{type:Object,value:{}},ecnyOrderInfo:{type:Object,value:{}},selectedBank:{type:Object,value:{}},inputLength:{type:Number,value:6},keynumber:{type:String,value:"1234567890"},showPassVerify:{type:Boolean,value:!1}},data:{constants:i.default,showErrorTip:!1,errorMessage:"",inputFocus:!0,password:"",numberval:[],transformModal:!1,transformKeyboard:!1,showFinalFee:0},attached:function(){var e=0;this.properties.payType===p?e=this.properties.ecnyOrderInfo.totalFee:this.properties.payType===h&&(e=this.properties.finalFee),this.setData({showFinalFee:Number.parseFloat(e||0).toFixed(2),showOriginalFee:Number.parseFloat(this.properties.originalFee||0).toFixed(2)})},ready:function(){this.setData({transformKeyboard:this.properties.showPassVerify,transformModal:this.properties.showPassVerify})},methods:{closePassVerify:function(){var e=this;this.setData({transformKeyboard:!1}),setTimeout((function(){e.triggerEvent("closePassVerify"),y=[]}),120)},getBankIcon:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return e&&1==+e.status?s.default.getProp(e,["icon","disable"],""):s.default.getProp(e,["icon","enable"],"")},findPassword:function(){var e=t(t({close_miniprogram_webview:1,riskScene:f.riskScene,scene:f.scene},r.default.commonParams),r.default.staticData);delete e.nb_fingerprint;var a=s.default.getOrigin(),i="".concat(a,"/resource/iwallet/verify.html?").concat(s.default.stringify(e)),o="".concat(r.default.merchantQueryParams.rootPath||"","/finance-pay/pages/h5/index?f_token=1&weburl=").concat(encodeURIComponent(i));wx.navigateTo({url:o})},showECNYWallet:function(){this.triggerEvent("showECNYWallet")},formSubmit:function(){var e=this,t=this.properties.payType,a=this.properties.cashdeskInfo;if(t===h){var s=a.submit_url,i={verify_type:a.verify_type};this.data.password&&(i.pay_password=this.data.password),c.default.startPay(s,i,(function(){e.closePassVerify()}),(function(t){e.verifyFailed(t)}))}else if(t===p){var n={pay_password:this.data.password};u.default.startPay(n,(function(t){t.payToken&&(r.default.setVerifyToken(t.payToken),e.verifySuccess())}),(function(t){e.verifyFailed(t,!0)}))}else(0,o.reportDetailJsError)("[异常流程节点]未知支付方式弹密码验证弹窗")},encrypt:function(e){var s=[],i="";i=r.default.envRuntime===d.test?"04a78b0cd259f77265c2cddda7a5f2088e90056df661e1620db12b575372e91e60b8d3326a4e6e8bf3dde9309624aa335257374f7e03f680f98e7f99296c2dc711":"044232533174f048e3ae6e6dc86ae8aa93720a5c12151863c1200499fa1a4bdbf78ff3c97b77168d66b61ae81a937df416554ec3e82cbc305c83a961ca970bfc2c";for(var o in e)e.hasOwnProperty(o)&&""!==e[o]&&(e[o]="04".concat(a.default.doEncrypt(e[o],i,1)),s.push(o));return t(t({},e),{},{encrypt_params:JSON.stringify(s),encrypt_type:3})},verifySuccess:function(){this.closePassVerify(),this.triggerEvent("verifySuccess")},verifyFailed:function(e,t){if(this.clearPassword(),+e.level===n.CommonErrorLevel.INLINE)this.showError(e.message);else if(118013==+e.code||965001==+e.code){this.showError("密码错误次数过多，请找回密码后重试")}else 120051==+e.code?this.setPassword():t?(this.hideError(),wx.showToast({title:e.message||"服务器忙，请稍后再试",icon:"none",duration:2e3})):this.closePassVerify()},setPassword:function(){wx.showModal({title:"提示",content:"为了您的账户安全，请设置美团支付密码（非微信支付密码）",confirmText:"去设置",showCancel:!0,success:function(e){if(e.confirm){var a=t(t({scene:f.scene,verifyNo:l.verifyNo,partnerId:l.partnerid,close_miniprogram_webview:1,closeWebview:1,nb_nav_back:1,merchantNo:"",tradeno:r.default.tradeno},r.default.commonParams),r.default.staticData);delete a.nb_fingerprint;var i=s.default.getOrigin(),o="".concat(i,"/resource/pass-verify/setting.html?").concat(s.default.stringify(a)),n="".concat(r.default.merchantQueryParams.rootPath||"","/finance-pay/pages/h5/index?f_token=1&weburl=").concat(encodeURIComponent(o));wx.navigateTo({url:n})}}})},showError:function(e){this.setData({errorMessage:e||"",showErrorTip:!0})},hideError:function(){this.setData({errorMessage:"",showErrorTip:!1})},keyboadrTap:function(e){var t=e.target.dataset.value;switch(t){case"delete":y.pop(),this.setData({numberval:y,password:y.join("")}),this.triggerEvent("delete");break;case"cancle":this.triggerEvent("cancle"),y=[],this.setData({password:""});break;case"submit":if(""==this.data.password)return wx.showToast({title:"数据为空"}),!0;this.triggerEvent("submit",this.data.password),y=[],this.setData({password:""});break;default:y.push(t);var a=y.join("").replace(/^\./g,"").replace(".","#").replace(/\./g,"").replace("#",".").replace("X","*").replace(/\X/g,"").replace("*","x");this.setData({numberval:y,password:a}),a.length>=this.data.inputLength&&(this.setData({password:this.data.password.substr(0,this.data.inputLength)}),this.inputComplete())}},showKeyboard:function(){this.setData({inputFocus:!0})},hideKeyboard:function(){this.setData({inputFocus:!1})},inputComplete:function(){var e=this;setTimeout((function(){wx.showLoading({title:"加载中",mask:!0}),e.clearErrorMessage(),e.formSubmit()}),200)},clearPassword:function(){y=[],this.setData({password:""})},clearErrorMessage:function(){this.setData({errorMessage:""})}}}); 
 			}); 	require("packages/finance-pay/pages/cashier/components/pass-verify/index.js");
 		__wxRoute = 'packages/finance-pay/pages/cashier/components/pay-order-info/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/finance-pay/pages/cashier/components/pay-order-info/index.js';	define("packages/finance-pay/pages/cashier/components/pay-order-info/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{orderInfo:{type:Object}}}); 
 			}); 	require("packages/finance-pay/pages/cashier/components/pay-order-info/index.js");
 		__wxRoute = 'packages/finance-pay/pages/cashier/components/pay-type-cell/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/finance-pay/pages/cashier/components/pay-type-cell/index.js';	define("packages/finance-pay/pages/cashier/components/pay-type-cell/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{payInfo:{type:Object}}}); 
 			}); 	require("packages/finance-pay/pages/cashier/components/pay-type-cell/index.js");
 		__wxRoute = 'packages/finance-pay/pages/cashier/components/pay-type/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/finance-pay/pages/cashier/components/pay-type/index.js';	define("packages/finance-pay/pages/cashier/components/pay-type/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../../../common/mitt")),a=require("../../../../common/monitor"),s=e(require("../../../../common/util")),o=e(require("../../../../common/constants")),n=o.default.SHOW_MTPAY_EVENT,i=o.default.WX_JSPAY,r=o.default.CHANGE_PAY_TYPE,u=1,l=4;Component({properties:{payInfo:{type:Object,observer:"getPayInfo"},selected:{type:Boolean}},data:{wxPayInfo:{},showPayInfo:!1,isUnusableStatus:!1},methods:{getPayInfo:function(){if(s.default.isValidObject(this.properties.payInfo)){var e=this.properties.payInfo,t=e.icon,a=void 0===t?{}:t,o=e.name,n=e.exceed_desc,i=e.status_info,r=e.status,f=i;r===l&&(f=n);var p=a.enable,c=!1;r!==u&&r!==l||(p=a.disable,c=!0),this.setData({wxPayInfo:{iconUrl:p,name:o,payInfoDesc:f},showPayInfo:!0}),this.setUnstableStatus(c)}},setUnstableStatus:function(e){this.setData({isUnusableStatus:e}),t.default.emit(n,{show:e,selected:e,wxUsable:!e}),e&&(0,a.reportDetailJsError)("收银台首页支付方式不可用，请立刻处理",{payInfo:this.properties.payInfo})},selectPayTypeFun:function(){this.data.isUnusableStatus||t.default.emit(r,i)}}}); 
 			}); 	require("packages/finance-pay/pages/cashier/components/pay-type/index.js");
 		__wxRoute = 'packages/finance-pay/pages/cashier/components/suspend-menu/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/finance-pay/pages/cashier/components/suspend-menu/index.js';	define("packages/finance-pay/pages/cashier/components/suspend-menu/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../../../common/mitt")),r=e(require("../../../../common/constants"));Component({properties:{title:{type:String}},methods:{hideSuspend:function(){t.default.emit(r.default.ON_HIDE_EVENT)}}}); 
 			}); 	require("packages/finance-pay/pages/cashier/components/suspend-menu/index.js");
 		__wxRoute = 'packages/finance-pay/pages/cashier/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/finance-pay/pages/cashier/index.js';	define("packages/finance-pay/pages/cashier/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../@babel/runtime/helpers/objectSpread2"),a=e(require("../../common/mitt")),r=require("../../common/initialize"),s=e(require("../../common/ajax")),o=e(require("../../common/env")),n=e(require("../../common/util")),i=e(require("./components/mt-pay-class/index")),c=require("../../common/analytics"),l=require("../../business/common-callback"),u=require("../../common/monitor"),d=e(require("../../common/constants")),f=require("../../business/subscribe"),p=getApp(),y="staging"===o.default.envRuntime,h="cashier-start",m="cashier-fetch-success",P="cashier-fetch-success-session",_="cashier-submit-btn",g="cashier-directpay-success",b="cashier-pay-success",T="cashier-pay-fail",S="cashier-before-start",w="pay_order_transfer_result",v="pay_result",C="cashier_onready",D="show_ECNY",I="show_credit_pay",k=d.default.SHOW_MTPAY_EVENT,M=d.default.WX_JSPAY,E=d.default.ECNY_PAY,x=d.default.MT_BACKUP_PAY,N=d.default.DATA_SWITCH_EVENT,R=d.default.DISABLED_BONUS_EVENT,A=d.default.CHANGE_PAY_TYPE,O=d.default.FINANCE_PAY_RESULT,Y=d.default.STORAGE_RESULT,q=d.default.COMMON_TTI_POINT,U=d.default.TTI_POINTS,V=d.default.PAY_TYPE_FOR_BUSINESS,L=d.default.CASHIER_TYPE_FOR_BUSINESS,B=d.default.PAY_TYPE_STATUS,F=d.default.CREDIT_PAY,W=d.default.SHOW_MTPAY_PASSWORD_VERIFY_EVENT,Q=d.default.ON_ORDER_SUCCESS_EVENT;Page({data:{constants:d.default,ttiStartTime:0,originTotalFee:0,orderData:{},bonus:{},bonusUseSwitch:!1,selectedPayType:M,showPage:!1,manualChangePayType:!1,eventSwitchResponse:!1,wxPayInfo:{},wxUsable:!0,degradeMode:!1,showMTPay:!1,cashdeskInfo:{},transInfo:{},mtPayInfo:{name:"美团支付",status:0,pay_type:x,status_info:"",icon:{disable:"https://p0.meituan.net/pay/f541441e59a1a2bf7974214486ce74671164.png",enable:"https://p1.meituan.net/pay/18c284e4fda1d48765e5d4a22f694dab1766.png"}},alreadySucceed:!1,showECNYPay:!1,showECNYWallet:!1,showCreditPay:!1,creditPayInfo:{},ecnyPayInfo:{},ecnyWalletInfo:{},bankLength:0,showPassVerify:!1,selectedBank:{},ecnyOrderInfo:{}},pageCustomData:{payResultStatus:"",resultSouceType:"",errorMessage:{},speedStartTime:0,hasReported:!1,throttlePayBtn:!1,standardParam:"",callICashier:!1},onLoad:function(e){(0,r.init)(e),(0,u.reportMetric)("miniprogram_cashier_onload_start"),(0,c.systemCheck)("b_pay_77f1ad4y_sc"),this.setData({ttiStartTime:Date.now()},(function(){(0,u.reportMetric)("miniprogram_cashier_onload_end")})),(0,u.reportMetric)(S),(0,u.reportPageLoad)(),this.pageCustomData.speedStartTime=this.data.ttiStartTime||Date.now(),this.removeResultStorageSync(),wx.showLoading({title:"加载中"}),this.getFingerPrint().then((function(e){o.default.setCommonParams({nb_fingerprint:e})})).catch((function(){}));var t=p.globalData,a=t.userId,s=t.openId,n=t.uuid,i=t.cityId,l=t.token,d=t.appid,f=t.location,y=void 0===f?{}:f,m=t.sysInfo,P=void 0===m?{}:m,_=t.mt_localCity,g=void 0===_?{}:_,b=t.mtpayCityId;(0,u.reportMetric)(h),(0,u.reportMetric)(w,{result:"start"}),o.default.setCommonParams({token:l,userid:a||"",openid:s,app_id:d,nb_uuid:n,nb_ci:b||g&&g.id||i||"",nb_location:y?"".concat(y.orig_latitude||y.latitude||0,"_").concat(y.orig_longitude||y.longitude||0):"0_0",nb_appversion:P&&P.version,wxSDKVersion:P&&P.SDKVersion,outer_business_data:o.default.queryUrlParams.ext_param||""}),this.initQueryParams(e),this.checkParams(e),o.default.setSubscribeMessage(),o.default.setPayResultInfo(),o.default.setPromotion(),this.fetchPageData()},onShow:function(){(0,c.pageView)("c_PJmoK")},onReady:function(){(0,u.reportMetric)(C),(0,c.systemCheck)("b_pay_9vinmi13_sc")},onHide:function(){(0,u.reportSpeed)()},onUnload:function(){a.default.off(N),a.default.off(k),a.default.off(A),a.default.off(W),(0,u.reportSpeed)();var e=o.default.payResultInfo,r=e.payResultStatus,s=e.resultSouceType,n=void 0===s?"":s,i=e.errorMessage;r||(r=Y.default),(0,l.setResultStorageSync)(r);var c=Object.keys(o.default.promotion||{}).length>0;if(!this.pageCustomData.callICashier&&!c){var d=o.default.subscribeMessage,f=t(t({},i),{},{resultSouceType:n,cashierType:L.standardMiniprogramCashier});Object.keys(d).length>0&&(f.subscribeMessage=d),(0,l.callbackSDKPay)(r,f)}},initQueryParams:function(e){var t={};Object.keys(e).forEach((function(a){t[a]=decodeURIComponent(e[a])})),e.callback_app_id===o.default.commonParams.app_id&&o.default.setIsSameMiniprogram(!0),"1"!==t.fromSDK&&(p.financePay={}),o.default.setSwimlane(t.swimlane),o.default.setTradeNo(t.tradeno),o.default.setPayToken(t.pay_token),o.default.setMerchantQueryParams({callbackAppId:t.callback_app_id,callbackPath:t.callback_path,from:t.from,extParam:t.ext_param||"",h5Scheme:t.h5_scheme||o.default.merchantQueryParams.h5Scheme,callbackType:t.callback_type||o.default.merchantQueryParams.callbackType,rootPath:t.root_path||o.default.merchantQueryParams.rootPath}),o.default.setEnvRuntime(t.runtime||"production"),o.default.setFromSDK(t.fromSDK||"0");var a=t.tmplIds||"";if(a)try{o.default.setTmplIds(JSON.parse(a))}catch(e){(0,u.reportDetailJsError)("tmplIds 入参异常",{queryUrlParams:t})}try{this.pageCustomData.standardParam=t.standardParam;var r=JSON.parse(t.standardParam||"{}");o.default.setPayMemberId(r.payMemberId||"")}catch(e){(0,u.reportDetailJsError)("业务入参 standardParam 通过 JSON.parse 转换失败",{error:n.default.formatError(e)},"error")}},fetchPageData:function(){var e=this,a="".concat(n.default.getOrigin(),"/cashier/dispatcher");o.default.payMemberId&&(a="".concat(a,"?member_id=").concat(o.default.payMemberId)),(0,s.default)(a,t(t(t({},o.default.commonParams),o.default.staticData),{},{tradeno:o.default.tradeno,pay_token:o.default.payToken})).then((function(t){e.addEventListeners();var a=t.cashier_info,r=t.cashier_type,s=a[r]||{},o=s.subject,n=s.total_fee,c=s.expire_time,l=s.current_time,d=s.order_info,f=s.pay_info,p=s.bonus,y=void 0===p?{}:p;e.setData({bonus:y,showPage:!0,originTotalFee:n,bonusUseSwitch:y.bonusUseSwitch,orderData:{subject:o,total_fee:n,final_fee:n,expire_time:c,current_time:l,order_info:d}},(function(){e.reportTTIPoint()})),i.default.setCashierType(r),e.autoDirectpayFun(f,y),e.filterWxjspay(f),e.filterECNYPay(f),e.filterCreditPay(f),e.pageCustomData.hasReported||(e.pageCustomData.hasReported=!0,(0,u.reportMetric)(P)),(0,u.reportMetric)(m)})).catch((function(t){e.callbackSpecialStorage(t.code,t.message),(0,l.handleCommonError)(t)}))},reportTTIPoint:function(){var e=o.default.commonParams.app_id,t=U[e];t?(0,u.reportPoint)(t,Date.now()-this.pageCustomData.speedStartTime):(0,u.reportPoint)(q,Date.now()-this.pageCustomData.speedStartTime)},filterWxjspay:function(e){var t=e.filter((function(e){return e.pay_type===M}));t.length>0?this.setData({wxPayInfo:t[0]}):(a.default.emit(k,{show:!0,selected:!0,wxUsable:!1}),(0,u.reportDetailAjaxError)("收银台首页未下发微信支付,请尽快排查",{payInfo:e}))},filterECNYPay:function(e){var t=e.filter((function(e){return e.pay_type===E}));if(t.length>0){var a=t[0]||{},r=a.banklist_page||{},s=r.banklist||[],o=s.find((function(e){return e.selected}))||s[0],i=n.default.getProp(o,["discounts","no_balance","reduce"],0),c=0;c=this.data.originTotalFee-i>0?(this.data.originTotalFee-i).toFixed(2):0,this.setData({showECNYPay:!0,ecnyWalletInfo:r,selectedBank:o,bankLength:s.length,ecnyPayInfo:{name:a.name||"",status:a.status||-1,pay_type:a.pay_type||"",status_info:a.status_info||"",exceed_desc:a.exceed_desc||"",icon:a.icon||""},ecnyOrderInfo:{totalFee:c}}),(0,u.reportMetric)(D)}},filterCreditPay:function(e){var t=e.filter((function(e){return e.pay_type===F}));if(t.length>0){var a=t[0]||{};this.setData({showCreditPay:!0,creditPayInfo:a}),(0,u.reportMetric)(I)}},addEventListeners:function(){this.bonusSwitchListener(),this.showMTPayListener(),this.changePayTypeListener(),this.showMTPayPasswordVerifyListener()},showMTPayListener:function(){var e=this;a.default.on(k,(function(t){e.setData({showMTPay:t.show,wxUsable:t.wxUsable}),t.show&&t.selected&&a.default.emit(A,x)}))},changePayTypeListener:function(){var e=this;a.default.on(A,(function(t){e.setData({selectedPayType:t,manualChangePayType:!0}),a.default.emit(R,t===x||t===E)}))},bonusSwitchListener:function(){var e=this;a.default.on(N,(function(t){var a=Math.round(100*(e.data.originTotalFee-e.data.bonus.bonusReduce))/100;a<=.01&&(a=.01);var r=t.switchStatus?a:e.data.originTotalFee,s=e.data.originTotalFee!==r;e.setData({eventSwitchResponse:!0,bonusUseSwitch:t.switchStatus,"orderData.showTotalFee":s,"orderData.final_fee":r})}))},showMTPayPasswordVerifyListener:function(){var e=this;a.default.on(W,(function(a){e.setData({showPassVerify:a.show,cashdeskInfo:a.cashdeskInfo,transInfo:t(t({},n.default.getProp(a.cashdeskInfo,["trans_info"],{})),{},{bonusUseSwitch:e.data.bonusUseSwitch})})}))},autoDirectpayFun:function(e,t){var a=e.length,r=this.filterPayInfoArray(e,M),s=1===a&&1===r.length,o=n.default.isValidObject(t),i=!(o&&t.bonusReduce<=0)&&t.bonusUseSwitch,c=!0;0===this.filterPayInfoArray(e,E).length&&(c=!1);var l=!0;0===this.filterPayInfoArray(e,F).length&&(l=!1),!this.data.degradeMode&&(s&&!o||s&&o&&i||a>1&&1===r.length&&!c&&!l)&&this.submitPay()},filterPayInfoArray:function(e,t){return e.filter((function(e){return e.pay_type===t&&(e.status===B.normal||e.status===B.unstable)}))},triggerCloseECNYWallet:function(){this.setData({showECNYWallet:!1})},triggerShowPassVerify:function(){this.setData({showPassVerify:!0,showECNYWallet:!1})},triggerClosePassVerify:function(){this.setData({showPassVerify:!1})},triggerSetSelectedBank:function(e){var t=this;this.setData({selectedBank:e.detail.selectedBank,showECNYWallet:!1}),wx.showLoading({title:"加载中"}),setTimeout((function(){wx.hideLoading(),t.triggerShowPassVerify(),t.requestThirdDirectpay()}),300)},triggerSetECNYOrderInfo:function(e){this.setData({ecnyOrderInfo:e.detail.ecnyOrderInfo})},triggerShowECNYWallet:function(){n.default.getProp(this.data,["ecnyWalletInfo","banklist"],[]).length<2||this.setData({showECNYWallet:!0,showPassVerify:!1})},triggerVerifySuccess:function(){this.requestThirdDirectpay(o.default.verifyToken)},submitPay:function(){(0,c.moduleClick)("b_pay_oy0os0td_mc"),(0,c.moduleClick)("b_5l4Io");var e=this.data.selectedPayType;e===x?this.degradeToICashier():e===F?this.requestMTPay():this.requestThirdDirectpay()},requestMTPay:function(){var e=this,t=this.data.selectedPayType;if(!this.pageCustomData.throttlePayBtn){this.pageCustomData.throttlePayBtn=!0,(0,u.reportMetric)(_,{payType:this.data.selectedPayType});var a={pay_type:t,ext_param:o.default.merchantQueryParams.extParam,outer_business_data:o.default.merchantQueryParams.extParam};this.data.bonusUseSwitch&&(a.bonus_reduce_switchs=1,a.payExtendParams=JSON.stringify({bonus_reduce_switchs:1})),i.default.initMTPay(a,(function(t){e.showPassVerify&&e.setData({showPassVerify:!1}),e.paySuccessAction(t)}),(function(){e.resetThrottle()}))}},requestThirdDirectpay:function(){var e=this,a=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";if(!this.pageCustomData.throttlePayBtn){this.pageCustomData.throttlePayBtn=!0;var r=t(t(t({},o.default.commonParams),o.default.staticData),{},{tradeno:o.default.tradeno,pay_token:o.default.payToken,pay_type:this.data.selectedPayType});if(this.data.selectedPayType===E){var i=n.default.getProp(this.data,["selectedBank","card_info","token_id"],"");r.token_id=i,a&&(r.verify_token=a,r.cashticket_code=n.default.getProp(this.data.selectedBank,["discounts","no_balance","cashticket_code"],""),r.campaign_id=n.default.getProp(this.data.selectedBank,["discounts","no_balance","campaign_id"],""))}this.data.bonusUseSwitch&&(r.bonus_reduce=this.data.bonus.bonusReduce.toString());var d="".concat(n.default.getOrigin(),"/cashier/directpay");o.default.payMemberId&&(d="".concat(d,"?member_id=").concat(o.default.payMemberId)),(0,s.default)(d,r).then((function(t){e.data.selectedPayType===E?(e.resetThrottle(),a?e.paySuccessAction(t):e.callECNYPay(t)):e.data.selectedPayType===M&&e.callWXPayment(t),(0,c.systemCheck)("b_pay_gh8rhzi0_sc"),(e.data.selectedPayType===M||e.data.selectedPayType===E&&a)&&(0,u.reportMetric)(g,{payType:e.data.selectedPayType})})).catch((function(t){e.resetThrottle(),e.callbackSpecialStorage(t.code,t.message),(0,l.handleCommonError)(t),t.level!==l.CommonErrorLevel.MODAL_EXIT&&t.level!==l.CommonErrorLevel.EXIT&&e.data.selectedPayType===M&&e.failToShowMTPay()})),(0,u.reportMetric)(_,{payType:this.data.selectedPayType})}},callECNYPay:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=n.default.urlParse(e.verify_url).orderNo||"";o.default.setOrderNo(t),this.triggerShowPassVerify()},callWXPayment:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if("alipaywap"===t.pay_type)return(0,u.reportDetailJsError)("非预期流程，收银台下发alipaywap，线下忽略此报错"),void(t.promotion?this.paySuccessAction(t):(0,f.subscribeHandler)(this.paySuccessAction,t));var a={};try{a=JSON.parse(t.url)}catch(e){return void(0,u.reportDetailJsError)("收银台 directpay JSON.parse 转换失败",{error:n.default.formatError(e),url:t.url},"error")}delete a.appId,a.success=function(){t.promotion?e.paySuccessAction(t):(0,f.subscribeHandler)(e.paySuccessAction,t)},a.fail=function(t){(0,u.reportMetric)(T,t),"requestPayment:fail:cancel"===t.errMsg||"requestPayment:fail cancel"===t.errMsg||"requestPayment:fail user close qrcode"===t.errMsg?(o.default.setPayResultInfo(Y.cancel,V.wx,t),(0,u.reportMetric)(v,{result:"cancel"})):(e.failToShowMTPay(),o.default.setPayResultInfo(Y.fail,V.wx,t),(0,u.reportMetric)(v,{result:"fail"}),(0,u.reportDetailJsError)("收银台支付失败",{error:t}))},a.complete=function(t){e.resetThrottle()},wx.requestPayment(a)},paySuccessAction:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};(0,c.moduleClick)("b_293fe8or"),(0,u.reportMetric)(b,{payType:this.data.selectedPayType}),(0,u.reportMetric)(v,{result:"success",payType:this.data.selectedPayType}),(0,u.reportMetric)(w,{result:"success",payType:this.data.selectedPayType}),a.default.emit(Q),this.submitCallback(e)},resetThrottle:function(){this.pageCustomData.throttlePayBtn=!1},failToShowMTPay:function(){a.default.emit(k,{show:!0,selected:!1,wxUsable:!0}),this.setData({degradeMode:!0})},submitCallback:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(this.setData({alreadySucceed:!0}),o.default.setPayResultInfo(Y.success,V.wx),e.promotion){o.default.setPromotion(e.promotion);var t="".concat(o.default.merchantQueryParams.rootPath||"","/finance-pay/pages/promotion/index?tradeno=").concat(o.default.tradeno);(0,l.redirectToCurrMiniprogram)(t)}else"navigateBack"!==o.default.merchantQueryParams.callbackType?o.default.isSameMiniprogram?(0,l.redirectToCurrMiniprogram)(o.default.merchantQueryParams.callbackPath):(0,l.backOtherMiniprogram)(o.default.tradeno,!0):(0,l.backMiniprogram)()},checkParams:function(e){["tradeno","pay_token","callback_app_id","callback_path","from"].forEach((function(t){e[t]||(y&&wx.showModal({content:"接入参数错误 ".concat(t," 字段未传"),success:function(e){e.confirm},confirmText:"知道了",showCancel:!1}),(0,u.reportDetailJsError)("接入参数错误 ".concat(t," 未传"),{params:e}))}))},degradeToICashier:function(){if(!this.pageCustomData.throttlePayBtn){this.pageCustomData.throttlePayBtn=!0,(0,u.reportMetric)(_,{payType:x});var e={auth:"v2",token:o.default.commonParams.token,tradeno:o.default.tradeno,pay_token:o.default.payToken,pay_success_url:o.default.merchantQueryParams.callbackPath,nb_app:o.default.staticData.nb_app,nb_location:o.default.commonParams.nb_location,nb_ci:o.default.commonParams.nb_ci,openid:o.default.commonParams.openid,app_id:o.default.commonParams.app_id,nb_uuid:o.default.commonParams.nb_uuid,ext_param:o.default.merchantQueryParams.extParam,outer_business_data:o.default.merchantQueryParams.extParam,degrade_ext_param:this.pageCustomData.standardParam,degradeFromMiniprogramSDK:1,callback_type:o.default.merchantQueryParams.callbackType},t={tradeno:o.default.tradeno,from:o.default.merchantQueryParams.from},a=n.default.getOrigin(),r="".concat(a,"/i/cashier/show/index?").concat(n.default.stringify(e));this.pageCustomData.callICashier=!0;var s="/finance-pay/pages/h5/index?weburl=".concat(encodeURIComponent(r),"&").concat(n.default.stringify(t));o.default.merchantQueryParams.rootPath&&(s="".concat(o.default.merchantQueryParams.rootPath).concat(s)),(0,l.redirectToCurrMiniprogram)(s)}},removeResultStorageSync:function(){wx.removeStorageSync(O)},callbackSpecialStorage:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";"117003"===e?o.default.setPayResultInfo(Y.success,V.mt):o.default.setPayResultInfo(Y.fail,V.mt,{message:"".concat(t,"(").concat(e,")")})},triggerSetPayResultInfo:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};o.default.setPayResultInfo(e.detail.payResultStatus,e.detail.resultSouceType,e.detail.errorMessage)},getFingerPrint:function(){return new Promise((function(e,t){try{p.finger.then((function(t){t.finger.g((function(t){e(t||"")}))}))}catch(e){t(e)}}))}}); 
 			}); 	require("packages/finance-pay/pages/cashier/index.js");
 		__wxRoute = 'packages/finance-pay/pages/promotion/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/finance-pay/pages/promotion/index.js';	define("packages/finance-pay/pages/promotion/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var a=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../common/monitor"),t=require("../../common/initialize"),r=a(require("../../common/env")),n=require("../../common/analytics"),o=a(require("../../common/util")),i=require("../../business/common-callback"),l=a(require("../../common/constants")),s=require("../../business/subscribe"),c=l.default.CASHIER_TYPE_FOR_BUSINESS;Page({data:{extParam:"",tradeno:"",haveDiscount:"",pageTitle:"",finalMoney:"",discount:"",showDiscountDetail:!1,hasCallback:!1,completeBtnThrottle:!1},onLoad:function(a){(0,e.reportMetric)("miniprogram_promotion_onload_start"),(0,t.init)(a),this.setData({extParam:r.default.merchantQueryParams.extParam,tradeno:r.default.tradeno},(function(){(0,e.reportMetric)("miniprogram_promotion_onload_end")}));var i=r.default.promotion,l=o.default.getProp(i,["dynamicLayout","jsData","transInfo","reduceDetail","text"],"");this.setData({haveDiscount:l,pageTitle:o.default.getProp(i,["dynamicLayout","jsData","transInfo","pageTitle"],""),finalMoney:o.default.getProp(i,["dynamicLayout","jsData","transInfo","finalMoney"],"").replace("¥",""),discount:o.default.getProp(i,["dynamicLayout","jsData","transInfo","reduceDetail","reducePage"],[]),payType:o.default.getProp(i,["dynamicLayout","jsData","transInfo","payTypeDesc"],"")}),l&&(0,n.moduleView)("b_pay_qbnjpkgd_mv",{tradeNo:r.default.tradeno})},onShow:function(){(0,n.pageView)("c_pay_szt8xg33",{tradeNo:r.default.tradeno}),wx.hideShareMenu({menus:["shareAppMessage","shareTimeline"]})},triggerDetail:function(){(0,n.moduleClick)("b_pay_qbnjpkgd_mc",{tradeNo:r.default.tradeno,type:this.data.showDiscountDetail?"收起详情":"展开详情"});var a=!this.data.showDiscountDetail;this.setData({showDiscountDetail:a})},callbackSDKPayFun:function(){if(!this.data.hasCallback){var a=r.default.payResultInfo,e=a.payResultStatus,t=a.resultSouceType,n=r.default.subscribeMessage,o={resultSouceType:t,cashierType:c.standardMiniprogramCashier};Object.keys(n).length>0&&(o.subscribeMessage=n),this.data.hasCallback=!0,(0,i.callbackSDKPay)(e,o)}},completeBtnHandler:function(){var a=this;this.data.completeBtnThrottle||(this.data.completeBtnThrottle=!0,(0,s.subscribeHandler)((function(){a.data.completeBtnThrottle=!1,a.callbackTypeHanler()})))},callbackTypeHanler:function(){if("navigateBack"===r.default.merchantQueryParams.callbackType)(0,i.backMiniprogram)(this.callbackSDKPayFun);else{var a=r.default.merchantQueryParams.callbackPath||"";(0,i.redirectToCurrMiniprogram)(a)}},onUnload:function(){this.callbackSDKPayFun()}}); 
 			}); 	require("packages/finance-pay/pages/promotion/index.js");
 		__wxRoute = 'packages/finance-pay/pages/h5/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/finance-pay/pages/h5/index.js';	define("packages/finance-pay/pages/h5/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../common/initialize"),n=e(require("../../common/env")),s=require("../../common/monitor"),o=e(require("../../common/constants")),r=o.default.cashierTypeForBusiness,i=o.default.payResult,l=o.default.payTypeForBusiness;Page({data:{weburl:""},customPageData:{hasMessage:!1},onLoad:function(e){(0,t.h5Init)(e),(0,s.reportMetric)("miniprogram_h5_onload_start");var a=decodeURIComponent(e.weburl);this.setData({weburl:a},(function(){(0,s.reportMetric)("miniprogram_h5_onload_end")}))},handleWebviewMessage:function(e){var a=e.detail.data,t=a&&a.length&&a[a.length-1];t.payResultStatus&&(this.customPageData.hasMessage=!0,this.callbackSDKPay(t.payResultStatus,{cashierType:r.standardH5Cashier,resultSouceType:t.resultSouceType,message:t.message||""}))},onUnload:function(){this.customPageData.hasMessage||(console.log("触发 h5 框架页面 onunload::"),this.callbackSDKPay(i.cancel,{cashierType:r.standardH5Cashier,resultSouceType:l.mt}))},callbackSDKPay:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},s=getApp();s.financePay&&s.financePay.callbackSDKPay?s.financePay.callbackSDKPay(e,a(a({},t),{},{tradeNo:n.default.tradeno})):console.log("非SDK3.0 接入，无回调处理::")}}); 
 			}); 	require("packages/finance-pay/pages/h5/index.js");
 	