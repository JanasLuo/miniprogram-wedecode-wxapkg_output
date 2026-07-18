/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx35=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx35:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx35 || [];
function gz$gwx35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_1)return __WXML_GLOBAL__.ops_cached.$gwx35_1
__WXML_GLOBAL__.ops_cached.$gwx35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClickCard'])
Z([3,'card-container'])
Z([3,'cc__bg-container'])
Z([[2,'&&'],[[7],[3,'productTagList']],[[2,'>'],[[6],[[7],[3,'productTagList']],[3,'length']],[1,0]]])
Z([[7],[3,'markUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx35_1);return __WXML_GLOBAL__.ops_cached.$gwx35_1
}
function gz$gwx35_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_2)return __WXML_GLOBAL__.ops_cached.$gwx35_2
__WXML_GLOBAL__.ops_cached.$gwx35_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'bannerInfo']])
Z([3,'goToLanding'])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx35_2);return __WXML_GLOBAL__.ops_cached.$gwx35_2
}
function gz$gwx35_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_3)return __WXML_GLOBAL__.ops_cached.$gwx35_3
__WXML_GLOBAL__.ops_cached.$gwx35_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx35_3);return __WXML_GLOBAL__.ops_cached.$gwx35_3
}
function gz$gwx35_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_4)return __WXML_GLOBAL__.ops_cached.$gwx35_4
__WXML_GLOBAL__.ops_cached.$gwx35_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClickCard'])
Z([3,'card-container'])
Z([[7],[3,'backgroundStyle']])
Z([3,'cc__cover-container'])
Z([[7],[3,'markUrl']])
Z([[7],[3,'badgeImageUrl']])
Z([3,'cc__content-container'])
Z([[7],[3,'topImageUrl']])
Z([[7],[3,'locationDesc']])
Z([[2,'&&'],[[7],[3,'productTagList']],[[2,'>'],[[6],[[7],[3,'productTagList']],[3,'length']],[1,0]]])
Z([[7],[3,'apiExtraDesc']])
})(__WXML_GLOBAL__.ops_cached.$gwx35_4);return __WXML_GLOBAL__.ops_cached.$gwx35_4
}
function gz$gwx35_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_5)return __WXML_GLOBAL__.ops_cached.$gwx35_5
__WXML_GLOBAL__.ops_cached.$gwx35_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'bannerInfo']])
Z([3,'goToLanding'])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx35_5);return __WXML_GLOBAL__.ops_cached.$gwx35_5
}
__WXML_GLOBAL__.ops_set.$gwx35=z;
__WXML_GLOBAL__.ops_init.$gwx35=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./packages/minsu-advertisement/detail/card.wxml','./packages/minsu-advertisement/detail/index.wxml','./packages/minsu-advertisement/index.wxml','./packages/minsu-advertisement/list/card.wxml','./packages/minsu-advertisement/list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_1()
var oB=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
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
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx35_2()
var hG=_v()
_(r,hG)
if(_oz(z,0,e,s,gg)){hG.wxVkey=1
var oH=_mz(z,'minsu-ad-card',['bind:goToLanding',1,'info',1],[],e,s,gg)
_(hG,oH)
}
hG.wxXCkey=1
hG.wxXCkey=3
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx35_3()
var oJ=_n('list-minsu-advertisement')
_(r,oJ)
var lK=_n('detail-minsu-advertisement')
_(r,lK)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx35_4()
var tM=_mz(z,'view',['bindtap',0,'class',1,'style',1],[],e,s,gg)
var eN=_n('view')
_rz(z,eN,'class',3,e,s,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,4,e,s,gg)){bO.wxVkey=1
}
var oP=_v()
_(eN,oP)
if(_oz(z,5,e,s,gg)){oP.wxVkey=1
}
bO.wxXCkey=1
oP.wxXCkey=1
_(tM,eN)
var xQ=_n('view')
_rz(z,xQ,'class',6,e,s,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,7,e,s,gg)){oR.wxVkey=1
}
var fS=_v()
_(xQ,fS)
if(_oz(z,8,e,s,gg)){fS.wxVkey=1
}
var cT=_v()
_(xQ,cT)
if(_oz(z,9,e,s,gg)){cT.wxVkey=1
}
var hU=_v()
_(xQ,hU)
if(_oz(z,10,e,s,gg)){hU.wxVkey=1
}
oR.wxXCkey=1
fS.wxXCkey=1
cT.wxXCkey=1
hU.wxXCkey=1
_(tM,xQ)
_(r,tM)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx35_5()
var cW=_v()
_(r,cW)
if(_oz(z,0,e,s,gg)){cW.wxVkey=1
var oX=_mz(z,'minsu-ad-card',['bind:goToLanding',1,'info',1],[],e,s,gg)
_(cW,oX)
}
cW.wxXCkey=1
cW.wxXCkey=3
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['packages/minsu-advertisement/detail/card.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/minsu-advertisement/detail/card.wxml'] = [$gwx35, './packages/minsu-advertisement/detail/card.wxml'];else __wxAppCode__['packages/minsu-advertisement/detail/card.wxml'] = $gwx35( './packages/minsu-advertisement/detail/card.wxml' );
		__wxAppCode__['packages/minsu-advertisement/detail/index.json'] = {"component":true,"usingComponents":{"minsu-ad-card":"./card"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/minsu-advertisement/detail/index.wxml'] = [$gwx35, './packages/minsu-advertisement/detail/index.wxml'];else __wxAppCode__['packages/minsu-advertisement/detail/index.wxml'] = $gwx35( './packages/minsu-advertisement/detail/index.wxml' );
		__wxAppCode__['packages/minsu-advertisement/index.json'] = {"usingComponents":{"list-minsu-advertisement":"./list/index","detail-minsu-advertisement":"./detail/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/minsu-advertisement/index.wxml'] = [$gwx35, './packages/minsu-advertisement/index.wxml'];else __wxAppCode__['packages/minsu-advertisement/index.wxml'] = $gwx35( './packages/minsu-advertisement/index.wxml' );
		__wxAppCode__['packages/minsu-advertisement/list/card.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/minsu-advertisement/list/card.wxml'] = [$gwx35, './packages/minsu-advertisement/list/card.wxml'];else __wxAppCode__['packages/minsu-advertisement/list/card.wxml'] = $gwx35( './packages/minsu-advertisement/list/card.wxml' );
		__wxAppCode__['packages/minsu-advertisement/list/index.json'] = {"component":true,"usingComponents":{"minsu-ad-card":"./card"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/minsu-advertisement/list/index.wxml'] = [$gwx35, './packages/minsu-advertisement/list/index.wxml'];else __wxAppCode__['packages/minsu-advertisement/list/index.wxml'] = $gwx35( './packages/minsu-advertisement/list/index.wxml' );
	
	define("packages/minsu-advertisement/common/helpers.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";function e(){return(e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(e[o]=r[o])}return e}).apply(this,arguments)}exports.__esModule=!0,exports.getWakeUpType=o,exports.getHotelListBannerInfo=function(e){return r.getRequire("apis").then((function(t){return Promise.all([t.io.post(t.MINSU_DOMAIN+"/search/api/v1/recommend/hotelListBannerInfoV2?phx_wake_up_type=dp_wxapp_entry&phx_wake_up_source=entry_feed",e),a(t)]).then((function(e){var t=e[1];return t?(t.isCached||i("b_7idkfctq",{test_key:n,strategy_key:t.paramKey},{},{cid:"c_1z31bpbv"}),"B"===t.paramKey?e[0]:{ignoreError:!0}):{resList:e}}))}))},exports.getHotelDetailBannerInfo=function(e){return r.getRequire("apis").then((function(t){return t.io.post(t.MINSU_DOMAIN+"/search/api/v1/recommend/hotelDetailBannerInfo?phx_wake_up_type=dp_wxapp_entry&phx_wake_up_source=hotel_poi_recommend",e)}))},exports.reportError=function(e){var t=e.category,o=void 0===t?"jsError":t,n=e.sec_category,a=e.level,i=void 0===a?"error":a,u=e.content,c=void 0===u?"":u;r.getRequire("utils").then((function(e){var t=e.getOwl()&&e.getOwl().owl;t&&t.error&&n&&t.error.pushError({category:o,sec_category:n,level:i,content:c},!0)}))},exports.navigateToMinsuAdLanding=function(e,t,o){wx.showLoading({title:"跳转中..."}),Promise.all([r.getRequire("utils"),r.getRequire("common")]).then((function(n){var a=n[0]&&n[0].Nifty,i=n[1]&&n[1].stringify||function(){return""},u="https://iphx.meituan.com";try{u="qa"===a.Core.env.getEnv().apiEnv?"http://iphx.ia.test.meituan.com":"https://iphx.meituan.com"}catch(e){console.error(e)}var s=(e||"").split("?"),p=s&&s[1];!function(e,t){void 0===t&&(t={});Promise.all([r.getRequire("utils"),r.getRequire("urls")]).then((function(r){var o=r[0]&&r[0].Nifty,n=r[1]&&r[1].getToken||function(){return""},a=c(e),i=a.phx_wake_up_type,u=a.phx_wake_up_source,s="/pages/web/web?openUrl="+encodeURIComponent(e)+"&needLogin=1";i&&u&&(s=s+"&phx_wake_up_type="+i+"&phx_wake_up_source="+u);var p="";try{p=o.Core.cache("hotel_userInfo").getSync().uuid}catch(e){console.error(e)}wx.hideLoading(),console.log("跳转民宿小程序:",s,t),wx.navigateToMiniProgram({appId:"wxc147016e2b3bf9d6",path:s,extraData:{tokenToMinsu:n(),tagToReport:t,originMpUuid:p}})})).catch((function(){wx.hideLoading()}))}(p?u+"/recommend-web?"+p:u+"/recommend-web?"+i({cityId:t.cityId,dateBegin:t.checkInDate,dateEnd:t.checkOutDate}),o)})).catch((function(){wx.hideLoading()}))},exports.lxModuleView=i,exports.lxModuleClick=function(t,o,n,a){r.getRequire("utils").then((function(r){var i=r.Nifty;try{i.Core.lx.moduleClick(t,e({},n||{},{custom:u(o||{},r)}),a||{})}catch(e){console.error(e)}}))},exports.lxSetTag=function(e){r.getRequire("utils").then((function(t){var r=t.Nifty;try{var o={};Object.keys(e).forEach((function(r){o[r]=u(e[r],t)})),r.Core.lx.setTag("airbnb",o)}catch(e){console.error(e)}}))},exports.getCommonLxParams=u,exports.getValidDate=function(e,t){var r=p(new Date),o=new Date;o.setDate(o.getDate()+1);var n=p(o);if(s(e)&&s(t)&&Number(e)<Number(t)&&Number(e)>=r)return{dateBegin:e,dateEnd:t};return{dateBegin:r,dateEnd:n}},exports.ProductTagType=void 0;var t,r=(t={utilsPromise:null,apisPromise:null,urlsPromise:null,commonPromise:null,getRequire:function(e){return t[e+"Promise"]?t[e+"Promise"]:"function"!=typeof t[e]?Promise.reject("name: "+e+" 不存在"):(t[e+"Promise"]=t[e]().catch((function(r){return console.error(r),t[e+"Promise"]=t[e]().catch((function(r){return console.error(r),t[e+"Promise"]=null,Promise.reject(e+"Promise 加载失败")})),t[e+"Promise"]})),t[e+"Promise"])}},Object.assign(t,{utils:function(){return require.async("../../hotel/utils/minsu/utils")},apis:function(){return require.async("../../hotel/utils/minsu/apis")},urls:function(){return require.async("../../hotel/utils/minsu/urls")},common:function(){return require.async("../../hotel/utils/minsu/common")}}),t);function o(){return"dp_wxapp_entry"}exports.ProductTagType={Normal:1,Optimal:2,Strategic:3,Landlord:4,Platform:5};var n="onesToAB20221109";function a(e){var t=getApp();return t.$zhenguo=t.$zhenguo||{},t.$zhenguo.globalData=t.$zhenguo.globalData||{},t.$zhenguo.globalData.abTestTags=t.$zhenguo.globalData.abTestTags||{},t.$zhenguo.globalData.abTestTags[n]?Promise.resolve({isCached:!0,paramKey:t.$zhenguo.globalData.abTestTags[n]}):e.io.post(e.MINSU_DOMAIN+"/abtest/api/v2/query/getExpParam",{testKey:n}).then((function(e){return t.$zhenguo.globalData.abTestTags[n]=e.paramKey,e}))}function i(t,o,n,a){r.getRequire("utils").then((function(r){var i=r.Nifty;try{i.Core.lx.moduleView(t,e({},n||{},{custom:u(o||{},r)}),a||{})}catch(e){console.error(e)}}))}function u(t,r){var o=r.Nifty,n={},a={};try{n=o.Core.cache("hotel_location").getSync()||{},a=o.Core.cityInfo.getSelectCity()||{}}catch(e){console.error(e)}var i=c(t.jumpUrl),u=i.phx_wake_up_type,s=void 0===u?-999:u,p=i.phx_wake_up_source,l=void 0===p?-999:p;return e({user_type:"guest",city_id:a.id||-999,city_name:a.name||-999,phx_wake_up_type:s,phx_wake_up_source:l,phx_geo_city_id:n.id||-999,phx_geo_city_name:n.name||-999},t)}function c(e){var t=(/phx_wake_up_type=([^&]+)/.exec(e||"")||[])[1],r=(/phx_wake_up_source=([^&]+)/.exec(e||"")||[])[1];return t&&r?{phx_wake_up_type:t,phx_wake_up_source:r}:{}}function s(e){return/^\d{8}$/.test(e)}function p(e){return 1e4*e.getFullYear()+100*(e.getMonth()+1)+e.getDate()} 
 			}); 
		__wxRoute = 'packages/minsu-advertisement/detail/card';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/minsu-advertisement/detail/card.js';	define("packages/minsu-advertisement/detail/card.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";function t(){return(t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var r=arguments[e];for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(t[o]=r[o])}return t}).apply(this,arguments)}var e=require("../common/helpers").ProductTagType;Component({properties:{info:{type:Object,observer:function(t){this.buildCardData(t)}}},data:{arrowStyle:"",markUrl:null,coverImage:null,title:"",score:"",scoreDesc:"",extraDesc:"",priceList:[],productTagList:[],url:""},methods:{buildCardData:function(t){var e=t||this.properties.info;if(e&&e.coverUrl){var r="";e.avgScoreDesc&&(r+=" "+e.avgScoreDesc),e.ugcDesc&&(r+=" "+e.ugcDesc);var o="https://p0.meituan.net/travelcube/8b4781084710c02563d519a70afa563c4698.png";try{o="https://p0.meituan.net/travelcube/8029c419638d883935cf79dd106f36206136.png"}catch(t){console.error(t)}this.setData({coverImage:e.coverUrl,title:e.title||"附近热销品质民宿",score:(e.avgScore/10).toFixed(1),scoreDesc:r,productTagList:this.getProductTagList(e),priceList:this.getPriceList(e),markUrl:o,arrowStyle:'background:url("'+this.getArrowBgImageStyle("#DF162E")+'") no-repeat top left;',url:e.url})}},getProductTagList:function(r){return r&&r.productTagInfoList&&r.productTagInfoList.length?r.productTagInfoList.filter((function(t){return t&&t.tagName&&[e.Landlord,e.Optimal,e.Platform].indexOf(t.tagType)})).map((function(r){return t({},r,{className:r.tagType===e.Optimal?"blue":""})})).slice(0,5):[]},getPriceList:function(t){if(!t)return["价格优惠"];var e=(t.lowestPrice||0)/100,r=(t.lowestPriceDesc||"价格低至"+e+"元起").split(e);return 2!==r.length&&(r=["价格低至","元起"]),[r[0],e,r[1]]},getArrowBgImageStyle:function(t){return void 0===t&&(t="#DF162E"),"data:image/svg+xml,%3Csvg width='6' height='10' viewBox='0 0 6 10' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1l4 4-4 4' stroke='"+encodeURIComponent(t)+"' stroke-width='1.2' fill='none' fill-rule='evenodd' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"},onClickCard:function(){this.triggerEvent("goToLanding",{url:this.data.url})}}}); 
 			}); 	require("packages/minsu-advertisement/detail/card.js");
 		__wxRoute = 'packages/minsu-advertisement/detail/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/minsu-advertisement/detail/index.js';	define("packages/minsu-advertisement/detail/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";function e(){return(e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var n in a)Object.prototype.hasOwnProperty.call(a,n)&&(e[n]=a[n])}return e}).apply(this,arguments)}var t=require("../common/helpers"),a=t.getHotelDetailBannerInfo,n=t.navigateToMinsuAdLanding,r=t.reportError,i=t.lxModuleView,o=t.lxModuleClick,l=t.lxSetTag,d=t.getWakeUpType,c=t.getValidDate;Component({properties:{hotelParams:{type:Object,observer:function(e){var t=this;this.timerId&&clearTimeout(this.timerId),this.timerId=setTimeout((function(){t.queryHotelDetailBannerInfo(e)}),500)}}},data:{bannerInfo:null},methods:{queryHotelDetailBannerInfo:function(t){var n=this,o=t||this.properties.hotelParams,l=this.getFinalParams(o);console.log("[民宿]酒店详情原生广告参数",l,o),this.isInvalidFinalParams(l)?r({sec_category:"[民宿]酒店详情推荐列表原生广告-参数缺失",level:"warn",content:JSON.stringify({finalParams:l,hotelParams:o})}):a(l).then((function(t){if(console.log("[民宿]酒店详情原生广告接口结果",t),t&&t.coverUrl){var a=t.url?t.url.replace(/phx_wake_up_type=[^&]+/,"phx_wake_up_type="+d()):t.url;n.setData({bannerInfo:e({},t,{url:a,cityId:l.cityId})}),i("b_airbnb_1cj9d47v_mv",{jumpUrl:n.data.bannerInfo.url,phx_recommend_info:"-999"},null,{cid:"c_airbnb_euacfdjy"}),t.title&&i("b_airbnb_ietgx76s_mv",{jumpUrl:n.data.bannerInfo.url,title:n.data.bannerInfo.title,adStrategy:n.data.bannerInfo.adStrategy,adSelectScene:n.data.bannerInfo.adSelectScene,scene_info:n.data.bannerInfo.adStrategy||"-999"},null,{cid:"c_airbnb_euacfdjy"})}else n.setData({bannerInfo:null}),r({sec_category:"[民宿]酒店详情推荐列表原生广告-返回空数据",level:"info",content:JSON.stringify({finalParams:l,res:t})})})).catch((function(e){!e||e.errMsg&&e.errMsg.indexOf("request:fail")>=0||(e.data&&"number"==typeof e.data.status&&[0,200,401,40102,1001].indexOf(e.data.status)<0?r({category:"ajaxError",sec_category:"[民宿]AJAX_ERROR: "+e.data.status+" | getHotelDetailBannerInfo",content:JSON.stringify({request:{method:"POST",data:l,url:"getHotelDetailBannerInfo"},response:{data:e.data,statusCode:e.statusCode}}),level:e.data.status<2e3?"error":"warn"}):r({sec_category:"[民宿]getHotelDetailBannerInfo 请求处理异常",content:JSON.stringify(e||{}),level:"error"}))}))},getFinalParams:function(t){if(t&&t.cityId&&t.checkInDate&&t.checkOutDate&&t.poiId&&t.poiLatitude&&t.poiLongitude){var a=e({cityId:t.cityId,poiId:t.poiId,poiDoubleLatitude:t.poiLatitude,poiDoubleLongitude:t.poiLongitude},c(t.checkInDate,t.checkOutDate));return t.poiName&&(a.poiName=t.poiName),t.goodsMinPrice&&(a.goodsMinPrice=t.goodsMinPrice),a}},isInvalidFinalParams:function(e){return!e||!(e.cityId&&e.dateBegin&&e.dateEnd&&e.poiId&&e.poiDoubleLatitude&&e.poiDoubleLongitude)},goToLanding:function(e){var t=(e&&e.detail||{}).url,a={c_airbnb_euacfdjy:{bid:"b_airbnb_1cj9d47v_mc",title:this.data.bannerInfo.title,adStrategy:this.data.bannerInfo.adStrategy,adSelectScene:this.data.bannerInfo.adSelectScene,jumpUrl:t}};l(a),o("b_airbnb_1cj9d47v_mc",{jumpUrl:this.data.bannerInfo.url},null,{cid:"c_airbnb_euacfdjy"}),n(t,this.properties.hotelParams,a)}}}); 
 			}); 	require("packages/minsu-advertisement/detail/index.js");
 		__wxRoute = 'packages/minsu-advertisement/list/card';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/minsu-advertisement/list/card.js';	define("packages/minsu-advertisement/list/card.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";function t(){return(t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var r=arguments[e];for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(t[o]=r[o])}return t}).apply(this,arguments)}var e=require("../common/helpers").ProductTagType;Component({properties:{info:{type:Object,observer:function(t){this.buildCardData(t)}}},data:{backgroundStyle:"",priceLeftButtonBgStyle:"",priceRightBorderStyle:"",priceRightTextStyle:"",arrowStyle:"",coverImage:null,badgeImageUrl:null,markUrl:null,topImageUrl:null,title:"",score:"",scoreDesc:"",locationDesc:"",extraDesc:"",apiExtraDesc:"",priceList:[],productTagList:[],url:""},methods:{buildCardData:function(e){var r=e||this.properties.info;if(r&&r.coverUrl){var o="";r.avgScoreDesc&&(o+=" "+r.avgScoreDesc),r.ugcDesc&&(o+=" "+r.ugcDesc),this.setData(t({coverImage:r.coverUrl,title:r.title||"附近热销品质民宿",score:(r.avgScore/10).toFixed(1),scoreDesc:o,productTagList:this.getProductTagList(r),priceList:this.getPriceList(r),apiExtraDesc:r.extraDesc,locationDesc:r.locationDesc,url:r.url,arrowStyle:'background:url("'+this.getArrowBgImageStyle("#DF162E")+'") no-repeat top left;'},this.getDataFromMaterial(r)))}},getDataFromMaterial:function(t){var e=this.parseMaterialInfo(t&&t.deliverInfo&&t.deliverInfo.materialJson);if(!e)return{};var r=e.mtMarkUrlV2;try{r=e.dpMarkUrlV2}catch(t){console.error(t)}var o={badgeImageUrl:e.badgeImageUrlV2,topImageUrl:e.topImageUrlV2,markUrl:r,arrowStyle:'background:url("'+this.getArrowBgImageStyle(e.priceTextColor||"#DF162E")+'") no-repeat top left;'};return e.startColor&&e.endColor&&(o.backgroundStyle="background: linear-gradient(to bottom, "+e.startColor+", "+e.endColor+")"),e.bgImageUrl&&(o.backgroundStyle="background: url("+e.bgImageUrl+") top center no-repeat;background-size: 100%"),e.priceStartColor&&e.priceEndColor&&(o.priceLeftButtonBgStyle="background: linear-gradient(to right, "+e.priceStartColor+", "+e.priceEndColor+")"),e.priceBorderColor&&(o.priceRightBorderStyle="border-color:"+e.priceBorderColor),e.priceTextColor&&(o.priceRightTextStyle="color:"+e.priceTextColor),e.nativeAdEntranceData&&e.nativeAdEntranceData.title&&(o.title=e.nativeAdEntranceData.title),e.nativeAdEntranceData&&e.nativeAdEntranceData.extraDesc&&(o.extraDesc=e.nativeAdEntranceData.extraDesc),o},parseMaterialInfo:function(t){if("string"==typeof t)try{return JSON.parse(t)}catch(t){}return t},getProductTagList:function(r){return r&&r.productTagInfoList&&r.productTagInfoList.length?r.productTagInfoList.filter((function(t){return t&&t.tagName&&[e.Landlord,e.Optimal,e.Platform].indexOf(t.tagType)})).map((function(r){return t({},r,{className:r.tagType===e.Optimal?"blue":""})})).slice(0,5):[]},getPriceList:function(t){if(!t)return["价格优惠"];var e=(t.lowestPrice||0)/100,r=(t.lowestPriceDesc||"价格低至"+e+"元起").split(e);return 2!==r.length&&(r=["价格低至","元起"]),[r[0],e,r[1]]},getArrowBgImageStyle:function(t){return void 0===t&&(t="#DF162E"),"data:image/svg+xml,%3Csvg width='6' height='10' viewBox='0 0 6 10' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1l4 4-4 4' stroke='"+encodeURIComponent(t)+"' stroke-width='1.2' fill='none' fill-rule='evenodd' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"},onClickCard:function(){this.triggerEvent("goToLanding",{url:this.data.url})}}}); 
 			}); 	require("packages/minsu-advertisement/list/card.js");
 		__wxRoute = 'packages/minsu-advertisement/list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/minsu-advertisement/list/index.js';	define("packages/minsu-advertisement/list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";function e(){return(e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)Object.prototype.hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e}).apply(this,arguments)}var t=require("../common/helpers"),n=t.getHotelListBannerInfo,a=t.navigateToMinsuAdLanding,r=t.reportError,o=t.lxModuleView,i=t.lxModuleClick,s=t.lxSetTag,c=t.getWakeUpType,l=t.getValidDate;Component({properties:{hotelParams:{type:Object,observer:function(e){var t=this;this.timerId&&clearTimeout(this.timerId),this.timerId=setTimeout((function(){t.queryHotelListBannerInfo(e)}),500)}}},data:{bannerInfo:null},methods:{queryHotelListBannerInfo:function(t){var a=this,i=t||this.properties.hotelParams,s=this.getFinalParams(i);console.log("[民宿]酒店列表原生广告参数",s,i),this.isInvalidFinalParams(s)?r({sec_category:"[民宿]酒店列表原生广告-参数缺失",level:"warn",content:JSON.stringify({finalParams:s,hotelParams:i})}):n(s).then((function(t){if(console.log("[民宿]酒店列表原生广告接口结果",t),t&&t.coverUrl){var n=t.url?t.url.replace(/phx_wake_up_type=[^&]+/,"phx_wake_up_type="+c()):t.url;a.setData({bannerInfo:e({},t,{url:n,cityId:s.cityId,phoenixRecommendInfo:s.phoenixRecommendInfo})}),o("b_airbnb_1cj9d47v_mv",{jumpUrl:a.data.bannerInfo.url,phx_recommend_info:s.phoenixRecommendInfo},null,{cid:"c_airbnb_fs9bhxq7"}),t.title&&o("b_airbnb_ietgx76s_mv",{jumpUrl:a.data.bannerInfo.url,title:a.data.bannerInfo.title,adStrategy:a.data.bannerInfo.adStrategy,adSelectScene:a.data.bannerInfo.adSelectScene,scene_info:a.data.bannerInfo.adStrategy||"-999"},null,{cid:"c_airbnb_fs9bhxq7"})}else a.setData({bannerInfo:null}),!t.ignoreError&&r({sec_category:"[民宿]酒店列表原生广告-返回空数据",level:"info",content:JSON.stringify({finalParams:s,res:t})})})).catch((function(e){!e||e.errMsg&&e.errMsg.indexOf("request:fail")>=0||(e.data&&"number"==typeof e.data.status&&[0,200,401,40102,1001].indexOf(e.data.status)<0?r({category:"ajaxError",sec_category:"[民宿]AJAX_ERROR: "+e.data.status+" | getHotelListBannerInfo",content:JSON.stringify({request:{method:"POST",data:s,url:"getHotelListBannerInfo"},response:{data:e.data,statusCode:e.statusCode}}),level:e.data.status<2e3?"error":"warn"}):r({sec_category:"[民宿]getHotelListBannerInfo 请求处理异常",content:JSON.stringify(e||{}),level:"error"}))}))},getLocationInfo:function(e){var t=(e||{}).intentionLocation;if(t&&t.location&&/,/.test(t.location)){var n=t.location.split(",");return{locationName:t.name||"",locationLatitude:n[0],locationLongitude:n[1]}}return{}},getFinalParams:function(t){if(t&&t.cityId&&t.checkInDate&&t.checkOutDate){var n=t.searchQuery||{},a=e({cityId:t.cityId,isLandmarkIntention:t.isLandMarkIntention||!1,newParams:n},l(t.checkInDate,t.checkOutDate),this.getLocationInfo(t));if(t.phoenixRecommendInfo&&(a.phoenixRecommendInfo=t.phoenixRecommendInfo),t.query&&(a.queryString=t.query),t.price){var r=t.price.split("~");isNaN(Number(r[0]))||isNaN(Number(r[1]))||(a.minPrice=r[0],a.maxPrice=r[1])}return t.hotelAreaIdList&&(a.hotelAreaIdList=t.hotelAreaIdList),t.districtIdList&&(a.districtIdList=t.districtIdList),t.areaNameList&&(a.areaNameList=t.areaNameList),n.hotel_type_poi&&(a.hotelTypePoi=n.hotel_type_poi),n.room_type_goods&&(a.roomTypeGoods=n.room_type_goods),n.unique_feature_poi&&(a.uniqueFeaturePoi=n.unique_feature_poi),n.breakfast_info_goods&&(a.breakfastInfoGoods=n.breakfast_info_goods),n.sort&&(a.sort=n.sort),a}},isInvalidFinalParams:function(e){return!e||!(e.cityId&&e.dateBegin&&e.dateEnd)},goToLanding:function(e){var t=(e&&e.detail||{}).url,n={c_airbnb_fs9bhxq7:{bid:"b_airbnb_1cj9d47v_mc",phx_recommend_info:this.data.bannerInfo.phoenixRecommendInfo,title:this.data.bannerInfo.title,adStrategy:this.data.bannerInfo.adStrategy,adSelectScene:this.data.bannerInfo.adSelectScene,jumpUrl:t}};s(n),i("b_airbnb_1cj9d47v_mc",{jumpUrl:this.data.bannerInfo.url},null,{cid:"c_airbnb_fs9bhxq7"}),a(t,this.properties.hotelParams,n)}}}); 
 			}); 	require("packages/minsu-advertisement/list/index.js");
 		__wxRoute = 'packages/minsu-advertisement/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/minsu-advertisement/index.js';	define("packages/minsu-advertisement/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Page({onLoad:function(){}}); 
 			}); 	require("packages/minsu-advertisement/index.js");
 	