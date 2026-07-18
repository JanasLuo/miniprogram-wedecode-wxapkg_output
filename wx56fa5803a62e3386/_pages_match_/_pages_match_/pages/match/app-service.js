/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx1=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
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
Z([3,'at-dialog'])
Z([[6],[[7],[3,'useInfo']],[3,'showUsePoint']])
Z([3,'at-dialog__container'])
Z([3,'at-dialog__footer'])
Z([3,'onUsePointCancel'])
Z([3,'width: 240rpx'])
Z([3,'large'])
Z([3,'primary'])
Z([3,'onUsePointConfirm'])
Z(z[5])
Z(z[6])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx1_1);return __WXML_GLOBAL__.ops_cached.$gwx1_1
}
function gz$gwx1_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_2)return __WXML_GLOBAL__.ops_cached.$gwx1_2
__WXML_GLOBAL__.ops_cached.$gwx1_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'groupData']],[3,'list']])
Z([3,'onClick'])
Z([a,[3,'card pt_40r pb_50r pl_40r pr_40r group '],[[2,'?:'],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'match_status']],[3,'value']],[1,4]],[1,'bg_main c_f'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'enroll_status']],[1,3]],[[2,'=='],[[6],[[7],[3,'item']],[3,'enroll_status']],[1,4]]])
Z([3,'flex jc_around ai_end mt_16r'])
Z([3,'flex-2'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'custom_gender_switch']],[1,1]])
Z([3,'fs_28r'])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'enroll_man_limits']],[1,0]])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'enroll_women_limits']],[1,0]])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'enroll_limits']],[1,0]])
Z([[6],[[7],[3,'item']],[3,'match_status']])
Z([a,[3,'van-button '],[[2,'?:'],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'match_status']],[3,'value']],[1,4]],[1,'bg_fff'],[[2,'?:'],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'match_status']],[3,'value']],[1,4]],[1,'bg_000 c_f'],[1,'bg_main c_f']]]])
Z([[6],[[6],[[7],[3,'item']],[3,'match_status']],[3,'value']])
Z([3,''])
})(__WXML_GLOBAL__.ops_cached.$gwx1_2);return __WXML_GLOBAL__.ops_cached.$gwx1_2
}
function gz$gwx1_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_3)return __WXML_GLOBAL__.ops_cached.$gwx1_3
__WXML_GLOBAL__.ops_cached.$gwx1_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'at-dialog'])
Z([[6],[[7],[3,'notificationData']],[3,'showAgree']])
Z([3,'at-dialog__container'])
Z([3,'at-dialog__footer'])
Z([3,'onAgreeCancel'])
Z([3,'width: 180rpx'])
Z([3,'large'])
Z([3,'primary'])
Z([3,'onAgreeConfirm'])
Z([3,'width: 340rpx;margin-left:20rpx'])
Z([[2,'>'],[[6],[[7],[3,'notificationData']],[3,'readed']],[1,0]])
Z(z[6])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx1_3);return __WXML_GLOBAL__.ops_cached.$gwx1_3
}
function gz$gwx1_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_4)return __WXML_GLOBAL__.ops_cached.$gwx1_4
__WXML_GLOBAL__.ops_cached.$gwx1_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'card pt_40r pb_50r pl_40r pr_40r'])
Z([[2,'=='],[[7],[3,'type']],[1,1]])
Z([[2,'!='],[[7],[3,'type']],[1,1]])
Z(z[1])
Z(z[1])
Z(z[1])
Z([3,'mt_8r flow '])
Z([3,'flex ai_center flow-item fs_28r c_text lh_40r'])
Z([[2,'>'],[[6],[[7],[3,'matchIntro']],[3,'custom_gender_switch']],[1,0]])
Z([[2,'>'],[[6],[[7],[3,'matchIntro']],[3,'enroll_man_limits']],[1,0]])
Z([[2,'>'],[[6],[[7],[3,'matchIntro']],[3,'enroll_women_limits']],[1,0]])
Z([[2,'>'],[[6],[[7],[3,'matchIntro']],[3,'enroll_limits']],[1,0]])
Z([[6],[[7],[3,'matchIntro']],[3,'enroll_start_time']])
Z([[6],[[7],[3,'matchIntro']],[3,'enroll_end_time']])
Z([[2,'!='],[[6],[[7],[3,'matchIntro']],[3,'draw_start_time']],[1,0]])
Z(z[1])
Z([[2,'=='],[[6],[[7],[3,'matchIntro']],[3,'custom_age_switch']],[1,1]])
Z([[2,'||'],[[2,'&&'],[[2,'=='],[[7],[3,'type']],[1,1]],[[6],[[7],[3,'matchIntro']],[3,'enroll_record']]],[[2,'&&'],[[2,'=='],[[7],[3,'type']],[1,1]],[[2,'<'],[[6],[[7],[3,'matchIntro']],[3,'match_status']],[1,3]]]])
Z(z[0])
Z([[6],[[6],[[7],[3,'matchIntro']],[3,'default_player']],[3,'id_player']])
Z([[2,'&&'],[[6],[[6],[[7],[3,'matchIntro']],[3,'default_player']],[3,'id_player']],[[2,'!='],[[6],[[7],[3,'matchIntro']],[3,'mobilephone']],[1,null]]])
Z([3,'bindPlayer'])
Z([3,'flex player-info fs_28r'])
Z(z[19])
Z([[2,'?:'],[[6],[[7],[3,'matchIntro']],[3,'enroll_record']],[1,'1'],[1,'2']])
Z([[2,'=='],[[6],[[6],[[7],[3,'matchIntro']],[3,'default_player']],[3,'is_default']],[1,1]])
Z([3,'button--small'])
Z([3,'small'])
Z([3,'default'])
Z(z[21])
Z([3,'flex player-info fs_28r c_text'])
Z(z[19])
Z([3,'0'])
Z(z[26])
Z(z[27])
Z(z[28])
Z([[2,'||'],[[6],[[7],[3,'matchIntro']],[3,'match_content']],[[6],[[7],[3,'matchIntro']],[3,'content']]])
Z([[8],'wxParseData',[[6],[[7],[3,'matchContent']],[3,'nodes']]])
Z([3,'wxParse'])
Z([[2,'&&'],[[2,'=='],[[7],[3,'type']],[1,0]],[[6],[[7],[3,'matchIntro']],[3,'notice']]])
Z([[8],'wxParseData',[[6],[[7],[3,'matchNotice']],[3,'nodes']]])
Z(z[38])
})(__WXML_GLOBAL__.ops_cached.$gwx1_4);return __WXML_GLOBAL__.ops_cached.$gwx1_4
}
function gz$gwx1_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_5)return __WXML_GLOBAL__.ops_cached.$gwx1_5
__WXML_GLOBAL__.ops_cached.$gwx1_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'catchtap'])
Z([3,'ml_32r mr_32r mb_32r mt_32r'])
Z([3,'onRadioChange'])
Z([[7],[3,'radio']])
Z([[6],[[6],[[7],[3,'playerData']],[3,'list']],[3,'up']])
Z([3,'#002965'])
Z([3,'radio-list'])
Z([3,'radio-label'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[2,'&&'],[[2,'>'],[[6],[[6],[[6],[[7],[3,'playerData']],[3,'list']],[3,'up']],[3,'length']],[1,0]],[[2,'>'],[[6],[[6],[[6],[[7],[3,'playerData']],[3,'list']],[3,'down']],[3,'length']],[1,0]]])
Z([[2,'>'],[[6],[[6],[[6],[[7],[3,'playerData']],[3,'list']],[3,'down']],[3,'length']],[1,0]])
Z(z[0])
Z([3,'ml_32r mr_32r mb_32r'])
Z(z[2])
Z(z[3])
Z([[6],[[6],[[7],[3,'playerData']],[3,'list']],[3,'down']])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
})(__WXML_GLOBAL__.ops_cached.$gwx1_5);return __WXML_GLOBAL__.ops_cached.$gwx1_5
}
function gz$gwx1_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_6)return __WXML_GLOBAL__.ops_cached.$gwx1_6
__WXML_GLOBAL__.ops_cached.$gwx1_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onCancel'])
Z([3,'onConfirm'])
Z([3,'#002965'])
Z([3,'新增选手'])
Z(z[2])
Z([3,'确定'])
Z([[6],[[7],[3,'playerData']],[3,'isShow']])
Z([3,'请选择报名比赛的选手'])
Z([3,'onPlayerChange'])
Z([[7],[3,'playerData']])
Z([3,'oncloseDialog'])
Z([3,'dialog-close'])
Z([3,'close'])
Z([3,'24px'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_6);return __WXML_GLOBAL__.ops_cached.$gwx1_6
}
function gz$gwx1_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_7)return __WXML_GLOBAL__.ops_cached.$gwx1_7
__WXML_GLOBAL__.ops_cached.$gwx1_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'matchIntro']],[3,'title']])
Z([3,'main'])
Z([a,[3,'padding-bottom: '],[[7],[3,'bottomH']],[3,'rpx']])
Z([3,'page'])
Z([[2,'==='],[[7],[3,'showPage']],[1,null]])
Z([[2,'==='],[[7],[3,'showPage']],[1,false]])
Z([3,'fail'])
Z([[2,'==='],[[7],[3,'showPage']],[1,true]])
Z([3,'match'])
Z(z[8])
Z([a,[3,'min-height: '],[[7],[3,'tabMinHeight']],[3,'px']])
Z([[7],[3,'tabActive']])
Z([3,'onTabChange'])
Z([1,false])
Z([3,'#002965'])
Z([3,'at-tabs'])
Z([1,2])
Z([3,'intro'])
Z([3,'赛事概览'])
Z([3,'group'])
Z([3,'赛事列表'])
Z([3,'review'])
Z([3,'赛事回顾'])
Z([[2,'=='],[[7],[3,'tabActive']],[1,'intro']])
Z([[7],[3,'matchIntro']])
Z([3,'0'])
Z([[2,'=='],[[7],[3,'tabActive']],[1,'group']])
Z([3,'club-container pl_32r pr_32r'])
Z([3,'pickerConfirm'])
Z([[7],[3,'pickerData']])
Z([3,'toMatchDetail'])
Z([[7],[3,'groupData']])
Z([[10],[[7],[3,'groupData']]])
Z([3,'more'])
Z([3,'club-container mt_20r pl_32r pr_32r'])
Z([3,'toReviewDetail'])
Z([[6],[[7],[3,'reviews']],[3,'list']])
Z([[9],[[10],[[7],[3,'reviews']]],[[8],'title',[1,'当前暂无精彩瞬间']]])
Z(z[33])
Z([[7],[3,'showRegister']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_7);return __WXML_GLOBAL__.ops_cached.$gwx1_7
}
function gz$gwx1_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_8)return __WXML_GLOBAL__.ops_cached.$gwx1_8
__WXML_GLOBAL__.ops_cached.$gwx1_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'detail']],[3,'title']])
Z([3,'main'])
Z([a,[3,'padding-bottom: '],[[7],[3,'bottomH']],[3,'rpx']])
Z([3,'page'])
Z([[2,'==='],[[7],[3,'showPage']],[1,null]])
Z([[2,'==='],[[7],[3,'showPage']],[1,false]])
Z([3,'fail'])
Z([[2,'==='],[[7],[3,'showPage']],[1,true]])
Z([3,'playerClick'])
Z([[7],[3,'detail']])
Z([3,'1'])
Z([a,[3,'footer-bar-white posr '],[[2,'?:'],[[7],[3,'isiPhoneX']],[1,'ipx'],[1,'']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'detail']],[3,'agreement_content']],[[2,'=='],[[6],[[7],[3,'detail']],[3,'match_status']],[1,2]]],[[2,'!'],[[6],[[7],[3,'detail']],[3,'enroll_record']]]],[[2,'!=='],[[6],[[7],[3,'detail']],[3,'enroll_count']],[[6],[[7],[3,'detail']],[3,'enroll_limits']]]])
Z([[2,'?:'],[[2,'>'],[[6],[[7],[3,'notificationData']],[3,'readed']],[1,0]],[1,'onAgreeShow'],[1,'onAgreeChange']])
Z([3,'#002965'])
Z([[2,'?:'],[[6],[[7],[3,'notificationData']],[3,'agree']],[1,'agree'],[1,'']])
Z([3,'28rpx'])
Z([[6],[[7],[3,'notificationData']],[3,'agree']])
Z([3,'flex flex_wrap jc_between'])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'detail']],[3,'down_second']],[1,0]],[[2,'=='],[[6],[[7],[3,'detail']],[3,'enroll_count']],[[6],[[7],[3,'detail']],[3,'enroll_limits']]]])
Z([3,'onCountdown'])
Z([3,'reload'])
Z([[6],[[7],[3,'detail']],[3,'down_second']])
Z([[2,'=='],[[7],[3,'mobilephone']],[1,null]])
Z([3,'toRegister'])
Z([3,'white-space: nowrap'])
Z([3,'primary'])
Z([3,'flex flex_wrap jc_between mt_20r'])
Z([[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'detail']],[3,'custom_gender_switch']],[1,0]],[[6],[[7],[3,'detail']],[3,'enroll_record']]],[[2,'>'],[[6],[[7],[3,'detail']],[3,'match_status']],[1,2]]])
Z([[2,'||'],[[6],[[7],[3,'detail']],[3,'buttonAction']],[1,'']])
Z([[2,'||'],[[6],[[6],[[7],[3,'detail']],[3,'button']],[3,'butColor']],[1,'#002965']])
Z(z[25])
Z([3,'0'])
Z([[6],[[6],[[7],[3,'detail']],[3,'button']],[3,'disabled']])
Z([[2,'=='],[[6],[[6],[[7],[3,'detail']],[3,'button']],[3,'disabled']],[1,false]])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'detail']],[3,'enroll_man_limits']],[1,0]],[[6],[[7],[3,'detail']],[3,'button']]])
Z(z[29])
Z(z[30])
Z(z[25])
Z(z[10])
Z(z[33])
Z(z[34])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'detail']],[3,'enroll_women_limits']],[1,0]],[[6],[[7],[3,'detail']],[3,'buttonWomen']]])
Z(z[29])
Z([3,'#E31837'])
Z([3,' white-space: nowrap'])
Z([3,'2'])
Z([[6],[[6],[[7],[3,'detail']],[3,'buttonWomen']],[3,'disabled']])
Z([[2,'=='],[[6],[[6],[[7],[3,'detail']],[3,'buttonWomen']],[3,'disabled']],[1,false]])
Z([[7],[3,'showRegister']])
Z([3,'agreeCancel'])
Z([3,'agreeConfirm'])
Z([3,'notification'])
Z([[7],[3,'notificationData']])
Z([3,'usePointCancel'])
Z([3,'usePointConfirm'])
Z([[7],[3,'useInfo']])
Z([3,'getPlayerCancel'])
Z([3,'getPlayerClose'])
Z([3,'getPlayerConmfirm'])
Z([[7],[3,'playerData']])
Z([[9],[[8],'icons',[[7],[3,'icons']]],[[8],'showShare',[[7],[3,'showShare']]]])
Z([3,'share'])
Z([[9],[[9],[[8],'showPoster',[[7],[3,'showPoster']]],[[8],'posterPath',[[7],[3,'posterPath']]]],[[8],'icons',[[7],[3,'icons']]]])
Z([3,'poster'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_8);return __WXML_GLOBAL__.ops_cached.$gwx1_8
}
function gz$gwx1_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_9)return __WXML_GLOBAL__.ops_cached.$gwx1_9
__WXML_GLOBAL__.ops_cached.$gwx1_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'赛事报名'])
Z([3,'main'])
Z([a,[3,'padding-bottom: '],[[7],[3,'bottomH']],[3,'rpx']])
Z([[2,'==='],[[7],[3,'showPage']],[1,true]])
Z([[8],'wxParseData',[[6],[[7],[3,'matchContent']],[3,'nodes']]])
Z([3,'wxParse'])
Z([[2,'>'],[[6],[[6],[[7],[3,'coupon_info']],[3,'list']],[3,'length']],[1,0]])
Z([3,'mb_40r mt_60r pl_30r pr_30r'])
Z([[7],[3,'coupon_info']])
Z([[2,'=='],[[6],[[7],[3,'coupon_info']],[3,'is_receive_all']],[1,false]])
Z([3,'getcollect'])
Z([3,'primary'])
Z([[2,'==='],[[7],[3,'showPage']],[1,false]])
Z([3,'fail'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_9);return __WXML_GLOBAL__.ops_cached.$gwx1_9
}
__WXML_GLOBAL__.ops_set.$gwx1=z;
__WXML_GLOBAL__.ops_init.$gwx1=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/match/components/credit-confirm/index.wxml','./pages/match/components/group/index.wxml','./pages/match/components/notification/index.wxml','./pages/match/components/overview/index.wxml','/template/wxParse/wxParse.wxml','./pages/match/components/player-list/index.wxml','./pages/match/components/player-popup/index.wxml','./pages/match/detail/index.wxml','/template/fail.wxml','/template/more.wxml','./pages/match/match-detail/index.wxml','/template/share.wxml','/template/poster.wxml','./pages/match/result/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_1()
var oB=_mz(z,'van-popup',['round',-1,'class',0,'show',1],[],e,s,gg)
var xC=_mz(z,'view',['catchtouchmove',-1,'class',2],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',3,e,s,gg)
var fE=_mz(z,'van-button',['plain',-1,'round',-1,'bind:click',4,'customStyle',1,'size',2,'type',3],[],e,s,gg)
_(oD,fE)
var cF=_mz(z,'van-button',['round',-1,'bind:click',8,'customStyle',1,'size',2,'type',3],[],e,s,gg)
_(oD,cF)
_(xC,oD)
_(oB,xC)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx1_2()
var oH=_v()
_(r,oH)
var cI=function(lK,oJ,aL,gg){
var eN=_mz(z,'view',['bind:tap',1,'class',1,'data-id',2],[],lK,oJ,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,4,lK,oJ,gg)){bO.wxVkey=1
}
var oP=_n('view')
_rz(z,oP,'class',5,lK,oJ,gg)
var oR=_n('view')
_rz(z,oR,'class',6,lK,oJ,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,7,lK,oJ,gg)){fS.wxVkey=1
var cT=_n('view')
_rz(z,cT,'class',8,lK,oJ,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,9,lK,oJ,gg)){hU.wxVkey=1
}
var oV=_v()
_(cT,oV)
if(_oz(z,10,lK,oJ,gg)){oV.wxVkey=1
}
hU.wxXCkey=1
oV.wxXCkey=1
_(fS,cT)
}
else{fS.wxVkey=2
var cW=_v()
_(fS,cW)
if(_oz(z,11,lK,oJ,gg)){cW.wxVkey=1
}
cW.wxXCkey=1
}
fS.wxXCkey=1
_(oP,oR)
var xQ=_v()
_(oP,xQ)
if(_oz(z,12,lK,oJ,gg)){xQ.wxVkey=1
var oX=_mz(z,'van-button',['round',-1,'customClass',13,'data-value',1,'type',2],[],lK,oJ,gg)
_(xQ,oX)
}
xQ.wxXCkey=1
xQ.wxXCkey=3
_(eN,oP)
bO.wxXCkey=1
_(aL,eN)
return aL
}
oH.wxXCkey=4
_2z(z,0,cI,e,s,gg,oH,'item','index','')
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx1_3()
var aZ=_mz(z,'van-popup',['round',-1,'class',0,'show',1],[],e,s,gg)
var t1=_mz(z,'view',['catchtouchmove',-1,'class',2],[],e,s,gg)
var e2=_n('view')
_rz(z,e2,'class',3,e,s,gg)
var b3=_mz(z,'van-button',['plain',-1,'round',-1,'bind:click',4,'customStyle',1,'size',2,'type',3],[],e,s,gg)
_(e2,b3)
var o4=_mz(z,'van-button',['round',-1,'bind:click',8,'customStyle',1,'disabled',2,'size',3,'type',4],[],e,s,gg)
_(e2,o4)
_(t1,e2)
_(aZ,t1)
_(r,aZ)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx1_4()
var o6=e_[x[3]].i
_ai(o6,x[4],e_,x[3],2,2)
var oBB=_n('view')
_rz(z,oBB,'class',0,e,s,gg)
var lCB=_v()
_(oBB,lCB)
if(_oz(z,1,e,s,gg)){lCB.wxVkey=1
}
var aDB=_v()
_(oBB,aDB)
if(_oz(z,2,e,s,gg)){aDB.wxVkey=1
}
var tEB=_v()
_(oBB,tEB)
if(_oz(z,3,e,s,gg)){tEB.wxVkey=1
}
var eFB=_v()
_(oBB,eFB)
if(_oz(z,4,e,s,gg)){eFB.wxVkey=1
}
lCB.wxXCkey=1
aDB.wxXCkey=1
tEB.wxXCkey=1
eFB.wxXCkey=1
_(r,oBB)
var f7=_v()
_(r,f7)
if(_oz(z,5,e,s,gg)){f7.wxVkey=1
var bGB=_n('view')
_rz(z,bGB,'class',6,e,s,gg)
var fKB=_n('view')
_rz(z,fKB,'class',7,e,s,gg)
var cLB=_v()
_(fKB,cLB)
if(_oz(z,8,e,s,gg)){cLB.wxVkey=1
var hMB=_v()
_(cLB,hMB)
if(_oz(z,9,e,s,gg)){hMB.wxVkey=1
}
var oNB=_v()
_(cLB,oNB)
if(_oz(z,10,e,s,gg)){oNB.wxVkey=1
}
hMB.wxXCkey=1
oNB.wxXCkey=1
}
else{cLB.wxVkey=2
var cOB=_v()
_(cLB,cOB)
if(_oz(z,11,e,s,gg)){cOB.wxVkey=1
}
cOB.wxXCkey=1
}
cLB.wxXCkey=1
_(bGB,fKB)
var oHB=_v()
_(bGB,oHB)
if(_oz(z,12,e,s,gg)){oHB.wxVkey=1
}
var xIB=_v()
_(bGB,xIB)
if(_oz(z,13,e,s,gg)){xIB.wxVkey=1
}
var oJB=_v()
_(bGB,oJB)
if(_oz(z,14,e,s,gg)){oJB.wxVkey=1
}
oHB.wxXCkey=1
xIB.wxXCkey=1
oJB.wxXCkey=1
_(f7,bGB)
}
var c8=_v()
_(r,c8)
if(_oz(z,15,e,s,gg)){c8.wxVkey=1
var oPB=_v()
_(c8,oPB)
if(_oz(z,16,e,s,gg)){oPB.wxVkey=1
}
oPB.wxXCkey=1
}
var h9=_v()
_(r,h9)
if(_oz(z,17,e,s,gg)){h9.wxVkey=1
var lQB=_n('view')
_rz(z,lQB,'class',18,e,s,gg)
var aRB=_v()
_(lQB,aRB)
if(_oz(z,19,e,s,gg)){aRB.wxVkey=1
}
var tSB=_v()
_(lQB,tSB)
if(_oz(z,20,e,s,gg)){tSB.wxVkey=1
var eTB=_mz(z,'view',['bind:tap',21,'class',1,'data-id_player',2,'data-type',3],[],e,s,gg)
var bUB=_v()
_(eTB,bUB)
if(_oz(z,25,e,s,gg)){bUB.wxVkey=1
}
var oVB=_mz(z,'van-button',['customClass',26,'size',1,'type',2],[],e,s,gg)
_(eTB,oVB)
bUB.wxXCkey=1
_(tSB,eTB)
}
else{tSB.wxVkey=2
var xWB=_mz(z,'view',['bind:tap',29,'class',1,'data-id_player',2,'data-type',3],[],e,s,gg)
var oXB=_mz(z,'van-button',['customClass',33,'size',1,'type',2],[],e,s,gg)
_(xWB,oXB)
_(tSB,xWB)
}
aRB.wxXCkey=1
tSB.wxXCkey=1
tSB.wxXCkey=3
tSB.wxXCkey=3
_(h9,lQB)
}
var o0=_v()
_(r,o0)
if(_oz(z,36,e,s,gg)){o0.wxVkey=1
var fYB=_v()
_(o0,fYB)
var cZB=_oz(z,38,e,s,gg)
var h1B=_gd(x[3],cZB,e_,d_)
if(h1B){
var o2B=_1z(z,37,e,s,gg) || {}
var cur_globalf=gg.f
fYB.wxXCkey=3
h1B(o2B,o2B,fYB,gg)
gg.f=cur_globalf
}
else _w(cZB,x[3],11,346)
}
var cAB=_v()
_(r,cAB)
if(_oz(z,39,e,s,gg)){cAB.wxVkey=1
var c3B=_v()
_(cAB,c3B)
var o4B=_oz(z,41,e,s,gg)
var l5B=_gd(x[3],o4B,e_,d_)
if(l5B){
var a6B=_1z(z,40,e,s,gg) || {}
var cur_globalf=gg.f
c3B.wxXCkey=3
l5B(a6B,a6B,c3B,gg)
gg.f=cur_globalf
}
else _w(o4B,x[3],13,303)
}
f7.wxXCkey=1
c8.wxXCkey=1
h9.wxXCkey=1
h9.wxXCkey=3
o0.wxXCkey=1
cAB.wxXCkey=1
o6.pop()
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[x[4]],ic:[]}
d_[x[5]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx1_5()
var o0B=_mz(z,'view',['catchtap',0,'class',1],[],e,s,gg)
var xAC=_mz(z,'van-radio-group',['bind:change',2,'value',1],[],e,s,gg)
var oBC=_v()
_(xAC,oBC)
var fCC=function(hEC,cDC,oFC,gg){
var oHC=_mz(z,'van-radio',['checkedColor',5,'customClass',1,'labelClass',2,'name',3],[],hEC,cDC,gg)
_(oFC,oHC)
return oFC
}
oBC.wxXCkey=4
_2z(z,4,fCC,e,s,gg,oBC,'item','index','')
_(o0B,xAC)
_(r,o0B)
var e8B=_v()
_(r,e8B)
if(_oz(z,9,e,s,gg)){e8B.wxVkey=1
}
var b9B=_v()
_(r,b9B)
if(_oz(z,10,e,s,gg)){b9B.wxVkey=1
var lIC=_mz(z,'view',['catchtap',11,'class',1],[],e,s,gg)
var aJC=_mz(z,'van-radio-group',['bind:change',13,'value',1],[],e,s,gg)
var tKC=_v()
_(aJC,tKC)
var eLC=function(oNC,bMC,xOC,gg){
var fQC=_mz(z,'van-radio',['disabled',-1,'checkedColor',16,'customClass',1,'labelClass',2,'name',3],[],oNC,bMC,gg)
_(xOC,fQC)
return xOC
}
tKC.wxXCkey=4
_2z(z,15,eLC,e,s,gg,tKC,'item','index','')
_(lIC,aJC)
_(b9B,lIC)
}
e8B.wxXCkey=1
b9B.wxXCkey=1
b9B.wxXCkey=3
return r
}
e_[x[5]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx1_6()
var hSC=_mz(z,'van-dialog',['closeOnClickOverlay',-1,'showCancelButton',-1,'useSlot',-1,'bind:cancel',0,'bind:confirm',1,'cancelButtonColor',1,'cancelButtonText',2,'confirmButtonColor',3,'confirmButtonText',4,'show',5,'title',6],[],e,s,gg)
var oTC=_mz(z,'player-list',['bind:click',8,'playerData',1],[],e,s,gg)
_(hSC,oTC)
var cUC=_mz(z,'view',['bind:tap',10,'class',1],[],e,s,gg)
var oVC=_mz(z,'van-icon',['name',12,'size',1],[],e,s,gg)
_(cUC,oVC)
_(hSC,cUC)
_(r,hSC)
return r
}
e_[x[6]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx1_7()
var aXC=e_[x[7]].i
_ai(aXC,x[8],e_,x[7],1,1)
_ai(aXC,x[9],e_,x[7],2,2)
var tYC=_n('navbar')
_rz(z,tYC,'title',0,e,s,gg)
_(r,tYC)
var eZC=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var o2C=_mz(z,'mp-loading',['from',3,'show',1],[],e,s,gg)
_(eZC,o2C)
var b1C=_v()
_(eZC,b1C)
if(_oz(z,5,e,s,gg)){b1C.wxVkey=1
var x3C=_v()
_(b1C,x3C)
var o4C=_oz(z,6,e,s,gg)
var f5C=_gd(x[7],o4C,e_,d_)
if(f5C){
var c6C={}
var cur_globalf=gg.f
x3C.wxXCkey=3
f5C(c6C,c6C,x3C,gg)
gg.f=cur_globalf
}
else _w(o4C,x[7],4,175)
}
else if(_oz(z,7,e,s,gg)){b1C.wxVkey=2
var h7C=_mz(z,'view',['class',8,'id',1,'style',2],[],e,s,gg)
var c9C=_mz(z,'van-tabs',['active',11,'bind:change',1,'border',2,'color',3,'customClass',4,'zIndex',5],[],e,s,gg)
var o0C=_mz(z,'van-tab',['name',17,'title',1],[],e,s,gg)
_(c9C,o0C)
var lAD=_mz(z,'van-tab',['name',19,'title',1],[],e,s,gg)
_(c9C,lAD)
var aBD=_mz(z,'van-tab',['name',21,'title',1],[],e,s,gg)
_(c9C,aBD)
_(h7C,c9C)
var o8C=_v()
_(h7C,o8C)
if(_oz(z,23,e,s,gg)){o8C.wxVkey=1
var tCD=_mz(z,'overview',['matchIntro',24,'type',1],[],e,s,gg)
_(o8C,tCD)
}
else if(_oz(z,26,e,s,gg)){o8C.wxVkey=2
var eDD=_n('view')
_rz(z,eDD,'class',27,e,s,gg)
var bED=_mz(z,'dropdownMenu',['bind:pickerConfirm',28,'pickerData',1],[],e,s,gg)
_(eDD,bED)
var oFD=_mz(z,'group',['bind:click',30,'groupData',1],[],e,s,gg)
_(eDD,oFD)
var xGD=_v()
_(eDD,xGD)
var oHD=_oz(z,33,e,s,gg)
var fID=_gd(x[7],oHD,e_,d_)
if(fID){
var cJD=_1z(z,32,e,s,gg) || {}
var cur_globalf=gg.f
xGD.wxXCkey=3
fID(cJD,cJD,xGD,gg)
gg.f=cur_globalf
}
else _w(oHD,x[7],4,1501)
_(o8C,eDD)
}
else{o8C.wxVkey=3
var hKD=_n('view')
_rz(z,hKD,'class',34,e,s,gg)
var oLD=_mz(z,'activity-review-list',['bind:click',35,'data',1],[],e,s,gg)
_(hKD,oLD)
var cMD=_v()
_(hKD,cMD)
var oND=_oz(z,38,e,s,gg)
var lOD=_gd(x[7],oND,e_,d_)
if(lOD){
var aPD=_1z(z,37,e,s,gg) || {}
var cur_globalf=gg.f
cMD.wxXCkey=3
lOD(aPD,aPD,cMD,gg)
gg.f=cur_globalf
}
else _w(oND,x[7],4,1688)
_(o8C,hKD)
}
o8C.wxXCkey=1
o8C.wxXCkey=3
o8C.wxXCkey=3
o8C.wxXCkey=3
_(b1C,h7C)
}
b1C.wxXCkey=1
b1C.wxXCkey=3
_(r,eZC)
var tQD=_n('register-dialog')
_rz(z,tQD,'showRegister',39,e,s,gg)
_(r,tQD)
aXC.pop()
aXC.pop()
return r
}
e_[x[7]]={f:m6,j:[],i:[],ti:[x[8],x[9]],ic:[]}
d_[x[10]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx1_8()
var bSD=e_[x[10]].i
_ai(bSD,x[8],e_,x[10],1,1)
_ai(bSD,x[9],e_,x[10],2,2)
_ai(bSD,x[11],e_,x[10],3,2)
_ai(bSD,x[12],e_,x[10],4,2)
var oTD=_n('navbar')
_rz(z,oTD,'title',0,e,s,gg)
_(r,oTD)
var xUD=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var fWD=_mz(z,'mp-loading',['from',3,'show',1],[],e,s,gg)
_(xUD,fWD)
var oVD=_v()
_(xUD,oVD)
if(_oz(z,5,e,s,gg)){oVD.wxVkey=1
var cXD=_v()
_(oVD,cXD)
var hYD=_oz(z,6,e,s,gg)
var oZD=_gd(x[10],hYD,e_,d_)
if(oZD){
var c1D={}
var cur_globalf=gg.f
cXD.wxXCkey=3
oZD(c1D,c1D,cXD,gg)
gg.f=cur_globalf
}
else _w(hYD,x[10],6,175)
}
else if(_oz(z,7,e,s,gg)){oVD.wxVkey=2
var o2D=_mz(z,'overview',['bind:playerClick',8,'matchIntro',1,'type',2],[],e,s,gg)
_(oVD,o2D)
var l3D=_n('view')
_rz(z,l3D,'class',11,e,s,gg)
var a4D=_v()
_(l3D,a4D)
if(_oz(z,12,e,s,gg)){a4D.wxVkey=1
var e6D=_mz(z,'van-checkbox',['bind:change',13,'checkedColor',1,'customClass',2,'iconSize',3,'value',4],[],e,s,gg)
_(a4D,e6D)
}
var b7D=_n('view')
_rz(z,b7D,'class',18,e,s,gg)
var o8D=_v()
_(b7D,o8D)
if(_oz(z,19,e,s,gg)){o8D.wxVkey=1
}
else{o8D.wxVkey=2
var x9D=_mz(z,'van-count-down',['useSlot',-1,'bind:change',20,'bind:finish',1,'time',2],[],e,s,gg)
_(o8D,x9D)
}
o8D.wxXCkey=1
o8D.wxXCkey=3
_(l3D,b7D)
var t5D=_v()
_(l3D,t5D)
if(_oz(z,23,e,s,gg)){t5D.wxVkey=1
var o0D=_mz(z,'van-button',['block',-1,'round',-1,'bind:click',24,'customStyle',1,'type',2],[],e,s,gg)
_(t5D,o0D)
}
else{t5D.wxVkey=2
var fAE=_n('view')
_rz(z,fAE,'class',27,e,s,gg)
var cBE=_v()
_(fAE,cBE)
if(_oz(z,28,e,s,gg)){cBE.wxVkey=1
var hCE=_mz(z,'van-button',['block',-1,'round',-1,'bind:click',29,'color',1,'customStyle',2,'data-sex',3,'disabled',4],[],e,s,gg)
var oDE=_v()
_(hCE,oDE)
if(_oz(z,34,e,s,gg)){oDE.wxVkey=1
}
oDE.wxXCkey=1
_(cBE,hCE)
}
else{cBE.wxVkey=2
var cEE=_v()
_(cBE,cEE)
if(_oz(z,35,e,s,gg)){cEE.wxVkey=1
var lGE=_mz(z,'van-button',['block',-1,'round',-1,'bind:click',36,'color',1,'customStyle',2,'data-sex',3,'disabled',4],[],e,s,gg)
var aHE=_v()
_(lGE,aHE)
if(_oz(z,41,e,s,gg)){aHE.wxVkey=1
}
aHE.wxXCkey=1
_(cEE,lGE)
}
var oFE=_v()
_(cBE,oFE)
if(_oz(z,42,e,s,gg)){oFE.wxVkey=1
var tIE=_mz(z,'van-button',['block',-1,'round',-1,'bind:click',43,'color',1,'customStyle',2,'data-sex',3,'disabled',4],[],e,s,gg)
var eJE=_v()
_(tIE,eJE)
if(_oz(z,48,e,s,gg)){eJE.wxVkey=1
}
eJE.wxXCkey=1
_(oFE,tIE)
}
cEE.wxXCkey=1
cEE.wxXCkey=3
oFE.wxXCkey=1
oFE.wxXCkey=3
}
cBE.wxXCkey=1
cBE.wxXCkey=3
cBE.wxXCkey=3
_(t5D,fAE)
}
a4D.wxXCkey=1
a4D.wxXCkey=3
t5D.wxXCkey=1
t5D.wxXCkey=3
t5D.wxXCkey=3
_(oVD,l3D)
}
oVD.wxXCkey=1
oVD.wxXCkey=3
_(r,xUD)
var bKE=_n('register-dialog')
_rz(z,bKE,'showRegister',49,e,s,gg)
_(r,bKE)
var oLE=_mz(z,'notification',['bind:agreeCancel',50,'bind:agreeConfirm',1,'id',2,'notificationData',3],[],e,s,gg)
_(r,oLE)
var xME=_mz(z,'credit-confirm',['bind:usePointCancel',54,'bind:usePointConfirm',1,'useInfo',2],[],e,s,gg)
_(r,xME)
var oNE=_mz(z,'player-popup',['bind:cancel',57,'bind:close',1,'bind:confirm',2,'playerData',3],[],e,s,gg)
_(r,oNE)
var fOE=_v()
_(r,fOE)
var cPE=_oz(z,62,e,s,gg)
var hQE=_gd(x[10],cPE,e_,d_)
if(hQE){
var oRE=_1z(z,61,e,s,gg) || {}
var cur_globalf=gg.f
fOE.wxXCkey=3
hQE(oRE,oRE,fOE,gg)
gg.f=cur_globalf
}
else _w(cPE,x[10],17,14)
var cSE=_v()
_(r,cSE)
var oTE=_oz(z,64,e,s,gg)
var lUE=_gd(x[10],oTE,e_,d_)
if(lUE){
var aVE=_1z(z,63,e,s,gg) || {}
var cur_globalf=gg.f
cSE.wxXCkey=3
lUE(aVE,aVE,cSE,gg)
gg.f=cur_globalf
}
else _w(oTE,x[10],19,14)
bSD.pop()
bSD.pop()
bSD.pop()
bSD.pop()
return r
}
e_[x[10]]={f:m7,j:[],i:[],ti:[x[8],x[9],x[11],x[12]],ic:[]}
d_[x[13]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx1_9()
var eXE=e_[x[13]].i
_ai(eXE,x[8],e_,x[13],1,1)
_ai(eXE,x[4],e_,x[13],2,2)
var bYE=_n('navbar')
_rz(z,bYE,'title',0,e,s,gg)
_(r,bYE)
var oZE=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var x1E=_v()
_(oZE,x1E)
if(_oz(z,3,e,s,gg)){x1E.wxVkey=1
var f3E=_v()
_(x1E,f3E)
var c4E=_oz(z,5,e,s,gg)
var h5E=_gd(x[13],c4E,e_,d_)
if(h5E){
var o6E=_1z(z,4,e,s,gg) || {}
var cur_globalf=gg.f
f3E.wxXCkey=3
h5E(o6E,o6E,f3E,gg)
gg.f=cur_globalf
}
else _w(c4E,x[13],4,686)
var o2E=_v()
_(x1E,o2E)
if(_oz(z,6,e,s,gg)){o2E.wxVkey=1
var c7E=_n('view')
_rz(z,c7E,'class',7,e,s,gg)
var l9E=_n('coupon-list')
_rz(z,l9E,'coupon',8,e,s,gg)
_(c7E,l9E)
var o8E=_v()
_(c7E,o8E)
if(_oz(z,9,e,s,gg)){o8E.wxVkey=1
var a0E=_mz(z,'van-button',['block',-1,'bindtap',10,'type',1],[],e,s,gg)
_(o8E,a0E)
}
o8E.wxXCkey=1
o8E.wxXCkey=3
_(o2E,c7E)
}
o2E.wxXCkey=1
o2E.wxXCkey=3
}
else if(_oz(z,12,e,s,gg)){x1E.wxVkey=2
var tAF=_v()
_(x1E,tAF)
var eBF=_oz(z,13,e,s,gg)
var bCF=_gd(x[13],eBF,e_,d_)
if(bCF){
var oDF={}
var cur_globalf=gg.f
tAF.wxXCkey=3
bCF(oDF,oDF,tAF,gg)
gg.f=cur_globalf
}
else _w(eBF,x[13],4,2985)
}
x1E.wxXCkey=1
x1E.wxXCkey=3
_(r,oZE)
eXE.pop()
eXE.pop()
return r
}
e_[x[13]]={f:m8,j:[],i:[],ti:[x[8],x[4]],ic:[]}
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
	__wxAppCode__['pages/match/components/credit-confirm/index.json'] = {"component":true,"usingComponents":{"van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/match/components/credit-confirm/index.wxml'] = [$gwx1, './pages/match/components/credit-confirm/index.wxml'];else __wxAppCode__['pages/match/components/credit-confirm/index.wxml'] = $gwx1( './pages/match/components/credit-confirm/index.wxml' );
		__wxAppCode__['pages/match/components/group/index.json'] = {"component":true,"usingComponents":{"van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/match/components/group/index.wxml'] = [$gwx1, './pages/match/components/group/index.wxml'];else __wxAppCode__['pages/match/components/group/index.wxml'] = $gwx1( './pages/match/components/group/index.wxml' );
		__wxAppCode__['pages/match/components/notification/index.json'] = {"component":true,"usingComponents":{"van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/match/components/notification/index.wxml'] = [$gwx1, './pages/match/components/notification/index.wxml'];else __wxAppCode__['pages/match/components/notification/index.wxml'] = $gwx1( './pages/match/components/notification/index.wxml' );
		__wxAppCode__['pages/match/components/overview/index.json'] = {"component":true,"usingComponents":{"van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/match/components/overview/index.wxml'] = [$gwx1, './pages/match/components/overview/index.wxml'];else __wxAppCode__['pages/match/components/overview/index.wxml'] = $gwx1( './pages/match/components/overview/index.wxml' );
		__wxAppCode__['pages/match/components/player-list/index.json'] = {"component":true,"usingComponents":{"van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/match/components/player-list/index.wxml'] = [$gwx1, './pages/match/components/player-list/index.wxml'];else __wxAppCode__['pages/match/components/player-list/index.wxml'] = $gwx1( './pages/match/components/player-list/index.wxml' );
		__wxAppCode__['pages/match/components/player-popup/index.json'] = {"component":true,"usingComponents":{"player-list":"../player-list/index","van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/match/components/player-popup/index.wxml'] = [$gwx1, './pages/match/components/player-popup/index.wxml'];else __wxAppCode__['pages/match/components/player-popup/index.wxml'] = $gwx1( './pages/match/components/player-popup/index.wxml' );
		__wxAppCode__['pages/match/detail/index.json'] = {"navigationBarTitleText":"滑雪赛事详情","usingComponents":{"overview":"../components/overview/index","group":"../components/group/index","dropdownMenu":"../../components/dropdownMenu/index","activity-review-list":"../../components/activity-review-list/index","van-datetime-picker":"../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../@vant/weapp/dist/toast/index","van-button":"../../../@vant/weapp/dist/button/index","van-calendar":"../../../@vant/weapp/dist/calendar/index","van-card":"../../../@vant/weapp/dist/card/index","van-cell":"../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../@vant/weapp/dist/field/index","van-icon":"../../../@vant/weapp/dist/icon/index","van-loading":"../../../@vant/weapp/dist/loading/index","van-picker":"../../../@vant/weapp/dist/picker/index","van-popup":"../../../@vant/weapp/dist/popup/index","van-search":"../../../@vant/weapp/dist/search/index","van-stepper":"../../../@vant/weapp/dist/stepper/index","van-steps":"../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../@vant/weapp/dist/tab/index","van-tabs":"../../../@vant/weapp/dist/tabs/index","van-tag":"../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../@vant/weapp/dist/empty/index","van-overlay":"../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../@vant/weapp/dist/sticky/index","van-transition":"../../../@vant/weapp/dist/transition/index","van-row":"../../../@vant/weapp/dist/row/index","van-col":"../../../@vant/weapp/dist/col/index","convert-image":"../../../components/convertImg/convertImg","navbar":"../../../components/navbar/index","nav-box":"../../../components/nav/nav-box/index","nav-holder":"../../../components/nav/nav-holder/index","nav-logo":"../../../components/nav/nav-logo/index","mp-loading":"../../../components/mp-loading/index","register-dialog":"../../../components/register-dialog/index","exchangeList":"../../../components/exchangeList/index","custom-module":"../../../components/custom-module/index","module-index":"../../../components/custom-module/module-index/index","filter-bar":"../../../components/filter-bar/filter-bar","state-tag":"../../../components/state-tag/state-tag","tabs":"../../../components/tabs/index","empty":"../../../components/empty/index","footer-bar":"../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../components/agreement-popup/agreement-popup","pagination":"../../../components/pagination/index","success":"../../../components/success/success","section-title":"../../../components/section-title/section-title","qrcode":"../../../components/qrcode/qrcode","writeoff-popup":"../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../components/radio-buttons/radio-buttons","poster-popup":"../../../components/poster-popup/poster-popup","activity-tabs":"../../../components/activity-tabs/activity-tabs","match-card":"../../../components/match-card/match-card","movable-float":"../../../components/movable-float/movable-float","event-card":"../../../components/event-card/event-card","page-holder":"../../../components/page-holder/page-holder","point-confirmation":"../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/match/detail/index.wxml'] = [$gwx1, './pages/match/detail/index.wxml'];else __wxAppCode__['pages/match/detail/index.wxml'] = $gwx1( './pages/match/detail/index.wxml' );
		__wxAppCode__['pages/match/match-detail/index.json'] = {"navigationBarTitleText":"活动详情","usingComponents":{"overview":"../components/overview/index","group":"../components/group/index","dropdownMenu":"../../components/dropdownMenu/index","activity-review-list":"../../components/activity-review-list/index","notification":"../components/notification/index","credit-confirm":"../components/credit-confirm/index","player-popup":"../components/player-popup/index","van-datetime-picker":"../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../@vant/weapp/dist/toast/index","van-button":"../../../@vant/weapp/dist/button/index","van-calendar":"../../../@vant/weapp/dist/calendar/index","van-card":"../../../@vant/weapp/dist/card/index","van-cell":"../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../@vant/weapp/dist/field/index","van-icon":"../../../@vant/weapp/dist/icon/index","van-loading":"../../../@vant/weapp/dist/loading/index","van-picker":"../../../@vant/weapp/dist/picker/index","van-popup":"../../../@vant/weapp/dist/popup/index","van-search":"../../../@vant/weapp/dist/search/index","van-stepper":"../../../@vant/weapp/dist/stepper/index","van-steps":"../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../@vant/weapp/dist/tab/index","van-tabs":"../../../@vant/weapp/dist/tabs/index","van-tag":"../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../@vant/weapp/dist/empty/index","van-overlay":"../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../@vant/weapp/dist/sticky/index","van-transition":"../../../@vant/weapp/dist/transition/index","van-row":"../../../@vant/weapp/dist/row/index","van-col":"../../../@vant/weapp/dist/col/index","convert-image":"../../../components/convertImg/convertImg","navbar":"../../../components/navbar/index","nav-box":"../../../components/nav/nav-box/index","nav-holder":"../../../components/nav/nav-holder/index","nav-logo":"../../../components/nav/nav-logo/index","mp-loading":"../../../components/mp-loading/index","register-dialog":"../../../components/register-dialog/index","exchangeList":"../../../components/exchangeList/index","custom-module":"../../../components/custom-module/index","module-index":"../../../components/custom-module/module-index/index","filter-bar":"../../../components/filter-bar/filter-bar","state-tag":"../../../components/state-tag/state-tag","tabs":"../../../components/tabs/index","empty":"../../../components/empty/index","footer-bar":"../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../components/agreement-popup/agreement-popup","pagination":"../../../components/pagination/index","success":"../../../components/success/success","section-title":"../../../components/section-title/section-title","qrcode":"../../../components/qrcode/qrcode","writeoff-popup":"../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../components/radio-buttons/radio-buttons","poster-popup":"../../../components/poster-popup/poster-popup","activity-tabs":"../../../components/activity-tabs/activity-tabs","match-card":"../../../components/match-card/match-card","movable-float":"../../../components/movable-float/movable-float","event-card":"../../../components/event-card/event-card","page-holder":"../../../components/page-holder/page-holder","point-confirmation":"../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/match/match-detail/index.wxml'] = [$gwx1, './pages/match/match-detail/index.wxml'];else __wxAppCode__['pages/match/match-detail/index.wxml'] = $gwx1( './pages/match/match-detail/index.wxml' );
		__wxAppCode__['pages/match/result/index.json'] = {"navigationBarTitleText":"赛事报名","usingComponents":{"coupon-list":"../../components/coupon-list/index","van-datetime-picker":"../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../@vant/weapp/dist/toast/index","van-button":"../../../@vant/weapp/dist/button/index","van-calendar":"../../../@vant/weapp/dist/calendar/index","van-card":"../../../@vant/weapp/dist/card/index","van-cell":"../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../@vant/weapp/dist/field/index","van-icon":"../../../@vant/weapp/dist/icon/index","van-loading":"../../../@vant/weapp/dist/loading/index","van-picker":"../../../@vant/weapp/dist/picker/index","van-popup":"../../../@vant/weapp/dist/popup/index","van-search":"../../../@vant/weapp/dist/search/index","van-stepper":"../../../@vant/weapp/dist/stepper/index","van-steps":"../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../@vant/weapp/dist/tab/index","van-tabs":"../../../@vant/weapp/dist/tabs/index","van-tag":"../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../@vant/weapp/dist/empty/index","van-overlay":"../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../@vant/weapp/dist/sticky/index","van-transition":"../../../@vant/weapp/dist/transition/index","van-row":"../../../@vant/weapp/dist/row/index","van-col":"../../../@vant/weapp/dist/col/index","convert-image":"../../../components/convertImg/convertImg","navbar":"../../../components/navbar/index","nav-box":"../../../components/nav/nav-box/index","nav-holder":"../../../components/nav/nav-holder/index","nav-logo":"../../../components/nav/nav-logo/index","mp-loading":"../../../components/mp-loading/index","register-dialog":"../../../components/register-dialog/index","exchangeList":"../../../components/exchangeList/index","custom-module":"../../../components/custom-module/index","module-index":"../../../components/custom-module/module-index/index","filter-bar":"../../../components/filter-bar/filter-bar","state-tag":"../../../components/state-tag/state-tag","tabs":"../../../components/tabs/index","empty":"../../../components/empty/index","footer-bar":"../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../components/agreement-popup/agreement-popup","pagination":"../../../components/pagination/index","success":"../../../components/success/success","section-title":"../../../components/section-title/section-title","qrcode":"../../../components/qrcode/qrcode","writeoff-popup":"../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../components/radio-buttons/radio-buttons","poster-popup":"../../../components/poster-popup/poster-popup","activity-tabs":"../../../components/activity-tabs/activity-tabs","match-card":"../../../components/match-card/match-card","movable-float":"../../../components/movable-float/movable-float","event-card":"../../../components/event-card/event-card","page-holder":"../../../components/page-holder/page-holder","point-confirmation":"../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/match/result/index.wxml'] = [$gwx1, './pages/match/result/index.wxml'];else __wxAppCode__['pages/match/result/index.wxml'] = $gwx1( './pages/match/result/index.wxml' );
	
	__wxRoute = 'pages/match/components/credit-confirm/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/match/components/credit-confirm/index.js';	define("pages/match/components/credit-confirm/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[259],{72782:(t,e,n)=>{n(35491);var s=getApp().globalData.icons;Component({properties:{useInfo:{type:Object,value:!1,observer:function(t,e){}}},data:{icons:s},attached:function(){},methods:{onUsePointConfirm:function(){this.setData({"useInfo.showUsePoint":!1});var t=this.data.useInfo;this.triggerEvent("usePointConfirm",t)},onUsePointCancel:function(){this.setData({"useInfo.showUsePoint":!1});var t=this.data.useInfo;this.triggerEvent("usePointCancel",t)}}})},35491:(t,e,n)=>{n.r(e)}},t=>{t(t.s=72782)}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/match/components/credit-confirm/index.js");
 		__wxRoute = 'pages/match/components/group/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/match/components/group/index.js';	define("pages/match/components/group/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[9136],{72898:(t,a,e)=>{e(96830);var c=getApp().globalData.icons;e(12328),Component({properties:{groupData:{type:Object,value:!1}},data:{icons:c},attached:function(){},methods:{onClick:function(t){var a=t.currentTarget.dataset.id;this.triggerEvent("click",{id_match:a})}}})},96830:(t,a,e)=>{e.r(a)}},t=>{t.O(0,[1216,9351],(()=>(72898,t(t.s=72898)))),t.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/match/components/group/index.js");
 		__wxRoute = 'pages/match/components/notification/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/match/components/notification/index.js';	define("pages/match/components/notification/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[7148],{83603:(t,a,e)=>{e(91311);var i=getApp().globalData.icons;Component({properties:{notificationData:{type:Object,value:!1,observer:function(t,a){}}},data:{icons:i},attached:function(){},methods:{onAgreeConfirm:function(){this.setData({"notificationData.agree":!0,"notificationData.showAgree":!1});var t=this.data.notificationData;this.triggerEvent("agreeConfirm",t)},onAgreeCancel:function(){this.data.notificationData.readed>0&&(this.stopReadTimer(),this.setData({"notificationData.readed":5})),this.setData({"notificationData.agree":!1,"notificationData.showAgree":!1});var t=this.data.notificationData;this.triggerEvent("agreeCancel",t)},startReadTimer:function(){var t=this;this.stopReadTimer(),this.readTimer=setInterval((function(){var a=t.data.notificationData.readed;a>0?t.setData({"notificationData.readed":a-1}):t.stopReadTimer()}),1e3)},stopReadTimer:function(){this.readTimer&&(clearInterval(this.readTimer),this.readTimer=null)}}})},91311:(t,a,e)=>{e.r(a)}},t=>{t(t.s=83603)}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/match/components/notification/index.js");
 		__wxRoute = 'pages/match/components/overview/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/match/components/overview/index.js';	define("pages/match/components/overview/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[4952],{49704:(t,e,a)=>{a(37189);var n=getApp().globalData.icons,l=a(12328);Component({properties:{matchIntro:{type:Object,value:!1,observer:function(t){var e;t&&(l.wxParse("matchContent","html",(null==t?void 0:t.match_content)||(null==t?void 0:t.content),this,0),l.wxParse("matchNotice","html",null==t?void 0:t.notice,this,0),t.userRankNameText=(null==t||null===(e=t.user_rank_name)||void 0===e?void 0:e.join("/"))||"",this.setData({matchIntro:t}))}},type:{type:Number,value:0}},data:{icons:n,matchIntro:null},attached:function(){},methods:{bindPlayer:function(t){var e=t.currentTarget.dataset,a=e.type,n=e.id_player,l=this.data.matchIntro,r=l.paylerPath,i=l.mobilephone,o=l.id;null!=i?a<2?(1==a&&(r=r+"&id_player="+n+"&is_disabled=true&id_match="+o),wx.navigateTo({url:r})):this.triggerEvent("playerClick",{id_player:n}):wx.navigateTo({url:"/pages/my/register/index"})}}})},37189:(t,e,a)=>{a.r(e)}},t=>{t.O(0,[1216,9351],(()=>(49704,t(t.s=49704)))),t.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/match/components/overview/index.js");
 		__wxRoute = 'pages/match/components/player-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/match/components/player-list/index.js';	define("pages/match/components/player-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[2049],{91796:(a,t,e)=>{e(25095);var i=getApp().globalData.icons;Component({properties:{playerData:{type:Object,value:!1,observer:function(a,t){null!=a&&this.setData({radio:a.id_player})}}},data:{icons:i,radio:""},attached:function(){},methods:{onRadioChange:function(a){this.setData({radio:a.detail}),this.triggerEvent("click",{radio:a.detail})},bindEdit:function(a){var t=a.currentTarget.dataset.id_player,e=this.data.playerData.paylerPath;wx.navigateTo({url:e+"&id_player="+t})}}})},25095:(a,t,e)=>{e.r(t)}},a=>{a(a.s=91796)}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/match/components/player-list/index.js");
 		__wxRoute = 'pages/match/components/player-popup/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/match/components/player-popup/index.js';	define("pages/match/components/player-popup/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[5363],{75905:(a,e,t)=>{t(34374);var i=getApp().globalData.icons;Component({properties:{playerData:{type:Object,value:!1,observer:function(a,e){}}},data:{icons:i,id_player:""},attached:function(){},methods:{onPlayerChange:function(a){var e=a.detail.radio;this.setData({id_player:e})},onConfirm:function(){var a=this.data,e=a.id_player,t=a.playerData;""==e&&(e=t.id_player),this.triggerEvent("confirm",{id_player:e,isShow:!1})},onCancel:function(){var a=this.data.id_player;this.triggerEvent("cancel",{id_player:a,isShow:!1})},oncloseDialog:function(){var a=this.data.id_player;this.triggerEvent("close",{id_player:a,isShow:!1})}}})},34374:(a,e,t)=>{t.r(e)}},a=>{a(a.s=75905)}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/match/components/player-popup/index.js");
 		__wxRoute = 'pages/match/detail/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/match/detail/index.js';	define("pages/match/detail/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[9778],{41841:(t,a,e)=>{var i=e(19193),n=i(e(98896)),s=i(e(70050)),r=i(e(40516));e(42128);var c,o,l,u,d=getApp(),h=d.globalData,p=h.icons,g=h.isiPhoneX,f=h.topH,v=h.ratio,m=h.winH,w=e(23939),b=w.checkAndToRegistered,D=w.setShareAppMessage,_=e(34282).post,x=e(9092).utmEvent,S="/gatepath/wechat.club.match.getMatchList",k="/gatepath/wechat.club.review.list";Page({data:{icons:p,isiPhoneX:g,topH:f,bottomH:g?68:"",tabMinHeight:Math.ceil(m-f-(g?150:130)*v+1),filterTop:45*v+f,tabActive:"intro",isFixed:!1,showPage:null,showRegister:!1,matchIntro:null,tabScrollTop:null,pickerData:{filter:[{id:"match_city",title:"比赛城市",alias:"比赛城市",name:"全部",defaultIndex:0,active:0,activeIndex:0},{id:"match_group",title:"赛事组别",alias:"赛事组别",name:"全部",defaultIndex:0,active:0,activeIndex:0},{id:"match_status",title:"赛事状态",alias:"赛事状态",name:"全部",defaultIndex:0,active:0,activeIndex:0}],data:[]},groupData:{loading:!1,more:null,limit:10,page:1,total:0,list:[]},reviews:{loading:!1,more:null,limit:10,page:1,total:0,list:[]},id_type:2,clubScrollTop:""},getMatchOverView:(u=(0,r.default)(n.default.mark((function t(){var a,e,i,s,r,c,o=this;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=this.data.options,t.next=3,_({url:"/gatepath/wechat.club.match.getMatchOverView",loading:!0,data:{id:a.id},success:function(){return o.setData({showPage:!0})},fail:function(){return o.setData({showPage:!1})}});case 3:e=t.sent,i=e.data,s=i.status,r=i.data,1===s&&(this.setData({matchIntro:r}),null!=a&&a.utm_source&&0==d.globalData.hasonShow&&(c={utm_source:null==a?void 0:a.utm_source,utm_source_name:(null==a?void 0:a.utm_source_name)||r.title},x(d,c)));case 8:case"end":return t.stop()}}),t,this)}))),function(){return u.apply(this,arguments)}),getMatchSelect:(l=(0,r.default)(n.default.mark((function t(){var a,e,i,s,r;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=this.data.options,t.next=3,_({url:"/gatepath/wechat.club.match.getMatchSelect",loading:!0,data:{id:a.id}});case 3:e=t.sent,i=e.data,s=i.status,r=i.data,1==s&&this.setData({"pickerData.data":r});case 8:case"end":return t.stop()}}),t,this)}))),function(){return l.apply(this,arguments)}),getMatchList:(o=(0,r.default)(n.default.mark((function t(){var a,e,i,r,c,o,l,u,d,h,p,g,f,v,m,w,b,D,x,k,M=arguments;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a=M.length>0&&void 0!==M[0]?M[0]:1,i=(e=this).data,r=i.options,c=i.pickerData,o=i.groupData,l=e.data.clubScrollTop,u=o.limit,d=o.loading,h=o.more,p=c.filter,g=p[0].active,f=p[1].active,v=p[2].active,!(d||1!==a&&!1===h)){t.next=11;break}return t.abrupt("return");case 11:return this.setData({"groupData.loading":!0}),t.next=14,_({url:S,loading:1===a,data:{limit:u,page:a,id_match:r.id,id_match_city:g,id_match_group:f,id_match_status:v}});case 14:m=t.sent,w=m.data,b=w.data,D=w.status,this.setData({"groupData.loading":!1}),1===D&&(x=a<b.total,k=1==a?b.list:[].concat((0,s.default)(this.data.groupData.list),(0,s.default)(b.list)),""==l&&wx.createSelectorQuery().select("#at-filter").boundingClientRect((function(t){l=t.top,e.setData({clubScrollTop:l})})).exec(),this.setData({"groupData.list":k,"groupData.page":a,"groupData.more":x}));case 20:case"end":return t.stop()}}),t,this)}))),function(){return o.apply(this,arguments)}),onImageDone:function(){var t=this,a=t.data.tabScrollTop;wx.createSelectorQuery().select("#match").boundingClientRect((function(e){a=Math.ceil(e.top-f),t.setData({tabScrollTop:a})})).exec()},onPageScroll:function(t){var a=this.data,e=a.tabScrollTop,i=a.clubScrollTop;""!=i&&this.setData({clubFixed:t.scrollTop>=i}),this.setData({isFixed:t.scrollTop>=e})},onTabChange:function(t){var a=t.detail.name,e=this.data.tabScrollTop;this.setData({tabActive:a}),this.data.isFixed&&wx.pageScrollTo({scrollTop:e,duration:0}),"group"==a?this.getMatchList():"review"==a&&this.getreviewList()},pickerConfirm:function(t){this.setData({pickerData:t.detail}),this.getMatchList()},toReviewDetail:function(t){var a=this;return(0,r.default)(n.default.mark((function e(){var i,s,r,c,o,l;return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,b();case 2:if(i=e.sent,s=a.data.options,i){e.next=6;break}return e.abrupt("return");case 6:r=t.detail,c=r.id,o=r.url,l=o?"/pages/webview/index?to=".concat(encodeURIComponent(o)):"/pages/activity/review-detail/index?id=".concat(c,"&type=").concat(s.clubActive),wx.navigateTo({url:l});case 9:case"end":return e.stop()}}),e)})))()},toMatchDetail:function(t){return(0,r.default)(n.default.mark((function a(){var e,i;return n.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.next=2,b();case 2:if(a.sent){a.next=5;break}return a.abrupt("return");case 5:e=t.detail.id_match,d.globalData.hasonShow=!1,i="/pages/match/match-detail/index?id_match=".concat(e),wx.navigateTo({url:i});case 9:case"end":return a.stop()}}),a)})))()},getreviewList:(c=(0,r.default)(n.default.mark((function t(){var a,e,i,r,c,o,l,u,d,h,p,g,f,v,m=arguments;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a=m.length>0&&void 0!==m[0]?m[0]:1,e=this.data,i=e.options,r=e.reviews,c=e.id_type,o=r.limit,l=r.loading,u=r.more,!(l||1!==a&&!1===u)){t.next=5;break}return t.abrupt("return");case 5:return this.setData({"reviews.loading":!0}),t.next=8,_({url:k,loading:1===a,data:{limit:o,page:a,id_type:c,id_object:i.id}});case 8:d=t.sent,h=d.data,p=h.data,g=h.status,this.setData({"reviews.loading":!1}),1===g&&(f=a<p.total,p.list.map((function(t){return t.timeText=t.activity_time.split("-")[0]+"-"+t.activity_time.split("-")[1]+"-"+t.activity_time.split("-")[2],t})),v=1==a?p.list:[].concat((0,s.default)(this.data.reviews.list),(0,s.default)(p.list)),this.setData({"reviews.list":v,"reviews.page":a,"reviews.more":f}));case 14:case"end":return t.stop()}}),t,this)}))),function(){return c.apply(this,arguments)}),onLoad:function(t){this.setData({options:t}),null!=t&&t.tabActive&&this.setData({tabActive:t.tabActive}),"group"==(null==t?void 0:t.tabActive)?this.getMatchList():"review"==(null==t?void 0:t.tabActive)&&this.getreviewList()},onReady:function(){},onShow:function(){var t=this.data.groupData.list;this.getMatchOverView(),this.getMatchSelect(),""!=t&&this.getMatchList()},onHide:function(){d.globalData.hasonShow=!1},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){var t=this.data,a=t.tabActive,e=t.groupData,i=t.reviews;"group"==a?this.getMatchList(e.page+1):"review"==a&&this.getreviewList(i.page+1)},setSharepMessage:function(t){var a=this.data.matchIntro,e=a.id,i=a.title,n=a.cover_img,s=this.data,r=s.options,c=s.tabActive,o=s.matchIntro,l="/pages/match/detail/index?id=".concat(e,"&tabActive=").concat(c);null!=r&&r.utm_source&&(l="".concat(l,"&utm_source=skiing_cup_share")),null!=r&&r.utm_source_name&&(l="".concat(l,"&utm_source_name=").concat(r.utm_source_name||o.title));var u={title:i,imageUrl:n,path:l,alias:"page_skiing_cup_".concat(e)};return D(u,d,t)},onShareAppMessage:function(){return this.setSharepMessage()},onShareTimeline:function(){return this.setSharepMessage(!0)}})},42128:(t,a,e)=>{e.r(a)}},t=>{t.O(0,[1216,9351],(()=>(41841,t(t.s=41841)))),t.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/match/detail/index.js");
 		__wxRoute = 'pages/match/match-detail/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/match/match-detail/index.js';	define("pages/match/match-detail/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[9344],{23801:(t,e,a)=>{var n=a(19193),o=n(a(98896)),s=n(a(40516));a(18179);var r,i,l,u,c,d=getApp(),h=d.globalData,p=h.icons,f=h.isiPhoneX,m=h.topH,_=h.GET_USERINFO_URL,b=a(41038),w=a(23939),g=w.checkBindPhone,D=(w.setRichImgClass,w.setShareAppMessage),x=a(54577).savePoster,y=a(34282).post,v=a(9092).utmEvent;Page({data:{icons:p,isiPhoneX:f,topH:m,bottomH:f?330:260,showPage:null,showRegister:!1,showShare:!1,detail:null,paylerPath:"/pages/my/player/detail/index?id_module=2",notificationData:{readed:5},useInfo:{showUsePoint:!1,use_point:"",usable_point:""},showPoster:!1,playerData:{isShow:!1,id_player:""},posterPath:"",mobilephone:""},getEnrollMatchDetail:(c=(0,s.default)(o.default.mark((function t(){var e,a,n,s,r,i,l,u,c,h,p,f,m,_,w,g,D,x,P,T,k,S=this;return o.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e=this.data,a=e.options,n=e.paylerPath,s=e.mobilephone,r={},t.next=4,y({url:"/gatepath/wechat.club.match.getEnrollMatchDetail",loading:!0,data:{id_match:a.id_match},success:function(){return S.setData({showPage:!0})},fail:function(){return S.setData({showPage:!1})}});case 4:if(i=t.sent,l=i.data,u=l.status,c=l.data,h=l.msg,1!=u){t.next=63;break}if(!c.page_refresh){t.next=13;break}return this.setData({showPage:!1}),t.abrupt("return");case 13:c.enroll_start_time=b(c.enroll_start_time).format("YYYY/MM/DD HH:mm:ss"),c.enroll_end_time=b(c.enroll_end_time).format("YYYY/MM/DD HH:mm:ss"),c.start_time=b(c.start_time).format("YYYY/MM/DD HH:mm:ss"),c.end_time=b(c.end_time).format("YYYY/MM/DD HH:mm:ss"),0!=c.draw_start_time&&(c.draw_start_time=b(c.draw_start_time).format("YYYY/MM/DD HH:mm:ss")),t.t0=c.match_status,t.next=2===t.t0?21:3===t.t0?24:4===t.t0?26:5===t.t0?33:6===t.t0?38:7===t.t0?43:48;break;case 21:return c.down_second=1e3*c.down_second,3==c.enroll_status?(c.statusText="已报名",r.buttonText="查看报名详情",c.buttonAction="toEnrollDetail",c.countdownLabel="距报名结束"):4==c.enroll_status?(c.statusText="待审核",r.buttonText="待审核",r.butColor="#8B8B8B",r.disabled=!0,c.countdownLabel="距报名结束"):c.enroll_count==c.enroll_limits?(c.statusText="报名人数已满",r.buttonText="停止报名",r.butColor="#8B8B8B",r.disabled=!0):(m={},0==c.custom_gender_switch?(_=c.enroll_count!=c.enroll_limits,g=!0):(_=c.enroll_man_limits!=c.enroll_man_count,w=c.enroll_women_count!=c.enroll_women_limits,1==(null===(x=c.default_player)||void 0===x?void 0:x.sex)?(g=!0,D=!1):(g=!1,D=!0)),P=c.has_enough_point&&c.has_user_rank&&_&&c.has_age_limits&&g,T=c.has_enough_point&&c.has_user_rank&&w&&c.has_age_limits&&D,c.statusText="报名中",0==c.custom_gender_switch?r.buttonText=P?"我要报名":"不符合报名条件":(r.buttonText=P?"男子组":"不符合报名条件",m.buttonText=T?"女子组":"不符合报名条件"),null!==(f=c.default_player)&&void 0!==f&&f.id_player||(m.buttonText=r.buttonText="请先绑定选手"),r.disabled=!P,m.disabled=!T,c.buttonAction="beforeEnroll",c.countdownLabel="距报名结束",c.buttonWomen=m),t.abrupt("break",55);case 24:return 3==c.enroll_status?(c.statusText="已报名",r.buttonText="查看报名详情",c.buttonAction="toEnrollDetail"):4==c.enroll_status?(c.statusText="待审核",r.buttonText="待审核",r.disabled=!0):(c.statusText="报名已结束",r.buttonText="等待开赛",r.butColor="#8B8B8B",r.disabled=!0),t.abrupt("break",55);case 26:return c.statusText="比赛中",r.buttonText="比赛中",c.down_second=1e3*c.down_second,c.countdownLabel="距比赛结束",r.butColor="#8B8B8B",r.disabled=!0,t.abrupt("break",55);case 33:return c.statusText="比赛已结束",r.buttonText="已完赛",r.butColor="#8B8B8B",r.disabled=!0,t.abrupt("break",55);case 38:return c.statusText="比赛已暂停",r.buttonText="已暂停",r.butColor="#8B8B8B",r.disabled=!0,t.abrupt("break",55);case 43:return c.statusText=" 比赛已取消",r.buttonText="已取消",r.butColor="#8B8B8B",r.disabled=!0,t.abrupt("break",55);case 48:return c.down_second=1e3*c.down_second,c.statusText="未开始",c.countdownLabel="距报名开始",r.buttonText="未开始",r.butColor="#8B8B8B",r.disabled=!0,t.abrupt("break",55);case 55:c.button=r,c.paylerPath=n,c.mobilephone=s,k={utm_source:c.id,utm_source_name:" ".concat(c.title),page_path:"/pages/match/match-detail/index?id_match=".concat(c.id)},0==d.globalData.hasonShow&&v(d,k),this.setData({detail:c,"useInfo.use_point":null==c?void 0:c.use_point,"useInfo.usable_point":null==c?void 0:c.usable_point,"playerData.id_player":(null===(p=c.default_player)||void 0===p?void 0:p.id_player)||"",posterPath:c.poster_src,"notificationData.agreementContent":c.agreement_content,utm_params:k}),t.next=64;break;case 63:wx.showToast({title:h,icon:"none",duration:2e3});case 64:case"end":return t.stop()}}),t,this)}))),function(){return c.apply(this,arguments)}),beforeEnroll:function(t){var e=this,a=t.currentTarget.dataset.sex,n=this.data.notificationData.agree;this.setData({sex:a}),g(d,this,(function(){d.globalData.bindPhone?e.data.detail.agreement_content?n?e.data.detail.use_point>0?e.setData({"useInfo.showUsePoint":!0}):e.toEncroll(a):e.onAgreeShow():e.toEncroll(a):e.setData({showRegister:!0})}),1)},toEncroll:(u=(0,s.default)(o.default.mark((function t(e){var a,n,s,r,i,l,u,c,d,h;return o.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=this.data,n=a.options,s=a.playerData,r=a.detail,i=n.id_match,void 0===e&&(e=0),t.next=5,y({url:"/gatepath/wechat.club.match.enrollMatch",loading:!0,data:{id_match:n.id_match,id_player:s.id_player,sex:e}});case 5:l=t.sent,u=l.data,c=u.status,u.data,d=u.msg,1==c?("",h=1==r.need_examine?"您的报名信息已提交":"恭喜您，已报名成功",wx.showModal({content:h,showCancel:!1,confirmColor:"#002965 ",success:function(t){t.confirm&&wx.redirectTo({url:"/pages/match/result/index?success=1&id_match="+i})}})):wx.showToast({title:d,icon:"none",duration:2e3});case 11:case"end":return t.stop()}}),t,this)}))),function(t){return u.apply(this,arguments)}),getcheckBindPhon:(l=(0,s.default)(o.default.mark((function t(){var e,a,n,s,r,i,l;return o.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,y({url:_,data:{}});case 2:e=t.sent,a=e.data,n=a.status,s=a.data,1===n&&(i=null===(r=s.user_info)||void 0===r?void 0:r.mobilephone,l=null==s?void 0:s.bind,this.setData({mobilephone:i,bind:l}),this.getEnrollMatchDetail());case 7:case"end":return t.stop()}}),t,this)}))),function(){return l.apply(this,arguments)}),onCountdown:function(t){var e=t.detail,a=(e.days?e.days+"天":"")+(e.days||e.hours?e.hours+"时":"")+(e.days||e.hours||e.minutes?e.minutes+"分":"")+e.seconds+"秒";this.setData({countdownText:a})},onAgreeShow:function(){var t=this;return(0,s.default)(o.default.mark((function e(){var a,n;return o.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:a=t.data.notificationData.agreementContent,n=t.selectComponent("#notification"),a&&(t.setData({"notificationData.showAgree":!0}),n.startReadTimer()),t.setData({"notificationData.showAgree":!0}),n.startReadTimer();case 5:case"end":return e.stop()}}),e)})))()},onAgreeChange:function(t){this.setData({"notificationData.agree":t.detail})},agreeCancel:function(t){var e=t.detail;this.setData({notificationData:e})},agreeConfirm:function(t){var e=t.detail;this.setData({notificationData:e})},usePointConfirm:function(t){var e=this.data.sex,a=t.detail;this.setData({useInfo:a}),this.toEncroll(e)},usePointCancel:function(t){var e=t.detail;this.setData({useInfo:e})},getReplacePlayerList:(i=(0,s.default)(o.default.mark((function t(){var e,a,n,s,r,i,l;return o.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e=this.data,a=e.options,n=e.paylerPath,t.next=3,y({url:"/gatepath/wechat.club.player.getReplacePlayerList",data:{id_match:a.id_match}});case 3:s=t.sent,r=s.data,i=r.status,l=r.data,1===i&&this.setData({"playerData.list":l,"playerData.paylerPath":n});case 8:case"end":return t.stop()}}),t,this)}))),function(){return i.apply(this,arguments)}),playerClick:function(t){var e=t.detail.id_player;this.setData({"playerData.id_player":e,"playerData.isShow":!0})},getPlayerConmfirm:(r=(0,s.default)(o.default.mark((function t(e){var a,n,s,r,i,l,u;return o.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.detail,n=a.id_player,s=a.isShow,r=this.data.options,t.next=4,y({url:"/gatepath/wechat.club.player.submitMatchPlayer",data:{id_match:r.id_match,id_player:n}});case 4:i=t.sent,l=i.data,u=l.status,l.data,1==u&&(this.getEnrollMatchDetail(),this.setData({"playerData.isShow":s}));case 9:case"end":return t.stop()}}),t,this)}))),function(t){return r.apply(this,arguments)}),getPlayerCancel:function(t){var e=this.data,a=e.paylerPath,n=e.isShow;this.setData({"playerData.isShow":n}),wx.navigateTo({url:a})},getPlayerClose:function(t){var e=t.detail.isShow;this.setData({"playerData.isShow":e})},onPosterCreate:function(){var t=this;return(0,s.default)(o.default.mark((function e(){return o.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:t.setData({showShare:!1}),t.setData({showPoster:!0});case 2:case"end":return e.stop()}}),e)})))()},toRegister:function(){var t=this.data.utm_params;d.globalData.query=t,d.globalData.hasonShow=!1,wx.navigateTo({url:"/pages/my/register/index"})},toEnrollDetail:function(){var t=this.data.detail.id;wx.redirectTo({url:"/pages/match/result/index?id_match=".concat(t)})},onPosterSave:function(){var t=this;return(0,s.default)(o.default.mark((function e(){return o.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,x(t.data.posterPath);case 2:t.setData({showPoster:!1});case 3:case"end":return e.stop()}}),e)})))()},onPosterShow:function(){this.setData({showPoster:!0})},onPosterClose:function(){this.setData({showPoster:!1})},onShareShow:function(){this.setData({showShare:!0})},onShareHide:function(){this.setData({showShare:!1})},onLoad:function(t){this.setData({options:t})},onReady:function(){},onShow:function(){this.getcheckBindPhon(),this.getReplacePlayerList()},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},setSharepMessage:function(t){var e=this.data.detail,a=e.id,n=e.title,o=e.cover_img,s=this.data.utm_params;d.globalData.hasonShow=!1;var r="/pages/match/match-detail/index?id_match=".concat(a);return null!=s&&s.utm_source&&(r="".concat(r,"&utm_source=skiing_match_share")),null!=s&&s.utm_source_name&&(r="".concat(r,"&utm_source_name=").concat(s.utm_source_name)),D({title:n,imageUrl:o,path:r},d,t)},onShareAppMessage:function(){return this.setSharepMessage()},onShareTimeline:function(){return this.setSharepMessage(!0)}})},18179:(t,e,a)=>{a.r(e)}},t=>{t.O(0,[1216,9351],(()=>(23801,t(t.s=23801)))),t.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/match/match-detail/index.js");
 		__wxRoute = 'pages/match/result/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/match/result/index.js';	define("pages/match/result/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[1680],{67183:(t,e,a)=>{var n=a(19193),o=n(a(98896)),i=n(a(80843)),r=n(a(40516));function c(t,e){var a=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);e&&(n=n.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),a.push.apply(a,n)}return a}function s(t){for(var e=1;e<arguments.length;e++){var a=null!=arguments[e]?arguments[e]:{};e%2?c(Object(a),!0).forEach((function(e){(0,i.default)(t,e,a[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(a)):c(Object(a)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(a,e))}))}return t}a(10461);var u=getApp(),l=u.globalData,p=l.icons,f=l.isiPhoneX,d=a(34282).post,h=a(41038),g=a(40814),_=a(82006).getSubscribeMessages,m=a(23939).checkRegistered,w=a(54577).createQRCode,b=a(12328);Page({data:{icons:p,isiPhoneX:f,bottomH:f?176:136,showPage:null,actions:[],detail:null,multiple:2},getDetail:function(){var t=this;return(0,r.default)(o.default.mark((function e(){var a,n,i,r,c,s,u,l,p,f;return o.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=t.data.options.id_match,e.next=3,d({url:"/gatepath/wechat.club.match.enrollMatchResult",loading:!0,data:{id_match:a},success:function(){return t.setData({showPage:!0})},fail:function(){return t.setData({showPage:!1})}});case 3:if(n=e.sent,i=n.data,r=i.status,c=i.data,1!==r){e.next=20;break}for(l in c.start_time=h(c.start_time).format("YYYY/MM/DD"),c.end_time=h(c.end_time).format("YYYY/MM/DD"),null!=c&&c.match_detail.result_page_content&&b.wxParse("matchContent","html",c.match_detail.result_page_content,t,0),s=[],u=null==c?void 0:c.coupon_info.data)(p=g.formCoupon(u[l])).is_receive_all=p.match_receive_status,s.push(p);if(f={list:s,type:0,is_receive_all:c.coupon_info.is_receive_all},!c.write_off_code){e.next=19;break}return e.next=18,w({text:c.write_off_code,width:360,height:360,color:"#000000"});case 18:c.write_off_code_image=e.sent;case 19:t.setData({detail:c,coupon_info:f});case 20:case"end":return e.stop()}}),e)})))()},toFila:function(t){return(0,r.default)(o.default.mark((function e(){var a,n,i;return o.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,m();case 2:if(!e.sent){e.next=5;break}a=t.dataset,n=a.appId,i=a.appPath,wx.navigateToMiniProgram({appId:n,path:i,envVersion:"trial"});case 5:case"end":return e.stop()}}),e)})))()},getEquipment:function(){getApp().globalData.alias="skiing",wx.switchTab({url:"/pages/equipment/index"})},onLoad:function(t){this.setData({options:t}),this.getDetail()},onReady:function(){},onShow:function(){},getcollect:function(){this.getCoupon()},getCoupon:function(){var t=this;return(0,r.default)(o.default.mark((function e(){var a,n,i,r,c,l,p,f,h,g,m,w,b,v,x,y,O;return o.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:for(w in n=(a=t).data,i=n.options,r=n.coupon_info,c=s({},u.globalData),l=c.template_id,p=l.couponExpireNotify,f=l.couponSendOkNotify,h={},g=i.id_match,h.id_match=h.asso_id=g,h.template_id=[],h.template_id.push(f),h.url="/gatepath/wechat.club.match.createSubscribeMessageRecord",h.type=108,h.expireNotifyUrl="/gatepath/wilsonwechat.wyouth.coupon.createCouponExpireSubscribe",m=0,r.list)1==r.list[w].is_expire_notify&&(m+=1);return h.expire_notify=m,m>0&&h.template_id.push(p),e.next=18,d({url:"/gatepath/wechat.club.match.receiveCoupon",data:{id_match:g},encryption:!0});case 18:b=e.sent,v=b.data,x=v.status,y=v.data,O=v.msg,1===x&&y?(_(a,h),a.getDetail()):wx.showToast({title:O||"网络忙，请重试",icon:"none",duration:2e3});case 24:case"end":return e.stop()}}),e)})))()},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){var t=this.data.detail,e=t.id_match;return{title:t.title,imageUrl:t.cover,path:"/pages/match/detail/index?id_match=".concat(e)}}})},10461:(t,e,a)=>{a.r(e)}},t=>{t.O(0,[1216,9351],(()=>(67183,t(t.s=67183)))),t.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/match/result/index.js");
 	