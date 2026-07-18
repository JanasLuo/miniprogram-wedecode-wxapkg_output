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
Z([[7],[3,'$taroCompReady']])
Z([3,'$AF0'])
Z([3,'item-search-shop'])
Z([[2,'&&'],[[7],[3,'distanceWithUnit']],[[7],[3,'hasLocation']]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_1);return __WXML_GLOBAL__.ops_cached.$gwx5_1
}
function gz$gwx5_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_2)return __WXML_GLOBAL__.ops_cached.$gwx5_2
__WXML_GLOBAL__.ops_cached.$gwx5_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'+'],[1,'c-item-shop-box '],[[2,'&&'],[[2,'==='],[[7],[3,'index']],[[7],[3,'selectIndex']]],[1,'c-item-shop-selected']]])
Z([[2,'==='],[[7],[3,'index']],[[7],[3,'selectIndex']]])
Z([[2,'+'],[1,'c-item-shop '],[[2,'?:'],[[2,'&&'],[[7],[3,'is_tea_house']],[[2,'!'],[[7],[3,'isGroupMeal']]]],[1,'c-item-shop-chafang'],[1,'']]])
Z([3,'handleConfirmClick'])
Z([3,'item-shop-body'])
Z([3,'item-shop-name'])
Z([[7],[3,'isNewShop']])
Z([[7],[3,'isStar']])
Z([[7],[3,'starName']])
Z([[2,'&&'],[[7],[3,'isGroupMeal']],[[2,'==='],[[7],[3,'shopState']],[[6],[[7],[3,'ShopState']],[3,'StopGroupAppointment']]]])
Z([[2,'&&'],[[7],[3,'isGroupMeal']],[[2,'!=='],[[7],[3,'shopState']],[[6],[[7],[3,'ShopState']],[3,'StopGroupAppointment']]]])
Z([[7],[3,'showSpecialTag']])
Z([[7],[3,'$compid__2849']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isGroupMeal']]],[[2,'||'],[[2,'!'],[[7],[3,'showSpecialTag']]],[[7],[3,'specialTag3']]]])
Z([3,'i'])
Z([3,'item'])
Z([[7],[3,'loopArray1081']])
Z([3,'$LS__temp10'])
Z([[6],[[7],[3,'item']],[3,'$compid__2848']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'distanceWithUnit']],[[7],[3,'showDistance']]],[[7],[3,'isTakeaway']]])
Z([[7],[3,'anonymousState__temp13']])
Z([[7],[3,'$compid__2850']])
Z([3,'$AF0'])
Z([3,'item-shop-btn'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'distanceWithUnit']],[[7],[3,'showDistance']]],[[2,'!'],[[7],[3,'isTakeaway']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_2);return __WXML_GLOBAL__.ops_cached.$gwx5_2
}
function gz$gwx5_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_3)return __WXML_GLOBAL__.ops_cached.$gwx5_3
__WXML_GLOBAL__.ops_cached.$gwx5_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_3);return __WXML_GLOBAL__.ops_cached.$gwx5_3
}
function gz$gwx5_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_4)return __WXML_GLOBAL__.ops_cached.$gwx5_4
__WXML_GLOBAL__.ops_cached.$gwx5_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2843']])
Z([3,'search-shop-modal'])
Z([[7],[3,'keyWords']])
Z([[7],[3,'noData']])
Z([[7],[3,'$compid__2844']])
Z([3,'$AF4'])
Z([3,'always'])
Z([1,100])
Z([1,true])
Z([[7],[3,'anonymousState__temp7']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'loopArray1079']])
Z([3,'$LS__temp9'])
Z([[6],[[7],[3,'item']],[3,'$compid__2842']])
Z([[7],[3,'loadingMore']])
Z([[7],[3,'$compid__2845']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_4);return __WXML_GLOBAL__.ops_cached.$gwx5_4
}
function gz$gwx5_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_5)return __WXML_GLOBAL__.ops_cached.$gwx5_5
__WXML_GLOBAL__.ops_cached.$gwx5_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'labels']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'loopArray1077']])
Z([3,'id'])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'isLast']]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_5);return __WXML_GLOBAL__.ops_cached.$gwx5_5
}
function gz$gwx5_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_6)return __WXML_GLOBAL__.ops_cached.$gwx5_6
__WXML_GLOBAL__.ops_cached.$gwx5_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_6);return __WXML_GLOBAL__.ops_cached.$gwx5_6
}
function gz$gwx5_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_7)return __WXML_GLOBAL__.ops_cached.$gwx5_7
__WXML_GLOBAL__.ops_cached.$gwx5_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_7);return __WXML_GLOBAL__.ops_cached.$gwx5_7
}
function gz$gwx5_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_8)return __WXML_GLOBAL__.ops_cached.$gwx5_8
__WXML_GLOBAL__.ops_cached.$gwx5_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'data']])
Z([3,'index'])
Z([3,'value'])
Z([[7],[3,'loopArray1076']])
Z([3,'$LS__temp3'])
Z([[6],[[7],[3,'value']],[3,'$compid__2839']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_8);return __WXML_GLOBAL__.ops_cached.$gwx5_8
}
function gz$gwx5_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_9)return __WXML_GLOBAL__.ops_cached.$gwx5_9
__WXML_GLOBAL__.ops_cached.$gwx5_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'$AF0'])
Z([3,'item-area'])
Z([[2,'&&'],[[7],[3,'data']],[[6],[[7],[3,'data']],[3,'checked']]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_9);return __WXML_GLOBAL__.ops_cached.$gwx5_9
}
function gz$gwx5_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_10)return __WXML_GLOBAL__.ops_cached.$gwx5_10
__WXML_GLOBAL__.ops_cached.$gwx5_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'p-choose-area'])
Z([[7],[3,'anonymousState__temp']])
Z([[7],[3,'$compid__1911']])
Z([[7],[3,'$compid__1912']])
Z([[7],[3,'$compid__1913']])
Z([[7],[3,'$compid__1914']])
Z([[7],[3,'$compid__1915']])
Z([[7],[3,'$compid__1916']])
Z([[7],[3,'$compid__1917']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_10);return __WXML_GLOBAL__.ops_cached.$gwx5_10
}
function gz$gwx5_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_11)return __WXML_GLOBAL__.ops_cached.$gwx5_11
__WXML_GLOBAL__.ops_cached.$gwx5_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'showSearch']])
Z([[10],[[7],[3,'anonymousState__temp']]])
Z([3,'renderClosureSearchInput'])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx5_11);return __WXML_GLOBAL__.ops_cached.$gwx5_11
}
function gz$gwx5_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_12)return __WXML_GLOBAL__.ops_cached.$gwx5_12
__WXML_GLOBAL__.ops_cached.$gwx5_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'tab_domestic_scrollview-wrap'])
Z([3,'city-list'])
Z([[7],[3,'showHistoryList']])
Z(z[3])
Z([3,'$AF4'])
Z([3,'$AF3'])
Z([3,'$AF5'])
Z([3,'city-anchor'])
Z([3,'city-anchor-box'])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'historyList']],[3,'length']]]])
Z([3,'$AF6'])
Z([3,'city-anchor-history anchor'])
Z([3,'history'])
Z([[7],[3,'$compid__2790']])
Z([3,'__index7'])
Z([3,'item'])
Z([[7],[3,'loopArray1056']])
Z([3,'$original'])
Z([3,'$AF7'])
Z([3,'city-anchor-initial anchor'])
Z([[6],[[7],[3,'item']],[3,'_$indexKey3']])
Z([3,'this'])
Z([[6],[[7],[3,'item']],[3,'$original']])
Z([[6],[[7],[3,'item']],[3,'$compid__2789']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_12);return __WXML_GLOBAL__.ops_cached.$gwx5_12
}
function gz$gwx5_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_13)return __WXML_GLOBAL__.ops_cached.$gwx5_13
__WXML_GLOBAL__.ops_cached.$gwx5_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_13);return __WXML_GLOBAL__.ops_cached.$gwx5_13
}
function gz$gwx5_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_14)return __WXML_GLOBAL__.ops_cached.$gwx5_14
__WXML_GLOBAL__.ops_cached.$gwx5_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'p-choose_area_v2'])
Z([[7],[3,'$compid__1788']])
Z([[10],[[7],[3,'anonymousState__temp']]])
Z([3,'renderClosureTab'])
Z([[2,'||'],[[6],[[7],[3,'currentCity']],[3,'city_code']],[[2,'!'],[[7],[3,'isLocation']]]])
Z([[7],[3,'$compid__1789']])
Z([[7],[3,'$compid__1790']])
Z([[7],[3,'$compid__1791']])
Z([[7],[3,'$compid__1792']])
Z(z[4])
})(__WXML_GLOBAL__.ops_cached.$gwx5_14);return __WXML_GLOBAL__.ops_cached.$gwx5_14
}
function gz$gwx5_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_15)return __WXML_GLOBAL__.ops_cached.$gwx5_15
__WXML_GLOBAL__.ops_cached.$gwx5_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__1901']])
Z([[2,'||'],[[2,'||'],[[7],[3,'showClosetHasProductShops']],[[7],[3,'activityNo']]],[[7],[3,'couponNo']]])
Z([[7],[3,'$compid__1902']])
Z([3,'p-shop'])
Z([[7],[3,'$compid__1903']])
Z([[7],[3,'$compid__1904']])
Z([[7],[3,'$compid__1905']])
Z([[7],[3,'$compid__1906']])
Z([[7],[3,'$compid__1907']])
Z([[7],[3,'searchModalVisible']])
Z([[7],[3,'$compid__1908']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_15);return __WXML_GLOBAL__.ops_cached.$gwx5_15
}
function gz$gwx5_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_16)return __WXML_GLOBAL__.ops_cached.$gwx5_16
__WXML_GLOBAL__.ops_cached.$gwx5_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'p-select-shop'])
Z([[7],[3,'showSearchOpt']])
Z([3,'$AF3'])
Z([3,'p-select-shop-view'])
Z([1,100])
Z([[7],[3,'anonymousState__temp6']])
Z([[6],[[7],[3,'state']],[3,'scrollTop']])
Z([1,true])
Z([[7],[3,'anonymousState__temp5']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'showSearchOpt']]],[[6],[[7],[3,'searchClosetNoStockShop']],[3,'src']]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'showSearchOpt']]],[[2,'!'],[[6],[[6],[[7],[3,'state']],[3,'shopList']],[3,'length']]]],[[2,'!'],[[7],[3,'couponNo']]]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'showSearchOpt']]],[[6],[[6],[[7],[3,'state']],[3,'shopList']],[3,'length']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'showSearchOpt']]],[[2,'!'],[[6],[[7],[3,'state']],[3,'loading']]]],[[2,'==='],[[6],[[6],[[7],[3,'state']],[3,'shopList']],[3,'length']],[1,0]]],[[2,'!'],[[7],[3,'couponNo']]]])
Z([[2,'>'],[[6],[[6],[[7],[3,'state']],[3,'shopList']],[3,'length']],[1,0]])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'state']],[3,'isAuth']]],[[7],[3,'couponId']]])
Z([3,'index'])
Z([3,'shop'])
Z([[7],[3,'loopArray1084']])
Z([3,'$LS__temp10'])
Z([[6],[[7],[3,'shop']],[3,'$compid__2854']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'state']],[3,'loading']]],[[7],[3,'couponNo']]])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'state']],[3,'loading']]],[[7],[3,'activityNo']]])
Z([[2,'!'],[[2,'&&'],[[2,'!'],[[7],[3,'showSearchOpt']]],[[2,'!'],[[6],[[7],[3,'state']],[3,'loading']]]]])
Z([[7],[3,'$compid__2855']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'state']],[3,'shopList']],[[2,'>'],[[6],[[6],[[7],[3,'state']],[3,'shopList']],[3,'length']],[1,0]]],[[6],[[7],[3,'state']],[3,'isAuth']]],[[2,'!'],[[6],[[7],[3,'state']],[3,'loadingMore']]]])
Z([[6],[[7],[3,'state']],[3,'loadingMore']])
Z([[7],[3,'$compid__2856']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_16);return __WXML_GLOBAL__.ops_cached.$gwx5_16
}
function gz$gwx5_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_17)return __WXML_GLOBAL__.ops_cached.$gwx5_17
__WXML_GLOBAL__.ops_cached.$gwx5_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'>'],[[6],[[7],[3,'shopList']],[3,'length']],[1,0]])
Z([3,'p-tab-star-shop-view'])
Z([[7],[3,'anonymousState__temp3']])
Z([1,true])
Z([[7],[3,'anonymousState__temp2']])
Z(z[1])
Z([3,'index'])
Z([3,'shop'])
Z([[7],[3,'loopArray1080']])
Z([3,'$LS__temp5'])
Z([[6],[[7],[3,'shop']],[3,'$compid__2846']])
Z([[7],[3,'$compid__2847']])
Z([[7],[3,'showNoMore']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_17);return __WXML_GLOBAL__.ops_cached.$gwx5_17
}
function gz$gwx5_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_18)return __WXML_GLOBAL__.ops_cached.$gwx5_18
__WXML_GLOBAL__.ops_cached.$gwx5_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'p-select-takeaway-shop'])
Z([3,'$AF0'])
Z([3,'takeaway-shop-header'])
Z([[6],[[6],[[7],[3,'$router']],[3,'params']],[3,'partyRoom']])
Z([3,'takeaway-shop-list-view'])
Z([1,true])
Z([[7],[3,'anonymousState__temp']])
Z([[2,'==='],[[7],[3,'shopList']],[1,undefined]])
Z([[7],[3,'$compid__1919']])
Z([[7],[3,'anonymousState__temp7']])
Z([[2,'>'],[[6],[[7],[3,'shopList']],[3,'length']],[1,0]])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'loopArray660']])
Z([3,'$LS__temp3'])
Z([[6],[[7],[3,'item']],[3,'$compid__1918']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_18);return __WXML_GLOBAL__.ops_cached.$gwx5_18
}
function gz$gwx5_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_19)return __WXML_GLOBAL__.ops_cached.$gwx5_19
__WXML_GLOBAL__.ops_cached.$gwx5_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'p-search-city'])
Z([[10],[[7],[3,'anonymousState__temp']]])
Z([3,'renderClosureSearchInput'])
Z([3,'search-city-list'])
Z([1,true])
Z([[7],[3,'anonymousState__temp2']])
Z([3,'__index0'])
Z([3,'item'])
Z([[7],[3,'loopArray639']])
Z([3,'city_code'])
Z([3,'$AF0'])
Z([3,'search-city-list-item'])
Z([[6],[[7],[3,'item']],[3,'_$indexKey']])
Z([3,'this'])
Z([[6],[[7],[3,'item']],[3,'$compid__1793']])
Z([3,'__index1'])
Z(z[8])
Z([[7],[3,'loopArray640']])
Z(z[10])
Z([3,'$AF1'])
Z(z[12])
Z([[6],[[7],[3,'item']],[3,'_$indexKey2']])
Z(z[14])
Z([[6],[[7],[3,'item']],[3,'$compid__1794']])
Z([[7],[3,'noData']])
Z(z[3])
Z([3,'search-box'])
Z([[7],[3,'$compid__1795']])
Z([[7],[3,'iptVal']])
Z([[7],[3,'$compid__1796']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_19);return __WXML_GLOBAL__.ops_cached.$gwx5_19
}
function gz$gwx5_20(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_20)return __WXML_GLOBAL__.ops_cached.$gwx5_20
__WXML_GLOBAL__.ops_cached.$gwx5_20=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'loading']])
Z([3,'p-s'])
Z([[7],[3,'$compid__1909']])
Z([[7],[3,'shopThumbImg']])
Z([[7],[3,'shopAddress']])
Z([[7],[3,'shopPhone']])
Z([[6],[[7],[3,'shopBusiness']],[3,'length']])
Z([[6],[[7],[3,'shopTaekeawayBusiness']],[3,'length']])
Z([[6],[[7],[3,'location']],[3,'latitude']])
Z([3,'$AF1'])
Z([[2,'+'],[1,'p-s-map-box '],[1,'weapp']])
Z([[7],[3,'$compid__1910']])
Z([[7],[3,'isShowBtn']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_20);return __WXML_GLOBAL__.ops_cached.$gwx5_20
}
function gz$gwx5_21(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_21)return __WXML_GLOBAL__.ops_cached.$gwx5_21
__WXML_GLOBAL__.ops_cached.$gwx5_21=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'anonymousState__temp3']])
Z([3,'index'])
Z([3,'shop'])
Z([[7],[3,'loopArray641']])
Z([3,'id'])
Z([[6],[[7],[3,'shop']],[3,'$compid__1813']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_21);return __WXML_GLOBAL__.ops_cached.$gwx5_21
}
function gz$gwx5_22(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_22)return __WXML_GLOBAL__.ops_cached.$gwx5_22
__WXML_GLOBAL__.ops_cached.$gwx5_22=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_22);return __WXML_GLOBAL__.ops_cached.$gwx5_22
}
function gz$gwx5_23(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_23)return __WXML_GLOBAL__.ops_cached.$gwx5_23
__WXML_GLOBAL__.ops_cached.$gwx5_23=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__1797']])
Z([[7],[3,'$compid__1798']])
Z([[7],[3,'$compid__1799']])
Z([[7],[3,'searchModalVisible']])
Z([[7],[3,'$compid__1800']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_23);return __WXML_GLOBAL__.ops_cached.$gwx5_23
}
function gz$gwx5_24(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_24)return __WXML_GLOBAL__.ops_cached.$gwx5_24
__WXML_GLOBAL__.ops_cached.$gwx5_24=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'+'],[1,'c-item-shop '],[[2,'?:'],[[7],[3,'is_tea_house']],[1,'c-item-shop-chafang'],[1,'']]])
Z([3,'handleConfirmClick'])
Z([3,'item-shop-body'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'distanceWithUnit']],[[7],[3,'showDistance']]],[[7],[3,'isTakeaway']]])
Z([3,'$AF0'])
Z([3,'item-shop-btn'])
Z([[2,'&&'],[[7],[3,'distanceWithUnit']],[[7],[3,'showDistance']]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_24);return __WXML_GLOBAL__.ops_cached.$gwx5_24
}
function gz$gwx5_25(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_25)return __WXML_GLOBAL__.ops_cached.$gwx5_25
__WXML_GLOBAL__.ops_cached.$gwx5_25=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'p-select-shop'])
Z([[7],[3,'showSearchOpt']])
Z([3,'$AF3'])
Z([1,100])
Z([[7],[3,'anonymousState__temp6']])
Z([1,true])
Z([[7],[3,'anonymousState__temp5']])
Z([[2,'!'],[[7],[3,'showSearchOpt']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'showSearchOpt']]],[[2,'!'],[[6],[[6],[[7],[3,'state']],[3,'shopList']],[3,'length']]]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'showSearchOpt']]],[[6],[[6],[[7],[3,'state']],[3,'shopList']],[3,'length']]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'showSearchOpt']]],[[2,'!'],[[6],[[7],[3,'state']],[3,'loading']]]],[[2,'==='],[[6],[[6],[[7],[3,'state']],[3,'shopList']],[3,'length']],[1,0]]])
Z([[2,'>'],[[6],[[6],[[7],[3,'state']],[3,'shopList']],[3,'length']],[1,0]])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'state']],[3,'isAuth']]],[[7],[3,'couponId']]])
Z([3,'index'])
Z([3,'shop'])
Z([[7],[3,'loopArray1075']])
Z([3,'$LS__temp11'])
Z([[6],[[7],[3,'shop']],[3,'$compid__2836']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'state']],[3,'loading']]],[[7],[3,'activityNo']]])
Z([[2,'!'],[[6],[[7],[3,'state']],[3,'loading']]])
Z([[7],[3,'$compid__2837']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'state']],[3,'shopList']],[[2,'>'],[[6],[[6],[[7],[3,'state']],[3,'shopList']],[3,'length']],[1,0]]],[[6],[[7],[3,'state']],[3,'isAuth']]],[[2,'!'],[[6],[[7],[3,'state']],[3,'loadingMore']]]])
Z([[6],[[7],[3,'state']],[3,'loadingMore']])
Z([[7],[3,'$compid__2838']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_25);return __WXML_GLOBAL__.ops_cached.$gwx5_25
}
__WXML_GLOBAL__.ops_set.$gwx5=z;
__WXML_GLOBAL__.ops_init.$gwx5=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/index/store/_shop/item_search_shop.wxml','./pages/index/store/_shop/item_shop.wxml','./pages/index/store/_shop/no_more.wxml','./pages/index/store/_shop/search_shop_modal.wxml','./pages/index/store/_shop/shop_label.wxml','./pages/index/store/_shop/shop_skeleton.wxml','./pages/index/store/_shop/status_tag.wxml','./pages/index/store/choose_area/_choose_area/area_list.wxml','./pages/index/store/choose_area/_choose_area/item_area.wxml','./pages/index/store/choose_area/index.wxml','./pages/index/store/choose_area_v2/_choose_area/navbar.wxml','./pages/index/store/choose_area_v2/_choose_area/tab_domestic.wxml','./pages/index/store/choose_area_v2/_choose_area/tab_overseas.wxml','./pages/index/store/choose_area_v2/index.wxml','./pages/index/store/choose_shop/index.wxml','./pages/index/store/choose_shop/tab_select_shop.wxml','./pages/index/store/choose_shop/tab_star_shop.wxml','./pages/index/store/choose_takeaway_shop/index.wxml','./pages/index/store/search_city/index.wxml','./pages/index/store/shop_detail/index.wxml','./pages/index/store/shop_list/shop_list.wxml','./pages/index/store/shop_map/index.wxml','./pages/index/store/young_shop_list/index.wxml','./pages/index/store/young_shop_list/item_shop.wxml','./pages/index/store/young_shop_list/tab_select_shop.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx5_2()
var cF=_v()
_(r,cF)
if(_oz(z,0,e,s,gg)){cF.wxVkey=1
var hG=_n('view')
_rz(z,hG,'class',1,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,2,e,s,gg)){oH.wxVkey=1
}
var cI=_n('view')
_rz(z,cI,'class',3,e,s,gg)
var oJ=_mz(z,'view',['catchtap',4,'class',1],[],e,s,gg)
var xQ=_n('view')
_rz(z,xQ,'class',6,e,s,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,7,e,s,gg)){oR.wxVkey=1
}
var fS=_v()
_(xQ,fS)
if(_oz(z,8,e,s,gg)){fS.wxVkey=1
}
else{fS.wxVkey=2
var cT=_v()
_(fS,cT)
if(_oz(z,9,e,s,gg)){cT.wxVkey=1
}
cT.wxXCkey=1
}
fS.wxXCkey=1
oR.wxXCkey=1
_(oJ,xQ)
var lK=_v()
_(oJ,lK)
if(_oz(z,10,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(oJ,aL)
if(_oz(z,11,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(oJ,tM)
if(_oz(z,12,e,s,gg)){tM.wxVkey=1
var hU=_n('heytea-image')
_rz(z,hU,'compid',13,e,s,gg)
_(tM,hU)
}
var eN=_v()
_(oJ,eN)
if(_oz(z,14,e,s,gg)){eN.wxVkey=1
var oV=_v()
_(eN,oV)
var cW=function(lY,oX,aZ,gg){
var e2=_n('status-tag')
_rz(z,e2,'compid',19,lY,oX,gg)
_(aZ,e2)
return aZ
}
oV.wxXCkey=4
_2z(z,17,cW,e,s,gg,oV,'item','i','$LS__temp10')
}
var bO=_v()
_(oJ,bO)
if(_oz(z,20,e,s,gg)){bO.wxVkey=1
}
var oP=_v()
_(oJ,oP)
if(_oz(z,21,e,s,gg)){oP.wxVkey=1
var b3=_n('shop-label')
_rz(z,b3,'compid',22,e,s,gg)
_(oP,b3)
}
lK.wxXCkey=1
aL.wxXCkey=1
tM.wxXCkey=1
tM.wxXCkey=3
eN.wxXCkey=1
eN.wxXCkey=3
bO.wxXCkey=1
oP.wxXCkey=1
oP.wxXCkey=3
_(cI,oJ)
var o4=_mz(z,'view',['catchtap',23,'class',1],[],e,s,gg)
var x5=_v()
_(o4,x5)
if(_oz(z,25,e,s,gg)){x5.wxVkey=1
}
x5.wxXCkey=1
_(cI,o4)
_(hG,cI)
oH.wxXCkey=1
_(cF,hG)
}
cF.wxXCkey=1
cF.wxXCkey=3
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx5_3()
var f7=_v()
_(r,f7)
if(_oz(z,0,e,s,gg)){f7.wxVkey=1
var c8=_n('slot')
_(f7,c8)
}
f7.wxXCkey=1
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx5_4()
var o0=_v()
_(r,o0)
if(_oz(z,0,e,s,gg)){o0.wxVkey=1
var cAB=_n('ht-modal')
_rz(z,cAB,'compid',1,e,s,gg)
var oBB=_n('view')
_rz(z,oBB,'class',2,e,s,gg)
var lCB=_v()
_(oBB,lCB)
if(_oz(z,3,e,s,gg)){lCB.wxVkey=1
}
var aDB=_v()
_(oBB,aDB)
if(_oz(z,4,e,s,gg)){aDB.wxVkey=1
var tEB=_n('bottom-line')
_rz(z,tEB,'compid',5,e,s,gg)
_(aDB,tEB)
}
else{aDB.wxVkey=2
var eFB=_mz(z,'scroll-view',['bindscrolltolower',6,'keyboardShouldPersistTaps',1,'lowerThreshold',2,'scrollY',3,'style',4],[],e,s,gg)
var oHB=_v()
_(eFB,oHB)
var xIB=function(fKB,oJB,cLB,gg){
var oNB=_n('item-search-shop')
_rz(z,oNB,'compid',15,fKB,oJB,gg)
_(cLB,oNB)
return cLB
}
oHB.wxXCkey=4
_2z(z,13,xIB,e,s,gg,oHB,'item','index','$LS__temp9')
var bGB=_v()
_(eFB,bGB)
if(_oz(z,16,e,s,gg)){bGB.wxVkey=1
var cOB=_n('rotate-view')
_rz(z,cOB,'compid',17,e,s,gg)
_(bGB,cOB)
}
bGB.wxXCkey=1
bGB.wxXCkey=3
_(aDB,eFB)
}
aDB.wxXCkey=1
aDB.wxXCkey=3
aDB.wxXCkey=3
lCB.wxXCkey=1
_(cAB,oBB)
_(o0,cAB)
}
o0.wxXCkey=1
o0.wxXCkey=3
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx5_5()
var lQB=_v()
_(r,lQB)
if(_oz(z,0,e,s,gg)){lQB.wxVkey=1
var aRB=_v()
_(lQB,aRB)
if(_oz(z,1,e,s,gg)){aRB.wxVkey=1
var tSB=_v()
_(aRB,tSB)
var eTB=function(oVB,bUB,xWB,gg){
var fYB=_v()
_(xWB,fYB)
if(_oz(z,6,oVB,bUB,gg)){fYB.wxVkey=1
}
fYB.wxXCkey=1
return xWB
}
tSB.wxXCkey=2
_2z(z,4,eTB,e,s,gg,tSB,'item','index','id')
}
aRB.wxXCkey=1
}
lQB.wxXCkey=1
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx5_6()
var h1B=_v()
_(r,h1B)
if(_oz(z,0,e,s,gg)){h1B.wxVkey=1
}
h1B.wxXCkey=1
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx5_7()
var c3B=_v()
_(r,c3B)
if(_oz(z,0,e,s,gg)){c3B.wxVkey=1
}
c3B.wxXCkey=1
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx5_8()
var l5B=_v()
_(r,l5B)
if(_oz(z,0,e,s,gg)){l5B.wxVkey=1
var a6B=_v()
_(l5B,a6B)
if(_oz(z,1,e,s,gg)){a6B.wxVkey=1
var t7B=_v()
_(a6B,t7B)
var e8B=function(o0B,b9B,xAC,gg){
var fCC=_n('item-area')
_rz(z,fCC,'compid',6,o0B,b9B,gg)
_(xAC,fCC)
return xAC
}
t7B.wxXCkey=4
_2z(z,4,e8B,e,s,gg,t7B,'value','index','$LS__temp3')
}
a6B.wxXCkey=1
a6B.wxXCkey=3
}
l5B.wxXCkey=1
l5B.wxXCkey=3
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx5_9()
var hEC=_v()
_(r,hEC)
if(_oz(z,0,e,s,gg)){hEC.wxVkey=1
var oFC=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var cGC=_v()
_(oFC,cGC)
if(_oz(z,3,e,s,gg)){cGC.wxVkey=1
}
cGC.wxXCkey=1
_(hEC,oFC)
}
hEC.wxXCkey=1
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx5_10()
var lIC=_v()
_(r,lIC)
if(_oz(z,0,e,s,gg)){lIC.wxVkey=1
var aJC=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var tKC=_n('ht-tab')
_rz(z,tKC,'compid',3,e,s,gg)
_(aJC,tKC)
var eLC=_n('ht-tab-pane-group')
var bMC=_n('ht-tab-pane')
_rz(z,bMC,'compid',4,e,s,gg)
var oNC=_n('area-list')
_rz(z,oNC,'compid',5,e,s,gg)
_(bMC,oNC)
_(eLC,bMC)
var xOC=_n('ht-tab-pane')
_rz(z,xOC,'compid',6,e,s,gg)
var oPC=_n('area-list')
_rz(z,oPC,'compid',7,e,s,gg)
_(xOC,oPC)
_(eLC,xOC)
var fQC=_n('ht-tab-pane')
_rz(z,fQC,'compid',8,e,s,gg)
var cRC=_n('area-list')
_rz(z,cRC,'compid',9,e,s,gg)
_(fQC,cRC)
_(eLC,fQC)
_(aJC,eLC)
_(lIC,aJC)
}
lIC.wxXCkey=1
lIC.wxXCkey=3
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
d_[x[10]]["renderClosureSearchInput"]=function(e,s,r,gg){
var z=gz$gwx5_11()
var b=x[10]+':renderClosureSearchInput'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/store/choose_area_v2/_choose_area/navbar.wxml"],"",1)
if(p_[b]){_wl(b,x[10]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m10=function(e,s,r,gg){
var z=gz$gwx5_11()
var oTC=_v()
_(r,oTC)
if(_oz(z,0,e,s,gg)){oTC.wxVkey=1
var cUC=_v()
_(oTC,cUC)
if(_oz(z,1,e,s,gg)){cUC.wxVkey=1
var oVC=_v()
_(cUC,oVC)
var lWC=_oz(z,3,e,s,gg)
var aXC=_gd(x[10],lWC,e_,d_)
if(aXC){
var tYC=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
oVC.wxXCkey=3
aXC(tYC,tYC,oVC,gg)
gg.f=cur_globalf
}
else _w(lWC,x[10],1,221)
}
else{cUC.wxVkey=2
}
cUC.wxXCkey=1
}
oTC.wxXCkey=1
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx5_12()
var b1C=_v()
_(r,b1C)
if(_oz(z,0,e,s,gg)){b1C.wxVkey=1
var o2C=_n('view')
_rz(z,o2C,'class',1,e,s,gg)
var x3C=_n('view')
_rz(z,x3C,'class',2,e,s,gg)
var o4C=_v()
_(x3C,o4C)
if(_oz(z,3,e,s,gg)){o4C.wxVkey=1
}
var f5C=_v()
_(x3C,f5C)
if(_oz(z,4,e,s,gg)){f5C.wxVkey=1
}
o4C.wxXCkey=1
f5C.wxXCkey=1
_(o2C,x3C)
var c6C=_mz(z,'view',['bindtouchend',5,'bindtouchstart',1,'catchtouchmove',2,'class',3],[],e,s,gg)
var h7C=_n('view')
_rz(z,h7C,'class',9,e,s,gg)
var o8C=_v()
_(h7C,o8C)
if(_oz(z,10,e,s,gg)){o8C.wxVkey=1
var c9C=_mz(z,'view',['bindtap',11,'class',1,'id',2],[],e,s,gg)
var o0C=_n('heytea-image')
_rz(z,o0C,'compid',14,e,s,gg)
_(c9C,o0C)
_(o8C,c9C)
}
var lAD=_v()
_(h7C,lAD)
var aBD=function(eDD,tCD,bED,gg){
var xGD=_mz(z,'view',['bindtap',19,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3,'id',4],[],eDD,tCD,gg)
var oHD=_n('heytea-image')
_rz(z,oHD,'compid',24,eDD,tCD,gg)
_(xGD,oHD)
_(bED,xGD)
return bED
}
lAD.wxXCkey=4
_2z(z,17,aBD,e,s,gg,lAD,'item','__index7','$original')
o8C.wxXCkey=1
o8C.wxXCkey=3
_(c6C,h7C)
_(o2C,c6C)
_(b1C,o2C)
}
b1C.wxXCkey=1
b1C.wxXCkey=3
return r
}
e_[x[11]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx5_13()
var cJD=_v()
_(r,cJD)
if(_oz(z,0,e,s,gg)){cJD.wxVkey=1
}
cJD.wxXCkey=1
return r
}
e_[x[12]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
d_[x[13]]["renderClosureTab"]=function(e,s,r,gg){
var z=gz$gwx5_14()
var b=x[13]+':renderClosureTab'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/store/choose_area_v2/index.wxml"],"",1)
if(p_[b]){_wl(b,x[13]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m13=function(e,s,r,gg){
var z=gz$gwx5_14()
var oLD=_v()
_(r,oLD)
if(_oz(z,0,e,s,gg)){oLD.wxVkey=1
var cMD=_n('view')
_rz(z,cMD,'class',1,e,s,gg)
var lOD=_n('navbar')
_rz(z,lOD,'compid',2,e,s,gg)
_(cMD,lOD)
var aPD=_v()
_(cMD,aPD)
var tQD=_oz(z,4,e,s,gg)
var eRD=_gd(x[13],tQD,e_,d_)
if(eRD){
var bSD=_1z(z,3,e,s,gg) || {}
var cur_globalf=gg.f
aPD.wxXCkey=3
eRD(bSD,bSD,aPD,gg)
gg.f=cur_globalf
}
else _w(tQD,x[13],1,122)
var oND=_v()
_(cMD,oND)
if(_oz(z,5,e,s,gg)){oND.wxVkey=1
}
var oTD=_n('ht-tab-pane-group')
var xUD=_n('ht-tab-pane')
_rz(z,xUD,'compid',6,e,s,gg)
var oVD=_n('tab-domestic')
_rz(z,oVD,'compid',7,e,s,gg)
_(xUD,oVD)
_(oTD,xUD)
var fWD=_n('ht-tab-pane')
_rz(z,fWD,'compid',8,e,s,gg)
var cXD=_n('tab-overseas')
_rz(z,cXD,'compid',9,e,s,gg)
_(fWD,cXD)
_(oTD,fWD)
_(cMD,oTD)
oND.wxXCkey=1
_(oLD,cMD)
}
oLD.wxXCkey=1
oLD.wxXCkey=3
return r
}
e_[x[13]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx5_15()
var oZD=_v()
_(r,oZD)
if(_oz(z,0,e,s,gg)){oZD.wxVkey=1
var c1D=_n('ht-login-wrapper')
_rz(z,c1D,'compid',1,e,s,gg)
var o2D=_v()
_(c1D,o2D)
if(_oz(z,2,e,s,gg)){o2D.wxVkey=1
var l3D=_n('tab-select-shop')
_rz(z,l3D,'compid',3,e,s,gg)
_(o2D,l3D)
}
else{o2D.wxVkey=2
var a4D=_n('view')
_rz(z,a4D,'class',4,e,s,gg)
var t5D=_n('ht-tab')
_rz(z,t5D,'compid',5,e,s,gg)
_(a4D,t5D)
var e6D=_n('ht-tab-pane-group')
var b7D=_n('ht-tab-pane')
_rz(z,b7D,'compid',6,e,s,gg)
var o8D=_n('tab-select-shop')
_rz(z,o8D,'compid',7,e,s,gg)
_(b7D,o8D)
_(e6D,b7D)
var x9D=_n('ht-tab-pane')
_rz(z,x9D,'compid',8,e,s,gg)
var o0D=_n('tab-star-shop')
_rz(z,o0D,'compid',9,e,s,gg)
_(x9D,o0D)
_(e6D,x9D)
_(a4D,e6D)
_(o2D,a4D)
}
o2D.wxXCkey=1
o2D.wxXCkey=3
o2D.wxXCkey=3
var fAE=_v()
_(c1D,fAE)
if(_oz(z,10,e,s,gg)){fAE.wxVkey=1
var cBE=_n('search-shop-modal')
_rz(z,cBE,'compid',11,e,s,gg)
_(fAE,cBE)
}
else{fAE.wxVkey=2
}
fAE.wxXCkey=1
fAE.wxXCkey=3
_(oZD,c1D)
}
oZD.wxXCkey=1
oZD.wxXCkey=3
return r
}
e_[x[14]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
var m15=function(e,s,r,gg){
var z=gz$gwx5_16()
var oDE=_v()
_(r,oDE)
if(_oz(z,0,e,s,gg)){oDE.wxVkey=1
var cEE=_n('view')
_rz(z,cEE,'class',1,e,s,gg)
var oFE=_v()
_(cEE,oFE)
if(_oz(z,2,e,s,gg)){oFE.wxVkey=1
}
var lGE=_mz(z,'scroll-view',['bindscrolltolower',3,'class',1,'lowerThreshold',2,'scrollIndicatorInsets',3,'scrollTop',4,'scrollY',5,'style',6],[],e,s,gg)
var aHE=_v()
_(lGE,aHE)
if(_oz(z,10,e,s,gg)){aHE.wxVkey=1
}
var tIE=_v()
_(lGE,tIE)
if(_oz(z,11,e,s,gg)){tIE.wxVkey=1
}
var eJE=_v()
_(lGE,eJE)
if(_oz(z,12,e,s,gg)){eJE.wxVkey=1
}
var bKE=_v()
_(lGE,bKE)
if(_oz(z,13,e,s,gg)){bKE.wxVkey=1
}
var oNE=_v()
_(lGE,oNE)
if(_oz(z,14,e,s,gg)){oNE.wxVkey=1
var fOE=_v()
_(oNE,fOE)
if(_oz(z,15,e,s,gg)){fOE.wxVkey=1
}
else{fOE.wxVkey=2
var cPE=_v()
_(fOE,cPE)
var hQE=function(cSE,oRE,oTE,gg){
var aVE=_n('item-shop')
_rz(z,aVE,'compid',20,cSE,oRE,gg)
_(oTE,aVE)
return oTE
}
cPE.wxXCkey=4
_2z(z,18,hQE,e,s,gg,cPE,'shop','index','$LS__temp10')
}
fOE.wxXCkey=1
fOE.wxXCkey=3
}
else{oNE.wxVkey=2
var tWE=_v()
_(oNE,tWE)
if(_oz(z,21,e,s,gg)){tWE.wxVkey=1
}
else{tWE.wxVkey=2
var eXE=_v()
_(tWE,eXE)
if(_oz(z,22,e,s,gg)){eXE.wxVkey=1
}
else{eXE.wxVkey=2
var bYE=_v()
_(eXE,bYE)
if(_oz(z,23,e,s,gg)){bYE.wxVkey=1
var oZE=_n('shop-skeleton')
_rz(z,oZE,'compid',24,e,s,gg)
_(bYE,oZE)
}
bYE.wxXCkey=1
bYE.wxXCkey=3
}
eXE.wxXCkey=1
eXE.wxXCkey=3
}
tWE.wxXCkey=1
tWE.wxXCkey=3
}
oNE.wxXCkey=1
oNE.wxXCkey=3
oNE.wxXCkey=3
var oLE=_v()
_(lGE,oLE)
if(_oz(z,25,e,s,gg)){oLE.wxVkey=1
var x1E=_n('no-more')
_(oLE,x1E)
}
var xME=_v()
_(lGE,xME)
if(_oz(z,26,e,s,gg)){xME.wxVkey=1
var o2E=_n('rotate-view')
_rz(z,o2E,'compid',27,e,s,gg)
_(xME,o2E)
}
aHE.wxXCkey=1
tIE.wxXCkey=1
eJE.wxXCkey=1
bKE.wxXCkey=1
oLE.wxXCkey=1
oLE.wxXCkey=3
xME.wxXCkey=1
xME.wxXCkey=3
_(cEE,lGE)
oFE.wxXCkey=1
_(oDE,cEE)
}
oDE.wxXCkey=1
oDE.wxXCkey=3
return r
}
e_[x[15]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
var m16=function(e,s,r,gg){
var z=gz$gwx5_17()
var c4E=_v()
_(r,c4E)
if(_oz(z,0,e,s,gg)){c4E.wxVkey=1
var h5E=_v()
_(c4E,h5E)
if(_oz(z,1,e,s,gg)){h5E.wxVkey=1
var o6E=_mz(z,'scroll-view',['class',2,'scrollIndicatorInsets',1,'scrollY',2,'style',3],[],e,s,gg)
var o8E=_v()
_(o6E,o8E)
if(_oz(z,6,e,s,gg)){o8E.wxVkey=1
var l9E=_v()
_(o8E,l9E)
var a0E=function(eBF,tAF,bCF,gg){
var xEF=_n('item-shop')
_rz(z,xEF,'compid',11,eBF,tAF,gg)
_(bCF,xEF)
return bCF
}
l9E.wxXCkey=4
_2z(z,9,a0E,e,s,gg,l9E,'shop','index','$LS__temp5')
}
else{o8E.wxVkey=2
var oFF=_n('shop-skeleton')
_rz(z,oFF,'compid',12,e,s,gg)
_(o8E,oFF)
}
o8E.wxXCkey=1
o8E.wxXCkey=3
o8E.wxXCkey=3
var c7E=_v()
_(o6E,c7E)
if(_oz(z,13,e,s,gg)){c7E.wxVkey=1
var fGF=_n('no-more')
_(c7E,fGF)
}
c7E.wxXCkey=1
c7E.wxXCkey=3
_(h5E,o6E)
}
else{h5E.wxVkey=2
}
h5E.wxXCkey=1
h5E.wxXCkey=3
}
c4E.wxXCkey=1
c4E.wxXCkey=3
return r
}
e_[x[16]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
var m17=function(e,s,r,gg){
var z=gz$gwx5_18()
var hIF=_v()
_(r,hIF)
if(_oz(z,0,e,s,gg)){hIF.wxVkey=1
var oJF=_n('view')
_rz(z,oJF,'class',1,e,s,gg)
var cKF=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var oLF=_v()
_(cKF,oLF)
if(_oz(z,4,e,s,gg)){oLF.wxVkey=1
}
oLF.wxXCkey=1
_(oJF,cKF)
var lMF=_mz(z,'scroll-view',['class',5,'scrollY',1,'style',2],[],e,s,gg)
var aNF=_v()
_(lMF,aNF)
if(_oz(z,8,e,s,gg)){aNF.wxVkey=1
var tOF=_n('shop-skeleton')
_rz(z,tOF,'compid',9,e,s,gg)
_(aNF,tOF)
}
var ePF=_v()
_(lMF,ePF)
if(_oz(z,10,e,s,gg)){ePF.wxVkey=1
var bQF=_v()
_(ePF,bQF)
if(_oz(z,11,e,s,gg)){bQF.wxVkey=1
var oRF=_v()
_(bQF,oRF)
var xSF=function(fUF,oTF,cVF,gg){
var oXF=_n('item-shop')
_rz(z,oXF,'compid',16,fUF,oTF,gg)
_(cVF,oXF)
return cVF
}
oRF.wxXCkey=4
_2z(z,14,xSF,e,s,gg,oRF,'item','index','$LS__temp3')
}
else{bQF.wxVkey=2
}
bQF.wxXCkey=1
bQF.wxXCkey=3
}
else{ePF.wxVkey=2
}
ePF.wxXCkey=1
ePF.wxXCkey=3
aNF.wxXCkey=1
aNF.wxXCkey=3
_(oJF,lMF)
_(hIF,oJF)
}
hIF.wxXCkey=1
hIF.wxXCkey=3
return r
}
e_[x[17]]={f:m17,j:[],i:[],ti:[],ic:[]}
d_[x[18]]={}
d_[x[18]]["renderClosureSearchInput"]=function(e,s,r,gg){
var z=gz$gwx5_19()
var b=x[18]+':renderClosureSearchInput'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/store/search_city/index.wxml"],"",1)
if(p_[b]){_wl(b,x[18]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',27,e,s,gg)
var oD=_n('heytea-image')
_rz(z,oD,'compid',28,e,s,gg)
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,29,e,s,gg)){xC.wxVkey=1
var fE=_n('heytea-image')
_rz(z,fE,'compid',30,e,s,gg)
_(xC,fE)
}
xC.wxXCkey=1
xC.wxXCkey=3
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m18=function(e,s,r,gg){
var z=gz$gwx5_19()
var oZF=_v()
_(r,oZF)
if(_oz(z,0,e,s,gg)){oZF.wxVkey=1
var l1F=_n('view')
_rz(z,l1F,'class',1,e,s,gg)
var a2F=_v()
_(l1F,a2F)
var t3F=_oz(z,3,e,s,gg)
var e4F=_gd(x[18],t3F,e_,d_)
if(e4F){
var b5F=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
a2F.wxXCkey=3
e4F(b5F,b5F,a2F,gg)
gg.f=cur_globalf
}
else _w(t3F,x[18],1,75)
var o6F=_mz(z,'scroll-view',['class',4,'scrollY',1,'style',2],[],e,s,gg)
var o8F=_v()
_(o6F,o8F)
var f9F=function(hAG,c0F,oBG,gg){
var oDG=_mz(z,'view',['bindtap',11,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3],[],hAG,c0F,gg)
var lEG=_n('heytea-image')
_rz(z,lEG,'compid',15,hAG,c0F,gg)
_(oDG,lEG)
_(oBG,oDG)
return oBG
}
o8F.wxXCkey=4
_2z(z,9,f9F,e,s,gg,o8F,'item','__index0','city_code')
var aFG=_v()
_(o6F,aFG)
var tGG=function(bIG,eHG,oJG,gg){
var oLG=_mz(z,'view',['bindtap',20,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3],[],bIG,eHG,gg)
var fMG=_n('heytea-image')
_rz(z,fMG,'compid',24,bIG,eHG,gg)
_(oLG,fMG)
_(oJG,oLG)
return oJG
}
aFG.wxXCkey=4
_2z(z,18,tGG,e,s,gg,aFG,'item','__index1','city_code')
var x7F=_v()
_(o6F,x7F)
if(_oz(z,25,e,s,gg)){x7F.wxVkey=1
}
x7F.wxXCkey=1
_(l1F,o6F)
_(oZF,l1F)
}
oZF.wxXCkey=1
oZF.wxXCkey=3
return r
}
e_[x[18]]={f:m18,j:[],i:[],ti:[],ic:[]}
d_[x[19]]={}
var m19=function(e,s,r,gg){
var z=gz$gwx5_20()
var hOG=_v()
_(r,hOG)
if(_oz(z,0,e,s,gg)){hOG.wxVkey=1
var oPG=_v()
_(hOG,oPG)
if(_oz(z,1,e,s,gg)){oPG.wxVkey=1
}
else{oPG.wxVkey=2
var cQG=_n('view')
_rz(z,cQG,'class',2,e,s,gg)
var xYG=_n('navbar')
_rz(z,xYG,'compid',3,e,s,gg)
_(cQG,xYG)
var oRG=_v()
_(cQG,oRG)
if(_oz(z,4,e,s,gg)){oRG.wxVkey=1
}
var lSG=_v()
_(cQG,lSG)
if(_oz(z,5,e,s,gg)){lSG.wxVkey=1
}
var aTG=_v()
_(cQG,aTG)
if(_oz(z,6,e,s,gg)){aTG.wxVkey=1
}
var tUG=_v()
_(cQG,tUG)
if(_oz(z,7,e,s,gg)){tUG.wxVkey=1
}
var eVG=_v()
_(cQG,eVG)
if(_oz(z,8,e,s,gg)){eVG.wxVkey=1
}
var bWG=_v()
_(cQG,bWG)
if(_oz(z,9,e,s,gg)){bWG.wxVkey=1
var oZG=_mz(z,'view',['bindtouchend',10,'class',1],[],e,s,gg)
var f1G=_n('ht-map')
_rz(z,f1G,'compid',12,e,s,gg)
_(oZG,f1G)
_(bWG,oZG)
}
var oXG=_v()
_(cQG,oXG)
if(_oz(z,13,e,s,gg)){oXG.wxVkey=1
}
oRG.wxXCkey=1
lSG.wxXCkey=1
aTG.wxXCkey=1
tUG.wxXCkey=1
eVG.wxXCkey=1
bWG.wxXCkey=1
bWG.wxXCkey=3
oXG.wxXCkey=1
_(oPG,cQG)
}
oPG.wxXCkey=1
oPG.wxXCkey=3
}
hOG.wxXCkey=1
hOG.wxXCkey=3
return r
}
e_[x[19]]={f:m19,j:[],i:[],ti:[],ic:[]}
d_[x[20]]={}
var m20=function(e,s,r,gg){
var z=gz$gwx5_21()
var h3G=_v()
_(r,h3G)
if(_oz(z,0,e,s,gg)){h3G.wxVkey=1
var o4G=_v()
_(h3G,o4G)
if(_oz(z,1,e,s,gg)){o4G.wxVkey=1
var c5G=_v()
_(o4G,c5G)
var o6G=function(a8G,l7G,t9G,gg){
var bAH=_n('item-shop')
_rz(z,bAH,'compid',6,a8G,l7G,gg)
_(t9G,bAH)
return t9G
}
c5G.wxXCkey=4
_2z(z,4,o6G,e,s,gg,c5G,'shop','index','id')
}
o4G.wxXCkey=1
o4G.wxXCkey=3
}
h3G.wxXCkey=1
h3G.wxXCkey=3
return r
}
e_[x[20]]={f:m20,j:[],i:[],ti:[],ic:[]}
d_[x[21]]={}
var m21=function(e,s,r,gg){
var z=gz$gwx5_22()
var xCH=_v()
_(r,xCH)
if(_oz(z,0,e,s,gg)){xCH.wxVkey=1
}
xCH.wxXCkey=1
return r
}
e_[x[21]]={f:m21,j:[],i:[],ti:[],ic:[]}
d_[x[22]]={}
var m22=function(e,s,r,gg){
var z=gz$gwx5_23()
var fEH=_v()
_(r,fEH)
if(_oz(z,0,e,s,gg)){fEH.wxVkey=1
var cFH=_n('ht-login-wrapper')
_rz(z,cFH,'compid',1,e,s,gg)
var hGH=_n('ht-tab-pane')
_rz(z,hGH,'compid',2,e,s,gg)
var oHH=_n('tab-select-shop')
_rz(z,oHH,'compid',3,e,s,gg)
_(hGH,oHH)
_(cFH,hGH)
var cIH=_v()
_(cFH,cIH)
if(_oz(z,4,e,s,gg)){cIH.wxVkey=1
var oJH=_n('search-shop-modal')
_rz(z,oJH,'compid',5,e,s,gg)
_(cIH,oJH)
}
else{cIH.wxVkey=2
}
cIH.wxXCkey=1
cIH.wxXCkey=3
_(fEH,cFH)
}
fEH.wxXCkey=1
fEH.wxXCkey=3
return r
}
e_[x[22]]={f:m22,j:[],i:[],ti:[],ic:[]}
d_[x[23]]={}
var m23=function(e,s,r,gg){
var z=gz$gwx5_24()
var aLH=_v()
_(r,aLH)
if(_oz(z,0,e,s,gg)){aLH.wxVkey=1
var tMH=_n('view')
_rz(z,tMH,'class',1,e,s,gg)
var eNH=_mz(z,'view',['catchtap',2,'class',1],[],e,s,gg)
var bOH=_v()
_(eNH,bOH)
if(_oz(z,4,e,s,gg)){bOH.wxVkey=1
}
bOH.wxXCkey=1
_(tMH,eNH)
var oPH=_mz(z,'view',['catchtap',5,'class',1],[],e,s,gg)
var xQH=_v()
_(oPH,xQH)
if(_oz(z,7,e,s,gg)){xQH.wxVkey=1
}
xQH.wxXCkey=1
_(tMH,oPH)
_(aLH,tMH)
}
aLH.wxXCkey=1
return r
}
e_[x[23]]={f:m23,j:[],i:[],ti:[],ic:[]}
d_[x[24]]={}
var m24=function(e,s,r,gg){
var z=gz$gwx5_25()
var fSH=_v()
_(r,fSH)
if(_oz(z,0,e,s,gg)){fSH.wxVkey=1
var cTH=_n('view')
_rz(z,cTH,'class',1,e,s,gg)
var hUH=_v()
_(cTH,hUH)
if(_oz(z,2,e,s,gg)){hUH.wxVkey=1
}
var oVH=_mz(z,'scroll-view',['bindscrolltolower',3,'lowerThreshold',1,'scrollIndicatorInsets',2,'scrollY',3,'style',4],[],e,s,gg)
var cWH=_v()
_(oVH,cWH)
if(_oz(z,8,e,s,gg)){cWH.wxVkey=1
}
var oXH=_v()
_(oVH,oXH)
if(_oz(z,9,e,s,gg)){oXH.wxVkey=1
}
var lYH=_v()
_(oVH,lYH)
if(_oz(z,10,e,s,gg)){lYH.wxVkey=1
}
var aZH=_v()
_(oVH,aZH)
if(_oz(z,11,e,s,gg)){aZH.wxVkey=1
}
var b3H=_v()
_(oVH,b3H)
if(_oz(z,12,e,s,gg)){b3H.wxVkey=1
var o4H=_v()
_(b3H,o4H)
if(_oz(z,13,e,s,gg)){o4H.wxVkey=1
}
else{o4H.wxVkey=2
var x5H=_v()
_(o4H,x5H)
var o6H=function(c8H,f7H,h9H,gg){
var cAI=_n('item-shop')
_rz(z,cAI,'compid',18,c8H,f7H,gg)
_(h9H,cAI)
return h9H
}
x5H.wxXCkey=4
_2z(z,16,o6H,e,s,gg,x5H,'shop','index','$LS__temp11')
}
o4H.wxXCkey=1
o4H.wxXCkey=3
}
else{b3H.wxVkey=2
var oBI=_v()
_(b3H,oBI)
if(_oz(z,19,e,s,gg)){oBI.wxVkey=1
}
else{oBI.wxVkey=2
var lCI=_v()
_(oBI,lCI)
if(_oz(z,20,e,s,gg)){lCI.wxVkey=1
}
else{lCI.wxVkey=2
var aDI=_n('shop-skeleton')
_rz(z,aDI,'compid',21,e,s,gg)
_(lCI,aDI)
}
lCI.wxXCkey=1
lCI.wxXCkey=3
}
oBI.wxXCkey=1
oBI.wxXCkey=3
}
b3H.wxXCkey=1
b3H.wxXCkey=3
b3H.wxXCkey=3
var t1H=_v()
_(oVH,t1H)
if(_oz(z,22,e,s,gg)){t1H.wxVkey=1
var tEI=_n('no-more')
_(t1H,tEI)
}
var e2H=_v()
_(oVH,e2H)
if(_oz(z,23,e,s,gg)){e2H.wxVkey=1
var eFI=_n('rotate-view')
_rz(z,eFI,'compid',24,e,s,gg)
_(e2H,eFI)
}
cWH.wxXCkey=1
oXH.wxXCkey=1
lYH.wxXCkey=1
aZH.wxXCkey=1
t1H.wxXCkey=1
t1H.wxXCkey=3
e2H.wxXCkey=1
e2H.wxXCkey=3
_(cTH,oVH)
hUH.wxXCkey=1
_(fSH,cTH)
}
fSH.wxXCkey=1
fSH.wxXCkey=3
return r
}
e_[x[24]]={f:m24,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['pages/index/store/_shop/item_search_shop.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/store/_shop/item_search_shop.wxml'] = [$gwx5, './pages/index/store/_shop/item_search_shop.wxml'];else __wxAppCode__['pages/index/store/_shop/item_search_shop.wxml'] = $gwx5( './pages/index/store/_shop/item_search_shop.wxml' );
		__wxAppCode__['pages/index/store/_shop/item_shop.json'] = {"component":true,"usingComponents":{"heytea-image":"../../../../components/heyteaImage/index","status-tag":"./status_tag","shop-label":"./shop_label"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/store/_shop/item_shop.wxml'] = [$gwx5, './pages/index/store/_shop/item_shop.wxml'];else __wxAppCode__['pages/index/store/_shop/item_shop.wxml'] = $gwx5( './pages/index/store/_shop/item_shop.wxml' );
		__wxAppCode__['pages/index/store/_shop/no_more.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/store/_shop/no_more.wxml'] = [$gwx5, './pages/index/store/_shop/no_more.wxml'];else __wxAppCode__['pages/index/store/_shop/no_more.wxml'] = $gwx5( './pages/index/store/_shop/no_more.wxml' );
		__wxAppCode__['pages/index/store/_shop/search_shop_modal.json'] = {"component":true,"usingComponents":{"ht-modal":"../../../../components/modal/modal","bottom-line":"../../../../components/common/bottom-line","item-search-shop":"./item_search_shop","rotate-view":"../../../../components/display/rotate_view"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/store/_shop/search_shop_modal.wxml'] = [$gwx5, './pages/index/store/_shop/search_shop_modal.wxml'];else __wxAppCode__['pages/index/store/_shop/search_shop_modal.wxml'] = $gwx5( './pages/index/store/_shop/search_shop_modal.wxml' );
		__wxAppCode__['pages/index/store/_shop/shop_label.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/store/_shop/shop_label.wxml'] = [$gwx5, './pages/index/store/_shop/shop_label.wxml'];else __wxAppCode__['pages/index/store/_shop/shop_label.wxml'] = $gwx5( './pages/index/store/_shop/shop_label.wxml' );
		__wxAppCode__['pages/index/store/_shop/shop_skeleton.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/store/_shop/shop_skeleton.wxml'] = [$gwx5, './pages/index/store/_shop/shop_skeleton.wxml'];else __wxAppCode__['pages/index/store/_shop/shop_skeleton.wxml'] = $gwx5( './pages/index/store/_shop/shop_skeleton.wxml' );
		__wxAppCode__['pages/index/store/_shop/status_tag.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/store/_shop/status_tag.wxml'] = [$gwx5, './pages/index/store/_shop/status_tag.wxml'];else __wxAppCode__['pages/index/store/_shop/status_tag.wxml'] = $gwx5( './pages/index/store/_shop/status_tag.wxml' );
		__wxAppCode__['pages/index/store/choose_area/_choose_area/area_list.json'] = {"component":true,"usingComponents":{"item-area":"./item_area"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/store/choose_area/_choose_area/area_list.wxml'] = [$gwx5, './pages/index/store/choose_area/_choose_area/area_list.wxml'];else __wxAppCode__['pages/index/store/choose_area/_choose_area/area_list.wxml'] = $gwx5( './pages/index/store/choose_area/_choose_area/area_list.wxml' );
		__wxAppCode__['pages/index/store/choose_area/_choose_area/item_area.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/store/choose_area/_choose_area/item_area.wxml'] = [$gwx5, './pages/index/store/choose_area/_choose_area/item_area.wxml'];else __wxAppCode__['pages/index/store/choose_area/_choose_area/item_area.wxml'] = $gwx5( './pages/index/store/choose_area/_choose_area/item_area.wxml' );
		__wxAppCode__['pages/index/store/choose_area/index.json'] = {"usingComponents":{"ht-tab":"../../../../components/tab/tab","ht-tab-pane-group":"../../../../components/tab/tab_pane_group","ht-tab-pane":"../../../../components/tab/tab_pane","area-list":"./_choose_area/area_list"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/store/choose_area/index.wxml'] = [$gwx5, './pages/index/store/choose_area/index.wxml'];else __wxAppCode__['pages/index/store/choose_area/index.wxml'] = $gwx5( './pages/index/store/choose_area/index.wxml' );
		__wxAppCode__['pages/index/store/choose_area_v2/_choose_area/navbar.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/store/choose_area_v2/_choose_area/navbar.wxml'] = [$gwx5, './pages/index/store/choose_area_v2/_choose_area/navbar.wxml'];else __wxAppCode__['pages/index/store/choose_area_v2/_choose_area/navbar.wxml'] = $gwx5( './pages/index/store/choose_area_v2/_choose_area/navbar.wxml' );
		__wxAppCode__['pages/index/store/choose_area_v2/_choose_area/tab_domestic.json'] = {"component":true,"usingComponents":{"heytea-image":"../../../../../components/heyteaImage/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/store/choose_area_v2/_choose_area/tab_domestic.wxml'] = [$gwx5, './pages/index/store/choose_area_v2/_choose_area/tab_domestic.wxml'];else __wxAppCode__['pages/index/store/choose_area_v2/_choose_area/tab_domestic.wxml'] = $gwx5( './pages/index/store/choose_area_v2/_choose_area/tab_domestic.wxml' );
		__wxAppCode__['pages/index/store/choose_area_v2/_choose_area/tab_overseas.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/store/choose_area_v2/_choose_area/tab_overseas.wxml'] = [$gwx5, './pages/index/store/choose_area_v2/_choose_area/tab_overseas.wxml'];else __wxAppCode__['pages/index/store/choose_area_v2/_choose_area/tab_overseas.wxml'] = $gwx5( './pages/index/store/choose_area_v2/_choose_area/tab_overseas.wxml' );
		__wxAppCode__['pages/index/store/choose_area_v2/index.json'] = {"usingComponents":{"navbar":"./_choose_area/navbar","ht-tab-pane-group":"../../../../components/tab/tab_pane_group","ht-tab-pane":"../../../../components/tab/tab_pane","tab-domestic":"./_choose_area/tab_domestic","tab-overseas":"./_choose_area/tab_overseas"},"navigationStyle":"custom","allowsBounceVertical":"NO","transparentTitle":"always","disableScroll":true,"titlePenetrate":"YES","navigationBarTitleText":""};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/store/choose_area_v2/index.wxml'] = [$gwx5, './pages/index/store/choose_area_v2/index.wxml'];else __wxAppCode__['pages/index/store/choose_area_v2/index.wxml'] = $gwx5( './pages/index/store/choose_area_v2/index.wxml' );
		__wxAppCode__['pages/index/store/choose_shop/index.json'] = {"usingComponents":{"ht-login-wrapper":"../../../../components/login_wrapper/index","tab-select-shop":"./tab_select_shop","ht-tab":"../../../../components/tab/tab","ht-tab-pane-group":"../../../../components/tab/tab_pane_group","ht-tab-pane":"../../../../components/tab/tab_pane","tab-star-shop":"./tab_star_shop","search-shop-modal":"../_shop/search_shop_modal"},"window":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/store/choose_shop/index.wxml'] = [$gwx5, './pages/index/store/choose_shop/index.wxml'];else __wxAppCode__['pages/index/store/choose_shop/index.wxml'] = $gwx5( './pages/index/store/choose_shop/index.wxml' );
		__wxAppCode__['pages/index/store/choose_shop/tab_select_shop.json'] = {"component":true,"usingComponents":{"item-shop":"../_shop/item_shop","shop-skeleton":"../_shop/shop_skeleton","no-more":"../_shop/no_more","rotate-view":"../../../../components/display/rotate_view"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/store/choose_shop/tab_select_shop.wxml'] = [$gwx5, './pages/index/store/choose_shop/tab_select_shop.wxml'];else __wxAppCode__['pages/index/store/choose_shop/tab_select_shop.wxml'] = $gwx5( './pages/index/store/choose_shop/tab_select_shop.wxml' );
		__wxAppCode__['pages/index/store/choose_shop/tab_star_shop.json'] = {"component":true,"usingComponents":{"item-shop":"../_shop/item_shop","shop-skeleton":"../_shop/shop_skeleton","no-more":"../_shop/no_more"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/store/choose_shop/tab_star_shop.wxml'] = [$gwx5, './pages/index/store/choose_shop/tab_star_shop.wxml'];else __wxAppCode__['pages/index/store/choose_shop/tab_star_shop.wxml'] = $gwx5( './pages/index/store/choose_shop/tab_star_shop.wxml' );
		__wxAppCode__['pages/index/store/choose_takeaway_shop/index.json'] = {"usingComponents":{"shop-skeleton":"../_shop/shop_skeleton","item-shop":"../_shop/item_shop"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/store/choose_takeaway_shop/index.wxml'] = [$gwx5, './pages/index/store/choose_takeaway_shop/index.wxml'];else __wxAppCode__['pages/index/store/choose_takeaway_shop/index.wxml'] = $gwx5( './pages/index/store/choose_takeaway_shop/index.wxml' );
		__wxAppCode__['pages/index/store/search_city/index.json'] = {"usingComponents":{"heytea-image":"../../../../components/heyteaImage/index"},"navigationBarBackgroundColor":"#fefffa"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/store/search_city/index.wxml'] = [$gwx5, './pages/index/store/search_city/index.wxml'];else __wxAppCode__['pages/index/store/search_city/index.wxml'] = $gwx5( './pages/index/store/search_city/index.wxml' );
		__wxAppCode__['pages/index/store/shop_detail/index.json'] = {"usingComponents":{"navbar":"../../../../components/Navbar/Navbar","ht-map":"../../../../components/map/index"},"allowsBounceVertical":"NO","navigationStyle":"custom"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/store/shop_detail/index.wxml'] = [$gwx5, './pages/index/store/shop_detail/index.wxml'];else __wxAppCode__['pages/index/store/shop_detail/index.wxml'] = $gwx5( './pages/index/store/shop_detail/index.wxml' );
		__wxAppCode__['pages/index/store/shop_list/shop_list.json'] = {"usingComponents":{"item-shop":"../_shop/item_shop"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/store/shop_list/shop_list.wxml'] = [$gwx5, './pages/index/store/shop_list/shop_list.wxml'];else __wxAppCode__['pages/index/store/shop_list/shop_list.wxml'] = $gwx5( './pages/index/store/shop_list/shop_list.wxml' );
		__wxAppCode__['pages/index/store/shop_map/index.json'] = {"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/store/shop_map/index.wxml'] = [$gwx5, './pages/index/store/shop_map/index.wxml'];else __wxAppCode__['pages/index/store/shop_map/index.wxml'] = $gwx5( './pages/index/store/shop_map/index.wxml' );
		__wxAppCode__['pages/index/store/young_shop_list/index.json'] = {"usingComponents":{"ht-login-wrapper":"../../../../components/login_wrapper/index","ht-tab-pane":"../../../../components/tab/tab_pane","tab-select-shop":"./tab_select_shop","search-shop-modal":"../_shop/search_shop_modal"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/store/young_shop_list/index.wxml'] = [$gwx5, './pages/index/store/young_shop_list/index.wxml'];else __wxAppCode__['pages/index/store/young_shop_list/index.wxml'] = $gwx5( './pages/index/store/young_shop_list/index.wxml' );
		__wxAppCode__['pages/index/store/young_shop_list/item_shop.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/store/young_shop_list/item_shop.wxml'] = [$gwx5, './pages/index/store/young_shop_list/item_shop.wxml'];else __wxAppCode__['pages/index/store/young_shop_list/item_shop.wxml'] = $gwx5( './pages/index/store/young_shop_list/item_shop.wxml' );
		__wxAppCode__['pages/index/store/young_shop_list/tab_select_shop.json'] = {"component":true,"usingComponents":{"item-shop":"./item_shop","shop-skeleton":"../_shop/shop_skeleton","no-more":"../_shop/no_more","rotate-view":"../../../../components/display/rotate_view"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/store/young_shop_list/tab_select_shop.wxml'] = [$gwx5, './pages/index/store/young_shop_list/tab_select_shop.wxml'];else __wxAppCode__['pages/index/store/young_shop_list/tab_select_shop.wxml'] = $gwx5( './pages/index/store/young_shop_list/tab_select_shop.wxml' );
	
	__wxRoute = 'pages/index/store/_shop/item_search_shop';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/store/_shop/item_search_shop.js';	define("pages/index/store/_shop/item_search_shop.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[472],{2075:function(t,e,n){n(695)},2076:function(t,e,n){},3684:function(t,e,n){n.r(e),n(2075),e=n(5);var o,a=n.n(e),s=(e=n(6),e=n.n(e),n(3)),i=n.n(s),c=(s=n(9),n.n(s)),r=(s=n(7),s=n.n(s),n(0)),p=n.n(r),h=n(14),_=n(10),u=(n(2076),n(88));function f(){var t,e;a()(this,f);for(var n=arguments.length,o=Array(n),s=0;s<n;s++)o[s]=arguments[s];return(e=t=i()(this,(t=f.__proto__||Object.getPrototypeOf(f)).call.apply(t,[this].concat(o)))).$usedState=["distanceWithUnit","hasLocation","data"],t.customComponents=[],i()(t,e)}o=p.a.Component,s()(f,o),e()(f,[{key:"_constructor",value:function(t){c()(f.prototype.__proto__||Object.getPrototypeOf(f.prototype),"_constructor",this).call(this,t),this.$$refs=new p.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=(n=this.__props).data,e=n.onItemClick,n=n.hasLocation,o=void 0===(a=(t||{}).distance)?0:a,a=(_.a.getLang(a=(h.a||{}).lang,"index"),Object(r.useCallback)((function(){e&&e(t)}),[e,t])),s=Object(r.useMemo)((function(){if(o)return o<1e3?o+"m":Object(u.a)(o)+"km"}),[o]);return this.$AF0=a,Object.assign(this.__state,{distanceWithUnit:s,hasLocation:n,data:t}),this.__state}},{key:"$AF0",value:function(t){}}]),o=s=f,s.$$events=["$AF0"],s.$$componentPath="pages/index/store/_shop/item_search_shop",e=o,Component(n(0).default.createComponent(e))},695:function(t,e,n){t.exports=n.p+"pages/index/store/_shop/item_search_shop.wxml"}},[[3684,0,1,2,3]]]); 
 			}); 	require("pages/index/store/_shop/item_search_shop.js");
 		__wxRoute = 'pages/index/store/_shop/item_shop';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/store/_shop/item_shop.js';	define("pages/index/store/_shop/item_shop.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[473],{2059:function(t,e,o){o(687)},2060:function(t,e,o){},3676:function(t,e,o){o.r(e),o(2059),e=o(1);var a,s=o.n(e),n=(e=o(16),o.n(e)),i=(e=o(5),o.n(e)),r=(e=o(6),e=o.n(e),o(3)),p=o.n(r),_=(r=o(9),o.n(r)),c=(r=o(7),r=o.n(r),o(0)),l=o.n(c),m=o(11),u=o(10),g=o(4),d=o(21),h=o(14),y=(o(2060),o(24)),S=o(13),k=o(19),b=o(88),x=o(18),f=o(29),O=o(72),C="#F8DC8A",v="#F18787",E=function(t){var e="#5DBE8A";return 1<arguments.length&&void 0!==arguments[1]&&arguments[1]?(60<t&&t<=90&&(e="#EF8B4E"),90<t?"#EE3F4D":e):(30<t&&t<=60&&(e="#EF8B4E"),60<t?"#EE3F4D":e)};function w(){var t,e;i()(this,w);for(var o=arguments.length,a=Array(o),s=0;s<o;s++)a[s]=arguments[s];return(e=t=p()(this,(e=w.__proto__||Object.getPrototypeOf(w)).call.apply(e,[this].concat(a)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","anonymousState__temp5","anonymousState__temp6","anonymousState__temp7","anonymousState__temp8","anonymousState__temp11","anonymousState__temp12","anonymousState__temp13","loopArray1081","$compid__2849","$compid__2850","index","selectIndex","is_tea_house","isGroupMeal","isNewShop","isStar","starName","shopState","ShopState","showSpecialTag","specialTag3","tags","shopCloseState","distanceWithUnit","showDistance","isTakeaway","store_new_store","name","pause_appointment","can_appointment","takeaway_serve_title","address","takeOrderOrLookText","isEntertainOrParty","shopStateVo","shop","tea_surplus_stock","fresh_surplus_stock","pageType","hideBusySpecial"],t.initialize=function(){var e=(S=Object(u.b)("index")).store_tag_forward,o=S.store_tag_rest,a=S.store_tag_busy,s=S.store_tag_takeaway,n=S.store_tag_make_busy,i=S.store_tag_appointment,r=S.store_tag_only_takeaway,p=S.store_make_count_unit,_=S.store_make_count_cup,c=S.store_card_order,l=S.store_card_look,g=S.store_tag_suspend,h=(S=Object(u.b)("code")).take_status_making,S=S.order_cup_look,k=(f=t.props).shop,x=f.pageType,f=void 0!==(f=f.hideBusySpecial)&&f,O=void 0===(O=k.can_buy)?null:O,E=k.is_new_shop_label,w=k.business_time_list,A=k.distance,T=void 0===(T=k.address)?"":T,$=k.expect_time,j=k.expect_takeaway_time,z=k.busy_state,D=k.is_open,F=k.is_enable,B=k.is_actived,P=k.is_busy,N=k.region_code,M=k.making_cups_count,I=k.making_order_count,L=k.only_takeaway,G=k.making_time,U=k.estimate_time,V=(V=Object(d.g)(k,d.e.takeoutAddress?1:0))||d.c.Others,W=function(t){return{[d.c.ComingSoon]:[{text:k&&k.closed_label||e,size:20,color:"#5D5D5D",bgColor:"#EEEEEE"}],[d.c.OutOfService]:[{text:o,color:"#5D5D5D",size:20,bgColor:"#EEEEEE"}],[d.c.Busy]:[{text:2===t?n:a,color:"#5D5D5D",bgColor:"#EDEEEE",size:20}],[d.c.SupportTakeaway]:[{text:s,color:"#5AA540",bgColor:"#EAF3E8",size:20}],[d.c.BusySupportPreMade]:[{text:n,color:"#C21F30",bgColor:"#FAE8E8",size:20,width:418}],[d.c.BusyToStopMake]:[{text:g,color:"#C21F30",bgColor:"#FAE8E8",size:20,width:418}],[d.c.SupportAppointment]:[{text:o,color:"#5D5D5D",size:20,bgColor:"#EEEEEE"},{text:i,color:"#5AA540",size:20,bgColor:"#EAF3E8"}],[d.c.TakeawayBusy]:[{text:"",color:"",size:0,bgColor:""}],[d.c.OnlyTakeaway]:[{text:r,color:"#CB9964",size:20,bgColor:"#FAF2DE"}],[d.c.Others]:[{text:"",color:"",size:0,bgColor:""}]}},R=W(z)[V];[d.c.InService,d.c.SupportTakeaway,d.c.TakeawayBusy].includes(V)&&(R=t.getEstimateTagVo({time:$,takeawayTime:j,making_orders:I,making_cups:M,making_time:G,estimate_time:U})),2===x&&V===d.c.OnlyTakeaway&&(R=W(z)[d.c.Others]),I=void 0!==(j=d.e.isBusySpecialBenefitForShopList)&&j,M=!!d.e.takeoutAddress||"CN"===N,G=!d.e.takeoutAddress&&L,($=D&&F&&!(z!==d.b.AUTO_BUSY&&z!==d.b.OPERATIONAL_FACTORS||B||!P||y.a.isPartyMode))&&I&&M&&!f&&!G&&R.push({imgSrc:Object(m.c)("/img/index/img_store_busySpecial_01.png?v=1"),color:"#C21F30",bgColor:"transparent",size:20,width:156}),U=!1===O?S:c,V!==d.c.ComingSoon&&V!==d.c.OutOfService||(U=l),W=[d.c.OutOfService,d.c.ComingSoon,d.c.SupportAppointment,d.c.StopGroupAppointment,d.c.Busy].includes(V),W=(!$||!I)&&W,D="",w&&w[0]&&w[0].openAt?D=w[0].openAt:k&&k.open_at&&(D=k.open_at),F="",w&&w[0]&&w[0].closeAt?F=w[0].closeAt:k&&k.close_at&&(F=k.close_at),z=0,B=k&&k.busy_max_cup_status?Number((1.1*k.busy_max_cup_limit).toFixed(0)):132,(z=k?Number((k.making_cups_count/B*100).toFixed(0)):0)<10&&(z=10),P="",P=(z=V!==d.c.BusySupportPreMade&&V!==d.c.Busy?z:90)<=50?"#A5D785":50<z&&z<=90?C:v,V===d.c.BusySupportPreMade&&(P=C),V===d.c.Busy&&(P=v),j=1,N=1,k&&(0<k.making_order_count&&(j=k.making_order_count),0<k.making_cups_count)&&(N=k.making_cups_count),L=""+j+p+"/"+N+_+h,M="",A&&(M=A<1e3?A+"m":Object(b.a)(A)+"km"),t.setState({shopCloseState:W,isEntertainOrParty:3===x||4===x,shopState:V,shopStateVo:{openAt:D,closeAt:F,isNewShop:Boolean(E),takeOrderOrLookText:U,tags:Array.isArray(R)?R.filter((function(t){return t.text||t.imgSrc})):[],showProgress:!1,progress:z,progressColor:P,progressText:L,distanceWithUnit:M,address:T}})},t.getEstimateTagVo=function(e){var o=Object(u.b)("index").store_wait_over_hour,a=e.time,s=e.making_cups,i=e.making_orders,r=(e=e.estimate_time,[]),p=Boolean(y.a.isPartyMode?y.a.takeawayAddress:d.e.takeoutAddress)||t.props.isTakeaway;return void 0===a||p||(a<=30?r.push({text:"",color:"#5d5d5d",bgColor:"transparent",size:22,margin:"0px"}):u.a.parseXmlText(u.a.template(o,{order:i||"",cup:s||"",color:E(a)})).forEach((function(t){var e=t.color?{fontFamily:"Neutra Text",size:26,position:"relative",top:Object(k.j)(4)+"px",margin:"0px "+Object(k.j)(2)+"px"}:{};r.push(n()({text:t.text,color:t.color||"#000",bgColor:"transparent",size:22,margin:"0px"},e))}))),e&&60<e&&p&&s&&0<s&&u.a.parseXmlText(u.a.template(o,{order:i||"",cup:s||"",time:e,color:e<=90?"#ED8635":"#EE3F4D"})).forEach((function(t){var e=t.color?{fontFamily:"Neutra Text",size:26,position:"relative",top:Object(k.j)(4)+"px",margin:"0px "+Object(k.j)(2)+"px"}:{};r.push(n()({text:t.text,color:t.color||"#000",bgColor:"transparent",size:24,margin:"0px"},e))})),r},t.handleStarClick=function(){var e=(o=t.props).onCancelStar,o=o.shop;e&&o&&t.props.onCancelStar(o)},t.handleClick=function(){var e=(s=t.props).index,o=s.shop,a=s.pageType,s=s.onItemClick,n=t.state.isEntertainOrParty,i=(p=u.a.getLang("","party")).party_drink_together,r=p.party_invite,p=p.party_not_support;n&&o&&Boolean(o.is_inspiration_filter)?(n=3===a?i:r,Object(c.showToast)({title:u.a.template(p,{title:n}),icon:"none"})):(O.a.setShopOverSeaInfo(o),o&&s&&t.props.onItemClick(o,e))},t.handleConfirmClick=function(e){e.stopPropagation(),(e=t.props.shop).is_to_oversea_app?t.handleClick():(f.a.off("onConfirmShop"),f.a.on("onConfirmShop",(function(){return t.handleClick(),f.a.off("onConfirmShop"),!0})),x.b.to(g.u.shopDetail+"?shopId="+e.id+"&is_to_oversea_app="+e.is_to_oversea_app))},t.customComponents=["HeyteaImage","StatusTag","ShopLabel"],p()(t,e)}a=l.a.Component,r()(w,a),e()(w,[{key:"_constructor",value:function(t){_()(w.prototype.__proto__||Object.getPrototypeOf(w.prototype),"_constructor",this).call(this,t),this.state={shopCloseState:!1,isEntertainOrParty:!1,shopState:0,shopStateVo:{openAt:"",closeAt:"",isNewShop:!1,takeOrderOrLookText:"",tags:[],showProgress:!1,progress:0,progressColor:"",progressText:"",distanceWithUnit:"",address:""}},this.$$refs=new l.a.RefsArray}},{key:"componentWillMount",value:function(){this.initialize()}},{key:"componentDidMount",value:function(){S.a.postUserBase({type:"show",data:{eventId:"1.3.3.8"}})}},{key:"_createData",value:function(){var t=this,e=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),o=Object(c.genCompid)(e+"$compid__2849"),a=(o=s()(o,2))[0],n=(o=o[1],Object(c.genCompid)(e+"$compid__2850")),i=(n=s()(n,2))[0],r=(n=n[1],(x=this.__props).shop),p=x.index,_=void 0===(_=x.selectIndex)?-1:_,l=x.starName,g=void 0!==(g=x.isStar)&&g,y=void 0===(y=x.showDistance)||y,S=void 0!==(k=x.isGroupMeal)&&k,k=void 0===(k=x.tea_surplus_stock)?0:k,b=void 0===(b=x.fresh_surplus_stock)?0:b,x=x.isTakeaway,f=(C=this.__state).shopCloseState,O=C.shopState,C=C.shopStateVo,v=($=Object(u.b)("index")).store_distance_self,E=$.store_new_store,w=$.pause_appointment,A=$.can_appointment,T=$.cup_of_tea,$=$.some_fresh_food,j=C.isNewShop,z=C.takeOrderOrLookText,D=C.distanceWithUnit,F=C.tags,B=(C=C.address,void 0===(B=(N=r||{}).name)?"":B),P=void 0===(P=N.shop_labels)?[]:P,N=N.is_tea_house,M=void 0===(M=(r=r||{}).takeaway_serve_title)?"":M,I=r.takeaway_serve_type,L=(r=r.is_peak_takeaway)&&I&&!S,G=r&&3===I,U=(r=p===_?Object(m.c)("/img/index/v2/shop_selected.png",-1):null,I=g?Object(m.c)("/img/index/icon_star.png",-1):null,Object(m.c)("/img/common/icon/arr_r.png",-1)),V=S&&O===d.c.StopGroupAppointment?Object(c.internal_inline_style)({flex:1}):null,W=S&&O!==d.c.StopGroupAppointment?Object(m.c)("/img/group_meal/select_shop/ic_shop_date.png",28):null,R=(T=S&&O!==d.c.StopGroupAppointment?u.a.template(T,{tea_surplus_stock:k}):null,k=S&&O!==d.c.StopGroupAppointment?u.a.template($,{fresh_surplus_stock:b}):null,$=L?Object(m.c)("/img/common/icon_shield.png",32):null,b=Object(m.c)(f?"/img/index/icon_location_dis1.png":"/img/index/icon_location1.png",-1),f=x&&h.a.lang&&-1<h.a.lang.indexOf("zh")?v:"",this.$AF0=function(e){e.stopPropagation(),t.handleClick()},v=Array.isArray(P)&&void 0!==O,S||L&&!G?[]:F.map((function(t,o){t={$original:Object(c.internal_get_original)(t)};var a=S||L&&!G?null:"item-shop-status-bar-"+o,n=(o=Object(c.genCompid)(e+"cbjczzzzzz"+o,!0),(o=s()(o,2))[0]);return o=o[1],S||L&&!G||c.propsManager.set({text:t.$original.text||"",imgSrc:t.$original.imgSrc,color:t.$original.color,fontSize:t.$original.size,fontFamily:t.$original.fontFamily,position:t.$original.position,top:t.$original.top,backgroundColor:t.$original.bgColor,margin:t.$original.margin,width:t.$original.imgSrc?t.$original.width:0},o,n),{$LS__temp10:a,$compid__2848:o,$original:t.$original}})));return L&&c.propsManager.set({className:"item-shop-special-tag-40-icon",src:$},o,a),v&&c.propsManager.set({labels:P,shopState:O},n,i),Object.assign(this.__state,{anonymousState__temp:r,anonymousState__temp2:I,anonymousState__temp3:U,anonymousState__temp4:V,anonymousState__temp5:W,anonymousState__temp6:T,anonymousState__temp7:k,anonymousState__temp8:$,anonymousState__temp11:b,anonymousState__temp12:f,anonymousState__temp13:v,loopArray1081:R,$compid__2849:o,$compid__2850:n,index:p,selectIndex:_,is_tea_house:N,isGroupMeal:S,isNewShop:j,isStar:g,starName:l,ShopState:d.c,showSpecialTag:L,specialTag3:G,tags:F,distanceWithUnit:D,showDistance:y,isTakeaway:x,store_new_store:E,name:B,pause_appointment:w,can_appointment:A,takeaway_serve_title:M,address:C,takeOrderOrLookText:z}),this.__state}},{key:"$AF0",value:function(t){t.stopPropagation()}}]),a=r=w,r.$$events=["handleConfirmClick","$AF0"],r.$$componentPath="pages/index/store/_shop/item_shop",e=a,Component(o(0).default.createComponent(e))},687:function(t,e,o){t.exports=o.p+"pages/index/store/_shop/item_shop.wxml"}},[[3676,0,1,2,3]]]); 
 			}); 	require("pages/index/store/_shop/item_shop.js");
 		__wxRoute = 'pages/index/store/_shop/no_more';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/store/_shop/no_more.js';	define("pages/index/store/_shop/no_more.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[474],{2067:function(t,o,e){e(691)},2068:function(t,o,e){},3379:function(t,o,e){e.r(o),e(2067),o=e(5);var n=e.n(o),s=(o=e(6),o=e.n(o),e(3)),r=e.n(s),p=(s=e(9),e.n(s)),a=(s=e(7),s=e.n(s),e(0)),c=e.n(a);function _(){var t,o;n()(this,_);for(var e=arguments.length,s=Array(e),p=0;p<e;p++)s[p]=arguments[p];return(o=t=r()(this,(t=_.__proto__||Object.getPrototypeOf(_)).call.apply(t,[this].concat(s)))).$usedState=[],t.customComponents=[],r()(t,o)}e(2068),a=c.a.Component,s()(_,a),o()(_,[{key:"_constructor",value:function(t){p()(_.prototype.__proto__||Object.getPrototypeOf(_.prototype),"_constructor",this).call(this,t),this.$$refs=new c.a.RefsArray}},{key:"_createData",value:function(){return this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},Object.assign(this.__state,{}),this.__state}}]),a=s=_,s.$$events=[],s.$$componentPath="pages/index/store/_shop/no_more",o=a,Component(e(0).default.createComponent(o))},691:function(t,o,e){t.exports=e.p+"pages/index/store/_shop/no_more.wxml"}},[[3379,0,1,2]]]); 
 			}); 	require("pages/index/store/_shop/no_more.js");
 		__wxRoute = 'pages/index/store/_shop/search_shop_modal';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/store/_shop/search_shop_modal.js';	define("pages/index/store/_shop/search_shop_modal.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[475],{2071:function(e,t,n){n(693)},2072:function(e,t,n){},3682:function(e,t,n){n.r(t),n(2071),t=n(27);var r,a=n.n(t),o=(t=n(2),n.n(t)),c=(t=n(8),n.n(t)),i=(t=n(1),n.n(t)),s=(t=n(5),n.n(t)),u=(t=n(6),t=n.n(t),n(3)),p=n.n(u),_=(u=n(9),n.n(u)),l=(u=n(7),u=n.n(u),n(29)),m=n(4),h=n(19),b=n(40),d=n(11),f=n(0),y=n.n(f),g=n(26),v=n(14),k=n(10),x=n(21),$=n(12),O=n(31),S=n(30),j=n(18),C=n(46),w=n(196),A=(n(2072),n(24)),F=n(44),M=m.c.routes;function L(){var e,t;s()(this,L);for(var n=arguments.length,r=Array(n),a=0;a<n;a++)r[a]=arguments[a];return(t=e=p()(this,(e=L.__proto__||Object.getPrototypeOf(L)).call.apply(e,[this].concat(r)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","anonymousState__temp5","anonymousState__temp6","anonymousState__temp7","anonymousState__temp10","anonymousState__temp11","loopArray1079","$compid__2843","$compid__2844","$compid__2845","visible","keyWords","area_search_shop_tip","alwaysSystem","noData","searchShopList","loadingMore","common_cancel"],e.$AF5Map={},e.customComponents=["HtModal","BottomLine","ItemSearchShop","RotateView"],p()(e,t)}r=y.a.Component,u()(L,r),t()(L,[{key:"_constructor",value:function(e){_()(L.prototype.__proto__||Object.getPrototypeOf(L.prototype),"_constructor",this).call(this,e),this.$$refs=new y.a.RefsArray}},{key:"_createData",value:function(){var e,t,n,r,s,u,p=this,_=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),L=Object(f.genCompid)(_+"$compid__2843"),T=(L=i()(L,2))[0],I=(L=L[1],Object(f.genCompid)(_+"$compid__2844")),D=(I=i()(I,2))[0],P=(I=I[1],Object(f.genCompid)(_+"$compid__2845")),z=(P=i()(P,2))[0],B=(P=P[1],this.__props),R=void 0!==(R=B.visible)&&R,q=B.onCancelClick,N=B.partyId,W=void 0===(V=B.creatParty)?"":V,E=void 0===(V=B.isEntertain)?"":V,J=B.roomId,U=void 0===(V=B.isFrom)?"":V,V=Object(h.d)(116,!1,!1),H=Object(f.useRef)(),K=Object(f.useRef)(!1),G=Object(f.useRef)(!1),Q=Object(f.useState)(""),X=(Q=i()(Q,2))[0],Y=Q[1],Z=(Q=Object(f.useState)([]),(Q=i()(Q,2))[0]),ee=Q[1],te=(Q=Object(f.useState)(!1),(Q=i()(Q,2))[0]),ne=Q[1],re=(Q=Object(f.useState)(!1),(Q=i()(Q,2))[0]),ae=Q[1],oe=(Q=Object(f.useState)(!1),(Q=i()(Q,2))[0]),ce=Q[1],ie=(ie=k.a.getLang(Q=(v.a||{}).lang,"common")).common_cancel,se=(Q=k.a.getLang(Q,"index")).store_no_result,ue=void 0===(ue=Q.area_search_shop_tip)?"请输入门店或地址关键字":ue,pe=Q.store_forbid_online_order,_e=(Q=Object(f.useMemo)((function(){return!1}),[]),Object(f.useCallback)((e=c()(o.a.mark((function e(t,n){var r,a;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,t&&0<t.length)return e.next=4,Object(C.b)();e.next=17;break;case 4:return a=e.sent,r={name:t},"1"===W||N?r.type=1:"1"!==E&&!J||(r.type=3),a?(r.user_location=a.longitude+","+a.latitude,ae(!0)):ae(!1),U&&(r.isFrom=U),n&&(r.loadShopIds=n.map((function(e){return e.id}))),e.next=13,Object(b.V)(r);case 13:if(0===(a=e.sent).code&&a.data)return G.current=a.data.isLast,e.abrupt("return",a.data.list);e.next=17;break;case 17:return e.abrupt("return",void 0);case 20:return e.prev=20,e.t0=e.catch(0),g.a.script(e.t0,"pages/shop/_shop/search_shop_modal",{method:"getShopListBySearch"}),e.abrupt("return",void 0);case 24:case"end":return e.stop()}}),e,p,[[0,20]])}))),function(t,n){return e.apply(this,arguments)}),[])),le=Object(f.useCallback)((t=c()(o.a.mark((function e(t){var n;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,t){e.next=6;break}return ee([]),ne(!1),G.current=!1,e.abrupt("return");case 6:return e.next=8,_e(t);case 8:(n=e.sent)&&0<n.length?(ee(n),ne(!1)):(ee([]),ne(!0)),G.current=!1,e.next=16;break;case 13:e.prev=13,e.t0=e.catch(0),g.a.script(e.t0,"pages/shop/_shop/search_shop_modal",{method:"refreshList"});case 16:case"end":return e.stop()}}),e,p,[[0,13]])}))),function(e){return t.apply(this,arguments)}),[_e]),me=Object(f.useCallback)((function(e){var t=e.detail.value;Y(t),H.current&&(clearTimeout(H.current),H.current=void 0),H.current=setTimeout((function(){le(t)}),500)}),[le]),he=Object(f.useCallback)((function(e){H.current&&(clearTimeout(H.current),H.current=void 0),Y(e=e.detail.value),le(e)}),[le]),be=Object(f.useCallback)((function(e){ee([]),ne(!1),Y(""),q&&q(),ye(e)}),[q]),de=Object(f.useCallback)((function(){l.a.emit(m.f.storeSelectArea,null),ee([]),ne(!1),Y(""),q&&q()}),[q]),fe=Object(f.useCallback)((function(){ee([]),ne(!1),Y("")}),[]),ye=function(e){var t=Object(x.g)(e,0);2===t&&("1"===W||N)||(2===t&&"1"===E?$.a.showToast({title:pe}):ge(e))},ge=(n=c()(o.a.mark((function e(t,n){var r,a,c,i,s;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=t.id,a=t.name,c=t.distance,i=void 0!==(i=(s=n||{}).notCheck)&&i,s=void 0!==(s=s.noCheckCup)&&s,"young"===U)return j.b.to(M.shopDetail+"?shopId="+t.id+"&isFrom=young"),e.abrupt("return");e.next=5;break;case 5:if(B.onChooseShop(t))return e.abrupt("return");e.next=7;break;case 7:if("1"===W||N){if(!s&&$e(t))return e.abrupt("return");e.next=10}else e.next=12;break;case 10:if(!i&&xe&&xe(t))return e.abrupt("return");e.next=12;break;case 12:if(Object(w.b)(t),A.a.isPartyMode)return e.next=16,A.a.changeShop(t.id);e.next=19;break;case 16:return S.a.getInstance().events.trigger(m.c.eventNames.refreshMenu,{clearShop:!0,partyId:N,routeSource:"choose_shop"}),j.b.back(),e.abrupt("return");case 19:if("1"!==W&&x.e.shop.id===t.id)return j.b.back(),e.abrupt("return");e.next=22;break;case 22:if(x.e.setShop(t),S.a.getInstance().events.trigger(m.c.eventNames.refreshMenu),"1"===E)return j.b.back(),e.abrupt("return");e.next=27;break;case 27:if("1"===W)return ke({shop_id:r}),e.abrupt("return");e.next=30;break;case 30:if(N)return e.next=33,ve({shop_id:r,unique_id:N});e.next=37;break;case 33:0===e.sent&&(j.b.back(),S.a.getInstance().events.trigger(m.c.eventNames.updatePartyShop,{shopName:a,shopDistance:c,id:r})),e.next=38;break;case 37:J?j.b.back():j.b.tab(M.index);case 38:case"end":return e.stop()}}),e,p)}))),function(e,t){return n.apply(this,arguments)}),ve=(r=c()(o.a.mark((function e(t){var n,r;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=(n=t||{}).shop_id,n=void 0===(n=n.unique_id)?"":n,e.next=3,Object(O.ic)({unique_id:n,shop_id:r});case 3:return e.abrupt("return",void 0===(r=((n=e.sent)||{}).code)?-1:r);case 6:case"end":return e.stop()}}),e,p)}))),function(e){return r.apply(this,arguments)}),ke=(s=c()(o.a.mark((function e(t){var n,r,a,c,i;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=(n=p.__props||{}).setPartyOrder,r=(t||{}).shop_id,e.next=4,Object(O.n)({shop_id:r});case 4:return a=(c=(r=e.sent)||{}).code,c=void 0===(c=c.data)?null:c,0===(a=void 0===a?-1:a)&&(i=void 0===(i=(c||{}).uniqueId)?"":i,n&&n(c),i)&&y.a.reLaunch({url:M.partyOrder+"?no="+i}),e.abrupt("return",a);case 8:case"end":return e.stop()}}),e,p)}))),function(e){return s.apply(this,arguments)}),xe=function(e){var t,n=!1,r=k.a.getLang("","common"),a=(u=k.a.getLang("","party")).party_keep,o=u.party_reselect,c=u.party_shop_closing_for_night,i=u.party_making_busy,s=u.party_shop_busy_change_title,u=u.party_shop_busy_tip;return!(!e||(1!==(t=Object(x.g)(e,0))&&8!==t||$.a.showModal({title:c,content:"",cancelColor:"#000",confirmColor:"#DBA871",confirmText:r.common_ok,showCancel:!(n=!0)}),3===t&&($.a.showModal({title:s,content:u,showCancel:!1,confirmColor:"#DBA871",confirmText:o}),n=!0),4===t&&($.a.showModal({title:i,content:"",cancelText:o,cancelColor:"#343434",confirmText:a,confirmColor:"#DBA871",onConfirmPress:function(){ge(e,{notCheck:!0,noCheckCup:!0})}}),n=!0),2!==t))||n},$e=function(e){var t,n=k.a.getLang("","party"),r=n.party_keep,a=n.party_reselect;return(t=void 0===(t=e.limit_cup)?0:t)<=6&&($.a.showModal({content:k.a.template(n.party_max_cup_tips,{cup:t}),cancelText:a,cancelColor:"#000000",confirmText:r,confirmColor:"#DEB07F",onConfirmPress:function(){ge(e,{noCheckCup:!0})}}),!0)},Oe=(u=c()(o.a.mark((function e(){var t;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(K.current)return e.abrupt("return");e.next=3;break;case 3:if(G.current)return e.abrupt("return");e.next=5;break;case 5:return ce(!0),K.current=!0,e.next=9,_e(X,Z);case 9:(t=e.sent)&&ee([].concat(a()(Z),a()(t))),ce(!1),K.current=!1;case 13:case"end":return e.stop()}}),e,p)}))),function(){return u.apply(this,arguments)}),Se=Object(f.internal_inline_style)({marginTop:0}),je=Object(d.c)("/img/common/search-icon.png",-1),Ce=(this.$AF0=me,this.$AF1=he,this.$AF2=fe,me=X?Object(d.c)("/img/common/image-delete.png",-1):null,this.$AF3=de,he=te?Object(d.c)("/img/common/shop-store-empty.png"):null,fe=te?{marginTop:-200,height:F.b.rpx2pxWithUnit(320),width:F.b.rpx2pxWithUnit(320)}:null,de=te?Object(h.m)(116,"px",!0):null,V=Object(f.internal_inline_style)({height:V}),this.$AF4=Oe,Oe=oe?Object(d.c)("/img/common/ic_sunflower_loading.png",-1):null,Object(f.internal_inline_style)({height:"50px"})),we=te?[]:Z.map((function(e,t){e={$original:Object(f.internal_get_original)(e)};var n="item-search-shop-"+t,r="cbihz"+t,a=(p.$AF5Map[r]=be,t=Object(f.genCompid)(_+"cbiizzzzzz"+t,!0),(t=i()(t,2))[0]);return t=t[1],te||f.propsManager.set({data:e.$original,onItemClick:p.$AF5.bind(p,r),hasLocation:re},t,a),{$LS__temp9:n,_$indexKey:r,$compid__2842:t,$original:e.$original}}));return f.propsManager.set({visible:R,animationType:"none"},L,T),te&&f.propsManager.set({src:he,imageStyle:fe,height:de,content:se},I,D),!te&&oe&&f.propsManager.set({enable:!0,duration:2,iterationCount:"infinite",width:"32px",height:"32px"},P,z),Object.assign(this.__state,{anonymousState__temp:Se,anonymousState__temp2:je,anonymousState__temp3:me,anonymousState__temp4:he,anonymousState__temp5:fe,anonymousState__temp6:de,anonymousState__temp7:V,anonymousState__temp10:Oe,anonymousState__temp11:Ce,loopArray1079:we,$compid__2843:L,$compid__2844:I,$compid__2845:P,visible:R,keyWords:X,area_search_shop_tip:ue,alwaysSystem:Q,noData:te,searchShopList:Z,loadingMore:oe,common_cancel:ie}),this.__state}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){}},{key:"$AF2",value:function(e){}},{key:"$AF3",value:function(e){}},{key:"$AF4",value:function(e){}},{key:"$AF5",value:function(e){for(var t,n=arguments.length,r=Array(1<n?n-1:0),a=1;a<n;a++)r[a-1]=arguments[a];return this.$AF5Map[e]&&(t=this.$AF5Map)[e].apply(t,r)}}]),r=u=L,u.$$events=["$AF0","$AF1","$AF2","$AF3","$AF4"],u.$$componentPath="pages/index/store/_shop/search_shop_modal",t=r,Component(n(0).default.createComponent(t))},693:function(e,t,n){e.exports=n.p+"pages/index/store/_shop/search_shop_modal.wxml"}},[[3682,0,1,2,3]]]); 
 			}); 	require("pages/index/store/_shop/search_shop_modal.js");
 		__wxRoute = 'pages/index/store/_shop/shop_label';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/store/_shop/shop_label.js';	define("pages/index/store/_shop/shop_label.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[476],{2063:function(t,e,o){o(689)},2064:function(t,e,o){},3678:function(t,e,o){o.r(e),o(2063),e=o(5);var n,a=o.n(e),s=(e=o(6),e=o.n(e),o(3)),r=o.n(s),p=(s=o(9),o.n(s)),i=(s=o(7),s=o.n(s),o(0)),l=o.n(i);function _(){var t,e;a()(this,_);for(var o=arguments.length,n=Array(o),s=0;s<o;s++)n[s]=arguments[s];return(e=t=r()(this,(t=_.__proto__||Object.getPrototypeOf(_)).call.apply(t,[this].concat(n)))).$usedState=["loopArray1077","labels"],t.customComponents=[],r()(t,e)}o(2064),n=l.a.Component,s()(_,n),e()(_,[{key:"_constructor",value:function(t){p()(_.prototype.__proto__||Object.getPrototypeOf(_.prototype),"_constructor",this).call(this,t),this.$$refs=new l.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=(o=this.__props).labels,e=o.shopState,o=t?t.map((function(o,n){o={$original:Object(i.internal_get_original)(o)};var a=1===e||2===e||8===e;return{isLast:n=t.length-1===n,grayColor:a,$LS__temp2:t?Object(i.internal_inline_style)({opacity:a?.5:1}):null,$original:o.$original}})):[];return Object.assign(this.__state,{loopArray1077:o,labels:t}),this.__state}}]),n=s=_,s.$$events=[],s.$$componentPath="pages/index/store/_shop/shop_label",e=n,Component(o(0).default.createComponent(e))},689:function(t,e,o){t.exports=o.p+"pages/index/store/_shop/shop_label.wxml"}},[[3678,0,1,2]]]); 
 			}); 	require("pages/index/store/_shop/shop_label.js");
 		__wxRoute = 'pages/index/store/_shop/shop_skeleton';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/store/_shop/shop_skeleton.js';	define("pages/index/store/_shop/shop_skeleton.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[477],{2065:function(t,o,e){e(690)},2066:function(t,o,e){},3679:function(t,o,e){e.r(o),e(2065),o=e(5);var n,r=e.n(o),s=(o=e(6),o=e.n(o),e(3)),a=e.n(s),p=(s=e(9),e.n(s)),i=(s=e(7),s=e.n(s),e(0)),c=e.n(i);function _(){var t,o;r()(this,_);for(var e=arguments.length,n=Array(e),s=0;s<e;s++)n[s]=arguments[s];return(o=t=a()(this,(t=_.__proto__||Object.getPrototypeOf(_)).call.apply(t,[this].concat(n)))).$usedState=["loopArray1078","countArr"],t.customComponents=[],a()(t,o)}e(2066),n=c.a.Component,s()(_,n),o()(_,[{key:"_constructor",value:function(t){p()(_.prototype.__proto__||Object.getPrototypeOf(_.prototype),"_constructor",this).call(this,t),this.$$refs=new c.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t,o=void 0===(t=(this.__props||{}).count)?1:t,e=(t=Object(i.useMemo)((function(){return Array(o).fill(o)}),[o])).map((function(t,o){return{$LS__temp2:"ss_"+o,$original:(t={$original:Object(i.internal_get_original)(t)}).$original}}));return Object.assign(this.__state,{loopArray1078:e,countArr:t}),this.__state}}]),n=s=_,s.$$events=[],s.$$componentPath="pages/index/store/_shop/shop_skeleton",o=n,c.a.memo(o),Component(e(0).default.createComponent(o))},690:function(t,o,e){t.exports=e.p+"pages/index/store/_shop/shop_skeleton.wxml"}},[[3679,0,1,2]]]); 
 			}); 	require("pages/index/store/_shop/shop_skeleton.js");
 		__wxRoute = 'pages/index/store/_shop/status_tag';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/store/_shop/status_tag.js';	define("pages/index/store/_shop/status_tag.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[478],{2061:function(t,o,n){n(688)},2062:function(t,o,n){},3677:function(t,o,n){n.r(o),n(2061),o=n(5);var e,s=n.n(o),a=(o=n(6),o=n.n(o),n(3)),i=n.n(a),r=(a=n(9),n.n(a)),p=(a=n(7),a=n.n(a),n(0)),_=n.n(p),c=n(19);function u(){var t,o;s()(this,u);for(var n=arguments.length,e=Array(n),a=0;a<n;a++)e[a]=arguments[a];return(o=t=i()(this,(t=u.__proto__||Object.getPrototypeOf(u)).call.apply(t,[this].concat(e)))).$usedState=["anonymousState__temp","anonymousState__temp2","text","imgSrc","showMargin"],t.customComponents=[],i()(t,o)}n(2062),e=_.a.Component,a()(u,e),o()(u,[{key:"_constructor",value:function(t){r()(u.prototype.__proto__||Object.getPrototypeOf(u.prototype),"_constructor",this).call(this,t),this.$$refs=new _.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=(u=this.__props).text,o=void 0===(o=u.imgSrc)?"":o,n=u.color,e=void 0===(e=u.fontSize)?20:e,s=void 0===(s=u.backgroundColor)?"#FEFFFA":s,a=u.margin,i=u.width,r=u.fontFamily,_=u.position,u=u.top;return(t=void 0===t?"":t)||o?(n={color:void 0===n?"#DBA871":n,fontSize:Object(c.k)(e)},a&&(n.margin=a),r&&(n.fontFamily=r),_&&(n.position=_),u&&(n.top=u),(e={}).backgroundColor=s,i&&(e.width=Object(c.k)(i)),a=!["transparent","#FEFFFA"].includes(s)||o,r=Object(p.internal_inline_style)(e),_=Object(p.internal_inline_style)(n),Object.assign(this.__state,{anonymousState__temp:r,anonymousState__temp2:_,text:t,imgSrc:o,showMargin:a}),this.__state):null}}]),e=a=u,a.$$events=[],a.$$componentPath="pages/index/store/_shop/status_tag",o=e,Component(n(0).default.createComponent(o))},688:function(t,o,n){t.exports=n.p+"pages/index/store/_shop/status_tag.wxml"}},[[3677,0,1,2,3]]]); 
 			}); 	require("pages/index/store/_shop/status_tag.js");
 		__wxRoute = 'pages/index/store/choose_area/_choose_area/area_list';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/store/choose_area/_choose_area/area_list.js';	define("pages/index/store/choose_area/_choose_area/area_list.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[479],{2077:function(t,e,n){n(696)},2078:function(t,e,n){},3265:function(t,e,n){n.r(e),n(2077),e=n(1);var a,o=n.n(e),r=(e=n(5),n.n(e)),i=(e=n(6),e=n.n(e),n(3)),s=n.n(i),c=(i=n(9),n.n(i)),p=(i=n(7),i=n.n(i),n(0)),_=n.n(p),l=n(19);function u(){var t,e;r()(this,u);for(var n=arguments.length,a=Array(n),o=0;o<n;o++)a[o]=arguments[o];return(e=t=s()(this,(t=u.__proto__||Object.getPrototypeOf(u)).call.apply(t,[this].concat(a)))).$usedState=["anonymousState__temp","loopArray1076","data"],t.$AF0Map={},t.customComponents=["ItemArea"],s()(t,e)}n(2078),a=_.a.Component,i()(u,a),e()(u,[{key:"_constructor",value:function(t){c()(u.prototype.__proto__||Object.getPrototypeOf(u.prototype),"_constructor",this).call(this,t),this.$$refs=new _.a.RefsArray}},{key:"_createData",value:function(){var t=this,e=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),n=(r=this.__props).data,a=r.onItemClick,r=Object(l.d)(89,!1,!1),i=Object(p.useState)(1),s=(i=o()(i,2))[1],c=Object(p.useCallback)((function(t,e,o){0<n.length&&(n.forEach((function(t){return t.checked=!1})),n[o].checked=!0,a&&a(n[o],o),s((function(t){return t+1})))}),[n,a]);return i=Object(p.internal_inline_style)({height:r,backgroundColor:"#FEFFFA"}),r=n?n.map((function(a,r){a={$original:Object(p.internal_get_original)(a)};var i=n?"area-list-item-"+a.$original.code:null,s="cbifz"+r,_=(t.$AF0Map[s]=c,Object(p.genCompid)(e+"cbigzzzzzz"+r,!0)),l=(_=o()(_,2))[0];return _=_[1],p.propsManager.set({index:r,data:a.$original,onClick:t.$AF0.bind(t,s)},_,l),{$LS__temp3:i,_$indexKey:s,$compid__2839:_,$original:a.$original}})):[],Object.assign(this.__state,{anonymousState__temp:i,loopArray1076:r,data:n}),this.__state}},{key:"$AF0",value:function(t){for(var e,n=arguments.length,a=Array(1<n?n-1:0),o=1;o<n;o++)a[o-1]=arguments[o];return this.$AF0Map[t]&&(e=this.$AF0Map)[t].apply(e,a)}}]),a=i=u,i.$$events=[],i.$$componentPath="pages/index/store/choose_area/_choose_area/area_list",e=a,Component(n(0).default.createComponent(e))},696:function(t,e,n){t.exports=n.p+"pages/index/store/choose_area/_choose_area/area_list.wxml"}},[[3265,0,1,2,3]]]); 
 			}); 	require("pages/index/store/choose_area/_choose_area/area_list.js");
 		__wxRoute = 'pages/index/store/choose_area/_choose_area/item_area';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/store/choose_area/_choose_area/item_area.js';	define("pages/index/store/choose_area/_choose_area/item_area.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[480],{2079:function(t,e,o){o(697)},2080:function(t,e,o){},3686:function(t,e,o){o.r(e),o(2079),e=o(5);var n,a=o.n(e),s=(e=o(6),e=o.n(e),o(3)),c=o.n(s),r=(s=o(9),o.n(s)),_=(s=o(7),s=o.n(s),o(0)),p=o.n(_),i=o(11);function u(){var t,e;a()(this,u);for(var o=arguments.length,n=Array(o),s=0;s<o;s++)n[s]=arguments[s];return(e=t=c()(this,(t=u.__proto__||Object.getPrototypeOf(u)).call.apply(t,[this].concat(n)))).$usedState=["anonymousState__temp","data"],t.customComponents=[],c()(t,e)}o(2080),n=p.a.Component,s()(u,n),e()(u,[{key:"_constructor",value:function(t){r()(u.prototype.__proto__||Object.getPrototypeOf(u.prototype),"_constructor",this).call(this,t),this.$$refs=new p.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=(n=this.__props).index,e=n.data,o=n.onClick,n=Object(_.useCallback)((function(){e&&o&&o(e.name,e.code,t)}),[e,t,o]);return this.$AF0=n,n=e&&e.checked?Object(i.c)("/img/choose_store/menu_icon_check.png",-1):null,Object.assign(this.__state,{anonymousState__temp:n,data:e}),this.__state}},{key:"$AF0",value:function(t){}}]),n=s=u,s.$$events=["$AF0"],s.$$componentPath="pages/index/store/choose_area/_choose_area/item_area",e=n,Component(o(0).default.createComponent(e))},697:function(t,e,o){t.exports=o.p+"pages/index/store/choose_area/_choose_area/item_area.wxml"}},[[3686,0,1,2,3]]]); 
 			}); 	require("pages/index/store/choose_area/_choose_area/item_area.js");
 		__wxRoute = 'pages/index/store/choose_area_v2/_choose_area/navbar';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/store/choose_area_v2/_choose_area/navbar.js';	define("pages/index/store/choose_area_v2/_choose_area/navbar.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[482],{2081:function(t,e,o){o(698)},2082:function(t,e,o){},3687:function(t,e,o){o.r(e),o(2081),e=o(5);var n,a=o.n(e),s=(e=o(6),e=o.n(e),o(3)),c=o.n(s),r=(s=o(9),o.n(s)),_=(s=o(7),s=o.n(s),o(0)),i=o.n(_),p=o(44),h=(o(2082),o(11)),u=o(49);function m(){var t,e;a()(this,m);for(var o=arguments.length,n=Array(o),s=0;s<o;s++)n[s]=arguments[s];return(e=t=c()(this,(t=m.__proto__||Object.getPrototypeOf(m)).call.apply(t,[this].concat(n)))).$usedState=["anonymousState__temp2","anonymousState__temp4","showSearch","anonymousState__temp","title"],t.customComponents=[],c()(t,e)}n=i.a.Component,s()(m,n),e()(m,[{key:"_constructor",value:function(t){r()(m.prototype.__proto__||Object.getPrototypeOf(m.prototype),"_constructor",this).call(this,t),this.$$refs=new i.a.RefsArray}},{key:"_createData",value:function(){var t=this,e=void 0===(e=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},a=this.__props).title)?"更换城市":e,o=a.showSearch,n=a.onClickSearch,a=a.onBack,s=Object(u.a)("index").area_search_city_tip,c=(s=o?function(e){return t.$AF1=n,{anonymousState__temp5:Object(h.c)("/img/choose_area/search-icon.png"),tip:e}}(void 0===s?"":s):null,Object(_.internal_inline_style)({paddingTop:p.b.systemInfo.statusBarHeight+"px"})),r=Object(h.c)("/img/common/nav-icon-black.png");return this.$AF0=a,Object.assign(this.__state,{anonymousState__temp2:c,anonymousState__temp4:r,showSearch:o,anonymousState__temp:s,title:e}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){}}]),n=s=m,s.$$events=["$AF0","$AF1"],s.$$componentPath="pages/index/store/choose_area_v2/_choose_area/navbar",e=n,Component(o(0).default.createComponent(e))},698:function(t,e,o){t.exports=o.p+"pages/index/store/choose_area_v2/_choose_area/navbar.wxml"}},[[3687,0,1,2,3]]]); 
 			}); 	require("pages/index/store/choose_area_v2/_choose_area/navbar.js");
 		__wxRoute = 'pages/index/store/choose_area_v2/_choose_area/tab_domestic';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/store/choose_area_v2/_choose_area/tab_domestic.js';	define("pages/index/store/choose_area_v2/_choose_area/tab_domestic.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[483],{2083:function(t,e,n){n(699)},2084:function(t,e,n){},3688:function(t,e,n){n.r(e),n(2083),e=n(2);var o=n.n(e),i=(e=n(8),n.n(e)),a=(e=n(1),n.n(e)),r=(e=n(5),n.n(e)),c=(e=n(6),e=n.n(e),n(3)),s=n.n(c),u=(c=n(9),n.n(c)),p=(c=n(7),c=n.n(c),n(0)),l=n.n(p),_=n(29),h=n(4),y=(n(2084),n(18)),f=n(82),$=n(196),g=n(49),m=n(11),A=n(33),b=n.n(A),d=n(60),v=n(195);function O(){var t,e;r()(this,O);for(var n=arguments.length,o=Array(n),i=0;i<n;i++)o[i]=arguments[i];return(e=t=s()(this,(t=O.__proto__||Object.getPrototypeOf(O)).call.apply(t,[this].concat(o)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","cityListMap","loopArray1054","loopArray1055","loopArray1056","$compid__2790","scrollIntoView","isTouch","showHistoryList","historyList","initialList","area_history_city","history"],t.$AF0Map={},t.$AF1Map={},t.$AF7Map={},t.customComponents=["HeyteaImage"],s()(t,e)}A=l.a.Component,c()(O,A),e()(O,[{key:"_constructor",value:function(t){u()(O.prototype.__proto__||Object.getPrototypeOf(O.prototype),"_constructor",this).call(this,t),this.$$refs=new l.a.RefsArray}},{key:"_createData",value:function(){var t,e=this,n=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),r=Object(p.genCompid)(n+"$compid__2790"),c=(r=a()(r,2))[0],s=(r=r[1],void 0===(u=(O=this.__props).chinaAreas)?[]:u),u=O.scrollHeight,A=void 0!==(O=O.isAreaToShop)&&O,O=Object(p.useState)([]),j=(O=a()(O,2))[0],F=O[1],S=(O=Object(p.useState)({}),(O=a()(O,2))[0]),k=O[1],M=(O=Object(p.useState)(""),(O=a()(O,2))[0]),x=O[1],w=(O=Object(p.useState)(!1),(O=a()(O,2))[0]),C=O[1],L=(O=Object(p.useMemo)((function(){return Object.keys(S)}),[S]),Object(p.useRef)([])),z=Object(p.useScope)(),T=Object(p.useRef)(),P=void 0===(P=Object(g.a)("index").area_history_city)?"":P,H=Object(g.a)("common").history,R=Object(p.useCallback)((function(){var t={};s.sort((function(t,e){return t.initial_alphabet.charCodeAt(0)-e.initial_alphabet.charCodeAt(0)})).forEach((function(e){t[e.initial_alphabet]?t[e.initial_alphabet].push(e):t[e.initial_alphabet]=[e]})),k(t)}),[s]),E=(t=i()(o.a.mark((function t(){var n,i;return o.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(s.length){t.next=2;break}return t.abrupt("return");case 2:return n=function(t){var e=s.find((function(e){return e.city_code===t.city_code}));return e?{city_code:e.city_code,city:e.city,country_code:t.country_code}:t},t.next=5,Object($.a)();case 5:if(t.t0=t.sent,t.t0){t.next=8;break}t.t0=[];case 8:t.t1=n,i=t.t0.map(t.t1),F(i);case 11:case"end":return t.stop()}}),t,e)}))),function(){return t.apply(this,arguments)}),I=function(t){x(t)},K=function(){T.current=setTimeout((function(){C(!0)}),300)},J=function(){T.current&&clearTimeout(T.current),setTimeout((function(){C(!1)}),110)},N=Object(d.a)((function(t){t.stopPropagation();var e=(t=t.changedTouches[0])&&t.pageY;t=L.current.find((function(t){if(e>t.top&&e<t.bottom)return!0})),x(t?t.id:"")}),100),V=Object(f.c)((function(t){t={city:{name:t.city,city_code:t.city_code},country:{code:"156"}},A?(y.b.to(h.u.chooseShop+"?areaToShop=1"),v.a.setStoreSelectArea(t)):(_.a.emit(h.f.storeSelectArea,t),y.b.back())}),500),D=(Object(p.useEffect)((function(){R(),E()}),[R]),Object(p.useEffect)((function(){l.a.createSelectorQuery().in(z).selectAll(".anchor").boundingClientRect().exec((function(t){t=a()(t,1)[0],L.current=t||[]}))}),[O,j]),!!j.length),Q=(u=Object(p.internal_inline_style)({height:u}),this.$AF3=K,this.$AF4=J,this.$AF5=N,this.$AF6=function(){return I("history")},K=j.length?b()("anchor-popover history","history"===M&&w&&"show"):null,J=j.length?Object(m.c)("/img/choose_area/popover.png"):null,N=D?j.map((function(t,n){return t={$original:Object(p.internal_get_original)(t)},e.$AF0Map[n="cahgz"+n]=function(){return V(t.$original)},{_$indexKey:n,$original:t.$original}})):[],O.map((function(t,n){return t={$original:Object(p.internal_get_original)(t)},{$AC__160:S[t.$original].map((function(t,o){return t={$original:Object(p.internal_get_original)(t)},e.$AF1Map[o=`cahhz${n}-`+o]=function(){return V(t.$original)},{_$indexKey2:o,$original:t.$original}})),$original:t.$original}}))),Y=O.map((function(t,o){t={$original:Object(p.internal_get_original)(t)};var i="cahiz"+o,r=(e.$AF7Map[i]=function(){return I(t.$original)},b()("anchor-popover",M===t.$original&&w&&"show")),c=Object(m.c)("/img/choose_area/popover.png"),s=(o=Object(p.genCompid)(n+"cahjzzzzzz"+o,!0),(o=a()(o,2))[0]);return p.propsManager.set({className:"anchor-popover-img",src:c},o=o[1],s),{_$indexKey3:i,$LS__temp5:r,$LS__temp7:c,$compid__2789:o,$original:t.$original}}));return j.length&&p.propsManager.set({className:"anchor-popover-img",src:J},r,c),Object.assign(this.__state,{anonymousState__temp:u,anonymousState__temp2:K,anonymousState__temp3:J,cityListMap:S,loopArray1054:N,loopArray1055:Q,loopArray1056:Y,$compid__2790:r,scrollIntoView:M,isTouch:w,showHistoryList:D,historyList:j,initialList:O,area_history_city:P,history:H}),this.__state}},{key:"$AF0",value:function(t){for(var e,n=arguments.length,o=Array(1<n?n-1:0),i=1;i<n;i++)o[i-1]=arguments[i];return this.$AF0Map[t]&&(e=this.$AF0Map)[t].apply(e,o)}},{key:"$AF1",value:function(t){for(var e,n=arguments.length,o=Array(1<n?n-1:0),i=1;i<n;i++)o[i-1]=arguments[i];return this.$AF1Map[t]&&(e=this.$AF1Map)[t].apply(e,o)}},{key:"$AF3",value:function(t){}},{key:"$AF4",value:function(t){}},{key:"$AF5",value:function(t){t.stopPropagation()}},{key:"$AF6",value:function(t){}},{key:"$AF7",value:function(t){for(var e,n=arguments.length,o=Array(1<n?n-1:0),i=1;i<n;i++)o[i-1]=arguments[i];return this.$AF7Map[t]&&(e=this.$AF7Map)[t].apply(e,o)}}]),A=c=O,c.$$events=["$AF0","$AF1","$AF3","$AF4","$AF5","$AF6","$AF7"],c.$$componentPath="pages/index/store/choose_area_v2/_choose_area/tab_domestic",e=A,Component(n(0).default.createComponent(e))},699:function(t,e,n){t.exports=n.p+"pages/index/store/choose_area_v2/_choose_area/tab_domestic.wxml"}},[[3688,0,1,2,3]]]); 
 			}); 	require("pages/index/store/choose_area_v2/_choose_area/tab_domestic.js");
 		__wxRoute = 'pages/index/store/choose_area_v2/_choose_area/tab_overseas';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/store/choose_area_v2/_choose_area/tab_overseas.js';	define("pages/index/store/choose_area_v2/_choose_area/tab_overseas.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[484],{2085:function(t,e,o){o(700)},2086:function(t,e,o){},3689:function(t,e,o){o.r(e),o(2085),e=o(5);var a,n=o.n(e),r=(e=o(6),e=o.n(e),o(3)),i=o.n(r),s=(r=o(9),o.n(r)),c=(r=o(7),r=o.n(r),o(0)),_=o.n(c),p=(o(2086),o(29)),u=o(4),l=o(18),h=o(82),y=o(195);function f(){var t,e;n()(this,f);for(var o=arguments.length,a=Array(o),r=0;r<o;r++)a[r]=arguments[r];return(e=t=i()(this,(t=f.__proto__||Object.getPrototypeOf(f)).call.apply(t,[this].concat(a)))).$usedState=["anonymousState__temp","loopArray1053","abroadAreas"],t.$AF0Map={},t.customComponents=[],i()(t,e)}a=_.a.Component,r()(f,a),e()(f,[{key:"_constructor",value:function(t){s()(f.prototype.__proto__||Object.getPrototypeOf(f.prototype),"_constructor",this).call(this,t),this.$$refs=new _.a.RefsArray}},{key:"_createData",value:function(){var t=this,e=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},r=this.__props).scrollHeight,o=void 0===(i=r.abroadAreas)?[]:i,a=void 0!==(i=r.isAreaToShop)&&i,n=Object(h.c)((function(t){var e=o.find((function(e){return e.cities.some((function(e){return e.city_code===t.city_code}))}));e&&(e={city:{name:t.city,city_code:t.city_code},country:{code:e.country_code}},a?(l.b.to(u.u.chooseShop+"?areaToShop=1"),y.a.setStoreSelectArea(e)):(p.a.emit(u.f.storeSelectArea,e),l.b.back()))}),500),r=Object(c.internal_inline_style)({height:e}),i=o.map((function(e,o){return{$AC__159:(e={$original:Object(c.internal_get_original)(e)}).$original.cities.map((function(e,a){return e={$original:Object(c.internal_get_original)(e)},t.$AF0Map[a=`cahfz${o}-`+a]=function(){return n(e.$original)},{_$indexKey:a,$original:e.$original}})),$original:e.$original}}));return Object.assign(this.__state,{anonymousState__temp:r,loopArray1053:i,abroadAreas:o}),this.__state}},{key:"$AF0",value:function(t){for(var e,o=arguments.length,a=Array(1<o?o-1:0),n=1;n<o;n++)a[n-1]=arguments[n];return this.$AF0Map[t]&&(e=this.$AF0Map)[t].apply(e,a)}}]),a=r=f,r.$$events=["$AF0"],r.$$componentPath="pages/index/store/choose_area_v2/_choose_area/tab_overseas",e=a,Component(o(0).default.createComponent(e))},700:function(t,e,o){t.exports=o.p+"pages/index/store/choose_area_v2/_choose_area/tab_overseas.wxml"}},[[3689,0,1,2,3]]]); 
 			}); 	require("pages/index/store/choose_area_v2/_choose_area/tab_overseas.js");
 		__wxRoute = 'pages/index/store/choose_shop/tab_select_shop';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/store/choose_shop/tab_select_shop.js';	define("pages/index/store/choose_shop/tab_select_shop.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[487],{2057:function(t,e,o){o(686)},2058:function(t,e,o){},3675:function(t,e,o){o.r(e),o(2057),e=o(27);var n,a=o.n(e),r=(e=o(2),o.n(e)),i=(e=o(8),o.n(e)),s=(e=o(16),o.n(e)),c=(e=o(1),o.n(e)),u=(e=o(5),o.n(e)),p=(e=o(6),e=o.n(e),o(3)),d=o.n(p),l=(p=o(9),o.n(p)),h=(p=o(7),p=o.n(p),o(11)),_=o(40),m=o(31),g=o(0),f=o.n(g),b=o(46),y=o(13),v=o(12),x=o(21),k=o(18),S=o(4),L=o(26),A=o(29),$=o(30),w=o(14),O=o(10),j=o(24),I=o(79),C=o(201),M=o(36),F=o(128),N=o(196),P=(o(2058),o(28)),T=o(44),B=o(195),z=S.c.routes,D=S.c.hosts,R=void 0;function U(){var t,e;u()(this,U);for(var o=arguments.length,n=Array(o),a=0;a<o;a++)n[a]=arguments[a];return(e=t=d()(this,(t=U.__proto__||Object.getPrototypeOf(U)).call.apply(t,[this].concat(n)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","anonymousState__temp5","anonymousState__temp6","anonymousState__temp7","anonymousState__temp8","anonymousState__temp13","anonymousState__temp14","state","loopArray1084","$compid__2855","$compid__2856","showSearchOpt","searchClosetNoStockShop","couponNo","activityNo","hosts","area_loading","sellout_store_list_tip","common_no_location_tip","common_to_authorize_location","store_goods_sold_out","store_buy_other_goods","couponId","store_area_no_active_store","common_no_more","isFromBusyManual"],t.$AF7Map={},t.customComponents=["ItemShop","ShopSkeleton","NoMore","RotateView"],d()(t,e)}n=f.a.Component,p()(U,n),e()(U,[{key:"_constructor",value:function(t){l()(U.prototype.__proto__||Object.getPrototypeOf(U.prototype),"_constructor",this).call(this,t),this.$$refs=new f.a.RefsArray}},{key:"_createData",value:function(){var t,e,o,n,u,p,d,l,U,E,H,J=this,V=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),q=Object(g.genCompid)(V+"$compid__2855"),K=(q=c()(q,2))[0],Z=(q=q[1],Object(g.genCompid)(V+"$compid__2856")),G=(Z=c()(Z,2))[0],Q=(Z=Z[1],this.__props),W=Q.onOpenSearchModal,X=Q.partyId,Y=void 0===(_t=Q.creatParty)?"":_t,tt=void 0===(_t=Q.isEntertain)?"":_t,et=void 0===(_t=Q.activityNo)?"":_t,ot=Q.roomId,nt=void 0===(_t=Q.couponId)?"":_t,at=void 0===(_t=Q.couponNo)?"":_t,rt=void 0!==(_t=Q.isAreaToShop)&&_t,it=O.a.getLang(_t=(w.a||{}).lang,"index").sellout_store_list_tip,st=(ut=O.a.getLang(_t,"common")).common_to_authorize_location,ct=ut.common_no_location_tip,ut=ut.common_no_more,pt=(_t=O.a.getLang(_t,"index")).area_loading,dt=_t.store_forbid_online_order,lt=_t.store_goods_sold_out,ht=_t.store_buy_other_goods,_t=_t.store_area_no_active_store,mt=Object(g.useRef)(!1),gt=Object(g.useRef)(void 0),ft=Object(g.useRef)(),bt=x.e.searchClosetNoStockShop,yt=void 0===(Ft=(kt=bt||{}).skuNo)?"":Ft,vt=void 0!==(Ft=kt.isHomeSetOut)&&Ft,xt=!(bt.src&&bt.name||at),kt=Object(g.useReducer)((function(t,e){return s()({},t,e)}),{latitude:23.132309,longitude:113.324686,selectAddress:"广州市",shopList:[],itemSelectedIndex:0,loading:!0,isAuth:!0,loadingMore:!1,originList:[],scrollTop:0}),St=(Ft=c()(kt,2))[0],Lt=Ft[1],At=(t=i()(r.a.mark((function t(e,o,n,a,i){var s,c,u,p,d,l,h,m,g,f;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:t.prev=0,Lt({loading:!0,originList:[]}),s={},u=void 0===(u=((c=(j.a.isPartyMode?j.a:x.e).shop)||{}).id)?0:u,p=void 0===(p=(p=x.e.takeoutAddress||{}).id)?0:p,d=!!x.e.takeoutAddress,e&&(s.countryCode=e),o&&(s.cityCode=o),"1"===Y||X?s.type=1:"1"!==tt&&!ot||(s.type=3),h=l=0,w.a.userLocation.longitude&&w.a.userLocation.latitude?(l=w.a.userLocation.longitude,h=w.a.userLocation.latitude,t.next=20):t.next=16;break;case 16:return t.next=18,Object(b.b)();case 18:(g=t.sent)&&(l=g.longitude,h=g.latitude,w.a.setUserLocation(g));case 20:if(s.userLocation=a||l+","+h,s.userLocation&&"0,0"!==s.userLocation||s.cityCode||(s.countryCode="156",s.cityCode="156440100"),m={isTakeaway:d,skuNos:yt,shopId:u},l&&h&&(m.longitude=l,m.latitude=h),vt&&(m.shopId=Object(C.a)(),m.from=1),d&&(m.address_id=p),s.loadShopIds=g=i||[],m.loadShopIds=g,"1"!==Y&&!X||(s.isFrom="party"),s.topShopId=u,m.topShopId=u,at)return t.next=35,Object(_.n)({isTakeaway:d,couponNo:at,longitude:+c.longitude,latitude:+c.latitude,loadShopIds:g,topShopId:u});t.next=38;break;case 35:t.t0=t.sent,t.next=48;break;case 38:if(xt){t.next=44;break}return t.next=41,Object(_.w)(m);case 41:t.t1=t.sent,t.next=47;break;case 44:return t.next=46,Object(_.Z)(s);case 46:t.t1=t.sent;case 47:t.t0=t.t1;case 48:if((f=t.t0)&&0===f.code&&f.data)return t.abrupt("return",f.data);t.next=51;break;case 51:return t.abrupt("return",{list:[],isLast:!0});case 54:return t.prev=54,t.t2=t.catch(0),L.a.script(t.t2,"pages/index/shop/choose_shop/tab_select_shop",{method:"getShopList"}),Lt({loading:!1}),t.abrupt("return",{list:[],isLast:!0});case 59:case"end":return t.stop()}}),t,J,[[0,54]])}))),function(e,o,n,a,r){return t.apply(this,arguments)}),$t=function(t){var e=!1,o=O.a.getLang("","common"),n=(i=O.a.getLang("","party")).party_reselect,a=i.party_shop_closing_for_night,r=i.party_shop_busy_change_title,i=i.party_shop_busy_tip;return!(!t||(1!==(t=Object(x.g)(t,0))&&8!==t||v.a.showModal({title:a,content:"",cancelColor:"#000",confirmColor:"#DBA871",confirmText:o.common_ok,showCancel:!(e=!0)}),3===t&&(v.a.showModal({title:r,content:i,showCancel:!1,confirmColor:"#DBA871",confirmText:n}),e=!0),2!==t))||e},wt=function(t){var e,o=O.a.getLang("","party"),n=o.party_keep,a=o.party_reselect;return(e=void 0===(e=t.limit_cup)?0:e)<=6&&(v.a.showModal({content:O.a.template(o.party_max_cup_tips,{cup:e}),cancelText:a,cancelColor:"#000000",confirmText:n,confirmColor:"#DEB07F",onConfirmPress:function(){Ot(t,{noCheckCup:!0})}}),!0)},Ot=(e=i()(r.a.mark((function t(e,o){var n,a,i,s,c,u,p;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=e.id,a=e.country_code,i=e.city_code,s=void 0!==(s=(c=o||{}).notCheck)&&s,c=void 0!==(c=c.noCheckCup)&&c,u=bt&&("comboV2"===bt.pageSource||"homeNewProduct"===bt.pageSource),Q.onChooseShop(e))return t.abrupt("return");t.next=6;break;case 6:if(p=P.a.getCurrentRoutePath().includes(z.shopDetail),p=1+Number(p),"1"===Y||X){if(!c&&wt(e))return t.abrupt("return");t.next=11}else t.next=13;break;case 11:if(!s&&$t(e))return t.abrupt("return");t.next=13;break;case 13:if(j.a.isPartyMode)return t.next=16,j.a.changeShop(e.id);t.next=19;break;case 16:return $.a.getInstance().events.trigger(S.c.eventNames.refreshMenu,{clearShop:!0,partyId:X,routeSource:"choose_shop"}),k.b.back(p),t.abrupt("return");case 19:if("1"===Y||x.e.shop.id!==e.id||u){t.next=23;break}return 1===Number(J.__props.isFromBusyManual)?k.b.back(p+1):k.b.back(p),t.abrupt("return");case 23:if("1"!==Y&&x.e.setShop(e),"1"===tt)return k.b.back(p),t.abrupt("return");t.next=28;break;case 28:if("1"===Y)return jt({shop_id:n,country_code:a,city_code:i}),t.abrupt("return");t.next=31;break;case 31:ot?(k.b.back(p),t.next=45):t.next=35;break;case 35:if(nt)return k.b.tab(z.index),t.abrupt("return");t.next=38;break;case 38:if(xt){t.next=42;break}return u?k.b.tab(z.index):k.b.back(p),t.abrupt("return");case 42:e.is_overseas&&$.a.getInstance().events.trigger(S.c.eventNames.refreshMenu,{clearShop:!1,routeSource:"choose_shop"}),k.b.tab(z.index);case 45:case"end":return t.stop()}}),t,J)}))),function(t,o){return e.apply(this,arguments)}),jt=(o=i()(r.a.mark((function t(e){var o,n,a,i,s,c;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=(o=J.__props||{}).setPartyOrder,a=j.a.getCurrSelectPrivilegeNo()||"",n=(e||{}).shop_id,t.next=5,Object(m.n)({shop_id:n,benefit_no:Object(S.j)(e.country_code||"",e.city_code||"")?a:""});case 5:return i=(a=(n=t.sent)||{}).code,s=void 0===(s=a.data)?null:s,0===(i=void 0===i?-1:i)&&(c=void 0===(c=(s||{}).uniqueId)?"":c,o&&o(s),c)&&f.a.reLaunch({url:z.partyRoom+"?no="+c}),t.abrupt("return",i);case 9:case"end":return t.stop()}}),t,J)}))),function(t){return o.apply(this,arguments)}),It=function(t){t&&y.a.postUserBase({type:"click",data:{eventId:"1.86.3.4",shopId:t.id,shopName:t.name}})},Ct=(n=i()(r.a.mark((function t(e){var o,n,a,i,s;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(It(e),2!==(o=Object(x.g)(e,0))||"1"!==Y&&!X){t.next=4;break}return t.abrupt("return");case 4:if(2===o&&"1"===tt)return v.a.showToast({title:dt}),t.abrupt("return");t.next=7;break;case 7:n=x.e.setShowSelloutInvalidTipModal,a=x.e.setSelloutScrollData,i=x.e.setSelloutShopPrePay,s=function(t){n(!1===t),a(bt.categoryId,bt.skuNo,e.can_buy),i({skuNos:bt.skuNo,name:bt.name})},bt.categoryId&&s(!0),Ot(e);case 11:case"end":return t.stop()}}),t,J)}))),function(t){return n.apply(this,arguments)}),Mt=function(t,e){t.is_to_oversea_app?(y.a.postUserBase({type:"show",eventId:"8.317.2.1"}),f.a.navigateToMiniProgram({appId:"wxbf321f36aef1b7da",path:"pages/index/index?shopId="+t.id,extraData:{},complete:function(t){var e=1;"navigateToMiniProgram:ok"===t.errMsg&&(e=2),y.a.postUserBase({type:"click",eventId:"8.317.2.1",data:{button_type:e}})}})):(gt.current=t,Lt({itemSelectedIndex:e,longitude:Number(t.longitude),latitude:Number(t.latitude)}),function(t){J.shakeFlag||(J.shakeFlag=!0,setTimeout((function(){J.shakeFlag=!1}),800),t())}((function(){Ct(t)})),Object(N.b)(t))},Ft=(kt=function(){rt?k.b.back():k.b.to(gt.current?ft.current?z.chooseArea+"?cityCode="+gt.current.city_code+"&districtCode="+ft.current:z.chooseArea+"?cityCode="+gt.current.city_code:z.chooseArea),y.a.postUserBase({type:"click",data:{eventId:"1.86.3.1"}})},function(){W&&W(),y.a.postUserBase({type:"click",data:{eventId:"1.86.3.2"}})}),Nt=(u=i()(r.a.mark((function t(e,o,n,a,i,s){var c,u,p;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,At(e,o,n,a);case 3:p=(c=t.sent).list,c={loading:!1,loadingMore:!c.isLast},p&&(s&&(c.selectAddress=s),0<p.length&&(gt.current=p[0],c.itemSelectedIndex=0,c.longitude=Number(p[0].longitude),c.latitude=Number(p[0].latitude)),c.shopList=p,c.selectAddress=c.selectAddress||p[0]&&p[0].city),c.shopList&&20<c.shopList.length&&(p=Ut(c.shopList,10),u=p.resultList,p=p.originList,c.shopList=u,c.originList=p,c.loadingMore=!!p.length),Lt(c),t.next=14;break;case 11:t.prev=11,t.t0=t.catch(0),L.a.script(t.t0,"pages/index/shop/choose_shop/tab_select_shop",{method:"setShopListChanged"});case 14:case"end":return t.stop()}}),t,J,[[0,11]])}))),function(t,e,o,n,a,r){return u.apply(this,arguments)}),Pt=(p=i()(r.a.mark((function t(){var e,o,n;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,e=(n=(n=(j.a.isPartyMode?j.a:x.e).shop)||{}).id,o=n.country_code,n=n.city_code,t.next=5,Nt(o,n,void 0,void 0,e);case 5:return t.abrupt("return");case 8:t.prev=8,t.t0=t.catch(0),L.a.script(t.t0,"pages/index/shop/choose_shop/tab_select_shop",{method:"initialize"});case 11:case"end":return t.stop()}}),t,J,[[0,8]])}))),function(){return p.apply(this,arguments)}),Tt=(d=i()(r.a.mark((function t(){var e;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,Object(b.b)();case 2:return(e=t.sent)&&w.a.setUserLocation(e),t.next=6,Object(I.a)();case 6:if(e=t.sent,Lt({loading:!1}),e){t.next=11;break}return Object(I.f)((function(t){Lt({loading:-1!==t&&t}),-1===t?Lt({isAuth:!1}):t&&(Lt({isAuth:!0}),Bt())}),{cancelText:"我知道了",onCancelPress:function(){}}),t.abrupt("return",!1);case 11:return t.abrupt("return",!0);case 12:case"end":return t.stop()}}),t,J)}))),function(){return d.apply(this,arguments)}),Bt=(l=i()(r.a.mark((function t(){var e;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,Pt();case 2:if(!rt){t.next=11;break}if(e=B.a.storeSelectArea){t.next=6;break}return t.abrupt("return");case 6:ft.current=void 0,Lt({originList:[],scrollTop:Math.random()}),Nt(e.country&&e.country.code,e.city&&e.city.city_code,void 0,void 0,void 0,e.city&&e.city.name),t.next=12;break;case 11:R=A.a.on(S.f.storeSelectArea,(function(t){return t&&(t.shop?Nt(t.country.code,t.city.city_code,void 0,void 0,t.shop.id):(ft.current=t.district?t.district.code:void 0,Lt({originList:[],scrollTop:Math.random()}),Nt(t.country.code,t.city.city_code,t.district?t.district.code:void 0,void 0,void 0,t.city.name))),!0}));case 12:case"end":return t.stop()}}),t,J)}))),function(){return l.apply(this,arguments)}),zt=(U=i()(r.a.mark((function t(){return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,Tt();case 2:if(!t.sent){t.next=4;break}Bt();case 4:case"end":return t.stop()}}),t,J)}))),function(){return U.apply(this,arguments)}),Dt=(E=i()(r.a.mark((function t(){return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,Object(I.a)();case 2:Lt({isAuth:t.sent});case 4:case"end":return t.stop()}}),t,J)}))),function(){return E.apply(this,arguments)}),Rt=function(){var t=Q.isFromBusyManual,e=St.shopList[0]||(j.a.isPartyMode&&j.a.shop?j.a:x.e).shop;M.b.getInstance().mapShop=e,k.b.to(""+z.shopMap+Object(F.d)({isFromBusyManual:t,partyId:X,couponId:nt,activityNo:et,creatParty:Y}))},Ut=(Object(g.useEffect)((function(){return Dt(),xt&&Bt(),function(){R&&R.remove(),R=void 0}}),[]),Object(g.useEffect)((function(){var t=A.a.on("collectShop",(function(t){var e=t.shopId,o=t.collect;return t=St.shopList.map((function(t){return t.id===e&&(t.collection_flag=o),t})),Lt({shopList:t}),!1}));return function(){t&&t.remove()}}),[St.shopList]),Object(g.useDidShow)((function(){xt||zt()})),function(t,e){var o=[];return new Array(e).fill(void 0).forEach((function(){var e=t.shift();e&&o.push(e)})),{originList:t,resultList:o}}),Et=(H=i()(r.a.mark((function t(){var e,o,n,i;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(mt.current)return t.abrupt("return");t.next=3;break;case 3:if(St.loadingMore){t.next=5;break}return t.abrupt("return");case 5:if(mt.current=!0,St.originList.length)return o=Ut(St.originList,10),e=o.resultList,o=o.originList,Lt({shopList:[].concat(a()(St.shopList),a()(e)),loadingMore:!!o.length}),mt.current=!1,t.abrupt("return");t.next=12;break;case 12:return e=St.shopList.map((function(t){return t.id})),o=St.shopList[0],t.next=16,At(o.country_code,o.city_code,o.district_code,void 0,e);case 16:n=(i=t.sent).list,i=i.isLast,Lt({shopList:[].concat(a()(St.shopList),a()(n)),loadingMore:!i}),mt.current=!1;case 21:case"end":return t.stop()}}),t,J)}))),function(){return H.apply(this,arguments)}),Ht=xt&&St.loading&&!St.shopList.length?Object(h.c)("/img/choose_area/loading-icon.png"):null,Jt=(this.$AF0=kt,kt=xt?Object(h.c)("/img/choose_area/arrow-bottom.png"):null,this.$AF1=Ft,Ft=xt?Object(h.c)("img/choose_area/icon_search.png"):null,xt?Object(h.c)("img/choose_area/icon_map.png"):null),Vt=(this.$AF2=Rt,Rt=Object(g.internal_inline_style)({height:T.b.getPageRemainingHeight(xt?200:0),right:0}),this.$AF3=Et,Et=xt||St.loading||0!==St.shopList.length||at||St.isAuth?null:Object(h.c)("img/common/location_unauth.png"),this.$AF4=function(){Tt()},this.$AF5=function(){if(nt||vt)return k.b.tab(z.menu);k.b.back()},!St.isAuth&&nt?Object(h.c)("img/common/location_unauth.png"):null),qt=(this.$AF6=function(){Tt()},!St.loading&&at?Object(h.c)("img/common/none-shop-list-bg.png"):null),Kt=St.loadingMore?Object(h.c)("/img/common/ic_sunflower_loading.png",-1):null,Zt=0<St.shopList.length?St.shopList.map((function(t,e){var o="shop-item-haha-"+(t={$original:Object(g.internal_get_original)(t)}).$original.id,n="cbjhz"+e,a=(J.$AF7Map[n]=Mt,!at),r=Object(g.genCompid)(V+"cbjizzzzzz"+e,!0),i=(r=c()(r,2))[0];return r=r[1],0<St.shopList.length&&g.propsManager.set({shop:t.$original,onItemClick:J.$AF7.bind(J,n),isStar:t.$original.collection_flag,index:e,selectIndex:St.itemSelectedIndex,hideBusySpecial:!!et||!!Y,showDistance:a},r,i),{$LS__temp10:o,_$indexKey:n,$LS__temp12:a,$compid__2854:r,$original:t.$original}})):[];return 0<St.shopList.length||!St.loading&&at||!St.loading&&et||!xt&&!St.loading||g.propsManager.set({count:3},q,K),St.loadingMore&&g.propsManager.set({enable:!0,duration:2,iterationCount:"infinite",width:"32px",height:"32px"},Z,G),Object.assign(this.__state,{anonymousState__temp:Ht,anonymousState__temp2:kt,anonymousState__temp3:Ft,anonymousState__temp4:Jt,anonymousState__temp5:Rt,anonymousState__temp6:{right:1},anonymousState__temp7:Et,anonymousState__temp8:Vt,anonymousState__temp13:qt,anonymousState__temp14:Kt,state:St,loopArray1084:Zt,$compid__2855:q,$compid__2856:Z,showSearchOpt:xt,searchClosetNoStockShop:bt,couponNo:at,activityNo:et,hosts:D,area_loading:pt,sellout_store_list_tip:it,common_no_location_tip:ct,common_to_authorize_location:st,store_goods_sold_out:lt,store_buy_other_goods:ht,couponId:nt,store_area_no_active_store:_t,common_no_more:ut}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){}},{key:"$AF2",value:function(t){}},{key:"$AF3",value:function(t){}},{key:"$AF4",value:function(t){}},{key:"$AF5",value:function(t){}},{key:"$AF6",value:function(t){}},{key:"$AF7",value:function(t){for(var e,o=arguments.length,n=Array(1<o?o-1:0),a=1;a<o;a++)n[a-1]=arguments[a];return this.$AF7Map[t]&&(e=this.$AF7Map)[t].apply(e,n)}}]),n=p=U,p.$$events=["$AF0","$AF1","$AF2","$AF3","$AF4","$AF5","$AF6"],p.$$componentPath="pages/index/store/choose_shop/tab_select_shop",e=n,f.a.memo(e),Component(o(0).default.createComponent(e))},686:function(t,e,o){t.exports=o.p+"pages/index/store/choose_shop/tab_select_shop.wxml"}},[[3675,0,1,2,3]]]); 
 			}); 	require("pages/index/store/choose_shop/tab_select_shop.js");
 		__wxRoute = 'pages/index/store/choose_shop/tab_star_shop';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/store/choose_shop/tab_star_shop.js';	define("pages/index/store/choose_shop/tab_star_shop.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[488],{2069:function(e,t,n){n(692)},2070:function(e,t,n){},3681:function(e,t,n){n.r(t),n(2069),t=n(2);var a,o=n.n(t),r=(t=n(8),n.n(t)),c=(t=n(1),n.n(t)),s=(t=n(5),n.n(t)),i=(t=n(6),t=n.n(t),n(3)),p=n.n(i),u=(i=n(9),n.n(i)),_=(i=n(7),i=n.n(i),n(0)),l=n.n(_),h=n(40),d=n(31),m=n(46),f=n(12),b=n(28),g=n(11),y=n(21),x=n(18),k=n(26),v=n(30),C=n(4),$=n(14),j=n(10),w=n(24),O=(n(2070),n(29)),S=n(44);function A(){var e,t;s()(this,A);for(var n=arguments.length,a=Array(n),o=0;o<n;o++)a[o]=arguments[o];return(t=e=p()(this,(e=A.__proto__||Object.getPrototypeOf(A)).call.apply(e,[this].concat(a)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp6","anonymousState__temp7","loopArray1080","$compid__2847","shopList","showNoMore","common_no_more","store_collect_default"],e.$AF0Map={},e.$AF1Map={},e.customComponents=["ItemShop","ShopSkeleton","NoMore"],p()(e,t)}a=l.a.Component,i()(A,a),t()(A,[{key:"_constructor",value:function(e){u()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"_constructor",this).call(this,e),this.$$refs=new l.a.RefsArray}},{key:"_createData",value:function(){var e,t,n,a,s=this,i=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),p=Object(_.genCompid)(i+"$compid__2847"),u=(p=c()(p,2))[0],A=(p=p[1],this.__props),M=A.partyId,F=A.creatParty,T=A.isEntertain,L=A.roomId,I=A.currentShow,P=S.b.getPageRemainingHeight(81),N=Object(_.useState)(-1),z=(N=c()(N,2))[0],B=N[1],D=(N=Object(_.useState)([]),(N=c()(N,2))[0]),q=N[1],E=(K=j.a.getLang(N=($.a||{}).lang,"index")).index_uncollect_success,R=K.store_collect_default,J=K.store_commonly_used,K=j.a.getLang(N,"common").common_no_more,H=(N=Object(_.useMemo)((function(){return D&&0<D.length}),[D]),Object(_.useEffect)((function(){var e=O.a.on("collectShop",(function(e){var t=e.shopId,n=e.collect;return e=D.map((function(e){return e.id===t&&(e.collection_flag=n),e})),q(e),!1}));return function(){e&&e.remove()}}),[D]),Object(_.useCallback)((e=r()(o.a.mark((function e(t){var n,a,r;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,Object(m.b)();case 3:return n="0,0",(a=e.sent)&&(n=a.longitude+","+a.latitude),e.next=8,Object(h.B)(n);case 8:if(0===(a=e.sent).code&&a.data){if(r=a.data,"1"===T)return e.abrupt("return",r.filter((function(e){return Object(y.g)(e,y.e.takeoutAddress?1:0)!==y.c.SupportAppointment})));e.next=15}else e.next=16;break;case 15:return e.abrupt("return",r);case 16:return e.abrupt("return",void 0);case 19:return e.prev=19,e.t0=e.catch(0),k.a.script(e.t0,"pages/index/shop/choose_shop/tab_star_shop",{method:"getMyShopList"}),e.abrupt("return",void 0);case 23:case"end":return e.stop()}}),e,s,[[0,19]])}))),function(t){return e.apply(this,arguments)}),[T])),G=Object(_.useCallback)(r()(o.a.mark((function e(){var t,n,a,r,c,i;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,f.a.showLoading({title:""}),e.next=4,H();case 4:if(t=e.sent,f.a.hideLoading(),!t){e.next=15;break}for(n=[],a=0;a<t.length;a++)n.push({shopId:t[a].id});return r=!!y.e.takeoutAddress,e.next=12,Object(h.N)({expectTimeByShopIds:n,showTime:!0,isTakeaway:r});case 12:if(0===(c=e.sent).code&&c.data)for(i=0;i<c.data.length;i++)t[i].making_cups_count=c.data[i].makingCups,t[i].making_order_count=c.data[i].makingOrder,t[i].expect_time=c.data[i].expectTime,t[i].expect_takeaway_time=c.data[i].takeawayTime;q(t);case 15:e.next=21;break;case 17:e.prev=17,e.t0=e.catch(0),f.a.hideLoading(),k.a.script(e.t0,"pages/index/shop/choose_shop/tab_star_shop");case 21:case"end":return e.stop()}}),e,s,[[0,17]])}))),[H]),Q=(r()(o.a.mark((function e(t){var n,a;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=(n=t||{}).shop_id,n=void 0===(n=n.unique_id)?"":n,e.next=3,Object(d.ic)({unique_id:n,shop_id:a});case 3:return e.abrupt("return",void 0===(a=((n=e.sent)||{}).code)?-1:a);case 6:case"end":return e.stop()}}),e,s)}))),function(e){var t,n=!1,a=j.a.getLang("","common"),o=(p=j.a.getLang("","party")).party_keep,r=p.party_reselect,c=p.party_shop_closing_for_night,s=p.party_making_busy,i=p.party_shop_busy_change_title,p=p.party_shop_busy_tip;return!(!e||(1!==(t=Object(y.g)(e,0))&&8!==t||f.a.showModal({title:c,content:"",cancelColor:"#000",confirmColor:"#DBA871",confirmText:a.common_ok,showCancel:!(n=!0)}),3===t&&(f.a.showModal({title:i,content:p,showCancel:!1,confirmColor:"#DBA871",confirmText:r}),n=!0),4===t&&(f.a.showModal({title:s,content:"",cancelText:r,cancelColor:"#343434",confirmText:o,confirmColor:"#DBA871",onConfirmPress:function(){W(e,{notCheck:!0,noCheckCup:!0})}}),n=!0),2!==t))||n}),U=function(e){var t,n=j.a.getLang("","party"),a=n.party_keep,o=n.party_reselect;return(t=void 0===(t=e.limit_cup)?0:t)<=6&&(f.a.showModal({content:j.a.template(n.party_max_cup_tips,{cup:t}),cancelText:o,cancelColor:"#000000",confirmText:a,confirmColor:"#DEB07F",onConfirmPress:function(){W(e,{noCheckCup:!0})}}),!0)},V=(t=r()(o.a.mark((function e(t){var n,a,r,c,i,p;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=(n=s.__props||{}).setPartyOrder,a=(t||{}).shop_id,r=w.a.getCurrSelectPrivilegeNo()||"",e.next=5,Object(d.n)({shop_id:a,benefit_no:Object(C.j)(t.country_code||"",t.city_code||"")?r:""});case 5:return c=(r=(a=e.sent)||{}).code,i=void 0===(i=r.data)?null:i,0===(c=void 0===c?-1:c)&&(p=void 0===(p=(i||{}).uniqueId)?"":p,n&&n(i),p)&&l.a.reLaunch({url:C.u.partyRoom+"?no="+p}),e.abrupt("return",c);case 9:case"end":return e.stop()}}),e,s)}))),function(e){return t.apply(this,arguments)}),W=Object(_.useCallback)((n=r()(o.a.mark((function e(t,n){var a,r,c,i,p,u;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=(c=t||{}).id,r=void 0===(r=c.country_code)?"":r,c=void 0===(c=c.city_code)?"":c,i=void 0!==(i=(p=n||{}).notCheck)&&i,p=void 0!==(p=p.noCheckCup)&&p,A.onChooseShop(t))return e.abrupt("return");e.next=4;break;case 4:if("1"===F||M){if(!p&&U(t))return e.abrupt("return");e.next=7}else e.next=9;break;case 7:if(!i&&Q(t))return e.abrupt("return");e.next=9;break;case 9:if(u=b.a.getCurrentRoutePath().includes(C.u.shopDetail),u=1+Number(u),w.a.isPartyMode)return e.next=14,w.a.changeShop(t.id);e.next=17;break;case 14:return v.a.getInstance().events.trigger(C.c.eventNames.refreshMenu,{routeSource:"choose_shop"}),x.b.back(u),e.abrupt("return");case 17:if("1"!==F&&y.e.shop.id===t.id)return x.b.back(u),e.abrupt("return");e.next=20;break;case 20:if("1"!==F&&y.e.setShop(t),"1"===T)return x.b.back(u),e.abrupt("return");e.next=24;break;case 24:if(v.a.getInstance().events.trigger(C.c.eventNames.refreshMenu,{clearShop:!1,routeSource:"choose_shop"}),O.a.emit("changeShop",{}),"1"===F)return V({shop_id:a,country_code:r,city_code:c}),e.abrupt("return");e.next=30;break;case 30:L?x.b.back(u):x.b.tab(C.u.index);case 31:case"end":return e.stop()}}),e,s)}))),function(e,t){return n.apply(this,arguments)}),[M,F,T,L]),X=Object(_.useCallback)((function(e,t){B(t),W(e)}),[W]),Y=Object(_.useCallback)((a=r()(o.a.mark((function e(t){return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,Object(h.eb)({shopId:t.id,collectionFlag:!1});case 3:0===e.sent.code&&f.a.showToast({icon:"none",title:E}),G(),e.next=11;break;case 8:e.prev=8,e.t0=e.catch(0),k.a.script(e.t0,"pages/index/shop/choose_shop/tab_star_shop");case 11:case"end":return e.stop()}}),e,s,[[0,8]])}))),function(e){return a.apply(this,arguments)}),[E,G]),Z=(Object(_.useEffect)((function(){I&&G()}),[I]),Object(_.internal_inline_style)({height:P})),ee=(P=0<D.length?Object(_.internal_inline_style)({height:P}):null,0<D.length?{right:1}:null),te=0<D.length?Object(_.internal_inline_style)({height:"1px"}):null,ne=Object(g.c)("/img/common/shop-store-empty.png",-1),ae=0<D.length?D.map((function(e,t){var n=(e={$original:Object(_.internal_get_original)(e)}).$original.frequently_used?J:void 0,a=e.$original.collection_flag,o="1"===T||L?4:"1"===F||M?3:1,r=0<D.length?"star-shop-item-"+e.$original.id:null,p="cbijz"+t,u=(s.$AF0Map[p]=X,"cbjaz"+t),l=(s.$AF1Map[u]=Y,Object(_.genCompid)(i+"cbjbzzzzzz"+t,!0)),h=(l=c()(l,2))[0];return l=l[1],0<D.length&&_.propsManager.set({isStar:a,shop:e.$original,index:t,selectIndex:z,onItemClick:s.$AF0.bind(s,p),pageType:o,starName:n,onCancelStar:s.$AF1.bind(s,u)},l,h),{starName:n,isStar:a,pageType:o,$LS__temp5:r,_$indexKey:p,_$indexKey2:u,$compid__2846:l,$original:e.$original}})):[];return 0<D.length&&_.propsManager.set({count:3},p,u),Object.assign(this.__state,{anonymousState__temp:Z,anonymousState__temp2:P,anonymousState__temp3:ee,anonymousState__temp6:te,anonymousState__temp7:ne,loopArray1080:ae,$compid__2847:p,shopList:D,showNoMore:N,common_no_more:K,store_collect_default:R}),this.__state}},{key:"$AF0",value:function(e){for(var t,n=arguments.length,a=Array(1<n?n-1:0),o=1;o<n;o++)a[o-1]=arguments[o];return this.$AF0Map[e]&&(t=this.$AF0Map)[e].apply(t,a)}},{key:"$AF1",value:function(e){for(var t,n=arguments.length,a=Array(1<n?n-1:0),o=1;o<n;o++)a[o-1]=arguments[o];return this.$AF1Map[e]&&(t=this.$AF1Map)[e].apply(t,a)}}]),a=i=A,i.$$events=[],i.$$componentPath="pages/index/store/choose_shop/tab_star_shop",t=a,l.a.memo(t),Component(n(0).default.createComponent(t))},692:function(e,t,n){e.exports=n.p+"pages/index/store/choose_shop/tab_star_shop.wxml"}},[[3681,0,1,2,3]]]); 
 			}); 	require("pages/index/store/choose_shop/tab_star_shop.js");
 		__wxRoute = 'pages/index/store/young_shop_list/item_shop';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/store/young_shop_list/item_shop.js';	define("pages/index/store/young_shop_list/item_shop.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[495],{2089:function(t,e,o){o(702)},2090:function(t,e,o){},3691:function(t,e,o){o.r(e),o(2089),e=o(5);var s=o.n(e),n=(e=o(6),e=o.n(e),o(3)),a=o.n(n),i=(n=o(9),o.n(n)),p=(n=o(7),n=o.n(n),o(0)),r=o.n(p),h=o(11),c=o(10),_=o(4),u=o(14),d=o(88),m=o(18);function l(){var t,e;s()(this,l);for(var o=arguments.length,n=Array(o),i=0;i<o;i++)n[i]=arguments[i];return(e=t=a()(this,(e=l.__proto__||Object.getPrototypeOf(l)).call.apply(e,[this].concat(n)))).$usedState=["anonymousState__temp","anonymousState__temp2","is_tea_house","distanceWithUnit","showDistance","isTakeaway","name","address","shopStateVo","shop"],t.initialize=function(){var e=(o=t.props.shop).distance,o=void 0===(o=o.address)?"":o,s="";e&&(s=e<1e3?e+"m":Object(d.a)(e)+"km"),t.setState({shopStateVo:{distanceWithUnit:s,address:o}})},t.handleConfirmClick=function(e){e.stopPropagation(),m.b.to(_.u.shopDetail+"?shopId="+(e=t.props.shop).id+"&isFrom=young")},t.customComponents=[],a()(t,e)}o(2090),p=r.a.Component,n()(l,p),e()(l,[{key:"_constructor",value:function(t){i()(l.prototype.__proto__||Object.getPrototypeOf(l.prototype),"_constructor",this).call(this,t),this.state={shopStateVo:{distanceWithUnit:"",address:""}},this.$$refs=new r.a.RefsArray}},{key:"componentWillMount",value:function(){this.initialize()}},{key:"_createData",value:function(){var t=this,e=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},s=this.__props).shop,o=void 0===(o=s.showDistance)||o,s=s.isTakeaway,n=this.__state.shopStateVo,a=Object(c.b)("index").store_distance_self,i=n.distanceWithUnit,p=(n=n.address,void 0===(p=(e=e||{}).name)?"":p),r=(e=e.is_tea_house,Object(h.c)("/img/common/icon/arr_r.png",-1));return a=s&&u.a.lang&&-1<u.a.lang.indexOf("zh")?a:"",this.$AF0=function(e){e.stopPropagation(),t.handleConfirmClick(e)},Object.assign(this.__state,{anonymousState__temp:r,anonymousState__temp2:a,is_tea_house:e,distanceWithUnit:i,showDistance:o,isTakeaway:s,name:p,address:n}),this.__state}},{key:"$AF0",value:function(t){t.stopPropagation()}}]),p=n=l,n.$$events=["handleConfirmClick","$AF0"],n.$$componentPath="pages/index/store/young_shop_list/item_shop",e=p,Component(o(0).default.createComponent(e))},702:function(t,e,o){t.exports=o.p+"pages/index/store/young_shop_list/item_shop.wxml"}},[[3691,0,1,2,3]]]); 
 			}); 	require("pages/index/store/young_shop_list/item_shop.js");
 		__wxRoute = 'pages/index/store/young_shop_list/tab_select_shop';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/store/young_shop_list/tab_select_shop.js';	define("pages/index/store/young_shop_list/tab_select_shop.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[496],{2087:function(t,e,o){o(701)},2088:function(t,e,o){},3690:function(t,e,o){o.r(e),o(2087),e=o(27);var n,a=o.n(e),r=(e=o(2),o.n(e)),i=(e=o(8),o.n(e)),s=(e=o(16),o.n(e)),c=(e=o(1),o.n(e)),u=(e=o(5),o.n(e)),p=(e=o(6),e=o.n(e),o(3)),d=o.n(p),l=(p=o(9),o.n(p)),_=(p=o(7),p=o.n(p),o(11)),h=o(19),m=o(40),g=o(31),b=o(0),f=o.n(b),y=o(46),v=o(13),k=o(12),x=o(21),S=o(18),A=o(4),$=o(26),O=o(29),F=o(14),j=o(10),w=o(24),L=o(79),C=o(36),I=o(128),M=o(196),N=o(28),P=(o(2088),A.c.routes),z=A.c.hosts,B=void 0;function R(){var t,e;u()(this,R);for(var o=arguments.length,n=Array(o),a=0;a<o;a++)n[a]=arguments[a];return(e=t=d()(this,(t=R.__proto__||Object.getPrototypeOf(R)).call.apply(t,[this].concat(n)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","anonymousState__temp5","anonymousState__temp6","anonymousState__temp7","anonymousState__temp8","anonymousState__temp9","anonymousState__temp12","anonymousState__temp13","state","loopArray1075","$compid__2837","$compid__2838","showSearchOpt","searchClosetNoStockShop","activityNo","hosts","area_loading","sellout_store_list_tip","common_no_location_tip","common_to_authorize_location","store_goods_sold_out","store_buy_other_goods","couponId","store_area_no_active_store","common_no_more","isFromBusyManual"],t.$AF7Map={},t.customComponents=["ItemShop","ShopSkeleton","NoMore","RotateView"],d()(t,e)}n=f.a.Component,p()(R,n),e()(R,[{key:"_constructor",value:function(t){l()(R.prototype.__proto__||Object.getPrototypeOf(R.prototype),"_constructor",this).call(this,t),this.$$refs=new f.a.RefsArray}},{key:"_createData",value:function(){var t,e,o,n,u,p,d,l,R,T,D,U=this,E=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),J=Object(b.genCompid)(E+"$compid__2837"),K=(J=c()(J,2))[0],V=(J=J[1],Object(b.genCompid)(E+"$compid__2838")),W=(V=c()(V,2))[0],Y=(V=V[1],this.__props),q=Y.onOpenSearchModal,G=Y.partyId,Z=void 0===(pt=Y.creatParty)?"":pt,H=void 0===(pt=Y.isEntertain)?"":pt,Q=void 0===(pt=Y.activityNo)?"":pt,X=Y.roomId,tt=void 0===(pt=Y.couponId)?"":pt,et=void 0===(pt=Y.isFrom)?"":pt,ot=j.a.getLang(pt=(F.a||{}).lang,"index").sellout_store_list_tip,nt=(rt=j.a.getLang(pt,"common")).common_to_authorize_location,at=rt.common_no_location_tip,rt=rt.common_no_more,it=(pt=j.a.getLang(pt,"index")).area_loading,st=pt.store_forbid_online_order,ct=pt.store_goods_sold_out,ut=pt.store_buy_other_goods,pt=pt.store_area_no_active_store,dt=Object(b.useRef)(!1),lt=Object(b.useRef)(),_t=Object(b.useRef)(void 0),ht=Object(b.useRef)(),mt=void 0===(bt=x.e.searchClosetNoStockShop)?{src:"",name:"",pageSource:""}:bt,gt=!mt.src||!mt.name,bt=Object(b.useReducer)((function(t,e){return s()({},t,e)}),{latitude:23.132309,longitude:113.324686,selectAddress:"广州市",shopList:[],itemSelectedIndex:0,scrollToIndex:void 0,markers:[],useGoogleMap:!1,loading:!0,isAuth:!0,loadingMore:!1}),ft=(bt=c()(bt,2))[0],yt=bt[1],vt=(t=i()(r.a.mark((function t(e,o,n,a,i){var c,u,p,d,l,_,h,g,b;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:t.prev=0,yt({loading:!0}),l=void 0===(l=((l=x.e.shop)||{}).id)?0:l,d=void 0===(d=((d=x.e.searchClosetNoStockShop)||{}).skuNo)?"":d,u=void 0===(u=(u=x.e.takeoutAddress||{}).id)?0:u,p=!!x.e.takeoutAddress,(c={}).isFrom="young",d={isTakeaway:p,skuNos:d,shopId:l},e&&(c.countryCode=e),o&&(c.cityCode=o),_=l=0,F.a.userLocation.longitude&&F.a.userLocation.latitude?(l=F.a.userLocation.longitude,_=F.a.userLocation.latitude,t.next=22):t.next=18;break;case 18:return t.next=20,Object(y.b)();case 20:(g=t.sent)&&(l=g.longitude,_=g.latitude,F.a.setUserLocation(g));case 22:if(c.userLocation=a||l+","+_,c.userLocation&&"0,0"!==c.userLocation||c.cityCode||(c.countryCode="156",c.cityCode="156440100"),l&&_&&(d=s()({},d,{longitude:l,latitude:_})),h=p?s()({},d,{address_id:u,from:"young"}):s()({},d,{from:"young"}),c.loadShopIds=g=i||[],d.loadShopIds=g,gt)return t.next=32,Object(m.Z)(c);t.next=35;break;case 32:t.t0=t.sent,t.next=38;break;case 35:return t.next=37,Object(m.w)(h);case 37:t.t0=t.sent;case 38:if((b=t.t0)&&0===b.code&&b.data)return t.abrupt("return",b.data);t.next=41;break;case 41:return t.abrupt("return",{list:[],isLast:!0});case 44:return t.prev=44,t.t1=t.catch(0),$.a.script(t.t1,"pages/index/shop/choose_shop/tab_select_shop",{method:"getShopList"}),yt({loading:!1}),t.abrupt("return",{list:[],isLast:!0});case 49:case"end":return t.stop()}}),t,U,[[0,44]])}))),function(e,o,n,a,r){return t.apply(this,arguments)}),kt=function(t,e){var o=Object(_.c)("/img/choose_store/icon-marker-default3.png",72);return Object(h.h)(),t.map((function(t,n){return t={id:t.id,alpha:1,latitude:Number(t.latitude),longitude:Number(t.longitude),callout:{content:t.name+" >",color:"#343434",fontSize:14,borderRadius:2,borderWidth:0,borderColor:"#FEFFFA",bgColor:"#FEFFFA",padding:8,textAlign:"center",display:e&&e.id===t.id?"ALWAYS":"BYCLICK"},iconPath:o},s()({},t,{iconPath:Object(_.c)("/img/choose_store/icon-marker-default3.png",-1),height:50,width:50})}))},xt=(e=i()(r.a.mark((function t(e,o){var n,a,i,s,c;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=e.id,a=e.country_code,i=e.city_code,s=o||{},s=mt&&("comboV2"===mt.pageSource||"homeNewProduct"===mt.pageSource),Y.onChooseShop(e))return t.abrupt("return");t.next=6;break;case 6:if(c=N.a.getCurrentRoutePath().includes(P.shopDetail),c=1+Number(c),"1"===Z||x.e.shop.id!==e.id||s){t.next=12;break}return 1===Number(U.__props.isFromBusyManual)?S.b.back(c+1):S.b.back(c),t.abrupt("return");case 12:if("1"!==Z&&x.e.setShop(e),"1"===H)return S.b.back(c),t.abrupt("return");t.next=17;break;case 17:if("1"===Z)return St({shop_id:n,country_code:a,city_code:i}),t.abrupt("return");t.next=20;break;case 20:X?(S.b.back(c),t.next=33):t.next=24;break;case 24:if(tt)return S.b.tab(P.index),t.abrupt("return");t.next=27;break;case 27:if(gt){t.next=31;break}return s?S.b.tab(P.index):S.b.back(c),t.abrupt("return");case 31:S.b.tab(P.index);case 33:case"end":return t.stop()}}),t,U)}))),function(t,o){return e.apply(this,arguments)}),St=(o=i()(r.a.mark((function t(e){var o,n,a,i,s,c;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=(o=U.__props||{}).setPartyOrder,a=w.a.getCurrSelectPrivilegeNo()||"",n=(e||{}).shop_id,t.next=5,Object(g.n)({shop_id:n,benefit_no:Object(A.j)(e.country_code||"",e.city_code||"")?a:""});case 5:return i=(a=(n=t.sent)||{}).code,s=void 0===(s=a.data)?null:s,0===(i=void 0===i?-1:i)&&(c=void 0===(c=(s||{}).uniqueId)?"":c,o&&o(s),c)&&f.a.reLaunch({url:P.partyRoom+"?no="+c}),t.abrupt("return",i);case 9:case"end":return t.stop()}}),t,U)}))),function(t){return o.apply(this,arguments)}),At=function(t){t&&v.a.postUserBase({type:"click",data:{eventId:"1.86.3.4",shopId:t.id,shopName:t.name}})},$t=(n=i()(r.a.mark((function t(e){var o,n,a,i,s,c;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(At(e),2!==(o=Object(x.g)(e,0))||"1"!==Z&&!G){t.next=4;break}return t.abrupt("return");case 4:if(2===o&&"1"===H)return k.a.showToast({title:st}),t.abrupt("return");t.next=7;break;case 7:n=void 0===(c=x.e.searchClosetNoStockShop)?{categoryId:"",productId:"",src:"",name:"",skuNo:""}:c,a=x.e.setShowSelloutInvalidTipModal,i=x.e.setSelloutScrollData,s=x.e.setSelloutShopPrePay,c=function(t){a(!1===t),i(n.categoryId,n.skuNo,e.can_buy),s({skuNos:n.skuNo,name:n.name})},n.categoryId&&c(!0),xt(e);case 12:case"end":return t.stop()}}),t,U)}))),function(t){return n.apply(this,arguments)}),Ot=function(t,e){_t.current=t,yt({itemSelectedIndex:e,markers:kt(ft.shopList,t),longitude:Number(t.longitude),latitude:Number(t.latitude)}),function(t){U.shakeFlag||(U.shakeFlag=!0,setTimeout((function(){U.shakeFlag=!1}),800),t())}((function(){$t(t)})),Object(M.b)(t)},Ft=(bt=function(){S.b.to(_t.current?ht.current?P.chooseArea+"?cityCode="+_t.current.city_code+"&districtCode="+ht.current:P.chooseArea+"?cityCode="+_t.current.city_code:P.chooseArea),v.a.postUserBase({type:"click",data:{eventId:"1.86.3.1"}})},function(){q&&q(),v.a.postUserBase({type:"click",data:{eventId:"1.86.3.2"}})}),jt=(u=i()(r.a.mark((function t(e,o,n,i,s,c){var u,p,d,l;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,vt(e,o,n,i);case 3:p=(u=t.sent).list,u={loading:!1,loadingMore:!u.isLast},p&&(s&&gt&&(d=p.find((function(t){return t.id===s})))&&(l=p.indexOf(d),p.splice(l,1),p=[d].concat(a()(p))),c&&(u.selectAddress=c),0<p.length&&(_t.current=p[0],u.itemSelectedIndex=0,u.longitude=Number(p[0].longitude),u.latitude=Number(p[0].latitude)),u.selectAddress=u.selectAddress||p[0]&&p[0].city,u.shopList=p),yt(u),t.next=14;break;case 11:t.prev=11,t.t0=t.catch(0),$.a.script(t.t0,"pages/index/shop/choose_shop/tab_select_shop",{method:"setShopListChanged"});case 14:case"end":return t.stop()}}),t,U,[[0,11]])}))),function(t,e,o,n,a,r){return u.apply(this,arguments)}),wt=(p=i()(r.a.mark((function t(){var e,o,n;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,e=(w.a.isPartyMode&&w.a.shop?w.a:x.e).shop.id,o=(w.a.isPartyMode&&w.a.shop?w.a:x.e).shop.country_code,n=(w.a.isPartyMode&&w.a.shop?w.a:x.e).shop.city_code,t.next=6,jt(o,n,void 0,void 0,e);case 6:return t.abrupt("return");case 9:t.prev=9,t.t0=t.catch(0),$.a.script(t.t0,"pages/index/shop/choose_shop/tab_select_shop",{method:"initialize"});case 12:case"end":return t.stop()}}),t,U,[[0,9]])}))),function(){return p.apply(this,arguments)}),Lt=(d=i()(r.a.mark((function t(){var e;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,Object(y.b)({isAgreeLocation:ft.isAuth});case 2:return(e=t.sent)&&(F.a.setUserLocation(e),setTimeout((function(){Ct()}),500)),t.next=6,Object(L.a)();case 6:if(e=t.sent,yt({loading:!1}),e){t.next=11;break}return Object(L.f)((function(t){yt({loading:-1!==t&&t}),-1===t?yt({isAuth:!1}):t&&(yt({isAuth:!0}),Ct())}),{title:"暂无门店信息",cancelColor:"#343434",confirmText:"授权定位",confirmColor:"#DBA871",onCancelPress:function(){yt({isAuth:!1})},content:"当前暂无支持认证门店，你可手动选择门店，或开启定位授权以便阿喜为你推荐最近门店",cancelText:"选择门店"}),t.abrupt("return",!1);case 11:return t.abrupt("return",!0);case 12:case"end":return t.stop()}}),t,U)}))),function(){return d.apply(this,arguments)}),Ct=(l=i()(r.a.mark((function t(){return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:wt(),B=O.a.on(A.f.storeSelectArea,(function(t){return t&&(t.shop?jt(t.country.code,t.city.city_code,void 0,void 0,t.shop.id):(ht.current=t.district?t.district.code:void 0,jt(t.country.code,t.city.city_code,t.district?t.district.code:void 0,void 0,void 0,t.city.name))),!0}));case 2:case"end":return t.stop()}}),t,U)}))),function(){return l.apply(this,arguments)}),It=(R=i()(r.a.mark((function t(){return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,Lt();case 2:if(!t.sent){t.next=4;break}Ct();case 4:case"end":return t.stop()}}),t,U)}))),function(){return R.apply(this,arguments)}),Mt=(T=i()(r.a.mark((function t(){var e;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,Object(L.a)();case 2:(e=t.sent)||Lt(),yt({isAuth:e});case 5:case"end":return t.stop()}}),t,U)}))),function(){return T.apply(this,arguments)}),Nt=function(){var t=Y.isFromBusyManual,e=ft.shopList[0]||(w.a.isPartyMode&&w.a.shop?w.a:x.e).shop;C.b.getInstance().mapShop=e,S.b.to(""+P.shopMap+Object(I.d)({isFromBusyManual:t,partyId:G,couponId:tt,activityNo:Q,creatParty:Z,isFrom:et}))},Pt=(Object(b.useEffect)((function(){return Mt(),gt&&Ct(),function(){B&&B.remove(),B=void 0,lt.current&&clearTimeout(lt.current)}}),[]),Object(b.useDidShow)((function(){gt||It()})),D=i()(r.a.mark((function t(){var e,o,n;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(dt.current)return t.abrupt("return");t.next=3;break;case 3:if(ft.loadingMore){t.next=5;break}return t.abrupt("return");case 5:return dt.current=!0,o=ft.shopList.map((function(t){return t.id})),e=ft.shopList[0],t.next=10,vt(e.country_code,e.city_code,e.district_code,void 0,o);case 10:o=(e=t.sent).list,n=e.isLast,yt({shopList:[].concat(a()(ft.shopList),a()(o)),loadingMore:!n}),dt.current=!1;case 15:case"end":return t.stop()}}),t,U)}))),function(){return D.apply(this,arguments)}),zt=Object(b.useMemo)((function(){return gt?Object(h.d)(200):Object(h.d)(0)}),[gt]),Bt=gt&&ft.loading&&!ft.shopList.length?Object(_.c)("/img/choose_area/loading-icon.png"):null,Rt=(this.$AF0=bt,bt=gt?Object(_.c)("/img/choose_area/arrow-bottom.png"):null,this.$AF1=Ft,Ft=gt?Object(_.c)("img/choose_area/icon_search.png"):null,gt?Object(_.c)("img/choose_area/icon_map.png"):null),Tt=(this.$AF2=Nt,Nt=Object(b.internal_inline_style)({height:zt,backgroundColor:"#F2F2F2",right:0}),this.$AF3=Pt,zt=gt||ft.loading||0!==ft.shopList.length||ft.isAuth?null:Object(_.c)("img/common/location_unauth.png"),this.$AF4=function(){Lt()},Pt=gt||ft.loading||0!==ft.shopList.length?null:Object(_.c)("img/common/shop-item-empty.png"),this.$AF5=function(){S.b.back()},!ft.isAuth&&tt?Object(_.c)("img/common/location_unauth.png"):null),Dt=(this.$AF6=function(){Lt()},ft.loading?null:Object(_.c)("img/index/img_young_shop_empty.png")),Ut=ft.loadingMore?Object(_.c)("/img/common/ic_sunflower_loading.png",-1):null,Et=0<ft.shopList.length?ft.shopList.map((function(t,e){var o="shop-item-haha-"+(t={$original:Object(b.internal_get_original)(t)}).$original.id,n="cbidz"+e,a=(U.$AF7Map[n]=Ot,Object(b.genCompid)(E+"cbiezzzzzz"+e,!0)),r=(a=c()(a,2))[0];return a=a[1],0<ft.shopList.length&&b.propsManager.set({shop:t.$original,onItemClick:U.$AF7.bind(U,n),isStar:t.$original.collection_flag,index:e,selectIndex:ft.itemSelectedIndex,hideBusySpecial:!!Q||!!Z},a,r),{$LS__temp11:o,_$indexKey:n,$compid__2836:a,$original:t.$original}})):[];return 0<ft.shopList.length||!ft.loading&&Q||!ft.loading||b.propsManager.set({count:3},J,K),ft.loadingMore&&b.propsManager.set({enable:!0,duration:2,iterationCount:"infinite",width:"32px",height:"32px"},V,W),Object.assign(this.__state,{anonymousState__temp:Bt,anonymousState__temp2:bt,anonymousState__temp3:Ft,anonymousState__temp4:Rt,anonymousState__temp5:Nt,anonymousState__temp6:{right:1},anonymousState__temp7:zt,anonymousState__temp8:Pt,anonymousState__temp9:Tt,anonymousState__temp12:Dt,anonymousState__temp13:Ut,state:ft,loopArray1075:Et,$compid__2837:J,$compid__2838:V,showSearchOpt:gt,searchClosetNoStockShop:mt,activityNo:Q,hosts:z,area_loading:it,sellout_store_list_tip:ot,common_no_location_tip:at,common_to_authorize_location:nt,store_goods_sold_out:ct,store_buy_other_goods:ut,couponId:tt,store_area_no_active_store:pt,common_no_more:rt}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){}},{key:"$AF2",value:function(t){}},{key:"$AF3",value:function(t){}},{key:"$AF4",value:function(t){}},{key:"$AF5",value:function(t){}},{key:"$AF6",value:function(t){}},{key:"$AF7",value:function(t){for(var e,o=arguments.length,n=Array(1<o?o-1:0),a=1;a<o;a++)n[a-1]=arguments[a];return this.$AF7Map[t]&&(e=this.$AF7Map)[t].apply(e,n)}}]),n=p=R,p.$$events=["$AF0","$AF1","$AF2","$AF3","$AF4","$AF5","$AF6"],p.$$componentPath="pages/index/store/young_shop_list/tab_select_shop",e=n,f.a.memo(e),Component(o(0).default.createComponent(e))},701:function(t,e,o){t.exports=o.p+"pages/index/store/young_shop_list/tab_select_shop.wxml"}},[[3690,0,1,2,3]]]); 
 			}); 	require("pages/index/store/young_shop_list/tab_select_shop.js");
 		__wxRoute = 'pages/index/store/choose_shop/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/store/choose_shop/index.js';	define("pages/index/store/choose_shop/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[486],{1408:function(t,o,e){e(341)},1409:function(t,o,e){},3290:function(t,o,e){e.r(o),e(1408),o=e(1);var a,r=e.n(o),i=(o=e(5),e.n(o)),n=(o=e(6),o=e.n(o),e(3)),s=e.n(n),c=(n=e(9),e.n(n)),p=(n=e(7),n=e.n(n),e(15)),d=e(0),h=e.n(d),_=e(20),u=e(48),l=e(13),m=e(4),g=e(10),y=e(14),b=(e(1409),e(29)),S=e(12),v=e(18),C=e(146);function $(){var t,o;i()(this,$);for(var e=arguments.length,a=Array(e),r=0;r<e;r++)a[r]=arguments[r];return(o=t=s()(this,(o=$.__proto__||Object.getPrototypeOf($)).call.apply(o,[this].concat(a)))).$usedState=["anonymousState__temp","anonymousState__temp2","$compid__1901","$compid__1902","$compid__1903","$compid__1904","$compid__1905","$compid__1906","$compid__1907","$compid__1908","showClosetHasProductShops","activityNo","couponNo","searchModalVisible","currentTab","tabList","creatParty","isEntertain","shoppingBagStore"],t.config={window:{navigationBarBackgroundColor:C.b},navigationBarBackgroundColor:C.b},t.handleTabClick=function(o,e){1===e?y.a.checkLoginPipeline({triggerPath:m.u.chooseShop,loginCallBack:function(){t.setState({currentTab:e})},isForce:!1}):(t.setState({currentTab:e}),l.a.postUserBase({type:"click",data:{eventId:"1.86.2.1",index:e}}))},t.handleTabChange=function(o){t.setState({currentTab:o=o.detail.current})},t.handleSearchCancelClick=function(){t.setState({searchModalVisible:!1});var o=g.a.getLang(y.a.lang,"index").store_page_title;Object(u.b)(o||"选择门店")},t.handleOpenSearchModal=function(){var o=g.a.getLang(y.a.lang,"index").store_search;t.setState({searchModalVisible:!0}),Object(u.b)(o)},t.chooseShop=function(o){var e=(i=t.props.shoppingBagStore).setShop,a=i.setTakeoutAddress,r=i.clearTakeawayData,i=i.takeawayData,n=(d=t.$router.params).modeType,s=d.creatParty,c=!(void 0===(c=d.activityNo)||!c),p=!!d.couponNo,d=!!d.partyId;return o.is_to_oversea_app?(l.a.postUserBase({type:"show",eventId:"8.317.2.1"}),h.a.navigateToMiniProgram({appId:"wxbf321f36aef1b7da",path:"pages/index/index?shopId="+o.id,extraData:{},complete:function(t){var o=1;"navigateToMiniProgram:ok"===t.errMsg&&(o=2),l.a.postUserBase({type:"click",eventId:"8.317.2.1",data:{button_type:o}})}}),!0):!d&&!s||o.is_support_spell&&!o.is_overseas?c?(s=h.a.getCurrentPages(),c=m.c.routes.combo.match(s[s.length-2].route),e(o),h.a.navigateBack({delta:c?1:2}),!0):(!d&&i&&(i.shopId=o.id),"store"===n&&(a(null),r()),p&&(e(o),v.b.reset(m.u.index),!0)):(s=Object(g.b)("party").party_nont_spell,S.a.showToast({title:s}),!0)},t.customComponents=["HtLoginWrapper","TabSelectShop","HtTab","HtTabPaneGroup","HtTabPane","TabStarShop","SearchShopModal"],s()(t,o)}a=h.a.Component,n()($,a),o()($,[{key:"_constructor",value:function(t){c()($.prototype.__proto__||Object.getPrototypeOf($.prototype),"_constructor",this).call(this,t),this.state={currentTab:0,searchModalVisible:!1,tabList:[],creatParty:"",isEntertain:""},this.$$refs=new h.a.RefsArray}},{key:"componentDidMount",value:function(){var t=this,o=void 0===(o=(i=this.$router.params).partyId)?"":o,e=void 0===(e=i.creatParty)?"":e,a=void 0===(a=i.isEntertain)?"":a,r=void 0===(r=i.roomId)?"":r,i=void 0===(i=i.activityNo)?"":i,n=(p=g.a.getLang(p=(y.a||{}).lang,"index")).store_tab_choose,s=p.store_tab_collect,c=p.store_page_title,p=p.store_page_title_activity;Object(u.b)(i?p:c||"选择门店"),this.setState({tabList:[{title:n||"选择门店"},{title:s||"常用/收藏"}],partyId:o,creatParty:e||"",isEntertain:a,roomId:r}),b.a.on("chooseShopList",(function(){return t.setState({currentTab:1}),!0}))}},{key:"componentWillUnmount",value:function(){(0,this.props.shoppingBagStore.setSearchClosetNoStockShop)({categoryId:"",productId:"",skuNo:"",name:"",src:"",canBuy:null,isHomeSetOut:!1}),b.a.off("chooseShopList")}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.$prefix,o=Object(d.genCompid)(t+"$compid__1901"),e=(o=r()(o,2))[0],a=(o=o[1],Object(d.genCompid)(t+"$compid__1902")),i=(a=r()(a,2))[0],n=(a=a[1],Object(d.genCompid)(t+"$compid__1903")),s=(n=r()(n,2))[0],c=(n=n[1],Object(d.genCompid)(t+"$compid__1904")),p=(c=r()(c,2))[0],h=(c=c[1],Object(d.genCompid)(t+"$compid__1905")),_=(h=r()(h,2))[0],u=(h=h[1],Object(d.genCompid)(t+"$compid__1906")),l=(u=r()(u,2))[0],g=(u=u[1],Object(d.genCompid)(t+"$compid__1907")),y=(g=r()(g,2))[0],b=(g=g[1],t=Object(d.genCompid)(t+"$compid__1908"),(t=r()(t,2))[0]),S=(t=t[1],(C=this.__state).currentTab),v=C.searchModalVisible,C=C.tabList,$=((f=this.__props||{}).user||{}).setPartyOrder,f=(f=void 0===(f=f.shoppingBagStore.searchClosetNoStockShop)?{src:"",name:""}:f).src&&f.name,O=void 0===(O=(L=this.$router.params).skuNo)?"":O,k=void 0===(k=L.shopIds)?"":k,P=void 0===(P=L.couponId)?"":P,I=void 0===(I=L.creatParty)?"":I,M=void 0===(M=L.partyId)?"":M,T=void 0===(T=L.roomId)?"":T,x=void 0===(x=L.isEntertain)?"":x,j=void 0===(j=L.activityNo)?"":j,B=void 0===(B=L.isFromBusyManual)?"":B,N=void 0===(N=L.curCity)?"":N,w=void 0===(w=L.couponNo)?"":w,L=!(void 0===(L=L.areaToShop)||!L),E=1===S;return d.propsManager.set({identityPath:m.u.chooseShop},o,e),(f||j||w)&&d.propsManager.set({onOpenSearchModal:this.handleOpenSearchModal,isEntertain:x,partyId:M,creatParty:I,setPartyOrder:$,roomId:T,activityNo:j,skuNo:O,shopIds:k,couponId:P,onChooseShop:this.chooseShop,curCity:N,couponNo:w},a,i),f||j||w||d.propsManager.set({current:S,tabList:C,onClick:this.handleTabClick,selectedColor:"#000"},n,s),f||j||w||d.propsManager.set({current:S,index:0},c,p),f||j||w||d.propsManager.set({isAreaToShop:L,onOpenSearchModal:this.handleOpenSearchModal,isEntertain:x,partyId:M,creatParty:I,setPartyOrder:$,roomId:T,onChooseShop:this.chooseShop,isFromBusyManual:B,curCity:N},h,_),f||j||w||d.propsManager.set({current:S,index:1},u,l),f||j||w||d.propsManager.set({currentShow:E,partyId:M,creatParty:I,setPartyOrder:$,isEntertain:x,roomId:T,onChooseShop:this.chooseShop},g,y),v&&d.propsManager.set({visible:v,onCancelClick:this.handleSearchCancelClick,isEntertain:x,partyId:M,creatParty:I,setPartyOrder:$,activityNo:j,roomId:T,onChooseShop:this.chooseShop},t,b),Object.assign(this.__state,{anonymousState__temp:L,anonymousState__temp2:E,$compid__1901:o,$compid__1902:a,$compid__1903:n,$compid__1904:c,$compid__1905:h,$compid__1906:u,$compid__1907:g,$compid__1908:t,showClosetHasProductShops:f,activityNo:j,couponNo:w}),this.__state}}]),a=n=$,n.$$events=[],n.$$componentPath="pages/index/store/choose_shop/index",o=a,o=Object(p.a)([Object(_.inject)("user","shoppingBagStore"),_.observer],o),Component(e(0).default.createComponent(o,!0))},341:function(t,o,e){t.exports=e.p+"pages/index/store/choose_shop/index.wxml"}},[[3290,0,1,2,3]]]); 
 			}); 	require("pages/index/store/choose_shop/index.js");
 		__wxRoute = 'pages/index/store/choose_takeaway_shop/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/store/choose_takeaway_shop/index.js';	define("pages/index/store/choose_takeaway_shop/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[489],{1410:function(e,t,a){a(342)},1411:function(e,t,a){},3291:function(e,t,a){a.r(t),a(1410),t=a(16);var r,s=a.n(t),n=(t=a(2),a.n(t)),o=(t=a(8),a.n(t)),i=(t=a(1),a.n(t)),d=(t=a(5),a.n(t)),c=(t=a(6),t=a.n(t),a(3)),p=a.n(c),u=(c=a(9),a.n(c)),l=(c=a(7),c=a.n(c),a(20)),_=a(40),h=a(48),m=a(31),y=a(0),f=a.n(y),b=a(19),g=a(49),k=a(74),v=a(29),x=a(11),w=a(13),A=a(26),O=a(21),$=a(30),j=a(4),S=a(18),I=a(24),M=a(12),C=(a(1411),a(36)),P=a(92),T=a(28),N=j.c.hosts.cdn,D=j.c.routes,F=j.c.eventNames;function B(){var e,t;d()(this,B);for(var a=arguments.length,r=Array(a),s=0;s<a;s++)r[s]=arguments[s];return(t=e=p()(this,(e=B.__proto__||Object.getPrototypeOf(B)).call.apply(e,[this].concat(r)))).$usedState=["anonymousState__temp","anonymousState__temp6","anonymousState__temp7","loopArray660","$compid__1919","$router","cdn","shopList","undefined","area_receive_address","takeoutAddress","area_takeaway_shop_list_tip","__fn_on"],e.$AF1Map={},e.customComponents=["ShopSkeleton","ItemShop"],p()(e,t)}r=f.a.Component,c()(B,r),t()(B,[{key:"_constructor",value:function(e){u()(B.prototype.__proto__||Object.getPrototypeOf(B.prototype),"_constructor",this).call(this,e),this.$$refs=new f.a.RefsArray}},{key:"_createData",value:function(){var e,t=this,a=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),r=Object(y.genCompid)(a+"$compid__1919"),d=(r=i()(r,2))[0],c=(r=r[1],void 0===(p=(this.__props||{}).shoppingBagStore)?O.e:p),p=Object(b.d)(200,!1,!1),u=Object(y.useState)(void 0),l=(u=i()(u,2))[0],f=u[1],B=(u=Object(y.useState)(-1),(u=i()(u,2))[0]),L=u[1],R=(u=Object(y.useState)(null),(u=i()(u,2))[0]),z=u[1],E=(u=Object(g.a)("index")).store_takeaway_shop,G=u.area_receive_address,J=(u=u.area_takeaway_shop_list_tip,(re=Object(g.a)("party")).party_update_address_tips_title),U=re.party_update_address_tips_content,q=re.common_confirm,K=re.common_cancel,H=re.party_update_shop_tips_title,Q=re.party_update_shop_tips_content,V=Object(y.useRouter)(),W=V.params.partyId,X=V.params.isGroupMeal,Y=V.params.activityNo,Z=(re=X?k.a:c).takeoutAddress,ee=re.shop,te=(I.a.isPartyMode&&(Z=I.a.takeawayAddress),V.params.changeModal&&V.params.isParty&&(Z=Object(C.a)().takeawayShopPageCurrentAddress),R&&(Z=R),Object(y.useEffect)((function(){return $.a.getInstance().events.on(F.partyRoomTempAddr,(function(e){if(!X)try{c.setTakeoutAddress(e)}catch(t){A.a.script("外卖地址切换异常","",{addr:e})}z(e)})),w.a.postUserBase({type:"show",eventId:"1.52.1.1"}),function(){$.a.getInstance().events.off(F.partyRoomTempAddr),z(null),Object(C.a)().takeawayShopPageCurrentAddress=null}}),[]),Object(y.useCallback)(o()(n.a.mark((function e(){var a,r,s;return n.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,Z){if(a=void 0,X)return e.next=6,Object(_.t)({grouponDate:k.a.grouponDateDay,address_id:Z.id,latitude:Number(Z.latitude),longitude:Number(Z.longitude),address:Z.address,complete_address:Z.complete_address});e.next=9}else e.next=30;break;case 6:a=e.sent,e.next=28;break;case 9:if(Y)return e.next=12,Object(_.v)({activityNo:Y,isTakeaway:!0,address_id:Z.id,latitude:Z.latitude,longitude:Z.longitude,address:Z.address,complete_address:Z.complete_address});e.next=15;break;case 12:a=e.sent,e.next=28;break;case 15:if(Z.isDefectInfo)return r=I.a.isPartyMode||V.params.isParty?2:void 0,e.next=19,Object(_.i)({address_id:-1,latitude:Number(Z.latitude),longitude:Number(Z.longitude),type:r,shopId:r?"":ee.id});e.next=24;break;case 19:a={code:0,data:[]},(r=e.sent).data&&!r.code?a.data=r.data.deliveryShopList||[]:a.code=r.code,e.next=28;break;case 24:return s=I.a.isPartyMode||V.params.isParty?2:void 0,e.next=27,Object(_.h)({address_id:Z.id,latitude:Number(Z.latitude),longitude:Number(Z.longitude),address:Z.address,complete_address:Z.complete_address,type:s,shopId:s?"":ee.id});case 27:a=e.sent;case 28:if(0===a.code&&a.data)return e.abrupt("return",a.data);e.next=30;break;case 30:return e.abrupt("return",[]);case 33:return e.prev=33,e.t0=e.catch(0),A.a.script(e.t0,"pages/index/shop/choose_takeaway_shop/index"),e.abrupt("return",[]);case 37:case"end":return e.stop()}}),e,t,[[0,33]])}))),[X,Z])),ae=Object(y.useCallback)((e=o()(n.a.mark((function e(a,r){var i,d,p,u,l;return n.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:i=void 0===(u=(l=a||{}).distance)?null:u,d=void 0===(u=l.delivery_threshold)?0:u,l=T.a.getCurrentRoutePath().includes(D.shopDetail),p=1+Number(l),X?(k.a.setShop(a),v.a.emit("select_shop_confirm",{shopId:a.id}),S.b.back(p),e.next=25):e.next=9;break;case 9:if(I.a.isPartyMode)return M.a.showModal({title:H,content:Q,confirmText:q,confirmColor:"#DEB07F",cancelText:K,cancelColor:"#343434",onConfirmPress:(()=>{var e=o()(n.a.mark((function e(){var r;return n.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(M.a.showLoading({title:"loading..."}),I.a.setTakeawayData({distance:i,delivery_threshold:d}),V.params.partyRoom){if(r=(Z||{}).id,W)return e.next=7,Object(m.ic)({unique_id:W,shop_id:a.id,address_id:r,rideDistance:i});e.next=9}else e.next=11;break;case 7:0===(r=e.sent).code?(M.a.showToast({title:"切换成功"}),S.b.back(p)):M.a.showToast({title:r.msg});case 9:return M.a.hideLoading(),e.abrupt("return");case 11:return e.next=13,I.a.changeShop(a.id);case 13:M.a.hideLoading(),S.b.back(p);case 15:case"end":return e.stop()}}),e,t)})));return function(){return e.apply(this,arguments)}})()}),e.abrupt("return");e.next=14;break;case 14:if(!t.$router.params||!t.$router.params.changeModal){e.next=20;break}if(j.c.eventNames){e.next=17;break}return e.abrupt("return");case 17:return $.a.getInstance().events.trigger(j.c.eventNames.partyModalAddrChange,{type:"takeawayShop",shop:a}),S.b.back(p),e.abrupt("return");case 20:l=c.setTakeawayData,(u=c.takeawayData)&&(u.shopId=a.id,l(s()({},u,{shopId:a.id,distance:i,delivery_threshold:d})),w.a.postUserBase({type:"show",eventId:"8.208.1.7",data:{default_shop:0,entery_type:3}})),L(r),$.a.getInstance().events.trigger(j.c.eventNames.refreshMenu,{routeSource:P.a.chooseTakeawayShop}),S.b.back(p);case 25:case"end":return e.stop()}}),e,t)}))),function(t,a){return e.apply(this,arguments)}),[X,Z,Y,H,Q,q,K]),re=(Object(y.useEffect)((function(){Object(h.b)(E)}),[E]),Object(y.useEffect)((function(){te().then((function(e){var t,a;e&&(t=0,a=I.a.isPartyMode?(t=I.a.takeawayAddress?I.a.takeawayAddress.longitude:0,I.a.takeawayAddress?I.a.takeawayAddress.latitude:0):V.params.changeModal&&V.params.isParty?(t=Z.longitude,Z.latitude):(t=O.e.takeoutAddress?O.e.takeoutAddress.longitude:0,O.e.takeoutAddress?O.e.takeoutAddress.latitude:0),Object(_.N)({expectTimeByShopIds:e.map((function(e){return{shopId:e.id}})),showTime:!0,isTakeaway:!0,location:t?t+","+a:void 0}).then((function(t){if(0===t.code&&t.data)for(var a=0;a<t.data.length;a++)e[a].making_cups_count=t.data[a].makingCups,e[a].making_order_count=t.data[a].makingOrder,e[a].expect_takeaway_time=t.data[a].takeawayTime;var r;e&&(f(e),r=e.findIndex((function(e){return e.id===c.shop.id})),L(r))})))}))}),[te]),Object(y.useEffect)((function(){var e=v.a.on("collectShop",(function(e){var t=e.shopId,a=e.collect;return l&&(e=l.map((function(e){return e.id===t&&(e.collection_flag=a),e})),f(e)),!1}));return function(){e&&e.remove()}}),[l]),function(){V.params.partyRoom&&M.a.showModal({title:J,content:U,confirmText:q,confirmColor:"#DEB07F",cancelText:K,cancelColor:"#343434",onConfirmPress:function(){S.b.to(D.shoppingAddress+"?isParty=1&partyId="+W+"&partyRoom=1")}})}),se=(this.$AF0=re,R=Object(y.internal_inline_style)({height:p}),re=Object(x.c)("/img/common/shop-store-empty.png",-1),Array.isArray(l));return p=se?l.map((function(e,r){e={$original:Object(y.internal_get_original)(e)};var s=0<l.length?"takeaway-shop-list-item-"+r:null,n="bddez"+r,o=(t.$AF1Map[n]=ae,0<l.length?Boolean(X):null),d=Object(y.genCompid)(a+"bddfzzzzzz"+r,!0),c=(d=i()(d,2))[0];return d=d[1],se&&y.propsManager.set({shop:e.$original,index:r,selectIndex:I.a.isPartyMode?-1:B,onItemClick:t.$AF1.bind(t,n),pageType:2,isGroupMeal:o,tea_surplus_stock:e.$original.tea_surplus_stock,fresh_surplus_stock:e.$original.fresh_surplus_stock,isTakeaway:!0,isStar:e.$original.collection},d,c),{$LS__temp3:s,_$indexKey:n,$LS__temp5:o,$compid__1918:d,$original:e.$original}})):[],void 0===l&&y.propsManager.set({count:4},r,d),Object.assign(this.__state,{anonymousState__temp:R,anonymousState__temp6:re,anonymousState__temp7:se,loopArray660:p,$compid__1919:r,$router:V,cdn:N,shopList:l,undefined:void 0,area_receive_address:G,takeoutAddress:Z,area_takeaway_shop_list_tip:u}),this.__state}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){for(var t,a=arguments.length,r=Array(1<a?a-1:0),s=1;s<a;s++)r[s-1]=arguments[s];return this.$AF1Map[e]&&(t=this.$AF1Map)[e].apply(t,r)}}]),r=c=B,c.$$events=["$AF0"],c.$$componentPath="pages/index/store/choose_takeaway_shop/index",t=r,Object(l.inject)("shoppingBagStore")(Object(l.observer)(t)),Component(a(0).default.createComponent(t,!0))},342:function(e,t,a){e.exports=a.p+"pages/index/store/choose_takeaway_shop/index.wxml"}},[[3291,0,1,2,3]]]); 
 			}); 	require("pages/index/store/choose_takeaway_shop/index.js");
 		__wxRoute = 'pages/index/store/choose_area/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/store/choose_area/index.js';	define("pages/index/store/choose_area/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[481],{1412:function(t,e,i){i(343)},3292:function(t,e,i){i.r(e),i(1412),e=i(1);var c,n=i.n(e),a=(e=i(2),i.n(e)),o=(e=i(8),i.n(e)),r=(e=i(5),i.n(e)),s=(e=i(6),e=i.n(e),i(3)),u=i.n(s),l=(s=i(9),i.n(s)),d=(s=i(7),s=i.n(s),i(15)),p=i(0),_=i.n(p),m=i(12),h=i(40),b=i(20),y=i(29),C=i(18),f=i(4),k=i(26),g=i(10),L=i(32),v="choose_area_key-"+f.x;function T(){var t,e,i=this;r()(this,T);for(var c=arguments.length,n=Array(c),s=0;s<c;s++)n[s]=arguments[s];return(e=t=u()(this,(e=T.__proto__||Object.getPrototypeOf(T)).call.apply(e,[this].concat(n)))).$usedState=["anonymousState__temp","anonymousState__temp2","$compid__1911","$compid__1912","$compid__1913","$compid__1914","$compid__1915","$compid__1916","$compid__1917","currentTab","remoteCountryList","selectedCounty","selectedCity","selectedDistrict","localCountryList","localCityList","localDistrictList","user"],t.isZh=function(){return"zh-CN"===t.props.user.lang},t.tabList=function(){var e=(i=g.a.getLang(t.props.user.lang,"index")).area_choose,i=i.area_all_district,c=(a=t.state).selectedCounty,n=a.selectedCity,a=a.selectedDistrict;return[{title:c?t.isZh()?c.name:c.name_en:e},{title:n?t.isZh()?n.name:n.name_en:e},{title:a?t.isZh()?a.name:a.name_en:i}]},t.getCountryList=o()(a.a.mark((function e(){var c;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,m.a.showLoading({title:""}),c=void 0,t.isGroupMeal)return e.next=6,Object(h.u)();e.next=9;break;case 6:c=e.sent,e.next=12;break;case 9:return e.next=11,Object(h.f)();case 11:c=e.sent;case 12:if(m.a.hideLoading(),0===c.code&&c.data)return Object(L.c)(v,c.data),e.abrupt("return",c.data);e.next=16;break;case 16:return e.abrupt("return",void 0);case 19:return e.prev=19,e.t0=e.catch(0),m.a.hideLoading(),e.abrupt("return",void 0);case 23:case"end":return e.stop()}}),e,i,[[0,19]])}))),t.refreshCityList=function(e,i){var c=[];e.city.forEach((function(e){c.push({name:t.isZh()?e.name:e.name_en,code:e.city_code,checked:1===e.is_current})})),t.setState({localCityList:c},(function(){i&&i()}))},t.refreshDistrictList=function(e,i){var c=[],n=g.a.getLang(t.props.user.lang,"index").area_all_district,a=t.$router.params.districtCode;c.push({name:t.isZh()?n:"All regions",code:"-1",checked:!a}),e.district.forEach((function(e){c.push({name:t.isZh()?e.name:e.name_en,code:e.code,checked:!!a&&a===e.code})})),t.setState({localDistrictList:c},(function(){i&&i()}))},t.handleCountryClick=function(e,i){var c,n;t.clickable&&(t.clickableLock(),c=t.state.remoteCountryList.find((function(t){return t.code===e.code})))&&(n=c.city.find((function(t){return 1===t.is_current})),t.setState({selectedCounty:c,selectedCity:n,currentTab:1}),t.refreshCityList(c))},t.handleCityClick=function(e,i){var c;t.clickable&&(t.clickableLock(),c=t.state.selectedCounty)&&(c=c.city.find((function(t){return t.city_code===e.code})))&&(t.setState({currentTab:2,selectedCity:c}),t.refreshDistrictList(c))},t.handleDistrictClick=function(e,i){var c,n,a;t.clickable&&(t.clickableLock(),c=(n=t.state).selectedCity,n=n.selectedCounty,c)&&(a=0<(a=c.district.filter((function(t){return t.code===e.code}))).length?a[0]:void 0,t.setState({selectedDistrict:a}),y.a.emit(f.f.storeSelectArea,{country:n,city:c,district:a}),C.b.back())},t.handleTabClick=function(e,i){t.clickable&&(t.clickableLock(),0===i&&t.setState({currentTab:i}),1===i&&t.setState({currentTab:i}),2===i)&&t.state.selectedCity&&t.setState({currentTab:i})},t.initialize=o()(a.a.mark((function e(){var c,n,o,r,s;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,c=t.$router.params.cityCode,e.next=4,Object(L.a)(v);case 4:if(n=e.sent){e.next=11;break}return e.next=8,t.getCountryList();case 8:n=e.sent,e.next=12;break;case 11:t.getCountryList();case 12:n&&0<n.length&&(o=n.map((function(e,i){return{name:t.isZh()?e.name:e.name_en,code:e.code,checked:0===i}})),r=void 0,s=(s=n[0].city).map((function(t){return 1!==t.is_current&&t.city_code!==c||(r=t),{name:t.name,code:t.city_code,checked:1===t.is_current||r&&r.city_code===t.city_code}})),t.setState({remoteCountryList:n,localCountryList:o,localCityList:s,selectedCounty:n[0],selectedCity:r},(function(){r?t.refreshDistrictList(r,(function(){t.changeTabTimeout=setTimeout((function(){t.setState({currentTab:r?2:1})}),500)})):t.changeTabTimeout=setTimeout((function(){t.setState({currentTab:r?2:1})}),500)})),t.clickableLock()),e.next=19;break;case 15:e.prev=15,e.t0=e.catch(0),m.a.hideLoading(),k.a.script(e.t0,"pages/index/shop/choose_area/index",{method:"initialize"});case 19:case"end":return e.stop()}}),e,i,[[0,15]])}))),t.customComponents=["HtTab","HtTabPaneGroup","HtTabPane","AreaList"],u()(t,e)}c=p.Component,s()(T,c),e()(T,[{key:"_constructor",value:function(t){l()(T.prototype.__proto__||Object.getPrototypeOf(T.prototype),"_constructor",this).call(this,t),this.state={currentTab:0,remoteCountryList:[],selectedCounty:void 0,selectedCity:void 0,selectedDistrict:void 0,localCountryList:[],localCityList:[],localDistrictList:[]},this.clickable=!1,this.$$refs=new _.a.RefsArray}},{key:"componentDidMount",value:function(){this.isGroupMeal=this.$router.params.isGroupMeal,this.initialize()}},{key:"componentWillUnmount",value:function(){this.clickableTimeout&&clearTimeout(this.clickableTimeout),this.changeTabTimeout&&clearTimeout(this.changeTabTimeout)}},{key:"clickableLock",value:function(){var t=this;this.clickable=!1,this.clickableTimeout&&clearTimeout(this.clickableTimeout),this.clickableTimeout=setTimeout((function(){t.clickable=!0}),600)}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.$prefix,e=Object(p.genCompid)(t+"$compid__1911"),i=(e=n()(e,2))[0],c=(e=e[1],Object(p.genCompid)(t+"$compid__1912")),a=(c=n()(c,2))[0],o=(c=c[1],Object(p.genCompid)(t+"$compid__1913")),r=(o=n()(o,2))[0],s=(o=o[1],Object(p.genCompid)(t+"$compid__1914")),u=(s=n()(s,2))[0],l=(s=s[1],Object(p.genCompid)(t+"$compid__1915")),d=(l=n()(l,2))[0],_=(l=l[1],Object(p.genCompid)(t+"$compid__1916")),m=(_=n()(_,2))[0],h=(_=_[1],t=Object(p.genCompid)(t+"$compid__1917"),(t=n()(t,2))[0]),b=(t=t[1],(f=this.__state).currentTab),y=f.localCountryList,C=f.localCityList,f=f.localDistrictList,k=Object(p.internal_inline_style)({height:"100%"}),g=this.tabList();return p.propsManager.set({current:b,tabList:g,onClick:this.handleTabClick,gravity:"left"},e,i),p.propsManager.set({current:b,index:0},c,a),p.propsManager.set({data:y,onItemClick:this.handleCountryClick},o,r),p.propsManager.set({current:b,index:1},s,u),p.propsManager.set({data:C,onItemClick:this.handleCityClick},l,d),p.propsManager.set({current:b,index:2},_,m),p.propsManager.set({data:f,onItemClick:this.handleDistrictClick},t,h),Object.assign(this.__state,{anonymousState__temp:k,anonymousState__temp2:g,$compid__1911:e,$compid__1912:c,$compid__1913:o,$compid__1914:s,$compid__1915:l,$compid__1916:_,$compid__1917:t}),this.__state}}]),c=s=T,s.$$events=[],s.$$componentPath="pages/index/store/choose_area/index",e=c,e=Object(d.a)([Object(b.inject)("user"),b.observer],e),Component(i(0).default.createComponent(e,!0))},343:function(t,e,i){t.exports=i.p+"pages/index/store/choose_area/index.wxml"}},[[3292,0,1,2,3]]]); 
 			}); 	require("pages/index/store/choose_area/index.js");
 		__wxRoute = 'pages/index/store/choose_area_v2/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/store/choose_area_v2/index.js';	define("pages/index/store/choose_area_v2/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[485],{1413:function(t,e,a){a(344)},1414:function(t,e,a){},3293:function(t,e,a){a.r(e),a(1413),e=a(2);var n,o=a.n(e),c=(e=a(8),a.n(e)),r=(e=a(1),a.n(e)),i=(e=a(5),a.n(e)),s=(e=a(6),e=a.n(e),a(3)),u=a.n(s),p=(s=a(9),a.n(s)),_=(s=a(7),s=a.n(s),a(0)),l=a.n(_),d=(a(1414),a(11)),h=a(22),b=a(18),f=a(40),m=a(44),y=a(46),$=a(79),g=a(49),v=a(12),O=a(29),j=a(4),S=a(195);function A(){var t,e;i()(this,A);for(var a=arguments.length,n=Array(a),o=0;o<a;o++)n[o]=arguments[o];return(e=t=u()(this,(t=A.__proto__||Object.getPrototypeOf(A)).call.apply(t,[this].concat(n)))).config={navigationStyle:"custom",allowsBounceVertical:"NO",transparentTitle:"always",disableScroll:!0,titlePenetrate:"YES",navigationBarTitleText:""},t.$usedState=["anonymousState__temp2","anonymousState__temp3","$compid__1788","$compid__1789","$compid__1790","$compid__1791","$compid__1792","anonymousState__temp","currentCity","isLocation","no_auth_location","refresh_location","open_location"],t.$AF5Map={},t.customComponents=["Navbar","HtTabPaneGroup","HtTabPane","TabDomestic","TabOverseas"],u()(t,e)}n=l.a.Component,s()(A,n),e()(A,[{key:"_constructor",value:function(t){p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"_constructor",this).call(this,t),this.$$refs=new l.a.RefsArray}},{key:"_createData",value:function(){var t,e,a,n=this,i=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),s=Object(_.genCompid)(i+"$compid__1788"),u=(s=r()(s,2))[0],p=(s=s[1],Object(_.genCompid)(i+"$compid__1789")),l=(p=r()(p,2))[0],A=(p=p[1],Object(_.genCompid)(i+"$compid__1790")),x=(A=r()(A,2))[0],k=(A=A[1],Object(_.genCompid)(i+"$compid__1791")),w=(k=r()(k,2))[0],F=(k=k[1],i=Object(_.genCompid)(i+"$compid__1792"),(i=r()(i,2))[0]),T=(i=i[1],Object(_.useState)(0)),C=(T=r()(T,2))[0],M=T[1],L=(T=Object(_.useState)(""),(T=r()(T,2))[0]),P=T[1],B=(T=Object(_.useState)(),(T=r()(T,2))[0]),H=T[1],R=(T=Object(_.useState)({city:"",city_code:"",country_code:""}),(T=r()(T,2))[0]),E=T[1],N=(T=Object(_.useState)(!0),(T=r()(T,2))[0]),V=T[1],z=Object(_.useRef)(!1),D=Object(_.useRef)(!1),J=Object(_.useRef)(),Y=(B=void 0===(B=(T=B||{}).china_areas)?[]:B,T=void 0===(T=T.abroad_areas)?[]:T,void 0===(I=(nt=Object(g.a)("index")).area_tab_china)?"":I),G=void 0===(I=nt.area_tab_international)?"":I,I=void 0===(I=(nt=Object(g.a)("common")).no_auth_location)?"":I,K=void 0===(K=nt.refresh_location)?"":K,q=void 0===(q=nt.open_location)?"":q,Q=nt.area_city_no_shop,U=nt.common_loading,W=Object(_.useRouter)().params,X=Object(_.useMemo)((function(){return[{title:Y},{title:G}]}),[Y,G]),Z=Object(_.useMemo)((function(){return!!W.areaToShop}),[W.areaToShop]),tt=(t=c()(o.a.mark((function t(){var e,a,c;return o.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,Object(y.b)();case 2:if(e=t.sent){t.next=7;break}return E({city:"",city_code:"",country_code:"156"}),V(!1),t.abrupt("return");case 7:if(V(!0),J.current&&clearTimeout(J.current),z.current)return v.a.showLoading({title:U}),J.current=setTimeout((function(){D.current||v.a.hideLoading()}),800),t.abrupt("return");t.next=13;break;case 13:return z.current=!0,D.current=!0,v.a.showLoading({title:U}),t.next=18,Object(f.o)({lat:""+e.latitude,lng:""+e.longitude});case 18:a=(c=t.sent).code,c=c.data,0===a&&c?E(c):Z||E({city:"广州市",city_code:"156440100",country_code:"156"}),D.current=!1,v.a.hideLoading(),setTimeout((function(){z.current=!1}),2e3);case 25:case"end":return t.stop()}}),t,n)}))),function(){return t.apply(this,arguments)}),et=(e=c()(o.a.mark((function t(){var e,a;return o.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,Object(f.s)({keyword:""});case 2:e=(a=t.sent).code,a=a.data,0===e&&a&&H(a);case 6:case"end":return t.stop()}}),t,n)}))),function(){return e.apply(this,arguments)}),at=Object(_.useCallback)((function(t){M(t)}),[]),nt=Object(_.useCallback)((function(){b.b.back()}),[]),ot=Object(_.useCallback)((function(){b.b.to(Z?h.a.searchCity+"?areaToShop=1":""+h.a.searchCity)}),[]),ct=(a=c()(o.a.mark((function t(){var e,a;return o.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(R.city){t.next=2;break}return t.abrupt("return");case 2:return t.next=4,Object(f.z)({city_code:R.city_code});case 4:e=(a=t.sent).data,0===a.code&&e&&e.length?(a={city:{name:R.city,city_code:R.city_code},country:{code:R.country_code}},Z?(b.b.to(h.a.chooseShop+"?areaToShop=1"),S.a.setStoreSelectArea(a)):(O.a.emit(j.f.storeSelectArea,a),b.b.back())):v.a.showToast({title:Q||"您所在城市暂无喜茶门店"});case 8:case"end":return t.stop()}}),t,n)}))),function(){return a.apply(this,arguments)});Object(_.useEffect)((function(){tt(),et()}),[]),Object(_.useEffect)((function(){var t=m.b.setViewHeight(m.b.rpx2px(196+(R.city_code||!N?104:0))+m.b.systemInfo.statusBarHeight,"px");P(t+"px")}),[R,N]);var rt={loopArray638:X.map((function(t,e){t={$original:Object(_.internal_get_original)(t)};var a="tab-item-wrap "+(C===e?"active":""),o=""+e,c="bciiz"+e;return n.$AF5Map[c]=function(){return at(e)},{$LS__temp5:a,$LS__temp7:o,_$indexKey:c,$original:t.$original}})),tabList:X};return this.$AF0=ot,this.$AF1=nt,this.$AF2=ct,ot=R.city_code||!N?Object(d.c)("/img/choose_area/location-icon.png"):null,this.$AF3=tt,nt=!R.city_code&&N||!R.city_code?null:Object(d.c)("/img/choose_area/refresh-icon.png"),this.$AF4=function(){Object($.d)((function(t){t&&tt()}))},_.propsManager.set({showSearch:!0,onClickSearch:this.$AF0,onBack:this.$AF1},s,u),_.propsManager.set({current:C,index:0},p,l),_.propsManager.set({isAreaToShop:Z,chinaAreas:B,scrollHeight:L},A,x),_.propsManager.set({current:C,index:1},k,w),_.propsManager.set({isAreaToShop:Z,abroadAreas:T,scrollHeight:L},i,F),Object.assign(this.__state,{anonymousState__temp2:ot,anonymousState__temp3:nt,$compid__1788:s,$compid__1789:p,$compid__1790:A,$compid__1791:k,$compid__1792:i,anonymousState__temp:rt,currentCity:R,isLocation:N,no_auth_location:I,refresh_location:K,open_location:q}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){}},{key:"$AF2",value:function(t){}},{key:"$AF3",value:function(t){}},{key:"$AF4",value:function(t){}},{key:"$AF5",value:function(t){for(var e,a=arguments.length,n=Array(1<a?a-1:0),o=1;o<a;o++)n[o-1]=arguments[o];return this.$AF5Map[t]&&(e=this.$AF5Map)[t].apply(e,n)}}]),n=s=A,s.$$events=["$AF2","$AF3","$AF4","$AF5"],s.$$componentPath="pages/index/store/choose_area_v2/index",(e=n).config={navigationStyle:"custom",allowsBounceVertical:"NO",transparentTitle:"always",disableScroll:!0,titlePenetrate:"YES",navigationBarTitleText:""},Component(a(0).default.createComponent(e,!0))},344:function(t,e,a){t.exports=a.p+"pages/index/store/choose_area_v2/index.wxml"}},[[3293,0,1,2,3]]]); 
 			}); 	require("pages/index/store/choose_area_v2/index.js");
 		__wxRoute = 'pages/index/store/shop_list/shop_list';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/store/shop_list/shop_list.js';	define("pages/index/store/shop_list/shop_list.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[492],{1415:function(t,e,n){n(345)},1416:function(t,e,n){},3295:function(t,e,n){n.r(e),n(1415),e=n(2);var o,s=n.n(e),r=(e=n(8),n.n(e)),a=(e=n(1),n.n(e)),i=(e=n(5),n.n(e)),c=(e=n(6),e=n.n(e),n(3)),p=n.n(c),u=(c=n(9),n.n(c)),_=(c=n(7),c=n.n(c),n(0)),l=n.n(_),h=n(46),d=n(36),f=n(18),m=n(48),g=n(40),b=n(10),y=n(4),$=n(21),v=n(30);function j(){var t,e;i()(this,j);for(var n=arguments.length,o=Array(n),s=0;s<n;s++)o[s]=arguments[s];return(e=t=p()(this,(t=j.__proto__||Object.getPrototypeOf(j)).call.apply(t,[this].concat(o)))).$usedState=["anonymousState__temp","anonymousState__temp2","loopArray641","isInit","bannerImg","cdn","shopList","store_sorry","store_no_product","store_buy_other","store_list_title","anonymousState__temp3"],t.$AF1Map={},t.customComponents=["ItemShop"],p()(t,e)}n(1416),o=l.a.Component,c()(j,o),e()(j,[{key:"_constructor",value:function(t){u()(j.prototype.__proto__||Object.getPrototypeOf(j.prototype),"_constructor",this).call(this,t),this.$$refs=new l.a.RefsArray}},{key:"_createData",value:function(){var t,e,n=this,o=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),i=void 0===(p=(j=this.$router.params||{}).productId)?"":p,c=j.bannerId,p=Object(_.useState)([]),u=(p=(j=a()(p,2))[0],j[1]),j=Object(_.useState)(""),O=(j=a()(j,2))[0],x=j[1],A=(j=Object(_.useState)(!1),(j=a()(j,2))[0]),S=j[1],I=(j=Object(_.useState)(),(j=a()(j,2))[0]),w=j[1],k=(j=b.a.getLang("","index")).store_sorry,F=j.store_no_product,z=j.store_buy_other,C=j.store_list_title,M=j.store_page_title,L=(j=b.a.getLang("","common"),(j=y.c||{}).routes),B=(j=(j.hosts||{}).cdn,t=r()(s.a.mark((function t(){var e,o,r,a,i;return s.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,Object(h.b)();case 2:return e=(o=(o=t.sent)||{}).longitude,o=o.latitude,r={},e&&(r.user_location=e+","+o),c&&(r.banner_id=parseInt(c)||0),t.next=9,Object(g.J)(r);case 9:r=(o=(e=t.sent)||{}).data,a=(i=r||{}).banner_url,i=void 0===(i=i.shop_list)?[]:i,0===o.code&&(S(!0),x(a||""),u(i||[]));case 13:case"end":return t.stop()}}),t,n)}))),function(){return t.apply(this,arguments)}),P=function(){f.b.tab(L.index)},J=function(t,e){w(e),E(t)},E=(e=r()(s.a.mark((function t(e){return s.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:$.e.setShop(e),$.e.setTakeoutAddress(null),v.a.getInstance().events.trigger(y.c.eventNames.refreshMenu),Object(d.a)().shareProductId=i,l.a.reLaunch({url:L.menu+"?productId="+i});case 5:case"end":return t.stop()}}),t,n)}))),function(t){return e.apply(this,arguments)}),D=(Object(_.useEffect)((function(){B()}),[]),Object(_.useEffect)((function(){Object(m.b)(M)}),[M]),"p-sl-content "+(Boolean(p&&p.length)?"":" p-sl-content-show")),K=(this.$AF0=P,P="p-sl-list-items "+(Boolean(p&&p.length)?" p-sl-list-items-show":""),Boolean(p&&p.length)),N=Boolean(p&&p.length)?p.map((function(t,e){var s=(r=(t={$original:Object(_.internal_get_original)(t)}).$original||{}).id,r=r.collection_flag,i="bcjfz"+e,c=(n.$AF1Map[i]=J,Object(_.genCompid)(o+"bcjgzzzzzz"+e,!0)),p=(c=a()(c,2))[0];return c=c[1],_.propsManager.set({index:e,shop:t.$original,selectIndex:I,onItemClick:n.$AF1.bind(n,i),isStar:r},c,p),{id:s,collection_flag:r,_$indexKey:i,$compid__1813:c,$original:t.$original}})):[];return Object.assign(this.__state,{anonymousState__temp:D,anonymousState__temp2:P,loopArray641:N,isInit:A,bannerImg:O,cdn:j,shopList:p,store_sorry:k,store_no_product:F,store_buy_other:z,store_list_title:C,anonymousState__temp3:K}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){for(var e,n=arguments.length,o=Array(1<n?n-1:0),s=1;s<n;s++)o[s-1]=arguments[s];return this.$AF1Map[t]&&(e=this.$AF1Map)[t].apply(e,o)}}]),o=c=j,c.$$events=["$AF0"],c.$$componentPath="pages/index/store/shop_list/shop_list",e=o,Component(n(0).default.createComponent(e,!0))},345:function(t,e,n){t.exports=n.p+"pages/index/store/shop_list/shop_list.wxml"}},[[3295,0,1,2,3]]]); 
 			}); 	require("pages/index/store/shop_list/shop_list.js");
 		__wxRoute = 'pages/index/store/shop_map/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/store/shop_map/index.js';	define("pages/index/store/shop_map/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[493],{1417:function(t,e,n){n(346)},1418:function(t,e,n){},3296:function(t,e,n){n.r(e),n(1417),e=n(2);var a=n.n(e),r=(e=n(8),n.n(e)),o=(e=n(1),n.n(e)),i=(e=n(5),n.n(e)),c=(e=n(6),e=n.n(e),n(3)),u=n.n(c),s=(c=n(9),n.n(c)),d=(c=n(7),c=n.n(c),n(0)),p=n.n(d),l=n(46),h=n(36),f=n(88),b=(n(1418),n(44)),_=n(11),m=n(18),g=n(21),y=n(24),v=n(14),k=n(4),x=n(30),S=n(12),O=n(31),j=n(40),w=n(196),I=n(68),F=n(10),A=n(29),$=n(28),M=k.c.routes,C=k.c.isChinaMainland;function L(t){return t*Math.PI/180}function N(){var t,e;i()(this,N);for(var n=arguments.length,a=Array(n),r=0;r<n;r++)a[r]=arguments[r];return(e=t=u()(this,(t=N.__proto__||Object.getPrototypeOf(N)).call.apply(t,[this].concat(a)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","location","markers","scale","showLocation"],t.customComponents=[],u()(t,e)}b.b.compareVersion(b.b.systemInfo.SDKVersion,"2.12.0"),b=p.a.Component,c()(N,b),e()(N,[{key:"_constructor",value:function(t){s()(N.prototype.__proto__||Object.getPrototypeOf(N.prototype),"_constructor",this).call(this,t),this.$$refs=new p.a.RefsArray}},{key:"_createData",value:function(){var t,e,n,i,c,u,s,b=this,N=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},Object(d.useState)({longitude:113.27324,latitude:23.15792})),P=(N=o()(N,2))[0],R=N[1],T=(N=Object(d.useState)([]),(N=o()(N,2))[0]),D=N[1],E=(N=Object(d.useState)(!1),(N=o()(N,2))[0]),z=N[1],B=(N=Object(d.useState)(16),(N=o()(N,2))[0]),q=N[1],J=(N=Object(d.useState)(),(N=o()(N,2))[0]),K=N[1],V=Object(d.useRef)(),W=Object(d.useRef)(),Y=void 0===(dt=(N=Object(d.useRouter)().params).couponId)?"":dt,U=N.isFromBusyManual,G=void 0===(dt=N.creatParty)?"":dt,H=void 0===(dt=N.partyId)?"":dt,Q=void 0===(dt=N.roomId)?"":dt,X=void 0===(dt=N.isEntertain)?"":dt,Z=void 0===(dt=N.isFrom)?"":dt,tt=(N=F.a.getLang("","index")).store_forbid_online_order,et=N.area_map_search_shop,nt=(dt=F.a.getLang("","settlement")).sett_modal_distance,at=dt.sett_modal_distance_km,rt=(t=r()(a.a.mark((function t(){var e,n,r,o;return a.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,Object(l.b)();case 2:e=t.sent,n=h.b.getInstance().mapShop,r=23.15792,o=113.27324,e?(r=e.latitude,o=e.longitude):n&&n.latitude&&(r=+n.latitude,o=+n.longitude),R({latitude:r,longitude:o}),q(16<B?B-.1:B+.1),setTimeout((function(){p.a.createMapContext("shop-map").moveToLocation({latitude:r,longitude:o}),W.current={longitude:o,latitude:r},lt(o+","+r)}));case 10:case"end":return t.stop()}}),t,b)}))),N=function(){return t.apply(this,arguments)},e=r()(a.a.mark((function t(){var e,n,r,o;return a.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e=h.b.getInstance().mapShop,t.next=3,Object(l.b)();case 3:if(n=t.sent)return v.a.setUserLocation(n),z(!0),t.next=9,Object(j.o)({lat:""+n.latitude,lng:""+n.longitude});t.next=18;break;case 9:if(r=(o=t.sent).code,!(o=o.data)||0!==r){t.next=18;break}if(e&&e.city_code!==o.city_code){t.next=18;break}return R({latitude:n.latitude,longitude:n.longitude}),lt(v.a.userLocation.longitude+","+v.a.userLocation.latitude,e&&e.city_code),e&&K(e.id),t.abrupt("return");case 18:ot();case 19:case"end":return t.stop()}}),t,b)}))),function(){return e.apply(this,arguments)}),ot=function(){var t=h.b.getInstance().mapShop;t&&t.latitude?(lt(t.longitude+","+t.latitude,t&&t.city_code),R({latitude:+t.latitude,longitude:+t.longitude}),t&&K(t.id)):lt(P.longitude+","+P.latitude)},it=(Object(d.useEffect)((function(){rt()}),[]),Object(d.useEffect)((function(){Object(I.b)(et)}),[et]),function(t){var e="";return t&&(e=t<1e3?F.a.template(nt,{distance:t}):F.a.template(at,{distance:Object(f.a)(t)})),t?e:""}),ct=(n=r()(a.a.mark((function t(e){var n,r,o,i,c,u;return a.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=v.a.setPartyOrder,o=y.a.getCurrSelectPrivilegeNo()||"",r=(e||{}).shop_id,t.next=5,Object(O.n)({shop_id:r,benefit_no:C(e.country_code||"",e.city_code||"")?o:""});case 5:return i=(o=(r=t.sent)||{}).code,c=void 0===(c=o.data)?null:c,0===(i=void 0===i?-1:i)&&(u=void 0===(u=(c||{}).uniqueId)?"":u,n&&n(c),u)&&p.a.reLaunch({url:M.partyRoom+"?no="+u}),t.abrupt("return",i);case 9:case"end":return t.stop()}}),t,b)}))),function(t){return n.apply(this,arguments)}),ut=(i=r()(a.a.mark((function t(e){var n,r,o,i;return a.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=e.id,r=e.country_code,o=e.city_code,i=$.a.getCurrentRoutePath().includes(M.shopDetail),i=2+Number(i),Object(w.b)(e),y.a.isPartyMode)return t.next=8,y.a.changeShop(e.id);t.next=11;break;case 8:return x.a.getInstance().events.trigger(k.c.eventNames.refreshMenu,{clearShop:!0,partyId:H,routeSource:"choose_shop"}),m.b.back(i),t.abrupt("return");case 11:if("1"!==G&&g.e.shop.id===e.id)return 1===Number(U)?m.b.back(i+1):m.b.back(i),t.abrupt("return");t.next=14;break;case 14:if("1"!==G&&g.e.setShop(e),x.a.getInstance().events.trigger(k.c.eventNames.refreshMenu,{clearShop:!1,partyId:H,routeSource:"choose_shop"}),"1"===X)return m.b.back(i),t.abrupt("return");t.next=20;break;case 20:if("1"===G)return ct({shop_id:n,country_code:r,city_code:o}),t.abrupt("return");t.next=23;break;case 23:Q?(m.b.back(i),t.next=32):t.next=27;break;case 27:if(Y)return m.b.tab(M.index),t.abrupt("return");t.next=30;break;case 30:m.b.tab(M.index);case 32:case"end":return t.stop()}}),t,b)}))),function(t){return i.apply(this,arguments)}),st=(c=r()(a.a.mark((function t(e){var n,r,o,i,c,u,s;return a.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(2!==(n=Object(g.g)(e,0))||"1"!==G&&!H){t.next=3;break}return t.abrupt("return");case 3:if(2===n&&"1"===X)return S.a.showToast({title:tt}),t.abrupt("return");t.next=6;break;case 6:r=void 0===(u=g.e.searchClosetNoStockShop)?{categoryId:"",productId:"",src:"",name:"",skuNo:""}:u,o=g.e.setShowSelloutInvalidTipModal,i=g.e.setSelloutScrollData,c=g.e.setSelloutShopPrePay,u=function(t){o(!1===t),i(r.categoryId,r.skuNo,e.can_buy),c({skuNos:r.skuNo,name:r.name})},r.categoryId&&u(!0),s=function(){ut(e)},A.a.off("onConfirmShop"),A.a.on("onConfirmShop",(function(){return s(),A.a.off("onConfirmShop"),!0})),m.b.to(M.shopDetail+"?shopId="+e.id+(Z?"&isFrom="+Z:""));case 13:case"end":return t.stop()}}),t,b)}))),function(t){return c.apply(this,arguments)}),dt=function(t){K(t=(t=t.detail.markerId)===V.current?void 0:t),V.current=t},pt=(u=r()(a.a.mark((function t(e){var n,r;return a.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.detail.markerId,t.next=3,Object(j.g)({shopId:n,location:""});case 3:r=(n=t.sent).data,0===n.code&&r&&st(r);case 8:case"end":return t.stop()}}),t,b)}))),function(t){return u.apply(this,arguments)}),lt=(s=r()(a.a.mark((function t(e,n){var r,o;return a.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r={shift_location:e,distance:1e4},v.a.userLocation&&v.a.userLocation.longitude&&(r.user_location=v.a.userLocation.longitude+","+v.a.userLocation.latitude),n&&(r.city_code=n),t.next=5,Object(j.z)(r);case 5:if(o=(r=t.sent).data,0===r.code&&o)return D(o),t.abrupt("return",o);t.next=11;break;case 11:return t.abrupt("return",[]);case 12:case"end":return t.stop()}}),t,b)}))),function(t,e){return s.apply(this,arguments)}),ht=Object(d.useMemo)((function(){return function(t,e){return t.map((function(t){var n=it(n=t.distance),a={id:t.shop_id,alpha:1,latitude:Number(t.latitude),longitude:Number(t.longitude),iconPath:Object(_.c)("/img/choose_area/img_heytea_location2.png",-1),height:52,width:52,zIndex:t.shop_id===e?99:void 0};return a.callout={content:n?t.shop_name+" >\n"+n:t.shop_name+" >",color:"#343434",fontSize:14,borderRadius:2,borderWidth:0,borderColor:"#FEFFFA",bgColor:"#FEFFFA",padding:8,textAlign:"center",display:t.shop_id===e?"ALWAYS":"BYCLICK"},a}))}(T,J)}),[T,J]),ft=Object(d.internal_inline_style)({display:"none"}),bt=Object(d.internal_inline_style)({height:"100vh",width:"100%"});return this.$AF0=dt,this.$AF1=pt,this.$AF2=function(t){var e;"end"===t.currentTarget.type&&"drag"===t.causedBy&&(e=t.currentTarget.centerLocation,W.current?function(t,e){var n=e.latitude,a=L(a=t.latitude);return n=L(n),t=L(t.longitude)-L(e.longitude),e=2*Math.asin(Math.sqrt(Math.pow(Math.sin((a-n)/2),2)+Math.cos(a)*Math.cos(n)*Math.pow(Math.sin(t/2),2))),e*=6378.137,Math.round(1e4*e)/1e4}(e,W.current)<5||(lt(e.longitude+","+(t=e.latitude)),W.current=e):W.current=e)},dt=Object(_.c)("img/choose_area/icon_goal.png"),this.$AF3=N,Object.assign(this.__state,{anonymousState__temp:ft,anonymousState__temp2:bt,anonymousState__temp3:dt,location:P,markers:ht,scale:B,showLocation:E}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){}},{key:"$AF2",value:function(t){}},{key:"$AF3",value:function(t){}}]),b=c=N,c.$$events=["$AF0","$AF1","$AF2","$AF3"],c.$$componentPath="pages/index/store/shop_map/index",e=b,Component(n(0).default.createComponent(e,!0))},346:function(t,e,n){t.exports=n.p+"pages/index/store/shop_map/index.wxml"}},[[3296,0,1,2,3]]]); 
 			}); 	require("pages/index/store/shop_map/index.js");
 		__wxRoute = 'pages/index/store/search_city/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/store/search_city/index.js';	define("pages/index/store/search_city/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[490],{1419:function(e,t,a){a(347)},1420:function(e,t,a){},3297:function(e,t,a){a.r(t),a(1419),t=a(2);var n,r=a.n(t),o=(t=a(8),a.n(t)),c=(t=a(16),a.n(t)),i=(t=a(1),a.n(t)),s=(t=a(5),a.n(t)),p=(t=a(6),t=a.n(t),a(3)),u=a.n(p),_=(p=a(9),a.n(p)),h=(p=a(7),p=a.n(p),a(0)),l=a.n(h),f=a(44),m=a(11),g=a(40),y=(a(1420),a(82)),b=a(29),$=a(4),d=a(18),j=a(49),A=a(68),O=a(195);function v(){var e,t;s()(this,v);for(var a=arguments.length,n=Array(a),r=0;r<a;r++)n[r]=arguments[r];return(t=e=u()(this,(e=v.__proto__||Object.getPrototypeOf(v)).call.apply(e,[this].concat(n)))).config={navigationBarBackgroundColor:"#fefffa"},e.$usedState=["anonymousState__temp2","loopArray639","loopArray640","anonymousState__temp","china_areas","abroadAreas","noData","area_no_search_city"],e.$AF0Map={},e.$AF1Map={},e.customComponents=["HeyteaImage"],u()(e,t)}n=l.a.Component,p()(v,n),t()(v,[{key:"_constructor",value:function(e){_()(v.prototype.__proto__||Object.getPrototypeOf(v.prototype),"_constructor",this).call(this,e),this.$$refs=new l.a.RefsArray}},{key:"_createData",value:function(){var e,t=this,a=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),n=f.b.getPageRemainingHeight(136,!1),s=Object(h.useState)(""),p=(s=i()(s,2))[0],u=s[1],_=(s=Object(h.useState)(),(s=i()(s,2))[0]),l=s[1],v=(s=Object(h.useState)(!1),(s=i()(s,2))[0]),z=s[1],S=(_=void 0===(_=(s=_||{}).china_areas)?[]:_,void 0===(s=s.abroad_areas)?[]:s),F=void 0===(F=(s=Object(j.a)("index")).area_search_city_tip)?"搜索城市名或拼音":F,x=void 0===(x=s.area_no_search_city)?"暂时搜索不到相关城市":x,k=s.area_search_city,M=Object(h.useRouter)().params,w=Object(h.useMemo)((function(){return!!M.areaToShop}),[M.areaToShop]),C=(s=Object(h.useMemo)((function(){var e=[];return S.forEach((function(t){t.cities.forEach((function(a){return e.push(c()({},a,{country_code:t.country_code}))}))})),e}),[S]),Object(h.useMemo)((function(){return!1}),[])),B=Object(y.c)((e=o()(r.a.mark((function e(a){var n,o;return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a){e.next=4;break}return l(void 0),z(!1),e.abrupt("return");case 4:return e.next=6,Object(g.s)({keyword:a});case 6:n=(o=e.sent).code,o=o.data,0===n&&o&&(l(o),o.abroad_areas.length||o.china_areas.length)?z(!1):z(!0);case 10:case"end":return e.stop()}}),e,t)}))),function(t){return e.apply(this,arguments)}),500),E=(Object(h.useEffect)((function(){B(p)}),[p]),Object(h.useEffect)((function(){Object(A.b)(k)}),[k]),Object(y.c)((function(e){e={city:{name:e.city,city_code:e.city_code},country:{code:e.country_code||"156"}},w?(d.b.to($.u.chooseShop+"?areaToShop=1"),O.a.setStoreSelectArea(e)):(b.a.emit($.f.storeSelectArea,e),d.b.back(2))}),500)),N=(F=function(e){return function(a){var n=Object(h.genCompid)(e+"$compid__1795"),r=(n=i()(n,2))[0],o=(n=n[1],Object(h.genCompid)(e+"$compid__1796")),c=(o=i()(o,2))[0],s=(o=o[1],Object(m.c)("/img/choose_area/search-icon.png")),_=(t.$AF2=function(e){return u(e.detail.value)},t.$AF3=function(){return u("")},p?Object(m.c)("/img/choose_area/icon_picture-close.png"):null);return h.propsManager.set({className:"search-icon",src:s},n,r),p&&h.propsManager.set({onClick:t.$AF3,className:"search-clear",src:_},o,c),{anonymousState__temp7:s,anonymousState__temp8:_,$compid__1795:n,$compid__1796:o,iptVal:p,text:a,alwaysSystem:C}}}(a+"bcijzzzzzz")(F),n=Object(h.internal_inline_style)({height:n}),_.map((function(e,n){e={$original:Object(h.internal_get_original)(e)};var r="bcjaz"+n,o=(t.$AF0Map[r]=function(){return E(e.$original)},Object(m.c)("/img/choose_area/arrow-right.png")),c=(n=Object(h.genCompid)(a+"bcjczzzzzz"+n,!0),(n=i()(n,2))[0]);return h.propsManager.set({className:"search-city-list-item-arrow",src:o},n=n[1],c),{_$indexKey:r,$LS__temp4:o,$compid__1793:n,$original:e.$original}}))),P=s.map((function(e,n){e={$original:Object(h.internal_get_original)(e)};var r="bcjbz"+n,o=(t.$AF1Map[r]=function(){return E(e.$original)},Object(m.c)("/img/choose_area/arrow-right.png")),c=(n=Object(h.genCompid)(a+"bcjdzzzzzz"+n,!0),(n=i()(n,2))[0]);return h.propsManager.set({className:"search-city-list-item-arrow",src:o},n=n[1],c),{_$indexKey2:r,$LS__temp6:o,$compid__1794:n,$original:e.$original}}));return Object.assign(this.__state,{anonymousState__temp2:n,loopArray639:N,loopArray640:P,anonymousState__temp:F,china_areas:_,abroadAreas:s,noData:v,area_no_search_city:x}),this.__state}},{key:"$AF0",value:function(e){for(var t,a=arguments.length,n=Array(1<a?a-1:0),r=1;r<a;r++)n[r-1]=arguments[r];return this.$AF0Map[e]&&(t=this.$AF0Map)[e].apply(t,n)}},{key:"$AF1",value:function(e){for(var t,a=arguments.length,n=Array(1<a?a-1:0),r=1;r<a;r++)n[r-1]=arguments[r];return this.$AF1Map[e]&&(t=this.$AF1Map)[e].apply(t,n)}},{key:"$AF2",value:function(e){}},{key:"$AF3",value:function(e){}}]),n=p=v,p.$$events=["$AF0","$AF1","$AF2"],p.$$componentPath="pages/index/store/search_city/index",(t=n).config={navigationBarBackgroundColor:"#fefffa"},Component(a(0).default.createComponent(t,!0))},347:function(e,t,a){e.exports=a.p+"pages/index/store/search_city/index.wxml"}},[[3297,0,1,2,3]]]); 
 			}); 	require("pages/index/store/search_city/index.js");
 		__wxRoute = 'pages/index/store/shop_detail/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/store/shop_detail/index.js';	define("pages/index/store/shop_detail/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[491],{1421:function(e,t,o){o(348)},1422:function(e,t,o){},3298:function(e,t,o){o.r(t),o(1421),t=o(1);var s,n=o.n(t),a=(t=o(2),o.n(t)),i=(t=o(8),o.n(t)),c=(t=o(5),o.n(t)),p=(t=o(6),t=o.n(t),o(3)),l=o.n(p),r=(p=o(9),o.n(p)),h=(p=o(7),p=o.n(p),o(15)),d=o(0),u=o.n(d),_=o(20),m=(o(1422),o(40)),g=o(46),b=o(21),f=o(48),y=o(85),k=o(11),v=o(19),O=o(45),S=o(4),x=o(22),j=o(12),w=o(10),B=o(29),C=o(18),$=o(13),I=Object(k.c)("/img/index/shop_detail/collect-o.png"),P=Object(k.c)("/img/index/shop_detail/collect.png"),T=Object(k.c)("/img/index/shop_detail/shop-location.png"),A=Object(k.c)("/img/index/shop_detail/shop-phone.png");function N(){var e,t,o=this;c()(this,N);for(var s,n=arguments.length,p=Array(n),r=0;r<n;r++)p[r]=arguments[r];return(t=e=l()(this,(t=N.__proto__||Object.getPrototypeOf(N)).call.apply(t,[this].concat(p)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","anonymousState__temp5","$compid__1909","$compid__1910","loading","shopThumbImg","starImgUrl","shopAddress","locationImg","shopPhone","phoneImg","shopBusiness","shopTaekeawayBusiness","location","isShowBtn","shopName","addressStr","phoneStr","selfBusinessStr","taekeawayBusinessStr","takeOrderOrLookText","isCollect","user"],e.config={allowsBounceVertical:"NO",navigationStyle:"custom"},e.fetchShopDetail=(s=i()(a.a.mark((function t(s,n){var i,c,p,l,r,h,d,u,_;return a.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=3,Object(g.b)({isConfirm:!s,isAgreeLocation:!0});case 3:return i=(i=t.sent)?i.longitude+","+i.latitude:"",t.next=7,Object(m.g)({shopId:s,location:i,type:1,is_to_oversea_app:"true"===n});case 7:!(i=t.sent).code&&i.data&&(c=void 0!==(c=(u=i.data).collection_flag)&&c,p=void 0===(p=u.name)?"":p,l=void 0===(l=u.address)?"":l,r=void 0===(r=u.contact_phone)?"":r,h=void 0===(h=u.menu_top_image)?"":h,d=void 0===(d=u.latitude)?0:d,u=void 0===(u=u.longitude)?0:u,_=Object(y.c)(i.data),e.setState({isCollect:!!c,shopName:p,shopAddress:l,shopPhone:"-"===r?"":r,shopThumbImg:h,shopBusiness:_.selfBusinessTime,shopTaekeawayBusiness:_=_.takeawayBusinessTime,location:{latitude:d,longitude:u},loading:!1}),e.shop=i.data);case 9:case"end":return t.stop()}}),t,o)}))),function(e,t){return s.apply(this,arguments)}),e.customComponents=["Navbar","HtMap"],l()(e,t)}s=u.a.Component,p()(N,s),t()(N,[{key:"_constructor",value:function(){var e=this;r()(N.prototype.__proto__||Object.getPrototypeOf(N.prototype),"_constructor",this).apply(this,arguments),this.state={isCollect:!1,shopThumbImg:"",shopName:"",shopAddress:"",shopPhone:"",shopBusiness:[],shopTaekeawayBusiness:[],location:{latitude:0,longitude:0},loading:!0,isShowBtn:!0},this.onStarClick=Object(O.a)((function(){var t,o=e.props.user.checkLoginPipeline,s=e.state.isCollect,n=Object(w.b)("index"),c=n.index_collect_success,p=n.index_collect_failed,l=n.index_uncollect_success,r=n.index_uncollect_failed;$.a.postUserBase({eventId:"8.305.5.2",type:"click"}),o({triggerPath:x.a.shopDetail,loginCallBack:(t=i()(a.a.mark((function t(){return a.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,Object(m.eb)({shopId:e.shop.id,collectionFlag:!s});case 2:t.sent.code?j.a.showToast({title:s?r:p}):(e.setState({isCollect:!s}),B.a.emit("collectShop",{shopId:e.shop.id,collect:!s}),j.a.showToast({title:s?l:c}));case 4:case"end":return t.stop()}}),t,e)}))),function(){return t.apply(this,arguments)})})}),200),this.onGoMap=Object(O.a)((function(t){var o=(n=e.state).location,s=n.shopName,n=n.shopAddress;$.a.postUserBase({eventId:1===t?"8.305.5.4":"8.305.5.3",type:"click"}),Object(g.f)({longitude:Number(o.longitude),latitude:Number(o.latitude),name:s,address:n})}),300),this.onPickoutClick=Object(O.a)((function(){$.a.postUserBase({eventId:"8.305.5.6",type:"click"}),B.a.emit("onConfirmShop",null)}),300),this.onPhoneClick=Object(O.a)((function(){$.a.postUserBase({eventId:"8.305.5.5",type:"click"}),Object(v.i)({phoneNumber:e.state.shopPhone}).catch((function(){}))}),300),this.$$refs=new u.a.RefsArray}},{key:"componentWillMount",value:function(){var e=void 0===(e=(o=this.$router.params||{}).shopId)?"":e,t=o.is_to_oversea_app,o=void 0===(o=o.isFrom)?"":o,s=w.a.getLang("","index").index_shop_info;e&&this.fetchShopDetail(+e,t),Object(f.b)(s),"young"===o&&this.setState({isShowBtn:!1}),$.a.postUserBase({eventId:"8.305.5.1",type:"show"})}},{key:"_createData",value:function(){var e=this,t=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),o=Object(d.genCompid)(t+"$compid__1909"),s=(o=n()(o,2))[0],a=(o=o[1],t=Object(d.genCompid)(t+"$compid__1910"),(t=n()(t,2))[0]),i=(t=t[1],(_=this.__state).shopThumbImg),c=_.shopAddress,p=_.shopPhone,l=_.shopBusiness,r=_.shopTaekeawayBusiness,h=_.location,u=_.loading,_=_.isCollect?P:I,m=(x=Object(w.b)("index")).store_card_order,g=x.index_tip_business_hours_label_1,f=x.index_shop_address,y=x.index_shop_telephone,O=x.index_shop_takeaway_open_time,x=x.store_card_look,j=(!this.shop||(j=Object(b.g)(this.shop,0))!==b.c.ComingSoon&&j!==b.c.OutOfService||(m=x),w.a.template(f,{shop_address:c}));return x=w.a.template(y,{contact_phone:p}),f=g+l.join("，"),c=w.a.template(O,{open_time:r.join("，")}),g=void 0===(p=(y=this.shop||{}).country_code)?"":p,O=void 0===(l=y.city_code)?"":l,Object(S.j)(g,O),u?null:(r=!!i,p=function(){C.b.back()},y=!i,this.$AF0=function(){e.onGoMap(2)},this.$AF1=function(){e.onGoMap(1)},l=h.latitude?Object(v.k)(240):null,g=h.latitude?[{latitude:h.latitude,longitude:h.longitude,iconPath:Object(k.c)("/img/choose_area/img_heytea_location2.png",-1),height:52,width:52}]:null,d.propsManager.set({isPosition:r,bgColor:"transparent",fontColor:"#000",isText:!0,titleTxt:"",diyNavigate:p,darkIcon:y,isPadding:!0},o,s),h.latitude&&d.propsManager.set({height:l,latitude:h.latitude,longitude:h.longitude,markers:g,showLocation:!0,enableZoom:!1,enableScroll:!1,scale:16},t,a),Object.assign(this.__state,{anonymousState__temp:r,anonymousState__temp2:p,anonymousState__temp3:y,anonymousState__temp4:l,anonymousState__temp5:g,$compid__1909:o,$compid__1910:t,starImgUrl:_,locationImg:T,phoneImg:A,addressStr:j,phoneStr:x,selfBusinessStr:f,taekeawayBusinessStr:c,takeOrderOrLookText:m}),this.__state)}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){}}]),s=p=N,p.$$events=["onStarClick","$AF0","onPhoneClick","$AF1","onPickoutClick"],p.$$componentPath="pages/index/store/shop_detail/index",t=s,t=Object(h.a)([Object(_.inject)("user","shoppingBagStore"),_.observer],t),Component(o(0).default.createComponent(t,!0))},348:function(e,t,o){e.exports=o.p+"pages/index/store/shop_detail/index.wxml"}},[[3298,0,1,2,3]]]); 
 			}); 	require("pages/index/store/shop_detail/index.js");
 		__wxRoute = 'pages/index/store/young_shop_list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/store/young_shop_list/index.js';	define("pages/index/store/young_shop_list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[494],{1423:function(t,e,o){o(349)},1424:function(t,e,o){},3299:function(t,e,o){o.r(e),o(1423),e=o(1);var a,n=o.n(e),r=(e=o(5),o.n(e)),s=(e=o(6),e=o.n(e),o(3)),i=o.n(s),c=(s=o(9),o.n(s)),p=(s=o(7),s=o.n(s),o(15)),h=o(0),d=o.n(h),l=o(20),u=o(48),_=o(4),g=o(10),m=o(14);function y(){var t,e;r()(this,y);for(var o=arguments.length,a=Array(o),n=0;n<o;n++)a[n]=arguments[n];return(e=t=i()(this,(e=y.__proto__||Object.getPrototypeOf(y)).call.apply(e,[this].concat(a)))).$usedState=["$compid__1797","$compid__1798","$compid__1799","$compid__1800","searchModalVisible","creatParty","isEntertain","shoppingBagStore"],t.handleSearchCancelClick=function(){t.setState({searchModalVisible:!1}),g.a.getLang(m.a.lang,"index")},t.handleOpenSearchModal=function(){g.a.getLang(m.a.lang,"index"),t.setState({searchModalVisible:!0})},t.chooseShop=function(e){var o=(n=t.props.shoppingBagStore).setShop,a=n.setTakeoutAddress,n=n.clearTakeawayData,r=t.$router.params,s=r.activityNo;return void 0!==s&&s?(s=d.a.getCurrentPages(),s=_.c.routes.combo.match(s[s.length-2].route),o(e),d.a.navigateBack({delta:s?1:2}),!0):("store"===r.modeType&&(a(null),n()),!1)},t.customComponents=["HtLoginWrapper","HtTabPane","TabSelectShop","SearchShopModal"],i()(t,e)}o(1424),a=d.a.Component,s()(y,a),e()(y,[{key:"_constructor",value:function(t){c()(y.prototype.__proto__||Object.getPrototypeOf(y.prototype),"_constructor",this).call(this,t),this.state={searchModalVisible:!1,creatParty:"",isEntertain:""},this.$$refs=new d.a.RefsArray}},{key:"componentDidMount",value:function(){var t=void 0===(t=(e=this.$router.params).creatParty)?"":t,e=void 0===(e=e.isEntertain)?"":e;Object(u.b)("认证支持门店"),this.setState({creatParty:t||"",isEntertain:e})}},{key:"componentWillUnmount",value:function(){(0,this.props.shoppingBagStore.setSearchClosetNoStockShop)({categoryId:"",productId:"",skuNo:"",name:"",src:"",canBuy:null,isHomeSetOut:!1})}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.$prefix,e=Object(h.genCompid)(t+"$compid__1797"),o=(e=n()(e,2))[0],a=(e=e[1],Object(h.genCompid)(t+"$compid__1798")),r=(a=n()(a,2))[0],s=(a=a[1],Object(h.genCompid)(t+"$compid__1799")),i=(s=n()(s,2))[0],c=(s=s[1],t=Object(h.genCompid)(t+"$compid__1800"),(t=n()(t,2))[0]),p=(t=t[1],this.__state.searchModalVisible),d=((l=this.__props||{}).user||{}).setPartyOrder,l=void 0===(l=l.shoppingBagStore.searchClosetNoStockShop)?{src:"",name:""}:l,u=void 0===(u=(l=this.$router.params).isEntertain)?"":u,g=void 0===(g=l.activityNo)?"":g,m=void 0===(m=l.isFromBusyManual)?"":m;return l=void 0===(l=l.curCity)?"":l,h.propsManager.set({identityPath:_.u.chooseShop},e,o),h.propsManager.set({current:0,index:0},a,r),h.propsManager.set({onOpenSearchModal:this.handleOpenSearchModal,isEntertain:u,creatParty:"",setPartyOrder:d,onChooseShop:this.chooseShop,isFromBusyManual:m,curCity:l,isFrom:"young"},s,i),p&&h.propsManager.set({visible:p,onCancelClick:this.handleSearchCancelClick,isEntertain:u,creatParty:"",setPartyOrder:d,activityNo:g,onChooseShop:this.chooseShop,isFrom:"young"},t,c),Object.assign(this.__state,{$compid__1797:e,$compid__1798:a,$compid__1799:s,$compid__1800:t}),this.__state}}]),a=s=y,s.$$events=[],s.$$componentPath="pages/index/store/young_shop_list/index",e=a,e=Object(p.a)([Object(l.inject)("user","shoppingBagStore"),l.observer],e),Component(o(0).default.createComponent(e,!0))},349:function(t,e,o){t.exports=o.p+"pages/index/store/young_shop_list/index.wxml"}},[[3299,0,1,2,3]]]); 
 			}); 	require("pages/index/store/young_shop_list/index.js");
 	