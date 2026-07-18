/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx16=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx16:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx16 || [];
function gz$gwx16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_1)return __WXML_GLOBAL__.ops_cached.$gwx16_1
__WXML_GLOBAL__.ops_cached.$gwx16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_1);return __WXML_GLOBAL__.ops_cached.$gwx16_1
}
function gz$gwx16_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_2)return __WXML_GLOBAL__.ops_cached.$gwx16_2
__WXML_GLOBAL__.ops_cached.$gwx16_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'$AF0'])
Z([3,'c-side-board'])
Z([3,'u-commodity'])
Z([[7],[3,'isStar']])
Z([[7],[3,'isOut']])
Z([[7],[3,'anonymousState__temp2']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_2);return __WXML_GLOBAL__.ops_cached.$gwx16_2
}
function gz$gwx16_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_3)return __WXML_GLOBAL__.ops_cached.$gwx16_3
__WXML_GLOBAL__.ops_cached.$gwx16_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_3);return __WXML_GLOBAL__.ops_cached.$gwx16_3
}
function gz$gwx16_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_4)return __WXML_GLOBAL__.ops_cached.$gwx16_4
__WXML_GLOBAL__.ops_cached.$gwx16_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_4);return __WXML_GLOBAL__.ops_cached.$gwx16_4
}
function gz$gwx16_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_5)return __WXML_GLOBAL__.ops_cached.$gwx16_5
__WXML_GLOBAL__.ops_cached.$gwx16_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'loopArray1027']])
Z([3,'$LS__temp3'])
Z([3,'$AF0'])
Z([3,'mall-tabs-item'])
Z([[6],[[7],[3,'item']],[3,'_$indexKey']])
Z([3,'this'])
Z([[6],[[7],[3,'item']],[3,'isActive']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_5);return __WXML_GLOBAL__.ops_cached.$gwx16_5
}
function gz$gwx16_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_6)return __WXML_GLOBAL__.ops_cached.$gwx16_6
__WXML_GLOBAL__.ops_cached.$gwx16_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'mall-container-wrapper'])
Z([[7],[3,'$compid__1854']])
Z([[7],[3,'$compid__1855']])
Z([[7],[3,'loading']])
Z([[10],[[7],[3,'anonymousState__temp']]])
Z([3,'renderClosureLoading'])
Z([3,'$AF0'])
Z([3,'$AF1'])
Z([3,'scroll-v'])
Z([1,true])
Z([[7],[3,'anonymousState__temp3']])
Z([[10],[[7],[3,'anonymousState__temp2']]])
Z([3,'renderClosureUrgentNotice'])
Z([[7],[3,'$compid__1856']])
Z([3,'mall-body-wrapper'])
Z([[2,'&&'],[[7],[3,'unsale']],[[7],[3,'isStar']]])
Z([[7],[3,'$compid__1857']])
Z([[2,'&&'],[[7],[3,'goods']],[[6],[[7],[3,'goods']],[3,'length']]])
Z([3,'goods-list'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'loopArray656']])
Z([3,'$LS__temp6'])
Z([[6],[[6],[[7],[3,'item']],[3,'$original']],[3,'id']])
Z([[6],[[7],[3,'item']],[3,'$compid__1853']])
Z([[2,'<='],[[7],[3,'totalPages']],[[7],[3,'page']]])
Z([[7],[3,'showNetError']])
Z([[7],[3,'$compid__1858']])
Z([[7],[3,'mallMaintainResData']])
Z([[7],[3,'$compid__1859']])
Z(z[13])
Z([[7],[3,'$compid__1860']])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx16_6);return __WXML_GLOBAL__.ops_cached.$gwx16_6
}
function gz$gwx16_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_7)return __WXML_GLOBAL__.ops_cached.$gwx16_7
__WXML_GLOBAL__.ops_cached.$gwx16_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_7);return __WXML_GLOBAL__.ops_cached.$gwx16_7
}
function gz$gwx16_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_8)return __WXML_GLOBAL__.ops_cached.$gwx16_8
__WXML_GLOBAL__.ops_cached.$gwx16_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'c-intro-l'])
Z([[6],[[7],[3,'contentList']],[3,'length']])
Z([[7],[3,'$compid__2731']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_8);return __WXML_GLOBAL__.ops_cached.$gwx16_8
}
function gz$gwx16_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_9)return __WXML_GLOBAL__.ops_cached.$gwx16_9
__WXML_GLOBAL__.ops_cached.$gwx16_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'==='],[[7],[3,'mall_type']],[1,1]])
Z([3,'c-intro-list'])
Z([[7],[3,'$compid__2732']])
Z([[7],[3,'$compid__2733']])
Z([[2,'==='],[[7],[3,'type_num']],[1,0]])
Z([[7],[3,'$compid__2734']])
Z([3,'type_num_0-0'])
Z([[7],[3,'$compid__2735']])
Z([3,'type_num_0-1'])
Z([[2,'==='],[[7],[3,'type_num']],[1,1]])
Z([[7],[3,'$compid__2736']])
Z([[2,'==='],[[7],[3,'type_num']],[1,2]])
Z([[7],[3,'$compid__2737']])
Z([[2,'==='],[[7],[3,'type_num']],[1,3]])
Z([[7],[3,'$compid__2738']])
Z([[7],[3,'$compid__2739']])
Z([[2,'==='],[[7],[3,'type_num']],[1,4]])
Z([[7],[3,'$compid__2740']])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'type_num']],[1,1]],[[2,'!=='],[[7],[3,'type_num']],[1,3]]])
Z([[7],[3,'$compid__2741']])
Z([[7],[3,'$compid__2742']])
Z([[7],[3,'$compid__2743']])
Z([[7],[3,'$compid__2744']])
Z([[7],[3,'remark']])
Z([[7],[3,'$compid__2745']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_9);return __WXML_GLOBAL__.ops_cached.$gwx16_9
}
function gz$gwx16_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_10)return __WXML_GLOBAL__.ops_cached.$gwx16_10
__WXML_GLOBAL__.ops_cached.$gwx16_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'c-mall-name-point'])
Z([[7],[3,'isStar']])
Z([3,'u-mall-point'])
Z([[7],[3,'anonymousState__temp2']])
Z([[7],[3,'anonymousState__temp3']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_10);return __WXML_GLOBAL__.ops_cached.$gwx16_10
}
function gz$gwx16_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_11)return __WXML_GLOBAL__.ops_cached.$gwx16_11
__WXML_GLOBAL__.ops_cached.$gwx16_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'imageUrls']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'loopArray1026']])
Z([3,'$LS__temp2'])
Z([[2,'!'],[[7],[3,'isSellOut']]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_11);return __WXML_GLOBAL__.ops_cached.$gwx16_11
}
function gz$gwx16_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_12)return __WXML_GLOBAL__.ops_cached.$gwx16_12
__WXML_GLOBAL__.ops_cached.$gwx16_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_12);return __WXML_GLOBAL__.ops_cached.$gwx16_12
}
function gz$gwx16_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_13)return __WXML_GLOBAL__.ops_cached.$gwx16_13
__WXML_GLOBAL__.ops_cached.$gwx16_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_13);return __WXML_GLOBAL__.ops_cached.$gwx16_13
}
function gz$gwx16_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_14)return __WXML_GLOBAL__.ops_cached.$gwx16_14
__WXML_GLOBAL__.ops_cached.$gwx16_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'anonymousState__temp5']])
Z([[7],[3,'mallMaintainResData']])
Z([[7],[3,'$compid__1944']])
Z([3,'mall-detail'])
Z([3,'m-detail-wrapper'])
Z([[7],[3,'$compid__1945']])
Z([[7],[3,'$compid__1946']])
Z([[7],[3,'$compid__1947']])
Z([[7],[3,'$compid__1948']])
Z([[7],[3,'showToastPop']])
Z([[7],[3,'$compid__1949']])
Z([[7],[3,'showWarmPop']])
Z([[7],[3,'$compid__1950']])
Z([[7],[3,'showFormatPop']])
Z([[7],[3,'$compid__1951']])
Z(z[2])
Z([[7],[3,'$compid__1952']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_14);return __WXML_GLOBAL__.ops_cached.$gwx16_14
}
function gz$gwx16_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_15)return __WXML_GLOBAL__.ops_cached.$gwx16_15
__WXML_GLOBAL__.ops_cached.$gwx16_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_15);return __WXML_GLOBAL__.ops_cached.$gwx16_15
}
function gz$gwx16_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_16)return __WXML_GLOBAL__.ops_cached.$gwx16_16
__WXML_GLOBAL__.ops_cached.$gwx16_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'tracesInfo']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'loopArray1028']])
Z([3,'$LS__temp2'])
Z([[2,'!=='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'tracesInfo']],[3,'length']],[1,1]]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_16);return __WXML_GLOBAL__.ops_cached.$gwx16_16
}
function gz$gwx16_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_17)return __WXML_GLOBAL__.ops_cached.$gwx16_17
__WXML_GLOBAL__.ops_cached.$gwx16_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'logistics-body'])
Z([[7],[3,'$compid__2746']])
Z([[7],[3,'$compid__2747']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_17);return __WXML_GLOBAL__.ops_cached.$gwx16_17
}
function gz$gwx16_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_18)return __WXML_GLOBAL__.ops_cached.$gwx16_18
__WXML_GLOBAL__.ops_cached.$gwx16_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__1778']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_18);return __WXML_GLOBAL__.ops_cached.$gwx16_18
}
function gz$gwx16_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_19)return __WXML_GLOBAL__.ops_cached.$gwx16_19
__WXML_GLOBAL__.ops_cached.$gwx16_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_19);return __WXML_GLOBAL__.ops_cached.$gwx16_19
}
function gz$gwx16_20(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_20)return __WXML_GLOBAL__.ops_cached.$gwx16_20
__WXML_GLOBAL__.ops_cached.$gwx16_20=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_20);return __WXML_GLOBAL__.ops_cached.$gwx16_20
}
function gz$gwx16_21(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_21)return __WXML_GLOBAL__.ops_cached.$gwx16_21
__WXML_GLOBAL__.ops_cached.$gwx16_21=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'p-mall-sure-exchange'])
Z([3,'p-mall-scroll-content'])
Z([1,true])
Z([[7],[3,'showCountDown']])
Z([[7],[3,'$compid__1861']])
Z([[7],[3,'showWarmPop']])
Z([[7],[3,'$compid__1862']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_21);return __WXML_GLOBAL__.ops_cached.$gwx16_21
}
function gz$gwx16_22(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_22)return __WXML_GLOBAL__.ops_cached.$gwx16_22
__WXML_GLOBAL__.ops_cached.$gwx16_22=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_22);return __WXML_GLOBAL__.ops_cached.$gwx16_22
}
function gz$gwx16_23(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_23)return __WXML_GLOBAL__.ops_cached.$gwx16_23
__WXML_GLOBAL__.ops_cached.$gwx16_23=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'$AF0'])
Z([3,'c-my-exchange'])
Z([1,true])
Z([[2,'&&'],[[7],[3,'orders']],[[2,'>'],[[6],[[7],[3,'orders']],[3,'length']],[1,0]]])
Z([3,'exchange-list'])
Z([3,'index'])
Z([3,'order'])
Z([[7],[3,'loopArray632']])
Z([3,'$LS__temp2'])
Z([[6],[[7],[3,'order']],[3,'$compid__1777']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'orders']],[[2,'>'],[[6],[[7],[3,'orders']],[3,'length']],[1,0]]],[[2,'<='],[[7],[3,'totalPage']],[[7],[3,'page']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_23);return __WXML_GLOBAL__.ops_cached.$gwx16_23
}
__WXML_GLOBAL__.ops_set.$gwx16=z;
__WXML_GLOBAL__.ops_init.$gwx16=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/mall/_mall/mall_body/mall_nogoods.wxml','./pages/mall/_mall/mall_body/mall_sideboard.wxml','./pages/mall/_mall/mall_heard/card_header.wxml','./pages/mall/_mall/mall_heard/mall_card.wxml','./pages/mall/_mall/mall_heard/mall_tabs.wxml','./pages/mall/index.wxml','./pages/mall/mall_detail/_mall_detail/format_info_pop.wxml','./pages/mall/mall_detail/_mall_detail/introduce_line.wxml','./pages/mall/mall_detail/_mall_detail/mall_introduce_list.wxml','./pages/mall/mall_detail/_mall_detail/mall_name_point.wxml','./pages/mall/mall_detail/_mall_detail/mall_pic.wxml','./pages/mall/mall_detail/_mall_detail/sure_exchange_box.wxml','./pages/mall/mall_detail/_mall_detail/warm_score_pop.wxml','./pages/mall/mall_detail/index.wxml','./pages/mall/mall_logistics/_mall_logistics/logistics_body/_logistics_body/logistics_state.wxml','./pages/mall/mall_logistics/_mall_logistics/logistics_body/_logistics_body/logistics_trail.wxml','./pages/mall/mall_logistics/_mall_logistics/logistics_body/logistics_body.wxml','./pages/mall/mall_logistics/index.wxml','./pages/mall/mall_sure_exchange/_mall_sure_exchange/exchange_warn_pop.wxml','./pages/mall/mall_sure_exchange/_mall_sure_exchange/goods_intro.wxml','./pages/mall/mall_sure_exchange/index.wxml','./pages/mall/my_exchange/_my_exchange/exchangeBorader.wxml','./pages/mall/my_exchange/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx16_2()
var oD=_v()
_(r,oD)
if(_oz(z,0,e,s,gg)){oD.wxVkey=1
var fE=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var hG=_n('view')
_rz(z,hG,'class',3,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,4,e,s,gg)){oH.wxVkey=1
}
var cI=_v()
_(hG,cI)
if(_oz(z,5,e,s,gg)){cI.wxVkey=1
}
oH.wxXCkey=1
cI.wxXCkey=1
_(fE,hG)
var cF=_v()
_(fE,cF)
if(_oz(z,6,e,s,gg)){cF.wxVkey=1
}
cF.wxXCkey=1
_(oD,fE)
}
oD.wxXCkey=1
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx16_3()
var lK=_v()
_(r,lK)
if(_oz(z,0,e,s,gg)){lK.wxVkey=1
}
lK.wxXCkey=1
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx16_4()
var tM=_v()
_(r,tM)
if(_oz(z,0,e,s,gg)){tM.wxVkey=1
}
tM.wxXCkey=1
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx16_5()
var bO=_v()
_(r,bO)
if(_oz(z,0,e,s,gg)){bO.wxVkey=1
var oP=_v()
_(bO,oP)
var xQ=function(fS,oR,cT,gg){
var oV=_mz(z,'view',['bindtap',5,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3],[],fS,oR,gg)
var cW=_v()
_(oV,cW)
if(_oz(z,9,fS,oR,gg)){cW.wxVkey=1
}
cW.wxXCkey=1
_(cT,oV)
return cT
}
oP.wxXCkey=2
_2z(z,3,xQ,e,s,gg,oP,'item','index','$LS__temp3')
}
bO.wxXCkey=1
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
d_[x[5]]["renderClosureUrgentNotice"]=function(e,s,r,gg){
var z=gz$gwx16_6()
var b=x[5]+':renderClosureUrgentNotice'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mall/index.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
var oB=_n('urgent-notice')
_rz(z,oB,'compid',32,e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[5]]["renderClosureLoading"]=function(e,s,r,gg){
var z=gz$gwx16_6()
var b=x[5]+':renderClosureLoading'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mall/index.wxml"],"",1)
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
var m5=function(e,s,r,gg){
var z=gz$gwx16_6()
var lY=_v()
_(r,lY)
if(_oz(z,0,e,s,gg)){lY.wxVkey=1
var aZ=_n('view')
_rz(z,aZ,'class',1,e,s,gg)
var t1=_n('card-header')
_rz(z,t1,'compid',2,e,s,gg)
_(aZ,t1)
var e2=_n('heytea-components')
_rz(z,e2,'compid',3,e,s,gg)
_(aZ,e2)
var b3=_v()
_(aZ,b3)
if(_oz(z,4,e,s,gg)){b3.wxVkey=1
var o4=_v()
_(b3,o4)
var x5=_oz(z,6,e,s,gg)
var o6=_gd(x[5],x5,e_,d_)
if(o6){
var f7=_1z(z,5,e,s,gg) || {}
var cur_globalf=gg.f
o4.wxXCkey=3
o6(f7,f7,o4,gg)
gg.f=cur_globalf
}
else _w(x5,x[5],1,238)
}
else{b3.wxVkey=2
var c8=_mz(z,'scroll-view',['bindscroll',7,'bindscrolltolower',1,'class',2,'scrollY',3,'style',4],[],e,s,gg)
var h9=_v()
_(c8,h9)
var o0=_oz(z,13,e,s,gg)
var cAB=_gd(x[5],o0,e_,d_)
if(cAB){
var oBB=_1z(z,12,e,s,gg) || {}
var cur_globalf=gg.f
h9.wxXCkey=3
cAB(oBB,oBB,h9,gg)
gg.f=cur_globalf
}
else _w(o0,x[5],1,470)
var lCB=_n('mall-card')
_rz(z,lCB,'compid',14,e,s,gg)
_(c8,lCB)
var aDB=_n('view')
_rz(z,aDB,'class',15,e,s,gg)
var tEB=_v()
_(aDB,tEB)
if(_oz(z,16,e,s,gg)){tEB.wxVkey=1
var eFB=_n('mall-tabs')
_rz(z,eFB,'compid',17,e,s,gg)
_(tEB,eFB)
}
var bGB=_v()
_(aDB,bGB)
if(_oz(z,18,e,s,gg)){bGB.wxVkey=1
var oHB=_n('view')
_rz(z,oHB,'class',19,e,s,gg)
var oJB=_v()
_(oHB,oJB)
var fKB=function(hMB,cLB,oNB,gg){
var oPB=_v()
_(oNB,oPB)
if(_oz(z,24,hMB,cLB,gg)){oPB.wxVkey=1
var lQB=_n('mall-side-board')
_rz(z,lQB,'compid',25,hMB,cLB,gg)
_(oPB,lQB)
}
oPB.wxXCkey=1
oPB.wxXCkey=3
return oNB
}
oJB.wxXCkey=4
_2z(z,22,fKB,e,s,gg,oJB,'item','index','$LS__temp6')
var xIB=_v()
_(oHB,xIB)
if(_oz(z,26,e,s,gg)){xIB.wxVkey=1
}
xIB.wxXCkey=1
_(bGB,oHB)
}
else{bGB.wxVkey=2
var aRB=_n('mall-nogoods')
_(bGB,aRB)
}
bGB.wxXCkey=1
bGB.wxXCkey=3
bGB.wxXCkey=3
tEB.wxXCkey=1
tEB.wxXCkey=3
_(c8,aDB)
_(b3,c8)
}
b3.wxXCkey=1
b3.wxXCkey=3
var tSB=_v()
_(aZ,tSB)
if(_oz(z,27,e,s,gg)){tSB.wxVkey=1
var eTB=_n('net-work-error')
_rz(z,eTB,'compid',28,e,s,gg)
_(tSB,eTB)
}
else{tSB.wxVkey=2
var bUB=_v()
_(tSB,bUB)
if(_oz(z,29,e,s,gg)){bUB.wxVkey=1
var oVB=_n('maintain')
_rz(z,oVB,'compid',30,e,s,gg)
_(bUB,oVB)
}
bUB.wxXCkey=1
bUB.wxXCkey=3
}
tSB.wxXCkey=1
tSB.wxXCkey=3
tSB.wxXCkey=3
_(lY,aZ)
}
lY.wxXCkey=1
lY.wxXCkey=3
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx16_7()
var oXB=_v()
_(r,oXB)
if(_oz(z,0,e,s,gg)){oXB.wxVkey=1
}
oXB.wxXCkey=1
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx16_8()
var cZB=_v()
_(r,cZB)
if(_oz(z,0,e,s,gg)){cZB.wxVkey=1
var h1B=_n('view')
_rz(z,h1B,'class',1,e,s,gg)
var o2B=_v()
_(h1B,o2B)
if(_oz(z,2,e,s,gg)){o2B.wxVkey=1
}
var c3B=_n('ht-modal')
_rz(z,c3B,'compid',3,e,s,gg)
_(h1B,c3B)
o2B.wxXCkey=1
_(cZB,h1B)
}
cZB.wxXCkey=1
cZB.wxXCkey=3
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx16_9()
var l5B=_v()
_(r,l5B)
if(_oz(z,0,e,s,gg)){l5B.wxVkey=1
var a6B=_v()
_(l5B,a6B)
if(_oz(z,1,e,s,gg)){a6B.wxVkey=1
var t7B=_n('view')
_rz(z,t7B,'class',2,e,s,gg)
var hEC=_n('introduce-line')
_rz(z,hEC,'compid',3,e,s,gg)
_(t7B,hEC)
var oFC=_n('introduce-line')
_rz(z,oFC,'compid',4,e,s,gg)
_(t7B,oFC)
var e8B=_v()
_(t7B,e8B)
if(_oz(z,5,e,s,gg)){e8B.wxVkey=1
var cGC=_n('view')
var oHC=_n('introduce-line')
_rz(z,oHC,'compid',6,e,s,gg)
_(cGC,oHC)
var lIC=_n('introduce-line')
_rz(z,lIC,'compid',8,e,s,gg)
_(cGC,lIC)
_(e8B,cGC)
}
var b9B=_v()
_(t7B,b9B)
if(_oz(z,10,e,s,gg)){b9B.wxVkey=1
var aJC=_n('introduce-line')
_rz(z,aJC,'compid',11,e,s,gg)
_(b9B,aJC)
}
var o0B=_v()
_(t7B,o0B)
if(_oz(z,12,e,s,gg)){o0B.wxVkey=1
var tKC=_n('introduce-line')
_rz(z,tKC,'compid',13,e,s,gg)
_(o0B,tKC)
}
var xAC=_v()
_(t7B,xAC)
if(_oz(z,14,e,s,gg)){xAC.wxVkey=1
var eLC=_n('view')
var bMC=_n('introduce-line')
_rz(z,bMC,'compid',15,e,s,gg)
_(eLC,bMC)
var oNC=_n('introduce-line')
_rz(z,oNC,'compid',16,e,s,gg)
_(eLC,oNC)
_(xAC,eLC)
}
var oBC=_v()
_(t7B,oBC)
if(_oz(z,17,e,s,gg)){oBC.wxVkey=1
var xOC=_n('introduce-line')
_rz(z,xOC,'compid',18,e,s,gg)
_(oBC,xOC)
}
var fCC=_v()
_(t7B,fCC)
if(_oz(z,19,e,s,gg)){fCC.wxVkey=1
var oPC=_n('introduce-line')
_rz(z,oPC,'compid',20,e,s,gg)
_(fCC,oPC)
}
var fQC=_n('introduce-line')
_rz(z,fQC,'compid',21,e,s,gg)
_(t7B,fQC)
var cRC=_n('introduce-line')
_rz(z,cRC,'compid',22,e,s,gg)
_(t7B,cRC)
var hSC=_n('introduce-line')
_rz(z,hSC,'compid',23,e,s,gg)
_(t7B,hSC)
var cDC=_v()
_(t7B,cDC)
if(_oz(z,24,e,s,gg)){cDC.wxVkey=1
var oTC=_n('introduce-line')
_rz(z,oTC,'compid',25,e,s,gg)
_(cDC,oTC)
}
e8B.wxXCkey=1
e8B.wxXCkey=3
b9B.wxXCkey=1
b9B.wxXCkey=3
o0B.wxXCkey=1
o0B.wxXCkey=3
xAC.wxXCkey=1
xAC.wxXCkey=3
oBC.wxXCkey=1
oBC.wxXCkey=3
fCC.wxXCkey=1
fCC.wxXCkey=3
cDC.wxXCkey=1
cDC.wxXCkey=3
_(a6B,t7B)
}
else{a6B.wxVkey=2
}
a6B.wxXCkey=1
a6B.wxXCkey=3
}
l5B.wxXCkey=1
l5B.wxXCkey=3
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx16_10()
var oVC=_v()
_(r,oVC)
if(_oz(z,0,e,s,gg)){oVC.wxVkey=1
var lWC=_n('view')
_rz(z,lWC,'class',1,e,s,gg)
var aXC=_v()
_(lWC,aXC)
if(_oz(z,2,e,s,gg)){aXC.wxVkey=1
}
var tYC=_n('view')
_rz(z,tYC,'class',3,e,s,gg)
var eZC=_v()
_(tYC,eZC)
if(_oz(z,4,e,s,gg)){eZC.wxVkey=1
}
var b1C=_v()
_(tYC,b1C)
if(_oz(z,5,e,s,gg)){b1C.wxVkey=1
}
eZC.wxXCkey=1
b1C.wxXCkey=1
_(lWC,tYC)
aXC.wxXCkey=1
_(oVC,lWC)
}
oVC.wxXCkey=1
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx16_11()
var x3C=_v()
_(r,x3C)
if(_oz(z,0,e,s,gg)){x3C.wxVkey=1
var o4C=_v()
_(x3C,o4C)
if(_oz(z,1,e,s,gg)){o4C.wxVkey=1
var f5C=_v()
_(o4C,f5C)
var c6C=function(o8C,h7C,c9C,gg){
var lAD=_v()
_(c9C,lAD)
if(_oz(z,6,o8C,h7C,gg)){lAD.wxVkey=1
}
lAD.wxXCkey=1
return c9C
}
f5C.wxXCkey=2
_2z(z,4,c6C,e,s,gg,f5C,'item','index','$LS__temp2')
}
o4C.wxXCkey=1
}
x3C.wxXCkey=1
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx16_12()
var tCD=_v()
_(r,tCD)
if(_oz(z,0,e,s,gg)){tCD.wxVkey=1
}
tCD.wxXCkey=1
return r
}
e_[x[11]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx16_13()
var bED=_v()
_(r,bED)
if(_oz(z,0,e,s,gg)){bED.wxVkey=1
}
bED.wxXCkey=1
return r
}
e_[x[12]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx16_14()
var xGD=_v()
_(r,xGD)
if(_oz(z,0,e,s,gg)){xGD.wxVkey=1
var oHD=_v()
_(xGD,oHD)
if(_oz(z,1,e,s,gg)){oHD.wxVkey=1
var fID=_v()
_(oHD,fID)
if(_oz(z,2,e,s,gg)){fID.wxVkey=1
var cJD=_n('maintain')
_rz(z,cJD,'compid',3,e,s,gg)
_(fID,cJD)
}
fID.wxXCkey=1
fID.wxXCkey=3
}
else{oHD.wxVkey=2
var hKD=_n('view')
_rz(z,hKD,'class',4,e,s,gg)
var aPD=_n('view')
_rz(z,aPD,'class',5,e,s,gg)
var tQD=_n('mall-pic')
_rz(z,tQD,'compid',6,e,s,gg)
_(aPD,tQD)
var eRD=_n('mall-name-point')
_rz(z,eRD,'compid',7,e,s,gg)
_(aPD,eRD)
var bSD=_n('mall-introduce-list')
_rz(z,bSD,'compid',8,e,s,gg)
_(aPD,bSD)
_(hKD,aPD)
var oTD=_n('adapter-xr-btn-2')
_rz(z,oTD,'compid',9,e,s,gg)
_(hKD,oTD)
var oLD=_v()
_(hKD,oLD)
if(_oz(z,10,e,s,gg)){oLD.wxVkey=1
var xUD=_n('sure-exchange-box')
_rz(z,xUD,'compid',11,e,s,gg)
_(oLD,xUD)
}
var cMD=_v()
_(hKD,cMD)
if(_oz(z,12,e,s,gg)){cMD.wxVkey=1
var oVD=_n('warm-score-pop')
_rz(z,oVD,'compid',13,e,s,gg)
_(cMD,oVD)
}
var oND=_v()
_(hKD,oND)
if(_oz(z,14,e,s,gg)){oND.wxVkey=1
var fWD=_n('format-info-pop')
_rz(z,fWD,'compid',15,e,s,gg)
_(oND,fWD)
}
var lOD=_v()
_(hKD,lOD)
if(_oz(z,16,e,s,gg)){lOD.wxVkey=1
var cXD=_n('maintain')
_rz(z,cXD,'compid',17,e,s,gg)
_(lOD,cXD)
}
oLD.wxXCkey=1
oLD.wxXCkey=3
cMD.wxXCkey=1
cMD.wxXCkey=3
oND.wxXCkey=1
oND.wxXCkey=3
lOD.wxXCkey=1
lOD.wxXCkey=3
_(oHD,hKD)
}
oHD.wxXCkey=1
oHD.wxXCkey=3
oHD.wxXCkey=3
}
xGD.wxXCkey=1
xGD.wxXCkey=3
return r
}
e_[x[13]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx16_15()
var oZD=_v()
_(r,oZD)
if(_oz(z,0,e,s,gg)){oZD.wxVkey=1
}
oZD.wxXCkey=1
return r
}
e_[x[14]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
var m15=function(e,s,r,gg){
var z=gz$gwx16_16()
var o2D=_v()
_(r,o2D)
if(_oz(z,0,e,s,gg)){o2D.wxVkey=1
var l3D=_v()
_(o2D,l3D)
if(_oz(z,1,e,s,gg)){l3D.wxVkey=1
var a4D=_v()
_(l3D,a4D)
var t5D=function(b7D,e6D,o8D,gg){
var o0D=_v()
_(o8D,o0D)
if(_oz(z,6,b7D,e6D,gg)){o0D.wxVkey=1
}
o0D.wxXCkey=1
return o8D
}
a4D.wxXCkey=2
_2z(z,4,t5D,e,s,gg,a4D,'item','index','$LS__temp2')
}
l3D.wxXCkey=1
}
o2D.wxXCkey=1
return r
}
e_[x[15]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
var m16=function(e,s,r,gg){
var z=gz$gwx16_17()
var cBE=_v()
_(r,cBE)
if(_oz(z,0,e,s,gg)){cBE.wxVkey=1
var hCE=_n('view')
_rz(z,hCE,'class',1,e,s,gg)
var oDE=_n('logistics-state')
_rz(z,oDE,'compid',2,e,s,gg)
_(hCE,oDE)
var cEE=_n('logistics-trail')
_rz(z,cEE,'compid',3,e,s,gg)
_(hCE,cEE)
_(cBE,hCE)
}
cBE.wxXCkey=1
cBE.wxXCkey=3
return r
}
e_[x[16]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
var m17=function(e,s,r,gg){
var z=gz$gwx16_18()
var lGE=_v()
_(r,lGE)
if(_oz(z,0,e,s,gg)){lGE.wxVkey=1
var aHE=_n('logistics-body')
_rz(z,aHE,'compid',1,e,s,gg)
_(lGE,aHE)
}
lGE.wxXCkey=1
lGE.wxXCkey=3
return r
}
e_[x[17]]={f:m17,j:[],i:[],ti:[],ic:[]}
d_[x[18]]={}
var m18=function(e,s,r,gg){
var z=gz$gwx16_19()
var eJE=_v()
_(r,eJE)
if(_oz(z,0,e,s,gg)){eJE.wxVkey=1
}
eJE.wxXCkey=1
return r
}
e_[x[18]]={f:m18,j:[],i:[],ti:[],ic:[]}
d_[x[19]]={}
var m19=function(e,s,r,gg){
var z=gz$gwx16_20()
var oLE=_v()
_(r,oLE)
if(_oz(z,0,e,s,gg)){oLE.wxVkey=1
}
oLE.wxXCkey=1
return r
}
e_[x[19]]={f:m19,j:[],i:[],ti:[],ic:[]}
d_[x[20]]={}
var m20=function(e,s,r,gg){
var z=gz$gwx16_21()
var oNE=_v()
_(r,oNE)
if(_oz(z,0,e,s,gg)){oNE.wxVkey=1
var fOE=_n('view')
_rz(z,fOE,'class',1,e,s,gg)
var hQE=_mz(z,'scroll-view',['class',2,'scrollY',1],[],e,s,gg)
var oRE=_v()
_(hQE,oRE)
if(_oz(z,4,e,s,gg)){oRE.wxVkey=1
}
var cSE=_n('goods-intro')
_rz(z,cSE,'compid',5,e,s,gg)
_(hQE,cSE)
oRE.wxXCkey=1
_(fOE,hQE)
var cPE=_v()
_(fOE,cPE)
if(_oz(z,6,e,s,gg)){cPE.wxVkey=1
var oTE=_n('exchange-warn-pop')
_rz(z,oTE,'compid',7,e,s,gg)
_(cPE,oTE)
}
cPE.wxXCkey=1
cPE.wxXCkey=3
_(oNE,fOE)
}
oNE.wxXCkey=1
oNE.wxXCkey=3
return r
}
e_[x[20]]={f:m20,j:[],i:[],ti:[],ic:[]}
d_[x[21]]={}
var m21=function(e,s,r,gg){
var z=gz$gwx16_22()
var aVE=_v()
_(r,aVE)
if(_oz(z,0,e,s,gg)){aVE.wxVkey=1
}
aVE.wxXCkey=1
return r
}
e_[x[21]]={f:m21,j:[],i:[],ti:[],ic:[]}
d_[x[22]]={}
var m22=function(e,s,r,gg){
var z=gz$gwx16_23()
var eXE=_v()
_(r,eXE)
if(_oz(z,0,e,s,gg)){eXE.wxVkey=1
var bYE=_mz(z,'scroll-view',['bindscrolltolower',1,'class',1,'scrollY',2],[],e,s,gg)
var oZE=_v()
_(bYE,oZE)
if(_oz(z,4,e,s,gg)){oZE.wxVkey=1
var x1E=_n('view')
_rz(z,x1E,'class',5,e,s,gg)
var f3E=_v()
_(x1E,f3E)
var c4E=function(o6E,h5E,c7E,gg){
var l9E=_n('exchange-borader')
_rz(z,l9E,'compid',10,o6E,h5E,gg)
_(c7E,l9E)
return c7E
}
f3E.wxXCkey=4
_2z(z,8,c4E,e,s,gg,f3E,'order','index','$LS__temp2')
var o2E=_v()
_(x1E,o2E)
if(_oz(z,11,e,s,gg)){o2E.wxVkey=1
}
o2E.wxXCkey=1
_(oZE,x1E)
}
else{oZE.wxVkey=2
}
oZE.wxXCkey=1
oZE.wxXCkey=3
_(eXE,bYE)
}
eXE.wxXCkey=1
eXE.wxXCkey=3
return r
}
e_[x[22]]={f:m22,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['pages/mall/_mall/mall_body/mall_nogoods.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall/_mall/mall_body/mall_nogoods.wxml'] = [$gwx16, './pages/mall/_mall/mall_body/mall_nogoods.wxml'];else __wxAppCode__['pages/mall/_mall/mall_body/mall_nogoods.wxml'] = $gwx16( './pages/mall/_mall/mall_body/mall_nogoods.wxml' );
		__wxAppCode__['pages/mall/_mall/mall_body/mall_sideboard.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall/_mall/mall_body/mall_sideboard.wxml'] = [$gwx16, './pages/mall/_mall/mall_body/mall_sideboard.wxml'];else __wxAppCode__['pages/mall/_mall/mall_body/mall_sideboard.wxml'] = $gwx16( './pages/mall/_mall/mall_body/mall_sideboard.wxml' );
		__wxAppCode__['pages/mall/_mall/mall_heard/card_header.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall/_mall/mall_heard/card_header.wxml'] = [$gwx16, './pages/mall/_mall/mall_heard/card_header.wxml'];else __wxAppCode__['pages/mall/_mall/mall_heard/card_header.wxml'] = $gwx16( './pages/mall/_mall/mall_heard/card_header.wxml' );
		__wxAppCode__['pages/mall/_mall/mall_heard/mall_card.json'] = {"component":true,"usingComponents":{},"componentPlaceholder":{"getcard":"view"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall/_mall/mall_heard/mall_card.wxml'] = [$gwx16, './pages/mall/_mall/mall_heard/mall_card.wxml'];else __wxAppCode__['pages/mall/_mall/mall_heard/mall_card.wxml'] = $gwx16( './pages/mall/_mall/mall_heard/mall_card.wxml' );
		__wxAppCode__['pages/mall/_mall/mall_heard/mall_tabs.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall/_mall/mall_heard/mall_tabs.wxml'] = [$gwx16, './pages/mall/_mall/mall_heard/mall_tabs.wxml'];else __wxAppCode__['pages/mall/_mall/mall_heard/mall_tabs.wxml'] = $gwx16( './pages/mall/_mall/mall_heard/mall_tabs.wxml' );
		__wxAppCode__['pages/mall/index.json'] = {"usingComponents":{"card-header":"./_mall/mall_heard/card_header","heytea-components":"../../components/heyteaComponents/index","mall-card":"./_mall/mall_heard/mall_card","mall-tabs":"./_mall/mall_heard/mall_tabs","mall-side-board":"./_mall/mall_body/mall_sideboard","mall-nogoods":"./_mall/mall_body/mall_nogoods","net-work-error":"../../components/network_error/network_error","maintain":"../../components/common/maintain","urgent-notice":"../../components/urgent_notice/index"},"navigationStyle":"custom","transparentTitle":"always","defaultTitle":""};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall/index.wxml'] = [$gwx16, './pages/mall/index.wxml'];else __wxAppCode__['pages/mall/index.wxml'] = $gwx16( './pages/mall/index.wxml' );
		__wxAppCode__['pages/mall/mall_detail/_mall_detail/format_info_pop.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall/mall_detail/_mall_detail/format_info_pop.wxml'] = [$gwx16, './pages/mall/mall_detail/_mall_detail/format_info_pop.wxml'];else __wxAppCode__['pages/mall/mall_detail/_mall_detail/format_info_pop.wxml'] = $gwx16( './pages/mall/mall_detail/_mall_detail/format_info_pop.wxml' );
		__wxAppCode__['pages/mall/mall_detail/_mall_detail/introduce_line.json'] = {"component":true,"usingComponents":{"ht-modal":"../../../../components/modal/modal"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall/mall_detail/_mall_detail/introduce_line.wxml'] = [$gwx16, './pages/mall/mall_detail/_mall_detail/introduce_line.wxml'];else __wxAppCode__['pages/mall/mall_detail/_mall_detail/introduce_line.wxml'] = $gwx16( './pages/mall/mall_detail/_mall_detail/introduce_line.wxml' );
		__wxAppCode__['pages/mall/mall_detail/_mall_detail/mall_introduce_list.json'] = {"component":true,"usingComponents":{"introduce-line":"./introduce_line"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall/mall_detail/_mall_detail/mall_introduce_list.wxml'] = [$gwx16, './pages/mall/mall_detail/_mall_detail/mall_introduce_list.wxml'];else __wxAppCode__['pages/mall/mall_detail/_mall_detail/mall_introduce_list.wxml'] = $gwx16( './pages/mall/mall_detail/_mall_detail/mall_introduce_list.wxml' );
		__wxAppCode__['pages/mall/mall_detail/_mall_detail/mall_name_point.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall/mall_detail/_mall_detail/mall_name_point.wxml'] = [$gwx16, './pages/mall/mall_detail/_mall_detail/mall_name_point.wxml'];else __wxAppCode__['pages/mall/mall_detail/_mall_detail/mall_name_point.wxml'] = $gwx16( './pages/mall/mall_detail/_mall_detail/mall_name_point.wxml' );
		__wxAppCode__['pages/mall/mall_detail/_mall_detail/mall_pic.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall/mall_detail/_mall_detail/mall_pic.wxml'] = [$gwx16, './pages/mall/mall_detail/_mall_detail/mall_pic.wxml'];else __wxAppCode__['pages/mall/mall_detail/_mall_detail/mall_pic.wxml'] = $gwx16( './pages/mall/mall_detail/_mall_detail/mall_pic.wxml' );
		__wxAppCode__['pages/mall/mall_detail/_mall_detail/sure_exchange_box.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall/mall_detail/_mall_detail/sure_exchange_box.wxml'] = [$gwx16, './pages/mall/mall_detail/_mall_detail/sure_exchange_box.wxml'];else __wxAppCode__['pages/mall/mall_detail/_mall_detail/sure_exchange_box.wxml'] = $gwx16( './pages/mall/mall_detail/_mall_detail/sure_exchange_box.wxml' );
		__wxAppCode__['pages/mall/mall_detail/_mall_detail/warm_score_pop.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall/mall_detail/_mall_detail/warm_score_pop.wxml'] = [$gwx16, './pages/mall/mall_detail/_mall_detail/warm_score_pop.wxml'];else __wxAppCode__['pages/mall/mall_detail/_mall_detail/warm_score_pop.wxml'] = $gwx16( './pages/mall/mall_detail/_mall_detail/warm_score_pop.wxml' );
		__wxAppCode__['pages/mall/mall_detail/index.json'] = {"usingComponents":{"maintain":"../../../components/common/maintain","mall-pic":"./_mall_detail/mall_pic","mall-name-point":"./_mall_detail/mall_name_point","mall-introduce-list":"./_mall_detail/mall_introduce_list","adapter-xr-btn-2":"../../../components/common/adapterXrBtn2","sure-exchange-box":"./_mall_detail/sure_exchange_box","warm-score-pop":"./_mall_detail/warm_score_pop","format-info-pop":"./_mall_detail/format_info_pop"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall/mall_detail/index.wxml'] = [$gwx16, './pages/mall/mall_detail/index.wxml'];else __wxAppCode__['pages/mall/mall_detail/index.wxml'] = $gwx16( './pages/mall/mall_detail/index.wxml' );
		__wxAppCode__['pages/mall/mall_logistics/_mall_logistics/logistics_body/_logistics_body/logistics_state.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall/mall_logistics/_mall_logistics/logistics_body/_logistics_body/logistics_state.wxml'] = [$gwx16, './pages/mall/mall_logistics/_mall_logistics/logistics_body/_logistics_body/logistics_state.wxml'];else __wxAppCode__['pages/mall/mall_logistics/_mall_logistics/logistics_body/_logistics_body/logistics_state.wxml'] = $gwx16( './pages/mall/mall_logistics/_mall_logistics/logistics_body/_logistics_body/logistics_state.wxml' );
		__wxAppCode__['pages/mall/mall_logistics/_mall_logistics/logistics_body/_logistics_body/logistics_trail.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall/mall_logistics/_mall_logistics/logistics_body/_logistics_body/logistics_trail.wxml'] = [$gwx16, './pages/mall/mall_logistics/_mall_logistics/logistics_body/_logistics_body/logistics_trail.wxml'];else __wxAppCode__['pages/mall/mall_logistics/_mall_logistics/logistics_body/_logistics_body/logistics_trail.wxml'] = $gwx16( './pages/mall/mall_logistics/_mall_logistics/logistics_body/_logistics_body/logistics_trail.wxml' );
		__wxAppCode__['pages/mall/mall_logistics/_mall_logistics/logistics_body/logistics_body.json'] = {"component":true,"usingComponents":{"logistics-state":"./_logistics_body/logistics_state","logistics-trail":"./_logistics_body/logistics_trail"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall/mall_logistics/_mall_logistics/logistics_body/logistics_body.wxml'] = [$gwx16, './pages/mall/mall_logistics/_mall_logistics/logistics_body/logistics_body.wxml'];else __wxAppCode__['pages/mall/mall_logistics/_mall_logistics/logistics_body/logistics_body.wxml'] = $gwx16( './pages/mall/mall_logistics/_mall_logistics/logistics_body/logistics_body.wxml' );
		__wxAppCode__['pages/mall/mall_logistics/index.json'] = {"usingComponents":{"logistics-body":"./_mall_logistics/logistics_body/logistics_body"},"navigationBarTitleText":"物流信息","backgroundColor":"#FEFFFA"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall/mall_logistics/index.wxml'] = [$gwx16, './pages/mall/mall_logistics/index.wxml'];else __wxAppCode__['pages/mall/mall_logistics/index.wxml'] = $gwx16( './pages/mall/mall_logistics/index.wxml' );
		__wxAppCode__['pages/mall/mall_sure_exchange/_mall_sure_exchange/exchange_warn_pop.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall/mall_sure_exchange/_mall_sure_exchange/exchange_warn_pop.wxml'] = [$gwx16, './pages/mall/mall_sure_exchange/_mall_sure_exchange/exchange_warn_pop.wxml'];else __wxAppCode__['pages/mall/mall_sure_exchange/_mall_sure_exchange/exchange_warn_pop.wxml'] = $gwx16( './pages/mall/mall_sure_exchange/_mall_sure_exchange/exchange_warn_pop.wxml' );
		__wxAppCode__['pages/mall/mall_sure_exchange/_mall_sure_exchange/goods_intro.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall/mall_sure_exchange/_mall_sure_exchange/goods_intro.wxml'] = [$gwx16, './pages/mall/mall_sure_exchange/_mall_sure_exchange/goods_intro.wxml'];else __wxAppCode__['pages/mall/mall_sure_exchange/_mall_sure_exchange/goods_intro.wxml'] = $gwx16( './pages/mall/mall_sure_exchange/_mall_sure_exchange/goods_intro.wxml' );
		__wxAppCode__['pages/mall/mall_sure_exchange/index.json'] = {"usingComponents":{"goods-intro":"./_mall_sure_exchange/goods_intro","exchange-warn-pop":"./_mall_sure_exchange/exchange_warn_pop"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall/mall_sure_exchange/index.wxml'] = [$gwx16, './pages/mall/mall_sure_exchange/index.wxml'];else __wxAppCode__['pages/mall/mall_sure_exchange/index.wxml'] = $gwx16( './pages/mall/mall_sure_exchange/index.wxml' );
		__wxAppCode__['pages/mall/my_exchange/_my_exchange/exchangeBorader.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall/my_exchange/_my_exchange/exchangeBorader.wxml'] = [$gwx16, './pages/mall/my_exchange/_my_exchange/exchangeBorader.wxml'];else __wxAppCode__['pages/mall/my_exchange/_my_exchange/exchangeBorader.wxml'] = $gwx16( './pages/mall/my_exchange/_my_exchange/exchangeBorader.wxml' );
		__wxAppCode__['pages/mall/my_exchange/index.json'] = {"usingComponents":{"exchange-borader":"./_my_exchange/exchangeBorader"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall/my_exchange/index.wxml'] = [$gwx16, './pages/mall/my_exchange/index.wxml'];else __wxAppCode__['pages/mall/my_exchange/index.wxml'] = $gwx16( './pages/mall/my_exchange/index.wxml' );
	
	__wxRoute = 'pages/mall/_mall/mall_body/mall_nogoods';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall/_mall/mall_body/mall_nogoods.js';	define("pages/mall/_mall/mall_body/mall_nogoods.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[553],{2177:function(t,o,n){n(746)},2178:function(t,o,n){},3748:function(t,o,n){n.r(o),n(2177),o=n(5);var a=n.n(o),e=(o=n(6),o=n.n(o),n(3)),s=n.n(e),l=(e=n(9),n.n(e)),_=(e=n(7),e=n.n(e),n(0)),r=n.n(_),c=(_=n(4),n(2178),n(49)),p=_.c.hosts.cdn;function i(){var t,o;a()(this,i);for(var n=arguments.length,e=Array(n),l=0;l<n;l++)e[l]=arguments[l];return(o=t=s()(this,(t=i.__proto__||Object.getPrototypeOf(i)).call.apply(t,[this].concat(e)))).$usedState=["cdn","mall_no_goods"],t.customComponents=[],s()(t,o)}_=r.a.Component,e()(i,_),o()(i,[{key:"_constructor",value:function(t){l()(i.prototype.__proto__||Object.getPrototypeOf(i.prototype),"_constructor",this).call(this,t),this.$$refs=new r.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=Object(c.a)("mall").mall_no_goods;return Object.assign(this.__state,{cdn:p,mall_no_goods:t}),this.__state}}]),_=e=i,e.$$events=[],e.$$componentPath="pages/mall/_mall/mall_body/mall_nogoods",o=_,Component(n(0).default.createComponent(o))},746:function(t,o,n){t.exports=n.p+"pages/mall/_mall/mall_body/mall_nogoods.wxml"}},[[3748,0,1,2,3]]]); 
 			}); 	require("pages/mall/_mall/mall_body/mall_nogoods.js");
 		__wxRoute = 'pages/mall/_mall/mall_body/mall_sideboard';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall/_mall/mall_body/mall_sideboard.js';	define("pages/mall/_mall/mall_body/mall_sideboard.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[554],{2175:function(t,e,a){a(745)},2176:function(t,e,a){},3747:function(t,e,a){a.r(e),a(2175),e=a(5);var o=a.n(e),s=(e=a(6),e=a.n(e),a(3)),n=a.n(s),r=(s=a(9),a.n(s)),l=(s=a(7),s=a.n(s),a(0)),_=a.n(l),m=(l=a(4),a(142)),i=a(62),p=a(18),u=a(28),c=(a(2176),m.b.STAR),h=m.b.GO,y=l.c.hosts.cdn,b=l.c.routes.mallDetail;function f(){var t,e;o()(this,f);for(var a=arguments.length,s=Array(a),r=0;r<a;r++)s[r]=arguments[r];return(e=t=n()(this,(t=f.__proto__||Object.getPrototypeOf(f)).call.apply(t,[this].concat(s)))).$usedState=["anonymousState__temp","anonymousState__temp2","isStar","http_url","image_url","isOut","cdn","mall_star_member","score","mall_point"],t.customComponents=[],n()(t,e)}l=_.a.Component,s()(f,l),e()(f,[{key:"_constructor",value:function(t){r()(f.prototype.__proto__||Object.getPrototypeOf(f.prototype),"_constructor",this).call(this,t),this.$$refs=new _.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.__props,e=(a=Object(i.a)("mall")).mall_star_member,a=a.mall_point,o=(t=t.item).http_url,s=t.image_url,n=t.score,r=t.isOut,l=t.id,_=t.isStar,f=t.name,d=(t=t.limit_member_level,u.a.getSysInfo());return this.$AF0=function(){p.b.to(b+"?id="+l+"&type="+m.d[_?c:h])},d=u.a.cutText(f,24),f=t&&5===Number(t),Object.assign(this.__state,{anonymousState__temp:d,anonymousState__temp2:f,isStar:_,http_url:o,image_url:s,isOut:r,cdn:y,mall_star_member:e,score:n,mall_point:a}),this.__state}},{key:"$AF0",value:function(t){}}]),l=s=f,s.$$events=["$AF0"],(e=l).defaultProps={item:{http_url:"xxx",id:0,image_url:"xxx",mall_type:0,name:"",score:0,store:0,isOut:!(s.$$componentPath="pages/mall/_mall/mall_body/mall_sideboard"),isStar:!1}},Component(a(0).default.createComponent(e))},745:function(t,e,a){t.exports=a.p+"pages/mall/_mall/mall_body/mall_sideboard.wxml"}},[[3747,0,1,2,3]]]); 
 			}); 	require("pages/mall/_mall/mall_body/mall_sideboard.js");
 		__wxRoute = 'pages/mall/_mall/mall_heard/card_header';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall/_mall/mall_heard/card_header.js';	define("pages/mall/_mall/mall_heard/card_header.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[555],{2169:function(t,e,a){a(742)},2170:function(t,e,a){},3744:function(t,e,a){a.r(e),a(2169),e=a(5);var n=a.n(e),o=(e=a(6),e=a.n(e),a(3)),s=a.n(o),c=(o=a(9),a.n(o)),i=(o=a(7),o=a.n(o),a(0)),r=a.n(i),_=a(4),p=a(19),l=a(49),h=(a(2170),_.c.hosts.cdn),u=h+"/img/common/icon_black_back.png";function m(){var t,e;n()(this,m);for(var a=arguments.length,o=Array(a),c=0;c<a;c++)o[c]=arguments[c];return(e=t=s()(this,(t=m.__proto__||Object.getPrototypeOf(m)).call.apply(t,[this].concat(o)))).$usedState=["anonymousState__temp","anonymousState__temp2","isChange","BlackIconBack"],t.customComponents=[],s()(t,e)}h=r.a.Component,o()(m,h),e()(m,[{key:"_constructor",value:function(t){c()(m.prototype.__proto__||Object.getPrototypeOf(m.prototype),"_constructor",this).call(this,t),this.$$refs=new r.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.__props,e=Object(l.a)("mall"),a=(e=t.isChange,t=t.opacity,t=Object(i.internal_inline_style)({width:"100%",minHeight:"auto"}),Object(i.internal_inline_style)({height:Object(p.f)().statusBarHeight+"px",width:"100%"}));return this.$AF0=function(){r.a.navigateBack({fail:function(){r.a.switchTab({url:_.c.routes.menu})}})},Object.assign(this.__state,{anonymousState__temp:t,anonymousState__temp2:a,isChange:e,BlackIconBack:u}),this.__state}},{key:"$AF0",value:function(t){}}]),h=o=m,o.$$events=["$AF0"],o.$$componentPath="pages/mall/_mall/mall_heard/card_header",e=h,Component(a(0).default.createComponent(e))},742:function(t,e,a){t.exports=a.p+"pages/mall/_mall/mall_heard/card_header.wxml"}},[[3744,0,1,2,3]]]); 
 			}); 	require("pages/mall/_mall/mall_heard/card_header.js");
 		__wxRoute = 'pages/mall/_mall/mall_heard/mall_card';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall/_mall/mall_heard/mall_card.js';	define("pages/mall/_mall/mall_heard/mall_card.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[556],{2171:function(t,e,n){n(743)},2172:function(t,e,n){},3745:function(t,e,n){n.r(e),n(2171),e=n(5);var o=n.n(e),a=(e=n(6),e=n.n(e),n(3)),l=n.n(a),c=(a=n(9),n.n(a)),s=(a=n(7),a=n.n(a),n(0)),r=n.n(s),i=(s=n(4),n(20)),_=n(62),p=n(14),u=(n(2172),s.c.hosts.cdn),m=s.c.routes;function h(){var t,e;o()(this,h);for(var n=arguments.length,a=Array(n),c=0;c<n;c++)a[c]=arguments[c];return(e=t=l()(this,(t=h.__proto__||Object.getPrototypeOf(h)).call.apply(t,[this].concat(a)))).config={componentPlaceholder:{getcard:"view"}},t.$usedState=["isVR","showCard","cdn","mall_canuse_point","score","mall_point_detail","mall_exchange_log","my_points_rule"],t.customComponents=[],l()(t,e)}s=r.a.Component,a()(h,s),e()(h,[{key:"_constructor",value:function(t){c()(h.prototype.__proto__||Object.getPrototypeOf(h.prototype),"_constructor",this).call(this,t),this.$$refs=new r.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=function(t){r.a.navigateTo({url:t})},e=(o=this.__props).isVR,n=o.score,o=o.showEntrance,a=p.a.isGuest,l=(s=Object(_.a)("mall")).mall_canuse_point,c=s.mall_point_detail,s=s.mall_exchange_log,i=Object(_.a)("member").my_points_rule;return a=!a&&o,this.$AF0=function(){return t(m.myPoints)},this.$AF1=function(){return t(m.myExchange)},this.$AF2=function(){return t(m.protocolPoint)},Object.assign(this.__state,{isVR:e,showCard:a,cdn:u,mall_canuse_point:l,score:n,mall_point_detail:c,mall_exchange_log:s,my_points_rule:i}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){}},{key:"$AF2",value:function(t){}}]),s=a=h,a.$$events=["$AF0","$AF1","$AF2"],a.$$componentPath="pages/mall/_mall/mall_heard/mall_card",(e=s).config={componentPlaceholder:{getcard:"view"}},Object(i.inject)("user")(Object(i.observer)(e)),Component(n(0).default.createComponent(e))},743:function(t,e,n){t.exports=n.p+"pages/mall/_mall/mall_heard/mall_card.wxml"}},[[3745,0,1,2,3]]]); 
 			}); 	require("pages/mall/_mall/mall_heard/mall_card.js");
 		__wxRoute = 'pages/mall/_mall/mall_heard/mall_tabs';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall/_mall/mall_heard/mall_tabs.js';	define("pages/mall/_mall/mall_heard/mall_tabs.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[557],{2173:function(t,e,a){a(744)},2174:function(t,e,a){},3746:function(t,e,a){a.r(e),a(2173),e=a(5);var n,o=a.n(e),r=(e=a(6),e=a.n(e),a(3)),s=a.n(r),i=(r=a(9),a.n(r)),p=(r=a(7),r=a.n(r),a(0)),l=a.n(p),_=a(142);function c(){var t,e;o()(this,c);for(var a=arguments.length,n=Array(a),r=0;r<a;r++)n[r]=arguments[r];return(e=t=s()(this,(t=c.__proto__||Object.getPrototypeOf(c)).call.apply(t,[this].concat(n)))).$usedState=["anonymousState__temp","loopArray1027","tabList","currentItem","unsale","isVR","onChooseArea"],t.$AF0Map={},t.customComponents=[],s()(t,e)}a(2174),n=p.Component,r()(c,n),e()(c,[{key:"_constructor",value:function(t){i()(c.prototype.__proto__||Object.getPrototypeOf(c.prototype),"_constructor",this).call(this,t),this.$$refs=new l.a.RefsArray}},{key:"_createData",value:function(){var t=this,e=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},a=this.__props).currentItem,a=a.unsale?_.a:_.a.slice(0,1),n=Object(p.internal_inline_style)({top:this.__props.isVR?"74px":"64px"}),o=a.map((function(a,n){var o,r=(o=(a={$original:Object(p.internal_get_original)(a)}).$original).title,s=(o=o.type)===e.type,i="mall-tab-"+n;return t.$AF0Map[n="cadaz"+n]=t.__props.onChooseArea(a.$original),{title:r,type:o,isActive:s,$LS__temp3:i,_$indexKey:n,$original:a.$original}}));return Object.assign(this.__state,{anonymousState__temp:n,loopArray1027:o,tabList:a}),this.__state}},{key:"$AF0",value:function(t){for(var e,a=arguments.length,n=Array(1<a?a-1:0),o=1;o<a;o++)n[o-1]=arguments[o];return this.$AF0Map[t]&&(e=this.$AF0Map)[t].apply(e,n)}}]),n=r=c,r.$$events=["$AF0"],(e=n).defaultProps={currentItem:{type:"",title:"",isVR:!(r.$$componentPath="pages/mall/_mall/mall_heard/mall_tabs")},onChooseArea:function(){return null},unsale:!1},Component(a(0).default.createComponent(e))},744:function(t,e,a){t.exports=a.p+"pages/mall/_mall/mall_heard/mall_tabs.wxml"}},[[3746,0,1,2,3]]]); 
 			}); 	require("pages/mall/_mall/mall_heard/mall_tabs.js");
 		__wxRoute = 'pages/mall/mall_detail/_mall_detail/format_info_pop';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall/mall_detail/_mall_detail/format_info_pop.js';	define("pages/mall/mall_detail/_mall_detail/format_info_pop.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[559],{2192:function(t,e,a){a(754)},2193:function(t,e,a){},3756:function(t,e,a){a.r(e),a(2192),e=a(5);var n=a.n(e),o=(e=a(6),e=a.n(e),a(3)),i=a.n(o),l=(o=a(9),a.n(o)),r=(o=a(7),o=a.n(o),a(0)),s=a.n(r),c=a(4),p=(a(2193),a(49)),_=c.c.hosts.cdn;function f(){var t,e;n()(this,f);for(var a=arguments.length,o=Array(a),l=0;l<a;l++)o[l]=arguments[l];return(e=t=i()(this,(t=f.__proto__||Object.getPrototypeOf(f)).call.apply(t,[this].concat(o)))).$usedState=["loopArray1023","cdn","specificationKeysObj","mall_detail_choose_type","score","mall_point","mall_detail_goto_exchange"],t.$AF2Map={},t.customComponents=[],i()(t,e)}c=s.a.Component,o()(f,c),e()(f,[{key:"_constructor",value:function(t){l()(f.prototype.__proto__||Object.getPrototypeOf(f.prototype),"_constructor",this).call(this,t),this.$$refs=new s.a.RefsArray}},{key:"_createData",value:function(){var t=this,e=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.__props),a=(o=Object(p.a)("mall")).mall_detail_choose_type,n=o.mall_point,o=o.mall_detail_goto_exchange,i=e.specificationKeysObj,l=e.selectArrs,s=e.score,c=e.handleGoToExchange,f=e.handleToggleFormatPop,u=e.onChangeSelectStatus,m=function(t,e,a){0!==e&&((e=l.slice())[t]===a?e.splice(t,1,""):e[t]=a,u(e))};return this.$AF0=function(t){t.preventDefault(),t.stopPropagation()},this.$AF1=function(){return f(!1)},this.$AF3=c,e=i.map((function(e,a){var n,o=(n=(e={$original:Object(r.internal_get_original)(e)}).$original).name,i="form-item-"+a,s=(n=n.vals).map((function(n,o){var i,s=(i=(n={$original:Object(r.internal_get_original)(n)}).$original).id,c=i.text,p=i.status,_="format-item-btn "+(0===p&&" format-gray-btn")+" "+((i=l[a]===s)&&" format-active-btn"),f="f-item-btn-font "+(0===p&&" f-gray-btn-font")+" "+(i&&" f-act-btn-font"),u=`caciz${a}-`+o;return t.$AF2Map[u]=function(){return m(a,p,s)},{id:s,text:c,status:p,isActive:i,btnClass:_,btnFont:f,name:e.name,vals:e.vals,_$indexKey:u,$LS__temp4:"item-btn-"+o,$original:n.$original}}));return{name:o,vals:n,$LS__temp2:i,$AC__153:s,$original:e.$original}})),Object.assign(this.__state,{loopArray1023:e,cdn:_,specificationKeysObj:i,mall_detail_choose_type:a,score:s,mall_point:n,mall_detail_goto_exchange:o}),this.__state}},{key:"$AF0",value:function(t){t.stopPropagation()}},{key:"$AF1",value:function(t){}},{key:"$AF2",value:function(t){for(var e,a=arguments.length,n=Array(1<a?a-1:0),o=1;o<a;o++)n[o-1]=arguments[o];return this.$AF2Map[t]&&(e=this.$AF2Map)[t].apply(e,n)}},{key:"$AF3",value:function(t){}}]),c=o=f,o.$$events=["$AF0","$AF1","$AF2","$AF3"],o.$$componentPath="pages/mall/mall_detail/_mall_detail/format_info_pop",(e=c).defaultProps={specificationKeysObj:[],selectArrs:[],score:0,onChangeSelectStatus:function(){},handleGoToExchange:function(){}},Component(a(0).default.createComponent(e))},754:function(t,e,a){t.exports=a.p+"pages/mall/mall_detail/_mall_detail/format_info_pop.wxml"}},[[3756,0,1,2,3]]]); 
 			}); 	require("pages/mall/mall_detail/_mall_detail/format_info_pop.js");
 		__wxRoute = 'pages/mall/mall_detail/_mall_detail/introduce_line';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall/mall_detail/_mall_detail/introduce_line.js';	define("pages/mall/mall_detail/_mall_detail/introduce_line.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[560],{2185:function(t,e,o){o(750)},2186:function(t,e,o){},3752:function(t,e,o){o.r(e),o(2185),e=o(1);var n,a=o.n(e),i=(e=o(5),o.n(e)),r=(e=o(6),e=o.n(e),o(3)),c=o.n(r),l=(r=o(9),o.n(r)),p=(r=o(7),r=o.n(r),o(0)),s=o.n(p);function u(){var t,e;i()(this,u);for(var o=arguments.length,n=Array(o),a=0;a<o;a++)n[a]=arguments[a];return(e=t=c()(this,(e=u.__proto__||Object.getPrototypeOf(u)).call.apply(e,[this].concat(n)))).$usedState=["anonymousState__temp3","anonymousState__temp4","anonymousState__temp5","loopArray1025","$compid__2731","contentList","productLabelMoreCss","isCommonHide","curContent","productLabelMore","productDetailPop","canHide","content","lineTitle"],t.controlProductPop=function(){t.setState({curContent:0<arguments.length&&void 0!==arguments[0]?arguments[0]:"",productDetailPop:!t.state.productDetailPop})},t.htTextLayout=function(e){t.setState({productLabelMore:50<e.layout.height})},t.calculateProductLabel=function(){s.a.createSelectorQuery().in(t.$scope).select(".intro-content-p").boundingClientRect((function(e){e&&69<e.height&&t.setState({productLabelMore:!0})})).exec((function(t){}))},t.$AF0Map={},t.customComponents=["HtModal"],c()(t,e)}o(2186),n=p.Component,r()(u,n),e()(u,[{key:"_constructor",value:function(){l()(u.prototype.__proto__||Object.getPrototypeOf(u.prototype),"_constructor",this).apply(this,arguments),this.state={productLabelMore:!1,curContent:"",productDetailPop:!1},this.$$refs=new s.a.RefsArray}},{key:"componentDidMount",value:function(){this.props.canHide&&this.calculateProductLabel()}},{key:"_createData",value:function(){var t=this,e=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),o=(e=Object(p.genCompid)(e+"$compid__2731"),(e=a()(e,2))[0]),n=(e=e[1],(l=this.__props).content),i=(r=this.__state).productLabelMore,r=r.productDetailPop,c=(l=void 0!==(l=l.canHide)&&l)&&i,l=(i=i&&l?" p-coupon-detail-desc-label_product_after":"",Array.isArray(n)?n.filter((function(t){return t})):[]),s=(n=l.length?Object(p.internal_inline_style)({height:"14px"}):null,function(){t.controlProductPop("")}),u=Object(p.internal_inline_style)({borderTopStyle:"solid",borderTopColor:"#E5E5E5",borderTopWidth:1}),_=(this.$AF1=function(){t.controlProductPop("")},l.map((function(e,o){var n=(e={$original:Object(p.internal_get_original)(e)}).$original+o;return t.$AF0Map[o="cacjz"+o]=function(){t.controlProductPop(e.$original)},{$LS__temp2:n,_$indexKey:o,$original:e.$original}})));return p.propsManager.set({animationType:"fade",visible:r,cancelable:s},e,o),Object.assign(this.__state,{anonymousState__temp3:n,anonymousState__temp4:s,anonymousState__temp5:u,loopArray1025:_,$compid__2731:e,contentList:l,productLabelMoreCss:i,isCommonHide:c}),this.__state}},{key:"$AF0",value:function(t){for(var e,o=arguments.length,n=Array(1<o?o-1:0),a=1;a<o;a++)n[a-1]=arguments[a];return this.$AF0Map[t]&&(e=this.$AF0Map)[t].apply(e,n)}},{key:"$AF1",value:function(t){}}]),n=r=u,r.$$events=["$AF0","$AF1"],r.$$componentPath="pages/mall/mall_detail/_mall_detail/introduce_line",e=n,Component(o(0).default.createComponent(e))},750:function(t,e,o){t.exports=o.p+"pages/mall/mall_detail/_mall_detail/introduce_line.wxml"}},[[3752,0,1,2]]]); 
 			}); 	require("pages/mall/mall_detail/_mall_detail/introduce_line.js");
 		__wxRoute = 'pages/mall/mall_detail/_mall_detail/mall_introduce_list';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall/mall_detail/_mall_detail/mall_introduce_list.js';	define("pages/mall/mall_detail/_mall_detail/mall_introduce_list.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[561],{2183:function(e,t,_){_(749)},2184:function(e,t,_){},3751:function(e,t,_){_.r(t),_(2183),t=_(1);var n=_.n(t),o=(t=_(5),_.n(t)),a=(t=_(6),t=_.n(t),_(3)),l=_.n(a),i=(a=_(9),_.n(a)),p=(a=_(7),a=_.n(a),_(0)),m=_.n(p),c=(_(2184),_(10)),s=_(49),d=c.a.template;function r(){var e,t;o()(this,r);for(var _=arguments.length,n=Array(_),a=0;a<_;a++)n[a]=arguments[a];return(t=e=l()(this,(e=r.__proto__||Object.getPrototypeOf(r)).call.apply(e,[this].concat(n)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","anonymousState__temp5","anonymousState__temp6","anonymousState__temp7","anonymousState__temp8","anonymousState__temp9","anonymousState__temp10","anonymousState__temp11","anonymousState__temp12","$compid__2732","$compid__2733","$compid__2734","$compid__2735","$compid__2736","$compid__2737","$compid__2738","$compid__2739","$compid__2740","$compid__2741","$compid__2742","$compid__2743","$compid__2744","$compid__2745","mall_type","type_num","remark","richtextRemark","mall_detail_good_introduce"],e.customComponents=["IntroduceLine"],l()(e,t)}c=m.a.Component,a()(r,c),t()(r,[{key:"_constructor",value:function(e){i()(r.prototype.__proto__||Object.getPrototypeOf(r.prototype),"_constructor",this).call(this,e),this.$$refs=new m.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var e=this.$prefix,t=Object(p.genCompid)(e+"$compid__2732"),_=(t=n()(t,2))[0],o=(t=t[1],Object(p.genCompid)(e+"$compid__2733")),a=(o=n()(o,2))[0],l=(o=o[1],Object(p.genCompid)(e+"$compid__2734")),i=(l=n()(l,2))[0],m=(l=l[1],Object(p.genCompid)(e+"$compid__2735")),c=(m=n()(m,2))[0],r=(m=m[1],Object(p.genCompid)(e+"$compid__2736")),u=(r=n()(r,2))[0],y=(r=r[1],Object(p.genCompid)(e+"$compid__2737")),$=(y=n()(y,2))[0],g=(y=y[1],Object(p.genCompid)(e+"$compid__2738")),h=(g=n()(g,2))[0],f=(g=g[1],Object(p.genCompid)(e+"$compid__2739")),b=(f=n()(f,2))[0],S=(f=f[1],Object(p.genCompid)(e+"$compid__2740")),j=(S=n()(S,2))[0],O=(S=S[1],Object(p.genCompid)(e+"$compid__2741")),C=(O=n()(O,2))[0],M=(O=O[1],Object(p.genCompid)(e+"$compid__2742")),T=(M=n()(M,2))[0],x=(M=M[1],Object(p.genCompid)(e+"$compid__2743")),k=(x=n()(x,2))[0],w=(x=x[1],Object(p.genCompid)(e+"$compid__2744")),v=(w=n()(w,2))[0],R=(w=w[1],e=Object(p.genCompid)(e+"$compid__2745"),(e=n()(e,2))[0]),P=(e=e[1],(X=this.__props.data).mall_type),A=X.type_num,H=X.type,I=X.period_type,E=X.period_day,J=X.unit_time,q=X.period_start,z=X.period_end,D=X.cut,G=X.enough,L=X.cname,B=X.discount,F=X.buy,K=X.fee,N=X.product_limit,Q=X.shop_limit,U=X.use_limit,V=X.content_text,W=X.remark,X=X.couponAppId,Y=(be=Object(s.a)("mall")).mall_detail_good_type,Z=be.mall_detail_term_title,ee=be.mall_detail_cut,te=be.mall_detail_enough,_e=be.mall_detail_cname,ne=be.mall_detail_discount_object,oe=be.mall_detail_discount_power,ae=be.mall_detail_first_create,le=be.mall_detail_first_content,ie=be.mall_detail_canuse_goods,pe=be.mall_detail_all_goods,me=be.mall_detail_canuse_shop,ce=be.mall_detail_all_shop,se=be.mall_detail_discount,de=be.mall_detail_buy_fee,re=be.mall_detail_term,ue=be.mall_detail_canuse_scene,ye=be.mall_detail_scene_take_self,$e=be.mall_detail_show_qrcode_use,ge=be.mall_detail_scene_self,he=be.mall_detail_scene_just_take,fe=be.mall_detail_use_Instructions,be=be.mall_detail_good_introduce,Se=function(e){return e?e.split("-").join("."):""},je=function(e){var t,_;return e?(t=new RegExp("<img","gi"),_=new RegExp("<p","gi"),(e=e.replace(t,"<img style='display: block;max-width: 100%;'")).replace(_,"<p style='line-height: 16px; font-size: 14px; color: #898989'")):""};je=je=je(W);var Oe="100003"===X;return X=1===P?[H||""]:null,H=1===P?[1===I?d(re,{period_day:E,unit_time:J}):Se(q)+" - "+Se(z)]:null,I=0===A&&1===P?[D||""]:null,re=0===A&&1===P?[G||""]:null,E=1===A&&1===P?[L||""]:null,J=2===A&&1===P?[d(de,{buy:F,fee:K})]:null,q=3===A&&1===P?[L||""]:null,Se=3===A&&1===P?[d(se,{discount:B})]:null,z=4===A&&1===P?[le]:null,D=1===P?(()=>{if(Oe)return["下单的商品在喜茶GO喜茶百货中可使用该券","下单后商品仅支持中国大陆地区（不含港澳台地区）的邮寄服务"];switch(U){case 0:return[ye,$e];case 1:return[ge,$e];case 2:return[he];default:return[""]}})():null,G=1===P?[V||""]:null,de=W&&1===P?[W||""]:null,1===P&&p.propsManager.set({lineTitle:Y,content:X},t,_),1===P&&p.propsManager.set({lineTitle:Z,content:H},o,a),1===P&&0===A&&p.propsManager.set({lineTitle:ee,content:I},l,i),1===P&&0===A&&p.propsManager.set({lineTitle:te,content:re},m,c),1===P&&1===A&&p.propsManager.set({lineTitle:_e,content:E,canHide:!0},r,u),1===P&&2===A&&p.propsManager.set({lineTitle:oe,content:J},y,$),1===P&&3===A&&p.propsManager.set({lineTitle:ne,content:q,canHide:!0},g,h),1===P&&3===A&&p.propsManager.set({lineTitle:oe,content:Se},f,b),1===P&&4===A&&p.propsManager.set({lineTitle:ae,content:z},S,j),1===P&&1!==A&&3!==A&&p.propsManager.set({lineTitle:ie,content:1===N?[pe]:[N],canHide:!0},O,C),1===P&&p.propsManager.set({lineTitle:1===Q&&Oe?"可用范围":me,content:1===Q?[Oe?"喜茶百货可用":ce]:[ce]},M,T),1===P&&p.propsManager.set({lineTitle:ue,content:D},x,k),1===P&&p.propsManager.set({lineTitle:fe,content:G},w,v),1===P&&W&&p.propsManager.set({lineTitle:be,content:de},e,R),Object.assign(this.__state,{anonymousState__temp:X,anonymousState__temp2:H,anonymousState__temp3:I,anonymousState__temp4:re,anonymousState__temp5:E,anonymousState__temp6:J,anonymousState__temp7:q,anonymousState__temp8:Se,anonymousState__temp9:z,anonymousState__temp10:D,anonymousState__temp11:G,anonymousState__temp12:de,$compid__2732:t,$compid__2733:o,$compid__2734:l,$compid__2735:m,$compid__2736:r,$compid__2737:y,$compid__2738:g,$compid__2739:f,$compid__2740:S,$compid__2741:O,$compid__2742:M,$compid__2743:x,$compid__2744:w,$compid__2745:e,mall_type:P,type_num:A,remark:W,richtextRemark:je,mall_detail_good_introduce:be}),this.__state}}]),c=a=r,a.$$events=[],a.$$componentPath="pages/mall/mall_detail/_mall_detail/mall_introduce_list",(t=c).defaultProps={data:{}},Component(_(0).default.createComponent(t))},749:function(e,t,_){e.exports=_.p+"pages/mall/mall_detail/_mall_detail/mall_introduce_list.wxml"}},[[3751,0,1,2,3]]]); 
 			}); 	require("pages/mall/mall_detail/_mall_detail/mall_introduce_list.js");
 		__wxRoute = 'pages/mall/mall_detail/_mall_detail/mall_name_point';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall/mall_detail/_mall_detail/mall_name_point.js';	define("pages/mall/mall_detail/_mall_detail/mall_name_point.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[562],{2181:function(t,e,a){a(748)},2182:function(t,e,a){},3750:function(t,e,a){a.r(e),a(2181),e=a(5);var n=a.n(e),o=(e=a(6),e=a.n(e),a(3)),l=a.n(o),s=(o=a(9),a.n(o)),m=(o=a(7),o=a.n(o),a(0)),_=a.n(m),r=a(49),i=(m=a(33),a.n(m)),p=a(58),c=(a(2182),["","全部会员","进阶贵宾及以上会员","高阶贵宾及以上会员","资深贵宾及以上会员","黑卡贵宾专享"]);function u(){var t,e;n()(this,u);for(var a=arguments.length,o=Array(a),s=0;s<a;s++)o[s]=arguments[s];return(e=t=l()(this,(t=u.__proto__||Object.getPrototypeOf(u)).call.apply(t,[this].concat(o)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","isStar","name","mall_star_member","limitMemberLevelTxt","limitMsg"],t.customComponents=[],l()(t,e)}m=_.a.Component,o()(u,m),e()(u,[{key:"_constructor",value:function(t){s()(u.prototype.__proto__||Object.getPrototypeOf(u.prototype),"_constructor",this).call(this,t),this.$$refs=new _.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=(n=this.__props).isStar,e=(n=n.data||{}).name,a=n.limitMsg,n=n.limit_member_level,o=(o=Object(r.a)("mall")).mall_star_member,l=c[n]||"",s=n&&!Object(p.c)(l)?i()("goods-point-vip-labels",5===Number(n)&&"labels-black-card"):null,m=(n=n&&!Object(p.c)(l),Boolean(a));return Object.assign(this.__state,{anonymousState__temp:s,anonymousState__temp2:n,anonymousState__temp3:m,isStar:t,name:e,mall_star_member:o,limitMemberLevelTxt:l,limitMsg:a}),this.__state}}]),m=o=u,o.$$events=[],(e=m).defaultProps={isStar:!(o.$$componentPath="pages/mall/mall_detail/_mall_detail/mall_name_point"),data:{}},Component(a(0).default.createComponent(e))},748:function(t,e,a){t.exports=a.p+"pages/mall/mall_detail/_mall_detail/mall_name_point.wxml"}},[[3750,0,1,2,3]]]); 
 			}); 	require("pages/mall/mall_detail/_mall_detail/mall_name_point.js");
 		__wxRoute = 'pages/mall/mall_detail/_mall_detail/mall_pic';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall/mall_detail/_mall_detail/mall_pic.js';	define("pages/mall/mall_detail/_mall_detail/mall_pic.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[563],{2179:function(t,a,e){e(747)},2180:function(t,a,e){},3749:function(t,a,e){e.r(a),e(2179),a=e(5);var l=e.n(a),o=(a=e(6),a=e.n(a),e(3)),r=e.n(o),n=(o=e(9),e.n(o)),i=(o=e(7),o=e.n(o),e(0)),p=e.n(i),s=e(142),_=(e(2180),s.c.Entity);function c(){var t,a;l()(this,c);for(var e=arguments.length,o=Array(e),n=0;n<e;n++)o[n]=arguments[n];return(a=t=r()(this,(t=c.__proto__||Object.getPrototypeOf(c)).call.apply(t,[this].concat(o)))).$usedState=["loopArray1026","imageUrls","http_url","isSellOut","productData"],t.customComponents=[],r()(t,a)}s=i.Component,o()(c,s),a()(c,[{key:"_constructor",value:function(t){n()(c.prototype.__proto__||Object.getPrototypeOf(c.prototype),"_constructor",this).call(this,t),this.$$refs=new p.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.__props.productData,a=t.http_url,e=0<t.store,l=(o=t.mall_type)===_?t.image_gallery:[""+t.image_url],o=l?l.map((function(t,a){return t={$original:Object(i.internal_get_original)(t)},{$LS__temp2:l?"mall-swiper-"+a:null,$original:t.$original}})):[];return Object.assign(this.__state,{loopArray1026:o,imageUrls:l,http_url:a,isSellOut:e}),this.__state}}]),s=o=c,o.$$events=[],o.$$componentPath="pages/mall/mall_detail/_mall_detail/mall_pic",(a=s).defaultProps={productData:{}},Component(e(0).default.createComponent(a))},747:function(t,a,e){t.exports=e.p+"pages/mall/mall_detail/_mall_detail/mall_pic.wxml"}},[[3749,0,1,2,3]]]); 
 			}); 	require("pages/mall/mall_detail/_mall_detail/mall_pic.js");
 		__wxRoute = 'pages/mall/mall_detail/_mall_detail/sure_exchange_box';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall/mall_detail/_mall_detail/sure_exchange_box.js';	define("pages/mall/mall_detail/_mall_detail/sure_exchange_box.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[564],{2188:function(t,e,a){a(752)},2189:function(t,e,a){},3754:function(t,e,a){a.r(e),a(2188),e=a(2);var n=a.n(e),l=(e=a(8),a.n(e)),o=(e=a(5),a.n(e)),i=(e=a(6),e=a.n(e),a(3)),_=a.n(i),r=(i=a(9),a.n(i)),s=(i=a(7),i=a.n(i),a(0)),c=a.n(s),p=(a(2189),a(49)),u=a(67),h=a(52);function f(){var t,e;o()(this,f);for(var a=arguments.length,n=Array(a),l=0;l<a;l++)n[l]=arguments[l];return(e=t=_()(this,(t=f.__proto__||Object.getPrototypeOf(f)).call.apply(t,[this].concat(n)))).$usedState=["mall_detail_sure_exhange","mall_detail_think_again","mall_detail_exchange"],t.customComponents=[],_()(t,e)}s=c.a.Component,i()(f,s),e()(f,[{key:"_constructor",value:function(t){r()(f.prototype.__proto__||Object.getPrototypeOf(f.prototype),"_constructor",this).call(this,t),this.$$refs=new c.a.RefsArray}},{key:"_createData",value:function(){var t,e=this,a=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.__props.onExchangeClick),o=(_=Object(p.a)("mall")).mall_detail_sure_exhange,i=_.mall_detail_think_again,_=_.mall_detail_exchange,r=(t=l()(n.a.mark((function t(){return n.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a(!0)(),t.next=3,Object(h.e)(u.a.currency);case 3:case"end":return t.stop()}}),t,e)}))),function(){return t.apply(this,arguments)});return this.$AF0=function(t){t.stopPropagation(),t.preventDefault()},this.$AF1=a(!1),this.$AF2=r,Object.assign(this.__state,{mall_detail_sure_exhange:o,mall_detail_think_again:i,mall_detail_exchange:_}),this.__state}},{key:"$AF0",value:function(t){t.stopPropagation()}},{key:"$AF1",value:function(t){}},{key:"$AF2",value:function(t){}}]),s=i=f,i.$$events=["$AF0","$AF1","$AF2"],i.$$componentPath="pages/mall/mall_detail/_mall_detail/sure_exchange_box",(e=s).defaultProps={onExchangeClick:function(){}},Component(a(0).default.createComponent(e))},752:function(t,e,a){t.exports=a.p+"pages/mall/mall_detail/_mall_detail/sure_exchange_box.wxml"}},[[3754,0,1,2,3]]]); 
 			}); 	require("pages/mall/mall_detail/_mall_detail/sure_exchange_box.js");
 		__wxRoute = 'pages/mall/mall_detail/_mall_detail/warm_score_pop';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall/mall_detail/_mall_detail/warm_score_pop.js';	define("pages/mall/mall_detail/_mall_detail/warm_score_pop.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[565],{2190:function(t,a,e){e(753)},2191:function(t,a,e){},3755:function(t,a,e){e.r(a),e(2190),a=e(5);var l=e.n(a),o=(a=e(6),a=e.n(a),e(3)),_=e.n(o),n=(o=e(9),e.n(o)),i=(o=e(7),o=e.n(o),e(0)),s=e.n(i),p=(e(2191),e(49));function r(){var t,a;l()(this,r);for(var e=arguments.length,o=Array(e),n=0;n<e;n++)o[n]=arguments[n];return(a=t=_()(this,(t=r.__proto__||Object.getPrototypeOf(r)).call.apply(t,[this].concat(o)))).$usedState=["mall_detail_point_state_abnormal","mall_detail_point_had_frozen","mall_detail_please_call_me","mall_detail_close"],t.customComponents=[],_()(t,a)}i=s.a.Component,o()(r,i),a()(r,[{key:"_constructor",value:function(t){n()(r.prototype.__proto__||Object.getPrototypeOf(r.prototype),"_constructor",this).call(this,t),this.$$refs=new s.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=(o=this.__props).onToggleAction,a=(o=Object(p.a)("mall")).mall_detail_point_state_abnormal,e=o.mall_detail_point_had_frozen,l=o.mall_detail_please_call_me,o=o.mall_detail_close;return this.$AF0=function(t){t.preventDefault(),t.stopPropagation()},this.$AF1=function(){return t(!1)},Object.assign(this.__state,{mall_detail_point_state_abnormal:a,mall_detail_point_had_frozen:e,mall_detail_please_call_me:l,mall_detail_close:o}),this.__state}},{key:"$AF0",value:function(t){t.stopPropagation()}},{key:"$AF1",value:function(t){}}]),i=o=r,o.$$events=["$AF0","$AF1"],o.$$componentPath="pages/mall/mall_detail/_mall_detail/warm_score_pop",a=i,Component(e(0).default.createComponent(a))},753:function(t,a,e){t.exports=e.p+"pages/mall/mall_detail/_mall_detail/warm_score_pop.wxml"}},[[3755,0,1,2,3]]]); 
 			}); 	require("pages/mall/mall_detail/_mall_detail/warm_score_pop.js");
 		__wxRoute = 'pages/mall/mall_logistics/_mall_logistics/logistics_body/_logistics_body/logistics_state';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall/mall_logistics/_mall_logistics/logistics_body/_logistics_body/logistics_state.js';	define("pages/mall/mall_logistics/_mall_logistics/logistics_body/_logistics_body/logistics_state.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[567],{2198:function(t,s,a){a(757)},2199:function(t,s,a){},3759:function(t,s,a){a.r(s),a(2198),s=a(5);var e=a.n(s),o=(s=a(6),s=a.n(s),a(3)),r=a.n(o),n=(o=a(9),a.n(o)),i=(o=a(7),o=a.n(o),a(0)),l=a.n(i),c=(a(2199),a(49));function u(){var t,s;e()(this,u);for(var a=arguments.length,o=Array(a),n=0;n<a;n++)o[n]=arguments[n];return(s=t=r()(this,(t=u.__proto__||Object.getPrototypeOf(u)).call.apply(t,[this].concat(o)))).$usedState=["statusObj","trueAddress","trueNo","address","name","phone"],t.customComponents=[],r()(t,s)}i=l.a.Component,o()(u,i),s()(u,[{key:"_constructor",value:function(t){n()(u.prototype.__proto__||Object.getPrototypeOf(u.prototype),"_constructor",this).call(this,t),this.$$refs=new l.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=(r=this.__props.expressInfo).status,s=r.shipper,a=r.no,e=r.address,o=r.name,r=r.phone,n=function(t){return t||""};return t=function(t){var s=Object(c.a)("mall"),a=s.mall_logistics_to_be_shipped,e=s.mall_logistics_shipped,o=s.mall_logistics_finish,r=s.mall_logistics_cancel,n={statusChart:"",statusClass:""};switch(t){case 3:n.statusChart=a,n.statusClass="u-state order-status-sand";break;case 4:n.statusChart=e,n.statusClass="u-state order-status-sand";break;case 5:n.statusChart=o,n.statusClass="u-state order-status-finish";break;case 6:n.statusChart=r,n.statusClass="u-state order-status-cancel"}return n}(t),s=n(s),n=n(a),Object.assign(this.__state,{statusObj:t,trueAddress:s,trueNo:n,address:e,name:o,phone:r}),this.__state}}]),i=o=u,o.$$events=[],o.$$componentPath="pages/mall/mall_logistics/_mall_logistics/logistics_body/_logistics_body/logistics_state",(s=i).defaultProps={expressInfo:{shipper:"",no:""}},Component(a(0).default.createComponent(s))},757:function(t,s,a){t.exports=a.p+"pages/mall/mall_logistics/_mall_logistics/logistics_body/_logistics_body/logistics_state.wxml"}},[[3759,0,1,2,3]]]); 
 			}); 	require("pages/mall/mall_logistics/_mall_logistics/logistics_body/_logistics_body/logistics_state.js");
 		__wxRoute = 'pages/mall/mall_logistics/_mall_logistics/logistics_body/_logistics_body/logistics_trail';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall/mall_logistics/_mall_logistics/logistics_body/_logistics_body/logistics_trail.js';	define("pages/mall/mall_logistics/_mall_logistics/logistics_body/_logistics_body/logistics_trail.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[568],{2200:function(t,o,i){i(758)},2201:function(t,o,i){},3760:function(t,o,i){i.r(o),i(2200),o=i(5);var s,l=i.n(o),e=(o=i(6),o=i.n(o),i(3)),a=i.n(e),n=(e=i(9),i.n(e)),r=(e=i(7),e=i.n(e),i(0)),_=i.n(r),c=(i(2201),i(49));function p(){var t,o;l()(this,p);for(var i=arguments.length,s=Array(i),e=0;e<i;e++)s[e]=arguments[e];return(o=t=a()(this,(t=p.__proto__||Object.getPrototypeOf(p)).call.apply(t,[this].concat(s)))).$usedState=["loopArray1028","tracesInfo","mall_logistics_follow_title"],t.customComponents=[],a()(t,o)}s=_.a.Component,e()(p,s),o()(p,[{key:"_constructor",value:function(t){n()(p.prototype.__proto__||Object.getPrototypeOf(p.prototype),"_constructor",this).call(this,t),this.$$refs=new _.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.__props.tracesInfo,o=Object(c.a)("mall").mall_logistics_follow_title,i=t?t.map((function(o,i){var s=(o={$original:Object(r.internal_get_original)(o)}).$original;return{datetime:s.datetime,remark:s.remark,isActive:0===i,$LS__temp2:t?"log-sept-"+i:null,$original:o.$original}})):[];return Object.assign(this.__state,{loopArray1028:i,tracesInfo:t,mall_logistics_follow_title:o}),this.__state}}]),s=e=p,e.$$events=[],e.$$componentPath="pages/mall/mall_logistics/_mall_logistics/logistics_body/_logistics_body/logistics_trail",o=s,Component(i(0).default.createComponent(o))},758:function(t,o,i){t.exports=i.p+"pages/mall/mall_logistics/_mall_logistics/logistics_body/_logistics_body/logistics_trail.wxml"}},[[3760,0,1,2,3]]]); 
 			}); 	require("pages/mall/mall_logistics/_mall_logistics/logistics_body/_logistics_body/logistics_trail.js");
 		__wxRoute = 'pages/mall/mall_logistics/_mall_logistics/logistics_body/logistics_body';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall/mall_logistics/_mall_logistics/logistics_body/logistics_body.js';	define("pages/mall/mall_logistics/_mall_logistics/logistics_body/logistics_body.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[569],{2196:function(t,o,s){s(756)},2197:function(t,o,s){},3758:function(t,o,s){s.r(o),s(2196),o=s(1);var e,i=s.n(o),n=(o=s(5),s.n(o)),p=(o=s(6),o=s.n(o),s(3)),c=s.n(p),a=(p=s(9),s.n(p)),r=(p=s(7),p=s.n(p),s(0)),_=s.n(r);function l(){var t,o;n()(this,l);for(var s=arguments.length,e=Array(s),i=0;i<s;i++)e[i]=arguments[i];return(o=t=c()(this,(t=l.__proto__||Object.getPrototypeOf(l)).call.apply(t,[this].concat(e)))).$usedState=["$compid__2746","$compid__2747","expressInfo","tracesInfo"],t.customComponents=["LogisticsState","LogisticsTrail"],c()(t,o)}s(2197),e=r.Component,p()(l,e),o()(l,[{key:"_constructor",value:function(t){a()(l.prototype.__proto__||Object.getPrototypeOf(l.prototype),"_constructor",this).call(this,t),this.$$refs=new _.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.$prefix,o=Object(r.genCompid)(t+"$compid__2746"),s=(o=i()(o,2))[0],e=(o=o[1],t=Object(r.genCompid)(t+"$compid__2747"),(t=i()(t,2))[0]),n=(t=t[1],(p=this.__props).expressInfo),p=p.tracesInfo;return r.propsManager.set({expressInfo:n},o,s),r.propsManager.set({tracesInfo:p},t,e),Object.assign(this.__state,{$compid__2746:o,$compid__2747:t}),this.__state}}]),e=p=l,p.$$events=[],p.$$componentPath="pages/mall/mall_logistics/_mall_logistics/logistics_body/logistics_body",o=e,Component(s(0).default.createComponent(o))},756:function(t,o,s){t.exports=s.p+"pages/mall/mall_logistics/_mall_logistics/logistics_body/logistics_body.wxml"}},[[3758,0,1,2]]]); 
 			}); 	require("pages/mall/mall_logistics/_mall_logistics/logistics_body/logistics_body.js");
 		__wxRoute = 'pages/mall/mall_sure_exchange/_mall_sure_exchange/exchange_warn_pop';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall/mall_sure_exchange/_mall_sure_exchange/exchange_warn_pop.js';	define("pages/mall/mall_sure_exchange/_mall_sure_exchange/exchange_warn_pop.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[571],{2204:function(t,e,n){n(760)},2205:function(t,e,n){},3762:function(t,e,n){n.r(e),n(2204),e=n(5);var a,o=n.n(e),r=(e=n(6),e=n.n(e),n(3)),s=n.n(r),_=(r=n(9),n.n(r)),c=(r=n(7),r=n.n(r),n(0)),p=n.n(c),l=(n(2205),n(49));function i(){var t,e;o()(this,i);for(var n=arguments.length,a=Array(n),r=0;r<n;r++)a[r]=arguments[r];return(e=t=s()(this,(t=i.__proto__||Object.getPrototypeOf(i)).call.apply(t,[this].concat(a)))).$usedState=["anonymousState__temp3","loopArray1024","content","title"],t.customComponents=[],s()(t,e)}a=p.a.Component,r()(i,a),e()(i,[{key:"_constructor",value:function(t){_()(i.prototype.__proto__||Object.getPrototypeOf(i.prototype),"_constructor",this).call(this,t),this.$$refs=new p.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=void 0===(t=(e=(n=this.__props).data).title)?"asdf":t,e=void 0===(e=e.content)?["a","b"]:e,n=(this.$AF0=n.handleGoBack,Object(l.a)("mall").mall_sure_go_back),a=e.map((function(t,e){return{$LS__temp2:"c-content-"+e,$original:(t={$original:Object(c.internal_get_original)(t)}).$original}}));return Object.assign(this.__state,{anonymousState__temp3:n,loopArray1024:a,content:e,title:t}),this.__state}},{key:"$AF0",value:function(t){}}]),a=r=i,r.$$events=["$AF0"],r.$$componentPath="pages/mall/mall_sure_exchange/_mall_sure_exchange/exchange_warn_pop",(e=a).defaultProps={data:{},handleGoBack:function(){}},Component(n(0).default.createComponent(e))},760:function(t,e,n){t.exports=n.p+"pages/mall/mall_sure_exchange/_mall_sure_exchange/exchange_warn_pop.wxml"}},[[3762,0,1,2,3]]]); 
 			}); 	require("pages/mall/mall_sure_exchange/_mall_sure_exchange/exchange_warn_pop.js");
 		__wxRoute = 'pages/mall/mall_sure_exchange/_mall_sure_exchange/goods_intro';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall/mall_sure_exchange/_mall_sure_exchange/goods_intro.js';	define("pages/mall/mall_sure_exchange/_mall_sure_exchange/goods_intro.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[572],{2202:function(t,e,o){o(759)},2203:function(t,e,o){},3761:function(t,e,o){o.r(e),o(2202),e=o(5);var n=o.n(e),a=(e=o(6),e=o.n(e),o(3)),r=o.n(a),s=(a=o(9),o.n(a)),c=(a=o(7),a=o.n(a),o(0)),_=o.n(c),p=(c=o(4),o(280)),i=(o(2203),o(49));function l(){var t,e;n()(this,l);for(var o=arguments.length,a=Array(o),s=0;s<o;s++)a[s]=arguments[s];return(e=t=r()(this,(t=l.__proto__||Object.getPrototypeOf(l)).call.apply(t,[this].concat(a)))).$usedState=["imgUrl","name","formatString","score","common_points"],t.customComponents=[],r()(t,e)}c=_.a.Component,a()(l,c),e()(l,[{key:"_constructor",value:function(t){s()(l.prototype.__proto__||Object.getPrototypeOf(l.prototype),"_constructor",this).call(this,t),this.$$refs=new _.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.__props,e=function(t){return t?Object(p.a)(t).reduce((function(t,e){return""+t+e.name+": "+e.value+","}),"").slice(0,-1):""},o=Object(i.a)("mall").common_points,n=(t=t.data).chosseSkus,a=t.name,r=t.score;return t=t.http_url+"/"+t.image_url,e=e(n),Object.assign(this.__state,{imgUrl:t,name:a,formatString:e,score:r,common_points:o}),this.__state}}]),c=a=l,a.$$events=[],a.$$componentPath="pages/mall/mall_sure_exchange/_mall_sure_exchange/goods_intro",(e=c).defaultProps={data:{}},Component(o(0).default.createComponent(e))},759:function(t,e,o){t.exports=o.p+"pages/mall/mall_sure_exchange/_mall_sure_exchange/goods_intro.wxml"}},[[3761,0,1,2,3]]]); 
 			}); 	require("pages/mall/mall_sure_exchange/_mall_sure_exchange/goods_intro.js");
 		__wxRoute = 'pages/mall/my_exchange/_my_exchange/exchangeBorader';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall/my_exchange/_my_exchange/exchangeBorader.js';	define("pages/mall/my_exchange/_my_exchange/exchangeBorader.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[574],{2194:function(t,e,a){a(755)},2195:function(t,e,a){},3757:function(t,e,a){a.r(e),a(2194),e=a(1);var n=a.n(e),o=(e=a(5),a.n(e)),s=(e=a(6),e=a.n(e),a(3)),r=a.n(s),_=(s=a(9),a.n(s)),l=(s=a(7),s=a.n(s),a(0)),c=a.n(l),i=a(4),m=(a(2195),a(49)),p=i.c.routes;function u(){var t,e;o()(this,u);for(var a=arguments.length,n=Array(a),s=0;s<a;s++)n[s]=arguments[s];return(e=t=r()(this,(t=u.__proto__||Object.getPrototypeOf(u)).call.apply(t,[this].concat(n)))).$usedState=["_$anonymousState__temp","mall_alreay_post_to","mall_my_coupon","mall_type","mall_see_logistic","_$stateObj","_$start","_$end","period_start","period_end","http_url","image_url","name","score","common_points","mall_exchange_time","exchange_time"],t.customComponents=[],r()(t,e)}i=c.a.Component,s()(u,i),e()(u,[{key:"_constructor",value:function(t){_()(u.prototype.__proto__||Object.getPrototypeOf(u.prototype),"_constructor",this).call(this,t),this.$$refs=new c.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t,e,a,o,s=this.__props,r=(y=s.order).period_end,_=y.mall_type,i=y.period_start,u=y.name,h=y.score,f=y.exchange_time,g=y.id,d=y.http_url,y=y.image_url,$=(O=Object(m.a)("mall")).mall_alreay_post_to,b=O.mall_my_coupon,v=O.mall_see_logistic,x=O.common_points,O=O.mall_exchange_time,j=(Object(l.useRef)().current={comState:null,timeState:null},function(t){return t.split("-").join(".")}),k=function(t,e){var a,o;e instanceof Object?(a="?",o=!0,Object.entries(e).forEach((function(t){t=(t=n()(t,2))[0],o?(a+=t+"="+e[t],o=!1):a+="&"+t+"="+e[t]})),c.a.navigateTo({url:t+a})):c.a.navigateTo({url:t})};return 1===_?this.$AF0=function(){return k(p.coupon,!1)}:2===_&&(e=function(){var t=s.order.status,e={stateStr:"",fontClass:""},a=Object(m.a)("mall"),n=a.mall_wait_send,o=a.mall_already_send,r=a.mall_already_finish,_=a.mall_already_cancel;switch(t){case 3:e.stateStr=n,e.fontClass="s-fc-gold";break;case 4:e.stateStr=o,e.fontClass="s-fc-gold";break;case 5:e.stateStr=r,e.fontClass="s-fc-back";break;case 6:e.stateStr=_,e.fontClass="s-fc-ash"}return e}(),this.$AF1=function(){return k(p.mallLogistics,{id:g})}),1===_?(a=j(i),o=j(r)):2===_&&(t=function(){var t="",e=s.specifications;if(e.length&&0<e.length){for(var a=e,n=a.length,o=0;o<n;o++)t+=a[o].name+":"+a[o].value+"，";t=t.substr(0,+t.length)}return t}()),Object.assign(this.__state,{_$anonymousState__temp:t,mall_alreay_post_to:$,mall_my_coupon:b,mall_type:_,mall_see_logistic:v,_$stateObj:e,_$start:a,_$end:o,period_start:i,period_end:r,http_url:d,image_url:y,name:u,score:h,common_points:x,mall_exchange_time:O,exchange_time:f}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){}}]),i=s=u,s.$$events=["$AF0","$AF1"],s.$$componentPath="pages/mall/my_exchange/_my_exchange/exchangeBorader",(e=i).defaultProps={order:{period_start:"",period_end:""},specifications:[]},Component(a(0).default.createComponent(e))},755:function(t,e,a){t.exports=a.p+"pages/mall/my_exchange/_my_exchange/exchangeBorader.wxml"}},[[3757,0,1,2,3]]]); 
 			}); 	require("pages/mall/my_exchange/_my_exchange/exchangeBorader.js");
 		__wxRoute = 'pages/mall/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall/index.js';	define("pages/mall/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[558],{1475:function(e,t,a){a(381)},1476:function(e,t,a){},3337:function(e,t,a){a.r(t),a(1475),t=a(27);var n,o=a.n(t),r=(t=a(16),a.n(t)),c=(t=a(2),a.n(t)),i=(t=a(8),a.n(t)),s=(t=a(1),a.n(t)),p=(t=a(5),a.n(t)),u=(t=a(6),t=a.n(t),a(3)),l=a.n(u),m=(u=a(9),a.n(u)),_=(u=a(7),u=a.n(u),a(47)),d=a(0),g=a.n(d),f=a(28),b=a(38),h=a(4),O=a(32),j=a(147),$=a(142),y=a(62),S=a(20),v=a(10),x=a(30),w=a(50),C=a(84),F=a(26),k=a(29),A=a(87),E=a(13),R=a(36),M=(a(1476),h.c.routes),T=f.a.checkIsIPhoneXSeries,z=T?84:64;function I(){var e,t;p()(this,I);for(var a=arguments.length,n=Array(a),o=0;o<a;o++)n[o]=arguments[o];return(t=e=l()(this,(e=I.__proto__||Object.getPrototypeOf(I)).call.apply(e,[this].concat(n)))).config={navigationStyle:"custom",navigationBarTitleText:v.a.getLang("","mall").mall_page_title,transparentTitle:"always",defaultTitle:""},e.$usedState=["anonymousState__temp3","anonymousState__temp4","loopArray656","$compid__1854","$compid__1855","$compid__1856","$compid__1857","$compid__1858","$compid__1859","loading","anonymousState__temp","anonymousState__temp2","unsale","isStar","isFixSelect","goods","totalPages","page","showNetError","mallMaintainResData","mall_no_more","__fn_on"],e.customComponents=["CardHeader","HeyteaComponents","MallCard","MallTabs","MallSideBoard","MallNogoods","NetWorkError","Maintain","UrgentNotice"],l()(e,t)}n=g.a.Component,u()(I,n),t()(I,[{key:"_constructor",value:function(e){m()(I.prototype.__proto__||Object.getPrototypeOf(I.prototype),"_constructor",this).call(this,e),this.$$refs=new g.a.RefsArray}},{key:"_createData",value:function(){var e,t,a=this,n=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),p=Object(d.genCompid)(n+"$compid__1854"),u=(p=s()(p,2))[0],l=(p=p[1],Object(d.genCompid)(n+"$compid__1855")),m=(l=s()(l,2))[0],S=(l=l[1],Object(d.genCompid)(n+"$compid__1856")),v=(S=s()(S,2))[0],I=(S=S[1],Object(d.genCompid)(n+"$compid__1857")),P=(I=s()(I,2))[0],N=(I=I[1],Object(d.genCompid)(n+"$compid__1858")),B=(N=s()(N,2))[0],D=(N=N[1],Object(d.genCompid)(n+"$compid__1859")),H=(D=s()(D,2))[0],L=(D=D[1],(L=Object(y.a)("mall")).mall_no_more),V=Object(d.useRef)({scrollTop:0,selectToTop:0,selectHeight:0,selectBox:null,isFirstEnter:!0}),q=Object(d.useState)(!1),J=(q=s()(q,2))[0],U=q[1],W=(q=Object(d.useState)(1),q=(q=s()(q,2))[0],Object(d.useState)([])),X=(W=s()(W,2))[0],G=W[1],K=(W=Object(d.useState)(!1),W=s()(W,2),W=Object(d.useState)(1),(W=s()(W,2))[0]),Q=W[1],Y=(W=Object(d.useState)(0),(W=s()(W,2))[0]),Z=W[1],ee=(W=Object(d.useState)(0),(W=s()(W,2))[0]),te=W[1],ae=(W=Object(d.useState)(!1),W=(W=s()(W,2))[0],Object(d.useState)(!1)),ne=(ae=s()(ae,2),ae=Object(d.useState)($.a[0]),(ae=s()(ae,2))[0]),oe=ae[1],re=(ae=Object(d.useState)(!1),(ae=s()(ae,2))[0]),ce=ae[1],ie=(ae=Object(d.useState)(null),(ae=s()(ae,2))[0]),se=ae[1],pe=(ae=Object(d.useState)(!1),(ae=s()(ae,2))[0]),ue=ae[1],le=(ae=Object(d.useState)(!1),(ae=s()(ae,2))[0]),me=ae[1],_e=(ae=Object(d.useState)(!0),(ae=s()(ae,2))[0]),de=ae[1],ge=Object(d.useRouter)(),fe=Object(d.useRef)(!0),be=Object(d.useRef)(Date.now()),he=(Object(d.useDidShow)((function(){})),Object(d.useEffect)((function(){return k.a.on("closeCard",(function(e){return me(!1),!1})),E.a.postUserBase({eventId:"8.310.3.1",type:"click"}),function(){k.a.off("closeCard")}}),[]),Object(d.useEffect)((function(){V.current.isFirstEnter||(1===K?je():Q(1)),V.current.isFirstEnter=!1}),[ne]),Object(d.useEffect)((function(){x.a.getInstance().events.on(h.c.eventNames.refreshScore,(function(){Oe()})),Oe();try{V.current.selectBox&&V.current.selectBox.boundingClientRect().exec((function(e){e&&e[0]&&(V.current.selectToTop=e[0].top,V.current.selectHeight=e[0].height)}))}catch(e){}var e;V.current.isFirstEnter?oe(void 0!==(e=ge.params.isStar)&&e?$.a[1]:$.a[0]):ce(!1),Object(O.b)("lockPayload")}),[]),Object(d.useEffect)((function(){je(K).then((function(){ce(!1),he()}))}),[K]),function(){try{fe.current&&(fe.current=!1,Object(C.b)(2013,Date.now()-be.current))}catch(e){F.a.script(e,"mall/index",{msg:"reportPerformanceFn"})}}),Oe=(e=i()(c.a.mark((function e(){var t,n,o,r;return c.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,Promise.all([Object(j.a)(),Object(_.j)(),Object(w.C)()]);case 3:t=e.sent,t=s()(t,3),o=t[0],r=t[1],t=t[2],n=o.code,o=o.data,0===r.code&&(U(!!r.data&&r.data.isStar),ue(!!t.data&&t.data.memberCardSwitch)),r=(o||{}).usableScore,0===n&&"number"==typeof r?(Object(R.a)().mallPoints=r,te(r)):te(0),e.next=17;break;case 14:e.prev=14,e.t0=e.catch(0),b.a.pointScriptError({error:e.t0,page:"/pages/mall/index"});case 17:case"end":return e.stop()}}),e,a,[[0,14]])}))),function(){return e.apply(this,arguments)}),je=(i()(c.a.mark((function e(){var t,n,o,r;return c.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,Object(w.u)();case 3:r=(t=e.sent).data,0===t.code&&r&&(t=r.openId,n=r.cardId,o=r.outRequestNo,me(r=void 0!==(r=r.showEntrance)&&r),k.a.emit(h.f.getWeChatData+"_mall",{openId:t,cardId:n,outRequestNo:o,showEntrance:r})),e.next=11;break;case 8:e.prev=8,e.t0=e.catch(0),b.a.pointScriptError({error:e.t0,page:"/pages/mall/index"});case 11:case"end":return e.stop()}}),e,a,[[0,8]])}))),ae=function(e){return function(){e&&e.type!==ne.type&&(G([]),oe(e))}},t=i()(c.a.mark((function e(t){var n,i,s,p,u;return c.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,g.a.showLoading({title:"加载中"}),n=$.d[i=ne.type],e.next=7,Object(j.c)({member_type:n,page:t||1});case 7:i=e.sent,de(!1),s=i.data,p=i.meta,se({code:u=i.code,data:null}),0===u&&s&&p?(p=((u=p.pagination)||{}).total_pages,u=s.map((function(e){var t=e.store;return r()({},e,{isStar:"1"===n,isOut:t<=0})})),G(t?[].concat(o()(X),o()(u)):u),Z(p)):G([]),g.a.hideLoading(),e.next=18;break;case 15:e.prev=15,e.t0=e.catch(0),b.a.pointScriptError({error:e.t0,page:"/pages/mall/index"});case 18:case"end":return e.stop()}}),e,a,[[0,15]])}))),function(e){return t.apply(this,arguments)}),$e=function(){Y<K+1||re||(ce(!0),Q(K+1))},ye=function(e){return null},Se=function(e){return function(){var t=Object(d.genCompid)(e+"$compid__1860"),a=(t=s()(t,2))[0],n=(t=t[1],(void 0===(n=(f.a.getSystemInfoSync()||{}).statusBarHeight)?44:n)+f.a.unitRpxToPx(90));return d.propsManager.set({pageId:A.a.mall,placeholder:!0,position:"top",customNavHeight:n},t,a),{anonymousState__temp7:n,$compid__1860:t}}},ve={height:f.a.getSystemInfo(!1).windowHeight},xe=ie&&600===ie.code,we=function(){de(!0),je()},Ce=_e?{}:null;return Se=Se(n+"bdbezzzzzz")(),this.$AF0=ye,this.$AF1=$e,ye=Object(d.internal_inline_style)(ve),$e=pe&&J?Object(d.internal_inline_style)({top:z+"px"}):null,this.$AF2=ae,this.$AF3=we,ve=X&&X.length?X.map((function(e,t){var a=(e={$original:Object(d.internal_get_original)(e)}).$original.id?"mall-"+t:null,o=(t=Object(d.genCompid)(n+"bdbgzzzzzz"+t,!0),(t=s()(t,2))[0]);return t=t[1],!_e&&X&&X.length&&e.$original.id&&d.propsManager.set({item:e.$original},t,o),{$LS__temp6:a,$compid__1853:t,$original:e.$original}})):[],d.propsManager.set({isVR:T,isChange:!0,opacity:q},p,u),d.propsManager.set({route:M.mall},l,m),_e||d.propsManager.set({score:ee,isVR:T,opacity:q,showEntrance:le},S,v),!_e&&pe&&J&&d.propsManager.set({isVR:T,currentItem:ne,onChooseArea:this.$AF2,unsale:pe},I,P),xe&&d.propsManager.set({onReload:this.$AF3},N,B),!xe&&ie&&d.propsManager.set({result:ie,reFetchData:we},D,H),this.$$refs.pushRefs([{type:"dom",id:"bdbfz",refName:"",fn:function(e){return V.current.selectBox=e}}]),Object.assign(this.__state,{anonymousState__temp3:ye,anonymousState__temp4:$e,loopArray656:ve,$compid__1854:p,$compid__1855:l,$compid__1856:S,$compid__1857:I,$compid__1858:N,$compid__1859:D,loading:_e,anonymousState__temp:Ce,anonymousState__temp2:Se,unsale:pe,isStar:J,isFixSelect:W,goods:X,totalPages:Y,page:K,showNetError:xe,mallMaintainResData:ie,mall_no_more:L}),this.__state}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){}},{key:"$AF2",value:function(e){}},{key:"$AF3",value:function(e){}}]),n=u=I,u.$$events=["$AF0","$AF1"],u.$$componentPath="pages/mall/index",(t=n).config={navigationStyle:"custom",navigationBarTitleText:v.a.getLang("","mall").mall_page_title,transparentTitle:"always",defaultTitle:""},Object(S.inject)("user")(Object(S.observer)(t)),Component(a(0).default.createComponent(t,!0))},381:function(e,t,a){e.exports=a.p+"pages/mall/index.wxml"}},[[3337,0,1,2,3]]]); 
 			}); 	require("pages/mall/index.js");
 		__wxRoute = 'pages/mall/mall_detail/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall/mall_detail/index.js';	define("pages/mall/mall_detail/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[566],{1477:function(e,t,a){a(382)},1478:function(e,t,a){},3338:function(e,t,a){a.r(t),a(1477),t=a(27);var r=a.n(t),n=(t=a(2),a.n(t)),o=(t=a(8),a.n(t)),c=(t=a(1),a.n(t)),s=(t=a(5),a.n(t)),i=(t=a(6),t=a.n(t),a(3)),u=a.n(i),p=(i=a(9),a.n(i)),l=(i=a(7),i=a.n(i),a(0)),_=a.n(l),m=a(52),d=a(147),b=a(28),f=a(38),h=a(142),g=a(4),x=a(49),k=a(48),v=a(10),w=a(30),O=a(36),j=a(14),S=a(58),y=(a(1478),g.c.routes.mallSureExchange),$=h.c.Fictitious,T=h.c.Entity,E=v.a.getLang("","mall").mall_detail_goods_title;function F(){var e,t;s()(this,F);for(var a=arguments.length,r=Array(a),n=0;n<a;n++)r[n]=arguments[n];return(t=e=u()(this,(e=F.__proto__||Object.getPrototypeOf(F)).call.apply(e,[this].concat(r)))).config={navigationBarTitleText:E},e.$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","anonymousState__temp5","$compid__1944","$compid__1945","$compid__1946","$compid__1947","$compid__1948","$compid__1949","$compid__1950","$compid__1951","$compid__1952","mallMaintainResData","showToastPop","showWarmPop","showFormatPop"],e.customComponents=["Maintain","MallPic","MallNamePoint","MallIntroduceList","AdapterXrBtn2","SureExchangeBox","WarmScorePop","FormatInfoPop"],u()(e,t)}v=_.a.Component,i()(F,v),t()(F,[{key:"_constructor",value:function(e){p()(F.prototype.__proto__||Object.getPrototypeOf(F.prototype),"_constructor",this).call(this,e),this.$$refs=new _.a.RefsArray}},{key:"_createData",value:function(){var e,t,a,s,i,u,p,v,F,A=this,C=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),P=Object(l.genCompid)(C+"$compid__1944"),M=(P=c()(P,2))[0],L=(P=P[1],Object(l.genCompid)(C+"$compid__1945")),N=(L=c()(L,2))[0],I=(L=L[1],Object(l.genCompid)(C+"$compid__1946")),D=(I=c()(I,2))[0],J=(I=I[1],Object(l.genCompid)(C+"$compid__1947")),B=(J=c()(J,2))[0],R=(J=J[1],Object(l.genCompid)(C+"$compid__1948")),W=(R=c()(R,2))[0],q=(R=R[1],Object(l.genCompid)(C+"$compid__1949")),U=(q=c()(q,2))[0],G=(q=q[1],Object(l.genCompid)(C+"$compid__1950")),H=(G=c()(G,2))[0],K=(G=G[1],Object(l.genCompid)(C+"$compid__1951")),X=(K=c()(K,2))[0],z=(K=K[1],C=Object(l.genCompid)(C+"$compid__1952"),(C=c()(C,2))[0]),Q=(C=C[1],(be=Object(x.a)("mall")).common_loading),V=be.mall_detail_load_data_error,Y=be.mall_detail_just_star_exchange,Z=be.mall_detail_exchange_error,ee=be.mall_detail_point_not_enough,te=be.mall_detail_lower_shelf,ae=be.mall_detail_sall_out,re=be.mall_detail_success,ne=be.mall_detail_exchanging,oe=be.mall_detail_choose_type,ce=be.mall_detail_wait_get_goods,se=be.mall_star_member,ie=be.mall_go_member,ue=be.mall_detail_exchanged_exceeding_limit,pe=be.mall_detail_exchang_check_fail,le=be.mall_detail_fail,_e=be.mall_detail_pleace_choose_complete_specs,me=be.mall_detail_more_prompt,de=!1,be=Object(l.useState)(""),fe=(be=c()(be,2))[0],he=be[1],ge=(be=Object(l.useState)(-1),(be=c()(be,2))[0]),xe=be[1],ke=(be=Object(l.useState)(!0),(be=c()(be,2))[0]),ve=be[1],we=(be=Object(l.useState)(""),(be=c()(be,2))[0]),Oe=be[1],je=(be=Object(l.useState)(),(be=c()(be,2))[0]),Se=be[1],ye=(be=Object(l.useState)([]),(be=c()(be,2))[0]),$e=be[1],Te=(be=Object(l.useState)([]),(be=c()(be,2))[0]),Ee=be[1],Fe=(be=Object(l.useState)({}),(be=c()(be,2))[0]),Ae=be[1],Ce=(be=Object(l.useState)([]),(be=c()(be,2))[0]),Pe=be[1],Me=(be=Object(l.useState)(!1),(be=c()(be,2))[0]),Le=be[1],Ne=(be=Object(l.useState)(!1),(be=c()(be,2))[0]),Ie=be[1],De=(be=Object(l.useState)(!1),(be=c()(be,2))[0]),Je=be[1],Be=(be=Object(l.useState)(null),(be=c()(be,2))[0]),Re=be[1],We=(be=Object(l.useRouter)().params).id,qe=be.type,Ue=(Object(l.useEffect)((function(){return qe&&(xe(parseInt(We)),he(qe)),Object(k.b)(E||"礼品详情"),function(){w.a.getInstance().events.trigger(g.c.eventNames.refreshScore),w.a.getInstance().events.off(g.c.eventNames.refreshScore)}}),[]),Object(l.useEffect)((function(){Ue(ge)}),[ge]),e=o()(n.a.mark((function e(t){var a,r,o;return n.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!t||t<0)return e.abrupt("return");e.next=2;break;case 2:return e.prev=2,_.a.showLoading({title:Q}),e.next=6,Object(d.d)({id:t});case 6:if(r=(a=e.sent).code,o=a.data,Re(0<=[500001,500002,503001].indexOf(Number(r))?a:null),0===r)return e.next=12,Ge(o);e.next=14;break;case 12:e.next=15;break;case 14:_.a.showToast({title:V,icon:"none"});case 15:_.a.hideLoading(),e.next=21;break;case 18:e.prev=18,e.t0=e.catch(2),f.a.pointScriptError({error:e.t0,page:"/pages/mall/mall_detail/index"});case 21:case"end":return e.stop()}}),e,A,[[2,18]])}))),function(t){return e.apply(this,arguments)}),Ge=(t=o()(n.a.mark((function e(t){var a,r,o,c,s,i,u,p,l;return n.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:e.prev=0,a=t.mall_type,r=t.score,o=t.store,c=t.is_specification,i=(i=(i=j.a||{}).memberExpInfo).level,u=g.q[s=t.limit_member_level]||"",0!==(p=t.gray_flag)?e.next=10:(ve(!1),Oe(Y),e.next=36);break;case 10:0<o?"number"==typeof(p=Object(O.a)().mallPoints)&&p<r?(ve(!1),Oe(ee),e.next=32):e.next=17:e.next=34;break;case 17:Number(i)<Number(s)&&!Object(S.c)(u)?(ve(!1),Oe(5===Number(s)?"仅黑卡贵宾可兑换":g.q[s]+"及以上会员可兑换"),e.next=32):e.next=22;break;case 22:l="",e.t0=a,e.next=e.t0===T?26:28;break;case 26:return l=0===c?(r||"")+"积分兑换":oe,e.abrupt("break",30);case 28:return l=(r||"")+"积分兑换",e.abrupt("break",30);case 30:ve(!0),Oe(l);case 32:e.next=36;break;case 34:ve(!1),Oe(ce);case 36:He(t),e.next=42;break;case 39:e.prev=39,e.t1=e.catch(0),f.a.pointScriptError({error:e.t1,page:"/pages/mall/mall_detail/index"});case 42:case"end":return e.stop()}}),e,A,[[0,39]])}))),function(e){return t.apply(this,arguments)}),He=function(e){var t,a,n=e.mall_type,o=e.skus,s=e.is_specification,i=e.specification;n===T?o&&0!==o.length&&0!==s?(t={},a=[],s=[],(function(e){for(var t=Object.keys(e),a=t.length,r=[],n=0;n<a;n+=1)r[n]=[t[n],e[t[n]]];return r}(o)||[]).forEach((function(e){var r=(e=c()(e,2))[0];0<(e=e[1]).store&&(r=r.split(",").sort((function(e,t){return e-t})),a.push(r),t[r.join("-")]=e)})),o=a.reduce((function(e,t){return t=Xe(t),[].concat(r()(e),r()(t))}),[]).map((function(e){return e.join("-")})),o=[].concat(r()(new Set(o))),i&&0<i.length&&(s=i.reduce((function(e,t){var a=t.name;return t=t.value.map((function(e){return{text:e.value,id:e.id,status:0}})),[].concat(r()(e),[{name:a,vals:t}])}),[])),i=Ke(s.length),Ae(t),$e(s),Pe(o),Se(e),ze(i,s,o)):Se(e):n===$&&Se(e)},Ke=(Object(l.useEffect)((function(){Ke(Ee.length)}),[Ee]),function(e){for(var t=[],a=0;a<e;a++)t.push("");return t}),Xe=function(e){for(var t=[[]],a=0;a<e.length;a++)for(var r=0,n=t.length;r<n;r++)""!==t[r].concat(e[a]).join("")&&t.push(t[r].concat(e[a]));return t.filter((function(e){return"[]"!==JSON.stringify(e)}))},ze=function(){for(var e=0<arguments.length&&void 0!==arguments[0]?arguments[0]:[],t=2<arguments.length&&void 0!==arguments[2]?arguments[2]:Ce,a=(1<arguments.length&&void 0!==arguments[1]?arguments[1]:[]).slice(),r=0,n=a.length;r<n;r++)for(var o=0,c=a[r].vals.length;o<c;o++){var s=e.slice();s[r]=a[r].vals[o].id,a[r].vals[o].status=-1!==t.indexOf(s.filter((function(e){return""!==e})).sort((function(e,t){return e-t})).join("-"))?1:0}$e(a),Ee(e)},Qe=(be=function(e){return function(){Qe(e)(),e===T&&ke&&Object(m.f)(1)}},function(e){return o()(n.a.mark((function t(){return n.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(t.prev=0,ke){t.next=3;break}return t.abrupt("return");case 3:if(e===$)return t.next=6,tt(We);t.next=8;break;case 6:t.next=11;break;case 8:if(e===T)return t.next=11,Ve(We);t.next=11;break;case 11:t.next=16;break;case 13:t.prev=13,t.t0=t.catch(0),f.a.pointScriptError({error:t.t0,page:"/pages/mall/mall_detail/index"});case 16:case"end":return t.stop()}}),t,A,[[0,13]])})))}),Ve=(a=o()(n.a.mark((function e(t){var a;return n.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,je){e.next=3;break}return e.abrupt("return");case 3:if(0===je.is_specification)return _.a.showLoading({title:Q}),e.next=8,Object(d.f)({id:t});e.next=23;break;case 8:a=e.sent,_.a.hideLoading(),e.t0=a=(a||{}).code,e.next=0===e.t0?14:2002===e.t0?16:2005===e.t0?18:20;break;case 14:return Ze(t),e.abrupt("break",21);case 16:return _.a.showToast({title:ue,icon:"none"}),e.abrupt("break",21);case 18:return ot(!0),e.abrupt("break",21);case 20:_.a.showToast({title:pe,icon:"none"});case 21:e.next=24;break;case 23:Ye(!0);case 24:e.next=29;break;case 26:e.prev=26,e.t1=e.catch(0),f.a.pointScriptError({error:e.t1,page:"/pages/mall/mall_detail/index"});case 29:case"end":return e.stop()}}),e,A,[[0,26]])}))),function(e){return a.apply(this,arguments)}),Ye=function(e){Je(e)},Ze=(s=o()(n.a.mark((function e(t){return n.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,je){e.next=3;break}return e.abrupt("return");case 3:et({id:t,name:je.name,score:je.score,http_url:je.http_url,image_url:je.image_url,chooseFormatArray:null,skuId:null,chosseSkus:null,productUserType:"1"===fe?se:ie}),_.a.navigateTo({url:y}),e.next=12;break;case 9:e.prev=9,e.t0=e.catch(0),f.a.pointScriptError({error:e.t0,page:"/pages/mall/mall_detail/index"});case 12:case"end":return e.stop()}}),e,A,[[0,9]])}))),function(e){return s.apply(this,arguments)}),et=function(e){Object(O.a)().mallChooseProduct=e},tt=(i=o()(n.a.mark((function e(t){var a;return n.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,_.a.showLoading({title:Q,mask:!0}),e.next=4,Object(d.f)({id:t});case 4:a=e.sent,_.a.hideLoading(),e.t0=a=(a||{}).code,e.next=0===e.t0?10:2002===e.t0?12:2005===e.t0?14:16;break;case 10:return Le(!0),e.abrupt("break",17);case 12:return _.a.showToast({title:ue,icon:"none"}),e.abrupt("break",17);case 14:return ot(!0),e.abrupt("break",17);case 16:_.a.showToast({title:pe,icon:"none"});case 17:e.next=22;break;case 19:e.prev=19,e.t1=e.catch(0),f.a.pointScriptError({error:e.t1,page:"/pages/mall/mall_detail/index"});case 22:case"end":return e.stop()}}),e,A,[[0,19]])}))),function(e){return i.apply(this,arguments)}),at=(u=o()(n.a.mark((function e(){var t;return n.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,Te.filter((function(e){return""!==e})).length<Te.length)return _.a.showToast({title:_e,icon:"none"}),e.abrupt("return");e.next=4;break;case 4:return _.a.showLoading({title:Q}),e.next=7,Object(d.f)({id:ge});case 7:t=((t=e.sent)||{}).code,_.a.hideLoading(),e.t0=t,e.next=0===e.t0?13:2002===e.t0?15:2005===e.t0?17:19;break;case 13:return rt(),e.abrupt("break",20);case 15:return _.a.showToast({title:ue,icon:"none"}),e.abrupt("break",20);case 17:return Le(!1),e.abrupt("break",20);case 19:_.a.showToast({title:pe,icon:"none"});case 20:Ye(!1),e.next=26;break;case 23:e.prev=23,e.t1=e.catch(0),f.a.pointScriptError({error:e.t1,page:"/pages/mall/mall_detail/index"});case 26:case"end":return e.stop()}}),e,A,[[0,23]])}))),function(){return u.apply(this,arguments)}),rt=(p=o()(n.a.mark((function e(){var t,a,r,o,c,s;return n.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,je){e.next=3;break}return e.abrupt("return");case 3:s=je.name,t=je.score,a=je.image_url,r=je.http_url,o=Te.slice().sort((function(e,t){return e-t})),c=o.join("-"),et(s={id:ge,name:s,score:t,image_url:a,http_url:r,chooseFormatArray:o,skuId:Fe[c].id,chosseSkus:Fe[c].specification,productUserType:"1"===fe?se:ie}),_.a.navigateTo({url:y}),e.next=14;break;case 11:e.prev=11,e.t0=e.catch(0),f.a.pointScriptError({error:e.t0,page:"/pages/mall/mall_detail/index"});case 14:case"end":return e.stop()}}),e,A,[[0,11]])}))),function(){return p.apply(this,arguments)}),nt=(v=o()(n.a.mark((function e(t){var a,r;return n.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,Object(d.h)({id:t});case 3:a=(r=e.sent).code,r=r.msg,_.a.hideLoading(),e.t0=a,e.next=0===e.t0?9:2001===e.t0?13:2003===e.t0?15:2002===e.t0?17:2005===e.t0?19:2006===e.t0?22:9008===e.t0?24:26;break;case 9:return e.next=11,ct();case 11:return _.a.showToast({title:re,icon:"success",duration:1e3}),e.abrupt("break",28);case 13:return _.a.showToast({title:ae,icon:"none"}),e.abrupt("break",28);case 15:return _.a.showToast({title:le,icon:"none"}),e.abrupt("break",28);case 17:return _.a.showToast({title:ue,icon:"none"}),e.abrupt("break",28);case 19:return Le(!1),ot(!0),e.abrupt("break",28);case 22:return _.a.showToast({title:te,icon:"none"}),e.abrupt("break",28);case 24:return _.a.showToast({title:r||Z,icon:"none"}),e.abrupt("break",28);case 26:return _.a.showToast({title:Z,icon:"none"}),e.abrupt("break",28);case 28:Le(!1),e.next=34;break;case 31:e.prev=31,e.t1=e.catch(0),f.a.pointScriptError({error:e.t1,page:"/pages/mall/mall_detail/index"});case 34:case"end":return e.stop()}}),e,A,[[0,31]])}))),function(e){return v.apply(this,arguments)}),ot=function(e){Ie(e)},ct=(F=o()(n.a.mark((function e(){var t,a;return n.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,je){e.next=3;break}return e.abrupt("return");case 3:return e.next=5,Object(d.a)();case 5:a=(t=e.sent).code,t=void 0===(t=t.data)?{}:t,0===a&&(t.usableScore<(a=je.score)&&ve(!1),Object(O.a)().mallPoints=t.usableScore),e.next=13;break;case 10:e.prev=10,e.t0=e.catch(0),f.a.pointScriptError({error:e.t0,page:"/pages/mall/mall_detail/index"});case 13:case"end":return e.stop()}}),e,A,[[0,10]])}))),function(){return F.apply(this,arguments)}),st=(it=je||{}).mall_type,it=it.score,ut=b.a.getSystemInfo(!1).windowHeight,pt=!Be||je&&"{}"!==JSON.stringify(je)&&je.id?null:function(){Ue(ge)},lt=(ut=Object(l.internal_inline_style)({height:ut}),fe===h.d.star);return this.$AF0=be(st),this.$AF1=function(e){return o()(n.a.mark((function t(){var a,r;return n.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(t.prev=0,e){if(de)return t.abrupt("return");t.next=4}else t.next=38;break;case 4:return de=!0,_.a.showLoading({title:ne,mask:!0}),t.next=8,Object(d.g)({id:ge,sku_id:null});case 8:if(r=t.sent,_.a.hideLoading(),a=r.code,r=r.msg,0===a)return t.next=14,nt(ge);t.next=17;break;case 14:de=!1,t.next=38;break;case 17:t.t0=a,t.next=2001===t.t0?20:2003===t.t0?22:2002===t.t0?24:2005===t.t0?26:2006===t.t0?29:500002===t.t0?31:9008===t.t0?33:35;break;case 20:return _.a.showToast({title:ae,icon:"none"}),t.abrupt("break",37);case 22:return _.a.showToast({title:le,icon:"none"}),t.abrupt("break",37);case 24:return _.a.showToast({title:ue,icon:"none"}),t.abrupt("break",37);case 26:return Le(!1),ot(!0),t.abrupt("break",37);case 29:return _.a.showToast({title:te,icon:"none"}),t.abrupt("break",37);case 31:return _.a.showToast({title:me,icon:"none"}),t.abrupt("break",37);case 33:return _.a.showToast({title:r||Z,icon:"none"}),t.abrupt("break",37);case 35:return _.a.showToast({title:Z,icon:"none"}),t.abrupt("break",37);case 37:de=!1;case 38:Le(de=!1),t.next=45;break;case 42:t.prev=42,t.t1=t.catch(0),f.a.pointScriptError({error:t.t1,page:"/pages/mall/mall_detail/index"});case 45:case"end":return t.stop()}}),t,A,[[0,42]])})))},this.$AF2=ot,this.$AF3=function(e){ze(e,ye)},be=Be?function(){Ue(ge)}:null,(st=!je||"{}"===JSON.stringify(je)||!je.id)&&Be&&l.propsManager.set({result:Be,reFetchData:pt},P,M),st||l.propsManager.set({productData:je},L,N),st||l.propsManager.set({data:je,isStar:lt},I,D),st||l.propsManager.set({data:je},J,B),st||l.propsManager.set({color:ke?"#000":"#c4c4c4",title:we,disable:ke,onClick:this.$AF0},R,W),!st&&Me&&l.propsManager.set({onExchangeClick:this.$AF1},q,U),!st&&Ne&&l.propsManager.set({onToggleAction:this.$AF2},G,H),!st&&De&&l.propsManager.set({handleGoToExchange:at,handleToggleFormatPop:Ye,onChangeSelectStatus:this.$AF3,specificationKeysObj:ye,selectArrs:Te,score:it},K,X),!st&&Be&&l.propsManager.set({result:Be,reFetchData:be},C,z),Object.assign(this.__state,{anonymousState__temp:pt,anonymousState__temp2:ut,anonymousState__temp3:lt,anonymousState__temp4:be,anonymousState__temp5:st,$compid__1944:P,$compid__1945:L,$compid__1946:I,$compid__1947:J,$compid__1948:R,$compid__1949:q,$compid__1950:G,$compid__1951:K,$compid__1952:C,mallMaintainResData:Be,showToastPop:Me,showWarmPop:Ne,showFormatPop:De}),this.__state}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){}},{key:"$AF2",value:function(e){}},{key:"$AF3",value:function(e){}}]),v=i=F,i.$$events=[],i.$$componentPath="pages/mall/mall_detail/index",(t=v).config={navigationBarTitleText:E},Component(a(0).default.createComponent(t,!0))},382:function(e,t,a){e.exports=a.p+"pages/mall/mall_detail/index.wxml"}},[[3338,0,1,2,3]]]); 
 			}); 	require("pages/mall/mall_detail/index.js");
 		__wxRoute = 'pages/mall/my_exchange/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall/my_exchange/index.js';	define("pages/mall/my_exchange/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[575],{1479:function(e,t,a){a(383)},1480:function(e,t,a){},3339:function(e,t,a){a.r(t),a(1479),t=a(2);var n=a.n(t),o=(t=a(8),a.n(t)),r=(t=a(1),a.n(t)),c=(t=a(5),a.n(t)),i=(t=a(6),t=a.n(t),a(3)),s=a.n(i),l=(i=a(9),a.n(i)),p=(i=a(7),i=a.n(i),a(0)),_=a.n(p),g=a(68),h=a(147),u=a(38),d=a(4),m=(a(1480),a(49)),f=a(10);function x(){var e,t;c()(this,x);for(var a=arguments.length,n=Array(a),o=0;o<a;o++)n[o]=arguments[o];return(t=e=s()(this,(e=x.__proto__||Object.getPrototypeOf(x)).call.apply(e,[this].concat(n)))).$usedState=["loopArray632","orders","totalPage","page","mall_no_exchange_record_more","mall_no_exchange_record"],e.customComponents=["ExchangeBorader"],s()(e,t)}d=_.a.Component,i()(x,d),t()(x,[{key:"_constructor",value:function(e){l()(x.prototype.__proto__||Object.getPrototypeOf(x.prototype),"_constructor",this).call(this,e),this.$$refs=new _.a.RefsArray}},{key:"_createData",value:function(){var e,t=this,a=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),c=Object(p.useState)([]),i=(c=r()(c,2))[0],s=c[1],l=(c=Object(p.useState)(1),(c=r()(c,2))[0]),d=c[1],x=(c=Object(p.useState)(1),(c=r()(c,2))[0]),b=c[1],$=(c=Object(m.a)("mall")).mall_no_exchange_record_more,y=(c=c.mall_no_exchange_record,Object(p.useEffect)((function(){y(),Object(g.b)(f.a.getLang("","mall").mall_exchange_record)}),[]),e=o()(n.a.mark((function e(){var a,o,r,c=0<arguments.length&&void 0!==arguments[0]?arguments[0]:1;return n.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,_.a.showLoading({title:""}),e.next=4,Object(h.b)({page:c});case 4:a=e.sent,_.a.hideLoading(),r=a.code,o=((a=a.data)||{}).meta,0===r&&(r=o.pagination.total_pages,a.data)&&(s(a.data?i.concat(a.data):i),d(c),b(r)),_.a.hideLoading(),e.next=16;break;case 12:e.prev=12,e.t0=e.catch(0),_.a.hideLoading(),u.a.pointScriptError({error:e.t0,page:"/pages/mall/my_exchange/index"});case 16:case"end":return e.stop()}}),e,t,[[0,12]])}))),function(){return e.apply(this,arguments)}),v=(this.$AF0=function(){var e=l+1;x<e||y(e)},i&&0<i.length?i.map((function(e,t){e={$original:Object(p.internal_get_original)(e)};var n=i&&0<i.length?"order-"+t:null,o=(t=Object(p.genCompid)(a+"bciazzzzzz"+t,!0),(t=r()(t,2))[0]);return t=t[1],i&&0<i.length&&p.propsManager.set({order:e.$original,specifications:e.$original.specifications},t,o),{$LS__temp2:n,$compid__1777:t,$original:e.$original}})):[]);return Object.assign(this.__state,{loopArray632:v,orders:i,totalPage:x,page:l,mall_no_exchange_record_more:$,mall_no_exchange_record:c}),this.__state}},{key:"$AF0",value:function(e){}}]),d=i=x,i.$$events=["$AF0"],i.$$componentPath="pages/mall/my_exchange/index",t=d,Component(a(0).default.createComponent(t,!0))},383:function(e,t,a){e.exports=a.p+"pages/mall/my_exchange/index.wxml"}},[[3339,0,1,2,3]]]); 
 			}); 	require("pages/mall/my_exchange/index.js");
 		__wxRoute = 'pages/mall/mall_logistics/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall/mall_logistics/index.js';	define("pages/mall/mall_logistics/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[570],{1481:function(t,e,o){o(384)},1482:function(t,e,o){},3340:function(t,e,o){o.r(e),o(1481),e=o(16);var n,a=o.n(e),r=(e=o(1),o.n(e)),s=(e=o(2),o.n(e)),i=(e=o(8),o.n(e)),c=(e=o(5),o.n(e)),p=(e=o(6),e=o.n(e),o(3)),u=o.n(p),_=(p=o(9),o.n(p)),l=(p=o(7),p=o.n(p),o(0)),m=o.n(l),d=o(147),f=o(280),h=o(38);function g(){var t,e,o=this;c()(this,g);for(var n,a=arguments.length,r=Array(a),p=0;p<a;p++)r[p]=arguments[p];return(e=t=u()(this,(e=g.__proto__||Object.getPrototypeOf(g)).call.apply(e,[this].concat(r)))).$usedState=["anonymousState__temp","anonymousState__temp2","$compid__1778","http_url","image_url","name","no","orderInfo","tracesInfo"],t.config={navigationBarTitleText:"物流信息",backgroundColor:"#FEFFFA"},t.getLogistics=(n=i()(s.a.mark((function e(n){var a,r,i;return s.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,m.a.showLoading({title:"加载中"}),e.next=4,Object(d.e)({order_id:n});case 4:a=(i=(i=e.sent)||{}).code,i=void 0===(i=i.data)?{}:i,0===a?(r=void 0===(r=(a=void 0===(a=i.order)?{}:a).express.createdAt)?"":r,(i=(i=void 0===(i=i.traces)?[]:i)&&i.slice()||[]).push({datetime:r,remark:"订单创建"}),t.setState({orderInfo:a,tracesInfo:i})):m.a.showToast({title:"数据加载出错",icon:"none",duration:5e3}),m.a.hideLoading(),e.next=13;break;case 10:e.prev=10,e.t0=e.catch(0),h.a.pointScriptError({error:e.t0,page:"/pages/mall/mall_logistics/index"});case 13:case"end":return e.stop()}}),e,o,[[0,10]])}))),function(t){return n.apply(this,arguments)}),t.getFormatString=function(t){return t?Object(f.a)(t).reduce((function(t,e){return""+t+e.name+": "+e.value+","}),"").slice(0,-1):""},t.customComponents=["LogisticsBody"],u()(t,e)}o(1482),n=l.Component,p()(g,n),e()(g,[{key:"_constructor",value:function(t){_()(g.prototype.__proto__||Object.getPrototypeOf(g.prototype),"_constructor",this).call(this,t),this.state={orderInfo:{},tracesInfo:[]},this.$$refs=new m.a.RefsArray}},{key:"componentWillMount",value:function(){this.getLogistics(this.$router.params.id)}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.$prefix,e=(t=Object(l.genCompid)(t+"$compid__1778"),(t=r()(t,2))[0]),o=(t=t[1],(n=this.__state).orderInfo),n=n.tracesInfo,s=o.http_url,i=o.image_url,c=o.name,p=o.no,u=o.express,_=o.status;return o=this.getFormatString(o.specifications),u=a()({},u,{status:_}),l.propsManager.set({expressInfo:u,tracesInfo:n},t,e),Object.assign(this.__state,{anonymousState__temp:o,anonymousState__temp2:u,$compid__1778:t,http_url:s,image_url:i,name:c,no:p}),this.__state}}]),n=p=g,p.$$events=[],p.$$componentPath="pages/mall/mall_logistics/index",e=n,Component(o(0).default.createComponent(e,!0))},384:function(t,e,o){t.exports=o.p+"pages/mall/mall_logistics/index.wxml"}},[[3340,0,1,2,3]]]); 
 			}); 	require("pages/mall/mall_logistics/index.js");
 		__wxRoute = 'pages/mall/mall_sure_exchange/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall/mall_sure_exchange/index.js';	define("pages/mall/mall_sure_exchange/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[573],{1483:function(e,r,t){t(385)},1484:function(e,r,t){},3342:function(e,r,t){t.r(r),t(1483),r=t(2);var a=t.n(r),n=(r=t(8),t.n(r)),s=(r=t(1),t.n(r)),o=(r=t(5),t.n(r)),c=(r=t(6),r=t.n(r),t(3)),i=t.n(c),_=(c=t(9),t.n(c)),u=(c=t(7),c=t.n(c),t(0)),l=t.n(u),m=t(32),p=t(147),d=t(68),h=t(30),g=t(38),b=t(4),f=(t(1484),t(10)),x=t(29),k=t(36),v=b.c.hosts.cdn,w=b.c.routes.shoppingAddress,T=b.c.eventNames;function y(){var e,r;o()(this,y);for(var t=arguments.length,a=Array(t),n=0;n<t;n++)a[n]=arguments[n];return(r=e=i()(this,(e=y.__proto__||Object.getPrototypeOf(y)).call.apply(e,[this].concat(a)))).config={},e.$usedState=["$compid__1861","$compid__1862","showCountDown","mTime","address","cdn","showWarmPop","mall_sure_exchange_time","sTime","complete_address","description","mall_sure_consignee","name","phone","mall_sure_choice_address","mall_sure_need_pay","score","common_points","mall_immediately_exchange"],e.customComponents=["GoodsIntro","ExchangeWarnPop"],i()(e,r)}b=l.a.Component,c()(y,b),r()(y,[{key:"_constructor",value:function(e){_()(y.prototype.__proto__||Object.getPrototypeOf(y.prototype),"_constructor",this).call(this,e),this.$$refs=new l.a.RefsArray}},{key:"_createData",value:function(){var e,r,t=this,o=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),c=Object(u.genCompid)(o+"$compid__1861"),i=(c=s()(c,2))[0],_=(c=c[1],o=Object(u.genCompid)(o+"$compid__1862"),(o=s()(o,2))[0]),b=(o=o[1],(re=f.a.getLang("","mall")).common_warn),y=re.common_loading,O=re.mall_sure_error_2005_text1,$=re.mall_sure_error_2005_title,j=re.mall_sure_error_2001_txt1,S=re.mall_sure_error_2001_txt2,I=re.mall_sure_error_2001_title,A=re.mall_sure_error_2002_text1,C=re.mall_sure_error_2003_text1,L=re.mall_sure_error_2004_text1,P=re.common_points,F=re.sett_head_select_address,D=re.exchange_exchanging,E=re.exchange_success,M=re.mall_sure_confirm_error_2001,B=re.mall_sure_confirm_error_2002,W=re.mall_sure_exchange_error,G=re.mall_sure_confirm_error_2005,J=re.mall_sure_confirm_error_403,N=re.mall_sure_confirm_error_2003,R=re.mall_sure_confirm_error_2004,q=re.mall_sure_order_invalid,z=re.mall_sure_order_confirm,H=re.mall_sure_order_invalid_txt1,K=re.mall_sure_order_invalid_txt2,Q=re.mall_sure_exchange_time,U=re.mall_sure_consignee,V=re.mall_sure_choice_address,X=re.mall_sure_need_pay,Y=re.mall_immediately_exchange,Z=re.mall_detail_more_prompt,ee=Object(u.useRef)({timer:null,setTimer:null,exchangeLock:!1,exchangeSuccess:!1}),re=Object(u.useState)({id:0,name:"",score:0,image_url:"",http_url:"",chooseFormatArray:[],skuId:0,chosseSkus:[]}),te=(re=s()(re,2))[0],ae=re[1],ne=(re=Object(u.useState)({mTime:0,sTime:0}),(re=s()(re,2))[0]),se=re[1],oe=(re=Object(u.useState)({}),(re=s()(re,2))[0]),ce=re[1],ie=(re=Object(u.useState)(!1),(re=s()(re,2))[0]),_e=re[1],ue=(re=Object(u.useState)({}),(re=s()(re,2))[0]),le=re[1],me=(re=Object(u.useState)(!1),(re=s()(re,2))[0]),pe=re[1],de=(Object(u.useEffect)((function(){try{Object(d.b)(z);var e=Object(k.a)().mallChooseProduct||{};Object(k.a)().mallChooseProduct=null,ae(e),de(e),x.a.on(T.takeawayAddress,(function(e){!function(e){le(e)}(e)}))}catch(e){g.a.pointScriptError({error:e,page:"/pages/mall/mall_sure_exchange/index"})}return function(){var e=te.id,r=te.skuId;ee.current.exchangeSuccess||Object(m.c)("lockPayload",{id:e,sku_id:r}),ae({id:0,name:"",score:0,image_url:"",http_url:"",chooseFormatArray:[],skuId:0,chosseSkus:[]}),se({mTime:0,sTime:0}),clearInterval(ee.current.timer),h.a.getInstance().events.off(T.takeawayAddress)}}),[]),e=n()(a.a.mark((function e(r){var n,s,o;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,n=te.id,s=te.skuId,ue.id){e.next=5;break}return l.a.showToast({title:F,icon:"none"}),e.abrupt("return");case 5:if(ee.current.exchangeLock)return e.abrupt("return",l.a.showLoading({title:"订单锁"}));e.next=7;break;case 7:return ee.current.exchangeLock=!0,l.a.showLoading({title:D}),e.next=11,Object(p.h)({id:n,address_id:ue.id,sku_id:s,origin_from:"MINI"});case 11:o=e.sent,l.a.hideLoading(),e.t0=o=o.code,e.next=0===e.t0?17:2001===e.t0?21:2002===e.t0?23:2003===e.t0?25:2004===e.t0?27:2005===e.t0?29:403===e.t0?31:33;break;case 17:return ee.current.exchangeSuccess=!0,l.a.showToast({title:E,duration:1e3}),ee.current.setTimer=setTimeout((function(){l.a.navigateBack({delta:2})}),1e3),e.abrupt("break",35);case 21:return l.a.showToast({title:M,icon:"none"}),e.abrupt("break",35);case 23:return l.a.showToast({title:B,icon:"none"}),e.abrupt("break",35);case 25:return l.a.showToast({title:N,icon:"none"}),e.abrupt("break",35);case 27:return l.a.showToast({title:R,icon:"none"}),e.abrupt("break",35);case 29:return l.a.showToast({title:G,icon:"none"}),e.abrupt("break",35);case 31:return l.a.showToast({title:J,icon:"none"}),e.abrupt("break",35);case 33:return l.a.showToast({title:W,icon:"none"}),e.abrupt("break",35);case 35:ee.current.exchangeLock=!1,e.next=41;break;case 38:e.prev=38,e.t1=e.catch(0),g.a.pointScriptError({error:e.t1,page:"/pages/mall/mall_sure_exchange/index"});case 41:case"end":return e.stop()}}),e,t,[[0,38]])}))),re=function(r){return e.apply(this,arguments)},r=n()(a.a.mark((function e(r){var n,s,o;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,o=r.id,n=r.skuId,l.a.showLoading({title:y}),e.next=5,Object(p.g)({id:o,sku_id:n});case 5:e.t0=o=(s=e.sent).code,e.next=0===e.t0?10:2001===e.t0?13:2002===e.t0?15:2003===e.t0?17:2004===e.t0?19:2005===e.t0?21:500002===e.t0?23:25;break;case 10:return e.next=12,ge(s);case 12:return e.abrupt("break",27);case 13:return he(I,[j,S]),e.abrupt("break",27);case 15:return he(b,[A]),e.abrupt("break",27);case 17:return he(b,[C]),e.abrupt("break",27);case 19:return he(b,[L]),e.abrupt("break",27);case 21:return he($,[O]),e.abrupt("break",27);case 23:return he(N,[Z]),e.abrupt("break",27);case 25:return he(b,[W]),e.abrupt("break",27);case 27:l.a.hideLoading(),e.next=33;break;case 30:e.prev=30,e.t1=e.catch(0),g.a.pointScriptError({error:e.t1,page:"/pages/mall/mall_sure_exchange/index"});case 33:case"end":return e.stop()}}),e,t,[[0,30]])}))),function(e){return r.apply(this,arguments)}),he=function(e,r){ce({title:e,content:r}),_e(!0)},ge=function(e){e=e.data.expire_at;var r=new Date;e=e&&new Date(e.replace(/\-/g,"/")),0<(e=parseInt((e-r)/1e3))&&function(e){clearInterval(ee.current.timer);var r=600<e?600:e;ee.current.timer=setInterval((function(){0<r?(r--,se({mTime:Math.floor(r/60),sTime:r%60}),pe(!0)):(se({mTime:0,sTime:0}),pe(!1),_e(!0),ce({title:q,content:[H,K]}),clearInterval(ee.current.timer))}),1e3)}(e)},be=ue.complete_address,fe=ue.description,xe=ue.name,ke=ue.phone,ve=ne.mTime,we=(ne=ne.sTime,te.score);return this.$AF0=function(){l.a.navigateTo({url:w+"?mall=1"})},this.$AF1=re,u.propsManager.set({data:te},c,i),ie&&u.propsManager.set({handleGoBack:function(){l.a.navigateBack()},data:oe},o,_),Object.assign(this.__state,{$compid__1861:c,$compid__1862:o,showCountDown:me,mTime:ve,address:ue,cdn:v,showWarmPop:ie,mall_sure_exchange_time:Q,sTime:ne,complete_address:be,description:fe,mall_sure_consignee:U,name:xe,phone:ke,mall_sure_choice_address:V,mall_sure_need_pay:X,score:we,common_points:P,mall_immediately_exchange:Y}),this.__state}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){}}]),b=c=y,c.$$events=["$AF0","$AF1"],c.$$componentPath="pages/mall/mall_sure_exchange/index",(r=b).config={},Component(t(0).default.createComponent(r,!0))},385:function(e,r,t){e.exports=t.p+"pages/mall/mall_sure_exchange/index.wxml"}},[[3342,0,1,2,3]]]); 
 			}); 	require("pages/mall/mall_sure_exchange/index.js");
 	