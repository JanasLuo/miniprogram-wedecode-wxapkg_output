/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx5=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx5:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx5 || [];
function gz$gwx5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_1)return __WXML_GLOBAL__.ops_cached.$gwx5_1
__WXML_GLOBAL__.ops_cached.$gwx5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'报名参赛'])
Z([3,'main page-safe-bottom'])
Z([[2,'==='],[[7],[3,'showPage']],[1,true]])
Z([[6],[[7],[3,'detail']],[3,'id']])
Z([3,'enroll'])
Z([3,'width: 380rpx'])
Z([3,'primary'])
Z([3,'backDetail'])
Z([3,'toPlayerInfo'])
Z([3,'暂不填写'])
Z([3,'前往填写'])
Z([[7],[3,'showInfoTip']])
Z([[2,'==='],[[7],[3,'showPage']],[1,false]])
Z([3,'fail'])
})(__WXML_GLOBAL__.ops_cached.$gwx5_1);return __WXML_GLOBAL__.ops_cached.$gwx5_1
}
function gz$gwx5_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_2)return __WXML_GLOBAL__.ops_cached.$gwx5_2
__WXML_GLOBAL__.ops_cached.$gwx5_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'赛事详情'])
Z([[7],[3,'showPage']])
Z([3,'main page-safe-bottom'])
Z([3,'mt_30r pl_30r pr_30r'])
Z([[8],'wxParseData',[[6],[[7],[3,'remarks']],[3,'nodes']]])
Z([3,'wxParse'])
Z([3,'mb_20r'])
Z([[6],[[7],[3,'detail']],[3,'showAgreement']])
Z([3,'19'])
Z([3,'自愿参赛承诺书'])
Z([[2,'?:'],[[7],[3,'read']],[1,'onAgreeChange'],[1,'onAgreeShow']])
Z([3,'onAgreeShow'])
Z([[7],[3,'agree']])
Z([[2,'||'],[[6],[[7],[3,'detail']],[3,'buttonText']],[[6],[[7],[3,'detail']],[3,'enrollbtns']]])
Z([[2,'?:'],[[6],[[7],[3,'detail']],[3,'showAgreement']],[1,'5'],[1,'24']])
Z([3,'10'])
Z([[2,'&&'],[[6],[[7],[3,'detail']],[3,'countdownLabel']],[[2,'>'],[[6],[[7],[3,'detail']],[3,'countdown']],[1,0]]])
Z([3,'onCountdown'])
Z([3,'reload'])
Z([[6],[[7],[3,'detail']],[3,'countdown']])
Z([3,'14'])
Z([[2,'!'],[[7],[3,'mobilephone']]])
Z([3,'toRegister'])
Z([3,'primary'])
Z([[6],[[7],[3,'detail']],[3,'enrollbtns']])
Z(z[15])
Z(z[24])
Z([3,'id'])
Z([[2,'/'],[1,24],[[6],[[6],[[7],[3,'detail']],[3,'enrollbtns']],[3,'length']]])
Z([[2,'||'],[[6],[[7],[3,'detail']],[3,'buttonAction']],[1,'']])
Z([[6],[[7],[3,'item']],[3,'eventGuid']])
Z([[6],[[7],[3,'detail']],[3,'matchGuid']])
Z([[6],[[7],[3,'item']],[3,'disabled']])
Z(z[23])
Z([[6],[[7],[3,'detail']],[3,'buttonText']])
Z(z[15])
Z([3,'12'])
Z([[6],[[7],[3,'detail']],[3,'buttonTextSub']])
Z([[2,'||'],[[6],[[7],[3,'detail']],[3,'buttonSubAction']],[1,'']])
Z(z[23])
Z(z[36])
Z(z[29])
Z([[6],[[7],[3,'detail']],[3,'disabled']])
Z(z[23])
Z([[6],[[7],[3,'detail']],[3,'enrollInfo']])
Z(z[15])
Z([3,'180rpx'])
Z([3,'140rpx'])
Z([3,'138rpx'])
Z([3,'612rpx'])
Z([3,'720rpx'])
Z([[2,'==='],[[7],[3,'showPage']],[1,false]])
Z([3,'fail'])
Z([[7],[3,'showRegister']])
Z([[9],[[8],'icons',[[7],[3,'icons']]],[[8],'showShare',[[7],[3,'showShare']]]])
Z([3,'share'])
Z([3,'chinaopen'])
Z([3,'onAgreeConfirm'])
Z([3,'onAgreeCancel'])
Z([[7],[3,'showAgree']])
Z(z[9])
Z([a,[3,'https://wechat.fishfay.com/fila_kids_scan?to\x3dMatchDetail\x26id\x3d'],z[31],[3,'\x26share_uid\x3d'],[[7],[3,'uid']],[3,'\x26utm_source\x3d'],[[7],[3,'utm_source']]])
Z([[6],[[7],[3,'intro']],[3,'banner']])
Z([[7],[3,'showPoster']])
Z([a,[[6],[[7],[3,'detail']],[3,'startDateText']],[3,' — '],[[6],[[7],[3,'detail']],[3,'endDateText']]])
Z([a,[[6],[[7],[3,'detail']],[3,'matchCityText']],[3,' · '],[[6],[[7],[3,'detail']],[3,'address']]])
Z([3,'扫码查看赛事详情'])
Z([a,[[6],[[7],[3,'detail']],[3,'title']],[3,' '],[[6],[[7],[3,'detail']],[3,'matchLevelText']]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_2);return __WXML_GLOBAL__.ops_cached.$gwx5_2
}
function gz$gwx5_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_3)return __WXML_GLOBAL__.ops_cached.$gwx5_3
__WXML_GLOBAL__.ops_cached.$gwx5_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'比赛结果'])
Z([3,'table-body'])
Z([[6],[[7],[3,'roundInfo']],[3,'recordIcon']])
Z([[2,'!'],[[6],[[6],[[7],[3,'roundInfo']],[3,'matchRounds']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_3);return __WXML_GLOBAL__.ops_cached.$gwx5_3
}
function gz$gwx5_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_4)return __WXML_GLOBAL__.ops_cached.$gwx5_4
__WXML_GLOBAL__.ops_cached.$gwx5_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'showPage']],[1,false]])
Z([3,'fail'])
Z([[7],[3,'showPage']])
Z([3,'main page-safe-bottom'])
Z([[7],[3,'topH']])
Z([3,'https://img.fishfay.com/fila_kids_club/assets/tennis.267771aaa72840bc639a29453a54dce2.png'])
Z([3,'onTabChange'])
Z([[7],[3,'tabActive']])
Z([[7],[3,'tabs']])
Z([[2,'==='],[[7],[3,'tabActive']],[1,'list']])
Z([3,'#fff'])
Z([3,'onFilterChange'])
Z([[7],[3,'gameFilter']])
Z([[6],[[7],[3,'game']],[3,'params']])
Z([3,'tabs-content'])
Z(z[14])
Z([3,'tab-panel pl_30r pr_30r pt_20r'])
Z([[2,'!=='],[[7],[3,'tabActive']],[1,'intro']])
Z([[7],[3,'noticeContent']])
Z([3,'game-section'])
Z([[8],'wxParseData',[[6],[[7],[3,'noticeContent']],[3,'nodes']]])
Z([3,'wxParse'])
Z([[7],[3,'matchContent']])
Z(z[19])
Z([[8],'wxParseData',[[6],[[7],[3,'matchContent']],[3,'nodes']]])
Z(z[21])
Z([3,'tab-panel'])
Z([[2,'!=='],[[7],[3,'tabActive']],[1,'list']])
Z([[6],[[7],[3,'game']],[3,'list']])
Z([3,'id'])
Z([3,'toDetail'])
Z([3,'mt_30r'])
Z([[6],[[7],[3,'item']],[3,'matchGuid']])
Z([[7],[3,'item']])
Z([[2,'||'],[[6],[[7],[3,'matchInfos']],[3,'listImgUrl']],[[7],[3,'match_bg']]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'matchState']],[1,11]])
Z([a,[[6],[[7],[3,'item']],[3,'startDateText']],[3,'  |  '],[[6],[[7],[3,'item']],[3,'address']]])
Z([[6],[[7],[3,'item']],[3,'stateName']])
Z([a,[[6],[[7],[3,'item']],[3,'matchCityText']],[3,'站 · '],[[6],[[7],[3,'item']],[3,'matchLevelText']]])
Z([[10],[[7],[3,'game']]])
Z([3,'more'])
Z([[7],[3,'modules']])
Z([3,'180rpx'])
Z([3,'164rpx'])
Z([[6],[[7],[3,'matchInfos']],[3,'ranking']])
Z([3,'586rpx'])
Z([3,'760rpx'])
Z(z[42])
Z(z[43])
Z([[6],[[7],[3,'matchInfos']],[3,'points']])
Z(z[45])
Z([3,'920rpx'])
})(__WXML_GLOBAL__.ops_cached.$gwx5_4);return __WXML_GLOBAL__.ops_cached.$gwx5_4
}
function gz$gwx5_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_5)return __WXML_GLOBAL__.ops_cached.$gwx5_5
__WXML_GLOBAL__.ops_cached.$gwx5_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'参赛选手名单'])
Z([[7],[3,'showPage']])
Z([3,'main apply-members page-safe-bottom'])
Z([[7],[3,'topH']])
Z([[7],[3,'tabActive']])
Z([3,'onTabsChange'])
Z([3,'#002A65'])
Z([3,'nav-tabs-4'])
Z([3,'tabs-warp'])
Z([3,'64'])
Z([3,'4'])
Z(z[6])
Z([3,'#999'])
Z([[7],[3,'applyMembersList']])
Z([3,'index'])
Z([[7],[3,'index']])
Z([a,[[6],[[7],[3,'item']],[3,'levelText']],[[6],[[7],[3,'item']],[3,'eventNick']]])
Z([3,'content'])
Z([3,'members-header ml_10r mr_10r'])
Z([3,'8'])
Z(z[19])
Z(z[19])
Z(z[13])
Z(z[14])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'applyMembers']],[3,'length']],[1,0]])
Z([3,'list'])
Z([[6],[[7],[3,'item']],[3,'applyMembers']])
Z(z[25])
Z([3,'members'])
Z(z[19])
Z(z[19])
Z(z[19])
Z([[2,'==='],[[7],[3,'showPage']],[1,false]])
Z([3,'fail'])
})(__WXML_GLOBAL__.ops_cached.$gwx5_5);return __WXML_GLOBAL__.ops_cached.$gwx5_5
}
function gz$gwx5_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_6)return __WXML_GLOBAL__.ops_cached.$gwx5_6
__WXML_GLOBAL__.ops_cached.$gwx5_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'选手积分'])
Z([3,'main'])
Z([[6],[[7],[3,'info']],[3,'matchDetailLevel']])
Z([[7],[3,'roundIntergrals']])
Z([[6],[[7],[3,'item']],[3,'roundIcon']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_6);return __WXML_GLOBAL__.ops_cached.$gwx5_6
}
function gz$gwx5_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_7)return __WXML_GLOBAL__.ops_cached.$gwx5_7
__WXML_GLOBAL__.ops_cached.$gwx5_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'积分排行榜'])
Z([3,'main'])
Z([[2,'==='],[[7],[3,'showPage']],[1,false]])
Z([3,'fail'])
Z([[9],[[9],[[8],'loading',[[6],[[7],[3,'rankInfo']],[3,'loading']]],[[8],'more',[[6],[[7],[3,'rankInfo']],[3,'more']]]],[[8],'list',[[6],[[7],[3,'rankInfo']],[3,'list']]]])
Z([3,'more'])
Z([3,'onPickerClose'])
Z([3,'at-picker'])
Z([3,'bottom'])
Z([[6],[[7],[3,'picker']],[3,'show']])
Z(z[6])
Z([3,'onPickerConfirm'])
Z([[6],[[7],[3,'picker']],[3,'data']])
Z([[6],[[7],[3,'picker']],[3,'defaultIndex']])
Z(z[7])
Z([[6],[[7],[3,'picker']],[3,'title']])
Z([3,'name'])
})(__WXML_GLOBAL__.ops_cached.$gwx5_7);return __WXML_GLOBAL__.ops_cached.$gwx5_7
}
function gz$gwx5_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_8)return __WXML_GLOBAL__.ops_cached.$gwx5_8
__WXML_GLOBAL__.ops_cached.$gwx5_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'报名参赛'])
Z([3,'main result page-safe-bottom'])
Z([[2,'==='],[[7],[3,'showPage']],[1,true]])
Z([[7],[3,'success']])
Z([3,'报名成功！'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'detail']],[3,'applyPayState']],[1,1]],[[2,'==='],[[6],[[7],[3,'detail']],[3,'applyPayState']],[1,3]]])
Z([[2,'==='],[[6],[[7],[3,'detail']],[3,'applyPayState']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'detail']],[3,'applyPayState']],[1,2]])
Z([a,[3,'pt_32r pl_32r pr_32r '],[[2,'?:'],[[6],[[7],[3,'detail']],[3,'canPay']],[1,'flex jc_between ai_start'],[1,'']]])
Z([[6],[[7],[3,'detail']],[3,'canPay']])
Z([3,''])
Z([[2,'>'],[[6],[[7],[3,'detail']],[3,'applyPayExpireTime']],[1,0]])
Z([3,'getDetail'])
Z([[2,'*'],[[6],[[7],[3,'detail']],[3,'applyPayExpireTime']],[1,1000]])
Z([[2,'==='],[[6],[[7],[3,'detail']],[3,'applyPayState']],[1,4]])
Z([[2,'==='],[[6],[[7],[3,'detail']],[3,'applyPayState']],[1,5]])
Z([3,'pt_32r pb_32r pl_32r pr_32r'])
Z([[2,'!'],[[7],[3,'success']]])
Z([[6],[[6],[[7],[3,'detail']],[3,'coupon']],[3,'is_bind']])
Z([3,'mb_40r'])
Z([[7],[3,'coupon']])
Z([[2,'=='],[[6],[[7],[3,'coupon']],[3,'is_receive_all']],[1,false]])
Z([3,'getcollect'])
Z([3,'primary'])
Z([[6],[[6],[[7],[3,'benefits']],[3,'benefits']],[3,'benefits_cover']])
Z([[2,'||'],[[2,'||'],[[7],[3,'success']],[[2,'==='],[[6],[[7],[3,'detail']],[3,'applyPayState']],[1,1]]],[[2,'==='],[[6],[[7],[3,'detail']],[3,'applyPayState']],[1,3]]])
Z([[6],[[7],[3,'list']],[3,'length']])
Z(z[3])
Z(z[23])
Z(z[9])
Z([3,'enroll'])
Z(z[23])
Z(z[5])
Z(z[23])
Z([3,'gameQuit'])
Z([3,'我再想想'])
Z([3,'确定退赛'])
Z([[7],[3,'showQuit']])
Z([[7],[3,'showSuccess']])
Z([1,false])
Z([3,'申请成功'])
Z([3,'onSuccessHide'])
Z([3,'large'])
Z(z[23])
Z([[6],[[7],[3,'actions']],[3,'length']])
Z([[7],[3,'actions']])
Z([3,'onSheetClose'])
Z(z[46])
Z([3,'onSheetSelect'])
Z([3,'取消'])
Z([3,'at-action-sheet'])
Z([[7],[3,'showSheet']])
Z([3,'10000'])
Z([[2,'==='],[[7],[3,'showPage']],[1,false]])
Z([3,'fail'])
Z([[7],[3,'isTipsshow']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_8);return __WXML_GLOBAL__.ops_cached.$gwx5_8
}
function gz$gwx5_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_9)return __WXML_GLOBAL__.ops_cached.$gwx5_9
__WXML_GLOBAL__.ops_cached.$gwx5_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'matchText']],[1,'暂无数据'],[1,'对阵信息未更新']])
Z([[6],[[7],[3,'icons']],[3,'matchEmpty']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_9);return __WXML_GLOBAL__.ops_cached.$gwx5_9
}
function gz$gwx5_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_10)return __WXML_GLOBAL__.ops_cached.$gwx5_10
__WXML_GLOBAL__.ops_cached.$gwx5_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx5_10);return __WXML_GLOBAL__.ops_cached.$gwx5_10
}
function gz$gwx5_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_11)return __WXML_GLOBAL__.ops_cached.$gwx5_11
__WXML_GLOBAL__.ops_cached.$gwx5_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'list']])
Z([3,'index'])
Z([[7],[3,'item']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_11);return __WXML_GLOBAL__.ops_cached.$gwx5_11
}
function gz$gwx5_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_12)return __WXML_GLOBAL__.ops_cached.$gwx5_12
__WXML_GLOBAL__.ops_cached.$gwx5_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'data']])
Z([3,'index'])
Z([3,'row'])
Z([[6],[[7],[3,'item']],[3,'victory']])
Z([3,'score'])
Z([[6],[[7],[3,'item']],[3,'scores']])
Z(z[4])
Z([[7],[3,'score']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_12);return __WXML_GLOBAL__.ops_cached.$gwx5_12
}
function gz$gwx5_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_13)return __WXML_GLOBAL__.ops_cached.$gwx5_13
__WXML_GLOBAL__.ops_cached.$gwx5_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'list']])
Z([3,'groupName'])
Z([[6],[[7],[3,'item']],[3,'groupName']])
Z([[6],[[7],[3,'item']],[3,'results']])
Z([[6],[[7],[3,'item']],[3,'groupUsers']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_13);return __WXML_GLOBAL__.ops_cached.$gwx5_13
}
function gz$gwx5_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_14)return __WXML_GLOBAL__.ops_cached.$gwx5_14
__WXML_GLOBAL__.ops_cached.$gwx5_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx5_14);return __WXML_GLOBAL__.ops_cached.$gwx5_14
}
function gz$gwx5_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_15)return __WXML_GLOBAL__.ops_cached.$gwx5_15
__WXML_GLOBAL__.ops_cached.$gwx5_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([3,'border-radius: 20rpx;'])
Z([3,'bottom'])
Z([[7],[3,'show']])
Z([3,'onCancel'])
Z([3,'onConfirm'])
Z([[7],[3,'columns']])
Z([[7],[3,'selected']])
Z([[7],[3,'valueKey']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_15);return __WXML_GLOBAL__.ops_cached.$gwx5_15
}
function gz$gwx5_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_16)return __WXML_GLOBAL__.ops_cached.$gwx5_16
__WXML_GLOBAL__.ops_cached.$gwx5_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[2,'==='],[[7],[3,'pageType']],[1,1]],[1,'比赛排名'],[1,'对阵详情']])
Z([3,'main'])
Z([a,[3,'padding-bottom: '],[[7],[3,'bottomH']],[3,'rpx']])
Z([[2,'&&'],[[6],[[6],[[7],[3,'dict']],[3,'items']],[3,'length']],[[6],[[7],[3,'condition']],[3,'tournamentId']]])
Z([[6],[[7],[3,'condition']],[3,'currentItemId']])
Z([3,'onItemChange'])
Z([3,'#002965'])
Z([3,'tabs'])
Z([[6],[[7],[3,'dict']],[3,'items']])
Z([3,'value'])
Z([[6],[[7],[3,'item']],[3,'value']])
Z([[6],[[7],[3,'item']],[3,'label']])
Z([[2,'&&'],[[6],[[6],[[7],[3,'dict']],[3,'items']],[3,'length']],[[6],[[6],[[7],[3,'dict']],[3,'types']],[3,'length']]])
Z([3,'onTypeChange'])
Z([[6],[[7],[3,'dict']],[3,'types']])
Z([[6],[[7],[3,'condition']],[3,'typeIndex']])
Z([3,'label'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'condition']],[3,'type']],[[6],[[6],[[7],[3,'dict']],[3,'MODE']],[3,'KNOCKOUT']]],[[6],[[6],[[7],[3,'dict']],[3,'rounds']],[3,'length']]])
Z([[6],[[7],[3,'condition']],[3,'roundNum']])
Z([3,'onRoundChange'])
Z(z[6])
Z([[6],[[7],[3,'dict']],[3,'rounds']])
Z(z[9])
Z(z[10])
Z(z[11])
Z([[7],[3,'empty']])
Z([[2,'==='],[[7],[3,'pageType']],[1,1]])
Z([[6],[[7],[3,'matchResultData']],[3,'teamInfo']])
Z([[6],[[7],[3,'matchResultData']],[3,'title']])
Z([[2,'==='],[[6],[[7],[3,'condition']],[3,'type']],[[6],[[6],[[7],[3,'dict']],[3,'MODE']],[3,'GROUP']]])
Z([[6],[[7],[3,'matchTableListData']],[3,'groupMatches']])
Z([[6],[[7],[3,'matchTableListData']],[3,'teams']])
Z([[6],[[7],[3,'matchSingleListData']],[3,'teams']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_16);return __WXML_GLOBAL__.ops_cached.$gwx5_16
}
__WXML_GLOBAL__.ops_set.$gwx5=z;
__WXML_GLOBAL__.ops_init.$gwx5=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/game/enroll/index.wxml','/template/fail.wxml','./pages/game/match/index.wxml','/template/wxParse/wxParse.wxml','/template/share.wxml','/template/poster.wxml','./pages/game/my-result/index.wxml','./pages/game/overview/index.wxml','/template/more.wxml','./pages/game/player-list/index.wxml','./pages/game/player-rank/index.wxml','./pages/game/ranking/index.wxml','./pages/game/result/index.wxml','./pages/game/versus/components/match-empty/index.wxml','./pages/game/versus/components/match-result/index.wxml','./pages/game/versus/components/match-single-list/index.wxml','./pages/game/versus/components/match-single/index.wxml','./pages/game/versus/components/match-table-list/index.wxml','./pages/game/versus/components/match-table/index.wxml','./pages/game/versus/components/mode-picker/index.wxml','./pages/game/versus/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_1()
var oB=e_[x[0]].i
_ai(oB,x[1],e_,x[0],1,1)
var xC=_n('navbar')
_rz(z,xC,'title',0,e,s,gg)
_(r,xC)
var oD=_n('view')
_rz(z,oD,'class',1,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,2,e,s,gg)){fE.wxVkey=1
var hG=_n('section-title')
_(fE,hG)
var cF=_v()
_(fE,cF)
if(_oz(z,3,e,s,gg)){cF.wxVkey=1
var oH=_n('footer-bar')
var cI=_mz(z,'van-button',['square',-1,'bind:click',4,'customStyle',1,'type',2],[],e,s,gg)
_(oH,cI)
_(cF,oH)
}
var oJ=_mz(z,'van-dialog',['showCancelButton',-1,'useSlot',-1,'bind:cancel',7,'bind:confirm',1,'cancelButtonText',2,'confirmButtonText',3,'show',4],[],e,s,gg)
_(fE,oJ)
cF.wxXCkey=1
cF.wxXCkey=3
}
else if(_oz(z,12,e,s,gg)){fE.wxVkey=2
var lK=_v()
_(fE,lK)
var aL=_oz(z,13,e,s,gg)
var tM=_gd(x[0],aL,e_,d_)
if(tM){
var eN={}
var cur_globalf=gg.f
lK.wxXCkey=3
tM(eN,eN,lK,gg)
gg.f=cur_globalf
}
else _w(aL,x[0],3,3327)
}
fE.wxXCkey=1
fE.wxXCkey=3
_(r,oD)
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
d_[x[2]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx5_2()
var oP=e_[x[2]].i
_ai(oP,x[3],e_,x[2],1,1)
_ai(oP,x[1],e_,x[2],2,2)
_ai(oP,x[4],e_,x[2],3,2)
_ai(oP,x[5],e_,x[2],4,2)
var oR=_n('navbar')
_rz(z,oR,'title',0,e,s,gg)
_(r,oR)
var xQ=_v()
_(r,xQ)
if(_oz(z,1,e,s,gg)){xQ.wxVkey=1
var fS=_n('view')
_rz(z,fS,'class',2,e,s,gg)
var cT=_n('section-title')
_(fS,cT)
var hU=_n('view')
_rz(z,hU,'class',3,e,s,gg)
var oV=_n('section-title')
_(hU,oV)
var cW=_v()
_(hU,cW)
var oX=_oz(z,5,e,s,gg)
var lY=_gd(x[2],oX,e_,d_)
if(lY){
var aZ=_1z(z,4,e,s,gg) || {}
var cur_globalf=gg.f
cW.wxXCkey=3
lY(aZ,aZ,cW,gg)
gg.f=cur_globalf
}
else _w(oX,x[2],6,1328)
_(fS,hU)
_(xQ,fS)
var t1=_n('footer-bar')
var e2=_n('van-row')
_rz(z,e2,'customClass',6,e,s,gg)
var b3=_v()
_(e2,b3)
if(_oz(z,7,e,s,gg)){b3.wxVkey=1
var x5=_n('van-col')
_rz(z,x5,'span',8,e,s,gg)
var o6=_mz(z,'agreement-checkbox',['agreement',9,'bind:change',1,'bind:viewAgreement',2,'checked',3],[],e,s,gg)
_(x5,o6)
_(b3,x5)
}
var o4=_v()
_(e2,o4)
if(_oz(z,13,e,s,gg)){o4.wxVkey=1
var f7=_n('van-col')
_rz(z,f7,'span',14,e,s,gg)
_(o4,f7)
}
b3.wxXCkey=1
b3.wxXCkey=3
o4.wxXCkey=1
o4.wxXCkey=3
_(t1,e2)
var c8=_n('van-row')
var h9=_n('van-col')
_rz(z,h9,'span',15,e,s,gg)
var o0=_v()
_(h9,o0)
if(_oz(z,16,e,s,gg)){o0.wxVkey=1
var cAB=_mz(z,'van-count-down',['useSlot',-1,'bind:change',17,'bind:finish',1,'time',2],[],e,s,gg)
_(o0,cAB)
}
o0.wxXCkey=1
o0.wxXCkey=3
_(c8,h9)
var oBB=_n('van-col')
_rz(z,oBB,'span',20,e,s,gg)
var lCB=_v()
_(oBB,lCB)
if(_oz(z,21,e,s,gg)){lCB.wxVkey=1
var aDB=_mz(z,'van-button',['block',-1,'square',-1,'bind:click',22,'type',1],[],e,s,gg)
_(lCB,aDB)
}
else if(_oz(z,24,e,s,gg)){lCB.wxVkey=2
var tEB=_n('van-row')
_rz(z,tEB,'gutter',25,e,s,gg)
var eFB=_v()
_(tEB,eFB)
var bGB=function(xIB,oHB,oJB,gg){
var cLB=_n('van-col')
_rz(z,cLB,'span',28,xIB,oHB,gg)
var hMB=_mz(z,'van-button',['block',-1,'square',-1,'bind:click',29,'data-event-guid',1,'data-match-guid',2,'disabled',3,'type',4],[],xIB,oHB,gg)
_(cLB,hMB)
_(oJB,cLB)
return oJB
}
eFB.wxXCkey=4
_2z(z,26,bGB,e,s,gg,eFB,'item','index','id')
_(lCB,tEB)
}
else if(_oz(z,34,e,s,gg)){lCB.wxVkey=3
var oNB=_n('van-row')
_rz(z,oNB,'gutter',35,e,s,gg)
var cOB=_n('van-col')
_rz(z,cOB,'span',36,e,s,gg)
var oPB=_v()
_(cOB,oPB)
if(_oz(z,37,e,s,gg)){oPB.wxVkey=1
var lQB=_mz(z,'van-button',['block',-1,'plain',-1,'square',-1,'bind:click',38,'type',1],[],e,s,gg)
_(oPB,lQB)
}
else{oPB.wxVkey=2
}
oPB.wxXCkey=1
oPB.wxXCkey=3
_(oNB,cOB)
var aRB=_n('van-col')
_rz(z,aRB,'span',40,e,s,gg)
var tSB=_mz(z,'van-button',['block',-1,'square',-1,'bind:click',41,'disabled',1,'type',2],[],e,s,gg)
var eTB=_v()
_(tSB,eTB)
if(_oz(z,44,e,s,gg)){eTB.wxVkey=1
}
eTB.wxXCkey=1
_(aRB,tSB)
_(oNB,aRB)
_(lCB,oNB)
}
else{lCB.wxVkey=4
var bUB=_n('van-row')
_rz(z,bUB,'gutter',45,e,s,gg)
_(lCB,bUB)
}
lCB.wxXCkey=1
lCB.wxXCkey=3
lCB.wxXCkey=3
lCB.wxXCkey=3
lCB.wxXCkey=3
_(c8,oBB)
_(t1,c8)
_(xQ,t1)
var oVB=_mz(z,'movable-float',['bottom',46,'height',1,'width',2,'x',3,'y',4],[],e,s,gg)
_(xQ,oVB)
}
else if(_oz(z,51,e,s,gg)){xQ.wxVkey=2
var xWB=_v()
_(xQ,xWB)
var oXB=_oz(z,52,e,s,gg)
var fYB=_gd(x[2],oXB,e_,d_)
if(fYB){
var cZB={}
var cur_globalf=gg.f
xWB.wxXCkey=3
fYB(cZB,cZB,xWB,gg)
gg.f=cur_globalf
}
else _w(oXB,x[2],8,47)
}
var h1B=_n('register-dialog')
_rz(z,h1B,'showRegister',53,e,s,gg)
_(r,h1B)
var o2B=_v()
_(r,o2B)
var c3B=_oz(z,55,e,s,gg)
var o4B=_gd(x[2],c3B,e_,d_)
if(o4B){
var l5B=_1z(z,54,e,s,gg) || {}
var cur_globalf=gg.f
o2B.wxXCkey=3
o4B(l5B,l5B,o2B,gg)
gg.f=cur_globalf
}
else _w(c3B,x[2],12,14)
var a6B=_mz(z,'agreement-popup',['alias',56,'bind:agree',1,'bind:disagree',2,'show',3,'title',4],[],e,s,gg)
_(r,a6B)
var t7B=_mz(z,'poster-popup',['code',61,'image',1,'show',2,'text1',3,'text2',4,'tip',5,'title',6],[],e,s,gg)
t7B.rawAttr={"model:show":"{{showPoster}}",};_(r,t7B)
xQ.wxXCkey=1
xQ.wxXCkey=3
oP.pop()
oP.pop()
oP.pop()
oP.pop()
return r
}
e_[x[2]]={f:m1,j:[],i:[],ti:[x[3],x[1],x[4],x[5]],ic:[]}
d_[x[6]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx5_3()
var b9B=e_[x[6]].i
_ai(b9B,x[1],e_,x[6],1,1)
var o0B=_n('navbar')
_rz(z,o0B,'title',0,e,s,gg)
_(r,o0B)
var xAC=_n('view')
_rz(z,xAC,'class',1,e,s,gg)
var oBC=_v()
_(xAC,oBC)
if(_oz(z,2,e,s,gg)){oBC.wxVkey=1
}
var fCC=_v()
_(xAC,fCC)
if(_oz(z,3,e,s,gg)){fCC.wxVkey=1
}
oBC.wxXCkey=1
fCC.wxXCkey=1
_(r,xAC)
b9B.pop()
return r
}
e_[x[6]]={f:m2,j:[],i:[],ti:[x[1]],ic:[]}
d_[x[7]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx5_4()
var hEC=e_[x[7]].i
_ai(hEC,x[3],e_,x[7],1,1)
_ai(hEC,x[1],e_,x[7],2,2)
_ai(hEC,x[8],e_,x[7],3,2)
var oHC=_n('navbar')
_(r,oHC)
var oFC=_v()
_(r,oFC)
if(_oz(z,0,e,s,gg)){oFC.wxVkey=1
var lIC=_v()
_(oFC,lIC)
var aJC=_oz(z,1,e,s,gg)
var tKC=_gd(x[7],aJC,e_,d_)
if(tKC){
var eLC={}
var cur_globalf=gg.f
lIC.wxXCkey=3
tKC(eLC,eLC,lIC,gg)
gg.f=cur_globalf
}
else _w(aJC,x[7],5,47)
}
var cGC=_v()
_(r,cGC)
if(_oz(z,2,e,s,gg)){cGC.wxVkey=1
var bMC=_n('view')
_rz(z,bMC,'class',3,e,s,gg)
var oNC=_n('van-sticky')
_rz(z,oNC,'offsetTop',4,e,s,gg)
var oPC=_mz(z,'activity-tabs',['bgIcon',5,'bind:change',1,'active',2,'tabs',3],[],e,s,gg)
oPC.rawAttr={"model:active":"{{tabActive}}",};_(oNC,oPC)
var xOC=_v()
_(oNC,xOC)
if(_oz(z,9,e,s,gg)){xOC.wxVkey=1
var fQC=_mz(z,'filter-bar',['background',10,'bind:change',1,'configs',2,'defaultValues',3],[],e,s,gg)
_(xOC,fQC)
}
xOC.wxXCkey=1
xOC.wxXCkey=3
_(bMC,oNC)
var cRC=_mz(z,'view',['class',14,'id',1],[],e,s,gg)
var hSC=_mz(z,'view',['class',16,'hidden',1],[],e,s,gg)
var oTC=_v()
_(hSC,oTC)
if(_oz(z,18,e,s,gg)){oTC.wxVkey=1
var oVC=_n('view')
_rz(z,oVC,'class',19,e,s,gg)
var lWC=_n('section-title')
_(oVC,lWC)
var aXC=_v()
_(oVC,aXC)
var tYC=_oz(z,21,e,s,gg)
var eZC=_gd(x[7],tYC,e_,d_)
if(eZC){
var b1C=_1z(z,20,e,s,gg) || {}
var cur_globalf=gg.f
aXC.wxXCkey=3
eZC(b1C,b1C,aXC,gg)
gg.f=cur_globalf
}
else _w(tYC,x[7],6,1326)
_(oTC,oVC)
}
var cUC=_v()
_(hSC,cUC)
if(_oz(z,22,e,s,gg)){cUC.wxVkey=1
var o2C=_n('view')
_rz(z,o2C,'class',23,e,s,gg)
var x3C=_n('section-title')
_(o2C,x3C)
var o4C=_v()
_(o2C,o4C)
var f5C=_oz(z,25,e,s,gg)
var c6C=_gd(x[7],f5C,e_,d_)
if(c6C){
var h7C=_1z(z,24,e,s,gg) || {}
var cur_globalf=gg.f
o4C.wxXCkey=3
c6C(h7C,h7C,o4C,gg)
gg.f=cur_globalf
}
else _w(f5C,x[7],6,1532)
_(cUC,o2C)
}
oTC.wxXCkey=1
oTC.wxXCkey=3
cUC.wxXCkey=1
cUC.wxXCkey=3
_(cRC,hSC)
var o8C=_mz(z,'view',['class',26,'hidden',1],[],e,s,gg)
var c9C=_v()
_(o8C,c9C)
var o0C=function(aBD,lAD,tCD,gg){
var bED=_mz(z,'view',['bind:tap',30,'class',1,'data-id',2,'data-item',3],[],aBD,lAD,gg)
var oFD=_mz(z,'match-card',['bg',34,'ended',1,'subTitle',2,'tag',3,'title',4],[],aBD,lAD,gg)
_(bED,oFD)
_(tCD,bED)
return tCD
}
c9C.wxXCkey=4
_2z(z,28,o0C,e,s,gg,c9C,'item','index','id')
var xGD=_v()
_(o8C,xGD)
var oHD=_oz(z,40,e,s,gg)
var fID=_gd(x[7],oHD,e_,d_)
if(fID){
var cJD=_1z(z,39,e,s,gg) || {}
var cur_globalf=gg.f
xGD.wxXCkey=3
fID(cJD,cJD,xGD,gg)
gg.f=cur_globalf
}
else _w(oHD,x[7],6,2105)
_(cRC,o8C)
var hKD=_n('custom-module')
_rz(z,hKD,'content',41,e,s,gg)
_(cRC,hKD)
_(bMC,cRC)
var oLD=_mz(z,'movable-float',['height',42,'width',1,'wx',2,'x',3,'y',4],[],e,s,gg)
_(bMC,oLD)
var cMD=_mz(z,'movable-float',['height',47,'width',1,'wx',2,'x',3,'y',4],[],e,s,gg)
_(bMC,cMD)
_(cGC,bMC)
}
oFC.wxXCkey=1
cGC.wxXCkey=1
cGC.wxXCkey=3
hEC.pop()
hEC.pop()
hEC.pop()
return r
}
e_[x[7]]={f:m3,j:[],i:[],ti:[x[3],x[1],x[8]],ic:[]}
d_[x[9]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx5_5()
var lOD=e_[x[9]].i
_ai(lOD,x[1],e_,x[9],1,1)
_ai(lOD,x[8],e_,x[9],2,2)
var tQD=_n('navbar')
_rz(z,tQD,'title',0,e,s,gg)
_(r,tQD)
var aPD=_v()
_(r,aPD)
if(_oz(z,1,e,s,gg)){aPD.wxVkey=1
var eRD=_n('view')
_rz(z,eRD,'class',2,e,s,gg)
var bSD=_n('van-sticky')
_rz(z,bSD,'offsetTop',3,e,s,gg)
var oTD=_mz(z,'van-tabs',['active',4,'bind:change',1,'color',2,'customClass',3,'id',4,'lineWidth',5,'swipeThreshold',6,'titleActiveColor',7,'titleInactiveColor',8],[],e,s,gg)
var xUD=_v()
_(oTD,xUD)
var oVD=function(cXD,fWD,hYD,gg){
var c1D=_mz(z,'van-tab',['name',15,'title',1],[],cXD,fWD,gg)
_(hYD,c1D)
return hYD
}
xUD.wxXCkey=4
_2z(z,13,oVD,e,s,gg,xUD,'item','index','index')
_(bSD,oTD)
_(eRD,bSD)
var o2D=_n('view')
_rz(z,o2D,'class',17,e,s,gg)
var l3D=_n('van-row')
_rz(z,l3D,'customClass',18,e,s,gg)
var a4D=_n('van-col')
_rz(z,a4D,'span',19,e,s,gg)
_(l3D,a4D)
var t5D=_n('van-col')
_rz(z,t5D,'span',20,e,s,gg)
_(l3D,t5D)
var e6D=_n('van-col')
_rz(z,e6D,'span',21,e,s,gg)
_(l3D,e6D)
_(o2D,l3D)
var b7D=_v()
_(o2D,b7D)
var o8D=function(o0D,x9D,fAE,gg){
var hCE=_v()
_(fAE,hCE)
if(_oz(z,24,o0D,x9D,gg)){hCE.wxVkey=1
var oDE=_v()
_(hCE,oDE)
var cEE=function(lGE,oFE,aHE,gg){
var eJE=_n('van-row')
_rz(z,eJE,'customClass',28,lGE,oFE,gg)
var bKE=_n('van-col')
_rz(z,bKE,'span',29,lGE,oFE,gg)
_(eJE,bKE)
var oLE=_n('van-col')
_rz(z,oLE,'span',30,lGE,oFE,gg)
_(eJE,oLE)
var xME=_n('van-col')
_rz(z,xME,'span',31,lGE,oFE,gg)
_(eJE,xME)
_(aHE,eJE)
return aHE
}
oDE.wxXCkey=4
_2z(z,26,cEE,o0D,x9D,gg,oDE,'list','index','list')
}
else{hCE.wxVkey=2
}
hCE.wxXCkey=1
hCE.wxXCkey=3
return fAE
}
b7D.wxXCkey=4
_2z(z,22,o8D,e,s,gg,b7D,'item','index','index')
_(eRD,o2D)
_(aPD,eRD)
}
else if(_oz(z,32,e,s,gg)){aPD.wxVkey=2
var oNE=_v()
_(aPD,oNE)
var fOE=_oz(z,33,e,s,gg)
var cPE=_gd(x[9],fOE,e_,d_)
if(cPE){
var hQE={}
var cur_globalf=gg.f
oNE.wxXCkey=3
cPE(hQE,hQE,oNE,gg)
gg.f=cur_globalf
}
else _w(fOE,x[9],6,47)
}
aPD.wxXCkey=1
aPD.wxXCkey=3
lOD.pop()
lOD.pop()
return r
}
e_[x[9]]={f:m4,j:[],i:[],ti:[x[1],x[8]],ic:[]}
d_[x[10]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx5_6()
var cSE=e_[x[10]].i
_ai(cSE,x[1],e_,x[10],1,1)
var oTE=_n('navbar')
_rz(z,oTE,'title',0,e,s,gg)
_(r,oTE)
var lUE=_n('view')
_rz(z,lUE,'class',1,e,s,gg)
var aVE=_v()
_(lUE,aVE)
if(_oz(z,2,e,s,gg)){aVE.wxVkey=1
}
var tWE=_v()
_(lUE,tWE)
var eXE=function(oZE,bYE,x1E,gg){
var f3E=_v()
_(x1E,f3E)
if(_oz(z,4,oZE,bYE,gg)){f3E.wxVkey=1
}
f3E.wxXCkey=1
return x1E
}
tWE.wxXCkey=2
_2z(z,3,eXE,e,s,gg,tWE,'item','index','')
aVE.wxXCkey=1
_(r,lUE)
cSE.pop()
return r
}
e_[x[10]]={f:m5,j:[],i:[],ti:[x[1]],ic:[]}
d_[x[11]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx5_7()
var h5E=e_[x[11]].i
_ai(h5E,x[1],e_,x[11],1,1)
_ai(h5E,x[8],e_,x[11],2,2)
var o6E=_n('navbar')
_rz(z,o6E,'title',0,e,s,gg)
_(r,o6E)
var c7E=_n('view')
_rz(z,c7E,'class',1,e,s,gg)
var o8E=_v()
_(c7E,o8E)
if(_oz(z,2,e,s,gg)){o8E.wxVkey=1
var l9E=_v()
_(o8E,l9E)
var a0E=_oz(z,3,e,s,gg)
var tAF=_gd(x[11],a0E,e_,d_)
if(tAF){
var eBF={}
var cur_globalf=gg.f
l9E.wxXCkey=3
tAF(eBF,eBF,l9E,gg)
gg.f=cur_globalf
}
else _w(a0E,x[11],4,66)
}
else{o8E.wxVkey=2
var bCF=_v()
_(o8E,bCF)
var oDF=_oz(z,5,e,s,gg)
var xEF=_gd(x[11],oDF,e_,d_)
if(xEF){
var oFF=_1z(z,4,e,s,gg) || {}
var cur_globalf=gg.f
bCF.wxXCkey=3
xEF(oFF,oFF,bCF,gg)
gg.f=cur_globalf
}
else _w(oDF,x[11],4,2825)
}
o8E.wxXCkey=1
_(r,c7E)
var fGF=_mz(z,'van-popup',['closeOnClickOverlay',-1,'round',-1,'bind:close',6,'class',1,'position',2,'show',3],[],e,s,gg)
var cHF=_mz(z,'van-picker',['showToolbar',-1,'bind:cancel',10,'bind:confirm',1,'columns',2,'defaultIndex',3,'id',4,'title',5,'valueKey',6],[],e,s,gg)
_(fGF,cHF)
_(r,fGF)
h5E.pop()
h5E.pop()
return r
}
e_[x[11]]={f:m6,j:[],i:[],ti:[x[1],x[8]],ic:[]}
d_[x[12]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx5_8()
var oJF=e_[x[12]].i
_ai(oJF,x[1],e_,x[12],1,1)
var cKF=_n('navbar')
_rz(z,cKF,'title',0,e,s,gg)
_(r,cKF)
var oLF=_n('view')
_rz(z,oLF,'class',1,e,s,gg)
var lMF=_v()
_(oLF,lMF)
if(_oz(z,2,e,s,gg)){lMF.wxVkey=1
var aNF=_v()
_(lMF,aNF)
if(_oz(z,3,e,s,gg)){aNF.wxVkey=1
var ePF=_n('success')
_rz(z,ePF,'title',4,e,s,gg)
_(aNF,ePF)
}
else{aNF.wxVkey=2
var bQF=_v()
_(aNF,bQF)
if(_oz(z,5,e,s,gg)){bQF.wxVkey=1
var oRF=_v()
_(bQF,oRF)
if(_oz(z,6,e,s,gg)){oRF.wxVkey=1
}
oRF.wxXCkey=1
}
else if(_oz(z,7,e,s,gg)){bQF.wxVkey=2
var xSF=_n('view')
_rz(z,xSF,'class',8,e,s,gg)
var oTF=_v()
_(xSF,oTF)
if(_oz(z,9,e,s,gg)){oTF.wxVkey=1
var fUF=_n('view')
_rz(z,fUF,'class',10,e,s,gg)
var cVF=_v()
_(fUF,cVF)
if(_oz(z,11,e,s,gg)){cVF.wxVkey=1
var hWF=_mz(z,'van-count-down',['bind:finish',12,'time',1],[],e,s,gg)
_(cVF,hWF)
}
else{cVF.wxVkey=2
}
cVF.wxXCkey=1
cVF.wxXCkey=3
_(oTF,fUF)
}
else{oTF.wxVkey=2
}
oTF.wxXCkey=1
oTF.wxXCkey=3
_(bQF,xSF)
}
else if(_oz(z,14,e,s,gg)){bQF.wxVkey=3
}
else if(_oz(z,15,e,s,gg)){bQF.wxVkey=4
}
bQF.wxXCkey=1
bQF.wxXCkey=3
}
var oXF=_n('view')
_rz(z,oXF,'class',16,e,s,gg)
var cYF=_v()
_(oXF,cYF)
if(_oz(z,17,e,s,gg)){cYF.wxVkey=1
var t3F=_n('section-title')
_(cYF,t3F)
}
var oZF=_v()
_(oXF,oZF)
if(_oz(z,18,e,s,gg)){oZF.wxVkey=1
var e4F=_n('view')
_rz(z,e4F,'class',19,e,s,gg)
var o6F=_n('coupon-list')
_rz(z,o6F,'coupon',20,e,s,gg)
_(e4F,o6F)
var b5F=_v()
_(e4F,b5F)
if(_oz(z,21,e,s,gg)){b5F.wxVkey=1
var x7F=_mz(z,'van-button',['block',-1,'bindtap',22,'type',1],[],e,s,gg)
_(b5F,x7F)
}
b5F.wxXCkey=1
b5F.wxXCkey=3
_(oZF,e4F)
}
var l1F=_v()
_(oXF,l1F)
if(_oz(z,24,e,s,gg)){l1F.wxVkey=1
var o8F=_n('section-title')
_(l1F,o8F)
}
var a2F=_v()
_(oXF,a2F)
if(_oz(z,25,e,s,gg)){a2F.wxVkey=1
var f9F=_v()
_(a2F,f9F)
if(_oz(z,26,e,s,gg)){f9F.wxVkey=1
var c0F=_n('section-title')
_(f9F,c0F)
}
f9F.wxXCkey=1
f9F.wxXCkey=3
}
cYF.wxXCkey=1
cYF.wxXCkey=3
oZF.wxXCkey=1
oZF.wxXCkey=3
l1F.wxXCkey=1
l1F.wxXCkey=3
a2F.wxXCkey=1
a2F.wxXCkey=3
_(lMF,oXF)
var hAG=_n('footer-bar')
var oBG=_v()
_(hAG,oBG)
if(_oz(z,27,e,s,gg)){oBG.wxVkey=1
var cCG=_mz(z,'van-button',['block',-1,'square',-1,'type',28],[],e,s,gg)
_(oBG,cCG)
}
else if(_oz(z,29,e,s,gg)){oBG.wxVkey=2
var oDG=_mz(z,'van-button',['block',-1,'square',-1,'bind:click',30,'type',1],[],e,s,gg)
_(oBG,oDG)
}
else if(_oz(z,32,e,s,gg)){oBG.wxVkey=3
var lEG=_mz(z,'van-button',['block',-1,'square',-1,'type',33],[],e,s,gg)
_(oBG,lEG)
}
oBG.wxXCkey=1
oBG.wxXCkey=3
oBG.wxXCkey=3
oBG.wxXCkey=3
_(lMF,hAG)
var aFG=_mz(z,'van-dialog',['showCancelButton',-1,'useSlot',-1,'bind:confirm',34,'cancelButtonText',1,'confirmButtonText',2,'show',3],[],e,s,gg)
_(lMF,aFG)
var tGG=_mz(z,'van-dialog',['useSlot',-1,'show',38,'showConfirmButton',1,'title',2],[],e,s,gg)
var eHG=_mz(z,'van-button',['round',-1,'bind:click',41,'size',1,'type',2],[],e,s,gg)
_(tGG,eHG)
_(lMF,tGG)
var tOF=_v()
_(lMF,tOF)
if(_oz(z,44,e,s,gg)){tOF.wxVkey=1
var bIG=_mz(z,'van-action-sheet',['closeOnClickOverlay',-1,'actions',45,'bind:cancel',1,'bind:close',2,'bind:select',3,'cancelText',4,'class',5,'show',6,'zIndex',7],[],e,s,gg)
_(tOF,bIG)
}
aNF.wxXCkey=1
aNF.wxXCkey=3
aNF.wxXCkey=3
tOF.wxXCkey=1
tOF.wxXCkey=3
}
else if(_oz(z,53,e,s,gg)){lMF.wxVkey=2
var oJG=_v()
_(lMF,oJG)
var xKG=_oz(z,54,e,s,gg)
var oLG=_gd(x[12],xKG,e_,d_)
if(oLG){
var fMG={}
var cur_globalf=gg.f
oJG.wxXCkey=3
oLG(fMG,fMG,oJG,gg)
gg.f=cur_globalf
}
else _w(xKG,x[12],3,6255)
}
lMF.wxXCkey=1
lMF.wxXCkey=3
_(r,oLF)
var cNG=_n('subscribe-msg-tips')
_rz(z,cNG,'isTipsshow',55,e,s,gg)
_(r,cNG)
oJF.pop()
return r
}
e_[x[12]]={f:m7,j:[],i:[],ti:[x[1]],ic:[]}
d_[x[13]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx5_9()
var oPG=_mz(z,'van-empty',['description',0,'image',1],[],e,s,gg)
_(r,oPG)
return r
}
e_[x[13]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx5_10()
return r
}
e_[x[14]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx5_11()
var lSG=_v()
_(r,lSG)
var aTG=function(eVG,tUG,bWG,gg){
var xYG=_n('match-single')
_rz(z,xYG,'data',2,eVG,tUG,gg)
_(bWG,xYG)
return bWG
}
lSG.wxXCkey=4
_2z(z,0,aTG,e,s,gg,lSG,'item','index','index')
return r
}
e_[x[15]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx5_12()
var f1G=_v()
_(r,f1G)
var c2G=function(o4G,h3G,c5G,gg){
var l7G=_n('view')
_rz(z,l7G,'class',2,o4G,h3G,gg)
var a8G=_v()
_(l7G,a8G)
if(_oz(z,3,o4G,h3G,gg)){a8G.wxVkey=1
}
var t9G=_v()
_(l7G,t9G)
var e0G=function(oBH,bAH,xCH,gg){
var fEH=_v()
_(xCH,fEH)
if(_oz(z,7,oBH,bAH,gg)){fEH.wxVkey=1
}
fEH.wxXCkey=1
return xCH
}
t9G.wxXCkey=2
_2z(z,5,e0G,o4G,h3G,gg,t9G,'score','index','score')
a8G.wxXCkey=1
_(c5G,l7G)
return c5G
}
f1G.wxXCkey=2
_2z(z,0,c2G,e,s,gg,f1G,'item','index','index')
return r
}
e_[x[16]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx5_13()
var hGH=_v()
_(r,hGH)
var oHH=function(oJH,cIH,lKH,gg){
var tMH=_mz(z,'match-table',['name',2,'results',1,'users',2],[],oJH,cIH,gg)
_(lKH,tMH)
return lKH
}
hGH.wxXCkey=4
_2z(z,0,oHH,e,s,gg,hGH,'item','index','groupName')
return r
}
e_[x[17]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[18]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx5_14()
return r
}
e_[x[18]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[19]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx5_15()
var oPH=_mz(z,'van-popup',['bind:close',0,'customStyle',1,'position',1,'show',2],[],e,s,gg)
var xQH=_mz(z,'van-picker',['showToolbar',-1,'ti',-1,'bind:cancel',4,'bind:confirm',1,'columns',2,'defaultIndex',3,'valueKey',4],[],e,s,gg)
_(oPH,xQH)
_(r,oPH)
return r
}
e_[x[19]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[20]]={}
var m15=function(e,s,r,gg){
var z=gz$gwx5_16()
var fSH=e_[x[20]].i
_ai(fSH,x[8],e_,x[20],1,1)
var cTH=_n('navbar')
_rz(z,cTH,'title',0,e,s,gg)
_(r,cTH)
var hUH=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var oVH=_v()
_(hUH,oVH)
if(_oz(z,3,e,s,gg)){oVH.wxVkey=1
var aZH=_mz(z,'van-tabs',['active',4,'bind:change',1,'color',2,'id',3],[],e,s,gg)
var t1H=_v()
_(aZH,t1H)
var e2H=function(o4H,b3H,x5H,gg){
var f7H=_mz(z,'van-tab',['name',10,'title',1],[],o4H,b3H,gg)
_(x5H,f7H)
return x5H
}
t1H.wxXCkey=4
_2z(z,8,e2H,e,s,gg,t1H,'item','index','value')
_(oVH,aZH)
}
var cWH=_v()
_(hUH,cWH)
if(_oz(z,12,e,s,gg)){cWH.wxVkey=1
var c8H=_mz(z,'mode-picker',['bind:confirm',13,'columns',1,'defaultIndex',2,'valueKey',3],[],e,s,gg)
_(cWH,c8H)
}
var oXH=_v()
_(hUH,oXH)
if(_oz(z,17,e,s,gg)){oXH.wxVkey=1
var h9H=_mz(z,'van-tabs',['active',18,'bind:change',1,'color',2],[],e,s,gg)
var o0H=_v()
_(h9H,o0H)
var cAI=function(lCI,oBI,aDI,gg){
var eFI=_mz(z,'van-tab',['name',23,'title',1],[],lCI,oBI,gg)
_(aDI,eFI)
return aDI
}
o0H.wxXCkey=4
_2z(z,21,cAI,e,s,gg,o0H,'item','index','value')
_(oXH,h9H)
}
var lYH=_v()
_(hUH,lYH)
if(_oz(z,25,e,s,gg)){lYH.wxVkey=1
var bGI=_n('match-empty')
_(lYH,bGI)
}
else{lYH.wxVkey=2
var oHI=_v()
_(lYH,oHI)
if(_oz(z,26,e,s,gg)){oHI.wxVkey=1
var xII=_mz(z,'match-result',['teamInfo',27,'title',1],[],e,s,gg)
_(oHI,xII)
}
else{oHI.wxVkey=2
var oJI=_v()
_(oHI,oJI)
if(_oz(z,29,e,s,gg)){oJI.wxVkey=1
var fKI=_mz(z,'match-table-list',['matches',30,'teams',1],[],e,s,gg)
_(oJI,fKI)
}
else{oJI.wxVkey=2
var cLI=_n('match-single-list')
_rz(z,cLI,'teams',32,e,s,gg)
_(oJI,cLI)
}
oJI.wxXCkey=1
oJI.wxXCkey=3
oJI.wxXCkey=3
}
oHI.wxXCkey=1
oHI.wxXCkey=3
oHI.wxXCkey=3
}
oVH.wxXCkey=1
oVH.wxXCkey=3
cWH.wxXCkey=1
cWH.wxXCkey=3
oXH.wxXCkey=1
oXH.wxXCkey=3
lYH.wxXCkey=1
lYH.wxXCkey=3
lYH.wxXCkey=3
_(r,hUH)
fSH.pop()
return r
}
e_[x[20]]={f:m15,j:[],i:[],ti:[x[8]],ic:[]}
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
	__wxAppCode__['pages/game/enroll/index.json'] = {"navigationBarTitleText":"报名参赛","usingComponents":{"van-datetime-picker":"../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../@vant/weapp/dist/toast/index","van-button":"../../../@vant/weapp/dist/button/index","van-calendar":"../../../@vant/weapp/dist/calendar/index","van-card":"../../../@vant/weapp/dist/card/index","van-cell":"../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../@vant/weapp/dist/field/index","van-icon":"../../../@vant/weapp/dist/icon/index","van-loading":"../../../@vant/weapp/dist/loading/index","van-picker":"../../../@vant/weapp/dist/picker/index","van-popup":"../../../@vant/weapp/dist/popup/index","van-search":"../../../@vant/weapp/dist/search/index","van-stepper":"../../../@vant/weapp/dist/stepper/index","van-steps":"../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../@vant/weapp/dist/tab/index","van-tabs":"../../../@vant/weapp/dist/tabs/index","van-tag":"../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../@vant/weapp/dist/empty/index","van-overlay":"../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../@vant/weapp/dist/sticky/index","van-transition":"../../../@vant/weapp/dist/transition/index","van-row":"../../../@vant/weapp/dist/row/index","van-col":"../../../@vant/weapp/dist/col/index","convert-image":"../../../components/convertImg/convertImg","navbar":"../../../components/navbar/index","nav-box":"../../../components/nav/nav-box/index","nav-holder":"../../../components/nav/nav-holder/index","nav-logo":"../../../components/nav/nav-logo/index","mp-loading":"../../../components/mp-loading/index","register-dialog":"../../../components/register-dialog/index","exchangeList":"../../../components/exchangeList/index","custom-module":"../../../components/custom-module/index","module-index":"../../../components/custom-module/module-index/index","filter-bar":"../../../components/filter-bar/filter-bar","state-tag":"../../../components/state-tag/state-tag","tabs":"../../../components/tabs/index","empty":"../../../components/empty/index","footer-bar":"../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../components/agreement-popup/agreement-popup","pagination":"../../../components/pagination/index","success":"../../../components/success/success","section-title":"../../../components/section-title/section-title","qrcode":"../../../components/qrcode/qrcode","writeoff-popup":"../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../components/radio-buttons/radio-buttons","poster-popup":"../../../components/poster-popup/poster-popup","activity-tabs":"../../../components/activity-tabs/activity-tabs","match-card":"../../../components/match-card/match-card","movable-float":"../../../components/movable-float/movable-float","event-card":"../../../components/event-card/event-card","page-holder":"../../../components/page-holder/page-holder","point-confirmation":"../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/game/enroll/index.wxml'] = [$gwx5, './pages/game/enroll/index.wxml'];else __wxAppCode__['pages/game/enroll/index.wxml'] = $gwx5( './pages/game/enroll/index.wxml' );
		__wxAppCode__['pages/game/match/index.json'] = {"navigationBarTitleText":"赛事详情","usingComponents":{"van-datetime-picker":"../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../@vant/weapp/dist/toast/index","van-button":"../../../@vant/weapp/dist/button/index","van-calendar":"../../../@vant/weapp/dist/calendar/index","van-card":"../../../@vant/weapp/dist/card/index","van-cell":"../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../@vant/weapp/dist/field/index","van-icon":"../../../@vant/weapp/dist/icon/index","van-loading":"../../../@vant/weapp/dist/loading/index","van-picker":"../../../@vant/weapp/dist/picker/index","van-popup":"../../../@vant/weapp/dist/popup/index","van-search":"../../../@vant/weapp/dist/search/index","van-stepper":"../../../@vant/weapp/dist/stepper/index","van-steps":"../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../@vant/weapp/dist/tab/index","van-tabs":"../../../@vant/weapp/dist/tabs/index","van-tag":"../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../@vant/weapp/dist/empty/index","van-overlay":"../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../@vant/weapp/dist/sticky/index","van-transition":"../../../@vant/weapp/dist/transition/index","van-row":"../../../@vant/weapp/dist/row/index","van-col":"../../../@vant/weapp/dist/col/index","convert-image":"../../../components/convertImg/convertImg","navbar":"../../../components/navbar/index","nav-box":"../../../components/nav/nav-box/index","nav-holder":"../../../components/nav/nav-holder/index","nav-logo":"../../../components/nav/nav-logo/index","mp-loading":"../../../components/mp-loading/index","register-dialog":"../../../components/register-dialog/index","exchangeList":"../../../components/exchangeList/index","custom-module":"../../../components/custom-module/index","module-index":"../../../components/custom-module/module-index/index","filter-bar":"../../../components/filter-bar/filter-bar","state-tag":"../../../components/state-tag/state-tag","tabs":"../../../components/tabs/index","empty":"../../../components/empty/index","footer-bar":"../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../components/agreement-popup/agreement-popup","pagination":"../../../components/pagination/index","success":"../../../components/success/success","section-title":"../../../components/section-title/section-title","qrcode":"../../../components/qrcode/qrcode","writeoff-popup":"../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../components/radio-buttons/radio-buttons","poster-popup":"../../../components/poster-popup/poster-popup","activity-tabs":"../../../components/activity-tabs/activity-tabs","match-card":"../../../components/match-card/match-card","movable-float":"../../../components/movable-float/movable-float","event-card":"../../../components/event-card/event-card","page-holder":"../../../components/page-holder/page-holder","point-confirmation":"../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/game/match/index.wxml'] = [$gwx5, './pages/game/match/index.wxml'];else __wxAppCode__['pages/game/match/index.wxml'] = $gwx5( './pages/game/match/index.wxml' );
		__wxAppCode__['pages/game/my-result/index.json'] = {"navigationBarTitleText":"比赛结果","usingComponents":{"van-datetime-picker":"../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../@vant/weapp/dist/toast/index","van-button":"../../../@vant/weapp/dist/button/index","van-calendar":"../../../@vant/weapp/dist/calendar/index","van-card":"../../../@vant/weapp/dist/card/index","van-cell":"../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../@vant/weapp/dist/field/index","van-icon":"../../../@vant/weapp/dist/icon/index","van-loading":"../../../@vant/weapp/dist/loading/index","van-picker":"../../../@vant/weapp/dist/picker/index","van-popup":"../../../@vant/weapp/dist/popup/index","van-search":"../../../@vant/weapp/dist/search/index","van-stepper":"../../../@vant/weapp/dist/stepper/index","van-steps":"../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../@vant/weapp/dist/tab/index","van-tabs":"../../../@vant/weapp/dist/tabs/index","van-tag":"../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../@vant/weapp/dist/empty/index","van-overlay":"../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../@vant/weapp/dist/sticky/index","van-transition":"../../../@vant/weapp/dist/transition/index","van-row":"../../../@vant/weapp/dist/row/index","van-col":"../../../@vant/weapp/dist/col/index","convert-image":"../../../components/convertImg/convertImg","navbar":"../../../components/navbar/index","nav-box":"../../../components/nav/nav-box/index","nav-holder":"../../../components/nav/nav-holder/index","nav-logo":"../../../components/nav/nav-logo/index","mp-loading":"../../../components/mp-loading/index","register-dialog":"../../../components/register-dialog/index","exchangeList":"../../../components/exchangeList/index","custom-module":"../../../components/custom-module/index","module-index":"../../../components/custom-module/module-index/index","filter-bar":"../../../components/filter-bar/filter-bar","state-tag":"../../../components/state-tag/state-tag","tabs":"../../../components/tabs/index","empty":"../../../components/empty/index","footer-bar":"../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../components/agreement-popup/agreement-popup","pagination":"../../../components/pagination/index","success":"../../../components/success/success","section-title":"../../../components/section-title/section-title","qrcode":"../../../components/qrcode/qrcode","writeoff-popup":"../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../components/radio-buttons/radio-buttons","poster-popup":"../../../components/poster-popup/poster-popup","activity-tabs":"../../../components/activity-tabs/activity-tabs","match-card":"../../../components/match-card/match-card","movable-float":"../../../components/movable-float/movable-float","event-card":"../../../components/event-card/event-card","page-holder":"../../../components/page-holder/page-holder","point-confirmation":"../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/game/my-result/index.wxml'] = [$gwx5, './pages/game/my-result/index.wxml'];else __wxAppCode__['pages/game/my-result/index.wxml'] = $gwx5( './pages/game/my-result/index.wxml' );
		__wxAppCode__['pages/game/overview/index.json'] = {"navigationBarTitleText":"赛事概览","usingComponents":{"van-datetime-picker":"../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../@vant/weapp/dist/toast/index","van-button":"../../../@vant/weapp/dist/button/index","van-calendar":"../../../@vant/weapp/dist/calendar/index","van-card":"../../../@vant/weapp/dist/card/index","van-cell":"../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../@vant/weapp/dist/field/index","van-icon":"../../../@vant/weapp/dist/icon/index","van-loading":"../../../@vant/weapp/dist/loading/index","van-picker":"../../../@vant/weapp/dist/picker/index","van-popup":"../../../@vant/weapp/dist/popup/index","van-search":"../../../@vant/weapp/dist/search/index","van-stepper":"../../../@vant/weapp/dist/stepper/index","van-steps":"../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../@vant/weapp/dist/tab/index","van-tabs":"../../../@vant/weapp/dist/tabs/index","van-tag":"../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../@vant/weapp/dist/empty/index","van-overlay":"../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../@vant/weapp/dist/sticky/index","van-transition":"../../../@vant/weapp/dist/transition/index","van-row":"../../../@vant/weapp/dist/row/index","van-col":"../../../@vant/weapp/dist/col/index","convert-image":"../../../components/convertImg/convertImg","navbar":"../../../components/navbar/index","nav-box":"../../../components/nav/nav-box/index","nav-holder":"../../../components/nav/nav-holder/index","nav-logo":"../../../components/nav/nav-logo/index","mp-loading":"../../../components/mp-loading/index","register-dialog":"../../../components/register-dialog/index","exchangeList":"../../../components/exchangeList/index","custom-module":"../../../components/custom-module/index","module-index":"../../../components/custom-module/module-index/index","filter-bar":"../../../components/filter-bar/filter-bar","state-tag":"../../../components/state-tag/state-tag","tabs":"../../../components/tabs/index","empty":"../../../components/empty/index","footer-bar":"../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../components/agreement-popup/agreement-popup","pagination":"../../../components/pagination/index","success":"../../../components/success/success","section-title":"../../../components/section-title/section-title","qrcode":"../../../components/qrcode/qrcode","writeoff-popup":"../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../components/radio-buttons/radio-buttons","poster-popup":"../../../components/poster-popup/poster-popup","activity-tabs":"../../../components/activity-tabs/activity-tabs","match-card":"../../../components/match-card/match-card","movable-float":"../../../components/movable-float/movable-float","event-card":"../../../components/event-card/event-card","page-holder":"../../../components/page-holder/page-holder","point-confirmation":"../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/game/overview/index.wxml'] = [$gwx5, './pages/game/overview/index.wxml'];else __wxAppCode__['pages/game/overview/index.wxml'] = $gwx5( './pages/game/overview/index.wxml' );
		__wxAppCode__['pages/game/player-list/index.json'] = {"navigationBarTitleText":"参赛选手名单","usingComponents":{"van-datetime-picker":"../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../@vant/weapp/dist/toast/index","van-button":"../../../@vant/weapp/dist/button/index","van-calendar":"../../../@vant/weapp/dist/calendar/index","van-card":"../../../@vant/weapp/dist/card/index","van-cell":"../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../@vant/weapp/dist/field/index","van-icon":"../../../@vant/weapp/dist/icon/index","van-loading":"../../../@vant/weapp/dist/loading/index","van-picker":"../../../@vant/weapp/dist/picker/index","van-popup":"../../../@vant/weapp/dist/popup/index","van-search":"../../../@vant/weapp/dist/search/index","van-stepper":"../../../@vant/weapp/dist/stepper/index","van-steps":"../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../@vant/weapp/dist/tab/index","van-tabs":"../../../@vant/weapp/dist/tabs/index","van-tag":"../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../@vant/weapp/dist/empty/index","van-overlay":"../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../@vant/weapp/dist/sticky/index","van-transition":"../../../@vant/weapp/dist/transition/index","van-row":"../../../@vant/weapp/dist/row/index","van-col":"../../../@vant/weapp/dist/col/index","convert-image":"../../../components/convertImg/convertImg","navbar":"../../../components/navbar/index","nav-box":"../../../components/nav/nav-box/index","nav-holder":"../../../components/nav/nav-holder/index","nav-logo":"../../../components/nav/nav-logo/index","mp-loading":"../../../components/mp-loading/index","register-dialog":"../../../components/register-dialog/index","exchangeList":"../../../components/exchangeList/index","custom-module":"../../../components/custom-module/index","module-index":"../../../components/custom-module/module-index/index","filter-bar":"../../../components/filter-bar/filter-bar","state-tag":"../../../components/state-tag/state-tag","tabs":"../../../components/tabs/index","empty":"../../../components/empty/index","footer-bar":"../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../components/agreement-popup/agreement-popup","pagination":"../../../components/pagination/index","success":"../../../components/success/success","section-title":"../../../components/section-title/section-title","qrcode":"../../../components/qrcode/qrcode","writeoff-popup":"../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../components/radio-buttons/radio-buttons","poster-popup":"../../../components/poster-popup/poster-popup","activity-tabs":"../../../components/activity-tabs/activity-tabs","match-card":"../../../components/match-card/match-card","movable-float":"../../../components/movable-float/movable-float","event-card":"../../../components/event-card/event-card","page-holder":"../../../components/page-holder/page-holder","point-confirmation":"../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/game/player-list/index.wxml'] = [$gwx5, './pages/game/player-list/index.wxml'];else __wxAppCode__['pages/game/player-list/index.wxml'] = $gwx5( './pages/game/player-list/index.wxml' );
		__wxAppCode__['pages/game/player-rank/index.json'] = {"navigationBarTitleText":"选手积分","usingComponents":{"van-datetime-picker":"../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../@vant/weapp/dist/toast/index","van-button":"../../../@vant/weapp/dist/button/index","van-calendar":"../../../@vant/weapp/dist/calendar/index","van-card":"../../../@vant/weapp/dist/card/index","van-cell":"../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../@vant/weapp/dist/field/index","van-icon":"../../../@vant/weapp/dist/icon/index","van-loading":"../../../@vant/weapp/dist/loading/index","van-picker":"../../../@vant/weapp/dist/picker/index","van-popup":"../../../@vant/weapp/dist/popup/index","van-search":"../../../@vant/weapp/dist/search/index","van-stepper":"../../../@vant/weapp/dist/stepper/index","van-steps":"../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../@vant/weapp/dist/tab/index","van-tabs":"../../../@vant/weapp/dist/tabs/index","van-tag":"../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../@vant/weapp/dist/empty/index","van-overlay":"../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../@vant/weapp/dist/sticky/index","van-transition":"../../../@vant/weapp/dist/transition/index","van-row":"../../../@vant/weapp/dist/row/index","van-col":"../../../@vant/weapp/dist/col/index","convert-image":"../../../components/convertImg/convertImg","navbar":"../../../components/navbar/index","nav-box":"../../../components/nav/nav-box/index","nav-holder":"../../../components/nav/nav-holder/index","nav-logo":"../../../components/nav/nav-logo/index","mp-loading":"../../../components/mp-loading/index","register-dialog":"../../../components/register-dialog/index","exchangeList":"../../../components/exchangeList/index","custom-module":"../../../components/custom-module/index","module-index":"../../../components/custom-module/module-index/index","filter-bar":"../../../components/filter-bar/filter-bar","state-tag":"../../../components/state-tag/state-tag","tabs":"../../../components/tabs/index","empty":"../../../components/empty/index","footer-bar":"../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../components/agreement-popup/agreement-popup","pagination":"../../../components/pagination/index","success":"../../../components/success/success","section-title":"../../../components/section-title/section-title","qrcode":"../../../components/qrcode/qrcode","writeoff-popup":"../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../components/radio-buttons/radio-buttons","poster-popup":"../../../components/poster-popup/poster-popup","activity-tabs":"../../../components/activity-tabs/activity-tabs","match-card":"../../../components/match-card/match-card","movable-float":"../../../components/movable-float/movable-float","event-card":"../../../components/event-card/event-card","page-holder":"../../../components/page-holder/page-holder","point-confirmation":"../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/game/player-rank/index.wxml'] = [$gwx5, './pages/game/player-rank/index.wxml'];else __wxAppCode__['pages/game/player-rank/index.wxml'] = $gwx5( './pages/game/player-rank/index.wxml' );
		__wxAppCode__['pages/game/ranking/index.json'] = {"navigationBarTitleText":"积分排行榜","usingComponents":{"van-datetime-picker":"../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../@vant/weapp/dist/toast/index","van-button":"../../../@vant/weapp/dist/button/index","van-calendar":"../../../@vant/weapp/dist/calendar/index","van-card":"../../../@vant/weapp/dist/card/index","van-cell":"../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../@vant/weapp/dist/field/index","van-icon":"../../../@vant/weapp/dist/icon/index","van-loading":"../../../@vant/weapp/dist/loading/index","van-picker":"../../../@vant/weapp/dist/picker/index","van-popup":"../../../@vant/weapp/dist/popup/index","van-search":"../../../@vant/weapp/dist/search/index","van-stepper":"../../../@vant/weapp/dist/stepper/index","van-steps":"../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../@vant/weapp/dist/tab/index","van-tabs":"../../../@vant/weapp/dist/tabs/index","van-tag":"../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../@vant/weapp/dist/empty/index","van-overlay":"../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../@vant/weapp/dist/sticky/index","van-transition":"../../../@vant/weapp/dist/transition/index","van-row":"../../../@vant/weapp/dist/row/index","van-col":"../../../@vant/weapp/dist/col/index","convert-image":"../../../components/convertImg/convertImg","navbar":"../../../components/navbar/index","nav-box":"../../../components/nav/nav-box/index","nav-holder":"../../../components/nav/nav-holder/index","nav-logo":"../../../components/nav/nav-logo/index","mp-loading":"../../../components/mp-loading/index","register-dialog":"../../../components/register-dialog/index","exchangeList":"../../../components/exchangeList/index","custom-module":"../../../components/custom-module/index","module-index":"../../../components/custom-module/module-index/index","filter-bar":"../../../components/filter-bar/filter-bar","state-tag":"../../../components/state-tag/state-tag","tabs":"../../../components/tabs/index","empty":"../../../components/empty/index","footer-bar":"../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../components/agreement-popup/agreement-popup","pagination":"../../../components/pagination/index","success":"../../../components/success/success","section-title":"../../../components/section-title/section-title","qrcode":"../../../components/qrcode/qrcode","writeoff-popup":"../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../components/radio-buttons/radio-buttons","poster-popup":"../../../components/poster-popup/poster-popup","activity-tabs":"../../../components/activity-tabs/activity-tabs","match-card":"../../../components/match-card/match-card","movable-float":"../../../components/movable-float/movable-float","event-card":"../../../components/event-card/event-card","page-holder":"../../../components/page-holder/page-holder","point-confirmation":"../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/game/ranking/index.wxml'] = [$gwx5, './pages/game/ranking/index.wxml'];else __wxAppCode__['pages/game/ranking/index.wxml'] = $gwx5( './pages/game/ranking/index.wxml' );
		__wxAppCode__['pages/game/result/index.json'] = {"navigationBarTitleText":"报名参赛","usingComponents":{"coupon-list":"../../components/coupon-list/index","subscribe-msg-tips":"../../components/subscribe-msg-tips/index","van-datetime-picker":"../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../@vant/weapp/dist/toast/index","van-button":"../../../@vant/weapp/dist/button/index","van-calendar":"../../../@vant/weapp/dist/calendar/index","van-card":"../../../@vant/weapp/dist/card/index","van-cell":"../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../@vant/weapp/dist/field/index","van-icon":"../../../@vant/weapp/dist/icon/index","van-loading":"../../../@vant/weapp/dist/loading/index","van-picker":"../../../@vant/weapp/dist/picker/index","van-popup":"../../../@vant/weapp/dist/popup/index","van-search":"../../../@vant/weapp/dist/search/index","van-stepper":"../../../@vant/weapp/dist/stepper/index","van-steps":"../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../@vant/weapp/dist/tab/index","van-tabs":"../../../@vant/weapp/dist/tabs/index","van-tag":"../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../@vant/weapp/dist/empty/index","van-overlay":"../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../@vant/weapp/dist/sticky/index","van-transition":"../../../@vant/weapp/dist/transition/index","van-row":"../../../@vant/weapp/dist/row/index","van-col":"../../../@vant/weapp/dist/col/index","convert-image":"../../../components/convertImg/convertImg","navbar":"../../../components/navbar/index","nav-box":"../../../components/nav/nav-box/index","nav-holder":"../../../components/nav/nav-holder/index","nav-logo":"../../../components/nav/nav-logo/index","mp-loading":"../../../components/mp-loading/index","register-dialog":"../../../components/register-dialog/index","exchangeList":"../../../components/exchangeList/index","custom-module":"../../../components/custom-module/index","module-index":"../../../components/custom-module/module-index/index","filter-bar":"../../../components/filter-bar/filter-bar","state-tag":"../../../components/state-tag/state-tag","tabs":"../../../components/tabs/index","empty":"../../../components/empty/index","footer-bar":"../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../components/agreement-popup/agreement-popup","pagination":"../../../components/pagination/index","success":"../../../components/success/success","section-title":"../../../components/section-title/section-title","qrcode":"../../../components/qrcode/qrcode","writeoff-popup":"../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../components/radio-buttons/radio-buttons","poster-popup":"../../../components/poster-popup/poster-popup","activity-tabs":"../../../components/activity-tabs/activity-tabs","match-card":"../../../components/match-card/match-card","movable-float":"../../../components/movable-float/movable-float","event-card":"../../../components/event-card/event-card","page-holder":"../../../components/page-holder/page-holder","point-confirmation":"../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/game/result/index.wxml'] = [$gwx5, './pages/game/result/index.wxml'];else __wxAppCode__['pages/game/result/index.wxml'] = $gwx5( './pages/game/result/index.wxml' );
		__wxAppCode__['pages/game/versus/components/match-empty/index.json'] = {"component":true,"usingComponents":{"van-datetime-picker":"../../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../../@vant/weapp/dist/toast/index","van-button":"../../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../../@vant/weapp/dist/card/index","van-cell":"../../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../../@vant/weapp/dist/field/index","van-icon":"../../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../../@vant/weapp/dist/popup/index","van-search":"../../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../../@vant/weapp/dist/transition/index","van-row":"../../../../../@vant/weapp/dist/row/index","van-col":"../../../../../@vant/weapp/dist/col/index","convert-image":"../../../../../components/convertImg/convertImg","navbar":"../../../../../components/navbar/index","nav-box":"../../../../../components/nav/nav-box/index","nav-holder":"../../../../../components/nav/nav-holder/index","nav-logo":"../../../../../components/nav/nav-logo/index","mp-loading":"../../../../../components/mp-loading/index","register-dialog":"../../../../../components/register-dialog/index","exchangeList":"../../../../../components/exchangeList/index","custom-module":"../../../../../components/custom-module/index","module-index":"../../../../../components/custom-module/module-index/index","filter-bar":"../../../../../components/filter-bar/filter-bar","state-tag":"../../../../../components/state-tag/state-tag","tabs":"../../../../../components/tabs/index","empty":"../../../../../components/empty/index","footer-bar":"../../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../../components/agreement-popup/agreement-popup","pagination":"../../../../../components/pagination/index","success":"../../../../../components/success/success","section-title":"../../../../../components/section-title/section-title","qrcode":"../../../../../components/qrcode/qrcode","writeoff-popup":"../../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../../components/activity-tabs/activity-tabs","match-card":"../../../../../components/match-card/match-card","movable-float":"../../../../../components/movable-float/movable-float","event-card":"../../../../../components/event-card/event-card","page-holder":"../../../../../components/page-holder/page-holder","point-confirmation":"../../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/game/versus/components/match-empty/index.wxml'] = [$gwx5, './pages/game/versus/components/match-empty/index.wxml'];else __wxAppCode__['pages/game/versus/components/match-empty/index.wxml'] = $gwx5( './pages/game/versus/components/match-empty/index.wxml' );
		__wxAppCode__['pages/game/versus/components/match-result/index.json'] = {"component":true,"usingComponents":{"van-datetime-picker":"../../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../../@vant/weapp/dist/toast/index","van-button":"../../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../../@vant/weapp/dist/card/index","van-cell":"../../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../../@vant/weapp/dist/field/index","van-icon":"../../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../../@vant/weapp/dist/popup/index","van-search":"../../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../../@vant/weapp/dist/transition/index","van-row":"../../../../../@vant/weapp/dist/row/index","van-col":"../../../../../@vant/weapp/dist/col/index","convert-image":"../../../../../components/convertImg/convertImg","navbar":"../../../../../components/navbar/index","nav-box":"../../../../../components/nav/nav-box/index","nav-holder":"../../../../../components/nav/nav-holder/index","nav-logo":"../../../../../components/nav/nav-logo/index","mp-loading":"../../../../../components/mp-loading/index","register-dialog":"../../../../../components/register-dialog/index","exchangeList":"../../../../../components/exchangeList/index","custom-module":"../../../../../components/custom-module/index","module-index":"../../../../../components/custom-module/module-index/index","filter-bar":"../../../../../components/filter-bar/filter-bar","state-tag":"../../../../../components/state-tag/state-tag","tabs":"../../../../../components/tabs/index","empty":"../../../../../components/empty/index","footer-bar":"../../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../../components/agreement-popup/agreement-popup","pagination":"../../../../../components/pagination/index","success":"../../../../../components/success/success","section-title":"../../../../../components/section-title/section-title","qrcode":"../../../../../components/qrcode/qrcode","writeoff-popup":"../../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../../components/activity-tabs/activity-tabs","match-card":"../../../../../components/match-card/match-card","movable-float":"../../../../../components/movable-float/movable-float","event-card":"../../../../../components/event-card/event-card","page-holder":"../../../../../components/page-holder/page-holder","point-confirmation":"../../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/game/versus/components/match-result/index.wxml'] = [$gwx5, './pages/game/versus/components/match-result/index.wxml'];else __wxAppCode__['pages/game/versus/components/match-result/index.wxml'] = $gwx5( './pages/game/versus/components/match-result/index.wxml' );
		__wxAppCode__['pages/game/versus/components/match-single-list/index.json'] = {"component":true,"usingComponents":{"match-single":"../match-single/index","van-datetime-picker":"../../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../../@vant/weapp/dist/toast/index","van-button":"../../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../../@vant/weapp/dist/card/index","van-cell":"../../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../../@vant/weapp/dist/field/index","van-icon":"../../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../../@vant/weapp/dist/popup/index","van-search":"../../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../../@vant/weapp/dist/transition/index","van-row":"../../../../../@vant/weapp/dist/row/index","van-col":"../../../../../@vant/weapp/dist/col/index","convert-image":"../../../../../components/convertImg/convertImg","navbar":"../../../../../components/navbar/index","nav-box":"../../../../../components/nav/nav-box/index","nav-holder":"../../../../../components/nav/nav-holder/index","nav-logo":"../../../../../components/nav/nav-logo/index","mp-loading":"../../../../../components/mp-loading/index","register-dialog":"../../../../../components/register-dialog/index","exchangeList":"../../../../../components/exchangeList/index","custom-module":"../../../../../components/custom-module/index","module-index":"../../../../../components/custom-module/module-index/index","filter-bar":"../../../../../components/filter-bar/filter-bar","state-tag":"../../../../../components/state-tag/state-tag","tabs":"../../../../../components/tabs/index","empty":"../../../../../components/empty/index","footer-bar":"../../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../../components/agreement-popup/agreement-popup","pagination":"../../../../../components/pagination/index","success":"../../../../../components/success/success","section-title":"../../../../../components/section-title/section-title","qrcode":"../../../../../components/qrcode/qrcode","writeoff-popup":"../../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../../components/activity-tabs/activity-tabs","match-card":"../../../../../components/match-card/match-card","movable-float":"../../../../../components/movable-float/movable-float","event-card":"../../../../../components/event-card/event-card","page-holder":"../../../../../components/page-holder/page-holder","point-confirmation":"../../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/game/versus/components/match-single-list/index.wxml'] = [$gwx5, './pages/game/versus/components/match-single-list/index.wxml'];else __wxAppCode__['pages/game/versus/components/match-single-list/index.wxml'] = $gwx5( './pages/game/versus/components/match-single-list/index.wxml' );
		__wxAppCode__['pages/game/versus/components/match-single/index.json'] = {"component":true,"usingComponents":{"van-datetime-picker":"../../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../../@vant/weapp/dist/toast/index","van-button":"../../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../../@vant/weapp/dist/card/index","van-cell":"../../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../../@vant/weapp/dist/field/index","van-icon":"../../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../../@vant/weapp/dist/popup/index","van-search":"../../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../../@vant/weapp/dist/transition/index","van-row":"../../../../../@vant/weapp/dist/row/index","van-col":"../../../../../@vant/weapp/dist/col/index","convert-image":"../../../../../components/convertImg/convertImg","navbar":"../../../../../components/navbar/index","nav-box":"../../../../../components/nav/nav-box/index","nav-holder":"../../../../../components/nav/nav-holder/index","nav-logo":"../../../../../components/nav/nav-logo/index","mp-loading":"../../../../../components/mp-loading/index","register-dialog":"../../../../../components/register-dialog/index","exchangeList":"../../../../../components/exchangeList/index","custom-module":"../../../../../components/custom-module/index","module-index":"../../../../../components/custom-module/module-index/index","filter-bar":"../../../../../components/filter-bar/filter-bar","state-tag":"../../../../../components/state-tag/state-tag","tabs":"../../../../../components/tabs/index","empty":"../../../../../components/empty/index","footer-bar":"../../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../../components/agreement-popup/agreement-popup","pagination":"../../../../../components/pagination/index","success":"../../../../../components/success/success","section-title":"../../../../../components/section-title/section-title","qrcode":"../../../../../components/qrcode/qrcode","writeoff-popup":"../../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../../components/activity-tabs/activity-tabs","match-card":"../../../../../components/match-card/match-card","movable-float":"../../../../../components/movable-float/movable-float","event-card":"../../../../../components/event-card/event-card","page-holder":"../../../../../components/page-holder/page-holder","point-confirmation":"../../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/game/versus/components/match-single/index.wxml'] = [$gwx5, './pages/game/versus/components/match-single/index.wxml'];else __wxAppCode__['pages/game/versus/components/match-single/index.wxml'] = $gwx5( './pages/game/versus/components/match-single/index.wxml' );
		__wxAppCode__['pages/game/versus/components/match-table-list/index.json'] = {"component":true,"usingComponents":{"match-table":"../match-table/index","van-datetime-picker":"../../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../../@vant/weapp/dist/toast/index","van-button":"../../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../../@vant/weapp/dist/card/index","van-cell":"../../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../../@vant/weapp/dist/field/index","van-icon":"../../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../../@vant/weapp/dist/popup/index","van-search":"../../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../../@vant/weapp/dist/transition/index","van-row":"../../../../../@vant/weapp/dist/row/index","van-col":"../../../../../@vant/weapp/dist/col/index","convert-image":"../../../../../components/convertImg/convertImg","navbar":"../../../../../components/navbar/index","nav-box":"../../../../../components/nav/nav-box/index","nav-holder":"../../../../../components/nav/nav-holder/index","nav-logo":"../../../../../components/nav/nav-logo/index","mp-loading":"../../../../../components/mp-loading/index","register-dialog":"../../../../../components/register-dialog/index","exchangeList":"../../../../../components/exchangeList/index","custom-module":"../../../../../components/custom-module/index","module-index":"../../../../../components/custom-module/module-index/index","filter-bar":"../../../../../components/filter-bar/filter-bar","state-tag":"../../../../../components/state-tag/state-tag","tabs":"../../../../../components/tabs/index","empty":"../../../../../components/empty/index","footer-bar":"../../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../../components/agreement-popup/agreement-popup","pagination":"../../../../../components/pagination/index","success":"../../../../../components/success/success","section-title":"../../../../../components/section-title/section-title","qrcode":"../../../../../components/qrcode/qrcode","writeoff-popup":"../../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../../components/activity-tabs/activity-tabs","match-card":"../../../../../components/match-card/match-card","movable-float":"../../../../../components/movable-float/movable-float","event-card":"../../../../../components/event-card/event-card","page-holder":"../../../../../components/page-holder/page-holder","point-confirmation":"../../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/game/versus/components/match-table-list/index.wxml'] = [$gwx5, './pages/game/versus/components/match-table-list/index.wxml'];else __wxAppCode__['pages/game/versus/components/match-table-list/index.wxml'] = $gwx5( './pages/game/versus/components/match-table-list/index.wxml' );
		__wxAppCode__['pages/game/versus/components/match-table/index.json'] = {"component":true,"usingComponents":{"van-datetime-picker":"../../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../../@vant/weapp/dist/toast/index","van-button":"../../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../../@vant/weapp/dist/card/index","van-cell":"../../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../../@vant/weapp/dist/field/index","van-icon":"../../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../../@vant/weapp/dist/popup/index","van-search":"../../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../../@vant/weapp/dist/transition/index","van-row":"../../../../../@vant/weapp/dist/row/index","van-col":"../../../../../@vant/weapp/dist/col/index","convert-image":"../../../../../components/convertImg/convertImg","navbar":"../../../../../components/navbar/index","nav-box":"../../../../../components/nav/nav-box/index","nav-holder":"../../../../../components/nav/nav-holder/index","nav-logo":"../../../../../components/nav/nav-logo/index","mp-loading":"../../../../../components/mp-loading/index","register-dialog":"../../../../../components/register-dialog/index","exchangeList":"../../../../../components/exchangeList/index","custom-module":"../../../../../components/custom-module/index","module-index":"../../../../../components/custom-module/module-index/index","filter-bar":"../../../../../components/filter-bar/filter-bar","state-tag":"../../../../../components/state-tag/state-tag","tabs":"../../../../../components/tabs/index","empty":"../../../../../components/empty/index","footer-bar":"../../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../../components/agreement-popup/agreement-popup","pagination":"../../../../../components/pagination/index","success":"../../../../../components/success/success","section-title":"../../../../../components/section-title/section-title","qrcode":"../../../../../components/qrcode/qrcode","writeoff-popup":"../../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../../components/activity-tabs/activity-tabs","match-card":"../../../../../components/match-card/match-card","movable-float":"../../../../../components/movable-float/movable-float","event-card":"../../../../../components/event-card/event-card","page-holder":"../../../../../components/page-holder/page-holder","point-confirmation":"../../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/game/versus/components/match-table/index.wxml'] = [$gwx5, './pages/game/versus/components/match-table/index.wxml'];else __wxAppCode__['pages/game/versus/components/match-table/index.wxml'] = $gwx5( './pages/game/versus/components/match-table/index.wxml' );
		__wxAppCode__['pages/game/versus/components/mode-picker/index.json'] = {"component":true,"usingComponents":{"van-datetime-picker":"../../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../../@vant/weapp/dist/toast/index","van-button":"../../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../../@vant/weapp/dist/card/index","van-cell":"../../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../../@vant/weapp/dist/field/index","van-icon":"../../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../../@vant/weapp/dist/popup/index","van-search":"../../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../../@vant/weapp/dist/transition/index","van-row":"../../../../../@vant/weapp/dist/row/index","van-col":"../../../../../@vant/weapp/dist/col/index","convert-image":"../../../../../components/convertImg/convertImg","navbar":"../../../../../components/navbar/index","nav-box":"../../../../../components/nav/nav-box/index","nav-holder":"../../../../../components/nav/nav-holder/index","nav-logo":"../../../../../components/nav/nav-logo/index","mp-loading":"../../../../../components/mp-loading/index","register-dialog":"../../../../../components/register-dialog/index","exchangeList":"../../../../../components/exchangeList/index","custom-module":"../../../../../components/custom-module/index","module-index":"../../../../../components/custom-module/module-index/index","filter-bar":"../../../../../components/filter-bar/filter-bar","state-tag":"../../../../../components/state-tag/state-tag","tabs":"../../../../../components/tabs/index","empty":"../../../../../components/empty/index","footer-bar":"../../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../../components/agreement-popup/agreement-popup","pagination":"../../../../../components/pagination/index","success":"../../../../../components/success/success","section-title":"../../../../../components/section-title/section-title","qrcode":"../../../../../components/qrcode/qrcode","writeoff-popup":"../../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../../components/activity-tabs/activity-tabs","match-card":"../../../../../components/match-card/match-card","movable-float":"../../../../../components/movable-float/movable-float","event-card":"../../../../../components/event-card/event-card","page-holder":"../../../../../components/page-holder/page-holder","point-confirmation":"../../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/game/versus/components/mode-picker/index.wxml'] = [$gwx5, './pages/game/versus/components/mode-picker/index.wxml'];else __wxAppCode__['pages/game/versus/components/mode-picker/index.wxml'] = $gwx5( './pages/game/versus/components/mode-picker/index.wxml' );
		__wxAppCode__['pages/game/versus/index.json'] = {"navigationBarTitleText":"对阵详情","usingComponents":{"mode-picker":"./components/mode-picker/index","match-single-list":"./components/match-single-list/index","match-table-list":"./components/match-table-list/index","match-empty":"./components/match-empty/index","match-result":"./components/match-result/index","van-datetime-picker":"../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../@vant/weapp/dist/toast/index","van-button":"../../../@vant/weapp/dist/button/index","van-calendar":"../../../@vant/weapp/dist/calendar/index","van-card":"../../../@vant/weapp/dist/card/index","van-cell":"../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../@vant/weapp/dist/field/index","van-icon":"../../../@vant/weapp/dist/icon/index","van-loading":"../../../@vant/weapp/dist/loading/index","van-picker":"../../../@vant/weapp/dist/picker/index","van-popup":"../../../@vant/weapp/dist/popup/index","van-search":"../../../@vant/weapp/dist/search/index","van-stepper":"../../../@vant/weapp/dist/stepper/index","van-steps":"../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../@vant/weapp/dist/tab/index","van-tabs":"../../../@vant/weapp/dist/tabs/index","van-tag":"../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../@vant/weapp/dist/empty/index","van-overlay":"../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../@vant/weapp/dist/sticky/index","van-transition":"../../../@vant/weapp/dist/transition/index","van-row":"../../../@vant/weapp/dist/row/index","van-col":"../../../@vant/weapp/dist/col/index","convert-image":"../../../components/convertImg/convertImg","navbar":"../../../components/navbar/index","nav-box":"../../../components/nav/nav-box/index","nav-holder":"../../../components/nav/nav-holder/index","nav-logo":"../../../components/nav/nav-logo/index","mp-loading":"../../../components/mp-loading/index","register-dialog":"../../../components/register-dialog/index","exchangeList":"../../../components/exchangeList/index","custom-module":"../../../components/custom-module/index","module-index":"../../../components/custom-module/module-index/index","filter-bar":"../../../components/filter-bar/filter-bar","state-tag":"../../../components/state-tag/state-tag","tabs":"../../../components/tabs/index","empty":"../../../components/empty/index","footer-bar":"../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../components/agreement-popup/agreement-popup","pagination":"../../../components/pagination/index","success":"../../../components/success/success","section-title":"../../../components/section-title/section-title","qrcode":"../../../components/qrcode/qrcode","writeoff-popup":"../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../components/radio-buttons/radio-buttons","poster-popup":"../../../components/poster-popup/poster-popup","activity-tabs":"../../../components/activity-tabs/activity-tabs","match-card":"../../../components/match-card/match-card","movable-float":"../../../components/movable-float/movable-float","event-card":"../../../components/event-card/event-card","page-holder":"../../../components/page-holder/page-holder","point-confirmation":"../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/game/versus/index.wxml'] = [$gwx5, './pages/game/versus/index.wxml'];else __wxAppCode__['pages/game/versus/index.wxml'] = $gwx5( './pages/game/versus/index.wxml' );
	
	__wxRoute = 'pages/game/versus/components/match-empty/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/game/versus/components/match-empty/index.js';	define("pages/game/versus/components/match-empty/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[9930],{33073:(a,e,l)=>{l(30041);var o=getApp().globalData.icons;Component({data:{icons:o},properties:{matchText:{type:Boolean,value:{}}}})},30041:(a,e,l)=>{l.r(e)}},a=>{a(a.s=33073)}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/game/versus/components/match-empty/index.js");
 		__wxRoute = 'pages/game/versus/components/match-result/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/game/versus/components/match-result/index.js';	define("pages/game/versus/components/match-result/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[926],{88102:(t,a,e)=>{e(57173);var n=getApp().globalData.icons;Component({data:{results:[]},properties:{teamInfo:{type:Array,value:[]},title:{type:String,value:""}},observers:{teamInfo:function(t){var a,e,s,l,o,i,r,m=(a=this.data.teamInfo,e=n.matchChampion,s=n.match2nd,l=n.match3rd,o=n.match4th,i=["冠军","亚军","季军","殿军"],r=[e,s,l,o],a.map((function(t){return{name:t.name,title:i[t.itemRank-1],icon:r[t.itemRank-1]}})));console.log("🐶 -> file: index.js -> line 15 -> attached -> d",m),this.setData({results:m})}}})},57173:(t,a,e)=>{e.r(a)}},t=>{t(t.s=88102)}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/game/versus/components/match-result/index.js");
 		__wxRoute = 'pages/game/versus/components/match-single-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/game/versus/components/match-single-list/index.js';	define("pages/game/versus/components/match-single-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[9023],{6173:(e,t,r)=>{var n=r(19193),s=n(r(70050)),o=n(r(80843));function c(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),r.push.apply(r,n)}return r}function a(e){for(var t=1;t<arguments.length;t++){var r=null!=arguments[t]?arguments[t]:{};t%2?c(Object(r),!0).forEach((function(t){(0,o.default)(e,t,r[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):c(Object(r)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(r,t))}))}return e}r(35349),Component({properties:{teams:{type:Array,value:[]}},observers:{teams:function(e){var t,r,n=(t=function(e){return{victory:e,scores:[],singleVictorys:[]}},r=function(e,t,r,n){return a(a({},e),{},{name:t,scores:[].concat((0,s.default)(e.scores),[r]),singleVictorys:[].concat((0,s.default)(e.singleVictorys),[n])})},e.map((function(e){var n=e.datas,s=e.winner;return n.reduce((function(e,t){var n=t.team1st_name,s=t.team2nd_name,o=t.setWinner,c=t.set_score1,a=t.set_score2;return[r(e[0],n,c,"1"===o),r(e[1],s,a,"2"===o)]}),[t("1"===s),t("2"===s)])})));console.log("🐶 -> file: index.js -> line 253 -> teams -> list",n),this.setData({list:n})}},data:{list:[]}})},35349:(e,t,r)=>{r.r(t)}},e=>{e.O(0,[1216],(()=>(6173,e(e.s=6173)))),e.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/game/versus/components/match-single-list/index.js");
 		__wxRoute = 'pages/game/versus/components/match-single/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/game/versus/components/match-single/index.js';	define("pages/game/versus/components/match-single/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[8901],{64146:(a,e,t)=>{t(41046);var l=getApp().globalData.icons;Component({data:{icons:l},properties:{data:{type:Array,value:[]}},attached:function(){var a=this.data;console.log("🐶 -> file: index.js -> line 15 -> attached -> d",a)}})},41046:(a,e,t)=>{t.r(e)}},a=>{a(a.s=64146)}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/game/versus/components/match-single/index.js");
 		__wxRoute = 'pages/game/versus/components/match-table-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/game/versus/components/match-table-list/index.js';	define("pages/game/versus/components/match-table-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[1046],{7688:(e,a,r)=>{var t=r(19193)(r(70050));r(51642),Component({properties:{teams:{type:Array,value:[]},matches:{type:Object,value:[]}},observers:{"teams,matches":function(e,a){var r=function(e,a){return e.reduce((function(e,r){var n=r.name,s=r.datas,u=[],i=[];s.forEach((function(e){var a=e.teamId,r=e.teamName;i.push(a),u.push(r)}));var o=a[n],l=i.map((function(e,a){return i.map((function(r,t){if(a===t)return{isSelf:!0};var n=e+r;return{isSelf:!1,score:o[n],isWinner:"1"===o[n+"_winner"]}}))}));return[].concat((0,t.default)(e),[{groupName:n,groupUsers:u,results:l}])}),[])}(e,a);console.log("🐶 -> file: index.js -> line 1081 -> list",r),this.setData({list:r})}},data:{list:[]}})},51642:(e,a,r)=>{r.r(a)}},e=>{e.O(0,[1216],(()=>(7688,e(e.s=7688)))),e.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/game/versus/components/match-table-list/index.js");
 		__wxRoute = 'pages/game/versus/components/match-table/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/game/versus/components/match-table/index.js';	define("pages/game/versus/components/match-table/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[8651],{34661:(e,r,a)=>{a(29318),Component({properties:{name:{type:String,value:""},users:{type:Array,value:[]},results:{type:Array,value:[]}}})},29318:(e,r,a)=>{a.r(r)}},e=>{e(e.s=34661)}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/game/versus/components/match-table/index.js");
 		__wxRoute = 'pages/game/versus/components/mode-picker/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/game/versus/components/mode-picker/index.js';	define("pages/game/versus/components/mode-picker/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[4803],{77162:(e,t,a)=>{a(77749);var s=getApp().globalData.icons;Component({data:{icons:s,show:!1,selectedText:"",selected:-1},properties:{columns:{type:Array,value:[]},valueKey:{type:String,value:"id"},defaultIndex:{type:Number}},observers:{defaultIndex:function(e){var t=this.data,a=t.columns,s=t.valueKey;console.log("🐶 -> file: index.js -> line 30 -> curr",e),this.setData({selected:e,selectedText:a[e][s]})}},methods:{onShow:function(){this.setData({show:!0})},onConfirm:function(e){var t=this.data.valueKey,a=e.detail,s=a.index,l=a.value;this.setData({selected:s,selectedText:null==l?void 0:l[t],show:!1}),this.triggerEvent("confirm",e.detail)},onCancel:function(e){this.setData({show:!1})}}})},77749:(e,t,a)=>{a.r(t)}},e=>{e(e.s=77162)}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/game/versus/components/mode-picker/index.js");
 		__wxRoute = 'pages/game/overview/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/game/overview/index.js';	define("pages/game/overview/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[2754],{73263:(t,e,a)=>{"use strict";var n=a(19193),r=n(a(98896)),i=n(a(70050)),o=n(a(80843)),s=n(a(40516));function c(t,e){var a=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);e&&(n=n.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),a.push.apply(a,n)}return a}function u(t){for(var e=1;e<arguments.length;e++){var a=null!=arguments[e]?arguments[e]:{};e%2?c(Object(a),!0).forEach((function(e){(0,o.default)(t,e,a[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(a)):c(Object(a)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(a,e))}))}return t}a(92910);var l=getApp(),f=l.globalData,d=f.icons,p=f.topH,m=f.ratio,g=f.PAGE_MODULES,h=a(12328),v=a(34282).post,w=a(41038),b=a(23939),x=b.setShareAppMessage,k=b.checkAndToRegistered,G="/gatepath/wechat.club.chinaopenmatch.list",D=a(9092).utmEvent;Page({data:{icons:d,topH:p,ratio:m,tabActive:"intro",tabs:[{name:"intro",title:"赛事概览"},{name:"list",title:"赛事列表"},{name:"review",title:"赛事回顾"}],pageTitle:"赛事概览",showPage:null,intro:null,notice:null,game:{loading:!1,more:null,limit:10,page:1,list:[],params:{city:0,group:0,state:0}},gameFilter:[{prop:"city",title:"比赛城市",options:[{id:0,name:"全部",alias:"比赛城市"}]},{prop:"group",title:"组别",options:[{id:0,name:"全部",alias:"全部组别"}]},{prop:"state",title:"状态",options:[{id:0,name:"全部",alias:"全部状态"}]}],picker:{show:!1,target:null,filter:null,data:[]},match_bg:a(69880)},onPageScroll:function(){},onTabChange:function(){wx.pageScrollTo({selector:"#tabs-content",offsetTop:-p-100})},onFilterChange:function(t){this.setData({"game.params":t.detail.model}),this.getGameList()},getGame:function(){this.getGameCity(),this.getGameGroup(),this.getGameState(),this.getGameList()},getGameList:function(){var t=arguments,e=this;return(0,s.default)(r.default.mark((function a(){var n,o,s,c,l,f,d,p,m,g,h,b,x,k;return r.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(n=t.length>0&&void 0!==t[0]?t[0]:1,o=e.data.game,s=o.loading,c=o.more,l=o.limit,f=o.params,!(s||1!==n&&!1===c)){a.next=4;break}return a.abrupt("return");case 4:return e.setData({"game.loading":!0}),a.prev=5,a.next=8,v({url:G,loading:1===n,data:{cityId:f.city,matchLevel:f.group||"",matchState:f.state,limit:l,page:n}});case 8:d=a.sent,p=d.data,m=p.status,g=p.data,1===m&&g&&(h=l*n<g.total,b=e.data.states,x=g.list.map((function(t){var e=b[t.matchState];switch(t.matchState){case 11:e="已结束";break;case 12:e="比赛中"}return u(u({},t),{},{startDateText:w(t.startDate).format("YYYY.MM"),stateName:e})})),k=1===n?x:[].concat((0,i.default)(e.data.game.list),(0,i.default)(x)),e.setData({"game.list":k,"game.page":n,"game.more":h}));case 13:return a.prev=13,e.setData({"game.loading":!1}),a.finish(13);case 16:case"end":return a.stop()}}),a,null,[[5,,13,16]])})))()},getGameCity:function(){var t=this;return(0,s.default)(r.default.mark((function e(){var a,n,o,s,c,u,l;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,v({url:"/gatepath/wechat.club.chinaopenmatch.citylist"});case 2:a=e.sent,n=a.data,o=n.status,s=n.data,1===o&&(c=t.data.gameFilter[0].options,u=s.list.map((function(t){return{id:t.id,name:t.fullName}})),l={},u.forEach((function(t){l[t.id]=t.name})),t.setData({"gameFilter[0].options":[].concat((0,i.default)(c),(0,i.default)(u)),cities:l}));case 7:case"end":return e.stop()}}),e)})))()},getGameGroup:function(){var t=this;return(0,s.default)(r.default.mark((function e(){var a,n,o,s,c,u;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,v({url:"/gatepath/wechat.club.chinaopenmatch.levellist"});case 2:a=e.sent,n=a.data,o=n.status,s=n.data,1===o&&(c=t.data.gameFilter[1].options,u={},s.forEach((function(t){u[t.id]=t.name})),t.setData({"gameFilter[1].options":[].concat((0,i.default)(c),(0,i.default)(s)),groups:u}));case 7:case"end":return e.stop()}}),e)})))()},getGameState:function(){var t=this;return(0,s.default)(r.default.mark((function e(){var a,n,o,s,c,u,l;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,v({url:"/gatepath/wechat.club.chinaopenmatch.matchState"});case 2:a=e.sent,n=a.data,o=n.status,s=n.data,1===o&&(c=t.data.gameFilter[2].options,u=s.filter((function(t){return t.select})),l={},s.forEach((function(t){l[t.id]=t.name})),t.setData({"gameFilter[2].options":[].concat((0,i.default)(c),(0,i.default)(u)),states:l}));case 7:case"end":return e.stop()}}),e)})))()},getGameIntro:function(){var t=this;return(0,s.default)(r.default.mark((function e(){var a,n,i,o;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,v({url:"/gatepath/wechat.club.chinaopenmatch.detail",loading:!0,success:function(){return t.setData({showPage:!0})},fail:function(){return t.setData({showPage:!1})}});case 2:a=e.sent,n=a.data,i=n.status,o=n.data,1===i&&(h.wxParse("matchContent","html",o.match_content,t,0),t.setData({intro:o}));case 7:case"end":return e.stop()}}),e)})))()},getGameIntroNotice:function(){var t=this;return(0,s.default)(r.default.mark((function e(){var a,n,i,o;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,v({url:"/gatepath/wechat.club.chinaopenmatch.notice",loading:!0});case 2:a=e.sent,n=a.data,i=n.status,o=n.data,1===i&&(console.log("🚀 ~ getGameIntroNotice ~ data?.content:",null==o?void 0:o.content),null!=o&&o.content&&(h.wxParse("noticeContent","html",o.content,t,0),t.setData({notice:o})));case 7:case"end":return e.stop()}}),e)})))()},loadPage:function(t,e){var a=this;return(0,s.default)(r.default.mark((function n(){var i,o,s,c,u,l,f,d,p,m;return r.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.next=2,v({url:g,data:{id:7777,alias:t}});case 2:if(i=n.sent,o=i.data,s=o.status,c=o.data,1===s)if(1==e)a.setData({modules:c.items});else if(2==e){for(l in u={},c.items)m=c.items[l],"match-bg"==(null===(f=m.component)||void 0===f?void 0:f.id)?u.listImgUrl=m.data[0].imgUrl:"icon-ranking"==(null===(d=m.component)||void 0===d?void 0:d.id)?(u.ranking={},u.ranking.icons=m.data[0].imgUrl,u.ranking.week_place=m.data[0].week_place[0]):"icon-points"==(null===(p=m.component)||void 0===p?void 0:p.id)&&(u.points={},u.points.icons=m.data[0].imgUrl,u.points.week_place=m.data[0].week_place[0]);a.setData({matchInfos:u})}case 7:case"end":return n.stop()}}),n)})))()},gameReview:function(){this.loadPage("gameReview",1)},getGamePage:function(){this.loadPage("gameIndex",2)},toDetail:function(t){return(0,s.default)(r.default.mark((function e(){var a,n,i;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,k();case 2:if(e.sent){e.next=4;break}return e.abrupt("return");case 4:a=t.currentTarget.dataset.id,n=t.currentTarget.dataset.item,i={utm_source:a,utm_source_name:" ".concat(n.matchCityText,"站 · ").concat(n.matchLevelText)},D(l,i),wx.navigateTo({url:"/pages/game/match/index?id=".concat(a)});case 9:case"end":return e.stop()}}),e)})))()},toRank:function(t){return(0,s.default)(r.default.mark((function e(){var a,n,i,o;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=t.currentTarget.dataset.week_place,e.next=3,k();case 3:if(e.sent){e.next=5;break}return e.abrupt("return");case 5:n=a.report_info,i=a.url,o={utm_source:n.element_id,utm_source_name:n.name},D(l,o),wx.navigateTo({url:i});case 9:case"end":return e.stop()}}),e)})))()},toPoints:function(t){return(0,s.default)(r.default.mark((function e(){var a,n,i,o;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=t.currentTarget.dataset.week_place,e.next=3,k();case 3:if(e.sent){e.next=5;break}return e.abrupt("return");case 5:n=a.report_info,i=a.url,o={utm_source:n.element_id,utm_source_name:n.name},D(l,o),wx.navigateTo({url:i});case 9:case"end":return e.stop()}}),e)})))()},reload:function(){this.loadPage(),this.getGameIntro(),this.getGameIntroNotice(),this.getGame()},onLoad:function(t){var e=t.active;e&&this.setData({tabActive:e}),this.getGamePage(),this.gameReview(),this.getGameIntro(),this.getGameIntroNotice(),this.getGame()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){"list"===this.data.tabActive&&this.getGameList(this.data.game.page+1)},setSharepMessage:function(t){var e=this.data.tabActive,a={path:"/pages/game/overview/index?active=".concat(e),alias:"page_diamond_cup"};return x(a,l,t)},onShareAppMessage:function(){return this.setSharepMessage()},onShareTimeline:function(){return this.setSharepMessage(!0)}})},92910:(t,e,a)=>{"use strict";a.r(e)},69880:(t,e,a)=>{t.exports=a.p+"assets/match-bg.671d491a2ce90a7f4189268cebd1b21e.png"}},t=>{t.O(0,[1216,9351],(()=>(73263,t(t.s=73263)))),t.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/game/overview/index.js");
 		__wxRoute = 'pages/game/match/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/game/match/index.js';	define("pages/game/match/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[8023],{4270:(t,e,a)=>{var n=a(19193),o=n(a(98896)),r=n(a(40516));a(19063);var i=getApp(),s=i.globalData,u=s.icons,c=s.GET_USERINFO_URL,d=s.utm_obj,l=a(23939),h=l.checkBindPhone,f=l.checkRegistered,m=a(12328),g=a(34282).post,p=a(41038),x=function(){var t=(0,r.default)(o.default.mark((function t(e,a,n,r,i,s,u){var c,d,l,h,m,g=arguments;return o.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return c=g.length>7&&void 0!==g[7]?g[7]:0,t.next=3,f();case 3:if(t.sent){t.next=5;break}return t.abrupt("return");case 5:if(d=(null==e?void 0:e[0])||{},l=d.tournamentId,h=d.currentItemId,l){t.next=9;break}return wx.showToast({title:"当前对阵信息暂未更新",icon:"none"}),t.abrupt("return");case 9:m="/pages/game/versus/index?tournamentId=".concat(l,"&currentItemId=").concat(h,"&pageType=").concat(c,"&matchFormatId=").concat(a,"&matchGuid=").concat(n,"&title=").concat(r,"&startDateText=").concat(i,"&endDateText=").concat(s,"&matchImageUrl=").concat(u),wx.navigateTo({url:m});case 11:case"end":return t.stop()}}),t)})));return function(e,a,n,o,r,i,s){return t.apply(this,arguments)}}();Page({data:{icons:u,showPage:null,showRegister:!1,showWait:!1,showAgree:!1,agreeFromEnroll:!1,agree:!1,read:!1,detail:null,mobilephone:"",intro:null},onChange:function(t){this.setData({agree:t.detail})},toRegister:function(){wx.navigateTo({url:"/pages/my/register/index"})},toEnrollDetail:function(){var t=this.data,e=t.matchGuid,a=t.matchDetailGuid,n=t.applyId;wx.navigateTo({url:"/pages/game/result/index?matchGuid=".concat(e,"&eventGuid=").concat(a,"&applyId=").concat(n)})},loadCenter:function(){var t=this;return(0,r.default)(o.default.mark((function e(){var a,n,r,i,s,u;return o.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,g({url:c,data:{}});case 2:a=e.sent,n=a.data,r=n.status,i=n.data,1===r&&t.setData({mobilephone:null===(s=i.user_info)||void 0===s?void 0:s.mobilephone,uid:null===(u=i.user_info)||void 0===u?void 0:u.uid});case 7:case"end":return e.stop()}}),e)})))()},toLive:function(){var t=this.data.detail,e=t.wxAppId,a=t.wxUrl;e&&a?wx.navigateToMiniProgram({appId:e,path:a,envVersion:"trial"}):wx.showToast({title:"暂无直播",icon:"none"})},beforeEnroll:function(t){var e=this;h(i,this,(function(){if(i.globalData.bindPhone){var a=t.currentTarget.dataset,n=a.matchGuid,o=a.eventGuid;e.setData({matchGuid:n,eventGuid:o,agreeFromEnroll:!0}),e.data.agree?wx.navigateTo({url:"/pages/game/enroll/index?matchGuid=".concat(n,"&eventGuid=").concat(o)}):e.onAgreeShow()}else e.setData({showRegister:!0})}),1)},toVersus:function(t){var e=this.data.detail,a=e.events,n=e.matchFormatId,o=e.matchGuid,r=e.title,i=e.startDateText,s=e.endDateText,u=e.matchImageUrl;x(a,n,o,r,i,s,u)},toVersusResult:function(t){var e=this.data.detail,a=e.events,n=e.matchFormatId,o=e.matchGuid,r=e.title,i=e.startDateText,s=e.endDateText,u=e.matchImageUrl;x(a,n,o,r,i,s,u,1)},onAgreeShow:function(){this.setData({showAgree:!0})},onAgreeConfirm:function(){if(this.data.agreeFromEnroll){var t=this.data,e=t.matchGuid,a=t.eventGuid;wx.navigateTo({url:"/pages/game/enroll/index?matchGuid=".concat(e,"&eventGuid=").concat(a)})}this.setData({read:!0,agree:!0,showAgree:!1,agreeFromEnroll:!1})},onAgreeCancel:function(){this.setData({agree:!1,showAgree:!1})},onAgreeChange:function(t){this.setData({agree:t.detail})},onCountdown:function(t){var e=t.detail,a=(e.days?e.days+"天":"")+(e.days||e.hours?e.hours+"时":"")+(e.days||e.hours||e.minutes?e.minutes+"分":"");e.days||(a+=e.seconds+"秒"),this.setData({countdownText:a})},onShareShow:function(){this.setData({showShare:!0})},onShareHide:function(){this.setData({showShare:!1})},onPosterCreate:function(){var t=this;return(0,r.default)(o.default.mark((function e(){return o.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:t.setData({showShare:!1,showPoster:!0});case 1:case"end":return e.stop()}}),e)})))()},onPosterShow:function(){this.setData({showPoster:!0})},onPosterClose:function(){this.setData({showPoster:!1})},wxParseTagATap:function(t){var e=t.currentTarget.dataset.src,a="";if(e.indexOf("/")>0){var n=decodeURIComponent(e.substring(e.lastIndexOf("/")+1,e.length));n.indexOf(".")>0&&(a=n.substring(n.lastIndexOf(".")+1,e.length))}["doc","docx","xls","xlsx","ppt","pptx","pdf"].includes(a.toLowerCase())?(wx.showLoading({title:"加载中..."}),wx.downloadFile({url:e,success:function(t){wx.hideLoading(),wx.openDocument({filePath:t.tempFilePath,showMenu:!0})},fail:function(){wx.hideLoading(),wx.showToast({title:"加载失败",icon:"none"})}})):wx.showToast({title:"不支持打开此链接",icon:"none"})},getDetail:function(){var t=this;return(0,r.default)(o.default.mark((function e(){var a,n,r,i,s,u,c,d,l,h,f,x,w,v;return o.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,g({url:"/gatepath/wechat.club.chinaopenmatch.matchDetail",loading:!0,data:{matchId:t.data.id},success:function(){return t.setData({showPage:!0})},fail:function(){return t.setData({showPage:!1})}});case 2:if(a=e.sent,n=a.data,r=n.status,i=n.data,1!==r){e.next=39;break}i.startDateText=p(i.startDate).format("YYYY/MM/DD"),i.endDateText=p(i.endDate).format("YYYY/MM/DD"),i.signUpTimeText=p(i.signUpTime).format("YYYY/MM/DD HH:mm:ss"),i.signEndTimeText=p(i.signEndTime).format("YYYY/MM/DD HH:mm:ss"),i.drawTimeText=p(i.drawTime).format("YYYY/MM/DD HH:mm:ss"),i.startTimeText=p(i.startTime).format("YYYY/MM/DD HH:mm:ss"),m.wxParse("remarks","html",i.remarks,t,0),e.t0=i.fullMatchState,e.next=10===e.t0?17:11===e.t0?21:12===e.t0?27:13===e.t0||110===e.t0?33:38;break;case 17:return i.countdown=1e3*i.startSignUpLeftTime,i.statusText="未开始",i.countdownLabel="还",e.abrupt("break",38);case 21:return i.statusText="已结束",i.buttonText="查看排名",i.buttonAction="toVersusResult",i.buttonTextSub="查看对阵",i.buttonSubAction="toVersus",e.abrupt("break",38);case 27:return i.statusText="比赛中",i.buttonText="观看直播",i.buttonAction="toLive",i.buttonTextSub="查看对阵",i.buttonSubAction="toVersus",e.abrupt("break",38);case 33:if(i.countdown=1e3*(13===i.fullMatchState?i.signUpLeftTime:i.startLeftTime),i.enrolled=i.events.some((function(t){return 2===t.applyPayState})),i.isSignup){for(d in s=i.matchGuid,u=i.applyId,i.events)3!=i.events[d].applyPayState&&1!=i.events[d].applyPayState||(c=i.events[d].matchDetailGuid);t.setData({matchGuid:s,matchDetailGuid:c,applyId:u}),i.statusText="已报名",i.buttonText="报名详情",i.buttonAction="toEnrollDetail"}else i.enrolled?(l=i.matchGuid,h=i.applyId,f=i.events.find((function(t){return 2===t.applyPayState})),x=f.matchDetailGuid,t.setData({matchGuid:l,matchDetailGuid:x,applyId:h}),i.statusText=13===i.fullMatchState?"待支付":"已超时",i.buttonText=13===i.fullMatchState?"去支付":"去查看",i.buttonAction="toEnrollDetail"):110===i.fullMatchState?(i.statusText="未报名",i.countdownLabel="还"):i.events.every((function(t){return t.signCount===t.draw}))?(i.statusText="报名人数已满",i.full=!0):(i.statusText="报名中",i.buttonText="我要报名",i.buttonAction="beforeEnroll",i.enrollbtns=i.events.map((function(t){return{eventGuid:t.matchDetailGuid,text:t.eventNick,info:t.signCount+"/"+t.draw,disabled:t.signCount===t.draw}})),i.countdownLabel="剩",i.showAgreement=!0);return 110===i.fullMatchState&&(w="查看对阵",v="toVersus",i.buttonText?(i.buttonTextSub=w,i.buttonSubAction=v):(i.buttonText=w,i.buttonAction=v)),e.abrupt("break",38);case 38:t.setData({detail:i});case 39:case"end":return e.stop()}}),e)})))()},getIntro:function(){var t=this;return(0,r.default)(o.default.mark((function e(){var a,n,r,i;return o.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,g({url:"/gatepath/wechat.club.chinaopenmatch.detail",loading:!0,fail:function(){return t.setData({showPage:!1})}});case 2:a=e.sent,n=a.data,r=n.status,i=n.data,1===r&&t.setData({intro:i});case 7:case"end":return e.stop()}}),e)})))()},reload:function(){this.getDetail(),this.getIntro()},onLoad:function(t){var e=t.id,a=d[2].utm_source;this.setData({id:e,utm_source:a})},onReady:function(){},onShow:function(){this.loadCenter(),this.getDetail(),this.getIntro()},onPlayerList:function(t){var e=this.data.detail.matchGuid;wx.navigateTo({url:"/pages/game/player-list/index?matchGuid=".concat(e)})},onHide:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){var t=this.data.detail,e=t.matchGuid;return{title:t.title,desc:t.startDateText+" - "+t.endDateText,imageUrl:this.data.intro.banner,path:"/pages/game/match/index?id="+e}}})},19063:(t,e,a)=>{a.r(e)}},t=>{t.O(0,[1216,9351],(()=>(4270,t(t.s=4270)))),t.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/game/match/index.js");
 		__wxRoute = 'pages/game/versus/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/game/versus/index.js';	define("pages/game/versus/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[4834],{42920:(t,e,a)=>{var n=a(19193),i=n(a(98896)),r=n(a(40516)),o=n(a(80843));function s(t,e){var a=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);e&&(n=n.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),a.push.apply(a,n)}return a}function u(t){for(var e=1;e<arguments.length;e++){var a=null!=arguments[e]?arguments[e]:{};e%2?s(Object(a),!0).forEach((function(e){(0,o.default)(t,e,a[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(a)):s(Object(a)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(a,e))}))}return t}a(66592);var c=getApp().globalData.isiPhoneX,d=a(34282).post,l=function(t,e){var a=t.data.dict.items,n=e.itemInfos,i=e.rounds;if(a.length||t.setData({"dict.items":n.map((function(t){return{label:t.name,value:t.id}}))}),null!=i&&i.length){var r=[];i.forEach((function(t){for(var e in t)if(t.hasOwnProperty(e)){var a=t[e];if("name"==e.substring(0,4)){var n=e.substring(4),i=parseInt(t["value"+n]);if("排名"!=a){var o=parseInt(i)-1;r[o]={label:a,value:i}}}}})),null!=r&&r.length&&t.setData({"dict.rounds":r})}},p=function(t){return Object.keys(t).reduce((function(e,a){return t[a]||0===t[a]?u(u({},e),{},(0,o.default)({},a,t[a])):e}),{})};Page({data:{pageType:0,empty:!1,dict:{MODE:"",items:[],types:"",rounds:[],selected:""},condition:{tournamentId:void 0,currentItemId:void 0,type:"",typeIndex:0,roundNum:void 0},matchTableListData:{teams:[],groupMatches:{}},matchSingleListData:{teams:[]},matchResultData:{title:"",teamInfo:[]},bottomH:c?340:300},getVersusResult:function(){var t=this;return(0,r.default)(i.default.mark((function e(){var a,n,r,o,s,c,l,m,f,h,v,g,D,b;return i.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t.setData({empty:!1}),o=t.data.condition,s=u(u({},o),{},{itemId:o.currentItemId}),c=p(s),e.next=6,d({url:"/gatepath/wechat.club.chinaopenmatch.resultsBulletin",loading:!0,data:c});case 6:if(l=e.sent,m=l.data,f=m.status,h=m.data,1===f){e.next=13;break}return t.setData({empty:!0}),e.abrupt("return");case 13:if(v=t.data.dict.items,g=h.itemInfoList,v.length||t.setData({"dict.types":[],"dict.items":g.map((function(t){return{label:t.name,value:t.id}}))}),D=h.teamInfoDTO){e.next=20;break}return t.setData({empty:!0}),e.abrupt("return");case 20:b=(null==g||null===(a=g.find)||void 0===a||null===(n=a.call(g,(function(t){return t.id===(null==c?void 0:c.itemId)})))||void 0===n?void 0:n.name)||(null==g||null===(r=g[0])||void 0===r?void 0:r.name),t.setData({matchResultData:{teamInfo:D,title:b}});case 22:case"end":return e.stop()}}),e)})))()},getVersusDetail:function(t){var e=this;return(0,r.default)(i.default.mark((function a(){var n,r,o,s,u,c,m,f,h,v,g,D,b;return i.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return e.setData({empty:!1}),o=e.data.condition,s=p(o),a.next=5,d({url:"/gatepath/wechat.club.chinaopenmatch.tabbedlist",loading:!0,data:s});case 5:if(u=a.sent,c=u.data,m=c.status,f=c.data,1===m){a.next=12;break}return e.setData({empty:!0}),a.abrupt("return");case 12:if(l(e,f),t||e.setPicker(f),h=o.roundNum||(null===(n=e.data.dict.rounds)||void 0===n||null===(r=n[0])||void 0===r?void 0:r.value),v=f.itemMode,g=f.teams,D=f.groupMatches,e.setData({detail:f}),g||null!=D&&D.length){a.next=20;break}return e.setData({empty:!0}),a.abrupt("return");case 20:b=e.data.dict.MODE,v===b.GROUP?e.setData({matchTableListData:{teams:g,groupMatches:D}}):e.setData({matchSingleListData:{teams:g},"condition.roundNum":h});case 22:case"end":return a.stop()}}),a)})))()},setPicker:function(t){var e=this.data.condition,a=t.itemInfos,n=[],i={};a.forEach((function(t){if(t.id==e.currentItemId){var a=t.itemMode.split("+");for(var r in a){var o={},s=void 0,u=void 0,c=void 0;"G"==a[r]?(c="GROUP",u="小组赛",s=a[r]):(c="KNOCKOUT",u="淘汰赛",s=a[r]),o.value=s,o.label=u,i[c]=s,n.push(o)}}})),this.setData({"dict.MODE":i,"dict.types":n,"condition.type":n[0].value,"condition.typeIndex":0})},onItemChange:function(t){var e=t.detail.name,a=this.data.detail;this.setData({"condition.currentItemId":e}),1===this.data.pageType?this.getVersusResult():(this.setPicker(a),this.getVersusDetail(1))},onTypeChange:function(t){var e=t.detail,a=e.index,n=e.value.value;this.setData({"condition.type":n,"condition.typeIndex":a}),this.getVersusDetail(1)},onRoundChange:function(t){var e=t.detail.name;this.setData({"condition.roundNum":e}),this.getVersusDetail(1)},onLoad:function(t){var e,a=t.tournamentId,n=t.currentItemId,i=t.matchFormatId,r=(t.pageType||"0")-0;24==i?e="S":23==i&&(e="G"),this.setData({pageType:r,options:t,"condition.tournamentId":a,"condition.currentItemId":n,"condition.type":e}),1===r?this.getVersusResult():this.getVersusDetail()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){var t=this.options,e=t.matchGuid;return{title:t.title,desc:t.startDateText+" - "+t.endDateText,imageUrl:t.matchImageUrl,path:"/pages/game/match/index?id="+e}}})},66592:(t,e,a)=>{a.r(e)}},t=>{t.O(0,[1216,9351],(()=>(42920,t(t.s=42920)))),t.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/game/versus/index.js");
 		__wxRoute = 'pages/game/enroll/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/game/enroll/index.js';	define("pages/game/enroll/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[3491],{51294:(t,e,a)=>{var n=a(19193),r=n(a(98896)),o=n(a(80843)),c=n(a(40516));function i(t,e){var a=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);e&&(n=n.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),a.push.apply(a,n)}return a}function s(t){for(var e=1;e<arguments.length;e++){var a=null!=arguments[e]?arguments[e]:{};e%2?i(Object(a),!0).forEach((function(e){(0,o.default)(t,e,a[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(a)):i(Object(a)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(a,e))}))}return t}a(71337);var u=getApp(),l=u.globalData,d=l.icons,f=l.isiPhoneX,h=a(23939),p=h.checkBindPhone,g=h.goBack,w=a(34282).post,m=a(41038);Page({data:{icons:d,isiPhoneX:f,bottomH:f?210:170,showPage:null,showInfoTip:!1,detail:null,playerInfo:null},toPlayerInfo:function(){wx.navigateTo({url:"/pages/tool/webview/index?to=playerInfo"})},onInfoTipShow:function(){this.setData({showInfoTip:!0})},backDetail:function(){g()},enroll:function(){var t=this;return(0,c.default)(r.default.mark((function e(){var a,n,o,c,i,s,u;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=t.data,n=a.matchGuid,o=a.eventGuid,e.next=3,w({url:"/gatepath/wechat.club.chinaopenmatch.signup",loading:!0,errorTip:!0,data:{matchGuid:n,matchDetailGuid:o}});case 3:c=e.sent,i=c.data,s=i.status,u=i.data,1===s&&(t.setData({enroll:u}),t.pay());case 8:case"end":return e.stop()}}),e)})))()},pay:function(){var t=this;return(0,c.default)(r.default.mark((function e(){var a,n,o,c,i,u,l,d,f,h,p,g;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=t.data,n=a.scene,o=a.matchGuid,c=a.eventGuid,i=a.enroll,u=i.id,l=i.applyId,e.next=3,w({url:"/gatepath/wechat.club.chinaopenmatch.pay",loading:!0,errorTip:!0,data:{id:u,scene:n}});case 3:d=e.sent,f=d.data,h=f.status,p=f.data,1===h&&(delete(g=p.jsApiParameters).appId,wx.requestPayment(s(s({},g),{},{success:function(t){wx.showToast({title:"支付成功",icon:"success",duration:2e3}),wx.redirectTo({url:"/pages/game/result/index?success=1&matchGuid=".concat(o,"&eventGuid=").concat(c,"&applyId=").concat(l)})},fail:function(t){t.errMsg&&t.errMsg.indexOf("cancel")>=0?wx.showToast({title:"支付取消",icon:"none",duration:2e3}):wx.showToast({title:"支付失败",icon:"none",duration:2e3}),wx.redirectTo({url:"/pages/game/result/index?matchGuid=".concat(o,"&eventGuid=").concat(c,"&applyId=").concat(l)})}})));case 8:case"end":return e.stop()}}),e)})))()},getDetail:function(){var t=this;return(0,c.default)(r.default.mark((function e(){var a,n,o,c;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,w({url:"/gatepath/wechat.club.chinaopenmatch.matchDetail",loading:!0,data:{matchId:t.data.matchGuid},success:function(){return t.setData({showPage:!0})},fail:function(){return t.setData({showPage:!1})}});case 2:a=e.sent,n=a.data,o=n.status,c=n.data,1===o&&(c.startDateText=m(c.startDate).format("YYYY/MM/DD"),c.endDateText=m(c.endDate).format("YYYY/MM/DD"),t.setData({detail:c}));case 7:case"end":return e.stop()}}),e)})))()},getPlayerInfo:function(){var t=this;return(0,c.default)(r.default.mark((function e(){var a,n,o,c;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,w({url:"/gatepath/wechat.club.chinaopenmatch.memberInfo",loading:!0,errorTip:!0});case 2:a=e.sent,n=a.data,o=n.status,c=n.data,1===o&&c&&(c.id?t.setData({playerInfo:c}):t.onInfoTipShow());case 7:case"end":return e.stop()}}),e)})))()},reload:function(){this.getDetail(),this.getPlayerInfo()},onLoad:function(t){var e=t.matchGuid,a=t.eventGuid;this.setData({matchGuid:e,eventGuid:a,options:t}),this.getDetail()},onReady:function(){},onShow:function(){p(u,this,(function(){return!u.globalData.bindPhone&&g}),1);var t=u.globalData.scene;this.setData({scene:t}),this.getPlayerInfo()},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){var t=this.data.detail,e=t.matchGuid;return{title:t.title,desc:t.startDateText+" - "+t.endDateText,imageUrl:t.matchImageUrl,path:"/pages/game/match/index?id="+e}}})},71337:(t,e,a)=>{a.r(e)}},t=>{t.O(0,[1216,9351],(()=>(51294,t(t.s=51294)))),t.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/game/enroll/index.js");
 		__wxRoute = 'pages/game/result/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/game/result/index.js';	define("pages/game/result/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[7863],{74293:(t,e,a)=>{"use strict";var n=a(19193),s=n(a(98896)),i=n(a(80843)),r=n(a(40516));function o(t,e){var a=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);e&&(n=n.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),a.push.apply(a,n)}return a}function c(t){for(var e=1;e<arguments.length;e++){var a=null!=arguments[e]?arguments[e]:{};e%2?o(Object(a),!0).forEach((function(e){(0,i.default)(t,e,a[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(a)):o(Object(a)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(a,e))}))}return t}a(98668);var u=getApp(),l=u.globalData,d=l.icons,p=l.ratio,f=a(23939),h=f.checkBindPhone,w=f.goBack,g=a(54577),m=g.createQRCode,v=g.roundRect,b=g.savePoster,x=a(34282).post,y=a(41038),D="/gatepath/wechat.club.chinaopenmatch.myMatchDetail",P="/gatepath/wechat.club.chinaopenmatch.benefitsDetail",_=a(96267),S=a(40814),T=a(82006).getSubscribeMessages,k=function(){var t=(0,r.default)(s.default.mark((function t(e){var a,n,i;return s.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.benefits_url,n=e.benefits_poster,t.prev=1,t.next=4,m({text:a});case 4:return i=t.sent,t.abrupt("return",new Promise((function(t,e){wx.downloadFile({url:n,success:function(e){wx.downloadFile({url:_,success:function(a){var n=wx.createCanvasContext("poster");v(n,0,0,300*p,508*p,0,"#fff"),n.clip(),n.drawImage(e.tempFilePath,0,0,300*p,240*p),n.drawImage(i,64*p,256*p,172*p,172*p),n.drawImage(a.tempFilePath,11*p,444*p,278*p,58*p),n.draw(!0,(function(){wx.canvasToTempFilePath({canvasId:"poster",fileType:"png",success:function(e){t(e.tempFilePath)}})}))}})}})})));case 8:t.prev=8,t.t0=t.catch(1),console.log(t.t0),wx.showToast({title:"生成分享二维码出错",icon:"none"});case 12:case"end":return t.stop()}}),t,null,[[1,8]])})));return function(e){return t.apply(this,arguments)}}();Page({data:{icons:d,showPage:null,showSheet:!0,showQuit:!1,showSuccess:!1,actions:[],detail:null,benefits:null,show_location:3,coupon:{list:[],type:0,is_receive_all:null},isTipsshow:!1},onSheetShow:function(t){var e=t.currentTarget.dataset.name;this.setData({actions:[{name:e,className:"result-action"}],showSheet:!0})},onSheetClose:function(){this.setData({showSheet:!1})},onSheetSelect:function(t){switch(t.detail.name){case"取消报名":this.enrollCancel();break;case"申请退赛":this.setData({showQuit:!0})}},onSuccessHide:function(){this.setData({showSuccess:!1})},enrollCancel:function(){var t=this;return(0,r.default)(s.default.mark((function e(){var a;return s.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=t.data.applyId,e.next=3,x({url:"/gatepath/wechat.club.chinaopenmatch.cancle",loading:!0,errorTip:!0,data:{applyId:a}});case 3:1===e.sent.data.status&&(wx.showToast({title:"取消成功",icon:"none"}),w(1500));case 6:case"end":return e.stop()}}),e)})))()},gameQuit:function(){var t=this;return(0,r.default)(s.default.mark((function e(){var a,n,i,r,o;return s.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=t.data.applyId,e.next=3,x({url:"/gatepath/wechat.club.chinaopenmatch.refund",loading:!0,errorTip:!0,data:{applyId:a}});case 3:n=e.sent,i=n.data,r=i.status,o=i.data,1===r&&(t.setData({quitNotice:(null==o?void 0:o.notice)||"申请成功",showSuccess:!0}),t.getDetail(!1));case 8:case"end":return e.stop()}}),e)})))()},enroll:function(){var t=this;return(0,r.default)(s.default.mark((function e(){var a,n,i,r,o,c,u;return s.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=t.data,n=a.matchGuid,i=a.eventGuid,e.next=3,x({url:"/gatepath/wechat.club.chinaopenmatch.signup",loading:!0,errorTip:!0,data:{matchGuid:n,matchDetailGuid:i}});case 3:r=e.sent,o=r.data,c=o.status,u=o.data,1===c&&(t.setData({enroll:u}),t.pay());case 8:case"end":return e.stop()}}),e)})))()},pay:function(){var t=this;return(0,r.default)(s.default.mark((function e(){var a,n,i,r,o,u,l,d;return s.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=t.data,n=a.scene,i=a.enroll.id,e.next=3,x({url:"/gatepath/wechat.club.chinaopenmatch.pay",loading:!0,errorTip:!0,data:{id:i,scene:n}});case 3:r=e.sent,o=r.data,u=o.status,l=o.data,1===u&&(delete(d=l.jsApiParameters).appId,wx.requestPayment(c(c({},d),{},{success:function(t){wx.showToast({title:"支付成功",icon:"success",duration:2e3})},fail:function(t){t.errMsg&&t.errMsg.indexOf("cancel")>=0?wx.showToast({title:"支付取消",icon:"none",duration:2e3}):wx.showToast({title:"支付失败",icon:"none",duration:2e3})},complete:function(e){t.getDetail()}})));case 8:case"end":return e.stop()}}),e)})))()},getEquipmentList:function(){var t=this;return(0,r.default)(s.default.mark((function e(){var a,n,i,r;return s.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,x({url:"/gatepath/wechat.club.productrecommend.list",data:{id_type:0,limit:5,page:1}});case 2:a=e.sent,n=a.data,i=n.status,r=n.data,1===i&&r&&t.setData({list:r.list});case 7:case"end":return e.stop()}}),e)})))()},getDetail:function(){var t=arguments,e=this;return(0,r.default)(s.default.mark((function a(){var n,i,r,o,c;return s.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return n=!(t.length>0&&void 0!==t[0])||t[0],a.next=3,x({url:D,loading:n,data:{applyId:e.data.applyId},success:function(){return e.setData({showPage:!0})},fail:function(){return e.setData({showPage:!1})}});case 3:i=a.sent,r=i.data,o=r.status,c=r.data,1===o&&(1!==c.applyPayState&&3!==c.applyPayState||e.getEquipmentList(),c.startDateText=y(c.startTime).format("YYYY/MM/DD"),c.endDateText=y(c.endTime).format("YYYY/MM/DD"),e.setData({detail:c}));case 8:case"end":return a.stop()}}),a)})))()},getBenefitsDetail:function(){var t=arguments,e=this;return(0,r.default)(s.default.mark((function a(){var n,i,r,o,c;return s.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return n=!(t.length>0&&void 0!==t[0])||t[0],a.next=3,x({url:P,loading:n,success:function(){return e.setData({showPage:!0})},fail:function(){return e.setData({showPage:!1})}});case 3:i=a.sent,r=i.data,o=r.status,c=r.data,1===o&&e.setData({benefits:c});case 8:case"end":return a.stop()}}),a)})))()},onSaveBenefitsPoster:function(){var t=this;return(0,r.default)(s.default.mark((function e(){var a,n;return s.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=t.data.benefits,e.prev=1,wx.showLoading(),e.next=5,k(a);case 5:return n=e.sent,wx.hideLoading(),e.next=9,b(n);case 9:e.next=14;break;case 11:e.prev=11,e.t0=e.catch(1),wx.hideLoading();case 14:case"end":return e.stop()}}),e,null,[[1,11]])})))()},getCuponList:function(){var t=this;return(0,r.default)(s.default.mark((function e(){var a,n,i,r,o,c,u,l,d,p,f;return s.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=t.data,n=a.show_location,i=a.options,e.next=3,x({url:"/gatepath/wilsonwechat.wyouth.coupon.getActivityCouponList",data:{show_location:n,id_activity:i.matchGuid}});case 3:if(r=e.sent,o=r.data,c=o.status,u=o.data,1===c&&u){if(l=u.data?u.data:[],d=[],0==u.data.length)d=u.data;else for(p in l)f=S.formCoupon(l[p]),d.push(f);t.setData({"coupon.list":d,"coupon.is_receive_all":u.is_receive_all})}case 8:case"end":return e.stop()}}),e)})))()},getcollect:function(){this.getCoupon()},getCoupon:function(){var t=this;return(0,r.default)(s.default.mark((function e(){var a,n,i,r,o,l,d,p,f,h,w,g,m,v,b,y,D;return s.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:for(g in n=(a=t).data,i=n.show_location,r=n.benefits,o=n.options,l=n.coupon,d=r.coupon.template_id[0],p=c({},u.globalData).template_id.couponExpireNotify,f=o.matchGuid,(h={}).id_activity=h.asso_id=f,h.template_id=[],h.template_id.push(d),h.url="/gatepath/wilsonwechat.wyouth.activity.createSubscribeMessageRecord",h.show_location=i,h.expireNotifyUrl="/gatepath/wilsonwechat.wyouth.coupon.createCouponExpireSubscribe",h.type=107,w=0,l.list)1==l.list[g].is_expire_notify&&(w+=1);return h.expire_notify=w,w>0&&h.template_id.push(p),e.next=19,x({url:"/gatepath/wilsonwechat.wyouth.coupon.receiveActivityCoupon",data:{id_activity:f,show_location:i},encryption:!0});case 19:m=e.sent,v=m.data,b=v.status,y=v.data,D=v.msg,1===b&&y?(T(a,h),a.getCuponList()):wx.showToast({title:D||"网络忙，请重试",icon:"none",duration:2e3});case 25:case"end":return e.stop()}}),e)})))()},onTipsClose:function(){this.setData({isTipsshow:!1})},reload:function(){this.getDetail(),this.getBenefitsDetail(),this.getCuponList()},onMoreRecommend:function(){this.embeddedMiniProgram("wx723bb5bb25362f6c","/pages/product/list/list?para=k20-d1914_2227&utm_source=公众号&utm_campaign=kids斐凡成长俱乐部小程序&utm_medium=公众号&utm_content=KIDS tennis&utm_term=KIDS tennis")},embeddedMiniProgram:function(t,e){wx.openEmbeddedMiniProgram({appId:t,path:e,envVersion:"trial",success:function(t){console.log("🚀 ~ file: product-suggest.js:38 ~ tapMiniProgram ~ res:",t)},fail:function(t){console.log("🚀 ~ file: product-suggest.js:39 ~ tapMiniProgram ~ res:",t)}})},tapMiniProgram:function(t){var e,a=t.currentTarget.dataset,n=a.appid,s=a.path,i="砖石杯-报名参赛-专业运动装备推荐";e=void 0===s.split("?")[1]?s+"?utm_medium="+i:s+"&utm_medium="+i,this.embeddedMiniProgram(n,e)},onLoad:function(t){var e=t.matchGuid,a=t.eventGuid,n=t.applyId,s=t.success;this.setData({matchGuid:e,eventGuid:a,applyId:n,success:s,options:t})},onReady:function(){},onShow:function(){h(u,this,(function(){return!u.globalData.bindPhone&&w}),1);var t=u.globalData.scene;this.setData({scene:t}),this.getDetail(),this.getBenefitsDetail(),this.getCuponList()},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){var t=this.data.detail,e=t.matchGuid;return{title:t.title,desc:t.startDateText+" - "+t.endDateText,imageUrl:t.matchImageUrl,path:"/pages/game/match/index?id="+e}}})},98668:(t,e,a)=>{"use strict";a.r(e)},96267:(t,e,a)=>{t.exports=a.p+"assets/taobao-tip.12ddd53482eb930fd2169bf3c5232933.png"}},t=>{t.O(0,[1216,9351],(()=>(74293,t(t.s=74293)))),t.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/game/result/index.js");
 		__wxRoute = 'pages/game/ranking/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/game/ranking/index.js';	define("pages/game/ranking/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[930],{32653:(e,t,a)=>{var n=a(19193),r=n(a(98896)),i=n(a(70050)),o=n(a(80843)),s=n(a(40516));function u(e,t){var a=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),a.push.apply(a,n)}return a}function l(e){for(var t=1;t<arguments.length;t++){var a=null!=arguments[t]?arguments[t]:{};t%2?u(Object(a),!0).forEach((function(t){(0,o.default)(e,t,a[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(a)):u(Object(a)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(a,t))}))}return e}a(47720);var c=getApp().globalData.icons,f=a(34282).post,d="/gatepath/wechat.club.chinaopenmatch.integralsRank",p=a(41038);Page({data:{icons:c,showPage:null,intro:{banner:""},picker:{show:!1,title:"",type:"",data:[]},filter:{group:{title:"组别",value:"8",valueName:"组别",options:[]},sex:{title:"性别",value:0,valueName:"女",options:[{id:0,name:"女",alias:"女"},{id:1,name:"男",alias:"男"}]}},memberInfo:null,memberIntegrals:null,rankInfo:{page:1,list:[],loading:!0,more:!0,timestamp:0},hide:!1},onLoad:function(){var e=this;return(0,s.default)(r.default.mark((function t(){return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.getMatchInfo(),t.next=3,e.getMemberInfo();case 3:if(!e.data.memberInfo){t.next=6;break}return t.next=6,e.getMemberIntegrals();case 6:return t.next=8,e.getGroup();case 8:e.setDefaultFilter(),e.getRankList();case 10:case"end":return t.stop()}}),t)})))()},onHide:function(){this.setData({hide:!0})},onShow:function(){var e=this;return(0,s.default)(r.default.mark((function t(){return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.data.hide||e.data.memberInfo){t.next=4;break}return t.next=3,e.getMemberInfo();case 3:e.data.memberInfo&&e.getMemberIntegrals();case 4:case"end":return t.stop()}}),t)})))()},onReachBottom:function(){this.nextPage()},getMatchInfo:function(){var e=this;return(0,s.default)(r.default.mark((function t(){var a,n,i,o;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,f({url:"/gatepath/wechat.club.chinaopenmatch.detail",loading:!0});case 2:a=t.sent,n=a.data,i=n.status,o=n.data,1===i&&e.setData({intro:o});case 7:case"end":return t.stop()}}),t)})))()},getMemberInfo:function(){var e=this;return(0,s.default)(r.default.mark((function t(){var a,n,i,o;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,f({url:"/gatepath/wechat.club.chinaopenmatch.memberInfo",loading:!0});case 2:a=t.sent,n=a.data,i=n.status,o=n.data,1===i&&o&&o.id&&e.setData({memberInfo:o});case 7:case"end":return t.stop()}}),t)})))()},getMemberIntegrals:function(){var e=this;return(0,s.default)(r.default.mark((function t(){var a,n,i,o;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,f({url:"/gatepath/wechat.club.chinaopenmatch.getMemberIntegrals",loading:!0,data:{limit:1,page:1}});case 2:a=t.sent,n=a.data,i=n.status,o=n.data,1===i&&o&&o.info&&e.setData({memberIntegrals:o.info.map((function(e){return l(l({},e),{},{updateTime:p(e.updateTime).format("YYYY-MM-DD")})}))});case 7:case"end":return t.stop()}}),t)})))()},setDefaultFilter:function(){var e,t,a,n,r=this.data.memberInfo,i=null===(e=this.data.memberIntegrals)||void 0===e?void 0:e[0],o=this.data.filter.sex.options,s=this.data.filter.group.options,u=(null==i?void 0:i.sex)||(null==r?void 0:r.gender)||0,l=null===(t=o.find((function(e){return e.id==u})))||void 0===t?void 0:t.name;i?(a=i.matchDetailLevel,n=s.find((function(e){return e.id==a})).name):null!=r&&r.levelClass?(n=r.levelClass,a=s.find((function(e){return e.name===n})).id):(a=s[0].id,n=s[0].name),this.setData({"filter.sex.value":u,"filter.sex.valueName":l,"filter.group.value":a,"filter.group.valueName":n})},getRankList:function(){var e=arguments,t=this;return(0,s.default)(r.default.mark((function a(){var n,o,s,u,c,m,h,g,v;return r.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return n=e.length>0&&void 0!==e[0]?e[0]:1,o=Date.now(),t.setData({"rankInfo.loading":!0,"rankInfo.timestamp":o}),a.next=5,f({url:d,loading:!1,data:{page:n,limit:10,sex:t.data.filter.sex.value,level:t.data.filter.group.value}});case 5:if(s=a.sent,u=s.data,c=u.status,m=u.data,h=u.msg,o===t.data.rankInfo.timestamp){a.next=12;break}return a.abrupt("return");case 12:1===c?(g=t.data.rankInfo.list||[],v=m.map((function(e){return l(l({},e),{},{updateTime:p(e.updateTime).format("YYYY-MM-DD")})})),g.push.apply(g,(0,i.default)(v)),t.setData({"rankInfo.list":g,"rankInfo.more":v.length>0,"rankInfo.page":n})):wx.showToast({title:h||"网络忙，请重试",icon:"none",duration:2e3}),t.setData({"rankInfo.loading":!1});case 14:case"end":return a.stop()}}),a)})))()},nextPage:function(){!this.data.rankInfo.loading&&this.data.rankInfo.more&&this.getRankList(this.data.rankInfo.page+1)},getGroup:function(){var e=this;return(0,s.default)(r.default.mark((function t(){var a,n,i,o;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,f({url:"/gatepath/wechat.club.chinaopenmatch.levellist"});case 2:if(a=t.sent,n=a.data,i=n.status,o=n.data,1===i){t.next=8;break}return t.abrupt("return");case 8:e.setData({"filter.group.options":o});case 9:case"end":return t.stop()}}),t)})))()},handleOpenPicker:function(e){var t=this,a=e.currentTarget.dataset.type,n=this.data.filter[a],r=n.title,i=n.options,o=n.value,s=i.findIndex((function(e){return e.id==o}));this.setData({picker:l(l({},this.data.picker),{},{show:!0,title:r,type:a,data:i})},(function(){wx.nextTick((function(){t.selectComponent("#at-picker").setIndexes([s])}))}))},onPickerClose:function(){this.setData({"picker.show":!1})},onPickerConfirm:function(e){var t,a=e.detail.value,n=this.data.picker.type;this.setData((t={},(0,o.default)(t,"filter.".concat(n,".value"),a.id),(0,o.default)(t,"filter.".concat(n,".valueName"),a.alias||a.name),(0,o.default)(t,"picker.show",!1),t)),this.setData({"rankInfo.page":1,"rankInfo.list":[]}),this.getRankList()},viewPlayer:function(e){var t=e.currentTarget.dataset;wx.navigateTo({url:"/pages/game/player-rank/index?memberId=".concat(t.memberid,"&level=").concat(t.level,"&sex=").concat(t.sex,"&matchTitle=").concat(this.data.intro.title)})}})},47720:(e,t,a)=>{a.r(t)}},e=>{e.O(0,[1216,9351],(()=>(32653,e(e.s=32653)))),e.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/game/ranking/index.js");
 		__wxRoute = 'pages/game/player-rank/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/game/player-rank/index.js';	define("pages/game/player-rank/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[1055],{50955:(e,a,t)=>{var r=t(19193),n=r(t(98896)),l=r(t(40516));t(81130);var o=getApp(),s=t(34282).post,d=t(41038),m=o.globalData.icons,i={冠:m.medal1st,亚:m.medal2nd,季:m.medal3rd},u={冠:"冠军",亚:"亚军",季:"季军"};Page({data:{text:"rank-work",memberId:"",level:"",sex:"",matchTitle:"",medals:i,memberIntegrals:{info:{},roundIntergrals:[]}},onLoad:function(e){var a=e.matchTitle,t=e.memberId,r=e.level,n=e.sex;this.setData({memberId:t,level:r,sex:n,matchTitle:decodeURI(a)}),this.getIntegrals()},getIntegrals:function(){var e=this;return(0,l.default)(n.default.mark((function a(){var t,r,l,o,m,c;return n.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.next=2,s({url:"/gatepath/wechat.club.chinaopenmatch.getMemberIntegrals",loading:!0,data:{memberId:e.data.memberId,level:e.data.level,sex:e.data.sex,limit:99,page:1}});case 2:t=a.sent,r=t.data,l=r.status,o=r.data,m=r.msg,1===l&&o?((c=o.info[0]).updateTime=d(o.info.updateTime).format("YYYY-MM-DD"),o.roundIntergrals.forEach((function(e){e.matchTime=d(e.matchTime).format("YYYY-MM-DD"),e.roundIcon=i[e.roundTitle],e.roundName=u[e.roundTitle]||e.roundTitle})),e.setData({info:c,roundIntergrals:o.roundIntergrals})):wx.showToast({title:m||"网络忙，请重试",icon:"none",duration:2e3});case 8:case"end":return a.stop()}}),a)})))()}})},81130:(e,a,t)=>{t.r(a)}},e=>{e.O(0,[1216,9351],(()=>(50955,e(e.s=50955)))),e.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/game/player-rank/index.js");
 		__wxRoute = 'pages/game/my-result/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/game/my-result/index.js';	define("pages/game/my-result/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[7540],{7635:(t,a,e)=>{var n=e(19193),s=n(e(98896)),r=n(e(40516));e(91804);var c,i,u,d=e(34282).post,l=getApp().globalData.icons,o={冠:l.medal1st,亚:l.medal2nd,季:l.medal3rd},h={冠:"冠军",亚:"亚军",季:"季军"};Page({data:{matchId:"",matchDetailGuid:"",userInfo:null,roundInfo:null,integralsInfo:null},onLoad:function(t){var a=t.matchId,e=t.matchDetailGuid;this.setData({matchId:a,matchDetailGuid:e}),this.getData()},getData:(u=(0,r.default)(s.default.mark((function t(){return s.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:this.getIntegrals(),this.getDetail();case 2:case"end":return t.stop()}}),t,this)}))),function(){return u.apply(this,arguments)}),getIntegrals:(i=(0,r.default)(s.default.mark((function t(){var a,e,n,r;return s.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,d({url:"/gatepath/wechat.club.chinaopenmatch.getMemberIntegrals",loading:!0,data:{page:1,limit:1,matchDetailGuid:this.data.matchDetailGuid}});case 2:a=t.sent,e=a.data,n=e.status,r=e.data,1===n&&r&&r.info&&this.setData({integralsInfo:r.info[0]});case 7:case"end":return t.stop()}}),t,this)}))),function(){return i.apply(this,arguments)}),getDetail:(c=(0,r.default)(s.default.mark((function t(){var a,e,n,r,c;return s.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,d({url:"/gatepath/wechat.club.chinaopenmatch.getMatchRoundList",loading:!0,data:{matchId:this.data.matchId}});case 2:a=t.sent,e=a.data,n=e.status,r=e.data,1===n&&r&&r[0]&&(c=r[0],isNaN(c.bestRecord)?(c.recordIcon=o[c.bestRecord],c.bestRecord=h[c.bestRecord]||c.bestRecord):c.bestRecord=c.bestRecord+"强",this.setData({roundInfo:c}));case 7:case"end":return t.stop()}}),t,this)}))),function(){return c.apply(this,arguments)})})},91804:(t,a,e)=>{e.r(a)}},t=>{t.O(0,[1216,9351],(()=>(7635,t(t.s=7635)))),t.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/game/my-result/index.js");
 		__wxRoute = 'pages/game/player-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/game/player-list/index.js';	define("pages/game/player-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[9858],{81239:(t,a,e)=>{var s=e(19193),n=s(e(98896)),o=s(e(40516));e(3822);var c=getApp().globalData.topH,r=e(34282).post;Page({data:{topH:c,tabActive:0,showPage:null},getMatchApplyMembersList:function(){var t=this;return(0,o.default)(n.default.mark((function a(){var e,s,o,c,i,p;return n.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return e=t.data.options.matchGuid,a.next=3,r({url:"/gatepath/wechat.club.chinaopenmatch.matchApplyMembersList",data:{matchId:e},success:function(){return t.setData({showPage:!0})},fail:function(){return t.setData({showPage:!1})}});case 3:s=a.sent,o=s.data,c=o.data,i=o.status,p=o.msg,1==i?(t.setData({applyMembersList:c}),t.selectComponent("#tabs-warp")):wx.showToast({title:p||"参赛选手名单获取失败",icon:"none"});case 9:case"end":return a.stop()}}),a)})))()},onTabsChange:function(t){var a=t.detail.name;this.setData({tabActive:a})},onLoad:function(t){this.setData({options:t}),this.getMatchApplyMembersList()}})},3822:(t,a,e)=>{e.r(a)}},t=>{t.O(0,[1216,9351],(()=>(81239,t(t.s=81239)))),t.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/game/player-list/index.js");
 	