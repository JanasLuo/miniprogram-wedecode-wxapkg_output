/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx2=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx2:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx2 || [];
function gz$gwx2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_1)return __WXML_GLOBAL__.ops_cached.$gwx2_1
__WXML_GLOBAL__.ops_cached.$gwx2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2883']])
Z([[7],[3,'$compid__2884']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_1);return __WXML_GLOBAL__.ops_cached.$gwx2_1
}
function gz$gwx2_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_2)return __WXML_GLOBAL__.ops_cached.$gwx2_2
__WXML_GLOBAL__.ops_cached.$gwx2_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'+'],[1,'c-item-shop-wrap '],[[2,'&&'],[[7],[3,'selected']],[1,'c-item-shop-selected']]])
Z([[7],[3,'selected']])
Z([3,'handleConfirmClick'])
Z([3,'c-item-shop-body'])
Z([3,'c-item-shop-name'])
Z([[7],[3,'isNewShop']])
Z([[7],[3,'isStar']])
Z([[7],[3,'starName']])
Z([[2,'&&'],[[7],[3,'isGroupMeal']],[[2,'==='],[[7],[3,'shopState']],[[6],[[7],[3,'ShopState']],[3,'StopGroupAppointment']]]])
Z([[2,'&&'],[[7],[3,'isGroupMeal']],[[2,'!=='],[[7],[3,'shopState']],[[6],[[7],[3,'ShopState']],[3,'StopGroupAppointment']]]])
Z([[6],[[7],[3,'tags']],[3,'length']])
Z([3,'i'])
Z([3,'item'])
Z([[7],[3,'loopArray1096']])
Z([3,'$LS__temp9'])
Z([[6],[[7],[3,'item']],[3,'$compid__2882']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'distanceWithUnit']],[[7],[3,'showDistance']]],[[7],[3,'isTakeaway']]])
Z([[7],[3,'anonymousState__temp14']])
Z([3,'idx'])
Z(z[13])
Z([[7],[3,'loopArray1097']])
Z([3,'id'])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'isLast']]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_2);return __WXML_GLOBAL__.ops_cached.$gwx2_2
}
function gz$gwx2_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_3)return __WXML_GLOBAL__.ops_cached.$gwx2_3
__WXML_GLOBAL__.ops_cached.$gwx2_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_3);return __WXML_GLOBAL__.ops_cached.$gwx2_3
}
function gz$gwx2_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_4)return __WXML_GLOBAL__.ops_cached.$gwx2_4
__WXML_GLOBAL__.ops_cached.$gwx2_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2874']])
Z([3,'sett-choose-takeaway-shop-wrap'])
Z([[10],[[7],[3,'anonymousState__temp']]])
Z([3,'renderClosureHeader'])
Z([[10],[[7],[3,'anonymousState__temp2']]])
Z([3,'renderClosureShopList'])
Z(z[4])
Z(z[6])
Z([[6],[[7],[3,'list']],[3,'length']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'loopArray1092']])
Z([3,'$LS__temp7'])
Z([[6],[[7],[3,'item']],[3,'$compid__2875']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_4);return __WXML_GLOBAL__.ops_cached.$gwx2_4
}
function gz$gwx2_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_5)return __WXML_GLOBAL__.ops_cached.$gwx2_5
__WXML_GLOBAL__.ops_cached.$gwx2_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_5);return __WXML_GLOBAL__.ops_cached.$gwx2_5
}
function gz$gwx2_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_6)return __WXML_GLOBAL__.ops_cached.$gwx2_6
__WXML_GLOBAL__.ops_cached.$gwx2_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'productName']])
Z([3,'goods-lists-contain'])
Z([[7],[3,'productImageUrl']])
Z([3,'goods-lists-contain-r-box'])
Z([3,'goods-lists-contain-info'])
Z([3,'goods-name-box'])
Z([[7],[3,'anonymousState__temp5']])
Z([[7],[3,'anonymousState__temp6']])
Z([3,'goods-price-info'])
Z([[2,'!=='],[[7],[3,'originPrice']],[[7],[3,'paymentPrice']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'pmsActivityInfo']],[[7],[3,'isJinxi']]],[[2,'!'],[[7],[3,'activityLabel']]]])
Z([[7],[3,'$compid__2900']])
Z([[2,'&&'],[[7],[3,'pmsActivityInfo']],[[7],[3,'activityLabel']]])
Z([3,'goods-act-info'])
Z([3,'goods-act-info-label-box'])
Z([[7],[3,'activityLabelIcon']])
Z([[7],[3,'activityLabel']])
Z([[7],[3,'discountAmount']])
Z([[2,'&&'],[[7],[3,'pmsActivityInfo']],[[7],[3,'isJinxi']]])
Z([3,'goods-act-info-label-box-jinxi'])
Z([[7],[3,'showJinxiBuble']])
Z([[7],[3,'showTips']])
Z(z[22])
Z([[7],[3,'jinxiExcluseLabel']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_6);return __WXML_GLOBAL__.ops_cached.$gwx2_6
}
function gz$gwx2_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_7)return __WXML_GLOBAL__.ops_cached.$gwx2_7
__WXML_GLOBAL__.ops_cached.$gwx2_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'anonymousState__temp']])
Z([[2,'&&'],[[7],[3,'isTakeaway']],[[7],[3,'addressDescText']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isTakeaway']]],[[7],[3,'distance']]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_7);return __WXML_GLOBAL__.ops_cached.$gwx2_7
}
function gz$gwx2_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_8)return __WXML_GLOBAL__.ops_cached.$gwx2_8
__WXML_GLOBAL__.ops_cached.$gwx2_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'renderProductList'])
Z([3,'goodsIndex'])
Z([3,'goods'])
Z([[7],[3,'loopArray1106']])
Z([3,'$LS__temp2'])
Z([[2,'||'],[[2,'==='],[[6],[[6],[[7],[3,'goods']],[3,'$original']],[3,'type']],[1,0]],[[2,'==='],[[6],[[6],[[7],[3,'goods']],[3,'$original']],[3,'type']],[1,6]]])
Z([[6],[[7],[3,'goods']],[3,'$compid__2902']])
Z([[2,'==='],[[6],[[6],[[7],[3,'goods']],[3,'$original']],[3,'type']],[1,3]])
Z([[6],[[7],[3,'goods']],[3,'$compid__2903']])
Z([3,'$LS__temp4'])
Z([[7],[3,'$taroCompReady']])
Z([3,'groupIndex'])
Z([3,'group'])
Z([[7],[3,'loopArray1107']])
Z([3,'$LS__temp8'])
Z([3,'p-product-groups'])
Z([[6],[[7],[3,'group']],[3,'showGroupName']])
Z([[10],[[6],[[7],[3,'group']],[3,'$LS__temp6']]])
Z(z[0])
Z([[6],[[7],[3,'group']],[3,'showMore']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_8);return __WXML_GLOBAL__.ops_cached.$gwx2_8
}
function gz$gwx2_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_9)return __WXML_GLOBAL__.ops_cached.$gwx2_9
__WXML_GLOBAL__.ops_cached.$gwx2_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2876']])
Z([3,'c-border'])
Z([[7],[3,'anonymousState__temp']])
Z([3,'c-list'])
Z([1,true])
Z(z[5])
Z([[7],[3,'anonymousState__temp2']])
Z([[6],[[7],[3,'list']],[3,'length']])
Z([3,'idx'])
Z([3,'item'])
Z([[7],[3,'loopArray1094']])
Z(z[9])
Z([3,'c-item-text-box position-elative'])
Z([[2,'!=='],[[7],[3,'idx']],[1,0]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'type']],[1,'1']],[[2,'>'],[[6],[[7],[3,'item']],[3,'canSaleNum']],[1,0]]])
Z([[2,'==='],[[7],[3,'type']],[1,'2']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_9);return __WXML_GLOBAL__.ops_cached.$gwx2_9
}
function gz$gwx2_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_10)return __WXML_GLOBAL__.ops_cached.$gwx2_10
__WXML_GLOBAL__.ops_cached.$gwx2_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'mix-pay-body'])
Z([3,'pay-ways'])
Z([3,'mix-pay-box'])
Z([[7],[3,'$compid__2890']])
Z([[7],[3,'totalAmount']])
Z([3,'toggleTipModalClick'])
Z([3,'mix-htip-i-box'])
Z([[7],[3,'anonymousState__temp3']])
Z([[7],[3,'checkBoxVisible']])
Z([3,'onSelectClick'])
Z([3,'mix-pay-select'])
Z([[2,'!=='],[[7],[3,'checked']],[1,0]])
Z([[2,'!'],[[7],[3,'isShopCanUse']]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_10);return __WXML_GLOBAL__.ops_cached.$gwx2_10
}
function gz$gwx2_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_11)return __WXML_GLOBAL__.ops_cached.$gwx2_11
__WXML_GLOBAL__.ops_cached.$gwx2_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'show']])
Z([[7],[3,'tips']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_11);return __WXML_GLOBAL__.ops_cached.$gwx2_11
}
function gz$gwx2_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_12)return __WXML_GLOBAL__.ops_cached.$gwx2_12
__WXML_GLOBAL__.ops_cached.$gwx2_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'$AF0'])
Z([3,'mode-item'])
Z([3,'mode-item-title-box'])
Z([[7],[3,'prefixIcon']])
Z([[7],[3,'title']])
Z([3,'mode-item-value-box'])
Z([[7],[3,'loadingName']])
Z([[7],[3,'$compid__2896']])
Z([[7],[3,'customName']])
Z([3,'customname'])
Z([[7],[3,'discountVal']])
Z([[7],[3,'showArrow']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_12);return __WXML_GLOBAL__.ops_cached.$gwx2_12
}
function gz$gwx2_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_13)return __WXML_GLOBAL__.ops_cached.$gwx2_13
__WXML_GLOBAL__.ops_cached.$gwx2_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'showSpecialTag']],[[2,'!'],[[7],[3,'showTakeawayRemind']]]],[[2,'==='],[[7],[3,'selectMode']],[[6],[[7],[3,'modeType']],[3,'TAKEOUT']]]],[[7],[3,'showPriorityTip']]])
Z([[10],[[7],[3,'anonymousState__temp']]])
Z([3,'renderClosurePriorityTipTop'])
Z([3,'__index0'])
Z([3,'item'])
Z([[7],[3,'loopArray1115']])
Z([3,'$LS__temp6'])
Z([[7],[3,'orderMakeWaitLoaded']])
Z([[6],[[6],[[7],[3,'item']],[3,'$original']],[3,'makeQueue']])
Z([3,'wait-time-text'])
Z([[6],[[7],[3,'item']],[3,'$LS__temp8']])
Z([[2,'||'],[[2,'!'],[[7],[3,'usePriorityBenefit']]],[[7],[3,'hasUsePriorityTicket']]])
Z([[2,'&&'],[[7],[3,'usePriorityBenefit']],[[2,'!'],[[6],[[7],[3,'item']],[3,'useBirthBenefit']]]])
Z([[6],[[7],[3,'item']],[3,'showInfo']])
Z([[6],[[7],[3,'item']],[3,'$compid__2909']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'useBirthBenefit']],[[2,'>'],[[7],[3,'level']],[1,3]]])
Z([3,'$AF1'])
Z([3,'estimate-tip-text-surplusCups'])
Z([[6],[[7],[3,'item']],[3,'_$indexKey2']])
Z([3,'this'])
Z(z[14])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'showInfo']],[[2,'!'],[[2,'&&'],[[7],[3,'usePriorityBenefit']],[[2,'!'],[[6],[[7],[3,'item']],[3,'useBirthBenefit']]]]]],[[2,'!'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'useBirthBenefit']],[[2,'>'],[[7],[3,'level']],[1,3]]]]])
Z([[6],[[7],[3,'item']],[3,'$compid__2910']])
Z([[2,'&&'],[[7],[3,'isTakeaway']],[[2,'!=='],[[7],[3,'takeawayMin']],[1,'0']]])
Z(z[14])
Z([[2,'&&'],[[7],[3,'showPriorityTip']],[[2,'!'],[[7],[3,'usePriorityBenefit']]]])
Z([[10],[[7],[3,'anonymousState__temp2']]])
Z([3,'renderClosurePriorityTip'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'showPriorityTip']]],[[7],[3,'showSpecialTag']]])
Z([[10],[[7],[3,'anonymousState__temp3']]])
Z([3,'renderClosureSpecialTip'])
Z([[7],[3,'showTakeawayRemind']])
Z([[10],[[7],[3,'anonymousState__temp4']]])
Z([3,'renderClosureTakeawayRemind'])
Z(z[31])
Z(z[34])
Z([[7],[3,'$compid__2911']])
Z(z[3])
Z([[7],[3,'$compid__2912']])
Z(z[28])
Z([[2,'&&'],[[2,'!'],[[7],[3,'priorityBenefit']]],[[2,'>'],[[7],[3,'newProductBenefitTimes']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_13);return __WXML_GLOBAL__.ops_cached.$gwx2_13
}
function gz$gwx2_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_14)return __WXML_GLOBAL__.ops_cached.$gwx2_14
__WXML_GLOBAL__.ops_cached.$gwx2_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2881']])
Z([[7],[3,'anonymousState__temp']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_14);return __WXML_GLOBAL__.ops_cached.$gwx2_14
}
function gz$gwx2_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_15)return __WXML_GLOBAL__.ops_cached.$gwx2_15
__WXML_GLOBAL__.ops_cached.$gwx2_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_15);return __WXML_GLOBAL__.ops_cached.$gwx2_15
}
function gz$gwx2_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_16)return __WXML_GLOBAL__.ops_cached.$gwx2_16
__WXML_GLOBAL__.ops_cached.$gwx2_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_16);return __WXML_GLOBAL__.ops_cached.$gwx2_16
}
function gz$gwx2_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_17)return __WXML_GLOBAL__.ops_cached.$gwx2_17
__WXML_GLOBAL__.ops_cached.$gwx2_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'==='],[[7],[3,'length']],[1,0]])
Z([[2,'&&'],[[7],[3,'list']],[[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,0]]])
Z([3,'index'])
Z([3,'product'])
Z([[7],[3,'loopArray1105']])
Z([3,'key'])
Z([3,'showcase-item-border'])
Z([[6],[[7],[3,'product']],[3,'showcase_tag_image']])
Z([3,'showcase-item-bottom'])
Z([[6],[[7],[3,'product']],[3,'showPrice']])
Z([[6],[[7],[3,'product']],[3,'$compid__2901']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_17);return __WXML_GLOBAL__.ops_cached.$gwx2_17
}
function gz$gwx2_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_18)return __WXML_GLOBAL__.ops_cached.$gwx2_18
__WXML_GLOBAL__.ops_cached.$gwx2_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_18);return __WXML_GLOBAL__.ops_cached.$gwx2_18
}
function gz$gwx2_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_19)return __WXML_GLOBAL__.ops_cached.$gwx2_19
__WXML_GLOBAL__.ops_cached.$gwx2_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'$AF0'])
Z([3,'user-address-body'])
Z([[7],[3,'anonymousState__temp']])
Z([[7],[3,'showIcon']])
Z([[7],[3,'anonymousState__temp2']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_19);return __WXML_GLOBAL__.ops_cached.$gwx2_19
}
function gz$gwx2_20(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_20)return __WXML_GLOBAL__.ops_cached.$gwx2_20
__WXML_GLOBAL__.ops_cached.$gwx2_20=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2887']])
Z([3,'$AF0'])
Z([3,'c-put-box'])
Z([[7],[3,'$compid__2888']])
Z([[2,'!'],[[7],[3,'isFreePassWord']]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_20);return __WXML_GLOBAL__.ops_cached.$gwx2_20
}
function gz$gwx2_21(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_21)return __WXML_GLOBAL__.ops_cached.$gwx2_21
__WXML_GLOBAL__.ops_cached.$gwx2_21=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'cup-stickers-body'])
Z([[7],[3,'$compid__2053']])
Z([3,'cup-sticker-box'])
Z([[7],[3,'isFirstEntry']])
Z([3,'$AF1'])
Z([3,'cup-sticker-select-right'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'stickerSelect']],[[6],[[7],[3,'stickerSelect']],[3,'name']]],[[2,'||'],[[2,'==='],[[6],[[7],[3,'stickerSelect']],[3,'iconLocation']],[1,2]],[[2,'==='],[[6],[[7],[3,'stickerSelect']],[3,'iconLocation']],[1,3]]]],[[2,'==='],[[6],[[7],[3,'stickerSelect']],[3,'iconContentLocation']],[1,1]]],[[6],[[7],[3,'stickerSelect']],[3,'iconImg']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'stickerSelect']],[[6],[[7],[3,'stickerSelect']],[3,'name']]],[[2,'||'],[[2,'==='],[[6],[[7],[3,'stickerSelect']],[3,'iconLocation']],[1,2]],[[2,'==='],[[6],[[7],[3,'stickerSelect']],[3,'iconLocation']],[1,3]]]],[[2,'==='],[[6],[[7],[3,'stickerSelect']],[3,'iconContentLocation']],[1,2]]],[[6],[[7],[3,'stickerSelect']],[3,'iconImg']]])
Z([[2,'>'],[[6],[[7],[3,'themeList']],[3,'length']],[1,1]])
Z([[6],[[7],[3,'CUP_TEMPLATE_CONFIG']],[3,'cupStickerConClass']])
Z([[2,'&&'],[[6],[[7],[3,'themeList']],[3,'length']],[[7],[3,'stickerSelect']]])
Z([[7],[3,'$compid__2054']])
Z([3,'cup-swiper-multi cup_sticker_content'])
Z([[7],[3,'anonymousState__temp8']])
Z([[2,'&&'],[[7],[3,'isPersonality']],[[7],[3,'isParty']]])
Z([3,'index'])
Z([3,'li'])
Z([[7],[3,'loopArray677']])
Z([3,'$LS__temp11'])
Z([3,'cup-swiper-multi-li'])
Z([[2,'!=='],[[6],[[7],[3,'selectedIndex']],[3,'current']],[[7],[3,'index']]])
Z([[7],[3,'isParty']])
Z([[2,'==='],[[6],[[7],[3,'selectedIndex']],[3,'current']],[[7],[3,'index']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isPersonality']],[[7],[3,'selectedItem']]],[[2,'!'],[[7],[3,'isParty']]]])
Z([[6],[[7],[3,'CUP_TEMPLATE_CONFIG']],[3,'showCupStickerButtonBg']])
Z([[7],[3,'isVR']])
Z([[7],[3,'$compid__2055']])
Z([[7],[3,'$compid__2056']])
Z([3,'$AF5'])
Z([3,'balance-rule-modal-wrap'])
Z([3,'__index7'])
Z([3,'item'])
Z([[7],[3,'loopArray678']])
Z([3,'$AF7'])
Z([[2,'+'],[1,'cup-sticker-select-theme-list-item'],[[2,'?:'],[[2,'&&'],[[7],[3,'stickerSelect']],[[2,'==='],[[6],[[7],[3,'stickerSelect']],[3,'id']],[[6],[[6],[[7],[3,'item']],[3,'$original']],[3,'id']]]],[1,' cup-sticker-select-theme-list-item-active'],[[2,'?:'],[[2,'||'],[1,''],[[6],[[6],[[7],[3,'item']],[3,'$original']],[3,'gray']]],[1,' gray-style'],[1,'']]]])
Z([[6],[[7],[3,'item']],[3,'_$indexKey']])
Z([3,'this'])
Z([3,'id'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'||'],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'$original']],[3,'iconLocation']],[1,1]],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'$original']],[3,'iconLocation']],[1,3]]],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'$original']],[3,'iconContentLocation']],[1,1]]],[[6],[[6],[[7],[3,'item']],[3,'$original']],[3,'iconImg']]],[[7],[3,'stickerSelect']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'||'],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'$original']],[3,'iconLocation']],[1,1]],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'$original']],[3,'iconLocation']],[1,3]]],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'$original']],[3,'iconContentLocation']],[1,2]]],[[6],[[6],[[7],[3,'item']],[3,'$original']],[3,'iconImg']]],[[7],[3,'stickerSelect']]])
Z([3,'renderClosureSkeleton'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_21);return __WXML_GLOBAL__.ops_cached.$gwx2_21
}
function gz$gwx2_22(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_22)return __WXML_GLOBAL__.ops_cached.$gwx2_22
__WXML_GLOBAL__.ops_cached.$gwx2_22=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[6],[[7],[3,'templateConfig']],[3,'cupModel']])
Z([[7],[3,'anonymousState__temp']])
Z([3,'anonymousState__temp2'])
Z([[7],[3,'showModel']])
Z([[2,'!'],[[6],[[7],[3,'props']],[3,'hiddenButton']]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_22);return __WXML_GLOBAL__.ops_cached.$gwx2_22
}
function gz$gwx2_23(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_23)return __WXML_GLOBAL__.ops_cached.$gwx2_23
__WXML_GLOBAL__.ops_cached.$gwx2_23=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'renderSettlementTip'])
Z([[2,'||'],[[2,'!'],[[7],[3,'health_report_switch']]],[[2,'!'],[[7],[3,'isTakeaway']]]])
Z([3,'renderTabs'])
Z([3,'__index0'])
Z([3,'item'])
Z([[7],[3,'loopArray685']])
Z([3,'mode'])
Z([3,'$AF0'])
Z([[6],[[7],[3,'item']],[3,'classname']])
Z([[6],[[7],[3,'item']],[3,'_$indexKey']])
Z([3,'this'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'mode']],[[7],[3,'selectMode']]])
Z([3,'renderTakeInfo'])
Z([[7],[3,'anonymousState__temp4']])
Z([[7],[3,'anonymousState__temp3']])
Z([[7],[3,'$compid__2102']])
Z([[2,'&&'],[[7],[3,'takeawayBubble']],[[7],[3,'hasAddress']]])
Z([3,'renderOrderTime'])
Z([[2,'+'],[[2,'+'],[[2,'?:'],[[7],[3,'isCombineBox']],[1,'cs-contain-box__combine-top'],[1,'']],[1,' ']],[[2,'?:'],[[7],[3,'isTakeaway']],[1,'takeaway'],[1,'self']]])
Z([3,'order-time-box'])
Z([[7],[3,'isTakeaway']])
Z([[7],[3,'$compid__2103']])
Z([3,'renderDineTakeEntrance'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'dineTakeoutSwitch']],[[2,'!'],[[7],[3,'isTakeaway']]]],[[2,'!'],[[7],[3,'loading']]]])
Z(z[23])
Z([[7],[3,'anonymousState__temp8']])
Z([3,'renderGoodsList'])
Z([3,'cs-contain-box cs-contain-box-bottom'])
Z([[2,'&&'],[[7],[3,'isShowBirthImg']],[[7],[3,'isMainlandShop']]])
Z([[7],[3,'$compid__2104']])
Z([[10],[[7],[3,'anonymousState__temp9']]])
Z([3,'renderPackFee'])
Z(z[20])
Z([[10],[[7],[3,'anonymousState__temp10']]])
Z([3,'renderDeliveryFee'])
Z([3,'renderEnterPrise'])
Z([[2,'||'],[[2,'!'],[[7],[3,'shop_enterprise_discount_activity_info']]],[[7],[3,'takeoutAddress']]])
Z([[7],[3,'$compid__2105']])
Z([3,'renderShowcase'])
Z([[7],[3,'$compid__2106']])
Z(z[31])
Z([[2,'&&'],[[7],[3,'isShowBox']],[[2,'?:'],[[7],[3,'isTakeaway']],[1,true],[[2,'!'],[[7],[3,'dineTakeoutSwitch']]]]])
Z([[7],[3,'boxPrice']])
Z([[7],[3,'$compid__2107']])
Z([3,'renderTableware'])
Z([[2,'!'],[[7],[3,'isShowOption']]])
Z([[7],[3,'$compid__2108']])
Z(z[34])
Z([3,'cs-item cs-delivery'])
Z([[7],[3,'$compid__2109']])
Z([[2,'&&'],[[7],[3,'deliveryPrice1']],[[2,'!=='],[[7],[3,'deliveryPrice1']],[[7],[3,'deliveryPrice2']]]])
Z([[7],[3,'delivery_settlement_tips']])
Z([3,'renderActivityInfo'])
Z([[7],[3,'jinxiPmsData']])
Z([3,'s-ac-box'])
Z([[7],[3,'$compid__2110']])
Z([[7],[3,'showActivityBuble']])
Z([3,'renderPrivilege'])
Z([[2,'!'],[[7],[3,'isMainlandShop']]])
Z([[7],[3,'$compid__2111']])
Z([3,'renderCoupons'])
Z([[7],[3,'$compid__2112']])
Z([3,'customname'])
Z([[10],[[7],[3,'anonymousState__temp21']]])
Z([3,'renderClosureCustomNamebeacz'])
Z([3,'renderCouponPackage'])
Z([[2,'!'],[[7],[3,'recommendData']]])
Z([[7],[3,'$compid__2113']])
Z([3,'renderRemark'])
Z([[7],[3,'$compid__2114']])
Z([3,'renderMallAddress'])
Z([[7],[3,'$compid__2115']])
Z([3,'renderMallSubject'])
Z([[2,'!'],[[2,'!'],[[7],[3,'mix']]]])
Z([3,'renderMallProducts'])
Z([3,'cs-mall-products'])
Z([[10],[[7],[3,'anonymousState__temp31']]])
Z(z[70])
Z([[2,'>'],[[6],[[7],[3,'mallProducts']],[3,'length']],[1,3]])
Z([3,'$AF7'])
Z([3,'cs-mall-feature'])
Z([[2,'==='],[[6],[[7],[3,'mallCoupons']],[3,'length']],[1,0]])
Z([[2,'==='],[[7],[3,'mallUsableCouponNum']],[1,undefined]])
Z([[7],[3,'$compid__2116']])
Z([[2,'==='],[[7],[3,'mallUsableCouponNum']],[1,0]])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'mallUsableCouponNum']],[1,undefined]],[[2,'>'],[[7],[3,'mallUsableCouponNum']],[1,0]]])
Z([[10],[[7],[3,'anonymousState__temp32']]])
Z([3,'renderTotalCount'])
Z([3,'renderPayWay'])
Z([3,'cs-contain-box cs-pay-way'])
Z([[7],[3,'$compid__2117']])
Z([[7],[3,'mixPayShow']])
Z([[7],[3,'$compid__2118']])
Z([3,'renderBottomBar'])
Z([[7],[3,'anonymousState__temp47']])
Z([[7],[3,'unPay']])
Z([[7],[3,'$compid__2119']])
Z([[2,'!'],[[7],[3,'unPay']]])
Z([3,'renderBusyBuyBannerByBlackGold'])
Z([[2,'&&'],[[7],[3,'isBusySpecialBenefit']],[[2,'||'],[[6],[[7],[3,'notPreMadeShops']],[3,'length']],[[2,'!'],[[7],[3,'is_support_premade']]]]])
Z([3,'renderBottomAdvBanner'])
Z([3,'renderModals'])
Z([[7],[3,'takeawayNoviceGuideModal']])
Z([[10],[[7],[3,'anonymousState__temp53']]])
Z([3,'renderTakeawayNoviceGuide'])
Z([[2,'||'],[[7],[3,'isTablewareModalShow']],[[2,'&&'],[[7],[3,'isPackingModalShow']],[[2,'!'],[[7],[3,'dineTakeoutSwitch']]]]])
Z([[7],[3,'$compid__2120']])
Z([[7],[3,'showDineTakeModal']])
Z(z[107])
Z([[7],[3,'anonymousState__temp64']])
Z([[7],[3,'$compid__2121']])
Z([[7],[3,'$compid__2122']])
Z([[7],[3,'isBalanceModalVisible']])
Z([[7],[3,'$compid__2123']])
Z([[7],[3,'walletModalVisible']])
Z([[7],[3,'$compid__2124']])
Z([[7],[3,'expsModalType']])
Z([[7],[3,'$compid__2125']])
Z([[7],[3,'$compid__2126']])
Z([[7],[3,'specialShopDetailInfoShow']])
Z([[7],[3,'anonymousState__temp59']])
Z([[7],[3,'isMallAreaModalVisible']])
Z([[7],[3,'$compid__2127']])
Z([[7],[3,'isMallLimitModalVisible']])
Z([[7],[3,'$compid__2128']])
Z([[7],[3,'couponPackage']])
Z([[7],[3,'$compid__2129']])
Z([[7],[3,'isShowChooseActivityModal']])
Z([[7],[3,'$compid__2130']])
Z([[7],[3,'showChooseTakeawayShop']])
Z([[7],[3,'$compid__2131']])
Z([[10],[[7],[3,'anonymousState__temp54']]])
Z([3,'renderNewCusLeaveModal'])
Z([3,'renderCouponPackageTips'])
Z([3,'$AF19'])
Z([3,'cs-cp-tips'])
Z([[7],[3,'$compid__2132']])
Z([[7],[3,'$compid__2133']])
Z([3,'renderWalletTips'])
Z([3,'$AF20'])
Z(z[135])
Z([[7],[3,'$compid__2134']])
Z([[7],[3,'$compid__2135']])
Z(z[104])
Z([[10],[[7],[3,'anonymousState__temp71']]])
Z(z[12])
Z([3,'renderJinXiRecommend'])
Z([[2,'||'],[[2,'||'],[[2,'!'],[[7],[3,'paidMemberRecommendData']]],[[2,'<'],[[7],[3,'_maxOrderDiscountAmount']],[[7],[3,'discountAmountFlag']]]],[[7],[3,'hasActivity']]])
Z([3,'jx-re-block'])
Z([[7],[3,'anonymousState__temp72']])
Z([3,'jx-re-block-l'])
Z([3,'$AF22'])
Z([3,'jx-re-block-title'])
Z([[7],[3,'$compid__2136']])
Z([[7],[3,'choosedOpenPaidMember']])
Z([3,'$AF25'])
Z([3,'jx-re-block-r'])
Z([[7],[3,'$compid__2137']])
Z(z[132])
Z([[7],[3,'$compid__2138']])
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'loading']])
Z([[7],[3,'$compid__2139']])
Z([[7],[3,'anonymousState__temp107']])
Z([3,'$AF29'])
Z([3,'$AF28'])
Z([3,'closeJinxiBuble'])
Z([3,'cs-scroll-view'])
Z([[7],[3,'scrollIntoView']])
Z([1,true])
Z([[7],[3,'anonymousState__temp108']])
Z([[2,'!'],[[7],[3,'isPc']]])
Z([[7],[3,'$compid__2140']])
Z([[6],[[7],[3,'products']],[3,'length']])
Z([[10],[[7],[3,'anonymousState__temp78']]])
Z(z[0])
Z([[10],[[7],[3,'anonymousState__temp79']]])
Z([3,'renderTopSticker'])
Z([[10],[[7],[3,'anonymousState__temp80']]])
Z(z[2])
Z([[7],[3,'anonymousState__temp111']])
Z([[10],[[7],[3,'anonymousState__temp81']]])
Z(z[12])
Z([[10],[[7],[3,'anonymousState__temp82']]])
Z(z[17])
Z([[10],[[7],[3,'anonymousState__temp83']]])
Z(z[22])
Z([[10],[[7],[3,'anonymousState__temp84']]])
Z([3,'renderCupSticker'])
Z([[10],[[7],[3,'anonymousState__temp85']]])
Z(z[35])
Z([[10],[[7],[3,'anonymousState__temp86']]])
Z(z[26])
Z([[7],[3,'optimiseCoupanPackagePos']])
Z([[10],[[7],[3,'anonymousState__temp87']]])
Z(z[65])
Z([[10],[[7],[3,'anonymousState__temp88']]])
Z(z[38])
Z(z[193])
Z([[10],[[7],[3,'anonymousState__temp89']]])
Z(z[65])
Z([3,'cs-contain-box-s'])
Z([[10],[[7],[3,'anonymousState__temp90']]])
Z(z[146])
Z([3,'cs-contain-box padding-top-8'])
Z([[7],[3,'anonymousState__temp112']])
Z([[10],[[7],[3,'anonymousState__temp91']]])
Z(z[44])
Z([[10],[[7],[3,'anonymousState__temp92']]])
Z(z[52])
Z([[10],[[7],[3,'anonymousState__temp93']]])
Z(z[60])
Z([[10],[[7],[3,'anonymousState__temp94']]])
Z(z[57])
Z([[10],[[7],[3,'anonymousState__temp95']]])
Z(z[87])
Z([[2,'&&'],[[6],[[7],[3,'mallProducts']],[3,'length']],[[6],[[7],[3,'products']],[3,'length']]])
Z([3,'cs-contain-box'])
Z([3,'phone'])
Z([[2,'!'],[[7],[3,'isTakeaway']]])
Z([[7],[3,'$compid__2141']])
Z([[10],[[7],[3,'anonymousState__temp96']]])
Z(z[68])
Z([[6],[[7],[3,'mallProducts']],[3,'length']])
Z([[10],[[7],[3,'anonymousState__temp97']]])
Z(z[72])
Z([[10],[[7],[3,'anonymousState__temp98']]])
Z(z[74])
Z([[7],[3,'hasProducts']])
Z([[10],[[7],[3,'anonymousState__temp99']]])
Z(z[88])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'mallProducts']],[3,'length']]],[[6],[[7],[3,'products']],[3,'length']]])
Z(z[217])
Z(z[218])
Z(z[219])
Z([[7],[3,'$compid__2142']])
Z([[10],[[7],[3,'anonymousState__temp100']]])
Z(z[68])
Z([[7],[3,'$compid__2143']])
Z(z[228])
Z([3,'cs-payment-box'])
Z([[7],[3,'showPackingMoalTip']])
Z([[10],[[7],[3,'anonymousState__temp101']]])
Z(z[133])
Z([[7],[3,'showWalletBottomTip']])
Z([[10],[[7],[3,'anonymousState__temp102']]])
Z(z[138])
Z([[2,'!'],[[7],[3,'showAdvBanner']]])
Z([[10],[[7],[3,'anonymousState__temp103']]])
Z(z[98])
Z([[7],[3,'showAdvBanner']])
Z([[10],[[7],[3,'anonymousState__temp104']]])
Z(z[100])
Z([[7],[3,'showBottomBar']])
Z([[10],[[7],[3,'anonymousState__temp105']]])
Z(z[93])
Z([[10],[[7],[3,'anonymousState__temp106']]])
Z(z[101])
Z([[7],[3,'data']])
Z([[7],[3,'showNetError']])
Z([[7],[3,'$compid__2144']])
Z([[7],[3,'$compid__2145']])
Z(z[64])
Z([3,'s-paid-member-coupon-box'])
Z([[2,'&&'],[[7],[3,'useJinxiCoupon']],[[2,'>'],[[7],[3,'useJinxiCouponNum']],[1,1]]])
Z([[7],[3,'showSubTag']])
Z(z[177])
Z(z[188])
Z(z[87])
Z([[2,'==='],[[7],[3,'source']],[1,'tea']])
Z([3,'total-count'])
Z([[2,'&&'],[[7],[3,'showSettTaxrate']],[[7],[3,'totalTaxFee']]])
Z([[7],[3,'$compid__2146']])
Z([[2,'&&'],[[7],[3,'showMenuTaxrate']],[[7],[3,'totalTaxFee']]])
Z([[7],[3,'$compid__2147']])
Z([[2,'!'],[[7],[3,'is_guest']]])
Z([3,'total-count-exp'])
Z([[2,'&&'],[[7],[3,'totalPoints']],[[2,'>'],[[7],[3,'totalPoints']],[1,0]]])
Z([[7],[3,'$compid__2148']])
Z([[7],[3,'$compid__2149']])
Z([[7],[3,'showInfoIcon']])
Z([[7],[3,'$compid__2150']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_23);return __WXML_GLOBAL__.ops_cached.$gwx2_23
}
function gz$gwx2_24(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_24)return __WXML_GLOBAL__.ops_cached.$gwx2_24
__WXML_GLOBAL__.ops_cached.$gwx2_24=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_24);return __WXML_GLOBAL__.ops_cached.$gwx2_24
}
function gz$gwx2_25(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_25)return __WXML_GLOBAL__.ops_cached.$gwx2_25
__WXML_GLOBAL__.ops_cached.$gwx2_25=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'showClearBtn']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_25);return __WXML_GLOBAL__.ops_cached.$gwx2_25
}
function gz$gwx2_26(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_26)return __WXML_GLOBAL__.ops_cached.$gwx2_26
__WXML_GLOBAL__.ops_cached.$gwx2_26=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'p-insert-address-scroll'])
Z([3,'always'])
Z([1,true])
Z([3,'p-insert-delivery-address-item-container'])
Z([[7],[3,'$compid__2057']])
Z([[7],[3,'$compid__2058']])
Z([3,'insert-delivery-address-box'])
Z([3,'goMapSearch'])
Z([3,'p-insert-delivery-address-wrap'])
Z([[7],[3,'anonymousState__temp9']])
Z([[7],[3,'perfeactAddressTip']])
Z([[2,'&&'],[[2,'==='],[[7],[3,'deviateStatus']],[1,2]],[[2,'!'],[[7],[3,'maintained']]]])
Z([[7],[3,'anonymousState__temp18']])
Z([[7],[3,'$compid__2059']])
Z([[2,'&&'],[[7],[3,'showHistoryPhoneList']],[[2,'>'],[[6],[[7],[3,'filterPhoneList']],[3,'length']],[1,0]]])
Z([[7],[3,'$compid__2060']])
Z([[7],[3,'$compid__2061']])
Z([3,'bdjdz'])
Z([[7],[3,'$compid__2062']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_26);return __WXML_GLOBAL__.ops_cached.$gwx2_26
}
function gz$gwx2_27(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_27)return __WXML_GLOBAL__.ops_cached.$gwx2_27
__WXML_GLOBAL__.ops_cached.$gwx2_27=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'invisible']]],[[7],[3,'option']]])
Z([[7],[3,'anonymousState__temp']])
Z([[7],[3,'isConfirmShopModal']])
Z([[7],[3,'showCheckbox']])
Z([[7],[3,'showCancel']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_27);return __WXML_GLOBAL__.ops_cached.$gwx2_27
}
function gz$gwx2_28(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_28)return __WXML_GLOBAL__.ops_cached.$gwx2_28
__WXML_GLOBAL__.ops_cached.$gwx2_28=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'discountPrice']])
Z([3,'renderClosureSelfBanner'])
Z([[7],[3,'$compid__1783']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_28);return __WXML_GLOBAL__.ops_cached.$gwx2_28
}
function gz$gwx2_29(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_29)return __WXML_GLOBAL__.ops_cached.$gwx2_29
__WXML_GLOBAL__.ops_cached.$gwx2_29=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_29);return __WXML_GLOBAL__.ops_cached.$gwx2_29
}
function gz$gwx2_30(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_30)return __WXML_GLOBAL__.ops_cached.$gwx2_30
__WXML_GLOBAL__.ops_cached.$gwx2_30=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'p-remark-page'])
Z([[7],[3,'$compid__1899']])
Z([[7],[3,'$compid__1898']])
Z([[7],[3,'$compid__1900']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_30);return __WXML_GLOBAL__.ops_cached.$gwx2_30
}
function gz$gwx2_31(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_31)return __WXML_GLOBAL__.ops_cached.$gwx2_31
__WXML_GLOBAL__.ops_cached.$gwx2_31=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'data']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_31);return __WXML_GLOBAL__.ops_cached.$gwx2_31
}
function gz$gwx2_32(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_32)return __WXML_GLOBAL__.ops_cached.$gwx2_32
__WXML_GLOBAL__.ops_cached.$gwx2_32=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'funPrivateccagz'])
Z([3,'p-map-search-scroll-item'])
Z([[7],[3,'anonymousState__temp']])
Z([3,'id'])
Z([[7],[3,'selected']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_32);return __WXML_GLOBAL__.ops_cached.$gwx2_32
}
function gz$gwx2_33(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_33)return __WXML_GLOBAL__.ops_cached.$gwx2_33
__WXML_GLOBAL__.ops_cached.$gwx2_33=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'c-map-search-kw-search'])
Z([[7],[3,'$compid__2860']])
Z([3,'idx'])
Z([3,'addr'])
Z([[7],[3,'loopArray1087']])
Z([3,'$LS__temp4'])
Z([[6],[[7],[3,'addr']],[3,'$compid__2859']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_33);return __WXML_GLOBAL__.ops_cached.$gwx2_33
}
function gz$gwx2_34(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_34)return __WXML_GLOBAL__.ops_cached.$gwx2_34
__WXML_GLOBAL__.ops_cached.$gwx2_34=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'c-map-search-bar'])
Z([3,'funPrivateccacz'])
Z([[2,'+'],[1,'c-map-search-bar-input-wrap'],[[2,'?:'],[[7],[3,'showCancelBtn']],[1,' c-map-search-bar-input-wrap-anim'],[1,'']]])
Z([[2,'&&'],[[7],[3,'isShowClearBtn']],[[7],[3,'showClearBtn']]])
Z([[7],[3,'isShowCancelBtn']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_34);return __WXML_GLOBAL__.ops_cached.$gwx2_34
}
function gz$gwx2_35(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_35)return __WXML_GLOBAL__.ops_cached.$gwx2_35
__WXML_GLOBAL__.ops_cached.$gwx2_35=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'p-map-search-wrap'])
Z([[7],[3,'$compid__2863']])
Z([3,'p-map-search-result'])
Z([[7],[3,'$compid__2864']])
Z([3,'idx'])
Z([3,'addr'])
Z([[7],[3,'loopArray1089']])
Z([3,'$LS__temp5'])
Z([[6],[[7],[3,'addr']],[3,'$compid__2862']])
Z([[7],[3,'isShowKeywordSearch']])
Z([[7],[3,'$compid__2865']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_35);return __WXML_GLOBAL__.ops_cached.$gwx2_35
}
function gz$gwx2_36(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_36)return __WXML_GLOBAL__.ops_cached.$gwx2_36
__WXML_GLOBAL__.ops_cached.$gwx2_36=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__1782']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_36);return __WXML_GLOBAL__.ops_cached.$gwx2_36
}
function gz$gwx2_37(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_37)return __WXML_GLOBAL__.ops_cached.$gwx2_37
__WXML_GLOBAL__.ops_cached.$gwx2_37=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2861']])
Z([3,'$AF0'])
Z([3,'p-address-list-item-container'])
Z([[7],[3,'anonymousState__temp']])
Z([[7],[3,'label']])
Z([[2,'!'],[[7],[3,'hideChange']]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_37);return __WXML_GLOBAL__.ops_cached.$gwx2_37
}
function gz$gwx2_38(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_38)return __WXML_GLOBAL__.ops_cached.$gwx2_38
__WXML_GLOBAL__.ops_cached.$gwx2_38=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2857']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_38);return __WXML_GLOBAL__.ops_cached.$gwx2_38
}
function gz$gwx2_39(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_39)return __WXML_GLOBAL__.ops_cached.$gwx2_39
__WXML_GLOBAL__.ops_cached.$gwx2_39=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2858']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_39);return __WXML_GLOBAL__.ops_cached.$gwx2_39
}
function gz$gwx2_40(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_40)return __WXML_GLOBAL__.ops_cached.$gwx2_40
__WXML_GLOBAL__.ops_cached.$gwx2_40=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2091']])
Z([[7],[3,'$compid__2092']])
Z([[7],[3,'$compid__2093']])
Z([3,'p-shopping-address'])
Z([[7],[3,'anonymousState__temp3']])
Z([3,'p-shopping-address-scroll'])
Z([1,true])
Z([[7],[3,'anonymousState__temp4']])
Z([[2,'!'],[[2,'!'],[[7],[3,'topTips']]]])
Z([[2,'!'],[[7],[3,'showOtherCities']]])
Z([3,'index'])
Z([3,'address'])
Z([[7],[3,'loopArray682']])
Z([3,'key'])
Z([[6],[[7],[3,'address']],[3,'$compid__2088']])
Z([[7],[3,'showOtherCities']])
Z(z[11])
Z(z[12])
Z([[7],[3,'loopArray683']])
Z(z[14])
Z([[6],[[7],[3,'address']],[3,'$compid__2089']])
Z(z[11])
Z(z[12])
Z([[7],[3,'loopArray684']])
Z(z[14])
Z([[6],[[7],[3,'address']],[3,'$compid__2090']])
Z([[10],[[7],[3,'anonymousState__temp']]])
Z([3,'renderButton'])
Z([[7],[3,'isEmpty']])
Z([[7],[3,'isShowModal']])
Z([[7],[3,'$compid__2094']])
Z([[7],[3,'isShowNeedLogin']])
Z([[7],[3,'$compid__2095']])
Z([[7],[3,'$compid__2096']])
Z([[7],[3,'isShowRnPermissionPop']])
Z([[7],[3,'$compid__2097']])
Z([[7],[3,'$compid__2098']])
Z([[7],[3,'showOrderModal']])
Z([[7],[3,'$compid__2099']])
Z([3,'bdjiz'])
Z([[7],[3,'$compid__2100']])
Z(z[28])
Z([[7],[3,'$compid__2101']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_40);return __WXML_GLOBAL__.ops_cached.$gwx2_40
}
function gz$gwx2_41(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_41)return __WXML_GLOBAL__.ops_cached.$gwx2_41
__WXML_GLOBAL__.ops_cached.$gwx2_41=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_41);return __WXML_GLOBAL__.ops_cached.$gwx2_41
}
function gz$gwx2_42(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_42)return __WXML_GLOBAL__.ops_cached.$gwx2_42
__WXML_GLOBAL__.ops_cached.$gwx2_42=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'$AF0'])
Z([3,'takeout-wrap'])
Z([3,'$AF1'])
Z([3,'takeout-model-box'])
Z([[2,'+'],[1,'takeout-modal '],[[7],[3,'cssName']]])
Z([[7],[3,'canScroll']])
Z([[2,'&&'],[[7],[3,'list']],[[6],[[7],[3,'list']],[3,'length']]])
Z([[2,'>='],[[6],[[7],[3,'list']],[3,'length']],[1,4]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_42);return __WXML_GLOBAL__.ops_cached.$gwx2_42
}
__WXML_GLOBAL__.ops_set.$gwx2=z;
__WXML_GLOBAL__.ops_init.$gwx2=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/index/cloud_settlement/components/SheetContentModal/index.wxml','./pages/index/cloud_settlement/components/choose_takeaway_shop/_component/item_shop.wxml','./pages/index/cloud_settlement/components/choose_takeaway_shop/_component/status_tag.wxml','./pages/index/cloud_settlement/components/choose_takeaway_shop/index.wxml','./pages/index/cloud_settlement/components/enterprise_discount/index.wxml','./pages/index/cloud_settlement/components/goods_item/index.wxml','./pages/index/cloud_settlement/components/header_address/index.wxml','./pages/index/cloud_settlement/components/heytea_lists/index.wxml','./pages/index/cloud_settlement/components/list_modal/list_modal.wxml','./pages/index/cloud_settlement/components/mix_pay/index.wxml','./pages/index/cloud_settlement/components/modal/aModal.wxml','./pages/index/cloud_settlement/components/mode_item/index.wxml','./pages/index/cloud_settlement/components/order_time/index.wxml','./pages/index/cloud_settlement/components/payconfirm_modal/index.wxml','./pages/index/cloud_settlement/components/phone_put/index.wxml','./pages/index/cloud_settlement/components/sett_tips/index.wxml','./pages/index/cloud_settlement/components/showcase/index.wxml','./pages/index/cloud_settlement/components/skeleton/index.wxml','./pages/index/cloud_settlement/components/user_address/index.wxml','./pages/index/cloud_settlement/components/wallet_pop/index.wxml','./pages/index/cloud_settlement/cup_sticker/index.wxml','./pages/index/cloud_settlement/cup_sticker/new_cup_model.wxml','./pages/index/cloud_settlement/index.wxml','./pages/index/cloud_settlement/insert_address/_insert_address/history_phone_list.wxml','./pages/index/cloud_settlement/insert_address/_insert_address/insert_address_item.wxml','./pages/index/cloud_settlement/insert_address/index.wxml','./pages/index/cloud_settlement/modal/modal.wxml','./pages/index/cloud_settlement/package_fee_details/index.wxml','./pages/index/cloud_settlement/preview_premium_member/index.wxml','./pages/index/cloud_settlement/remark/index.wxml','./pages/index/cloud_settlement/remark/quick_remark.wxml','./pages/index/cloud_settlement/select_address/_select_address/_map_search/address_item.wxml','./pages/index/cloud_settlement/select_address/_select_address/_map_search/keyword_search.wxml','./pages/index/cloud_settlement/select_address/_select_address/_map_search/search_bar.wxml','./pages/index/cloud_settlement/select_address/_select_address/map_search.wxml','./pages/index/cloud_settlement/select_address/index.wxml','./pages/index/cloud_settlement/shopping_address/_shoppinng_address/address_list_item.wxml','./pages/index/cloud_settlement/shopping_address/_shoppinng_address/no_support_modal.wxml','./pages/index/cloud_settlement/shopping_address/_shoppinng_address/olympic_address_modal.wxml','./pages/index/cloud_settlement/shopping_address/index.wxml','./pages/index/cloud_settlement/shopping_address/location_access_allow/index.wxml','./pages/index/cloud_settlement/shopping_address/no_shop_tip.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_n('sheet-modal')
_rz(z,xC,'compid',1,e,s,gg)
var oD=_n('adapter-xr-empty')
_rz(z,oD,'compid',2,e,s,gg)
_(xC,oD)
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx2_2()
var cF=_v()
_(r,cF)
if(_oz(z,0,e,s,gg)){cF.wxVkey=1
var hG=_n('view')
_rz(z,hG,'class',1,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,2,e,s,gg)){oH.wxVkey=1
}
var cI=_mz(z,'view',['catchtap',3,'class',1],[],e,s,gg)
var bO=_n('view')
_rz(z,bO,'class',5,e,s,gg)
var oP=_v()
_(bO,oP)
if(_oz(z,6,e,s,gg)){oP.wxVkey=1
}
var xQ=_v()
_(bO,xQ)
if(_oz(z,7,e,s,gg)){xQ.wxVkey=1
}
else{xQ.wxVkey=2
var oR=_v()
_(xQ,oR)
if(_oz(z,8,e,s,gg)){oR.wxVkey=1
}
oR.wxXCkey=1
}
xQ.wxXCkey=1
oP.wxXCkey=1
_(cI,bO)
var oJ=_v()
_(cI,oJ)
if(_oz(z,9,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,10,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(cI,aL)
if(_oz(z,11,e,s,gg)){aL.wxVkey=1
var fS=_v()
_(aL,fS)
var cT=function(oV,hU,cW,gg){
var lY=_n('status-tag')
_rz(z,lY,'compid',16,oV,hU,gg)
_(cW,lY)
return cW
}
fS.wxXCkey=4
_2z(z,14,cT,e,s,gg,fS,'item','i','$LS__temp9')
}
var tM=_v()
_(cI,tM)
if(_oz(z,17,e,s,gg)){tM.wxVkey=1
}
var eN=_v()
_(cI,eN)
if(_oz(z,18,e,s,gg)){eN.wxVkey=1
var aZ=_v()
_(eN,aZ)
var t1=function(b3,e2,o4,gg){
var o6=_v()
_(o4,o6)
if(_oz(z,23,b3,e2,gg)){o6.wxVkey=1
}
o6.wxXCkey=1
return o4
}
aZ.wxXCkey=2
_2z(z,21,t1,e,s,gg,aZ,'item','idx','id')
}
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
aL.wxXCkey=3
tM.wxXCkey=1
eN.wxXCkey=1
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
var z=gz$gwx2_3()
var c8=_v()
_(r,c8)
if(_oz(z,0,e,s,gg)){c8.wxVkey=1
}
c8.wxXCkey=1
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
d_[x[3]]["renderClosureHeader"]=function(e,s,r,gg){
var z=gz$gwx2_4()
var b=x[3]+':renderClosureHeader'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/components/choose_takeaway_shop/index.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["renderClosureShopList"]=function(e,s,r,gg){
var z=gz$gwx2_4()
var b=x[3]+':renderClosureShopList'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/components/choose_takeaway_shop/index.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,9,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_n('item-shop')
_rz(z,cI,'compid',14,cF,fE,gg)
_(hG,cI)
return hG
}
xC.wxXCkey=4
_2z(z,12,oD,e,s,gg,xC,'item','index','$LS__temp7')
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
var m3=function(e,s,r,gg){
var z=gz$gwx2_4()
var o0=_v()
_(r,o0)
if(_oz(z,0,e,s,gg)){o0.wxVkey=1
var cAB=_n('modal')
_rz(z,cAB,'compid',1,e,s,gg)
var oBB=_n('view')
_rz(z,oBB,'class',2,e,s,gg)
var lCB=_v()
_(oBB,lCB)
var aDB=_oz(z,4,e,s,gg)
var tEB=_gd(x[3],aDB,e_,d_)
if(tEB){
var eFB=_1z(z,3,e,s,gg) || {}
var cur_globalf=gg.f
lCB.wxXCkey=3
tEB(eFB,eFB,lCB,gg)
gg.f=cur_globalf
}
else _w(aDB,x[3],1,193)
var bGB=_v()
_(oBB,bGB)
var oHB=_oz(z,6,e,s,gg)
var xIB=_gd(x[3],oHB,e_,d_)
if(xIB){
var oJB=_1z(z,5,e,s,gg) || {}
var cur_globalf=gg.f
bGB.wxXCkey=3
xIB(oJB,oJB,bGB,gg)
gg.f=cur_globalf
}
else _w(oHB,x[3],1,274)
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
var z=gz$gwx2_5()
var cLB=_v()
_(r,cLB)
if(_oz(z,0,e,s,gg)){cLB.wxVkey=1
}
cLB.wxXCkey=1
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx2_6()
var oNB=_v()
_(r,oNB)
if(_oz(z,0,e,s,gg)){oNB.wxVkey=1
var cOB=_v()
_(oNB,cOB)
if(_oz(z,1,e,s,gg)){cOB.wxVkey=1
var oPB=_n('view')
_rz(z,oPB,'class',2,e,s,gg)
var lQB=_v()
_(oPB,lQB)
if(_oz(z,3,e,s,gg)){lQB.wxVkey=1
}
var aRB=_n('view')
_rz(z,aRB,'class',4,e,s,gg)
var oVB=_n('view')
_rz(z,oVB,'class',5,e,s,gg)
var xWB=_n('view')
_rz(z,xWB,'class',6,e,s,gg)
var oXB=_v()
_(xWB,oXB)
if(_oz(z,7,e,s,gg)){oXB.wxVkey=1
}
var fYB=_v()
_(xWB,fYB)
if(_oz(z,8,e,s,gg)){fYB.wxVkey=1
}
oXB.wxXCkey=1
fYB.wxXCkey=1
_(oVB,xWB)
var cZB=_n('view')
_rz(z,cZB,'class',9,e,s,gg)
var h1B=_v()
_(cZB,h1B)
if(_oz(z,10,e,s,gg)){h1B.wxVkey=1
}
var o2B=_v()
_(cZB,o2B)
if(_oz(z,11,e,s,gg)){o2B.wxVkey=1
var c3B=_n('heytea-image')
_rz(z,c3B,'compid',12,e,s,gg)
_(o2B,c3B)
}
h1B.wxXCkey=1
o2B.wxXCkey=1
o2B.wxXCkey=3
_(oVB,cZB)
_(aRB,oVB)
var tSB=_v()
_(aRB,tSB)
if(_oz(z,13,e,s,gg)){tSB.wxVkey=1
var o4B=_n('view')
_rz(z,o4B,'class',14,e,s,gg)
var a6B=_n('view')
_rz(z,a6B,'class',15,e,s,gg)
var t7B=_v()
_(a6B,t7B)
if(_oz(z,16,e,s,gg)){t7B.wxVkey=1
}
var e8B=_v()
_(a6B,e8B)
if(_oz(z,17,e,s,gg)){e8B.wxVkey=1
}
t7B.wxXCkey=1
e8B.wxXCkey=1
_(o4B,a6B)
var l5B=_v()
_(o4B,l5B)
if(_oz(z,18,e,s,gg)){l5B.wxVkey=1
}
l5B.wxXCkey=1
_(tSB,o4B)
}
var eTB=_v()
_(aRB,eTB)
if(_oz(z,19,e,s,gg)){eTB.wxVkey=1
var b9B=_n('view')
_rz(z,b9B,'class',20,e,s,gg)
var o0B=_v()
_(b9B,o0B)
if(_oz(z,21,e,s,gg)){o0B.wxVkey=1
}
var xAC=_v()
_(b9B,xAC)
if(_oz(z,22,e,s,gg)){xAC.wxVkey=1
}
var oBC=_v()
_(b9B,oBC)
if(_oz(z,23,e,s,gg)){oBC.wxVkey=1
}
o0B.wxXCkey=1
xAC.wxXCkey=1
oBC.wxXCkey=1
_(eTB,b9B)
}
var bUB=_v()
_(aRB,bUB)
if(_oz(z,24,e,s,gg)){bUB.wxVkey=1
}
tSB.wxXCkey=1
eTB.wxXCkey=1
bUB.wxXCkey=1
_(oPB,aRB)
lQB.wxXCkey=1
_(cOB,oPB)
}
else{cOB.wxVkey=2
}
cOB.wxXCkey=1
cOB.wxXCkey=3
}
oNB.wxXCkey=1
oNB.wxXCkey=3
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx2_7()
var cDC=_v()
_(r,cDC)
if(_oz(z,0,e,s,gg)){cDC.wxVkey=1
var hEC=_n('view')
_rz(z,hEC,'class',1,e,s,gg)
var oFC=_v()
_(hEC,oFC)
if(_oz(z,2,e,s,gg)){oFC.wxVkey=1
}
var cGC=_v()
_(hEC,cGC)
if(_oz(z,3,e,s,gg)){cGC.wxVkey=1
}
oFC.wxXCkey=1
cGC.wxXCkey=1
_(cDC,hEC)
}
cDC.wxXCkey=1
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
d_[x[7]]["renderProductList"]=function(e,s,r,gg){
var z=gz$gwx2_8()
var b=x[7]+':renderProductList'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/components/heytea_lists/index.wxml"],"",1)
if(p_[b]){_wl(b,x[7]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
if(_oz(z,5,fE,oD,gg)){oH.wxVkey=1
var oJ=_n('goods-item')
_rz(z,oJ,'compid',6,fE,oD,gg)
_(oH,oJ)
}
var cI=_v()
_(cF,cI)
if(_oz(z,7,fE,oD,gg)){cI.wxVkey=1
var lK=_n('goods-set-meal')
_rz(z,lK,'compid',8,fE,oD,gg)
_(cI,lK)
}
else{cI.wxVkey=2
}
oH.wxXCkey=1
oH.wxXCkey=3
cI.wxXCkey=1
cI.wxXCkey=3
return cF
}
oB.wxXCkey=4
_2z(z,3,xC,e,s,gg,oB,'goods','goodsIndex','$LS__temp2')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m7=function(e,s,r,gg){
var z=gz$gwx2_8()
var lIC=_v()
_(r,lIC)
if(_oz(z,10,e,s,gg)){lIC.wxVkey=1
var aJC=_v()
_(lIC,aJC)
var tKC=function(bMC,eLC,oNC,gg){
var oPC=_n('view')
_rz(z,oPC,'class',15,bMC,eLC,gg)
var fQC=_v()
_(oPC,fQC)
if(_oz(z,16,bMC,eLC,gg)){fQC.wxVkey=1
}
var hSC=_v()
_(oPC,hSC)
var oTC=_oz(z,18,bMC,eLC,gg)
var cUC=_gd(x[7],oTC,e_,d_)
if(cUC){
var oVC=_1z(z,17,bMC,eLC,gg) || {}
var cur_globalf=gg.f
hSC.wxXCkey=3
cUC(oVC,oVC,hSC,gg)
gg.f=cur_globalf
}
else _w(oTC,x[7],1,850)
var cRC=_v()
_(oPC,cRC)
if(_oz(z,19,bMC,eLC,gg)){cRC.wxVkey=1
}
fQC.wxXCkey=1
cRC.wxXCkey=1
_(oNC,oPC)
return oNC
}
aJC.wxXCkey=2
_2z(z,13,tKC,e,s,gg,aJC,'group','groupIndex','$LS__temp8')
}
lIC.wxXCkey=1
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx2_9()
var aXC=_v()
_(r,aXC)
if(_oz(z,0,e,s,gg)){aXC.wxVkey=1
var tYC=_n('ht-modal')
_rz(z,tYC,'compid',1,e,s,gg)
var eZC=_n('view')
_rz(z,eZC,'class',2,e,s,gg)
var b1C=_v()
_(eZC,b1C)
if(_oz(z,3,e,s,gg)){b1C.wxVkey=1
}
var x3C=_mz(z,'scroll-view',['class',4,'enableFlex',1,'scrollY',2],[],e,s,gg)
var o4C=_v()
_(x3C,o4C)
if(_oz(z,7,e,s,gg)){o4C.wxVkey=1
}
var f5C=_v()
_(x3C,f5C)
if(_oz(z,8,e,s,gg)){f5C.wxVkey=1
var c6C=_v()
_(f5C,c6C)
var h7C=function(c9C,o8C,o0C,gg){
var aBD=_n('view')
_rz(z,aBD,'class',13,c9C,o8C,gg)
var tCD=_v()
_(aBD,tCD)
if(_oz(z,14,c9C,o8C,gg)){tCD.wxVkey=1
}
var eDD=_v()
_(aBD,eDD)
if(_oz(z,15,c9C,o8C,gg)){eDD.wxVkey=1
}
tCD.wxXCkey=1
eDD.wxXCkey=1
_(o0C,aBD)
return o0C
}
c6C.wxXCkey=2
_2z(z,11,h7C,e,s,gg,c6C,'item','idx','idx')
}
o4C.wxXCkey=1
f5C.wxXCkey=1
_(eZC,x3C)
var o2C=_v()
_(eZC,o2C)
if(_oz(z,16,e,s,gg)){o2C.wxVkey=1
}
b1C.wxXCkey=1
o2C.wxXCkey=1
_(tYC,eZC)
_(aXC,tYC)
}
aXC.wxXCkey=1
aXC.wxXCkey=3
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx2_10()
var oFD=_v()
_(r,oFD)
if(_oz(z,0,e,s,gg)){oFD.wxVkey=1
var xGD=_mz(z,'view',['class',1,'id',1],[],e,s,gg)
var oHD=_n('view')
_rz(z,oHD,'class',3,e,s,gg)
var cJD=_n('heytea-image')
_rz(z,cJD,'compid',4,e,s,gg)
_(oHD,cJD)
var fID=_v()
_(oHD,fID)
if(_oz(z,5,e,s,gg)){fID.wxVkey=1
var hKD=_mz(z,'view',['bindtap',6,'class',1],[],e,s,gg)
var oLD=_v()
_(hKD,oLD)
if(_oz(z,8,e,s,gg)){oLD.wxVkey=1
}
oLD.wxXCkey=1
_(fID,hKD)
}
fID.wxXCkey=1
_(xGD,oHD)
var cMD=_v()
_(xGD,cMD)
if(_oz(z,9,e,s,gg)){cMD.wxVkey=1
var oND=_mz(z,'view',['bindtap',10,'class',1],[],e,s,gg)
var lOD=_v()
_(oND,lOD)
if(_oz(z,12,e,s,gg)){lOD.wxVkey=1
}
lOD.wxXCkey=1
_(cMD,oND)
}
else{cMD.wxVkey=2
var aPD=_v()
_(cMD,aPD)
if(_oz(z,13,e,s,gg)){aPD.wxVkey=1
}
aPD.wxXCkey=1
}
cMD.wxXCkey=1
_(oFD,xGD)
}
oFD.wxXCkey=1
oFD.wxXCkey=3
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx2_11()
var eRD=_v()
_(r,eRD)
if(_oz(z,0,e,s,gg)){eRD.wxVkey=1
var bSD=_v()
_(eRD,bSD)
if(_oz(z,1,e,s,gg)){bSD.wxVkey=1
var oTD=_v()
_(bSD,oTD)
if(_oz(z,2,e,s,gg)){oTD.wxVkey=1
}
oTD.wxXCkey=1
}
bSD.wxXCkey=1
}
eRD.wxXCkey=1
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx2_12()
var oVD=_v()
_(r,oVD)
if(_oz(z,0,e,s,gg)){oVD.wxVkey=1
var fWD=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var cXD=_n('view')
_rz(z,cXD,'class',3,e,s,gg)
var hYD=_v()
_(cXD,hYD)
if(_oz(z,4,e,s,gg)){hYD.wxVkey=1
}
var oZD=_v()
_(cXD,oZD)
if(_oz(z,5,e,s,gg)){oZD.wxVkey=1
}
hYD.wxXCkey=1
oZD.wxXCkey=1
_(fWD,cXD)
var c1D=_n('view')
_rz(z,c1D,'class',6,e,s,gg)
var a4D=_v()
_(c1D,a4D)
if(_oz(z,7,e,s,gg)){a4D.wxVkey=1
var t5D=_n('rotate-view')
_rz(z,t5D,'compid',8,e,s,gg)
_(a4D,t5D)
}
else{a4D.wxVkey=2
var e6D=_v()
_(a4D,e6D)
if(_oz(z,9,e,s,gg)){e6D.wxVkey=1
var b7D=_n('slot')
_rz(z,b7D,'name',10,e,s,gg)
_(e6D,b7D)
}
else{e6D.wxVkey=2
}
e6D.wxXCkey=1
}
a4D.wxXCkey=1
a4D.wxXCkey=3
var o2D=_v()
_(c1D,o2D)
if(_oz(z,11,e,s,gg)){o2D.wxVkey=1
}
var l3D=_v()
_(c1D,l3D)
if(_oz(z,12,e,s,gg)){l3D.wxVkey=1
}
o2D.wxXCkey=1
l3D.wxXCkey=1
_(fWD,c1D)
_(oVD,fWD)
}
oVD.wxXCkey=1
oVD.wxXCkey=3
return r
}
e_[x[11]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
d_[x[12]]["renderClosureSpecialTip"]=function(e,s,r,gg){
var z=gz$gwx2_13()
var b=x[12]+':renderClosureSpecialTip'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/components/order_time/index.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[12]]["renderClosureTakeawayRemind"]=function(e,s,r,gg){
var z=gz$gwx2_13()
var b=x[12]+':renderClosureTakeawayRemind'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/components/order_time/index.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_n('heytea-image')
_rz(z,oB,'compid',37,e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[12]]["renderClosurePriorityTipTop"]=function(e,s,r,gg){
var z=gz$gwx2_13()
var b=x[12]+':renderClosurePriorityTipTop'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/components/order_time/index.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_n('heytea-image')
_rz(z,oB,'compid',39,e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[12]]["renderClosurePriorityTip"]=function(e,s,r,gg){
var z=gz$gwx2_13()
var b=x[12]+':renderClosurePriorityTip'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/components/order_time/index.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,41,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m12=function(e,s,r,gg){
var z=gz$gwx2_13()
var x9D=_v()
_(r,x9D)
if(_oz(z,0,e,s,gg)){x9D.wxVkey=1
var o0D=_v()
_(x9D,o0D)
if(_oz(z,1,e,s,gg)){o0D.wxVkey=1
var oDE=_v()
_(o0D,oDE)
var cEE=_oz(z,3,e,s,gg)
var oFE=_gd(x[12],cEE,e_,d_)
if(oFE){
var lGE=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
oDE.wxXCkey=3
oFE(lGE,lGE,oDE,gg)
gg.f=cur_globalf
}
else _w(cEE,x[12],1,165)
}
var aHE=_v()
_(x9D,aHE)
var tIE=function(bKE,eJE,oLE,gg){
var oNE=_v()
_(oLE,oNE)
if(_oz(z,8,bKE,eJE,gg)){oNE.wxVkey=1
}
else{oNE.wxVkey=2
var fOE=_v()
_(oNE,fOE)
if(_oz(z,9,bKE,eJE,gg)){fOE.wxVkey=1
var cPE=_mz(z,'view',['class',10,'style',1],[],bKE,eJE,gg)
var hQE=_v()
_(cPE,hQE)
if(_oz(z,12,bKE,eJE,gg)){hQE.wxVkey=1
}
var oRE=_v()
_(cPE,oRE)
if(_oz(z,13,bKE,eJE,gg)){oRE.wxVkey=1
var lUE=_v()
_(oRE,lUE)
if(_oz(z,14,bKE,eJE,gg)){lUE.wxVkey=1
var aVE=_n('heytea-image')
_rz(z,aVE,'compid',15,bKE,eJE,gg)
_(lUE,aVE)
}
lUE.wxXCkey=1
lUE.wxXCkey=3
}
var cSE=_v()
_(cPE,cSE)
if(_oz(z,16,bKE,eJE,gg)){cSE.wxVkey=1
var tWE=_mz(z,'view',['bindtap',17,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3],[],bKE,eJE,gg)
var eXE=_v()
_(tWE,eXE)
if(_oz(z,21,bKE,eJE,gg)){eXE.wxVkey=1
}
eXE.wxXCkey=1
_(cSE,tWE)
}
var oTE=_v()
_(cPE,oTE)
if(_oz(z,22,bKE,eJE,gg)){oTE.wxVkey=1
var bYE=_n('heytea-image')
_rz(z,bYE,'compid',23,bKE,eJE,gg)
_(oTE,bYE)
}
hQE.wxXCkey=1
oRE.wxXCkey=1
oRE.wxXCkey=3
cSE.wxXCkey=1
oTE.wxXCkey=1
oTE.wxXCkey=3
_(fOE,cPE)
}
else{fOE.wxVkey=2
var oZE=_v()
_(fOE,oZE)
if(_oz(z,24,bKE,eJE,gg)){oZE.wxVkey=1
var x1E=_v()
_(oZE,x1E)
if(_oz(z,25,bKE,eJE,gg)){x1E.wxVkey=1
}
x1E.wxXCkey=1
}
else{oZE.wxVkey=2
}
oZE.wxXCkey=1
}
fOE.wxXCkey=1
fOE.wxXCkey=3
}
oNE.wxXCkey=1
oNE.wxXCkey=3
return oLE
}
aHE.wxXCkey=4
_2z(z,6,tIE,e,s,gg,aHE,'item','__index0','$LS__temp6')
var fAE=_v()
_(x9D,fAE)
if(_oz(z,26,e,s,gg)){fAE.wxVkey=1
var o2E=_v()
_(fAE,o2E)
var f3E=_oz(z,28,e,s,gg)
var c4E=_gd(x[12],f3E,e_,d_)
if(c4E){
var h5E=_1z(z,27,e,s,gg) || {}
var cur_globalf=gg.f
o2E.wxXCkey=3
c4E(h5E,h5E,o2E,gg)
gg.f=cur_globalf
}
else _w(f3E,x[12],1,2794)
}
var cBE=_v()
_(x9D,cBE)
if(_oz(z,29,e,s,gg)){cBE.wxVkey=1
var o6E=_v()
_(cBE,o6E)
var c7E=_oz(z,31,e,s,gg)
var o8E=_gd(x[12],c7E,e_,d_)
if(o8E){
var l9E=_1z(z,30,e,s,gg) || {}
var cur_globalf=gg.f
o6E.wxXCkey=3
o8E(l9E,l9E,o6E,gg)
gg.f=cur_globalf
}
else _w(c7E,x[12],1,2943)
}
var hCE=_v()
_(x9D,hCE)
if(_oz(z,32,e,s,gg)){hCE.wxVkey=1
var a0E=_v()
_(hCE,a0E)
var tAF=_oz(z,34,e,s,gg)
var eBF=_gd(x[12],tAF,e_,d_)
if(eBF){
var bCF=_1z(z,33,e,s,gg) || {}
var cur_globalf=gg.f
a0E.wxXCkey=3
eBF(bCF,bCF,a0E,gg)
gg.f=cur_globalf
}
else _w(tAF,x[12],1,3075)
}
o0D.wxXCkey=1
fAE.wxXCkey=1
cBE.wxXCkey=1
hCE.wxXCkey=1
}
x9D.wxXCkey=1
x9D.wxXCkey=3
return r
}
e_[x[12]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx2_14()
var xEF=_v()
_(r,xEF)
if(_oz(z,0,e,s,gg)){xEF.wxVkey=1
var oFF=_n('pop-up')
_rz(z,oFF,'compid',1,e,s,gg)
var fGF=_v()
_(oFF,fGF)
if(_oz(z,2,e,s,gg)){fGF.wxVkey=1
}
fGF.wxXCkey=1
_(xEF,oFF)
}
xEF.wxXCkey=1
xEF.wxXCkey=3
return r
}
e_[x[13]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx2_15()
var hIF=_v()
_(r,hIF)
if(_oz(z,0,e,s,gg)){hIF.wxVkey=1
}
hIF.wxXCkey=1
return r
}
e_[x[14]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
var m15=function(e,s,r,gg){
var z=gz$gwx2_16()
var cKF=_v()
_(r,cKF)
if(_oz(z,0,e,s,gg)){cKF.wxVkey=1
}
cKF.wxXCkey=1
return r
}
e_[x[15]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
var m16=function(e,s,r,gg){
var z=gz$gwx2_17()
var lMF=_v()
_(r,lMF)
if(_oz(z,0,e,s,gg)){lMF.wxVkey=1
var aNF=_v()
_(lMF,aNF)
if(_oz(z,1,e,s,gg)){aNF.wxVkey=1
}
else{aNF.wxVkey=2
var tOF=_v()
_(aNF,tOF)
if(_oz(z,2,e,s,gg)){tOF.wxVkey=1
var ePF=_v()
_(tOF,ePF)
var bQF=function(xSF,oRF,oTF,gg){
var cVF=_n('view')
_rz(z,cVF,'class',7,xSF,oRF,gg)
var hWF=_v()
_(cVF,hWF)
if(_oz(z,8,xSF,oRF,gg)){hWF.wxVkey=1
}
var oXF=_n('view')
_rz(z,oXF,'class',9,xSF,oRF,gg)
var cYF=_v()
_(oXF,cYF)
if(_oz(z,10,xSF,oRF,gg)){cYF.wxVkey=1
}
var oZF=_n('adder-subtracter')
_rz(z,oZF,'compid',11,xSF,oRF,gg)
_(oXF,oZF)
cYF.wxXCkey=1
_(cVF,oXF)
hWF.wxXCkey=1
_(oTF,cVF)
return oTF
}
ePF.wxXCkey=4
_2z(z,5,bQF,e,s,gg,ePF,'product','index','key')
}
tOF.wxXCkey=1
tOF.wxXCkey=3
}
aNF.wxXCkey=1
aNF.wxXCkey=3
}
lMF.wxXCkey=1
lMF.wxXCkey=3
return r
}
e_[x[16]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
var m17=function(e,s,r,gg){
var z=gz$gwx2_18()
var a2F=_v()
_(r,a2F)
if(_oz(z,0,e,s,gg)){a2F.wxVkey=1
}
a2F.wxXCkey=1
return r
}
e_[x[17]]={f:m17,j:[],i:[],ti:[],ic:[]}
d_[x[18]]={}
var m18=function(e,s,r,gg){
var z=gz$gwx2_19()
var e4F=_v()
_(r,e4F)
if(_oz(z,0,e,s,gg)){e4F.wxVkey=1
var b5F=_mz(z,'view',['bindtap',1,'class',1,'style',2],[],e,s,gg)
var o6F=_v()
_(b5F,o6F)
if(_oz(z,4,e,s,gg)){o6F.wxVkey=1
}
var x7F=_v()
_(b5F,x7F)
if(_oz(z,5,e,s,gg)){x7F.wxVkey=1
}
o6F.wxXCkey=1
x7F.wxXCkey=1
_(e4F,b5F)
}
e4F.wxXCkey=1
return r
}
e_[x[18]]={f:m18,j:[],i:[],ti:[],ic:[]}
d_[x[19]]={}
var m19=function(e,s,r,gg){
var z=gz$gwx2_20()
var f9F=_v()
_(r,f9F)
if(_oz(z,0,e,s,gg)){f9F.wxVkey=1
var c0F=_n('ht-modal')
_rz(z,c0F,'compid',1,e,s,gg)
var hAG=_mz(z,'view',['catchtap',2,'class',1],[],e,s,gg)
var cCG=_n('verify-code')
_rz(z,cCG,'compid',4,e,s,gg)
_(hAG,cCG)
var oBG=_v()
_(hAG,oBG)
if(_oz(z,5,e,s,gg)){oBG.wxVkey=1
}
oBG.wxXCkey=1
_(c0F,hAG)
_(f9F,c0F)
}
f9F.wxXCkey=1
f9F.wxXCkey=3
return r
}
e_[x[19]]={f:m19,j:[],i:[],ti:[],ic:[]}
d_[x[20]]={}
d_[x[20]]["renderClosureSkeleton"]=function(e,s,r,gg){
var z=gz$gwx2_21()
var b=x[20]+':renderClosureSkeleton'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/cup_sticker/index.wxml"],"",1)
if(p_[b]){_wl(b,x[20]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m20=function(e,s,r,gg){
var z=gz$gwx2_21()
var lEG=_v()
_(r,lEG)
if(_oz(z,0,e,s,gg)){lEG.wxVkey=1
var aFG=_n('view')
_rz(z,aFG,'class',1,e,s,gg)
var tGG=_n('navbar')
_rz(z,tGG,'compid',2,e,s,gg)
_(aFG,tGG)
var eHG=_n('view')
_rz(z,eHG,'class',3,e,s,gg)
var bIG=_v()
_(eHG,bIG)
if(_oz(z,4,e,s,gg)){bIG.wxVkey=1
}
var xKG=_mz(z,'view',['bindtap',5,'class',1],[],e,s,gg)
var oLG=_v()
_(xKG,oLG)
if(_oz(z,7,e,s,gg)){oLG.wxVkey=1
}
var fMG=_v()
_(xKG,fMG)
if(_oz(z,8,e,s,gg)){fMG.wxVkey=1
}
var cNG=_v()
_(xKG,cNG)
if(_oz(z,9,e,s,gg)){cNG.wxVkey=1
}
oLG.wxXCkey=1
fMG.wxXCkey=1
cNG.wxXCkey=1
_(eHG,xKG)
var hOG=_n('view')
_rz(z,hOG,'class',10,e,s,gg)
var oPG=_v()
_(hOG,oPG)
if(_oz(z,11,e,s,gg)){oPG.wxVkey=1
var oRG=_n('new-cup-model')
_rz(z,oRG,'compid',12,e,s,gg)
_(oPG,oRG)
}
var lSG=_mz(z,'view',['class',13,'style',1],[],e,s,gg)
var aTG=_v()
_(lSG,aTG)
if(_oz(z,15,e,s,gg)){aTG.wxVkey=1
var eVG=_v()
_(aTG,eVG)
var bWG=function(xYG,oXG,oZG,gg){
var c2G=_n('view')
_rz(z,c2G,'class',20,xYG,oXG,gg)
var h3G=_v()
_(c2G,h3G)
if(_oz(z,21,xYG,oXG,gg)){h3G.wxVkey=1
}
var o4G=_v()
_(c2G,o4G)
if(_oz(z,22,xYG,oXG,gg)){o4G.wxVkey=1
}
else{o4G.wxVkey=2
var c5G=_v()
_(o4G,c5G)
if(_oz(z,23,xYG,oXG,gg)){c5G.wxVkey=1
}
c5G.wxXCkey=1
}
o4G.wxXCkey=1
h3G.wxXCkey=1
_(oZG,c2G)
return oZG
}
eVG.wxXCkey=2
_2z(z,18,bWG,e,s,gg,eVG,'li','index','$LS__temp11')
}
var tUG=_v()
_(lSG,tUG)
if(_oz(z,24,e,s,gg)){tUG.wxVkey=1
}
aTG.wxXCkey=1
tUG.wxXCkey=1
_(hOG,lSG)
var cQG=_v()
_(hOG,cQG)
if(_oz(z,25,e,s,gg)){cQG.wxVkey=1
}
oPG.wxXCkey=1
oPG.wxXCkey=3
cQG.wxXCkey=1
_(eHG,hOG)
var oJG=_v()
_(eHG,oJG)
if(_oz(z,26,e,s,gg)){oJG.wxVkey=1
}
bIG.wxXCkey=1
oJG.wxXCkey=1
_(aFG,eHG)
var o6G=_n('content-sheet')
_rz(z,o6G,'compid',27,e,s,gg)
_(aFG,o6G)
var l7G=_n('ht-modal')
_rz(z,l7G,'compid',28,e,s,gg)
var a8G=_mz(z,'view',['catchtouchmove',29,'class',1],[],e,s,gg)
var t9G=_v()
_(a8G,t9G)
var e0G=function(oBH,bAH,xCH,gg){
var fEH=_mz(z,'view',['bindtap',34,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3],[],oBH,bAH,gg)
var cFH=_v()
_(fEH,cFH)
if(_oz(z,39,oBH,bAH,gg)){cFH.wxVkey=1
}
var hGH=_v()
_(fEH,hGH)
if(_oz(z,40,oBH,bAH,gg)){hGH.wxVkey=1
}
cFH.wxXCkey=1
hGH.wxXCkey=1
_(xCH,fEH)
return xCH
}
t9G.wxXCkey=2
_2z(z,33,e0G,e,s,gg,t9G,'item','__index7','')
_(l7G,a8G)
_(aFG,l7G)
_(lEG,aFG)
}
lEG.wxXCkey=1
lEG.wxXCkey=3
return r
}
e_[x[20]]={f:m20,j:[],i:[],ti:[],ic:[]}
d_[x[21]]={}
var m21=function(e,s,r,gg){
var z=gz$gwx2_22()
var cIH=_v()
_(r,cIH)
if(_oz(z,0,e,s,gg)){cIH.wxVkey=1
var oJH=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var lKH=_v()
_(oJH,lKH)
if(_oz(z,4,e,s,gg)){lKH.wxVkey=1
}
var aLH=_v()
_(oJH,aLH)
if(_oz(z,5,e,s,gg)){aLH.wxVkey=1
}
lKH.wxXCkey=1
aLH.wxXCkey=1
_(cIH,oJH)
}
cIH.wxXCkey=1
return r
}
e_[x[21]]={f:m21,j:[],i:[],ti:[],ic:[]}
d_[x[22]]={}
d_[x[22]]["renderSettlementTip"]=function(e,s,r,gg){
var z=gz$gwx2_23()
var b=x[22]+':renderSettlementTip'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/index.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
else{oB.wxVkey=2
var xC=_n('sett-tips')
_(oB,xC)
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
d_[x[22]]["renderTabs"]=function(e,s,r,gg){
var z=gz$gwx2_23()
var b=x[22]+':renderTabs'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/index.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_mz(z,'view',['bindtap',7,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3],[],fE,oD,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,11,fE,oD,gg)){cI.wxVkey=1
}
cI.wxXCkey=1
_(cF,oH)
return cF
}
oB.wxXCkey=2
_2z(z,5,xC,e,s,gg,oB,'item','__index0','mode')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[22]]["renderTakeInfo"]=function(e,s,r,gg){
var z=gz$gwx2_23()
var b=x[22]+':renderTakeInfo'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/index.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',13,'style',1],[],e,s,gg)
var oD=_n('header-address')
_rz(z,oD,'compid',15,e,s,gg)
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,16,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[22]]["renderOrderTime"]=function(e,s,r,gg){
var z=gz$gwx2_23()
var b=x[22]+':renderOrderTime'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/index.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',18,'id',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,20,e,s,gg)){xC.wxVkey=1
}
var oD=_n('order-time')
_rz(z,oD,'compid',21,e,s,gg)
_(oB,oD)
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[22]]["renderDineTakeEntrance"]=function(e,s,r,gg){
var z=gz$gwx2_23()
var b=x[22]+':renderDineTakeEntrance'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/index.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,23,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,24,e,s,gg)){xC.wxVkey=1
var oD=_n('dinetakeentrance')
_rz(z,oD,'extraProps',25,e,s,gg)
_(xC,oD)
}
xC.wxXCkey=1
xC.wxXCkey=3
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
d_[x[22]]["renderGoodsList"]=function(e,s,r,gg){
var z=gz$gwx2_23()
var b=x[22]+':renderGoodsList'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/index.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',27,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,28,e,s,gg)){xC.wxVkey=1
}
var fE=_n('heytea-lists')
_rz(z,fE,'compid',29,e,s,gg)
_(oB,fE)
var cF=_v()
_(oB,cF)
var hG=_oz(z,31,e,s,gg)
var oH=_gd(x[22],hG,e_,d_)
if(oH){
var cI=_1z(z,30,e,s,gg) || {}
var cur_globalf=gg.f
cF.wxXCkey=3
oH(cI,cI,cF,gg)
gg.f=cur_globalf
}
else _w(hG,x[22],1,2221)
var oD=_v()
_(oB,oD)
if(_oz(z,32,e,s,gg)){oD.wxVkey=1
var oJ=_v()
_(oD,oJ)
var lK=_oz(z,34,e,s,gg)
var aL=_gd(x[22],lK,e_,d_)
if(aL){
var tM=_1z(z,33,e,s,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[22],1,2327)
}
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[22]]["renderEnterPrise"]=function(e,s,r,gg){
var z=gz$gwx2_23()
var b=x[22]+':renderEnterPrise'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/index.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,36,e,s,gg)){oB.wxVkey=1
}
else{oB.wxVkey=2
var xC=_n('enterprise-discount')
_rz(z,xC,'compid',37,e,s,gg)
_(oB,xC)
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
d_[x[22]]["renderShowcase"]=function(e,s,r,gg){
var z=gz$gwx2_23()
var b=x[22]+':renderShowcase'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/index.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
var oB=_n('showcase')
_rz(z,oB,'compid',39,e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[22]]["renderPackFee"]=function(e,s,r,gg){
var z=gz$gwx2_23()
var b=x[22]+':renderPackFee'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/index.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,41,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,42,e,s,gg)){xC.wxVkey=1
}
var oD=_n('packaging-bag-entrance')
_rz(z,oD,'compid',43,e,s,gg)
_(oB,oD)
xC.wxXCkey=1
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
d_[x[22]]["renderTableware"]=function(e,s,r,gg){
var z=gz$gwx2_23()
var b=x[22]+':renderTableware'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/index.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,45,e,s,gg)){oB.wxVkey=1
}
else{oB.wxVkey=2
var xC=_n('settlement-entrance-item')
_rz(z,xC,'compid',46,e,s,gg)
_(oB,xC)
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
d_[x[22]]["renderDeliveryFee"]=function(e,s,r,gg){
var z=gz$gwx2_23()
var b=x[22]+':renderDeliveryFee'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/index.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
var xC=_n('view')
_rz(z,xC,'class',48,e,s,gg)
var fE=_n('heytea-image')
_rz(z,fE,'compid',49,e,s,gg)
_(xC,fE)
var oD=_v()
_(xC,oD)
if(_oz(z,50,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
_(r,xC)
var oB=_v()
_(r,oB)
if(_oz(z,51,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[22]]["renderActivityInfo"]=function(e,s,r,gg){
var z=gz$gwx2_23()
var b=x[22]+':renderActivityInfo'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/index.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,53,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',54,e,s,gg)
var fE=_n('mode-item')
_rz(z,fE,'compid',55,e,s,gg)
_(xC,fE)
var oD=_v()
_(xC,oD)
if(_oz(z,56,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
_(oB,xC)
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
d_[x[22]]["renderPrivilege"]=function(e,s,r,gg){
var z=gz$gwx2_23()
var b=x[22]+':renderPrivilege'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/index.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,58,e,s,gg)){oB.wxVkey=1
}
else{oB.wxVkey=2
var xC=_n('mode-item')
_rz(z,xC,'compid',59,e,s,gg)
_(oB,xC)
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
d_[x[22]]["renderCoupons"]=function(e,s,r,gg){
var z=gz$gwx2_23()
var b=x[22]+':renderCoupons'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/index.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
var oB=_n('mode-item')
_rz(z,oB,'compid',61,e,s,gg)
var xC=_n('view')
_rz(z,xC,'slot',62,e,s,gg)
var oD=_v()
_(xC,oD)
var fE=_oz(z,64,e,s,gg)
var cF=_gd(x[22],fE,e_,d_)
if(cF){
var hG=_1z(z,63,e,s,gg) || {}
var cur_globalf=gg.f
oD.wxXCkey=3
cF(hG,hG,oD,gg)
gg.f=cur_globalf
}
else _w(fE,x[22],1,5032)
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[22]]["renderCouponPackage"]=function(e,s,r,gg){
var z=gz$gwx2_23()
var b=x[22]+':renderCouponPackage'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/index.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,66,e,s,gg)){oB.wxVkey=1
}
else{oB.wxVkey=2
var xC=_n('coupon-package')
_rz(z,xC,'compid',67,e,s,gg)
_(oB,xC)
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
d_[x[22]]["renderRemark"]=function(e,s,r,gg){
var z=gz$gwx2_23()
var b=x[22]+':renderRemark'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/index.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
var oB=_n('mode-item')
_rz(z,oB,'compid',69,e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[22]]["renderMallAddress"]=function(e,s,r,gg){
var z=gz$gwx2_23()
var b=x[22]+':renderMallAddress'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/index.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
var oB=_n('user-address')
_rz(z,oB,'compid',71,e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[22]]["renderMallSubject"]=function(e,s,r,gg){
var z=gz$gwx2_23()
var b=x[22]+':renderMallSubject'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/index.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,73,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[22]]["renderMallProducts"]=function(e,s,r,gg){
var z=gz$gwx2_23()
var b=x[22]+':renderMallProducts'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/index.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',75,e,s,gg)
var oD=_v()
_(oB,oD)
var fE=_oz(z,77,e,s,gg)
var cF=_gd(x[22],fE,e_,d_)
if(cF){
var hG=_1z(z,76,e,s,gg) || {}
var cur_globalf=gg.f
oD.wxXCkey=3
cF(hG,hG,oD,gg)
gg.f=cur_globalf
}
else _w(fE,x[22],1,6047)
var xC=_v()
_(oB,xC)
if(_oz(z,78,e,s,gg)){xC.wxVkey=1
}
var oH=_mz(z,'view',['bindtap',79,'class',1],[],e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,81,e,s,gg)){cI.wxVkey=1
var oJ=_v()
_(cI,oJ)
if(_oz(z,82,e,s,gg)){oJ.wxVkey=1
var tM=_n('rotate-view')
_rz(z,tM,'compid',83,e,s,gg)
_(oJ,tM)
}
var lK=_v()
_(cI,lK)
if(_oz(z,84,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(cI,aL)
if(_oz(z,85,e,s,gg)){aL.wxVkey=1
}
oJ.wxXCkey=1
oJ.wxXCkey=3
lK.wxXCkey=1
aL.wxXCkey=1
}
cI.wxXCkey=1
cI.wxXCkey=3
_(oB,oH)
var eN=_v()
_(oB,eN)
var bO=_oz(z,87,e,s,gg)
var oP=_gd(x[22],bO,e_,d_)
if(oP){
var xQ=_1z(z,86,e,s,gg) || {}
var cur_globalf=gg.f
eN.wxXCkey=3
oP(xQ,xQ,eN,gg)
gg.f=cur_globalf
}
else _w(bO,x[22],1,8780)
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[22]]["renderPayWay"]=function(e,s,r,gg){
var z=gz$gwx2_23()
var b=x[22]+':renderPayWay'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/index.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',89,e,s,gg)
var oD=_n('heytea-image')
_rz(z,oD,'compid',90,e,s,gg)
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,91,e,s,gg)){xC.wxVkey=1
var fE=_n('mix-pay')
_rz(z,fE,'compid',92,e,s,gg)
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
d_[x[22]]["renderBottomBar"]=function(e,s,r,gg){
var z=gz$gwx2_23()
var b=x[22]+':renderBottomBar'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/index.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',94,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,95,e,s,gg)){xC.wxVkey=1
var fE=_n('heytea-image')
_rz(z,fE,'compid',96,e,s,gg)
_(xC,fE)
}
var oD=_v()
_(oB,oD)
if(_oz(z,97,e,s,gg)){oD.wxVkey=1
}
xC.wxXCkey=1
xC.wxXCkey=3
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[22]]["renderBusyBuyBannerByBlackGold"]=function(e,s,r,gg){
var z=gz$gwx2_23()
var b=x[22]+':renderBusyBuyBannerByBlackGold'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/index.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,99,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[22]]["renderBottomAdvBanner"]=function(e,s,r,gg){
var z=gz$gwx2_23()
var b=x[22]+':renderBottomAdvBanner'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/index.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[22]]["renderModals"]=function(e,s,r,gg){
var z=gz$gwx2_23()
var b=x[22]+':renderModals'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/index.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,102,e,s,gg)){oB.wxVkey=1
var eN=_v()
_(oB,eN)
var bO=_oz(z,104,e,s,gg)
var oP=_gd(x[22],bO,e_,d_)
if(oP){
var xQ=_1z(z,103,e,s,gg) || {}
var cur_globalf=gg.f
eN.wxXCkey=3
oP(xQ,xQ,eN,gg)
gg.f=cur_globalf
}
else _w(bO,x[22],1,11511)
}
var xC=_v()
_(r,xC)
if(_oz(z,105,e,s,gg)){xC.wxVkey=1
var oR=_n('packing-or-tableware-modal')
_rz(z,oR,'compid',106,e,s,gg)
_(xC,oR)
}
var oD=_v()
_(r,oD)
if(_oz(z,107,e,s,gg)){oD.wxVkey=1
var fS=_v()
_(oD,fS)
if(_oz(z,108,e,s,gg)){fS.wxVkey=1
var cT=_n('dinetakemodal')
_rz(z,cT,'extraProps',109,e,s,gg)
_(fS,cT)
}
fS.wxXCkey=1
fS.wxXCkey=3
}
var hU=_n('sheet-content-modal')
_rz(z,hU,'compid',110,e,s,gg)
_(r,hU)
var oV=_n('delivery-fee-info-modal')
_rz(z,oV,'compid',111,e,s,gg)
_(r,oV)
var fE=_v()
_(r,fE)
if(_oz(z,112,e,s,gg)){fE.wxVkey=1
var cW=_n('pay-confirm-modal')
_rz(z,cW,'compid',113,e,s,gg)
_(fE,cW)
}
var cF=_v()
_(r,cF)
if(_oz(z,114,e,s,gg)){cF.wxVkey=1
var oX=_n('wallet-pop')
_rz(z,oX,'compid',115,e,s,gg)
_(cF,oX)
}
var hG=_v()
_(r,hG)
if(_oz(z,116,e,s,gg)){hG.wxVkey=1
var lY=_n('exps-integral-info-modal')
_rz(z,lY,'compid',117,e,s,gg)
_(hG,lY)
}
var aZ=_n('shop-confirmation-modal')
_rz(z,aZ,'compid',118,e,s,gg)
_(r,aZ)
var oH=_v()
_(r,oH)
if(_oz(z,119,e,s,gg)){oH.wxVkey=1
var t1=_n('specialstoredetail')
_rz(z,t1,'extraProps',120,e,s,gg)
_(oH,t1)
}
var cI=_v()
_(r,cI)
if(_oz(z,121,e,s,gg)){cI.wxVkey=1
var e2=_n('list-modal')
_rz(z,e2,'compid',122,e,s,gg)
_(cI,e2)
}
var oJ=_v()
_(r,oJ)
if(_oz(z,123,e,s,gg)){oJ.wxVkey=1
var b3=_n('list-modal')
_rz(z,b3,'compid',124,e,s,gg)
_(oJ,b3)
}
var lK=_v()
_(r,lK)
if(_oz(z,125,e,s,gg)){lK.wxVkey=1
var o4=_n('coupon-package-modal')
_rz(z,o4,'compid',126,e,s,gg)
_(lK,o4)
}
var aL=_v()
_(r,aL)
if(_oz(z,127,e,s,gg)){aL.wxVkey=1
var x5=_n('settle-choose-activity-modal')
_rz(z,x5,'compid',128,e,s,gg)
_(aL,x5)
}
var tM=_v()
_(r,tM)
if(_oz(z,129,e,s,gg)){tM.wxVkey=1
var o6=_n('choose-takeaway-shop')
_rz(z,o6,'compid',130,e,s,gg)
_(tM,o6)
}
var f7=_v()
_(r,f7)
var c8=_oz(z,132,e,s,gg)
var h9=_gd(x[22],c8,e_,d_)
if(h9){
var o0=_1z(z,131,e,s,gg) || {}
var cur_globalf=gg.f
f7.wxXCkey=3
h9(o0,o0,f7,gg)
gg.f=cur_globalf
}
else _w(c8,x[22],1,13235)
oB.wxXCkey=1
xC.wxXCkey=1
xC.wxXCkey=3
oD.wxXCkey=1
oD.wxXCkey=3
fE.wxXCkey=1
fE.wxXCkey=3
cF.wxXCkey=1
cF.wxXCkey=3
hG.wxXCkey=1
hG.wxXCkey=3
oH.wxXCkey=1
oH.wxXCkey=3
cI.wxXCkey=1
cI.wxXCkey=3
oJ.wxXCkey=1
oJ.wxXCkey=3
lK.wxXCkey=1
lK.wxXCkey=3
aL.wxXCkey=1
aL.wxXCkey=3
tM.wxXCkey=1
tM.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[22]]["renderCouponPackageTips"]=function(e,s,r,gg){
var z=gz$gwx2_23()
var b=x[22]+':renderCouponPackageTips'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/index.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',134,'class',1],[],e,s,gg)
var xC=_n('heytea-image')
_rz(z,xC,'compid',136,e,s,gg)
_(oB,xC)
var oD=_n('heytea-image')
_rz(z,oD,'compid',137,e,s,gg)
_(oB,oD)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[22]]["renderWalletTips"]=function(e,s,r,gg){
var z=gz$gwx2_23()
var b=x[22]+':renderWalletTips'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/index.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',139,'class',1],[],e,s,gg)
var xC=_n('heytea-image')
_rz(z,xC,'compid',141,e,s,gg)
_(oB,xC)
var oD=_n('heytea-image')
_rz(z,oD,'compid',142,e,s,gg)
_(oB,oD)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[22]]["renderTakeawayNoviceGuide"]=function(e,s,r,gg){
var z=gz$gwx2_23()
var b=x[22]+':renderTakeawayNoviceGuide'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/index.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,145,e,s,gg)
var oD=_gd(x[22],xC,e_,d_)
if(oD){
var fE=_1z(z,144,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[22],1,14011)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[22]]["renderJinXiRecommend"]=function(e,s,r,gg){
var z=gz$gwx2_23()
var b=x[22]+':renderJinXiRecommend'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/index.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,147,e,s,gg)){oB.wxVkey=1
}
else{oB.wxVkey=2
var xC=_mz(z,'view',['class',148,'style',1],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',150,e,s,gg)
var cF=_mz(z,'view',['bindtap',151,'class',1],[],e,s,gg)
var hG=_n('heytea-image')
_rz(z,hG,'compid',153,e,s,gg)
_(cF,hG)
_(oD,cF)
var fE=_v()
_(oD,fE)
if(_oz(z,154,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
_(xC,oD)
var oH=_mz(z,'view',['bindtap',155,'class',1],[],e,s,gg)
var cI=_n('heytea-image')
_rz(z,cI,'compid',157,e,s,gg)
_(oH,cI)
_(xC,oH)
_(oB,xC)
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
d_[x[22]]["renderNewCusLeaveModal"]=function(e,s,r,gg){
var z=gz$gwx2_23()
var b=x[22]+':renderNewCusLeaveModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/index.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
var oB=_n('modal')
_rz(z,oB,'compid',159,e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[22]]["renderClosureCustomNamebeacz"]=function(e,s,r,gg){
var z=gz$gwx2_23()
var b=x[22]+':renderClosureCustomNamebeacz'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/index.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',263,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,264,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,265,e,s,gg)){oD.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[22]]["renderTopSticker"]=function(e,s,r,gg){
var z=gz$gwx2_23()
var b=x[22]+':renderTopSticker'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/index.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[22]]["renderCupSticker"]=function(e,s,r,gg){
var z=gz$gwx2_23()
var b=x[22]+':renderCupSticker'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/index.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[22]]["renderTotalCount"]=function(e,s,r,gg){
var z=gz$gwx2_23()
var b=x[22]+':renderTotalCount'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/index.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,269,e,s,gg)){oB.wxVkey=1
}
var xC=_n('view')
_rz(z,xC,'class',270,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,271,e,s,gg)){oD.wxVkey=1
var cF=_n('heytea-image')
_rz(z,cF,'compid',272,e,s,gg)
_(oD,cF)
}
var fE=_v()
_(xC,fE)
if(_oz(z,273,e,s,gg)){fE.wxVkey=1
var hG=_n('heytea-image')
_rz(z,hG,'compid',274,e,s,gg)
_(fE,hG)
}
var oH=_v()
_(xC,oH)
if(_oz(z,275,e,s,gg)){oH.wxVkey=1
var cI=_n('view')
_rz(z,cI,'class',276,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,277,e,s,gg)){oJ.wxVkey=1
var aL=_n('icon-image')
_rz(z,aL,'compid',278,e,s,gg)
_(oJ,aL)
}
var tM=_n('icon-image')
_rz(z,tM,'compid',279,e,s,gg)
_(cI,tM)
var lK=_v()
_(cI,lK)
if(_oz(z,280,e,s,gg)){lK.wxVkey=1
var eN=_n('icon-image')
_rz(z,eN,'compid',281,e,s,gg)
_(lK,eN)
}
oJ.wxXCkey=1
oJ.wxXCkey=3
lK.wxXCkey=1
lK.wxXCkey=3
_(oH,cI)
}
else{oH.wxVkey=2
}
oH.wxXCkey=1
oH.wxXCkey=3
oD.wxXCkey=1
oD.wxXCkey=3
fE.wxXCkey=1
fE.wxXCkey=3
_(r,xC)
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m22=function(e,s,r,gg){
var z=gz$gwx2_23()
var eNH=_v()
_(r,eNH)
if(_oz(z,160,e,s,gg)){eNH.wxVkey=1
var bOH=_v()
_(eNH,bOH)
if(_oz(z,161,e,s,gg)){bOH.wxVkey=1
var oPH=_n('skeleton')
_(bOH,oPH)
}
var xQH=_n('heytea-components')
_rz(z,xQH,'compid',162,e,s,gg)
_(eNH,xQH)
var oRH=_n('view')
_rz(z,oRH,'class',163,e,s,gg)
var hUH=_mz(z,'scroll-view',['bindscrolltolower',164,'bindscrolltoupper',1,'bindtap',2,'class',3,'scrollIntoView',4,'scrollY',5,'style',6],[],e,s,gg)
var oVH=_v()
_(hUH,oVH)
if(_oz(z,171,e,s,gg)){oVH.wxVkey=1
var e2H=_n('navbar')
_rz(z,e2H,'compid',172,e,s,gg)
_(oVH,e2H)
}
var cWH=_v()
_(hUH,cWH)
if(_oz(z,173,e,s,gg)){cWH.wxVkey=1
var b3H=_v()
_(cWH,b3H)
var o4H=_oz(z,175,e,s,gg)
var x5H=_gd(x[22],o4H,e_,d_)
if(x5H){
var o6H=_1z(z,174,e,s,gg) || {}
var cur_globalf=gg.f
b3H.wxXCkey=3
x5H(o6H,o6H,b3H,gg)
gg.f=cur_globalf
}
else _w(o4H,x[22],1,17048)
var f7H=_v()
_(cWH,f7H)
var c8H=_oz(z,177,e,s,gg)
var h9H=_gd(x[22],c8H,e_,d_)
if(h9H){
var o0H=_1z(z,176,e,s,gg) || {}
var cur_globalf=gg.f
f7H.wxXCkey=3
h9H(o0H,o0H,f7H,gg)
gg.f=cur_globalf
}
else _w(c8H,x[22],1,17131)
var cAI=_v()
_(cWH,cAI)
var oBI=_oz(z,179,e,s,gg)
var lCI=_gd(x[22],oBI,e_,d_)
if(lCI){
var aDI=_1z(z,178,e,s,gg) || {}
var cur_globalf=gg.f
cAI.wxXCkey=3
lCI(aDI,aDI,cAI,gg)
gg.f=cur_globalf
}
else _w(oBI,x[22],1,17211)
var tEI=_n('view')
_rz(z,tEI,'class',180,e,s,gg)
var eFI=_v()
_(tEI,eFI)
var bGI=_oz(z,182,e,s,gg)
var oHI=_gd(x[22],bGI,e_,d_)
if(oHI){
var xII=_1z(z,181,e,s,gg) || {}
var cur_globalf=gg.f
eFI.wxXCkey=3
oHI(xII,xII,eFI,gg)
gg.f=cur_globalf
}
else _w(bGI,x[22],1,17327)
var oJI=_v()
_(tEI,oJI)
var fKI=_oz(z,184,e,s,gg)
var cLI=_gd(x[22],fKI,e_,d_)
if(cLI){
var hMI=_1z(z,183,e,s,gg) || {}
var cur_globalf=gg.f
oJI.wxXCkey=3
cLI(hMI,hMI,oJI,gg)
gg.f=cur_globalf
}
else _w(fKI,x[22],1,17405)
var oNI=_v()
_(tEI,oNI)
var cOI=_oz(z,186,e,s,gg)
var oPI=_gd(x[22],cOI,e_,d_)
if(oPI){
var lQI=_1z(z,185,e,s,gg) || {}
var cur_globalf=gg.f
oNI.wxXCkey=3
oPI(lQI,lQI,oNI,gg)
gg.f=cur_globalf
}
else _w(cOI,x[22],1,17484)
_(cWH,tEI)
var aRI=_v()
_(cWH,aRI)
var tSI=_oz(z,188,e,s,gg)
var eTI=_gd(x[22],tSI,e_,d_)
if(eTI){
var bUI=_1z(z,187,e,s,gg) || {}
var cur_globalf=gg.f
aRI.wxXCkey=3
eTI(bUI,bUI,aRI,gg)
gg.f=cur_globalf
}
else _w(tSI,x[22],1,17577)
var oVI=_v()
_(cWH,oVI)
var xWI=_oz(z,190,e,s,gg)
var oXI=_gd(x[22],xWI,e_,d_)
if(oXI){
var fYI=_1z(z,189,e,s,gg) || {}
var cur_globalf=gg.f
oVI.wxXCkey=3
oXI(fYI,fYI,oVI,gg)
gg.f=cur_globalf
}
else _w(xWI,x[22],1,17657)
var cZI=_v()
_(cWH,cZI)
var h1I=_oz(z,192,e,s,gg)
var o2I=_gd(x[22],h1I,e_,d_)
if(o2I){
var c3I=_1z(z,191,e,s,gg) || {}
var cur_globalf=gg.f
cZI.wxXCkey=3
o2I(c3I,c3I,cZI,gg)
gg.f=cur_globalf
}
else _w(h1I,x[22],1,17737)
var o4I=_v()
_(cWH,o4I)
if(_oz(z,193,e,s,gg)){o4I.wxVkey=1
var l5I=_v()
_(o4I,l5I)
var a6I=_oz(z,195,e,s,gg)
var t7I=_gd(x[22],a6I,e_,d_)
if(t7I){
var e8I=_1z(z,194,e,s,gg) || {}
var cur_globalf=gg.f
l5I.wxXCkey=3
t7I(e8I,e8I,l5I,gg)
gg.f=cur_globalf
}
else _w(a6I,x[22],1,17867)
}
else{o4I.wxVkey=2
var b9I=_v()
_(o4I,b9I)
var o0I=_oz(z,197,e,s,gg)
var xAJ=_gd(x[22],o0I,e_,d_)
if(xAJ){
var oBJ=_1z(z,196,e,s,gg) || {}
var cur_globalf=gg.f
b9I.wxXCkey=3
xAJ(oBJ,oBJ,b9I,gg)
gg.f=cur_globalf
}
else _w(o0I,x[22],1,17973)
}
o4I.wxXCkey=1
var fCJ=_v()
_(cWH,fCJ)
if(_oz(z,198,e,s,gg)){fCJ.wxVkey=1
}
else{fCJ.wxVkey=2
var cDJ=_v()
_(fCJ,cDJ)
var hEJ=_oz(z,200,e,s,gg)
var oFJ=_gd(x[22],hEJ,e_,d_)
if(oFJ){
var cGJ=_1z(z,199,e,s,gg) || {}
var cur_globalf=gg.f
cDJ.wxXCkey=3
oFJ(cGJ,cGJ,cDJ,gg)
gg.f=cur_globalf
}
else _w(hEJ,x[22],1,18156)
}
fCJ.wxXCkey=1
var oHJ=_n('view')
_rz(z,oHJ,'class',201,e,s,gg)
var lIJ=_v()
_(oHJ,lIJ)
var aJJ=_oz(z,203,e,s,gg)
var tKJ=_gd(x[22],aJJ,e_,d_)
if(tKJ){
var eLJ=_1z(z,202,e,s,gg) || {}
var cur_globalf=gg.f
lIJ.wxXCkey=3
tKJ(eLJ,eLJ,lIJ,gg)
gg.f=cur_globalf
}
else _w(aJJ,x[22],1,18286)
var bMJ=_mz(z,'view',['class',204,'style',1],[],e,s,gg)
var oNJ=_v()
_(bMJ,oNJ)
var xOJ=_oz(z,207,e,s,gg)
var oPJ=_gd(x[22],xOJ,e_,d_)
if(oPJ){
var fQJ=_1z(z,206,e,s,gg) || {}
var cur_globalf=gg.f
oNJ.wxXCkey=3
oPJ(fQJ,fQJ,oNJ,gg)
gg.f=cur_globalf
}
else _w(xOJ,x[22],1,18449)
var cRJ=_v()
_(bMJ,cRJ)
var hSJ=_oz(z,209,e,s,gg)
var oTJ=_gd(x[22],hSJ,e_,d_)
if(oTJ){
var cUJ=_1z(z,208,e,s,gg) || {}
var cur_globalf=gg.f
cRJ.wxXCkey=3
oTJ(cUJ,cUJ,cRJ,gg)
gg.f=cur_globalf
}
else _w(hSJ,x[22],1,18528)
var oVJ=_v()
_(bMJ,oVJ)
var lWJ=_oz(z,211,e,s,gg)
var aXJ=_gd(x[22],lWJ,e_,d_)
if(aXJ){
var tYJ=_1z(z,210,e,s,gg) || {}
var cur_globalf=gg.f
oVJ.wxXCkey=3
aXJ(tYJ,tYJ,oVJ,gg)
gg.f=cur_globalf
}
else _w(lWJ,x[22],1,18610)
var eZJ=_v()
_(bMJ,eZJ)
var b1J=_oz(z,213,e,s,gg)
var o2J=_gd(x[22],b1J,e_,d_)
if(o2J){
var x3J=_1z(z,212,e,s,gg) || {}
var cur_globalf=gg.f
eZJ.wxXCkey=3
o2J(x3J,x3J,eZJ,gg)
gg.f=cur_globalf
}
else _w(b1J,x[22],1,18687)
var o4J=_v()
_(bMJ,o4J)
var f5J=_oz(z,215,e,s,gg)
var c6J=_gd(x[22],f5J,e_,d_)
if(c6J){
var h7J=_1z(z,214,e,s,gg) || {}
var cur_globalf=gg.f
o4J.wxXCkey=3
c6J(h7J,h7J,o4J,gg)
gg.f=cur_globalf
}
else _w(f5J,x[22],1,18766)
_(oHJ,bMJ)
_(cWH,oHJ)
}
var oXH=_v()
_(hUH,oXH)
if(_oz(z,216,e,s,gg)){oXH.wxVkey=1
var o8J=_mz(z,'view',['class',217,'id',1],[],e,s,gg)
var c9J=_v()
_(o8J,c9J)
if(_oz(z,219,e,s,gg)){c9J.wxVkey=1
var o0J=_n('phone-put')
_rz(z,o0J,'compid',220,e,s,gg)
_(c9J,o0J)
}
var lAK=_v()
_(o8J,lAK)
var aBK=_oz(z,222,e,s,gg)
var tCK=_gd(x[22],aBK,e_,d_)
if(tCK){
var eDK=_1z(z,221,e,s,gg) || {}
var cur_globalf=gg.f
lAK.wxXCkey=3
tCK(eDK,eDK,lAK,gg)
gg.f=cur_globalf
}
else _w(aBK,x[22],1,19063)
c9J.wxXCkey=1
c9J.wxXCkey=3
_(oXH,o8J)
}
var lYH=_v()
_(hUH,lYH)
if(_oz(z,223,e,s,gg)){lYH.wxVkey=1
var bEK=_v()
_(lYH,bEK)
var oFK=_oz(z,225,e,s,gg)
var xGK=_gd(x[22],oFK,e_,d_)
if(xGK){
var oHK=_1z(z,224,e,s,gg) || {}
var cur_globalf=gg.f
bEK.wxXCkey=3
xGK(oHK,oHK,bEK,gg)
gg.f=cur_globalf
}
else _w(oFK,x[22],1,19200)
var fIK=_v()
_(lYH,fIK)
var cJK=_oz(z,227,e,s,gg)
var hKK=_gd(x[22],cJK,e_,d_)
if(hKK){
var oLK=_1z(z,226,e,s,gg) || {}
var cur_globalf=gg.f
fIK.wxXCkey=3
hKK(oLK,oLK,fIK,gg)
gg.f=cur_globalf
}
else _w(cJK,x[22],1,19281)
}
var aZH=_v()
_(hUH,aZH)
if(_oz(z,228,e,s,gg)){aZH.wxVkey=1
var cMK=_v()
_(aZH,cMK)
var oNK=_oz(z,230,e,s,gg)
var lOK=_gd(x[22],oNK,e_,d_)
if(lOK){
var aPK=_1z(z,229,e,s,gg) || {}
var cur_globalf=gg.f
cMK.wxXCkey=3
lOK(aPK,aPK,cMK,gg)
gg.f=cur_globalf
}
else _w(oNK,x[22],1,19410)
}
var t1H=_v()
_(hUH,t1H)
if(_oz(z,231,e,s,gg)){t1H.wxVkey=1
var tQK=_mz(z,'view',['class',232,'id',1],[],e,s,gg)
var eRK=_v()
_(tQK,eRK)
if(_oz(z,234,e,s,gg)){eRK.wxVkey=1
var bSK=_n('phone-put')
_rz(z,bSK,'compid',235,e,s,gg)
_(eRK,bSK)
}
var oTK=_v()
_(tQK,oTK)
var xUK=_oz(z,237,e,s,gg)
var oVK=_gd(x[22],xUK,e_,d_)
if(oVK){
var fWK=_1z(z,236,e,s,gg) || {}
var cur_globalf=gg.f
oTK.wxXCkey=3
oVK(fWK,fWK,oTK,gg)
gg.f=cur_globalf
}
else _w(xUK,x[22],1,19682)
eRK.wxXCkey=1
eRK.wxXCkey=3
_(t1H,tQK)
}
var cXK=_n('heytea-components')
_rz(z,cXK,'compid',238,e,s,gg)
_(hUH,cXK)
oVH.wxXCkey=1
oVH.wxXCkey=3
cWH.wxXCkey=1
oXH.wxXCkey=1
oXH.wxXCkey=3
lYH.wxXCkey=1
aZH.wxXCkey=1
t1H.wxXCkey=1
t1H.wxXCkey=3
_(oRH,hUH)
var fSH=_v()
_(oRH,fSH)
if(_oz(z,239,e,s,gg)){fSH.wxVkey=1
var hYK=_n('view')
_rz(z,hYK,'class',240,e,s,gg)
var oZK=_v()
_(hYK,oZK)
if(_oz(z,241,e,s,gg)){oZK.wxVkey=1
var t5K=_v()
_(oZK,t5K)
var e6K=_oz(z,243,e,s,gg)
var b7K=_gd(x[22],e6K,e_,d_)
if(b7K){
var o8K=_1z(z,242,e,s,gg) || {}
var cur_globalf=gg.f
t5K.wxXCkey=3
b7K(o8K,o8K,t5K,gg)
gg.f=cur_globalf
}
else _w(e6K,x[22],1,20001)
}
var c1K=_v()
_(hYK,c1K)
if(_oz(z,244,e,s,gg)){c1K.wxVkey=1
var x9K=_v()
_(c1K,x9K)
var o0K=_oz(z,246,e,s,gg)
var fAL=_gd(x[22],o0K,e_,d_)
if(fAL){
var cBL=_1z(z,245,e,s,gg) || {}
var cur_globalf=gg.f
x9K.wxXCkey=3
fAL(cBL,cBL,x9K,gg)
gg.f=cur_globalf
}
else _w(o0K,x[22],1,20136)
}
var o2K=_v()
_(hYK,o2K)
if(_oz(z,247,e,s,gg)){o2K.wxVkey=1
var hCL=_v()
_(o2K,hCL)
var oDL=_oz(z,249,e,s,gg)
var cEL=_gd(x[22],oDL,e_,d_)
if(cEL){
var oFL=_1z(z,248,e,s,gg) || {}
var cur_globalf=gg.f
hCL.wxXCkey=3
cEL(oFL,oFL,hCL,gg)
gg.f=cur_globalf
}
else _w(oDL,x[22],1,20259)
}
var l3K=_v()
_(hYK,l3K)
if(_oz(z,250,e,s,gg)){l3K.wxVkey=1
var lGL=_v()
_(l3K,lGL)
var aHL=_oz(z,252,e,s,gg)
var tIL=_gd(x[22],aHL,e_,d_)
if(tIL){
var eJL=_1z(z,251,e,s,gg) || {}
var cur_globalf=gg.f
lGL.wxXCkey=3
tIL(eJL,eJL,lGL,gg)
gg.f=cur_globalf
}
else _w(aHL,x[22],1,20395)
}
var a4K=_v()
_(hYK,a4K)
if(_oz(z,253,e,s,gg)){a4K.wxVkey=1
var bKL=_v()
_(a4K,bKL)
var oLL=_oz(z,255,e,s,gg)
var xML=_gd(x[22],oLL,e_,d_)
if(xML){
var oNL=_1z(z,254,e,s,gg) || {}
var cur_globalf=gg.f
bKL.wxXCkey=3
xML(oNL,oNL,bKL,gg)
gg.f=cur_globalf
}
else _w(oLL,x[22],1,20522)
}
oZK.wxXCkey=1
c1K.wxXCkey=1
o2K.wxXCkey=1
l3K.wxXCkey=1
a4K.wxXCkey=1
_(fSH,hYK)
}
var fOL=_v()
_(oRH,fOL)
var cPL=_oz(z,257,e,s,gg)
var hQL=_gd(x[22],cPL,e_,d_)
if(hQL){
var oRL=_1z(z,256,e,s,gg) || {}
var cur_globalf=gg.f
fOL.wxXCkey=3
hQL(oRL,oRL,fOL,gg)
gg.f=cur_globalf
}
else _w(cPL,x[22],1,20625)
var cTH=_v()
_(oRH,cTH)
if(_oz(z,258,e,s,gg)){cTH.wxVkey=1
var cSL=_v()
_(cTH,cSL)
if(_oz(z,259,e,s,gg)){cSL.wxVkey=1
var oTL=_n('net-work-error')
_rz(z,oTL,'compid',260,e,s,gg)
_(cSL,oTL)
}
else{cSL.wxVkey=2
var lUL=_n('maintain')
_rz(z,lUL,'compid',261,e,s,gg)
_(cSL,lUL)
}
cSL.wxXCkey=1
cSL.wxXCkey=3
cSL.wxXCkey=3
}
fSH.wxXCkey=1
cTH.wxXCkey=1
cTH.wxXCkey=3
_(eNH,oRH)
bOH.wxXCkey=1
bOH.wxXCkey=3
}
eNH.wxXCkey=1
eNH.wxXCkey=3
return r
}
e_[x[22]]={f:m22,j:[],i:[],ti:[],ic:[]}
d_[x[23]]={}
var m23=function(e,s,r,gg){
var z=gz$gwx2_24()
var tWL=_v()
_(r,tWL)
if(_oz(z,0,e,s,gg)){tWL.wxVkey=1
}
tWL.wxXCkey=1
return r
}
e_[x[23]]={f:m23,j:[],i:[],ti:[],ic:[]}
d_[x[24]]={}
var m24=function(e,s,r,gg){
var z=gz$gwx2_25()
var bYL=_v()
_(r,bYL)
if(_oz(z,0,e,s,gg)){bYL.wxVkey=1
var oZL=_v()
_(bYL,oZL)
if(_oz(z,1,e,s,gg)){oZL.wxVkey=1
}
oZL.wxXCkey=1
}
bYL.wxXCkey=1
return r
}
e_[x[24]]={f:m24,j:[],i:[],ti:[],ic:[]}
d_[x[25]]={}
var m25=function(e,s,r,gg){
var z=gz$gwx2_26()
var o2L=_v()
_(r,o2L)
if(_oz(z,0,e,s,gg)){o2L.wxVkey=1
var f3L=_mz(z,'scroll-view',['class',1,'keyboardShouldPersistTaps',1,'scrollY',2],[],e,s,gg)
var h5L=_n('view')
_rz(z,h5L,'class',4,e,s,gg)
var o6L=_n('insert-address-item')
_rz(z,o6L,'compid',5,e,s,gg)
_(h5L,o6L)
var c7L=_n('insert-address-item')
_rz(z,c7L,'compid',6,e,s,gg)
_(h5L,c7L)
var o8L=_n('view')
_rz(z,o8L,'class',7,e,s,gg)
var tAM=_mz(z,'view',['bindtap',8,'class',1,'style',2],[],e,s,gg)
var eBM=_v()
_(tAM,eBM)
if(_oz(z,11,e,s,gg)){eBM.wxVkey=1
}
eBM.wxXCkey=1
_(o8L,tAM)
var l9L=_v()
_(o8L,l9L)
if(_oz(z,12,e,s,gg)){l9L.wxVkey=1
}
var a0L=_v()
_(o8L,a0L)
if(_oz(z,13,e,s,gg)){a0L.wxVkey=1
}
l9L.wxXCkey=1
a0L.wxXCkey=1
_(h5L,o8L)
var bCM=_n('insert-address-item')
_rz(z,bCM,'compid',14,e,s,gg)
_(h5L,bCM)
_(f3L,h5L)
var c4L=_v()
_(f3L,c4L)
if(_oz(z,15,e,s,gg)){c4L.wxVkey=1
var oDM=_n('history-phone-list')
_rz(z,oDM,'compid',16,e,s,gg)
_(c4L,oDM)
}
var xEM=_n('a-modal')
_rz(z,xEM,'compid',17,e,s,gg)
_(f3L,xEM)
var oFM=_n('modal')
_rz(z,oFM,'id',18,e,s,gg)
_(f3L,oFM)
var fGM=_n('heytea-components')
_rz(z,fGM,'compid',19,e,s,gg)
_(f3L,fGM)
c4L.wxXCkey=1
c4L.wxXCkey=3
_(o2L,f3L)
}
o2L.wxXCkey=1
o2L.wxXCkey=3
return r
}
e_[x[25]]={f:m25,j:[],i:[],ti:[],ic:[]}
d_[x[26]]={}
var m26=function(e,s,r,gg){
var z=gz$gwx2_27()
var hIM=_v()
_(r,hIM)
if(_oz(z,0,e,s,gg)){hIM.wxVkey=1
var oJM=_v()
_(hIM,oJM)
if(_oz(z,1,e,s,gg)){oJM.wxVkey=1
var cKM=_n('view')
_rz(z,cKM,'class',2,e,s,gg)
var lMM=_v()
_(cKM,lMM)
if(_oz(z,3,e,s,gg)){lMM.wxVkey=1
var aNM=_v()
_(lMM,aNM)
if(_oz(z,4,e,s,gg)){aNM.wxVkey=1
}
aNM.wxXCkey=1
}
else{lMM.wxVkey=2
}
lMM.wxXCkey=1
var oLM=_v()
_(cKM,oLM)
if(_oz(z,5,e,s,gg)){oLM.wxVkey=1
}
oLM.wxXCkey=1
_(oJM,cKM)
}
else{oJM.wxVkey=2
}
oJM.wxXCkey=1
}
hIM.wxXCkey=1
return r
}
e_[x[26]]={f:m26,j:[],i:[],ti:[],ic:[]}
d_[x[27]]={}
d_[x[27]]["renderClosureSelfBanner"]=function(e,s,r,gg){
var z=gz$gwx2_28()
var b=x[27]+':renderClosureSelfBanner'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/package_fee_details/index.wxml"],"",1)
if(p_[b]){_wl(b,x[27]);return}
p_[b]=true
try{
var oB=_n('heytea-image')
_rz(z,oB,'compid',3,e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m27=function(e,s,r,gg){
var z=gz$gwx2_28()
var ePM=_v()
_(r,ePM)
if(_oz(z,0,e,s,gg)){ePM.wxVkey=1
var bQM=_v()
_(ePM,bQM)
if(_oz(z,1,e,s,gg)){bQM.wxVkey=1
}
bQM.wxXCkey=1
}
ePM.wxXCkey=1
return r
}
e_[x[27]]={f:m27,j:[],i:[],ti:[],ic:[]}
d_[x[28]]={}
var m28=function(e,s,r,gg){
var z=gz$gwx2_29()
var xSM=_v()
_(r,xSM)
if(_oz(z,0,e,s,gg)){xSM.wxVkey=1
var oTM=_n('premiummember')
_(xSM,oTM)
}
xSM.wxXCkey=1
xSM.wxXCkey=3
return r
}
e_[x[28]]={f:m28,j:[],i:[],ti:[],ic:[]}
d_[x[29]]={}
var m29=function(e,s,r,gg){
var z=gz$gwx2_30()
var cVM=_v()
_(r,cVM)
if(_oz(z,0,e,s,gg)){cVM.wxVkey=1
var hWM=_n('view')
_rz(z,hWM,'class',1,e,s,gg)
var oXM=_n('heytea-components')
_rz(z,oXM,'compid',2,e,s,gg)
_(hWM,oXM)
var cYM=_n('ht-header-status-bar')
_rz(z,cYM,'compid',3,e,s,gg)
_(hWM,cYM)
var oZM=_n('quick-remark')
_rz(z,oZM,'compid',4,e,s,gg)
_(hWM,oZM)
_(cVM,hWM)
}
cVM.wxXCkey=1
cVM.wxXCkey=3
return r
}
e_[x[29]]={f:m29,j:[],i:[],ti:[],ic:[]}
d_[x[30]]={}
var m30=function(e,s,r,gg){
var z=gz$gwx2_31()
var a2M=_v()
_(r,a2M)
if(_oz(z,0,e,s,gg)){a2M.wxVkey=1
var t3M=_v()
_(a2M,t3M)
if(_oz(z,1,e,s,gg)){t3M.wxVkey=1
}
t3M.wxXCkey=1
}
a2M.wxXCkey=1
return r
}
e_[x[30]]={f:m30,j:[],i:[],ti:[],ic:[]}
d_[x[31]]={}
var m31=function(e,s,r,gg){
var z=gz$gwx2_32()
var b5M=_v()
_(r,b5M)
if(_oz(z,0,e,s,gg)){b5M.wxVkey=1
var o6M=_mz(z,'view',['bindtap',1,'class',1,'style',2],[],e,s,gg)
var x7M=_v()
_(o6M,x7M)
if(_oz(z,5,e,s,gg)){x7M.wxVkey=1
}
x7M.wxXCkey=1
_(b5M,o6M)
}
b5M.wxXCkey=1
return r
}
e_[x[31]]={f:m31,j:[],i:[],ti:[],ic:[]}
d_[x[32]]={}
var m32=function(e,s,r,gg){
var z=gz$gwx2_33()
var f9M=_v()
_(r,f9M)
if(_oz(z,0,e,s,gg)){f9M.wxVkey=1
var c0M=_n('view')
_rz(z,c0M,'class',1,e,s,gg)
var hAN=_n('search-bar')
_rz(z,hAN,'compid',2,e,s,gg)
_(c0M,hAN)
var oBN=_v()
_(c0M,oBN)
var cCN=function(lEN,oDN,aFN,gg){
var eHN=_n('address-item')
_rz(z,eHN,'compid',7,lEN,oDN,gg)
_(aFN,eHN)
return aFN
}
oBN.wxXCkey=4
_2z(z,5,cCN,e,s,gg,oBN,'addr','idx','$LS__temp4')
_(f9M,c0M)
}
f9M.wxXCkey=1
f9M.wxXCkey=3
return r
}
e_[x[32]]={f:m32,j:[],i:[],ti:[],ic:[]}
d_[x[33]]={}
var m33=function(e,s,r,gg){
var z=gz$gwx2_34()
var oJN=_v()
_(r,oJN)
if(_oz(z,0,e,s,gg)){oJN.wxVkey=1
var xKN=_n('view')
_rz(z,xKN,'class',1,e,s,gg)
var fMN=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var cNN=_v()
_(fMN,cNN)
if(_oz(z,4,e,s,gg)){cNN.wxVkey=1
}
cNN.wxXCkey=1
_(xKN,fMN)
var oLN=_v()
_(xKN,oLN)
if(_oz(z,5,e,s,gg)){oLN.wxVkey=1
}
oLN.wxXCkey=1
_(oJN,xKN)
}
oJN.wxXCkey=1
return r
}
e_[x[33]]={f:m33,j:[],i:[],ti:[],ic:[]}
d_[x[34]]={}
var m34=function(e,s,r,gg){
var z=gz$gwx2_35()
var oPN=_v()
_(r,oPN)
if(_oz(z,0,e,s,gg)){oPN.wxVkey=1
var cQN=_n('view')
_rz(z,cQN,'class',1,e,s,gg)
var lSN=_n('ht-map')
_rz(z,lSN,'compid',2,e,s,gg)
_(cQN,lSN)
var aTN=_n('view')
_rz(z,aTN,'class',3,e,s,gg)
var tUN=_n('search-bar')
_rz(z,tUN,'compid',4,e,s,gg)
_(aTN,tUN)
var eVN=_v()
_(aTN,eVN)
var bWN=function(xYN,oXN,oZN,gg){
var c2N=_n('address-item')
_rz(z,c2N,'compid',9,xYN,oXN,gg)
_(oZN,c2N)
return oZN
}
eVN.wxXCkey=4
_2z(z,7,bWN,e,s,gg,eVN,'addr','idx','$LS__temp5')
_(cQN,aTN)
var oRN=_v()
_(cQN,oRN)
if(_oz(z,10,e,s,gg)){oRN.wxVkey=1
var h3N=_n('keyword-search')
_rz(z,h3N,'compid',11,e,s,gg)
_(oRN,h3N)
}
oRN.wxXCkey=1
oRN.wxXCkey=3
_(oPN,cQN)
}
oPN.wxXCkey=1
oPN.wxXCkey=3
return r
}
e_[x[34]]={f:m34,j:[],i:[],ti:[],ic:[]}
d_[x[35]]={}
var m35=function(e,s,r,gg){
var z=gz$gwx2_36()
var c5N=_v()
_(r,c5N)
if(_oz(z,0,e,s,gg)){c5N.wxVkey=1
var o6N=_n('map-search')
_rz(z,o6N,'compid',1,e,s,gg)
_(c5N,o6N)
}
c5N.wxXCkey=1
c5N.wxXCkey=3
return r
}
e_[x[35]]={f:m35,j:[],i:[],ti:[],ic:[]}
d_[x[36]]={}
var m36=function(e,s,r,gg){
var z=gz$gwx2_37()
var a8N=_v()
_(r,a8N)
if(_oz(z,0,e,s,gg)){a8N.wxVkey=1
var t9N=_n('pull-transverse')
_rz(z,t9N,'compid',1,e,s,gg)
var e0N=_mz(z,'view',['bindtap',2,'class',1,'style',2],[],e,s,gg)
var bAO=_v()
_(e0N,bAO)
if(_oz(z,5,e,s,gg)){bAO.wxVkey=1
}
var oBO=_v()
_(e0N,oBO)
if(_oz(z,6,e,s,gg)){oBO.wxVkey=1
}
bAO.wxXCkey=1
oBO.wxXCkey=1
_(t9N,e0N)
_(a8N,t9N)
}
a8N.wxXCkey=1
a8N.wxXCkey=3
return r
}
e_[x[36]]={f:m36,j:[],i:[],ti:[],ic:[]}
d_[x[37]]={}
var m37=function(e,s,r,gg){
var z=gz$gwx2_38()
var oDO=_v()
_(r,oDO)
if(_oz(z,0,e,s,gg)){oDO.wxVkey=1
var fEO=_n('ht-modal')
_rz(z,fEO,'compid',1,e,s,gg)
_(oDO,fEO)
}
oDO.wxXCkey=1
oDO.wxXCkey=3
return r
}
e_[x[37]]={f:m37,j:[],i:[],ti:[],ic:[]}
d_[x[38]]={}
var m38=function(e,s,r,gg){
var z=gz$gwx2_39()
var hGO=_v()
_(r,hGO)
if(_oz(z,0,e,s,gg)){hGO.wxVkey=1
var oHO=_n('ht-modal')
_rz(z,oHO,'compid',1,e,s,gg)
_(hGO,oHO)
}
hGO.wxXCkey=1
hGO.wxXCkey=3
return r
}
e_[x[38]]={f:m38,j:[],i:[],ti:[],ic:[]}
d_[x[39]]={}
d_[x[39]]["renderButton"]=function(e,s,r,gg){
var z=gz$gwx2_40()
var b=x[39]+':renderButton'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/cloud_settlement/shopping_address/index.wxml"],"",1)
if(p_[b]){_wl(b,x[39]);return}
p_[b]=true
try{
var oB=_n('adapter-xr-empty')
_rz(z,oB,'compid',43,e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m39=function(e,s,r,gg){
var z=gz$gwx2_40()
var oJO=_v()
_(r,oJO)
if(_oz(z,0,e,s,gg)){oJO.wxVkey=1
var lKO=_n('ht-login-wrapper')
_rz(z,lKO,'compid',1,e,s,gg)
var aLO=_n('ht-header-status-bar')
_rz(z,aLO,'compid',2,e,s,gg)
_(lKO,aLO)
var tMO=_n('heytea-components')
_rz(z,tMO,'compid',3,e,s,gg)
_(lKO,tMO)
var eNO=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var cTO=_mz(z,'scroll-view',['class',6,'scrollY',1,'style',2],[],e,s,gg)
var hUO=_v()
_(cTO,hUO)
if(_oz(z,9,e,s,gg)){hUO.wxVkey=1
}
var oVO=_v()
_(cTO,oVO)
if(_oz(z,10,e,s,gg)){oVO.wxVkey=1
}
var oXO=_v()
_(cTO,oXO)
var lYO=function(t1O,aZO,e2O,gg){
var o4O=_n('address-item')
_rz(z,o4O,'compid',15,t1O,aZO,gg)
_(e2O,o4O)
return e2O
}
oXO.wxXCkey=4
_2z(z,13,lYO,e,s,gg,oXO,'address','index','key')
var cWO=_v()
_(cTO,cWO)
if(_oz(z,16,e,s,gg)){cWO.wxVkey=1
var x5O=_v()
_(cWO,x5O)
var o6O=function(c8O,f7O,h9O,gg){
var cAP=_n('address-item')
_rz(z,cAP,'compid',21,c8O,f7O,gg)
_(h9O,cAP)
return h9O
}
x5O.wxXCkey=4
_2z(z,19,o6O,e,s,gg,x5O,'address','index','key')
}
var oBP=_v()
_(cTO,oBP)
var lCP=function(tEP,aDP,eFP,gg){
var oHP=_n('address-item')
_rz(z,oHP,'compid',26,tEP,aDP,gg)
_(eFP,oHP)
return eFP
}
oBP.wxXCkey=4
_2z(z,24,lCP,e,s,gg,oBP,'address','index','key')
hUO.wxXCkey=1
oVO.wxXCkey=1
cWO.wxXCkey=1
cWO.wxXCkey=3
_(eNO,cTO)
var xIP=_v()
_(eNO,xIP)
var oJP=_oz(z,28,e,s,gg)
var fKP=_gd(x[39],oJP,e_,d_)
if(fKP){
var cLP=_1z(z,27,e,s,gg) || {}
var cur_globalf=gg.f
xIP.wxXCkey=3
fKP(cLP,cLP,xIP,gg)
gg.f=cur_globalf
}
else _w(oJP,x[39],1,1305)
var bOO=_v()
_(eNO,bOO)
if(_oz(z,29,e,s,gg)){bOO.wxVkey=1
}
var oPO=_v()
_(eNO,oPO)
if(_oz(z,30,e,s,gg)){oPO.wxVkey=1
var hMP=_n('no-shop-tip')
_rz(z,hMP,'compid',31,e,s,gg)
_(oPO,hMP)
}
var xQO=_v()
_(eNO,xQO)
if(_oz(z,32,e,s,gg)){xQO.wxVkey=1
var oNP=_n('need-login-baffle')
_rz(z,oNP,'compid',33,e,s,gg)
_(xQO,oNP)
}
var cOP=_n('address-alert-confirm')
_rz(z,cOP,'compid',34,e,s,gg)
_(eNO,cOP)
var oRO=_v()
_(eNO,oRO)
if(_oz(z,35,e,s,gg)){oRO.wxVkey=1
var oPP=_n('location-access-allow')
_rz(z,oPP,'compid',36,e,s,gg)
_(oRO,oPP)
}
var lQP=_n('no-support-modal')
_rz(z,lQP,'compid',37,e,s,gg)
_(eNO,lQP)
var fSO=_v()
_(eNO,fSO)
if(_oz(z,38,e,s,gg)){fSO.wxVkey=1
var aRP=_n('a-modal')
_rz(z,aRP,'compid',39,e,s,gg)
_(fSO,aRP)
}
var tSP=_n('modal')
_rz(z,tSP,'id',40,e,s,gg)
_(eNO,tSP)
var eTP=_n('olympic-address-modal')
_rz(z,eTP,'compid',41,e,s,gg)
_(eNO,eTP)
bOO.wxXCkey=1
oPO.wxXCkey=1
oPO.wxXCkey=3
xQO.wxXCkey=1
xQO.wxXCkey=3
oRO.wxXCkey=1
oRO.wxXCkey=3
fSO.wxXCkey=1
fSO.wxXCkey=3
_(lKO,eNO)
_(oJO,lKO)
}
oJO.wxXCkey=1
oJO.wxXCkey=3
return r
}
e_[x[39]]={f:m39,j:[],i:[],ti:[],ic:[]}
d_[x[40]]={}
var m40=function(e,s,r,gg){
var z=gz$gwx2_41()
var oVP=_v()
_(r,oVP)
if(_oz(z,0,e,s,gg)){oVP.wxVkey=1
}
oVP.wxXCkey=1
return r
}
e_[x[40]]={f:m40,j:[],i:[],ti:[],ic:[]}
d_[x[41]]={}
var m41=function(e,s,r,gg){
var z=gz$gwx2_42()
var oXP=_v()
_(r,oXP)
if(_oz(z,0,e,s,gg)){oXP.wxVkey=1
var fYP=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var cZP=_mz(z,'view',['catchtap',3,'class',1],[],e,s,gg)
var h1P=_mz(z,'scroll-view',['class',5,'scrollY',1],[],e,s,gg)
var o2P=_v()
_(h1P,o2P)
if(_oz(z,7,e,s,gg)){o2P.wxVkey=1
}
var c3P=_v()
_(h1P,c3P)
if(_oz(z,8,e,s,gg)){c3P.wxVkey=1
}
o2P.wxXCkey=1
c3P.wxXCkey=1
_(cZP,h1P)
_(fYP,cZP)
_(oXP,fYP)
}
oXP.wxXCkey=1
return r
}
e_[x[41]]={f:m41,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['pages/index/cloud_settlement/components/SheetContentModal/index.json'] = {"component":true,"usingComponents":{"sheet-modal":"../../../../../components/modal/sheet_modal","adapter-xr-empty":"../../../../../components/common/adapterXrBtn"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/components/SheetContentModal/index.wxml'] = [$gwx2, './pages/index/cloud_settlement/components/SheetContentModal/index.wxml'];else __wxAppCode__['pages/index/cloud_settlement/components/SheetContentModal/index.wxml'] = $gwx2( './pages/index/cloud_settlement/components/SheetContentModal/index.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/components/choose_takeaway_shop/_component/item_shop.json'] = {"component":true,"usingComponents":{"status-tag":"./status_tag"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/components/choose_takeaway_shop/_component/item_shop.wxml'] = [$gwx2, './pages/index/cloud_settlement/components/choose_takeaway_shop/_component/item_shop.wxml'];else __wxAppCode__['pages/index/cloud_settlement/components/choose_takeaway_shop/_component/item_shop.wxml'] = $gwx2( './pages/index/cloud_settlement/components/choose_takeaway_shop/_component/item_shop.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/components/choose_takeaway_shop/_component/status_tag.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/components/choose_takeaway_shop/_component/status_tag.wxml'] = [$gwx2, './pages/index/cloud_settlement/components/choose_takeaway_shop/_component/status_tag.wxml'];else __wxAppCode__['pages/index/cloud_settlement/components/choose_takeaway_shop/_component/status_tag.wxml'] = $gwx2( './pages/index/cloud_settlement/components/choose_takeaway_shop/_component/status_tag.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/components/choose_takeaway_shop/index.json'] = {"component":true,"usingComponents":{"modal":"../../../../../components/modal/sheet_modal","item-shop":"./_component/item_shop"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/components/choose_takeaway_shop/index.wxml'] = [$gwx2, './pages/index/cloud_settlement/components/choose_takeaway_shop/index.wxml'];else __wxAppCode__['pages/index/cloud_settlement/components/choose_takeaway_shop/index.wxml'] = $gwx2( './pages/index/cloud_settlement/components/choose_takeaway_shop/index.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/components/enterprise_discount/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/components/enterprise_discount/index.wxml'] = [$gwx2, './pages/index/cloud_settlement/components/enterprise_discount/index.wxml'];else __wxAppCode__['pages/index/cloud_settlement/components/enterprise_discount/index.wxml'] = $gwx2( './pages/index/cloud_settlement/components/enterprise_discount/index.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/components/goods_item/index.json'] = {"component":true,"usingComponents":{"heytea-image":"../../../../../components/heyteaImage/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/components/goods_item/index.wxml'] = [$gwx2, './pages/index/cloud_settlement/components/goods_item/index.wxml'];else __wxAppCode__['pages/index/cloud_settlement/components/goods_item/index.wxml'] = $gwx2( './pages/index/cloud_settlement/components/goods_item/index.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/components/header_address/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/components/header_address/index.wxml'] = [$gwx2, './pages/index/cloud_settlement/components/header_address/index.wxml'];else __wxAppCode__['pages/index/cloud_settlement/components/header_address/index.wxml'] = $gwx2( './pages/index/cloud_settlement/components/header_address/index.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/components/heytea_lists/index.json'] = {"component":true,"usingComponents":{"goods-item":"../goods_item/index","goods-set-meal":"../../../../../components/goods_box/goods_setMeal"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/components/heytea_lists/index.wxml'] = [$gwx2, './pages/index/cloud_settlement/components/heytea_lists/index.wxml'];else __wxAppCode__['pages/index/cloud_settlement/components/heytea_lists/index.wxml'] = $gwx2( './pages/index/cloud_settlement/components/heytea_lists/index.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/components/list_modal/list_modal.json'] = {"component":true,"usingComponents":{"ht-modal":"../../../../../components/modal/modal"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/components/list_modal/list_modal.wxml'] = [$gwx2, './pages/index/cloud_settlement/components/list_modal/list_modal.wxml'];else __wxAppCode__['pages/index/cloud_settlement/components/list_modal/list_modal.wxml'] = $gwx2( './pages/index/cloud_settlement/components/list_modal/list_modal.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/components/mix_pay/index.json'] = {"component":true,"usingComponents":{"heytea-image":"../../../../../components/heyteaImage/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/components/mix_pay/index.wxml'] = [$gwx2, './pages/index/cloud_settlement/components/mix_pay/index.wxml'];else __wxAppCode__['pages/index/cloud_settlement/components/mix_pay/index.wxml'] = $gwx2( './pages/index/cloud_settlement/components/mix_pay/index.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/components/modal/aModal.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/components/modal/aModal.wxml'] = [$gwx2, './pages/index/cloud_settlement/components/modal/aModal.wxml'];else __wxAppCode__['pages/index/cloud_settlement/components/modal/aModal.wxml'] = $gwx2( './pages/index/cloud_settlement/components/modal/aModal.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/components/mode_item/index.json'] = {"component":true,"usingComponents":{"rotate-view":"../../../../../components/display/rotate_view"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/components/mode_item/index.wxml'] = [$gwx2, './pages/index/cloud_settlement/components/mode_item/index.wxml'];else __wxAppCode__['pages/index/cloud_settlement/components/mode_item/index.wxml'] = $gwx2( './pages/index/cloud_settlement/components/mode_item/index.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/components/order_time/index.json'] = {"component":true,"usingComponents":{"heytea-image":"../../../../../components/heyteaImage/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/components/order_time/index.wxml'] = [$gwx2, './pages/index/cloud_settlement/components/order_time/index.wxml'];else __wxAppCode__['pages/index/cloud_settlement/components/order_time/index.wxml'] = $gwx2( './pages/index/cloud_settlement/components/order_time/index.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/components/payconfirm_modal/index.json'] = {"component":true,"usingComponents":{"pop-up":"../../../../../components/pop_up/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/components/payconfirm_modal/index.wxml'] = [$gwx2, './pages/index/cloud_settlement/components/payconfirm_modal/index.wxml'];else __wxAppCode__['pages/index/cloud_settlement/components/payconfirm_modal/index.wxml'] = $gwx2( './pages/index/cloud_settlement/components/payconfirm_modal/index.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/components/phone_put/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/components/phone_put/index.wxml'] = [$gwx2, './pages/index/cloud_settlement/components/phone_put/index.wxml'];else __wxAppCode__['pages/index/cloud_settlement/components/phone_put/index.wxml'] = $gwx2( './pages/index/cloud_settlement/components/phone_put/index.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/components/sett_tips/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/components/sett_tips/index.wxml'] = [$gwx2, './pages/index/cloud_settlement/components/sett_tips/index.wxml'];else __wxAppCode__['pages/index/cloud_settlement/components/sett_tips/index.wxml'] = $gwx2( './pages/index/cloud_settlement/components/sett_tips/index.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/components/showcase/index.json'] = {"component":true,"usingComponents":{"adder-subtracter":"../../../../../components/display/adder_subtracter"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/components/showcase/index.wxml'] = [$gwx2, './pages/index/cloud_settlement/components/showcase/index.wxml'];else __wxAppCode__['pages/index/cloud_settlement/components/showcase/index.wxml'] = $gwx2( './pages/index/cloud_settlement/components/showcase/index.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/components/skeleton/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/components/skeleton/index.wxml'] = [$gwx2, './pages/index/cloud_settlement/components/skeleton/index.wxml'];else __wxAppCode__['pages/index/cloud_settlement/components/skeleton/index.wxml'] = $gwx2( './pages/index/cloud_settlement/components/skeleton/index.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/components/user_address/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/components/user_address/index.wxml'] = [$gwx2, './pages/index/cloud_settlement/components/user_address/index.wxml'];else __wxAppCode__['pages/index/cloud_settlement/components/user_address/index.wxml'] = $gwx2( './pages/index/cloud_settlement/components/user_address/index.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/components/wallet_pop/index.json'] = {"component":true,"usingComponents":{"ht-modal":"../../../../../components/modal/modal","verify-code":"../../../../../components/common/verify_code"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/components/wallet_pop/index.wxml'] = [$gwx2, './pages/index/cloud_settlement/components/wallet_pop/index.wxml'];else __wxAppCode__['pages/index/cloud_settlement/components/wallet_pop/index.wxml'] = $gwx2( './pages/index/cloud_settlement/components/wallet_pop/index.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/cup_sticker/index.json'] = {"usingComponents":{"navbar":"../../../../components/Navbar/Navbar","new-cup-model":"./new_cup_model","content-sheet":"../../../../components/content_sheet/content_sheet","ht-modal":"../../../../components/modal/modal"},"navigationStyle":"custom","transparentTitle":"auto","titlePenetrate":"YES","navigationBarTextStyle":"white","defaultTitle":"","backgroundColorBottom":"#FEFFFA","backgroundColor":"#FEFFFA"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/cup_sticker/index.wxml'] = [$gwx2, './pages/index/cloud_settlement/cup_sticker/index.wxml'];else __wxAppCode__['pages/index/cloud_settlement/cup_sticker/index.wxml'] = $gwx2( './pages/index/cloud_settlement/cup_sticker/index.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/cup_sticker/new_cup_model.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/cup_sticker/new_cup_model.wxml'] = [$gwx2, './pages/index/cloud_settlement/cup_sticker/new_cup_model.wxml'];else __wxAppCode__['pages/index/cloud_settlement/cup_sticker/new_cup_model.wxml'] = $gwx2( './pages/index/cloud_settlement/cup_sticker/new_cup_model.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/index.json'] = {"usingComponents":{"sett-tips":"./components/sett_tips/index","header-address":"./components/header_address/index","order-time":"./components/order_time/index","heytea-lists":"./components/heytea_lists/index","enterprise-discount":"./components/enterprise_discount/index","showcase":"./components/showcase/index","packaging-bag-entrance":"../../../components/packing_charges/old_index","settlement-entrance-item":"../../../components/settlement_entrance_item/index","heytea-image":"../../../components/heyteaImage/index","mode-item":"./components/mode_item/index","coupon-package":"../../../components/coupon_package/index","user-address":"./components/user_address/index","rotate-view":"../../../components/display/rotate_view","mix-pay":"./components/mix_pay/index","packing-or-tableware-modal":"../../../components/packingOrTablewareModal/index","sheet-content-modal":"./components/SheetContentModal/index","delivery-fee-info-modal":"../../../components/DeliveryFeeInfoModal/index","pay-confirm-modal":"./components/payconfirm_modal/index","wallet-pop":"./components/wallet_pop/index","exps-integral-info-modal":"../../../components/expsIntegralInfoModal/index","shop-confirmation-modal":"../../../components/second_confirmation_modal/modal","list-modal":"./components/list_modal/list_modal","coupon-package-modal":"../../../components/CouponPackageModal/index","settle-choose-activity-modal":"../../../components/SettleChooseActivityModal/index","choose-takeaway-shop":"./components/choose_takeaway_shop/index","modal":"../../../components/modal/modal","skeleton":"./components/skeleton/index","heytea-components":"../../../components/heyteaComponents/index","navbar":"../../../components/Navbar/Navbar","phone-put":"./components/phone_put/index","net-work-error":"../../../components/network_error/network_error","maintain":"../../../components/common/maintain","icon-image":"../../../components/icon/icon_image","specialstoredetail":"../../../subPackageComponent/SpecialStoreDetail/index","dinetakeentrance":"../../../subPackageComponent/DineTakeComponents/DineTakeEntrance/index","dinetakemodal":"../../../subPackageComponent/DineTakeComponents/DineTakeModal/index"},"navigationStyle":"custom","disableScroll":true,"componentPlaceholder":{"specialstoredetail":"view","dinetakeentrance":"view","dinetakemodal":"view"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/index.wxml'] = [$gwx2, './pages/index/cloud_settlement/index.wxml'];else __wxAppCode__['pages/index/cloud_settlement/index.wxml'] = $gwx2( './pages/index/cloud_settlement/index.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/insert_address/_insert_address/history_phone_list.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/insert_address/_insert_address/history_phone_list.wxml'] = [$gwx2, './pages/index/cloud_settlement/insert_address/_insert_address/history_phone_list.wxml'];else __wxAppCode__['pages/index/cloud_settlement/insert_address/_insert_address/history_phone_list.wxml'] = $gwx2( './pages/index/cloud_settlement/insert_address/_insert_address/history_phone_list.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/insert_address/_insert_address/insert_address_item.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/insert_address/_insert_address/insert_address_item.wxml'] = [$gwx2, './pages/index/cloud_settlement/insert_address/_insert_address/insert_address_item.wxml'];else __wxAppCode__['pages/index/cloud_settlement/insert_address/_insert_address/insert_address_item.wxml'] = $gwx2( './pages/index/cloud_settlement/insert_address/_insert_address/insert_address_item.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/insert_address/index.json'] = {"usingComponents":{"insert-address-item":"./_insert_address/insert_address_item","history-phone-list":"./_insert_address/history_phone_list","a-modal":"../components/modal/aModal","modal":"../modal/modal","heytea-components":"../../../../components/heyteaComponents/index"},"backgroundColor":"#F7F7F7"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/insert_address/index.wxml'] = [$gwx2, './pages/index/cloud_settlement/insert_address/index.wxml'];else __wxAppCode__['pages/index/cloud_settlement/insert_address/index.wxml'] = $gwx2( './pages/index/cloud_settlement/insert_address/index.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/modal/modal.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/modal/modal.wxml'] = [$gwx2, './pages/index/cloud_settlement/modal/modal.wxml'];else __wxAppCode__['pages/index/cloud_settlement/modal/modal.wxml'] = $gwx2( './pages/index/cloud_settlement/modal/modal.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/package_fee_details/index.json'] = {"usingComponents":{"heytea-image":"../../../../components/heyteaImage/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/package_fee_details/index.wxml'] = [$gwx2, './pages/index/cloud_settlement/package_fee_details/index.wxml'];else __wxAppCode__['pages/index/cloud_settlement/package_fee_details/index.wxml'] = $gwx2( './pages/index/cloud_settlement/package_fee_details/index.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/preview_premium_member/index.json'] = {"usingComponents":{"premiummember":"../../../../subPackageComponent/premium-member/index"},"componentPlaceholder":{"codecom":"view","premiummember":"view"},"navigationStyle":"custom","allowsBounceVertical":"NO","titlePenetrate":"YES","defaultTitle":"","enablePullDownRefresh":false,"transparentTitle":"auto","navigationBarTitleText":"","backgroundColorBottom":"#FEFFFA","backgroundColorTop":"#FEFFFA","initialRenderingCache":"static","disableScroll":true};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/preview_premium_member/index.wxml'] = [$gwx2, './pages/index/cloud_settlement/preview_premium_member/index.wxml'];else __wxAppCode__['pages/index/cloud_settlement/preview_premium_member/index.wxml'] = $gwx2( './pages/index/cloud_settlement/preview_premium_member/index.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/remark/index.json'] = {"usingComponents":{"heytea-components":"../../../../components/heyteaComponents/index","quick-remark":"./quick_remark","ht-header-status-bar":"../../../../components/headerStatusBar/index"},"navigationStyle":"custom","disableScroll":true};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/remark/index.wxml'] = [$gwx2, './pages/index/cloud_settlement/remark/index.wxml'];else __wxAppCode__['pages/index/cloud_settlement/remark/index.wxml'] = $gwx2( './pages/index/cloud_settlement/remark/index.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/remark/quick_remark.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/remark/quick_remark.wxml'] = [$gwx2, './pages/index/cloud_settlement/remark/quick_remark.wxml'];else __wxAppCode__['pages/index/cloud_settlement/remark/quick_remark.wxml'] = $gwx2( './pages/index/cloud_settlement/remark/quick_remark.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/select_address/_select_address/_map_search/address_item.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/select_address/_select_address/_map_search/address_item.wxml'] = [$gwx2, './pages/index/cloud_settlement/select_address/_select_address/_map_search/address_item.wxml'];else __wxAppCode__['pages/index/cloud_settlement/select_address/_select_address/_map_search/address_item.wxml'] = $gwx2( './pages/index/cloud_settlement/select_address/_select_address/_map_search/address_item.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/select_address/_select_address/_map_search/keyword_search.json'] = {"component":true,"usingComponents":{"search-bar":"./search_bar","address-item":"./address_item"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/select_address/_select_address/_map_search/keyword_search.wxml'] = [$gwx2, './pages/index/cloud_settlement/select_address/_select_address/_map_search/keyword_search.wxml'];else __wxAppCode__['pages/index/cloud_settlement/select_address/_select_address/_map_search/keyword_search.wxml'] = $gwx2( './pages/index/cloud_settlement/select_address/_select_address/_map_search/keyword_search.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/select_address/_select_address/_map_search/search_bar.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/select_address/_select_address/_map_search/search_bar.wxml'] = [$gwx2, './pages/index/cloud_settlement/select_address/_select_address/_map_search/search_bar.wxml'];else __wxAppCode__['pages/index/cloud_settlement/select_address/_select_address/_map_search/search_bar.wxml'] = $gwx2( './pages/index/cloud_settlement/select_address/_select_address/_map_search/search_bar.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/select_address/_select_address/map_search.json'] = {"component":true,"usingComponents":{"ht-map":"../../../../../components/map/index","search-bar":"./_map_search/search_bar","address-item":"./_map_search/address_item","keyword-search":"./_map_search/keyword_search"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/select_address/_select_address/map_search.wxml'] = [$gwx2, './pages/index/cloud_settlement/select_address/_select_address/map_search.wxml'];else __wxAppCode__['pages/index/cloud_settlement/select_address/_select_address/map_search.wxml'] = $gwx2( './pages/index/cloud_settlement/select_address/_select_address/map_search.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/select_address/index.json'] = {"usingComponents":{"map-search":"./_select_address/map_search"},"disableScroll":true};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/select_address/index.wxml'] = [$gwx2, './pages/index/cloud_settlement/select_address/index.wxml'];else __wxAppCode__['pages/index/cloud_settlement/select_address/index.wxml'] = $gwx2( './pages/index/cloud_settlement/select_address/index.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/shopping_address/_shoppinng_address/address_list_item.json'] = {"component":true,"usingComponents":{"pull-transverse":"../../../../../components/pull_transverse/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/shopping_address/_shoppinng_address/address_list_item.wxml'] = [$gwx2, './pages/index/cloud_settlement/shopping_address/_shoppinng_address/address_list_item.wxml'];else __wxAppCode__['pages/index/cloud_settlement/shopping_address/_shoppinng_address/address_list_item.wxml'] = $gwx2( './pages/index/cloud_settlement/shopping_address/_shoppinng_address/address_list_item.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/shopping_address/_shoppinng_address/no_support_modal.json'] = {"component":true,"usingComponents":{"ht-modal":"../../../../../components/modal/modal"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/shopping_address/_shoppinng_address/no_support_modal.wxml'] = [$gwx2, './pages/index/cloud_settlement/shopping_address/_shoppinng_address/no_support_modal.wxml'];else __wxAppCode__['pages/index/cloud_settlement/shopping_address/_shoppinng_address/no_support_modal.wxml'] = $gwx2( './pages/index/cloud_settlement/shopping_address/_shoppinng_address/no_support_modal.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/shopping_address/_shoppinng_address/olympic_address_modal.json'] = {"component":true,"usingComponents":{"ht-modal":"../../../../../components/modal/modal"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/shopping_address/_shoppinng_address/olympic_address_modal.wxml'] = [$gwx2, './pages/index/cloud_settlement/shopping_address/_shoppinng_address/olympic_address_modal.wxml'];else __wxAppCode__['pages/index/cloud_settlement/shopping_address/_shoppinng_address/olympic_address_modal.wxml'] = $gwx2( './pages/index/cloud_settlement/shopping_address/_shoppinng_address/olympic_address_modal.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/shopping_address/index.json'] = {"usingComponents":{"ht-login-wrapper":"../../../../components/login_wrapper/index","ht-header-status-bar":"../../../../components/headerStatusBar/index","heytea-components":"../../../../components/heyteaComponents/index","address-item":"./_shoppinng_address/address_list_item","no-shop-tip":"./no_shop_tip","need-login-baffle":"../../../../components/need_login_baffle/index","address-alert-confirm":"../../_index/party_type_modal/address_alert_confirm","location-access-allow":"./location_access_allow/index","no-support-modal":"./_shoppinng_address/no_support_modal","a-modal":"../components/modal/aModal","modal":"../modal/modal","olympic-address-modal":"./_shoppinng_address/olympic_address_modal","adapter-xr-empty":"../../../../components/common/adapterXrBtn"},"navigationBarTitleText":"","disableScroll":true,"navigationStyle":"custom","allowsBounceVertical":"NO","defaultTitle":"","transparentTitle":"always","titlePenetrate":"YES"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/shopping_address/index.wxml'] = [$gwx2, './pages/index/cloud_settlement/shopping_address/index.wxml'];else __wxAppCode__['pages/index/cloud_settlement/shopping_address/index.wxml'] = $gwx2( './pages/index/cloud_settlement/shopping_address/index.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/shopping_address/location_access_allow/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/shopping_address/location_access_allow/index.wxml'] = [$gwx2, './pages/index/cloud_settlement/shopping_address/location_access_allow/index.wxml'];else __wxAppCode__['pages/index/cloud_settlement/shopping_address/location_access_allow/index.wxml'] = $gwx2( './pages/index/cloud_settlement/shopping_address/location_access_allow/index.wxml' );
		__wxAppCode__['pages/index/cloud_settlement/shopping_address/no_shop_tip.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/cloud_settlement/shopping_address/no_shop_tip.wxml'] = [$gwx2, './pages/index/cloud_settlement/shopping_address/no_shop_tip.wxml'];else __wxAppCode__['pages/index/cloud_settlement/shopping_address/no_shop_tip.wxml'] = $gwx2( './pages/index/cloud_settlement/shopping_address/no_shop_tip.wxml' );
	
	__wxRoute = 'pages/index/cloud_settlement/components/SheetContentModal/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/components/SheetContentModal/index.js';	define("pages/index/cloud_settlement/components/SheetContentModal/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[398],{1966:function(t,e,o){o(637)},1967:function(t,e,o){},3628:function(t,e,o){o.r(e),o(1966),e=o(1);var n,s=o.n(e),i=(e=o(5),o.n(e)),p=(e=o(6),e=o.n(e),o(3)),c=o.n(p),a=(p=o(9),o.n(p)),r=(p=o(7),p=o.n(p),o(0)),_=o.n(r),l=o(11),m=o(10);function u(){var t,e;i()(this,u);for(var o=arguments.length,n=Array(o),s=0;s<o;s++)n[s]=arguments[s];return(e=t=c()(this,(t=u.__proto__||Object.getPrototypeOf(u)).call.apply(t,[this].concat(n)))).$usedState=["anonymousState__temp","$compid__2883","$compid__2884","title","content"],t.customComponents=["SheetModal","AdapterXrEmpty"],c()(t,e)}o(1967),n=_.a.Component,p()(u,n),e()(u,[{key:"_constructor",value:function(t){a()(u.prototype.__proto__||Object.getPrototypeOf(u.prototype),"_constructor",this).call(this,t),this.$$refs=new _.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.$prefix,e=Object(r.genCompid)(t+"$compid__2883"),o=(e=s()(e,2))[0],n=(e=e[1],t=Object(r.genCompid)(t+"$compid__2884"),(t=s()(t,2))[0]),i=(t=t[1],this.__props),p=Object(m.b)("settlement").sett_tips,c=i.visible,a=i.onClose,_=(p=void 0===(_=i.title)?p:_,i=void 0===(_=i.content)?"":_,this.$AF0=a,this.$AF1=a,Object(l.c)("img/common/icon-close.png",-1));return r.propsManager.set({visible:c,backgroundColor:"rgba(0, 0, 0, 0.6)",onCancel:this.$AF0},e,o),r.propsManager.set({isOnlyEmpty:!0},t,n),Object.assign(this.__state,{anonymousState__temp:_,$compid__2883:e,$compid__2884:t,title:p,content:i}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){}}]),n=p=u,p.$$events=["$AF1"],p.$$componentPath="pages/index/cloud_settlement/components/SheetContentModal/index",e=n,Component(o(0).default.createComponent(e))},637:function(t,e,o){t.exports=o.p+"pages/index/cloud_settlement/components/SheetContentModal/index.wxml"}},[[3628,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/components/SheetContentModal/index.js");
 		__wxRoute = 'pages/index/cloud_settlement/components/choose_takeaway_shop/_component/item_shop';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/components/choose_takeaway_shop/_component/item_shop.js';	define("pages/index/cloud_settlement/components/choose_takeaway_shop/_component/item_shop.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[399],{1993:function(t,e,o){o(651)},1994:function(t,e,o){},3642:function(t,e,o){o.r(e),o(1993),e=o(16);var a,n=o.n(e),s=(e=o(1),o.n(e)),r=(e=o(5),o.n(e)),i=(e=o(6),e=o.n(e),o(3)),p=o.n(i),_=(i=o(9),o.n(i)),c=(i=o(7),i=o.n(i),o(0)),l=o.n(c),u=o(11),m=o(10),g=o(4),h=o(21),d=o(14),y=(o(1994),o(24)),S=o(13),k=o(19),b=o(88),f=o(18),x=o(29),C=o(72),O="#F8DC8A",v="#F18787",w=function(t){var e="#000000";return 30<=t&&t<60?e="#ED8635":60<=t&&(e="#EE3F4D"),e};function E(){var t,e;r()(this,E);for(var o=arguments.length,a=Array(o),n=0;n<o;n++)a[n]=arguments[n];return(e=t=p()(this,(e=E.__proto__||Object.getPrototypeOf(E)).call.apply(e,[this].concat(a)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","anonymousState__temp5","anonymousState__temp6","anonymousState__temp7","anonymousState__temp10","anonymousState__temp11","anonymousState__temp14","loopArray1096","loopArray1097","selected","is_tea_house","isNewShop","isStar","starName","isGroupMeal","shopState","ShopState","tags","shopCloseState","distanceWithUnit","showDistance","isTakeaway","shop_labels","store_new_store","name","pause_appointment","can_appointment","address","takeOrderOrLookText","isEntertainOrParty","shopStateVo","shop","tea_surplus_stock","fresh_surplus_stock","index","pageType"],t.handleStarClick=function(){var e=(o=t.props).onCancelStar,o=o.shop;e&&o&&t.props.onCancelStar(o)},t.handleClick=function(){var e=(a=t.props).index,o=a.shop,a=a.onItemClick;C.a.setShopOverSeaInfo(o),o&&a&&t.props.onItemClick(o,e)},t.handleConfirmClick=function(e){e.stopPropagation(),(e=t.props.shop).is_to_oversea_app?t.handleClick():(x.a.off("onConfirmShop"),x.a.on("onConfirmShop",(function(){return t.handleClick(),x.a.off("onConfirmShop"),!0})),f.b.to(g.u.shopDetail+"?shopId="+e.id+"&is_to_oversea_app="+e.is_to_oversea_app))},t.customComponents=["StatusTag"],p()(t,e)}a=l.a.Component,i()(E,a),e()(E,[{key:"_constructor",value:function(t){_()(E.prototype.__proto__||Object.getPrototypeOf(E.prototype),"_constructor",this).call(this,t),this.state={shopCloseState:!1,isEntertainOrParty:!1,shopState:0,shopStateVo:{isNewShop:!1,takeOrderOrLookText:"",tags:[],showProgress:!1,progress:0,progressColor:"",progressText:"",distanceWithUnit:"",address:""}},this.$$refs=new l.a.RefsArray}},{key:"componentDidMount",value:function(){S.a.postUserBase({type:"show",data:{eventId:"1.3.3.8"}})}},{key:"_createData",value:function(){var t=this,e=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),o=(g=this.__props).shop,a=g.starName,n=void 0!==(n=g.isStar)&&n,r=void 0===(r=g.showDistance)||r,i=void 0!==(i=g.isGroupMeal)&&i,p=void 0===(p=g.tea_surplus_stock)?0:p,_=void 0===(_=g.fresh_surplus_stock)?0:_,l=g.isTakeaway,g=g.selected,y=(k=this.__state).shopCloseState,S=k.shopState,k=k.shopStateVo,b=(v=Object(m.b)("index")).store_distance_self,f=v.store_new_store,x=v.pause_appointment,C=v.can_appointment,O=v.cup_of_tea,v=v.some_fresh_food,w=k.isNewShop,E=k.takeOrderOrLookText,A=k.distanceWithUnit,$=k.tags,T=(k=k.address,void 0===(T=(o=o||{}).name)?"":T),D=void 0===(j=o.shop_labels)?[]:j,j=o.is_tea_house,z=(o=g?Object(u.c)("/img/index/v2/shop_selected.png",-1):null,n?Object(u.c)("/img/index/icon_star.png",-1):null),F=Object(u.c)("/img/common/icon/arr_r.png",-1),B=i&&S===h.c.StopGroupAppointment?Object(c.internal_inline_style)({flex:1}):null,P=i&&S!==h.c.StopGroupAppointment?Object(u.c)("/img/group_meal/select_shop/ic_shop_date.png",28):null,N=(O=i&&S!==h.c.StopGroupAppointment?m.a.template(O,{tea_surplus_stock:p}):null,p=i&&S!==h.c.StopGroupAppointment?m.a.template(v,{fresh_surplus_stock:_}):null,v=Object(u.c)(y?"/img/index/icon_location_dis1.png":"/img/index/icon_location1.png",-1),_=l&&d.a.lang&&-1<d.a.lang.indexOf("zh")?b:"",this.$AF0=function(e){e.stopPropagation(),t.handleClick()},y=Array.isArray(D)&&void 0!==S,b=$.length?$.map((function(t,o){t={$original:Object(c.internal_get_original)(t)};var a=$.length?"c-item-shop-status-bar-"+o:null,n=(o=Object(c.genCompid)(e+"ccbhzzzzzz"+o,!0),(o=s()(o,2))[0]);return o=o[1],$.length&&c.propsManager.set({text:t.$original.text||"",imgSrc:t.$original.imgSrc,color:t.$original.color,fontSize:t.$original.size,fontFamily:t.$original.fontFamily,position:t.$original.position,top:t.$original.top,backgroundColor:t.$original.bgColor,margin:t.$original.margin,width:t.$original.imgSrc?t.$original.width:0},o,n),{$LS__temp9:a,$compid__2882:o,$original:t.$original}})):[],y?D.map((function(t,e){t={$original:Object(c.internal_get_original)(t)};var o=1===S||2===S||8===S;return{isLast:e=D.length-1===e,grayColor:o,$LS__temp13:Array.isArray(D)&&void 0!==S?Object(c.internal_inline_style)({opacity:o?.5:1}):null,$original:t.$original}})):[]);return Object.assign(this.__state,{anonymousState__temp:o,anonymousState__temp2:z,anonymousState__temp3:F,anonymousState__temp4:B,anonymousState__temp5:P,anonymousState__temp6:O,anonymousState__temp7:p,anonymousState__temp10:v,anonymousState__temp11:_,anonymousState__temp14:y,loopArray1096:b,loopArray1097:N,selected:g,is_tea_house:j,isNewShop:w,isStar:n,starName:a,isGroupMeal:i,ShopState:h.c,tags:$,distanceWithUnit:A,showDistance:r,isTakeaway:l,shop_labels:D,store_new_store:f,name:T,pause_appointment:x,can_appointment:C,address:k,takeOrderOrLookText:E}),this.__state}},{key:"$AF0",value:function(t){t.stopPropagation()}}]),a=i=E,i.$$events=["handleConfirmClick","$AF0"],i.$$componentPath="pages/index/cloud_settlement/components/choose_takeaway_shop/_component/item_shop",(e=a).getDerivedStateFromProps=function(t){var e=(d=Object(m.b)("index")).store_tag_forward,o=d.store_tag_rest,a=d.store_tag_busy,s=d.store_tag_takeaway,r=d.store_tag_make_busy,i=d.store_tag_appointment,p=d.store_tag_only_takeaway,_=d.store_make_count_unit,c=d.store_make_count_cup,l=d.store_card_order,g=d.store_tag_suspend,d=(d=Object(m.b)("code")).take_status_making,S=t.shop,f=t.pageType,x=(t=void 0!==(t=t.hideBusySpecial)&&t,(G=S||{}).is_new_shop_label),C=G.distance,E=void 0===(E=G.address)?"":E,A=G.expect_time,$=G.expect_takeaway_time,T=G.busy_state,D=G.is_open,j=G.is_enable,z=G.is_actived,F=G.is_busy,B=G.region_code,P=G.making_cups_count,N=G.making_order_count,L=G.only_takeaway,M=G.making_time,G=G.estimate_time,U=(U=Object(h.g)(S,h.e.takeoutAddress?1:0))||h.c.Others,I=function(t){return{[h.c.ComingSoon]:[{text:S&&S.closed_label||e,size:20,color:"#5D5D5D",bgColor:"#EEEEEE"}],[h.c.OutOfService]:[{text:o,color:"#5D5D5D",size:20,bgColor:"#EEEEEE"}],[h.c.Busy]:[{text:2===t?r:a,color:"#5D5D5D",bgColor:"#EDEEEE",size:20}],[h.c.SupportTakeaway]:[{text:s,color:"#5AA540",bgColor:"#EAF3E8",size:20}],[h.c.BusySupportPreMade]:[{text:r,color:"#C21F30",bgColor:"#FAE8E8",size:20,width:418}],[h.c.BusyToStopMake]:[{text:g,color:"#C21F30",bgColor:"#FAE8E8",size:20,width:418}],[h.c.SupportAppointment]:[{text:o,color:"#5D5D5D",size:20,bgColor:"#EEEEEE"},{text:i,color:"#5AA540",size:20,bgColor:"#EAF3E8"}],[h.c.TakeawayBusy]:[{text:"",color:"",size:0,bgColor:""}],[h.c.OnlyTakeaway]:[{text:p,color:"#CB9964",size:20,bgColor:"#FAF2DE"}],[h.c.Others]:[{text:"",color:"",size:0,bgColor:""}]}},W=function(t){var e=Object(m.b)("index").store_wait_over_hour,o=[];return(t=void 0===(t=t.making_cups)?0:t)&&m.a.parseXmlText(m.a.template(e,{cup:t,color:w(t)})).forEach((function(t){var e=t.color?{fontFamily:"Neutra Text",size:26,position:"relative",top:Object(k.j)(4)+"px",margin:"0px "+Object(k.j)(2)+"px"}:{};o.push(n()({text:t.text,color:t.color||"#000",bgColor:"transparent",size:24,margin:"0px"},e))})),o},V=I(T)[U],R=[h.c.InService,h.c.SupportTakeaway,h.c.TakeawayBusy];return R.includes(U)&&(V=W({time:A,takeawayTime:$,making_orders:N,making_cups:P,making_time:M,estimate_time:G})),2===f&&U===h.c.OnlyTakeaway&&(V=I(T)[h.c.Others]),A=void 0!==(W=h.e.isBusySpecialBenefitForShopList)&&W,$=!!h.e.takeoutAddress||"CN"===B,N=!h.e.takeoutAddress&&L,(R=D&&j&&!(T!==h.b.AUTO_BUSY&&T!==h.b.OPERATIONAL_FACTORS||z||!F||y.a.isPartyMode))&&A&&$&&!t&&!N&&V.push({imgSrc:Object(u.c)("/img/index/img_store_busySpecial_01.png?v=1"),color:"#C21F30",bgColor:"transparent",size:20,width:156}),P=l,M=[h.c.OutOfService,h.c.ComingSoon,h.c.SupportAppointment,h.c.StopGroupAppointment,h.c.Busy].includes(U),M=(!R||!A)&&M,G=0,I=S&&S.busy_max_cup_status?Number((1.1*S.busy_max_cup_limit).toFixed(0)):132,(G=S?Number((S.making_cups_count/I*100).toFixed(0)):0)<10&&(G=10),D="",D=(G=U!==h.c.BusySupportPreMade&&U!==h.c.Busy?G:90)<=50?"#A5D785":50<G&&G<=90?O:v,U===h.c.BusySupportPreMade&&(D=O),U===h.c.Busy&&(D=v),j=1,T=1,S&&(0<S.making_order_count&&(j=S.making_order_count),0<S.making_cups_count)&&(T=S.making_cups_count),z=""+j+_+"/"+T+c+d,F="",C&&(F=C<1e3?C+"m":Object(b.a)(C)+"km"),{shopCloseState:M,isEntertainOrParty:3===f||4===f,shopState:U,shopStateVo:{isNewShop:Boolean(x),takeOrderOrLookText:P,tags:V.filter((function(t){return t.text||t.imgSrc})),showProgress:!1,progress:G,progressColor:D,progressText:z,distanceWithUnit:F,address:E}}},Component(o(0).default.createComponent(e))},651:function(t,e,o){t.exports=o.p+"pages/index/cloud_settlement/components/choose_takeaway_shop/_component/item_shop.wxml"}},[[3642,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/components/choose_takeaway_shop/_component/item_shop.js");
 		__wxRoute = 'pages/index/cloud_settlement/components/choose_takeaway_shop/_component/status_tag';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/components/choose_takeaway_shop/_component/status_tag.js';	define("pages/index/cloud_settlement/components/choose_takeaway_shop/_component/status_tag.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[400],{1995:function(t,o,n){n(652)},1996:function(t,o,n){},3643:function(t,o,n){n.r(o),n(1995),o=n(5);var e,a=n.n(o),s=(o=n(6),o=n.n(o),n(3)),i=n.n(s),r=(s=n(9),n.n(s)),p=(s=n(7),s=n.n(s),n(0)),c=n.n(p),_=n(19);function l(){var t,o;a()(this,l);for(var n=arguments.length,e=Array(n),s=0;s<n;s++)e[s]=arguments[s];return(o=t=i()(this,(t=l.__proto__||Object.getPrototypeOf(l)).call.apply(t,[this].concat(e)))).$usedState=["anonymousState__temp","anonymousState__temp2","text","imgSrc","showMargin"],t.customComponents=[],i()(t,o)}n(1996),e=c.a.Component,s()(l,e),o()(l,[{key:"_constructor",value:function(t){r()(l.prototype.__proto__||Object.getPrototypeOf(l.prototype),"_constructor",this).call(this,t),this.$$refs=new c.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=(l=this.__props).text,o=void 0===(o=l.imgSrc)?"":o,n=l.color,e=void 0===(e=l.fontSize)?20:e,a=void 0===(a=l.backgroundColor)?"#FEFFFA":a,s=l.margin,i=l.width,r=l.fontFamily,c=l.position,l=l.top;return(t=void 0===t?"":t)||o?(n={color:void 0===n?"#DBA871":n,fontSize:Object(_.k)(e)},s&&(n.margin=s),r&&(n.fontFamily=r),c&&(n.position=c),l&&(n.top=l),(e={}).backgroundColor=a,i&&(e.width=Object(_.k)(i)),s=!["transparent","#FEFFFA"].includes(a)||o,r=Object(p.internal_inline_style)(e),c=Object(p.internal_inline_style)(n),Object.assign(this.__state,{anonymousState__temp:r,anonymousState__temp2:c,text:t,imgSrc:o,showMargin:s}),this.__state):null}}]),e=s=l,s.$$events=[],s.$$componentPath="pages/index/cloud_settlement/components/choose_takeaway_shop/_component/status_tag",o=e,Component(n(0).default.createComponent(o))},652:function(t,o,n){t.exports=n.p+"pages/index/cloud_settlement/components/choose_takeaway_shop/_component/status_tag.wxml"}},[[3643,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/components/choose_takeaway_shop/_component/status_tag.js");
 		__wxRoute = 'pages/index/cloud_settlement/components/choose_takeaway_shop/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/components/choose_takeaway_shop/index.js';	define("pages/index/cloud_settlement/components/choose_takeaway_shop/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[401],{1991:function(t,e,n){n(650)},1992:function(t,e,n){},3641:function(t,e,n){n.r(e),n(1991),e=n(2);var o=n.n(e),a=(e=n(16),n.n(e)),s=(e=n(8),n.n(e)),r=(e=n(1),n.n(e)),i=(e=n(5),n.n(e)),p=(e=n(6),e=n.n(e),n(3)),c=n.n(p),_=(p=n(9),n.n(p)),l=(p=n(7),p=n.n(p),n(0)),u=n.n(l),h=n(20),m=(n(1992),n(21)),d=n(11),y=n(4),$=n(18),g=n(33),f=n.n(g);function v(){var t,e;i()(this,v);for(var n=arguments.length,o=Array(n),a=0;a<n;a++)o[a]=arguments[a];return(e=t=c()(this,(t=v.__proto__||Object.getPrototypeOf(v)).call.apply(t,[this].concat(o)))).$usedState=["$compid__2874","anonymousState__temp","anonymousState__temp2"],t.$AF2Map={},t.customComponents=["Modal","ItemShop"],c()(t,e)}g=u.a.Component,p()(v,g),e()(v,[{key:"_constructor",value:function(t){_()(v.prototype.__proto__||Object.getPrototypeOf(v.prototype),"_constructor",this).call(this,t),this.$$refs=new u.a.RefsArray}},{key:"_createData",value:function(){var t,e=this,n=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),i=Object(l.genCompid)(n+"$compid__2874"),p=(i=r()(i,2))[0],c=(i=i[1],(v=this.__props).shopList),_=v.onCloseModal,u=Object(l.useContext)(m.h),h=function(){_&&_()},g=(t=s()(o.a.mark((function t(n,s){var r,i,p,c;return o.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:r=void 0===(r=(i=n||{}).distance)?null:r,i=void 0===(i=i.delivery_threshold)?0:i,p=u.setTakeawayData,(c=u.takeawayData)&&(c.shopId=n.id,p(a()({},c,{shopType:2,shopId:n.id,distance:r,delivery_threshold:i}))),$.b.tab(y.u.index),h();case 5:case"end":return t.stop()}}),t,e)}))),function(e,n){return t.apply(this,arguments)}),v=function(t){return function(){var n=c||[];return{anonymousState__temp5:n.length?`附近共${n.length}家门店可外送，请选择`:null,loopArray1092:n.length?n.map((function(o,a){o={$original:Object(l.internal_get_original)(o)};var s=n.length?"takeaway-shop-list-item-"+a:null,i="ccbdz"+a,p=(e.$AF2Map[i]=g,Object(l.genCompid)(t+"ccbezzzzzz"+a,!0)),c=(p=r()(p,2))[0];return p=p[1],n.length&&l.propsManager.set({shop:o.$original,index:a,selected:!1,onItemClick:e.$AF2.bind(e,i),pageType:2,tea_surplus_stock:o.$original.tea_surplus_stock,fresh_surplus_stock:o.$original.fresh_surplus_stock,isTakeaway:!0,isStar:o.$original.collection},p,c),{$LS__temp7:s,_$indexKey:i,$compid__2875:p,$original:o.$original}})):[],list:n}}},b=function(){var t=f()("sett-choose-takeaway-shop-header");return e.$AF1=h,{anonymousState__temp3:t,anonymousState__temp4:Object(d.c)("/img/common/icon_modal_close.png")}}();return v=v(n+"ccbczzzzzz")(),this.$AF0=h,l.propsManager.set({visible:!0,backgroundColor:"rgba(0, 0, 0, 0.7)"},i,p),Object.assign(this.__state,{$compid__2874:i,anonymousState__temp:b,anonymousState__temp2:v}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){}},{key:"$AF2",value:function(t){for(var e,n=arguments.length,o=Array(1<n?n-1:0),a=1;a<n;a++)o[a-1]=arguments[a];return this.$AF2Map[t]&&(e=this.$AF2Map)[t].apply(e,o)}}]),g=p=v,p.$$events=["$AF0","$AF1"],p.$$componentPath="pages/index/cloud_settlement/components/choose_takeaway_shop/index",e=g,Object(h.observer)(e),Component(n(0).default.createComponent(e))},650:function(t,e,n){t.exports=n.p+"pages/index/cloud_settlement/components/choose_takeaway_shop/index.wxml"}},[[3641,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/components/choose_takeaway_shop/index.js");
 		__wxRoute = 'pages/index/cloud_settlement/components/enterprise_discount/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/components/enterprise_discount/index.js';	define("pages/index/cloud_settlement/components/enterprise_discount/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[402],{1941:function(t,e,n){n(625)},1942:function(t,e,n){},3615:function(t,e,n){n.r(e),n(1941),e=n(5);var o=n.n(e),s=(e=n(6),e=n.n(e),n(3)),i=n.n(s),c=(s=n(9),n.n(s)),r=(s=n(7),s=n.n(s),n(0)),p=n.n(r);function a(){var t,e;o()(this,a);for(var n=arguments.length,s=Array(n),c=0;c<n;c++)s[c]=arguments[c];return(e=t=i()(this,(t=a.__proto__||Object.getPrototypeOf(a)).call.apply(t,[this].concat(s)))).$usedState=["icon","title","desc"],t.customComponents=[],i()(t,e)}n(1942),r=p.a.Component,s()(a,r),e()(a,[{key:"_constructor",value:function(t){c()(a.prototype.__proto__||Object.getPrototypeOf(a.prototype),"_constructor",this).call(this,t),this.$$refs=new p.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=(n=this.__props).icon,e=n.title,n=n.desc;return Object.assign(this.__state,{icon:void 0===t?"":t,title:void 0===e?"":e,desc:void 0===n?"":n}),this.__state}}]),r=s=a,s.$$events=[],s.$$componentPath="pages/index/cloud_settlement/components/enterprise_discount/index",e=r,p.a.memo(e),Component(n(0).default.createComponent(e))},625:function(t,e,n){t.exports=n.p+"pages/index/cloud_settlement/components/enterprise_discount/index.wxml"}},[[3615,0,1,2]]]); 
 			}); 	require("pages/index/cloud_settlement/components/enterprise_discount/index.js");
 		__wxRoute = 'pages/index/cloud_settlement/components/goods_item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/components/goods_item/index.js';	define("pages/index/cloud_settlement/components/goods_item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[403],{1937:function(t,e,o){o(623)},1938:function(t,e,o){},3613:function(t,e,o){o.r(e),o(1937),e=o(27);var n,i=o.n(e),a=(e=o(1),o.n(e)),c=(e=o(5),o.n(e)),s=(e=o(6),e=o.n(e),o(3)),r=o.n(s),p=(s=o(9),o.n(s)),u=(s=o(7),s=o.n(s),o(0)),m=o.n(u),_=o(262),l=(o(1938),o(25)),y=o(10),d=o(11);function g(){var t,e;c()(this,g);for(var o=arguments.length,n=Array(o),i=0;i<o;i++)n[i]=arguments[i];return(e=t=r()(this,(t=g.__proto__||Object.getPrototypeOf(g)).call.apply(t,[this].concat(n)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","anonymousState__temp5","anonymousState__temp6","$compid__2900","productName","productImageUrl","originPrice","paymentPrice","pmsActivityInfo","isJinxi","activityLabel","activityLabelIcon","discountAmount","showJinxiBuble","showTips","jinxiExcluseLabel","gift","showTag","productTagName","attrs","currency","quantity"],t.customComponents=["HeyteaImage"],r()(t,e)}n=m.a.Component,s()(g,n),e()(g,[{key:"_constructor",value:function(t){p()(g.prototype.__proto__||Object.getPrototypeOf(g.prototype),"_constructor",this).call(this,t),this.$$refs=new m.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t,e=this.$prefix,o=(e=Object(u.genCompid)(e+"$compid__2900"),(e=a()(e,2))[0]),n=(e=e[1],(t=this.__props).currency),c=void 0===(c=t.showTag)?0:c,s=void 0===(s=t.showPrice)||s,r=t.isSelectedTableware,p=t.showJinxiBuble,m=t.onJinxiBubleClick,g=(t=t.goods||{}).productImageUrl,b=t.productTagType,f=t.productTagName,h=t.productTagColor,x=t.productName,v=void 0===(w=t.materials)?[]:w,j=t.price,w=t.originPrice,O=t.quantity,S=t.type,T=t.feeds,$=void 0===($=(N=(t=t.pmsActivityInfo)||{}).activityLabel)?"":$,P=void 0===(P=N.activityLabelIcon)?"":P,A=N.discountAmount,I=N.isJinxi,L=N.showTips,J=N.jinxiPrice,N=N.jinxiExcluseLabel,C=v.filter((function(t){return 1!==t.type||r})).concat(T||[]).map((function(t){return t.name})).join("，"),k=Object(u.useMemo)((function(){return 6===S?[].concat(i()(v||[]),i()(T||[])).reduce((function(t,e){return e=e.price,Object(l.d)(t,e||0)}),0):j}),[S]),B=(J=J||k,k=y.a.getLang("","pms").gift,function(t){t.stopPropagation(),m&&m()}),F=(h=Object(_.isNumber)(b)&&x?Object(u.internal_inline_style)({backgroundColor:h}):null,s=x?Object(u.internal_inline_style)({opacity:s?1:0,marginTop:Boolean(0<c)?"-2px":0}):null,t&&I&&!$&&x?Object(d.c)("img/common/icon/premium_member_price.png"):null),q=(this.$AF0=B,B=L&&x?Object(d.c)("img/common/icon_info_16.png"):null,Boolean(0<c));return b=Object(_.isNumber)(b),x&&t&&I&&!$&&u.propsManager.set({src:F,className:"goods-jinxi-lable",mode:"widthFix"},e,o),Object.assign(this.__state,{anonymousState__temp:h,anonymousState__temp2:s,anonymousState__temp3:F,anonymousState__temp4:B,anonymousState__temp5:q,anonymousState__temp6:b,$compid__2900:e,productName:x,productImageUrl:g,originPrice:w,paymentPrice:J,pmsActivityInfo:t,isJinxi:I,activityLabel:$,activityLabelIcon:P,discountAmount:A,showJinxiBuble:p,showTips:L,jinxiExcluseLabel:N,gift:k,showTag:c,productTagName:f,attrs:C,currency:n,quantity:O}),this.__state}},{key:"$AF0",value:function(t){t.stopPropagation()}}]),n=s=g,s.$$events=["$AF0"],s.$$componentPath="pages/index/cloud_settlement/components/goods_item/index",e=n,Component(o(0).default.createComponent(e))},623:function(t,e,o){t.exports=o.p+"pages/index/cloud_settlement/components/goods_item/index.wxml"}},[[3613,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/components/goods_item/index.js");
 		__wxRoute = 'pages/index/cloud_settlement/components/header_address/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/components/header_address/index.js';	define("pages/index/cloud_settlement/components/header_address/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[404],{1931:function(e,t,s){s(620)},1932:function(e,t,s){},3610:function(e,t,s){s.r(t),s(1931),t=s(1);var n=s.n(t),o=(t=s(5),s.n(t)),a=(t=s(6),t=s.n(t),s(3)),i=s.n(a),c=(a=s(9),s.n(a)),d=(a=s(7),a=s.n(a),s(0)),r=s.n(d),u=s(13),p=s(4),_=s(64),h=s(14),m=s(21),l=s(49),f=s(19),v=(s(1932),s(33)),O=s.n(v),y=s(23),b=p.c.hosts.cdn,A=p.c.routes,T=!Object(f.h)();function x(){var e,t;o()(this,x);for(var s=arguments.length,n=Array(s),a=0;a<s;a++)n[a]=arguments[a];return(t=e=i()(this,(e=x.__proto__||Object.getPrototypeOf(x)).call.apply(e,[this].concat(n)))).$usedState=["anonymousState__temp","anonymousState__temp2","isTakeaway","cdn","addressDescText","isNeedPerfectAddress","distance","viewTitle","distanceText"],e.customComponents=[],i()(e,t)}v=r.a.Component,a()(x,v),t()(x,[{key:"_constructor",value:function(e){c()(x.prototype.__proto__||Object.getPrototypeOf(x.prototype),"_constructor",this).call(this,e),this.$$refs=new r.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var e=this.__props,t=Object(l.a)("index"),s=(L=Object(l.a)("settlement")).common_lady,o=L.common_sir,a=L.sett_head_out_hint,i=void 0===(D=(e=e||{}).selectMode)?_.c.STORE:D,c=e.heyteaAddress,p=e.activityNo,v=h.a.lang,x=(D=e.shop||{}).latitude,g=D.longitude,j=void 0===(e=D.name)?"":e,S=D.address,$=void 0===(e=D.distance)?0:e,k=void 0===(e=(D=c||{}).address)?L.sett_head_select_address:e,w=void 0===(e=D.description)?"":e,E=void 0===(e=D.name)?"":e,F=void 0===(e=D.phone)?"":e,R=void 0===(e=D.sex)?"male":e,M=D.id,N=void 0===(e=(m.e.takeawayData||{}).addressList)?[]:e,D=Object(d.useState)(!!N.length),P=(e=n()(D,2))[0],C=e[1],I=(D=Object(d.useMemo)((function(){var e=(t=1e3<$)?""+($/1e3).toFixed(1):""+$,t=t?"km":"m";return(-1<v.indexOf("zh")?"距您":"")+e+t}),[$,t]),function(e){var t="activityNo="+p;e!==_.c.STORE&&(t+="&isShowUselessAddress=1&addressId="+M),r.a.navigateTo(e===_.c.STORE?{url:A.chooseShop+"?"+t}:N.length||h.a.isGuest||!m.e.isAutoMatchAddress?{url:A.shoppingAddress+"?"+t}:{url:A.insertAddress+"?"+t}),function(e){u.a.postUserBase({type:"click",data:{eventId:e=e===_.c.STORE?"8.169.2.2":"8.169.2.4"}})}(e)}),U=(e=function(){i===_.c.STORE&&r.a.openLocation({latitude:Number(x),longitude:Number(g),name:j,address:S}),U&&I(i)},T&&Object(f.k)(4),Object(d.useMemo)((function(){return!(i!==_.c.TAKEOUT||!c||!c.isDefectInfo)}),[c,i])),J=(t=Object(d.useMemo)((function(){return U?"":E?E+"("+("female"===R?s:o)+") "+F:a}),[U,R,E,L]),i!==_.c.STORE),L=Object(d.useMemo)((function(){return J?U?P?"请选择收货地址":"请填写收货地址":k+" "+w:j}),[J,j,U,P,k,w]),z=(Object(d.useEffect)((function(){return Object(y.reaction)((function(){return N.length}),(function(e){C(!!e)}))})),O()(["header-address",!J&&"store"])),B=(this.$AF0=function(){return I(i)},O()(["h-address-title",!J&&"store"]));return this.$AF1=e,Object.assign(this.__state,{anonymousState__temp:z,anonymousState__temp2:B,isTakeaway:J,cdn:b,addressDescText:t,isNeedPerfectAddress:U,distance:$,viewTitle:L,distanceText:D}),this.__state}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){}}]),a=p=x,p.$$events=["$AF0","$AF1"],p.$$componentPath="pages/index/cloud_settlement/components/header_address/index",v=a,r.a.memo(v),Component(s(0).default.createComponent(v))},620:function(e,t,s){e.exports=s.p+"pages/index/cloud_settlement/components/header_address/index.wxml"}},[[3610,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/components/header_address/index.js");
 		__wxRoute = 'pages/index/cloud_settlement/components/heytea_lists/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/components/heytea_lists/index.js';	define("pages/index/cloud_settlement/components/heytea_lists/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[405],{1935:function(t,e,o){o(622)},1936:function(t,e,o){},3612:function(t,e,o){o.r(e),o(1935),e=o(1);var i=o.n(e),n=(e=o(27),o.n(e)),r=(e=o(16),o.n(e)),a=(e=o(5),o.n(e)),s=(e=o(6),e=o.n(e),o(3)),c=o.n(s),l=(s=o(9),o.n(s)),u=(s=o(7),s=o.n(s),o(0)),p=o.n(u),d=o(4),h=o(49),g=(o(1936),o(23)),_=o(54),$=o(25),m=o(10),y=o(35),f=d.c.hosts.cdn;function A(){var t,e;a()(this,A);for(var o=arguments.length,i=Array(o),s=0;s<o;s++)i[s]=arguments[s];return(e=t=c()(this,(e=A.__proto__||Object.getPrototypeOf(A)).call.apply(e,[this].concat(i)))).$usedState=["loopArray1107","productGroups","cdn","showAllArr","sett_show_less","sett_show_more","products"],t.init=function(e){var o=[],i=t.state.showAllArr[0];(e=void 0===(e=(e||t.props||{}).products)?[]:e).some((function(t){return 0===t.type&&t.showcaseCount}))&&3<e.length&&!i&&t.setState({showAllArr:[i=!0]}),e.length<=2&&t.setState({showAllArr:[i=!1]}),o.push({groupName:"",showGroupName:!1,productList:i?e:e.slice(0,2),hiddenProductList:i?[]:e.slice(2,e.length)}),t.setState({productGroups:o})},t.onToggleShowAll=function(e){var o=(i=t.state).showAllArr,i=i.productGroups,a=!o[e],s=(o[e]=a,c=i[e]).productList,c=c.hiddenProductList;i[e]=r()({},i[e],{productList:a?s.concat(c):s.slice(0,2),hiddenProductList:a?[]:s.slice(2,s.length)}),t.setState({showAllArr:[].concat(n()(o)),productGroups:[].concat(n()(i))})},t.$AF0Map={},t.$AF1Map={},t.customComponents=["GoodsItem","GoodsSetMeal"],c()(t,e)}d=p.a.PureComponent,s()(A,d),e()(A,[{key:"_constructor",value:function(){l()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"_constructor",this).apply(this,arguments),this.state={productGroups:[],showAllArr:[]},this.$$refs=new p.a.RefsArray}},{key:"componentDidMount",value:function(){var t=this;this.init(),this.activityReaction=Object(g.reaction)((function(){return _.a.mapActivityRule}),(function(){t.init()}),{delay:100})}},{key:"componentWillReceiveProps",value:function(t){this.props.products!==t.products&&this.init(t)}},{key:"componentWillUnmount",value:function(){this.activityReaction&&this.activityReaction()}},{key:"_createProductListData",value:function(t){var e=this;return function(o){var n,r,a,s,c=e.props||{},l=c.unit,p=c.isSelectedTableware,d=c.hasActivityInterface,h=void 0!==d&&d,g=c.showJinxiBuble,_=c.onJinxiBubleClick;return{loopArray1106:o.map((function(o,c){var d=null,m=null,y=(0!==(o={$original:Object(u.internal_get_original)(o)}).$original.type&&6!==o.$original.type||(f=(y=o.$original).discountPrice,n=0,6===o.$original.type?n=4:0<f&&(n=1),r=(f=y.pmsActivityInfo)?f.key:"",m=o.$original.uuid+"_"+c+"_"+r),"cccgz"+c),f=(e.$AF0Map[y]=_,3===o.$original.type&&(a=[],o.$original.comboMealPositions.forEach((function(t){t.productList.forEach((function(t){a.push({image:t.productImageUrl||"",name:t.productName||"",desc:(t.materials||[]).filter((function(t){return 1!==t.type||p})).concat(t.feeds||[]).map((function(t){return t.name})).join(", "),price:0,quantity:t.quantity||1})}))})),s=Object($.d)(o.$original.linePrice,o.$original.materialTotal),d=o.$original.uniqueNo+"_"+c),Object(u.genCompid)(t+"cccjzzzzzz"+c,!0)),A=(f=i()(f,2))[0];return f=f[1],0!==o.$original.type&&6!==o.$original.type||u.propsManager.set({goods:o.$original,currency:l,showTag:n,isSelectedTableware:p,hasActivityInterface:h,showJinxiBuble:g,onJinxiBubleClick:e.$AF0.bind(e,y)},f,A),A=Object(u.genCompid)(t+"ccdazzzzzz"+c,!0),A=(c=i()(A,2))[0],c=c[1],3===o.$original.type&&u.propsManager.set({comboType:o.$original.comboMealType,setMealName:o.$original.productName,image:o.$original.productImageUrl||"",unit:l,productId:o.$original.productId,totalPrice:1===o.$original.discountInfoShow?s:o.$original.price,totalDiscount:1===o.$original.discountInfoShow?o.$original.price:0,quantity:o.$original.quantity,setMealGoodsLists:a},c,A),{$LS__temp4:d,$LS__temp2:m,_$indexKey:y,$compid__2902:f,$compid__2903:c,$original:o.$original}})),productList:o}}}},{key:"_createData",value:function(){var t=this,e=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),o=(i=Object(h.a)("settlement")).sett_show_more,i=i.sett_show_less,n=(r=this.__state).showAllArr,r=(r.productGroups||[]).map((function(o,i){var r,a=(r=(o={$original:Object(u.internal_get_original)(o)}).$original).groupName,s=r.showGroupName,c=r.productList,l=0<o.$original.hiddenProductList.length||n[i],p=(r=r.hiddenProductList).filter((function(t){return[0,3,6].includes(t=t.type)})).reduce((function(t,e){return t+e.quantity}),0),d=t._createProductListData(e+"ccchzzzzzz"+i)(c),h=a+"_"+i,g="ccciz"+i;return t.$AF1Map[g]=function(){return t.onToggleShowAll(i)},{groupName:a,showGroupName:s,productList:c,hiddenProductList:r,showMore:l,quantity:p,$LS__temp6:d,$LS__temp8:h,_$indexKey2:g,$LS__temp10:l?n[i]?"":" ("+m.a.template(Object(y.b)("settlement").sett_total_jian,{quantity:p})+")":null,$original:o.$original}}));return Object.assign(this.__state,{loopArray1107:r,cdn:f,sett_show_less:i,sett_show_more:o}),this.__state}},{key:"$AF0",value:function(t){for(var e,o=arguments.length,i=Array(1<o?o-1:0),n=1;n<o;n++)i[n-1]=arguments[n];return this.$AF0Map[t]&&(e=this.$AF0Map)[t].apply(e,i)}},{key:"$AF1",value:function(t){for(var e,o=arguments.length,i=Array(1<o?o-1:0),n=1;n<o;n++)i[n-1]=arguments[n];return this.$AF1Map[t]&&(e=this.$AF1Map)[t].apply(e,i)}}]),d=s=A,s.$$events=["$AF1"],s.$$componentPath="pages/index/cloud_settlement/components/heytea_lists/index",e=d,Component(o(0).default.createComponent(e))},622:function(t,e,o){t.exports=o.p+"pages/index/cloud_settlement/components/heytea_lists/index.wxml"}},[[3612,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/components/heytea_lists/index.js");
 		__wxRoute = 'pages/index/cloud_settlement/components/list_modal/list_modal';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/components/list_modal/list_modal.js';	define("pages/index/cloud_settlement/components/list_modal/list_modal.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[406],{1981:function(t,e,o){o(645)},1982:function(t,e,o){},3636:function(t,e,o){o.r(e),o(1981),e=o(1);var n,a=o.n(e),i=(e=o(5),o.n(e)),s=(e=o(6),e=o.n(e),o(3)),l=o.n(s),p=(s=o(9),o.n(s)),r=(s=o(7),s=o.n(s),o(0)),_=o.n(r);function c(){var t,e;i()(this,c);for(var o=arguments.length,n=Array(o),a=0;a<o;a++)n[a]=arguments[a];return(e=t=l()(this,(t=c.__proto__||Object.getPrototypeOf(c)).call.apply(t,[this].concat(n)))).$usedState=["anonymousState__temp","anonymousState__temp2","loopArray1094","$compid__2876","list","type","title","tText"],t.customComponents=["HtModal"],l()(t,e)}o(1982),n=_.a.Component,s()(c,n),e()(c,[{key:"_constructor",value:function(t){p()(c.prototype.__proto__||Object.getPrototypeOf(c.prototype),"_constructor",this).call(this,t),this.$$refs=new _.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.$prefix,e=(t=Object(r.genCompid)(t+"$compid__2876"),(t=a()(t,2))[0]),o=(t=t[1],void 0===(o=(p=this.__props||{}).list)?[]:o),n=void 0===(i=p.type)?"1":i,i=void 0===(i=p.title)?"":i,s=p.onBackPress,l=p.onStayPress,p="",_=function(){l&&l()},c=("1"===n&&(p="以下商品超出限购件数"),"2"===n&&(p="请调整后重新下单"),this.$AF0=function(){s&&s()},this.$AF1=_,_=Boolean(p)&&"2"===n,Boolean(p)&&"1"===n),m=o.length?o.map((function(t,e){var o,a,i=(t={$original:Object(r.internal_get_original)(t)}).$original,s=i.limitSaleNum;return{thumbnail:i.thumbnail,name:i.name,limitSaleNum:s,canSaleNum:o=void 0===(o=i.canSaleNum)?0:o,quantity:a=void 0===(a=i.quantity)?0:a,tipsText:"2"===n?"暂不支持配送至所选地区":"1"===n?0<o?"1"===n?" (当前已选"+a+"件)":"":"限购"+s+"件，您已达上限":"",$original:t.$original}})):[];return r.propsManager.set({visible:!0},t,e),Object.assign(this.__state,{anonymousState__temp:_,anonymousState__temp2:c,loopArray1094:m,$compid__2876:t,list:o,type:n,title:i,tText:p}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){}}]),n=s=c,s.$$events=["$AF0","$AF1"],s.$$componentPath="pages/index/cloud_settlement/components/list_modal/list_modal",e=n,_.a.memo(e),Component(o(0).default.createComponent(e))},645:function(t,e,o){t.exports=o.p+"pages/index/cloud_settlement/components/list_modal/list_modal.wxml"}},[[3636,0,1,2]]]); 
 			}); 	require("pages/index/cloud_settlement/components/list_modal/list_modal.js");
 		__wxRoute = 'pages/index/cloud_settlement/components/mix_pay/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/components/mix_pay/index.js';	define("pages/index/cloud_settlement/components/mix_pay/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[407],{1962:function(e,t,o){o(635)},1963:function(e,t,o){},3626:function(e,t,o){o.r(t),o(1962),t=o(1);var a,n=o.n(t),i=(t=o(5),o.n(t)),c=(t=o(6),t=o.n(t),o(3)),s=o.n(c),r=(c=o(9),o.n(c)),l=(c=o(7),c=o.n(c),o(0)),p=o.n(l),d=o(4),u=o(64),m=o(25),_=o(10),b=(o(1963),o(11)),h=o(13),y=d.h.cdn;function v(){var e,t;i()(this,v);for(var o=arguments.length,a=Array(o),n=0;n<o;n++)a[n]=arguments[n];return(t=e=s()(this,(t=v.__proto__||Object.getPrototypeOf(v)).call.apply(t,[this].concat(a)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","$compid__2890","totalAmount","cdn","checkBoxVisible","checked","selectedIcon","isShopCanUse","unit","deduction","mixPayTip","modalVisible","orderPrice","balance","mixStatus","shop"],e.initialize=function(){var t=(i=e.props).balance,o=i.orderPrice,a=i.mixStatus,n=void 0===(n=(i=i.shop||{}).id)?"":n,i=void 0===(i=i.city_code)?"":i,c=void 0===(c=((t=t||{}).cashStorage||{}).balance)?"0":c;t=void 0===(t=(t.giftCard||{}).balance)?"0":t,t=o<(c=Object(m.d)(Number(c),Number(t)))?o:c,o={[u.b.WALLET_GIFT]:"钱包+喜卡",[u.b.WALLET_UN_GIFT]:"钱包",[u.b.UN_WALLET_GIFT]:"喜卡",[u.b.UN_WALLET_UN_GIFT]:""},n=Object(d.p)(String(n||""))&&!Object(d.l)(String(i)),e.setState({deduction:t,checkBoxVisible:n,mixPayTip:o[a||u.b.UN_WALLET_UN_GIFT],totalAmount:c,isShopCanUse:n})},e.onSelectClick=function(){var t=e.props,o=t.checked;2===o&&t.orderPrice<=e.state.totalAmount||t.onSelectMixPay&&e.props.onSelectMixPay(1===o?2:1)},e.toggleTipModalClick=function(){var t=e.state,o=t.modalVisible;h.a.postUserBase({type:"click",data:{eventId:"8.303.3.3",balance_amount:t.totalAmount}}),e.setState({modalVisible:!o})},e.onWalletRechargeClick=function(){p.a.navigateTo({url:d.u.cardRecharge+"?fromPage=settlement"})},e.dealFloatTxt=function(e,t,o){var a="";return e&&t?a="喜钱袋"+o+e+" + 喜卡"+o+t:!e&&t?a="喜卡"+o+t:e&&!t&&(a="喜钱袋"+o+e),a},e.customComponents=["HeyteaImage"],s()(e,t)}a=p.a.Component,c()(v,a),t()(v,[{key:"_constructor",value:function(e){r()(v.prototype.__proto__||Object.getPrototypeOf(v.prototype),"_constructor",this).call(this,e),this.state={deduction:0,checkBoxVisible:!1,mixPayTip:"",totalAmount:0,isShopCanUse:!1,modalVisible:!1},this.$$refs=new p.a.RefsArray}},{key:"componentWillMount",value:function(){this.initialize()}},{key:"componentDidMount",value:function(){h.a.postUserBase({type:"show",data:{eventId:"8.303.3.3",balance_amount:this.state.totalAmount}})}},{key:"componentWillReceiveProps",value:function(e){var t,o=e.onSelectMixPay,a=e.orderPrice,n=e.checked;e=e.balance,a===this.props.orderPrice&&n===this.props.checked&&e===this.props.balance||(t=void 0===(t=((e=e||{}).cashStorage||{}).balance)?"0":t,e=void 0===(e=(e.giftCard||{}).balance)?"0":e,e=a<(t=Object(m.d)(Number(t),Number(e)))?a:t,this.setState({totalAmount:t,deduction:e}),o&&o(n,!1))}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var e=this.$prefix,t=(e=Object(l.genCompid)(e+"$compid__2890"),(e=n()(e,2))[0]),o=(e=e[1],(s=this.__props).unit),a=s.checked,i=(p=this.__state).modalVisible,c=void 0===(c=((s=s.balance||{}).cashStorage||{}).balance)?"0":c,s=void 0===(s=(s.giftCard||{}).balance)?"0":s;Object(_.b)("code");var r="icon_unselected";switch(a){case 0:r="icon_select_disabled";break;case 1:r="icon_unselected";break;case 2:r="icon_selected"}var p=Object(b.c)("img/order/wallet.png"),d=i&&this.dealFloatTxt(Number(c),Number(s),o)?(Number(c)||Number(s))&&this.dealFloatTxt(Number(c),Number(s),o):null;return i=i&&this.dealFloatTxt(Number(c),Number(s),o),l.propsManager.set({className:"mix-pay-box-way",src:p,mode:"aspectFit"},e,t),Object.assign(this.__state,{anonymousState__temp:p,anonymousState__temp2:d,anonymousState__temp3:i,$compid__2890:e,cdn:y,checked:a,selectedIcon:r,unit:o}),this.__state}}]),a=c=v,c.$$events=["toggleTipModalClick","onSelectClick"],c.$$componentPath="pages/index/cloud_settlement/components/mix_pay/index",t=a,Component(o(0).default.createComponent(t))},635:function(e,t,o){e.exports=o.p+"pages/index/cloud_settlement/components/mix_pay/index.wxml"}},[[3626,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/components/mix_pay/index.js");
 		__wxRoute = 'pages/index/cloud_settlement/components/modal/aModal';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/components/modal/aModal.js';	define("pages/index/cloud_settlement/components/modal/aModal.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[408],{2020:function(t,o,e){e(666)},2021:function(t,o,e){},3656:function(t,o,e){e.r(o),e(2020),o=e(5);var n=e.n(o),s=(o=e(6),o=e.n(o),e(3)),i=e.n(s),a=(s=e(9),e.n(s)),c=(s=e(7),s=e.n(s),e(0)),p=e.n(c),r=(c=e(4),e(2021),c.h.cdn);function l(){var t,o;n()(this,l);for(var e=arguments.length,s=Array(e),a=0;a<e;a++)s[a]=arguments[a];return(o=t=i()(this,(t=l.__proto__||Object.getPrototypeOf(l)).call.apply(t,[this].concat(s)))).$usedState=["show","tips","cdn","title","firstText","secondText"],t.customComponents=[],i()(t,o)}c=p.a.Component,s()(l,c),o()(l,[{key:"_constructor",value:function(t){a()(l.prototype.__proto__||Object.getPrototypeOf(l.prototype),"_constructor",this).call(this,t),this.$$refs=new p.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=(o=this.__props||{}).modalConfig,o=void 0!==(o=o.show)&&o,e=void 0===(e=(t=t||{}).title)?"":e,n=void 0===(n=t.firstText)?"":n,s=void 0===(s=t.secondText)?"":s,i=void 0===(i=t.tips)?"":i,a=t.onConfirm,c=t.onCancel;return this.$AF0=function(){c&&c()},this.$AF1=function(){a&&a()},Object.assign(this.__state,{show:o,tips:i,cdn:r,title:e,firstText:n,secondText:s}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){}}]),c=s=l,s.$$events=["$AF0","$AF1"],s.$$componentPath="pages/index/cloud_settlement/components/modal/aModal",o=c,p.a.memo(o),Component(e(0).default.createComponent(o))},666:function(t,o,e){t.exports=e.p+"pages/index/cloud_settlement/components/modal/aModal.wxml"}},[[3656,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/components/modal/aModal.js");
 		__wxRoute = 'pages/index/cloud_settlement/components/mode_item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/components/mode_item/index.js';	define("pages/index/cloud_settlement/components/mode_item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[409],{1952:function(t,o,e){e(631)},1953:function(t,o,e){},3621:function(t,o,e){e.r(o),e(1952),o=e(1);var n=e.n(o),a=(o=e(5),e.n(o)),i=(o=e(6),o=e.n(o),e(3)),s=e.n(i),r=(i=e(9),e.n(i)),m=(i=e(7),i=e.n(i),e(0)),p=e.n(m),c=(e(1953),e(33)),u=e.n(c),_=(c=e(213),e.n(c)),l=(c=e(143),e.n(c)),d=e(11);function h(){var t,o;a()(this,h);for(var e=arguments.length,n=Array(e),i=0;i<e;i++)n[i]=arguments[i];return(o=t=s()(this,(t=h.__proto__||Object.getPrototypeOf(h)).call.apply(t,[this].concat(n)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","$compid__2896","prefixIcon","title","loadingName","customName","isShowCouponNum","discountVal","showArrow","arrowType","arrowRightIconGold","arrowRightIcon","teaUsableCouponNum","name"],t.customComponents=["RotateView"],s()(t,o)}c=p.a.Component,i()(h,c),o()(h,[{key:"_constructor",value:function(t){r()(h.prototype.__proto__||Object.getPrototypeOf(h.prototype),"_constructor",this).call(this,t),this.$$refs=new p.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.$prefix,o=(t=Object(m.genCompid)(t+"$compid__2896"),(t=n()(t,2))[0]),e=(t=t[1],(N=this.__props).prefixIcon),a=N.title,i=N.name,s=N.discountVal,r=N.showArrow,c=N.arrowType,h=N.isPlaceholder,w=N.customName,g=N.loadingName,y=void 0===(y=N.customNameCss)?"":y,f=void 0!==(f=N.isShowCouponNum)&&f,C=void 0===(C=N.teaUsableCouponNum)?0:C,N=(this.$AF0=N.onClickHandle,g?Object(d.c)("/img/common/ic_sunflower_loading.png"):null);return p.a.eventCenter.trigger("renderCustomNamebgcdz"),y=u()("mode-item-discount-name",y,h&&"gray"),h=s?Object(m.internal_inline_style)({}):null,g&&m.propsManager.set({enable:!0,duration:2,iterationCount:"infinite",width:32,height:32},t,o),Object.assign(this.__state,{anonymousState__temp:N,anonymousState__temp2:y,anonymousState__temp3:h,$compid__2896:t,prefixIcon:e,title:a,loadingName:g,customName:w,isShowCouponNum:f,discountVal:s,showArrow:r,arrowType:c,arrowRightIconGold:l.a,arrowRightIcon:_.a,teaUsableCouponNum:C,name:i}),this.__state}},{key:"$AF0",value:function(t){}}]),c=i=h,i.$$events=["$AF0"],i.multipleSlots=!0,i.$$componentPath="pages/index/cloud_settlement/components/mode_item/index",o=c,p.a.memo(o),Component(e(0).default.createComponent(o))},631:function(t,o,e){t.exports=e.p+"pages/index/cloud_settlement/components/mode_item/index.wxml"}},[[3621,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/components/mode_item/index.js");
 		__wxRoute = 'pages/index/cloud_settlement/components/order_time/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/components/order_time/index.js';	define("pages/index/cloud_settlement/components/order_time/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[410],{1284:function(e,t){e.exports="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwBAMAAAClLOS0AAAAIVBMVEUAAABoaGhra2tmZmZmZmZoaGhnZ2dmZmZmZmZnZ2dmZmZCxWs7AAAACnRSTlMAOxx/201k8MOUIF9ygQAAAQ9JREFUOMvVkz1vwjAQhtOkRO1WVUhtmVJlqMqUdkKZYGDJxAQSU4RgYYPRE4KNkZGJgCHw/koUG+cugGDmBvt0j+7Dp9fW49r3+9XwVwTIv8t4H8qa5/FPYDZo14BpMV4SspfdvkhbBTBEoJ1f7AoJGBm3A57yk3rGfRJjBubb7Cw3srO755UChVXoldV6Ti0CtqjnoLLREy3UFSY5CNd8xOomd6MJBy8yd0+v8//V5cDEbcS6lS7uwjNvQouDEt7ugctS1JwDB3xcAnzc5YqD6oFWsuNgmNASJQcRLdFFQMBBbFH3hEBlb5F9pJ4Bthgx4BbFwCw08vG1fChFyJgEx61MEr0h6vvfgD7Ow9oREvNXRXjEe+8AAAAASUVORK5CYII="},1933:function(e,t,i){i(621)},1934:function(e,t,i){},3611:function(e,t,i){i.r(t),i(1933),t=i(1);var a=i.n(t),o=(t=i(5),i.n(t)),n=(t=i(6),t=i.n(t),i(3)),r=i.n(n),s=(n=i(9),i.n(n)),p=(n=i(7),n=i.n(n),i(0)),l=i.n(p),u=i(55),c=i(64),m=i(49),_=i(21),f=i(14),d=i(13),y=i(10),h=i(11),g=i(89),k=i(1284),w=i.n(k),A=i(46),$=(i(1934),i(41));function v(){var e,t;o()(this,v);for(var i=arguments.length,a=Array(i),n=0;n<i;n++)a[n]=arguments[n];return(t=e=r()(this,(e=v.__proto__||Object.getPrototypeOf(v)).call.apply(e,[this].concat(a)))).$usedState=["loopArray1115","showSpecialTag","showTakeawayRemind","selectMode","modeType","showPriorityTip","anonymousState__temp","orderTimeList","orderMakeWaitLoaded","usePriorityBenefit","level","isTakeaway","takeawayMin","infoIcon","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","hasUsePriorityTicket","textTips"],e.$AF0Map={},e.$AF1Map={},e.$AF2Map={},e.$AF3Map={},e.$AF4Map={},e.customComponents=["HeyteaImage"],r()(e,t)}k=l.a.Component,n()(v,k),t()(v,[{key:"_constructor",value:function(e){s()(v.prototype.__proto__||Object.getPrototypeOf(v.prototype),"_constructor",this).call(this,e),this.$$refs=new l.a.RefsArray}},{key:"_createData",value:function(){var e=this,t=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),i=this.__props,o=Object(m.a)("settlement"),n=Object(p.useRef)((new Date).getTime()),r=Object(p.useState)("CN"),s=(r=a()(r,2))[0],l=r[1],k=i.shop,v=void 0!==(r=i.isTakeaway)&&r,b=void 0===(r=i.waitTime)?1:r,x=i.orderMakeWaitLoaded,F=i.takeawayMin,O=void 0!==(r=i.isPriority)&&r,M=void 0===(r=i.heyteaGoodsCount)?0:r,T=i.onInfoClick,S=i.selectedBenefit,j=void 0===(r=i.coupons)?[]:r,C=void 0===(r=i.products)?[]:r,z=void 0===(r=i.mallProducts)?[]:r,B=i.setSpecialShopDetailInfoShow,I=i.isEstimateTime,E=i.isHasPriorityBenefit,N=(r=i.orderMakeWaitInfo,i.priorityObj),P=i.isMakeQueue,U=i.takeawayRemind,R=void 0!==(R=i.showNewTips)&&R,L=i.newProductBenefitTimes,Q=i.newBenefitClick,D=(i=i.selectMode,void 0===(ye=(void 0===(ye=f.a.memberExpInfo)?{}:ye).level)?0:ye),Z=(ye=r||{}).takeaway_mins,J=ye.total_orders,G=void 0===(ue=ye.total_cups)?0:ue,V=void 0===(ue=ye.priority_cups)?0:ue,X=void 0===(ue=ye.takeaway_arrive_time_interval)?"":ue,K=ye.pickUpEstimateRange,Y=ye.pickUpGray,W=(ue=Object(y.b)("settlement")).sett_tip_sbusy_store,q=ue.sett_estimate_tip_self,H=ue.sett_estimate_tip_self_30_1,ee=ue.sett_estimate_tip_self_30_2,te=ue.sett_estimate_tip_priority,ie=ue.sett_estimate_tip_take,ae=ue.sett_estimate_tip_take_2,oe=ue.sett_estimate_tip_take_60_1,ne=ue.sett_estimate_tip_take_60_2,re=ue.sett_estimate_tip_take_pre_g,se=ue.sett_estimate_tip_take_pre_y,pe=ue.sett_priority_tip_4,le=ue.sett_estimate_tip_self_2,ue=(ye=k||{}).is_peak_takeaway,ce=ye.is_takeaway_station,me=ye.takeaway_gray_shop,_e=(ye=ye.peak_takeaway||{is_peak:!1,is_special_weather:!1,tip:"",weather_type:0}).is_peak,fe=ye.is_special_weather,de=void 0===(he=ye.takeaway_serve_type)?1:he,ye=void 0===(he=ye.condition)?"":he,he=Object($.c)(de),ge=(U=void 0===(U=(U||{}).remind)?"":U,v&&ue&&!_e&&!fe),ke=v&&!ge&&U,we=v&&ue&&!_e&&!fe&&[1,2].includes(de),Ae=v&&ue&&!_e&&!fe&&3===de,$e=(Object(p.useEffect)((function(){return Object(A.c)().then((function(e){return l(e)})),function(){Te((new Date).getTime())}}),[]),Object(p.useEffect)((function(){d.a.postUserBase({type:"show",eventId:"8.300.1.3",data:{shop_delivery_type:de}})}),[ge]),{showInfo:!1,tips:[]}),ve=Object(p.useMemo)((function(){return!!S&&-1!==[g.a.newProductPriority,g.a.birthdayFree].indexOf(S)&&O}),[S,O]),be=function(e,t){var i=!(2<arguments.length&&void 0!==arguments[2])||arguments[2],a=arguments[3];return t={min:t},a&&(t.color=a),{showInfo:i,tips:y.a.parseXmlText(y.a.template(e,t))}},xe=function(e,t,i){return{showInfo:!ge,tips:y.a.parseXmlText(y.a.template(e,{order:t,cup:i,color:"#000"}))}},Fe=function(e){var t=e.totalCups;return e=e.total,b<=15?"Y"===Y?be("现在下单，预计等待<# color='#000000' fontFamily='Neutra Text' fontSize='16px'><@min@></#>分钟",K||b,!1):be(q,b,!1):15<b?{showInfo:!0,tips:y.a.parseXmlText(y.a.template("Y"===Y?"前方<# color='<@color@>' fontFamily='Neutra Text' fontSize='16px'><@cup@></#>杯待制作，预计等待<# color='<@color@>' fontFamily='Neutra Text' fontSize='16px'><@min@></#>分钟":.2*t<=M?H:ee,{order:e,cup:t,min:"Y"===Y&&K?K:b,color:"#000"}))}:void 0},Oe=function(){var e=0<arguments.length&&void 0!==arguments[0]?arguments[0]:0,t=1<arguments.length&&void 0!==arguments[1]?arguments[1]:0,i=2<arguments.length&&void 0!==arguments[2]?arguments[2]:1,a=!(3<arguments.length&&void 0!==arguments[3])||arguments[3],o=4<arguments.length&&void 0!==arguments[4]?arguments[4]:1,n=!!S&&-1!==[g.a.newProductPriority,g.a.birthdayFree].indexOf(S)&&O,r=S===g.a.birthdayFree,s=0<j.filter((function(e){return 4===e.type_num})).length;return o=Number(o),me&&v&&a&&!O?function(e,t,i){var a=X;return we?a?be(ie+"，超时赔",a,!1,"#000"):$e:I?a?e<=40?be(ie+(Ae?"，超时赔":""),a,!Ae,"#000"):{showInfo:!Ae,tips:y.a.parseXmlText(y.a.template(.2*i<=M?oe:ne,{order:t,cup:i,min:a,color:"#000"}))}:$e:xe(ae,t,i)}(o,i,t):we?O?{showInfo:!1,tips:y.a.parseXmlText(y.a.template(s?"已使用优先券，<# color='#000' fontFamily='Neutra Text' fontSize='14px'>40</#>分钟内送达，超时赔":r||n?"<# color='#000' fontFamily='Neutra Text' fontSize='14px'>40</#>分钟内送达，超时赔":"已使用优先券，现在下单，可优先制作",{}))}:X?be(ie+"，超时赔",X,!1,"#000"):$e:O?(r=s?"已使用优先券，":"",e?{showInfo:!Ae,tips:y.a.parseXmlText(y.a.template(r+pe+(Ae?"，超时赔":""),{cup:e,color:"#000"}))}:{showInfo:!Ae,tips:[{text:r+te}]}):k&&k.is_hub_shop?"Y"===Y?Fe({total:i,totalCups:t}):{showInfo:!0,tips:y.a.parseXmlText(y.a.template(H,{order:i,cup:t,min:b,color:"#000"}))}:v?a?I?X?o<=60?be(ie+(Ae?"，超时赔":""),X,!1,"#000"):60<o?{showInfo:!Ae,tips:y.a.parseXmlText(y.a.template((.2*t<=M?oe:ne)+(Ae?"，超时赔":""),{order:i,cup:t,min:X,color:"#000"}))}:$e:$e:xe(ae,i,t):I?X?be(o<=30?re+(Ae?"，超时赔":""):se+(Ae?"，超时赔":""),X,!1,"#000"):$e:xe(ae,i,t):a?I?Fe({total:i,totalCups:t}):xe(le,i,t):{showInfo:!1,tips:[{text:W}]}},Me=(ue={[c.c.STORE]:o.sett_tip_sbusy_store,[c.c.TAKEOUT]:o.sett_tip_sbusy_takeout},Object(p.useMemo)((function(){var e=[],t=E?(J||0)-N.makingOrder:J||0,i=E?(G||0)-N.makingCups:G||0,a=Oe(V,i,t,P,Z);return e.push({index:0,teaTakeawayMin:Z,total:t,totalCups:i,makeQueue:P,priorityCups:V,title:"",showInfo:a.showInfo,tips:a.tips,floorMakeQueueTips:[]}),e}),[o,S,E,v,b])||[]),Te=function(e){Me.forEach((function(t){var i,a,o,r,s=t.total,p=t.totalCups;1!==p&&(t=Number(v?t.teaTakeawayMin:b),C.length||z.length)&&(i=[],a=[],C.forEach(o=function e(t){var o;0===t.type||6===t.type?i.push({catid:o=t.categoryId,goodsid:t.productId,sku_no:t.skuNo,skunum:t.quantity}):3===t.type&&((void 0===(o=t.comboMealPositions)?[]:o).forEach((function(t){return t.productList.forEach(e)})),a.push({catid:0,goodsid:t.productId,sku_no:t.skuNo||"",skunum:t.quantity}))}),z.forEach(o),o=z.length?C.length?"store_mall":"mall":"store",r={store_mall:v?"store_takeaway_mall":"store_self_mall",mall:"mall",store:v?"takeaway":"self"},d.a.postUserBase({type:"show",data:{eventId:"1.12.1.1",sku_list:i,combo_sku_list:a,totalCups:p,total:s,waitTime:Object(u.h)(60*t*1e3+Date.now(),"hh:mm"),type:v?1:0,enterTime:n.current,leaveTime:e,dine_in:r[o]}}))}))},Se=(Object(p.useEffect)((function(){n.current=(new Date).getTime(),Te()}),[v,b,Me]),Object(p.useEffect)((function(){Me.forEach((function(e){var t,i,a=e.totalCups;0!==b&&(e=Number(v?e.teaTakeawayMin:b),t=z.length?C.length?"store_mall":"mall":"store",i={store_mall:v?"store_takeaway_mall":"store_self_mall",mall:"mall",store:v?"takeaway":"self"},d.a.postUserBase({type:"show",data:{eventId:"8.500.2.1",wait_minutes:e,wait_cpus:a,predict_time:Object(u.h)(60*e*1e3+Date.now(),"hh:mm"),is_takeaway:v,dine_in:i[t],spell_list:"false"}}))}))}),[b]),function(e){var t={};return e.color&&(t.color="#000"),e.fontSize&&(t.fontSize=e.fontSize),e.fontFamily&&(t.fontFamily=e.fontFamily,t.fontSize="16px","Neutra Text"===e.fontFamily)&&(t.marginTop="4px",t.marginLeft="2px",t.marginRight="2px"),t}),je=function(){ge?(B&&B(!0),d.a.postUserBase({type:"click",data:{eventId:"1.12.4.2",management_type:ce?0:1}}),d.a.postUserBase({type:"click",eventId:"8.300.1.3",data:{shop_delivery_type:de}})):T&&T()},Ce=(_e=function(t){return function(t){return e.$AF5=je,{anonymousState__temp19:Object(h.c)("/img/common/icon/help.png"),img:t}}},fe=function(e){return function(t,i){var o=Object(p.genCompid)(e+"$compid__2911"),n=(o=a()(o,2))[0],r=(o=o[1],i=_.d[i],"takeaway-remind-tip "+(!ve&&ze?"priority-fill":""));return i=Object(h.c)(i?i.golden_icon:"/img/index/icon_remind.png"),p.propsManager.set({className:"takeaway-remind-tip-icon",src:i},o,n),{anonymousState__temp20:r,anonymousState__temp21:i,$compid__2911:o,remind:t}}},0<j.filter((function(e){return 4===e.type_num})).length),ze=R&&"CN"===s&&!Ce;return o=function(t){return function(t){return e.$AF7=function(){Q&&Q()},{anonymousState__temp24:!t&&0<L?Object(h.c)("img/common/arrow_gold1.png"):null,priorityBenefit:t,newProductBenefitTimes:L}}},R=ge&&!ke&&i===c.c.TAKEOUT&&ze?function(t){return function(){var i=Object(p.genCompid)(t+"$compid__2912"),o=(i=a()(i,2))[0],n=(i=i[1],Object(h.c)("/img/index/share_v2/40min-shield.png?v=2",32)),r=(e.$AF6=je,Object(h.c)("/img/common/icon/help.png"));return p.propsManager.set({className:"time-appointment-special-tip-tag-img",src:n},i,o),{anonymousState__temp22:n,anonymousState__temp23:r,$compid__2912:i}}}(t+"ccdfzzzzzz")():null,s=ze&&!ve?o()(ve):null,r=!ze&&ge?_e()(he):null,o=ke?fe(t+"ccdizzzzzz")(U,ye):null,_e=Me.map((function(i,o){var n=(l=(i={$original:Object(p.internal_get_original)(i)}).$original).index,r=void 0===(r=l.title)?"":r,s=l.showInfo,l=l.tips,u=Number(G)-V,c=V,m=S===g.a.birthdayFree,_=r+String(n),f=i.$original.makeQueue?Object(p.internal_inline_style)({flexWrap:"wrap"}):null,d=s&&i.$original.makeQueue?Object(h.c)("/img/common/icon/help.png"):null,y="ccdjz"+o,k=(e.$AF0Map[y]=je,"cceaz"+o),w=(e.$AF1Map[k]=Q,s&&i.$original.makeQueue?Object(h.c)("/img/common/icon/help.png"):null),A="ccebz"+o,$=(e.$AF2Map[A]=function(e){e.stopPropagation(),je()},!s||ve&&!m||m&&3<D||!i.$original.makeQueue?null:Object(h.c)("/img/common/icon/help.png")),b="ccecz"+o,O=(e.$AF3Map[b]=je,"ccedz"+o),M=(e.$AF4Map[O]=je,i.$original.makeQueue?l.map((function(e,t){e={$original:Object(p.internal_get_original)(e)};var a=Se(e.$original),o=ve&&!Ce||!i.$original.makeQueue?null:Object(p.internal_inline_style)(a);return{textStyle:a,index:i.index,showInfo:i.showInfo,tips:i.tips,title:i.title,surplusCups:i.surplusCups,priorityObjMakingCups:i.priorityObjMakingCups,useBirthBenefit:i.useBirthBenefit,$LS__temp10:o,$original:e.$original}})):[]),T=v&&"0"!==F?l.map((function(e,t){e={$original:Object(p.internal_get_original)(e)};var a=Se(e.$original),o=v&&"0"!==F?Object(p.internal_inline_style)(a):null;return{textStyle:a,index:i.index,showInfo:i.showInfo,tips:i.tips,title:i.title,surplusCups:i.surplusCups,priorityObjMakingCups:i.priorityObjMakingCups,useBirthBenefit:i.useBirthBenefit,$LS__temp18:o,$original:e.$original}})):[],j=Object(p.genCompid)(t+"cceezzzzzz"+o,!0),C=(j=a()(j,2))[0];return j=j[1],!x&&i.$original.makeQueue&&ve&&!m&&s&&p.propsManager.set({className:"estimate-tip-info",src:d,onClick:e.$AF0.bind(e,y)},j,C),C=Object(p.genCompid)(t+"ccefzzzzzz"+o,!0),C=(o=a()(C,2))[0],o=o[1],x||!i.$original.makeQueue||!s||ve&&!m||m&&3<D||p.propsManager.set({className:"estimate-tip-info",src:$,onClick:e.$AF3.bind(e,b)},o,C),{index:n,showInfo:s,tips:l,title:r,surplusCups:u,priorityObjMakingCups:c,useBirthBenefit:m,$LS__temp6:_,$LS__temp8:f,$LS__temp12:d,_$indexKey:y,_$indexKey2:k,$LS__temp14:w,_$indexKey3:A,$LS__temp16:$,_$indexKey4:b,_$indexKey5:O,$AC__164:M,$AC__165:T,$compid__2909:j,$compid__2910:o,$original:i.$original}})),Object.assign(this.__state,{loopArray1115:_e,showSpecialTag:ge,showTakeawayRemind:ke,selectMode:i,modeType:c.c,showPriorityTip:ze,anonymousState__temp:R,orderTimeList:Me,orderMakeWaitLoaded:x,usePriorityBenefit:ve,level:D,isTakeaway:v,takeawayMin:F,infoIcon:w.a,anonymousState__temp2:s,anonymousState__temp3:r,anonymousState__temp4:o,hasUsePriorityTicket:Ce,textTips:ue}),this.__state}},{key:"$AF0",value:function(e){for(var t,i=arguments.length,a=Array(1<i?i-1:0),o=1;o<i;o++)a[o-1]=arguments[o];return this.$AF0Map[e]&&(t=this.$AF0Map)[e].apply(t,a)}},{key:"$AF1",value:function(e){for(var t,i=arguments.length,a=Array(1<i?i-1:0),o=1;o<i;o++)a[o-1]=arguments[o];return this.$AF1Map[e]&&(t=this.$AF1Map)[e].apply(t,a)}},{key:"$AF2",value:function(e){for(var t,i=arguments.length,a=Array(1<i?i-1:0),o=1;o<i;o++)a[o-1]=arguments[o];return"object"==typeof a&&a.stopPropagation&&a.stopPropagation(),this.$AF2Map[e]&&(t=this.$AF2Map)[e].apply(t,a)}},{key:"$AF3",value:function(e){for(var t,i=arguments.length,a=Array(1<i?i-1:0),o=1;o<i;o++)a[o-1]=arguments[o];return this.$AF3Map[e]&&(t=this.$AF3Map)[e].apply(t,a)}},{key:"$AF4",value:function(e){for(var t,i=arguments.length,a=Array(1<i?i-1:0),o=1;o<i;o++)a[o-1]=arguments[o];return this.$AF4Map[e]&&(t=this.$AF4Map)[e].apply(t,a)}},{key:"$AF5",value:function(e){}},{key:"$AF6",value:function(e){}},{key:"$AF7",value:function(e){}}]),k=n=v,n.$$events=["$AF1","$AF2","$AF4","$AF5","$AF6","$AF7"],n.$$componentPath="pages/index/cloud_settlement/components/order_time/index",t=k,l.a.memo(t),Component(i(0).default.createComponent(t))},621:function(e,t,i){e.exports=i.p+"pages/index/cloud_settlement/components/order_time/index.wxml"}},[[3611,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/components/order_time/index.js");
 		__wxRoute = 'pages/index/cloud_settlement/components/payconfirm_modal/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/components/payconfirm_modal/index.js';	define("pages/index/cloud_settlement/components/payconfirm_modal/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[411],{1970:function(t,e,n){n(639)},1971:function(t,e,n){},3630:function(t,e,n){n.r(e),n(1970),e=n(1);var a,o=n.n(e),s=(e=n(5),n.n(e)),i=(e=n(6),e=n.n(e),n(3)),p=n.n(i),c=(i=n(9),n.n(i)),_=(i=n(7),i=n.n(i),n(0)),r=n.n(_),l=n(25),u=n(10);function m(){var t,e;s()(this,m);for(var n=arguments.length,a=Array(n),o=0;o<n;o++)a[o]=arguments[o];return(e=t=p()(this,(t=m.__proto__||Object.getPrototypeOf(m)).call.apply(t,[this].concat(a)))).$usedState=["anonymousState__temp","$compid__2881","balancePayment","wxPayment","_i18n"],t.customComponents=["PopUp"],p()(t,e)}n(1971),a=r.a.Component,i()(m,a),e()(m,[{key:"_constructor",value:function(t){c()(m.prototype.__proto__||Object.getPrototypeOf(m.prototype),"_constructor",this).call(this,t),this.$$refs=new r.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.$prefix,e=(t=Object(_.genCompid)(t+"$compid__2881"),(t=o()(t,2))[0]),n=(t=t[1],(d=this.__props).onClose),a=d.paymentCallBack,s=void 0===(f=d.orderPayment)?0:f,i=void 0===(f=d.useBalance)?0:f,p=void 0===(f=d.unit)?"¥":f,c=void 0!==(f=d.isWallet)&&f,r=void 0===(f=d.useWalletBalance)?0:f,m=void 0===(f=d.mixStatus)?"UN_WALLET_GIFT":f,y=Object(u.b)("settlement"),d=Object(_.useMemo)((function(){var t={tt:y.sett_weapp,weapp:y.sett_weapp,alipay:y.sett_alipay},e=function(){var t=0;switch(m){case"WALLET_GIFT":case"WALLET_UN_GIFT":t=r;break;case"UN_WALLET_GIFT":t=i;break;case"UN_WALLET_UN_GIFT":t=0}return t}();return 0<(e=Object(l.c)(s,e))&&u.a.template(y.sett_need_pay,{unit:p,client:t.weapp||"",price:e})}),[s,i,p,r,m]),f=Object(_.useMemo)((function(){var t=c?r:i;return s<t?""+p+s:""+p+t}),[i,s,p,r,m]);return this.$AF0=n,this.$AF1=a,n=Boolean(d),_.propsManager.set({title:y.sett_balance_title,onColse:this.$AF0},t,e),Object.assign(this.__state,{anonymousState__temp:n,$compid__2881:t,balancePayment:f,wxPayment:d,_i18n:y}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){}}]),a=i=m,i.$$events=["$AF1"],i.$$componentPath="pages/index/cloud_settlement/components/payconfirm_modal/index",e=a,r.a.memo(e),Component(n(0).default.createComponent(e))},639:function(t,e,n){t.exports=n.p+"pages/index/cloud_settlement/components/payconfirm_modal/index.wxml"}},[[3630,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/components/payconfirm_modal/index.js");
 		__wxRoute = 'pages/index/cloud_settlement/components/phone_put/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/components/phone_put/index.js';	define("pages/index/cloud_settlement/components/phone_put/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[412],{1285:function(e,t){e.exports="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAMAAABg3Am1AAAAOVBMVEUAAACampqZmZmYmJiZmZmZmZmZmZmbm5uampqZmZmbm5ufn5+ZmZmZmZmampqampqXl5eampqZmZm/gbLMAAAAEnRSTlMAYKpjoKiRI7DEQBDh0HdRQDDZ5fc1AAAAhElEQVRIx+3PUQqDMBRE0WmriRq17d3/YmuwgYJQMn8Kme9zeTy1HfagNz30ns+F5cdcGL7TLReG114YvhTVvhSGlzogGT5fuDff/Gl8NL2eMDheAV6O1wzR8QIsn2BxvOL35/da5zVtwTosUOkVKCuen/0JxjCpKojzRmPSvkPQdv19AOjKEiWKZsHkAAAAAElFTkSuQmCC"},1999:function(e,t,n){n(654)},2e3:function(e,t,n){},3645:function(e,t,n){n.r(t),n(1999),t=n(2);var o=n.n(t),a=(t=n(8),n.n(t)),s=(t=n(1),n.n(t)),r=(t=n(5),n.n(t)),c=(t=n(6),t=n.n(t),n(3)),i=n.n(c),p=(c=n(9),n.n(c)),u=(c=n(7),c=n.n(c),n(0)),A=n.n(u),m=n(13),h=n(47),f=n(38),_=n(32),l=n(4),d=n(49),v=n(14),b=n(20),x=(n(44),n(1285)),g=n.n(x),k=(n(2e3),l.c.localStorageKeys);function O(){var e,t;r()(this,O);for(var n=arguments.length,o=Array(n),a=0;a<n;a++)o[a]=arguments[a];return(t=e=i()(this,(e=O.__proto__||Object.getPrototypeOf(O)).call.apply(e,[this].concat(o)))).$usedState=["focus","_i18n","phone","editIcon"],e.customComponents=[],i()(e,t)}x=A.a.Component,c()(O,x),t()(O,[{key:"_constructor",value:function(e){p()(O.prototype.__proto__||Object.getPrototypeOf(O.prototype),"_constructor",this).call(this,e),this.$$refs=new A.a.RefsArray}},{key:"_createData",value:function(){var e=this,t=void 0===(t=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},i=this.__props).phone)?"":t,n=i.onFocus,r=i.onGetPhone,c=void 0===(i=i.user)?v.a:i,i=Object(u.useState)(!1),p=(i=s()(i,2),i=Object(u.useState)(!1),(i=s()(i,2))[1]),l=(i=Object(u.useState)(!1),(i=s()(i,2))[0]),b=i[1],x=Object(d.a)("settlement");return i=function(e){b(!1),n&&n(!1),p(!1),r&&r(e.detail.value)},a()(o.a.mark((function t(){var n;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(c.isGuest)return e.abrupt("return");e.next=2;break;case 2:return e.prev=2,e.next=5,Object(_.a)(k.userInfo);case 5:(n=e.sent)?r&&r(n.phone):A.a.showToast({title:x.sett_toast_get_phone_fail,icon:"none"}),e.next=12;break;case 9:e.prev=9,e.t0=e.catch(2),A.a.showToast({title:x.sett_toast_get_phone_fail,icon:"none"});case 12:case"end":return e.stop()}}),t,e,[[2,9]])}))),a()(o.a.mark((function t(){var n;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(c.isGuest)return e.abrupt("return");e.next=2;break;case 2:return e.prev=2,e.next=5,Object(h.f)();case 5:if(0!==(n=e.sent).code)return A.a.showToast({title:x.sett_toast_get_phone_fail,icon:"none"}),e.abrupt("return");e.next=9;break;case 9:n.data&&r&&r(n.data.phone),m.a.postUserBase({type:"click",eventId:"1.12.2.2"}),e.next=17;break;case 13:e.prev=13,e.t0=e.catch(2),A.a.hideLoading(),f.a.pointScriptError({error:e.t0,page:"src/pages/index/settlement/_settlement/phone_put.tsx"});case 17:case"end":return e.stop()}}),t,e,[[2,13]])}))),this.$AF0=function(){b(!0),n&&n(!0),p(!0),m.a.postUserBase({type:"click",data:{eventId:"1.12.2.2"}})},this.$AF1=i,this.$AF2=function(){return b(!0)},Object.assign(this.__state,{focus:l,_i18n:x,phone:t,editIcon:g.a}),this.__state}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){}},{key:"$AF2",value:function(e){}}]),c=l=O,l.$$events=["$AF0","$AF1","$AF2"],l.$$componentPath="pages/index/cloud_settlement/components/phone_put/index",x=c,Object(b.inject)("user")(Object(b.observer)(Object(u.memo)(x))),Component(n(0).default.createComponent(x))},654:function(e,t,n){e.exports=n.p+"pages/index/cloud_settlement/components/phone_put/index.wxml"}},[[3645,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/components/phone_put/index.js");
 		__wxRoute = 'pages/index/cloud_settlement/components/sett_tips/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/components/sett_tips/index.js';	define("pages/index/cloud_settlement/components/sett_tips/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[413],{1929:function(t,e,n){n(619)},1930:function(t,e,n){},3609:function(t,e,n){n.r(e),n(1929),e=n(1);var o=n.n(e),i=(e=n(5),n.n(e)),s=(e=n(6),e=n.n(e),n(3)),a=n.n(s),r=(s=n(9),n.n(s)),p=(s=n(7),s=n.n(s),n(0)),c=n.n(p),u=n(4),_=n(62),l=(n(1930),u.c.hosts.cdn);function f(){var t,e;i()(this,f);for(var n=arguments.length,o=Array(n),s=0;s<n;s++)o[s]=arguments[s];return(e=t=a()(this,(t=f.__proto__||Object.getPrototypeOf(f)).call.apply(t,[this].concat(o)))).$usedState=["loopArray1104","tipText","cdn"],t.customComponents=[],a()(t,e)}u=c.a.Component,s()(f,u),e()(f,[{key:"_constructor",value:function(t){r()(f.prototype.__proto__||Object.getPrototypeOf(f.prototype),"_constructor",this).call(this,t),this.$$refs=new c.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=Object(p.useState)([]),e=(t=o()(t,2))[0],n=t[1],i=Object(_.a)("settlement"),s=(t=function(){return{HKTip:{id:1,name:i.sett_no_vip},YQTip:{id:2,name:"疫情防控期减少接触，推荐订单备注「无接触配送」"},MALLTip:{id:3,name:"喜茶百货商品均为快递寄送"},BLENDTip:{id:4,name:"该订单包含多种商品，部分商品需快递，请耐心等待"}}},Object(p.useMemo)(t,[i]));return Object(p.useEffect)((function(){var t=[];t.push(s.YQTip),n((function(){return t}))}),[s]),this.$AF0=function(){n([])},t=e.map((function(t,e){return{$LS__temp2:"tip_"+(t={$original:Object(p.internal_get_original)(t)}).$original.id,$original:t.$original}})),Object.assign(this.__state,{loopArray1104:t,tipText:e,cdn:l}),this.__state}},{key:"$AF0",value:function(t){}}]),u=s=f,s.$$events=["$AF0"],s.$$componentPath="pages/index/cloud_settlement/components/sett_tips/index",e=u,c.a.memo(e),Component(n(0).default.createComponent(e))},619:function(t,e,n){t.exports=n.p+"pages/index/cloud_settlement/components/sett_tips/index.wxml"}},[[3609,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/components/sett_tips/index.js");
 		__wxRoute = 'pages/index/cloud_settlement/components/showcase/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/components/showcase/index.js';	define("pages/index/cloud_settlement/components/showcase/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[414],{1943:function(e,t,n){n(626)},1944:function(e,t,n){},3616:function(e,t,n){n.r(t),n(1943),t=n(27);var a=n.n(t),i=(t=n(16),n.n(t)),r=(t=n(2),n.n(t)),o=(t=n(8),n.n(t)),s=(t=n(1),n.n(t)),c=(t=n(5),n.n(t)),u=(t=n(6),t=n.n(t),n(3)),d=n.n(u),l=(u=n(9),n.n(u)),p=(u=n(7),u=n.n(u),n(0)),h=n.n(p),m=n(4),f=n(19),g=n(21),_=n(31),b=n(20),y=n(14),v=n(40),w=n(13),k=n(25),x=(n(1944),n(54)),$=n(77),j=n(12),O=n(10),A=n(58),S=n(151),I=n(45),M=n(156),C=n(42),L=m.c.hosts.cdn;function F(){var e,t;c()(this,F);for(var n=arguments.length,a=Array(n),i=0;i<n;i++)a[i]=arguments[i];return(t=e=d()(this,(e=F.__proto__||Object.getPrototypeOf(F)).call.apply(e,[this].concat(a)))).$usedState=["anonymousState__temp","loopArray1105","length","list","showItemNum","shopMonetaryUnit"],e.$AF0Map={},e.$AF1Map={},e.customComponents=["AdderSubtracter"],d()(e,t)}m=h.a.Component,u()(F,m),t()(F,[{key:"_constructor",value:function(e){l()(F.prototype.__proto__||Object.getPrototypeOf(F.prototype),"_constructor",this).call(this,e),this.$$refs=new h.a.RefsArray}},{key:"_createData",value:function(){var e,t,n=this,c=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),u=this.__props,d=Object(p.useState)([]),l=(d=s()(d,2))[0],h=d[1],m=(d=Object(p.useState)([]),(d=s()(d,2))[0]),b=d[1],F=(d=u.user,void 0===(F=u.style)?{}:F),P=void 0===(ee=u.menuType)?0:ee,z=void 0===(ee=u.showLocation)?1:ee,N=void 0===(ee=u.goodsList)?[]:ee,T=u.settlementPending,q=u.onChange,G=void 0===(ee=u.onGetList)?function(){return null}:ee,U=void 0===(ee=u.menuStore)?M.a:ee,R=(u=(E=void 0===(E=u.shoppingBagStore)?g.e:E)||{}).shop,B=u.takeoutAddress,E=void 0===(ee=u.shopMonetaryUnit)?"¥":ee,D=(U||{}).menuGrayStatus,J=(d=((ee=(u=(d=void 0===d?y.a:d)||{}).partyOrder)||{}).addressId,(R||{}).id),K=B||d?1:0,H=Object(p.useRef)(!1),Q=Object(p.useCallback)(o()(r.a.mark((function e(){var t,a;return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(J){e.next=2;break}return e.abrupt("return");case 2:t=N.filter((function(e){return!e.showcaseCount})).map((function(e){return e.productId})),a=t.join(",");try{1===U.menuGrayStatus?U.refreshMenu(K?C.a.ShowcaseTakeaway:C.a.ShowcaseSelf,{productList:t,failCallback:function(){W(a)},onAsyncMenuLoaded:function(){V(U.showcaseStaticData)}}):W(a)}catch(e){h([]),G(0)}case 5:case"end":return e.stop()}}),e,n)}))),[K,P,J,z]),V=(Object(p.useEffect)((function(){Q()}),[Q]),Object(p.useEffect)((function(){var e;l.length&&(G(l.length),e=l.map((function(e){var t,n=e.category_id;if((t=void 0===(t=e.skus)?[]:t).length)return{goodsid:e.id,sku_no:void 0===(e=(e=void 0===(e=s()(t,1)[0])?{}:e).no)?"":e,catid:n,skunum:t.length}})).filter((function(e){return e})),w.a.postUserBase({type:"show",eventId:1===l.length?"8.162.4.2":"8.162.4.1",data:{spell_list:!1,sku_list:e}}))}),[l]),e=o()(r.a.mark((function e(t){var a,i;return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=[],!t){e.next=24;break}if(!(a=(i=t.menuProductsMap)?Object.values(i).sort((function(e,t){return Number(e.showcase_sort)-Number(t.showcase_sort)})):[]).length){e.next=20;break}if(String(R.id),b((function(e){return a.length!==e.length?a.map((function(t,n){return e[n]||0})):e.length?e:Array(a.length).fill(0)})),a.map((function(e){return e.id})).join(",").length){e.next=17;break}return h([]),G(0),e.abrupt("return");case 17:h(a),e.next=22;break;case 20:h([]),G(0);case 22:e.next=26;break;case 24:h([]),G(0);case 26:case"end":return e.stop()}}),e,n)}))),function(t){return e.apply(this,arguments)}),W=(t=o()(r.a.mark((function e(t){var a,o,s,c,u;return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=3,Object(_.ib)({shopId:J,showLocation:z,menuType:P,isTakeaway:K,productList:t});case 3:if(o=(c=e.sent).code,c=c.data,a=[],0===o&&c){if((a=o=c.products).length)return c={freightAmount:R.delivery_fee,shopBusinessIs:R.is_busy?1:0,shopId:String(R.id),takeawayIs:B?1:0,spellOrderIs:0},o=Object(S.a)(),e.next=15,Object($.s)(i()({},o,c));e.next=34}else e.next=38;break;case 15:if(o=e.sent,x.a.clearShowcaseEffect(),o.data&&!Object(A.c)(o.data.showRule)&&x.a.init({isRuleAssign:!0,showRule:o.data.showRule}),a=x.a.takeShowcaseLabel(a),b((function(e){return a.length!==e.length?a.map((function(t,n){return e[n]||0})):e.length?e:Array(a.length).fill(0)})),(s=a.map((function(e){return e.id})).join(",")).length){e.next=25;break}return h([]),G(0),e.abrupt("return");case 25:return e.next=27,Object(v.I)({shopId:J,productIds:s,recommendTateSwitch:"10",isTakeaway:K});case 27:u=(c=e.sent).data,0===c.code&&u&&"products"in u&&u.products.forEach((function(e){var t=e.product_id,n=e.skus,r=a.find((function(e){return t===e.id}));if(r){var o=n.find((function(e){return e.is_enable}));if(!o)return;var s=0,c=[];(o.materials||[]).forEach((function(e){var t=e.values||[];e.is_mandatory&&(t=t.find((function(e){return!!e.is_enable})))&&(s=Object(k.d)(s,t.price),c.push({name:e.group_name,id:e.id,material:{id:t.id,name:t.name,price:+t.price,no:t.no}}))})),r.skus=n,r.materialGroups=c}return i()({},e,{})})),h(a),e.next=36;break;case 34:h([]),G(0);case 36:e.next=40;break;case 38:h([]),G(0);case 40:case"end":return e.stop()}}),e,n)}))),function(e){return t.apply(this,arguments)}),X=function(e){var t,n=e.category_id;(t=void 0===(t=e.skus)?[]:t).length&&(e=[{goodsid:e.id,sku_no:void 0===(e=(e=void 0===(e=s()(t,1)[0])?{}:e).no)?"":e,catid:n,skunum:t.length}],w.a.postUserBase({type:"click",eventId:1===l.length?"8.162.4.2":"8.162.4.1",data:{spell_list:!1,sku_list:e}}))},Y=Object(I.a)((function(e){var t,n,r,o,s,c,u,d,p,h;T||H.current||(d=(m[e]||0)+1)<=99&&(n=(t=l[e]).name,r=t.id,o=t.no,h=t.skus,p=void 0===(p=t.materialGroups)?[]:p,u=t.limit,(c=N.find((function(e){return e.productId===r})))&&c.quantity===c.limit||0<u&&u<d?j.a.showToast({title:O.a.template(O.a.getLang("","index").limit_product_tip,{name:n,num:u})}):(s=[].concat(a()(m.slice(0,e)),[d],a()(m.slice(e+1))),c=function(e){b(e.errCode?m.slice():s),H.current=!1},H.current=!0,u=h.find((function(e){return e.is_enable}))||{},d=p.map((function(e){var t=e.material;return{groupId:e.id,name:e.name,id:t.id,no:t.no}})),-1<(e=N.findIndex((function(e){return e.productId===r&&e.showcaseCount})))?(p=(h=N[e]||{}).quantity,h=void 0===(h=h.showcaseCount)?0:h,p=N.slice(0,e).concat([i()({},N[e],{quantity:p+1,showcaseCount:h+1})].concat(a()(N.slice(e+1)))),q&&q({products:p},c)):(h={type:0,itemType:0,isChoosed:!0,productId:r,productName:n,productNo:o,quantity:1,skuId:u.id,skuNo:u.no,materials:d},q&&q({products:N,showcaseProduct:h},c)),X(t)))}),300),Z=Object(I.a)((function(e){if(!T&&0<=(n=(m[e]||0)-1)){var t=l[e],n=[].concat(a()(m.slice(0,e)),[n],a()(m.slice(e+1))),r=(b(n),t.id);if(-1<(e=N.findIndex((function(e){return e.productId===r&&6!==e.type})))){var o=(n=N[e]||{}).quantity;if(!(n=void 0===(n=n.showcaseCount)?0:n))return;o=i()({},N[e],{quantity:o-1,showcaseCount:n-1}),n=N.slice(0,e),o.quantity&&n.push(o),q&&q({products:n.concat([].concat(a()(N.slice(e+1))))},(function(){}))}X(t)}}),300),ee=void 0===(u=l.length)?0:u;return d=Math.min(3,l.length),u=Object(p.internal_inline_style)(F),F=l&&0<l.length?l.map((function(e,t){var a=(g=(e={$original:Object(p.internal_get_original)(e)}).$original).id,i=g.name,r=g.price,o=g.showcase_tag_image,u=g.showcase_recommend,d=g.original_price,h=g.materialGroups,g=g.pmsLabel,_=1===D?e.$original.imageUrl:e.$original.images&&e.$original.images[0]?e.$original.images[0].url:"",b=(h=void 0===h?[]:h).reduce((function(e,t){return e+t.material.price}),0)||0,y=Number(1===D?e.$original.showPrice:r)<Number(d),v=g?g.text:u,w=1===D?e.$original.showPrice:Object(k.d)(Number(r),b),x=a+"-"+(g?g.updateTime:0)+"-"+(K?1:0),$=l&&0<l.length&&v?Object(p.internal_inline_style)({color:g?g.color:""}):null,j=l&&0<l.length?{width:Object(f.j)(120)+"px",height:Object(f.j)(40)+"px"}:null,O="cccdz"+t,A=(n.$AF0Map[O]=Z.bind(null,t),"cccez"+t),S=(n.$AF1Map[A]=Y.bind(null,t),l&&0<l.length?L+"/img/index/v2/minus-showcase.png":null),I=Object(p.genCompid)(c+"cccfzzzzzz"+t,!0),M=(I=s()(I,2))[0];return I=I[1],p.propsManager.set({fontSize:26,iconSize:36,count:m[t]||0,style:j,onMinusAction:n.$AF0.bind(n,O),onAddAction:n.$AF1.bind(n,A),minusImg:S,addImg:99<=m[t]?L+"/img/common/round_add_disabled.png":L+"/img/index/v2/add_showcase.png"},I,M),{id:a,name:i,price:r,showcase_tag_image:o,showcase_recommend:u,original_price:d,pmsLabel:g,materialGroups:h,imageUrl:_,materialPrice:b,showPrice:y,recommendText:v,addMaterialPrice:w,key:x,$LS__temp3:$,$LS__temp5:j,_$indexKey:O,_$indexKey2:A,$LS__temp7:S,$compid__2901:I,$original:e.$original}})):[],Object.assign(this.__state,{anonymousState__temp:u,loopArray1105:F,length:ee,list:l,showItemNum:d,shopMonetaryUnit:E}),this.__state}},{key:"$AF0",value:function(e){for(var t,n=arguments.length,a=Array(1<n?n-1:0),i=1;i<n;i++)a[i-1]=arguments[i];return this.$AF0Map[e]&&(t=this.$AF0Map)[e].apply(t,a)}},{key:"$AF1",value:function(e){for(var t,n=arguments.length,a=Array(1<n?n-1:0),i=1;i<n;i++)a[i-1]=arguments[i];return this.$AF1Map[e]&&(t=this.$AF1Map)[e].apply(t,a)}}]),m=u=F,u.$$events=[],u.$$componentPath="pages/index/cloud_settlement/components/showcase/index",t=m,Object(b.inject)("activityStore","shoppingBagStore","user","menuStore")(Object(b.observer)(t)),Component(n(0).default.createComponent(t))},626:function(e,t,n){e.exports=n.p+"pages/index/cloud_settlement/components/showcase/index.wxml"}},[[3616,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/components/showcase/index.js");
 		__wxRoute = 'pages/index/cloud_settlement/components/skeleton/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/components/skeleton/index.js';	define("pages/index/cloud_settlement/components/skeleton/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[415],{1997:function(t,e,n){n(653)},1998:function(t,e,n){},3644:function(t,e,n){n.r(e),n(1997),e=n(5);var o=n.n(e),s=(e=n(6),e=n.n(e),n(3)),a=n.n(s),p=(s=n(9),n.n(s)),r=(s=n(7),s=n.n(s),n(0)),c=n.n(r);function i(){var t,e;o()(this,i);for(var n=arguments.length,s=Array(n),p=0;p<n;p++)s[p]=arguments[p];return(e=t=a()(this,(t=i.__proto__||Object.getPrototypeOf(i)).call.apply(t,[this].concat(s)))).$usedState=[],t.customComponents=[],a()(t,e)}n(1998),r=c.a.Component,s()(i,r),e()(i,[{key:"_constructor",value:function(t){p()(i.prototype.__proto__||Object.getPrototypeOf(i.prototype),"_constructor",this).call(this,t),this.$$refs=new c.a.RefsArray}},{key:"_createData",value:function(){return this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},Object.assign(this.__state,{}),this.__state}}]),r=s=i,s.$$events=[],s.$$componentPath="pages/index/cloud_settlement/components/skeleton/index",e=r,c.a.memo(e),Component(n(0).default.createComponent(e))},653:function(t,e,n){t.exports=n.p+"pages/index/cloud_settlement/components/skeleton/index.wxml"}},[[3644,0,1,2]]]); 
 			}); 	require("pages/index/cloud_settlement/components/skeleton/index.js");
 		__wxRoute = 'pages/index/cloud_settlement/components/user_address/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/components/user_address/index.js';	define("pages/index/cloud_settlement/components/user_address/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[416],{1960:function(e,t,s){s(634)},1961:function(e,t,s){},3625:function(e,t,s){s.r(t),s(1960),t=s(5);var n=s.n(t),o=(t=s(6),t=s.n(t),s(3)),a=s.n(o),r=(o=s(9),s.n(o)),p=(o=s(7),o=s.n(o),s(0)),c=s.n(p),i=s(13),_=s(4),d=s(62),u=(s(1961),_.c.hosts.cdn),l=_.c.routes;function h(){var e,t;n()(this,h);for(var s=arguments.length,o=Array(s),r=0;r<s;r++)o[r]=arguments[r];return(t=e=a()(this,(e=h.__proto__||Object.getPrototypeOf(h)).call.apply(e,[this].concat(o)))).$usedState=["anonymousState__temp","anonymousState__temp2","showIcon","cdn","address","name","sex","_i18n","phone"],e.customComponents=[],a()(e,t)}_=c.a.Component,o()(h,_),t()(h,[{key:"_constructor",value:function(e){r()(h.prototype.__proto__||Object.getPrototypeOf(h.prototype),"_constructor",this).call(this,e),this.$$refs=new c.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var e=this.__props,t=Object(d.a)("settlement"),s=e.address,n=e.name,o=e.phone,a=e.sex,r=e.addressId,_=e.isMall,h=void 0===(h=e.showIcon)||h,m=(e=e.style,this.$AF0=function(){var e="isShowUselessAddress=1&mallShowAddress=true&addressId="+r;_&&(e+="&mall="+Number(_)),c.a.navigateTo({url:l.shoppingAddress+"?"+e}),i.a.postUserBase({type:"click",data:{eventId:"1.13.2.1"}})},e=Object(p.internal_inline_style)(e),Boolean(n));return Object.assign(this.__state,{anonymousState__temp:e,anonymousState__temp2:m,showIcon:h,cdn:u,address:s,name:n,sex:a,_i18n:t,phone:o}),this.__state}},{key:"$AF0",value:function(e){}}]),_=o=h,o.$$events=["$AF0"],o.$$componentPath="pages/index/cloud_settlement/components/user_address/index",t=_,Component(s(0).default.createComponent(t))},634:function(e,t,s){e.exports=s.p+"pages/index/cloud_settlement/components/user_address/index.wxml"}},[[3625,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/components/user_address/index.js");
 		__wxRoute = 'pages/index/cloud_settlement/components/wallet_pop/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/components/wallet_pop/index.js';	define("pages/index/cloud_settlement/components/wallet_pop/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[417],{1974:function(e,t,n){n(641)},1975:function(e,t,n){},3632:function(e,t,n){n.r(t),n(1974),t=n(2);var a,o=n.n(t),r=(t=n(8),n.n(t)),s=(t=n(1),n.n(t)),i=(t=n(5),n.n(t)),c=(t=n(6),t=n.n(t),n(3)),p=n.n(c),u=(c=n(9),n.n(c)),l=(c=n(7),c=n.n(c),n(0)),_=n.n(l),d=n(25),f=n(47),h=n(31),m=n(38),b=n(12),y=n(4),g=n(49),x=(n(1975),n(132));function w(){var e,t;i()(this,w);for(var n=arguments.length,a=Array(n),o=0;o<n;o++)a[o]=arguments[o];return(t=e=p()(this,(e=w.__proto__||Object.getPrototypeOf(w)).call.apply(e,[this].concat(a)))).$usedState=["anonymousState__temp","anonymousState__temp2","$compid__2887","$compid__2888","payTip","isFreePassWord","toggleFreePassWord","_i18n","unit","payPrice"],e.customComponents=["HtModal","VerifyCode"],p()(e,t)}a=_.a.Component,c()(w,a),t()(w,[{key:"_constructor",value:function(e){u()(w.prototype.__proto__||Object.getPrototypeOf(w.prototype),"_constructor",this).call(this,e),this.$$refs=new _.a.RefsArray}},{key:"_createData",value:function(){var e,t=this,n=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),a=Object(l.genCompid)(n+"$compid__2887"),i=(a=s()(a,2))[0],c=(a=a[1],n=Object(l.genCompid)(n+"$compid__2888"),(n=s()(n,2))[0]),p=(n=n[1],this.__props),u=Object(g.a)("settlement"),w=p.visible,$=p.onClose,v=void 0===(F=p.balancePrice)?0:F,k=void 0===(F=p.orderPrice)?0:F,O=p.userId,j=p.tradeNo,A=p.paymentCallBack,C=p.unit,F=p.isFreePassWord,P=(p=Object(l.useState)(""),(p=s()(p,2))[0]),S=p[1],T=(p=Object(l.useState)(0),p=(p=s()(p,2))[0],Object(l.useState)(!1)),M=(T=s()(T,2))[0],E=T[1],L=(T=Object(l.useMemo)((function(){var e=Object(d.c)(k,v);return 0<e&&"另还需"+(u.sett_weapp||"")+"支付"+C+e}),[k,v,u.sett_weapp,u.sett_alipay,C]),Object(l.useMemo)((function(){return k<v?k:v}),[k,v])),W=(e=r()(o.a.mark((function e(){var n,a;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(M)return n={open:M,payPassword:P},e.next=4,Object(x.e)(n);e.next=15;break;case 4:if(a=(n=e.sent).msg,0===n.code)return e.abrupt("return",!0);e.next=10;break;case 10:return b.a.showToast({title:a}),E(!M),e.abrupt("return",!1);case 13:e.next=16;break;case 15:return e.abrupt("return",!0);case 16:case"end":return e.stop()}}),e,t)}))),function(){return e.apply(this,arguments)}),I=Object(l.useCallback)(r()(o.a.mark((function e(){var n,a;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,O){e.next=7;break}return _.a.showLoading({title:u.common_paying}),e.next=5,Object(f.p)();case 5:O=e.sent.data.id,_.a.hideLoading();case 7:return _.a.showLoading({title:u.common_paying}),e.next=10,Object(h.Ub)({password:P,paymentChannel:"HEYTEA_ONLINE",tradeNo:String(j),userId:O});case 10:if(a=e.sent,_.a.hideLoading(),n=a.code,a=a.msg,0!==n){e.next=20;break}if(_.a.hideKeyboard(),A&&A(),W()){e.next=18;break}return e.abrupt("return");case 18:e.next=32;break;case 20:e.t0=n,e.next=500011===e.t0?23:500012===e.t0?26:30;break;case 23:return _.a.showToast({title:a,icon:"none"}),S(""),e.abrupt("break",32);case 26:return _.a.hideKeyboard(),b.a.showModal({content:{500011:"因密码输错多次，您的喜茶钱包暂被锁定，无法支付，请重新下单",500012:"订单支付失败，喜茶钱包余额不足，请重新下单，并选择其他支付方式"}[n],cancelText:"取消",confirmText:"重新下单",confirmColor:"#DBA871",onConfirmPress:function(){_.a.switchTab({url:y.u.menu})}}),e.abrupt("break",32);case 30:_.a.hideKeyboard(),b.a.showModal({title:u.sett_pay_wallet_fail,content:""+u.sett_pay_fail_cause+a,showCancel:!1,confirmText:"确认",confirmColor:"#DBA871"});case 32:e.next=37;break;case 34:e.prev=34,e.t1=e.catch(0),m.a.pointScriptError({error:e.t1,page:"src/pages/index/settlement/index.tsx"});case 37:case"end":return e.stop()}}),e,t,[[0,34]])}))),[P]),K=(Object(l.useEffect)((function(){6===P.length&&I()}),[P,I]),function(){$&&$()}),N=Object(l.internal_inline_style)({flex:1});return this.$AF0=function(e){e.stopPropagation()},this.$AF1=K,this.$AF2=function(e){},this.$AF3=function(e){E(e=e.detail.value)},K=Object(l.internal_inline_style)({height:p+"px"}),l.propsManager.set({visible:w,transparent:!0},a,i),l.propsManager.set({value:P,handleChangeInput:function(e){e.length<7&&S((function(){return e}))},onKeyboardHeightChange:this.$AF2,isPassword:!0,cursorSpacing:F?50:200},n,c),Object.assign(this.__state,{anonymousState__temp:N,anonymousState__temp2:K,$compid__2887:a,$compid__2888:n,payTip:T,isFreePassWord:F,toggleFreePassWord:M,_i18n:u,unit:C,payPrice:L}),this.__state}},{key:"$AF0",value:function(e){e.stopPropagation()}},{key:"$AF1",value:function(e){}},{key:"$AF2",value:function(e){}},{key:"$AF3",value:function(e){}}]),a=c=w,c.$$events=["$AF0","$AF1","$AF3"],c.$$componentPath="pages/index/cloud_settlement/components/wallet_pop/index",t=a,_.a.memo(t),Component(n(0).default.createComponent(t))},641:function(e,t,n){e.exports=n.p+"pages/index/cloud_settlement/components/wallet_pop/index.wxml"}},[[3632,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/components/wallet_pop/index.js");
 		__wxRoute = 'pages/index/cloud_settlement/cup_sticker/new_cup_model';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/cup_sticker/new_cup_model.js';	define("pages/index/cloud_settlement/cup_sticker/new_cup_model.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[419],{2040:function(t,e,n){n(676)},3666:function(t,e,n){n.r(e),n(2040),e=n(1);var o,a=n.n(e),s=(e=n(5),n.n(e)),c=(e=n(6),e=n.n(e),n(3)),p=n.n(c),r=(c=n(9),n.n(c)),u=(c=n(7),c=n.n(c),n(0)),i=n.n(u),m=n(97),_=n(11),l=(n(677),n(19));function y(){var t,e;s()(this,y);for(var n=arguments.length,o=Array(n),a=0;a<n;a++)o[a]=arguments[a];return(e=t=p()(this,(t=y.__proto__||Object.getPrototypeOf(y)).call.apply(t,[this].concat(o)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","anonymousState__temp5","anonymousState__temp6","anonymousState__temp7","templateConfig","transition","showModel","props"],t.customComponents=[],p()(t,e)}o=i.a.Component,c()(y,o),e()(y,[{key:"_constructor",value:function(t){r()(y.prototype.__proto__||Object.getPrototypeOf(y.prototype),"_constructor",this).call(this,t),this.$$refs=new i.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.__props,e=Object(u.useState)(!1),n=(e=a()(e,2))[0],o=e[1],s=(e=Object(u.useState)(!0),(e=a()(e,2))[0]),c=e[1],p=(e=Object(u.useMemo)((function(){return[Object(l.j)(274),Object(l.j)(344),Object(l.j)(140),Object(l.j)(54),Object(l.j)(128),Object(l.j)(164)]}),[]),function(t){o(!1),t.stopPropagation()});Object(u.useEffect)((function(){t.isFirstEntry&&o(t.isFirstEntry)}),[t.isFirstEntry]);var r=t.cupType===m.a.AIRPORT?{cupModel:"cup-model-airport",bgTextClass:"cup-bg-text-class-airport",style:"background-image: url("+Object(_.c)("/img/common/cup_airport_bg_02.png")+")",randomClass:"cup-random-class-airport",randomIconClass:"cup-random-icon-class-airport"}:{cupModel:"cup-model",bgTextClass:"cup-bg-text-class",style:"background-image: url("+t.cupImg+"); background-size: cover;",randomClass:"cup-random-class",randomIconClass:"cup-random-icon-class"},i=Object(u.internal_inline_style)(r.style),y=Math.random(),d=Math.random(),b=n?Object(u.internal_inline_style)({width:3===t.cupType?e[0]+"px":e[1]+"px",left:3===t.cupType?e[2]+"px":e[3]+"px"}):null,g=n?Object(_.c)("/img/index/cup_stickers/close.png"):null;return this.$AF0=p,p=n?Object(u.internal_inline_style)({right:3===t.cupType?e[4]+"px":e[5]+"px"}):null,this.$AF1=function(){c(!1),t.randomTheme&&t.randomTheme(),o(!1),setTimeout((function(){c(!0)}),500)},e=t.hiddenButton?null:Object(_.c)("/img/common/random.png"),Object.assign(this.__state,{anonymousState__temp:i,anonymousState__temp2:y,anonymousState__temp3:d,anonymousState__temp4:b,anonymousState__temp5:g,anonymousState__temp6:p,anonymousState__temp7:e,templateConfig:r,transition:s,showModel:n,props:t}),this.__state}},{key:"$AF0",value:function(t){t.stopPropagation()}},{key:"$AF1",value:function(t){}}]),o=c=y,c.$$events=["$AF0","$AF1"],c.$$componentPath="pages/index/cloud_settlement/cup_sticker/new_cup_model",e=o,Component(n(0).default.createComponent(e))},676:function(t,e,n){t.exports=n.p+"pages/index/cloud_settlement/cup_sticker/new_cup_model.wxml"}},[[3666,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/cup_sticker/new_cup_model.js");
 		__wxRoute = 'pages/index/cloud_settlement/insert_address/_insert_address/history_phone_list';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/insert_address/_insert_address/history_phone_list.js';	define("pages/index/cloud_settlement/insert_address/_insert_address/history_phone_list.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[421],{2028:function(t,e,n){n(670)},2029:function(t,e,n){},3660:function(t,e,n){n.r(e),n(2028),e=n(5);var o,i=n.n(e),r=(e=n(6),e=n.n(e),n(3)),s=n.n(r),a=(r=n(9),n.n(r)),p=(r=n(7),r=n.n(r),n(0)),c=n.n(p),_=n(19);function l(){var t,e;i()(this,l);for(var n=arguments.length,o=Array(n),r=0;r<n;r++)o[r]=arguments[r];return(e=t=s()(this,(t=l.__proto__||Object.getPrototypeOf(l)).call.apply(t,[this].concat(o)))).$usedState=["anonymousState__temp","loopArray1088","phoneList","__fn_onClick","onSelectItem"],t.$AF1Map={},t.customComponents=[],s()(t,e)}n(2029),o=p.PureComponent,r()(l,o),e()(l,[{key:"_constructor",value:function(t){a()(l.prototype.__proto__||Object.getPrototypeOf(l.prototype),"_constructor",this).call(this,t),this.$$refs=new c.a.RefsArray}},{key:"_createData",value:function(){var t=this,e=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.__props.phoneList),n=(e=Object(_.j)(72*e.length),this.$AF0=function(){},e=Object(p.internal_inline_style)({height:e}),this.__props.phoneList.map((function(e,n){var o=(e={$original:Object(p.internal_get_original)(e)}).$original+"-"+n;return t.$AF1Map[n="ccaez"+n]=function(){t.__props.onSelectItem(e.$original)},{$LS__temp3:o,_$indexKey:n,$original:e.$original}})));return Object.assign(this.__state,{anonymousState__temp:e,loopArray1088:n}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){for(var e,n=arguments.length,o=Array(1<n?n-1:0),i=1;i<n;i++)o[i-1]=arguments[i];return this.$AF1Map[t]&&(e=this.$AF1Map)[t].apply(e,o)}},{key:"funPrivateccafz",value:function(){return this.props.onClickMask.apply(void 0,Array.prototype.slice.call(arguments,1))}}]),o=r=l,r.$$events=["$AF0","$AF1","funPrivateccafz"],r.$$componentPath="pages/index/cloud_settlement/insert_address/_insert_address/history_phone_list",(e=o).defaultProps={phoneList:[],onSelectItem:function(){},onClickMask:function(){}},Component(n(0).default.createComponent(e))},670:function(t,e,n){t.exports=n.p+"pages/index/cloud_settlement/insert_address/_insert_address/history_phone_list.wxml"}},[[3660,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/insert_address/_insert_address/history_phone_list.js");
 		__wxRoute = 'pages/index/cloud_settlement/insert_address/_insert_address/insert_address_item';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/insert_address/_insert_address/insert_address_item.js';	define("pages/index/cloud_settlement/insert_address/_insert_address/insert_address_item.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[422],{2026:function(t,e,n){n(669)},2027:function(t,e,n){},3659:function(t,e,n){n.r(e),n(2026),e=n(5);var o=n.n(e),s=(e=n(6),e=n.n(e),n(3)),a=n.n(s),r=(s=n(9),n.n(s)),i=(s=n(7),s=n.n(s),n(0)),p=n.n(i),u=n(4);function l(){var t,e;o()(this,l);for(var n=arguments.length,s=Array(n),r=0;r<n;r++)s[r]=arguments[r];return(e=t=a()(this,(e=l.__proto__||Object.getPrototypeOf(l)).call.apply(e,[this].concat(s)))).$usedState=["showBottomBorder","maxLength","defaultValue","inputPlaceholder","inputType","showClearBtn","Conf","title","alwaysSystem"],t.clearContent=function(){t.props.onClearContent&&t.props.onClearContent()},t.customComponents=[],a()(t,e)}n(2027),i=i.Component,s()(l,i),e()(l,[{key:"_constructor",value:function(){r()(l.prototype.__proto__||Object.getPrototypeOf(l.prototype),"_constructor",this).apply(this,arguments),this.$$refs=new p.a.RefsArray}},{key:"_createData",value:function(){var t=this,e=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},l=this.__props).title,n=l.inputPlaceholder,o=l.inputType,s=l.defaultValue,a=l.maxLength,r=l.onFocus,i=l.onBlur,p=l.showClearBtn,l=l.showBottomBorder;return this.$AF0=function(){r&&t.__props.onFocus()},this.$AF1=function(){i&&t.__props.onBlur()},this.$AF2=function(e){t.__props.onInput(e.detail.value)},Object.assign(this.__state,{showBottomBorder:l,maxLength:a,defaultValue:s,inputPlaceholder:n,inputType:o,showClearBtn:p,Conf:u.c,title:e,alwaysSystem:this.alwaysSystem}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){}},{key:"$AF2",value:function(t){}},{key:"alwaysSystem",get:function(){return!1}}]),i=s=l,s.$$events=["$AF0","$AF1","$AF2","clearContent"],(e=i).defaultProps={title:"",inputPlaceholder:"",inputType:"text",onInput:function(){},defaultValue:"",maxLength:140,showClearBtn:!(s.$$componentPath="pages/index/cloud_settlement/insert_address/_insert_address/insert_address_item"),showBottomBorder:!0},Component(n(0).default.createComponent(e))},669:function(t,e,n){t.exports=n.p+"pages/index/cloud_settlement/insert_address/_insert_address/insert_address_item.wxml"}},[[3659,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/insert_address/_insert_address/insert_address_item.js");
 		__wxRoute = 'pages/index/cloud_settlement/modal/modal';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/modal/modal.js';	define("pages/index/cloud_settlement/modal/modal.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[424],{2022:function(t,e,n){n(667)},2023:function(t,e,n){},3657:function(t,e,n){n.r(e),n(2022),e=n(27);var o=n.n(e),a=(e=n(1),n.n(e)),c=(e=n(5),n.n(e)),i=(e=n(6),e=n.n(e),n(3)),s=n.n(i),r=(i=n(9),n.n(i)),l=(i=n(7),i=n.n(i),n(0)),u=n.n(l),m=n(4),d=(n(2023),n(10)),p=n(46),h=n(33),_=n.n(h);function f(){var t,e;c()(this,f);for(var n=arguments.length,o=Array(n),a=0;a<n;a++)o[a]=arguments[a];return(e=t=s()(this,(t=f.__proto__||Object.getPrototypeOf(f)).call.apply(t,[this].concat(o)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","anonymousState__temp5","anonymousState__temp6","anonymousState__temp7","anonymousState__temp8","invisible","option","isConfirmShopModal","curModalContent","distanceImg","distanceStrCss","showCheckbox","checkboxImg","showCancel","title","name","distanceStr","checkboxText","cancelText","confirmText","shopId"],t.customComponents=[],s()(t,e)}h=u.a.Component,i()(f,h),e()(f,[{key:"_constructor",value:function(t){r()(f.prototype.__proto__||Object.getPrototypeOf(f.prototype),"_constructor",this).call(this,t),this.$$refs=new u.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.__props.shopId,e=Object(l.useState)(!1),n=(e=a()(e,2))[0],c=e[1],i=(e=Object(l.useState)([]),(e=a()(e,2))[0]),s=e[1],r=(e=Object(l.useState)(!0),(e=a()(e,2))[0]),u=e[1],h=(e=Object(l.useState)(!1),(e=a()(e,2))[0]),f=e[1],g=i[0],y=(e=Object(l.useMemo)((function(){if(!g||!g.option.content)return"";for(var t=new RegExp(/\#/,"g"),e=[],n=0,o=0;t.exec(g.option.content);){o++;var a=g.option.content.substring(n,t.lastIndex-1);e.push(o%2?{type:"text",text:a}:{name:"span",attrs:{style:"color: #000;font-weight:500"},children:[{type:"text",text:a}]}),n=t.lastIndex}return e.push({type:"text",text:g.option.content.substring(n)}),[{name:"div",children:e}]}),[g]),Object(l.useEffect)((function(){c(!1),i.length&&y(!1)}),[i]),Object(l.useEffect)((function(){s([]),u(!0),c(!1),f(!1)}),[t]),this.addModal=function(t){var e=i.findIndex((function(e){return e.id===t.id}));-1!==e?i[e]=t:i.push(t),i.sort((function(t,e){return t.sort-e.sort})),s([].concat(o()(i)))},function(t){t&&(i.shift(),s([].concat(o()(i)))),u(t)}),v=(t=function(t){n||(c(!0),y(!0),b[t=t.currentTarget.dataset.method]&&b[t](h))},function(){f(!h)}),x=function(){var t=(o=S||{}).name,e=o.address,n=o.latitude,o=o.longitude;Object(p.f)({latitude:Number(n),longitude:Number(o),name:t,address:e})},b=(I=g||{}).option,S=I.shopInfo,k=void 0!==(k=(I=b||{}).overhang)&&k,C=void 0===(C=I.showCancel)||C,$=void 0===($=I.title)?"提示":$,O=void 0===(O=I.cancelColor)?"":O,w=void 0===(w=I.cancelText)?"取消":w,A=void 0===(A=I.confirmText)?"确认":A,j=void 0===(j=I.confirmColor)?"":j,F=void 0!==(F=I.showCheckbox)&&F,I=void 0===(I=I.checkboxText)?"":I,T=(T=d.a.getLang("","index")).confirm_shop_modal_location,M=(E=S||{}).name,P=m.h.cdn+"/img/common/location_"+((J=1e3<(E=void 0===(E=E.distance)?"":E))?"golden":"grey")+".png",E=E?J?(+E/1e3).toFixed(1)+"km":E+"m":T,J=(T="c-s-modal-shop-distance confirm-modal "+(J&&" highlight"),m.h.cdn+"/img/common/"+(h?"checked_golden":"uncheck_grey")+".png"),L=g&&"confirmShopModal"===g.id,N=!r&&b?_()("c-s-modal-container",k&&"overhang-container"):null,R=!r&&b?_()("c-s-modal-title",k&&"overhang-title",e&&"curModalContent"):null,D=(this.$AF0=x,this.$AF1=v,x=_()("c-s-modal-content",k&&"overhang-content",e&&"overhang-content-height"),v=!r&&b?_()("c-s-modal-btn-group",k&&"overhang-group"):null,C&&!r&&b?_()("c-s-modal-btn cancel",k&&"overhang-cancel"):null),q=(O=C&&!r&&b?Object(l.internal_inline_style)(k?"":{color:O}):null,this.$AF2=t,!r&&b?_()("c-s-modal-btn confirm",k&&"overhang-confirm"):null);return k=!r&&b?Object(l.internal_inline_style)(k?"":{color:j}):null,this.$AF3=t,Object.assign(this.__state,{anonymousState__temp:N,anonymousState__temp2:R,anonymousState__temp3:x,anonymousState__temp4:v,anonymousState__temp5:D,anonymousState__temp6:O,anonymousState__temp7:q,anonymousState__temp8:k,invisible:r,option:b,isConfirmShopModal:L,curModalContent:e,distanceImg:P,distanceStrCss:T,showCheckbox:F,checkboxImg:J,showCancel:C,title:$,name:M,distanceStr:E,checkboxText:I,cancelText:w,confirmText:A}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){}},{key:"$AF2",value:function(t){}},{key:"$AF3",value:function(t){}}]),h=i=f,i.$$events=["$AF0","$AF1","$AF2","$AF3"],i.$$componentPath="pages/index/cloud_settlement/modal/modal",(e=h).defaultProps={modalList:[]},Component(n(0).default.createComponent(e))},667:function(t,e,n){t.exports=n.p+"pages/index/cloud_settlement/modal/modal.wxml"}},[[3657,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/modal/modal.js");
 		__wxRoute = 'pages/index/cloud_settlement/remark/quick_remark';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/remark/quick_remark.js';	define("pages/index/cloud_settlement/remark/quick_remark.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[428],{2041:function(t,e,n){n(678)},2042:function(t,e,n){},3667:function(t,e,n){n.r(e),n(2041),e=n(5);var a=n.n(e),r=(e=n(6),e=n.n(e),n(3)),o=n.n(r),i=(r=n(9),n.n(r)),s=(r=n(7),r=n.n(r),n(0)),p=n.n(s),_=n(4),c=n(10),u=(n(2042),function(){return c.a.getLang("","remark")});function l(){var t,e;a()(this,l);for(var n=arguments.length,r=Array(n),i=0;i<n;i++)r[i]=arguments[i];return(e=t=o()(this,(t=l.__proto__||Object.getPrototypeOf(l)).call.apply(t,[this].concat(r)))).$usedState=["anonymousState__temp","anonymousState__temp2","loopArray1086","data"],t.$AF0Map={},t.customComponents=[],o()(t,e)}_=p.a.Component,r()(l,_),e()(l,[{key:"_constructor",value:function(t){i()(l.prototype.__proto__||Object.getPrototypeOf(l.prototype),"_constructor",this).call(this,t),this.$$refs=new p.a.RefsArray}},{key:"_createData",value:function(){var t=this,e=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},r=this.__props).data,n=r.onSelectedTag,a=function(t){n&&n(t)},r=u().remark_tag_quick,o=e?e.map((function(n,r){n={$original:Object(s.internal_get_original)(n)};var o=e?"tag-"+n.$original.remarks:null;return t.$AF0Map[r="cbjjz"+r]=function(){return a(n.$original)},{$LS__temp4:o,_$indexKey:r,$original:n.$original}})):[];return Object.assign(this.__state,{anonymousState__temp:r,anonymousState__temp2:{right:1},loopArray1086:o,data:e}),this.__state}},{key:"$AF0",value:function(t){for(var e,n=arguments.length,a=Array(1<n?n-1:0),r=1;r<n;r++)a[r-1]=arguments[r];return this.$AF0Map[t]&&(e=this.$AF0Map)[t].apply(e,a)}}]),_=r=l,r.$$events=["$AF0"],r.$$componentPath="pages/index/cloud_settlement/remark/quick_remark",e=_,Component(n(0).default.createComponent(e))},678:function(t,e,n){t.exports=n.p+"pages/index/cloud_settlement/remark/quick_remark.wxml"}},[[3667,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/remark/quick_remark.js");
 		__wxRoute = 'pages/index/cloud_settlement/select_address/_select_address/_map_search/address_item';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/select_address/_select_address/_map_search/address_item.js';	define("pages/index/cloud_settlement/select_address/_select_address/_map_search/address_item.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[429],{2036:function(e,t,s){s(674)},2037:function(e,t,s){},3664:function(e,t,s){s.r(t),s(2036),t=s(5);var n,o=s.n(t),a=(t=s(6),t=s.n(t),s(3)),r=s.n(a),c=(a=s(9),s.n(a)),_=(a=s(7),a=s.n(a),s(0)),i=s.n(_),p=s(4);function d(){var e,t;o()(this,d);for(var s=arguments.length,n=Array(s),a=0;a<s;a++)n[a]=arguments[a];return(t=e=r()(this,(e=d.__proto__||Object.getPrototypeOf(d)).call.apply(e,[this].concat(n)))).$usedState=["anonymousState__temp","id","selected","Conf","name","addr","address","__fn_onClick","style"],e.customComponents=[],r()(e,t)}s(2037),n=_.Component,a()(d,n),t()(d,[{key:"_constructor",value:function(e){c()(d.prototype.__proto__||Object.getPrototypeOf(d.prototype),"_constructor",this).call(this,e),this.$$refs=new i.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var e=(t=this.__props).address,t=t.selected,s=e.id,n=e.name,o=(e=e.address,Object(_.internal_inline_style)(this.__props.style));return Object.assign(this.__state,{anonymousState__temp:o,id:s,selected:t,Conf:p.c,name:n,addr:e}),this.__state}},{key:"funPrivateccagz",value:function(){return this.props.onClickAction.apply(void 0,Array.prototype.slice.call(arguments,1))}}]),n=a=d,a.$$events=["funPrivateccagz"],(t=n).defaultProps={address:{},selected:!(a.$$componentPath="pages/index/cloud_settlement/select_address/_select_address/_map_search/address_item"),onClickAction:function(){},style:{}},Component(s(0).default.createComponent(t))},674:function(e,t,s){e.exports=s.p+"pages/index/cloud_settlement/select_address/_select_address/_map_search/address_item.wxml"}},[[3664,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/select_address/_select_address/_map_search/address_item.js");
 		__wxRoute = 'pages/index/cloud_settlement/select_address/_select_address/_map_search/keyword_search';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/select_address/_select_address/_map_search/keyword_search.js';	define("pages/index/cloud_settlement/select_address/_select_address/_map_search/keyword_search.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[430],{2038:function(t,e,s){s(675)},2039:function(t,e,s){},3665:function(t,e,s){s.r(e),s(2038),e=s(1);var n,a=s.n(e),r=(e=s(2),s.n(e)),o=(e=s(8),s.n(e)),i=(e=s(5),s.n(e)),c=(e=s(6),e=s.n(e),s(3)),p=s.n(c),u=(c=s(9),s.n(c)),_=(c=s(7),c=s.n(c),s(0)),l=s.n(_),d=s(199),h=s(28),g=s(10),m=(s(2039),function(){return g.a.getLang("","address")});function y(){var t,e,s=this;i()(this,y);for(var n,a=arguments.length,c=Array(a),u=0;u<a;u++)c[u]=arguments[u];return(e=t=p()(this,(e=y.__proto__||Object.getPrototypeOf(y)).call.apply(e,[this].concat(c)))).$usedState=["anonymousState__temp","anonymousState__temp2","loopArray1087","$compid__2860","suggestAddresses","onCancelClick","curCity","location","onSelectAddress"],t.clearInputText=function(){t.setState({suggestAddresses:[]})},t.inputChangeText=(n=o()(r.a.mark((function e(n){var a,o,i,c;return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t.userSearchText=n,t.lastInput+=1,a=t.lastInput,i=void 0,0<n.length)return t.props.curCity&&""!==t.props.curCity&&(i=t.props.curCity),e.next=8,Object(d.b)({keywords:n,city:i,page:1,location:t.props.location});e.next=12;break;case 8:if(o=e.sent,a!==t.lastInput)return e.abrupt("return");e.next=11;break;case 11:0===o.code&&(c=void 0===(i=o.data)?[]:i)&&t.setState({suggestAddresses:c});case 12:case"end":return e.stop()}}),e,s)}))),function(t){return n.apply(this,arguments)}),t.$AF0Map={},t.customComponents=["SearchBar","AddressItem"],p()(t,e)}n=_.Component,c()(y,n),e()(y,[{key:"_constructor",value:function(t){u()(y.prototype.__proto__||Object.getPrototypeOf(y.prototype),"_constructor",this).call(this,t),this.userSearchText="",this.lastInput=0,this.state={suggestAddresses:[]},this.$$refs=new l.a.RefsArray}},{key:"_createData",value:function(){var t=this,e=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),s=Object(_.genCompid)(e+"$compid__2860"),n=(s=a()(s,2))[0],r=(s=s[1],this.__state.suggestAddresses),o={height:h.a.setViewHeight(116,"rpx",!0)+"px"},i=m().search_address;return o=Object(_.internal_inline_style)(o),r=r.map((function(s,n){s={$original:Object(_.internal_get_original)(s)};var r="auggest-"+n,o="ccaaz"+n,i=(t.$AF0Map[o]=function(){t.__props.onSelectAddress&&t.__props.onSelectAddress(s.$original,t.userSearchText)},n=Object(_.genCompid)(e+"ccabzzzzzz"+n,!0),(n=a()(n,2))[0]);return n=n[1],_.propsManager.set({address:s.$original,onClickAction:t.$AF0.bind(t,o)},n,i),{$LS__temp4:r,_$indexKey:o,$compid__2859:n,$original:s.$original}})),_.propsManager.set({autoFocus:!0,onCancelClick:this.__props.onCancelClick,onClearClick:this.clearInputText,isShowCancelBtn:!0,isShowClearBtn:!0,placeholder:i,onInputChangeText:this.inputChangeText},s,n),Object.assign(this.__state,{anonymousState__temp:i,anonymousState__temp2:o,loopArray1087:r,$compid__2860:s}),this.__state}},{key:"$AF0",value:function(t){for(var e,s=arguments.length,n=Array(1<s?s-1:0),a=1;a<s;a++)n[a-1]=arguments[a];return this.$AF0Map[t]&&(e=this.$AF0Map)[t].apply(e,n)}}]),n=c=y,c.$$events=[],c.$$componentPath="pages/index/cloud_settlement/select_address/_select_address/_map_search/keyword_search",(e=n).defaultProps={onCancelClick:function(){}},Component(s(0).default.createComponent(e))},675:function(t,e,s){t.exports=s.p+"pages/index/cloud_settlement/select_address/_select_address/_map_search/keyword_search.wxml"}},[[3665,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/select_address/_select_address/_map_search/keyword_search.js");
 		__wxRoute = 'pages/index/cloud_settlement/select_address/_select_address/_map_search/search_bar';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/select_address/_select_address/_map_search/search_bar.js';	define("pages/index/cloud_settlement/select_address/_select_address/_map_search/search_bar.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[431],{2034:function(t,e,n){n(673)},2035:function(t,e,n){},3663:function(t,e,n){n.r(e),n(2034),e=n(5);var o=n.n(e),a=(e=n(6),e=n.n(e),n(3)),s=n.n(a),c=(a=n(9),n.n(a)),r=(a=n(7),a=n.n(a),n(0)),i=n.n(r),l=n(4),u=n(10),p=n(82),h=(n(2035),function(){return u.a.getLang("","address")});function _(){var t,e;o()(this,_);for(var n=arguments.length,a=Array(n),c=0;c<n;c++)a[c]=arguments[c];return(e=t=s()(this,(e=_.__proto__||Object.getPrototypeOf(_)).call.apply(e,[this].concat(a)))).$usedState=["anonymousState__temp","showCancelBtn","Conf","currentText","disabled","autoFocus","placeholder","isShowClearBtn","showClearBtn","isShowCancelBtn","__fn_onClick","onClearClick","onCancelClick"],t.inputChangeText=function(e){t.setState({showClearBtn:0<e.length}),t.props.onInputChangeText(e)},t.customComponents=[],s()(t,e)}r=r.Component,a()(_,r),e()(_,[{key:"_constructor",value:function(t){c()(_.prototype.__proto__||Object.getPrototypeOf(_.prototype),"_constructor",this).call(this,t),this.state={showClearBtn:!1,showCancelBtn:!1,currentText:""},this.changeText=Object(p.c)(this.inputChangeText,300),this.$$refs=new i.a.RefsArray}},{key:"componentDidMount",value:function(){var t=this;this.props.isShowCancelBtn&&setTimeout((function(){t.setState({showCancelBtn:!0})}),300)}},{key:"_createData",value:function(){var t=this,e=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.__state),n=(e=this.__props).disabled,o=e.autoFocus,a=e.placeholder,s=e.isShowClearBtn,c=e.onClearClick,r=(e=e.isShowCancelBtn,this.$AF0=function(e){t.changeText(e.detail.value),t.setState({currentText:e.detail.value})},this.$AF1=function(){c&&t.__props.onClearClick(),t.setState({currentText:"",showClearBtn:!1})},e?h().common_cancel:null);return Object.assign(this.__state,{anonymousState__temp:r,Conf:l.c,disabled:n,autoFocus:o,placeholder:a,isShowClearBtn:s,isShowCancelBtn:e}),this.__state}},{key:"funPrivateccacz",value:function(){return this.props.onInputClick.apply(void 0,Array.prototype.slice.call(arguments,1))}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){}},{key:"funPrivateccadz",value:function(){return this.props.onCancelClick.apply(void 0,Array.prototype.slice.call(arguments,1))}}]),r=a=_,a.$$events=["funPrivateccacz","$AF0","$AF1","funPrivateccadz"],(e=r).defaultProps={onInputClick:function(){},onCancelClick:function(){},onInputChangeText:function(){},onClearClick:function(){},isShowClearBtn:!(a.$$componentPath="pages/index/cloud_settlement/select_address/_select_address/_map_search/search_bar"),isShowCancelBtn:!1,disabled:!1,autoFocus:!1,placeholder:""},Component(n(0).default.createComponent(e))},673:function(t,e,n){t.exports=n.p+"pages/index/cloud_settlement/select_address/_select_address/_map_search/search_bar.wxml"}},[[3663,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/select_address/_select_address/_map_search/search_bar.js");
 		__wxRoute = 'pages/index/cloud_settlement/select_address/_select_address/map_search';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/select_address/_select_address/map_search.js';	define("pages/index/cloud_settlement/select_address/_select_address/map_search.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[432],{2030:function(e,t,a){a(671)},2031:function(e,t,a){},3661:function(e,t,a){a.r(t),a(2030),t=a(1);var n,s=a.n(t),o=(t=a(16),a.n(t)),i=(t=a(27),a.n(t)),r=(t=a(2),a.n(t)),c=(t=a(8),a.n(t)),d=(t=a(5),a.n(t)),u=(t=a(6),t=a.n(t),a(3)),l=a.n(u),p=(u=a(9),a.n(u)),h=(u=a(7),u=a.n(u),a(0)),_=a.n(h),m=a(12),f=a(19),g=a(126),y=a(4),S=a(199),A=a(46),v=a(28),$=a(10),w=a(30),x=a(14),b=(a(2031),a(26)),k=function(){return $.a.getLang(x.a.lang,"address")};function C(){var e,t,a=this;d()(this,C);for(var n,s,u=arguments.length,p=Array(u),h=0;h<u;h++)p[h]=arguments[h];return(t=e=l()(this,(t=C.__proto__||Object.getPrototypeOf(C)).call.apply(t,[this].concat(p)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp8","anonymousState__temp9","loopArray1089","$compid__2863","$compid__2864","$compid__2865","Conf","addresses","isShowKeywordSearch","curSelectedAddressID","longitude","latitude","curCity"],e.fetchAroundPlaces=c()(r.a.mark((function t(){var n,s;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return m.a.showLoading({title:k().common_loading}),t.next=3,Object(A.b)();case 3:if(s=t.sent,m.a.hideLoading(),s)return n=s.latitude,e.getSDKRegeo(s=s.longitude,n),e.setState({longitude:s,latitude:n}),t.abrupt("return");t.next=10;break;case 10:e.getSDKRegeo();case 11:case"end":return t.stop()}}),t,a)}))),e.selectAddressAction=(s=c()(r.a.mark((function t(n,s){var o,c,d,u,l,p;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.userSearchText=s,e.setState({isShowKeywordSearch:!1}),m.a.showLoading({title:k().common_loading}),t.next=5,Object(S.a)({location:n.location,extensions:"all"});case 5:if(p=t.sent,m.a.hideLoading(),o=void 0===(o=(p=p||{}).data)?{}:o,0!==p.code||!o){t.next=26;break}if(!o){t.next=26;break}c=void 0===(p=o.pois)?[]:p,d=o.cityname,u=!1,l=0;case 13:if(l<c.length){if(c[l].id===n.id)return(p=c.splice(l,1)).name=n.name,p.address=n.address,c.unshift.apply(c,i()(p)),u=!0,t.abrupt("break",24);t.next=21}else t.next=24;break;case 21:l++,t.next=13;break;case 24:u||(c[0].name=n.name,c[0].address=n.address),e.setState({addresses:c,curCity:d||"",curSelectedAddressID:""+(u?n:c[0]).id});case 26:case"end":return t.stop()}}),t,a)}))),function(e,t){return s.apply(this,arguments)}),e.scrollToCurrentPlace=c()(r.a.mark((function t(){var n,s,o,i;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:n=e.state.curSelectedAddressID,(s=(s=e.state.addresses).find((function(e){return n===e.id})))&&(s=void 0===(s=s.location)?"":s,o=Number(s.split(",")[0]),i=Number(s.split(",")[1]),e.manualPosition=!0,e.setState({longitude:e.defaultLong,latitude:e.defaultLat}),setTimeout((function(){e.manualPosition=!0,e.setState({longitude:o,latitude:i})}),100));case 4:case"end":return t.stop()}}),t,a)}))),e.confirmAction=function(){var t,a,n,s,o,i,r,c=(u=e.state).addresses,d=u.curSelectedAddressID,u=c.find((function(e){return e.id===d}));u&&(c=u.name,t=u.address,a=void 0===(n=u.location)?"0,0":n,n=u.citycode,s=u.country,o=u.city,i=u.province,r=u.adcode,u=void 0===(u=u.district)?"":u,w.a.getInstance().events.trigger(y.c.eventNames.mapSelectAddress,{name:c,city:"string"==typeof o?o:"",province:i,adcode:r,address:t,citycode:n,country:s,longitude:parseFloat(a.split(",")[0]),latitude:parseFloat(a.split(",")[1]),district:"string"==typeof u?u:""}),_.a.navigateBack(),"0,0"!==a&&a||Object(A.b)().then((function(t){b.a.script({addressLocation:a,curCity:e.state.curCity,userLocation:t,userSearchText:e.userSearchText},"select_address/map_search")})))},e.getSDKRegeo=(n=c()(r.a.mark((function t(n,s){var i,c;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return m.a.showLoading({title:k().common_loading}),t.next=3,Object(S.a)({location:n?n+","+s:void 0,extensions:"all"});case 3:i=t.sent,m.a.hideLoading(),c=(i=i||{}).data,0===i.code&&c?e.setState({addresses:i=void 0===(i=c.pois)?[]:i,curCity:(c=c.cityname)||"",curSelectedAddressID:i[0].id}):_.a.chooseLocation({}).then((function(e){var t,a,n;e.name&&(t=e.name,a=e.latitude,n=e.longitude,e=e.address,w.a.getInstance().events.trigger(y.c.eventNames.mapSelectAddress,{name:t,address:e,longitude:parseFloat(n),latitude:parseFloat(a)}),_.a.navigateBack())})).catch((function(e){b.a.thridApi(o()({},e,{logMsg:"Taro.chooseLocation: 打开地图选择位置错误"}),"src/pages/index/cloud_settlement/select_address/_select_address/map_search.tsx")}));case 7:case"end":return t.stop()}}),t,a)}))),function(e,t){return n.apply(this,arguments)}),e.checkOrderAddress=c()(r.a.mark((function t(){var n,s,o,i,c,d;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=(n=e.props||{}).shopId,s=(o=e.state).curSelectedAddressID,o=(i=o.addresses).find((function(e){return e.id===s}))){t.next=5;break}return t.abrupt("return");case 5:return d=(c=void 0===(i=(o||{}).location)?"0,0":i).split(",")[0],c=c.split(",")[1],t.next=10,Object(g.b)({latitude:c,longitude:d,shopId:n||0});case 10:((d=((c=t.sent)||{}).data)||{}).isDelivery?e.confirmAction():m.a.showModal({title:k().shopping_tips_address_b,content:"",showCancel:!1,confirmText:k().common_know,confirmColor:"#CE9C65"});case 14:case"end":return t.stop()}}),t,a)}))),e.$AF1Map={},e.customComponents=["HtMap","SearchBar","AddressItem","KeywordSearch"],l()(e,t)}n=h.Component,u()(C,n),t()(C,[{key:"_constructor",value:function(e){p()(C.prototype.__proto__||Object.getPrototypeOf(C.prototype),"_constructor",this).call(this,e),this.userSearchText="",this.state={addresses:[],curSelectedAddressID:"",isShowKeywordSearch:!1,longitude:113.941844,latitude:22.519455,curCity:""},this.defaultLat=22.519455,this.defaultLong=113.941844,this.manualPosition=!1,this.$$refs=new _.a.RefsArray}},{key:"componentDidMount",value:function(){this.fetchAroundPlaces()}},{key:"_createData",value:function(){var e=this,t=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),a=Object(h.genCompid)(t+"$compid__2863"),n=(a=s()(a,2))[0],o=(a=a[1],Object(h.genCompid)(t+"$compid__2864")),i=(o=s()(o,2))[0],r=(o=o[1],Object(h.genCompid)(t+"$compid__2865")),c=(r=s()(r,2))[0],d=(r=r[1],void 0===(d=(this.__props||{}).pageType)?"":d),u=(p=this.__state).addresses,l=p.curSelectedAddressID,p=p.isShowKeywordSearch,_=22.519455,m=113.941844,g=u.find((function(e){return l===e.id})),S=(this.manualPosition?(m=this.__state.longitude,_=this.__state.latitude):g&&(g=void 0===(g=g.location)?"":g,m=Number(g.split(",")[0]),_=Number(g.split(",")[1])),this.manualPosition=!1,g=[{id:1,latitude:_,longitude:m,zIndex:99,iconPath:y.c.hosts.cdn+"/img/index/menu_icon_addresslocation.png",width:38.849999999999994,height:43.05}],{height:v.a.setViewHeight(516,"rpx",!0)+"px",flex:"none"}),A=(d="2"===d?this.checkOrderAddress:this.confirmAction,p?0:Object(f.k)(450)),$=k().search_address,w=(this.$AF0=function(){e.setState({isShowKeywordSearch:!0})},S=Object(h.internal_inline_style)(S),p?this.__state.longitude+","+this.__state.latitude:null);return this.$AF2=function(){e.setState({isShowKeywordSearch:!1})},this.$AF3=d,d=k().common_ensure,u=u.map((function(a,n){var o=(a={$original:Object(h.internal_get_original)(a)}).$original.id,i="address-"+n,r=l===o,c="ccahz"+n,d=(e.$AF1Map[c]=function(){e.setState({curSelectedAddressID:o})},n=Object(h.genCompid)(t+"ccaizzzzzz"+n,!0),(n=s()(n,2))[0]);return n=n[1],h.propsManager.set({address:a.$original,selected:r,onClickAction:e.$AF1.bind(e,c)},n,d),{id:o,$LS__temp5:i,$LS__temp7:r,_$indexKey:c,$compid__2862:n,$original:a.$original}})),h.propsManager.set({height:A,latitude:_,longitude:m,showLocation:!0,markers:g},a,n),h.propsManager.set({disabled:!0,placeholder:$,onInputClick:this.$AF0},o,i),p&&h.propsManager.set({curCity:this.__state.curCity,location:w,onSelectAddress:this.selectAddressAction,onCancelClick:this.$AF2},r,c),Object.assign(this.__state,{anonymousState__temp:A,anonymousState__temp2:$,anonymousState__temp3:S,anonymousState__temp8:w,anonymousState__temp9:d,loopArray1089:u,$compid__2863:a,$compid__2864:o,$compid__2865:r,Conf:y.c}),this.__state}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){for(var t,a=arguments.length,n=Array(1<a?a-1:0),s=1;s<a;s++)n[s-1]=arguments[s];return this.$AF1Map[e]&&(t=this.$AF1Map)[e].apply(t,n)}},{key:"$AF2",value:function(e){}},{key:"$AF3",value:function(e){}}]),n=u=C,u.$$events=["scrollToCurrentPlace","$AF3"],u.$$componentPath="pages/index/cloud_settlement/select_address/_select_address/map_search",t=n,Component(a(0).default.createComponent(t))},671:function(e,t,a){e.exports=a.p+"pages/index/cloud_settlement/select_address/_select_address/map_search.wxml"}},[[3661,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/select_address/_select_address/map_search.js");
 		__wxRoute = 'pages/index/cloud_settlement/shopping_address/_shoppinng_address/address_list_item';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/shopping_address/_shoppinng_address/address_list_item.js';	define("pages/index/cloud_settlement/shopping_address/_shoppinng_address/address_list_item.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[434],{2009:function(e,t,s){s(659)},3650:function(e,t,s){s.r(t),s(2009),t=s(1);var n,o=s.n(t),a=(t=s(2),s.n(t)),i=(t=s(8),s.n(t)),r=(t=s(5),s.n(t)),d=(t=s(6),t=s.n(t),s(3)),f=s.n(d),p=(d=s(9),s.n(d)),_=(d=s(7),d=s.n(d),s(0)),c=s.n(_),l=s(4),h=s(10),m=(s(660),s(45)),u=function(){return h.a.getLang("","address")};function X(){var e,t,s=this;r()(this,X);for(var n,o=arguments.length,d=Array(o),p=0;p<o;p++)d[p]=arguments[p];return(t=e=f()(this,(t=X.__proto__||Object.getPrototypeOf(X)).call.apply(t,[this].concat(d)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","$compid__2861","chooseNow","id","Cfg","hasShopOrAddressId","label","addressCss","nameCss","hideChange","city","address","description","leftOffsetX","isOpen","changeAction","invalid","hideDelete"],e.execCity=(n=i()(a.a.mark((function t(n,o){var i;return a.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:i=/(省|市|区)(.*?(市|盟))/.exec(n)||[""],e.setState({city:i[2]||o?(i[2]||o)+"｜":""});case 3:case"end":return t.stop()}}),t,s)}))),function(e,t){return n.apply(this,arguments)}),e.onTouchStart=function(t){e._startX=t.touches[0].clientX,e._moveX=0,e._rightOffsetX=0},e.touchItemMove=function(t){e._moveX=t.touches[0].clientX,e._startX-e._moveX<0&&e._moveX-e._startX<=e._leftOffsetX?(e._rightOffsetX=e._moveX-e._startX,e.setState({leftOffsetX:90-(e._moveX-e._startX)})):0<=e._startX-e._moveX&&e._startX-e._moveX<=90&&(e._leftOffsetX=e._startX-e._moveX,e.setState({leftOffsetX:e._startX-e._moveX}))},e.onTouchEnd=function(){0<e._leftOffsetX&&(45<=e._leftOffsetX?(e._leftOffsetX=90,e.setState({leftOffsetX:90,isOpen:!0})):e._leftOffsetX<45&&(e._leftOffsetX=0,e.setState({leftOffsetX:0,isOpen:!1}))),0<e._rightOffsetX&&(45<=e._rightOffsetX?(e._leftOffsetX=0,e.setState({leftOffsetX:0,isOpen:!1})):e._rightOffsetX<45&&(e._leftOffsetX=90,e.setState({leftOffsetX:90,isOpen:!0})))},e.onDel=function(){var t=e.props;t.onDeleteAction&&e.props.onDeleteAction(t.address)},e.customComponents=["PullTransverse"],f()(e,t)}n=_.Component,d()(X,n),t()(X,[{key:"_constructor",value:function(e){p()(X.prototype.__proto__||Object.getPrototypeOf(X.prototype),"_constructor",this).call(this,e),this.state={leftOffsetX:0,isOpen:!1,city:""},this.$$refs=new c.a.RefsArray}},{key:"componentDidMount",value:function(){var e=this.props.address;this.execCity(e.complete_address,e.city)}},{key:"componentWillReceiveProps",value:function(e){var t=e.address,s=this.props,n=t.complete_address;n===s.address.complete_address&&e.changeAction===s.changeAction||this.execCity(n,t.city)}},{key:"_createData",value:function(){var e=this,t=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),s=(t=Object(_.genCompid)(t+"$compid__2861"),(t=o()(t,2))[0]),n=(t=t[1],(f=this.__props).address),a=f.invalid,i=f.chooseNow,r=void 0!==(r=f.hideChange)&&r,d=void 0!==(d=f.hideDelete)&&d,f=f.hasShopOrAddressId,p=n.address,h=n.description,X=n.sex,O=void 0===(O=n.name_show)?"":O,g=void 0===(g=n.phone_show)?"":g,v=n.is_default,y=n.id,S=void 0===(S=n.label)?"":S,b=(C=this.__state).leftOffsetX,A=C.isOpen,C="p-address-list-item-address-label "+(a?"p-address-list-item-address-label-z-dis":""),$=(a="p-address-list-item-name-label "+(a?"p-address-list-item-name-label-z-dis":""),Object(m.a)((function(){A?(e._leftOffsetX=0,e.setState({leftOffsetX:0,isOpen:!1})):e.__props.onSelectAction(n)}),200));return b=Object(_.internal_inline_style)({right:c.a.pxTransform(2*b)}),this.$AF0=$,$=i&&i===y?"p-address-get-address-img-box "+(1===Number(v)&&"p-address-get-address-img-default"):null,v=f?"p-address-get-address-img-box "+(1===Number(v)&&"p-address-get-address-img-default"):null,O=O+"（"+("female"===X?u().common_lady:u().common_sir)+"）"+g,this.$AF1=function(t){t.stopPropagation();var s=(t=e.__props||{}).changeAction;s&&s(t.address)},_.propsManager.set({unUse:d,uniqueValue:y,onDelete:this.onDel},t,s),Object.assign(this.__state,{anonymousState__temp:b,anonymousState__temp2:$,anonymousState__temp3:v,anonymousState__temp4:O,$compid__2861:t,chooseNow:i,id:y,Cfg:l.c,hasShopOrAddressId:f,label:S,addressCss:C,nameCss:a,hideChange:r,address:p,description:h}),this.__state}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){e.stopPropagation()}}]),n=d=X,d.$$events=["$AF0","$AF1"],(t=n).defaultProps={address:{},borderTop:!0,onSelectAction:function(){},invalid:!(d.$$componentPath="pages/index/cloud_settlement/shopping_address/_shoppinng_address/address_list_item")},Component(s(0).default.createComponent(t))},659:function(e,t,s){e.exports=s.p+"pages/index/cloud_settlement/shopping_address/_shoppinng_address/address_list_item.wxml"}},[[3650,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/shopping_address/_shoppinng_address/address_list_item.js");
 		__wxRoute = 'pages/index/cloud_settlement/shopping_address/_shoppinng_address/no_support_modal';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/shopping_address/_shoppinng_address/no_support_modal.js';	define("pages/index/cloud_settlement/shopping_address/_shoppinng_address/no_support_modal.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[435],{2018:function(t,e,n){n(665)},2019:function(t,e,n){},3655:function(t,e,n){n.r(e),n(2018),e=n(1);var o,s=n.n(e),p=(e=n(5),n.n(e)),i=(e=n(6),e=n.n(e),n(3)),a=n.n(i),r=(i=n(9),n.n(i)),_=(i=n(7),i=n.n(i),n(0)),c=n.n(_),u=(n(2019),n(144));function h(){var t,e;p()(this,h);for(var n=arguments.length,o=Array(n),s=0;s<n;s++)o[s]=arguments[s];return(e=t=a()(this,(t=h.__proto__||Object.getPrototypeOf(h)).call.apply(t,[this].concat(o)))).$usedState=["$compid__2857"],t.customComponents=["HtModal"],a()(t,e)}o=c.a.Component,i()(h,o),e()(h,[{key:"_constructor",value:function(t){r()(h.prototype.__proto__||Object.getPrototypeOf(h.prototype),"_constructor",this).call(this,t),this.$$refs=new c.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t,e=this.$prefix,n=(e=Object(_.genCompid)(e+"$compid__2857"),(e=s()(e,2))[0]),o=(e=e[1],(t=this.__props).visible),p=t.onClose;return this.$AF0=t=function(){p&&p()},this.$AF1=function(){Object(u.a)()},this.$AF2=t,_.propsManager.set({visible:o},e,n),Object.assign(this.__state,{$compid__2857:e}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){}},{key:"$AF2",value:function(t){}}]),o=i=h,i.$$events=["$AF0","$AF1","$AF2"],i.$$componentPath="pages/index/cloud_settlement/shopping_address/_shoppinng_address/no_support_modal",e=o,Component(n(0).default.createComponent(e))},665:function(t,e,n){t.exports=n.p+"pages/index/cloud_settlement/shopping_address/_shoppinng_address/no_support_modal.wxml"}},[[3655,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/shopping_address/_shoppinng_address/no_support_modal.js");
 		__wxRoute = 'pages/index/cloud_settlement/shopping_address/_shoppinng_address/olympic_address_modal';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/shopping_address/_shoppinng_address/olympic_address_modal.js';	define("pages/index/cloud_settlement/shopping_address/_shoppinng_address/olympic_address_modal.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[436],{2024:function(e,t,n){n(668)},2025:function(e,t,n){},3658:function(e,t,n){n.r(t),n(2024),t=n(2);var s,o=n.n(t),a=(t=n(8),n.n(t)),i=(t=n(1),n.n(t)),r=(t=n(5),n.n(t)),p=(t=n(6),t=n.n(t),n(3)),c=n.n(p),d=(p=n(9),n.n(p)),_=(p=n(7),p=n.n(p),n(0)),u=n.n(_),h=n(30),l=n(4);function f(){var e,t;r()(this,f);for(var n=arguments.length,s=Array(n),o=0;o<n;o++)s[o]=arguments[o];return(t=e=c()(this,(e=f.__proto__||Object.getPrototypeOf(f)).call.apply(e,[this].concat(s)))).$usedState=["$compid__2858","cityFinal","address","description","name","sex","phone_show"],e.customComponents=["HtModal"],c()(e,t)}n(2025),s=u.a.Component,p()(f,s),t()(f,[{key:"_constructor",value:function(e){d()(f.prototype.__proto__||Object.getPrototypeOf(f.prototype),"_constructor",this).call(this,e),this.$$refs=new u.a.RefsArray}},{key:"_createData",value:function(){var e,t=this,n=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),s=(n=Object(_.genCompid)(n+"$compid__2858"),(n=i()(n,2))[0]),r=(n=n[1],(d=this.__props).visible),p=d.onClose,c=d.data,d=Object(_.useState)(""),f=(d=i()(d,2))[0],m=d[1],y=(d=c||{}).address,g=d.description,$=d.name,v=d.sex,b=(d=d.phone_show,Object(_.useEffect)((function(){c&&c.address&&x(c.address,c.city)}),[c]),function(){p&&p()}),x=(e=a()(o.a.mark((function e(n,s){var a;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:a=/(省|市|区)(.*?(市|盟))/.exec(n)||[""],m(a[2]||s?a[2]||s:"");case 3:case"end":return e.stop()}}),e,t)}))),function(t,n){return e.apply(this,arguments)});return this.$AF0=b,this.$AF1=function(){h.a.getInstance().events.trigger(l.c.eventNames.olympicAddressSelect,{addr:c}),u.a.navigateBack()},_.propsManager.set({visible:r,animationType:"fade",transparent:!1,backgroundColor:"rgba(0, 0, 0, 0.8)"},n,s),Object.assign(this.__state,{$compid__2858:n,cityFinal:f,address:y,description:g,name:$,sex:v,phone_show:d}),this.__state}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){}}]),s=p=f,p.$$events=["$AF0","$AF1"],p.$$componentPath="pages/index/cloud_settlement/shopping_address/_shoppinng_address/olympic_address_modal",t=s,Component(n(0).default.createComponent(t))},668:function(e,t,n){e.exports=n.p+"pages/index/cloud_settlement/shopping_address/_shoppinng_address/olympic_address_modal.wxml"}},[[3658,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/shopping_address/_shoppinng_address/olympic_address_modal.js");
 		__wxRoute = 'pages/index/cloud_settlement/shopping_address/location_access_allow/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/shopping_address/location_access_allow/index.js';	define("pages/index/cloud_settlement/shopping_address/location_access_allow/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[438],{2016:function(t,e,n){n(664)},2017:function(t,e,n){},3654:function(t,e,n){n.r(e),n(2016),e=n(5);var o=n.n(e),s=(e=n(6),e=n.n(e),n(3)),a=n.n(s),c=(s=n(9),n.n(s)),i=(s=n(7),s=n.n(s),n(0)),r=n.n(i),p=n(46),_=(i=n(4),n(2017),i.c.hosts.cdn);function l(){var t,e;o()(this,l);for(var n=arguments.length,s=Array(n),c=0;c<n;c++)s[c]=arguments[c];return(e=t=a()(this,(t=l.__proto__||Object.getPrototypeOf(l)).call.apply(t,[this].concat(s)))).$usedState=["cdn"],t.customComponents=[],a()(t,e)}i=r.a.Component,s()(l,i),e()(l,[{key:"_constructor",value:function(t){c()(l.prototype.__proto__||Object.getPrototypeOf(l.prototype),"_constructor",this).call(this,t),this.$$refs=new r.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=(n=this.__props).handleCloseRnPremissToSetting,e=n.handleRedierctChooseStore,n=function(){e()};return this.$AF0=function(){Object(p.g)(),t()},this.$AF1=n,Object.assign(this.__state,{cdn:_}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){}}]),i=s=l,s.$$events=["$AF0","$AF1"],s.$$componentPath="pages/index/cloud_settlement/shopping_address/location_access_allow/index",e=i,Component(n(0).default.createComponent(e))},664:function(t,e,n){t.exports=n.p+"pages/index/cloud_settlement/shopping_address/location_access_allow/index.wxml"}},[[3654,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/shopping_address/location_access_allow/index.js");
 		__wxRoute = 'pages/index/cloud_settlement/shopping_address/no_shop_tip';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/shopping_address/no_shop_tip.js';	define("pages/index/cloud_settlement/shopping_address/no_shop_tip.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[439],{2010:function(e,t,s){s(661)},2011:function(e,t,s){},3651:function(e,t,s){s.r(t),s(2010),t=s(1);var n,a=s.n(t),o=(t=s(5),s.n(t)),i=(t=s(6),t=s.n(t),s(3)),_=s.n(i),r=(i=s(9),s.n(i)),p=(i=s(7),i=s.n(i),s(0)),d=s.n(p),u=(s(2011),s(11)),l=s(10),c=s(13),h=s(88),b=s(85);function m(){var e,t;o()(this,m);for(var s=arguments.length,n=Array(s),a=0;a<s;a++)n[a]=arguments[a];return(t=e=_()(this,(e=m.__proto__||Object.getPrototypeOf(m)).call.apply(e,[this].concat(n)))).$usedState=["anonymousState__temp3","loopArray1085","cssName","canScroll","list","sub","store_distance_self","common_i_know","title"],e.customComponents=[],_()(e,t)}n=d.a.Component,i()(m,n),t()(m,[{key:"_constructor",value:function(e){r()(m.prototype.__proto__||Object.getPrototypeOf(m.prototype),"_constructor",this).call(this,e),this.$$refs=new d.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var e=(n=this.__props).hasNearShop,t=n.shopList,s=n.address,n=n.onClose,o=Object(p.useState)([]),i=(o=a()(o,2))[0],_=o[1],r=(Object(p.useEffect)((function(){var e=t.filter((function(e){return-1===(((e?e.shop:{})||{}).name||"").indexOf("测试")}));_(e)}),[t]),Object(p.useEffect)((function(){var e,n=void 0===(n=(a=s||{}).longitude)?"":n,a=void 0===(a=a.latitude)?"":a;t&&t.length?(e=t.map((function(e){return((e||{}).shop||{}).tips})),c.a.postUserBase({type:"show",eventId:"8.186.1.6",data:{unable_send_status:e}})):c.a.postUserBase({type:"show",eventId:"8.186.1.5",data:{delivery_address:n+","+a}})}),[e]),Object(p.useCallback)((function(e){return e<1e3?e+"m":Object(h.a)(e)+"km"}),[])),d=(o=l.a.getLang("","address")).address_tip_shop_not_open,m=o.address_tip_shop_closed,f=o.address_tip_takeaway_closed,g=o.address_tip_suspend_online_takeaway_service,y=o.address_tip_suspend_online_ordering,v=o.address_tip_make_tea_busy,$=o.address_tip_not_rider,k=o.address_sub_suspend_online_takeaway_service,w=o.address_sub_suspend_online_ordering,O=o.address_sub_tip_make_tea_busy,j=o.address_sub_tip_not_rider,A=o.address_sub_top_weather_reason,x=o.address_title_address_unavailable_1,F=o.address_title_address_unavailable_2,S=o.address_sub_address_unavailable_1,C=(o=o.address_sun_address_unavailable_2,(I=l.a.getLang("","index")).store_distance_self),L=I.index_shop_open_time,P=I.index_shop_takeaway_open_time,I=l.a.getLang("","common").common_i_know,N=function(e){var t=Object(b.b)(e.business_times||[]);return{1:{tip:d,sub:e.closed_label||""},2:{tip:m,sub:l.a.template(L,{open_time:t.join("，")})},3:{tip:f,sub:l.a.template(P,{open_time:t.join("，")})},4:{tip:g,sub:k},5:{tip:y,sub:w},6:{tip:v,sub:O},7:{tip:$,sub:j},8:{tip:$,sub:A},9:{tip:g,sub:""}}};return F=e?F:x,x=e?o:S,e=![0,1,2,3].includes(i.length),o=i.length<4?"takeout-modal-l-"+i.length:"",this.$AF0=n,this.$AF1=function(e){return e.stopPropagation()},this.$AF2=n,S=Object(u.c)("img/index/icon-shop-title-far.png"),n=i&&i.length?i.map((function(e,t){var s=((e={$original:Object(p.internal_get_original)(e)}).$original?e.$original.shop:{})||{};return{shopModel:s,shopInfo:N(s),isTemporary:9===e.$original.tips,$LS__temp2:i&&i.length?r(s.distance):null,$original:e.$original}})):[],Object.assign(this.__state,{anonymousState__temp3:S,loopArray1085:n,cssName:o,canScroll:e,list:i,sub:x,store_distance_self:C,common_i_know:I,title:F}),this.__state}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){e.stopPropagation()}},{key:"$AF2",value:function(e){}}]),n=i=m,i.$$events=["$AF0","$AF1","$AF2"],i.$$componentPath="pages/index/cloud_settlement/shopping_address/no_shop_tip",t=n,Component(s(0).default.createComponent(t))},661:function(e,t,s){e.exports=s.p+"pages/index/cloud_settlement/shopping_address/no_shop_tip.wxml"}},[[3651,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/shopping_address/no_shop_tip.js");
 		__wxRoute = 'pages/index/cloud_settlement/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/index.js';	define("pages/index/cloud_settlement/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[420],{1385:function(e,t,o){o(330)},1386:function(e,t,o){},1387:function(e,t,o){},3214:function(e,t,o){o.r(t),o(1385),t=o(16);var a=o.n(t),n=(t=o(27),o.n(t)),r=(t=o(1),o.n(t)),i=(t=o(2),o.n(t)),s=(t=o(8),o.n(t)),l=(t=o(5),o.n(t)),c=(t=o(6),t=o.n(t),o(3)),u=o.n(c),p=(c=o(9),o.n(c)),d=(c=o(7),c=o.n(c),o(15)),m=o(0),f=o.n(m),h=o(33),_=o.n(h),y=(h=o(20),o(34)),g=o(11),b=o(51),k=o(64),v=o(4),C=o(32),S=o(25),P=o(23),w=o(276),M=o(212),T=(T=b.a,c()(O,T),t()(O,[{key:"setState",value:function(e,t){return p()(O.prototype.__proto__||Object.getPrototypeOf(O.prototype),"setState",this).call(this,e,t)}}]),O);function O(){l()(this,O);var e=u()(this,(O.__proto__||Object.getPrototypeOf(O)).apply(this,arguments));return e.defaultState={selectMode:k.c.STORE,heyteaAddress:null,mallAddress:void 0,takeawayNoviceGuideModal:!1},e.isTakeawayMode=function(){return e.state.selectMode===k.c.TAKEOUT},e}T=Object(d.a)([Object(y.d)({models:{}})],T);var x=(x=b.a,c()(A,x),t()(A,[{key:"showBottomBar",get:function(){return!0}},{key:"currency",get:function(){return"¥"}},{key:"realTotalPrice",get:function(){var e=(t=this.state).giftAndWalletPaymentAmount,t=void 0===(t=t.data.totalPrice)?0:t;return Object(S.c)(t,e||0)}},{key:"orderType",get:function(){var e=(t=this.state.data).mallProducts,t=t.products;return(void 0===e?[]:e).length?(void 0===t?[]:t).length?"M":"S":"O"}},{key:"isTakeaway",get:function(){return this.tabsModel.state.selectMode===k.c.TAKEOUT}},{key:"getPackingOrTablewareData",get:function(){var e,t=(e=this.state).isTablewareModalShow,o=e.isSelectedTableware,a={fee:"¥"+(void 0===(a=(e=e.data).boxPrice)?0:a),isTakeout:"take_out"===this.tabsModel.state.selectMode,isTableware:t,unit:"¥",dataByLocal:void 0,dataByCloud:e.tablewareInfo};return Object(M.a)(a,o)}},{key:"isShowJinxiBuble",get:function(){return this.state.showJinxiBuble}},{key:"newCusGiftLeaveMoney",get:function(){var e=void 0===(e=(t=this.state.data).couponPrice)?0:e,t=void 0===(t=t.takeawayDeliveryFee.deliveryCouponPrice)?0:t;return Object(S.d)(t,e)?"¥"+Object(S.d)(t,e):""}},{key:"bagSelectedProducts",get:function(){var e=(o=this.props.cloudShoppingBagStore.shoppingCart.heytea).selectedGoodsList,t=o.giftList,o=o.selectedComboList;return[].concat(n()(e),n()(t.map((function(e){return a()({},e,{itemType:6===e.type?1:0})}))),n()(o))}},{key:"sProducts",get:function(){var e;return(e=void 0===(e=this.state.data.products)?[]:e).length?e:this.bagSelectedProducts}},{key:"bagHasJoinQueueProduct",get:function(){var e=!1;return this.bagSelectedProducts.some((function(t){return 3===t.type?t.comboMealPositions.some((function(t){return t.productList.some((function(t){return!!t.isJoinQueue&&(e=!0)}))})):t.isJoinQueue&&(e=!0),!!e})),e}},{key:"bagNoPreMadeTotalCount",get:function(){return!1}},{key:"SubmitCodeMappingMsg",get:function(){return{1109:"暂不支持配送至您选择的地址，敬请谅解",1302:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",this).call(this,"settlement","sett_order_code_1302"),1304:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",this).call(this,"settlement","sett_order_code_1304"),1305:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",this).call(this,"settlement","sett_order_code_1305"),1306:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",this).call(this,"settlement","sett_order_code_1306"),1307:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",this).call(this,"settlement","sett_order_code_1307"),1104:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",this).call(this,"settlement","sett_order_code_1104"),1105:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",this).call(this,"settlement","sett_order_code_1105"),1102:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",this).call(this,"settlement","sett_order_code_1102"),1108:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",this).call(this,"settlement","sett_order_code_1108"),1710:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",this).call(this,"settlement","sett_order_code_1710"),1703:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",this).call(this,"settlement","sett_order_code_1703"),2812:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",this).call(this,"settlement","sett_order_code_2812"),2813:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",this).call(this,"settlement","sett_order_code_2813"),2814:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",this).call(this,"settlement","sett_order_code_2814"),2815:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",this).call(this,"settlement","sett_order_code_2815"),2816:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",this).call(this,"settlement","sett_order_code_2816"),2817:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",this).call(this,"settlement","sett_order_code_2817"),2818:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",this).call(this,"settlement","sett_order_code_2818"),2819:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",this).call(this,"settlement","sett_order_code_2819"),1201:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",this).call(this,"settlement","sett_order_code_1201"),1212:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",this).call(this,"settlement","sett_order_code_1212"),1242:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",this).call(this,"settlement","sett_order_code_1242")}}},{key:"selectedBenefit",get:function(){var e=null;return Object.values((this.state.data.userRights||{}).benefitItemMap||{}).forEach((function(t){t.benefitNo.match(/^101\d+/)&&(e=t)})),e}},{key:"selectedBenefitNo",get:function(){return this.selectedBenefit?this.selectedBenefit.benefitNo:null}},{key:"minCharge",get:function(){var e,t=(e=this.props.shoppingBagStore).shop.min_charge;return(void 0===(e=(e.takeawayData||{}).delivery_threshold)?0:e)||(void 0===t?0:t)}},{key:"unPay",get:function(){var e,t=(e=(e=this.state).data).products;return this.isTakeaway&&!!(void 0===t?[]:t).length&&(!this.zeroPrivilege||!this.bagNoPreMadeTotalCount)&&e.goCartProductsOriginPrice<this.minCharge}},{key:"isSettMall",get:function(){var e=(this.$router.params||{}).settType;return 1==+(void 0===e?2:e)}},{key:"showDeliveryIcon",get:function(){return!this.unPay&&(this.props.shoppingBagStore.deliveryFeeInfo||{}).takeaway_pricing}},{key:"deliveryPrice",get:function(){return(this.state.data.takeawayDeliveryFee||{}).deliveryPrice}},{key:"hasEffectedJinxiGoods",get:function(){var e;return!(!(e=(e=this.state.data.showRule)&&e[0]?e[0].find((function(e){return"10023008"===e.ruleNo})):void 0)||!e.isUseMemberPlusPrivilege)}},{key:"hasJinxiGoodsInSettle",get:function(){var e;return!(!(e=(e=this.state.data.showRule)&&e[0]?e[0].find((function(e){return"10023008"===e.ruleNo})):void 0)||!e.haveMemberPlusProduct)}},{key:"jinxiPmsData",get:function(){var e=(t=this.state.data.showRule)&&t[0]?t[0].find((function(e){return"10023007"===e.ruleNo})):void 0,t=t&&t[0]?t[0].find((function(e){return"10023008"===e.ruleNo})):void 0;if(e&&t&&t.canUseMemberPlusPrivilege&&e.activityCanUseInfoItemList&&Array.isArray(e.activityCanUseInfoItemList.slice())&&0<e.activityCanUseInfoItemList.slice().length)return e}}]),A);function A(){l()(this,A);var e=u()(this,(A.__proto__||Object.getPrototypeOf(A)).apply(this,arguments));return e.defaultState={heyTeaRemark:"",shoppingMallRemark:"",selectPack:{[k.c.STORE]:2,[k.c.TAKEOUT]:1},initLoading:!0,mallGoodsShowAll:!1,code:0,data:w.a,phone:"",isMakeQueue:!1,isBirthday:!1,showDeliveryInfoModal:!1,isPackingModalShow:!1,showDineTakeModal:!1,giftWalletBalance:void 0,giftWalletStatus:k.b.UN_WALLET_UN_GIFT,walletModalVisible:!1,walletTradeNo:"",isTablewareModalShow:!1,isSelectedTableware:0,expsModalType:void 0,cupStickerOption:void 0,isShopConfirmModalVisible:!1,nearByShopCount:0,isBalanceModalVisible:!1,giftCardPaymentAmount:0,giftAndWalletPaymentAmount:0,scrollIntoView:"",settlementPending:!1,isMallAreaModalVisible:!1,isMallLimitModalVisible:!1,isDefaultPaymentSelected:!0,phoneInput:!1,isPackingModalForceShow:!1,dataResult:{code:0,msg:""},takeawayRemind:void 0,walletTipBubble:"",walletActTip:"",isWalletPasswordFree:!1,isOpenWalletComfirmModal:!1,showSettTaxrate:!1,showMenuTaxrate:!1,showTaxrateInfoModal:!1,cupStickerSkuNos:[],isShowChooseActivityModal:!1,showActivityBuble:!1,showJinxiBuble:!1,isChoosedNewCusGiftCoupon:!1,isShowNewCusGiftLeaveModal:!1},e.memberPrivilegeList=[],e.isGiftWalletSelected=!1,e.mallRemarks="",e.region="CN",e.showCupChageTipsFlag=!1,e.setData=function(t,o){var n,r,i=0,s=0,l=(t.data||e.state.data).goCartPrice;e.isGiftWalletSelected&&(n=void 0===(n=((r=e.state.giftWalletBalance||{}).cashStorage||{}).balance)?"0":n,r=void 0===(r=(r.giftCard||{}).balance)?"0":r,i=Number(r)>l?l:Number(r),s=e.calculateGiftWalletTotalPayment(Number(n),Number(r),l)),e.setState(a()({},t,{giftCardPaymentAmount:i,giftAndWalletPaymentAmount:s}),o)},e.setPhone=function(t){e.setState({phone:t}),Object(C.c)(v.r.settPhone,t)},e.setChoosedNewCusGiftCoupon=function(t){e.setState({isChoosedNewCusGiftCoupon:t})},e.setShowNewCusGiftLeaveModal=function(t){e.setState({isShowNewCusGiftLeaveModal:t})},e.prompt={default:{title:"",content:"",showCancel:!1,confirmText:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",e).call(e,"settlement","common_know"),confirmColor:"#DBA871"},isShopActivityNotMatch:{showCancel:!1,confirmText:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",e).call(e,"settlement","common_know"),confirmColor:"#DBA871",onConfirmPress:function(){f.a.switchTab({url:v.u.menu})}},isDeliveryFeeNotMatch:{title:"配送费信息变更",content:"抱歉给您带来不便，请移步点单页，重新点击结算即可",showCancel:!1,confirmText:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",e).call(e,"settlement","common_know"),confirmColor:"#DBA871",onConfirmPress:function(){f.a.switchTab({url:v.u.menu})}},isShopBusy:{content:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",e).call(e,"settlement","sett_tip_store_busy"),showCancel:!1,confirmText:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",e).call(e,"settlement","common_know"),confirmColor:"#DBA871"},isCloseShop:{title:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",e).call(e,"settlement","common_hint"),content:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",e).call(e,"settlement","sett_tip_close_store"),showCancel:!1,confirmText:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",e).call(e,"settlement","sett_btn_cut_store"),confirmColor:"#DBA871",onConfirmPress:function(){f.a.redirectTo({url:v.u.chooseShop})}},isBusySpecialBenefit:{title:"",content:"当前门店繁忙，仅可下单鲜食冰淇淋。是否开启「黑卡贵宾繁忙点单通道」特权继续下单？",showCancel:!0,confirmText:"特权下单",confirmColor:"#111",cancelText:"取消"},isBusySpecialBenefitForAll:{title:"",content:"当前门店繁忙，暂时关闭手机点单，是否开启「黑卡贵宾繁忙点单通道」特权继续下单",showCancel:!0,confirmText:"特权下单",confirmColor:"#111",cancelText:"取消"},isInvalidShop:{title:"",content:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",e).call(e,"settlement","sett_tip_invalid_shop"),showCancel:!1,confirmText:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",e).call(e,"settlement","common_know"),confirmColor:"#DBA871",onConfirmPress:function(){f.a.switchTab({url:v.u.menu})}},isProductSellout:{content:e.SubmitCodeMappingMsg[1307],showCancel:!1,confirmText:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",e).call(e,"settlement","common_know"),onConfirmPress:function(){f.a.switchTab({url:v.u.menu})}},isBusyByManual:{title:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",e).call(e,"settlement","sett_busy_state_busy"),content:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",e).call(e,"settlement","sett_busy_state_tip"),showCancel:!0,confirmText:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",e).call(e,"settlement","sett_switch_shop"),confirmColor:"#111",cancelText:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",e).call(e,"settlement","sett_return_menu"),onConfirmPress:function(){f.a.navigateTo({url:v.u.chooseShop+"?isFromBusyManual=1"})},onCancelPress:function(){f.a.switchTab({url:v.u.menu})}},isSkuNoAppointment:{title:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",e).call(e,"settlement","common_hint"),content:"",showCancel:!1,confirmText:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",e).call(e,"settlement","common_know"),confirmColor:"#DBA871"},isNoAppointment:{title:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",e).call(e,"settlement","common_hint"),content:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",e).call(e,"settlement","sett_tip_no_appointment"),cancelText:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",e).call(e,"settlement","index_stay_shop_current"),confirmText:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",e).call(e,"settlement","sett_btn_cut_store")},isAppointmentTimeOver:{title:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",e).call(e,"settlement","common_hint"),content:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",e).call(e,"settlement","sett_tip_appoint_time_over"),showCancel:!1,confirmText:p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"i18n",e).call(e,"settlement","common_know"),confirmColor:"#DBA871"},isGiftActivityProductSoldOut:{title:"",content:"非常抱歉，赠品库存已经售罄。是否要继续下单？点击继续下单将为您自动删除赠品",confirmText:"继续下单",confirmColor:"#DBA871"},isGiftActivityOver:{title:"",content:"非常抱歉，赠品活动已经结束。是否要继续下单？点击继续下单将为您自动删除赠品",confirmText:"继续下单",confirmColor:"#DBA871",onConfirmPress:function(){}}},e.calculateGiftWalletTotalPayment=function(e,t,o){return o<(e=Object(S.d)(e,t))?o:e},e}Object(d.a)([P.computed],x.prototype,"bagSelectedProducts",null),x=Object(d.a)([Object(y.d)({models:{TabsModel:T}})],x);var B=(B=b.a,c()(I,B),t()(I,[{key:"setState",value:function(e,t){return p()(I.prototype.__proto__||Object.getPrototypeOf(I.prototype),"setState",this).call(this,e,t)}}]),I);function I(){l()(this,I);var e=u()(this,(I.__proto__||Object.getPrototypeOf(I)).apply(this,arguments));return e.defaultState={orderMakeWaitLoaded:!0,orderMakeWaitInfo:{mins:0,takeaway_mins:80,total_orders:1,total_cups:1,expect_cups:0,efficiency:0,efficiency_time:0,wait_time:0,expect_time:0,shop_limit_time:0,priority_order:0,priority_cups:0,priority_tips:!1,shopId:0,takeaway_min_interval:null,isEstimateTime:!1,takeaway_arrive_time_interval:void 0,pickUpEstimateRange:"",pickUpGray:"N"},priorityObj:{makingOrder:0,makingCups:0},takeawayMin:"0",estimateInfoModalVisible:!1,specialShopDetailInfoShow:!1},e}B=Object(d.a)([Object(y.d)({models:{}})],B);var j=(j=b.a,c()(N,j),t()(N,[{key:"setState",value:function(e,t){return p()(N.prototype.__proto__||Object.getPrototypeOf(N.prototype),"setState",this).call(this,e,t)}}]),N);function N(){l()(this,N);var e=u()(this,(N.__proto__||Object.getPrototypeOf(N)).apply(this,arguments));return e.defaultState={isHasPriorityBenefit:!1,showNewTips:!1,newBenefitLeftTimes:0},e}j=Object(d.a)([Object(y.d)({models:{}})],j);var D=(D=b.a,c()(E,D),t()(E,[{key:"setState",value:function(e,t){return p()(E.prototype.__proto__||Object.getPrototypeOf(E.prototype),"setState",this).call(this,e,t)}}]),E);function E(){l()(this,E);var e=u()(this,(E.__proto__||Object.getPrototypeOf(E)).apply(this,arguments));return e.defaultState={teaUsableCouponNum:void 0,mallUsableCouponNum:void 0,isActivityExclusionRule:!1},e}D=Object(d.a)([Object(y.d)({models:{}})],D);var F=(F=b.a,c()($,F),t()($,[{key:"setState",value:function(e,t){return p()($.prototype.__proto__||Object.getPrototypeOf($.prototype),"setState",this).call(this,e,t)}}]),$);function $(){l()(this,$);var e=u()(this,($.__proto__||Object.getPrototypeOf($)).apply(this,arguments));return e.defaultState={couponPackageSelected:!1,couponPackageShow:!1,couponPackage:void 0,couponPackageTips:void 0,cpSelectedTip:!1},e}F=Object(d.a)([Object(y.d)({models:{}})],F);var L=(L=b.a,c()(z,L),t()(z,[{key:"setState",value:function(e,t){return p()(z.prototype.__proto__||Object.getPrototypeOf(z.prototype),"setState",this).call(this,e,t)}}]),z);function z(){l()(this,z);var e=u()(this,(z.__proto__||Object.getPrototypeOf(z)).apply(this,arguments));return e.defaultState={showcaseFetched:!1},e}L=Object(d.a)([Object(y.d)({models:{}})],L);var R=(R=b.a,c()(W,R),t()(W,[{key:"setState",value:function(e,t){return p()(W.prototype.__proto__||Object.getPrototypeOf(W.prototype),"setState",this).call(this,e,t)}}]),W);function W(){l()(this,W);var e=u()(this,(W.__proto__||Object.getPrototypeOf(W)).apply(this,arguments));return e.defaultState={isPaying:!1},e}R=Object(d.a)([Object(y.d)({models:{}})],R);var U=(U=b.a,c()(G,U),G);function G(){l()(this,G);var e=u()(this,(G.__proto__||Object.getPrototypeOf(G)).apply(this,arguments));return e.defaultState={showAdvBanner:!1,showPackingMoalTip:!1,showWalletBottomTip:!1,showBusyPickoutTip:!1,advBanner:null,walletTip:"",packingMoalTip:""},e.advBanner=null,e.walletTip=null,e.packingMoalTipData=null,e.advPointCount=-1,e.setWalletTip=function(t){e.walletTip=t},e.setAdvBanner=function(t){e.advBanner=t},e.setPackingMoalTip=function(t){e.packingMoalTipData=t},e.toggleShowView=function(t,o){e.state[t]!==o&&e.setState({[t]:o})},e.computedView=function(){var t=e.checkBusyPickoutTip(),o=e.checkAdvBanner(),a=e.checkWalletTip(),n=e.checkPackingMoalTip();return o&&(n=a=t=!1),t={showBusyPickoutTip:t,showAdvBanner:o,showPackingMoalTip:n,showWalletBottomTip:a=!n&&a,walletTip:e.walletTip,packingMoalTip:e.packingMoalTipData&&e.packingMoalTipData.tip,advBanner:e.advBanner},!e.pointFlag&&o&&(e.pointFlag=!0,e.point("show","8.307.1.1",{banner_jump_link:e.advBanner.link})),e.setState(t),t},e.checkBusyPickoutTip=function(){return e.props.shoppingBagStore.isBusySpecialBenefit&&0<e.settlementModel.state.data.teaCount},e.getLocalAdvCount=function(){var t;return-1===e.advPointCount&&(t=Object(m.getStorageSync)(v.r.premiumAdvCount),e.advPointCount=t),e.advPointCount},e.checkAdvBanner=function(){var t=e.props.shoppingBagStore.isMainlandShop;return!(e.advBanner&&-1!==e.advBanner.upper_limit&&e.getLocalAdvCount()>=e.advBanner.upper_limit||!e.advBanner)&&t},e.checkWalletTip=function(){var t=(o=e.props.shoppingBagStore.shop).country_code,o=o.city_code;return t=Object(v.j)(t,o),!!e.walletTip&&t},e.checkPackingMoalTip=function(){return!!e.packingMoalTipData},e}function H(){l()(this,H);var e=u()(this,(H.__proto__||Object.getPrototypeOf(H)).apply(this,arguments));return e.defaultState={showPackBlock:!1,showThermoBagBlock:!1,needVerification:!1,packageBagList:[],packageFeeInfo:null,selectPackageBagIndex:-1,selectPackStatus:-1,showPackDetailInfo:!1},e}U=Object(d.a)([Object(y.d)({models:{SettlementModel:x}})],U),b=b.a,c()(H,b),t()(H,[{key:"setState",value:function(e,t){return p()(H.prototype.__proto__||Object.getPrototypeOf(H.prototype),"setState",this).call(this,e,t)}},{key:"selectBagType",get:function(){var e;return(e=(e=this.state).packageBagList[e.selectPackageBagIndex])?1===e.type?1:2:0}}]),b=H,b=Object(d.a)([Object(y.d)({models:{}})],b);var q=o(53),V=o(176),J=o(172),Y=o.n(J),Q=o(31),K=o(18),X=o(22);function Z(){var e=this,t=(l()(this,Z),u()(this,(Z.__proto__||Object.getPrototypeOf(Z)).apply(this,arguments)));return t.getAdvBanner=s()(i.a.mark((function o(){var a;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=(a=t.settlementModel.state.data).shopId,e.next=4,Object(V.a)(a);case 4:return(a=e.sent).data&&!a.code&&a.data.status&&t.paymentBoxModel.setAdvBanner({link:a.data.link,image_link:a.data.image_link,upper_limit:a.data.upper_limit}),e.abrupt("return",null);case 7:case"end":return e.stop()}}),o,e)}))),t.getWalletBottomTip=s()(i.a.mark((function o(){var a,n,r,s,l,c;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t.props.shoppingBagStore.isMainlandShop){e.next=3;break}return e.abrupt("return",null);case 3:return a=(r=t.settlementModel.state).data.goCartPrice,n=(r=r.giftWalletBalance||{}).cashStorage,r=r.balance,e.next=7,Object(Q.pb)();case 7:if(0===(l=e.sent).code&&l.data&&(s=(l=l.data).settlementBottomTitle,l=l.settlementPageTitle,c=!(c=Number(r)>=a)&&n&&2!==n.accountState&&1!==n.accountState,t.settlementController.toggleWalletActivityTip(l||""),c&&l))return t.paymentBoxModel.setWalletTip(s),e.abrupt("return",s);e.next=16;break;case 16:case"end":return e.stop()}}),o,e)}))),t.updateView=function(e){var o=t.paymentBoxModel.computedView();if(o.showWalletBottomTip){if(t.paymentBoxModel.state.showWalletBottomTip)return;e&&t.point("show","8.303.3.1"),t.couponPackageController.observerViewDisplay({relativeElement:".cs",obElement:"#wallet-entry",margins:{bottom:-100},onViewShow:function(){t.paymentBoxModel.toggleShowView("showWalletBottomTip",!1)}})}if(o.showPackingMoalTip){if(t.paymentBoxModel.state.showPackingMoalTip)return;e&&t.point("show","8.205.3.1",{product_id:t.paymentBoxModel.packingMoalTipData.id}),setTimeout((function(){t.couponPackageController.observerViewDisplay({relativeElement:".cs",obElement:".cs-cd",margins:{},onViewShow:function(){t.paymentBoxModel.toggleShowView("showPackingMoalTip",!1),t.point("show","8.205.3.2",{product_id:t.paymentBoxModel.packingMoalTipData.id})}})}),400)}o.showAdvBanner&&!t.setAdvPointFlag&&o.advBanner&&o.advBanner.link.includes(X.a.premiumMember)&&(t.setAdvPointFlag=!0,e=(t.paymentBoxModel.getLocalAdvCount()||0)+1,Object(C.c)(v.r.premiumAdvCount,e))},t.onCPTipClick=function(){t.settlementController.setState({scrollIntoView:"cs-cp"}),t.paymentBoxModel.toggleShowView("showPackingMoalTip",!1),t.paymentBoxModel.packingMoalTipData&&t.point("click","8.205.3.1",{product_id:t.paymentBoxModel.packingMoalTipData.id})},t.onWalletBubbleTipClick=function(){t.paymentBoxModel.toggleShowView("showWalletBottomTip",!1),t.point("click","8.303.3.1"),K.b.to(X.a.wallet)},t.onAdvBannerClick=function(){t.paymentBoxModel.advBanner&&(t.point("click","8.307.1.1",{banner_jump_link:t.paymentBoxModel.advBanner.link}),K.b.to(t.paymentBoxModel.advBanner.link))},t}J=q.a,c()(Z,J),J=Z,J=Object(d.a)([Object(y.c)({models:{SettlementModel:x,OrderTimeModel:B,CouponModel:D,CouponPackageModel:F,PaymentBoxModel:U},controllers:{SettlementController:bt,PrivilegeController:void 0,CouponPackageController:void 0,TabsController:void 0}})],J);var ee,te,oe,ae,ne=o(50),re=o(89),ie=o(30),se=re.a.addMaterialFree,le=re.a.mondayFreightFree,ce=re.a.newProductPriority,ue=re.a.partyFreightFree,pe=re.a.birthdayFree,de=(de=q.a,c()(me,de),t()(me,[{key:"showCouponPackageTips",value:(ae=s()(i.a.mark((function e(t){return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,this.sleep(150);case 2:void 0===this.couponPackageModel.state.couponPackageTips&&(this.point("show","8.205.3.1",{product_id:t.recommendData.productId}),this.setState({couponPackageTips:!0}));case 4:case"end":return e.stop()}}),e,this)}))),function(e){return ae.apply(this,arguments)})},{key:"observerCouponPackage",value:(oe=s()(i.a.mark((function e(t){var o,a,n,r=1<arguments.length&&void 0!==arguments[1]?arguments[1]:"couponPack",s=this,l=2<arguments.length&&void 0!==arguments[2]?arguments[2]:".cs",c=3<arguments.length&&void 0!==arguments[3]?arguments[3]:".cs-cp";return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return o="wallet"===r,e.next=3,this.sleep(400);case 3:if(this.packageObserver&&this.packageObserver.disconnect(),n=[a={}],a.observeAll=!0,n.unshift(null),this.packageObserver=f.a.createIntersectionObserver.apply(null,n),this.packageObserver){e.next=11;break}return e.abrupt("return");case 11:o?this.settlementController.toggleWalletBubbleTip(t):this.showCouponPackageTips(t),this.packageObserver.relativeTo(l,o?{bottom:-100}:{}).observe(c,(function(e){0<e.intersectionRatio&&(o?s.settlementController.toggleWalletBubbleTip(""):(s.setState({couponPackageTips:!1}),s.point("show","8.205.3.2",{product_id:t.recommendData.productId})))}));case 13:case"end":return e.stop()}}),e,this)}))),function(e){return oe.apply(this,arguments)})},{key:"observerViewDisplay",value:(te=s()(i.a.mark((function e(t){var o,a,n,r=void 0===(n=t.relativeElement)?".cs":n,s=void 0===(n=t.obElement)?".cs-cp":n,l=t.margins,c=t.onViewShow;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,this.sleep(400);case 2:if(this.packageObserver&&this.packageObserver.disconnect(),a=[o={}],o.observeAll=!0,a.unshift(null),this.packageObserver=f.a.createIntersectionObserver.apply(null,a),this.packageObserver){e.next=10;break}return e.abrupt("return");case 10:this.packageObserver.relativeTo(r,l).observe(s,(function(e){0<e.intersectionRatio&&c&&c()}));case 11:case"end":return e.stop()}}),e,this)}))),function(e){return te.apply(this,arguments)})},{key:"setCouponPackageInfo",value:function(e){var t,o,a=!(1<arguments.length&&void 0!==arguments[1])||arguments[1],n=this.couponPackageModel.state.couponPackage;n&&e?(e=void 0===(e=(e=void 0===(e=(e=void 0===(e=n.couponPackageDiscountResponse)?{}:e).maxDiscountInfoDTO)?{}:e).maxDiscountCouponList)?[]:e,t=(n=n.recommendData).productId,n=void 0===(n=n.skus)?[]:n,n=r()(n,1)[0],o=[],a?o=this.couponController.filterCoupon(e,!0).map((function(e){return void 0===(e=e.couponNo)?"":e})).filter((function(e){return e})):this.couponController.filterCoupon(this.couponController.selectedTeaCoupons,!0).length&&(o=this.couponController.filterCoupon(this.couponController.selectedTeaCoupons,!0).map((function(e){return void 0===(e=e.couponNo)?"":e}))),a={virtualOrderItemList:[{productId:t,skuId:n.id,quantity:1}],couponPackageNo:String(t)},o&&(a.couponNo=o),this.settlementController.editParams.couponPackageInfo=a):delete this.settlementController.editParams.couponPackageInfo}},{key:"setCouponSelected",value:(ee=s()(i.a.mark((function e(t){var o,a,n;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t)return e.next=3,this.fetchCouponPackageDis();e.next=12;break;case 3:if(o=e.sent){e.next=6;break}return e.abrupt("return");case 6:a=void 0===(a=(n=o.maxDiscountInfoDTO).maxDiscountPrice)?0:a,n=(void 0===(n=n.maxDiscountCouponList)?[]:n).filter(this.checkCouponCanUse),!this.couponController.filterCoupon(this.couponController.selectedTeaCoupons,!0).length&&n.length&&0<+a&&(this.couponController.selectedTeaCoupons=n),e.next=13;break;case 12:this.couponController.selectedTeaCoupons=this.couponController.filterCoupon(this.couponController.selectedTeaCoupons);case 13:this.settlementController.editParams.couponLibraryId=this.couponController.filterCoupon(this.couponController.selectedTeaCoupons).map((function(e){return e.id})).join(",")||void 0;case 14:case"end":return e.stop()}}),e,this)}))),function(e){return ee.apply(this,arguments)})}]),me);function me(){var e,t,o=this,n=(l()(this,me),u()(this,(me.__proto__||Object.getPrototypeOf(me)).apply(this,arguments)));return n.setState=function(e,t){n.couponPackageModel.setState(e,t)},n.generatePaidProductParam=function(){var e,t,o,r,i,s,l,c=n.couponController.generateTeaCouponParam();if(c)return e=(o=n.settlementModel).orderType,t=o.selectedBenefitNo,o=o.hasJinxiGoodsInSettle,r=(i=n.settlementModel.state.data).products,i=i.totalPrice,(l=s=(s=void 0)||{})[l.O=0]="O",l[l.S=1]="S",l[l.M=2]="M",l=n.props.pmsActivity.shoppingBagDetailActivityTip,(c=a()({},c,{activityNos:l.filter((function(e){return e.isSatisfy})).map((function(e){return e.activityNo})),orderType:s[e],tuesdayPrivilege:t===se,region:n.settlementModel.region,goodsTotalPrice:r.reduce((function(e,t){var o=t.originPrice;return t=t.quantity,Object(S.d)(e,Object(S.f)(o,t))}),0),isUseMemberPlusPrivilege:o,paymentPrice:i})).activityNos.length?null:c},n.fetchCouponPackage=s()(i.a.mark((function e(){var t,a,r,s;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t=n.generatePaidProductParam()){e.next=3;break}return e.abrupt("return");case 3:return e.next=5,Object(ne.L)(t);case 5:a=(s=e.sent).code,s=s.data,0===a&&s&&(a=s.couponPackage,(s=s.plusProduct)&&(n.defaultPaidRecommentCoupons=s.selectedCoupons,n.settlementModel.updateModel({paidMemberRecommendData:s}),n.getPaidMemberCoupons(s),n.point("show","8.408.5.1",{activation_status:(s=n.props.user.memberCenterInfo)&&s.memberPlus?s.memberPlus.memberStatus:0})),a?(r=(s=a.recommendData).description,s=s.productId,n.setState({couponPackage:a}),n.paymentBoxController.paymentBoxModel.setPackingMoalTip({tip:r,id:s})):(n.paymentBoxController.paymentBoxModel.setPackingMoalTip(null),n.setState({couponPackage:void 0}),n.couponController.selectedTeaCoupons=n.couponController.filterCoupon(n.couponController.selectedTeaCoupons),n.settlementController.editParams.couponLibraryId=n.couponController.filterCoupon(n.couponController.selectedTeaCoupons).map((function(e){return e.id})).join(",")||void 0));case 9:case"end":return e.stop()}}),e,o)}))),n.getPaidMemberCoupons=function(e){var t=n.generatePaidProductParam();if(t)return Object(ne.T)(t).then((function(t){var o;if(0===t.code&&t.data)return o=0,t=a()({},e,{coupons:t.data.map((function(e){return e.virtualItemType=5,e.usable&&o++,e})),usableCount:o}),n.settlementModel.updateModel({paidMemberRecommendData:t}),t}))},n.fetchCouponPackageDis=function(){return new Promise((function(e){var t=(r=void 0===(r=n.couponPackageModel.state.couponPackage)?{}:r).recommendData,o=Y()(r,["recommendData"]),r=void 0===(r=(t||{}).productId)?0:r,i=(s=n.settlementModel).selectedBenefit,s=s.selectedBenefitNo;r=a()({productId:r},n.couponController.generateCouponPageParam("HEYTEA"),{usedCouponList:n.couponController.selectCouponList}),i=(i||{}).percentAmount,s===le&&(r.deliveryFee=Math.max(r.deliveryFee-(void 0===i?0:i),0)),Object(ne.K)(r).then((function(r){var i=r.data;0===r.code&&i?n.setState({couponPackage:a()({},o,{recommendData:t,couponPackageDiscountResponse:i})},(function(){e(i)})):f.a.showToast({title:"请求失败",icon:"none"})}))}))},n.onShowCouponPackageClick=(e=s()(i.a.mark((function e(t){return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.fetchCouponPackageDis();case 2:n.setState({couponPackageShow:t});case 3:case"end":return e.stop()}}),e,o)}))),function(t){return e.apply(this,arguments)}),n.onCPClick=(t=s()(i.a.mark((function e(t,a){var r;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t&&n.settlementController.onGiftWalletClick(0,!1),e.next=3,n.setCouponSelected(t);case 3:n.setCouponPackageInfo(t),t?(n.cpSelectedTipTimer&&clearTimeout(n.cpSelectedTipTimer),n.sleep(3e3,(function(e){return n.cpSelectedTipTimer=e})).then((function(){n.setState({cpSelectedTip:!1})})),n.setState({couponPackageSelected:t,couponPackageShow:!1})):n.setState({couponPackageSelected:t}),n.setState({cpSelectedTip:t}),n.settlementController.computedEdit(),0===(n.cpSelectSource=a)&&n.point("click","8.205.3.3",{product_id:r=void 0===(r=(void 0===(r=(void 0===(r=n.couponPackageModel.state.couponPackage)?{}:r).recommendData)?{}:r).productId)?0:r,handle_type:t?0:1,if_coupon_id:n.couponModel.state.teaUsableCouponNum?0:1});case 9:case"end":return e.stop()}}),e,o)}))),function(e,o){return t.apply(this,arguments)}),n.cpPoint=function(e,t,o){try{var a,r,i,s,l,c,u,p,d,m,h=n.props.shoppingBagStore,_=h.shop,y=h.selloutShopPrePay,g=n.settlementModel.state,b=n.couponModel.state.teaUsableCouponNum,C=n.couponPackageModel.state,S=C.couponPackage,P=(void 0===S?{}:S).recommendData,w=(void 0===P?{}:P).productId,M=void 0===w?0:w,T=C.couponPackageSelected,O=n.settlementModel.isTakeaway,x=g.data||{},A=x.mallProducts,B=void 0===A?[]:A,I=x.products,j=void 0===I?[]:I,N=g.giftWalletBalance&&g.giftWalletStatus!==k.b.UN_WALLET_UN_GIFT&&0===B.length&&Object(v.j)(_.country_code,_.city_code)||!1;switch(e){case"8.205.3.8":n.point("click",e,{product_id:M,check_page:n.cpSelectSource,if_coupon_id:b?0:1,if_balace_amount:N?0:1});break;case"4.1.1.1":t&&T&&(r=void 0===(a=(ie.a.getInstance().getSceneParm||{}).scene)?null:a,s=(i=f.a.getStorageSync("routeParams")||{}).newSku,l=void 0===s?[]:s,u=void 0===(c=i.skuno)?null:c,p=B.length?j.length?"store_mall":"mall":"store",d={store:O?"takeaway":"self",mall:"mall",store_mall:O?"store_takeaway_mall":"store_self_mall"},m=function(){if(Array.isArray(j))for(var e=j.map((function(e){return e.skuNo})),t=y.skuNos.split(","),o=0;o<t.length;o+=1){var a=t[o];if(e.includes(a))return a}return null},n.point("click",e,{product_id:M,if_coupon_id:b?0:1,if_balace_amount:N?0:1,order_id:t,scene:r,spell_List:!1,isnew_sku:+j.some((function(e){return l.includes(e.skuNo)})),sku_task_id:u,sell_out_sku_no:m(),sku_type:p,dine_in:d[p],payAmount:o,is_coupon_package:1,is_pay_premium:0}));break;case"8.300.1.4":var D=_||{},E=D.peak_takeaway||{};D.is_peak_takeaway&&!E.is_special_weather&&n.point("click","8.300.1.4",{entery_type:2,shop_delivery_type:E.takeaway_serve_type})}}catch(e){}},n.checkCouponCanUse=function(e){var t=n.props.user.memberExpInfo.level,o=n.settlementModel.selectedBenefitNo,a=n.settlementModel.state.data.goCartPrice;if(o){var r=e.discountItem;if(o){var i=a<=0;switch(e.type_num){case 0:if(i)return!1;break;case 1:if(o===pe&&1===r&&i)return!1;if([le,ue].includes(o)&&2===r)return!1;if(0===a)return!1;break;case 2:if(0===a)return!1;break;case 3:case 5:if(2===r){if([le,ue].includes(o))return!1}else if(i)return!1;break;case 4:if(o===ce||o===pe&&4<=t)return!1}}}return!0},n.onCPTipClick=function(e){n.settlementController.setState({scrollIntoView:"cs-cp"}),n.couponPackageModel.setState({couponPackageTips:!1}),n.point("click","8.205.3.1",{product_id:e})},n}de=Object(d.a)([Object(y.c)({models:{SettlementModel:x,CouponModel:D,CouponPackageModel:F},controllers:{SettlementController:bt,CouponController:void 0,PaymentBoxController:J}})],de);var fe=o(59),he=o(222),_e=o(45),ye=o(36),ge=o(29),be=o(26),ke=re.a.addMaterialFree,ve=(ve=q.a,c()(Ce,ve),t()(Ce,[{key:"componentDidMount",value:function(){var e,t=this;this.EventBus.coupon=ge.a.on(v.f.selectOrderCoupon,(e=s()(i.a.mark((function e(o){var n,r,s,l=o.selectedCoupons,c=o.couponPackageSelected,u=void 0!==c&&c,p=o.source;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:"HEYTEA"!==t.couponType?e.next=14:(s=(r=t.settlementModel.state).paidMemberRecommendData,r=r.choosedOpenPaidMember,l&&(n=[],l=l.filter((function(e){return 5!==e.virtualItemType||(n.push({couponNo:e.couponNo,couponName:e.name,type_num:e.type_num}),!1)})),s)&&r&&((s.selectedCoupons=n).length&&t.settlementController.pointJinxiCoupon("show"),t.settlementController.editParams.recommendSubmitForm=a()({},t.settlementController.editParams.recommendSubmitForm,{couponNo:n.map((function(e){return e.couponNo}))}),t.settlementModel.updateModel({paidMemberRecommendData:s})),t.selectedTeaCoupons=l,t.couponPackageController.setState({couponPackageSelected:u}),t.couponPackageController.setCouponPackageInfo(u,!1),u&&t.settlementController.onGiftWalletClick(0,!1),p&&(t.couponPackageController.cpSelectSource=p),l.some((function(e){return 4===e.type_num}))&&t.settlementController.setState({scrollIntoView:"order-time-box"}),l.some((function(e){return e.newcomerCouponFlag}))?t.settlementModel.setChoosedNewCusGiftCoupon(!0):t.settlementModel.setChoosedNewCusGiftCoupon(!1),r=t.filterCoupon(l).map((function(e){return e.id})).join(",")||void 0,t.settlementController.edit({couponLibraryId:r}),e.next=20);break;case 14:if("MALL"===t.couponType)return s=l.map((function(e){return{couponId:e.id,couponName:e.name,couponNo:e.codeId||""}})),e.next=18,t.settlementController.edit({mallCouponInfos:s});e.next=20;break;case 18:e.sent&&(t.selectedMallCoupons=l);case 20:if(l&&0<l.length&&l[0].upperLimitFlag)return e.next=23,t.sleep(1e3);e.next=24;break;case 23:f.a.showToast({title:"已使用喜茶券最高优惠",icon:"none",duration:1500});case 24:return e.abrupt("return",!1);case 25:case"end":return e.stop()}}),e,t)}))),function(t){return e.apply(this,arguments)}))}},{key:"componentWillUnmount",value:function(){this.removeEvent("coupon")}},{key:"removeEvent",value:function(e){this.EventBus[e]&&this.EventBus[e].remove()}},{key:"selectCouponList",get:function(){return this.filterCoupon(this.selectedTeaCoupons)}}]),Ce);function Ce(){var e,t=this,o=(l()(this,Ce),u()(this,(Ce.__proto__||Object.getPrototypeOf(Ce)).apply(this,arguments)));return o.EventBus={},o.couponType="HEYTEA",o.selectedTeaCoupons=[],o.selectedMallCoupons=[],o.setState=function(e,t){o.couponModel.setState(e,t)},o.fetchTeaUsableCoupons=(e=s()(i.a.mark((function e(a){var n,r,s,l;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=o.generateTeaCouponParam(),n=o.filterCoupon(o.selectedTeaCoupons).map((function(e){return e.id})).join(",")||void 0,r)return e.next=5,Object(ne.I)(r);e.next=9;break;case 5:(r=e.sent)&&0===r.code&&r.data?(s=r.data||[],o.selectedTeaCoupons=o.selectedTeaCoupons.filter((function(e){var t=e.id;return e=e.couponPackageName,s.some((function(e){return e.id===t}))||e})),a&&((l=s.find((function(e){return e.id===+a})))?o.selectedTeaCoupons=[l]:be.a.script("fetchTeaUsableCoupons","/settlement",{defaultCouponId:a,response:r.data})),o.couponModel.setState({teaUsableCouponNum:s.length,premiumCouponNum:s.filter((function(e){return e.couponSourceTag===fe.d.MEMBER_PREMIUM})).length})):(be.a.script("fetchTeaUsableCoupons error","fetchTeaUsableCoupons",{response:r}),o.couponModel.setState({teaUsableCouponNum:0,premiumCouponNum:0})),e.next=10;break;case 9:o.couponModel.setState({teaUsableCouponNum:0,premiumCouponNum:0});case 10:return o.settlementController.editParams.couponLibraryId=o.filterCoupon(o.selectedTeaCoupons).map((function(e){return e.id})).join(",")||void 0,e.abrupt("return",o.settlementController.editParams.couponLibraryId!==n);case 12:case"end":return e.stop()}}),e,t)}))),function(t){return e.apply(this,arguments)}),o.fetchMallUsableCoupons=s()(i.a.mark((function e(){var a,n;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=o.generateMallCouponParam())return n=void 0,e.prev=3,e.next=6,Object(ne.I)(a);e.next=14;break;case 6:n=e.sent,e.next=11;break;case 9:e.prev=9,e.t0=e.catch(3);case 11:if(n&&0===n.code&&n.data)return o.couponModel.setState({mallUsableCouponNum:n.data.length}),e.abrupt("return");e.next=14;break;case 14:o.couponModel.setState({mallUsableCouponNum:0});case 15:case"end":return e.stop()}}),e,t,[[3,9]])}))),o.onSelectTeaCouponClick=Object(_e.a)((function(){var e=o.settlementModel.selectedBenefitNo,t=(n=o.settlementModel.state).data,a=n.paidMemberRecommendData,n=n.choosedOpenPaidMember,r=o.orderTimeModel.state.orderMakeWaitInfo,i=o.couponPackageModel.state.couponPackage,s=o.generateCouponPageParam("HEYTEA");t&&s&&(ye.b.getInstance().orderCouponParam=s,ye.b.getInstance().selectedOrderCoupons=o.selectedTeaCoupons,ye.b.getInstance().couponPackage=i,s=void 0!==(t=r.priority_tips)&&t,t=void 0===(i=r.priority_order)?0:i,r=void 0===(i=r.priority_cups)?0:i,ye.b.getInstance().priorityParam={priority_tips:s,priority_order:t,priority_cups:r},ye.b.getInstance().selectedBenefitNo=e,n&&(i=o.couponPackageController.getPaidMemberCoupons(a),a.selectedCoupons&&a.selectedCoupons.length&&o.settlementController.pointJinxiCoupon("click"),ye.b.getInstance().paidMemberRecommentData=i),o.couponType="HEYTEA",f.a.navigateTo({url:v.u.couponOrder}))}),200),o.onSelectMallCouponClick=function(){var e=o.settlementModel.selectedBenefitNo,t=o.settlementModel.state.data,a=o.orderTimeModel.state.orderMakeWaitInfo,n=o.generateCouponPageParam("MALL");t&&n&&(ye.b.getInstance().orderCouponParam=n,ye.b.getInstance().selectedOrderCoupons=o.selectedMallCoupons,n=void 0!==(t=a.priority_tips)&&t,t=void 0===(t=a.priority_order)?0:t,a=void 0===(a=a.priority_cups)?0:a,ye.b.getInstance().priorityParam={priority_tips:n,priority_order:t,priority_cups:a},ye.b.getInstance().selectedBenefitNo=e,o.couponType="MALL",f.a.navigateTo({url:v.u.couponOrder}))},o.generateTeaCouponParam=function(){var e=(c=o.props.shoppingBagStore).takeoutAddress,t=void 0===(c=c.productsCategoryComparison)?[]:c,a=(c=o.settlementModel.state.data).isChooseBox,n=c.boxPrice,r=c.products,i=c.shopId,s=void 0===(s=c.goCartPrice)?0:s,l=void 0===(l=(c=c.takeawayDeliveryFee||{}).deliveryPrice)?0:l,c=void 0===(c=c.deliveryCouponPrice)?0:c;return(r=void 0===r?[]:r).length?{appId:100001,boxFee:void 0!==a&&a?void 0===n?0:n:0,comboList:r.filter((function(e){return 3===e.type})).map((function(e){var o=0,a=e.comboMealPositions.reduce((function(e,t){return t=t.productList.map((function(e){var t=(e.materials||[]).map((function(t){return o=Object(S.d)(o,Object(S.f)(t.price,e.quantity)),t.id})),a=(e.feeds||[]).map((function(t){return o=Object(S.d)(o,Object(S.f)(t.price,e.quantity)),{productId:t.productId,price:t.price,skuId:t.skuId,quantity:t.quantity}}));return{price:Object(he.a)(e).productPrice,product_id:e.productId,quantity:e.quantity,material_ids:t,attribute_ids:[],skuNo:e.skuNo,type:e.type,binds:a}})),e.concat(t)}),[]);return{bigCategoryId:e.skuCategoryId||(t[e.skuNo]||[]).slice().pop(),materialPrice:o,productPrice:Object(S.c)(e.price,o),productId:e.productId,quantity:e.quantity,skuNo:e.skuNo,items:a}})),deliveryFee:l+c,hasComboProduct:!1,isParty:!1,isTake:e?1:0,isUsable:1,items:r.filter((function(e){return 0===e.type})).map((function(e){var o=[],a=void 0===(a=e.materials)?[]:a;return 0===e.type&&(o=a.map((function(e){return e.id}))),a=t[e.skuNo]||[],{bigCategoryId:e.skuCategoryId||a.slice().pop(),categoryId:e.categoryId,attribute_ids:[],material_ids:o,price:Object(he.a)(e).productPrice,product_id:e.productId,quantity:e.quantity,skuNo:e.skuNo,binds:(e.feeds||[]).map((function(e){return{productId:e.productId,price:e.price,skuId:e.skuId,quantity:e.quantity}}))}})),shopId:i,paymentPrice:s}:null},o.generateMallCouponParam=function(){var e=o.settlementModel.state.data,t=void 0===(t=(e||{}).mallProducts)?[]:t;return e&&t.length?{appId:100003,deliveryFee:e.mallDeliveryPrice,hasComboProduct:!1,isTake:1,isUsable:1,items:t.map((function(e){return{barcode:e.skuNo,price:e.price,quantity:e.quantity,categoryId:String(e.categoryId)}})),shopId:e.shopId,paymentPrice:e.mallCartPrice}:null},o.generateCouponPageParam=function(e){var t,r,i,s,l,c,u=o.settlementModel.state.data,p=o.couponPackageModel.state.couponPackageSelected;return u&&"HEYTEA"===e?(t=u.products,(r=o.generateTeaCouponParam())?(i=(s=o.settlementModel).selectedBenefitNo,s=s.orderType,(c=l=(l=void 0)||{})[c.O=0]="O",c[c.S=1]="S",c[c.M=2]="M",c=o.props.pmsActivity.shoppingBagDetailActivityTip,a()({},r,{activityNos:[].concat(n()(c.filter((function(e){return e.isSatisfy})).map((function(e){return e.activityNo})))),orderType:l[s],tuesdayPrivilege:i===ke,couponPackageSelected:p,region:o.settlementModel.region,goodsTotalPrice:t.reduce((function(e,t){var o=t.originPrice;return t=t.quantity,Object(S.d)(e,Object(S.f)(o,t))}),0)})):null):u&&"MALL"===e?o.generateMallCouponParam():null},o.filterCoupon=function(e){var t=1<arguments.length&&void 0!==arguments[1]&&arguments[1];return e.filter((function(e){return e=e.couponPackageName,t?e:!e}))},o}ve=Object(d.a)([Object(y.c)({models:{SettlementModel:x,OrderTimeModel:B,CouponModel:D,CouponPackageModel:F},controllers:{SettlementController:bt,PrivilegeController:void 0,CouponPackageController:de}})],ve);var Se=o(104),Pe=o(158),we=re.a.birthdayFree,Me=re.a.busyOrderWay,Te=re.a.deliveryFromZero,Oe=re.a.newProductPriority,xe=(xe=q.a,c()(Ae,xe),t()(Ae,[{key:"componentDidMount",value:function(){var e=this;this.EventBus.privilege=ge.a.on(v.f.selectOrderPrivilege,(function(t){return t===Oe&&e.settlementController.setState({scrollIntoView:"order-time-box"}),e.settlementController.editParams.defaultCheckIs=0,e.settlementController.edit({benefitNos:e.getEditByPrivilege(t)}),!1}))}},{key:"componentWillUnmount",value:function(){this.removeEvent("privilege")}},{key:"removeEvent",value:function(e){this.EventBus[e]&&this.EventBus[e].remove()}},{key:"fetchZeroPrivilege",value:function(){var e,t=this;return new Promise((e=s()(i.a.mark((function e(o){var a,n;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=void 0===(a=((a=(a=t.props.shoppingBagStore).shop)||{}).region_code)?"":a,e.next=5,Object(Q.J)({region:a});case 5:return n=(a=e.sent).code,t.settlementModel.zeroPrivilege=Boolean(a.data&&0===n),e.next=11,t.sleep();case 11:o(!0);case 12:case"end":return e.stop()}}),e,t)}))),function(t){return e.apply(this,arguments)}))}},{key:"getEditByPrivilege",value:function(e){var t=this.settlementModel.zeroPrivilege,o=this.props.shoppingBagStore.isBusySpecialBenefit,a=[];return e&&a.push(e),o&&a.push(Me),t&&a.push(Te),a}}]),Ae);function Ae(){var e,t=this,o=(l()(this,Ae),u()(this,(Ae.__proto__||Object.getPrototypeOf(Ae)).apply(this,arguments)));return o.EventBus={},o.setState=function(e,t){o.privilegeModel.setState(e,t)},o.getUsePriority=function(){var e=!(!(t=(e=o.settlementModel.selectedBenefit||{}).benefitNo)||!e.priorityIs)&&-1!==[Oe,we].indexOf(t),t=0<o.couponController.selectedTeaCoupons.filter((function(e){return 4===e.type_num})).length;return e||t},o.getNewBenefit=(e=s()(i.a.mark((function e(a){var n,r,s,l,c,u,p,d,m,f,h,_,y,g,b,k,v,C,S,P,w;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=(n=o.settlementModel.state.data).products||[],r=void 0===(r=(s=((s=(l=o.props).user)||{}).memberExpInfo).level)?0:r,s=void 0!==(s=s.isExperience)&&s,l=(l=l.shoppingBagStore).shop,c=a===Oe,u=0<o.couponController.selectedTeaCoupons.length&&o.couponController.selectedTeaCoupons.some((function(e){return 4===e.type_num})),p=a===we,d=(m=o.orderTimeModel.state.orderMakeWaitInfo||{}).priority_order,m=void 0===(m=m.priority_cups)?0:m,3<(d=void 0===d?0:d)||5<m)return o.setState({isHasPriorityBenefit:!1,showNewTips:!1}),e.abrupt("return");e.next=13;break;case 13:if(c)return e.next=16,Object(Se.c)();e.next=28;break;case 16:if(f=((m=(d=e.sent).data)||{}).balance,0===parseInt(void 0===f?0:f))return o.setState({isHasPriorityBenefit:!1,showNewTips:!1}),e.abrupt("return");e.next=22;break;case 22:return e.next=24,Object(Q.Q)({shopId:l.id,makingQueueType:1});case 24:return _=(f=e.sent).data,0===(h=f.code)?(o.setState({isHasPriorityBenefit:!0,showNewTips:!0}),o.orderTimeModel.setState({priorityObj:_})):o.setState({isHasPriorityBenefit:!1,showNewTips:!1}),e.abrupt("return");case 28:if(u)return e.next=31,Object(Q.Q)({shopId:l.id,makingQueueType:1});e.next=35;break;case 31:return y=(h=e.sent).data,0===(_=h.code)?(o.setState({isHasPriorityBenefit:!0,showNewTips:!0}),o.orderTimeModel.setState({priorityObj:y})):o.setState({isHasPriorityBenefit:!1,showNewTips:!1}),e.abrupt("return");case 35:if(p){if(3<r)return e.next=39,Object(Q.Q)({shopId:l.id,makingQueueType:1});e.next=44}else e.next=46;break;case 39:v=(y=e.sent).data,0===y.code?(o.setState({isHasPriorityBenefit:!0,showNewTips:!0}),o.orderTimeModel.setState({priorityObj:v})):o.setState({isHasPriorityBenefit:!1,showNewTips:!1}),e.next=45;break;case 44:o.setState({isHasPriorityBenefit:!1,showNewTips:!1});case 45:return e.abrupt("return");case 46:if(s);else if(r<4)return o.setState({isHasPriorityBenefit:!1,showNewTips:!1}),e.abrupt("return");e.next=50;break;case 50:if((o.orderTimeModel.state.orderMakeWaitInfo.total_cups||0)<6)return o.setState({isHasPriorityBenefit:!1,showNewTips:!1}),e.abrupt("return");e.next=55;break;case 55:if(g=[],b=0,n.forEach((function(e){var t;3!==e.type&&!e.isPremade&&!e.supportReverseElection&&(b+=e.quantity,t=[1,2].includes(e.productTagType),e.isNewProduct||t)&&g.push(e)})),0===g.length||10<b||0===b)return o.setState({showNewTips:!1,isHasPriorityBenefit:!1}),e.abrupt("return");e.next=61;break;case 61:return e.next=63,Object(Se.c)();case 63:return k=e.sent,e.next=66,Object(Q.Q)({shopId:l.id,makingQueueType:1});case 66:C=k.data,w=(v=e.sent).code,S=v.data,0===(P=k.code)&&0===w&&(P=(C||{}).balance,0<(w=parseInt(void 0===P?0:P)))?(o.setState({showNewTips:!0,newBenefitLeftTimes:w,isHasPriorityBenefit:c}),o.orderTimeModel.setState({priorityObj:S})):o.setState({showNewTips:!1,newBenefitLeftTimes:0,isHasPriorityBenefit:!1});case 70:case"end":return e.stop()}}),e,t)}))),function(t){return e.apply(this,arguments)}),o.getMemberPrivilegeData=function(e){var t,n;e&&Array.isArray(e)&&(t=[],n=[],[5,2,3,1,4].forEach((function(o){e.forEach((function(e){var r=e.benefitNo,i=e.benefitName,s=re.b.find((function(e){return r===e.key}));if(s&&s.type===o){if(i=a()({},s,e,{name:i||s.name}),r===we){var l=[];switch(e.level){case 3:l.push("生日单品5折","5%");break;case 4:l.push("生日整单优先+赠饮1杯","10%","，赠饮优惠金额不超过35元");break;case 5:l.push("生日整单优先+整单优惠","15%","，黑卡贵宾整单优惠金额不超过50元")}i.detail=re.c.apply(void 0,[i.detail].concat(l))}(e.useIs?t:n).push(i)}}))})),o.settlementModel.memberPrivilegeList=[].concat(t,n))},o.getBusySpecialBenefit=s()(i.a.mark((function e(){var a,n,r,s,l,c,u;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(l=(a=o.props.shoppingBagStore).shop,r=a.isMainlandShop,s=a.shopIsClosingForNight,a=a.setBusySpecialBenefit,n=l.region_code,l=l.is_open&&l.is_enable,r&&!s&&l){e.next=6;break}return e.abrupt("return",!1);case 6:return e.next=8,Object(Pe.a)(n);case 8:return c=(s=(r=e.sent).data).state,c=(5===(l=s.level)||0===l||-1===l)&&!!c,u=0<s.balance,a(s),e.abrupt("return",c&&u);case 15:case"end":return e.stop()}}),e,t)}))),o.onPrivilegeClick=Object(_e.a)((function(){var e=(t=o.settlementModel).selectedBenefitNo,t=t.memberPrivilegeList;ye.b.getInstance().privilegeList=t,ye.b.getInstance().selectedBenefitNo=e,o.point("click","8.151.4.1"),f.a.navigateTo({url:v.u.memberPrivilege})}),200),o}xe=Object(d.a)([Object(y.c)({models:{SettlementModel:x,OrderTimeModel:B,PrivilegeModel:j},controllers:{SettlementController:bt,CouponController:ve}})],xe);var Be=o(10),Ie=o(38),je=(je=q.a,c()(Ne,je),Ne);function Ne(){var e,t,o=this,a=(l()(this,Ne),u()(this,(Ne.__proto__||Object.getPrototypeOf(Ne)).apply(this,arguments)));return a.setState=function(e,t){a.orderTimeModel.setState(e,t)},a.onOrderTimeInfoClick=function(){a.setState({estimateInfoModalVisible:!0})},a.onEstimateInfoModalClose=function(){a.setState({estimateInfoModalVisible:!1})},a.getEstimateInfoContent=function(){var e=a.orderTimeModel.state.orderMakeWaitInfo,t=(r=Be.a.getLang("","settlement")).sett_est_info_1,o=r.sett_est_info_2,n=r.sett_est_info_3,r=r.sett_est_info_4,i=(e=e.priority_cups,13<=(i=(new Date).getHours())&&i<18);return a.privilegeController.getUsePriority()?e?n:r:i?t:o},a.getOrderMakeAndWait=(e=s()(i.a.mark((function e(t){var n,r,s,l,c,u;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,c=void 0===(c=((c=(l=(l=a.props||{}).shoppingBagStore).shop)||{}).id)?0:c,u="",(l=l.takeoutAddress)&&(r=l.longitude,l=l.latitude,u=r?r+","+l:""),n=function(e){var t,o=void 0===(o=e.materials)?[]:o,a=e.quantity;return{sku_id:e.skuId,attribute_values_id:(t=void 0===(t=e.feeds)?[]:t).map((function(e){return e.productId})),material_id:o.map((function(e){return Number(e.id)})),quantity:a}},r=a.settlementModel.bagHasJoinQueueProduct,s=[],t.forEach((function(e){switch(e.type){case 0:case 6:e.isJoinQueue&&s.push(n(e));break;case 3:e.comboMealPositions.forEach((function(t){t.productList.forEach((function(t){t.isJoinQueue&&((t=n(t)).quantity*=e.quantity,s.push(t))}))}))}})),e.next=11,Object(Q.R)({shop_id:c,location:u,pre_made:!r,skus:s});case 11:if(u=(l=e.sent).data,0===(c=l.code)&&u)return a.orderTimeModel.setState({orderMakeWaitInfo:u,orderMakeWaitLoaded:!1}),e.abrupt("return");e.next=17;break;case 17:a.orderTimeModel.setState({orderMakeWaitLoaded:!1}),e.next=24;break;case 20:e.prev=20,e.t0=e.catch(0),a.orderTimeModel.setState({orderMakeWaitLoaded:!1}),Ie.a.pointScriptError({error:e.t0,page:"src/pages/index/cloud_settlement/index.tsx"});case 24:case"end":return e.stop()}}),e,o,[[0,20]])}))),function(t){return e.apply(this,arguments)}),a.getTheDeliveryTime=(t=s()(i.a.mark((function e(t){var n,r,s,l,c;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s=void 0===(s=((s=(s=a.props||{}).shoppingBagStore.shop)||{}).id)?0:s,l="",t&&(r=t.latitude,l=(n=t.longitude)?n+","+r:""),e.prev=4,e.next=7,Object(Q.G)({shop_id:s,location:l});case 7:if(s=(r=(n=e.sent)||{}).code,c=void 0===(c=r.data)?{}:c,0===(l=void 0===s?-1:s))return a.orderTimeModel.setState({takeawayMin:c=void 0===(c=c.mins)?0:c}),e.abrupt("return");e.next=13;break;case 13:a.orderTimeModel.setState({takeawayMin:"0"}),e.next=19;break;case 16:e.prev=16,e.t0=e.catch(4),Ie.a.pointScriptError({error:e.t0,page:"src/pages/index/cloud_settlement/index.tsx"});case 19:case"end":return e.stop()}}),e,o,[[4,16]])}))),function(e){return t.apply(this,arguments)}),a}je=Object(d.a)([Object(y.c)({models:{SettlementModel:x,OrderTimeModel:B},controllers:{PrivilegeController:xe}})],je);var De=o(41),Ee=o(101),Fe=(Fe=q.a,c()($e,Fe),$e);function $e(){var e,t,o=this,a=(l()(this,$e),u()(this,($e.__proto__||Object.getPrototypeOf($e)).apply(this,arguments)));return a.onTakeawayChange=(e=s()(i.a.mark((function e(t){var n,r,s=t.address,l=t.takeawayData;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=void 0===(r=a.settlementModel.state.data.products)?[]:r,(n=Boolean(s))&&a.orderTimeController.getOrderMakeAndWait(r),a.couponPackageController.setState({couponPackageSelected:!1}),delete a.settlementController.editParams.couponPackageInfo,r={takeFoodType:n?1:0,isTakeaway:n,rideDistance:l&&l.distance},s&&s.id&&(r.addressId=s.id),e.next=10,a.settlementController.computedEdit(r);case 10:a.couponPackageController.fetchCouponPackage().then((function(){a.paymentBoxController.updateView()}));case 11:case"end":return e.stop()}}),e,o)}))),function(t){return e.apply(this,arguments)}),a.setState=function(e,t){a.tabsModel.setState(e,t)},a.onHeyteaTakeSelectClick=function(e){var t,o=a.tabsModel.state.selectMode,n=a.props.shoppingBagStore.shop;e!==o&&(be.a.script("init onHeyteaTakeSelectClick","sett/takeaway",{mode:e}),n=(o=n||{}).support_takeaway,t=o.takeaway_status,n?o.only_takeaway&&e===k.c.STORE?f.a.showToast({title:a.i18n("settlement","sett_toast_only_out"),icon:"none"}):t?(a.onSelectMode(e),a.point("click",n=e===k.c.STORE?"8.169.2.1":"8.169.2.3"),a.point("click","1.12.2.1",{type:e})):e===k.c.TAKEOUT&&f.a.showToast({title:a.i18n("settlement","sett_toast_cut_store"),icon:"none"}):e===k.c.TAKEOUT&&f.a.showToast({title:a.i18n("settlement","sett_toast_un_out"),icon:"none"}))},a.onSelectMode=(t=s()(i.a.mark((function e(t){var n,r,s,l,c,u,p,d;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=(l=a.settlementModel.state).selectPack,r=void 0===(l=l.data.products)?[]:l,s=(l=a.tabsModel.state).heyteaAddress,c=(p=a.props.shoppingBagStore).setTakeoutAddress,u=p.setIsSelectPackingFee,p=p.shop,t===(l=l.selectMode))return e.abrupt("return");e.next=5;break;case 5:e.t0=t,e.next=e.t0===k.c.STORE?8:e.t0===k.c.TAKEOUT?12:17;break;case 8:return u(1===n[k.c.STORE]),c(null),a.closeCustomBubble(".bubble-line-view"),e.abrupt("break",17);case 12:if(s){e.next=15;break}return f.a.navigateTo({url:v.u.shoppingAddress+"?mode=tea&isShowUselessAddress=1&shopId="+p.id}),e.abrupt("return");case 15:return c(s),e.abrupt("break",17);case 17:a.orderTimeController.setState({orderMakeWaitLoaded:!0}),(d=[k.c.TAKEOUT,k.c.STORE].includes(t)?t:k.c.STORE)!==l&&a.settlementController.onSelectModeChange(d),a.setState({selectMode:d},(function(){t===k.c.STORE&&a.orderTimeController.getOrderMakeAndWait(r)}));case 21:case"end":return e.stop()}}),e,o)}))),function(e){return t.apply(this,arguments)}),a.onChooseTakeawayAddress=function(e){var t;if(e.malladdress)return t=e.malladdress,a.setState({mallAddress:e},(function(){var e;t&&t.latitude&&a.settlementController.computedEdit({mallAddressId:void 0===(e=t.id)?null:e}).then((function(){a.checkMallProductsStrategy()}))})),!1;a.tabsModel.isTakeawayMode()||a.settlementController.onSelectModeChange(k.c.TAKEOUT),be.a.script("onChooseTakeawayAddress","sett/takeaway",{heyteaAddress:e}),a.setState({heyteaAddress:e,selectMode:k.c.TAKEOUT})},a.checkMallProductsStrategy=s()(i.a.mark((function e(){var t,n,r,s,l;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=a.tabsModel.state.mallAddress,(t=void 0===(n=((n=a.settlementModel.state.data)||{}).mallProducts)?[]:n).length&&r)return n={spuList:t.map((function(e){return e.productNo})),lat:Number(r.latitude),lng:Number(r.longitude)},e.next=7,Object(Ee.a)(n);e.next=9;break;case 7:0===(r=e.sent).code&&r.data&&(s=[],l=[],r.data.forEach((function(e){var o,a=t.find((function(t){return t.productNo===e.itemNo}));a&&(e.areaStatus||s.push({thumbnail:a.productImageUrl,name:a.productName,limitSaleNum:0,canSaleNum:0,quantity:a.quantity}),null!==e.limitSaleNum)&&null!==e.saleNum&&((o=e.limitSaleNum-e.saleNum)<=0||o<a.quantity)&&l.push({thumbnail:a.productImageUrl,name:a.productName,limitSaleNum:e.limitSaleNum,canSaleNum:o,quantity:a.quantity})})),a.settlementController.setState({isMallAreaModalVisible:!!s.length,mallAreaList:s,isMallLimitModalVisible:!!l.length,mallLimitList:l}));case 9:case"end":return e.stop()}}),e,o)}))),a.showBubbleTip=function(){var e,t,o=(r=a.props.shoppingBagStore).takeoutAddress,n=r.takeawayData,r=r.isAutoMatchAddress,i=!!a.tabsModel.noviceGuideCallBack;o&&n&&r&&!i&&(t=(e=n.status)===De.a.hasLocationOneAddressCanBeDelivey?"已自动为您匹配收货地址，请确认":e===De.a.hasLocationManyAddressCanBeDelivey?"附近有多个可配送地址，已为您匹配最近地址":"",setTimeout((function(){a.setState({takeawayBubble:!!t}),t&&a.showCustomBubble({scope:a.$context.getScope(),selectId:".bubble-line-view",content:t,displayMode:"bottom",zIndex:1e4,fontColor:"#FEFFFA",background:"rgba(0, 0, 0, 0.7)",shadow:!1,contentDeviationLeft:-40,borderRadius:4,deviationTop:0,suffixIcon:"white-close",alignContent:"left",position:"absolute",duration:15e3,onMaskClick:function(){a.closeCustomBubble(".bubble-line-view","cloudSettlementBubble")},onBubbleClose:function(){a.setState({takeawayBubble:!1})}},"cloudSettlementBubble")}),1e3)),o&&n&&a.point("show","8.208.2.1",{is_auto_fill:r&&!o.isDefectInfo?1:0,novice_guidance:i?1:0,has_address_info:o.isDefectInfo?0:1})},a.showTakeawayNoviceGuide=function(){return new Promise((function(e){Object(m.getStorageSync)(v.r.takeawayNoviceGuide)?e():(a.tabsModel.noviceGuideCallBack=e,Object(C.c)(v.r.takeawayNoviceGuide,"1"),a.setState({takeawayNoviceGuideModal:!0}))}))},a.closeTakeawayNoviceGuide=function(){a.setState({takeawayNoviceGuideModal:!1}),a.tabsModel.noviceGuideCallBack&&a.tabsModel.noviceGuideCallBack()},a.initMallAddress=function(){return new Promise((function(e){var t=a.props.shoppingBagStore.departmentAddress;t?a.setState({mallAddress:t},(function(){e()})):Object(Ee.c)().then((function(t){a.setState({mallAddress:t.data},(function(){e()}))}))}))},a.initMode=function(){var e=a.props.shoppingBagStore.takeoutAddress;e&&(a.setState({selectMode:k.c.TAKEOUT,heyteaAddress:e}),be.a.script("init takeaway","sett/takeaway",{heyteaAddress:e}))},a}Fe=Object(d.a)([Object(y.c)({models:{SettlementModel:x,TabsModel:T},controllers:{SettlementController:bt,OrderTimeController:je,CouponPackageController:de,PaymentBoxController:J}})],Fe);var Le=(Le=q.a,c()(ze,Le),ze);function ze(){l()(this,ze);var e=u()(this,(ze.__proto__||Object.getPrototypeOf(ze)).apply(this,arguments));return e.eventBus=[],e.reactions=[],e.bindEventHandle=function(){e.clearEvents(),e.eventBus=[ge.a.on(v.f.heyteaRemark,(function(t){return e.props.shoppingBagStore.againOrderRemarks=null,e.settlementController.changeRemark(t),!1})),ge.a.on(v.f.takeawayAddress,(function(t){return e.tabsController.onChooseTakeawayAddress(t),!1})),ge.a.on(v.f.openPremuimSuccess,(function(){return e.paymentBoxModel.setAdvBanner(null),e.paymentBoxModel.updateModel({advBanner:null}),e.couponController.fetchTeaUsableCoupons(),e.settlementController.edit(),!1})),ge.a.on(v.f.cupSticker,(function(){return e.settlementController.onChangeCupSticker(),!1}))]},e.bindReactionHandle=function(){var t=e.props.shoppingBagStore,o=t.againOrderRemarks;e.clearReaction(),e.reactions=[],o&&o.remarks&&e.reactions.push(Object(P.reaction)((function(){return t.againOrderRemarks}),(function(t){!t&&e.settlementController.isAutoRemark&&e.settlementController.changeRemark("")}))),e.reactions.push(Object(P.reaction)((function(){return{address:t.takeoutAddress,takeawayData:t.takeawayData}}),e.tabsController.onTakeawayChange,{delay:100}))},e.clearEvents=function(){e.eventBus.forEach((function(e){e&&e.remove()}))},e.clearReaction=function(){e.reactions.forEach((function(e){e&&e()}))},e.componentWillUnmount=function(){e.clearEvents(),e.clearReaction()},e}Le=Object(d.a)([Object(y.c)({models:{SettlementModel:x,OrderTimeModel:B,CouponModel:D,CouponPackageModel:F,PaymentBoxModel:U},controllers:{SettlementController:bt,PrivilegeController:xe,CouponPackageController:de,TabsController:Fe,CouponController:ve}})],Le);var Re=o(118),We=(We=q.a,c()(Ue,We),t()(Ue,[{key:"onOrderSubmitShowcasePointParams",value:function(e){var t=this.settlementModel.state.data.products,o=[];return(void 0===t?[]:t).forEach((function(e){var t,a;0===e.type&&(t=e.categoryId,a=e.showcaseCount)&&o.push({catid:t,goodsid:e.productId,sku_no:e.skuNo,skunum:a})})),o.length?{type:"click",eventId:1===this.showcaseListNum?"8.162.4.5":"8.162.4.3",data:{spell_list:!1,sku_list:o,order_no:e}}:void 0}}]),Ue);function Ue(){var e,t=this,o=(l()(this,Ue),u()(this,(Ue.__proto__||Object.getPrototypeOf(Ue)).apply(this,arguments)));return o.setState=function(e,t){o.showcaseModel.setState(e,t)},o.onShowcaseChange=(e=s()(i.a.mark((function e(a,n){var r;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a.pmsData=o.props.pmsActivity.getPmsData(Re.a.SETTLEMENT_ADD),a.isFromShowcase=!0,e.next=4,o.settlementController.computedEdit(a);case 4:(r=e.sent)&&0===r.code&&r.data?n&&n(r.data):(n({errCode:r.code}),o.showToast(r&&r.msg||"活动太火爆,稍后重试"));case 6:case"end":return e.stop()}}),e,t)}))),function(t,o){return e.apply(this,arguments)}),o.getList=function(e){o.showcaseListNum=e,o.setState({showcaseFetched:!0})},o}We=Object(d.a)([Object(y.c)({models:{SettlementModel:x,ShowcaseModel:L},controllers:{SettlementController:bt}})],We);var Ge=(Ge=q.a,c()(He,Ge),He);function He(){l()(this,He);var e=u()(this,(He.__proto__||Object.getPrototypeOf(He)).apply(this,arguments));return e.onPackingConfirm=function(t){e.packagingBagModel.setState({selectPackageBagIndex:t,selectPackStatus:e.packagingBagModel.state.packageBagList[t]?k.a.Need:k.a.NeedLess},(function(){e.settlementController.editParams.chooseBoxType=e.packagingBagModel.selectBagType,e.settlementController.edit()})),e.settlementModel.setData({isPackingModalShow:!1})},e}Ge=Object(d.a)([Object(y.c)({models:{SettlementModel:x,OrderTimeModel:B,CouponModel:D,CouponPackageModel:F,PackagingBagModel:b},controllers:{SettlementController:bt,PrivilegeController:xe,CouponPackageController:de,TabsController:Fe}})],Ge);var qe,Ve,Je=o(12),Ye=((st=qe=qe||{})[st.IDLE=-1]="IDLE",st[st.SUCCESS=0]="SUCCESS",st[st.CANCEL=1]="CANCEL",st[st.DEFAULT_ERR=500]="DEFAULT_ERR",(st=Ve=Ve||{})[st.ZERO=0]="ZERO",st[st.AIR=1]="AIR",st[st.WALLET=2]="WALLET",st[st.WEAPP=3]="WEAPP",st[st.ALIPAY=4]="ALIPAY",st[st.NONE=5]="NONE",o(58)),Qe=o(109),Ke=o(85),Xe=o(97),Ze=o(52),et=o(73),tt=o(47),ot=o(86),at=o(40),nt=o(42),rt=o(156),it=re.a.busyOrderWay,st=(st=q.a,c()(lt,st),t()(lt,[{key:"orderSubmitSuccessPoint",value:function(){var e=(t=this.settlementModel.state.data).products,t=void 0===(t=t.mallProducts)?[]:t,o=this.tabsModel.state.heyteaAddress,a=[],n=function e(t){var o;0===t.type?a.push({catid:o=t.categoryId,goodsid:t.productId,sku_no:t.skuNo,skunum:t.quantity}):3===t.type?(void 0===(o=t.comboMealPositions)?[]:o).forEach((function(t){return(void 0===(t=t.productList)?[]:t).forEach(e)})):4===t.type&&a.push({goodsid:o=t.id,catid:t.categoryId,skunum:t.quantity,sku_no:t.productNo})};(e=void 0===e?[]:e).forEach(n),t.forEach(n),n=t.length?e.length?"store_mall":"mall":"store",this.point("click","8.154.4.1",{sku_list:a,sku_type:n,dine_in:{store:o?"takeaway":"self",mall:"mall",store_mall:o?"store_takeaway_mall":"store_self_mall"}[n],spell_list:!1})}}]),lt);function lt(){var e,t,o,n,c,d,m=this,h=(l()(this,lt),u()(this,(lt.__proto__||Object.getPrototypeOf(lt)).apply(this,arguments)));return h.isPayClicked=!1,h.isOpenedAuth=!1,h.payReportData={},h.handlePayResulting=!1,h.setState=function(e,t){h.payModel.setState(e,t)},h.onPayClick=Object(_e.a)(s()(i.a.mark((function e(){var t,o,a,n;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t=h.settlementModel.unPay,be.a.script("支付按钮点击","",{isPaying:o=h.payModel.state.isPaying,isRequestEdit:h.settlementController.isRequestEdit,handlePayResulting:h.handlePayResulting}),o)return e.abrupt("return");e.next=5;break;case 5:if(h.settlementController.isRequestEdit||h.handlePayResulting)return e.abrupt("return");e.next=7;break;case 7:if(t)return f.a.switchTab({url:v.u.menu}),e.abrupt("return");e.next=10;break;case 10:if(h.checkPayFormOk()){e.next=13;break}return be.a.script("checkPayFormOk is false","",{address:h.tabsModel.state.heyteaAddress,address2:h.props.shoppingBagStore.takeoutAddress}),e.abrupt("return");case 13:if(h.isPayClicked=!0,h.settlementController.setState({isPackingModalShow:!1}),h.couponPackageController.cpPoint("8.205.3.8"),h.couponPackageController.cpPoint("8.300.1.4"),h.checkOpenAuthCondition("front"))return e.next=20,h.openSubAuth();e.next=20;break;case 20:return e.next=22,h.checkPayOptional();case 22:return h.setState({isPaying:!0}),e.next=25,h.checkPayConfirm();case 25:if(e.sent){e.next=29;break}return h.setState({isPaying:!1}),e.abrupt("return");case 29:return e.next=31,h.startPay();case 31:a=(o=e.sent).payResult,n=o.payAmount,h.setState({isPaying:!1}),h.handleCallPayResult(a,n);case 35:case"end":return e.stop()}}),e,m)}))),500),h.checkPayFormOk=function(){var e,t=p()(lt.prototype.__proto__||Object.getPrototypeOf(lt.prototype),"i18n",h).call(h,"index","sett_null_address_toast"),o=h.settlementModel.isTakeaway,a=(n=h.tabsModel.state).mallAddress,n=n.heyteaAddress,r=(l=h.props.shoppingBagStore).takeoutAddress,i=h.props.user.isGuest,s=void 0===(s=((s=h.settlementModel.state.data)||{}).mallProducts)?[]:s,l=0!==(void 0===(l=(l.takeawayData||{}).addressList)?[]:l).length;return o&&!r?(p()(lt.prototype.__proto__||Object.getPrototypeOf(lt.prototype),"showToast",h).call(h,t),!1):(o&&r&&r.isDefectInfo&&be.a.script("takeoutAddress is isDefectInfo","/settlement/pay",{takeoutAddress:r,heyteaAddress:n}),n&&n.isDefectInfo?(e=l||i?v.u.shoppingAddress+"?isShowUselessAddress=1":v.u.insertAddress,Je.a.showHeyTeaModal({title:`请${l?"选择":"填写"}收货地址`,content:"",cancelText:"取消",confirmText:`去${l?"选择":"填写"}地址`,onConfirmPress:function(){f.a.navigateTo({url:e})}}),!1):!(s.length&&!a&&(Je.a.showModal({title:"您还没有添加百货商品收货地址，请点击添加",content:"",confirmText:"添加",confirmColor:"#DBA871",cancelText:"暂不添加",cancelColor:"#343434",onConfirmPress(){f.a.navigateTo({url:v.u.shoppingAddress+"?isShowUselessAddress=1&mallShowAddress=true"})}}),1)))},h.openSubAuth=function(){var e=h.settlementModel.state.data;return new Promise((function(t){var o,a,n;h.isOpenedAuth?t(!0):(o=(a=e||{}).isTakeaway,n=function(e){var t=[],o=Object.keys(e);return Object.values(e).forEach((function(e,a){"accept"===e&&t.push(o[a])})),t},(void 0===(a=a.products)?[]:a).length?(h.isOpenedAuth=!0,Object(Ze.f)(o?3:2,{type:"complete",func:function(e){Object(et.d)({templateId:n(e)}),t(!0)}})):t(!1))}))},h.checkOpenAuthCondition=function(e){var t=h.settlementModel.realTotalPrice;return"S"!==h.settlementModel.orderType&&(0===t&&"front"===e||0!==t&&"back"===e)},h.checkPayOptional=s()(i.a.mark((function e(){return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,h.settlementController.showTablewareConfirmModal();case 2:case"end":return e.stop()}}),e,m)}))),h.checkPayConfirm=s()(i.a.mark((function e(){var t,o,a;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,h.settlementController.checkShopConfirmModal();case 2:if(e.sent){e.next=4;break}return e.abrupt("return",!1);case 4:return e.next=6,h.settlementController.checkAirportShopConfirmAlert();case 6:if(e.sent){e.next=8;break}return e.abrupt("return",!1);case 8:return e.next=10,h.settlementController.checkHighTrainShopConfirmAlert();case 10:if(e.sent){e.next=12;break}return e.abrupt("return",!1);case 12:if(a=h.settlementController.calculateGiftCardPayment(),t=h.settlementController.calculateWalletPayment(),o=h.settlementModel.state.isWalletPasswordFree,0<Number(a)&&!t||t&&o)return a=Boolean(t)&&o,e.next=19,h.settlementController.showBalanceConfirmModal(a);e.next=21;break;case 19:if(e.sent){e.next=21;break}return e.abrupt("return",!1);case 21:return e.next=23,h.settlementController.checkMallOverAreaModal();case 23:return e.abrupt("return",e.sent);case 24:case"end":return e.stop()}}),e,m)}))),h.startPay=s()(i.a.mark((function e(){var t,o,a,n,r;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t={code:qe.DEFAULT_ERR,type:Ve.NONE,msg:"支付失败"},o={code:-1,amount:0},Je.a.showLoading({title:"支付中..."}),e.next=5,h.orderSubmit();case 5:if(a=e.sent){if(t.submitCode=a.code,t.submitData=a.data,0===a.code&&a.data)return e.next=12,h.orderPrepay(a.data);e.next=36}else e.next=37;break;case 12:if(be.a.script("预支付结果","",{submitParam:a.data,prepayRes:n=e.sent}),0===(h.payReportData.prepayRes=n).code&&n.data)return e.next=18,h.callPay(n.data);e.next=25;break;case 18:t=e.sent,o.code=0,o.amount=n.data[0].amount,!t.code&&n.data.find((function(e){return"JSAPI"===e.payType}))&&((r=ie.a.getInstance().wxPaySuccessOrders||[]).push(a.data.order_no),ie.a.getInstance().wxPaySuccessOrders=r,be.a.script("push wxpay success","/wxstatus",{wxPaySuccessOrders:r})),e.next=31;break;case 25:if(t.msg=n.msg||n.message,500001===n.code)return r=function(){return new Promise((function(e){setTimeout((function(){e(void 0)}),3e3)}))},f.a.showToast({title:"该门店支付异常，您可更换渠道或选择其他门店下单",icon:"none",duration:3e3}),e.next=31,r();e.next=31;break;case 31:return e.next=33,h.onOrderSubmitSuccess(a.data,t);case 33:h.settlementController.sleep().then((function(){h.paySuccessPoint(t,o)})),e.next=37;break;case 36:t.msg=a.msg||a.message;case 37:return a&&a.data&&(t.orderNo=a.data.order_no,t.orderId=a.data.order_id,t.orderType=a.data.orderType),Je.a.hideLoading(),e.abrupt("return",{payResult:t,payAmount:o});case 40:case"end":return e.stop()}}),e,m)}))),h.onOrderSubmitSuccess=(e=s()(i.a.mark((function e(t,o){var a,n,r,s,l;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=h.props.pmsActivity,n=t.order_id,s=h.settlementModel.orderType,l=h.showcaseController.onOrderSubmitShowcasePointParams(r=t.order_no),h.orderSubmitSuccessPoint(),rt.a.clearMenuCache(nt.a.PersonSelf),rt.a.clearMenuCache(nt.a.PersonTakeaway),1===rt.a.menuGrayStatus&&(rt.a.menuGrayStatus=-1,ie.a.getInstance().events.trigger(v.f.refreshMenu)),h.settlementController.postCleanShoppingCart(),a.onCreateOrderSuccess(),e.next=12,Object(C.c)(v.r.makeOrderInfo,{type:o.type,orderId:n,orderNo:r,isPaySuccess:0===o.code||!1,orderType:s,showcaseExposureData:l,isTakeaway:h.settlementModel.isTakeaway,menuType:"normal"});case 12:case"end":return e.stop()}}),e,m)}))),function(t,o){return e.apply(this,arguments)}),h.orderSubmit=s()(i.a.mark((function e(){var t,o,a,n,s,l,c,u,p,d,f,_,y,g,b,k,v,C,P,w,M,T,O,x,A,B,I,j,N,D,E,F,$,L,z,R,W,U,G;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,t=h.settlementController.editParams.couponPackageInfo,o=h.settlementModel.mallRemarks,a=(s=h.settlementModel.state).data,R=s.heyTeaRemark,z=void 0===(z=s.phone)?"":z,n=s.choosedOpenPaidMember,s=s.paidMemberRecommendData,l=h.couponPackageModel.state.couponPackage,c=(u=h.tabsModel.state).mallAddress,G=(G=(d=h.props).shoppingBagStore).isBusySpecialBenefit,p=(d=d.user.userLocation).longitude,d=d.latitude,L=void 0===(L=(B=(u=u.heyteaAddress)||{}).phone)?"":L,B=void 0===(B=B.id)?0:B,U=void 0===(U=a.products)?[]:U,f=void 0===(f=a.couponIds)?[]:f,_=void 0===(_=a.mallCoupons)?[]:_,W=a.goCartProductsPrice,x=void 0===(x=a.boxPrice)?0:x,y=a.isTakeaway,A=a.shopId,O=a.isChooseBox,g=a.dineTakeType,b=a.dineTakeoutSwitch,k=a.orderTotalFee,v=((v=a.takeawayDeliveryFee)||{}).deliveryPrice,C=h.props.pmsActivity.getPmsData,j=($=($=h.orderTimeModel.state.orderMakeWaitInfo)||{}).takeaway_mins,I=$.mins,N=void 0===(N=$.expect_cups)?0:N,D=$.total_orders,E=$.efficiency,F=$.efficiency_time,$=$.shop_limit_time,P={},w=((w=a.userRights)||{}).benefitItemMap,w=(w=Object.values(w||{})).map((function(e){var t={benefit_no:t=e.benefitNo};return(e=e.percentAmount)&&(t.discount_fee=e),t})),M=[],T=[],G&&w.every((function(e){return e.benefit_no!==it}))&&w.push({benefit_no:it}),O=O&&x||0,a&&a.products.length&&(P.heyteaOrder={client:1,include:"items",shop_id:A,address_id:B,spell_unique_id:void 0,predict_time:y?I:j,predict_cups:N||0,predict_orders:D||0,efficiency:E||0,efficiency_time:F||0,shop_limit_time:$||0,pickup_time_period:"",period_id:null,phone:y?L:String(z),remarks:R,is_takeaway:y?1:0,box_fee:O,total_fee:Object(S.c)(W,O),products:U.filter((function(e){return 0===e.type||6===e.type})).map((function(e){var t=e.materials,o=e.feeds,a=Object(he.c)(e,h.settlementModel.cupSticker);return{quantity:e.quantity,sku_id:e.skuId,attribute_ids:[],material_ids:(t||[]).map((function(e){return e.id})),bind:(o||[]).map((function(e){return{quantity:e.quantity,sku_id:e.skuId}})),uuid:e.uuid,join_time:e.sort,user_infos:a,activity_no:void 0,ruleNo:e.ruleNo?e.ruleNo.split(",")[0]:void 0,addItemLabel:e.ruleNo?e.ruleNo.split(",")[2]:void 0}})),set_products:[],combos:U.filter((function(e){return 3===e.type})).map((function(e){var t=e;return{uuid:t.uuid,comboProductId:t.productId,comboSkuId:t.skuId,quantity:t.quantity,itemList:t.comboMealPositions.reduce((function(e,o){var a=o.productList.map((function(e){var a=e.materials,n=e.feeds,r=Object(he.b)(o.no,e.itemId,h.settlementModel.cupSticker,e.quantity*t.quantity);return{quantity:e.quantity,sku_id:e.skuId,attribute_ids:[],material_ids:(a||[]).map((function(e){return e.id})),bind:(n||[]).map((function(e){return{quantity:e.quantity,sku_id:e.skuId}})),user_infos:r,uuid:e.uniqueNo,ruleNo:e.ruleNo,comboSlotNo:o.no}}));return e.concat(a)}),[]),promoNo:void 0,spell_users:[]}})),shop_business_is:G?1:0,user_rights:w,moYuActivity:void 0,moYuRewardNo:void 0,coupon_library_id:f.join(",")||void 0,orderTotalFee:k},(x=C(Re.a.SETTLEMENT_PAY))[10041002].isUseMemberPlusPrivilege=h.settlementController.isUseJinxi,P.heyteaOrder.pmsData=x,p&&(P.heyteaOrder.location=p+","+d),y&&(P.heyteaOrder.deliveryFee=v,P.heyteaOrder.address_id=u?u.id:""),(A=ye.b.getInstance().makingOrder)&&A.commentDisplayIds&&(P.heyteaOrder.commentDisplayIds=String(A.commentDisplayIds)),b)&&(P.heyteaOrder.packInfo=y?null:{eat_method:0===Number(g)?"IN-HOUSE":"TAKE-OUT",pack_method:0===Number(g)?null:1===Number(g)?"NONE":2===Number(g)?"THERMOS_BAG":"PAPER_BAG",box_fee:O}),a&&a.mallProducts.length&&(B=Object(Ye.a)().scene,P.shoppingMallOrder={orderTotalFee:k,scene:B,addressId:j=void 0===(I=(c||{}).id)?0:I,client:1,coupon:_.map((function(e){return{couponName:e.couponName,couponNo:e.couponNo}})),items:a.mallProducts.map((function(e){return{activities:[],itemNo:e.productNo,productPrice:e.price,quantity:e.quantity,uuid:e.uuid,skuId:e.skuId}})),remark:o,shippingFee:a.mallDeliveryPrice,totalFee:a.mallCartPrice,preOrderNo:void 0},a.mallProducts.forEach((function(e){T.push({uuid:e.uuid,quantity:e.quantity})}))),l&&t&&a.couponPackageNo&&(D=(N=l.recommendData).price,E=N.productId,F=void 0===(F=N.skus)?[]:F,$=r()(F,1),z=(L=$[0]).id,P.virtualGoods={coupon_package_no:(U=void 0===(W=(R=h.settlementController.editParams.couponPackageInfo||{}).couponNo)?[]:W).join(","),total_fee:+D,virtual_item_type:2,virtual_order_item_list:[{product_id:E,sku_id:z,quantity:1}]}),n&&s&&(P.virtualGoods={coupon_no_list:s.selectedCoupons.map((function(e){return e.couponNo})),total_fee:+s.plusPrice,virtual_item_type:5,virtual_order_item_list:[{product_id:s.productId,quantity:1,sku_id:s.skuId}]}),P.heyteaOrder||P.shoppingMallOrder){e.next=27;break}return e.abrupt("return",void 0);case 27:return h.settlementController.cleanData={goItems:M,mallItems:T,shopId:P.heyteaOrder?P.heyteaOrder.shop_id:-1},h.submitReportParams(),e.next=31,Object(Q.Ib)(P);case 31:return be.a.script("生单结果","",{submitParam:P,reuslt:G=e.sent}),e.abrupt("return",G);case 36:e.prev=36,e.t0=e.catch(0),be.a.script(e.t0,"src/pages/index/cloud_settlement/submit");case 40:case"end":return e.stop()}}),e,m,[[0,36]])}))),h.submitReportParams=function(){try{h.payReportData.submitState={state:JSON.stringify(h.settlementModel.state),editParams:JSON.stringify(h.settlementController.editParams),cupData:h.settlementModel.cupSticker,couponType:h.couponController.couponType,settlementPending:h.settlementController.settlementPending,selectedMallCoupons:h.couponController.selectedMallCoupons,selectedTeaCoupons:h.couponController.selectedTeaCoupons.map((function(e){return e.id})).join(","),zeroPrivilege:h.settlementModel.zeroPrivilege,showcaseListNum:h.showcaseController.showcaseListNum,selectedPackingRes:h.settlementController.selectedPackingRes,region:h.settlementModel.region,mallRemarks:h.settlementModel.mallRemarks,isGiftWalletSelected:h.settlementModel.isGiftWalletSelected,memberPrivilegeList:JSON.stringify(h.settlementModel.memberPrivilegeList.map((function(e){return{benefitNo:e.benefitNo,checkedIs:e.checkedIs,useIs:e.useIs}})))}}catch(e){}},h.orderPrepay=(t=s()(i.a.mark((function e(t){var o,a,n,r;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return o=h.props.shoppingBagStore.shop,r=(n=(n=((n=h.settlementModel.state.giftWalletBalance)||{}).cashStorage)||{}).accountState,n=void 0===(n=n.balance)?0:n,n={orderNo:t.order_no,selectWallet:a=h.settlementModel.isGiftWalletSelected,hasWallet:r=0===r&&0<n},a&&(n.trade_type="CENTER"),(Object(v.l)(o.city_code)||Object(v.o)(o.country_code)||Object(v.i)(o.city_code))&&(n.trade_type="IPAY"),r=["3154","1224","3374"],(Object(v.k)(o.country_code)||r.includes(String(o.id||"")))&&(n.paymentSchema="WX",n.trade_type="GOALLPAY",n.tradeFrom="APPLET"),e.next=13,Object(Q.Pb)(n);case 13:return e.abrupt("return",e.sent);case 14:case"end":return e.stop()}}),e,m)}))),function(e){return t.apply(this,arguments)}),h.walletPaymentOrder=function(e){var t,o=h.settlementModel.state.isWalletPasswordFree;return new Promise((t=s()(i.a.mark((function t(a){var n,r,s,l;return i.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=0,r=h.props.user.userInfo.user_main_id){t.next=7;break}return t.next=6,Object(tt.p)();case 6:n=t.sent.data.id;case 7:return t.next=9,Object(Q.Ub)({paymentChannel:"HEYTEA_ONLINE",tradeNo:String(e),userId:n,freePasswordSwitch:o});case 9:l=(r=t.sent).msg,0!==(s=r.code)?t.next=16:(a(!0),t.next=26);break;case 16:t.t0=s,t.next=500011===t.t0?19:500012===t.t0?22:25;break;case 19:return f.a.showToast({title:l,icon:"none"}),a("error"),t.abrupt("break",26);case 22:return Je.a.showModal({content:{500011:"因密码输错多次，您的喜茶钱包暂被锁定，无法支付，请重新下单",500012:"订单支付失败，喜茶钱包余额不足，请重新下单，并选择其他支付方式"}[s],cancelText:"取消",confirmText:"重新下单",confirmColor:"#DBA871",onConfirmPress:function(){a("error")}}),t.abrupt("break",26);case 25:Je.a.showModal({title:"支付失败",content:"失败原因："+l,showCancel:!1,confirmText:"确认",confirmColor:"#DBA871",onConfirmPress:function(){a("error")}});case 26:case"end":return t.stop()}}),t,m)}))),function(e){return t.apply(this,arguments)}))},h.callPay=(o=s()(i.a.mark((function e(t){var o,a,n,r,s,l,c,u,d,f,_,y,g;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(o=t.find((function(e){return"GIFT"===e.payType})),t.some((function(e){return e.zeroPay}))||o&&0===o.preCreateData.remainAmount)return e.abrupt("return",{code:qe.SUCCESS,type:Ve.ZERO,msg:"支付成功"});e.next=3;break;case 3:if(o=t.find((function(e){return"EPAY"===e.payType})))return Object(Qe.a)(o.preCreateData),e.abrupt("return",{code:qe.IDLE,type:Ve.AIR});e.next=7;break;case 7:if(a=t.find((function(e){return"IPAY"===e.payType||"GOALLPAY"===e.payType})),n=t.find((function(e){return"JSAPI"===e.payType||"BCIA_PAY"===e.payType})),r=t.find((function(e){return"ALIPAY"===e.payType})),d=t.find((function(e){return"HEYTEA"===e.payType})),f=h.settlementModel.state.isWalletPasswordFree,d&&0<d.amount){if(p()(lt.prototype.__proto__||Object.getPrototypeOf(lt.prototype),"hideLoading",h).call(h),s=d.centerPaymentTradeNo,f)return e.next=18,h.walletPaymentOrder(s);e.next=21}else e.next=35;break;case 18:e.t0=e.sent,e.next=24;break;case 21:return e.next=23,h.settlementController.showWalletModal(s);case 23:e.t0=e.sent;case 24:if("error"===(l=e.t0))return e.abrupt("return",{code:qe.CANCEL,type:Ve.WALLET,msg:"钱包支付失败"});e.next=29;break;case 29:if(l){e.next=33;break}return e.abrupt("return",{code:qe.CANCEL,type:Ve.WALLET,msg:"取消支付"});case 33:if(!l||a||n||r){e.next=35;break}return e.abrupt("return",{code:qe.SUCCESS,type:Ve.WALLET,msg:"支付成功"});case 35:e.t1="weapp",e.next="weapp"===e.t1?38:"alipay"===e.t1?46:55;break;case 38:if(u={code:qe.DEFAULT_ERR,type:Ve.WEAPP,msg:"支付失败"},c=(a||n||{}).preCreateData)return e.next=43,new Promise((function(e){Object(Qe.d)(c).then((function(t){0===t.code&&h.checkOpenAuthCondition("back")?h.openSubAuth().then((function(){e(t.code)})):e(t.code)}))}));e.next=45;break;case 43:0===(d=e.sent)?(u.code=qe.SUCCESS,u.msg="支付成功"):1===d?(u.code=qe.CANCEL,u.msg="取消支付"):u.msg="支付失败";case 45:return e.abrupt("return",u);case 46:if(_={code:qe.DEFAULT_ERR,type:Ve.ALIPAY,msg:"支付失败"},f=(r||{}).preCreateData)return e.next=51,Object(Qe.b)({transNo:f.transNo});e.next=54;break;case 51:y=(g=(g=e.sent)||{}).code,g=g.msg,0===y?(_.code=qe.SUCCESS,_.msg="支付成功"):1===y?(_.code=qe.CANCEL,_.msg="取消支付"):_.msg=g;case 54:return e.abrupt("return",_);case 55:return e.abrupt("return",{code:qe.DEFAULT_ERR,type:Ve.NONE,msg:"暂不支持其他支付方式"});case 56:case"end":return e.stop()}}),e,m)}))),function(e){return o.apply(this,arguments)}),h.handleCallPayResult=(n=s()(i.a.mark((function e(t,o){var a,n,r;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:a=h.settlementModel.orderType,n=void 0===(n=t.code)?qe.DEFAULT_ERR:n,r=t.orderNo,be.a.script("处理支付结果","",{payAmount:o,data:t}),e.t0=n,e.next=e.t0===qe.SUCCESS?6:e.t0===qe.CANCEL?9:15;break;case 6:return h.handlePayResulting=!0,h.handleCallPaySuccess(t,o),e.abrupt("break",17);case 9:if(h.handlePayResulting=!0,r){e.next=13;break}return f.a.switchTab({url:v.u.code}),e.abrupt("break",17);case 13:return f.a.redirectTo("O"!==a?{url:v.u.mallOrderDetail+"?orderNo="+r}:{url:v.u.teaOrderDetail+"?orderNo="+r}),e.abrupt("break",17);case 15:return h.handleCallPayError(t),e.abrupt("break",17);case 17:return e.next=19,h.settlementController.sleep(1e3);case 19:h.payReportData.payResult=t,be.a.script(h.payReportData,"src/pages/index/cloud_settlement/pay");case 21:case"end":return e.stop()}}),e,m)}))),function(e,t){return n.apply(this,arguments)}),h.savePaySuccessTempVariables=s()(i.a.mark((function e(){var t;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Object(C.a)(v.r.makeOrderInfo);case 2:(t=e.sent)&&(t.isPaySuccess=!0,Object(C.c)(v.r.makeOrderInfo,t)),Object(C.c)(v.r.cupSticker,null),Object(C.c)(v.r.isCurrentOrders,!0);case 6:case"end":return e.stop()}}),e,m)}))),h.paySuccessPoint=function(e,t){var o=e.orderId,n=e.code,r=(e=e.orderNo,(i=(s=h.settlementModel.state).data).products),i=i.mallProducts,s=s.choosedOpenPaidMember,l=h.tabsModel.state.selectMode,c=void 0===(p=(u=f.a.getStorageSync("routeParams")||{}).newSku)?[]:p,u=void 0===(p=u.skuno)?null:p,p=h.props.shoppingBagStore.takeoutAddress,d=r.map((function(e){return e.skuNo})),m=r.map((function(e){return e.productId})),_=[],y=function e(t){var o;0===t.type?_.push({catid:o=t.categoryId,goodsid:t.productId,sku_no:t.skuNo,skunum:t.quantity}):3===t.type?(void 0===(o=t.comboMealPositions)?[]:o).forEach((function(t){return(void 0===(t=t.productList)?[]:t).forEach(e)})):4===t.type&&_.push({catid:t.categoryId,goodsid:o=t.id,sku_no:t.productNo,skunum:t.quantity})};r.forEach(y),i.forEach(y),y=i.length?r.length?"store_mall":"mall":"store",i={store_mall:p?"store_takeaway_mall":"store_self_mall",mall:"mall",store:p?"takeaway":"self"},h.point("click","1.12.4.1",{sku_list:_,orderId:o,spell_list:!1,isnew_sku:+d.some((function(e){return c.includes(e)})),type:l,sku_task_id:u,sku_id_list:m,dine_in:i[y]}),r=h.couponPackageModel.state.couponPackageSelected,p={dine_in:i[y],orderId:o,spell_list:!1,isnew_sku:+d.some((function(e){return c.includes(e)})),type:l,sku_task_id:u,sku_id_list:m},(i=ot.c.getSource(ot.a.wxAdClickId))&&(p.wx_ad_click_id=i,p.wx_ad_action_type="COMPLETE_ORDER"),0===n&&(r?h.couponPackageController.cpPoint("4.1.1.1",e,t.amount):h.point("click","4.1.1.1",a()({},p,{sku_list:_,is_coupon_package:0,is_pay_premium:s?1:0})))},h.handleCallPaySuccess=(c=s()(i.a.mark((function e(t,o){var a,n,r,s=t.orderNo,l=void 0===s?"":s,c=t.orderType;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=(n=h.settlementModel.state.data).teaCount,n=n.isTakeaway,h.savePaySuccessTempVariables(),ie.a.getInstance().paySuccessIgnoreMenuDidShow=!0,h.settlementModel.state.choosedOpenPaidMember&&setTimeout((function(){h.props.user.fetchMemberInfo()}),1e3),"SHOP_MART"===c?f.a.reLaunch({url:v.u.code}):"MART"===c?f.a.redirectTo({url:v.u.mallOrderDetail+`?orderNo=${l}&newApi=1`}):"SHOP"===c?(r=Object(Q.S)(l,!0),h.$context.getComponent().$preload("order",r),f.a.redirectTo({url:v.u.teaOrderDetail+`?orderNo=${l}&newApi=1&displaysTheGuidedSubscriptionPopup=`+(0<a&&!n)})):f.a.reLaunch({url:v.u.code}),Ke.a.pointShopStateBP(l),(r=Xe.b.getBP())&&(h.point("click","8.160.3.4",r),Xe.b.setBP(null)),e.next=11,h.settlementController.sleep(1e3);case 11:ie.a.getInstance().paySuccessIgnoreMenuDidShow=!1;case 12:case"end":return e.stop()}}),e,m)}))),function(e,t){return c.apply(this,arguments)}),h.fetchOrder=function(e){return Object(Q.S)(e,!0)},h.handleCallPayError=(d=s()(i.a.mark((function e(t){var o,n,r,l,c,u,d,_,y,g,b,C,S;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(o=(r=h.settlementModel).prompt,n=r.SubmitCodeMappingMsg,r=r.orderType,c=t.submitData,u=void 0===(u=t.msg)?"":u,d=t.orderNo,_=h.tabsModel.state.heyteaAddress,g=(y=h.props).shoppingBagStore.setIsBusySpecialBenefit,b=y.pmsActivity,0===(l=t.submitCode))return d?f.a.redirectTo("O"!==r?{url:v.u.mallOrderDetail+"?orderNo="+d}:{url:v.u.teaOrderDetail+"?orderNo="+d}):f.a.switchTab({url:v.u.code}),e.abrupt("return");e.next=7;break;case 7:void 0===l?e.next=73:(e.t0=l,e.next=400322025===e.t0?11:1102===e.t0?13:1109===e.t0?15:1135===e.t0?17:1159===e.t0?19:1201===e.t0?21:1212===e.t0||1243===e.t0?23:1302===e.t0||1304===e.t0||1305===e.t0||1306===e.t0?28:1307===e.t0?30:1242===e.t0?32:1150===e.t0?34:1151===e.t0?36:1152===e.t0?38:1153===e.t0?40:1154===e.t0?42:1160===e.t0?44:1162===e.t0?46:2820===e.t0?49:10301===e.t0||10302===e.t0||10303===e.t0||10304===e.t0||10305===e.t0||400005===e.t0||403===e.t0?51:1015001===e.t0||1015003===e.t0?53:1015002===e.t0?57:302051001===e.t0?59:302051002===e.t0?62:400104===e.t0||400106===e.t0||400112===e.t0?65:400008===e.t0?67:111110105===e.t0?69:71);break;case 11:return Object(at.bb)({addressId:_?_.id:0}).then((function(e){var t=e.data||[];0===e.code&&t.length?h.settlementModel.updateModel({takeawayErrorShopList:t||[],showChooseTakeawayShop:!0}):h.showModal({title:"门店暂无法配送至该地址",content:"抱歉,门店附近无骑士接单 \n您可以选择前往门店自取或稍后再试",cancelText:"前往门店自取",confirmText:"我知道了 ",onCancelPress:function(){h.tabsController.onHeyteaTakeSelectClick(k.c.STORE)}})})),e.abrupt("break",73);case 13:return f.a.showToast({title:n[1102],icon:"none"}),e.abrupt("break",73);case 15:return f.a.showToast({title:n[1109],icon:"none"}),e.abrupt("break",73);case 17:return Je.a.showModal(a()({},o.isShopActivityNotMatch,{content:u})),e.abrupt("break",73);case 19:return Je.a.showModal(o.isDeliveryFeeNotMatch),e.abrupt("break",73);case 21:return Je.a.showModal(o.isCloseShop),e.abrupt("break",73);case 23:return e.next=25,h.privilegeController.getBusySpecialBenefit();case 25:return(C=e.sent)?Je.a.showModal(a()({},1212===l?o.isBusySpecialBenefit:o.isBusySpecialBenefitForAll,{onConfirmPress:function(){g(C),h.onPayClick()}})):Je.a.showModal(o.isShopBusy),e.abrupt("break",73);case 28:return Je.a.showModal(o.isInvalidShop),e.abrupt("break",73);case 30:return Je.a.showModal(o.isProductSellout),e.abrupt("break",73);case 32:return Je.a.showModal(o.isBusyByManual),e.abrupt("break",73);case 34:return Je.a.showModal(a()({},o.isSkuNoAppointment,{content:Be.a.template(p()(lt.prototype.__proto__||Object.getPrototypeOf(lt.prototype),"i18n",h).call(h,"settlement","sett_tip_product_unappoint"),{productStr:u}),onConfirmPress:function(){}})),e.abrupt("break",73);case 36:return Array.isArray(c)?(S="",c.forEach((function(e){S=0===Number(e.stock)?""+S+e.skuName+p()(lt.prototype.__proto__||Object.getPrototypeOf(lt.prototype),"i18n",h).call(h,"settlement","sett_sell_out")+"，":S+e.skuName+p()(lt.prototype.__proto__||Object.getPrototypeOf(lt.prototype),"i18n",h).call(h,"settlement","sett_only_over")+e.stock+p()(lt.prototype.__proto__||Object.getPrototypeOf(lt.prototype),"i18n",h).call(h,"settlement","sett_over_jian")})),S.endsWith("，")&&(S=S.slice(0,S.length-1)),Je.a.showModal({title:p()(lt.prototype.__proto__||Object.getPrototypeOf(lt.prototype),"i18n",h).call(h,"settlement","sett_order_1307_title"),content:Be.a.template(p()(lt.prototype.__proto__||Object.getPrototypeOf(lt.prototype),"i18n",h).call(h,"settlement","sett_being_not_enough"),{pruduct:S}),showCancel:!1,confirmText:p()(lt.prototype.__proto__||Object.getPrototypeOf(lt.prototype),"i18n",h).call(h,"settlement","common_i_know"),onConfirmPress:function(){b&&ie.a.getInstance().events.trigger(v.f.refreshMenu),f.a.switchTab({url:v.u.menu})}})):Je.a.showModal(a()({},o.default,{content:h.settlementModel.SubmitCodeMappingMsg[1151]||"库存不足",onConfirmPress:function(){f.a.switchTab({url:v.u.menu})}})),e.abrupt("break",73);case 38:return Je.a.showModal(a()({},o.isNoAppointment,{content:p()(lt.prototype.__proto__||Object.getPrototypeOf(lt.prototype),"i18n",h).call(h,"settlement","sett_tip_time_no_appointment"),onConfirmPress:function(){f.a.redirectTo({url:v.u.chooseShop})}})),e.abrupt("break",73);case 40:return Je.a.showModal(a()({},o.isNoAppointment,{onConfirmPress:function(){f.a.redirectTo({url:v.u.chooseShop})}})),e.abrupt("break",73);case 42:return Je.a.showModal(a()({},o.isAppointmentTimeOver,{onConfirmPress:function(){}})),e.abrupt("break",73);case 44:return Je.a.showModal(a()({},o.isGiftActivityProductSoldOut,{onConfirmPress:function(){}})),e.abrupt("break",73);case 46:return h.point("show","8.202.4.2",{}),Je.a.showModal({title:"",content:u,showCancel:!1,confirmText:"知道了",onConfirmPress:function(){f.a.switchTab({url:v.u.menu})}}),e.abrupt("break",73);case 49:return Je.a.showModal(o.isGiftActivityOver),e.abrupt("break",73);case 51:return Je.a.showModal(a()({},o.default,{content:"因商品信息变更，请清空购物袋重新选择",onConfirmPress:function(){f.a.switchTab({url:v.u.menu})}})),e.abrupt("break",73);case 53:return f.a.showToast({title:u,icon:"none"}),h.settlementController.edit(),e.abrupt("break",73);case 57:return f.a.showToast({title:"本月的繁忙点单通道特权次数已用完，门店繁忙暂无法下单，可稍等再试哦~",icon:"none"}),e.abrupt("break",73);case 59:return f.a.showToast({title:"已达限购次数，无法再享受活动，将为您刷新页面重新计算订单价格",icon:"none"}),h.settlementController.edit({}),e.abrupt("break",73);case 62:return f.a.showToast({title:"活动已经结束，将为您刷新页面重新计算订单价格",icon:"none"}),h.settlementController.edit({}),e.abrupt("break",73);case 65:return Je.a.showToast({title:"套餐活动已失效",success:(()=>{var e=s()(i.a.mark((function e(){return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,h.settlementController.sleep(500);case 2:Object(K.a)(2);case 3:case"end":return e.stop()}}),e,m)})));return function(){return e.apply(this,arguments)}})()}),e.abrupt("break",73);case 67:return Je.a.showModal({title:"温馨提示",content:"活动优惠已变更",showCancel:!1,confirmText:"查看详情",onConfirmPress:function(){Object(K.c)(v.u.touchFishActivityHistory+"?activityNo="+h.$router.params.activityNo)}}),e.abrupt("break",73);case 69:return Je.a.showModal(a()({},o.default,{content:"订单总价发生变化，我们将为您更新价格，请您再次确认支付金额",onConfirmPress:function(){h.settlementController.edit({},!0)}})),e.abrupt("break",73);case 71:return Je.a.showModal(a()({},o.default,{content:n[l]||u,onConfirmPress:function(){1111===l?f.a.switchTab({url:v.u.menu}):306311008!==l&&1164!==l||(ie.a.getInstance().events.trigger(v.f.refreshMenu),f.a.switchTab({url:v.u.menu}))}})),e.abrupt("break",73);case 73:case"end":return e.stop()}}),e,m)}))),function(e){return d.apply(this,arguments)}),h}st=Object(d.a)([Object(y.c)({models:{SettlementModel:x,TabsModel:T,OrderTimeModel:B,CouponPackageModel:F,ShowcaseModel:L,PayModel:R,PackagingBagModel:b},controllers:{SettlementController:bt,ShowcaseController:We,PrivilegeController:xe,CouponController:ve,CouponPackageController:de,PackagingBagController:Ge,TabsController:Fe}})],st);var ct,ut=o(46),pt=o(277),dt=o(80),mt=o(84),ft=o(170),ht=o(110),_t=o(108),yt=o(70);function gt(){var e,t,o,r,c,d,h,_=this,y=(l()(this,gt),u()(this,(gt.__proto__||Object.getPrototypeOf(gt)).apply(this,arguments)));return y.editParams={tablewareSwitchType:0,isTakeaway:!1,products:[],shopId:0,takeFoodType:0,benefitNos:[],defaultCheckIs:1},y.EventBus={},y.settlementPending=!1,y.selectedPackingRes=!1,y.isAutoRemark=!1,y.isMount=!0,y.isUseJinxi=void 0,y.hasShowModal=!1,y.isRequestEdit=!1,y.pageDidHideFlag=!1,y.setState=function(e,t){y.settlementModel.setData(e,t)},y.initialize=(e=s()(i.a.mark((function e(t){var o,a,n,r;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=(o=y.settlementModel).bagSelectedProducts,n=o.bagHasJoinQueueProduct,r=o.isSettMall,be.a.script("initialize sett","sett/initialize",{isReloadPage:t}),y.initAutoRemarks(),y.initGiftCardAndWalletInfo(),y.initSettlement().then(s()(i.a.mark((function e(){return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return y.reportPVPerf(),r?(y.couponController.fetchMallUsableCoupons(),y.tabsController.checkMallProductsStrategy()):(y.$router.params.defaultCouponId&&(y.editParams.couponLibraryId=y.$router.params.defaultCouponId),y.couponController.fetchTeaUsableCoupons(y.$router.params.defaultCouponId),Promise.all([y.couponPackageController.fetchCouponPackage(),y.paymentBoxController.getAdvBanner(),y.paymentBoxController.getWalletBottomTip()]).then((function(){y.paymentBoxController.updateView()})).catch((function(){y.paymentBoxController.updateView()})),y.initTaxrate(),y.initNearShopCount(),y.getWalletPasswordSwitchApi()),e.next=4,y.settlementAlertHandler();case 4:y.tabsController.showBubbleTip(),y.getCupSticker();case 6:case"end":return e.stop()}}),e,_)})))),e.next=7,Object(ut.c)();case 7:y.settlementModel.region=e.sent,y.settlementModel.isSettMall||(y.initUserPhone(),n?(y.setState({isMakeQueue:!0}),y.orderTimeController.getOrderMakeAndWait(a)):y.orderTimeModel.setState({orderMakeWaitLoaded:!1}));case 9:case"end":return e.stop()}}),e,_)}))),function(t){return e.apply(this,arguments)}),y.initTaxrate=function(){var e=(t=y.settlementModel.state.data.taxShowRule||{}).showTaxRateInBill,t=void 0!==(t=t.showTaxRateInMenu)&&t;y.settlementModel.setData({showSettTaxrate:!!(e=void 0!==e&&e)&&!t,showMenuTaxrate:!!e&&t})},y.initSettlement=s()(i.a.mark((function e(){var t,o,a,n,r,s,l,c,u,p,d;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t=void 0===(t=(o=(l=y.props).mallCloudShoppingBagStore).shoppingCart.mall.selectedGoodsList)?[]:t,o=o.getBuyNowCacheData,a=(l=l.shoppingBagStore).takeoutAddress,n=l.shop,r=(s=y.settlementModel).bagSelectedProducts,l=void 0===(l=((l=l.takeawayData)||{}).distance)?null:l,s=s.isSettMall)return e.next=6,y.tabsController.initMallAddress();e.next=8;break;case 6:e.next=9;break;case 8:y.tabsController.initMode();case 9:if(u=o(),c=void 0===(c=((c=y.tabsModel.state.mallAddress)||{}).id)?null:c,u&&u.product)return u=u.product,y.showcaseModel.setState({showcaseFetched:!0}),e.next=17,y.edit({mallAddressId:c,isTakeaway:!1,shopId:n.id,takeFoodTime:"",takeFoodType:0,tablewareSwitchType:0,isChoosedBag:!1,couponLibraryId:void 0,deliveryActivityId:void 0,benefitNos:[],products:void 0,mallProducts:[u]},!0);e.next=18;break;case 17:return e.abrupt("return",e.sent);case 18:return e.next=22,y.initSelectPack();case 22:return p=1===(u=e.sent)[a?"take_out":"store"],d=!!a,s&&y.showcaseModel.setState({showcaseFetched:!0}),e.next=28,y.edit({mallAddressId:c,isTakeaway:!s&&d,shopId:n.id,takeFoodTime:"",takeFoodType:d?1:0,isChoosedBag:p,tablewareSwitchType:0,couponLibraryId:void 0,deliveryActivityId:void 0,products:s?[]:r,mallProducts:s?t:[],rideDistance:l},!0);case 28:return e.abrupt("return",e.sent);case 29:case"end":return e.stop()}}),e,_)}))),y.initAutoRemarks=function(){var e=y.props.shoppingBagStore.againOrderRemarks;e&&y.changeRemark(e.remarks,!0)},y.handleCancelAirportPay=s()(i.a.mark((function e(){return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(y.isMount)return y.isMount=!1,e.abrupt("return");e.next=3;break;case 3:Object(C.a)(v.r.makeOrderInfo).then((function(e){e&&e.type===Ve.AIR&&f.a.redirectTo({url:v.u.teaOrderDetail+"?orderNo="+e.orderNo})}));case 4:case"end":return e.stop()}}),e,_)}))),y.activityHandel=function(e,t){var o=(a=y.props).pmsActivity,a=a.shoppingBagStore,n=o.checkHasAcitivity,r=o.setScene,i=o.checkCouponExclusion;if(e&&!Object(Ye.c)(e.showRule)){if(o.init({showRule:e.showRule}),o.takeSettlemenetGoodActInfo(e.products),a.setJinxiMemberStatus(o.jinxiStatus),o.getJinxiPmsData()&&Object(C.a)("settleAcBubleHasShow").then((function(e){e?y.point("show","8.407.4.8",{if_prompt:0}):(y.point("show","8.407.4.8",{if_prompt:1}),y.setActivityBubleStatus(!0),setTimeout((function(){Object(C.c)("settleAcBubleHasShow",!0)}),2e3))})),a=o.getJinxiPms3008(),y.isUseJinxi&&a&&!a.isUseMemberPlusPrivilege)return y.isUseJinxi=!1,void y.edit()}else be.a.script("结算页 clear pmsData","",{data:e}),o.clearBagEffect();a=i().isExclusion,y.couponController.setState({isActivityExclusionRule:a}),r((i=n())?dt.a.InSettlementActivity:dt.a.Null),i&&(e&&e.isChooseRecommend&&y.edit({isChooseRecommend:!1,recommendSubmitForm:void 0}),be.a.script("hasActivity pmsData report","/pmsDataLog",{pmsDataRule:o.findOnlyRule("10020000")||0,header:t}))},y.selectCouponHandel=function(e){var t,o,a;e&&(t=void 0===(o=e.couponNo)?[]:o,a=void 0===(o=e.couponIds)?[]:o,y.couponController.selectedTeaCoupons=y.couponController.selectedTeaCoupons.filter((function(e){return!!a.some((function(t){return String(t)===String(e.id)}))||!!t.some((function(t){return String(t)===String(e.couponNo)}))})),y.editParams.couponPackageInfo)&&y.editParams.couponPackageInfo.couponNo&&(y.editParams.couponPackageInfo.couponNo=y.editParams.couponPackageInfo.couponNo.filter((function(e){return!!t.includes(String(e))})))},y.activityAlertHandel=function(){y.hasShowModal||y.props.pmsActivity.checkActivityUpdate((function(){y.hasShowModal=!1}))&&(y.hasShowModal=!0)},y.edit=function(){var e,t=0<arguments.length&&void 0!==arguments[0]?arguments[0]:{},o=arguments[1];return new Promise((e=s()(i.a.mark((function e(n){var r,s,l,c,u,p,d,m,f,h;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,h=(c=y.settlementModel).isTakeaway,r=c.selectedBenefitNo,u=(s=y.props).user,s=s.pmsActivity,l=(u=u.memberCenterInfo||{}).memberPlus,h={isStudentMember:l=(u=(u.studentMember||{}).identityStatus)===ht.a.AUTHORIZED_SUCCESS,showcaseProduct:void 0,pmsData:void 0,isChoosedBag:1===(c=y.settlementModel.state.selectPack)[(u="isTakeaway"in t?t.isTakeaway:h)?k.c.TAKEOUT:k.c.STORE],benefitNos:y.privilegeController.getEditByPrivilege(r)},y.editParams=a()({},y.editParams,h,t),t.pmsData?(t.pmsData[10041002].isUseMemberPlusPrivilege=y.isUseJinxi,y.editParams.pmsData=t.pmsData):((l=s.getPmsData(Re.a.SETTLEMENT))[10041002].isUseMemberPlusPrivilege=y.isUseJinxi,y.editParams.pmsData=l),y.setState({settlementPending:!0}),c=y.settlementModel.isSettMall,y.isRequestEdit=!0,!t.dineTakeType&&"number"!=typeof t.dineTakeType&&-1<y.settlementModel.state.data.dineTakeType&&(y.editParams.dineTakeType=y.settlementModel.state.data.dineTakeType),u=y.$router.preload&&y.$router.preload.sett?y.$router.preload.sett:Object(V.c)(y.editParams,c),e.next=20,u;case 20:if(p=e.sent,y.$router.preload&&(y.$router.preload.sett=""),d=p.code,m=p.data,f=p.header,t&&t.isFromShowcase&&(0!==d||m&&m.errCode))return m&&m.errCode&&m.errMsg&&Je.a.showToast({title:m.errMsg}),y.setState({settlementPending:!1}),y.isRequestEdit=!1,n(p),e.abrupt("return");e.next=30;break;case 30:Object(Ye.c)(m)||(y.editParams.products=m.products,o||y.deliveryFeeHandle(y.settlementModel.state.data,m),m.userRights&&m.userRights.benefitList&&y.privilegeController.getMemberPrivilegeData(m.userRights.benefitList||[])),y.activityHandel(m,f),y.selectCouponHandel(m),h={code:d||5e5,initLoading:!1,settlementPending:!1},Object(Ye.c)(m)||(h.data=m,h.choosedOpenPaidMember=5===m.chooseRecommendType,h.choosedOpenPaidMember&&y.onGiftWalletClick(0,!1)),h.dataResult=a()({},p,{data:null}),y.setState(h,(function(){y.isRequestEdit=!1,o||(y.settlementAlertHandler(),!Object(Ye.c)(m)&&m.dineTakeoutSwitch&&y.point("show","8.501.1.1",{dine_in:m.dineTakeType?"takeaway":"self",packaging_method:m.dineTakeType?1==m.dineTakeType?1:2==m.dineTakeType?3:2:null})),n(p),y.privilegeController.getNewBenefit(r)})),e.next=46;break;case 42:e.prev=42,e.t0=e.catch(0),y.isRequestEdit=!1,be.a.script("eidt error","/edit",{error:e.t0});case 46:case"end":return e.stop()}}),e,_,[[0,42]])}))),function(t){return e.apply(this,arguments)}))},y.changeCupSticker=function(){},y.deliveryFeeHandle=(t=s()(i.a.mark((function e(t,o){var a,n,r,s,l,c;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,y.sleep(100);case 2:if((a=Object(m.getCurrentPages)())&&a.length){e.next=5;break}return e.abrupt("return",!0);case 5:if("/"+a.pop().route!==v.u.cloudSettlement)return e.abrupt("return",!0);e.next=7;break;case 7:l=(n=(n=y.props.shoppingBagStore.deliveryFeeInfo)||{}).thresholds,n=n.takeaway_pricing,r=void 0===(r=(void 0===(r=t.takeawayDeliveryFee)?{}:r).deliveryRealOriginPrice)?0:r,c=o.takeawayDeliveryFee.deliveryThreshold,s=o.takeawayDeliveryFee.deliveryRealOriginPrice,(l=(void 0===l?[]:l)||[]).length&&y.settlementModel.unPay&&o.isTakeaway&&c!==t.takeawayDeliveryFee.deliveryThreshold?(l={overhang:!0,showCancel:!0,title:"起送金额变更提醒",cancelColor:"",cancelText:"查看详情规则",confirmText:"我知道了",confirmColor:"",showCheckbox:!1,checkboxText:"",content:`新收货地址距离门店的骑行路程较远，订单需满#¥${c}#起送，还差#¥${Object(S.c)(c,o.goCartProductsOriginPrice)}#`,highlightTextStyle:"color: #CB9964",onCancelPress:function(){y.onDeliveryInfoIconClick(),y.point("show","8.300.4.2",{details:1})},onConfirmPress:function(){y.point("show","8.300.4.2",{details:2})}},y.showCustomModal({id:"theme",sort:2,option:l})):n&&t.isTakeaway&&o.isTakeaway&&r!==s&&(c={overhang:!0,showCancel:!0,title:"配送费变更提醒",cancelColor:"",cancelText:"查看配送费规则",confirmText:"我知道了",confirmColor:"",showCheckbox:!1,checkboxText:"",content:`因收货地址调整导致配送距离变更，配送费由#¥${r}#调整为#¥${s}#`,highlightTextStyle:"color: #CB9964",onCancelPress:function(){y.onDeliveryInfoIconClick(),y.point("show","8.300.4.6",{details:1})},onConfirmPress:function(){y.point("show","8.300.4.6",{details:2})}},y.showCustomModal({id:"theme",sort:2,option:c}),y.point("show","8.300.4.2"),y.point("show","8.300.4.5"));case 17:case"end":return e.stop()}}),e,_)}))),function(e,o){return t.apply(this,arguments)}),y.onSelectModeChange=function(e){y.changeRemark("")},y.settlementAlertHandler=s()(i.a.mark((function e(){var t,o,a,n;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t=y.settlementModel.state.data,o=y.tabsController.showTakeawayNoviceGuide,a=(n=y.props.shoppingBagStore).takeawayData,n=n.isAutoMatchAddress,y.settlementModel.isTakeaway&&n&&a&&(a.status===De.a.hasLocationOneAddressCanBeDelivey||a.status===De.a.hasLocationManyAddressCanBeDelivey))return e.next=7,o();e.next=7;break;case 7:t&&y.handleError(t),y.activityAlertHandel(),!y.hasShowModal&&t&&(y.hasShowModal=y.showDeleteProductReasons(t));case 11:case"end":return e.stop()}}),e,_)}))),y.aliLeaveAlertHandle=s()(i.a.mark((function e(){var t,o,a,n,r,s;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t=y.settlementModel.state.isChoosedNewCusGiftCoupon,o=y.settlementModel.newCusGiftLeaveMoney,n=new Date,s=n.getFullYear(),a=n.getMonth()+1,n=n.getDate(),r=s+a+n,e.next=10,f.a.getStorageSync(v.r.isShowSettlementLeaveModal);case 10:if(e.t0=e.sent,e.t0){e.next=13;break}e.t0="";case 13:s=e.t0,(t&&!s||t&&s!==r)&&my.enableAlertBeforeUnload({message:`本单已享优惠 ${o}，确认要离开？`,success:function(){f.a.setStorageSync(v.r.isShowSettlementLeaveModal,r)}});case 15:case"end":return e.stop()}}),e,_)}))),y.getTakeawaySettlementRemind=s()(i.a.mark((function e(){var t,o,a,n,r;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(o=((o=(t=y.props.shoppingBagStore).shop)||{}).id,t=t.takeoutAddress){e.next=5;break}return e.abrupt("return");case 5:return a=t.latitude,n=t.longitude,e.next=8,Object(Q.lb)({location:{lat:a,lng:n},shopId:o});case 8:r=(a=e.sent).data,0===(n=a.code)&&y.setState({takeawayRemind:r});case 12:case"end":return e.stop()}}),e,_)}))),y.initGiftCardAndWalletInfo=s()(i.a.mark((function e(){var t,o,a,n,r,s;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(y.settlementModel.isSettMall)return e.abrupt("return");e.next=2;break;case 2:return e.next=4,Object(tt.x)();case 4:0===(t=e.sent).code&&t.data&&(a=(n=(n=(s=t.data||{}).cashStorage)||{}).accountState,n=void 0===(n=n.balance)?"0":n,r=void 0===(r=(s=(s=s.giftCard)||{}).accountState)?-1:r,s=void 0===(s=s.balance)?"0":s,o=k.b.UN_WALLET_UN_GIFT,a=0===(a=void 0===a?-1:a)&&0<Number(n),n=0===r&&0<Number(s),a&&n?o=k.b.WALLET_GIFT:a&&!n?o=k.b.WALLET_UN_GIFT:!a&&n&&(o=k.b.UN_WALLET_GIFT),r=y.props.shoppingBagStore.shop,s=Object(v.p)(String(r.id||""))&&!Object(v.l)(String(r.city_code)),(a||n)&&s?(y.setState({giftWalletBalance:t.data,giftWalletStatus:o,isDefaultPaymentSelected:!1}),y.settlementModel.isGiftWalletSelected=!0):y.setState({giftWalletBalance:t.data,giftWalletStatus:o}));case 6:case"end":return e.stop()}}),e,_)}))),y.initSelectPack=s()(i.a.mark((function e(){var t;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return y.setState({selectPack:t={store:(t=y.props.shoppingBagStore.packingFeeSelfPickDefaultSelect)?1:2,take_out:1}}),e.abrupt("return",t);case 4:case"end":return e.stop()}}),e,_)}))),y.initUserPhone=s()(i.a.mark((function e(){var t,o;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t=(o=(o=y.props||{}).user).userInfo,o.isGuest)return e.abrupt("return");e.next=3;break;case 3:return e.prev=3,e.next=6,Object(C.a)(v.r.settPhone);case 6:(o=e.sent)||(o=t&&t.phone||"",Object(C.c)(v.r.settPhone,o)),o&&y.settlementModel.setPhone(o),e.next=14;break;case 11:e.prev=11,e.t0=e.catch(3),Ie.a.pointScriptError({error:e.t0,page:"src/pages/index/cloud_settlement/index.tsx"});case 14:case"end":return e.stop()}}),e,_,[[3,11]])}))),y.initNearShopCount=s()(i.a.mark((function e(){var t,o,a;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t=(o=y.settlementModel.state.data).shopId,a=(a=y.props.shoppingBagStore).takeoutAddress,o=(o=o.isTakeaway)&&a?{addressId:a.id,isTakeaway:!0,shopId:t}:{isTakeaway:!1,shopId:t,distance:500},!t||o.isTakeaway&&!o.addressId)return e.abrupt("return");e.next=7;break;case 7:return e.next=9,Object(at.C)(o);case 9:0===(a=e.sent).code&&y.setState({nearByShopCount:a.data});case 11:case"end":return e.stop()}}),e,_)}))),y.updateTopCupStickerButton=s()(i.a.mark((function e(){var t,o;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t=y.settlementModel.state.cupStickerOption){e.next=3;break}return e.abrupt("return");case 3:return e.next=5,Object(C.a)(v.r.cupSticker);case 5:o=(o=e.sent)||ye.b.getInstance().cupSticker,y.settlementModel.cupSticker=o,t.isOpen&&t.bgImage&&y.setState({cupStickerOption:a()({},t,{topCupStickerUsage:Boolean(o&&o.status),cupStickerUsage:Boolean(o&&o.status)})});case 10:case"end":return e.stop()}}),e,_)}))),y.onChangeCupSticker=function(){y.settlementModel.showCupChageTipsFlag=!1},y.getCupSticker=s()(i.a.mark((function e(){var t,o;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(o=y.props.shoppingBagStore.shop,t=y.settlementModel.state.data,e.prev=2,t=[].concat(n()(new Set(y.getProductsFilter(t.products||[]).map((function(e){return e.skuNo}))))),o.id)return e.next=7,Object(Q.C)({shopId:o.id,skuNos:t});e.next=9;break;case 7:0===(o=e.sent).code&&o.data&&o.data.optionsList&&o.data.optionsList[0]&&o.data.skuNoList.length&&(y.setState({cupStickerOption:a()({},o.data.optionsList[0],{topCupStickerUsage:!1,cupStickerUsage:!1}),cupStickerSkuNos:o.data.skuNoList||[]}),y.updateTopCupStickerButton());case 9:e.next=14;break;case 11:e.prev=11,e.t0=e.catch(2),Ie.a.pointScriptError({error:e.t0,page:"src/pages/index/cloud_settlement/index.tsx"});case 14:case"end":return e.stop()}}),e,_,[[2,11]])}))),y.postCleanShoppingCart=function(){y.cleanData&&y.cleanData.mallItems.length&&y.props.mallCloudShoppingBagStore.postCloudShoppingCartClean(y.cleanData),y.cleanData&&y.cleanData.goItems.length&&y.props.cloudShoppingBagStore.postCloudShoppingCartClean(y.cleanData)},y.onGiftWalletClick=function(e){var t,o,a=2===e,n=(r=y.settlementModel.state).data.goCartPrice,r=r.giftWalletBalance;!y.couponPackageModel.state.couponPackageSelected||1<arguments.length&&void 0!==arguments[1]&&!arguments[1]?(y.settlementModel.isGiftWalletSelected=a,o=void(t=0)===(o=((r=r||{}).cashStorage||{}).balance)?"0":o,r=void 0===(r=(r.giftCard||{}).balance)?"0":r,1===e&&n<=+r+ +o||(e={giftAndWalletPaymentAmount:t=a?y.settlementModel.calculateGiftWalletTotalPayment(Number(o),Number(r),n):t},a||(e.isDefaultPaymentSelected=!0),n<=+o+ +r&&(e.isDefaultPaymentSelected=!a),y.setState(e),y.point("click","1.12.3.3"))):f.a.showToast({title:"订单内包含券包商品，暂不支持使用喜茶余额进行支付",icon:"none",duration:3e3})},y.onDefaultPaymentClick=function(e,t){var o,a=y.settlementModel.state,n=a.data.goCartPrice,r=y.couponPackageModel.state.couponPackageSelected;t&&!r&&e&&(t={},n<=+(o=void(r=0)===(o=((a=a.giftWalletBalance||{}).cashStorage||{}).balance)?"0":o)+ +(a=void 0===(a=(a.giftCard||{}).balance)?"0":a)&&(y.settlementModel.isGiftWalletSelected=!e,t.isDefaultPaymentSelected=e),y.settlementModel.isGiftWalletSelected&&(r=y.settlementModel.calculateGiftWalletTotalPayment(Number(o),Number(a),n)),t.giftAndWalletPaymentAmount=r,y.setState(t),y.point("click","1.12.3.3"))},y.onCupStickerBgClick=function(){var e=y.settlementModel.state.cupStickerOption;e&&f.a.navigateTo({url:`${v.u.cupSticker}?cupBgUrl=${e.bgImage||""}&optionId=`+(e.optionId||0)})},y.getProductsFilter=function(e){var t=[];return e.forEach((function(e){y.getOrdinaryProducts(e,t)})),t.filter((function(e){return 6!==e.type}))},y.getOrdinaryProducts=function(e,t){1===e.quantity&&3!==e.type?t.push(a()({},e,{uniqueId:e.sort})):1<e.quantity&&3!==e.type?y.getForProducts(e,t):3===e.type&&y.getComboProductList(e,t)},y.getForProducts=function(e,t,o,n){var r=e.quantity;if(o&&n)for(var i=0;i<r;i++)t.push(a()({},e,{uniqueId:n.pId,pNo:n.pNo}));else for(var s=0;s<r;s++)t.push(a()({},e,{uniqueId:e.sort}))},y.getComboProductList=function(e,t){var o=e.quantity;if(3===e.type&&1===o)y.getForComboMealPositions(e,t);else if(3===e.type&&1<o)for(var a=0;a<o;a++)y.getForComboMealPositions(e,t)},y.getForComboMealPositions=function(e,t){3===e.type&&e.comboMealPositions.forEach((function(e){e.productList.forEach((function(o){y.getForProducts(o,t,!0,{pNo:e.no,pId:o.sort})}))}))},y.onClickCupStickerClick=function(){var e,t=y.settlementModel.isTakeaway,o=(n=y.settlementModel.state).cupStickerOption,a=n.cupStickerSkuNos,n=void 0===(n=n.data.products)?[]:n;o&&(e=y.getProductsFilter(n).filter((function(e){return a.includes(e.skuNo)})),ye.b.getInstance().cupStickerParams={isParty:!1,oldList:n,list:e,cupSticker:y.settlementModel.cupSticker},y.point("click","8.160.3.1",{user_identity:"initiator",dine_in:t?"takeaway":"self",spell_List:!0}),f.a.navigateTo({url:`${v.u.cupSticker}?cupBgUrl=${o.bgImage||""}&optionId=`+(o.optionId||0)}))},y.phoneInputFocus=function(e){y.setState({phoneInput:e})},y.checkShopConfirmModal=function(){return new Promise((function(e){var t=y.props.shoppingBagStore.shop,o=y.settlementModel;!o.isTakeaway&&"S"!==o.orderType&&(0===t.distance||500<t.distance||0<y.settlementModel.state.nearByShopCount)?(y.shopConfirmModalResolver=e,y.setState({isShopConfirmModalVisible:!0})):e(!0)}))},y.onNearbyShopModalConfirmPress=function(){y.setState({isShopConfirmModalVisible:!1}),y.shopConfirmModalResolver&&y.shopConfirmModalResolver(!0)},y.onNearbyShopModalCancelPress=function(){y.setState({isShopConfirmModalVisible:!1}),y.shopConfirmModalResolver&&y.shopConfirmModalResolver(!1),f.a.navigateTo({url:v.u.chooseShop}),y.point("click","1.81.1.2")},y.onNearbyShopModalClose=function(){y.setState({isShopConfirmModalVisible:!1}),y.shopConfirmModalResolver&&y.shopConfirmModalResolver(!1)},y.setJinxiBubleStatus=function(e){y.setState({showJinxiBuble:e})},y.checkAirportShopConfirmAlert=function(){var e=y.props.shoppingBagStore.isAirportShop,t=y.settlementModel.orderType;return new Promise((function(o){e&&"S"!==t?Je.a.showModal({title:p()(gt.prototype.__proto__||Object.getPrototypeOf(gt.prototype),"i18n",y).call(y,"index","index_index_confirm_shop"),content:p()(gt.prototype.__proto__||Object.getPrototypeOf(gt.prototype),"i18n",y).call(y,"settlement","sett_tip_domestic_airport"),cancelText:p()(gt.prototype.__proto__||Object.getPrototypeOf(gt.prototype),"i18n",y).call(y,"settlement","sett_btn_cut_store"),confirmText:p()(gt.prototype.__proto__||Object.getPrototypeOf(gt.prototype),"i18n",y).call(y,"settlement","sett_btn_want_order"),confirmColor:"#DBA871",onCancelPress:function(){o(!1),f.a.navigateTo({url:v.u.chooseShop})},onConfirmPress:function(){o(!0)}}):o(!0)}))},y.checkHighTrainShopConfirmAlert=function(){var e=y.props.shoppingBagStore.isHighTrainShop,t=y.settlementModel.orderType;return new Promise((function(o){e&&"S"!==t?Je.a.showModal({title:p()(gt.prototype.__proto__||Object.getPrototypeOf(gt.prototype),"i18n",y).call(y,"code","index_index_confirm_shop"),content:p()(gt.prototype.__proto__||Object.getPrototypeOf(gt.prototype),"i18n",y).call(y,"code","sett_tip_high_speed_station"),cancelText:p()(gt.prototype.__proto__||Object.getPrototypeOf(gt.prototype),"i18n",y).call(y,"code","sett_btn_cut_store"),confirmText:p()(gt.prototype.__proto__||Object.getPrototypeOf(gt.prototype),"i18n",y).call(y,"code","sett_btn_want_order"),confirmColor:"#DBA871",onCancelPress:function(){o(!1),f.a.navigateTo({url:v.u.chooseShop})},onConfirmPress:function(){o(!0)}}):o(!0)}))},y.showBalanceConfirmModal=function(){return new Promise((function(e){y.walletModalResolver=e,y.giftCardModalResolver=e,y.setState({isBalanceModalVisible:!0})}))},y.closeGiftCardConfirmModal=function(){y.setState({isBalanceModalVisible:!1},(function(){var e=y.settlementModel.state.giftWalletStatus,t=e!==k.b.UN_WALLET_GIFT;e!==k.b.WALLET_UN_GIFT?y.giftCardModalResolver&&y.giftCardModalResolver(!1):t&&y.walletModalResolver&&y.walletModalResolver(!1)}))},y.onBalanceConfirmModalConfirm=function(){y.setState({isBalanceModalVisible:!1},(function(){var e=y.settlementModel.state.giftWalletStatus,t=e!==k.b.UN_WALLET_GIFT;e!==k.b.WALLET_UN_GIFT?y.giftCardModalResolver&&y.giftCardModalResolver(!0):t&&y.walletModalResolver&&y.walletModalResolver(!0)}))},y.showWalletModal=function(e){return new Promise((function(t){var o=y.settlementModel.state.isWalletPasswordFree;y.walletModalResolver=t,y.setState({walletModalVisible:!o,walletTradeNo:e})}))},y.closeWalletModal=function(){y.setState({walletModalVisible:!1},(function(){y.walletModalResolver&&y.walletModalResolver(!1)}))},y.onWalletPaySuccessCallback=function(){y.setState({walletModalVisible:!1},(function(){y.walletModalResolver&&y.walletModalResolver(!0)}))},y.showExpsModal=function(e){y.setState({expsModalType:e})},y.closeExpsModal=function(){y.setState({expsModalType:void 0})},y.showTablewareConfirmModal=s()(i.a.mark((function e(){return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",new Promise((()=>{var e=s()(i.a.mark((function e(t,o){var a,n,r,s,l,c,u;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:a=(n=y.props.shoppingBagStore).takeoutAddress,n=n.packingFeeTakeawayDefaultSelect,r=y.settlementModel.orderType,s=(c=y.settlementModel.state).isSelectedTableware,l=c.selectPack,u=(c=c.data).tablewareInfo,c=c.isShowBox,u=(u||{}).isShowOption,y.tablewareModalResolver=t,u&&"S"!==r&&!s?y.setState({isTablewareModalShow:!0},(function(){o()})):(y.payController.isPayClicked=!1,a&&"S"!==r&&c&&!n&&!l.take_out?y.setState({isPackingModalShow:!0,isPackingModalForceShow:!0},(function(){o()})):t());case 6:case"end":return e.stop()}}),e,_)})));return function(t,o){return e.apply(this,arguments)}})()));case 1:case"end":return e.stop()}}),e,_)}))),y.onDineTakeTabClickFun=function(e){var t,o,a;"IN-HOUSE"===e?y.onDineTakeFun(0):(e=void 0===(e=(y.props.shoppingBagStore.shop.box_fee_vo||{}).boxFee)?0:e,t=(a=y.settlementModel).isTakeaway,o=[],(void 0===(a=a.state.data.products)?[]:a).forEach((function(e){var t,a=e.type,n=e.productName,r=e.quantity;3===a?(t=0,(a=e.comboMealPositions).forEach((function(e){e.productList.forEach((function(e){return e.hasBoxFee&&(t+=e.quantity)}))})),t&&o.push({productName:n,quantity:r,boxCount:t})):e.hasBoxFee&&o.push({productName:n,quantity:r,boxCount:1})})),a={isTakeaway:t,boxPrice:e,list:o,currency:"¥"},Object(C.c)(v.r.packageFeeInfo,a),y.settlementModel.setData({showDineTakeModal:!0}))},y.onDineTakeFun=Object(_e.a)((o=s()(i.a.mark((function e(t){return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,y.setState({data:Object(pt.a)(y.settlementModel.state.data,{dineTakeType:t})});case 2:y.onTablewareOrPackingModalConfirm({store:2!==t?2:1,take_out:1},y.settlementModel.state.isSelectedTableware,t),y.point("click","8.501.1.1",{dine_in:t?"takeaway":"self",packaging_method:t?1==t?1:2==t?3:2:null});case 4:case"end":return e.stop()}}),e,_)}))),function(e){return o.apply(this,arguments)}),300),y.onTablewareOrPackingModalConfirm=Object(_e.a)((r=s()(i.a.mark((function e(t,o,a){var n,r;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=y.tabsModel.state.selectMode,t&&((0,y.props.shoppingBagStore.setIsSelectPackingFee)(),y.selectedPackingRes=1===t[n],y.setState({selectPack:t})),n={isChoosedBag:y.selectedPackingRes},"number"==typeof a&&(n.dineTakeType=a),o&&(n.tablewareSwitchType=o),e.next=7,y.computedEdit(n);case 7:o&&y.setState({isSelectedTableware:o}),y.tablewareModalResolver&&(y.tablewareModalResolver(),y.tablewareModalResolver=void 0),y.settlementModel.cupSticker&&o!==y.settlementModel.state.isSelectedTableware&&(r=void 0===(n=y.settlementModel.cupSticker.list)?[]:n)&&r.length&&Je.a.showModal({content:"您定制的喜贴内容发生了变化，请重新定制后下单",cancelText:"取消",confirmText:"去定制",onConfirmPress:function(){y.onClickCupStickerClick()}});case 10:case"end":return e.stop()}}),e,_)}))),function(e,t,o){return r.apply(this,arguments)}),300),y.onPackingTablewareModalClose=(c=s()(i.a.mark((function e(t){var o,a,n,r,l,c,u;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,y.sleep();case 2:o=y.props.shoppingBagStore.packingFeeTakeawayDefaultSelect,a=(r=y.settlementModel).orderType,n=r.isTakeaway,l=(r=y.settlementModel.state).selectPack,c=r.isPackingModalForceShow,u=r.data.isShowBox,y.setState({isPackingModalShow:!1,isTablewareModalShow:!1},s()(i.a.mark((function e(){var r;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(y.payController.isPayClicked&&"tableware"===t&&n&&"S"!==a&&u&&!o&&!l.take_out)return y.setState({isPackingModalShow:!0,isPackingModalForceShow:!0},(function(){y.payController.isPayClicked=!1})),e.abrupt("return");e.next=3;break;case 3:if("tableware"!==t&&c)return e.next=6,y.initSelectPack();e.next=11;break;case 6:return y.setState({isPackingModalForceShow:!1,selectPack:r=e.sent}),y.computedEdit(r={isChoosedBag:1===r.take_out}),e.abrupt("return");case 11:case"end":return e.stop()}}),e,_)}))));case 7:case"end":return e.stop()}}),e,_)}))),function(e){return c.apply(this,arguments)}),y.onChooseActivityModalPress=(d=s()(i.a.mark((function e(t){var o,a;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:y.isUseJinxi=t,y.point("click","8.407.4.10",{if_discount:t?1:2}),o=y.settlementModel.jinxiPmsData,(a=y.props.pmsActivity.getPmsData(Re.a.SETTLEMENT))[10041002].needCheckActList=o,a[10041002].isUseMemberPlusPrivilege=y.isUseJinxi,y.edit({pmsData:a}),y.setState({isShowChooseActivityModal:!1});case 8:case"end":return e.stop()}}),e,_)}))),function(e){return d.apply(this,arguments)}),y.setActivityBubleStatus=function(e){y.settlementModel.setData({showActivityBuble:e})},y.checkMallOverAreaModal=function(){var e=y.settlementModel.state.mallAreaList,t=void 0===e?[]:e;return new Promise((function(e){t.length?(y.mallAreaModalResolver=e,y.setState({isMallAreaModalVisible:!0})):e(!0)}))},y.onMallAreaStayClick=function(){y.setState({isMallAreaModalVisible:!1}),y.mallAreaModalResolver&&y.mallAreaModalResolver(!1),y.mallAreaModalResolver=void 0},y.onMallLimitStayClick=function(){y.setState({isMallLimitModalVisible:!1})},y.calculateGiftCardPayment=function(){if(y.settlementModel.isGiftWalletSelected){var e=((t=y.settlementModel.state).giftWalletBalance||{}).giftCard,t=t.data.goCartPrice;if(e&&0===e.accountState)return e=Number(e.balance),Number.isNaN(e)||0===e?0:t<e?t:e}},y.calculateWalletPayment=function(){if(y.settlementModel.isGiftWalletSelected){var e,t=((o=y.settlementModel.state).giftWalletBalance||{}).cashStorage,o=o.data.goCartPrice;if(t&&0===t.accountState)return t=Number(t.balance)||0,e=y.calculateGiftCardPayment()||0,0<(o=Object(S.c)(o,e))?o<t?o:t:0}},y.getIsBirthday=s()(i.a.mark((function e(){var t,o;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Object(ne.p)();case 2:t=(o=(o=e.sent)||{}).code,o=o.data,0===t&&y.setState({isBirthday:o});case 5:case"end":return e.stop()}}),e,_)}))),y.onDeliveryInfoIconClick=function(){y.setState({showDeliveryInfoModal:!0})},y.onTaxrateInfoClick=function(){y.setState({showTaxrateInfoModal:!0})},y.onTaxrateInfoModalClose=function(){y.setState({showTaxrateInfoModal:!1})},y.onPackingModalShow=function(){var e=void 0===(e=(y.props.shoppingBagStore.shop.box_fee_vo||{}).boxFee)?0:e,t=(a=y.settlementModel).isTakeaway,o=[],a=((void 0===(a=a.state.data.products)?[]:a).forEach((function(e){var t,a=e.type,n=e.productName,r=e.quantity;3===a?(t=0,(a=e.comboMealPositions).forEach((function(e){e.productList.forEach((function(e){return e.hasBoxFee&&(t+=e.quantity)}))})),t&&o.push({productName:n,quantity:r,boxCount:t})):e.hasBoxFee&&o.push({productName:n,quantity:r,boxCount:1})})),{isTakeaway:t,boxPrice:e,list:o,currency:"¥"});Object(C.c)(v.r.packageFeeInfo,a),t?f.a.navigateTo({url:v.u.packageFee}):y.setState({isPackingModalShow:!0,isPackingModalForceShow:!1})},y.onDeliveryInfoModalClose=function(){y.setState({showDeliveryInfoModal:!1})},y.onGoRemark=function(){f.a.navigateTo({url:v.u.remark+`?remark=${y.settlementModel.state.heyTeaRemark}&&selectMode=`+y.tabsModel.state.selectMode}),y.point("click","1.12.3.4")},y.onAntsAboutModal=function(){Je.a.showModal({title:"蚂蚁森林能量攻略",content:"您可以在蚂蚁森林首页查看蚂蚁森林能量具体攻略内容",showCancel:!1,confirmText:"我知道了"})},y.onNewBenefitClick=function(){y.point("show","1.12.1.1"),y.point("click","8.149.6.1"),y.onClickMemberPrivilege()},y.onClickMemberPrivilege=function(){var e=(t=y.settlementModel).selectedBenefitNo,t=t.memberPrivilegeList;ye.b.getInstance().privilegeList=t,ye.b.getInstance().selectedBenefitNo=e,y.point("click","8.151.4.1"),f.a.navigateTo({url:v.u.memberPrivilege})},y.onSettlementEntranceItemClick=function(){y.setState({isTablewareModalShow:!0})},y.onHeaderBack=function(){var e=y.settlementModel.state.cupStickerOption;e&&e.cupStickerUsage?Je.a.showModal({content:"返回点单页会清除已定制喜贴。",cancelText:"取消",confirmText:"确定返回",confirmColor:"#DBA871",onConfirmPress:function(){return f.a.navigateBack()}}):f.a.navigateBack()},y.toggleWalletBubbleTip=(h=s()(i.a.mark((function e(t){var o;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(o=y.props.shoppingBagStore.shop,Object(v.p)(""+o.id)){e.next=3;break}return e.abrupt("return");case 3:return e.next=5,y.sleep(150);case 5:t&&y.point("show","8.303.3.1");case 6:case"end":return e.stop()}}),e,_)}))),function(e){return h.apply(this,arguments)}),y.toggleWalletActivityTip=function(e){e&&y.point("show","8.303.3.2",{prompt_context:e}),y.setState({walletActTip:e})},y.getWalletBubbleTipApi=s()(i.a.mark((function e(){var t,o,a,n,r,s;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t=(a=y.settlementModel.state).data.goCartPrice,o=(a=a.giftWalletBalance||{}).cashStorage,a=a.balance,o&&0===o.accountState&&Number(o.balance),e.prev=5,e.next=8,Object(Q.pb)();case 8:0===(r=e.sent).code&&r.data&&(n=(r=r.data).settlementBottomTitle,r=r.settlementPageTitle,s=!(s=Number(a)>=t)&&o&&2!==o.accountState&&1!==o.accountState,y.toggleWalletActivityTip(r||""),s&&r?y.setState({walletTipBubble:""},(function(){return y.couponPackageController.observerCouponPackage(n,"wallet",".cs","#wallet-entry")})):y.setState({walletTipBubble:""})),e.next=15;break;case 12:e.prev=12,e.t0=e.catch(5),Ie.a.pointScriptError({error:e.t0,page:"src/pages/index/cloud_settlement/index.tsx"});case 15:case"end":return e.stop()}}),e,_,[[5,12]])}))),y.onWalletBubbleTipClick=function(){y.setState({scrollIntoView:"wallet-entry"}),y.toggleWalletBubbleTip(""),y.point("click","8.303.3.1")},y.onWalletActivityClick=function(){y.point("click","8.303.3.2",{prompt_context:y.settlementModel.state.walletActTip}),f.a.navigateTo({url:v.u.wallet})},y.getWalletPasswordSwitchApi=s()(i.a.mark((function e(){var t,o;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Object(Q.ob)();case 2:o=(t=e.sent).code,t=t.data,0===o&&y.setState({isWalletPasswordFree:o=t.isOpen});case 5:case"end":return e.stop()}}),e,_)}))),y.changeRemark=function(e,t){y.isAutoRemark=!!t,y.settlementModel.setData({heyTeaRemark:e})},y.setShowChooseActivityModal=function(e,t){e&&(y.point("show","8.407.4.9",{if_prompt:t?1:2}),y.point("click","8.407.4.8",{if_prompt:t?1:2})),y.settlementModel.setData({isShowChooseActivityModal:e})},y.pointEventFlag={},y.pointJinxiCoupon=function(e){y.pointEventFlag&&!y.pointEventFlag["8.408.5.3-"+e]&&(y.point(e,"8.408.5.3"),y.pointEventFlag["8.408.5.3-"+e]=1)},y.onClickOpenPaidMember=s()(i.a.mark((function e(){var t,o,n,r,s;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t=(o=y.settlementModel.state).choosedOpenPaidMember,o=o.paidMemberRecommendData,r=(r=y.props.pmsActivity.checkHasAcitivity)(),s=y.couponController.selectCouponList.length,r=!r&&!s&&!t,s=(n=void 0===(n=(n=y.couponPackageController||{}).defaultPaidRecommentCoupons)?[]:n).map((function(e){return e.couponNo})),y.point("click","8.408.5.2",{handle_type:t?1:0}),r&&s.length&&y.pointJinxiCoupon("show"),e.next=11,y.edit(t?{isChooseRecommend:!1,recommendSubmitForm:void 0}:{recommendSubmitForm:{couponNo:r?s:[],virtualItemType:5,virtualOrderItemList:[{productId:o.productId,skuId:o.skuId,quantity:1}]},isChooseRecommend:!0});case 11:y.settlementModel.updateModel({useDefaulPaidMemberCoupon:r,paidMemberRecommendData:a()({},o,{selectedCoupons:r?y.couponPackageController.defaultPaidRecommentCoupons:[]})});case 12:case"end":return e.stop()}}),e,_)}))),y.onClickOpenPaidMemberXieyi=s()(i.a.mark((function e(){var t;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Object(yt.e)();case 2:0===(t=e.sent).code&&(t=t.data&&t.data.find((function(e){return 16===e.type})))&&t.path&&Object(_t.a)(t.path);case 4:case"end":return e.stop()}}),e,_)}))),y.onClickOpenPaidMemberDesc=function(){f.a.navigateTo({url:v.u.PreviewPremiumMember});var e=y.props.user.memberCenterInfo;y.point("click","8.408.5.1",{activation_status:e&&e.memberPlus?e.memberPlus.memberStatus:0})},y}q=q.a,c()(gt,q),t()(gt,[{key:"componentDidShow",value:function(){var e=((e=(t=this.props).shoppingBagStore).shop||{}).id,t=(t.user.memberExpInfo||{}).level;this.handleCancelAirportPay(),this.pageDidHideFlag&&this.onAfterPageHideWillDidShow(),this.updateTopCupStickerButton(),Object(Ze.g)(e),e=(void 0===(e=(this.props.pmsActivity||{}).shoppingBagDetailActivityTip)?[]:e).some((function(e){return e.isSatisfy})),this.point("show","1.12.3.2",{include_activity_item:e,spell_list:"false",level:t}),this.pageDidHideFlag=!1}},{key:"onAfterPageHideWillDidShow",value:function(){var e=this.settlementModel.sProducts;e.length&&this.orderTimeController.getOrderMakeAndWait(e)}},{key:"componentDidHide",value:function(){this.pageDidHideFlag=!0}},{key:"componentWillMount",value:function(){this.willMountTime=Date.now(),Object(C.c)(v.r.makeOrderInfo,{}),this.eventController.bindEventHandle(),this.eventController.bindReactionHandle(),this.initialize()}},{key:"componentWillUnmount",value:function(){this.removeEvent("remark"),ye.b.getInstance().makingOrder=null,ye.b.getInstance().orderCouponParam=null,ye.b.getInstance().selectedOrderCoupons=null,ye.b.getInstance().priorityParam=null,ye.b.getInstance().selectedBenefitNo=null,ye.b.getInstance().cupSticker=null,Object(C.c)(v.r.cupSticker,null),this.againOrderRemarksReaction&&this.againOrderRemarksReaction(),this.props.pmsActivity.setScene(dt.a.Null),Xe.b.setBP(null)}},{key:"removeEvent",value:function(e){this.EventBus[e]&&this.EventBus[e].remove()}},{key:"handleError",value:function(e){var t=e.errCode;return e=e.errMsg,t===ft.a.ProductQuantityLimit&&e?(Je.a.showToast({title:e}),!0):!(t!==ft.a.SaleOutBag||!e||(Je.a.showToast({title:e}),0))}},{key:"cupStickerDiff",value:function(e){var t,o,a;e=e.products,this.settlementModel.showCupChageTipsFlag||this.settlementModel.cupSticker&&(t=void 0===(t=this.settlementModel.cupSticker.list)?[]:t,o=[],a=0,e.forEach((function(e){0===e.type&&(a+=e.quantity,o.push(e.sort)),3===e.type&&e.comboMealPositions.forEach((function(t){t.productList.forEach((function(t){a+=e.quantity,o.push(t.sort)}))}))})),t.filter((function(e){return o.includes(e.uniqueId)})).length===a&&Array.from(new Set(t.map((function(e){return e.uniqueId})))).length===o.length||(this.settlementModel.showCupChageTipsFlag=!0,Je.a.showModal({content:"定制的喜贴内容发生了变化，请确认后再下单",showCancel:!1,confirmText:"知道了"})))}},{key:"showDeleteProductReasons",value:function(e){var t=this,o=!1;if(e.deleteProducts&&e.deleteProducts.length){var n,r=this.settlementModel.isTakeaway,i=function(e){return{msg:e,products:[],alertParams:1<arguments.length&&void 0!==arguments[1]?arguments[1]:{}}},s={NO_SALE:i((function(e){return Be.a.template(t.i18n("settlement","sett_being_not_enough"),{product:e})})),NO_SCENE:i((function(e){return Be.a.template(r?t.i18n("settlement","sett_tip_no_delivery"):"「<@name@>」不支持自取, 将为你删除此类商品，请重新选择饮品",{name:e})})),NOT_IN_MENU:i("由于门店菜单更新，部分商品已下架，请您重新确认下单商品"),SHOP_BUSY:i(this.i18n("settlement","sett_order_code_1212")),MALL_NO_SALE:i("百货商品不可售"),TAKEAWAY_NOT_SUPPORT:i("顶部「椰霜」新鲜现打，外卖配送过程中易融易塌影响口感，暂不支持外卖，请重新选购。")};for(n in e.deleteProducts.forEach((function(e){s[e.delType]&&s[e.delType].products.push(e)})),s){var l,c=s[n];c.products.length&&(l=c.products.map((function(e){return e.name||e.productName})).join("，"),l="function"==typeof c.msg?c.msg(l):c.msg||"")&&(o=!0,Je.a.showModal(a()({onConfirmPress:function(){f.a.navigateBack()}},c.alertParams,{content:l,showCancel:!1,confirmColor:"#DBA871",confirmText:p()(gt.prototype.__proto__||Object.getPrototypeOf(gt.prototype),"i18n",this).call(this,"settlement","common_ok")})))}}return o}},{key:"computedEdit",value:(ct=s()(i.a.mark((function e(t){var o;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=3,this.edit(t);case 3:return o=e.sent,e.next=6,this.couponController.fetchTeaUsableCoupons();case 6:if(e.sent)return e.next=10,this.edit();e.next=10;break;case 10:return e.abrupt("return",o);case 11:case"end":return e.stop()}}),e,this)}))),function(e){return ct.apply(this,arguments)})},{key:"reportPVPerf",value:function(){var e=this;Object(mt.a)(this.$context.getScope(),".cs >>> #order-time-box",3).then((function(){var t=Date.now()-e.willMountTime;Object(mt.b)(2009,t)}))}}]),q=gt;var bt=Object(d.a)([Object(y.c)({models:{SettlementModel:x,TabsModel:T,OrderTimeModel:B,ShowcaseModel:L,CouponModel:D,CouponPackageModel:F,PayModel:R},controllers:{TabsController:Fe,OrderTimeController:je,CouponController:ve,PrivilegeController:xe,CouponPackageController:de,PayController:st,EventController:Le,PaymentBoxController:J,PackagingBagController:Ge}})],q),kt=(o(1386),o(1387),o(114)),vt=(q=o(213),o.n(q)),Ct=(q=o(143),o.n(q)),St=o(19),Pt=o(28),wt=o(72),Mt=o(13),Tt=o(146),Ot=Object(g.c)("img/settlement/takeaway-sett-ic1.png"),xt=Object(g.c)("img/settlement/takeaway-sett-ic6.png");function At(){var e,t,o=this;l()(this,At);for(var a=arguments.length,n=Array(a),r=0;r<a;r++)n[r]=arguments[r];return(t=e=u()(this,(t=At.__proto__||Object.getPrototypeOf(At)).call.apply(t,[this].concat(n)))).$usedState=["anonymousState__temp107","anonymousState__temp108","anonymousState__temp109","anonymousState__temp110","anonymousState__temp111","anonymousState__temp112","anonymousState__temp113","anonymousState__temp114","anonymousState__temp115","$compid__2139","$compid__2140","$compid__2141","$compid__2142","$compid__2143","$compid__2144","$compid__2145","loading","scrollIntoView","isPc","products","anonymousState__temp78","anonymousState__temp79","anonymousState__temp80","anonymousState__temp81","anonymousState__temp82","anonymousState__temp83","anonymousState__temp84","anonymousState__temp85","anonymousState__temp86","optimiseCoupanPackagePos","anonymousState__temp87","anonymousState__temp88","anonymousState__temp89","anonymousState__temp90","anonymousState__temp91","anonymousState__temp92","anonymousState__temp93","anonymousState__temp94","anonymousState__temp95","mallProducts","isTakeaway","anonymousState__temp96","anonymousState__temp97","anonymousState__temp98","hasProducts","anonymousState__temp99","anonymousState__temp100","showPackingMoalTip","anonymousState__temp101","showWalletBottomTip","anonymousState__temp102","showAdvBanner","anonymousState__temp103","anonymousState__temp104","showBottomBar","anonymousState__temp105","anonymousState__temp106","data","showNetError","shoppingBagStore","__fn_onHeyteaTakeSelectClick","user","pmsActivity","__fn_on"],e.config={navigationStyle:"custom",disableScroll:!0,usingComponents:{specialstoredetail:"../../../subPackageComponent/SpecialStoreDetail",dinetakeentrance:"../../../subPackageComponent/DineTakeComponents/DineTakeEntrance",dinetakemodal:"../../../subPackageComponent/DineTakeComponents/DineTakeModal"},componentPlaceholder:{specialstoredetail:"view",dinetakeentrance:"view",dinetakemodal:"view"}},e.i18n=function(t,o){return e.settlementController?e.settlementController.i18n(t||"settlement",o):""},e.onJinxiBubleClick=function(){(0,e.settlementController.setJinxiBubleStatus)(!e.settlementModel.isShowJinxiBuble)},e.closeJinxiBuble=function(){(0,e.settlementController.setJinxiBubleStatus)(!1)},e.onAcInterfaceClick=function(){var t=(o=e.settlementController).setShowChooseActivityModal,o=o.setActivityBubleStatus;t(!0,e.settlementModel.state.showActivityBuble),o(!1)},e.onHandleBack=s()(i.a.mark((function t(){var a,n,r,s,l,c,u,p;return i.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=(r=e.settlementModel).isTakeaway,n=r.setShowNewCusGiftLeaveModal,r=r.newCusGiftLeaveMoney,s=e.settlementModel.state.isChoosedNewCusGiftCoupon,l=e.settlementController.onHeaderBack,c=new Date,u=c.getFullYear(),p=c.getMonth()+1,c=c.getDate(),u=u+p+c,t.next=10,f.a.getStorageSync(v.r.isShowSettlementLeaveModal);case 10:if(t.t0=t.sent,t.t0){t.next=13;break}t.t0="";case 13:p=t.t0,s&&!p||s&&p&&p!==u&&r?(n(!0),f.a.setStorageSync(v.r.isShowSettlementLeaveModal,u)):l(),Mt.a.postUserBase({type:"click",eventId:"8.500.2.4",data:{dine_in:a?"takeaway":"self",spell_list:"false"}});case 17:case"end":return t.stop()}}),t,o)}))),e.reportCoupon=function(t){var o=e.couponModel.state||{},a=o.teaUsableCouponNum;void 0!==a&&(Mt.a.postUserBase({type:t,eventId:"8.500.2.2",data:{available_coupon_cnt:a,if_mutual_exclusion:o.isActivityExclusionRule,dine_in:(e.settlementModel||{}).isTakeaway?"takeaway":"self",spell_list:"false"}}),e.hasExposeCoupon=!0)},e.reportVip=function(t){var o=(a=e.settlementModel||{}).isTakeaway,a=a.memberPrivilegeList.filter((function(e){return e.useIs})).length;Mt.a.postUserBase({type:t,eventId:"8.500.2.3",data:{available_privilege_cnt:a,dine_in:o?"takeaway":"self",spell_list:"false"}}),e.hasExposeVip=!0},e.$AF0Map={},e.customComponents=["SettTips","HeaderAddress","OrderTime","HeyteaLists","EnterpriseDiscount","Showcase","PackagingBagEntrance","SettlementEntranceItem","HeyteaImage","ModeItem","CouponPackage","UserAddress","RotateView","MixPay","PackingOrTablewareModal","SheetContentModal","DeliveryFeeInfoModal","PayConfirmModal","WalletPop","ExpsIntegralInfoModal","ShopConfirmationModal","ListModal","CouponPackageModal","SettleChooseActivityModal","ChooseTakeawayShop","Modal","Skeleton","HeyteaComponents","Navbar","PhonePut","NetWorkError","Maintain","IconImage"],u()(e,t)}q=m.PureComponent,c()(At,q),t()(At,[{key:"_constructor",value:function(){p()(At.prototype.__proto__||Object.getPrototypeOf(At.prototype),"_constructor",this).apply(this,arguments),this.tablewareEntranceSubtitle="",this.hasExposeCoupon=!1,this.hasExposeVip=!1,this.$$refs=new f.a.RefsArray}},{key:"componentWillMount",value:function(){}},{key:"componentDidMount",value:function(){Object(C.b)(v.r.cupSticker),this.screenHeight=Object(St.f)().windowHeight,f.a.setNavigationBarTitle({title:this.i18n("","sett_page_title")})}},{key:"componentDidUpdate",value:function(){this.props.shoppingBagStore.isMainlandShop&&(this.hasExposeCoupon||this.reportCoupon("show"),this.hasExposeVip||this.reportVip("show"))}},{key:"_createSettlementTipData",value:function(e){var t=this;return function(){var e=t.settlementModel.isTakeaway,o=t.props.shoppingBagStore.shop.health_report_switch;return o&&e?{health_report_switch:o,isTakeaway:e}:null}}},{key:"_createTabsData",value:function(e){var t=this;return function(){var e=t.tabsModel.state.selectMode,o=t.props.shoppingBagStore.shop.is_takeaway_station,a=wt.a.isOverseas,n=[{mode:k.c.STORE,name:t.i18n("","sett_tab_self_pick")},{mode:k.c.TAKEOUT,name:t.i18n("","sett_tab_takeaway")}];return e===k.c.TAKEOUT&&o&&n.shift(),a&&n.pop(),{loopArray685:n.map((function(o,a){var r=(o={$original:Object(m.internal_get_original)(o)}).$original.mode,i="tabs-box-item",s=(r===e&&(i+=" tabs-box-item-active"),1===n.length&&(i+=" tabs-box-item-only"),a="beadz"+a,t.$AF0Map[a]=function(){t.tabsController.onHeyteaTakeSelectClick(r)},r===e?Object(g.c)("/img/settlement/"+(r===k.c.STORE?"position-take-self-2":"position-take-out-2")+".svg?v=2",-1):null);return{mode:r,classname:i,_$indexKey:a,$LS__temp2:s,$original:o.$original}})),tabArr:n,selectMode:e}}}},{key:"_createTakeInfoData",value:function(e){var t=this;return function(){var o=Object(m.genCompid)(e+"$compid__2102"),a=(o=r()(o,2))[0],n=(o=o[1],(t.tabsModel.state||{}).takeawayBubble),i=(s=t.tabsModel.state||{}).selectMode,s=s.heyteaAddress,l=(p=0<(void 0===(p=(void 0===(p=(t.settlementModel.state||{}).data)?{}:p).mallProducts)?[]:p).length)?" cs-contain-box__combine-top":"",c=(u=t.props.shoppingBagStore).shop,u=0!==(void 0===(u=(u.takeawayData||{}).addressList)?[]:u).length,p=Object(m.internal_inline_style)(p?{borderRadius:0}:{});return l=_()("cs-tabs",l),m.propsManager.set({shop:c,selectMode:i,activityNo:"",heyteaAddress:s},o,a),{anonymousState__temp3:p,anonymousState__temp4:l,$compid__2102:o,takeawayBubble:n,hasAddress:u}}}},{key:"_createOrderTimeData",value:function(e){var t=this;return function(){var o=Object(m.genCompid)(e+"$compid__2103"),a=(o=r()(o,2))[0],n=(o=o[1],(f=t.settlementModel.state||{}).isMakeQueue),i=void 0===(i=(l=void 0===(l=f.data)?{}:l).mallProducts)?[]:i,s=void 0===(s=l.products)?[]:s,l=void 0===(l=l.teaCount)?0:l,c=f.takeawayRemind,u=f.dataResult,p=(f=t.orderTimeModel.state||{}).priorityObj,d=f.orderMakeWaitLoaded,f=f.orderMakeWaitInfo,h=(y=t.settlementModel).selectedBenefitNo,_=y.isTakeaway,y=y.memberPrivilegeList,g=t.couponController.selectedTeaCoupons,b=(S=t.orderTimeController).onOrderTimeInfoClick,k=S.setState,v=(C=t.privilegeModel.state||{}).showNewTips,C=C.newBenefitLeftTimes,S=(S=t.privilegeController.getUsePriority)(),P=f.wait_time,w=f.takeaway_min_interval,M=f.isEstimateTime,T=f.mins,O=0<i.length,x=t.props.shoppingBagStore.shop,A=(t.tabsModel.state||{}).selectMode;return u=y&&y.find((function(e){return"1010001"===e.benefitNo})),y=!(!u||!u.useIs),t.$AF1=b,u=function(e){return k({specialShopDetailInfoShow:e})},m.propsManager.set({shop:x,isPriority:S,orderMakeWaitLoaded:d,waitTime:P,showNewTips:v&&y,newProductBenefitTimes:C,newBenefitClick:t.settlementController.onNewBenefitClick,selectMode:A,isTakeaway:_,selectedBenefit:h,takeawayMin:T,heyteaGoodsCount:l,takeaway_min_interval:w||void 0,onInfoClick:t.$AF1,coupons:g,products:s,mallProducts:i,setSpecialShopDetailInfoShow:u,isHasPriorityBenefit:S,orderMakeWaitInfo:f,priorityObj:p,isMakeQueue:n,isEstimateTime:M,takeawayRemind:c},o,a),{anonymousState__temp5:u,$compid__2103:o,isCombineBox:O,isTakeaway:_}}}},{key:"_createDineTakeEntranceData",value:function(e){var t=this;return function(){var e=(o=void 0===(o=(r=t.settlementModel.state||{}).data)?{}:o).dineTakeoutSwitch,o=o.dineTakeType,a=(n=t.settlementModel).isTakeaway,n=n.getPackingOrTablewareData.price,r=!r.dataResult.code&&(r.initLoading||!t.showcaseModel.state.showcaseFetched);return{anonymousState__temp6:!e||a||r?null:Object(m.internal_inline_style)({paddingBottom:"12px",position:"relative"}),anonymousState__temp8:!e||a||r?null:{dineTakeType:o,price:n,onTypeClickFunCallBack:t.settlementController.onDineTakeTabClickFun},dineTakeoutSwitch:e,isTakeaway:a,loading:r}}}},{key:"_createGoodsListData",value:function(e){var t=this;return function(){var o=Object(m.genCompid)(e+"$compid__2104"),a=(o=r()(o,2))[0],n=(o=o[1],(i=(f=t.props).shoppingBagStore).isMainlandShop),i=i.takeoutAddress,s=(c=t.settlementModel).isTakeaway,l=c.jinxiPmsData,c=c.isShowJinxiBuble,u=(d=t.settlementModel.state||{}).data,p=d.isBirthday,d=d.isSelectedTableware,f=(u=void 0===(u=(u=u||{}).products)?[]:u,-1!==[1,2,3,4,5].indexOf(f=(f.user||{}).memberExpInfo.level)&&p),h=(p=t._createPackFeeData(e+"beaezzzzzz")(),s?t._createDeliveryFeeData(e+"beafzzzzzz")():null),_=f&&n?Object(g.c)("img/my/member_code/birth_banner1.png"):null;return i=Boolean(i),l=Boolean(l),m.propsManager.set({unit:"¥",products:u,isSelectedTableware:d,isTakeaway:i,hasActivityInterface:l,showJinxiBuble:c,onJinxiBubleClick:t.onJinxiBubleClick},o,a),{anonymousState__temp11:_,anonymousState__temp12:i,anonymousState__temp13:l,$compid__2104:o,isShowBirthImg:f,isMainlandShop:n,anonymousState__temp9:p,isTakeaway:s,anonymousState__temp10:h}}}},{key:"_createEnterPriseData",value:function(e){var t=this;return function(){var o,a,n=Object(m.genCompid)(e+"$compid__2105"),i=(n=r()(n,2))[0],s=(n=n[1],(a=t.props.shoppingBagStore).takeoutAddress);return!(a=a.shop.shop_enterprise_discount_activity_info)||s?null:(m.propsManager.set({icon:(o=a||{}).orderDiscountIcon,title:o.orderDiscountCopywriting,desc:o.orderDiscountDesc},n,i),{$compid__2105:n,shop_enterprise_discount_activity_info:a,takeoutAddress:s})}}},{key:"_createShowcaseData",value:function(e){var t=this;return function(){var o=Object(m.genCompid)(e+"$compid__2106"),a=(o=r()(o,2))[0];return m.propsManager.set({goodsList:t.settlementModel.state.data.products,settlementPending:t.settlementModel.state.settlementPending,onChange:t.showcaseController.onShowcaseChange,onGetList:t.showcaseController.getList},o=o[1],a),{$compid__2106:o}}}},{key:"_createPackFeeData",value:function(e){var t=this;return function(){var o=Object(m.genCompid)(e+"$compid__2107"),a=(o=r()(o,2))[0],n=(o=o[1],t.settlementModel.isTakeaway),i=t.settlementModel.state,s=void 0===(s=(c=i.data).boxPrice)?0:s,l=c.isShowBox,c=c.dineTakeoutSwitch;return!l||!n&&c||m.propsManager.set({selectMode:t.tabsModel.state.selectMode,selectPack:i.selectPack,packPrice:s,onClick:t.settlementController.onPackingModalShow,currency:"¥",city_code:(t.props.shoppingBagStore.shop||{}).city_code},o,a),{$compid__2107:o,isShowBox:l,isTakeaway:n,dineTakeoutSwitch:c,boxPrice:s}}}},{key:"_createTablewareData",value:function(e){var t=this;return function(){var o,a=Object(m.genCompid)(e+"$compid__2108"),n=(a=r()(a,2))[0],i=(a=a[1],(o=t.settlementModel.state).isSelectedTableware);return(o=(o.data.tablewareInfo||{}).isShowOption)?(t.tablewareEntranceSubtitle=t.settlementModel.getPackingOrTablewareData.entranceSubtitle,m.propsManager.set({onClick:t.settlementController.onSettlementEntranceItemClick,tablewareSwitchType:i,subtitleText:t.tablewareEntranceSubtitle,selectedColor:"#000"},a,n),{$compid__2108:a,isShowOption:o}):null}}},{key:"_createDeliveryFeeData",value:function(e){var t=this;return function(){var o=Object(m.genCompid)(e+"$compid__2109"),a=(o=r()(o,2))[0],n=(o=o[1],(u=t.settlementModel.state.data.takeawayDeliveryFee||{}).deliveryRealOriginPrice),i=((i=(i=(l=t.props).shoppingBagStore).deliveryFeeInfo)||{}).delivery_settlement_tips,s=(l=(l=l.pmsActivity.settFreightColumnInfo)||{}).label,l=void 0===(l=l.freightDiscount)?0:l,c=(s=(u=void 0===(u=u.deliveryMemberPrice)?0:u)?"星球会员专享优惠":void 0===s?"":s,n),u=(n=Object(S.c)(n,u,l),t.i18n("code","sett_delivery_fee"));return l=Object(g.c)("/img/common/icon/help.png"),t.$AF2=t.settlementController.onDeliveryInfoIconClick,m.propsManager.set({className:"cs-delivery-info-icon",src:l,onClick:t.settlementController.onDeliveryInfoIconClick},o,a),{anonymousState__temp14:u,anonymousState__temp15:l,$compid__2109:o,deliveryPrice1:c,deliveryPrice2:n,delivery_settlement_tips:i,deliveryActLable:s,currency:"¥"}}}},{key:"_createActivityInfoData",value:function(e){var t=this;return function(){var o=Object(m.genCompid)(e+"$compid__2110"),a=(o=r()(o,2))[0],n=(o=o[1],(u=t.settlementModel).jinxiPmsData),i=t.settlementModel.state.showActivityBuble,s=t.props.shoppingBagStore.jinxiMemberStatus,l=t.settlementController.setActivityBubleStatus,c=n?+n.totalDiscountAmount?"-"+u.currency+n.totalDiscountAmount:"已获得赠品":"0",u=n?Object(g.c)("/img/new_member/premium_memberV2/ac_tag.png"):null,p=n?t.i18n("common","common_activity_discount"):null,d=(t.$AF3=function(){return l(!1)},i&&n?Object(g.c)("./img/common/icon/black_arrow.png"):null),f=i&&n?Object(g.c)("./img/common/icon/buble_close.png"):null;return n&&m.propsManager.set({prefixIcon:u,title:p,name:s?"不使用活动优惠":c,isPlaceholder:!!s,showArrow:!0,onClickHandle:t.onAcInterfaceClick},o,a),{anonymousState__temp16:u,anonymousState__temp17:p,anonymousState__temp18:d,anonymousState__temp19:f,$compid__2110:o,jinxiPmsData:n,showActivityBuble:i}}}},{key:"_createPrivilegeData",value:function(e){var t=this;return function(){var o,a,n,i,s,l=Object(m.genCompid)(e+"$compid__2111"),c=(l=r()(l,2))[0],u=(l=l[1],t.privilegeController.onPrivilegeClick),p=(d=(f=t.props).shoppingBagStore).isMainlandShop,d=d.jinxiMemberStatus,f=f.user.isGuest,h=(_=t.settlementModel).selectedBenefit,_=_.memberPrivilegeList;return p?(o=_.filter((function(e){return e.useIs})).length,_=_.filter((function(e){return e.useIs})).every((function(e){return e.benefitNo!==re.a.newProductPriority})),i=void 0===(i=(h=h||{}).benefitName)?"":i,a=h.percentAmount,a=(h=h.benefitNo)&&a?"-¥"+a:"",f=o?_&&d?"特权不与金喜价同享":o+"项特权可用":f?"非会员无法享受特权":t.i18n("settlement","sett_null_vip_tip1"),n=!i&&o,i=i||f,f=!!(d&&o&&_)||!o,_=function(){t.reportVip("click"),u()},s=Object(g.c)("/img/common/vipV3x2.png"),t.$AF4=_,m.propsManager.set({title:"贵宾特权",prefixIcon:s,showArrow:!0,discountVal:a,name:i,isPlaceholder:f,arrowType:d?h===re.a.newProductPriority?"gold":"gray":!n&&o?"gold":"gray",onClickHandle:t.$AF4},l,c),{anonymousState__temp20:s,$compid__2111:l,isMainlandShop:p}):null}}},{key:"_createCouponsData",value:function(e){var t=this;return function(){var o=Object(m.genCompid)(e+"$compid__2112"),a=(o=r()(o,2))[0],i=(o=o[1],t.props.shoppingBagStore.jinxiMemberStatus),s=(c=t.couponController).onSelectTeaCouponClick,l=c.selectedTeaCoupons,c=c.filterCoupon,u=(d=t.settlementModel.state||{}).data,p=d.choosedOpenPaidMember,d=d.paidMemberRecommendData,h=(y=t.couponModel.state||{}).teaUsableCouponNum,y=y.isActivityExclusionRule,b=(C=t.couponPackageModel.state||{}).couponPackageSelected,k=C.cpSelectedTip,v=void 0===(v=(void 0===(v=(C=C.couponPackage||{}).recommendData)?{}:v).skus)?[]:v,C=(v=r()(v,1)[0],void 0===(C=(((C=C.couponPackageDiscountResponse)||{}).maxDiscountInfoDTO||{}).maxDiscountCouponList)?[]:C),P=(v=(v=void 0===(v=(v||{}).couponDetailList)?[]:v).reduce((function(e,t){return e+t.couponNum}),0),b=(h||0)+(b?v:0)+(p&&d&&d.usableCount?d.usableCount:0),void 0===(P=(u=u||{}).couponPrice)?0:P),w=(u=void 0===(u=(u.takeawayDeliveryFee||{}).deliveryCouponPrice)?0:u,t.i18n("settlement","common_heyTea_coupon")),M="",T=!1,O=!1,x="",A=!1,B=!1,I=0;return u=Object(S.d)(u,P)?"-¥"+Object(S.d)(u,P):"",P=b&&!l.length,p&&d&&d.selectedCoupons.length?y?(M=t.i18n("settlement","sett_f_coupon_tip"),T=!0):0===(d=(p=[].concat(n()(l),n()(d.selectedCoupons)).filter((function(e){return 4===e.type_num&&(A=!0),4!==e.type_num}))).length)&&A?M="享优先制作":1===d&&A?M=p[0].id?"享优先制作":(O=B=!0,p[0].couponName):1===d&&(O=B=!0,M=p[0].couponName):h&&y?(M=t.i18n("settlement","sett_f_coupon_tip"),T=!0):P?(O=!1,M=i?"不与金喜价同享":Be.a.template(t.i18n("settlement","sett_coupon_useing"),{num:b}),T=1===i):0===b?(O=!1,M=t.i18n("settlement","sett_coupon_no_useing"),T=!0):l.some((function(e){if(e.couponSourceTag===fe.d.MEMBER_PREMIUM)return x=e.name,!0}))?(O=!i,M=i?"不与金喜价同享":x,T=1===i,l.some((function(e){return 4===e.type_num}))&&(A=!0)):l.some((function(e){if(e.identifyLabel===fe.d.JINXI_MEMBER)return x=e.name,!0}))?(O=!i,B=!0,M=i?"不与金喜价同享":x,T=1===i,l.some((function(e){return 4===e.type_num}))&&(M=x,T=!(O=A=!0)),I=l.filter((function(e){return e.identifyLabel===fe.d.JINXI_MEMBER})).length):l.some((function(e){return 4===e.type_num}))&&(T=!(M="享优先制作")),d=function(){t.reportCoupon("click"),s()},f.a.eventCenter.on("renderCustomNamebeacz",(function(e){f.a.shallowEqual(e,t.renderCustomNamebeacz)||(t.renderCustomNamebeacz=e,t.setState({}))})),p={anonymousState__temp116:"s-paid-member-coupon "+(B?"coupon-jinxi":""),anonymousState__temp117:B?`${1<I?"金喜卡专享券":M}${1<I?" * ":""} `:null,useJinxiCoupon:B,useJinxiCouponNum:I,showSubTag:A,_name:M},b=Object(g.c)("/img/common/vipTitleCardx2.png"),l=void 0===h,i=(!!i||y)&&Boolean(P),t.$AF5=d,y=_()("cs-mall-feature-tip",k&&"show"),P=c(C,!0).length?"，并为你选择最佳优惠":"",m.propsManager.set({title:w,prefixIcon:b,showArrow:!0,name:M,customName:O,loadingName:l,teaUsableCouponNum:h,isShowCouponNum:i,discountVal:u,isPlaceholder:T,arrowType:"gray",onClickHandle:t.$AF5},o,a),{anonymousState__temp22:b,anonymousState__temp23:l,anonymousState__temp24:i,anonymousState__temp25:y,anonymousState__temp26:P,$compid__2112:o,anonymousState__temp21:p,couponPackageNum:v}}}},{key:"_createCouponPackageData",value:function(e){var t=this;return function(){var o,a=Object(m.genCompid)(e+"$compid__2113"),n=(a=r()(a,2))[0],i=(o=t.couponPackageModel.state).couponPackageSelected,s=t.couponPackageController,l=s.onCPClick,c=(o=o.couponPackage||{}).canUse,u=o.recommendData,p=function(e){return l(e,0)};return m.propsManager.set({checked:i,canUse:void 0!==c&&c,channel:"settlement",validPeriodActivate:void 0===(o=o.validPeriodActivate)?"":o,recommendData:u,teaUsableCouponNum:t.couponModel.state.teaUsableCouponNum||0,showModal:s.onShowCouponPackageClick,switchCouponPackage:p},a=a[1],n),{anonymousState__temp27:p,$compid__2113:a,recommendData:u}}}},{key:"_createRemarkData",value:function(e){var t=this;return function(){var o=Object(m.genCompid)(e+"$compid__2114"),a=(o=r()(o,2))[0],n=(o=o[1],t.settlementModel.state.heyTeaRemark),i=t.tabsModel.state.selectMode,s=t.i18n("","sett_remark2");return n=n||t.i18n("remark",i===k.c.STORE?"remark_default":"remark_no_contact"),m.propsManager.set({title:s,name:n,customNameCss:"remark",isPlaceholder:!0,onClickHandle:t.settlementController.onGoRemark},o,a),{anonymousState__temp28:s,anonymousState__temp29:n,$compid__2114:o}}}},{key:"_createMallAddressData",value:function(e){var t=this;return function(){var o,a,n=Object(m.genCompid)(e+"$compid__2115"),i=(n=r()(n,2))[0],s=(o=t.tabsModel.state.mallAddress||{}).description,l=o.name,c=o.sex,u=o.id;return m.propsManager.set({address:a=(void 0===(a=o.address)?"":a)+(void 0===s?"":s),name:void 0===l?"":l,sex:void 0===c?"male":c,phone:void 0===(o=o.phone)?"":o,addressId:void 0===u?-1:u,showIcon:!1,isMall:!0},n=n[1],i),{anonymousState__temp30:a,$compid__2115:n}}}},{key:"_createMallSubjectData",value:function(e){var t=this;return function(){var e=(o=t.settlementModel.state.data||{}).products,o=o.mallProducts;return{mix:0<(void 0===e?[]:e).length&&0<(void 0===o?[]:o).length}}}},{key:"_createMallProductsData",value:function(e){var t=this;return function(){var o=Object(m.genCompid)(e+"$compid__2116"),a=(o=r()(o,2))[0],n=(o=o[1],t.couponController.onSelectMallCouponClick),i=(l=t.settlementModel.state).data,s=l.mallGoodsShowAll,l=t.couponModel.state.mallUsableCouponNum,c=(i=i||{}).mallProducts,u=i.mallDeliveryPrice,p=void 0===(i=i.mallCoupons)?[]:i,d=(i=(c=void 0===c?[]:c).slice(3).reduce((function(e,t){return e+t.quantity}),0),t._createMallAddressData(e+"beahzzzzzz")()),f=t._createTotalCountData(e+"beaizzzzzz")("mall"),h=(t.$AF6=function(){return t.settlementModel.setData({mallGoodsShowAll:!s})},3<c.length?t.i18n("settlement",s?"sett_show_less":"sett_show_more"):null),_=(i=3<c.length?s?"":" ("+Be.a.template(t.i18n("settlement","sett_total_jian"),{quantity:i})+")":null,3<c.length?Object(g.c)("/img/index/icon-d-black.png?imageMogr2/rotate/"+(s?"180":"0")):null),y=Object(m.internal_inline_style)({fontFamily:"Neutra Text"}),b=(t.$AF7=n,n=void 0===l?Object(g.c)("/img/common/ic_sunflower_loading.png"):null,Object(m.internal_inline_style)({textAlign:"right"})),k=(t.$AF8=function(e){t.settlementModel.mallRemarks=e.detail.value},c.slice(0,s?void 0:3)),v=c.slice(0,s?void 0:3).map((function(e,t){var o,a=(o=void 0===(o=(e={$original:Object(m.internal_get_original)(e)}).$original.materials)?[]:o).map((function(e){return e.keyName+"："+e.valName})).join("，");return{materials:o,attr:a,$LS__temp34:"mall-products-item-"+t,$original:e.$original}})),C=p.map((function(e,t){return e={$original:Object(m.internal_get_original)(e)},{$LS__temp40:Object(m.internal_inline_style)({marginBottom:t!==p.length-1?"12px":0}),$original:e.$original}}));return 0===p.length&&void 0===l&&m.propsManager.set({enable:!0,duration:2,iterationCount:"infinite",width:32,height:32},o,a),{anonymousState__temp35:h,anonymousState__temp36:i,anonymousState__temp37:_,anonymousState__temp38:y,anonymousState__temp41:n,anonymousState__temp42:b,loopArray686:v,loopArray687:C,$compid__2116:o,anonymousState__temp31:d,$AC__107:k,mallProducts:c,mallCoupons:p,mallUsableCouponNum:l,undefined:void 0,arrowRightIcon:vt.a,anonymousState__temp32:f,currency:"¥",mallDeliveryPrice:u}}}},{key:"_createPayWayData",value:function(e){var t=this;return function(){var o=Object(m.genCompid)(e+"$compid__2117"),a=(o=r()(o,2))[0],n=(o=o[1],Object(m.genCompid)(e+"$compid__2118")),i=(n=r()(n,2))[0],s=(n=n[1],t.props.shoppingBagStore.shop),l=(u=t.settlementController).onGiftWalletClick,c=u.onDefaultPaymentClick,u=t.settlementModel.isGiftWalletSelected,p=(_=t.settlementModel.state).data,d=_.giftWalletBalance,f=_.giftWalletStatus,h=_.isDefaultPaymentSelected,_=_.choosedOpenPaidMember,y=void 0===(y=(p=p||{}).goCartPrice)?0:y,b=(p=void 0===(p=p.mallProducts)?[]:p,d&&f===k.b.UN_WALLET_UN_GIFT&&0===p.length),v=1;switch(!0){case w=t.couponPackageModel.state.couponPackageSelected:case 0===y:case b:v=0;break;case u:v=2}var C=d&&0===p.length&&!_,P=(u=void 0===(b=((w=d||{}).cashStorage||{}).balance)?"0":b,_=void 0===(p=(w.giftCard||{}).balance)?"0":p,Object(S.d)(Number(u),Number(_))<y||h),w=(b=t.i18n("common","common_pay_way"),Object(g.c)("img/order/we-pay.png"));return p=t.i18n("common","common_pay_wx"),t.$AF9=function(){return c(!P,C)},u=Object(g.c)("/img/index/shopping_bag/"+(P?"icon_selected":"icon_unselected")+".png"),t.$AF10=l,m.propsManager.set({className:"cs-pay-way-icon",src:w,mode:"aspectFit"},o,a),C&&m.propsManager.set({checked:v,unit:"¥",shop:s,mixStatus:f,balance:d,orderPrice:y,onSelectMixPay:t.$AF10},n,i),{anonymousState__temp43:b,anonymousState__temp44:w,anonymousState__temp45:p,anonymousState__temp46:u,$compid__2117:o,$compid__2118:n,mixPayShow:C}}}},{key:"_createBottomBarData",value:function(e){var t=this;return function(){var o=Object(m.genCompid)(e+"$compid__2119"),a=(o=r()(o,2))[0],n=(o=o[1],(O=t.props).user),i=t.payController.onPayClick,s=(u=t.settlementModel).isTakeaway,l=u.unPay,c=u.realTotalPrice,u=u.minCharge,p=(y=t.settlementModel.state).data,d=y.selectPack,f=y.isDefaultPaymentSelected,h=y.giftAndWalletPaymentAmount,y=y.isPackingModalForceShow,b=(p=p||{}).isShowBox,k=p.goCartProductsOriginPrice,C=p.boxPrice,P=(p=void 0===(p=p.totalDiscountAmount)?"":p,(w=t.couponPackageModel.state).couponPackageSelected),w=w.couponPackage,M=t.tabsModel.state.selectMode,T=t.payModel.state.isPaying,O=(b=b&&0<(void 0===C?0:C)&&s&&!l&&d[M],C="en-US"===n.lang||"zh-EN"===n.lang,s=-1!==v.g.indexOf(O=O.shoppingBagStore.shop.city_code)?t.i18n("","serr_pay_short_price_hk"):t.i18n("","serr_pay_short_price"),M=Be.a.template(s,{total:u,price:Object(S.c)(u,k)}),n.userInfo.is_guest);return u=(void 0===(s=(w||{}).recommendData)?{}:s).price,k=[],P?k.push("含券包 ¥ "+Number(void 0===u?0:u)):!f&&h&&k.push("使用余额支付 ¥ "+h),n=k.join("，"),w=_()("cs-bottom-bar-first-line",l&&"center"),s=l?M:b&&C?t.i18n("code","take_wait_to_pay").toLowerCase():t.i18n("code","take_wait_to_pay"),P=l?Object(g.c)("/img/common/icon/help.png"):null,u=_()("cs-bottom-bar-pay",T&&"cs-bottom-bar-paying",y&&!d.take_out&&"grey"),t.$AF11=i,f=t.i18n("",l?"sett_pay_btn_add":"sett_pay_btn_pay"),l&&m.propsManager.set({className:"cs-delivery-info-icon",src:P,onClick:t.settlementController.onDeliveryInfoIconClick},o,a),{anonymousState__temp47:w,anonymousState__temp48:s,anonymousState__temp49:P,anonymousState__temp50:u,anonymousState__temp51:f,$compid__2119:o,is_guest:O,unPay:l,totalDiscountAmount:p,paymentTxt:n,currency:"¥",realTotalPrice:c}}}},{key:"_createBusyBuyBannerByBlackGoldData",value:function(e){var t=this;return function(){var e,o=(a=(r=t.props).shoppingBagStore).isBusySpecialBenefit,a=a.shop.is_support_premade,n=(r=(r.user||{}).memberExpInfo).isExperience,r=5===r.level,i=!(!n||r),s=[];return(e=void 0===(e=(t.settlementModel.state.data||{}).products)?[]:e).forEach((function(e){3===e.type&&e.comboMealPositions?e.comboMealPositions.forEach((function(e){e.productList&&e.productList.forEach((function(e){e.isPremade||s.push(e)}))})):e.isPremade||s.push(e)})),{anonymousState__temp52:!o||!s.length&&a?null:Object(g.c)(Object(kt.a)(5,i)),isBusySpecialBenefit:o,notPreMadeShops:s,is_support_premade:a,isExperience:n,isLevel5:r}}}},{key:"_createBottomAdvBannerData",value:function(e){var t=this;return function(){var e=t.paymentBoxModel.state.advBanner;return e?(t.$AF12=t.paymentBoxController.onAdvBannerClick,{advBanner:e}):null}}},{key:"_createModalsData",value:function(e){var t=this;return function(){var o,n=Object(m.genCompid)(e+"$compid__2120"),i=(n=r()(n,2))[0],s=(n=n[1],Object(m.genCompid)(e+"$compid__2121")),l=(s=r()(s,2))[0],c=(s=s[1],Object(m.genCompid)(e+"$compid__2122")),u=(c=r()(c,2))[0],p=(c=c[1],Object(m.genCompid)(e+"$compid__2123")),d=(p=r()(p,2))[0],h=(p=p[1],Object(m.genCompid)(e+"$compid__2124")),_=(h=r()(h,2))[0],y=(h=h[1],Object(m.genCompid)(e+"$compid__2125")),g=(y=r()(y,2))[0],b=(y=y[1],Object(m.genCompid)(e+"$compid__2126")),k=(b=r()(b,2))[0],v=(b=b[1],Object(m.genCompid)(e+"$compid__2127")),C=(v=r()(v,2))[0],S=(v=v[1],Object(m.genCompid)(e+"$compid__2128")),P=(S=r()(S,2))[0],w=(S=S[1],Object(m.genCompid)(e+"$compid__2129")),M=(w=r()(w,2))[0],T=(w=w[1],Object(m.genCompid)(e+"$compid__2130")),O=(T=r()(T,2))[0],x=(T=T[1],Object(m.genCompid)(e+"$compid__2131")),A=(x=r()(x,2))[0],B=(x=x[1],(o=t.props).user),I=(j=t.settlementModel).unPay,j=j.jinxiPmsData,N=(o=o.shoppingBagStore).shop,D=o.packingFeeTakeawayDefaultSelect,E=o.jinxiMemberStatus,F=(de=t.settlementModel.state).isPackingModalShow,$=de.selectPack,L=de.showDeliveryInfoModal,z=(Be=de.data).goCartPrice,R=Be.expInfo,W=Be.takeawayDeliveryFee,U=Be.dineTakeType,G=Be.dineTakeoutSwitch,H=Be.isShowBox,q=de.giftWalletStatus,V=de.walletModalVisible,J=de.walletTradeNo,Y=de.isTablewareModalShow,Q=de.isSelectedTableware,K=de.expsModalType,X=de.isShopConfirmModalVisible,Z=de.nearByShopCount,ee=de.isBalanceModalVisible,te=de.giftCardPaymentAmount,oe=de.giftAndWalletPaymentAmount,ae=de.isMallAreaModalVisible,ne=void 0===(ne=de.mallAreaList)?[]:ne,re=de.isMallLimitModalVisible,ie=void 0===(ie=de.mallLimitList)?[]:ie,se=void 0!==(se=de.isWalletPasswordFree)&&se,le=de.isShowChooseActivityModal,ce=de.showChooseTakeawayShop,ue=void 0===(ue=de.takeawayErrorShopList)?[]:ue,pe=de.showDineTakeModal,de=de.isShowNewCusGiftLeaveModal,me=(fe=t.orderTimeModel.state).estimateInfoModalVisible,fe=fe.specialShopDetailInfoShow,he=t.couponModel.state.teaUsableCouponNum,_e=(ge=t.couponPackageModel.state).couponPackageSelected,ye=ge.couponPackageShow,ge=ge.couponPackage,be=(ke=t.tabsModel.state).selectMode,ke=ke.takeawayNoviceGuideModal,ve=(Te=t.orderTimeController).getEstimateInfoContent,Ce=Te.onEstimateInfoModalClose,Se=Te.setState,Pe=t.couponPackageController.onCPClick,we=(Te=t.settlementController).onDeliveryInfoModalClose,Me=Te.setShowChooseActivityModal,Te=Te.onChooseActivityModalPress,Oe=(Ne=R||{}).generalExpsData,xe=(Be=Be.pointsInfo||{}).generalPointsInfo,Ae=Be.description,Be=(xe="mall"===K?xe:Be.teaPointsInfo,Oe=(void 0===(Be=(("mall"===K?Oe:Ne.teaExpsData)||{}).subExpList)?[]:Be).map((function(e){return{exps:e.exps,subTradeType:e.subTradeType,percent:e.percent,optType:0}})),(Ne=t.settlementModel.getPackingOrTablewareData).modalKey),Ie=Ne.price,je=Ne.titleData,Ne=Ne.tipContent,De=t.packagingBagModel.state;return De=ke?t._createTakeawayNoviceGuideData(e+"beajzzzzzz")():null,de=t._createNewCusLeaveModalData(e+"bebazzzzzz")(de),D=Y||F&&!G?!D:null,H=pe?{visible:pe,currency:"¥",price:Ie,isShowPacking:H,dineTakeType:U,onClose:function(){return t.settlementModel.setData({showDineTakeModal:!1})},confirmButton:t.settlementController.onDineTakeFun}:null,U=ve(),t.$AF13=Ce,t.$AF14=we,ve=K?a()({},xe,{description:Ae}):null,Ce=fe?{showModal:!0,shopId:N.id,onClose:function(){return Se({specialShopDetailInfoShow:!1})}}:null,we=ae?"您有"+ne.length+"件商品超出配送范围":null,t.$AF15=function(){f.a.navigateBack()},t.$AF16=function(){f.a.navigateBack()},xe=ge?function(e){return t.couponPackageController.setState({couponPackageShow:e})}:null,Ae=ge?function(e){return Pe(e,2)}:null,E=le?!!E:null,t.$AF17=Te,t.$AF18=function(){t.settlementModel.updateModel({showChooseTakeawayShop:!1})},(Y||F&&!G)&&m.propsManager.set({visible:!0,modalKey:Be,titleData:je,titleAlignment:"left",selectMode:be,selectPack:$,selectTableware:Q,price:Ie,tipContent:Ne,onTablewareOrPackingConfirm:t.settlementController.onTablewareOrPackingModalConfirm,onClickClose:t.settlementController.onPackingTablewareModalClose,isDefaultNoPackingByTakeaway:D,isForceShowByPack:!1},n,i),m.propsManager.set({visible:me,content:U,onClose:t.$AF13},s,l),m.propsManager.set({shop:N,type:I?1:2,channel:"settlement",takeawayDeliveryFee:W,showModal:L,onClose:t.$AF14,setDeliveryFeeInfo:o.setDeliveryFeeInfo},c,u),ee&&m.propsManager.set({unit:"¥",useBalance:te,orderPayment:z,useWalletBalance:oe,isWallet:se,paymentCallBack:t.settlementController.onBalanceConfirmModalConfirm,onClose:t.settlementController.closeGiftCardConfirmModal,mixStatus:q},p,d),V&&m.propsManager.set({visible:!0,unit:"¥",userId:B.userInfo.id,tradeNo:J,mixStatus:q,orderPrice:z,balancePrice:oe,paymentCallBack:t.settlementController.onWalletPaySuccessCallback,onClose:t.settlementController.closeWalletModal,isFreePassWord:se},h,_),K&&m.propsManager.set({visible:!0,list:Oe,expsDetail:R,pointsInfo:ve,onClickClose:t.settlementController.closeExpsModal},y,g),m.propsManager.set({shop:N,isShow:X,onNearbyShopModalConfirmPress:t.settlementController.onNearbyShopModalConfirmPress,onNearbyShopModalCancelPress:t.settlementController.onNearbyShopModalCancelPress,onNearbyShopModalClose:t.settlementController.onNearbyShopModalClose,nearByShopCount:Z},b,k),ae&&m.propsManager.set({list:ne,type:"2",title:we,onBackPress:t.$AF15,onStayPress:t.settlementController.onMallAreaStayClick},v,C),re&&m.propsManager.set({list:ie,type:"1",title:"请调整后重新下单",onBackPress:t.$AF16,onStayPress:t.settlementController.onMallLimitStayClick},S,P),ge&&m.propsManager.set({show:ye,channel:"settlement",currency:"¥",couponPackage:ge,checked:_e,teaUsableCouponNum:he,showModal:xe,switchCouponPackage:Ae},w,M),le&&m.propsManager.set({currency:"¥",data:j,isEffectJinxi:E,onClickClose:Me.bind(t,!1),onConfirmPress:t.$AF17},T,O),ce&&m.propsManager.set({shopList:ue,onCloseModal:t.$AF18},x,A),{anonymousState__temp55:D,anonymousState__temp57:U,anonymousState__temp58:ve,anonymousState__temp59:Ce,anonymousState__temp60:we,anonymousState__temp61:xe,anonymousState__temp62:Ae,anonymousState__temp63:E,anonymousState__temp64:H,$compid__2120:n,$compid__2121:s,$compid__2122:c,$compid__2123:p,$compid__2124:h,$compid__2125:y,$compid__2126:b,$compid__2127:v,$compid__2128:S,$compid__2129:w,$compid__2130:T,$compid__2131:x,showDineTakeModal:pe,takeawayNoviceGuideModal:ke,anonymousState__temp53:De,isTablewareModalShow:Y,isPackingModalShow:F,dineTakeoutSwitch:G,isBalanceModalVisible:ee,walletModalVisible:V,expsModalType:K,specialShopDetailInfoShow:fe,isMallAreaModalVisible:ae,isMallLimitModalVisible:re,couponPackage:ge,isShowChooseActivityModal:le,showChooseTakeawayShop:ce,anonymousState__temp54:de}}}},{key:"_createCouponPackageTipsData",value:function(e){var t=this;return function(){var o=Object(m.genCompid)(e+"$compid__2132"),a=(o=r()(o,2))[0],n=(o=o[1],Object(m.genCompid)(e+"$compid__2133")),i=(n=r()(n,2))[0],s=(n=n[1],t.paymentBoxModel.state.packingMoalTip),l=(t.$AF19=l=t.paymentBoxController.onCPTipClick,Object(g.c)("img/settlement/coupon-package-tip_02.png",-1)),c=Object(g.c)("img/common/ic_back_white.png",-1);return m.propsManager.set({className:"cs-cp-tips-tip",src:l},o,a),m.propsManager.set({className:"cs-cp-tips-arrow",src:c},n,i),{anonymousState__temp65:l,anonymousState__temp66:c,$compid__2132:o,$compid__2133:n,packingMoalTip:s}}}},{key:"_createWalletTipsData",value:function(e){var t=this;return function(){var o=Object(m.genCompid)(e+"$compid__2134"),a=(o=r()(o,2))[0],n=(o=o[1],Object(m.genCompid)(e+"$compid__2135")),i=(n=r()(n,2))[0],s=(n=n[1],t.paymentBoxModel.state.walletTip),l=(t.$AF20=l=t.paymentBoxController.onWalletBubbleTipClick,{width:Object(St.j)(82)+"px",height:Object(St.j)(36)+"px",flex:"initial"}),c=Object(g.c)("img/wallet/wallet-settlement-tip-icon.png",-1),u={transform:"rotate(0deg)",width:Object(St.j)(32)+"px",height:Object(St.j)(32)+"px",top:Object(St.j)(24)+"px"},p=Object(g.c)("img/wallet/wallet-settlement-tip-icon02.png",-1);return m.propsManager.set({className:"cs-cp-tips-tip",style:l,src:c},o,a),m.propsManager.set({className:"cs-cp-tips-arrow",style:u,src:p},n,i),{anonymousState__temp67:l,anonymousState__temp68:c,anonymousState__temp69:u,anonymousState__temp70:p,$compid__2134:o,$compid__2135:n,walletTip:s}}}},{key:"_createTakeawayNoviceGuideData",value:function(e){var t=this;return function(){var o=t.tabsController.closeTakeawayNoviceGuide,a=!0,n=!0,r="t-novice-guide-content "+!1,i=((i=t.settlementModel.state.cupStickerOption)&&i.isOpen&&i.bgImage&&i.buttonOff&&i.buttonOn||(a=!1),(n=!(!t.props.shoppingBagStore.shop.health_report_switch||!t.settlementModel.isTakeaway)&&n)&&(r=_()(r,"has-sett-tip")),a&&(r=_()(r,"has-top-sticker")),t._createTakeInfoData(e+"bebbzzzzzz")());return t.$AF21=o,{contentCss:r,anonymousState__temp71:i,takeawayNoviceGuideImg1:Ot,takeawayNoviceGuideImg2:xt}}}},{key:"_createJinXiRecommendData",value:function(e){var t=this;return function(){var o,a,n,i=Object(m.genCompid)(e+"$compid__2136"),s=(i=r()(i,2))[0],l=(i=i[1],Object(m.genCompid)(e+"$compid__2137")),c=(l=r()(l,2))[0],u=(l=l[1],(d=t.settlementController).onClickOpenPaidMember),p=d.onClickOpenPaidMemberDesc,d=d.onClickOpenPaidMemberXieyi,f=(n=t.settlementModel.state).choosedOpenPaidMember,h=(y=(n=n.paidMemberRecommendData)||{}).maxOrderDiscountAmount,_=y.validDays,y=y.plusPrice,b=(h=Number(h),(0,t.props.pmsActivity.checkHasAcitivity)());return!n||h<8||b?null:(o=Object(m.internal_inline_style)({backgroundImage:"url("+Object(g.c)("img/paid_member/p-m-sett-bg2.png")+")"}),t.$AF22=p,a=Object(g.c)("img/paid_member/p-m-sett-rigiht-ic.png"),t.$AF23=p,t.$AF24=d,t.$AF25=u,p=Number(y),d=Object(g.c)("/img/index/shopping_bag/"+(f?"icon_selected":"icon_unselected")+".png"),m.propsManager.set({className:"jx-re-block-desc-btn",src:a},i,s),m.propsManager.set({className:"jx-re-block-btn",src:d},l,c),{anonymousState__temp72:o,anonymousState__temp73:a,anonymousState__temp74:p,anonymousState__temp75:d,$compid__2136:i,$compid__2137:l,paidMemberRecommendData:n,_maxOrderDiscountAmount:h,discountAmountFlag:8,hasActivity:b,choosedOpenPaidMember:f,currency:"¥",validDays:_})}}},{key:"_createNewCusLeaveModalData",value:function(e){var t=this;return function(){var o=0<arguments.length&&void 0!==arguments[0]&&arguments[0],a=Object(m.genCompid)(e+"$compid__2138"),n=(a=r()(a,2))[0],i=(a=a[1],(s=t.settlementModel).setShowNewCusGiftLeaveModal),s=void 0===(s=s.newCusGiftLeaveMoney)?"":s,l={zIndex:998},c=Object(g.c)("/img/settlement/settlemnt-new-cus-leave-img01.png");return t.$AF26=function(){K.b.back()},t.$AF27=function(){return i(!1)},m.propsManager.set({visible:o,animationType:"fade",gravity:"center",wrapperStyle:l},a,n),{anonymousState__temp76:l,anonymousState__temp77:c,$compid__2138:a,newCusGiftLeaveMoney:s}}}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var e=this.$prefix,t=Object(m.genCompid)(e+"$compid__2139"),o=(t=r()(t,2))[0],a=(t=t[1],Object(m.genCompid)(e+"$compid__2140")),n=(a=r()(a,2))[0],i=(a=a[1],Object(m.genCompid)(e+"$compid__2141")),s=(i=r()(i,2))[0],l=(i=i[1],Object(m.genCompid)(e+"$compid__2142")),c=(l=r()(l,2))[0],u=(l=l[1],Object(m.genCompid)(e+"$compid__2143")),p=(u=r()(u,2))[0],d=(u=u[1],Object(m.genCompid)(e+"$compid__2144")),f=(d=r()(d,2))[0],h=(d=d[1],Object(m.genCompid)(e+"$compid__2145")),y=(h=r()(h,2))[0],g=(h=h[1],this.__props.shoppingBagStore.shop.distance),b=(v=this.settlementModel).isTakeaway,k=v.setPhone,v=v.showBottomBar,C=(A=this.settlementController).setState,S=A.phoneInputFocus,P=A.initialize,w=(A=this.settlementModel.state).initLoading,M=A.data,T=A.scrollIntoView,O=A.phone,x=A.phoneInput,A=A.dataResult,B=this.showcaseModel.state.showcaseFetched,I=(j=M||{}).products,j=void 0===(j=j.mallProducts)?[]:j,N=!!(I=void 0===I?[]:I).length||!!j.length,D=(F=this.paymentBoxModel.state).showAdvBanner,E=F.showPackingMoalTip,F=F.showWalletBottomTip,$=((_e={}).height=this.screenHeight+1+"px",w=!A.code&&(w||!B),B=600===A.code,Pt.a.isPc),L=this.couponPackageModel.state.couponPackage||{},z=1===(z=(this.__props.user||{}).memberExpInfo.level)&&L.recommendData,R=(L=I.length?this._createSettlementTipData(e+"bebczzzzzz")():null,I.length?this._createTopStickerData(e+"bebdzzzzzz")():null),W=I.length?this._createTabsData(e+"bebezzzzzz")():null,U=I.length?this._createTakeInfoData(e+"bebfzzzzzz")():null,G=I.length?this._createOrderTimeData(e+"bebgzzzzzz")():null,H=I.length?this._createDineTakeEntranceData(e+"bebhzzzzzz")():null,q=I.length?this._createCupStickerData(e+"bebizzzzzz")():null,V=I.length?this._createEnterPriseData(e+"bebjzzzzzz")():null,J=I.length?this._createGoodsListData(e+"becazzzzzz")():null,Y=I.length&&z?this._createCouponPackageData(e+"becbzzzzzz")():null,Q=I.length?this._createShowcaseData(e+"becczzzzzz")():null,K=I.length?this._createCouponPackageData(e+"becdzzzzzz")():null,Z=I.length?this._createJinXiRecommendData(e+"becezzzzzz")():null,ee=I.length?this._createTablewareData(e+"becfzzzzzz")():null,te=I.length?this._createActivityInfoData(e+"becgzzzzzz")():null,oe=I.length?this._createCouponsData(e+"bechzzzzzz")():null,ae=I.length?this._createPrivilegeData(e+"becizzzzzz")():null,ne=I.length?this._createTotalCountData(e+"becjzzzzzz")("tea"):null,re=j.length&&I.length?this._createRemarkData(e+"bedazzzzzz")():null,ie=j.length?this._createMallSubjectData(e+"bedbzzzzzz")():null,se=j.length?this._createMallProductsData(e+"bedczzzzzz")():null,le=N?this._createPayWayData(e+"beddzzzzzz")():null,ce=!j.length&&I.length?this._createRemarkData(e+"bedezzzzzz")():null,ue=E?this._createCouponPackageTipsData(e+"bedfzzzzzz")():null,pe=F?this._createWalletTipsData(e+"bedgzzzzzz")():null,de=D?null:this._createBusyBuyBannerByBlackGoldData(e+"bedhzzzzzz")(),me=D?this._createBottomAdvBannerData(e+"bedizzzzzz")():null,fe=v?this._createBottomBarData(e+"bedjzzzzzz")():null,he=(e=this._createModalsData(e+"beeazzzzzz")(),_()("cs",w&&"loading")),_e=(this.$AF28=function(){return C({scrollIntoView:""})},this.$AF29=function(){return C({scrollIntoView:""})},Object(m.internal_inline_style)(_e)),ye=$?null:this.i18n("","sett_page_title"),ge=$?null:Object(m.internal_inline_style)({paddingTop:Object(St.f)().statusBarHeight+"px"}),be=(g=I.length?_()(["cs-contain-box cs-contain-box__combine-top",!b&&g&&"take-info"]):null,I.length?Object(m.internal_inline_style)({margin:0}):null);return this.$AF30=k,this.$AF31=S,this.$AF32=k,this.$AF33=S,k=_()("cs-foot-view",x&&"append"),S=[],this.$AF34=function(){P(!0)},x=M?function(){P(!0)}:null,m.propsManager.set({route:X.a.cloudSettlement},t,o),$||m.propsManager.set({isPosition:!0,bgColor:Tt.c,fontColor:"#000",isText:!0,titleTxt:ye,diyNavigate:this.onHandleBack,darkIcon:!0,isPadding:!0,zIndex:10001},a,n),j.length&&I.length&&!b&&m.propsManager.set({phone:O,onGetPhone:this.$AF30,onFocus:this.$AF31},i,s),j.length||!I.length||b||m.propsManager.set({phone:O,onGetPhone:this.$AF32,onFocus:this.$AF33},l,c),m.propsManager.set({inject:S,route:X.a.cloudSettlementBubble},u,p),M&&B&&m.propsManager.set({onReload:this.$AF34},d,f),M&&!B&&m.propsManager.set({result:A,reFetchData:x},h,y),Object.assign(this.__state,{anonymousState__temp107:he,anonymousState__temp108:_e,anonymousState__temp109:ye,anonymousState__temp110:ge,anonymousState__temp111:g,anonymousState__temp112:be,anonymousState__temp113:k,anonymousState__temp114:S,anonymousState__temp115:x,$compid__2139:t,$compid__2140:a,$compid__2141:i,$compid__2142:l,$compid__2143:u,$compid__2144:d,$compid__2145:h,loading:w,scrollIntoView:T,isPc:$,products:I,anonymousState__temp78:L,anonymousState__temp79:R,anonymousState__temp80:W,anonymousState__temp81:U,anonymousState__temp82:G,anonymousState__temp83:H,anonymousState__temp84:q,anonymousState__temp85:V,anonymousState__temp86:J,optimiseCoupanPackagePos:z,anonymousState__temp87:Y,anonymousState__temp88:Q,anonymousState__temp89:K,anonymousState__temp90:Z,anonymousState__temp91:ee,anonymousState__temp92:te,anonymousState__temp93:oe,anonymousState__temp94:ae,anonymousState__temp95:ne,mallProducts:j,isTakeaway:b,anonymousState__temp96:re,anonymousState__temp97:ie,anonymousState__temp98:se,hasProducts:N,anonymousState__temp99:le,anonymousState__temp100:ce,showPackingMoalTip:E,anonymousState__temp101:ue,showWalletBottomTip:F,anonymousState__temp102:pe,showAdvBanner:D,anonymousState__temp103:de,anonymousState__temp104:me,showBottomBar:v,anonymousState__temp105:fe,anonymousState__temp106:e,data:M,showNetError:B}),this.__state}},{key:"_createTopStickerData",value:function(e){var t=this;return function(){var e=t.settlementModel.state.cupStickerOption;return e&&e.isOpen&&e.bgImage&&e.buttonOff&&e.buttonOn?(t.$AF35=t.settlementController.onCupStickerBgClick,{cupStickerOption:e}):null}}},{key:"_createCupStickerData",value:function(e){var t=this;return function(){var e=t.settlementModel.state.cupStickerOption;return e&&e.leftAlert&&e.rightAlert&&e.payMiddleIcon?(t.$AF36=t.settlementController.onClickCupStickerClick,{anonymousState__temp118:e.payMiddleIcon||Object(g.c)("img/settlement/icon-cup-sticker.png"),cupStickerOption:e,arrowRightIconGold:Ct.a}):null}}},{key:"_createTotalCountData",value:function(e){var t=this;return function(){var o=0<arguments.length&&void 0!==arguments[0]?arguments[0]:"tea",a=Object(m.genCompid)(e+"$compid__2146"),n=(a=r()(a,2))[0],i=(a=a[1],Object(m.genCompid)(e+"$compid__2147")),s=(i=r()(i,2))[0],l=(i=i[1],Object(m.genCompid)(e+"$compid__2148")),c=(l=r()(l,2))[0],u=(l=l[1],Object(m.genCompid)(e+"$compid__2149")),p=(u=r()(u,2))[0],d=(u=u[1],Object(m.genCompid)(e+"$compid__2150")),f=(d=r()(d,2))[0],h=(d=d[1],(y=t.props).user),_=(y=y.shoppingBagStore.shop).country_code,y=y.city_code,b=(C=t.settlementModel.state).data,k=C.showSettTaxrate,C=C.showMenuTaxrate,S=t.settlementController.showExpsModal,P=(b=b||{}).totalTaxFee,w=(w=b.expInfo)||{},M="mall"===o?b.mallCartPrice:b.goCartPrice,T=0<(O=void 0===(O=(w=("mall"===o?w.generalExpsData:w.teaExpsData)||{}).extraExps)?0:O),O=(w=(void 0===(w=w.exps)?0:w)-O+(O?"+"+O:""),b=(O=b.pointsInfo||{}).teaPointsInfo,(("mall"===o?O.generalPointsInfo:b)||{}).totalPoints),x=(Object(v.j)(_,y),b=h.userInfo.is_guest,y=(_=Object(Be.b)("settlement")).sett_taxrate_title,h=_.sett_taxrate_title2,_=k&&P?Object(g.c)("/img/common/icon/help.png"):null,t.i18n("","sett_total_goods_2")),A=C&&P?Object(g.c)("/img/common/icon/help.png"):null;return t.$AF37=function(){return S(o)},k&&P&&m.propsManager.set({className:"cs-delivery-info-icon",src:_,onClick:t.settlementController.onTaxrateInfoClick},a,n),C&&P&&m.propsManager.set({className:"cs-delivery-info-icon",src:A,onClick:t.settlementController.onTaxrateInfoClick},i,s),!b&&O&&0<O&&m.propsManager.set({type:"integral",width:30,height:30},l,c),b||m.propsManager.set({type:"star",width:30,height:30},u,p),!b&&T&&m.propsManager.set({type:"info",width:36,height:36,onClick:t.$AF37},d,f),{anonymousState__temp119:_,anonymousState__temp120:x,anonymousState__temp121:A,$compid__2146:a,$compid__2147:i,$compid__2148:l,$compid__2149:u,$compid__2150:d,source:o,showSettTaxrate:k,totalTaxFee:P,showMenuTaxrate:C,is_guest:b,totalPoints:O,showInfoIcon:T,sett_taxrate_title2:h,currency:"¥",price:M,sett_taxrate_title:y,expText:w}}}},{key:"$AF0",value:function(e){for(var t,o=arguments.length,a=Array(1<o?o-1:0),n=1;n<o;n++)a[n-1]=arguments[n];return this.$AF0Map[e]&&(t=this.$AF0Map)[e].apply(t,a)}},{key:"$AF1",value:function(e){}},{key:"$AF2",value:function(e){}},{key:"$AF3",value:function(e){}},{key:"$AF4",value:function(e){}},{key:"$AF5",value:function(e){}},{key:"$AF6",value:function(e){}},{key:"$AF7",value:function(e){}},{key:"$AF8",value:function(e){}},{key:"$AF9",value:function(e){}},{key:"$AF10",value:function(e){}},{key:"$AF11",value:function(e){}},{key:"$AF12",value:function(e){}},{key:"$AF13",value:function(e){}},{key:"$AF14",value:function(e){}},{key:"$AF15",value:function(e){}},{key:"$AF16",value:function(e){}},{key:"$AF17",value:function(e){}},{key:"$AF18",value:function(e){}},{key:"$AF19",value:function(e){}},{key:"$AF20",value:function(e){}},{key:"$AF21",value:function(e){}},{key:"$AF22",value:function(e){}},{key:"$AF23",value:function(e){}},{key:"$AF24",value:function(e){}},{key:"$AF25",value:function(e){}},{key:"$AF26",value:function(e){}},{key:"$AF27",value:function(e){}},{key:"$AF28",value:function(e){}},{key:"$AF29",value:function(e){}},{key:"$AF30",value:function(e){}},{key:"$AF31",value:function(e){}},{key:"$AF32",value:function(e){}},{key:"$AF33",value:function(e){}},{key:"$AF34",value:function(e){}},{key:"$AF35",value:function(e){}},{key:"$AF36",value:function(e){}},{key:"$AF37",value:function(e){}}]),q=c=At,c.$$events=["$AF0","$AF2","$AF3","$AF6","$AF7","$AF8","$AF9","$AF11","$AF12","$AF19","$AF20","$AF21","$AF22","$AF23","$AF24","$AF25","$AF26","$AF27","$AF28","$AF29","closeJinxiBuble","$AF35","$AF36"],c.$$componentPath="pages/index/cloud_settlement/index",t=q,t=Object(d.a)([Object(h.inject)("user","shoppingBagStore","cloudShoppingBagStore","pmsActivity","activityStore","mallCloudShoppingBagStore"),h.observer,Object(y.e)({controllers:{SettlementController:bt,TabsController:Fe,OrderTimeController:je,CouponController:ve,PrivilegeController:xe,CouponPackageController:de,ShowcaseController:We,PayController:st,EventController:Le,PaymentBoxController:J,PackagingBagController:Ge},models:{SettlementModel:x,TabsModel:T,OrderTimeModel:B,PrivilegeModel:j,CouponModel:D,CouponPackageModel:F,ShowcaseModel:L,PayModel:R,PaymentBoxModel:U,PackagingBagModel:b}})],t),Component(o(0).default.createComponent(t,!0))},330:function(e,t,o){e.exports=o.p+"pages/index/cloud_settlement/index.wxml"}},[[3214,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/index.js");
 		__wxRoute = 'pages/index/cloud_settlement/shopping_address/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/shopping_address/index.js';	define("pages/index/cloud_settlement/shopping_address/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[437],{1388:function(e,t,a){a(331)},1389:function(e,t,a){},3271:function(e,t,a){a.r(t),a(1388),t=a(1);var n=a.n(t),s=(t=a(27),a.n(t)),o=(t=a(16),a.n(t)),r=(t=a(2),a.n(t)),i=(t=a(8),a.n(t)),d=(t=a(5),a.n(t)),c=(t=a(6),t=a.n(t),a(3)),p=a.n(c),u=(c=a(9),a.n(c)),l=(c=a(7),c=a.n(c),a(15)),h=a(0),m=a.n(h),g=a(20),f=a(126),_=a(199),y=a(14),S=a(32),v=a(11),b=a(206),A=a(46),w=a(31),x=a(47),k=a(101),C=a(40),O=a(82),M=(a(90),a(18)),I=a(99),$=a(74),L=a(38),T=a(30),P=a(12),D=a(4),j=a(28),N=a(44),B=a(36),E=a(13),z=a(10),U=a(29),R=(a(1389),a(79)),F=a(128),G=a(41),V=a(125),H=a(26),q=function(){return z.a.getLang(y.a.lang,0<arguments.length&&void 0!==arguments[0]?arguments[0]:"address")},K=(Object(v.c)("/img/common/shop-store-empty.png"),function(){var e=(N.b.getSystemInfoSync()||{}).statusBarHeight;return(void 0===e?80:e)+42||80}),J=(Object(v.c)("img/common/index_locaiton_ic2.png"),D.c.routes),W=D.c.hosts.cdn,X=D.c.eventNames;function Y(){var e,t,a=this;d()(this,Y);for(var n,c,u,l,h,g,y,v,O,j=arguments.length,N=Array(j),R=0;R<j;R++)N[R]=arguments[R];return(t=e=p()(this,(t=Y.__proto__||Object.getPrototypeOf(Y)).call.apply(t,[this].concat(N)))).$usedState=["anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","anonymousState__temp27","anonymousState__temp28","anonymousState__temp29","anonymousState__temp30","anonymousState__temp31","anonymousState__temp32","loopArray682","loopArray683","loopArray684","$compid__2091","$compid__2092","$compid__2093","$compid__2094","$compid__2095","$compid__2096","$compid__2097","$compid__2098","$compid__2099","$compid__2100","topTips","showOtherCities","curCitiesAddr","otherCitiesAddr","uselessAddresses","anonymousState__temp","isEmpty","isShowModal","isShowNeedLogin","isShowRnPermissionPop","showOrderModal","usefulAddresses","isShowUselessAddress","openAlipaylogin","resMainData","isShowAddresConfrim","currentAddress","hasPowered","locationInfo","popConfirmCallBack","noSupportModalVisible","changeOrder","pageConfig","modalConfig","nearShopList","hasNearShop","olympicAddressModalVisible","user","shoppingBagStore"],e.config={navigationBarTitleText:"",disableScroll:!0,navigationStyle:"custom",allowsBounceVertical:"NO",defaultTitle:"",transparentTitle:"always",titlePenetrate:"YES"},e.fetchLocation=i()(r.a.mark((function t(){var n,s,o,d,c,p,u,l,h,g,f;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:c=(n=e.props.user).userLocation,n=n.setUserLocation,d=void(o=s=0),e.isFirstGetLocation&&0!==c.latitude?(d=c,t.next=10):t.next=7;break;case 7:return t.next=9,Object(A.b)({setTimeStorage:!1});case 9:d=t.sent;case 10:if(d&&n({longitude:o=d.longitude,latitude:s=d.latitude}),c=Boolean(s)||Boolean(o),e.setState({hasPowered:c}),c)return t.abrupt("return");t.next=15;break;case 15:return p=z.a.getLang("","index"),u=""+p.index_location_tip+p.index_mini_program,t.next=19,Object(S.a)(D.r.disagreeGetLocationTime);case 19:if(t.t0=t.sent,t.t0){t.next=22;break}t.t0=0;case 22:return l=t.t0,h=(new Date).valueOf(),g=1728e5,t.next=27,m.a.getSetting();case 27:f=!0===(f=((f=t.sent)||{}).authSetting)["scope.userLocation"]||!0===f.location,l&&!(g<h-l)||f?t.next=41:(t.t1="weapp",t.next="alipay"===t.t1?34:"weapp"===t.t1?36:"rn"===t.t1?38:40);break;case 34:return P.a.showModal({title:p.location_unauthorized,content:u,cancelText:p.common_cancel,cancelColor:"#000",confirmColor:"#DBA871",onConfirmPress:(()=>{var t=i()(r.a.mark((function t(){return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:e.openSetting();case 1:case"end":return t.stop()}}),t,a)})));return function(){return t.apply(this,arguments)}})(),onCancelPress:function(){Object(S.c)(D.r.disagreeGetLocationTime,(new Date).valueOf())},confirmText:p.common_to_authorize}),t.abrupt("break",41);case 36:return wx.showModal({title:p.location_unauthorized,content:u,confirmText:p.common_to_authorize,confirmColor:"#DBA871",success:(()=>{var t=i()(r.a.mark((function t(n){return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:n.confirm&&e.openSetting();case 1:case"end":return t.stop()}}),t,a)})));return function(e){return t.apply(this,arguments)}})(),complete:function(){Object(S.c)(D.r.disagreeGetLocationTime,(new Date).valueOf())}}),t.abrupt("break",41);case 38:return e.setState({isShowRnPermissionPop:!0}),t.abrupt("break",41);case 40:return t.abrupt("break",41);case 41:case"end":return t.stop()}}),t,a)}))),e.openSetting=i()(r.a.mark((function t(){var n;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,b.a.openSetting();case 2:(n=t.sent)&&(n.authSetting["scope.userLocation"]||n.authSetting.location)&&setTimeout((function(){e.fetchData()}),500);case 4:case"end":return t.stop()}}),t,a)}))),e.getUserAddressList=(O=i()(r.a.mark((function t(n){var s,i,d,c,p;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(s={latitude:n.latitude,longitude:n.longitude},n.shopId&&(s.shop_id=n.shopId),i=e.state.locationInfo,e.changeOrder)return t.next=6,Object(f.i)(s);t.next=9;break;case 6:t.t0=t.sent,t.next=12;break;case 9:return t.next=11,Object(f.f)(s);case 11:t.t0=t.sent;case 12:if(0===(d=t.t0).code)return c=void 0===(c=(p=d.data||{}).addressList)?[]:c,(p=p.locationInfo)&&"null"!==p||(i.markPosition="",p=i),0<c.length&&(e.nearestAddressId=c[0].id),e.setState({locationInfo:p}),t.abrupt("return",o()({},d,{data:c}));t.next=19;break;case 19:return t.abrupt("return",d);case 20:case"end":return t.stop()}}),t,a)}))),function(e){return O.apply(this,arguments)}),e.deleteUesrAdedress=(v=i()(r.a.mark((function e(t){return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",Object(f.d)({addressId:t}));case 1:case"end":return e.stop()}}),e,a)}))),function(e){return v.apply(this,arguments)}),e.fetchData=i()(r.a.mark((function t(){var n,s,o,i,d,c,p,u,l,h,m,g,f,_=!(0<arguments.length&&void 0!==arguments[0])||arguments[0];return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:n=e.state.isShowUselessAddress,s=void 0!==(h=e.$router.params.mallShowAddress)&&h,h=(i=(d=e.props).user).userLocation,o=i.setUserLocation,i=i.setUserAddressList,d=(d=d.shoppingBagStore).shop,P.a.showLoading({title:q().common_loading}),u=void(p=c=0),0===h.latitude?t.next=12:(u=h,t.next=15);break;case 12:return t.next=14,Object(A.b)({setTimeStorage:_});case 14:u=t.sent;case 15:if(u&&o({longitude:p=u.longitude,latitude:c=u.latitude}),n)return t.next=19,e.getUserAddressList({latitude:c,longitude:p,shopId:Number(e.shopId)||d.id});t.next=34;break;case 19:if(e.checkCodeStatus(l=t.sent),P.a.hideLoading(),0===l.code)return f=(h=l.data).filter((function(e){return s?-1===D.c.HK_AM_citycode.indexOf(String(e.city_code)):!1===e.is_out_of_distance})),m=l.data.filter((function(e){return s?-1!==D.c.HK_AM_citycode.indexOf(String(e.city_code)):!0===e.is_out_of_distance})),e.setState({usefulAddresses:e.moveDefaultAddress(f),uselessAddresses:m,isEmpty:f.length<=0&&m.length<=0,isShowNeedLogin:!1}),e.fetchDataEnd(h),t.abrupt("return");t.next=29;break;case 29:if(401011===l.code||-1===l.code)return e.setState({isShowNeedLogin:!0}),t.abrupt("return");t.next=32;break;case 32:t.next=48;break;case 34:return t.next=36,e.getUserAddressList({latitude:c,longitude:p});case 36:if(e.checkCodeStatus(g=t.sent),P.a.hideLoading(),0===g.code)return e.setState({usefulAddresses:e.moveDefaultAddress(f=g.data),uselessAddresses:[],isEmpty:f.length<=0,isShowNeedLogin:!1}),i(f),e.fetchDataEnd(f),t.abrupt("return");t.next=45;break;case 45:if(401011===g.code||-1===g.code)return e.setState({isShowNeedLogin:!0}),t.abrupt("return");t.next=48;break;case 48:case"end":return t.stop()}}),t,a)}))),e.moveDefaultAddress=function(e){var t,a;return e&&!e.length?[]:(a=-1,0<(t=e.findIndex((function(e){return 1===Number(e.is_default)})))&&(a=e.splice(t,1)[0],e.unshift(a)),e)},e.fetchDataEnd=function(){var t=0<arguments.length&&void 0!==arguments[0]?arguments[0]:[];Object(S.a)(D.c.localStorageKeys.userInputPhone).then((function(e){Object(S.c)(D.c.localStorageKeys.userInputPhone,Array.from(new Set((e=e||[]).concat.apply(e,s()(t.map((function(e){return e.phone})))))))})).catch((function(){Object(S.c)(D.c.localStorageKeys.userInputPhone,Array.from(new Set(t.map((function(e){return e.phone})))))})),setTimeout((function(){e.setPageConfig()}))},e.selectDepartmentAdress=function(t){var a=(n=e.props).shoppingBagStore,n=n.user.isGuest,s=(t=t||{})._addr,r=t._id;t=t._mallShowAddress,(a=a.setDepartmentAddress)(s),n||Object(k.l)({addressId:r}),U.a.emit(D.c.eventNames.takeawayAddress,o()({},s,{malladdress:t})),m.a.navigateBack()},e.showAlertConfirmAddress=function(e){},e.invalidAddressClickModal=function(){return new Promise((function(t){var a={overhang:!0,showCancel:!0,title:q().sett_overhang_title1,cancelColor:"",cancelText:q().sett_overhang_edit_btn2,confirmText:q().sett_overhang_confirm_btn,confirmColor:"",showCheckbox:!1,checkboxText:"",content:q().sett_overhang_content1,onConfirmPress:function(){return t(!0)},onCancelPress:function(){return t(!1)}};e.$Modal.addModal({id:"overhang",sort:2,option:a})}))},e.itemSelectAction=(y=i()(r.a.mark((function t(n,s){var i,d,c,p,u,l,h,g,f,_,y,S,v,b,A,w,x,k,O,L,j,N,z,R,V,H,K;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(i=e.state.isShowUselessAddress,d=e.props.user.userLocation,c=(p=e.$router.params).mall,p=void 0!==(p=p.mallShowAddress)&&p,u=n.deviate_status,l=n.latitude,h=n.longitude,g=n.address,f=n.complete_address,_=n.id,y=n.maintained,S=Number(Number(n.distance)/1e3).toFixed(1),S=0===d.latitude||0!==d.latitude&&5<=Number(S),e.setState({currentAddress:n}),e.itemSelectActionLock)return t.abrupt("return");t.next=9;break;case 9:if(e.itemSelectActionLock=!0,t.t0=e.isUnpaid,t.t0)return t.next=14,Object(F.f)(e.changeOrderNo);t.next=15;break;case 14:t.t0=t.sent;case 15:if(t.t0)return Object(F.e)(),e.itemSelectActionLock=!1,t.abrupt("return");t.next=19;break;case 19:if(e.itemSelectActionLock=!1,2!==u||y){t.next=23;break}return P.a.showModal({title:q().address_exp_title,content:q().address_exp_content,cancelColor:"#343434",cancelText:q().address_exp_change,onCancelPress:function(){},confirmColor:"#DEB07F",confirmText:q().address_exp_modify,onConfirmPress:function(){B.b.getInstance().insertAddress=n,m.a.navigateTo({url:D.c.routes.insertAddress+"?mall="+c})}}),t.abrupt("return");case 23:if(e.isGroupMeal)return t.prev=24,P.a.showLoading({title:q().common_loading}),t.next=28,Object(I.n)($.a.grouponDateDay,g,_+"",f,h,l);t.next=39;break;case 28:v=t.sent,P.a.hideLoading(),w=!1,0===v.code&&v.data&&Array.isArray(v.data)&&0<v.data.length&&(v.data=v.data.filter((function(e){return void 0===e.groupon_ability||e.groupon_ability})),v.data)&&0<v.data.length?(e.firstShopTemp=v=v.data[0],$.a.takeoutAddress=n,b="?longitude="+h+"&latitude="+l+"&shopId="+v.id,5e3<n.distance||0===d.latitude?(e.navigateGroupMealIndexParam=b,e.setState({isShowAddresConfrim:!0})):($.a.setShop(v),e.isConfirmAfterBack?(U.a.emit("select_shop_confirm",{shopId:v.id}),T.a.getInstance().events.trigger(D.c.eventNames.refreshMenu),M.b.back()):M.b.redirect(J.groupMealIndex+b))):w=!0,w&&e.setState({noSupportModalVisible:!0}),t.next=38;break;case 35:t.prev=35,t.t1=t.catch(24),P.a.hideLoading();case 38:return t.abrupt("return");case 39:if(A=(v=e.$router.params).mode,k=(x=e.props.shoppingBagStore).setShop,O=x.setTakeoutAddress,L=x.takeawayData,j=x.setTakeawayData,(w=(b=v.isChooseAddress)?!!i:!i)||s&&e.isSettlement||"tea"===A){if(P.a.showLoading({title:e.isParty&&e.partyId||e.roomId||e.isEntertain?q().shopping_address_search_shop:q().common_loading}),e.activityNo)return t.next=49,Object(C.v)({address_id:_,latitude:l,longitude:h,address:g,complete_address:f,activityNo:e.activityNo,isTakeaway:!0});t.next=52}else t.next=97;break;case 49:t.t2=t.sent,t.next=55;break;case 52:return t.next=54,Object(C.j)(Object.assign({address_id:_,latitude:Number(l),longitude:Number(h),address:g,complete_address:f},e.shopId?{shopId:e.shopId}:{}));case 54:t.t2=t.sent;case 55:if(N=t.t2,P.a.hideLoading(),c&&"1"===c)return e.selectDepartmentAdress({_addr:n,_id:_,_mallShowAddress:p}),t.abrupt("return");t.next=60;break;case 60:if(e.isLuckyDrawActivity)return T.a.getInstance().events.trigger(D.c.eventNames.lotteryDrawAddrChange,{addr:n,fromRecord:e.$router.params.fromRecord}),m.a.navigateBack(),t.abrupt("return");t.next=64;break;case 64:if(e.isOlympic)return e.setState({olympicAddressModalVisible:!0}),t.abrupt("return");t.next=67;break;case 67:if(e.setState({hasNearShop:!!N.code}),0===N.code&&N.data){if(z=void 0,!(z=e.activityNo?N.data:N.data.deliverableShops||[])||z.length<=0)return e.setState({nearShopList:(K=void 0===(K=N.data.nonDeliverableShops)?[]:K)||[]}),e.openModalStatus(),t.abrupt("return");t.next=76}else t.next=94;break;case 76:if(e.setState({nearShopList:z}),R=!0,0<z.length){if(H=((V=(z||[])[0])||{}).id,s&&e.isSettlement)return t.next=84,e.invalidAddressClickModal();t.next=87}else t.next=91;break;case 84:if(t.sent){t.next=87;break}return t.abrupt("return");case 87:R=!1,K=function(){if(e.activityNo)k(V),O(n),m.a.navigateBack(),T.a.getInstance().events.trigger(D.c.eventNames.refreshMenu);else{var t,a,r,i,d;if(!e.changeModal&&!e.partyRoom)return t=void 0===(t=(r=L||{}).addressList)?[]:t,a=void 0===(a=r.disableShops)?[]:a,r=r.locationInfo,x.isAutoMatchAddress=!1,i=V.collection,j({shopType:(d=(s&&e.isSettlement||!e.isSettlement)&&!i&&1<z.length)?G.b.defaultShop:G.b.nearShop,shopId:V.id,status:G.a.hasLocationOneAddressCanBeDelivey,address:n,addressList:t,disableShops:a,locationInfo:r,distance:V.distance,delivery_threshold:V.delivery_threshold,collection:i}),E.a.postUserBase({type:"show",eventId:"8.208.1.7",data:{default_shop:0,entery_type:4}}),"tea"!==A||s&&e.isSettlement?(m.a.reLaunch({url:D.c.routes.index+"?shopId="+V.id}),x.setChooseTakeawayShopVisible(!!d),void(!d&&i&&setTimeout((function(){P.a.showHeyTeaToast(q("index").index_match_collect_shop,2e3,"index")}),2e3))):(U.a.emit(D.c.eventNames.takeawayAddress,o()({},n)),void m.a.navigateBack());e.isParty&&(e.partyId&&!e.partyRoom?e.updatePartyAdderss(H,_,e.partyId):e.checkPartyShopLimitCup(V,{shop_id:H,id:_},n)),"1"!==e.isEntertain&&!e.roomId||("1"===e.isEntertain&&T.a.getInstance().events.trigger(D.c.eventNames.entertainChooseAddress,{etAdress:n}),m.a.navigateBack())}},S?e.setState({isShowAddresConfrim:S,popConfirmCallBack:K}):K(),e.setState({isShowAddresConfrim:S});case 91:R&&e.openModalStatus(),t.next=95;break;case 94:1240===N.code&&P.a.showModal({title:q().common_tips,content:q().insert_address_complete_tip,confirmText:q().insert_address_complete,cancelText:q().common_no_need,confirmColor:"#DBA871",onConfirmPress:function(){B.b.getInstance().insertAddress=n,m.a.navigateTo({url:D.c.routes.insertAddress+"?mall="+c})}});case 95:t.next=99;break;case 97:return e.changeOrder?(e.setModalConfig(n),e.setState({showOrderModal:!0})):e.selectDepartmentAdress({_addr:n,_id:_,_mallShowAddress:p}),t.abrupt("return");case 99:case"end":return t.stop()}}),t,a,[[24,35]])}))),function(e,t){return y.apply(this,arguments)}),e.setModalConfig=function(t){var a=void 0===(a=(t=t||{}).province)?"":a,n=t.address,s=t.name,o=t.sex,r=void 0===(r=t.phone)?"":r,i=t.id;t=void 0===(t=t.description)?"":t,e.setState({modalConfig:{title:q().shopping_address_change,firstText:a+" "+n+" "+(t||""),secondText:s+" （"+("male"===o?q().common_sir:q().common_lady)+"） "+r,tips:e.isUnpaid?"":q().shopping_tips_address_onlyone,onConfirm:function(){e.changeOrderAddress(i)},onCancel:function(){e.setState({showOrderModal:!1})}}})},e.changeOrderAddress=(g=i()(r.a.mark((function t(n){var s,o;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(s={addressId:n,orderId:e.changeOrder},e.isUnpaid)return t.next=4,Object(w.gc)(s);t.next=7;break;case 4:t.t0=t.sent,t.next=10;break;case 7:return t.next=9,Object(w.hc)(s);case 9:t.t0=t.sent;case 10:0===(o=((o=t.t0)||{}).code)?e.isUnpaid?Object(F.b)():M.b.back():(e.setState({showOrderModal:!1}),e.showError(o));case 13:case"end":return t.stop()}}),t,a)}))),function(e){return g.apply(this,arguments)}),e.showError=function(t){P.a.showModal(1409===t&&e.isUnpaid?{content:"抱歉，地址不在门店可配送范围内，无法修改",showCancel:!1,confirmText:q().common_know,confirmColor:"#CE9C65"}:1404===t?{title:q().shopping_tips_address_c,content:"",showCancel:!1,confirmText:q().common_know,confirmColor:"#CE9C65",onConfirmPress:function(){M.b.back()}}:{title:q().shopping_tips_address_d,content:"",showCancel:!1,confirmText:q().common_know,confirmColor:"#CE9C65"})},e.createTimeNow=function(){var e=new Date;return e.getMinutes()+":"+e.getSeconds()},e.itemDeleteAction=function(t){var n,s,o=(s=e.props.shoppingBagStore).takeoutAddress,d=s.setTakeoutAddress,c=s.takeawayData,p=s.setTakeawayData,u=s.clearTakeawayData,l=void 0===(s=(c||{}).addressList)?[]:s,h=t.id;P.a.showHeyTeaModal({title:"是否删除以下收货信息？",content:"地址 "+(s=t.address)+"\n电话 "+t.phone,cancelText:q().common_cancel,confirmText:q().common_confirm,onConfirmPress:(n=i()(r.a.mark((function t(){return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(h===e.choosAddressId)return P.a.showToast({title:"已选择的地址暂不支持删除",icon:"none"}),t.abrupt("return");t.next=3;break;case 3:return t.next=5,e.deleteUesrAdedress(h);case 5:0===t.sent.code&&(P.a.showToast({title:q().shopping_address_delete_succeed,icon:"none"}),c&&c.addressList&&(c.addressList=l.filter((function(e){return e.id!==h})),p(c)),o)&&o.id===h&&(u(),d(null)),e.fetchData();case 8:case"end":return t.stop()}}),t,a)}))),function(){return n.apply(this,arguments)})})},e.upLogin=function(){T.a.getInstance().events.trigger(X.upLogin,{levelModel:"back",sourceRoute:"/pages/index/settlement/shopping_address/index"})},e.aliChangeEntryS=function(){e.setState({openAlipaylogin:!1})},e.creataPartOrder=(h=i()(r.a.mark((function t(n,s){var o,i,d;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(o=((o=e.props.user)||{}).setPartyOrder,n&&s)return t.next=5,Object(w.n)({shop_id:n,address_id:s});t.next=8;break;case 5:d=(i=(i=t.sent)||{}).code,i=void 0===(i=i.data)?null:i,0===(d=void 0===d?-1:d)&&(d=void 0===(d=(i||{}).uniqueId)?"":d,o&&o(i),e.uniqueId=d)&&m.a.reLaunch({url:D.c.routes.partyRoom+"?no="+d});case 8:case"end":return t.stop()}}),t,a)}))),function(e,t){return h.apply(this,arguments)}),e.checkPartyShopLimitCup=function(t,a,n){var s,o,r;return e.changeModal?D.c.eventNames?(T.a.getInstance().events.trigger(D.c.eventNames.partyModalAddrChange,{type:"address",addr:n}),void m.a.navigateBack()):void 0:e.partyRoom?(T.a.getInstance().events.trigger(D.c.eventNames.partyRoomTempAddr,n),void m.a.navigateBack()):(s=(n=a||{}).shop_id,o=n.id,n=(a=z.a.getLang("","party")).party_keep,r=a.party_reselect,(t=void 0===(t=t.limit_cup)?0:t)<=6?(P.a.showModal({content:z.a.template(a.party_max_cup_tips,{cup:t}),cancelText:r,cancelColor:"#000000",confirmText:n,confirmColor:"#DEB07F",onConfirmPress:function(){e.creataPartOrder(s,o)}}),!0):(e.creataPartOrder(s,o),!1))},e.updatePartyAdderss=(l=i()(r.a.mark((function e(t,n,s){return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Object(w.ic)({shop_id:t,unique_id:s,address_id:n});case 2:0===(e.sent||{}).code&&(T.a.getInstance().events.trigger(D.c.eventNames.partyDataChange,{type:"addressId",value:n}),m.a.navigateBack());case 5:case"end":return e.stop()}}),e,a)}))),function(e,t,a){return l.apply(this,arguments)}),e.openModalStatus=function(){e.setState({isShowModal:!0})},e.closeModalStatus=function(){e.setState({isShowModal:!1})},e.getAddressImport=i()(r.a.mark((function t(){return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:try{m.a.chooseAddress({success:function(t){"chooseAddress:ok"===t.errMsg&&e.getAddressGeo(t)},fail:function(e){"chooseAddress:fail auth deny"!==(e=e.errMsg)&&"chooseAddress:fail authorize no response"!==e||P.a.showModal({title:"提示",content:"请在“设置-用户信息和位置信息”中允许喜茶使用您的信息。",showCancel:!1})}})}catch(t){H.a.thridApi(o()({},t,{logMsg:"Taro.chooseAddress: 收货地址错误"}),"src/pages/index/cloud_settlement/shopping_address/index.tsx")}E.a.postUserBase({type:"click",data:{eventId:"1.15.2.1"}});case 2:case"end":return t.stop()}}),t,a)}))),e.getAddressGeo=(u=i()(r.a.mark((function t(n){var s,o,i,d,c,p;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,s=n.provinceName,o=n.cityName,i=n.countyName,d=n.detailInfo,m.a.showLoading({title:q().common_loading}),t.next=5,Object(_.c)({address:""+s+o+i+d});case 5:if(c=t.sent,m.a.hideLoading(),p=(c=c||{}).code,c=void 0===(c=c.data)?{}:c,0!==(p=void 0===p?-1:p))t.next=20;else{if((p=c.pois).length&&0<p.length)return p=(c=p[0]).location.split(","),e.importAddress(p={addressChannel:2,citycode:c.citycode,coutry:c.country||"中国",province:c.pname,address:""+s+o+i,completeAddress:""+s+o+i+d,description:d,latitude:p[1],longitude:p[0],importMapData:n,district:"string"==typeof c.adname?c.adname:""}),t.abrupt("return");t.next=18}break;case 18:return m.a.showToast({title:"获取地址数据失败",icon:"none"}),t.abrupt("return");case 20:m.a.showToast({title:"存储地址失败",icon:"none"}),t.next=27;break;case 23:t.prev=23,t.t0=t.catch(0),m.a.showToast({title:"存储地址失败",icon:"none"}),L.a.pointScriptError({error:t.t0,page:J.shoppingAddress});case 27:case"end":return t.stop()}}),t,a,[[0,23]])}))),function(e){return u.apply(this,arguments)}),e.setPageConfig=function(){var t=e.shopId||e.choosAddressId,a=(s=q()).sett_overhang_can_delivery,n=s.shopping_address_this_city,s=s.shopping_address_other_cities,o=(t=t?a:(e.changeOrder?a:n)||n,n=(e.changeOrder?a:s)||s,s=(o=e.state.usefulAddresses).filter((function(e){return e.same_city})),o.filter((function(e){return!e.same_city})));t={firstTitle:t,secondTitle:n=e.choosAddressId&&0===s.length&&0<o.length?a:n,pageTitle:q().shopping_address},e.changeOrder&&(t.pageTitle=q().shopping_address_change,e.isUnpaid||(t.topTips=q().shopping_top_tips)),e.setState({pageConfig:t})},e.checkOrderAddress=(c=i()(r.a.mark((function t(n){var s,o,i;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=(o=n||{}).long,o=o.lat,s=Number(e.shopId)||0,t.next=4,Object(f.b)({latitude:o,longitude:i,shopId:s||0});case 4:((i=((o=t.sent)||{}).data)||{}).isDelivery||P.a.showModal({title:q().shopping_tips_address_a,content:"",showCancel:!1,confirmText:q().common_know,confirmColor:"#CE9C65"});case 8:case"end":return t.stop()}}),t,a)}))),function(e){return c.apply(this,arguments)}),e.importAddress=(n=i()(r.a.mark((function t(n){var s,o;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,m.a.showLoading({title:q().common_loading}),o={addressChannel:n.addressChannel,name:n.importMapData.userName,phone:Object(V.a)(n.importMapData.telNumber),sex:"male",cryptoLevel:2,is_default:0,address:n.address,complete_address:n.completeAddress,description:n.description,latitude:n.latitude,longitude:n.longitude,citycode:n.citycode,country:n.coutry,province:n.province,city:n.importMapData.cityName,ad_code:n.adCode,district:n.district},s=f.c,t.next=6,s(o);case 6:if(s=t.sent,m.a.hideLoading(),0===(void 0===(o=(s||{}).code)?-1:o))return e.fetchData(),1!==n.addressChannel&&e.changeOrder&&e.checkOrderAddress({lat:n.latitude,long:n.longitude}),t.abrupt("return");t.next=13;break;case 13:m.a.showToast({title:"存储地址失败",icon:"none"}),t.next=20;break;case 16:t.prev=16,t.t0=t.catch(0),m.a.showToast({title:"存储地址失败",icon:"none"}),L.a.pointScriptError({error:t.t0,page:J.shoppingAddress});case 20:case"end":return t.stop()}}),t,a,[[0,16]])}))),function(e){return n.apply(this,arguments)}),e.getRouteParamStr=function(){var t=e.$router.params.mall,a=(e.state||{}).changeOrder,n="?channelFrom=1";return t&&(n+="&mall="+t),a&&(n+="&changeOrder="+a),e.shopId&&(n+="&shopId="+e.shopId),e.changeOrderNo&&(n+="&changeOrderNo="+e.changeOrderNo),e.isUnpaid&&(n+="&isUnpaid="+e.isUnpaid),e.isGroupMeal&&(n+="&isGroupMeal="+e.isGroupMeal),e.changeModal&&(n+="&changeModal="+e.changeModal),e.isParty&&(n+="&isParty="+e.isParty),e.isLuckyDrawActivity&&(n+="&isLuckyDrawActivity="+e.isLuckyDrawActivity),e.isOlympic&&(n+="&isOlympic="+e.isOlympic),n},e.gotoCreateAd=function(){var t=e.getRouteParamStr();m.a.navigateTo({url:""+(D.c.routes.insertAddress+t)}),E.a.postUserBase({type:"click",data:{eventId:"1.15.2.2"}})},e.createAddConfirm=i()(r.a.mark((function t(){var n,s,o;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=q("settlement"),s=q("home"),t.next=4,Object(x.k)();case 4:0===(o=t.sent).code&&o.data?e.gotoCreateAd():P.a.showModal({title:n.sett_tips,content:n.sett_address,confirmText:s.privacy_agree,confirmColor:"#DBA871",cancelText:s.privacy_disagree,cancelColor:"#111111",onConfirmPress:(()=>{var t=i()(r.a.mark((function t(){return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,Object(x.E)("?types=3");case 2:e.gotoCreateAd();case 3:case"end":return t.stop()}}),t,a)})));return function(){return t.apply(this,arguments)}})()});case 6:case"end":return t.stop()}}),t,a)}))),e.gotoChangeAd=function(t){var a=e.getRouteParamStr();B.b.getInstance().insertAddress=t,m.a.navigateTo({url:""+(D.c.routes.insertAddress+a)})},e.checkCodeStatus=function(t){t&&e.setState({resMainData:t})},e.goMenuPage=function(){m.a.switchTab({url:J.menu})},e.confirmAddress=i()(r.a.mark((function t(){return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e.setState({isShowAddresConfrim:!1}),e.isGroupMeal)return $.a.setShop(e.firstShopTemp),e.isConfirmAfterBack?(U.a.emit("select_shop_confirm",{shopId:e.firstShopTemp.id}),M.b.back()):M.b.redirect(J.groupMealIndex+e.navigateGroupMealIndexParam),t.abrupt("return");t.next=5;break;case 5:if((0,e.state.popConfirmCallBack)(),e.activityNo||!e.changeModal&&!e.partyRoom)return t.abrupt("return");t.next=9;break;case 9:e.isParty&&e.uniqueId&&m.a.redirectTo({url:D.c.routes.partyRoom+"?no="+e.uniqueId});case 10:case"end":return t.stop()}}),t,a)}))),e.handleCloseRnPremissToSetting=function(){e.setState({isShowRnPermissionPop:!1})},e.handleRedierctChooseStore=function(){e.setState({isShowRnPermissionPop:!1}),m.a.navigateTo({url:J.chooseShop})},e.$AF0Map={},e.customComponents=["HtLoginWrapper","HtHeaderStatusBar","HeyteaComponents","AddressItem","NoShopTip","NeedLoginBaffle","AddressAlertConfirm","LocationAccessAllow","NoSupportModal","AModal","Modal","OlympicAddressModal","AdapterXrEmpty"],p()(e,t)}v=h.Component,c()(Y,v),t()(Y,[{key:"_constructor",value:function(e){var t,a=this;u()(Y.prototype.__proto__||Object.getPrototypeOf(Y.prototype),"_constructor",this).call(this,e),this.isParty=!1,this.isLuckyDrawActivity=!1,this.isOlympic=!1,this.partyId="",this.uniqueId="",this.partyRoom=!1,this.changeModal=!1,this.roomId="",this.isEntertain="",this.isUnpaid="",this.changeOrderNo="",this.isFirstGetLocation=!0,this.debounceLocation=Object(O.a)({cb:(t=i()(r.a.mark((function e(){var t,n,s,o,d,c;return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a.isFirstGetLocation=!1,a.state.hasPowered)return e.next=6,a.fetchLocation();e.next=10;break;case 6:return e.next=8,a.fetchData(!1);case 8:e.next=12;break;case 10:return Object(R.d)(i()(r.a.mark((function e(){return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,a.fetchLocation();case 2:return e.next=4,a.fetchData(!1);case 4:case"end":return e.stop()}}),e,a)})))),e.abrupt("return");case 12:t=a.props.user.userLocation,n=(s=a.state).hasPowered,o=(s=s.locationInfo).markPosition,d=(c=a.props.shoppingBagStore).takeoutAddress,c=c.setTakeoutAddress,n&&!o&&(s.markPosition="",P.a.showToast({title:q().shopping_address_fail_location}),a.setState({locationInfo:s})),n&&o&&d&&d.isDefectInfo&&c({address:o,latitude:t.latitude+"",longitude:t.longitude+"",isDefectInfo:!0});case 17:case"end":return e.stop()}}),e,a)}))),function(){return t.apply(this,arguments)}),waitFn:function(){P.a.showToast({title:q().shopping_address_click_loading})},delay:3e3}),this.navigateGroupMealIndexParam="",this.state={isEmpty:!1,usefulAddresses:[],uselessAddresses:[],isShowUselessAddress:!0,isShowModal:!1,openAlipaylogin:!1,resMainData:null,isShowNeedLogin:!1,isShowAddresConfrim:!1,currentAddress:void 0,isShowRnPermissionPop:!1,hasPowered:!1,locationInfo:{city:"",markPosition:"",province:""},popConfirmCallBack:function(){return null},noSupportModalVisible:!1,changeOrder:"",pageConfig:{firstTitle:"",secondTitle:"",pageTitle:""},modalConfig:{},showOrderModal:!1,nearShopList:[],hasNearShop:!1,olympicAddressModalVisible:!1},this.$$refs=new m.a.RefsArray}},{key:"componentWillMount",value:function(){var e,t=(e=this.$router.params).addressId,a=e.isShowUselessAddress,n=e.isParty,s=e.partyId,o=e.roomId,r=void 0===(r=e.isEntertain)?"":r,i=e.isConfirmAfterBack,d=void 0===(d=e.changeOrder)?"":d,c=e.shopId,p=e.partyRoom,u=e.changeModal,l=e.activityNo,m=void 0===(m=e.isUnpaid)?"":m,g=void 0===(g=e.changeOrderNo)?"":g,f=e.isLuckyDrawActivity,_=e.isOlympic;(this.isGroupMeal=Boolean(e.isGroupMeal),this.isConfirmAfterBack=Boolean(i),this.isParty=!!n,this.isLuckyDrawActivity=!!f,this.isOlympic=!!_,this.activityNo=l,this.partyId=s,this.roomId=o,this.partyRoom=!!p,this.changeModal=!!u,this.isEntertain=r,this.shopId=c,this.changeOrder=d||"",this.isUnpaid=m,this.changeOrderNo=g,e=Object(h.getCurrentPages)())[e.length-2]&&(J.settlement.includes(e[e.length-2].route)||J.cloudSettlement.includes(e[e.length-2].route))&&(this.isSettlement=!0),this.setState({isShowUselessAddress:!!a&&"1"===a,changeOrder:d||""}),this.choosAddressId=Number(t),this.setPageConfig()}},{key:"componentDidShow",value:function(){var e=this;P.a.showLoading({title:""}),this.setState({usefulAddresses:[],uselessAddresses:[]},(function(){e.fetchData(!1),e.fetchLocation()})),E.a.postUserBase({type:"show",eventId:"1.15.1.1"})}},{key:"_createData",value:function(){var e=this,t=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),a=Object(h.genCompid)(t+"$compid__2091"),s=(a=n()(a,2))[0],o=(a=a[1],Object(h.genCompid)(t+"$compid__2092")),r=(o=n()(o,2))[0],i=(o=o[1],Object(h.genCompid)(t+"$compid__2093")),d=(i=n()(i,2))[0],c=(i=i[1],Object(h.genCompid)(t+"$compid__2094")),p=(c=n()(c,2))[0],u=(c=c[1],Object(h.genCompid)(t+"$compid__2095")),l=(u=n()(u,2))[0],m=(u=u[1],Object(h.genCompid)(t+"$compid__2096")),g=(m=n()(m,2))[0],f=(m=m[1],Object(h.genCompid)(t+"$compid__2097")),_=(f=n()(f,2))[0],y=(f=f[1],Object(h.genCompid)(t+"$compid__2098")),S=(y=n()(y,2))[0],v=(y=y[1],Object(h.genCompid)(t+"$compid__2099")),b=(v=n()(v,2))[0],A=(v=v[1],Object(h.genCompid)(t+"$compid__2100")),w=(A=n()(A,2))[0],x=(A=A[1],(F=this.__state).usefulAddresses),k=F.uselessAddresses,C=F.isEmpty,O=void 0!==(O=F.isShowModal)&&O,M=F.isShowNeedLogin,I=F.isShowAddresConfrim,$=F.currentAddress,L=F.isShowRnPermissionPop,T=F.hasPowered,P=F.noSupportModalVisible,D=F.changeOrder,N=F.pageConfig,B=F.showOrderModal,E=F.modalConfig,z=F.nearShopList,U=F.hasNearShop,R=F.olympicAddressModalVisible,F=(F.locationInfo||{}).markPosition,G=(W=this.$router.params||{}).mall,V=W.isGroupMeal,H=T&&"1"!==G,W=(F=(T?j.a.cutText(F||"定位中...",16):q(),T||q(),W=N||{}).pageTitle,N=void 0===(T=W.topTips)?"":T,{height:j.a.setViewHeight(K(),"px",!1)+"px"}),X=(T=function(t,a,n){return e.isUnpaid&&a.id===e.choosAddressId?t.unshift(a):t.push(a),t},x.filter((function(e){return!e.same_city})).reduce(T,[])),Y=(x=(H?x.filter((function(e){return e.same_city})):x).reduce(T,[]),T=this.__props.shoppingBagStore.takeoutAddress,!!(this.shopId||this.choosAddressId||this.isSettlement)),Q=(T=this._createButtonData(t+"bdjgzzzzzz")(),{backgroundColor:O?"rgba(0, 0, 0, 0.4)":"#FEFFFA"}),Z=Object(h.internal_inline_style)(W),ee=(W=Object(h.internal_inline_style)(W),C?q().shopping_address_no_address:null),te=(C=C?q().shopping_address_insert_address_tip:null,M?q("userCenter").center_login_need_text1:null),ae=M?q("userCenter").center_login_need_text2:null,ne=M?q("common").login_to_see:null,se=function(){e.setState({isShowAddresConfrim:!1})},oe=(this.$AF1=function(){e.setState({noSupportModalVisible:!1})},this.$AF2=function(){e.setState({olympicAddressModalVisible:!1})},x.map((function(a,s){var o="address-"+((a={$original:Object(h.internal_get_original)(a)}).$original.id||s),r=0!==s,i="1"===G,d=!!D,c=(s=Object(h.genCompid)(t+"bdjjzzzzzz"+s,!0),(s=n()(s,2))[0]);return h.propsManager.set({address:a.$original,isGroupMeal:V,borderTop:r,onSelectAction:e.itemSelectAction,onDeleteAction:e.itemDeleteAction,chooseNow:e.choosAddressId,isMall:i,hideDelete:d,changeAction:e.gotoChangeAd,hasShopOrAddressId:Y},s=s[1],c),{key:o,$LS__temp6:r,$LS__temp8:i,$LS__temp10:d,$compid__2088:s,$original:a.$original}}))),re=H?X.map((function(a,s){var o=(a={$original:Object(h.internal_get_original)(a)}).$original.id,r=o+"-"+s,i=H?0!==s:null,d=H?"1"===G:null,c=H?!!D:null,p=(s=Object(h.genCompid)(t+"beaazzzzzz"+s,!0),(s=n()(s,2))[0]);return h.propsManager.set({address:a.$original,borderTop:i,chooseNow:e.choosAddressId,onSelectAction:e.itemSelectAction,onDeleteAction:e.itemDeleteAction,isMall:d,hideDelete:c,changeAction:e.gotoChangeAd,hasShopOrAddressId:Y,isGroupMeal:V},s=s[1],p),{id:o,key:r,$LS__temp12:i,$LS__temp14:d,$LS__temp16:c,$compid__2089:s,$original:a.$original}})):[];return k=k.map((function(a,s){var o=(a={$original:Object(h.internal_get_original)(a)}).$original.id,r=o+"-"+s,i=0!==s,d="bdjhz"+s,c=(e.$AF0Map[d]=function(t){D||e.itemSelectAction(t,!0)},"1"===G),p=!!D,u=!!D,l=!D,m=(s=Object(h.genCompid)(t+"beabzzzzzz"+s,!0),(s=n()(s,2))[0]);return s=s[1],h.propsManager.set({invalid:!0,address:a.$original,borderTop:i,onSelectAction:e.$AF0.bind(e,d),onDeleteAction:e.itemDeleteAction,isMall:c,hideChange:p,hideDelete:u,hasShopOrAddressId:l,isGroupMeal:V},s,m),{id:o,key:r,$LS__temp18:i,_$indexKey:d,$LS__temp20:c,$LS__temp22:p,$LS__temp24:u,$LS__temp26:l,$compid__2090:s,$original:a.$original}})),h.propsManager.set({identityPath:J.shoppingAddress},a,s),h.propsManager.set({title:F,hasBack:!0,wrapperStyle:Q},o,r),h.propsManager.set({route:J.shoppingAddress},i,d),O&&h.propsManager.set({hasNearShop:U,shopList:z,address:$,onClose:this.closeModalStatus},c,p),M&&h.propsManager.set({nowPage:J.shoppingAddress,onCallback:this.fetchData,explainText1:te,explainText2:ae,buttonText:ne},u,l),h.propsManager.set({data:$,show:I,changeAddr:se,confirm:this.confirmAddress},m,g),L&&h.propsManager.set({handleCloseRnPremissToSetting:this.handleCloseRnPremissToSetting,handleRedierctChooseStore:this.handleRedierctChooseStore},f,_),h.propsManager.set({visible:P,onClose:this.$AF1},y,S),B&&h.propsManager.set({show:B,modalConfig:E},v,b),h.propsManager.set({data:$,visible:R,onClose:this.$AF2},A,w),this.$$refs.pushRefs([{type:"component",id:"bdjiz",refName:"",fn:function(t){return e.$Modal=t}}]),Object.assign(this.__state,{anonymousState__temp2:Q,anonymousState__temp3:Z,anonymousState__temp4:W,anonymousState__temp27:ee,anonymousState__temp28:C,anonymousState__temp29:te,anonymousState__temp30:ae,anonymousState__temp31:ne,anonymousState__temp32:se,loopArray682:oe,loopArray683:re,loopArray684:k,$compid__2091:a,$compid__2092:o,$compid__2093:i,$compid__2094:c,$compid__2095:u,$compid__2096:m,$compid__2097:f,$compid__2098:y,$compid__2099:v,$compid__2100:A,topTips:N,showOtherCities:H,curCitiesAddr:x,otherCitiesAddr:X,anonymousState__temp:T}),this.__state}},{key:"_createButtonData",value:function(e){var t=this;return function(){var a=Object(h.genCompid)(e+"$compid__2101"),s=(a=n()(a,2))[0],o=(a=a[1],t.state.isEmpty),r=q().shopping_address_insert;return h.propsManager.set({isOnlyEmpty:!0,color:"transparent"},a,s),{$compid__2101:a,isEmpty:o,shopping_address_insert:r,cdn:W}}}},{key:"$AF0",value:function(e){for(var t,a=arguments.length,n=Array(1<a?a-1:0),s=1;s<a;s++)n[s-1]=arguments[s];return this.$AF0Map[e]&&(t=this.$AF0Map)[e].apply(t,n)}},{key:"$AF1",value:function(e){}},{key:"$AF2",value:function(e){}}]),v=c=Y,c.$$events=["createAddConfirm"],c.$$componentPath="pages/index/cloud_settlement/shopping_address/index",t=v,t=Object(l.a)([Object(g.inject)("user","shoppingBagStore"),g.observer],t),Component(a(0).default.createComponent(t,!0))},331:function(e,t,a){e.exports=a.p+"pages/index/cloud_settlement/shopping_address/index.wxml"}},[[3271,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/shopping_address/index.js");
 		__wxRoute = 'pages/index/cloud_settlement/insert_address/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/insert_address/index.js';	define("pages/index/cloud_settlement/insert_address/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[423],{1390:function(e,t,n){n(332)},1391:function(e,t,n){},3275:function(e,t,n){n.r(t),n(1390),t=n(1);var a,s,o=n.n(t),r=(t=n(2),n.n(t)),i=(t=n(16),n.n(t)),d=(t=n(8),n.n(t)),c=(t=n(5),n.n(t)),p=(t=n(6),t=n.n(t),n(3)),l=n.n(p),u=(p=n(9),n.n(p)),h=(p=n(7),p=n.n(p),n(15)),m=n(0),_=n.n(m),f=n(32),g=n(126),y=n(199),v=n(14),b=n(18),S=n(31),k=n(4),x=n(12),A=n(30),C=n(36),w=n(10),I=n(13),T=(n(1391),n(20)),$=n(29),O=n(128),L=n(41),D=n(125),M=n(26),F=function(){return w.a.getLang(v.a.lang,"address")};function P(){var e,t,n=this;c()(this,P);for(var a,s,o,p,u,h,v,A,w,T=arguments.length,N=Array(T),j=0;j<T;j++)N[j]=arguments[j];return(t=e=l()(this,(t=P.__proto__||Object.getPrototypeOf(P)).call.apply(t,[this].concat(N)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","anonymousState__temp5","anonymousState__temp6","anonymousState__temp7","anonymousState__temp8","anonymousState__temp9","anonymousState__temp10","anonymousState__temp11","anonymousState__temp12","anonymousState__temp13","anonymousState__temp16","anonymousState__temp17","anonymousState__temp18","loopArray679","$compid__2057","$compid__2058","$compid__2059","$compid__2060","$compid__2061","$compid__2062","Cfg","maleImg","maleLabelCss","femaleImg","femaleLabelCss","addressCss","perfeactAddressTip","deviateStatus","maintained","selLabelIndex","labelArr","showHistoryPhoneList","filterPhoneList","addressTip","shippingTip","linkman","sex","phone","isDfAddress","addrNo","address","description","phoneList","pageType","__fn_on","user","shoppingBagStore"],e.config={navigationBarTitleText:F().shopping_address_insert,backgroundColor:"#F7F7F7"},e.upLoadNullCompleteAddress=function(e,t){M.a.script("CompleteAddress is null from type "+e+", "+JSON.stringify(t),k.u.insertAddress)},e.onWillMount=d()(r.a.mark((function t(){var a,s,o,d,c,p,l,u,h,f,y,v,b,S,x,A,w,I;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(s=(d=e.$router&&e.$router.params||{}).isEntertain,a=void 0===(a=d.changeOrder)?"":a,d=void 0===(d=d.shopId)?"":d,e.isEntertain=s=void 0===s?"":s,e.shopId=d||"",e.checkPageType(e.$router&&e.$router.params||{}),s=F().shopping_address_insert,o=C.b.getInstance().insertAddress,d=o&&o.label?e.labelArr.findIndex((function(e){return e===o.label})):-1,e.rawAddress=o,a&&(s=F().shopping_address_add),c=(l=e.props.user).userLocation,p=l.userInfo,l=l.hasLocation,f=e.props.shoppingBagStore.takeoutAddress,f=Object(m.getCurrentPages)(),h=f[f.length-3],f=f[f.length-2],u=h&&k.u.cloudSettlement.includes(h.route)||f&&k.u.cloudSettlement.includes(f.route),h=h&&k.u.index.includes(h.route)||f&&k.u.index.includes(f.route),f={},o)return t.next=21,e.getSDKRegeo(Number(o.longitude),Number(o.latitude));t.next=29;break;case 21:y=t.sent,e.addressId=o.id,e.channelFrom=o.address_channel||1,f={linkman:o.name,sex:o.sex,phone:o.phone,selLabelIndex:d,isDfAddress:o.is_default,addrNo:o.addr_no||"",address:{addrNo:String(o.ad_code||""),city:o.city||"",province:o.province||"",adcode:String(o.ad_code||""),address:o.complete_address,name:o.address,latitude:Number(o.latitude),longitude:Number(o.longitude),citycode:o.citycode,country:o.country,district:y},description:o.description,deviateStatus:1,maintained:o.maintained,shippingTip:""},a&&(s=F().shopping_address_change),o.complete_address||e.upLoadNullCompleteAddress(4),t.next=39;break;case 29:if(l)return t.next=32,Object(g.e)({lat:String(c.latitude),lng:String(c.longitude)});t.next=39;break;case 32:v=(I=(y=t.sent).data||{}).mark_position,b=I.city,S=I.province,x=I.city_code,A=I.complete_address,w=I.ad_code,I=I.district,f.address=i()({},e.state.address,{longitude:c.longitude,latitude:c.latitude,city:b||"",province:S||"",name:v||"",citycode:x,district:I,adcode:String(w||""),address:A}),f.perfeactAddressTip=!0,f.phone=p.phone||"",A||e.upLoadNullCompleteAddress(2,{req:{lat:String(c.latitude),lng:String(c.longitude)},res:y.header}),setTimeout((function(){e.setState({perfeactAddressTip:!1})}),5e3);case 39:u&&(f.isPerFeactSettlementAddress=!0),h&&(f.isEditIndexAddress=!0),e.setState(f),_.a.setNavigationBarTitle({title:s});case 43:case"end":return t.stop()}}),t,n)}))),e.getSDKRegeo=(w=d()(r.a.mark((function e(t,a){var s;return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Object(y.a)({location:t+","+a});case 2:if(0===(s=e.sent).code)return e.abrupt("return","string"==typeof(s=void 0===(s=(s.data||{}).adname)?"":s)?s:"");e.next=6;break;case 6:return e.abrupt("return","");case 7:case"end":return e.stop()}}),e,n)}))),function(e,t){return w.apply(this,arguments)}),e.checkPageType=function(t){var n=(t=t||{}).isParty,a=(t=void 0===(t=t.changeOrder)?"":t,"");void 0!==n&&n?a="1":t&&(a="2"),e.changeOrder=t||"",e.setState({pageType:a})},e.updateUserAddress=(A=d()(r.a.mark((function e(t){return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",Object(g.l)(t));case 1:case"end":return e.stop()}}),e,n)}))),function(e){return A.apply(this,arguments)}),e.createUserAddress=(v=d()(r.a.mark((function e(t){return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",Object(g.c)(t));case 2:case"end":return e.stop()}}),e,n)}))),function(e){return v.apply(this,arguments)}),e.onSaveAction=function(){e.saveAction()},e.checkDataIsChange=function(){var t=e.state||{},n=e.rawAddress||{},a=n.address,s=n.latitude,o=n.longitude,r=(d=t.address||{}).latitude,i=d.longitude,d=d.name;return n.name!==t.linkman||t.sex!==n.sex||t.phone!==n.phone||t.description!==n.description||n.is_default!==t.isDfAddress||r.toString()!==s||i.toString()!==o||d!==a||!1},e.checkErrorLocation=function(){var t=e.state||{},n=t.sex,a=t.phone,s=t.address,o=t.description,r=t.isDfAddress,i={addressChannel:e.channelFrom,name:t.linkman,phone:Object(D.a)(a),sex:n,is_default:r,address:s.name,complete_address:s.address,description:o,latitude:""+s.latitude,longitude:""+s.longitude,citycode:s.citycode,country:s.country,province:s.province,city:s.city,ad_code:String(s.adcode||""),district:s.district&&"string"==typeof s.district?s.district:""};return new Promise((function(t){Object(g.a)(i).then((function(n){(n=511e3===n.code)&&(x.a.hideLoading(),x.a.showModal({title:F().address_exp_title,content:F().address_exp_content,confirmColor:"#DEB07F",confirmText:"知道了",showCancel:!1}),e.setState({deviateStatus:2,maintained:!1})),t(n)}))}))},e.checkFormDeviateStatus=function(){var t=e.state||{};if(2===t.deviateStatus&&!t.maintained)return x.a.showToast({title:F().address_exp_tip2,icon:"none"}),!0},e.checkFormLinkman=function(){if((e.state||{}).linkman.length<=0)return x.a.showToast({title:F().insert_address_fill_name_warning,icon:"none"}),!0},e.checkFormPhone=function(){var t=(e.state||{}).phone;if(!/^[1]([3-9])[0-9]{9}$/.test(t)&&!/^(5[1-6,9]|6[0-9]|9[0-8])\d{6}$/.test(t))return x.a.showToast({title:F().insert_address_fill_phone_warning,icon:"none"}),!0},e.checkFormAddressName=function(){var t=(e.state||{}).address;if(!t.name||t.name.length<=0)return x.a.showToast({title:F().insert_address_fill_address_warning,icon:"none"}),!0},e.checkFormDescription=function(){if((e.state||{}).description.length<=0)return x.a.showToast({title:F().insert_address_fill_door_no,icon:"none"}),!0},e.checkImportDescriptionHasUpdateMap=function(){if(e.updateImportDescription&&!e.updateImportMap)return x.a.showModal({title:F().address_exp_title,content:F().address_exp_content2,showCancel:!1,confirmText:F().common_know,confirmColor:"#DBA871",onConfirmPress:function(){e.setState({shippingTip:F().address_exp_tip3})}}),!0},e.checkAddressDeliveyInfo=(h=d()(r.a.mark((function t(a){var s,o,d,c,p;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return d=(s=e.props.shoppingBagStore).openDefaultShop,s=s.shop.id,o=i()({},a,{description:e.state.description,address:a.address||a.name,citycode:"string"==typeof a.citycode?a.citycode:"",province:"string"==typeof a.province?a.province:""}),t.next=5,Object(g.g)({location:{lng:String(a.longitude),lat:String(a.latitude)},shopId:s,addressInfo:o,matchAllShop:!0,defaultShop:d});case 5:if(!(o=t.sent).code&&o.data)return c=(d=o.data).delivery_threshold,p=void 0===(p=d.distance)?null:p,t.abrupt("return",{delivery:o.data.delivery,curShopCanDelivery:+o.data.shop_id==+s,shopId:o.data.shop_id,delivery_threshold:c=void 0===c?0:c,distance:p,shop_num:d.shop_num,collection:d.collection});t.next=11;break;case 11:return t.abrupt("return",null);case 12:case"end":return t.stop()}}),t,n)}))),function(e){return h.apply(this,arguments)}),e.showCheckDeliveryModal=function(t,n,a,s){return new Promise((function(o){var r=(i=e.props.shoppingBagStore).openDefaultShop,i=i.shop,d=(e.nextShopId=0,function(){x.a.hideLoading(),x.a.showHeyTeaModal({title:"确认地址后将为您重新匹配门店",content:"当前门店距离收货地址较远，将为您匹配其他门店，需重新确认商品信息",confirmText:"保存并使用",cancelText:"重新编辑",onCancelPress:function(){return e.onEditOrCreateSuccessCallback=null,o(!0)},onConfirmPress:function(){return o(!1)}})}),c=function(){x.a.hideLoading(),I.a.postUserBase({type:"show",eventId:"8.208.2.2"}),x.a.showHeyTeaModal({title:"该地址暂无法配送",content:"该地址附近暂无可提供外送服务的门店，您可重新编辑地址或保存地址",confirmText:"重新编辑",cancelText:"继续保存",onConfirmPress:function(){return e.onEditOrCreateSuccessCallback=null,o(!0)},onCancelPress:function(){return o(!1)}})};if(!s){if(e.onEditOrCreateSuccessCallback=function(a){e.onMenuPageEditSuccess({address:a,hasShopCanDelivery:n,curShopCanDelivery:t})},n&&t)return e.nextShopId=i.id,o(!1);if(n&&r)return e.nextShopId=a,o(!1);if(n&&!t&&!r)return e.nextShopId=a,d();if(!n)return c()}if(s)return e.onEditOrCreateSuccessCallback=function(a){e.onSettlementEditSuccess({address:a,hasShopCanDelivery:n,curShopCanDelivery:t})},t?(e.nextShopId=i.id,o(!1)):!t&&n?(e.nextShopId=a,d()):n?void 0:c()}))},e.onSettlementEditSuccess=function(t){var n=t.address,a=t.hasShopCanDelivery,s=t.curShopCanDelivery,o=void 0===(o=(e.props.shoppingBagStore.takeawayData||{}).addressList)?[]:o;e.updateTakeawayInfo(n,e.nextShopId,!0),s?($.a.emit(k.c.eventNames.takeawayAddress,n),b.b.back(o.length?1:2)):!s&&a?(I.a.postUserBase({type:"show",eventId:"8.208.1.7",data:{default_shop:0,entery_type:4}}),b.b.reset(k.u.index)):a||b.b.back(1)},e.onMenuPageEditSuccess=function(t){var n=t.hasShopCanDelivery;e.updateTakeawayInfo(t.address,e.nextShopId,!1),n&&e.nextShopId?b.b.reset(k.u.index):b.b.back()},e.updateTakeawayInfo=(u=d()(r.a.mark((function t(a,s,o){var i,d,c,p,l,u,h;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(d=(p=e.props.shoppingBagStore).setTakeawayData,h=p.setChooseTakeawayShopVisible,c={defaultShop:c=p.openDefaultShop,shopId:(u=p.shop).id},i=p.takeawayData)return s?(i.shopId=s,i.shopType=L.b.nearShop,i.status=L.a.hasLocationOneAddressCanBeDelivey,i.address=a,p.isAutoMatchAddress=!1):o||(i.address=a,i.shopType=L.b.defaultShop),o||(p=void 0===(p=(u=e.deliveryInfo||{}).shop_num)?0:p,i.shopType=(u=u.collection)||p&&p<2?L.b.nearShop:L.b.defaultShop,i.address=a,i.collection=u,h(!!p&&i.shopType===L.b.defaultShop),i.status=p?L.a.hasLocationOneAddressCanBeDelivey:L.a.hasLocationUnableDeliveryNoTakeawayShop),i.locationInfo&&(h=(u=i.locationInfo).city_code,p=u.city,l=u.longitude,u=u.latitude,c.cityCode=h,c.cityName=p,c.location={lng:l,lat:u}),t.next=10,Object(g.j)(c);t.next=14;break;case 10:(h=t.sent).data&&!h.code&&(i.addressList=h.data),d(i);case 14:case"end":return t.stop()}}),t,n)}))),function(e,t,n){return u.apply(this,arguments)}),e.parseKeyName=function(e){return"object"==typeof e&&Object.keys(e).forEach((function(t){var n=t.replace(/[A-Z]/g,(function(e){return"_"+e.toLocaleLowerCase()}));e[n]=e[t]})),e},e.saveAction=(p=d()(r.a.mark((function t(a){var s,o,d,c,p,l,u,h,m,g,y,v,S,A,C,w,I,T,L,M,P,N,j,E,B;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(t.prev=0,e.saveLock)return t.abrupt("return");t.next=3;break;case 3:if(s=(m=e.state||{}).sex,o=m.linkman,d=m.phone,c=m.address,p=m.description,l=m.addrNo,u=m.isPerFeactSettlementAddress,h=void 0===(h=m.pageType)?"":h,m=m.selLabelIndex,g=(S=e.$router.params).mall,y=S.isGroupMeal,v=S.isLuckyDrawActivity,S=S.isOlympic,e.checkFormDeviateStatus()||e.checkFormLinkman()||e.checkFormPhone()||e.checkFormAddressName()||e.checkFormDescription()||e.checkImportDescriptionHasUpdateMap())return t.abrupt("return");t.next=7;break;case 7:if(x.a.showLoading({title:F().common_saving}),t.t0=!e.updateImportMap,t.t0)return t.next=12,e.checkErrorLocation();t.next=13;break;case 12:t.t0=t.sent;case 13:if(t.t0)return t.abrupt("return");t.next=15;break;case 15:if(!a&&"2"===h&&e.checkDataIsChange())return x.a.hideLoading(),e.setState({showOrderModal:!0}),t.abrupt("return");t.next=19;break;case 19:if(A=!("1"===h||"2"===h||"1"===e.isEntertain||"true"===y||"1"===g||v||S))return t.next=23,e.checkAddressDeliveyInfo(c);t.next=45;break;case 23:if(t.t1=t.sent,t.t1){t.next=26;break}t.t1={};case 26:return E=(T=t.t1).delivery,B=T.shopId,L=T.curShopCanDelivery,C=void 0===(C=T.delivery_threshold)?0:C,w=void 0===(w=T.distance)?null:w,e.deliveryInfo={shop_num:I=T.shop_num,collection:T=T.collection},t.next=39,e.showCheckDeliveryModal(L,E,B,"1"!==g&&u);case 39:if(I=t.sent,L=(T=e.props.shoppingBagStore).takeawayData,(0,T.setTakeawayData)(i()({},L,{distance:w,delivery_threshold:C})),I)return t.abrupt("return");t.next=45;break;case 45:if(e.saveLock=!0,t.t2=e.isUnpaid,t.t2)return t.next=50,Object(O.f)(e.changeOrderNo);t.next=51;break;case 50:t.t2=t.sent;case 51:if(t.t2)return Object(O.e)(),t.abrupt("return");t.next=54;break;case 54:if(Object(f.c)(k.c.localStorageKeys.userInputPhone,Array.from(new Set(e.state.phoneList.concat(d)))),M=void 0,P=e.channelFrom,N=-1<m?e.labelArr[m]:"",-1!==e.addressId)return t.next=61,e.updateUserAddress({id:e.addressId,name:o,phone:Object(D.a)(d),cryptoLevel:2,addressChannel:P,sex:s,label:N,address:c.name,complete_address:c.address,description:p,latitude:""+c.latitude,longitude:""+c.longitude,citycode:c.citycode,country:c.country,province:c.province,city:c.city,ad_code:String(c.adcode||""),addr_no:l,district:c.district&&"string"==typeof c.district?c.district:""});t.next=64;break;case 61:M=t.sent,t.next=67;break;case 64:return t.next=66,e.createUserAddress({addressChannel:P,name:o,phone:Object(D.a)(d),cryptoLevel:2,sex:s,label:N,address:c.name,complete_address:c.address,description:p,latitude:""+c.latitude,longitude:""+c.longitude,citycode:String(c.citycode),country:String(c.country),province:String(c.province),city:String(c.city),ad_code:String(c.adcode),district:c.district&&"string"==typeof c.district?c.district:"",maintained:!!e.updateImportMap});case 66:M=t.sent;case 67:x.a.hideLoading(),0!==M.code?t.next=102:(j=e.parseKeyName(M.data),x.a.showToast({title:F().common_save_succeed,icon:"none"}),"1"!==h?t.next=75:(_.a.navigateBack(),t.next=100));break;case 75:"true"!==y?t.next=79:(b.b.back(),t.next=100);break;case 79:v?(b.b.back(),t.next=100):t.next=83;break;case 83:S?(b.b.back(),t.next=100):t.next=87;break;case 87:"1"!==e.isEntertain?t.next=91:(_.a.redirectTo({url:k.c.routes.shoppingAddress+"?isEntertain=1"}),t.next=100);break;case 91:if("2"===h&&e.checkDataIsChange())return B=((E=(M||{}).data)||{}).id,e.changeOrderAddress(-1===e.addressId?B:e.addressId),t.abrupt("return");t.next=99;break;case 99:A?-1!==e.addressId?e.onUpdateAddressSuccess(j):e.onCreateAddressSuccess(j):u&&"1"===g?($.a.emit(k.c.eventNames.takeawayAddress,Object.assign(j,{malladdress:!0})),Object(b.a)(2)):_.a.navigateBack();case 100:t.next=103;break;case 102:e.errorCodeHandel(M.code,M.message||"");case 103:e.saveLock=!1,t.next=109;break;case 106:t.prev=106,t.t3=t.catch(0),e.saveLock=!1;case 109:case"end":return t.stop()}}),t,n,[[0,106]])}))),function(e){return p.apply(this,arguments)}),e.errorCodeHandel=function(t,n){switch(t){case 1240:x.a.showModal({title:F().common_tips,content:F().insert_address_complete_tip,confirmText:F().insert_address_complete,confirmColor:"#DBA871",cancelText:F().common_no_need,onCancelPress:function(){_.a.navigateBack()},onConfirmPress:function(){}});break;case 510999:x.a.showModal({title:F().address_exp_title,content:F().address_exp_content2,showCancel:!1,confirmText:F().common_know,confirmColor:"#DBA871",onConfirmPress:function(){e.setState({shippingTip:F().address_exp_tip3})}});break;case 505143:case 511003:x.a.showToast({title:n});break;default:x.a.showToast({title:F().common_save_failed,icon:"none"})}},e.onCreateAddressSuccess=function(t){e.onEditOrCreateSuccessCallback&&e.onEditOrCreateSuccessCallback(t)},e.onUpdateAddressSuccess=function(t){e.onEditOrCreateSuccessCallback&&e.onEditOrCreateSuccessCallback(t)},e.selectHistoryPhone=function(t){setTimeout((function(){e.setState({showHistoryPhoneList:!1,phone:t})}),100)},e.changeOrderAddress=(o=d()(r.a.mark((function t(a){var s,o;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(s={addressId:a,orderId:e.changeOrder},e.isUnpaid)return t.next=4,Object(S.gc)(s);t.next=7;break;case 4:t.t0=t.sent,t.next=10;break;case 7:return t.next=9,Object(S.hc)(s);case 9:t.t0=t.sent;case 10:0===(o=((o=t.t0)||{}).code)?e.isUnpaid?Object(O.b)():b.b.back(2):(e.isUnpaid&&(e.saveLock=!1),e.setState({showOrderModal:!1}),e.showError(o));case 13:case"end":return t.stop()}}),t,n)}))),function(e){return o.apply(this,arguments)}),e.showError=function(t){x.a.showModal(1409===t&&e.isUnpaid?{content:"抱歉，地址不在门店可配送范围内，无法修改",showCancel:!1,confirmText:F().common_know,confirmColor:"#CE9C65"}:1404===t?{title:F().shopping_tips_address_c,content:"",showCancel:!1,confirmText:F().common_know,confirmColor:"#CE9C65",onConfirmPress:function(){b.b.back(2)}}:{title:F().shopping_tips_address_d,content:"",showCancel:!1,confirmText:F().common_know,confirmColor:"#CE9C65"})},e.hideHistoryPhoneList=function(){e.setState({showHistoryPhoneList:!1})},e.clearPhoneInput=function(){e.setState({phone:""})},e.goMapSearch=function(){var t=e.$router.params.changeOrder;_.a.navigateTo({url:k.c.routes.selectAddress+"?a=1"+(t?"&changeOrder="+t:"")+(e.shopId?"&shopId="+e.shopId:"")})},e.getModalConfig=function(){var t=(o=e.state||{}).address,n=o.linkman,a=o.sex,s=void 0===(s=o.phone)?"":s,o=void 0===(o=o.description)?"":o,r=void 0===(r=(t=t||{}).city)?"":r;return t=void 0===(t=t.name)?"":t,{title:F().shopping_address_change,firstText:r+" "+t+" "+(o||""),secondText:n+" （"+("male"===a?F().common_sir:F().common_lady)+"） "+s,tips:e.isUnpaid?"":F().shopping_tips_address_onlyone,onConfirm:function(){e.saveAction(!0)},onCancel:function(){e.setState({showOrderModal:!1})}}},e.getAddressImport=d()(r.a.mark((function t(){return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:try{_.a.chooseAddress({success:function(t){"chooseAddress:ok"===t.errMsg&&e.getAddressGeo(t)},fail:function(e){"chooseAddress:fail auth deny"!==(e=e.errMsg)&&"chooseAddress:fail authorize no response"!==e||x.a.showModal({title:"提示",content:"请在“设置-用户信息和位置信息”中允许喜茶使用您的信息。",showCancel:!1})}})}catch(t){M.a.thridApi(i()({},t,{logMsg:"Taro.chooseAddress: 收货地址错误"}),"src/pages/index/cloud_settlement/insert_address/index.tsx")}case 1:case"end":return t.stop()}}),t,n)}))),e.getAddressGeo=(s=d()(r.a.mark((function t(a){var s,o,i,d,c,p;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,s=void 0===(s=a.provinceName)?"":s,o=void 0===(o=a.cityName)?"":o,i=void 0===(i=a.countyName)?"":i,d=void 0===(d=a.detailInfo)?"":d,_.a.showLoading({title:F().common_loading}),t.next=5,Object(y.c)({cityName:o,address:""+(s===o?"":s)+o+i+d});case 5:if(c=t.sent,_.a.hideLoading(),p=(c=c||{}).code,c=void 0===(c=c.data)?{}:c,0!==(p=void 0===p?-1:p))t.next=20;else{if((p=c.pois).length&&0<p.length)return p=(c=p[0]).location.split(","),e.importAddress(p={addressChannel:2,citycode:c.citycode,coutry:c.country||"中国",province:c.pname,address:""+(s===o?"":s)+o+i,completeAddress:""+(s===o?"":s)+o+i+d,description:d,latitude:p[1],longitude:p[0],importMapData:a,district:c.adname,adCode:c.adcode||""}),t.abrupt("return");t.next=18}break;case 18:return _.a.showToast({title:"获取地址数据失败",icon:"none"}),t.abrupt("return");case 20:_.a.showToast({title:"存储地址失败",icon:"none"}),t.next=26;break;case 23:t.prev=23,t.t0=t.catch(0),_.a.showToast({title:"存储地址失败",icon:"none"});case 26:case"end":return t.stop()}}),t,n,[[0,23]])}))),function(e){return s.apply(this,arguments)}),e.importAddress=(a=d()(r.a.mark((function t(a){var s;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:e.channelFrom=a.addressChannel,s={linkman:a.importMapData.userName,phone:a.importMapData.telNumber,description:a.description,address:s={name:a.address,address:a.completeAddress,latitude:a.latitude,longitude:a.longitude,citycode:a.citycode,country:a.coutry,province:a.province,city:a.importMapData.cityName,adcode:a.adCode,district:a.district,addrNo:a.addrNo}},a.addrNo&&(s.addrNo=a.addrNo),s.deviateStatus=1,s.shippingTip="",e.useImport=!0,e.updateImportMap=!1,e.updateImportDescription=!1,e.setState(s);case 10:case"end":return t.stop()}}),t,n)}))),function(e){return a.apply(this,arguments)}),e.handleAddressTagClick=function(t){e.setState(t===e.state.selLabelIndex?{selLabelIndex:-1}:{selLabelIndex:t})},e.customComponents=["InsertAddressItem","HistoryPhoneList","AModal","Modal","HeyteaComponents"],l()(e,t)}a=m.Component,p()(P,a),t()(P,[{key:"_constructor",value:function(e){u()(P.prototype.__proto__||Object.getPrototypeOf(P.prototype),"_constructor",this).call(this,e),this.changeOrderNo="",this.labelArr=["家","公司","学校"],this.state={linkman:"",sex:"male",phone:"",isDfAddress:0,addrNo:"",address:{},description:"",showHistoryPhoneList:!1,phoneList:[],deviateStatus:1,maintained:!0,pageType:"",perfeactAddressTip:!1,selLabelIndex:-1};var t=(e=this.$router.params).isUnpaid;e=e.changeOrderNo,this.addressId=-1,this.saveLock=!1,this.channelFrom=this.$router.params.channelFrom?Number(this.$router.params.channelFrom):1,this.isUnpaid=t,this.changeOrderNo=e,this.$$refs=new _.a.RefsArray}},{key:"componentWillMount",value:function(){this.onWillMount()}},{key:"componentDidMount",value:(s=d()(r.a.mark((function e(){var t,n=this;return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return A.a.getInstance().events.on(k.c.eventNames.mapSelectAddress,(function(e){n.updateImportMap=!0,n.setState({address:e,deviateStatus:1,shippingTip:""})})),e.next=3,Object(f.a)(k.c.localStorageKeys.userInputPhone);case 3:(t=e.sent)&&t instanceof Array&&this.setState({phoneList:t});case 5:case"end":return e.stop()}}),e,this)}))),function(){return s.apply(this,arguments)})},{key:"componentDidShow",value:function(){I.a.postUserBase({type:"show",eventId:"1.16.1.1"})}},{key:"componentWillUnmount",value:function(){A.a.getInstance().events.off(k.c.eventNames.mapSelectAddress),C.b.getInstance().insertAddress=null}},{key:"_createData",value:function(){var e=this,t=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),n=this.labelArr,a=Object(m.genCompid)(t+"$compid__2057"),s=(a=o()(a,2))[0],r=(a=a[1],Object(m.genCompid)(t+"$compid__2058")),i=(r=o()(r,2))[0],d=(r=r[1],Object(m.genCompid)(t+"$compid__2059")),c=(d=o()(d,2))[0],p=(d=d[1],Object(m.genCompid)(t+"$compid__2060")),l=(p=o()(p,2))[0],u=(p=p[1],Object(m.genCompid)(t+"$compid__2061")),h=(u=o()(u,2))[0],_=(u=u[1],t=Object(m.genCompid)(t+"$compid__2062"),(t=o()(t,2))[0]),f=(t=t[1],(O=this.__state).sex),g=O.linkman,y=O.phone,v=O.address,b=O.description,S=O.showHistoryPhoneList,x=O.phoneList,A=O.deviateStatus,C=O.maintained,w=O.shippingTip,I=O.pageType,T=void 0!==(T=O.showOrderModal)&&T,$=O.isPerFeactSettlementAddress,O=O.isEditIndexAddress,L="male"===f?"p-insert-address-sex-item-single-label p-insert-address-sex-item-single-label-z-sel":"p-insert-address-sex-item-single-label",D="male"===f?k.c.hosts.cdn+"/img/common/circle_selected.png":k.c.hosts.cdn+"/img/common/circle_unselected.png",M="female"===f?"p-insert-address-sex-item-single-label p-insert-address-sex-item-single-label-z-sel":"p-insert-address-sex-item-single-label",P=(f="female"===f?k.c.hosts.cdn+"/img/common/circle_selected.png":k.c.hosts.cdn+"/img/common/circle_unselected.png",v.name&&0<v.name.length?"p-insert-delivery-address-item-select-label p-insert-delivery-address-item-select-label-z-black":"p-insert-delivery-address-item-select-label"),N=(v=v.name&&0<v.name.length?v.name:F().insert_address_click_select,x),j=(N=(N=0<y.length?x.filter((function(e){return-1!==e.indexOf(y)})):N).slice(0,4),x=!1,"2"===I&&(x=this.checkDataIsChange()),I=F().insert_address_linkman,F().insert_address_fill_address_name),E=(this.$AF0=function(t){e.setState({linkman:t})},F().insert_address_sex),B=(this.$AF1=function(){e.setState({sex:"male"})},F().common_sir),U=(this.$AF2=function(){e.setState({sex:"female"})},F().common_lady),H=F().insert_address_phone,K=F().insert_address_fill_address_phone,z=0<this.__state.phone.length,R=(this.$AF3=function(t){e.setState({phone:t})},this.$AF4=function(){e.setState({showHistoryPhoneList:!0})},Object(m.internal_inline_style)({overflow:"initial"})),V=F().shopping_address,W=(this.$AF5=function(e){return e.stopPropagation()},this.$AF6=function(t){t.stopPropagation(),e.setState({perfeactAddressTip:!1})},A=2!==A||C?null:F().address_exp_tip1,C=F().insert_address_door_no,F().insert_address_door_no_example),G=(this.$AF7=function(t){e.useImport&&(e.updateImportDescription=!0),e.setState({description:t})},x=x||$||O?"保存并使用":F().common_save,$=this.getModalConfig(),O=Boolean(w),this.labelArr.map((function(e,t){return{$LS__temp15:t+"p-address-label",$original:(e={$original:Object(m.internal_get_original)(e)}).$original}})));return m.propsManager.set({defaultValue:g,title:I,inputPlaceholder:j,inputType:"text",onInput:this.$AF0},a,s),m.propsManager.set({defaultValue:y,title:H,inputPlaceholder:K,inputType:"number",showClearBtn:z,onClearContent:this.clearPhoneInput,onInput:this.$AF3,onFocus:this.$AF4},r,i),m.propsManager.set({showBottomBorder:!0,defaultValue:b,title:C,inputPlaceholder:W,inputType:"text",maxLength:15,onInput:this.$AF7},d,c),S&&0<N.length&&m.propsManager.set({phoneList:N,onSelectItem:this.selectHistoryPhone,onClickMask:this.hideHistoryPhoneList},p,l),m.propsManager.set({show:T,modalConfig:$},u,h),m.propsManager.set({route:k.u.insertAddress},t,_),this.$$refs.pushRefs([{type:"component",id:"bdjdz",refName:"",fn:function(t){return e.$Modal=t}}]),Object.assign(this.__state,{anonymousState__temp:I,anonymousState__temp2:j,anonymousState__temp3:E,anonymousState__temp4:B,anonymousState__temp5:U,anonymousState__temp6:H,anonymousState__temp7:K,anonymousState__temp8:z,anonymousState__temp9:R,anonymousState__temp10:V,anonymousState__temp11:A,anonymousState__temp12:C,anonymousState__temp13:W,anonymousState__temp16:x,anonymousState__temp17:$,anonymousState__temp18:O,loopArray679:G,$compid__2057:a,$compid__2058:r,$compid__2059:d,$compid__2060:p,$compid__2061:u,$compid__2062:t,Cfg:k.c,maleImg:D,maleLabelCss:L,femaleImg:f,femaleLabelCss:M,addressCss:P,labelArr:n,filterPhoneList:N,addressTip:v,shippingTip:w}),this.__state}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){}},{key:"$AF2",value:function(e){}},{key:"$AF3",value:function(e){}},{key:"$AF4",value:function(e){}},{key:"$AF5",value:function(e){e.stopPropagation()}},{key:"$AF6",value:function(e){e.stopPropagation()}},{key:"$AF7",value:function(e){}}]),a=p=P,p.$$events=["getAddressImport","$AF1","$AF2","goMapSearch","$AF5","$AF6","handleAddressTagClick","onSaveAction"],p.$$componentPath="pages/index/cloud_settlement/insert_address/index",t=a,t=Object(h.a)([Object(T.inject)("shoppingBagStore","user","cloudShoppingBagStore"),T.observer],t),Component(n(0).default.createComponent(t,!0))},332:function(e,t,n){e.exports=n.p+"pages/index/cloud_settlement/insert_address/index.wxml"}},[[3275,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/insert_address/index.js");
 		__wxRoute = 'pages/index/cloud_settlement/select_address/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/select_address/index.js';	define("pages/index/cloud_settlement/select_address/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[433],{1392:function(e,t,n){n(333)},1393:function(e,t,n){},3276:function(e,t,n){n.r(t),n(1392),t=n(1);var o,s=n.n(t),a=(t=n(5),n.n(t)),p=(t=n(6),t=n.n(t),n(3)),r=n.n(p),c=(p=n(9),n.n(p)),i=(p=n(7),p=n.n(p),n(0)),_=n.n(i),d=n(10),h=n(48),u=n(13),l=(n(1393),function(){return d.a.getLang("","address")});function f(){var e,t;a()(this,f);for(var n=arguments.length,o=Array(n),s=0;s<n;s++)o[s]=arguments[s];return(t=e=r()(this,(t=f.__proto__||Object.getPrototypeOf(f)).call.apply(t,[this].concat(o)))).$usedState=["$compid__1782"],e.config={navigationBarTitleText:l().search_address_nav,disableScroll:!0},e.checkPageType=function(t){var n=(t=t||{}).changeOrder;t=t.shopId,e.setState({pageType:n=void 0!==n&&n?"2":"",shopId:Number(void 0===t?"":t)})},e.customComponents=["MapSearch"],r()(e,t)}o=i.Component,p()(f,o),t()(f,[{key:"_constructor",value:function(){c()(f.prototype.__proto__||Object.getPrototypeOf(f.prototype),"_constructor",this).apply(this,arguments),this.$$refs=new _.a.RefsArray}},{key:"componentDidShow",value:function(){u.a.postUserBase({type:"show",eventId:"1.17.1.1"})}},{key:"componentDidMount",value:function(){Object(h.b)(l().search_address_nav),this.checkPageType(this.$router&&this.$router.params||{})}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var e=this.$prefix,t=(e=Object(i.genCompid)(e+"$compid__1782"),(e=s()(e,2))[0]),n=this.__state||{},o=n.pageType;return i.propsManager.set({pageType:void 0===o?"":o,shopId:n.shopId},e=e[1],t),Object.assign(this.__state,{$compid__1782:e}),this.__state}}]),o=p=f,p.$$events=[],p.$$componentPath="pages/index/cloud_settlement/select_address/index",t=o,Component(n(0).default.createComponent(t,!0))},333:function(e,t,n){e.exports=n.p+"pages/index/cloud_settlement/select_address/index.wxml"}},[[3276,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/select_address/index.js");
 		__wxRoute = 'pages/index/cloud_settlement/cup_sticker/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/cup_sticker/index.js';	define("pages/index/cloud_settlement/cup_sticker/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[418],{1394:function(u,D,e){e(334)},1395:function(u,D,e){},3247:function(u,D,e){e.r(D),e(1394),D=e(2);var t=e.n(D),n=(D=e(8),e.n(D)),r=(D=e(16),e.n(D)),a=(D=e(27),e.n(D)),F=(D=e(1),e.n(D)),c=(D=e(5),e.n(D)),i=(D=e(6),D=e.n(D),e(3)),o=e.n(i),C=(i=e(9),e.n(i)),s=(i=e(7),i=e.n(i),e(0)),E=e.n(s),f=e(19),p=e(11),l=e(32),m=e(75),B=e(157),d=e(31),A=e(97),b=e(4),_=e(12),g=e(10),h=e(45),y=e(13),k=e(29),x=e(20),j=e(36),O=e(14),S=e(90),v=(e(1395),/\uD83C\uDFF4\uDB40\uDC67\uDB40\uDC62(?:\uDB40\uDC65\uDB40\uDC6E\uDB40\uDC67|\uDB40\uDC73\uDB40\uDC63\uDB40\uDC74|\uDB40\uDC77\uDB40\uDC6C\uDB40\uDC73)\uDB40\uDC7F|\uD83D\uDC68(?:\uD83C\uDFFC\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68\uD83C\uDFFB|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFF\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB-\uDFFE])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFE\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB-\uDFFD])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFD\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB\uDFFC])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\u200D(?:\u2764\uFE0F\u200D(?:\uD83D\uDC8B\u200D)?\uD83D\uDC68|(?:\uD83D[\uDC68\uDC69])\u200D(?:\uD83D\uDC66\u200D\uD83D\uDC66|\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67]))|\uD83D\uDC66\u200D\uD83D\uDC66|\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67])|(?:\uD83D[\uDC68\uDC69])\u200D(?:\uD83D[\uDC66\uDC67])|[\u2695\u2696\u2708]\uFE0F|\uD83D[\uDC66\uDC67]|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|(?:\uD83C\uDFFB\u200D[\u2695\u2696\u2708]|\uD83C\uDFFF\u200D[\u2695\u2696\u2708]|\uD83C\uDFFE\u200D[\u2695\u2696\u2708]|\uD83C\uDFFD\u200D[\u2695\u2696\u2708]|\uD83C\uDFFC\u200D[\u2695\u2696\u2708])\uFE0F|\uD83C\uDFFB\u200D(?:\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C[\uDFFB-\uDFFF])|(?:\uD83E\uDDD1\uD83C\uDFFB\u200D\uD83E\uDD1D\u200D\uD83E\uDDD1|\uD83D\uDC69\uD83C\uDFFC\u200D\uD83E\uDD1D\u200D\uD83D\uDC69)\uD83C\uDFFB|\uD83E\uDDD1(?:\uD83C\uDFFF\u200D\uD83E\uDD1D\u200D\uD83E\uDDD1(?:\uD83C[\uDFFB-\uDFFF])|\u200D\uD83E\uDD1D\u200D\uD83E\uDDD1)|(?:\uD83E\uDDD1\uD83C\uDFFE\u200D\uD83E\uDD1D\u200D\uD83E\uDDD1|\uD83D\uDC69\uD83C\uDFFF\u200D\uD83E\uDD1D\u200D(?:\uD83D[\uDC68\uDC69]))(?:\uD83C[\uDFFB-\uDFFE])|(?:\uD83E\uDDD1\uD83C\uDFFC\u200D\uD83E\uDD1D\u200D\uD83E\uDDD1|\uD83D\uDC69\uD83C\uDFFD\u200D\uD83E\uDD1D\u200D\uD83D\uDC69)(?:\uD83C[\uDFFB\uDFFC])|\uD83D\uDC69(?:\uD83C\uDFFE\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB-\uDFFD\uDFFF])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFC\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB\uDFFD-\uDFFF])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFB\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFC-\uDFFF])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFD\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB\uDFFC\uDFFE\uDFFF])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\u200D(?:\u2764\uFE0F\u200D(?:\uD83D\uDC8B\u200D(?:\uD83D[\uDC68\uDC69])|\uD83D[\uDC68\uDC69])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFF\u200D(?:\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD]))|\uD83D\uDC69\u200D\uD83D\uDC69\u200D(?:\uD83D\uDC66\u200D\uD83D\uDC66|\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67]))|(?:\uD83E\uDDD1\uD83C\uDFFD\u200D\uD83E\uDD1D\u200D\uD83E\uDDD1|\uD83D\uDC69\uD83C\uDFFE\u200D\uD83E\uDD1D\u200D\uD83D\uDC69)(?:\uD83C[\uDFFB-\uDFFD])|\uD83D\uDC69\u200D\uD83D\uDC66\u200D\uD83D\uDC66|\uD83D\uDC69\u200D\uD83D\uDC69\u200D(?:\uD83D[\uDC66\uDC67])|(?:\uD83D\uDC41\uFE0F\u200D\uD83D\uDDE8|\uD83D\uDC69(?:\uD83C\uDFFF\u200D[\u2695\u2696\u2708]|\uD83C\uDFFE\u200D[\u2695\u2696\u2708]|\uD83C\uDFFC\u200D[\u2695\u2696\u2708]|\uD83C\uDFFB\u200D[\u2695\u2696\u2708]|\uD83C\uDFFD\u200D[\u2695\u2696\u2708]|\u200D[\u2695\u2696\u2708])|(?:(?:\u26F9|\uD83C[\uDFCB\uDFCC]|\uD83D\uDD75)\uFE0F|\uD83D\uDC6F|\uD83E[\uDD3C\uDDDE\uDDDF])\u200D[\u2640\u2642]|(?:\u26F9|\uD83C[\uDFCB\uDFCC]|\uD83D\uDD75)(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2640\u2642]|(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD37-\uDD39\uDD3D\uDD3E\uDDB8\uDDB9\uDDCD-\uDDCF\uDDD6-\uDDDD])(?:(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2640\u2642]|\u200D[\u2640\u2642])|\uD83C\uDFF4\u200D\u2620)\uFE0F|\uD83D\uDC69\u200D\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67])|\uD83C\uDFF3\uFE0F\u200D\uD83C\uDF08|\uD83D\uDC15\u200D\uD83E\uDDBA|\uD83D\uDC69\u200D\uD83D\uDC66|\uD83D\uDC69\u200D\uD83D\uDC67|\uD83C\uDDFD\uD83C\uDDF0|\uD83C\uDDF4\uD83C\uDDF2|\uD83C\uDDF6\uD83C\uDDE6|[#\*0-9]\uFE0F\u20E3|\uD83C\uDDE7(?:\uD83C[\uDDE6\uDDE7\uDDE9-\uDDEF\uDDF1-\uDDF4\uDDF6-\uDDF9\uDDFB\uDDFC\uDDFE\uDDFF])|\uD83C\uDDF9(?:\uD83C[\uDDE6\uDDE8\uDDE9\uDDEB-\uDDED\uDDEF-\uDDF4\uDDF7\uDDF9\uDDFB\uDDFC\uDDFF])|\uD83C\uDDEA(?:\uD83C[\uDDE6\uDDE8\uDDEA\uDDEC\uDDED\uDDF7-\uDDFA])|\uD83E\uDDD1(?:\uD83C[\uDFFB-\uDFFF])|\uD83C\uDDF7(?:\uD83C[\uDDEA\uDDF4\uDDF8\uDDFA\uDDFC])|\uD83D\uDC69(?:\uD83C[\uDFFB-\uDFFF])|\uD83C\uDDF2(?:\uD83C[\uDDE6\uDDE8-\uDDED\uDDF0-\uDDFF])|\uD83C\uDDE6(?:\uD83C[\uDDE8-\uDDEC\uDDEE\uDDF1\uDDF2\uDDF4\uDDF6-\uDDFA\uDDFC\uDDFD\uDDFF])|\uD83C\uDDF0(?:\uD83C[\uDDEA\uDDEC-\uDDEE\uDDF2\uDDF3\uDDF5\uDDF7\uDDFC\uDDFE\uDDFF])|\uD83C\uDDED(?:\uD83C[\uDDF0\uDDF2\uDDF3\uDDF7\uDDF9\uDDFA])|\uD83C\uDDE9(?:\uD83C[\uDDEA\uDDEC\uDDEF\uDDF0\uDDF2\uDDF4\uDDFF])|\uD83C\uDDFE(?:\uD83C[\uDDEA\uDDF9])|\uD83C\uDDEC(?:\uD83C[\uDDE6\uDDE7\uDDE9-\uDDEE\uDDF1-\uDDF3\uDDF5-\uDDFA\uDDFC\uDDFE])|\uD83C\uDDF8(?:\uD83C[\uDDE6-\uDDEA\uDDEC-\uDDF4\uDDF7-\uDDF9\uDDFB\uDDFD-\uDDFF])|\uD83C\uDDEB(?:\uD83C[\uDDEE-\uDDF0\uDDF2\uDDF4\uDDF7])|\uD83C\uDDF5(?:\uD83C[\uDDE6\uDDEA-\uDDED\uDDF0-\uDDF3\uDDF7-\uDDF9\uDDFC\uDDFE])|\uD83C\uDDFB(?:\uD83C[\uDDE6\uDDE8\uDDEA\uDDEC\uDDEE\uDDF3\uDDFA])|\uD83C\uDDF3(?:\uD83C[\uDDE6\uDDE8\uDDEA-\uDDEC\uDDEE\uDDF1\uDDF4\uDDF5\uDDF7\uDDFA\uDDFF])|\uD83C\uDDE8(?:\uD83C[\uDDE6\uDDE8\uDDE9\uDDEB-\uDDEE\uDDF0-\uDDF5\uDDF7\uDDFA-\uDDFF])|\uD83C\uDDF1(?:\uD83C[\uDDE6-\uDDE8\uDDEE\uDDF0\uDDF7-\uDDFB\uDDFE])|\uD83C\uDDFF(?:\uD83C[\uDDE6\uDDF2\uDDFC])|\uD83C\uDDFC(?:\uD83C[\uDDEB\uDDF8])|\uD83C\uDDFA(?:\uD83C[\uDDE6\uDDEC\uDDF2\uDDF3\uDDF8\uDDFE\uDDFF])|\uD83C\uDDEE(?:\uD83C[\uDDE8-\uDDEA\uDDF1-\uDDF4\uDDF6-\uDDF9])|\uD83C\uDDEF(?:\uD83C[\uDDEA\uDDF2\uDDF4\uDDF5])|(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD37-\uDD39\uDD3D\uDD3E\uDDB8\uDDB9\uDDCD-\uDDCF\uDDD6-\uDDDD])(?:\uD83C[\uDFFB-\uDFFF])|(?:\u26F9|\uD83C[\uDFCB\uDFCC]|\uD83D\uDD75)(?:\uD83C[\uDFFB-\uDFFF])|(?:[\u261D\u270A-\u270D]|\uD83C[\uDF85\uDFC2\uDFC7]|\uD83D[\uDC42\uDC43\uDC46-\uDC50\uDC66\uDC67\uDC6B-\uDC6D\uDC70\uDC72\uDC74-\uDC76\uDC78\uDC7C\uDC83\uDC85\uDCAA\uDD74\uDD7A\uDD90\uDD95\uDD96\uDE4C\uDE4F\uDEC0\uDECC]|\uD83E[\uDD0F\uDD18-\uDD1C\uDD1E\uDD1F\uDD30-\uDD36\uDDB5\uDDB6\uDDBB\uDDD2-\uDDD5])(?:\uD83C[\uDFFB-\uDFFF])|(?:[\u231A\u231B\u23E9-\u23EC\u23F0\u23F3\u25FD\u25FE\u2614\u2615\u2648-\u2653\u267F\u2693\u26A1\u26AA\u26AB\u26BD\u26BE\u26C4\u26C5\u26CE\u26D4\u26EA\u26F2\u26F3\u26F5\u26FA\u26FD\u2705\u270A\u270B\u2728\u274C\u274E\u2753-\u2755\u2757\u2795-\u2797\u27B0\u27BF\u2B1B\u2B1C\u2B50\u2B55]|\uD83C[\uDC04\uDCCF\uDD8E\uDD91-\uDD9A\uDDE6-\uDDFF\uDE01\uDE1A\uDE2F\uDE32-\uDE36\uDE38-\uDE3A\uDE50\uDE51\uDF00-\uDF20\uDF2D-\uDF35\uDF37-\uDF7C\uDF7E-\uDF93\uDFA0-\uDFCA\uDFCF-\uDFD3\uDFE0-\uDFF0\uDFF4\uDFF8-\uDFFF]|\uD83D[\uDC00-\uDC3E\uDC40\uDC42-\uDCFC\uDCFF-\uDD3D\uDD4B-\uDD4E\uDD50-\uDD67\uDD7A\uDD95\uDD96\uDDA4\uDDFB-\uDE4F\uDE80-\uDEC5\uDECC\uDED0-\uDED2\uDED5\uDEEB\uDEEC\uDEF4-\uDEFA\uDFE0-\uDFEB]|\uD83E[\uDD0D-\uDD3A\uDD3C-\uDD45\uDD47-\uDD71\uDD73-\uDD76\uDD7A-\uDDA2\uDDA5-\uDDAA\uDDAE-\uDDCA\uDDCD-\uDDFF\uDE70-\uDE73\uDE78-\uDE7A\uDE80-\uDE82\uDE90-\uDE95])|(?:[#\*0-9\xA9\xAE\u203C\u2049\u2122\u2139\u2194-\u2199\u21A9\u21AA\u231A\u231B\u2328\u23CF\u23E9-\u23F3\u23F8-\u23FA\u24C2\u25AA\u25AB\u25B6\u25C0\u25FB-\u25FE\u2600-\u2604\u260E\u2611\u2614\u2615\u2618\u261D\u2620\u2622\u2623\u2626\u262A\u262E\u262F\u2638-\u263A\u2640\u2642\u2648-\u2653\u265F\u2660\u2663\u2665\u2666\u2668\u267B\u267E\u267F\u2692-\u2697\u2699\u269B\u269C\u26A0\u26A1\u26AA\u26AB\u26B0\u26B1\u26BD\u26BE\u26C4\u26C5\u26C8\u26CE\u26CF\u26D1\u26D3\u26D4\u26E9\u26EA\u26F0-\u26F5\u26F7-\u26FA\u26FD\u2702\u2705\u2708-\u270D\u270F\u2712\u2714\u2716\u271D\u2721\u2728\u2733\u2734\u2744\u2747\u274C\u274E\u2753-\u2755\u2757\u2763\u2764\u2795-\u2797\u27A1\u27B0\u27BF\u2934\u2935\u2B05-\u2B07\u2B1B\u2B1C\u2B50\u2B55\u3030\u303D\u3297\u3299]|\uD83C[\uDC04\uDCCF\uDD70\uDD71\uDD7E\uDD7F\uDD8E\uDD91-\uDD9A\uDDE6-\uDDFF\uDE01\uDE02\uDE1A\uDE2F\uDE32-\uDE3A\uDE50\uDE51\uDF00-\uDF21\uDF24-\uDF93\uDF96\uDF97\uDF99-\uDF9B\uDF9E-\uDFF0\uDFF3-\uDFF5\uDFF7-\uDFFF]|\uD83D[\uDC00-\uDCFD\uDCFF-\uDD3D\uDD49-\uDD4E\uDD50-\uDD67\uDD6F\uDD70\uDD73-\uDD7A\uDD87\uDD8A-\uDD8D\uDD90\uDD95\uDD96\uDDA4\uDDA5\uDDA8\uDDB1\uDDB2\uDDBC\uDDC2-\uDDC4\uDDD1-\uDDD3\uDDDC-\uDDDE\uDDE1\uDDE3\uDDE8\uDDEF\uDDF3\uDDFA-\uDE4F\uDE80-\uDEC5\uDECB-\uDED2\uDED5\uDEE0-\uDEE5\uDEE9\uDEEB\uDEEC\uDEF0\uDEF3-\uDEFA\uDFE0-\uDFEB]|\uD83E[\uDD0D-\uDD3A\uDD3C-\uDD45\uDD47-\uDD71\uDD73-\uDD76\uDD7A-\uDDA2\uDDA5-\uDDAA\uDDAE-\uDDCA\uDDCD-\uDDFF\uDE70-\uDE73\uDE78-\uDE7A\uDE80-\uDE82\uDE90-\uDE95])\uFE0F|(?:[\u261D\u26F9\u270A-\u270D]|\uD83C[\uDF85\uDFC2-\uDFC4\uDFC7\uDFCA-\uDFCC]|\uD83D[\uDC42\uDC43\uDC46-\uDC50\uDC66-\uDC78\uDC7C\uDC81-\uDC83\uDC85-\uDC87\uDC8F\uDC91\uDCAA\uDD74\uDD75\uDD7A\uDD90\uDD95\uDD96\uDE45-\uDE47\uDE4B-\uDE4F\uDEA3\uDEB4-\uDEB6\uDEC0\uDECC]|\uD83E[\uDD0F\uDD18-\uDD1F\uDD26\uDD30-\uDD39\uDD3C-\uDD3E\uDDB5\uDDB6\uDDB8\uDDB9\uDDBB\uDDCD-\uDDCF\uDDD1-\uDDDD]|[\u2660-\u2767])|(?:[\u2639])|(?:[\u2763\ufe0f\u2764\ufe0f\u270f\ufe0f\u2702\ufe0f\u2712\ufe0f\u2709\ufe0f\u2697\ufe0f\u2694\ufe0f\u26b0\ufe0f\u26cf\u2699\ufe0f\u26d3\u2692\u2696\ufe0f\u23f1\u23f2\u260e\ufe0f\u2328\ufe0f\u26e9\u26f0\u26f1\u2708\ufe0f\u265f\u2602\ufe0f\u26c8\u2600\ufe0f\u2601\ufe0f\u2604\ufe0f\u2618\ufe0f\u26d1\u25c0\ufe0f\u27a1\ufe0f\u23ee\u23ed\u25b6\ufe0f\u23f8\u23ef\u23f9\u23fa\u23cf\ufe0f\u2139\ufe0f\u24c2\ufe0f\u2747\ufe0f\u2733\ufe0f\u269c\ufe0f\u267b\ufe0f\u2049\ufe0f\u303d\ufe0f\u26a0\ufe0f\u203c\ufe0f\u2668\ufe0f\u3297\ufe0f\u3299\ufe0f\u2734\ufe0f\u269b\ufe0f\u2622\ufe0f\u262f\ufe0f\u2626\ufe0f\u2638\ufe0f\u2721\ufe0f\u262e\ufe0f\u271d\ufe0f\u262a\ufe0f\u2603\ufe0f\u2744\ufe0f\u2665\ufe0f\u2666\ufe0f\u2663\ufe0f\u2660\ufe0f\u2b1c\ufe0f\u2b1b\ufe0f\u25ab\ufe0f\u25fe\ufe0f\u2611\ufe0f\u3030\ufe0f\u2714\ufe0f\ud83d\udc41\u200d\ud83d\udde8\u2122\ufe0f\u267e\u2716\ufe0f\u21a9\ufe0f\u2934\ufe0f\u2935\ufe0f\u2935\ufe0f\u2199\ufe0f\u2196\ufe0f\u2195\ufe0f\u2194\ufe0f])|(?:[\u2103\u2620\ufe0f\u263a\ufe0f])/g),w=/[皚噯藹靄愛嬡礙曖璦僾薆腤鮟盫啽垵唵骯枊醠垇爊嶅璈翺謷芺襖奡奧朳夿豝鲃胈壩弝罷栢擺敗攽頒斒蝂魬辦姅絆幫綁謗塝稖鎊寶飽報菢鮑虣貝狽備鋇偝憊輩骳糒倴伻繃菶琫镚屄鲾柲佊沘筆幣畢閉诐邲珌斃梐堛愊皕赑煏腷閟馝駜髲觱鮅奰饆襣躄鷩邊編箯貶惼稨藊抃汳變昪揙艑辯辮標猋幖滮熛瀌褾檦俵鼈別癟邠賓濱瀕蠙擯栟餅蛃並幷撥剝袯缽嶓駁瓝浡鉑葧馎鲌僰镈襮峬庯餔蔔補蔀篰財綵縩參殘蠶慚慘憯黲燦倉滄蒼艙鑶冊側廁測敇箣梣層臿嗏艖垞嵖侘詫摻攙幨讒饞纏蟬鋋瀍巉镵産刬浐鏟闡繟顫韂琩腸嘗償鲿廠場鋹玚暢韔弨鈔眧麨車唓徹塵陳趻墋踸闖襯疢稱偁牚琤赪撐誠郕宬脭懲騁瓻摛癡馳遲齒恥抶熾憏沖翀憃蟲寵篘犨綢疇籌躊懤醜殠摴廚鋤雛櫥幮礎儲齼處琡觸歜膗傳歂荈僢囪瘡摐噇創菙錘堾鰆純漘踳辵娖綽逴歠玼詞辭佌佽賜從蔥聰叢湊躥竄錯襜裯篅錞達帶貸單擔鄲膽紞撣誕彈憚當擋黨蕩檔導島搗禱盜燈鄧鞮敵滌玓遞締顛點電墊澱釣諜疊釘頂訂錠丟東蕫動凍棟鬥郖讀犢獨賭鍍斷緞鍛隊對兌祋噸惇鈍頓奪敚墮砵妸訛鵝額阨惡餓諤兒爾餌貳祊偪發罰閥琺礬釩煩璠瀿鐇氾汎飯範販訪紡昉飛婓誹廢費紛墳奮憤糞豐風沨楓瘋鋒馮縫諷鳳膚枹琈輻撫輔訃婦負複賦縛蝜該鈣蓋幹迀稈趕贛岡剛崗綱鋼臯鎬鴿擱閣個鉻箇郠宮龔鞏貢溝鈎緱玽構購夠蠱穀顧剮關觀館貫慣瓘廣歸龜規閨軌詭劊櫃貴輥滾鍋囯國過餲侅浛琀傼淏灝訸佫郈鄠晄滉瀖皀筴伡諔譏擊饑機雞積績緝級極姞輯幾擠計記紀際劑濟繼薊夾莢頰賈鉀價駕幵堅殲間艱監箋緘篯瀐揀儉繭撿減檢鹼簡堿見餞劍薦賤澗艦漸濺踐鑒鍵將漿講獎槳蔣醬嬌澆驕膠鐎絞餃矯腳鉸攪繳轎較階稭節傑潔結屆誡琎僅緊謹錦盡勁進晉燼經莖荊驚鯨頸淨徑痙競靜鏡糾舊廄駒舉姖劇懼據鋸鵑絹決訣玦絕覺軍鈞駿珺挾檻開凱鱇邟囥顆殼課墾懇摳庫褲誇塊儈寬梡況曠礦虧巋窺潰饋匱焜壸梱擴闊鄜摎樛翋臘蠟來萊賴蘭攔欄闌藍讕瀾籃覽攬纜懶爛濫撈勞澇嫪樂玏鐳壘傫淚類離犂籬禮裏鯉曆厲麗勵瀝隸珕礫倆連簾憐漣蓮聯鐮斂臉練煉戀鏈涼糧兩諒輛遼療鐐獵鄰臨鏻鱗驎凜賃靈嶺淩鈴琌齡領劉餾龍嚨籠聾隴壟攏婁樓摟簍盧廬蘆爐顱瓐鹵虜擄魯甪陸侓坴錄賂琭祿鏴驢呂侶縷慮綠孿巒攣灤亂掄侖倫淪綸輪論羅蘿邏鑼籮騾絡駱苾媽馬瑪碼螞祃罵傌鬕嗎買邁麥賣脈蠻饅樠瞞滿謾貓錨鉚貿鄚沒黴渼鎂門悶們錳夢彌謎洣覓冪芇綿緬廟滅旻閩憫湣鳴銘鄍謬謀畝耏內納鈉侽難遖揇湳婻撓惱腦鬧婥餒妳擬膩撚攆釀鳥聶齧鑷鎳擰獰檸濘紐杻鈕農濃膿槈瘧諾歐毆鷗嘔漚湴棓琲絣鎞鞞萹徧骉麃藨穮摽馞鵏吥尨妑箄眅柈盤坢龐賠珮噴芃倗傰搒鵬剻伾椑騙飄貧頻評憑蘋郱洴玶潑頗哱撲鋪鯆樸譜儭琯彊淒棲齊臍騎豈啓氣訖棄扡遷釺牽鉛謙簽錢鉗潛淺譴塹嗆槍強牆薔搶鄡鍬蹻喬僑橋竅翹竊親欽嵚寢氫輕傾頃請慶窮瓊萩逎區驅軀趨麯齲鐉權顴勸卻確鵲瀼讓饒擾繞熱認讱紉韌礽絨榮镕瀜鄏軟銳閏潤鄀婼渃偲穇懆綝輴鏸灑薩鰓賽傘喪騷掃澀琗殺紗篩曬刪閃陝繕贍傷賞燒卲紹賒設懾攝侁紳珅審嬸腎滲聲勝繩聖屍師詩邿獅濕時識實蝕駛勢視試飾適釋奭壽獸書樞陎鄃輸贖璹術樹豎數帥雙誰稅順說爍碩絲佀飼騃娀慫聳訟誦頌擻蘇玊訴肅璛雖葰綏隨歲孫損筍縮瑣鎖廈柵屬俶調獺撻擡態貪攤灘癱壇談譚歎湯燙弢濤縧慆梼檮討騰謄銻珶漽題體屜淟琠條貼鐵廳聽烴珽銅統頭禿圖凃塗團頹蛻脫馱駝鴕橢窪襪彎灣頑萬網爲韋圍違維湋濰偉僞緯葦蒍衛謂溫紋聞穩問甕撾渦窩蝸臥偓烏汙嗚誣鎢無吳蕪塢珷務扤誤霧扱滀滈觟叚徦釐繻姺潚娭晞犧傒錫燨谿雟習襲銑鱚戲細郤蝦俠峽狹轄嚇纖鍁鮮伭閑賢鹹銜顯險縣現線憲餡缐羨獻鄉廂鑲詳響項蕭銷囂曉嘯蠍協脅諧攜寫瀉偰謝邤鋅釁興婞涬讻洶訩繡琇鏽須訏虛欻噓俆許珝敘緒續軒睻玹懸選烜癬絢琄學勳尋馴詢紃珣鄩訓訊遜籲叆媕闇晻墺訑僥俓妜鐍涒涴琟郚壓鴉鴨厓啞亞訝煙閹傿嚴鹽閻顔匽厭彥硯豔驗諺嬿鴦揚陽旸楊瘍崵暘卬養癢樣堯窯傜謠搖遙瑤藥爺業葉頁醫祎銥儀詒遺頤彜佁蟻義億憶藝議異譯繹詣誼燚繶瀷陰蔭珢銀飲隱應嬰渶纓櫻鷹熒瑩螢營蠅贏穎喲傭擁癰鄘詠湧踴優憂猶郵鈾遊羑祐誘邘玙魚娛漁輿與嶼語鄅萭馭彧獄預淯禦琙譽鴛淵員園圓緣轅遠願約礿嶽鑰悅閱躍粵黦雲勻妘沄鄖隕運暈醞缊韻蘊嶒蹅茝僝長鼌胵絺紬搊偢骴薋泚跐欑亶篸剸雜災菑載攢儹暫贊瓉贓髒鑿棗竈則擇澤責賊贈齇紮劄軋閘鍘詐齋債氈鳣斬盞嶄輾佔戰棧綻張漲帳脹賬趙肈蟄轍鍺這貞針偵鍼診陣鎮爭姃掙猙睜證鄭幀織臸執職沚紙幟質摯晊擲滯瓆妐終鍾腫種衆謅郮軸晝皺驟誅諸豬燭罜囑矚貯駐築註鑄專磚轉賺妝莊樁裝壯狀戅錐墜綴贅諄棁琸濁灂茲資漬綜蹤總縱鄒郰傶詛組珇鑽鐏僔【】()（）♂♀《》<>−€°←↑→↓「」『』〔〕•—…ㅂㅈㄷㄱ쇼ㅕㅑㅐㅔㅁㄴㅇㄹ호ㅓㅋㅌㅊ퓨ㅜㅡㅃㅉㄸㄲㅆ]|[^\u4e00-\u9fa5a-zA-Z0-9,.，。;；/、'"“”‘’!！¥?？:：@#%&~\u0800-\u4e00\u000d\u000a\u3040-\u31FF\u0020]+$/gm,I=/□/g,$=function(u){return!("string"!=typeof u||!(I.test(u)||v.test(u)||w.test(u)))},T=e(26),P=e(24),M=e(21),R=function(){return g.a.getLang("","settlement")},L=(q=b.c.hosts.cdn)+"/img/party/default_heytea.png",U=Object(S.e)(),q=(q=E.a.Component,i()(N,q),D()(N,[{key:"_constructor",value:function(u){C()(N.prototype.__proto__||Object.getPrototypeOf(N.prototype),"_constructor",this).call(this,u),this.$$refs=new E.a.RefsArray}},{key:"_createData",value:function(){var u,D,e,c,i=this,o=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),C=Object(s.genCompid)(o+"$compid__2053"),x=(C=F()(C,2))[0],S=(C=C[1],Object(s.genCompid)(o+"$compid__2054")),v=(S=F()(S,2))[0],w=(S=S[1],Object(s.genCompid)(o+"$compid__2055")),I=(w=F()(w,2))[0],q=(w=w[1],o=Object(s.genCompid)(o+"$compid__2056"),(o=F()(o,2))[0]),N=(o=o[1],Object(s.useRouter)()),G=Object(s.useState)(""),z=(G=F()(G,2))[0],H=G[1],J=(G=Object(s.useState)([]),(G=F()(G,2))[0]),V=G[1],Y=(G=Object(s.useState)([]),(G=F()(G,2))[0]),K=(G=Object(s.useState)(0),(G=F()(G,2))[0]),Z=G[1],Q=(G=Object(s.useState)(!1),(G=F()(G,2))[0]),W=G[1],X=(G=Object(s.useState)(!1),(G=F()(G,2))[1]),uu=(G=Object(s.useState)([]),(G=F()(G,2))[0]),Du=G[1],eu=Object(s.useRef)(0),tu=(G=Object(s.useState)(!1),(G=F()(G,2))[0]),nu=G[1],ru=(G=Object(s.useState)(1),(G=F()(G,2))[0]),au=G[1],Fu=Object(s.useMemo)((function(){return[2,3].includes(ru)}),[ru]),cu=(G=Object(s.useState)(A.a.CUSTOM_MADE),(G=F()(G,2))[0]),iu=G[1],ou=(G=Object(s.useState)(!1),G=F()(G,2),G=Object(s.useState)(!1),(G=F()(G,2))[0]),Cu=G[1],su=Object(s.useRef)(),Eu=(G=uu[eu.current],J[eu.current]||null),fu=Object(s.useRef)([]),pu=(K=Y[K],Object(s.useMemo)((function(){return[Object(f.j)(-6),Object(f.j)(90),Object(f.j)(40),Object(f.j)(16),Object(f.j)(8)]}),[])),lu=Object(s.useState)([]),mu=(lu=F()(lu,2))[0],Bu=lu[1],du=Object(s.useRef)([]),Au=(lu=Object(s.useState)(null),(lu=F()(lu,2))[0]),bu=lu[1],_u=Object(s.useRef)([]),gu=Object(s.useRef)(!1),hu=(lu=Object(s.useState)(!1),(lu=F()(lu,2))[0]),yu=lu[1],ku=Object(s.useRef)(!1),xu=(lu=Object(s.useState)(""),(lu=F()(lu,2))[0]),ju=lu[1],Ou=Object(s.useRef)(),Su=Object(s.useRef)(0),vu=(lu=M.e.shop,(P.a.isPartyMode&&P.a.shop?P.a.shop:lu).id),wu=function(u){return 5<u.length?u.slice(0,5)+"...":u},Iu=(lu=Object(s.useState)({sequence:1,isRandom:!1}),(lu=F()(lu,2))[0]),$u=lu[1],Tu=(lu=function(){mu.length<=1||(y.a.postUserBase({type:"click",eventId:"8.402.2.1"}),Au&&-1===Au.id&&bu(mu[0]),Au&&-1!==Au.id&&nu(!1),_u.current.length&&!1===gu.current&&(gu.current=!0),yu(!1===hu))},function(u,D){var e=[].concat(a()(_u.current));e[D]=r()({},uu[D],u),_u.current=e,_u.current.length&&!1===gu.current&&(gu.current=!0)}),Pu=function(u){y.a.postUserBase({type:"click",eventId:"8.300.2.6",data:{topic_name:u}}),y.a.postUserBase({type:"click",eventId:"8.402.2.2"})},Mu=Object(h.a)(n()(t.a.mark((function u(){var D,e,n,F,c;return t.a.wrap((function(u){for(;;)switch(u.prev=u.next){case 0:if(Au&&Iu.sequence)return D={sequence:Iu.sequence,isRandom:Iu.isRandom,themeId:Au.id,copywritingGroupId:Au.copywritingGroupId},u.next=4,Object(d.m)(D);u.next=15;break;case 4:if(0===(e=u.sent).code&&e.data){u.next=7;break}return u.abrupt("return");case 7:for($u({sequence:e.data.sequence,isRandom:e.data.isRandom}),n=r()({},Au,e.data,{copywriting:e.data.content,copywritingGroupId:Au.copywritingGroupId,id:Au.id}),bu(n),Tu(n,eu.current),F=[].concat(a()(mu)),c=0;c<F.length;c++)F[c].id===n.id&&(F[c]=n);Bu(F),y.a.postUserBase({type:"click",eventId:"8.300.2.1"});case 15:case"end":return u.stop()}}),u,i)}))),1e3),Ru=Object(f.k)(Math.max(Math.min(-152*(eu.current-2),0),Math.min(-152*(uu.length-4)+60,0))),Lu=(uD=O.a.memberExpInfo).level,Uu=uD.isExperienceMember,qu=Uu?-1:J.findIndex((function(u){return Lu<u.restrictionLevel})),Nu=!1,Gu=(J.forEach((function(u){$(u.to)||$(u.from)||$(u.defaultContent)||$(u.content)?X(Nu=!0):(X(!1),Nu=J.some((function(u){var D=u.content;return!(D||null===D&&u.defaultContent)}))||-1<qu)})),Eu?Eu.templateId:""),zu={navbarColor:{frontColor:"#000000",backgroundColor:"#000000"},darkIcon:!0,showSwiperShadow:!1,bgImgClass:"cup-sticker-bgi",bgImgMode:"widthFix",cupStickerConClass:"cup-sticker-con",cupStickerBoxTitleClass:"cup-sticker-box-title",cupSwiperMultiBottomClass:"cup-swiper-multi-bottom",cupSwiperItemBoxClass:"cup-swiper-item-box-pro-max",swiperItemHeightClass:"swiper-item-height",showSelectedBg:!0,cupSwiperButtonClass:"",showCupStickerButtonBg:!1,showTitleTip:!0,marginPx:Object(f.j)(40)+"px",cupStickerSwiperClass:"cup-sticker-swiper-pro-max"},Hu=(Object(s.useEffect)((function(){1<=uu.length&&!Fu&&Object(d.D)(Q?1:0).then((function(u){var D=u.code;u=u.data,0===D&&u&&nu(u)}))}),[Lu,uu.length]),Object(s.useEffect)((function(){return Ju(),function(){var u=m.a.settlementData||{};y.a.postUserBase({type:"show",eventId:"8.160.3.2",data:{user_identity:"initiator",dine_in:u.isTakeaway?"takeaway":"self",spell_List:Boolean(u.uniqueId),enterTime:su.current,leaveTime:(new Date).getTime()}})}}),[]),Object(s.useEffect)((function(){E.a.setNavigationBarColor(zu.navbarColor)}),[cu]),Object(s.useEffect)((function(){return J.length&&!z&&H(Vu(J)),function(){Ou.current&&clearTimeout(Ou.current)}}),[J]),Object(s.useEffect)((function(){var u=Math.max(0,Y.findIndex((function(u){return u.cupStickersId===Gu})));Z(u)}),[J,Y,eu.current,Gu]),function(u){var D=u.isParty,e=[],t=function(u){var e=u.uniqueId,t=u.userId,n=u.userMainId,r=u.pNo,a=u.type,F=u.uniqueNo,c=u.itemId;return{name:D?u.userName:u.productName,img:D?u.userImage:u.productImageUrl,attrs:u.attrs||(u.materials||[]).map((function(u){return u.name})).join("，"),uniqueId:e,userId:t,userMainId:n,pNo:r,type:a,uniqueNo:F,itemId:c}};return u.list.map((function(u){[0,6].includes(u.type)||3!==u.type?e.push(t(u)):u.comboMealPositions&&u.comboMealPositions.forEach((function(u){u.productList.forEach((function(u){e.push(t(u))}))}))})),e}),Ju=(u=n()(t.a.mark((function u(){var D,e,n,a,F,c,o;return t.a.wrap((function(u){for(;;)switch(u.prev=u.next){case 0:if(D=j.b.getInstance().cupStickerParams){u.next=3;break}return u.abrupt("return");case 3:if(Su.current=D.totalCount,e=Hu(D),T.a.script("喜贴 list data","pages/index/cloud_settlement/cup_sticker/index",{params:D,newList:e}),W(D.isParty),Du(e),e.length&&null!==D.isParty){u.next=12;break}return u.abrupt("return");case 12:return u.prev=12,u.next=15,_.a.showLoading({title:R().common_loading});case 15:return c=void 0===(e=N.params.optionId)?3:e,su.current=(new Date).getTime(),n=(a=(a=m.a.settlementData)||{}).isTakeaway,a=a.uniqueId,_.a.hideLoading(),u.next=22,Object(d.E)(Number(c),Number(vu));case 22:0===(F=u.sent).code&&F.data?(c=F.data.map((function(u){return u})),Bu(c),du.current=c,iu(F.data[0].templateType),y.a.postUserBase({type:"show",eventId:"8.160.3.2",data:{user_identity:"initiator",dine_in:n?"takeaway":"self",spell_List:Boolean(a),if_airport_shops:F.data[0].templateType===A.a.AIRPORT,enterTime:su.current}}),(o=D.cupSticker)?(bu(o.list[0]),_u.current=o.list,ku.current=!0,o.isPersonality&&nD()):(1===c.length?bu(r()({},c[0])):(bu(r()({},c[0],{id:-1,name:""})),Ou.current&&clearTimeout(Ou.current),Ou.current=setTimeout((function(){yu(!0)}),300)),ku.current=!1),u.next=37):u.next=35;break;case 35:return u.next=37,_.a.showToast({title:F.msg||R().common_fail,icon:"none"});case 37:u.next=43;break;case 39:return u.prev=39,u.t0=u.catch(12),u.next=43,_.a.showToast({title:R().common_reload_failed,icon:"none"});case 43:case"end":return u.stop()}}),u,i,[[12,39]])}))),function(){return u.apply(this,arguments)}),Vu=function(u){return u.reduce((function(u,D){return u+""+D.to+D.from+D.content}),"")},Yu=function(u){return u.reduce((function(u,D){return u+""+D.to}),"")},Ku=function(u){return u.reduce((function(u,D){return u+""+D.from}),"")},Zu=function(u){return u.reduce((function(u,D){return u+""+D.content}),"")},Qu=(n()(t.a.mark((function u(D){var e,n,r,a,F,c,o,C;return t.a.wrap((function(u){for(;;)switch(u.prev=u.next){case 0:if(u.prev=0,e=Yu(D).trim(),n={eventId:"nickname",text:e},r=Ku(D).trim(),a={eventId:"nickname",text:r},F={eventId:"article",text:F=Zu(D)},y.a.postUserBase({type:"click",eventId:"8.170.1.6",data:{}}),e&&0<e.length)return u.next=11,Object(B.b)(n);u.next=20;break;case 11:u.next=0!==(c=u.sent).code?15:20;break;case 15:if(500===c.code)return u.abrupt("return",R().sett_cup_wrongful);u.next=19;break;case 19:case 31:case 42:return u.abrupt("return",g.a.getLang("","common").common_fail);case 20:if(r&&0<r.length)return u.next=23,Object(B.b)(a);u.next=32;break;case 23:u.next=0!==(o=u.sent).code?27:32;break;case 27:if(500===o.code)return u.abrupt("return",R().sett_cup_wrongful);u.next=31;break;case 32:return u.next=34,Object(B.b)(F);case 34:u.next=0!==(C=u.sent).code?38:43;break;case 38:if(500===C.code)return u.abrupt("return",R().sett_cup_wrongful);u.next=42;break;case 43:return u.abrupt("return",!0);case 46:return u.prev=46,u.t0=u.catch(0),u.abrupt("return",!1);case 49:case"end":return u.stop()}}),u,i,[[0,46]])}))),Object(h.a)(n()(t.a.mark((function u(){var D,e,n,a,F;return t.a.wrap((function(u){for(;;)switch(u.prev=u.next){case 0:return D=[],Fu?uu.forEach((function(u,e){D[e]=_u.current[e]?r()({},u,_u.current[e]):r()({},u,du.current[0])})):Au&&uu.forEach((function(u){D.push(r()({},Au,u,{name:Au.name}))})),e=!1,u.prev=5,n=D.length?{list:D,status:!0,isPersonality:Fu,time:Date.now(),isParty:Q,unified:ru}:void 0,u.next=9,Object(l.c)(b.r.cupSticker,n);case 9:if(!(e=u.sent)&&D.length)return u.next=13,Object(l.b)(b.r.cupSticker);u.next=15;break;case 13:T.a.script("喜贴 setStorageSync fail","pages/index/cloud_settlement/cup_sticker/index",{cupStickerStatus:e,cupStickerLength:D.length}),Q?m.a.cupSticker=n:j.b.getInstance().cupSticker=n;case 15:T.a.script("喜贴 submit to data","pages/index/cloud_settlement/cup_sticker/index",{params:j.b.getInstance().cupStickerParams,submitData:n}),u.next=21;break;case 18:u.prev=18,u.t0=u.catch(5),T.a.script(u.t0,"pages/index/cloud_settlement/cup_sticker/index",{cupStickerStatus:e,cupStickerLength:D.length});case 21:return A.b.setBP({if_airport_shops:cu===A.a.AIRPORT,cup_num:_u.current.length,level_id:"lv"+(Lu||1)}),a=(F=(F=m.a.settlementData)||{}).isTakeaway,F=F.uniqueId,y.a.postUserBase({type:"click",eventId:"8.160.3.3",data:{user_identity:"initiator",dine_in:a?"takeaway":"self",spell_List:Boolean(F),if_airport_shops:cu===A.a.AIRPORT}}),Wu(D),u.next=28,E.a.navigateBack();case 28:return u.next=30,k.a.emit(b.r.cupSticker,{});case 30:case"end":return u.stop()}}),u,i,[[5,18]])}))),1e3)),Wu=function(u){(u={custom_schema:"",module_tab:"",topic_name:u.map((function(u){return u.name}))}).custom_schema=Fu?"个性":"统一",u.module_tab=Q?"多人":1===uu.length?"单杯":"多杯",y.a.postUserBase({type:"click",eventId:"8.300.2.3",data:u})},Xu=function(){ju("rightAnimation"),Ou.current&&clearTimeout(Ou.current),Ou.current=setTimeout((function(){ju("")}),1e3)},uD=(D=n()(t.a.mark((function u(){return t.a.wrap((function(u){for(;;)switch(u.prev=u.next){case 0:!1===ku.current?Fu&&eu.current+1!==uu.length?(Xu(),Au&&Tu(r()({},Au),eu.current),eu.current+=1):(Fu&&eu.current+1===uu.length&&Au&&Tu(r()({},Au),eu.current),_.a.showToast({title:"喜贴提交成功",icon:"success"}),Ou.current&&clearTimeout(Ou.current),Ou.current=setTimeout((function(){Qu()}),1e3)):Fu&&eu.current+1!==uu.length?(Xu(),bu(_u.current[eu.current+1]),eu.current+=1):tD();case 1:case"end":return u.stop()}}),u,i)}))),function(){return D.apply(this,arguments)}),DD=function(u){var D={which_cup:0,person:0};Q?D.person=eu.current:D.which_cup=eu.current,y.a.postUserBase({eventId:u,type:"click",data:D})},eD=(e=n()(t.a.mark((function u(){return t.a.wrap((function(u){for(;;)switch(u.prev=u.next){case 0:if(_u.current.length&&gu.current&&!ku.current)return _.a.showModal({content:"现在退出，不会保存本次定制内容，确认要退出吗？",cancelText:"继续定制",confirmText:"确认退出",cancelColor:"#666666",confirmColor:"#000000",onCancelPress:function(){return null},onConfirmPress:function(){DD("8.300.2.5"),E.a.navigateBack()}}),u.abrupt("return");u.next=5;break;case 5:if(gu.current&&ku.current)return DD("8.300.2.4"),tD(),u.abrupt("return");u.next=9;break;case 9:DD("8.300.2.4"),E.a.navigateBack();case 11:case"end":return u.stop()}}),u,i)}))),Eu=function(){return e.apply(this,arguments)},function(){nu(!1)}),tD=(c=n()(t.a.mark((function u(){var D,e,n,r;return t.a.wrap((function(u){for(;;)switch(u.prev=u.next){case 0:return u.next=2,Object(l.a)(b.r.cupSticker);case 2:(D=u.sent)||(e=j.b.getInstance().cupStickerParams||{},D=e.cupSticker),n=_u.current,r=0,D&&n&&Fu?D.list.forEach((function(u,D){u.id===n[D].id&&u.image===n[D].image&&u.cupStickersId===n[D].cupStickersId&&u.copywriting===n[D].copywriting||r++})):Au&&!Fu&&D&&D.list.forEach((function(u){Au.id===u.id&&Au.image===u.image&&Au.cupStickersId===u.cupStickersId&&Au.copywriting===u.copywriting||r++})),0===r?Qu():(_.a.showToast({title:"已修改"+r+"张",icon:"success"}),Ou.current&&clearTimeout(Ou.current),Ou.current=setTimeout((function(){Qu()}),1e3));case 8:case"end":return u.stop()}}),u,i)}))),function(){return c.apply(this,arguments)}),nD=function(){var u,D=1===ru?Uu?3:2:1;uu.length&&J.length&&(1==D?(eu.current=0,u=J.slice(0,1),fu.current=u,V(u)):(tu&&eD(),u=J[0],u=[r()({},u,{to:Q&&!u.to?uu[0].name:u.to})].concat(a()(uu.slice(1).map((function(u){return function(u,D,e){var t,n,a="",F="";return(u=u[0])&&u.option&&u.option.input&&(t=u.option.input.find((function(u){return"to"===u.key})),n=u.option.input.find((function(u){return"from"===u.key})),t&&(F=t.text_behind,Q)&&1!==D&&(F=e.name||""),n)&&(a=n.text_behind),r()({},e,{to:F,from:a,content:null,defaultContent:u.infoBehind,templateId:u.cupStickersId,restrictionLevel:u.restrictionLevel})}(Y,D,u)})))),fu.current=u,V(u))),nu(!1),au(D),DD("8.300.2.2")},rD=(K=N.params.cupBgUrl||Object(p.c)("/img/index/cup_stickers_bg.png"),tu?Object(s.internal_inline_style)({top:1===uu.length?pu[0]+"px":pu[1]+"px",right:1===uu.length?pu[2]+"px":pu[3]+"px"}):null),aD=tu?Object(p.c)("/img/index/cup_stickers/close.png"):null,FD=(this.$AF0=eD,this.$AF1=lu,1<mu.length?Object(p.c)("/img/common/right_select.png"):null),cD=(pu=Object(s.internal_inline_style)({top:pu[4]+"px"}),this.$AF2=nD,Object(p.c)("/img/common/switch2.png")),iD=mu.length&&Au?Object(s.internal_inline_style)({marginTop:Fu?Object(f.j)(40)+"px":Object(f.j)(1===uu.length?0:88)+"px",marginBottom:Fu?Object(f.j)(16)+"px":Object(f.j)(152)+"px"}):null,oD=Object(s.internal_inline_style)({height:Fu?Q?Object(f.j)(140)+"px":Object(f.j)(120)+"px":Object(f.j)(0)+"px"}),CD=(Ru=Fu&&Q?Object(s.internal_inline_style)({marginLeft:Ru}):null,this.$AF3=uD,this.$AF4=function(){return Cu(!1)},this.$AF5=function(u){return u.stopPropagation()},this.$AF6=lu,uD=Object(p.c)("/img/common/icon-close.png"),lu=Fu&&Q?uu.map((function(u,D){return u={$original:Object(s.internal_get_original)(u)},{$LS__temp11:Fu&&Q?u.$original.name+D:null,$LS__temp13:Fu&&Q?Object(s.internal_inline_style)({color:eu.current===D?"#000000":"#9A9A9A"}):null,$original:u.$original}})):[],mu.map((function(u,D){return u={$original:Object(s.internal_get_original)(u)},i.$AF7Map[D="bdjcz"+D]=function(){!function(u){Pu(u.name),u.gray?_.a.showToast({title:u.hideToast}):Au&&u.id===Au.id||(bu(r()({},u)),Tu(u,eu.current),$u({sequence:1,isRandom:!1}),yu(!hu))}(u.$original)},{_$indexKey:D,$LS__temp16:wu(u.$original.name),$original:u.$original}})));return s.propsManager.set({isPosition:!0,bgColor:"transparent",fontColor:"#000",isText:!0,diyNavigate:Eu,darkIcon:zu.darkIcon},C,x),mu.length&&Au&&s.propsManager.set({hiddenButton:Au.hiddenButton,isFirstEntry:tu,cupImg:Au.image,cupText:Au.copywriting,randomTheme:Mu,cupType:cu},S,v),s.propsManager.set({visible:ou,title:"「喜一下杯贴」使用小贴士",onClickClose:this.$AF4},w,I),s.propsManager.set({visible:hu},o,q),Object.assign(this.__state,{anonymousState__temp:K,anonymousState__temp2:rD,anonymousState__temp3:aD,anonymousState__temp4:FD,anonymousState__temp5:pu,anonymousState__temp6:cD,anonymousState__temp7:iD,anonymousState__temp8:oD,anonymousState__temp9:Ru,anonymousState__temp14:uD,loopArray677:lu,loopArray678:CD,$compid__2053:C,$compid__2054:S,$compid__2055:w,$compid__2056:o,CUP_TEMPLATE_CONFIG:zu,isFirstEntry:tu,stickerSelect:Au,themeList:mu,list:uu,isTTApp:!1,isPersonality:Fu,rightAnimation:xu,isParty:Q,selectedIndex:eu,defaultIcon:L,selectedItem:G,buttonDisable:Nu,isVR:U,totalCount:Su,completeBtnTxt:"确认提交"}),this.__state}},{key:"$AF0",value:function(u){}},{key:"$AF1",value:function(u){}},{key:"$AF2",value:function(u){}},{key:"$AF3",value:function(u){}},{key:"$AF4",value:function(u){}},{key:"$AF5",value:function(u){u.stopPropagation()}},{key:"$AF6",value:function(u){}},{key:"$AF7",value:function(u){for(var D,e=arguments.length,t=Array(1<e?e-1:0),n=1;n<e;n++)t[n-1]=arguments[n];return this.$AF7Map[u]&&(D=this.$AF7Map)[u].apply(D,t)}}]),i=S=N,S.$$events=["$AF0","$AF1","$AF2","$AF3","$AF5","$AF6","$AF7"],S.$$componentPath="pages/index/cloud_settlement/cup_sticker/index",i);function N(){var u,D;c()(this,N);for(var e=arguments.length,t=Array(e),n=0;n<e;n++)t[n]=arguments[n];return(D=u=o()(this,(u=N.__proto__||Object.getPrototypeOf(N)).call.apply(u,[this].concat(t)))).config={navigationStyle:"custom",transparentTitle:"auto",titlePenetrate:"YES",navigationBarTextStyle:"white",defaultTitle:"",backgroundColorBottom:"#FEFFFA",backgroundColor:"#FEFFFA"},u.$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","anonymousState__temp5","anonymousState__temp6","anonymousState__temp7","anonymousState__temp8","anonymousState__temp9","anonymousState__temp14","loopArray677","loopArray678","$compid__2053","$compid__2054","$compid__2055","$compid__2056","CUP_TEMPLATE_CONFIG","isFirstEntry","stickerSelect","themeList","list","isTTApp","isPersonality","rightAnimation","isParty","selectedIndex","defaultIcon","selectedItem","buttonDisable","isVR","totalCount","completeBtnTxt"],u.$AF7Map={},u.customComponents=["Navbar","NewCupModel","ContentSheet","HtModal"],o()(u,D)}q.config={navigationStyle:"custom",transparentTitle:"auto",titlePenetrate:"YES",navigationBarTextStyle:"white",defaultTitle:"",backgroundColorBottom:"#FEFFFA",backgroundColor:"#FEFFFA"},Object(x.inject)("user")(Object(x.observer)(q)),Component(e(0).default.createComponent(q,!0))},334:function(u,D,e){u.exports=e.p+"pages/index/cloud_settlement/cup_sticker/index.wxml"}},[[3247,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/cup_sticker/index.js");
 		__wxRoute = 'pages/index/cloud_settlement/remark/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/remark/index.js';	define("pages/index/cloud_settlement/remark/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[427],{1396:function(e,t,a){a(335)},1397:function(e,t,a){},3278:function(e,t,a){a.r(t),a(1396),t=a(1);var r,n=a.n(t),s=(t=a(2),a.n(t)),o=(t=a(8),a.n(t)),i=(t=a(5),a.n(t)),c=(t=a(6),t=a.n(t),a(3)),m=a.n(c),u=(c=a(9),a.n(c)),k=(c=a(7),c=a.n(c),a(15)),_=a(0),p=a.n(_),d=a(20),l=a(4),h=a(64),f=a(29),g=a(10),b=a(31),y=a(12),v=a(36),O=a(48),R=a(11),S=a(13),$=a(128),x=(a(1397),function(){return g.a.getLang("","remark")}),C=l.c.eventNames;function w(){var e,t,a=this;i()(this,w);for(var r,n=arguments.length,c=Array(n),u=0;u<n;u++)c[u]=arguments[u];return(t=e=m()(this,(t=w.__proto__||Object.getPrototypeOf(w)).call.apply(t,[this].concat(c)))).config={navigationStyle:"custom",disableScroll:!0},e.$usedState=["anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","anonymousState__temp5","$compid__1898","$compid__1899","$compid__1900","keyWord","isCommitRemarks","tagList"],e.initData=function(){var t=e.$router.params,a=void 0===(a=t.remark)?"":a;e.changeOrderNo=t.changeOrderNo,e._setIsCommitRemarks(a),e.setState({keyWord:a})},e.getRemarksList=o()(s.a.mark((function t(){var r,n;return s.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,Object(b.V)(5);case 2:r=e.$router.params.selectMode,(n=t.sent)&&0===n.code?(n=n.data,n=r===h.c.TAKEOUT?n&&n.concat(e.takeoutRemarks):n&&n.concat(e.selfRemarks),e.setState({tagList:e.filtterRemark(n)})):e.setState(r===h.c.TAKEOUT?{tagList:e.takeoutRemarks}:{tagList:e.selfRemarks});case 6:case"end":return t.stop()}}),t,a)}))),e.filtterRemark=function(e){var t=[],a=[];return e.forEach((function(e){-1===t.indexOf(e.remarks)&&(t.push(e.remarks),a.push(e))})),a},e._onSelectTagHander=function(t){var a;(a=(a=e.state.keyWord)+(0<a.length?"，":"")+t.remarks).length<=50?(e._setIsCommitRemarks(a),e.setState({keyWord:a})):p.a.showToast({title:x().remark_toast_more_string,icon:"none"})},e.unpaidOrderEdit=(r=o()(s.a.mark((function t(r){var n,o;return s.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.$router.params.changeOrder,t.next=3,Object(b.gc)({orderId:n,remarks:r});case 3:if(o=(n=t.sent).msg,0===n.code)return y.a.showToast({title:x().remark_commit_success}),setTimeout((function(){return Object($.b)()}),300),t.abrupt("return");t.next=10;break;case 10:e._submitBtnLock=!1,y.a.showToast({title:o});case 12:case"end":return t.stop()}}),t,a)}))),function(e){return r.apply(this,arguments)}),e._submitHander=o()(s.a.mark((function t(){var r,n,o,i;return s.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(t.t0=r=e.$router.params.changeOrder,t.t0)return t.next=5,Object($.f)(e.changeOrderNo);t.next=6;break;case 5:t.t0=t.sent;case 6:if(t.t0)return Object($.e)(),t.abrupt("return");t.next=9;break;case 9:if(n=(o=e.state).keyWord,!o.isCommitRemarks||e._submitBtnLock)return t.abrupt("return");t.next=12;break;case 12:return e._submitBtnLock=!0,y.a.showLoading({title:""}),y.a.hideLoading(),t.next=18,Object(b.cc)({remarks:n});case 18:if(i=(o=t.sent).msg,0!==o.code)t.next=29;else{if(r)return e.unpaidOrderEdit(n.replace(/[\n\r]/g,"")),t.abrupt("return");t.next=24}break;case 24:y.a.showToast({title:x().remark_commit_success}),e.setState({isCommitRemarks:!1}),setTimeout((function(){var e=n.replace(/[\n\r]/g,"");Object(v.a)().lastRemarks=e,f.a.emit(C.heyteaRemark,e),p.a.navigateBack()}),1e3),t.next=30;break;case 29:y.a.showHeyTeaToast(i);case 30:e._submitBtnLock=!1,S.a.postUserBase({type:"click",eventId:"8.170.1.5",data:{}});case 32:case"end":return t.stop()}}),t,a)}))),e._goBack=function(){var t=e.state,a=void 0===(a=t.keyWord)?"":a;t.isCommitRemarks&&a.length&&a!==Object(v.a)().lastRemarks?y.a.showModal({content:x().remark_commit_tip,confirmColor:"#DBA871",confirmText:x().common_submit,cancelText:x().remark_not_commit,onCancelPress:function(){p.a.navigateBack()},onConfirmPress:function(){e._submitHander()}}):(Object(v.a)().lastRemarks=a.replace(/[\n\r]/g,""),f.a.emit(C.heyteaRemark,a.replace(/[\n\r]/g,"")),p.a.navigateBack())},e._setIsCommitRemarks=function(){e.setState(0===(0<arguments.length&&void 0!==arguments[0]?arguments[0]:"").length?{isCommitRemarks:!1}:{isCommitRemarks:!0})},e.customComponents=["HeyteaComponents","QuickRemark","HtHeaderStatusBar"],m()(e,t)}r=_.Component,c()(w,r),t()(w,[{key:"_constructor",value:function(e){u()(w.prototype.__proto__||Object.getPrototypeOf(w.prototype),"_constructor",this).call(this,e),this._submitBtnLock=!1,this.changeOrderNo="",this.selfRemarks=[{id:0,remarks:x().remark_defalut1},{id:0,remarks:x().remark_defalut2},{id:0,remarks:x().remark_defalut3}],this.takeoutRemarks=[{id:0,remarks:x().remark_defalut4},{id:0,remarks:x().remark_defalut5},{id:0,remarks:x().remark_defalut6}],this.state={keyWord:"",tagList:[],isCommitRemarks:!1},this.$$refs=new p.a.RefsArray}},{key:"componentDidMount",value:function(){Object(O.b)(x().remark_page_title),this.initData(),this.getRemarksList(),S.a.postUserBase({type:"show",eventId:"1.18.1.1"})}},{key:"_createData",value:function(){var e=this,t=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),a=Object(_.genCompid)(t+"$compid__1898"),r=(a=n()(a,2))[0],s=(a=a[1],Object(_.genCompid)(t+"$compid__1899")),o=(s=n()(s,2))[0],i=(s=s[1],t=Object(_.genCompid)(t+"$compid__1900"),(t=n()(t,2))[0]),c=(t=t[1],(m=this.__state).keyWord),m=m.tagList,u=this.$router.params.selectMode,k=x().remark_page_title,d=u===h.c.STORE?x().remark_default:x().remark_no_contact,f=(this.$AF0=function(t){50<=(t=t.detail.value).length&&p.a.showToast({title:x().remark_toast_more_string,icon:"none"}),t.length<=50&&(e._setIsCommitRemarks(t),e.setState({keyWord:t}))},this.$AF1=function(){e._setIsCommitRemarks(""),e.setState({keyWord:""})},c=0<c.length?Object(R.c)("/img/index/round-cancel.png",-1):null,x().common_submit);return _.propsManager.set({title:k,hasBack:!0,hasShare:!1,goBackCallBack:this._goBack},a,r),_.propsManager.set({route:l.u.remark},s,o),_.propsManager.set({data:m||[],onSelectedTag:this._onSelectTagHander,type:u},t,i),Object.assign(this.__state,{anonymousState__temp2:d,anonymousState__temp3:c,anonymousState__temp4:f,anonymousState__temp5:k,$compid__1898:a,$compid__1899:s,$compid__1900:t}),this.__state}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){}}]),r=c=w,c.$$events=["$AF0","$AF1","_submitHander"],c.$$componentPath="pages/index/cloud_settlement/remark/index",(t=r).config={navigationStyle:"custom",disableScroll:!0},t=Object(k.a)([Object(d.inject)("shoppingBagStore"),d.observer],t),Component(a(0).default.createComponent(t,!0))},335:function(e,t,a){e.exports=a.p+"pages/index/cloud_settlement/remark/index.wxml"}},[[3278,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/remark/index.js");
 		__wxRoute = 'pages/index/cloud_settlement/package_fee_details/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/package_fee_details/index.js';	define("pages/index/cloud_settlement/package_fee_details/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[425],{1398:function(t,e,a){a(336)},1399:function(t,e,a){},3279:function(t,e,a){a.r(e),a(1398),e=a(1);var n,o=a.n(e),_=(e=a(5),a.n(e)),r=(e=a(6),e=a.n(e),a(3)),s=a.n(r),c=(r=a(9),a.n(r)),i=(r=a(7),r=a.n(r),a(0)),p=a.n(i),u=a(32),d=a(4),l=(a(11),a(49)),f=a(10),g=(a(1399),a(74)),b=a(25);function k(){var t,e;_()(this,k);for(var a=arguments.length,n=Array(a),o=0;o<a;o++)n[o]=arguments[o];return(e=t=s()(this,(t=k.__proto__||Object.getPrototypeOf(k)).call.apply(t,[this].concat(n)))).$usedState=["loopArray633","list","discountPrice","isGroup","group_package_fee_standard_txt","isTakeaway","sett_package_fee_standard_txt_2","sett_package_fee_standard_txt","group_package_fee_standard","packageFeeStandard","sett_package_fee_subtitle","party_sub_total","realTotalPrice"],t.customComponents=["HeyteaImage"],s()(t,e)}n=p.a.Component,r()(k,n),e()(k,[{key:"_constructor",value:function(t){c()(k.prototype.__proto__||Object.getPrototypeOf(k.prototype),"_constructor",this).call(this,t),this.$$refs=new p.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=Object(i.useState)(void 0),e=(t=o()(t,2))[1],a=void 0!==(_=(t=(j=t[0])||{}).isTakeaway)&&_,n=void 0===(_=t.boxPrice)?0:_,_=void 0===(_=t.currency)?"¥":_,r=void 0===(s=t.list)?[]:s,s=t.source,c=(t=t.discount,Object(l.a)("settlement")),k=Object(l.a)("party").party_sub_total,x=c.sett_packaging_fee_title,y=c.sett_packaging_fee_title_2,m=c.sett_package_fee_standard_txt,h=c.sett_package_fee_standard_txt_2,O=c.sett_package_fee_standard,v=(c=c.sett_package_fee_subtitle,"每件商品收取 "+_+n+"，最高收取 "+_+((s="group"===s&&"number"==typeof g.a.shoppingCartResult.maxBoxFee)?g.a.shoppingCartResult.maxBoxFee:"--")),j=(O=f.a.template(O,{price:""+_+n}),_=Object(i.useMemo)((function(){return Object(b.f)(r.reduce((function(t,e){var a=void 0===(a=e.quantity)?0:a;return e=void 0===(e=e.boxCount)?1:e,Object(b.d)(t,Object(b.f)(a,e))}),0),n)}),[j,s]),Object(i.useEffect)((function(){Object(u.a)(d.r.packageFeeInfo).then((function(t){e(t)}))}),[]),Object(i.useEffect)((function(){p.a.setNavigationBarTitle({title:(a?y:x)||""})}),[a,x]),s&&_>g.a.shoppingCartResult.maxBoxFee?Object(b.c)(_,g.a.shoppingCartResult.maxBoxFee):t||0);return t=Object(b.c)(_,j),_=r.map((function(t,e){var a,o=(a=(t={$original:Object(i.internal_get_original)(t)}).$original).quantity;return{productName:a.productName,quantity:o,boxCount:a=void 0===(a=a.boxCount)?1:a,$LS__temp2:Object(b.f)(o,a,n),$original:t.$original}})),Object.assign(this.__state,{loopArray633:_,list:r,discountPrice:j,isGroup:s,group_package_fee_standard_txt:"收费标准",isTakeaway:a,sett_package_fee_standard_txt_2:h,sett_package_fee_standard_txt:m,group_package_fee_standard:v,packageFeeStandard:O,sett_package_fee_subtitle:c,party_sub_total:k,realTotalPrice:t}),this.__state}}]),n=r=k,r.$$events=[],r.$$componentPath="pages/index/cloud_settlement/package_fee_details/index",e=n,Component(a(0).default.createComponent(e,!0))},336:function(t,e,a){t.exports=a.p+"pages/index/cloud_settlement/package_fee_details/index.wxml"}},[[3279,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/package_fee_details/index.js");
 		__wxRoute = 'pages/index/cloud_settlement/preview_premium_member/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/cloud_settlement/preview_premium_member/index.js';	define("pages/index/cloud_settlement/preview_premium_member/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[426],{1400:function(e,t,n){n(337)},3281:function(e,t,n){n.r(t),n(1400),t=n(2);var o,i,a=n.n(t),r=(t=n(8),t=n.n(t),n(5)),c=n.n(r),s=(r=n(6),r=n.n(r),n(3)),u=n.n(s),l=(s=n(9),n.n(s)),m=(s=n(7),s=n.n(s),n(15)),p=n(0),d=n.n(p),b=(p=n(20),n(13)),f=n(116);function h(){var e,t;c()(this,h);for(var n=arguments.length,o=Array(n),i=0;i<n;i++)o[i]=arguments[i];return(t=e=u()(this,(t=h.__proto__||Object.getPrototypeOf(h)).call.apply(t,[this].concat(o)))).config={usingComponents:{premiummember:"../../../../subPackageComponent/premium-member"},componentPlaceholder:{codecom:"view",premiummember:"view"},navigationStyle:"custom",allowsBounceVertical:"NO",titlePenetrate:"YES",defaultTitle:"",enablePullDownRefresh:!1,transparentTitle:"auto",navigationBarTitleText:"",backgroundColorBottom:"#FEFFFA",backgroundColorTop:"#FEFFFA",initialRenderingCache:"static",disableScroll:!0},e.$usedState=["isPaidMember"],e.setDidMount=function(t){return e.didMount=t},e.setDidShow=function(t){return e.didShow=t},e.setDidHide=function(t){return e.didHide=t},e.setWillUnmount=function(t){return e.willUnmount=t},e.customComponents=[],u()(e,t)}o=d.a.Component,s()(h,o),r()(h,[{key:"_constructor",value:function(e){l()(h.prototype.__proto__||Object.getPrototypeOf(h.prototype),"_constructor",this).call(this,e),this.state={isPaidMember:void 0},this.$$refs=new d.a.RefsArray}},{key:"componentDidMount",value:function(){}},{key:"componentDidShow",value:(i=t()(a.a.mark((function e(){return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:d.a.showTabBar();case 2:case"end":return e.stop()}}),e,this)}))),function(){return i.apply(this,arguments)})},{key:"componentDidHide",value:function(){}},{key:"componentWillUnmount",value:function(){}},{key:"onTabItemTap",value:function(){f.a.clickTab(),b.a.postUserBase({type:"click",data:{eventId:"1.1.1.4",preTabIndex:3}})}},{key:"_createData",value:function(){return this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},Object.assign(this.__state,{}),this.__state}}]),o=s=h,s.$$events=[],(r=o).config={usingComponents:{premiummember:"../../../../subPackageComponent/premium-member"},componentPlaceholder:{codecom:"view",premiummember:"view"},navigationStyle:"custom",allowsBounceVertical:"NO",titlePenetrate:"YES",defaultTitle:"",enablePullDownRefresh:!(s.$$componentPath="pages/index/cloud_settlement/preview_premium_member/index"),transparentTitle:"auto",navigationBarTitleText:"",backgroundColorBottom:"#FEFFFA",backgroundColorTop:"#FEFFFA",initialRenderingCache:"static",disableScroll:!0},r=Object(m.a)([Object(p.inject)("user"),p.observer],r),Component(n(0).default.createComponent(r,!0))},337:function(e,t,n){e.exports=n.p+"pages/index/cloud_settlement/preview_premium_member/index.wxml"}},[[3281,0,1,2,3]]]); 
 			}); 	require("pages/index/cloud_settlement/preview_premium_member/index.js");
 	