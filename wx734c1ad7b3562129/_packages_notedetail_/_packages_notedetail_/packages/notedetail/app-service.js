/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx28=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx28:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx28 || [];
function gz$gwx28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_1)return __WXML_GLOBAL__.ops_cached.$gwx28_1
__WXML_GLOBAL__.ops_cached.$gwx28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'imgList']],[[2,'>'],[[6],[[7],[3,'imgList']],[3,'length']],[1,0]]])
Z([a,[3,'decision-img-wrapper '],[[2,'?:'],[[7],[3,'isSPU']],[1,'spu-img-wrapper'],[1,'']]])
Z([[2,'>'],[[6],[[7],[3,'imgList']],[3,'length']],[1,9]])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'imgList']])
Z(z[3])
Z([[2,'<'],[[7],[3,'index']],[1,9]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'detail']],[3,'feedVideoList']],[[6],[[6],[[7],[3,'detail']],[3,'feedVideoList']],[3,'length']]],[[2,'=='],[[7],[3,'index']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx28_1);return __WXML_GLOBAL__.ops_cached.$gwx28_1
}
function gz$gwx28_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_2)return __WXML_GLOBAL__.ops_cached.$gwx28_2
__WXML_GLOBAL__.ops_cached.$gwx28_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'feed-user-wrapper'])
Z([[7],[3,'isShowFollowBtn']])
Z([[2,'&&'],[[7],[3,'detail']],[[6],[[7],[3,'detail']],[3,'feedUser']]])
Z([3,'author-wrapper'])
Z([3,'author-info-wrapper'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'detail']],[[6],[[7],[3,'detail']],[3,'feedUser']]],[[6],[[6],[[7],[3,'detail']],[3,'feedUser']],[3,'livingUrl']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'detail']],[[6],[[7],[3,'detail']],[3,'feedUser']]],[[2,'!'],[[6],[[6],[[7],[3,'detail']],[3,'feedUser']],[3,'livingUrl']]]])
Z([3,'onTapUser'])
Z([3,'user-pic'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'detail']],[[6],[[7],[3,'detail']],[3,'feedUser']]],[[6],[[6],[[7],[3,'detail']],[3,'feedUser']],[3,'userId']]])
Z([[2,'&&'],[[6],[[7],[3,'detail']],[3,'feedUser']],[[6],[[6],[[7],[3,'detail']],[3,'feedUser']],[3,'vipImg']]])
Z([3,'author-info'])
Z(z[7])
Z([3,'first-line'])
Z(z[9])
Z([[6],[[6],[[7],[3,'detail']],[3,'feedUser']],[3,'nickName']])
Z([[6],[[6],[[7],[3,'detail']],[3,'feedUser']],[3,'levelImg']])
Z([3,'second-line'])
Z([3,'left'])
Z([[2,'&&'],[[6],[[7],[3,'detail']],[3,'feedUser']],[[6],[[6],[[7],[3,'detail']],[3,'feedUser']],[3,'authorDesc']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'detail']],[[6],[[7],[3,'detail']],[3,'feedUser']]],[[6],[[6],[[7],[3,'detail']],[3,'feedUser']],[3,'publishTag']]],[[7],[3,'isShowPublishTag']]])
Z([[6],[[6],[[7],[3,'detail']],[3,'feedUser']],[3,'userDesc']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isMajor']],[[2,'=='],[[7],[3,'bizType']],[1,110]]],[[7],[3,'isShowDeleteBtn']]])
})(__WXML_GLOBAL__.ops_cached.$gwx28_2);return __WXML_GLOBAL__.ops_cached.$gwx28_2
}
function gz$gwx28_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_3)return __WXML_GLOBAL__.ops_cached.$gwx28_3
__WXML_GLOBAL__.ops_cached.$gwx28_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'>='],[[6],[[7],[3,'detail']],[3,'accurateStar']],[1,0]],[[2,'&&'],[[6],[[7],[3,'detail']],[3,'feedScoreList']],[[2,'!=='],[[6],[[6],[[7],[3,'detail']],[3,'feedScoreList']],[3,'length']],[1,0]]]])
Z([a,[3,'general-evaluation '],[[2,'?:'],[[2,'=='],[[7],[3,'renderMode']],[1,1]],[1,'general-evaluation-scene'],[1,'']]])
Z([[2,'>='],[[6],[[7],[3,'detail']],[3,'accurateStar']],[1,0]])
Z([a,[3,'decision-author-star-wrap '],[[2,'?:'],[[7],[3,'isSPU']],[1,'spu-author-star'],[1,'']]])
Z([3,'feed-star'])
Z([3,'30'])
Z([[6],[[7],[3,'detail']],[3,'accurateStar']])
Z([[6],[[7],[3,'detail']],[3,'avgPrice']])
Z([[2,'&&'],[[6],[[7],[3,'detail']],[3,'feedScoreList']],[[2,'!=='],[[6],[[6],[[7],[3,'detail']],[3,'feedScoreList']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[6],[[7],[3,'detail']],[3,'honour']],[[2,'==='],[[7],[3,'renderMode']],[1,1]]])
})(__WXML_GLOBAL__.ops_cached.$gwx28_3);return __WXML_GLOBAL__.ops_cached.$gwx28_3
}
function gz$gwx28_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_4)return __WXML_GLOBAL__.ops_cached.$gwx28_4
__WXML_GLOBAL__.ops_cached.$gwx28_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'live-poi-list-wrapper'])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'relevantItemCard']],[3,'itemList']])
Z(z[1])
Z([[2,'&&'],[[6],[[7],[3,'relevantItemCard']],[3,'itemList']],[[2,'>'],[[6],[[6],[[7],[3,'relevantItemCard']],[3,'itemList']],[3,'length']],[1,0]]])
Z([[2,'<'],[[7],[3,'index']],[1,3]])
Z([3,'showToast'])
Z([[7],[3,'item']])
Z([[2,'&&'],[[6],[[7],[3,'relevantItemCard']],[3,'itemList']],[[2,'>'],[[6],[[6],[[7],[3,'relevantItemCard']],[3,'itemList']],[3,'length']],[1,3]]])
})(__WXML_GLOBAL__.ops_cached.$gwx28_4);return __WXML_GLOBAL__.ops_cached.$gwx28_4
}
function gz$gwx28_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_5)return __WXML_GLOBAL__.ops_cached.$gwx28_5
__WXML_GLOBAL__.ops_cached.$gwx28_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'label'])
Z([[6],[[7],[3,'livePoi']],[3,'labelList']])
Z(z[0])
Z([[7],[3,'label']])
})(__WXML_GLOBAL__.ops_cached.$gwx28_5);return __WXML_GLOBAL__.ops_cached.$gwx28_5
}
function gz$gwx28_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_6)return __WXML_GLOBAL__.ops_cached.$gwx28_6
__WXML_GLOBAL__.ops_cached.$gwx28_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'live-status-card-background'])
Z([[2,'||'],[[2,'==='],[[6],[[6],[[6],[[7],[3,'detail']],[3,'feedPromotion']],[3,'button']],[3,'type']],[1,2]],[[2,'==='],[[6],[[6],[[6],[[7],[3,'detail']],[3,'feedPromotion']],[3,'button']],[3,'type']],[1,3]]])
Z([3,'showToast'])
Z([3,'live-status-card-checkLive'])
Z([[2,'!=='],[[6],[[6],[[6],[[7],[3,'detail']],[3,'feedPromotion']],[3,'button']],[3,'type']],[1,4]])
Z([[2,'||'],[[2,'==='],[[6],[[6],[[6],[[7],[3,'detail']],[3,'feedPromotion']],[3,'button']],[3,'type']],[1,1]],[[2,'==='],[[6],[[6],[[6],[[7],[3,'detail']],[3,'feedPromotion']],[3,'button']],[3,'type']],[1,4]]])
Z(z[2])
Z([3,'live-status-card-enterLive'])
Z(z[4])
Z([[2,'==='],[[6],[[6],[[6],[[7],[3,'detail']],[3,'feedPromotion']],[3,'button']],[3,'type']],[1,5]])
Z([[2,'==='],[[6],[[6],[[6],[[7],[3,'detail']],[3,'feedPromotion']],[3,'button']],[3,'type']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx28_6);return __WXML_GLOBAL__.ops_cached.$gwx28_6
}
function gz$gwx28_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_7)return __WXML_GLOBAL__.ops_cached.$gwx28_7
__WXML_GLOBAL__.ops_cached.$gwx28_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'live-status-suspend-wrapper live-status-suspend-background'])
Z([[2,'||'],[[2,'==='],[[6],[[6],[[6],[[7],[3,'detail']],[3,'feedPromotion']],[3,'button']],[3,'type']],[1,2]],[[2,'==='],[[6],[[6],[[6],[[7],[3,'detail']],[3,'feedPromotion']],[3,'button']],[3,'type']],[1,3]]])
Z([[2,'||'],[[2,'==='],[[6],[[6],[[6],[[7],[3,'detail']],[3,'feedPromotion']],[3,'button']],[3,'type']],[1,1]],[[2,'==='],[[6],[[6],[[6],[[7],[3,'detail']],[3,'feedPromotion']],[3,'button']],[3,'type']],[1,4]]])
Z([3,'showToast'])
Z([3,'live-status-suspend-enterLive'])
Z([[2,'!=='],[[6],[[6],[[6],[[7],[3,'detail']],[3,'feedPromotion']],[3,'button']],[3,'type']],[1,4]])
Z([[2,'==='],[[6],[[6],[[6],[[7],[3,'detail']],[3,'feedPromotion']],[3,'button']],[3,'type']],[1,5]])
Z([[2,'==='],[[6],[[6],[[6],[[7],[3,'detail']],[3,'feedPromotion']],[3,'button']],[3,'type']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx28_7);return __WXML_GLOBAL__.ops_cached.$gwx28_7
}
function gz$gwx28_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_8)return __WXML_GLOBAL__.ops_cached.$gwx28_8
__WXML_GLOBAL__.ops_cached.$gwx28_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'poi-content-wrapper'])
Z([[2,'!'],[[7],[3,'renderMode']]])
Z([[7],[3,'detail']])
Z([[7],[3,'isSPU']])
Z([[7],[3,'renderMode']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'detail']],[3,'contentTopicList']],[[6],[[6],[[7],[3,'detail']],[3,'contentTopicList']],[3,'length']]],[[7],[3,'isSPU']]])
Z([[6],[[6],[[7],[3,'detail']],[3,'feedRelevantList']],[3,'length']])
Z([a,[3,'poi-card-wrapper '],[[2,'?:'],[[7],[3,'isSPU']],[1,'spu-poi-card'],[1,'']]])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'poiList']])
Z(z[8])
Z([3,'launchAppSuccOrCloseCard'])
Z([3,'launchAppError'])
Z([3,'launchAppTap'])
Z([3,'onTapContent'])
Z([3,'ontapCurrentBar'])
Z(z[15])
Z([[2,'&&'],[[6],[[6],[[7],[3,'item']],[3,'content']],[3,'jumpUrl']],[[7],[3,'canLaunchApp']]])
Z([[6],[[7],[3,'item']],[3,'className']])
Z([[6],[[7],[3,'item']],[3,'content']])
Z([[7],[3,'index']])
Z(z[20])
Z([[7],[3,'popType']])
Z([[6],[[6],[[7],[3,'item']],[3,'content']],[3,'viewType']])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'currentPrice']],[[6],[[7],[3,'item']],[3,'originalPrice']]])
Z([3,'detail-other'])
Z([3,'detail-node'])
Z([[6],[[7],[3,'item']],[3,'currentPrice']])
Z([[6],[[7],[3,'item']],[3,'originalPrice']])
Z([[6],[[7],[3,'item']],[3,'labelList']])
Z([3,'detail-label'])
Z(z[27])
Z(z[30])
Z(z[8])
Z([[7],[3,'item']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'showMore']]],[[2,'>'],[[6],[[6],[[7],[3,'detail']],[3,'feedRelevantList']],[3,'length']],[1,2]]])
Z([[2,'&&'],[[7],[3,'showMore']],[[2,'>'],[[6],[[6],[[7],[3,'detail']],[3,'feedRelevantList']],[3,'length']],[1,2]]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'detail']],[3,'contentTopicList']],[[6],[[6],[[7],[3,'detail']],[3,'contentTopicList']],[3,'length']]],[[2,'!'],[[7],[3,'isSPU']]]])
Z([[6],[[7],[3,'detail']],[3,'viewCountStr']])
})(__WXML_GLOBAL__.ops_cached.$gwx28_8);return __WXML_GLOBAL__.ops_cached.$gwx28_8
}
function gz$gwx28_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_9)return __WXML_GLOBAL__.ops_cached.$gwx28_9
__WXML_GLOBAL__.ops_cached.$gwx28_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[6],[[7],[3,'detail']],[3,'recommendItemList']],[[2,'>'],[[6],[[6],[[7],[3,'detail']],[3,'recommendItemList']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[2,'||'],[[2,'!'],[[6],[[7],[3,'detail']],[3,'recommendItemList']]],[[2,'==='],[[6],[[6],[[7],[3,'detail']],[3,'recommendItemList']],[3,'length']],[1,0]]],[[6],[[7],[3,'detail']],[3,'recommendText']]])
})(__WXML_GLOBAL__.ops_cached.$gwx28_9);return __WXML_GLOBAL__.ops_cached.$gwx28_9
}
function gz$gwx28_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_10)return __WXML_GLOBAL__.ops_cached.$gwx28_10
__WXML_GLOBAL__.ops_cached.$gwx28_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'swiperImgList']],[[2,'>'],[[6],[[7],[3,'swiperImgList']],[3,'length']],[1,0]]])
Z([3,'listenSwiper'])
Z([3,'header-wrapper'])
Z([a,[3,'height:'],[[7],[3,'swiperHeight']],[3,'rpx']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'swiperImgList']])
Z([[7],[3,'index']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'detail']],[3,'feedVideoList']],[[2,'!=='],[[6],[[6],[[7],[3,'detail']],[3,'feedVideoList']],[3,'length']],[1,0]]],[[2,'==='],[[7],[3,'index']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx28_10);return __WXML_GLOBAL__.ops_cached.$gwx28_10
}
function gz$gwx28_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_11)return __WXML_GLOBAL__.ops_cached.$gwx28_11
__WXML_GLOBAL__.ops_cached.$gwx28_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'needClose']])
})(__WXML_GLOBAL__.ops_cached.$gwx28_11);return __WXML_GLOBAL__.ops_cached.$gwx28_11
}
function gz$gwx28_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_12)return __WXML_GLOBAL__.ops_cached.$gwx28_12
__WXML_GLOBAL__.ops_cached.$gwx28_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[7],[3,'type']],[1,'search']])
Z([3,'onMiniTap'])
Z([3,'jgw'])
Z([[7],[3,'smallImgUrl']])
Z([[2,'=='],[[7],[3,'type']],[1,'side']])
Z(z[1])
Z([3,'wrapper'])
Z([[7],[3,'smallImgStyle']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'showBig']]],[[7],[3,'smallImgUrl']]])
Z([[2,'=='],[[7],[3,'type']],[1,'detail-share']])
Z(z[1])
Z([3,'detail-img'])
Z(z[3])
Z([[7],[3,'imgText']])
Z([[2,'=='],[[7],[3,'type']],[1,'shop-bar']])
Z(z[1])
Z([a,[3,'\x27shop-bar\x27 '],[[2,'?:'],[[7],[3,'isIpx']],[1,'ipx-bottom'],[1,'']]])
Z([a,[3,'bottom:'],[[2,'&&'],[[6],[[7],[3,'popData']],[3,'barData']],[[6],[[6],[[7],[3,'popData']],[3,'barData']],[3,'bottom']]]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'popData']],[3,'barData']],[[6],[[6],[[7],[3,'popData']],[3,'barData']],[3,'tips']]],[[6],[[6],[[6],[[7],[3,'popData']],[3,'barData']],[3,'tips']],[3,'length']]])
Z([[2,'&&'],[[6],[[7],[3,'popData']],[3,'barData']],[[6],[[6],[[7],[3,'popData']],[3,'barData']],[3,'btnText']]])
Z([[2,'=='],[[6],[[7],[3,'popData']],[3,'popType']],[1,'pop_contact']])
Z([[7],[3,'showBig']])
Z([3,'container'])
Z([[6],[[7],[3,'popData']],[3,'title1']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'popData']],[3,'title1']],[[6],[[6],[[7],[3,'popData']],[3,'title1']],[3,'textList']]],[[6],[[6],[[6],[[7],[3,'popData']],[3,'title1']],[3,'textList']],[3,'length']]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'popData']],[3,'title2']],[[6],[[6],[[7],[3,'popData']],[3,'title2']],[3,'textList']]],[[6],[[6],[[6],[[7],[3,'popData']],[3,'title2']],[3,'textList']],[3,'length']]])
Z([[6],[[7],[3,'popData']],[3,'utm_content']])
Z([[6],[[7],[3,'popData']],[3,'contactImg']])
Z(z[21])
Z([[2,'?:'],[[7],[3,'isActivity']],[1,'activity-wrapper'],[1,'big-wrapper']])
Z([[6],[[7],[3,'popData']],[3,'popup_pic']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'popData']],[3,'title1']],[[6],[[6],[[7],[3,'popData']],[3,'title1']],[3,'textList']]],[[6],[[6],[[6],[[7],[3,'popData']],[3,'title1']],[3,'textList']],[3,'length']]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'popData']],[3,'title2']],[[6],[[6],[[7],[3,'popData']],[3,'title2']],[3,'textList']]],[[6],[[6],[[6],[[7],[3,'popData']],[3,'title2']],[3,'textList']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx28_12);return __WXML_GLOBAL__.ops_cached.$gwx28_12
}
function gz$gwx28_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_13)return __WXML_GLOBAL__.ops_cached.$gwx28_13
__WXML_GLOBAL__.ops_cached.$gwx28_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'detail']])
Z([3,'feed-reply'])
Z([[7],[3,'loginUser']])
Z([3,'onTapUser'])
Z([3,'user-pic'])
Z([[6],[[7],[3,'loginUser']],[3,'userId']])
Z([[2,'&&'],[[6],[[7],[3,'loginUser']],[3,'vipInfo']],[[6],[[6],[[7],[3,'loginUser']],[3,'vipInfo']],[3,'icon']]])
Z([[2,'&&'],[[2,'&&'],[[2,'>'],[[7],[3,'replyTotalCount']],[1,0]],[[7],[3,'showReplyList']]],[[6],[[7],[3,'showReplyList']],[3,'length']]])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'showReplyList']])
Z(z[8])
Z([3,'onTapReply'])
Z([3,'feed-reply-list'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([3,'feed-reply-user'])
Z([[6],[[7],[3,'item']],[3,'fromUser']])
Z(z[3])
Z(z[4])
Z([[6],[[7],[3,'item']],[3,'feedType']])
Z([[6],[[6],[[7],[3,'item']],[3,'fromUser']],[3,'userId']])
Z([[6],[[6],[[7],[3,'item']],[3,'fromUser']],[3,'redOrangeV']])
Z(z[3])
Z([3,'user-info-wrap'])
Z(z[21])
Z([3,'user-name-wrap'])
Z([[6],[[6],[[7],[3,'item']],[3,'fromUser']],[3,'nickName']])
Z([[6],[[6],[[7],[3,'item']],[3,'fromUser']],[3,'level']])
Z([3,'onTapReplyLike'])
Z([3,'feed-reply-like'])
Z(z[14])
Z(z[15])
Z([[6],[[7],[3,'item']],[3,'isLike']])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'isLike']]])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'likeCount']],[1,0]])
Z([3,'feed-reply-content'])
Z([[6],[[6],[[7],[3,'item']],[3,'content']],[3,'children']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'quotation']],[[6],[[6],[[7],[3,'item']],[3,'quotation']],[3,'children']]],[[6],[[6],[[6],[[7],[3,'item']],[3,'quotation']],[3,'children']],[3,'length']]],[[6],[[7],[3,'item']],[3,'toUser']]])
Z([3,'reply-quotation'])
Z([[6],[[6],[[7],[3,'item']],[3,'toUser']],[3,'nickName']])
Z([[6],[[6],[[7],[3,'item']],[3,'quotation']],[3,'children']])
})(__WXML_GLOBAL__.ops_cached.$gwx28_13);return __WXML_GLOBAL__.ops_cached.$gwx28_13
}
function gz$gwx28_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_14)return __WXML_GLOBAL__.ops_cached.$gwx28_14
__WXML_GLOBAL__.ops_cached.$gwx28_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'bottom-btn-wrap '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'bottom-btn-wrap-higher'],[1,'']]])
Z([3,'onTapLike'])
Z([3,'star-icon-wrap'])
Z([[2,'>'],[[6],[[7],[3,'detail']],[3,'likeCount']],[1,0]])
Z([3,'onTapReply'])
Z([3,'reply-icon-wrap'])
Z([[2,'>'],[[7],[3,'replyTotalCount']],[1,0]])
Z([[2,'!'],[[7],[3,'isHideShare']]])
})(__WXML_GLOBAL__.ops_cached.$gwx28_14);return __WXML_GLOBAL__.ops_cached.$gwx28_14
}
function gz$gwx28_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_15)return __WXML_GLOBAL__.ops_cached.$gwx28_15
__WXML_GLOBAL__.ops_cached.$gwx28_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'content']],[3,'children']])
Z([[2,'?:'],[[7],[3,'isShowFullText']],[[2,'+'],[[2,'+'],[1,'height:'],[[7],[3,'richTextHeight']]],[1,'px']],[1,'']])
})(__WXML_GLOBAL__.ops_cached.$gwx28_15);return __WXML_GLOBAL__.ops_cached.$gwx28_15
}
function gz$gwx28_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_16)return __WXML_GLOBAL__.ops_cached.$gwx28_16
__WXML_GLOBAL__.ops_cached.$gwx28_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'detail']])
Z([a,[3,'like-wrap '],[[2,'?:'],[[2,'||'],[[2,'<='],[[6],[[7],[3,'detail']],[3,'likeCount']],[1,0]],[[2,'<='],[[6],[[6],[[7],[3,'detail']],[3,'likeUserList']],[3,'length']],[1,0]]],[1,'none-like-wrap'],[1,'']]])
Z([[6],[[7],[3,'detail']],[3,'likeStatus']])
Z([3,'onTapLike'])
Z([3,'like-icon-wrap-base'])
Z([[2,'>'],[[6],[[7],[3,'detail']],[3,'likeCount']],[1,0]])
Z([[2,'!'],[[6],[[7],[3,'detail']],[3,'likeStatus']]])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'detail']],[3,'likeCount']],[1,0]],[[2,'>'],[[6],[[6],[[7],[3,'detail']],[3,'likeUserList']],[3,'length']],[1,0]]])
Z([3,'like-user-icon-outer-wrap'])
Z([[2,'||'],[[2,'<'],[[6],[[6],[[7],[3,'detail']],[3,'likeUserList']],[3,'length']],[1,7]],[[7],[3,'showAll']]])
Z([[2,'&&'],[[2,'>='],[[6],[[6],[[7],[3,'detail']],[3,'likeUserList']],[3,'length']],[1,7]],[[2,'!'],[[7],[3,'showAll']]]])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'detail']],[3,'likeUserList']])
Z(z[11])
Z([[2,'<'],[[7],[3,'index']],[1,6]])
Z([[2,'<='],[[6],[[7],[3,'detail']],[3,'likeCount']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx28_16);return __WXML_GLOBAL__.ops_cached.$gwx28_16
}
function gz$gwx28_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_17)return __WXML_GLOBAL__.ops_cached.$gwx28_17
__WXML_GLOBAL__.ops_cached.$gwx28_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx28_17);return __WXML_GLOBAL__.ops_cached.$gwx28_17
}
function gz$gwx28_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_18)return __WXML_GLOBAL__.ops_cached.$gwx28_18
__WXML_GLOBAL__.ops_cached.$gwx28_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'loading-con my-class'])
Z([[2,'&&'],[[7],[3,'isLoading']],[[2,'!'],[[7],[3,'isEnd']]]])
Z([[7],[3,'isEnd']])
})(__WXML_GLOBAL__.ops_cached.$gwx28_18);return __WXML_GLOBAL__.ops_cached.$gwx28_18
}
function gz$gwx28_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_19)return __WXML_GLOBAL__.ops_cached.$gwx28_19
__WXML_GLOBAL__.ops_cached.$gwx28_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx28_19);return __WXML_GLOBAL__.ops_cached.$gwx28_19
}
function gz$gwx28_20(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_20)return __WXML_GLOBAL__.ops_cached.$gwx28_20
__WXML_GLOBAL__.ops_cached.$gwx28_20=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'infoList']],[[2,'>'],[[6],[[7],[3,'infoList']],[3,'length']],[1,0]]])
Z([3,'info'])
Z([[7],[3,'infoList']])
Z([[2,'&&'],[[6],[[7],[3,'info']],[3,'tagValues']],[[2,'>'],[[6],[[6],[[7],[3,'info']],[3,'tagValues']],[3,'length']],[1,0]]])
Z([3,'value'])
Z([[6],[[7],[3,'info']],[3,'tagValues']])
Z([3,'info-value'])
Z(z[4])
Z([[2,'==='],[[6],[[7],[3,'info']],[3,'type']],[1,1]])
Z([3,'ghost'])
Z([[7],[3,'value']])
})(__WXML_GLOBAL__.ops_cached.$gwx28_20);return __WXML_GLOBAL__.ops_cached.$gwx28_20
}
function gz$gwx28_21(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_21)return __WXML_GLOBAL__.ops_cached.$gwx28_21
__WXML_GLOBAL__.ops_cached.$gwx28_21=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx28_21);return __WXML_GLOBAL__.ops_cached.$gwx28_21
}
function gz$gwx28_22(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_22)return __WXML_GLOBAL__.ops_cached.$gwx28_22
__WXML_GLOBAL__.ops_cached.$gwx28_22=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'content']],[[6],[[7],[3,'content']],[3,'simpleLabel']]],[[6],[[6],[[7],[3,'content']],[3,'simpleLabel']],[3,'status']]])
Z([[2,'&&'],[[7],[3,'content']],[[6],[[7],[3,'content']],[3,'title']]])
Z([3,'onTapContent'])
Z([a,[3,'related-content-wrap related-content-wrap-'],[[7],[3,'viewType']],[3,' '],[[7],[3,'className']]])
Z([3,'content-warp'])
Z([3,'onTapPicture'])
Z([3,'content-left'])
Z([[2,'&&'],[[6],[[7],[3,'content']],[3,'pendant']],[[6],[[6],[[7],[3,'content']],[3,'pendant']],[3,'type']]])
Z([3,'picture-pendant'])
Z([[6],[[7],[3,'content']],[3,'pendantHeight']])
Z([[6],[[7],[3,'content']],[3,'itemPicPendant']])
Z([[6],[[6],[[7],[3,'content']],[3,'pendant']],[3,'type']])
Z([[6],[[7],[3,'content']],[3,'pendantWidth']])
Z([3,'pendant-node'])
Z([3,'content-right'])
Z([3,'content-title-line'])
Z([[2,'&&'],[[6],[[7],[3,'content']],[3,'itemLabel']],[[6],[[6],[[7],[3,'content']],[3,'itemLabel']],[3,'text']]])
Z([3,'label-name'])
Z([3,'lg'])
Z([[6],[[7],[3,'labelColorMap']],[[6],[[6],[[7],[3,'content']],[3,'itemLabel']],[3,'labelColor']]])
Z([3,'tag'])
Z([[6],[[7],[3,'content']],[3,'shopTags']])
Z([3,'index'])
Z([[2,'&&'],[[6],[[7],[3,'content']],[3,'shopTags']],[[6],[[6],[[7],[3,'content']],[3,'shopTags']],[3,'length']]])
Z([3,'content-tag'])
Z([[6],[[7],[3,'tag']],[3,'type']])
Z([[6],[[7],[3,'tag']],[3,'value']])
Z([[2,'&&'],[[2,'||'],[[2,'||'],[[2,'!=='],[[6],[[7],[3,'content']],[3,'star']],[1,null]],[[6],[[7],[3,'content']],[3,'subtitle']]],[[6],[[7],[3,'content']],[3,'subtitleAttach']]],[[2,'==='],[[7],[3,'viewType']],[1,1]]])
Z([3,'content-subtitle-line'])
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'content']],[3,'star']],[1,null]],[[2,'>='],[[6],[[7],[3,'content']],[3,'star']],[1,0]]])
Z([3,'content-star'])
Z([[6],[[7],[3,'content']],[3,'score']])
Z([[6],[[7],[3,'content']],[3,'star']])
Z([[6],[[7],[3,'content']],[3,'subtitle']])
Z([[6],[[7],[3,'content']],[3,'subtitleAttach']])
Z([3,'content-detail-line'])
Z([[2,'||'],[[6],[[7],[3,'content']],[3,'detail']],[[6],[[7],[3,'content']],[3,'distance']]])
Z([[6],[[7],[3,'content']],[3,'detail']])
Z([[6],[[7],[3,'content']],[3,'distance']])
Z([3,'detail-node'])
Z([[2,'&&'],[[6],[[7],[3,'content']],[3,'craftsmanTags']],[[6],[[6],[[7],[3,'content']],[3,'craftsmanTags']],[3,'length']]])
Z([[2,'&&'],[[6],[[7],[3,'content']],[3,'button']],[[2,'==='],[[6],[[6],[[7],[3,'content']],[3,'button']],[3,'type']],[1,'collect']]])
Z([3,'onTapButton'])
Z([3,'content-button-collect'])
Z([3,'icon-collection'])
Z([3,'collection'])
Z([[6],[[6],[[7],[3,'content']],[3,'button']],[3,'collect']])
Z([[6],[[6],[[7],[3,'content']],[3,'button']],[3,'collectCount']])
Z([3,'button-node'])
Z([[2,'&&'],[[6],[[7],[3,'content']],[3,'additionalInfo']],[[2,'==='],[[7],[3,'viewType']],[1,1]]])
Z([3,'additionalInfo-wrap'])
Z([3,'additional'])
Z([[6],[[7],[3,'content']],[3,'additionalInfo']])
Z(z[22])
Z([[6],[[6],[[7],[3,'content']],[3,'additionalInfo']],[3,'length']])
Z([[7],[3,'additional']])
Z([3,'onTapAdditional'])
Z([3,'additional-item'])
Z([[6],[[7],[3,'additional']],[3,'id']])
Z([[6],[[7],[3,'additional']],[3,'value']])
Z([3,'additional-tag'])
Z([3,'service'])
Z(z[59])
Z([[6],[[7],[3,'additional']],[3,'content']])
Z([3,'additionalInfo-node'])
Z([[2,'&&'],[[6],[[7],[3,'content']],[3,'extendInfo']],[[2,'==='],[[7],[3,'viewType']],[1,1]]])
Z([3,'extendInfo-warp'])
Z([[2,'==='],[[6],[[6],[[7],[3,'content']],[3,'extendInfo']],[3,'type']],[1,'currentBar']])
Z([3,'onTapCurrentBar'])
Z([3,'right'])
Z([3,'current-close-icon'])
Z([3,'close'])
Z([3,'extendInfo-node'])
})(__WXML_GLOBAL__.ops_cached.$gwx28_22);return __WXML_GLOBAL__.ops_cached.$gwx28_22
}
function gz$gwx28_23(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_23)return __WXML_GLOBAL__.ops_cached.$gwx28_23
__WXML_GLOBAL__.ops_cached.$gwx28_23=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'type']],[1,'service']])
Z([[2,'==='],[[7],[3,'type']],[1,'ranking-horizontal']])
Z([[2,'==='],[[7],[3,'type']],[1,'ranking-vertical']])
Z([[2,'==='],[[7],[3,'type']],[1,'black-pearl']])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'type']],[1,'must-eat-list']],[[2,'==='],[[7],[3,'type']],[1,'must-live-list']]],[[2,'==='],[[7],[3,'type']],[1,'must-stroll-list']]],[[2,'==='],[[7],[3,'type']],[1,'must-play-list']]],[[2,'==='],[[7],[3,'type']],[1,'must-go-list']]])
Z([[2,'==='],[[7],[3,'type']],[1,'primary']])
Z([[2,'==='],[[7],[3,'type']],[1,'disabled']])
Z([[2,'==='],[[7],[3,'type']],[1,'secondary']])
Z([[2,'==='],[[7],[3,'type']],[1,'ghost']])
})(__WXML_GLOBAL__.ops_cached.$gwx28_23);return __WXML_GLOBAL__.ops_cached.$gwx28_23
}
function gz$gwx28_24(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_24)return __WXML_GLOBAL__.ops_cached.$gwx28_24
__WXML_GLOBAL__.ops_cached.$gwx28_24=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isError']])
Z([3,'onExceptionEvent'])
Z([[7],[3,'exceptionDetail']])
Z([3,'onTapPage'])
Z([3,'onTouchMovePage'])
Z([[2,'?:'],[[7],[3,'isShowLiveWindow']],[1,'note-pop-detail-page'],[1,'note-detail-page']])
Z([[2,'&&'],[[7],[3,'detail']],[[2,'!'],[[7],[3,'isError']]]])
Z([[7],[3,'noteId']])
Z([[7],[3,'offuserId']])
Z([[2,'&&'],[[2,'&&'],[[2,'!=='],[[7],[3,'isLivePreview']],[1,'none']],[[6],[[7],[3,'detail']],[3,'feedPromotion']]],[[7],[3,'isShowLiveSuspend']]])
Z([3,'launchAppTap'])
Z([[7],[3,'detail']])
Z([3,'live-status-suspend'])
Z([[6],[[6],[[6],[[7],[3,'detail']],[3,'feedPromotion']],[3,'button']],[3,'jumpUrl']])
Z([3,'ugc-zhibo'])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'renderMode']]],[[7],[3,'imgList']]],[[6],[[7],[3,'imgList']],[3,'length']]])
Z([3,'onLaunchAppError'])
Z(z[10])
Z([3,'onPhotoPreview'])
Z([3,'onVideoPreview'])
Z(z[11])
Z([[7],[3,'imgList']])
Z([[7],[3,'isShareUgc']])
Z([[7],[3,'launchAppUrl']])
Z([[7],[3,'needLogin']])
Z([[6],[[7],[3,'detail']],[3,'feedTip']])
Z([[6],[[7],[3,'detail']],[3,'mainId']])
Z(z[25])
Z([[7],[3,'feedType']])
Z([1,false])
Z([[7],[3,'renderMode']])
Z([3,'onDeleteNote'])
Z([3,'onFeedFollow'])
Z(z[10])
Z([3,'onTapUser'])
Z([[7],[3,'bizType']])
Z(z[11])
Z(z[28])
Z([[7],[3,'isMajor']])
Z(z[22])
Z([[7],[3,'isShowDeleteBtn']])
Z([[2,'||'],[[6],[[6],[[7],[3,'detail']],[3,'feedUser']],[3,'livingUrl']],[[7],[3,'launchAppUrl']]])
Z(z[24])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'isLivePreview']],[1,'none']],[[6],[[7],[3,'detail']],[3,'feedPromotion']]])
Z(z[10])
Z(z[11])
Z([3,'live-status-card'])
Z(z[13])
Z(z[14])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isSPU']],[[6],[[7],[3,'detail']],[3,'contentTags']]],[[2,'>'],[[6],[[6],[[7],[3,'detail']],[3,'contentTags']],[3,'length']],[1,0]]])
Z([3,'tag'])
Z([[6],[[7],[3,'detail']],[3,'contentTags']])
Z([[7],[3,'tag']])
Z([3,'secondary'])
Z(z[52])
Z(z[30])
Z(z[11])
Z([[7],[3,'isSPU']])
Z(z[30])
Z([a,[3,'content-wrapper '],[[2,'?:'],[[2,'=='],[[7],[3,'renderMode']],[1,1]],[1,'content-wrapper-less-padding'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isSPU']],[1,'spu-content'],[1,'']]])
Z([[2,'&&'],[[6],[[7],[3,'detail']],[3,'title']],[[6],[[6],[[7],[3,'detail']],[3,'title']],[3,'children']]])
Z([3,'content-title'])
Z([[6],[[6],[[7],[3,'detail']],[3,'title']],[3,'children']])
Z([[6],[[7],[3,'detail']],[3,'title']])
Z([[2,'&&'],[[6],[[7],[3,'detail']],[3,'honour']],[[2,'==='],[[7],[3,'renderMode']],[1,0]]])
Z(z[22])
Z(z[10])
Z([3,'fullTextLxModuleClick'])
Z([3,'fullTextLxModuleView'])
Z([[6],[[7],[3,'detail']],[3,'content']])
Z(z[23])
Z([[7],[3,'fullTextUtm']])
Z(z[24])
Z([[7],[3,'fullTextPopDataType']])
Z([[6],[[6],[[7],[3,'detail']],[3,'content']],[3,'children']])
Z(z[11])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'renderMode']],[1,1]],[[7],[3,'imgList']]],[[6],[[7],[3,'imgList']],[3,'length']]])
Z(z[10])
Z(z[18])
Z(z[19])
Z(z[11])
Z([[7],[3,'hasApp']])
Z(z[21])
Z(z[57])
Z(z[23])
Z(z[24])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'isSPU']],[[7],[3,'detail']]],[[6],[[7],[3,'detail']],[3,'feedPoiTags']]],[[2,'>'],[[6],[[6],[[7],[3,'detail']],[3,'feedPoiTags']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'detail']],[3,'feedPoiTags']])
Z([[2,'&&'],[[7],[3,'poiList']],[[6],[[7],[3,'poiList']],[3,'length']]])
Z(z[10])
Z([3,'onTapCurrentBar'])
Z(z[11])
Z(z[57])
Z(z[24])
Z([[7],[3,'poiList']])
Z(z[30])
Z(z[43])
Z(z[11])
Z(z[23])
Z(z[24])
Z(z[6])
Z(z[10])
Z([3,'onTaplikeNote'])
Z(z[34])
Z(z[11])
Z(z[28])
Z(z[0])
Z(z[22])
Z(z[23])
Z(z[24])
Z([[7],[3,'scene']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'detail']],[[2,'!'],[[7],[3,'isError']]]],[[7],[3,'isShowComment']]])
Z(z[10])
Z([3,'onTapLikeReply'])
Z([3,'onTapAddReply'])
Z([3,'onTapReplyDelete'])
Z([3,'onTapAddReplyReply'])
Z(z[34])
Z(z[35])
Z(z[11])
Z(z[22])
Z(z[23])
Z([[7],[3,'loginUser']])
Z(z[24])
Z([[7],[3,'replyList']])
Z([[7],[3,'replyTotalCount']])
Z(z[10])
Z(z[102])
Z(z[114])
Z(z[11])
Z(z[0])
Z([[7],[3,'isHideShare']])
Z([[7],[3,'isIphoneX']])
Z(z[24])
Z(z[125])
Z([3,'onTapSendReply'])
Z(z[35])
Z(z[11])
Z([[7],[3,'feedReplyContent']])
Z([[7],[3,'feedReplyId']])
Z([[7],[3,'feedReplyUserId']])
Z([[7],[3,'feedReplyUserName']])
Z([[7],[3,'focus']])
Z(z[122])
Z([[7],[3,'placeholderText']])
Z([[7],[3,'replyStatus']])
Z([[7],[3,'showTextArea']])
Z([[2,'?:'],[[7],[3,'isShareUgc']],[[7],[3,'isFeedsLoading']],[[7],[3,'isLoading']]])
Z([3,'note-detail-loading'])
Z([[2,'&&'],[[7],[3,'isShareUgc']],[[2,'!'],[[7],[3,'isShowLiveWindow']]]])
Z([[7],[3,'hongBaoPopData']])
Z([[7],[3,'isShowLiveWindow']])
Z([3,'setLiveWindow'])
Z(z[11])
Z([[6],[[6],[[7],[3,'detail']],[3,'feedUser']],[3,'livingUrl']])
Z(z[149])
Z([[7],[3,'popData']])
})(__WXML_GLOBAL__.ops_cached.$gwx28_24);return __WXML_GLOBAL__.ops_cached.$gwx28_24
}
function gz$gwx28_25(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_25)return __WXML_GLOBAL__.ops_cached.$gwx28_25
__WXML_GLOBAL__.ops_cached.$gwx28_25=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'videoUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx28_25);return __WXML_GLOBAL__.ops_cached.$gwx28_25
}
__WXML_GLOBAL__.ops_set.$gwx28=z;
__WXML_GLOBAL__.ops_init.$gwx28=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./packages/notedetail/components/body/decision-img/decision-img.wxml','./packages/notedetail/components/body/feed-user/feed-user.wxml','./packages/notedetail/components/body/general-evaluation/general-evaluation.wxml','./packages/notedetail/components/body/live-poi-list/live-poi-list.wxml','./packages/notedetail/components/body/live-poi/live-poi.wxml','./packages/notedetail/components/body/live-status-card/live-status-card.wxml','./packages/notedetail/components/body/live-status-suspend/live-status-suspend.wxml','./packages/notedetail/components/body/poi/poi.wxml','./packages/notedetail/components/body/recommend-dish/recommend-dish.wxml','./packages/notedetail/components/body/swiper-img/swiper-img.wxml','./packages/notedetail/components/body/yellow-bar/yellow-bar.wxml','./packages/notedetail/components/command-card/index.wxml','./packages/notedetail/components/feed-reply/feed-reply.wxml','./packages/notedetail/components/footer-bar/footer-bar.wxml','./packages/notedetail/components/full-text/index.wxml','./packages/notedetail/components/like-wrap/like-wrap.wxml','./packages/notedetail/components/live-pop-guide/live-pop-guide.wxml','./packages/notedetail/components/loading-icon/loading-icon.wxml','./packages/notedetail/components/mask-input/mask-input.wxml','./packages/notedetail/components/seed-ui-components-weapp/seed-goods-information/index.wxml','./packages/notedetail/components/seed-ui-components-weapp/seed-icon/index.wxml','./packages/notedetail/components/seed-ui-components-weapp/seed-related-content/index.wxml','./packages/notedetail/components/seed-ui-components-weapp/seed-tag/index.wxml','./packages/notedetail/pages/index/index.wxml','./packages/notedetail/pages/video-preview/video-preview.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',1,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,2,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
var cF=function(oH,hG,cI,gg){
var lK=_v()
_(cI,lK)
if(_oz(z,7,oH,hG,gg)){lK.wxVkey=1
var aL=_v()
_(lK,aL)
if(_oz(z,8,oH,hG,gg)){aL.wxVkey=1
}
aL.wxXCkey=1
}
lK.wxXCkey=1
return cI
}
fE.wxXCkey=2
_2z(z,5,cF,e,s,gg,fE,'item','index','index')
oD.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx28_2()
var eN=_n('view')
_rz(z,eN,'class',0,e,s,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,1,e,s,gg)){bO.wxVkey=1
}
var oP=_v()
_(eN,oP)
if(_oz(z,2,e,s,gg)){oP.wxVkey=1
var xQ=_n('view')
_rz(z,xQ,'class',3,e,s,gg)
var fS=_n('view')
_rz(z,fS,'class',4,e,s,gg)
var cT=_v()
_(fS,cT)
if(_oz(z,5,e,s,gg)){cT.wxVkey=1
}
var hU=_v()
_(fS,hU)
if(_oz(z,6,e,s,gg)){hU.wxVkey=1
var oV=_mz(z,'view',['bind:tap',7,'class',1,'data-user-id',2],[],e,s,gg)
var cW=_v()
_(oV,cW)
if(_oz(z,10,e,s,gg)){cW.wxVkey=1
}
cW.wxXCkey=1
_(hU,oV)
}
var oX=_n('view')
_rz(z,oX,'class',11,e,s,gg)
var lY=_mz(z,'view',['bind:tap',12,'class',1,'data-user-id',2],[],e,s,gg)
var aZ=_v()
_(lY,aZ)
if(_oz(z,15,e,s,gg)){aZ.wxVkey=1
}
var t1=_v()
_(lY,t1)
if(_oz(z,16,e,s,gg)){t1.wxVkey=1
}
aZ.wxXCkey=1
t1.wxXCkey=1
_(oX,lY)
var e2=_n('view')
_rz(z,e2,'class',17,e,s,gg)
var o4=_n('view')
_rz(z,o4,'class',18,e,s,gg)
var x5=_v()
_(o4,x5)
if(_oz(z,19,e,s,gg)){x5.wxVkey=1
}
var o6=_v()
_(o4,o6)
if(_oz(z,20,e,s,gg)){o6.wxVkey=1
}
x5.wxXCkey=1
o6.wxXCkey=1
_(e2,o4)
var b3=_v()
_(e2,b3)
if(_oz(z,21,e,s,gg)){b3.wxVkey=1
}
b3.wxXCkey=1
_(oX,e2)
_(fS,oX)
cT.wxXCkey=1
hU.wxXCkey=1
_(xQ,fS)
var oR=_v()
_(xQ,oR)
if(_oz(z,22,e,s,gg)){oR.wxVkey=1
}
oR.wxXCkey=1
_(oP,xQ)
}
bO.wxXCkey=1
oP.wxXCkey=1
_(r,eN)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx28_3()
var c8=_v()
_(r,c8)
if(_oz(z,0,e,s,gg)){c8.wxVkey=1
var h9=_n('view')
_rz(z,h9,'class',1,e,s,gg)
var o0=_v()
_(h9,o0)
if(_oz(z,2,e,s,gg)){o0.wxVkey=1
var lCB=_n('view')
_rz(z,lCB,'class',3,e,s,gg)
var tEB=_mz(z,'star',['class',4,'size',1,'star',2],[],e,s,gg)
_(lCB,tEB)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,7,e,s,gg)){aDB.wxVkey=1
}
aDB.wxXCkey=1
_(o0,lCB)
}
var cAB=_v()
_(h9,cAB)
if(_oz(z,8,e,s,gg)){cAB.wxVkey=1
}
var oBB=_v()
_(h9,oBB)
if(_oz(z,9,e,s,gg)){oBB.wxVkey=1
}
o0.wxXCkey=1
o0.wxXCkey=3
cAB.wxXCkey=1
oBB.wxXCkey=1
_(c8,h9)
}
c8.wxXCkey=1
c8.wxXCkey=3
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx28_4()
var bGB=_n('view')
_rz(z,bGB,'class',0,e,s,gg)
var xIB=_v()
_(bGB,xIB)
var oJB=function(cLB,fKB,hMB,gg){
var cOB=_v()
_(hMB,cOB)
if(_oz(z,5,cLB,fKB,gg)){cOB.wxVkey=1
var oPB=_v()
_(cOB,oPB)
if(_oz(z,6,cLB,fKB,gg)){oPB.wxVkey=1
var lQB=_mz(z,'live-poi',['catch:tap',7,'livePoi',1],[],cLB,fKB,gg)
_(oPB,lQB)
}
oPB.wxXCkey=1
oPB.wxXCkey=3
}
cOB.wxXCkey=1
cOB.wxXCkey=3
return hMB
}
xIB.wxXCkey=4
_2z(z,3,oJB,e,s,gg,xIB,'item','index','index')
var oHB=_v()
_(bGB,oHB)
if(_oz(z,9,e,s,gg)){oHB.wxVkey=1
}
oHB.wxXCkey=1
_(r,bGB)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx28_5()
var tSB=_v()
_(r,tSB)
var eTB=function(oVB,bUB,xWB,gg){
var fYB=_n('rich-text')
_rz(z,fYB,'richText',4,oVB,bUB,gg)
_(xWB,fYB)
return xWB
}
tSB.wxXCkey=4
_2z(z,2,eTB,e,s,gg,tSB,'label','index','index')
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx28_6()
var h1B=_n('view')
_rz(z,h1B,'class',0,e,s,gg)
var c3B=_n('view')
var o4B=_v()
_(c3B,o4B)
if(_oz(z,1,e,s,gg)){o4B.wxVkey=1
var t7B=_mz(z,'view',['catch:tap',2,'class',1],[],e,s,gg)
var e8B=_v()
_(t7B,e8B)
if(_oz(z,4,e,s,gg)){e8B.wxVkey=1
}
e8B.wxXCkey=1
_(o4B,t7B)
}
var l5B=_v()
_(c3B,l5B)
if(_oz(z,5,e,s,gg)){l5B.wxVkey=1
var b9B=_mz(z,'view',['catch:tap',6,'class',1],[],e,s,gg)
var o0B=_v()
_(b9B,o0B)
if(_oz(z,8,e,s,gg)){o0B.wxVkey=1
}
o0B.wxXCkey=1
_(l5B,b9B)
}
var a6B=_v()
_(c3B,a6B)
if(_oz(z,9,e,s,gg)){a6B.wxVkey=1
}
o4B.wxXCkey=1
l5B.wxXCkey=1
a6B.wxXCkey=1
_(h1B,c3B)
var o2B=_v()
_(h1B,o2B)
if(_oz(z,10,e,s,gg)){o2B.wxVkey=1
}
o2B.wxXCkey=1
_(r,h1B)
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx28_7()
var oBC=_n('view')
_rz(z,oBC,'class',0,e,s,gg)
var cDC=_n('view')
var hEC=_v()
_(cDC,hEC)
if(_oz(z,1,e,s,gg)){hEC.wxVkey=1
}
var oFC=_v()
_(cDC,oFC)
if(_oz(z,2,e,s,gg)){oFC.wxVkey=1
var oHC=_mz(z,'view',['catch:tap',3,'class',1],[],e,s,gg)
var lIC=_v()
_(oHC,lIC)
if(_oz(z,5,e,s,gg)){lIC.wxVkey=1
}
lIC.wxXCkey=1
_(oFC,oHC)
}
var cGC=_v()
_(cDC,cGC)
if(_oz(z,6,e,s,gg)){cGC.wxVkey=1
}
hEC.wxXCkey=1
oFC.wxXCkey=1
cGC.wxXCkey=1
_(oBC,cDC)
var fCC=_v()
_(oBC,fCC)
if(_oz(z,7,e,s,gg)){fCC.wxVkey=1
}
fCC.wxXCkey=1
_(r,oBC)
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx28_8()
var tKC=_n('view')
_rz(z,tKC,'class',0,e,s,gg)
var eLC=_v()
_(tKC,eLC)
if(_oz(z,1,e,s,gg)){eLC.wxVkey=1
var fQC=_mz(z,'general-evaluation',['detail',2,'isSPU',1,'renderMode',2],[],e,s,gg)
_(eLC,fQC)
}
var bMC=_v()
_(tKC,bMC)
if(_oz(z,5,e,s,gg)){bMC.wxVkey=1
}
var oNC=_v()
_(tKC,oNC)
if(_oz(z,6,e,s,gg)){oNC.wxVkey=1
var cRC=_n('view')
_rz(z,cRC,'class',7,e,s,gg)
var cUC=_v()
_(cRC,cUC)
var oVC=function(aXC,lWC,tYC,gg){
var b1C=_mz(z,'related-content',['bind:launchAppSuccOrCloseCard',12,'bind:launcherror',1,'bind:launchtap',2,'bindtapConent',3,'bindtapCurrentBar',4,'bindtapPicture',5,'canLaunchApp',6,'className',7,'content',8,'data-index',9,'data-item',10,'popType',11,'viewType',12],[],aXC,lWC,gg)
var o2C=_v()
_(b1C,o2C)
if(_oz(z,25,aXC,lWC,gg)){o2C.wxVkey=1
var o4C=_mz(z,'view',['class',26,'slot',1],[],aXC,lWC,gg)
var f5C=_v()
_(o4C,f5C)
if(_oz(z,28,aXC,lWC,gg)){f5C.wxVkey=1
}
var c6C=_v()
_(o4C,c6C)
if(_oz(z,29,aXC,lWC,gg)){c6C.wxVkey=1
}
f5C.wxXCkey=1
c6C.wxXCkey=1
_(o2C,o4C)
}
var x3C=_v()
_(b1C,x3C)
if(_oz(z,30,aXC,lWC,gg)){x3C.wxVkey=1
var h7C=_mz(z,'view',['class',31,'slot',1],[],aXC,lWC,gg)
var o8C=_v()
_(h7C,o8C)
var c9C=function(lAD,o0C,aBD,gg){
var eDD=_v()
_(aBD,eDD)
if(_oz(z,35,lAD,o0C,gg)){eDD.wxVkey=1
}
eDD.wxXCkey=1
return aBD
}
o8C.wxXCkey=2
_2z(z,33,c9C,aXC,lWC,gg,o8C,'item','index','index')
_(x3C,h7C)
}
o2C.wxXCkey=1
x3C.wxXCkey=1
_(tYC,b1C)
return tYC
}
cUC.wxXCkey=4
_2z(z,10,oVC,e,s,gg,cUC,'item','index','index')
var hSC=_v()
_(cRC,hSC)
if(_oz(z,36,e,s,gg)){hSC.wxVkey=1
}
var oTC=_v()
_(cRC,oTC)
if(_oz(z,37,e,s,gg)){oTC.wxVkey=1
}
hSC.wxXCkey=1
oTC.wxXCkey=1
_(oNC,cRC)
}
var xOC=_v()
_(tKC,xOC)
if(_oz(z,38,e,s,gg)){xOC.wxVkey=1
}
var oPC=_v()
_(tKC,oPC)
if(_oz(z,39,e,s,gg)){oPC.wxVkey=1
}
eLC.wxXCkey=1
eLC.wxXCkey=3
bMC.wxXCkey=1
oNC.wxXCkey=1
oNC.wxXCkey=3
xOC.wxXCkey=1
oPC.wxXCkey=1
_(r,tKC)
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx28_9()
var oFD=_v()
_(r,oFD)
if(_oz(z,0,e,s,gg)){oFD.wxVkey=1
}
var xGD=_v()
_(r,xGD)
if(_oz(z,1,e,s,gg)){xGD.wxVkey=1
}
oFD.wxXCkey=1
xGD.wxXCkey=1
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx28_10()
var fID=_v()
_(r,fID)
if(_oz(z,0,e,s,gg)){fID.wxVkey=1
var cJD=_mz(z,'swiper',['bindchange',1,'class',1,'style',2],[],e,s,gg)
var hKD=_v()
_(cJD,hKD)
var oLD=function(oND,cMD,lOD,gg){
var tQD=_v()
_(lOD,tQD)
if(_oz(z,8,oND,cMD,gg)){tQD.wxVkey=1
}
tQD.wxXCkey=1
return lOD
}
hKD.wxXCkey=2
_2z(z,6,oLD,e,s,gg,hKD,'item','index','{{index}}')
_(fID,cJD)
}
fID.wxXCkey=1
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx28_11()
var bSD=_v()
_(r,bSD)
if(_oz(z,0,e,s,gg)){bSD.wxVkey=1
}
bSD.wxXCkey=1
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx28_12()
var xUD=_v()
_(r,xUD)
if(_oz(z,0,e,s,gg)){xUD.wxVkey=1
var fWD=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var cXD=_v()
_(fWD,cXD)
if(_oz(z,3,e,s,gg)){cXD.wxVkey=1
}
cXD.wxXCkey=1
_(xUD,fWD)
}
else if(_oz(z,4,e,s,gg)){xUD.wxVkey=2
var hYD=_mz(z,'view',['bindtap',5,'class',1,'style',2],[],e,s,gg)
var oZD=_v()
_(hYD,oZD)
if(_oz(z,8,e,s,gg)){oZD.wxVkey=1
}
oZD.wxXCkey=1
_(xUD,hYD)
}
else if(_oz(z,9,e,s,gg)){xUD.wxVkey=3
var c1D=_mz(z,'view',['bindtap',10,'class',1],[],e,s,gg)
var o2D=_v()
_(c1D,o2D)
if(_oz(z,12,e,s,gg)){o2D.wxVkey=1
}
var l3D=_v()
_(c1D,l3D)
if(_oz(z,13,e,s,gg)){l3D.wxVkey=1
}
o2D.wxXCkey=1
l3D.wxXCkey=1
_(xUD,c1D)
}
else if(_oz(z,14,e,s,gg)){xUD.wxVkey=4
var a4D=_mz(z,'view',['bindtap',15,'class',1,'style',2],[],e,s,gg)
var t5D=_v()
_(a4D,t5D)
if(_oz(z,18,e,s,gg)){t5D.wxVkey=1
}
var e6D=_v()
_(a4D,e6D)
if(_oz(z,19,e,s,gg)){e6D.wxVkey=1
}
t5D.wxXCkey=1
e6D.wxXCkey=1
_(xUD,a4D)
}
var oVD=_v()
_(r,oVD)
if(_oz(z,20,e,s,gg)){oVD.wxVkey=1
var b7D=_v()
_(oVD,b7D)
if(_oz(z,21,e,s,gg)){b7D.wxVkey=1
var o8D=_n('view')
_rz(z,o8D,'class',22,e,s,gg)
var x9D=_v()
_(o8D,x9D)
if(_oz(z,23,e,s,gg)){x9D.wxVkey=1
var fAE=_n('view')
var cBE=_v()
_(fAE,cBE)
if(_oz(z,24,e,s,gg)){cBE.wxVkey=1
}
var hCE=_v()
_(fAE,hCE)
if(_oz(z,25,e,s,gg)){hCE.wxVkey=1
}
var oDE=_v()
_(fAE,oDE)
if(_oz(z,26,e,s,gg)){oDE.wxVkey=1
}
cBE.wxXCkey=1
hCE.wxXCkey=1
oDE.wxXCkey=1
_(x9D,fAE)
}
var o0D=_v()
_(o8D,o0D)
if(_oz(z,27,e,s,gg)){o0D.wxVkey=1
}
x9D.wxXCkey=1
o0D.wxXCkey=1
_(b7D,o8D)
}
b7D.wxXCkey=1
}
else{oVD.wxVkey=2
var cEE=_v()
_(oVD,cEE)
if(_oz(z,28,e,s,gg)){cEE.wxVkey=1
var oFE=_n('view')
_rz(z,oFE,'class',29,e,s,gg)
var lGE=_v()
_(oFE,lGE)
if(_oz(z,30,e,s,gg)){lGE.wxVkey=1
}
var aHE=_v()
_(oFE,aHE)
if(_oz(z,31,e,s,gg)){aHE.wxVkey=1
}
var tIE=_v()
_(oFE,tIE)
if(_oz(z,32,e,s,gg)){tIE.wxVkey=1
}
lGE.wxXCkey=1
aHE.wxXCkey=1
tIE.wxXCkey=1
_(cEE,oFE)
}
cEE.wxXCkey=1
}
xUD.wxXCkey=1
oVD.wxXCkey=1
return r
}
e_[x[11]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx28_13()
var bKE=_v()
_(r,bKE)
if(_oz(z,0,e,s,gg)){bKE.wxVkey=1
var oLE=_n('view')
_rz(z,oLE,'class',1,e,s,gg)
var xME=_v()
_(oLE,xME)
if(_oz(z,2,e,s,gg)){xME.wxVkey=1
var fOE=_mz(z,'view',['catchtap',3,'class',1,'data-user-id',2],[],e,s,gg)
var cPE=_v()
_(fOE,cPE)
if(_oz(z,6,e,s,gg)){cPE.wxVkey=1
}
cPE.wxXCkey=1
_(xME,fOE)
}
var oNE=_v()
_(oLE,oNE)
if(_oz(z,7,e,s,gg)){oNE.wxVkey=1
var hQE=_v()
_(oNE,hQE)
var oRE=function(oTE,cSE,lUE,gg){
var tWE=_mz(z,'view',['bindtap',12,'class',1,'data-index',2,'data-item',3],[],oTE,cSE,gg)
var eXE=_n('view')
_rz(z,eXE,'class',16,oTE,cSE,gg)
var bYE=_v()
_(eXE,bYE)
if(_oz(z,17,oTE,cSE,gg)){bYE.wxVkey=1
var oZE=_mz(z,'view',['catchtap',18,'class',1,'data-reply-type',2,'data-user-id',3],[],oTE,cSE,gg)
var x1E=_v()
_(oZE,x1E)
if(_oz(z,22,oTE,cSE,gg)){x1E.wxVkey=1
}
x1E.wxXCkey=1
_(bYE,oZE)
var o2E=_mz(z,'view',['catchtap',23,'class',1,'data-user-id',2],[],oTE,cSE,gg)
var f3E=_n('view')
_rz(z,f3E,'class',26,oTE,cSE,gg)
var c4E=_v()
_(f3E,c4E)
if(_oz(z,27,oTE,cSE,gg)){c4E.wxVkey=1
}
var h5E=_v()
_(f3E,h5E)
if(_oz(z,28,oTE,cSE,gg)){h5E.wxVkey=1
}
c4E.wxXCkey=1
h5E.wxXCkey=1
_(o2E,f3E)
_(bYE,o2E)
}
else{bYE.wxVkey=2
}
var o6E=_mz(z,'view',['catchtap',29,'class',1,'data-index',2,'data-item',3],[],oTE,cSE,gg)
var c7E=_v()
_(o6E,c7E)
if(_oz(z,33,oTE,cSE,gg)){c7E.wxVkey=1
}
var o8E=_v()
_(o6E,o8E)
if(_oz(z,34,oTE,cSE,gg)){o8E.wxVkey=1
}
var l9E=_v()
_(o6E,l9E)
if(_oz(z,35,oTE,cSE,gg)){l9E.wxVkey=1
}
c7E.wxXCkey=1
o8E.wxXCkey=1
l9E.wxXCkey=1
_(eXE,o6E)
bYE.wxXCkey=1
_(tWE,eXE)
var a0E=_n('view')
_rz(z,a0E,'class',36,oTE,cSE,gg)
var eBF=_n('rich-text')
_rz(z,eBF,'nodes',37,oTE,cSE,gg)
_(a0E,eBF)
var tAF=_v()
_(a0E,tAF)
if(_oz(z,38,oTE,cSE,gg)){tAF.wxVkey=1
var bCF=_n('view')
_rz(z,bCF,'class',39,oTE,cSE,gg)
var oDF=_v()
_(bCF,oDF)
if(_oz(z,40,oTE,cSE,gg)){oDF.wxVkey=1
}
var xEF=_n('rich-text')
_rz(z,xEF,'nodes',41,oTE,cSE,gg)
_(bCF,xEF)
oDF.wxXCkey=1
_(tAF,bCF)
}
tAF.wxXCkey=1
tAF.wxXCkey=3
_(tWE,a0E)
_(lUE,tWE)
return lUE
}
hQE.wxXCkey=4
_2z(z,10,oRE,e,s,gg,hQE,'item','index','index')
}
else{oNE.wxVkey=2
}
xME.wxXCkey=1
oNE.wxXCkey=1
oNE.wxXCkey=3
_(bKE,oLE)
}
bKE.wxXCkey=1
bKE.wxXCkey=3
return r
}
e_[x[12]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx28_14()
var fGF=_n('view')
_rz(z,fGF,'class',0,e,s,gg)
var hIF=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var oJF=_v()
_(hIF,oJF)
if(_oz(z,3,e,s,gg)){oJF.wxVkey=1
}
oJF.wxXCkey=1
_(fGF,hIF)
var cKF=_mz(z,'view',['bindtap',4,'class',1],[],e,s,gg)
var oLF=_v()
_(cKF,oLF)
if(_oz(z,6,e,s,gg)){oLF.wxVkey=1
}
oLF.wxXCkey=1
_(fGF,cKF)
var cHF=_v()
_(fGF,cHF)
if(_oz(z,7,e,s,gg)){cHF.wxVkey=1
}
cHF.wxXCkey=1
_(r,fGF)
return r
}
e_[x[13]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx28_15()
var aNF=_mz(z,'rich-text',['nodes',0,'style',1],[],e,s,gg)
_(r,aNF)
return r
}
e_[x[14]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
var m15=function(e,s,r,gg){
var z=gz$gwx28_16()
var ePF=_v()
_(r,ePF)
if(_oz(z,0,e,s,gg)){ePF.wxVkey=1
var bQF=_n('view')
_rz(z,bQF,'class',1,e,s,gg)
var oRF=_v()
_(bQF,oRF)
if(_oz(z,2,e,s,gg)){oRF.wxVkey=1
var cVF=_mz(z,'view',['bindtap',3,'class',1],[],e,s,gg)
var hWF=_v()
_(cVF,hWF)
if(_oz(z,5,e,s,gg)){hWF.wxVkey=1
}
hWF.wxXCkey=1
_(oRF,cVF)
}
var xSF=_v()
_(bQF,xSF)
if(_oz(z,6,e,s,gg)){xSF.wxVkey=1
}
var oTF=_v()
_(bQF,oTF)
if(_oz(z,7,e,s,gg)){oTF.wxVkey=1
var oXF=_n('view')
_rz(z,oXF,'class',8,e,s,gg)
var cYF=_v()
_(oXF,cYF)
if(_oz(z,9,e,s,gg)){cYF.wxVkey=1
}
var oZF=_v()
_(oXF,oZF)
if(_oz(z,10,e,s,gg)){oZF.wxVkey=1
var l1F=_v()
_(oZF,l1F)
var a2F=function(e4F,t3F,b5F,gg){
var x7F=_v()
_(b5F,x7F)
if(_oz(z,15,e4F,t3F,gg)){x7F.wxVkey=1
}
x7F.wxXCkey=1
return b5F
}
l1F.wxXCkey=2
_2z(z,13,a2F,e,s,gg,l1F,'item','index','index')
}
cYF.wxXCkey=1
oZF.wxXCkey=1
_(oTF,oXF)
}
var fUF=_v()
_(bQF,fUF)
if(_oz(z,16,e,s,gg)){fUF.wxVkey=1
}
oRF.wxXCkey=1
xSF.wxXCkey=1
oTF.wxXCkey=1
fUF.wxXCkey=1
_(ePF,bQF)
}
ePF.wxXCkey=1
return r
}
e_[x[15]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
var m16=function(e,s,r,gg){
var z=gz$gwx28_17()
return r
}
e_[x[16]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
var m17=function(e,s,r,gg){
var z=gz$gwx28_18()
var c0F=_n('view')
_rz(z,c0F,'class',0,e,s,gg)
var hAG=_v()
_(c0F,hAG)
if(_oz(z,1,e,s,gg)){hAG.wxVkey=1
}
var oBG=_v()
_(c0F,oBG)
if(_oz(z,2,e,s,gg)){oBG.wxVkey=1
}
hAG.wxXCkey=1
oBG.wxXCkey=1
_(r,c0F)
return r
}
e_[x[17]]={f:m17,j:[],i:[],ti:[],ic:[]}
d_[x[18]]={}
var m18=function(e,s,r,gg){
var z=gz$gwx28_19()
return r
}
e_[x[18]]={f:m18,j:[],i:[],ti:[],ic:[]}
d_[x[19]]={}
var m19=function(e,s,r,gg){
var z=gz$gwx28_20()
var lEG=_v()
_(r,lEG)
if(_oz(z,0,e,s,gg)){lEG.wxVkey=1
var aFG=_v()
_(lEG,aFG)
var tGG=function(bIG,eHG,oJG,gg){
var oLG=_v()
_(oJG,oLG)
if(_oz(z,3,bIG,eHG,gg)){oLG.wxVkey=1
var fMG=_v()
_(oLG,fMG)
var cNG=function(oPG,hOG,cQG,gg){
var lSG=_mz(z,'view',['class',6,'key',1],[],oPG,hOG,gg)
var aTG=_v()
_(lSG,aTG)
if(_oz(z,8,oPG,hOG,gg)){aTG.wxVkey=1
}
else{aTG.wxVkey=2
var tUG=_mz(z,'Tag',['type',9,'value',1],[],oPG,hOG,gg)
_(aTG,tUG)
}
aTG.wxXCkey=1
aTG.wxXCkey=3
_(cQG,lSG)
return cQG
}
fMG.wxXCkey=4
_2z(z,5,cNG,bIG,eHG,gg,fMG,'value','index','')
}
oLG.wxXCkey=1
oLG.wxXCkey=3
return oJG
}
aFG.wxXCkey=4
_2z(z,2,tGG,e,s,gg,aFG,'info','index','')
}
lEG.wxXCkey=1
lEG.wxXCkey=3
return r
}
e_[x[19]]={f:m19,j:[],i:[],ti:[],ic:[]}
d_[x[20]]={}
var m20=function(e,s,r,gg){
var z=gz$gwx28_21()
return r
}
e_[x[20]]={f:m20,j:[],i:[],ti:[],ic:[]}
d_[x[21]]={}
var m21=function(e,s,r,gg){
var z=gz$gwx28_22()
var oXG=_v()
_(r,oXG)
if(_oz(z,0,e,s,gg)){oXG.wxVkey=1
}
else if(_oz(z,1,e,s,gg)){oXG.wxVkey=2
var xYG=_mz(z,'view',['bind:tap',2,'class',1],[],e,s,gg)
var c2G=_n('view')
_rz(z,c2G,'class',4,e,s,gg)
var o4G=_mz(z,'view',['catch:tap',5,'class',1],[],e,s,gg)
var c5G=_v()
_(o4G,c5G)
if(_oz(z,7,e,s,gg)){c5G.wxVkey=1
var o6G=_mz(z,'Tag',['class',8,'height',1,'imgUrl',2,'type',3,'width',4],[],e,s,gg)
_(c5G,o6G)
}
var l7G=_n('slot')
_rz(z,l7G,'name',13,e,s,gg)
_(o4G,l7G)
c5G.wxXCkey=1
c5G.wxXCkey=3
_(c2G,o4G)
var a8G=_n('view')
_rz(z,a8G,'class',14,e,s,gg)
var e0G=_n('view')
_rz(z,e0G,'class',15,e,s,gg)
var bAH=_v()
_(e0G,bAH)
if(_oz(z,16,e,s,gg)){bAH.wxVkey=1
var oBH=_mz(z,'Tag',['class',17,'size',1,'type',2],[],e,s,gg)
_(bAH,oBH)
}
var xCH=_v()
_(e0G,xCH)
var oDH=function(cFH,fEH,hGH,gg){
var cIH=_v()
_(hGH,cIH)
if(_oz(z,23,cFH,fEH,gg)){cIH.wxVkey=1
var oJH=_mz(z,'Tag',['class',24,'type',1,'value',2],[],cFH,fEH,gg)
_(cIH,oJH)
}
cIH.wxXCkey=1
cIH.wxXCkey=3
return hGH
}
xCH.wxXCkey=4
_2z(z,21,oDH,e,s,gg,xCH,'tag','index','index')
bAH.wxXCkey=1
bAH.wxXCkey=3
_(a8G,e0G)
var t9G=_v()
_(a8G,t9G)
if(_oz(z,27,e,s,gg)){t9G.wxVkey=1
var lKH=_n('view')
_rz(z,lKH,'class',28,e,s,gg)
var aLH=_v()
_(lKH,aLH)
if(_oz(z,29,e,s,gg)){aLH.wxVkey=1
var bOH=_mz(z,'Star',['class',30,'score',1,'star',2],[],e,s,gg)
_(aLH,bOH)
}
var tMH=_v()
_(lKH,tMH)
if(_oz(z,33,e,s,gg)){tMH.wxVkey=1
}
var eNH=_v()
_(lKH,eNH)
if(_oz(z,34,e,s,gg)){eNH.wxVkey=1
}
aLH.wxXCkey=1
aLH.wxXCkey=3
tMH.wxXCkey=1
eNH.wxXCkey=1
_(t9G,lKH)
}
var oPH=_n('view')
_rz(z,oPH,'class',35,e,s,gg)
var xQH=_v()
_(oPH,xQH)
if(_oz(z,36,e,s,gg)){xQH.wxVkey=1
var oRH=_v()
_(xQH,oRH)
if(_oz(z,37,e,s,gg)){oRH.wxVkey=1
}
var fSH=_v()
_(xQH,fSH)
if(_oz(z,38,e,s,gg)){fSH.wxVkey=1
}
oRH.wxXCkey=1
fSH.wxXCkey=1
}
var cTH=_n('slot')
_rz(z,cTH,'name',39,e,s,gg)
_(oPH,cTH)
xQH.wxXCkey=1
_(a8G,oPH)
t9G.wxXCkey=1
t9G.wxXCkey=3
_(c2G,a8G)
var h3G=_v()
_(c2G,h3G)
if(_oz(z,40,e,s,gg)){h3G.wxVkey=1
}
var hUH=_n('view')
var oVH=_v()
_(hUH,oVH)
if(_oz(z,41,e,s,gg)){oVH.wxVkey=1
var cWH=_mz(z,'view',['catch:tap',42,'class',1],[],e,s,gg)
var lYH=_mz(z,'Icon',['class',44,'name',1,'selected',2],[],e,s,gg)
_(cWH,lYH)
var oXH=_v()
_(cWH,oXH)
if(_oz(z,47,e,s,gg)){oXH.wxVkey=1
}
oXH.wxXCkey=1
_(oVH,cWH)
}
var aZH=_n('slot')
_rz(z,aZH,'name',48,e,s,gg)
_(hUH,aZH)
oVH.wxXCkey=1
oVH.wxXCkey=3
_(c2G,hUH)
h3G.wxXCkey=1
_(xYG,c2G)
var oZG=_v()
_(xYG,oZG)
if(_oz(z,49,e,s,gg)){oZG.wxVkey=1
var t1H=_n('view')
_rz(z,t1H,'class',50,e,s,gg)
var e2H=_v()
_(t1H,e2H)
var b3H=function(x5H,o4H,o6H,gg){
var c8H=_v()
_(o6H,c8H)
if(_oz(z,54,x5H,o4H,gg)){c8H.wxVkey=1
var h9H=_v()
_(c8H,h9H)
if(_oz(z,55,x5H,o4H,gg)){h9H.wxVkey=1
var o0H=_mz(z,'view',['catch:tap',56,'class',1,'data-id',2],[],x5H,o4H,gg)
var cAI=_v()
_(o0H,cAI)
if(_oz(z,59,x5H,o4H,gg)){cAI.wxVkey=1
var lCI=_mz(z,'Tag',['class',60,'type',1,'value',2],[],x5H,o4H,gg)
_(cAI,lCI)
}
var oBI=_v()
_(o0H,oBI)
if(_oz(z,63,x5H,o4H,gg)){oBI.wxVkey=1
}
cAI.wxXCkey=1
cAI.wxXCkey=3
oBI.wxXCkey=1
_(h9H,o0H)
}
h9H.wxXCkey=1
h9H.wxXCkey=3
}
c8H.wxXCkey=1
c8H.wxXCkey=3
return o6H
}
e2H.wxXCkey=4
_2z(z,52,b3H,e,s,gg,e2H,'additional','index','index')
var aDI=_n('slot')
_rz(z,aDI,'name',64,e,s,gg)
_(t1H,aDI)
_(oZG,t1H)
}
var f1G=_v()
_(xYG,f1G)
if(_oz(z,65,e,s,gg)){f1G.wxVkey=1
var tEI=_n('view')
_rz(z,tEI,'class',66,e,s,gg)
var eFI=_v()
_(tEI,eFI)
if(_oz(z,67,e,s,gg)){eFI.wxVkey=1
var bGI=_mz(z,'view',['catch:tap',68,'class',1],[],e,s,gg)
var oHI=_mz(z,'Icon',['class',70,'name',1],[],e,s,gg)
_(bGI,oHI)
_(eFI,bGI)
}
var xII=_n('slot')
_rz(z,xII,'name',72,e,s,gg)
_(tEI,xII)
eFI.wxXCkey=1
eFI.wxXCkey=3
_(f1G,tEI)
}
oZG.wxXCkey=1
oZG.wxXCkey=3
f1G.wxXCkey=1
f1G.wxXCkey=3
_(oXG,xYG)
}
oXG.wxXCkey=1
oXG.wxXCkey=3
return r
}
e_[x[21]]={f:m21,j:[],i:[],ti:[],ic:[]}
d_[x[22]]={}
var m22=function(e,s,r,gg){
var z=gz$gwx28_23()
var fKI=_v()
_(r,fKI)
if(_oz(z,0,e,s,gg)){fKI.wxVkey=1
}
var cLI=_v()
_(r,cLI)
if(_oz(z,1,e,s,gg)){cLI.wxVkey=1
}
var hMI=_v()
_(r,hMI)
if(_oz(z,2,e,s,gg)){hMI.wxVkey=1
}
var oNI=_v()
_(r,oNI)
if(_oz(z,3,e,s,gg)){oNI.wxVkey=1
}
var cOI=_v()
_(r,cOI)
if(_oz(z,4,e,s,gg)){cOI.wxVkey=1
}
var oPI=_v()
_(r,oPI)
if(_oz(z,5,e,s,gg)){oPI.wxVkey=1
var eTI=_n('slot')
_(oPI,eTI)
}
var lQI=_v()
_(r,lQI)
if(_oz(z,6,e,s,gg)){lQI.wxVkey=1
var bUI=_n('slot')
_(lQI,bUI)
}
var aRI=_v()
_(r,aRI)
if(_oz(z,7,e,s,gg)){aRI.wxVkey=1
}
var tSI=_v()
_(r,tSI)
if(_oz(z,8,e,s,gg)){tSI.wxVkey=1
}
fKI.wxXCkey=1
cLI.wxXCkey=1
hMI.wxXCkey=1
oNI.wxXCkey=1
cOI.wxXCkey=1
oPI.wxXCkey=1
lQI.wxXCkey=1
aRI.wxXCkey=1
tSI.wxXCkey=1
return r
}
e_[x[22]]={f:m22,j:[],i:[],ti:[],ic:[]}
d_[x[23]]={}
var m23=function(e,s,r,gg){
var z=gz$gwx28_24()
var xWI=_v()
_(r,xWI)
if(_oz(z,0,e,s,gg)){xWI.wxVkey=1
var h1I=_mz(z,'exception',['bindexceptionevent',1,'exceptionDetail',1],[],e,s,gg)
_(xWI,h1I)
}
else{xWI.wxVkey=2
var o2I=_mz(z,'view',['bindtap',3,'bindtouchmove',1,'class',2],[],e,s,gg)
var c3I=_v()
_(o2I,c3I)
if(_oz(z,6,e,s,gg)){c3I.wxVkey=1
var oFJ=_mz(z,'share-follow',['contentId',7,'offuserId',1],[],e,s,gg)
_(c3I,oFJ)
var a6I=_v()
_(c3I,a6I)
if(_oz(z,9,e,s,gg)){a6I.wxVkey=1
var cGJ=_mz(z,'live-status-suspend',['bind:launchtap',10,'detail',1,'id',2,'launchAppUrl',3,'popType',4],[],e,s,gg)
_(a6I,cGJ)
}
var t7I=_v()
_(c3I,t7I)
if(_oz(z,15,e,s,gg)){t7I.wxVkey=1
var oHJ=_mz(z,'swiper-img',['bind:launchAppError',16,'bind:launchtap',1,'bind:photoPreview',2,'bind:videoPreview',3,'detail',4,'imgList',5,'isShareUgc',6,'launchAppUrl',7,'needLogin',8],[],e,s,gg)
_(t7I,oHJ)
}
var e8I=_v()
_(c3I,e8I)
if(_oz(z,25,e,s,gg)){e8I.wxVkey=1
var lIJ=_mz(z,'yellow-bar',['contentId',26,'feedTip',1,'feedType',2,'needClose',3,'renderMode',4],[],e,s,gg)
_(e8I,lIJ)
}
var aJJ=_mz(z,'feed-user',['bind:deleteNote',31,'bind:feedFollow',1,'bind:launchtap',2,'bind:tapUser',3,'bizType',4,'detail',5,'feedType',6,'isMajor',7,'isShareUgc',8,'isShowDeleteBtn',9,'launchAppUrl',10,'needLogin',11],[],e,s,gg)
_(c3I,aJJ)
var b9I=_v()
_(c3I,b9I)
if(_oz(z,43,e,s,gg)){b9I.wxVkey=1
var tKJ=_mz(z,'live-status-card',['bind:launchtap',44,'detail',1,'id',2,'launchAppUrl',3,'popType',4],[],e,s,gg)
_(b9I,tKJ)
}
var o0I=_v()
_(c3I,o0I)
if(_oz(z,49,e,s,gg)){o0I.wxVkey=1
var eLJ=_v()
_(o0I,eLJ)
var bMJ=function(xOJ,oNJ,oPJ,gg){
var cRJ=_mz(z,'tag',['type',53,'value',1],[],xOJ,oNJ,gg)
_(oPJ,cRJ)
return oPJ
}
eLJ.wxXCkey=4
_2z(z,51,bMJ,e,s,gg,eLJ,'tag','index','{{tag}}')
}
var xAJ=_v()
_(c3I,xAJ)
if(_oz(z,55,e,s,gg)){xAJ.wxVkey=1
var hSJ=_mz(z,'general-evaluation',['detail',56,'isSPU',1,'renderMode',2],[],e,s,gg)
_(xAJ,hSJ)
}
var oTJ=_n('view')
_rz(z,oTJ,'class',59,e,s,gg)
var cUJ=_v()
_(oTJ,cUJ)
if(_oz(z,60,e,s,gg)){cUJ.wxVkey=1
var aXJ=_mz(z,'rich-text',['class',61,'nodes',1],[],e,s,gg)
_(cUJ,aXJ)
}
else{cUJ.wxVkey=2
var tYJ=_v()
_(cUJ,tYJ)
if(_oz(z,63,e,s,gg)){tYJ.wxVkey=1
}
tYJ.wxXCkey=1
}
var oVJ=_v()
_(oTJ,oVJ)
if(_oz(z,64,e,s,gg)){oVJ.wxVkey=1
}
var lWJ=_v()
_(oTJ,lWJ)
if(_oz(z,65,e,s,gg)){lWJ.wxVkey=1
var eZJ=_mz(z,'full-text',['bind:launchtap',66,'bind:lxModuleClick',1,'bind:lxModuleView',2,'content',3,'launchAppUrl',4,'msource',5,'needLogin',6,'popDataType',7],[],e,s,gg)
_(lWJ,eZJ)
}
else{lWJ.wxVkey=2
var b1J=_n('rich-text')
_rz(z,b1J,'nodes',74,e,s,gg)
_(lWJ,b1J)
}
cUJ.wxXCkey=1
cUJ.wxXCkey=3
oVJ.wxXCkey=1
lWJ.wxXCkey=1
lWJ.wxXCkey=3
lWJ.wxXCkey=3
_(c3I,oTJ)
var o2J=_n('recommend-dish')
_rz(z,o2J,'detail',75,e,s,gg)
_(c3I,o2J)
var oBJ=_v()
_(c3I,oBJ)
if(_oz(z,76,e,s,gg)){oBJ.wxVkey=1
var x3J=_mz(z,'decision-img',['bind:launchtap',77,'bind:photoPreview',1,'bind:videoPreview',2,'detail',3,'hasApp',4,'imgList',5,'isSPU',6,'launchAppUrl',7,'needLogin',8],[],e,s,gg)
_(oBJ,x3J)
}
var fCJ=_v()
_(c3I,fCJ)
if(_oz(z,86,e,s,gg)){fCJ.wxVkey=1
var o4J=_n('goods-information')
_rz(z,o4J,'infoList',87,e,s,gg)
_(fCJ,o4J)
}
var cDJ=_v()
_(c3I,cDJ)
if(_oz(z,88,e,s,gg)){cDJ.wxVkey=1
var f5J=_mz(z,'poi',['bind:launchtap',89,'bind:tapcurrentbar',1,'detail',2,'isSPU',3,'needLogin',4,'poiList',5,'renderMode',6],[],e,s,gg)
_(cDJ,f5J)
}
var hEJ=_v()
_(c3I,hEJ)
if(_oz(z,96,e,s,gg)){hEJ.wxVkey=1
var c6J=_mz(z,'live-poi-list',['detail',97,'launchAppUrl',1,'needLogin',2],[],e,s,gg)
_(hEJ,c6J)
}
a6I.wxXCkey=1
a6I.wxXCkey=3
t7I.wxXCkey=1
t7I.wxXCkey=3
e8I.wxXCkey=1
e8I.wxXCkey=3
b9I.wxXCkey=1
b9I.wxXCkey=3
o0I.wxXCkey=1
o0I.wxXCkey=3
xAJ.wxXCkey=1
xAJ.wxXCkey=3
oBJ.wxXCkey=1
oBJ.wxXCkey=3
fCJ.wxXCkey=1
fCJ.wxXCkey=3
cDJ.wxXCkey=1
cDJ.wxXCkey=3
hEJ.wxXCkey=1
hEJ.wxXCkey=3
}
var o4I=_v()
_(o2I,o4I)
if(_oz(z,100,e,s,gg)){o4I.wxVkey=1
var h7J=_mz(z,'like-wrap',['bind:launchtap',101,'bind:tapLikeNote',1,'bind:tapUser',2,'detail',3,'feedType',4,'isError',5,'isShareUgc',6,'launchAppUrl',7,'needLogin',8,'scene',9],[],e,s,gg)
_(o4I,h7J)
}
var l5I=_v()
_(o2I,l5I)
if(_oz(z,111,e,s,gg)){l5I.wxVkey=1
var o8J=_mz(z,'feed-reply',['bind:launchtap',112,'bind:tapLikeReply',1,'bind:tapReply',2,'bind:tapReplyDelete',3,'bind:tapReplyReply',4,'bind:tapUser',5,'bizType',6,'detail',7,'isShareUgc',8,'launchAppUrl',9,'loginUser',10,'needLogin',11,'replyList',12,'replyTotalCount',13],[],e,s,gg)
_(l5I,o8J)
}
var c9J=_mz(z,'footer-bar',['bind:launchtap',126,'bind:tapLikeNote',1,'bind:tapReply',2,'detail',3,'isError',4,'isHideShare',5,'isIphoneX',6,'needLogin',7,'replyTotalCount',8],[],e,s,gg)
_(o2I,c9J)
var o0J=_mz(z,'mask-input',['bind:tapSendReply',135,'bizType',1,'detail',2,'feedReplyContent',3,'feedReplyId',4,'feedReplyUserId',5,'feedReplyUserName',6,'focus',7,'loginUser',8,'placeholderText',9,'replyStatus',10,'showTextArea',11],[],e,s,gg)
_(o2I,o0J)
var lAK=_mz(z,'loading-icon',['isLoading',147,'myClass',1],[],e,s,gg)
_(o2I,lAK)
c3I.wxXCkey=1
c3I.wxXCkey=3
o4I.wxXCkey=1
o4I.wxXCkey=3
l5I.wxXCkey=1
l5I.wxXCkey=3
_(xWI,o2I)
}
var oXI=_v()
_(r,oXI)
if(_oz(z,149,e,s,gg)){oXI.wxVkey=1
var aBK=_n('command-card')
_rz(z,aBK,'popData',150,e,s,gg)
_(oXI,aBK)
}
var fYI=_v()
_(r,fYI)
if(_oz(z,151,e,s,gg)){fYI.wxVkey=1
var tCK=_mz(z,'live-pop-guide',['bind:setLiveWindow',152,'detail',1,'launchAppUrl',2],[],e,s,gg)
_(fYI,tCK)
}
var cZI=_v()
_(r,cZI)
if(_oz(z,155,e,s,gg)){cZI.wxVkey=1
var eDK=_n('command-card')
_rz(z,eDK,'popData',156,e,s,gg)
_(cZI,eDK)
}
xWI.wxXCkey=1
xWI.wxXCkey=3
xWI.wxXCkey=3
oXI.wxXCkey=1
oXI.wxXCkey=3
fYI.wxXCkey=1
fYI.wxXCkey=3
cZI.wxXCkey=1
cZI.wxXCkey=3
return r
}
e_[x[23]]={f:m23,j:[],i:[],ti:[],ic:[]}
d_[x[24]]={}
var m24=function(e,s,r,gg){
var z=gz$gwx28_25()
var oFK=_v()
_(r,oFK)
if(_oz(z,0,e,s,gg)){oFK.wxVkey=1
}
oFK.wxXCkey=1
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
	__wxAppCode__['packages/notedetail/components/body/decision-img/decision-img.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/notedetail/components/body/decision-img/decision-img.wxml'] = [$gwx28, './packages/notedetail/components/body/decision-img/decision-img.wxml'];else __wxAppCode__['packages/notedetail/components/body/decision-img/decision-img.wxml'] = $gwx28( './packages/notedetail/components/body/decision-img/decision-img.wxml' );
		__wxAppCode__['packages/notedetail/components/body/feed-user/feed-user.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/notedetail/components/body/feed-user/feed-user.wxml'] = [$gwx28, './packages/notedetail/components/body/feed-user/feed-user.wxml'];else __wxAppCode__['packages/notedetail/components/body/feed-user/feed-user.wxml'] = $gwx28( './packages/notedetail/components/body/feed-user/feed-user.wxml' );
		__wxAppCode__['packages/notedetail/components/body/general-evaluation/general-evaluation.json'] = {"component":true,"usingComponents":{"star":"../../../../../common/components/star/star"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/notedetail/components/body/general-evaluation/general-evaluation.wxml'] = [$gwx28, './packages/notedetail/components/body/general-evaluation/general-evaluation.wxml'];else __wxAppCode__['packages/notedetail/components/body/general-evaluation/general-evaluation.wxml'] = $gwx28( './packages/notedetail/components/body/general-evaluation/general-evaluation.wxml' );
		__wxAppCode__['packages/notedetail/components/body/live-poi-list/live-poi-list.json'] = {"component":true,"usingComponents":{"live-poi":"../live-poi/live-poi"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/notedetail/components/body/live-poi-list/live-poi-list.wxml'] = [$gwx28, './packages/notedetail/components/body/live-poi-list/live-poi-list.wxml'];else __wxAppCode__['packages/notedetail/components/body/live-poi-list/live-poi-list.wxml'] = $gwx28( './packages/notedetail/components/body/live-poi-list/live-poi-list.wxml' );
		__wxAppCode__['packages/notedetail/components/body/live-poi/live-poi.json'] = {"component":true,"usingComponents":{"rich-text":"../../seed-ui-components-weapp/seed-related-content/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/notedetail/components/body/live-poi/live-poi.wxml'] = [$gwx28, './packages/notedetail/components/body/live-poi/live-poi.wxml'];else __wxAppCode__['packages/notedetail/components/body/live-poi/live-poi.wxml'] = $gwx28( './packages/notedetail/components/body/live-poi/live-poi.wxml' );
		__wxAppCode__['packages/notedetail/components/body/live-status-card/live-status-card.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/notedetail/components/body/live-status-card/live-status-card.wxml'] = [$gwx28, './packages/notedetail/components/body/live-status-card/live-status-card.wxml'];else __wxAppCode__['packages/notedetail/components/body/live-status-card/live-status-card.wxml'] = $gwx28( './packages/notedetail/components/body/live-status-card/live-status-card.wxml' );
		__wxAppCode__['packages/notedetail/components/body/live-status-suspend/live-status-suspend.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/notedetail/components/body/live-status-suspend/live-status-suspend.wxml'] = [$gwx28, './packages/notedetail/components/body/live-status-suspend/live-status-suspend.wxml'];else __wxAppCode__['packages/notedetail/components/body/live-status-suspend/live-status-suspend.wxml'] = $gwx28( './packages/notedetail/components/body/live-status-suspend/live-status-suspend.wxml' );
		__wxAppCode__['packages/notedetail/components/body/poi/poi.json'] = {"component":true,"usingComponents":{"general-evaluation":"../general-evaluation/general-evaluation","related-content":"../../seed-ui-components-weapp/seed-related-content/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/notedetail/components/body/poi/poi.wxml'] = [$gwx28, './packages/notedetail/components/body/poi/poi.wxml'];else __wxAppCode__['packages/notedetail/components/body/poi/poi.wxml'] = $gwx28( './packages/notedetail/components/body/poi/poi.wxml' );
		__wxAppCode__['packages/notedetail/components/body/recommend-dish/recommend-dish.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/notedetail/components/body/recommend-dish/recommend-dish.wxml'] = [$gwx28, './packages/notedetail/components/body/recommend-dish/recommend-dish.wxml'];else __wxAppCode__['packages/notedetail/components/body/recommend-dish/recommend-dish.wxml'] = $gwx28( './packages/notedetail/components/body/recommend-dish/recommend-dish.wxml' );
		__wxAppCode__['packages/notedetail/components/body/swiper-img/swiper-img.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/notedetail/components/body/swiper-img/swiper-img.wxml'] = [$gwx28, './packages/notedetail/components/body/swiper-img/swiper-img.wxml'];else __wxAppCode__['packages/notedetail/components/body/swiper-img/swiper-img.wxml'] = $gwx28( './packages/notedetail/components/body/swiper-img/swiper-img.wxml' );
		__wxAppCode__['packages/notedetail/components/body/yellow-bar/yellow-bar.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/notedetail/components/body/yellow-bar/yellow-bar.wxml'] = [$gwx28, './packages/notedetail/components/body/yellow-bar/yellow-bar.wxml'];else __wxAppCode__['packages/notedetail/components/body/yellow-bar/yellow-bar.wxml'] = $gwx28( './packages/notedetail/components/body/yellow-bar/yellow-bar.wxml' );
		__wxAppCode__['packages/notedetail/components/command-card/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/notedetail/components/command-card/index.wxml'] = [$gwx28, './packages/notedetail/components/command-card/index.wxml'];else __wxAppCode__['packages/notedetail/components/command-card/index.wxml'] = $gwx28( './packages/notedetail/components/command-card/index.wxml' );
		__wxAppCode__['packages/notedetail/components/feed-reply/feed-reply.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/notedetail/components/feed-reply/feed-reply.wxml'] = [$gwx28, './packages/notedetail/components/feed-reply/feed-reply.wxml'];else __wxAppCode__['packages/notedetail/components/feed-reply/feed-reply.wxml'] = $gwx28( './packages/notedetail/components/feed-reply/feed-reply.wxml' );
		__wxAppCode__['packages/notedetail/components/footer-bar/footer-bar.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/notedetail/components/footer-bar/footer-bar.wxml'] = [$gwx28, './packages/notedetail/components/footer-bar/footer-bar.wxml'];else __wxAppCode__['packages/notedetail/components/footer-bar/footer-bar.wxml'] = $gwx28( './packages/notedetail/components/footer-bar/footer-bar.wxml' );
		__wxAppCode__['packages/notedetail/components/full-text/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/notedetail/components/full-text/index.wxml'] = [$gwx28, './packages/notedetail/components/full-text/index.wxml'];else __wxAppCode__['packages/notedetail/components/full-text/index.wxml'] = $gwx28( './packages/notedetail/components/full-text/index.wxml' );
		__wxAppCode__['packages/notedetail/components/like-wrap/like-wrap.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/notedetail/components/like-wrap/like-wrap.wxml'] = [$gwx28, './packages/notedetail/components/like-wrap/like-wrap.wxml'];else __wxAppCode__['packages/notedetail/components/like-wrap/like-wrap.wxml'] = $gwx28( './packages/notedetail/components/like-wrap/like-wrap.wxml' );
		__wxAppCode__['packages/notedetail/components/live-pop-guide/live-pop-guide.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/notedetail/components/live-pop-guide/live-pop-guide.wxml'] = [$gwx28, './packages/notedetail/components/live-pop-guide/live-pop-guide.wxml'];else __wxAppCode__['packages/notedetail/components/live-pop-guide/live-pop-guide.wxml'] = $gwx28( './packages/notedetail/components/live-pop-guide/live-pop-guide.wxml' );
		__wxAppCode__['packages/notedetail/components/loading-icon/loading-icon.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/notedetail/components/loading-icon/loading-icon.wxml'] = [$gwx28, './packages/notedetail/components/loading-icon/loading-icon.wxml'];else __wxAppCode__['packages/notedetail/components/loading-icon/loading-icon.wxml'] = $gwx28( './packages/notedetail/components/loading-icon/loading-icon.wxml' );
		__wxAppCode__['packages/notedetail/components/mask-input/mask-input.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/notedetail/components/mask-input/mask-input.wxml'] = [$gwx28, './packages/notedetail/components/mask-input/mask-input.wxml'];else __wxAppCode__['packages/notedetail/components/mask-input/mask-input.wxml'] = $gwx28( './packages/notedetail/components/mask-input/mask-input.wxml' );
		__wxAppCode__['packages/notedetail/components/seed-ui-components-weapp/seed-goods-information/index.json'] = {"component":true,"usingComponents":{"Tag":"../seed-tag/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/notedetail/components/seed-ui-components-weapp/seed-goods-information/index.wxml'] = [$gwx28, './packages/notedetail/components/seed-ui-components-weapp/seed-goods-information/index.wxml'];else __wxAppCode__['packages/notedetail/components/seed-ui-components-weapp/seed-goods-information/index.wxml'] = $gwx28( './packages/notedetail/components/seed-ui-components-weapp/seed-goods-information/index.wxml' );
		__wxAppCode__['packages/notedetail/components/seed-ui-components-weapp/seed-icon/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/notedetail/components/seed-ui-components-weapp/seed-icon/index.wxml'] = [$gwx28, './packages/notedetail/components/seed-ui-components-weapp/seed-icon/index.wxml'];else __wxAppCode__['packages/notedetail/components/seed-ui-components-weapp/seed-icon/index.wxml'] = $gwx28( './packages/notedetail/components/seed-ui-components-weapp/seed-icon/index.wxml' );
		__wxAppCode__['packages/notedetail/components/seed-ui-components-weapp/seed-related-content/index.json'] = {"component":true,"usingComponents":{"Star":"../../../../../common/components/star/star","Icon":"../seed-icon/index","Tag":"../seed-tag/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/notedetail/components/seed-ui-components-weapp/seed-related-content/index.wxml'] = [$gwx28, './packages/notedetail/components/seed-ui-components-weapp/seed-related-content/index.wxml'];else __wxAppCode__['packages/notedetail/components/seed-ui-components-weapp/seed-related-content/index.wxml'] = $gwx28( './packages/notedetail/components/seed-ui-components-weapp/seed-related-content/index.wxml' );
		__wxAppCode__['packages/notedetail/components/seed-ui-components-weapp/seed-tag/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/notedetail/components/seed-ui-components-weapp/seed-tag/index.wxml'] = [$gwx28, './packages/notedetail/components/seed-ui-components-weapp/seed-tag/index.wxml'];else __wxAppCode__['packages/notedetail/components/seed-ui-components-weapp/seed-tag/index.wxml'] = $gwx28( './packages/notedetail/components/seed-ui-components-weapp/seed-tag/index.wxml' );
		__wxAppCode__['packages/notedetail/pages/index/index.json'] = {"navigationBarTitleText":"大众点评","backgroundColor":"#efefef","enablePullDownRefresh":true,"backgroundTextStyle":"dark","usingComponents":{"exception":"../../../../common/components/wx-exception/wx-exception","loading-icon":"../../components/loading-icon/loading-icon","swiper-img":"../../components/body/swiper-img/swiper-img","feed-user":"../../components/body/feed-user/feed-user","general-evaluation":"../../components/body/general-evaluation/general-evaluation","recommend-dish":"../../components/body/recommend-dish/recommend-dish","decision-img":"../../components/body/decision-img/decision-img","poi":"../../components/body/poi/poi","like-wrap":"../../components/like-wrap/like-wrap","feed-reply":"../../components/feed-reply/feed-reply","footer-bar":"../../components/footer-bar/footer-bar","mask-input":"../../components/mask-input/mask-input","share-follow":"../../../../common/components/share-follow/share-follow","yellow-bar":"../../components/body/yellow-bar/yellow-bar","goods-information":"../../components/seed-ui-components-weapp/seed-goods-information/index","tag":"../../components/seed-ui-components-weapp/seed-tag/index","full-text":"../../components/full-text/index","command-card":"../../components/command-card/index","live-poi-list":"../../components/body/live-poi-list/live-poi-list","live-status-card":"../../components/body/live-status-card/live-status-card","live-status-suspend":"../../components/body/live-status-suspend/live-status-suspend","live-pop-guide":"../../components/live-pop-guide/live-pop-guide"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/notedetail/pages/index/index.wxml'] = [$gwx28, './packages/notedetail/pages/index/index.wxml'];else __wxAppCode__['packages/notedetail/pages/index/index.wxml'] = $gwx28( './packages/notedetail/pages/index/index.wxml' );
		__wxAppCode__['packages/notedetail/pages/video-preview/video-preview.json'] = {"navigationBarBackgroundColor":"#000000","-bd-navigationBarBackgroundColor":"#fff","navigationBarTextStyle":"white","-bd-navigationBarTextStyle":"#000","navigationBarTitleText":"","backgroundColor":"#000000","backgroundTextStyle":"light","enablePullDownRefresh":false,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/notedetail/pages/video-preview/video-preview.wxml'] = [$gwx28, './packages/notedetail/pages/video-preview/video-preview.wxml'];else __wxAppCode__['packages/notedetail/pages/video-preview/video-preview.wxml'] = $gwx28( './packages/notedetail/pages/video-preview/video-preview.wxml' );
	
	define("packages/notedetail/components/seed-ui-components-weapp/seed-tag/service-text-map.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var E,e=require("../../../../../@babel/runtime/helpers/defineProperty");Object.defineProperty(exports,"__esModule",{value:!0});var r=function(E){if(E&&E.__esModule)return E;var e={};if(null!=E)for(var r in E)Object.prototype.hasOwnProperty.call(E,r)&&(e[r]=E[r]);return e.default=E,e}(require("./services.js"));exports.default=(e(e(e(e(e(e(e(e(e(e(E={},r.BUY,null),r.GROUP_PURCHASE,"团"),r.CASH_BACK,"返"),r.COUPON,"券"),r.PAYMENT,"付"),r.TICKET,"票"),r.REDUCE,"减"),r.GIFT,"礼"),r.TOUR,"游"),r.RENT,"租"),e(e(e(e(e(e(e(e(e(e(E,r.ACTIVITY,"活动"),r.NEW,"新"),r.SALE,"促"),r.SELL,"售"),r.BANK_CARD,"银"),r.PRICE,"价"),r.VOUCHER,"抵"),r.PACKAGE,"套餐"),r.SMART,"智"),r.BOOKING,"订"),e(e(e(e(e(e(e(e(e(e(E,r.TICKET2,"票"),r.HOME,"家"),r.ENDORSEMENT,"签"),r.SEAT,"座"),r.PHOTO,"照"),r.CERTIFICATE,"证"),r.CARD,"卡"),r.NUMBER,"号"),r.COURSE,"课"),r.TAKEAWAY,"外"),e(e(e(e(e(e(E,r.ORDER,"点"),r.QUEUE,"排"),r.PIECE,"拼"),r.STYLE,"款"),r.WEDDING_RECEPTION,"宴"),r.SUNSHINE_RESTAURANT,null)); 
 			}); 
		define("packages/notedetail/components/seed-ui-components-weapp/seed-tag/services.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.BUY="buy",exports.GROUP_PURCHASE="group-purchase",exports.CASH_BACK="cash-back",exports.COUPON="coupon",exports.PAYMENT="payment",exports.TICKET="ticket",exports.REDUCE="reduce",exports.GIFT="gift",exports.TOUR="tour",exports.RENT="rent",exports.ACTIVITY="activity",exports.NEW="new",exports.SALE="sale",exports.SELL="sell",exports.BANK_CARD="bank-card",exports.PRICE="price",exports.VOUCHER="voucher",exports.PACKAGE="package",exports.SMART="smart",exports.BOOKING="booking",exports.TICKET2="ticket2",exports.HOME="home",exports.ENDORSEMENT="endorsement",exports.SEAT="seat",exports.PHOTO="photo",exports.CERTIFICATE="certificate",exports.CARD="card",exports.NUMBER="number",exports.COURSE="course",exports.TAKEAWAY="takeaway",exports.ORDER="order",exports.QUEUE="queue",exports.PIECE="piece",exports.STYLE="style",exports.WEDDING_RECEPTION="wedding-reception",exports.SUNSHINE_RESTAURANT="sunshine-restaurant"; 
 			}); 
		define("packages/notedetail/config/ajax.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=getApp().getConfig(),n=getApp().bridge.request,i=getApp().induction.LOGAN,a=require("./api"),o=require("../../../dpmapp/utils/page_url.js").getCurrentPageUrlWithArgs,r=require("./constant"),c=(r.DEFAULT_TITLE,r.SORT_TYPE),d=r.PAGE_SIZE,s=r.CLIENT_TYPE,u=r.BUSSI_ID,g=(r.BAIDU_SENCE,r.LX_BID),p=r.UTM,l=require("./utils"),f=l.reportLog,E=l.relatedContenFormat,T=l.imgHandle,m=function r(c,d){var l=c.userLng,m=c.userLat,O=c.cityId,h=c.data,I=h.noteId,D=h.feedType,L=h.renderMode,N=h.scene,A="/"+o(),_={mainId:I,feedType:D,renderMode:L,userLng:l,userLat:m,cityId:O,clientType:s,mtsiReferrer:encodeURIComponent(A)};i.log("[NOTE_DETAIL]获取内容详情: ".concat(JSON.stringify(_))),console.log("[NOTE_DETAIL]获取内容详情: ".concat(JSON.stringify(_)));var y=encodeURIComponent(getApp().induction.ROHR.r(_));_._token=y;var S=t.DOMAIN+a.GET_FEED_INFO;return new Promise((function(t,a){n({url:S,data:_,method:"post"}).then((function(n){i.log("[NOTE_DETAIL]内容详情返回结果: ".concat(JSON.stringify(n))),i.log("[NOTE_DETAIL]内容详情请求次数: ".concat(c.data.tokenErrorNum));var a=n&&n.data&&n.data.result,o=null;if(a&&200===a.code&&a.data){var s=a.data,l=s.feedUser,f=s.feedRelevantList,m=s.feedPicList,O=s.feedVideoList,h=s.contentTopicList,A=s.navigationBarTitleText,_=s.launchAppUrl,y=s.hasApp,S=s.isShowDeleteBtn,v=[],w=!1,U=l&&l.userId,P=!1;if(f&&f.length&&(v=f.map((function(e){return getApp().induction.LX.moduleView(g.pageBid_related_content_view,{custom:{bussi_id:u[D]||0,content_id:I,mention_id:e.itemType,item_id:e.itemId}}),E(e)})),P=36===f[0].itemType),h&&h.length&&getApp().induction.LX.moduleView(g.pageBid_topic_view,{custom:{bussi_id:u[D]||0,content_id:I}}),A){wx.setNavigationBarTitle({title:A})}if(n&&n.data&&n.data.loginUser&&n.data.loginUser.userId)(o=n.data.loginUser).userId===U&&(w=!0),d||(n.data.loginEnsure=!0);var M=p.go_to_app,C=_+"&utm=".concat(M);c.setData({detail:s,imgList:T(m,O),poiList:v,isMajor:w,isShowDeleteBtn:S,feedUserId:U,loginUser:o,hasApp:1036===N&&y,launchAppUrl:_||"dianping://feeddetail?type=".concat(D,"&mainid=").concat(I,"&styletype=").concat(L,"&commentstickytop=0&comment=0"),quickNavLaunchAppUrl:C||"dianping://feeddetail?type=".concat(D,"&mainid=").concat(I,"&styletype=").concat(L,"&commentstickytop=0&comment=0&utm=").concat(M),isSPU:P,isShowLiveWindow:s.feedUser&&s.feedUser.livingUrl&&s.feedUser.livingUrl.length>0,isHideShare:!1===s.shareStatus},(function(){getApp().induction.OWL.pageSpeed.addFirstContentfulPaint("detailInfo")}))}else{if(a&&(502===a.code||501===a.code||504===a.code))return void c.setData({isError:!0,isDel:!0,exceptionDetail:{iconType:"3",description:504===a.code?a.msg:"这条内容被删除了～"}});if(!(a&&419===a.code&&c.data.tokenErrorNum<3))return void c.setData({isError:!0,exceptionDetail:{iconType:"3",description:"哎呀，页面加载失败了"}});i.log("[NOTE_DETAIL]内容详情 419"),c.setData({tokenErrorNum:c.data.tokenErrorNum+1}),getApp().bridge.login(!1).then((function(e){e&&e.token?r(c,d):(i.log("[NOTE_DETAIL]内容详情 未获取到token res = ".concat(e)),getApp().navigation.redirectTo({url:"/pages/home/home"}))})).catch((function(e){i.log("[NOTE_DETAIL]内容详情 login失败 ".concat(e)),getApp().navigation.redirectTo({url:"/pages/home/home"})}))}d||o&&o.userId||getApp().bridge.login().then((function(i){t(e(e({},n&&n.data),{},{r:i}))})),t(n&&n.data)})).catch((function(e){var t="[NOTE_DETAIL]内容详情返回结果catch: ".concat(JSON.stringify(e));f(t),a(new Error(e))}))}))};module.exports={getDetail:m,getComment:function(e){var r=e.userLng,u=e.userLat,g=e.cityId,p=e.cx,l=e.pageNum,E=e.data,T=E.noteId,m=E.feedType,O=E.renderMode,h=e.data.replyList,I="/"+o(),D={mainId:T,feedType:m,sortType:c,start:(l-1)*d,limit:d,userLng:r,userLat:u,cityId:g,clientType:s,cx:p,mtsiReferrer:encodeURIComponent(I),displayPattern:O};i.log("[NOTE_DETAIL]获取内容回应: ".concat(JSON.stringify(D))),e.setData({isLoading:!0});var L=encodeURIComponent(getApp().induction.ROHR.r(D));D._token=L;var N=t.DOMAIN+a.COMMENT;return new Promise((function(t,a){n({url:N,data:D}).then((function(n){i.log("[NOTE_DETAIL]内容回应返回结果: ".concat(JSON.stringify(n)));var a=n&&n.data&&n.data.result;if(a&&a.records&&a.records.length){var o=a.records,r=a.totalCount,c=a.isEnd;e.setData({replyList:h.slice().concat(o),replyTotalCount:r,isEnd:c,isLoading:!1})}else e.setData({isEnd:!0,isLoading:!1,isShowComment:!0});t(n&&n.data)})).catch((function(t){var n="[NOTE_DETAIL]获取评论详情catch: ".concat(JSON.stringify(t));f(n),e.setData({isLoading:!1}),a(new Error(n))}))}))},switchIsSendFlower:function(e,o,r,c,d){i.log("[NOTE_DETAIL]点赞内容参数: ".concat(e,", ").concat(o,", ").concat(r,", ").concat(c));var s=!0;if(s)return s=!1,new Promise((function(i,u){n({url:t.DOMAIN+a.DO_NOTE_LIKE,method:"POST",data:{mainId:r,bizType:e,originUserId:c,cx:d.cx,isAddLike:o.toString()}}).then((function(e){s=!0,e&&e.data&&201===e.data.code?getApp().bridge.login().then((function(e){i(e)})):i(e&&e.data)})).catch((function(e){s=!0,u(new Error(JSON.stringify(e)))}))}))},switchIsSendFollow:function(e,i){return new Promise((function(o,r){var c=t.DOMAIN+(i?a.DO_USER_UNFOLLOW:a.DO_USER_FOLLOW);n({url:c,data:e}).then((function(e){e&&e.data&&401===e.data.code?getApp().bridge.login().then((function(e){o(e)})):o(e&&e.data)})).catch((function(e){r(new Error(JSON.stringify(e)))}))}))},deleteNote:function(e){return new Promise((function(i,o){n({url:t.DOMAIN+a.DO_DELETE_NOTE,method:"POST",data:e}).then((function(e){e&&e.data&&401===e.data.code?getApp().bridge.login().then((function(e){i(e)})):i(e)})).catch((function(e){var t="[feed-user]删除笔记catch======>: ".concat(JSON.stringify(e));f(t),o(new Error(t))}))}))},deleteNoteNew:function(e){return new Promise((function(i,o){n({url:t.DOMAIN+a.DO_DELETE_NOTE_NEW,method:"POST",data:e}).then((function(e){e&&e.data&&401===e.data.code?getApp().bridge.login().then((function(e){i(e)})):i(e)})).catch((function(e){var t="[feed-user]删除笔记catch======>: ".concat(JSON.stringify(e));f(t),o(new Error(t))}))}))},addComment:function(e){return new Promise((function(i,o){n({url:t.DOMAIN+a.DO_ADD_COMMENT,method:"POST",data:e}).then((function(e){e&&e.data&&201===e.data.code?getApp().bridge.login().then((function(e){i(e)})):i(e)})).catch((function(e){var t="[mask-input]发送回应err: ".concat(JSON.stringify(e));f(t),o(new Error(t))}))}))},deleteComment:function(e){return new Promise((function(i,o){n({url:t.DOMAIN+a.DO_DELETE_COMMENT,method:"POST",data:e}).then((function(e){e&&e.data&&201===e.data.code?getApp().bridge.login().then((function(e){i(e)})):i(e)})).catch((function(e){var t="[feed-reply]删除回复err: ".concat(JSON.stringify(e));f(t),o(new Error(t))}))}))},deleteTag:function(e){return new Promise((function(i,o){n({url:t.DOMAIN+a.DO_DELETE_TAG,data:e,method:"POST"}).then((function(e){i(e)})).catch((function(e){o(e)}))}))},updateLogin:function(e,t){var n=e.data.loginUser;return new Promise((function(i,a){!t&&n&&n.userId?n&&n.userId&&i(n):getApp().bridge.login().then((function(){m(e,!1).then((function(e){i(e)})).catch((function(e){a(e)}))})).catch((function(e){var t="[NOTE_DETAIL(utils)]登陆失败err: ".concat(JSON.stringify(e));f(t),a(new Error(t))}))}))},reportGroupId:function(e){var i=e.data,o=i.noteId,r=i.loginUser,c={reviewId:o,groupId:i.groupId,clickTime:(new Date).getTime(),clickUserid:r&&r.userId,clickOpenid:getApp().bridge.getIdSync()};return new Promise((function(e,i){n({url:t.DOMAIN+a.REPORT_WXMESSAGE,data:c,method:"POST"}).then((function(t){e(t)})).catch((function(e){i(e)}))}))},getDpFeeds:function(e){var o=e.userLng,r=e.userLat,c=e.cityId,u=e.feedsPageNum,g=e.data,p={mainId:g.noteId,feedType:g.feedType,start:(u-1)*d,limit:d,userLng:o,userLat:r,cityId:c,openId:getApp().bridge.getIdSync(),clientType:s};i.log("[NOTE_DETAIL]获取内容相关推荐: ".concat(JSON.stringify(p))),e.setData({isFeedsLoading:!0});var l=encodeURIComponent(getApp().induction.ROHR.r(p));p._token=l;var E=t.DOMAIN+a.GET_FEEDS;return new Promise((function(t,a){n({url:E,data:p}).then((function(n){i.log("[NOTE_DETAIL]内容相关推荐返回结果: ".concat(JSON.stringify(n)));var a=n.data.result;if(a&&a.feedsList&&a.feedsList.length>0){var o=a.feedsList,r=a.totalNum,c=a.isEnd;e.setData({feedsList:o,feedsTotalCount:r,isFeedsEnd:c,refresh:1===u,isFeedsLoading:!1})}else e.setData({isFeedsEnd:!0,isFeedsLoading:!1,refresh:!1});t(n&&n.data)})).catch((function(t){var n="[NOTE_DETAIL]获取评论相关推荐catch: ".concat(JSON.stringify(t));e.setData({isFeedsLoading:!1,refresh:!1}),f(n),a(new Error(n))}))}))},getPopData:function(e,a){var o=e.cityId;i.log("[NOTE_DETAIL]获取引导app下载信息");var r={type:a,cityId:o};return new Promise((function(i,a){n({url:t.DOMAIN+"/wxmapi/bonus/download",data:r}).then((function(t){if(t&&t.data&&200===t.data.code&&t.data.popData){var n=t&&t.data&&t.data.popData;n.showBig=!0,n.needPop=!0;var a=n.jumpurl,o=a.indexOf("&utm_source"),r=a.substring(o);n.jumpurl=e.data.launchAppUrl+r,e.setData({popData:n})}i(t&&t.data)})).catch((function(e){var t="[NOTE_DETAIL]获取引导app下载信息catch: ".concat(JSON.stringify(e));f(t),a(new Error(t))}))}))}}; 
 			}); 
		define("packages/notedetail/config/api.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";module.exports={COMMENT:"/ugc/paginateDpFeedReply",GET_FEED_INFO:"/ugc/getDpFeedInfo",DO_NOTE_LIKE:"/ugc/flower/switchIsSendFlower",DO_ADD_COMMENT:"/ugc/comment/addComment",DO_DELETE_COMMENT:"/ugc/comment/deleteComment",DO_USER_FOLLOW:"/ugc/mine/addFollow",DO_USER_UNFOLLOW:"/ugc/mine/cancelAttention",DO_DELETE_NOTE:"/ugc/note/deleteNote",DO_DELETE_NOTE_NEW:"/ugc/note/deleteNoteNew",DO_DELETE_TAG:"/ugc/extraTag/deleteTag",REPORT_WXMESSAGE:"/ugc/reportWxMessage",GET_FEEDS:"/ugc/getDpFeeds"}; 
 			}); 
		define("packages/notedetail/config/constant.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";module.exports={DEFAULT_TITLE:"大众点评",DEFAULT_BIZTYPE:110,DEFAULT_FEEDTYPE:0,DEFALUT_RENDERMODE:0,DEFAULT_CITYID:1,CLIENT_TYPE:"2",QUICK_POSITION:{bottom:330},SORT_TYPE:1,DEFAULT_PAGE:1,PAGE_SIZE:10,BAIDU_SENCE:10910015,DEFAULT_PLACEHOLDER:"快来写下你的评论吧~",PATH:"/packages/notedetail/pages/index/index",PERSONAL_PATH:"/packages/user/pages/personal/personal",DEFAULT_USER_PIC:"https://p0.meituan.net/dpgroup/4fea51796f2e1ab8e5e363589264f1841884.png",EMPTY_COMMNET_PIC:"https://p0.meituan.net/dpgroup/8927e4f606e22f68e9a05d14518c413923185.png",DEFAULT_SHARE_PIC:"http://p0.meituan.net/scarlett/280880d1f8356d238e1ad35e704884fa678658.png",STORAGE_REVIEW_LIST:"dp_review_list",LX_BID:{pageCid:"feeddetail_content",pageBid_related_content_view:"feeddetail_content_mention_view",pageBid_related_content_click:"feeddetail_content_mention_tap",pageBid_topic_view:"feeddetail_content_topic_view",pageBid_topic_click:"feeddetail_content_topic_tap",pageBid_pic_view:"b_feeddetail_content_pic_mv",pageBid_pic_click:"feeddetail_content_pic_tap",pageBid_video_view:"b_feeddetail_content_video_mv",pageBid_video_click:"feeddetail_content_video_tap",pageBid_share_click:"feeddetail_content_share_tap",pageBid_full_text_view:"b_dianping_nova_5pvd50p3_mv",pageBid_full_text_click:"b_dianping_nova_5pvd50p3_mc",pageBid_more_review_view:"b_dianping_nova_76qv5m46_mv",pageBid_more_review_click:"b_dianping_nova_76qv5m46_mc",pageBid_may_alse_like_view:"b_dianping_nova_ilbrgt10_mv",pageBid_may_alse_like_click:"b_dianping_nova_ilbrgt10_mc",pageBid_yellow_bar_view:"b_dianping_nova_yellowheader_mv",pageBid_author_click:"b_dianping_nova_jr48kj4g_mc",pageBid_more_like_view:"b_dianping_nova_mtd0wijr_mv",pageBid_more_like_click:"b_dianping_nova_mtd0wijr_mc",pageBid_hongbao_view:"b_dianping_nova_3oel35ca_mv",pageBid_hongbao_click:"b_dianping_nova_3oel35ca_mc",pageBid_livedeal_view:"b_dianping_nova_feeddetail_content_livedeal_mv",pageBid_livedeal_click:"b_dianping_nova_feeddetail_content_livedeal_mc",pageBid_live_promotion_view:"b_dianping_nova_feeddetail_content_livenote_mv",pageBid_live_promotion_click:"b_dianping_nova_feeddetail_content_livenote_mc",pageBid_live_pop_view:"b_dianping_nova_7n0f27my_mv",pageBid_live_pop_cancel:"b_dianping_nova_k7azn5xn_mc",pageBid_live_pop_enter:"b_dianping_nova_gj4btpcf_mc"},BUSSI_ID:{1:4,2:0,3:6,19:0,29:5,31:2,32:7,47:972},LOG_CODE:{SELF:1,AUTHOR:2},PENDANT_MAP:{1:"must-eat-list",2:"black-pearl",3:"must-play-list",4:"must-live-list",5:"must-stroll-list",6:"must-go-list"},POP_DATA_TYPE:{moreContent:"content-comment",feeds:"content-feed",gotoApp:"quapp",fullText:"content-hide",otherSituation:"nrxqdoudi",operatingPosition:"nrxqyunyingwei"},UTM:{full_text:"feeddetail_content:b_dianping_nova_5pvd50p3:weixin:wxapp",more_review:"feeddetail_content:b_dianping_nova_76qv5m46:weixin:wxapp",may_also_like:"feeddetail_content:b_dianping_nova_ilbrgt10:weixin:wxapp",author:"feeddetail_content:b_dianping_nova_jr48kj4g:weixin:wxapp",more_like:"feeddetail_content:b_dianping_nova_mtd0wijr:weixin:wxapp",go_to_app:"feeddetail_content:b_dianping_nova_bfvb4ldx:weixin:wxapp",pic:"feeddetail_content:b_feeddetail_content_pic:weixin:wxapp",video:"feeddetail_content:b_feeddetail_content_video:weixin:wxapp"},APP_LAUNCH_CATCH:"dp_notedetail_launch_switch",PICTURE_SHAPE_ENUM:{SQUARE:1,CIRCLE:2}}; 
 			}); 
		define("packages/notedetail/config/utils.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=getApp().induction.LX,t=getApp().induction.OWL,i=getApp().induction.LOGAN,n=require("./constant.js"),r=n.PERSONAL_PATH,a=n.STORAGE_REVIEW_LIST,o=n.LX_BID,l=n.BUSSI_ID,c=n.PENDANT_MAP,s=n.PICTURE_SHAPE_ENUM,d=function(t){if(t){var n=t.noteId,r=t.feedType,a=t.detail.feedVideoList;if(a&&a.length&&a[0]){var c=a[0];i.log("[NOTE_DETAIL]预览视频参数: ".concat(n,", ").concat(c.videoId)),e.moduleClick(o.pageBid_video_click,{custom:{content_id:n,bussi_id:l[r]}}),getApp().navigation.forwardTo({url:"../video-preview/video-preview?video="+encodeURIComponent(c.playUrl)})}}};module.exports={reportLog:function(e,n,r){console.error(e,n,r),i.log(e),t.error.addError(e,n,r)},goToIndex:function(){1!==(getCurrentPages()&&getCurrentPages().length)?getApp().navigation.back():wx.switchTab({url:"/pages/index/index"})},toNumber:function(e){return e?e>=1e4?e.toFixed(0)/1e4+"万+":e:0},showToast:function(e,t,i,n){e=e||"",i=i||"none",t=t||1500,wx.showToast({title:e,icon:i,duration:t,success:function(){n&&n()}})},pageScroll:function(){setTimeout((function(){var e=wx.createSelectorQuery();e.select(".feed-block").boundingClientRect(),e.exec((function(e){var t=e[0].top;wx.pageScrollTo({scrollTop:t,duration:500})}))}),300)},getListCache:function(e){try{var t=wx.getStorageSync(a);if(t){var i=t.filter((function(t){return parseInt(t.reviewId)===parseInt(e)}));if(i&&i.length)return i[0];console.log("获取评论列表页缓存为空:")}else console.log("获取评论列表页缓存为空:")}catch(e){console.log("获取评论列表页缓存失败:",e)}},relatedContenFormat:function(e){if(!e)return null;var t,i,n,r,a,o;e.displayHits&&e.displayHits.second&&(i=(i=e.displayHits.second.reduce((function(t,i){return e[i.key]&&("plain"===i.value&&t.push(e[i.key]),"highlight"===i.value&&(n=e[i.key])),t}),[])).length>0?i.join(" "):""),e.displayHits&&e.displayHits.third&&(r=(r=e.displayHits.third.reduce((function(t,i){return e[i.key]&&("plain"===i.value&&(e[i.key].length>0?t.push(e[i.key].join(" ").replace(/,/g," ")):t.push(e[i.key])),"promotion_price"===i.value&&(a=e[i.key]),"market_price"===i.value&&(o=e[i.key])),t}),[])).length>0?r.join(" "):""),27===e.itemType&&(i=e.price?"¥".concat(e.price):"");var l=1;e.simpleLabel&&"6"===e.simpleLabel.status&&e.simpleLabel.text?l=3:e.simpleLabel&&("7"===e.simpleLabel.status||"8"===e.simpleLabel.status)&&e.simpleLabel.text&&(l=4),t={itemId:e.itemId,url:e.url,jumpUrl:e.jumpUrl,picture:e.picUrl,itemLabel:e.itemLabel,simpleLabel:e.simpleLabel,title:e.title,subtitle:e.description||i,subtitleAttach:n,star:e.star,score:e.accurateStar||"",detail:r,distance:e.distance,itemPicPendant:e.itemPicPendant,itemPicPendantBorderColor:e.itemPicPendantBorderColor,pendantWidth:e.pendantWidth,pendantHeight:e.pendantHeight,currentPrice:a,originalPrice:o,tagType:e.tagType,viewType:l,toast:e.toast,craftsmanTags:e.craftsmanTags,pictureShape:e.craftsmanTags?s.CIRCLE:s.SQUARE},e.pendantType&&(t.pendant={type:c[e.pendantType]}),(e.leftText||e.rightText)&&(t.extendInfo={type:"currentBar",content:{left:e.leftText,right:e.rightText}},t.detail=null);var d="";return-1!==t.star&&t.subtitle&&(d="maxLengthOfSubtitle"),{content:t,className:d}},goToUser:function(e){var t=e.detail;t&&getApp().navigation.forwardTo({url:"".concat(r,"?offuserId=").concat(t)})},previewVideo:d,imgHandle:function(e,t){if(!e)return[];var i=e.slice();return t&&t.length&&t.map((function(e){var t=e.width,n=e.height,r=e.cover,a={width:t,height:n,url:e.coverUrl,middlePicture:r};i.unshift(a)})),i},previewImg:function(t,n){if(n){var r=t.detail.itemIndex,a=n.imgList,c=n.noteId,s=n.feedType,u=n.detail.feedVideoList;if(i.log("[NOTE_DETAIL]预览图片"),a&&a.length){var p=a.slice();if(u&&u.length){if(p.shift(),0==r)return void d(n);r>=1&&(r-=1)}var g=p.map((function(e){return e.feedBigPicList||e.url}));e.moduleClick(o.pageBid_pic_click,{custom:{content_id:c,bussi_id:l[s]}}),wx.previewImage({current:g[r],urls:g})}}}}; 
 			}); 
		__wxRoute = 'packages/notedetail/components/body/decision-img/decision-img';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/notedetail/components/body/decision-img/decision-img.js';	define("packages/notedetail/components/body/decision-img/decision-img.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../config/constant"),t=e.LX_BID,i=e.BUSSI_ID,n=e.POP_DATA_TYPE,a=e.UTM;Component({properties:{detail:{type:Object,value:{},observer:"_detailChange"},imgList:{type:Array},canLaunchApp:{type:Boolean,value:!1},needLogin:{type:Boolean,value:!1},hasApp:{type:Boolean,value:!1},launchAppUrl:{type:String,value:""},isSPU:{type:Boolean,value:!1}},data:{popType:n.otherSituation,picUtm:a.pic},ready:function(){var e=this.data.detail;e.feedVideoList&&e.feedVideoList.length>0?getApp().induction.LX.moduleView(t.pageBid_video_view,null):e.feedPicList&&e.feedPicList.length>0&&getApp().induction.LX.moduleView(t.pageBid_pic_view,null)},methods:{onPhotoPreview:function(e){var t=e.currentTarget.dataset.itemIndex;this.triggerEvent("photoPreview",{itemIndex:t})},onVideoPreview:function(e){this.triggerEvent("videoPreview")},launchAppTap:function(e){var n=this.data.detail,a=n.mainId,o=n.feedType,d=e.currentTarget.dataset.itemIndex;n.feedVideoList&&n.feedVideoList.length&&0==d?getApp().induction.LX.moduleClick(t.pageBid_video_click,{custom:{content_id:a,bussi_id:i[o]}}):getApp().induction.LX.moduleClick(t.pageBid_pic_click,{custom:{content_id:a,bussi_id:i[o]}}),this.triggerEvent("launchtap")},launchAppSuccOrCloseCard:function(e){var t=this.data.detail,i=e.currentTarget.dataset.itemIndex;t.feedVideoList&&t.feedVideoList.length&&0==i?this.onVideoPreview():this.onPhotoPreview(e)},_detailChange:function(e){}}}); 
 			}); 	require("packages/notedetail/components/body/decision-img/decision-img.js");
 		__wxRoute = 'packages/notedetail/components/body/feed-user/feed-user';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/notedetail/components/body/feed-user/feed-user.js';	define("packages/notedetail/components/body/feed-user/feed-user.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../config/constant"),t=e.DEFAULT_USER_PIC,o=e.LX_BID,n=e.UTM,i=e.POP_DATA_TYPE,a=require("../../../config/utils"),s=a.reportLog,r=a.showToast,l=require("../../../config/ajax").deleteNoteNew;Component({properties:{detail:{type:Object,value:{},observer:"_detailChange"},bizType:{type:Number},feedType:{type:Number},isMajor:{type:Boolean,observer:"_isMajorChange"},canLaunchApp:{type:Boolean,value:!1},needLogin:{type:Boolean,value:!1},launchAppUrl:{type:String},isShareUgc:{type:Boolean,value:!1},isShowDeleteBtn:{type:Boolean,value:!1}},data:{isShowFollowBtn:!1,defaultUserPic:t,isShowPublishTag:!0,authorUtm:n.author,popType:i.otherSituation},methods:{_detailChange:function(e){if(e){var t=this.data,o=t.isMajor,n=t.feedType,i=e.anonymous,a=e.feedUser,s=e.timeStr,r=a.authorDesc;i||36===n?this.setData({isShowFollowBtn:!1}):this.setData({isShowFollowBtn:!o}),(r?r.length:0)+(s?s.length:0)>=20&&this.setData({isShowPublishTag:!1})}},_isMajorChange:function(e){e&&this.setData({isShowFollowBtn:!e})},handleFollow:function(e){this.triggerEvent("feedFollow",e)},showActionSheet:function(){var e=this;getApp().bridge.login().then((function(t){var o=e,n=e.data.detail.mainId;wx.showActionSheet({itemList:["删除"],success:function(e){0===e.tapIndex&&wx.showModal({title:"",content:"要删除这条内容吗？",success:function(e){e.confirm&&l({noteId:n}).then((function(e){e&&e.data&&e.data.result?o.triggerEvent("deleteNote",n):(r("删除失败，稍后再试",1e3),s("[feed-user]删除笔记失败=====>: ".concat(JSON.stringify(e))))})).catch((function(e){r("删除失败，稍后再试",1e3),s("[feed-user]删除笔记catch=====>: ".concat(JSON.stringify(e)))}))}})},fail:function(e){console.log(e)}})})).catch((function(e){r("登录失败，请稍后再试",3e3),s("[feed-user]showActionSheet(LoginAPI.ensure) ====>登陆失败err: ".concat(JSON.stringify(e)))}))},onTapUser:function(e){var t=e.currentTarget.dataset.userId,o=this.data.detail.feedType;t>0&&36!==o&&this.triggerEvent("tapUser",t)},launchAppTapForAuthorInfo:function(e){console.log("模块唤起点击"),getApp().induction.LX.moduleClick(o.pageBid_author_click,null),this.data.detail.feedUser.livingUrl||this.triggerEvent("launchtap")},launchAppSuccOrCloseCard:function(e){this.data.detail.feedUser.livingUrl||this.onTapUser(e)},showToast:function(e){r("请在大众点评APP查看详情")}}}); 
 			}); 	require("packages/notedetail/components/body/feed-user/feed-user.js");
 		__wxRoute = 'packages/notedetail/components/body/general-evaluation/general-evaluation';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/notedetail/components/body/general-evaluation/general-evaluation.js';	define("packages/notedetail/components/body/general-evaluation/general-evaluation.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{detail:{type:Object,value:{}},renderMode:{type:Number},isSPU:{type:Boolean}},data:{},ready:function(){},methods:{}}); 
 			}); 	require("packages/notedetail/components/body/general-evaluation/general-evaluation.js");
 		__wxRoute = 'packages/notedetail/components/body/live-poi-list/live-poi-list';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/notedetail/components/body/live-poi-list/live-poi-list.js';	define("packages/notedetail/components/body/live-poi-list/live-poi-list.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../config/constant"),t=e.LX_BID,i=e.BUSSI_ID,a=require("../../../config/utils").showToast;Component({properties:{detail:{type:Object},canLaunchApp:{type:Boolean,value:!1},needLogin:{type:Boolean,value:!1},launchAppUrl:{type:String,value:""}},ready:function(){var e=this.data.detail,a=e.feedPromotion,n=e.mainId,d=e.feedUser,o=e.feedType,r=d.userId,s={custom:{content_id:n,bussi_id:i[o],user_id:r,status:a.status||0,live_id:a.promotionId||0}};if(getApp().induction.LX.moduleView(t.pageBid_livedeal_view,s),e&&e.relevantItemCard){var u="";e.relevantItemCard.itemList&&e.relevantItemCard.itemList.length>0&&(u="展开".concat(e.relevantItemCard.itemList.length-3,"个商品")),this.setData({relevantItemCard:e.relevantItemCard,buttonText:u})}},data:{relevantItemCard:{},buttonText:"",popType:"ugc-zhibo"},methods:{launchAppTap:function(e){var a=this.data.detail,n=a.feedPromotion,d=a.mainId,o=a.feedUser,r=a.feedType,s=o.userId;getApp().induction.LX.moduleClick(t.pageBid_livedeal_click,{custom:{content_id:d,bussi_id:i[r],user_id:s||0,status:n.status||0,live_id:n.promotionId||0}})},showToast:function(e){a("请在大众点评APP查看详情")}}}); 
 			}); 	require("packages/notedetail/components/body/live-poi-list/live-poi-list.js");
 		__wxRoute = 'packages/notedetail/components/body/live-poi/live-poi';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/notedetail/components/body/live-poi/live-poi.js';	define("packages/notedetail/components/body/live-poi/live-poi.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{livePoi:{type:Object}},data:{},methods:{}}); 
 			}); 	require("packages/notedetail/components/body/live-poi/live-poi.js");
 		__wxRoute = 'packages/notedetail/components/body/live-status-card/live-status-card';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/notedetail/components/body/live-status-card/live-status-card.js';	define("packages/notedetail/components/body/live-status-card/live-status-card.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../config/constant"),t=e.LX_BID,o=e.BUSSI_ID,i=require("../../../config/utils").showToast;Component({properties:{detail:{type:Object,value:{}},canLaunchApp:{type:Boolean,value:!0},renderMode:{type:Number},launchAppUrl:{type:String,value:""},popType:{type:String,value:""}},data:{},ready:function(){var e=this.data.detail,i=e.feedPromotion,n=e.feedUser,d=e.feedType,a={custom:{content_id:e.mainId,bussi_id:o[d],user_id:n.userId||0,status:i.status||0,live_id:i.promotionId||0}};getApp().induction.LX.moduleView(t.pageBid_live_promotion_view,a)},methods:{launchAppTapForFeedPromotion:function(e){var i=this.data.detail;console.log("直播卡片模块唤起点击"),getApp().induction.LX.moduleClick(t.pageBid_live_promotion_click,{custom:{content_id:i.mainId,bussi_id:o[i.feedType],user_id:i.feedUser.userId||0,status:i.feedPromotion.status||0,live_id:i.feedPromotion.promotionId||0}})},showToast:function(e){i("请在大众点评APP查看详情")}}}); 
 			}); 	require("packages/notedetail/components/body/live-status-card/live-status-card.js");
 		__wxRoute = 'packages/notedetail/components/body/live-status-suspend/live-status-suspend';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/notedetail/components/body/live-status-suspend/live-status-suspend.js';	define("packages/notedetail/components/body/live-status-suspend/live-status-suspend.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../config/constant"),t=e.LX_BID,o=e.BUSSI_ID,i=require("../../../config/utils").showToast;Component({properties:{detail:{type:Object,value:{}},canLaunchApp:{type:Boolean,value:!0},renderMode:{type:Number},launchAppUrl:{type:String,value:""},popType:{type:String,value:""}},data:{},ready:function(){var e=this.data.detail,i=e.feedPromotion,n=e.feedUser,d=e.feedType,a={custom:{content_id:e.mainId,bussi_id:o[d],user_id:n.userId||0,status:i.status||0,live_id:i.promotionId||0}};getApp().induction.LX.moduleView(t.pageBid_live_promotion_view,a)},methods:{launchAppTapForFeedPromotion:function(e){var i=this.data.detail;console.log("直播卡片模块唤起点击"),getApp().induction.LX.moduleClick(t.pageBid_live_promotion_click,{custom:{content_id:i.mainId,bussi_id:o[i.feedType],user_id:i.feedUser.userId||0,status:i.feedPromotion.status||0,live_id:i.feedPromotion.promotionId||0}})},showToast:function(e){i("请在大众点评APP查看详情")}}}); 
 			}); 	require("packages/notedetail/components/body/live-status-suspend/live-status-suspend.js");
 		__wxRoute = 'packages/notedetail/components/body/poi/poi';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/notedetail/components/body/poi/poi.js';	define("packages/notedetail/components/body/poi/poi.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";getApp().induction.LX;var t=require("../../../config/constant"),e=t.LX_BID,a=t.BUSSI_ID,i=t.POP_DATA_TYPE;Component({properties:{renderMode:{type:Number},detail:{type:Object},poiList:{type:Array},canLaunchApp:{type:Boolean,value:!1},needLogin:{type:Boolean,value:!1},isSPU:{type:Boolean,value:!1}},data:{showMore:!1,popType:i.otherSituation},methods:{poiListShow:function(){var t=this.data.detail.feedRelevantList;this.setData({showMore:!0,poiList:t})},poiListHide:function(){var t=this.data.detail.feedRelevantList;this.setData({showMore:!1,poiList:t.slice(0,2)})},onTapContent:function(t){var i=this;console.log("onTapContent",t);var n=this.data,o=n.needLogin,r=n.canLaunchApp,p=n.detail,d=p.mainId,s=p.feedType,c=t.currentTarget.dataset&&t.currentTarget.dataset.item||t.detail&&t.detail.item,l=c.itemId,u=c.itemType;getApp().induction.LX.moduleClick(e.pageBid_related_content_click,{custom:{content_id:d,bussi_id:a[s],mention_id:u,item_id:l}}),o&&!r?getApp().bridge.login().then((function(e){e&&e.token&&i.gotoShop(t)})).catch((function(t){console.log("applaunch--登录失败")})):this.gotoShop(t)},gotoShop:function(t){var e=t.currentTarget.dataset&&t.currentTarget.dataset.item||t.detail&&t.detail.item,a=e.itemId,i=e.url,n=e.appId,o=e.envVersion,r=e.extraData,p=this.data.detail.feedRelevantList;p&&p.length>0&&(36!==p[0].itemType||i||wx.showToast({title:"请去大众点评APP查看~",icon:"none",duration:2e3}));(a||i)&&i&&(n?wx.navigateToMiniProgram({appId:n,path:i,envVersion:o,extraData:r,fail:function(t){console.log("打开失败")}}):getApp().navigation.forwardTo({url:i}))},launchAppTap:function(t){this.triggerEvent("launchtap")},ontapCurrentBar:function(t){this.triggerEvent("tapcurrentbar",t)},launchAppSuccOrCloseCard:function(t){this.gotoShop(t)}}}); 
 			}); 	require("packages/notedetail/components/body/poi/poi.js");
 		__wxRoute = 'packages/notedetail/components/body/recommend-dish/recommend-dish';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/notedetail/components/body/recommend-dish/recommend-dish.js';	define("packages/notedetail/components/body/recommend-dish/recommend-dish.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{detail:{type:Object,value:{}}},data:{},ready:function(){},methods:{onTapRecommend:function(e){}}}); 
 			}); 	require("packages/notedetail/components/body/recommend-dish/recommend-dish.js");
 		__wxRoute = 'packages/notedetail/components/body/swiper-img/swiper-img';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/notedetail/components/body/swiper-img/swiper-img.js';	define("packages/notedetail/components/body/swiper-img/swiper-img.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../../config/constant"),e=t.LX_BID,i=t.BUSSI_ID,a=t.POP_DATA_TYPE,s=t.UTM;Component({properties:{detail:{type:Object,value:{}},feedType:{type:Number},imgList:{type:Array,observer:"_imgListChange"},canLaunchApp:{type:Boolean,value:!1},needLogin:{type:Boolean,value:!1},launchAppUrl:{type:String},isShareUgc:{type:Boolean,value:!1}},data:{direction:0,swiperImgList:[],currentIndex:0,swiperHeight:0,swiperHeightGoal:0,changeHeight:!0,animation:!1,changeSwiper:!1,currentIndexListen:0,speed:0,picUtm:s.pic},ready:function(){var t=this.data.detail;t.feedVideoList&&t.feedVideoList.length>0?getApp().induction.LX.moduleView(e.pageBid_video_view,null):t.feedPicList&&t.feedPicList.length>0&&getApp().induction.LX.moduleView(e.pageBid_pic_view,null)},methods:{_imgListChange:function(t){if(t&&t.length){var e=this.data.currentIndexListen,i=t[e].height,a=t[e].width,s=this.imgShow(a,i,"swiperHeight");this.setData({swiperImgList:t,swiperHeight:s})}},imgShow:function(t,e,i){return 0==t||0==e?(this.data[i]=422,this.data[i]):(this.data[i]=t/e>=1.77?422:t/e<=.8?938:750*e/t,this.data[i])},onTouchStartFunc:function(t){var e=t.currentTarget.dataset.currentIndex,i=t.touches[0],a=i.pageX,s=i.pageY;this.data.startIndex=e,this.data.currentIndex=e;var h=this.data.swiperImgList[e],n=h.height,r=h.width;this.data.swiperHeightCurr=this.imgShow(r,n,"swiperHeightCurr"),this.data.startX=a,this.data.startY=s,this.setData({animation:!0})},onTouchMoveFunc:function(t){var e=t.touches[0],i=e.pageX,a=e.pageY,s=t.currentTarget.dataset.currentIndex,h=this.data,n=h.startX,r=h.startY,d=h.swiperImgList,g=Math.abs(i-n),o=Math.abs(a-r);if(this.data.currentIndex=s,this.data.changeHeight=!0,g<3)this.data.changeHeight=!1;else if(!(o>0)){if(i>n){if(0==s)return;this.data.direction=2;var c=d[s],p=c.height,u=c.width;this.data.swiperHeightCurr=this.imgShow(u,p,"swiperHeightCurr");var w=d[s-1],l=w.height,H=w.width;if(this.data.swiperHeightGoal=this.imgShow(H,l,"swiperHeightGoal"),l==p)return}else if(i<n){if(s==d.length-1)return;this.data.direction=1;var I=d[s],L=I.height,m=I.width;this.data.swiperHeightCurr=this.imgShow(m,L,"swiperHeightCurr");var v=d[s+1],f=v.height,x=v.width;this.data.swiperHeightGoal=this.imgShow(x,f,"swiperHeightGoal")}this.data.speed=(this.data.swiperHeightGoal-this.data.swiperHeightCurr)/15,this.data.swiperHeight=this.data.swiperHeight+this.data.speed,this.data.swiperHeightGoal>this.data.swiperHeightCurr?this.data.swiperHeight>=this.data.swiperHeightGoal&&(this.data.swiperHeight=this.data.swiperHeightGoal):this.data.swiperHeightGoal<this.data.swiperHeightCurr&&this.data.swiperHeight<=this.data.swiperHeightGoal&&(this.data.swiperHeight=this.data.swiperHeightGoal),this.setData({swiperHeight:this.data.swiperHeight})}},onTouchEndFunc:function(t){if(!this.data.changeHeight){if(this.data.changeSwiper)return;this.setData({swiperHeight:this.data.swiperHeightCurr})}if(this.data.changeSwiper){var e=this.data.swiperImgList[this.data.currentIndexListen].height,i=this.data.swiperImgList[this.data.currentIndexListen].width;if(this.data.endImgHeight=this.imgShow(i,e,"endImgHeight"),this.data.currentIndex==this.data.currentIndexListen)this.setData({swiperHeight:this.data.swiperHeightCurr,currentIndexListen:this.data.currentIndexListen});else if(Math.abs(this.data.startIndex-this.data.currentIndexListen)>1){var a=this.data.swiperImgList[this.data.currentIndexListen].height,s=this.data.swiperImgList[this.data.currentIndexListen].width;this.data.endImgHeight=this.imgShow(s,a,"endImgHeight"),this.setData({swiperHeight:this.data.endImgHeight,currentIndexListen:this.data.currentIndexListen})}else this.setData({swiperHeight:this.data.endImgHeight,currentIndexListen:this.data.currentIndexListen});this.data.changeSwiper=!1}else this.setData({swiperHeight:this.data.swiperHeightCurr});this.data.direction=0},onTouchCancelFunc:function(){this.onTouchEndFunc()},listenSwiper:function(t){this.data.changeSwiper=!0,this.data.currentIndexListen=t.detail.current,this.setData({currentIndexListen:this.data.currentIndexListen}),this.onTouchEndFunc(t)},onPhotoPreview:function(t){var e=this,i=t.currentTarget.dataset.itemIndex,a=this.data,s=a.needLogin,h=a.canLaunchApp;s&&!h?getApp().bridge.login().then((function(t){t&&t.token&&e.triggerEvent("photoPreview",{itemIndex:i})})).catch((function(t){console.log("onPhotoPreview--登录失败")})):this.triggerEvent("photoPreview",{itemIndex:i})},onVideoPreview:function(t){var e=this,i=this.data,a=i.needLogin,s=i.canLaunchApp;a&&!s?getApp().bridge.login().then((function(t){t&&t.token&&e.triggerEvent("videoPreview")})).catch((function(t){console.log("onVideoPreview--登录失败")})):this.triggerEvent("videoPreview")},launchAppTap:function(t){console.log("模块唤起点击");var a=this.data.detail,s=a.mainId,h=a.feedType,n=t.currentTarget.dataset.itemIndex;a.feedVideoList&&a.feedVideoList.length&&0==n?getApp().induction.LX.moduleClick(e.pageBid_video_click,{custom:{content_id:s,bussi_id:i[h]}}):getApp().induction.LX.moduleClick(e.pageBid_pic_click,{custom:{content_id:s,bussi_id:i[h]}}),this.triggerEvent("launchtap")},launchAppSuccOrCloseCard:function(t){var e=this.data.detail,i=t.currentTarget.dataset.itemIndex;e.feedVideoList&&e.feedVideoList.length&&0==i?this.onVideoPreview():this.onPhotoPreview(t)},launchAppError:function(t){this.triggerEvent("launchAppError",a.otherSituation)}}}); 
 			}); 	require("packages/notedetail/components/body/swiper-img/swiper-img.js");
 		__wxRoute = 'packages/notedetail/components/body/yellow-bar/yellow-bar';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/notedetail/components/body/yellow-bar/yellow-bar.js';	define("packages/notedetail/components/body/yellow-bar/yellow-bar.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../config/constant"),t=e.BUSSI_ID,d=e.LX_BID;Component({properties:{feedTip:{type:String},contentId:{type:Number},renderMode:{type:Number},feedType:{type:Number},needClose:{type:Boolean}},data:{},ready:function(){var e=this.data,n=e.feedTip,o=e.contentId,i=e.renderMode,r=e.feedType,p={custom:{content_id:o,bussi_id:t[r]||0,show_style:1===i?0:1},title:n};getApp().induction.LX.moduleView(d.pageBid_yellow_bar_view,p)},methods:{}}); 
 			}); 	require("packages/notedetail/components/body/yellow-bar/yellow-bar.js");
 		__wxRoute = 'packages/notedetail/components/command-card/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/notedetail/components/command-card/index.js';	define("packages/notedetail/components/command-card/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var a=require("../../../../compatible/lib/sparrow.js"),t=require("../../../../compatible/lib/logan.js"),i=require("../../../../compatible/config/index.js"),e="COMMAND-CARD-COMPONENT",n=getApp(),o="b_dianping_nova_7irvyyqd_mv",s="b_dianping_nova_r0jmdgal_mv",l="b_dianping_nova_r0jmdgal_mc",d="/wxmapi/bonus/download";Component({properties:{popData:{type:Object,observer:"_popDataChange"},barQuery:{type:Object}},data:{popType:"",showBig:!1,smallImgUrl:""},ready:function(){this.init()},methods:{_popDataChange:function(a){var t=a||{},i=t.smallImgUrl,e=t.showBig,n=t.cardData;i&&e&&this.setData({smallImgUrl:i,showBig:e,cardData:JSON.stringify(n)})},fetchConfig:function(s,l){var r=this,c=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};this.pageRoute=l;var g=a.geo.getCitySync();t.log("".concat(e,": 获取引导app下载信息"));var p=c||{},h=p.type,u=p.smallImgStyle,m={pageRoute:l,scene:s,type:h,cityId:g&&g.cityId},v=this.data.barQuery&&(this.data.barQuery.shopId||this.data.barQuery.shopUuid),y=this.data.barQuery&&this.data.barQuery.dealGroupId;return v&&(m.shopUuid=v),y&&(m.dealGroupId=y),getCurrentPages()&&1==getCurrentPages().length&&(m.isDirect=1),a.request.mina({url:i.DOMAIN+d,data:m}).then((function(i){if(i&&i.data&&200===i.data.code&&i.data.popData){var s=i&&i.data&&i.data.popData,l=s.lxBid||"",d=s.isActivity||"pop_activity"===s.popType||!1;if(s&&s.smallImgUrl){var c=u||s.smallImgStyle,g=s.smallImgStyle,p=s.type;console.log("fetch, ".concat(p,"红包渲染ready"));var h=!1,v=n.runtimeInfo||new(require("../../../../framework/class_define/runtime_info.js"));v.deviceModel&&-1!=v.deviceModel.indexOf("iPhone X")&&(h=!0);var y={isIpx:h,isActivity:d,smallImgStyle:c,imgText:g,type:p,cardData:JSON.stringify(s.cardData||{}),smallImgUrl:s.smallImgUrl,popData:s,bonusLxBid:l};if(d){var b=r.needPopActivity();y.bigImgUrl=m.bigImgUrl,y.link=s.link,y.showBig=b,y.cardData=JSON.stringify(s&&s.cardData)}r.setData(y,(function(){l&&a.lxmina.moduleView(r.data.showBig?o:l.mvBid,l.valLab)}))}else r.setData({showBig:!1,smallImgUrl:""}),t.log("".concat(e,":无引导app下载信息===>").concat(JSON.stringify(i.data)))}else r.setData({showBig:!1,smallImgUrl:""}),t.log("".concat(e,":无引导app下载信息===>").concat(JSON.stringify(i.data)))})).catch((function(a){r.setData({showBig:!1,smallImgUrl:""}),t.log("获取引导app下载信息err:".concat(JSON.stringify(a)))}))},onMiniTap:function(){this.data.link?(a.lxmina.moduleClick(l),a.navigation.navigateTo({url:this.data.link})):(this.setData({showBig:!0}),this.triggerEvent("noscroll"),a.lxmina.moduleView(o,this.data.bonusLxBid&&this.data.bonusLxBid.valLab)),this.data.bonusLxBid&&this.data.bonusLxBid.mcBid&&a.lxmina.moduleClick(this.data.bonusLxBid.mcBid,this.data.bonusLxBid.valLab)},onActivityTap:function(){this.data.link&&a.navigation.navigateTo({url:this.data.link}),this.setData({showBig:!1}),this.triggerEvent("close"),a.lxmina.moduleClick("b_dianping_nova_7irvyyqd_mc",this.data.bonusLxBid&&this.data.bonusLxBid.valLab||"")},needPopRedPocket:function(t){var i=!1;if(t){var e=a.cache.getStorageSync("dp_wallet_day");if(!e)return this.updateWalletPopDayCache(),!0;var n=(new Date).getTime();(i=this.calcPop(n,e))&&this.updateWalletPopDayCache()}return i},updateWalletPopDayCache:function(){var t=Date.now();a.cache.setStorage("dp_wallet_day",t)},onCloseTap:function(t){console.log("<command-card> closeBtnTap",t),this.setData({showBig:!1}),this.triggerEvent("close",t),this.triggerEvent("closeBtnTap",t),a.lxmina.moduleClick("b_dianping_nova_y3lf4rqx_mc",this.data.bonusLxBid&&this.data.bonusLxBid.valLab),this.data.bonusLxBid&&a.lxmina.moduleView(this.data.bonusLxBid.mvBid,this.data.bonusLxBid&&this.data.bonusLxBid.valLab)},cardBtnTap:function(t){console.log("<command-card> cardBtnTap",t),this.setData({showBig:!1}),wx.setClipboardData({data:this.data.popData.commandText}),this.triggerEvent("close",t),this.triggerEvent("cardBtnTap",t),a.lxmina.moduleClick("b_dianping_nova_7irvyyqd_mc",{activity_id:this.data.popData.activityId})},calcPop:function(a,t){return parseInt((a-t)/864e5)-2>0},needPopActivity:function(){var t,i=a.cache.getStorageSync("dp_index_activity_pop_day");if(!i)return this.updateActivityPopDayCache(),this.triggerEvent("noscroll"),!0;var e=(new Date).getTime();return(t=this.calcAcPop(e,i))&&(this.updateActivityPopDayCache(),this.triggerEvent("noscroll")),t},handleContact:function(){this.setData({showBig:!1}),console.log("hongbao 携带card信息",this.data.cardData),this.triggerEvent("close"),a.lxmina.moduleClick("b_dianping_nova_7irvyyqd_mc",this.data.bonusLxBid&&this.data.bonusLxBid.valLab)},updateActivityPopDayCache:function(){var t=Date.now();a.cache.setStorage("dp_index_activity_pop_day",t)},calcAcPop:function(a,t){return parseInt((a-t)/864e5)>0},init:function(){var i=this,e=getApp().bridge.getShowOptions()&&getApp().bridge.getShowOptions().scene?parseInt(getApp().bridge.getShowOptions().scene):null,n=a.pageUtil.getCurrentPage()&&a.pageUtil.getCurrentPage().__route__;a.login.niceToHave().then((function(){i.pageRoute=n;var t=i.data.popData||{},l=t.smallImgUrl,d=t.showBig,r=t.type,c=t.imgText,g=t.cardData,p=t.smallImgStyle,h=t.button_content;if(l){var u=i.data.popData&&i.data.popData.needPop||i.needPopRedPocket(d);console.log("".concat(r,"红包渲染ready")),i.setData({type:r,imgText:c,cardData:JSON.stringify(g),showBig:u,smallImgUrl:l,smallImgStyle:p},(function(){a.lxmina.moduleView(o,{activity_id:i.data.popData.activityId})}))}else i.fetchConfig(e,n,i.data.popData);h&&-1!==h.indexOf("only-nav")&&i.setData({link:i.data.popData.link},(function(){a.lxmina.moduleView(s)}))})).catch((function(a){i.fetchConfig(e,n),t.log("静默登录失败"+JSON.stringify(a))}))}}}); 
 			}); 	require("packages/notedetail/components/command-card/index.js");
 		__wxRoute = 'packages/notedetail/components/feed-reply/feed-reply';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/notedetail/components/feed-reply/feed-reply.js';	define("packages/notedetail/components/feed-reply/feed-reply.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../config/utils"),t=e.reportLog,i=e.showToast,n=require("../../config/constant"),a=n.DEFAULT_USER_PIC,r=n.EMPTY_COMMNET_PIC,o=n.LOG_CODE,p=n.LX_BID,l=n.POP_DATA_TYPE,s=n.UTM,c=require("../../config/ajax").deleteComment;getApp();Component({properties:{detail:{type:Object,value:{}},loginUser:{type:Object},replyTotalCount:{type:Number},replyList:{type:Array,observer:"_replyListChange"},bizType:{type:Number},canLaunchApp:{type:Boolean,value:!1},needLogin:{type:Boolean,value:!1},isShareUgc:{type:Boolean,value:!1},launchAppUrl:{type:String,value:""}},data:{defaultUserPic:a,emptyReplyPic:r,gotoSeeAllReviewImgUrl:"http://p0.meituan.net/scarlett/b79d6619c4699cd149133093ea23b0ed340.png",showReplyList:[],moreReviewUtm:s.more_review,popType:l.moreContent},ready:function(){var e=this.data,t=e.isShareUgc,i=e.replyTotalCount;t&&i>3&&getApp().induction.LX.moduleView(p.pageBid_more_review_view,null)},methods:{onTapAddReply:function(){this.triggerEvent("tapReply")},onTapReplyLike:function(e){var t=e.currentTarget.dataset,i=t.item,n=t.index;this.triggerEvent("tapLikeReply",{index:n,item:i})},onTapReply:function(e){var t=e.currentTarget.dataset,i=t.item,n=t.index,a=this.data.loginUser,r=i.isFeedAuthor,o=i.fromUser;r||o.userId===(a&&a.userId)?this.showCommentSheet({item:i,index:n}):this.triggerEvent("tapReplyReply",{item:i,index:n,replyList:this.data.replyList,replyTotalCount:this.data.replyTotalCount})},showCommentSheet:function(e){var n=this,a=e.item,r=e.index,p=a.feedReplyId;wx.showActionSheet({itemList:["删除"],success:function(e){0===e.tapIndex&&getApp().bridge.getFingerprint().then((function(e){var t={replyId:p,bizType:n.data.bizType,logCode:o.SELF,cx:e};c(t).then((function(e){if(e&&e.data&&e.data.data&&e.data.data.result){n.data.replyList.splice(r,1);var t=n.data.replyList;n.triggerEvent("tapReplyDelete",{replyList:t,replyTotalCount:n.data.replyTotalCount-1})}else i("删除回复失败",1e3)})).catch((function(e){i("删除回复失败",1e3),console.log(e)}))})).catch((function(e){t("[NOTE_DETAIL-deleteComment]获取诚信err: ".concat(JSON.stringify(e)))}))},fail:function(e){console.log(e)}})},onTapUser:function(e){var t=e.currentTarget.dataset.userId;t>0&&this.triggerEvent("tapUser",t)},launchAppError:function(e){console.log("模块唤起app失败:"+JSON.stringify(e))},launchAppTap:function(){console.log("模块唤起点击"),this.triggerEvent("launchtap")},launchAppTapAll:function(){console.log("模块唤起点击"),getApp().induction.LX.moduleClick(p.pageBid_more_review_click,null)},_replyListChange:function(){var e;e=this.data.replyList,this.setData({showReplyList:e})}}}); 
 			}); 	require("packages/notedetail/components/feed-reply/feed-reply.js");
 		__wxRoute = 'packages/notedetail/components/footer-bar/footer-bar';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/notedetail/components/footer-bar/footer-bar.js';	define("packages/notedetail/components/footer-bar/footer-bar.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{detail:{type:Object,value:{}},replyTotalCount:{type:Number},isIphoneX:{type:Boolean},isHideShare:{type:Boolean},isError:{type:Boolean}},data:{},methods:{onTapLike:function(){this.triggerEvent("tapLikeNote")},onTapReply:function(){this.triggerEvent("tapReply")}}}); 
 			}); 	require("packages/notedetail/components/footer-bar/footer-bar.js");
 		__wxRoute = 'packages/notedetail/components/full-text/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/notedetail/components/full-text/index.js';	define("packages/notedetail/components/full-text/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{content:{type:Object},canLaunchApp:{type:Boolean,value:!1},needLogin:{type:Boolean,value:!1},msource:{type:String,value:""},popDataType:{type:String,value:""}},data:{imgUrl:"http://p0.meituan.net/scarlett/efe4d7187ced0eac2733db867c050e47416.png"},ready:function(){var e=wx.createSelectorQuery();e.select(".content-wrapper >>> .full-text").fields({size:!0,computedStyle:["lineHeight","fontSize"]});var t=this;e.exec((function(e){var n=e[0],a=n.width,o=n.lineHeight,l=n.fontSize,r=0,i=Math.floor(a/parseInt(l)),c=0;t.data.content&&t.data.content.children&&t.data.content.children.length&&t.data.content.children.forEach((function(e){"text"===e.type?(r+=e.text.length,c+=Math.floor(r/i),r-=Math.floor(r/i)*i):"node"===e.type&&"br"!==e.name?(r+=1,c+=Math.floor(r/i),r-=Math.floor(r/i)*i):"node"===e.type&&"br"===e.name&&(c+=1,r=0)}));var p=!1,h="100%",d=0;c>8&&(p=!0,h=8*parseInt(o),d=4*parseInt(o)+10,t.triggerEvent("lxModuleView")),t.setData({isShowFullText:p,richTextHeight:h,fullTextTop:d})}))},methods:{onTapViewAll:function(){this.triggerEvent("lxModuleClick"),this.setData({isShowFullText:!1,richTextHeight:"100%",fullTextTop:0})}}}); 
 			}); 	require("packages/notedetail/components/full-text/index.js");
 		__wxRoute = 'packages/notedetail/components/like-wrap/like-wrap';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/notedetail/components/like-wrap/like-wrap.js';	define("packages/notedetail/components/like-wrap/like-wrap.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../config/constant"),t=e.DEFAULT_USER_PIC,a=e.LX_BID,i=e.UTM,n=e.POP_DATA_TYPE,o=getApp().induction.LX;Component({properties:{detail:{type:Object,value:null},canLaunchApp:{type:Boolean,value:!1},needLogin:{type:Boolean,value:!1},feedType:{type:Number},scene:{type:Number},launchAppUrl:{type:String},isShareUgc:{type:Boolean,value:!1}},data:{defaultUserPic:t,showAll:!1,moreLikeLaunchAppUrl:"",authorUtm:i.author,moreLikeUtm:i.more_like,popType:n.otherSituation},ready:function(){var e=this.data,t=e.scene,i=e.detail;if(1036===t){var n="dianping://picassobox?picassoid=".concat(encodeURIComponent("SocialInterface/src/FavourList/FavourListVC-bundle.js"),"&mainid=").concat(this.data.detail.mainId,"&feedtype=").concat(this.data.feedType);this.setData({moreLikeLaunchAppUrl:n})}i&&i.likeUserList&&i.likeUserList.length>=7&&o.moduleView(a.pageBid_more_like_view,null)},methods:{onTapLike:function(){this.triggerEvent("tapLikeNote")},onTapMoreUser:function(){o.moduleClick(a.pageBid_more_like_click,null),this.setData({showAll:!0})},onTapUser:function(e){var t=e.currentTarget.dataset.userId;t>0&&this.triggerEvent("tapUser",t)},launchAppTap:function(e){o.moduleClick(a.pageBid_author_click,null),console.log("模块唤起点击"),this.triggerEvent("launchtap")},launchAppTapOnMoreUser:function(){console.log("模块唤起点击"),o.moduleClick(a.pageBid_more_like_click,null),this.triggerEvent("launchtap")},launchAppSuccOrCloseCardForUser:function(e){this.onTapUser(e)},launchAppSuccOrCloseCardForMoreUser:function(){this.onTapMoreUser()}}}); 
 			}); 	require("packages/notedetail/components/like-wrap/like-wrap.js");
 		__wxRoute = 'packages/notedetail/components/live-pop-guide/live-pop-guide';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/notedetail/components/live-pop-guide/live-pop-guide.js';	define("packages/notedetail/components/live-pop-guide/live-pop-guide.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../config/constant"),t=e.BUSSI_ID,i=e.LX_BID;Component({properties:{detail:{type:Object,value:{}},canLaunchApp:{type:Boolean,value:!0},renderMode:{type:Number},launchAppUrl:{type:String,value:""},popType:{type:String,value:""}},data:{},ready:function(){var e=this.data.detail,o=e.feedPromotion,d=e.feedUser,n=e.feedType,s={custom:{content_id:e.mainId,bussi_id:t[n],user_id:d.userId||0,status:o.status||0,live_id:o.promotionId||0}};getApp().induction.LX.moduleView(i.pageBid_live_pop_view,s)},methods:{onCloseTap:function(){var e=this.data.detail;getApp().induction.LX.moduleClick(i.pageBid_live_pop_cancel,{custom:{content_id:e.mainId,bussi_id:t[e.feedType],user_id:e.feedUser.userId||0,status:e.feedPromotion.status||0,live_id:e.feedPromotion.promotionId||0}}),this.triggerEvent("setLiveWindow")},launchAppTapForLivePop:function(){var e=this.data.detail;getApp().induction.LX.moduleClick(i.pageBid_live_pop_enter,{custom:{content_id:e.mainId,bussi_id:t[e.feedType],user_id:e.feedUser.userId||0,status:e.feedPromotion.status||0,live_id:e.feedPromotion.promotionId||0}}),this.triggerEvent("setLiveWindow")}}}); 
 			}); 	require("packages/notedetail/components/live-pop-guide/live-pop-guide.js");
 		__wxRoute = 'packages/notedetail/components/loading-icon/loading-icon';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/notedetail/components/loading-icon/loading-icon.js';	define("packages/notedetail/components/loading-icon/loading-icon.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{isLoading:{type:Boolean,value:!1},isEnd:{type:Boolean,value:!1},msg:{type:String,value:""}},externalClasses:["my-class"]}); 
 			}); 	require("packages/notedetail/components/loading-icon/loading-icon.js");
 		__wxRoute = 'packages/notedetail/components/mask-input/mask-input';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/notedetail/components/mask-input/mask-input.js';	define("packages/notedetail/components/mask-input/mask-input.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../config/utils"),t=e.reportLog,a=e.showToast,n=require("../../config/ajax").addComment,o=require("../../config/constant").DEFAULT_USER_PIC;getApp();Component({properties:{detail:{type:Object},loginUser:{type:Object},bizType:{type:Number},showTextArea:{type:Boolean},replyStatus:{type:Number},feedReplyId:{type:Number},feedReplyUserId:{type:Number},feedReplyUserName:{type:String},feedReplyContent:{type:String},placeholderText:{type:String},focus:{type:Boolean}},data:{textContent:""},methods:{onTapCloseMask:function(e){"mask"===e.target.id&&this.reloadInput()},onInput:function(e){this.updateInputValue(e.detail.value)},updateInputValue:function(e){this.setData({textContent:e})},onTapCancel:function(){this.reloadInput()},onTapConfirm:function(e){var o=this;e&&e.detail&&e.detail.value&&this.updateInputValue(e.detail.value);var r=this.data.textContent;this.submitLock||(this.submitLock=!0,this.checkInputContent()?getApp().bridge.getFingerprint().then((function(e){o.cx=e;var t=o.data.detail.feedUser,i=o.data.detail.mainId,d={bizType:o.data.bizType,mainId:i,originUserId:t.userId||0,followId:2===o.data.replyStatus&&o.data.feedReplyId||0,followUserId:2===o.data.replyStatus&&o.data.feedReplyUserId||0,replyBody:o.data.textContent,cx:o.cx,wxUnionId:getApp().userData.wxmpEncryptedOpenId||""};n(d).then((function(e){if(e&&e.data&&200===e.data.code){var t=((e.data||{}).data||{}).replyId;1===o.data.replyStatus&&o.sendNoteComment(t,r),2===o.data.replyStatus&&o.sendReplyComment(t,r)}else o.setData({textContent:""}),a("添加评论失败",1e3);o.submitLock=!1})).catch((function(e){console.log(e),o.setData({textContent:""}),a("添加评论失败",1e3),o.submitLock=!1}))})).catch((function(e){t("[mask-input-TapConfirm]获取诚信err: ".concat(JSON.stringify(e))),o.submitLock=!1})):this.submitLock=!1)},sendNoteComment:function(e,t){var a=this.data.loginUser,n={};a&&a.level&&(n.type=a.level.level,n.imgUrl=a.level.roundUrl54x28);var r={replyTime:"刚刚",content:{node:"root",children:[{type:"text",text:t}]},isLike:!1,likeCount:0,feedReplyId:e,fromUser:{avatar:a&&a.userFace||o,nickName:a&&a.userNickName,userId:a&&a.userId,userType:1,level:n},toUser:null,feedType:this.data.feedType};this.reloadInput(),this.triggerEvent("tapSendReply",{replyObj:r})},sendReplyComment:function(e,t){var a=this.data.loginUser,n={};a&&a.level&&(n.type=a.level.level,n.imgUrl=a.level.roundUrl54x28);var r={replyTime:"刚刚",content:{node:"root",children:[{type:"text",text:t}]},isLike:!1,likeCount:0,feedReplyId:e,feedType:this.data.feedType,fromUser:{avatar:a&&a.userFace||o,nickName:a&&a.userNickName,userId:a&&a.userId,userType:1,level:n},quotation:{node:"root",children:this.data.feedReplyContent&&JSON.parse(this.data.feedReplyContent)},toUser:{nickName:this.data.feedReplyUserName,userType:1}};this.reloadInput(),this.triggerEvent("tapSendReply",{replyObj:r})},checkInputContent:function(){return!/^[\s]*$/.test(this.data.textContent)||(a("输入评论不能为空",2e3),!1)},reloadInput:function(){this.setData({focus:!1,showTextArea:!1,textContent:""})},myCatchTouch:function(){}}}); 
 			}); 	require("packages/notedetail/components/mask-input/mask-input.js");
 		__wxRoute = 'packages/notedetail/components/seed-ui-components-weapp/seed-goods-information/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/notedetail/components/seed-ui-components-weapp/seed-goods-information/index.js';	define("packages/notedetail/components/seed-ui-components-weapp/seed-goods-information/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{infoList:{type:Array}},data:{},ready:function(){},methods:{}}); 
 			}); 	require("packages/notedetail/components/seed-ui-components-weapp/seed-goods-information/index.js");
 		__wxRoute = 'packages/notedetail/components/seed-ui-components-weapp/seed-icon/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/notedetail/components/seed-ui-components-weapp/seed-icon/index.js';	define("packages/notedetail/components/seed-ui-components-weapp/seed-icon/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{name:{type:String},type:{type:String},size:{type:String},selected:{type:Boolean}},data:{},ready:function(){},methods:{}}); 
 			}); 	require("packages/notedetail/components/seed-ui-components-weapp/seed-icon/index.js");
 		__wxRoute = 'packages/notedetail/components/seed-ui-components-weapp/seed-related-content/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/notedetail/components/seed-ui-components-weapp/seed-related-content/index.js';	define("packages/notedetail/components/seed-ui-components-weapp/seed-related-content/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({options:{multipleSlots:!0},properties:{viewType:{type:Number},content:{type:Object},canLaunchApp:{type:Boolean,value:!1},className:{type:String},popType:{type:String,value:""}},data:{labelColorMap:{1:"primary",2:"disabled"}},ready:function(){var t,e=this.data.viewType;t=3===e?"http://p0.meituan.net/scarlett/0bf394cd7be23d1b91e3a8c1ccaddda0258.png":4===e?"http://p0.meituan.net/scarlett/1737d2600bb03433964a02ab9a2533c4836.png":"http://p1.meituan.net/scarlett/822cc67210869c3203025dc1ff91cf7c1982.png",this.setData({reviewPic:t})},methods:{onTapContent:function(t){this.isShopException()||this.triggerEvent("tapConent",t)},isShopException:function(){var t=this.data.content,e=t.simpleLabel,n=t.itemLabel,a=t.toast;if(e&&e.status){if(a){var i=a.replace(/\s+/g,"");i=(i=(i=i.replace("<div>","")).replace("</div>","")).replace("<br/>","\r\n"),wx.showToast({title:i,icon:"none"})}else{if(!(a||"6"!==e.status&&"7"!==e.status))return!1;wx.showToast({title:"商家暂时无法访问",icon:"none"})}return!0}return!(!n||"2"!==n.picColor)&&(wx.showToast({title:"商家暂时无法访问",icon:"none"}),!0)},onTapPicture:function(t){this.isShopException()||this.triggerEvent("tapPicture",t)},onTapButton:function(t){this.triggerEvent("tapButton",t)},onTapAdditional:function(t){this.triggerEvent("tapAdditional",t)},onTapCurrentBar:function(t){this.triggerEvent("tapCurrentBar",t)},launchAppTap:function(){console.log("模块唤起点击"),this.triggerEvent("launchtap")},launchAppSuccOrCloseCard:function(t){this.onTapContent(t)}}}); 
 			}); 	require("packages/notedetail/components/seed-ui-components-weapp/seed-related-content/index.js");
 		__wxRoute = 'packages/notedetail/components/seed-ui-components-weapp/seed-tag/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/notedetail/components/seed-ui-components-weapp/seed-tag/index.js';	define("packages/notedetail/components/seed-ui-components-weapp/seed-tag/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e,t=require("./service-text-map.js"),r=(e=t)&&e.__esModule?e:{default:e};Component({properties:{type:{type:String},value:{type:String},size:{type:String},imgUrl:{type:String},width:{type:Number},height:{type:Number}},data:{serviceTextMap:r.default},ready:function(){},methods:{}}); 
 			}); 	require("packages/notedetail/components/seed-ui-components-weapp/seed-tag/index.js");
 		__wxRoute = 'packages/notedetail/pages/index/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/notedetail/pages/index/index.js';	define("packages/notedetail/pages/index/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=getApp().induction.LX,t=getApp().induction.OWL,i=getApp().induction.ROHR,n=getApp().induction.LOGAN,o=require("../../config/utils"),a=o.reportLog,s=o.goToIndex,c=o.toNumber,r=o.showToast,l=o.getListCache,d=o.goToUser,u=o.previewImg,p=o.previewVideo,h=o.pageScroll,g=require("../../config/ajax"),f=g.getDetail,T=g.getComment,L=g.switchIsSendFlower,y=g.switchIsSendFollow,D=g.deleteTag,E=g.updateLogin,I=g.reportGroupId,v=g.getDpFeeds,A=g.getPopData,m=require("../../config/constant"),_=m.DEFAULT_CITYID,w=m.DEFAULT_BIZTYPE,S=m.DEFAULT_FEEDTYPE,N=m.DEFALUT_RENDERMODE,k=m.QUICK_POSITION,P=m.DEFAULT_PAGE,O=m.DEFAULT_PLACEHOLDER,C=m.DEFAULT_USER_PIC,U=m.DEFAULT_SHARE_PIC,x=m.BUSSI_ID,b=m.LX_BID,F=m.UTM,R=m.POP_DATA_TYPE,B=(m.APP_LAUNCH_CATCH,{data:{feedType:S,bizType:w,renderMode:N,detail:null,loginUser:null,imgList:[],poiList:[],replyStatus:1,replyList:[],replyTotalCount:0,launchAppUrl:"",exceptionDetail:{},quickPosition:k,placeholderText:O,focus:!1,showTextArea:!1,isToReply:!1,isMajor:!1,isShowComment:!0,isError:!1,isEnd:!1,isLoading:!1,isIphoneX:!1,isSPU:!1,isShareUgc:!1,feedsList:[],feedsTotalCount:0,isFeedsLoading:!1,isFeedsEnd:!1,popData:{},hongBaoPopData:{type:R.operatingPosition,smallImgStyle:"bottom:475rpx",LX_BID:{mvBid:b.pageBid_hongbao_view,mcBid:b.pageBid_hongbao_click}},offuserId:null,isLivePreview:"none",isShowLiveWindow:!1,isShowLiveSuspend:!1,isHideShare:!1,tokenErrorNum:0,isShowDeleteBtn:!1},onShow:function(){var e=this,t=getApp().bridge.getShowOptions();if(t&&t.scene){var i=t.scene,o=this.data.feedType;if(n.log("[NOTE_DETAIL]:当前场景值scene====> ".concat(i)),1036==i){var a=1===o||29===o,s=F.go_to_app,c=this.data.launchAppUrl+"&utm=".concat(s);this.setData({scene:i,canLaunchApp:!1,isShareUgc:a,quickNavLaunchAppUrl:c,fullTextUtm:F.full_text,fullTextPopDataType:R.fullText,quickNavPopDataType:R.gotoApp,isLivePreview:47===o?"open":"none"})}else if(1001==i||1019==i){getApp().bridge.getToken()?this.setData({scene:i,needLogin:!1,canLaunchApp:!1,isLivePreview:47===o?"toast":"none"}):getApp().bridge.login(!0).then((function(t){e.setData({scene:i,needLogin:!(t&&t.token),canLaunchApp:!1,isLivePreview:47===o?"toast":"none"})}))}else this.setData({scene:i,canLaunchApp:!1,isLivePreview:47===o?"toast":"none"});var r=t.shareTicket;r&&getApp().bridge.getGroupId(r).then((function(t){if(t&&t.openGId){e.setData({groupId:t.openGId,shareTicket:r});try{I(e)}catch(e){n.log("[notedetail] reportGroupId error ".concat(e.stack))}}}))}},onLoad:function(i){var o=this;n.log("[NOTE_DETAIL]:onLoad====> ".concat(JSON.stringify(i))),console.log("[NOTE_DETAIL]:onLoad====> ".concat(JSON.stringify(i)));var c=i.noteId,r=i.fType,l=i.bType,d=i.rMode,u=i.comment,p=i.utm_source,h=i.offuserId;if(c){try{t.pageSpeed.createFirstContentfulPaint(["detailInfo"])}catch(e){n.log("[NOTE_DETAIL]:pageSpeed ====> ".concat(e.stack)),console.log("[NOTE_DETAIL]:pageSpeed ====> ".concat(e.stack))}c=c.replace(/^\s+|\s+$/g,"")&&String(c);var g=r&&Number(r),f=l&&Number(l),T=d&&Number(d)||N,L=wx.getSystemInfoSync(),y=L.model&&/iphone\s{0,1}x/gi.test(L.model),D={cityscene:2,content_id:c,bussi_id:x[g],biztype:g};p&&"pic"!==p&&(D.utm_source=p),e.pageView(b.pageCid,{custom:D}),this.setData({offuserId:h,noteId:c,feedType:g,renderMode:T,bizType:f,isIphoneX:y,isToReply:!!u}),this.getCache(),Promise.all([getApp().bridge.getToken(),getApp().bridge.getLocCityAsync(),getApp().bridge.getLbsNoRejectAsync()]).then((function(e){if(n.log("[NOTE_DETAIL]初始化init渲染: ".concat(JSON.stringify(e))),e&&e.data){console.log("========",e);var t=e.data,i=t.location,s=t.locCity,c=i.latitude,r=i.longitude,l=s.cityId;o.userLng=r,o.userLat=c,o.cityId=l||getApp().bridge.getCitySync()&&getApp().bridge.getCitySync().cityId||_}getApp().bridge.getFingerprint().then((function(e){n.log("[NOTE_DETAIL]获取诚信值: ".concat(JSON.stringify(e))),o.cx=e,o.fetchData()})).catch((function(e){o.fetchData(),a("[NOTE_DETAIL]获取诚信值失败: ".concat(e.stack))}))}))}else s()},onPullDownRefresh:function(){this.data.isDel||(this.bindReload(),wx.stopPullDownRefresh())},onReachBottom:function(){var e=this.data,t=e.isEnd,i=e.isLoading;t||i||(this.pageNum=this.pageNum+1,T(this))},onShareAppMessage:function(t){var i=this.data,o=i.feedType,a=i.noteId,s=i.detail.shareObj,c=void 0===s?{}:s;return e.moduleClick(b.pageBid_share_click,{custom:{bussi_id:x[o]||0,content_id:a}}),c.imageUrl=c.imageUrl?c.imageUrl:U,n.log("[NOTE_DETAIL]点击了分享，分享按钮是".concat(t.from,"；分享内容---\x3e").concat(JSON.stringify(c))),wx.showShareMenu({success:function(){n.log("[NOTE_DETAIL] showShareMenu success")},fail:function(){n.log("[NOTE_DETAIL] showShareMenu fail")}}),c},onPageScroll:function(e){var t=this,i=wx.createSelectorQuery(),n=this.data.isShowLiveSuspend;i.select("#live-status-card").boundingClientRect((function(e){e&&(e.top<-70&&!n?t.setData({isShowLiveSuspend:!0}):e.top>-70&&n&&t.setData({isShowLiveSuspend:!1}))})).exec()},bindReload:function(){this.setData({replyList:[],isError:!1,isEnd:!1,isToReply:!1}),this.pageNum=P,this.data.isShareUgc&&(this.feedsPageNum=P),this.fetchData()},fetchData:function(){var e=this,i=Date.now(),n=this.data,o=n.isToReply,s=n.isShareUgc;this.pageNum=this.pageNum||P;var c=[f(this,!0),T(this)];s&&(this.feedsPageNum=this.feedsPageNum||P,c.push(v(this))),Promise.all(c).then((function(e){t.pageSpeed.addPoint({position:3,duration:Date.now()-i}),o&&h()})).catch((function(n){a("[NOTE_DETAIL]获取内容接口&回应接口 catch:",n,!0),e.setData({isError:!0,exceptionDetail:{iconType:"3",description:"哎呀，页面加载失败了"}}),t.pageSpeed.addPoint({position:3,duration:Date.now()-i})}))},onFeedFollow:function(e,t){var i=this;E(this,t).then((function(t){var n=i,o=t.loginEnsure,a=i.data,s=a.isMajor,c=a.detail,r=c&&c.feedUser,l=r.isFollowed,d=r.userId;if(!(o&&l||s)){var u={friendUserId:d,cx:i.cx};l?(u.friendRelationType=1,wx.showModal({content:"确定不再关注TA吗？",success:function(t){t.confirm&&n.handleFollowFn(e,u,l)}})):(u.source="SMP",i.handleFollowFn(e,u,l))}})).catch((function(e){a("[NOTE_DETAIL]获取用户信息失败err: ".concat(e.stack))}))},handleFollowFn:function(e,t,i){var n=this;y(t,i).then((function(t){if(t&&t.isLogout)n.onFeedFollow(e,!0);else if(t&&t.result){r(i?"取消关注成功":"关注成功",3e3);var o=n.data.detail;o&&o.feedUser&&n.setData({"detail.feedUser.isFollowed":!i})}else{r(i?"取消关注失败，请稍后再试":"关注失败，请稍后再试",3e3)}})).catch((function(e){r(i?"取消关注失败，请稍后再试~":"关注失败，请稍后再试",3e3),a("[feed-user]handleFollowFn err ====>:".concat(e.stack))}))},onPhotoPreview:function(e){u(e,this.data)},onVideoPreview:function(){p(this&&this.data)},onTapSendReply:function(e){var t=e.detail.replyObj,i=this.data.replyList.concat();i.unshift(t),this.setData({replyList:i,replyTotalCount:this.data.replyTotalCount+1})},onTapAddReplyReply:function(e){var t=this;E(this).then((function(){var i=e.detail.item,n=i.feedReplyId,o=i.fromUser,a=i.content,s=i.replyType,c=o.userId,r=o.nickName||"",l=a.children&&JSON.stringify(a.children);t.setData({showTextArea:!0,focus:!0,replyStatus:2,feedReplyId:n||0,feedReplyUserId:c,feedReplyUserName:r,feedReplyContent:l,placeholderText:"回复 "+r,followCommentReplyType:s||0})})).catch((function(e){a("[NOTE_DETAIL]获取用户信息失败err: ".concat(e.stack))}))},onTapReplyDelete:function(e){var t=e.detail,i=t.replyList,n=t.replyTotalCount;this.setData({replyList:i,replyTotalCount:n})},onTapLikeReply:function(e,t){var i=this;E(this,t).then((function(t){var o=t.loginEnsure,s=e.detail,l=s.index,d=s.item,u=d.feedReplyId,p=d.fromUser,h=p&&p.userId,g=i.data,f=g.replyList,T=g.feedType,y=f&&f[l],D=y.isLike,E=y.likeCount;o&&D||L(1===T||47===T?24:121,!D,u,h,i).then((function(t){n.log("[NOTE_DETAIL]回应点赞then: ".concat(JSON.stringify(t))),t&&t.isLogout?i.onTapLikeReply(e,!0):t&&t.data&&t.data.result?(D?E-=1:E+=1,f[l].isLike=!D,f[l].likeCount=E,f[l].likeCountStr=c(E),i.setData({replyList:f})):r("点赞失败，稍后再试吧～！！",1e3)})).catch((function(e){a("[NOTE_DETAIL]回应点赞catch: ".concat(e.stack)),r("点赞出错啦，稍后再试吧～",1e3)}))})).catch((function(e){a("[NOTE_DETAIL]获取用户信息失败err: ".concat(e.stack))}))},onTaplikeNote:function(e,t){var i=this;E(this,t).then((function(t){var o=t.loginEnsure,s=i.data,l=s.bizType,d=s.noteId,u=s.detail,p=s.loginUser,h=u.likeStatus,g=u.likeCount,f=u.likeUserList,T=u.feedUser,y=T&&T.userId,D=!h,E=p&&p.userFace||C,I=p&&p.userId,v=f&&f.concat()||[];o&&h||L(l,D,d,y,i).then((function(t){if(n.log("[NOTE_DETAIL]点赞内容返回结果: ".concat(JSON.stringify(t))),t&&t.isLogout)i.onTaplikeNote(e,!0);else if(t&&t.data&&t.data.result){if(D){g+=1;var o={avatar:E,userId:I};v.unshift(o)}else{g-=1;for(var s=0;s<v.length;s++){if(v[s].userId==I){v.splice(s,1);break}}}var l=c(g);i.setData({"detail.likeStatus":D,"detail.likeCountStr":l,"detail.likeCount":g,"detail.likeUserList":v});try{getApp().env.notify("dp_taplike",{isLike:D,userFace:E,userId:I,noteId:d})}catch(e){a("[NOTE_DETAIL]抛出点赞信息错误: ".concat(e.stack))}}else r("点赞失败啦，稍后再试吧～！！",1e3)})).catch((function(e){a("[NOTE_DETAIL]点赞笔记catch: ".concat(e.stack)),r("点赞出错啦，稍后再试吧～",1e3)}))})).catch((function(e){a("[NOTE_DETAIL]获取用户信息失败err: ".concat(e.stack))}))},onTapAddReply:function(){var e=this;E(this).then((function(t){e.setData({showTextArea:!0,focus:!0,replyStatus:1,placeholderText:"快来写下你的评论吧"})})).catch((function(e){a("[NOTE_DETAIL]获取用户信息失败err: ".concat(e.stack))}))},onTapUser:function(t){d(t),e.moduleClick(b.pageBid_author_click,null)},onDeleteNote:function(e){var t=this.data.noteId;this.setData({isDel:!0,isError:!0,detail:null,imgList:[],poiList:[],replyList:[]});try{getApp().env.notify("dp_deletenote",{noteId:t})}catch(e){a("抛出删除信息报错：".concat(e.stack))}this.fetchData()},onTapCurrentBar:function(e,t){var i=this;E(this,t).then((function(){var t=i.data.noteId,n=e.detail.currentTarget.dataset,o=n.item,s=n.index,c=o.itemId,l=o.tagType,d=i.data.poiList;D({noteId:t,tagId:c,reviewTagType:l}).then((function(t){t&&t.isLogout?i.onTapCurrentBar(e,!0):t&&t.data&&t.data.result?(r("删除成功",1e3),d[s]=null,i.setData({poiList:d})):(r("关联内容删除失败，稍后再试",1e3),a("[poi]关联内容删除失败，稍后再试: ".concat(JSON.stringify(t))))})).catch((function(e){r("关联内容删除失败，稍后再试",1e3),a("[poi]关联内容删除失败，稍后再试: ".concat(e.stack))}))})).catch((function(e){a("[NOTE_DETAIL]获取用户信息失败err: ".concat(e.stack))}))},getCache:function(){var e=this.data.noteId,t=l(e);if(t){var i=t.reviewId,n=t.impression,o=t.reviewBody,a=t.userNickName,s=t.userPhoto,c=t.avgPrice,r=t.star,d=t.honour,u=t.browseCount;n&&n.length&&o&&o.children&&o.children.push({type:"node",name:"br"},{type:"text",text:"【印象】".concat(n.join(" "))}),this.setData({detail:{mainId:i,feedUser:{nickName:a,avatar:s},avgPrice:c?"¥".concat(c,"/人"):"",star:r,honour:d,content:o,viewCount:u}})}},onTapPage:function(e){i.t(e)},onTouchMovePage:function(e){i.m(e)},onExceptionEvent:function(){console.log("onExceptionEvent"),this.bindReload()},launchAppTap:function(){var e=this;setTimeout((function(){e.setData({canLaunchApp:!1})}),2e3),console.log("launchAppTap")},guideError:function(){console.log("强制登录失败")},guideTap:function(e){console.log("模块点击透传"),this.triggerEvent("guidetap")},fullTextLxModuleView:function(){e.moduleView(b.pageBid_full_text_view,null)},fullTextLxModuleClick:function(){e.moduleClick(b.pageBid_full_text_click,null)},onLaunchAppError:function(e){var t=e;e&&e.detail&&(t=e.detail),A(this,t)},setIsFeedsLoading:function(){this.setData({isFeedsLoading:!1})},setLiveWindow:function(){this.setData({isShowLiveWindow:!1})}});getApp().framework.pageBase(B); 
 			}); 	require("packages/notedetail/pages/index/index.js");
 		__wxRoute = 'packages/notedetail/pages/video-preview/video-preview';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/notedetail/pages/video-preview/video-preview.js';	define("packages/notedetail/pages/video-preview/video-preview.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Page({data:{title:"video-preview",video:[],videoUrl:""},onLoad:function(e){e.video&&this.setData({videoUrl:decodeURIComponent(e.video)})},onUnload:function(){wx.hideShareMenu(),wx.createVideoContext("preview-video").pause()},previewvideo:function(){this.setData({previewVideo:!0})},goback:function(){wx.navigateBack()}}); 
 			}); 	require("packages/notedetail/pages/video-preview/video-preview.js");
 	