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
Z([[7],[3,'card']])
Z([3,'item'])
Z([[6],[[7],[3,'card']],[3,'isNative']])
Z([3,'navPage'])
Z([3,'coupon-item'])
Z([[6],[[7],[3,'card']],[3,'url']])
Z([3,'coupon-left'])
Z([[6],[[7],[3,'card']],[3,'isHotelDeal']])
Z([3,'price'])
Z([[6],[[7],[3,'card']],[3,'header']])
Z([[7],[3,'index']])
Z([[2,'&&'],[[6],[[7],[3,'card']],[3,'header']],[[2,'>'],[[6],[[6],[[7],[3,'card']],[3,'header']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'card']],[3,'subHeader']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'card']],[3,'isExpired']]],[[6],[[7],[3,'card']],[3,'useNowUrl']]])
Z(z[3])
Z(z[4])
Z(z[2])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
})(__WXML_GLOBAL__.ops_cached.$gwx5_1);return __WXML_GLOBAL__.ops_cached.$gwx5_1
}
function gz$gwx5_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_2)return __WXML_GLOBAL__.ops_cached.$gwx5_2
__WXML_GLOBAL__.ops_cached.$gwx5_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'card']])
Z([3,'main'])
Z([3,'none'])
Z([[6],[[7],[3,'card']],[3,'clickUrlNative']])
Z([3,'navPage'])
Z([3,'top'])
Z([[6],[[7],[3,'card']],[3,'clickUrl']])
Z([[6],[[7],[3,'card']],[3,'statusText']])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx5_2);return __WXML_GLOBAL__.ops_cached.$gwx5_2
}
function gz$gwx5_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_3)return __WXML_GLOBAL__.ops_cached.$gwx5_3
__WXML_GLOBAL__.ops_cached.$gwx5_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[6],[[7],[3,'coupon']],[3,'records']],[[6],[[6],[[7],[3,'coupon']],[3,'records']],[3,'length']]])
Z([3,'coupon'])
Z([[6],[[7],[3,'coupon']],[3,'brandName']])
Z([[6],[[7],[3,'coupon']],[3,'status']])
Z([[7],[3,'showQrcode']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_3);return __WXML_GLOBAL__.ops_cached.$gwx5_3
}
function gz$gwx5_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_4)return __WXML_GLOBAL__.ops_cached.$gwx5_4
__WXML_GLOBAL__.ops_cached.$gwx5_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'nearby'])
Z([[2,'&&'],[[7],[3,'shopList']],[[6],[[7],[3,'shopList']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_4);return __WXML_GLOBAL__.ops_cached.$gwx5_4
}
function gz$gwx5_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_5)return __WXML_GLOBAL__.ops_cached.$gwx5_5
__WXML_GLOBAL__.ops_cached.$gwx5_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[10],[[7],[3,'nearby']]])
Z([3,'nearby'])
})(__WXML_GLOBAL__.ops_cached.$gwx5_5);return __WXML_GLOBAL__.ops_cached.$gwx5_5
}
function gz$gwx5_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_6)return __WXML_GLOBAL__.ops_cached.$gwx5_6
__WXML_GLOBAL__.ops_cached.$gwx5_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'J_detail'])
Z([3,'left'])
Z([3,'header'])
Z([[6],[[7],[3,'couponDetail']],[3,'header']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'header']],[3,'text']])
Z([[2,'&&'],[[6],[[7],[3,'couponDetail']],[3,'subHeader']],[[6],[[6],[[7],[3,'couponDetail']],[3,'subHeader']],[3,'text']]])
Z([[6],[[7],[3,'couponDetail']],[3,'url']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_6);return __WXML_GLOBAL__.ops_cached.$gwx5_6
}
function gz$gwx5_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_7)return __WXML_GLOBAL__.ops_cached.$gwx5_7
__WXML_GLOBAL__.ops_cached.$gwx5_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'mycoupon '],[[2,'?:'],[[2,'==='],[[7],[3,'activeSelectorIndex']],[[2,'-'],[1,1]]],[1,''],[1,'mycoupondown']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showHeader']],[[7],[3,'couponSelectors']]],[[6],[[7],[3,'couponSelectors']],[3,'length']]])
Z([[7],[3,'couponSelectors']])
Z([[7],[3,'index']])
Z([3,'selectorTrigger'])
Z([3,'couponSelector'])
Z(z[3])
Z([[2,'==='],[[7],[3,'activeSelectorIndex']],[[7],[3,'index']]])
Z([[2,'!=='],[[7],[3,'activeSelectorIndex']],[[2,'-'],[1,1]]])
Z([3,'couponSelectorList'])
Z([[2,'&&'],[[6],[[7],[3,'listView']],[3,'list']],[[6],[[6],[[7],[3,'listView']],[3,'list']],[3,'length']]])
Z([[7],[3,'listView']])
Z([3,'tryAgain'])
Z([3,'pullDown'])
Z([3,'reachBottom'])
Z([3,'onPageExceptionTap'])
Z([[7],[3,'pullDown']])
Z([[7],[3,'reachBottom']])
Z([3,'list-card'])
Z([3,'cardIndex'])
Z([3,'card'])
Z([[6],[[7],[3,'listView']],[3,'list']])
Z([[7],[3,'cardIndex']])
Z([3,'navPage'])
Z([[7],[3,'card']])
Z(z[23])
Z([[7],[3,'showDisableCouponBtn']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_7);return __WXML_GLOBAL__.ops_cached.$gwx5_7
}
function gz$gwx5_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_8)return __WXML_GLOBAL__.ops_cached.$gwx5_8
__WXML_GLOBAL__.ops_cached.$gwx5_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'listView']])
Z([3,'tryAgain'])
Z([3,'pullDown'])
Z([3,'reachBottom'])
Z([3,'onPageExceptionTap'])
Z([[7],[3,'pullDown']])
Z([[7],[3,'reachBottom']])
Z([3,'list-card'])
Z([3,'cardIndex'])
Z([3,'card'])
Z([[6],[[7],[3,'listView']],[3,'list']])
Z(z[8])
Z([[7],[3,'card']])
Z([[7],[3,'cardIndex']])
Z([3,'deleteConfirm'])
Z([3,'navPage'])
})(__WXML_GLOBAL__.ops_cached.$gwx5_8);return __WXML_GLOBAL__.ops_cached.$gwx5_8
}
function gz$gwx5_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_9)return __WXML_GLOBAL__.ops_cached.$gwx5_9
__WXML_GLOBAL__.ops_cached.$gwx5_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'J_detail'])
Z([3,'updateShopUuid'])
Z([[7],[3,'lxdata']])
Z([[7],[3,'orderOptions']])
Z(z[2])
Z(z[3])
Z([[7],[3,'hasPopup']])
Z([3,'mymini-tip'])
Z([[7],[3,'pageUrl']])
Z([3,'，优惠不错过'])
})(__WXML_GLOBAL__.ops_cached.$gwx5_9);return __WXML_GLOBAL__.ops_cached.$gwx5_9
}
__WXML_GLOBAL__.ops_set.$gwx5=z;
__WXML_GLOBAL__.ops_init.$gwx5=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./packages/order/components/coupon-card/coupon-card.wxml','./packages/order/components/order-card/order-card.wxml','./packages/order/components/payment-coupon/payment-coupon.wxml','./packages/order/components/payment-nearby/nearby.wxml','./packages/order/components/payment-nearby/payment-nearby.wxml','./nearby.wxml','./packages/order/pages/coupondetail/coupondetail.wxml','./packages/order/pages/mycoupon/mycoupon.wxml','./packages/order/pages/myorder/myorder.wxml','./packages/order/pages/payment/payment.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',1,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,2,e,s,gg)){oD.wxVkey=1
var fE=_mz(z,'view',['bind:tap',3,'class',1,'data-url',2],[],e,s,gg)
var hG=_n('view')
_rz(z,hG,'class',6,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,7,e,s,gg)){oH.wxVkey=1
}
else{oH.wxVkey=2
var oJ=_v()
_(oH,oJ)
var lK=function(tM,aL,eN,gg){
var oP=_v()
_(eN,oP)
if(_oz(z,11,tM,aL,gg)){oP.wxVkey=1
}
oP.wxXCkey=1
return eN
}
oJ.wxXCkey=2
_2z(z,9,lK,e,s,gg,oJ,'price','index','{{index}}')
}
var cI=_v()
_(hG,cI)
if(_oz(z,12,e,s,gg)){cI.wxVkey=1
}
oH.wxXCkey=1
cI.wxXCkey=1
_(fE,hG)
var cF=_v()
_(fE,cF)
if(_oz(z,13,e,s,gg)){cF.wxVkey=1
}
cF.wxXCkey=1
_(oD,fE)
}
else{oD.wxVkey=2
var xQ=_mz(z,'view',['bind:tap',14,'class',1,'data-isnative',2,'data-url',3],[],e,s,gg)
var fS=_n('view')
_rz(z,fS,'class',18,e,s,gg)
var cT=_v()
_(fS,cT)
if(_oz(z,19,e,s,gg)){cT.wxVkey=1
}
else{cT.wxVkey=2
var oV=_v()
_(cT,oV)
var cW=function(lY,oX,aZ,gg){
var e2=_v()
_(aZ,e2)
if(_oz(z,23,lY,oX,gg)){e2.wxVkey=1
}
e2.wxXCkey=1
return aZ
}
oV.wxXCkey=2
_2z(z,21,cW,e,s,gg,oV,'price','index','{{index}}')
}
var hU=_v()
_(fS,hU)
if(_oz(z,24,e,s,gg)){hU.wxVkey=1
}
cT.wxXCkey=1
hU.wxXCkey=1
_(xQ,fS)
var oR=_v()
_(xQ,oR)
if(_oz(z,25,e,s,gg)){oR.wxVkey=1
}
oR.wxXCkey=1
_(oD,xQ)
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
var o4=_v()
_(r,o4)
if(_oz(z,0,e,s,gg)){o4.wxVkey=1
var x5=_mz(z,'view',['class',1,'hoverClass',1],[],e,s,gg)
var o6=_v()
_(x5,o6)
if(_oz(z,3,e,s,gg)){o6.wxVkey=1
var f7=_mz(z,'view',['bind:tap',4,'class',1,'data-url',2],[],e,s,gg)
var c8=_v()
_(f7,c8)
if(_oz(z,7,e,s,gg)){c8.wxVkey=1
}
c8.wxXCkey=1
_(o6,f7)
}
else{o6.wxVkey=2
var h9=_mz(z,'view',['bind:tap',8,'class',1,'data-url',2],[],e,s,gg)
var o0=_v()
_(h9,o0)
if(_oz(z,11,e,s,gg)){o0.wxVkey=1
}
o0.wxXCkey=1
_(o6,h9)
}
o6.wxXCkey=1
_(o4,x5)
}
o4.wxXCkey=1
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx5_3()
var oBB=_v()
_(r,oBB)
if(_oz(z,0,e,s,gg)){oBB.wxVkey=1
var aDB=_n('view')
_rz(z,aDB,'class',1,e,s,gg)
var tEB=_v()
_(aDB,tEB)
if(_oz(z,2,e,s,gg)){tEB.wxVkey=1
var eFB=_v()
_(tEB,eFB)
if(_oz(z,3,e,s,gg)){eFB.wxVkey=1
}
eFB.wxXCkey=1
}
else{tEB.wxVkey=2
}
tEB.wxXCkey=1
_(oBB,aDB)
}
var lCB=_v()
_(r,lCB)
if(_oz(z,4,e,s,gg)){lCB.wxVkey=1
}
oBB.wxXCkey=1
lCB.wxXCkey=1
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
d_[x[3]]["nearby"]=function(e,s,r,gg){
var z=gz$gwx5_4()
var b=x[3]+':nearby'
r.wxVkey=b
gg.f=$gdc(f_["./packages/order/components/payment-nearby/nearby.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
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
var m3=function(e,s,r,gg){
var z=gz$gwx5_4()
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx5_5()
var xIB=e_[x[4]].i
_ai(xIB,x[5],e_,x[4],1,1)
var oJB=_v()
_(r,oJB)
var fKB=_oz(z,1,e,s,gg)
var cLB=_gd(x[4],fKB,e_,d_)
if(cLB){
var hMB=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
oJB.wxXCkey=3
cLB(hMB,hMB,oJB,gg)
gg.f=cur_globalf
}
else _w(fKB,x[4],1,42)
xIB.pop()
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[x[5]],ic:[]}
d_[x[6]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx5_6()
var cOB=_n('view')
_rz(z,cOB,'class',0,e,s,gg)
var lQB=_n('view')
_rz(z,lQB,'class',1,e,s,gg)
var tSB=_v()
_(lQB,tSB)
var eTB=function(oVB,bUB,xWB,gg){
var fYB=_v()
_(xWB,fYB)
if(_oz(z,5,oVB,bUB,gg)){fYB.wxVkey=1
}
fYB.wxXCkey=1
return xWB
}
tSB.wxXCkey=2
_2z(z,3,eTB,e,s,gg,tSB,'header','index','{{index}}')
var aRB=_v()
_(lQB,aRB)
if(_oz(z,6,e,s,gg)){aRB.wxVkey=1
}
aRB.wxXCkey=1
_(cOB,lQB)
var oPB=_v()
_(cOB,oPB)
if(_oz(z,7,e,s,gg)){oPB.wxVkey=1
}
oPB.wxXCkey=1
_(r,cOB)
return r
}
e_[x[6]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx5_7()
var h1B=_n('view')
_rz(z,h1B,'class',0,e,s,gg)
var o2B=_v()
_(h1B,o2B)
if(_oz(z,1,e,s,gg)){o2B.wxVkey=1
var a6B=_v()
_(o2B,a6B)
var t7B=function(b9B,e8B,o0B,gg){
var oBC=_mz(z,'view',['bind:tap',4,'class',1,'data-selector-index',2],[],b9B,e8B,gg)
var fCC=_v()
_(oBC,fCC)
if(_oz(z,7,b9B,e8B,gg)){fCC.wxVkey=1
}
fCC.wxXCkey=1
_(o0B,oBC)
return o0B
}
a6B.wxXCkey=2
_2z(z,2,t7B,e,s,gg,a6B,'item','index','{{index}}')
}
var c3B=_v()
_(h1B,c3B)
if(_oz(z,8,e,s,gg)){c3B.wxVkey=1
var cDC=_mz(z,'scroll-view',['scrollY',-1,'class',9],[],e,s,gg)
_(c3B,cDC)
}
var o4B=_v()
_(h1B,o4B)
if(_oz(z,10,e,s,gg)){o4B.wxVkey=1
}
var hEC=_mz(z,'list-view',['listview',11,'onexception',1,'onpulldown',2,'onreachbottom',3,'ontryagain',4,'pulldown',5,'reachbottom',6],[],e,s,gg)
var oFC=_n('view')
_rz(z,oFC,'slot',18,e,s,gg)
var cGC=_v()
_(oFC,cGC)
var oHC=function(aJC,lIC,tKC,gg){
var bMC=_mz(z,'coupon-card',['bind:tap',23,'card',1,'onnavpage',2],[],aJC,lIC,gg)
_(tKC,bMC)
return tKC
}
cGC.wxXCkey=4
_2z(z,21,oHC,e,s,gg,cGC,'card','cardIndex','{{cardIndex}}')
_(hEC,oFC)
_(h1B,hEC)
var l5B=_v()
_(h1B,l5B)
if(_oz(z,26,e,s,gg)){l5B.wxVkey=1
}
o2B.wxXCkey=1
c3B.wxXCkey=1
c3B.wxXCkey=3
o4B.wxXCkey=1
l5B.wxXCkey=1
_(r,h1B)
return r
}
e_[x[7]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx5_8()
var xOC=_mz(z,'list-view',['listview',0,'onexception',1,'onpulldown',1,'onreachbottom',2,'ontryagain',3,'pulldown',4,'reachbottom',5],[],e,s,gg)
var oPC=_n('view')
_rz(z,oPC,'slot',7,e,s,gg)
var fQC=_v()
_(oPC,fQC)
var cRC=function(oTC,hSC,cUC,gg){
var lWC=_mz(z,'order-card',['card',12,'cardindex',1,'ondeleteorder',2,'onnavpage',3],[],oTC,hSC,gg)
_(cUC,lWC)
return cUC
}
fQC.wxXCkey=4
_2z(z,10,cRC,e,s,gg,fQC,'card','cardIndex','cardIndex')
_(xOC,oPC)
_(r,xOC)
return r
}
e_[x[8]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx5_9()
var tYC=_n('view')
_rz(z,tYC,'class',0,e,s,gg)
var eZC=_mz(z,'payment-coupon',['bind:updateshopuuid',1,'lxData',1,'orderOptions',2],[],e,s,gg)
_(tYC,eZC)
var b1C=_mz(z,'payment-nearby',['lxData',4,'orderOptions',1],[],e,s,gg)
_(tYC,b1C)
_(r,tYC)
var o2C=_mz(z,'mymini-tip',['hasPopup',6,'id',1,'pageUrl',2],[],e,s,gg)
_(r,o2C)
var x3C=_n('pop-up')
_rz(z,x3C,'remainingText',9,e,s,gg)
_(r,x3C)
return r
}
e_[x[9]]={f:m8,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['packages/order/components/coupon-card/coupon-card.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/order/components/coupon-card/coupon-card.wxml'] = [$gwx5, './packages/order/components/coupon-card/coupon-card.wxml'];else __wxAppCode__['packages/order/components/coupon-card/coupon-card.wxml'] = $gwx5( './packages/order/components/coupon-card/coupon-card.wxml' );
		__wxAppCode__['packages/order/components/order-card/order-card.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/order/components/order-card/order-card.wxml'] = [$gwx5, './packages/order/components/order-card/order-card.wxml'];else __wxAppCode__['packages/order/components/order-card/order-card.wxml'] = $gwx5( './packages/order/components/order-card/order-card.wxml' );
		__wxAppCode__['packages/order/components/payment-coupon/payment-coupon.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/order/components/payment-coupon/payment-coupon.wxml'] = [$gwx5, './packages/order/components/payment-coupon/payment-coupon.wxml'];else __wxAppCode__['packages/order/components/payment-coupon/payment-coupon.wxml'] = $gwx5( './packages/order/components/payment-coupon/payment-coupon.wxml' );
		__wxAppCode__['packages/order/components/payment-nearby/payment-nearby.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/order/components/payment-nearby/payment-nearby.wxml'] = [$gwx5, './packages/order/components/payment-nearby/payment-nearby.wxml'];else __wxAppCode__['packages/order/components/payment-nearby/payment-nearby.wxml'] = $gwx5( './packages/order/components/payment-nearby/payment-nearby.wxml' );
		__wxAppCode__['packages/order/pages/coupondetail/coupondetail.json'] = {"navigationBarTitleText":"抵用券详情","enablePullDownRefresh":false,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/order/pages/coupondetail/coupondetail.wxml'] = [$gwx5, './packages/order/pages/coupondetail/coupondetail.wxml'];else __wxAppCode__['packages/order/pages/coupondetail/coupondetail.wxml'] = $gwx5( './packages/order/pages/coupondetail/coupondetail.wxml' );
		__wxAppCode__['packages/order/pages/mycoupon/mycoupon.json'] = {"navigationBarTitleText":"优惠券","enablePullDownRefresh":true,"usingComponents":{"list-view":"../../../../common/components/list-view/list-view","coupon-card":"../../components/coupon-card/coupon-card"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/order/pages/mycoupon/mycoupon.wxml'] = [$gwx5, './packages/order/pages/mycoupon/mycoupon.wxml'];else __wxAppCode__['packages/order/pages/mycoupon/mycoupon.wxml'] = $gwx5( './packages/order/pages/mycoupon/mycoupon.wxml' );
		__wxAppCode__['packages/order/pages/myorder/myorder.json'] = {"navigationBarTitleText":"我的订单","enablePullDownRefresh":true,"usingComponents":{"list-view":"../../../../common/components/list-view/list-view","order-card":"../../components/order-card/order-card"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/order/pages/myorder/myorder.wxml'] = [$gwx5, './packages/order/pages/myorder/myorder.wxml'];else __wxAppCode__['packages/order/pages/myorder/myorder.wxml'] = $gwx5( './packages/order/pages/myorder/myorder.wxml' );
		__wxAppCode__['packages/order/pages/payment/payment.json'] = {"navigationBarTitleText":"支付结果","enablePullDownRefresh":false,"usingComponents":{"payment-coupon":"../../components/payment-coupon/payment-coupon","payment-nearby":"../../components/payment-nearby/payment-nearby","mymini-tip":"../../../../compatible/components/mymini-tip/index","pop-up":"../../../../common/components/pop-up/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/order/pages/payment/payment.wxml'] = [$gwx5, './packages/order/pages/payment/payment.wxml'];else __wxAppCode__['packages/order/pages/payment/payment.wxml'] = $gwx5( './packages/order/pages/payment/payment.wxml' );
	
	__wxRoute = 'packages/order/components/coupon-card/coupon-card';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/order/components/coupon-card/coupon-card.js';	define("packages/order/components/coupon-card/coupon-card.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../compatible/lib/app_compatible.js"),Component({properties:{card:{type:Object}},methods:{navPage:function(e){var t=e.currentTarget.dataset.url;this.triggerEvent("navpage",{url:t})}}}); 
 			}); 	require("packages/order/components/coupon-card/coupon-card.js");
 		__wxRoute = 'packages/order/components/order-card/order-card';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/order/components/order-card/order-card.js';	define("packages/order/components/order-card/order-card.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../compatible/lib/app_compatible.js"),Component({properties:{card:{type:Object},cardindex:{type:Number}},methods:{navPage:function(e){var t=e.currentTarget.dataset.url;this.triggerEvent("navpage",{url:t})},showMoreOptions:function(e){var t=this,r=e.currentTarget.dataset.index,n=e.currentTarget.dataset.type,i=e.currentTarget.dataset.orderindex;wx.showActionSheet({itemList:["删除订单"],success:function(e){wx.showModal({title:"确认删除订单吗?",content:"",showCancel:!0,success:function(e){e.confirm&&t.triggerEvent("deleteorder",{deleteIndex:r,deleteOrderType:n,orderindex:i})},fail:function(e){wx.showToast({title:"删除失败",icon:"loading",duration:1500,mask:!0})}})},fail:function(e){}})}}}); 
 			}); 	require("packages/order/components/order-card/order-card.js");
 		__wxRoute = 'packages/order/components/payment-coupon/payment-coupon';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/order/components/payment-coupon/payment-coupon.js';	define("packages/order/components/payment-coupon/payment-coupon.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../compatible/lib/app_compatible.js");var e=require("../../../../compatible/lib/sparrow.js"),o=require("../../../../compatible/config/index.js"),t=require("../../../../compatible/lib/sparrow.js").lxmina,a=require("../../../../compatible/lib/logan.js"),r={view:"b_jh0abhnc"},d={click:"b_12w3ef9t"},i={click:"b_pu257v03"};Component({properties:{orderOptions:{type:Object,observer:"_orderOptionsChange"},lxData:{type:Object}},data:{},methods:{showQrcode:function(e){t.moduleClick(i.click,this.data.lxData);var o=e.currentTarget.dataset.couponQrcode;this.setData({showQrcode:!0,couponQrcode:o})},closeQrcode:function(){this.setData({showQrcode:!1})},goToOrderDetail:function(e){t.moduleClick(d.click,this.data.lxData);var a=this.data.orderOptions,r=a.orderScope,i=a.orderId,c="food"!==r?"/pages/webview/webview?url=".concat(encodeURIComponent("".concat(o.DOMAIN,"/ifuse/redirect?scenename=deal_order_detail&token=!&openId=!&orderid=").concat(i))):"/packages/msdeal/pages/deal-order-detail/deal-order-detail?orderId=".concat(i);wx.redirectTo({url:c})},fetchCoupon:function(e){var d=this;getApp().bridge.request({url:o.DOMAIN+o.API.PAYMENT_COUPON_DETAIL,data:e}).then((function(e){if(e&&e.data&&200===e.data.code){var o=e.data,i={dealName:o.dealName,brandName:o.brandName,records:o.records,status:o.status};t.moduleView(r.view,d.data.lxData),d.setData({coupon:i}),e.data.shopUuid&&d.triggerEvent("updateshopuuid",{shopUuid:e.data.shopUuid})}else a.log("error status code: "+e.statusCode)})).catch((function(e){a.log("fetch detail error:"+JSON.stringify(e))}))},_orderOptionsChange:function(o,t){if(t=t||{},o.orderId!==t.orderId){var a={orderId:o.orderId,orderScope:o.orderScope,type:"base64",size:10,margin:0,token:"!"},r=e.geo.getLocationSync();r&&(a.latitude=r.latitude,a.longitude=r.longitude),this.fetchCoupon(a)}}}}); 
 			}); 	require("packages/order/components/payment-coupon/payment-coupon.js");
 		__wxRoute = 'packages/order/components/payment-nearby/payment-nearby';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/order/components/payment-nearby/payment-nearby.js';	define("packages/order/components/payment-nearby/payment-nearby.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../compatible/lib/app_compatible.js");var t=require("../../../../compatible/lib/sparrow.js"),a=require("../../../../compatible/lib/sparrow.js").lxmina,e=require("../../../../compatible/lib/sparrow.js").navigation.navigateTo,i={view:"b_xsu7ufq4",click:"b_2ktad1im"};Component({properties:{orderOptions:{type:Object,observer:"_orderOptionsChange"},lxData:{type:Object}},data:{},methods:{tapNearbyShop:function(t){a.moduleClick(i.click,this.data.lxData),e({url:t.currentTarget.dataset.url})},fetchNearby:function(t){var e=this;getApp().bridge.request({url:"https://mapi.dianping.com/mapi/wechat/getnearshop.bin",data:t}).then((function(t){if(t&&t.data){a.moduleView(i.view,e.data.lxData);var o={title:t.data.title,shopList:t.data.shopListByCategory};e.setData({nearby:o})}})).catch((function(t){}))},_orderOptionsChange:function(a){if(a.shopUuid){var e={shopUuid:a.shopUuid},i=t.geo.getLocationSync();i&&(e.lat=i.latitude,e.lng=i.longitude);var o=t.geo.getCitySync();o&&(e.appcityid=o.cityId);var r=t.geo.getLocCitySync();r&&(e.locatedcityid=r.cityId),this.fetchNearby(e)}}}}); 
 			}); 	require("packages/order/components/payment-nearby/payment-nearby.js");
 		__wxRoute = 'packages/order/pages/myorder/myorder';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/order/pages/myorder/myorder.js';	define("packages/order/pages/myorder/myorder.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../compatible/lib/app_compatible.js");var t,e=require("../../../../compatible/lib/owl.js"),i=require("../../../../compatible/lib/sparrow.js"),r=Object.assign,a=require("../../../../compatible/config/index.js"),n=require("../../../../compatible/lib/logan.js"),s={all:1,topay:2,touse:3,refund:4,coupon:5},o={data:{currentType:"all",couponList:[],deleteIndex:0,deleteOrderType:0,pager:"",orderindex:0,clientType:"iPhone",preventFetch:!1,isIPX:!1,listView:{},reachBottom:!1,pullDown:!1},onLoad:function(i){var r=this;t=getApp(),this.reloadOrder=function(t,e){e&&200===e.status&&(this.setData({listView:{firstLoading:!0},currentType:"all",pager:""}),"order"===this.data.currentDetail?this.fetchList("all","refresh"):this.fetchCouponList())},t.env.register("__apply_ugc_add_review_success__",this.reloadOrder.bind(this));var a=this,n=i.currentType||a.data.currentType,o=i.currentDetail||"order";try{e.owl.pageSpeed.createFirstContentfulPaint(["order"])}catch(t){e.owl.error.addError("list page => list pageSpeed error: ",t)}t.init([{name:"token",level:1}]).then((function(){r.setData({listView:{firstLoading:!0}}),a.fetchList(s[n]),wx.getSystemInfo({success:function(t){var e=-1!==t.model.search("iPhone"),i=-1!==t.model.search("iPhone X");a.setData({clientType:e?"iPhone":"Android",isIPX:i,currentDetail:o,currentType:n})}})})).catch((function(t){throw new Error("myorder onload failed"+t)}))},fetchList:function(t,r){var o=this,c=this;this.preventFetch(),i.request.mina({url:a.DOMAIN+a.API.GET_ORDER,data:{type:t,pager:"refresh"===r?"":this.data.pager},method:"POST"}).then((function(r){if(n.log("order page => response: ".concat(JSON.stringify(r))),r&&200===r.statusCode)if(200===r.data.loginCode){var a=r.data.list;o.getStorageList("dp_order_list").then((function(i){var n=JSON.parse(i||"[]"),s=!1;n.map((function(e){e.key===t&&(s=!0,e.value=a)})),s||n.push({key:t,value:a}),wx.setStorage({key:"dp_order_list",data:JSON.stringify(n)}),a.length?o.setData({listView:{list:a,firstLoading:!1,isEnd:!r.data.hasNextPage,showLoading:r.data.hasNextPage},pager:r.data.pager,preventFetch:!1,reachBottom:!1,pullDown:!1},(function(){e.owl.pageSpeed.addFirstContentfulPaint("order")})):o.setData({listView:{listError:{iconType:4}}})})).catch((function(t){}))}else i.login.logout(),i.login.must().then((function(){o.fetchList(s[o.data.currentType])}));else o.setData({listView:{listError:{iconType:1}}})})).catch((function(e){o.getStorageList("dp_order_list").then((function(e){var i=JSON.parse(e||"[]").filter((function(e){return e.key===t}));i&&i.length&&i[0].value?c.setData({listView:{list:i[0].value,isEnd:!0,showLoading:!1},pager:"",preventFetch:!1}):c.setData({listView:{listError:{iconType:1},pullDown:!1}})})).catch((function(t){}))}))},getStorageList:function(t){return new Promise((function(e,i){try{e(wx.getStorageSync(t))}catch(t){i(t)}}))},onPullDownRefresh:function(){this.setData({pullDown:!0})},pullDown:function(){var t=this.data.currentDetail;if("order"===t){var e=this.data.currentType;this.fetchList(s[e],"refresh")}else"coupon"===t&&this.fetchCouponList();wx.stopPullDownRefresh()},onReachBottom:function(){this.setData({reachBottom:!0})},reachBottom:function(){var t=this.data.currentDetail;"order"===t?this.fetchMoreOrder():"coupon"===t&&this.fetchMoreCoupon()},fetchMoreOrder:function(){var t=this,e=this.data.preventFetch,r=this.data.listView.isEnd;if(e||r);else{var o=s[this.data.currentType];this.preventFetch(),i.request.mina({url:a.DOMAIN+a.API.GET_ORDER,data:{type:o,pager:this.data.pager||""},method:"POST"}).then((function(e){if(n.log("order page => more response: ".concat(JSON.stringify(e))),e&&200===e.statusCode){var i=e.data.list;t.setData({listView:{list:t.data.listView.list.concat(i),isEnd:!e.data.hasNextPage,showLoading:e.data.hasNextPage},reachBottom:!1,pullDown:!1,pager:e.data.pager,preventFetch:!1})}else t.setData({listView:{listError:{iconType:1}}})})).catch((function(e){var i={list:t.data.listView.list,tryAgain:!0};t.setData({listView:i})}))}},preventFetch:function(){var t=this.data.listView.tryAgain;this.setData({preventFetch:!!t})},switchTab:function(t){var e=t.currentTarget.id;this.setData({listView:{firstLoading:!0},currentType:e,pager:""}),this.fetchList(s[e])},deleteConfirm:function(t){var e=this,r=this.data.listView.list,s=t.detail.deleteIndex,o=t.detail.deleteOrderType,c=t.detail.orderindex,l=this.data.clientType,d={index:c,option:"delete",type:o,orderId:r[s].orderId,extendOrderId:r[s].extendOrderId,clientType:l};return n.log("order page => delete params: ".concat(JSON.stringify(d))),new Promise((function(t){i.request.mina({url:a.DOMAIN+a.API.DELETE_ORDER,data:d,method:"POST"}).then((function(t){n.log("order page => delete response: ".concat(JSON.stringify(t))),t&&200===t.statusCode?(r.splice(s,1),wx.showToast({title:"删除成功",icon:"success",duration:1500,mask:!0})):wx.showToast({title:"删除失败",icon:"loading",duration:1500,mask:!0}),r.length?e.setData({listView:{list:r,showLoading:r.length>9}}):e.setData({listView:{listError:{iconType:4}}})})).catch((function(e){t()}))}))},navPage:function(t){var e=t.detail.url;if(e){var r=i.url.parseUrl(e),a=r.uri,n=r.query,s=n.url;if(s){var o={test:"c.qcs.test.sankuai.com",prod:"dache.meituan.com"};if((s=decodeURIComponent(s)).indexOf(o.test)>-1||s.indexOf(o.prod)>-1){var c=i.url.parseUrl(s),l=c.uri,d=c.query;d.finger="*",s=i.url.stringify(l,d)}n.url=encodeURIComponent(s)}e=i.url.stringify(a,n),i.navigation.navigateTo({url:e})}},handleSwitchTab:function(t){var e=t.currentTarget.dataset.detail;if(this.setData({listView:{firstLoading:!0},pager:"",currentDetail:e}),"order"===e){var i=this.data.currentType;this.fetchList(s[i])}"coupon"===e&&this.fetchCouponList()},tryAgain:function(){"order"===this.data.currentDetail?this.fetchList(this.data.params,"refresh"):this.fetchCouponList()},onPageExceptionTap:function(){"order"===this.data.currentDetail?this.fetchMoreOrder():this.fetchMoreCoupon()},onUnload:function(){getApp().env.unregister("__apply_ugc_add_review_success__")}};o=r(o),(0,e.page)(Object.assign({pageName:"order_myorder"},o)); 
 			}); 	require("packages/order/pages/myorder/myorder.js");
 		__wxRoute = 'packages/order/pages/coupondetail/coupondetail';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/order/pages/coupondetail/coupondetail.js';	define("packages/order/pages/coupondetail/coupondetail.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../compatible/lib/app_compatible.js");var e=require("../../../../compatible/lib/sparrow.js"),t=require("../../../../compatible/config/index.js");Page({data:{couponDetail:{}},onLoad:function(e){var t=this;getApp().init([{name:"token",level:1}]).then((function(){t.fetchDetail(e)})).catch((function(e){}))},fetchDetail:function(e){var o=this;return new Promise((function(n){getApp().bridge.request({url:t.DOMAIN+t.API.COUPON_DETAIL,data:{couponId:e.couponId,couponType:e.couponType||"normal",isHotelDeal:e.isHotelDeal||!1},method:"POST"}).then((function(e){if(e&&200===e.statusCode){var t=e.data.coupon,n=t.header;n&&n.length>0&&n.map((function(e){e.textsize?e.couponSize=2*e.textsize:e.couponSize=24})),o.setData({couponDetail:t})}})).catch((function(e){n()}))}))},navCoupon:function(){var t=this.data.couponDetail.url;t&&e.navigation.navigateTo({url:t})}}); 
 			}); 	require("packages/order/pages/coupondetail/coupondetail.js");
 		__wxRoute = 'packages/order/pages/payment/payment';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/order/pages/payment/payment.js';	define("packages/order/pages/payment/payment.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../compatible/lib/app_compatible.js");var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var r in a)Object.prototype.hasOwnProperty.call(a,r)&&(e[r]=a[r])}return e},t=require("../../../../compatible/lib/sparrow.js"),a=require("../../../../compatible/lib/sparrow.js").lxmina,r=require("../../../../compatible/lib/logan.js"),i=getApp(),n="c_p7um4q25",o={click:"b_t9qymhei"},s="b_dianping_nova_68lvr7ly_mc",p={data:{showQrcode:!1,pageUrl:"packages/order/pages/payment/payment",hasPopup:!1},onReady:function(){wx.hideShareMenu()},onLoad:function(e){this._setPageView(e),i.init([{name:"city",level:1},{name:"locCity",level:1},{name:"location",level:1}]).then((function(e){r.log("app init success! ")})).catch((function(e){r.log("app init failed! "+JSON.stringify(e))})),this._captureScreen=function(t,r){a.moduleClick(s,{order_id:e.orderId})},getApp().env.register("__user_capture_screen__",this._captureScreen)},onUnload:function(){this._captureScreen&&(getApp().env.unregister("__user_capture_screen__",this._captureScreen),this._captureScreen=null)},onShareAppMessage:function(e){if("button"==e.from){var t=e.target.dataset;return a.moduleClick(o.click,this.data.lxData),{path:t.shareUrl,desc:t.shareDesc,title:t.shareTitle,imageUrl:t.shareImgUrl}}},updateShopUuid:function(t){if(t.detail.shopUuid){var a=this.data.orderOptions;this.setData({orderOptions:e({},a,{shopUuid:t.detail.shopUuid})})}},_setPageView:function(e){var t=i.getLxData();this.setData({lxdata:t,orderOptions:{orderId:e.orderId,orderScope:e.orderScope}}),a.pageView(n,t)},onBonusShow:function(){this.setData({hasPopup:!0})},onBonusClose:function(){this.setData({hasPopup:!1}),t.event.trigger("popupClose")}};Page((0,t.pageBase)(Object.assign({pageName:"order_payment"},p))); 
 			}); 	require("packages/order/pages/payment/payment.js");
 		__wxRoute = 'packages/order/pages/mycoupon/mycoupon';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/order/pages/mycoupon/mycoupon.js';	define("packages/order/pages/mycoupon/mycoupon.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../compatible/lib/app_compatible.js");var t,e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var o=arguments[e];for(var a in o)Object.prototype.hasOwnProperty.call(o,a)&&(t[a]=o[a])}return t},o=require("../../../../compatible/lib/sparrow.js"),a=require("../../../../compatible/lib/owl.js"),n=require("../../../../compatible/lib/sparrow.js").lxmina,r=require("../../../../compatible/lib/logan.js"),i=require("../../../../compatible/config/index.js"),s="c_ph5isv7z",c="b_77rvcxac",l="b_hbi03hiy",p="b_ixf6vqbt",u=[{id:0,type:0,name:"全部"},{id:1,type:1,name:"抵用券"}],h=[{id:1,type:1,name:"到期时间"},{id:2,type:0,name:"领取时间"}],d=[u,h];Page({data:{currentType:"all",couponSelectors:[u[0],h[0]],activeSelectorIndex:-1,selectorList:d,couponList:[],pager:"",orderindex:0,clientType:"iPhone",preventFetch:!1,isIPX:!1,listView:{},reachBottom:!1,pullDown:!1,showDisableCouponBtn:!0,showHeader:!0},opts:{},retry:{onLoad:3,pullDown:3,handleCouponSelector:3},counterTypes:["onLoad","pullDown","handleCouponSelector"],onShow:function(){n.pageView(s)},onLoad:function(e){var o=this;t=getApp();var n=this,r=e.currentDetail||"coupon",i=!0;"false"===e.showHeader&&(i=!1);var s=!0;"false"===e.showDisableCouponBtn&&(s=!1),e.select=!0,e&&(void 0!==e.sortType&&(this.opts.sortType=e.sortType),void 0!==e.filterType&&(this.opts.filterType=e.filterType)),t.init([{name:"token",level:1}]).then((function(){o.setData({listView:{firstLoading:!0},showHeader:i,showDisableCouponBtn:s}),e.counterType="onLoad",o.retry.onLoad=3,n.fetchCouponList(e),wx.getSystemInfo({success:function(t){var e=-1!==t.model.search("iPhone"),o=-1!==t.model.search("iPhone X");n.setData({clientType:e?"iPhone":"Android",isIPX:o,currentDetail:r})}})})).catch((function(t){a.owl.error.addError("mycoupon onload failed: ",t,!0),o.loganLogCurrent("onLoad","我的优惠券启动失败".concat(t),"","")}))},onPullDownRefresh:function(){this.setData({pullDown:!0})},pullDown:function(){this.retry.pullDown=3,this.fetchCouponList({counterType:"pullDown"}),wx.stopPullDownRefresh()},onReachBottom:function(){this.setData({reachBottom:!0})},reachBottom:function(){this.fetchMoreCoupon()},preventFetch:function(){var t=this.data.listView.tryAgain;this.setData({preventFetch:!!t})},navPage:function(t){n.moduleClick(c);var e=t.detail.url;e&&o.navigation.navigateTo({url:e})},fetchCouponList:function(){var t=this,n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=this.getState(),s=Object.prototype.toString;o.request.mina({url:i.DOMAIN+i.API.GET_COUPON,data:e({getSelector:!0===n.select,pager:""},r),method:"POST"}).then((function(e){if(e&&200===e.statusCode)if(e.data&&t.isObject(e.data))if(e.data.code&&200===e.data.code){var r=e.data.list,i=!0===n.select&&e.data.selectorList||d;r&&r.length>0&&r.map((function(t){var e=t.header;e&&e.length>0&&e.map((function(t){t.textsize?t.couponSize=2*t.textsize:t.couponSize=24}))})),r.length?t.setData({listView:{list:r,isEnd:!e.data.hasNextPage,showLoading:e.data.hasNextPage},reachBottom:!1,pullDown:!1,selectorList:i,pager:e.data.pager}):t.setData({listView:{listError:{iconType:7}},selectorList:i,reachBottom:!1,pullDown:!1}),d=i}else{if(e.data.code&&1001===e.data.code){t.loganLogCurrent("fetchCouponData","用户未登录","200",e.data.loginCode);var c=n.counterType;-1!==t.counterTypes.indexOf(c)&&(t.retry[c]>0?(t.loganLogCurrent("fetchCouponData","重试".concat(c," 第").concat(4-t.data.retryCount,"次"),"",""),t.retry[c]--,o.login.logout(),o.login.must().then((function(){t.fetchCouponList(n)}))):(t.setData({listView:{listError:{iconType:7}},selectorList:d,reachBottom:!1,pullDown:!1}),t.loganLogCurrent("fetchCouponData","退出".concat(c,"重试"),"","")))}else t.setData({listView:{listError:{iconType:2}},reachBottom:!1,pullDown:!1});t.loganLogCurrent("fetchCouponList","code错误","200",e.data.code)}else t.setData({listView:{listError:{iconType:2}},reachBottom:!1,pullDown:!1}),t.loganLogCurrent("fetchCouponList","res.data类型错误","[object Object]",s.call(e.data)),a.owl.error.addError("券列表res.data类型错误: ",s.call(e.data));else t.setData({listView:{listError:{iconType:2}},reachBottom:!1,pullDown:!1}),t.loganLogCurrent("fetchCouponList","statusCode错误","200",e.statusCode),a.owl.error.addError("券列表接口statusCode错误: ",e.statusCode)})).catch((function(e){t.setData({listView:{listError:{iconType:1}},reachBottom:!1,pullDown:!1}),t.loganLogCurrent("fetchCouponList","券列表接口异常".concat(e)),a.owl.error.addError("券列表接口异常: ",e)}))},fetchMoreCoupon:function(t){var a=this,n=this.data.preventFetch,r=this.data.listView.isEnd;if(n||r);else{this.preventFetch();var s=this.getState();o.request.mina({url:i.DOMAIN+i.API.GET_COUPON,data:e({pager:this.data.pager},s),method:"POST"}).then((function(t){if(t&&200===t.statusCode)if(t.data&&a.isObject(t.data)){var e=t.data.list;e&&e.length>0&&e.map((function(t){var e=t.header;e&&e.length>0&&e.map((function(t){t.textsize?t.couponSize=2*t.textsize:t.couponSize=24}))})),a.setData({listView:{list:a.data.listView.list.concat(e),isEnd:!t.data.hasNextPage,showLoading:t.data.hasNextPage},reachBottom:!1,pullDown:!1,pager:t.data.pager,preventFetch:!1})}else a.loganLogCurrent("fetchCouponList","res.data类型错误","[object Object]",toString.call(t.data));else{var o={list:a.data.listView.list,tryAgain:!0};a.setData({listView:o}),a.loganLogCurrent("fetchMoreCoupon","statusCode错误","200",t.statusCode)}})).catch((function(t){var e={list:a.data.listView.list,tryAgain:!0};a.setData({listView:e}),a.loganLogCurrent("fetchMoreCoupon","券列表接口异常".concat(t))}))}},selectorTrigger:function(t){var e=parseInt(t.currentTarget.dataset.selectorIndex),o=this.data.activeSelectorIndex;0===e?n.moduleClick(l):1===e&&n.moduleClick(p),this.setData({activeSelectorIndex:o===e?-1:e})},hideTrigger:function(t){this.setData({activeSelectorIndex:-1})},handleCouponSelector:function(t){var e=this.data.activeSelectorIndex,o=t.target.dataset.selectorItem,a=this.data.couponSelectors.slice();a[e]=o,this.setData({couponSelectors:a,activeSelectorIndex:-1});this.retry.handleCouponSelector=3,this.fetchCouponList({counterType:"handleCouponSelector",select:!0})},tryAgain:function(){this.fetchCouponList()},onPageExceptionTap:function(){this.fetchMoreCoupon()},showDisableCouponTap:function(){o.navigation.navigateTo({url:"/packages/order/pages/mycoupon/mycoupon?showHeader=false&filterType=2&showDisableCouponBtn=false"})},getState:function(){var t={},e=this.data.couponSelectors;return t.type=e[0].type||"",this.opts.filterType&&(t.filterType=this.opts.filterType),this.opts.sortType&&(t.sortType=this.opts.sortType),this.data.showHeader&&(t.sortType=e[1].type),t},isArray:function(t){return t&&"[object Array]"===Object.prototype.toString.call(t)},isObject:function(t){return t&&"[object Object]"===Object.prototype.toString.call(t)},loganLogCurrent:function(t,e,o,a){r.log("MyCoupon-".concat(t).concat(e,": 预期").concat(o,",实际:").concat(a))}}); 
 			}); 	require("packages/order/pages/mycoupon/mycoupon.js");
 	