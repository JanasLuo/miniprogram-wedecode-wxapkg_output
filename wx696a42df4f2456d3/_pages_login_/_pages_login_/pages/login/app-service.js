/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx22=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx22:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx22 || [];
function gz$gwx22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_1)return __WXML_GLOBAL__.ops_cached.$gwx22_1
__WXML_GLOBAL__.ops_cached.$gwx22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2684']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_1);return __WXML_GLOBAL__.ops_cached.$gwx22_1
}
function gz$gwx22_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_2)return __WXML_GLOBAL__.ops_cached.$gwx22_2
__WXML_GLOBAL__.ops_cached.$gwx22_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_2);return __WXML_GLOBAL__.ops_cached.$gwx22_2
}
function gz$gwx22_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_3)return __WXML_GLOBAL__.ops_cached.$gwx22_3
__WXML_GLOBAL__.ops_cached.$gwx22_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'renderProtocolTip'])
Z([[2,'!'],[[7],[3,'isNotSignPrivacy']]])
Z([[7],[3,'$compid__2026']])
Z([[7],[3,'$taroCompReady']])
Z([3,'p-login-smscode'])
Z([[10],[[7],[3,'anonymousState__temp2']]])
Z(z[0])
Z([[7],[3,'showUnbindWarm']])
Z([[7],[3,'$compid__2027']])
Z([[7],[3,'showConflictModal']])
Z([[10],[[7],[3,'anonymousState__temp3']]])
Z([3,'renderAlipayConflictModal'])
Z([[7],[3,'anonymousState__temp8']])
Z(z[11])
Z([[7],[3,'$compid__2028']])
Z([[7],[3,'$compid__2029']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_3);return __WXML_GLOBAL__.ops_cached.$gwx22_3
}
function gz$gwx22_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_4)return __WXML_GLOBAL__.ops_cached.$gwx22_4
__WXML_GLOBAL__.ops_cached.$gwx22_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_4);return __WXML_GLOBAL__.ops_cached.$gwx22_4
}
function gz$gwx22_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_5)return __WXML_GLOBAL__.ops_cached.$gwx22_5
__WXML_GLOBAL__.ops_cached.$gwx22_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'p-login-phone'])
Z([[2,'==='],[[7],[3,'type']],[1,'phone']])
Z([[7],[3,'$compid__1821']])
Z([[2,'==='],[[7],[3,'type']],[1,'email']])
Z([[7],[3,'$compid__1822']])
Z([[2,'||'],[[2,'==='],[[7],[3,'mode']],[1,'login']],[[2,'==='],[[7],[3,'mode']],[1,'wechat']]])
})(__WXML_GLOBAL__.ops_cached.$gwx22_5);return __WXML_GLOBAL__.ops_cached.$gwx22_5
}
function gz$gwx22_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_6)return __WXML_GLOBAL__.ops_cached.$gwx22_6
__WXML_GLOBAL__.ops_cached.$gwx22_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_6);return __WXML_GLOBAL__.ops_cached.$gwx22_6
}
function gz$gwx22_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_7)return __WXML_GLOBAL__.ops_cached.$gwx22_7
__WXML_GLOBAL__.ops_cached.$gwx22_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2951']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_7);return __WXML_GLOBAL__.ops_cached.$gwx22_7
}
function gz$gwx22_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_8)return __WXML_GLOBAL__.ops_cached.$gwx22_8
__WXML_GLOBAL__.ops_cached.$gwx22_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__1937']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_8);return __WXML_GLOBAL__.ops_cached.$gwx22_8
}
function gz$gwx22_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_9)return __WXML_GLOBAL__.ops_cached.$gwx22_9
__WXML_GLOBAL__.ops_cached.$gwx22_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_9);return __WXML_GLOBAL__.ops_cached.$gwx22_9
}
function gz$gwx22_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_10)return __WXML_GLOBAL__.ops_cached.$gwx22_10
__WXML_GLOBAL__.ops_cached.$gwx22_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_10);return __WXML_GLOBAL__.ops_cached.$gwx22_10
}
function gz$gwx22_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_11)return __WXML_GLOBAL__.ops_cached.$gwx22_11
__WXML_GLOBAL__.ops_cached.$gwx22_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'p-zone-container'])
Z([[7],[3,'$compid__1820']])
Z([[2,'>'],[[6],[[7],[3,'zoneData']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx22_11);return __WXML_GLOBAL__.ops_cached.$gwx22_11
}
__WXML_GLOBAL__.ops_set.$gwx22=z;
__WXML_GLOBAL__.ops_init.$gwx22=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/login/_login/unbind_box.wxml','./pages/login/login_conflict/index.wxml','./pages/login/login_phone_smscode/index.wxml','./pages/login/login_rn/email_input.wxml','./pages/login/login_rn/login_phone.wxml','./pages/login/login_rn/phone_input.wxml','./pages/login/sms_code_modal/index.wxml','./pages/login/ver_code/index.wxml','./pages/login/ver_code/ver_input.wxml','./pages/login/zone_select/zone_list.wxml','./pages/login/zone_select/zone_select_screen.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx22_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_n('service-content')
_rz(z,xC,'compid',1,e,s,gg)
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx22_2()
var fE=_v()
_(r,fE)
if(_oz(z,0,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
d_[x[2]]["renderProtocolTip"]=function(e,s,r,gg){
var z=gz$gwx22_3()
var b=x[2]+':renderProtocolTip'
r.wxVkey=b
gg.f=$gdc(f_["./pages/login/login_phone_smscode/index.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
else{oB.wxVkey=2
var xC=_n('protocol-tip')
_rz(z,xC,'compid',2,e,s,gg)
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
d_[x[2]]["renderAlipayConflictModal"]=function(e,s,r,gg){
var z=gz$gwx22_3()
var b=x[2]+':renderAlipayConflictModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/login/login_phone_smscode/index.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_n('ht-modal')
_rz(z,oB,'compid',14,e,s,gg)
var xC=_n('service-content')
_rz(z,xC,'compid',15,e,s,gg)
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx22_3()
var hG=_v()
_(r,hG)
if(_oz(z,3,e,s,gg)){hG.wxVkey=1
var oH=_n('view')
_rz(z,oH,'class',4,e,s,gg)
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,6,e,s,gg)
var aL=_gd(x[2],lK,e_,d_)
if(aL){
var tM=_1z(z,5,e,s,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[2],1,1648)
var eN=_v()
_(oH,eN)
if(_oz(z,7,e,s,gg)){eN.wxVkey=1
var bO=_n('unbind-box')
_rz(z,bO,'compid',8,e,s,gg)
_(eN,bO)
}
else{eN.wxVkey=2
}
eN.wxXCkey=1
eN.wxXCkey=3
var cI=_v()
_(oH,cI)
if(_oz(z,9,e,s,gg)){cI.wxVkey=1
var oP=_v()
_(cI,oP)
var xQ=_oz(z,11,e,s,gg)
var oR=_gd(x[2],xQ,e_,d_)
if(oR){
var fS=_1z(z,10,e,s,gg) || {}
var cur_globalf=gg.f
oP.wxXCkey=3
oR(fS,fS,oP,gg)
gg.f=cur_globalf
}
else _w(xQ,x[2],1,2218)
}
var cT=_n('t-captcha')
_rz(z,cT,'extraProps',12,e,s,gg)
_(oH,cT)
cI.wxXCkey=1
_(hG,oH)
}
hG.wxXCkey=1
hG.wxXCkey=3
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx22_4()
var oV=_v()
_(r,oV)
if(_oz(z,0,e,s,gg)){oV.wxVkey=1
}
oV.wxXCkey=1
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx22_5()
var oX=_v()
_(r,oX)
if(_oz(z,0,e,s,gg)){oX.wxVkey=1
var lY=_n('view')
_rz(z,lY,'class',1,e,s,gg)
var aZ=_v()
_(lY,aZ)
if(_oz(z,2,e,s,gg)){aZ.wxVkey=1
var b3=_n('phone-input')
_rz(z,b3,'compid',3,e,s,gg)
_(aZ,b3)
}
var t1=_v()
_(lY,t1)
if(_oz(z,4,e,s,gg)){t1.wxVkey=1
var o4=_n('email-input')
_rz(z,o4,'compid',5,e,s,gg)
_(t1,o4)
}
var e2=_v()
_(lY,e2)
if(_oz(z,6,e,s,gg)){e2.wxVkey=1
}
aZ.wxXCkey=1
aZ.wxXCkey=3
t1.wxXCkey=1
t1.wxXCkey=3
e2.wxXCkey=1
_(oX,lY)
}
oX.wxXCkey=1
oX.wxXCkey=3
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx22_6()
var o6=_v()
_(r,o6)
if(_oz(z,0,e,s,gg)){o6.wxVkey=1
}
o6.wxXCkey=1
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx22_7()
var c8=_v()
_(r,c8)
if(_oz(z,0,e,s,gg)){c8.wxVkey=1
var h9=_n('ht-modal')
_rz(z,h9,'compid',1,e,s,gg)
_(c8,h9)
}
c8.wxXCkey=1
c8.wxXCkey=3
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx22_8()
var cAB=_v()
_(r,cAB)
if(_oz(z,0,e,s,gg)){cAB.wxVkey=1
var oBB=_n('ver-input')
_rz(z,oBB,'compid',1,e,s,gg)
_(cAB,oBB)
}
cAB.wxXCkey=1
cAB.wxXCkey=3
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx22_9()
var aDB=_v()
_(r,aDB)
if(_oz(z,0,e,s,gg)){aDB.wxVkey=1
}
aDB.wxXCkey=1
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx22_10()
var eFB=_v()
_(r,eFB)
if(_oz(z,0,e,s,gg)){eFB.wxVkey=1
}
eFB.wxXCkey=1
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx22_11()
var oHB=_v()
_(r,oHB)
if(_oz(z,0,e,s,gg)){oHB.wxVkey=1
var xIB=_n('view')
_rz(z,xIB,'class',1,e,s,gg)
var fKB=_n('zone-list')
_rz(z,fKB,'compid',2,e,s,gg)
_(xIB,fKB)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,3,e,s,gg)){oJB.wxVkey=1
}
oJB.wxXCkey=1
_(oHB,xIB)
}
oHB.wxXCkey=1
oHB.wxXCkey=3
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['pages/login/_login/unbind_box.json'] = {"component":true,"usingComponents":{"service-content":"../../../components/service_content/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/login/_login/unbind_box.wxml'] = [$gwx22, './pages/login/_login/unbind_box.wxml'];else __wxAppCode__['pages/login/_login/unbind_box.wxml'] = $gwx22( './pages/login/_login/unbind_box.wxml' );
		__wxAppCode__['pages/login/login_conflict/index.json'] = {"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/login/login_conflict/index.wxml'] = [$gwx22, './pages/login/login_conflict/index.wxml'];else __wxAppCode__['pages/login/login_conflict/index.wxml'] = $gwx22( './pages/login/login_conflict/index.wxml' );
		__wxAppCode__['pages/login/login_phone_smscode/index.json'] = {"usingComponents":{"protocol-tip":"../../../components/login_modal/protocol_tip","unbind-box":"../_login/unbind_box","ht-modal":"../../../components/modal/modal","service-content":"../../../components/service_content/index","t-captcha":"../../../subPackageComponent/t_captcha/index"},"componentPlaceholder":{"t-captcha":"view"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/login/login_phone_smscode/index.wxml'] = [$gwx22, './pages/login/login_phone_smscode/index.wxml'];else __wxAppCode__['pages/login/login_phone_smscode/index.wxml'] = $gwx22( './pages/login/login_phone_smscode/index.wxml' );
		__wxAppCode__['pages/login/login_rn/email_input.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/login/login_rn/email_input.wxml'] = [$gwx22, './pages/login/login_rn/email_input.wxml'];else __wxAppCode__['pages/login/login_rn/email_input.wxml'] = $gwx22( './pages/login/login_rn/email_input.wxml' );
		__wxAppCode__['pages/login/login_rn/login_phone.json'] = {"usingComponents":{"phone-input":"./phone_input","email-input":"./email_input"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/login/login_rn/login_phone.wxml'] = [$gwx22, './pages/login/login_rn/login_phone.wxml'];else __wxAppCode__['pages/login/login_rn/login_phone.wxml'] = $gwx22( './pages/login/login_rn/login_phone.wxml' );
		__wxAppCode__['pages/login/login_rn/phone_input.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/login/login_rn/phone_input.wxml'] = [$gwx22, './pages/login/login_rn/phone_input.wxml'];else __wxAppCode__['pages/login/login_rn/phone_input.wxml'] = $gwx22( './pages/login/login_rn/phone_input.wxml' );
		__wxAppCode__['pages/login/sms_code_modal/index.json'] = {"component":true,"usingComponents":{"ht-modal":"../../../components/modal/modal"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/login/sms_code_modal/index.wxml'] = [$gwx22, './pages/login/sms_code_modal/index.wxml'];else __wxAppCode__['pages/login/sms_code_modal/index.wxml'] = $gwx22( './pages/login/sms_code_modal/index.wxml' );
		__wxAppCode__['pages/login/ver_code/index.json'] = {"usingComponents":{"ver-input":"./ver_input"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/login/ver_code/index.wxml'] = [$gwx22, './pages/login/ver_code/index.wxml'];else __wxAppCode__['pages/login/ver_code/index.wxml'] = $gwx22( './pages/login/ver_code/index.wxml' );
		__wxAppCode__['pages/login/ver_code/ver_input.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/login/ver_code/ver_input.wxml'] = [$gwx22, './pages/login/ver_code/ver_input.wxml'];else __wxAppCode__['pages/login/ver_code/ver_input.wxml'] = $gwx22( './pages/login/ver_code/ver_input.wxml' );
		__wxAppCode__['pages/login/zone_select/zone_list.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/login/zone_select/zone_list.wxml'] = [$gwx22, './pages/login/zone_select/zone_list.wxml'];else __wxAppCode__['pages/login/zone_select/zone_list.wxml'] = $gwx22( './pages/login/zone_select/zone_list.wxml' );
		__wxAppCode__['pages/login/zone_select/zone_select_screen.json'] = {"usingComponents":{"zone-list":"./zone_list"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/login/zone_select/zone_select_screen.wxml'] = [$gwx22, './pages/login/zone_select/zone_select_screen.wxml'];else __wxAppCode__['pages/login/zone_select/zone_select_screen.wxml'] = $gwx22( './pages/login/zone_select/zone_select_screen.wxml' );
	
	__wxRoute = 'pages/login/_login/unbind_box';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/login/_login/unbind_box.js';	define("pages/login/_login/unbind_box.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[538],{2314:function(t,n,e){e(814)},2315:function(t,n,e){},3819:function(t,n,e){e.r(n),e(2314),n=e(1);var o=e.n(n),s=(n=e(5),e.n(n)),_=(n=e(6),n=e.n(n),e(3)),c=e.n(_),p=(_=e(9),e.n(_)),a=(_=e(7),_=e.n(_),e(15)),r=e(0),i=e.n(r),u=e(20),m=e(137),h=e(4),b=(e(2315),h.c.hosts.cdn);function l(){var t,n;s()(this,l);for(var e=arguments.length,o=Array(e),_=0;_<e;_++)o[_]=arguments[_];return(n=t=c()(this,(n=l.__proto__||Object.getPrototypeOf(l)).call.apply(n,[this].concat(o)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","$compid__2684","cdn"],t.clickButton=function(){t.props.onButton&&t.props.onButton()},t.customComponents=["ServiceContent"],c()(t,n)}h=r.Component,_()(l,h),n()(l,[{key:"_constructor",value:function(t){p()(l.prototype.__proto__||Object.getPrototypeOf(l.prototype),"_constructor",this).call(this,t),this.$$refs=new i.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.$prefix,n=(t=Object(r.genCompid)(t+"$compid__2684"),(t=o()(t,2))[0]),e=(t=t[1],Object(m.a)().center_phone_unbind_text1),s=Object(m.a)().center_phone_unbind_text2,_=Object(m.a)().center_phone_unbind_service;return r.propsManager.set({title:"登录"},t,n),Object.assign(this.__state,{anonymousState__temp:e,anonymousState__temp2:s,anonymousState__temp3:_,$compid__2684:t,cdn:b}),this.__state}}]),h=_=l,_.$$events=["clickButton"],_.$$componentPath="pages/login/_login/unbind_box",n=h,n=Object(a.a)([Object(u.inject)("user"),u.observer],n),Component(e(0).default.createComponent(n))},814:function(t,n,e){t.exports=e.p+"pages/login/_login/unbind_box.wxml"}},[[3819,0,1,2,3]]]); 
 			}); 	require("pages/login/_login/unbind_box.js");
 		__wxRoute = 'pages/login/login_rn/email_input';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/login/login_rn/email_input.js';	define("pages/login/login_rn/email_input.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[541],{2308:function(t,e,n){n(811)},2309:function(t,e,n){},3816:function(t,e,n){n.r(e),n(2308),e=n(1);var o,a=n.n(e),i=(e=n(5),n.n(e)),s=(e=n(6),e=n.n(e),n(3)),l=n.n(s),p=(s=n(9),n.n(s)),r=(s=n(7),s=n.n(s),n(0)),c=n.n(r),_=n(62);function u(){var t,e;i()(this,u);for(var n=arguments.length,o=Array(n),a=0;a<n;a++)o[a]=arguments[a];return(e=t=l()(this,(t=u.__proto__||Object.getPrototypeOf(u)).call.apply(t,[this].concat(o)))).$usedState=["login_placeholder_email","value"],t.customComponents=[],l()(t,e)}n(2309),o=c.a.Component,s()(u,o),e()(u,[{key:"_constructor",value:function(t){p()(u.prototype.__proto__||Object.getPrototypeOf(u.prototype),"_constructor",this).call(this,t),this.$$refs=new c.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.__props.onInput,e=Object(_.a)("login").login_placeholder_email,n=Object(r.useState)(""),o=(n=a()(n,2))[0],i=n[1];return n=Object(r.useCallback)((function(e){i(e=e.detail.value),t&&t(e)}),[t]),this.$AF0=n,Object.assign(this.__state,{login_placeholder_email:e,value:o}),this.__state}},{key:"$AF0",value:function(t){}}]),o=s=u,s.$$events=["$AF0"],s.$$componentPath="pages/login/login_rn/email_input",e=o,Component(n(0).default.createComponent(e))},811:function(t,e,n){t.exports=n.p+"pages/login/login_rn/email_input.wxml"}},[[3816,0,1,2,3]]]); 
 			}); 	require("pages/login/login_rn/email_input.js");
 		__wxRoute = 'pages/login/login_rn/phone_input';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/login/login_rn/phone_input.js';	define("pages/login/login_rn/phone_input.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[543],{2306:function(t,n,o){o(810)},2307:function(t,n,o){},3815:function(t,n,o){o.r(n),o(2306),n=o(1);var e=o.n(n),a=(n=o(5),o.n(n)),c=(n=o(6),n=o.n(n),o(3)),s=o.n(c),p=(c=o(9),o.n(c)),i=(c=o(7),c=o.n(c),o(0)),r=o.n(i),l=o(4),u=o(18),_=o(62),h=(o(2307),l.c.hosts.cdn),f=l.c.routes,g=h+"/img/my/icon_down.png";function d(){var t,n;a()(this,d);for(var o=arguments.length,e=Array(o),c=0;c<o;c++)e[c]=arguments[c];return(n=t=s()(this,(t=d.__proto__||Object.getPrototypeOf(d)).call.apply(t,[this].concat(e)))).$usedState=["ImgDown","login_placeholder_phone","value","code"],t.customComponents=[],s()(t,n)}l=r.a.Component,c()(d,l),n()(d,[{key:"_constructor",value:function(t){p()(d.prototype.__proto__||Object.getPrototypeOf(d.prototype),"_constructor",this).call(this,t),this.$$refs=new r.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=(n=this.__props).onInput,n=n.code,o=Object(_.a)("login").login_placeholder_phone,a=Object(i.useState)(""),c=(a=e()(a,2))[0],s=a[1];return a=Object(i.useCallback)((function(n){s(n=n.detail.value),t&&t(n)}),[t]),this.$AF0=function(){u.b.to(f.zoneSelect)},this.$AF1=a,Object.assign(this.__state,{ImgDown:g,login_placeholder_phone:o,value:c,code:n}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){}}]),c=h=d,h.$$events=["$AF0","$AF1"],h.$$componentPath="pages/login/login_rn/phone_input",(l=c).defaultProps={onChange:function(){},code:"86"},Component(o(0).default.createComponent(l))},810:function(t,n,o){t.exports=o.p+"pages/login/login_rn/phone_input.wxml"}},[[3815,0,1,2,3]]]); 
 			}); 	require("pages/login/login_rn/phone_input.js");
 		__wxRoute = 'pages/login/sms_code_modal/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/login/sms_code_modal/index.js';	define("pages/login/sms_code_modal/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[544],{1838:function(t,e,n){n(571)},1839:function(t,e,n){},3557:function(t,e,n){n.r(e),n(1838),e=n(2);var o,c=n.n(e),s=(e=n(8),n.n(e)),r=(e=n(1),n.n(e)),a=(e=n(5),n.n(e)),u=(e=n(6),e=n.n(e),n(3)),i=n.n(u),p=(u=n(9),n.n(u)),l=(u=n(7),u=n.n(u),n(0)),_=n.n(l),f=n(12),m=n(18),h=n(22),$=n(47),b=n(11);function d(){var t,e;a()(this,d);for(var n=arguments.length,o=Array(n),c=0;c<n;c++)o[c]=arguments[c];return(e=t=i()(this,(t=d.__proto__||Object.getPrototypeOf(d)).call.apply(t,[this].concat(o)))).$usedState=["anonymousState__temp","anonymousState__temp2","$compid__2951","counting","countdownCur"],t.customComponents=["HtModal"],i()(t,e)}n(1839),o=_.a.Component,u()(d,o),e()(d,[{key:"_constructor",value:function(t){p()(d.prototype.__proto__||Object.getPrototypeOf(d.prototype),"_constructor",this).call(this,t),this.$$refs=new _.a.RefsArray}},{key:"_createData",value:function(){var t,e=this,n=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),o=(n=Object(l.genCompid)(n+"$compid__2951"),(n=r()(n,2))[0]),a=(n=n[1],this.__props),u=(_=(_=Object(l.useScope)())?_.dataset:a).visible,i=_.onclose,p=(a=Object(l.useState)(u),a=(_=r()(a,2))[0],_[1]),_=Object(l.useState)(60),d=(_=r()(_,2))[0],y=_[1],v=(_=Object(l.useState)(!1),(_=r()(_,2))[0]),g=_[1],O=(_=Object(l.useState)(""),(_=r()(_,2))[0]),j=_[1],A=Object(l.useRef)(null),x=Object(l.useRef)(60),F=(Object(l.useEffect)((function(){p(u)}),[u]),_=function(t){j(t=t.detail.value)},t=s()(c.a.mark((function t(){var n,o;return c.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(v)return t.abrupt("return");t.next=2;break;case 2:return t.next=4,Object($.e)();case 4:n=(o=t.sent).code,o=o.msg,0===n?(x.current=60,y(60),w()):f.a.showToast({title:o});case 7:case"end":return t.stop()}}),t,e)}))),function(){return t.apply(this,arguments)}),w=function(){g(!0),A.current=setInterval((function(){0<x.current?(x.current=x.current-1,y(x.current)):(x.current=60,g(!1),y(60),A.current&&clearInterval(A.current))}),1e3)},k=function(){p(!1),i&&i()},S=Object(l.internal_inline_style)({display:"flex",flex:1});return this.$AF0=_,this.$AF1=F,this.$AF2=function(){6===O.length&&(j(""),k(),m.b.to(h.a.loginConflict+"?code="+O))},this.$AF3=k,_=Object(b.c)("/img/common/icon-close.png"),l.propsManager.set({gravity:"center",visible:a},n,o),Object.assign(this.__state,{anonymousState__temp:S,anonymousState__temp2:_,$compid__2951:n,counting:v,countdownCur:d}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){}},{key:"$AF2",value:function(t){}},{key:"$AF3",value:function(t){}}]),o=u=d,u.$$events=["$AF0","$AF1","$AF2","$AF3"],u.$$componentPath="pages/login/sms_code_modal/index",e=o,Component(n(0).default.createComponent(e))},571:function(t,e,n){t.exports=n.p+"pages/login/sms_code_modal/index.wxml"}},[[3557,0,1,2,3]]]); 
 			}); 	require("pages/login/sms_code_modal/index.js");
 		__wxRoute = 'pages/login/ver_code/ver_input';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/login/ver_code/ver_input.js';	define("pages/login/ver_code/ver_input.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[546],{2312:function(t,e,n){n(813)},2313:function(t,e,n){},3818:function(t,e,n){n.r(e),n(2312),e=n(5);var o,a=n.n(e),r=(e=n(6),e=n.n(e),n(3)),i=n.n(r),p=(r=n(9),n.n(r)),s=(r=n(7),r=n.n(r),n(0)),u=n.n(s),l=(n(2313),Array(6).fill(void 0));function c(){var t,e;a()(this,c);for(var n=arguments.length,o=Array(n),r=0;r<n;r++)o[r]=arguments[r];return(e=t=i()(this,(t=c.__proto__||Object.getPrototypeOf(c)).call.apply(t,[this].concat(o)))).$usedState=["loopArray988","value","data"],t.customComponents=[],i()(t,e)}o=u.a.Component,r()(c,o),e()(c,[{key:"_constructor",value:function(t){p()(c.prototype.__proto__||Object.getPrototypeOf(c.prototype),"_constructor",this).call(this,t),this.$$refs=new u.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=(e=this.__props).handleChangeInput,e=e.value,n=(this.$AF0=function(e){t&&t(e.detail.value)},l.map((function(t,e){return{$LS__temp2:"item-"+e,$original:(t={$original:Object(s.internal_get_original)(t)}).$original}})));return Object.assign(this.__state,{loopArray988:n,value:e,data:l}),this.__state}},{key:"$AF0",value:function(t){}}]),o=r=c,r.$$events=["$AF0"],r.$$componentPath="pages/login/ver_code/ver_input",(e=o).defaultProps={value:"",handleChangeInput:function(){return null}},Component(n(0).default.createComponent(e))},813:function(t,e,n){t.exports=n.p+"pages/login/ver_code/ver_input.wxml"}},[[3818,0,1,2]]]); 
 			}); 	require("pages/login/ver_code/ver_input.js");
 		__wxRoute = 'pages/login/zone_select/zone_list';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/login/zone_select/zone_list.js';	define("pages/login/zone_select/zone_list.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[547],{2310:function(t,n,e){e(812)},2311:function(t,n,e){},3817:function(t,n,e){e.r(n),e(2310),n=e(5);var o,a=e.n(n),i=(n=e(6),n=e.n(n),e(3)),r=e.n(i),s=(i=e(9),e.n(i)),p=(i=e(7),i=e.n(i),e(0)),_=e.n(p),c=e(19);function l(){var t,n;a()(this,l);for(var e=arguments.length,o=Array(e),i=0;i<e;i++)o[i]=arguments[i];return(n=t=r()(this,(t=l.__proto__||Object.getPrototypeOf(l)).call.apply(t,[this].concat(o)))).$usedState=["anonymousState__temp","loopArray989","index","data"],t.$AF0Map={},t.customComponents=[],r()(t,n)}e(2311),o=_.a.Component,i()(l,o),n()(l,[{key:"_constructor",value:function(t){s()(l.prototype.__proto__||Object.getPrototypeOf(l.prototype),"_constructor",this).call(this,t),this.$$refs=new _.a.RefsArray}},{key:"_createData",value:function(){var t=this,n=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},o=this.__props).index,e=o.onSelect,o=o.data,a=function(t){e&&e(t)},i=Object(p.internal_inline_style)({height:Object(c.d)(114)}),r=(o||[]).map((function(n,e){return{$AC__146:(n={$original:Object(p.internal_get_original)(n)}).$original.data.map((function(n,o){return n={$original:Object(p.internal_get_original)(n)},t.$AF0Map[o=`bjgdz${e}-`+o]=function(){return a(Number(n.$original.code))},{_$indexKey:o,$original:n.$original}})),$original:n.$original}}));return Object.assign(this.__state,{anonymousState__temp:i,loopArray989:r,index:n,data:o}),this.__state}},{key:"$AF0",value:function(t){for(var n,e=arguments.length,o=Array(1<e?e-1:0),a=1;a<e;a++)o[a-1]=arguments[a];return this.$AF0Map[t]&&(n=this.$AF0Map)[t].apply(n,o)}}]),o=i=l,i.$$events=["$AF0"],i.$$componentPath="pages/login/zone_select/zone_list",n=o,Component(e(0).default.createComponent(n))},812:function(t,n,e){t.exports=e.p+"pages/login/zone_select/zone_list.wxml"}},[[3817,0,1,2,3]]]); 
 			}); 	require("pages/login/zone_select/zone_list.js");
 		__wxRoute = 'pages/login/login_rn/login_phone';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/login/login_rn/login_phone.js';	define("pages/login/login_rn/login_phone.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[542],{1512:function(e,t,n){n(400)},1513:function(e,t,n){},3359:function(e,t,n){n.r(t),n(1512),t=n(2);var o=n.n(t),i=(t=n(8),n.n(t)),a=(t=n(1),n.n(t)),c=(t=n(5),n.n(t)),s=(t=n(6),t=n.n(t),n(3)),p=n.n(s),r=(s=n(9),n.n(s)),_=(s=n(7),s=n.n(s),n(0)),l=n.n(_),u=n(13),h=n(4),g=n(18),m=n(94),f=n(12),d=n(62),b=n(10),$=(n(1513),n(29)),y=h.c.hosts.cdn,O=h.c.routes,v=h.c.eventNames,j=y+"/img/my/icon_next.png";function w(){var e,t;c()(this,w);for(var n=arguments.length,o=Array(n),i=0;i<n;i++)o[i]=arguments[i];return(t=e=p()(this,(e=w.__proto__||Object.getPrototypeOf(w)).call.apply(e,[this].concat(o)))).$usedState=["anonymousState__temp","$compid__1821","$compid__1822","type","mode","inputValue","ImgNext","content","loginTip"],e.customComponents=["PhoneInput","EmailInput"],p()(e,t)}h=l.a.Component,s()(w,h),t()(w,[{key:"_constructor",value:function(e){r()(w.prototype.__proto__||Object.getPrototypeOf(w.prototype),"_constructor",this).call(this,e),this.$$refs=new l.a.RefsArray}},{key:"_createData",value:function(){var e,t=this,n=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),c=Object(_.genCompid)(n+"$compid__1821"),s=(c=a()(c,2))[0],p=(c=c[1],n=Object(_.genCompid)(n+"$compid__1822"),(n=a()(n,2))[0]),r=(n=n[1],(E=Object(d.a)("login")).login_phone_content),l=E.login_email_content,h=E.login_switch_phone,y=E.login_switch_email,w=E.login_switch_bind_phone,x=E.login_switch_bind_email,A=E.login_registered_tip,k=E.login_change_phone_title,F=E.login_change_email_title,S=E.login_change_phone_content,C=E.login_change_email_content,I=E.login_bind_phone_title,P=E.login_bind_email_title,T=E.sending_text,E=E.email,N=Object(d.a)("profile").profile_phone,z=(M=Object(_.useRouter)()).params.type,J=M.params.mode,L=M.params.source,M=Object(_.useState)(z),R=(z=a()(M,2))[0],V=z[1],B=(M=Object(_.useState)(J),a()(M,1)[0]),D=(z=Object(_.useState)(r),M=(J=a()(z,2))[0],J[1]),U=(z=Object(_.useState)(y),z=(J=a()(z,2))[0],J[1]),q=(J=Object(_.useState)(""),(J=a()(J,2))[0]),G=J[1],H=(J=Object(_.useState)("86"),(J=a()(J,2))[0]),K=J[1],Q=(J=Object(_.useState)(""),(J=a()(J,2))[1]),W=(J=function(){"login"!==B&&"wechat"!==B||("phone"===R?(V("email"),D(l),U(h)):"email"===R&&(V("phone"),D(r),U(y)))},function(e){G("phone"===R?e.replace(/\s*/g,"").replace(/[^\d]/g,""):e.replace(/\s*/g,""))}),X=(e=i()(o.a.mark((function e(){var n;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(q){e.next=2;break}return e.abrupt("return");case 2:if(n=void 0,f.a.showLoading({title:T+"..."}),"email"===R)return e.next=7,Object(m.m)(q);e.next=10;break;case 7:n=e.sent,e.next=14;break;case 10:if("phone"===R)return e.next=13,Object(m.n)(q,H);e.next=14;break;case 13:n=e.sent;case 14:f.a.hideLoading(),n&&0===n.code?g.b.to(O.verCode+"?type="+R+"&value="+q+"&mode="+B+"&zone="+H+"&source="+L):f.a.showToast({title:n.message,duration:1500,icon:"none"});case 17:case"end":return e.stop()}}),e,t)}))),function(){return e.apply(this,arguments)}),Y=function(){"login"===B?"email"===R?(D(l),U(h)):"phone"===R&&(D(r),U(y)):"change"===B?"email"===R?(Q(F),D(C)):"phone"===R&&(Q(k),D(S)):"wechat"!==B&&"bind"!==B||("email"===R?(Q(P),D(C),U(w)):"phone"===R&&(Q(I),D(S),U(x)))};return Object(_.useEffect)((function(){Y();var e=$.a.on(v.zoneCode,(function(e){return K(""+e),!1}));return function(){e&&e.remove()}}),[Y]),Object(_.useEffect)((function(){u.a.postUserBase({type:"show",eventId:"1.25.1.1"})}),[]),A=b.a.template(A,{loginType:"email"===R?E:N}),this.$AF0=W,this.$AF1=W,this.$AF2=J,this.$AF3=X,"phone"===R&&_.propsManager.set({onInput:this.$AF0,code:H},c,s),"email"===R&&_.propsManager.set({onInput:this.$AF1},n,p),Object.assign(this.__state,{anonymousState__temp:A,$compid__1821:c,$compid__1822:n,type:R,mode:B,inputValue:q,ImgNext:j,content:M,loginTip:z}),this.__state}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){}},{key:"$AF2",value:function(e){}},{key:"$AF3",value:function(e){}}]),s=y=w,y.$$events=["$AF2","$AF3"],y.$$componentPath="pages/login/login_rn/login_phone",h=s,Component(n(0).default.createComponent(h,!0))},400:function(e,t,n){e.exports=n.p+"pages/login/login_rn/login_phone.wxml"}},[[3359,0,1,2,3]]]); 
 			}); 	require("pages/login/login_rn/login_phone.js");
 		__wxRoute = 'pages/login/zone_select/zone_select_screen';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/login/zone_select/zone_select_screen.js';	define("pages/login/zone_select/zone_select_screen.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[548],{1514:function(t,e,n){n(401)},1515:function(t,e,n){},3360:function(t,e,n){n.r(e),n(1514),e=n(2);var o=n.n(e),a=(e=n(8),n.n(e)),r=(e=n(1),n.n(e)),c=(e=n(5),n.n(e)),i=(e=n(6),e=n.n(e),n(3)),s=n.n(i),p=(i=n(9),n.n(i)),l=(i=n(7),i=n.n(i),n(0)),u=n.n(l),_=n(13),f=n(4),h=n(62),$=n(48),g=n(70),m=n(29),y=(n(1515),n(12)),d=f.c.eventNames;function b(){var t,e;c()(this,b);for(var n=arguments.length,o=Array(n),a=0;a<n;a++)o[a]=arguments[a];return(e=t=s()(this,(t=b.__proto__||Object.getPrototypeOf(b)).call.apply(t,[this].concat(o)))).$usedState=["loopArray647","$compid__1820","$AC__103","select_country","zoneData"],t.$AF1Map={},t.customComponents=["ZoneList"],s()(t,e)}f=u.a.Component,i()(b,f),e()(b,[{key:"_constructor",value:function(t){p()(b.prototype.__proto__||Object.getPrototypeOf(b.prototype),"_constructor",this).call(this,t),this.$$refs=new u.a.RefsArray}},{key:"_createData",value:function(){var t=this,e=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),n=(e=Object(l.genCompid)(e+"$compid__1820"),(e=r()(e,2))[0]),c=(e=e[1],Object(l.useState)("p-zone-list-item-aa")),i=(c=r()(c,2))[0],s=c[1],p=(c=Object(l.useState)(0),(c=r()(c,2))[1]),f=(c=Object(h.a)("home")).select_country,b=c.common_error,v=c.common_loading,A=(c=Object(l.useState)([]),(c=r()(c,2))[0]),O=c[1],j=(c=function(t){u.a.zoneCode=""+t,m.a.emit(d.zoneCode,t),u.a.navigateBack()},Object(l.useCallback)(a()(o.a.mark((function e(){var n;return o.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return y.a.showLoading({title:v}),t.next=3,Object(g.a)();case 3:n=t.sent,y.a.hideLoading(),n&&0===n.code?(O(n=n&&n.data||[]),s("p-zone-list-item-"+n[0].category)):y.a.showToast({title:b,icon:"none"});case 6:case"end":return t.stop()}}),e,t)}))),[])),z=(Object(l.useEffect)((function(){Object($.b)(f),j(),_.a.postUserBase({type:"show",eventId:"1.26.1.1"})}),[]),this.$AF0=c,c=0<A.length?A.filter((function(t,e){return 0!==e})):[],0<A.length?A.filter((function(t,e){return 0!==e})).map((function(e,n){e={$original:Object(l.internal_get_original)(e)};var o="bdacz"+n;return t.$AF1Map[o]=function(){s("p-zone-list-item-"+e.$original.category),p(n+1)},{_$indexKey:o,$original:e.$original}})):[]);return l.propsManager.set({index:i,onSelect:this.$AF0,data:A},e,n),Object.assign(this.__state,{loopArray647:z,$compid__1820:e,$AC__103:c,select_country:f,zoneData:A}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){for(var e,n=arguments.length,o=Array(1<n?n-1:0),a=1;a<n;a++)o[a-1]=arguments[a];return this.$AF1Map[t]&&(e=this.$AF1Map)[t].apply(e,o)}}]),f=i=b,i.$$events=["$AF1"],i.$$componentPath="pages/login/zone_select/zone_select_screen",e=f,Component(n(0).default.createComponent(e,!0))},401:function(t,e,n){t.exports=n.p+"pages/login/zone_select/zone_select_screen.wxml"}},[[3360,0,1,2,3]]]); 
 			}); 	require("pages/login/zone_select/zone_select_screen.js");
 		__wxRoute = 'pages/login/ver_code/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/login/ver_code/index.js';	define("pages/login/ver_code/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[545],{1516:function(e,t,n){n(402)},1517:function(e,t,n){},3361:function(e,t,n){n.r(t),n(1516),t=n(16);var a=n.n(t),r=(t=n(2),n.n(t)),o=(t=n(8),n.n(t)),c=(t=n(1),n.n(t)),s=(t=n(5),n.n(t)),i=(t=n(6),t=n.n(t),n(3)),u=n.n(i),p=(i=n(9),n.n(i)),l=(i=n(7),i=n.n(i),n(0)),h=n.n(l),d=n(13),f=n(14),_=n(94),m=n(47),b=n(70),g=n(4),v=n(12),x=n(229),k=n(62),O=n(10),w=(n(1517),n(125)),j=g.c.routes,y=g.c.eventNames,C=[500001,500002,503001];function $(){var e,t;s()(this,$);for(var n=arguments.length,a=Array(n),r=0;r<n;r++)a[r]=arguments[r];return(t=e=u()(this,(e=$.__proto__||Object.getPrototypeOf($)).call.apply(e,[this].concat(a)))).$usedState=["anonymousState__temp","$compid__1937","countDown","login_input_captcha","login_captcha_send_to","routeValue","login_resent_vercode"],e.customComponents=["VerInput"],u()(e,t)}g=h.a.Component,i()($,g),t()($,[{key:"_constructor",value:function(e){p()($.prototype.__proto__||Object.getPrototypeOf($.prototype),"_constructor",this).call(this,e),this.$$refs=new h.a.RefsArray}},{key:"_createData",value:function(){var e,t,n,s,i,u,p=this,g=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),$=(g=Object(l.genCompid)(g+"$compid__1937"),(g=c()(g,2))[0]),E=(g=g[1],this.__props),A=(D=Object(k.a)("login")).login_input_captcha,L=D.login_captcha_send_to,I=D.login_resend_countdown,P=D.landing,T=D.sending_text,D=D.login_resent_vercode,S=Object(l.useRouter)(),B=f.a.setToken,F=f.a.setUser,M=f.a.userInfo,R=f.a.loginHandleCallBack,U=S.params.type,V=S.params.value,z=S.params.mode,H=S.params.zone,J=(S=Object(l.useState)(120),(S=c()(S,2))[0]),N=S[1],q=(S=Object(l.useState)(""),(S=c()(S,2))[0]),G=S[1],K=Object(l.useRef)(null),Q=(Object(l.useEffect)((function(){return K.current=setInterval((function(){0<=J-1?N(J-1):K.current&&clearInterval(K.current)}),1e3),function(){K.current&&clearInterval(K.current)}})),Object(l.useEffect)((function(){d.a.postUserBase({type:"show",eventId:"1.27.1.1"})}),[]),function(){var e="";return"email"===U?e="EMAIL_CODE":"phone"===U&&(e="APP_CODE"),e}),W=function(){var e="A";return"email"===U?e="E":"phone"===U&&(e="A"),e},X=function(e){try{Object(b.n)(f.a.agreements,e).then((function(e){}))}catch(e){}},Y=(e=o()(r.a.mark((function e(t){var n;return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,Object(m.y)(t);case 3:if((n=e.sent)&&0===n.code&&n.data)return e.abrupt("return",n.data);e.next=8;break;case 8:return e.abrupt("return",{});case 9:e.next=14;break;case 11:return e.prev=11,e.t0=e.catch(0),e.abrupt("return",{});case 14:case"end":return e.stop()}}),e,p,[[0,11]])}))),function(t){return e.apply(this,arguments)}),Z=(t=o()(r.a.mark((function e(t){var n,o,c,s,i,u,l,d,f,m;return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(v.a.showLoading({title:P+"..."}),n=Q(),o=Object(w.a)(V),n={channel:W(),loginType:n,phone:"APP_CODE"===n?o:null,email:"EMAIL_CODE"===n?o:null,smsCode:t,zone:H||"",cryptoLevel:2},o={phone:null,email:null},"email"===U?o.email=V:"phone"===U&&(o.phone=V),c=void 0,"login"===z)return e.next=10,Object(_.e)(n);e.next=13;break;case 10:c=e.sent,e.next=18;break;case 13:if("wechat"===z)return e.next=17,Object(_.f)(n);e.next=18;break;case 17:c=e.sent;case 18:if(c&&0===c.code){if(c&&c.data)return s=(m=c.data).guest,u=m.nickName,l=m.avatarUrl,d=m.bindEmail,f=m.bindPhone,B({token:i=m.token,expired_at:m.expired_at}),X(i),e.next=28,Y(i);e.next=31}else e.next=39;break;case 28:m=e.sent,F(Object.assign(M,a()({is_guest:s,name:u,avatar_url:l,bindEmail:d,bindPhone:f},o,m)));case 31:v.a.hideLoading(),x.a.getInstance().events.trigger(y.upLogin,{show:!1}),h.a.navigateBack({delta:2}),R(),e.next=41;break;case 39:G(""),C.includes(c.code)||v.a.showToast({title:c.msg,duration:1500,icon:"none"});case 41:case"end":return e.stop()}}),e,p)}))),function(e){return t.apply(this,arguments)}),ee=(n=o()(r.a.mark((function e(t){var n,o,c,s;return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(v.a.showLoading({title:T+"..."}),n=void 0,o={phone:null,email:null},c=Object(w.a)(V),"phone"!==U)e.next=13;else{if(V)return s=H||"",e.next=9,Object(_.k)(c,t,s);e.next=11}break;case 9:n=e.sent,o.phone=V;case 11:e.next=19;break;case 13:if("email"!==U);else if(V)return e.next=17,Object(_.j)(c,t);e.next=19;break;case 17:n=e.sent,o.email=V;case 19:v.a.hideLoading(),n&&0!==n.code?v.a.showToast({title:n.message,duration:1500,icon:"none"}):n&&0===n.code&&(F(Object.assign(M,a()({},o))),E.navigation.popToTop(),E.navigation.replace(j.my));case 22:case"end":return e.stop()}}),e,p)}))),function(e){return n.apply(this,arguments)}),te=(s=o()(r.a.mark((function e(t){var n,o;return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=Object(w.a)(V),"email"===U)return e.next=4,Object(_.a)({email:n||"",smsCode:t});e.next=8;break;case 4:(o=e.sent)&&0===o.code?F(Object.assign(M,{email:V,bindEmail:!0})):v.a.showToast({title:o.msg,icon:"none"}),e.next=13;break;case 8:if("phone"===U)return e.next=11,Object(m.a)({phone:n||"",smsCode:t,phoneHasError:!1,cryptoLevel:2});e.next=13;break;case 11:(o=e.sent)&&0===o.code?F(a()({},M,{phone:V,bindPhone:!0})):v.a.showToast({title:o.msg,icon:"none"});case 13:case"end":return e.stop()}}),e,p)}))),function(e){return s.apply(this,arguments)}),ne=(i=o()(r.a.mark((function e(t){return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:G(t),6===t.length&&("login"===z?Z(t):"change"===z?ee(t):"wechat"===z?Z(t):"bind"===z&&te(t));case 2:case"end":return e.stop()}}),e,p)}))),S=function(e){return i.apply(this,arguments)},u=o()(r.a.mark((function e(){var t,n;return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t=void 0,n=Object(w.a)(V),v.a.showLoading({title:T+"..."}),"email"===U)return e.next=6,Object(_.m)(n||"");e.next=9;break;case 6:t=e.sent,e.next=13;break;case 9:if("phone"===U)return e.next=12,Object(_.n)(n||"",H||"");e.next=13;break;case 12:t=e.sent;case 13:v.a.hideLoading(),t&&0===t.code?N(120):v.a.showToast({title:t.message,duration:1500,icon:"none"});case 16:case"end":return e.stop()}}),e,p)}))),function(){return u.apply(this,arguments)});return I=0<J?""+O.a.template(I,{second:J}):null,this.$AF0=ne,l.propsManager.set({handleChangeInput:S,value:q},g,$),Object.assign(this.__state,{anonymousState__temp:I,$compid__1937:g,countDown:J,login_input_captcha:A,login_captcha_send_to:L,routeValue:V,login_resent_vercode:D}),this.__state}},{key:"$AF0",value:function(e){}}]),g=i=$,i.$$events=["$AF0"],i.$$componentPath="pages/login/ver_code/index",t=g,Component(n(0).default.createComponent(t,!0))},402:function(e,t,n){e.exports=n.p+"pages/login/ver_code/index.wxml"}},[[3361,0,1,2,3]]]); 
 			}); 	require("pages/login/ver_code/index.js");
 		__wxRoute = 'pages/login/login_phone_smscode/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/login/login_phone_smscode/index.js';	define("pages/login/login_phone_smscode/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[540],{1518:function(e,t,n){n(403)},1519:function(e,t,n){},3363:function(e,t,n){n.r(t),n(1518),t=n(1);var o=n.n(t),a=(t=n(2),n.n(t)),r=(t=n(8),n.n(t)),c=(t=n(5),n.n(t)),s=(t=n(6),t=n.n(t),n(3)),i=n.n(s),p=(s=n(9),n.n(s)),u=(s=n(7),s=n.n(s),n(15)),d=n(0),l=n.n(d),m=n(20),h=n(47),_=n(94),g=n(18),f=n(12),v=n(38),b=n(70),C=n(137),S=n(13),w=n(4),y=(n(1519),n(86)),k=n(145),x=n(125),O=n(11),P=n(44),j=n(29),T=w.c.hosts.cdn,U=w.c.routes,$=[500001,500002,503001];function I(){var e,t,n=this;c()(this,I);for(var o,s=arguments.length,p=Array(s),u=0;u<s;u++)p[u]=arguments[u];return(t=e=i()(this,(t=I.__proto__||Object.getPrototypeOf(I)).call.apply(t,[this].concat(p)))).$usedState=["anonymousState__temp4","anonymousState__temp5","anonymousState__temp6","anonymousState__temp7","anonymousState__temp8","$compid__2027","cdn","countdown","setedCountTime","canSandSms","anonymousState__temp2","havePhone","haveSmsCode","showUnbindWarm","showConflictModal","anonymousState__temp3","title","desc","zone","btnText","userProtocol","privacyProtocol","phone","smsCode","alipayErrMsg","alipayErrCode","isProtocolChecked","showTip","user"],e.config={usingComponents:{"t-captcha":"../../../subPackageComponent/t_captcha"},componentPlaceholder:{"t-captcha":"view"}},e.componentDidShow=function(){e.checkProtocolState(),e.setState({zone:l.a.zoneCode||"86"}),S.a.postUserBase({type:"show",eventId:"1.29.1.1"}),S.a.postUserBase({type:"show",eventId:"8.162.3.1"})},e.checkProtocolState=function(){var t=e.$router.params.checked;e.setState({isProtocolChecked:!!Number(void 0===t?0:t)})},e.inputPhone=function(t){e.setState((t=t.detail.value)&&0<t.length?{canSandSms:!0,havePhone:!0,phone:t}:{canSandSms:!1,havePhone:!1}),e.phone=t},e.inputSmscode=function(t){(e.smsCode=t=t.detail.value)&&0<t.length?e.setState({haveSmsCode:!0,smsCode:t}):e.setState({haveSmsCode:!1})},e.phoneLogin=r()(a.a.mark((function t(){var o,r,c,s,i,p,u,d,m,g,b,w,O,P,j,T,I,E,A,M,z,L;return a.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(o=(i=e.state).phone,r=i.smsCode,i=i.isProtocolChecked,(s=((s=e.props.user)||{}).isNotSignPrivacy)&&!i)return e.setState({showTip:!0}),t.abrupt("return");t.next=6;break;case 6:if(e.loginLock)return t.abrupt("return");t.next=8;break;case 8:if(e.loginLock=!0,c=Object(x.a)(o),S.a.postUserBase({type:"click",eventId:"8.162.3.2"}),t.prev=11,f.a.showLoading({title:Object(C.a)("common").common_loading}),p=void 0===(p=(s=e.$router.params).card_code)?"":p,u=void 0===(u=s.openid)?"":u,(d=void 0===(i=s.activate_ticket)?"":i)&&p&&u)return d={activateTicket:encodeURIComponent(decodeURIComponent(d||"")),cardCode:encodeURIComponent(decodeURIComponent(p||"")),openid:encodeURIComponent(decodeURIComponent(u||"")),phone:c,smsCode:r,cryptoLevel:2},t.next=19,Object(h.D)(d);t.next=23;break;case 19:return d=(p=t.sent).message,0===(u=p.code)?(l.a.showToast({title:"开卡成功，已加入微信卡包",icon:"none"}),p.data.token&&(m=(E=p.data).token,g=E.expired_at,b=E.guest,P=void 0===(P=E.avatarUrl)?"":P,T=void 0===(T=E.nickName)?"":T,I=E.bindEmail,E=E.bindPhone,z=(O=e.props.user).userInfo,A=O.setUser,w=O.setToken,O=O.updateGuest,z=Object.assign(z||{},{is_guest:b,avatar_url:P,name:T,bindEmail:I,bindPhone:E}),A(z),w({token:m,expired_at:g}),O(b)),l.a.reLaunch({url:U.home,success:function(){l.a.setStorageSync("imgGiftURL","no_picture")}})):l.a.showToast({title:d,icon:"none"}),t.abrupt("return");case 23:return P=e.state.zone,j=y.c.getSource(y.a.wxAdClickId),T={channel:"A",phone:c,smsCode:r,loginType:"APP_CODE",zone:P,cryptoLevel:2},t.next=28,Object(_.f)(T);case 28:if(I=t.sent,f.a.hideLoading(),setTimeout((function(){return e.loginLock=!1}),300),A=(E=I||{}).code,z=E.data,L=E.msg,0===(M=void 0===A?-1:A)&&z)return e.updateUserData(z),z.guest||k.a.guestAfterLoginMergeCart(),j&&S.a.postUserBase({type:"click",eventId:"8.162.2.4",data:{wx_ad_click_id:j,wx_ad_action_type:"REGISTER"}}),S.a.postUserBase({type:"show",eventId:"8.312.1.1"}),t.abrupt("return");t.next=38;break;case 38:if(505115===M)return e.showConflictModal(),t.abrupt("return");t.next=41;break;case 41:if(505126===M)return f.a.showModal({title:L,content:"",confirmText:"重新输入",confirmColor:"#DEB07F",onConfirmPress:function(){e.interval&&clearInterval(e.interval),e.setState({phone:"",smsCode:"",havePhone:!1,haveSmsCode:!1,canSandSms:!1,countdown:0})}}),t.abrupt("return");t.next=44;break;case 44:if(505113===M)return e.showUnbindWarm(),t.abrupt("return");t.next=47;break;case 47:$.includes(M)||f.a.showToast({title:L||Object(C.a)("common").common_reload_failed,icon:"none"}),t.next=55;break;case 50:t.prev=50,t.t0=t.catch(11),f.a.showToast({title:Object(C.a)("common").common_reload_failed,icon:"none"}),v.a.pointScriptError({page:"pages/login/login_phone_smscode/index",error:t.t0}),e.loginLock=!1;case 55:case"end":return t.stop()}}),t,n,[[11,50]])}))),e.showConflictModal=function(){S.a.postUserBase({type:"show",eventId:"8.162.3.3"}),f.a.showModal({title:"手机号"+e.state.phone+"已绑定在另一个喜茶GO账户",content:"",cancelText:"换手机号",confirmText:"查看详情",confirmColor:"#DEB07F",onCancelPress:function(){S.a.postUserBase({type:"click",eventId:"8.162.3.4"}),e.interval&&clearInterval(e.interval),e.setState({phone:"",smsCode:"",havePhone:!1,haveSmsCode:!1,canSandSms:!1,countdown:0})},onConfirmPress:function(){g.b.to(U.loginConflict),S.a.postUserBase({type:"click",eventId:"8.162.3.5"})}})},e.updateUserData=function(t){var n=t.guest,o=t.avatarUrl,a=t.nickName,r=(i=e.props.user).userInfo,c=i.setUser,s=i.setToken,i=i.updateGuest,p={token:p=t.token,expired_at:t.expired_at};c(Object.assign(r,{avatar_url:void 0===o?"":o,name:void 0===a?"":a,bindEmail:t.bindEmail,bindPhone:t.bindPhone,user_main_id:t.userMainId})),s(p),i(n),e.isGuest(n)},e.isGuest=function(t){t?f.a.showToast({title:Object(C.a)("common").common_reload_failed,icon:"none"}):((0,e.props.user.loginHandleCallBack)(),l.a.navigateBack())},e.showGraphCaptcha=function(){j.a.emit("tcaptchaShow",null)},e.handlerVerify=function(t){var n=t.detail.ticket;n&&e.getSmsCode(n)},e.handlerError=function(e){},e.getSmsCode=(o=r()(a.a.mark((function t(o){var r,c,s,i,p,u;return a.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(t.prev=0,s=(r=e.state).countdown,i=r.canSandSms,r=r.phone,c=Object(x.a)(r),0<s||!i)return t.abrupt("return");t.next=5;break;case 5:if(r){t.next=8;break}return f.a.showToast({title:Object(C.a)().login_placeholder_phone,icon:"none"}),t.abrupt("return");case 8:return f.a.showLoading({title:Object(C.a)("common").loading_text}),i={phone:c,zone:s=e.state.zone,phoneHasError:!0,cryptoLevel:2,captchaLevel:2},o&&(i.ticket=o),t.next=15,Object(h.t)(i);case 15:if(u=t.sent,f.a.hideLoading(),p=(u=u||{}).code,u=void 0===(u=u.msg)?"":u,0===(p=void 0===p?-1:p))return f.a.showToast({title:Object(C.a)("common").common_send_success,icon:"none"}),e.setCountDown(60),e.startCountDown(),t.abrupt("return");t.next=23;break;case 23:if(4005021===p)return e.showGraphCaptcha(),t.abrupt("return");t.next=26;break;case 26:f.a.showToast({title:u,icon:"none"}),t.next=33;break;case 29:t.prev=29,t.t0=t.catch(0),f.a.showToast({title:Object(C.a)("common").common_reload_failed,icon:"none"}),v.a.pointScriptError({page:"pages/login/login_phone_smscode/index",error:t.t0});case 33:case"end":return t.stop()}}),t,n,[[0,29]])}))),function(e){return o.apply(this,arguments)}),e.setCountDown=function(t){0<t&&(e.setState({countdown:t}),e.setedCountTime=t)},e.startCountDown=function(){e.interval=setInterval((function(){var t=e.state.countdown;0<t?e.setState({countdown:t-1}):e.interval&&clearInterval(e.interval)}),1e3)},e.getAgreements=r()(a.a.mark((function t(){var o,r,c,s;return a.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,r=(o=e.props.user).lang,o=o.setAgreements,t.next=5,Object(b.e)(r);case 5:return(r=t.sent)&&r.code&&0===r.code&&r.data&&(o(s=r.data),c=s.find((function(e){return 0===e.type})),s=s.find((function(e){return 1===e.type})),e.setState({userProtocol:c,privacyProtocol:s})),t.abrupt("return");case 10:t.prev=10,t.t0=t.catch(0),v.a.pointScriptError({page:"pages/login/login_phone_smscode/index",error:t.t0});case 13:case"end":return t.stop()}}),t,n,[[0,10]])}))),e.gotoZoneSelect=function(){Object(g.g)(U.zoneSelect)},e.closeUnbindWarm=function(){e.setState({showUnbindWarm:!1})},e.showUnbindWarm=function(){e.setState({showUnbindWarm:!0})},e.gotoRoute=function(e){Object(g.g)(e)},e.customComponents=["ProtocolTip","UnbindBox","HtModal","ServiceContent"],i()(e,t)}w=l.a.Component,s()(I,w),t()(I,[{key:"_constructor",value:function(e){p()(I.prototype.__proto__||Object.getPrototypeOf(I.prototype),"_constructor",this).call(this,e),this.loginLock=!1,this.state={countdown:0,canSandSms:!1,zone:"86",havePhone:!1,haveSmsCode:!1,showUnbindWarm:!1,userProtocol:void 0,privacyProtocol:void 0,phone:"",smsCode:"",showConflictModal:!1,alipayErrMsg:"",alipayErrCode:"",isProtocolChecked:!1,showTip:!1},this.$$refs=new l.a.RefsArray}},{key:"_createProtocolTipData",value:function(e){var t=this;return function(){var n,a=Object(d.genCompid)(e+"$compid__2026"),r=(a=o()(a,2))[0],c=(a=a[1],(s=t.state).isProtocolChecked),s=s.showTip;if(!(n=((n=t.props.user)||{}).isNotSignPrivacy))return null;t.$AF0=function(e){e&&t.setState({showTip:!1}),t.setState({isProtocolChecked:e})};var i={checkIconSrc:{unCheck:Object(O.c)("img/new_member/v3/login/icon_protocol_uncheck.png"),checked:Object(O.c)("img/new_member/v3/login/icon_protocol_checked.png")},containerStyle:{marginBottom:P.b.rpx2pxWithUnit(32),marginTop:0}};return d.propsManager.set({isCheck:c,onCheck:t.$AF0,styleConfig:i,showTipToast:s},a,r),{anonymousState__temp:i,$compid__2026:a,isNotSignPrivacy:n}}}},{key:"_createData",value:function(){var e=this,t=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),n=this.setedCountTime,a=Object(d.genCompid)(t+"$compid__2027"),r=(a=o()(a,2))[0],c=(a=a[1],(s=this.__state).showUnbindWarm),s=s.showConflictModal,i=(p=this.$router.params).encryptPhone,p=!!(p.activate_ticket&&p.card_code&&p.openid)&&!0,u=(l=Object(C.a)("login")).login_change_bind_phone,l=(u=p?u:l.login_phone_title_new,i=p?""+l.login_phone_content+i+l.login_phone_tip_change_after:l.login_phone_tip_new,p?Object(C.a)("common").common_confirm:Object(C.a)("userCenter").center_phone_login_button),m=(p=this._createProtocolTipData(t+"bdiezzzzzz")(),s=s?this._createAlipayConflictModalData(t+"bdifzzzzzz")():null,t=Object(d.internal_inline_style)(this.__props.user&&"en-US"===this.__props.user.lang?{fontFamily:"Neutra Text"}:{}),Object(C.a)("userCenter").center_phone_login_input1),h=Object(C.a)("userCenter").center_phone_login_input2,_=(this.$AF1=function(){return e.getSmsCode()},Object(C.a)("userCenter").center_phone_login_sms),g={handlerVerify:function(t){return e.handlerVerify(t)},handlerError:function(t){return e.handlerError(t)}};return c&&d.propsManager.set({onButton:this.closeUnbindWarm},a,r),Object.assign(this.__state,{anonymousState__temp4:t,anonymousState__temp5:m,anonymousState__temp6:h,anonymousState__temp7:_,anonymousState__temp8:g,$compid__2027:a,cdn:T,setedCountTime:n,anonymousState__temp2:p,anonymousState__temp3:s,title:u,desc:i,btnText:l}),this.__state}},{key:"_createAlipayConflictModalData",value:function(e){var t=this;return function(){var n=Object(d.genCompid)(e+"$compid__2028"),a=(n=o()(n,2))[0],r=(n=n[1],Object(d.genCompid)(e+"$compid__2029")),c=(r=o()(r,2))[0],s=(r=r[1],(l=t.state).showConflictModal),i=l.alipayErrMsg,p=void 0,u=505140===(l=l.alipayErrCode)?(p="您要登录的喜茶GO账号已绑定其他支付宝账号","01"):505141===l?(p="当前支付宝账号已绑定其他喜茶账号","02"):(p="您要登录的喜茶GO账号已绑定其他支付宝账号","03"),l=function(){t.setState({showConflictModal:!1})};return t.$AF2=l,t.$AF3=l,l=Object(d.internal_inline_style)({color:"#3d88ec"}),d.propsManager.set({visible:s},n,a),d.propsManager.set({onCallBack:t.$AF3},r,c),{anonymousState__temp9:l,$compid__2028:n,$compid__2029:r,cdn:T,imgNumber:u,text:p,alipayErrMsg:i}}}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){}},{key:"$AF2",value:function(e){}},{key:"$AF3",value:function(e){}}]),w=s=I,s.$$events=["gotoZoneSelect","inputPhone","inputSmscode","$AF1","phoneLogin","$AF2"],s.$$componentPath="pages/login/login_phone_smscode/index",t=w,t=Object(u.a)([Object(m.inject)("user"),m.observer],t),Component(n(0).default.createComponent(t,!0))},403:function(e,t,n){e.exports=n.p+"pages/login/login_phone_smscode/index.wxml"}},[[3363,0,1,2,3]]]); 
 			}); 	require("pages/login/login_phone_smscode/index.js");
 		__wxRoute = 'pages/login/login_conflict/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/login/login_conflict/index.js';	define("pages/login/login_conflict/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[539],{1520:function(t,e,n){n(404)},1521:function(t,e,n){},3364:function(t,e,n){n.r(e),n(1520),e=n(2);var a=n.n(e),o=(e=n(8),n.n(e)),s=(e=n(5),n.n(e)),r=(e=n(6),e=n.n(e),n(3)),i=n.n(r),c=(r=n(9),n.n(r)),u=(r=n(7),r=n.n(r),n(15)),p=n(0),l=n.n(p),d=n(20),f=n(94),h=n(12),g=n(13),m=n(4);function v(){var t,e,n=this;s()(this,v);for(var r=arguments.length,c=Array(r),u=0;u<r;u++)c[u]=arguments[u];return(e=t=i()(this,(e=v.__proto__||Object.getPrototypeOf(v)).call.apply(e,[this].concat(c)))).$usedState=["anonymousState__temp","avatar","phone","name","user"],t.componentDidShow=function(){t.setState({}),g.a.postUserBase({type:"show",eventId:"8.162.3.6"})},t.componentDidMount=function(){t.fetchData()},t.fetchData=o()(a.a.mark((function e(){var o,s,r,i,c;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return o=t.$router.params.code,e.next=3,Object(f.d)(o||"");case 3:s=(o=e.sent).data,0===(i=o.code)&&(s=void 0===(s=(i=s||{}).avatarUrl)?"":s,r=void 0===(r=i.name)?"":r,c=10<(i=void 0===(i=i.phone)?"":i).length?i.substr(0,3)+"****"+i.substr(7):i,t.setState({name:r,phone:c,avatar:s}));case 6:case"end":return e.stop()}}),e,n)}))),t.login=function(){h.a.showModal({title:"是否确定登录该账号？登录后，当前未登录期间的订单记录将清空并无法找回",content:"",confirmText:"确定登录",confirmColor:"#DEB07F",onConfirmPress:function(){t.loginAction()}}),g.a.postUserBase({type:"click",eventId:"8.162.3.7"})},t.loginAction=o()(a.a.mark((function e(){var o,s,r;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Object(f.l)();case 2:o=(r=e.sent).code,s=r.data,r=r.msg,0===o?(t.updateUserData(s),g.a.postUserBase({type:"click",eventId:"8.162.3.9"})):505123===o||505124===o?(h.a.showToast({title:"账号出现异常，请重新登录"}),setTimeout((function(){l.a.navigateBack({delta:2})}),2e3)):(h.a.showToast({title:r}),l.a.navigateBack({delta:2}));case 5:case"end":return e.stop()}}),e,n)}))),t.updateUserData=function(e){var n,a=e.guest,o=e.avatarUrl,s=e.nickName,r=t.props.user,i=r.userInfo,c=r.setToken,u=r.updateGuest,p=r.loginHandleCallBack,d=r.cacheLoginPage,f={token:f=e.token,expired_at:e.expired_at};i=((n=r.setUser)(Object.assign(i,{avatar_url:void 0===o?"":o,name:void 0===s?"":s,bindEmail:e.bindEmail,bindPhone:e.bindPhone})),c(f),u(a),p&&p(),n=l.a.getCurrentPages()).findIndex((function(t){return d.includes(t.route)})),o=n.length-1-i,r.cacheLoginPage="",l.a.navigateBack({delta:-1!==i?o:3}),setTimeout((function(){h.a.showToast({title:"登录成功"})}),500)},t.registerNew=function(){h.a.showModal({title:"确定要注册一个新账号吗? 注册成功后，你的手机号将会绑定在新账号上，当前未登录期间的订单记录将为你保存在新账号中",content:"",confirmText:"立即注册",confirmColor:"#DEB07F",onConfirmPress:function(){t.registerAction()}}),g.a.postUserBase({type:"click",eventId:"8.162.3.8"})},t.registerAction=o()(a.a.mark((function e(){var o,s,r;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Object(f.i)();case 2:o=(r=e.sent).code,s=r.data,r=r.msg,0===o?(t.updateUserData(s),h.a.showToast({title:"登录成功"}),g.a.postUserBase({type:"click",eventId:"8.162.3.9"})):505123===o||505124===o?(h.a.showToast({title:"账号出现异常，请重新登录"}),setTimeout((function(){l.a.navigateBack({delta:2})}),2e3)):(h.a.showToast({title:r}),l.a.navigateBack({delta:2}));case 5:case"end":return e.stop()}}),e,n)}))),t.customComponents=[],i()(t,e)}n(1521),m=l.a.Component,r()(v,m),e()(v,[{key:"_constructor",value:function(t){c()(v.prototype.__proto__||Object.getPrototypeOf(v.prototype),"_constructor",this).call(this,t),this.state={name:"",phone:"",avatar:""},this.$$refs=new l.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.__state;return t=Object(p.internal_inline_style)({marginTop:"22px"}),Object.assign(this.__state,{anonymousState__temp:t}),this.__state}}]),m=r=v,r.$$events=["login","registerNew"],r.$$componentPath="pages/login/login_conflict/index",e=m,e=Object(u.a)([Object(d.inject)("user"),d.observer],e),Component(n(0).default.createComponent(e,!0))},404:function(t,e,n){t.exports=n.p+"pages/login/login_conflict/index.wxml"}},[[3364,0,1,2,3]]]); 
 			}); 	require("pages/login/login_conflict/index.js");
 	