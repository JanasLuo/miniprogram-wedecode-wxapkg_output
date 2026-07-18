/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx4=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx4:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx4 || [];
function gz$gwx4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_1)return __WXML_GLOBAL__.ops_cached.$gwx4_1
__WXML_GLOBAL__.ops_cached.$gwx4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'guidelist']])
Z([3,'guidewords'])
Z([3,'tapTag'])
Z([a,[3,'words-item '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'selected']],[1,'selected'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'iD']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'icon']],[[6],[[6],[[7],[3,'item']],[3,'icon']],[3,'url']]])
})(__WXML_GLOBAL__.ops_cached.$gwx4_1);return __WXML_GLOBAL__.ops_cached.$gwx4_1
}
function gz$gwx4_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_2)return __WXML_GLOBAL__.ops_cached.$gwx4_2
__WXML_GLOBAL__.ops_cached.$gwx4_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[6],[[7],[3,'directinfo']],[3,'commonList']],[[6],[[6],[[7],[3,'directinfo']],[3,'commonList']],[3,'length']]])
Z([3,'list-direct'])
Z([3,'direct'])
Z([[6],[[7],[3,'directinfo']],[3,'commonList']])
Z([3,'commonItem'])
Z([a,[3,'direct '],[[2,'?:'],[[2,'&&'],[[2,'!'],[[7],[3,'morehidden']]],[[2,'>'],[[7],[3,'index']],[1,0]]],[1,'hidden'],[1,'']]])
Z([a,[3,'common-direct '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'direct']],[3,'wordType']],[1,5]],[1,'border-bottom'],[1,'']]])
Z([[6],[[7],[3,'direct']],[3,'picTag']])
Z([[6],[[6],[[7],[3,'direct']],[3,'picTag']],[3,'icon']])
Z([3,'tapDirect'])
Z([a,[3,'common-right '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'direct']],[3,'wordType']],[1,5]],[1,'common-brand-right'],[1,'']]])
Z([[6],[[7],[3,'direct']],[3,'clickUrl']])
Z([[2,'&&'],[[6],[[7],[3,'direct']],[3,'brandIconList']],[[6],[[6],[[7],[3,'direct']],[3,'brandIconList']],[3,'length']]])
Z(z[12])
Z([[2,'&&'],[[6],[[7],[3,'direct']],[3,'dealInfoList']],[[6],[[6],[[7],[3,'direct']],[3,'dealInfoList']],[3,'length']]])
Z([3,'promo'])
Z([[6],[[7],[3,'direct']],[3,'dealInfoList']])
Z([3,'promoItem'])
Z([3,'common-promo-container'])
Z([[12],[[6],[[7],[3,'promoRegex']],[3,'test']],[[5],[[6],[[7],[3,'promo']],[3,'title']]]])
Z(z[19])
Z([[2,'&&'],[[6],[[7],[3,'direct']],[3,'itemList']],[[6],[[6],[[7],[3,'direct']],[3,'itemList']],[3,'length']]])
Z([3,'cate'])
Z([[6],[[7],[3,'direct']],[3,'itemList']])
Z([3,'categoryItem'])
Z([3,'navCategory'])
Z([3,'common-category-container'])
Z([[6],[[7],[3,'cate']],[3,'titleUrl']])
Z([3,'category-text'])
Z([[6],[[7],[3,'cate']],[3,'title']])
Z([[6],[[7],[3,'cate']],[3,'countText']])
Z([[2,'&&'],[[6],[[7],[3,'direct']],[3,'brandProductList']],[[6],[[6],[[7],[3,'direct']],[3,'brandProductList']],[3,'length']]])
Z([3,'extra-direct-product'])
Z([a,[3,'height: '],[[2,'?:'],[[6],[[7],[3,'direct']],[3,'dealInfoItem']],[1,'470rpx'],[1,'394rpx']]])
Z([[6],[[7],[3,'direct']],[3,'dealInfoItem']])
Z([[2,'>'],[[6],[[7],[3,'commonList']],[3,'length']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx4_2);return __WXML_GLOBAL__.ops_cached.$gwx4_2
}
function gz$gwx4_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_3)return __WXML_GLOBAL__.ops_cached.$gwx4_3
__WXML_GLOBAL__.ops_cached.$gwx4_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'list-global'])
Z([3,'tab'])
Z([[7],[3,'tabs']])
Z([3,'tabItem'])
Z([3,'switchTab'])
Z([3,'tab-item'])
Z([[7],[3,'index']])
Z([[2,'==='],[[7],[3,'globalindex']],[[7],[3,'index']]])
Z([[2,'==='],[[7],[3,'globalindex']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx4_3);return __WXML_GLOBAL__.ops_cached.$gwx4_3
}
function gz$gwx4_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_4)return __WXML_GLOBAL__.ops_cached.$gwx4_4
__WXML_GLOBAL__.ops_cached.$gwx4_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'sourcedto']],[[6],[[7],[3,'sourcedto']],[3,'image']]],[[6],[[7],[3,'sourcedto']],[3,'url']]])
})(__WXML_GLOBAL__.ops_cached.$gwx4_4);return __WXML_GLOBAL__.ops_cached.$gwx4_4
}
function gz$gwx4_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_5)return __WXML_GLOBAL__.ops_cached.$gwx4_5
__WXML_GLOBAL__.ops_cached.$gwx4_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx4_5);return __WXML_GLOBAL__.ops_cached.$gwx4_5
}
function gz$gwx4_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_6)return __WXML_GLOBAL__.ops_cached.$gwx4_6
__WXML_GLOBAL__.ops_cached.$gwx4_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'list']],[[6],[[7],[3,'list']],[3,'length']]])
Z([3,'list-container'])
Z([3,'cardIndex'])
Z([3,'card'])
Z([[7],[3,'list']])
Z(z[2])
Z([a,[3,'shop-item-container '],[[2,'?:'],[[2,'&&'],[[7],[3,'hasMore']],[[2,'>'],[[7],[3,'cardIndex']],[1,4]]],[1,'hidden'],[1,'']]])
Z([[2,'&&'],[[6],[[7],[3,'card']],[3,'shopInfo']],[[6],[[6],[[7],[3,'card']],[3,'shopInfo']],[3,'adShop']]])
Z([3,'tapShop'])
Z([3,'openDish'])
Z([3,'tapPromo'])
Z([[7],[3,'card']])
Z([[7],[3,'cardIndex']])
Z([[7],[3,'lxData']])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[13])
Z([[7],[3,'hasMore']])
})(__WXML_GLOBAL__.ops_cached.$gwx4_6);return __WXML_GLOBAL__.ops_cached.$gwx4_6
}
function gz$gwx4_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_7)return __WXML_GLOBAL__.ops_cached.$gwx4_7
__WXML_GLOBAL__.ops_cached.$gwx4_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'search-banner'])
Z([[7],[3,'currKeyword']])
Z(z[1])
Z([[2,'&&'],[[7],[3,'searchSuggest']],[[6],[[7],[3,'searchSuggest']],[3,'length']]])
Z([3,'suggestList'])
Z([3,'true'])
Z([[7],[3,'searchSuggest']])
Z([3,'suggestItem'])
Z([3,'suggest-container'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'eventtype']],[1,'direct_poi']],[[2,'!=='],[[7],[3,'from']],[1,'vote']]])
Z([3,'navURL'])
Z([3,'direct-item border-bottom'])
Z([[6],[[7],[3,'item']],[3,'direct']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'keyword']])
Z([[6],[[7],[3,'item']],[3,'url']])
Z([3,'direct-content'])
Z([[6],[[7],[3,'item']],[3,'distance']])
Z([[6],[[7],[3,'item']],[3,'shopPower']])
Z([[6],[[7],[3,'item']],[3,'reviewCount']])
Z([3,'direct-bottom'])
Z([[6],[[7],[3,'item']],[3,'categoryname']])
Z([3,'direct-address'])
Z([[6],[[7],[3,'item']],[3,'regionname']])
Z([[6],[[7],[3,'item']],[3,'address']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'eventtype']],[1,'search_common']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'eventtype']],[1,'direct_business_brand']])
Z(z[10])
Z([3,'direct-item brand-item border-bottom'])
Z(z[12])
Z(z[13])
Z(z[15])
Z([[6],[[7],[3,'item']],[3,'displayinfo']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'eventtype']],[1,'direct_movie']],[[2,'!=='],[[7],[3,'from']],[1,'vote']]])
Z(z[10])
Z([3,'direct-item movie-item border-bottom'])
Z(z[12])
Z(z[13])
Z(z[15])
Z(z[32])
Z([[7],[3,'notLoading']])
})(__WXML_GLOBAL__.ops_cached.$gwx4_7);return __WXML_GLOBAL__.ops_cached.$gwx4_7
}
function gz$gwx4_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_8)return __WXML_GLOBAL__.ops_cached.$gwx4_8
__WXML_GLOBAL__.ops_cached.$gwx4_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'list']],[[6],[[7],[3,'list']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx4_8);return __WXML_GLOBAL__.ops_cached.$gwx4_8
}
function gz$gwx4_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_9)return __WXML_GLOBAL__.ops_cached.$gwx4_9
__WXML_GLOBAL__.ops_cached.$gwx4_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'configs']],[[2,'==='],[[6],[[7],[3,'configs']],[3,'length']],[1,2]]])
})(__WXML_GLOBAL__.ops_cached.$gwx4_9);return __WXML_GLOBAL__.ops_cached.$gwx4_9
}
function gz$gwx4_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_10)return __WXML_GLOBAL__.ops_cached.$gwx4_10
__WXML_GLOBAL__.ops_cached.$gwx4_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'findList']],[[6],[[7],[3,'findList']],[3,'length']]])
Z([[7],[3,'changeanother']])
})(__WXML_GLOBAL__.ops_cached.$gwx4_10);return __WXML_GLOBAL__.ops_cached.$gwx4_10
}
function gz$gwx4_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_11)return __WXML_GLOBAL__.ops_cached.$gwx4_11
__WXML_GLOBAL__.ops_cached.$gwx4_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'historyList']],[[6],[[7],[3,'historyList']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx4_11);return __WXML_GLOBAL__.ops_cached.$gwx4_11
}
function gz$gwx4_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_12)return __WXML_GLOBAL__.ops_cached.$gwx4_12
__WXML_GLOBAL__.ops_cached.$gwx4_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'hotList']],[[6],[[7],[3,'hotList']],[3,'length']]])
Z([3,'search-hot'])
Z([[7],[3,'hotTitle']])
Z(z[0])
Z([3,'hot'])
Z([[7],[3,'hotList']])
Z([3,'hotItem'])
Z([[6],[[7],[3,'hot']],[3,'keyword']])
})(__WXML_GLOBAL__.ops_cached.$gwx4_12);return __WXML_GLOBAL__.ops_cached.$gwx4_12
}
function gz$gwx4_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_13)return __WXML_GLOBAL__.ops_cached.$gwx4_13
__WXML_GLOBAL__.ops_cached.$gwx4_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'search'])
Z(z[0])
Z([3,'cancelSearch'])
Z([3,'handleConfirm'])
Z([3,'handleSearch'])
Z([[7],[3,'from']])
Z([[7],[3,'keyword']])
Z([3,'findTag'])
Z([3,'historyTag'])
Z([[7],[3,'needHot']])
Z([3,'hotTag'])
})(__WXML_GLOBAL__.ops_cached.$gwx4_13);return __WXML_GLOBAL__.ops_cached.$gwx4_13
}
function gz$gwx4_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_14)return __WXML_GLOBAL__.ops_cached.$gwx4_14
__WXML_GLOBAL__.ops_cached.$gwx4_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'generalbar']],[[6],[[7],[3,'generalbar']],[3,'title']]],[[6],[[6],[[7],[3,'generalbar']],[3,'title']],[3,'length']]])
Z([3,'preventScroll'])
Z([a,[3,'general-bar '],[[2,'?:'],[[7],[3,'setting']],[1,'show-bar'],[1,'']]])
Z([3,'smartId'])
Z([[7],[3,'setting']])
Z([[2,'&&'],[[6],[[7],[3,'generalbar']],[3,'items']],[[6],[[6],[[7],[3,'generalbar']],[3,'items']],[3,'length']]])
Z([3,'generalItem'])
Z([[6],[[7],[3,'generalbar']],[3,'items']])
Z(z[6])
Z([a,[3,'items-container '],[[2,'?:'],[[2,'!=='],[[7],[3,'index']],[1,0]],[1,'margin-container'],[1,'']]])
Z([[2,'==='],[[6],[[7],[3,'generalItem']],[3,'contentType']],[1,0]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'generalItem']],[[6],[[7],[3,'generalItem']],[3,'list']]],[[6],[[6],[[7],[3,'generalItem']],[3,'list']],[3,'length']]])
Z([[2,'==='],[[6],[[7],[3,'generalItem']],[3,'contentType']],[1,1]])
Z([[7],[3,'anchorList']])
Z([3,'changeSlider'])
Z([[7],[3,'blockConfig']])
Z([[7],[3,'sliderConfig']])
Z([[2,'==='],[[6],[[7],[3,'generalItem']],[3,'contentType']],[1,2]])
Z([[2,'&&'],[[7],[3,'choiceSelectors']],[[6],[[7],[3,'choiceSelectors']],[3,'length']]])
Z([[2,'==='],[[6],[[7],[3,'generalItem']],[3,'contentType']],[1,3]])
Z(z[4])
})(__WXML_GLOBAL__.ops_cached.$gwx4_14);return __WXML_GLOBAL__.ops_cached.$gwx4_14
}
function gz$gwx4_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_15)return __WXML_GLOBAL__.ops_cached.$gwx4_15
__WXML_GLOBAL__.ops_cached.$gwx4_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'poibar']],[[6],[[7],[3,'poibar']],[3,'poiBarList']]],[[6],[[6],[[7],[3,'poibar']],[3,'poiBarList']],[3,'length']]])
Z([3,'smart-poi-bar'])
Z([[7],[3,'showMore']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showMore']],[[6],[[7],[3,'poibar']],[3,'poiBarList']]],[[6],[[6],[[7],[3,'poibar']],[3,'poiBarList']],[3,'length']]])
Z([a,[3,'height: '],[[2,'*'],[[6],[[6],[[7],[3,'poibar']],[3,'poiBarList']],[3,'length']],[1,120]],[3,' rpx; max-height: 540rpx; width: 750rpx;']])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx4_15);return __WXML_GLOBAL__.ops_cached.$gwx4_15
}
function gz$gwx4_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_16)return __WXML_GLOBAL__.ops_cached.$gwx4_16
__WXML_GLOBAL__.ops_cached.$gwx4_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'search-food-channel'])
Z([3,'onSearchShow'])
Z([[7],[3,'keyword']])
Z([[2,'||'],[[2,'==='],[[7],[3,'globalIndex']],[1,1]],[[2,'!'],[[7],[3,'showGlobal']]]])
Z([3,'filterList'])
Z([3,'handleBlock'])
Z([3,'sureChoice'])
Z([[7],[3,'hasMetro']])
Z([[7],[3,'selector']])
Z([[7],[3,'showMetro']])
Z([[7],[3,'currentFilter']])
Z([3,'pullDown'])
Z([3,'tryAgain'])
Z([[7],[3,'listView']])
Z([[7],[3,'queryId']])
Z([3,'list-card'])
Z([3,'cardIndex'])
Z([3,'card'])
Z([[6],[[7],[3,'listView']],[3,'list']])
Z(z[16])
Z([3,'shop-item-container'])
Z([[2,'&&'],[[6],[[7],[3,'card']],[3,'shopInfo']],[[6],[[6],[[7],[3,'card']],[3,'shopInfo']],[3,'adShop']]])
Z([3,'tapShop'])
Z([3,'openDish'])
Z([3,'tapPromo'])
Z([[7],[3,'card']])
Z([[7],[3,'cardIndex']])
Z([[7],[3,'lxData']])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[27])
})(__WXML_GLOBAL__.ops_cached.$gwx4_16);return __WXML_GLOBAL__.ops_cached.$gwx4_16
}
function gz$gwx4_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_17)return __WXML_GLOBAL__.ops_cached.$gwx4_17
__WXML_GLOBAL__.ops_cached.$gwx4_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'isSearching']]])
Z([a,[3,'listShopList '],[[2,'?:'],[[2,'||'],[[7],[3,'showFilter']],[[7],[3,'hasMask']]],[1,'noScroll'],[1,'']]])
Z([3,'shopList'])
Z([[2,'?:'],[[7],[3,'isAndroid']],[1,'ad-navi'],[1,'ios-navi']])
Z([3,'onSearchShow'])
Z([[7],[3,'keyword']])
Z([3,'switchGlobal'])
Z([[7],[3,'globalIndex']])
Z([[7],[3,'showGlobal']])
Z([[2,'||'],[[2,'==='],[[7],[3,'globalIndex']],[1,1]],[[2,'!'],[[7],[3,'showGlobal']]]])
Z([3,'filterList'])
Z([3,'handleBlock'])
Z([3,'sureChoice'])
Z([[7],[3,'hasMetro']])
Z([[7],[3,'selector']])
Z([[7],[3,'showMetro']])
Z([[7],[3,'currentFilter']])
Z([[2,'&&'],[[7],[3,'guideList']],[[6],[[7],[3,'guideList']],[3,'length']]])
Z(z[12])
Z([[7],[3,'guideList']])
Z([[7],[3,'queryId']])
Z([3,'ios-list'])
Z([a,[3,'margin-top: '],[[7],[3,'marginTop']]])
Z([[7],[3,'sourceDTO']])
Z(z[23])
Z(z[11])
Z(z[12])
Z([[7],[3,'poiBar']])
Z(z[20])
Z(z[11])
Z([3,'navDirect'])
Z(z[30])
Z(z[30])
Z(z[12])
Z([[7],[3,'directInfo']])
Z(z[20])
Z([[7],[3,'showBorderLine']])
Z(z[11])
Z(z[12])
Z([[7],[3,'generalBar']])
Z(z[20])
Z([3,'pullDown'])
Z([3,'tryAgain'])
Z([[7],[3,'listView']])
Z(z[20])
Z([3,'list-card'])
Z([3,'cardIndex'])
Z([3,'card'])
Z([[6],[[7],[3,'listView']],[3,'list']])
Z(z[46])
Z([3,'shop-item-container'])
Z([[2,'&&'],[[6],[[7],[3,'card']],[3,'shopInfo']],[[6],[[6],[[7],[3,'card']],[3,'shopInfo']],[3,'adShop']]])
Z([3,'tapShop'])
Z([3,'openDish'])
Z([3,'tapPromo'])
Z([[7],[3,'card']])
Z([[7],[3,'cardIndex']])
Z([[7],[3,'lxData']])
Z(z[52])
Z(z[53])
Z(z[54])
Z(z[55])
Z(z[57])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'noResultData']],[[6],[[7],[3,'noResultData']],[3,'list']]],[[6],[[6],[[7],[3,'noResultData']],[3,'list']],[3,'length']]])
Z(z[52])
Z(z[54])
Z(z[57])
Z([[7],[3,'noResultData']])
Z(z[20])
Z([[6],[[7],[3,'noResultGuidewords']],[3,'length']])
Z([[2,'&&'],[[6],[[7],[3,'supplyView']],[3,'list']],[[6],[[6],[[7],[3,'supplyView']],[3,'list']],[3,'length']]])
Z([3,'supply-ads'])
Z([[2,'&&'],[[7],[3,'supplyadwords']],[[6],[[7],[3,'supplyadwords']],[3,'length']]])
Z(z[46])
Z(z[47])
Z([[6],[[7],[3,'supplyView']],[3,'list']])
Z(z[46])
Z(z[52])
Z(z[54])
Z(z[55])
Z(z[56])
Z(z[57])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx4_17);return __WXML_GLOBAL__.ops_cached.$gwx4_17
}
function gz$gwx4_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_18)return __WXML_GLOBAL__.ops_cached.$gwx4_18
__WXML_GLOBAL__.ops_cached.$gwx4_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cancelSearch'])
Z([3,'tapTag'])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[1])
Z([[7],[3,'from']])
Z([[7],[3,'keyword']])
})(__WXML_GLOBAL__.ops_cached.$gwx4_18);return __WXML_GLOBAL__.ops_cached.$gwx4_18
}
function gz$gwx4_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_19)return __WXML_GLOBAL__.ops_cached.$gwx4_19
__WXML_GLOBAL__.ops_cached.$gwx4_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'isAndroid']],[1,'ad-navi'],[1,'ios-navi']])
Z([3,'onSearchShow'])
Z([[7],[3,'keyword']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'searchTabList']],[[7],[3,'currentTabIndex']]],[[2,'==='],[[6],[[6],[[7],[3,'searchTabList']],[[7],[3,'currentTabIndex']]],[3,'type']],[1,'poi']]],[[2,'||'],[[2,'==='],[[7],[3,'globalIndex']],[1,1]],[[2,'!'],[[7],[3,'showGlobal']]]]])
Z([3,'filterList'])
Z([3,'handleBlock'])
Z([3,'sureChoice'])
Z([[7],[3,'hasMetro']])
Z([1,true])
Z([[7],[3,'selector']])
Z([[7],[3,'showMetro']])
Z([[7],[3,'currentFilter']])
Z([[2,'&&'],[[6],[[7],[3,'searchTabList']],[[7],[3,'currentTabIndex']]],[[2,'||'],[[2,'==='],[[6],[[6],[[7],[3,'searchTabList']],[[7],[3,'currentTabIndex']]],[3,'type']],[1,'comment']],[[2,'==='],[[6],[[6],[[7],[3,'searchTabList']],[[7],[3,'currentTabIndex']]],[3,'type']],[1,'note']]]])
Z([3,'comment-tab-wrap'])
Z([[7],[3,'tabScrollLeft']])
Z([3,'true'])
Z([a,[[2,'?:'],[[2,'&&'],[[7],[3,'tabFilterList']],[[6],[[7],[3,'tabFilterList']],[3,'length']]],[1,'height: 96rpx; padding-top: 24rpx;'],[1,'height: 10rpx;']],[3,';']])
Z([[2,'&&'],[[6],[[7],[3,'searchTabList']],[[7],[3,'currentTabIndex']]],[[2,'==='],[[6],[[6],[[7],[3,'searchTabList']],[[7],[3,'currentTabIndex']]],[3,'type']],[1,'poi']]])
Z(z[12])
})(__WXML_GLOBAL__.ops_cached.$gwx4_19);return __WXML_GLOBAL__.ops_cached.$gwx4_19
}
function gz$gwx4_20(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_20)return __WXML_GLOBAL__.ops_cached.$gwx4_20
__WXML_GLOBAL__.ops_cached.$gwx4_20=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'comment-list'])
Z([a,[3,'margin-top: '],[[7],[3,'marginTop']]])
Z([[7],[3,'feedCenterDataL']])
Z([3,'contentId'])
Z([3,'jumpContentDetail'])
Z([3,'feed'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'schema']])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'showAd']]])
Z(z[7])
Z([[6],[[7],[3,'item']],[3,'showAd']])
Z([[2,'+'],[[6],[[7],[3,'item']],[3,'num']],[1,1]])
Z([3,'product'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'content_id\x3d'],[[6],[[7],[3,'item']],[3,'contentId']]],[1,'\x26feed_type\x3d']],[[6],[[7],[3,'item']],[3,'bizType']]])
Z([[6],[[7],[3,'item']],[3,'adFeedback']])
Z([3,'true'])
Z([3,'dianping'])
Z(z[7])
Z([[7],[3,'feedCenterDataR']])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[7])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[14])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[7])
Z([[7],[3,'loadMore']])
Z([[2,'&&'],[[7],[3,'pageError']],[[2,'!'],[[7],[3,'loadMore']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx4_20);return __WXML_GLOBAL__.ops_cached.$gwx4_20
}
function gz$gwx4_21(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_21)return __WXML_GLOBAL__.ops_cached.$gwx4_21
__WXML_GLOBAL__.ops_cached.$gwx4_21=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'ios-list'])
Z([[7],[3,'sourceDTO']])
Z(z[1])
Z([3,'handleBlock'])
Z([3,'sureChoice'])
Z([[7],[3,'poiBar']])
Z([[7],[3,'queryId']])
Z(z[3])
Z([3,'navDirect'])
Z(z[8])
Z(z[8])
Z(z[4])
Z([[7],[3,'directInfo']])
Z(z[6])
Z([[7],[3,'showBorderLine']])
Z(z[3])
Z(z[4])
Z([[7],[3,'generalBar']])
Z(z[6])
Z([3,'pullDown'])
Z([3,'tryAgain'])
Z([[7],[3,'listView']])
Z(z[6])
Z([3,'list-card'])
Z([3,'cardIndex'])
Z([3,'card'])
Z([[6],[[7],[3,'listView']],[3,'list']])
Z(z[24])
Z([3,'shop-item-container'])
Z([[2,'&&'],[[6],[[7],[3,'card']],[3,'shopInfo']],[[6],[[6],[[7],[3,'card']],[3,'shopInfo']],[3,'adShop']]])
Z([3,'tapShop'])
Z([3,'openDish'])
Z([3,'tapPromo'])
Z([[7],[3,'card']])
Z([[7],[3,'cardIndex']])
Z([[7],[3,'lxData']])
Z(z[30])
Z(z[31])
Z(z[32])
Z(z[33])
Z(z[35])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'noResultData']],[[6],[[7],[3,'noResultData']],[3,'list']]],[[6],[[6],[[7],[3,'noResultData']],[3,'list']],[3,'length']]])
Z(z[30])
Z(z[32])
Z(z[35])
Z([[7],[3,'noResultData']])
Z(z[6])
Z([[6],[[7],[3,'noResultGuidewords']],[3,'length']])
Z([[2,'&&'],[[6],[[7],[3,'supplyView']],[3,'list']],[[6],[[6],[[7],[3,'supplyView']],[3,'list']],[3,'length']]])
Z([3,'supply-ads'])
Z([[2,'&&'],[[7],[3,'supplyadwords']],[[6],[[7],[3,'supplyadwords']],[3,'length']]])
Z(z[24])
Z(z[25])
Z([[6],[[7],[3,'supplyView']],[3,'list']])
Z(z[24])
Z(z[30])
Z(z[32])
Z(z[33])
Z(z[34])
Z(z[35])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx4_21);return __WXML_GLOBAL__.ops_cached.$gwx4_21
}
function gz$gwx4_22(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_22)return __WXML_GLOBAL__.ops_cached.$gwx4_22
__WXML_GLOBAL__.ops_cached.$gwx4_22=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx4_22);return __WXML_GLOBAL__.ops_cached.$gwx4_22
}
__WXML_GLOBAL__.ops_set.$gwx4=z;
__WXML_GLOBAL__.ops_init.$gwx4=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./packages/search/components/guide-words/guide-words.wxml','./packages/search/components/list-direct/list-direct.wxml','./packages/search/components/list-global/list-global.wxml','./packages/search/components/list-source/list-source.wxml','./packages/search/components/mina-slider/mina-slider.wxml','./packages/search/components/no-result-shop/no-result-shop.wxml','./packages/search/components/search-banner/search-banner.wxml','./packages/search/components/search-category/search-category.wxml','./packages/search/components/search-config/search-config.wxml','./packages/search/components/search-find/search-find.wxml','./packages/search/components/search-history/search-history.wxml','./packages/search/components/search-hot/search-hot.wxml','./packages/search/components/search/search.wxml','./packages/search/components/smart-general-bar/smart-general-bar.wxml','./packages/search/components/smart-poi-bar/smart-poi-bar.wxml','./packages/search/pages/foodchannel/foodchannel.wxml','./packages/search/pages/list/list.wxml','./packages/search/pages/search/search.wxml','./packages/search/pages/searchresultlist/searchresultlist.wxml','./widgets/tab/tab.wxml','./widgets/poi-list/poi-list.wxml','./widgets/note-comment-list/note-comment-list.wxml','./packages/search/pages/searchresultlist/widgets/note-comment-list/note-comment-list.wxml','./packages/search/pages/searchresultlist/widgets/poi-list/poi-list.wxml','./packages/search/pages/searchresultlist/widgets/tab/tab.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_1()
var oB=_n('scroll-view')
oB.attr['scrollX']=true
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_mz(z,'view',['bind:tap',2,'class',1,'data-itemid',2],[],cF,fE,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,5,cF,fE,gg)){oJ.wxVkey=1
}
oJ.wxXCkey=1
_(hG,cI)
return hG
}
xC.wxXCkey=2
_2z(z,0,oD,e,s,gg,xC,'item','index','guidewords')
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx4_2()
var aL=_v()
_(r,aL)
if(_oz(z,0,e,s,gg)){aL.wxVkey=1
var tM=_n('view')
_rz(z,tM,'class',1,e,s,gg)
var bO=_v()
_(tM,bO)
var oP=function(oR,xQ,fS,gg){
var hU=_n('view')
_rz(z,hU,'class',5,oR,xQ,gg)
var cW=_n('view')
_rz(z,cW,'class',6,oR,xQ,gg)
var oX=_v()
_(cW,oX)
if(_oz(z,7,oR,xQ,gg)){oX.wxVkey=1
var lY=_v()
_(oX,lY)
if(_oz(z,8,oR,xQ,gg)){lY.wxVkey=1
}
lY.wxXCkey=1
}
var aZ=_mz(z,'view',['bind:tap',9,'class',1,'data-url',2],[],oR,xQ,gg)
var t1=_v()
_(aZ,t1)
if(_oz(z,12,oR,xQ,gg)){t1.wxVkey=1
var b3=_v()
_(t1,b3)
if(_oz(z,13,oR,xQ,gg)){b3.wxVkey=1
}
b3.wxXCkey=1
}
else{t1.wxVkey=2
}
var e2=_v()
_(aZ,e2)
if(_oz(z,14,oR,xQ,gg)){e2.wxVkey=1
var o4=_v()
_(e2,o4)
var x5=function(f7,o6,c8,gg){
var o0=_n('view')
_rz(z,o0,'class',18,f7,o6,gg)
var cAB=_v()
_(o0,cAB)
if(_oz(z,19,f7,o6,gg)){cAB.wxVkey=1
}
var oBB=_v()
_(o0,oBB)
if(_oz(z,20,f7,o6,gg)){oBB.wxVkey=1
}
cAB.wxXCkey=1
oBB.wxXCkey=1
_(c8,o0)
return c8
}
o4.wxXCkey=2
_2z(z,16,x5,oR,xQ,gg,o4,'promo','index','promoItem')
}
t1.wxXCkey=1
e2.wxXCkey=1
_(cW,aZ)
oX.wxXCkey=1
_(hU,cW)
var oV=_v()
_(hU,oV)
if(_oz(z,21,oR,xQ,gg)){oV.wxVkey=1
var lCB=_v()
_(oV,lCB)
var aDB=function(eFB,tEB,bGB,gg){
var xIB=_mz(z,'view',['bind:tap',25,'class',1,'data-url',2],[],eFB,tEB,gg)
var oJB=_n('view')
_rz(z,oJB,'class',28,eFB,tEB,gg)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,29,eFB,tEB,gg)){fKB.wxVkey=1
}
var cLB=_v()
_(oJB,cLB)
if(_oz(z,30,eFB,tEB,gg)){cLB.wxVkey=1
}
fKB.wxXCkey=1
cLB.wxXCkey=1
_(xIB,oJB)
_(bGB,xIB)
return bGB
}
lCB.wxXCkey=2
_2z(z,23,aDB,oR,xQ,gg,lCB,'cate','index','categoryItem')
}
else if(_oz(z,31,oR,xQ,gg)){oV.wxVkey=2
var hMB=_mz(z,'scroll-view',['scrollX',-1,'class',32,'style',1],[],oR,xQ,gg)
var oNB=_v()
_(hMB,oNB)
if(_oz(z,34,oR,xQ,gg)){oNB.wxVkey=1
}
oNB.wxXCkey=1
_(oV,hMB)
}
oV.wxXCkey=1
oV.wxXCkey=3
_(fS,hU)
return fS
}
bO.wxXCkey=4
_2z(z,3,oP,e,s,gg,bO,'direct','index','commonItem')
var eN=_v()
_(tM,eN)
if(_oz(z,35,e,s,gg)){eN.wxVkey=1
}
eN.wxXCkey=1
_(aL,tM)
}
aL.wxXCkey=1
aL.wxXCkey=3
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx4_3()
var oPB=_v()
_(r,oPB)
if(_oz(z,0,e,s,gg)){oPB.wxVkey=1
var lQB=_n('view')
_rz(z,lQB,'class',1,e,s,gg)
var tSB=_v()
_(lQB,tSB)
var eTB=function(oVB,bUB,xWB,gg){
var fYB=_mz(z,'view',['bind:tap',5,'class',1,'data-index',2],[],oVB,bUB,gg)
var cZB=_v()
_(fYB,cZB)
if(_oz(z,8,oVB,bUB,gg)){cZB.wxVkey=1
}
cZB.wxXCkey=1
_(xWB,fYB)
return xWB
}
tSB.wxXCkey=2
_2z(z,3,eTB,e,s,gg,tSB,'tab','index','tabItem')
var aRB=_v()
_(lQB,aRB)
if(_oz(z,9,e,s,gg)){aRB.wxVkey=1
}
aRB.wxXCkey=1
_(oPB,lQB)
}
oPB.wxXCkey=1
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx4_4()
var o2B=_v()
_(r,o2B)
if(_oz(z,0,e,s,gg)){o2B.wxVkey=1
}
o2B.wxXCkey=1
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx4_5()
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx4_6()
var l5B=_v()
_(r,l5B)
if(_oz(z,0,e,s,gg)){l5B.wxVkey=1
var a6B=_n('view')
_rz(z,a6B,'class',1,e,s,gg)
var e8B=_v()
_(a6B,e8B)
var b9B=function(xAC,o0B,oBC,gg){
var cDC=_n('view')
_rz(z,cDC,'class',6,xAC,o0B,gg)
var hEC=_v()
_(cDC,hEC)
if(_oz(z,7,xAC,o0B,gg)){hEC.wxVkey=1
var oFC=_mz(z,'midas-card',['bind:cardtap',8,'bind:opendish',1,'bind:promotap',2,'card',3,'idx',4,'lxdata',5],[],xAC,o0B,gg)
_(hEC,oFC)
}
else{hEC.wxVkey=2
var cGC=_mz(z,'shop-card',['bind:cardtap',14,'bind:opendish',1,'bind:promotap',2,'card',3,'lxdata',4],[],xAC,o0B,gg)
_(hEC,cGC)
}
hEC.wxXCkey=1
hEC.wxXCkey=3
hEC.wxXCkey=3
_(oBC,cDC)
return oBC
}
e8B.wxXCkey=4
_2z(z,4,b9B,e,s,gg,e8B,'card','cardIndex','cardIndex')
var t7B=_v()
_(a6B,t7B)
if(_oz(z,19,e,s,gg)){t7B.wxVkey=1
}
t7B.wxXCkey=1
_(l5B,a6B)
}
l5B.wxXCkey=1
l5B.wxXCkey=3
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx4_7()
var lIC=_n('view')
_rz(z,lIC,'class',0,e,s,gg)
var aJC=_v()
_(lIC,aJC)
if(_oz(z,1,e,s,gg)){aJC.wxVkey=1
}
var tKC=_v()
_(lIC,tKC)
if(_oz(z,2,e,s,gg)){tKC.wxVkey=1
var eLC=_v()
_(tKC,eLC)
if(_oz(z,3,e,s,gg)){eLC.wxVkey=1
var bMC=_mz(z,'scroll-view',['class',4,'scrollY',1],[],e,s,gg)
var oNC=_v()
_(bMC,oNC)
var xOC=function(fQC,oPC,cRC,gg){
var oTC=_n('view')
_rz(z,oTC,'class',8,fQC,oPC,gg)
var cUC=_v()
_(oTC,cUC)
if(_oz(z,9,fQC,oPC,gg)){cUC.wxVkey=1
var oVC=_mz(z,'view',['catch:tap',10,'class',1,'data-direct',2,'data-index',3,'data-keyword',4,'data-url',5],[],fQC,oPC,gg)
var lWC=_n('view')
_rz(z,lWC,'class',16,fQC,oPC,gg)
var aXC=_v()
_(lWC,aXC)
if(_oz(z,17,fQC,oPC,gg)){aXC.wxVkey=1
}
var tYC=_v()
_(lWC,tYC)
if(_oz(z,18,fQC,oPC,gg)){tYC.wxVkey=1
var eZC=_v()
_(tYC,eZC)
if(_oz(z,19,fQC,oPC,gg)){eZC.wxVkey=1
}
eZC.wxXCkey=1
}
var b1C=_n('view')
_rz(z,b1C,'class',20,fQC,oPC,gg)
var o2C=_v()
_(b1C,o2C)
if(_oz(z,21,fQC,oPC,gg)){o2C.wxVkey=1
}
var x3C=_n('view')
_rz(z,x3C,'class',22,fQC,oPC,gg)
var o4C=_v()
_(x3C,o4C)
if(_oz(z,23,fQC,oPC,gg)){o4C.wxVkey=1
}
var f5C=_v()
_(x3C,f5C)
if(_oz(z,24,fQC,oPC,gg)){f5C.wxVkey=1
}
o4C.wxXCkey=1
f5C.wxXCkey=1
_(b1C,x3C)
o2C.wxXCkey=1
_(lWC,b1C)
aXC.wxXCkey=1
tYC.wxXCkey=1
_(oVC,lWC)
_(cUC,oVC)
}
else if(_oz(z,25,fQC,oPC,gg)){cUC.wxVkey=2
}
else if(_oz(z,26,fQC,oPC,gg)){cUC.wxVkey=3
var c6C=_mz(z,'view',['catch:tap',27,'class',1,'data-direct',2,'data-index',3,'data-url',4],[],fQC,oPC,gg)
var h7C=_v()
_(c6C,h7C)
if(_oz(z,32,fQC,oPC,gg)){h7C.wxVkey=1
}
h7C.wxXCkey=1
_(cUC,c6C)
}
else if(_oz(z,33,fQC,oPC,gg)){cUC.wxVkey=4
var o8C=_mz(z,'view',['catch:tap',34,'class',1,'data-direct',2,'data-index',3,'data-url',4],[],fQC,oPC,gg)
var c9C=_v()
_(o8C,c9C)
if(_oz(z,39,fQC,oPC,gg)){c9C.wxVkey=1
}
c9C.wxXCkey=1
_(cUC,o8C)
}
cUC.wxXCkey=1
_(cRC,oTC)
return cRC
}
oNC.wxXCkey=2
_2z(z,6,xOC,e,s,gg,oNC,'item','index','suggestItem')
_(eLC,bMC)
}
else if(_oz(z,40,e,s,gg)){eLC.wxVkey=2
}
eLC.wxXCkey=1
eLC.wxXCkey=3
}
aJC.wxXCkey=1
tKC.wxXCkey=1
tKC.wxXCkey=3
_(r,lIC)
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx4_8()
var lAD=_v()
_(r,lAD)
if(_oz(z,0,e,s,gg)){lAD.wxVkey=1
}
lAD.wxXCkey=1
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx4_9()
var tCD=_v()
_(r,tCD)
if(_oz(z,0,e,s,gg)){tCD.wxVkey=1
}
tCD.wxXCkey=1
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx4_10()
var bED=_v()
_(r,bED)
if(_oz(z,0,e,s,gg)){bED.wxVkey=1
var oFD=_v()
_(bED,oFD)
if(_oz(z,1,e,s,gg)){oFD.wxVkey=1
}
oFD.wxXCkey=1
}
bED.wxXCkey=1
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx4_11()
var oHD=_v()
_(r,oHD)
if(_oz(z,0,e,s,gg)){oHD.wxVkey=1
}
oHD.wxXCkey=1
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx4_12()
var cJD=_v()
_(r,cJD)
if(_oz(z,0,e,s,gg)){cJD.wxVkey=1
var hKD=_n('view')
_rz(z,hKD,'class',1,e,s,gg)
var oLD=_v()
_(hKD,oLD)
if(_oz(z,2,e,s,gg)){oLD.wxVkey=1
}
var cMD=_v()
_(hKD,cMD)
if(_oz(z,3,e,s,gg)){cMD.wxVkey=1
var oND=_v()
_(cMD,oND)
var lOD=function(tQD,aPD,eRD,gg){
var oTD=_v()
_(eRD,oTD)
if(_oz(z,7,tQD,aPD,gg)){oTD.wxVkey=1
}
oTD.wxXCkey=1
return eRD
}
oND.wxXCkey=2
_2z(z,5,lOD,e,s,gg,oND,'hot','index','hotItem')
}
oLD.wxXCkey=1
cMD.wxXCkey=1
_(cJD,hKD)
}
cJD.wxXCkey=1
return r
}
e_[x[11]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx4_13()
var oVD=_mz(z,'view',['class',0,'id',1],[],e,s,gg)
var cXD=_mz(z,'search-banner',['bind:cancelsearch',2,'bind:handleconfirm',1,'bind:handlesearch',2,'from',3,'keyword',4],[],e,s,gg)
_(oVD,cXD)
var hYD=_n('app-download')
_(oVD,hYD)
var oZD=_n('search-find')
_rz(z,oZD,'bind:findtag',7,e,s,gg)
_(oVD,oZD)
var c1D=_n('search-history')
_rz(z,c1D,'bind:historytag',8,e,s,gg)
_(oVD,c1D)
var fWD=_v()
_(oVD,fWD)
if(_oz(z,9,e,s,gg)){fWD.wxVkey=1
var o2D=_n('search-hot')
_rz(z,o2D,'bind:hottag',10,e,s,gg)
_(fWD,o2D)
}
fWD.wxXCkey=1
fWD.wxXCkey=3
_(r,oVD)
return r
}
e_[x[12]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx4_14()
var a4D=_v()
_(r,a4D)
if(_oz(z,0,e,s,gg)){a4D.wxVkey=1
var e6D=_mz(z,'view',['catch:touchmove',1,'class',1,'id',2],[],e,s,gg)
var b7D=_v()
_(e6D,b7D)
if(_oz(z,4,e,s,gg)){b7D.wxVkey=1
var o8D=_v()
_(b7D,o8D)
if(_oz(z,5,e,s,gg)){o8D.wxVkey=1
var x9D=_v()
_(o8D,x9D)
var o0D=function(cBE,fAE,hCE,gg){
var cEE=_n('view')
_rz(z,cEE,'class',9,cBE,fAE,gg)
var oFE=_v()
_(cEE,oFE)
if(_oz(z,10,cBE,fAE,gg)){oFE.wxVkey=1
var lGE=_v()
_(oFE,lGE)
if(_oz(z,11,cBE,fAE,gg)){lGE.wxVkey=1
}
lGE.wxXCkey=1
}
else if(_oz(z,12,cBE,fAE,gg)){oFE.wxVkey=2
var aHE=_mz(z,'mina-slider',['anchorlist',13,'bind:change',1,'blockconfig',2,'sliderconfig',3],[],cBE,fAE,gg)
_(oFE,aHE)
}
else if(_oz(z,17,cBE,fAE,gg)){oFE.wxVkey=3
var tIE=_v()
_(oFE,tIE)
if(_oz(z,18,cBE,fAE,gg)){tIE.wxVkey=1
}
tIE.wxXCkey=1
}
else if(_oz(z,19,cBE,fAE,gg)){oFE.wxVkey=4
}
oFE.wxXCkey=1
oFE.wxXCkey=3
_(hCE,cEE)
return hCE
}
x9D.wxXCkey=4
_2z(z,7,o0D,e,s,gg,x9D,'generalItem','index','generalItem')
}
o8D.wxXCkey=1
o8D.wxXCkey=3
}
b7D.wxXCkey=1
b7D.wxXCkey=3
_(a4D,e6D)
}
var t5D=_v()
_(r,t5D)
if(_oz(z,20,e,s,gg)){t5D.wxVkey=1
}
a4D.wxXCkey=1
a4D.wxXCkey=3
t5D.wxXCkey=1
return r
}
e_[x[13]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx4_15()
var bKE=_v()
_(r,bKE)
if(_oz(z,0,e,s,gg)){bKE.wxVkey=1
var oLE=_n('view')
_rz(z,oLE,'class',1,e,s,gg)
var xME=_v()
_(oLE,xME)
if(_oz(z,2,e,s,gg)){xME.wxVkey=1
}
var oNE=_v()
_(oLE,oNE)
if(_oz(z,3,e,s,gg)){oNE.wxVkey=1
var cPE=_mz(z,'scroll-view',['scrollY',-1,'style',4],[],e,s,gg)
_(oNE,cPE)
}
var fOE=_v()
_(oLE,fOE)
if(_oz(z,5,e,s,gg)){fOE.wxVkey=1
}
xME.wxXCkey=1
oNE.wxXCkey=1
oNE.wxXCkey=3
fOE.wxXCkey=1
_(bKE,oLE)
}
bKE.wxXCkey=1
bKE.wxXCkey=3
return r
}
e_[x[14]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
var m15=function(e,s,r,gg){
var z=gz$gwx4_16()
var oRE=_n('view')
_rz(z,oRE,'id',0,e,s,gg)
var oTE=_mz(z,'search-entry',['bind:searchshow',1,'keyword',1],[],e,s,gg)
_(oRE,oTE)
var lUE=_n('search-category')
_(oRE,lUE)
var aVE=_n('search-config')
_(oRE,aVE)
var cSE=_v()
_(oRE,cSE)
if(_oz(z,3,e,s,gg)){cSE.wxVkey=1
var tWE=_mz(z,'list-filter',['bind:filterlist',4,'bind:handletrigger',1,'bind:surechoice',2,'hasmetro',3,'selector',4,'showmetro',5,'trigger',6],[],e,s,gg)
_(cSE,tWE)
}
var eXE=_mz(z,'list-view',['bind:exception',11,'bind:tryagain',1,'listview',2,'queryid',3],[],e,s,gg)
var bYE=_n('view')
_rz(z,bYE,'slot',15,e,s,gg)
var oZE=_v()
_(bYE,oZE)
var x1E=function(f3E,o2E,c4E,gg){
var o6E=_v()
_(c4E,o6E)
if(_oz(z,21,f3E,o2E,gg)){o6E.wxVkey=1
var c7E=_mz(z,'midas-card',['bind:cardtap',22,'bind:opendish',1,'bind:promotap',2,'card',3,'idx',4,'lxdata',5],[],f3E,o2E,gg)
_(o6E,c7E)
}
else{o6E.wxVkey=2
var o8E=_mz(z,'shop-card',['bind:cardtap',28,'bind:opendish',1,'bind:promotap',2,'card',3,'lxdata',4],[],f3E,o2E,gg)
_(o6E,o8E)
}
o6E.wxXCkey=1
o6E.wxXCkey=3
o6E.wxXCkey=3
return c4E
}
oZE.wxXCkey=4
_2z(z,18,x1E,e,s,gg,oZE,'card','cardIndex','cardIndex')
_(eXE,bYE)
_(oRE,eXE)
cSE.wxXCkey=1
cSE.wxXCkey=3
_(r,oRE)
return r
}
e_[x[15]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
var m16=function(e,s,r,gg){
var z=gz$gwx4_17()
var a0E=_v()
_(r,a0E)
if(_oz(z,0,e,s,gg)){a0E.wxVkey=1
var tAF=_mz(z,'view',['class',1,'id',1],[],e,s,gg)
var bCF=_n('view')
_rz(z,bCF,'class',3,e,s,gg)
var xEF=_mz(z,'search-entry',['bind:searchshow',4,'keyword',1],[],e,s,gg)
_(bCF,xEF)
var oFF=_mz(z,'list-global',['catch:switchtab',6,'globalindex',1,'show',2],[],e,s,gg)
_(bCF,oFF)
var oDF=_v()
_(bCF,oDF)
if(_oz(z,9,e,s,gg)){oDF.wxVkey=1
var fGF=_mz(z,'list-filter',['bind:filterlist',10,'bind:handletrigger',1,'bind:surechoice',2,'hasmetro',3,'selector',4,'showmetro',5,'trigger',6],[],e,s,gg)
_(oDF,fGF)
}
oDF.wxXCkey=1
oDF.wxXCkey=3
_(tAF,bCF)
var eBF=_v()
_(tAF,eBF)
if(_oz(z,17,e,s,gg)){eBF.wxVkey=1
var cHF=_mz(z,'guide-words',['bind:taptag',18,'guidelist',1,'queryid',2],[],e,s,gg)
_(eBF,cHF)
}
var hIF=_mz(z,'view',['class',21,'style',1],[],e,s,gg)
var oJF=_v()
_(hIF,oJF)
if(_oz(z,23,e,s,gg)){oJF.wxVkey=1
var tOF=_n('list-source')
_rz(z,tOF,'sourcedto',24,e,s,gg)
_(oJF,tOF)
}
var ePF=_mz(z,'smart-poi-bar',['bind:blockpage',25,'bind:tappoi',1,'poibar',2,'queryid',3],[],e,s,gg)
_(hIF,ePF)
var bQF=_mz(z,'list-direct',['bind:blockpage',29,'bind:navcategory',1,'bind:navproduct',2,'bind:tapdirect',3,'bind:tappoi',4,'directinfo',5,'queryid',6],[],e,s,gg)
_(hIF,bQF)
var cKF=_v()
_(hIF,cKF)
if(_oz(z,36,e,s,gg)){cKF.wxVkey=1
}
var oRF=_mz(z,'smart-general-bar',['bind:blockpage',37,'bind:surechoice',1,'generalbar',2,'queryid',3],[],e,s,gg)
_(hIF,oRF)
var xSF=_mz(z,'list-view',['bind:exception',41,'bind:tryagain',1,'listview',2,'queryid',3],[],e,s,gg)
var oTF=_n('view')
_rz(z,oTF,'slot',45,e,s,gg)
var fUF=_v()
_(oTF,fUF)
var cVF=function(oXF,hWF,cYF,gg){
var l1F=_v()
_(cYF,l1F)
if(_oz(z,51,oXF,hWF,gg)){l1F.wxVkey=1
var a2F=_mz(z,'midas-card',['bind:cardtap',52,'bind:opendish',1,'bind:promotap',2,'card',3,'idx',4,'lxdata',5],[],oXF,hWF,gg)
_(l1F,a2F)
}
else{l1F.wxVkey=2
var t3F=_mz(z,'shop-card',['bind:cardtap',58,'bind:opendish',1,'bind:promotap',2,'card',3,'lxdata',4],[],oXF,hWF,gg)
_(l1F,t3F)
}
l1F.wxXCkey=1
l1F.wxXCkey=3
l1F.wxXCkey=3
return cYF
}
fUF.wxXCkey=4
_2z(z,48,cVF,e,s,gg,fUF,'card','cardIndex','cardIndex')
_(xSF,oTF)
_(hIF,xSF)
var oLF=_v()
_(hIF,oLF)
if(_oz(z,63,e,s,gg)){oLF.wxVkey=1
var e4F=_mz(z,'no-result-shop',['bind:cardtap',64,'bind:promotap',1,'lxdata',2,'noresultdata',3,'queryid',4],[],e,s,gg)
_(oLF,e4F)
}
var lMF=_v()
_(hIF,lMF)
if(_oz(z,69,e,s,gg)){lMF.wxVkey=1
}
var aNF=_v()
_(hIF,aNF)
if(_oz(z,70,e,s,gg)){aNF.wxVkey=1
var b5F=_n('view')
_rz(z,b5F,'class',71,e,s,gg)
var o6F=_v()
_(b5F,o6F)
if(_oz(z,72,e,s,gg)){o6F.wxVkey=1
}
var x7F=_v()
_(b5F,x7F)
var o8F=function(c0F,f9F,hAG,gg){
var cCG=_mz(z,'midas-card',['bind:cardtap',77,'bind:promotap',1,'card',2,'idx',3,'lxdata',4,'showtag',5],[],c0F,f9F,gg)
_(hAG,cCG)
return hAG
}
x7F.wxXCkey=4
_2z(z,75,o8F,e,s,gg,x7F,'card','cardIndex','cardIndex')
o6F.wxXCkey=1
_(aNF,b5F)
}
oJF.wxXCkey=1
oJF.wxXCkey=3
cKF.wxXCkey=1
oLF.wxXCkey=1
oLF.wxXCkey=3
lMF.wxXCkey=1
aNF.wxXCkey=1
aNF.wxXCkey=3
_(tAF,hIF)
eBF.wxXCkey=1
eBF.wxXCkey=3
_(a0E,tAF)
}
a0E.wxXCkey=1
a0E.wxXCkey=3
return r
}
e_[x[16]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
var m17=function(e,s,r,gg){
var z=gz$gwx4_18()
var lEG=_mz(z,'search',['catch:cancelsearch',0,'catch:findtag',1,'catch:handleconfirm',1,'catch:handlesearch',2,'catch:historytag',3,'catch:hottag',4,'from',5,'keyword',6],[],e,s,gg)
_(r,lEG)
return r
}
e_[x[17]]={f:m17,j:[],i:[],ti:[],ic:[]}
d_[x[18]]={}
var m18=function(e,s,r,gg){
var z=gz$gwx4_19()
var tGG=_n('view')
var oJG=_n('view')
_rz(z,oJG,'class',0,e,s,gg)
var xKG=e_[x[18]].j
var cNG=_mz(z,'search-entry',['bind:searchshow',1,'keyword',1],[],e,s,gg)
_(oJG,cNG)
_ic(x[19],e_,x[18],e,s,oJG,gg);
var oLG=_v()
_(oJG,oLG)
if(_oz(z,3,e,s,gg)){oLG.wxVkey=1
var hOG=_mz(z,'list-filter',['bind:filterlist',4,'bind:handletrigger',1,'bind:surechoice',2,'hasmetro',3,'isNew',4,'selector',5,'showmetro',6,'trigger',7],[],e,s,gg)
_(oLG,hOG)
}
var fMG=_v()
_(oJG,fMG)
if(_oz(z,12,e,s,gg)){fMG.wxVkey=1
var oPG=_mz(z,'scroll-view',['scrollWithAnimation',-1,'class',13,'scrollLeft',1,'scrollX',2,'style',3],[],e,s,gg)
_(fMG,oPG)
}
oLG.wxXCkey=1
oLG.wxXCkey=3
fMG.wxXCkey=1
fMG.wxXCkey=3
xKG.pop()
_(tGG,oJG)
var eHG=_v()
_(tGG,eHG)
if(_oz(z,17,e,s,gg)){eHG.wxVkey=1
var cQG=e_[x[18]].j
_ic(x[20],e_,x[18],e,s,eHG,gg);
cQG.pop()
}
var bIG=_v()
_(tGG,bIG)
if(_oz(z,18,e,s,gg)){bIG.wxVkey=1
var oRG=e_[x[18]].j
_ic(x[21],e_,x[18],e,s,bIG,gg);
oRG.pop()
}
eHG.wxXCkey=1
bIG.wxXCkey=1
_(r,tGG)
return r
}
e_[x[18]]={f:m18,j:[],i:[],ti:[],ic:[]}
d_[x[22]]={}
var m19=function(e,s,r,gg){
var z=gz$gwx4_20()
var aTG=_mz(z,'view',['id',0,'style',1],[],e,s,gg)
var bWG=_v()
_(aTG,bWG)
var oXG=function(oZG,xYG,f1G,gg){
var h3G=_mz(z,'view',['bind:tap',4,'class',1,'data-index',2,'data-lxdata',3,'data-schema',4],[],oZG,xYG,gg)
var o4G=_v()
_(h3G,o4G)
if(_oz(z,9,oZG,xYG,gg)){o4G.wxVkey=1
var o6G=_n('feed-card')
_rz(z,o6G,'card',10,oZG,xYG,gg)
_(o4G,o6G)
}
var c5G=_v()
_(h3G,c5G)
if(_oz(z,11,oZG,xYG,gg)){c5G.wxVkey=1
var l7G=_mz(z,'midas',['adidx',12,'env',1,'extra',2,'feedback',3,'ishttps',4,'serverType',5],[],oZG,xYG,gg)
var a8G=_n('feed-card')
_rz(z,a8G,'card',18,oZG,xYG,gg)
_(l7G,a8G)
_(c5G,l7G)
}
o4G.wxXCkey=1
o4G.wxXCkey=3
c5G.wxXCkey=1
c5G.wxXCkey=3
_(f1G,h3G)
return f1G
}
bWG.wxXCkey=4
_2z(z,2,oXG,e,s,gg,bWG,'item','index','contentId')
var t9G=_v()
_(aTG,t9G)
var e0G=function(oBH,bAH,xCH,gg){
var fEH=_mz(z,'view',['bind:tap',21,'class',1,'data-index',2,'data-lxdata',3,'data-schema',4],[],oBH,bAH,gg)
var cFH=_v()
_(fEH,cFH)
if(_oz(z,26,oBH,bAH,gg)){cFH.wxVkey=1
var oHH=_n('feed-card')
_rz(z,oHH,'card',27,oBH,bAH,gg)
_(cFH,oHH)
}
var hGH=_v()
_(fEH,hGH)
if(_oz(z,28,oBH,bAH,gg)){hGH.wxVkey=1
var cIH=_mz(z,'midas',['adidx',29,'env',1,'extra',2,'feedback',3,'ishttps',4,'serverType',5],[],oBH,bAH,gg)
var oJH=_n('feed-card')
_rz(z,oJH,'card',35,oBH,bAH,gg)
_(cIH,oJH)
_(hGH,cIH)
}
cFH.wxXCkey=1
cFH.wxXCkey=3
hGH.wxXCkey=1
hGH.wxXCkey=3
_(xCH,fEH)
return xCH
}
t9G.wxXCkey=4
_2z(z,19,e0G,e,s,gg,t9G,'item','index','contentId')
var tUG=_v()
_(aTG,tUG)
if(_oz(z,36,e,s,gg)){tUG.wxVkey=1
}
var eVG=_v()
_(aTG,eVG)
if(_oz(z,37,e,s,gg)){eVG.wxVkey=1
}
tUG.wxXCkey=1
eVG.wxXCkey=1
_(r,aTG)
return r
}
e_[x[22]]={f:m19,j:[],i:[],ti:[],ic:[]}
d_[x[23]]={}
var m20=function(e,s,r,gg){
var z=gz$gwx4_21()
var aLH=_n('view')
_rz(z,aLH,'class',0,e,s,gg)
var tMH=_v()
_(aLH,tMH)
if(_oz(z,1,e,s,gg)){tMH.wxVkey=1
var oRH=_n('list-source')
_rz(z,oRH,'sourcedto',2,e,s,gg)
_(tMH,oRH)
}
var fSH=_mz(z,'smart-poi-bar',['bind:blockpage',3,'bind:tappoi',1,'poibar',2,'queryid',3],[],e,s,gg)
_(aLH,fSH)
var cTH=_mz(z,'list-direct',['bind:blockpage',7,'bind:navcategory',1,'bind:navproduct',2,'bind:tapdirect',3,'bind:tappoi',4,'directinfo',5,'queryid',6],[],e,s,gg)
_(aLH,cTH)
var eNH=_v()
_(aLH,eNH)
if(_oz(z,14,e,s,gg)){eNH.wxVkey=1
}
var hUH=_mz(z,'smart-general-bar',['bind:blockpage',15,'bind:surechoice',1,'generalbar',2,'queryid',3],[],e,s,gg)
_(aLH,hUH)
var oVH=_mz(z,'list-view',['bind:exception',19,'bind:tryagain',1,'listview',2,'queryid',3],[],e,s,gg)
var cWH=_n('view')
_rz(z,cWH,'slot',23,e,s,gg)
var oXH=_v()
_(cWH,oXH)
var lYH=function(t1H,aZH,e2H,gg){
var o4H=_v()
_(e2H,o4H)
if(_oz(z,29,t1H,aZH,gg)){o4H.wxVkey=1
var x5H=_mz(z,'midas-card',['bind:cardtap',30,'bind:opendish',1,'bind:promotap',2,'card',3,'idx',4,'lxdata',5],[],t1H,aZH,gg)
_(o4H,x5H)
}
else{o4H.wxVkey=2
var o6H=_mz(z,'shop-card',['bind:cardtap',36,'bind:opendish',1,'bind:promotap',2,'card',3,'lxdata',4],[],t1H,aZH,gg)
_(o4H,o6H)
}
o4H.wxXCkey=1
o4H.wxXCkey=3
o4H.wxXCkey=3
return e2H
}
oXH.wxXCkey=4
_2z(z,26,lYH,e,s,gg,oXH,'card','cardIndex','cardIndex')
_(oVH,cWH)
_(aLH,oVH)
var bOH=_v()
_(aLH,bOH)
if(_oz(z,41,e,s,gg)){bOH.wxVkey=1
var f7H=_mz(z,'no-result-shop',['bind:cardtap',42,'bind:promotap',1,'lxdata',2,'noresultdata',3,'queryid',4],[],e,s,gg)
_(bOH,f7H)
}
var oPH=_v()
_(aLH,oPH)
if(_oz(z,47,e,s,gg)){oPH.wxVkey=1
}
var xQH=_v()
_(aLH,xQH)
if(_oz(z,48,e,s,gg)){xQH.wxVkey=1
var c8H=_n('view')
_rz(z,c8H,'class',49,e,s,gg)
var h9H=_v()
_(c8H,h9H)
if(_oz(z,50,e,s,gg)){h9H.wxVkey=1
}
var o0H=_v()
_(c8H,o0H)
var cAI=function(lCI,oBI,aDI,gg){
var eFI=_mz(z,'midas-card',['bind:cardtap',55,'bind:promotap',1,'card',2,'idx',3,'lxdata',4,'showtag',5],[],lCI,oBI,gg)
_(aDI,eFI)
return aDI
}
o0H.wxXCkey=4
_2z(z,53,cAI,e,s,gg,o0H,'card','cardIndex','cardIndex')
h9H.wxXCkey=1
_(xQH,c8H)
}
tMH.wxXCkey=1
tMH.wxXCkey=3
eNH.wxXCkey=1
bOH.wxXCkey=1
bOH.wxXCkey=3
oPH.wxXCkey=1
xQH.wxXCkey=1
xQH.wxXCkey=3
_(r,aLH)
return r
}
e_[x[23]]={f:m20,j:[],i:[],ti:[],ic:[]}
d_[x[24]]={}
var m21=function(e,s,r,gg){
var z=gz$gwx4_22()
return r
}
e_[x[24]]={f:m21,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['packages/search/components/guide-words/guide-words.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/search/components/guide-words/guide-words.wxml'] = [$gwx4, './packages/search/components/guide-words/guide-words.wxml'];else __wxAppCode__['packages/search/components/guide-words/guide-words.wxml'] = $gwx4( './packages/search/components/guide-words/guide-words.wxml' );
		__wxAppCode__['packages/search/components/list-direct/list-direct.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/search/components/list-direct/list-direct.wxml'] = [$gwx4, './packages/search/components/list-direct/list-direct.wxml'];else __wxAppCode__['packages/search/components/list-direct/list-direct.wxml'] = $gwx4( './packages/search/components/list-direct/list-direct.wxml' );
		__wxAppCode__['packages/search/components/list-global/list-global.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/search/components/list-global/list-global.wxml'] = [$gwx4, './packages/search/components/list-global/list-global.wxml'];else __wxAppCode__['packages/search/components/list-global/list-global.wxml'] = $gwx4( './packages/search/components/list-global/list-global.wxml' );
		__wxAppCode__['packages/search/components/list-source/list-source.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/search/components/list-source/list-source.wxml'] = [$gwx4, './packages/search/components/list-source/list-source.wxml'];else __wxAppCode__['packages/search/components/list-source/list-source.wxml'] = $gwx4( './packages/search/components/list-source/list-source.wxml' );
		__wxAppCode__['packages/search/components/mina-slider/mina-slider.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/search/components/mina-slider/mina-slider.wxml'] = [$gwx4, './packages/search/components/mina-slider/mina-slider.wxml'];else __wxAppCode__['packages/search/components/mina-slider/mina-slider.wxml'] = $gwx4( './packages/search/components/mina-slider/mina-slider.wxml' );
		__wxAppCode__['packages/search/components/no-result-shop/no-result-shop.json'] = {"component":true,"usingComponents":{"shop-card":"../../../../compatible/components/shop-card/shop-card","midas-card":"../../../../compatible/components/midas-card/midas-card"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/search/components/no-result-shop/no-result-shop.wxml'] = [$gwx4, './packages/search/components/no-result-shop/no-result-shop.wxml'];else __wxAppCode__['packages/search/components/no-result-shop/no-result-shop.wxml'] = $gwx4( './packages/search/components/no-result-shop/no-result-shop.wxml' );
		__wxAppCode__['packages/search/components/search-banner/search-banner.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/search/components/search-banner/search-banner.wxml'] = [$gwx4, './packages/search/components/search-banner/search-banner.wxml'];else __wxAppCode__['packages/search/components/search-banner/search-banner.wxml'] = $gwx4( './packages/search/components/search-banner/search-banner.wxml' );
		__wxAppCode__['packages/search/components/search-category/search-category.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/search/components/search-category/search-category.wxml'] = [$gwx4, './packages/search/components/search-category/search-category.wxml'];else __wxAppCode__['packages/search/components/search-category/search-category.wxml'] = $gwx4( './packages/search/components/search-category/search-category.wxml' );
		__wxAppCode__['packages/search/components/search-config/search-config.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/search/components/search-config/search-config.wxml'] = [$gwx4, './packages/search/components/search-config/search-config.wxml'];else __wxAppCode__['packages/search/components/search-config/search-config.wxml'] = $gwx4( './packages/search/components/search-config/search-config.wxml' );
		__wxAppCode__['packages/search/components/search-find/search-find.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/search/components/search-find/search-find.wxml'] = [$gwx4, './packages/search/components/search-find/search-find.wxml'];else __wxAppCode__['packages/search/components/search-find/search-find.wxml'] = $gwx4( './packages/search/components/search-find/search-find.wxml' );
		__wxAppCode__['packages/search/components/search-history/search-history.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/search/components/search-history/search-history.wxml'] = [$gwx4, './packages/search/components/search-history/search-history.wxml'];else __wxAppCode__['packages/search/components/search-history/search-history.wxml'] = $gwx4( './packages/search/components/search-history/search-history.wxml' );
		__wxAppCode__['packages/search/components/search-hot/search-hot.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/search/components/search-hot/search-hot.wxml'] = [$gwx4, './packages/search/components/search-hot/search-hot.wxml'];else __wxAppCode__['packages/search/components/search-hot/search-hot.wxml'] = $gwx4( './packages/search/components/search-hot/search-hot.wxml' );
		__wxAppCode__['packages/search/components/search/search.json'] = {"component":true,"usingComponents":{"search-banner":"../search-banner/search-banner","search-find":"../search-find/search-find","search-hot":"../search-hot/search-hot","search-history":"../search-history/search-history","app-download":"../../../../compatible/components/command-card/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/search/components/search/search.wxml'] = [$gwx4, './packages/search/components/search/search.wxml'];else __wxAppCode__['packages/search/components/search/search.wxml'] = $gwx4( './packages/search/components/search/search.wxml' );
		__wxAppCode__['packages/search/components/smart-general-bar/smart-general-bar.json'] = {"component":true,"usingComponents":{"mina-slider":"../mina-slider/mina-slider"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/search/components/smart-general-bar/smart-general-bar.wxml'] = [$gwx4, './packages/search/components/smart-general-bar/smart-general-bar.wxml'];else __wxAppCode__['packages/search/components/smart-general-bar/smart-general-bar.wxml'] = $gwx4( './packages/search/components/smart-general-bar/smart-general-bar.wxml' );
		__wxAppCode__['packages/search/components/smart-poi-bar/smart-poi-bar.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/search/components/smart-poi-bar/smart-poi-bar.wxml'] = [$gwx4, './packages/search/components/smart-poi-bar/smart-poi-bar.wxml'];else __wxAppCode__['packages/search/components/smart-poi-bar/smart-poi-bar.wxml'] = $gwx4( './packages/search/components/smart-poi-bar/smart-poi-bar.wxml' );
		__wxAppCode__['packages/search/pages/foodchannel/foodchannel.json'] = {"navigationBarTitleText":"大众点评","enablePullDownRefresh":true,"usingComponents":{"list-filter":"../../../../compatible/components/list-filter/list-filter","list-view":"../../../../common/components/list-view/list-view","shop-card":"../../../../compatible/components/shop-card/shop-card","midas-card":"../../../../compatible/components/midas-card/midas-card","search-entry":"../../../../compatible/components/search-entry/search-entry","search-config":"../../components/search-config/search-config","search-category":"../../components/search-category/search-category"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/search/pages/foodchannel/foodchannel.wxml'] = [$gwx4, './packages/search/pages/foodchannel/foodchannel.wxml'];else __wxAppCode__['packages/search/pages/foodchannel/foodchannel.wxml'] = $gwx4( './packages/search/pages/foodchannel/foodchannel.wxml' );
		__wxAppCode__['packages/search/pages/list/list.json'] = {"navigationBarTitleText":"大众点评","enablePullDownRefresh":true,"usingComponents":{"list-filter":"../../../../compatible/components/list-filter/list-filter","list-view":"../../../../common/components/list-view/list-view","shop-card":"../../../../compatible/components/shop-card/shop-card","midas-card":"../../../../compatible/components/midas-card/midas-card","search-entry":"../../../../compatible/components/search-entry/search-entry","list-direct":"../../components/list-direct/list-direct","list-global":"../../components/list-global/list-global","list-source":"../../components/list-source/list-source","no-result-shop":"../../components/no-result-shop/no-result-shop","guide-words":"../../components/guide-words/guide-words","smart-general-bar":"../../components/smart-general-bar/smart-general-bar","smart-poi-bar":"../../components/smart-poi-bar/smart-poi-bar"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/search/pages/list/list.wxml'] = [$gwx4, './packages/search/pages/list/list.wxml'];else __wxAppCode__['packages/search/pages/list/list.wxml'] = $gwx4( './packages/search/pages/list/list.wxml' );
		__wxAppCode__['packages/search/pages/search/search.json'] = {"navigationBarTitleText":"大众点评","enablePullDownRefresh":false,"usingComponents":{"search":"../../components/search/search"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/search/pages/search/search.wxml'] = [$gwx4, './packages/search/pages/search/search.wxml'];else __wxAppCode__['packages/search/pages/search/search.wxml'] = $gwx4( './packages/search/pages/search/search.wxml' );
		__wxAppCode__['packages/search/pages/searchresultlist/searchresultlist.json'] = {"navigationBarTitleText":"大众点评","enablePullDownRefresh":true,"usingComponents":{"search-entry":"../../../../compatible/components/search-entry/search-entry","list-filter":"../../../../compatible/components/list-filter/list-filter","list-view":"../../../../common/components/list-view/list-view","list-direct":"../../components/list-direct/list-direct","list-global":"../../components/list-global/list-global","list-source":"../../components/list-source/list-source","smart-general-bar":"../../components/smart-general-bar/smart-general-bar","smart-poi-bar":"../../components/smart-poi-bar/smart-poi-bar","midas-card":"../../../../compatible/components/midas-card/midas-card","shop-card":"../../../../compatible/components/shop-card/shop-card","feed-card":"../../../../common/components/feed-card/feed-card","no-result-shop":"../../components/no-result-shop/no-result-shop"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/search/pages/searchresultlist/searchresultlist.wxml'] = [$gwx4, './packages/search/pages/searchresultlist/searchresultlist.wxml'];else __wxAppCode__['packages/search/pages/searchresultlist/searchresultlist.wxml'] = $gwx4( './packages/search/pages/searchresultlist/searchresultlist.wxml' );
	
	define("packages/search/pages/searchresultlist/widgets/note-comment-list/note-comment-list.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../../../../../@babel/runtime/helpers/classCallCheck"),e=require("../../../../../../@babel/runtime/helpers/createClass"),a=require("../../../../../../dpmapp/config/app_config.js"),i=require("../../../../../../framework/class_define/http_protocol.js"),r=require("../../../../../../framework/class_define/http_request_task.js"),n=require("../../../../util/common.js"),s=require("../../../../../../framework/utils/layout_unit.js"),o=function(){function o(){t(this,o)}return e(o,[{key:"getPrivateData",value:function(t){return{tabFilterList:[],feedCenterDataL:[],feedCenterDataR:[],loadMore:!1,isEnd:!1,pageError:!1,currentTagIndex:0,tabScrollLeft:0}}},{key:"injectPrivateFunction",value:function(t){t.jumpContentDetail=function(t){var e=t.currentTarget.dataset,a=e.lxdata,i=e.schema,r=e.index;if(a){var s=a.contentId,o=a.title,d=a.titleInfo,c={index:r,title:o||d&&d.title||"",query_id:"",content_id:s||"",keyword:"",source:"",sub_tab_name:"",tab_name:""};getApp().sc.logC(n.lxBid.commentItemMc,c)}if(i){var h="/"===i[0]?i:"/"+i;getApp().navigation.forwardTo({url:h})}},t.changeTag=function(e){var a=e.currentTarget.dataset.tagIndex,i=e.currentTarget.dataset.tagId;if(a!=t.data.currentTagIndex){for(var r,n=getApp().runtimeInfo.windowWidth,s=52*t.data.tabFilterList[a].name.length,o=0,d=0;d<a;d++){var c=t.data.tabFilterList[d];c&&c.name&&c.name.length&&(o+=(52*c.name.length+10)*n/750)}r=o>n/2?o+s/2-n/2:0,t.setData({pageNo:0,currentTagIndex:a,tabScrollLeft:r});var h=t.data,l=h.searchTabList,u=h.currentTabIndex;getApp().env.notify("__update_search_list__",{type:l&&l[u]&&l[u].type,attributes:i,isTagTap:!0})}}}},{key:"onPageInit",value:function(t,e){var o=this;function d(s){var o=this,d=s.type,h=s.attributes;if(s.isReset){this.leftList=[],this.rightList=[],this.leftHeight=0,this.rightHeight=0;t.setData({feedCenterDataL:[],feedCenterDataR:[],loadMore:!1,isEnd:!1,pageError:!1})}t.setData({loadMore:!0});var l=t.data.pageNo,u=getApp();n.parseParams(e,u).then((function(e){if(e.start=10*l,h&&(e.attributes=h),"comment"===d)e.moduleType=1,e.source="contentcover_comment";else{if("note"!==d)return;e.moduleType=52,e.source="contentcover_note"}getApp().h.request(new r(new i("".concat(a.DOMAIN,"/an/gear/dpmapp/api/search/searcInnerModuleResult"),{data:e||t.data.params||{},header:{}}),{callback:c.bind(o)}))}))}function c(e){if((e=e.serverData&&e.serverData.data||null)&&e.data&&e.data.viewItemList&&e.data.viewItemList.length){var a=e.data.moduleFilter&&e.data.moduleFilter.jsonData,i=[{name:"全部",id:""}];if(a){try{a=JSON.parse(a)}catch(t){}for(var r in a.filterList){var o=a.filterList[r];o&&o.children&&o.children[0]&&o.children[0].name&&i.push({name:o.children[0].name,id:o.children[0].itemId,width:s(52*o.children[0].name.length)})}t.setData({tabFilterList:i})}else t.data.isAndroid&&t.setData({marginTop:"200rpx"}),t.setData({tabFilterList:[]});var d=[];try{e.data.viewItemList&&e.data.viewItemList.length&&e.data.viewItemList.map((function(t){var e=JSON.parse(t.data);d.push(e)})),d=d.filter((function(t){return t&&t.contentBizType&&0!==t.contentBizType}))}catch(t){}this.leftList||(this.leftList=[],this.rightList=[],this.leftHeight=0,this.rightHeight=0);var c=function(t,e,a,i,r,o){return t.forEach((function(t,d){getApp().sc.logV(n.lxBid.commentItemMv,{content_id:t.contentId,index:d,keyword:"",query_id:"",source:"",sub_tab_name:"",tab_name:"",title:""});var c,h=parseFloat(t.picWidth)||1,l=357*((parseFloat(t.picHeight)||1)/h);try{c=JSON.parse(t.title)}catch(t){}var u=(c=c&&c.richtextlist&&c.richtextlist[0]&&c.richtextlist[0].text)&&c.length>13?165:116,p="/packages/notedetail/pages/index/index?noteId="+t.contentId+"&bType="+t.contentBizType+"&rMode=0&fType="+t.contentType,g=l+u,m={distance:t.distance,shopName:t.shopName,distanceTop:s(l-50),showAd:t.extraInfo&&"广告"===t.extraInfo.adtag,adFeedback:t.extraInfo&&t.extraInfo.cpmfeedback,contentId:t.contentId,bizId:t.bizId,titleInfo:{title:c},headPic:t.pic||t.picGif,schema:p,authorInfo:{avatar:t.userAvatar,name:t.userName},width:s(357),imageHeight:s(l),likeCount:t.likesNum,num:10*e+d};i<=o?(i+=g,a.push(m)):(o+=g,r.push(m))})),{leftList:a,rightList:r,leftHeight:i,rightHeight:o}}(d,t.data.pageNo,this.leftList,this.leftHeight,this.rightList,this.rightHeight),h=c.leftList,l=c.rightList,u=c.leftHeight,p=c.rightHeight;this.leftHeight=u,this.rightHeight=p,t.setData({loadMore:!1,isEnd:!(d&&d.length),feedCenterDataL:h,feedCenterDataR:l})}else{var g=t.data.pageNo;t.setData({loadMore:!1,pageError:0===g,pageNo:0===g?0:g-1})}}this.updateNextCommentList||(this.updateNextCommentList=function(){var e=t.data,a=e.isEnd,i=e.loadMore,r=e.pageError,n=e.searchTabList,s=e.currentTabIndex,o=n[s]&&n[s].type;if(!o||"poi"===o||a||i||r)return;var c=t.data.pageNo;if(c>9)return;t.setData({pageNo:c+1}),d.call(this,{type:o,attributes:"",isReset:!1})}.bind(this),getApp().env.register("__reach_search_bottom__",this.updateNextCommentList)),this.doFetchCommentList||(this.doFetchCommentList=function(e,a){a.isTagTap||t.setData({tabFilterList:[]}),d.call(o,{type:a.type,attributes:a.attributes,isReset:!0})},getApp().env.register("__update_search_list__",this.doFetchCommentList))}},{key:"dispose",value:function(t){this.doFetchCommentList&&(getApp().env.unregister("__update_search_list__",this.doFetchCommentList),this.doFetchCommentList=null),this.updateNextCommentList&&(getApp().env.unregister("__reach_search_bottom__",this.updateNextCommentList),this.updateNextCommentList=null),t.changeTag=null,t.jumpContentDetail=null}}]),o}();module.exports=o; 
 			}); 
		define("packages/search/pages/searchresultlist/widgets/poi-list/poi-list.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../../../../@babel/runtime/helpers/createClass"),a=require("../../../../../../framework/mtdp_bucket/utils/logan_adaptor.js"),i=require("../../../../util/common.js"),r=require("../../../../../../compatible/config/index.js"),s=require("../../../../../../framework/class_define/http_protocol.js"),o=require("../../../../../../framework/class_define/http_request_task.js"),n=require("../../../../util/weixin.js"),l=require("../../../../../../framework/mtdp_bucket/utils/lx_adaptor.js"),d=function(){function d(){e(this,d)}return t(d,[{key:"getPrivateData",value:function(e){return{listView:{list:[],firstLoading:!0},globalIndex:0,refetchCount:0,wxSearchShops:null,resetWxData:!1,noResultData:{},poiBar:{},generalBar:{},directInfo:{},showFilter:!1,noResultGuidewords:[],supplyadwords:[],supplyAdLabel:null,supplyView:{list:[]},sourceDTO:{},showBorderLine:!1,guideList:[],selector:[]}}},{key:"injectPrivateFunction",value:function(e){var t=this;e.navDirect=function(e){var t=e.detail.url;t&&getApp().navigation.forwardTo({url:t})},e.openDish=function(e){var t=e.detail&&e.detail.shopUuid,a=e.detail&&e.detail.dishId;if(t&&a){var s="".concat(r.DOMAIN,"/shop/").concat(t,"/dish").concat(a,"?msource=wxappmain");s=encodeURIComponent(s),s="/pages/webview/webview?url=".concat(s),getApp().env.notify(37001,{identity:i.lxBid.dishClick}),getApp().navigation.forwardTo({url:s})}},e.moreClick=function(){getApp().env.notify(37001,{identity:i.lxBid.dishMoreClick})},e.tagTap=function(e){var t=e.currentTarget.dataset.keyword;t&&getApp().navigation.redirectTo({url:"/packages/search/pages/searchresultlist/searchresultlist?keyword=".concat(t)})},e.tapShop=function(e){getApp().navigation.forwardTo({url:e.detail.url})},e.tryAgain=function(){},e.tapPromo=function(e){getApp().navigation.forwardTo({url:e.detail.url})},e.sureChoice=function(a){var r=a.detail,s=r.customeChoice,o=r.itemid,n=r.poiid,l=r.sliderId,d=r.generalBarChoice,u=r.timeId,c=Object.assign({},e.data.params,{start:0});if(s)0===s.length?delete c.filters:c.filters=s.toString();else if(o){c.attributes=o;var p=i.dealGuideList(e.data.guideList,o,c);c=p.params,e.setData({guideList:p.guideList})}else n&&(c.smartpoiid=n);var h=[];(l||0===l)&&h.push(l.toString()),d&&d.length&&h.push(d.toString()),u&&h.push(u.toString()),h.length&&(c.generalsmartbar=h.join(",")),t.doFetchPoi(c,{isReset:!0})},e.filterList=function(a){var r=a.detail,s=r.activeIndex,o=r.selectorId,n=r.parentId,l=e.data.params;switch(s){case 0:case 4:if("-1"==n){var d=getApp().getLocation();l.range=o,l.nearby=1,l.lat=d&&d.latitude||"",l.lng=d&&d.longitude||"",delete l.regionId}else l.mallId?l.floor=o:(l.regionId=o,n&&(l.parentRegionId=n),delete l.range,delete l.lng,delete l.lat);break;case 1:l.categoryId=o,l.parentCategoryId=n||0;break;case 2:l.sortId=o}getApp().env.notify(37001,{identity:i.lxBid.navBid,data:{clickName:o}}),l.start=0,e.handleBlock(),t.doFetchPoi(l,{isReset:!0})},e.handleBlock=function(a){var i={};a&&a.detail&&-1===a.detail.activeIndex?i.showFilter=!1:i.showFilter=!e.data.showFilter,a&&a.detail&&a.detail.setSelector&&(i.selector=t.selector,i.hasMetro=t.hasMetro,i.showMetro=t.showMetro),e.setData(i)}}},{key:"onPageInit",value:function(e,t){var d=this;this.updateNextPoiList||(this.updateNextPoiList=function(){var t=e.data,a=t.searchTabList,i=t.currentTabIndex,r=t.params,s=e.data.listView.isEnd,o=a[i]&&a[i].type;o&&"poi"===o&&(s||d.doFetchPoi(r))},getApp().env.register("__reach_search_bottom__",this.updateNextPoiList)),this.updateSearchList||(this.updateSearchList=function(a,r){"__update_search_list__"===a&&"poi"!==r.type||("_SPARROW_EVENT_updateSearchList"===a&&(e.setData({currentTabIndex:0,currentTagIndex:0,pageNo:0}),t.keyword=r),i.parseParams(t,getApp()).then((function(e){d.doFetchPoi(e,{isReset:!0})})))},getApp().env.register("__update_search_list__",this.updateSearchList),getApp().env.register("_SPARROW_EVENT_updateSearchList",this.updateSearchList));var u=getApp();i.parseParams(t,u).then((function(i){"wechat_search"===i.source?n.fetchSearchData(t).then((function(t){e.setData({wxSearchShops:t,resetWxData:!0}),d.doFetchPoi(i)})).catch((function(e){a.log("list page => 微信搜索商户出错: ".concat(JSON.stringify(e))),_index.owl.error.addError("list page => 微信搜索商户出错: ",e)})):d.doFetchPoi(i)})),this.doFetchPoi=function(t,a){if(a&&a.isReset){var i={listView:{list:[],firstLoading:!0,showLoading:!1,isEnd:!0},keyword:t.keyword||"",noResultData:{},poiBar:{},generalBar:{},directInfo:{},showFilter:!1,noResultGuidewords:[],supplyadwords:[],supplyAdLabel:null,supplyView:{list:[]},sourceDTO:{},showBorderLine:!1,globalIndex:0,guideList:[],selector:[]};e.setData(i)}d.fetchPoiList(t)},this.fetchPoiList=function(t){var a=d;getApp().h.request(new o(new s(r.API.SHOP_SEARCH,{domain:"".concat(r.DOMAIN),data:t||e.data.params||{}}),{callback:function(r){var s=r.serverData||null;if(200===s.statusCode){var o=s.data,n=o.code,d=o.data;if(401==n)return getApp().userData.dpAccessToken=null,void getApp().bridge.login().then((function(i){i&&i.token&&e.data.refetchCount<=1&&(e.setData({refetchCount:++e.data.refetchCount}),a.fetchPoiList(t))})).catch((function(t){e.setData({refetchCount:0})}));if(e.setData({refetchCount:0}),200==n){var u=c(d,t);e.setData(u,(function(){0===t.start&&u.isAndroid&&wx.pageScrollTo({scrollTop:0})}));var p=l.getLxData();getApp().env.notify(37002,{identity:i.lxBid.listViewMVBid,data:Object.assign({},p,{time:(new Date).getTime(),elementid:"listview_list"})}),d.noResultGuidewords&&d.list&&d.list.length<4&&getApp().env.notify(37002,{identity:i.lxBid.tagView,data:Object.assign({},p,{time:(new Date).getTime(),elementid:"no_result"})})}}else s.statusCode}}))};var c=function(t,a){var r,s={},o=e.data.listView.list||[];if(i.formatAdInfo(t),t.globalList&&t.globalList.length&&0===e.data.globalIndex?(r=t.globalList||[],s.isGlobal=!0,d.list=t.list||[],d.globalList=t.globalList||[]):(s.globalIndex=0,s.isGlobal=!1,r=t&&t.list?o.concat(t.list):o),e.data.resetWxData){var n=[];if("true"==a.is_single)n=r;else{var u=e.data.wxSearchShops,c=[];u.map((function(e){c.push({type:1,shopInfo:e})})),n=c.concat(r)}r=i.objUnique(n),e.setData({resetWxData:!1})}if(t.queryId&&(s.queryId=t.queryId),t.searchDirectZone&&t.searchDirectZone.commonList&&(s.directInfo=Object.assign({},t.searchDirectZone,{queryId:t.queryId||""})),t.noResultGuidewords&&t.noResultGuidewords.length&&(s.noResultGuidewords=t.noResultGuidewords),"0"==a.start)if(t.selector&&(e.data.listView.firstLoading?(d.selector=t.selector,d.hasMetro=t.hasMetro||!1,d.showMetro=t.showMetro||!1):s.selector=t.selector),t.currentFilter&&(s.currentFilter=t.currentFilter),t.guideList&&t.guideList.length){var p=i.dealGuideList(t.guideList,a.attributes);s.guideList=p.guideList}else delete s.guideList;a.keyword&&(s.keyword=a.keyword.trim(),s.preKeyword=a.keyword.trim()),t.sourceDTO&&(s.sourceDTO=t.sourceDTO),t.smartPOIBar&&(s.poiBar=Object.assign({},t.smartPOIBar,{keyword:a.keyword})),t.smartGeneralBar&&(s.generalBar=Object.assign({},t.smartGeneralBar,{keyword:a.keyword})),t.noResultData&&t.noResultData.list&&t.noResultData.list.length&&(s.noResultData=t.noResultData),t.supplyList&&t.supplyList.length&&t.supplyadwords&&t.supplyadwords.length&&(s.supplyadwords=t.supplyadwords,s.supplyAdLabel=t.supplyAdLabel||null,s.supplyView={list:t.supplyList});var h=!t.supplyList||0===t.supplyList.length,g=!t.noResultData||t.noResultData&&t.noResultData.list&&0===t.noResultData.list.length;0===r.length&&h&&g?s.listView={firstLoading:!1,listError:{iconType:3}}:s.listView={firstLoading:!1,showLoading:!t.isEnd,list:r||[],isEnd:t.isEnd},t.smartGeneralBar&&!t.searchDirectZone&&(s.showBorderLine=!0),s.params=Object.assign({},a,{start:t.nextStartIndex});var f=wx.getSystemInfoSync().system,w=f&&-1!==f.toLowerCase().indexOf("android");w&&(s.isAndroid=!0);var y=0,_=t.guideList&&t.guideList.length||e.data.guideList&&e.data.guideList.length;w&&!_&&(y=t.globalList&&t.globalList.length?0===e.data.globalIndex?"316rpx":"394rpx":"278rpx"),s.marginTop=y;var L=l.getLxData();return s.lxData=Object.assign({},L,{ad_request_id:t.queryId,is_daodian_ad:0,ad_lx:"",keyword:a.keyword&&a.keyword.trim(),category_id:a.categoryId,region_id:a.regionId,index:"",start:"",query_id:t.queryId,foodSceneid:a.foodSceneid,categoryId:a.categoryId,parentCategoryId:a.parentCategoryId,isGlobal:s.isGlobal&&0===s.globalIndex,cardView:"b_dianping_nova_b_0vhoh9ua_mv",cardClick:"b_0vhoh9ua",promoView:"b_dianping_nova_hbabhdn8_mv",promoClick:"b_dianping_nova_hbabhdn8_mc",custom:{msource:"wxappmain",city_id:L.cityId,shop_id:"",openid:L.openId}}),s}}},{key:"dispose",value:function(e){this.doFetchPoi=null,this.fetchPoiList=null,e.sureChoice=null,e.filterList=null,e.handleBlock=null,e.openDish=null,e.tapShop=null,e.tapPromo=null,e.navDirect=null,e.tryAgain=null,e.tagTap=null,e.moreClick=null,this.updateSearchList&&(getApp().env.unregister("__update_search_list__",this.updateSearchList),getApp().env.unregister("_SPARROW_EVENT_updateSearchList",this.updateSearchList),this.updateSearchList=null),this.updateNextPoiList&&(getApp().env.unregister("__reach_search_bottom__",this.updateNextPoiList),this.updateNextPoiList=null)}}]),d}();module.exports=d; 
 			}); 
		define("packages/search/pages/searchresultlist/widgets/tab/tab.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../../../../@babel/runtime/helpers/createClass"),a=require("../../../../util/common.js"),n=function(){function n(){e(this,n)}return t(n,[{key:"getPrivateData",value:function(e){return{currentTabIndex:0,searchTabList:[{text:"商户",icon:"https://p1.meituan.net/scarlett/2bbac959b310552ca73699c45df195931207.png",type:"poi"},{text:"评价",icon:"https://p0.meituan.net/scarlett/30cc998b95c15523529d11e1e185d9b1856.png",type:"comment"},{text:"笔记",icon:"https://p0.meituan.net/scarlett/962a4eff6153db38df9490561587e12d843.png",type:"note"}]}}},{key:"injectPrivateFunction",value:function(e){e.changeTab=function(t){var n=t.currentTarget.dataset.tabIndex;n!=e.data.currentTabIndex&&(getApp().env.notify(37001,{identity:a.lxBid.searchTabMc,data:{index:n,keyword:e.data.searchTabList[n].type,query_id:"",referqueryid:"",tab_name:e.data.searchTabList[n].type,title:e.data.searchTabList[n].type}}),e.setData({currentTabIndex:n,currentTagIndex:0,pageNo:0}),getApp().env.notify("__update_search_list__",{type:e.data.searchTabList[n].type}))}}},{key:"onPageInit",value:function(e){getApp().env.notify(37002,{identity:a.lxBid.searchTabMv,data:{index:0,keyword:"",query_id:"",referqueryid:"",tab_name:"",title:""}})}},{key:"dispose",value:function(e){this.refreshList=null,e.changeTab=null}}]),n}();module.exports=n; 
 			}); 
		define("packages/search/util/common.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../@babel/runtime/helpers/slicedToArray"),t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var i=arguments[t];for(var o in i)Object.prototype.hasOwnProperty.call(i,o)&&(e[o]=i[o])}return e},i=require("../../../compatible/lib/owl.js"),o=require("../../../compatible/lib/sparrow.js"),a=require("../../../compatible/lib/logan.js"),n=require("../../../compatible/lib/sparrow.js").url.stringify,r=require("../../../pages/privacy/lib/const.js").PRIVACY_TYPE_ENUM;function c(e){var t=10,i={};return e&&e.length>0&&e.forEach((function(e){i[e.privacyType]=e.privacyStatus})),i&&0===i[r.CONTENT]&&1===i[r.AD]?t=11:i&&1===i[r.CONTENT]&&0===i[r.AD]?t=12:i&&1===i[r.CONTENT]&&1===i[r.AD]&&(t=13),t}module.exports={lxBid:{pageBid:"c_0cdcldxl",searchBid:"b_wgu6c5q7",navBid:"b_c0gfa0zt",listViewMVBid:"b_wl3wnh04",tagClick:"b_813e1h6k",tagView:"b_e90ycm2k",dishClick:"b_njpee8t7",dishMoreClick:"b_vxhx5px3",searchBoxMCBid:"b_dps4vual",searchTabMv:"b_dianping_nova_u7xgg4al_mv",searchTabMc:"b_dianping_nova_u7xgg4al_mc",commentItemMc:"b_dianping_nova_nkbm478q_mc",commentItemMv:"b_dianping_nova_nkbm478q_mv"},getBdId:function(){return new Promise((function(e,t){swan.getSwanId({success:function(t){e(t.data.swanid)},fail:function(e){t(e)}})}))},objUnique:function(e){if(!Array.isArray(e))return e;var t=[],i={};return e.map((function(e){e&&e.shopInfo&&e.shopInfo.shop_uuid&&!i[e.shopInfo.shop_uuid]?(t.push(e),i[e.shopInfo.shop_uuid]=1):e&&e.shopInfo&&e.shopInfo.shopUuid&&!i[e.shopInfo.shopUuid]?(t.push(e),i[e.shopInfo.shopUuid]=1):e&&e.shopInfo&&e.shopInfo.id&&!i[e.shopInfo.id]&&(t.push(e),i[e.shopInfo.id]=1)})),t},dealGuideList:function(e,t,i){return e&&e.length&&e.map((function(e){e.iD===t?(!0===e.selected&&i&&delete i.attributes,e.selected=!e.selected):e.selected=!1})),{guideList:e,params:i}},parseParams:function(d,s){var g=this;return new Promise((function(l){var y=Date.now();s||(s=getApp());var p=o.login.getOpenIdSync()||o.login.getOpenIdCacheSync(),u=s.bridge.getToken(),I={_:y,cookieId:p,dpid:p,token:u};if(d.cityId?I.cityId=d.cityId:o.geo.getCitySync()||o.geo.getCitySync()?I.cityId=o.geo.getCitySync().cityId:o.geo.getLocCitySync()?I.cityId=o.geo.getLocCitySync().cityId:o.geo.getLocCityCacheSync()?I.cityId=o.geo.getLocCityCacheSync().cityId:I.cityId=2,d.cityname||d.cityName){var f=d.cityname||d.cityName;f=f.trim();try{I.cityName=decodeURIComponent(f)}catch(e){}}if(d.locatecityId||d.locatecityid?I.locateCityid=d.locatecityId||d.locatecityid:o.geo.getLocCitySync()?I.locateCityid=o.geo.getLocCitySync().cityId:o.geo.getLocCity()?I.locateCityid=o.geo.getLocCity().cityId:I.locateCityid=I.cityId,(d.foodsceneid||d.foodSceneid||d.foodSceneId)&&(I.foodSceneid=d.foodsceneid||d.foodSceneid||d.foodSceneId),d.attributes&&(I.attributes=d.attributes),d.lastpageshopids&&(I.lastpageshopids=d.lastpageshopids),d.needCpmAd&&(I.needCpmAd=d.needCpmAd),d.filterCategory&&(I.filterCategory=d.filterCategory),d&&"wechat_search"===d.utm_source)(I=t({},I,{categoryId:d.categoryId||d.categoryid||d.category_id})).openId=(s.bridge.getIdSync()||{}).openId||"",d.source||(I.source="wechat_search"),d.is_single&&(I.is_single=d.is_single);else if(d.shopUuid)I=t({},I,{categoryid:d.categoryId||d.categoryid,shopUuid:d.shopUuid,sortid:d.sortId||d.sort,needcpmad:d.needcpmad});else if(d.mallId)I=t({},I,{mallId:d.mallId,categoryId:d.categoryId||d.categoryid,parentCategoryId:d.parentCategoryId,sortId:d.sortId||0,range:-1});else{if(d.categoryId||d.categoryid)try{I.categoryId=parseInt(d.categoryid||d.categoryId)}catch(e){I.categoryId=0}else I.categoryId=0;if(d.parentCategoryId||d.parentCategoryid||d.parentcategoryid)try{I.parentCategoryId=parseInt(d.parentCategoryId||d.parentCategoryid||d.parentcategoryid)}catch(e){}if(d.sortId||d.sortid||d.sort)try{I.sortId=parseInt(d.sortId||d.sortid||d.sort)}catch(e){I.sortId=0}else I.sortId=0;if(d.regionId||d.regionid||d.region)try{I.regionId=parseInt(d.regionId||d.regionid||d.region)}catch(e){I.regionId=0}else if(d.range||0==d.range)try{I.range=parseInt(d.range)||-1}catch(e){I.range=-1}else I.cityId!==I.locateCityid?(I.regionId=0,delete I.range):d.regionId||0==d.regionId?I.regionId=0:I.range=-1}if(d.latitude&&d.longitude&&(I.lat=d.latitude,I.lng=d.longitude,I.myLat=d.latitude,I.myLng=d.longitude),d.keyword){var h=d.keyword.trim();try{"true"===d.is_category_search?delete I.keyword:I.keyword=decodeURIComponent(h)}catch(e){}I.myLat=I.lat,I.myLng=I.lng,g.keyword=decodeURIComponent(h)}if(d.start)try{I.start=parseInt(d.start)||0}catch(e){I.start=0}else I.start=0;d.limit&&(I.limit=+d.limit),I.noProfile=10;var m=I;function C(e){var t=Object.assign({},e,{mtsiReferrer:encodeURIComponent(n("/pages/list/list",e))});a.log("list page => 处理完成的参数: ".concat(JSON.stringify(e)));var o=Date.now()-y;return i.owl.pageSpeed.addPoint({position:2,duration:o},"packages/search/pages/list/list"),t}Promise.all([new Promise((function(e){s.bridge.getPrivacyStatus({privacyTypes:[r.CONTENT,r.AD],cache:!0}).then((function(t){var i=c(t);m.noProfile=i,m=C(m),e(m)})).catch((function(t){m=C(m),e(m)}))})),new Promise((function(e){if("wechat_search"===d.source)o.geo.getLocation().then((function(t){e(t?{latitude:getApp().userData.latitude,longitude:getApp().userData.longitude}:null)})).catch((function(t){e(null)}));else{var t=o.geo.getLocationSync()||o.geo.getLocationCacheSync();e({latitude:t.latitude,longitude:t.longitude})}}))]).then((function(t){var i=e(t,2),o=i[0],a=i[1];if(o){var n=c(o);m.noProfile=n,m=C(m)}else m=C(m);!a||m.lat||m.lng||(m.lat=a.latitude,m.lng=a.longitude,m.myLat=a.latitude,m.myLng=a.longitude),l(m)})).catch((function(){m=C(m),l(m)}))}))},getStorageList:function(){return new Promise((function(e,t){try{e(wx.getStorageSync("dp_list"))}catch(e){t(e)}}))},formatAdInfo:function(e){function t(e){var t=e.shopInfo.adInfo;if(t&&t.adLabel)try{var i=JSON.parse(t.adLabel),o=i.adicon,a=i.adtag,n=i.adiconLength,r=i.adiconWidth;t.adLabel={adicon:o,adtag:a,adiconLength:n,adiconWidth:r}}catch(e){t.adLabel=null}}e&&e.list&&e.list.length&&e.list.forEach((function(e){t(e)})),e&&e.supplyList&&e.supplyList.length&&e.supplyList.forEach((function(e){t(e)}))}}; 
 			}); 
		define("packages/search/util/history.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../@babel/runtime/helpers/typeof");module.exports={setHistory:function(t){var r=wx.getStorageSync("keyword_history")||[];if("string"==typeof t){var s=r.indexOf(t);-1!==s&&r.splice(s,1),""!==t&&r.unshift(t)}else{for(var o=-1,i=0;i<r.length;i++)"object"===e(r[i])&&r[i].shopId==t.shopId&&(o=i);-1!==o&&r.splice(o,1),r.unshift(t)}r.length>7&&(r=r.splice(0,7)),wx.setStorage({key:"keyword_history",data:r})}}; 
 			}); 
		define("packages/search/util/weixin.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../compatible/lib/owl.js"),t=require("../../../compatible/lib/sparrow.js"),i=require("../../../compatible/lib/logan.js"),r=require("../../../compatible/config/index.js");module.exports={fetchSearchData:function(s){var o=this;return new Promise((function(a){try{var n=s.businessResultList;if(n=decodeURIComponent(n),(n=JSON.parse(n))&&n.length>0){var c=o.filterWxShops(n);i.log("list page => [微信搜索]过滤列表返回结果: ".concat(JSON.stringify(c))),a(c)}else{i.log("list page => [微信搜索]落地页请求参数: ".concat(JSON.stringify(s)));try{t.request.mapi({url:r.DOMAIN+r.API.WX_SHOP_SEARCH,data:s,method:"POST"}).then((function(e){if(e&&200==e.statusCode){var t=e.data,r=[];t.business_result_list.length>0&&(r=filterWxShops(t.business_result_list)),i.log("list page => [微信搜索]返回数据: ".concat(JSON.stringify(r))),a(r)}else a([])})).catch((function(t){i.log("list page => [微信搜索]请求落地页商户失败: ".concat(JSON.stringify(t))),e.owl.error.addError("list page => wxsearch请求落地页商户失败: ",t)}))}catch(t){i.log("list page => [微信搜索]请求落地页商户失败: ".concat(JSON.stringify(t))),e.owl.error.addError("list page => wxsearch请求落地页商户数据失败: ",t)}}}catch(e){i.log("list page => [微信搜索]转换商户失败: ".concat(JSON.stringify(e)))}}))},filterWxShops:function(e){return e.forEach((function(e){e.id=e.shopId,e.name=e.wx_widget_title,e.shopPower=10*e.scroe||e.shopPower,e.defaultPic=e.img_url,e.shopPositionInfo={},e.shopPositionInfo.text=e.distance,"true"==e.group_flag&&(e.tagIcons=["tuan"]),e.avg_price_text?e.priceText=e.avg_price_text:parseInt(e.average_consume)>0?e.priceText="￥"+e.average_consume+"/人":e.priceText="暂无均价"})),e}}; 
 			}); 
		__wxRoute = 'packages/search/components/guide-words/guide-words';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/search/components/guide-words/guide-words.js';	define("packages/search/components/guide-words/guide-words.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var a in i)Object.prototype.hasOwnProperty.call(i,a)&&(t[a]=i[a])}return t},e=require("../../../../compatible/lib/sparrow.js"),i="b_ohveoj89",a="b_wku80kd2";Component({properties:{guidelist:{type:Array,value:[]},queryid:{type:String,value:""}},ready:function(){this.data.guidelist&&this.data.guidelist.length&&e.lxmina.moduleView(i,t({},e.lxmina.getLxData(),{query_id:this.data.queryid}))},methods:{tapTag:function(i){var r=i.currentTarget.dataset.itemid,d=e.lxmina.getLxData();e.lxmina.moduleClick(a,t({},d,{query_id:this.data.queryid,keyword:r})),this.triggerEvent("taptag",{itemid:r})}}}); 
 			}); 	require("packages/search/components/guide-words/guide-words.js");
 		__wxRoute = 'packages/search/components/list-direct/list-direct';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/search/components/list-direct/list-direct.js';	define("packages/search/components/list-direct/list-direct.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var r=arguments[e];for(var i in r)Object.prototype.hasOwnProperty.call(r,i)&&(t[i]=r[i])}return t},e=require("../../../../compatible/lib/sparrow.js"),r="b_ndtsybem",i="b_lcg4dwz2";Component({properties:{directinfo:{type:Object,observer:function(t){if(t&&t.commonList&&t.commonList.length){var i=Object.assign(e.lxmina.getLxData(),{query_id:t.queryId});e.lxmina.moduleView(r,i),this.setData({query_id:t.queryId})}}},poibar:{type:Object}},data:{showDirect:!1,morehidden:!1,commonList:[],query_id:"",promoRegex:/^(?!\s*$)(?!null$)(?!undefined$)(?![\[\{].*[\]\}])/i},ready:function(){if(this.data.directinfo){var t=Object.keys(this.data.directinfo);t&&t.length&&this.setData({showDirect:!0})}},methods:{tapDirect:function(r){var a=r.currentTarget.dataset.url,n=Object.assign(e.lxmina.getLxData(),{query_id:this.data.query_id});e.lxmina.moduleClick(i,t({},n,{url:a})),this.triggerEvent("tapdirect",{url:a})},viewMore:function(){this.setData({morehidden:!0}),this.triggerEvent("moreclick")},navCategory:function(t){var e=t.currentTarget.dataset.url;this.triggerEvent("navcategory",{url:e})},navProduct:function(t){var e=t.currentTarget.dataset.url;this.triggerEvent("navproduct",{url:e})}}}); 
 			}); 	require("packages/search/components/list-direct/list-direct.js");
 		__wxRoute = 'packages/search/components/list-global/list-global';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/search/components/list-global/list-global.js';	define("packages/search/components/list-global/list-global.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{show:{type:Boolean},globalindex:{type:Number,value:0}},data:{tabs:["其他城市","当前城市"]},methods:{switchTab:function(t){var e=t.currentTarget.dataset.index;this.triggerEvent("switchtab",{activeIndex:e})}}}); 
 			}); 	require("packages/search/components/list-global/list-global.js");
 		__wxRoute = 'packages/search/components/list-source/list-source';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/search/components/list-source/list-source.js';	define("packages/search/components/list-source/list-source.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../../../compatible/lib/sparrow.js"),e="",r="";Component({properties:{sourcedto:{type:Object,observer:function(r){if(r&&r.sourceDTO){var a=Object.assign(t.lxmina.getLxData(),{query_id:r.queryId});t.lxmina.moduleView(e,a),this.setData({sourcedto:r.sourceDTO,lxData:a})}}}},data:{queryId:""},methods:{tapDirect:function(e){var a=e.currentTarget.dataset.url;t.lxmina.moduleClick(r,this.data.lxData),this.triggerEvent("tapdirect",{url:a})}}}); 
 			}); 	require("packages/search/components/list-source/list-source.js");
 		__wxRoute = 'packages/search/components/mina-slider/mina-slider';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/search/components/mina-slider/mina-slider.js';	define("packages/search/components/mina-slider/mina-slider.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{sliderconfig:{type:Object,observer:"initList"},anchorlist:{type:Array,observer:"initList"},blockconfig:{type:Object,observer:function(t){t.width&&this.setData({blockLeft:parseInt("-"+t.width/2),resetLeft:parseInt("-"+t.width/2)})}}},data:{blockImage:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGMAAABjCAYAAACPO76VAAAAAXNSR0IArs4c6QAAEAZJREFUeAHtXWuIXdUVvnfymDw1plo1SaM2UQpF7UvFRyShFEKpwdIKClailBQbxR8tFsH8KC1EpUJFW6EBC7aliS005lcgrQ1JJChFamwQjYk1NvEZE83LmEym33fmfCfrrrv3edx53Dszd8Ge9dhrr73Xt84+5z7OuVOvdTbVh2F5/cMQc0hCDkeyrSysE9bR9iK1E4Qqc1fxjR0MVcCu4hubr7J9KJKsMmnZ+WJ+MXveGmLAxuw+Vlk/P66y3kpylSfBgKJ5Qv3e5vUq6/CAep2xQjY7R1G/9W1JHkyCZSYsim/7y8ic0/oVrcEDaPUycii+HRfqb9lWJbEqk+TF9X3SxTmP5IS/8cYb888///yvTZ48+bIJEyZc1tPTcyl8Plev12eAs01DO4Z2pL+//wj4gdOnT+/q6+t7/bPPPnv9vffee2nhwoV7YScJTPGYzdope7LjfV9H6AQv1nrQpzYBstpEyGyT0jb5mWeemX3kyJHbAeTvAeoeADxoYhzGY1zGx1yTzZxag9ZErrWSx3JKDhb0dxzlLViJ2WQbCrB48eIpH3300bdPnTr1JyDPI3w46Qjn4XycF0j6wth1au15+XVUMWILVSLkSrChCCtWrJh29OjRH+LIfX040Y/F5rycn+vIKYrNI5ZrRxQktjglECwCzuG9AOFHAOOtGFAjaec6uB6uq0RRYjm3rSCxBakI2g06H/OawNNB79tvv30Nkn9hJMEuOxfXxfVxnel6uW7lwAPL5hfDAG4jR7FFaKF+NyRFuP/++2fiIvoYgDlVFpw2+Z3iOrleQOqLotyUawyLEalGbHItjovVkZTthtdee+1LeKn5UpvAbWlarpfrDhSE+dldEsNkWAsSm9QXQi9TeVRNOXDgwPeBxqGWEGn/oENcP/NAYz7Kra0FqVKI5LTEBD7++OOVwLPTT0tFJT/FPExB9FK4bQUJFSO0I1SIqXh18vOiLEdTP/NBQaaiha4jwiKEE4YMHYUm0OS6RmTXB0w75gqhg2Y4C0KQiyjkI1uwSNjSd5111llPFAUerf2ffPLJPWefffZTWP9pNH5G5RtTC312FbLRNyEe3VUptxDvv//+d1CIx6oGHU3+zI95Ys3EL3RAMh3hRLkUFRXDB5QeWkDPiy+++MXzzjtvDWbmqWss0wTmyXyRZJWCCL/K2HjAOSlb8BqxfPnyWaPtfYSuA61y5su8gUnVi3qwGHmV8n3SbZFUoPqxY8cenjp16j3BWcaw8fjx409MmzbtZ0iR1wNeQ/x1hNn7a4XX6ZMc6Yng/gh4maX7QiT6q6+++hUU4m45jyfOvJk/chY2/rRFOISfoPF6Yg8aI4M1mXiyK3Du7Nm/f/8/J06c+A3NNN44vhv515w5c5Z88MEH2hl+d3An+N3g9eDO8AUK6SpIHZ/d3DGeC8EDj/kTB4gZLqnMblEIR/UlnEd3HimAnyTR8S3ZpFmzZvF8Oe6JOBAPABHEKgVIeAbx8p0hXTadC5PTE6L1YFvefu655z4ZjDxCRrzBrB0+fLg2c+bMGt6IjdCs4Wk+/PDDu3Ha/iN6/emKOin3dJW3M1QEBpFMnjR8I9Yze/bsn7CznYR3wzV8IVQjbzcRD+KCdWQ4pWsSflStnHYPsLxiaKANnMmbNm1agltmFjZEa4OC9wjJrOJtWEI2JfEgLjBkOAXkzN8LthgMkEd2gp4LLrjgtjzn8dqX4hLaHTFIMtxtMaxz5gCjLUIi4+vIGVOmTOFnM0NCeGmYnPfJR5KGY17iQnyQRxNuJjeLb2aOFYMOCmZl2nruu+++peDT2TEUhBcCtYMHD9bIR5KGad7pKT6h3WExbUo1VAxfNQXI+DnnnLO4KdIgDCdPnkxGiw8iVKWhmk+80uAc5xSfDC+4SrajaGsgFcN3aLA4B0mu9/b23tgQpas0IAB8Flm80s4Mv7TPjmFf8B24dZKcBVq/fv0X8KrhInV0eTMCwOdi4oSeDLdmr2aLdkZzz4DFBkvkK6644qsx5679DAIpTk34nfFolnwxOJgUCpLY8C637e8tBpbY2X9TnKI4pqsX3onqi0Fjg4MbxOvFpamty3IQSHESluJ2RJMtVAwNoLMabYmMB1YWyKHL4wikODXhl+IYHMhicIAnb1PQOi5OfNCkSwUIpDhluDl3jy+763ZnBB3oZFv66BYHdykHgRSnBuzgHsM4iWSLodAaIC57wrvFaIAjquTgJFzFsxi+GE0O8KQta5iENwB3qQCBFKcMN7jHsM0i+WKoQwPFMzs+qj4upcvjCKQ4NeGXjvD2xBwrBjs1oIFjkqNpwC7LQcDg1ICfwbVpdF4xrLMC1jAJn7PuUgECDqcMv7xhZYuRxcBddAczpStEEWgFp6rFqH/66ad7oivodmQIpDiV2hEaVLUYNTyfsFuDuzyOQCs4VS4Gnm/rFiNeg6ynFZyqFqN/y5YtO7IZu0IUgRSnpls4owPQUbUYtZUrV+7DxemtvKDjvY/4EKeqOJQthq1wP24Y2151ovHkn+LTgFmZ/POKoWCe13DX+dYywcv6TJrEW1TxgHXKy44brJ/mEx9sPI13+Hj8pMs947FiaIC4BlDvX7Vq1d/xpoY/tjUkhPtTa7ijokY+kjQc8xIX4oM8EqxcPsJTvKGbr4P1WlicBaJMrsZHx9SSB9Fxn9PjuPP6u7C3lfbu3ZvNP3/+/Exul3Do0KG/4cC6F/P3ofGuPHI13gCtxoJQJiXFIdieVDXxYP/OnTv/6ju6eq1mcMnFD1g19dtiNHWmA2hvajfddNM23Py1p90FwEfVyRLE27ke4kFcQngZm19ihjuLkSnGy9uaioHT1Oldu3b91oxpi4hnsmv4irNG3m4iHsQF62jCy63N48vufl0nLKesxmKx8XohnlwzaMM5unf37t1b8BjVXOjjmnAT9b4FCxbciGvYCQCha4SuGSwQbeShYsFc6yfAnoJVS53YlwXDxCfxLNvjPsB41IkD8UDu2hXCiXDkYZrBZXeEjNoV5NoZ2hXi2e7ALfAT8CuY6/EILh+/HZeEZ8H/jaeWbsYntdoR5LFdoSKpaMIsuDPUSa4BnmcBsYD+Z5999kH4cgHjkfqYP3FA8moZPsamvihGRTtDu4PcXjca3nOw75133lmFp3buis40Rjvefffdpy688MJfID3tCu0I6SwMZRYjVCSYE8p2Bh0tqYri7JNsOYMnbcmSJQ/j6PiPDTLWZebLvIVByi0+kgmFZHHaRLQlR7sM2iXUKat5XX7q53Wkjsdu+2fMmLH9uuuu+x5e8/OXysY04Qnbw48++ugd69atO4BEdVByB0gmwJQFfgI4dJHXE8DVKZCpSyZPwE45ZTadppr41q1bv3XDDTfw/Qf7xir1bdu27ceLFi3ahAR1OgpxFUZFEScuthiJLNDZaWXptKmpECqGeFNBXn755dvwfMIvGWQs0o4dOx688sor/4zcQgXQ7hBXQQi4bRaapBgEVJQYpAS4DaQK06bJMo6Frt2zZ8+vAzFGvYl5Mb9Q3rAJI4tPGVwTXGwxQkApeIgLfPZJzjjejf5mrBWE+TCvUL6wWRxCeMkWwjmx5RWDg0WSFVBc4FOXnHEunFsafdyyo5n6mEeLhWDews/LDZj4YthBcpSNXE2AU5fseXLOxJZe99xzz93LVx8KOJo41831M480V38tsHlbPIQVOUl8QBv422ALveIJXchtAPWLs08yeZP89NNPv4l/z7Pxqquu+jq+4vy8DdbJMn7qb+dDDz20/M4773wJ67SgFxXEFkIyU20A3+cu4IrsAtly7irfWFza9ApLcuLH/02xefPmn86dO/cHqQ9YR1Lfvn37/oDfj/oV/t8TP4VVIVQEciur33IVwXKbbFNhCFJZskEl28m93LRYJjZv3rzVa9asuQV33HXk/VdcF9fHdeYUwudqdWFjeSmMYzuDg32f9NDuoK1hF0C3uyTZGcbWg6dB688///wtl19++d14GHEO+tpK+H8Z+1955ZUnr7/++r+cOHGCQApgHVTUJYtbmx3jC0HdkteTPgFsHSX7Punkvglsz1UQXyj51fHh4qQNGzYsw5vEFSjQxZp8pDiA/y9eKf1u2bJlG/Chn76PUCHEQ+Crz3JbBMlMxYPv9SRdARzL3fdL98WgLoBD3BYl1F/H51o9a9euvfbqq6++GT+19018vsV/SDUsxNtp8FnaP/CLzetvvfXW7fh3cQSUAFlgvWwL4vs0XgUQ5/o98F6nT0ICV3qIex/p5L6FgC5jYxz6JfHw2db01atXL8YF/1p8aXMNTmPzQgurYsNp6H/4EuwFXAe2P/DAA5vx2RKfwBJoAjMEchmb4ljO5Xngvd6QApMvopCPbAl4CGC5wKdNchGXr+KoMFxbHT+mNWfp0qVfxm/HXoJ7tS7BLroI37vPwsvl6bgZga0X7wdOoB3Ffa5H8X30IRztb+Eepjdxd9+bGzdu3PnII4/sRyyBQa4CWLkM8BonX473DaZsLsoi+kWJyZehkJ9sAtBygRkqAv28XTbLbTyukTpJ3MtJJ/7YhCVbTlnNAkubABYP2fwYxRLnOih7CtkafPhddhliIAsCx8gWmoQLJuDkJPqo0S5ZnLEpk2ssZTWITTJtecR4JM1hZdoEqpVpU5Pd67KT+6Y5yC3Rr5DKFiMWiJMISO/DJNhHEtfibUHop8KR01c2jSNXg5jFoxwjAaA5rc74sksO8ZBN4zznOjRHbE259irF4EQCxwaV3S+EukDmOOnkbLKFOG0Egtw2qNkaaI8R45Ms17yexwD3do2jnSSdnCQ+oJ35G7Of8UilvISanAvGKJbAo7tkcR351MvIGkdO8tzaKNvEJVtO2TYBTlsZWWM1F3XJqdjA1N9gjClKLtYfs8fGyW455bxmiyI/2Ti/bOQkzwesjX8FguWUrW7BV1/Ipj7LOZuN1Tj7gKb+UF/QpsSCnQXG2Fhrpyxdcqucy9FYuzTFp80DIADVJ70VbmNQJvn5Bqxxu/qD3CYSdChhjMWQ3XIvU481Tm37pFtOOUYCynIVgWMk53HrJ9lyypY0l7WVlgVO6QERx1gca5dM7uWQ7m2cWjYvU7dkQZEs0OknWdzbrC6ZnKR4A9qZvzH7GY8CySZX4FrYnRdLfeIMRll6nixfy71M3ZIFRnKIW1tIZkxrt3NYWT7WVlkWGJUHRgbkxbN9IVk2citzKulepp5HFiTJlluZcaTnyX4+O8b3VdJtkpUGFjjnxfV90sUZWrK4tXmZeogsSCG5yMaY1sfPkdfnfUvpNtlSAyo6FcW3/WVkTm/9ipbjAbN6GTkU344L9bdsq5JYy5NgYNE8oX5v83qV9XgAvc5YIZudo6jf+rYkDybBViYsO1/ML2bPW0sMxJjdxyrr58dV1ltJrvIkkQFV5q7iG5mu8Mi340asAHbSoUjSxmtV7oR1tKUAFrBOAMGux8vDsb62g+6TlP5/7jPxBhXlT4oAAAAASUVORK5CYII=",activeWidth:0,currentValue:0},methods:{initList:function(t){var a,e=t.value,i={};if((e||this.data.currentValue)&&(i.currentValue=e||this.data.currentValue),t&&t.length&&(a=this.data.sliderconfig.width?this.data.sliderconfig.width/(t.length-1):0,i.anchorlist=t),a&&(i.averageDis=a),this.data.averageDis&&e){var s=parseInt(this.data.resetLeft?this.data.resetLeft:0),h=this.data.averageDis*e;i.activeWidth=h,i.blockLeft=h+s,i.anchorlist=this.updateList(e),1===e&&(i.activeWidth=i.activeWidth+10,i.blockLeft=i.blockLeft+10)}this.setData(i)},updateList:function(t){var a=this.data.anchorlist||[];if(a&&a.length)for(var e=0;e<a.length;e++)a[e].selected=e<t||e===t;return a},touchS:function(t){if(1===t.touches.length){var a=t.touches[0].clientX;this.setData({startX:a,blockX:this.data.blockLeft})}},touchM:function(t){if(1===t.touches.length){var a=t.touches[0].clientX,e=this.data.startX-a,i=this.data.resetLeft,s=this.data.sliderconfig.width+i,h=this.data.blockLeft,d=this.data.blockX-e,r=d+Math.abs(this.data.resetLeft),n=this.data.anchorlist,c=0===this.data.moveValue?0:this.data.moveValue||this.data.sliderconfig.value||0,l=this.data.averageDis/2,f=this.data.currentValue||0;e>0?d>i?(f=c-Math.ceil(Math.abs(e)/this.data.averageDis),h=d):(f=0,h=i):e<0&&(d<s?(Math.abs(e)>l&&(f=c+Math.floor(Math.abs(e)/this.data.averageDis)),h=d):h=s),n=this.updateList(f),r<0?r=0:r>this.data.sliderconfig.width&&(r=this.data.sliderconfig.width),this.setData({blockLeft:h,activeWidth:r,anchorlist:n,currentValue:f})}},touchE:function(t){if(1===t.changedTouches.length){var a=t.changedTouches[0].clientX,e=this.data.startX-a,i=this.data.resetLeft,s=this.data.sliderconfig.width+i,h=this.data.blockLeft,d=this.data.blockX-e,r=this.data.averageDis/2,n=0===this.data.moveValue?0:this.data.moveValue||this.data.sliderconfig.value||0,c=this.data.currentValue||0,l=a-Math.abs(this.data.resetLeft);if(e>0)if(d<i)c=0,l=0,h=i;else{if(Math.abs(e)>r){var f=Math.floor(Math.abs(e)/this.data.averageDis);c=Math.abs(e)-f*this.data.averageDis>this.data.averageDis/2?n-f-1:n-f}else c+=1;l=c*this.data.averageDis,h=c*this.data.averageDis+this.data.resetLeft,1===c&&(l+=10,h+=10)}else if(e<0){if(d<s){if(Math.abs(e)<r)h=0===c?this.data.resetLeft:c*this.data.averageDis+this.data.resetLeft;else{var o=Math.floor(Math.abs(e)/this.data.averageDis);c=n+o,Math.abs(e)-o*this.data.averageDis>this.data.averageDis/2&&(c+=1),h=c*this.data.averageDis+this.data.resetLeft}l=c*this.data.averageDis,1===c&&(l+=10,h+=10)}else c=this.data.anchorlist.length-1,h=s;l<0?l=0:l>this.data.sliderconfig.width&&(l=this.data.sliderconfig.width)}var v=this.updateList(c);this.setData({blockLeft:h,moveValue:c,currentValue:c,activeWidth:l,anchorlist:v,id:v[c].id}),this.triggerEvent("change",{value:c})}},clickAnchor:function(t){var a=t.currentTarget.dataset.index,e=this.updateList(a),i=a*this.data.averageDis,s=i+this.data.resetLeft;1===a&&(i+=10,s+=10),this.setData({anchorlist:e,value:a,activeWidth:i,blockLeft:s,currentValue:a,moveValue:a}),this.triggerEvent("change",{value:a})}}}); 
 			}); 	require("packages/search/components/mina-slider/mina-slider.js");
 		__wxRoute = 'packages/search/components/no-result-shop/no-result-shop';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/search/components/no-result-shop/no-result-shop.js';	define("packages/search/components/no-result-shop/no-result-shop.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=Object.assign||function(t){for(var a=1;a<arguments.length;a++){var e=arguments[a];for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&(t[i]=e[i])}return t},a=require("../../../../compatible/lib/sparrow.js"),e="b_vvqiuyyt",i="b_z7flpzv1";Component({properties:{noresultdata:{type:Object,observer:function(i){i&&i.list&&(a.lxmina.moduleView(e,t({},a.lxmina.getLxData(),{query_id:this.data.queryid})),this.setData({title:i.title,list:i.list,hasMore:i.list.length>5}))}},queryid:{type:String,value:""},lxdata:{type:Object,value:{}}},data:{title:"",list:[]},methods:{tapShop:function(){a.lxmina.moduleClick(i,t({},this.data.lxdata,{query_id:this.data.queryid}))},closeMore:function(){this.setData({hasMore:!1})},tapPromo:function(t){var a=t.detail,e=a.cardId,i=a.url,r=a.shopData,s=a.index,l=a.subindex,o=a.liststart;this.triggerEvent("promotap",{shopUuid:e,shopData:r,url:i,subindex:l,index:s,liststart:o})}},ready:function(){this.setData({lxData:this.data.lxdata})}}); 
 			}); 	require("packages/search/components/no-result-shop/no-result-shop.js");
 		__wxRoute = 'packages/search/components/search-banner/search-banner';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/search/components/search-banner/search-banner.js';	define("packages/search/components/search-banner/search-banner.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e,t,a=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var r in a)Object.prototype.hasOwnProperty.call(a,r)&&(e[r]=a[r])}return e},r=require("../../../../compatible/lib/sparrow.js"),i=require("../../../../compatible/config/index.js"),o=require("../../util/history.js").setHistory,n=require("../../../../pages/privacy/lib/const.js").PRIVACY_TYPE_ENUM,d={suggestWordsMCBid:"b_ztsiyl1p",suggestWordsDirectMcBid:"b_dianping_nova_qqy5tp5m_mc",searchPanelMVBid:"b_tw1jj5tn",searchPanelMCBid:"b_6hihj7im"};Component({properties:{keyword:{type:String,value:""},from:{type:String}},data:{searchSuggest:[],currKeyword:"",lxData:{},notLoading:!1},ready:function(){var e=this.data.keyword;e&&(this.setData({currKeyword:e}),this.addSearchQueue(this.data.keyword))},methods:{handleSearch:function(e){var t,a=e.currentTarget.dataset,i=a.type,n=a.from;t="shop"==i?{shopId:a.shopid,shopName:a.shopname,shopAddress:a.address,type:i}:a.keyword&&a.keyword.trim()||"",o(t),this.triggerEvent("handlesearch",{keyword:t});var s=this.data.lxData;s.from=a.from,"list"===n?r.lxmina.moduleClick(d.suggestWordsMCBid,s):"hotword"===n?r.lxmina.moduleClick(d.hotWordsMCBid,s):"shop"===n&&r.lxmina.moduleClick(d.suggestWordsMCBid,s)},handleInput:function(e){var t=e.detail.value;this.setData({currKeyword:t||"",searchSuggest:[]}),this.addSearchQueue(t.trim())},addSearchQueue:function(o){t=o;var s,c,u=(new Date).getTime();r.geo.getCitySync()&&(s=r.geo.getCitySync().cityId),r.geo.getLocationSync()&&(c=r.geo.getLocationSync());var g=function(t){var o={keyword:t};void 0!==s&&(o.cityId=s),c&&c.latitude&&c.longitude&&(o.lat=c.latitude,o.lng=c.longitude),o.noProfile=0,o.guangGaoNoProfile=0;var g="".concat(i.DOMAIN).concat(i.API.SEARCH_SUGGEST);function l(){var i=this;r.request.mina({url:g,data:o}).then((function(o){var n=o&&o.data;if(n&&200==n.code){if(t===i.data.currKeyword){e=u;var s=i.dealSuggestList&&i.dealSuggestList(n.suggestList),c=a({},r.lxmina.getLxData(),{query_id:n.queryId});i.setData({searchSuggest:s,notLoading:!0,lxData:c}),r.lxmina.moduleView(d.searchPanelMVBid,c)}}else i.setData({notLoading:!0})})).catch((function(e){}))}getApp().bridge.getPrivacyStatus({privacyTypes:[n.CONTENT,n.AD],cache:!0}).then((function(e){var t=formatProfile(e),a=t.noProfile,r=t.guangGaoNoProfile;o.noProfile=a,o.guangGaoNoProfile=r,l()})).catch((function(e){l()}))};u-e<1e3?setTimeout((function(){t===o&&g(o)}),1e3+e-u):g(o)},handleConfirm:function(){var e=this.data.currKeyword;e&&o(e),this.addSearchQueue(e.trim()),this.triggerEvent("handleconfirm",{keyword:e})},cancelSearch:function(){this.triggerEvent("cancelsearch")},clearSearch:function(){this.setData({currKeyword:"",keyword:""}),this.triggerEvent("clearsearch")},navURL:function(e){var t=e.currentTarget.dataset,i=t.url,n=t.keyword,s=this.data.from||"";if(n=n||this.data.currKeyword,i&&-1===i.indexOf("dianping://"))if("vote"===s)r.event.trigger("updateSearchList",n),r.navigation.navigateBack();else{o(n);var c={url:i};0===i.indexOf("http")&&(c.type="h5");var u=e.currentTarget.dataset,g=a({},this.data.lxData,{keyword:this.data.currKeyword,title:n,index:u.index});u.direct?r.lxmina.moduleClick(d.suggestWordsDirectMcBid,g):r.lxmina.moduleClick(d.suggestWordsMCBid,g),r.navigation.redirectTo(c)}},dealSuggestList:function(e){return(wx.getStorageSync("keyword_history")||[]).map((function(t){e.map((function(a,r){a.keyword===t&&(e.splice(r,1),a.isInHistory=!0,e.unshift(a))}))})),e},handleTap:function(){r.lxmina.moduleClick(d.searchPanelMCBid,this.data.lxData)}}}); 
 			}); 	require("packages/search/components/search-banner/search-banner.js");
 		__wxRoute = 'packages/search/components/search-category/search-category';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/search/components/search-category/search-category.js';	define("packages/search/components/search-category/search-category.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(t[i]=a[i])}return t},e=require("../../../../compatible/lib/sparrow.js"),a=require("../../../../compatible/config/index.js"),i="dp_search_foodchannel_category",r="b_dianping_nova_d2wouw16_mv",n="b_dianping_nova_d2wouw16_mc";Component({properties:{cityid:{type:Number}},data:{list:[]},ready:function(){var a=wx.getStorageSync(i),n=e.geo.getCitySync()||e.geo.getCityCacheSync(),s=this.data.cityid||n&&n.cityId||2;if(a)try{if((a=JSON.parse(a))&&a.length){var o=a.filter((function(t){return t.cityId===s}));o&&o.length&&o[0].list?(this.getCategory(s),this.setData({list:o[0].list})):this.getCategory(s,!0)}else this.getCategory(s,!0)}catch(t){this.getCategory(s,!0)}else this.getCategory(s,!0);var g=getApp().getUUID(),c=t({},e.lxmina.getLxData(),{city_id:s,openid:g});e.lxmina.moduleView(r,c),this.setData({lxdata:c})},methods:{getCategory:function(i,r){var n=this;e.request.mina({url:"".concat(a.DOMAIN).concat(a.API.SEARCH_CATEGORY),data:{cityId:i}}).then((function(e){var a=e&&e.data;a&&200===a.code&&(n.setStorageList(i,a.list),r&&n.setData(t({},a)))}))},navTo:function(a){var i=a.currentTarget&&a.currentTarget.dataset,r=i.url,s=i.index,o=i.title,g=i.categoryId;r&&(e.lxmina.moduleClick(n,t({},this.data.lxdata,{title:o,index:s,categoryId:g})),e.navigation.navigateTo({url:r}))},setStorageList:function(t,e){var a=wx.getStorageSync(i);if(a){try{a=JSON.parse(a)}catch(t){a=[]}var r=a.filter((function(e){return e.cityId===t}));r&&r.length&&r[0].list?(r[0].list=e,wx.setStorage({key:i,data:JSON.stringify(a)})):10===a.length?(a.shift(),a.push({cityId:t,list:e}),wx.setStorage({key:i,data:JSON.stringify(a)})):(a.push({cityId:t,list:e}),wx.setStorage({key:i,data:JSON.stringify(a)}))}else{var n=[];n.push({cityId:t,list:e}),wx.setStorage({key:i,data:JSON.stringify(n)})}}}}); 
 			}); 	require("packages/search/components/search-category/search-category.js");
 		__wxRoute = 'packages/search/components/search-config/search-config';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/search/components/search-config/search-config.js';	define("packages/search/components/search-config/search-config.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=Object.assign||function(t){for(var a=1;a<arguments.length;a++){var i=arguments[a];for(var e in i)Object.prototype.hasOwnProperty.call(i,e)&&(t[e]=i[e])}return t},a=require("../../../../compatible/lib/sparrow.js"),i=require("../../../../compatible/config/index.js"),e="b_dianping_nova_3o8pcbty_mv",n="b_dianping_nova_3o8pcbty_mc";Component({ready:function(){var t=this;wx.loadFontFace({family:"SearchConfigTTF",source:'url("https://www.dpfile.com/app/app-m-module-img/minalist/searchconfig.ttf")',complete:function(){t.getActivityConfig()}})},methods:{getActivityConfig:function(){var n=this,o=a.geo.getLocationSync()||a.geo.getLocationCacheSync(),c=a.geo.getCitySync()||a.geo.getCityCacheSync()||{},r=getApp().getUUID();a.request.mina({url:"".concat(i.DOMAIN).concat(i.API.SEARCH_CONFIG),data:{cityId:c.cityId,myLat:o&&o.latitude,myLng:o&&o.longitude,uuid:r}}).then((function(i){var o=i&&i.data;if(o&&200===o.code){var g=t({},a.lxmina.getLxData(),{city_id:c.cityId,openid:r});a.lxmina.moduleView(e,g),n.setData(t({},o,{lxdata:g}))}}))},navTo:function(i){var e=i.currentTarget&&i.currentTarget.dataset,o=e.url,c=e.index;o&&(a.lxmina.moduleClick(n,t({},this.data.lxdata,{title:0===c?"秒杀":"拼团"})),a.navigation.navigateTo({url:o}))}}}); 
 			}); 	require("packages/search/components/search-config/search-config.js");
 		__wxRoute = 'packages/search/components/search-find/search-find';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/search/components/search-find/search-find.js';	define("packages/search/components/search-find/search-find.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(t[i]=a[i])}return t},e=require("../../../../compatible/lib/sparrow.js"),a=require("../../../../compatible/lib/owl.js"),i=require("../../util/history.js").setHistory,o=require("../../../../pages/privacy/lib/const.js").PRIVACY_TYPE_ENUM,n=require("../../../../pages/websearch/lib/dataprocessor.js").formatProfile,r="b_nnp16ocq";Component({properties:{changeanother:{type:Boolean,value:!1}},data:{findList:[]},ready:function(){this.fetchList()},methods:{fetchList:function(){var i=Date.now(),r={};e.geo.getCitySync()||e.geo.getCitySync()?r.cityId=e.geo.getCitySync().cityId:e.geo.getLocCitySync()?r.cityId=e.geo.getLocCitySync().cityId:e.geo.getLocCityCacheSync()?r.cityId=e.geo.getLocCityCacheSync().cityId:r.cityId=1;var c=e.geo.getLocationSync()||e.geo.getLocationCacheSync();c.latitude&&c.longitude&&(r.lat=c.latitude,r.lng=c.longitude),r.noProfile=0,r.guangGaoNoProfile=0;function g(){var o=this;e.request.mina({url:"https://m.dianping.com/wxmapi/search/searchfind",data:r}).then((function(n){var r=n&&n.data,c=t({},e.lxmina.getLxData(),{query_id:n&&n.queryId||""});o.setData({findList:r&&r.findList||[],lxData:c},(function(){a.owl.pageSpeed.addPoint({position:2,duration:Date.now()-i},"packages/search/pages/search/search")}))})).catch((function(t){}))}getApp().bridge.getPrivacyStatus({cache:!0,privacyTypes:[o.CONTENT,o.AD]}).then((function(t){var e=n(t),a=e.noProfile,i=e.guangGaoNoProfile;r.noProfile=a,r.guangGaoNoProfile=i,g()})).catch((function(t){g()}))},findTag:function(a){var o=a.currentTarget.dataset.keyword;i(o),this.triggerEvent("findtag",{keyword:o}),e.lxmina.moduleClick(r,t({},this.data.lxData,{keyword:o}))},changeAnother:function(){this.triggerEvent("changeanother")}}}); 
 			}); 	require("packages/search/components/search-find/search-find.js");
 		__wxRoute = 'packages/search/components/search-history/search-history';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/search/components/search-history/search-history.js';	define("packages/search/components/search-history/search-history.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../../../compatible/lib/sparrow.js"),e=require("../../util/history.js").setHistory,i="b_jbi7who9",a="b_u3carcfs";Component({data:{historyList:[]},ready:function(){try{var e=this;wx.getStorage({key:"keyword_history",success:function(t){e.setData({historyList:t.data})}});var a=Object.assign(t.lxmina.getLxData(),{time:(new Date).getTime(),elementid:"search_history"});t.lxmina.moduleView(i,a)}catch(t){}},methods:{historyTag:function(i){var r=i.currentTarget.dataset.keyword,s=Object.assign(t.lxmina.getLxData(),{time:(new Date).getTime(),elementid:"search_history",keyword:r});e(r),this.triggerEvent("historytag",{keyword:r}),t.lxmina.moduleClick(a,s)},deleteHistory:function(){wx.setStorage({key:"keyword_history",data:[]}),this.setData({historyList:[]})}}}); 
 			}); 	require("packages/search/components/search-history/search-history.js");
 		__wxRoute = 'packages/search/components/search-hot/search-hot';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/search/components/search-hot/search-hot.js';	define("packages/search/components/search-hot/search-hot.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var o in a)Object.prototype.hasOwnProperty.call(a,o)&&(t[o]=a[o])}return t},e=require("../../../../compatible/lib/sparrow.js"),a=require("../../../../compatible/lib/owl.js"),o="b_vhpsa9za",i="b_gtzo8cb2";Component({properties:{changeanother:{type:Boolean,value:!1}},data:{hotTitle:{},hotList:[]},ready:function(){this.fetchHot()},methods:{fetchHot:function(){var o=this,c=Date.now(),n={};e.geo.getCitySync()||e.geo.getCitySync()?n.cityId=e.geo.getCitySync().cityId:e.geo.getLocCitySync()?n.cityId=e.geo.getLocCitySync().cityId:e.geo.getLocCityCacheSync()?n.cityId=e.geo.getLocCityCacheSync().cityId:n.cityId=1;var r=e.geo.getLocationSync()||e.geo.getLocationCacheSync();r.latitude&&r.longitude&&(n.mylat=r.latitude,n.mylng=r.longitude);e.request.mina({url:"https://m.dianping.com/wxmapi/search/searchhot",data:n}).then((function(n){var r=n&&n.data,g=t({},e.lxmina.getLxData(),{query_id:n&&n.queryId});o.setData({hotTitle:r&&r.hotTitle||{},hotList:r&&r.hotList||[],lxData:g},(function(){a.owl.pageSpeed.addPoint({position:3,duration:Date.now()-c},"packages/search/pages/search/search"),e.lxmina.moduleView(i,o.data.lxData)}))})).catch((function(t){}))},hotTag:function(a){var i=a.currentTarget.dataset.keyword;this.triggerEvent("hottag",{keyword:i}),e.lxmina.moduleClick(o,t({},this.data.lxData,{keyword:i}))}}}); 
 			}); 	require("packages/search/components/search-hot/search-hot.js");
 		__wxRoute = 'packages/search/components/search/search';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/search/components/search/search.js';	define("packages/search/components/search/search.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../compatible/lib/sparrow.js"),t="b_tw1jj5tn";Component({properties:{keyword:{type:String,value:""},from:{type:String}},ready:function(){this.setData({needHot:"vote"!=this.data.from}),setTimeout((function(){var i=Object.assign(e.lxmina.getLxData(),{time:(new Date).getTime(),elementid:"search_table"});e.lxmina.moduleView(t,i)}),50)},methods:{findTag:function(e){var t=e&&e.detail&&e.detail.keyword||"";this.triggerEvent("findtag",{keyword:t})},historyTag:function(e){var t=e&&e.detail&&e.detail.keyword||"";this.triggerEvent("historytag",{keyword:t})},hotTag:function(e){var t=e&&e.detail&&e.detail.keyword||"";this.triggerEvent("hottag",{keyword:t})},cancelSearch:function(){this.triggerEvent("cancelsearch")},handleSearch:function(e){var t=e&&e.detail&&e.detail.keyword||"";this.triggerEvent("handlesearch",{keyword:t})},handleConfirm:function(e){var t=e&&e.detail&&e.detail.keyword||"";this.triggerEvent("handleconfirm",{keyword:t})}}}); 
 			}); 	require("packages/search/components/search/search.js");
 		__wxRoute = 'packages/search/components/smart-general-bar/smart-general-bar';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/search/components/smart-general-bar/smart-general-bar.js';	define("packages/search/components/smart-general-bar/smart-general-bar.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var a in i)Object.prototype.hasOwnProperty.call(i,a)&&(t[a]=i[a])}return t},e=require("../../../../compatible/lib/sparrow.js"),i="b_rsw6lesy",a="b_3jyyob2x",n="b_jan7zp6w",r="b_y5wkodsy",s="b_5wsmuhhq",o="b_dzb1k31w";Component({properties:{generalbar:{type:Object,value:{},observer:function(t){var a=this;if(t&&t.items&&t.items.length){var r=Object.assign({},e.lxmina.getLxData(),{keyword:t.keyword,query_id:this.data.queryid});t.items.map((function(t){if(1===t.contentType)a.setData({anchorList:t.list,sliderConfig:{width:316,height:4,bkgcolor:"#E1E1E1",startColor:"#FFB76C",endColor:"#FF6633",value:t.currentValue},lxData:r,scrollTop:0},(function(){e.lxmina.moduleView(n,r)}));else if(2===t.contentType)a.setData({choiceSelectors:t.list,lxData:r,scrollTop:0},(function(){e.lxmina.moduleView(i,r)}));else if(3===t.contentType){var o=a.updateTime(t.timeStart,t.timeEnd);a.setData({startTime:t.timeStart,endTime:t.timeEnd,currentTime:o,lxData:r,scrollTop:0},(function(){e.lxmina.moduleView(s,r)}))}}))}}},queryid:{type:String,value:""}},data:{setting:!1,blockConfig:{width:33,height:33},currentTime:[0,0,0]},methods:{triggerShowMore:function(){this.setData({showMore:!this.data.showMore}),this.triggerEvent("blockpage")},triggerSetting:function(){var t=this;if(!this.data.setting){var e=this;wx.createSelectorQuery().in(this).select("#smartId").boundingClientRect((function(t){var i=e.data.scrollTop?e.data.scrollTop:t.top>98?t.top-98:t.top;e.setData({scrollTop:i},(function(){wx.pageScrollTo({scrollTop:i,duration:100})}))})).exec(),this.data.choiceSelectors&&this.data.choiceSelectors.length&&this.setData({customChoice:this.data.choiceSelectors})}setTimeout((function(){t.setData({setting:!t.data.setting})}),0)},changeSlider:function(t){var i=t.detail.value;(i||0===i)&&this.setData({sliderIdx:i}),e.lxmina.moduleClick(r,this.data.lxData)},pickerChange:function(t){var i=t.detail.value,a=this.data.startTime[i[0]].id,n=this.data.endTime[i[2]].id;a&&n&&this.setData({currentTime:i,timeId:"".concat(a,",").concat(n)}),e.lxmina.moduleClick(o,this.data.lxData)},sureChoice:function(){var e=this.data.sliderIdx,i=this.data.anchorList,a=e&&i[e]&&i[e].id,n=this.data.generalBarChoice,r=this.data.timeId,s={};(a||0===a)&&(s.sliderId=a),n&&n.length&&(s.generalBarChoice=n),r&&(s.timeId=r),this.triggerEvent("surechoice",t({},s)),this.triggerSetting()},tapChoice:function(t){var i=t.currentTarget.dataset,n=i.choiceid,r=i.ismulti;if(n){var s=this.dealChoice(this.data.choiceSelectors,n,r),o=this.parseChoice(s);this.setData({generalBarChoice:o,choiceSelectors:s})}e.lxmina.moduleClick(a,this.data.lxData)},tapCate:function(i){var n=i.currentTarget.dataset,r=n.cateid,s=n.ismulti;if(r){var o=this.dealCate(this.data.generalbar.items,r,s),l=this.parseCate(o);this.setData({generalBarChoice:l,generalbar:t({},this.data.generalbar,{items:o})})}e.lxmina.moduleClick(a,this.data.lxData)},dealCate:function(t,e,i){return t&&t.length&&t.map((function(t){t&&t.list&&t.list.length&&t.list.map((function(t){i||t.id!==e&&(t.selected=!1),t.id===e&&(t.selected=!t.selected)}))})),t},parseCate:function(t){var e=[];return t&&t.length&&t.map((function(t){t&&t.list&&t.list.length&&t.list.map((function(t){!0===t.selected&&t.id&&e.push(t.id)}))})),e},dealChoice:function(t,e,i){return t&&t.length&&t.map((function(t){i||t.id!==e&&(t.selected=!1),t.id===e&&(t.selected=!t.selected)})),t},parseChoice:function(t){var e=[];return t&&t.length&&t.map((function(t){!0===t.selected&&t.id&&e.push(t.id)})),e},updateTime:function(t,e){var i=[0,0,0];return t&&t.length&&t.map((function(t,e){t.selected&&(i[0]=e)})),e&&e.length&&e.map((function(t,e){t.selected&&(i[2]=e)})),i},preventScroll:function(){}}}); 
 			}); 	require("packages/search/components/smart-general-bar/smart-general-bar.js");
 		__wxRoute = 'packages/search/components/smart-poi-bar/smart-poi-bar';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/search/components/smart-poi-bar/smart-poi-bar.js';	define("packages/search/components/smart-poi-bar/smart-poi-bar.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var r in a)Object.prototype.hasOwnProperty.call(a,r)&&(t[r]=a[r])}return t},e=require("../../../../compatible/lib/sparrow.js"),a="b_24slqbu0",r="b_cf00i2o2",i="b_3w7qsuke";Component({properties:{poibar:{type:Object,value:{},observer:function(t){if(t){var r=Object.assign(e.lxmina.getLxData(),{keyword:t.keyword,query_id:this.data.queryid});e.lxmina.moduleView(a,r),this.setData({lxData:r})}}},isAndroid:{type:Boolean,value:!1},queryid:{type:String,value:""}},data:{showMore:!1},ready:function(){var t=wx.getSystemInfoSync(),e=t&&t.system&&-1!==t.system.toLowerCase().indexOf("android");this.setData({isAndroid:e})},methods:{triggerShowMore:function(){if(!this.data.showMore){var a=this.data.poibar.current&&this.data.poibar.current.length&&this.data.poibar.current[1]&&this.data.poibar.current[1].text||"";e.lxmina.moduleClick(r,t({},this.data.lxData,{title:a}))}this.setData({showMore:!this.data.showMore}),this.triggerEvent("blockpage")},searchMore:function(t){var a=t.currentTarget.dataset.poiid;this.triggerEvent("tappoi",{poiid:a}),this.setData({showMore:!this.data.showMore}),e.lxmina.moduleClick(i,this.data.lxData)},preventScroll:function(){}}}); 
 			}); 	require("packages/search/components/smart-poi-bar/smart-poi-bar.js");
 		__wxRoute = 'packages/search/pages/search/search';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/search/pages/search/search.js';	define("packages/search/pages/search/search.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../compatible/lib/app_compatible.js");var a=require("../../../../compatible/lib/sparrow.js"),e="c_y3gincb4";Page((0,a.pageBase)(Object.assign({pageName:"search_search"},{data:{keyword:""},onLoad:function(a){this.setData({keyword:a.keyword||"",from:a.from||""})},onShow:function(){var t=a.lxmina.getLxData();a.lxmina.pageView(e,t)},tapTag:function(e){var t=e.detail.keyword;a.event.trigger("updateSearchList",t),t&&"shop"===t.type?a.navigation.redirectTo({url:"/pages/detail/detail?shopUuid=".concat(t.shopUuid||t.shopId)}):t?this.data.from&&"vote"!==this.data.from?a.navigation.redirectTo({url:"/packages/search/pages/searchresultlist/searchresultlist?keyword=".concat(t)}):a.navigation.navigateBack():this.data.from&&"index"===this.data.from?a.navigation.redirectTo({url:"/packages/search/pages/searchresultlist/searchresultlist"}):a.navigation.navigateBack()},cancelSearch:function(){a.navigation.navigateBack()}}))); 
 			}); 	require("packages/search/pages/search/search.js");
 		__wxRoute = 'packages/search/pages/list/list';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/search/pages/list/list.js';	define("packages/search/pages/list/list.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../compatible/lib/app_compatible.js");var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(t[i]=a[i])}return t},e=require("../../../../compatible/lib/owl.js"),a=require("../../../../compatible/lib/sparrow.js"),i=require("../../../../compatible/lib/logan.js"),s=Object.assign,r=require("../../../../compatible/config/index.js"),o=require("../../../../compatible/lib/sparrow.js").url.stringify,n=require("../../../../common/components/midas/midas.outlet.js"),l=require("../../util/common.js"),d=require("../../util/weixin.js"),c="packages/search/pages/list/list",h=getApp(),g={data:{listView:{list:[],firstLoading:!0},globalIndex:0,refetchCount:0},onShareAppMessage:function(){var t=this.data.params,e={categoryId:t.categoryid||t.categoryId,sortId:t.sortid,range:t.range,regionId:t.regionid,cityId:t.cityId,utm_source:"share_wxapp_searchlist"};t.keyword&&(e.keyword=encodeURIComponent(t.keyword));var s=a.lxmina.getSharePath(o("packages/search/pages/list/list",e));return i.log("list page => sharePath: ".concat(JSON.stringify(s))),this.searchLx("mc",{bid:l.lxBid.shareBid}),{title:"大众点评",desc:"查看列表",path:s}},onLoad:function(t){var s=this;try{e.owl.pageSpeed.createFirstContentfulPaint(["list"])}catch(t){e.owl.error.addError("list page => list pageSpeed error: ",t)}i.log("list page => options 参数: ".concat(JSON.stringify(t)));try{l.parseParams(t,h).then((function(a){"wechat_search"===a.source?d.fetchSearchData(t).then((function(t){i.log("list page => 微信搜索商户wxSearchShops: ".concat(JSON.stringify(t))),s.setData({wxSearchShops:t,resetWxData:!0}),s.doFetch(a)})).catch((function(t){i.log("list page => 微信搜索商户出错: ".concat(JSON.stringify(t))),e.owl.error.addError("list page => 微信搜索商户出错: ",t)})):s.doFetch(a)}))}catch(t){e.owl.error.addError("list page => app init: ",t),i.log("list page => app init: ".concat(JSON.stringify(t)))}this.updateSearchList=function(e,a){l.parseParams(t,h).then((function(t){a?t.keyword=a:delete t.keyword,s.doFetch(t,{isReset:!0})}))},a.event.on("updateSearchList",this.updateSearchList)},onUnload:function(){a.event.off("updateSearchList",this.updateSearchList),this.updateSearchList=null},doFetch:function(t,e){if(i.log("list page => doFetch参数: ".concat(JSON.stringify(t))),e&&e.isReset){var a={listView:{list:[],firstLoading:!0,showLoading:!1,isEnd:!0},keyword:t.keyword||"",noResultData:{},poiBar:{},generalBar:{},directInfo:{},showFilter:!1,noResultGuidewords:[],supplyadwords:[],supplyAdLabel:null,supplyView:{list:[]},sourceDTO:{},scrolling:!1,showBorderLine:!1,showGlobal:!1,globalIndex:0,guideList:[]};this.setData(a)}this.fetchList(t)},fetchList:function(s){var o=this,n=this;i.log("list page => fetchList参数: ".concat(JSON.stringify(s)));var d=Date.now(),h="".concat(r.DOMAIN).concat(r.API.SHOP_SEARCH);a.request.mina({url:h,data:s||this.data.params||{}},{cache:"dp_list_".concat(s.categoryId,"_").concat(s.cityId,"_").concat(s.locateCityid,"_").concat(s.lat,"_").concat(s.lng,"_").concat(s.range,"_").concat(s.region,"_").concat(s.start)}).then((function(r){try{var h=Date.now()-d;e.owl.pageSpeed.addPoint({position:3,duration:h},c)}catch(t){e.owl.error.addError("list page => page speed after request: ",t),i.log("list page => page speed after request: ".concat(JSON.stringify(t)))}if(200===r.statusCode){var g=r.data,u=g.code,p=g.data;if(401==u)return getApp().userData.dpAccessToken=null,void getApp().bridge.login().then((function(t){t&&t.token&&n.data.refetchCount<=1&&(n.data.refetchCount++,n.fetchList(s))})).catch((function(t){n.data.refetchCount=0}));if(n.data.refetchCount=0,200==u){var w=o._dealSetData(p,s),f=w.dataState,y=w.shopList;d=Date.now(),o.setData(f,(function(){0===s.start&&f.isAndroid&&wx.pageScrollTo({scrollTop:0}),e.owl.pageSpeed.addFirstContentfulPaint("list"),e.owl.pageSpeed.addPoint({position:5,duration:Date.now()-d},c);try{var t=wx.getStorageSync("dp_list")||[];if("string"==typeof t)wx.removeStorageSync("dp_list");else{var a=!1;t&&t.map((function(t){t.key!==s.categoryid&&t.key!==s.categoryId||(a=!0,t.value=y)})),a||t.push({key:s.categoryid||s.categoryId,value:y}),wx.setStorage({key:"dp_list",data:t})}}catch(t){i.log("set storage list error: ".concat(JSON.stringify(t)))}})),0===(s||o.data.params).start&&o.searchLx("pv",{cid:l.lxBid.pageBid,val_lab:{regionId:s.regionId,category_id:s.categoryId,keyword:s.keyword}});var m=Object.assign(a.lxmina.getLxData(),{time:(new Date).getTime(),elementid:"listview_list"});o.searchLx("mv",{bid:l.lxBid.listViewMVBid,val_lab:t({},m)}),p.noResultGuidewords&&p.list&&p.list.length<4&&o.searchLx("mv",{bid:l.lxBid.tagView,val_lab:t({},m,{time:(new Date).getTime(),elementid:"no_result"})})}else o._setStorageList(s)}else 403===r.statusCode&&e.owl.error.addError("命中反爬",s)})).catch((function(){o._setStorageList(s)}))},_dealSetData:function(i,s){var r,o={},n=Date.now(),d=this.data.listView.list||[];if(l.formatAdInfo(i),i.globalList&&i.globalList.length&&0===this.data.globalIndex?(r=i.globalList||[],o.showGlobal=!0,o.isGlobal=!0,this.list=i.list||[],this.globalList=i.globalList||[]):(o.globalIndex=0,o.showGlobal=!1,o.isGlobal=!1,r=i&&i.list?d.concat(i.list):d),this.data.resetWxData){var h=[];if("true"==s.is_single)h=r;else{var g=this.data.wxSearchShops,u=[];g.map((function(t){u.push({type:1,shopInfo:t})})),h=u.concat(r)}r=l.objUnique(h),this.setData({resetWxData:!1})}if(i.queryId&&(o.queryId=i.queryId),i.searchDirectZone&&i.searchDirectZone.commonList&&(o.directInfo=t({},i.searchDirectZone,{queryId:i.queryId||""})),i.noResultGuidewords&&i.noResultGuidewords.length&&(o.noResultGuidewords=i.noResultGuidewords),"0"==s.start)if(i.selector&&(this.data.listView.firstLoading?(this.selector=i.selector,this.hasMetro=i.hasMetro||!1,this.showMetro=i.showMetro||!1):o.selector=i.selector),i.currentFilter&&(o.currentFilter=i.currentFilter),i.guideList&&i.guideList.length){var p=l.dealGuideList(i.guideList,s.attributes);o.guideList=p.guideList}else delete o.guideList;s.keyword&&(o.keyword=s.keyword.trim(),o.preKeyword=s.keyword.trim()),i.sourceDTO&&(o.sourceDTO=i.sourceDTO),i.smartPOIBar&&(o.poiBar=t({},i.smartPOIBar,{keyword:s.keyword})),i.smartGeneralBar&&(o.generalBar=t({},i.smartGeneralBar,{keyword:s.keyword})),i.noResultData&&i.noResultData.list&&i.noResultData.list.length&&(o.noResultData=i.noResultData),i.supplyList&&i.supplyList.length&&i.supplyadwords&&i.supplyadwords.length&&(o.supplyadwords=i.supplyadwords,o.supplyAdLabel=i.supplyAdLabel||null,o.supplyView={list:i.supplyList});var w=!i.supplyList||0===i.supplyList.length,f=!i.noResultData||i.noResultData&&i.noResultData.list&&0===i.noResultData.list.length;0===r.length&&w&&f?o.listView={listError:{iconType:3}}:o.listView={firstLoading:!1,showLoading:!i.isEnd,list:r||[],isEnd:i.isEnd},i.smartGeneralBar&&!i.searchDirectZone&&(o.showBorderLine=!0),o.params=t({},s,{start:i.nextStartIndex});var y=wx.getSystemInfoSync().system,m=y&&-1!==y.toLowerCase().indexOf("android");m&&(o.isAndroid=!0);var v=0,b=i.guideList&&i.guideList.length||this.data.guideList&&this.data.guideList.length;m&&!b&&(v=i.globalList&&i.globalList.length?0===this.data.globalIndex?"216rpx":"294rpx":"178rpx"),o.marginTop=v;var L=a.lxmina.getLxData();return o.lxData=t({},L,{ad_request_id:i.queryId,is_daodian_ad:0,ad_lx:"",keyword:s.keyword&&s.keyword.trim(),category_id:s.categoryId,region_id:s.regionId,index:"",start:"",query_id:i.queryId,foodSceneid:s.foodSceneid,categoryId:s.categoryId,parentCategoryId:s.parentCategoryId,isGlobal:o.isGlobal&&0===o.globalIndex,cardView:"b_dianping_nova_b_0vhoh9ua_mv",cardClick:"b_0vhoh9ua",promoView:"b_dianping_nova_hbabhdn8_mv",promoClick:"b_dianping_nova_hbabhdn8_mc",custom:{msource:"wxappmain",city_id:L.cityId,shop_id:"",openid:L.openId}}),e.owl.pageSpeed.addPoint({position:4,duration:Date.now()-n},c),{dataState:o,shopList:r}},_setStorageList:function(t){var a=this;l.getStorageList().then((function(e){"string"==typeof e&&(e=JSON.parse(e));var i=e.filter((function(e){return e.key===t.categoryid||e.key===t.categoryId}));i&&i.length&&i[0].value?i[0].value.filter((function(e){return e.shopInfo.cityId==t.cityId})).length?a.setData({listView:{list:i[0].value},params:t}):a.setData({listView:{firstLoading:!1,listError:{iconType:3}},params:t}):a.setData({listView:{firstLoading:!1,listError:{iconType:3}},params:t})})).catch((function(s){e.owl.error.addError("list page => network error: ",JSON.stringify(s)),i.log("list page => netword error: ".concat(JSON.stringify(s))),a.setData({listView:{firstLoading:!1,listError:{iconType:1}},params:t})}))},handleSelected:function(t,e,a){var i=this.data.params;switch(t){case 0:case 4:if("-1"==a){var s=h.getLocation();i.range=e,i.nearby=1,i.lat=s&&s.latitude||"",i.lng=s&&s.longitude||"",delete i.regionId}else i.mallId?i.floor=e:(i.regionId=e,a&&(i.parentRegionId=a),delete i.range,delete i.lng,delete i.lat);break;case 1:i.categoryId=e,i.parentCategoryId=a||0;break;case 2:i.sortId=e}this.searchLx("mc",{bid:l.lxBid.navBid,val_lab:{clickName:e}}),i.start=0,this.handleBlock(),this.doFetch(i,{isReset:!0})},filterList:function(t){var e=t.detail,a=e.activeIndex,i=e.selectorId,s=e.parentId;this.handleSelected(a,i,s)},findShopById:function(t){var a=this.data.supplyList||[],i=this.data.noResultData&&this.data.noResultData.list||[],s=this.data.listView&&this.data.listView.list&&this.data.listView.list.concat(a,i),r=s&&s.filter((function(t){return void 0!==t}));if(r)try{for(var o=0;o<r.length;o++)if(r[o].shopInfo.shopUuid==t||r[o].shopInfo.shop_uuid==t)return r[o]}catch(t){e.owl.error.addError("find shop error: ",t)}},tapShop:function(t){getApp().navigation.forwardTo({url:t.detail.url})},tapPromo:function(t){getApp().navigation.forwardTo({url:t.detail.url})},tagTap:function(e){var i=e.currentTarget.dataset.keyword,s=Object.assign(a.lxmina.getLxData(),{time:(new Date).getTime(),elementid:"no_result",keyword:i});this.searchLx("mc",{bid:l.lxBid.noResultClick,val_lab:t({},s)}),i&&(this.searchLx("mc",{bid:l.lxBid.tagClick,val_lab:{keyword:i}}),a.navigation.redirectTo({url:"/packages/search/pages/searchresultlist/searchresultlist?keyword=".concat(i)}))},onPageScroll:function(){n.triggerScroll()},openDish:function(t){var e=t.detail&&t.detail.shopUuid,i=t.detail&&t.detail.dishId;if(e&&i){var s="".concat(r.DOMAIN,"/shop/").concat(e,"/dish").concat(i,"?msource=wxappmain");s=encodeURIComponent(s),s="/pages/webview/webview?url=".concat(s),this.searchLx("mc",{bid:l.lxBid.dishClick}),a.navigation.navigateTo({url:s})}},moreClick:function(){this.searchLx("mc",{bid:l.lxBid.dishMoreClick})},onPullDownRefresh:function(){var t=this;wx.stopPullDownRefresh();var e=Object.assign({},this.data.params,{start:0});e.lat&&e.lng?a.geo.getLocation().then((function(a){e=Object.assign({},e,{myLat:a.latitude,myLng:a.longitude}),t.doFetch(e,{isReset:!0})})).catch((function(t){i.log("list page => pulldown get location fail: ".concat(JSON.stringify(t)))})):this.doFetch(e,{isReset:!0})},onReachBottom:function(){this.data.listView.isEnd||this.fetchList(this.data.params)},tryAgain:function(){this.doFetch(this.data.params)},onSearchShow:function(){var t="/pages/search/search"+(this.data.keyword?"?keyword=".concat(this.data.keyword):"");a.navigation.navigateTo({url:t}),this.searchLx("mc",{bid:l.lxBid.searchBoxMCBid})},navDirect:function(t){var i=t.detail.url;if(i)try{a.navigation.navigateTo({url:i})}catch(t){e.owl.error.addError("list page => nav direct: ",i)}},sureChoice:function(e){var a=e.detail,i=a.customeChoice,s=a.itemid,r=a.poiid,o=a.sliderId,n=a.generalBarChoice,d=a.timeId,c=t({},this.data.params,{start:0});if(i)0===i.length?delete c.filters:c.filters=i.toString();else if(s){c.attributes=s;var h=l.dealGuideList(this.data.guideList,s,c);c=h.params,this.setData({guideList:h.guideList})}else r&&(c.smartpoiid=r);var g=[];(o||0===o)&&g.push(o.toString()),n&&n.length&&g.push(n.toString()),d&&g.push(d.toString()),g.length&&(c.generalsmartbar=g.join(",")),this.doFetch(c,{isReset:!0})},handleBlock:function(t){var e={};t&&t.detail&&-1===t.detail.activeIndex?e.showFilter=!1:e.showFilter=!this.data.showFilter,t&&t.detail&&t.detail.setSelector&&(e.selector=this.selector,e.hasMetro=this.hasMetro,e.showMetro=this.showMetro),this.setData(e)},switchGlobal:function(e){var a=e.detail.activeIndex,i=this.data.listView;i=t({},i,1===a?{list:this.list}:{list:this.globalList}),this.setData({globalIndex:a,listView:i})},forbidScroll:function(){this.setData({hasMask:!0})},onPopupClose:function(){this.setData({hasMask:!1})},searchLx:function(e,i){var s=t({},this.data.lxData,i.val_lab,{custom:t({},this.data.lxData&&this.data.lxData.custom,i.val_lab&&i.val_lab.custom)});switch(e){case"mv":a.lxmina.moduleView(i.bid,s);break;case"mc":a.lxmina.moduleClick(i.bid,s);break;case"pv":a.lxmina.pageView(i.cid,s)}}};g=s(g),(0,e.page)((0,a.pageBase)(Object.assign({pageName:"search_list"},g))); 
 			}); 	require("packages/search/pages/list/list.js");
 		__wxRoute = 'packages/search/pages/foodchannel/foodchannel';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/search/pages/foodchannel/foodchannel.js';	define("packages/search/pages/foodchannel/foodchannel.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../compatible/lib/app_compatible.js");var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(t[i]=a[i])}return t},e=require("../../../../compatible/lib/owl.js"),a=require("../../../../compatible/lib/sparrow.js"),i=require("../../../../compatible/lib/logan.js"),o=Object.assign,r=require("../../../../compatible/config/index.js"),n=require("../../../../common/components/midas/midas.outlet.js"),s=require("../../util/common.js"),c="listfoodChannel",d="packages/search/pages/foodchannel/foodchannel",l="c_dianping_nova_jifss8it",h="b_dianping_nova_if4cfahs_mc",g={data:{listView:{list:[],firstLoading:!0},refetchCount:0},onLoad:function(t){var a=this;try{e.owl.pageSpeed.createFirstContentfulPaint([c])}catch(t){e.owl.error.addError("".concat(c," page => pageSpeed error: "),t)}try{s.parseParams(Object.assign({limit:10,categoryId:10,filterCategory:[10]},t),getApp()).then((function(t){a.initFetch(t)}))}catch(t){e.owl.error.addError("".concat(c," page => app init error: "),t),i.log("".concat(c," page => app init error: ").concat(JSON.stringify(t)))}},onPageScroll:function(){n.triggerScroll()},initFetch:function(t,e){if(i.log("".concat(c," page => initFetch参数: ").concat(JSON.stringify(t))),e&&e.isReset){var a={listView:{list:[],firstLoading:!0,showLoading:!1,isEnd:!0},keyword:t.keyword||"",scrolling:!1,showBorderLine:!1};this.setData(a)}this.fetchList(t)},fetchList:function(t){var o=this,n=this,s=Date.now(),h="".concat(r.DOMAIN).concat(r.API.SHOP_SEARCH),g="dp_list_".concat(t.categoryId,"_").concat(t.cityId,"_").concat(t.locateCityid,"_").concat(t.lat,"_").concat(t.lng,"_").concat(t.range,"_").concat(t.region,"_").concat(t.start);i.log("".concat(c," page => fetchList参数: ").concat(JSON.stringify(t))),a.request.mina({url:h,data:t||this.data.params||{}},{cache:g}).then((function(r){try{var h=Date.now()-s;e.owl.pageSpeed.addPoint({position:3,duration:h},d)}catch(t){e.owl.error.addError("".concat(c," page => page speed after request: "),t),i.log("".concat(c," page => page speed after request: ").concat(JSON.stringify(t)))}if(200===r.statusCode){var g=r.data,p=g.code,u=g.data;if(401==p)return getApp().userData.dpAccessToken=null,void getApp().bridge.login().then((function(e){e&&e.token&&n.data.refetchCount<=1&&(n.data.refetchCount++,n.fetchList(t))})).catch((function(t){n.data.refetchCount=0}));if(n.data.refetchCount=0,200==p){var f=o._dealSetData(u,t),w=f.dataState,y=f.shopList;s=Date.now(),o.setData(w,(function(){0===t.start&&w.isAndroid&&wx.pageScrollTo({scrollTop:0}),e.owl.pageSpeed.addFirstContentfulPaint(c),e.owl.pageSpeed.addPoint({position:5,duration:Date.now()-s},d);try{var a=wx.getStorageSync(SHOP_LIST)||[];if("string"==typeof a)wx.removeStorageSync(SHOP_LIST);else{var o=!1;a&&a.map((function(e){e.key!==t.categoryid&&e.key!==t.categoryId||(o=!0,e.value=y)})),o||a.push({key:t.categoryid||t.categoryId,value:y}),wx.setStorage({key:SHOP_LIST,data:a})}}catch(t){i.log("set storage foodchannel error: ".concat(JSON.stringify(t)))}})),Object.assign(a.lxmina.getLxData(),{time:(new Date).getTime(),elementid:"listview_list"}),0===(t||o.data.params).start&&o.searchLx("pv",{cid:l,val_lab:{regionId:t.regionId,category_id:t.categoryId,keyword:t.keyword}})}else o._setStorageList(t)}else 403===r.statusCode&&e.owl.error.addError("命中反爬",t)})).catch((function(){o._setStorageList(t)}))},_dealSetData:function(i,o){var r,n={},c=Date.now(),l=this.data.listView.list||[];s.formatAdInfo(i),i&&i.list&&i.list.length&&(r=i&&i.list?l.concat(i.list):l,n.globalIndex=0,n.showGlobal=!1,n.isGlobal=!1),r&&0===r.length?n.listView={listError:{iconType:3}}:n.listView={firstLoading:!1,showLoading:!i.isEnd,list:r||[],isEnd:i.isEnd},i.queryId&&(n.queryId=i.queryId),"0"==o.start&&(i.selector&&(this.data.listView.firstLoading?(this.selector=i.selector,this.hasMetro=i.hasMetro||!1,this.showMetro=i.showMetro||!1):n.selector=i.selector),i.currentFilter&&(n.currentFilter=i.currentFilter)),o.keyword&&(n.keyword=o.keyword.trim(),n.preKeyword=o.keyword.trim()),n.params=t({},o,{start:i.nextStartIndex});var h=wx.getSystemInfoSync().system;h&&-1!==h.toLowerCase().indexOf("android")&&(n.isAndroid=!0);var g=a.lxmina.getLxData();return n.lxData=t({},g,{ad_request_id:i.queryId,is_daodian_ad:0,ad_lx:"",keyword:o.keyword&&o.keyword.trim(),category_id:o.categoryId,region_id:o.regionId,index:"",start:"",query_id:i.queryId,foodSceneid:o.foodSceneid,categoryId:o.categoryId,parentCategoryId:o.parentCategoryId,isGlobal:n.isGlobal&&0===n.globalIndex,cardView:"b_dianping_nova_b_0vhoh9ua_mv",cardClick:"b_0vhoh9ua",promoView:"b_dianping_nova_hbabhdn8_mv",promoClick:"b_dianping_nova_hbabhdn8_mc",custom:{msource:"wxappmain",city_id:g.cityId,shop_id:"",openid:g.openId}}),e.owl.pageSpeed.addPoint({position:4,duration:Date.now()-c},d),{dataState:n,shopList:r}},_setStorageList:function(t){var a=this;s.getStorageList().then((function(e){"string"==typeof e&&(e=JSON.parse(e));var i=e.filter((function(e){return e.key===t.categoryid||e.key===t.categoryId}));i&&i.length&&i[0].value?i[0].value.filter((function(e){return e.shopInfo.cityId==t.cityId})).length?a.setData({listView:{list:i[0].value},params:t}):a.setData({listView:{firstLoading:!1,listError:{iconType:3}},params:t}):a.setData({listView:{firstLoading:!1,listError:{iconType:3}},params:t})})).catch((function(o){e.owl.error.addError("".concat(c," page => network error: "),o),i.log("".concat(c," page => netword error: ").concat(JSON.stringify(o))),a.setData({listView:{firstLoading:!1,listError:{iconType:1}},params:t})}))},onPullDownRefresh:function(){var t=this;wx.stopPullDownRefresh();var e=Object.assign({},this.data.params,{start:0});e.lat&&e.lng?a.geo.getLocation().then((function(a){e=Object.assign({},e,{myLat:a.latitude,myLng:a.longitude}),t.initFetch(e,{isReset:!0})})).catch((function(t){i.log("".concat(c," page => pulldown get location fail: ").concat(JSON.stringify(t)))})):this.initFetch(e,{isReset:!0})},onReachBottom:function(){this.data.listView.isEnd||this.fetchList(this.data.params)},tryAgain:function(){this.initFetch(this.data.params)},onSearchShow:function(){var t="/packages/search/pages/search/search?from=foodchannel"+(this.data.keyword?"&keyword=".concat(this.data.keyword):"");a.navigation.navigateTo({url:t}),this.searchLx("mc",{bid:s.lxBid.searchBoxMCBid})},tapShop:function(t){getApp().navigation.forwardTo({url:t.detail.url})},tapPromo:function(t){getApp().navigation.forwardTo({url:t.detail.url})},sureChoice:function(e){var a=e.detail,i=a.customeChoice,o=a.itemid,r=a.poiid,n=a.sliderId,c=a.generalBarChoice,d=a.timeId,l=t({},this.data.params,{start:0});if(i)0===i.length?delete l.filters:l.filters=i.toString();else if(o){l.attributes=o;var h=s.dealGuideList(this.data.guideList,o,l);l=h.params,this.setData({guideList:h.guideList})}else r&&(l.smartpoiid=r);var g=[];(n||0===n)&&g.push(n.toString()),c&&c.length&&g.push(c.toString()),d&&g.push(d.toString()),g.length&&(l.generalsmartbar=g.join(",")),this.initFetch(l,{isReset:!0})},handleBlock:function(t){var e={};t&&t.detail&&-1===t.detail.activeIndex?e.showFilter=!1:e.showFilter=!this.data.showFilter,t&&t.detail&&t.detail.setSelector&&(e.selector=this.selector,e.hasMetro=this.hasMetro,e.showMetro=this.showMetro),this.setData(e)},filterList:function(t){var e=t.detail,a=e.activeIndex,i=e.selectorId,o=e.parentId;this.handleSelected(a,i,o)},findShopById:function(t){var a=this.data.supplyList||[],i=this.data.listView&&this.data.listView.list&&this.data.listView.list.concat(a),o=i&&i.filter((function(t){return void 0!==t}));if(o)try{for(var r=0;r<o.length;r++)if(o[r].shopInfo.shopUuid==t||o[r].shopInfo.shop_uuid==t)return o[r]}catch(t){e.owl.error.addError("find shop error: ",t)}},handleSelected:function(t,e,a){var i=this.data.params;switch(t){case 0:case 4:if("-1"==a){var o=getApp().getLocation();i.range=e,i.nearby=1,i.lat=o&&o.latitude||"",i.lng=o&&o.longitude||"",delete i.regionId}else i.mallId?i.floor=e:(i.regionId=e,a&&(i.parentRegionId=a),delete i.range,delete i.lng,delete i.lat);break;case 1:i.categoryId=e,i.parentCategoryId=a||0;break;case 2:i.sortId=e}this.searchLx("mc",{bid:h,val_lab:{clickName:e}}),i.start=0,this.handleBlock(),this.initFetch(i,{isReset:!0})},searchLx:function(e,i){var o=t({},this.data.lxData,i.val_lab,{custom:t({},this.data.lxData&&this.data.lxData.custom,i.val_lab&&i.val_lab.custom)});switch(e){case"mv":a.lxmina.moduleView(i.bid,o);break;case"mc":a.lxmina.moduleClick(i.bid,o);break;case"pv":a.lxmina.pageView(i.cid,o)}},onShareAppMessage:function(){return{title:"大众点评美食电影运动旅游门票",imageUrl:"",path:"packages/search/pages/foodchannel/foodchannel?utm_source=share_wxapp_foodchannel"}}};g=o(g),(0,e.page)((0,a.pageBase)(Object.assign({pageName:"search_foodchannel"},g))); 
 			}); 	require("packages/search/pages/foodchannel/foodchannel.js");
 		__wxRoute = 'packages/search/pages/searchresultlist/searchresultlist';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/search/pages/searchresultlist/searchresultlist.js';	define("packages/search/pages/searchresultlist/searchresultlist.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e,t=require("../../../../@babel/runtime/helpers/typeof"),r=require("../../../../framework/class_define/page_base.js"),a=require("../../../../framework/mtdp_bucket/utils/owl_adaptor.js"),o=require("../../../../framework/mtdp_bucket/utils/lx_adaptor.js"),i=require("../../util/common.js"),s=require("../../../../framework/mtdp_bucket/async_data_provider/cityid_provider.js"),n=require("../../../../common/components/midas/midas.outlet.js");r({pageName:"searchresultlist",data:{marginTop:"android"===getApp().runtimeInfo.platform?"216rpx":0,isAndroid:"android"===getApp().runtimeInfo.platform,pageNo:0},onLoad:function(t){var r=this;s.getDataAsync((function(e){}));var n=o.getLxData();i.parseParams(t,getApp()).then((function(e){var t={behaviorType:"pageView",data:{cid:"c_dianping_nova_kxnpj0xg",categoryId:e.categoryId,city_id:n.cityId,msource:"wxappmain",keyword:e.keyword,openid:n.openId}};getApp().env.notify(36001,t)}));try{a.pageSpeed.createFirstContentfulPaint(["list"])}catch(e){a.error.addError("list page => list pageSpeed error: ",e)}this.options=t,this.onSearchShow=function(){var e="/pages/search/search"+(r.data.keyword?"?keyword=".concat(r.data.keyword):"");getApp().env.notify(37001,{identity:"b_dps4vual"}),getApp().navigation.forwardTo({url:e})},e||(e=[,require("./widgets/tab/tab.js"),require("./widgets/poi-list/poi-list.js"),require("./widgets/note-comment-list/note-comment-list.js")]),require("../../../../framework/utils/page_widget.js").onLoad(e,this,t)},onPageScroll:function(){n.triggerScroll()},onReachBottom:function(){getApp().env.notify("__reach_search_bottom__")},onUnload:function(){require("../../../../framework/utils/page_widget.js").onUnload(this)},onShareAppMessage:function(){var e="packages/search/pages/searchresultlist/searchresultlist?";if(this.options&&"object"===t(this.options)){var r=Object.assign({},this.options,{utm_source:"share_wxapp_searchresultlist"});e+=Object.keys(r).map((function(e){return"".concat(e,"=").concat(r[e])})).join("&")}return{title:"大众点评美食电影运动旅游门票",imageUrl:"",path:e}}}); 
 			}); 	require("packages/search/pages/searchresultlist/searchresultlist.js");
 	