/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx41=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx41:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx41 || [];
function gz$gwx41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_1)return __WXML_GLOBAL__.ops_cached.$gwx41_1
__WXML_GLOBAL__.ops_cached.$gwx41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx41_1);return __WXML_GLOBAL__.ops_cached.$gwx41_1
}
function gz$gwx41_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_2)return __WXML_GLOBAL__.ops_cached.$gwx41_2
__WXML_GLOBAL__.ops_cached.$gwx41_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'score']])
})(__WXML_GLOBAL__.ops_cached.$gwx41_2);return __WXML_GLOBAL__.ops_cached.$gwx41_2
}
function gz$gwx41_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_3)return __WXML_GLOBAL__.ops_cached.$gwx41_3
__WXML_GLOBAL__.ops_cached.$gwx41_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx41_3);return __WXML_GLOBAL__.ops_cached.$gwx41_3
}
function gz$gwx41_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_4)return __WXML_GLOBAL__.ops_cached.$gwx41_4
__WXML_GLOBAL__.ops_cached.$gwx41_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClick'])
Z([[12],[[6],[[7],[3,'computed']],[3,'rootClass']],[[5],[[9],[[8],'classPrefix',[[7],[3,'classPrefix']]],[[8],'name',[[7],[3,'name']]]]]])
Z([[12],[[6],[[7],[3,'computed']],[3,'rootStyle']],[[5],[[9],[[9],[[8],'customStyle',[[7],[3,'customStyle']]],[[8],'color',[[7],[3,'color']]]],[[8],'size',[[7],[3,'size']]]]]])
Z([[2,'||'],[[2,'!=='],[[7],[3,'info']],[1,null]],[[7],[3,'dot']]])
Z([3,'mtd-icon__info'])
Z([[7],[3,'dot']])
Z([[7],[3,'info']])
Z([[12],[[6],[[7],[3,'computed']],[3,'isImage']],[[5],[[7],[3,'name']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx41_4);return __WXML_GLOBAL__.ops_cached.$gwx41_4
}
function gz$gwx41_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_5)return __WXML_GLOBAL__.ops_cached.$gwx41_5
__WXML_GLOBAL__.ops_cached.$gwx41_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'&&'],[[2,'!=='],[[7],[3,'info']],[1,null]],[[2,'!=='],[[7],[3,'info']],[1,'']]],[[7],[3,'dot']]])
})(__WXML_GLOBAL__.ops_cached.$gwx41_5);return __WXML_GLOBAL__.ops_cached.$gwx41_5
}
function gz$gwx41_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_6)return __WXML_GLOBAL__.ops_cached.$gwx41_6
__WXML_GLOBAL__.ops_cached.$gwx41_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([a,[3,'custom-class '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'loading']],[[8],'vertical',[[7],[3,'vertical']]]]]])
Z([[7],[3,'showIcon']])
Z([[7],[3,'array12']])
Z([3,'index'])
Z([[2,'==='],[[7],[3,'type']],[1,'spinner']])
Z([3,'loading-icon'])
Z([[7],[3,'showLoadingText']])
Z([3,'mtd-loading__text'])
Z([[12],[[6],[[7],[3,'computed']],[3,'textStyle']],[[5],[[9],[[8],'textSize',[[7],[3,'textSize']]],[[8],'textColor',[[7],[3,'textColor']]]]]])
Z([[7],[3,'closable']])
Z([3,'onClose'])
Z([3,'close-icon'])
Z([3,'mtd-loading__close'])
Z([3,'close'])
})(__WXML_GLOBAL__.ops_cached.$gwx41_6);return __WXML_GLOBAL__.ops_cached.$gwx41_6
}
function gz$gwx41_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_7)return __WXML_GLOBAL__.ops_cached.$gwx41_7
__WXML_GLOBAL__.ops_cached.$gwx41_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'fixed']],[[7],[3,'placeholder']]])
Z([3,'preventTouchMove'])
Z([a,[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'navigation-bar']],[[8],'fixed',[[7],[3,'fixed']]]]],[3,' custom-class '],[[2,'?:'],[[7],[3,'border']],[1,'mtd-hairline--bottom'],[1,'']]])
Z([a,[[12],[[6],[[7],[3,'computed']],[3,'barStyle']],[[5],[[9],[[9],[[9],[[8],'zIndex',[[7],[3,'zIndex']]],[[8],'statusBarHeight',[[7],[3,'statusBarHeight']]]],[[8],'safeAreaInsetTop',[[7],[3,'safeAreaInsetTop']]]],[[8],'backgroundColor',[[7],[3,'backgroundColor']]]]]],[3,'; '],[[7],[3,'customStyle']]])
Z([3,'mtd-navigation-bar__content'])
Z([3,'onClickLeft'])
Z([3,'mtd-navigation-bar__left'])
Z([[2,'||'],[[7],[3,'leftArrow']],[[7],[3,'leftText']]])
Z([[7],[3,'leftArrow']])
Z([[2,'?:'],[[7],[3,'primaryStyle']],[[7],[3,'primaryFrontColor']],[1,'']])
Z([[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'navigation-bar__arrow']],[[8],'baseStyle',[[2,'!'],[[7],[3,'primaryStyle']]]]]])
Z([[2,'||'],[[7],[3,'leftIcon']],[1,'left']])
Z([3,'16px'])
Z([[7],[3,'leftText']])
Z([3,'left'])
Z([3,'mtd-navigation-bar__title title-class mtd-ellipsis'])
Z([[7],[3,'title']])
Z([[7],[3,'subTitle']])
Z([3,'title'])
Z([3,'onClickRight'])
Z([3,'mtd-navigation-bar__right'])
Z([[7],[3,'rightText']])
Z([3,'right'])
})(__WXML_GLOBAL__.ops_cached.$gwx41_7);return __WXML_GLOBAL__.ops_cached.$gwx41_7
}
function gz$gwx41_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_8)return __WXML_GLOBAL__.ops_cached.$gwx41_8
__WXML_GLOBAL__.ops_cached.$gwx41_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onRuleClick'])
Z([3,'banner-info'])
Z([3,'rule-link-expose'])
Z([3,'#f1c7b0'])
Z([3,'right-thick'])
Z([3,'22'])
})(__WXML_GLOBAL__.ops_cached.$gwx41_8);return __WXML_GLOBAL__.ops_cached.$gwx41_8
}
function gz$gwx41_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_9)return __WXML_GLOBAL__.ops_cached.$gwx41_9
__WXML_GLOBAL__.ops_cached.$gwx41_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isEnd']])
Z([3,'bottom-section'])
Z([[6],[[7],[3,'moreCityList']],[3,'length']])
Z([[7],[3,'moreCityList']])
Z([3,'cityId'])
Z([3,'handleCityClick'])
Z([3,'city-content'])
Z([[7],[3,'item']])
Z([[12],[[6],[[7],[3,'computed']],[3,'getExposeValLab']],[[5],[[7],[3,'item']]]])
Z([3,'bottom-city-item-expose'])
Z([[6],[[7],[3,'item']],[3,'itemAmount']])
Z([[2,'&&'],[[7],[3,'partnerList']],[[2,'>'],[[6],[[7],[3,'partnerList']],[3,'length']],[1,0]]])
Z([3,'partner-expose'])
Z([3,'goto-union-expose'])
})(__WXML_GLOBAL__.ops_cached.$gwx41_9);return __WXML_GLOBAL__.ops_cached.$gwx41_9
}
function gz$gwx41_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_10)return __WXML_GLOBAL__.ops_cached.$gwx41_10
__WXML_GLOBAL__.ops_cached.$gwx41_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z(z[0])
Z([3,'preventScroll'])
Z([3,'city-filter-container'])
Z([3,'handleClose'])
Z([3,'close'])
Z([3,'切换目的地'])
Z([1,201])
Z([3,'city-wrap'])
Z(z[8])
Z([[7],[3,'scrollIntoView']])
Z([3,'city-block'])
Z([3,'city-fast-filer-bock'])
Z([[2,'||'],[[7],[3,'locCity']],[[7],[3,'aroundCities']]])
Z([3,'city-fast-filter-wrap'])
Z([[7],[3,'locCity']])
Z([3,'handleCityClick'])
Z([3,'city-content'])
Z(z[15])
Z([3,'1'])
Z([[6],[[7],[3,'locCity']],[3,'itemAmount']])
Z([[7],[3,'aroundCities']])
Z([3,'cityId'])
Z(z[16])
Z(z[17])
Z([[7],[3,'item']])
Z(z[19])
Z([[6],[[7],[3,'item']],[3,'itemAmount']])
Z([[2,'&&'],[[7],[3,'hotCities']],[[6],[[7],[3,'hotCities']],[3,'length']]])
Z([[7],[3,'hotCities']])
Z(z[22])
Z(z[16])
Z(z[17])
Z(z[25])
Z(z[19])
Z(z[27])
Z([[2,'&&'],[[7],[3,'overseasHotCities']],[[6],[[7],[3,'overseasHotCities']],[3,'length']]])
Z([[7],[3,'overseasHotCities']])
Z(z[22])
Z(z[16])
Z(z[17])
Z(z[25])
Z([3,'4'])
Z(z[27])
Z([[2,'&&'],[[7],[3,'alphabetList']],[[6],[[7],[3,'alphabetList']],[3,'length']]])
Z([[7],[3,'alphabetList']])
Z([3,'item'])
Z([3,'city'])
Z([[6],[[7],[3,'alphabetMap']],[[7],[3,'item']]])
Z(z[22])
Z(z[16])
Z([3,'city-item'])
Z([[7],[3,'city']])
Z([3,'3'])
Z([[6],[[7],[3,'city']],[3,'itemAmount']])
Z([[6],[[7],[3,'city']],[3,'isNew']])
})(__WXML_GLOBAL__.ops_cached.$gwx41_10);return __WXML_GLOBAL__.ops_cached.$gwx41_10
}
function gz$gwx41_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_11)return __WXML_GLOBAL__.ops_cached.$gwx41_11
__WXML_GLOBAL__.ops_cached.$gwx41_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShopEmpty']])
Z([[7],[3,'valLab']])
Z([3,'empty-view-expose'])
})(__WXML_GLOBAL__.ops_cached.$gwx41_11);return __WXML_GLOBAL__.ops_cached.$gwx41_11
}
function gz$gwx41_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_12)return __WXML_GLOBAL__.ops_cached.$gwx41_12
__WXML_GLOBAL__.ops_cached.$gwx41_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[12],[[6],[[7],[3,'computed']],[3,'getExposeValLab']],[[5],[[9],[[9],[[8],'index',[[7],[3,'index']]],[[8],'text',[[7],[3,'text']]]],[[8],'tabName',[[7],[3,'tabName']]]]]])
Z([3,'filter-item-expose'])
Z([3,'handleClick'])
Z([a,[3,'filter-item '],[[2,'?:'],[[7],[3,'isActive']],[1,'active'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isSelected']],[1,'selected'],[1,'']]])
Z([a,[3,'min-width: '],[[7],[3,'minWidth']],[3,'px']])
Z([3,'filter-item-icon'])
Z([[2,'?:'],[[7],[3,'isActive']],[1,'triangle-up'],[1,'triangle-down']])
})(__WXML_GLOBAL__.ops_cached.$gwx41_12);return __WXML_GLOBAL__.ops_cached.$gwx41_12
}
function gz$gwx41_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_13)return __WXML_GLOBAL__.ops_cached.$gwx41_13
__WXML_GLOBAL__.ops_cached.$gwx41_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([[7],[3,'multiList']])
Z([3,'index'])
Z([a,[3,'item-list '],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,1]],[1,'second'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,2]],[1,'third'],[1,'']]])
Z([a,[3,'list-'],[[7],[3,'index']]])
Z([3,'idx'])
Z([3,'subItem'])
Z([[7],[3,'item']])
Z([3,'idKey'])
Z([3,'onClickItem'])
Z([a,[3,'filter-item '],[[2,'?:'],[[2,'==='],[[7],[3,'idx']],[[6],[[7],[3,'selectIdxArr']],[[7],[3,'index']]]],[1,'active'],[1,'']],z[3][3],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'subItem']],[3,'list']],[[6],[[6],[[7],[3,'subItem']],[3,'list']],[3,'length']]],[1,'parent'],[1,'']]])
Z([[7],[3,'idx']])
Z(z[4][2])
Z([[12],[[6],[[7],[3,'computed']],[3,'getExposeValLab']],[[5],[[9],[[9],[[8],'title',[[6],[[7],[3,'subItem']],[[7],[3,'nameKey']]]],[[8],'index',[[7],[3,'index']]]],[[8],'tabName',[[7],[3,'tabName']]]]]])
Z([[2,'+'],[1,'filter-list-item-expose-'],[[7],[3,'index']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showCount']],[[2,'==='],[[6],[[7],[3,'multiList']],[3,'length']],[1,1]]],[[6],[[7],[3,'subItem']],[3,'total']]])
})(__WXML_GLOBAL__.ops_cached.$gwx41_13);return __WXML_GLOBAL__.ops_cached.$gwx41_13
}
function gz$gwx41_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_14)return __WXML_GLOBAL__.ops_cached.$gwx41_14
__WXML_GLOBAL__.ops_cached.$gwx41_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[6],[[7],[3,'item']],[3,'recommendReasonList']],[3,'length']])
Z([1,true])
Z([3,'handleRecommendReasonChange'])
Z(z[1])
Z([3,'recommand-swiper'])
Z([3,'2400'])
Z(z[1])
Z([3,'recommendIndex'])
Z([3,'recommendReason'])
Z([[6],[[7],[3,'item']],[3,'recommendReasonList']])
Z(z[7])
Z([3,'handleRecommendClick'])
Z([3,'handleRecommendTouchMove'])
Z([3,'recommand-item'])
Z([[7],[3,'recommendIndex']])
Z([3,'height: 100%;'])
Z([[2,'!=='],[[7],[3,'recommendReasonIndex']],[[7],[3,'recommendIndex']]])
Z([[12],[[6],[[7],[3,'computed']],[3,'getRecommendExposeValLab']],[[5],[[9],[[8],'index',[[7],[3,'recommendIndex']]],[[8],'item',[[7],[3,'item']]]]]])
Z([3,'shop-item-recommend-expose'])
Z([[6],[[7],[3,'item']],[3,'shopId']])
})(__WXML_GLOBAL__.ops_cached.$gwx41_14);return __WXML_GLOBAL__.ops_cached.$gwx41_14
}
function gz$gwx41_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_15)return __WXML_GLOBAL__.ops_cached.$gwx41_15
__WXML_GLOBAL__.ops_cached.$gwx41_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx41_15);return __WXML_GLOBAL__.ops_cached.$gwx41_15
}
function gz$gwx41_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_16)return __WXML_GLOBAL__.ops_cached.$gwx41_16
__WXML_GLOBAL__.ops_cached.$gwx41_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[12],[[6],[[7],[3,'computed']],[3,'getExposeValLab']],[[5],[[9],[[9],[[9],[[8],'valLab',[[7],[3,'valLab']]],[[8],'item',[[7],[3,'item']]]],[[8],'swiperPageIndex',[[7],[3,'swiperPageIndex']]]],[[8],'_recommendReasonIndex',[[7],[3,'_recommendReasonIndex']]]]]])
Z([3,'shop-item-expose'])
Z([[6],[[7],[3,'item']],[3,'shopId']])
Z([3,'handleShopClick'])
Z([3,'shopitem-wrap'])
Z([3,'shopitem-block'])
Z([3,'head-wrap'])
Z([3,'handleSwiperPageChange'])
Z([1,true])
Z([3,'head-pic-swiper'])
Z([[7],[3,'swiperPageIndex']])
Z([3,'picIndex'])
Z([3,'picUrl'])
Z([[6],[[7],[3,'item']],[3,'picUrlList']])
Z(z[11])
Z([3,'height: 100%;'])
Z([[2,'!=='],[[7],[3,'picIndex']],[[7],[3,'swiperPageIndex']]])
Z([[12],[[6],[[7],[3,'computed']],[3,'getImageExposeValLab']],[[5],[[9],[[8],'index',[[7],[3,'picIndex']]],[[8],'item',[[7],[3,'item']]]]]])
Z([3,'shop-item-image-expose'])
Z(z[2])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'picUrlList']],[3,'length']],[1,1]])
Z([3,'goShopDetail'])
Z([3,'handleRecommendReasonChange'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'markedShop']])
Z(z[0])
Z([3,'shop-item-info-expose'])
Z(z[2])
Z([3,'handleShopInfoClick'])
Z([3,'info-wrap'])
Z([3,'shop-name-wrapper'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'power']],[1,2]])
Z([[12],[[6],[[7],[3,'computed']],[3,'showIcons']],[[5],[[5],[[7],[3,'item']]],[1,'booking']]])
Z([[12],[[6],[[7],[3,'computed']],[3,'showIcons']],[[5],[[5],[[7],[3,'item']]],[1,'queue']]])
Z([3,'desc-content'])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'shopStar']],[[6],[[7],[3,'item']],[3,'priceStr']]])
Z([3,'desc-wrapper'])
Z([[6],[[7],[3,'item']],[3,'shopStar']])
Z([[6],[[7],[3,'item']],[3,'fiveScore']])
Z(z[37])
Z([[6],[[7],[3,'item']],[3,'price']])
Z(z[36])
Z([[6],[[7],[3,'item']],[3,'mainCategoryName']])
Z([[6],[[7],[3,'item']],[3,'mainRegionName']])
Z([[7],[3,'distanceStr']])
Z(z[36])
Z([[7],[3,'showShopTags']])
Z([[7],[3,'showIncludeYear']])
})(__WXML_GLOBAL__.ops_cached.$gwx41_16);return __WXML_GLOBAL__.ops_cached.$gwx41_16
}
function gz$gwx41_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_17)return __WXML_GLOBAL__.ops_cached.$gwx41_17
__WXML_GLOBAL__.ops_cached.$gwx41_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'isImmersive']],[1,'transparent'],[1,'#fff']])
Z([3,'handleClose'])
Z([3,'position: absolute; width: 100%;'])
Z([[2,'!'],[[7],[3,'isImmersive']]])
Z([[7],[3,'isImmersive']])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx41_17);return __WXML_GLOBAL__.ops_cached.$gwx41_17
}
function gz$gwx41_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_18)return __WXML_GLOBAL__.ops_cached.$gwx41_18
__WXML_GLOBAL__.ops_cached.$gwx41_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'offsetTop']])
Z([3,'filter-wrapper'])
Z([3,'filter-container'])
Z([3,'filter-block'])
Z([[12],[[6],[[7],[3,'computed']],[3,'getExposeValLab']],[[5],[[8],'title',[[7],[3,'cityName']]]]])
Z([3,'city-change-expose'])
Z([3,'clickFilterItem'])
Z([3,'city'])
Z([[6],[[7],[3,'CONTENT_TYPE']],[3,'CITY']])
Z([3,'triangle-icon'])
Z([3,'triangle-down'])
Z(z[6])
Z([3,'REGION'])
Z([1,0])
Z([[2,'==='],[[7],[3,'contentType']],[[6],[[7],[3,'CONTENT_TYPE']],[3,'REGION']]])
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'FILTER_DEFAULT_SELECTION']],[3,'REGION']],[[6],[[7],[3,'filterData']],[3,'regionName']]],[[2,'!=='],[[6],[[7],[3,'FILTER_DEFAULT_TEXT']],[3,'REGION']],[[6],[[7],[3,'filterData']],[3,'regionName']]]])
Z([3,'区域'])
Z([[6],[[7],[3,'filterData']],[3,'regionName']])
Z(z[6])
Z([3,'CATEGORY'])
Z([1,1])
Z([[2,'==='],[[7],[3,'contentType']],[[6],[[7],[3,'CONTENT_TYPE']],[3,'CATEGORY']]])
Z([[2,'&&'],[[2,'!=='],[[6],[[6],[[7],[3,'FILTER_DEFAULT_SELECTION']],[3,'CATEGORY']],[3,'MUST_EAT']],[[6],[[7],[3,'filterData']],[3,'categoryName']]],[[2,'!=='],[[6],[[6],[[7],[3,'FILTER_DEFAULT_TEXT']],[3,'CATEGORY']],[3,'MUST_EAT']],[[6],[[7],[3,'filterData']],[3,'categoryName']]]])
Z([3,'分类'])
Z([[6],[[7],[3,'filterData']],[3,'categoryName']])
Z(z[6])
Z([3,'SORT'])
Z([1,2])
Z([[2,'==='],[[7],[3,'contentType']],[[6],[[7],[3,'CONTENT_TYPE']],[3,'SORT']]])
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'FILTER_DEFAULT_SELECTION']],[3,'SORT']],[[6],[[7],[3,'filterData']],[3,'sortName']]],[[2,'!=='],[[6],[[7],[3,'FILTER_DEFAULT_TEXT']],[3,'SORT']],[[6],[[7],[3,'filterData']],[3,'sortName']]]])
Z([3,'72'])
Z([3,'排序'])
Z([[6],[[7],[3,'filterData']],[3,'sortName']])
Z([[6],[[7],[3,'cityList']],[3,'alphabetList']])
Z([[6],[[7],[3,'cityList']],[3,'alphabetMap']])
Z([[6],[[7],[3,'cityList']],[3,'aroundCities']])
Z([3,'handleCityChange'])
Z([3,'handleClose'])
Z([[6],[[7],[3,'cityList']],[3,'hotCities']])
Z([[2,'==='],[[7],[3,'contentType']],[[6],[[7],[3,'CONTENT_TYPE']],[3,'CITY']]])
Z([[6],[[7],[3,'cityList']],[3,'locCity']])
Z([[6],[[7],[3,'cityList']],[3,'overseasHotCities']])
Z([3,'handleRegionChange'])
Z(z[37])
Z([1,3])
Z([3,'regionId'])
Z(z[14])
Z([[6],[[7],[3,'filterData']],[3,'regionList']])
Z([3,'regionName'])
Z([[4],[[5],[[5],[[5],[[8],'id',[[6],[[7],[3,'filterData']],[3,'firstRegionId']]]],[[9],[[8],'id',[[6],[[7],[3,'filterData']],[3,'secondRegionId']]],[[8],'type',[[6],[[7],[3,'filterData']],[3,'secondRegionType']]]]],[[9],[[8],'id',[[6],[[7],[3,'filterData']],[3,'thirdRegionId']]],[[8],'type',[[6],[[7],[3,'filterData']],[3,'thirdRegionType']]]]]])
Z(z[16])
Z([3,'type'])
Z([3,'handleCategoryChange'])
Z(z[37])
Z(z[20])
Z([3,'categoryId'])
Z(z[21])
Z([[6],[[7],[3,'filterData']],[3,'categoryList']])
Z([3,'categoryName'])
Z([[4],[[5],[[6],[[7],[3,'filterData']],[3,'firstCategoryId']]]])
Z([[2,'!'],[[6],[[7],[3,'filterData']],[3,'regionId']]])
Z(z[23])
Z([3,'handleSortChange'])
Z(z[37])
Z(z[20])
Z([3,'sortId'])
Z(z[28])
Z([[6],[[7],[3,'filterData']],[3,'sortList']])
Z([3,'sortName'])
Z([[4],[[5],[[6],[[7],[3,'filterData']],[3,'sortId']]]])
Z(z[31])
})(__WXML_GLOBAL__.ops_cached.$gwx41_18);return __WXML_GLOBAL__.ops_cached.$gwx41_18
}
function gz$gwx41_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_19)return __WXML_GLOBAL__.ops_cached.$gwx41_19
__WXML_GLOBAL__.ops_cached.$gwx41_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'shopList']],[3,'length']]],[[2,'!'],[[6],[[7],[3,'extraShopList']],[3,'length']]]],[[6],[[7],[3,'shopInfo']],[3,'isEnd']]])
Z([[12],[[6],[[7],[3,'computed']],[3,'getEmptyExposeValLab']],[[5],[[8],'filter',[[7],[3,'filter']]]]])
Z([[7],[3,'shopList']])
Z([3,'index'])
Z([[12],[[6],[[7],[3,'computed']],[3,'getShopItemParams']],[[5],[[9],[[9],[[8],'shopInfo',[[7],[3,'shopInfo']]],[[8],'filter',[[7],[3,'filter']]]],[[8],'isExtra',[1,false]]]]])
Z([[7],[3,'item']])
Z([[2,'+'],[[2,'+'],[[2,'+'],[[6],[[7],[3,'baseInfo']],[3,'originCityName']],[1,'暂无更多，为你推荐']],[[6],[[7],[3,'baseInfo']],[3,'cityName']]],[1,'其他区域必吃餐厅']])
Z([[7],[3,'extraShopList']])
Z([[6],[[7],[3,'shopInfo']],[3,'recommendTips']])
Z(z[2])
Z(z[7])
Z(z[3])
Z([[12],[[6],[[7],[3,'computed']],[3,'getShopItemParams']],[[5],[[9],[[9],[[8],'shopInfo',[[7],[3,'shopInfo']]],[[8],'filter',[[7],[3,'filter']]]],[[8],'isExtra',[1,true]]]]])
Z(z[5])
Z([[2,'!'],[[6],[[7],[3,'shopInfo']],[3,'isEnd']]])
Z([3,'#f63'])
Z([3,'large'])
Z([3,'handleCityChange'])
Z([[6],[[7],[3,'shopInfo']],[3,'isEnd']])
Z([[6],[[7],[3,'cityList']],[3,'moreCities']])
Z([[6],[[7],[3,'baseInfo']],[3,'partnerList']])
Z([3,'2024大众点评必吃榜首席合作伙伴'])
})(__WXML_GLOBAL__.ops_cached.$gwx41_19);return __WXML_GLOBAL__.ops_cached.$gwx41_19
}
function gz$gwx41_20(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_20)return __WXML_GLOBAL__.ops_cached.$gwx41_20
__WXML_GLOBAL__.ops_cached.$gwx41_20=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleModuleClick'])
Z([3,'handleModuleView'])
Z([3,'container'])
Z([3,'handleClose'])
Z([3,'title-bar'])
Z([[7],[3,'isImmersive']])
Z([3,'必吃榜'])
Z([3,'getMoreShopInfo'])
Z([3,'scroll-view'])
Z([3,'shop-list-scroll-view'])
Z([1,150])
Z([[7],[3,'scrollViewTop']])
Z([3,'true'])
Z([3,'handleRuleClick'])
Z([[2,'||'],[[6],[[7],[3,'baseInfo']],[3,'headImgUrl']],[1,'https://p1.meituan.net/travelcube/3ea608be0ba8dca2650089e860747a59525418.png']])
Z([3,'banner-wrapper'])
Z([3,'handleCategoryChange'])
Z([3,'handleCityChange'])
Z([3,'handleRegionChange'])
Z([3,'handleFilterScrollToTop'])
Z([3,'handleSortChange'])
Z([[7],[3,'cityList']])
Z([[6],[[7],[3,'baseInfo']],[3,'cityName']])
Z([[7],[3,'filter']])
Z([3,'filter'])
Z([[7],[3,'filterOffsetTop']])
Z([[7],[3,'baseInfo']])
Z(z[17])
Z(z[21])
Z(z[23])
Z([3,'shop-list'])
Z([[7],[3,'shopInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx41_20);return __WXML_GLOBAL__.ops_cached.$gwx41_20
}
__WXML_GLOBAL__.ops_set.$gwx41=z;
__WXML_GLOBAL__.ops_init.$gwx41=true;
var nv_require=function(){var nnm={"p_./packages/rankings/components/common/sticky/index.wxs":np_0,"p_./packages/rankings/components/mtd-mp/icon/index.wxs":np_1,"p_./packages/rankings/components/mtd-mp/loading/index.wxs":np_2,"p_./packages/rankings/components/mtd-mp/navigation-bar/index.wxs":np_3,"p_./packages/rankings/components/mtd-mp/wxs/add-unit.wxs":np_4,"p_./packages/rankings/components/mtd-mp/wxs/array.wxs":np_5,"p_./packages/rankings/components/mtd-mp/wxs/bem.wxs":np_6,"p_./packages/rankings/components/mtd-mp/wxs/memoize.wxs":np_7,"p_./packages/rankings/components/mtd-mp/wxs/object.wxs":np_8,"p_./packages/rankings/components/mtd-mp/wxs/style.wxs":np_9,"p_./packages/rankings/components/mtd-mp/wxs/utils.wxs":np_10,"p_./packages/rankings/components/must-series/bottom-section/index.wxs":np_11,"p_./packages/rankings/components/must-series/filter-item/index.wxs":np_12,"p_./packages/rankings/components/must-series/filter-list/index.wxs":np_13,"p_./packages/rankings/components/must-series/recommend-list/index.wxs":np_14,"p_./packages/rankings/components/must-series/shop-item/index.wxs":np_15,"p_./packages/rankings/pages/must-eat-ranking-list/components/filter/index.wxs":np_16,"p_./packages/rankings/pages/must-eat-ranking-list/components/shop-list/index.wxs":np_17,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./packages/rankings/components/common/sticky/index.wxml']={};
f_['./packages/rankings/components/common/sticky/index.wxml']['computed'] =f_['./packages/rankings/components/common/sticky/index.wxs'] || nv_require("p_./packages/rankings/components/common/sticky/index.wxs");
f_['./packages/rankings/components/common/sticky/index.wxml']['computed']();

f_['./packages/rankings/components/common/sticky/index.wxs'] = nv_require("p_./packages/rankings/components/common/sticky/index.wxs");
function np_0(){var nv_module={nv_exports:{}};function nv_wrapStyle(nv_data){if (nv_data.nv_fixed){return('top: ' + nv_data.nv_offsetTop + 'px;')};return('')};function nv_containerStyle(nv_data){if (nv_data.nv_fixed){return('height: ' + nv_data.nv_height + 'px; z-index: ' + nv_data.nv_zIndex + ';')};return('')};nv_module.nv_exports = ({nv_wrapStyle:nv_wrapStyle,nv_containerStyle:nv_containerStyle,});return nv_module.nv_exports;}

f_['./packages/rankings/components/mtd-mp/icon/index.wxml']={};
f_['./packages/rankings/components/mtd-mp/icon/index.wxml']['computed'] =f_['./packages/rankings/components/mtd-mp/icon/index.wxs'] || nv_require("p_./packages/rankings/components/mtd-mp/icon/index.wxs");
f_['./packages/rankings/components/mtd-mp/icon/index.wxml']['computed']();

f_['./packages/rankings/components/mtd-mp/icon/index.wxs'] = nv_require("p_./packages/rankings/components/mtd-mp/icon/index.wxs");
function np_1(){var nv_module={nv_exports:{}};var nv_style = nv_require('p_./packages/rankings/components/mtd-mp/wxs/style.wxs')();var nv_addUnit = nv_require('p_./packages/rankings/components/mtd-mp/wxs/add-unit.wxs')();function nv_isImage(nv_name){return(nv_name.nv_indexOf('/') !== -1)};function nv_rootClass(nv_data){var nv_classes = ['custom-class'];if (nv_data.nv_classPrefix != null){nv_classes.nv_push(nv_data.nv_classPrefix)};if (nv_isImage(nv_data.nv_name)){nv_classes.nv_push('mtd-icon--image')} else if (nv_data.nv_classPrefix != null){nv_classes.nv_push(nv_data.nv_classPrefix + '-' + nv_data.nv_name)};return(nv_classes.nv_join(' '))};function nv_rootStyle(nv_data){return(nv_style([({nv_color:nv_data.nv_color,'nv_font-size':nv_addUnit(nv_data.nv_size),}),nv_data.nv_customStyle]))};nv_module.nv_exports = ({nv_isImage:nv_isImage,nv_rootClass:nv_rootClass,nv_rootStyle:nv_rootStyle,});return nv_module.nv_exports;}

f_['./packages/rankings/components/mtd-mp/info/index.wxml']={};
f_['./packages/rankings/components/mtd-mp/info/index.wxml']['utils'] =f_['./packages/rankings/components/mtd-mp/wxs/utils.wxs'] || nv_require("p_./packages/rankings/components/mtd-mp/wxs/utils.wxs");
f_['./packages/rankings/components/mtd-mp/info/index.wxml']['utils']();

f_['./packages/rankings/components/mtd-mp/loading/index.wxml']={};
f_['./packages/rankings/components/mtd-mp/loading/index.wxml']['utils'] =f_['./packages/rankings/components/mtd-mp/wxs/utils.wxs'] || nv_require("p_./packages/rankings/components/mtd-mp/wxs/utils.wxs");
f_['./packages/rankings/components/mtd-mp/loading/index.wxml']['utils']();
f_['./packages/rankings/components/mtd-mp/loading/index.wxml']['computed'] =f_['./packages/rankings/components/mtd-mp/loading/index.wxs'] || nv_require("p_./packages/rankings/components/mtd-mp/loading/index.wxs");
f_['./packages/rankings/components/mtd-mp/loading/index.wxml']['computed']();

f_['./packages/rankings/components/mtd-mp/loading/index.wxs'] = nv_require("p_./packages/rankings/components/mtd-mp/loading/index.wxs");
function np_2(){var nv_module={nv_exports:{}};var nv_style = nv_require('p_./packages/rankings/components/mtd-mp/wxs/style.wxs')();var nv_addUnit = nv_require('p_./packages/rankings/components/mtd-mp/wxs/add-unit.wxs')();function nv_spinnerStyle(nv_data){if (nv_data.nv_size === 'large'){nv_data.nv_size = '22.8px'} else if (nv_data.nv_size === 'small'){nv_data.nv_size = '17.1px'} else {nv_data.nv_size = nv_data.nv_size};return(nv_style(({nv_color:nv_data.nv_color,nv_width:nv_addUnit(nv_data.nv_size),nv_height:nv_addUnit(nv_data.nv_size),})))};function nv_textStyle(nv_data){return(nv_style(({'nv_font-size':nv_addUnit(nv_data.nv_textSize),nv_color:nv_data.nv_textColor ? nv_data.nv_textColor:'',})))};nv_module.nv_exports = ({nv_spinnerStyle:nv_spinnerStyle,nv_textStyle:nv_textStyle,});return nv_module.nv_exports;}

f_['./packages/rankings/components/mtd-mp/navigation-bar/index.wxml']={};
f_['./packages/rankings/components/mtd-mp/navigation-bar/index.wxml']['utils'] =f_['./packages/rankings/components/mtd-mp/wxs/utils.wxs'] || nv_require("p_./packages/rankings/components/mtd-mp/wxs/utils.wxs");
f_['./packages/rankings/components/mtd-mp/navigation-bar/index.wxml']['utils']();
f_['./packages/rankings/components/mtd-mp/navigation-bar/index.wxml']['computed'] =f_['./packages/rankings/components/mtd-mp/navigation-bar/index.wxs'] || nv_require("p_./packages/rankings/components/mtd-mp/navigation-bar/index.wxs");
f_['./packages/rankings/components/mtd-mp/navigation-bar/index.wxml']['computed']();

f_['./packages/rankings/components/mtd-mp/navigation-bar/index.wxs'] = nv_require("p_./packages/rankings/components/mtd-mp/navigation-bar/index.wxs");
function np_3(){var nv_module={nv_exports:{}};var nv_style = nv_require('p_./packages/rankings/components/mtd-mp/wxs/style.wxs')();function nv_barStyle(nv_data){return(nv_style(({'nv_z-index':nv_data.nv_zIndex,'nv_padding-top':nv_data.nv_safeAreaInsetTop ? nv_data.nv_statusBarHeight + 'px':0,'nv_background-color':nv_data.nv_backgroundColor || '#fff',})))};function nv_primaryStyle(nv_primaryStyle,nv_color){return(nv_style(({'nv_color':nv_primaryStyle ? nv_color:'',})))};nv_module.nv_exports = ({nv_barStyle:nv_barStyle,nv_primaryStyle:nv_primaryStyle,});return nv_module.nv_exports;}

f_['./packages/rankings/components/mtd-mp/wxs/add-unit.wxs'] = nv_require("p_./packages/rankings/components/mtd-mp/wxs/add-unit.wxs");
function np_4(){var nv_module={nv_exports:{}};var nv_REGEXP = nv_getRegExp('^-?\x5cd+(\x5c.\x5cd+)?$');var nv_MMP_REGEXP = nv_getRegExp('^-?\\x5cd+(\\x5c.\\x5cd+)?$');function nv_addUnit(nv_value){if (nv_value == null){return(undefined)};return((nv_REGEXP.nv_test('' + nv_value) || nv_MMP_REGEXP.nv_test('' + nv_value)) ? nv_value + 'px':nv_value)};nv_module.nv_exports = nv_addUnit;return nv_module.nv_exports;}

f_['./packages/rankings/components/mtd-mp/wxs/array.wxs'] = nv_require("p_./packages/rankings/components/mtd-mp/wxs/array.wxs");
function np_5(){var nv_module={nv_exports:{}};function nv_isArray(nv_array){return(nv_array && typeof nv_array === 'object' && (nv_array.nv_length || nv_array.nv_length === 0))};nv_module.nv_exports.nv_isArray = nv_isArray;return nv_module.nv_exports;}

f_['./packages/rankings/components/mtd-mp/wxs/bem.wxs'] = nv_require("p_./packages/rankings/components/mtd-mp/wxs/bem.wxs");
function np_6(){var nv_module={nv_exports:{}};var nv_array = nv_require('p_./packages/rankings/components/mtd-mp/wxs/array.wxs')();var nv_object = nv_require('p_./packages/rankings/components/mtd-mp/wxs/object.wxs')();var nv_PREFIX = 'mtd-';function nv_join(nv_name,nv_mods){nv_name = nv_PREFIX + nv_name;nv_mods = nv_mods.nv_map((function (nv_mod){return(nv_name + '--' + nv_mod)}));nv_mods.nv_unshift(nv_name);return(nv_mods.nv_join(' '))};function nv_traversing(nv_mods,nv_conf){if (!nv_conf){return};if (typeof nv_conf === 'string' || typeof nv_conf === 'number'){nv_mods.nv_push(nv_conf)} else if (nv_array.nv_isArray(nv_conf)){nv_conf.nv_forEach((function (nv_item){nv_traversing(nv_mods,nv_item)}))} else if (typeof nv_conf === 'object'){nv_object.nv_keys(nv_conf).nv_forEach((function (nv_key){nv_conf[((nt_0=(nv_key),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))] && nv_mods.nv_push(nv_key)}))}};function nv_bem(nv_name,nv_conf){var nv_mods = [];nv_traversing(nv_mods,nv_conf);return(nv_join(nv_name,nv_mods))};nv_module.nv_exports = nv_bem;return nv_module.nv_exports;}

f_['./packages/rankings/components/mtd-mp/wxs/memoize.wxs'] = nv_require("p_./packages/rankings/components/mtd-mp/wxs/memoize.wxs");
function np_7(){var nv_module={nv_exports:{}};function nv_isPrimitive(nv_value){var nv_type = typeof nv_value;return((nv_type === 'boolean' || nv_type === 'number' || nv_type === 'string' || nv_type === 'undefined' || nv_value === null))};function nv_call(nv_fn,nv_args){if (nv_args.nv_length === 2){return(nv_fn(nv_args[(0)],nv_args[(1)]))};if (nv_args.nv_length === 1){return(nv_fn(nv_args[(0)]))};return(nv_fn())};function nv_serializer(nv_args){if (nv_args.nv_length === 1 && nv_isPrimitive(nv_args[(0)])){return(nv_args[(0)])};var nv_obj = ({});for(var nv_i = 0;nv_i < nv_args.nv_length;nv_i++){nv_obj[((nt_5=('key' + nv_i),null==nt_5?undefined:'number'=== typeof nt_5?nt_5:"nv_"+nt_5))] = nv_args[((nt_6=(nv_i),null==nt_6?undefined:'number'=== typeof nt_6?nt_6:"nv_"+nt_6))]};return(nv_JSON.nv_stringify(nv_obj))};function nv_memoize(nv_fn){arguments.nv_length=arguments.length;var nv_cache = ({});return((function (){arguments.nv_length=arguments.length;var nv_key = nv_serializer(arguments);if (nv_cache[((nt_7=(nv_key),null==nt_7?undefined:'number'=== typeof nt_7?nt_7:"nv_"+nt_7))] === undefined){nv_cache[((nt_8=(nv_key),null==nt_8?undefined:'number'=== typeof nt_8?nt_8:"nv_"+nt_8))] = nv_call(nv_fn,arguments)};return(nv_cache[((nt_9=(nv_key),null==nt_9?undefined:'number'=== typeof nt_9?nt_9:"nv_"+nt_9))])}))};nv_module.nv_exports = nv_memoize;return nv_module.nv_exports;}

f_['./packages/rankings/components/mtd-mp/wxs/object.wxs'] = nv_require("p_./packages/rankings/components/mtd-mp/wxs/object.wxs");
function np_8(){var nv_module={nv_exports:{}};var nv_REGEXP = nv_getRegExp('{|}|\x22','g');function nv_keys(nv_obj){return(nv_JSON.nv_stringify(nv_obj).nv_replace(nv_REGEXP,'').nv_split(',').nv_map((function (nv_item){return(nv_item.nv_split(':')[(0)])})))};nv_module.nv_exports.nv_keys = nv_keys;return nv_module.nv_exports;}

f_['./packages/rankings/components/mtd-mp/wxs/style.wxs'] = nv_require("p_./packages/rankings/components/mtd-mp/wxs/style.wxs");
function np_9(){var nv_module={nv_exports:{}};var nv_object = nv_require('p_./packages/rankings/components/mtd-mp/wxs/object.wxs')();var nv_array = nv_require('p_./packages/rankings/components/mtd-mp/wxs/array.wxs')();function nv_style(nv_styles){if (nv_array.nv_isArray(nv_styles)){return(nv_styles.nv_filter((function (nv_item){return(nv_item != null && nv_item !== '')})).nv_map((function (nv_item){return(nv_style(nv_item))})).nv_join(';'))};if (nv_styles && 'object' === typeof nv_styles){return(nv_object.nv_keys(nv_styles).nv_filter((function (nv_key){return(nv_styles[((nt_0=(nv_key),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))] != null && nv_styles[((nt_1=(nv_key),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))] !== '')})).nv_map((function (nv_key){return([nv_key,[nv_styles[((nt_2=(nv_key),null==nt_2?undefined:'number'=== typeof nt_2?nt_2:"nv_"+nt_2))]]].nv_join(':'))})).nv_join(';'))};return(nv_styles)};nv_module.nv_exports = nv_style;return nv_module.nv_exports;}

f_['./packages/rankings/components/mtd-mp/wxs/utils.wxs'] = nv_require("p_./packages/rankings/components/mtd-mp/wxs/utils.wxs");
function np_10(){var nv_module={nv_exports:{}};var nv_bem = nv_require('p_./packages/rankings/components/mtd-mp/wxs/bem.wxs')();var nv_memoize = nv_require('p_./packages/rankings/components/mtd-mp/wxs/memoize.wxs')();var nv_addUnit = nv_require('p_./packages/rankings/components/mtd-mp/wxs/add-unit.wxs')();nv_module.nv_exports = ({nv_bem:nv_memoize(nv_bem),nv_memoize:nv_memoize,nv_addUnit:nv_addUnit,});return nv_module.nv_exports;}

f_['./packages/rankings/components/must-series/bottom-section/index.wxml']={};
f_['./packages/rankings/components/must-series/bottom-section/index.wxml']['computed'] =f_['./packages/rankings/components/must-series/bottom-section/index.wxs'] || nv_require("p_./packages/rankings/components/must-series/bottom-section/index.wxs");
f_['./packages/rankings/components/must-series/bottom-section/index.wxml']['computed']();

f_['./packages/rankings/components/must-series/bottom-section/index.wxs'] = nv_require("p_./packages/rankings/components/must-series/bottom-section/index.wxs");
function np_11(){var nv_module={nv_exports:{}};function nv_getExposeValLab(nv_item){return(({nv_custom:({nv_city_id:nv_item.nv_cityId,}),}))};nv_module.nv_exports = ({nv_getExposeValLab:nv_getExposeValLab,});return nv_module.nv_exports;}

f_['./packages/rankings/components/must-series/filter-item/index.wxml']={};
f_['./packages/rankings/components/must-series/filter-item/index.wxml']['computed'] =f_['./packages/rankings/components/must-series/filter-item/index.wxs'] || nv_require("p_./packages/rankings/components/must-series/filter-item/index.wxs");
f_['./packages/rankings/components/must-series/filter-item/index.wxml']['computed']();

f_['./packages/rankings/components/must-series/filter-item/index.wxs'] = nv_require("p_./packages/rankings/components/must-series/filter-item/index.wxs");
function np_12(){var nv_module={nv_exports:{}};function nv_getExposeValLab(nv_item){return(({nv_index:nv_item.nv_index,nv_title:nv_item.nv_text,nv_custom:({nv_tab_name:nv_item.nv_tabName,}),}))};nv_module.nv_exports = ({nv_getExposeValLab:nv_getExposeValLab,});return nv_module.nv_exports;}

f_['./packages/rankings/components/must-series/filter-list/index.wxml']={};
f_['./packages/rankings/components/must-series/filter-list/index.wxml']['computed'] =f_['./packages/rankings/components/must-series/filter-list/index.wxs'] || nv_require("p_./packages/rankings/components/must-series/filter-list/index.wxs");
f_['./packages/rankings/components/must-series/filter-list/index.wxml']['computed']();

f_['./packages/rankings/components/must-series/filter-list/index.wxs'] = nv_require("p_./packages/rankings/components/must-series/filter-list/index.wxs");
function np_13(){var nv_module={nv_exports:{}};function nv_getExposeValLab(nv_item){return(({nv_title:nv_item.nv_title,nv_index:nv_item.nv_index,nv_region_id:'-999',nv_custom:({nv_tab_name:nv_item.nv_tabName,nv_region_name:'-999',nv_sub_theme_id:'-999',nv_region_level:1,nv_theme_id:'-999',}),}))};nv_module.nv_exports = ({nv_getExposeValLab:nv_getExposeValLab,});return nv_module.nv_exports;}

f_['./packages/rankings/components/must-series/recommend-list/index.wxml']={};
f_['./packages/rankings/components/must-series/recommend-list/index.wxml']['computed'] =f_['./packages/rankings/components/must-series/recommend-list/index.wxs'] || nv_require("p_./packages/rankings/components/must-series/recommend-list/index.wxs");
f_['./packages/rankings/components/must-series/recommend-list/index.wxml']['computed']();

f_['./packages/rankings/components/must-series/recommend-list/index.wxs'] = nv_require("p_./packages/rankings/components/must-series/recommend-list/index.wxs");
function np_14(){var nv_module={nv_exports:{}};function nv_getRecommendExposeValLab(nv_params){var nv_item = nv_params.nv_item;var nv_index = nv_params.nv_index;var nv_title = nv_item.nv_recommendReasonList ? nv_item.nv_recommendReasonList[((nt_0=(nv_index),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))]:'';return(({nv_shopuuid:nv_item.nv_shopUuid || nv_item.nv_shopId,nv_index:nv_index,nv_poi_id:nv_item.nv_shopId,nv_title:nv_title,}))};nv_module.nv_exports = ({nv_getRecommendExposeValLab:nv_getRecommendExposeValLab,});return nv_module.nv_exports;}

f_['./packages/rankings/components/must-series/shop-item/index.wxml']={};
f_['./packages/rankings/components/must-series/shop-item/index.wxml']['computed'] =f_['./packages/rankings/components/must-series/shop-item/index.wxs'] || nv_require("p_./packages/rankings/components/must-series/shop-item/index.wxs");
f_['./packages/rankings/components/must-series/shop-item/index.wxml']['computed']();

f_['./packages/rankings/components/must-series/shop-item/index.wxs'] = nv_require("p_./packages/rankings/components/must-series/shop-item/index.wxs");
function np_15(){var nv_module={nv_exports:{}};function nv_showIcons(nv_item,nv_key){if (!nv_item || !nv_item.nv_shopIcons){return(false)};return(nv_item.nv_shopIcons.nv_some((function (nv_item){return(nv_item === nv_key)})))};function nv_getExposeValLab(nv_params){if (!nv_params.nv_valLab.nv_custom){return(nv_params.nv_valLab)};var nv_recommendReasonList = nv_params.nv_item.nv_recommendReasonList;var nv_recommendReason = nv_recommendReasonList ? nv_recommendReasonList[((nt_0=(nv_params.nv_recommendReasonIndex),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))]:'';var nv_valLab = nv_JSON.nv_parse(nv_JSON.nv_stringify(nv_params.nv_valLab));nv_valLab.nv_custom.nv_picture_index = nv_params.nv_swiperPageIndex;nv_valLab.nv_custom.nv_swiper_page_index = nv_params.nv_swiperPageIndex;nv_valLab.nv_custom.nv_recommend_reason = nv_recommendReason;return(nv_valLab)};function nv_getImageExposeValLab(nv_params){var nv_item = nv_params.nv_item;return(({nv_shopuuid:nv_item.nv_shopUuid || nv_item.nv_shopId,nv_index:nv_params.nv_index,nv_poi_id:nv_item.nv_shopId,}))};nv_module.nv_exports = ({nv_showIcons:nv_showIcons,nv_getExposeValLab:nv_getExposeValLab,nv_getImageExposeValLab:nv_getImageExposeValLab,});return nv_module.nv_exports;}

f_['./packages/rankings/pages/must-eat-ranking-list/components/filter/index.wxml']={};
f_['./packages/rankings/pages/must-eat-ranking-list/components/filter/index.wxml']['computed'] =f_['./packages/rankings/pages/must-eat-ranking-list/components/filter/index.wxs'] || nv_require("p_./packages/rankings/pages/must-eat-ranking-list/components/filter/index.wxs");
f_['./packages/rankings/pages/must-eat-ranking-list/components/filter/index.wxml']['computed']();

f_['./packages/rankings/pages/must-eat-ranking-list/components/filter/index.wxs'] = nv_require("p_./packages/rankings/pages/must-eat-ranking-list/components/filter/index.wxs");
function np_16(){var nv_module={nv_exports:{}};function nv_getExposeValLab(nv_item){return(({nv_title:nv_item.nv_title,}))};nv_module.nv_exports = ({nv_getExposeValLab:nv_getExposeValLab,});return nv_module.nv_exports;}

f_['./packages/rankings/pages/must-eat-ranking-list/components/shop-list/index.wxml']={};
f_['./packages/rankings/pages/must-eat-ranking-list/components/shop-list/index.wxml']['computed'] =f_['./packages/rankings/pages/must-eat-ranking-list/components/shop-list/index.wxs'] || nv_require("p_./packages/rankings/pages/must-eat-ranking-list/components/shop-list/index.wxs");
f_['./packages/rankings/pages/must-eat-ranking-list/components/shop-list/index.wxml']['computed']();

f_['./packages/rankings/pages/must-eat-ranking-list/components/shop-list/index.wxs'] = nv_require("p_./packages/rankings/pages/must-eat-ranking-list/components/shop-list/index.wxs");
function np_17(){var nv_module={nv_exports:{}};function nv_getShopItemParams(nv_params){return(nv_params)};function nv_getEmptyExposeValLab(nv_params){return(({nv_custom:({nv_category_name:nv_params.nv_filter.nv_categoryName,nv_region_name:nv_params.nv_filter.nv_regionName,}),}))};nv_module.nv_exports = ({nv_getEmptyExposeValLab:nv_getEmptyExposeValLab,nv_getShopItemParams:nv_getShopItemParams,});return nv_module.nv_exports;}

var x=['./packages/rankings/components/common/expose-event-tracker/index.wxml','./packages/rankings/components/common/star/index.wxml','./packages/rankings/components/common/sticky/index.wxml','./packages/rankings/components/mtd-mp/icon/index.wxml','./packages/rankings/components/mtd-mp/info/index.wxml','./packages/rankings/components/mtd-mp/loading/index.wxml','./packages/rankings/components/mtd-mp/navigation-bar/index.wxml','./packages/rankings/components/must-series/banner/index.wxml','./packages/rankings/components/must-series/bottom-section/index.wxml','./packages/rankings/components/must-series/city-list-filter/index.wxml','./packages/rankings/components/must-series/empty-shop-list/index.wxml','./packages/rankings/components/must-series/filter-item/index.wxml','./packages/rankings/components/must-series/filter-list/index.wxml','./packages/rankings/components/must-series/recommend-list/index.wxml','./packages/rankings/components/must-series/shop-divider/index.wxml','./packages/rankings/components/must-series/shop-item/index.wxml','./packages/rankings/components/must-series/title-bar/index.wxml','./packages/rankings/pages/must-eat-ranking-list/components/filter/index.wxml','./packages/rankings/pages/must-eat-ranking-list/components/shop-list/index.wxml','./packages/rankings/pages/must-eat-ranking-list/must-eat-ranking-list.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx41_1()
var oB=_n('slot')
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx41_2()
var oD=_v()
_(r,oD)
if(_oz(z,0,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx41_3()
var cF=_n('slot')
_(r,cF)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx41_4()
var oH=_mz(z,'view',['bind:tap',0,'class',1,'style',1],[],e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,3,e,s,gg)){cI.wxVkey=1
var lK=_mz(z,'mtd-info',['customClass',4,'dot',1,'info',2],[],e,s,gg)
_(cI,lK)
}
var oJ=_v()
_(oH,oJ)
if(_oz(z,7,e,s,gg)){oJ.wxVkey=1
}
cI.wxXCkey=1
cI.wxXCkey=3
oJ.wxXCkey=1
_(r,oH)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx41_5()
var tM=_v()
_(r,tM)
if(_oz(z,0,e,s,gg)){tM.wxVkey=1
}
tM.wxXCkey=1
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx41_6()
var bO=_v()
_(r,bO)
if(_oz(z,0,e,s,gg)){bO.wxVkey=1
var oP=_n('view')
_rz(z,oP,'class',1,e,s,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,2,e,s,gg)){xQ.wxVkey=1
var fS=_v()
_(xQ,fS)
var cT=function(oV,hU,cW,gg){
var lY=_v()
_(cW,lY)
if(_oz(z,5,oV,hU,gg)){lY.wxVkey=1
}
lY.wxXCkey=1
return cW
}
fS.wxXCkey=2
_2z(z,3,cT,e,s,gg,fS,'item','index','index')
}
var aZ=_n('slot')
_rz(z,aZ,'name',6,e,s,gg)
_(oP,aZ)
var oR=_v()
_(oP,oR)
if(_oz(z,7,e,s,gg)){oR.wxVkey=1
var t1=_mz(z,'view',['class',8,'style',1],[],e,s,gg)
var b3=_n('slot')
_(t1,b3)
var e2=_v()
_(t1,e2)
if(_oz(z,10,e,s,gg)){e2.wxVkey=1
var o4=_mz(z,'mtd-icon',['bind:click',11,'class',1,'customClass',2,'name',3],[],e,s,gg)
_(e2,o4)
}
e2.wxXCkey=1
e2.wxXCkey=3
_(oR,t1)
}
xQ.wxXCkey=1
oR.wxXCkey=1
oR.wxXCkey=3
_(bO,oP)
}
bO.wxXCkey=1
bO.wxXCkey=3
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx41_7()
var o6=_v()
_(r,o6)
if(_oz(z,0,e,s,gg)){o6.wxVkey=1
}
var f7=_mz(z,'view',['catch:touchmove',1,'class',1,'style',2],[],e,s,gg)
var c8=_n('view')
_rz(z,c8,'class',4,e,s,gg)
var h9=_mz(z,'view',['bind:tap',5,'class',1],[],e,s,gg)
var o0=_v()
_(h9,o0)
if(_oz(z,7,e,s,gg)){o0.wxVkey=1
var cAB=_v()
_(o0,cAB)
if(_oz(z,8,e,s,gg)){cAB.wxVkey=1
var oBB=_mz(z,'mtd-icon',['color',9,'customClass',1,'name',2,'size',3],[],e,s,gg)
_(cAB,oBB)
}
else if(_oz(z,13,e,s,gg)){cAB.wxVkey=2
}
cAB.wxXCkey=1
cAB.wxXCkey=3
}
else{o0.wxVkey=2
var lCB=_n('slot')
_rz(z,lCB,'name',14,e,s,gg)
_(o0,lCB)
}
o0.wxXCkey=1
o0.wxXCkey=3
_(c8,h9)
var aDB=_n('view')
_rz(z,aDB,'class',15,e,s,gg)
var tEB=_v()
_(aDB,tEB)
if(_oz(z,16,e,s,gg)){tEB.wxVkey=1
}
var eFB=_v()
_(aDB,eFB)
if(_oz(z,17,e,s,gg)){eFB.wxVkey=1
}
else{eFB.wxVkey=2
var bGB=_n('slot')
_rz(z,bGB,'name',18,e,s,gg)
_(eFB,bGB)
}
tEB.wxXCkey=1
eFB.wxXCkey=1
_(c8,aDB)
var oHB=_mz(z,'view',['bind:tap',19,'class',1],[],e,s,gg)
var xIB=_v()
_(oHB,xIB)
if(_oz(z,21,e,s,gg)){xIB.wxVkey=1
}
else{xIB.wxVkey=2
var oJB=_n('slot')
_rz(z,oJB,'name',22,e,s,gg)
_(xIB,oJB)
}
xIB.wxXCkey=1
_(c8,oHB)
_(f7,c8)
_(r,f7)
o6.wxXCkey=1
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx41_8()
var cLB=_mz(z,'view',['bind:tap',0,'class',1],[],e,s,gg)
var hMB=_n('expose-event-tracker')
_rz(z,hMB,'eventTrackName',2,e,s,gg)
_(cLB,hMB)
var oNB=_mz(z,'icon',['color',3,'name',1,'size',2],[],e,s,gg)
_(cLB,oNB)
_(r,cLB)
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx41_9()
var oPB=_v()
_(r,oPB)
if(_oz(z,0,e,s,gg)){oPB.wxVkey=1
var lQB=_n('view')
_rz(z,lQB,'class',1,e,s,gg)
var aRB=_v()
_(lQB,aRB)
if(_oz(z,2,e,s,gg)){aRB.wxVkey=1
var eTB=_v()
_(aRB,eTB)
var bUB=function(xWB,oVB,oXB,gg){
var cZB=_mz(z,'view',['bind:tap',5,'class',1,'data-city',2],[],xWB,oVB,gg)
var o2B=_mz(z,'expose-event-tracker',['eventTrackData',8,'eventTrackName',1],[],xWB,oVB,gg)
_(cZB,o2B)
var h1B=_v()
_(cZB,h1B)
if(_oz(z,10,xWB,oVB,gg)){h1B.wxVkey=1
}
h1B.wxXCkey=1
_(oXB,cZB)
return oXB
}
eTB.wxXCkey=4
_2z(z,3,bUB,e,s,gg,eTB,'item','index','cityId')
}
var tSB=_v()
_(lQB,tSB)
if(_oz(z,11,e,s,gg)){tSB.wxVkey=1
var c3B=_n('expose-event-tracker')
_rz(z,c3B,'eventTrackName',12,e,s,gg)
_(tSB,c3B)
}
var o4B=_n('expose-event-tracker')
_rz(z,o4B,'eventTrackName',13,e,s,gg)
_(lQB,o4B)
aRB.wxXCkey=1
aRB.wxXCkey=3
tSB.wxXCkey=1
tSB.wxXCkey=3
_(oPB,lQB)
}
oPB.wxXCkey=1
oPB.wxXCkey=3
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx41_10()
var a6B=_v()
_(r,a6B)
if(_oz(z,0,e,s,gg)){a6B.wxVkey=1
var t7B=_v()
_(a6B,t7B)
if(_oz(z,1,e,s,gg)){t7B.wxVkey=1
var e8B=_mz(z,'view',['catch:touchmove',2,'class',1],[],e,s,gg)
var b9B=_mz(z,'navigation-bar',['leftArrow',-1,'safeAreaInsetTop',-1,'bind:click-left',4,'leftIcon',1,'title',2,'zIndex',3],[],e,s,gg)
_(e8B,b9B)
var o0B=_mz(z,'scroll-view',['scrollY',-1,'class',8,'id',1,'scrollIntoView',2],[],e,s,gg)
var oBC=_mz(z,'view',['class',11,'id',1],[],e,s,gg)
var fCC=_v()
_(oBC,fCC)
if(_oz(z,13,e,s,gg)){fCC.wxVkey=1
var oFC=_n('view')
_rz(z,oFC,'class',14,e,s,gg)
var cGC=_v()
_(oFC,cGC)
if(_oz(z,15,e,s,gg)){cGC.wxVkey=1
var oHC=_mz(z,'view',['bind:tap',16,'class',1,'data-city',2,'data-type',3],[],e,s,gg)
var lIC=_v()
_(oHC,lIC)
if(_oz(z,20,e,s,gg)){lIC.wxVkey=1
}
lIC.wxXCkey=1
_(cGC,oHC)
}
var aJC=_v()
_(oFC,aJC)
var tKC=function(bMC,eLC,oNC,gg){
var oPC=_mz(z,'view',['bind:tap',23,'class',1,'data-city',2,'data-type',3],[],bMC,eLC,gg)
var fQC=_v()
_(oPC,fQC)
if(_oz(z,27,bMC,eLC,gg)){fQC.wxVkey=1
}
fQC.wxXCkey=1
_(oNC,oPC)
return oNC
}
aJC.wxXCkey=2
_2z(z,21,tKC,e,s,gg,aJC,'item','index','cityId')
cGC.wxXCkey=1
_(fCC,oFC)
}
var cDC=_v()
_(oBC,cDC)
if(_oz(z,28,e,s,gg)){cDC.wxVkey=1
var cRC=_v()
_(cDC,cRC)
var hSC=function(cUC,oTC,oVC,gg){
var aXC=_mz(z,'view',['bind:tap',31,'class',1,'data-city',2,'data-type',3],[],cUC,oTC,gg)
var tYC=_v()
_(aXC,tYC)
if(_oz(z,35,cUC,oTC,gg)){tYC.wxVkey=1
}
tYC.wxXCkey=1
_(oVC,aXC)
return oVC
}
cRC.wxXCkey=2
_2z(z,29,hSC,e,s,gg,cRC,'item','index','cityId')
}
var hEC=_v()
_(oBC,hEC)
if(_oz(z,36,e,s,gg)){hEC.wxVkey=1
var eZC=_v()
_(hEC,eZC)
var b1C=function(x3C,o2C,o4C,gg){
var c6C=_mz(z,'view',['bind:tap',39,'class',1,'data-city',2,'data-type',3],[],x3C,o2C,gg)
var h7C=_v()
_(c6C,h7C)
if(_oz(z,43,x3C,o2C,gg)){h7C.wxVkey=1
}
h7C.wxXCkey=1
_(o4C,c6C)
return o4C
}
eZC.wxXCkey=2
_2z(z,37,b1C,e,s,gg,eZC,'item','index','cityId')
}
fCC.wxXCkey=1
cDC.wxXCkey=1
hEC.wxXCkey=1
_(o0B,oBC)
var xAC=_v()
_(o0B,xAC)
if(_oz(z,44,e,s,gg)){xAC.wxVkey=1
var o8C=_v()
_(xAC,o8C)
var c9C=function(lAD,o0C,aBD,gg){
var eDD=_v()
_(aBD,eDD)
var bED=function(xGD,oFD,oHD,gg){
var cJD=_mz(z,'view',['bind:tap',50,'class',1,'data-city',2,'data-type',3],[],xGD,oFD,gg)
var hKD=_v()
_(cJD,hKD)
if(_oz(z,54,xGD,oFD,gg)){hKD.wxVkey=1
}
var oLD=_v()
_(cJD,oLD)
if(_oz(z,55,xGD,oFD,gg)){oLD.wxVkey=1
}
hKD.wxXCkey=1
oLD.wxXCkey=1
_(oHD,cJD)
return oHD
}
eDD.wxXCkey=2
_2z(z,48,bED,lAD,o0C,gg,eDD,'city','index','cityId')
return aBD
}
o8C.wxXCkey=2
_2z(z,45,c9C,e,s,gg,o8C,'item','index','item')
}
xAC.wxXCkey=1
_(e8B,o0B)
_(t7B,e8B)
}
t7B.wxXCkey=1
t7B.wxXCkey=3
}
a6B.wxXCkey=1
a6B.wxXCkey=3
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx41_11()
var oND=_v()
_(r,oND)
if(_oz(z,0,e,s,gg)){oND.wxVkey=1
var lOD=_mz(z,'expose-event-tracker',['eventTrackData',1,'eventTrackName',1],[],e,s,gg)
_(oND,lOD)
}
oND.wxXCkey=1
oND.wxXCkey=3
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx41_12()
var tQD=_mz(z,'expose-event-tracker',['eventTrackData',0,'eventTrackName',1],[],e,s,gg)
var eRD=_mz(z,'view',['bind:tap',2,'class',1,'style',2],[],e,s,gg)
var bSD=_mz(z,'icon',['class',5,'name',1],[],e,s,gg)
_(eRD,bSD)
_(tQD,eRD)
_(r,tQD)
return r
}
e_[x[11]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx41_13()
var xUD=_v()
_(r,xUD)
if(_oz(z,0,e,s,gg)){xUD.wxVkey=1
var oVD=_v()
_(xUD,oVD)
var fWD=function(hYD,cXD,oZD,gg){
var o2D=_mz(z,'scroll-view',['scrollY',-1,'class',3,'id',1],[],hYD,cXD,gg)
var l3D=_v()
_(o2D,l3D)
var a4D=function(e6D,t5D,b7D,gg){
var x9D=_mz(z,'view',['bind:tap',9,'class',1,'data-idx',2,'data-list-idx',3],[],e6D,t5D,gg)
var fAE=_mz(z,'expose-event-tracker',['eventTrackData',13,'eventTrackName',1],[],e6D,t5D,gg)
_(x9D,fAE)
var o0D=_v()
_(x9D,o0D)
if(_oz(z,15,e6D,t5D,gg)){o0D.wxVkey=1
}
o0D.wxXCkey=1
_(b7D,x9D)
return b7D
}
l3D.wxXCkey=4
_2z(z,7,a4D,hYD,cXD,gg,l3D,'subItem','idx','idKey')
_(oZD,o2D)
return oZD
}
oVD.wxXCkey=4
_2z(z,1,fWD,e,s,gg,oVD,'item','index','index')
}
xUD.wxXCkey=1
xUD.wxXCkey=3
return r
}
e_[x[12]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx41_14()
var hCE=_v()
_(r,hCE)
if(_oz(z,0,e,s,gg)){hCE.wxVkey=1
var oDE=_mz(z,'swiper',['autoplay',1,'bind:change',1,'circular',2,'class',3,'interval',4,'vertical',5],[],e,s,gg)
var cEE=_v()
_(oDE,cEE)
var oFE=function(aHE,lGE,tIE,gg){
var bKE=_mz(z,'swiper-item',['catch:tap',11,'catch:touchmove',1,'class',2,'data-index',3],[],aHE,lGE,gg)
var oLE=_mz(z,'expose-event-tracker',['containerStyle',15,'disabled',1,'eventTrackData',2,'eventTrackName',3,'key',4],[],aHE,lGE,gg)
_(bKE,oLE)
_(tIE,bKE)
return tIE
}
cEE.wxXCkey=4
_2z(z,9,oFE,e,s,gg,cEE,'recommendReason','recommendIndex','recommendIndex')
_(hCE,oDE)
}
hCE.wxXCkey=1
hCE.wxXCkey=3
return r
}
e_[x[13]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx41_15()
return r
}
e_[x[14]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
var m15=function(e,s,r,gg){
var z=gz$gwx41_16()
var fOE=_mz(z,'expose-event-tracker',['eventTrackData',0,'eventTrackName',1,'key',1],[],e,s,gg)
var cPE=_mz(z,'view',['bind:tap',3,'class',1],[],e,s,gg)
var hQE=_n('view')
_rz(z,hQE,'class',5,e,s,gg)
var cSE=_n('view')
_rz(z,cSE,'class',6,e,s,gg)
var lUE=_mz(z,'swiper',['bind:change',7,'circular',1,'class',2,'current',3],[],e,s,gg)
var aVE=_v()
_(lUE,aVE)
var tWE=function(bYE,eXE,oZE,gg){
var o2E=_mz(z,'expose-event-tracker',['containerStyle',15,'disabled',1,'eventTrackData',2,'eventTrackName',3,'key',4],[],bYE,eXE,gg)
_(oZE,o2E)
return oZE
}
aVE.wxXCkey=4
_2z(z,13,tWE,e,s,gg,aVE,'picUrl','picIndex','picIndex')
_(cSE,lUE)
var oTE=_v()
_(cSE,oTE)
if(_oz(z,20,e,s,gg)){oTE.wxVkey=1
}
var f3E=_mz(z,'recommend-list',['bind:goShopDetail',21,'bind:recommendReasonChange',1,'item',2],[],e,s,gg)
_(cSE,f3E)
oTE.wxXCkey=1
_(hQE,cSE)
var oRE=_v()
_(hQE,oRE)
if(_oz(z,24,e,s,gg)){oRE.wxVkey=1
}
var c4E=_mz(z,'expose-event-tracker',['eventTrackData',25,'eventTrackName',1,'key',2],[],e,s,gg)
var h5E=_mz(z,'view',['catch:tap',28,'class',1],[],e,s,gg)
var o6E=_n('view')
_rz(z,o6E,'class',30,e,s,gg)
var c7E=_v()
_(o6E,c7E)
if(_oz(z,31,e,s,gg)){c7E.wxVkey=1
}
var o8E=_v()
_(o6E,o8E)
if(_oz(z,32,e,s,gg)){o8E.wxVkey=1
}
var l9E=_v()
_(o6E,l9E)
if(_oz(z,33,e,s,gg)){l9E.wxVkey=1
}
c7E.wxXCkey=1
o8E.wxXCkey=1
l9E.wxXCkey=1
_(h5E,o6E)
var a0E=_n('view')
_rz(z,a0E,'class',34,e,s,gg)
var tAF=_v()
_(a0E,tAF)
if(_oz(z,35,e,s,gg)){tAF.wxVkey=1
var eBF=_n('view')
_rz(z,eBF,'class',36,e,s,gg)
var bCF=_v()
_(eBF,bCF)
if(_oz(z,37,e,s,gg)){bCF.wxVkey=1
var xEF=_mz(z,'star',['score',38,'star',1],[],e,s,gg)
_(bCF,xEF)
}
var oDF=_v()
_(eBF,oDF)
if(_oz(z,40,e,s,gg)){oDF.wxVkey=1
}
bCF.wxXCkey=1
bCF.wxXCkey=3
oDF.wxXCkey=1
_(tAF,eBF)
}
var oFF=_n('view')
_rz(z,oFF,'class',41,e,s,gg)
var fGF=_v()
_(oFF,fGF)
if(_oz(z,42,e,s,gg)){fGF.wxVkey=1
}
var cHF=_v()
_(oFF,cHF)
if(_oz(z,43,e,s,gg)){cHF.wxVkey=1
}
var hIF=_v()
_(oFF,hIF)
if(_oz(z,44,e,s,gg)){hIF.wxVkey=1
}
fGF.wxXCkey=1
cHF.wxXCkey=1
hIF.wxXCkey=1
_(a0E,oFF)
var oJF=_n('view')
_rz(z,oJF,'class',45,e,s,gg)
var cKF=_v()
_(oJF,cKF)
if(_oz(z,46,e,s,gg)){cKF.wxVkey=1
}
var oLF=_v()
_(oJF,oLF)
if(_oz(z,47,e,s,gg)){oLF.wxVkey=1
}
cKF.wxXCkey=1
oLF.wxXCkey=1
_(a0E,oJF)
tAF.wxXCkey=1
tAF.wxXCkey=3
_(h5E,a0E)
_(c4E,h5E)
_(hQE,c4E)
oRE.wxXCkey=1
_(cPE,hQE)
_(fOE,cPE)
_(r,fOE)
return r
}
e_[x[15]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
var m16=function(e,s,r,gg){
var z=gz$gwx41_17()
var aNF=_mz(z,'navigation-bar',['safeAreaInsetTop',-1,'backgroundColor',0,'bind:click-left',1,'customStyle',1,'leftArrow',2],[],e,s,gg)
var tOF=_v()
_(aNF,tOF)
if(_oz(z,4,e,s,gg)){tOF.wxVkey=1
}
var ePF=_v()
_(aNF,ePF)
if(_oz(z,5,e,s,gg)){ePF.wxVkey=1
}
tOF.wxXCkey=1
ePF.wxXCkey=1
_(r,aNF)
return r
}
e_[x[16]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
var m17=function(e,s,r,gg){
var z=gz$gwx41_18()
var oRF=_n('sticky')
_rz(z,oRF,'offsetTop',0,e,s,gg)
var xSF=_mz(z,'view',['class',1,'id',1],[],e,s,gg)
var oTF=_n('view')
_rz(z,oTF,'class',3,e,s,gg)
var fUF=_mz(z,'expose-event-tracker',['eventTrackData',4,'eventTrackName',1],[],e,s,gg)
var cVF=_mz(z,'view',['bind:tap',6,'class',1,'data-type',2],[],e,s,gg)
var hWF=_mz(z,'icon',['class',9,'name',1],[],e,s,gg)
_(cVF,hWF)
_(fUF,cVF)
_(oTF,fUF)
var oXF=_mz(z,'filter-item',['bind:tap',11,'data-type',1,'index',2,'isActive',3,'isSelected',4,'tabName',5,'text',6],[],e,s,gg)
_(oTF,oXF)
var cYF=_mz(z,'filter-item',['bind:tap',18,'data-type',1,'index',2,'isActive',3,'isSelected',4,'tabName',5,'text',6],[],e,s,gg)
_(oTF,cYF)
var oZF=_mz(z,'filter-item',['bind:tap',25,'data-type',1,'index',2,'isActive',3,'isSelected',4,'minWidth',5,'tabName',6,'text',7],[],e,s,gg)
_(oTF,oZF)
_(xSF,oTF)
var l1F=_mz(z,'city-list-filter',['alphabetList',33,'alphabetMap',1,'aroundCities',2,'bind:cityChange',3,'bind:close',4,'hotCities',5,'isShow',6,'locCity',7,'overseasHotCities',8],[],e,s,gg)
_(xSF,l1F)
var a2F=_mz(z,'filter-list',['bind:change',42,'bind:close',1,'column',2,'idKey',3,'isShow',4,'list',5,'nameKey',6,'selectArr',7,'tabName',8,'typeKey',9],[],e,s,gg)
_(xSF,a2F)
var t3F=_mz(z,'filter-list',['bind:change',52,'bind:close',1,'column',2,'idKey',3,'isShow',4,'list',5,'nameKey',6,'selectArr',7,'showCount',8,'tabName',9],[],e,s,gg)
_(xSF,t3F)
var e4F=_mz(z,'filter-list',['bind:change',62,'bind:close',1,'column',2,'idKey',3,'isShow',4,'list',5,'nameKey',6,'selectArr',7,'tabName',8],[],e,s,gg)
_(xSF,e4F)
_(oRF,xSF)
_(r,oRF)
return r
}
e_[x[17]]={f:m17,j:[],i:[],ti:[],ic:[]}
d_[x[18]]={}
var m18=function(e,s,r,gg){
var z=gz$gwx41_19()
var o6F=_n('view')
var o8F=_mz(z,'empty-shop-list',['isShopEmpty',0,'valLab',1],[],e,s,gg)
_(o6F,o8F)
var f9F=_v()
_(o6F,f9F)
var c0F=function(oBG,hAG,cCG,gg){
var lEG=_mz(z,'shop-item',['extraData',4,'item',1],[],oBG,hAG,gg)
_(cCG,lEG)
return cCG
}
f9F.wxXCkey=4
_2z(z,2,c0F,e,s,gg,f9F,'item','index','index')
var aFG=_mz(z,'shop-divider',['defaultTips',6,'extraShopList',1,'recommendTips',2,'shopList',3],[],e,s,gg)
_(o6F,aFG)
var tGG=_v()
_(o6F,tGG)
var eHG=function(oJG,bIG,xKG,gg){
var fMG=_mz(z,'shop-item',['extraData',12,'item',1],[],oJG,bIG,gg)
_(xKG,fMG)
return xKG
}
tGG.wxXCkey=4
_2z(z,10,eHG,e,s,gg,tGG,'item','index','index')
var x7F=_v()
_(o6F,x7F)
if(_oz(z,14,e,s,gg)){x7F.wxVkey=1
var cNG=_mz(z,'loading',['color',15,'size',1],[],e,s,gg)
_(x7F,cNG)
}
var hOG=_mz(z,'bottom-section',['bind:cityChange',17,'isEnd',1,'moreCityList',2,'partnerList',3,'partnerTitle',4],[],e,s,gg)
_(o6F,hOG)
x7F.wxXCkey=1
x7F.wxXCkey=3
_(r,o6F)
return r
}
e_[x[18]]={f:m18,j:[],i:[],ti:[],ic:[]}
d_[x[19]]={}
var m19=function(e,s,r,gg){
var z=gz$gwx41_20()
var cQG=_mz(z,'view',['bind:moduleClick',0,'bind:moduleView',1,'class',1],[],e,s,gg)
var oRG=_mz(z,'title-bar',['bind:close',3,'id',1,'isImmersive',2,'title',3],[],e,s,gg)
_(cQG,oRG)
var lSG=_mz(z,'scroll-view',['bind:scrolltolower',7,'class',1,'id',2,'lowerThreshold',3,'scrollTop',4,'scrollY',5],[],e,s,gg)
var aTG=_mz(z,'banner',['bind:ruleClick',13,'headImageUrl',1,'id',2],[],e,s,gg)
_(lSG,aTG)
var tUG=_mz(z,'filter',['bind:categoryChange',16,'bind:cityChange',1,'bind:regionChange',2,'bind:scrollFilterToTop',3,'bind:sortChange',4,'cityList',5,'cityName',6,'filterData',7,'id',8,'offsetTop',9],[],e,s,gg)
_(lSG,tUG)
var eVG=_mz(z,'shop-list',['baseInfo',26,'bind:cityChange',1,'cityList',2,'filter',3,'id',4,'shopInfo',5],[],e,s,gg)
_(lSG,eVG)
_(cQG,lSG)
_(r,cQG)
return r
}
e_[x[19]]={f:m19,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['packages/rankings/components/common/expose-event-tracker/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/rankings/components/common/expose-event-tracker/index.wxml'] = [$gwx41, './packages/rankings/components/common/expose-event-tracker/index.wxml'];else __wxAppCode__['packages/rankings/components/common/expose-event-tracker/index.wxml'] = $gwx41( './packages/rankings/components/common/expose-event-tracker/index.wxml' );
		__wxAppCode__['packages/rankings/components/common/star/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/rankings/components/common/star/index.wxml'] = [$gwx41, './packages/rankings/components/common/star/index.wxml'];else __wxAppCode__['packages/rankings/components/common/star/index.wxml'] = $gwx41( './packages/rankings/components/common/star/index.wxml' );
		__wxAppCode__['packages/rankings/components/common/sticky/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/rankings/components/common/sticky/index.wxml'] = [$gwx41, './packages/rankings/components/common/sticky/index.wxml'];else __wxAppCode__['packages/rankings/components/common/sticky/index.wxml'] = $gwx41( './packages/rankings/components/common/sticky/index.wxml' );
		__wxAppCode__['packages/rankings/components/mtd-mp/icon/index.json'] = {"component":true,"usingComponents":{"mtd-info":"../info/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/rankings/components/mtd-mp/icon/index.wxml'] = [$gwx41, './packages/rankings/components/mtd-mp/icon/index.wxml'];else __wxAppCode__['packages/rankings/components/mtd-mp/icon/index.wxml'] = $gwx41( './packages/rankings/components/mtd-mp/icon/index.wxml' );
		__wxAppCode__['packages/rankings/components/mtd-mp/info/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/rankings/components/mtd-mp/info/index.wxml'] = [$gwx41, './packages/rankings/components/mtd-mp/info/index.wxml'];else __wxAppCode__['packages/rankings/components/mtd-mp/info/index.wxml'] = $gwx41( './packages/rankings/components/mtd-mp/info/index.wxml' );
		__wxAppCode__['packages/rankings/components/mtd-mp/loading/index.json'] = {"component":true,"usingComponents":{"mtd-icon":"../icon/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/rankings/components/mtd-mp/loading/index.wxml'] = [$gwx41, './packages/rankings/components/mtd-mp/loading/index.wxml'];else __wxAppCode__['packages/rankings/components/mtd-mp/loading/index.wxml'] = $gwx41( './packages/rankings/components/mtd-mp/loading/index.wxml' );
		__wxAppCode__['packages/rankings/components/mtd-mp/navigation-bar/index.json'] = {"component":true,"usingComponents":{"mtd-icon":"../icon/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/rankings/components/mtd-mp/navigation-bar/index.wxml'] = [$gwx41, './packages/rankings/components/mtd-mp/navigation-bar/index.wxml'];else __wxAppCode__['packages/rankings/components/mtd-mp/navigation-bar/index.wxml'] = $gwx41( './packages/rankings/components/mtd-mp/navigation-bar/index.wxml' );
		__wxAppCode__['packages/rankings/components/must-series/banner/index.json'] = {"component":true,"usingComponents":{"icon":"../../mtd-mp/icon/index","expose-event-tracker":"../../common/expose-event-tracker/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/rankings/components/must-series/banner/index.wxml'] = [$gwx41, './packages/rankings/components/must-series/banner/index.wxml'];else __wxAppCode__['packages/rankings/components/must-series/banner/index.wxml'] = $gwx41( './packages/rankings/components/must-series/banner/index.wxml' );
		__wxAppCode__['packages/rankings/components/must-series/bottom-section/index.json'] = {"component":true,"usingComponents":{"icon":"../../mtd-mp/icon/index","expose-event-tracker":"../../common/expose-event-tracker/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/rankings/components/must-series/bottom-section/index.wxml'] = [$gwx41, './packages/rankings/components/must-series/bottom-section/index.wxml'];else __wxAppCode__['packages/rankings/components/must-series/bottom-section/index.wxml'] = $gwx41( './packages/rankings/components/must-series/bottom-section/index.wxml' );
		__wxAppCode__['packages/rankings/components/must-series/city-list-filter/index.json'] = {"component":true,"usingComponents":{"navigation-bar":"../../mtd-mp/navigation-bar/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/rankings/components/must-series/city-list-filter/index.wxml'] = [$gwx41, './packages/rankings/components/must-series/city-list-filter/index.wxml'];else __wxAppCode__['packages/rankings/components/must-series/city-list-filter/index.wxml'] = $gwx41( './packages/rankings/components/must-series/city-list-filter/index.wxml' );
		__wxAppCode__['packages/rankings/components/must-series/empty-shop-list/index.json'] = {"component":true,"usingComponents":{"expose-event-tracker":"../../common/expose-event-tracker/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/rankings/components/must-series/empty-shop-list/index.wxml'] = [$gwx41, './packages/rankings/components/must-series/empty-shop-list/index.wxml'];else __wxAppCode__['packages/rankings/components/must-series/empty-shop-list/index.wxml'] = $gwx41( './packages/rankings/components/must-series/empty-shop-list/index.wxml' );
		__wxAppCode__['packages/rankings/components/must-series/filter-item/index.json'] = {"component":true,"usingComponents":{"icon":"../../mtd-mp/icon/index","expose-event-tracker":"../../common/expose-event-tracker/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/rankings/components/must-series/filter-item/index.wxml'] = [$gwx41, './packages/rankings/components/must-series/filter-item/index.wxml'];else __wxAppCode__['packages/rankings/components/must-series/filter-item/index.wxml'] = $gwx41( './packages/rankings/components/must-series/filter-item/index.wxml' );
		__wxAppCode__['packages/rankings/components/must-series/filter-list/index.json'] = {"component":true,"usingComponents":{"icon":"../../mtd-mp/icon/index","expose-event-tracker":"../../common/expose-event-tracker/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/rankings/components/must-series/filter-list/index.wxml'] = [$gwx41, './packages/rankings/components/must-series/filter-list/index.wxml'];else __wxAppCode__['packages/rankings/components/must-series/filter-list/index.wxml'] = $gwx41( './packages/rankings/components/must-series/filter-list/index.wxml' );
		__wxAppCode__['packages/rankings/components/must-series/recommend-list/index.json'] = {"component":true,"usingComponents":{"expose-event-tracker":"../../common/expose-event-tracker/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/rankings/components/must-series/recommend-list/index.wxml'] = [$gwx41, './packages/rankings/components/must-series/recommend-list/index.wxml'];else __wxAppCode__['packages/rankings/components/must-series/recommend-list/index.wxml'] = $gwx41( './packages/rankings/components/must-series/recommend-list/index.wxml' );
		__wxAppCode__['packages/rankings/components/must-series/shop-divider/index.json'] = {"component":true,"usingComponents":{"icon":"../../mtd-mp/icon/index","expose-event-tracker":"../../common/expose-event-tracker/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/rankings/components/must-series/shop-divider/index.wxml'] = [$gwx41, './packages/rankings/components/must-series/shop-divider/index.wxml'];else __wxAppCode__['packages/rankings/components/must-series/shop-divider/index.wxml'] = $gwx41( './packages/rankings/components/must-series/shop-divider/index.wxml' );
		__wxAppCode__['packages/rankings/components/must-series/shop-item/index.json'] = {"component":true,"usingComponents":{"icon":"../../mtd-mp/icon/index","star":"../../common/star/index","expose-event-tracker":"../../common/expose-event-tracker/index","recommend-list":"../recommend-list/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/rankings/components/must-series/shop-item/index.wxml'] = [$gwx41, './packages/rankings/components/must-series/shop-item/index.wxml'];else __wxAppCode__['packages/rankings/components/must-series/shop-item/index.wxml'] = $gwx41( './packages/rankings/components/must-series/shop-item/index.wxml' );
		__wxAppCode__['packages/rankings/components/must-series/title-bar/index.json'] = {"component":true,"usingComponents":{"navigation-bar":"../../mtd-mp/navigation-bar/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/rankings/components/must-series/title-bar/index.wxml'] = [$gwx41, './packages/rankings/components/must-series/title-bar/index.wxml'];else __wxAppCode__['packages/rankings/components/must-series/title-bar/index.wxml'] = $gwx41( './packages/rankings/components/must-series/title-bar/index.wxml' );
		__wxAppCode__['packages/rankings/pages/must-eat-ranking-list/components/filter/index.json'] = {"component":true,"usingComponents":{"icon":"../../../../components/mtd-mp/icon/index","sticky":"../../../../components/common/sticky/index","expose-event-tracker":"../../../../components/common/expose-event-tracker/index","filter-item":"../../../../components/must-series/filter-item/index","filter-list":"../../../../components/must-series/filter-list/index","city-list-filter":"../../../../components/must-series/city-list-filter/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/rankings/pages/must-eat-ranking-list/components/filter/index.wxml'] = [$gwx41, './packages/rankings/pages/must-eat-ranking-list/components/filter/index.wxml'];else __wxAppCode__['packages/rankings/pages/must-eat-ranking-list/components/filter/index.wxml'] = $gwx41( './packages/rankings/pages/must-eat-ranking-list/components/filter/index.wxml' );
		__wxAppCode__['packages/rankings/pages/must-eat-ranking-list/components/shop-list/index.json'] = {"component":true,"usingComponents":{"loading":"../../../../components/mtd-mp/loading/index","shop-item":"../../../../components/must-series/shop-item/index","bottom-section":"../../../../components/must-series/bottom-section/index","shop-divider":"../../../../components/must-series/shop-divider/index","empty-shop-list":"../../../../components/must-series/empty-shop-list/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/rankings/pages/must-eat-ranking-list/components/shop-list/index.wxml'] = [$gwx41, './packages/rankings/pages/must-eat-ranking-list/components/shop-list/index.wxml'];else __wxAppCode__['packages/rankings/pages/must-eat-ranking-list/components/shop-list/index.wxml'] = $gwx41( './packages/rankings/pages/must-eat-ranking-list/components/shop-list/index.wxml' );
		__wxAppCode__['packages/rankings/pages/must-eat-ranking-list/must-eat-ranking-list.json'] = {"navigationBarTitleText":"必吃榜","enablePullDownRefresh":false,"navigationStyle":"custom","usingComponents":{"filter":"./components/filter/index","shop-list":"./components/shop-list/index","loading":"../../components/mtd-mp/loading/index","title-bar":"../../components/must-series/title-bar/index","banner":"../../components/must-series/banner/index","city-list-filter":"../../components/must-series/city-list-filter/index","shop-item":"../../components/must-series/shop-item/index","bottom-section":"../../components/must-series/bottom-section/index","shop-divider":"../../components/must-series/shop-divider/index","empty-shop-list":"../../components/must-series/empty-shop-list/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/rankings/pages/must-eat-ranking-list/must-eat-ranking-list.wxml'] = [$gwx41, './packages/rankings/pages/must-eat-ranking-list/must-eat-ranking-list.wxml'];else __wxAppCode__['packages/rankings/pages/must-eat-ranking-list/must-eat-ranking-list.wxml'] = $gwx41( './packages/rankings/pages/must-eat-ranking-list/must-eat-ranking-list.wxml' );
	
	define("packages/rankings/components/common/sticky/selectQuery.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";module.exports=Behavior({methods:{getRect:function(e){var t=this;return new Promise((function(n,c){t.createSelectorQuery().select(e).boundingClientRect((function(t){t?n(t):c(new Error("can not find selector: ".concat(e)))})).exec()}))},getAllRects:function(e){var t=this;return new Promise((function(n,c){t.createSelectorQuery().selectAll(e).boundingClientRect((function(t){t&&t.lenght>0?n(t):c(new Error("can not find selector: ".concat(e)))})).exec()}))}}}); 
 			}); 
		define("packages/rankings/components/mtd-mp/common/component.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.MtdComponent=function(s,a){var t={};r=s,o=t,i=Object.assign({data:"data",props:"properties",mixins:"behaviors",methods:"methods",beforeCreate:"created",created:"attached",mounted:"ready",destroyed:"detached",classes:"externalClasses"},a||{}),Object.keys(i).forEach((function(e){r[e]&&(o[i[e]]=r[e])})),t.externalClasses=t.externalClasses||[],t.externalClasses.push("custom-class"),t.behaviors=t.behaviors||[],t.behaviors.push(e.basic);var r,o,i;var l=s.relation;l&&(t.relations=l.relations,t.behaviors.push(l.mixin));s.field&&t.behaviors.push("wx://form-field");t.options={multipleSlots:!0,addGlobalClass:!0},Component(t)};var e=require("../mixins/basic"); 
 			}); 
		define("packages/rankings/components/mtd-mp/common/utils.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.addUnit=function(e){if(!(0,t.isDef)(e))return;return e=String(e),(0,t.isNumber)(e)?"".concat(e,"px"):e},exports.getAllRect=function(e,t){return new Promise((function(n){wx.createSelectorQuery().in(e).selectAll(t).boundingClientRect().exec((function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];return n(e[0])}))}))},exports.getCurrentPage=function(){var e=getCurrentPages();return e[e.length-1]},exports.getRect=function(e,t){return new Promise((function(n){wx.createSelectorQuery().in(e).select(t).boundingClientRect().exec((function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];return n(e[0])}))}))},exports.getSystemInfoSync=r,exports.groupSetData=function(e,t){(0,n.canIUseGroupSetData)()?e.groupSetData(t):t()},exports.nextTick=function(e){(0,n.canIUseNextTick)()?wx.nextTick(e):setTimeout((function(){e()}),1e3/30)},exports.pickExclude=function(e,n){if(!(0,t.isPlainObject)(e))return{};return Object.keys(e).reduce((function(t,r){return n.includes(r)||(t[r]=e[r]),t}),{})},exports.range=function(e,t,n){return Math.min(Math.max(e,t),n)},exports.requestAnimationFrame=function(e){if("devtools"===r().platform)return setTimeout((function(){e()}),1e3/30);return wx.createSelectorQuery().selectViewport().boundingClientRect().exec((function(){e()}))},exports.toPromise=function(e){if((0,t.isPromise)(e))return e;return Promise.resolve(e)},require("../../../../../@babel/runtime/helpers/Arrayincludes");var e,t=require("./validator"),n=require("./version");function r(){return null==e&&(e=wx.getSystemInfoSync()),e} 
 			}); 
		define("packages/rankings/components/mtd-mp/common/validator.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.isBoolean=function(e){return"boolean"==typeof e},exports.isDef=function(e){return null!=e},exports.isFunction=t,exports.isImageUrl=function(e){return n.test(e)},exports.isNumber=function(e){return/^\d+(\.\d+)?$/.test(e)},exports.isObj=function(t){var r=e(t);return null!==t&&("object"===r||"function"===r)},exports.isPlainObject=r,exports.isPromise=function(e){return r(e)&&t(e.then)&&t(e.catch)},exports.isVideoUrl=function(e){return o.test(e)};var e=require("../../../../../@babel/runtime/helpers/typeof");function t(e){return"function"==typeof e}function r(t){return null!==t&&"object"===e(t)&&!Array.isArray(t)}var n=/\.(jpeg|jpg|gif|png|svg|webp|jfif|bmp|dpg)/i,o=/\.(mp4|mpg|mpeg|dat|asf|avi|rm|rmvb|mov|wmv|flv|mkv)/i; 
 			}); 
		define("packages/rankings/components/mtd-mp/common/version.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.canIUseAnimate=function(){return t("2.9.0")},exports.canIUseCanvas2d=function(){return t("2.9.0")},exports.canIUseFormFieldButton=function(){return t("2.10.3")},exports.canIUseGroupSetData=function(){return t("2.4.0")},exports.canIUseModel=function(){return t("2.9.3")},exports.canIUseNextTick=function(){return wx.canIUse("nextTick")};var e=require("./utils");function t(t){return function(e,t){e=e.split("."),t=t.split(".");for(var n=Math.max(e.length,t.length);e.length<n;)e.push("0");for(;t.length<n;)t.push("0");for(var r=0;r<n;r++){var s=parseInt(e[r],10),u=parseInt(t[r],10);if(s>u)return 1;if(s<u)return-1}return 0}((0,e.getSystemInfoSync)().SDKVersion,t)>=0} 
 			}); 
		define("packages/rankings/components/mtd-mp/mixins/basic.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.basic=void 0;exports.basic=Behavior({methods:{$emit:function(e,t,i){this.triggerEvent(e,t,i)},set:function(e){return this.setData(e),new Promise((function(e){return wx.nextTick(e)}))}}}); 
 			}); 
		define("packages/rankings/constants/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";module.exports={REGION_TYPE:{NEARBY:"NEARBY",DISTRICT:"DISTRICT",SUBWAY:"SUBWAY"},YEAR_TO_IMAGE_MAP:{2:"http://p0.meituan.net/scarlett/f2ff9a751ba93f99532a57b1870501281631.png",3:"http://p0.meituan.net/scarlett/486d70544203b11ebd7f2f02dd01aebb1746.png",4:"http://p0.meituan.net/scarlett/795b3266380b9d5ab7d54ccd1eced3801548.png",5:"http://p1.meituan.net/scarlett/f53da98b2c6f83de1fa8a9c9e00e3c101738.png",6:"http://p1.meituan.net/scarlett/d2c3076bbdecdb22a25ae0a64bc2a3681793.png",7:"http://p0.meituan.net/scarlett/3094c1b7636d075c6228cea9ad18d72d1579.png",8:"http://p0.meituan.net/scarlett/b1f64195d66ee67252c74651167347ec1810.png",9:"http://p1.meituan.net/scarlett/13be0beb7792d49c1ac111b4066007291795.png",10:"http://p0.meituan.net/scarlett/378d83b1e8388cc91946cac0299af4a91960.png",11:"http://p0.meituan.net/scarlett/32a75e6aaf14a335fd0e68feb58bd0fa1694.png",12:"http://p1.meituan.net/scarlett/2f1221bd76e3046dcfd8eb37138751801936.png",13:"http://p0.meituan.net/scarlett/2ff98e1a49c860b9c8f646bb4c3214fb2036.png",14:"http://p1.meituan.net/scarlett/6394b3d71c5885f0c6f61e9138970f3c1807.png",15:"http://p0.meituan.net/scarlett/85a6c270e7eb696aa3a25f446f644abb1916.png",16:"http://p0.meituan.net/scarlett/3c66f21cddcec03115906656e4beffd91939.png",17:"http://p0.meituan.net/scarlett/857e451fa00884664e87b6016bdfe43d1907.png",18:"http://p1.meituan.net/scarlett/5e7aa833ad67c1e21eb6eb4c3f8481612044.png",19:"http://p0.meituan.net/scarlett/788fdcad2a68d56b5c232b88f732771f2014.png",20:"http://p0.meituan.net/scarlett/ac122c4842780aa002608f708c98e94f2103.png"},MAPI_DOMAIN:"https://mapi.dianping.com",SWIMLANE:""}; 
 			}); 
		define("packages/rankings/npm/@dp/poiid-encrypt-fronter/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../../@babel/runtime/helpers/Arrayincludes"),require("../../../../../@babel/runtime/helpers/Arrayincludes"),require("../../../../../@babel/runtime/helpers/Arrayincludes"),Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../../@babel/runtime/helpers/slicedToArray");require("../../../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../../../@babel/runtime/helpers/toConsumableArray"),n=require("../../../../../@babel/runtime/helpers/typeof"),i=require("../../../../../@babel/runtime/helpers/classCallCheck"),u=require("../../../../../@babel/runtime/helpers/createClass"),c=function(e,r,t,n){return new(t||(t=Promise))((function(i,u){function c(e){try{l(n.next(e))}catch(e){u(e)}}function a(e){try{l(n.throw(e))}catch(e){u(e)}}function l(e){var r;e.done?i(e.value):(r=e.value,r instanceof t?r:new t((function(e){e(r)}))).then(c,a)}l((n=n.apply(e,r||[])).next())}))};exports.default=function(){function a(e){i(this,a),this._idMap={},this._keyList=[],this._encryptSuffix="Encrypt",this._originSuffix="Origin",this._keyList=e}return u(a,[{key:"isDecryptKey",value:function(e){return this._keyList.includes(e)}},{key:"isEncryptKey",value:function(e,r){var t=this;return this._keyList.findIndex((function(n){return"".concat(n).concat(r||t._encryptSuffix)===e}))>-1}},{key:"encryptKeyToDecryptKey",value:function(e,r){return this.isEncryptKey(e,r)?e.slice(0,e.length-(r||this._encryptSuffix).length):e}},{key:"decryptKeyToEncryptKey",value:function(e,r){return this.isDecryptKey(e)?"".concat(e).concat(r||this._encryptSuffix):e}},{key:"isValidValue",value:function(e){return Array.isArray(e)?e.every((function(e){return Number(e)>0})):"string"==typeof e&&e.includes(",")?e.split(",").every((function(e){return Number(e)>0})):Number(e)>0}},{key:"encryptObject",value:function(e,r){var i=this;if(!e||"object"!==n(e))return e;var u={};return Object.keys(e).forEach((function(c){if(u[c]=e[c],Array.isArray(e[c]))if(i.isDecryptKey(c)){var a=i.decryptKeyToEncryptKey(c,null==r?void 0:r.encryptSuffix),l=e[c];l.every((function(e){return i._idMap[e]}))&&(l.every((function(e){return i._idMap[e]===e}))?(void 0===(null==r?void 0:r.fillValue)?delete u[c]:u[c]=Array(l.length).fill(r.fillValue),u[a]=t(l)):u[a]=l.map((function(e){return i._idMap[e]})))}else u[c]=e[c].map((function(e){return i.encryptObject(e,r)}));else if("object"!==n(e[c]))if(i.isDecryptKey(c)){var y=i.decryptKeyToEncryptKey(c,null==r?void 0:r.encryptSuffix);if("number"==typeof e[c]){var o=String(e[c]);i._idMap[o]&&(i._idMap[o]===o?(void 0===(null==r?void 0:r.fillValue)?delete u[c]:u[c]=r.fillValue,u[y]=o):u[y]=i._idMap[o])}var f=e[c];if("string"==typeof f)if(f.includes(",")){var p=f.split(",");p.every((function(e){return i._idMap[e]}))&&(p.every((function(e){return i._idMap[e]===e}))?(void 0===(null==r?void 0:r.fillValue)?delete u[c]:u[c]=Array(p.length).fill(r.fillValue).join(","),u[y]=f):u[y]=p.map((function(e){return i._idMap[e]})).join(","))}else i._idMap[f]&&(i._idMap[f]===f?(void 0===(null==r?void 0:r.fillValue)?delete u[c]:u[c]=r.fillValue,u[y]=f):u[y]=i._idMap[f])}else u[c]=e[c];else u[c]=i.encryptObject(e[c],r)})),u}},{key:"decryptObject",value:function(e,r){var i=this;if(!e||"object"!==n(e))return e;var u={};return Object.keys(e).forEach((function(c){if(!u[c])if(u[c]=e[c],Array.isArray(e[c]))if(i.isEncryptKey(c,null==r?void 0:r.encryptSuffix)){var a=i.encryptKeyToDecryptKey(c,null==r?void 0:r.encryptSuffix),l=e[a],y=e[c];i.isValidValue(l)&&l.length>0?l.forEach((function(e,r){i._idMap[e]=y[r]})):(u[a]=t(y),y.forEach((function(e){i._idMap[e]=e})))}else u[c]=e[c].map((function(e){return i.decryptObject(e,r)}));else if("object"!==n(e[c])){var o=e[c];if(i.isEncryptKey(c,null==r?void 0:r.encryptSuffix)&&o&&"string"==typeof o){var f=i.encryptKeyToDecryptKey(c,null==r?void 0:r.encryptSuffix),p=e[f];if(o.includes(","))if(i.isValidValue(p)){var s=p.split(","),d=o.split(",");s.forEach((function(e,r){i._idMap[e]=d[r]}))}else{u[f]=o,o.split(",").forEach((function(e){i._idMap[e]=e}))}else i.isValidValue(p)?i._idMap[p]=o:(u[f]=o,i._idMap[o]=o)}else;}else u[c]=i.decryptObject(e[c],r)})),u}},{key:"encryptQuery",value:function(e,r){return this.encryptObject(e,r)}},{key:"decryptQuery",value:function(e,r){return this.decryptObject(e,r)}},{key:"encryptUrl",value:function(e,t){var n=e.split("?"),i=r(n,2),u=i[0],c=i[1],a=c;if(a){var l=c.split("&"),y={};l.forEach((function(e){var t=e.split("="),n=r(t,2),i=n[0],u=n[1];y[i]=decodeURIComponent(u)}));var o=this.encryptQuery(y,t);a=Object.keys(o).map((function(e){return"".concat(e,"=").concat(o[e])})).join("&")}return"".concat(u,"?").concat(a)}},{key:"encryptEventTracking",value:function(e){return this.encryptObject(e,{encryptSuffix:"_encrypt"})}},{key:"encryptAndDecryptFetch",value:function(r){return c(this,void 0,void 0,e().mark((function t(){var n,i,u,c,a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=r.func,i=r.params,u=r.options,c=this.encryptObject(i,u),e.next=4,n(c);case 4:return a=e.sent,e.abrupt("return",this.decryptObject({data:a},u).data);case 6:case"end":return e.stop()}}),t,this)})))}}]),a}(); 
 			}); 
		define("packages/rankings/pages/must-eat-ranking-list/constants/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var _=require("../../../constants/index"),i=_.REGION_TYPE,n=_.YEAR_TO_IMAGE_MAP;module.exports={MUST_EAT_RANK_TYPE:3,MUST_EAT_RANK_ID:122,MUST_EAT_SCENE_ID:189,REGION_TYPE:i,FILTER_DEFAULT_TEXT:{REGION:"全城",CATEGORY:{DEFAULT:"全部分类",MUST_EAT:"美食"},SORT:"排序"},CONTENT_TYPE:{CITY:"CITY",REGION:"REGION",CATEGORY:"CATEGORY",SORT:"SORT"},FILTER_DEFAULT_SELECTION:{REGION:"全城",CATEGORY:{DEFAULT:"全部分类",MUST_EAT:"全部美食"},SORT:"智能排序"},YEAR_TO_IMAGE_MAP:n,PLATFORM:1,API_PATH:{FIRST_SCREEN:"/mapi/shoprank/musteatfirstscreen.bin",SHOP_INFO:"/mapi/shoprank/musteatshopinfo.bin",CITY_LIST:"/mapi/shoprank/mustseriescitylist.bin"},MUST_EAT_PAGE_ID:"c_dianping_nova_bdk11zf6",MUST_EAT_LX_BID_MAP:{"partner-expose":"b_dianping_nova_fyrc8dle_mv","filter-item-expose":"b_dianping_nova_1b8mr99f_mv","filter-item-click":"b_dianping_nova_1b8mr99f_mc","filter-list-item-click-0":"b_dianping_nova_idubh7qc_mc","filter-list-item-click-1":"b_dianping_nova_5z2koj2p_mc","filter-list-item-click-2":"b_dianping_nova_j8ibszg0_mc","filter-list-item-expose-0":"b_dianping_nova_idubh7qc_mv","filter-list-item-expose-1":"b_dianping_nova_5z2koj2p_mv","filter-list-item-expose-2":"b_dianping_nova_j8ibszg0_mv","goto-union-expose":"b_dianping_nova_zc02zquc_mv","goto-union-click":"b_dianping_nova_zc02zquc_mc","city-change-expose":"b_dianping_nova_nqqd42cj_mv","city-change-click":"b_dianping_nova_nqqd42cj_mc","city-item-click":"b_dianping_nova_szxkxzss_mc","bottom-city-item-expose":"b_dianping_nova_jkrefqpw_mv","bottom-city-item-click":"b_dianping_nova_jkrefqpw_mc","rule-link-expose":"b_dianping_nova_qzwo2pwr_mv","rule-link-click":"b_dianping_nova_qzwo2pwr_mc","shop-item-expose":"b_dianping_nova_6xooe2o1_mv","shop-item-click":"b_dianping_nova_6xooe2o1_mc","empty-view-expose":"b_dianping_nova_avxox248_mv","shop-item-info-expose":"b_dianping_nova_c6wr73fl_mv","shop-item-info-click":"b_dianping_nova_c6wr73fl_mc","shop-item-image-expose":"b_dianping_nova_fvg9lb27_mv","shop-item-image-click":"b_dianping_nova_fvg9lb27_mc","shop-item-recommend-expose":"b_dianping_nova_m5342khx_mv","shop-item-recommend-click":"b_dianping_nova_m5342khx_mc"}}; 
 			}); 
		define("packages/rankings/pages/must-eat-ranking-list/constants/initialData.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("./index"),i=e.REGION_TYPE,t=e.FILTER_DEFAULT_TEXT,o={firstRegionId:i.DISTRICT,secondRegionId:-1,secondRegionType:0,thirdRegionId:0,thirdRegionType:0,regionId:0,regionType:0,regionName:t.REGION,regionList:[],categoryList:[],firstCategoryId:0,secondCategoryId:null,categoryName:t.CATEGORY.MUST_EAT,sortId:0,sortList:[],sortName:t.SORT};module.exports={DEFAULT_BASE_INFO:{rankType:3,regionId:0,topShopIds:"",cityId:1,cityName:"",originCityId:0,originCityName:"",latitude:0,longitude:0,utmSource:"",headImgUrl:"",partnerList:""},DEFAULT_CITY_LIST:{alphabetMap:{},hotList:[],overseasHotCities:[],alphabetList:[],aroundCities:[],moreCities:[],list:[],locCity:null},DEFAULT_FILTER:o,DEFAULT_SHOP_INFO:{isLocal:!0,shopIds:[],shopList:[],extraShopIds:[],extraShopList:[],isEnd:!1,start:0,pageSize:10,searchSortQueryId:"",recommendTips:"",isFirstPage:!0}}; 
 			}); 
		define("packages/rankings/pages/must-eat-ranking-list/services/getCityList.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),t=require("../constants/index"),n=t.API_PATH,u=t.MUST_EAT_RANK_ID,i=t.PLATFORM,a=require("../../../utils/request"),s=require("../../../utils/formatMustSeriesCityList");function p(){return(p=r(e().mark((function r(){var t,p,o,c,l;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t=getApp().userData,p=t.dpCityId,o=t.dpLocCityId,c={rankId:u,locCityId:o||p,platform:i},e.next=4,a(n.CITY_LIST,c);case 4:if(l=e.sent){e.next=7;break}return e.abrupt("return",null);case 7:return e.abrupt("return",s(l));case 8:case"end":return e.stop()}}),r)})))).apply(this,arguments)}module.exports=function(){return p.apply(this,arguments)}; 
 			}); 
		define("packages/rankings/pages/must-eat-ranking-list/services/getFirstScreen.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),t=require("../../../../../@babel/runtime/helpers/objectSpread2"),i=require("../constants/index"),o=i.API_PATH,n=i.MUST_EAT_RANK_ID,s=i.MUST_EAT_SCENE_ID,a=i.PLATFORM,d=i.REGION_TYPE,I=i.FILTER_DEFAULT_TEXT,u=require("../../../utils/formatMustSeriesShopInfo"),g=require("../../../utils/request");function c(e){var r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:1;return e?e.map((function(e,i){return t(t({},e),{},{regionName:3===r&&0===i&&e.regionId>0&&!e.list?"全部"+e.regionName:e.regionName,list:c(e.list,r+1)})})):e}function p(e){var r=e.regionList,t=e.categoryList,i=e.isLocal,o=e.regionId,n=[];i&&n.push({regionId:d.NEARBY,regionName:"附近",list:[{regionId:500,regionName:"500米"},{regionId:1e3,regionName:"1000米"},{regionId:2e3,regionName:"2000米"},{regionId:5e3,regionName:"5000米"}]}),n.push({regionId:d.DISTRICT,regionName:"行政区/商圈",list:r||[]});var s=-1,a=0,u=0,g=0,p=I.REGION,m=0,l=0;r.forEach((function(e){(e.list||[]).forEach((function(r){o===r.regionId&&(s=e.regionId,a=e.type,u=r.regionId,g=r.type,m=o,l=r.type,p=r.regionName)}))}));return{secondRegionId:s,secondRegionType:a,thirdRegionId:u,thirdRegionType:g,regionId:m,regionType:l,regionName:p,regionList:c(n),categoryList:t||[],sortList:[{sortName:"智能排序",sortId:0},{sortName:"距离优先",sortId:1},{sortName:"人气优先",sortId:2},{sortName:"低价优先",sortId:4},{sortName:"高价优先",sortId:5},{sortName:"收录时长优先",sortId:8},{sortName:"连续上榜时长优先",sortId:9},{sortName:"2024年新上榜优先",sortId:10}]}}function m(e,r){var i=e||{},o=i.header,n=i.shopIds,s=i.shopList,a=i.isLocal,d=i.regionList,I=void 0===d?[]:d,g=i.categoryList,c=i.partnerList,m=i.extraShopIds,l=i.originCityName,N=i.searchSortQueryId,h=r.baseInfo.cityId,y=o||{},f=y.actualCityId,T=y.cityName,L={shopIds:n,shopList:s,extraShopIds:m,isLocal:a,searchSortQueryId:N,recommendTips:""};return{baseInfo:{cityName:3508==(f||h)?"顺德":void 0===T?"上海":T,cityId:f||h,originCityName:l,headImgUrl:y.headImgUrl,partnerList:c},filter:p({regionList:I.map((function(e){return t(t({},e),{},{list:e.subRegions})})),categoryList:g,isLocal:a,regionId:r.baseInfo.regionId}),shopInfo:u(L)}}function l(){return(l=r(e().mark((function r(t){var i,d,I,u,c,p,l,N,h;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=t.baseInfo,d=i.cityId,I=i.regionId,u=i.latitude,c=i.longitude,p=i.originCityId,l=i.topShopIds,N={platform:a,rankId:n,cityId:d,sceneId:s,sortType:0,districtId:I,lat:+u,lng:+c,originCityId:p,dpid:"",topShopIds:l.join(","),isFirstScreen:!0,pageType:1},e.next=4,g(o.FIRST_SCREEN,N);case 4:if(h=e.sent){e.next=7;break}return e.abrupt("return",null);case 7:return e.abrupt("return",m(h,t));case 8:case"end":return e.stop()}}),r)})))).apply(this,arguments)}module.exports=function(e){return l.apply(this,arguments)}; 
 			}); 
		define("packages/rankings/pages/must-eat-ranking-list/services/getMoreCityList.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),t=require("../constants/index"),n=t.API_PATH,i=t.MUST_EAT_RANK_ID,u=t.PLATFORM,a=require("../../../utils/request");function s(){return(s=r(e().mark((function r(t){var s,o,c,p,l,d,f,I,b,y,m,h;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s=getApp().userData,o=s.dpCityId,c=s.dpLocCityId,p={rankId:i,locCityId:c||o,platform:u,pageCityId:t.baseInfo.cityId},e.next=4,a(n.CITY_LIST,p);case 4:if(l=e.sent){e.next=7;break}return e.abrupt("return",null);case 7:if(f=(d=l||{}).cityList,I=void 0===f?[]:f,b=d.moreCities,y=void 0===b?[]:b,I&&I.length){e.next=10;break}return e.abrupt("return",null);case 10:return m={},I.forEach((function(e){m[e.cityId]=e})),h=y.map((function(e){return m[e]})).filter((function(e){return e})),e.abrupt("return",{moreCities:h});case 14:case"end":return e.stop()}}),r)})))).apply(this,arguments)}module.exports=function(e){return s.apply(this,arguments)}; 
 			}); 
		define("packages/rankings/pages/must-eat-ranking-list/services/getShopDetail.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../../../@babel/runtime/helpers/toConsumableArray"),n=require("../constants/index"),s=n.API_PATH,i=n.MUST_EAT_SCENE_ID,a=n.PLATFORM,l=require("../../../utils/request");function o(e,t){var n=t.shopInfo,s=n.shopIds,i=n.extraShopIds,a=n.shopList,l=n.extraShopList,o=n.start,u=n.pageSize,h=r(a),p=r(l);return s.length-o>0&&(h=e.slice(0,s.length-o)),o+u>s.length&&(p=e.slice(s.length-o>0?s.length-o:0)),{shopList:h,extraShopList:p,start:o+u,isEnd:o+u>=s.length+i.length,isFirstPage:!1}}function u(){return(u=t(e().mark((function t(r){var n,u,h,p,c,g,d,I,b,f,x,S,m;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=r.baseInfo,u=n.cityId,h=n.latitude,p=n.longitude,c=n.originCityId,g=r.shopInfo,d=g.shopIds,I=g.extraShopIds,b=g.start,f=g.pageSize,x=[],x=d.length>=b+f?d.slice(b,b+f):b<d.length?d.slice(b).concat(I.slice(0,f-(d.length-b))):I.slice(b-d.length,b+f-d.length),S={shopIds:x.join(","),platform:a,sceneId:i,cityId:u,lat:+h,lng:+p,originCityId:c},e.next=7,l(s.SHOP_INFO,S);case 7:if(m=e.sent){e.next=10;break}return e.abrupt("return",null);case 10:return e.abrupt("return",o(m,r));case 11:case"end":return e.stop()}}),t)})))).apply(this,arguments)}module.exports=function(e){return u.apply(this,arguments)}; 
 			}); 
		define("packages/rankings/pages/must-eat-ranking-list/services/getShopList.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),t=require("../constants/index"),s=t.API_PATH,i=t.MUST_EAT_RANK_ID,n=t.MUST_EAT_SCENE_ID,o=t.PLATFORM,a=t.REGION_TYPE,p=require("../../../utils/formatMustSeriesShopInfo"),u=require("../../../utils/request");function d(e){var r=e||{},t=r.shopIds,s=r.shopList,i=r.isLocal,n=r.recommendTips,o=r.extraShopIds,a=r.searchSortQueryId;return p({shopIds:t,shopList:s,extraShopIds:o,isLocal:i,searchSortQueryId:a,recommendTips:n})}function I(){return(I=r(e().mark((function r(t){var p,I,c,l,y,T,h,S,f,g,m,E,R,_,b;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return p=t.baseInfo,I=p.cityId,c=p.latitude,l=p.longitude,y=p.originCityId,T=p.topShopIds,h=t.filter,S=h.firstRegionId,f=h.regionId,g=h.regionType,m=h.firstCategoryId,E=h.secondCategoryId,R=h.sortId,_={platform:o,rankId:i,cityId:I,sceneId:n,sortType:R,lat:+c,lng:+l,originCityId:y,categoryId:m,dpid:"",topShopIds:T.join(","),isFirstScreen:!1,shopType:10,pageType:1},S===a.DISTRICT?(_.districtId=f,_.districtType=g):S===a.NEARBY&&(_.distance=f),E&&(_.shopType=m,_.categoryId=E),e.next=7,u(s.FIRST_SCREEN,_);case 7:if(b=e.sent){e.next=10;break}return e.abrupt("return",null);case 10:return e.abrupt("return",d(b));case 11:case"end":return e.stop()}}),r)})))).apply(this,arguments)}module.exports=function(e){return I.apply(this,arguments)}; 
 			}); 
		define("packages/rankings/utils/formatMustSeriesCityList.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";module.exports=function(t){var i=t||{},n=i.hotCities,e=void 0===n?[]:n,r=i.cityList,o=void 0===r?[]:r,u=i.overseasHotCities,s=void 0===u?[]:u,a=i.aroundCities,c=void 0===a?[]:a,f=i.moreCities,l=void 0===f?[]:f,d=i.isInRank,C=i.locCityId;if(!o||!o.length)return null;var p={},v={};o.forEach((function(t){v[t.cityId]=t;var i=(t.cityPyName||"").slice(0,1).toUpperCase();i&&(p[i]||(p[i]=[]),p[i].push(t))}));var y=null;return d&&C&&(y=o.find((function(t){return t.cityId==C}))),{alphabetMap:p,hotCities:e.map((function(t){return v[t]})).filter((function(t){return t})),overseasHotCities:s.map((function(t){return v[t]})).filter((function(t){return t})),alphabetList:Object.keys(p).sort(),aroundCities:c.map((function(t){return v[t]})).filter((function(t){return t})),moreCities:l.map((function(t){return v[t]})).filter((function(t){return t})),list:o,isInRank:d,locActualCityId:C,locCity:y}}; 
 			}); 
		define("packages/rankings/utils/formatMustSeriesShopInfo.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";module.exports=function(s){var e=s.isLocal,t=s.searchSortQueryId,r=s.recommendTips,o=s.shopList||[],h=s.shopIds||[],i=s.extraShopIds||[],n=o&&o.length||0,a=o.slice(0,h.length),l=o.slice(h.length),c=!0;if(h||i){var d=(h?h.length:0)+(i?i.length:0);o.length<d&&(c=!1)}return{isEnd:c,start:n,shopIds:h||[],extraShopIds:i||[],shopList:a,extraShopList:l,isLocal:e,searchSortQueryId:t||"",recommendTips:r||"",isFirstPage:!0}}; 
 			}); 
		define("packages/rankings/utils/initMustSeriesBaseInfo.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("./poiIdDecorator");module.exports=function(e){var i=getApp().userData,d=i.dpCityId,o=i.dpLocCityId,r=i.dpCityName,p=i.dpLocCityName,u=t.encryptQuery(e||{}),c=u.cityid,y=u.regionid,a=u.topshopids,n=u.utm_source,s="*"===c?"":c,g=d||o||s||"",I=s||g,l=getApp().bridge.getLbsSync();return{originCityId:g,cityId:I,cityName:I===d?r:I===o?p:"",topShopIds:a?a.split(","):[],utmSource:n||"",regionId:y||0,latitude:l.latitude||0,longitude:l.longitude||0}}; 
 			}); 
		define("packages/rankings/utils/poiIdDecorator.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var d=new(0,require("../npm/@dp/poiid-encrypt-fronter/index").default)(["shopId","shopid","mtShopIdL","shopIdL","shopUuid","shopuuid","shopUUid","shopIds","topshopids","ids","extraShopIds","id","poiId","poi_id","brandIdList","uuid"]);module.exports=d; 
 			}); 
		define("packages/rankings/utils/request.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("../constants/index"),t=r.MAPI_DOMAIN,e=(r.SWIMLANE,require("./poiIdDecorator")),n=getApp().bridge.request,o=getApp().induction.OWL,c=getApp().induction.LOGAN;module.exports=function(r,u){return e.encryptAndDecryptFetch({func:function(e){return new Promise((function(u){n({url:"".concat(t).concat(r),data:e}).then((function(r){r&&200===r.statusCode?u(r.data):u(null)})).catch((function(){u(null),console.error(msg,err,report),c.log(msg),o.error.addError(msg,err,report)}))}))},params:u,options:{fillValue:0}})}; 
 			}); 
		__wxRoute = 'packages/rankings/components/common/expose-event-tracker/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/rankings/components/common/expose-event-tracker/index.js';	define("packages/rankings/components/common/expose-event-tracker/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({observer:null,exposedMap:null,properties:{eventTrackName:{type:String,value:""},eventTrackData:{type:Object,value:{}},disabled:{type:Boolean,value:!1},once:{type:Boolean,value:!0},key:{type:String,value:""},containerStyle:{type:String,value:""}},data:{targetSelector:"EVENT_TRACKER"},observers:{"disabled, key":function(){this.observer&&(this.observer.disconnect(),this.observer=null),this.observeEle()}},lifetimes:{attached:function(){this.observeEle()},detached:function(){this.observer&&(this.observer.disconnect(),this.observer=null)}},methods:{observeEle:function(){var e=this,t=this.properties,r=t.key,s=t.disabled,o=t.once;this.exposedMap||(this.exposedMap={});var a=this.exposedMap[r]&&o;if(!(this.observer||s||a)){var i=this.createIntersectionObserver({nativeMode:!0});i.relativeToViewport().observe("#".concat(this.data.targetSelector),(function(t){e.triggerEvent("moduleView",{name:e.properties.eventTrackName,ele:t,data:e.properties.eventTrackData},{composed:!0,bubbles:!0}),e.exposedMap[r]=!0,o&&i.disconnect()})),this.observer=i}}}}); 
 			}); 	require("packages/rankings/components/common/expose-event-tracker/index.js");
 		__wxRoute = 'packages/rankings/components/common/star/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/rankings/components/common/star/index.js';	define("packages/rankings/components/common/star/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{star:{type:Number,value:0},score:{type:String,value:""}},data:{starList:[10,20,30,40,50],classNameList:["empty","empty","empty","empty","empty"]},observers:{star:function(t){var e=this,s=this.data.starList.map((function(s){return e.getClassName(s,t)}));this.setData({classNameList:s})}},methods:{getClassName:function(t,e){var s=e>=48?50:e;return s>=t?"full":s>=t-5?"half":"empty"}}}); 
 			}); 	require("packages/rankings/components/common/star/index.js");
 		__wxRoute = 'packages/rankings/components/common/sticky/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/rankings/components/common/sticky/index.js';	define("packages/rankings/components/common/sticky/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("./selectQuery");Component({options:{addGlobalClass:!0,pureDataPattern:/^_/,multipleSlots:!0},behaviors:[t],properties:{offsetTop:{type:Number,value:0},zIndex:{type:Number,value:99},disabled:{type:Boolean,value:!1},container:{type:null}},data:{fixed:!1,height:0,_attached:!1,_containerHeight:0},observers:{disabled:function(t){this.data._attached&&(t?this.disconnectObserver():this.initObserver())},container:function(t){"function"==typeof t&&this.data.height&&this.observerContainer()},offsetTop:function(t){"number"==typeof t&&this.data._attached&&this.initObserver()}},lifetimes:{attached:function(){this.data._attached=!0,this.data.disabled||this.initObserver()},detached:function(){this.data._attached=!1,this.disconnectObserver()}},methods:{getContainerRect:function(){var t=this.data.container();return new Promise((function(e){return t.boundingClientRect(e).exec()}))},initObserver:function(){var t=this;this.disconnectObserver(),this.getRect(".sticky").then((function(e){t.setData({height:e.height}),t.observerContent(),t.observerContainer()}))},disconnectObserver:function(t){if(t){var e=this[t];e&&e.disconnect()}else this.contentObserver&&this.contentObserver.disconnect(),this.containerObserver&&this.containerObserver.disconnect()},observerContent:function(){var t=this,e=this.data.offsetTop;this.disconnectObserver("contentObserver");var i=this.createIntersectionObserver({thresholds:[1],initialRatio:1});i.relativeToViewport({top:-e}),i.observe(".sticky",(function(e){t.data.disabled||t.setFixed(e.boundingClientRect.top)})),this.contentObserver=i},observerContainer:function(){var t=this,e=this.data,i=e.container,n=e.height,r=e.offsetTop;"function"==typeof i&&(this.disconnectObserver("containerObserver"),this.getContainerRect().then((function(e){t.getRect(".sticky").then((function(i){var s=i.top,o=e.top,a=e.height,c=s-o,h=t.createIntersectionObserver({thresholds:[1],initialRatio:1});h.relativeToViewport({top:a-n-r-c}),h.observe(".sticky",(function(e){t.data.disabled||t.setFixed(e.boundingClientRect.top)})),t.data._relativeTop=c,t.data._containerHeight=a,t.containerObserver=h}))})))},setFixed:function(t){var e=this.data,i=e.height,n=e._containerHeight,r=e._relativeTop,s=e.offsetTop,o=n&&i?t>=i+s+r-n&&t<s:t<s;this.triggerEvent("scroll",{scrollTop:t,isFixed:o}),this.setData({fixed:o})}}}); 
 			}); 	require("packages/rankings/components/common/sticky/index.js");
 		__wxRoute = 'packages/rankings/components/mtd-mp/icon/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/rankings/components/mtd-mp/icon/index.js';	define("packages/rankings/components/mtd-mp/icon/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(0,require("../common/component").MtdComponent)({props:{dot:Boolean,info:null,size:null,color:String,mode:{type:String,value:"aspectFit"},customStyle:String,classPrefix:{type:String,value:"mtd-icon"},name:String},methods:{onClick:function(){this.$emit("click")}}}); 
 			}); 	require("packages/rankings/components/mtd-mp/icon/index.js");
 		__wxRoute = 'packages/rankings/components/mtd-mp/info/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/rankings/components/mtd-mp/info/index.js';	define("packages/rankings/components/mtd-mp/info/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(0,require("../common/component").MtdComponent)({props:{dot:Boolean,info:null,customStyle:String}}); 
 			}); 	require("packages/rankings/components/mtd-mp/info/index.js");
 		__wxRoute = 'packages/rankings/components/mtd-mp/loading/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/rankings/components/mtd-mp/loading/index.js';	define("packages/rankings/components/mtd-mp/loading/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(0,require("../common/component").MtdComponent)({props:{showIcon:{type:Boolean,value:!0},color:String,vertical:Boolean,type:{type:String,value:"circular"},size:String,textSize:String,textColor:String,closable:Boolean,showLoadingText:{type:Boolean,value:!1}},data:{array12:Array.from({length:12}),isShow:!0},methods:{onClose:function(){this.setData({isShow:!1}),this.$emit("close")}}}); 
 			}); 	require("packages/rankings/components/mtd-mp/loading/index.js");
 		__wxRoute = 'packages/rankings/components/mtd-mp/navigation-bar/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/rankings/components/mtd-mp/navigation-bar/index.js';	define("packages/rankings/components/mtd-mp/navigation-bar/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../common/component"),e=require("../common/utils");(0,t.MtdComponent)({classes:["title-class"],props:{title:String,subTitle:String,leftIcon:String,fixed:{type:Boolean,observer:"setHeight"},placeholder:{type:Boolean,observer:"setHeight"},leftText:String,rightText:String,customStyle:String,leftTextStyle:String,rightTextStyle:String,subtitleStyle:String,leftArrow:Boolean,primaryStyle:{type:Boolean,value:!1},primaryFrontColor:{type:String,value:"#fff"},backgroundColor:{type:String,value:"#fff"},border:{type:Boolean,value:!1},zIndex:{type:Number,value:1},safeAreaInsetTop:{type:Boolean,value:!1}},data:{height:46},created:function(){var t=(0,e.getSystemInfoSync)().statusBarHeight;this.setData({statusBarHeight:t,height:46+t})},mounted:function(){this.setHeight()},methods:{preventTouchMove:function(){},onClickLeft:function(){this.$emit("click-left")},onClickRight:function(){this.$emit("click-right")},setHeight:function(){var t=this;this.data.fixed&&this.data.placeholder&&wx.nextTick((function(){(0,e.getRect)(t,".mtd-navigation-bar").then((function(e){e&&"height"in e&&t.setData({height:e.height})}))}))}}}); 
 			}); 	require("packages/rankings/components/mtd-mp/navigation-bar/index.js");
 		__wxRoute = 'packages/rankings/components/must-series/banner/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/rankings/components/must-series/banner/index.js';	define("packages/rankings/components/must-series/banner/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{headImageUrl:{type:String,value:"",observer:function(e,t){e!==t&&this.setData({imageUrl:e})}}},data:{imageUrl:""},methods:{onRuleClick:function(){this.triggerEvent("moduleClick",{name:"rule-link-click"},{composed:!0,bubbles:!0}),this.triggerEvent("ruleClick")}}}); 
 			}); 	require("packages/rankings/components/must-series/banner/index.js");
 		__wxRoute = 'packages/rankings/components/must-series/bottom-section/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/rankings/components/must-series/bottom-section/index.js';	define("packages/rankings/components/must-series/bottom-section/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator");Component({properties:{isEnd:{type:Boolean,value:!1},moreCityList:{type:Array,value:[]},partnerList:{type:Array,value:[]},partnerTitle:{type:String,value:""}},data:{},methods:{handleCityClick:function(r){var i=this;return t(e().mark((function t(){var n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:n=r.currentTarget.dataset.city,i.triggerEvent("moduleClick",{name:"bottom-city-item-click",data:{custom:{item_id:n.cityId}}},{composed:!0,bubbles:!0}),i.triggerEvent("cityChange",n);case 3:case"end":return e.stop()}}),t)})))()},gotoUnion:function(){this.triggerEvent("moduleClick",{name:"goto-union-click"},{composed:!0,bubbles:!0}),getApp().navigation.forwardTo({url:"/pages/ranklist/ranklist"})}}}); 
 			}); 	require("packages/rankings/components/must-series/bottom-section/index.js");
 		__wxRoute = 'packages/rankings/components/must-series/city-list-filter/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/rankings/components/must-series/city-list-filter/index.js';	define("packages/rankings/components/must-series/city-list-filter/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{isShow:{type:Boolean,value:!1},locCity:{type:Object,value:null},aroundCities:{type:Array,value:[]},hotCities:{type:Array,value:[]},overseasHotCities:{type:Array,value:[]},alphabetList:{type:Array,value:[]},alphabetMap:{type:Object,value:{}}},data:{scrollIntoView:""},methods:{handleCityClick:function(t){var e=t.currentTarget.dataset.city,a=t.currentTarget.dataset.type;this.triggerEvent("moduleClick",{name:"city-item-click",data:{title:e.cityName,custom:{tab_name:a,city_id:e.cityId}}},{composed:!0,bubbles:!0}),this.triggerEvent("cityChange",e),this.handleClose()},handleClose:function(){this.triggerEvent("close")},gotoAlphabet:function(t){var e=t.currentTarget.dataset.letter;this.setData({scrollIntoView:-1===e?"city-fast-filer-bock":"letter-".concat(e)})},preventScroll:function(){}}}); 
 			}); 	require("packages/rankings/components/must-series/city-list-filter/index.js");
 		__wxRoute = 'packages/rankings/components/must-series/empty-shop-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/rankings/components/must-series/empty-shop-list/index.js';	define("packages/rankings/components/must-series/empty-shop-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{isShopEmpty:{type:Boolean,value:!1},valLab:{type:Object,value:{}}},methods:{}}); 
 			}); 	require("packages/rankings/components/must-series/empty-shop-list/index.js");
 		__wxRoute = 'packages/rankings/components/must-series/filter-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/rankings/components/must-series/filter-item/index.js';	define("packages/rankings/components/must-series/filter-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{isActive:{type:Boolean,value:!1},isSelected:{type:Boolean,value:!1},text:{type:String,value:""},minWidth:{type:Number,value:0},index:{type:Number,value:0},tabName:{type:String,value:""}},methods:{handleClick:function(){this.triggerEvent("click"),this.triggerEvent("moduleClick",{name:"filter-item-click",data:{index:this.properties.index,title:this.properties.text,region_id:"-999",custom:{tab_name:this.properties.tabName,region_name:"-999",sub_theme_id:"-999",region_level:1,theme_id:"-999"}}},{composed:!0,bubbles:!0})}}}); 
 			}); 	require("packages/rankings/components/must-series/filter-item/index.js");
 		__wxRoute = 'packages/rankings/components/must-series/filter-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/rankings/components/must-series/filter-list/index.js';	define("packages/rankings/components/must-series/filter-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{list:Array,column:Number,nameKey:String,idKey:String,typeKey:String,tabName:String,showCount:Boolean,selectArr:Array,isShow:Boolean},data:{multiList:[],selectIdxArr:[],selectDataArr:[],animationStyle:""},observers:{"list, selectArr":function(t,e){this.updateMultiList(t,e)},isShow:function(t){var e=this;t?wx.nextTick((function(){e.setData({animationStyle:"height: 40vh"})})):this.setData({animationStyle:""})}},methods:{updateMultiList:function(t,e){for(var i=this,s=[t],r=[],a=function(t){if(!s[t])return 1;s[t].forEach((function(a,n){(i.properties.typeKey?e[t]&&a[i.properties.idKey]===e[t].id&&a[i.properties.typeKey]===e[t].type:a[i.properties.idKey]===e[t])&&(r.push(n),a.list&&s.push(a.list))}))},n=0;n<this.properties.column&&!a(n);n++);this.setData({multiList:s,selectDataArr:e,selectIdxArr:r})},onClickItem:function(t){var e=t.currentTarget.dataset,i=e.listIdx,s=e.idx,r=this.properties,a=r.typeKey,n=r.idKey,o=r.nameKey,l=this.data.multiList[i][s];if(this.triggerEvent("moduleClick",{name:"filter-list-item-click-".concat(i),data:{title:l[o],index:i,region_id:"-999",custom:{tab_name:this.properties.tabName,region_name:"-999",sub_theme_id:"-999",region_level:1,theme_id:"-999"}}},{composed:!0,bubbles:!0}),s!==this.data.selectIdxArr[i]){var c=this.data.selectDataArr.slice(0,i);c.push(a?{id:l[n],type:l[a]}:l[n]),l.list?this.updateMultiList(this.properties.list,c):(this.triggerEvent("change",{selectArr:c,id:l[n],name:l[o],type:l[a]}),this.handleClose())}else l.list||this.triggerEvent("close")},handleClose:function(){this.triggerEvent("close")},preventScroll:function(){}}}); 
 			}); 	require("packages/rankings/components/must-series/filter-list/index.js");
 		__wxRoute = 'packages/rankings/components/must-series/recommend-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/rankings/components/must-series/recommend-list/index.js';	define("packages/rankings/components/must-series/recommend-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{item:{type:Object,value:{}}},data:{recommendReasonIndex:0},methods:{handleRecommendReasonChange:function(e){this.setData({recommendReasonIndex:e.detail.current}),this.triggerEvent("recommendReasonChange",e.detail)},handleRecommendTouchMove:function(){},handleRecommendClick:function(e){var t=e.currentTarget.dataset.index,n=this.properties.item,o=n.shopUuid,i=n.shopId,d=n.recommendReasonList,a=d?d[t]:"";this.triggerEvent("moduleClick",{name:"shop-item-recommend-click",data:{shopuuid:o||i,index:t,poi_id:i,title:a}},{composed:!0,bubbles:!0}),this.triggerEvent("goShopDetail")}}}); 
 			}); 	require("packages/rankings/components/must-series/recommend-list/index.js");
 		__wxRoute = 'packages/rankings/components/must-series/shop-divider/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/rankings/components/must-series/shop-divider/index.js';	define("packages/rankings/components/must-series/shop-divider/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{extraShopList:{type:Array,value:[]},shopList:{type:Array,value:[]},recommendTips:{type:String,value:""},defaultTips:{type:String,value:""},valLab:{type:Object,value:{}}},methods:{}}); 
 			}); 	require("packages/rankings/components/must-series/shop-divider/index.js");
 		__wxRoute = 'packages/rankings/components/must-series/shop-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/rankings/components/must-series/shop-item/index.js';	define("packages/rankings/components/must-series/shop-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../constants/index"),a=t.REGION_TYPE,i=t.YEAR_TO_IMAGE_MAP,o=require("../../mtd-mp/common/utils").getSystemInfoSync,r=require("../../../utils/poiIdDecorator");Component({options:{pureDataPattern:/^_/},properties:{item:{type:Object,value:{}},index:{type:Number,value:0},extraData:{type:Object,value:{}}},data:{swiperPageIndex:0,_recommendReasonIndex:0,YEAR_TO_IMAGE_MAP:i,distanceStr:"",showIncludeYear:!1,showShopTag:!1,valLab:{}},observers:{"index, item, extraData":function(t,a,i){if(a){var r=a.distance,s=i.filter.sortId,n=i.shopInfo,h=n.isLocal,d=n.firstRegionId,c=o().windowWidth>390;this.setData({distanceStr:this.getDistanceStr(r,h,d),showIncludeYear:this.getShowIncludeYear(a,s,c),showShopTags:this.getShowShopTags(a,s,c),valLab:this.getShopItemExposeValLab(e({index:t,item:a},i))})}}},methods:{getShopItemExposeValLab:function(e){var t=e.index,a=e.item,i=e.shopInfo,o=e.filter,r=e.isExtra,s=i.shopList,n=i.extraShopList,h=r?t+s.length:t,d=r?n.length>0?1:3:2;return{index:h,poi_id:a.shopUuid||a.shopId,shopuuid:a.shopUuid||a.shopId,title:a.shopName,query_id:i.searchSortQueryId,category_id:o.firstCategoryId,custom:{theme_name:"eat",label_type:a.markedShop,show_style:d,refer_query_id:i.searchSortQueryId,dpsr_query_id:i.searchSortQueryId,category_id:o.firstCategoryId,distance:a.distance}}},getShowShopTags:function(e,t,a){var i=e.includeYear,o=e.shopTags;return!(!o||!o.length)&&!(8===t&&i>3&&(!a||markedShop))},getShowIncludeYear:function(e,t,a){var i=e.includeYear,o=e.markedShop;return!(this.getShowShopTags(e,t,a)&&(!a||o))&&(8===t&&i>3||8!==t&&i>=10)},getEventTrackParams:function(){var t=this.properties.valLab,a=this.properties.item.recommendReasonList,i=a?a[this.data._recommendReasonIndex]:"";return e(e({},t),{},{custom:e(e({},t.custom),{},{picture_index:this.data.swiperPageIndex,swiper_page_index:this.data.swiperPageIndex,recommend_reason:i})})},handleRecommendReasonChange:function(e){this.setData({_recommendReasonIndex:e.detail.current})},handleSwiperPageChange:function(e){this.setData({swiperPageIndex:e.detail.current})},formatDistance:function(e){return isNaN(Number(e))?e:((e=Math.round(e))+"").length<4?e+"m":Math.ceil(e/Math.pow(10,2))/Math.pow(10,1)+"km"},getDistanceStr:function(e,t,i){return e?i===a.SUBWAY?"距站点直线".concat(this.formatDistance(e)):t?this.formatDistance(e):"距市中心".concat(this.formatDistance(e)):""},handleImageClick:function(e){var t=e.currentTarget.dataset.index,a=this.properties.item,i=a.shopUuid,o=a.shopId;this.triggerEvent("moduleClick",{name:"shop-item-image-click",data:{shopuuid:i||o,index:t,poi_id:o}},{composed:!0,bubbles:!0}),this.goShopDetail()},handleShopInfoClick:function(){var e=this.getEventTrackParams();this.triggerEvent("moduleClick",{name:"shop-item-info-click",data:e},{composed:!0,bubbles:!0}),this.goShopDetail()},handleShopClick:function(){this.goShopDetail()},goShopDetail:function(){var e=this.getEventTrackParams();this.triggerEvent("moduleClick",{name:"shop-item-click",data:e},{composed:!0,bubbles:!0});var t=this.properties.item,a=t.shopId,i=t.uuid,o=t.shopType,s=r.encryptUrl("/pages/poi/poi?shopUuid=".concat(i,"&shopId=").concat(a,"&shopType=").concat(o));getApp().navigation.forwardTo({url:s})}}}); 
 			}); 	require("packages/rankings/components/must-series/shop-item/index.js");
 		__wxRoute = 'packages/rankings/components/must-series/title-bar/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/rankings/components/must-series/title-bar/index.js';	define("packages/rankings/components/must-series/title-bar/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{title:{type:String,value:""}},data:{isImmersive:!0},methods:{handleClose:function(){this.triggerEvent("close")}}}); 
 			}); 	require("packages/rankings/components/must-series/title-bar/index.js");
 		__wxRoute = 'packages/rankings/pages/must-eat-ranking-list/components/filter/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/rankings/pages/must-eat-ranking-list/components/filter/index.js';	define("packages/rankings/pages/must-eat-ranking-list/components/filter/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../constants/index"),e=t.FILTER_DEFAULT_TEXT,n=t.CONTENT_TYPE,i=t.FILTER_DEFAULT_SELECTION;Component({properties:{cityName:{type:String,value:""},cityId:{type:Number,value:0},rankType:{type:String,value:""},filterData:{type:Object,value:{}},offsetTop:{type:Number,value:0},cityList:{type:Object,value:{}}},data:{contentType:"",CONTENT_TYPE:n,FILTER_DEFAULT_SELECTION:i,FILTER_DEFAULT_TEXT:e},methods:{handleCityClick:function(){},clickFilterItem:function(t){var e=t.currentTarget.dataset.type;this.triggerEvent("moduleClick",{name:"city-change-click",data:{title:this.properties.cityName}},{composed:!0,bubbles:!0}),e!==this.data.contentType?(this.triggerEvent("scrollFilterToTop"),this.setData({contentType:e})):this.handleClose()},handleClose:function(){this.setData({contentType:""})},handleRegionChange:function(t){this.triggerEvent("regionChange",t.detail)},handleCategoryChange:function(t){this.triggerEvent("categoryChange",t.detail)},handleSortChange:function(t){this.triggerEvent("sortChange",t.detail)},handleCityChange:function(t){this.triggerEvent("cityChange",t.detail)}}}); 
 			}); 	require("packages/rankings/pages/must-eat-ranking-list/components/filter/index.js");
 		__wxRoute = 'packages/rankings/pages/must-eat-ranking-list/components/shop-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/rankings/pages/must-eat-ranking-list/components/shop-list/index.js';	define("packages/rankings/pages/must-eat-ranking-list/components/shop-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{shopInfo:{type:Object,value:{}},filter:{type:Object,value:{}},baseInfo:{type:Object,value:{}},cityList:{type:Object,value:[]}},observers:{"shopInfo.shopList,shopInfo.isFirstPage":function(t,e){e&&this.setData({shopList:t})},"shopInfo.extraShopList,shopInfo.isFirstPage":function(t,e){e&&this.setData({extraShopList:t})}},data:{shopList:[],extraShopList:[]},methods:{handleCityChange:function(t){this.triggerEvent("cityChange",t.detail)}}}); 
 			}); 	require("packages/rankings/pages/must-eat-ranking-list/components/shop-list/index.js");
 		__wxRoute = 'packages/rankings/pages/must-eat-ranking-list/must-eat-ranking-list';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/rankings/pages/must-eat-ranking-list/must-eat-ranking-list.js';	define("packages/rankings/pages/must-eat-ranking-list/must-eat-ranking-list.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../../@babel/runtime/helpers/objectSpread2"),a=require("./services/getCityList"),i=require("./services/getFirstScreen"),s=require("./services/getMoreCityList"),o=require("./services/getShopList"),c=require("./services/getShopDetail"),l=require("./constants/initialData"),u=l.DEFAULT_BASE_INFO,d=l.DEFAULT_CITY_LIST,f=l.DEFAULT_FILTER,p=l.DEFAULT_SHOP_INFO,h=require("./constants//index"),g=h.MUST_EAT_RANK_ID,v=h.MUST_EAT_RANK_TYPE,m=h.MUST_EAT_PAGE_ID,I=h.MUST_EAT_LX_BID_MAP,y=require("../../utils/initMustSeriesBaseInfo"),T=require("../../components/mtd-mp/common/utils").getSystemInfoSync,b=require("../../utils/poiIdDecorator"),w=getApp().induction.LX,L={isLoading:!1,data:{isImmersive:!0,scrollViewTop:0,filterOffsetTop:0,analytics:{cid:m},baseInfo:r({},u),cityList:r({},d),filter:r({},f),shopInfo:r({},p)},onReady:function(){var e=T().statusBarHeight;this.setData({filterOffsetTop:46+e})},onLoad:function(e){var i=this;return n(t().mark((function n(){var s;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return s=y(e),i.setData({baseInfo:r(r({},i.data.baseInfo),s)}),i.reportPV(),i.observeBanner(),a(i.data).then((function(e){e&&i.setData({cityList:r(r({},i.data.cityList),e)})})),t.next=7,i.fetchFirstScreen();case 7:case"end":return t.stop()}}),n)})))()},observeBanner:function(){var e=this;this.createIntersectionObserver(this).relativeToViewport({top:-200}).observe("#banner-wrapper",(function(t){e.selectComponent("#title-bar").setData({isImmersive:t.intersectionRatio>0})}))},handleModuleView:function(e){var t=e.detail,n=t.name,a=t.data,i=b.encryptEventTracking(r(r({},a),{},{custom:r({city_id:this.data.baseInfo.cityId,rank_id:g,rank_type:v},a?a.custom:{})})),s=I[n];w.moduleView(s,i),console.info(s,i)},handleModuleClick:function(e){var t=e.detail,n=t.name,a=t.data,i=b.encryptEventTracking(r(r({},a),{},{custom:r({city_id:this.data.baseInfo.cityId,rank_id:g,rank_type:v},a?a.custom:{})})),s=I[n];w.moduleClick(s,i),console.info(s,i)},reportPV:function(){w.pageView(this.data.analytics.cid,{custom:{city_id:this.data.baseInfo.cityId,rank_id:g,rank_type:v}})},handleClose:function(){getCurrentPages().length>1?getApp().navigation.back():getApp().navigation.redirectTo({url:"/pages/ranklist/ranklist"})},fetchFirstScreen:function(e){var a=this;return n(t().mark((function n(){var s;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,i(a.data);case 2:(s=t.sent)&&a.setData({baseInfo:r(r({},a.data.baseInfo),s.baseInfo),filter:r(r({},a.data.filter),s.filter),shopInfo:r(r({},a.data.shopInfo),s.shopInfo)},e);case 4:case"end":return t.stop()}}),n)})))()},handleRuleClick:function(){var e="https://m.dianping.com/an/ranklist/musteat2023/page/rule?notitlebar=1&cityid=".concat(this.data.baseInfo.cityId,"&rankType=3&from=2024");getApp().navigation.forwardTo({url:"/pages/webview/webview?url="+encodeURIComponent(e)})},handleScrollToTop:function(e){var t=this,n=this.createSelectorQuery().in(this);n.select("#filter-scroll-anchor").boundingClientRect(),n.select("#shop-list-scroll-view").scrollOffset(),n.exec((function(n){var r=n[0],a=n[1];if(r&&a){var i=r.top-t.data.filterOffsetTop+1,s=a.scrollTop;(i>0||e)&&t.setData({scrollViewTop:s+i})}}))},handleFilterScrollToTop:function(){this.handleScrollToTop()},handleFilterChange:function(){var e=this;return n(t().mark((function n(){var a;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,o(e.data);case 2:(a=t.sent)&&e.setData({shopInfo:r(r({},e.data.shopInfo),a)},(function(){e.handleScrollToTop(!0)}));case 4:case"end":return t.stop()}}),n)})))()},handleCityChange:function(e){var a=this;return n(t().mark((function n(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:a.setData({baseInfo:r(r({},a.data.baseInfo),{},{cityId:e.detail.cityId,cityName:e.detail.cityName}),filter:r({},f)}),a.handleScrollToTop(!0),a.fetchFirstScreen(),a.fetchMoreCityList();case 4:case"end":return t.stop()}}),n)})))()},handleRegionChange:function(e){var a=this;return n(t().mark((function n(){var i,s,o,c,l,u,d,f,p,h;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:i=e.detail,s=i.selectArr,o=i.id,c=i.name,l=i.type,u=s.length>0?s[0].id:null,s.length>1?(d=s[1].id,f=s[1].type):d=null,s.length>2?(p=s[2].id,h=s[2].type):p=null,a.setData({filter:r(r({},a.data.filter),{},{firstRegionId:u,secondRegionId:d,secondRegionType:f,thirdRegionId:p,thirdRegionType:h,regionId:o,regionType:l,regionName:c})}),a.handleFilterChange();case 6:case"end":return t.stop()}}),n)})))()},handleCategoryChange:function(e){var a=this;return n(t().mark((function n(){var i,s,o;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:i=e.detail,s=i.id,o=i.name,a.setData({filter:r(r({},a.data.filter),{},{firstCategoryId:s,secondCategoryId:null,categoryName:o})}),a.handleFilterChange();case 3:case"end":return t.stop()}}),n)})))()},handleSortChange:function(e){var a=this;return n(t().mark((function n(){var i,s,o;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:i=e.detail,s=i.id,o=i.name,a.setData({filter:r(r({},a.data.filter),{},{sortId:s,sortName:o})}),a.handleFilterChange();case 3:case"end":return t.stop()}}),n)})))()},getMoreShopInfo:function(){var a=this;return n(t().mark((function n(){var i,s;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!a.data.shopInfo.isEnd&&!a.isLoading){t.next=2;break}return t.abrupt("return");case 2:return a.isLoading=!0,i=a.selectComponent("#shop-list"),t.next=6,c(a.data);case 6:(s=t.sent)&&(i.setData({shopList:[].concat(e(i.data.shopList),e(s.shopList)),extraShopList:[].concat(e(i.data.extraShopList),e(s.extraShopList))}),a.setData({shopInfo:r(r({},a.data.shopInfo),{},{start:s.start,isEnd:s.isEnd,isFirstPage:s.isFirstPage})})),a.isLoading=!1;case 9:case"end":return t.stop()}}),n)})))()},fetchMoreCityList:function(){var e=this;return n(t().mark((function n(){var a;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,s(e.data);case 2:(a=t.sent)&&e.setData({cityList:r(r({},e.data.cityList),a)});case 4:case"end":return t.stop()}}),n)})))()}};getApp().framework.pageBase(L); 
 			}); 	require("packages/rankings/pages/must-eat-ranking-list/must-eat-ranking-list.js");
 	