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
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2719']])
Z([3,'p-mall-fusion-product-detail'])
Z([[2,'!'],[[7],[3,'isPc']]])
Z([[7],[3,'$compid__2721']])
Z([3,'p-mall-fusion-product-detail-scroll'])
Z([[7],[3,'anonymousState__temp7']])
Z([1,true])
Z([[7],[3,'anonymousState__temp6']])
Z([[10],[[7],[3,'anonymousState__temp']]])
Z([3,'renderClosureUrgentNotice'])
Z([[7],[3,'anonymousState__temp8']])
Z([3,'$AF1'])
Z([3,'p-mall-fusion-product-detail-swiper'])
Z([[7],[3,'anonymousState__temp9']])
Z([[7],[3,'anonymousState__temp19']])
Z([3,'_anonIdx2'])
Z([3,'mt'])
Z([[7],[3,'loopArray1016']])
Z([3,'$original'])
Z([[6],[[7],[3,'mt']],[3,'$compid__2718']])
Z([[2,'&&'],[[7],[3,'materialUrls']],[[2,'>'],[[6],[[7],[3,'materialUrls']],[3,'length']],[1,1]]])
Z([3,'p-mall-fusion-product-detail-name-item'])
Z([3,'p-mall-fusion-product-detail-name-item-price-content'])
Z([[2,'!=='],[[7],[3,'labelPrice']],[[7],[3,'salePrice']]])
Z([[7],[3,'anonymousState__temp15']])
Z([[7],[3,'anonymousState__temp16']])
Z([[7],[3,'anonymousState__temp17']])
Z([[7],[3,'anonymousState__temp18']])
Z([[10],[[7],[3,'anonymousState__temp2']]])
Z([3,'renderClosureItemActivity'])
Z([[10],[[7],[3,'anonymousState__temp3']]])
Z([3,'renderClosureItemInfo'])
Z([[10],[[7],[3,'anonymousState__temp4']]])
Z([3,'renderClosureItemDesc'])
Z([[10],[[7],[3,'anonymousState__temp5']]])
Z([3,'renderClosureBottomItem'])
Z([[7],[3,'isShowSkuSelector']])
Z([[7],[3,'$compid__2722']])
Z([[7],[3,'showBagDetail']])
Z([[7],[3,'$compid__2723']])
Z([[7],[3,'$compid__2724']])
Z([3,'skeleton'])
Z([[7],[3,'$compid__2720']])
Z(z[36])
Z([3,'p-mall-fusion-product-detail-bottom-wrap'])
Z([3,'p-mall-fusion-product-detail-bottom'])
Z([[7],[3,'isLiveEntry']])
Z([3,'$AF6'])
Z([3,'p-mall-fusion-product-detail-bottom-item'])
Z([[7],[3,'seletedBagCount']])
Z([[7],[3,'isShowDefault']])
Z([[7],[3,'isShowSoldOut']])
Z([[2,'!'],[[7],[3,'isSupportDelivery']]])
Z([[7],[3,'showBottomPadding']])
Z(z[32])
Z([3,'p-mall-fusion-product-detail-item-info'])
Z([[2,'!=='],[[7],[3,'_areaStatus']],[1,null]])
Z([3,'$AF11'])
Z([3,'p-mall-fusion-product-detail-item-info-item-delivery'])
Z([[7],[3,'anonymousState__temp20']])
Z([[2,'!'],[[7],[3,'_areaStatus']]])
Z([[7],[3,'anonymousState__temp21']])
Z([3,'$AF12'])
Z(z[59])
Z([[7],[3,'anonymousState__temp22']])
Z([[2,'||'],[[7],[3,'_areaStatus']],[[7],[3,'isGuest']]])
Z(z[30])
Z([3,'mall-fusion-productactivity-right-container'])
Z([[6],[[7],[3,'couponArr']],[3,'length']])
Z([[7],[3,'activityRuleText']])
Z(z[34])
Z([[7],[3,'anonymousState__temp23']])
Z(z[10])
Z([[7],[3,'$compid__2725']])
})(__WXML_GLOBAL__.ops_cached.$gwx19_1);return __WXML_GLOBAL__.ops_cached.$gwx19_1
}
function gz$gwx19_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_2)return __WXML_GLOBAL__.ops_cached.$gwx19_2
__WXML_GLOBAL__.ops_cached.$gwx19_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'show']])
Z([3,'discount-scroll-content'])
Z([[2,'&&'],[[7],[3,'activity']],[[7],[3,'activityRuleText']]])
Z(z[3])
Z([[7],[3,'$compid__2700']])
Z([[6],[[7],[3,'canReceiveArr']],[3,'length']])
Z(z[6])
Z([3,'_anonIdx2'])
Z([3,'cu'])
Z([[7],[3,'loopArray1006']])
Z([[6],[[7],[3,'cu']],[3,'$compid__2698']])
Z([[6],[[7],[3,'receivedArr']],[3,'length']])
Z([3,'_anonIdx4'])
Z(z[9])
Z([[7],[3,'loopArray1007']])
Z([[6],[[7],[3,'cu']],[3,'$compid__2699']])
})(__WXML_GLOBAL__.ops_cached.$gwx19_2);return __WXML_GLOBAL__.ops_cached.$gwx19_2
}
function gz$gwx19_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_3)return __WXML_GLOBAL__.ops_cached.$gwx19_3
__WXML_GLOBAL__.ops_cached.$gwx19_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx19_3);return __WXML_GLOBAL__.ops_cached.$gwx19_3
}
function gz$gwx19_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_4)return __WXML_GLOBAL__.ops_cached.$gwx19_4
__WXML_GLOBAL__.ops_cached.$gwx19_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'renderGetBtn'])
Z([[7],[3,'$taroCompReady']])
Z([3,'discount-ticket-right-view'])
Z([[2,'!=='],[[7],[3,'status']],[1,1]])
Z([[10],[[7],[3,'anonymousState__temp']]])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx19_4);return __WXML_GLOBAL__.ops_cached.$gwx19_4
}
function gz$gwx19_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_5)return __WXML_GLOBAL__.ops_cached.$gwx19_5
__WXML_GLOBAL__.ops_cached.$gwx19_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__1819']])
})(__WXML_GLOBAL__.ops_cached.$gwx19_5);return __WXML_GLOBAL__.ops_cached.$gwx19_5
}
function gz$gwx19_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_6)return __WXML_GLOBAL__.ops_cached.$gwx19_6
__WXML_GLOBAL__.ops_cached.$gwx19_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'mall-fusion-detail-sku-selector'])
Z([[7],[3,'anonymousState__temp3']])
Z([[10],[[7],[3,'anonymousState__temp']]])
Z([3,'renderClosureHeader'])
Z([[10],[[7],[3,'anonymousState__temp2']]])
Z([3,'renderClosurePurchaseCount'])
Z(z[6])
Z(z[4])
Z([3,'mall-fusion-detail-sku-selector-header-right'])
Z([[7],[3,'anonymousState__temp8']])
Z([[2,'!=='],[[7],[3,'sPrice']],[[7],[3,'lPrice']]])
})(__WXML_GLOBAL__.ops_cached.$gwx19_6);return __WXML_GLOBAL__.ops_cached.$gwx19_6
}
__WXML_GLOBAL__.ops_set.$gwx19=z;
__WXML_GLOBAL__.ops_init.$gwx19=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/mall_fusion/product_detail/_detail/detail.wxml','./pages/mall_fusion/product_detail/_detail/discountAlert/index.wxml','./pages/mall_fusion/product_detail/_detail/discountTag/index.wxml','./pages/mall_fusion/product_detail/_detail/discountTicket/index.wxml','./pages/mall_fusion/product_detail/index.wxml','./pages/mall_fusion/product_detail/sku_selector.wxml'];d_[x[0]]={}
d_[x[0]]["renderClosureBottomItem"]=function(e,s,r,gg){
var z=gz$gwx19_1()
var b=x[0]+':renderClosureBottomItem'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mall_fusion/product_detail/_detail/detail.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',45,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',46,e,s,gg)
var oH=_v()
_(oD,oH)
if(_oz(z,47,e,s,gg)){oH.wxVkey=1
}
else{oH.wxVkey=2
var cI=_mz(z,'view',['bindtap',48,'class',1],[],e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,50,e,s,gg)){oJ.wxVkey=1
}
oJ.wxXCkey=1
_(oH,cI)
}
oH.wxXCkey=1
var fE=_v()
_(oD,fE)
if(_oz(z,51,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,52,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(oD,hG)
if(_oz(z,53,e,s,gg)){hG.wxVkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,54,e,s,gg)){xC.wxVkey=1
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
d_[x[0]]["renderClosureItemInfo"]=function(e,s,r,gg){
var z=gz$gwx19_1()
var b=x[0]+':renderClosureItemInfo'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mall_fusion/product_detail/_detail/detail.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',56,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,57,e,s,gg)){xC.wxVkey=1
var cF=_mz(z,'view',['bindtap',58,'class',1],[],e,s,gg)
var hG=_n('view')
var oH=_v()
_(hG,oH)
if(_oz(z,60,e,s,gg)){oH.wxVkey=1
}
var cI=_v()
_(hG,cI)
if(_oz(z,61,e,s,gg)){cI.wxVkey=1
}
oH.wxXCkey=1
cI.wxXCkey=1
_(cF,hG)
_(xC,cF)
}
var oD=_v()
_(oB,oD)
if(_oz(z,62,e,s,gg)){oD.wxVkey=1
var oJ=_mz(z,'view',['bindtap',63,'class',1],[],e,s,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,65,e,s,gg)){lK.wxVkey=1
}
lK.wxXCkey=1
_(oD,oJ)
}
var fE=_v()
_(oB,fE)
if(_oz(z,66,e,s,gg)){fE.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["renderClosureItemActivity"]=function(e,s,r,gg){
var z=gz$gwx19_1()
var b=x[0]+':renderClosureItemActivity'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mall_fusion/product_detail/_detail/detail.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',68,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,69,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,70,e,s,gg)){oD.wxVkey=1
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
d_[x[0]]["renderClosureItemDesc"]=function(e,s,r,gg){
var z=gz$gwx19_1()
var b=x[0]+':renderClosureItemDesc'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mall_fusion/product_detail/_detail/detail.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,72,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["renderClosureUrgentNotice"]=function(e,s,r,gg){
var z=gz$gwx19_1()
var b=x[0]+':renderClosureUrgentNotice'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mall_fusion/product_detail/_detail/detail.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('urgent-notice')
_rz(z,oB,'compid',74,e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx19_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_n('ht-login-wrapper')
_rz(z,xC,'compid',1,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',2,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,3,e,s,gg)){fE.wxVkey=1
var oH=_n('ht-header-status-bar')
_rz(z,oH,'compid',4,e,s,gg)
_(fE,oH)
}
var cI=_mz(z,'scroll-view',['class',5,'scrollIndicatorInsets',1,'scrollY',2,'style',3],[],e,s,gg)
var aL=_v()
_(cI,aL)
var tM=_oz(z,10,e,s,gg)
var eN=_gd(x[0],tM,e_,d_)
if(eN){
var bO=_1z(z,9,e,s,gg) || {}
var cur_globalf=gg.f
aL.wxXCkey=3
eN(bO,bO,aL,gg)
gg.f=cur_globalf
}
else _w(tM,x[0],1,403)
var oP=_n('view')
_rz(z,oP,'style',11,e,s,gg)
var oR=_mz(z,'swiper',['bindchange',12,'class',1,'style',2],[],e,s,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,15,e,s,gg)){fS.wxVkey=1
var cT=_v()
_(fS,cT)
var hU=function(cW,oV,oX,gg){
var aZ=_n('heytea-image')
_rz(z,aZ,'compid',20,cW,oV,gg)
_(oX,aZ)
return oX
}
cT.wxXCkey=4
_2z(z,18,hU,e,s,gg,cT,'mt','_anonIdx2','$original')
}
fS.wxXCkey=1
fS.wxXCkey=3
_(oP,oR)
var xQ=_v()
_(oP,xQ)
if(_oz(z,21,e,s,gg)){xQ.wxVkey=1
}
xQ.wxXCkey=1
_(cI,oP)
var t1=_n('view')
_rz(z,t1,'class',22,e,s,gg)
var b3=_n('view')
_rz(z,b3,'class',23,e,s,gg)
var o4=_v()
_(b3,o4)
if(_oz(z,24,e,s,gg)){o4.wxVkey=1
}
var x5=_v()
_(b3,x5)
if(_oz(z,25,e,s,gg)){x5.wxVkey=1
}
o4.wxXCkey=1
x5.wxXCkey=1
_(t1,b3)
var e2=_v()
_(t1,e2)
if(_oz(z,26,e,s,gg)){e2.wxVkey=1
}
e2.wxXCkey=1
_(cI,t1)
var oJ=_v()
_(cI,oJ)
if(_oz(z,27,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,28,e,s,gg)){lK.wxVkey=1
var o6=_v()
_(lK,o6)
var f7=_oz(z,30,e,s,gg)
var c8=_gd(x[0],f7,e_,d_)
if(c8){
var h9=_1z(z,29,e,s,gg) || {}
var cur_globalf=gg.f
o6.wxXCkey=3
c8(h9,h9,o6,gg)
gg.f=cur_globalf
}
else _w(f7,x[0],1,2065)
}
var o0=_v()
_(cI,o0)
var cAB=_oz(z,32,e,s,gg)
var oBB=_gd(x[0],cAB,e_,d_)
if(oBB){
var lCB=_1z(z,31,e,s,gg) || {}
var cur_globalf=gg.f
o0.wxXCkey=3
oBB(lCB,lCB,o0,gg)
gg.f=cur_globalf
}
else _w(cAB,x[0],1,2201)
var aDB=_v()
_(cI,aDB)
var tEB=_oz(z,34,e,s,gg)
var eFB=_gd(x[0],tEB,e_,d_)
if(eFB){
var bGB=_1z(z,33,e,s,gg) || {}
var cur_globalf=gg.f
aDB.wxXCkey=3
eFB(bGB,bGB,aDB,gg)
gg.f=cur_globalf
}
else _w(tEB,x[0],1,2325)
oJ.wxXCkey=1
lK.wxXCkey=1
_(oD,cI)
var oHB=_v()
_(oD,oHB)
var xIB=_oz(z,36,e,s,gg)
var oJB=_gd(x[0],xIB,e_,d_)
if(oJB){
var fKB=_1z(z,35,e,s,gg) || {}
var cur_globalf=gg.f
oHB.wxXCkey=3
oJB(fKB,fKB,oHB,gg)
gg.f=cur_globalf
}
else _w(xIB,x[0],1,2463)
var cF=_v()
_(oD,cF)
if(_oz(z,37,e,s,gg)){cF.wxVkey=1
var cLB=_n('sku-selector')
_rz(z,cLB,'compid',38,e,s,gg)
_(cF,cLB)
}
var hG=_v()
_(oD,hG)
if(_oz(z,39,e,s,gg)){hG.wxVkey=1
var hMB=_n('mall-shopping-bag')
_rz(z,hMB,'compid',40,e,s,gg)
_(hG,hMB)
}
var oNB=_n('discount-alert')
_rz(z,oNB,'compid',41,e,s,gg)
_(oD,oNB)
fE.wxXCkey=1
fE.wxXCkey=3
cF.wxXCkey=1
cF.wxXCkey=3
hG.wxXCkey=1
hG.wxXCkey=3
_(xC,oD)
var cOB=_n('view')
_rz(z,cOB,'slot',42,e,s,gg)
var oPB=_n('loading')
_rz(z,oPB,'compid',43,e,s,gg)
_(cOB,oPB)
_(xC,cOB)
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx19_2()
var aRB=_v()
_(r,aRB)
if(_oz(z,0,e,s,gg)){aRB.wxVkey=1
var tSB=_v()
_(aRB,tSB)
if(_oz(z,1,e,s,gg)){tSB.wxVkey=1
var eTB=_n('view')
_rz(z,eTB,'class',2,e,s,gg)
var bUB=_v()
_(eTB,bUB)
if(_oz(z,3,e,s,gg)){bUB.wxVkey=1
}
var oVB=_v()
_(eTB,oVB)
if(_oz(z,4,e,s,gg)){oVB.wxVkey=1
var cZB=_n('dis-tag')
_rz(z,cZB,'compid',5,e,s,gg)
_(oVB,cZB)
}
var xWB=_v()
_(eTB,xWB)
if(_oz(z,6,e,s,gg)){xWB.wxVkey=1
}
var oXB=_v()
_(eTB,oXB)
if(_oz(z,7,e,s,gg)){oXB.wxVkey=1
var h1B=_v()
_(oXB,h1B)
var o2B=function(o4B,c3B,l5B,gg){
var t7B=_n('ticket')
_rz(z,t7B,'compid',11,o4B,c3B,gg)
_(l5B,t7B)
return l5B
}
h1B.wxXCkey=4
_2z(z,10,o2B,e,s,gg,h1B,'cu','_anonIdx2','')
}
var fYB=_v()
_(eTB,fYB)
if(_oz(z,12,e,s,gg)){fYB.wxVkey=1
}
var e8B=_v()
_(eTB,e8B)
var b9B=function(xAC,o0B,oBC,gg){
var cDC=_n('ticket')
_rz(z,cDC,'compid',16,xAC,o0B,gg)
_(oBC,cDC)
return oBC
}
e8B.wxXCkey=4
_2z(z,15,b9B,e,s,gg,e8B,'cu','_anonIdx4','')
bUB.wxXCkey=1
oVB.wxXCkey=1
oVB.wxXCkey=3
xWB.wxXCkey=1
oXB.wxXCkey=1
oXB.wxXCkey=3
fYB.wxXCkey=1
_(tSB,eTB)
}
tSB.wxXCkey=1
tSB.wxXCkey=3
}
aRB.wxXCkey=1
aRB.wxXCkey=3
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx19_3()
var oFC=_v()
_(r,oFC)
if(_oz(z,0,e,s,gg)){oFC.wxVkey=1
}
oFC.wxXCkey=1
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
d_[x[3]]["renderGetBtn"]=function(e,s,r,gg){
var z=gz$gwx19_4()
var b=x[3]+':renderGetBtn'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mall_fusion/product_detail/_detail/discountTicket/index.wxml"],"",1)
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
var m3=function(e,s,r,gg){
var z=gz$gwx19_4()
var oHC=_v()
_(r,oHC)
if(_oz(z,1,e,s,gg)){oHC.wxVkey=1
var lIC=_n('view')
_rz(z,lIC,'class',2,e,s,gg)
var aJC=_v()
_(lIC,aJC)
if(_oz(z,3,e,s,gg)){aJC.wxVkey=1
}
var tKC=_v()
_(lIC,tKC)
var eLC=_oz(z,5,e,s,gg)
var bMC=_gd(x[3],eLC,e_,d_)
if(bMC){
var oNC=_1z(z,4,e,s,gg) || {}
var cur_globalf=gg.f
tKC.wxXCkey=3
bMC(oNC,oNC,tKC,gg)
gg.f=cur_globalf
}
else _w(eLC,x[3],1,1762)
aJC.wxXCkey=1
_(oHC,lIC)
}
oHC.wxXCkey=1
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx19_5()
var oPC=_v()
_(r,oPC)
if(_oz(z,0,e,s,gg)){oPC.wxVkey=1
var fQC=_n('detail')
_rz(z,fQC,'compid',1,e,s,gg)
_(oPC,fQC)
}
oPC.wxXCkey=1
oPC.wxXCkey=3
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
d_[x[5]]["renderClosurePurchaseCount"]=function(e,s,r,gg){
var z=gz$gwx19_6()
var b=x[5]+':renderClosurePurchaseCount'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mall_fusion/product_detail/sku_selector.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[5]]["renderClosureHeader"]=function(e,s,r,gg){
var z=gz$gwx19_6()
var b=x[5]+':renderClosureHeader'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mall_fusion/product_detail/sku_selector.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',9,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,10,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,11,e,s,gg)){oD.wxVkey=1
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
var m5=function(e,s,r,gg){
var z=gz$gwx19_6()
var hSC=_v()
_(r,hSC)
if(_oz(z,0,e,s,gg)){hSC.wxVkey=1
var oTC=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var cUC=_v()
_(oTC,cUC)
var oVC=_oz(z,4,e,s,gg)
var lWC=_gd(x[5],oVC,e_,d_)
if(lWC){
var aXC=_1z(z,3,e,s,gg) || {}
var cur_globalf=gg.f
cUC.wxXCkey=3
lWC(aXC,aXC,cUC,gg)
gg.f=cur_globalf
}
else _w(oVC,x[5],1,248)
var tYC=_v()
_(oTC,tYC)
var eZC=_oz(z,6,e,s,gg)
var b1C=_gd(x[5],eZC,e_,d_)
if(b1C){
var o2C=_1z(z,5,e,s,gg) || {}
var cur_globalf=gg.f
tYC.wxXCkey=3
b1C(o2C,o2C,tYC,gg)
gg.f=cur_globalf
}
else _w(eZC,x[5],1,981)
_(hSC,oTC)
}
hSC.wxXCkey=1
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['pages/mall_fusion/product_detail/_detail/detail.json'] = {"component":true,"usingComponents":{"ht-login-wrapper":"../../../../components/login_wrapper/index","loading":"../../_index/loading","ht-header-status-bar":"../../../../components/headerStatusBar/index","heytea-image":"../../../../components/heyteaImage/index","sku-selector":"../sku_selector","mall-shopping-bag":"../../../index/_index/shopping_bag/mall_shopping_bag","discount-alert":"./discountAlert/index","urgent-notice":"../../../../components/urgent_notice/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_detail/_detail/detail.wxml'] = [$gwx19, './pages/mall_fusion/product_detail/_detail/detail.wxml'];else __wxAppCode__['pages/mall_fusion/product_detail/_detail/detail.wxml'] = $gwx19( './pages/mall_fusion/product_detail/_detail/detail.wxml' );
		__wxAppCode__['pages/mall_fusion/product_detail/_detail/discountAlert/index.json'] = {"component":true,"usingComponents":{"dis-tag":"../discountTag/index","ticket":"../discountTicket/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_detail/_detail/discountAlert/index.wxml'] = [$gwx19, './pages/mall_fusion/product_detail/_detail/discountAlert/index.wxml'];else __wxAppCode__['pages/mall_fusion/product_detail/_detail/discountAlert/index.wxml'] = $gwx19( './pages/mall_fusion/product_detail/_detail/discountAlert/index.wxml' );
		__wxAppCode__['pages/mall_fusion/product_detail/_detail/discountTag/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_detail/_detail/discountTag/index.wxml'] = [$gwx19, './pages/mall_fusion/product_detail/_detail/discountTag/index.wxml'];else __wxAppCode__['pages/mall_fusion/product_detail/_detail/discountTag/index.wxml'] = $gwx19( './pages/mall_fusion/product_detail/_detail/discountTag/index.wxml' );
		__wxAppCode__['pages/mall_fusion/product_detail/_detail/discountTicket/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_detail/_detail/discountTicket/index.wxml'] = [$gwx19, './pages/mall_fusion/product_detail/_detail/discountTicket/index.wxml'];else __wxAppCode__['pages/mall_fusion/product_detail/_detail/discountTicket/index.wxml'] = $gwx19( './pages/mall_fusion/product_detail/_detail/discountTicket/index.wxml' );
		__wxAppCode__['pages/mall_fusion/product_detail/index.json'] = {"usingComponents":{"detail":"./_detail/detail"},"disableScroll":true,"allowsBounceVertical":"NO","navigationStyle":"custom","titlePenetrate":"YES","transparentTitle":"auto"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_detail/index.wxml'] = [$gwx19, './pages/mall_fusion/product_detail/index.wxml'];else __wxAppCode__['pages/mall_fusion/product_detail/index.wxml'] = $gwx19( './pages/mall_fusion/product_detail/index.wxml' );
		__wxAppCode__['pages/mall_fusion/product_detail/sku_selector.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_detail/sku_selector.wxml'] = [$gwx19, './pages/mall_fusion/product_detail/sku_selector.wxml'];else __wxAppCode__['pages/mall_fusion/product_detail/sku_selector.wxml'] = $gwx19( './pages/mall_fusion/product_detail/sku_selector.wxml' );
	
	__wxRoute = 'pages/mall_fusion/product_detail/_detail/detail';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall_fusion/product_detail/_detail/detail.js';	define("pages/mall_fusion/product_detail/_detail/detail.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[592],{2255:function(e,t,n){n(784)},2256:function(e,t,n){},3789:function(e,t,n){n.r(t),n(2255),t=n(2);var a=n.n(t),o=(t=n(8),n.n(t)),i=(t=n(1),n.n(t)),s=(t=n(5),n.n(t)),r=(t=n(6),t=n.n(t),n(3)),u=n.n(r),c=(r=n(9),n.n(r)),l=(r=n(7),r=n.n(r),n(20)),m=n(0),p=n.n(m),_=n(19),d=n(13),f=n(58),h=n(14),v=n(101),g=n(47),y=n(18),b=n(10),S=n(62),$=n(4),F=n(28),A=n(30),O=n(25),j=n(46),x=(n(2256),n(214)),k=n(26),N=n(23),w=n(141),B=n(87),I=n(44),C=n(144),P=$.c.routes,D=(F.a.getSysInfo()||{}||{}).statusBarHeight,L=(void 0===D?80:D)+42||80,M={height:F.a.setViewHeight(L,"px",!1)+"px"},z=[1175,1176,1177,1191,1195,1197,1198,1208];function U(){var e,t;s()(this,U);for(var n=arguments.length,a=Array(n),o=0;o<n;o++)a[o]=arguments[o];return(t=e=u()(this,(e=U.__proto__||Object.getPrototypeOf(U)).call.apply(e,[this].concat(a)))).$usedState=["anonymousState__temp6","anonymousState__temp7","anonymousState__temp8","anonymousState__temp9","anonymousState__temp10","anonymousState__temp15","anonymousState__temp16","anonymousState__temp17","anonymousState__temp18","loopArray1016","$compid__2719","$compid__2720","$compid__2721","$compid__2722","$compid__2723","$compid__2724","isPc","anonymousState__temp","materialUrls","labelPrice","salePrice","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","placeholderCls","anonymousState__temp5","isShowSkuSelector","showBagDetail","anonymousState__temp19","price","showLabelPrice","itemSalesVolume","name","subName","__fn_on"],e.customComponents=["HtLoginWrapper","Loading","HtHeaderStatusBar","HeyteaImage","SkuSelector","MallShoppingBag","DiscountAlert","UrgentNotice"],u()(e,t)}D=p.a.Component,r()(U,D),t()(U,[{key:"_constructor",value:function(e){c()(U.prototype.__proto__||Object.getPrototypeOf(U.prototype),"_constructor",this).call(this,e),this.$$refs=new p.a.RefsArray}},{key:"_createData",value:function(){var e,t,n,s,r,u=this,c=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),l=Object(m.genCompid)(c+"$compid__2719"),D=(l=i()(l,2))[0],U=(l=l[1],Object(m.genCompid)(c+"$compid__2720")),R=(U=i()(U,2))[0],T=(U=U[1],Object(m.genCompid)(c+"$compid__2721")),H=(T=i()(T,2))[0],E=(T=T[1],Object(m.genCompid)(c+"$compid__2722")),G=(E=i()(E,2))[0],V=(E=E[1],Object(m.genCompid)(c+"$compid__2723")),J=(V=i()(V,2))[0],W=(V=V[1],Object(m.genCompid)(c+"$compid__2724")),X=(W=i()(W,2))[0],q=(W=W[1],void 0===(re=(ie=this.__props).user)?h.a:re),K=q.isGuest,Q=q.checkLoginPipeline,Y=(re=w.a.shoppingCart).totalCount,Z=(re=ie||{}).itemNo,ee=re.barCode,te=re.departmentAddress,ne=re.setDepartmentSaleStrategy,ae=re.setDepartmentAddress,oe=re.verNo,ie=void 0===(ie=re.activityNo)?"":ie,se=re.setShareAppMessageFunc,re=Object(m.useState)({wxItem:{},activities:{}}),ue=(re=i()(re,2))[0],ce=re[1],le=(re=Object(m.useState)(null),(re=i()(re,2))[0]),me=re[1],pe=(re=Object(m.useState)(!0),(re=i()(re,2))[0]),_e=re[1],de=(re=Object(m.useState)(!1),(re=i()(re,2))[0]),fe=re[1],he=(re=Object(m.useState)(!1),(re=i()(re,2))[0]),ve=re[1],ge=(re=Object(m.useState)(!1),(re=i()(re,2))[0]),ye=re[1],be=(re=Object(m.useState)(!1),(re=i()(re,2))[0]),Se=re[1],$e=void 0===($e=(re=ue||{wxItem:{},activities:{}}).activities)?{}:$e,Fe=re.wxItem,Ae=void 0===(Oe=re.materialUrls)?[]:Oe,Oe=void 0===(Oe=re.skuInfoList)?[]:Oe,je=void 0===(je=re.skuTreeList)?[]:je,xe=void 0===(xe=re.activityNo)?"":xe,ke=void 0===(re=re.martCoupons)?[]:re,Ne=void 0===(re=Fe.name)?"":re,we=(re=void 0===(re=Fe.subName)?"":re,void 0===(we=Fe.salePrice)?0:we),Be=void 0===(Be=Fe.labelPrice)?0:Be,Ie=void 0===(Ie=Fe.itemSalesVolume)?0:Ie,Ce=Fe.barcode,Pe=Object(m.useState)(""),De=(Pe=i()(Pe,2))[0],Le=Pe[1],Me=(Pe=Object(m.useState)(null),(Pe=i()(Pe,2))[0]),ze=Pe[1],Ue=(Pe=Object(m.useState)(null),(Pe=i()(Pe,2))[0]),Re=Pe[1],Te=(Pe=Object(m.useState)(null),(Pe=i()(Pe,2))[0]),He=Pe[1],Ee=(Pe=(we/100).toFixed(2),(Be/100).toFixed(2)),Ge=Object(m.useState)(""),Ve=(Ge=i()(Ge,2))[0],Je=Ge[1],We=(Ge=Object(m.useState)(0),Ge=i()(Ge,2),Ge=Object(m.useState)(!1),(Ge=i()(Ge,2))[0]),Xe=Ge[1],qe=(Ge=Object(m.useState)(0),(Ge=i()(Ge,2))[0]),Ke=Ge[1],Qe=Object(m.useRef)({}),Ye=(Ge=Object(S.a)("mall_fusion"),Object(x.b)().imgUrl),Ze=(Object(m.useEffect)((function(){Qe.current={title:Ne,content:Ne,thumbImage:Ae[0],hdThumbImage:Ae[0],path:$.c.routes.mallFusionProductDetail+"?itemNo="+Z,miniProgramType:2}}),[Fe]),e=o()(a.a.mark((function e(t){var n,o,i,s;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:n=void 0!==(n=(t||{}).check)&&n,void 0===te||n?K?(e.t0={code:-1,data:{}},e.next=9):e.next=6:e.next=13;break;case 6:return e.next=8,Object(v.c)();case 8:e.t0=e.sent;case 9:o=(i=(n=e.t0)||{}).code,s=((i=i.data)||{}).id,ae(0===o&&s&&i||null);case 13:case"end":return e.stop()}}),e,u)}))),function(t){return e.apply(this,arguments)}),et=function(){var e=Qe.current||{};return{title:e.title,path:e.path,imageUrl:e.hdThumbImage}},tt=function(){ve(!1)},nt=function(){ot(),it()},at=(t=o()(a.a.mark((function e(){var t;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,t=void 0,Z)return e.next=5,Object(v.g)({itemNo:Z});e.next=8;break;case 5:t=e.sent,e.next=12;break;case 8:if(ee)return e.next=11,Object(v.h)({barCode:ee});e.next=12;break;case 11:t=e.sent;case 12:me(t),0===t.code&&ce(t.data),e.next=19;break;case 16:e.prev=16,e.t0=e.catch(0),k.a.script(e.t0,"src/pages/mall_fusion/product_detail/index.tsx");case 19:_e(!1);case 20:case"end":return e.stop()}}),e,u,[[0,16]])}))),function(){return t.apply(this,arguments)}),ot=(n=o()(a.a.mark((function e(){var t;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return _e(!0),t=Object(f.a)().scene,Xe(z.includes(Number(t))),e.next=6,at();case 6:case"end":return e.stop()}}),e,u)}))),function(){return n.apply(this,arguments)}),it=(s=o()(a.a.mark((function e(){var t,n;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t=q.setUser,K){e.next=3;break}return e.abrupt("return");case 3:return e.next=5,Object(g.y)();case 5:0===(n=e.sent).code&&n.data&&t(n.data);case 7:case"end":return e.stop()}}),e,u)}))),function(){return s.apply(this,arguments)}),st=function(){Y&&ve(!0)},rt=function(){var e=(($.c||{}).routes||{}).shoppingAddress;e&&Object(y.g)(e+"?mall=1&mallShowAddress=1"),d.a.postUserBase({type:"click",data:{eventId:"1.7.2.1",goodsid:Z}})},ut=function(e,t,n,a){var o,i=void 0===(r=(o=n||{}).freeShipMoney)?0:r,s=o.freeShipNum,r=o.type,u=void 0===(l=(o=a||{}).continueFreight)?0:l,c=void 0===(l=o.fristFreight)?0:l,l=o.type,m=t?"快递¥"+Number(t/100).toFixed(2):"免运费";if(!e||!n&&!a)return m;if(n)switch(r){case 0:return s?"满"+s+"件包邮":"免运费";case 1:return i?"满"+Number(i/100).toFixed(2)+"元包邮":"免运费";case 3:return"满"+s+"件,"+Number(i/100).toFixed(2)+"元包邮";default:return t?"快递¥"+Number(t/100).toFixed(2):"免运费"}else{if(!a)return m;if(0===c&&0===u)return"免运费";if(0!==c&&0===u)return"快递¥"+Number(c/100).toFixed(2);if(0===c||0===u)return m;switch(l){case 0:return"快递¥"+Number(c/100).toFixed(2)+",续件¥"+Number(u/100)+"/件";case 1:return"快递¥"+Number(c/100).toFixed(2)+",续重¥"+Number(u/100).toFixed(2)+"/kg";default:return m}}},ct=(r=o()(a.a.mark((function e(){var t,n,o,s,r,c,l,m,p,_,d,f,h,g;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:t={spuList:[Z]},te?(o=te.longitude,(n=te.latitude)&&(t.lat=Number(n),t.lng=Number(o)),e.next=11):e.next=6;break;case 6:return e.next=8,Object(j.b)();case 8:s=(o=(n=e.sent)||{}).latitude,r=o.longitude,s&&(t.lat=s,t.lng=r);case 11:K?(e.t0={code:-1,data:null},e.next=18):e.next=15;break;case 15:return e.next=17,Object(v.a)(t);case 17:e.t0=e.sent;case 18:f=(r=(s=e.t0)||{}).code,c=r.data,0===f&&(f=c||[],f=i()(f,1),h=(f=(f=f[0])||{}).area,l=void 0===(l=f.areaStatus)||l,m=void 0===(m=f.limitSaleNum)?null:m,p=void 0===(p=f.saleNum)?null:p,_=void 0===(_=f.freightFee)?0:_,d=void 0===(d=f.freeShipConfig)?null:d,f=void 0===(f=f.freightConfig)?null:f,g=(h=h||{}).cityName,g=ut(h=(void 0===g?"":g)+(void 0===(g=h.distrctName)?"":g),_,d,f),ze(l),Re(m),He(p),ne(c),Le(h),Je(g));case 21:case"end":return e.stop()}}),e,u)}))),function(){return r.apply(this,arguments)}),lt=function(){Object(C.a)("mall"),d.a.postUserBase({type:"click",data:{eventId:"1.7.3.2"}})},mt=function(){K&&Q({triggerPath:$.c.routes.mallFusionProductDetail,isCheckApi:!1})},pt=(Object(m.useEffect)((function(){var e=Object(f.a)().scene,t=(it(),A.a.getInstance().events.on($.c.eventNames.clearShoppingBagItems,tt),A.a.getInstance().events.on($.c.eventNames.refreshMallFusionPage,nt),se(et),p.a.setNavigationBarTitle({title:"商品详情"}),Xe(z.includes(Number(e))),Object(N.reaction)((function(){return w.a.shoppingCart.bagCount}),(function(e){0===e&&tt()})));return function(){A.a.getInstance().events.off($.c.eventNames.clearShoppingBagItems,tt),A.a.getInstance().events.off($.c.eventNames.refreshMallFusionPage,nt),t&&t()}}),[]),Object(m.useDidShow)((function(){w.a.initCloudShoppingBagStore()})),Object(m.useEffect)((function(){(Z||ee)&&(ot(),Ze())}),[Z,oe]),Object(m.useEffect)((function(){Z&&1<(oe||0)&&Ze({check:!0})}),[oe]),Object(m.useEffect)((function(){var e=I.b.getCurrentPagePath()===P.mallFusionProductDetail;Z&&void 0!==te&&e&&ct()}),[Z,te]),function(e){return function(e,t,n){var a=(e=(e||{}).wxItem||{}).itemStock,o=(e=void 0===(e=e.isShelf)?1:e,F.a.checkIsIPhoneXSeries),i=K,s=!0,r=!1,c=t.mall_fusion_service,l=t.mall_fusion_add_to_bag,m=t.mall_fusion_purchase_now,p=t.mall_fusion_unshelf,_=t.mall_fusion_sold_out;return t=t.mall_fusion_not_dilivery,0<(void 0===a?0:a)&&1===e||(s=!(r=!0)),(n=null===n||n)||(s=r=!1),u.$AF6=st,u.$AF7=lt,u.$AF8=mt,u.$AF9=function(){Se(!1),ye(!0),d.a.postUserBase({type:"click",data:{eventId:"1.7.3.3",goodsid:Fe.id,catid:Fe.categoryId,sku_no:Fe.itemNo,dine_in:"mall"}})},u.$AF10=function(){Se(!0),ye(!0),d.a.postUserBase({type:"click",data:{eventId:"1.7.3.4"}})},{isLiveEntry:We,Conf:$.c,seletedBagCount:Y,GuestState:i,isShowDefault:s,isShowSoldOut:r,isSupportDelivery:n,showBottomPadding:o,mall_fusion_service:c,mall_fusion_add_to_bag:l,mall_fusion_purchase_now:m,isShelf:e,mall_fusion_unshelf:p,mall_fusion_sold_out:_,mall_fusion_not_dilivery:t}}}),_t=function(e){return function(e,t,n,a,o){var i=void 0===(i=(e=(e=(e=e||{}).wxItem)||{}).brand)?"":i,s=void 0===(s=e.placeOfDispatch)?"":s,r=(e=void 0===(e=e.daysAfterBuyRange)?"":e,t.mall_fusion_estimate_deliver),c=t.mall_fusion_brand,l=t.mall_fusion_dilivery,m=t.mall_fusion_not_dilivery,p=(t=t.mall_fusion_send_to,u.$AF11=rt,null!==a?"p-text-a p-margin-lr":null),_=Boolean(e&&a)?b.a.template(r,{day:e}):null;return u.$AF12=rt,{anonymousState__temp11:p,anonymousState__temp12:_,anonymousState__temp13:Boolean(e)?b.a.template(r,{day:e}):null,anonymousState__temp20:Boolean(e&&a),anonymousState__temp21:null===a&&Boolean(e),anonymousState__temp22:Boolean(e),_areaStatus:a,Conf:$.c,isGuest:K,mall_fusion_brand:c,brand:i,mall_fusion_dilivery:l,mall_fusion_send_to:t,_deliveryAddress:n,mall_fusion_not_dilivery:m,placeOfDispatch:s,freightInfo:o}}},dt=function(e){return function(e){e=(e=(void 0===(e=(e||{}).martDiscountActivityRules)?[]:e).reduce((function(e,t){var n=t.count;return t=t.discount,e+"满"+n+"件打"+Object(O.f)(t,10)+"折，"}),"")||"").slice(0,-1);var t=ke&&Array.isArray(ke)?ke:[];return u.$AF13=function(){fe(!0)},{anonymousState__temp14:e?"mall-fusion-productactivity-right-item "+(ke&&ke.length?"mall-fusion-productactivity-right-item-bottom":""):null,couponArr:t,Conf:$.c,activityRuleText:e}}},ft=function(e){return function(e,t){return e=void 0===(e=(e=(e||{}).wxItem||{}).describe)?"":e,t=t.mall_fusion_product_detail,{anonymousState__temp23:Boolean(e),describe:e,mall_fusion_product_detail:t}}},ht=function(e){return function(){var t=Object(m.genCompid)(e+"$compid__2725"),n=(t=i()(t,2))[0];return m.propsManager.set({pageId:B.a.mallFusionDetail,placeholder:!0,position:"top",customNavHeight:L},t=t[1],n),{$compid__2725:t}}},vt="p-mall-fusion-product-detail-scroll-placeholder",gt=(F.a.checkIsIPhoneXSeries&&(vt+=" p-mall-fusion-product-detail-scroll-placeholder-ipx"),{height:p.a.pxTransform(F.a.getSysInfo().screenWidth/F.a.getLayoutRatio())}),yt=120/Ae.length,bt=function(e){Ke(e.detail.current)},St=F.a.isPc,$t=(ht=ht(c+"cabizzzzzz")(),dt=Boolean($e&&$e.activityNo)||Boolean(ke&&ke.length)?dt()($e):null,_t=_t()(ue,Ge,De,Me,Ve),De=ft()(ue,Ge),Ve=pt()(ue,Ge,Me),this.$AF0=ot,ft=Object(m.internal_inline_style)(M),pt=Object(m.internal_inline_style)({position:"relative"}),ue=Object(m.internal_inline_style)(gt),this.$AF1=bt,Ge=Ae&&1<Ae.length?Object(m.internal_inline_style)({width:Object(_.j)(yt)+"px",marginLeft:Object(_.j)(yt*qe)+"px"}):null,this.$AF2=function(){return ye(!1)},this.$AF3=function(){return ve(!1)},this.$AF4=function(){fe(!1)},this.$AF5=mt,Me=100<=Number(Ie||0),bt=Boolean(re),yt=Boolean($e&&$e.activityNo)||Boolean(ke&&ke.length),qe=Boolean($e&&$e.activityNo)||Boolean(ke&&ke.length),Boolean(Ae)),Ft=Boolean(Ae)?Ae.map((function(e,t){e={$original:Object(m.internal_get_original)(e)},t=Object(m.genCompid)(c+"cacdzzzzzz"+t,!0);var n=(t=i()(t,2))[0];return m.propsManager.set({mode:"aspectFill",style:gt,className:"p-mall-fusion-product-detail-swiper-img",src:e.$original},t=t[1],n),{$compid__2718:t,$original:e.$original}})):[];return m.propsManager.set({identityPath:$.c.routes.mallFusionProductDetail,resMainData:le,onReLoad:this.$AF0,loading:pe},l,D),m.propsManager.set({loading:pe,src:Ye},U,R),St||m.propsManager.set({title:"商品详情",hasBack:!0,hasShare:!0,rnShareData:Qe.current},T,H),ge&&m.propsManager.set({activityNo:ie.length?ie:xe,isPurchaseImmediately:be,iwxItem:Fe,skuInfoList:Oe,skuTreeList:je,onCloseAction:this.$AF2,limitSaleNum:Ue,saleNum:Te,activitiesInfo:$e},E,G),he&&m.propsManager.set({sourceRoute:$.c.routes.mallFusionProductDetail,isNeedAdaptBangs:!0,onClickBgAction:this.$AF3},V,J),m.propsManager.set({barcode:Ce,skuInfoList:Oe,isGuest:K,isShow:de,activity:$e,coupon:ke||[],onClose:this.$AF4,onLogin:this.$AF5},W,X),Object.assign(this.__state,{anonymousState__temp6:ft,anonymousState__temp7:{right:1},anonymousState__temp8:pt,anonymousState__temp9:ue,anonymousState__temp10:Ge,anonymousState__temp15:Me,anonymousState__temp16:bt,anonymousState__temp17:yt,anonymousState__temp18:qe,loopArray1016:Ft,$compid__2719:l,$compid__2720:U,$compid__2721:T,$compid__2722:E,$compid__2723:V,$compid__2724:W,isPc:St,anonymousState__temp:ht,materialUrls:Ae,labelPrice:Be,salePrice:we,anonymousState__temp2:dt,anonymousState__temp3:_t,anonymousState__temp4:De,placeholderCls:vt,anonymousState__temp5:Ve,isShowSkuSelector:ge,showBagDetail:he,anonymousState__temp19:$t,price:Pe,showLabelPrice:Ee,itemSalesVolume:Ie,name:Ne,subName:re}),this.__state}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){}},{key:"$AF2",value:function(e){}},{key:"$AF3",value:function(e){}},{key:"$AF4",value:function(e){}},{key:"$AF5",value:function(e){}},{key:"$AF6",value:function(e){}},{key:"$AF7",value:function(e){}},{key:"$AF8",value:function(e){}},{key:"$AF9",value:function(e){}},{key:"$AF10",value:function(e){}},{key:"$AF11",value:function(e){}},{key:"$AF12",value:function(e){}},{key:"$AF13",value:function(e){}}]),D=r=U,r.$$events=["$AF1","$AF6","$AF7","$AF8","$AF9","$AF10","$AF11","$AF12","$AF13"],r.$$componentPath="pages/mall_fusion/product_detail/_detail/detail",t=D,Object(l.inject)("user","shoppingBagStore")(Object(l.observer)(t)),Component(n(0).default.createComponent(t))},784:function(e,t,n){e.exports=n.p+"pages/mall_fusion/product_detail/_detail/detail.wxml"}},[[3789,0,1,2,3]]]); 
 			}); 	require("pages/mall_fusion/product_detail/_detail/detail.js");
 		__wxRoute = 'pages/mall_fusion/product_detail/_detail/discountAlert/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall_fusion/product_detail/_detail/discountAlert/index.js';	define("pages/mall_fusion/product_detail/_detail/discountAlert/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[593],{2259:function(t,o,e){e(786)},2260:function(t,o,e){},3791:function(t,o,e){e.r(o),e(2259),o=e(1);var n,i=e.n(o),a=(o=e(2),e.n(o)),r=(o=e(8),e.n(o)),s=(o=e(5),e.n(o)),c=(o=e(6),o=e.n(o),e(3)),p=e.n(c),u=(c=e(9),e.n(c)),l=(c=e(7),c=e.n(c),e(0)),d=e.n(l),m=(e(2260),e(4)),_=e(12),h=e(45),f=e(65),g=e(25),v=e(18);function y(){var t,o,e=this;s()(this,y);for(var n=arguments.length,i=Array(n),c=0;c<n;c++)i[c]=arguments[c];return(o=t=p()(this,(o=y.__proto__||Object.getPrototypeOf(y)).call.apply(o,[this].concat(i)))).$usedState=["anonymousState__temp","anonymousState__temp2","loopArray1006","loopArray1007","$compid__2700","show","contentCls","Config","activity","activityRuleText","canReceiveArr","receivedArr","coupon","data","isGuest","isShow","__fn_onClick","barcode","skuInfoList"],t.getData=r()(a.a.mark((function o(){var n,i,r,s;return a.a.wrap((function(o){for(;;)switch(o.prev=o.next){case 0:if(n=(r=t.props).coupon,i=r.barcode,r=r.skuInfoList,n=((n=(n=void 0===n?[]:n).find((function(t){return t.couponComponentNo})))||{}).couponComponentNo,r=(r||[]).map((function(t){return t.skuBarcode})),n&&i)return o.next=8,Object(f.u)({couponComponentNo:n,productBarcode:i,skuBarcodeList:r});o.next=11;break;case 8:r=(n=o.sent).data,s=n.msg,0===(i=n.code)?t.setState({data:r}):_.a.showToast({title:s});case 11:case"end":return o.stop()}}),o,e)}))),t.goGoodsList=function(o){if(t.props.onClose&&t.props.onClose(),1!==o.productLimitType||!o.productId)return o.couponLibraryNo?d.a.navigateTo({url:m.c.routes.mallFusionCouponProducts+"?couponLibraryNo="+o.couponLibraryNo}):void v.b.tab(m.c.routes.mallFusion);_.a.showToast({title:"该券仅适用于当前商品哦~"})},t.customComponents=["DisTag","Ticket"],p()(t,o)}n=d.a.Component,c()(y,n),o()(y,[{key:"_constructor",value:function(t){var o,e=this;u()(y.prototype.__proto__||Object.getPrototypeOf(y.prototype),"_constructor",this).call(this,t),this.getTicket=Object(h.a)((o=r()(a.a.mark((function t(o){var n,i,r,s,c,p;return a.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(s=(n=e.props).onLogin,i=n.isGuest,r=n.onClose,n=void 0===(n=n.coupon)?[]:n,i)return r&&e.props.onClose(),s&&e.props.onLogin(),t.abrupt("return");t.next=6;break;case 6:return d.a.showLoading({title:""}),i=n.find((function(t){return t.couponComponentNo})),r=(i||{}).couponComponentNo,t.next=11,Object(f.I)({componentItemNo:o,couponComponentNo:r});case 11:if(s=t.sent,d.a.hideLoading(),p=s.msg,404444===(c=s.code))return t.abrupt("return");t.next=16;break;case 16:_.a.showToast(0===c?{title:"领取成功！已为您放入账户"}:{title:p}),e.getData();case 17:case"end":return t.stop()}}),t,e)}))),function(t){return o.apply(this,arguments)}),300),this.state={show:!1,contentCls:"",activity:{},coupon:[],data:[]},this.$$refs=new d.a.RefsArray}},{key:"componentDidMount",value:function(){this.setState({show:this.props.isShow})}},{key:"componentWillReceiveProps",value:function(t){var o=this,e=t.isShow,n=t.activity,i=void 0===(t=t.coupon)?[]:t;e?(this.setState({show:!0}),this.getData(),setTimeout((function(){o.setState({contentCls:"discount-alert-content-show",activity:n,coupon:i})}),200)):(this.setState({contentCls:""}),setTimeout((function(){o.setState({show:!1})}),200))}},{key:"_createData",value:function(){var t=this,o=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),e=Object(l.genCompid)(o+"$compid__2700"),n=(e=i()(e,2))[0],a=(e=e[1],(p=this.__state).show),r=p.activity,s=(c=(p=p.data||{}).componentItemList)||[],c=p.libraryList||[],p=(p=(void 0===(p=(r||{}).martDiscountActivityRules)?[]:p).reduce((function(t,o){var e=o.count;return o=o.discount,t+"满"+e+"件打"+Object(g.f)(o,10)+"折，"}),"")||"").slice(0,-1),u=r&&p&&a?Object(l.internal_inline_style)({marginBottom:"40px"}):null,d=s.length&&a?Object(l.internal_inline_style)({marginBottom:"40px"}):null,_=s.length?s.map((function(e,n){e={$original:Object(l.internal_get_original)(e)},n=Object(l.genCompid)(o+"bjiizzzzzz"+n,!0);var r=(n=i()(n,2))[0];return n=n[1],a&&s.length&&l.propsManager.set({data:e.$original,onGetTicket:t.getTicket.bind(t,e.$original.componentItemNo)},n,r),{$compid__2698:n,$original:e.$original}})):[],h=a?c.map((function(e,n){e={$original:Object(l.internal_get_original)(e)},n=Object(l.genCompid)(o+"bjijzzzzzz"+n,!0);var r=(n=i()(n,2))[0];return n=n[1],a&&l.propsManager.set({data:e.$original,onGoList:t.goGoodsList.bind(t,e.$original)},n,r),{$compid__2699:n,$original:e.$original}})):[];return a&&r&&p&&l.propsManager.set({title:"满减"},e,n),Object.assign(this.__state,{anonymousState__temp:u,anonymousState__temp2:d,loopArray1006:_,loopArray1007:h,$compid__2700:e,Config:m.c,activityRuleText:p,canReceiveArr:s,receivedArr:c}),this.__state}},{key:"funPrivatebjihz",value:function(){return this.props.onClose.apply(void 0,Array.prototype.slice.call(arguments,1))}}]),n=c=y,c.$$events=["funPrivatebjihz"],c.$$componentPath="pages/mall_fusion/product_detail/_detail/discountAlert/index",o=n,Component(e(0).default.createComponent(o))},786:function(t,o,e){t.exports=e.p+"pages/mall_fusion/product_detail/_detail/discountAlert/index.wxml"}},[[3791,0,1,2,3]]]); 
 			}); 	require("pages/mall_fusion/product_detail/_detail/discountAlert/index.js");
 		__wxRoute = 'pages/mall_fusion/product_detail/_detail/discountTag/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall_fusion/product_detail/_detail/discountTag/index.js';	define("pages/mall_fusion/product_detail/_detail/discountTag/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[594],{2261:function(t,e,n){n(787)},2262:function(t,e,n){},3792:function(t,e,n){n.r(e),n(2261),e=n(5);var o=n.n(e),s=(e=n(6),e=n.n(e),n(3)),a=n.n(s),i=(s=n(9),n.n(s)),p=(s=n(7),s=n.n(s),n(0)),r=n.n(p);function c(){var t,e;o()(this,c);for(var n=arguments.length,s=Array(n),i=0;i<n;i++)s[i]=arguments[i];return(e=t=a()(this,(t=c.__proto__||Object.getPrototypeOf(c)).call.apply(t,[this].concat(s)))).$usedState=["title"],t.customComponents=[],a()(t,e)}n(2262),p=r.a.Component,s()(c,p),e()(c,[{key:"_constructor",value:function(t){i()(c.prototype.__proto__||Object.getPrototypeOf(c.prototype),"_constructor",this).call(this,t),this.state={},this.$$refs=new r.a.RefsArray}},{key:"componentDidMount",value:function(){}},{key:"_createData",value:function(){return this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},Object.assign(this.__state,{title:this.__props.title}),this.__state}}]),p=s=c,s.$$events=[],s.$$componentPath="pages/mall_fusion/product_detail/_detail/discountTag/index",e=p,Component(n(0).default.createComponent(e))},787:function(t,e,n){t.exports=n.p+"pages/mall_fusion/product_detail/_detail/discountTag/index.wxml"}},[[3792,0,1,2]]]); 
 			}); 	require("pages/mall_fusion/product_detail/_detail/discountTag/index.js");
 		__wxRoute = 'pages/mall_fusion/product_detail/_detail/discountTicket/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall_fusion/product_detail/_detail/discountTicket/index.js';	define("pages/mall_fusion/product_detail/_detail/discountTicket/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[595],{2263:function(t,e,n){n(788)},2264:function(t,e,n){},3793:function(t,e,n){n.r(e),n(2263),e=n(5);var o,s=n.n(e),a=(e=n(6),e=n.n(e),n(3)),i=n.n(a),u=(a=n(9),n.n(a)),r=(a=n(7),a=n.n(a),n(0)),c=n.n(r),p=(n(2264),n(4));function _(){var t,e;s()(this,_);for(var n=arguments.length,o=Array(n),a=0;a<n;a++)o[a]=arguments[a];return(e=t=i()(this,(t=_.__proto__||Object.getPrototypeOf(_)).call.apply(t,[this].concat(o)))).$usedState=["anonymousState__temp2","anonymousState__temp3","discountUnit","status","anonymousState__temp","discountText","threshold","data","__fn_onClick"],t.customComponents=[],i()(t,e)}(r=o=o||{})[r.noGet=1]="noGet",r[r.geted=2]="geted",r[r.timeout=3]="timeout",r[r.noLeft=4]="noLeft",r=c.a.Component,a()(_,r),e()(_,[{key:"_constructor",value:function(t){u()(_.prototype.__proto__||Object.getPrototypeOf(_.prototype),"_constructor",this).call(this,t),this.state={},this.$$refs=new c.a.RefsArray}},{key:"componentDidMount",value:function(){}},{key:"getImage",value:function(t){switch(t){case o.noGet:case o.geted:return p.c.hosts.cdn+"/img/mall_fusion/geted.png";case o.timeout:return p.c.hosts.cdn+"/img/mall_fusion/invalid.png";default:return p.c.hosts.cdn+"/img/mall_fusion/empty.png"}}},{key:"_createGetBtnData",value:function(t){var e=this;return function(){return{status:(e.props.data||{}).status}}}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=(s=this.__props.data||{}).discountText,e=s.discountUnit,n=s.status,o=void 0===(o=s.validPeriod)?"":o,s=void 0===(s=s.threshold)?"":s,a=this._createGetBtnData((a=this.$prefix)+"bjigzzzzzz")(),i=(o=-1!==o.indexOf("有效期")?o.substr(4):o,1!==n?this.getImage(n):null);return Object.assign(this.__state,{anonymousState__temp2:o,anonymousState__temp3:i,discountUnit:e,status:n,anonymousState__temp:a,discountText:t,threshold:s}),this.__state}},{key:"funPrivatebjiez",value:function(){return this.props.onGetTicket.apply(void 0,Array.prototype.slice.call(arguments,1))}},{key:"funPrivatebjifz",value:function(){return this.props.onGoList.apply(void 0,Array.prototype.slice.call(arguments,1))}}]),r=a=_,a.$$events=["funPrivatebjiez","funPrivatebjifz"],a.$$componentPath="pages/mall_fusion/product_detail/_detail/discountTicket/index",e=r,Component(n(0).default.createComponent(e))},788:function(t,e,n){t.exports=n.p+"pages/mall_fusion/product_detail/_detail/discountTicket/index.wxml"}},[[3793,0,1,2,3]]]); 
 			}); 	require("pages/mall_fusion/product_detail/_detail/discountTicket/index.js");
 		__wxRoute = 'pages/mall_fusion/product_detail/sku_selector';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall_fusion/product_detail/sku_selector.js';	define("pages/mall_fusion/product_detail/sku_selector.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[597],{2257:function(t,e,n){n(785)},2258:function(t,e,n){},3790:function(t,e,n){n.r(e),n(2257),e=n(16);var o,i=n.n(e),a=(e=n(1),n.n(e)),s=(e=n(5),n.n(e)),l=(e=n(6),e=n.n(e),n(3)),u=n.n(l),r=(l=n(9),n.n(l)),c=(l=n(7),l=n.n(l),n(0)),m=n.n(c),f=n(20),d=n(14),p=n(13),_=n(4),k=n(12),v=n(28),y=n(10),h=n(62),g=(n(2258),n(141)),I=n(25);function $(){var t,e;s()(this,$);for(var n=arguments.length,o=Array(n),i=0;i<n;i++)o[i]=arguments[i];return(e=t=u()(this,(t=$.__proto__||Object.getPrototypeOf($)).call.apply(t,[this].concat(o)))).$usedState=["anonymousState__temp3","loopArray1004","anonymousState__temp","skuTreeList","anonymousState__temp2","confirmBtnCls","confirmBtnText"],t.$AF1Map={},t.customComponents=[],u()(t,e)}o=m.a.Component,l()($,o),e()($,[{key:"_constructor",value:function(t){r()($.prototype.__proto__||Object.getPrototypeOf($.prototype),"_constructor",this).call(this,t),this.$$refs=new m.a.RefsArray}},{key:"_createData",value:function(){var t=this,e=(W=void 0===(W=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},$=this.__props).user)?d.a:W).isGuest,n=W.checkLoginPipeline,o=$.onCloseAction,s=$.skuInfoList,l=$.skuTreeList,u=$.isPurchaseImmediately,r=$.limitSaleNum,m=$.saleNum,f=void 0===($=(W=$.iwxItem).barcode)?"":$,$=void 0===($=W.thumbnail)?"":$,b=void 0===(b=W.name)?"":b,A=void 0===(A=W.subName)?"":A,F=void 0===(P=W.id)?0:P,S=void 0===(P=W.itemNo)?"":P,N=W.salePrice,w=void 0===(P=W.itemStock)?0:P,j=W.categoryId,T=void 0===(P=W.labelPrice)?0:P,P=s.find((function(t){return 0<t.stock})),L=(!P&&0<s.length&&(P=s[0]),Object(c.useState)(1)),O=(L=a()(L,2))[0],x=L[1],C=(L=Object(c.useState)(P||null),(P=a()(L,2))[0]),B=P[1],V=(L=Object(c.useState)(0),(P=a()(L,2))[0]),U=(L=Object(h.a)("mall_fusion"),(P=Object(h.a)("mall_fusion")).mall_fusion_sold_out),M=P.mall_fusion_understock,E=P.mall_fusion_add_bag_success,q=P.common_ensure,D=P.mall_fusion_limit_sale_tips,J=P.mall_fusion_limit_sale_tips_a,K=$,z=(C&&C.skuInfoNames.forEach((function(t){l.forEach((function(e){e.keyId===t.keyId&&e.treeValList.forEach((function(e){t.valId===e.valId&&e.imageUrl&&(K=e.imageUrl)}))}))})),function(){var t=g.a.changeShoppingBag,i=g.a.buyNowShoppingbag,a=r?r-(m||0):null,s=0!==w;if(null!==r){var l=r-(m||0);if(l<O||l<(u?O:O+V))return void(0<r&&k.a.showToast({title:y.a.template(D,{canSaleNum:r}),icon:"none"}))}if(l=u?w:w-V,C&&(s=0!==C.stock,l=u?C.stock:C.stock-V),l<O)k.a.showToast({title:M,icon:"none"});else if(s){if(l={optionFrom:2,editType:1,product:{type:4,categoryId:j,productId:F,productNo:S,quantity:O,isChoosed:!0,skuId:C?C.skuId:void 0,skuNo:C?C.skuBarcode:f,labelPrice:Object(I.a)(C?C.labelPrice:T,100),price:C?C.salePrice:N,quantityLimit:a,materials:C&&C.skuInfoNames&&C.skuInfoNames.length?C.skuInfoNames.map((function(t){return{id:t.valId}})):[]}},u){if(e)return void n({triggerPath:_.c.routes.mallFusionProductDetail});i(l)}else t(l,(function(t){t&&k.a.showToast({title:E,icon:"none",duration:2e3})}));o()}else k.a.showToast({title:U,icon:"none",duration:2e3})}),G=(P=function(){z()},function(t,e){var n,o;C&&((n=C.skuInfoNames.filter((function(e){return e.keyId!==t})).map((function(t){return t.valId}))).push(e),o=n.sort().join("-"),e=s.find((function(t){return o===((void 0===(t=t.skuInfoNames)?[]:t)||[]).map((function(t){return t.valId})).sort().join("-")})))&&(B(e),x(1))}),H=function(){var t=u?O:O+V;if(null!==r){var e=r-(m||0);if(e<=t)return void(0<e&&k.a.showToast({title:y.a.template(D,{canSaleNum:r}),icon:"none"}))}C?C.stock<=t?k.a.showToast({title:M,icon:"none"}):x((function(t){return t+1})):w<=t?k.a.showToast({title:M,icon:"none"}):x((function(t){return t+1})),p.a.postUserBase({type:"click",data:{eventId:"1.7.4.1",dine_in:"mall"}})},R=function(e){return function(e,n,i,a,s){var l=(n||i).salePrice,u=(n=(n||i).labelPrice,i=(l/100).toFixed(2),(n/100).toFixed(2));return i=""+i,u=l!==n?"¥"+u:null,t.$AF6=o,{anonymousState__temp5:"¥",anonymousState__temp6:i,anonymousState__temp7:u,anonymousState__temp8:Boolean(s&&s.length),hImgUrl:e,sPrice:l,lPrice:n,Conf:_.c,nm:a,desc:s}}},Q="mall-fusion-detail-sku-selector-confirm-btn",W=(C&&C.stock<=0&&(q=U,Q+=" mall-fusion-detail-sku-selector-confirm-btn-no-stock"),null!==r&&null!==m&&r-m<(u?O:V+O)&&(Q+=" mall-fusion-detail-sku-selector-confirm-btn-no-stock"),$={top:($=function(){var t=v.a.getSysInfo().windowHeight-(80*l.length+100+180+100);return(t=t<=0?50:t)/2})()+"px",bottom:$()+"px"},R=R()(K,C,W,b,A),function(e,n,o,i,a,s){var l="mall-fusion-detail-sku-selector-purchase-counter-title c-title-a",u=y.a.template(J,{limitSaleNum:n||""}),r="/img/index/v2/add.png";return null===n||null===o?l+=" c-hide":((n-=o)<=0?(l+=" c-title-b",u+="，您已达上限"):o&&(u=u+"，您还可下单"+n+"件"),n<=(a?e:i+e)&&(r="/img/common/round_add_disabled.png")),o=s.mall_fusion_purchase_num,t.$AF4=function(){return x((function(t){return(t-=1)<1?1:t}))},n=_.c.hosts.cdn+"/img/common/round_minus.png",t.$AF5=H,{anonymousState__temp4:n,tipsCss:l,Conf:_.c,addIconUrl:r,mall_fusion_purchase_num:o,tipsString:u,count:e}}(O,r,m,V,u,L));return this.$AF0=o,b=Object(c.internal_inline_style)($),this.$AF3=P,A=l.map((function(e,n){var o,a=void 0===(a=(o=(e={$original:Object(c.internal_get_original)(e)}).$original).keyName)?"":a,s=o.treeValList,l=void 0===(o=o.keyId)?0:o,u=(o=(s=void 0===s?[]:s).map((function(t){return i()({},t,{keyId:l})}))).map((function(o,i){var a=void 0===(a=(r=(o={$original:Object(c.internal_get_original)(o)}).$original).valName)?"":a,s=void 0===(u=r.valId)?0:u,l=r.keyId,u=!1,r="mall-fusion-detail-sku-selector-sku-section-btn",m="mall-fusion-detail-sku-selector-sku-section-btn-title";return(u=!(!C||!C.skuInfoNames.find((function(t){return t.valId===s})))||u)&&(r+=" mall-fusion-detail-sku-selector-sku-section-btn-sel",m+=" mall-fusion-detail-sku-selector-sku-section-btn-title-sel"),i=`bjidz${n}-`+i,t.$AF1Map[i]=function(){return G(l,s)},{vKeyId:l,valName:a,valId:s,selected:u,valCls:r,valTextCls:m,keyName:e.keyName,treeValList:e.treeValList,keyId:e.keyId,newTreeValList:e.newTreeValList,_$indexKey:i,$original:o.$original}}));return{keyName:a,treeValList:s,keyId:l,newTreeValList:o,$AC__152:u,$original:e.$original}})),Object.assign(this.__state,{anonymousState__temp3:b,loopArray1004:A,anonymousState__temp:R,skuTreeList:l,anonymousState__temp2:W,confirmBtnCls:Q,confirmBtnText:q}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){for(var e,n=arguments.length,o=Array(1<n?n-1:0),i=1;i<n;i++)o[i-1]=arguments[i];return this.$AF1Map[t]&&(e=this.$AF1Map)[t].apply(e,o)}},{key:"$AF3",value:function(t){}},{key:"$AF4",value:function(t){}},{key:"$AF5",value:function(t){}},{key:"$AF6",value:function(t){}}]),o=l=$,l.$$events=["$AF0","$AF1","$AF3","$AF4","$AF5","$AF6"],l.$$componentPath="pages/mall_fusion/product_detail/sku_selector",(e=o).defaultProps={iwxItem:{},onCloseAction:function(){},skuTreeList:[],skuInfoList:[]},Object(f.inject)("user")(Object(f.observer)(e)),Component(n(0).default.createComponent(e))},785:function(t,e,n){t.exports=n.p+"pages/mall_fusion/product_detail/sku_selector.wxml"}},[[3790,0,1,2,3]]]); 
 			}); 	require("pages/mall_fusion/product_detail/sku_selector.js");
 		__wxRoute = 'pages/mall_fusion/product_detail/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall_fusion/product_detail/index.js';	define("pages/mall_fusion/product_detail/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[596],{1507:function(t,e,o){o(397)},3355:function(t,e,o){o.r(e),o(1507),e=o(1);var s,a=o.n(e),i=(e=o(5),o.n(e)),n=(e=o(6),e=o.n(e),o(3)),r=o.n(n),p=(n=o(9),o.n(n)),c=(n=o(7),n=o.n(n),o(15)),u=o(0),h=o.n(u),d=o(20),l=o(13),_=o(10);function m(){var t,e;i()(this,m);for(var o=arguments.length,s=Array(o),a=0;a<o;a++)s[a]=arguments[a];return(e=t=r()(this,(e=m.__proto__||Object.getPrototypeOf(m)).call.apply(e,[this].concat(s)))).$usedState=["$compid__1819","barCode","itemNo","verNo","activityNo","isCheck","shoppingBagStore"],t.config={disableScroll:!0,allowsBounceVertical:"NO",navigationStyle:"custom",titlePenetrate:"YES",transparentTitle:"auto",navigationBarTitleText:_.a.getLang("","mall_fusion").mall_fusion_product_detail},t.setShareAppMessageFunc=function(e){t.shareAppMessageFunc=e},t.customComponents=["Detail"],r()(t,e)}s=u.Component,n()(m,s),e()(m,[{key:"_constructor",value:function(t){p()(m.prototype.__proto__||Object.getPrototypeOf(m.prototype),"_constructor",this).call(this,t),this.isDidShow=!1,this.verNum=0,this.state={barCode:"",itemNo:"",verNo:0,activityNo:"",isCheck:!1},this.$$refs=new h.a.RefsArray}},{key:"componentDidMount",value:function(){var t=this.$router.params,e=t.itemNo;this.setState({itemNo:e,barCode:t.barCode}),l.a.postUserBase({type:"show",eventId:"1.7.1.1",data:{goodsid:e,activityType:0}})}},{key:"componentDidShow",value:function(){this.verNum=this.verNum+1,this.setState({verNo:this.verNum})}},{key:"onShareAppMessage",value:function(t){return this.shareAppMessageFunc(t)}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.$prefix,e=(t=Object(u.genCompid)(t+"$compid__1819"),(t=a()(t,2))[0]),o=this.__state,s=o.itemNo,i=this.__props.shoppingBagStore||{};return u.propsManager.set({itemNo:void 0===s?"":s,barCode:o.barCode,departmentAddress:i.departmentAddress,setDepartmentSaleStrategy:i.setDepartmentSaleStrategy,setDepartmentAddress:i.setDepartmentAddress,setShareAppMessageFunc:this.setShareAppMessageFunc,verNo:o.verNo,activityNo:o.activityNo},t=t[1],e),Object.assign(this.__state,{$compid__1819:t}),this.__state}}]),s=n=m,n.$$events=[],n.$$componentPath="pages/mall_fusion/product_detail/index",e=s,e=Object(c.a)([Object(d.inject)("shoppingBagStore"),d.observer],e),Component(o(0).default.createComponent(e,!0))},397:function(t,e,o){t.exports=o.p+"pages/mall_fusion/product_detail/index.wxml"}},[[3355,0,1,2,3]]]); 
 			}); 	require("pages/mall_fusion/product_detail/index.js");
 	