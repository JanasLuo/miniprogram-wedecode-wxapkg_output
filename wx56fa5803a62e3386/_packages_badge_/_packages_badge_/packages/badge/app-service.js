/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx19=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx19:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx19 || [];
function gz$gwx19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_1)return __WXML_GLOBAL__.ops_cached.$gwx19_1
__WXML_GLOBAL__.ops_cached.$gwx19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx19_1);return __WXML_GLOBAL__.ops_cached.$gwx19_1
}
function gz$gwx19_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_2)return __WXML_GLOBAL__.ops_cached.$gwx19_2
__WXML_GLOBAL__.ops_cached.$gwx19_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'background-color:transparent;overflow:hidden'])
Z([[7],[3,'show']])
Z([1,false])
Z([3,''])
Z([3,'dialog-container'])
Z([[7],[3,'title']])
Z([[7],[3,'stampImage']])
Z([3,'imageTap'])
Z([a,[3,'image-view '],[[2,'?:'],[[7],[3,'overturn']],[1,'overturn'],[1,'']]])
Z([[7],[3,'stampBackImage']])
Z(z[9])
Z([[7],[3,'share']])
Z([3,'shareTap'])
Z([3,'share'])
Z([3,'small'])
Z([[7],[3,'name']])
Z([[7],[3,'desc']])
Z([[7],[3,'button']])
Z([3,'btnClick'])
Z([3,'dialog-button'])
})(__WXML_GLOBAL__.ops_cached.$gwx19_2);return __WXML_GLOBAL__.ops_cached.$gwx19_2
}
function gz$gwx19_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_3)return __WXML_GLOBAL__.ops_cached.$gwx19_3
__WXML_GLOBAL__.ops_cached.$gwx19_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'empty']])
})(__WXML_GLOBAL__.ops_cached.$gwx19_3);return __WXML_GLOBAL__.ops_cached.$gwx19_3
}
function gz$gwx19_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_4)return __WXML_GLOBAL__.ops_cached.$gwx19_4
__WXML_GLOBAL__.ops_cached.$gwx19_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'加载中...'])
Z([[7],[3,'state']])
})(__WXML_GLOBAL__.ops_cached.$gwx19_4);return __WXML_GLOBAL__.ops_cached.$gwx19_4
}
function gz$gwx19_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_5)return __WXML_GLOBAL__.ops_cached.$gwx19_5
__WXML_GLOBAL__.ops_cached.$gwx19_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'initMonthlyData'])
Z([3,'onTransition'])
Z([1,true])
Z([3,'badges-swiper'])
Z([1,300])
Z([[7],[3,'monthlyCurrent']])
Z([3,'92rpx'])
Z(z[6])
Z([[7],[3,'monthlyBadgeData']])
Z([3,'month'])
Z([a,[3,'badges-swiper-item '],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[[7],[3,'monthlyCurrent']]],[1,'actived'],[1,'']]])
Z(z[2])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'loading']],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'data']],[3,'length']],[1,0]]])
Z([[7],[3,'maskVisible']])
Z([3,'toBadgeDetail'])
Z([3,'closeIntro'])
Z([3,'查看详情'])
Z([[6],[[7],[3,'intro']],[3,'claim_time']])
Z([[6],[[7],[3,'intro']],[3,'stamp_desc']])
Z([[6],[[7],[3,'intro']],[3,'stamp_name']])
Z([[6],[[7],[3,'intro']],[3,'nickname']])
Z([[6],[[7],[3,'intro']],[3,'phone']])
Z([[7],[3,'showIntro']])
Z([[6],[[7],[3,'intro']],[3,'stamp_back_image']])
Z([[6],[[7],[3,'intro']],[3,'stamp_image']])
})(__WXML_GLOBAL__.ops_cached.$gwx19_5);return __WXML_GLOBAL__.ops_cached.$gwx19_5
}
function gz$gwx19_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_6)return __WXML_GLOBAL__.ops_cached.$gwx19_6
__WXML_GLOBAL__.ops_cached.$gwx19_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx19_6);return __WXML_GLOBAL__.ops_cached.$gwx19_6
}
function gz$gwx19_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_7)return __WXML_GLOBAL__.ops_cached.$gwx19_7
__WXML_GLOBAL__.ops_cached.$gwx19_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'doTask'])
Z([3,'small-btn'])
Z([[2,'||'],[[6],[[7],[3,'button']],[3,'disabled']],[[7],[3,'disabled']]])
})(__WXML_GLOBAL__.ops_cached.$gwx19_7);return __WXML_GLOBAL__.ops_cached.$gwx19_7
}
function gz$gwx19_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_8)return __WXML_GLOBAL__.ops_cached.$gwx19_8
__WXML_GLOBAL__.ops_cached.$gwx19_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,''])
Z([[6],[[7],[3,'detail']],[3,'stamp_image']])
Z([[6],[[7],[3,'detail']],[3,'stamp_title']])
Z([3,'poster'])
Z([3,'share'])
Z([[7],[3,'sharePath']])
Z([[7],[3,'userInfo']])
Z([3,'15'])
Z([3,'12'])
Z([3,'savePoster'])
Z([3,'share-btn'])
Z(z[8])
Z([3,'sharePage'])
Z(z[10])
Z(z[4])
Z([3,'primary'])
})(__WXML_GLOBAL__.ops_cached.$gwx19_8);return __WXML_GLOBAL__.ops_cached.$gwx19_8
}
function gz$gwx19_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_9)return __WXML_GLOBAL__.ops_cached.$gwx19_9
__WXML_GLOBAL__.ops_cached.$gwx19_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'斐乐成就徽章'])
Z([[7],[3,'detail']])
Z([3,'main'])
Z([3,'openShare'])
Z([3,'share-bubble'])
Z([3,'task-view'])
Z([[6],[[7],[3,'detail']],[3,'task_ext_config']])
Z([3,'index'])
Z([[7],[3,'item']])
Z(z[1])
Z([[8],'wxParseData',[[6],[[7],[3,'content']],[3,'nodes']]])
Z([3,'wxParse'])
Z([[6],[[7],[3,'btn']],[3,'action']])
Z([3,'submit-btn'])
Z([[6],[[7],[3,'btn']],[3,'disabled']])
Z([3,'primary'])
Z([3,'toBadgeIndex'])
Z([3,'closeIntro'])
Z([[6],[[7],[3,'intro']],[3,'button']])
Z([[6],[[7],[3,'intro']],[3,'desc']])
Z([[6],[[7],[3,'detail']],[3,'stamp_title']])
Z([[6],[[7],[3,'intro']],[3,'show']])
Z([[6],[[7],[3,'detail']],[3,'stamp_image']])
Z([[6],[[7],[3,'intro']],[3,'title']])
Z([3,'closeRule'])
Z(z[24])
Z([[6],[[7],[3,'rule']],[3,'button']])
Z([[6],[[7],[3,'detail']],[3,'task_rule']])
Z([[6],[[7],[3,'rule']],[3,'show']])
Z([[6],[[7],[3,'rule']],[3,'title']])
Z([[9],[[8],'icons',[[7],[3,'icons']]],[[8],'showShare',[[7],[3,'showShare']]]])
Z([3,'share'])
})(__WXML_GLOBAL__.ops_cached.$gwx19_9);return __WXML_GLOBAL__.ops_cached.$gwx19_9
}
function gz$gwx19_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_10)return __WXML_GLOBAL__.ops_cached.$gwx19_10
__WXML_GLOBAL__.ops_cached.$gwx19_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'斐乐成就徽章'])
Z([[7],[3,'tabActive']])
Z([3,'onTabsChange'])
Z([3,'#002A65'])
Z([3,'nav-tabs'])
Z([3,'tabs-warp'])
Z([1,true])
Z([3,'64'])
Z([[7],[3,'topH']])
Z(z[6])
Z(z[3])
Z([3,'#999'])
Z([3,'list'])
Z([3,'集徽章'])
Z([3,'toDetail'])
Z([3,'wall'])
Z([3,'我的徽章'])
Z([[6],[[7],[3,'isInit']],[3,'wall']])
})(__WXML_GLOBAL__.ops_cached.$gwx19_10);return __WXML_GLOBAL__.ops_cached.$gwx19_10
}
function gz$gwx19_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_11)return __WXML_GLOBAL__.ops_cached.$gwx19_11
__WXML_GLOBAL__.ops_cached.$gwx19_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'炫耀一下'])
Z([[6],[[7],[3,'stampInfo']],[3,'stamp_image']])
Z([[6],[[7],[3,'stampInfo']],[3,'stamp_name']])
Z([3,'poster'])
Z([3,'show'])
Z([[7],[3,'sharePath']])
Z([[7],[3,'userInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx19_11);return __WXML_GLOBAL__.ops_cached.$gwx19_11
}
function gz$gwx19_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_12)return __WXML_GLOBAL__.ops_cached.$gwx19_12
__WXML_GLOBAL__.ops_cached.$gwx19_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'我的全部徽章'])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'listData']],[3,'more']]],[[2,'==='],[[6],[[7],[3,'listData']],[3,'total']],[1,0]]])
Z([[6],[[7],[3,'listData']],[3,'loading']])
Z([3,'24px'])
Z([3,'closeIntro'])
Z(z[4])
Z([3,'toShare'])
Z([3,'我知道了'])
Z([[6],[[7],[3,'intro']],[3,'claim_time']])
Z([[6],[[7],[3,'intro']],[3,'stamp_desc']])
Z([[6],[[7],[3,'intro']],[3,'stamp_name']])
Z([[6],[[7],[3,'intro']],[3,'nickname']])
Z([[6],[[7],[3,'intro']],[3,'phone']])
Z([[6],[[7],[3,'intro']],[3,'show']])
Z([[6],[[7],[3,'intro']],[3,'stamp_back_image']])
Z([[6],[[7],[3,'intro']],[3,'stamp_image']])
})(__WXML_GLOBAL__.ops_cached.$gwx19_12);return __WXML_GLOBAL__.ops_cached.$gwx19_12
}
__WXML_GLOBAL__.ops_set.$gwx19=z;
__WXML_GLOBAL__.ops_init.$gwx19=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./packages/badge/components/badge-empty/badge-empty.wxml','./packages/badge/components/badge-intro-dialog/badge-intro-dialog.wxml','./packages/badge/components/badge-list/badge-list.wxml','/template/fail.wxml','./packages/badge/components/badge-poster/badge-poster.wxml','./packages/badge/components/badge-wall/badge-wall.wxml','./packages/badge/components/share-bubble/share-bubble.wxml','./packages/badge/components/task-item/task-item.wxml','./packages/badge/pages/details-share/index.wxml','./packages/badge/pages/details/index.wxml','/template/wxParse/wxParse.wxml','/template/share.wxml','./packages/badge/pages/index/index.wxml','./packages/badge/pages/my-badge-share/index.wxml','./packages/badge/pages/my-badge/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx19_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx19_2()
var xC=_mz(z,'van-dialog',['useSlot',-1,'customStyle',0,'show',1,'showConfirmButton',1,'title',2],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',4,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,5,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,6,e,s,gg)){cF.wxVkey=1
var aL=_mz(z,'view',['bind:tap',7,'class',1],[],e,s,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,9,e,s,gg)){tM.wxVkey=1
}
tM.wxXCkey=1
_(cF,aL)
}
var hG=_v()
_(oD,hG)
if(_oz(z,10,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(oD,oH)
if(_oz(z,11,e,s,gg)){oH.wxVkey=1
var eN=_mz(z,'share-bubble',['bind:tap',12,'class',1,'size',2],[],e,s,gg)
_(oH,eN)
}
var cI=_v()
_(oD,cI)
if(_oz(z,15,e,s,gg)){cI.wxVkey=1
}
var oJ=_v()
_(oD,oJ)
if(_oz(z,16,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(oD,lK)
if(_oz(z,17,e,s,gg)){lK.wxVkey=1
var bO=_mz(z,'van-button',['bind:click',18,'customClass',1],[],e,s,gg)
_(lK,bO)
}
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
oH.wxXCkey=1
oH.wxXCkey=3
cI.wxXCkey=1
oJ.wxXCkey=1
lK.wxXCkey=1
lK.wxXCkey=3
_(xC,oD)
_(r,xC)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx19_3()
var xQ=e_[x[2]].i
_ai(xQ,x[3],e_,x[2],1,1)
var oR=_v()
_(r,oR)
if(_oz(z,0,e,s,gg)){oR.wxVkey=1
var fS=_n('badge-empty')
_(oR,fS)
}
oR.wxXCkey=1
oR.wxXCkey=3
xQ.pop()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[x[3]],ic:[]}
d_[x[4]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx19_4()
var hU=_mz(z,'page-holder',['loadingText',0,'state',1],[],e,s,gg)
_(r,hU)
return r
}
e_[x[4]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx19_5()
var oX=_mz(z,'swiper',['bindanimationfinish',0,'bindtransition',1,'circular',1,'class',2,'duration',3,'current',4,'nextMargin',5,'previousMargin',6],[],e,s,gg)
oX.rawAttr={"model:current":"{{monthlyCurrent}}",};var lY=_v()
_(oX,lY)
var aZ=function(e2,t1,b3,gg){
var x5=_mz(z,'scroll-view',['class',10,'scrollY',1],[],e2,t1,gg)
var o6=_v()
_(x5,o6)
if(_oz(z,12,e2,t1,gg)){o6.wxVkey=1
}
else{o6.wxVkey=2
var f7=_n('badge-empty')
_(o6,f7)
}
o6.wxXCkey=1
o6.wxXCkey=3
_(b3,x5)
return b3
}
lY.wxXCkey=4
_2z(z,8,aZ,e,s,gg,lY,'item','index','month')
_(r,oX)
var cW=_v()
_(r,cW)
if(_oz(z,13,e,s,gg)){cW.wxVkey=1
}
var c8=_mz(z,'badge-intro-dialog',['bind:btnTap',14,'bind:close',1,'button',2,'claimTime',3,'desc',4,'name',5,'nickname',6,'phone',7,'show',8,'stampBackImage',9,'stampImage',10],[],e,s,gg)
_(r,c8)
cW.wxXCkey=1
return r
}
e_[x[5]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx19_6()
return r
}
e_[x[6]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx19_7()
var cAB=_mz(z,'van-button',['bind:click',0,'customClass',1,'disabled',1],[],e,s,gg)
_(r,cAB)
return r
}
e_[x[7]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx19_8()
var lCB=_n('navbar')
_rz(z,lCB,'title',0,e,s,gg)
_(r,lCB)
var aDB=_mz(z,'badge-poster',['badgeImage',1,'badgeTitle',1,'id',2,'mode',3,'path',4,'userInfo',5],[],e,s,gg)
_(r,aDB)
var tEB=_n('van-row')
_rz(z,tEB,'gutter',7,e,s,gg)
var eFB=_n('van-col')
_rz(z,eFB,'span',8,e,s,gg)
var bGB=_mz(z,'van-button',['block',-1,'round',-1,'bind:click',9,'customClass',1],[],e,s,gg)
_(eFB,bGB)
_(tEB,eFB)
var oHB=_n('van-col')
_rz(z,oHB,'span',11,e,s,gg)
var xIB=_mz(z,'van-button',['block',-1,'round',-1,'bind:click',12,'customClass',1,'openType',2,'type',3],[],e,s,gg)
_(oHB,xIB)
_(tEB,oHB)
_(r,tEB)
return r
}
e_[x[8]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx19_9()
var fKB=e_[x[9]].i
_ai(fKB,x[10],e_,x[9],1,1)
_ai(fKB,x[11],e_,x[9],2,2)
var hMB=_n('navbar')
_rz(z,hMB,'title',0,e,s,gg)
_(r,hMB)
var cLB=_v()
_(r,cLB)
if(_oz(z,1,e,s,gg)){cLB.wxVkey=1
var oNB=_n('view')
_rz(z,oNB,'class',2,e,s,gg)
var cOB=_mz(z,'share-bubble',['bind:tap',3,'class',1],[],e,s,gg)
_(oNB,cOB)
var oPB=_n('view')
_rz(z,oPB,'class',5,e,s,gg)
var lQB=_v()
_(oPB,lQB)
var aRB=function(eTB,tSB,bUB,gg){
var xWB=_mz(z,'task-item',['data',8,'detail',1],[],eTB,tSB,gg)
_(bUB,xWB)
return bUB
}
lQB.wxXCkey=4
_2z(z,6,aRB,e,s,gg,lQB,'item','index','index')
var oXB=_v()
_(oPB,oXB)
var fYB=_oz(z,11,e,s,gg)
var cZB=_gd(x[9],fYB,e_,d_)
if(cZB){
var h1B=_1z(z,10,e,s,gg) || {}
var cur_globalf=gg.f
oXB.wxXCkey=3
cZB(h1B,h1B,oXB,gg)
gg.f=cur_globalf
}
else _w(fYB,x[9],4,1355)
_(oNB,oPB)
_(cLB,oNB)
}
var o2B=_n('footer-bar')
var c3B=_mz(z,'van-button',['block',-1,'square',-1,'bind:click',12,'customClass',1,'disabled',2,'type',3],[],e,s,gg)
_(o2B,c3B)
_(r,o2B)
var o4B=_mz(z,'badge-intro-dialog',['bind:btnTap',16,'bind:close',1,'button',2,'desc',3,'name',4,'show',5,'stampImage',6,'title',7],[],e,s,gg)
_(r,o4B)
var l5B=_mz(z,'badge-intro-dialog',['bind:btnTap',24,'bind:close',1,'button',2,'desc',3,'show',4,'title',5],[],e,s,gg)
_(r,l5B)
var a6B=_v()
_(r,a6B)
var t7B=_oz(z,31,e,s,gg)
var e8B=_gd(x[9],t7B,e_,d_)
if(e8B){
var b9B=_1z(z,30,e,s,gg) || {}
var cur_globalf=gg.f
a6B.wxXCkey=3
e8B(b9B,b9B,a6B,gg)
gg.f=cur_globalf
}
else _w(t7B,x[9],9,14)
cLB.wxXCkey=1
cLB.wxXCkey=3
fKB.pop()
fKB.pop()
return r
}
e_[x[9]]={f:m8,j:[],i:[],ti:[x[10],x[11]],ic:[]}
d_[x[12]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx19_10()
var xAC=_n('navbar')
_rz(z,xAC,'title',0,e,s,gg)
_(r,xAC)
var oBC=_mz(z,'van-tabs',['active',1,'bind:change',1,'color',2,'customClass',3,'id',4,'lazyRender',5,'lineWidth',6,'offsetTop',7,'sticky',8,'titleActiveColor',9,'titleInactiveColor',10],[],e,s,gg)
var fCC=_mz(z,'van-tab',['name',12,'title',1],[],e,s,gg)
var cDC=_n('badge-list')
_rz(z,cDC,'bind:itemTap',14,e,s,gg)
_(fCC,cDC)
_(oBC,fCC)
var hEC=_mz(z,'van-tab',['name',15,'title',1],[],e,s,gg)
var oFC=_v()
_(hEC,oFC)
if(_oz(z,17,e,s,gg)){oFC.wxVkey=1
var cGC=_n('badge-wall')
_(oFC,cGC)
}
oFC.wxXCkey=1
oFC.wxXCkey=3
_(oBC,hEC)
_(r,oBC)
return r
}
e_[x[12]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx19_11()
var lIC=_n('navbar')
_rz(z,lIC,'title',0,e,s,gg)
_(r,lIC)
var aJC=_mz(z,'badge-poster',['badgeImage',1,'badgeTitle',1,'id',2,'mode',3,'path',4,'userInfo',5],[],e,s,gg)
_(r,aJC)
return r
}
e_[x[13]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx19_12()
var bMC=_n('navbar')
_rz(z,bMC,'title',0,e,s,gg)
_(r,bMC)
var eLC=_v()
_(r,eLC)
if(_oz(z,1,e,s,gg)){eLC.wxVkey=1
var oNC=_n('badge-empty')
_(eLC,oNC)
}
else{eLC.wxVkey=2
var xOC=_v()
_(eLC,xOC)
if(_oz(z,2,e,s,gg)){xOC.wxVkey=1
var oPC=_n('van-loading')
_rz(z,oPC,'size',3,e,s,gg)
_(xOC,oPC)
}
xOC.wxXCkey=1
xOC.wxXCkey=3
}
var fQC=_mz(z,'badge-intro-dialog',['bind:btnTap',4,'bind:close',1,'bind:share',2,'button',3,'claimTime',4,'desc',5,'name',6,'nickname',7,'phone',8,'show',9,'stampBackImage',10,'stampImage',11],[],e,s,gg)
_(r,fQC)
eLC.wxXCkey=1
eLC.wxXCkey=3
eLC.wxXCkey=3
return r
}
e_[x[14]]={f:m11,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['packages/badge/components/badge-empty/badge-empty.json'] = {"component":true,"usingComponents":{"van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/badge/components/badge-empty/badge-empty.wxml'] = [$gwx19, './packages/badge/components/badge-empty/badge-empty.wxml'];else __wxAppCode__['packages/badge/components/badge-empty/badge-empty.wxml'] = $gwx19( './packages/badge/components/badge-empty/badge-empty.wxml' );
		__wxAppCode__['packages/badge/components/badge-intro-dialog/badge-intro-dialog.json'] = {"component":true,"usingComponents":{"share-bubble":"../share-bubble/share-bubble","van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/badge/components/badge-intro-dialog/badge-intro-dialog.wxml'] = [$gwx19, './packages/badge/components/badge-intro-dialog/badge-intro-dialog.wxml'];else __wxAppCode__['packages/badge/components/badge-intro-dialog/badge-intro-dialog.wxml'] = $gwx19( './packages/badge/components/badge-intro-dialog/badge-intro-dialog.wxml' );
		__wxAppCode__['packages/badge/components/badge-list/badge-list.json'] = {"component":true,"usingComponents":{"badge-empty":"../badge-empty/badge-empty","van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/badge/components/badge-list/badge-list.wxml'] = [$gwx19, './packages/badge/components/badge-list/badge-list.wxml'];else __wxAppCode__['packages/badge/components/badge-list/badge-list.wxml'] = $gwx19( './packages/badge/components/badge-list/badge-list.wxml' );
		__wxAppCode__['packages/badge/components/badge-poster/badge-poster.json'] = {"component":true,"usingComponents":{"van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/badge/components/badge-poster/badge-poster.wxml'] = [$gwx19, './packages/badge/components/badge-poster/badge-poster.wxml'];else __wxAppCode__['packages/badge/components/badge-poster/badge-poster.wxml'] = $gwx19( './packages/badge/components/badge-poster/badge-poster.wxml' );
		__wxAppCode__['packages/badge/components/badge-wall/badge-wall.json'] = {"component":true,"usingComponents":{"badge-intro-dialog":"../badge-intro-dialog/badge-intro-dialog","badge-empty":"../badge-empty/badge-empty","van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/badge/components/badge-wall/badge-wall.wxml'] = [$gwx19, './packages/badge/components/badge-wall/badge-wall.wxml'];else __wxAppCode__['packages/badge/components/badge-wall/badge-wall.wxml'] = $gwx19( './packages/badge/components/badge-wall/badge-wall.wxml' );
		__wxAppCode__['packages/badge/components/share-bubble/share-bubble.json'] = {"component":true,"usingComponents":{"van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/badge/components/share-bubble/share-bubble.wxml'] = [$gwx19, './packages/badge/components/share-bubble/share-bubble.wxml'];else __wxAppCode__['packages/badge/components/share-bubble/share-bubble.wxml'] = $gwx19( './packages/badge/components/share-bubble/share-bubble.wxml' );
		__wxAppCode__['packages/badge/components/task-item/task-item.json'] = {"component":true,"usingComponents":{"van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/badge/components/task-item/task-item.wxml'] = [$gwx19, './packages/badge/components/task-item/task-item.wxml'];else __wxAppCode__['packages/badge/components/task-item/task-item.wxml'] = $gwx19( './packages/badge/components/task-item/task-item.wxml' );
		__wxAppCode__['packages/badge/pages/details-share/index.json'] = {"navigationBarTitleText":"斐乐成就徽章","usingComponents":{"badge-poster":"../../components/badge-poster/badge-poster","van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/badge/pages/details-share/index.wxml'] = [$gwx19, './packages/badge/pages/details-share/index.wxml'];else __wxAppCode__['packages/badge/pages/details-share/index.wxml'] = $gwx19( './packages/badge/pages/details-share/index.wxml' );
		__wxAppCode__['packages/badge/pages/details/index.json'] = {"navigationBarTitleText":"斐乐成就徽章","usingComponents":{"share-bubble":"../../components/share-bubble/share-bubble","task-item":"../../components/task-item/task-item","badge-intro-dialog":"../../components/badge-intro-dialog/badge-intro-dialog","van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/badge/pages/details/index.wxml'] = [$gwx19, './packages/badge/pages/details/index.wxml'];else __wxAppCode__['packages/badge/pages/details/index.wxml'] = $gwx19( './packages/badge/pages/details/index.wxml' );
		__wxAppCode__['packages/badge/pages/index/index.json'] = {"navigationBarTitleText":"斐乐成就徽章","usingComponents":{"badge-list":"../../components/badge-list/badge-list","badge-wall":"../../components/badge-wall/badge-wall","van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/badge/pages/index/index.wxml'] = [$gwx19, './packages/badge/pages/index/index.wxml'];else __wxAppCode__['packages/badge/pages/index/index.wxml'] = $gwx19( './packages/badge/pages/index/index.wxml' );
		__wxAppCode__['packages/badge/pages/my-badge-share/index.json'] = {"navigationBarTitleText":"炫耀我的徽章","usingComponents":{"badge-poster":"../../components/badge-poster/badge-poster","van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/badge/pages/my-badge-share/index.wxml'] = [$gwx19, './packages/badge/pages/my-badge-share/index.wxml'];else __wxAppCode__['packages/badge/pages/my-badge-share/index.wxml'] = $gwx19( './packages/badge/pages/my-badge-share/index.wxml' );
		__wxAppCode__['packages/badge/pages/my-badge/index.json'] = {"navigationBarTitleText":"我的全部徽章","usingComponents":{"badge-intro-dialog":"../../components/badge-intro-dialog/badge-intro-dialog","badge-empty":"../../components/badge-empty/badge-empty","van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/badge/pages/my-badge/index.wxml'] = [$gwx19, './packages/badge/pages/my-badge/index.wxml'];else __wxAppCode__['packages/badge/pages/my-badge/index.wxml'] = $gwx19( './packages/badge/pages/my-badge/index.wxml' );
	
	define("packages/badge/subpackage_common.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[8203],{2627:(t,a)=>{Object.defineProperty(a,"__esModule",{value:!0}),a.LIST_THIS_MONTH_STAMP=a.LIST_STAMP_BY_MONTH=a.LIST_STAMP=a.GET_WXACODE=a.GET_STAMP_INFO=a.GET_MY_STAMP_TOTAL=a.GET_MY_STAMP_LIST=a.ENROLL_STAMP=a.DETAIL_STAMP=void 0,a.LIST_STAMP="/gatepath/wechat.fission.stamp.getStampList",a.LIST_THIS_MONTH_STAMP="/gatepath/wechat.fission.stamp.getThisMonthStampList",a.LIST_STAMP_BY_MONTH="/gatepath/wechat.fission.stamp.getMyStampListByMonth",a.DETAIL_STAMP="/gatepath/wechat.fission.stamp.getStampInfo",a.ENROLL_STAMP="/gatepath/wechat.fission.stamp.enrollStamp",a.GET_WXACODE="/gatepath/wechat.notify.Qrcode.getWxacodeForFilaShopBase64",a.GET_MY_STAMP_LIST="/gatepath/wechat.fission.stamp.getMyStampList",a.GET_MY_STAMP_TOTAL="/gatepath/wechat.fission.stamp.getMyTotalStampStat",a.GET_STAMP_INFO="/gatepath/wechat.fission.stamp.getStampInfo"}}]);
//# sourceMappingURL=subpackage_common.js.map 
 			}); 
		__wxRoute = 'packages/badge/components/badge-empty/badge-empty';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/badge/components/badge-empty/badge-empty.js';	define("packages/badge/components/badge-empty/badge-empty.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[6139],{63654:(e,s,a)=>{"use strict";a(46003);var b=a(16786);Component({data:{emptyImage:b}})},46003:(e,s,a)=>{"use strict";a.r(s)},16786:(e,s,a)=>{e.exports=a.p+"assets/empty.dfbcbb5a5c0426e6606559cb600b83b8.png"}},e=>{e(e.s=63654)}]);
//# sourceMappingURL=badge-empty.js.map 
 			}); 	require("packages/badge/components/badge-empty/badge-empty.js");
 		__wxRoute = 'packages/badge/components/badge-intro-dialog/badge-intro-dialog';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/badge/components/badge-intro-dialog/badge-intro-dialog.js';	define("packages/badge/components/badge-intro-dialog/badge-intro-dialog.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[6181],{81324:(t,e,a)=>{a(53556);var i=a(41038);Component({properties:{show:{type:Boolean},title:{type:String},stampImage:{type:String},stampBackImage:{type:String},name:{type:String},desc:{type:String},share:{type:Boolean},button:{type:String},claimTime:{type:Number},nickname:{type:String},phone:{type:String}},data:{overturn:!1,claimTimeDisplay:"",claimNameDisplay:""},observers:{show:function(){this.setData({overturn:!1})},claimTime:function(t){t&&"number"==typeof t&&this.setData({claimTimeDisplay:i(1e3*t).format("YYYY-MM-DD")})},"nickname,phone":function(t,e){var a=t||function(t){if(!t)return"";var e=t.split("");return e.splice(3,4,"*","*","*","*"),e.join("")}(e);this.setData({claimNameDisplay:a})}},methods:{imageTap:function(){this.data.stampBackImage&&this.setData({overturn:!this.data.overturn})},shareTap:function(){this.triggerEvent("share")},btnClick:function(){this.triggerEvent("btnTap")},close:function(){this.triggerEvent("close")}}})},53556:(t,e,a)=>{a.r(e)}},t=>{t.O(0,[1216],(()=>(81324,t(t.s=81324)))),t.O()}]);
//# sourceMappingURL=badge-intro-dialog.js.map 
 			}); 	require("packages/badge/components/badge-intro-dialog/badge-intro-dialog.js");
 		__wxRoute = 'packages/badge/components/badge-list/badge-list';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/badge/components/badge-list/badge-list.js';	define("packages/badge/components/badge-list/badge-list.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[1411],{20305:(t,e,r)=>{var a=r(19193),n=a(r(98896)),o=a(r(80843)),c=a(r(40516));function s(t,e){var r=Object.keys(t);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(t);e&&(a=a.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),r.push.apply(r,a)}return r}function i(t){for(var e=1;e<arguments.length;e++){var r=null!=arguments[e]?arguments[e]:{};e%2?s(Object(r),!0).forEach((function(e){(0,o.default)(t,e,r[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(r)):s(Object(r)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(r,e))}))}return t}r(16927);var u=r(34282).post,p=r(2627).LIST_STAMP,f=r(41038);Component({data:{list:[],empty:!1,showPage:!0},created:function(){this.getData()},methods:{getData:function(){var t=this;return(0,c.default)(n.default.mark((function e(){var r,a,o,c,s;return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,u({url:p,data:{typeId:1,page:1},loading:!0,errorTip:!0});case 2:r=e.sent,a=r.data,o=a.status,c=a.data,1===o&&(s=c.data.map((function(t){return i(i({},t),{},{start_time:f(1e3*t.start_time).format("MM月DD日"),end_time:f(1e3*t.end_time).format("MM月DD日")})})),t.setData({list:s,empty:0===s.length}));case 7:case"end":return e.stop()}}),e)})))()},handleItemTap:function(t){var e,r=null===(e=t.currentTarget.dataset)||void 0===e?void 0:e.item;this.triggerEvent("itemTap",r)}}})},16927:(t,e,r)=>{r.r(e)}},t=>{t.O(0,[1216,9351,8203],(()=>(20305,t(t.s=20305)))),t.O()}]);
//# sourceMappingURL=badge-list.js.map 
 			}); 	require("packages/badge/components/badge-list/badge-list.js");
 		__wxRoute = 'packages/badge/components/badge-poster/badge-poster';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/badge/components/badge-poster/badge-poster.js';	define("packages/badge/components/badge-poster/badge-poster.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[1919],{61683:(e,t,a)=>{"use strict";var r=a(19193),n=r(a(98896)),s=r(a(20738)),i=r(a(40516));a(68564);var c=a(2627).GET_WXACODE,o=a(36565).Base64,u=a(34282).post,l=a(89240),f=a(48986),d=f.getCanvas,g=f.openLocalImg,p=f.openOnlineImg,h=f.drawImage,m=f.drawCircleImage,x=f.drawTexts,b=f.drawText,v=getApp().globalData.icons,w=wx.getAccountInfoSync().miniProgram.envVersion,I=658,k=844;Component({properties:{mode:{type:String},badgeTitle:{type:String},badgeImage:{type:String},path:{type:String},userInfo:{type:Object}},data:{imageUrl:"",codeUrl:"",state:"loading"},observers:{"mode,badgeTitle,badgeImage,userInfo,codeUrl":function(){this.createPoster()},path:function(e){this.getWxacode(e)}},canvas:null,lifetimes:{ready:function(){var e=this;return(0,i.default)(n.default.mark((function t(){var a;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,d(e,"#poster-canvas");case 2:(a=t.sent).width=I,a.height=k,e.canvas=a,e.createPoster();case 7:case"end":return t.stop()}}),t)})))()}},methods:{getWxacode:function(e){var t=this;return(0,i.default)(n.default.mark((function a(){var r,i,l,f,d,g,p,h;return n.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(e){a.next=3;break}return t.setData({codeUrl:""}),a.abrupt("return");case 3:return r=e.split("?"),i=(0,s.default)(r,2),l=i[0],f=i[1],a.next=7,u({url:c,data:{path:o.encode(l),scene:f&&o.encode(f),is_develop:"release"===w?0:1,check_path:"release"===w?1:0},errorTip:!0});case 7:d=a.sent,g=d.data,p=g.status,h=g.data,1===p&&t.setData({codeUrl:h});case 12:case"end":return a.stop()}}),a)})))()},createPoster:function(){var e=this;return(0,i.default)(n.default.mark((function t(){var a,r,i,c,o,u,f,d,w,y,T,P,S,U,C,_,D,A,O,W,z,F;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a=e.canvas){t.next=3;break}return t.abrupt("return");case 3:if(r=e.data,i=r.userInfo,c=r.mode,o=r.badgeTitle,u=r.badgeImage,f=r.codeUrl,i&&u&&f){t.next=6;break}return t.abrupt("return");case 6:return t.next=8,Promise.all([p(a,l),g(a,"/images/logo_blue.png"),i.head_img?p(a,i.head_img):g(a,v.avatarDefault),p(a,u),p(a,f)]);case 8:return d=t.sent,w=(0,s.default)(d,5),y=w[0],T=w[1],P=w[2],S=w[3],U=w[4],(C=a.getContext("2d")).fillStyle="#fff",C.fillRect(0,0,I,k),h(C,y,0,0,658,362),(_=C.createLinearGradient(0,152,0,460)).addColorStop(0,"#ffffff00"),_.addColorStop(1,"#ffffffff"),C.fillStyle=_,C.fillRect(0,152,658,298),["share","help"].includes(c)&&(h(C,T,270,80,120,60),D=i.name,A=i.customer_name,m(C,P,40,700,100),O="".concat(D||A," 邀请您"),W="来 FILA KIDS ".concat("share"===c?"收集徽章":"参加助力"),b(C,{text:O,color:"#000000",size:18,weight:500,x:160,y:720,lineHeight:30,baseline:"top"}),b(C,{text:W,color:"#666666",size:20,weight:500,x:160,y:754,lineHeight:30,baseline:"top"})),h(C,S,158,182,340,340),x(C,[o],{color:"#002965",weight:600,size:42,align:"center",x:329,y:542,maxWidth:578,baseline:"top"}),h(C,U,494,682,124,124),t.next=30,wx.canvasToTempFilePath({canvas:a,width:I,height:k,destWidth:I,destHeight:k});case 30:z=t.sent,F=z.tempFilePath,e.setData({imageUrl:F,state:"success"});case 33:case"end":return t.stop()}}),t)})))()},save:function(){var e=this;return(0,i.default)(n.default.mark((function t(){return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e.data.imageUrl){t.next=2;break}return t.abrupt("return");case 2:return t.next=4,wx.saveImageToPhotosAlbum({filePath:e.data.imageUrl});case 4:wx.showToast({title:"保存成功",icon:"success"});case 5:case"end":return t.stop()}}),t)})))()},getImagePath:function(){return this.data.imageUrl}}})},68564:(e,t,a)=>{"use strict";a.r(t)},89240:(e,t,a)=>{e.exports=a.p+"assets/image-bg.f49a604559642ab2e11e4d4c3c763e2c.png"}},e=>{e.O(0,[1216,9351,8203],(()=>(61683,e(e.s=61683)))),e.O()}]);
//# sourceMappingURL=badge-poster.js.map 
 			}); 	require("packages/badge/components/badge-poster/badge-poster.js");
 		__wxRoute = 'packages/badge/components/badge-wall/badge-wall';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/badge/components/badge-wall/badge-wall.js';	define("packages/badge/components/badge-wall/badge-wall.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[6782],{90973:(t,a,n)=>{var e=n(19193),o=e(n(98896)),r=e(n(80843)),i=e(n(40516));n(97859);var s=n(34282).post,h=n(2627),u=h.LIST_THIS_MONTH_STAMP,l=h.LIST_STAMP_BY_MONTH,d=n(41038),c=n(83221);Component({data:{thisMonthBadgeList:[],thisMonthCurrent:0,monthlyBadgeData:[],monthlyDataMap:{},monthlyCurrent:0,maskVisible:!1,intro:null,showIntro:!1},ready:function(){this.init()},methods:{init:function(){this.getThisMonthData(),this.initMonthlyData()},getThisMonthData:function(){var t=this;return(0,i.default)(o.default.mark((function a(){var n,e,r,i;return o.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.next=2,s({url:u});case 2:n=a.sent,e=n.data,r=e.status,i=e.data,1===r&&t.setData({thisMonthBadgeList:i});case 7:case"end":return a.stop()}}),a)})))()},onTransition:function(){this.setData({maskVisible:!0})},initMonthlyData:function(){for(var t=this.data,a=t.monthlyCurrent,n=t.monthlyBadgeData,e=t.monthlyDataMap,o=n[a]?d(n[a].month):d(),i=Math.floor(3.5),s=d().year(),h=[],u=0;u<9;u++){var l=o.add(u-i,"month");h.push(l)}h=function(t,a){for(var n=0;n<a;n++)t.push(t.shift());return t}(h,i+9-a);for(var f,m=h.map((function(t){return{year:t.year(),month:t.format("YYYY-MM"),label:t.locale(c).format("MMM")+" "+t.format("MMM")}})),M=(8,[0===(f=a)?8:f-1,f,8===f?0:f+1]),p=0;p<m.length;p++){var g,D=m[p];e[D.month]?D.data=e[D.month]:(D.loading=!0,M.includes(p)&&this.getMonthData(D.month)),this.setData((g={currYear:s},(0,r.default)(g,"monthlyBadgeData[".concat(p,"]"),D),(0,r.default)(g,"maskVisible",!1),g))}},getMonthData:function(t){var a=this;return(0,i.default)(o.default.mark((function n(){var e,i,h,u,d;return o.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.next=2,s({url:l,data:{month:t,version:2.5}});case 2:if(i=n.sent,h=i.data.data,u=h.stamp_list||[],!((d=a.data.monthlyBadgeData.findIndex((function(a){return a.month===t})))<0)){n.next=8;break}return n.abrupt("return");case 8:a.setData((e={},(0,r.default)(e,"monthlyBadgeData[".concat(d,"].data"),u),(0,r.default)(e,"monthlyBadgeData[".concat(d,"].loading"),!1),(0,r.default)(e,"monthlyDataMap.".concat(t),u),e));case 9:case"end":return n.stop()}}),n)})))()},handleMonthItemTap:function(t){var a,n=null===(a=t.currentTarget.dataset)||void 0===a?void 0:a.item;1===n.has_claimed&&this.setData({showIntro:!0,intro:n})},closeIntro:function(){this.setData({showIntro:!1})},toBadgeDetail:function(){wx.navigateTo({url:"/packages/badge/pages/details/index?id="+this.data.intro.id_stamp})}}})},97859:(t,a,n)=>{n.r(a)}},t=>{t.O(0,[1216,9351,8203],(()=>(90973,t(t.s=90973)))),t.O()}]);
//# sourceMappingURL=badge-wall.js.map 
 			}); 	require("packages/badge/components/badge-wall/badge-wall.js");
 		__wxRoute = 'packages/badge/components/share-bubble/share-bubble';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/badge/components/share-bubble/share-bubble.js';	define("packages/badge/components/share-bubble/share-bubble.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[7876],{48875:(e,a,s)=>{s(45361),Component({properties:{size:{type:String,value:"normal"}},data:{shareIcon:s(88774)}})},45361:(e,a,s)=>{s.r(a)}},e=>{e.O(0,[9351],(()=>(48875,e(e.s=48875)))),e.O()}]);
//# sourceMappingURL=share-bubble.js.map 
 			}); 	require("packages/badge/components/share-bubble/share-bubble.js");
 		__wxRoute = 'packages/badge/components/task-item/task-item';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/badge/components/task-item/task-item.js';	define("packages/badge/components/task-item/task-item.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[8561],{33050:(t,e,a)=>{var n=a(19193),r=n(a(98896)),s=n(a(40516));a(98271);var o=a(23939).checkAndToRegistered,i=a(59593).jumpByUrl,u=getApp();Component({properties:{data:{type:Object},detail:{type:Object}},data:{item:null,button:null,disabled:!1},observers:{data:function(t){var e,a,n;"join_event"==t.task_type&&(e=(null===(n=t.user_enroll_detail)||void 0===n?void 0:n.done_status)||"去报名",a=!!t.user_enroll_detail),this.setData({item:t,button:{text:e,disabled:a}})},detail:function(t){this.setData({disabled:![3,4].includes(t.main_button_status)})}},methods:{doTask:function(){var t=this;return(0,s.default)(r.default.mark((function e(){var a,n,s,l,c,d;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,o();case 2:if(e.sent){e.next=4;break}return e.abrupt("return");case 4:if(a=t.data,n=a.item,s=a.button,l=a.disabled,c=t.properties.detail,!s.disabled&&!l){e.next=8;break}return e.abrupt("return");case 8:if(3!==c.main_button_status){e.next=11;break}return wx.showToast({title:"请先报名哦~",icon:"none",duration:2e3}),e.abrupt("return");case 11:d=n.page_path,console.log("🚀 ~ doTask ~ url:",d),u.globalData.task_stamp_id=c.id,i(d);case 15:case"end":return e.stop()}}),e)})))()}}})},59593:(t,e,a)=>{var n=a(19193),r=n(a(98896)),s=n(a(40516)),o=a(16260).defaultTabBar,i="/gatepath/wechat.fission.stamp.doneStampTask";function u(t){var e=!1;for(var a in o)if(0===t.indexOf(o[a].pagePath)){e=!0;break}return e}function l(){return(l=(0,s.default)(r.default.mark((function t(e,a,n){return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:console.log("🚀 ~ file: stampTask.js:21 ~ getdoneStampTask ~ params, type:",a,n),e.wxRequest({url:i,data:a,success:function(t){if(1===t.data.status&&t.data.data){var r=t.data;if(1==n&&wx.showModal({title:"提示",content:"观看任务完成",confirmText:"继续任务",confirmColor:"#576B95",cancelText:"关闭",cancelColor:"#aaaaaa",success:function(t){if(t.confirm)if(a.path){var n;"view_video"==a.task_type&&(n=1),"join_event"==a.task_type&&(n=2),wx.setStorageSync("communityActive",n),wx.switchTab({url:a.path})}else{var r=e.globalData.badgeDetailPath;wx.navigateTo({url:r})}}}),"continuous_login_fusion"==a.task_type){var s=new Date;wx.setStorage({key:"pastTime",data:s})}return r}wx.showToast({title:t.msg,icon:"none",duration:2e3})}});case 2:case"end":return t.stop()}}),t)})))).apply(this,arguments)}t.exports={getdoneStampTask:function(t,e,a){return l.apply(this,arguments)},jumpByUrl:function(t){u(t)?wx.switchTab({url:t}):wx.navigateTo({url:t})},isSwitchUrl:u}},98271:(t,e,a)=>{a.r(e)}},t=>{t.O(0,[1216,9351],(()=>(33050,t(t.s=33050)))),t.O()}]);
//# sourceMappingURL=task-item.js.map 
 			}); 	require("packages/badge/components/task-item/task-item.js");
 		__wxRoute = 'packages/badge/pages/index/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/badge/pages/index/index.js';	define("packages/badge/pages/index/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[3102],{92305:(a,t,e)=>{"use strict";var i=e(19193)(e(80843));e(68479);var s=getApp().globalData.topH,n=e(66939);Page({data:{tabActive:"list",topH:s,isInit:{list:!0,wall:!1},myBadgeIcon:n},onLoad:function(a){var t=a.tab;t&&this.setData({tabActive:t})},onTabsChange:function(a){var t=a.detail.name;this.data.isInit[t]||this.setData((0,i.default)({},"isInit.".concat(t),!0))},toDetail:function(a){if(a.detail){var t=a.detail.id;wx.navigateTo({url:"/packages/badge/pages/details/index?id=".concat(t)})}},toMyBadge:function(){wx.navigateTo({url:"/packages/badge/pages/my-badge/index"})}})},68479:(a,t,e)=>{"use strict";e.r(t)},66939:(a,t,e)=>{a.exports=e.p+"assets/my-badge.95d69e01fe9d7cbb089d2a95f32c4175.png"}},a=>{a.O(0,[1216],(()=>(92305,a(a.s=92305)))),a.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("packages/badge/pages/index/index.js");
 		__wxRoute = 'packages/badge/pages/details/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/badge/pages/details/index.js';	define("packages/badge/pages/details/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[8953],{58485:(t,e,a)=>{var n=a(19193),s=n(a(98896)),i=n(a(40516));a(24870);var r=getApp(),o=r.globalData,d=o.topH,l=o.icons,u=a(34282).post,c=a(2627),p=c.DETAIL_STAMP,h=c.ENROLL_STAMP,f=a(41038),g=a(23939),b=g.setShareAppMessage,x=g.checkAndToRegistered,m=a(12328),_={1:"粉丝",2:"用户",3:"优雅蓝",4:"时尚红",5:"尊享铂",6:"璀璨黑"},w={1:{disabled:!0,text:"不符合报名条件"},2:{disabled:!0,text:"名额已满"},3:{disabled:!1,text:"立即报名",action:"toEnrollDetail"},4:{disabled:!0,text:"您已报名,完成任务领徽章"},5:{disabled:!1,text:"点击领取徽章",action:"toReceive"},6:{disabled:!0,text:"您已获得此徽章"},7:{disabled:!0,text:"该徽章已被领完"},8:{disabled:!0,text:"领取时间已结束"},9:{disabled:!0,text:"领取时间未开始"},10:{disabled:!0,text:"活动已结束"},11:{disabled:!0,text:"活动未开始"}};Page({data:{topH:d,icons:l,detail:null,btn:null,intro:{show:!1,title:"您已领取该徽章",desc:"去看看其他徽章吧",button:"立即前往"},rule:{show:!1,title:"活动规则",button:"我知道了"},showShare:!1},id:"",onLoad:function(t){var e;if(this.id=t.id,(null===(e=t.scene)||void 0===e?void 0:e.length)>0){var a=decodeURIComponent(t.scene);a=decodeURIComponent(a).split("&");var n={};for(var s in a){var i=a[s].split("=");i.length>0&&i[0]&&(n[i[0]]=i[1]||null)}this.id=n.id}this.getData()},getData:function(){var t=this;return(0,i.default)(s.default.mark((function e(){var a,n,i,r,o;return s.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,u({url:p,data:{id:t.id},loading:!0,errorTip:!0});case 2:if(a=e.sent,n=a.data,i=n.status,r=n.data,1===i){e.next=8;break}return e.abrupt("return");case 8:r.range_user&&(o=r.range_user.split(","),r.grade=o.map((function(t){return _[t]})).join("、")),r.start_time_display=f(1e3*r.start_time).format("M月D日"),r.end_time_display=f(1e3*r.end_time).format("M月D日"),t.setData({detail:r,btn:w[r.main_button_status],"intro.show":6===r.main_button_status&&"1"===r.claim_windows}),m.wxParse("content","html",r.stamp_detail,t,0);case 13:case"end":return e.stop()}}),e)})))()},toEnrollDetail:function(){var t=this;return(0,i.default)(s.default.mark((function e(){return s.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,x();case 2:if(e.sent){e.next=4;break}return e.abrupt("return");case 4:return e.next=6,u({url:h,data:{id:t.id},loading:!0,errorTip:!0});case 6:1===e.sent.data.status&&(wx.showToast({title:"报名成功！赶紧去做任务吧",icon:"none",duration:2e3}),setTimeout((function(){return t.getData()}),2e3));case 9:case"end":return e.stop()}}),e)})))()},closeIntro:function(){this.setData({"intro.show":!1})},toBadgeIndex:function(){wx.redirectTo({url:"/packages/badge/pages/index/index"})},openRule:function(){this.setData({"rule.show":!0})},closeRule:function(){this.setData({"rule.show":!1})},openShare:function(){wx.navigateTo({url:"/packages/badge/pages/details-share/index?id="+this.id})},setSharepMessage:function(t){var e=this.data.detail,a="/packages/badge/pages/details/index?id=".concat(e.id),n={title:e.stamp_share_title||e.stamp_title,imageUrl:e.stamp_image,path:a};return b(n,r,t)},onShareAppMessage:function(){return this.setSharepMessage()},onShareTimeline:function(){return this.setSharepMessage(!0)}})},24870:(t,e,a)=>{a.r(e)}},t=>{t.O(0,[1216,9351,8203],(()=>(58485,t(t.s=58485)))),t.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("packages/badge/pages/details/index.js");
 		__wxRoute = 'packages/badge/pages/details-share/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/badge/pages/details-share/index.js';	define("packages/badge/pages/details-share/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[1536],{93153:(e,a,t)=>{var r=t(19193),s=r(t(98896)),n=r(t(40516));t(87953);var i=getApp(),u=i.globalData.GET_USERINFO_URL,o=t(34282).post,d=t(2627).DETAIL_STAMP,p=t(23939).setShareAppMessage;Page({data:{detail:null,sharePath:"",userInfo:null},id:"",onLoad:function(e){this.id=e.id,this.getData(),this.getUserInfo()},getData:function(){var e=this;return(0,n.default)(s.default.mark((function a(){var t,r,n,i;return s.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.next=2,o({url:d,data:{id:e.id},loading:!0,errorTip:!0});case 2:if(t=a.sent,r=t.data,n=r.status,i=r.data,1===n){a.next=8;break}return a.abrupt("return");case 8:e.setData({detail:i,sharePath:"packages/badge/pages/details/index?id="+e.id});case 9:case"end":return a.stop()}}),a)})))()},getUserInfo:function(){var e=this;return(0,n.default)(s.default.mark((function a(){var t,r,n,i;return s.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.next=2,o({url:u,loading:!0,errorTip:!0});case 2:if(t=a.sent,r=t.data,n=r.status,i=r.data,1===n){a.next=8;break}return a.abrupt("return");case 8:e.setData({userInfo:i.user_info});case 9:case"end":return a.stop()}}),a)})))()},savePoster:function(){this.selectComponent("#poster").save()},sharePage:function(){wx.showShareMenu({})},setSharepMessage:function(e){var a=this.data.detail,t="/packages/badge/pages/details/index?id=".concat(a.id),r={title:a.stamp_share_title||a.stamp_title,imageUrl:a.stamp_image,path:t};return p(r,i,e)},onShareAppMessage:function(){return this.setSharepMessage()},onShareTimeline:function(){return this.setSharepMessage(!0)}})},87953:(e,a,t)=>{t.r(a)}},e=>{e.O(0,[1216,9351,8203],(()=>(93153,e(e.s=93153)))),e.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("packages/badge/pages/details-share/index.js");
 		__wxRoute = 'packages/badge/pages/my-badge/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/badge/pages/my-badge/index.js';	define("packages/badge/pages/my-badge/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[8648],{81172:(t,a,e)=>{var r=e(19193),n=r(e(98896)),i=r(e(80843)),s=r(e(40516));function o(t,a){var e=Object.keys(t);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(t);a&&(r=r.filter((function(a){return Object.getOwnPropertyDescriptor(t,a).enumerable}))),e.push.apply(e,r)}return e}function c(t){for(var a=1;a<arguments.length;a++){var e=null!=arguments[a]?arguments[a]:{};a%2?o(Object(e),!0).forEach((function(a){(0,i.default)(t,a,e[a])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(e)):o(Object(e)).forEach((function(a){Object.defineProperty(t,a,Object.getOwnPropertyDescriptor(e,a))}))}return t}e(79100);var l=e(2627).GET_MY_STAMP_LIST,p=e(34282).post,u=e(41038);Page({data:{listData:{total:0,loading:!1,more:!0,limit:10,page:1,list:[],params:{id_type:1}},intro:{show:!1,stamp_image:"",stamp_back_image:"",stamp_desc:"",id_stamp:null,claim_time_display:""}},onLoad:function(){this.getList()},getList:function(){var t=this;return(0,s.default)(n.default.mark((function a(){var e,r,i,s,o,g,d,f;return n.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(!(e=t.data.listData).loading&&e.more){a.next=3;break}return a.abrupt("return");case 3:return t.setData({"listData.loading":!0}),a.next=6,p({url:l,data:c(c({},e.params),{},{page:e.page}),loading:!0,errorTip:!0});case 6:if(r=a.sent,i=r.data,s=i.status,o=i.data,t.setData({"listData.loading":!1}),1===s){a.next=13;break}return a.abrupt("return");case 13:g=o.list,d=o.limit,f=o.total,g.forEach((function(t){t.claim_time_display=u(1e3*t.claim_time).format("YYYY.MM.DD")})),t.setData({"listData.list":e.list.concat(g),"listData.more":g.length>=d,"listData.page":e.page+1,"listData.total":f});case 16:case"end":return a.stop()}}),a)})))()},openIntro:function(t){var a=t.currentTarget.dataset.item;this.setData({intro:c({show:!0},a)})},closeIntro:function(){this.setData({"intro.show":!1})},toShare:function(){wx.navigateTo({url:"/packages/badge/pages/my-badge-share/index?id="+this.data.intro.id_stamp})},toIndex:function(){wx.navigateTo({url:"/packages/badge/pages/index/index"})},onReachBottom:function(){this.getList()}})},79100:(t,a,e)=>{e.r(a)}},t=>{t.O(0,[1216,9351,8203],(()=>(81172,t(t.s=81172)))),t.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("packages/badge/pages/my-badge/index.js");
 		__wxRoute = 'packages/badge/pages/my-badge-share/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/badge/pages/my-badge-share/index.js';	define("packages/badge/pages/my-badge-share/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[1867],{61982:(a,e,t)=>{var r=t(19193),s=r(t(98896)),n=r(t(40516));t(63377);var u=t(2627).GET_STAMP_INFO,i=getApp().globalData.GET_USERINFO_URL,d=t(34282).post;function o(a,e){return"packages/badge/pages/my-badge-share/index?id=".concat(a,"&share_uid=").concat(e)}Page({data:{userInfo:null,stampInfo:null,shareMode:!1,sharePath:""},id:"",share_uid:0,onLoad:function(a){var e=a.id,t=a.share_uid;this.id=e,this.share_uid=t||0,this.getData(),t?this.setData({shareMode:!0,sharePath:o(e,t)}):this.getUserInfo()},getData:function(){var a=this;return(0,n.default)(s.default.mark((function e(){var t,r,n,i;return s.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,d({data:{id:a.id,share_uid:a.share_uid},url:u,loading:!0,errorTip:!0});case 2:if(t=e.sent,r=t.data,n=r.status,i=r.data,1===n){e.next=8;break}return e.abrupt("return");case 8:a.setData({stampInfo:i}),a.share_uid&&a.setData({userInfo:i.share_user_info});case 10:case"end":return e.stop()}}),e)})))()},getUserInfo:function(){var a=this;return(0,n.default)(s.default.mark((function e(){var t,r,n,u;return s.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,d({url:i,loading:!0,errorTip:!0});case 2:if(t=e.sent,r=t.data,n=r.status,u=r.data,1===n){e.next=8;break}return e.abrupt("return");case 8:a.setData({userInfo:u.user_info,sharePath:o(a.id,u.user_info.uid)});case 9:case"end":return e.stop()}}),e)})))()}})},63377:(a,e,t)=>{t.r(e)}},a=>{a.O(0,[1216,9351,8203],(()=>(61982,a(a.s=61982)))),a.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("packages/badge/pages/my-badge-share/index.js");
 	