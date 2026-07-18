/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx12=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx12:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx12 || [];
function gz$gwx12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_1)return __WXML_GLOBAL__.ops_cached.$gwx12_1
__WXML_GLOBAL__.ops_cached.$gwx12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'$AF0'])
Z([[7],[3,'anonymousState__temp']])
Z([[7],[3,'showSelloutTip']])
Z([3,'c-footer-wrapper'])
Z([[2,'&&'],[[7],[3,'showControl']],[[2,'!'],[[7],[3,'isStudentComboButNotStudent']]]])
Z([3,'c-footer-info'])
Z([[7],[3,'showDiscount']])
Z([[7],[3,'$compid__2770']])
Z([[7],[3,'isStudentComboButNotStudent']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_1);return __WXML_GLOBAL__.ops_cached.$gwx12_1
}
function gz$gwx12_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_2)return __WXML_GLOBAL__.ops_cached.$gwx12_2
__WXML_GLOBAL__.ops_cached.$gwx12_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'c-info'])
Z([[2,'&&'],[[7],[3,'images']],[[2,'>'],[[6],[[7],[3,'images']],[3,'length']],[1,0]]])
Z([3,'c-info-banner'])
Z([1,true])
Z([3,'$AF0'])
Z([3,'c-info-banner-swiper'])
Z([3,'index'])
Z([3,'img'])
Z([[7],[3,'loopArray1042']])
Z(z[7])
Z([[6],[[7],[3,'img']],[3,'$compid__2771']])
Z([[2,'&&'],[[7],[3,'images']],[[2,'>'],[[6],[[7],[3,'images']],[3,'length']],[1,1]]])
Z([[2,'>'],[[6],[[7],[3,'labels']],[3,'length']],[1,0]])
Z([[7],[3,'$compid__2772']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_2);return __WXML_GLOBAL__.ops_cached.$gwx12_2
}
function gz$gwx12_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_3)return __WXML_GLOBAL__.ops_cached.$gwx12_3
__WXML_GLOBAL__.ops_cached.$gwx12_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'||'],[[2,'!'],[[7],[3,'labels']]],[[2,'==='],[[6],[[7],[3,'labels']],[3,'length']],[1,0]]])
Z([3,'_anonIdx2'])
Z([3,'tag'])
Z([[7],[3,'loopArray1041']])
Z([3,'name'])
Z([[6],[[6],[[7],[3,'tag']],[3,'$original']],[3,'iconUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_3);return __WXML_GLOBAL__.ops_cached.$gwx12_3
}
function gz$gwx12_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_4)return __WXML_GLOBAL__.ops_cached.$gwx12_4
__WXML_GLOBAL__.ops_cached.$gwx12_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'c-group-header'])
Z([[7],[3,'isMulti']])
Z([[7],[3,'showQuantity']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_4);return __WXML_GLOBAL__.ops_cached.$gwx12_4
}
function gz$gwx12_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_5)return __WXML_GLOBAL__.ops_cached.$gwx12_5
__WXML_GLOBAL__.ops_cached.$gwx12_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_5);return __WXML_GLOBAL__.ops_cached.$gwx12_5
}
function gz$gwx12_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_6)return __WXML_GLOBAL__.ops_cached.$gwx12_6
__WXML_GLOBAL__.ops_cached.$gwx12_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'!'],[[7],[3,'productVO']]])
Z([[7],[3,'isMultiSelect']])
Z([3,'$AF0'])
Z([3,'c-product-container'])
Z([3,'c-product-imgs'])
Z([[7],[3,'$compid__2773']])
Z([[6],[[7],[3,'productVO']],[3,'thumbnailDesc']])
Z([[7],[3,'showSelectedIcon']])
Z([[7],[3,'$compid__2774']])
Z([3,'$AF1'])
Z(z[4])
Z([3,'c-product-imgs-fixed'])
Z([[7],[3,'$compid__2775']])
Z(z[7])
Z([[6],[[7],[3,'productVO']],[3,'showChooseBtn']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_6);return __WXML_GLOBAL__.ops_cached.$gwx12_6
}
function gz$gwx12_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_7)return __WXML_GLOBAL__.ops_cached.$gwx12_7
__WXML_GLOBAL__.ops_cached.$gwx12_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'renderGroups'])
Z([3,'__index1'])
Z([3,'group'])
Z([[7],[3,'loopArray659']])
Z([3,'no'])
Z([3,'c-group'])
Z([[6],[[7],[3,'group']],[3,'$compid__1889']])
Z([[7],[3,'isMultiSelect']])
Z([3,'pIndex'])
Z([3,'productId'])
Z([[6],[[7],[3,'group']],[3,'$AC__105']])
Z([3,'$original'])
Z([[6],[[7],[3,'productId']],[3,'$compid__1887']])
Z([3,'index'])
Z(z[9])
Z([[6],[[7],[3,'group']],[3,'$AC__106']])
Z(z[11])
Z([[6],[[7],[3,'productId']],[3,'$compid__1888']])
Z([[2,'&&'],[[6],[[7],[3,'group']],[3,'materialInfo']],[[7],[3,'isMultiSelect']]])
Z([3,'onChangeSpecAction'])
Z([[6],[[7],[3,'group']],[3,'$LS__temp4']])
Z([[6],[[7],[3,'group']],[3,'no']])
Z([3,'this'])
Z([[6],[[7],[3,'group']],[3,'showGroupExtraPrice']])
Z([3,'renderShopNotFound'])
Z([3,'c-page-notfound'])
Z([[7],[3,'$compid__1890']])
Z([[7],[3,'$compid__1891']])
Z([3,'renderNavBar'])
Z([[7],[3,'$compid__1892']])
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'anonymousState__temp10']])
Z([[7],[3,'$compid__1893']])
Z([[7],[3,'loading']])
Z([[2,'==='],[[7],[3,'dataStatus']],[1,'ShopNotFound']])
Z([[7],[3,'anonymousState__temp12']])
Z([[10],[[7],[3,'anonymousState__temp5']]])
Z(z[28])
Z([[10],[[7],[3,'anonymousState__temp6']]])
Z(z[24])
Z([[2,'||'],[[2,'==='],[[7],[3,'dataStatus']],[1,'Success']],[[2,'==='],[[7],[3,'dataStatus']],[1,'Failed']]])
Z([[7],[3,'$compid__1894']])
Z([[10],[[7],[3,'anonymousState__temp7']]])
Z(z[28])
Z([3,'$AF5'])
Z([3,'c-sv'])
Z([1,true])
Z([[7],[3,'$compid__1895']])
Z([[10],[[7],[3,'anonymousState__temp8']]])
Z(z[0])
Z([[7],[3,'showFooter']])
Z([[7],[3,'$compid__1896']])
Z([[7],[3,'isGray']])
Z([1,3])
Z([[7],[3,'anonymousState__temp13']])
Z(z[53])
Z([[7],[3,'anonymousState__temp14']])
Z([[10],[[7],[3,'anonymousState__temp9']]])
Z([3,'renderNoChooseSpecAlert'])
Z(z[58])
Z([[7],[3,'$compid__1897']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_7);return __WXML_GLOBAL__.ops_cached.$gwx12_7
}
__WXML_GLOBAL__.ops_set.$gwx12=z;
__WXML_GLOBAL__.ops_init.$gwx12=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/index/combo_v2/components/combo_footer.wxml','./pages/index/combo_v2/components/combo_info.wxml','./pages/index/combo_v2/components/combo_labels.wxml','./pages/index/combo_v2/components/group_header.wxml','./pages/index/combo_v2/components/loading.wxml','./pages/index/combo_v2/components/product_item.wxml','./pages/index/combo_v2/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
}
var fE=_n('view')
_rz(z,fE,'class',4,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,5,e,s,gg)){cF.wxVkey=1
var oH=_n('view')
_rz(z,oH,'class',6,e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,7,e,s,gg)){cI.wxVkey=1
}
var oJ=_n('adder-subtracter')
_rz(z,oJ,'compid',8,e,s,gg)
_(oH,oJ)
cI.wxXCkey=1
_(cF,oH)
}
var hG=_v()
_(fE,hG)
if(_oz(z,9,e,s,gg)){hG.wxVkey=1
}
cF.wxXCkey=1
cF.wxXCkey=3
hG.wxXCkey=1
_(xC,fE)
oD.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx12_2()
var aL=_v()
_(r,aL)
if(_oz(z,0,e,s,gg)){aL.wxVkey=1
var tM=_n('view')
_rz(z,tM,'class',1,e,s,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,2,e,s,gg)){eN.wxVkey=1
var oP=_n('view')
_rz(z,oP,'class',3,e,s,gg)
var oR=_mz(z,'swiper',['autoplay',4,'bindchange',1,'class',2],[],e,s,gg)
var fS=_v()
_(oR,fS)
var cT=function(oV,hU,cW,gg){
var lY=_n('heytea-image')
_rz(z,lY,'compid',11,oV,hU,gg)
_(cW,lY)
return cW
}
fS.wxXCkey=4
_2z(z,9,cT,e,s,gg,fS,'img','index','index')
_(oP,oR)
var xQ=_v()
_(oP,xQ)
if(_oz(z,12,e,s,gg)){xQ.wxVkey=1
}
xQ.wxXCkey=1
_(eN,oP)
}
var bO=_v()
_(tM,bO)
if(_oz(z,13,e,s,gg)){bO.wxVkey=1
var aZ=_n('combo-labels')
_rz(z,aZ,'compid',14,e,s,gg)
_(bO,aZ)
}
eN.wxXCkey=1
eN.wxXCkey=3
bO.wxXCkey=1
bO.wxXCkey=3
_(aL,tM)
}
aL.wxXCkey=1
aL.wxXCkey=3
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx12_3()
var e2=_v()
_(r,e2)
if(_oz(z,0,e,s,gg)){e2.wxVkey=1
var b3=_v()
_(e2,b3)
if(_oz(z,1,e,s,gg)){b3.wxVkey=1
}
else{b3.wxVkey=2
var o4=_v()
_(b3,o4)
var x5=function(f7,o6,c8,gg){
var o0=_v()
_(c8,o0)
if(_oz(z,6,f7,o6,gg)){o0.wxVkey=1
}
o0.wxXCkey=1
return c8
}
o4.wxXCkey=2
_2z(z,4,x5,e,s,gg,o4,'tag','_anonIdx2','name')
}
b3.wxXCkey=1
}
e2.wxXCkey=1
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx12_4()
var oBB=_v()
_(r,oBB)
if(_oz(z,0,e,s,gg)){oBB.wxVkey=1
var lCB=_n('view')
_rz(z,lCB,'class',1,e,s,gg)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,2,e,s,gg)){aDB.wxVkey=1
}
var tEB=_v()
_(lCB,tEB)
if(_oz(z,3,e,s,gg)){tEB.wxVkey=1
}
aDB.wxXCkey=1
tEB.wxXCkey=1
_(oBB,lCB)
}
oBB.wxXCkey=1
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx12_5()
var bGB=_v()
_(r,bGB)
if(_oz(z,0,e,s,gg)){bGB.wxVkey=1
}
bGB.wxXCkey=1
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx12_6()
var xIB=_v()
_(r,xIB)
if(_oz(z,0,e,s,gg)){xIB.wxVkey=1
var oJB=_v()
_(xIB,oJB)
if(_oz(z,1,e,s,gg)){oJB.wxVkey=1
}
else{oJB.wxVkey=2
var fKB=_v()
_(oJB,fKB)
if(_oz(z,2,e,s,gg)){fKB.wxVkey=1
var cLB=_mz(z,'view',['bindtap',3,'class',1],[],e,s,gg)
var oNB=_n('view')
_rz(z,oNB,'class',5,e,s,gg)
var oPB=_n('heytea-image')
_rz(z,oPB,'compid',6,e,s,gg)
_(oNB,oPB)
var cOB=_v()
_(oNB,cOB)
if(_oz(z,7,e,s,gg)){cOB.wxVkey=1
}
cOB.wxXCkey=1
_(cLB,oNB)
var hMB=_v()
_(cLB,hMB)
if(_oz(z,8,e,s,gg)){hMB.wxVkey=1
var lQB=_n('heytea-image')
_rz(z,lQB,'compid',9,e,s,gg)
_(hMB,lQB)
}
hMB.wxXCkey=1
hMB.wxXCkey=3
_(fKB,cLB)
}
else{fKB.wxVkey=2
var aRB=_mz(z,'view',['bindtap',10,'class',1],[],e,s,gg)
var eTB=_n('view')
_rz(z,eTB,'class',12,e,s,gg)
var oVB=_n('heytea-image')
_rz(z,oVB,'compid',13,e,s,gg)
_(eTB,oVB)
var bUB=_v()
_(eTB,bUB)
if(_oz(z,14,e,s,gg)){bUB.wxVkey=1
}
bUB.wxXCkey=1
_(aRB,eTB)
var tSB=_v()
_(aRB,tSB)
if(_oz(z,15,e,s,gg)){tSB.wxVkey=1
}
tSB.wxXCkey=1
_(fKB,aRB)
}
fKB.wxXCkey=1
fKB.wxXCkey=3
fKB.wxXCkey=3
}
oJB.wxXCkey=1
oJB.wxXCkey=3
}
xIB.wxXCkey=1
xIB.wxXCkey=3
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
d_[x[6]]["renderGroups"]=function(e,s,r,gg){
var z=gz$gwx12_7()
var b=x[6]+':renderGroups'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/combo_v2/index.wxml"],"",1)
if(p_[b]){_wl(b,x[6]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_n('view')
_rz(z,oH,'class',5,fE,oD,gg)
var oJ=_n('group-header')
_rz(z,oJ,'compid',6,fE,oD,gg)
_(oH,oJ)
var lK=_v()
_(oH,lK)
if(_oz(z,7,fE,oD,gg)){lK.wxVkey=1
var aL=_v()
_(lK,aL)
var tM=function(bO,eN,oP,gg){
var oR=_n('product-item')
_rz(z,oR,'compid',12,bO,eN,gg)
_(oP,oR)
return oP
}
aL.wxXCkey=4
_2z(z,10,tM,fE,oD,gg,aL,'productId','pIndex','$original')
}
else{lK.wxVkey=2
var fS=_v()
_(lK,fS)
var cT=function(oV,hU,cW,gg){
var lY=_n('product-item')
_rz(z,lY,'compid',17,oV,hU,gg)
_(cW,lY)
return cW
}
fS.wxXCkey=4
_2z(z,15,cT,fE,oD,gg,fS,'productId','index','$original')
}
lK.wxXCkey=1
lK.wxXCkey=3
lK.wxXCkey=3
var cI=_v()
_(oH,cI)
if(_oz(z,18,fE,oD,gg)){cI.wxVkey=1
var aZ=_mz(z,'view',['bindtap',19,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3],[],fE,oD,gg)
var t1=_v()
_(aZ,t1)
if(_oz(z,23,fE,oD,gg)){t1.wxVkey=1
}
t1.wxXCkey=1
_(cI,aZ)
}
cI.wxXCkey=1
_(cF,oH)
return cF
}
oB.wxXCkey=4
_2z(z,3,xC,e,s,gg,oB,'group','__index1','no')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[6]]["renderShopNotFound"]=function(e,s,r,gg){
var z=gz$gwx12_7()
var b=x[6]+':renderShopNotFound'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/combo_v2/index.wxml"],"",1)
if(p_[b]){_wl(b,x[6]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',25,e,s,gg)
var xC=_n('heytea-image')
_rz(z,xC,'compid',26,e,s,gg)
_(oB,xC)
var oD=_n('heytea-image')
_rz(z,oD,'compid',27,e,s,gg)
_(oB,oD)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[6]]["renderNavBar"]=function(e,s,r,gg){
var z=gz$gwx12_7()
var b=x[6]+':renderNavBar'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/combo_v2/index.wxml"],"",1)
if(p_[b]){_wl(b,x[6]);return}
p_[b]=true
try{
var oB=_n('navbar')
_rz(z,oB,'compid',29,e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[6]]["renderNoChooseSpecAlert"]=function(e,s,r,gg){
var z=gz$gwx12_7()
var b=x[6]+':renderNoChooseSpecAlert'
r.wxVkey=b
gg.f=$gdc(f_["./pages/index/combo_v2/index.wxml"],"",1)
if(p_[b]){_wl(b,x[6]);return}
p_[b]=true
try{
var oB=_n('ht-modal')
_rz(z,oB,'compid',60,e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m6=function(e,s,r,gg){
var z=gz$gwx12_7()
var oXB=_v()
_(r,oXB)
if(_oz(z,30,e,s,gg)){oXB.wxVkey=1
var fYB=_n('view')
_rz(z,fYB,'class',31,e,s,gg)
var cZB=_n('heytea-components')
_rz(z,cZB,'compid',32,e,s,gg)
_(fYB,cZB)
var h1B=_v()
_(fYB,h1B)
if(_oz(z,33,e,s,gg)){h1B.wxVkey=1
var o2B=_n('loading')
_(h1B,o2B)
}
else{h1B.wxVkey=2
var c3B=_v()
_(h1B,c3B)
if(_oz(z,34,e,s,gg)){c3B.wxVkey=1
var o4B=_n('view')
_rz(z,o4B,'class',35,e,s,gg)
var l5B=_v()
_(o4B,l5B)
var a6B=_oz(z,37,e,s,gg)
var t7B=_gd(x[6],a6B,e_,d_)
if(t7B){
var e8B=_1z(z,36,e,s,gg) || {}
var cur_globalf=gg.f
l5B.wxXCkey=3
t7B(e8B,e8B,l5B,gg)
gg.f=cur_globalf
}
else _w(a6B,x[6],1,2645)
var b9B=_v()
_(o4B,b9B)
var o0B=_oz(z,39,e,s,gg)
var xAC=_gd(x[6],o0B,e_,d_)
if(xAC){
var oBC=_1z(z,38,e,s,gg) || {}
var cur_globalf=gg.f
b9B.wxXCkey=3
xAC(oBC,oBC,b9B,gg)
gg.f=cur_globalf
}
else _w(o0B,x[6],1,2726)
_(c3B,o4B)
}
else{c3B.wxVkey=2
var fCC=_v()
_(c3B,fCC)
if(_oz(z,40,e,s,gg)){fCC.wxVkey=1
var cDC=_n('ht-login-wrapper')
_rz(z,cDC,'compid',41,e,s,gg)
var oFC=_v()
_(cDC,oFC)
var cGC=_oz(z,43,e,s,gg)
var oHC=_gd(x[6],cGC,e_,d_)
if(oHC){
var lIC=_1z(z,42,e,s,gg) || {}
var cur_globalf=gg.f
oFC.wxXCkey=3
oHC(lIC,lIC,oFC,gg)
gg.f=cur_globalf
}
else _w(cGC,x[6],1,2967)
var aJC=_mz(z,'scroll-view',['bindscroll',44,'class',1,'scrollY',2],[],e,s,gg)
var tKC=_n('combo-info')
_rz(z,tKC,'compid',47,e,s,gg)
_(aJC,tKC)
var eLC=_v()
_(aJC,eLC)
var bMC=_oz(z,49,e,s,gg)
var oNC=_gd(x[6],bMC,e_,d_)
if(oNC){
var xOC=_1z(z,48,e,s,gg) || {}
var cur_globalf=gg.f
eLC.wxXCkey=3
oNC(xOC,xOC,eLC,gg)
gg.f=cur_globalf
}
else _w(bMC,x[6],1,3201)
_(cDC,aJC)
var hEC=_v()
_(cDC,hEC)
if(_oz(z,50,e,s,gg)){hEC.wxVkey=1
var oPC=_n('combo-footer')
_rz(z,oPC,'compid',51,e,s,gg)
_(hEC,oPC)
}
var fQC=_v()
_(cDC,fQC)
if(_oz(z,52,e,s,gg)){fQC.wxVkey=1
var cRC=_mz(z,'newproductdetail',['data-source',53,'extraProps',1],[],e,s,gg)
_(fQC,cRC)
}
else{fQC.wxVkey=2
var hSC=_mz(z,'productdetail',['data-source',55,'extraProps',1],[],e,s,gg)
_(fQC,hSC)
}
fQC.wxXCkey=1
fQC.wxXCkey=3
fQC.wxXCkey=3
var oTC=_v()
_(cDC,oTC)
var cUC=_oz(z,58,e,s,gg)
var oVC=_gd(x[6],cUC,e_,d_)
if(oVC){
var lWC=_1z(z,57,e,s,gg) || {}
var cur_globalf=gg.f
oTC.wxXCkey=3
oVC(lWC,lWC,oTC,gg)
gg.f=cur_globalf
}
else _w(cUC,x[6],1,3679)
hEC.wxXCkey=1
hEC.wxXCkey=3
_(fCC,cDC)
}
else{fCC.wxVkey=2
var aXC=_n('loading')
_(fCC,aXC)
}
fCC.wxXCkey=1
fCC.wxXCkey=3
fCC.wxXCkey=3
}
c3B.wxXCkey=1
c3B.wxXCkey=3
}
h1B.wxXCkey=1
h1B.wxXCkey=3
h1B.wxXCkey=3
_(oXB,fYB)
}
oXB.wxXCkey=1
oXB.wxXCkey=3
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['pages/index/combo_v2/components/combo_footer.json'] = {"component":true,"usingComponents":{"adder-subtracter":"../../../../components/display/adder_subtracter"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/combo_v2/components/combo_footer.wxml'] = [$gwx12, './pages/index/combo_v2/components/combo_footer.wxml'];else __wxAppCode__['pages/index/combo_v2/components/combo_footer.wxml'] = $gwx12( './pages/index/combo_v2/components/combo_footer.wxml' );
		__wxAppCode__['pages/index/combo_v2/components/combo_info.json'] = {"component":true,"usingComponents":{"heytea-image":"../../../../components/heyteaImage/index","combo-labels":"./combo_labels"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/combo_v2/components/combo_info.wxml'] = [$gwx12, './pages/index/combo_v2/components/combo_info.wxml'];else __wxAppCode__['pages/index/combo_v2/components/combo_info.wxml'] = $gwx12( './pages/index/combo_v2/components/combo_info.wxml' );
		__wxAppCode__['pages/index/combo_v2/components/combo_labels.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/combo_v2/components/combo_labels.wxml'] = [$gwx12, './pages/index/combo_v2/components/combo_labels.wxml'];else __wxAppCode__['pages/index/combo_v2/components/combo_labels.wxml'] = $gwx12( './pages/index/combo_v2/components/combo_labels.wxml' );
		__wxAppCode__['pages/index/combo_v2/components/group_header.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/combo_v2/components/group_header.wxml'] = [$gwx12, './pages/index/combo_v2/components/group_header.wxml'];else __wxAppCode__['pages/index/combo_v2/components/group_header.wxml'] = $gwx12( './pages/index/combo_v2/components/group_header.wxml' );
		__wxAppCode__['pages/index/combo_v2/components/loading.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/combo_v2/components/loading.wxml'] = [$gwx12, './pages/index/combo_v2/components/loading.wxml'];else __wxAppCode__['pages/index/combo_v2/components/loading.wxml'] = $gwx12( './pages/index/combo_v2/components/loading.wxml' );
		__wxAppCode__['pages/index/combo_v2/components/product_item.json'] = {"component":true,"usingComponents":{"heytea-image":"../../../../components/heyteaImage/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/combo_v2/components/product_item.wxml'] = [$gwx12, './pages/index/combo_v2/components/product_item.wxml'];else __wxAppCode__['pages/index/combo_v2/components/product_item.wxml'] = $gwx12( './pages/index/combo_v2/components/product_item.wxml' );
		__wxAppCode__['pages/index/combo_v2/index.json'] = {"usingComponents":{"group-header":"./components/group_header","product-item":"./components/product_item","heytea-image":"../../../components/heyteaImage/index","navbar":"../../../components/Navbar/Navbar","heytea-components":"../../../components/heyteaComponents/index","loading":"./components/loading","ht-login-wrapper":"../../../components/login_wrapper/index","combo-info":"./components/combo_info","combo-footer":"./components/combo_footer","ht-modal":"../../../components/modal/modal","productdetail":"../../../subPackageComponent/product_detail_v2/index","newproductdetail":"../../../subPackageComponent/product_detail_v3/index"},"navigationStyle":"custom","backgroundColor":"#FEFFFA","navigationBarTextStyle":"black","transparentTitle":"always","titlePenetrate":"YES","componentPlaceholder":{"productdetail":"view","newproductdetail":"view"},"disableScroll":true};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/combo_v2/index.wxml'] = [$gwx12, './pages/index/combo_v2/index.wxml'];else __wxAppCode__['pages/index/combo_v2/index.wxml'] = $gwx12( './pages/index/combo_v2/index.wxml' );
	
	__wxRoute = 'pages/index/combo_v2/components/combo_footer';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/combo_v2/components/combo_footer.js';	define("pages/index/combo_v2/components/combo_footer.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[446],{2113:function(t,o,n){n(714)},2114:function(t,o,n){},3703:function(t,o,n){n.r(o),n(2113),o=n(1);var e=n.n(o),i=(o=n(5),n.n(o)),s=(o=n(6),o=n.n(o),n(3)),c=n.n(s),u=(s=n(9),n.n(s)),a=(s=n(7),s=n.n(s),n(0)),p=n.n(a),r=n(11),_=n(33),m=n.n(_),l=n(181),d=n(10);function h(){var t,o;i()(this,h);for(var n=arguments.length,e=Array(n),s=0;s<n;s++)e[s]=arguments[s];return(o=t=c()(this,(t=h.__proto__||Object.getPrototypeOf(h)).call.apply(t,[this].concat(e)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","anonymousState__temp5","anonymousState__temp6","$compid__2770","showSelloutTip","showControl","isStudentComboButNotStudent","showDiscount","combo_gift_soldout_tip","currencyUnit","discountPrice","originPrice","btnText"],t.customComponents=["AdderSubtracter"],c()(t,o)}n(2114),_=p.a.Component,s()(h,_),o()(h,[{key:"_constructor",value:function(t){u()(h.prototype.__proto__||Object.getPrototypeOf(h.prototype),"_constructor",this).call(this,t),this.$$refs=new p.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.$prefix,o=(t=Object(a.genCompid)(t+"$compid__2770"),(t=e()(t,2))[0]),n=(t=t[1],(A=this.__props).btnText),i=A.disabled,s=A.showDiscount,c=A.currencyUnit,u=A.discountPrice,p=A.originPrice,_=A.onAddAction,h=A.onMinusAction,y=A.onClick,b=A.onOpenStudentAction,f=A.quantity,g=A.showControl,$=A.isStudentComboButNotStudent,A=A.showSelloutTip,S=i?l.e:l.f,w=d.a.getLang("","index").combo_gift_soldout_tip,v=function(t){t.stopPropagation()},F=m()("c-footer",A&&"show-sellout-tip"),x=(this.$AF0=v,v=A?Object(r.c)("/img/index/combo_v2/icon_gift.png"):null,g&&!$?m()("c-price-currency","weapp","¥"===c&&"rmb"):null);return this.$AF1=_,this.$AF2=h,_=$?Object(r.c)("/img/my/member_student/icon_coupon_02.png"):null,this.$AF3=b,h=$?Object(r.c)("/img/common/icon/icon-arrow-right3.png"):null,b=m()("c-footer-btn",i&&"disabled"),this.$AF4=y,g&&!$&&a.propsManager.set({addImg:S,minusImg:l.g,onAddAction:this.$AF1,onMinusAction:this.$AF2,count:f,invalid:!1},t,o),Object.assign(this.__state,{anonymousState__temp:F,anonymousState__temp2:v,anonymousState__temp3:x,anonymousState__temp4:_,anonymousState__temp5:h,anonymousState__temp6:b,$compid__2770:t,showSelloutTip:A,showControl:g,isStudentComboButNotStudent:$,showDiscount:s,combo_gift_soldout_tip:w,currencyUnit:c,discountPrice:u,originPrice:p,btnText:n}),this.__state}},{key:"$AF0",value:function(t){t.stopPropagation()}},{key:"$AF1",value:function(t){}},{key:"$AF2",value:function(t){}},{key:"$AF3",value:function(t){}},{key:"$AF4",value:function(t){}}]),_=s=h,s.$$events=["$AF0","$AF3","$AF4"],s.$$componentPath="pages/index/combo_v2/components/combo_footer",o=_,Component(n(0).default.createComponent(o))},714:function(t,o,n){t.exports=n.p+"pages/index/combo_v2/components/combo_footer.wxml"}},[[3703,0,1,2,3]]]); 
 			}); 	require("pages/index/combo_v2/components/combo_footer.js");
 		__wxRoute = 'pages/index/combo_v2/components/combo_info';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/combo_v2/components/combo_info.js';	define("pages/index/combo_v2/components/combo_info.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[447],{2109:function(t,e,o){o(712)},2110:function(t,e,o){},3701:function(t,e,o){o.r(e),o(2109),e=o(1);var n=o.n(e),i=(e=o(5),o.n(e)),a=(e=o(6),e=o.n(e),o(3)),r=o.n(a),s=(a=o(9),o.n(a)),c=(a=o(7),a=o.n(a),o(33)),p=o.n(c),l=(o(2110),o(0)),_=o.n(l);function g(){var t,e;i()(this,g);for(var o=arguments.length,n=Array(o),a=0;a<o;a++)n[a]=arguments[a];return(e=t=r()(this,(t=g.__proto__||Object.getPrototypeOf(g)).call.apply(t,[this].concat(n)))).$usedState=["loopArray1042","loopArray1043","$compid__2772","images","labels","descriptionList","title","desc"],t.customComponents=["HeyteaImage","ComboLabels"],r()(t,e)}c=_.a.Component,a()(g,c),e()(g,[{key:"_constructor",value:function(t){s()(g.prototype.__proto__||Object.getPrototypeOf(g.prototype),"_constructor",this).call(this,t),this.$$refs=new _.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.$prefix,e=Object(l.genCompid)(t+"$compid__2772"),o=(e=n()(e,2))[0],i=(e=e[1],(c=this.__props).title),a=c.desc,r=c.images,s=void 0===(s=c.labels)?[]:s,c=c.descriptionList,_=Object(l.useState)(0),g=(_=n()(_,2))[0],m=_[1],u=(this.$AF0=function(t){m(t.detail.current)},_=r&&0<r.length?r.map((function(e,o){e={$original:Object(l.internal_get_original)(e)},o=Object(l.genCompid)(t+"caffzzzzzz"+o,!0);var i=(o=n()(o,2))[0];return o=o[1],r&&0<r.length&&l.propsManager.set({mode:"aspectFill",className:"c-info-banner-img",src:e.$original},o,i),{$compid__2771:o,$original:e.$original}})):[],r&&1<r.length?r.map((function(t,e){return t={$original:Object(l.internal_get_original)(t)},{$LS__temp2:r&&1<r.length?p()("c-info-banner-dot",g===e&&"active"):null,$original:t.$original}})):[]);return 0<s.length&&l.propsManager.set({labels:s},e,o),Object.assign(this.__state,{loopArray1042:_,loopArray1043:u,$compid__2772:e,images:r,labels:s,descriptionList:c,title:i,desc:a}),this.__state}},{key:"$AF0",value:function(t){}}]),c=a=g,a.$$events=["$AF0"],a.$$componentPath="pages/index/combo_v2/components/combo_info",e=c,Component(o(0).default.createComponent(e))},712:function(t,e,o){t.exports=o.p+"pages/index/combo_v2/components/combo_info.wxml"}},[[3701,0,1,2]]]); 
 			}); 	require("pages/index/combo_v2/components/combo_info.js");
 		__wxRoute = 'pages/index/combo_v2/components/combo_labels';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/combo_v2/components/combo_labels.js';	define("pages/index/combo_v2/components/combo_labels.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[448],{2111:function(o,t,n){n(713)},2112:function(o,t,n){},3702:function(o,t,n){n.r(t),n(2111),t=n(5);var e,r=n.n(t),a=(t=n(6),t=n.n(t),n(3)),i=n.n(a),l=(a=n(9),n.n(a)),s=(a=n(7),a=n.n(a),n(0)),c=n.n(s);function p(){var o,t;r()(this,p);for(var n=arguments.length,e=Array(n),a=0;a<n;a++)e[a]=arguments[a];return(t=o=i()(this,(o=p.__proto__||Object.getPrototypeOf(p)).call.apply(o,[this].concat(e)))).$usedState=["loopArray1041","labels"],o.customComponents=[],i()(o,t)}n(2112),e=c.a.Component,a()(p,e),t()(p,[{key:"_constructor",value:function(o){l()(p.prototype.__proto__||Object.getPrototypeOf(p.prototype),"_constructor",this).call(this,o),this.$$refs=new c.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var o,t=this.__props.labels;return t&&0!==t.length?(o=t.map((function(o,t){return o={$original:Object(s.internal_get_original)(o)},{$LS__temp2:Object(s.internal_inline_style)({backgroundColor:o.$original.backgroundColor||"transparent",borderColor:o.$original.borderColor||"#FEFFFA",borderStyle:o.$original.borderColor?"solid":"none"}),$LS__temp4:Object(s.internal_inline_style)({color:o.$original.borderColor||"#FEFFFA",fontWeight:o.$original.backgroundColor?"500":"400"}),$original:o.$original}})),Object.assign(this.__state,{loopArray1041:o,labels:t}),this.__state):null}}]),e=a=p,a.$$events=[],a.$$componentPath="pages/index/combo_v2/components/combo_labels",t=e,Component(n(0).default.createComponent(t))},713:function(o,t,n){o.exports=n.p+"pages/index/combo_v2/components/combo_labels.wxml"}},[[3702,0,1,2]]]); 
 			}); 	require("pages/index/combo_v2/components/combo_labels.js");
 		__wxRoute = 'pages/index/combo_v2/components/group_header';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/combo_v2/components/group_header.js';	define("pages/index/combo_v2/components/group_header.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[449],{2103:function(t,o,e){e(709)},2104:function(t,o,e){},3698:function(t,o,e){e.r(o),e(2103),o=e(5);var n=e.n(o),s=(o=e(6),o=e.n(o),e(3)),a=e.n(s),r=(s=e(9),e.n(s)),p=(s=e(7),s=e.n(s),e(0)),i=e.n(p);function c(){var t,o;n()(this,c);for(var e=arguments.length,s=Array(e),r=0;r<e;r++)s[r]=arguments[r];return(o=t=a()(this,(t=c.__proto__||Object.getPrototypeOf(c)).call.apply(t,[this].concat(s)))).$usedState=["isMulti","showQuantity","name"],t.customComponents=[],a()(t,o)}e(2104),p=i.a.Component,s()(c,p),o()(c,[{key:"_constructor",value:function(t){r()(c.prototype.__proto__||Object.getPrototypeOf(c.prototype),"_constructor",this).call(this,t),this.$$refs=new i.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.__props;return Object.assign(this.__state,{isMulti:t.isMulti,showQuantity:t.showQuantity,name:t.name}),this.__state}}]),p=s=c,s.$$events=[],s.$$componentPath="pages/index/combo_v2/components/group_header",o=p,Component(e(0).default.createComponent(o))},709:function(t,o,e){t.exports=e.p+"pages/index/combo_v2/components/group_header.wxml"}},[[3698,0,1,2]]]); 
 			}); 	require("pages/index/combo_v2/components/group_header.js");
 		__wxRoute = 'pages/index/combo_v2/components/loading';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/combo_v2/components/loading.js';	define("pages/index/combo_v2/components/loading.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[450],{2107:function(t,o,n){n(711)},2108:function(t,o,n){},3700:function(t,o,n){n.r(o),n(2107),o=n(5);var e=n.n(o),s=(o=n(6),o=n.n(o),n(3)),a=n.n(s),p=(s=n(9),n.n(s)),r=(s=n(7),s=n.n(s),n(0)),c=n.n(r);function i(){var t,o;e()(this,i);for(var n=arguments.length,s=Array(n),p=0;p<n;p++)s[p]=arguments[p];return(o=t=a()(this,(t=i.__proto__||Object.getPrototypeOf(i)).call.apply(t,[this].concat(s)))).$usedState=[],t.customComponents=[],a()(t,o)}n(2108),r=c.a.Component,s()(i,r),o()(i,[{key:"_constructor",value:function(t){p()(i.prototype.__proto__||Object.getPrototypeOf(i.prototype),"_constructor",this).call(this,t),this.$$refs=new c.a.RefsArray}},{key:"_createData",value:function(){return this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},Object.assign(this.__state,{}),this.__state}}]),r=s=i,s.$$events=[],s.$$componentPath="pages/index/combo_v2/components/loading",o=r,Component(n(0).default.createComponent(o))},711:function(t,o,n){t.exports=n.p+"pages/index/combo_v2/components/loading.wxml"}},[[3700,0,1,2]]]); 
 			}); 	require("pages/index/combo_v2/components/loading.js");
 		__wxRoute = 'pages/index/combo_v2/components/product_item';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/combo_v2/components/product_item.js';	define("pages/index/combo_v2/components/product_item.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[451],{2105:function(e,t,c){c(710)},2106:function(e,t,c){},3699:function(e,t,c){c.r(t),c(2105),t=c(1);var o=c.n(t),n=(t=c(5),c.n(t)),s=(t=c(6),t=c.n(t),c(3)),i=c.n(s),p=(s=c(9),c.n(s)),a=(s=c(7),s=c.n(s),c(0)),r=c.n(a),_=(c(181),c(33)),u=c.n(_),l=(c(2106),c(25)),m=c(66),d=c(11),h=c(49);function $(){var e,t;n()(this,$);for(var c=arguments.length,o=Array(c),s=0;s<c;s++)o[s]=arguments[s];return(t=e=i()(this,(e=$.__proto__||Object.getPrototypeOf($)).call.apply(e,[this].concat(o)))).$usedState=["anonymousState__temp","anonymousState__temp2","$compid__2773","$compid__2774","$compid__2775","productVO","isMultiSelect","showSelectedIcon","showPrice","index_select_spec"],e.customComponents=["HeyteaImage"],i()(e,t)}_=r.a.Component,s()($,_),t()($,[{key:"_constructor",value:function(e){p()($.prototype.__proto__||Object.getPrototypeOf($.prototype),"_constructor",this).call(this,e),this.$$refs=new r.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var e,t,c,n=this.$prefix,s=Object(a.genCompid)(n+"$compid__2773"),i=(s=o()(s,2))[0],p=(s=s[1],Object(a.genCompid)(n+"$compid__2774")),r=(p=o()(p,2))[0],_=(p=p[1],n=Object(a.genCompid)(n+"$compid__2775"),(n=o()(n,2))[0]),$=(n=n[1],this.__props),b=$.productVO,y=$.showFullPrice,f=$.canPurchase,g=$.comboType,O=$.isGive,v=void 0!==(v=$.stuFlag)&&v,x=Object(h.a)("index").index_select_spec;return g=g===m.d.MultiSelect,b?(c=b.isEnable,e=0<b.quantity,y=0<(t=y?Object(l.f)(Object(l.d)(b.price,b.extraPrice),b.quantity):Object(l.f)(b.extraPrice,b.quantity))?(y?"":"+")+b.currencyUnit+t+" ":"",t=function(e){$.onClick(b.productId,b,e)},O=f&&!O&&c&&!v,c=g?u()("c-product-wrap",f&&e&&"selected"):null,this.$AF0=t,v=O&&g?e?Object(d.c)("/img/index/combo_v2/icon_seleted.png"):Object(d.c)("/img/index/combo_v2/icon_unselected.png"):null,this.$AF1=t,this.$AF2=t,g&&a.propsManager.set({mode:"aspectFill",className:"c-product__img",src:b.thumbnailUrl},s,i),g&&O&&a.propsManager.set({mode:"aspectFill",className:"c-product-selected",src:v},p,r),g||a.propsManager.set({mode:"aspectFill",className:"c-product__img-fixed",src:b.thumbnailUrl},n,_),Object.assign(this.__state,{anonymousState__temp:c,anonymousState__temp2:v,$compid__2773:s,$compid__2774:p,$compid__2775:n,productVO:b,isMultiSelect:g,showSelectedIcon:O,showPrice:y,index_select_spec:x}),this.__state):null}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){}},{key:"$AF2",value:function(e){}}]),_=s=$,s.$$events=["$AF0","$AF1","$AF2"],s.$$componentPath="pages/index/combo_v2/components/product_item",t=_,Component(c(0).default.createComponent(t))},710:function(e,t,c){e.exports=c.p+"pages/index/combo_v2/components/product_item.wxml"}},[[3699,0,1,2,3]]]); 
 			}); 	require("pages/index/combo_v2/components/product_item.js");
 		__wxRoute = 'pages/index/combo_v2/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/combo_v2/index.js';	define("pages/index/combo_v2/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[452],{1440:function(t,e,o){o(361)},1441:function(t,e,o){},3226:function(t,e,o){o.r(e),o(1440),e=o(1);var n=o.n(e),a=(e=o(5),o.n(e)),r=(e=o(6),e=o.n(e),o(3)),i=o.n(r),c=(r=o(9),o.n(r)),s=(r=o(7),r=o.n(r),o(15)),u=o(0),d=o.n(u),l=o(20),p=o(33),m=o.n(p),h=(o(1441),p=o(34),o(16)),b=o.n(h),f=(h=o(27),o.n(h)),_=(h=o(2),o.n(h)),g=(h=o(8),o.n(h)),y=o(12),S=o(40),M=(h=o(53),o(249)),v=o(66),k=o(211),I=(I=(I=o(51)).a,r()(C,I),e()(C,[{key:"setShowFullNavBar",value:function(t){this.state.showFullNavBar!==t&&this.setState({showFullNavBar:t})}},{key:"setDataStatus",value:function(t){this.setState({dataStatus:t})}},{key:"loading",get:function(){return"Loading"===this.state.dataStatus}},{key:"showFooter",get:function(){return!this.loading&&!0}},{key:"showControl",get:function(){return this.comboModel.state.isEnable&&this.comboModel.shopIsEnable}}]),C);function C(){a()(this,C);var t=i()(this,(C.__proto__||Object.getPrototypeOf(C)).apply(this,arguments));return t.defaultState={dataStatus:"Loading",showFullNavBar:!1},t}I=Object(s.a)([Object(p.d)({models:{ComboModel:v.e}})],I);var x,w,$,P,A,F=o(45),O=o(4),N=o(46),j=o(79),D=o(18),G=o(10),z=o(26),T=(T=h.a,r()(B,T),e()(B,[{key:"componentDidMount",value:function(){var t=this;setTimeout((function(){t.hasMount=!0}),2e3),this.fetchData(),this.point("show","8.199.2.2",{goodsid:this.comboModel.productId,shopId:this.comboModel.shopId})}},{key:"componentDidShow",value:(A=g()(_.a.mark((function t(){var e;return _.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e=((e=this.props.user)||{}).fetchMemberInfo,this.hasMount&&(t.t0=e,t.t0))return t.next=7,e();t.next=7;break;case 7:case"end":return t.stop()}}),t,this)}))),function(){return A.apply(this,arguments)})},{key:"fetchStoreDetail",value:(P=g()(_.a.mark((function t(e){var o,n;return _.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=(o=this.props.shoppingBagStore).shop,o=o.setShop,n&&n.id)return t.abrupt("return",n);t.next=3;break;case 3:return t.next=5,Object(S.g)({shopId:e,location:""});case 5:if(n=t.sent,this.fetchNearByShopCount(e),0===n.code&&n.data)return o(n.data),t.abrupt("return",n.data);t.next=10;break;case 10:return t.abrupt("return",null);case 11:case"end":return t.stop()}}),t,this)}))),function(t){return P.apply(this,arguments)})},{key:"fetchNearByShopCount",value:($=g()(_.a.mark((function t(e){var o,n,a;return _.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(o=this.props.shoppingBagStore.setNearByShopCount,e){t.next=3;break}return t.abrupt("return");case 3:return t.next=5,Object(S.C)({isTakeaway:!1,shopId:e});case 5:n=(a=t.sent).code,a=a.data,o(0===n&&"number"==typeof a&&a||0);case 9:case"end":return t.stop()}}),t,this)}))),function(t){return $.apply(this,arguments)})},{key:"fetchData",value:(w=g()(_.a.mark((function t(){var e,o,n,a,r,i,c,s,u,l;return _.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e=(n=this.props.menuStore).fetchGrayStatus,o=n.menuGrayStatus,n=n.fetchDynamicComboDetail,this.viewModel.setDataStatus("Loading"),a=(r=this.comboModel).productId,r=r.shopId,a){t.next=6;break}return this.viewModel.setDataStatus("Failed"),t.abrupt("return",y.a.showToast({title:"参数错误[400]"}));case 6:if(t.prev=6,r){t.next=19;break}return t.next=10,this.fetchClosetStore();case 10:(i=t.sent)?(r=i.id,t.next=17):t.next=15;break;case 15:return this.viewModel.setDataStatus("ShopNotFound"),t.abrupt("return");case 17:t.next=25;break;case 19:return t.next=21,this.fetchStoreDetail(r);case 21:if((i=t.sent)&&i.id){t.next=25;break}return this.viewModel.setDataStatus("ShopNotFound"),t.abrupt("return");case 25:if(-1===o)return t.next=28,e({shopId:r});t.next=31;break;case 28:t.t0=t.sent,t.next=32;break;case 31:t.t0=1===o;case 32:if(c=t.t0)return t.next=36,n(r,a);t.next=39;break;case 36:t.t1=t.sent,t.next=42;break;case 39:return t.next=41,Object(M.a)(r,[a]);case 41:t.t1=t.sent;case 42:if(-600===(s=t.t1).code&&c)return c=!1,t.next=47,Object(M.a)(r,[a]);t.next=48;break;case 47:s=t.sent;case 48:if(this.viewModel.updateModel({resMainData:s}),!s||0!==s.code||!s.data){t.next=70;break}if(u=s.data.find((function(t){return(c?t.product_id:t.id)===a}))){t.next=55;break}return d.a.switchTab({url:O.u.menu}),y.a.hideLoading(),t.abrupt("return");case 55:if(c)return t.next=58,this.comboDetailHandleGray(u);t.next=61;break;case 58:t.t2=t.sent,t.next=62;break;case 61:t.t2=u;case 62:if(l=t.t2,t.t3=u,t.t3)return t.next=67,this.initComboData(l);t.next=67;break;case 67:this.viewModel.setDataStatus("Success"),t.next=71;break;case 70:this.viewModel.setDataStatus("Failed");case 71:t.next=76;break;case 73:t.prev=73,t.t4=t.catch(6);case 76:return t.prev=76,y.a.hideLoading(),t.finish(76);case 79:case"end":return t.stop()}}),t,this,[[6,73,76,79]])}))),function(){return w.apply(this,arguments)})},{key:"fetchProductDetails",value:(x=g()(_.a.mark((function t(e){var o,n,a;return _.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=(n=(e.combo_meal||[]).combo_meal_position_list).reduce((function(t,e){return e=e.product_list.map((function(t){return t.id})),[].concat(f()(t),f()(e))}),[]),t.next=4,Object(S.I)({productIds:n.join(","),shopId:this.comboModel.shopId,recommendTateSwitch:"00"});case 4:if((o=t.sent)&&0===o.code&&o.data)return n=o.data.products,a=this.productModel.state.productVoMap,t.next=10,this.productModel.initProductDetails(a,n);t.next=10;break;case 10:case 11:case"end":return t.stop()}}),t,this)}))),function(t){return x.apply(this,arguments)})},{key:"handleComboGrayData",value:function(t,e){var o;if(e&&t&&0<Object.keys(t).length)return(o=t).skus=t.skus&&0<t.skus.length&&t.skus.map((function(t){return b()({},e.skus[t.id],t)})),e.skus=o.skus,(t=function(t,e){var o={},a=t;return t=e,Object.entries(a).forEach((function(t){return t=n()(t,1)[0],o[t]=e[t]?"object"==typeof e[t]?b()({},e[t],a[t]):a[t].concat(e[t]):a[t],o[t]})),o=Object.assign(t,o,{})}(o,e)).skus=o.skus,t}}]),B);function B(){var t,e,o=this,n=(a()(this,B),i()(this,(B.__proto__||Object.getPrototypeOf(B)).apply(this,arguments)));return n.hasMount=!1,n.selMaterialIsEqual=!0,n.fetchClosetStore=g()(_.a.mark((function t(){var e,a,r,i,c,s;return _.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e=(r=n.props.shoppingBagStore).setShop,a=r.setDefaultShop,r=r.setTempShop,t.next=3,Object(N.b)({isConfirm:!1,needCheckPrivacy:!1});case 3:if(c=!(i=t.sent)||!i.latitude||!i.longitude)return t.next=10,Object(S.p)();t.next=13;break;case 10:t.t0=t.sent,t.next=16;break;case 13:return t.next=15,Object(S.g)({location:i.longitude+","+i.latitude});case 15:t.t0=t.sent;case 16:if((s=t.t0)&&0===s.code&&s.data&&s.data.id)return e(s.data),n.fetchNearByShopCount(s.data.id),c&&!s.data.is_frequently_used&&(a(s.data.id),r(s.data.id)),t.abrupt("return",s.data);t.next=22;break;case 22:return t.abrupt("return",null);case 23:case"end":return t.stop()}}),t,o)}))),n.initComboData=(t=g()(_.a.mark((function t(e){var a,r,i;return _.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(1===(a=n.props.menuStore.menuGrayStatus))return t.next=4,n.comboModel.initModelGray(e);t.next=6;break;case 4:t.next=8;break;case 6:return t.next=8,n.comboModel.initModel(e);case 8:if(r=n.productModel.initProductVo(e),e&&e.combo_meal)if(i=1===a?e.combo_meal.combo_meal_position_list:e.combo_meal.position_product_detail){if(1===a)return t.next=15,n.productModel.initProductDetailsGray(r,i||[]);t.next=17}else t.next=19;else t.next=19;break;case 15:t.next=19;break;case 17:return t.next=19,n.productModel.initProductDetails(r,i.products||[]);case 19:return t.next=21,n.comboModel.setSelectedInfo();case 21:case"end":return t.stop()}}),t,o)}))),function(e){return t.apply(this,arguments)}),n.onAddQuantity=function(){var t=n.comboModel.state.quantity;n.comboModel.purchaseButtonDisabled||0<t&&n.checkLimitTip()||n.comboModel.updateQuantity(t+1)},n.checkLimitTip=function(t){var e=(a=n.comboModel.state).quantity,o=a.quantityLimit,a=a.name;return!(!o||(e+=n.props.cloudShoppingBagStore.getProductQuantity(n.comboModel.productId,{includeCombo:!1}),!(t?o<e:o<=e))||(n.showToast(n.i18n("index","limit_product_tip",{name:a,num:o})),0))},n.onMinusQuantity=function(){var t=n.comboModel.state.quantity;t<=1||n.comboModel.updateQuantity(t-1)},n.jumpToShopList=function(){var t=n.props.shoppingBagStore,e=t.takeoutAddress,o=n.comboModel.state,a=o.skuNo;t&&t.setSearchClosetNoStockShop({categoryId:0,productId:n.comboModel.productId,skuNo:a,name:o.name,src:o.bannerImgUrls[0],canBuy:null,pageSource:"comboV2"}),n.point("click","6.3.2.1",{sku_no:a,dine_in:e?"takeaway":"self"}),d.a.navigateTo({url:O.c.routes.chooseShop})},n.onOpenStuAction=function(){var t,e,a=(e=n.props.user).checkLoginPipeline;n.point("click","8.202.4.1",{uid:e=(e.userInfo||{}).user_main_id}),a({triggerPath:O.u.comboV2,loginCallBack:(t=g()(_.a.mark((function t(){return _.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:d.a.navigateTo({url:O.c.routes.studentMember});case 1:case"end":return t.stop()}}),t,o)}))),function(){return t.apply(this,arguments)})})},n.onPurchaseBtnClick=Object(F.a)((function(t){var e=n.comboModel,o=e.isStudent,a=e.isStudentOnly,r=e.giftIsEnable,i=e.updateGiftSelloutTipStatus,c=n.comboModel.state,s=c.showGiftSelloutTip,u=c.showNoChooseAlert,d=c.type,l=(l=n.comboModel).nearByShopHasStock;if(c.isEnable){if(e.groupsSelectCompleted)return n.comboModel.shopIsEnable?void(!n.comboModel.selectedInfo&&n.checkLimitTip(!0)||(r||s?(!r&&s&&n.point("click","8.305.1.2"),a&&!o||(d!==v.d.FixedSelect||n.comboModel.selectedInfo||(n.compareSelMaterial(),!n.selMaterialIsEqual)||u?(n.realAddCartAction(),n.point("click","8.199.2.3",{add_card_num:n.comboModel.state.quantity,goodsid:n.comboModel.productId})):(n.updateChooseAlertStatus(!0),n.point("show","8.304.1.1")))):(i&&i(!0),n.point("show","8.305.1.1")))):void 0}else l&&n.jumpToShopList()}),100),n.realAddCartAction=function(){var t=(e=n.comboModel).cantPurchase,e=e.nearByShopHasStock;if(!n.checkLocationAuthority())if(e)n.jumpToShopList();else{if(t)return;n.addToShoppingCart(),1===Object(u.getCurrentPages)().length?d.a.switchTab({url:O.u.menu}):d.a.navigateBack()}},n.checkLocationAuthority=function(){var t=(e=n.props.shoppingBagStore).openDefaultShop,e=e.takeoutAddress,o=n.props.user.hasLocation;if(t){if(t={title:(t=Object(G.b)("common")).addCartFailTitle,content:t.addCartFailText},e=!!e){if(o)return y.a.showModal({title:"加入购物车失败",content:"需添加收货地址才能开启外送服务，请选择或添加收货地址。",confirmText:"选择地址",cancelText:"我知道了",cancelColor:"#343434",confirmColor:"#DBA871",onConfirmPress:function(){return D.b.to(O.u.shoppingAddress)}}),!0;t.title="请先选择收货地址",t.content="当前未选择收货地址，暂无法加入购物车，请先选择收货地址",t.cancelText="我知道了",t.confirmText="选择地址",t.onConfirmPress=function(){D.b.to(O.u.shoppingAddress)},t.onCancelPress=function(){}}return Object(j.b)(j.e,t,e),!0}return!1},n.addToShoppingCart=function(){1===n.props.menuStore.menuGrayStatus?n.addToShoppingCartByCloudGray():n.addToShoppingCartByCloud()},n.updateChooseAlertStatus=function(t){var e=n.comboModel.updateNoChooseAlertStatus;e&&e(t)},n.noChooseAlertAddCarAction=function(){var t=n.comboModel.updateNoChooseAlertStatus;n.onPurchaseBtnClick(),t&&t(!1),n.point("click","8.304.1.2",{button_type:2})},n.onThinkAbout=function(){var t=n.comboModel.updateNoChooseAlertStatus;t&&t(!1),n.point("click","8.304.1.2",{button_type:1})},n.compareSelMaterial=function(){var t=n.props.menuStore.menuGrayStatus;n.comboModel.state.groups.filter((function(t){return!t.isGive})).forEach((function(e){e.productIds.forEach((function(o){var a=n.productModel.state.productVoMap[a=e.no+"_"+o],r=n.productModel.getProductDefaultSku(o);r&&a.selectedMaterialGroups.forEach((function(e){var o=[],a=[],i=e.id,c=1===t?r.material_groups.find((function(t){return t.id===i})):r.materials.find((function(t){return t.id===i}));c&&(1===t?c.materials.forEach((function(t){t.is_selected&&a.push(t.id)})):c.values.forEach((function(t){t.is_selected&&a.push(t.id)})),e.materials.forEach((function(t){o.push(t.id)})),o.length!==a.length?n.selMaterialIsEqual=!1:o.forEach((function(t){a.includes(t)||(n.selMaterialIsEqual=!1)})))}))}))}))},n.addToShoppingCartByCloudGray=function(){var t=n.props.cloudShoppingBagStore.changeShoppingBag,e=(e=n.comboModel).productId,o=(c=n.comboModel.state).quantity,a=c.groups,r=c.skuId,i=c.name,c=c.productNo,s=[];a=void a.forEach((function(t){var e=[];t.productIds.forEach((function(o){var a,r,i,c,s;(o=n.productModel.state.productVoMap[o=t.no+"_"+o])&&0!==o.quantity&&o.isEnable&&(r=!(a=[]),i=(c=void 0===(c=n.comboModel.state.tableware_type)?{}:c)&&c[1]||[],o.selectedMaterialGroups.forEach((function(t){var e=t.materials,o=t.id;i.includes(o)&&e.length&&(r=!0),a.push.apply(a,f()(e.map((function(t){return b()({groupId:o},t)}))))})),!r&&(s=(c=((c=n.productModel.getProductDefaultSku(o.productId))&&c.material_groups||[]).find((function(t){return i.includes(t.id)})))&&n.productModel.getMaterialGroupDefaultSelectedGray(c))&&a.push({id:s.id,name:s.name,price:s.price,no:s.no,groupId:c.id}),s=o.advanceProducts.map((function(t){return{productId:t.id,quantity:t.quantity,skuId:t.skuId,skuNo:t.skuNo,name:t.name,price:t.price}})),e.push({type:0,productId:o.productId,quantity:o.quantity,skuId:o.skuId,skuNo:o.skuNo,materials:a,feeds:s,seriesId:null,isChoosed:!0}))})),e.length&&s.push({name:t.name,no:t.no,productList:e})})),n.comboModel.selectedInfo&&(a=n.comboModel.selectedInfo.uniqueId),t({optionFrom:2,editType:1,product:{type:3,quantity:o,productId:e,productName:i,productNo:c,seriesId:null,skuId:r,comboMealPositions:s},isStudentMember:n.comboModel.isStudent,replaceUuid:a})},n.addToShoppingCartByCloud=function(){var t=n.props.cloudShoppingBagStore.changeShoppingBag,e=(e=n.comboModel).productId,o=(c=n.comboModel.state).quantity,a=c.groups,r=c.skuId,i=c.name,c=c.productNo,s=[];a=void a.forEach((function(t){var e=[];t.productIds.forEach((function(o){var a,r,i,c;(o=n.productModel.state.productVoMap[o=t.no+"_"+o])&&0!==o.quantity&&(r=!(a=[]),o.selectedMaterialGroups.forEach((function(t){var e=t.materials,o=t.id;1===t.tableware_label_type&&e.length&&(r=!0),a.push.apply(a,f()(e.map((function(t){return b()({groupId:o},t)}))))})),!r&&(c=(i=((i=n.productModel.getProductDefaultSku(o.productId))&&i.materials||[]).find((function(t){return 1===t.tableware_label_type})))&&n.productModel.getMaterialGroupDefaultSelected(i))&&a.push({id:c.id,name:c.name,price:c.price,no:c.no,groupId:i.id}),c=o.advanceProducts.map((function(t){return{productId:t.id,quantity:t.quantity,skuId:t.skuId,skuNo:t.skuNo,name:t.name,price:t.price}})),e.push({type:0,productId:o.productId,quantity:o.quantity,skuId:o.skuId,skuNo:o.skuNo,materials:a,feeds:c,seriesId:null,isChoosed:!0}))})),e.length&&s.push({name:t.name,no:t.no,productList:e})})),n.comboModel.selectedInfo&&(a=n.comboModel.selectedInfo.uniqueId),t({optionFrom:2,editType:1,product:{type:3,quantity:o,productId:e,productName:i,productNo:c,seriesId:null,skuId:r,comboMealPositions:s},isStudentMember:n.comboModel.isStudent,replaceUuid:a})},n.reloadPage=function(){n.viewModel.setDataStatus("Loading"),n.fetchData()},n.comboDetailHandleGray=(e=g()(_.a.mark((function t(e){var a,r,i,c,s,u;return _.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:u=(a=n.comboModel.comboDetail||{}).cos_url,r=e.cos_url,i=Date.now(),r!==a.cos_url?t.next=8:(t.t0=u,t.next=11);break;case 8:return t.next=10,Object(M.c)(r);case 10:t.t0=t.sent;case 11:if(c=t.t0,s=e,2e3<(u=Date.now()-i)&&z.a.script("fetch combo detail took too long","/index/getMenuV3",{profile:c&&c.profile,staticUrl:r,cosTime:u,msg:c&&c.msg}),c&&c.is_fail)throw n.viewModel.updateModel({resMainData:c}),new Error("getStaticMenuData fail");t.next=18;break;case 18:return a.cos_url=r,a.cosData=c,t.abrupt("return",n.handleComboGrayData(c,s));case 21:case"end":return t.stop()}}),t,o)}))),function(t){return e.apply(this,arguments)}),n.emptyDetailHandle=function(){},n}T=Object(s.a)([Object(p.c)({controllers:{},models:{ComboModel:v.e,ViewModel:I,ProductModel:k.a}})],T);var E=o(22),q=(q=h.a,r()(L,q),L);function L(){a()(this,L);var t=i()(this,(L.__proto__||Object.getPrototypeOf(L)).apply(this,arguments));return t.onContentScroll=function(e){t.viewModel.setShowFullNavBar(200<(e=e.detail.scrollTop))},t.onClickSelectCity=function(){d.a.navigateTo({url:E.a.chooseShop})},t}q=Object(s.a)([Object(p.c)({controllers:{},models:{ViewModel:I,ComboModel:v.e}})],q);var V=o(25),Q=o(78);function U(){a()(this,U);var t=i()(this,(U.__proto__||Object.getPrototypeOf(U)).apply(this,arguments));return t.onClick=function(e,o,n){var a,r=G.a.getLang("","index").combo_select,i=t.productModel.getProductInfo(e),c=t.comboModel.getGroupByNo(o.groupNo);return t.comboModel.isStudentOnly&&!t.comboModel.isStudent?void 0:i&&c&&t.comboModel.state.isEnable&&o.isEnable&&t.comboModel.shopIsEnable?(c=c.needPurchaseQuantity,a=[],o.selectedMaterialGroups.forEach((function(t){t.materials.forEach((function(t){a.push(t.no)}))})),Object(Q.h)({selectedSkuInfo:{productId:o.productId,skuId:o.skuId,quantity:o.quantity||1,uniqueNo:"",attributeNos:a,advanceProducts:o.advanceProducts.map((function(t){return{productId:t.id,quantity:t.quantity}}))},shopId:t.comboModel.shopId,productInfo:i,onPurchase:function(e){var n=e.quantity*t.comboModel.state.quantity;o.quantityLimit&&n&&n>o.quantityLimit?t.showToast(t.i18n("index","limit_product_tip",{name:o.name,num:o.quantityLimit})):t.onPurchase(e,o)},purchaseBtnOptions:{normalText:r,showExtraPrice:!0},disableCollectTaste:!0,disableSeriesProduct:!0,disableShare:!0,disablePmsActivity:!0,disableShareComment:!0,disablePurchase:!1,disableQuantity:!0,maxSelectQuantity:c,isCombo:!0}),void t.point("click","8.199.2.4",{goodsid:e,package_goodsid:t.comboModel.productId})):void 0},t.onPurchase=function(e,o){var n=e.quantity,a=e.priceInfo,r=e.skuId,i=e.skuName,c=e.skuNo,s=e.selectedMaterialGroups;t.productModel.updateProductVo(b()({},o,{skuId:r,skuName:i,skuNo:c,quantity:n,selectedMaterialGroups:s,price:Object(V.c)(a.originPrice,a.materialPrice),extraPrice:a.materialPrice}))},t.onAddAction=function(e,o){var n=t.comboModel.getGroupByNo(o.groupNo);n&&!(n.selectedQuantity>=n.needPurchaseQuantity)||t.comboModel.isMultiSelect&&t.comboModel.isOriginalPrice&&t.comboModel.isFreeQuantity?o.canIncreaseQuantity&&((n=o.quantity*t.comboModel.state.quantity)&&n===o.quantityLimit?t.showToast(t.i18n("index","limit_product_tip",{name:o.name,num:o.quantityLimit})):(t.productModel.updateProductVoQuantity(o,o.quantity+1),t.point("click","8.199.2.7",{package_goodsid:t.comboModel.productId,goodsid:e,action_type:"plus"}))):t.showToast("商品选择数量已达上限，请先调整选购数量")},t.onMinusAction=function(e,o){!t.comboModel.getGroupByNo(o.groupNo)||o.quantity<=0||(t.productModel.updateProductVoQuantity(o,o.quantity-1),t.point("click","8.199.2.7",{package_goodsid:t.comboModel.productId,goodsid:e,action_type:"minus"}))},t.onChangeSpec=function(e){var o,n=t.productModel.state.productVoMap,a=(a=t.comboModel.state.groups).find((function(t){return t.no===e}));a&&t.onClick(o=a.selectedProductId,n[a=a.no+"_"+o])},t}h=h.a,r()(U,h),h=U,h=Object(s.a)([Object(p.c)({controllers:{},models:{ComboModel:v.e,ProductModel:k.a}})],h);var H,R=o(181),J=o(19);function K(){var t,e;a()(this,K);for(var o=arguments.length,n=Array(o),r=0;r<o;r++)n[r]=arguments[r];return(e=t=i()(this,(e=K.__proto__||Object.getPrototypeOf(K)).call.apply(e,[this].concat(n)))).$usedState=["anonymousState__temp10","anonymousState__temp11","anonymousState__temp12","anonymousState__temp13","anonymousState__temp14","$compid__1893","$compid__1894","$compid__1895","$compid__1896","loading","dataStatus","anonymousState__temp5","anonymousState__temp6","anonymousState__temp7","anonymousState__temp8","showFooter","isGray","anonymousState__temp9","menuStore"],t.config={navigationStyle:"custom",backgroundColor:"#FEFFFA",navigationBarTextStyle:"black",transparentTitle:"always",titlePenetrate:"YES",usingComponents:{productdetail:"../../../subPackageComponent/product_detail_v2",newproductdetail:"../../../subPackageComponent/product_detail_v3"},componentPlaceholder:{productdetail:"view",newproductdetail:"view"},disableScroll:!0},t.onChangeSpecAction=function(e){var o=t.productController.onChangeSpec;o&&o(e)},t.$AF0Map={},t.$AF2Map={},t.customComponents=["GroupHeader","ProductItem","HeyteaImage","Navbar","HeyteaComponents","Loading","HtLoginWrapper","ComboInfo","ComboFooter","HtModal"],i()(t,e)}H=u.PureComponent,r()(K,H),e()(K,[{key:"_constructor",value:function(){c()(K.prototype.__proto__||Object.getPrototypeOf(K.prototype),"_constructor",this).apply(this,arguments),this.$$refs=new d.a.RefsArray}},{key:"componentDidMount",value:function(){}},{key:"onShareAppMessage",value:function(t){var e,o=(e=this.comboModel.state).name,n=this.comboModel.productId,a=(e=e.bannerImgUrls)[0]?e[0].replace(".jpg-app",".jpg"):O.c.shareImgURL;return{title:o,path:O.c.routes.comboV2+"?productId="+n,imageUrl:a+"?imageView2/1/w/500/h/400",bgImgUrl:e[0]}}},{key:"_createGroupsData",value:function(t){var e=this;return function(){var o,a=(_=e.comboModel).isMultiSelect,r=_.currencyUnit,i=_.isStudent,c=_.isStudentOnly,s=void 0===(o=_.selPidArr)?[]:o,d=(o=e.comboModel.state).groups,l=o.type,p=e.productModel.state.productVoMap,h=e.productController.onClick,b=a&&_.isOriginalPrice,f=Boolean(o.isEnable&&_.shopIsEnable),_=G.a.getLang("","index").index_select_spec,g=!i&&c;return{loopArray659:d.map((function(o,r){var i,c=(i=(o={$original:Object(u.internal_get_original)(o)}).$original||{}).materialInfo,d=i.no,_=i.selectedProductId,y=i.isGive,S=+(i=void 0===(i=i.groupExtraPrice)?0:i)&&!o.$original.isGive&&a,M=s.find((function(t){return t.no===d})),v=M?o.$original.productIds.findIndex((function(t){return t===M.pid})):-1,k=-1===v?0:264*v,I=o.$original.productIds.sort((function(t,e){return t=p[o.$original.no+"_"+t],e=p[o.$original.no+"_"+e],Number(e.isEnable)-Number(t.isEnable)})),C=a?Object(J.j)(k):null,x=c&&a?m()("c-group-material-view"):null,w=a?I.map((function(i,c){i={$original:Object(u.internal_get_original)(i)};var s=`bdcez${r}-`+c,d=(e.$AF0Map[s]=h,c=Object(u.genCompid)(t+`bddbzzzzzz${r}-`+c,!0),(c=n()(c,2))[0]);return c=c[1],a&&u.propsManager.set({productVO:p[o.$original.no+"_"+i.$original],onClick:e.$AF0.bind(e,s),showFullPrice:b,canPurchase:f,comboType:l,isGive:y,stuFlag:g},c,d),{materialInfo:o.materialInfo,no:o.no,selectedProductId:o.selectedProductId,isGive:o.isGive,groupExtraPrice:o.groupExtraPrice,showGroupExtraPrice:o.showGroupExtraPrice,findGroup:o.findGroup,selIndex:o.selIndex,scrollLeft:o.scrollLeft,reusltGroup:o.reusltGroup,_$indexKey:s,$compid__1887:c,$original:i.$original}})):[],$=a?[]:I.map((function(i,c){i={$original:Object(u.internal_get_original)(i)};var s=`bdcfz${r}-`+c,d=(e.$AF2Map[s]=h,c=Object(u.genCompid)(t+`bddczzzzzz${r}-`+c,!0),(c=n()(c,2))[0]);return c=c[1],a||u.propsManager.set({productVO:p[o.$original.no+"_"+i.$original],onClick:e.$AF2.bind(e,s),showFullPrice:b,canPurchase:f,comboType:l,isGive:y},c,d),{materialInfo:o.materialInfo,no:o.no,selectedProductId:o.selectedProductId,isGive:o.isGive,groupExtraPrice:o.groupExtraPrice,showGroupExtraPrice:o.showGroupExtraPrice,findGroup:o.findGroup,selIndex:o.selIndex,scrollLeft:o.scrollLeft,reusltGroup:o.reusltGroup,_$indexKey2:s,$compid__1888:c,$original:i.$original}})),P=Object(u.genCompid)(t+"bdddzzzzzz"+r,!0),A=(P=n()(P,2))[0];return u.propsManager.set({name:o.$original.name,isMulti:a},P=P[1],A),{materialInfo:c,no:d,selectedProductId:_,isGive:y,groupExtraPrice:i,showGroupExtraPrice:S,findGroup:M,selIndex:v,scrollLeft:k,reusltGroup:I,$LS__temp2:C,$LS__temp4:x,$AC__105:w,$AC__106:$,$compid__1889:P,$original:o.$original}})),groups:d,isMultiSelect:a,currencyUnit:r,index_select_spec:_}}}},{key:"_createShopNotFoundData",value:function(t){var e=this;return function(){var o=Object(u.genCompid)(t+"$compid__1890"),a=(o=n()(o,2))[0],r=(o=o[1],Object(u.genCompid)(t+"$compid__1891")),i=(r=n()(r,2))[0],c=(r=r[1],(s=G.a.getLang("","index")).index_select_other_city),s=s.city_no_store;return e.$AF3=e.viewController.onClickSelectCity,u.propsManager.set({className:"c-page-notfound-img1",src:R.d},o,a),u.propsManager.set({className:"c-page-notfound-img2",src:R.b},r,i),{$compid__1890:o,$compid__1891:r,city_no_store:s,index_select_other_city:c}}}},{key:"_createNavBarData",value:function(t){var e=this;return function(){var o=Object(u.genCompid)(t+"$compid__1892"),a=(o=n()(o,2))[0],r=(o=o[1],e.viewModel.state.showFullNavBar),i=1===Object(u.getCurrentPages)().length;return u.propsManager.set({isHome:i,darkIcon:!0,isPosition:!0,isPadding:!0,bgColor:r?"#FEFFFA":"transparent",fontColor:"black",customBackIcon:!0},o,a),{$compid__1892:o,showHomeIcon:i,homeIcon:R.c,backIcon:R.a}}}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.$prefix,e=Object(u.genCompid)(t+"$compid__1893"),o=(e=n()(e,2))[0],a=(e=e[1],Object(u.genCompid)(t+"$compid__1894")),r=(a=n()(a,2))[0],i=(a=a[1],Object(u.genCompid)(t+"$compid__1895")),c=(i=n()(i,2))[0],s=(i=i[1],Object(u.genCompid)(t+"$compid__1896")),d=(s=n()(s,2))[0],l=(s=s[1],(p=this.viewModel.state).dataStatus),p=p.resMainData,h=(f=this.viewModel).showFooter,b=f.showControl,f=f.loading,_=(C=this.comboModel).saveAmount,g=C.purchaseButtonText,y=C.purchaseButtonDisabled,S=C.originPrice,M=C.discountPrice,v=C.showDiscount,k=C.currencyUnit,I=C.isStudent,C=C.isStudentOnly,x=(j=this.comboModel.state).name,w=j.description,$=j.descriptionList,P=j.quantity,A=j.bannerImgUrls,F=j.labels,N=j.isDiscountPriceShow,j=j.showGiftSelloutTip,D=(B=this.comboController).onAddQuantity,G=B.onMinusQuantity,z=B.onPurchaseBtnClick,T=B.onOpenStuAction,B=B.reloadPage,E=this.viewController.onContentScroll,q=1===this.__props.menuStore.menuGrayStatus,L="ShopNotFound"===l?this._createNavBarData(t+"bdcgzzzzzz")():null,V="ShopNotFound"===l?this._createShopNotFoundData(t+"bdchzzzzzz")():null,Q="Success"===l||"Failed"===l?this._createNavBarData(t+"bdcizzzzzz")():null,U="Success"===l||"Failed"===l?this._createGroupsData(t+"bdcjzzzzzz")():null,H=(t="Success"===l||"Failed"===l?this._createNoChooseSpecAlertData(t+"bddazzzzzz")():null,m()("c-page","weapp")),R=["modal","toast"],J="ShopNotFound"===l?m()("c-page","weapp"):null;return this.$AF4=B,this.$AF5=E,this.$AF6=D,this.$AF7=G,this.$AF8=z,this.$AF9=T,B=q?{routes:O.u.comboV2}:null,E={routes:O.u.comboV2},u.propsManager.set({inject:R,route:O.u.comboV2},e,o),f||"ShopNotFound"===l||"Success"!==l&&"Failed"!==l||u.propsManager.set({identityPath:O.c.routes.comboV2,resMainData:p,onReLoad:this.$AF4,showNav:!0},a,r),f||"ShopNotFound"===l||"Success"!==l&&"Failed"!==l||u.propsManager.set({title:x,desc:w,images:A,labels:F,descriptionList:$},i,c),f||"ShopNotFound"===l||"Success"!==l&&"Failed"!==l||!h||u.propsManager.set({btnText:g,disabled:y,currencyUnit:k,discountPrice:M,originPrice:S,showDiscount:v,quantity:P,onAddAction:this.$AF6,onMinusAction:this.$AF7,onClick:this.$AF8,onOpenStudentAction:this.$AF9,showControl:b,showSelloutTip:j,isDiscountPriceShow:N,saveAmount:_,isStudentComboButNotStudent:!I&&C},s,d),Object.assign(this.__state,{anonymousState__temp10:H,anonymousState__temp11:R,anonymousState__temp12:J,anonymousState__temp13:B,anonymousState__temp14:E,$compid__1893:e,$compid__1894:a,$compid__1895:i,$compid__1896:s,loading:f,dataStatus:l,anonymousState__temp5:L,anonymousState__temp6:V,anonymousState__temp7:Q,anonymousState__temp8:U,showFooter:h,isGray:q,anonymousState__temp9:t}),this.__state}},{key:"_createNoChooseSpecAlertData",value:function(t){var e=this;return function(){var o=Object(u.genCompid)(t+"$compid__1897"),a=(o=n()(o,2))[0],r=(o=o[1],e.comboModel.state.showNoChooseAlert),i=(c=e.comboController).noChooseAlertAddCarAction,c=c.onThinkAbout,s=(p=G.a.getLang("","index")).combo_no_choose_title,d=p.combo_no_choose_des,l=p.combo_no_choose_cancel,p=p.combo_no_choose_sure;return e.$AF10=c,e.$AF11=i,u.propsManager.set({visible:r,gravity:"center"},o,a),{$compid__1897:o,combo_no_choose_title:s,combo_no_choose_des:d,combo_no_choose_cancel:l,combo_no_choose_sure:p}}}},{key:"$AF0",value:function(t){for(var e,o=arguments.length,n=Array(1<o?o-1:0),a=1;a<o;a++)n[a-1]=arguments[a];return this.$AF0Map[t]&&(e=this.$AF0Map)[t].apply(e,n)}},{key:"$AF2",value:function(t){for(var e,o=arguments.length,n=Array(1<o?o-1:0),a=1;a<o;a++)n[a-1]=arguments[a];return this.$AF2Map[t]&&(e=this.$AF2Map)[t].apply(e,n)}},{key:"$AF3",value:function(t){}},{key:"$AF4",value:function(t){}},{key:"$AF5",value:function(t){}},{key:"$AF6",value:function(t){}},{key:"$AF7",value:function(t){}},{key:"$AF8",value:function(t){}},{key:"$AF9",value:function(t){}},{key:"$AF10",value:function(t){}},{key:"$AF11",value:function(t){}}]),H=r=K,r.$$events=["onChangeSpecAction","$AF3","$AF5","$AF10","$AF11"],r.$$componentPath="pages/index/combo_v2/index",e=H,e=Object(s.a)([Object(l.inject)("shoppingBagStore","user","cloudShoppingBagStore","menuStore"),l.observer,Object(p.e)({controllers:{ComboController:T,ViewController:q,ProductController:h},models:{ComboModel:v.e,ProductModel:k.a,ViewModel:I}})],e),Component(o(0).default.createComponent(e,!0))},361:function(t,e,o){t.exports=o.p+"pages/index/combo_v2/index.wxml"}},[[3226,0,1,2,3]]]); 
 			}); 	require("pages/index/combo_v2/index.js");
 	