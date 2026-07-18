/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx18=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx18:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx18 || [];
function gz$gwx18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_1)return __WXML_GLOBAL__.ops_cached.$gwx18_1
__WXML_GLOBAL__.ops_cached.$gwx18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'navbarData']],[3,'showCapsule']])
Z([3,'navbar-action-wrap navbar-action-group row item-center'])
Z([a,[3,'top:'],[[7],[3,'navTop']],[3,'px;'],[[2,'?:'],[[6],[[7],[3,'navbarData']],[3,'showBackIcon']],[1,'padding: 8rpx 20rpx;'],[1,'padding:  10rpx;']]])
Z([[6],[[7],[3,'navbarData']],[3,'showBackIcon']])
Z([[6],[[7],[3,'navbarData']],[3,'showHomeIcon']])
})(__WXML_GLOBAL__.ops_cached.$gwx18_1);return __WXML_GLOBAL__.ops_cached.$gwx18_1
}
function gz$gwx18_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_2)return __WXML_GLOBAL__.ops_cached.$gwx18_2
__WXML_GLOBAL__.ops_cached.$gwx18_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'navbarData']])
Z([3,'panel'])
Z([[2,'&&'],[[7],[3,'assistanceRecordList']],[[2,'=='],[[6],[[7],[3,'assistanceRecordList']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[7],[3,'assistanceRecordList']],[[2,'>'],[[6],[[7],[3,'assistanceRecordList']],[3,'length']],[1,0]]])
Z([[2,'=='],[[6],[[7],[3,'gameConfig']],[3,'status']],[1,'started']])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx18_2);return __WXML_GLOBAL__.ops_cached.$gwx18_2
}
function gz$gwx18_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_3)return __WXML_GLOBAL__.ops_cached.$gwx18_3
__WXML_GLOBAL__.ops_cached.$gwx18_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'obj']])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx18_3);return __WXML_GLOBAL__.ops_cached.$gwx18_3
}
function gz$gwx18_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_4)return __WXML_GLOBAL__.ops_cached.$gwx18_4
__WXML_GLOBAL__.ops_cached.$gwx18_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'nvabarData']])
Z([[2,'&&'],[[7],[3,'myprizeList']],[[2,'>'],[[6],[[7],[3,'myprizeList']],[3,'length']],[1,0]]])
Z([[7],[3,'myprizeList']])
Z([3,'index'])
Z([3,'card'])
Z([[2,'||'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'awardType']],[1,'Coupon']],[[2,'=='],[[6],[[7],[3,'item']],[3,'sourceName']],[1,'summer_game']]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'awardType']],[1,'Coupon']],[[2,'!=='],[[6],[[7],[3,'item']],[3,'sourceName']],[1,'summer_game']]])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'awardType']],[1,'Coupon']])
Z([3,'van-toast'])
Z([3,'closeExchangePop'])
Z([3,'popup-panel'])
Z([3,'height: 636rpx'])
Z([1,400])
Z([3,'bottom'])
Z([[7],[3,'showExchangePop']])
Z([3,'bindAddressPicker'])
Z([3,'cell'])
Z([[2,'&&'],[[7],[3,'crruntobj']],[[2,'=='],[[6],[[7],[3,'crruntobj']],[3,'btnName']],[1,'立即领取']]])
})(__WXML_GLOBAL__.ops_cached.$gwx18_4);return __WXML_GLOBAL__.ops_cached.$gwx18_4
}
function gz$gwx18_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_5)return __WXML_GLOBAL__.ops_cached.$gwx18_5
__WXML_GLOBAL__.ops_cached.$gwx18_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'nvabarData']])
Z([[7],[3,'posterImgUrl']])
Z(z[1])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx18_5);return __WXML_GLOBAL__.ops_cached.$gwx18_5
}
function gz$gwx18_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_6)return __WXML_GLOBAL__.ops_cached.$gwx18_6
__WXML_GLOBAL__.ops_cached.$gwx18_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'navbarData']])
Z([3,'runWeekData-panel'])
Z([[2,'=='],[[7],[3,'rankingType']],[1,'all']])
Z([3,'ranking_panel'])
Z([3,'panel_top'])
Z([[2,'=='],[[6],[[7],[3,'rankingData']],[3,'rankStatus']],[1,'started']])
Z([[2,'=='],[[6],[[7],[3,'rankingData']],[3,'rankStatus']],[1,'end']])
Z([[2,'=='],[[6],[[7],[3,'rankingData']],[3,'rankStatus']],[1,'opened']])
Z([3,'index'])
Z([3,'data'])
Z([[6],[[7],[3,'rankingData']],[3,'rankingInfos']])
Z(z[8])
Z([[2,'!'],[[6],[[7],[3,'data']],[3,'oneself']]])
Z([[6],[[7],[3,'data']],[3,'oneself']])
Z([[6],[[7],[3,'rankingData']],[3,'myRanking']])
Z([3,'my_ranking_content_cell'])
Z([[6],[[7],[3,'rankingData']],[3,'accountException']])
Z([[6],[[7],[3,'rankingData']],[3,'weeklyRankingWin']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'rankingData']],[3,'accountException']]],[[2,'!'],[[6],[[7],[3,'rankingData']],[3,'weeklyRankingWin']]]])
Z([[2,'!'],[[6],[[7],[3,'rankingData']],[3,'myRanking']]])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[18])
Z([[6],[[7],[3,'rankingData']],[3,'internalStaff']])
Z([[2,'!=='],[[6],[[6],[[7],[3,'rankingData']],[3,'myRanking']],[3,'total']],[1,'-']])
Z(z[5])
Z(z[7])
Z([[2,'=='],[[7],[3,'rankingType']],[1,'week']])
Z([3,'width:686rpx'])
Z([3,'ScrollLower'])
Z([3,'week_ranking'])
Z([1,true])
Z([[7],[3,'currentWeekObj']])
Z([3,'week_ranking_panel'])
Z(z[8])
Z(z[9])
Z([[6],[[7],[3,'currentWeekObj']],[3,'rankingInfos']])
Z(z[8])
Z(z[12])
Z(z[13])
Z([[6],[[7],[3,'currentWeekObj']],[3,'myRanking']])
Z(z[15])
Z([[6],[[7],[3,'currentWeekObj']],[3,'accountException']])
Z([[6],[[7],[3,'currentWeekObj']],[3,'weeklyRankingWin']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'currentWeekObj']],[3,'accountException']]],[[2,'!'],[[6],[[7],[3,'currentWeekObj']],[3,'weeklyRankingWin']]]])
Z([[2,'!'],[[6],[[7],[3,'currentWeekObj']],[3,'myRanking']]])
Z(z[15])
Z(z[43])
Z(z[44])
Z(z[45])
Z([[7],[3,'WeekList']])
Z(z[8])
Z(z[34])
Z(z[8])
Z(z[9])
Z([[6],[[7],[3,'item']],[3,'rankingInfos']])
Z(z[8])
Z(z[12])
Z(z[13])
Z([[6],[[7],[3,'item']],[3,'myRanking']])
Z(z[15])
Z([[6],[[7],[3,'item']],[3,'accountException']])
Z([[6],[[7],[3,'item']],[3,'weeklyRankingWin']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'accountException']]],[[2,'!'],[[6],[[7],[3,'item']],[3,'weeklyRankingWin']]]])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'myRanking']]])
Z(z[15])
Z(z[62])
Z(z[63])
Z(z[64])
Z([[6],[[7],[3,'item']],[3,'internalStaff']])
Z([[2,'!=='],[[6],[[6],[[7],[3,'item']],[3,'myRanking']],[3,'total']],[1,'-']])
Z(z[5])
Z(z[7])
Z([[7],[3,'showWarningPop']])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx18_6);return __WXML_GLOBAL__.ops_cached.$gwx18_6
}
function gz$gwx18_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_7)return __WXML_GLOBAL__.ops_cached.$gwx18_7
__WXML_GLOBAL__.ops_cached.$gwx18_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'navbarData']])
})(__WXML_GLOBAL__.ops_cached.$gwx18_7);return __WXML_GLOBAL__.ops_cached.$gwx18_7
}
function gz$gwx18_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_8)return __WXML_GLOBAL__.ops_cached.$gwx18_8
__WXML_GLOBAL__.ops_cached.$gwx18_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'obj']],[3,'redeemVisible']])
Z([[7],[3,'navbarData']])
Z([3,'hideExchange'])
Z([3,'exchange_pop'])
Z([[7],[3,'exchangepop']])
Z([3,'onClickHide'])
Z([3,'scorePop'])
Z([[7],[3,'show']])
Z([[6],[[7],[3,'resultObj']],[3,'surpriseReward']])
Z([3,'hidePrizeDetail'])
Z([3,'prize_info_Pop'])
Z([[7],[3,'showPrizeDetail']])
Z([[7],[3,'assistancePopStatus']])
Z([3,'closeRankingPop'])
Z([3,'rankingPop'])
Z([[2,'==='],[[7],[3,'showRankingPop']],[1,'show']])
Z([[2,'?:'],[[2,'=='],[[7],[3,'rulePopStatus']],[1,'open']],[1,true],[1,false]])
Z([[2,'?:'],[[2,'=='],[[7],[3,'guidancePop']],[1,'open']],[1,true],[1,false]])
Z([3,'pop-mask'])
Z([[2,'=='],[[7],[3,'guidanceNum']],[1,'tip1']])
Z(z[19])
Z([[2,'=='],[[7],[3,'guidanceNum']],[1,'tip2']])
Z(z[21])
Z([[2,'?:'],[[2,'=='],[[7],[3,'abnormalPopStatus']],[1,'open']],[1,true],[1,false]])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx18_8);return __WXML_GLOBAL__.ops_cached.$gwx18_8
}
function gz$gwx18_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_9)return __WXML_GLOBAL__.ops_cached.$gwx18_9
__WXML_GLOBAL__.ops_cached.$gwx18_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'reLoad'])
Z([3,'width:300rpx'])
Z([3,'info'])
})(__WXML_GLOBAL__.ops_cached.$gwx18_9);return __WXML_GLOBAL__.ops_cached.$gwx18_9
}
__WXML_GLOBAL__.ops_set.$gwx18=z;
__WXML_GLOBAL__.ops_init.$gwx18=true;
var nv_require=function(){var nnm={"p_./packages/school-days/utils/utils.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./packages/school-days/pages/game/assistanceRecord.wxml']={};
f_['./packages/school-days/pages/game/assistanceRecord.wxml']['filter'] =f_['./packages/school-days/utils/utils.wxs'] || nv_require("p_./packages/school-days/utils/utils.wxs");
f_['./packages/school-days/pages/game/assistanceRecord.wxml']['filter']();

f_['./packages/school-days/pages/game/myprize.wxml']={};
f_['./packages/school-days/pages/game/myprize.wxml']['filter'] =f_['./packages/school-days/utils/utils.wxs'] || nv_require("p_./packages/school-days/utils/utils.wxs");
f_['./packages/school-days/pages/game/myprize.wxml']['filter']();

f_['./packages/school-days/pages/game/rankingList.wxml']={};
f_['./packages/school-days/pages/game/rankingList.wxml']['filter'] =f_['./packages/school-days/utils/utils.wxs'] || nv_require("p_./packages/school-days/utils/utils.wxs");
f_['./packages/school-days/pages/game/rankingList.wxml']['filter']();

f_['./packages/school-days/pages/index/index.wxml']={};
f_['./packages/school-days/pages/index/index.wxml']['filter'] =f_['./packages/school-days/utils/utils.wxs'] || nv_require("p_./packages/school-days/utils/utils.wxs");
f_['./packages/school-days/pages/index/index.wxml']['filter']();

f_['./packages/school-days/utils/utils.wxs'] = nv_require("p_./packages/school-days/utils/utils.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_formatNumber = (function (nv_n){nv_n = nv_n.nv_toString();return(nv_n[(1)] ? nv_n:'0' + nv_n)});var nv_regYear = nv_getRegExp("(y+)","i");var nv_dateFormat = (function (nv_timestamp,nv_format){if (nv_timestamp == undefined){return('')};if (!nv_format){nv_format = "yyyy-MM-dd hh:mm:ss"};nv_timestamp = nv_parseInt(nv_timestamp);var nv_realDate = nv_getDate(nv_timestamp);function nv_timeFormat(nv_num){return(nv_num < 10 ? '0' + nv_num:nv_num)};var nv_date = [["M+",nv_timeFormat(nv_realDate.nv_getMonth() + 1)],["d+",nv_timeFormat(nv_realDate.nv_getDate())],["h+",nv_timeFormat(nv_realDate.nv_getHours())],["m+",nv_timeFormat(nv_realDate.nv_getMinutes())],["s+",nv_timeFormat(nv_realDate.nv_getSeconds())],["q+",Math.nv_floor((nv_realDate.nv_getMonth() + 3) / 3)],["S+",nv_realDate.nv_getMilliseconds()]];var nv_reg1 = nv_regYear.nv_exec(nv_format);if (nv_reg1){nv_format = nv_format.nv_replace(nv_reg1[(1)],(nv_realDate.nv_getFullYear() + '').nv_substring(4 - nv_reg1[(1)].nv_length))};for(var nv_i = 0;nv_i < nv_date.nv_length;nv_i++){var nv_k = nv_date[((nt_3=(nv_i),null==nt_3?undefined:'number'=== typeof nt_3?nt_3:"nv_"+nt_3))][(0)];var nv_v = nv_date[((nt_4=(nv_i),null==nt_4?undefined:'number'=== typeof nt_4?nt_4:"nv_"+nt_4))][(1)];var nv_reg2 = nv_getRegExp("(" + nv_k + ")").nv_exec(nv_format);if (nv_reg2){nv_format = nv_format.nv_replace(nv_reg2[(1)],nv_reg2[(1)].nv_length == 1 ? nv_v:("00" + nv_v).nv_substring(("" + nv_v).nv_length))}};return(nv_format.nv_slice(0,11))});var nv_dateFormat2 = (function (nv_timestamp,nv_format){if (!nv_format){nv_format = "yyyy.MM.dd hh:mm:ss"};nv_timestamp = nv_parseInt(nv_timestamp);var nv_realDate = nv_getDate(nv_timestamp);function nv_timeFormat(nv_num){return(nv_num < 10 ? '0' + nv_num:nv_num)};var nv_date = [["M+",nv_timeFormat(nv_realDate.nv_getMonth() + 1)],["d+",nv_timeFormat(nv_realDate.nv_getDate())],["h+",nv_timeFormat(nv_realDate.nv_getHours())],["m+",nv_timeFormat(nv_realDate.nv_getMinutes())],["s+",nv_timeFormat(nv_realDate.nv_getSeconds())],["q+",Math.nv_floor((nv_realDate.nv_getMonth() + 3) / 3)],["S+",nv_realDate.nv_getMilliseconds()]];var nv_reg1 = nv_regYear.nv_exec(nv_format);if (nv_reg1){nv_format = nv_format.nv_replace(nv_reg1[(1)],(nv_realDate.nv_getFullYear() + '').nv_substring(4 - nv_reg1[(1)].nv_length))};for(var nv_i = 0;nv_i < nv_date.nv_length;nv_i++){var nv_k = nv_date[((nt_9=(nv_i),null==nt_9?undefined:'number'=== typeof nt_9?nt_9:"nv_"+nt_9))][(0)];var nv_v = nv_date[((nt_10=(nv_i),null==nt_10?undefined:'number'=== typeof nt_10?nt_10:"nv_"+nt_10))][(1)];var nv_reg2 = nv_getRegExp("(" + nv_k + ")").nv_exec(nv_format);if (nv_reg2){nv_format = nv_format.nv_replace(nv_reg2[(1)],nv_reg2[(1)].nv_length == 1 ? nv_v:("00" + nv_v).nv_substring(("" + nv_v).nv_length))}};return(nv_format.nv_slice(0,11))});var nv_formatTimeTwo = (function (nv_timestamp,nv_format){if (!nv_format){nv_format = "yyyy-MM-dd hh:mm:ss"};nv_timestamp = nv_parseInt(nv_timestamp);var nv_realDate = nv_getDate(nv_timestamp);function nv_timeFormat(nv_num){return(nv_num < 10 ? '0' + nv_num:nv_num)};var nv_date = [["M+",nv_timeFormat(nv_realDate.nv_getMonth() + 1)],["d+",nv_timeFormat(nv_realDate.nv_getDate())],["h+",nv_timeFormat(nv_realDate.nv_getHours())],["m+",nv_timeFormat(nv_realDate.nv_getMinutes())],["s+",nv_timeFormat(nv_realDate.nv_getSeconds())],["q+",Math.nv_floor((nv_realDate.nv_getMonth() + 3) / 3)],["S+",nv_realDate.nv_getMilliseconds()]];var nv_reg1 = nv_regYear.nv_exec(nv_format);if (nv_reg1){nv_format = nv_format.nv_replace(nv_reg1[(1)],(nv_realDate.nv_getFullYear() + '').nv_substring(4 - nv_reg1[(1)].nv_length))};for(var nv_i = 0;nv_i < nv_date.nv_length;nv_i++){var nv_k = nv_date[((nt_15=(nv_i),null==nt_15?undefined:'number'=== typeof nt_15?nt_15:"nv_"+nt_15))][(0)];var nv_v = nv_date[((nt_16=(nv_i),null==nt_16?undefined:'number'=== typeof nt_16?nt_16:"nv_"+nt_16))][(1)];var nv_reg2 = nv_getRegExp("(" + nv_k + ")").nv_exec(nv_format);if (nv_reg2){nv_format = nv_format.nv_replace(nv_reg2[(1)],nv_reg2[(1)].nv_length == 1 ? nv_v:("00" + nv_v).nv_substring(("" + nv_v).nv_length))}};return(nv_format.nv_slice(0,16))});var nv_forhour = (function (nv_time){if (nv_time == 0){return(0)} else {nv_time = (nv_time / (1000 * 3600)).nv_toFixed(2);return(nv_time)}});var nv_nofixed = (function (nv_n){return(Number)(nv_n).nv_toFixed(0)});var nv_fixed = (function (nv_n){return(Number)(nv_n).nv_toFixed(2)});var nv_fixeddanwe = (function (nv_item){if (nv_item){return(Math.nv_floor(nv_item))} else {return(0)}});var nv_onefixed = (function (nv_n){if (nv_n == 0){return(0)} else {return(Number)(nv_n).nv_toFixed(1)}});var nv_slicess = (function (nv_n){var nv_m = nv_n.nv_slice(5,7) + '月';var nv_a = nv_n.nv_slice(8,10) + '日';var nv_b = nv_n.nv_slice(10,16);var nv_t = nv_m + nv_a + nv_b;return(nv_t)});var nv_addzero = (function (nv_n){if (nv_parseFloat(nv_n) < 10){return('0' + nv_parseFloat(nv_n))} else {return(nv_parseFloat(nv_n))}});var nv_secTotime = (function (nv_s){var nv_t;if (nv_s > -1){var nv_hour = Math.nv_floor((nv_s % 86400000) / 3600000);var nv_min = Math.nv_floor((nv_s % 3600000) / 60000);var nv_sec = Math.nv_floor((nv_s % 60000) / 1000);if (nv_hour < 10){nv_t = '0' + nv_hour + ":"} else {nv_t = nv_hour + ":"};if (nv_min < 10){nv_t += "0"};nv_t += nv_min + ":";if (nv_sec < 10){nv_t += "0"};nv_t += nv_sec.nv_toFixed(0)};return(nv_t)});var nv_month = (function (nv_m){if (nv_m == 1){return('一')} else if (nv_m == 2){return('二')} else if (nv_m == 3){return('三')} else if (nv_m == 4){return('四')} else if (nv_m == 5){return('五')} else if (nv_m == 6){return('六')} else if (nv_m == 7){return('七')} else if (nv_m == 8){return('八')} else if (nv_m == 9){return('九')} else if (nv_m == 10){return('十')} else if (nv_m == 11){return('十一')} else if (nv_m == 12){return('十二')}});var nv_dateTime = (function (nv_ts,nv_option){if (nv_ts == undefined){return('')};var nv_date = nv_getDate(nv_ts);var nv_year = nv_date.nv_getFullYear();var nv_month = nv_date.nv_getMonth() + 1;var nv_day = nv_date.nv_getDate();var nv_week = nv_date.nv_getDay();var nv_hour = nv_date.nv_getHours();var nv_minute = nv_date.nv_getMinutes();var nv_second = nv_date.nv_getSeconds();if (nv_option == 'YY-MM-DD')return([nv_year,nv_month,nv_day].nv_map(nv_formatNumber).nv_join('-'));;if (nv_option == 'YY-MM')return([nv_year,nv_month].nv_map(nv_formatNumber).nv_join('-'));;if (nv_option == 'YY')return([nv_year].nv_map(nv_formatNumber).nv_toString());;if (nv_option == 'MM')return([nv_mont].nv_map(nv_formatNumber).nv_toString());;if (nv_option == 'DD')return([nv_day].nv_map(nv_formatNumber).nv_toString());;if (nv_option == 'YY-MM-DD Week')return([nv_year,nv_month,nv_day].nv_map(nv_formatNumber).nv_join('-') + ' ' + nv_getWeek(nv_week));;if (nv_option == 'MM-DD Week')return([nv_month,nv_day].nv_map(nv_formatNumber).nv_join('-') + ' ' + nv_getWeek(nv_week));;if (nv_option == 'Week')return(nv_getWeek(nv_week));;if (nv_option == 'hh-mm-ss')return([nv_hour,nv_minute,nv_second].nv_map(nv_formatNumber).nv_join(':'));;if (nv_option == 'hh-mm')return([nv_hour,nv_minute].nv_map(nv_formatNumber).nv_join(':'));;if (nv_option == 'mm-dd')return([nv_minute,nv_second].nv_map(nv_formatNumber).nv_join(':'));;if (nv_option == 'hh')return([nv_hour].nv_map(nv_formatNumber).nv_toString());;if (nv_option == 'mm')return([nv_minute].nv_map(nv_formatNumber).nv_toString());;if (nv_option == 'ss')return([nv_second].nv_map(nv_formatNumber).nv_toString());;if (nv_option == 'yyyy年MM月dd日 hh:mm')return(nv_year + '年' + nv_month + '月' + nv_day + '日 ' + [nv_hour,nv_minute].nv_map(nv_formatNumber).nv_join(':'));;return([nv_year,nv_month,nv_day].nv_map(nv_formatNumber).nv_join('-') + ' ' + [nv_hour,nv_minute].nv_map(nv_formatNumber).nv_join(':'))});function nv_formatNumber(nv_n){nv_n = nv_n.nv_toString();return(nv_n[(1)] ? nv_n:'0' + nv_n)};function nv_getWeek(nv_n){switch(nv_n){case 1:return('星期一');case 2:return('星期二');case 3:return('星期三');case 4:return('星期四');case 5:return('星期五');case 6:return('星期六');case 7:return('星期日');}};nv_module.nv_exports = ({nv_dateTime:nv_dateTime,nv_dateFormat:nv_dateFormat,nv_dateFormat2:nv_dateFormat2,nv_formatTimeTwo:nv_formatTimeTwo,nv_forhour:nv_forhour,nv_nofixed:nv_nofixed,nv_fixed:nv_fixed,nv_onefixed:nv_onefixed,nv_addzero:nv_addzero,nv_fixeddanwe:nv_fixeddanwe,nv_slicess:nv_slicess,nv_secTotime:nv_secTotime,nv_month:nv_month,nv_weekDay:(function (nv_timelong){var nv_day = nv_getDate(nv_timelong).nv_getDay();var nv_weeks = ["周日","周一","周二","周三","周四","周五","周六"];return(nv_weeks[((nt_20=(nv_day),null==nt_20?undefined:'number'=== typeof nt_20?nt_20:"nv_"+nt_20))])}),nv_weekDay2:(function (nv_timelong){var nv_day = nv_getDate(nv_timelong).nv_getDay();var nv_weeks = ["星期日","星期一","星期二","星期三","星期四","星期五","星期六"];return(nv_weeks[((nt_21=(nv_day),null==nt_21?undefined:'number'=== typeof nt_21?nt_21:"nv_"+nt_21))])}),});return nv_module.nv_exports;}

var x=['./packages/school-days/components/navbar/index.wxml','./packages/school-days/pages/game/assistanceRecord.wxml','./packages/school-days/pages/game/h5.wxml','./packages/school-days/pages/game/myprize.wxml','./packages/school-days/pages/game/poster.wxml','./packages/school-days/pages/game/rankingList.wxml','./packages/school-days/pages/game/rule.wxml','./packages/school-days/pages/index/index.wxml','./packages/school-days/pages/reload.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,4,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx18_2()
var hG=_n('nav-bar')
_rz(z,hG,'navbarData',0,e,s,gg)
_(r,hG)
var oH=_n('view')
_rz(z,oH,'class',1,e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,2,e,s,gg)){cI.wxVkey=1
}
var oJ=_v()
_(oH,oJ)
if(_oz(z,3,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(oH,lK)
if(_oz(z,4,e,s,gg)){lK.wxVkey=1
}
cI.wxXCkey=1
oJ.wxXCkey=1
lK.wxXCkey=1
_(r,oH)
var aL=_n('van-toast')
_rz(z,aL,'id',5,e,s,gg)
_(r,aL)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx18_3()
var eN=_v()
_(r,eN)
if(_oz(z,0,e,s,gg)){eN.wxVkey=1
}
var bO=_n('van-toast')
_rz(z,bO,'id',1,e,s,gg)
_(r,bO)
eN.wxXCkey=1
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx18_4()
var oR=_n('nav-bar')
_rz(z,oR,'navbarData',0,e,s,gg)
_(r,oR)
var xQ=_v()
_(r,xQ)
if(_oz(z,1,e,s,gg)){xQ.wxVkey=1
var fS=_v()
_(xQ,fS)
var cT=function(oV,hU,cW,gg){
var lY=_n('view')
_rz(z,lY,'class',4,oV,hU,gg)
var aZ=_v()
_(lY,aZ)
if(_oz(z,5,oV,hU,gg)){aZ.wxVkey=1
}
var t1=_v()
_(lY,t1)
if(_oz(z,6,oV,hU,gg)){t1.wxVkey=1
}
var e2=_v()
_(lY,e2)
if(_oz(z,7,oV,hU,gg)){e2.wxVkey=1
}
aZ.wxXCkey=1
t1.wxXCkey=1
e2.wxXCkey=1
_(cW,lY)
return cW
}
fS.wxXCkey=2
_2z(z,2,cT,e,s,gg,fS,'item','index','index')
}
var b3=_n('van-toast')
_rz(z,b3,'id',8,e,s,gg)
_(r,b3)
var o4=_mz(z,'van-popup',['round',-1,'bind:close',9,'customClass',1,'customStyle',2,'duration',3,'position',4,'show',5],[],e,s,gg)
var x5=_mz(z,'view',['bindtap',15,'class',1],[],e,s,gg)
var o6=_v()
_(x5,o6)
if(_oz(z,17,e,s,gg)){o6.wxVkey=1
}
o6.wxXCkey=1
_(o4,x5)
_(r,o4)
xQ.wxXCkey=1
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx18_5()
var o0=_n('nav-bar')
_rz(z,o0,'navbarData',0,e,s,gg)
_(r,o0)
var c8=_v()
_(r,c8)
if(_oz(z,1,e,s,gg)){c8.wxVkey=1
}
var h9=_v()
_(r,h9)
if(_oz(z,2,e,s,gg)){h9.wxVkey=1
}
var cAB=_n('van-toast')
_rz(z,cAB,'id',3,e,s,gg)
_(r,cAB)
c8.wxXCkey=1
h9.wxXCkey=1
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx18_6()
var aDB=_n('nav-bar')
_rz(z,aDB,'navbarData',0,e,s,gg)
_(r,aDB)
var tEB=_n('view')
_rz(z,tEB,'class',1,e,s,gg)
var eFB=_v()
_(tEB,eFB)
if(_oz(z,2,e,s,gg)){eFB.wxVkey=1
var oHB=_n('view')
_rz(z,oHB,'class',3,e,s,gg)
var hMB=_n('view')
_rz(z,hMB,'class',4,e,s,gg)
var oNB=_v()
_(hMB,oNB)
if(_oz(z,5,e,s,gg)){oNB.wxVkey=1
}
var cOB=_v()
_(hMB,cOB)
if(_oz(z,6,e,s,gg)){cOB.wxVkey=1
}
var oPB=_v()
_(hMB,oPB)
if(_oz(z,7,e,s,gg)){oPB.wxVkey=1
}
oNB.wxXCkey=1
cOB.wxXCkey=1
oPB.wxXCkey=1
_(oHB,hMB)
var lQB=_v()
_(oHB,lQB)
var aRB=function(eTB,tSB,bUB,gg){
var xWB=_v()
_(bUB,xWB)
if(_oz(z,12,eTB,tSB,gg)){xWB.wxVkey=1
}
var oXB=_v()
_(bUB,oXB)
if(_oz(z,13,eTB,tSB,gg)){oXB.wxVkey=1
}
xWB.wxXCkey=1
oXB.wxXCkey=1
return bUB
}
lQB.wxXCkey=2
_2z(z,10,aRB,e,s,gg,lQB,'data','index','index')
var xIB=_v()
_(oHB,xIB)
if(_oz(z,14,e,s,gg)){xIB.wxVkey=1
var fYB=_n('view')
_rz(z,fYB,'class',15,e,s,gg)
var cZB=_v()
_(fYB,cZB)
if(_oz(z,16,e,s,gg)){cZB.wxVkey=1
}
var h1B=_v()
_(fYB,h1B)
if(_oz(z,17,e,s,gg)){h1B.wxVkey=1
}
var o2B=_v()
_(fYB,o2B)
if(_oz(z,18,e,s,gg)){o2B.wxVkey=1
}
cZB.wxXCkey=1
h1B.wxXCkey=1
o2B.wxXCkey=1
_(xIB,fYB)
}
var oJB=_v()
_(oHB,oJB)
if(_oz(z,19,e,s,gg)){oJB.wxVkey=1
var c3B=_n('view')
_rz(z,c3B,'class',20,e,s,gg)
var o4B=_v()
_(c3B,o4B)
if(_oz(z,21,e,s,gg)){o4B.wxVkey=1
}
var l5B=_v()
_(c3B,l5B)
if(_oz(z,22,e,s,gg)){l5B.wxVkey=1
}
var a6B=_v()
_(c3B,a6B)
if(_oz(z,23,e,s,gg)){a6B.wxVkey=1
var t7B=_v()
_(a6B,t7B)
if(_oz(z,24,e,s,gg)){t7B.wxVkey=1
}
else{t7B.wxVkey=2
var e8B=_v()
_(t7B,e8B)
if(_oz(z,25,e,s,gg)){e8B.wxVkey=1
}
e8B.wxXCkey=1
}
t7B.wxXCkey=1
}
o4B.wxXCkey=1
l5B.wxXCkey=1
a6B.wxXCkey=1
_(oJB,c3B)
}
var fKB=_v()
_(oHB,fKB)
if(_oz(z,26,e,s,gg)){fKB.wxVkey=1
}
var cLB=_v()
_(oHB,cLB)
if(_oz(z,27,e,s,gg)){cLB.wxVkey=1
}
xIB.wxXCkey=1
oJB.wxXCkey=1
fKB.wxXCkey=1
cLB.wxXCkey=1
_(eFB,oHB)
}
var bGB=_v()
_(tEB,bGB)
if(_oz(z,28,e,s,gg)){bGB.wxVkey=1
var b9B=_n('view')
_rz(z,b9B,'style',29,e,s,gg)
var oBC=_mz(z,'scroll-view',['bindscrolltolower',30,'class',1,'scrollY',2],[],e,s,gg)
var fCC=_v()
_(oBC,fCC)
if(_oz(z,33,e,s,gg)){fCC.wxVkey=1
var cDC=_n('view')
_rz(z,cDC,'class',34,e,s,gg)
var cGC=_v()
_(cDC,cGC)
var oHC=function(aJC,lIC,tKC,gg){
var bMC=_v()
_(tKC,bMC)
if(_oz(z,39,aJC,lIC,gg)){bMC.wxVkey=1
}
var oNC=_v()
_(tKC,oNC)
if(_oz(z,40,aJC,lIC,gg)){oNC.wxVkey=1
}
bMC.wxXCkey=1
oNC.wxXCkey=1
return tKC
}
cGC.wxXCkey=2
_2z(z,37,oHC,e,s,gg,cGC,'data','index','index')
var hEC=_v()
_(cDC,hEC)
if(_oz(z,41,e,s,gg)){hEC.wxVkey=1
var xOC=_n('view')
_rz(z,xOC,'class',42,e,s,gg)
var oPC=_v()
_(xOC,oPC)
if(_oz(z,43,e,s,gg)){oPC.wxVkey=1
}
var fQC=_v()
_(xOC,fQC)
if(_oz(z,44,e,s,gg)){fQC.wxVkey=1
}
var cRC=_v()
_(xOC,cRC)
if(_oz(z,45,e,s,gg)){cRC.wxVkey=1
}
oPC.wxXCkey=1
fQC.wxXCkey=1
cRC.wxXCkey=1
_(hEC,xOC)
}
var oFC=_v()
_(cDC,oFC)
if(_oz(z,46,e,s,gg)){oFC.wxVkey=1
var hSC=_n('view')
_rz(z,hSC,'class',47,e,s,gg)
var oTC=_v()
_(hSC,oTC)
if(_oz(z,48,e,s,gg)){oTC.wxVkey=1
}
var cUC=_v()
_(hSC,cUC)
if(_oz(z,49,e,s,gg)){cUC.wxVkey=1
}
var oVC=_v()
_(hSC,oVC)
if(_oz(z,50,e,s,gg)){oVC.wxVkey=1
}
oTC.wxXCkey=1
cUC.wxXCkey=1
oVC.wxXCkey=1
_(oFC,hSC)
}
hEC.wxXCkey=1
oFC.wxXCkey=1
_(fCC,cDC)
}
var lWC=_v()
_(oBC,lWC)
var aXC=function(eZC,tYC,b1C,gg){
var x3C=_n('view')
_rz(z,x3C,'class',53,eZC,tYC,gg)
var c6C=_v()
_(x3C,c6C)
var h7C=function(c9C,o8C,o0C,gg){
var aBD=_v()
_(o0C,aBD)
if(_oz(z,58,c9C,o8C,gg)){aBD.wxVkey=1
}
var tCD=_v()
_(o0C,tCD)
if(_oz(z,59,c9C,o8C,gg)){tCD.wxVkey=1
}
aBD.wxXCkey=1
tCD.wxXCkey=1
return o0C
}
c6C.wxXCkey=2
_2z(z,56,h7C,eZC,tYC,gg,c6C,'data','index','index')
var o4C=_v()
_(x3C,o4C)
if(_oz(z,60,eZC,tYC,gg)){o4C.wxVkey=1
var eDD=_n('view')
_rz(z,eDD,'class',61,eZC,tYC,gg)
var bED=_v()
_(eDD,bED)
if(_oz(z,62,eZC,tYC,gg)){bED.wxVkey=1
}
var oFD=_v()
_(eDD,oFD)
if(_oz(z,63,eZC,tYC,gg)){oFD.wxVkey=1
}
var xGD=_v()
_(eDD,xGD)
if(_oz(z,64,eZC,tYC,gg)){xGD.wxVkey=1
}
bED.wxXCkey=1
oFD.wxXCkey=1
xGD.wxXCkey=1
_(o4C,eDD)
}
var f5C=_v()
_(x3C,f5C)
if(_oz(z,65,eZC,tYC,gg)){f5C.wxVkey=1
var oHD=_n('view')
_rz(z,oHD,'class',66,eZC,tYC,gg)
var fID=_v()
_(oHD,fID)
if(_oz(z,67,eZC,tYC,gg)){fID.wxVkey=1
}
var cJD=_v()
_(oHD,cJD)
if(_oz(z,68,eZC,tYC,gg)){cJD.wxVkey=1
}
var hKD=_v()
_(oHD,hKD)
if(_oz(z,69,eZC,tYC,gg)){hKD.wxVkey=1
var oLD=_v()
_(hKD,oLD)
if(_oz(z,70,eZC,tYC,gg)){oLD.wxVkey=1
}
else{oLD.wxVkey=2
var cMD=_v()
_(oLD,cMD)
if(_oz(z,71,eZC,tYC,gg)){cMD.wxVkey=1
}
cMD.wxXCkey=1
}
oLD.wxXCkey=1
}
fID.wxXCkey=1
cJD.wxXCkey=1
hKD.wxXCkey=1
_(f5C,oHD)
}
o4C.wxXCkey=1
f5C.wxXCkey=1
_(b1C,x3C)
return b1C
}
lWC.wxXCkey=2
_2z(z,51,aXC,e,s,gg,lWC,'item','index','index')
fCC.wxXCkey=1
_(b9B,oBC)
var o0B=_v()
_(b9B,o0B)
if(_oz(z,72,e,s,gg)){o0B.wxVkey=1
}
var xAC=_v()
_(b9B,xAC)
if(_oz(z,73,e,s,gg)){xAC.wxVkey=1
}
o0B.wxXCkey=1
xAC.wxXCkey=1
_(bGB,b9B)
}
eFB.wxXCkey=1
bGB.wxXCkey=1
_(r,tEB)
var lCB=_v()
_(r,lCB)
if(_oz(z,74,e,s,gg)){lCB.wxVkey=1
}
var oND=_n('van-toast')
_rz(z,oND,'id',75,e,s,gg)
_(r,oND)
lCB.wxXCkey=1
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx18_7()
var aPD=_n('nav-bar')
_rz(z,aPD,'navbarData',0,e,s,gg)
_(r,aPD)
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx18_8()
var eRD=_v()
_(r,eRD)
if(_oz(z,0,e,s,gg)){eRD.wxVkey=1
}
var fWD=_n('nav-bar')
_rz(z,fWD,'navbarData',1,e,s,gg)
_(r,fWD)
var cXD=_mz(z,'van-popup',['bind:close',2,'class',1,'show',2],[],e,s,gg)
_(r,cXD)
var hYD=_mz(z,'van-popup',['bind:close',5,'class',1,'show',2],[],e,s,gg)
var oZD=_v()
_(hYD,oZD)
if(_oz(z,8,e,s,gg)){oZD.wxVkey=1
}
oZD.wxXCkey=1
_(r,hYD)
var c1D=_mz(z,'van-popup',['bind:close',9,'class',1,'show',2],[],e,s,gg)
_(r,c1D)
var bSD=_v()
_(r,bSD)
if(_oz(z,12,e,s,gg)){bSD.wxVkey=1
}
var o2D=_mz(z,'van-popup',['bind:close',13,'class',1,'show',2],[],e,s,gg)
_(r,o2D)
var oTD=_v()
_(r,oTD)
if(_oz(z,16,e,s,gg)){oTD.wxVkey=1
}
var xUD=_v()
_(r,xUD)
if(_oz(z,17,e,s,gg)){xUD.wxVkey=1
var l3D=_n('view')
_rz(z,l3D,'class',18,e,s,gg)
var a4D=_v()
_(l3D,a4D)
if(_oz(z,19,e,s,gg)){a4D.wxVkey=1
}
var t5D=_v()
_(l3D,t5D)
if(_oz(z,20,e,s,gg)){t5D.wxVkey=1
}
var e6D=_v()
_(l3D,e6D)
if(_oz(z,21,e,s,gg)){e6D.wxVkey=1
}
var b7D=_v()
_(l3D,b7D)
if(_oz(z,22,e,s,gg)){b7D.wxVkey=1
}
a4D.wxXCkey=1
t5D.wxXCkey=1
e6D.wxXCkey=1
b7D.wxXCkey=1
_(xUD,l3D)
}
var oVD=_v()
_(r,oVD)
if(_oz(z,23,e,s,gg)){oVD.wxVkey=1
}
var o8D=_n('van-toast')
_rz(z,o8D,'id',24,e,s,gg)
_(r,o8D)
eRD.wxXCkey=1
bSD.wxXCkey=1
oTD.wxXCkey=1
xUD.wxXCkey=1
oVD.wxXCkey=1
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx18_9()
var o0D=_mz(z,'van-button',['round',-1,'bind:click',0,'customStyle',1,'type',1],[],e,s,gg)
_(r,o0D)
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['packages/school-days/components/navbar/index.json'] = {"component":true,"usingComponents":{"van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/school-days/components/navbar/index.wxml'] = [$gwx18, './packages/school-days/components/navbar/index.wxml'];else __wxAppCode__['packages/school-days/components/navbar/index.wxml'] = $gwx18( './packages/school-days/components/navbar/index.wxml' );
		__wxAppCode__['packages/school-days/pages/game/assistanceRecord.json'] = {"usingComponents":{"nav-bar":"../../components/navbar/index","van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"},"navigationStyle":"custom","navigationBarTitleText":"FILAKIDS开学季蝶翼能量记录"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/school-days/pages/game/assistanceRecord.wxml'] = [$gwx18, './packages/school-days/pages/game/assistanceRecord.wxml'];else __wxAppCode__['packages/school-days/pages/game/assistanceRecord.wxml'] = $gwx18( './packages/school-days/pages/game/assistanceRecord.wxml' );
		__wxAppCode__['packages/school-days/pages/game/h5.json'] = {"navigationBarTitleText":"","usingComponents":{"van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/school-days/pages/game/h5.wxml'] = [$gwx18, './packages/school-days/pages/game/h5.wxml'];else __wxAppCode__['packages/school-days/pages/game/h5.wxml'] = $gwx18( './packages/school-days/pages/game/h5.wxml' );
		__wxAppCode__['packages/school-days/pages/game/myprize.json'] = {"usingComponents":{"nav-bar":"../../components/navbar/index","van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"},"navigationBarTitleText":"FILAKIDS开学季蝶翼礼品中心","navigationStyle":"custom"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/school-days/pages/game/myprize.wxml'] = [$gwx18, './packages/school-days/pages/game/myprize.wxml'];else __wxAppCode__['packages/school-days/pages/game/myprize.wxml'] = $gwx18( './packages/school-days/pages/game/myprize.wxml' );
		__wxAppCode__['packages/school-days/pages/game/poster.json'] = {"disableScroll":true,"navigationStyle":"custom","navigationBarTitleText":"FILAKIDS开学季蝶翼海报","usingComponents":{"nav-bar":"../../components/navbar/index","van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/school-days/pages/game/poster.wxml'] = [$gwx18, './packages/school-days/pages/game/poster.wxml'];else __wxAppCode__['packages/school-days/pages/game/poster.wxml'] = $gwx18( './packages/school-days/pages/game/poster.wxml' );
		__wxAppCode__['packages/school-days/pages/game/rankingList.json'] = {"usingComponents":{"nav-bar":"../../components/navbar/index","van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"},"backgroundColor":"#000000","navigationStyle":"custom","navigationBarTitleText":"FILAKIDS开学季蝶翼排行榜"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/school-days/pages/game/rankingList.wxml'] = [$gwx18, './packages/school-days/pages/game/rankingList.wxml'];else __wxAppCode__['packages/school-days/pages/game/rankingList.wxml'] = $gwx18( './packages/school-days/pages/game/rankingList.wxml' );
		__wxAppCode__['packages/school-days/pages/game/rule.json'] = {"navigationStyle":"custom","disableScroll":true,"navigationBarTitleText":"FILAKIDS开学季蝶翼规则","usingComponents":{"nav-bar":"../../components/navbar/index","van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/school-days/pages/game/rule.wxml'] = [$gwx18, './packages/school-days/pages/game/rule.wxml'];else __wxAppCode__['packages/school-days/pages/game/rule.wxml'] = $gwx18( './packages/school-days/pages/game/rule.wxml' );
		__wxAppCode__['packages/school-days/pages/index/index.json'] = {"navigationStyle":"custom","disableScroll":true,"navigationBarTitleText":"FILAKIDS开学季蝶翼首页","backgroundColor":"#000000","usingComponents":{"nav-bar":"../../components/navbar/index","van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/school-days/pages/index/index.wxml'] = [$gwx18, './packages/school-days/pages/index/index.wxml'];else __wxAppCode__['packages/school-days/pages/index/index.wxml'] = $gwx18( './packages/school-days/pages/index/index.wxml' );
		__wxAppCode__['packages/school-days/pages/reload.json'] = {"component":true,"usingComponents":{"van-datetime-picker":"../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../@vant/weapp/dist/toast/index","van-button":"../../../@vant/weapp/dist/button/index","van-calendar":"../../../@vant/weapp/dist/calendar/index","van-card":"../../../@vant/weapp/dist/card/index","van-cell":"../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../@vant/weapp/dist/field/index","van-icon":"../../../@vant/weapp/dist/icon/index","van-loading":"../../../@vant/weapp/dist/loading/index","van-picker":"../../../@vant/weapp/dist/picker/index","van-popup":"../../../@vant/weapp/dist/popup/index","van-search":"../../../@vant/weapp/dist/search/index","van-stepper":"../../../@vant/weapp/dist/stepper/index","van-steps":"../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../@vant/weapp/dist/tab/index","van-tabs":"../../../@vant/weapp/dist/tabs/index","van-tag":"../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../@vant/weapp/dist/empty/index","van-overlay":"../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../@vant/weapp/dist/sticky/index","van-transition":"../../../@vant/weapp/dist/transition/index","van-row":"../../../@vant/weapp/dist/row/index","van-col":"../../../@vant/weapp/dist/col/index","convert-image":"../../../components/convertImg/convertImg","navbar":"../../../components/navbar/index","nav-box":"../../../components/nav/nav-box/index","nav-holder":"../../../components/nav/nav-holder/index","nav-logo":"../../../components/nav/nav-logo/index","mp-loading":"../../../components/mp-loading/index","register-dialog":"../../../components/register-dialog/index","exchangeList":"../../../components/exchangeList/index","custom-module":"../../../components/custom-module/index","module-index":"../../../components/custom-module/module-index/index","filter-bar":"../../../components/filter-bar/filter-bar","state-tag":"../../../components/state-tag/state-tag","tabs":"../../../components/tabs/index","empty":"../../../components/empty/index","footer-bar":"../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../components/agreement-popup/agreement-popup","pagination":"../../../components/pagination/index","success":"../../../components/success/success","section-title":"../../../components/section-title/section-title","qrcode":"../../../components/qrcode/qrcode","writeoff-popup":"../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../components/radio-buttons/radio-buttons","poster-popup":"../../../components/poster-popup/poster-popup","activity-tabs":"../../../components/activity-tabs/activity-tabs","match-card":"../../../components/match-card/match-card","movable-float":"../../../components/movable-float/movable-float","event-card":"../../../components/event-card/event-card","page-holder":"../../../components/page-holder/page-holder","point-confirmation":"../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/school-days/pages/reload.wxml'] = [$gwx18, './packages/school-days/pages/reload.wxml'];else __wxAppCode__['packages/school-days/pages/reload.wxml'] = $gwx18( './packages/school-days/pages/reload.wxml' );
	
	define("packages/school-days/subpackage_common.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[9373],{6143:e=>{var t={development:{domain:"https://xingyuncampaign-test.fila.cn/kids/school-2406",apiDir:{member:"/member-service"},appid:"wx83aff683548dab36",topicTemplateIds:["pjLXPJzILfVrmUSebkb3cL9Zu3OaZ7Csqs31ltTtKqs"],topicTemplateIds1:["pjLXPJzILfVrmUSebkb3cL9Zu3OaZ7Csqs31ltTtKqs"],webUrl:"https://xingyuncampaign-test.fila.cn/backpack-game/index.html",websocketUrl:"",salt:"1hLcAlno3WATYO38OFq6"},simulation:{domain:"https://xingyuncampaign-test.fila.cn/kids/school-2406",apiDir:{member:"/member-service"},appid:"wx83aff683548dab36",topicTemplateIds:["pjLXPJzILfVrmUSebkb3cL9Zu3OaZ7Csqs31ltTtKqs"],topicTemplateIds1:["pjLXPJzILfVrmUSebkb3cL9Zu3OaZ7Csqs31ltTtKqs"],webUrl:"https://xingyuncampaign-test.fila.cn/backpack-game/index.html",websocketUrl:"",salt:"1hLcAlno3WATYO38OFq6"},production:{domain:"https://pugongying.fila-china.com.cn/kids/school-opens",apiDir:{member:"/member-service"},appid:"wx83aff683548dab36",topicTemplateIds:["pjLXPJzILfVrmUSebkb3cL9Zu3OaZ7Csqs31ltTtKqs"],topicTemplateIds1:["pjLXPJzILfVrmUSebkb3cL9Zu3OaZ7Csqs31ltTtKqs"],webUrl:"https://pugongying.fila-china.com.cn/backpack-game/index.html",websocketUrl:"",salt:"hAtQ2z3fElfWDZID"}};e.exports={env:t.production,version:"1.0.1",internalLogin:!0,apiDir:t.production.apiDir,refreshTokenTaskInterval:6e4,earlyRefresh:65e3,earlyExpiration:6e4,getBaseUrl:function(){return t.production.domain},getWebUrl:function(){return t.production.webUrl},getWebSocketUrl:function(){return t.production.websocketUrl},getTemplateIds:function(){return t.production.topicTemplateIds},getTemplateIds1:function(){return t.production.topicTemplateIds1},getAppId:function(){return t.production.appid}}},18320:(e,t,n)=>{var r,a,o,i=n(19193)(n(50710));void 0!==self||("undefined"!=typeof window?window:void 0!==n.g&&n.g),o=function(){"use strict";var e,t="function"==typeof atob,n="function"==typeof btoa,r="function"==typeof Buffer,a="function"==typeof TextDecoder?new TextDecoder:void 0,o="function"==typeof TextEncoder?new TextEncoder:void 0,i=Array.prototype.slice.call("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/="),u=(e={},i.forEach((function(t,n){return e[t]=n})),e),s=/^(?:[A-Za-z\d+\/]{4})*?(?:[A-Za-z\d+\/]{2}(?:==)?|[A-Za-z\d+\/]{3}=?)?$/,c=String.fromCharCode.bind(String),f="function"==typeof Uint8Array.from?Uint8Array.from.bind(Uint8Array):function(e,t){return void 0===t&&(t=function(e){return e}),new Uint8Array(Array.prototype.slice.call(e,0).map(t))},l=function(e){return e.replace(/=/g,"").replace(/[+\/]/g,(function(e){return"+"==e?"-":"_"}))},d=function(e){return e.replace(/[^A-Za-z0-9\+\/]/g,"")},g=function(e){for(var t,n,r,a,o="",u=e.length%3,s=0;s<e.length;){if((n=e.charCodeAt(s++))>255||(r=e.charCodeAt(s++))>255||(a=e.charCodeAt(s++))>255)throw new TypeError("invalid character found");o+=i[(t=n<<16|r<<8|a)>>18&63]+i[t>>12&63]+i[t>>6&63]+i[63&t]}return u?o.slice(0,u-3)+"===".substring(u):o},p=n?function(e){return btoa(e)}:r?function(e){return Buffer.from(e,"binary").toString("base64")}:g,m=r?function(e){return Buffer.from(e).toString("base64")}:function(e){for(var t=[],n=0,r=e.length;n<r;n+=4096)t.push(c.apply(null,e.subarray(n,n+4096)));return p(t.join(""))},h=function(e,t){return void 0===t&&(t=!1),t?l(m(e)):m(e)},v=function(e){if(e.length<2)return(t=e.charCodeAt(0))<128?e:t<2048?c(192|t>>>6)+c(128|63&t):c(224|t>>>12&15)+c(128|t>>>6&63)+c(128|63&t);var t=65536+1024*(e.charCodeAt(0)-55296)+(e.charCodeAt(1)-56320);return c(240|t>>>18&7)+c(128|t>>>12&63)+c(128|t>>>6&63)+c(128|63&t)},b=/[\uD800-\uDBFF][\uDC00-\uDFFFF]|[^\x00-\x7F]/g,w=function(e){return e.replace(b,v)},y=r?function(e){return Buffer.from(e,"utf8").toString("base64")}:o?function(e){return m(o.encode(e))}:function(e){return p(w(e))},S=function(e,t){return void 0===t&&(t=!1),t?l(y(e)):y(e)},x=function(e){return S(e,!0)},T=/[\xC0-\xDF][\x80-\xBF]|[\xE0-\xEF][\x80-\xBF]{2}|[\xF0-\xF7][\x80-\xBF]{3}/g,P=function(e){switch(e.length){case 4:var t=((7&e.charCodeAt(0))<<18|(63&e.charCodeAt(1))<<12|(63&e.charCodeAt(2))<<6|63&e.charCodeAt(3))-65536;return c(55296+(t>>>10))+c(56320+(1023&t));case 3:return c((15&e.charCodeAt(0))<<12|(63&e.charCodeAt(1))<<6|63&e.charCodeAt(2));default:return c((31&e.charCodeAt(0))<<6|63&e.charCodeAt(1))}},I=function(e){return e.replace(T,P)},C=function(e){if(e=e.replace(/\s+/g,""),!s.test(e))throw new TypeError("malformed base64.");e+="==".slice(2-(3&e.length));for(var t,n,r,a="",o=0;o<e.length;)t=u[e.charAt(o++)]<<18|u[e.charAt(o++)]<<12|(n=u[e.charAt(o++)])<<6|(r=u[e.charAt(o++)]),a+=64===n?c(t>>16&255):64===r?c(t>>16&255,t>>8&255):c(t>>16&255,t>>8&255,255&t);return a},D=t?function(e){return atob(d(e))}:r?function(e){return Buffer.from(e,"base64").toString("binary")}:C,k=r?function(e){return f(Buffer.from(e,"base64"))}:function(e){return f(D(e),(function(e){return e.charCodeAt(0)}))},U=function(e){return k(A(e))},_=r?function(e){return Buffer.from(e,"base64").toString("utf8")}:a?function(e){return a.decode(k(e))}:function(e){return I(D(e))},A=function(e){return d(e.replace(/[-_]/g,(function(e){return"-"==e?"+":"/"})))},O=function(e){return _(A(e))},M=function(e){return{value:e,enumerable:!1,writable:!0,configurable:!0}},L=function(){var e=function(e,t){return Object.defineProperty(String.prototype,e,M(t))};e("fromBase64",(function(){return O(this)})),e("toBase64",(function(e){return S(this,e)})),e("toBase64URI",(function(){return S(this,!0)})),e("toBase64URL",(function(){return S(this,!0)})),e("toUint8Array",(function(){return U(this)}))},q=function(){var e=function(e,t){return Object.defineProperty(Uint8Array.prototype,e,M(t))};e("toBase64",(function(e){return h(this,e)})),e("toBase64URI",(function(){return h(this,!0)})),e("toBase64URL",(function(){return h(this,!0)}))},B={version:"3.7.2",VERSION:"3.7.2",atob:D,atobPolyfill:C,btoa:p,btoaPolyfill:g,fromBase64:O,toBase64:S,encode:S,encodeURI:x,encodeURL:x,utob:w,btou:I,decode:O,isValid:function(e){if("string"!=typeof e)return!1;var t=e.replace(/\s+/g,"").replace(/={0,2}$/,"");return!/[^\s0-9a-zA-Z\+/]/.test(t)||!/[^\s0-9a-zA-Z\-_]/.test(t)},fromUint8Array:h,toUint8Array:U,extendString:L,extendUint8Array:q,extendBuiltins:function(){L(),q()},Base64:{}};return Object.keys(B).forEach((function(e){return B.Base64[e]=B[e]})),B},"object"===(0,i.default)(t)?e.exports=o():void 0===(a="function"==typeof(r=o)?r.call(t,n,t,e):r)||(e.exports=a)},88508:e=>{var t="_deadtime",n="";e.exports={put:function(e,r,a){null!=e&&(e=n+"_"+e),wx.setStorageSync(e,r);var o=parseInt(a);if(o>0){var i=Date.parse(new Date);i=i/1e3+o,wx.setStorageSync(e+t,i+"")}else wx.removeStorageSync(e+t)},set:function(e,r,a){null!=e&&(e=n+"_"+e),wx.setStorageSync(e,r);var o=parseInt(a);if(o>0){var i=Date.parse(new Date);i=i/1e3+o,wx.setStorageSync(e+t,i+"")}else wx.removeStorageSync(e+t)},get:function(e,r){null!=e&&(e=n+"_"+e);var a=parseInt(wx.getStorageSync(e+t));return a&&parseInt(a)<Date.parse(new Date)/1e3?r||void 0:wx.getStorageSync(e)||r},remove:function(e){null!=e&&(e=n+"_"+e),wx.removeStorageSync(e),wx.removeStorageSync(e+t)},clear:function(){wx.clearStorageSync()},setVersion:function(e){n=e}}},63666:(e,t,n)=>{var r=n(6143),a=n(18320).Base64,o=n(88508),i=n(72361),u=n(53296),s=!1;function c(){var e=["923584HnRTxB","header","4878747RqZfLj","93324gqPZRu","2276JFnfPE","70269MJuRfX","nonce","1433415iFhMYS","sign","6MMfnEs","10VOPCaY","encode","getTime","1038GAKnsp","762349gdBeEX","data"];return(c=function(){return e})()}function f(e,t){var n=c();return(f=function(e,t){return n[e-=498]})(e,t)}function l(){var e=["nonce","header","data","stringify",r.env.salt];return(l=function(){return e})()}function d(e,t){var n=l();return(d=function(e,t){return n[e-=316]})(e,t)}function g(e){var t=d,n=(new Date).getTime();e.header[t(316)]=a.encode(n+""),e[t(317)].sign=i((e[t(318)]?JSON[t(319)](e.data):"")+n+t(320))}function p(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};e.header||(e.header={}),0!==e.url.indexOf("http")&&(e.url=r.getBaseUrl()+e.url),e.header["Content-Type"]||(e.header["Content-Type"]="application/json"),"GET"!==e.method&&g(e),e.header.environment=__wxConfig.envVersion;var t=!0;if(-1===e.url.indexOf("wx/login")){t=!1;var n=o.get("token");e.noToken||(e.header.Authorization=n)}return new Promise((function(n,a){var i=o.get("exp");i&&(i=Number(i)-r.earlyExpiration),t||i&&(new Date).getTime()<i||e.noToken?wx.request(Object.assign({},e,{success:function(t){if(b(t.statusCode))h(t),403===t.statusCode&&(wx.hideLoading(),wx.showToast({icon:"loading",title:"403异常",duration:2e3})),"ERROR"!==t.data.status&&"FAIL"!==t.data.status||("ERROR"===t.data.status&&wx.showToast({icon:"loading",title:"系统异常",duration:2e3}),u.saveLogInfo(p,{url:e.url,method:e.method,message:t.data.errorMsg,header:e.header,payload:e.data}),console.error(t.data.msg)),n&&n(t.data);else if(wx.hideLoading(),401===t.statusCode){var r=o.get("login_count");if(r?r=Number(r):(o.put("login_count",0),r=0),++r>100)return void o.put("login_count",0);o.put("login_count",r),m().then((function(){p(e).then((function(e){o.put("login_count",0),n&&n(e)}))}),(function(){a()}))}else u.saveLogInfo(p,{url:e.url,method:e.method,message:"请求异常:".concat(t.statusCode),header:e.header,payload:e.data}),console.error(t.data)},fail:function(){wx.hideLoading(),wx.navigateTo({url:"/packages/parkour/pages/reload?error=1"}),u.saveLogInfo(p,{url:e.url,method:e.method,message:"接口403",header:e.header,payload:e.data}),a()}})):m().then((function(){p(e).then((function(e){n&&n(e)}))}),(function(){a()}))}))}function m(e){var t=wx.getStorageSync("session3rd");return console.log("session3rd",t),new Promise((function(t,n){s?setTimeout((function(){if(function(){var e=o.get("token");if(e){var t=v(e);if(t.exp){var n=Number(t.exp)-r.earlyExpiration;if((new Date).getTime()<n)return!1}}return!0}())m().then((function(e){t(e)}));else{var e={content:o.get("user"),status:"SUCCESS"};t(e)}}),200):(s=!0,wx.login({success:function(a){e?e.accessToken=a.code:e={accessToken:a.code},wx.request({url:r.getBaseUrl()+r.apiDir.member+"/wx/login",method:"POST",data:e,success:function(n){if(s=!1,b(n.statusCode)){h(n),t(n.data);var a=n.data;a.content&&o.put("user",a.content),"SUCCESS"!==a.status&&u.saveLogInfo(p,{url:r.getBaseUrl()+r.apiDir.member+"/wx/login",method:"POST",message:a.errorMsg,payload:e})}},fail:function(t){s=!1,console.log(t),u.saveLogInfo(p,{url:r.getBaseUrl()+r.apiDir.member+"/wx/login",method:"POST",message:"登录接口调用失败",payload:e}),n()}})}}))}))}function h(e){if(e.header){var t=e.header.Authorization;if(t||(t=e.header.authorization),t){o.put("token",t);var n=v(t);o.put("exp",n.exp),o.put("refreshToken",n.jti),console.log("新token:"+t)}}}function v(e){var t=e.split(".")[1],n=a.decode(t).replace(/\n/g,"\\n"),r=JSON.parse(n.substring(0,n.length-2)+" }");return r.exp=r.exp+"000",r}function b(e){return e>=200&&e<300||304===e}!function(e,t){for(var n=f,r=e();;)try{if(168916==parseInt(n(502))/1+parseInt(n(500))/2+parseInt(n(510))/3*(-parseInt(n(501))/4)+parseInt(n(504))/5*(-parseInt(n(506))/6)+parseInt(n(511))/7+-parseInt(n(513))/8+-parseInt(n(499))/9*(-parseInt(n(507))/10))break;r.push(r.shift())}catch(e){r.push(r.shift())}}(c),e.exports={request:p,getNewToken:m,encodeBase64:function(e){return a.encode(e)},decodeBase64:function(e){return a.decode(e)}}},72361:(e,t,n)=>{var r;function a(e,t){var n=(65535&e)+(65535&t);return(e>>16)+(t>>16)+(n>>16)<<16|65535&n}function o(e,t,n,r,o,i){return a((u=a(a(t,e),a(r,i)))<<(s=o)|u>>>32-s,n);var u,s}function i(e,t,n,r,a,i,u){return o(t&n|~t&r,e,t,a,i,u)}function u(e,t,n,r,a,i,u){return o(t&r|n&~r,e,t,a,i,u)}function s(e,t,n,r,a,i,u){return o(t^n^r,e,t,a,i,u)}function c(e,t,n,r,a,i,u){return o(n^(t|~r),e,t,a,i,u)}function f(e,t){var n,r,o,f,l;e[t>>5]|=128<<t%32,e[14+(t+64>>>9<<4)]=t;var d=1732584193,g=-271733879,p=-1732584194,m=271733878;for(n=0;n<e.length;n+=16)r=d,o=g,f=p,l=m,d=i(d,g,p,m,e[n],7,-680876936),m=i(m,d,g,p,e[n+1],12,-389564586),p=i(p,m,d,g,e[n+2],17,606105819),g=i(g,p,m,d,e[n+3],22,-1044525330),d=i(d,g,p,m,e[n+4],7,-176418897),m=i(m,d,g,p,e[n+5],12,1200080426),p=i(p,m,d,g,e[n+6],17,-1473231341),g=i(g,p,m,d,e[n+7],22,-45705983),d=i(d,g,p,m,e[n+8],7,1770035416),m=i(m,d,g,p,e[n+9],12,-1958414417),p=i(p,m,d,g,e[n+10],17,-42063),g=i(g,p,m,d,e[n+11],22,-1990404162),d=i(d,g,p,m,e[n+12],7,1804603682),m=i(m,d,g,p,e[n+13],12,-40341101),p=i(p,m,d,g,e[n+14],17,-1502002290),d=u(d,g=i(g,p,m,d,e[n+15],22,1236535329),p,m,e[n+1],5,-165796510),m=u(m,d,g,p,e[n+6],9,-1069501632),p=u(p,m,d,g,e[n+11],14,643717713),g=u(g,p,m,d,e[n],20,-373897302),d=u(d,g,p,m,e[n+5],5,-701558691),m=u(m,d,g,p,e[n+10],9,38016083),p=u(p,m,d,g,e[n+15],14,-660478335),g=u(g,p,m,d,e[n+4],20,-405537848),d=u(d,g,p,m,e[n+9],5,568446438),m=u(m,d,g,p,e[n+14],9,-1019803690),p=u(p,m,d,g,e[n+3],14,-187363961),g=u(g,p,m,d,e[n+8],20,1163531501),d=u(d,g,p,m,e[n+13],5,-1444681467),m=u(m,d,g,p,e[n+2],9,-51403784),p=u(p,m,d,g,e[n+7],14,1735328473),d=s(d,g=u(g,p,m,d,e[n+12],20,-1926607734),p,m,e[n+5],4,-378558),m=s(m,d,g,p,e[n+8],11,-2022574463),p=s(p,m,d,g,e[n+11],16,1839030562),g=s(g,p,m,d,e[n+14],23,-35309556),d=s(d,g,p,m,e[n+1],4,-1530992060),m=s(m,d,g,p,e[n+4],11,1272893353),p=s(p,m,d,g,e[n+7],16,-155497632),g=s(g,p,m,d,e[n+10],23,-1094730640),d=s(d,g,p,m,e[n+13],4,681279174),m=s(m,d,g,p,e[n],11,-358537222),p=s(p,m,d,g,e[n+3],16,-722521979),g=s(g,p,m,d,e[n+6],23,76029189),d=s(d,g,p,m,e[n+9],4,-640364487),m=s(m,d,g,p,e[n+12],11,-421815835),p=s(p,m,d,g,e[n+15],16,530742520),d=c(d,g=s(g,p,m,d,e[n+2],23,-995338651),p,m,e[n],6,-198630844),m=c(m,d,g,p,e[n+7],10,1126891415),p=c(p,m,d,g,e[n+14],15,-1416354905),g=c(g,p,m,d,e[n+5],21,-57434055),d=c(d,g,p,m,e[n+12],6,1700485571),m=c(m,d,g,p,e[n+3],10,-1894986606),p=c(p,m,d,g,e[n+10],15,-1051523),g=c(g,p,m,d,e[n+1],21,-2054922799),d=c(d,g,p,m,e[n+8],6,1873313359),m=c(m,d,g,p,e[n+15],10,-30611744),p=c(p,m,d,g,e[n+6],15,-1560198380),g=c(g,p,m,d,e[n+13],21,1309151649),d=c(d,g,p,m,e[n+4],6,-145523070),m=c(m,d,g,p,e[n+11],10,-1120210379),p=c(p,m,d,g,e[n+2],15,718787259),g=c(g,p,m,d,e[n+9],21,-343485551),d=a(d,r),g=a(g,o),p=a(p,f),m=a(m,l);return[d,g,p,m]}function l(e){var t,n="",r=32*e.length;for(t=0;t<r;t+=8)n+=String.fromCharCode(e[t>>5]>>>t%32&255);return n}function d(e){var t,n=[];for(n[(e.length>>2)-1]=void 0,t=0;t<n.length;t+=1)n[t]=0;var r=8*e.length;for(t=0;t<r;t+=8)n[t>>5]|=(255&e.charCodeAt(t/8))<<t%32;return n}function g(e){var t,n,r="0123456789abcdef",a="";for(n=0;n<e.length;n+=1)t=e.charCodeAt(n),a+=r.charAt(t>>>4&15)+r.charAt(15&t);return a}function p(e){return unescape(encodeURIComponent(e))}function m(e){return function(e){return l(f(d(e),8*e.length))}(p(e))}function h(e,t){return function(e,t){var n,r,a=d(e),o=[],i=[];for(o[15]=i[15]=void 0,a.length>16&&(a=f(a,8*e.length)),n=0;n<16;n+=1)o[n]=909522486^a[n],i[n]=1549556828^a[n];return r=f(o.concat(d(t)),512+8*t.length),l(f(i.concat(r),640))}(p(e),p(t))}function v(e,t,n){return t?n?h(t,e):g(h(t,e)):n?m(e):g(m(e))}n(19193)(n(50710)),void 0===(r=function(){return v}.call(t,n,t,e))||(e.exports=r)},65241:(e,t,n)=>{function r(e,t){(null==t||t>e.length)&&(t=e.length);for(var n=0,r=new Array(t);n<t;n++)r[n]=e[n];return r}var a=getApp(),o=n(88508),i=n(63666),u=n(6143),s=a.globalData,c=s.shopId,f=s.GET_USERINFO_URL,l=n(34282).post,d=!1,g=!1,p=0,m=0,h=0,v=0,b=0,w=!1,y=0;function S(e,t){t.loading("海报保存中...");var n=wx.getFileSystemManager(),r=wx.env.USER_DATA_PATH+"/a"+(new Date).getTime()+".png",a=e.replace(/^data:image\/\w+;base64,/,"");n.writeFile({filePath:r,data:a,encoding:"base64",success:function(e){wx.saveImageToPhotosAlbum({filePath:r,success:function(e){t.success("已保存到相册")},fail:function(e){t.fail("海报保存失败")}})}})}e.exports={getLoginCount:function(){return y},loginHandler:function(e){var t=this;return new Promise((function(e,n){var r=o.get("logsscene");if(console.log("login"),g)setTimeout((function(){e(o.get("user"))}),1e3);else{g=!0;var a={openMethodId:r};o.get("trackingObj")&&(a.trackingCode=o.get("trackingObj").trackingCode),i.getNewToken(a).then((function(n){if(g=!1,n&&"SUCCESS"==n.status){if(wx.hideLoading(),o.get("trackingObj")&&o.remove("trackingObj"),n.content){if(n.content.id&&o.put("userId",n.content.id),n.content.nickName&&o.put("wxInfo",{nickName:n.content.nickName,avatarUrl:n.content.headerUrl}),void 0===t)return void e();console.log("登录前",t),t.setMember(n.content),console.log("登录后",t),t.updateUserDetail(n.content),n.content.mobile&&o.put("mobile",n.content.mobile)}e(n.content)}}))}}))},login:function e(t){var n=this;return new Promise((function(r,a){if(g)setTimeout((function(){e(t).then((function(){r()}))}),50);else{var i=o.get("user"),s=(o.get("wxInfo"),o.get("exp"));s&&(s=Number(s)-u.earlyExpiration),void 0!==n?s&&(new Date).getTime()<s&&!t?(d=!(!i||!i.code),o.put("user",i),r(i)):n.loginHandler({}).then((function(e){r(e)}),(function(){console.log("fail!!!!!"),a()})):r()}}))},updateUserInfo:function(e,t){return new Promise((function(n,r){console.log("更新用户数据"),console.log(e),n(),i.request({method:"POST",url:u.apiDir.member+"/wx/update-user-detail",data:{nickName:e.nickName,headImgUrl:e.avatarUrl,mobile:t}}).then((function(){o.put("mobile",t),n()}))}))},isMember:function(){return d},setMember:function(e){d=!(!e||!e.code),o.put("user",e)},init:function(){var e=wx.getMenuButtonBoundingClientRect();wx.getSystemInfo({success:function(t){var n=t.statusBarHeight,r=e.top,a=n+e.height+2*(e.top-n);console.log(n,r,a),p=a,m=r,h=t.windowHeight},fail:function(e){console.log(e)}})},getSystemInfo:function(){return new Promise((function(e,t){if(0===h){var n=wx.getMenuButtonBoundingClientRect();wx.getSystemInfo({success:function(t){var r=t.statusBarHeight,a=n.top,o=r+n.height+2*(n.top-r);console.log(r,a,o),p=o,m=a,h=t.windowHeight,e({navTop:m,navHeight:p,windowHeight:h})},fail:function(e){console.log(e)}})}else e({navTop:m,navHeight:p,windowHeight:h})}))},loading:function(e,t){v=(new Date).getTime(),setTimeout((function(){var n=b-v;console.log("start:"+n),n<0&&(w=!0,void 0===t?t={message:"加载中...",forbidClick:!0}:void 0===t.forbidClick&&(t.forbidClick=!0),e.loading(t))}),2e3)},closeLoading:function(e){b=(new Date).getTime(),w&&(w=!1,e.clear())},drawText:function(e,t,n,r,a,o){t&&this.strLen(t)>50&&(t=t.substring(0,28)+"...");for(var i=0,u=0,s=0;s<t.length;s++)(i+=e.measureText(t[s]).width)>o&&(e.fillText(t.substring(u,s),n,r),r+=45,i=0,u=s,a+=60),s==t.length-1&&e.fillText(t.substring(u,s+1),n,r);return a+10},strLen:function(e){for(var t=0,n=0;n<e.length;n++){var r=e.charCodeAt(n);r>=1&&r<=126||r>=65376&&r<=65439?t++:t+=2}return t},loginRecord:function(e,t){var n=this;console.log("引流链路");var a={};if(t)a=e;else{var i=e.path||e.query.pagePath;if(e.query.url){var u,s=decodeURIComponent(decodeURIComponent(e.query.url)),c={},f=function(e,t){var n="undefined"!=typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(!n){if(Array.isArray(e)||(n=function(e,t){if(e){if("string"==typeof e)return r(e,t);var n=Object.prototype.toString.call(e).slice(8,-1);return"Object"===n&&e.constructor&&(n=e.constructor.name),"Map"===n||"Set"===n?Array.from(e):"Arguments"===n||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?r(e,t):void 0}}(e))||t&&e&&"number"==typeof e.length){n&&(e=n);var a=0,o=function(){};return{s:o,n:function(){return a>=e.length?{done:!0}:{done:!1,value:e[a++]}},e:function(e){throw e},f:o}}throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}var i,u=!0,s=!1;return{s:function(){n=n.call(e)},n:function(){var e=n.next();return u=e.done,e},e:function(e){s=!0,i=e},f:function(){try{u||null==n.return||n.return()}finally{if(s)throw i}}}}(s.substring(s.indexOf("?")+1,s.length).split("&"));try{for(f.s();!(u=f.n()).done;){var l=u.value.split("=");c[l[0]]=l[1]}}catch(e){f.e(e)}finally{f.f()}a={trackingCode:c.tc,sharerId:c.sharer,landingPageUrl:s,openMethod:e.scene}}else if(e.query.scene){var d=decodeURIComponent(e.query.scene);(c=this.getParams(d)).sharer&&o.put("shareCode",c.sharer),a=c.tc?{trackingCode:c.tc,sharerId:c.sharer,landingPageUrl:i+"?"+d,openMethod:e.scene}:{scene:e.query.scene,sharerId:e.query.sharer,landingPageUrl:i,openMethod:e.scene}}else{var g="";for(var p in e.query)g+="&"+p+"="+e.query[p];g.length>1&&(g="?"+g.substring(1,g.length)),void 0===e.tc&&e.query.tc&&(e.tc=e.query.tc),void 0===e.sharer&&e.query.sharer&&(e.sharer=e.query.sharer),void 0===e.pageParams&&e.query.pageParams&&(e.pageParams=e.query.pageParams),a={trackingCode:e.tc,sharerId:e.sharer,landingPageUrl:i+g,openMethod:e.scene,pageParams:e.pageParams},e.sharer&&o.put("shareCode",e.sharer)}a.trackingCode&&o.put("trackingObj",a)}setTimeout((function(){n.recard(a)}),200)},getParams:function(e){var t={};return e.split("&").forEach((function(e){e=e.split("="),t[e[0]]=e[1]})),t},recard:function(e){var t=this;this.login().then((function(){i.request({url:u.apiDir.member+"/login-user/login-record/save",method:"POST",data:e}).then((function(e){"SUCCESS"===e.status&&o.remove("trackingObj")}),(function(){5!=++y?setTimeout((function(){t.recard(e)}),2e3):y=0}))}),(function(){console.log("登录失败"),5!=++y?setTimeout((function(){t.recard(e)}),2e3):y=0}))},saveImg:function(e,t){wx.getSetting({success:function(n){console.log(n),null==n.authSetting["scope.writePhotosAlbum"]||0==n.authSetting["scope.writePhotosAlbum"]?wx.authorize({scope:"scope.writePhotosAlbum",success:function(){S(e,t)},fail:function(){wx.openSetting({success:function(){wx.authorize({scope:"scope.writePhotosAlbum",succes:function(){S(e,t)}})},fail:function(){t.fail("请打开相册权限")}})}}):S(e,t)}})},localFile:function(e){return new Promise((function(t,n){var r=wx.getFileSystemManager(),a=wx.env.USER_DATA_PATH+"/a"+(new Date).getTime()+".png",o=e.replace(/^data:image\/\w+;base64,/,"");r.writeFile({filePath:a,data:o,encoding:"base64",success:function(e){t(a)},fail:function(){n()}})}))},updateUserDetail:function(e){var t=this;i.request({url:u.apiDir.member+"/campaign/get-config",method:"GET"}).then((function(n){"SUCCESS"==n.status&&n.content&&"end"!==n.content.status&&t.syncUserDetail(e)}))},syncUserDetail:function(e){l({url:f,data:{shopId:c,session3rd:wx.getStorageSync("session3rd")}}).then((function(t){1===t.data.status&&1===t.data.data.bind&&e.code&&(t.data.data.user_info.card_rank==e.memberLevel||i.request({url:u.apiDir.member+"/update-member-level",method:"POST",data:{memberLevel:t.data.data.user_info.card_rank,memberNo:t.data.data.user_info.card_no,mobile:t.data.data.user_info.mobilephone}}).then((function(e){})))}))}}},81150:(e,t,n)=>{var r=getApp(),a=n(63666),o=n(88508),i=n(65241),u=n(53296),s=n(6143),c=r.globalData,f=c.shopId,l=c.GET_USERINFO_URL,d=n(34282).post;e.exports={checkMember:function(e){var t=this;return new Promise((function(n,r){if(console.log("检查会员"),i.isMember()){var s=o.get("user");n(s)}else d({url:l,data:{shopId:f,session3rd:wx.getStorageSync("session3rd")}}).then((function(s){var c;if(1===s.data.status)if(1===s.data.data.bind&&s.data.data.user_info&&s.data.data.user_info.card_no&&""!==s.data.data.user_info.card_no&&s.data.data.user_info.uni_id&&""!==s.data.data.user_info.uni_id)if(i.isMember()){var f=o.get("user");if(s.data.data.user_info.card_rank==f.memberLevel)n(s.data.data.user_info);else{var l=e&&e.inviter?e.inviter:null;c=e&&e.campaignChannel?e.campaignChannel:null;var d=JSON.stringify(s);t.updateUserDetail({memberLevel:s.data.data.user_info.card_rank,memberNo:s.data.data.user_info.card_no,memberId:s.data.data.user_info.uni_id,mobile:s.data.data.user_info.mobilephone,inviter:l,crmMemberInfo:d,campaignChannel:c}),u.saveLogInfo(a.request,{message:"当前是会员身份，同步数据",payload:{userInfo:s.data.data.user_info,crmMemberInfo:d,cacheUser:f}}),n(s.data.data.user_info)}}else{l=e&&e.inviter?e.inviter:null,c=e&&e.campaignChannel?e.campaignChannel:null;var g=JSON.stringify(s),p=o.get("user");u.saveLogInfo(a.request,{message:"新会员身份，调用注册数据",payload:{memberLevel:s.data.data.user_info.card_rank,memberNo:s.data.data.user_info.card_no,memberId:s.data.data.user_info.uni_id,mobile:s.data.data.user_info.mobilephone,newMember:!!e.newMember,inviter:l,crmMemberInfo:g,cacheUser:p}}),t.createMember({memberLevel:s.data.data.user_info.card_rank,memberNo:s.data.data.user_info.card_no,memberId:s.data.data.user_info.uni_id,mobile:s.data.data.user_info.mobilephone,newMember:!!e.newMember,inviter:l,crmMemberInfo:g,campaignChannel:c}).then((function(){n(s.data.data.user_info)}))}else{var m=o.get("user");u.saveLogInfo(a.request,{message:"会员身份同步失败，为满足条件",payload:{userInfo:s.data.data.user_info,cacheUser:m}}),r()}}))}))},createMember:function(e){return new Promise((function(t,n){a.request({url:s.apiDir.member+"/members/register",method:"POST",data:e}).then((function(n){if("SUCCESS"==n.status){var r=n.content;r&&(r.mobile=e.mobile,o.put("user",r),console.log("注册会员",i),i.setMember(r),console.log("注册会员后",i)),t()}else wx.showToast({title:n.errorMsg,icon:"error"})}))}))}}},53296:(e,t,n)=>{var r=n(19193),a=r(n(80843)),o=r(n(20738)),i=r(n(27207));function u(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),n.push.apply(n,r)}return n}function s(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?u(Object(n),!0).forEach((function(t){(0,a.default)(e,t,n[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):u(Object(n)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))}))}return e}var c=n(88508),f=n(6143),l=function(e){return(e=e.toString())[1]?e:"0"+e},d=0,g=function(e){var t="";for(var n in e.params)"undefined"!==e.params[n]&&"pageParameters"!==e.params[n]&&(t+=n+"="+e.params[n]+"&");return t.length>1&&(t=t.substring(0,t.length-1)),e.eventParameter=t,e},p=function(e,t){d=(new Date).getTime(),t.params&&(t=g(t));var n=t.pagePath+".html";n=n.substring(1,n.length),__wxConfig.page&&__wxConfig.page[n]&&(t.pageTitle=__wxConfig.page[n].window.navigationBarTitleText),e.request({url:f.apiDir.member+"/login-user/behavior-event/save",method:"POST",data:{pageTitle:t.pageTitle,eventSourceType:"page",sessionId:c.get("visitorId"),eventType:"page-enter",pagePath:t.pagePath,pageParameters:t.eventParameter?t.eventParameter:"",eventSourceName:c.get("sourcePath")}}).then((function(){"/pages/registered/registered"!=t.pagePath&&c.put("sourcePath",t.pagePath)}))},m=function(){var e=getCurrentPages(),t=e[e.length-1];return t.route?"/"+t.route:""};function h(e,t){var n={},r=new Date(e);r.setDate(r.getDate()+t);var a=r.getDay(),o=r.getFullYear(),i=r.getMonth()+1<10?"0"+(r.getMonth()+1):r.getMonth()+1,u=r.getDate()<10?"0"+r.getDate():r.getDate();return n.time=o+"-"+i+"-"+u,n.week=["周日","周一","周二","周三","周四","周五","周六"][a],n}function v(e,t){return(Array(t).join(0)+e).slice(-t)}var b=function(e){return(e=e.toString())[1]?e:"0"+e};function w(e){var t,n={times:1,num:0};if(t=e,Math.floor(t)===t)return n.num=e,n;var r=e+"",a=r.indexOf("."),o=r.substr(a+1).length,i=Math.pow(10,o),u=parseInt(e*i+.5,10);return n.times=i,n.num=u,n}function y(e,t,n){var r=w(e),a=w(t),o=r.num,i=a.num,u=r.times,s=a.times,c=u>s?u:s;switch(n){case"add":return(u===s?o+i:u>s?o+i*(u/s):o*(s/u)+i)/c;case"subtract":return(u===s?o-i:u>s?o-i*(u/s):o*(s/u)-i)/c;case"multiply":return o*i/(u*s);case"divide":return o/i*(s/u)}}e.exports={saveLogInfo:function(e,t){if(!(t.url&&t.url.indexOf("/client-tracing/info/save")>0)){var n,r,a,o=wx.getSystemInfoSync(),i=wx.getAccountInfoSync();console.log("acount:",i),t.header&&(n=JSON.stringify(t.header)),t.payload&&(r=JSON.stringify(t.payload)),t.errorStack&&(a=JSON.stringify(t.errorStack)),e({url:f.apiDir.member+"/client-tracing/info/save",method:"POST",data:{userId:c.get("userCode"),module:t.module,message:t.message,additions:{requestUrl:t.url,requestMethod:t.method,payload:r,requestHeaders:n,wxVersion:o.version,wxLibraryVersion:o.SDKVersion,os:o.system+"/"+i.miniProgram.envVersion+"/"+i.miniProgram.version,errorStack:a}}})}},getLandingPageInfo:function(e,t){return new Promise((function(n,r){e.request({method:"POST",url:f.apiDir.member+"/external-link/fetch-landing-page-info?scene="+t.scene}).then((function(a){if("SUCCESS"==a.status){console.log(a.content);var o=a.content;for(var i in o.pageParameters&&o.pageParameters.previewCode&&((void 0).data.previewCode=o.pageParameters.previewCode),o.pageParameters)t[i]=o.pageParameters[i];t.pageParameters=o.pageParameters,t.pagePath=o.pagePath,p(e,{pagePath:m(),params:t}),n(t)}else r()}))}))},getCurrentPath:m,jumpPage:function(e,t){var n=(new Date).getTime();t.params&&(t=g(t)),e.request({url:f.apiDir.member+"/login-user/behavior-event/save",method:"POST",data:{userId:c.get("userId"),batchCode:c.get("visitorId"),event:"jump",eventTime:n,pagePath:t.pagePath,stayDuration:n-d,eventParameter:t.eventParameter?t.eventParameter:""}})},enterPage:p,exitPage:function(e,t){t.params&&(t=g(t)),e.request({url:f.apiDir.member+"/login-user/behavior-event/save",method:"POST",data:{eventSourceType:"page",sessionId:c.get("visitorId"),eventType:"page-exit",pagePath:t.pagePath,pageParameters:t.eventParameter?t.eventParameter:"",eventSourceName:c.get("sourcePath")}})},formatTime:function(e){var t=e.getFullYear(),n=e.getMonth()+1,r=e.getDate(),a=e.getHours(),o=e.getMinutes(),i=e.getSeconds();return[t,n,r].map(l).join("/")+" "+[a,o,i].map(l).join(":")},formatTimeTwo:function(e){var t=new Date(e),n=t.getFullYear(),r=t.getMonth()+1;r=r<10?"0"+r:r;var a=t.getDate();a=a<10?"0"+a:a;var o=t.getHours();o=o<10?"0"+o:o;var i=t.getMinutes(),u=t.getSeconds();return n+"-"+r+"-"+a+" "+o+":"+(i=i<10?"0"+i:i)+":"+(u<10?"0"+u:u)},uuid:function(){for(var e=[],t="0123456789abcdef",n=0;n<36;n++)e[n]=t.substr(Math.floor(16*Math.random()),1);return e[14]="4",e[19]=t.substr(3&e[19]|8,1),e[8]=e[13]=e[18]=e[23]="-",e.join("")},refreshToken:function(e,t){e.request({url:"/token/refresh",method:"POST",data:{userId:c.get("userId"),batchCode:t.refreshToken}}).then((function(e){console.log(e)}))},checkMembers:function(e){return new Promise((function(t,n){e.login().then((function(n){e.globalData.isMember?t(!0):(wx.navigateTo({url:"/pages/registered/registered?url="+m()}),t(!1))}),(function(e){t(!1),wx.navigateTo({url:"/pages/registered/registered?url="+m()})}))}))},addEventRecord:function(e,t){t.params&&(t=g(t)),d=(new Date).getTime(),e.request({url:f.apiDir.member+"/login-user/behavior-event/save",method:"POST",data:{pageTitle:t.pageTitle,eventSourceType:t.eventSourceType?t.eventSourceType:"btn",sessionId:c.get("visitorId"),eventType:t.operationType,eventTime:d,pagePath:t.pagePath,pageParameters:t.eventParameter?t.eventParameter:"",eventSourceName:t.eventName}})},formatDate:function(e,t){var n=e.getFullYear(),r=e.getMonth()+1,a=e.getDate();return"cn"==t?n+"年"+r+"月"+a+"日 ":[n,r,a].map(l).join("-")},getDates:function(e,t){for(var n=[],r=0;r<e;r++){var a=h(t,r);n.push(a)}return n},getWeek:function(e){var t=864e5,n=e.getDay();e.setHours(0),e.setMinutes(0),e.setSeconds(0),e.setMilliseconds(0);var r=e.getTime()-(n-1)*t,a=e.getTime()+(7-n)*t,o=r-1728e5,i=a+864e5,u=new Date(r).getMonth()+1,s=new Date(a).getMonth()+1,c=new Date(r).getDate(),f=new Date(a).getDate();u<10&&(u="0"+u),s<10&&(s="0"+s),c<10&&(c="0"+c),f<10&&(f="0"+f);var l=u+"."+c,d=s+"."+f,g=new Map;return g.stime=r,g.etime=a,g.stext=l,g.etext=d,g.last=o,g.next=i,g.text=l+"-"+d,g},share:function(e){var t,r="";return c.get("shareCode")&&(r="?sharer="+c.get("shareCode")),t=e?"/pages/index/index"+r:m()+r,console.log(t),{title:"我正在星云秘境收取能量，请帮我助力🙏",path:t,imageUrl:n(53541)}},formatTimeNumber:function(e){var t=Math.floor(e%864e5/36e5),n=Math.floor(e%36e5/6e4),r=Math.floor(e%6e4/1e3);return v(t,2)+":"+v(n,2)+":"+v(r,2)},debounce:function(e,t){var n,r=t||1e3;return function(){clearTimeout(n);var t=this,a=arguments[0];n=setTimeout((function(){e.call(t,a)}),r)}},throttle:function(e,t){var n=0,r=t||300;return function(){var t=this,a=new Date;a-n>r&&(e.call(t,arguments[0]),n=a)}},addShareEvent:function(e,t,n){e.request({url:f.apiDir.member+"/login-user/share-event/save",method:"POST",data:{contentUri:n.contentUri?n.contentUri:m(),contentName:n.contentName,contentType:n.contentType?n.contentType:"page",shareType:n.shareType?n.shareType:"to-friends",sharer:n.sharer?n.sharer:c.get("user").unionId}})},closeLoading:function(e){setTimeout((function(){e.clear()}),400)},isReLoadCache:function(e,t,n){return new Promise((function(r,a){t.request({url:"/widget/elementModels/getVersion?pageName="+e}).then((function(e){"SUCCESS"===e.status&&(n.data._version?n.data._version!=e.content?r():a():(n.data._version=e.content,a()))}))}))},getDateDiff:function(e){var t=36e5,n=24*t,r=(new Date).getTime()-e,a=r/2592e6,o=r/(7*n),i=r/n,u=r/t,s=r/6e4;return a>=1?parseInt(a)+"个月前":o>=1?parseInt(o)+"周前":i>=1?parseInt(i)+"天前":u>=1?parseInt(u)+"个小时前":s>=1?parseInt(s)+"分钟前":"刚刚"},addQueryString:function(e,t){var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{encode:!0},r=e.split("?"),a=(0,o.default)(r,2),u=a[0],c=a[1],f=i.default.stringify(s(s({},c?i.default.parse(c):{}),t),n);return f?(/^(pages\/|packages\/)/g.test(u)?"/":"")+"".concat(u,"?").concat(f):e},getNavInfos:function(){var e,t=wx.getSystemInfoSync(),n=1177===(e=wx.getLaunchOptionsSync()).scene||1175===e.scene?{width:0,height:0,top:0,left:0,right:0,bottom:0}:wx.getMenuButtonBoundingClientRect(),r=t.statusBarHeight,a=n.top-r,o=n.height,i=o+2*a,u=t.screenWidth-n.left+10;return console.log("menuInfo",n),{contentWidth:n.left,contentHeight:i,statusHeight:r,totalHeight:i+r,menuTop:a,menuWidth:n.width,menuHeight:o,contentMR:u,isCustomNavigation:t.screenHeight===t.windowHeight||Math.abs(i+r+t.windowHeight-t.screenHeight)>10}},getTimes:function(){var e=new Date,t=e.getFullYear(),n=parseInt(e.getMonth())+1,r=e.getDate(),a=e.getHours(),o=t+"/"+b(n)+"/"+b(r)+" "+a+":00:00";return new Date(o).getTime()+0},checkUserSystemVersion:function(){return function(e,t){e=e.split("."),t=t.split(".");for(var n=Math.max(e.length,t.length);e.length<n;)e.push("0");for(;t.length<n;)t.push("0");for(var r=0;r<n;r++){var a=parseInt(e[r]),o=parseInt(t[r]);if(a>o)return 1;if(a<o)return-1}return 0}(wx.getSystemInfoSync().SDKVersion,"2.27.0")>=0},add:function(e,t){return y(e,t,"add")},subtract:function(e,t){return y(e,t,"subtract")},multiply:function(e,t){return y(e,t,"multiply")},divide:function(e,t){return y(e,t,"divide")}}}}]);
//# sourceMappingURL=subpackage_common.js.map 
 			}); 
		__wxRoute = 'packages/school-days/components/navbar/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/school-days/components/navbar/index.js';	define("packages/school-days/components/navbar/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[6452],{21942:(a,t,e)=>{e(18720);var n=e(65241);Component({properties:{navbarData:{type:Object,value:{},observer:function(a,t){}}},data:{height:"",navbarData:{showCapsule:1}},attached:function(){var a=this,t=getCurrentPages();t&&t.length>1?this.data.navbarData.showBackIcon=!0:this.data.navbarData.showBackIcon=!1,this.setData({navbarData:this.data.navbarData}),n.getSystemInfo().then((function(t){a.setData({height:t.navHeight,navTop:t.navTop,ios:t.ios})}))},methods:{showMenu:function(a){this.setData({share:"1"==a.share,backIcon:this.data.navbarData.backIcon})},_navback:function(){var a=getCurrentPages();console.log(a),a&&a.length>1?wx.navigateBack():this._backhome()},_backhome:function(){wx.reLaunch({url:this.properties.navbarData.backUrl||"/pages/index/index"})}}})},18720:(a,t,e)=>{e.r(t)}},a=>{a.O(0,[1216,9351,9373],(()=>(21942,a(a.s=21942)))),a.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("packages/school-days/components/navbar/index.js");
 		__wxRoute = 'packages/school-days/pages/index/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/school-days/pages/index/index.js';	define("packages/school-days/pages/index/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[4975],{80408:(e,t,a)=>{"use strict";var n=a(19193),s=n(a(80843));a(24901);var r=n(a(36464)),o=n(a(53296));function i(e,t){(null==t||t>e.length)&&(t=e.length);for(var a=0,n=new Array(t);a<t;a++)n[a]=e[a];return n}function c(e,t){var a=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),a.push.apply(a,n)}return a}function u(e){for(var t=1;t<arguments.length;t++){var a=null!=arguments[t]?arguments[t]:{};t%2?c(Object(a),!0).forEach((function(t){(0,s.default)(e,t,a[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(a)):c(Object(a)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(a,t))}))}return e}var l=a(9092).utmEvent,p=getApp(),g=p.globalData.topH,h=a(63666),d=a(6143),m=a(88508),f=a(65241),b=a(81150);Page({data:{topH:g,show:!1,navbarData:{showCapsule:1,share:!1,background:"transparent",title:""},lastWeekAwardObj:{},awardList:[],xyGamingPopStatus:"init",rulePopStatus:"close",abnormalPopStatus:"close",historyWeekObj:{},prizeList:[],showPrizeDetail:!1,assistancePopStatus:!1,isSubscribe:!1,abnormal:!1,currentSwiper:0,prizeList_init:[],newMember:!1,guidancePop:"init",guidanceNum:"tip1"},previewPrizeDetail:function(e){var t=this;if(1154==p.globalData.scene)(0,r.default)("请前往小程序使用完整服务");else{var a=e.currentTarget.dataset.item;b.checkMember({newMember:this.data.newMember}).then((function(){t.setData({showPrizeDetail:!0,currentPizeObj:a})}),(function(){t.data.newMember=!0,wx.navigateTo({url:"/pages/my/register/index"})}))}},hidePrizeDetail:function(){this.setData({showPrizeDetail:!1})},swiperChange:function(e){this.setData({currentSwiper:e.detail.current})},agree:function(){this.setData({rulePopStatus:"close"}),m.put("rulePopStatus",this.data.rulePopStatus),this.checkPopStatus(),o.default.addEventRecord(h,{eventName:"agree-game-rule-change",operationType:"btn_click",eventSourceType:"btn",pagePath:o.default.getCurrentPath()})},disagree:function(){o.default.addEventRecord(h,{eventName:"disagree-game-rule-change",operationType:"btn_click",eventSourceType:"btn",pagePath:o.default.getCurrentPath()}),this.setData({rulePopStatus:"close"}),wx.switchTab({url:"/pages/index/index"})},openRule:function(){this.setData({rulePopStatus:"close"}),m.put("rulePopStatus",this.data.rulePopStatus)},hideExchange:function(){this.setData({exchangepop:!1})},exchange:function(){var e=this;o.default.addEventRecord(h,{eventName:"exchange",operationType:"btn_click",eventSourceType:"btn",pagePath:o.default.getCurrentPath()}),h.request({url:d.apiDir.member+"/campaign/use-point",method:"POST",data:{}}).then((function(t){"SUCCESS"===t.status?(e.getQualiQuantity(),wx.navigateTo({url:"/packages/school-days/pages/game/h5"})):wx.showToast({title:t.errorMsg,icons:"error"})}))},closeGuidance:function(){this.setData({guidancePop:"close"}),m.put("guidancePop",this.data.guidancePop)},openGuidance:function(){if(1154!=p.globalData.scene)if("not_start"!=this.data.obj.status)if("end"!=this.data.obj.status){var e=m.get("guidancePop");console.log(e),"close"!==e?(this.setData({guidancePop:"open"}),m.put("guidancePop",this.data.guidancePop)):this.start()}else wx.showToast({title:"活动已结束",icons:"error"});else wx.showToast({title:"活动未开始",icons:"error"});else wx.showToast({title:"请前往小程序使用完整服务",icons:"error"})},changeGuidance:function(e){var t=this,a=e.currentTarget.dataset.last;"tip3"==a?(this.setData({guidancePop:"close",guidanceNum:"tip1"}),m.put("guidancePop",this.data.guidancePop),setTimeout((function(){t.start()}),200)):this.setData({guidanceNum:a})},start:function(){var e=this;1154!=p.globalData.scene?"not_start"!=this.data.obj.status?"end"!=this.data.obj.status?b.checkMember({newMember:this.data.newMember}).then((function(){e.data.quantity<=0?e.setData({exchangepop:!0}):e.data.obj?(wx.navigateTo({url:"/packages/school-days/pages/game/h5"}),o.default.addEventRecord(h,{eventName:"start_game",operationType:"btn_click",eventSourceType:"btn",pagePath:o.default.getCurrentPath()})):wx.showToast({title:"游戏配置异常",icon:"error"})}),(function(){e.data.newMember=!0,wx.navigateTo({url:"/pages/my/register/index"})})):wx.showToast({title:"活动已结束",icons:"error"}):wx.showToast({title:"活动未开始",icons:"error"}):wx.showToast({title:"请前往小程序使用完整服务",icons:"error"})},onReady:function(){},onLoad:function(e){var t=this;this.data.time=(new Date).getTime(),this.getConfig(),this.initPop(),console.log("onLoad"),l(p,e),this.data.options=e,1154==p.globalData.scene?this.setData({prizeList:this.data.prizeList_init}):f.login(!1).then((function(){if(t.checkSubscribedMessages(),e.scene)console.log("scene"+e.scene),o.default.getLandingPageInfo(h,e).then((function(e){t.data.options=e;var a={query:u({},e),path:o.default.getCurrentPath()};f.loginRecord(a),t.setData({assistancePopStatus:!0})}));else{if(e.sharer){console.log("sharer"+e.sharer);var a="";for(var n in e)a+="&"+n+"="+e[n];a.length>1&&(a="?"+a.substring(1,a.length)),console.log(a);var s={landingPageUrl:o.default.getCurrentPath()+a,openMethod:p.globalData.scene,pageParams:e.pageParams,sharerId:e.sharer,path:o.default.getCurrentPath()};f.loginRecord(s,!0),t.setData({assistancePopStatus:!0})}else f.isMember()&&t.checkPopStatus();o.default.enterPage(h,{pagePath:o.default.getCurrentPath(),params:e})}}))},initPop:function(){m.get("abnormalPopStatus")?this.data.abnormalPopStatus=m.get("abnormalPopStatus"):this.data.abnormalPopStatus="init",m.get("rulePopStatus"),this.data.rulePopStatus="close"},onShow:function(){var e=this;console.log("onShow");var t=getCurrentPages(),a=t[t.length-1];console.log(a.options);var n=a.options;setTimeout((function(){f.login().then((function(){b.checkMember({inviter:n.sharer,newMember:e.data.newMember}).then((function(){e.getQualiQuantity(),e.data.newMember=!1,e.data.assistancePopStatus||e.checklastWeekAward()}))}))}),400)},getQualiQuantity:function(){var e=this;h.request({url:d.apiDir.member+"/campaign/game/get-quali-quantity",method:"GET"}).then((function(t){"SUCCESS"===t.status&&e.setData({quantity:t.content})}))},checkGameAbnormal:function(){},checklastWeekAward:function(){if(m.get("showRankingPop")){var e=m.get("showRankingPop"),t=(new Date).getTime();console.log(e),o.default.getWeek(new Date(Number(e))).next<t?this.getlastWeekAward():this.checkPopStatus()}else this.getlastWeekAward()},getlastWeekAward:function(){var e=this;h.request({url:d.apiDir.member+"/campaign/get-last-week-award",method:"GET"}).then((function(t){"SUCCESS"===t.status&&t.content?(console.log(t.content),e.setData({lastWeekAwardObj:t.content,showRankingPop:"show"})):e.checkPopStatus()}))},closeRankingPop:function(){var e=(new Date).getTime();m.put("showRankingPop",e),this.setData({showRankingPop:e}),this.checkPopStatus()},openAbnormalPop:function(){this.setData({abnormalPopStatus:"open"}),m.put("abnormalPopStatus",this.data.abnormalPopStatus)},closeAbnormalPop:function(){o.default.addEventRecord(h,{eventName:"confirm-game-notice-change",operationType:"btn_click",eventSourceType:"btn",pagePath:o.default.getCurrentPath()}),this.setData({abnormalPopStatus:"close"}),m.put("abnormalPopStatus",this.data.abnormalPopStatus),this.checkPopStatus()},checkPopStatus:function(){console.log("助力-黑名单-更新游戏规则-活动玩法引导"),"init"==this.data.abnormalPopStatus||"open"==this.data.abnormalPopStatus?this.openAbnormalPop():"init"!=this.data.rulePopStatus&&"open"!=this.data.rulePopStatus||this.openRule()},checkSubscribedMessages:function(){var e=this,t=d.getTemplateIds();h.request({url:d.apiDir.member+"/wechat/miniprogram/check-subscribed-messages",method:"GET",data:{templateId:t[0]}}).then((function(t){"SUCCESS"===t.status&&e.setData({isSubscribe:t.content})}))},closeAssistance:function(){var e=this;this.setData({assistancePopStatus:!1}),f.login().then((function(){f.isMember()&&e.checklastWeekAward()}))},assistance:function(){var e=this,t=this;b.checkMember({newMember:this.data.newMember}).then((function(a){var n;n=a&&a.card_rank?{inviterCode:e.data.options.sharer||e.data.options.memberCode,memberLevel:a.card_rank}:{inviterCode:e.data.options.sharer||e.data.options.memberCode},h.request({url:d.apiDir.member+"/campaign/assistance",method:"POST",data:n}).then((function(e){"SUCCESS"===e.status?wx.showToast({title:"助力成功",icon:"success",success:function(){t.setData({assistancePopStatus:!1}),t.checklastWeekAward()}}):wx.showToast({title:e.errorMsg,icon:"error",success:function(){t.setData({assistancePopStatus:!1}),t.checklastWeekAward()}})}))}),(function(){e.data.newMember=!0,wx.navigateTo({url:"/pages/my/register/index"})}))},getprizeConfig:function(){var e=this;h.request({url:d.apiDir.member+"/config-service/get-value?key=summer-jungle.game.prize.config",method:"GET"}).then((function(t){"SUCCESS"===t.status&&e.setData({prizeList:t.content})}))},getAwardInfo:function(e){var t=this;h.request({url:d.apiDir.member+"/campaign/"+e+"/get-award-info",method:"GET"}).then((function(e){"SUCCESS"==e.status?e.content&&t.setData({showGift:e.content}):wx.showToast({title:e.errorMsg,icon:"error"})}))},getConfig:function(){var e=this;h.request({url:d.apiDir.member+"/campaign/get-config",method:"GET"}).then((function(t){"SUCCESS"==t.status?t.content?e.setData({obj:t.content}):wx.showToast({title:"暂无配置数据",icon:"error"}):wx.showToast({title:t.errorMsg,icon:"error"})}))},parseGame:function(e){return new Promise((function(t,a){function n(){var e=["boxStr","30XTRZbv","6842oDdLIB","318iWgdCo","56472vAvcFf","136472yTiZze","1181044atTwKx","522OTSErA","14aIAMLk","4250367vwAwnq","split","2222826tvOHtF","1964680raJIeg"];return(n=function(){return e})()}var s=r;function r(e,t){var a=n();return(r=function(e,t){return a[e-=478]})(e,t)}if(function(e,t){for(var a=r,n=e();;)try{if(528668==-parseInt(a(482))/1+parseInt(a(480))/2*(parseInt(a(481))/3)+-parseInt(a(484))/4+-parseInt(a(490))/5+-parseInt(a(489))/6*(-parseInt(a(486))/7)+parseInt(a(483))/8*(-parseInt(a(485))/9)+-parseInt(a(479))/10*(-parseInt(a(487))/11))break;n.push(n.shift())}catch(e){n.push(n.shift())}}(n),""!==e.boxStr){var o=e.boxStr[s(488)](",");if(o.length>2){var c,u=o[0],l=function(e,t){var a="undefined"!=typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(!a){if(Array.isArray(e)||(a=function(e,t){if(e){if("string"==typeof e)return i(e,t);var a=Object.prototype.toString.call(e).slice(8,-1);return"Object"===a&&e.constructor&&(a=e.constructor.name),"Map"===a||"Set"===a?Array.from(e):"Arguments"===a||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a)?i(e,t):void 0}}(e))||t&&e&&"number"==typeof e.length){a&&(e=a);var n=0,s=function(){};return{s,n:function(){return n>=e.length?{done:!0}:{done:!1,value:e[n++]}},e:function(e){throw e},f:s}}throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}var r,o=!0,c=!1;return{s:function(){a=a.call(e)},n:function(){var e=a.next();return o=e.done,e},e:function(e){c=!0,r=e},f:function(){try{o||null==a.return||a.return()}finally{if(c)throw r}}}}(o);try{for(l.s();!(c=l.n()).done;)u!==c.value&&(u="0")}catch(e){l.e(e)}finally{l.f()}"0"!==u&&(e[s(478)]+=",0")}}h.request({url:d.apiDir.member+"/campaign/pre",method:"POST",data:{boxScore:h.encodeBase64(e.boxStr),preCode:e.preCode}}).then((function(e){if("SUCCESS"===e.status){var n={},s=i;function i(e,t){var a=c();return(i=function(e,t){return a[e-=358]})(e,t)}function c(){var e=["42ajawmZ","content","header","12925VzwqdB","encodeBase64","362380qUpZjW","1588796zzpPmD","140wWcpsH","162IhNOxF","decodeBase64","10046152NVMZZo","24GUZhyA","substring","1424958MUpMaM","1452ykXQqx","6516SbKIPa","160775QzkXNh"];return(c=function(){return e})()}for(var r in function(e,t){for(var a=i,n=e();;)try{if(752867==parseInt(a(359))/1+-parseInt(a(367))/2*(parseInt(a(358))/3)+parseInt(a(374))/4*(parseInt(a(363))/5)+-parseInt(a(373))/6*(-parseInt(a(360))/7)+-parseInt(a(370))/8+-parseInt(a(368))/9*(parseInt(a(365))/10)+parseInt(a(366))/11*(parseInt(a(371))/12))break;n.push(n.shift())}catch(e){n.push(n.shift())}}(c),e[s(361)]){var o=r[s(372)](2,r.length);n[s(362)]=h[s(364)](h[s(369)](o)+"|"+e[s(361)][r])}t(n.header)}else a()}))}))},result:function(e){var t=this;this.getConfig();var a={};this.parseGame(e).then((function(n){a.salt=n,h.request({url:d.apiDir.member+"/campaign/submit-score",method:"POST",data:e,header:a}).then((function(e){"SUCCESS"==e.status?t.setData({show:!0,resultObj:e.content}):wx.showToast({title:"游戏数据提交异常",icon:"error"})}))}))},laodQrcode:function(e){var t=this;h.request({url:d.apiDir.member+"/campaign/"+e.awardCode+"/get-qrcode",method:"GET"}).then((function(e){"SUCCESS"==e.status?t.setData({qrcode:"data:image/png;base64, "+e.content}):wx.showToast({title:"核销码异常",icon:"error"})}))},goRanking:function(){var e=this;1154==p.globalData.scene?(0,r.default)("请前往小程序使用完整服务"):b.checkMember({newMember:this.data.newMember}).then((function(){if(e.data.isSubscribe)wx.navigateTo({url:"/packages/school-days/pages/game/rankingList"});else{var t=e,a=d.getTemplateIds();wx.getSetting({withSubscriptions:!0,success:function(e){console.log(e.subscriptionsSetting);var n=e.subscriptionsSetting;n.mainSwitch?void 0!==n.itemSettings&&n.itemSettings[a[0]]?(h.request({url:d.apiDir.member+"/wechat/miniprogram/subscribed-messages/save",method:"POST",data:{templateIds:d.getTemplateIds()}}).then((function(e){"SUCCESS"==e.status&&t.setData({isSubscribe:!0})})),wx.navigateTo({url:"/packages/school-days/pages/game/rankingList"})):wx.requestSubscribeMessage({tmplIds:d.getTemplateIds(),success:function(){h.request({url:d.apiDir.member+"/wechat/miniprogram/subscribed-messages/save",method:"POST",data:{templateIds:d.getTemplateIds()}}).then((function(e){"SUCCESS"==e.status&&t.setData({isSubscribe:!0})})),wx.navigateTo({url:"/packages/school-days/pages/game/rankingList"})},fail:function(){}}):wx.showModal({title:"提示",content:"检测到您没打开消息通知功能权限，是否去设置打开？",success:function(e){e.confirm?(console.log("用户点击确定"),wx.openSetting({success:function(e){console.log(e)}})):e.cancel&&console.log("用户点击取消")}})}})}}),(function(){e.data.newMember=!0,wx.navigateTo({url:"/pages/my/register/index"})}))},goHome:function(){1154==p.globalData.scene?(0,r.default)("请前往小程序使用完整服务"):wx.switchTab({url:"/pages/index/index",success:function(e){},fail:function(){},complete:function(){}})},goRule:function(){var e=this;1154==p.globalData.scene?(0,r.default)("请前往小程序使用完整服务"):b.checkMember({newMember:this.data.newMember}).then((function(){wx.navigateTo({url:"/packages/school-days/pages/game/rule"})}),(function(){e.data.newMember=!0,wx.navigateTo({url:"/pages/my/register/index"})}))},gocouponGift:function(){var e=this;1154==p.globalData.scene?(0,r.default)("请前往小程序使用完整服务"):b.checkMember({newMember:this.data.newMember}).then((function(){h.request({url:d.apiDir.member+"/campaign/accept-game-award",method:"POST"}).then((function(e){"SUCCESS"==e.status&&(0,r.default)("领取成功请稍后前往礼品中心查看")}))}),(function(){e.data.newMember=!0,wx.navigateTo({url:"/pages/my/register/index"})}))},goGift:function(){var e=this;1154==p.globalData.scene?(0,r.default)("请前往小程序使用完整服务"):(this.setData({show:!1}),b.checkMember({newMember:this.data.newMember}).then((function(){wx.navigateTo({url:"/packages/school-days/pages/game/myprize"})}),(function(){e.data.newMember=!0,wx.navigateTo({url:"/pages/my/register/index"})})))},changeForNew:function(){var e=this;1154==p.globalData.scene?(0,r.default)("请前往小程序使用完整服务"):b.checkMember({newMember:this.data.newMember}).then((function(){wx.navigateTo({url:"/packages/school-days/pages/change-for-new/index"})}),(function(){e.data.newMember=!0,wx.navigateTo({url:"/pages/my/register/index"})}))},getAssistanceRecord:function(){var e=this;1154==p.globalData.scene?(0,r.default)("请前往小程序使用完整服务"):b.checkMember({newMember:this.data.newMember}).then((function(){wx.navigateTo({url:"/packages/school-days/pages/game/assistanceRecord"})}),(function(){e.data.newMember=!0,wx.navigateTo({url:"/pages/my/register/index"})}))},goShare:function(){var e=this;1154==p.globalData.scene?(0,r.default)("请前往小程序使用完整服务"):(o.default.addEventRecord(h,{eventName:"game-index-to-poster",operationType:"btn_click",eventSourceType:"btn",pagePath:o.default.getCurrentPath()}),b.checkMember({newMember:this.data.newMember}).then((function(){wx.navigateTo({url:"/packages/school-days/pages/game/poster"})}),(function(){e.data.newMember=!0,wx.navigateTo({url:"/pages/my/register/index"})})))},goPoster:function(){o.default.addEventRecord(h,{eventName:"score-pop-to-poster",operationType:"btn_click",eventSourceType:"btn",pagePath:o.default.getCurrentPath()}),this.setData({show:!1}),wx.navigateTo({url:"/packages/school-days/pages/game/poster"})},onClickHide:function(){this.setData({show:!1})},onShareAppMessage:function(e){o.default.addShareEvent(h,p,{contentName:"FILAKIDS开学季蝶翼首页"});var t=a(29639);return{title:"我正在收取轻赴能量值，请帮我助力🙏赢2000元现金券",path:"packages/school-days/pages/index/index?pageParams=gaming_index&sharer="+m.get("user").code,imageUrl:t}},onShareTimeline:function(){return o.default.addShareEvent(h,p,{contentName:"FILAKIDS开学季蝶翼首页",shareType:"to-moments"}),{title:"我正在收取轻赴能量值，请帮我助力🙏赢2000元现金券",query:"shareSource=pyq&pageParams=gaming_pyq&sharer="+m.get("user").code,imageUrl:a(68386)}}})},24901:(e,t,a)=>{"use strict";a.r(t)},68386:(e,t,a)=>{e.exports=a.p+"assets/pyq_share.188f3f8197def35f6924e93551a8b2e3.jpg"}},e=>{e.O(0,[1216,9351,9373],(()=>(80408,e(e.s=80408)))),e.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("packages/school-days/pages/index/index.js");
 		__wxRoute = 'packages/school-days/pages/game/h5';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/school-days/pages/game/h5.js';	define("packages/school-days/pages/game/h5.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[2144],{74728:(e,t,r)=>{var o=r(19193);r(14578);var a=o(r(53296)),n=o(r(36464));function l(e,t){(null==t||t>e.length)&&(t=e.length);for(var r=0,o=new Array(t);r<t;r++)o[r]=e[r];return o}var u=r(6143),c=r(88508),i=r(63666);Page({data:{},onReady:function(){},onLoad:function(e){var t=this;a.default.enterPage(i,{pagePath:a.default.getCurrentPath(),params:e}),wx.setNavigationBarColor({frontColor:"#ffffff",backgroundColor:"#72A4E3"}),wx.setBackgroundColor({backgroundColor:"#72A4E3"}),wx.setBackgroundColor({backgroundColorTop:"#72A4E3",backgroundColorBottom:"#72A4E3"}),console.log("game start");var r=getCurrentPages(),o=r[r.length-2];if(o&&o.data.obj){var s,f="",d=function(e,t){var r="undefined"!=typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(!r){if(Array.isArray(e)||(r=function(e,t){if(e){if("string"==typeof e)return l(e,t);var r=Object.prototype.toString.call(e).slice(8,-1);return"Object"===r&&e.constructor&&(r=e.constructor.name),"Map"===r||"Set"===r?Array.from(e):"Arguments"===r||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)?l(e,t):void 0}}(e))||t&&e&&"number"==typeof e.length){r&&(e=r);var o=0,a=function(){};return{s:a,n:function(){return o>=e.length?{done:!0}:{done:!1,value:e[o++]}},e:function(e){throw e},f:a}}throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}var n,u=!0,c=!1;return{s:function(){r=r.call(e)},n:function(){var e=r.next();return u=e.done,e},e:function(e){c=!0,n=e},f:function(){try{u||null==r.return||r.return()}finally{if(c)throw n}}}}(o.data.obj.schoolBagScore);try{for(d.s();!(s=d.n()).done;){var g=s.value;f+=g+","}}catch(e){d.e(e)}finally{d.f()}f.length>1&&(f=f.substring(0,f.length-1)),i.request({url:u.apiDir.member+"/campaign/get-pre-code",method:"GET"}).then((function(r){if("SUCCESS"===r.status){var a=c.get("token");a&&(a=a.replace("Bearer ","")),t.setData({obj:o.data.obj,mh:f,preCode:r.content,t:a}),t.setData({score:e.score,date:(new Date).getTime(),webUrl:u.env.webUrl}),console.log(t.data.webUrl+"?lt="+t.data.obj.stairsScore+"&jb="+t.data.obj.goldScore+"&mh="+t.data.mh+"&preCode="+r.content+"&t="+a+"&v="+t.data.date)}else(0,n.default)(r.errorMsg)}))}},onShow:function(){},message:function(e){console.log(e.detail.data[0]);var t=getCurrentPages();t&&t[t.length-2].result(e.detail.data[0])}})},14578:(e,t,r)=>{r.r(t)}},e=>{e.O(0,[1216,9351,9373],(()=>(74728,e(e.s=74728)))),e.O()}]);
//# sourceMappingURL=h5.js.map 
 			}); 	require("packages/school-days/pages/game/h5.js");
 		__wxRoute = 'packages/school-days/pages/game/myprize';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/school-days/pages/game/myprize.js';	define("packages/school-days/pages/game/myprize.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[8567],{46812:(e,t,a)=>{var s=a(19193);a(62170);var o=s(a(53296)),c=s(a(36464)),n=a(9092).utmEvent,i=getApp(),r=a(63666),d=a(53296),u=a(6143),l=i.globalData.topH;Page({data:{myprizeList:[],nvabarData:{showCapsule:1,title:"",background:"transparent",titleColor:"#fff",showHomeIcon:!0,backUrl:"/packages/school-days/pages/index/index"},navHeight:l,crruntobj:{}},onLoad:function(e){n(i,e),this.getList(),o.default.enterPage(r,{pagePath:o.default.getCurrentPath(),params:e})},getprizeConfig:function(){var e=this;r.request({url:u.apiDir.member+"/config-service/get-value?key=summer-jungle.game.prize.config",method:"GET"}).then((function(t){"SUCCESS"===t.status&&e.setData({prizeList:t.content})}))},getList:function(){var e=this;r.request({url:u.apiDir.member+"/campaign/get-game-award",method:"GET"}).then((function(t){"SUCCESS"===t.status&&t.content&&e.setData({myprizeList:t.content})}))},goDetail:function(e){var t=e.currentTarget.dataset.item;if("Physical"==e.currentTarget.dataset.type){var a={};t.contactAddress&&(a={contactAddress:t.contactAddress,contactMobile:t.contactMobile,contactName:t.contactName}),this.setData({showExchangePop:!0,crruntobj:t,addressObj:a})}else wx.navigateTo({url:"/pages/my/coupon/index"})},closeExchangePop:function(){this.setData({showExchangePop:!1})},bindAddressPicker:function(e){if("立即领取"===this.data.crruntobj.btnName){var t=this;wx.getSetting({success:function(e){void 0===e.authSetting["scope.address"]?(console.log("用户第一点击按钮，小程序还没有请求过通讯地址"),wx.chooseAddress({success:function(e){var a=e.provinceName+e.cityName+e.countyName+e.detailInfo;t.setData({"addressObj.contactName":e.userName,"addressObj.contactMobile":e.telNumber,"addressObj.contactAddress":a}),console.log("success",e)},fail:function(e){console.log("fail:",e)}})):!0===e.authSetting["scope.address"]?wx.chooseAddress({success:function(e){var a=e.provinceName+e.cityName+e.countyName+e.detailInfo;t.setData({"addressObj.contactName":e.userName,"addressObj.contactMobile":e.telNumber,"addressObj.contactAddress":a}),console.log("success",e)},fail:function(e){console.log("fail:",e)}}):!1===e.authSetting["scope.address"]&&wx.showModal({title:"温馨提示",content:"您需要授权后，才能使用收获地址功能，是否重新授权",confirmColor:"#ff2d4a",success:function(e){e.confirm?(wx.openSetting({success:function(e){console.log("设置success：",e.authSetting),!0===e.authSetting["scope.address"]&&wx.chooseAddress({success:function(e){var a=e.provinceName+e.cityName+e.countyName+e.detailInfo;t.setData({"addressObj.contactName":e.userName,"addressObj.contactMobile":e.telNumber,"addressObj.contactAddress":a}),console.log("success",e)},fail:function(e){}})},fail:function(e){console.log("设置fail:",e)}}),console.log("用户点击确定")):e.cancel}}),console.log("授权状态：",e)}})}},surechanges:function(){var e=this;if(this.data.addressObj&&this.data.addressObj.contactName){var t={awardCode:this.data.crruntobj.code,contactName:this.data.addressObj.contactName,contactMobile:this.data.addressObj.contactMobile,contactAddress:this.data.addressObj.contactAddress};c.default.loading({message:"兑换中...",forbidClick:!0}),r.request({url:u.apiDir.member+"/campaign/accept-award",method:"POST",data:t}).then((function(t){d.closeLoading(c.default),"SUCCESS"===t.status?(e.setData({showExchangePop:!1}),e.getList()):c.default.fail({duration:2e3,message:t.errorMsg})}))}else(0,c.default)("请添加地址")},onShow:function(){},onHide:function(){}})},62170:(e,t,a)=>{a.r(t)}},e=>{e.O(0,[1216,9351,9373],(()=>(46812,e(e.s=46812)))),e.O()}]);
//# sourceMappingURL=myprize.js.map 
 			}); 	require("packages/school-days/pages/game/myprize.js");
 		__wxRoute = 'packages/school-days/pages/game/rule';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/school-days/pages/game/rule.js';	define("packages/school-days/pages/game/rule.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[6838],{22731:(t,e,a)=>{a(24382);var o=a(9092).utmEvent,n=getApp(),s=a(63666),r=a(6143);Page({data:{show:!1,navbarData:{showCapsule:1,title:"活动规则",titleColor:"#ffffff",share:!1,background:"transparent",showHomeIcon:!0,backUrl:"/packages/school-days/pages/index/index"},awardList:[]},onReady:function(){},onLoad:function(t){o(n,t),this.getConfig(),utils.enterPage(s,{pagePath:utils.getCurrentPath(),params:t})},onShow:function(){},getConfig:function(){var t=this;s.request({url:r.apiDir.member+"/campaign/get-config",method:"GET"}).then((function(e){"SUCCESS"==e.status?e.content?t.setData({obj:e.content}):wx.showToast({title:"暂无配置数据",icon:"error"}):wx.showToast({title:e.errorMsg,icon:"error"})}))}})},24382:(t,e,a)=>{a.r(e)}},t=>{t.O(0,[1216,9351,9373],(()=>(22731,t(t.s=22731)))),t.O()}]);
//# sourceMappingURL=rule.js.map 
 			}); 	require("packages/school-days/pages/game/rule.js");
 		__wxRoute = 'packages/school-days/pages/game/rankingList';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/school-days/pages/game/rankingList.js';	define("packages/school-days/pages/game/rankingList.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[9491],{61224:(e,t,a)=>{var n=a(19193);a(55942);var o=n(a(36464)),i=n(a(65241)),s=n(a(53296)),r=a(9092).utmEvent,c=getApp(),g=a(6143),u=a(63666),l=a(81150),h=c.globalData,d=h.isiPhoneX,f=h.topH;Page({data:{isiPhoneX:d,navHeight:f,navbarData:{showCapsule:1,title:"",share:!1,titleColor:"#ffffff",background:"transparent",showHomeIcon:!0,backUrl:"/packages/school-days/pages/index/index"},currentWeekObj:{},WeekList:{},onRefresh:!1,pageNumber:1,pageSize:10,user:{},currentWeekTemp:[],gameConfig:{},newMember:!1,animation:null,rankingData:{},rankingType:"all",abnormal:!1},goRule:function(){var e=this;1154==c.globalData.scene?(0,o.default)("请前往小程序使用完整服务"):l.checkMember({newMember:this.data.newMember}).then((function(){wx.navigateTo({url:"/packages/school-days/pages/game/rule"})}),(function(){e.data.newMember=!0,wx.navigateTo({url:"/pages/my/register/index"})}))},goGift:function(){var e=this;1154==c.globalData.scene?(0,o.default)("请前往小程序使用完整服务"):(this.setData({show:!1}),l.checkMember({newMember:this.data.newMember}).then((function(){wx.navigateTo({url:"/packages/school-days/pages/game/myprize"})}),(function(){e.data.newMember=!0,wx.navigateTo({url:"/pages/my/register/index"})})))},getAssistanceRecord:function(){wx.navigateTo({url:"/packages/school-days/pages/game/assistanceRecord"})},start:function(){wx.reLaunch({url:"/packages/school-days/pages/index/index"})},goPoster:function(){s.default.addEventRecord(u,{eventName:"ranking-record-to-poster",operationType:"btn_click",eventSourceType:"btn",pagePath:s.default.getCurrentPath()}),wx.navigateTo({url:"/packages/school-days/pages/game/poster"})},auth:function(){var e=this;l.checkMember({newMember:this.data.newMember}).then((function(){e.getData()}),(function(){e.data.newMember=!0,wx.navigateTo({url:"/pages/my/register/index"})}))},doSubscribe:function(e){var t=this,a=g.getTemplateIds();wx.getSetting({withSubscriptions:!0,success:function(e){console.log(e.subscriptionsSetting);var n=e.subscriptionsSetting;n.mainSwitch?void 0!==n.itemSettings&&n.itemSettings[a[0]]?(t.saveSubscribeMessage(e),wx.showModal({title:"提示",content:"查看您订阅消息的状态",success:function(e){e.confirm?(console.log("用户点击确定"),wx.openSetting({success:function(e){console.log(e)}})):e.cancel&&console.log("用户点击取消")}})):wx.requestSubscribeMessage({tmplIds:g.getTemplateIds(),success:function(e){t.saveSubscribeMessage(e),console.log(e)},fail:function(e){console.log(e)}}):wx.showModal({title:"提示",content:"检测到您没打开消息通知功能权限，是否去设置打开？",success:function(e){e.confirm?(console.log("用户点击确定"),wx.openSetting({success:function(e){console.log(e)}})):e.cancel&&console.log("用户点击取消")}})}})},saveSubscribeMessage:function(e){var t=g.getTemplateIds(),a=[];e&&"accept"==e[t[0]]&&a.push(t[0]),u.request({url:g.apiDir.member+"/wechat/miniprogram/subscribed-messages/save",method:"POST",data:{templateIds:a}}).then((function(e){}))},changeRankingType:function(e){var t=e.currentTarget.dataset.type;"week"==t?(this.getWeekData("init"),this.getHistoryWeekData("init"),this.animation.left("286rpx").step(),this.setData({animation:this.animation.export()})):(this.getRanking(),this.animation.left("6rpx").step(),this.setData({animation:this.animation.export()})),this.setData({rankingType:t})},getWeekData:function(e){var t=this;u.request({url:g.apiDir.member+"/campaign/get-week-ranking?topn=10",method:"GET"}).then((function(e){i.default.closeLoading(o.default),"SUCCESS"===e.status&&e.content?t.setData({currentWeekObj:e.content}):"FAIL"===e.status&&wx.showToast({icon:"none",title:e.errorMsg})}))},getHistoryWeekData:function(e){var t=this;i.default.loading(o.default);var a=this,n=a.data.onRefresh,s=JSON.parse(JSON.stringify(a.data.WeekList)),r={pageNumber:this.data.pageNumber,pageSize:this.data.pageSize,topn:10};u.request({url:g.apiDir.member+"/campaign/get-his-weekly-ranking",method:"GET",data:r}).then((function(r){if(i.default.closeLoading(o.default),"SUCCESS"===r.status&&r.content){if("init"==e||!n){var c=r.content.totalAmount;a.data.totalPages=c%a.data.pageSize==0?c/a.data.pageSize:Math.floor(c/a.data.pageSize)+1}if(n){var g=s.concat(r.content.entities);a.setData({WeekList:g})}else{0==a.data.totalPages?t.data.onData=!0:t.data.onData=!1;var u=r.content.entities;a.setData({WeekList:u,onData:t.data.onData})}}else"FAIL"===r.status&&wx.showToast({icon:"none",title:r.errorMsg})}))},getRanking:function(){var e=this;u.request({url:g.apiDir.member+"/campaign/get-ranking?topn=50",method:"GET"}).then((function(t){"SUCCESS"===t.status&&e.setData({rankingData:t.content})}))},openWarningPop:function(){s.default.addEventRecord(u,{eventName:"look_notice",operationType:"btn_click",eventSourceType:"btn",pagePath:s.default.getCurrentPath()}),this.setData({showWarningPop:!0})},closeAdvert:function(){this.setData({showWarningPop:!1})},onLoad:function(e){var t=this;r(c,e),this.setData({options:e}),i.default.login().then((function(){if(s.default.enterPage(u,{pagePath:s.default.getCurrentPath(),params:e}),t.getConfig(),t.getWeekData(),t.getHistoryWeekData("init"),t.getRanking(),e.utm_source){var a="";for(var n in e)a+="&"+n+"="+e[n];a.length>1&&(a="?"+a.substring(1,a.length)),console.log(a);var o={landingPageUrl:s.default.getCurrentPath()+a,openMethod:c.globalData.scene,path:s.default.getCurrentPath()};i.default.loginRecord(o,!0)}})),console.log("onLoad")},checkGameAbnormal:function(){var e=this;u.request({url:g.apiDir.member+"/campaign/check-game-abnormal",method:"GET"}).then((function(t){"SUCCESS"===t.status&&e.setData({abnormal:t.content})}))},getConfig:function(){var e=this;u.request({url:g.apiDir.member+"/campaign/get-config",method:"GET"}).then((function(t){"SUCCESS"==t.status?t.content?e.setData({configObj:t.content}):wx.showToast({title:"暂无配置数据",icon:"error"}):wx.showToast({title:t.errorMsg,icon:"error"})}))},onReady:function(){this.animation=wx.createAnimation()},onShow:function(){},onHide:function(){},onUnload:function(){},onRefresh:function(){},onPullDownRefresh:function(){},ScrollLower:function(){var e=this;this.data.listDataLoading||(console.info("ScrollLower 第"+e.data.pageNumber+"页"),e.data.pageNumber<e.data.totalPages?(e.setData({pageNumber:e.data.pageNumber+1,searchLoading:!0,onRefresh:!0}),e.getWeekData(),e.getHistoryWeekData()):e.data.pageNumber==e.data.totalPages&&e.setData({searchLoadingComplete:!0,searchLoading:!1}))},onScrollRefresh:function(){console.log("onPullDownRefresh");var e=this;e.setData({onRefresh:!1,triggered:!0,pageNumber:1}),e.getWeekData(),e.getHistoryWeekData(),wx.stopPullDownRefresh({success:function(t){setTimeout((function(){e.setData({triggered:!1})}),500)}})},onReachBottom:function(){}})},55942:(e,t,a)=>{a.r(t)}},e=>{e.O(0,[1216,9351,9373],(()=>(61224,e(e.s=61224)))),e.O()}]);
//# sourceMappingURL=rankingList.js.map 
 			}); 	require("packages/school-days/pages/game/rankingList.js");
 		__wxRoute = 'packages/school-days/pages/game/assistanceRecord';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/school-days/pages/game/assistanceRecord.js';	define("packages/school-days/pages/game/assistanceRecord.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[772],{28097:(a,e,t)=>{var n=t(19193);t(99043);var o=n(t(53296)),s=n(t(36464)),i=n(t(65241)),r=t(9092).utmEvent,c=getApp(),g=t(6143),u=t(63666),d=c.globalData.topH;Page({data:{navHeight:d,navbarData:{showCapsule:1,title:"",share:!1,titleColor:"#ffffff",background:"transparent",showHomeIcon:!0,backUrl:"/packages/school-days/pages/index/index"},assistanceRecordList:[],gameConfig:{},pageSize:10,pageNumber:1,onRefresh:!1,scoreInfo:{}},goGift:function(){wx.navigateTo({url:"/packages/school-days/pages/game/myprize"})},getAssistanceRecord:function(){wx.navigateTo({url:"/packages/school-days/pages/game/assistanceRecord"})},goPoster:function(){o.default.addEventRecord(u,{eventName:"assistance-record-to-poster",operationType:"btn_click",eventSourceType:"btn",pagePath:o.default.getCurrentPath()}),wx.navigateTo({url:"/packages/school-days/pages/game/poster"})},start:function(){wx.reLaunch({url:"/packages/school-days/pages/index/index"})},getScore:function(){var a=this;u.request({url:g.apiDir.member+"/campaign/get-user-score-info",method:"GET"}).then((function(e){if("SUCCESS"===e.status&&e.content){var t=e.content.assistanceScore+e.content.hisMaxScore;a.setData({total:t,scoreInfo:e.content})}}))},getAssistanceRecordData:function(a){var e=this;console.log("获取排行数据");var t=this,n=t.data.onRefresh,o=[],r=JSON.parse(JSON.stringify(t.data.assistanceRecordList));"init"!=a&&n||(this.data.pageNumber=1,i.default.loading(s.default)),u.request({url:g.apiDir.member+"/campaign/get-assistance-record",method:"GET",data:{pageNumber:this.data.pageNumber,pageSize:this.data.pageSize}}).then((function(c){if("init"!=a&&n||i.default.closeLoading(s.default),"SUCCESS"===c.status&&c.content)if(c.content.entities){if("init"==a||!n){var g=c.content.totalAmount;t.data.totalPages=g%t.data.pageSize==0?g/t.data.pageSize:Math.floor(g/t.data.pageSize)+1}n?(o=r.concat(c.content.entities),t.setData({assistanceRecordList:o})):(0==t.data.totalPages?e.data.onData=!0:e.data.onData=!1,o=c.content.entities,t.setData({assistanceRecordList:o,onData:e.data.onData}),console.log(e.data.assistanceRecordList))}else t.setData({assistanceRecordList:[],onData:!0})}))},onLoad:function(a){var e=this;r(c,a),this.setData({options:a}),i.default.login(!1).then((function(){o.default.enterPage(u,{pagePath:o.default.getCurrentPath(),params:a}),e.getScore(),e.getConfig(),e.getbalance(),e.getAssistanceRecordData("init")}))},getbalance:function(){var a=this;u.request({url:g.apiDir.member+"/campaign/assis-resurrection/get-balance",method:"GET"}).then((function(e){"SUCCESS"==e.status?a.setData({balance:e.content}):wx.showToast({title:e.errorMsg,icon:"error"})}))},getConfig:function(){var a=this;u.request({url:g.apiDir.member+"/campaign/get-config",method:"GET"}).then((function(e){"SUCCESS"==e.status?e.content?a.setData({gameConfig:e.content}):wx.showToast({title:"暂无配置数据",icon:"error"}):wx.showToast({title:e.errorMsg,icon:"error"})}))},loginData:function(){this.getAssistanceRecordData("init")},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},ScrollLower:function(){var a=this;this.data.listDataLoading||(console.info("ScrollLower 第"+a.data.pageNumber+"页"),a.data.pageNumber<a.data.totalPages?(a.setData({pageNumber:a.data.pageNumber+1,searchLoading:!0,onRefresh:!0}),a.getAssistanceRecordData()):a.data.pageNumber==a.data.totalPages&&a.setData({searchLoadingComplete:!0,searchLoading:!1}))},onScrollRefresh:function(){console.log("onPullDownRefresh");var a=this;a.setData({onRefresh:!1,triggered:!0,pageNumber:1}),a.getAssistanceRecordData(),wx.stopPullDownRefresh({success:function(e){setTimeout((function(){a.setData({triggered:!1})}),500)}})},onPullDownRefresh:function(){},onReachBottom:function(){}})},99043:(a,e,t)=>{t.r(e)}},a=>{a.O(0,[1216,9351,9373],(()=>(28097,a(a.s=28097)))),a.O()}]);
//# sourceMappingURL=assistanceRecord.js.map 
 			}); 	require("packages/school-days/pages/game/assistanceRecord.js");
 		__wxRoute = 'packages/school-days/pages/game/poster';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/school-days/pages/game/poster.js';	define("packages/school-days/pages/game/poster.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[6442],{83580:(e,t,o)=>{"use strict";var n=o(19193);o(4841);var a=n(o(53296)),s=o(9092).utmEvent,i=o(53296),r=o(63666),l=o(88508),c=o(6143),u=getApp(),g=o(65241),d=u.globalData,h=d.isiPhoneX,f=d.topH;Page({data:{bottomH:h?1254:1204,navHeight:f,nvabarData:{showCapsule:1,title:"分享海报",background:"transparent",titleColor:"#fff",top:0,showHomeIcon:!0,backUrl:"/packages/school-days/pages/index/index"},handleShow:!1,btnHide:!1,coverImage:o(7521),tipShow:!1},onLoad:function(e){var t=this;s(u,e),g.login(!1).then((function(){l.get("user")&&l.get("user").inviteCode?t.genPoster(l.get("user").inviteCode):t.getPosterCode(),a.default.enterPage(r,{pagePath:a.default.getCurrentPath(),params:e})}))},getPosterCode:function(){var e=this;wx.showLoading({title:"生成海报中..."}),this.setData({submiting:!0}),r.request({url:c.apiDir.member+"/login-member/fetch-member-info",method:"GET"}).then((function(t){"SUCCESS"==t.status&&t.content?t.content.posterUrl?wx.downloadFile({url:t.content.posterUrl,success:function(t){wx.hideLoading(),e.setData({posterImgUrl:t.tempFilePath}),e.setData({submiting:!1})}}):t.content.invitePoster?e.downloadPoster(t.content.invitePoster):(e.data.qrCodefile=t.content.inviteCode,e.genPoster(t.content.inviteCode)):"FAIL"==t.status?wx.showToast({title:t.errorMsg,icon:"error"}):wx.showToast({title:"海报未生成",icon:"error"})}))},downloadPoster:function(e){var t=this;wx.downloadFile({url:c.getBaseUrl()+c.apiDir.member+"/file-service/download?fileId="+e,header:{Authorization:l.get("token")},success:function(e){wx.hideLoading(),t.setData({posterImgUrl:e.tempFilePath}),t.setData({submiting:!1})}})},genPoster:function(e){var t=this;wx.downloadFile({url:c.getBaseUrl()+c.apiDir.member+"/file-service/download?fileId="+e,header:{Authorization:l.get("token")},success:function(e){wx.downloadFile({url:t.data.coverImage,success:function(o){wx.hideLoading(),t.selectTemp(o.tempFilePath,e.tempFilePath).then((function(e){t.setData({posterImgUrl:e}),t.setData({submiting:!1})}))}})}})},onReady:function(){},onShow:function(){},onHide:function(){i.exitPage(r,{pagePath:i.getCurrentPath(),eventParameter:""})},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(e){return console.log(e),i.addShareEvent(r,u,{contentName:"FILAKIDS开学季蝶翼海报"}),{title:"我正在收取轻赴能量值，请帮我助力🙏赢2000元现金券",path:"button"==e.from?"packages/school-days/pages/index/index?pageParams=poster_link&sharer="+l.get("user").code:"packages/school-days/pages/index/index?pageParams=gaming_poster&sharer="+l.get("user").code,imageUrl:o(29639)}},save:function(){var e=this;console.log("保存图片"),null!=this.data.posterImgUrl?wx.saveImageToPhotosAlbum({filePath:this.data.posterImgUrl,success:function(e){wx.showToast({title:"保存成功"})},fail:function(e){"saveImageToPhotosAlbum:fail:auth denied"!==e.errMsg&&"saveImageToPhotosAlbum:fail auth deny"!==e.errMsg&&"saveImageToPhotosAlbum:fail authorize no response"!==e.errMsg||wx.showModal({title:"提示",content:"需要您授权保存相册",showCancel:!1,success:function(e){wx.openSetting({success:function(e){console.log("settingdata",e),e.authSetting["scope.writePhotosAlbum"]?wx.showModal({title:"提示",content:"获取权限成功,再次点击图片即可保存",showCancel:!1}):wx.showModal({title:"提示",content:"获取权限失败，将无法保存到相册哦~",showCancel:!1})},fail:function(e){console.log("failData",e)},complete:function(e){console.log("finishData",e)}})}})},complete:function(e){}}):setTimeout((function(){e.save()}),300)},selectTemp:function(e,t){return new Promise((function(o,n){var a=wx.createCanvasContext("poster");e&&a.drawImage(e,0,0,750,1334),t&&a.drawImage(t,266,768,220,220),a.beginPath(),a.fill(),a.stroke(),a.save(),a.draw(!1,(function(){setTimeout((function(){wx.canvasToTempFilePath({canvasId:"poster",success:function(e){var t=e.tempFilePath;o(t)},fail:function(e){n(e)}})}),500)}))}))}})},4841:(e,t,o)=>{"use strict";o.r(t)},7521:(e,t,o)=>{e.exports=o.p+"assets/poster_template.2e78379b6752a37f38669b846c4e40f5.png"}},e=>{e.O(0,[1216,9351,9373],(()=>(83580,e(e.s=83580)))),e.O()}]);
//# sourceMappingURL=poster.js.map 
 			}); 	require("packages/school-days/pages/game/poster.js");
 		__wxRoute = 'packages/school-days/pages/reload';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/school-days/pages/reload.js';	define("packages/school-days/pages/reload.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[7220],{86384:(r,e,o)=>{o(26278),Page({data:{error:0},reLoad:function(){var r=getCurrentPages();if(r.length>1){var e=r[r.length-2],o=e.route,a=e.options;console.log("options",a);var n=o+"?";for(var t in a)n+=t+"="+a[t]+"&";n=n.substring(0,n.length-1),wx.reLaunch({url:"/"+n,fail:function(r){wx.switchTab({url:"/"+e.route})}})}},onLoad:function(r){this.setData({error:r.error})}})},26278:(r,e,o)=>{o.r(e)}},r=>{r(r.s=86384)}]);
//# sourceMappingURL=reload.js.map 
 			}); 	require("packages/school-days/pages/reload.js");
 	