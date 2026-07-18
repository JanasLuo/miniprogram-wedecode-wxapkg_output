/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx30=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx30:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx30 || [];
function gz$gwx30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_1)return __WXML_GLOBAL__.ops_cached.$gwx30_1
__WXML_GLOBAL__.ops_cached.$gwx30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClickOverlay'])
Z([[7],[3,'closeOnClickOverlay']])
Z([3,'van-action-sheet custom-class'])
Z([[7],[3,'overlay']])
Z([3,'bottom'])
Z([[7],[3,'round']])
Z([[7],[3,'safeAreaInsetBottom']])
Z([[7],[3,'show']])
Z([[7],[3,'zIndex']])
Z([[7],[3,'title']])
Z([3,'onClose'])
Z([3,'van-action-sheet__close'])
Z([3,'cross'])
Z([[7],[3,'description']])
Z([[2,'&&'],[[7],[3,'actions']],[[6],[[7],[3,'actions']],[3,'length']]])
Z([[7],[3,'actions']])
Z([3,'index'])
Z([[7],[3,'appParameter']])
Z([3,'onContact'])
Z([3,'onError'])
Z([3,'onGetPhoneNumber'])
Z([3,'onGetUserInfo'])
Z([3,'onLaunchApp'])
Z([3,'onOpenSetting'])
Z([[2,'?:'],[[2,'||'],[[6],[[7],[3,'item']],[3,'disabled']],[[6],[[7],[3,'item']],[3,'loading']]],[1,''],[1,'onSelect']])
Z([a,[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'action-sheet__item']],[[8],'disabled',[[2,'||'],[[6],[[7],[3,'item']],[3,'disabled']],[[6],[[7],[3,'item']],[3,'loading']]]]]],[3,' '],[[2,'||'],[[6],[[7],[3,'item']],[3,'className']],[1,'']]])
Z([[7],[3,'index']])
Z([3,'van-action-sheet__item--hover'])
Z([[7],[3,'lang']])
Z([[2,'?:'],[[2,'||'],[[2,'||'],[[6],[[7],[3,'item']],[3,'disabled']],[[6],[[7],[3,'item']],[3,'loading']]],[[2,'&&'],[[7],[3,'canIUseGetUserProfile']],[[2,'==='],[[6],[[7],[3,'item']],[3,'openType']],[1,'getUserInfo']]]],[1,''],[[6],[[7],[3,'item']],[3,'openType']]])
Z([[7],[3,'sendMessageImg']])
Z([[7],[3,'sendMessagePath']])
Z([[7],[3,'sendMessageTitle']])
Z([[7],[3,'sessionFrom']])
Z([[7],[3,'showMessageCard']])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'color']],[[2,'+'],[1,'color: '],[[6],[[7],[3,'item']],[3,'color']]],[1,'']])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'loading']]])
Z([[6],[[7],[3,'item']],[3,'subname']])
Z([1,true])
Z([3,'van-action-sheet__loading'])
Z([3,'22px'])
Z([[7],[3,'cancelText']])
})(__WXML_GLOBAL__.ops_cached.$gwx30_1);return __WXML_GLOBAL__.ops_cached.$gwx30_1
}
function gz$gwx30_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_2)return __WXML_GLOBAL__.ops_cached.$gwx30_2
__WXML_GLOBAL__.ops_cached.$gwx30_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'active-class'])
Z([3,'onCancel'])
Z([3,'onChange'])
Z([3,'onConfirm'])
Z([[7],[3,'cancelButtonText']])
Z([3,'van-area__picker'])
Z([3,'column-class'])
Z([[12],[[6],[[7],[3,'computed']],[3,'displayColumns']],[[5],[[5],[[7],[3,'columns']]],[[7],[3,'columnsNum']]]])
Z([[7],[3,'confirmButtonText']])
Z([[7],[3,'itemHeight']])
Z([[7],[3,'loading']])
Z([[7],[3,'showToolbar']])
Z([[7],[3,'title']])
Z([3,'toolbar-class'])
Z([3,'name'])
Z([[7],[3,'visibleItemCount']])
})(__WXML_GLOBAL__.ops_cached.$gwx30_2);return __WXML_GLOBAL__.ops_cached.$gwx30_2
}
function gz$gwx30_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_3)return __WXML_GLOBAL__.ops_cached.$gwx30_3
__WXML_GLOBAL__.ops_cached.$gwx30_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'appParameter']])
Z([[7],[3,'ariaLabel']])
Z([3,'onAgreePrivacyAuthorization'])
Z([3,'onChooseAvatar'])
Z([3,'onContact'])
Z([3,'onError'])
Z([3,'onGetPhoneNumber'])
Z([3,'onGetRealTimePhoneNumber'])
Z([3,'onGetUserInfo'])
Z([3,'onLaunchApp'])
Z([3,'onOpenSetting'])
Z([[2,'?:'],[[2,'||'],[[7],[3,'disabled']],[[7],[3,'loading']]],[1,''],[1,'onClick']])
Z([[7],[3,'businessId']])
Z([a,[3,'custom-class '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'button']],[[4],[[5],[[5],[[5],[[7],[3,'type']]],[[7],[3,'size']]],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'block',[[7],[3,'block']]],[[8],'round',[[7],[3,'round']]]],[[8],'plain',[[7],[3,'plain']]]],[[8],'square',[[7],[3,'square']]]],[[8],'loading',[[7],[3,'loading']]]],[[8],'disabled',[[7],[3,'disabled']]]],[[8],'hairline',[[7],[3,'hairline']]]],[[8],'unclickable',[[2,'||'],[[7],[3,'disabled']],[[7],[3,'loading']]]]]]]]],[3,' '],[[2,'?:'],[[7],[3,'hairline']],[1,'van-hairline--surround'],[1,'']]])
Z([[7],[3,'dataset']])
Z([[7],[3,'formType']])
Z([[2,'?:'],[[2,'||'],[[7],[3,'disabled']],[[7],[3,'loading']]],[1,''],[1,'van-button--active hover-class']])
Z([[2,'||'],[[7],[3,'id']],[[7],[3,'buttonId']]])
Z([[7],[3,'lang']])
Z([[2,'?:'],[[2,'||'],[[2,'||'],[[7],[3,'disabled']],[[7],[3,'loading']]],[[2,'&&'],[[7],[3,'canIUseGetUserProfile']],[[2,'==='],[[7],[3,'openType']],[1,'getUserInfo']]]],[1,''],[[7],[3,'openType']]])
Z([[7],[3,'sendMessageImg']])
Z([[7],[3,'sendMessagePath']])
Z([[7],[3,'sendMessageTitle']])
Z([[7],[3,'sessionFrom']])
Z([[7],[3,'showMessageCard']])
Z([[12],[[6],[[7],[3,'computed']],[3,'rootStyle']],[[5],[[9],[[9],[[8],'plain',[[7],[3,'plain']]],[[8],'color',[[7],[3,'color']]]],[[8],'customStyle',[[7],[3,'customStyle']]]]]])
Z([[7],[3,'loading']])
Z([[12],[[6],[[7],[3,'computed']],[3,'loadingColor']],[[5],[[9],[[9],[[8],'type',[[7],[3,'type']]],[[8],'color',[[7],[3,'color']]]],[[8],'plain',[[7],[3,'plain']]]]]])
Z([3,'loading-class'])
Z([[7],[3,'loadingSize']])
Z([[7],[3,'loadingType']])
Z([[7],[3,'loadingText']])
Z([1,true])
Z([[7],[3,'icon']])
Z([3,'van-button__icon'])
Z([[7],[3,'classPrefix']])
Z([3,'line-height: inherit;'])
Z(z[33])
Z([3,'1.2em'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_3);return __WXML_GLOBAL__.ops_cached.$gwx30_3
}
function gz$gwx30_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_4)return __WXML_GLOBAL__.ops_cached.$gwx30_4
__WXML_GLOBAL__.ops_cached.$gwx30_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx30_4);return __WXML_GLOBAL__.ops_cached.$gwx30_4
}
function gz$gwx30_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_5)return __WXML_GLOBAL__.ops_cached.$gwx30_5
__WXML_GLOBAL__.ops_cached.$gwx30_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClick'])
Z([a,[3,'custom-class '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'cell']],[[4],[[5],[[5],[[7],[3,'size']]],[[9],[[9],[[9],[[8],'center',[[7],[3,'center']]],[[8],'required',[[7],[3,'required']]]],[[8],'borderless',[[2,'!'],[[7],[3,'border']]]]],[[8],'clickable',[[2,'||'],[[7],[3,'isLink']],[[7],[3,'clickable']]]]]]]]]])
Z([3,'van-cell--hover hover-class'])
Z([3,'70'])
Z([[7],[3,'customStyle']])
Z([[7],[3,'icon']])
Z([3,'van-cell__left-icon-wrap'])
Z([3,'van-cell__left-icon'])
Z(z[5])
Z([1,true])
Z([3,'icon'])
Z([3,'van-cell__title title-class'])
Z([[12],[[6],[[7],[3,'computed']],[3,'titleStyle']],[[5],[[9],[[8],'titleWidth',[[7],[3,'titleWidth']]],[[8],'titleStyle',[[7],[3,'titleStyle']]]]]])
Z([[7],[3,'title']])
Z(z[9])
Z([3,'title'])
Z([[2,'||'],[[7],[3,'label']],[[7],[3,'useLabelSlot']]])
Z([3,'van-cell__label label-class'])
Z([[7],[3,'useLabelSlot']])
Z([3,'label'])
Z([[7],[3,'label']])
Z([3,'van-cell__value value-class'])
Z([[2,'||'],[[7],[3,'value']],[[2,'==='],[[7],[3,'value']],[1,0]]])
Z(z[9])
Z([[7],[3,'isLink']])
Z([3,'van-cell__right-icon-wrap right-icon-class'])
Z([3,'van-cell__right-icon'])
Z([[2,'?:'],[[7],[3,'arrowDirection']],[[2,'+'],[[2,'+'],[1,'arrow'],[1,'-']],[[7],[3,'arrowDirection']]],[1,'arrow']])
Z(z[9])
Z([3,'right-icon'])
Z([3,'extra'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_5);return __WXML_GLOBAL__.ops_cached.$gwx30_5
}
function gz$gwx30_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_6)return __WXML_GLOBAL__.ops_cached.$gwx30_6
__WXML_GLOBAL__.ops_cached.$gwx30_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx30_6);return __WXML_GLOBAL__.ops_cached.$gwx30_6
}
function gz$gwx30_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_7)return __WXML_GLOBAL__.ops_cached.$gwx30_7
__WXML_GLOBAL__.ops_cached.$gwx30_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'arrowDirection']])
Z([[7],[3,'border']])
Z([[7],[3,'center']])
Z([[7],[3,'clickable']])
Z([3,'custom-class van-field'])
Z([[7],[3,'customStyle']])
Z([[7],[3,'leftIcon']])
Z([[7],[3,'isLink']])
Z([[7],[3,'required']])
Z([[7],[3,'size']])
Z([3,'margin-right: 12px;'])
Z([[7],[3,'titleWidth']])
Z([3,'left-icon'])
Z([3,'icon'])
Z([[7],[3,'label']])
Z([1,true])
Z([3,'label'])
Z([3,'title'])
Z([[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'field__body']],[[4],[[5],[[7],[3,'type']]]]]])
Z([3,'onClickInput'])
Z([[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'field__control']],[[4],[[5],[[5],[[7],[3,'inputAlign']]],[1,'custom']]]]])
Z([3,'input'])
Z([[2,'==='],[[7],[3,'type']],[1,'textarea']])
Z(z[15])
Z([[7],[3,'showClear']])
Z([3,'onClear'])
Z([3,'van-field__clear-root van-field__icon-root'])
Z([[7],[3,'clearIcon']])
Z([3,'onClickIcon'])
Z([3,'van-field__icon-container'])
Z([[2,'||'],[[7],[3,'rightIcon']],[[7],[3,'icon']]])
Z([a,[3,'van-field__icon-root '],[[7],[3,'iconClass']]])
Z([3,'right-icon-class'])
Z(z[30])
Z([3,'right-icon'])
Z(z[13])
Z([3,'button'])
Z([[2,'&&'],[[7],[3,'showWordLimit']],[[7],[3,'maxlength']]])
Z([[7],[3,'errorMessage']])
})(__WXML_GLOBAL__.ops_cached.$gwx30_7);return __WXML_GLOBAL__.ops_cached.$gwx30_7
}
function gz$gwx30_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_8)return __WXML_GLOBAL__.ops_cached.$gwx30_8
__WXML_GLOBAL__.ops_cached.$gwx30_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx30_8);return __WXML_GLOBAL__.ops_cached.$gwx30_8
}
function gz$gwx30_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_9)return __WXML_GLOBAL__.ops_cached.$gwx30_9
__WXML_GLOBAL__.ops_cached.$gwx30_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx30_9);return __WXML_GLOBAL__.ops_cached.$gwx30_9
}
function gz$gwx30_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_10)return __WXML_GLOBAL__.ops_cached.$gwx30_10
__WXML_GLOBAL__.ops_cached.$gwx30_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx30_10);return __WXML_GLOBAL__.ops_cached.$gwx30_10
}
function gz$gwx30_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_11)return __WXML_GLOBAL__.ops_cached.$gwx30_11
__WXML_GLOBAL__.ops_cached.$gwx30_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'van-picker custom-class'])
Z([[2,'==='],[[7],[3,'toolbarPosition']],[1,'top']])
Z([[7],[3,'loading']])
Z([3,'#1989fa'])
Z([3,'noop'])
Z([3,'van-picker__columns'])
Z([[12],[[6],[[7],[3,'computed']],[3,'columnsStyle']],[[5],[[9],[[8],'itemHeight',[[7],[3,'itemHeight']]],[[8],'visibleItemCount',[[7],[3,'visibleItemCount']]]]]])
Z([[12],[[6],[[7],[3,'computed']],[3,'columns']],[[5],[[7],[3,'columns']]]])
Z([3,'index'])
Z([3,'active-class'])
Z([3,'onChange'])
Z([3,'van-picker__column'])
Z([3,'column-class'])
Z([[7],[3,'index']])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'defaultIndex']],[[7],[3,'defaultIndex']]])
Z([[6],[[7],[3,'item']],[3,'values']])
Z([[7],[3,'itemHeight']])
Z([[7],[3,'valueKey']])
Z([[7],[3,'visibleItemCount']])
Z([[2,'==='],[[7],[3,'toolbarPosition']],[1,'bottom']])
})(__WXML_GLOBAL__.ops_cached.$gwx30_11);return __WXML_GLOBAL__.ops_cached.$gwx30_11
}
function gz$gwx30_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_12)return __WXML_GLOBAL__.ops_cached.$gwx30_12
__WXML_GLOBAL__.ops_cached.$gwx30_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showToolbar']])
Z([[7],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx30_12);return __WXML_GLOBAL__.ops_cached.$gwx30_12
}
function gz$gwx30_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_13)return __WXML_GLOBAL__.ops_cached.$gwx30_13
__WXML_GLOBAL__.ops_cached.$gwx30_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx30_13);return __WXML_GLOBAL__.ops_cached.$gwx30_13
}
function gz$gwx30_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_14)return __WXML_GLOBAL__.ops_cached.$gwx30_14
__WXML_GLOBAL__.ops_cached.$gwx30_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'search']],[[8],'withaction',[[2,'||'],[[7],[3,'showAction']],[[7],[3,'useActionSlot']]]]]],[3,' custom-class']])
Z([a,[3,'background: '],[[7],[3,'background']]])
Z([[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'search__content']],[[4],[[5],[[7],[3,'shape']]]]]])
Z([[7],[3,'label']])
Z([1,true])
Z([3,'label'])
Z([3,'onBlur'])
Z([3,'onChange'])
Z([3,'onClear'])
Z([3,'onClickInput'])
Z([3,'onSearch'])
Z([3,'onFocus'])
Z([1,false])
Z([3,'van-search__field field-class'])
Z([[7],[3,'clearIcon']])
Z([[7],[3,'clearTrigger']])
Z([[7],[3,'clearable']])
Z([3,'search'])
Z([[7],[3,'cursorSpacing']])
Z([3,'padding: 5px 10px 5px 0; background-color: transparent;'])
Z([[7],[3,'disabled']])
Z([[7],[3,'error']])
Z([[7],[3,'focus']])
Z([[7],[3,'inputAlign']])
Z([3,'input-class'])
Z([[2,'?:'],[[2,'!'],[[7],[3,'useLeftIconSlot']]],[[7],[3,'leftIcon']],[1,'']])
Z([[7],[3,'maxlength']])
Z([[7],[3,'placeholder']])
Z([[7],[3,'placeholderStyle']])
Z([[7],[3,'readonly']])
Z([[2,'?:'],[[2,'!'],[[7],[3,'useRightIconSlot']]],[[7],[3,'rightIcon']],[1,'']])
Z(z[17])
Z([[7],[3,'value']])
Z([[7],[3,'useLeftIconSlot']])
Z([3,'left-icon'])
Z(z[34])
Z([[7],[3,'useRightIconSlot']])
Z([3,'right-icon'])
Z(z[37])
Z([[2,'||'],[[7],[3,'showAction']],[[7],[3,'useActionSlot']]])
Z([3,'van-search__action'])
Z([3,'van-search__action--hover'])
Z([3,'70'])
Z([[7],[3,'useActionSlot']])
Z([3,'action'])
Z(z[4])
})(__WXML_GLOBAL__.ops_cached.$gwx30_14);return __WXML_GLOBAL__.ops_cached.$gwx30_14
}
function gz$gwx30_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_15)return __WXML_GLOBAL__.ops_cached.$gwx30_15
__WXML_GLOBAL__.ops_cached.$gwx30_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClick'])
Z([a,[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'switch']],[[9],[[8],'on',[[2,'==='],[[7],[3,'checked']],[[7],[3,'activeValue']]]],[[8],'disabled',[[7],[3,'disabled']]]]]],[3,' custom-class']])
Z([[12],[[6],[[7],[3,'computed']],[3,'rootStyle']],[[5],[[9],[[9],[[9],[[9],[[8],'size',[[7],[3,'size']]],[[8],'checked',[[7],[3,'checked']]]],[[8],'activeColor',[[7],[3,'activeColor']]]],[[8],'inactiveColor',[[7],[3,'inactiveColor']]]],[[8],'activeValue',[[7],[3,'activeValue']]]]]])
Z([[7],[3,'loading']])
Z([[12],[[6],[[7],[3,'computed']],[3,'loadingColor']],[[5],[[9],[[9],[[9],[[8],'checked',[[7],[3,'checked']]],[[8],'activeColor',[[7],[3,'activeColor']]]],[[8],'inactiveColor',[[7],[3,'inactiveColor']]]],[[8],'activeValue',[[7],[3,'activeValue']]]]]])
Z([3,'van-switch__loading'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_15);return __WXML_GLOBAL__.ops_cached.$gwx30_15
}
function gz$gwx30_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_16)return __WXML_GLOBAL__.ops_cached.$gwx30_16
__WXML_GLOBAL__.ops_cached.$gwx30_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx30_16);return __WXML_GLOBAL__.ops_cached.$gwx30_16
}
function gz$gwx30_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_17)return __WXML_GLOBAL__.ops_cached.$gwx30_17
__WXML_GLOBAL__.ops_cached.$gwx30_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[[7],[3,'themeClass']],[3,' page-'],[[7],[3,'deviceType']]])
Z([3,'detail'])
Z([a,[3,'min-height: '],[[2,'?:'],[[2,'!=='],[[7],[3,'state']],[1,0]],[1,'calc(100vh - 55px)'],[1,'100vh']]])
Z([[7],[3,'noticeText']])
Z([[7],[3,'activityMsg']])
Z([3,'onClickAction'])
Z([3,'goods-list'])
Z([[2,'==='],[[7],[3,'state']],[1,1]])
Z([3,'goods'])
Z([[7],[3,'activityGoodsList']])
Z([3,'index'])
Z([3,'onImgAction'])
Z([3,'onSwitch'])
Z([[6],[[7],[3,'goods']],[3,'itemId']])
Z([[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'activityGoodsList']],[3,'length']],[1,1]]])
Z([[6],[[7],[3,'goods']],[3,'join']])
Z([[6],[[7],[3,'goods']],[3,'price']])
Z([[6],[[7],[3,'goods']],[3,'picture']])
Z([[6],[[7],[3,'goods']],[3,'profit']])
Z([[6],[[7],[3,'goods']],[3,'salesNum']])
Z(z[7])
Z([[6],[[7],[3,'goods']],[3,'stockNum']])
Z([[6],[[7],[3,'goods']],[3,'title']])
Z([[2,'>'],[[6],[[7],[3,'limitDiscountGoodsList']],[3,'length']],[1,0]])
Z(z[23])
Z(z[6])
Z(z[7])
Z(z[8])
Z([[7],[3,'limitDiscountGoodsList']])
Z(z[10])
Z(z[11])
Z(z[13])
Z(z[14])
Z([[6],[[6],[[6],[[7],[3,'goods']],[3,'skuPrices']],[1,0]],[3,'promotionPrice']])
Z(z[17])
Z([[6],[[6],[[6],[[7],[3,'goods']],[3,'skuPrices']],[1,0]],[3,'profit']])
Z(z[19])
Z([1,false])
Z(z[21])
Z(z[22])
Z([[2,'!=='],[[7],[3,'state']],[1,0]])
Z([3,'arrow-icon'])
Z([3,'vertical-align: middle;'])
Z([3,'arrow'])
Z([3,'van-toast'])
Z([3,'van-dialog'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_17);return __WXML_GLOBAL__.ops_cached.$gwx30_17
}
function gz$gwx30_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_18)return __WXML_GLOBAL__.ops_cached.$gwx30_18
__WXML_GLOBAL__.ops_cached.$gwx30_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'detail']])
Z([3,'onItemClick'])
Z([3,'act-item'])
Z([[2,'||'],[[2,'!=='],[[6],[[6],[[7],[3,'detail']],[3,'lowest']],[3,'num']],[1,0]],[[2,'!=='],[[6],[[6],[[7],[3,'detail']],[3,'lowest']],[3,'paidNum']],[1,0]]])
Z([[2,'>'],[[6],[[6],[[7],[3,'detail']],[3,'lowest']],[3,'num']],[1,0]])
Z([3,'icon'])
Z([3,'arrow'])
Z([3,'act-footer'])
Z([[12],[[6],[[7],[3,'computed']],[3,'showGroupOrder']],[[5],[[7],[3,'detail']]]])
Z([3,'onOrderClick'])
Z([3,'btn'])
Z([1,true])
Z(z[11])
Z([3,'small'])
Z([3,'primary'])
Z([[12],[[6],[[7],[3,'computed']],[3,'showShare']],[[5],[[7],[3,'detail']]]])
Z([3,'onShareClick'])
Z(z[10])
Z(z[11])
Z(z[11])
Z(z[13])
Z(z[14])
Z([[12],[[6],[[7],[3,'computed']],[3,'showVerifyInfo']],[[5],[[7],[3,'detail']]]])
Z([3,'onOrderFetchClick'])
Z([3,'act-verify-info'])
Z(z[5])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx30_18);return __WXML_GLOBAL__.ops_cached.$gwx30_18
}
function gz$gwx30_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_19)return __WXML_GLOBAL__.ops_cached.$gwx30_19
__WXML_GLOBAL__.ops_cached.$gwx30_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'activity'])
Z([[7],[3,'active']])
Z([3,'onTabChange'])
Z([3,'#07c160'])
Z([1,40])
Z([1,true])
Z([[7],[3,'tabs']])
Z([[6],[[7],[3,'item']],[3,'state']])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([[7],[3,'isOut']])
Z(z[5])
Z([3,'onListLoad'])
Z(z[5])
Z([3,'height: calc(100vh - 94px)'])
Z([[12],[[6],[[7],[3,'computed']],[3,'empty']],[[5],[[5],[[5],[[7],[3,'loading']]],[[7],[3,'finished']]],[[7],[3,'list']]]])
Z(z[5])
Z([[7],[3,'list']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([3,'onShareClick'])
Z([[7],[3,'item']])
Z([[7],[3,'isSmallScreen']])
Z([3,'loading'])
Z([[7],[3,'activityId']])
Z([[7],[3,'alias']])
Z([3,'onShareClose'])
Z([[7],[3,'headerBuyerId']])
Z([[7],[3,'shareVisible']])
Z([1,0])
Z([3,'van-toast'])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx30_19);return __WXML_GLOBAL__.ops_cached.$gwx30_19
}
function gz$gwx30_20(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_20)return __WXML_GLOBAL__.ops_cached.$gwx30_20
__WXML_GLOBAL__.ops_cached.$gwx30_20=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'height: calc(100vh - 98px)'])
Z([3,'van-toast'])
Z([3,'van-dialog'])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx30_20);return __WXML_GLOBAL__.ops_cached.$gwx30_20
}
function gz$gwx30_21(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_21)return __WXML_GLOBAL__.ops_cached.$gwx30_21
__WXML_GLOBAL__.ops_cached.$gwx30_21=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[[7],[3,'themeClass']],[3,' page-'],[[7],[3,'deviceType']]])
Z([[2,'==='],[[7],[3,'templateModel']],[1,1]])
Z([[2,'||'],[[7],[3,'actDetail']],[[7],[3,'headerDetail']]])
Z([3,'buying'])
Z([[2,'==='],[[7],[3,'templateModel']],[1,0]])
Z([3,'payToHeader'])
Z([1,true])
Z([3,'_cache'])
Z([3,'van-toast'])
Z([1,10000])
Z([3,'van-dialog'])
Z([1,3])
})(__WXML_GLOBAL__.ops_cached.$gwx30_21);return __WXML_GLOBAL__.ops_cached.$gwx30_21
}
function gz$gwx30_22(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_22)return __WXML_GLOBAL__.ops_cached.$gwx30_22
__WXML_GLOBAL__.ops_cached.$gwx30_22=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'showCouponList'])
Z([1,true])
Z(z[1])
Z([3,'优惠'])
Z([3,'75px'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_22);return __WXML_GLOBAL__.ops_cached.$gwx30_22
}
function gz$gwx30_23(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_23)return __WXML_GLOBAL__.ops_cached.$gwx30_23
__WXML_GLOBAL__.ops_cached.$gwx30_23=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx30_23);return __WXML_GLOBAL__.ops_cached.$gwx30_23
}
function gz$gwx30_24(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_24)return __WXML_GLOBAL__.ops_cached.$gwx30_24
__WXML_GLOBAL__.ops_cached.$gwx30_24=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'receive'])
Z([3,'pick-btn'])
Z([1,true])
Z([3,'mini'])
Z([3,'danger'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_24);return __WXML_GLOBAL__.ops_cached.$gwx30_24
}
function gz$gwx30_25(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_25)return __WXML_GLOBAL__.ops_cached.$gwx30_25
__WXML_GLOBAL__.ops_cached.$gwx30_25=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([3,'bottom'])
Z([[7],[3,'couponListVisible']])
Z([3,'9991'])
Z([3,'coupon-list'])
Z([[7],[3,'couponList']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[7],[3,'item']])
Z(z[0])
Z([3,'btn'])
Z([1,true])
Z([3,'large'])
Z([3,'primary'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_25);return __WXML_GLOBAL__.ops_cached.$gwx30_25
}
function gz$gwx30_26(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_26)return __WXML_GLOBAL__.ops_cached.$gwx30_26
__WXML_GLOBAL__.ops_cached.$gwx30_26=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'>'],[[6],[[7],[3,'couponList']],[3,'length']],[1,0]],[[7],[3,'actDetail']]],[[2,'!=='],[[6],[[7],[3,'actDetail']],[3,'state']],[1,2]]])
Z([3,'onCouponTap'])
Z([3,'coupon custom-class'])
Z([[7],[3,'couponList']])
Z([[2,'==='],[[6],[[7],[3,'actDetail']],[3,'state']],[1,0]])
Z([[7],[3,'item']])
Z([3,'icon'])
Z([3,'arrow-down'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_26);return __WXML_GLOBAL__.ops_cached.$gwx30_26
}
function gz$gwx30_27(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_27)return __WXML_GLOBAL__.ops_cached.$gwx30_27
__WXML_GLOBAL__.ops_cached.$gwx30_27=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'empty']])
})(__WXML_GLOBAL__.ops_cached.$gwx30_27);return __WXML_GLOBAL__.ops_cached.$gwx30_27
}
function gz$gwx30_28(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_28)return __WXML_GLOBAL__.ops_cached.$gwx30_28
__WXML_GLOBAL__.ops_cached.$gwx30_28=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'ready']])
Z([a,[3,'float-nav '],[[7],[3,'floatNavClassName']],[3,' '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'iphone-x'],[1,'']]])
Z([[7],[3,'nav']])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([3,'eventHandler'])
Z([3,'item'])
Z(z[3])
Z([[6],[[7],[3,'item']],[3,'icon']])
Z([3,'18px'])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'name']],[1,'arrow-down']])
Z([3,'share'])
Z([3,'float-nav-icon float-nav-icon--share'])
Z(z[10])
Z([[2,'==='],[[7],[3,'templateModel']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx30_28);return __WXML_GLOBAL__.ops_cached.$gwx30_28
}
function gz$gwx30_29(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_29)return __WXML_GLOBAL__.ops_cached.$gwx30_29
__WXML_GLOBAL__.ops_cached.$gwx30_29=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'isDisplaySales']],[1,1]],[[2,'==='],[[6],[[7],[3,'item']],[3,'isDisplayStock']],[1,1]]],[1,'stat-info stat-info--both'],[1,'stat-info']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'isDisplaySales']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'isDisplayStock']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx30_29);return __WXML_GLOBAL__.ops_cached.$gwx30_29
}
function gz$gwx30_30(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_30)return __WXML_GLOBAL__.ops_cached.$gwx30_30
__WXML_GLOBAL__.ops_cached.$gwx30_30=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'order-list'])
Z([[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
Z([[7],[3,'loading']])
Z([3,'loading'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'finished']]],[[2,'!'],[[7],[3,'loading']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx30_30);return __WXML_GLOBAL__.ops_cached.$gwx30_30
}
function gz$gwx30_31(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_31)return __WXML_GLOBAL__.ops_cached.$gwx30_31
__WXML_GLOBAL__.ops_cached.$gwx30_31=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'activityId']])
Z([[7],[3,'alias']])
Z([3,'onClose'])
Z([[7],[3,'headerBuyerId']])
Z([[12],[[6],[[7],[3,'computed']],[3,'itemAlias']],[[5],[[5],[[7],[3,'detailVisible']]],[[7],[3,'detailInfo']]]])
Z([[12],[[6],[[7],[3,'computed']],[3,'itemId']],[[5],[[5],[[7],[3,'detailVisible']]],[[7],[3,'detailInfo']]]])
Z([[7],[3,'shareVisible']])
})(__WXML_GLOBAL__.ops_cached.$gwx30_31);return __WXML_GLOBAL__.ops_cached.$gwx30_31
}
function gz$gwx30_32(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_32)return __WXML_GLOBAL__.ops_cached.$gwx30_32
__WXML_GLOBAL__.ops_cached.$gwx30_32=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'skuData']])
Z([[7],[3,'skuVisible']])
})(__WXML_GLOBAL__.ops_cached.$gwx30_32);return __WXML_GLOBAL__.ops_cached.$gwx30_32
}
function gz$gwx30_33(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_33)return __WXML_GLOBAL__.ops_cached.$gwx30_33
__WXML_GLOBAL__.ops_cached.$gwx30_33=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closePopup'])
Z([3,'van-sku-pop-up'])
Z([3,'bottom'])
Z([[7],[3,'skuVisible']])
Z([3,'9993'])
Z([3,'van-sku van-sku-container'])
Z([3,'van-hairline--bottom van-sku-header'])
Z([3,'onImgAction'])
Z([3,'van-sku-header__img-wrap'])
Z([[7],[3,'defaultImage']])
Z([3,'van-sku-header__goods-info'])
Z([[2,'&&'],[[2,'||'],[[6],[[7],[3,'skuData']],[3,'isLimitDiscount']],[[6],[[7],[3,'skuData']],[3,'umpActivityId']]],[[7],[3,'selectedData']]])
Z(z[0])
Z([3,'van-sku__close-icon'])
Z([3,'close'])
Z([3,'van-sku-stepper-stock'])
Z([[2,'!'],[[7],[3,'disableInput']]])
Z([[2,'>'],[[6],[[7],[3,'skuData']],[3,'quota']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx30_33);return __WXML_GLOBAL__.ops_cached.$gwx30_33
}
function gz$gwx30_34(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_34)return __WXML_GLOBAL__.ops_cached.$gwx30_34
__WXML_GLOBAL__.ops_cached.$gwx30_34=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx30_34);return __WXML_GLOBAL__.ops_cached.$gwx30_34
}
function gz$gwx30_35(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_35)return __WXML_GLOBAL__.ops_cached.$gwx30_35
__WXML_GLOBAL__.ops_cached.$gwx30_35=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'categoryList']],[3,'length']],[1,0]])
Z([[7],[3,'active']])
Z([3,'onChange'])
Z([3,'onScroll'])
Z([1,false])
Z([3,'#07c160'])
Z([[2,'?:'],[[7],[3,'isFixed']],[1,'category-fixed'],[1,'']])
Z([3,'40'])
Z([1,true])
Z([[7],[3,'categoryList']])
Z([[6],[[7],[3,'item']],[3,'categoryId']])
Z([[6],[[7],[3,'item']],[3,'categoryName']])
Z([[2,'||'],[[2,'==='],[[7],[3,'index']],[1,0]],[[2,'==='],[[7],[3,'index']],[[7],[3,'active']]]])
Z([3,'goods'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,0]],[[7],[3,'buyinglist']],[[12],[[6],[[7],[3,'computed']],[3,'displayList']],[[5],[[5],[[5],[[7],[3,'buyinglist']]],[[7],[3,'active']]],[[7],[3,'categoryList']]]]])
Z([[6],[[7],[3,'goods']],[3,'itemId']])
Z([[6],[[7],[3,'goods']],[3,'join']])
Z([[7],[3,'isBuying']])
Z([[7],[3,'goods']])
Z([[7],[3,'skuData']])
Z([[7],[3,'skuVisible']])
Z(z[8])
Z(z[13])
Z([[7],[3,'buyinglist']])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[18])
})(__WXML_GLOBAL__.ops_cached.$gwx30_35);return __WXML_GLOBAL__.ops_cached.$gwx30_35
}
function gz$gwx30_36(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_36)return __WXML_GLOBAL__.ops_cached.$gwx30_36
__WXML_GLOBAL__.ops_cached.$gwx30_36=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isBuying']])
Z([3,'onPhoneChange'])
Z([3,'手机号码'])
Z([3,'提货时需要用到哦'])
Z([3,'number'])
Z([[7],[3,'mobile']])
Z([3,'onBuyerMsgChange'])
Z([3,'备注'])
Z([3,'建议和团长协商后填写'])
Z([[7],[3,'buyerMsg']])
})(__WXML_GLOBAL__.ops_cached.$gwx30_36);return __WXML_GLOBAL__.ops_cached.$gwx30_36
}
function gz$gwx30_37(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_37)return __WXML_GLOBAL__.ops_cached.$gwx30_37
__WXML_GLOBAL__.ops_cached.$gwx30_37=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closePopup'])
Z([3,'bottom'])
Z([[7],[3,'cartVisible']])
Z([3,'groubuy-cart'])
Z([3,'_clearOriginlist'])
Z([3,'action'])
Z([3,'icon'])
Z([3,'delete'])
Z([3,'item'])
Z([[7],[3,'cartlist']])
Z([[2,'+'],[[6],[[7],[3,'item']],[3,'id']],[[6],[[7],[3,'item']],[3,'skuId']]])
Z(z[8])
Z([[6],[[7],[3,'item']],[3,'skuName']])
Z([3,'onChange'])
Z([3,'onMinus'])
Z([3,'onPlus'])
Z([[7],[3,'item']])
})(__WXML_GLOBAL__.ops_cached.$gwx30_37);return __WXML_GLOBAL__.ops_cached.$gwx30_37
}
function gz$gwx30_38(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_38)return __WXML_GLOBAL__.ops_cached.$gwx30_38
__WXML_GLOBAL__.ops_cached.$gwx30_38=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'header-info'])
Z([[2,'!'],[[7],[3,'headerDetail']]])
Z([3,'switch'])
Z([3,'location'])
Z([[7],[3,'showSwitch']])
Z([3,'icon'])
Z([3,'arrow'])
Z([[7],[3,'showMobile']])
Z([3,'coupon-pick-wrapper'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_38);return __WXML_GLOBAL__.ops_cached.$gwx30_38
}
function gz$gwx30_39(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_39)return __WXML_GLOBAL__.ops_cached.$gwx30_39
__WXML_GLOBAL__.ops_cached.$gwx30_39=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onShowDetail'])
Z([3,'buying-item'])
Z([3,'buying-item__desc'])
Z([[7],[3,'item']])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'markPrice']],[1,0]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isBuying']],[[2,'>'],[[6],[[7],[3,'item']],[3,'stockNum']],[1,0]]],[[2,'!'],[[7],[3,'hideStepper']]]])
Z([3,'onChange'])
Z([3,'onFocus'])
Z([3,'onMinus'])
Z([3,'onPlus'])
Z([3,'buying-item-stepper'])
Z(z[3])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'stockNum']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx30_39);return __WXML_GLOBAL__.ops_cached.$gwx30_39
}
function gz$gwx30_40(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_40)return __WXML_GLOBAL__.ops_cached.$gwx30_40
__WXML_GLOBAL__.ops_cached.$gwx30_40=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'payToHeader'])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx30_40);return __WXML_GLOBAL__.ops_cached.$gwx30_40
}
function gz$gwx30_41(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_41)return __WXML_GLOBAL__.ops_cached.$gwx30_41
__WXML_GLOBAL__.ops_cached.$gwx30_41=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'#FFF0D8'])
Z([3,'#EC801C'])
Z([[7],[3,'leftIcon']])
Z([[7],[3,'noticeText']])
})(__WXML_GLOBAL__.ops_cached.$gwx30_41);return __WXML_GLOBAL__.ops_cached.$gwx30_41
}
function gz$gwx30_42(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_42)return __WXML_GLOBAL__.ops_cached.$gwx30_42
__WXML_GLOBAL__.ops_cached.$gwx30_42=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pay'])
Z([[7],[3,'isBuying']])
Z([[4],[[5],[1,'nicknameAndAvatar']]])
Z([3,'payToHeader'])
Z(z[1])
Z([[2,'!=='],[[7],[3,'payStatus']],[1,2]])
})(__WXML_GLOBAL__.ops_cached.$gwx30_42);return __WXML_GLOBAL__.ops_cached.$gwx30_42
}
function gz$gwx30_43(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_43)return __WXML_GLOBAL__.ops_cached.$gwx30_43
__WXML_GLOBAL__.ops_cached.$gwx30_43=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx30_43);return __WXML_GLOBAL__.ops_cached.$gwx30_43
}
function gz$gwx30_44(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_44)return __WXML_GLOBAL__.ops_cached.$gwx30_44
__WXML_GLOBAL__.ops_cached.$gwx30_44=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'categoryList']],[3,'length']],[1,0]])
Z([[7],[3,'active']])
Z([3,'onChange'])
Z([3,'onScroll'])
Z([1,false])
Z([3,'#07c160'])
Z([[2,'?:'],[[7],[3,'isFixed']],[1,'category-fixed'],[1,'']])
Z([3,'40'])
Z([1,true])
Z([[7],[3,'categoryList']])
Z([[6],[[7],[3,'item']],[3,'categoryId']])
Z([[6],[[7],[3,'item']],[3,'categoryName']])
Z([[2,'||'],[[2,'==='],[[7],[3,'index']],[1,0]],[[2,'==='],[[7],[3,'index']],[[7],[3,'active']]]])
Z([3,'goods'])
Z([[7],[3,'_buyingList']])
Z([[6],[[7],[3,'goods']],[3,'itemId']])
Z([[6],[[7],[3,'goods']],[3,'join']])
Z([[7],[3,'isBuying']])
Z([[7],[3,'goods']])
Z([[7],[3,'skuData']])
Z([[7],[3,'skuVisible']])
Z(z[8])
Z(z[13])
Z(z[14])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[18])
})(__WXML_GLOBAL__.ops_cached.$gwx30_44);return __WXML_GLOBAL__.ops_cached.$gwx30_44
}
function gz$gwx30_45(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_45)return __WXML_GLOBAL__.ops_cached.$gwx30_45
__WXML_GLOBAL__.ops_cached.$gwx30_45=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closePopup'])
Z([3,'bottom'])
Z([[7],[3,'cartVisible']])
Z([3,'groubuy-cart'])
Z([3,'_clearOriginlist'])
Z([3,'action'])
Z([3,'icon'])
Z([3,'delete'])
Z([3,'item'])
Z([[7],[3,'cartlist']])
Z([[2,'+'],[[6],[[7],[3,'item']],[3,'id']],[[6],[[7],[3,'item']],[3,'skuId']]])
Z(z[8])
Z([[6],[[7],[3,'item']],[3,'skuName']])
Z([3,'onChange'])
Z([3,'onMinus'])
Z([3,'onPlus'])
Z([[7],[3,'item']])
})(__WXML_GLOBAL__.ops_cached.$gwx30_45);return __WXML_GLOBAL__.ops_cached.$gwx30_45
}
function gz$gwx30_46(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_46)return __WXML_GLOBAL__.ops_cached.$gwx30_46
__WXML_GLOBAL__.ops_cached.$gwx30_46=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'detailInfo']])
Z([[7],[3,'detailVisible']])
})(__WXML_GLOBAL__.ops_cached.$gwx30_46);return __WXML_GLOBAL__.ops_cached.$gwx30_46
}
function gz$gwx30_47(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_47)return __WXML_GLOBAL__.ops_cached.$gwx30_47
__WXML_GLOBAL__.ops_cached.$gwx30_47=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closePopup'])
Z([3,'goods-detail-popup'])
Z([3,'height: 90%'])
Z([3,'bottom'])
Z([[7],[3,'detailVisible']])
Z([3,'9991'])
Z([3,'goods-detail'])
Z([3,'preview'])
Z(z[4])
Z([[12],[[6],[[7],[3,'computed']],[3,'hasVideo']],[[5],[[7],[3,'detailInfo']]]])
Z([3,'sell-info'])
Z([[6],[[7],[3,'detailInfo']],[3,'isLimitDiscount']])
Z([3,'font-size: 28px'])
Z([[2,'?:'],[[6],[[7],[3,'detailInfo']],[3,'isLimitDiscount']],[[2,'/'],[[6],[[6],[[6],[[7],[3,'detailInfo']],[3,'skuPrices']],[1,0]],[3,'price']],[1,100]],[[6],[[7],[3,'detailInfo']],[3,'origin']]])
Z([3,'color: #fff;font-size: 14px'])
Z([[7],[3,'currentPrice']])
Z([3,'color: #fff;font-size: 16px'])
Z([[6],[[7],[3,'time']],[3,'showTime']])
Z([3,'time'])
Z(z[11])
Z(z[11])
Z([1,true])
Z([3,'base-info'])
Z(z[17])
Z([3,'share'])
Z([3,'base-info-content__share'])
Z(z[24])
Z([[6],[[7],[3,'detailInfo']],[3,'sellPoint']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isBuying']],[[2,'>'],[[6],[[7],[3,'detailInfo']],[3,'stockNum']],[1,0]]],[[2,'?:'],[[6],[[7],[3,'detailInfo']],[3,'isLimitDiscount']],[[2,'!=='],[[6],[[7],[3,'limitDiscountDetail']],[3,'status']],[1,'未开始']],[1,true]]])
Z([3,'onChange'])
Z([3,'onMinus'])
Z([3,'onPlus'])
Z([[7],[3,'detailInfo']])
Z([3,'wrap'])
Z([[6],[[7],[3,'detailInfo']],[3,'content']])
Z(z[34])
Z(z[21])
})(__WXML_GLOBAL__.ops_cached.$gwx30_47);return __WXML_GLOBAL__.ops_cached.$gwx30_47
}
function gz$gwx30_48(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_48)return __WXML_GLOBAL__.ops_cached.$gwx30_48
__WXML_GLOBAL__.ops_cached.$gwx30_48=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'header-info'])
Z([[2,'!'],[[7],[3,'headerDetail']]])
Z([3,'default-info__name'])
Z([3,'switch'])
Z([3,'location'])
Z([[7],[3,'showSwitch']])
Z([3,'icon'])
Z([3,'arrow'])
Z([[7],[3,'showMobile']])
Z([3,'coupon-pick-wrapper'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_48);return __WXML_GLOBAL__.ops_cached.$gwx30_48
}
function gz$gwx30_49(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_49)return __WXML_GLOBAL__.ops_cached.$gwx30_49
__WXML_GLOBAL__.ops_cached.$gwx30_49=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onShowDetail'])
Z([3,'buying-item'])
Z([3,'buying-item__desc'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'umpType']],[1,11]])
Z([[7],[3,'item']])
Z([3,'buying-item__desc__price'])
Z(z[3])
Z([[12],[[7],[3,'originPrice']],[[5],[[6],[[6],[[6],[[7],[3,'item']],[3,'skuPrices']],[1,0]],[3,'price']]]])
Z([a,[[12],[[6],[[7],[3,'computed']],[3,'toYuan']],[[5],[[6],[[6],[[6],[[7],[3,'item']],[3,'skuPrices']],[1,0]],[3,'promotionPrice']]]],[3,' ']])
Z([[6],[[7],[3,'item']],[3,'markPrice']])
Z([a,[[12],[[6],[[7],[3,'computed']],[3,'toYuan']],[[5],[[6],[[7],[3,'item']],[3,'price']]]],z[8][2]])
Z([1,true])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isBuying']],[[2,'>'],[[6],[[7],[3,'item']],[3,'stockNum']],[1,0]]],[[2,'!'],[[7],[3,'hideStepper']]]])
Z([3,'onChange'])
Z([3,'onFocus'])
Z([3,'onMinus'])
Z([3,'onPlus'])
Z([3,'buying-item-stepper'])
Z(z[4])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'stockNum']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx30_49);return __WXML_GLOBAL__.ops_cached.$gwx30_49
}
function gz$gwx30_50(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_50)return __WXML_GLOBAL__.ops_cached.$gwx30_50
__WXML_GLOBAL__.ops_cached.$gwx30_50=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onShowDetail'])
Z([3,'buying-item'])
Z([[2,'==='],[[7],[3,'status']],[1,'未开始']])
Z([[2,'!=='],[[6],[[7],[3,'time']],[3,'d']],[1,'00']])
Z([3,'buying-item__desc'])
Z([[7],[3,'item']])
Z([[12],[[6],[[7],[3,'computed']],[3,'toYuan']],[[5],[[6],[[6],[[6],[[7],[3,'item']],[3,'skuPrices']],[1,0]],[3,'price']]]])
Z([a,[[12],[[6],[[7],[3,'computed']],[3,'toYuan']],[[5],[[6],[[6],[[6],[[7],[3,'item']],[3,'skuPrices']],[1,0]],[3,'promotionPrice']]]],[3,' ']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'isBuying']],[[2,'>'],[[6],[[7],[3,'item']],[3,'stockNum']],[1,0]]],[[2,'!'],[[7],[3,'hideStepper']]]],[[2,'==='],[[7],[3,'status']],[1,'进行中']]])
Z([3,'onChange'])
Z([3,'onFocus'])
Z([3,'onMinus'])
Z([3,'onPlus'])
Z([3,'buying-item-stepper'])
Z(z[5])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'stockNum']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx30_50);return __WXML_GLOBAL__.ops_cached.$gwx30_50
}
function gz$gwx30_51(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_51)return __WXML_GLOBAL__.ops_cached.$gwx30_51
__WXML_GLOBAL__.ops_cached.$gwx30_51=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'limitDiscountListWithOrder']],[3,'length']],[1,0]])
Z([[7],[3,'active']])
Z([3,'onChange'])
Z([3,'onScroll'])
Z([1,false])
Z([3,'#07c160'])
Z([[2,'?:'],[[7],[3,'isFixed']],[1,'category-fixed'],[1,'']])
Z([3,'40'])
Z(z[4])
Z([1,2])
Z([3,'item'])
Z([[7],[3,'limitDiscountListWithOrder']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[2,'+'],[[2,'+'],[[12],[[6],[[7],[3,'computed']],[3,'getStatus']],[[5],[[5],[[6],[[7],[3,'item']],[3,'startTime']]],[[6],[[7],[3,'item']],[3,'endTime']]]],[1,' ']],[[12],[[6],[[7],[3,'computed']],[3,'getTime']],[[5],[[6],[[7],[3,'item']],[3,'startTime']]]]])
Z([3,'good'])
Z([[6],[[7],[3,'item']],[3,'goodsList']])
Z([[6],[[7],[3,'good']],[3,'itemId']])
Z([[6],[[7],[3,'item']],[3,'endTime']])
Z([[7],[3,'isBuying']])
Z([[7],[3,'good']])
Z([[7],[3,'skuData']])
Z([[7],[3,'skuVisible']])
Z([[6],[[7],[3,'item']],[3,'startTime']])
Z([[12],[[6],[[7],[3,'computed']],[3,'getStatus']],[[5],[[5],[[6],[[7],[3,'item']],[3,'startTime']]],[[6],[[7],[3,'item']],[3,'endTime']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx30_51);return __WXML_GLOBAL__.ops_cached.$gwx30_51
}
function gz$gwx30_52(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_52)return __WXML_GLOBAL__.ops_cached.$gwx30_52
__WXML_GLOBAL__.ops_cached.$gwx30_52=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'section'])
Z([3,'payToHeader'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_52);return __WXML_GLOBAL__.ops_cached.$gwx30_52
}
function gz$gwx30_53(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_53)return __WXML_GLOBAL__.ops_cached.$gwx30_53
__WXML_GLOBAL__.ops_cached.$gwx30_53=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([1,false])
Z([3,'next-act-popup'])
Z([3,'bottom'])
Z([[7],[3,'nextActVisible']])
Z([3,'onEnterNextAct'])
Z([3,'btn'])
Z([1,true])
Z([3,'large'])
Z([3,'primary'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_53);return __WXML_GLOBAL__.ops_cached.$gwx30_53
}
function gz$gwx30_54(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_54)return __WXML_GLOBAL__.ops_cached.$gwx30_54
__WXML_GLOBAL__.ops_cached.$gwx30_54=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'loading']]])
Z([3,'count-down-notice'])
Z([[7],[3,'empty']])
Z([1,true])
Z([[2,'!'],[[7],[3,'isEnd']]])
Z([3,'text'])
Z([[2,'!=='],[[7],[3,'day']],[[2,'-'],[1,1]]])
Z([[2,'!=='],[[7],[3,'hour']],[[2,'-'],[1,1]]])
Z([[2,'!=='],[[7],[3,'min']],[[2,'-'],[1,1]]])
Z([[2,'!=='],[[7],[3,'sec']],[[2,'-'],[1,1]]])
})(__WXML_GLOBAL__.ops_cached.$gwx30_54);return __WXML_GLOBAL__.ops_cached.$gwx30_54
}
function gz$gwx30_55(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_55)return __WXML_GLOBAL__.ops_cached.$gwx30_55
__WXML_GLOBAL__.ops_cached.$gwx30_55=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx30_55);return __WXML_GLOBAL__.ops_cached.$gwx30_55
}
function gz$gwx30_56(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_56)return __WXML_GLOBAL__.ops_cached.$gwx30_56
__WXML_GLOBAL__.ops_cached.$gwx30_56=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isBuying']])
Z([a,[3,'pay '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'iphone-x'],[1,'']]])
Z([3,'showCart'])
Z([3,'icon-cart'])
Z([[2,'==='],[[7],[3,'totalItem']],[1,0]])
Z([3,'#fff'])
Z([3,'shopping-cart'])
Z([3,'24px'])
Z([1,true])
Z(z[5])
Z([[7],[3,'totalItem']])
Z(z[6])
Z(z[7])
Z(z[0])
Z([[2,'!=='],[[7],[3,'realMoney']],[1,'0.00']])
Z([[7],[3,'realMoney']])
Z(z[0])
Z([[4],[[5],[1,'nicknameAndAvatar']]])
Z([3,'payToHeader'])
Z(z[0])
Z([3,'buttom-pay'])
Z([[2,'==='],[[7],[3,'realMoney']],[1,'0.00']])
Z(z[8])
Z([3,'primary'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_56);return __WXML_GLOBAL__.ops_cached.$gwx30_56
}
function gz$gwx30_57(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_57)return __WXML_GLOBAL__.ops_cached.$gwx30_57
__WXML_GLOBAL__.ops_cached.$gwx30_57=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'originPrice']])
})(__WXML_GLOBAL__.ops_cached.$gwx30_57);return __WXML_GLOBAL__.ops_cached.$gwx30_57
}
function gz$gwx30_58(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_58)return __WXML_GLOBAL__.ops_cached.$gwx30_58
__WXML_GLOBAL__.ops_cached.$gwx30_58=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx30_58);return __WXML_GLOBAL__.ops_cached.$gwx30_58
}
function gz$gwx30_59(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_59)return __WXML_GLOBAL__.ops_cached.$gwx30_59
__WXML_GLOBAL__.ops_cached.$gwx30_59=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'actDetail']],[3,'state']],[1,0]],[[2,'!=='],[[7],[3,'subscribe']],[1,0]]])
Z([a,[3,'bar '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'iphone-x'],[1,'']]])
Z([3,'subscribeTime'])
Z([[2,'==='],[[7],[3,'subscribe']],[1,1]])
Z([3,'btn-disabled'])
Z([1,true])
Z([3,'primary'])
Z(z[5])
Z([3,'onSubscribe'])
Z([3,'btn'])
Z(z[5])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx30_59);return __WXML_GLOBAL__.ops_cached.$gwx30_59
}
function gz$gwx30_60(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_60)return __WXML_GLOBAL__.ops_cached.$gwx30_60
__WXML_GLOBAL__.ops_cached.$gwx30_60=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleClick'])
Z([a,[3,'coupon '],[[2,'?:'],[[7],[3,'disabled']],[1,'coupon--disabled'],[1,'']]])
Z([3,'coupon__content'])
Z([3,'general'])
Z([[7],[3,'selected']])
Z([3,'coupon__checkbox theme-color'])
Z([3,'checked'])
Z([[2,'&&'],[[7],[3,'disabled']],[[6],[[7],[3,'coupon']],[3,'reason']]])
})(__WXML_GLOBAL__.ops_cached.$gwx30_60);return __WXML_GLOBAL__.ops_cached.$gwx30_60
}
function gz$gwx30_61(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_61)return __WXML_GLOBAL__.ops_cached.$gwx30_61
__WXML_GLOBAL__.ops_cached.$gwx30_61=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx30_61);return __WXML_GLOBAL__.ops_cached.$gwx30_61
}
function gz$gwx30_62(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_62)return __WXML_GLOBAL__.ops_cached.$gwx30_62
__WXML_GLOBAL__.ops_cached.$gwx30_62=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'page '],[[7],[3,'themeClass']],[3,' page-'],[[7],[3,'deviceType']]])
Z([3,'van-coupon-list'])
Z([[2,'!'],[[7],[3,'forbidcode']]])
Z([3,'onCodeInput'])
Z([3,'onCodeFocus'])
Z([1,false])
Z([1,true])
Z([3,'20'])
Z([3,'请输入优惠码'])
Z(z[6])
Z([[7],[3,'code']])
Z([3,'onExchangeTaped'])
Z([3,'theme-bg-color'])
Z([[2,'<='],[[6],[[7],[3,'code']],[3,'length']],[1,0]])
Z([3,'small'])
Z([3,'button'])
Z([3,'th_tabs-l'])
Z([a,[[7],[3,'enableText']],[3,' ']])
Z([[7],[3,'charge_coupon']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([3,'handleChooseCoupon'])
Z([[7],[3,'item']])
Z([[2,'=='],[[6],[[7],[3,'selected_coupon']],[3,'id']],[[6],[[7],[3,'item']],[3,'id']]])
Z([3,'theme-color'])
Z([[2,'!'],[[6],[[7],[3,'charge_coupon']],[3,'length']]])
Z([[7],[3,'disableText']])
Z([[7],[3,'unavailable_coupon']])
Z(z[19])
Z(z[21])
Z(z[6])
Z([[2,'!'],[[6],[[7],[3,'unavailable_coupon']],[3,'length']]])
Z([3,'onNotUseTapped'])
Z([3,'van-coupon-list__close'])
Z([3,'large'])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_62);return __WXML_GLOBAL__.ops_cached.$gwx30_62
}
function gz$gwx30_63(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_63)return __WXML_GLOBAL__.ops_cached.$gwx30_63
__WXML_GLOBAL__.ops_cached.$gwx30_63=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'needCopy']])
})(__WXML_GLOBAL__.ops_cached.$gwx30_63);return __WXML_GLOBAL__.ops_cached.$gwx30_63
}
function gz$gwx30_64(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_64)return __WXML_GLOBAL__.ops_cached.$gwx30_64
__WXML_GLOBAL__.ops_cached.$gwx30_64=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'item'])
Z([[2,'&&'],[[6],[[7],[3,'detail']],[3,'computedMarkPrice']],[[2,'!=='],[[6],[[7],[3,'detail']],[3,'computedMarkPrice']],[[6],[[7],[3,'detail']],[3,'price']]]])
Z([[2,'||'],[[6],[[7],[3,'detail']],[3,'showRefund']],[[2,'!=='],[[6],[[7],[3,'detail']],[3,'refund']],[1,0]]])
Z([3,'refund'])
Z([[2,'!=='],[[6],[[7],[3,'detail']],[3,'refund']],[1,0]])
Z([[6],[[7],[3,'detail']],[3,'showRefund']])
Z([3,'applyRefund'])
Z([3,'refund-btn'])
Z([1,true])
Z(z[8])
Z([3,'small'])
Z([3,'default'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_64);return __WXML_GLOBAL__.ops_cached.$gwx30_64
}
function gz$gwx30_65(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_65)return __WXML_GLOBAL__.ops_cached.$gwx30_65
__WXML_GLOBAL__.ops_cached.$gwx30_65=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,false])
Z([3,'dialog-popup'])
Z([[7],[3,'show']])
Z([3,'onClick'])
Z([3,'btn-confirm'])
Z([1,true])
Z([3,'small'])
Z([3,'primary'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_65);return __WXML_GLOBAL__.ops_cached.$gwx30_65
}
function gz$gwx30_66(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_66)return __WXML_GLOBAL__.ops_cached.$gwx30_66
__WXML_GLOBAL__.ops_cached.$gwx30_66=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'initPay'])
Z([3,'onCashierNavi'])
Z([3,'onPaySuccess'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_66);return __WXML_GLOBAL__.ops_cached.$gwx30_66
}
function gz$gwx30_67(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_67)return __WXML_GLOBAL__.ops_cached.$gwx30_67
__WXML_GLOBAL__.ops_cached.$gwx30_67=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx30_67);return __WXML_GLOBAL__.ops_cached.$gwx30_67
}
function gz$gwx30_68(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_68)return __WXML_GLOBAL__.ops_cached.$gwx30_68
__WXML_GLOBAL__.ops_cached.$gwx30_68=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'order-detail'])
Z([[7],[3,'loading']])
Z([[7],[3,'disable']])
Z([1,true])
Z([[7],[3,'design']])
Z([3,'type'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'state']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'header-fetch-num']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'buyer-info']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'item-list']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'profit']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'order-no']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'confirm']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'buyer-fetch-num']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'header-info']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'buyer-msg']])
Z(z[11])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'pay']])
Z(z[3])
Z([[6],[[7],[3,'item']],[3,'type']])
Z([3,'van-dialog'])
Z([3,'van-toast'])
Z([3,'zanPayWrapperRef'])
Z([[7],[3,'orderNo']])
Z([[6],[[7],[3,'payParams']],[3,'prePaymentPreparation']])
Z([[6],[[7],[3,'payParams']],[3,'zeroOrder']])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx30_68);return __WXML_GLOBAL__.ops_cached.$gwx30_68
}
function gz$gwx30_69(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_69)return __WXML_GLOBAL__.ops_cached.$gwx30_69
__WXML_GLOBAL__.ops_cached.$gwx30_69=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'buyer-msg-item'])
Z([3,'buyer-msg-item-label'])
Z([3,'buyer-msg-item-value'])
Z([3,'订单备注'])
Z([[2,'||'],[[7],[3,'buyerMsg']],[1,'暂无备注']])
})(__WXML_GLOBAL__.ops_cached.$gwx30_69);return __WXML_GLOBAL__.ops_cached.$gwx30_69
}
function gz$gwx30_70(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_70)return __WXML_GLOBAL__.ops_cached.$gwx30_70
__WXML_GLOBAL__.ops_cached.$gwx30_70=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'verifyCode']])
Z([3,'qrcode-popup'])
Z([3,'qrcode-overlay'])
Z([[7],[3,'show']])
Z([3,'close'])
Z([3,'close-btn'])
Z([3,'#616161'])
Z([3,'cross'])
Z([3,'28px'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_70);return __WXML_GLOBAL__.ops_cached.$gwx30_70
}
function gz$gwx30_71(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_71)return __WXML_GLOBAL__.ops_cached.$gwx30_71
__WXML_GLOBAL__.ops_cached.$gwx30_71=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx30_71);return __WXML_GLOBAL__.ops_cached.$gwx30_71
}
function gz$gwx30_72(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_72)return __WXML_GLOBAL__.ops_cached.$gwx30_72
__WXML_GLOBAL__.ops_cached.$gwx30_72=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[12],[[6],[[7],[3,'computed']],[3,'isShow']],[[5],[[5],[[7],[3,'state']]],[[7],[3,'isPay']]]])
Z([3,'submit'])
Z([[7],[3,'payment']])
Z([3,'payAction'])
Z([3,'btn'])
Z([1,true])
Z([3,'primary'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_72);return __WXML_GLOBAL__.ops_cached.$gwx30_72
}
function gz$gwx30_73(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_73)return __WXML_GLOBAL__.ops_cached.$gwx30_73
__WXML_GLOBAL__.ops_cached.$gwx30_73=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx30_73);return __WXML_GLOBAL__.ops_cached.$gwx30_73
}
function gz$gwx30_74(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_74)return __WXML_GLOBAL__.ops_cached.$gwx30_74
__WXML_GLOBAL__.ops_cached.$gwx30_74=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'||'],[[2,'==='],[[7],[3,'state']],[1,100]],[[2,'==='],[[7],[3,'state']],[1,60]]],[[2,'==='],[[7],[3,'verifyAt']],[1,0]]])
Z([3,'confirm'])
Z([3,'btn'])
Z([1,true])
Z(z[3])
Z([3,'primary'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_74);return __WXML_GLOBAL__.ops_cached.$gwx30_74
}
function gz$gwx30_75(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_75)return __WXML_GLOBAL__.ops_cached.$gwx30_75
__WXML_GLOBAL__.ops_cached.$gwx30_75=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'verifyCode']])
})(__WXML_GLOBAL__.ops_cached.$gwx30_75);return __WXML_GLOBAL__.ops_cached.$gwx30_75
}
function gz$gwx30_76(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_76)return __WXML_GLOBAL__.ops_cached.$gwx30_76
__WXML_GLOBAL__.ops_cached.$gwx30_76=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'order-detail-pannel profit'])
Z([3,'content'])
Z([3,'tip'])
Z([3,'tip-icon'])
Z([3,'warning-o'])
Z([[12],[[6],[[7],[3,'computed']],[3,'showProfit']],[[5],[[7],[3,'profit']]]])
Z([3,'onConfirm'])
Z([3,'团员使用优惠券或退款时，利润将会按比例扣除'])
Z([[7],[3,'show']])
Z([3,'利润说明'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_76);return __WXML_GLOBAL__.ops_cached.$gwx30_76
}
function gz$gwx30_77(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_77)return __WXML_GLOBAL__.ops_cached.$gwx30_77
__WXML_GLOBAL__.ops_cached.$gwx30_77=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'order-detail-pannel item-list'])
Z([[7],[3,'items']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[7],[3,'item']])
Z([[7],[3,'payment']])
})(__WXML_GLOBAL__.ops_cached.$gwx30_77);return __WXML_GLOBAL__.ops_cached.$gwx30_77
}
function gz$gwx30_78(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_78)return __WXML_GLOBAL__.ops_cached.$gwx30_78
__WXML_GLOBAL__.ops_cached.$gwx30_78=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'list'])
Z([3,'item-no-margin'])
Z([3,'订单编号：'])
Z([1,true])
Z([[7],[3,'orderNo']])
Z([3,'创建时间：'])
Z([[7],[3,'createdAt']])
Z([[2,'!=='],[[7],[3,'payTime']],[1,0]])
Z([3,'付款时间：'])
Z([[7],[3,'payTime']])
Z([[2,'!=='],[[7],[3,'deliveryTime']],[1,0]])
Z([3,'发货时间：'])
Z([[7],[3,'deliveryTime']])
Z([[2,'!=='],[[7],[3,'verifyAt']],[1,0]])
Z([3,'完成时间：'])
Z([[7],[3,'verifyAt']])
})(__WXML_GLOBAL__.ops_cached.$gwx30_78);return __WXML_GLOBAL__.ops_cached.$gwx30_78
}
function gz$gwx30_79(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_79)return __WXML_GLOBAL__.ops_cached.$gwx30_79
__WXML_GLOBAL__.ops_cached.$gwx30_79=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'stateKv']])
Z([[6],[[7],[3,'stateKv']],[3,'stateDesc']])
})(__WXML_GLOBAL__.ops_cached.$gwx30_79);return __WXML_GLOBAL__.ops_cached.$gwx30_79
}
function gz$gwx30_80(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_80)return __WXML_GLOBAL__.ops_cached.$gwx30_80
__WXML_GLOBAL__.ops_cached.$gwx30_80=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'showCouponList'])
Z([1,true])
Z(z[1])
Z([3,'优惠'])
Z([3,'75px'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_80);return __WXML_GLOBAL__.ops_cached.$gwx30_80
}
function gz$gwx30_81(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_81)return __WXML_GLOBAL__.ops_cached.$gwx30_81
__WXML_GLOBAL__.ops_cached.$gwx30_81=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'font-size: 14px'])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'detail']],[3,'payPrice']],[[6],[[7],[3,'detail']],[3,'price']]],[1,null],[[2,'?:'],[[6],[[7],[3,'detail']],[3,'price']],[[2,'/'],[[6],[[7],[3,'detail']],[3,'price']],[1,100]],[1,null]]])
Z([[6],[[7],[3,'detail']],[3,'priceForYuan']])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx30_81);return __WXML_GLOBAL__.ops_cached.$gwx30_81
}
function gz$gwx30_82(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_82)return __WXML_GLOBAL__.ops_cached.$gwx30_82
__WXML_GLOBAL__.ops_cached.$gwx30_82=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'pay-page '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'iphone-x'],[1,'']]])
Z([[7],[3,'loading']])
Z([3,'detail'])
Z([3,'icon'])
Z([3,'shop-o'])
Z([[7],[3,'displayItems']])
Z([3,'index'])
Z([[7],[3,'item']])
Z([[7],[3,'realPay']])
Z([3,'onCouponSelect'])
Z([[7],[3,'coupon']])
Z([[7],[3,'disableCoupons']])
Z([[7],[3,'enableCoupons']])
Z([3,'other'])
Z([3,'onMobileChange'])
Z([3,'手机号'])
Z([3,'提货时需要用到'])
Z([[7],[3,'mobile']])
Z([3,'onBuyerMsgChange'])
Z([[6],[[7],[3,'errorMessage']],[3,'buyerMsg']])
Z([3,'备注'])
Z([[2,'||'],[[6],[[7],[3,'groupSettings']],[3,'buyerCommentsTip']],[1,'建议和团长协商后填写']])
Z([[7],[3,'buyerMsg']])
Z([[7],[3,'finalPrice']])
Z([a,[3,'submit '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'submit-iphonex'],[1,'']]])
Z(z[23])
Z([3,'pay'])
Z([3,'true'])
Z([3,'btn'])
Z([1,true])
Z([3,'primary'])
Z([3,'van-toast'])
Z(z[29])
})(__WXML_GLOBAL__.ops_cached.$gwx30_82);return __WXML_GLOBAL__.ops_cached.$gwx30_82
}
function gz$gwx30_83(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_83)return __WXML_GLOBAL__.ops_cached.$gwx30_83
__WXML_GLOBAL__.ops_cached.$gwx30_83=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'loading-container'])
Z([[2,'==='],[[7],[3,'type']],[1,'loading']])
Z([3,'14px'])
Z([3,'12px'])
Z([[2,'==='],[[7],[3,'type']],[1,'text']])
})(__WXML_GLOBAL__.ops_cached.$gwx30_83);return __WXML_GLOBAL__.ops_cached.$gwx30_83
}
function gz$gwx30_84(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_84)return __WXML_GLOBAL__.ops_cached.$gwx30_84
__WXML_GLOBAL__.ops_cached.$gwx30_84=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'custom-class'])
Z([[7],[3,'elementStyle']])
Z([[7],[3,'borderAfter']])
})(__WXML_GLOBAL__.ops_cached.$gwx30_84);return __WXML_GLOBAL__.ops_cached.$gwx30_84
}
function gz$gwx30_85(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_85)return __WXML_GLOBAL__.ops_cached.$gwx30_85
__WXML_GLOBAL__.ops_cached.$gwx30_85=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'display-item__content'])
Z([[2,'>'],[[6],[[7],[3,'detail']],[3,'refundYuan']],[1,0]])
Z([[2,'&&'],[[7],[3,'showRefund']],[[2,'!'],[[6],[[7],[3,'detail']],[3,'refund']]]])
Z([3,'refund'])
Z([3,'refund-btn'])
Z([1,true])
Z([3,'small'])
Z([3,'default'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_85);return __WXML_GLOBAL__.ops_cached.$gwx30_85
}
function gz$gwx30_86(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_86)return __WXML_GLOBAL__.ops_cached.$gwx30_86
__WXML_GLOBAL__.ops_cached.$gwx30_86=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'activity-goods '],[[2,'?:'],[[7],[3,'showBuyNum']],[1,'gray-background'],[[2,'?:'],[[2,'!'],[[7],[3,'hideHairline']]],[1,'hairline--bottom'],[1,'']]]])
Z([[6],[[6],[[7],[3,'images']],[1,0]],[3,'cdnUrl']])
Z([3,'activity-goods__desc'])
Z([[2,'&&'],[[7],[3,'_profit']],[[2,'!=='],[[7],[3,'stockNum']],[[2,'-'],[1,999]]]])
Z([3,'price'])
Z([[7],[3,'originPrice']])
Z([[7],[3,'_refund']])
Z([[2,'!=='],[[7],[3,'saleNum']],[[2,'-'],[1,999]]])
Z([[2,'&&'],[[7],[3,'showStepper']],[[2,'!'],[[7],[3,'showGoodsOver']]]])
Z([3,'onChange'])
Z([3,'stepper'])
Z([[7],[3,'stockNum']])
Z([3,'0'])
Z([[7],[3,'stepper']])
Z([[7],[3,'showBuyNum']])
Z([[7],[3,'showGoodsOver']])
Z([[7],[3,'showSwitch']])
Z([3,'#4b0'])
Z([3,'onSwitchChange'])
Z([[7],[3,'checked']])
Z([3,'switch'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_86);return __WXML_GLOBAL__.ops_cached.$gwx30_86
}
function gz$gwx30_87(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_87)return __WXML_GLOBAL__.ops_cached.$gwx30_87
__WXML_GLOBAL__.ops_cached.$gwx30_87=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'tabs']])
Z([[7],[3,'index']])
Z([[2,'==='],[[7],[3,'active']],[[7],[3,'index']]])
Z([[2,'?:'],[[2,'==='],[[7],[3,'active']],[[7],[3,'index']]],[[6],[[7],[3,'item']],[3,'iconActive']],[[6],[[7],[3,'item']],[3,'icon']]])
Z([[6],[[7],[3,'item']],[3,'text']])
Z([[6],[[7],[3,'item']],[3,'link']])
})(__WXML_GLOBAL__.ops_cached.$gwx30_87);return __WXML_GLOBAL__.ops_cached.$gwx30_87
}
function gz$gwx30_88(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_88)return __WXML_GLOBAL__.ops_cached.$gwx30_88
__WXML_GLOBAL__.ops_cached.$gwx30_88=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'#FFF0D8'])
Z([3,'#EC801C'])
Z([[7],[3,'leftIcon']])
Z([[7],[3,'noticeText']])
})(__WXML_GLOBAL__.ops_cached.$gwx30_88);return __WXML_GLOBAL__.ops_cached.$gwx30_88
}
function gz$gwx30_89(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_89)return __WXML_GLOBAL__.ops_cached.$gwx30_89
__WXML_GLOBAL__.ops_cached.$gwx30_89=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'triggerClick'])
Z([3,'notice'])
Z([3,'notice-icon'])
Z([3,'arrow'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_89);return __WXML_GLOBAL__.ops_cached.$gwx30_89
}
function gz$gwx30_90(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_90)return __WXML_GLOBAL__.ops_cached.$gwx30_90
__WXML_GLOBAL__.ops_cached.$gwx30_90=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'goDetail'])
Z([3,'order-item'])
Z([[7],[3,'isVerify']])
Z([3,'order-detail__goods'])
Z([3,'goods'])
Z([[7],[3,'goodsList']])
Z([[6],[[7],[3,'goods']],[3,'itemId']])
Z([[2,'<'],[[7],[3,'index']],[[2,'?:'],[[7],[3,'showAllGoods']],[[6],[[7],[3,'goodsList']],[3,'length']],[1,2]]])
Z([[7],[3,'goods']])
Z([[7],[3,'orderNo']])
Z([[2,'&&'],[[7],[3,'isBuyer']],[[7],[3,'showRefund']]])
Z([[7],[3,'moreNum']])
Z([[6],[[7],[3,'detail']],[3,'buyerMsg']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isBuyer']]],[[2,'>'],[[7],[3,'_profit']],[1,0]]])
Z([[7],[3,'showSelffetch']])
Z([3,'onSelffetch'])
Z([3,'confirm-btn'])
Z([1,true])
Z(z[17])
Z([3,'small'])
Z([3,'primary'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_90);return __WXML_GLOBAL__.ops_cached.$gwx30_90
}
function gz$gwx30_91(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_91)return __WXML_GLOBAL__.ops_cached.$gwx30_91
__WXML_GLOBAL__.ops_cached.$gwx30_91=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'$cashier'])
Z([a,[3,'zan-cashier zan-actionsheet '],[[2,'?:'],[[6],[[7],[3,'$cashier']],[3,'show']],[1,'zan-actionsheet--show'],[1,'']]])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'$cashier']],[3,'actions']])
Z([a,[[7],[3,'index']],[3,'-'],[[6],[[7],[3,'item']],[3,'pay_channel_name']]])
Z([3,'$cashierBtnClick'])
Z([a,[3,'cashier-actionsheet__btn zan-btn zan-actionsheet__btn '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'loading']],[1,'zan-btn--loading'],[1,'']],[3,' '],[[6],[[7],[3,'item']],[3,'className']],[3,' '],[[2,'?:'],[[2,'!'],[[6],[[7],[3,'item']],[3,'available']]],[1,'cashier-actionsheet__btn--disabled'],[1,'']]])
Z([[6],[[7],[3,'$cashier']],[3,'componentId']])
Z([[6],[[7],[3,'item']],[3,'available']])
Z(z[5][1])
Z([[6],[[7],[3,'item']],[3,'pay_channel']])
Z(z[5][3])
Z([[6],[[7],[3,'item']],[3,'value_card_no']])
Z([[2,'!'],[[2,'!'],[[2,'!'],[[6],[[7],[3,'item']],[3,'available']]]]])
Z([[6],[[7],[3,'item']],[3,'openType']])
Z([[6],[[7],[3,'item']],[3,'available_desc']])
Z([[6],[[7],[3,'$cashier']],[3,'showPassword']])
})(__WXML_GLOBAL__.ops_cached.$gwx30_91);return __WXML_GLOBAL__.ops_cached.$gwx30_91
}
function gz$gwx30_92(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_92)return __WXML_GLOBAL__.ops_cached.$gwx30_92
__WXML_GLOBAL__.ops_cached.$gwx30_92=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cancel'])
Z([3,'spread-popup'])
Z([3,'background-color: rgba(0, 0, 0, 0.1);'])
Z([3,'bottom'])
Z([[7],[3,'show']])
Z([3,'9999'])
Z([1,false])
Z([3,'poster-popup'])
Z([[7],[3,'posterVisible']])
Z([3,'10001'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_92);return __WXML_GLOBAL__.ops_cached.$gwx30_92
}
function gz$gwx30_93(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_93)return __WXML_GLOBAL__.ops_cached.$gwx30_93
__WXML_GLOBAL__.ops_cached.$gwx30_93=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx30_93);return __WXML_GLOBAL__.ops_cached.$gwx30_93
}
function gz$gwx30_94(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_94)return __WXML_GLOBAL__.ops_cached.$gwx30_94
__WXML_GLOBAL__.ops_cached.$gwx30_94=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx30_94);return __WXML_GLOBAL__.ops_cached.$gwx30_94
}
function gz$gwx30_95(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_95)return __WXML_GLOBAL__.ops_cached.$gwx30_95
__WXML_GLOBAL__.ops_cached.$gwx30_95=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx30_95);return __WXML_GLOBAL__.ops_cached.$gwx30_95
}
function gz$gwx30_96(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_96)return __WXML_GLOBAL__.ops_cached.$gwx30_96
__WXML_GLOBAL__.ops_cached.$gwx30_96=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onTap'])
Z([a,[3,'btn '],[[2,'?:'],[[7],[3,'disabled']],[1,'disabled'],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx30_96);return __WXML_GLOBAL__.ops_cached.$gwx30_96
}
function gz$gwx30_97(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_97)return __WXML_GLOBAL__.ops_cached.$gwx30_97
__WXML_GLOBAL__.ops_cached.$gwx30_97=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx30_97);return __WXML_GLOBAL__.ops_cached.$gwx30_97
}
function gz$gwx30_98(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_98)return __WXML_GLOBAL__.ops_cached.$gwx30_98
__WXML_GLOBAL__.ops_cached.$gwx30_98=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'loading']]])
Z([1,false])
Z([[7],[3,'listStyle']])
Z([[7],[3,'state']])
Z([[7],[3,'show']])
Z([1,1])
Z([3,'van-toast'])
Z([3,'van-dialog'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_98);return __WXML_GLOBAL__.ops_cached.$gwx30_98
}
function gz$gwx30_99(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_99)return __WXML_GLOBAL__.ops_cached.$gwx30_99
__WXML_GLOBAL__.ops_cached.$gwx30_99=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx30_99);return __WXML_GLOBAL__.ops_cached.$gwx30_99
}
function gz$gwx30_100(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_100)return __WXML_GLOBAL__.ops_cached.$gwx30_100
__WXML_GLOBAL__.ops_cached.$gwx30_100=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[7],[3,'backgroundColor']])
Z([3,'recruit-index'])
Z([[7],[3,'content']])
Z([[7],[3,'showAccount']])
Z([3,'closeAccountLogin'])
Z([3,'loginSuccess'])
Z(z[4])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_100);return __WXML_GLOBAL__.ops_cached.$gwx30_100
}
function gz$gwx30_101(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_101)return __WXML_GLOBAL__.ops_cached.$gwx30_101
__WXML_GLOBAL__.ops_cached.$gwx30_101=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'$cashier',[[7],[3,'$cashier']]])
Z([3,'$cashier'])
Z([[7],[3,'loading']])
Z([3,'payJoinFee'])
Z([1,true])
Z([3,'confirm-btn'])
Z([3,'large'])
Z([3,'primary'])
Z([3,'van-toast'])
Z([3,'cashierCancelOrFail'])
Z([3,'initPay'])
Z([3,'onCashierNavi'])
Z([3,'redirectToSuccess'])
Z(z[4])
})(__WXML_GLOBAL__.ops_cached.$gwx30_101);return __WXML_GLOBAL__.ops_cached.$gwx30_101
}
function gz$gwx30_102(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_102)return __WXML_GLOBAL__.ops_cached.$gwx30_102
__WXML_GLOBAL__.ops_cached.$gwx30_102=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[[7],[3,'themeClass']],[3,' page-'],[[7],[3,'deviceType']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'isEdit']],[[7],[3,'loadAddress']]],[[2,'!'],[[7],[3,'lon']]]],[[2,'!'],[[7],[3,'lat']]]])
Z([3,'onCommunityTap'])
Z([3,'leader-msg'])
Z([3,'msg-container'])
Z([3,'leader-msg__field'])
Z([3,'onProxyNameChange'])
Z([3,'团长名称'])
Z([3,'请填写团长姓名或昵称'])
Z([[7],[3,'proxyName']])
Z([3,'showRegionSelect'])
Z([1,true])
Z([3,'所在地区'])
Z([3,'请选择所在地区'])
Z(z[11])
Z([[7],[3,'region']])
Z(z[2])
Z(z[11])
Z([3,'小区名称'])
Z([3,'请填写小区名称'])
Z(z[11])
Z([[7],[3,'community']])
Z([3,'onFetchAddressChange'])
Z([3,'提货地址'])
Z([3,'请填写提货地址'])
Z([[7],[3,'fetchAddress']])
Z([3,'submit'])
Z(z[11])
Z([[2,'!'],[[7],[3,'isShowBtn']]])
Z([3,'primary'])
Z([3,'hideRegionSelect'])
Z([3,'bottom'])
Z([[7],[3,'showArea']])
Z([[7],[3,'areaList']])
Z(z[30])
Z([3,'onAreaConfirm'])
Z([3,'area'])
Z([[7],[3,'areaCode']])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_102);return __WXML_GLOBAL__.ops_cached.$gwx30_102
}
function gz$gwx30_103(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_103)return __WXML_GLOBAL__.ops_cached.$gwx30_103
__WXML_GLOBAL__.ops_cached.$gwx30_103=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[[7],[3,'themeClass']],[3,' page-'],[[7],[3,'deviceType']]])
Z([[2,'!'],[[7],[3,'isJoined']]])
Z([3,'joined-container'])
Z([[7],[3,'isJoined']])
Z([3,'goHeaderHome'])
Z([3,'joined-container__btn'])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_103);return __WXML_GLOBAL__.ops_cached.$gwx30_103
}
function gz$gwx30_104(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_104)return __WXML_GLOBAL__.ops_cached.$gwx30_104
__WXML_GLOBAL__.ops_cached.$gwx30_104=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'toBuyPage'])
Z([3,'header-item'])
Z([[6],[[7],[3,'detail']],[3,'headerBuyerId']])
Z([[6],[[7],[3,'detail']],[3,'kdtId']])
Z([[2,'==='],[[7],[3,'headerid']],[[6],[[7],[3,'detail']],[3,'headerBuyerId']]])
Z([3,'#969799'])
Z([3,'arrow'])
Z([3,'14px'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_104);return __WXML_GLOBAL__.ops_cached.$gwx30_104
}
function gz$gwx30_105(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_105)return __WXML_GLOBAL__.ops_cached.$gwx30_105
__WXML_GLOBAL__.ops_cached.$gwx30_105=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[[7],[3,'themeClass']],[3,' page-'],[[7],[3,'deviceType']]])
Z([3,'communitybuy-location'])
Z([3,'content'])
Z([[7],[3,'hasLocation']])
Z([3,'#07C160'])
Z([3,'location'])
Z([3,'16px'])
Z([1,true])
Z([3,'#C8C9CC'])
Z(z[5])
Z(z[6])
Z([[2,'!'],[[7],[3,'loading']]])
Z(z[3])
Z([3,'commnitybuy-location-content'])
Z([[2,'!=='],[[6],[[7],[3,'headerList']],[3,'length']],[1,0]])
Z([[7],[3,'headerList']])
Z([[7],[3,'item']])
Z([[7],[3,'lastHeaderBuyerId']])
Z([[2,'!'],[[7],[3,'isHqStore']]])
Z(z[7])
Z(z[18])
Z(z[7])
Z(z[18])
Z(z[7])
Z([3,'loading-class'])
Z([3,'24px'])
Z([3,'onClose'])
Z([3,'popup'])
Z(z[7])
Z([[7],[3,'popupShow']])
Z([3,'openSetting'])
Z(z[7])
Z([3,'small'])
Z([3,'primary'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_105);return __WXML_GLOBAL__.ops_cached.$gwx30_105
}
function gz$gwx30_106(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_106)return __WXML_GLOBAL__.ops_cached.$gwx30_106
__WXML_GLOBAL__.ops_cached.$gwx30_106=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'empty-page'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_106);return __WXML_GLOBAL__.ops_cached.$gwx30_106
}
function gz$gwx30_107(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_107)return __WXML_GLOBAL__.ops_cached.$gwx30_107
__WXML_GLOBAL__.ops_cached.$gwx30_107=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[[7],[3,'themeClass']],[3,' page-'],[[7],[3,'deviceType']]])
Z([3,'my-panel'])
Z([3,'onProfitClick'])
Z([3,'profit-panel'])
Z([3,'van-hairline--right'])
Z([3,'12'])
Z(z[5])
Z([3,'icon'])
Z([3,'arrow'])
Z([3,'cell-group'])
Z([3,'onNavigateToWithDraw'])
Z([1,true])
Z([3,'收益提现'])
Z([3,'onNavigateToVerify'])
Z(z[11])
Z([3,'提货核销'])
Z([3,'onNavigateToEdit'])
Z([3,'address-cell'])
Z(z[11])
Z([3,'我的地址'])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[2,'!'],[[7],[3,'lon']]]],[[2,'!'],[[7],[3,'lat']]]])
Z([1,2])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_107);return __WXML_GLOBAL__.ops_cached.$gwx30_107
}
function gz$gwx30_108(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_108)return __WXML_GLOBAL__.ops_cached.$gwx30_108
__WXML_GLOBAL__.ops_cached.$gwx30_108=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'loadMore'])
Z([1,true])
Z([3,'height: 100vh'])
Z([3,'order'])
Z([[7],[3,'orderList']])
Z([[7],[3,'index']])
Z([[7],[3,'order']])
Z([[6],[[7],[3,'order']],[3,'items']])
Z([1,false])
Z(z[1])
Z([[6],[[7],[3,'order']],[3,'orderNo']])
Z([[6],[[7],[3,'order']],[3,'bookTime']])
Z([[6],[[7],[3,'order']],[3,'payment']])
Z([[6],[[7],[3,'order']],[3,'profit']])
Z([[6],[[7],[3,'order']],[3,'state']])
Z([[6],[[7],[3,'loadMore']],[3,'loading']])
Z([3,'loading'])
Z([3,'van-toast'])
Z([3,'van-dialog'])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx30_108);return __WXML_GLOBAL__.ops_cached.$gwx30_108
}
function gz$gwx30_109(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_109)return __WXML_GLOBAL__.ops_cached.$gwx30_109
__WXML_GLOBAL__.ops_cached.$gwx30_109=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'verify-container verify-container--vant-tab'])
Z([[7],[3,'active']])
Z([3,'onTabChange'])
Z([3,'verify-type'])
Z([3,'groupbuy-verify'])
Z([3,'card'])
Z([3,'提货码'])
Z([3,'手机号'])
Z([3,'onChange'])
Z([[6],[[7],[3,'text']],[3,'placeholder']])
Z([[7],[3,'value']])
Z([1,true])
Z([3,'getVerifyOrder'])
Z([[7],[3,'orderLoading']])
Z([3,'primary'])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_109);return __WXML_GLOBAL__.ops_cached.$gwx30_109
}
function gz$gwx30_110(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_110)return __WXML_GLOBAL__.ops_cached.$gwx30_110
__WXML_GLOBAL__.ops_cached.$gwx30_110=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'account-set'])
Z([3,'setAccount'])
Z([3,'bank'])
Z([1,true])
Z([3,'银行卡'])
Z([3,'flex-cell'])
Z([[7],[3,'supportWxWallet']])
Z([3,'flex-cell-group'])
Z(z[1])
Z([3,'wx'])
Z(z[3])
Z([3,'微信钱包'])
Z(z[5])
Z(z[6])
Z([[6],[[7],[3,'actionsheet']],[3,'actions']])
Z([3,'onClose'])
Z(z[15])
Z([3,'onSelect'])
Z([[6],[[7],[3,'actionsheet']],[3,'cancelText']])
Z([[6],[[7],[3,'actionsheet']],[3,'show']])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx30_110);return __WXML_GLOBAL__.ops_cached.$gwx30_110
}
function gz$gwx30_111(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_111)return __WXML_GLOBAL__.ops_cached.$gwx30_111
__WXML_GLOBAL__.ops_cached.$gwx30_111=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bindBankCard'])
Z([3,'large'])
Z([3,'primary'])
Z([3,'van-toast'])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx30_111);return __WXML_GLOBAL__.ops_cached.$gwx30_111
}
function gz$gwx30_112(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_112)return __WXML_GLOBAL__.ops_cached.$gwx30_112
__WXML_GLOBAL__.ops_cached.$gwx30_112=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'income-item'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_112);return __WXML_GLOBAL__.ops_cached.$gwx30_112
}
function gz$gwx30_113(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_113)return __WXML_GLOBAL__.ops_cached.$gwx30_113
__WXML_GLOBAL__.ops_cached.$gwx30_113=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'incomeList']],[3,'length']])
Z([[7],[3,'incomeList']])
Z([[7],[3,'index']])
Z([[9],[[8],'item',[[7],[3,'item']]],[[8],'dataIndex',[[7],[3,'index']]]])
Z([3,'income-item'])
Z([1,true])
Z([[8],'emptyTips',[1,'暂无数据']])
Z([3,'empty-page'])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx30_113);return __WXML_GLOBAL__.ops_cached.$gwx30_113
}
function gz$gwx30_114(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_114)return __WXML_GLOBAL__.ops_cached.$gwx30_114
__WXML_GLOBAL__.ops_cached.$gwx30_114=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[[7],[3,'themeClass']],[3,' page-'],[[7],[3,'deviceType']]])
Z([3,'withdraw-assets'])
Z([3,'flex-cell'])
Z([3,'可提现金额'])
Z([[2,'+'],[1,'￥'],[[7],[3,'moneyCanWithdraw']]])
Z([3,'本次提现'])
Z(z[2])
Z([3,'setAccount'])
Z([1,true])
Z([3,'提现账户'])
Z([[2,'||'],[[7],[3,'withdrawAccountName']],[1,'去设置']])
Z([3,'onWithdrawClicked'])
Z([3,'large'])
Z([3,'primary'])
Z([3,'toggleWithdrawPop'])
Z([3,'onSureWithdrawClicked'])
Z([[7],[3,'showWithdrawPop']])
Z(z[8])
Z([3,'请确认'])
Z(z[8])
Z([3,'van-toast'])
Z([[6],[[7],[3,'actionsheet']],[3,'actions']])
Z([3,'handleZanActionsheetCancel'])
Z(z[22])
Z([3,'handleZanActionsheetClick'])
Z([3,'取消'])
Z(z[8])
Z([[6],[[7],[3,'actionsheet']],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx30_114);return __WXML_GLOBAL__.ops_cached.$gwx30_114
}
function gz$gwx30_115(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_115)return __WXML_GLOBAL__.ops_cached.$gwx30_115
__WXML_GLOBAL__.ops_cached.$gwx30_115=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[[7],[3,'themeClass']],[3,' page-'],[[7],[3,'deviceType']]])
Z([3,'withdraw-center'])
Z([3,'handleWithdrawClick'])
Z([3,'withdraw-action'])
Z([3,'large'])
Z([3,'primary'])
Z([3,'handleWithdrawListClick'])
Z([1,true])
Z([3,'提现记录'])
Z([3,'handleWithdrawIncomeClick'])
Z(z[7])
Z([3,'收支明细'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_115);return __WXML_GLOBAL__.ops_cached.$gwx30_115
}
function gz$gwx30_116(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_116)return __WXML_GLOBAL__.ops_cached.$gwx30_116
__WXML_GLOBAL__.ops_cached.$gwx30_116=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'withdraw-item'])
Z([[6],[[6],[[7],[3,'item']],[3,'detail']],[3,'failDesc']])
})(__WXML_GLOBAL__.ops_cached.$gwx30_116);return __WXML_GLOBAL__.ops_cached.$gwx30_116
}
function gz$gwx30_117(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_117)return __WXML_GLOBAL__.ops_cached.$gwx30_117
__WXML_GLOBAL__.ops_cached.$gwx30_117=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'withdrawList']],[3,'length']])
Z([[7],[3,'withdrawList']])
Z([[7],[3,'index']])
Z([[9],[[8],'item',[[7],[3,'item']]],[[8],'dataIndex',[[7],[3,'index']]]])
Z([3,'withdraw-item'])
Z([1,true])
Z([[8],'emptyTips',[1,'暂无数据']])
Z([3,'empty-page'])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx30_117);return __WXML_GLOBAL__.ops_cached.$gwx30_117
}
function gz$gwx30_118(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_118)return __WXML_GLOBAL__.ops_cached.$gwx30_118
__WXML_GLOBAL__.ops_cached.$gwx30_118=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx30_118);return __WXML_GLOBAL__.ops_cached.$gwx30_118
}
function gz$gwx30_119(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_119)return __WXML_GLOBAL__.ops_cached.$gwx30_119
__WXML_GLOBAL__.ops_cached.$gwx30_119=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx30_119);return __WXML_GLOBAL__.ops_cached.$gwx30_119
}
function gz$gwx30_120(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_120)return __WXML_GLOBAL__.ops_cached.$gwx30_120
__WXML_GLOBAL__.ops_cached.$gwx30_120=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onOrderItemClick'])
Z([3,'item'])
Z([3,'info'])
Z([[2,'!'],[[7],[3,'isFromBuyer']]])
Z([1,true])
Z([3,'onActNameClick'])
Z([3,'act'])
Z([3,'top: 2px;'])
Z([3,'arrow'])
Z([[2,'&&'],[[6],[[7],[3,'orderDetail']],[3,'buyerMsg']],[[2,'!'],[[7],[3,'isFromBuyer']]]])
Z([3,'list'])
Z([[6],[[7],[3,'orderDetail']],[3,'items']])
Z([[6],[[7],[3,'item']],[3,'tradeItemId']])
Z([[7],[3,'item']])
Z([[2,'>'],[[6],[[7],[3,'orderDetail']],[3,'itemsLen']],[1,3]])
Z(z[8])
Z([3,'font-weight: 400;font-size: 18px'])
Z([[6],[[7],[3,'orderDetail']],[3,'paymentFormat']])
Z([3,'color: #323233'])
Z([[2,'&&'],[[7],[3,'canFetch']],[[6],[[7],[3,'orderDetail']],[3,'canFetch']]])
Z([3,'onFetch'])
Z(z[4])
Z(z[4])
Z([3,'small'])
Z([3,'primary'])
Z([[2,'&&'],[[6],[[7],[3,'orderDetail']],[3,'needPay']],[[7],[3,'isFromBuyer']]])
Z(z[4])
Z(z[4])
Z(z[23])
Z(z[24])
})(__WXML_GLOBAL__.ops_cached.$gwx30_120);return __WXML_GLOBAL__.ops_cached.$gwx30_120
}
function gz$gwx30_121(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_121)return __WXML_GLOBAL__.ops_cached.$gwx30_121
__WXML_GLOBAL__.ops_cached.$gwx30_121=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'order'])
Z([[7],[3,'activityDetail']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'hasSend']]],[[2,'==='],[[6],[[7],[3,'activityDetail']],[3,'state']],[1,2]]])
Z([3,'sendNotice'])
Z([1,true])
Z([3,'small'])
Z([3,'primary'])
Z([3,'onSearch'])
Z([[2,'?:'],[[7],[3,'isFromBuyer']],[1,'请输入团长手机号'],[1,'请输入手机号']])
Z([3,'round'])
Z([[7],[3,'orderTabsActive']])
Z([3,'onTabChange'])
Z([3,'#07c160'])
Z([3,'40'])
Z(z[4])
Z([[7],[3,'orderTabsName']])
Z([[7],[3,'item']])
Z(z[16])
Z([3,'onLoad'])
Z([3,'list'])
Z([3,'100'])
Z(z[4])
Z([[7],[3,'listStyle']])
Z([[2,'&&'],[[7],[3,'showEmptyPage']],[[2,'!'],[[7],[3,'loading']]]])
Z(z[4])
Z([[7],[3,'orderListData']])
Z([[6],[[7],[3,'item']],[3,'orderNo']])
Z([3,'order-item'])
Z([[7],[3,'isFromBuyer']])
Z(z[16])
Z([3,'loading'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_121);return __WXML_GLOBAL__.ops_cached.$gwx30_121
}
function gz$gwx30_122(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_122)return __WXML_GLOBAL__.ops_cached.$gwx30_122
__WXML_GLOBAL__.ops_cached.$gwx30_122=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,2])
})(__WXML_GLOBAL__.ops_cached.$gwx30_122);return __WXML_GLOBAL__.ops_cached.$gwx30_122
}
__WXML_GLOBAL__.ops_set.$gwx30=z;
__WXML_GLOBAL__.ops_init.$gwx30=true;
var nv_require=function(){var nnm={"m_./packages/groupbuying/buyer-trade/components/coupon-cell/index.wxml:toYuan":np_11,"m_./packages/groupbuying/buyer-trade/pay/components/coupon-cell/index.wxml:toYuan":np_27,"p_./packages/groupbuying/@vant/weapp/dist/area/index.wxs":np_0,"p_./packages/groupbuying/@vant/weapp/dist/button/index.wxs":np_1,"p_./packages/groupbuying/@vant/weapp/dist/cell/index.wxs":np_2,"p_./packages/groupbuying/@vant/weapp/dist/col/index.wxs":np_3,"p_./packages/groupbuying/@vant/weapp/dist/field/index.wxs":np_4,"p_./packages/groupbuying/@vant/weapp/dist/picker-column/index.wxs":np_5,"p_./packages/groupbuying/@vant/weapp/dist/picker/index.wxs":np_6,"p_./packages/groupbuying/@vant/weapp/dist/row/index.wxs":np_7,"p_./packages/groupbuying/@vant/weapp/dist/switch/index.wxs":np_8,"p_./packages/groupbuying/activity/list/components/act/computed.wxs":np_9,"p_./packages/groupbuying/activity/list/computed.wxs":np_10,"p_./packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-list/computed.wxs":np_12,"p_./packages/groupbuying/buyer-trade/components/coupon-pick/price.wxs":np_13,"p_./packages/groupbuying/buyer-trade/components/share/computed.wxs":np_14,"p_./packages/groupbuying/buyer-trade/components/sku/computed.wxs":np_15,"p_./packages/groupbuying/buyer-trade/components/template-1/buy-list/computed.wxs":np_16,"p_./packages/groupbuying/buyer-trade/components/template-1/item/computed.wxs":np_17,"p_./packages/groupbuying/buyer-trade/components/template-2/detail/computed.wxs":np_18,"p_./packages/groupbuying/buyer-trade/components/template-2/item/computed.wxs":np_19,"p_./packages/groupbuying/buyer-trade/components/template-2/limit-discount-item/computed.wxs":np_20,"p_./packages/groupbuying/buyer-trade/components/template-2/limit-discount/computed.wxs":np_21,"p_./packages/groupbuying/buyer-trade/components/template-2/next-act/computed.wxs":np_22,"p_./packages/groupbuying/buyer-trade/detail/views/buyer/fetch-num/computed.wxs":np_23,"p_./packages/groupbuying/buyer-trade/detail/views/buyer/pay/computed.wxs":np_24,"p_./packages/groupbuying/buyer-trade/detail/views/header/profit/computed.wxs":np_25,"p_./packages/groupbuying/buyer-trade/detail/views/state/computed.wxs":np_26,"p_./packages/groupbuying/buyer-trade/pay/computed.wxs":np_28,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./packages/groupbuying/@vant/weapp/dist/action-sheet/index.wxml']={};
f_['./packages/groupbuying/@vant/weapp/dist/action-sheet/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/groupbuying/@vant/weapp/dist/action-sheet/index.wxml']['utils']();

f_['./packages/groupbuying/@vant/weapp/dist/area/index.wxml']={};
f_['./packages/groupbuying/@vant/weapp/dist/area/index.wxml']['computed'] =f_['./packages/groupbuying/@vant/weapp/dist/area/index.wxs'] || nv_require("p_./packages/groupbuying/@vant/weapp/dist/area/index.wxs");
f_['./packages/groupbuying/@vant/weapp/dist/area/index.wxml']['computed']();

f_['./packages/groupbuying/@vant/weapp/dist/area/index.wxs'] = nv_require("p_./packages/groupbuying/@vant/weapp/dist/area/index.wxs");
function np_0(){var nv_module={nv_exports:{}};function nv_displayColumns(nv_columns,nv_columnsNum){return(nv_columns.nv_slice(0,+nv_columnsNum))};nv_module.nv_exports = ({nv_displayColumns:nv_displayColumns,});return nv_module.nv_exports;}

f_['./packages/groupbuying/@vant/weapp/dist/button/index.wxml']={};
f_['./packages/groupbuying/@vant/weapp/dist/button/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/groupbuying/@vant/weapp/dist/button/index.wxml']['utils']();
f_['./packages/groupbuying/@vant/weapp/dist/button/index.wxml']['computed'] =f_['./packages/groupbuying/@vant/weapp/dist/button/index.wxs'] || nv_require("p_./packages/groupbuying/@vant/weapp/dist/button/index.wxs");
f_['./packages/groupbuying/@vant/weapp/dist/button/index.wxml']['computed']();

f_['./packages/groupbuying/@vant/weapp/dist/button/index.wxs'] = nv_require("p_./packages/groupbuying/@vant/weapp/dist/button/index.wxs");
function np_1(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();function nv_rootStyle(nv_data){if (!nv_data.nv_color){return(nv_data.nv_customStyle)};var nv_properties = ({nv_color:nv_data.nv_plain ? nv_data.nv_color:'#fff',nv_background:nv_data.nv_plain ? null:nv_data.nv_color,});if (nv_data.nv_color.nv_indexOf('gradient') !== -1){nv_properties.nv_border = 0} else {nv_properties[("nv_"+'border-color')] = nv_data.nv_color};return(nv_style([nv_properties,nv_data.nv_customStyle]))};function nv_loadingColor(nv_data){if (nv_data.nv_plain){return(nv_data.nv_color ? nv_data.nv_color:'#c9c9c9')};if (nv_data.nv_type === 'default'){return('#c9c9c9')};return('#fff')};nv_module.nv_exports = ({nv_rootStyle:nv_rootStyle,nv_loadingColor:nv_loadingColor,});return nv_module.nv_exports;}

f_['./packages/groupbuying/@vant/weapp/dist/cell-group/index.wxml']={};
f_['./packages/groupbuying/@vant/weapp/dist/cell-group/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/groupbuying/@vant/weapp/dist/cell-group/index.wxml']['utils']();

f_['./packages/groupbuying/@vant/weapp/dist/cell/index.wxml']={};
f_['./packages/groupbuying/@vant/weapp/dist/cell/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/groupbuying/@vant/weapp/dist/cell/index.wxml']['utils']();
f_['./packages/groupbuying/@vant/weapp/dist/cell/index.wxml']['computed'] =f_['./packages/groupbuying/@vant/weapp/dist/cell/index.wxs'] || nv_require("p_./packages/groupbuying/@vant/weapp/dist/cell/index.wxs");
f_['./packages/groupbuying/@vant/weapp/dist/cell/index.wxml']['computed']();

f_['./packages/groupbuying/@vant/weapp/dist/cell/index.wxs'] = nv_require("p_./packages/groupbuying/@vant/weapp/dist/cell/index.wxs");
function np_2(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();var nv_addUnit = nv_require("p_./@vant/weapp/dist/wxs/add-unit.wxs")();function nv_titleStyle(nv_data){return(nv_style([({'nv_max-width':nv_addUnit(nv_data.nv_titleWidth),'nv_min-width':nv_addUnit(nv_data.nv_titleWidth),}),nv_data.nv_titleStyle]))};nv_module.nv_exports = ({nv_titleStyle:nv_titleStyle,});return nv_module.nv_exports;}

f_['./packages/groupbuying/@vant/weapp/dist/col/index.wxml']={};
f_['./packages/groupbuying/@vant/weapp/dist/col/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/groupbuying/@vant/weapp/dist/col/index.wxml']['utils']();
f_['./packages/groupbuying/@vant/weapp/dist/col/index.wxml']['computed'] =f_['./packages/groupbuying/@vant/weapp/dist/col/index.wxs'] || nv_require("p_./packages/groupbuying/@vant/weapp/dist/col/index.wxs");
f_['./packages/groupbuying/@vant/weapp/dist/col/index.wxml']['computed']();

f_['./packages/groupbuying/@vant/weapp/dist/col/index.wxs'] = nv_require("p_./packages/groupbuying/@vant/weapp/dist/col/index.wxs");
function np_3(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();var nv_addUnit = nv_require("p_./@vant/weapp/dist/wxs/add-unit.wxs")();function nv_rootStyle(nv_data){if (!nv_data.nv_gutter){return('')};return(nv_style(({'nv_padding-right':nv_addUnit(nv_data.nv_gutter / 2),'nv_padding-left':nv_addUnit(nv_data.nv_gutter / 2),})))};nv_module.nv_exports = ({nv_rootStyle:nv_rootStyle,});return nv_module.nv_exports;}

f_['./packages/groupbuying/@vant/weapp/dist/field/index.wxml']={};
f_['./packages/groupbuying/@vant/weapp/dist/field/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/groupbuying/@vant/weapp/dist/field/index.wxml']['utils']();
f_['./packages/groupbuying/@vant/weapp/dist/field/index.wxml']['computed'] =f_['./packages/groupbuying/@vant/weapp/dist/field/index.wxs'] || nv_require("p_./packages/groupbuying/@vant/weapp/dist/field/index.wxs");
f_['./packages/groupbuying/@vant/weapp/dist/field/index.wxml']['computed']();

f_['./packages/groupbuying/@vant/weapp/dist/field/index.wxs'] = nv_require("p_./packages/groupbuying/@vant/weapp/dist/field/index.wxs");
function np_4(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();var nv_addUnit = nv_require("p_./@vant/weapp/dist/wxs/add-unit.wxs")();function nv_inputStyle(nv_autosize){if (nv_autosize && nv_autosize.nv_constructor === 'Object'){return(nv_style(({'nv_min-height':nv_addUnit(nv_autosize.nv_minHeight),'nv_max-height':nv_addUnit(nv_autosize.nv_maxHeight),})))};return('')};nv_module.nv_exports = ({nv_inputStyle:nv_inputStyle,});return nv_module.nv_exports;}

f_['./packages/groupbuying/@vant/weapp/dist/picker-column/index.wxml']={};
f_['./packages/groupbuying/@vant/weapp/dist/picker-column/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/groupbuying/@vant/weapp/dist/picker-column/index.wxml']['utils']();
f_['./packages/groupbuying/@vant/weapp/dist/picker-column/index.wxml']['computed'] =f_['./packages/groupbuying/@vant/weapp/dist/picker-column/index.wxs'] || nv_require("p_./packages/groupbuying/@vant/weapp/dist/picker-column/index.wxs");
f_['./packages/groupbuying/@vant/weapp/dist/picker-column/index.wxml']['computed']();

f_['./packages/groupbuying/@vant/weapp/dist/picker-column/index.wxs'] = nv_require("p_./packages/groupbuying/@vant/weapp/dist/picker-column/index.wxs");
function np_5(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();var nv_addUnit = nv_require("p_./@vant/weapp/dist/wxs/add-unit.wxs")();function nv_isObj(nv_x){var nv_type = typeof nv_x;return(nv_x !== null && (nv_type === 'object' || nv_type === 'function'))};function nv_optionText(nv_option,nv_valueKey){return(nv_isObj(nv_option) && nv_option[((nt_0=(nv_valueKey),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))] != null ? nv_option[((nt_1=(nv_valueKey),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))]:nv_option)};function nv_rootStyle(nv_data){return(nv_style(({nv_height:nv_addUnit(nv_data.nv_itemHeight * nv_data.nv_visibleItemCount),})))};function nv_wrapperStyle(nv_data){var nv_offset = nv_addUnit(nv_data.nv_offset + nv_data.nv_itemHeight * (nv_data.nv_visibleItemCount - 1) / 2);return(nv_style(({nv_transition:'transform ' + nv_data.nv_duration + 'ms','nv_line-height':nv_addUnit(nv_data.nv_itemHeight),nv_transform:'translate3d(0, ' + nv_offset + ', 0)',})))};nv_module.nv_exports = ({nv_optionText:nv_optionText,nv_rootStyle:nv_rootStyle,nv_wrapperStyle:nv_wrapperStyle,});return nv_module.nv_exports;}

f_['./packages/groupbuying/@vant/weapp/dist/picker/index.wxml']={};
f_['./packages/groupbuying/@vant/weapp/dist/picker/index.wxml']['computed'] =f_['./packages/groupbuying/@vant/weapp/dist/picker/index.wxs'] || nv_require("p_./packages/groupbuying/@vant/weapp/dist/picker/index.wxs");
f_['./packages/groupbuying/@vant/weapp/dist/picker/index.wxml']['computed']();

f_['./packages/groupbuying/@vant/weapp/dist/picker/index.wxs'] = nv_require("p_./packages/groupbuying/@vant/weapp/dist/picker/index.wxs");
function np_6(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();var nv_addUnit = nv_require("p_./@vant/weapp/dist/wxs/add-unit.wxs")();var nv_array = nv_require("p_./@vant/weapp/dist/wxs/array.wxs")();function nv_columnsStyle(nv_data){return(nv_style(({nv_height:nv_addUnit(nv_data.nv_itemHeight * nv_data.nv_visibleItemCount),})))};function nv_maskStyle(nv_data){return(nv_style(({'nv_background-size':'100% ' + nv_addUnit(nv_data.nv_itemHeight * (nv_data.nv_visibleItemCount - 1) / 2),})))};function nv_frameStyle(nv_data){return(nv_style(({nv_height:nv_addUnit(nv_data.nv_itemHeight),})))};function nv_columns(nv_columns){if (!nv_array.nv_isArray(nv_columns)){return([])};if (nv_columns.nv_length && !nv_columns[(0)].nv_values){return([({nv_values:nv_columns,})])};return(nv_columns)};nv_module.nv_exports = ({nv_columnsStyle:nv_columnsStyle,nv_frameStyle:nv_frameStyle,nv_maskStyle:nv_maskStyle,nv_columns:nv_columns,});return nv_module.nv_exports;}

f_['./packages/groupbuying/@vant/weapp/dist/row/index.wxml']={};
f_['./packages/groupbuying/@vant/weapp/dist/row/index.wxml']['computed'] =f_['./packages/groupbuying/@vant/weapp/dist/row/index.wxs'] || nv_require("p_./packages/groupbuying/@vant/weapp/dist/row/index.wxs");
f_['./packages/groupbuying/@vant/weapp/dist/row/index.wxml']['computed']();

f_['./packages/groupbuying/@vant/weapp/dist/row/index.wxs'] = nv_require("p_./packages/groupbuying/@vant/weapp/dist/row/index.wxs");
function np_7(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();var nv_addUnit = nv_require("p_./@vant/weapp/dist/wxs/add-unit.wxs")();function nv_rootStyle(nv_data){if (!nv_data.nv_gutter){return('')};return(nv_style(({'nv_margin-right':nv_addUnit(-nv_data.nv_gutter / 2),'nv_margin-left':nv_addUnit(-nv_data.nv_gutter / 2),})))};nv_module.nv_exports = ({nv_rootStyle:nv_rootStyle,});return nv_module.nv_exports;}

f_['./packages/groupbuying/@vant/weapp/dist/search/index.wxml']={};
f_['./packages/groupbuying/@vant/weapp/dist/search/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/groupbuying/@vant/weapp/dist/search/index.wxml']['utils']();

f_['./packages/groupbuying/@vant/weapp/dist/switch/index.wxml']={};
f_['./packages/groupbuying/@vant/weapp/dist/switch/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/groupbuying/@vant/weapp/dist/switch/index.wxml']['utils']();
f_['./packages/groupbuying/@vant/weapp/dist/switch/index.wxml']['computed'] =f_['./packages/groupbuying/@vant/weapp/dist/switch/index.wxs'] || nv_require("p_./packages/groupbuying/@vant/weapp/dist/switch/index.wxs");
f_['./packages/groupbuying/@vant/weapp/dist/switch/index.wxml']['computed']();

f_['./packages/groupbuying/@vant/weapp/dist/switch/index.wxs'] = nv_require("p_./packages/groupbuying/@vant/weapp/dist/switch/index.wxs");
function np_8(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();var nv_addUnit = nv_require("p_./@vant/weapp/dist/wxs/add-unit.wxs")();function nv_rootStyle(nv_data){var nv_currentColor = nv_data.nv_checked === nv_data.nv_activeValue ? nv_data.nv_activeColor:nv_data.nv_inactiveColor;return(nv_style(({'nv_font-size':nv_addUnit(nv_data.nv_size),'nv_background-color':nv_currentColor,})))};var nv_BLUE = '#1989fa';var nv_GRAY_DARK = '#969799';function nv_loadingColor(nv_data){return(nv_data.nv_checked === nv_data.nv_activeValue ? nv_data.nv_activeColor || nv_BLUE:nv_data.nv_inactiveColor || nv_GRAY_DARK)};nv_module.nv_exports = ({nv_rootStyle:nv_rootStyle,nv_loadingColor:nv_loadingColor,});return nv_module.nv_exports;}

f_['./packages/groupbuying/activity/list/components/act/computed.wxs'] = nv_require("p_./packages/groupbuying/activity/list/components/act/computed.wxs");
function np_9(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({nv_showGroupOrder:function nv_showGroupOrder(nv_detail){return(nv_detail.nv_state > 0)},nv_showShare:function nv_showShare(nv_detail){return(nv_detail.nv_state !== 2)},nv_showVerifyInfo:function nv_showVerifyInfo(nv_detail){return(nv_detail.nv_state === 2 && nv_detail.nv_toTakeOrderNum > 0)},});return nv_module.nv_exports;}

f_['./packages/groupbuying/activity/list/components/act/index.wxml']={};
f_['./packages/groupbuying/activity/list/components/act/index.wxml']['computed'] =f_['./packages/groupbuying/activity/list/components/act/computed.wxs'] || nv_require("p_./packages/groupbuying/activity/list/components/act/computed.wxs");
f_['./packages/groupbuying/activity/list/components/act/index.wxml']['computed']();

f_['./packages/groupbuying/activity/list/computed.wxs'] = nv_require("p_./packages/groupbuying/activity/list/computed.wxs");
function np_10(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({nv_empty:function nv_empty(nv_loading,nv_finished,nv_list){return(!nv_loading && nv_finished && nv_list.nv_length === 0)},nv_emptyText:function nv_emptyText(nv_tabs,nv_active){if (nv_active === 0)return('');;return(nv_tabs[((nt_0=(nv_active),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))].nv_name)},});return nv_module.nv_exports;}

f_['./packages/groupbuying/activity/list/index.wxml']={};
f_['./packages/groupbuying/activity/list/index.wxml']['computed'] =f_['./packages/groupbuying/activity/list/computed.wxs'] || nv_require("p_./packages/groupbuying/activity/list/computed.wxs");
f_['./packages/groupbuying/activity/list/index.wxml']['computed']();

f_['./packages/groupbuying/buyer-trade/components/coupon-cell/index.wxml']={};
f_['./packages/groupbuying/buyer-trade/components/coupon-cell/index.wxml']['toYuan'] =nv_require("m_./packages/groupbuying/buyer-trade/components/coupon-cell/index.wxml:toYuan");
function np_11(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_value){var nv_yuan = nv_value / 100;return(nv_yuan.nv_toFixed(2))});return nv_module.nv_exports;}

f_['./packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-item/index.wxml']={};
f_['./packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-item/index.wxml']['price'] =f_['./packages/groupbuying/buyer-trade/components/coupon-pick/price.wxs'] || nv_require("p_./packages/groupbuying/buyer-trade/components/coupon-pick/price.wxs");
f_['./packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-item/index.wxml']['price']();

f_['./packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-list-item/index.wxml']={};
f_['./packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-list-item/index.wxml']['price'] =f_['./packages/groupbuying/buyer-trade/components/coupon-pick/price.wxs'] || nv_require("p_./packages/groupbuying/buyer-trade/components/coupon-pick/price.wxs");
f_['./packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-list-item/index.wxml']['price']();

f_['./packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-list/computed.wxs'] = nv_require("p_./packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-list/computed.wxs");
function np_12(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({nv_totalValue:function nv_totalValue(nv_couponList){if (nv_couponList === void(0)){nv_couponList = []};var nv_total = nv_couponList.nv_reduce((function (nv_result,nv_next){return(nv_result + nv_next.nv_value)}),0) / 100;return(+nv_total.nv_toFixed(2))},});return nv_module.nv_exports;}

f_['./packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-list/index.wxml']={};
f_['./packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-list/index.wxml']['computed'] =f_['./packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-list/computed.wxs'] || nv_require("p_./packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-list/computed.wxs");
f_['./packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-list/index.wxml']['computed']();

f_['./packages/groupbuying/buyer-trade/components/coupon-pick/price.wxs'] = nv_require("p_./packages/groupbuying/buyer-trade/components/coupon-pick/price.wxs");
function np_13(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({nv_toCent:function nv_toCent(nv_price){return(nv_price * 100)},nv_toYuan:function nv_toYuan(nv_price){return(+(nv_price / 100).nv_toFixed(2))},});return nv_module.nv_exports;}

f_['./packages/groupbuying/buyer-trade/components/share/computed.wxs'] = nv_require("p_./packages/groupbuying/buyer-trade/components/share/computed.wxs");
function np_14(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({nv_itemAlias:function nv_itemAlias(nv_detailVisible,nv_detailInfo){if (nv_detailVisible){return(nv_detailInfo.nv_alias)};return('')},nv_itemId:function nv_itemId(nv_detailVisible,nv_detailInfo){if (nv_detailVisible){return(nv_detailInfo.nv_itemId)};return('')},});return nv_module.nv_exports;}

f_['./packages/groupbuying/buyer-trade/components/share/index.wxml']={};
f_['./packages/groupbuying/buyer-trade/components/share/index.wxml']['computed'] =f_['./packages/groupbuying/buyer-trade/components/share/computed.wxs'] || nv_require("p_./packages/groupbuying/buyer-trade/components/share/computed.wxs");
f_['./packages/groupbuying/buyer-trade/components/share/index.wxml']['computed']();

f_['./packages/groupbuying/buyer-trade/components/sku/computed.wxs'] = nv_require("p_./packages/groupbuying/buyer-trade/components/sku/computed.wxs");
function np_15(){var nv_module={nv_exports:{}};var nv_toYuan = function nv_toYuan(nv_price){return(Number)(nv_price / 100).nv_toFixed(2)};nv_module.nv_exports = ({nv_toYuan:nv_toYuan,});return nv_module.nv_exports;}

f_['./packages/groupbuying/buyer-trade/components/sku/index.wxml']={};
f_['./packages/groupbuying/buyer-trade/components/sku/index.wxml']['computed'] =f_['./packages/groupbuying/buyer-trade/components/sku/computed.wxs'] || nv_require("p_./packages/groupbuying/buyer-trade/components/sku/computed.wxs");
f_['./packages/groupbuying/buyer-trade/components/sku/index.wxml']['computed']();

f_['./packages/groupbuying/buyer-trade/components/template-1/buy-list/computed.wxs'] = nv_require("p_./packages/groupbuying/buyer-trade/components/template-1/buy-list/computed.wxs");
function np_16(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({nv_displayList:function nv_displayList(nv_buyinglist,nv_active,nv_categoryList){if (!nv_categoryList){nv_categoryList = []};var nv_currentCategory = nv_categoryList.nv_length > nv_active ? nv_categoryList[((nt_0=(nv_active),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))]:null;var nv_currentId = nv_currentCategory ? nv_currentCategory.nv_categoryId:-1;if (nv_categoryList.nv_length === 0 || nv_currentId === -1)return(nv_buyinglist);;return(nv_buyinglist.nv_filter((function (nv_one){return(nv_one.nv_categoryIds.nv_indexOf(nv_currentId) > -1)})))},});return nv_module.nv_exports;}

f_['./packages/groupbuying/buyer-trade/components/template-1/buy-list/index.wxml']={};
f_['./packages/groupbuying/buyer-trade/components/template-1/buy-list/index.wxml']['computed'] =f_['./packages/groupbuying/buyer-trade/components/template-1/buy-list/computed.wxs'] || nv_require("p_./packages/groupbuying/buyer-trade/components/template-1/buy-list/computed.wxs");
f_['./packages/groupbuying/buyer-trade/components/template-1/buy-list/index.wxml']['computed']();

f_['./packages/groupbuying/buyer-trade/components/template-1/item/computed.wxs'] = nv_require("p_./packages/groupbuying/buyer-trade/components/template-1/item/computed.wxs");
function np_17(){var nv_module={nv_exports:{}};var nv_toYuan = function nv_toYuan(nv_price){return(Number)(nv_price / 100).nv_toFixed(2)};nv_module.nv_exports = ({nv_toYuan:nv_toYuan,});return nv_module.nv_exports;}

f_['./packages/groupbuying/buyer-trade/components/template-1/item/index.wxml']={};
f_['./packages/groupbuying/buyer-trade/components/template-1/item/index.wxml']['computed'] =f_['./packages/groupbuying/buyer-trade/components/template-1/item/computed.wxs'] || nv_require("p_./packages/groupbuying/buyer-trade/components/template-1/item/computed.wxs");
f_['./packages/groupbuying/buyer-trade/components/template-1/item/index.wxml']['computed']();

f_['./packages/groupbuying/buyer-trade/components/template-2/detail/computed.wxs'] = nv_require("p_./packages/groupbuying/buyer-trade/components/template-2/detail/computed.wxs");
function np_18(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({nv_hasVideo:function nv_hasVideo(nv_detailInfo){return(nv_detailInfo && nv_detailInfo.nv_video && nv_detailInfo.nv_video.nv_videoId)},nv_autoplay:function nv_autoplay(nv_videoState){return(nv_videoState !== 1)},});return nv_module.nv_exports;}

f_['./packages/groupbuying/buyer-trade/components/template-2/detail/index.wxml']={};
f_['./packages/groupbuying/buyer-trade/components/template-2/detail/index.wxml']['computed'] =f_['./packages/groupbuying/buyer-trade/components/template-2/detail/computed.wxs'] || nv_require("p_./packages/groupbuying/buyer-trade/components/template-2/detail/computed.wxs");
f_['./packages/groupbuying/buyer-trade/components/template-2/detail/index.wxml']['computed']();

f_['./packages/groupbuying/buyer-trade/components/template-2/item/computed.wxs'] = nv_require("p_./packages/groupbuying/buyer-trade/components/template-2/item/computed.wxs");
function np_19(){var nv_module={nv_exports:{}};var nv_toYuan = function nv_toYuan(nv_price){return(Number)(nv_price / 100).nv_toFixed(2)};nv_module.nv_exports = ({nv_toYuan:nv_toYuan,});return nv_module.nv_exports;}

f_['./packages/groupbuying/buyer-trade/components/template-2/item/index.wxml']={};
f_['./packages/groupbuying/buyer-trade/components/template-2/item/index.wxml']['computed'] =f_['./packages/groupbuying/buyer-trade/components/template-2/item/computed.wxs'] || nv_require("p_./packages/groupbuying/buyer-trade/components/template-2/item/computed.wxs");
f_['./packages/groupbuying/buyer-trade/components/template-2/item/index.wxml']['computed']();

f_['./packages/groupbuying/buyer-trade/components/template-2/limit-discount-item/computed.wxs'] = nv_require("p_./packages/groupbuying/buyer-trade/components/template-2/limit-discount-item/computed.wxs");
function np_20(){var nv_module={nv_exports:{}};var nv_toYuan = function nv_toYuan(nv_price){return(Number)(nv_price / 100).nv_toFixed(2)};nv_module.nv_exports = ({nv_toYuan:nv_toYuan,});return nv_module.nv_exports;}

f_['./packages/groupbuying/buyer-trade/components/template-2/limit-discount-item/index.wxml']={};
f_['./packages/groupbuying/buyer-trade/components/template-2/limit-discount-item/index.wxml']['computed'] =f_['./packages/groupbuying/buyer-trade/components/template-2/limit-discount-item/computed.wxs'] || nv_require("p_./packages/groupbuying/buyer-trade/components/template-2/limit-discount-item/computed.wxs");
f_['./packages/groupbuying/buyer-trade/components/template-2/limit-discount-item/index.wxml']['computed']();

f_['./packages/groupbuying/buyer-trade/components/template-2/limit-discount/computed.wxs'] = nv_require("p_./packages/groupbuying/buyer-trade/components/template-2/limit-discount/computed.wxs");
function np_21(){var nv_module={nv_exports:{}};function nv_getTime(nv_time){var nv_date = nv_getDate(nv_time).nv_getDate();var nv_hour = nv_getDate(nv_time).nv_getHours();var nv_nowDate = nv_getDate().nv_getDate();if (nv_nowDate === nv_date){var nv_minute = nv_getDate(nv_time).nv_getMinutes();return(nv_handlerTime(nv_hour) + ':' + nv_handlerTime(nv_minute))} else {return(nv_date + '日' + nv_handlerTime(nv_hour) + '点')}};function nv_handlerTime(nv_time){return(nv_time >= 10 ? nv_time:'0' + nv_time)};function nv_getStatus(nv_startTime,nv_endTime){var nv_nowDate = nv_getDate().nv_getTime();if (nv_nowDate < nv_startTime){return('未开始')} else if (nv_nowDate > nv_endTime){return('已结束')} else {return('进行中')}};nv_module.nv_exports = ({nv_getTime:nv_getTime,nv_getStatus:nv_getStatus,});return nv_module.nv_exports;}

f_['./packages/groupbuying/buyer-trade/components/template-2/limit-discount/index.wxml']={};
f_['./packages/groupbuying/buyer-trade/components/template-2/limit-discount/index.wxml']['computed'] =f_['./packages/groupbuying/buyer-trade/components/template-2/limit-discount/computed.wxs'] || nv_require("p_./packages/groupbuying/buyer-trade/components/template-2/limit-discount/computed.wxs");
f_['./packages/groupbuying/buyer-trade/components/template-2/limit-discount/index.wxml']['computed']();

f_['./packages/groupbuying/buyer-trade/components/template-2/next-act/computed.wxs'] = nv_require("p_./packages/groupbuying/buyer-trade/components/template-2/next-act/computed.wxs");
function np_22(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({nv_stateText:function nv_stateText(nv_nextAct){var nv_state = 0;if (nv_nextAct){nv_state = nv_nextAct.nv_state};return(nv_state === 0 ? '即将开团':'正在团购')},nv_totalItems:function nv_totalItems(nv_nextAct){if (nv_nextAct && nv_nextAct.nv_items){return(nv_nextAct.nv_items.nv_length)};return(0)},nv_items:function nv_items(nv_nextAct){if (nv_nextAct && nv_nextAct.nv_items){return(nv_nextAct.nv_items.nv_slice(0,3))};return([])},});return nv_module.nv_exports;}

f_['./packages/groupbuying/buyer-trade/components/template-2/next-act/index.wxml']={};
f_['./packages/groupbuying/buyer-trade/components/template-2/next-act/index.wxml']['computed'] =f_['./packages/groupbuying/buyer-trade/components/template-2/next-act/computed.wxs'] || nv_require("p_./packages/groupbuying/buyer-trade/components/template-2/next-act/computed.wxs");
f_['./packages/groupbuying/buyer-trade/components/template-2/next-act/index.wxml']['computed']();

f_['./packages/groupbuying/buyer-trade/detail/views/buyer/fetch-num/computed.wxs'] = nv_require("p_./packages/groupbuying/buyer-trade/detail/views/buyer/fetch-num/computed.wxs");
function np_23(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({nv_isDisabled:function nv_isDisabled(nv_verifyAt,nv_state,nv_payTime){return(nv_verifyAt !== 0 || nv_state === 99 && nv_payTime)},});return nv_module.nv_exports;}

f_['./packages/groupbuying/buyer-trade/detail/views/buyer/fetch-num/index.wxml']={};
f_['./packages/groupbuying/buyer-trade/detail/views/buyer/fetch-num/index.wxml']['computed'] =f_['./packages/groupbuying/buyer-trade/detail/views/buyer/fetch-num/computed.wxs'] || nv_require("p_./packages/groupbuying/buyer-trade/detail/views/buyer/fetch-num/computed.wxs");
f_['./packages/groupbuying/buyer-trade/detail/views/buyer/fetch-num/index.wxml']['computed']();

f_['./packages/groupbuying/buyer-trade/detail/views/buyer/pay/computed.wxs'] = nv_require("p_./packages/groupbuying/buyer-trade/detail/views/buyer/pay/computed.wxs");
function np_24(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({nv_isShow:function nv_isShow(nv_state,nv_isPay){return(nv_state === 3 && !nv_isPay)},});return nv_module.nv_exports;}

f_['./packages/groupbuying/buyer-trade/detail/views/buyer/pay/index.wxml']={};
f_['./packages/groupbuying/buyer-trade/detail/views/buyer/pay/index.wxml']['computed'] =f_['./packages/groupbuying/buyer-trade/detail/views/buyer/pay/computed.wxs'] || nv_require("p_./packages/groupbuying/buyer-trade/detail/views/buyer/pay/computed.wxs");
f_['./packages/groupbuying/buyer-trade/detail/views/buyer/pay/index.wxml']['computed']();

f_['./packages/groupbuying/buyer-trade/detail/views/header/profit/computed.wxs'] = nv_require("p_./packages/groupbuying/buyer-trade/detail/views/header/profit/computed.wxs");
function np_25(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({nv_showProfit:function nv_showProfit(nv_profit){return(nv_profit > 0)},});return nv_module.nv_exports;}

f_['./packages/groupbuying/buyer-trade/detail/views/header/profit/index.wxml']={};
f_['./packages/groupbuying/buyer-trade/detail/views/header/profit/index.wxml']['computed'] =f_['./packages/groupbuying/buyer-trade/detail/views/header/profit/computed.wxs'] || nv_require("p_./packages/groupbuying/buyer-trade/detail/views/header/profit/computed.wxs");
f_['./packages/groupbuying/buyer-trade/detail/views/header/profit/index.wxml']['computed']();

f_['./packages/groupbuying/buyer-trade/detail/views/state/computed.wxs'] = nv_require("p_./packages/groupbuying/buyer-trade/detail/views/state/computed.wxs");
function np_26(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({nv_bgClassName:function nv_bgClassName(nv_isFinished){if (nv_isFinished)return('state--finished');;return('')},});return nv_module.nv_exports;}

f_['./packages/groupbuying/buyer-trade/detail/views/state/index.wxml']={};
f_['./packages/groupbuying/buyer-trade/detail/views/state/index.wxml']['computed'] =f_['./packages/groupbuying/buyer-trade/detail/views/state/computed.wxs'] || nv_require("p_./packages/groupbuying/buyer-trade/detail/views/state/computed.wxs");
f_['./packages/groupbuying/buyer-trade/detail/views/state/index.wxml']['computed']();

f_['./packages/groupbuying/buyer-trade/pay/components/coupon-cell/index.wxml']={};
f_['./packages/groupbuying/buyer-trade/pay/components/coupon-cell/index.wxml']['toYuan'] =nv_require("m_./packages/groupbuying/buyer-trade/pay/components/coupon-cell/index.wxml:toYuan");
function np_27(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_value){var nv_yuan = nv_value / 100;return(nv_yuan.nv_toFixed(2))});return nv_module.nv_exports;}

f_['./packages/groupbuying/buyer-trade/pay/computed.wxs'] = nv_require("p_./packages/groupbuying/buyer-trade/pay/computed.wxs");
function np_28(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({nv_toYuan:function nv_toYuan(nv_value){if (nv_value === void(0)){nv_value = 0};var nv_yuan = nv_value / 100;return(nv_yuan.nv_toFixed(2))},});return nv_module.nv_exports;}

f_['./packages/groupbuying/buyer-trade/pay/index.wxml']={};
f_['./packages/groupbuying/buyer-trade/pay/index.wxml']['computed'] =f_['./packages/groupbuying/buyer-trade/pay/computed.wxs'] || nv_require("p_./packages/groupbuying/buyer-trade/pay/computed.wxs");
f_['./packages/groupbuying/buyer-trade/pay/index.wxml']['computed']();

var x=['./packages/groupbuying/@vant/weapp/dist/action-sheet/index.wxml','./packages/groupbuying/@vant/weapp/dist/area/index.wxml','./packages/groupbuying/@vant/weapp/dist/button/index.wxml','./packages/groupbuying/@vant/weapp/dist/cell-group/index.wxml','./packages/groupbuying/@vant/weapp/dist/cell/index.wxml','./packages/groupbuying/@vant/weapp/dist/col/index.wxml','./packages/groupbuying/@vant/weapp/dist/field/index.wxml','./textarea.wxml','./input.wxml','./packages/groupbuying/@vant/weapp/dist/field/input.wxml','./packages/groupbuying/@vant/weapp/dist/field/textarea.wxml','./packages/groupbuying/@vant/weapp/dist/picker-column/index.wxml','./packages/groupbuying/@vant/weapp/dist/picker/index.wxml','./toolbar.wxml','./packages/groupbuying/@vant/weapp/dist/picker/toolbar.wxml','./packages/groupbuying/@vant/weapp/dist/row/index.wxml','./packages/groupbuying/@vant/weapp/dist/search/index.wxml','./packages/groupbuying/@vant/weapp/dist/switch/index.wxml','./packages/groupbuying/@y/captain-weapp/dist/packages/rich-text/index.wxml','./packages/groupbuying/activity/detail/index.wxml','./packages/groupbuying/activity/list/components/act/index.wxml','./packages/groupbuying/activity/list/index.wxml','./packages/groupbuying/buyer-order/index.wxml','./packages/groupbuying/buyer-trade/buying/index.wxml','./packages/groupbuying/buyer-trade/components/coupon-cell/index.wxml','./packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-item/index.wxml','./packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-list-item/index.wxml','./packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-list/index.wxml','./packages/groupbuying/buyer-trade/components/coupon-pick/index.wxml','./packages/groupbuying/buyer-trade/components/empty/index.wxml','./packages/groupbuying/buyer-trade/components/float-nav/index.wxml','./packages/groupbuying/buyer-trade/components/number/index.wxml','./packages/groupbuying/buyer-trade/components/orderlist/index.wxml','./packages/groupbuying/buyer-trade/components/share/index.wxml','./packages/groupbuying/buyer-trade/components/sku-wrap/index.wxml','./packages/groupbuying/buyer-trade/components/sku/index.wxml','./packages/groupbuying/buyer-trade/components/stepper/index.wxml','./packages/groupbuying/buyer-trade/components/template-1/buy-list/index.wxml','./packages/groupbuying/buyer-trade/components/template-1/buyer-info/index.wxml','./packages/groupbuying/buyer-trade/components/template-1/cart/index.wxml','./packages/groupbuying/buyer-trade/components/template-1/header-info/index.wxml','./packages/groupbuying/buyer-trade/components/template-1/item/index.wxml','./packages/groupbuying/buyer-trade/components/template-1/main/index.wxml','./packages/groupbuying/buyer-trade/components/template-1/notice-bar/index.wxml','./packages/groupbuying/buyer-trade/components/template-1/pay/index.wxml','./packages/groupbuying/buyer-trade/components/template-1/suspension-button/index.wxml','./packages/groupbuying/buyer-trade/components/template-2/buy-list/index.wxml','./packages/groupbuying/buyer-trade/components/template-2/cart/index.wxml','./packages/groupbuying/buyer-trade/components/template-2/detail-wrap/index.wxml','./packages/groupbuying/buyer-trade/components/template-2/detail/index.wxml','./packages/groupbuying/buyer-trade/components/template-2/header-info/index.wxml','./packages/groupbuying/buyer-trade/components/template-2/item/index.wxml','./packages/groupbuying/buyer-trade/components/template-2/limit-discount-item/index.wxml','./packages/groupbuying/buyer-trade/components/template-2/limit-discount/index.wxml','./packages/groupbuying/buyer-trade/components/template-2/main/index.wxml','./packages/groupbuying/buyer-trade/components/template-2/next-act/index.wxml','./packages/groupbuying/buyer-trade/components/template-2/notice-bar/index.wxml','./packages/groupbuying/buyer-trade/components/template-2/notice/index.wxml','./packages/groupbuying/buyer-trade/components/template-2/pay/index.wxml','./packages/groupbuying/buyer-trade/components/template-2/price/index.wxml','./packages/groupbuying/buyer-trade/components/template-2/roll-order/index.wxml','./packages/groupbuying/buyer-trade/components/template-2/subscribe/index.wxml','./packages/groupbuying/buyer-trade/coupon/components/coupon-cell/index.wxml','./packages/groupbuying/buyer-trade/coupon/components/empty/index.wxml','./packages/groupbuying/buyer-trade/coupon/index.wxml','./packages/groupbuying/buyer-trade/detail/components/cell/index.wxml','./packages/groupbuying/buyer-trade/detail/components/item/index.wxml','./packages/groupbuying/buyer-trade/detail/components/tip/index.wxml','./packages/groupbuying/buyer-trade/detail/components/zan-pay-wrapper/index.wxml','./packages/groupbuying/buyer-trade/detail/custom-tpl.wxml','./packages/groupbuying/buyer-trade/detail/index.wxml','./custom-tpl.wxml','./packages/groupbuying/buyer-trade/detail/views/buyer/buyer-msg/index.wxml','./packages/groupbuying/buyer-trade/detail/views/buyer/fetch-num/index.wxml','./packages/groupbuying/buyer-trade/detail/views/buyer/header-info/index.wxml','./packages/groupbuying/buyer-trade/detail/views/buyer/pay/index.wxml','./packages/groupbuying/buyer-trade/detail/views/header/buyer-info/index.wxml','./packages/groupbuying/buyer-trade/detail/views/header/confirm/index.wxml','./packages/groupbuying/buyer-trade/detail/views/header/fetch-num/index.wxml','./packages/groupbuying/buyer-trade/detail/views/header/profit/index.wxml','./packages/groupbuying/buyer-trade/detail/views/item-list/index.wxml','./packages/groupbuying/buyer-trade/detail/views/order-no/index.wxml','./packages/groupbuying/buyer-trade/detail/views/state/index.wxml','./packages/groupbuying/buyer-trade/pay/components/coupon-cell/index.wxml','./packages/groupbuying/buyer-trade/pay/components/item/index.wxml','./packages/groupbuying/buyer-trade/pay/index.wxml','./packages/groupbuying/common/components/loadmore/index.wxml','./packages/groupbuying/common/components/theme-view/index.wxml','./packages/groupbuying/components/display-item/index.wxml','./packages/groupbuying/components/goods-item/index.wxml','./packages/groupbuying/components/nav/index.wxml','./packages/groupbuying/components/notice-bar/index.wxml','./packages/groupbuying/components/notice/index.wxml','./packages/groupbuying/components/order-item/index.wxml','./packages/groupbuying/components/pay/cashier/index.wxml','./packages/groupbuying/components/share/index.wxml','./packages/groupbuying/components/suspension-button/index.wxml','./packages/groupbuying/components/tabbar-item/index.wxml','./packages/groupbuying/components/tabbar/index.wxml','./packages/groupbuying/components/vm-button/index.wxml','./packages/groupbuying/components/vm-stepper/index.wxml','./packages/groupbuying/header-order/index.wxml','./packages/groupbuying/header-recruit/chain/index.wxml','./packages/groupbuying/header-recruit/home/index.wxml','./packages/groupbuying/header-recruit/join-fee/index.wxml','../../components/pay/cashier/index.wxml','./packages/groupbuying/header-recruit/message/index.wxml','./packages/groupbuying/header-recruit/result/index.wxml','./packages/groupbuying/location/components/header-item/index.wxml','./packages/groupbuying/location/index.wxml','./packages/groupbuying/my-profit/common/empty/index.wxml','./packages/groupbuying/my-profit/home/index.wxml','./packages/groupbuying/my-profit/verify-list/index.wxml','./packages/groupbuying/my-profit/verify/index.wxml','./packages/groupbuying/my-profit/withdraw/account-choose/index.wxml','./packages/groupbuying/my-profit/withdraw/account-set/index.wxml','./packages/groupbuying/my-profit/withdraw/income-detail/components/income-item.wxml','./packages/groupbuying/my-profit/withdraw/income-detail/index.wxml','./components/income-item.wxml','../../common/empty/index.wxml','./packages/groupbuying/my-profit/withdraw/withdraw-assets/index.wxml','./packages/groupbuying/my-profit/withdraw/withdraw-center/index.wxml','./packages/groupbuying/my-profit/withdraw/withdraw-record/components/withdraw-item.wxml','./packages/groupbuying/my-profit/withdraw/withdraw-record/index.wxml','./components/withdraw-item.wxml','./packages/groupbuying/orderlist/components/empty/index.wxml','./packages/groupbuying/orderlist/components/goods/index.wxml','./packages/groupbuying/orderlist/components/order-item/index.wxml','./packages/groupbuying/orderlist/index.wxml','./packages/groupbuying/statistics/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx30_1()
var oB=_mz(z,'b',['bind:close',0,'closeOnClickOverlay',1,'customClass',1,'overlay',2,'position',3,'round',4,'safeAreaInsetBottom',5,'show',6,'zIndex',7],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,9,e,s,gg)){xC.wxVkey=1
var hG=_mz(z,'a',['bind:click',10,'customClass',1,'name',2],[],e,s,gg)
_(xC,hG)
}
var oD=_v()
_(oB,oD)
if(_oz(z,13,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(oB,fE)
if(_oz(z,14,e,s,gg)){fE.wxVkey=1
var oH=_v()
_(fE,oH)
var cI=function(lK,oJ,aL,gg){
var eN=_mz(z,'button',['appParameter',17,'bindcontact',1,'binderror',2,'bindgetphonenumber',3,'bindgetuserinfo',4,'bindlaunchapp',5,'bindopensetting',6,'bindtap',7,'class',8,'data-index',9,'hoverClass',10,'lang',11,'openType',12,'sendMessageImg',13,'sendMessagePath',14,'sendMessageTitle',15,'sessionFrom',16,'showMessageCard',17,'style',18],[],lK,oJ,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,36,lK,oJ,gg)){bO.wxVkey=1
var oP=_v()
_(bO,oP)
if(_oz(z,37,lK,oJ,gg)){oP.wxVkey=1
}
oP.wxXCkey=1
}
else{bO.wxVkey=2
var xQ=_mz(z,'c',['customClass',39,'size',1],[],lK,oJ,gg)
_(bO,xQ)
}
bO.wxXCkey=1
bO.wxXCkey=3
_(aL,eN)
return aL
}
oH.wxXCkey=4
_2z(z,15,cI,e,s,gg,oH,'item','index','index')
}
var oR=_n('slot')
_(oB,oR)
var cF=_v()
_(oB,cF)
if(_oz(z,41,e,s,gg)){cF.wxVkey=1
}
xC.wxXCkey=1
xC.wxXCkey=3
oD.wxXCkey=1
fE.wxXCkey=1
fE.wxXCkey=3
cF.wxXCkey=1
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx30_2()
var cT=_mz(z,'a',['activeClass',0,'bind:cancel',1,'bind:change',1,'bind:confirm',2,'cancelButtonText',3,'class',4,'columnClass',5,'columns',6,'confirmButtonText',7,'itemHeight',8,'loading',9,'showToolbar',10,'title',11,'toolbarClass',12,'valueKey',13,'visibleItemCount',14],[],e,s,gg)
_(r,cT)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx30_3()
var oV=_mz(z,'button',['appParameter',0,'ariaLabel',1,'bindagreeprivacyauthorization',1,'bindchooseavatar',2,'bindcontact',3,'binderror',4,'bindgetphonenumber',5,'bindgetrealtimephonenumber',6,'bindgetuserinfo',7,'bindlaunchapp',8,'bindopensetting',9,'bindtap',10,'businessId',11,'class',12,'data-detail',13,'formType',14,'hoverClass',15,'id',16,'lang',17,'openType',18,'sendMessageImg',19,'sendMessagePath',20,'sendMessageTitle',21,'sessionFrom',22,'showMessageCard',23,'style',24],[],e,s,gg)
var cW=_v()
_(oV,cW)
if(_oz(z,26,e,s,gg)){cW.wxVkey=1
var lY=_mz(z,'b',['color',27,'customClass',1,'size',2,'type',3],[],e,s,gg)
_(cW,lY)
var oX=_v()
_(cW,oX)
if(_oz(z,31,e,s,gg)){oX.wxVkey=1
}
oX.wxXCkey=1
}
else{cW.wxVkey=2
var aZ=_v()
_(cW,aZ)
if(_oz(z,33,e,s,gg)){aZ.wxVkey=1
var t1=_mz(z,'a',['class',34,'classPrefix',1,'customStyle',2,'name',3,'size',4],[],e,s,gg)
_(aZ,t1)
}
var e2=_n('slot')
_(cW,e2)
aZ.wxXCkey=1
aZ.wxXCkey=3
}
cW.wxXCkey=1
cW.wxXCkey=3
cW.wxXCkey=3
_(r,oV)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx30_4()
var o4=_v()
_(r,o4)
if(_oz(z,0,e,s,gg)){o4.wxVkey=1
}
var x5=_n('slot')
_(r,x5)
o4.wxXCkey=1
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx30_5()
var f7=_mz(z,'view',['bind:tap',0,'class',1,'hoverClass',1,'hoverStayTime',2,'style',3],[],e,s,gg)
var c8=_v()
_(f7,c8)
if(_oz(z,5,e,s,gg)){c8.wxVkey=1
var o0=_mz(z,'a',['class',6,'customClass',1,'name',2],[],e,s,gg)
_(c8,o0)
}
else{c8.wxVkey=2
var cAB=_n('slot')
_rz(z,cAB,'name',10,e,s,gg)
_(c8,cAB)
}
var oBB=_mz(z,'view',['class',11,'style',1],[],e,s,gg)
var lCB=_v()
_(oBB,lCB)
if(_oz(z,13,e,s,gg)){lCB.wxVkey=1
}
else{lCB.wxVkey=2
var tEB=_n('slot')
_rz(z,tEB,'name',15,e,s,gg)
_(lCB,tEB)
}
var aDB=_v()
_(oBB,aDB)
if(_oz(z,16,e,s,gg)){aDB.wxVkey=1
var eFB=_n('view')
_rz(z,eFB,'class',17,e,s,gg)
var bGB=_v()
_(eFB,bGB)
if(_oz(z,18,e,s,gg)){bGB.wxVkey=1
var oHB=_n('slot')
_rz(z,oHB,'name',19,e,s,gg)
_(bGB,oHB)
}
else if(_oz(z,20,e,s,gg)){bGB.wxVkey=2
}
bGB.wxXCkey=1
_(aDB,eFB)
}
lCB.wxXCkey=1
aDB.wxXCkey=1
_(f7,oBB)
var xIB=_n('view')
_rz(z,xIB,'class',21,e,s,gg)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,22,e,s,gg)){oJB.wxVkey=1
}
else{oJB.wxVkey=2
var fKB=_n('slot')
_(oJB,fKB)
}
oJB.wxXCkey=1
_(f7,xIB)
var h9=_v()
_(f7,h9)
if(_oz(z,24,e,s,gg)){h9.wxVkey=1
var cLB=_mz(z,'a',['class',25,'customClass',1,'name',2],[],e,s,gg)
_(h9,cLB)
}
else{h9.wxVkey=2
var hMB=_n('slot')
_rz(z,hMB,'name',29,e,s,gg)
_(h9,hMB)
}
var oNB=_n('slot')
_rz(z,oNB,'name',30,e,s,gg)
_(f7,oNB)
c8.wxXCkey=1
c8.wxXCkey=3
h9.wxXCkey=1
h9.wxXCkey=3
_(r,f7)
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx30_6()
var oPB=_n('slot')
_(r,oPB)
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx30_7()
var aRB=_mz(z,'van-cell',['arrowDirection',0,'border',1,'center',1,'clickable',2,'customClass',3,'customStyle',4,'icon',5,'isLink',6,'required',7,'size',8,'titleStyle',9,'titleWidth',10],[],e,s,gg)
var oVB=_mz(z,'slot',['name',12,'slot',1],[],e,s,gg)
_(aRB,oVB)
var tSB=_v()
_(aRB,tSB)
if(_oz(z,14,e,s,gg)){tSB.wxVkey=1
}
else{tSB.wxVkey=2
var xWB=_mz(z,'slot',['name',16,'slot',1],[],e,s,gg)
_(tSB,xWB)
}
var oXB=_n('view')
_rz(z,oXB,'class',18,e,s,gg)
var h1B=_mz(z,'view',['bindtap',19,'class',1],[],e,s,gg)
var o2B=_n('slot')
_rz(z,o2B,'name',21,e,s,gg)
_(h1B,o2B)
_(oXB,h1B)
var fYB=_v()
_(oXB,fYB)
if(_oz(z,22,e,s,gg)){fYB.wxVkey=1
var c3B=e_[x[6]].j
_ic(x[7],e_,x[6],e,s,fYB,gg);
c3B.pop()
}
else{fYB.wxVkey=2
var o4B=e_[x[6]].j
_ic(x[8],e_,x[6],e,s,fYB,gg);
o4B.pop()
}
var cZB=_v()
_(oXB,cZB)
if(_oz(z,24,e,s,gg)){cZB.wxVkey=1
var l5B=_mz(z,'van-icon',['catch:touchstart',25,'class',1,'name',2],[],e,s,gg)
_(cZB,l5B)
}
var a6B=_mz(z,'view',['bind:tap',28,'class',1],[],e,s,gg)
var t7B=_v()
_(a6B,t7B)
if(_oz(z,30,e,s,gg)){t7B.wxVkey=1
var e8B=_mz(z,'van-icon',['class',31,'customClass',1,'name',2],[],e,s,gg)
_(t7B,e8B)
}
var b9B=_n('slot')
_rz(z,b9B,'name',34,e,s,gg)
_(a6B,b9B)
var o0B=_n('slot')
_rz(z,o0B,'name',35,e,s,gg)
_(a6B,o0B)
t7B.wxXCkey=1
t7B.wxXCkey=3
_(oXB,a6B)
var xAC=_n('slot')
_rz(z,xAC,'name',36,e,s,gg)
_(oXB,xAC)
fYB.wxXCkey=1
cZB.wxXCkey=1
cZB.wxXCkey=3
_(aRB,oXB)
var eTB=_v()
_(aRB,eTB)
if(_oz(z,37,e,s,gg)){eTB.wxVkey=1
}
var bUB=_v()
_(aRB,bUB)
if(_oz(z,38,e,s,gg)){bUB.wxVkey=1
}
tSB.wxXCkey=1
eTB.wxXCkey=1
bUB.wxXCkey=1
_(r,aRB)
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx30_8()
return r
}
e_[x[9]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx30_9()
return r
}
e_[x[10]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx30_10()
return r
}
e_[x[11]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx30_11()
var oFC=_n('view')
_rz(z,oFC,'class',0,e,s,gg)
var cGC=_v()
_(oFC,cGC)
if(_oz(z,1,e,s,gg)){cGC.wxVkey=1
var aJC=e_[x[12]].j
_ic(x[13],e_,x[12],e,s,cGC,gg);
aJC.pop()
}
var oHC=_v()
_(oFC,oHC)
if(_oz(z,2,e,s,gg)){oHC.wxVkey=1
var tKC=_n('loading')
_rz(z,tKC,'color',3,e,s,gg)
_(oHC,tKC)
}
var eLC=_mz(z,'view',['catch:touchmove',4,'class',1,'style',2],[],e,s,gg)
var bMC=_v()
_(eLC,bMC)
var oNC=function(oPC,xOC,fQC,gg){
var hSC=_mz(z,'picker-column',['activeClass',9,'bind:change',1,'class',2,'customClass',3,'data-index',4,'defaultIndex',5,'initialOptions',6,'itemHeight',7,'valueKey',8,'visibleItemCount',9],[],oPC,xOC,gg)
_(fQC,hSC)
return fQC
}
bMC.wxXCkey=4
_2z(z,7,oNC,e,s,gg,bMC,'item','index','index')
_(oFC,eLC)
var lIC=_v()
_(oFC,lIC)
if(_oz(z,19,e,s,gg)){lIC.wxVkey=1
var oTC=e_[x[12]].j
_ic(x[13],e_,x[12],e,s,lIC,gg);
oTC.pop()
}
cGC.wxXCkey=1
oHC.wxXCkey=1
oHC.wxXCkey=3
lIC.wxXCkey=1
_(r,oFC)
return r
}
e_[x[12]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx30_12()
var oVC=_v()
_(r,oVC)
if(_oz(z,0,e,s,gg)){oVC.wxVkey=1
var lWC=_v()
_(oVC,lWC)
if(_oz(z,1,e,s,gg)){lWC.wxVkey=1
}
lWC.wxXCkey=1
}
oVC.wxXCkey=1
return r
}
e_[x[14]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx30_13()
var tYC=_n('slot')
_(r,tYC)
return r
}
e_[x[15]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx30_14()
var b1C=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var x3C=_n('view')
_rz(z,x3C,'class',2,e,s,gg)
var o4C=_v()
_(x3C,o4C)
if(_oz(z,3,e,s,gg)){o4C.wxVkey=1
}
else{o4C.wxVkey=2
var f5C=_n('slot')
_rz(z,f5C,'name',5,e,s,gg)
_(o4C,f5C)
}
var c6C=_mz(z,'a',['bind:blur',6,'bind:change',1,'bind:clear',2,'bind:click-input',3,'bind:confirm',4,'bind:focus',5,'border',6,'class',7,'clearIcon',8,'clearTrigger',9,'clearable',10,'confirmType',11,'cursorSpacing',12,'customStyle',13,'disabled',14,'error',15,'focus',16,'inputAlign',17,'inputClass',18,'leftIcon',19,'maxlength',20,'placeholder',21,'placeholderStyle',22,'readonly',23,'rightIcon',24,'type',25,'value',26],[],e,s,gg)
var h7C=_v()
_(c6C,h7C)
if(_oz(z,33,e,s,gg)){h7C.wxVkey=1
var c9C=_mz(z,'slot',['name',34,'slot',1],[],e,s,gg)
_(h7C,c9C)
}
var o8C=_v()
_(c6C,o8C)
if(_oz(z,36,e,s,gg)){o8C.wxVkey=1
var o0C=_mz(z,'slot',['name',37,'slot',1],[],e,s,gg)
_(o8C,o0C)
}
h7C.wxXCkey=1
o8C.wxXCkey=1
_(x3C,c6C)
o4C.wxXCkey=1
_(b1C,x3C)
var o2C=_v()
_(b1C,o2C)
if(_oz(z,39,e,s,gg)){o2C.wxVkey=1
var lAD=_mz(z,'view',['class',40,'hoverClass',1,'hoverStayTime',2],[],e,s,gg)
var aBD=_v()
_(lAD,aBD)
if(_oz(z,43,e,s,gg)){aBD.wxVkey=1
var tCD=_n('slot')
_rz(z,tCD,'name',44,e,s,gg)
_(aBD,tCD)
}
else{aBD.wxVkey=2
}
aBD.wxXCkey=1
_(o2C,lAD)
}
o2C.wxXCkey=1
_(r,b1C)
return r
}
e_[x[16]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx30_15()
var bED=_mz(z,'view',['bind:tap',0,'class',1,'style',1],[],e,s,gg)
var oFD=_v()
_(bED,oFD)
if(_oz(z,3,e,s,gg)){oFD.wxVkey=1
var xGD=_mz(z,'a',['color',4,'customClass',1],[],e,s,gg)
_(oFD,xGD)
}
oFD.wxXCkey=1
oFD.wxXCkey=3
_(r,bED)
return r
}
e_[x[17]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[18]]={}
var m15=function(e,s,r,gg){
var z=gz$gwx30_16()
return r
}
e_[x[18]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[19]]={}
var m16=function(e,s,r,gg){
var z=gz$gwx30_17()
var cJD=_n('a')
_rz(z,cJD,'class',0,e,s,gg)
var hKD=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var aPD=_n('b')
_rz(z,aPD,'noticeText',3,e,s,gg)
_(hKD,aPD)
var oLD=_v()
_(hKD,oLD)
if(_oz(z,4,e,s,gg)){oLD.wxVkey=1
var tQD=_n('d')
_rz(z,tQD,'bindaction',5,e,s,gg)
_(oLD,tQD)
}
var eRD=_n('view')
_rz(z,eRD,'class',6,e,s,gg)
var bSD=_v()
_(eRD,bSD)
if(_oz(z,7,e,s,gg)){bSD.wxVkey=1
}
var oTD=_v()
_(eRD,oTD)
var xUD=function(fWD,oVD,cXD,gg){
var oZD=_mz(z,'c',['bindimgAction',11,'bindswitch',1,'goodsId',2,'hideHairline',3,'joined',4,'payPrice',5,'pictures',6,'profit',7,'saleNum',8,'showSwitch',9,'stockNum',10,'title',11],[],fWD,oVD,gg)
_(cXD,oZD)
return cXD
}
oTD.wxXCkey=4
_2z(z,9,xUD,e,s,gg,oTD,'goods','index','index')
bSD.wxXCkey=1
_(hKD,eRD)
var cMD=_v()
_(hKD,cMD)
if(_oz(z,23,e,s,gg)){cMD.wxVkey=1
}
var oND=_v()
_(hKD,oND)
if(_oz(z,24,e,s,gg)){oND.wxVkey=1
var c1D=_n('view')
_rz(z,c1D,'class',25,e,s,gg)
var o2D=_v()
_(c1D,o2D)
if(_oz(z,26,e,s,gg)){o2D.wxVkey=1
}
var l3D=_v()
_(c1D,l3D)
var a4D=function(e6D,t5D,b7D,gg){
var x9D=_mz(z,'c',['bindimgAction',30,'goodsId',1,'hideHairline',2,'payPrice',3,'pictures',4,'profit',5,'saleNum',6,'showSwitch',7,'stockNum',8,'title',9],[],e6D,t5D,gg)
_(b7D,x9D)
return b7D
}
l3D.wxXCkey=4
_2z(z,28,a4D,e,s,gg,l3D,'goods','index','index')
o2D.wxXCkey=1
_(oND,c1D)
}
var lOD=_v()
_(hKD,lOD)
if(_oz(z,40,e,s,gg)){lOD.wxVkey=1
}
var o0D=_mz(z,'e',['class',41,'customStyle',1,'name',2],[],e,s,gg)
_(hKD,o0D)
var fAE=_n('f')
_rz(z,fAE,'id',44,e,s,gg)
_(hKD,fAE)
var cBE=_n('g')
_rz(z,cBE,'id',45,e,s,gg)
_(hKD,cBE)
oLD.wxXCkey=1
oLD.wxXCkey=3
cMD.wxXCkey=1
oND.wxXCkey=1
oND.wxXCkey=3
lOD.wxXCkey=1
_(cJD,hKD)
_(r,cJD)
return r
}
e_[x[19]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[20]]={}
var m17=function(e,s,r,gg){
var z=gz$gwx30_18()
var oDE=_v()
_(r,oDE)
if(_oz(z,0,e,s,gg)){oDE.wxVkey=1
var cEE=_mz(z,'view',['catchtap',1,'class',1],[],e,s,gg)
var oFE=_v()
_(cEE,oFE)
if(_oz(z,3,e,s,gg)){oFE.wxVkey=1
var lGE=_v()
_(oFE,lGE)
if(_oz(z,4,e,s,gg)){lGE.wxVkey=1
}
lGE.wxXCkey=1
}
var aHE=_mz(z,'a',['customClass',5,'name',1],[],e,s,gg)
_(cEE,aHE)
var tIE=_n('view')
_rz(z,tIE,'class',7,e,s,gg)
var eJE=_v()
_(tIE,eJE)
if(_oz(z,8,e,s,gg)){eJE.wxVkey=1
var xME=_mz(z,'b',['catchtap',9,'customClass',1,'plain',2,'round',3,'size',4,'type',5],[],e,s,gg)
_(eJE,xME)
}
var bKE=_v()
_(tIE,bKE)
if(_oz(z,15,e,s,gg)){bKE.wxVkey=1
var oNE=_mz(z,'b',['catchtap',16,'customClass',1,'plain',2,'round',3,'size',4,'type',5],[],e,s,gg)
_(bKE,oNE)
}
var oLE=_v()
_(tIE,oLE)
if(_oz(z,22,e,s,gg)){oLE.wxVkey=1
var fOE=_mz(z,'view',['catchtap',23,'class',1],[],e,s,gg)
var cPE=_mz(z,'a',['customClass',25,'name',1],[],e,s,gg)
_(fOE,cPE)
_(oLE,fOE)
}
eJE.wxXCkey=1
eJE.wxXCkey=3
bKE.wxXCkey=1
bKE.wxXCkey=3
oLE.wxXCkey=1
oLE.wxXCkey=3
_(cEE,tIE)
oFE.wxXCkey=1
_(oDE,cEE)
}
oDE.wxXCkey=1
oDE.wxXCkey=3
return r
}
e_[x[20]]={f:m17,j:[],i:[],ti:[],ic:[]}
d_[x[21]]={}
var m18=function(e,s,r,gg){
var z=gz$gwx30_19()
var oRE=_n('view')
_rz(z,oRE,'class',0,e,s,gg)
var oTE=_mz(z,'d',['active',1,'bind:change',1,'color',2,'lineWidth',3,'sticky',4],[],e,s,gg)
var lUE=_v()
_(oTE,lUE)
var aVE=function(eXE,tWE,bYE,gg){
var x1E=_n('e')
_rz(z,x1E,'title',8,eXE,tWE,gg)
_(bYE,x1E)
return bYE
}
lUE.wxXCkey=4
_2z(z,6,aVE,e,s,gg,lUE,'item','index','{{ item.state }}')
_(oRE,oTE)
var cSE=_v()
_(oRE,cSE)
if(_oz(z,9,e,s,gg)){cSE.wxVkey=1
}
else{cSE.wxVkey=2
var o2E=_mz(z,'scroll-view',['bindscrolltolower',11,'scrollY',1,'style',2],[],e,s,gg)
var f3E=_v()
_(o2E,f3E)
if(_oz(z,14,e,s,gg)){f3E.wxVkey=1
}
else{f3E.wxVkey=2
var c4E=_v()
_(f3E,c4E)
var h5E=function(c7E,o6E,o8E,gg){
var a0E=_mz(z,'a',['bind:share',18,'detail',1,'isSmallScreen',2],[],c7E,o6E,gg)
_(o8E,a0E)
return o8E
}
c4E.wxXCkey=4
_2z(z,16,h5E,e,s,gg,c4E,'item','index','{{ item.id }}')
}
var tAF=_n('f')
_rz(z,tAF,'type',21,e,s,gg)
_(o2E,tAF)
f3E.wxXCkey=1
f3E.wxXCkey=3
_(cSE,o2E)
}
cSE.wxXCkey=1
cSE.wxXCkey=3
_(r,oRE)
var eBF=_mz(z,'c',['activityId',22,'alias',1,'bind:close',2,'headerBuyerId',3,'show',4],[],e,s,gg)
_(r,eBF)
var bCF=_n('b')
_rz(z,bCF,'active',27,e,s,gg)
_(r,bCF)
var oDF=_n('g')
_rz(z,oDF,'id',28,e,s,gg)
_(r,oDF)
var xEF=_n('h')
_rz(z,xEF,'noAutoAuth',29,e,s,gg)
_(r,xEF)
return r
}
e_[x[21]]={f:m18,j:[],i:[],ti:[],ic:[]}
d_[x[22]]={}
var m19=function(e,s,r,gg){
var z=gz$gwx30_20()
var fGF=_mz(z,'a',['isFromBuyer',0,'listStyle',1],[],e,s,gg)
_(r,fGF)
var cHF=_n('b')
_rz(z,cHF,'id',2,e,s,gg)
_(r,cHF)
var hIF=_n('c')
_rz(z,hIF,'id',3,e,s,gg)
_(r,hIF)
var oJF=_n('d')
_rz(z,oJF,'noAutoAuth',4,e,s,gg)
_(r,oJF)
return r
}
e_[x[22]]={f:m19,j:[],i:[],ti:[],ic:[]}
d_[x[23]]={}
var m20=function(e,s,r,gg){
var z=gz$gwx30_21()
var oLF=_mz(z,'a',['class',0,'fixedBottom',1],[],e,s,gg)
var lMF=_v()
_(oLF,lMF)
if(_oz(z,2,e,s,gg)){lMF.wxVkey=1
var aNF=_n('view')
_rz(z,aNF,'class',3,e,s,gg)
var tOF=_v()
_(aNF,tOF)
if(_oz(z,4,e,s,gg)){tOF.wxVkey=1
var ePF=_n('d')
_rz(z,ePF,'bind:trade',5,e,s,gg)
_(tOF,ePF)
}
else{tOF.wxVkey=2
var bQF=_n('e')
_rz(z,bQF,'bind:trade',7,e,s,gg)
_(tOF,bQF)
}
tOF.wxXCkey=1
tOF.wxXCkey=3
tOF.wxXCkey=3
_(lMF,aNF)
}
var oRF=_n('b')
_(oLF,oRF)
var xSF=_mz(z,'g',['id',8,'zIndex',1],[],e,s,gg)
_(oLF,xSF)
var oTF=_n('h')
_rz(z,oTF,'id',10,e,s,gg)
_(oLF,oTF)
var fUF=_n('c')
_(oLF,fUF)
var cVF=_n('f')
_rz(z,cVF,'source',11,e,s,gg)
_(oLF,cVF)
lMF.wxXCkey=1
lMF.wxXCkey=3
_(r,oLF)
return r
}
e_[x[23]]={f:m20,j:[],i:[],ti:[],ic:[]}
d_[x[24]]={}
var m21=function(e,s,r,gg){
var z=gz$gwx30_22()
var oXF=_mz(z,'a',['bind:click',0,'center',1,'isLink',1,'title',2,'titleWidth',3],[],e,s,gg)
_(r,oXF)
return r
}
e_[x[24]]={f:m21,j:[],i:[],ti:[],ic:[]}
d_[x[25]]={}
var m22=function(e,s,r,gg){
var z=gz$gwx30_23()
return r
}
e_[x[25]]={f:m22,j:[],i:[],ti:[],ic:[]}
d_[x[26]]={}
var m23=function(e,s,r,gg){
var z=gz$gwx30_24()
var l1F=_mz(z,'a',['catchtap',0,'customClass',1,'round',1,'size',2,'type',3],[],e,s,gg)
_(r,l1F)
return r
}
e_[x[26]]={f:m23,j:[],i:[],ti:[],ic:[]}
d_[x[27]]={}
var m24=function(e,s,r,gg){
var z=gz$gwx30_25()
var t3F=_mz(z,'b',['bind:click-overlay',0,'position',1,'show',1,'zIndex',2],[],e,s,gg)
var e4F=_n('view')
_rz(z,e4F,'class',4,e,s,gg)
var b5F=_v()
_(e4F,b5F)
var o6F=function(o8F,x7F,f9F,gg){
var hAG=_n('a')
_rz(z,hAG,'item',7,o8F,x7F,gg)
_(f9F,hAG)
return f9F
}
b5F.wxXCkey=4
_2z(z,5,o6F,e,s,gg,b5F,'item','index','{{ item.id }}')
var oBG=_mz(z,'c',['catchtap',8,'customClass',1,'round',2,'size',3,'type',4],[],e,s,gg)
_(e4F,oBG)
_(t3F,e4F)
_(r,t3F)
return r
}
e_[x[27]]={f:m24,j:[],i:[],ti:[],ic:[]}
d_[x[28]]={}
var m25=function(e,s,r,gg){
var z=gz$gwx30_26()
var oDG=_v()
_(r,oDG)
if(_oz(z,0,e,s,gg)){oDG.wxVkey=1
var lEG=_mz(z,'view',['catchtap',1,'class',1],[],e,s,gg)
var aFG=_v()
_(lEG,aFG)
var tGG=function(bIG,eHG,oJG,gg){
var oLG=_mz(z,'a',['disabled',4,'item',1],[],bIG,eHG,gg)
_(oJG,oLG)
return oJG
}
aFG.wxXCkey=4
_2z(z,3,tGG,e,s,gg,aFG,'item','index','')
var fMG=_mz(z,'b',['customClass',6,'name',1],[],e,s,gg)
_(lEG,fMG)
_(oDG,lEG)
}
oDG.wxXCkey=1
oDG.wxXCkey=3
return r
}
e_[x[28]]={f:m25,j:[],i:[],ti:[],ic:[]}
d_[x[29]]={}
var m26=function(e,s,r,gg){
var z=gz$gwx30_27()
var hOG=_v()
_(r,hOG)
if(_oz(z,0,e,s,gg)){hOG.wxVkey=1
}
hOG.wxXCkey=1
return r
}
e_[x[29]]={f:m26,j:[],i:[],ti:[],ic:[]}
d_[x[30]]={}
var m27=function(e,s,r,gg){
var z=gz$gwx30_28()
var cQG=_v()
_(r,cQG)
if(_oz(z,0,e,s,gg)){cQG.wxVkey=1
var oRG=_n('view')
_rz(z,oRG,'class',1,e,s,gg)
var aTG=_v()
_(oRG,aTG)
var tUG=function(bWG,eVG,oXG,gg){
var oZG=_mz(z,'view',['catchtap',4,'class',1,'data-name',2],[],bWG,eVG,gg)
var c2G=_mz(z,'a',['name',7,'size',1],[],bWG,eVG,gg)
_(oZG,c2G)
var f1G=_v()
_(oZG,f1G)
if(_oz(z,9,bWG,eVG,gg)){f1G.wxVkey=1
}
f1G.wxXCkey=1
_(oXG,oZG)
return oXG
}
aTG.wxXCkey=4
_2z(z,2,tUG,e,s,gg,aTG,'item','index','{{ item.name }}')
var h3G=_mz(z,'view',['catchtap',10,'class',1],[],e,s,gg)
var o4G=_n('a')
_rz(z,o4G,'name',12,e,s,gg)
_(h3G,o4G)
_(oRG,h3G)
var lSG=_v()
_(oRG,lSG)
if(_oz(z,13,e,s,gg)){lSG.wxVkey=1
}
lSG.wxXCkey=1
_(cQG,oRG)
}
cQG.wxXCkey=1
cQG.wxXCkey=3
return r
}
e_[x[30]]={f:m27,j:[],i:[],ti:[],ic:[]}
d_[x[31]]={}
var m28=function(e,s,r,gg){
var z=gz$gwx30_29()
var o6G=_n('view')
_rz(z,o6G,'class',0,e,s,gg)
var l7G=_v()
_(o6G,l7G)
if(_oz(z,1,e,s,gg)){l7G.wxVkey=1
}
var a8G=_v()
_(o6G,a8G)
if(_oz(z,2,e,s,gg)){a8G.wxVkey=1
}
l7G.wxXCkey=1
a8G.wxXCkey=1
_(r,o6G)
return r
}
e_[x[31]]={f:m28,j:[],i:[],ti:[],ic:[]}
d_[x[32]]={}
var m29=function(e,s,r,gg){
var z=gz$gwx30_30()
var e0G=_mz(z,'view',['class',0,'hidden',1],[],e,s,gg)
var bAH=_v()
_(e0G,bAH)
if(_oz(z,2,e,s,gg)){bAH.wxVkey=1
var xCH=_n('a')
_rz(z,xCH,'type',3,e,s,gg)
_(bAH,xCH)
}
var oBH=_v()
_(e0G,oBH)
if(_oz(z,4,e,s,gg)){oBH.wxVkey=1
}
bAH.wxXCkey=1
bAH.wxXCkey=3
oBH.wxXCkey=1
_(r,e0G)
return r
}
e_[x[32]]={f:m29,j:[],i:[],ti:[],ic:[]}
d_[x[33]]={}
var m30=function(e,s,r,gg){
var z=gz$gwx30_31()
var fEH=_mz(z,'a',['activityId',0,'alias',1,'bind:close',1,'headerBuyerId',2,'itemAlias',3,'itemId',4,'show',5],[],e,s,gg)
_(r,fEH)
return r
}
e_[x[33]]={f:m30,j:[],i:[],ti:[],ic:[]}
d_[x[34]]={}
var m31=function(e,s,r,gg){
var z=gz$gwx30_32()
var hGH=_mz(z,'a',['skuData',0,'skuVisible',1],[],e,s,gg)
_(r,hGH)
return r
}
e_[x[34]]={f:m31,j:[],i:[],ti:[],ic:[]}
d_[x[35]]={}
var m32=function(e,s,r,gg){
var z=gz$gwx30_33()
var cIH=_mz(z,'a',['bind:click-overlay',0,'customClass',1,'position',1,'show',2,'zIndex',3],[],e,s,gg)
var oJH=_n('view')
_rz(z,oJH,'class',5,e,s,gg)
var lKH=_n('view')
_rz(z,lKH,'class',6,e,s,gg)
var aLH=_mz(z,'view',['catchtap',7,'class',1],[],e,s,gg)
var tMH=_v()
_(aLH,tMH)
if(_oz(z,9,e,s,gg)){tMH.wxVkey=1
}
tMH.wxXCkey=1
_(lKH,aLH)
var eNH=_n('view')
_rz(z,eNH,'class',10,e,s,gg)
var bOH=_v()
_(eNH,bOH)
if(_oz(z,11,e,s,gg)){bOH.wxVkey=1
}
var oPH=_mz(z,'b',['catchtap',12,'customClass',1,'name',2],[],e,s,gg)
_(eNH,oPH)
bOH.wxXCkey=1
_(lKH,eNH)
_(oJH,lKH)
var xQH=_n('view')
_rz(z,xQH,'class',15,e,s,gg)
var oRH=_v()
_(xQH,oRH)
if(_oz(z,16,e,s,gg)){oRH.wxVkey=1
}
var fSH=_v()
_(xQH,fSH)
if(_oz(z,17,e,s,gg)){fSH.wxVkey=1
}
oRH.wxXCkey=1
fSH.wxXCkey=1
_(oJH,xQH)
_(cIH,oJH)
_(r,cIH)
return r
}
e_[x[35]]={f:m32,j:[],i:[],ti:[],ic:[]}
d_[x[36]]={}
var m33=function(e,s,r,gg){
var z=gz$gwx30_34()
return r
}
e_[x[36]]={f:m33,j:[],i:[],ti:[],ic:[]}
d_[x[37]]={}
var m34=function(e,s,r,gg){
var z=gz$gwx30_35()
var oVH=_v()
_(r,oVH)
if(_oz(z,0,e,s,gg)){oVH.wxVkey=1
var cWH=_mz(z,'b',['active',1,'bind:change',1,'bind:scroll',2,'border',3,'color',4,'customClass',5,'lineWidth',6,'sticky',7],[],e,s,gg)
var oXH=_v()
_(cWH,oXH)
var lYH=function(t1H,aZH,e2H,gg){
var o4H=_n('c')
_rz(z,o4H,'title',11,t1H,aZH,gg)
var x5H=_v()
_(o4H,x5H)
if(_oz(z,12,t1H,aZH,gg)){x5H.wxVkey=1
var o6H=_v()
_(x5H,o6H)
var f7H=function(h9H,c8H,o0H,gg){
var oBI=_v()
_(o0H,oBI)
if(_oz(z,16,h9H,c8H,gg)){oBI.wxVkey=1
var lCI=_mz(z,'a',['isBuying',17,'item',1,'skuData',2,'skuVisible',3],[],h9H,c8H,gg)
_(oBI,lCI)
}
oBI.wxXCkey=1
oBI.wxXCkey=3
return o0H
}
o6H.wxXCkey=4
_2z(z,14,f7H,t1H,aZH,gg,o6H,'goods','index','{{ goods.itemId }}')
}
x5H.wxXCkey=1
x5H.wxXCkey=3
_(e2H,o4H)
return e2H
}
oXH.wxXCkey=4
_2z(z,9,lYH,e,s,gg,oXH,'item','index','{{ item.categoryId }}')
_(oVH,cWH)
}
else{oVH.wxVkey=2
var aDI=_v()
_(oVH,aDI)
var tEI=function(bGI,eFI,oHI,gg){
var oJI=_v()
_(oHI,oJI)
if(_oz(z,25,bGI,eFI,gg)){oJI.wxVkey=1
var fKI=_mz(z,'a',['isBuying',26,'item',1],[],bGI,eFI,gg)
_(oJI,fKI)
}
oJI.wxXCkey=1
oJI.wxXCkey=3
return oHI
}
aDI.wxXCkey=4
_2z(z,23,tEI,e,s,gg,aDI,'goods','index','{{ goods.itemId }}')
}
oVH.wxXCkey=1
oVH.wxXCkey=3
oVH.wxXCkey=3
return r
}
e_[x[37]]={f:m34,j:[],i:[],ti:[],ic:[]}
d_[x[38]]={}
var m35=function(e,s,r,gg){
var z=gz$gwx30_36()
var hMI=_v()
_(r,hMI)
if(_oz(z,0,e,s,gg)){hMI.wxVkey=1
var oNI=_n('view')
var cOI=_mz(z,'b',['bind:change',1,'label',1,'placeholder',2,'type',3,'value',4],[],e,s,gg)
_(oNI,cOI)
var oPI=_mz(z,'b',['bind:change',6,'label',1,'placeholder',2,'value',3],[],e,s,gg)
_(oNI,oPI)
var lQI=_n('a')
_(oNI,lQI)
_(hMI,oNI)
}
hMI.wxXCkey=1
hMI.wxXCkey=3
return r
}
e_[x[38]]={f:m35,j:[],i:[],ti:[],ic:[]}
d_[x[39]]={}
var m36=function(e,s,r,gg){
var z=gz$gwx30_37()
var tSI=_mz(z,'b',['bind:click-overlay',0,'position',1,'show',1],[],e,s,gg)
var eTI=_n('view')
_rz(z,eTI,'class',3,e,s,gg)
var bUI=_mz(z,'view',['catchtap',4,'class',1],[],e,s,gg)
var oVI=_mz(z,'c',['customClass',6,'name',1],[],e,s,gg)
_(bUI,oVI)
_(eTI,bUI)
var xWI=_v()
_(eTI,xWI)
var oXI=function(cZI,fYI,h1I,gg){
var c3I=_n('view')
_rz(z,c3I,'class',11,cZI,fYI,gg)
var o4I=_v()
_(c3I,o4I)
if(_oz(z,12,cZI,fYI,gg)){o4I.wxVkey=1
}
var l5I=_mz(z,'a',['bind:change',13,'bind:minus',1,'bind:plus',2,'detail',3],[],cZI,fYI,gg)
_(c3I,l5I)
o4I.wxXCkey=1
_(h1I,c3I)
return h1I
}
xWI.wxXCkey=4
_2z(z,9,oXI,e,s,gg,xWI,'item','index','{{ item.id + item.skuId }}')
_(tSI,eTI)
_(r,tSI)
return r
}
e_[x[39]]={f:m36,j:[],i:[],ti:[],ic:[]}
d_[x[40]]={}
var m37=function(e,s,r,gg){
var z=gz$gwx30_38()
var t7I=_mz(z,'view',['class',0,'hidden',1],[],e,s,gg)
var b9I=_mz(z,'view',['catchtap',2,'class',1],[],e,s,gg)
var o0I=_v()
_(b9I,o0I)
if(_oz(z,4,e,s,gg)){o0I.wxVkey=1
var xAJ=_mz(z,'b',['customClass',5,'name',1],[],e,s,gg)
_(o0I,xAJ)
}
o0I.wxXCkey=1
o0I.wxXCkey=3
_(t7I,b9I)
var e8I=_v()
_(t7I,e8I)
if(_oz(z,7,e,s,gg)){e8I.wxVkey=1
}
var oBJ=_n('a')
_rz(z,oBJ,'customClass',8,e,s,gg)
_(t7I,oBJ)
e8I.wxXCkey=1
_(r,t7I)
return r
}
e_[x[40]]={f:m37,j:[],i:[],ti:[],ic:[]}
d_[x[41]]={}
var m38=function(e,s,r,gg){
var z=gz$gwx30_39()
var cDJ=_mz(z,'view',['catchtap',0,'class',1],[],e,s,gg)
var hEJ=_n('view')
_rz(z,hEJ,'class',2,e,s,gg)
var lIJ=_n('a')
_rz(z,lIJ,'item',3,e,s,gg)
_(hEJ,lIJ)
var oFJ=_v()
_(hEJ,oFJ)
if(_oz(z,4,e,s,gg)){oFJ.wxVkey=1
}
var cGJ=_v()
_(hEJ,cGJ)
if(_oz(z,5,e,s,gg)){cGJ.wxVkey=1
var aJJ=_mz(z,'b',['bind:change',6,'bind:focus',1,'bind:minus',2,'bind:plus',3,'customClass',4,'detail',5],[],e,s,gg)
_(cGJ,aJJ)
}
var oHJ=_v()
_(hEJ,oHJ)
if(_oz(z,12,e,s,gg)){oHJ.wxVkey=1
}
oFJ.wxXCkey=1
cGJ.wxXCkey=1
cGJ.wxXCkey=3
oHJ.wxXCkey=1
_(cDJ,hEJ)
_(r,cDJ)
return r
}
e_[x[41]]={f:m38,j:[],i:[],ti:[],ic:[]}
d_[x[42]]={}
var m39=function(e,s,r,gg){
var z=gz$gwx30_40()
var eLJ=_n('view')
var bMJ=_n('a')
_(eLJ,bMJ)
var oNJ=_n('c')
_(eLJ,oNJ)
var xOJ=_n('b')
_(eLJ,xOJ)
var oPJ=_n('d')
_(eLJ,oPJ)
var fQJ=_n('e')
_(eLJ,fQJ)
var cRJ=_n('f')
_rz(z,cRJ,'bind:trade',0,e,s,gg)
_(eLJ,cRJ)
var hSJ=_n('k')
_(eLJ,hSJ)
var oTJ=_n('g')
_(eLJ,oTJ)
var cUJ=_n('h')
_(eLJ,cUJ)
var oVJ=_n('i')
_rz(z,oVJ,'bind:trade',1,e,s,gg)
_(eLJ,oVJ)
var lWJ=_n('j')
_(eLJ,lWJ)
var aXJ=_n('l')
_(eLJ,aXJ)
var tYJ=_n('m')
_(eLJ,tYJ)
_(r,eLJ)
return r
}
e_[x[42]]={f:m39,j:[],i:[],ti:[],ic:[]}
d_[x[43]]={}
var m40=function(e,s,r,gg){
var z=gz$gwx30_41()
var b1J=_mz(z,'a',['backgroundColor',0,'color',1,'leftIcon',1,'text',2],[],e,s,gg)
_(r,b1J)
return r
}
e_[x[43]]={f:m40,j:[],i:[],ti:[],ic:[]}
d_[x[44]]={}
var m41=function(e,s,r,gg){
var z=gz$gwx30_42()
var x3J=_n('view')
_rz(z,x3J,'class',0,e,s,gg)
var o4J=_v()
_(x3J,o4J)
if(_oz(z,1,e,s,gg)){o4J.wxVkey=1
}
var f5J=_mz(z,'b',['authTypeList',2,'bind:next',1],[],e,s,gg)
var c6J=_v()
_(f5J,c6J)
if(_oz(z,4,e,s,gg)){c6J.wxVkey=1
var h7J=_n('a')
_rz(z,h7J,'disabled',5,e,s,gg)
_(c6J,h7J)
}
c6J.wxXCkey=1
c6J.wxXCkey=3
_(x3J,f5J)
o4J.wxXCkey=1
_(r,x3J)
return r
}
e_[x[44]]={f:m41,j:[],i:[],ti:[],ic:[]}
d_[x[45]]={}
var m42=function(e,s,r,gg){
var z=gz$gwx30_43()
return r
}
e_[x[45]]={f:m42,j:[],i:[],ti:[],ic:[]}
d_[x[46]]={}
var m43=function(e,s,r,gg){
var z=gz$gwx30_44()
var o0J=_v()
_(r,o0J)
if(_oz(z,0,e,s,gg)){o0J.wxVkey=1
var lAK=_mz(z,'b',['active',1,'bind:change',1,'bind:scroll',2,'border',3,'color',4,'customClass',5,'lineWidth',6,'sticky',7],[],e,s,gg)
var aBK=_v()
_(lAK,aBK)
var tCK=function(bEK,eDK,oFK,gg){
var oHK=_n('c')
_rz(z,oHK,'title',11,bEK,eDK,gg)
var fIK=_v()
_(oHK,fIK)
if(_oz(z,12,bEK,eDK,gg)){fIK.wxVkey=1
var cJK=_v()
_(fIK,cJK)
var hKK=function(cMK,oLK,oNK,gg){
var aPK=_v()
_(oNK,aPK)
if(_oz(z,16,cMK,oLK,gg)){aPK.wxVkey=1
var tQK=_mz(z,'a',['isBuying',17,'item',1,'skuData',2,'skuVisible',3],[],cMK,oLK,gg)
_(aPK,tQK)
}
aPK.wxXCkey=1
aPK.wxXCkey=3
return oNK
}
cJK.wxXCkey=4
_2z(z,14,hKK,bEK,eDK,gg,cJK,'goods','index','{{ goods.itemId }}')
}
fIK.wxXCkey=1
fIK.wxXCkey=3
_(oFK,oHK)
return oFK
}
aBK.wxXCkey=4
_2z(z,9,tCK,e,s,gg,aBK,'item','index','{{ item.categoryId }}')
_(o0J,lAK)
}
else{o0J.wxVkey=2
var eRK=_v()
_(o0J,eRK)
var bSK=function(xUK,oTK,oVK,gg){
var cXK=_v()
_(oVK,cXK)
if(_oz(z,25,xUK,oTK,gg)){cXK.wxVkey=1
var hYK=_mz(z,'a',['isBuying',26,'item',1],[],xUK,oTK,gg)
_(cXK,hYK)
}
cXK.wxXCkey=1
cXK.wxXCkey=3
return oVK
}
eRK.wxXCkey=4
_2z(z,23,bSK,e,s,gg,eRK,'goods','index','{{ goods.itemId }}')
}
o0J.wxXCkey=1
o0J.wxXCkey=3
o0J.wxXCkey=3
return r
}
e_[x[46]]={f:m43,j:[],i:[],ti:[],ic:[]}
d_[x[47]]={}
var m44=function(e,s,r,gg){
var z=gz$gwx30_45()
var c1K=_mz(z,'b',['bind:click-overlay',0,'position',1,'show',1],[],e,s,gg)
var o2K=_n('view')
_rz(z,o2K,'class',3,e,s,gg)
var l3K=_mz(z,'view',['catchtap',4,'class',1],[],e,s,gg)
var a4K=_mz(z,'c',['customClass',6,'name',1],[],e,s,gg)
_(l3K,a4K)
_(o2K,l3K)
var t5K=_v()
_(o2K,t5K)
var e6K=function(o8K,b7K,x9K,gg){
var fAL=_n('view')
_rz(z,fAL,'class',11,o8K,b7K,gg)
var cBL=_v()
_(fAL,cBL)
if(_oz(z,12,o8K,b7K,gg)){cBL.wxVkey=1
}
var hCL=_mz(z,'a',['bind:change',13,'bind:minus',1,'bind:plus',2,'detail',3],[],o8K,b7K,gg)
_(fAL,hCL)
cBL.wxXCkey=1
_(x9K,fAL)
return x9K
}
t5K.wxXCkey=4
_2z(z,9,e6K,e,s,gg,t5K,'item','index','{{ item.id + item.skuId }}')
_(c1K,o2K)
_(r,c1K)
return r
}
e_[x[47]]={f:m44,j:[],i:[],ti:[],ic:[]}
d_[x[48]]={}
var m45=function(e,s,r,gg){
var z=gz$gwx30_46()
var cEL=_v()
_(r,cEL)
if(_oz(z,0,e,s,gg)){cEL.wxVkey=1
var oFL=_n('a')
_rz(z,oFL,'detailVisible',1,e,s,gg)
_(cEL,oFL)
}
cEL.wxXCkey=1
cEL.wxXCkey=3
return r
}
e_[x[48]]={f:m45,j:[],i:[],ti:[],ic:[]}
d_[x[49]]={}
var m46=function(e,s,r,gg){
var z=gz$gwx30_47()
var aHL=_mz(z,'d',['bind:click-overlay',0,'customClass',1,'customStyle',1,'position',2,'show',3,'zIndex',4],[],e,s,gg)
var tIL=_n('view')
_rz(z,tIL,'class',6,e,s,gg)
var eJL=_n('view')
_rz(z,eJL,'class',7,e,s,gg)
var bKL=_v()
_(eJL,bKL)
if(_oz(z,8,e,s,gg)){bKL.wxVkey=1
}
var oLL=_v()
_(eJL,oLL)
if(_oz(z,9,e,s,gg)){oLL.wxVkey=1
}
bKL.wxXCkey=1
oLL.wxXCkey=1
_(tIL,eJL)
var xML=_n('view')
_rz(z,xML,'class',10,e,s,gg)
var oNL=_v()
_(xML,oNL)
if(_oz(z,11,e,s,gg)){oNL.wxVkey=1
}
var cPL=_mz(z,'b',['bigPriceStyle',12,'originPrice',1,'originPriceStyle',2,'price',3,'priceStyle',4],[],e,s,gg)
_(xML,cPL)
var fOL=_v()
_(xML,fOL)
if(_oz(z,17,e,s,gg)){fOL.wxVkey=1
var hQL=_n('view')
_rz(z,hQL,'class',18,e,s,gg)
var oRL=_v()
_(hQL,oRL)
if(_oz(z,19,e,s,gg)){oRL.wxVkey=1
}
var cSL=_v()
_(hQL,cSL)
if(_oz(z,20,e,s,gg)){cSL.wxVkey=1
}
oRL.wxXCkey=1
cSL.wxXCkey=1
_(fOL,hQL)
}
else{fOL.wxVkey=2
}
oNL.wxXCkey=1
fOL.wxXCkey=1
_(tIL,xML)
var oTL=_n('view')
_rz(z,oTL,'class',22,e,s,gg)
var lUL=_v()
_(oTL,lUL)
if(_oz(z,23,e,s,gg)){lUL.wxVkey=1
var eXL=_mz(z,'view',['catchtap',24,'class',1],[],e,s,gg)
var bYL=_n('e')
_rz(z,bYL,'name',26,e,s,gg)
_(eXL,bYL)
_(lUL,eXL)
}
var aVL=_v()
_(oTL,aVL)
if(_oz(z,27,e,s,gg)){aVL.wxVkey=1
}
var tWL=_v()
_(oTL,tWL)
if(_oz(z,28,e,s,gg)){tWL.wxVkey=1
var oZL=_mz(z,'a',['bind:change',29,'bind:minus',1,'bind:plus',2,'detail',3],[],e,s,gg)
_(tWL,oZL)
}
lUL.wxXCkey=1
lUL.wxXCkey=3
aVL.wxXCkey=1
tWL.wxXCkey=1
tWL.wxXCkey=3
_(tIL,oTL)
var x1L=_n('view')
_rz(z,x1L,'class',33,e,s,gg)
var o2L=_v()
_(x1L,o2L)
if(_oz(z,34,e,s,gg)){o2L.wxVkey=1
var f3L=_n('c')
_rz(z,f3L,'html',35,e,s,gg)
_(o2L,f3L)
}
else{o2L.wxVkey=2
}
o2L.wxXCkey=1
o2L.wxXCkey=3
_(tIL,x1L)
_(aHL,tIL)
_(r,aHL)
return r
}
e_[x[49]]={f:m46,j:[],i:[],ti:[],ic:[]}
d_[x[50]]={}
var m47=function(e,s,r,gg){
var z=gz$gwx30_48()
var h5L=_mz(z,'view',['class',0,'hidden',1],[],e,s,gg)
var o6L=_n('view')
_rz(z,o6L,'class',2,e,s,gg)
var o8L=_mz(z,'view',['catchtap',3,'class',1],[],e,s,gg)
var l9L=_v()
_(o8L,l9L)
if(_oz(z,5,e,s,gg)){l9L.wxVkey=1
var a0L=_mz(z,'b',['customClass',6,'name',1],[],e,s,gg)
_(l9L,a0L)
}
l9L.wxXCkey=1
l9L.wxXCkey=3
_(o6L,o8L)
var c7L=_v()
_(o6L,c7L)
if(_oz(z,8,e,s,gg)){c7L.wxVkey=1
}
c7L.wxXCkey=1
_(h5L,o6L)
var tAM=_n('a')
_rz(z,tAM,'customClass',9,e,s,gg)
_(h5L,tAM)
_(r,h5L)
return r
}
e_[x[50]]={f:m47,j:[],i:[],ti:[],ic:[]}
d_[x[51]]={}
var m48=function(e,s,r,gg){
var z=gz$gwx30_49()
var bCM=_mz(z,'view',['catchtap',0,'class',1],[],e,s,gg)
var oDM=_n('view')
_rz(z,oDM,'class',2,e,s,gg)
var cHM=_n('p')
_(oDM,cHM)
var xEM=_v()
_(oDM,xEM)
if(_oz(z,3,e,s,gg)){xEM.wxVkey=1
}
var hIM=_n('a')
_rz(z,hIM,'item',4,e,s,gg)
_(oDM,hIM)
var oJM=_n('view')
_rz(z,oJM,'class',5,e,s,gg)
var cKM=_v()
_(oJM,cKM)
if(_oz(z,6,e,s,gg)){cKM.wxVkey=1
var oLM=_mz(z,'c',['originPrice',7,'price',1],[],e,s,gg)
_(cKM,oLM)
}
var lMM=_mz(z,'c',['originPrice',9,'price',1],[],e,s,gg)
_(oJM,lMM)
cKM.wxXCkey=1
cKM.wxXCkey=3
_(oDM,oJM)
var oFM=_v()
_(oDM,oFM)
if(_oz(z,12,e,s,gg)){oFM.wxVkey=1
var aNM=_mz(z,'b',['bind:change',13,'bind:focus',1,'bind:minus',2,'bind:plus',3,'customClass',4,'detail',5],[],e,s,gg)
_(oFM,aNM)
}
var fGM=_v()
_(oDM,fGM)
if(_oz(z,19,e,s,gg)){fGM.wxVkey=1
}
xEM.wxXCkey=1
oFM.wxXCkey=1
oFM.wxXCkey=3
fGM.wxXCkey=1
_(bCM,oDM)
_(r,bCM)
return r
}
e_[x[51]]={f:m48,j:[],i:[],ti:[],ic:[]}
d_[x[52]]={}
var m49=function(e,s,r,gg){
var z=gz$gwx30_50()
var ePM=_mz(z,'view',['catchtap',0,'class',1],[],e,s,gg)
var bQM=_v()
_(ePM,bQM)
if(_oz(z,2,e,s,gg)){bQM.wxVkey=1
var oRM=_v()
_(bQM,oRM)
if(_oz(z,3,e,s,gg)){oRM.wxVkey=1
}
oRM.wxXCkey=1
}
var xSM=_n('view')
_rz(z,xSM,'class',4,e,s,gg)
var cVM=_n('a')
_rz(z,cVM,'item',5,e,s,gg)
_(xSM,cVM)
var hWM=_mz(z,'c',['originPrice',6,'price',1],[],e,s,gg)
_(xSM,hWM)
var oTM=_v()
_(xSM,oTM)
if(_oz(z,8,e,s,gg)){oTM.wxVkey=1
var oXM=_mz(z,'b',['bind:change',9,'bind:focus',1,'bind:minus',2,'bind:plus',3,'customClass',4,'detail',5],[],e,s,gg)
_(oTM,oXM)
}
var fUM=_v()
_(xSM,fUM)
if(_oz(z,15,e,s,gg)){fUM.wxVkey=1
}
oTM.wxXCkey=1
oTM.wxXCkey=3
fUM.wxXCkey=1
_(ePM,xSM)
bQM.wxXCkey=1
_(r,ePM)
return r
}
e_[x[52]]={f:m49,j:[],i:[],ti:[],ic:[]}
d_[x[53]]={}
var m50=function(e,s,r,gg){
var z=gz$gwx30_51()
var oZM=_v()
_(r,oZM)
if(_oz(z,0,e,s,gg)){oZM.wxVkey=1
var l1M=_mz(z,'b',['active',1,'bind:change',1,'bind:scroll',2,'border',3,'color',4,'customClass',5,'lineWidth',6,'sticky',7,'swipeThreshold',8],[],e,s,gg)
var a2M=_v()
_(l1M,a2M)
var t3M=function(b5M,e4M,o6M,gg){
var o8M=_n('a')
_rz(z,o8M,'title',13,b5M,e4M,gg)
var f9M=_v()
_(o8M,f9M)
var c0M=function(oBN,hAN,cCN,gg){
var lEN=_mz(z,'c',['endTime',17,'isBuying',1,'item',2,'skuData',3,'skuVisible',4,'startTime',5,'status',6],[],oBN,hAN,gg)
_(cCN,lEN)
return cCN
}
f9M.wxXCkey=4
_2z(z,15,c0M,b5M,e4M,gg,f9M,'good','index','{{ good.itemId }}')
_(o6M,o8M)
return o6M
}
a2M.wxXCkey=4
_2z(z,11,t3M,e,s,gg,a2M,'item','index','{{ item.id }}')
_(oZM,l1M)
}
oZM.wxXCkey=1
oZM.wxXCkey=3
return r
}
e_[x[53]]={f:m50,j:[],i:[],ti:[],ic:[]}
d_[x[54]]={}
var m51=function(e,s,r,gg){
var z=gz$gwx30_52()
var tGN=_n('view')
var eHN=_n('view')
_rz(z,eHN,'class',0,e,s,gg)
var bIN=_n('b')
_(eHN,bIN)
var oJN=_n('c')
_(eHN,oJN)
var xKN=_n('d')
_(eHN,xKN)
_(tGN,eHN)
var oLN=_n('o')
_(tGN,oLN)
var fMN=_n('e')
_(tGN,fMN)
var cNN=_n('n')
_(tGN,cNN)
var hON=_n('f')
_(tGN,hON)
var oPN=_n('g')
_(tGN,oPN)
var cQN=_n('h')
_(tGN,cQN)
var oRN=_n('i')
_rz(z,oRN,'bind:trade',1,e,s,gg)
_(tGN,oRN)
var lSN=_n('a')
_(tGN,lSN)
var aTN=_n('j')
_(tGN,aTN)
var tUN=_n('k')
_(tGN,tUN)
var eVN=_n('l')
_(tGN,eVN)
var bWN=_n('m')
_(tGN,bWN)
_(r,tGN)
return r
}
e_[x[54]]={f:m51,j:[],i:[],ti:[],ic:[]}
d_[x[55]]={}
var m52=function(e,s,r,gg){
var z=gz$gwx30_53()
var xYN=_mz(z,'a',['bind:click-overlay',0,'closeOnClickOverlay',1,'costomClass',1,'position',2,'show',3],[],e,s,gg)
var oZN=_mz(z,'b',['bind:click',5,'customClass',1,'round',2,'size',3,'type',4],[],e,s,gg)
_(xYN,oZN)
_(r,xYN)
return r
}
e_[x[55]]={f:m52,j:[],i:[],ti:[],ic:[]}
d_[x[56]]={}
var m53=function(e,s,r,gg){
var z=gz$gwx30_54()
var c2N=_v()
_(r,c2N)
if(_oz(z,0,e,s,gg)){c2N.wxVkey=1
var h3N=_n('view')
_rz(z,h3N,'class',1,e,s,gg)
var o4N=_v()
_(h3N,o4N)
if(_oz(z,2,e,s,gg)){o4N.wxVkey=1
}
else{o4N.wxVkey=2
var c5N=_v()
_(o4N,c5N)
if(_oz(z,4,e,s,gg)){c5N.wxVkey=1
var o6N=_n('view')
_rz(z,o6N,'class',5,e,s,gg)
var l7N=_v()
_(o6N,l7N)
if(_oz(z,6,e,s,gg)){l7N.wxVkey=1
}
var a8N=_v()
_(o6N,a8N)
if(_oz(z,7,e,s,gg)){a8N.wxVkey=1
}
var t9N=_v()
_(o6N,t9N)
if(_oz(z,8,e,s,gg)){t9N.wxVkey=1
}
var e0N=_v()
_(o6N,e0N)
if(_oz(z,9,e,s,gg)){e0N.wxVkey=1
}
l7N.wxXCkey=1
a8N.wxXCkey=1
t9N.wxXCkey=1
e0N.wxXCkey=1
_(c5N,o6N)
}
c5N.wxXCkey=1
}
o4N.wxXCkey=1
_(c2N,h3N)
}
c2N.wxXCkey=1
return r
}
e_[x[56]]={f:m53,j:[],i:[],ti:[],ic:[]}
d_[x[57]]={}
var m54=function(e,s,r,gg){
var z=gz$gwx30_55()
return r
}
e_[x[57]]={f:m54,j:[],i:[],ti:[],ic:[]}
d_[x[58]]={}
var m55=function(e,s,r,gg){
var z=gz$gwx30_56()
var xCO=_v()
_(r,xCO)
if(_oz(z,0,e,s,gg)){xCO.wxVkey=1
var oDO=_n('view')
_rz(z,oDO,'class',1,e,s,gg)
var hGO=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var oHO=_v()
_(hGO,oHO)
if(_oz(z,4,e,s,gg)){oHO.wxVkey=1
var cIO=_mz(z,'b',['color',5,'name',1,'size',2],[],e,s,gg)
_(oHO,cIO)
}
else{oHO.wxVkey=2
var oJO=_mz(z,'b',['color',9,'info',1,'name',2,'size',3],[],e,s,gg)
_(oHO,oJO)
}
oHO.wxXCkey=1
oHO.wxXCkey=3
oHO.wxXCkey=3
_(oDO,hGO)
var fEO=_v()
_(oDO,fEO)
if(_oz(z,13,e,s,gg)){fEO.wxVkey=1
var lKO=_v()
_(fEO,lKO)
if(_oz(z,14,e,s,gg)){lKO.wxVkey=1
var aLO=_n('c')
_rz(z,aLO,'price',15,e,s,gg)
_(lKO,aLO)
}
lKO.wxXCkey=1
lKO.wxXCkey=3
}
var cFO=_v()
_(oDO,cFO)
if(_oz(z,16,e,s,gg)){cFO.wxVkey=1
var tMO=_mz(z,'d',['authTypeList',17,'bind:next',1],[],e,s,gg)
var eNO=_v()
_(tMO,eNO)
if(_oz(z,19,e,s,gg)){eNO.wxVkey=1
var bOO=_mz(z,'a',['customClass',20,'disabled',1,'round',2,'type',3],[],e,s,gg)
_(eNO,bOO)
}
eNO.wxXCkey=1
eNO.wxXCkey=3
_(cFO,tMO)
}
fEO.wxXCkey=1
fEO.wxXCkey=3
cFO.wxXCkey=1
cFO.wxXCkey=3
_(xCO,oDO)
}
xCO.wxXCkey=1
xCO.wxXCkey=3
return r
}
e_[x[58]]={f:m55,j:[],i:[],ti:[],ic:[]}
d_[x[59]]={}
var m56=function(e,s,r,gg){
var z=gz$gwx30_57()
var xQO=_v()
_(r,xQO)
if(_oz(z,0,e,s,gg)){xQO.wxVkey=1
}
xQO.wxXCkey=1
return r
}
e_[x[59]]={f:m56,j:[],i:[],ti:[],ic:[]}
d_[x[60]]={}
var m57=function(e,s,r,gg){
var z=gz$gwx30_58()
return r
}
e_[x[60]]={f:m57,j:[],i:[],ti:[],ic:[]}
d_[x[61]]={}
var m58=function(e,s,r,gg){
var z=gz$gwx30_59()
var cTO=_v()
_(r,cTO)
if(_oz(z,0,e,s,gg)){cTO.wxVkey=1
var hUO=_n('view')
_rz(z,hUO,'class',1,e,s,gg)
var oVO=_v()
_(hUO,oVO)
if(_oz(z,2,e,s,gg)){oVO.wxVkey=1
}
var cWO=_v()
_(hUO,cWO)
if(_oz(z,3,e,s,gg)){cWO.wxVkey=1
var oXO=_mz(z,'a',['customClass',4,'round',1,'type',2],[],e,s,gg)
_(cWO,oXO)
}
else{cWO.wxVkey=2
var lYO=_mz(z,'a',['bind:click',8,'customClass',1,'round',2,'type',3],[],e,s,gg)
_(cWO,lYO)
}
oVO.wxXCkey=1
cWO.wxXCkey=1
cWO.wxXCkey=3
cWO.wxXCkey=3
_(cTO,hUO)
}
cTO.wxXCkey=1
cTO.wxXCkey=3
return r
}
e_[x[61]]={f:m58,j:[],i:[],ti:[],ic:[]}
d_[x[62]]={}
var m59=function(e,s,r,gg){
var z=gz$gwx30_60()
var t1O=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var b3O=_n('view')
_rz(z,b3O,'class',2,e,s,gg)
var x5O=_n('a')
_rz(z,x5O,'color',3,e,s,gg)
_(b3O,x5O)
var o4O=_v()
_(b3O,o4O)
if(_oz(z,4,e,s,gg)){o4O.wxVkey=1
var o6O=_mz(z,'b',['class',5,'name',1],[],e,s,gg)
_(o4O,o6O)
}
o4O.wxXCkey=1
o4O.wxXCkey=3
_(t1O,b3O)
var e2O=_v()
_(t1O,e2O)
if(_oz(z,7,e,s,gg)){e2O.wxVkey=1
}
e2O.wxXCkey=1
_(r,t1O)
return r
}
e_[x[62]]={f:m59,j:[],i:[],ti:[],ic:[]}
d_[x[63]]={}
var m60=function(e,s,r,gg){
var z=gz$gwx30_61()
return r
}
e_[x[63]]={f:m60,j:[],i:[],ti:[],ic:[]}
d_[x[64]]={}
var m61=function(e,s,r,gg){
var z=gz$gwx30_62()
var h9O=_mz(z,'a',['class',0,'pageContainerClass',1],[],e,s,gg)
var o0O=_v()
_(h9O,o0O)
if(_oz(z,2,e,s,gg)){o0O.wxVkey=1
var cAP=_mz(z,'d',['bind:change',3,'bind:focus',1,'border',2,'center',3,'maxlength',4,'placeholder',5,'useButtonSlot',6,'value',7],[],e,s,gg)
var oBP=_mz(z,'e',['bind:click',11,'customClass',1,'disabled',2,'size',3,'slot',4],[],e,s,gg)
_(cAP,oBP)
_(o0O,cAP)
}
var lCP=_n('f')
_rz(z,lCP,'customClass',16,e,s,gg)
var aDP=_n('g')
_rz(z,aDP,'title',17,e,s,gg)
var eFP=_v()
_(aDP,eFP)
var bGP=function(xIP,oHP,oJP,gg){
var cLP=_mz(z,'b',['bind:click',20,'coupon',1,'selected',2,'themeColor',3],[],xIP,oHP,gg)
_(oJP,cLP)
return oJP
}
eFP.wxXCkey=4
_2z(z,18,bGP,e,s,gg,eFP,'item','index','{{ item.id }}')
var tEP=_v()
_(aDP,tEP)
if(_oz(z,24,e,s,gg)){tEP.wxVkey=1
var hMP=_n('c')
_(tEP,hMP)
}
tEP.wxXCkey=1
tEP.wxXCkey=3
_(lCP,aDP)
var oNP=_n('g')
_rz(z,oNP,'title',25,e,s,gg)
var oPP=_v()
_(oNP,oPP)
var lQP=function(tSP,aRP,eTP,gg){
var oVP=_mz(z,'b',['coupon',28,'disabled',1],[],tSP,aRP,gg)
_(eTP,oVP)
return eTP
}
oPP.wxXCkey=4
_2z(z,26,lQP,e,s,gg,oPP,'item','index','{{ item.id }}')
var cOP=_v()
_(oNP,cOP)
if(_oz(z,30,e,s,gg)){cOP.wxVkey=1
var xWP=_n('c')
_(cOP,xWP)
}
cOP.wxXCkey=1
cOP.wxXCkey=3
_(lCP,oNP)
_(h9O,lCP)
var oXP=_mz(z,'e',['bind:click',31,'customClass',1,'size',2],[],e,s,gg)
_(h9O,oXP)
o0O.wxXCkey=1
o0O.wxXCkey=3
_(r,h9O)
var fYP=_n('h')
_rz(z,fYP,'id',34,e,s,gg)
_(r,fYP)
return r
}
e_[x[64]]={f:m61,j:[],i:[],ti:[],ic:[]}
d_[x[65]]={}
var m62=function(e,s,r,gg){
var z=gz$gwx30_63()
var h1P=_v()
_(r,h1P)
if(_oz(z,0,e,s,gg)){h1P.wxVkey=1
}
h1P.wxXCkey=1
return r
}
e_[x[65]]={f:m62,j:[],i:[],ti:[],ic:[]}
d_[x[66]]={}
var m63=function(e,s,r,gg){
var z=gz$gwx30_64()
var c3P=_n('view')
_rz(z,c3P,'class',0,e,s,gg)
var o4P=_v()
_(c3P,o4P)
if(_oz(z,1,e,s,gg)){o4P.wxVkey=1
}
var l5P=_v()
_(c3P,l5P)
if(_oz(z,2,e,s,gg)){l5P.wxVkey=1
var a6P=_n('view')
_rz(z,a6P,'class',3,e,s,gg)
var t7P=_v()
_(a6P,t7P)
if(_oz(z,4,e,s,gg)){t7P.wxVkey=1
}
var e8P=_v()
_(a6P,e8P)
if(_oz(z,5,e,s,gg)){e8P.wxVkey=1
var b9P=_mz(z,'a',['bind:click',6,'customClass',1,'plain',2,'round',3,'size',4,'type',5],[],e,s,gg)
_(e8P,b9P)
}
t7P.wxXCkey=1
e8P.wxXCkey=1
e8P.wxXCkey=3
_(l5P,a6P)
}
o4P.wxXCkey=1
l5P.wxXCkey=1
l5P.wxXCkey=3
_(r,c3P)
return r
}
e_[x[66]]={f:m63,j:[],i:[],ti:[],ic:[]}
d_[x[67]]={}
var m64=function(e,s,r,gg){
var z=gz$gwx30_65()
var xAQ=_mz(z,'a',['closeOnClickOverlay',0,'customClass',1,'show',1],[],e,s,gg)
var oBQ=_mz(z,'b',['bind:click',3,'customClass',1,'round',2,'size',3,'type',4],[],e,s,gg)
_(xAQ,oBQ)
_(r,xAQ)
return r
}
e_[x[67]]={f:m64,j:[],i:[],ti:[],ic:[]}
d_[x[68]]={}
var m65=function(e,s,r,gg){
var z=gz$gwx30_66()
var cDQ=_mz(z,'a',['bind:init',0,'bind:navigate',1,'bind:paysuccess',1],[],e,s,gg)
_(r,cDQ)
return r
}
e_[x[68]]={f:m65,j:[],i:[],ti:[],ic:[]}
d_[x[69]]={}
var m66=function(e,s,r,gg){
var z=gz$gwx30_67()
return r
}
e_[x[69]]={f:m66,j:[],i:[],ti:[],ic:[]}
d_[x[70]]={}
var m67=function(e,s,r,gg){
var z=gz$gwx30_68()
var cGQ=e_[x[70]].i
_ai(cGQ,x[71],e_,x[70],1,1)
var oHQ=_n('view')
_rz(z,oHQ,'class',0,e,s,gg)
var lIQ=_v()
_(oHQ,lIQ)
if(_oz(z,1,e,s,gg)){lIQ.wxVkey=1
var aJQ=_n('van-loading')
_(lIQ,aJQ)
}
else if(_oz(z,2,e,s,gg)){lIQ.wxVkey=2
}
else{lIQ.wxVkey=3
var tKQ=_v()
_(lIQ,tKQ)
var eLQ=function(oNQ,bMQ,xOQ,gg){
var fQQ=_v()
_(xOQ,fQQ)
if(_oz(z,6,oNQ,bMQ,gg)){fQQ.wxVkey=1
var cRQ=_n('state')
_(fQQ,cRQ)
}
else if(_oz(z,7,oNQ,bMQ,gg)){fQQ.wxVkey=2
var hSQ=_n('header-fetch-num')
_(fQQ,hSQ)
}
else if(_oz(z,8,oNQ,bMQ,gg)){fQQ.wxVkey=3
var oTQ=_n('buyer-info')
_(fQQ,oTQ)
}
else if(_oz(z,9,oNQ,bMQ,gg)){fQQ.wxVkey=4
var cUQ=_n('item-list')
_(fQQ,cUQ)
}
else if(_oz(z,10,oNQ,bMQ,gg)){fQQ.wxVkey=5
var oVQ=_n('profit')
_(fQQ,oVQ)
}
else if(_oz(z,11,oNQ,bMQ,gg)){fQQ.wxVkey=6
var lWQ=_n('order-no')
_(fQQ,lWQ)
}
else if(_oz(z,12,oNQ,bMQ,gg)){fQQ.wxVkey=7
var aXQ=_n('confirm')
_(fQQ,aXQ)
}
else if(_oz(z,13,oNQ,bMQ,gg)){fQQ.wxVkey=8
var tYQ=_n('buyer-fetch-num')
_(fQQ,tYQ)
}
else if(_oz(z,14,oNQ,bMQ,gg)){fQQ.wxVkey=9
var eZQ=_n('header-info')
_(fQQ,eZQ)
}
else if(_oz(z,15,oNQ,bMQ,gg)){fQQ.wxVkey=10
var b1Q=_n('buyer-msg')
_(fQQ,b1Q)
}
else if(_oz(z,16,oNQ,bMQ,gg)){fQQ.wxVkey=11
var o2Q=_n('order-no')
_(fQQ,o2Q)
}
else if(_oz(z,17,oNQ,bMQ,gg)){fQQ.wxVkey=12
var x3Q=_n('pay')
_(fQQ,x3Q)
}
else{fQQ.wxVkey=13
var o4Q=_v()
_(fQQ,o4Q)
var f5Q=_oz(z,19,oNQ,bMQ,gg)
var c6Q=_gd(x[70],f5Q,e_,d_)
if(c6Q){
var h7Q={}
var cur_globalf=gg.f
o4Q.wxXCkey=3
c6Q(h7Q,h7Q,o4Q,gg)
gg.f=cur_globalf
}
else _w(f5Q,x[70],1,1058)
}
fQQ.wxXCkey=1
fQQ.wxXCkey=3
fQQ.wxXCkey=3
fQQ.wxXCkey=3
fQQ.wxXCkey=3
fQQ.wxXCkey=3
fQQ.wxXCkey=3
fQQ.wxXCkey=3
fQQ.wxXCkey=3
fQQ.wxXCkey=3
fQQ.wxXCkey=3
fQQ.wxXCkey=3
fQQ.wxXCkey=3
return xOQ
}
tKQ.wxXCkey=4
_2z(z,4,eLQ,e,s,gg,tKQ,'item','index','type')
}
lIQ.wxXCkey=1
lIQ.wxXCkey=3
lIQ.wxXCkey=3
_(r,oHQ)
var o8Q=_n('van-dialog')
_rz(z,o8Q,'id',20,e,s,gg)
_(r,o8Q)
var c9Q=_n('van-toast')
_rz(z,c9Q,'id',21,e,s,gg)
_(r,c9Q)
var o0Q=_mz(z,'zan-pay-wrapper',['id',22,'orderNo',1,'prepayParams',2,'zeroOrder',3],[],e,s,gg)
_(r,o0Q)
var lAR=_n('inject-protocol')
_rz(z,lAR,'noAutoAuth',26,e,s,gg)
_(r,lAR)
cGQ.pop()
return r
}
e_[x[70]]={f:m67,j:[],i:[],ti:[x[71]],ic:[]}
d_[x[72]]={}
var m68=function(e,s,r,gg){
var z=gz$gwx30_69()
var tCR=_mz(z,'a',['customClass',0,'customLabelClass',1,'customValueClass',1,'label',2,'value',3],[],e,s,gg)
_(r,tCR)
return r
}
e_[x[72]]={f:m68,j:[],i:[],ti:[],ic:[]}
d_[x[73]]={}
var m69=function(e,s,r,gg){
var z=gz$gwx30_70()
var bER=_v()
_(r,bER)
if(_oz(z,0,e,s,gg)){bER.wxVkey=1
}
var oFR=_mz(z,'a',['class',1,'overlayClass',1,'show',2],[],e,s,gg)
var xGR=_mz(z,'b',['bind:click',4,'class',1,'color',2,'name',3,'size',4],[],e,s,gg)
_(oFR,xGR)
_(r,oFR)
bER.wxXCkey=1
return r
}
e_[x[73]]={f:m69,j:[],i:[],ti:[],ic:[]}
d_[x[74]]={}
var m70=function(e,s,r,gg){
var z=gz$gwx30_71()
return r
}
e_[x[74]]={f:m70,j:[],i:[],ti:[],ic:[]}
d_[x[75]]={}
var m71=function(e,s,r,gg){
var z=gz$gwx30_72()
var cJR=_v()
_(r,cJR)
if(_oz(z,0,e,s,gg)){cJR.wxVkey=1
var hKR=_n('view')
_rz(z,hKR,'class',1,e,s,gg)
var oLR=_n('a')
_rz(z,oLR,'price',2,e,s,gg)
_(hKR,oLR)
var cMR=_mz(z,'b',['bind:click',3,'customClass',1,'round',2,'type',3],[],e,s,gg)
_(hKR,cMR)
_(cJR,hKR)
}
cJR.wxXCkey=1
cJR.wxXCkey=3
return r
}
e_[x[75]]={f:m71,j:[],i:[],ti:[],ic:[]}
d_[x[76]]={}
var m72=function(e,s,r,gg){
var z=gz$gwx30_73()
return r
}
e_[x[76]]={f:m72,j:[],i:[],ti:[],ic:[]}
d_[x[77]]={}
var m73=function(e,s,r,gg){
var z=gz$gwx30_74()
var aPR=_v()
_(r,aPR)
if(_oz(z,0,e,s,gg)){aPR.wxVkey=1
var tQR=_mz(z,'a',['bind:click',1,'customClass',1,'plain',2,'round',3,'type',4],[],e,s,gg)
_(aPR,tQR)
}
aPR.wxXCkey=1
aPR.wxXCkey=3
return r
}
e_[x[77]]={f:m73,j:[],i:[],ti:[],ic:[]}
d_[x[78]]={}
var m74=function(e,s,r,gg){
var z=gz$gwx30_75()
var bSR=_v()
_(r,bSR)
if(_oz(z,0,e,s,gg)){bSR.wxVkey=1
}
bSR.wxXCkey=1
return r
}
e_[x[78]]={f:m74,j:[],i:[],ti:[],ic:[]}
d_[x[79]]={}
var m75=function(e,s,r,gg){
var z=gz$gwx30_76()
var xUR=_n('view')
_rz(z,xUR,'class',0,e,s,gg)
var oVR=_n('view')
_rz(z,oVR,'class',1,e,s,gg)
var cXR=_mz(z,'a',['bind:click',2,'customClass',1,'name',2],[],e,s,gg)
_(oVR,cXR)
var fWR=_v()
_(oVR,fWR)
if(_oz(z,5,e,s,gg)){fWR.wxVkey=1
}
fWR.wxXCkey=1
_(xUR,oVR)
var hYR=_mz(z,'b',['bind:confirm',6,'msg',1,'show',2,'title',3],[],e,s,gg)
_(xUR,hYR)
_(r,xUR)
return r
}
e_[x[79]]={f:m75,j:[],i:[],ti:[],ic:[]}
d_[x[80]]={}
var m76=function(e,s,r,gg){
var z=gz$gwx30_77()
var c1R=_n('view')
_rz(z,c1R,'class',0,e,s,gg)
var o2R=_v()
_(c1R,o2R)
var l3R=function(t5R,a4R,e6R,gg){
var o8R=_n('a')
_rz(z,o8R,'detail',3,t5R,a4R,gg)
_(e6R,o8R)
return e6R
}
o2R.wxXCkey=4
_2z(z,1,l3R,e,s,gg,o2R,'item','index','{{ item.id }}')
var x9R=_n('b')
_rz(z,x9R,'price',4,e,s,gg)
_(c1R,x9R)
_(r,c1R)
return r
}
e_[x[80]]={f:m76,j:[],i:[],ti:[],ic:[]}
d_[x[81]]={}
var m77=function(e,s,r,gg){
var z=gz$gwx30_78()
var fAS=_n('view')
_rz(z,fAS,'class',0,e,s,gg)
var cES=_mz(z,'a',['customClass',1,'label',1,'needCopy',2,'value',3],[],e,s,gg)
_(fAS,cES)
var oFS=_mz(z,'a',['label',5,'value',1],[],e,s,gg)
_(fAS,oFS)
var cBS=_v()
_(fAS,cBS)
if(_oz(z,7,e,s,gg)){cBS.wxVkey=1
var lGS=_mz(z,'a',['label',8,'value',1],[],e,s,gg)
_(cBS,lGS)
}
var hCS=_v()
_(fAS,hCS)
if(_oz(z,10,e,s,gg)){hCS.wxVkey=1
var aHS=_mz(z,'a',['label',11,'value',1],[],e,s,gg)
_(hCS,aHS)
}
var oDS=_v()
_(fAS,oDS)
if(_oz(z,13,e,s,gg)){oDS.wxVkey=1
var tIS=_mz(z,'a',['label',14,'value',1],[],e,s,gg)
_(oDS,tIS)
}
cBS.wxXCkey=1
cBS.wxXCkey=3
hCS.wxXCkey=1
hCS.wxXCkey=3
oDS.wxXCkey=1
oDS.wxXCkey=3
_(r,fAS)
return r
}
e_[x[81]]={f:m77,j:[],i:[],ti:[],ic:[]}
d_[x[82]]={}
var m78=function(e,s,r,gg){
var z=gz$gwx30_79()
var bKS=_v()
_(r,bKS)
if(_oz(z,0,e,s,gg)){bKS.wxVkey=1
var oLS=_v()
_(bKS,oLS)
if(_oz(z,1,e,s,gg)){oLS.wxVkey=1
}
oLS.wxXCkey=1
}
bKS.wxXCkey=1
return r
}
e_[x[82]]={f:m78,j:[],i:[],ti:[],ic:[]}
d_[x[83]]={}
var m79=function(e,s,r,gg){
var z=gz$gwx30_80()
var oNS=_mz(z,'a',['bind:click',0,'center',1,'isLink',1,'title',2,'titleWidth',3],[],e,s,gg)
_(r,oNS)
return r
}
e_[x[83]]={f:m79,j:[],i:[],ti:[],ic:[]}
d_[x[84]]={}
var m80=function(e,s,r,gg){
var z=gz$gwx30_81()
var cPS=_mz(z,'a',['bigPriceStyle',0,'originPrice',1,'price',1,'priceStype',2],[],e,s,gg)
_(r,cPS)
return r
}
e_[x[84]]={f:m80,j:[],i:[],ti:[],ic:[]}
d_[x[85]]={}
var m81=function(e,s,r,gg){
var z=gz$gwx30_82()
var oRS=_n('view')
_rz(z,oRS,'class',0,e,s,gg)
var cSS=_n('view')
_rz(z,cSS,'hidden',1,e,s,gg)
var oTS=_n('view')
_rz(z,oTS,'class',2,e,s,gg)
var lUS=_mz(z,'e',['customClass',3,'name',1],[],e,s,gg)
_(oTS,lUS)
var aVS=_v()
_(oTS,aVS)
var tWS=function(bYS,eXS,oZS,gg){
var o2S=_n('b')
_rz(z,o2S,'detail',7,bYS,eXS,gg)
_(oZS,o2S)
return oZS
}
aVS.wxXCkey=4
_2z(z,5,tWS,e,s,gg,aVS,'item','index','index')
var f3S=_n('c')
_rz(z,f3S,'price',8,e,s,gg)
_(oTS,f3S)
_(cSS,oTS)
var c4S=_mz(z,'d',['bind:select',9,'coupon',1,'disableCoupons',2,'enableCoupons',3],[],e,s,gg)
_(cSS,c4S)
var h5S=_n('view')
_rz(z,h5S,'class',13,e,s,gg)
var o6S=_mz(z,'f',['bind:change',14,'label',1,'placeholder',2,'value',3],[],e,s,gg)
_(h5S,o6S)
var c7S=_mz(z,'f',['bind:change',18,'errorMessage',1,'label',2,'placeholder',3,'value',4],[],e,s,gg)
_(h5S,c7S)
_(cSS,h5S)
var o8S=_n('c')
_rz(z,o8S,'price',23,e,s,gg)
_(cSS,o8S)
var l9S=_n('view')
_rz(z,l9S,'class',24,e,s,gg)
var a0S=_n('c')
_rz(z,a0S,'price',25,e,s,gg)
_(l9S,a0S)
var tAT=_mz(z,'form',['bindsubmit',26,'reportSubmit',1],[],e,s,gg)
var eBT=_mz(z,'a',['customClass',28,'round',1,'type',2],[],e,s,gg)
_(tAT,eBT)
_(l9S,tAT)
_(cSS,l9S)
_(oRS,cSS)
var bCT=_n('g')
_rz(z,bCT,'id',31,e,s,gg)
_(oRS,bCT)
_(r,oRS)
var oDT=_n('h')
_rz(z,oDT,'noAutoAuth',32,e,s,gg)
_(r,oDT)
return r
}
e_[x[85]]={f:m81,j:[],i:[],ti:[],ic:[]}
d_[x[86]]={}
var m82=function(e,s,r,gg){
var z=gz$gwx30_83()
var oFT=_n('view')
_rz(z,oFT,'class',0,e,s,gg)
var fGT=_v()
_(oFT,fGT)
if(_oz(z,1,e,s,gg)){fGT.wxVkey=1
var cHT=_mz(z,'a',['size',2,'textSize',1],[],e,s,gg)
_(fGT,cHT)
}
else if(_oz(z,4,e,s,gg)){fGT.wxVkey=2
}
fGT.wxXCkey=1
fGT.wxXCkey=3
_(r,oFT)
return r
}
e_[x[86]]={f:m82,j:[],i:[],ti:[],ic:[]}
d_[x[87]]={}
var m83=function(e,s,r,gg){
var z=gz$gwx30_84()
var oJT=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oLT=_n('slot')
_(oJT,oLT)
var cKT=_v()
_(oJT,cKT)
if(_oz(z,2,e,s,gg)){cKT.wxVkey=1
}
cKT.wxXCkey=1
_(r,oJT)
return r
}
e_[x[87]]={f:m83,j:[],i:[],ti:[],ic:[]}
d_[x[88]]={}
var m84=function(e,s,r,gg){
var z=gz$gwx30_85()
var aNT=_n('view')
_rz(z,aNT,'class',0,e,s,gg)
var tOT=_v()
_(aNT,tOT)
if(_oz(z,1,e,s,gg)){tOT.wxVkey=1
}
var ePT=_v()
_(aNT,ePT)
if(_oz(z,2,e,s,gg)){ePT.wxVkey=1
var bQT=_mz(z,'a',['catchtap',3,'customClass',1,'round',2,'size',3,'type',4],[],e,s,gg)
_(ePT,bQT)
}
tOT.wxXCkey=1
ePT.wxXCkey=1
ePT.wxXCkey=3
_(r,aNT)
return r
}
e_[x[88]]={f:m84,j:[],i:[],ti:[],ic:[]}
d_[x[89]]={}
var m85=function(e,s,r,gg){
var z=gz$gwx30_86()
var xST=_n('view')
_rz(z,xST,'class',0,e,s,gg)
var oTT=_v()
_(xST,oTT)
if(_oz(z,1,e,s,gg)){oTT.wxVkey=1
}
var cYT=_n('view')
_rz(z,cYT,'class',2,e,s,gg)
var oZT=_v()
_(cYT,oZT)
if(_oz(z,3,e,s,gg)){oZT.wxVkey=1
}
var l1T=_n('view')
_rz(z,l1T,'class',4,e,s,gg)
var a2T=_v()
_(l1T,a2T)
if(_oz(z,5,e,s,gg)){a2T.wxVkey=1
}
var t3T=_v()
_(l1T,t3T)
if(_oz(z,6,e,s,gg)){t3T.wxVkey=1
}
var e4T=_v()
_(l1T,e4T)
if(_oz(z,7,e,s,gg)){e4T.wxVkey=1
}
a2T.wxXCkey=1
t3T.wxXCkey=1
e4T.wxXCkey=1
_(cYT,l1T)
oZT.wxXCkey=1
_(xST,cYT)
var fUT=_v()
_(xST,fUT)
if(_oz(z,8,e,s,gg)){fUT.wxVkey=1
var b5T=_mz(z,'a',['bindchange',9,'class',1,'max',2,'min',3,'stepper',4],[],e,s,gg)
_(fUT,b5T)
}
var cVT=_v()
_(xST,cVT)
if(_oz(z,14,e,s,gg)){cVT.wxVkey=1
}
var hWT=_v()
_(xST,hWT)
if(_oz(z,15,e,s,gg)){hWT.wxVkey=1
}
var oXT=_v()
_(xST,oXT)
if(_oz(z,16,e,s,gg)){oXT.wxVkey=1
var o6T=_mz(z,'b',['activeColor',17,'bind:change',1,'checked',2,'class',3],[],e,s,gg)
_(oXT,o6T)
}
oTT.wxXCkey=1
fUT.wxXCkey=1
fUT.wxXCkey=3
cVT.wxXCkey=1
hWT.wxXCkey=1
oXT.wxXCkey=1
oXT.wxXCkey=3
_(r,xST)
return r
}
e_[x[89]]={f:m85,j:[],i:[],ti:[],ic:[]}
d_[x[90]]={}
var m86=function(e,s,r,gg){
var z=gz$gwx30_87()
var o8T=_n('a')
var f9T=_v()
_(o8T,f9T)
var c0T=function(oBU,hAU,cCU,gg){
var lEU=_mz(z,'b',['active',2,'icon',1,'text',2,'url',3],[],oBU,hAU,gg)
_(cCU,lEU)
return cCU
}
f9T.wxXCkey=4
_2z(z,0,c0T,e,s,gg,f9T,'item','index','{{ index }}')
_(r,o8T)
return r
}
e_[x[90]]={f:m86,j:[],i:[],ti:[],ic:[]}
d_[x[91]]={}
var m87=function(e,s,r,gg){
var z=gz$gwx30_88()
var tGU=_mz(z,'a',['backgroundColor',0,'color',1,'leftIcon',1,'text',2],[],e,s,gg)
_(r,tGU)
return r
}
e_[x[91]]={f:m87,j:[],i:[],ti:[],ic:[]}
d_[x[92]]={}
var m88=function(e,s,r,gg){
var z=gz$gwx30_89()
var bIU=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var oJU=_mz(z,'a',['customClass',2,'name',1],[],e,s,gg)
_(bIU,oJU)
_(r,bIU)
return r
}
e_[x[92]]={f:m88,j:[],i:[],ti:[],ic:[]}
d_[x[93]]={}
var m89=function(e,s,r,gg){
var z=gz$gwx30_90()
var oLU=_mz(z,'view',['catchtap',0,'class',1],[],e,s,gg)
var fMU=_v()
_(oLU,fMU)
if(_oz(z,2,e,s,gg)){fMU.wxVkey=1
}
var cQU=_n('view')
_rz(z,cQU,'class',3,e,s,gg)
var lSU=_v()
_(cQU,lSU)
var aTU=function(eVU,tUU,bWU,gg){
var xYU=_v()
_(bWU,xYU)
if(_oz(z,7,eVU,tUU,gg)){xYU.wxVkey=1
var oZU=_mz(z,'a',['detail',8,'orderNo',1,'showRefund',2],[],eVU,tUU,gg)
_(xYU,oZU)
}
xYU.wxXCkey=1
xYU.wxXCkey=3
return bWU
}
lSU.wxXCkey=4
_2z(z,5,aTU,e,s,gg,lSU,'goods','index','{{ goods.itemId }}')
var oRU=_v()
_(cQU,oRU)
if(_oz(z,11,e,s,gg)){oRU.wxVkey=1
}
oRU.wxXCkey=1
_(oLU,cQU)
var cNU=_v()
_(oLU,cNU)
if(_oz(z,12,e,s,gg)){cNU.wxVkey=1
}
var hOU=_v()
_(oLU,hOU)
if(_oz(z,13,e,s,gg)){hOU.wxVkey=1
}
var oPU=_v()
_(oLU,oPU)
if(_oz(z,14,e,s,gg)){oPU.wxVkey=1
var f1U=_mz(z,'b',['catchtap',15,'customClass',1,'plain',2,'round',3,'size',4,'type',5],[],e,s,gg)
_(oPU,f1U)
}
fMU.wxXCkey=1
cNU.wxXCkey=1
hOU.wxXCkey=1
oPU.wxXCkey=1
oPU.wxXCkey=3
_(r,oLU)
return r
}
e_[x[93]]={f:m89,j:[],i:[],ti:[],ic:[]}
d_[x[94]]={}
d_[x[94]]["$cashier"]=function(e,s,r,gg){
var z=gz$gwx30_91()
var b=x[94]+':$cashier'
r.wxVkey=b
gg.f=$gdc(f_["./packages/groupbuying/components/pay/cashier/index.wxml"],"",1)
if(p_[b]){_wl(b,x[94]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var oD=_v()
_(oB,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_mz(z,'button',['catchtap',6,'class',1,'data-component-id',2,'data-enable',3,'data-index',4,'data-pay-channel',5,'data-pay-channel-name',6,'data-value-card-no',7,'disabled',8,'openType',9],[],hG,cF,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,16,hG,cF,gg)){lK.wxVkey=1
}
lK.wxXCkey=1
_(oH,oJ)
return oH
}
oD.wxXCkey=2
_2z(z,4,fE,e,s,gg,oD,'item','index','{{ index }}-{{ item.pay_channel_name }}')
var xC=_v()
_(oB,xC)
if(_oz(z,17,e,s,gg)){xC.wxVkey=1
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
var m90=function(e,s,r,gg){
var z=gz$gwx30_91()
return r
}
e_[x[94]]={f:m90,j:[],i:[],ti:[],ic:[]}
d_[x[95]]={}
var m91=function(e,s,r,gg){
var z=gz$gwx30_92()
var o4U=_mz(z,'a',['bind:close',0,'customClass',1,'overlayStyle',1,'position',2,'show',3,'zIndex',4],[],e,s,gg)
_(r,o4U)
var c5U=_mz(z,'a',['closeOnClickOverlay',6,'customClass',1,'show',2,'zIndex',3],[],e,s,gg)
_(r,c5U)
return r
}
e_[x[95]]={f:m91,j:[],i:[],ti:[],ic:[]}
d_[x[96]]={}
var m92=function(e,s,r,gg){
var z=gz$gwx30_93()
return r
}
e_[x[96]]={f:m92,j:[],i:[],ti:[],ic:[]}
d_[x[97]]={}
var m93=function(e,s,r,gg){
var z=gz$gwx30_94()
return r
}
e_[x[97]]={f:m93,j:[],i:[],ti:[],ic:[]}
d_[x[98]]={}
var m94=function(e,s,r,gg){
var z=gz$gwx30_95()
var t9U=_n('slot')
_(r,t9U)
return r
}
e_[x[98]]={f:m94,j:[],i:[],ti:[],ic:[]}
d_[x[99]]={}
var m95=function(e,s,r,gg){
var z=gz$gwx30_96()
var bAV=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var oBV=_n('slot')
_(bAV,oBV)
_(r,bAV)
return r
}
e_[x[99]]={f:m95,j:[],i:[],ti:[],ic:[]}
d_[x[100]]={}
var m96=function(e,s,r,gg){
var z=gz$gwx30_97()
return r
}
e_[x[100]]={f:m96,j:[],i:[],ti:[],ic:[]}
d_[x[101]]={}
var m97=function(e,s,r,gg){
var z=gz$gwx30_98()
var fEV=_v()
_(r,fEV)
if(_oz(z,0,e,s,gg)){fEV.wxVkey=1
var hGV=_mz(z,'a',['isFromBuyer',1,'listStyle',1,'state',2],[],e,s,gg)
_(fEV,hGV)
}
var cFV=_v()
_(r,cFV)
if(_oz(z,4,e,s,gg)){cFV.wxVkey=1
var oHV=_n('b')
_rz(z,oHV,'active',5,e,s,gg)
_(cFV,oHV)
}
var cIV=_n('c')
_rz(z,cIV,'id',6,e,s,gg)
_(r,cIV)
var oJV=_n('d')
_rz(z,oJV,'id',7,e,s,gg)
_(r,oJV)
fEV.wxXCkey=1
fEV.wxXCkey=3
cFV.wxXCkey=1
cFV.wxXCkey=3
return r
}
e_[x[101]]={f:m97,j:[],i:[],ti:[],ic:[]}
d_[x[102]]={}
var m98=function(e,s,r,gg){
var z=gz$gwx30_99()
return r
}
e_[x[102]]={f:m98,j:[],i:[],ti:[],ic:[]}
d_[x[103]]={}
var m99=function(e,s,r,gg){
var z=gz$gwx30_100()
var tMV=_mz(z,'b',['fixedBottom',0,'pageBgColor',1],[],e,s,gg)
var eNV=_n('view')
_rz(z,eNV,'class',2,e,s,gg)
var oPV=_n('a')
_rz(z,oPV,'html',3,e,s,gg)
_(eNV,oPV)
var bOV=_v()
_(eNV,bOV)
if(_oz(z,4,e,s,gg)){bOV.wxVkey=1
var xQV=_mz(z,'c',['bind:closeAccountLogin',5,'bind:loginSuccess',1,'show',2],[],e,s,gg)
_(bOV,xQV)
}
var oRV=_n('d')
_rz(z,oRV,'id',8,e,s,gg)
_(eNV,oRV)
bOV.wxXCkey=1
bOV.wxXCkey=3
_(tMV,eNV)
_(r,tMV)
return r
}
e_[x[103]]={f:m99,j:[],i:[],ti:[],ic:[]}
d_[x[104]]={}
var m100=function(e,s,r,gg){
var z=gz$gwx30_101()
var cTV=e_[x[104]].i
_ai(cTV,x[105],e_,x[104],1,1)
var hUV=_v()
_(r,hUV)
var oVV=_oz(z,1,e,s,gg)
var cWV=_gd(x[104],oVV,e_,d_)
if(cWV){
var oXV=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
hUV.wxXCkey=3
cWV(oXV,oXV,hUV,gg)
gg.f=cur_globalf
}
else _w(oVV,x[104],1,68)
var lYV=_n('view')
_rz(z,lYV,'hidden',2,e,s,gg)
var aZV=_mz(z,'van-button',['bind:click',3,'block',1,'customClass',2,'size',3,'type',4],[],e,s,gg)
_(lYV,aZV)
var t1V=_n('van-toast')
_rz(z,t1V,'id',8,e,s,gg)
_(lYV,t1V)
var e2V=_mz(z,'zan-pay',['bind:cashierclose',9,'bind:init',1,'bind:navigate',2,'bind:paysuccess',3],[],e,s,gg)
_(lYV,e2V)
_(r,lYV)
var b3V=_n('inject-protocol')
_rz(z,b3V,'noAutoAuth',13,e,s,gg)
_(r,b3V)
cTV.pop()
return r
}
e_[x[104]]={f:m100,j:[],i:[],ti:[x[105]],ic:[]}
d_[x[106]]={}
var m101=function(e,s,r,gg){
var z=gz$gwx30_102()
var x5V=_n('b')
_rz(z,x5V,'class',0,e,s,gg)
var o6V=_v()
_(x5V,o6V)
if(_oz(z,1,e,s,gg)){o6V.wxVkey=1
var f7V=_n('a')
_rz(z,f7V,'bind:click',2,e,s,gg)
_(o6V,f7V)
}
var c8V=_n('view')
_rz(z,c8V,'class',3,e,s,gg)
var h9V=_n('view')
_rz(z,h9V,'class',4,e,s,gg)
var o0V=_n('e')
_rz(z,o0V,'class',5,e,s,gg)
var cAW=_mz(z,'f',['bindchange',6,'label',1,'placeholder',2,'value',3],[],e,s,gg)
_(o0V,cAW)
var oBW=_mz(z,'f',['catchtap',10,'isLink',1,'label',2,'placeholder',3,'readonly',4,'value',5],[],e,s,gg)
_(o0V,oBW)
var lCW=_n('view')
_rz(z,lCW,'catchtap',16,e,s,gg)
var aDW=_mz(z,'f',['isLink',17,'label',1,'placeholder',2,'readonly',3,'value',4],[],e,s,gg)
_(lCW,aDW)
_(o0V,lCW)
var tEW=_mz(z,'f',['bindchange',22,'label',1,'placeholder',2,'value',3],[],e,s,gg)
_(o0V,tEW)
_(h9V,o0V)
var eFW=_mz(z,'d',['bind:click',26,'block',1,'disabled',2,'type',3],[],e,s,gg)
_(h9V,eFW)
_(c8V,h9V)
var bGW=_mz(z,'g',['bind:click-overlay',30,'position',1,'show',2],[],e,s,gg)
var oHW=_mz(z,'c',['areaList',33,'bind:cancel',1,'bind:confirm',2,'id',3,'value',4],[],e,s,gg)
_(bGW,oHW)
_(c8V,bGW)
var xIW=_n('h')
_rz(z,xIW,'id',38,e,s,gg)
_(c8V,xIW)
_(x5V,c8V)
o6V.wxXCkey=1
o6V.wxXCkey=3
_(r,x5V)
return r
}
e_[x[106]]={f:m101,j:[],i:[],ti:[],ic:[]}
d_[x[107]]={}
var m102=function(e,s,r,gg){
var z=gz$gwx30_103()
var fKW=_mz(z,'a',['class',0,'forbidCopyright',1],[],e,s,gg)
var cLW=_n('view')
_rz(z,cLW,'class',2,e,s,gg)
var hMW=_v()
_(cLW,hMW)
if(_oz(z,3,e,s,gg)){hMW.wxVkey=1
var oNW=_mz(z,'b',['bindtap:vm',4,'class',1],[],e,s,gg)
_(hMW,oNW)
}
var cOW=_n('c')
_rz(z,cOW,'id',6,e,s,gg)
_(cLW,cOW)
hMW.wxXCkey=1
hMW.wxXCkey=3
_(fKW,cLW)
_(r,fKW)
return r
}
e_[x[107]]={f:m102,j:[],i:[],ti:[],ic:[]}
d_[x[108]]={}
var m103=function(e,s,r,gg){
var z=gz$gwx30_104()
var lQW=_mz(z,'view',['bindtap',0,'class',1,'data-headerid',1,'data-kdt-id',2],[],e,s,gg)
var aRW=_v()
_(lQW,aRW)
if(_oz(z,4,e,s,gg)){aRW.wxVkey=1
}
var tSW=_mz(z,'a',['color',5,'name',1,'size',2],[],e,s,gg)
_(lQW,tSW)
aRW.wxXCkey=1
_(r,lQW)
return r
}
e_[x[108]]={f:m103,j:[],i:[],ti:[],ic:[]}
d_[x[109]]={}
var m104=function(e,s,r,gg){
var z=gz$gwx30_105()
var bUW=_n('f')
_rz(z,bUW,'class',0,e,s,gg)
var oVW=_n('view')
_rz(z,oVW,'class',1,e,s,gg)
var oXW=_n('view')
_rz(z,oXW,'class',2,e,s,gg)
var fYW=_v()
_(oXW,fYW)
if(_oz(z,3,e,s,gg)){fYW.wxVkey=1
var cZW=_mz(z,'a',['color',4,'name',1,'size',2],[],e,s,gg)
_(fYW,cZW)
}
else{fYW.wxVkey=2
var h1W=_mz(z,'a',['color',8,'name',1,'size',2],[],e,s,gg)
_(fYW,h1W)
}
fYW.wxXCkey=1
fYW.wxXCkey=3
fYW.wxXCkey=3
_(oVW,oXW)
var xWW=_v()
_(oVW,xWW)
if(_oz(z,11,e,s,gg)){xWW.wxVkey=1
var o2W=_n('view')
var c3W=_v()
_(o2W,c3W)
if(_oz(z,12,e,s,gg)){c3W.wxVkey=1
var o4W=_n('view')
_rz(z,o4W,'class',13,e,s,gg)
var l5W=_v()
_(o4W,l5W)
if(_oz(z,14,e,s,gg)){l5W.wxVkey=1
var a6W=_n('view')
var e8W=_v()
_(a6W,e8W)
var b9W=function(xAX,o0W,oBX,gg){
var cDX=_mz(z,'b',['detail',16,'headerid',1],[],xAX,o0W,gg)
_(oBX,cDX)
return oBX
}
e8W.wxXCkey=4
_2z(z,15,b9W,e,s,gg,e8W,'item','index','')
var t7W=_v()
_(a6W,t7W)
if(_oz(z,18,e,s,gg)){t7W.wxVkey=1
}
t7W.wxXCkey=1
_(l5W,a6W)
}
else{l5W.wxVkey=2
var hEX=_v()
_(l5W,hEX)
if(_oz(z,20,e,s,gg)){hEX.wxVkey=1
}
hEX.wxXCkey=1
}
l5W.wxXCkey=1
l5W.wxXCkey=3
_(c3W,o4W)
}
else{c3W.wxVkey=2
var oFX=_v()
_(c3W,oFX)
if(_oz(z,22,e,s,gg)){oFX.wxVkey=1
}
oFX.wxXCkey=1
}
c3W.wxXCkey=1
c3W.wxXCkey=3
_(xWW,o2W)
}
else{xWW.wxVkey=2
var cGX=_mz(z,'c',['customClass',24,'size',1],[],e,s,gg)
_(xWW,cGX)
}
var oHX=_mz(z,'d',['bind:close',26,'customClass',1,'overlay',2,'show',3],[],e,s,gg)
var lIX=_mz(z,'e',['bind:click',30,'round',1,'size',2,'type',3],[],e,s,gg)
_(oHX,lIX)
_(oVW,oHX)
xWW.wxXCkey=1
xWW.wxXCkey=3
xWW.wxXCkey=3
_(bUW,oVW)
_(r,bUW)
return r
}
e_[x[109]]={f:m104,j:[],i:[],ti:[],ic:[]}
d_[x[110]]={}
d_[x[110]]["empty-page"]=function(e,s,r,gg){
var z=gz$gwx30_106()
var b=x[110]+':empty-page'
r.wxVkey=b
gg.f=$gdc(f_["./packages/groupbuying/my-profit/common/empty/index.wxml"],"",1)
if(p_[b]){_wl(b,x[110]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m105=function(e,s,r,gg){
var z=gz$gwx30_106()
return r
}
e_[x[110]]={f:m105,j:[],i:[],ti:[],ic:[]}
d_[x[111]]={}
var m106=function(e,s,r,gg){
var z=gz$gwx30_107()
var eLX=_n('a')
_rz(z,eLX,'class',0,e,s,gg)
var bMX=_n('view')
_rz(z,bMX,'class',1,e,s,gg)
var oNX=_mz(z,'view',['catchtap',2,'class',1],[],e,s,gg)
var xOX=_n('c')
var oPX=_mz(z,'d',['customClass',4,'span',1],[],e,s,gg)
_(xOX,oPX)
var fQX=_n('d')
_rz(z,fQX,'span',6,e,s,gg)
_(xOX,fQX)
_(oNX,xOX)
var cRX=_mz(z,'e',['customClass',7,'name',1],[],e,s,gg)
_(oNX,cRX)
_(bMX,oNX)
var hSX=_n('view')
_rz(z,hSX,'class',9,e,s,gg)
var oTX=_mz(z,'f',['bindtap',10,'isLink',1,'title',2],[],e,s,gg)
_(hSX,oTX)
var cUX=_mz(z,'f',['bindtap',13,'isLink',1,'title',2],[],e,s,gg)
_(hSX,cUX)
var oVX=_mz(z,'f',['bindtap',16,'customClass',1,'isLink',2,'title',3],[],e,s,gg)
var lWX=_v()
_(oVX,lWX)
if(_oz(z,20,e,s,gg)){lWX.wxVkey=1
}
lWX.wxXCkey=1
_(hSX,oVX)
_(bMX,hSX)
_(eLX,bMX)
_(r,eLX)
var aXX=_n('b')
_rz(z,aXX,'active',21,e,s,gg)
_(r,aXX)
var tYX=_n('g')
_rz(z,tYX,'id',22,e,s,gg)
_(r,tYX)
return r
}
e_[x[111]]={f:m106,j:[],i:[],ti:[],ic:[]}
d_[x[112]]={}
var m107=function(e,s,r,gg){
var z=gz$gwx30_108()
var b1X=_mz(z,'scroll-view',['bindscrolltolower',0,'scrollY',1,'style',1],[],e,s,gg)
var x3X=_v()
_(b1X,x3X)
var o4X=function(c6X,f5X,h7X,gg){
var c9X=_mz(z,'a',['detail',6,'goodsList',1,'isBuyer',2,'isVerify',3,'orderNo',4,'orderTime',5,'price',6,'profit',7,'state',8],[],c6X,f5X,gg)
_(h7X,c9X)
return h7X
}
x3X.wxXCkey=4
_2z(z,4,o4X,e,s,gg,x3X,'order','index','{{ index }}')
var o2X=_v()
_(b1X,o2X)
if(_oz(z,15,e,s,gg)){o2X.wxVkey=1
var o0X=_n('b')
_rz(z,o0X,'type',16,e,s,gg)
_(o2X,o0X)
}
o2X.wxXCkey=1
o2X.wxXCkey=3
_(r,b1X)
var lAY=_n('c')
_rz(z,lAY,'id',17,e,s,gg)
_(r,lAY)
var aBY=_n('d')
_rz(z,aBY,'id',18,e,s,gg)
_(r,aBY)
var tCY=_n('e')
_rz(z,tCY,'noAutoAuth',19,e,s,gg)
_(r,tCY)
return r
}
e_[x[112]]={f:m107,j:[],i:[],ti:[],ic:[]}
d_[x[113]]={}
var m108=function(e,s,r,gg){
var z=gz$gwx30_109()
var bEY=_n('view')
_rz(z,bEY,'class',0,e,s,gg)
var oFY=_mz(z,'a',['active',1,'bind:change',1,'class',2,'customClass',3,'type',4],[],e,s,gg)
var xGY=_n('b')
_rz(z,xGY,'title',6,e,s,gg)
_(oFY,xGY)
var oHY=_n('b')
_rz(z,oHY,'title',7,e,s,gg)
_(oFY,oHY)
_(bEY,oFY)
var fIY=_n('c')
var cJY=_mz(z,'d',['bind:change',8,'placeholder',1,'value',2],[],e,s,gg)
_(fIY,cJY)
_(bEY,fIY)
var hKY=_mz(z,'e',['block',11,'catchtap',1,'loading',2,'type',3],[],e,s,gg)
_(bEY,hKY)
var oLY=_n('f')
_rz(z,oLY,'id',15,e,s,gg)
_(bEY,oLY)
_(r,bEY)
return r
}
e_[x[113]]={f:m108,j:[],i:[],ti:[],ic:[]}
d_[x[114]]={}
var m109=function(e,s,r,gg){
var z=gz$gwx30_110()
var oNY=_n('view')
_rz(z,oNY,'class',0,e,s,gg)
var tQY=_n('a')
var eRY=_mz(z,'b',['bind:click',1,'data-account',1,'isLink',2,'title',3,'titleClass',4],[],e,s,gg)
_(tQY,eRY)
_(oNY,tQY)
var lOY=_v()
_(oNY,lOY)
if(_oz(z,6,e,s,gg)){lOY.wxVkey=1
var bSY=_n('a')
_rz(z,bSY,'customClass',7,e,s,gg)
var oTY=_mz(z,'b',['bind:click',8,'data-account',1,'isLink',2,'title',3,'titleClass',4],[],e,s,gg)
_(bSY,oTY)
_(lOY,bSY)
}
var aPY=_v()
_(oNY,aPY)
if(_oz(z,13,e,s,gg)){aPY.wxVkey=1
}
var xUY=_mz(z,'c',['actions',14,'bind:cancel',1,'bind:close',2,'bind:select',3,'cancelText',4,'show',5],[],e,s,gg)
_(oNY,xUY)
lOY.wxXCkey=1
lOY.wxXCkey=3
aPY.wxXCkey=1
_(r,oNY)
var oVY=_n('d')
_rz(z,oVY,'noAutoAuth',20,e,s,gg)
_(r,oVY)
return r
}
e_[x[114]]={f:m109,j:[],i:[],ti:[],ic:[]}
d_[x[115]]={}
var m110=function(e,s,r,gg){
var z=gz$gwx30_111()
var cXY=_n('view')
var hYY=_n('a')
var oZY=_n('b')
_(hYY,oZY)
var c1Y=_n('b')
_(hYY,c1Y)
var o2Y=_n('b')
_(hYY,o2Y)
_(cXY,hYY)
var l3Y=_mz(z,'c',['bind:click',0,'size',1,'type',1],[],e,s,gg)
_(cXY,l3Y)
_(r,cXY)
var a4Y=_n('d')
_rz(z,a4Y,'id',3,e,s,gg)
_(r,a4Y)
var t5Y=_n('e')
_rz(z,t5Y,'noAutoAuth',4,e,s,gg)
_(r,t5Y)
return r
}
e_[x[115]]={f:m110,j:[],i:[],ti:[],ic:[]}
d_[x[116]]={}
d_[x[116]]["income-item"]=function(e,s,r,gg){
var z=gz$gwx30_112()
var b=x[116]+':income-item'
r.wxVkey=b
gg.f=$gdc(f_["./packages/groupbuying/my-profit/withdraw/income-detail/components/income-item.wxml"],"",1)
if(p_[b]){_wl(b,x[116]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m111=function(e,s,r,gg){
var z=gz$gwx30_112()
return r
}
e_[x[116]]={f:m111,j:[],i:[],ti:[],ic:[]}
d_[x[117]]={}
var m112=function(e,s,r,gg){
var z=gz$gwx30_113()
var o8Y=e_[x[117]].i
_ai(o8Y,x[118],e_,x[117],1,1)
_ai(o8Y,x[119],e_,x[117],1,46)
var x9Y=_v()
_(r,x9Y)
if(_oz(z,0,e,s,gg)){x9Y.wxVkey=1
var o0Y=_v()
_(x9Y,o0Y)
var fAZ=function(hCZ,cBZ,oDZ,gg){
var oFZ=_v()
_(oDZ,oFZ)
var lGZ=_oz(z,4,hCZ,cBZ,gg)
var aHZ=_gd(x[117],lGZ,e_,d_)
if(aHZ){
var tIZ=_1z(z,3,hCZ,cBZ,gg) || {}
var cur_globalf=gg.f
oFZ.wxXCkey=3
aHZ(tIZ,tIZ,oFZ,gg)
gg.f=cur_globalf
}
else _w(lGZ,x[117],1,159)
return oDZ
}
o0Y.wxXCkey=2
_2z(z,1,fAZ,e,s,gg,o0Y,'item','index','{{index}}')
}
else{x9Y.wxVkey=2
var eJZ=_v()
_(x9Y,eJZ)
var bKZ=_oz(z,7,e,s,gg)
var oLZ=_gd(x[117],bKZ,e_,d_)
if(oLZ){
var xMZ=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
eJZ.wxXCkey=3
oLZ(xMZ,xMZ,eJZ,gg)
gg.f=cur_globalf
}
else _w(bKZ,x[117],1,298)
}
var oNZ=_n('inject-protocol')
_rz(z,oNZ,'noAutoAuth',8,e,s,gg)
_(r,oNZ)
x9Y.wxXCkey=1
o8Y.pop()
o8Y.pop()
return r
}
e_[x[117]]={f:m112,j:[],i:[],ti:[x[118],x[119]],ic:[]}
d_[x[120]]={}
var m113=function(e,s,r,gg){
var z=gz$gwx30_114()
var cPZ=_n('a')
_rz(z,cPZ,'class',0,e,s,gg)
var hQZ=_n('view')
_rz(z,hQZ,'class',1,e,s,gg)
var oRZ=_n('b')
_rz(z,oRZ,'customClass',2,e,s,gg)
var cSZ=_mz(z,'c',['title',3,'value',1],[],e,s,gg)
_(oRZ,cSZ)
var oTZ=_n('c')
_rz(z,oTZ,'title',5,e,s,gg)
_(oRZ,oTZ)
_(hQZ,oRZ)
var lUZ=_n('b')
_rz(z,lUZ,'customClass',6,e,s,gg)
var aVZ=_mz(z,'c',['bind:click',7,'isLink',1,'title',2,'value',3],[],e,s,gg)
_(lUZ,aVZ)
_(hQZ,lUZ)
var tWZ=_mz(z,'d',['bindtap',11,'size',1,'type',2],[],e,s,gg)
_(hQZ,tWZ)
var eXZ=_mz(z,'e',['bind:cancel',14,'bind:confirm',1,'show',2,'showCancelButton',3,'title',4,'useSlot',5],[],e,s,gg)
_(hQZ,eXZ)
_(cPZ,hQZ)
var bYZ=_n('f')
_rz(z,bYZ,'id',20,e,s,gg)
_(cPZ,bYZ)
_(r,cPZ)
var oZZ=_mz(z,'g',['actions',21,'bind:cancel',1,'bind:close',2,'bind:select',3,'cancelText',4,'closeOnClickOverlay',5,'show',6],[],e,s,gg)
_(r,oZZ)
return r
}
e_[x[120]]={f:m113,j:[],i:[],ti:[],ic:[]}
d_[x[121]]={}
var m114=function(e,s,r,gg){
var z=gz$gwx30_115()
var o2Z=_n('a')
_rz(z,o2Z,'class',0,e,s,gg)
var f3Z=_n('view')
_rz(z,f3Z,'class',1,e,s,gg)
var c4Z=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var h5Z=_mz(z,'b',['size',4,'type',1],[],e,s,gg)
_(c4Z,h5Z)
_(f3Z,c4Z)
var o6Z=_n('c')
var c7Z=_mz(z,'d',['bind:click',6,'isLink',1,'title',2],[],e,s,gg)
_(o6Z,c7Z)
var o8Z=_mz(z,'d',['bind:click',9,'isLink',1,'title',2],[],e,s,gg)
_(o6Z,o8Z)
_(f3Z,o6Z)
_(o2Z,f3Z)
_(r,o2Z)
return r
}
e_[x[121]]={f:m114,j:[],i:[],ti:[],ic:[]}
d_[x[122]]={}
d_[x[122]]["withdraw-item"]=function(e,s,r,gg){
var z=gz$gwx30_116()
var b=x[122]+':withdraw-item'
r.wxVkey=b
gg.f=$gdc(f_["./packages/groupbuying/my-profit/withdraw/withdraw-record/components/withdraw-item.wxml"],"",1)
if(p_[b]){_wl(b,x[122]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m115=function(e,s,r,gg){
var z=gz$gwx30_116()
return r
}
e_[x[122]]={f:m115,j:[],i:[],ti:[],ic:[]}
d_[x[123]]={}
var m116=function(e,s,r,gg){
var z=gz$gwx30_117()
var tA1=e_[x[123]].i
_ai(tA1,x[124],e_,x[123],1,1)
_ai(tA1,x[119],e_,x[123],1,48)
var eB1=_v()
_(r,eB1)
if(_oz(z,0,e,s,gg)){eB1.wxVkey=1
var bC1=_v()
_(eB1,bC1)
var oD1=function(oF1,xE1,fG1,gg){
var hI1=_v()
_(fG1,hI1)
var oJ1=_oz(z,4,oF1,xE1,gg)
var cK1=_gd(x[123],oJ1,e_,d_)
if(cK1){
var oL1=_1z(z,3,oF1,xE1,gg) || {}
var cur_globalf=gg.f
hI1.wxXCkey=3
cK1(oL1,oL1,hI1,gg)
gg.f=cur_globalf
}
else _w(oJ1,x[123],1,163)
return fG1
}
bC1.wxXCkey=2
_2z(z,1,oD1,e,s,gg,bC1,'item','index','{{index}}')
}
else{eB1.wxVkey=2
var lM1=_v()
_(eB1,lM1)
var aN1=_oz(z,7,e,s,gg)
var tO1=_gd(x[123],aN1,e_,d_)
if(tO1){
var eP1=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
lM1.wxXCkey=3
tO1(eP1,eP1,lM1,gg)
gg.f=cur_globalf
}
else _w(aN1,x[123],1,306)
}
var bQ1=_n('inject-protocol')
_rz(z,bQ1,'noAutoAuth',8,e,s,gg)
_(r,bQ1)
eB1.wxXCkey=1
tA1.pop()
tA1.pop()
return r
}
e_[x[123]]={f:m116,j:[],i:[],ti:[x[124],x[119]],ic:[]}
d_[x[125]]={}
var m117=function(e,s,r,gg){
var z=gz$gwx30_118()
return r
}
e_[x[125]]={f:m117,j:[],i:[],ti:[],ic:[]}
d_[x[126]]={}
var m118=function(e,s,r,gg){
var z=gz$gwx30_119()
return r
}
e_[x[126]]={f:m118,j:[],i:[],ti:[],ic:[]}
d_[x[127]]={}
var m119=function(e,s,r,gg){
var z=gz$gwx30_120()
var fU1=_mz(z,'view',['catchtap',0,'class',1],[],e,s,gg)
var oX1=_n('view')
_rz(z,oX1,'class',2,e,s,gg)
var cY1=_v()
_(oX1,cY1)
if(_oz(z,3,e,s,gg)){cY1.wxVkey=1
}
else{cY1.wxVkey=2
var oZ1=_mz(z,'view',['catchtap',5,'class',1],[],e,s,gg)
var l11=_mz(z,'c',['customStyle',7,'name',1],[],e,s,gg)
_(oZ1,l11)
_(cY1,oZ1)
}
cY1.wxXCkey=1
cY1.wxXCkey=3
_(fU1,oX1)
var cV1=_v()
_(fU1,cV1)
if(_oz(z,9,e,s,gg)){cV1.wxVkey=1
}
var a21=_n('view')
_rz(z,a21,'class',10,e,s,gg)
var e41=_v()
_(a21,e41)
var b51=function(x71,o61,o81,gg){
var c01=_n('a')
_rz(z,c01,'goodsData',13,x71,o61,gg)
_(o81,c01)
return o81
}
e41.wxXCkey=4
_2z(z,11,b51,e,s,gg,e41,'item','index','{{ item.tradeItemId }}')
var t31=_v()
_(a21,t31)
if(_oz(z,14,e,s,gg)){t31.wxVkey=1
var hA2=_n('c')
_rz(z,hA2,'name',15,e,s,gg)
_(t31,hA2)
}
t31.wxXCkey=1
t31.wxXCkey=3
_(fU1,a21)
var oB2=_mz(z,'b',['bigPriceStyle',16,'price',1,'priceStyle',2],[],e,s,gg)
_(fU1,oB2)
var hW1=_v()
_(fU1,hW1)
if(_oz(z,19,e,s,gg)){hW1.wxVkey=1
var cC2=_mz(z,'d',['catchtap',20,'plain',1,'round',2,'size',3,'type',4],[],e,s,gg)
_(hW1,cC2)
}
else if(_oz(z,25,e,s,gg)){hW1.wxVkey=2
var oD2=_mz(z,'d',['plain',26,'round',1,'size',2,'type',3],[],e,s,gg)
_(hW1,oD2)
}
cV1.wxXCkey=1
hW1.wxXCkey=1
hW1.wxXCkey=3
hW1.wxXCkey=3
_(r,fU1)
return r
}
e_[x[127]]={f:m119,j:[],i:[],ti:[],ic:[]}
d_[x[128]]={}
var m120=function(e,s,r,gg){
var z=gz$gwx30_121()
var aF2=_n('view')
_rz(z,aF2,'class',0,e,s,gg)
var tG2=_v()
_(aF2,tG2)
if(_oz(z,1,e,s,gg)){tG2.wxVkey=1
var eH2=_v()
_(tG2,eH2)
if(_oz(z,2,e,s,gg)){eH2.wxVkey=1
var bI2=_mz(z,'c',['bind:click',3,'round',1,'size',2,'type',3],[],e,s,gg)
_(eH2,bI2)
}
eH2.wxXCkey=1
eH2.wxXCkey=3
}
var oJ2=_mz(z,'d',['bindsearch',7,'placeholder',1,'shape',2],[],e,s,gg)
_(aF2,oJ2)
var xK2=_mz(z,'e',['active',10,'bindchange',1,'color',2,'lineWidth',3,'sticky',4],[],e,s,gg)
var oL2=_v()
_(xK2,oL2)
var fM2=function(hO2,cN2,oP2,gg){
var oR2=_n('f')
_rz(z,oR2,'title',17,hO2,cN2,gg)
_(oP2,oR2)
return oP2
}
oL2.wxXCkey=4
_2z(z,15,fM2,e,s,gg,oL2,'item','index','{{ item }}')
_(aF2,xK2)
var lS2=_mz(z,'scroll-view',['bindscrolltolower',18,'class',1,'lowerThreshold',2,'scrollY',3,'style',4],[],e,s,gg)
var aT2=_v()
_(lS2,aT2)
if(_oz(z,23,e,s,gg)){aT2.wxVkey=1
var tU2=_n('b')
_(aT2,tU2)
}
else{aT2.wxVkey=2
var eV2=_v()
_(aT2,eV2)
var bW2=function(xY2,oX2,oZ2,gg){
var c22=_mz(z,'a',['class',27,'isFromBuyer',1,'orderDetail',2],[],xY2,oX2,gg)
_(oZ2,c22)
return oZ2
}
eV2.wxXCkey=4
_2z(z,25,bW2,e,s,gg,eV2,'item','index','{{ item.orderNo }}')
}
var h32=_n('g')
_rz(z,h32,'type',30,e,s,gg)
_(lS2,h32)
aT2.wxXCkey=1
aT2.wxXCkey=3
aT2.wxXCkey=3
_(aF2,lS2)
tG2.wxXCkey=1
tG2.wxXCkey=3
_(r,aF2)
return r
}
e_[x[128]]={f:m120,j:[],i:[],ti:[],ic:[]}
d_[x[129]]={}
var m121=function(e,s,r,gg){
var z=gz$gwx30_122()
var c52=_n('a')
_rz(z,c52,'active',0,e,s,gg)
_(r,c52)
return r
}
e_[x[129]]={f:m121,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['packages/groupbuying/@vant/weapp/dist/action-sheet/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","b":"/@vant/weapp/dist/popup/index","c":"/packages/async-main/@vant/weapp/dist/loading/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_","c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/@vant/weapp/dist/action-sheet/index.wxml'] = [$gwx30, './packages/groupbuying/@vant/weapp/dist/action-sheet/index.wxml'];else __wxAppCode__['packages/groupbuying/@vant/weapp/dist/action-sheet/index.wxml'] = $gwx30( './packages/groupbuying/@vant/weapp/dist/action-sheet/index.wxml' );
		__wxAppCode__['packages/groupbuying/@vant/weapp/dist/area/index.json'] = {"component":true,"usingComponents":{"a":"../picker/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/@vant/weapp/dist/area/index.wxml'] = [$gwx30, './packages/groupbuying/@vant/weapp/dist/area/index.wxml'];else __wxAppCode__['packages/groupbuying/@vant/weapp/dist/area/index.wxml'] = $gwx30( './packages/groupbuying/@vant/weapp/dist/area/index.wxml' );
		__wxAppCode__['packages/groupbuying/@vant/weapp/dist/button/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","b":"/packages/async-main/@vant/weapp/dist/loading/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/@vant/weapp/dist/button/index.wxml'] = [$gwx30, './packages/groupbuying/@vant/weapp/dist/button/index.wxml'];else __wxAppCode__['packages/groupbuying/@vant/weapp/dist/button/index.wxml'] = $gwx30( './packages/groupbuying/@vant/weapp/dist/button/index.wxml' );
		__wxAppCode__['packages/groupbuying/@vant/weapp/dist/cell-group/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/@vant/weapp/dist/cell-group/index.wxml'] = [$gwx30, './packages/groupbuying/@vant/weapp/dist/cell-group/index.wxml'];else __wxAppCode__['packages/groupbuying/@vant/weapp/dist/cell-group/index.wxml'] = $gwx30( './packages/groupbuying/@vant/weapp/dist/cell-group/index.wxml' );
		__wxAppCode__['packages/groupbuying/@vant/weapp/dist/cell/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/@vant/weapp/dist/cell/index.wxml'] = [$gwx30, './packages/groupbuying/@vant/weapp/dist/cell/index.wxml'];else __wxAppCode__['packages/groupbuying/@vant/weapp/dist/cell/index.wxml'] = $gwx30( './packages/groupbuying/@vant/weapp/dist/cell/index.wxml' );
		__wxAppCode__['packages/groupbuying/@vant/weapp/dist/col/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/@vant/weapp/dist/col/index.wxml'] = [$gwx30, './packages/groupbuying/@vant/weapp/dist/col/index.wxml'];else __wxAppCode__['packages/groupbuying/@vant/weapp/dist/col/index.wxml'] = $gwx30( './packages/groupbuying/@vant/weapp/dist/col/index.wxml' );
		__wxAppCode__['packages/groupbuying/@vant/weapp/dist/field/index.json'] = {"component":true,"usingComponents":{"van-cell":"../cell/index","van-icon":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"van-icon":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/@vant/weapp/dist/field/index.wxml'] = [$gwx30, './packages/groupbuying/@vant/weapp/dist/field/index.wxml'];else __wxAppCode__['packages/groupbuying/@vant/weapp/dist/field/index.wxml'] = $gwx30( './packages/groupbuying/@vant/weapp/dist/field/index.wxml' );
		__wxAppCode__['packages/groupbuying/@vant/weapp/dist/picker-column/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/@vant/weapp/dist/picker-column/index.wxml'] = [$gwx30, './packages/groupbuying/@vant/weapp/dist/picker-column/index.wxml'];else __wxAppCode__['packages/groupbuying/@vant/weapp/dist/picker-column/index.wxml'] = $gwx30( './packages/groupbuying/@vant/weapp/dist/picker-column/index.wxml' );
		__wxAppCode__['packages/groupbuying/@vant/weapp/dist/picker/index.json'] = {"component":true,"usingComponents":{"picker-column":"../picker-column/index","loading":"/packages/async-main/@vant/weapp/dist/loading/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"loading":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/@vant/weapp/dist/picker/index.wxml'] = [$gwx30, './packages/groupbuying/@vant/weapp/dist/picker/index.wxml'];else __wxAppCode__['packages/groupbuying/@vant/weapp/dist/picker/index.wxml'] = $gwx30( './packages/groupbuying/@vant/weapp/dist/picker/index.wxml' );
		__wxAppCode__['packages/groupbuying/@vant/weapp/dist/row/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/@vant/weapp/dist/row/index.wxml'] = [$gwx30, './packages/groupbuying/@vant/weapp/dist/row/index.wxml'];else __wxAppCode__['packages/groupbuying/@vant/weapp/dist/row/index.wxml'] = $gwx30( './packages/groupbuying/@vant/weapp/dist/row/index.wxml' );
		__wxAppCode__['packages/groupbuying/@vant/weapp/dist/search/index.json'] = {"component":true,"usingComponents":{"a":"../field/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/@vant/weapp/dist/search/index.wxml'] = [$gwx30, './packages/groupbuying/@vant/weapp/dist/search/index.wxml'];else __wxAppCode__['packages/groupbuying/@vant/weapp/dist/search/index.wxml'] = $gwx30( './packages/groupbuying/@vant/weapp/dist/search/index.wxml' );
		__wxAppCode__['packages/groupbuying/@vant/weapp/dist/switch/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/loading/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/@vant/weapp/dist/switch/index.wxml'] = [$gwx30, './packages/groupbuying/@vant/weapp/dist/switch/index.wxml'];else __wxAppCode__['packages/groupbuying/@vant/weapp/dist/switch/index.wxml'] = $gwx30( './packages/groupbuying/@vant/weapp/dist/switch/index.wxml' );
		__wxAppCode__['packages/groupbuying/@y/captain-weapp/dist/packages/rich-text/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/@y/captain-weapp/dist/packages/rich-text/index.wxml'] = [$gwx30, './packages/groupbuying/@y/captain-weapp/dist/packages/rich-text/index.wxml'];else __wxAppCode__['packages/groupbuying/@y/captain-weapp/dist/packages/rich-text/index.wxml'] = $gwx30( './packages/groupbuying/@y/captain-weapp/dist/packages/rich-text/index.wxml' );
		__wxAppCode__['packages/groupbuying/activity/detail/index.json'] = {"navigationBarBackgroundColor":"#FFF","navigationBarTitleText":"活动详情","enablePullDownRefresh":true,"usingComponents":{"a":"/pages/common/page-container/index","b":"../../components/notice-bar/index","c":"../../components/goods-item/index","d":"../../components/suspension-button/index","e":"../../../async-main/@vant/weapp/dist/icon/index","f":"../../../async-main/@vant/weapp/dist/toast/index","g":"../../../async-main/@vant/weapp/dist/dialog/index","_":"../../../../components/_/index"},"componentPlaceholder":{"e":"_","f":"_","g":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/activity/detail/index.wxml'] = [$gwx30, './packages/groupbuying/activity/detail/index.wxml'];else __wxAppCode__['packages/groupbuying/activity/detail/index.wxml'] = $gwx30( './packages/groupbuying/activity/detail/index.wxml' );
		__wxAppCode__['packages/groupbuying/activity/list/components/act/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","b":"../../../../@vant/weapp/dist/button/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/activity/list/components/act/index.wxml'] = [$gwx30, './packages/groupbuying/activity/list/components/act/index.wxml'];else __wxAppCode__['packages/groupbuying/activity/list/components/act/index.wxml'] = $gwx30( './packages/groupbuying/activity/list/components/act/index.wxml' );
		__wxAppCode__['packages/groupbuying/activity/list/index.json'] = {"navigationBarBackgroundColor":"#fff","navigationBarTitleText":"活动","usingComponents":{"a":"./components/act/index","b":"../../components/nav/index","c":"../../components/share/index","d":"../../../async-main/vant-weapp/dist/tabs/index","e":"../../../async-main/vant-weapp/dist/tab/index","f":"../../common/components/loadmore/index","g":"../../../async-main/@vant/weapp/dist/toast/index","h":"../../../async-main/components/account/inject-protocol/index","_":"../../../../components/_/index"},"componentPlaceholder":{"d":"_","e":"_","g":"_","h":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/activity/list/index.wxml'] = [$gwx30, './packages/groupbuying/activity/list/index.wxml'];else __wxAppCode__['packages/groupbuying/activity/list/index.wxml'] = $gwx30( './packages/groupbuying/activity/list/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-order/index.json'] = {"navigationBarTitleText":"订单","navigationBarBackgroundColor":"#FFF","usingComponents":{"a":"../orderlist/index","b":"../../async-main/@vant/weapp/dist/toast/index","c":"../../async-main/@vant/weapp/dist/dialog/index","d":"../../async-main/components/account/inject-protocol/index","_":"../../../components/_/index"},"componentPlaceholder":{"b":"_","c":"_","d":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-order/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-order/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-order/index.wxml'] = $gwx30( './packages/groupbuying/buyer-order/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/buying/index.json'] = {"navigationBarTitleText":"福利团购","navigationBarBackgroundColor":"#FFF","enablePullDownRefresh":true,"usingComponents":{"a":"/pages/common/page-container/index","b":"../components/empty/index","c":"../components/share/index","d":"../components/template-1/main/index","e":"../components/template-2/main/index","f":"../../../async-minor/components/shop-pop-manager/index","g":"../../../async-main/@vant/weapp/dist/toast/index","h":"../../../async-main/@vant/weapp/dist/dialog/index","_":"../../../../components/_/index"},"componentPlaceholder":{"f":"_","g":"_","h":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/buying/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/buying/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/buying/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/buying/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/components/coupon-cell/index.json'] = {"component":true,"usingComponents":{"a":"../../../@vant/weapp/dist/cell/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/components/coupon-cell/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/components/coupon-cell/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/components/coupon-cell/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/components/coupon-cell/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-item/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-item/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-item/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-item/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-item/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-list-item/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../@vant/weapp/dist/button/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-list-item/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-list-item/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-list-item/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-list-item/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-list/index.json'] = {"component":true,"usingComponents":{"a":"../coupon-list-item/index","b":"/@vant/weapp/dist/popup/index","c":"../../../../../@vant/weapp/dist/button/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-list/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-list/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-list/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-list/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/components/coupon-pick/index.json'] = {"component":true,"usingComponents":{"a":"./components/coupon-item/index","b":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/components/coupon-pick/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/components/coupon-pick/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/components/coupon-pick/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/components/coupon-pick/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/components/empty/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/components/empty/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/components/empty/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/components/empty/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/components/empty/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/components/float-nav/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/components/float-nav/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/components/float-nav/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/components/float-nav/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/components/float-nav/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/components/number/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/components/number/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/components/number/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/components/number/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/components/number/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/components/orderlist/index.json'] = {"component":true,"usingComponents":{"a":"../../../common/components/loadmore/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/components/orderlist/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/components/orderlist/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/components/orderlist/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/components/orderlist/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/components/share/index.json'] = {"component":true,"usingComponents":{"a":"../../../components/share/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/components/share/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/components/share/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/components/share/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/components/share/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/components/sku-wrap/index.json'] = {"component":true,"usingComponents":{"a":"../sku/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/components/sku-wrap/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/components/sku-wrap/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/components/sku-wrap/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/components/sku-wrap/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/components/sku/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","b":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/components/sku/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/components/sku/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/components/sku/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/components/sku/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/components/stepper/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/components/stepper/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/components/stepper/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/components/stepper/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/components/stepper/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/components/template-1/buy-list/index.json'] = {"component":true,"usingComponents":{"a":"../item/index","b":"/packages/async-main/vant-weapp/dist/tabs/index","c":"/packages/async-main/vant-weapp/dist/tab/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"b":"_","c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/components/template-1/buy-list/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/components/template-1/buy-list/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/components/template-1/buy-list/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/components/template-1/buy-list/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/components/template-1/buyer-info/index.json'] = {"component":true,"usingComponents":{"a":"../../coupon-cell/index","b":"../../../../@vant/weapp/dist/field/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/components/template-1/buyer-info/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/components/template-1/buyer-info/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/components/template-1/buyer-info/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/components/template-1/buyer-info/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/components/template-1/cart/index.json'] = {"component":true,"usingComponents":{"a":"../../stepper/index","b":"/@vant/weapp/dist/popup/index","c":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/components/template-1/cart/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/components/template-1/cart/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/components/template-1/cart/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/components/template-1/cart/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/components/template-1/header-info/index.json'] = {"component":true,"usingComponents":{"a":"../../coupon-pick/index","b":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/components/template-1/header-info/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/components/template-1/header-info/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/components/template-1/header-info/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/components/template-1/header-info/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/components/template-1/item/index.json'] = {"component":true,"usingComponents":{"a":"../../number/index","b":"../../stepper/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/components/template-1/item/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/components/template-1/item/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/components/template-1/item/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/components/template-1/item/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/components/template-1/main/index.json'] = {"component":true,"usingComponents":{"a":"../notice-bar/index","b":"../suspension-button/index","c":"../header-info/index","d":"../buy-list/index","e":"../buyer-info/index","f":"../pay/index","g":"../../sku-wrap/index","h":"../../float-nav/index","i":"../cart/index","j":"../../template-2/detail-wrap/index","k":"../../orderlist/index","l":"../../coupon-pick/components/coupon-list/index","m":"../../template-2/next-act/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/components/template-1/main/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/components/template-1/main/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/components/template-1/main/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/components/template-1/main/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/components/template-1/notice-bar/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/notice-bar/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/components/template-1/notice-bar/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/components/template-1/notice-bar/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/components/template-1/notice-bar/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/components/template-1/notice-bar/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/components/template-1/pay/index.json'] = {"component":true,"usingComponents":{"a":"../../../../components/vm-button/index","b":"/packages/async-main/components/account/user-authorize/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/components/template-1/pay/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/components/template-1/pay/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/components/template-1/pay/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/components/template-1/pay/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/components/template-1/suspension-button/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/components/template-1/suspension-button/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/components/template-1/suspension-button/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/components/template-1/suspension-button/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/components/template-1/suspension-button/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/buy-list/index.json'] = {"component":true,"usingComponents":{"a":"../item/index","b":"/packages/async-main/vant-weapp/dist/tabs/index","c":"/packages/async-main/vant-weapp/dist/tab/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"b":"_","c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/buy-list/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/components/template-2/buy-list/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/buy-list/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/components/template-2/buy-list/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/cart/index.json'] = {"component":true,"usingComponents":{"a":"../../stepper/index","b":"/@vant/weapp/dist/popup/index","c":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/cart/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/components/template-2/cart/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/cart/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/components/template-2/cart/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/detail-wrap/index.json'] = {"component":true,"usingComponents":{"a":"../detail/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/detail-wrap/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/components/template-2/detail-wrap/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/detail-wrap/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/components/template-2/detail-wrap/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/detail/index.json'] = {"component":true,"usingComponents":{"a":"../../stepper/index","b":"../price/index","c":"../../../../@y/captain-weapp/dist/packages/rich-text/index","d":"/@vant/weapp/dist/popup/index","e":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"e":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/detail/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/components/template-2/detail/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/detail/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/components/template-2/detail/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/header-info/index.json'] = {"component":true,"usingComponents":{"a":"../../coupon-pick/index","b":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/header-info/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/components/template-2/header-info/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/header-info/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/components/template-2/header-info/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/item/index.json'] = {"component":true,"usingComponents":{"a":"../../number/index","b":"../../stepper/index","c":"../price/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/item/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/components/template-2/item/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/item/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/components/template-2/item/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/limit-discount-item/index.json'] = {"component":true,"usingComponents":{"a":"../../number/index","b":"../../stepper/index","c":"../price/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/limit-discount-item/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/components/template-2/limit-discount-item/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/limit-discount-item/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/components/template-2/limit-discount-item/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/limit-discount/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/vant-weapp/dist/tab/index","b":"/packages/async-main/vant-weapp/dist/tabs/index","c":"../limit-discount-item/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/limit-discount/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/components/template-2/limit-discount/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/limit-discount/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/components/template-2/limit-discount/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/main/index.json'] = {"component":true,"usingComponents":{"a":"../detail-wrap/index","b":"../notice-bar/index","c":"../header-info/index","d":"../notice/index","e":"../buy-list/index","f":"../../sku-wrap/index","g":"../../float-nav/index","h":"../cart/index","i":"../pay/index","j":"../roll-order/index","k":"../../coupon-pick/components/coupon-list/index","l":"../subscribe/index","m":"../next-act/index","n":"../../orderlist/index","o":"../limit-discount/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/main/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/components/template-2/main/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/main/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/components/template-2/main/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/next-act/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","b":"../../../../@vant/weapp/dist/button/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/next-act/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/components/template-2/next-act/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/next-act/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/components/template-2/next-act/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/notice-bar/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/notice-bar/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/components/template-2/notice-bar/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/notice-bar/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/components/template-2/notice-bar/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/notice/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/notice/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/components/template-2/notice/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/notice/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/components/template-2/notice/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/pay/index.json'] = {"component":true,"usingComponents":{"a":"../../../../@vant/weapp/dist/button/index","b":"/packages/async-main/@vant/weapp/dist/icon/index","c":"../price/index","d":"/packages/async-main/components/account/user-authorize/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"b":"_","d":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/pay/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/components/template-2/pay/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/pay/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/components/template-2/pay/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/price/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/price/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/components/template-2/price/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/price/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/components/template-2/price/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/roll-order/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/roll-order/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/components/template-2/roll-order/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/roll-order/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/components/template-2/roll-order/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/subscribe/index.json'] = {"component":true,"usingComponents":{"a":"../../../../@vant/weapp/dist/button/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/subscribe/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/components/template-2/subscribe/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/components/template-2/subscribe/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/components/template-2/subscribe/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/coupon/components/coupon-cell/index.json'] = {"component":true,"usingComponents":{"a":"../../../../common/components/theme-view/index","b":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/coupon/components/coupon-cell/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/coupon/components/coupon-cell/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/coupon/components/coupon-cell/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/coupon/components/coupon-cell/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/coupon/components/empty/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/coupon/components/empty/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/coupon/components/empty/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/coupon/components/empty/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/coupon/components/empty/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/coupon/index.json'] = {"navigationBarTitleText":"选择优惠","usingComponents":{"a":"/pages/common/page-container/index","b":"./components/coupon-cell/index","c":"./components/empty/index","d":"../../@vant/weapp/dist/field/index","e":"../../@vant/weapp/dist/button/index","f":"../../../async-main/vant-weapp/dist/tabs/index","g":"../../../async-main/vant-weapp/dist/tab/index","h":"../../../async-main/@vant/weapp/dist/toast/index","_":"../../../../components/_/index"},"componentPlaceholder":{"f":"_","g":"_","h":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/coupon/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/coupon/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/coupon/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/coupon/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/detail/components/cell/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/detail/components/cell/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/detail/components/cell/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/detail/components/cell/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/detail/components/cell/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/detail/components/item/index.json'] = {"component":true,"usingComponents":{"a":"../../../../@vant/weapp/dist/button/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/detail/components/item/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/detail/components/item/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/detail/components/item/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/detail/components/item/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/detail/components/tip/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","b":"../../../../@vant/weapp/dist/button/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/detail/components/tip/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/detail/components/tip/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/detail/components/tip/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/detail/components/tip/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/detail/components/zan-pay-wrapper/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@y/zan-pay-weapp/dist/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/detail/components/zan-pay-wrapper/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/detail/components/zan-pay-wrapper/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/detail/components/zan-pay-wrapper/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/detail/components/zan-pay-wrapper/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/detail/index.json'] = {"navigationBarTitleText":"订单详情","navigationBarBackgroundColor":"#F8F8F8","usingComponents":{"buyer-fetch-num":"./views/buyer/fetch-num/index","header-fetch-num":"./views/header/fetch-num/index","state":"./views/state/index","buyer-info":"./views/header/buyer-info/index","header-info":"./views/buyer/header-info/index","item-list":"./views/item-list/index","profit":"./views/header/profit/index","buyer-msg":"./views/buyer/buyer-msg/index","order-no":"./views/order-no/index","pay":"./views/buyer/pay/index","confirm":"./views/header/confirm/index","zan-pay-wrapper":"./components/zan-pay-wrapper/index","van-loading":"../../../async-main/@vant/weapp/dist/loading/index","van-dialog":"../../../async-main/@vant/weapp/dist/dialog/index","van-toast":"../../../async-main/@vant/weapp/dist/toast/index","inject-protocol":"../../../async-main/components/account/inject-protocol/index","_":"../../../../components/_/index"},"componentPlaceholder":{"van-loading":"_","van-dialog":"_","van-toast":"_","inject-protocol":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/detail/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/detail/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/detail/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/detail/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/detail/views/buyer/buyer-msg/index.json'] = {"component":true,"usingComponents":{"a":"../../../components/cell/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/detail/views/buyer/buyer-msg/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/detail/views/buyer/buyer-msg/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/detail/views/buyer/buyer-msg/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/detail/views/buyer/buyer-msg/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/detail/views/buyer/fetch-num/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","b":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/detail/views/buyer/fetch-num/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/detail/views/buyer/fetch-num/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/detail/views/buyer/fetch-num/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/detail/views/buyer/fetch-num/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/detail/views/buyer/header-info/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/detail/views/buyer/header-info/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/detail/views/buyer/header-info/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/detail/views/buyer/header-info/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/detail/views/buyer/header-info/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/detail/views/buyer/pay/index.json'] = {"component":true,"usingComponents":{"a":"../../../../components/template-2/price/index","b":"../../../../../@vant/weapp/dist/button/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/detail/views/buyer/pay/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/detail/views/buyer/pay/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/detail/views/buyer/pay/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/detail/views/buyer/pay/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/detail/views/header/buyer-info/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/detail/views/header/buyer-info/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/detail/views/header/buyer-info/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/detail/views/header/buyer-info/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/detail/views/header/buyer-info/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/detail/views/header/confirm/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../@vant/weapp/dist/button/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/detail/views/header/confirm/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/detail/views/header/confirm/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/detail/views/header/confirm/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/detail/views/header/confirm/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/detail/views/header/fetch-num/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/detail/views/header/fetch-num/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/detail/views/header/fetch-num/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/detail/views/header/fetch-num/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/detail/views/header/fetch-num/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/detail/views/header/profit/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","b":"../../../components/tip/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/detail/views/header/profit/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/detail/views/header/profit/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/detail/views/header/profit/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/detail/views/header/profit/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/detail/views/item-list/index.json'] = {"component":true,"usingComponents":{"a":"../../components/item/index","b":"../../../components/template-2/price/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/detail/views/item-list/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/detail/views/item-list/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/detail/views/item-list/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/detail/views/item-list/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/detail/views/order-no/index.json'] = {"component":true,"usingComponents":{"a":"../../components/cell/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/detail/views/order-no/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/detail/views/order-no/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/detail/views/order-no/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/detail/views/order-no/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/detail/views/state/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/detail/views/state/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/detail/views/state/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/detail/views/state/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/detail/views/state/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/pay/components/coupon-cell/index.json'] = {"component":true,"usingComponents":{"a":"../../../../@vant/weapp/dist/cell/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/pay/components/coupon-cell/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/pay/components/coupon-cell/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/pay/components/coupon-cell/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/pay/components/coupon-cell/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/pay/components/item/index.json'] = {"component":true,"usingComponents":{"a":"../../../components/template-2/price/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/pay/components/item/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/pay/components/item/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/pay/components/item/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/pay/components/item/index.wxml' );
		__wxAppCode__['packages/groupbuying/buyer-trade/pay/index.json'] = {"navigationBarTitleText":"确认订单","navigationBarBackgroundColor":"#FFF","usingComponents":{"a":"../../@vant/weapp/dist/button/index","b":"./components/item/index","c":"../components/template-2/price/index","d":"./components/coupon-cell/index","e":"../../../async-main/@vant/weapp/dist/icon/index","f":"../../@vant/weapp/dist/field/index","g":"../../../async-main/@vant/weapp/dist/toast/index","h":"../../../async-main/components/account/inject-protocol/index","_":"../../../../components/_/index"},"componentPlaceholder":{"e":"_","g":"_","h":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/buyer-trade/pay/index.wxml'] = [$gwx30, './packages/groupbuying/buyer-trade/pay/index.wxml'];else __wxAppCode__['packages/groupbuying/buyer-trade/pay/index.wxml'] = $gwx30( './packages/groupbuying/buyer-trade/pay/index.wxml' );
		__wxAppCode__['packages/groupbuying/common/components/loadmore/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/loading/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/common/components/loadmore/index.wxml'] = [$gwx30, './packages/groupbuying/common/components/loadmore/index.wxml'];else __wxAppCode__['packages/groupbuying/common/components/loadmore/index.wxml'] = $gwx30( './packages/groupbuying/common/components/loadmore/index.wxml' );
		__wxAppCode__['packages/groupbuying/common/components/theme-view/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/common/components/theme-view/index.wxml'] = [$gwx30, './packages/groupbuying/common/components/theme-view/index.wxml'];else __wxAppCode__['packages/groupbuying/common/components/theme-view/index.wxml'] = $gwx30( './packages/groupbuying/common/components/theme-view/index.wxml' );
		__wxAppCode__['packages/groupbuying/components/display-item/index.json'] = {"component":true,"usingComponents":{"a":"../../@vant/weapp/dist/button/index","_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/components/display-item/index.wxml'] = [$gwx30, './packages/groupbuying/components/display-item/index.wxml'];else __wxAppCode__['packages/groupbuying/components/display-item/index.wxml'] = $gwx30( './packages/groupbuying/components/display-item/index.wxml' );
		__wxAppCode__['packages/groupbuying/components/goods-item/index.json'] = {"component":true,"usingComponents":{"a":"../vm-stepper/index","b":"../../@vant/weapp/dist/switch/index","_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/components/goods-item/index.wxml'] = [$gwx30, './packages/groupbuying/components/goods-item/index.wxml'];else __wxAppCode__['packages/groupbuying/components/goods-item/index.wxml'] = $gwx30( './packages/groupbuying/components/goods-item/index.wxml' );
		__wxAppCode__['packages/groupbuying/components/nav/index.json'] = {"component":true,"usingComponents":{"a":"../tabbar/index","b":"../tabbar-item/index","_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/components/nav/index.wxml'] = [$gwx30, './packages/groupbuying/components/nav/index.wxml'];else __wxAppCode__['packages/groupbuying/components/nav/index.wxml'] = $gwx30( './packages/groupbuying/components/nav/index.wxml' );
		__wxAppCode__['packages/groupbuying/components/notice-bar/index.json'] = {"component":true,"usingComponents":{"a":"../../../async-main/@vant/weapp/dist/notice-bar/index","_":"../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/components/notice-bar/index.wxml'] = [$gwx30, './packages/groupbuying/components/notice-bar/index.wxml'];else __wxAppCode__['packages/groupbuying/components/notice-bar/index.wxml'] = $gwx30( './packages/groupbuying/components/notice-bar/index.wxml' );
		__wxAppCode__['packages/groupbuying/components/notice/index.json'] = {"component":true,"usingComponents":{"a":"../../../async-main/@vant/weapp/dist/icon/index","_":"../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/components/notice/index.wxml'] = [$gwx30, './packages/groupbuying/components/notice/index.wxml'];else __wxAppCode__['packages/groupbuying/components/notice/index.wxml'] = $gwx30( './packages/groupbuying/components/notice/index.wxml' );
		__wxAppCode__['packages/groupbuying/components/order-item/index.json'] = {"component":true,"usingComponents":{"a":"../display-item/index","b":"../../@vant/weapp/dist/button/index","_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/components/order-item/index.wxml'] = [$gwx30, './packages/groupbuying/components/order-item/index.wxml'];else __wxAppCode__['packages/groupbuying/components/order-item/index.wxml'] = $gwx30( './packages/groupbuying/components/order-item/index.wxml' );
		__wxAppCode__['packages/groupbuying/components/share/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/components/share/index.wxml'] = [$gwx30, './packages/groupbuying/components/share/index.wxml'];else __wxAppCode__['packages/groupbuying/components/share/index.wxml'] = $gwx30( './packages/groupbuying/components/share/index.wxml' );
		__wxAppCode__['packages/groupbuying/components/suspension-button/index.json'] = {"component":true,"usingComponents":{"_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/components/suspension-button/index.wxml'] = [$gwx30, './packages/groupbuying/components/suspension-button/index.wxml'];else __wxAppCode__['packages/groupbuying/components/suspension-button/index.wxml'] = $gwx30( './packages/groupbuying/components/suspension-button/index.wxml' );
		__wxAppCode__['packages/groupbuying/components/tabbar-item/index.json'] = {"component":true,"usingComponents":{"_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/components/tabbar-item/index.wxml'] = [$gwx30, './packages/groupbuying/components/tabbar-item/index.wxml'];else __wxAppCode__['packages/groupbuying/components/tabbar-item/index.wxml'] = $gwx30( './packages/groupbuying/components/tabbar-item/index.wxml' );
		__wxAppCode__['packages/groupbuying/components/tabbar/index.json'] = {"component":true,"usingComponents":{"_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/components/tabbar/index.wxml'] = [$gwx30, './packages/groupbuying/components/tabbar/index.wxml'];else __wxAppCode__['packages/groupbuying/components/tabbar/index.wxml'] = $gwx30( './packages/groupbuying/components/tabbar/index.wxml' );
		__wxAppCode__['packages/groupbuying/components/vm-button/index.json'] = {"component":true,"usingComponents":{"_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/components/vm-button/index.wxml'] = [$gwx30, './packages/groupbuying/components/vm-button/index.wxml'];else __wxAppCode__['packages/groupbuying/components/vm-button/index.wxml'] = $gwx30( './packages/groupbuying/components/vm-button/index.wxml' );
		__wxAppCode__['packages/groupbuying/components/vm-stepper/index.json'] = {"component":true,"usingComponents":{"_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/components/vm-stepper/index.wxml'] = [$gwx30, './packages/groupbuying/components/vm-stepper/index.wxml'];else __wxAppCode__['packages/groupbuying/components/vm-stepper/index.wxml'] = $gwx30( './packages/groupbuying/components/vm-stepper/index.wxml' );
		__wxAppCode__['packages/groupbuying/header-order/index.json'] = {"navigationBarTitleText":"订单","navigationBarBackgroundColor":"#FFF","usingComponents":{"a":"../orderlist/index","b":"../components/nav/index","c":"../../async-main/@vant/weapp/dist/toast/index","d":"../../async-main/@vant/weapp/dist/dialog/index","_":"../../../components/_/index"},"componentPlaceholder":{"c":"_","d":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/header-order/index.wxml'] = [$gwx30, './packages/groupbuying/header-order/index.wxml'];else __wxAppCode__['packages/groupbuying/header-order/index.wxml'] = $gwx30( './packages/groupbuying/header-order/index.wxml' );
		__wxAppCode__['packages/groupbuying/header-recruit/chain/index.json'] = {"usingComponents":{"_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/header-recruit/chain/index.wxml'] = [$gwx30, './packages/groupbuying/header-recruit/chain/index.wxml'];else __wxAppCode__['packages/groupbuying/header-recruit/chain/index.wxml'] = $gwx30( './packages/groupbuying/header-recruit/chain/index.wxml' );
		__wxAppCode__['packages/groupbuying/header-recruit/home/index.json'] = {"navigationBarBackgroundColor":"#FFF","usingComponents":{"a":"../../@y/captain-weapp/dist/packages/rich-text/index","b":"/pages/common/page-container/index","c":"../../../async-main/components/account/login/index","d":"../../../async-main/@vant/weapp/dist/toast/index","_":"../../../../components/_/index"},"componentPlaceholder":{"c":"_","d":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/header-recruit/home/index.wxml'] = [$gwx30, './packages/groupbuying/header-recruit/home/index.wxml'];else __wxAppCode__['packages/groupbuying/header-recruit/home/index.wxml'] = $gwx30( './packages/groupbuying/header-recruit/home/index.wxml' );
		__wxAppCode__['packages/groupbuying/header-recruit/join-fee/index.json'] = {"navigationBarTitleText":"申请门槛","navigationBarBackgroundColor":"#fff","backgroundColor":"#f2f2f2","usingComponents":{"zan-pay":"../../../async-main/@y/zan-pay-weapp/dist/index","van-button":"../../@vant/weapp/dist/button/index","van-toast":"../../../async-main/@vant/weapp/dist/toast/index","inject-protocol":"../../../async-main/components/account/inject-protocol/index","_":"../../../../components/_/index"},"componentPlaceholder":{"zan-pay":"_","van-toast":"_","inject-protocol":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/header-recruit/join-fee/index.wxml'] = [$gwx30, './packages/groupbuying/header-recruit/join-fee/index.wxml'];else __wxAppCode__['packages/groupbuying/header-recruit/join-fee/index.wxml'] = $gwx30( './packages/groupbuying/header-recruit/join-fee/index.wxml' );
		__wxAppCode__['packages/groupbuying/header-recruit/message/index.json'] = {"navigationBarBackgroundColor":"#FFF","navigationBarTitleText":"填写团长信息","usingComponents":{"a":"../../components/notice/index","b":"/pages/common/page-container/index","c":"../../@vant/weapp/dist/area/index","d":"../../@vant/weapp/dist/button/index","e":"../../@vant/weapp/dist/cell-group/index","f":"../../@vant/weapp/dist/field/index","g":"/@vant/weapp/dist/popup/index","h":"../../../async-main/@vant/weapp/dist/toast/index","_":"../../../../components/_/index"},"componentPlaceholder":{"h":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/header-recruit/message/index.wxml'] = [$gwx30, './packages/groupbuying/header-recruit/message/index.wxml'];else __wxAppCode__['packages/groupbuying/header-recruit/message/index.wxml'] = $gwx30( './packages/groupbuying/header-recruit/message/index.wxml' );
		__wxAppCode__['packages/groupbuying/header-recruit/result/index.json'] = {"navigationBarBackgroundColor":"#FFF","navigationBarTitleText":"团长招募","enablePullDownRefresh":true,"usingComponents":{"a":"/pages/common/page-container/index","b":"../../components/vm-button/index","c":"../../../async-main/@vant/weapp/dist/toast/index","_":"../../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/header-recruit/result/index.wxml'] = [$gwx30, './packages/groupbuying/header-recruit/result/index.wxml'];else __wxAppCode__['packages/groupbuying/header-recruit/result/index.wxml'] = $gwx30( './packages/groupbuying/header-recruit/result/index.wxml' );
		__wxAppCode__['packages/groupbuying/location/components/header-item/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/location/components/header-item/index.wxml'] = [$gwx30, './packages/groupbuying/location/components/header-item/index.wxml'];else __wxAppCode__['packages/groupbuying/location/components/header-item/index.wxml'] = $gwx30( './packages/groupbuying/location/components/header-item/index.wxml' );
		__wxAppCode__['packages/groupbuying/location/index.json'] = {"navigationBarTitleText":"附近团长","navigationBarBackgroundColor":"#FFF","usingComponents":{"a":"../../async-main/@vant/weapp/dist/icon/index","b":"./components/header-item/index","c":"../../async-main/@vant/weapp/dist/loading/index","d":"/@vant/weapp/dist/popup/index","e":"../@vant/weapp/dist/button/index","f":"/pages/common/page-container/index","_":"../../../components/_/index"},"componentPlaceholder":{"a":"_","c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/location/index.wxml'] = [$gwx30, './packages/groupbuying/location/index.wxml'];else __wxAppCode__['packages/groupbuying/location/index.wxml'] = $gwx30( './packages/groupbuying/location/index.wxml' );
		__wxAppCode__['packages/groupbuying/my-profit/home/index.json'] = {"navigationBarTitleText":"我的","navigationBarBackgroundColor":"#FFF","usingComponents":{"a":"/pages/common/page-container/index","b":"../../components/nav/index","c":"../../@vant/weapp/dist/row/index","d":"../../@vant/weapp/dist/col/index","e":"../../../async-main/@vant/weapp/dist/icon/index","f":"../../@vant/weapp/dist/cell/index","g":"../../../async-main/@vant/weapp/dist/toast/index","_":"../../../../components/_/index"},"componentPlaceholder":{"e":"_","g":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/my-profit/home/index.wxml'] = [$gwx30, './packages/groupbuying/my-profit/home/index.wxml'];else __wxAppCode__['packages/groupbuying/my-profit/home/index.wxml'] = $gwx30( './packages/groupbuying/my-profit/home/index.wxml' );
		__wxAppCode__['packages/groupbuying/my-profit/verify-list/index.json'] = {"navigationBarTitleText":"提货核销","navigationBarBackgroundColor":"#FFF","usingComponents":{"a":"../../components/order-item/index","b":"../../common/components/loadmore/index","c":"../../../async-main/@vant/weapp/dist/toast/index","d":"../../../async-main/@vant/weapp/dist/dialog/index","e":"../../../async-main/components/account/inject-protocol/index","_":"../../../../components/_/index"},"componentPlaceholder":{"c":"_","d":"_","e":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/my-profit/verify-list/index.wxml'] = [$gwx30, './packages/groupbuying/my-profit/verify-list/index.wxml'];else __wxAppCode__['packages/groupbuying/my-profit/verify-list/index.wxml'] = $gwx30( './packages/groupbuying/my-profit/verify-list/index.wxml' );
		__wxAppCode__['packages/groupbuying/my-profit/verify/index.json'] = {"navigationBarTitleText":"提货核销","navigationBarBackgroundColor":"#FFF","usingComponents":{"a":"../../../async-main/vant-weapp/dist/tabs/index","b":"../../../async-main/vant-weapp/dist/tab/index","c":"../../@vant/weapp/dist/cell-group/index","d":"../../@vant/weapp/dist/field/index","e":"../../@vant/weapp/dist/button/index","f":"../../../async-main/@vant/weapp/dist/toast/index","_":"../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_","f":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/my-profit/verify/index.wxml'] = [$gwx30, './packages/groupbuying/my-profit/verify/index.wxml'];else __wxAppCode__['packages/groupbuying/my-profit/verify/index.wxml'] = $gwx30( './packages/groupbuying/my-profit/verify/index.wxml' );
		__wxAppCode__['packages/groupbuying/my-profit/withdraw/account-choose/index.json'] = {"navigationBarTitleText":"选择提现账户","usingComponents":{"a":"../../../@vant/weapp/dist/cell-group/index","b":"../../../@vant/weapp/dist/cell/index","c":"../../../@vant/weapp/dist/action-sheet/index","d":"/packages/async-main/components/account/inject-protocol/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"d":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/my-profit/withdraw/account-choose/index.wxml'] = [$gwx30, './packages/groupbuying/my-profit/withdraw/account-choose/index.wxml'];else __wxAppCode__['packages/groupbuying/my-profit/withdraw/account-choose/index.wxml'] = $gwx30( './packages/groupbuying/my-profit/withdraw/account-choose/index.wxml' );
		__wxAppCode__['packages/groupbuying/my-profit/withdraw/account-set/index.json'] = {"navigationBarTitleText":"设置银行卡账户","usingComponents":{"a":"../../../@vant/weapp/dist/cell-group/index","b":"../../../@vant/weapp/dist/cell/index","c":"../../../@vant/weapp/dist/button/index","d":"/packages/async-main/@vant/weapp/dist/toast/index","e":"/packages/async-main/components/account/inject-protocol/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"d":"_","e":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/my-profit/withdraw/account-set/index.wxml'] = [$gwx30, './packages/groupbuying/my-profit/withdraw/account-set/index.wxml'];else __wxAppCode__['packages/groupbuying/my-profit/withdraw/account-set/index.wxml'] = $gwx30( './packages/groupbuying/my-profit/withdraw/account-set/index.wxml' );
		__wxAppCode__['packages/groupbuying/my-profit/withdraw/income-detail/index.json'] = {"navigationBarTitleText":"收支明细","usingComponents":{"inject-protocol":"/packages/async-main/components/account/inject-protocol/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"inject-protocol":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/my-profit/withdraw/income-detail/index.wxml'] = [$gwx30, './packages/groupbuying/my-profit/withdraw/income-detail/index.wxml'];else __wxAppCode__['packages/groupbuying/my-profit/withdraw/income-detail/index.wxml'] = $gwx30( './packages/groupbuying/my-profit/withdraw/income-detail/index.wxml' );
		__wxAppCode__['packages/groupbuying/my-profit/withdraw/withdraw-assets/index.json'] = {"navigationBarTitleText":"提现","usingComponents":{"a":"/pages/common/page-container/index","b":"../../../@vant/weapp/dist/cell-group/index","c":"../../../@vant/weapp/dist/cell/index","d":"../../../@vant/weapp/dist/button/index","e":"/packages/async-main/@vant/weapp/dist/dialog/index","f":"/packages/async-main/@vant/weapp/dist/toast/index","g":"../../../@vant/weapp/dist/action-sheet/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"e":"_","f":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/my-profit/withdraw/withdraw-assets/index.wxml'] = [$gwx30, './packages/groupbuying/my-profit/withdraw/withdraw-assets/index.wxml'];else __wxAppCode__['packages/groupbuying/my-profit/withdraw/withdraw-assets/index.wxml'] = $gwx30( './packages/groupbuying/my-profit/withdraw/withdraw-assets/index.wxml' );
		__wxAppCode__['packages/groupbuying/my-profit/withdraw/withdraw-center/index.json'] = {"navigationBarTitleText":"提现中心","usingComponents":{"a":"/pages/common/page-container/index","b":"../../../@vant/weapp/dist/button/index","c":"../../../@vant/weapp/dist/cell-group/index","d":"../../../@vant/weapp/dist/cell/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/my-profit/withdraw/withdraw-center/index.wxml'] = [$gwx30, './packages/groupbuying/my-profit/withdraw/withdraw-center/index.wxml'];else __wxAppCode__['packages/groupbuying/my-profit/withdraw/withdraw-center/index.wxml'] = $gwx30( './packages/groupbuying/my-profit/withdraw/withdraw-center/index.wxml' );
		__wxAppCode__['packages/groupbuying/my-profit/withdraw/withdraw-record/index.json'] = {"navigationBarTitleText":"提现记录","usingComponents":{"inject-protocol":"/packages/async-main/components/account/inject-protocol/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"inject-protocol":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/my-profit/withdraw/withdraw-record/index.wxml'] = [$gwx30, './packages/groupbuying/my-profit/withdraw/withdraw-record/index.wxml'];else __wxAppCode__['packages/groupbuying/my-profit/withdraw/withdraw-record/index.wxml'] = $gwx30( './packages/groupbuying/my-profit/withdraw/withdraw-record/index.wxml' );
		__wxAppCode__['packages/groupbuying/orderlist/components/empty/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/orderlist/components/empty/index.wxml'] = [$gwx30, './packages/groupbuying/orderlist/components/empty/index.wxml'];else __wxAppCode__['packages/groupbuying/orderlist/components/empty/index.wxml'] = $gwx30( './packages/groupbuying/orderlist/components/empty/index.wxml' );
		__wxAppCode__['packages/groupbuying/orderlist/components/goods/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/orderlist/components/goods/index.wxml'] = [$gwx30, './packages/groupbuying/orderlist/components/goods/index.wxml'];else __wxAppCode__['packages/groupbuying/orderlist/components/goods/index.wxml'] = $gwx30( './packages/groupbuying/orderlist/components/goods/index.wxml' );
		__wxAppCode__['packages/groupbuying/orderlist/components/order-item/index.json'] = {"component":true,"usingComponents":{"a":"../goods/index","b":"../../../buyer-trade/components/template-2/price/index","c":"/packages/async-main/@vant/weapp/dist/icon/index","d":"../../../@vant/weapp/dist/button/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/orderlist/components/order-item/index.wxml'] = [$gwx30, './packages/groupbuying/orderlist/components/order-item/index.wxml'];else __wxAppCode__['packages/groupbuying/orderlist/components/order-item/index.wxml'] = $gwx30( './packages/groupbuying/orderlist/components/order-item/index.wxml' );
		__wxAppCode__['packages/groupbuying/orderlist/index.json'] = {"component":true,"usingComponents":{"a":"./components/order-item/index","b":"./components/empty/index","c":"../@vant/weapp/dist/button/index","d":"../@vant/weapp/dist/search/index","e":"../../async-main/vant-weapp/dist/tabs/index","f":"../../async-main/vant-weapp/dist/tab/index","g":"../common/components/loadmore/index","_":"../../../components/_/index"},"componentPlaceholder":{"e":"_","f":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/orderlist/index.wxml'] = [$gwx30, './packages/groupbuying/orderlist/index.wxml'];else __wxAppCode__['packages/groupbuying/orderlist/index.wxml'] = $gwx30( './packages/groupbuying/orderlist/index.wxml' );
		__wxAppCode__['packages/groupbuying/statistics/index.json'] = {"navigationBarTitleText":"统计","navigationBarBackgroundColor":"#FFF","usingComponents":{"a":"../components/nav/index","_":"../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/groupbuying/statistics/index.wxml'] = [$gwx30, './packages/groupbuying/statistics/index.wxml'];else __wxAppCode__['packages/groupbuying/statistics/index.wxml'] = $gwx30( './packages/groupbuying/statistics/index.wxml' );
	
	define("packages/groupbuying/c.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";exports.ids=[13],exports.modules={"+Zbl":function(t,e){t.exports={headerComponents:[{type:"state"},{type:"header-fetch-num"},{type:"buyer-info"},{type:"item-list"},{type:"profit"},{type:"order-no"},{type:"confirm"}],buyerComponents:[{type:"state"},{type:"buyer-fetch-num"},{type:"header-info"},{type:"item-list"},{type:"buyer-msg"},{type:"order-no"},{type:"pay"}]}},"44cs":function(t,e,r){r.d(e,"a",function(){return c});var i=r("DXKY"),a=r("2wjL"),n=r("rDSc"),s=r("f9/1"),o=getApp();function u(t,e,r){Object(s.setIsReLaunch)(!1),t!==e?i.a.once("shop:info:fetch:success",()=>{o.globalData.prevMultiShopKdtID=t;var e=function(t){var e=t||"/packages/home/dashboard/index";if(function(t){return /pages\/common\/blank-page/.test(t)}(e)){var r=a.a.getAll(e),{weappSharePath:i}=r;if(i){i=decodeURIComponent(i);var s=a.a.getAll(i),o=Object(n.a)(s,"kdt_id"),[u]=i.split("?");u=a.a.add(u,o),e="/pages/common/blank-page/index?weappSharePath="+encodeURIComponent(u)}}return e}(r);wx.reLaunch({url:e})},this):wx.reLaunch({url:r||"/packages/home/dashboard/index"})}function c(t){var{redirectUrl:e,kdtId:r}=t,i=o.getKdtId();o.getShopInfo().then(()=>{u(i,r,e)}),o.updateKdtId(r,!1,{mark:"906"})}},"7N3Y":function(t,e,r){r.d(e,"e",function(){return s}),r.d(e,"f",function(){return a}),r.d(e,"a",function(){return n}),r.d(e,"g",function(){return o}),r.d(e,"d",function(){return u}),r.d(e,"h",function(){return c}),r.d(e,"i",function(){return d}),r.d(e,"c",function(){return l}),r.d(e,"b",function(){return m});var i=getApp().request;function a(t){return i({path:"/wscindustry/communitybuy/buy/queryTldActivityRichList.json",method:"GET",query:t})}function n(t){return i({path:"/wscump/communitybuy/activity/queryActivitiesForHeader.json",query:t})}function s(){return i({path:"/wscump/groupbuying/recruit/getHeaderState.json"})}function o(t){return i({path:"/wscump/groupbuying/queryActSet4Header.json",query:t})}function u(t){return i({path:"/wscump/groupbuying/activity/getDeliveryMemu.json",query:t})}function c(t){return i({path:"/wscump/groupbuying/activity/saveHeaderActSet.json",method:"POST",data:t})}function d(t){return i({path:"/wscump/groupbuying/activity/sendMessage.json",method:"POST",data:t})}function l(t){return i({path:"/wscump/communitybuy/poster/delivery.json",method:"GET",data:t})}function m(t){return i({path:"/wscump/communitybuy/poster/getByKeys.json",method:"POST",data:t})}},"8ghQ":function(t,e,r){r.d(e,"b",function(){return s}),r.d(e,"a",function(){return o});var i=r("taYb"),a=r("xyw3"),n=r("r9xC");function s(t){t=function(t){return void 0===t&&(t=""),t.replace(/[^-|\d]/g,"")}(t);var e=/^((\+86)|(86))?(1)\d{10}$/.test(t),r=/^0[0-9-]{10,13}$/.test(t),i=/^((\+852)|(852))?(5|6|8|9)\d{7}$/.test(t),a=/^((\+886)|(886)|(0))?9\d{2}-?\d{3}-?\d{3}$/.test(t);return e||r||i||a}function o(t){return(t=i.a.toCamelCase(t)).forEach(t=>{var{stateText:e,showSelffetch:r}=Object(n.h)(t),i=0;t.itemsLen=t.items.length,t.items.forEach(t=>{t.skuName=Object(n.i)(t.sku),t.priceFormat=Object(a.a)(t.price).toYuan(),i+=t.num}),t.items=t.items.slice(0,3),t.totalLen=i,t.canFetch=r,t.needPay=Object(n.j)(t.state),t.orderStateText=e,t.paymentFormat=Object(a.a)(t.payment).toYuan()}),t}},CDKl:function(t,e,r){r.d(e,"a",function(){return n}),r.d(e,"b",function(){return s});var i=getApp().request,a="/wscump/groupbuying/recruit";function n(t){return i({path:a+"/getHeaderBuyerInfo.json",query:t})}function s(t){return i({path:a+"/queryRadiusHeadersV2.json",query:t})}},Lqe8:function(t,e,r){var i=r("Fcif"),a=r("zZvV"),n=r("3tyi"),s={goodsInfo:t=>Object(n.a)(t,["payNo","verifyCode"]),headerInfo:t=>Object(n.a)(t,["headerAvatar","headerName","headerFetchAddress","headerMobile"]),orderInfo:t=>Object(n.a)(t,["orderNo","stateDesc","createdAt","payTime","buyerMsg","decrease","originPrice","payment"]),goodsList:t=>t.items.map(t=>Object(n.a)(t,["title","itemId","price","num"])),isHeader(t){var{isHeader:e=!1}=t;return e}};Object(i.a)({},a.a,{onLoad(){this.getYunSdk().setPageData(this,s)}})},P12J:function(t,e,r){r.d(e,"f",function(){return s}),r.d(e,"d",function(){return o}),r.d(e,"e",function(){return u}),r.d(e,"i",function(){return c}),r.d(e,"b",function(){return d}),r.d(e,"g",function(){return l}),r.d(e,"h",function(){return m}),r.d(e,"j",function(){return p}),r.d(e,"c",function(){return y}),r.d(e,"a",function(){return h});var i=getApp().request,a="/wscump/groupbuying/recruit",n=null;function s(){return i({path:a+"/getHeaderState.json"})}function o(){return i({path:a+"/getCopywriting.json"})}function u(){return i({path:a+"/getDefaultAddress.json"})}function c(t){return i({path:a+"/postApplyMessage.json",data:t,method:"POST"})}function d(){return i({path:a+"/getAfterSaleContact.json"})}function l(){return i({path:a+"/setting.json"})}function m(t){return i({path:"/pay/wsctrade/groupbuying/joinFee/payFee.json",origin:"cashier",method:"POST",data:t})}function p(t){return i({path:a+"/updateHeaderInfo.json",data:t,method:"POST",contentType:"application/json"})}function h(){return i({path:a+"/applyCheck.json",method:"GET"})}function y(){var t=null;if(n)return Promise.resolve(n);var e=new Promise(e=>t=e);return i({path:"/wsctrade/uic/address/getAllRegion.json",config:{skipKdtId:!0,skipShopInfo:!0}}).then(e=>{t(n=e)}),e}},PyaX:function(t,e,r){r.d(e,"b",function(){return i}),r.d(e,"a",function(){return a});var i=["全部订单","待支付","已支付","待提货","已完成","已关闭"],a=[{},{states:3},{states:5},{states:100,verifyState:0},{states:100,verifyState:1},{states:99}]},QPdQ:function(t,e){t.exports={}},USaN:function(t,e,r){r.d(e,"i",function(){return o}),r.d(e,"z",function(){return d}),r.d(e,"e",function(){return l}),r.d(e,"v",function(){return p}),r.d(e,"p",function(){return h}),r.d(e,"x",function(){return u}),r.d(e,"s",function(){return f}),r.d(e,"r",function(){return b}),r.d(e,"a",function(){return y}),r.d(e,"w",function(){return g}),r.d(e,"b",function(){return c}),r.d(e,"A",function(){return m}),r.d(e,"o",function(){return I}),r.d(e,"m",function(){return j}),r.d(e,"C",function(){return O}),r.d(e,"f",function(){return D}),r.d(e,"h",function(){return N}),r.d(e,"g",function(){return Y}),r.d(e,"D",function(){return w}),r.d(e,"t",function(){return A}),r.d(e,"j",function(){return k}),r.d(e,"B",function(){return P}),r.d(e,"E",function(){return S}),r.d(e,"c",function(){return T}),r.d(e,"l",function(){return C}),r.d(e,"u",function(){return x}),r.d(e,"q",function(){return M}),r.d(e,"k",function(){return H}),r.d(e,"y",function(){return L}),r.d(e,"d",function(){return B}),r.d(e,"n",function(){return v});var i=r("Fcif"),a=r("r9xC"),n=getApp().request,s="/pay/wsctrade/groupbuying/buyerTrade";function o(t){return n({path:s+"/getActivityDetail.json",origin:"cashier",query:t})}function u(t){return n({path:"/wscindustry/communitybuy/buy/queryItemDetailById.json",query:t})}function c(t){return n({path:s+"/cache.json",origin:"cashier",method:"POST",data:t})}function d(t){return n({path:"/wscump/communitybuy/buy/preTrade.json",method:"POST",data:t})}function l(t){return n({path:"/wscump/communitybuy/buy/createTrade.json",method:"POST",data:t})}function m(t){return n({path:s+"/prepare.json",origin:"cashier",method:"POST",data:t})}function p(t){return n({path:s+"/rollOrders.json",origin:"cashier",data:t})}function h(t){return n({path:s+"/itemDetail.json",origin:"cashier",data:t})}function y(t){return n({path:"/wscump/groupbuying/headerAccess.json",data:t})}function f(){return n({path:"/wscump/communitybuy/buy/phone.json"})}function g(){return n({path:"/wscump/groupbuying/recruit/settingV2.json"})}function v(){return n({path:"/wsctrade/groupbuying/settings.json",origin:"cashier",method:"GET"})}function b(){var t=null,e=new Promise(e=>t=e);return wx.getLocation({type:"gcj02",success(e){var{longitude:r,latitude:i}=e;t(Object(a.m)(r,i))},fail(){t()}}),e}function I(t){return n({path:"/wsctrade/groupbuying/myprofit/getHeaderInfo.json",data:{headerBuyerId:t}})}function j(){return n({path:"/wscump/communitybuy/buy/checkHeader.json"})}function O(t){return n({path:"/wscump/communitybuy/buy/queryGoodsCustomers.json",method:"POST",data:t})}function D(t){return n({path:"/wscump/communitybuy/coupon/list.json",method:"GET",data:t})}function w(t){return n({path:"/wscump/communitybuy/coupon/receive.json",method:"GET",data:t})}function A(t){var e="/wscump/communitybuy/poster/activity.json",r=1040;return t.itemId&&(e="/wscump/communitybuy/poster/item.json",r=960),n({path:e,data:t}).then(t=>Object(i.a)({},t,{height:r,width:600}))}function k(t){return n({path:"/wscump/communitybuy/poster/getByKey.json",data:t})}function P(t){return n({path:"/wscump/communitybuy/buy/anotherActivity.json",data:t})}function S(t){return t.from=2,n({path:"/wscump/communitybuy/subscribe.json",method:"POST",data:t})}function T(t){return t.from=2,n({path:"/wscump/communitybuy/checkSubscribe.json",data:t})}function C(t){return n({path:"/wscump/communitybuy/activity/getCategories.json",data:t})}function x(t){return n({path:"/wscump/communitybuy/getRadiusRecommendHeader.json",data:t})}function M(t){return n({path:"/wscump/communitybuy/getLastAccessHeaderV2.json",data:t})}function H(t){return n({path:"/wscump/communitybuy/cart/get.json",data:t})}function L(t){return n({path:"/wscump/communitybuy/cart/operate.json",method:"POST",data:t})}function B(t){return n({path:"/wscump/communitybuy/cart/clear.json",method:"POST",data:t})}function N(t){return n({method:"POST",path:"/wscindustry/groupbuying/poster/shareCard.json",data:t})}function Y(t){return n({method:"POST",path:"/wscindustry/groupbuying/poster/goodsShareCard.json",data:t})}},Y3OW:function(t,e,r){function i(t,e,r){var i=t.indexOf(e);return-1===i?t:"-"===e&&0!==i?t.slice(0,i):t.slice(0,i+1)+t.slice(i).replace(r,"")}function a(t,e,r){void 0===e&&(e=!1),void 0===r&&(r=!1),t=e?i(t,".",/\./g):t.split(".")[0];var a=e?/[^-0-9.]/g:/[^-0-9]/g;return(t=r?i(t,"-",/-/g):t.replace(/-/,"")).replace(a,"")}r.d(e,"a",function(){return a})},"Z+g7":function(t,e,r){r.d(e,"c",function(){return a}),r.d(e,"b",function(){return n}),r.d(e,"a",function(){return s}),r.d(e,"d",function(){return o}),r.d(e,"e",function(){return u});var i=getApp().request;function a(t){return i({path:"wsctrade/groupbuying/headerOrder/getHeaderOrder.json",query:t})}function n(t){return i({path:"wsctrade/groupbuying/headerOrder/getBuyerOrder.json",query:t})}function s(t){return i({path:"/wscump/communitybuy/order/getActivityDetail.json",query:t})}function o(t){return i({path:"/wscump/groupbuying/activity/sendMessage.json",method:"POST",data:t})}function u(t){return i({path:"/wsctrade/groupbuying/headerOrder/verify.json",method:"POST",data:t})}},cQBY:function(t,e,r){r.d(e,"b",function(){return n}),r.d(e,"c",function(){return s}),r.d(e,"a",function(){return o}),r.d(e,"d",function(){return u}),r.d(e,"e",function(){return c}),r.d(e,"g",function(){return d}),r.d(e,"f",function(){return l});var i=getApp().request,a="/wsctrade/groupbuying/myprofit";function n(t){return i({path:a+"/getHeaderInfo.json",query:t})}function s(t){return i({path:a+"/getHeaderSettle.json",query:t})}function o(){return i({path:a+"/getLeaderForward.json"})}function u(t){return i({path:"/wsctrade/groupbuying/headerOrder/getVerifyOrderByCode.json",query:t})}function c(t){return i({path:"/wsctrade/groupbuying/headerOrder/getVerifyOrderByMobile.json",query:t})}function d(t){return i({path:"/wsctrade/groupbuying/headerOrder/verify.json",method:"POST",data:t})}function l(){return i({path:"/wsctrade/groupbuying/myprofit/querySalemanUpgradeResult.json",method:"GET"})}},f8oZ:function(t,e,r){r.d(e,"a",function(){return I});var i=r("hHpg"),a=r("taYb"),n=r("v6dD"),s=getApp().request;var o=r("+Zbl"),u=r.n(o),c=r("QPdQ"),d=r.n(c),l={initOrderDetail(t,e){var{commit:r,dispatch:i}=t,{orderNo:a,isHeaderQuery:n,fromBuy:s,isPay:o,kdtId:u}=e;r("setBaseData",{orderNo:a,isHeaderQuery:n,fromBuy:s,isPay:o,kdtId:u}),i("fetchOrder")},fetchOrder(t){var e,{state:r,commit:i,dispatch:a}=t,{orderNo:n,fromBuy:o,kdtId:u}=r;(e={orderNo:n,kdt_id:u},s({path:"/wsctrade/groupbuying/getOrderDetailV2.json",data:e})).then(t=>{i("setIsHeader",t.isHeader),i("setOrderDetail",t.detailData),i("setQrCode",t.qrCode),i("setStateKv"),i("setLoading",!1),o&&3===t.detailData.state&&(0===t.detailData.payment?i("setState",5):a("pay")),a("getDesign")}).catch(t=>{i("setDisable",t.msg),i("setLoading",!1)})},confirmFetch(t){var e,{state:r,commit:a}=t,{orderNo:o,headerBuyerId:u}=r;(e={orderNo:o,headerBuyerId:u},s({path:"/pay/wsctrade/groupbuying/verify.json",method:"POST",origin:"cashier",data:e})).then(t=>{if(t)return a("setVerifyAt",Object(n.b)(Date.now(),"YYYY-MM-DD HH:mm:ss")),void a("setStateKv");Object(i.a)("提货失败")}).catch(t=>{Object(i.a)(t.msg||t)})},pay(t){var e,{state:r,commit:n}=t,{orderNo:o}=r;i.a.loading(),(e={orderNo:o},s({path:"/pay/wsctrade/groupbuying/buyerTrade/pay.json",method:"POST",origin:"cashier",data:e})).then(t=>{i.a.clear();var e=a.a.toCamelCase(t);n("setPayParams",e),setTimeout(()=>{var t=getCurrentPages();t[t.length-1].selectComponent("#zanPayWrapperRef").startPay()},300)}).catch(t=>{Object(i.a)(t.msg||t)})},getDesign(t){var{state:e,commit:r}=t,{isHeader:i}=e,a=i?u.a.headerComponents:u.a.buyerComponents,n=d.a.design||a;r("setDesign",n[0]&&"config"===n[0].type&&n[0]?n.slice(1):n)}},m=r("Fcif"),p=r("+I+c"),h=r("xyw3"),y=r("r9xC"),f=[{test:t=>201===t.feedback,result:{stateText:"退款中"}},{test:t=>99===t.state,result:{isFinished:!0,stateText:"订单已关闭",stateDesc:t=>t.closeReason}},{test:(t,e)=>3===t.state&&e.isPay,result:{stateText:"订单处理中"}},{test:(t,e)=>3===t.state&&!e.isPay,result:{stateText:"等待买家付款",stateDesc:"若未在[time]内付款，订单将自动关闭"}},{test:t=>5===t.state,result:{stateText:"支付成功"}},{test:t=>Object(y.c)(t.state,t.verifyAt),result:{stateText:"待提货",stateDesc:"请及时通知用户前往提货地址提货"}},{test:t=>100===t.state&&t.verifyAt,result:{isFinished:!0,stateText:"已提货",stateDesc:t=>"提货时间："+t.verifyAt}}],g=[{test:t=>201===t.feedback,result:{stateText:"退款中"}},{test:t=>99===t.state,result:{isFinished:!0,stateText:"订单已关闭",stateDesc:t=>t.closeReason}},{test:(t,e)=>3===t.state&&e.isPay,result:{stateText:"订单处理中"}},{test:(t,e)=>3===t.state&&!e.isPay,result:{stateText:"等待买家付款",stateDesc:"若未在[time]内付款，订单将自动关闭"}},{test:t=>5===t.state,result:{stateText:"支付成功，等待商家发货",stateDesc:"请在收到团长通知后，前往提货地址提货"}},{test:t=>Object(y.c)(t.state,t.verifyAt),result:{stateText:"待提货",stateDesc:"请在收到团长通知后，前往提货地址提货"}},{test:t=>100===t.state&&t.verifyAt,result:{isFinished:!0,stateText:"已提货",stateDesc:t=>"提货时间："+t.verifyAt}}],v=["createdAt","deliveryTime","payTime","successTime","verifyAt","profit","payment","originPrice","items","orderNo","decrease"],b=["price","refund","sku","picture"];var I={state:{payParams:{},loading:!0,stateKv:null,isHeader:!1,verifyAt:0,orderNo:"",disable:!1,design:[],payNo:0,verifyCode:"",headerAvatar:"",headerName:"",headerFetchAddress:"",headerMobile:"",stateDesc:"",createdAt:"",payTime:"",buyerMsg:"",decrease:0,originPrice:"",payment:"",items:[]},mutations:{setLoading(t,e){t.loading=e},setVerifyAt(t,e){t.verifyAt=e,t.state=100},setState(t,e){t.state=e},setBaseData(t,e){var{orderNo:r,isHeaderQuery:i,fromBuy:a,isPay:n,kdtId:s}=e;t.orderNo=r,t.isHeaderQuery=i,t.fromBuy=a,t.isPay=n,t.kdtId=s},setOrderDetail(t,e){var{isHeader:r}=t,{settleState:i,state:a}=e,s=Object(y.d)(a,i,!r);e=function(t,e){var{createdAt:r,deliveryTime:i,payTime:a,successTime:s,verifyAt:o,profit:u,payment:c,originPrice:d,items:l,orderNo:f,decrease:g}=t,I=Object(p.a)(t,v);return Object(m.a)({createdAt:Object(n.b)(r,"YYYY-MM-DD HH:mm:ss"),deliveryTime:i>0?Object(n.b)(i,"YYYY-MM-DD HH:mm:ss"):i,payTime:a>0?Object(n.b)(a,"YYYY-MM-DD HH:mm:ss"):a,successTime:s>0?Object(n.b)(s,"YYYY-MM-DD HH:mm:ss"):s,verifyAt:o>0?Object(n.b)(1e3*o,"YYYY-MM-DD HH:mm:ss"):o,profit:u>0?Object(h.a)(u).toYuan():u,payment:c>0?Object(h.a)(c).toYuan():c,originPrice:d>0?Object(h.a)(d).toYuan():d,decrease:g>0?Object(h.a)(g).toYuan():g,items:l.map(t=>{var{price:r,refund:i=0,sku:a=[],picture:n=[]}=t,s=Object(p.a)(t,b);return Object(m.a)({price:Object(h.a)(r).toYuan(),refund:i>0?Object(h.a)(i).toYuan():i,skuName:Object(y.i)(a),imgUrl:n.length>0?n[0].url:"",showRefund:e,orderNo:f},s,function(t){var{feedback:e}=t;return 0===e||249==e?{refundType:0,refundText:"申请退款"}:250===e?{refundType:2,refundText:"已退款"}:{refundType:1,refundText:"退款中"}}(t))})},I)}(e,s),Object.keys(e).forEach(r=>{t[r]=e[r]})},setQrCode(t,e){t.qrCode=e},setStateKv(t){t.stateKv=function(t){var{state:e,verifyAt:r,feedback:i,isHeader:a,orderExpireTime:n}=t,s={state:e,verifyAt:r,feedback:i},o=(a?f:g).find(e=>e.test(s,t));if(o){var{result:{stateText:u,stateDesc:c,countdown:d,isFinished:l}}=o,m=c;return"function"==typeof c&&(m=c(t)),m&&m.indexOf("[time]")>-1&&(m=m.replace("[time]",Math.ceil(n/6e4)+"分钟")),{isFinished:!!l,countdown:!!d,stateText:u,stateDesc:m,originStateDesc:c}}return{stateText:"订单异常"}}(t)},setIsHeader(t,e){var{isHeaderQuery:r}=t;t.isHeader=r&&e},setPayParams(t,e){t.payParams=e},setDisable(t,e){t.disable=e},setDesign(t,e){t.design=e}},getters:{},actions:l}},pmHE:function(t,e,r){r.d(e,"a",function(){return x});var i=r("Fcif"),a=r("taYb"),n=r("xyw3"),s=r("zMoS"),o=r("lOyf"),u=r("hHpg"),c=r("RY8z"),d=r("USaN"),l=r("a1Mm"),m=r("qHGj"),p=r("r9xC"),h=r("44cs"),y=r("7N3Y"),f=getApp(),g={init(t,e){var{dispatch:r,commit:i}=t;return r("initActDetail",e).then(t=>{var a=!1;if(!t.groupHeaderDetail)throw new Error("无团长信息");if(t&&t.activityDetail){var{activityDetail:{alias:n,id:o,showItemCategory:u},groupHeaderDetail:{headerBuyerId:c}}=t;i("setQuery",{headerBuyerId:c,alias:n,activityId:o}),a=u,i("setShowItemCategory",u),r("fetchCouponList")}else i("setEmpty");i("setActDetail",t),r("accessHeader",t.groupHeaderDetail.headerBuyerId),a&&r("fetchCategoryInfo"),r("fetchLimitDiscountInfo");var d=Object(s.a)(t,"activityDetail.imgUrl");d?i("setAcitivityShareCard",d):r("fetchActivityShareCard",t).then(t=>{i("setAcitivityShareCard",t.value)}).catch(()=>{});var{activityDetail:{id:l}}=t;return Object(y.f)({groupBuyActivityId:l}).then(a=>{if(i("setLimitDiscountList",a),e.umpActivityId){var n=a.find(t=>t.id===Number(e.umpActivityId));r("setLimitDiscountDetail",{startTime:n.startTime,endTime:n.endTime,status:n.status})}return t})})},initActDetail(t,e){var{dispatch:r,commit:i}=t,{headerBuyerId:a,alias:n,activityId:s}=e;return a&&n&&s?r("getActDetail",e):(i("setSwitch",!0),r("getWithHeaderOrLastVisit",a))},getWithHeaderOrLastVisit(t,e){var{dispatch:r}=t,i={};return e&&(i.headerBuyerId=e),Object(d.q)(i).then(t=>{var{recommendHeader:e,recommendHeaderActivity:i}=t;return e||i?{groupHeaderDetail:e,activityDetail:i}:r("tryToFindDetailWithLocation")}).then(t=>{var{groupHeaderDetail:e,activityDetail:i}=t;return f.getShopInfo().then(t=>{var{shopMetaInfo:a={}}=t,n=!1,s=Object(m.c)(a),o=f.getKdtId();if(s){var{headerBuyerId:c,kdtId:d}=e;if(d!==o)return n=!0,Object(h.a)({redirectUrl:"/packages/groupbuying/buyer-trade/buying/index?headerBuyerId="+c,kdtId:d}),u.a.loading(),new Promise(()=>{})}return i&&i.alias?r("getActDetail",{headerBuyerId:e.headerBuyerId,alias:i.alias,activityId:i.id}):n?void 0:{groupHeaderDetail:e}})})},tryToFindDetailWithLocation(t){var{dispatch:e}=t;return Object(d.r)().then(t=>{if(t&&t.lon&&t.lat){var{lon:e,lat:r}=t;return Object(d.u)({lon:e,lat:r})}throw new Error("无法获取定位")}).then(t=>{var{recommendHeader:r,recommendHeaderActivity:i}=t;return u.a.clear(),e("showNear"),{groupHeaderDetail:r,activityDetail:i}})},getActDetail(t,e){var{headerBuyerId:r,alias:i,activityId:n,umpActivityId:s,umpType:o}=e;return Object(d.i)({headerBuyerId:r,alias:i,activityId:n,umpActivityId:s,umpType:o}).then(t=>t=a.a.toCamelCase(t))},fetchActivityShareCard(t,e){var{activityDetail:r,items:i}=e,{state:a}=r,n=i;return i.length>3&&(n=i.slice(0,3)),Object(d.h)({items:n.map(t=>({price:"￥"+(t.price/100).toFixed(2),imgUrl:Object(l.a)(Object(s.a)(t,"picture[0].url"),"!180x0.jpg")})),title:1===a?"立即参团":"立即查看",goodsNum:n.length})},fetchSetting(t){var{commit:e}=t,r=null,i=new Promise(t=>r=t);return Promise.all([Object(d.w)(),Object(d.m)()]).then(t=>{var[i,a]=t,{isSwitchOn:n,isDisplayMobile:s=!0,templateModel:o=0,featureAlias:u=""}=i;n&&e("setSwitch",!0),s&&e("setMobileShow",!0),a&&a.id&&e("setIsHeader"),e("setTemplateModel",o),e("setFeatureAlias",u),r()}).catch(()=>{r()}),i},fetchCouponList(t){var{state:e,commit:r}=t,{activityId:i}=e;Object(d.f)({activityId:i}).then(t=>{var e=t.list.map(t=>({id:t.id,alias:t.alias,title:t.title,use:t.thresholdAmount,value:t.value,valid:t.validityDesc,isReceived:!1}));r("setCouponList",e)})},showNear(t){var{commit:e}=t;setTimeout(()=>{e("setNear",!0),setTimeout(()=>{e("setNear",!1)},3e3)},500)},accessHeader(t,e){e&&Object(d.a)({headerBuyerId:e})},showShareDetail(t,e){var{state:r,dispatch:i}=t,{goodslist:a=[],limitDiscountList:n=[]}=r,s=n.map(t=>{var{goodsList:e}=t;return e}).reduce((t,e)=>t.concat(e),[]).concat(a).find(t=>t.alias===e);s&&i("showDetail",{goodsId:s.itemId})},fetchNextAct(t){var{state:e,commit:r}=t,{actDetail:i,headerBuyerId:a}=e,{state:n}=i;2===n&&Object(d.B)({headerBuyerId:a}).then(t=>{t&&t.items&&(r("setNextAct",t),r("setNextActVisible",!0))})},enterNextAct(t){var{state:e}=t,{nextAct:r,headerBuyerId:i}=e,{alias:a,id:n}=r,s=Object(p.g)({headerBuyerId:i,alias:a,activityId:n});wx.redirectTo({url:s})},fetchCategoryInfo(t){var{state:e,commit:r}=t,{activityId:i}=e;Object(d.l)({activityId:i}).then(t=>{var{list:e}=t,i=e.filter(t=>t.itemNum>0);i.length>0&&r("setCategoryList",[{categoryId:-1,categoryName:"全部"}].concat(i))})},fetchLimitDiscountInfo(t){var{state:e,commit:r}=t,{activityId:i}=e;Object(y.f)({groupBuyActivityId:i}).then(t=>{r("setLimitDiscountList",t),t.length&&f.logger&&f.logger.log({et:"view",ei:"limited_discount",en:"限时折扣活动",pt:"cgroupon",params:{is_limited_discount:1}})})}},v=getApp(),b=!1,I={preTrade(t){var{state:e,dispatch:r}=t,{templateModel:i}=e;0===i&&r("template-1-preTrade")},"template-1-preTrade":function(t){var{state:e,commit:r}=t,{alias:i,activityId:a,headerBuyerId:o,originlist:c}=e;r("setPayStatus",1),Object(d.z)({alias:i,activityId:a,headerBuyerId:o,items:c}).then(t=>{var e=Object(s.a)(t,"order_payment.real_pay",0),i=Object(s.a)(t,"display_config.forbid_pay",!0)?0:2,a=Object(s.a)(t,"shop_item.unavailable_items",[]),o=Object(s.a)(t,"coupons",[]),c=Object(s.a)(t,"unavailable_coupons",[]);if(a[0]){i=0;var d=a[0],{unavailable_desc:l,title:m}=d;Object(u.a)("商品"+m+"："+l)}r("setRealPay",Object(n.a)(e).toYuan()),r("setPayStatus",i),r("setOrderCouponList",{enableCoupons:o,disableCoupons:c}),r("setCoupon",{})}).catch(t=>{r("setPayStatus",0),Object(u.a)(t.msg)})},createTrade(t){var e,r,{state:i}=t,a=new Promise((t,i)=>{e=t,r=i}),{alias:n,activityId:s,headerBuyerId:o,originlist:u,buyerMsg:c,mobile:l,coupon:m}=i,p={alias:n,activityId:s,headerBuyerId:o,items:u,mobile:l,buyerMsg:c,orderMark:"wx_shop"};return m.id&&(p.ump={coupon:{couponType:m.type,id:m.id,kdtId:v.getKdtId()}}),Object(d.e)(p).then(t=>{e(t)}).catch(t=>{r(t)}),a},cache(t){var{state:e}=t;if(!b){b=!0;var{alias:r,activityId:i,headerBuyerId:a,originlist:n}=e;Object(d.b)({alias:r,activityId:i,headerBuyerId:a,items:n,orderMark:"wx_shop"}).then(t=>{var{bookKey:e}=t;b=!1,wx.navigateTo({url:"/packages/groupbuying/buyer-trade/pay/index?bookKey="+e+"&alias="+r+"&activityId="+i+"&headerBuyerId="+a})}).catch(t=>{b=!1,Object(u.a)(t.msg||t)})}}},j={saveCart(t,e){var{state:r}=t,{skuId:i,goodsId:a,num:n,delta:s=0,umpActivityId:o}=e,{templateModel:u,originlist:c,activityId:l}=r;if(0!==u){var m=c.find(t=>i?i===t.skuId&&a===t.goodsId:a===t.goodsId),p=null,h=null,y=new Promise((t,e)=>{p=t,h=e});return Object(d.y)({activityId:l,cartItem:{itemId:a,num:m?m.num+s:n||0+s,skuId:i||0,umpActivityId:o}}).then(t=>{p(t)}).catch(t=>{h(t)}),y}},restoreCart(t){var{state:e,dispatch:r,commit:i}=t,{templateModel:s,activityId:o}=e;0!==s&&Object(d.k)({activityId:o}).then(t=>{var{cartItems:e=[]}=t||{},r=e.filter(t=>{var{cartItemDetail:{stocks:e=[]}={},skuId:r,umpActivityId:i}=t;return e.length>0&&r?e.some(t=>t.id===r):i?0===e.length:0===e.length&&!r}).map(t=>{var{cartItemDetail:e,itemId:r}=t,i={id:r,title:e.title,spu:{price:t.promotionPrice?Object(n.a)(t.promotionPrice).toYuan():Object(n.a)(e.price).toYuan(),stockNum:e.totalStock,list:a.a.toCamelCase(e.stocks)},isLimitDiscount:!!t.promotionPrice,quota:e.quota,quotaUsed:e.usedQuota};return{goodsId:t.itemId,num:t.num||0,skuId:t.skuId||null,umpActivityId:t.umpActivityId||null,info:i}});i("restoreOriginlist",r)})},clearCart(t){var{state:e}=t,{templateModel:r,activityId:i}=e;0!==r&&Object(d.d)({activityId:i})}},O=r("bsB/"),D={subscribe(t){var{commit:e,state:r}=t,{activityId:i,headerBuyerId:a}=r;Object(O.c)({scene:"groupbuyActivityBegin",successCallBack:()=>{Object(d.E)({activityId:i,headerBuyerId:a}).then(t=>{u.a.clear(),t.value?(Object(u.a)("订阅成功"),e("setSubscribe",1)):Object(u.a)("订阅失败")}).catch(t=>{Object(u.a)(t.msg||t||"订阅失败")})},failCallBack:()=>{Object(u.a)("订阅失败")}})},checkSubscribe(t){var{state:e,commit:r}=t,{activityId:i,headerBuyerId:a,templateModel:n,actDetail:s}=e;0!==n&&0===s.state&&Object(d.c)({activityId:i,headerBuyerId:a}).then(t=>{r("setSubscribe",t.value?1:2)})}},{navigate:w,switchTab:A}=c.a,k=(t,e,r)=>e<t?r>0?"之前已购买过"+r+"件，已超出限购":"已达到限购数量":"已经没有库存了",P=t=>{var e=t[0].promotionPrice,r=t[0].promotionPrice;return t.forEach(t=>{e=t.promotionPrice<e?t.promotionPrice:e,r=t.promotionPrice>r?t.promotionPrice:r}),e===r?Object(n.a)(e).toYuan():Object(n.a)(e).toYuan()+" - "+Object(n.a)(r).toYuan()},S={},T=()=>({isIphoneX:Object(o.a)(),loading:!1,actDetail:null,headerDetail:null,goodslist:[],skuData:null,skuVisible:!1,orderlist:[],originlist:[],cartVisible:!1,detailInfo:null,detailVisible:!1,headerBuyerId:null,alias:null,activityId:null,limitDiscountDetail:null,payStatus:0,realPay:0,mobile:"",buyerMsg:"",empty:!1,showSwitch:!1,showNear:!1,showMobile:!1,templateModel:0,featureAlias:"",coupon:{value:0},enableCoupons:[],disableCoupons:[],orderCouponListVisible:!1,couponList:[],couponListVisible:!1,isHeader:!1,fixedRollOrder:!1,subscribe:0,nextAct:null,nextActVisible:!1,shareVisible:!1,showItemCategory:!1,categoryList:[],limitDiscountList:[],limitDiscountIndex:0,shareGoodsImgs:{},shareActivityImg:"https://img01.yzcdn.cn/upload_files/2020/10/23/Fkej2fvopyXHm8fnHenPI5vJ_bpH.png",goodsPictures:[]}),C=0,x={state:T(),getters:{isBuying(t){var{actDetail:e}=t;return!!e&&1===e.state},currentPrice(t){var{detailInfo:e}=t,r=Object(s.a)(e,"spu.minPrice",0);return Object(n.a)(r).toYuan()},getDetailInfo:t=>t.detailInfo,buyinglist(t){var{goodslist:e,originlist:r}=t;return e.map(t=>{for(var{itemId:e,stockNum:a}=t,n=S[e]||{},{quota:s=0,quotaUsed:o=0}=n,u=r.filter(t=>t.goodsId===e),c=s>0?s-o:a,d=0,l=0;l<u.length;l++)d+=u[l].num;return Object(i.a)({},t,{orderInfo:{num:d,max:Math.min(c,a),min:0,reason:k(a,c,o)}})})},limitDiscountListWithOrder(t){var{limitDiscountList:e,originlist:r}=t;return e.map(t=>(t.goodsList=t.goodsList.map(e=>{for(var{itemId:a,stockNum:n}=e,s=S[a]||{},{quota:o=0,quotaUsed:u=0}=s,c=r.filter(t=>t.goodsId===a),d=o>0?o-u:n,l=0,m=0;m<c.length;m++)l+=c[m].num;return e.umpActivityId=t.id,Object(i.a)({},e,{orderInfo:{umpActivityId:t.id,num:l,max:Math.min(d,n),min:0,reason:k(n,d,u)}})}),t))},cartlist(t){var{originlist:e,limitDiscountList:r}=t;return e.map(t=>{var{goodsId:a,skuId:s,num:o}=t,u=S[a]?S[a]:t.info,c="",{spu:d,quota:l,quotaUsed:m,skuPrices:p}=u,{price:h,stockNum:y,list:f}=d,g=y;if(t.info&&t.info.isLimitDiscount&&(t.isLimitDiscount=!0,u.umpActivityId=t.umpActivityId,u.isLimitDiscount=!0),u.skuPrices){t.umpActivityId=u.umpActivityId,t.isLimitDiscount=!0;var v=u.skuPrices.find(t=>t.skuId===s);h=Object(n.a)(v.promotionPrice).toYuan()}if(u.isLimitDiscount||u.umpActivityId){if(0===f.length)h=d.price;else{var b=f.find(t=>t.id===s),I=JSON.parse(b.sku),j=r.find(e=>e.id===t.umpActivityId).goodsList.find(e=>e.itemId===t.goodsId),O=j?j.skuPrices.find(t=>t.skuId===s):null;y=b.stockNum,h=O?Object(n.a)(O.promotionPrice).toYuan():Object(n.a)(b.price).toYuan(),c=I.map(t=>t.v).join(" ")}}else if(s&&!p){var D=f.find(t=>t.id===s),w=JSON.parse(D.sku);y=D.stockNum,h=Object(n.a)(D.price).toYuan(),c=w.map(t=>t.v).join(" ")}else if(s){var A=f.find(t=>t.id===s);c=JSON.parse(A.sku).map(t=>t.v).join(" "),y=A.stockNum}if(l){g=l-m;var P=0;if(s){for(var T=e.filter(t=>t.goodsId===a),C=0;C<T.length;C++)P+=T[C].num;g=l-m-P+o}}return Object(i.a)({},u,{skuId:s,skuName:c,price:h,orderInfo:{num:o,max:Math.min(y,g),min:0,reason:k(y,g,m)}})})},totalItem(t){for(var{originlist:e}=t,r=0,i=0;i<e.length;i++)r+=e[i].num;return r},realMoney(t,e){var r=0,{cartlist:i}=e;if(i)return i.forEach(t=>{r+=t.price*t.orderInfo.num}),r.toFixed(2)},finalPrice(t){var e=Object(n.a)(+t.realPay).toCent()-t.coupon.value;return Object(n.a)(e).toYuan()},subscribeTime(t){var{actDetail:e}=t;if(e&&e.startTime){var r=new Date(e.startTime);return{month:r.getMonth()+1,date:r.getDate(),hour:Object(p.l)(""+r.getHours(),2,"0"),minute:Object(p.l)(""+r.getMinutes(),2,"0"),second:Object(p.l)(""+r.getSeconds(),2,"0")}}return null}},mutations:{clearStore(t){var e=T();Object.keys(e).forEach(r=>{var i=e[r];t[r]=i})},clearGoodsStore(){S=Object.create(null)},setMobile(t,e){t.mobile=e},setBuyerMsg(t,e){t.buyerMsg=e},setDetail(t,e){var r,{id:a}=e,{goodslist:n,limitDiscountList:s,limitDiscountIndex:o,originlist:u}=t;n.find(t=>t.itemId===a)?r=n.find(t=>t.itemId===a):(r=s[o].goodsList.find(t=>t.itemId===a)).isLimitDiscount=!0;for(var{stockNum:c}=r,d=u.filter(t=>t.goodsId===a),{quota:l,quotaUsed:m}=e,p=l>0?l-m:c,h=0,y=0;y<d.length;y++)h+=d[y].num;(e=Object(i.a)({},r,{orderInfo:{num:h,max:Math.min(c,p),min:0,reason:k(c,p,m)}},e)).isLimitDiscount&&(e.spu.minPrice=e.skuPrices[0].promotionPrice,e.spu.price=P(e.skuPrices),e.spu.collectionPrice=e.skuPrices[0].promotionPrice),t.detailInfo=e},setDetailInfo(t,e){t.detailInfo=e},setGoodsPictures(t,e){t.goodsPictures=e},setShareGoodsImg(t,e){var{alias:r,url:i}=e;t.shareGoodsImgs[r]=i},setActDetail(t,e){var{items:r,activityDetail:i,groupHeaderDetail:a}=e;if(r){var n=r.filter(t=>t.join);n.length>0&&(C=n[0].storeId||0),t.goodslist=n}else t.goodslist=[];t.actDetail=i||null,a&&(t.headerDetail=a)},setGoodslist(t,e){t.goodslist=e},setQuery(t,e){t.headerBuyerId=e.headerBuyerId,t.alias=e.alias,t.activityId=e.activityId},setDetailVisible(t,e){e!==t.detailVisible&&(t.detailVisible=e)},setCartVisible(t,e){var{originlist:r}=t,i=r.filter(t=>t.num>0);e&&0===i.length?Object(u.a)("还没有选购商品"):t.cartVisible=e},setSkuVisible(t,e){t.skuVisible=e},setSkuData(t,e){t.skuData=e},setOriginlist(t,e){var{goodsId:r,delta:i,num:a,skuId:n}=e,s=t.originlist.find(t=>n?t.goodsId===r&&t.skuId===n:t.goodsId===r);if(s)void 0!==i?s.num+=i:s.num=a,0===s.num&&(t.originlist=t.originlist.filter(t=>t.num>0));else{if(i<=0||0===a)return;t.originlist.push({goodsId:r,skuId:n,num:a||i})}},restoreOriginlist(t,e){t.originlist=e},setPayStatus(t,e){t.payStatus=e},setRealPay(t,e){t.realPay=e},setEmpty(t){t.empty=!0},setSwitch(t,e){t.showSwitch=e},setNear(t,e){t.showNear=e},setMobileShow(t,e){t.showMobile=e},setTemplateModel(t,e){t.templateModel=e},setFeatureAlias(t,e){t.featureAlias=e},setCouponListVisible(t,e){t.couponListVisible=e},setCouponList(t,e){t.couponList=e},setCouponReceived(t,e){var{couponList:r}=t,i=r.find(t=>t.id===e);i&&(i.isReceived=!0)},setOrderCouponListVisible(t,e){t.orderCouponListVisible=e},setCoupon(t,e){void 0===e.value&&(e.value=0),t.coupon=e},setOrderCouponList(t,e){var{disableCoupons:r,enableCoupons:i}=e;t.enableCoupons=i,t.disableCoupons=r},setIsHeader(t){t.isHeader=!0},clearOriginlist(t){t.originlist=[],t.cartVisible=!1},setFixedRollOrder(t,e){t.fixedRollOrder=e},setSubscribe(t,e){t.subscribe=e},setNextAct(t,e){t.nextAct=e},setNextActVisible(t,e){t.nextActVisible=e},setShareVisible(t,e){t.shareVisible=e},setShowItemCategory(t,e){t.showItemCategory=e},setCategoryList(t,e){t.categoryList=e},setLimitDiscountList(t,e){t.limitDiscountList=e},setLimitDiscountIndex(t,e){t.limitDiscountIndex=e},setAcitivityShareCard(t,e){t.shareActivityImg=e}},actions:Object(i.a)({plus(t,e){var{dispatch:r,commit:i}=t,{goodsId:a,umpActivityId:n,skuId:s}=e;r("getItemDetail",{goodsId:a,umpActivityId:n}).then(t=>{var{hasSku:e,id:a}=t;e?(i("setSkuData",t),i("setSkuVisible",!0)):r("changeOrder",{goodsId:a,delta:1,umpActivityId:n,skuId:s})})},minus(t,e){var{dispatch:r}=t,{goodsId:i,umpActivityId:a,skuId:n}=e;r("getItemDetail",{goodsId:i,umpActivityId:a}).then(t=>{t.hasSku?Object(u.a)("多规格商品只能在购物车删减哦"):r("changeOrder",{goodsId:i,delta:-1,umpActivityId:a,skuId:n})})},change(t,e){var{dispatch:r}=t,{itemId:i,num:a,umpActivityId:n,skuId:s}=e;r("getItemDetail",{goodsId:i,umpActivityId:n}).then(t=>{var{hasSku:e,id:i}=t;e||r("changeOrder",{goodsId:i,num:a,umpActivityId:n,skuId:s})})},changeOrder(t,e){var{commit:r,dispatch:i}=t;i("saveCart",e).then(t=>{r("setOriginlist",e),r("setDetailVisible",!1),i("checkCartVisible"),i("preTrade")}).catch(t=>{Object(u.a)(t.msg)})},clearOriginlist(t){var{commit:e,dispatch:r}=t;e("clearOriginlist"),r("clearCart"),r("preTrade")},checkCartVisible(t){var{state:e,commit:r}=t,{originlist:i}=e;0===i.length&&r("setCartVisible",!1)},setLimitDiscountDetail(t,e){var{state:r}=t;r.limitDiscountDetail=e},showDetail(t,e){var{commit:r,dispatch:i}=t,{goodsId:a,umpActivityId:n,limitDiscountDetail:s}=e;s&&i("setLimitDiscountDetail",s),i("getItemDetail",{goodsId:a,umpActivityId:n}).then(t=>{var e,i=[...t.pictures];null!=t&&null!=(e=t.video)&&e.videoId&&i.unshift({url:t.video.coverUrl}),r("setGoodsPictures",i),r("setDetail",t),r("setDetailVisible",!0)})},navigateToOrder(){w({url:"/packages/groupbuying/buyer-order/index"})},navigateToHeaderCenter(){w({url:"/packages/groupbuying/activity/list/index"})},navigateToPersonalCenter(){A({url:"/packages/usercenter/dashboard/index"})},getItemDetail(t,e){var{dispatch:r}=t,{goodsId:o,umpActivityId:u}=e,c=null,l=null,m=new Promise((t,e)=>{c=t,l=e}),p=S[o];if(p){c(p);var{spu:h}=a.a.toCamelCase(p);r("fetchGoodsShareCard",{price:"￥"+(Object(s.a)(h,"minPrice")/100).toFixed(2),imgUrl:Object(s.a)(p,"pictures[0].url"),markPrice:Object(s.a)(p,"origin"),alias:Object(s.a)(p,"alias")})}else u?Object(d.x)({itemId:o,storeId:C,umpActivityId:u,umpType:11}).then(t=>{var{goods:e,spu:o,skuPrices:d}=a.a.toCamelCase(t),{id:l,pictures:m,video:p={}}=e,{tree:h}=o;d.length>1?o.price=P(d):o.price=Object(n.a)(d[0].promotionPrice).toYuan();for(var y=0;y<h.length;y++){var f=h[y];if("s1"===f.k_s&&f.v){f.v.forEach(t=>{t.img_url&&(t.imgUrl=t.img_url)});break}}p.video_id&&m.unshift(p.cover_url),e.umpActivityId=u,t=Object(i.a)({},e,{spu:o,skuPrices:d,hasSku:h.length>0}),S[l]=t,c(t),r("fetchGoodsShareCard",{price:"￥"+(Object(s.a)(d[0],"promotionPrice")/100).toFixed(2),imgUrl:Object(s.a)(e,"pictures[0].url"),markPrice:Object(s.a)(e,"origin"),alias:Object(s.a)(e,"alias")})}).catch(t=>{l(t.msg)}):Object(d.p)({itemId:o,storeId:C}).then(t=>{for(var{goods:e,spu:n}=a.a.toCamelCase(t),{id:o,pictures:u,video:d={}}=e,{tree:l}=n,m=0;m<l.length;m++){var p=l[m];if("s1"===p.k_s&&p.v){p.v.forEach(t=>{t.img_url&&(t.imgUrl=t.img_url)});break}}d.video_id&&u.unshift(d.cover_url),t=Object(i.a)({},e,{spu:n,hasSku:l.length>0}),S[o]=t,c(t),r("fetchGoodsShareCard",{price:"￥"+(Object(s.a)(n,"minPrice")/100).toFixed(2),imgUrl:Object(s.a)(e,"pictures[0].url"),markPrice:Object(s.a)(e,"origin"),alias:Object(s.a)(e,"alias")})}).catch(t=>{l(t.msg)});return m},fetchGoodsShareCard(t,e){var{state:r,commit:i}=t,{imgUrl:a,price:n="",markPrice:s,alias:o}=e,{state:u}=r,[c,l]=n.replace("￥","").split(".");return Object(d.g)({imgUrl:a,yuan:c,cent:l,markPrice:s?"￥"+s:"",title:1===u?"立即参团":"立即查看"}).then(t=>{i("setShareGoodsImg",{alias:o,url:t.value})})},getGoodsCustomers(t){var{state:e,commit:r}=t,{goodslist:a,activityId:n,headerBuyerId:s}=e,o=a.map(t=>t.itemId);n&&s&&o&&o.length>0&&Object(d.C)({goodsIds:o,activityId:n,headerBuyerId:s}).then(t=>{var e=a.map(e=>{var{itemId:r}=e,a=t[r];return a?Object(i.a)({},e,{customerCount:a.count,customerAvatar:a.customers}):Object(i.a)({},e,{customerCount:0,customerAvatar:[]})});r("setGoodslist",e)})},receiveCoupon(t,e){var{commit:r}=t;return Object(d.D)({activityId:e}).then(()=>{r("setCouponReceived",e)})}},g,I,j,D)}},r9xC:function(t,e,r){r.d(e,"c",function(){return n}),r.d(e,"d",function(){return s}),r.d(e,"j",function(){return o}),r.d(e,"i",function(){return u}),r.d(e,"e",function(){return c}),r.d(e,"h",function(){return l}),r.d(e,"b",function(){return m}),r.d(e,"f",function(){return p}),r.d(e,"m",function(){return h}),r.d(e,"a",function(){return y}),r.d(e,"l",function(){return f}),r.d(e,"k",function(){return g}),r.d(e,"g",function(){return v});var i=r("taYb"),a=r("7N3Y");function n(t,e){return(100===t||60===t)&&0===e}function s(t,e,r){return(100===t||60===t)&&1===e&&r}function o(t){return 3===t}function u(t){if(void 0===t&&(t=[]),"string"==typeof t)try{t=JSON.parse(t)}catch(e){t=[]}return t.map(t=>t.v).join("；")}function c(){return new Promise((t,e)=>{Object(a.e)().then(r=>{var a=i.a.toCamelCase(r);void 0===a.fireState||a&&(0===a.fireState||0!==a.reviewState)?e():t()}).catch(()=>{e()})})}var d=[{test:(t,e)=>201===e.feedback,stateText:"退款中",showSelffetch:!1,showRefund:!0},{test:t=>3===t,stateText:"待支付",showSelffetch:!1,showRefund:!1},{test:t=>5===t,stateText:"已支付",showSelffetch:!1,showRefund:!1},{test:t=>99===t,stateText:"已关闭",showSelffetch:!1,showRefund:!1},{test:(t,e)=>100===t&&e.verifyAt,stateText:"已完成",showSelffetch:!1,showRefund:(t,e)=>1===e.settleState},{test:(t,e)=>n(t,e.verifyAt),stateText:"待提货",showSelffetch:!0,showRefund:(t,e)=>1===e.settleState},{test:()=>!0,stateText:"订单异常",showSelffetch:!1,showRefund:!1}],l=t=>{var e,{state:r}=t,{stateText:i,showSelffetch:a,showRefund:n}=d.find(e=>e.test(r,t));return"boolean"!=typeof(e=n)&&(e=n(r,t)),{stateText:i,showSelffetch:a,showRefund:e}},m=t=>{for(var{length:e}=t,r=0,i=0;i<e;i++)r+=t[i].num;return r},p=t=>{var{orderNo:e}=t;return new Promise((t,r)=>{getApp().carmen({api:"youzan.trade.weapp.refunds/1.0.0/get",data:{order_no:e},success(e){void 0===e&&(e={}),t(i.a.toCamelCase(e))},fail(t){r(t)}})})};function h(t,e){if(e=+e,0===(t=+t)&&0===e)return{lon:0,lat:0};var r=t,i=e,a=Math.sqrt(r*r+i*i)+2e-5*Math.sin(i*Math.PI),n=Math.atan2(i,r)+3e-6*Math.cos(r*Math.PI);return{lon:t=a*Math.cos(n)+.0065,lat:e=a*Math.sin(n)+.006}}function y(t,e){if(e=+e,0===(t=+t)&&0===e)return{lon:0,lat:0};var r=t-.0065,i=e-.006,a=Math.sqrt(r*r+i*i)-2e-5*Math.sin(i*Math.PI),n=Math.atan2(i,r)-3e-6*Math.cos(r*Math.PI);return{lon:t=a*Math.cos(n),lat:e=a*Math.sin(n)}}var f=function(t,e,r){void 0===t&&(t="");var i=t.length;if(i>=e)return t;for(var a=0;a<e-i;a++)t=r+t;return t},g=function(t,e,r){void 0===t&&(t="");var i=t.length;if(i>=e)return t;for(var a=0;a<e-i;a++)t+=r;return t},v=t=>{var{headerBuyerId:e,alias:r,activityId:i}=t;return"/packages/groupbuying/buyer-trade/buying/index?headerBuyerId="+e+"&alias="+r+"&activityId="+i}}}; 
 			}); 
		__wxRoute = 'packages/groupbuying/@vant/weapp/dist/action-sheet/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/@vant/weapp/dist/action-sheet/index.js';	define("packages/groupbuying/@vant/weapp/dist/action-sheet/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("42i3",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"42i3":function(e,t,o){o.r(t);var s=o("py6f"),i=o("TzfB");Object(s.a)({classes:["list-class"],mixins:[i.a],props:{show:Boolean,title:String,cancelText:String,description:String,round:{type:Boolean,value:!0},zIndex:{type:Number,value:100},actions:{type:Array,value:[]},overlay:{type:Boolean,value:!0},closeOnClickOverlay:{type:Boolean,value:!0},closeOnClickAction:{type:Boolean,value:!0},safeAreaInsetBottom:{type:Boolean,value:!0}},methods:{onSelect(e){var{index:t}=e.currentTarget.dataset,{actions:o,closeOnClickAction:s,canIUseGetUserProfile:i}=this.data,l=o[t];l&&(this.$emit("select",l),s&&this.onClose(),"getUserInfo"===l.openType&&i&&wx.getUserProfile({desc:l.getUserProfileDesc||"  ",complete:e=>{this.$emit("getuserinfo",e)}}))},onCancel(){this.$emit("cancel")},onClose(){this.$emit("close")},onClickOverlay(){this.$emit("click-overlay"),this.onClose()}}})}})); 
 			}); 	require("packages/groupbuying/@vant/weapp/dist/action-sheet/index.js");
 		__wxRoute = 'packages/groupbuying/@vant/weapp/dist/area/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/@vant/weapp/dist/area/index.js';	define("packages/groupbuying/@vant/weapp/dist/area/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("s66F",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{s66F:function(e,t,s){s.r(t);var i=s("py6f"),a=s("vtdp"),r=s("6MKc");Object(i.a)({classes:["active-class","toolbar-class","column-class"],props:Object.assign(Object.assign({},a.a),{showToolbar:{type:Boolean,value:!0},value:{type:String,observer(e){this.code=e,this.setValues()}},areaList:{type:Object,value:{},observer:"setValues"},columnsNum:{type:null,value:3},columnsPlaceholder:{type:Array,observer(e){this.setData({typeToColumnsPlaceholder:{province:e[0]||"",city:e[1]||"",county:e[2]||""}})}}}),data:{columns:[{values:[]},{values:[]},{values:[]}],typeToColumnsPlaceholder:{}},mounted(){Object(r.n)(()=>{this.setValues()})},methods:{getPicker(){return null==this.picker&&(this.picker=this.selectComponent(".van-area__picker")),this.picker},onCancel(e){this.emit("cancel",e.detail)},onConfirm(e){var{index:t}=e.detail,{value:s}=e.detail;s=this.parseValues(s),this.emit("confirm",{value:s,index:t})},emit(e,t){t.values=t.value,delete t.value,this.$emit(e,t)},parseValues(e){var{columnsPlaceholder:t}=this.data;return e.map((e,s)=>!e||e.code&&e.name!==t[s]?e:Object.assign(Object.assign({},e),{code:"",name:""}))},onChange(e){var t,{index:s,picker:i,value:a}=e.detail;this.code=a[s].code,null===(t=this.setValues())||void 0===t||t.then(()=>{this.$emit("change",{picker:i,values:this.parseValues(i.getValues()),index:s})})},getConfig(e){var{areaList:t}=this.data;return t&&t[e+"_list"]||{}},getList(e,t){if("province"!==e&&!t)return[];var{typeToColumnsPlaceholder:s}=this.data,i=this.getConfig(e),a=Object.keys(i).map(e=>({code:e,name:i[e]}));if(null!=t&&("9"===t[0]&&"city"===e&&(t="9"),a=a.filter(e=>0===e.code.indexOf(t))),s[e]&&a.length){var r="province"===e?"":"city"===e?"000000".slice(2,4):"000000".slice(4,6);a.unshift({code:""+t+r,name:s[e]})}return a},getIndex(e,t){var s="province"===e?2:"city"===e?4:6,i=this.getList(e,t.slice(0,s-2));"9"===t[0]&&"province"===e&&(s=1),t=t.slice(0,s);for(var a=0;a<i.length;a++)if(i[a].code.slice(0,s)===t)return a;return 0},setValues(){var e=this.getPicker();if(e){var t=this.code||this.getDefaultCode(),s=this.getList("province"),i=this.getList("city",t.slice(0,2)),a=[],r=[],{columnsNum:c}=this.data;return c>=1&&(a.push(e.setColumnValues(0,s,!1)),r.push(this.getIndex("province",t))),c>=2&&(a.push(e.setColumnValues(1,i,!1)),r.push(this.getIndex("city",t)),i.length&&"00"===t.slice(2,4)&&([{code:t}]=i)),3===c&&(a.push(e.setColumnValues(2,this.getList("county",t.slice(0,4)),!1)),r.push(this.getIndex("county",t))),Promise.all(a).catch(()=>{}).then(()=>e.setIndexes(r)).catch(()=>{})}},getDefaultCode(){var{columnsPlaceholder:e}=this.data;if(e.length)return"000000";var t=Object.keys(this.getConfig("county"));if(t[0])return t[0];var s=Object.keys(this.getConfig("city"));return s[0]?s[0]:""},getValues(){var e=this.getPicker();return e?this.parseValues(e.getValues().filter(e=>!!e)):[]},getDetail(){var e=this.getValues(),t={code:"",country:"",province:"",city:"",county:""};if(!e.length)return t;var s=e.map(e=>e.name);return t.code=e[e.length-1].code,"9"===t.code[0]?(t.country=s[1]||"",t.province=s[2]||""):(t.province=s[0]||"",t.city=s[1]||"",t.county=s[2]||""),t},reset(e){return this.code=e||"",this.setValues()}}})}})); 
 			}); 	require("packages/groupbuying/@vant/weapp/dist/area/index.js");
 		__wxRoute = 'packages/groupbuying/@vant/weapp/dist/button/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/@vant/weapp/dist/button/index.js';	define("packages/groupbuying/@vant/weapp/dist/button/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("8LGa",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"8LGa":function(e,a,i){i.r(a);var t=i("py6f"),l=i("TzfB"),o=i("ECkf"),r=[l.a];Object(o.a)()&&r.push("wx://form-field-button"),Object(t.a)({mixins:r,classes:["hover-class","loading-class"],data:{baseStyle:""},props:{formType:String,icon:String,classPrefix:{type:String,value:"van-icon"},plain:Boolean,block:Boolean,round:Boolean,square:Boolean,loading:Boolean,hairline:Boolean,disabled:Boolean,loadingText:String,customStyle:String,loadingType:{type:String,value:"circular"},type:{type:String,value:"default"},dataset:null,size:{type:String,value:"normal"},loadingSize:{type:String,value:"20px"},color:String},methods:{onClick(e){this.$emit("click",e);var{canIUseGetUserProfile:a,openType:i,getUserProfileDesc:t,lang:l}=this.data;"getUserInfo"===i&&a&&wx.getUserProfile({desc:t||"  ",lang:l||"en",complete:e=>{this.$emit("getuserinfo",e)}})}}})}})); 
 			}); 	require("packages/groupbuying/@vant/weapp/dist/button/index.js");
 		__wxRoute = 'packages/groupbuying/@vant/weapp/dist/cell-group/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/@vant/weapp/dist/cell-group/index.js';	define("packages/groupbuying/@vant/weapp/dist/cell-group/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("vvoZ",Object.assign({},require("~/v.js").modules,{vvoZ:function(e,r,o){o.r(r);var t=o("py6f");Object(t.a)({props:{title:String,border:{type:Boolean,value:!0},inset:Boolean}})}})); 
 			}); 	require("packages/groupbuying/@vant/weapp/dist/cell-group/index.js");
 		__wxRoute = 'packages/groupbuying/@vant/weapp/dist/cell/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/@vant/weapp/dist/cell/index.js';	define("packages/groupbuying/@vant/weapp/dist/cell/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("tH8Z",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{tH8Z:function(e,l,i){i.r(l);var t=i("GYYO"),r=i("py6f");Object(r.a)({classes:["title-class","label-class","value-class","right-icon-class","hover-class"],mixins:[t.a],props:{title:null,value:null,icon:String,size:String,label:String,center:Boolean,isLink:Boolean,required:Boolean,clickable:Boolean,titleWidth:String,customStyle:String,arrowDirection:String,useLabelSlot:Boolean,border:{type:Boolean,value:!0},titleStyle:String},methods:{onClick(e){this.$emit("click",e.detail),this.jumpLink()}}})}})); 
 			}); 	require("packages/groupbuying/@vant/weapp/dist/cell/index.js");
 		__wxRoute = 'packages/groupbuying/@vant/weapp/dist/col/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/@vant/weapp/dist/col/index.js';	define("packages/groupbuying/@vant/weapp/dist/col/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("6hDj",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"6hDj":function(r,e,s){s.r(e);var u=s("NeL/"),t=s("py6f");Object(t.a)({relation:Object(u.b)("row"),props:{span:Number,offset:Number}})}})); 
 			}); 	require("packages/groupbuying/@vant/weapp/dist/col/index.js");
 		__wxRoute = 'packages/groupbuying/@vant/weapp/dist/field/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/@vant/weapp/dist/field/index.js';	define("packages/groupbuying/@vant/weapp/dist/field/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("KF13",Object.assign({},require("~/v.js").modules,{KF13:function(e,a,t){t.r(a);var i=t("6MKc"),l=t("py6f"),s={value:{type:String,observer(e){e!==this.value&&(this.setData({innerValue:e}),this.value=e)}},placeholder:String,placeholderStyle:String,placeholderClass:String,disabled:Boolean,maxlength:{type:Number,value:-1},cursorSpacing:{type:Number,value:50},autoFocus:Boolean,focus:Boolean,cursor:{type:Number,value:-1},selectionStart:{type:Number,value:-1},selectionEnd:{type:Number,value:-1},adjustPosition:{type:Boolean,value:!0},holdKeyboard:Boolean},r={type:{type:String,value:"text"},password:Boolean,confirmType:String,confirmHold:Boolean,alwaysEmbed:Boolean},o={autoHeight:Boolean,fixed:Boolean,showConfirmBar:{type:Boolean,value:!0},disableDefaultPadding:{type:Boolean,value:!0}};Object(l.a)({field:!0,classes:["input-class","right-icon-class","label-class"],props:Object.assign(Object.assign(Object.assign(Object.assign({},s),r),o),{size:String,icon:String,label:String,error:Boolean,center:Boolean,isLink:Boolean,leftIcon:String,rightIcon:String,autosize:null,required:Boolean,iconClass:String,clickable:Boolean,inputAlign:String,customStyle:String,errorMessage:String,arrowDirection:String,showWordLimit:Boolean,errorMessageAlign:String,readonly:{type:Boolean,observer:"setShowClear"},clearable:{type:Boolean,observer:"setShowClear"},clearTrigger:{type:String,value:"focus"},border:{type:Boolean,value:!0},titleWidth:{type:String,value:"6.2em"},clearIcon:{type:String,value:"clear"},extraEventParams:{type:Boolean,value:!1}}),data:{focused:!1,innerValue:"",showClear:!1},created(){this.value=this.data.value,this.setData({innerValue:this.value})},methods:{formatValue(e){var{maxlength:a}=this.data;return-1!==a&&e.length>a?e.slice(0,a):e},onInput(e){var{value:a=""}=e.detail||{},t=this.formatValue(a);return this.value=t,this.setShowClear(),this.emitChange(Object.assign(Object.assign({},e.detail),{value:t}))},onFocus(e){this.focused=!0,this.setShowClear(),this.$emit("focus",e.detail)},onBlur(e){this.focused=!1,this.setShowClear(),this.$emit("blur",e.detail)},onClickIcon(){this.$emit("click-icon")},onClickInput(e){this.$emit("click-input",e.detail)},onClear(){this.setData({innerValue:""}),this.value="",this.setShowClear(),Object(i.k)(()=>{this.emitChange({value:""}),this.$emit("clear","")})},onConfirm(e){var{value:a=""}=e.detail||{};this.value=a,this.setShowClear(),this.$emit("confirm",a)},setValue(e){this.value=e,this.setShowClear(),""===e&&this.setData({innerValue:""}),this.emitChange({value:e})},onLineChange(e){this.$emit("linechange",e.detail)},onKeyboardHeightChange(e){this.$emit("keyboardheightchange",e.detail)},emitChange(e){var a,{extraEventParams:t}=this.data;this.setData({value:e.value});var i=t?Object.assign(Object.assign({},e),{callback:e=>{a=e}}):e.value;return this.$emit("input",i),this.$emit("change",i),a},setShowClear(){var{clearable:e,readonly:a,clearTrigger:t}=this.data,{focused:i,value:l}=this,s=!1;e&&!a&&(s=!!l&&("always"===t||"focus"===t&&i));this.setData({showClear:s})},noop(){}}})}})); 
 			}); 	require("packages/groupbuying/@vant/weapp/dist/field/index.js");
 		__wxRoute = 'packages/groupbuying/@vant/weapp/dist/picker-column/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/@vant/weapp/dist/picker-column/index.js';	define("packages/groupbuying/@vant/weapp/dist/picker-column/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("TLXg",Object.assign({},require("~/v.js").modules,{TLXg:function(t,e,s){s.r(e);var i=s("py6f"),a=s("6MKc"),r=s("6S0u");Object(i.a)({classes:["active-class"],props:{valueKey:String,className:String,itemHeight:Number,visibleItemCount:Number,initialOptions:{type:Array,value:[]},defaultIndex:{type:Number,value:0,observer(t){this.setIndex(t)}}},data:{startY:0,offset:0,duration:0,startOffset:0,options:[],currentIndex:0},created(){var{defaultIndex:t,initialOptions:e}=this.data;this.set({currentIndex:t,options:e}).then(()=>{this.setIndex(t)})},methods:{getCount(){return this.data.options.length},onTouchStart(t){this.setData({startY:t.touches[0].clientY,startOffset:this.data.offset,duration:0})},onTouchMove(t){var{data:e}=this,s=t.touches[0].clientY-e.startY;this.setData({offset:Object(a.m)(e.startOffset+s,-this.getCount()*e.itemHeight,e.itemHeight)})},onTouchEnd(){var{data:t}=this;if(t.offset!==t.startOffset){this.setData({duration:200});var e=Object(a.m)(Math.round(-t.offset/t.itemHeight),0,this.getCount()-1);this.setIndex(e,!0)}},onClickItem(t){var{index:e}=t.currentTarget.dataset;this.setIndex(e,!0)},adjustIndex(t){for(var{data:e}=this,s=this.getCount(),i=t=Object(a.m)(t,0,s);i<s;i++)if(!this.isDisabled(e.options[i]))return i;for(var r=t-1;r>=0;r--)if(!this.isDisabled(e.options[r]))return r},isDisabled:t=>Object(r.f)(t)&&t.disabled,getOptionText(t){var{data:e}=this;return Object(r.f)(t)&&e.valueKey in t?t[e.valueKey]:t},setIndex(t,e){var{data:s}=this,i=-(t=this.adjustIndex(t)||0)*s.itemHeight;return t!==s.currentIndex?this.set({offset:i,currentIndex:t}).then(()=>{e&&this.$emit("change",t)}):this.set({offset:i})},setValue(t){for(var{options:e}=this.data,s=0;s<e.length;s++)if(this.getOptionText(e[s])===t)return this.setIndex(s);return Promise.resolve()},getValue(){var{data:t}=this;return t.options[t.currentIndex]}}})}})); 
 			}); 	require("packages/groupbuying/@vant/weapp/dist/picker-column/index.js");
 		__wxRoute = 'packages/groupbuying/@vant/weapp/dist/picker/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/@vant/weapp/dist/picker/index.js';	define("packages/groupbuying/@vant/weapp/dist/picker/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("s55C",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{s55C:function(e,t,s){s.r(t);var r=s("py6f"),n=s("vtdp");Object(r.a)({classes:["active-class","toolbar-class","column-class"],props:Object.assign(Object.assign({},n.a),{valueKey:{type:String,value:"text"},toolbarPosition:{type:String,value:"top"},defaultIndex:{type:Number,value:0},columns:{type:Array,value:[],observer(e){void 0===e&&(e=[]),this.simple=e.length&&!e[0].values,Array.isArray(this.children)&&this.children.length&&this.setColumns().catch(()=>{})}}}),beforeCreate(){Object.defineProperty(this,"children",{get:()=>this.selectAllComponents(".van-picker__column")||[]})},methods:{noop(){},setColumns(){var{data:e}=this,t=(this.simple?[{values:e.columns}]:e.columns).map((e,t)=>this.setColumnValues(t,e.values));return Promise.all(t)},emit(e){var{type:t}=e.currentTarget.dataset;this.simple?this.$emit(t,{value:this.getColumnValue(0),index:this.getColumnIndex(0)}):this.$emit(t,{value:this.getValues(),index:this.getIndexes()})},onChange(e){this.simple?this.$emit("change",{picker:this,value:this.getColumnValue(0),index:this.getColumnIndex(0)}):this.$emit("change",{picker:this,value:this.getValues(),index:e.currentTarget.dataset.index})},getColumn(e){return this.children[e]},getColumnValue(e){var t=this.getColumn(e);return t&&t.getValue()},setColumnValue(e,t){var s=this.getColumn(e);return null==s?Promise.reject(new Error("setColumnValue: 对应列不存在")):s.setValue(t)},getColumnIndex(e){return(this.getColumn(e)||{}).data.currentIndex},setColumnIndex(e,t){var s=this.getColumn(e);return null==s?Promise.reject(new Error("setColumnIndex: 对应列不存在")):s.setIndex(t)},getColumnValues(e){return(this.children[e]||{}).data.options},setColumnValues(e,t,s){void 0===s&&(s=!0);var r=this.children[e];return null==r?Promise.reject(new Error("setColumnValues: 对应列不存在")):JSON.stringify(r.data.options)===JSON.stringify(t)?Promise.resolve():r.set({options:t}).then(()=>{s&&r.setIndex(0)})},getValues(){return this.children.map(e=>e.getValue())},setValues(e){var t=e.map((e,t)=>this.setColumnValue(t,e));return Promise.all(t)},getIndexes(){return this.children.map(e=>e.data.currentIndex)},setIndexes(e){var t=e.map((e,t)=>this.setColumnIndex(t,e));return Promise.all(t)}}})}})); 
 			}); 	require("packages/groupbuying/@vant/weapp/dist/picker/index.js");
 		__wxRoute = 'packages/groupbuying/@vant/weapp/dist/row/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/@vant/weapp/dist/row/index.js';	define("packages/groupbuying/@vant/weapp/dist/row/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("2Ia4",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"2Ia4":function(t,e,r){r.r(e);var a=r("py6f"),s=r("NeL/");Object(a.a)({relation:Object(s.a)("col",function(t){var{gutter:e}=this.data;e&&t.setData({gutter:e})}),props:{gutter:{type:Number,observer:"setGutter"}},methods:{setGutter(){this.children.forEach(t=>{t.setData(this.data)})}}})}})); 
 			}); 	require("packages/groupbuying/@vant/weapp/dist/row/index.js");
 		__wxRoute = 'packages/groupbuying/@vant/weapp/dist/search/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/@vant/weapp/dist/search/index.js';	define("packages/groupbuying/@vant/weapp/dist/search/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("k83E",Object.assign({},require("~/v.js").modules,{k83E:function(e,t,a){a.r(t);var l=a("py6f"),i=a("ECkf");Object(l.a)({field:!0,classes:["field-class","input-class","cancel-class"],props:{value:{type:String,value:""},label:String,focus:Boolean,error:Boolean,disabled:Boolean,readonly:Boolean,inputAlign:String,showAction:Boolean,useActionSlot:Boolean,useLeftIconSlot:Boolean,useRightIconSlot:Boolean,leftIcon:{type:String,value:"search"},rightIcon:String,placeholder:String,placeholderStyle:String,actionText:{type:String,value:"取消"},background:{type:String,value:"#ffffff"},maxlength:{type:Number,value:-1},shape:{type:String,value:"square"},clearable:{type:Boolean,value:!0},clearTrigger:{type:String,value:"focus"},clearIcon:{type:String,value:"clear"},cursorSpacing:{type:Number,value:0}},methods:{onChange(e){Object(i.d)()&&this.setData({value:e.detail}),this.$emit("change",e.detail)},onCancel(){setTimeout(()=>{Object(i.d)()&&this.setData({value:""}),this.$emit("cancel"),this.$emit("change","")},200)},onSearch(e){this.$emit("search",e.detail)},onFocus(e){this.$emit("focus",e.detail)},onBlur(e){this.$emit("blur",e.detail)},onClear(e){this.$emit("clear",e.detail)},onClickInput(e){this.$emit("click-input",e.detail)}}})}})); 
 			}); 	require("packages/groupbuying/@vant/weapp/dist/search/index.js");
 		__wxRoute = 'packages/groupbuying/@vant/weapp/dist/switch/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/@vant/weapp/dist/switch/index.js';	define("packages/groupbuying/@vant/weapp/dist/switch/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("6PbK",Object.assign({},require("~/v.js").modules,{"6PbK":function(e,a,i){i.r(a);var t=i("py6f");Object(t.a)({field:!0,classes:["node-class"],props:{checked:null,loading:Boolean,disabled:Boolean,activeColor:String,inactiveColor:String,size:{type:String,value:"30"},activeValue:{type:null,value:!0},inactiveValue:{type:null,value:!1}},methods:{onClick(){var{activeValue:e,inactiveValue:a,disabled:i,loading:t}=this.data;if(!i&&!t){var l=this.data.checked===e?a:e;this.$emit("input",l),this.$emit("change",l)}}}})}})); 
 			}); 	require("packages/groupbuying/@vant/weapp/dist/switch/index.js");
 		__wxRoute = 'packages/groupbuying/@y/captain-weapp/dist/packages/rich-text/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/@y/captain-weapp/dist/packages/rich-text/index.js';	define("packages/groupbuying/@y/captain-weapp/dist/packages/rich-text/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Ydq0",{"+sPl":function(e,r){r.f={}.propertyIsEnumerable},"05HH":function(e,r){e.exports=!0},"1VQ0":function(e,r){r.f=Object.getOwnPropertySymbols},"2GSw":function(e,r){var t=0,a=Math.random();e.exports=function(e){return"Symbol(".concat(void 0===e?"":e,")_",(++t+a).toString(36))}},"2ZF1":function(e,r,t){var a=t("YCsW"),n=t("Ldgt");e.exports=function(e){return a(n(e))}},"5XpE":function(e,r,t){var a=t("MCfV"),n=t("dBdt"),o=t("jrUL"),i=Object.defineProperty;r.f=t("iz1E")?Object.defineProperty:function(e,r,t){if(a(e),r=o(r,!0),a(t),n)try{return i(e,r,t)}catch(e){}if("get"in t||"set"in t)throw TypeError("Accessors not supported!");return"value"in t&&(e[r]=t.value),e}},"5beo":function(e,r,t){var a=t("vI+r"),n=Math.max,o=Math.min;e.exports=function(e,r){return(e=a(e))<0?n(e+r,0):o(e,r)}},Bhxl:function(e,r,t){var a=t("FVBb"),n=t("abc7");e.exports=Object.keys||function(e){return a(e,n)}},FVBb:function(e,r,t){var a=t("acP9"),n=t("2ZF1"),o=t("YThL")(!1),i=t("la7o")("IE_PROTO");e.exports=function(e,r){var t,l=n(e),c=0,s=[];for(t in l)t!=i&&a(l,t)&&s.push(t);for(;r.length>c;)a(l,t=r[c++])&&(~o(s,t)||s.push(t));return s}},Ga3Z:function(e,r,t){var a=t("vI+r"),n=Math.min;e.exports=function(e){return e>0?n(a(e),9007199254740991):0}},Kz1y:function(e,r,t){r.__esModule=!0;var a,n=t("PSh9"),o=(a=n)&&a.__esModule?a:{default:a};r.default=o.default||function(e){for(var r=1;r<arguments.length;r++){var t=arguments[r];for(var a in t)Object.prototype.hasOwnProperty.call(t,a)&&(e[a]=t[a])}return e}},"L/1k":function(e,r,t){t("Pwuf"),e.exports=t("bfNg").Object.assign},Ldgt:function(e,r){e.exports=function(e){if(null==e)throw TypeError("Can't call method on  "+e);return e}},MCfV:function(e,r,t){var a=t("hHy5");e.exports=function(e){if(!a(e))throw TypeError(e+" is not an object!");return e}},NDfL:function(e,r,t){var a=t("5XpE"),n=t("T6NC");e.exports=t("iz1E")?function(e,r,t){return a.f(e,r,n(1,t))}:function(e,r,t){return e[r]=t,e}},OxgE:function(e,r){var t={}.toString;e.exports=function(e){return t.call(e).slice(8,-1)}},PSh9:function(e,r,t){e.exports={default:t("L/1k"),__esModule:!0}},Pwuf:function(e,r,t){var a=t("VraJ");a(a.S+a.F,"Object",{assign:t("t8lU")})},T6NC:function(e,r){e.exports=function(e,r){return{enumerable:!(1&e),configurable:!(2&e),writable:!(4&e),value:r}}},Tb9d:function(e,r){var t=e.exports="undefined"!=typeof window&&window.Math==Math?window:"undefined"!=typeof self&&self.Math==Math?self:Function("return this")();"number"==typeof __g&&(__g=t)},VraJ:function(e,r,t){var a=t("Tb9d"),n=t("bfNg"),o=t("w92l"),i=t("NDfL"),l=t("acP9"),c=function(e,r,t){var s,p,u,g=e&c.F,f=e&c.G,d=e&c.S,h=e&c.P,m=e&c.B,v=e&c.W,b=f?n:n[r]||(n[r]={}),x=b.prototype,y=f?a:d?a[r]:(a[r]||{}).prototype;for(s in f&&(t=r),t)(p=!g&&y&&void 0!==y[s])&&l(b,s)||(u=p?y[s]:t[s],b[s]=f&&"function"!=typeof y[s]?t[s]:m&&p?o(u,a):v&&y[s]==u?function(e){var r=function(r,t,a){if(this instanceof e){switch(arguments.length){case 0:return new e;case 1:return new e(r);case 2:return new e(r,t);}return new e(r,t,a)}return e.apply(this,arguments)};return r.prototype=e.prototype,r}(u):h&&"function"==typeof u?o(Function.call,u):u,h&&((b.virtual||(b.virtual={}))[s]=u,e&c.R&&x&&!x[s]&&i(x,s,u)))};c.F=1,c.G=2,c.S=4,c.P=8,c.B=16,c.W=32,c.U=64,c.R=128,e.exports=c},XDW6:function(e,r,t){var a=t("hHy5"),n=t("Tb9d").document,o=a(n)&&a(n.createElement);e.exports=function(e){return o?n.createElement(e):{}}},YCsW:function(e,r,t){var a=t("OxgE");e.exports=Object("z").propertyIsEnumerable(0)?Object:function(e){return"String"==a(e)?e.split(""):Object(e)}},YThL:function(e,r,t){var a=t("2ZF1"),n=t("Ga3Z"),o=t("5beo");e.exports=function(e){return function(r,t,i){var l,c=a(r),s=n(c.length),p=o(i,s);if(e&&t!=t){for(;s>p;)if((l=c[p++])!=l)return!0}else for(;s>p;p++)if((e||p in c)&&c[p]===t)return e||p||0;return!e&&-1}}},Ydq0:function(e,r,t){t.r(r);var a=t("Kz1y"),n=t.n(a),o={p:"margin: 0 0 1em;",div:"margin: 0; padding: 0;",h1:"font-size: 2em; margin: .67em 0; font-weight: bolder;",h2:"font-size: 18px; line-height: 22px; font-weight: bolder;",h3:"font-size: 15px; line-height: 18px; font-weight: bolder;",h4:"font-size: 15px;",h5:"font-size: 15px;",i:"font-style: italic;",cite:"font-style: italic;",em:"font-style: italic;",var:"font-style: italic;",address:"font-style: italic;",pre:"font-family: monospace; white-space: pre;",tt:"font-family: monospace;",code:"font-family: monospace; display: inline; background:#f5f5f5;",kbd:"font-family: monospace;",samp:"font-family: monospace;",big:"font-size: 1.17em;",small:"font-size: .83em;",sub:"font-size: .83em; vertical-align: sub;",sup:"font-size: .83em; vertical-align: super;",s:"text-decoration: line-through; display: inline;",strike:"text-decoration: line-through;",del:"text-decoration: line-through; display: inline;",strong:"display: inilne;",a:"color: deepskyblue; word-break: break-all; overflow: auto;",video:"text-align: center; margin: 10px 0;",img:"overflow: hidden; vertical-align: bottom; max-width: 100% !important; height: auto;",blockquote:"margin: 0 0 18px; padding: 0 0 0 15px; font-family:Courier, Calibri,\"宋体\"; border-left: 5px solid #eee;",ul:"margin: 20rpx 10rpx;",ol:"margin: 20rpx 10rpx;",li:"align-items: baseline; margin: 10rpx 0;",u:"text-decoration: underline;",hide:"display: none;",tr:"display: table-row;",th:"display: table-cell; vertical-align: middle; padding:5px 10px; font-size:28rpx; border:1px solid #ddd; word-break: break-all; background:#f0f0f0;",td:"display: table-cell; vertical-align: middle; padding:5px 10px; font-size:28rpx; border:1px solid #ddd; word-break: break-all;",figure:"overflow: hidden;",table:"table-layout: fixed; border-collapse: collapse; width: auto !important; display: table;",tbody:"display: table-row-group;"},i={section:"div",header:"div",footer:"div",article:"div",nav:"div",figure:"div",figcaption:"div",detail:"div",hgroup:"div",summary:"div",aside:"div",inherit:"div"};var l={strDiscode:function(e){return e=function(e){return e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=e.replace(/&Alpha;/g,"Α")).replace(/&Beta;/g,"Β")).replace(/&Gamma;/g,"Γ")).replace(/&Delta;/g,"Δ")).replace(/&Epsilon;/g,"Ε")).replace(/&Zeta;/g,"Ζ")).replace(/&Eta;/g,"Η")).replace(/&Theta;/g,"Θ")).replace(/&Iota;/g,"Ι")).replace(/&Kappa;/g,"Κ")).replace(/&Lambda;/g,"Λ")).replace(/&Mu;/g,"Μ")).replace(/&Nu;/g,"Ν")).replace(/&Xi;/g,"Ν")).replace(/&Omicron;/g,"Ο")).replace(/&Pi;/g,"Π")).replace(/&Rho;/g,"Ρ")).replace(/&Sigma;/g,"Σ")).replace(/&Tau;/g,"Τ")).replace(/&Upsilon;/g,"Υ")).replace(/&Phi;/g,"Φ")).replace(/&Chi;/g,"Χ")).replace(/&Psi;/g,"Ψ")).replace(/&Omega;/g,"Ω")).replace(/&alpha;/g,"α")).replace(/&beta;/g,"β")).replace(/&gamma;/g,"γ")).replace(/&delta;/g,"δ")).replace(/&epsilon;/g,"ε")).replace(/&zeta;/g,"ζ")).replace(/&eta;/g,"η")).replace(/&theta;/g,"θ")).replace(/&iota;/g,"ι")).replace(/&kappa;/g,"κ")).replace(/&lambda;/g,"λ")).replace(/&mu;/g,"μ")).replace(/&nu;/g,"ν")).replace(/&xi;/g,"ξ")).replace(/&omicron;/g,"ο")).replace(/&pi;/g,"π")).replace(/&rho;/g,"ρ")).replace(/&sigmaf;/g,"ς")).replace(/&sigma;/g,"σ")).replace(/&tau;/g,"τ")).replace(/&upsilon;/g,"υ")).replace(/&phi;/g,"φ")).replace(/&chi;/g,"χ")).replace(/&psi;/g,"ψ")).replace(/&omega;/g,"ω")).replace(/&thetasym;/g,"ϑ")).replace(/&upsih;/g,"ϒ")).replace(/&piv;/g,"ϖ")).replace(/&middot;/g,"·")}(e=function(e){return e=(e=(e=e.replace(/\r\n/g,"")).replace(/\n/g,"")).replace(/code/g,"wxxxcode-style")}(e=function(e){return e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=e.replace(/&OElig;/g,"Œ")).replace(/&oelig;/g,"œ")).replace(/&Scaron;/g,"Š")).replace(/&scaron;/g,"š")).replace(/&Yuml;/g,"Ÿ")).replace(/&fnof;/g,"ƒ")).replace(/&circ;/g,"ˆ")).replace(/&tilde;/g,"˜")).replace(/&ensp;/g,"")).replace(/&emsp;/g,"")).replace(/&thinsp;/g,"")).replace(/&zwnj;/g,"")).replace(/&zwj;/g,"")).replace(/&lrm;/g,"")).replace(/&rlm;/g,"")).replace(/&ndash;/g,"–")).replace(/&mdash;/g,"—")).replace(/&lsquo;/g,"‘")).replace(/&rsquo;/g,"’")).replace(/&sbquo;/g,"‚")).replace(/&ldquo;/g,"“")).replace(/&rdquo;/g,"”")).replace(/&bdquo;/g,"„")).replace(/&dagger;/g,"†")).replace(/&Dagger;/g,"‡")).replace(/&bull;/g,"•")).replace(/&hellip;/g,"…")).replace(/&permil;/g,"‰")).replace(/&prime;/g,"′")).replace(/&Prime;/g,"″")).replace(/&lsaquo;/g,"‹")).replace(/&rsaquo;/g,"›")).replace(/&oline;/g,"‾")).replace(/&euro;/g,"€")).replace(/&trade;/g,"™")).replace(/&larr;/g,"←")).replace(/&uarr;/g,"↑")).replace(/&rarr;/g,"→")).replace(/&darr;/g,"↓")).replace(/&harr;/g,"↔")).replace(/&crarr;/g,"↵")).replace(/&lceil;/g,"⌈")).replace(/&rceil;/g,"⌉")).replace(/&lfloor;/g,"⌊")).replace(/&rfloor;/g,"⌋")).replace(/&loz;/g,"◊")).replace(/&spades;/g,"♠")).replace(/&clubs;/g,"♣")).replace(/&hearts;/g,"♥")).replace(/&diams;/g,"♦")).replace(/&#39;/g,"'")}(e=function(e){return e=(e=(e=(e=(e=(e=e.replace(/&nbsp;/g," ")).replace(/&quot;/g,"'")).replace(/&amp;/g,"&")).replace(/&lt;/g,"<")).replace(/&gt;/g,">")).replace(/&#8226;/g,"•")}(e=function(e){return e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=e.replace(/&forall;/g,"∀")).replace(/&part;/g,"∂")).replace(/&exists;/g,"∃")).replace(/&empty;/g,"∅")).replace(/&nabla;/g,"∇")).replace(/&isin;/g,"∈")).replace(/&notin;/g,"∉")).replace(/&ni;/g,"∋")).replace(/&prod;/g,"∏")).replace(/&sum;/g,"∑")).replace(/&minus;/g,"−")).replace(/&lowast;/g,"∗")).replace(/&radic;/g,"√")).replace(/&prop;/g,"∝")).replace(/&infin;/g,"∞")).replace(/&ang;/g,"∠")).replace(/&and;/g,"∧")).replace(/&or;/g,"∨")).replace(/&cap;/g,"∩")).replace(/&cap;/g,"∪")).replace(/&int;/g,"∫")).replace(/&there4;/g,"∴")).replace(/&sim;/g,"∼")).replace(/&cong;/g,"≅")).replace(/&asymp;/g,"≈")).replace(/&ne;/g,"≠")).replace(/&le;/g,"≤")).replace(/&ge;/g,"≥")).replace(/&sub;/g,"⊂")).replace(/&sup;/g,"⊃")).replace(/&nsub;/g,"⊄")).replace(/&sube;/g,"⊆")).replace(/&supe;/g,"⊇")).replace(/&oplus;/g,"⊕")).replace(/&otimes;/g,"⊗")).replace(/&perp;/g,"⊥")).replace(/&sdot;/g,"⋅")}(e)))))},urlToHttpUrl:function(e,r){return new RegExp("^//").test(e)&&(e=r+":"+e),e}},c=/^<([-A-Za-z0-9_]+)((?:\s+[a-zA-Z_:][-a-zA-Z0-9_:.]*(?:\s*=\s*(?:(?:"[^"]*")|(?:'[^']*')|[^>\s]+))?)*)\s*(\/?)>/,s=/^<\/([-A-Za-z0-9_]+)[^>]*>/,p=/([a-zA-Z_:][-a-zA-Z0-9_:.]*)(?:\s*=\s*(?:(?:"((?:\\.|[^"])*)")|(?:'((?:\\.|[^'])*)')|([^>\s]+)))?/g,u=v("area,base,basefont,br,col,frame,hr,img,input,link,meta,param,embed,command,keygen,source,track,wbr"),g=v("a,address,code,article,applet,aside,audio,blockquote,button,canvas,center,dd,del,dir,div,dl,dt,fieldset,figcaption,figure,footer,form,frameset,h1,h2,h3,h4,h5,h6,header,hgroup,hr,iframe,ins,isindex,li,map,menu,noframes,noscript,object,ol,output,p,pre,section,script,table,tbody,td,tfoot,th,thead,tr,ul,video"),f=v("abbr,acronym,applet,b,basefont,bdo,big,br,button,cite,del,dfn,em,font,i,iframe,img,input,ins,kbd,label,map,object,q,s,samp,script,select,small,span,strike,strong,sub,sup,textarea,tt,u,var"),d=v("colgroup,dd,dt,li,options,p,td,tfoot,th,thead,tr"),h=v("checked,compact,declare,defer,disabled,ismap,multiple,nohref,noresize,noshade,nowrap,readonly,selected"),m=v("wxxxcode-style,script,style,view,scroll-view,block");function v(e){for(var r={},t=e.split(","),a=0;a<t.length;a++)r[t[a]]=!0;return r}var b=function(e,r){var t,a,n,o=[],i=e;for(o.last=function(){return this[this.length-1]};e;){if(a=!0,o.last()&&m[o.last()])e=e.replace(new RegExp("([\\s\\S]*?)</"+o.last()+"[^>]*>"),function(e,t){return t=t.replace(/<!--([\s\S]*?)-->|<!\[CDATA\[([\s\S]*?)]]>/g,"$1$2"),r.chars&&r.chars(t),""}),b("",o.last());else if(0==e.indexOf("<!--")?(t=e.indexOf("-->"))>=0&&(r.comment&&r.comment(e.substring(4,t)),e=e.substring(t+3),a=!1):0==e.indexOf("</")?(n=e.match(s))&&(e=e.substring(n[0].length),n[0].replace(s,b),a=!1):0==e.indexOf("<")&&(n=e.match(c))&&(e=e.substring(n[0].length),n[0].replace(c,v),a=!1),a){t=e.indexOf("<");for(var l="";0===t;)l+="<",t=(e=e.substring(1)).indexOf("<");l+=t<0?e:e.substring(0,t),e=t<0?"":e.substring(t),r.chars&&r.chars(l)}if(e==i)throw"Parse Error: "+e;i=e}function v(e,t,a,n){if(t=t.toLowerCase(),g[t])for(;o.last()&&f[o.last()];)b("",o.last());if(d[t]&&o.last()==t&&b("",t),(n=u[t]||!!n)||o.push(t),r.start){var i=[];a.replace(p,function(e,r){var t=arguments[2]?arguments[2]:arguments[3]?arguments[3]:arguments[4]?arguments[4]:h[r]?r:"";i.push({name:r,value:t,escaped:t.replace(/(^|[^\\])"/g,"$1\\\"")})}),r.start&&r.start(t,i,n)}}function b(e,t){if(t){t=t.toLowerCase();for(a=o.length-1;a>=0&&o[a]!=t;a--);}else var a=0;if(a>=0){for(var n=o.length-1;n>=a;n--)r.end&&r.end(o[n]);o.length=a}}b()},x="",y="",w={},k=(O("area,base,basefont,br,col,frame,hr,img,input,link,meta,param,embed,command,keygen,source,track,wbr"),O("br,a,code,address,article,applet,aside,audio,blockquote,button,canvas,center,dd,del,dir,div,dl,dt,fieldset,figcaption,figure,footer,form,frameset,h1,h2,h3,h4,h5,h6,header,hgroup,hr,iframe,ins,isindex,li,map,menu,noframes,noscript,object,ol,output,p,pre,section,script,table,tbody,td,tfoot,th,thead,tr,ul,video")),j=O("abbr,acronym,applet,b,basefont,bdo,big,button,cite,del,dfn,em,font,i,iframe,img,input,ins,kbd,label,map,object,q,s,samp,script,select,small,span,strike,strong,sub,sup,textarea,tt,u,var"),S=O("a,abbr,b,blockquote,br,code,col,colgroup,dd,del,div,dl,dt,em,fieldset,h1,h2,h3,h4,h5,h6,hr,i,img,ins,label,legend,li,ol,p,q,span,strong,sub,sup,table,tbody,td,tfoot,th,thead,tr,ul"),z=O("colgroup,dd,dt,li,options,p,td,tfoot,th,thead,tr");O("checked,compact,declare,defer,disabled,ismap,multiple,nohref,noresize,noshade,nowrap,readonly,selected"),O("wxxxcode-style,script,style,view,scroll-view,block");function O(e){for(var r={},t=e.split(","),a=0;a<t.length;a++)r[t[a]]=!0;return r}function P(e){var r=[];if(0==x.length||!w)return(i={node:"text"}).text=e,a=[i];e=e.replace(/\[([^\[\]]+)\]/g,":$1:");for(var t=new RegExp("[:]"),a=e.split(t),n=0;n<a.length;n++){var o=a[n],i={};w[o]?(i.node="element",i.tag="emoji",i.text=w[o],i.baseSrc=y):(i.node="text",i.text=o),r.push(i)}return r}var _=[],E=parseInt(1e5*Math.random(),10);function I(e,r){var t=Array.isArray(r)?r:[r||""];return t.push(e),t.join(" ")}function T(e){var r=i[e.tag]||e.tag;return n()({},e,{tag:r,nodes:(e.nodes||[]).map(T)})}Component({properties:{html:{type:String,value:"",observer:"htmlHandler"},canvasId:{type:String,value:"rich-text-"+E}},data:{nodes:[],showCanvas:!1},methods:{htmlHandler:function(e){var r=this,t=[],a=(function(e,r){e=function(e){return e.replace(/\r?\n+/g,"").replace(/<!--.*?-->/gi,"").replace(/\/\*.*?\*\//gi,"").replace(/[ ]+</gi,"<")}(e=function(e){return e.replace(/<\?xml.*\?>\n/,"").replace(/<.*!doctype.*\>\n/,"").replace(/<.*!DOCTYPE.*\>\n/,"")}(e)),e=l.strDiscode(e);var t=[],a={node:r,nodes:[],images:[],imageUrls:[]},n=0;return b(e,{start:function(e,o,i){S[e]||(e=k[e]?"div":"span");var c,s={tag:e,node:"element"};0===t.length?(s.index=n.toString(),n+=1):(void 0===(c=t[0]).nodes&&(c.nodes=[]),s.index=c.index+"."+c.nodes.length);if(k[e]?s.tagType="block":j[e]?s.tagType="inline":z[e]&&(s.tagType="closeSelf"),0!==o.length&&(s.attr=o.reduce(function(e,r){var t=r.name,a=r.value;return"class"==t&&(s.classStr=a),"style"==t&&(s.styleStr=a),e[t]?Array.isArray(e[t])?e[t].push(a):e[t]=[e[t],a]:e[t]=a,e},{})),"img"===s.tag){s.imgIndex=a.images.length;var p=s.attr.src||"";""==p[0]&&p.splice(0,1),p=l.urlToHttpUrl(p,"https"),s.attr.src=p,s.from=r,a.images.push(s),a.imageUrls.push(p)}if("font"===s.tag){var u=["x-small","small","medium","large","x-large","xx-large","-webkit-xxx-large"],g={color:"color",face:"font-family",size:"font-size"};for(var f in s.attr.style||(s.attr.style=[]),s.styleStr||(s.styleStr=""),g)if(s.attr[f]){var d="size"===f?u[s.attr[f]-1]:s.attr[f];s.attr.style.push(g[f]),s.attr.style.push(d),s.styleStr+=g[f]+": "+d+";"}}("source"===s.tag&&(a.source=s.attr.src),i)?(void 0===(c=t[0]||a).nodes&&(c.nodes=[]),c.nodes.push(s)):t.unshift(s)},end:function(e){var r=t.shift();if(r.tag,"video"===r.tag&&a.source&&(r.attr.src=a.source,delete a.source),0===t.length)a.nodes.push(r);else{var n=t[0];void 0===n.nodes&&(n.nodes=[]),n.nodes.push(r)}},chars:function(e){var r={node:"text",text:e,textArray:P(e)};if(0===t.length)r.index=n.toString(),n+=1,a.nodes.push(r);else{var o=t[0];void 0===o.nodes&&(o.nodes=[]),r.index=o.index+"."+o.nodes.length,o.nodes.push(r)}},comment:function(e){}}),a}(e.replace(/<a class="video-link".*?\/a>/g,"").replace(/(<svg .*?\/svg>)/g,function(e){return"<svg src=\""+encodeURI(e)+"\"></svg>"}).replace(/<(canvas|audio|iframe) .*?\/\1>/g,""),this.data.canvasId).nodes||[]).map(T).map(function(e){return function e(r,t){var a=r.attr,i=void 0===a?{}:a,l=r.index;if("element"===r.node){if("svg"===r.tag){var c=function(e){var r="",t="";r=e.indexOf("http://www.w3.org")<0?e.replace(/<svg(.*?)>/,function(e,r){return"<svg xmlns=\"http://www.w3.org/2000/svg\" "+r+">"}):e.replace(/\s+.*?http:\/\/www\.w3\.org.*?\s+/," xmlns=\"http://www.w3.org/2000/svg\" ");r=r.replace(/<svg(.*?)\s+style=('|")(.*?)\2/g,function(e,r,a,n){return t=n,"<svg "+r+" "});var a="data:image/svg+xml;utf8,"+encodeURI(r),n={};r.replace(/<svg(.*?)\s+viewbox=('|")(.*?)\2/g,function(e,r,t,o){var i=o.split(" "),l=i[2],c=i[3];n={src:a,width:l,height:c}});var o=n.width&&"number"==typeof+n&&n.height&&"number"==typeof+n.height;return{src:o?"":a,svgItem:o?n:null,style:t}}(decodeURI(i.src)),s=c.src,p=c.style,u=c.svgItem;return Array.isArray(t)&&t.push(n()({},u,{index:l})),{type:"node",name:"img",attrs:n()({},i,{src:s,style:p})}}return{type:"node",name:r.tag,attrs:n()({},i,{class:I(r.tag,i.class),style:(g=r.tag,f=r.styleStr||"",(o[g]||"")+(f||""))}),children:(r.nodes||[]).map(function(r){return e(r,t)})}}if("text"===r.node)return{type:"text",text:r.text};var g,f;return{}}(e,t)});this.setData({nodes:a,showCanvas:!!t.length},function(){t.length&&r.drawSvgImages(t)})},drawSvgImages:function(e){var r=this;e.reduce(function(e,t){return e.then(r.svgDrawerPromise.bind(r,t))},Promise.resolve()).then(function(){r.setSvgImages(function(){r.setData({showCanvas:!1})})}).catch(function(e){})},svgDrawerPromise:function(e){var r=this,t=e.width,a=e.height,n=e.src;return new Promise(function(o,i){var l=wx.createCanvasContext(r.data.canvasId,r);l.drawImage(n,0,0,t,a),l.draw(!1,function(){wx.canvasToTempFilePath({x:0,y:0,width:t,height:a,canvasId:r.data.canvasId,success:function(r){_.push({src:r.tempFilePath,index:e.index}),o()},fail:i},r)})})},setSvgImages:function(e){var r=this.data.nodes;_.forEach(function(e){var t=e.index,a=e.src,n=t.split(".").reduce(function(e,r){return"object"==typeof e&&Array.isArray(e.children)?e.children[r]:e[r]},r);"object"==typeof n&&"object"==typeof n.attrs&&(n.attrs.src=a)}),this.setData({nodes:r},e)},canvasErrorCallback:function(e){}}})},Yt5W:function(e,r){e.exports=function(e){if("function"!=typeof e)throw TypeError(e+" is not a function!");return e}},abc7:function(e,r){e.exports="constructor,hasOwnProperty,isPrototypeOf,propertyIsEnumerable,toLocaleString,toString,valueOf".split(",")},acP9:function(e,r){var t={}.hasOwnProperty;e.exports=function(e,r){return t.call(e,r)}},bfNg:function(e,r){var t=e.exports={version:"2.6.12"};"number"==typeof __e&&(__e=t)},dBdt:function(e,r,t){e.exports=!t("iz1E")&&!t("ejfp")(function(){return 7!=Object.defineProperty(t("XDW6")("div"),"a",{get:function(){return 7}}).a})},eDLK:function(e,r,t){var a=t("bfNg"),n=t("Tb9d"),o=n["__core-js_shared__"]||(n["__core-js_shared__"]={});(e.exports=function(e,r){return o[e]||(o[e]=void 0!==r?r:{})})("versions",[]).push({version:a.version,mode:t("05HH")?"pure":"global",copyright:"© 2020 Denis Pushkarev (zloirock.ru)"})},ejfp:function(e,r){e.exports=function(e){try{return!!e()}catch(e){return!0}}},hHy5:function(e,r){e.exports=function(e){return"object"==typeof e?null!==e:"function"==typeof e}},iz1E:function(e,r,t){e.exports=!t("ejfp")(function(){return 7!=Object.defineProperty({},"a",{get:function(){return 7}}).a})},jrUL:function(e,r,t){var a=t("hHy5");e.exports=function(e,r){if(!a(e))return e;var t,n;if(r&&"function"==typeof(t=e.toString)&&!a(n=t.call(e)))return n;if("function"==typeof(t=e.valueOf)&&!a(n=t.call(e)))return n;if(!r&&"function"==typeof(t=e.toString)&&!a(n=t.call(e)))return n;throw TypeError("Can't convert object to primitive value")}},la7o:function(e,r,t){var a=t("eDLK")("keys"),n=t("2GSw");e.exports=function(e){return a[e]||(a[e]=n(e))}},t8lU:function(e,r,t){var a=t("iz1E"),n=t("Bhxl"),o=t("1VQ0"),i=t("+sPl"),l=t("zarh"),c=t("YCsW"),s=Object.assign;e.exports=!s||t("ejfp")(function(){var e={},r={},t=Symbol(),a="abcdefghijklmnopqrst";return e[t]=7,a.split("").forEach(function(e){r[e]=e}),7!=s({},e)[t]||Object.keys(s({},r)).join("")!=a})?function(e,r){for(var t=l(e),s=arguments.length,p=1,u=o.f,g=i.f;s>p;)for(var f,d=c(arguments[p++]),h=u?n(d).concat(u(d)):n(d),m=h.length,v=0;m>v;)f=h[v++],a&&!g.call(d,f)||(t[f]=d[f]);return t}:s},"vI+r":function(e,r){var t=Math.ceil,a=Math.floor;e.exports=function(e){return isNaN(e=+e)?0:(e>0?a:t)(e)}},w92l:function(e,r,t){var a=t("Yt5W");e.exports=function(e,r,t){if(a(e),void 0===r)return e;switch(t){case 1:return function(t){return e.call(r,t)};case 2:return function(t,a){return e.call(r,t,a)};case 3:return function(t,a,n){return e.call(r,t,a,n)};}return function(){return e.apply(r,arguments)}}},zarh:function(e,r,t){var a=t("Ldgt");e.exports=function(e){return Object(a(e))}}}); 
 			}); 	require("packages/groupbuying/@y/captain-weapp/dist/packages/rich-text/index.js");
 		__wxRoute = 'packages/groupbuying/activity/list/components/act/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/activity/list/components/act/index.js';	define("packages/groupbuying/activity/list/components/act/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("LAP2",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{LAP2:function(e,a,i){i.r(a);var t=i("rqVN"),r=getApp();Object(t.b)({properties:{detail:{type:Object},isSmallScreen:{type:Boolean,value:!1}},methods:{onItemClick(){var{detail:e}=this.data;wx.navigateTo({url:"/packages/groupbuying/activity/detail/index?activityId="+e.id+"&alias="+e.alias})},onOrderClick(){var{detail:e}=this.data;wx.navigateTo({url:"/packages/groupbuying/header-order/index?activityId="+e.id})},onOrderFetchClick(){var{detail:e}=this.data;wx.navigateTo({url:"/packages/groupbuying/header-order/index?activityId="+e.id+"&state=60"})},onShareClick(){var{id:e,alias:a,name:i}=this.data.detail,t="packages/groupbuying/buyer-trade/buying/index?headerBuyerId="+r.getBuyerId()+"&alias="+a+"&activityId="+e+"&is_share=1";this.triggerEvent("share",{activityId:e,alias:a,shareConfig:{title:i,imageUrl:this.getCoverImage(),path:t}})},getCoverImage(){var{detail:e}=this.data,{imgUrl:a,items:i}=e,t=i[0].picture[0].url;return a||t||"https://img01.yzcdn.cn/image/share.png"}}})}})); 
 			}); 	require("packages/groupbuying/activity/list/components/act/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/components/coupon-cell/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/components/coupon-cell/index.js';	define("packages/groupbuying/buyer-trade/components/coupon-cell/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("swdt",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{swdt:function(e,o,a){a.r(o);var s=a("Fcif"),t=a("taYb"),u=a("svh/"),n=a("u8kV"),c=getApp();Object(n.b)({mapData:Object(s.a)({},Object(u.h)(["coupon","enableCoupons","disableCoupons"])),ready(){var e=this;this.on("communitybuy-coupon-change",function(o){void 0===o&&(o={}),o=t.a.toCamelCase(o),e.setCoupon(o)})},methods:Object(s.a)({},Object(u.g)(["setCoupon"]),{showCouponList(){var{enableCoupons:e,disableCoupons:o,coupon:a}=this.data,t={charge_coupon:e.slice(),unavailable_coupon:o.slice(),selected_coupon:a,exchangeParams:{}},u=c.db.set(Object(s.a)({},t));wx.navigateTo({url:"/packages/groupbuying/buyer-trade/coupon/index?dbid="+u})}})})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/components/coupon-cell/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-item/index.js';	define("packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("7uQi",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"7uQi":function(e,r,i){i.r(r);var s=i("rqVN");Object(s.b)({properties:{item:{type:Object},disabled:{type:Boolean}}})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-item/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-list-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-list-item/index.js';	define("packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-list-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ztC/",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"ztC/":function(e,t,a){a.r(t);var i=a("Fcif"),s=a("u8kV"),r=a("hHpg"),c=a("svh/");Object(s.b)({properties:{item:{type:Object}},data:{loading:!1,smallCase:!1},ready(){var{item:e}=this.data;(""+ +(e.value/100).toFixed(2)).length>5&&this.setYZData({smallCase:!0})},methods:Object(i.a)({},Object(c.e)(["receiveCoupon"]),{receive(){this.data.loading||(this.setYZData({loading:!0}),this.receiveCoupon(this.data.item.id).then(()=>{this.setYZData({loading:!1}),Object(r.a)("领取成功")}).catch(e=>{this.setYZData({loading:!1}),Object(r.a)(e.msg||e||"领取失败")}))}})})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-list-item/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-list/index.js';	define("packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("T0oo",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{T0oo:function(e,s,i){i.r(s);var t=i("Fcif"),o=i("svh/"),r=i("u8kV");Object(r.b)({mapData:Object(t.a)({},Object(o.h)(["couponList","couponListVisible","headerDetail"])),methods:Object(t.a)({},Object(o.g)(["setCouponListVisible"]),{onClose(){this.data.couponListVisible&&this.setCouponListVisible(!1)}})})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/components/coupon-pick/components/coupon-list/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/components/coupon-pick/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/components/coupon-pick/index.js';	define("packages/groupbuying/buyer-trade/components/coupon-pick/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("A6uy",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{A6uy:function(t,e,s){s.r(e);var a=s("Fcif"),i=s("svh/"),c=s("u8kV"),r=s("hHpg");Object(c.b)({externalClasses:["custom-class"],mapData:Object(a.a)({},Object(i.h)(["couponList","actDetail"])),methods:Object(a.a)({},Object(i.g)(["setCouponListVisible"]),{onCouponTap(){var{state:t}=this.data.actDetail||{};0!==t?this.setCouponListVisible(!0):Object(r.a)("活动开始后可领取优惠券")}})})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/components/coupon-pick/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/components/empty/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/components/empty/index.js';	define("packages/groupbuying/buyer-trade/components/empty/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ws3g",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{ws3g:function(e,r,s){s.r(r);var t=s("Fcif"),c=s("svh/"),u=s("u8kV");Object(u.b)({mapData:Object(t.a)({},Object(c.h)(["empty"]))})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/components/empty/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/components/float-nav/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/components/float-nav/index.js';	define("packages/groupbuying/buyer-trade/components/float-nav/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("COE/",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"COE/":function(e,a,t){t.r(a);var s=t("Fcif"),i=t("svh/"),r=t("u8kV");Object(r.b)({mapData:Object(s.a)({},Object(i.h)(["isHeader","templateModel","isIphoneX"]),Object(i.f)(["totalItem"])),data:{ready:!1,show:!1,floatNavClassName:"",className:"",styleHeight:"",maxHeight:144,nav:[]},ready(){var{isHeader:e,templateModel:a}=this.data;this.navList=[{name:"订单",icon:"orders-o",event:()=>{this.navigateToOrder()}},{name:"团长中心",icon:"user-o",event:()=>{this.navigateToHeaderCenter()}},{name:"个人中心",icon:"manager-o",event:()=>{this.navigateToPersonalCenter()}},{name:"arrow-down",icon:"arrow-down",event:()=>{this.onTrigger()}}],e?this.setYZData({maxHeight:192}):this.navList.splice(1,1),this.setYZData({nav:this.navList.map(e=>({name:e.name,icon:e.icon})),ready:!0,floatNavClassName:0===a?"float-nav--lower":""})},methods:Object(s.a)({},Object(i.g)(["setShareVisible","setCartVisible"]),Object(i.e)(["navigateToOrder","navigateToHeaderCenter","navigateToPersonalCenter"]),{share(){this.setShareVisible(!0)},showCart(){this.setCartVisible(!0)},eventHandler(e){var a=e.currentTarget.dataset.name,t=this.navList.find(e=>e.name===a);t&&t.event()},onTrigger(){var{show:e,maxHeight:a}=this.data,t=!e,s=t?"float-nav-icon--quick--show":"",i=t?"height: "+a+"px":"";this.setYZData({show:!this.data.show,className:s,styleHeight:i})}})})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/components/float-nav/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/components/number/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/components/number/index.js';	define("packages/groupbuying/buyer-trade/components/number/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("21OY",{"21OY":function(r,e){Component({properties:{item:Object}})}}); 
 			}); 	require("packages/groupbuying/buyer-trade/components/number/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/components/orderlist/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/components/orderlist/index.js';	define("packages/groupbuying/buyer-trade/components/orderlist/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Jmhs",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{Jmhs:function(t,a,e){e.r(a);var i=e("Fcif"),s=e("svh/"),d=e("u8kV"),r=e("a1Mm"),h=e("v6dD"),c=e("USaN");Object(d.b)({mapData:Object(i.a)({},Object(s.h)(["actDetail"])),data:{list:[],total:0,pageId:null,finished:!1,loading:!1,imgSize:"!40x40.jpg"},ready(){this.fetch()},methods:{fetch(){var{pageId:t,total:a,list:e,actDetail:i}=this.data;if(i&&i.id){var{id:s}=i,d={activityId:s,pageSize:20};t&&(d.pageId=t),this.setYZData({loading:!0}),Object(c.v)(d).then(t=>{var{list:i=[],pageId:s="",totalItems:d,imgSize:c}=t;i.forEach(t=>{t.customerAvatar=Object(r.a)(t.customerAvatar,c),t.payTime=Object(h.b)(t.payTime,"YYYY-MM-DD HH:mm:ss")}),0===a&&this.setYZData({total:d}),i.length<20&&this.setYZData({finished:!0}),this.setYZData({list:e.concat(i),loading:!1,pageId:s})})}else this.setYZData({finished:!0})},onLoad(){var{pageId:t,loading:a,finished:e}=this.data;!t||a||e||this.fetch()}}})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/components/orderlist/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/components/share/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/components/share/index.js';	define("packages/groupbuying/buyer-trade/components/share/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("6Ng9",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"6Ng9":function(e,i,s){s.r(i);var r=s("Fcif"),t=s("svh/"),a=s("u8kV");Object(a.b)({mapData:Object(r.a)({},Object(t.h)(["headerBuyerId","activityId","alias","detailInfo","detailVisible","shareVisible"])),methods:Object(r.a)({},Object(t.g)(["setShareVisible"]),{onClose(){this.setShareVisible(!1)}})})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/components/share/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/components/sku-wrap/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/components/sku-wrap/index.js';	define("packages/groupbuying/buyer-trade/components/sku-wrap/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("iEpQ",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{iEpQ:function(e,r,s){s.r(r);var i=s("Fcif"),u=s("svh/"),a=s("u8kV");Object(a.b)({mapData:Object(i.a)({},Object(u.h)(["skuData","skuVisible"]))})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/components/sku-wrap/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/components/sku/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/components/sku/index.js';	define("packages/groupbuying/buyer-trade/components/sku/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("KWEq",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{KWEq:function(e,t,a){a.r(t);var s=a("Fcif"),u=a("svh/"),i=a("u8kV"),r=a("hHpg"),l=a("Y3OW");a("oLdL");Object(i.b)({properties:{skuData:{type:Object,observer(e,t){e&&e.spu&&e.spu.list&&e.skuPrices&&(e.spu=this.makeSkuIntersected(e),this.setData({skuData:e}))}},skuVisible:{type:Boolean,observer(e,t){t||t===e||this.resetSkuSelect()}}},mapData:Object(s.a)({},Object(u.h)(["loading"])),data:{selected:[],selectedData:null,num:1,minusDisable:!0,plusDisable:!1,maxNum:1/0,skuImage:"",defaultImage:""},methods:Object(s.a)({},Object(u.g)(["setSkuVisible"]),Object(u.e)(["changeOrder"]),{closePopup(){this.setSkuVisible(!1)},makeSkuIntersected(e){var t=new Map(e.spu.list.map(e=>[e.id,e])),a=e.skuPrices.map(e=>{var a=t.get(e.skuId);return a.price=e.promotionPrice,a.originPrice=e.price,a}),u={};a.forEach(e=>{JSON.parse(e.sku).forEach(e=>{u[e.k]||(u[e.k]=[]),u[e.k].push(e.v)})});var i=[];return e.spu.tree.forEach(e=>{if(u[e.k]){var t=[];e.v.forEach(a=>{u[e.k].includes(a.name)&&t.push(a)}),e.v=t,i.push(e)}}),i=i.map(e=>Object(s.a)({},e,{count:e.v.length})),Object(s.a)({},e.spu,{list:a,tree:i})},resetSkuSelect(){if(this.data.skuData){var{quota:e,quotaUsed:t,spu:a,pictures:s}=this.data.skuData,{stockNum:u}=a,i={selected:[],selectedData:null,num:1,minusDisable:!0,plusDisable:!1,maxNum:1/0,skuImage:"",defaultImage:""};if(e>0&&e-t<u){var r=e-t;Math.min(r,u)<2&&(i.plusDisable=!1)}s.length&&(i.defaultImage=s[0].url),this.setYZData(i)}},onImgAction(){var{skuImage:e,defaultImage:t}=this.data,a=e?[e]:[t];wx.previewImage({urls:a})},chooseSku(e){var{spu:t}=this.data.skuData,{tree:a,list:s}=t,u=a.length,{skuIndex:i,skuValueIndex:r,skuValueId:l,skuValueImage:c=""}=e.target.dataset,{selected:d}=this.data,n=d.slice();if(n[i]={id:l,skuValueIndex:r},this.filterNotNull(n).length===u){var m=s.find(e=>{for(var t=!0,a=0;a<u;a++)if(n[a].id!==e["s"+(a+1)]){t=!1;break}return t});m&&this.setYZData({selectedData:m})}this.setYZData({selected:n,skuImage:c})},filterNotNull:e=>e.filter(e=>e),plus(){var{num:e}=this.data;this.setNum(e+1)},minus(){var{num:e}=this.data;this.setNum(e-1)},change(e){var t=this.format(e.detail.value);this.setNum(t)},blur(e){var t=e.detail.value,a=this.format(t);t!==this.data.currentValue&&this.setNum(a)},format:e=>(e=Object(l.a)(String(e)),e=isNaN(e)||""===e?0:+e),setNum(e){var{skuData:t,selectedData:a}=this.data,{quota:s,quotaUsed:u,spu:i}=t,l=a?a.stockNum:i.stockNum,c=l;if(s>0){var d=s-u;if(c=Math.min(c,d),e>d&&e<l)return void Object(r.a)("已经超出限购了")}e>l?Object(r.a)("已经没有库存了"):e<1?Object(r.a)("最少选择一件"):(this.setYZData({minusDisable:e<=1,plusDisable:e>=c}),this.setYZData({num:e}))},confirm(){var{selectedData:e,num:t}=this.data;if(e){var{itemId:a,id:s}=e;this.changeOrder({goodsId:a,delta:t,skuId:s,umpActivityId:this.data.skuData.umpActivityId}),this.closePopup()}else Object(r.a)("请先选择商品规格")}})})},oLdL:function(e,t,a){function s(e){return Object.keys(e).reduce((t,a)=>t.concat(a+"="+e[a]),[]).join("&")}a.d(t,"a",function(){return s})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/components/sku/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/components/stepper/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/components/stepper/index.js';	define("packages/groupbuying/buyer-trade/components/stepper/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("QaGX",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{QaGX:function(t,a,e){e.r(a);var r=e("Fcif"),s=e("rqVN"),i=e("hHpg"),u=e("Y3OW");Object(s.b)({externalClasses:["custom-class"],properties:{detail:Object,disableInput:Boolean},data:{currentValue:0},observers:{"detail.**":function(t){var{num:a}=t.orderInfo;a!==this.data.currentValue&&this.setYZData({currentValue:a})}},methods:{plus(){var{detail:t}=this.data,{orderInfo:a}=t,{max:e,num:r,reason:s}=a;r>=e?Object(i.a)(s):this.triggerEvent("plus",this.data.detail)},minus(){var{detail:t}=this.data,{orderInfo:a}=t,{num:e}=a;0!==e&&this.triggerEvent("minus",this.data.detail)},change(t){var a=this.format(t.detail.value);this.setYZData({currentValue:a}),this.triggerEvent("change",Object(r.a)({},this.data.detail,{num:a}))},blur(t){var a=this.format(t.detail.value);this.setYZData({currentValue:a}),this.triggerEvent("change",Object(r.a)({},this.data.detail,{num:a}))},tap(){},focus(){this.triggerEvent("focus",this.data.detail)},formatNumber:t=>Object(u.a)(String(t)),format(t){var{max:a,reason:e}=this.data.detail.orderInfo;return t=this.formatNumber(t),(t=isNaN(t)||""===t?0:+t)>=a?(Object(i.a)(e),t=a):t>9999?(Object(i.a)("数量超出范围"),t=9999):0===t&&Object(i.a)("最少选择一件"),t}}})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/components/stepper/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/components/template-1/buy-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/components/template-1/buy-list/index.js';	define("packages/groupbuying/buyer-trade/components/template-1/buy-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("eoir",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{eoir:function(i,t,s){s.r(t);var e=s("Fcif"),a=s("DXKY"),r=s("svh/"),o=s("u8kV");Object(o.b)({mapData:Object(e.a)({},Object(r.h)(["categoryList","skuVisible","skuData"]),Object(r.f)(["buyinglist","isBuying"])),data:{active:0,isFixed:!1,listNum:20,_buyingList:[]},ready(){a.a.on("buying:onListReachBottom",()=>{this.listLoadMore()})},detached(){a.a.off("buying:onListReachBottom")},observers:{"buyinglist.**":function(i){this.setData({_buyingList:i.slice(0,this.data.listNum)})}},methods:{listLoadMore(){var i=this.data.listNum+20;this.setYZData({listNum:i,_buyingList:this.data.buyinglist.slice(0,i)})},onChange(i){var t=i.detail.index;this.setYZData({active:t})},onScroll(i){var{isFixed:t}=i.detail;this.setYZData({isFixed:t})}}})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/components/template-1/buy-list/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/components/template-1/buyer-info/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/components/template-1/buyer-info/index.js';	define("packages/groupbuying/buyer-trade/components/template-1/buyer-info/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("wNBo",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{wNBo:function(e,t,s){s.r(t);var r=s("Fcif"),i=s("svh/"),a=s("u8kV");Object(a.b)({mapData:Object(r.a)({},Object(i.h)(["mobile","buyerMsg"]),Object(i.f)(["isBuying"])),methods:Object(r.a)({},Object(i.g)(["setMobile","setBuyerMsg"]),{payToHeader(){this.triggerEvent("trade")},onPhoneChange(e){this.setMobile(e.detail)},onBuyerMsgChange(e){this.setBuyerMsg(e.detail)}})})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/components/template-1/buyer-info/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/components/template-1/cart/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/components/template-1/cart/index.js';	define("packages/groupbuying/buyer-trade/components/template-1/cart/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ezng",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{ezng:function(e,t,i){i.r(t);var s=i("Fcif"),r=i("svh/"),a=i("u8kV");Object(a.b)({mapData:Object(s.a)({},Object(r.h)(["cartVisible"]),Object(r.f)(["totalItem","cartlist"])),methods:Object(s.a)({},Object(r.g)(["setCartVisible"]),Object(r.e)(["clearOriginlist","changeOrder"]),{closePopup(){this.setCartVisible(!1)},_clearOriginlist(){this.clearOriginlist()},onPlus(e){var{id:t,skuId:i}=e.detail;this.changeOrder({goodsId:t,skuId:i,delta:1})},onMinus(e){var{id:t,skuId:i}=e.detail;this.changeOrder({goodsId:t,skuId:i,delta:-1})},onChange(e){var{id:t,skuId:i,num:s}=e.detail;this.changeOrder({goodsId:t,skuId:i,num:s})},onTrade(){this.setCartVisible(!1),this.triggerEvent("trade")}})})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/components/template-1/cart/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/components/template-1/header-info/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/components/template-1/header-info/index.js';	define("packages/groupbuying/buyer-trade/components/template-1/header-info/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ixMa",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{ixMa:function(e,a,r){r.r(a);var t=r("Fcif"),i=r("svh/"),s=r("u8kV");Object(s.b)({mapData:Object(t.a)({},Object(i.h)(["headerDetail","showNear","showSwitch","showMobile"])),methods:Object(t.a)({},Object(i.g)(["setNear"]),{switch(){var{showSwitch:e,headerDetail:a}=this.data,{headerBuyerId:r}=a;e&&wx.navigateTo({url:"/packages/groupbuying/location/index?headerBuyerId="+r})},onTap(){this.setNear(!1)}})})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/components/template-1/header-info/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/components/template-1/item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/components/template-1/item/index.js';	define("packages/groupbuying/buyer-trade/components/template-1/item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("XDtj",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{XDtj:function(t,e,i){i.r(e);var s=i("Fcif"),a=i("u8kV"),d=i("svh/");Object(a.b)({properties:{item:Object,skuVisible:{type:Boolean,observer(t){this.setYZData({hideStepper:t&&this.data.skuData.id===this.data.item.itemId})}},isBuying:{type:Boolean,value:!0}},data:{hideStepper:!1},methods:Object(s.a)({},Object(d.e)(["showDetail","plus","minus","change","getItemDetail"]),Object(d.g)(["setSkuData","setSkuVisible"]),{onShowDetail(){var{itemId:t}=this.data.item;this.showDetail({goodsId:t})},onPlus(){var{itemId:t}=this.data.item;this.plus({goodsId:t})},onMinus(){var{itemId:t}=this.data.item;this.minus({goodsId:t})},onChange(t){var{itemId:e,num:i}=t.detail;this.change({itemId:e,num:i})},onFocus(){var{itemId:t}=this.data.item;this.getItemDetail(t).then(t=>{var{hasSku:e}=t;e&&(this.setSkuData(t),this.setSkuVisible(!0),this.setYZData({hideStepper:!0}))})}})})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/components/template-1/item/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/components/template-1/main/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/components/template-1/main/index.js';	define("packages/groupbuying/buyer-trade/components/template-1/main/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("2k4q",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"2k4q":function(e,r,s){s.r(r);var t=s("u8kV");Object(t.b)({methods:{payToHeader(){this.triggerEvent("trade")}}})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/components/template-1/main/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/components/template-1/notice-bar/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/components/template-1/notice-bar/index.js';	define("packages/groupbuying/buyer-trade/components/template-1/notice-bar/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("qqph",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{Om1d:function(e,t,a){var i=a("B9LC");t.a=i.a},qqph:function(e,t,a){a.r(t);var i=a("Fcif"),s=a("svh/"),c=a("u8kV"),r=a("Om1d");Object(c.b)({mapData:Object(i.a)({},Object(s.h)(["actDetail"])),data:{leftIcon:"https://b.yzcdn.cn/fix-base64/4d95914fb5cd5fa4b885756a1ecdc8b247bea5b994d4ddbf85942a5a456429d0.png",noticeText:""},ready(){var{actDetail:e}=this.data;e?this.initNoticeText():this.setYZData({noticeText:"团长暂未开团"})},methods:{initNoticeText(){var e,t,{state:a,startTime:i,endTime:s}=this.data.actDetail;switch(a){case 0:e="距离本次团购活动开始还有",t=i;break;case 1:e="距离本次团购活动结束还有",t=s;break;case 2:e="本次团购活动已结束，下次记得早点来呦";break;default:e="距离本次团购活动结束还有";}if(2!==a){var c=t-new Date().getTime();new r.a(c,{onChange:t=>{var a;a=t.day>0?" "+t.day+" 天 "+t.hour+" 时 "+t.minute+" 分 "+t.second+" 秒":" "+t.hour+" 时 "+t.minute+" 分 "+t.second+" 秒",this.setYZData({noticeText:e+a})},onEnd:()=>{wx.startPullDownRefresh()}})}else this.setYZData({noticeText:e})}}})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/components/template-1/notice-bar/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/components/template-1/pay/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/components/template-1/pay/index.js';	define("packages/groupbuying/buyer-trade/components/template-1/pay/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("EXlI",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{EXlI:function(e,t,r){r.r(t);var a=r("Fcif"),i=r("svh/"),s=r("u8kV");Object(s.b)({mapData:Object(a.a)({},Object(i.h)(["payStatus"]),Object(i.f)(["isBuying","totalItem","finalPrice"])),methods:{payToHeader(){this.triggerEvent("trade")}}})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/components/template-1/pay/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/components/template-1/suspension-button/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/components/template-1/suspension-button/index.js';	define("packages/groupbuying/buyer-trade/components/template-1/suspension-button/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("u01x",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{NERQ:function(e,t,s){var n=[],a={show:!1,title:"",width:null,theme:"default",message:"",zIndex:100,overlay:!0,selector:"#van-dialog",className:"",asyncClose:!1,beforeClose:null,transition:"scale",customStyle:"",messageAlign:"",overlayStyle:"",confirmButtonText:"确认",cancelButtonText:"取消",showConfirmButton:!0,showCancelButton:!1,closeOnClickOverlay:!1,confirmButtonOpenType:""},c=Object.assign({},a);var o=e=>(e=Object.assign(Object.assign({},c),e),new Promise((t,s)=>{var a,c=(("function"==typeof e.context?e.context():e.context)||(a=getCurrentPages())[a.length-1]).selectComponent(e.selector);delete e.context,delete e.selector,c&&(c.setData(Object.assign({callback:(e,n)=>{"confirm"===e?t(n):s(n)}},e)),wx.nextTick(()=>{c.setData({show:!0})}),n.push(c))}));o.alert=e=>o(e),o.confirm=e=>o(Object.assign({showCancelButton:!0},e)),o.close=()=>{n.forEach(e=>{e.close()}),n=[]},o.stopLoading=()=>{n.forEach(e=>{e.stopLoading()})},o.currentOptions=c,o.defaultOptions=a,o.setDefaultOptions=e=>{c=Object.assign(Object.assign({},c),e),o.currentOptions=c},o.resetDefaultOptions=()=>{c=Object.assign({},a),o.currentOptions=c},o.resetDefaultOptions(),t.a=o},u01x:function(e,t,s){s.r(t);var n=s("Fcif"),a=s("svh/"),c=s("u8kV"),o=s("NERQ");Object(c.b)({data:{icon:"https://b.yzcdn.cn/fix-base64/9dc40f9b9654c45b34eecf4e961fd0ef9f4d0217e66b3029c945f4c2125f6511.png",text:"活动说明"},mapData:Object(n.a)({},Object(a.h)(["actDetail"])),methods:{showNotice(){var{notice:e}=this.data.actDetail;o.a.alert({title:"团购活动说明",message:e,confirmButtonText:"我知道了"})}}})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/components/template-1/suspension-button/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/components/template-2/buy-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/components/template-2/buy-list/index.js';	define("packages/groupbuying/buyer-trade/components/template-2/buy-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Wdlc",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{Wdlc:function(t,i,s){s.r(i);var a=s("Fcif"),e=s("DXKY"),r=s("svh/"),d=s("u8kV");Object(d.b)({mapData:Object(a.a)({},Object(r.h)(["categoryList","skuVisible","skuData"]),Object(r.f)(["buyinglist","isBuying"])),data:{active:0,isFixed:!1,listNum:20,_buyingList:[]},ready(){e.a.on("buying:onListReachBottom",()=>{this.listLoadMore()})},detached(){e.a.off("buying:onListReachBottom")},observers:{"buyinglist.**":function(t){var{active:i,categoryList:s}=this.data,a=this.displayList(t,i,s);this.setData({_buyingList:a.slice(0,this.data.listNum)})}},methods:{displayList(t,i,s){void 0===s&&(s=[]);var a=s.length>i?s[i]:null,e=a?a.categoryId:-1;return 0===s.length||-1===e?t:t.filter(t=>t.categoryIds&&t.categoryIds.indexOf(e)>-1)},listLoadMore(){var t=this.data.listNum+20,{active:i,buyinglist:s,categoryList:a}=this.data,e=0===i?s:this.displayList(s,i,a);this.setYZData({listNum:t,_buyingList:e.slice(0,t)})},onChange(t){var i=t.detail.index;this.setYZData({active:i,listNum:0},()=>{this.listLoadMore()})},onScroll(t){var{isFixed:i}=t.detail;this.setYZData({isFixed:i})}}})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/components/template-2/buy-list/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/components/template-2/cart/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/components/template-2/cart/index.js';	define("packages/groupbuying/buyer-trade/components/template-2/cart/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("4Gjp",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"4Gjp":function(t,i,e){e.r(i);var s=e("Fcif"),r=e("svh/"),d=e("u8kV");Object(d.b)({mapData:Object(s.a)({},Object(r.h)(["cartVisible"]),Object(r.f)(["totalItem","cartlist"])),methods:Object(s.a)({},Object(r.g)(["setCartVisible"]),Object(r.e)(["clearOriginlist","changeOrder"]),{closePopup(){this.setCartVisible(!1)},_clearOriginlist(){this.clearOriginlist()},onPlus(t){var{id:i,skuId:e,umpActivityId:s}=t.detail;this.changeOrder({goodsId:i,skuId:e,delta:1,umpActivityId:s})},onMinus(t){var{id:i,skuId:e,umpActivityId:s}=t.detail;this.changeOrder({goodsId:i,skuId:e,delta:-1,umpActivityId:s})},onChange(t){var{id:i,skuId:e,num:s,umpActivityId:r}=t.detail;this.changeOrder({goodsId:i,skuId:e,num:s,umpActivityId:r})},onTrade(){this.setCartVisible(!1),this.triggerEvent("trade")}})})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/components/template-2/cart/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/components/template-2/detail-wrap/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/components/template-2/detail-wrap/index.js';	define("packages/groupbuying/buyer-trade/components/template-2/detail-wrap/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Izrg",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{Izrg:function(e,r,i){i.r(r);var s=i("Fcif"),t=i("svh/"),a=i("u8kV");Object(a.b)({mapData:Object(s.a)({},Object(t.h)(["detailInfo","detailVisible"]))})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/components/template-2/detail-wrap/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/components/template-2/detail/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/components/template-2/detail/index.js';	define("packages/groupbuying/buyer-trade/components/template-2/detail/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("QuGp",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{QuGp:function(t,e,i){i.r(e);var s=i("Fcif"),a=i("svh/"),o=i("u8kV"),n=i("B9LC"),d=i("r9xC");Object(o.b)({properties:{detailVisible:{type:Boolean,value:!1,observer(t,e){t&&t!==e?this.setCountTime():this.countDown&&this.countDown.stop&&this.countDown.stop(),setTimeout(()=>{t&&this.data.detailInfo.video&&this.data.detailInfo.video.videoId?this.setYZData({videoState:0},()=>{this.videoContext=wx.createVideoContext("myVideo",this)}):this.videoContext=null},100)}}},mapData:Object(s.a)({},Object(a.h)(["detailInfo","headerDetail","actDetail","limitDiscountDetail","limitDiscountList","limitDiscountIndex","goodsPictures"]),Object(a.f)(["isBuying","currentPrice","getDetailInfo"])),data:{autoplayTime:3e3,showIndicators:!1,time:{text:"距离结束仅剩",showTime:!0,h:0,m:0,s:0},videoState:0,countDown:null},ready(){this.setCountTime()},methods:Object(s.a)({},Object(a.g)(["setDetailVisible","setShareVisible"]),Object(a.e)(["plus","minus","changeOrder"]),{setCountTime(){var{detailInfo:t,actDetail:e,limitDiscountDetail:i}=this.data;if(t&&t.isLimitDiscount){var{startTime:s,endTime:a,status:o}=i,u=+Date.now(),r="未开始"===o?s-u:a-u;r>0&&(this.countDown=new n.a(r,{onChange:t=>{var{day:e,hour:i,minute:s,second:a}=t;this.setYZData({"time.d":Object(d.l)(String(e),2,"0"),"time.h":Object(d.l)(String(i),2,"0"),"time.m":Object(d.l)(String(s),2,"0"),"time.s":Object(d.l)(String(a),2,"0")})}}))}else if(e){var{startTime:l,endTime:h,state:c}=e,m=+Date.now(),v=0===c?l-m:h-m;v>0&&2!==c?this.countDown=new n.a(v,{onChange:t=>{var{day:e,hour:i,minute:s,second:a}=t,o=24*e+i;this.setYZData({"time.h":Object(d.l)(String(o),2,"0"),"time.m":Object(d.l)(String(s),2,"0"),"time.s":Object(d.l)(String(a),2,"0")})},onEnd:()=>{this.setEnd()}}):this.setEnd()}},closePopup(){var{videoState:t}=this.data;if(1===t)return this.setYZData({videoState:2}),void this.pauseVideo();this.setDetailVisible(!1)},onPlus(){var t,{detailInfo:e}=this.data,{skuPrices:i=[]}=e,s=i?null==(t=i[0])?void 0:t.skuId:null;this.plus({goodsId:e.id,umpActivityId:e.umpActivityId,skuId:s})},onMinus(){var t,{detailInfo:e}=this.data,{skuPrices:i=[]}=e,s=i?null==(t=i[0])?void 0:t.skuId:null;this.minus({goodsId:e.id,umpActivityId:e.umpActivityId,skuId:s})},onChange(t,e){var{id:i,skuId:s}=t,{detailInfo:a}=this.data;this.changeOrder({goodsId:i,skuId:s,num:e,umpActivityId:a.umpActivityId})},share(){this.setShareVisible(!0)},setEnd(){this.setYZData({"time.showTime":!1})},onSwiperChange(t){0!==t.detail.current&&this.videoContext&&this.pauseVideo()},playVideo(){this.setYZData({videoState:1},()=>{this.videoContext.play()})},pauseVideo(){this.videoContext.pause()},onVideoPlay(){this.setYZData({videoState:1})},onVideoEnded(){this.setYZData({videoState:2})}})})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/components/template-2/detail/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/components/template-2/header-info/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/components/template-2/header-info/index.js';	define("packages/groupbuying/buyer-trade/components/template-2/header-info/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("q8Ez",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{q8Ez:function(e,a,r){r.r(a);var t=r("Fcif"),s=r("svh/"),i=r("u8kV");Object(i.b)({mapData:Object(t.a)({},Object(s.h)(["headerDetail","showNear","showSwitch","showMobile"])),methods:Object(t.a)({},Object(s.g)(["setNear"]),{switch(){var{showSwitch:e,headerDetail:a}=this.data,{headerBuyerId:r}=a;e&&wx.navigateTo({url:"/packages/groupbuying/location/index?headerBuyerId="+r})},onTap(){this.setNear(!1)}})})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/components/template-2/header-info/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/components/template-2/item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/components/template-2/item/index.js';	define("packages/groupbuying/buyer-trade/components/template-2/item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("yMES",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{yMES:function(t,e,i){i.r(e);var s=i("Fcif"),a=i("u8kV"),d=i("svh/");Object(a.b)({properties:{item:Object,skuVisible:{type:Boolean,observer(t){this.setYZData({hideStepper:t&&this.data.skuData&&this.data.item&&this.data.skuData.id===this.data.item.itemId})}},isBuying:{type:Boolean,value:!0}},data:{hideStepper:!1},methods:Object(s.a)({},Object(d.e)(["showDetail","plus","minus","change","getItemDetail"]),Object(d.g)(["setSkuData","setSkuVisible"]),{onShowDetail(){var{itemId:t}=this.data.item;this.showDetail({goodsId:t})},onPlus(){var{itemId:t}=this.data.item;this.plus({goodsId:t})},onMinus(){var{itemId:t}=this.data.item;this.minus({goodsId:t})},onChange(t){var{itemId:e,num:i}=t.detail;this.change({itemId:e,num:i})},onFocus(){var{itemId:t}=this.data.item;this.getItemDetail(t).then(t=>{var{hasSku:e}=t;e&&(this.setSkuData(t),this.setSkuVisible(!0),this.setYZData({hideStepper:!0}))})}})})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/components/template-2/item/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/components/template-2/limit-discount-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/components/template-2/limit-discount-item/index.js';	define("packages/groupbuying/buyer-trade/components/template-2/limit-discount-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("pNkL",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{pNkL:function(t,i,e){e.r(i);var s=e("Fcif"),a=e("u8kV"),d=e("svh/"),u=e("B9LC"),m=e("r9xC");Object(a.b)({properties:{item:Object,status:String,startTime:Number,endTime:Number,skuVisible:{type:Boolean,observer(t){this.setYZData({hideStepper:t&&this.data.skuData&&this.data.item&&this.data.skuData.id===this.data.item.itemId})}},isBuying:{type:Boolean,value:!0}},mapData:Object(s.a)({},Object(d.h)(["limitDiscountList","limitDiscountIndex"])),data:{hideStepper:!1,time:{d:0,h:0,m:0,s:0}},ready(){var{startTime:t,endTime:i,status:e}=this.data,s=+Date.now(),a="未开始"===e?t-s:i-s;a>0&&"未开始"===e&&new u.a(a,{onChange:t=>{var{day:i,hour:e,minute:s,second:a}=t;this.setYZData({"time.d":Object(m.l)(String(i),2,"0"),"time.h":Object(m.l)(String(e),2,"0"),"time.m":Object(m.l)(String(s),2,"0"),"time.s":Object(m.l)(String(a),2,"0")})},onEnd:()=>{this.setEnd()}})},methods:Object(s.a)({},Object(d.e)(["showDetail","plus","minus","change","getItemDetail","fetchLimitDiscountInfo"]),Object(d.g)(["setSkuData","setSkuVisible"]),{onShowDetail(){var{itemId:t,umpActivityId:i}=this.data.item;this.showDetail({goodsId:t,umpActivityId:i,limitDiscountDetail:{startTime:this.data.startTime,endTime:this.data.endTime,status:this.data.status}})},setEnd(){this.fetchLimitDiscountInfo()},onPlus(){var{itemId:t,umpActivityId:i,skuPrices:e}=this.data.item,s=e[0].skuId;this.plus({goodsId:t,umpActivityId:i,skuId:s})},onMinus(){var{itemId:t,umpActivityId:i,skuPrices:e}=this.data.item,s=e[0].skuId;this.minus({goodsId:t,umpActivityId:i,skuId:s})},onChange(t){var{itemId:i,num:e}=t.detail,{umpActivityId:s,skuPrices:a}=this.data.item,d=a[0].skuId;this.change({itemId:i,num:e,umpActivityId:s,skuId:d})},onFocus(){var{itemId:t}=this.data.item;this.getItemDetail(t).then(t=>{var{hasSku:i}=t;i&&(this.setSkuData(t),this.setSkuVisible(!0),this.setYZData({hideStepper:!0}))})}})})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/components/template-2/limit-discount-item/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/components/template-2/limit-discount/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/components/template-2/limit-discount/index.js';	define("packages/groupbuying/buyer-trade/components/template-2/limit-discount/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("pMTS",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{pMTS:function(i,t,e){e.r(t);var s=e("Fcif"),a=e("svh/"),r=e("u8kV");Object(r.b)({options:{styleIsolation:"shared"},mapData:Object(s.a)({},Object(a.h)(["limitDiscountList","skuVisible","skuData"]),Object(a.f)(["limitDiscountListWithOrder","buyinglist","isBuying"])),data:{active:0,isFixed:!1},methods:Object(s.a)({},Object(a.g)(["setLimitDiscountIndex"]),{onChange(i){var t=i.detail.index;this.setLimitDiscountIndex(t),this.setYZData({active:t})},onScroll(i){var{isFixed:t}=i.detail;this.setYZData({isFixed:t})}})})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/components/template-2/limit-discount/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/components/template-2/main/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/components/template-2/main/index.js';	define("packages/groupbuying/buyer-trade/components/template-2/main/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("yThj",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{yThj:function(e,r,t){t.r(r);var a=t("Fcif"),s=t("svh/"),i=t("u8kV");Object(i.b)({mapData:Object(a.a)({},Object(s.h)(["detailInfo"])),methods:{payToHeader(){this.triggerEvent("trade")}}})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/components/template-2/main/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/components/template-2/next-act/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/components/template-2/next-act/index.js';	define("packages/groupbuying/buyer-trade/components/template-2/next-act/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("uKbC",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{uKbC:function(e,t,c){c.r(t);var s=c("Fcif"),r=c("svh/"),i=c("u8kV");Object(i.b)({mapData:Object(s.a)({},Object(r.h)(["nextAct","nextActVisible"])),methods:Object(s.a)({},Object(r.g)(["setNextActVisible"]),Object(r.e)(["enterNextAct"]),{onClose(){this.setNextActVisible(!1)},onEnterNextAct(){this.enterNextAct()}})})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/components/template-2/next-act/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/components/template-2/notice-bar/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/components/template-2/notice-bar/index.js';	define("packages/groupbuying/buyer-trade/components/template-2/notice-bar/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("eMXJ",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{Om1d:function(e,t,a){var i=a("B9LC");t.a=i.a},eMXJ:function(e,t,a){a.r(t);var i=a("Fcif"),s=a("svh/"),n=a("u8kV"),c=a("Om1d");Object(n.b)({mapData:Object(i.a)({},Object(s.h)(["actDetail","empty"])),data:{leftIcon:"https://b.yzcdn.cn/fix-base64/cb974128e7231f3077f519bf1287b521bff9da61ebd97ec0303be86326a4f649.png",noticeText:"",day:0,hour:0,min:0,sec:0,isEnd:!1,loading:!0},ready(){var{actDetail:e}=this.data;e?this.initNoticeText():this.setYZData({loading:!1})},methods:{initNoticeText(){var e,t,{state:a,startTime:i,endTime:s}=this.data.actDetail;switch(a){case 0:e="距离团购活动开始还有 ",t=i;break;case 1:e="距离团购活动结束还有 ",t=s;break;case 2:e="团购已结束",this.setYZData({isEnd:!0});break;default:e="距离团购活动结束还有 ";}if(this.setYZData({loading:!1}),2!==a){var n=t-new Date().getTime();new c.a(n,{onChange:t=>{t.day>1?t.hour=t.minute=t.second=-1:t.day>0?t.minute=t.second=-1:t.day=-1,this.setYZData({noticeText:e,day:t.day,hour:t.hour,min:t.minute,sec:t.second})},onEnd:()=>{wx.startPullDownRefresh()}})}else this.setYZData({noticeText:e})}}})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/components/template-2/notice-bar/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/components/template-2/notice/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/components/template-2/notice/index.js';	define("packages/groupbuying/buyer-trade/components/template-2/notice/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("GdAa",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{GdAa:function(e,r,a){a.r(r);var t=a("Fcif"),c=a("svh/"),s=a("u8kV");Object(s.b)({mapData:Object(t.a)({},Object(c.h)(["actDetail"]))})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/components/template-2/notice/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/components/template-2/pay/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/components/template-2/pay/index.js';	define("packages/groupbuying/buyer-trade/components/template-2/pay/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("CU03",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{CU03:function(e,t,r){r.r(t);var i=r("Fcif"),s=r("svh/"),a=r("u8kV");Object(a.b)({mapData:Object(i.a)({},Object(s.h)(["cartVisible","isIphoneX"]),Object(s.f)(["isBuying","totalItem","realMoney"])),methods:Object(i.a)({},Object(s.g)(["setCartVisible"]),{payToHeader(){this.triggerEvent("trade")},showCart(){this.setCartVisible(!this.data.cartVisible)}})})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/components/template-2/pay/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/components/template-2/price/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/components/template-2/price/index.js';	define("packages/groupbuying/buyer-trade/components/template-2/price/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("xWbP",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{xWbP:function(e,i,r){r.r(i);var t=r("u8kV"),s=r("r9xC");Object(t.b)({externalClasses:["custom-class"],properties:{price:{type:Number,observer(e,i){i!==e&&this.getPirceValue(e)}},originPrice:{type:String,observer(e,i){e!==i&&this.getOriginPrice(e)}},bigPriceStyle:{type:String},priceStyle:{type:String},originPriceStyle:{type:String}},data:{priceShow:[]},ready(){var{price:e,originPrice:i}=this.data;this.getPirceValue(e),i&&this.getOriginPrice(i)},methods:{getPirceValue(e){var i;(i=(i=-1===e.toString().indexOf(".")?e+".00":e.toString()).split("."))[1]=Object(s.k)(i[1],2,"0"),this.setYZData({priceShow:i})},getOriginPrice(e){var i;e?(i=-1===e.toString().indexOf(".")?e+".00":e.toString(),this.setYZData({originPrice:i})):this.setYZData({originPrice:null})}}})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/components/template-2/price/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/components/template-2/roll-order/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/components/template-2/roll-order/index.js';	define("packages/groupbuying/buyer-trade/components/template-2/roll-order/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("xI5/",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"xI5/":function(t,a,e){e.r(a);var r=e("Fcif"),s=e("svh/"),i=e("u8kV"),d=e("a1Mm"),o=e("USaN");Object(i.b)({mapData:Object(r.a)({},Object(s.h)(["activityId","fixedRollOrder"])),data:{currentIndex:0,showRoll:!1,avatar:"",customerName:"",goodsName:"",goodsNum:"",rollOrderList:[]},ready(){var t={activityId:this.data.activityId,pageSize:30};Object(o.v)(t).then(t=>{var{list:a=[]}=t;a.forEach(t=>{t.customerAvatar=Object(d.a)(t.customerAvatar,"!30x30.png")}),a.length>0&&this.setYZData({rollOrderList:a},()=>{this._init()})})},methods:{_initData(){this.setYZData({avatar:this.data.rollOrderList[this.data.currentIndex].customerAvatar?this.data.rollOrderList[this.data.currentIndex].customerAvatar:"",customerName:this.data.rollOrderList[this.data.currentIndex].customerNickname,goodsName:this.data.rollOrderList[this.data.currentIndex].itemTitle,goodsNum:this.data.rollOrderList[this.data.currentIndex].itemNum})},_init(){this.setYZData({showRoll:!1}),setTimeout(()=>{this.setYZData({showRoll:!0});var t=this.data.currentIndex+1;t===this.data.rollOrderList.length&&(t=0),this.setYZData({currentIndex:t}),this._initData(),setTimeout(()=>{this._init()},3e3)},1e3)}}})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/components/template-2/roll-order/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/components/template-2/subscribe/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/components/template-2/subscribe/index.js';	define("packages/groupbuying/buyer-trade/components/template-2/subscribe/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("A8Jn",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{A8Jn:function(e,s,b){b.r(s);var c=b("Fcif"),r=b("svh/"),i=b("u8kV"),t=b("hHpg");Object(i.b)({mapData:Object(c.a)({},Object(r.h)(["actDetail","subscribe","isIphoneX"]),Object(r.f)(["subscribeTime"])),methods:Object(c.a)({},Object(r.e)(["subscribe"]),{onSubscribe(){1!==this.data.subscribe?this.subscribe():Object(t.a)("已经订阅过了")}})})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/components/template-2/subscribe/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/coupon/components/coupon-cell/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/coupon/components/coupon-cell/index.js';	define("packages/groupbuying/buyer-trade/coupon/components/coupon-cell/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("9zkX",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"9zkX":function(e,t,a){a.r(t);var o=a("rqVN"),s=a("03az");Object(o.b)({properties:{coupon:{type:Object,observer(e){this.setYZData({extra:this.handleCoupon(e)})}},disabled:Boolean,selected:Boolean},data:{showMore:!1,extra:{}},methods:{handleCoupon(e){var t="有效期："+Object(s.b)(new Date(1e3*e.startAt),"yyyy.MM.dd")+" - "+Object(s.b)(new Date(1e3*e.endAt),"yyyy.MM.dd");return e.valueDesc||e.unitDesc?{validPeriod:t}:e.denominations?{valueDesc:e.denominations/100,unitDesc:"元",validPeriod:t}:{valueDesc:e.discount/10,unitDesc:"折",validPeriod:t}},handleShowMore(){this.setYZData({showMore:!this.data.showMore})},handleClick(){this.triggerEvent("click",this.data.coupon)}}})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/coupon/components/coupon-cell/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/coupon/components/empty/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/coupon/components/empty/index.js';	define("packages/groupbuying/buyer-trade/coupon/components/empty/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ZniI",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{ZniI:function(r,e,i){i.r(e);var s=i("rqVN");Object(s.b)({})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/coupon/components/empty/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/detail/components/cell/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/detail/components/cell/index.js';	define("packages/groupbuying/buyer-trade/detail/components/cell/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Pcgj",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{Pcgj:function(e,a,s){s.r(a);var t=s("u8kV"),r=s("hHpg");Object(t.b)({externalClasses:["custom-class","custom-label-class","custom-value-class"],properties:{label:{type:String},value:{type:String},needCopy:{type:Boolean,value:!1}},methods:{copy(){wx.setClipboardData({data:this.data.value,fail(){Object(r.a)("当前环境不支持")}})}}})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/detail/components/cell/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/detail/components/item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/detail/components/item/index.js';	define("packages/groupbuying/buyer-trade/detail/components/item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Vano",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{Vano:function(e,r,a){a.r(r);var t=a("u8kV"),d=a("r9xC"),i=a("xyw3"),o=getApp();Object(t.b)({properties:{detail:{type:Object,observer(e){e.markPrice&&(e.computedMarkPrice=Object(i.a)(e.markPrice).toYuan()),this.setYZData({detail:e})}}},methods:{applyRefund(){var{detail:e}=this.data,{tradeItemId:r,feedback:a,orderNo:t}=e;Object(d.f)({orderNo:t}).then(function(e){void 0===e&&(e={});var d,i=e[r]||{},s=o.db.set({item_id:r,safe_no:i.refundId||"",order_no:t});d=0===a||249===a?"/packages/trade/order/safe/apply/index":"/packages/trade/order/safe/info/index",wx.navigateTo({url:d+"?dbid="+s})})}}})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/detail/components/item/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/detail/components/tip/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/detail/components/tip/index.js';	define("packages/groupbuying/buyer-trade/detail/components/tip/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("xogi",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{xogi:function(e,r,t){t.r(r);var i=t("u8kV");Object(i.b)({properties:{show:{type:Boolean,value:!1},title:{type:String,value:"提示"},msg:{type:String,value:""},btnText:{type:String,value:"知道了"}},methods:{onClick(){this.triggerEvent("confirm")}}})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/detail/components/tip/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/detail/components/zan-pay-wrapper/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/detail/components/zan-pay-wrapper/index.js';	define("packages/groupbuying/buyer-trade/detail/components/zan-pay-wrapper/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("qmKn",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{qmKn:function(e,a,r){r.r(a);var t=r("u8kV"),i=getApp();Object(t.b)({properties:{zeroOrder:Boolean,orderNo:String,prepayParams:{type:Object,value:{}}},methods:{startPay(){if(this.data.zeroOrder)this.onPaySuccess();else if(this.payService){var{orderNo:e,prepayParams:{cashierSalt:a,cashierSign:r,partnerId:t,prepayId:s,bizExt:n}}=this.data,c={};try{c=JSON.parse(n||"{}")}catch(e){}finally{c.appId=i.getAppId()}this.payService.startPay({orderNo:e,cashierSalt:a,cashierSign:r,partnerId:t,prepayId:s,tradeBizExt:c})}},async initPay(e){var{detail:a}=e,{default:t}=await r.e("packages/async-main/chunk").then(r.bind(null,"qQV4"));this.payService=new t({toast:wx.showToast,clear:wx.hideToast,request:i.request,biz:"group_buying",quickMode:!0});var s=await r.e("packages/async-main/chunk").then(r.t.bind(null,"sbP3",7));this.payService.init(a,s)},onPaySuccess(){wx.redirectTo({url:"/packages/order/paid/index?order_no="+this.data.orderNo})},onCashierNavi(e){var{detail:a}=e;wx.navigateTo({url:"/pages/common/webview-page/index?src="+a.url+"&title="+a.title})}}})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/detail/components/zan-pay-wrapper/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/detail/views/buyer/buyer-msg/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/detail/views/buyer/buyer-msg/index.js';	define("packages/groupbuying/buyer-trade/detail/views/buyer/buyer-msg/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("+PMN",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"+PMN":function(e,r,s){s.r(r);var u=s("Fcif"),c=s("svh/"),t=s("u8kV");Object(t.b)({mapData:Object(u.a)({},Object(c.h)(["buyerMsg"]))})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/detail/views/buyer/buyer-msg/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/detail/views/buyer/fetch-num/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/detail/views/buyer/fetch-num/index.js';	define("packages/groupbuying/buyer-trade/detail/views/buyer/fetch-num/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("igES",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{igES:function(e,s,t){t.r(s);var a=t("Fcif"),r=t("svh/"),i=t("u8kV");Object(i.b)({data:{show:!1},mapData:Object(a.a)({},Object(r.h)(["payNo","verifyAt","verifyCode","payTime","state","qrCode","headerName"])),methods:{close(){this.setYZData({show:!1})},showCode(){this.setYZData({show:!0})}}})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/detail/views/buyer/fetch-num/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/detail/views/buyer/header-info/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/detail/views/buyer/header-info/index.js';	define("packages/groupbuying/buyer-trade/detail/views/buyer/header-info/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("H32V",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{H32V:function(e,a,r){r.r(a);var t=r("Fcif"),h=r("svh/"),s=r("u8kV"),c=r("hHpg");Object(s.b)({mapData:Object(t.a)({},Object(h.h)(["headerAvatar","headerName","headerMobile","headerFetchAddress"])),methods:{call(){wx.makePhoneCall({phoneNumber:this.data.headerMobile,fail(){Object(c.a)("拨打失败")}})}}})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/detail/views/buyer/header-info/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/detail/views/buyer/pay/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/detail/views/buyer/pay/index.js';	define("packages/groupbuying/buyer-trade/detail/views/buyer/pay/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("8lqo",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"8lqo":function(e,t,a){a.r(t);var r=a("Fcif"),s=a("svh/"),c=a("u8kV");Object(c.b)({mapData:Object(r.a)({},Object(s.h)(["payment","state","isPay"])),methods:Object(r.a)({payAction(){this.pay()}},Object(s.e)(["pay"]))})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/detail/views/buyer/pay/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/detail/views/header/buyer-info/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/detail/views/header/buyer-info/index.js';	define("packages/groupbuying/buyer-trade/detail/views/header/buyer-info/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("i73T",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{i73T:function(e,r,a){a.r(r);var t=a("Fcif"),s=a("svh/"),c=a("u8kV"),i=a("hHpg");Object(c.b)({mapData:Object(t.a)({},Object(s.h)(["customerAvatar","customerNickname","customerMobile","buyerMsg"])),methods:{call(){wx.makePhoneCall({phoneNumber:this.data.customerMobile,fail(){Object(i.a)("拨打失败")}})}}})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/detail/views/header/buyer-info/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/detail/views/header/confirm/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/detail/views/header/confirm/index.js';	define("packages/groupbuying/buyer-trade/detail/views/header/confirm/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("u6D/",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{NERQ:function(e,t,s){var n=[],c={show:!1,title:"",width:null,theme:"default",message:"",zIndex:100,overlay:!0,selector:"#van-dialog",className:"",asyncClose:!1,beforeClose:null,transition:"scale",customStyle:"",messageAlign:"",overlayStyle:"",confirmButtonText:"确认",cancelButtonText:"取消",showConfirmButton:!0,showCancelButton:!1,closeOnClickOverlay:!1,confirmButtonOpenType:""},o=Object.assign({},c);var a=e=>(e=Object.assign(Object.assign({},o),e),new Promise((t,s)=>{var c,o=(("function"==typeof e.context?e.context():e.context)||(c=getCurrentPages())[c.length-1]).selectComponent(e.selector);delete e.context,delete e.selector,o&&(o.setData(Object.assign({callback:(e,n)=>{"confirm"===e?t(n):s(n)}},e)),wx.nextTick(()=>{o.setData({show:!0})}),n.push(o))}));a.alert=e=>a(e),a.confirm=e=>a(Object.assign({showCancelButton:!0},e)),a.close=()=>{n.forEach(e=>{e.close()}),n=[]},a.stopLoading=()=>{n.forEach(e=>{e.stopLoading()})},a.currentOptions=o,a.defaultOptions=c,a.setDefaultOptions=e=>{o=Object.assign(Object.assign({},o),e),a.currentOptions=o},a.resetDefaultOptions=()=>{o=Object.assign({},c),a.currentOptions=o},a.resetDefaultOptions(),t.a=a},"u6D/":function(e,t,s){s.r(t);var n=s("Fcif"),c=s("svh/"),o=s("u8kV"),a=s("NERQ");Object(o.b)({mapData:Object(n.a)({},Object(c.h)(["state","verifyAt"])),methods:Object(n.a)({confirm(){a.a.confirm({message:"请确认货物，确认之后不可撤销",confirmButtonText:"确认提货",cancelButtonText:"我再想想"}).then(()=>{this.confirmFetch()}).catch(()=>{})}},Object(c.e)(["confirmFetch"]))})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/detail/views/header/confirm/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/detail/views/header/fetch-num/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/detail/views/header/fetch-num/index.js';	define("packages/groupbuying/buyer-trade/detail/views/header/fetch-num/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("e3ul",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{e3ul:function(e,r,u){u.r(r);var s=u("Fcif"),a=u("svh/"),c=u("u8kV");Object(c.b)({mapData:Object(s.a)({},Object(a.h)(["payNo","verifyCode"]))})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/detail/views/header/fetch-num/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/detail/views/header/profit/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/detail/views/header/profit/index.js';	define("packages/groupbuying/buyer-trade/detail/views/header/profit/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("o54q",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{o54q:function(t,e,s){s.r(e);var r=s("Fcif"),a=s("svh/"),o=s("u8kV");Object(o.b)({data:{show:!1},mapData:Object(r.a)({},Object(a.h)(["profit","noProfitReason","settleStateDesc"])),methods:{tip(){this.setYZData({show:!0})},onConfirm(){this.setYZData({show:!1})}}})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/detail/views/header/profit/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/detail/views/item-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/detail/views/item-list/index.js';	define("packages/groupbuying/buyer-trade/detail/views/item-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("RZLu",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{RZLu:function(e,r,a){a.r(r);var c=a("Fcif"),i=a("svh/"),s=a("u8kV");Object(s.b)({mapData:Object(c.a)({},Object(i.h)(["actName","items","originPrice","decrease","payment"]))})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/detail/views/item-list/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/detail/views/order-no/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/detail/views/order-no/index.js';	define("packages/groupbuying/buyer-trade/detail/views/order-no/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("l0vb",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{l0vb:function(e,r,i){i.r(r);var t=i("Fcif"),a=i("svh/"),c=i("u8kV");Object(c.b)({mapData:Object(t.a)({},Object(a.h)(["orderNo","createdAt","payTime","deliveryTime","verifyAt"]))})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/detail/views/order-no/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/detail/views/state/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/detail/views/state/index.js';	define("packages/groupbuying/buyer-trade/detail/views/state/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("EXNd",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{EXNd:function(t,e,s){s.r(e);var a=s("Fcif"),i=s("svh/"),r=s("u8kV");Object(r.b)({data:{stateDesc:""},mapData:Object(a.a)({},Object(i.h)(["state","verifyAt","feedback","orderExpireTime","stateKv"])),ready(){setTimeout(()=>{this.startCountdown()},1e4)},methods:{getStateText(){var{stateKv:t,orderExpireTime:e}=this.data,s=e-5e3*this.count;return 0===e||s<=0?"超时订单将自动关闭":(s=Math.ceil(s/6e4),t.originStateDesc.replace("[time]",s+"分钟"))},startCountdown(){var{stateKv:t={}}=this.data||{},{originStateDesc:e}=t;e&&e.indexOf("[time]")>-1&&!this.countdown&&(this.count=0,this.setYZData({stateDesc:this.getStateText()}),this.countdown=setInterval(()=>{this.count++,this.setYZData({stateDesc:this.getStateText()})},5e3))}}})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/detail/views/state/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/pay/components/coupon-cell/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/pay/components/coupon-cell/index.js';	define("packages/groupbuying/buyer-trade/pay/components/coupon-cell/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("NDke",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{NDke:function(e,o,a){a.r(o);var r=a("Fcif"),s=a("taYb"),t=a("rqVN"),n=getApp();Object(t.b)({properties:{coupon:{type:Object},enableCoupons:{type:Array},disableCoupons:{type:Array}},ready(){var e=this;this.on("communitybuy-coupon-change",function(o){void 0===o&&(o={}),o=s.a.toCamelCase(o),e.triggerEvent("select",o)})},methods:{showCouponList(){var{enableCoupons:e,disableCoupons:o,coupon:a}=this.data,s={charge_coupon:e.slice(),unavailable_coupon:o.slice(),selected_coupon:a,exchangeParams:{}},t=n.db.set(Object(r.a)({},s));wx.navigateTo({url:"/packages/groupbuying/buyer-trade/coupon/index?dbid="+t})}}})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/pay/components/coupon-cell/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/pay/components/item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/pay/components/item/index.js';	define("packages/groupbuying/buyer-trade/pay/components/item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("dU3N",{dU3N:function(r,e){Component({properties:{detail:Object}})}}); 
 			}); 	require("packages/groupbuying/buyer-trade/pay/components/item/index.js");
 		__wxRoute = 'packages/groupbuying/common/components/loadmore/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/common/components/loadmore/index.js';	define("packages/groupbuying/common/components/loadmore/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("/eJZ",{"/eJZ":function(e,r){Component({properties:{type:{type:String,value:"loading"},text:{type:String,value:""}}})}}); 
 			}); 	require("packages/groupbuying/common/components/loadmore/index.js");
 		__wxRoute = 'packages/groupbuying/common/components/theme-view/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/common/components/theme-view/index.js';	define("packages/groupbuying/common/components/theme-view/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("HDmz",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{HDmz:function(e,r,t){t.r(r);var a=t("u8kV"),n=t("6i0Q");Object(a.c)({properties:{bg:{type:String,observer:"generateStyle"},opacity:{type:String,value:1,observer:"generateStyle"},color:{type:String,observer:"generateStyle"},border:{type:String,observer:"generateStyle"},borderAfter:{type:String,observer:"generateStyle"},gradient:{type:Boolean,observer:"generateStyle"},reverseGradient:Boolean,gradientDeg:{type:Number,value:0},twillGradient:{type:Number},gradientStart:String,gradientEnd:String,innerStyle:String},data:{elementStyle:"",borderAfterStyle:""},_themeType:0,_colors:[],externalClasses:["custom-class","custom-after-class"],methods:{generateStyle(){if("number"==typeof this._themeType){var e=this._colors,{bg:r,opacity:t,color:a,border:i,borderAfter:o,gradient:g,gradientDeg:s,innerStyle:l,twillGradient:d,reverseGradient:c}=this.data,b=this.data.gradientEnd||e[6],y=this.data.gradientStart||e[5],S="",v="",h="",p="";if(r){var u=this.convertToStyle(r);if(S="background-color: "+u+";",1!=+t){var[m,f,T]=n.a.switchHexToRgb(u);S="background-color: rgba("+m+", "+f+", "+T+", "+t+");"}}if(a)v="color: "+this.convertToStyle(a)+";";if(i)h="border-color: "+this.convertToStyle(i)+";";if(o)p="border-color: "+this.convertToStyle(o);if(g)S="background: "+("linear-gradient("+s+"deg, "+y+", "+b+")")+";";if(c){var[x,k,_]=n.a.switchHexToRgb(e[6]),[w,D,H]=n.a.switchHexToRgb(e[5]);S="background: "+("linear-gradient("+s+"deg, rgba("+x+", "+k+", "+_+", 0.8), rgba("+w+", "+D+", "+H+", 0.8))")+";"}if(d)S="background: "+("linear-gradient(135deg, "+e[6]+" 0, "+e[6]+" 25%, transparent 25%, transparent 50%, "+e[6]+" 50%, "+e[6]+" 75%, transparent 75%, transparent)")+"; background-size: 8px 8px;";var j=S+" "+h+" "+v+" "+l;this.setYZData({elementStyle:j,borderAfterStyle:p})}},convertToStyle:e=>n.a.getThemeColorWithType(e)},created(){n.a.getTheme().then(e=>{this._themeType=+e.type;var{colors:r}=e;this._colors=[r.general,r["main-bg"],r["main-text"],r["vice-bg"],r["vice-text"],r["start-bg"],r["end-bg"]],this.generateStyle()})}})}})); 
 			}); 	require("packages/groupbuying/common/components/theme-view/index.js");
 		__wxRoute = 'packages/groupbuying/components/display-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/components/display-item/index.js';	define("packages/groupbuying/components/display-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("awBt",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{awBt:function(e,r,d){d.r(r);var a=d("rqVN"),t=d("r9xC"),o=getApp();Object(a.b)({properties:{detail:Object,showRefund:{value:!1,type:Boolean},orderNo:String},methods:{refund(){var{detail:e,orderNo:r}=this.data,{tradeItemId:d,feedback:a}=e;Object(t.f)({orderNo:r}).then(function(e){void 0===e&&(e={});var t,i=e[d]||{},s=o.db.set({item_id:d,safe_no:i.refundId||"",order_no:r});t=0===a||249===a?"/packages/trade/order/safe/apply/index":"/packages/trade/order/safe/info/index",wx.navigateTo({url:t+"?dbid="+s})})}}})}})); 
 			}); 	require("packages/groupbuying/components/display-item/index.js");
 		__wxRoute = 'packages/groupbuying/components/goods-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/components/goods-item/index.js';	define("packages/groupbuying/components/goods-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Xpfj",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{Xpfj:function(e,t,a){a.r(t);var r=a("rqVN"),i=a("a1Mm"),o=a("xyw3");Object(r.b)({properties:{goodsId:Number,pictures:Array,stockNum:{type:Number,value:-999,observer:"_stockNumChange"},title:String,payPrice:{type:Number,value:-999,observer:"_payPriceChange"},saleNum:{type:Number,value:-999},profit:{type:Number,value:-999,observer:"_profitChange"},originPrice:Number,joined:{type:[Boolean,Number],value:-999,observer:"_joinedChange"},showStepper:Boolean,showBuyNum:Boolean,showSwitch:Boolean,showGoodsOver:Boolean,refund:{type:Number,value:-999,observer:"_refundChange"},num:Number,stepper:{type:Number,value:0},hideHairline:Boolean},data:{images:[],checked:!1,_payPrice:0,_originPrice:0,_refund:0,_profit:0},ready(){var e=this.data.pictures.map((e,t)=>(0===t&&(e.cdnUrl=Object(i.a)(e.url,"!100x100.jpg")),e));this.setYZData({images:e})},methods:{imgAction(){this.triggerEvent("imgAction",this.data.pictures)},onChange(e){this.setYZData({stepper:e.detail}),this.triggerEvent("numChange",{goodsId:this.data.goodsId,price:this.data.payPrice,num:e.detail})},onSwitchChange(e){var{detail:t}=e;this.triggerEvent("switch",{goodsId:this.data.goodsId,join:t,cb:()=>{this.setYZData({checked:t})}})},_payPriceChange(e){this.setYZData({_payPrice:e?Object(o.a)(e).toYuan():""})},_refundChange(e){this.setYZData({_refund:e?Object(o.a)(e).toYuan():""})},_profitChange(e){this.setYZData({_profit:e?Object(o.a)(e).toYuan():""})},_joinedChange(e){this.setYZData({checked:e})}}})}})); 
 			}); 	require("packages/groupbuying/components/goods-item/index.js");
 		__wxRoute = 'packages/groupbuying/components/nav/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/components/nav/index.js';	define("packages/groupbuying/components/nav/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("7BQy",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"7BQy":function(c,e,i){i.r(e);var n=i("rqVN");Object(n.b)({properties:{active:{type:Number,value:0}},data:{tabs:[{icon:"https://img01.yzcdn.cn/public_files/8230fdb04496ce1ce93e22e77c3174bc.png",iconActive:"https://img01.yzcdn.cn/public_files/9821074fc533ddd6eda3a26d3be4bb0d.png",link:"/packages/groupbuying/activity/list/index",text:"活动"},{icon:"https://img01.yzcdn.cn/public_files/a846698a9584b6867ff58f7fe7fce49c.png",iconActive:"https://img01.yzcdn.cn/public_files/90df6013c7f2dc6318327abdafb9fd7a.png",link:"/packages/groupbuying/header-order/index",text:"订单"},{icon:"https://img01.yzcdn.cn/public_files/b470c8342aa305a57ac57e18749d3e2e.png",iconActive:"https://img01.yzcdn.cn/public_files/2a322fd4329c16632bc2397a8c449d4a.png",link:"/packages/groupbuying/my-profit/home/index",text:"我的"}]}})}})); 
 			}); 	require("packages/groupbuying/components/nav/index.js");
 		__wxRoute = 'packages/groupbuying/components/notice-bar/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/components/notice-bar/index.js';	define("packages/groupbuying/components/notice-bar/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("z21V",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{z21V:function(e,r,t){t.r(r);var c=t("rqVN");Object(c.b)({properties:{noticeText:String},data:{leftIcon:"https://b.yzcdn.cn/fix-base64/4d95914fb5cd5fa4b885756a1ecdc8b247bea5b994d4ddbf85942a5a456429d0.png"}})}})); 
 			}); 	require("packages/groupbuying/components/notice-bar/index.js");
 		__wxRoute = 'packages/groupbuying/components/notice/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/components/notice/index.js';	define("packages/groupbuying/components/notice/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("pVh7",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{pVh7:function(r,e,i){i.r(e);var s=i("rqVN");Object(s.b)({methods:{triggerClick(){this.triggerEvent("click")}}})}})); 
 			}); 	require("packages/groupbuying/components/notice/index.js");
 		__wxRoute = 'packages/groupbuying/components/order-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/components/order-item/index.js';	define("packages/groupbuying/components/order-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("BSDb",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{BSDb:function(e,t,a){a.r(t);var o=a("Fcif"),s=a("rqVN"),r=a("xyw3"),i=a("NERQ"),n=a("hHpg"),c=a("r9xC"),l=a("cQBY");Object(s.b)({properties:{orderTime:String,orderNo:String,goodsList:Array,profit:Number,price:Number,state:Number,detail:Object,isBuyer:Boolean,isVerify:{value:!1,type:Boolean}},data:{nickname:"",mobile:"",showAllGoods:!1,totalNum:0,moreNum:!1,moreText:"",stateText:"",showSelffetch:!1,showRefund:!1,_profit:0,_price:0,verifyAt:!1},ready(){this.init()},methods:{init(){var{detail:e,verifyAt:t,goodsList:a,price:s,profit:i}=this.data;t&&(e=Object(o.a)({},e,{verifyAt:t}));var n,l=Object(c.b)(a),{stateText:d,showSelffetch:u,showRefund:h}=Object(c.h)(e),m="查看剩余"+(n=a.length>2?a.length-2:0)+"件商品";this.setYZData({totalNum:l,moreNum:n,moreText:m,stateText:d,showSelffetch:u,showRefund:h,nickname:this.getNickName(),mobile:this.getMobile(),_price:Object(r.a)(s).toYuan(),_profit:Object(r.a)(i).toYuan()})},getNickName(){return this.data.isBuyer?this.data.detail.headerName:this.data.detail.customerNickname||"匿名"},getMobile(){return this.data.isBuyer?this.data.detail.headerMobile:this.data.detail.customerMobile},goDetail(){var{orderNo:e,isBuyer:t}=this.data,a=t?0:1;wx.navigateTo({url:"/packages/groupbuying/buyer-trade/detail/index?orderNo="+e+"&isHeader="+a})},onShowAllGoods(){this.setYZData({showAllGoods:!this.data.showAllGoods,moreText:"收起"===this.data.moreText?"查看剩余"+this.data.moreNum+"件商品":"收起"})},onSelffetch(){i.a.confirm({message:"请确认货物，确认之后不可撤销",confirmButtonText:"确认提货",cancelButtonText:"我再想想"}).then(()=>{this.verifyOrder()}).catch(()=>{})},verifyOrder(){var{detail:e}=this.data,{orderNo:t,headerBuyerId:a}=e;Object(l.g)({orderNo:t,headerBuyerId:a}).then(e=>{e&&(this.setYZData({verifyAt:+Date.now()}),this.init()),Object(n.a)("提货成功")}).catch(e=>{Object(n.a)(e.msg)})}}})},NERQ:function(e,t,a){var o=[],s={show:!1,title:"",width:null,theme:"default",message:"",zIndex:100,overlay:!0,selector:"#van-dialog",className:"",asyncClose:!1,beforeClose:null,transition:"scale",customStyle:"",messageAlign:"",overlayStyle:"",confirmButtonText:"确认",cancelButtonText:"取消",showConfirmButton:!0,showCancelButton:!1,closeOnClickOverlay:!1,confirmButtonOpenType:""},r=Object.assign({},s);var i=e=>(e=Object.assign(Object.assign({},r),e),new Promise((t,a)=>{var s,r=(("function"==typeof e.context?e.context():e.context)||(s=getCurrentPages())[s.length-1]).selectComponent(e.selector);delete e.context,delete e.selector,r&&(r.setData(Object.assign({callback:(e,o)=>{"confirm"===e?t(o):a(o)}},e)),wx.nextTick(()=>{r.setData({show:!0})}),o.push(r))}));i.alert=e=>i(e),i.confirm=e=>i(Object.assign({showCancelButton:!0},e)),i.close=()=>{o.forEach(e=>{e.close()}),o=[]},i.stopLoading=()=>{o.forEach(e=>{e.stopLoading()})},i.currentOptions=r,i.defaultOptions=s,i.setDefaultOptions=e=>{r=Object.assign(Object.assign({},r),e),i.currentOptions=r},i.resetDefaultOptions=()=>{r=Object.assign({},s),i.currentOptions=r},i.resetDefaultOptions(),t.a=i}})); 
 			}); 	require("packages/groupbuying/components/order-item/index.js");
 		__wxRoute = 'packages/groupbuying/components/share/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/components/share/index.js';	define("packages/groupbuying/components/share/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("z5Dj",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{z5Dj:function(e,t,i){i.r(t);var r=i("rqVN"),a=i("hHpg"),s=i("USaN"),h=null,l=null,n=getApp();Object(r.b)({properties:{itemId:{type:[String,Number],value:""},itemAlias:{type:String,value:""},alias:{type:String},activityId:{type:[String,Number]},headerBuyerId:{type:[String,Number]},show:{type:Boolean,value:!1}},data:{posterVisible:!1,poster:{height:0,width:0,url:""}},methods:{cancel(){this.triggerEvent("close")},showPoster(){var{headerBuyerId:e,alias:t,activityId:i,itemId:r,itemAlias:n}=this.data,o={headerBuyerId:e,alias:t,activityId:i,itemId:r,itemAlias:n,isWeapp:1};a.a.loading({duration:0,message:"海报绘制中..."}),Object(s.t)(o).then(e=>{if(e.redisKey)return t=e.redisKey,i=e.width,r=e.height,new Promise((e,a)=>{var h=5,l=()=>{setTimeout(()=>{Object(s.j)({key:t}).then(t=>{if(t.img)t.width=i,t.height=r,e(t);else{if(!(h>0&&"pending"===t.type))throw new Error("社区团购商品海报生成失败，请重试");h--,l()}}).catch(e=>{a(e)})},1e3)};l()});var t,i,r;return Promise.reject("社区团购商品海报生成失败，请重试")}).then(e=>{var{img:t,width:i,height:r}=e,{height:s}=(()=>{if(null===h){var{windowHeight:e,windowWidth:t}=wx.getSystemInfoSync();h=e,l=t}return{height:h,width:l}})();s<620?(i=2*i/5,r=2*r/5):(i/=2,r/=2);var n={width:i,height:r,url:t};a.a.clear(),this.setYZData({poster:n,posterVisible:!0})}).catch(e=>{a.a.clear(),Object(a.a)(e.msg||e)})},onClose(){this.setYZData({posterVisible:!1})},savePoster(){var{url:e}=this.data.poster;a.a.loading({message:"图片下载中",zIndex:10010}),this.downloadPoster(e).then(e=>{wx.saveImageToPhotosAlbum({filePath:e.tempFilePath,success(){a.a.success({message:"图片保存成功",zIndex:10010})},fail(){a.a.fail({message:"图片保存失败",zIndex:10010})}})}).catch(()=>{a.a.fail({message:"图片保存失败",zIndex:10010})})},downloadPoster:e=>new Promise((t,i)=>{n.downloadFile({url:e,success:t,fail:i})}),getContext(){var e=getCurrentPages();return e[e.length-1]}}})}})); 
 			}); 	require("packages/groupbuying/components/share/index.js");
 		__wxRoute = 'packages/groupbuying/components/suspension-button/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/components/suspension-button/index.js';	define("packages/groupbuying/components/suspension-button/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("hyfV",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{hyfV:function(e,r,t){t.r(r);var c=t("rqVN");Object(c.b)({properties:{icon:{type:String,value:"https://b.yzcdn.cn/fix-base64/9dc40f9b9654c45b34eecf4e961fd0ef9f4d0217e66b3029c945f4c2125f6511.png"},text:{type:String,value:"活动说明"}},methods:{action(){this.triggerEvent("action")}}})}})); 
 			}); 	require("packages/groupbuying/components/suspension-button/index.js");
 		__wxRoute = 'packages/groupbuying/components/tabbar-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/components/tabbar-item/index.js';	define("packages/groupbuying/components/tabbar-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Vk8R",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{Vk8R:function(r,e,t){t.r(e);var i=t("rqVN");Object(i.b)({properties:{icon:String,url:String,active:Boolean,text:String},methods:{onTap(){this.data.active||wx.redirectTo({url:this.data.url})}}})}})); 
 			}); 	require("packages/groupbuying/components/tabbar-item/index.js");
 		__wxRoute = 'packages/groupbuying/components/tabbar/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/components/tabbar/index.js';	define("packages/groupbuying/components/tabbar/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("l/jd",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"l/jd":function(e,r,s){s.r(r);var u=s("rqVN");Object(u.b)({properties:{fixed:{type:Boolean,value:!0},zIndex:{type:Boolean,value:1}}})}})); 
 			}); 	require("packages/groupbuying/components/tabbar/index.js");
 		__wxRoute = 'packages/groupbuying/components/vm-button/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/components/vm-button/index.js';	define("packages/groupbuying/components/vm-button/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("AkOm",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{AkOm:function(e,r,t){t.r(r);var s=t("rqVN");Object(s.b)({properties:{disabled:{type:Boolean,value:!1},content:{type:String,value:"确认"}},methods:{onTap(){this.data.disabled||this.triggerEvent("tap:vm")}}})}})); 
 			}); 	require("packages/groupbuying/components/vm-button/index.js");
 		__wxRoute = 'packages/groupbuying/components/vm-stepper/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/components/vm-stepper/index.js';	define("packages/groupbuying/components/vm-stepper/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var r=require("~/r");r("kBeu",{kBeu:function(e,t){Component({properties:{size:{type:String,value:"middle"},stepper:{type:Number,value:1},min:{type:Number,value:1},max:{type:Number,value:2147483647},step:{type:Number,value:1}},methods:{handleZanStepperChange:function(e,t){var a=e.currentTarget.dataset,n=(void 0===a?{}:a).disabled,r=this.data.step,i=this.data.stepper;return n?null:("minus"===t?i-=r:"plus"===t&&(i+=r),i<this.data.min||i>this.data.max?null:(this.triggerEvent("change",i),void this.triggerEvent(t)))},handleZanStepperMinus:function(e){this.handleZanStepperChange(e,"minus")},handleZanStepperPlus:function(e){this.handleZanStepperChange(e,"plus")},handleZanStepperBlur:function(e){var t=e.detail.value,a=this.data,n=a.min,r=a.max;t?((t=+t)>r?t=r:t<n&&(t=n),this.triggerEvent("change",t)):setTimeout(()=>{this.triggerEvent("change",n)},16)}}})}}); 
 			}); 	require("packages/groupbuying/components/vm-stepper/index.js");
 		__wxRoute = 'packages/groupbuying/location/components/header-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/location/components/header-item/index.js';	define("packages/groupbuying/location/components/header-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("oakg",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{oakg:function(e,r,t){t.r(r);var d=t("rqVN"),a=t("44cs"),u=getApp();Object(d.b)({properties:{headerid:Number,detail:{type:Object,value:{}}},methods:{toBuyPage(e){var{headerid:r,kdtId:t}=e.currentTarget.dataset,d="/packages/groupbuying/buyer-trade/buying/index?headerBuyerId="+r;u.getKdtId()!==t?Object(a.a)({redirectUrl:d,kdtId:t}):wx.reLaunch({url:d})}}})}})); 
 			}); 	require("packages/groupbuying/location/components/header-item/index.js");
 		__wxRoute = 'packages/groupbuying/orderlist/components/empty/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/orderlist/components/empty/index.js';	define("packages/groupbuying/orderlist/components/empty/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Z7BN",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{Z7BN:function(r,e,s){s.r(e);var u=s("rqVN");Object(u.b)({})}})); 
 			}); 	require("packages/groupbuying/orderlist/components/empty/index.js");
 		__wxRoute = 'packages/groupbuying/orderlist/components/goods/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/orderlist/components/goods/index.js';	define("packages/groupbuying/orderlist/components/goods/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("4Uix",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"4Uix":function(e,r,s){s.r(r);var i=s("rqVN");Object(i.b)({properties:{goodsData:{type:Object,value:{}}}})}})); 
 			}); 	require("packages/groupbuying/orderlist/components/goods/index.js");
 		__wxRoute = 'packages/groupbuying/orderlist/components/order-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/orderlist/components/order-item/index.js';	define("packages/groupbuying/orderlist/components/order-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("TnFz",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{NERQ:function(e,t,a){var r=[],s={show:!1,title:"",width:null,theme:"default",message:"",zIndex:100,overlay:!0,selector:"#van-dialog",className:"",asyncClose:!1,beforeClose:null,transition:"scale",customStyle:"",messageAlign:"",overlayStyle:"",confirmButtonText:"确认",cancelButtonText:"取消",showConfirmButton:!0,showCancelButton:!1,closeOnClickOverlay:!1,confirmButtonOpenType:""},o=Object.assign({},s);var n=e=>(e=Object.assign(Object.assign({},o),e),new Promise((t,a)=>{var s,o=(("function"==typeof e.context?e.context():e.context)||(s=getCurrentPages())[s.length-1]).selectComponent(e.selector);delete e.context,delete e.selector,o&&(o.setData(Object.assign({callback:(e,r)=>{"confirm"===e?t(r):a(r)}},e)),wx.nextTick(()=>{o.setData({show:!0})}),r.push(o))}));n.alert=e=>n(e),n.confirm=e=>n(Object.assign({showCancelButton:!0},e)),n.close=()=>{r.forEach(e=>{e.close()}),r=[]},n.stopLoading=()=>{r.forEach(e=>{e.stopLoading()})},n.currentOptions=o,n.defaultOptions=s,n.setDefaultOptions=e=>{o=Object.assign(Object.assign({},o),e),n.currentOptions=o},n.resetDefaultOptions=()=>{o=Object.assign({},s),n.currentOptions=o},n.resetDefaultOptions(),t.a=n},TnFz:function(e,t,a){a.r(t);var r=a("hHpg"),s=a("NERQ"),o=a("rqVN"),n=a("Z+g7");Object(o.b)({properties:{orderDetail:{type:Object,value:{}},isFromBuyer:{type:Boolean,value:!0}},data:{stateDesc:"",canFetch:!0},methods:{fetchSuccess(){this.setYZData({stateDesc:"已完成",canFetch:!1}),Object(r.a)("提货成功")},onFetch(){s.a.confirm({message:"请确认货物，确认之后不可撤销",className:"groupbuy-verify-order",confirmButtonText:"确认提货",cancelButtonText:"我再想想"}).then(()=>{var{orderNo:e,headerBuyerId:t}=this.data.orderDetail;Object(n.e)({orderNo:e,headerBuyerId:t}).then(()=>{this.fetchSuccess()}).catch(function(e){void 0===e&&(e={}),Object(r.a)(e.msg||e||"提货失败")})}).catch(()=>{})},onOrderItemClick(){var{isFromBuyer:e,orderDetail:t}=this.data,{orderNo:a,state:r}=t,s="/packages/groupbuying/buyer-trade/detail/index?orderNo="+a;e||(s+="&isHeader=1"),3===r&&e&&(s+="&fromBuy=1"),wx.navigateTo({url:s})},onActNameClick(){var{activityId:e,activityAlias:t,headerBuyerId:a}=this.data.orderDetail,r="/packages/groupbuying/buyer-trade/buying/index?activityId="+e+"&alias="+t+"&headerBuyerId="+a;wx.navigateTo({url:r})}}})}})); 
 			}); 	require("packages/groupbuying/orderlist/components/order-item/index.js");
 		__wxRoute = 'packages/groupbuying/orderlist/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/orderlist/index.js';	define("packages/groupbuying/orderlist/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ZeBd",Object.assign({},require("../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{NERQ:function(t,e,a){var s=[],i={show:!1,title:"",width:null,theme:"default",message:"",zIndex:100,overlay:!0,selector:"#van-dialog",className:"",asyncClose:!1,beforeClose:null,transition:"scale",customStyle:"",messageAlign:"",overlayStyle:"",confirmButtonText:"确认",cancelButtonText:"取消",showConfirmButton:!0,showCancelButton:!1,closeOnClickOverlay:!1,confirmButtonOpenType:""},r=Object.assign({},i);var n=t=>(t=Object.assign(Object.assign({},r),t),new Promise((e,a)=>{var i,r=(("function"==typeof t.context?t.context():t.context)||(i=getCurrentPages())[i.length-1]).selectComponent(t.selector);delete t.context,delete t.selector,r&&(r.setData(Object.assign({callback:(t,s)=>{"confirm"===t?e(s):a(s)}},t)),wx.nextTick(()=>{r.setData({show:!0})}),s.push(r))}));n.alert=t=>n(t),n.confirm=t=>n(Object.assign({showCancelButton:!0},t)),n.close=()=>{s.forEach(t=>{t.close()}),s=[]},n.stopLoading=()=>{s.forEach(t=>{t.stopLoading()})},n.currentOptions=r,n.defaultOptions=i,n.setDefaultOptions=t=>{r=Object.assign(Object.assign({},r),t),n.currentOptions=r},n.resetDefaultOptions=()=>{r=Object.assign({},i),n.currentOptions=r},n.resetDefaultOptions(),e.a=n},ZeBd:function(t,e,a){a.r(e);var s=a("rqVN"),i=a("hHpg"),r=a("NERQ"),n=a("PyaX"),o=a("8ghQ"),c=a("Z+g7");Object(s.b)({properties:{isFromBuyer:{type:Boolean,value:!0},listStyle:{type:String,value:"height: calc(100vh - 153px)"},state:{type:Number,value:0}},data:{orderTabsActive:0,mobile:"",orderListParamsData:{page:1,pageSize:10},activityId:"",activityDetail:null,orderListData:[],showEmptyPage:!1,loading:!1,finished:!1,orderTabsName:n.b,orderListParams:n.a,listClass:"",hasSend:!1},ready(){var{isFromBuyer:t,state:e}=this.data,{activityId:a}=this.getOptions();this.ajaxCount=0,this.getOrder=t?c.b:c.c,a&&!t?this.setYZData({listClass:"list--act",activityId:a,orderTabsActive:60==+e?3:0},()=>{this.fetchAct().then(()=>{this.onLoad()}).catch(t=>{Object(i.a)(t.msg||t||"当前团购信息获取失败")})}):t?(this.setYZData({listClass:"list--header"}),this.onLoad()):this.onLoad()},methods:{getOptions(){var t=getCurrentPages();return t[t.length-1].options},onSearch(t){var e=t.detail;if(e&&!Object(o.b)(e))return Object(i.a)("请输入有效手机号");this.setYZData({mobile:e},()=>{this.reload()})},onTabChange(t){var e=t.detail.index;this.setYZData({orderTabsActive:e},()=>{this.reload()})},onLoad(){var{orderListParamsData:t,mobile:e,orderTabsActive:a,orderListData:s,finished:i,loading:r,activityDetail:c}=this.data,{id:l}=c||{},{page:d,pageSize:h}=t,{states:g=null,verifyState:u=null}=n.a[a],m={page:d,pageSize:h,states:g,mobile:e};if(!i&&!r){null!==g&&(m.states=g),null!==u&&(m.verifyState=u),l&&(m.activityId=l);var v=++this.ajaxCount;this.setYZData({loading:!0}),this.getOrder(m).then(t=>{if(v===this.ajaxCount){var{list:e}=t,a=Object(o.a)(e),i=1===d?a:s.concat(a);a.length<h&&this.setYZData({finished:!0}),this.setYZData({orderListData:i,loading:!1,showEmptyPage:0===i.length,"orderListParamsData.page":d+1})}})}},reload(){this.setYZData({"orderListParamsData.page":1,finished:!1,orderListData:[]},()=>{this.onLoad()})},fetchAct(){var{activityId:t}=this.data;return new Promise((e,a)=>{Object(c.a)({id:+t}).then(t=>{this.setYZData({activityDetail:t},()=>{e()})}).catch(t=>{a(t.msg||t||"当前团购信息获取失败")})})},sendNotice(){var{state:t}=this.data.activityDetail;2===t?r.a.confirm({title:"确认通知提货？",message:"通知待提货团员提货，每个团员每天仅可通知一次"}).then(()=>{this.sendMessage()}).catch(()=>{}):r.a.alert({message:"活动结束之后才可以发送到货通知",className:"fetch-notice"})},sendMessage(){var{id:t}=this.data.activityDetail;Object(c.d)({activityId:t}).then(t=>{t?(i.a.success("提货通知成功"),this.setYZData({hasSend:!0})):Object(i.a)("发送失败")}).catch(()=>{r.a.alert({title:"今日已通知",message:"每个团员每天仅可通知一次",messageAlign:"center",confirmButtonText:"知道了"})})}}})}})); 
 			}); 	require("packages/groupbuying/orderlist/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/buying/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/buying/index.js';	define("packages/groupbuying/buyer-trade/buying/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("cEG8",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"60MT":function(e,t,a){function i(e){e=e.replace(/[^-|\d]/g,"");var t=/^((\+86)|(86))?(1)\d{10}$/.test(e),a=/^0[0-9\-]{10,13}$/.test(e),i=/^((\+852)|(852))?(5|6|8|9)\d{7}$/.test(e),s=/^((\+886)|(886)|(0))?9\d{2}-?\d{3}-?\d{3}$/.test(e);return t||a||i||s}a.d(t,"a",function(){return i})},"bsB/":function(e,t,a){a.d(t,"c",function(){return c}),a.d(t,"a",function(){return l}),a.d(t,"b",function(){return u});var i=a("hHpg"),s=a("KDJo"),r=a("eCH0"),o=getApp(),n=function(e){return o.request({path:"/wscump/common/get-template.json",query:{scene:e}})};function c(e){var{scene:t="",pageId:a=null,needAlwaysToast:c=!1,successCallBack:l=null,rejectCallBack:u=null,failCallBack:d=null,showCallBack:h=null,closeCallBack:p=null,logParam:g={}}=e,m=Object.keys(g).length>0;c&&wx.showLoading(),Promise.all([o.request({path:"/wscdeco/im/common/is-shop-not-in-black-list.json"}),o.getShopInfo()]).then(e=>{var[{value:i},{shopMetaInfo:o={}}]=e;return Object(s.c)(o)&&i&&null!==a?Promise.all([n(t),Object(r.c)(a)]).then(e=>{var[{templateIdList:t=[]},{templateList:a=[]}]=e;return[...t.map(e=>({templateId:e})),...a]}):n(t).then(e=>{var{templateIdList:t}=e;return t.map(e=>({templateId:e}))})}).then(e=>{wx.hideLoading(),e.length>0?Object(r.d)({templates:e,onSuccess:a=>{var s,r=!1;for(var n in a)if("errMsg"!==n&&"reject"===a[n]){r=!0;break}r&&u&&u();var c,{acceptTemplateIdList:h=[]}=function(e){void 0===e&&(e={});var t=[];try{for(var a in e)"errMsg"!==a&&"accept"===e[a]&&t.push(a)}catch(e){}return{acceptTemplateIdList:t}}(a);if(h&&h.length)return m&&(null==(c=o.logger)||c.log({et:"click",ei:"allow_msg_subscribe",en:"允许订阅小程序消息",params:g})),function(e){var{scene:t="",templateIdList:a=[]}=e;return o.request({path:"/wscump/common/subscription-callback.json",query:{scene:t,templateIdList:JSON.stringify(a)}})}({scene:t,templateIdList:h}).then(function(e){var{value:t=!1}=void 0===e?{}:e;t?l&&l(h):Object(i.a)("授权失败")}).catch(()=>{Object(i.a)("授权失败")});wx.getSetting({withSubscriptions:!0}).then(t=>{var{mainSwitch:a,itemSettings:i}=t.subscriptionsSetting,s=e.every(e=>"reject"===(null==i?void 0:i[e.templateId]));!a||s?null==d||d():null==p||p()}).catch(()=>{null==p||p()}),m&&(null==(s=o.logger)||s.log({et:"click",ei:"refuse_msg_subscribe",en:"拒绝订阅小程序消息",params:g}))},onFail:()=>{d&&d()},onShowTips:()=>{var e;c&&Object(i.a)({duration:3e3,position:"top",message:"勾选“总是保持以上选择”后，点击“允许”，即可长期获取签到提醒。"}),m&&(null==(e=o.logger)||e.log({et:"click",ei:"msg_subscribe_view",en:"小程序订阅消息弹窗曝光",params:g})),h&&h()},onCloseTips:()=>{p&&p()}}):p&&p()}).catch(e=>{e.msg&&wx.showToast({title:e.msg,icon:"none"})})}function l(e){var{scene:t=""}=e;return new Promise(e=>{o.request({path:"/wscump/common/is-auth-for-push.json",query:{scene:t}}).then(t=>{t&&e(t.value)}).catch(e=>{e&&wx.showToast({title:e,icon:"none"})})})}function u(){return new Promise(e=>{o.request({path:"/wscump/common/is-subscription-msg-available.json"}).then(t=>{t&&e(t.value)}).catch(e=>{e&&wx.showToast({title:e,icon:"none"})})})}},cEG8:function(e,t,a){a.r(t);var i=a("Fcif"),s=a("2wjL"),r=a("DXKY"),o=a("Ix7h"),n=a("svh/"),c=a("qJXH"),l=a("hHpg"),u=a("zMoS"),d=a("60MT"),h=a("Yt9W"),p=a("pmHE"),g=a("USaN"),m=a("lRMv"),b=getApp(),v=1;l.a.setDefaultOptions({zIndex:1e4}),Object(c.a)(Object(i.a)({store(){return this.name="communitybuy-buy-"+v,v++,p.a.name=this.name,p.a},mapData:Object(i.a)({},Object(n.h)(["actDetail","headerDetail","templateModel","fixedRollOrder","featureAlias"]))},Object(n.g)(["setFixedRollOrder","setMobile","setBuyerMsg","setTemplateModel","clearStore","clearGoodsStore"]),Object(n.e)(["init","fetchSetting","getGoodsCustomers","restoreCart","checkSubscribe","fetchNextAct","showShareDetail","cache","createTrade"]),{logConfig:{isAsync:!0},onLoad(e){var{kdtId:t,guestKdtId:a}=e;a&&t!==a&&""!==a.trim()&&b.updateKdtId(a,!1,{mark:"905"}),this.options=e,this.query=wx.createSelectorQuery(),this.query.select(".roll-order-new").boundingClientRect().selectViewport().scrollOffset(),this.query.select(".goods-list").boundingClientRect().selectViewport().scrollOffset(),this.query.select(".buying >>> .order-list").boundingClientRect(),this.query.select(".buying >>> .pay").boundingClientRect()},onShow(){wx.canIUse("hideHomeButton")&&wx.hideHomeButton();var e=s.a.add("/"+this.route,this.options);Object(m.g)(Object(i.a)({},this.options,{redirectUrl:e,shopAutoEnter:2,logTag:"groupbuying"})).then(e=>{this.initData(this.options)})},onReachBottom(){},getStoreState(){return this._module.state},onPageScroll:Object(o.a)(function(){this.query.exec(e=>{var{windowHeight:t}=wx.getSystemInfoSync(),a=e[4].height;e[1].scrollTop>=130?!this.data.fixedRollOrder&&this.setFixedRollOrder(!0):this.data.fixedRollOrder&&this.setFixedRollOrder(!1),e[1].scrollTop+t>=e[1].scrollHeight-a-816&&r.a.trigger("buying:onListReachBottom")})},100),initData(e){var{headerBuyerId:t,alias:a,activityId:i,itemAlias:s,shareUid:r,umpActivityId:o}=e;this.fetchSetting().then(()=>{var e;if(2===this.data.templateModel){if(this.data.featureAlias)return void this.redirectToFeature(t,i);this.setTemplateModel(1)}l.a.loading(),this.fetchDefaultPhone();var n={activityId:i,alias:a,headerBuyerId:t,umpActivityId:o};o&&(n.umpActivityId=o,n.umpType=11),null==(e=this.init(n))||e.then(e=>{e&&e.activityDetail&&this.handleInitSuccess(s,r)}).catch(this.handleInitFail)})},redirectToFeature(e,t){var a="/packages/home/feature/index?alias="+this.data.featureAlias;e&&t&&(a=s.a.add(a,{headerBuyerId:e,activityId:t})),wx.redirectTo({url:a})},handleInitSuccess(e,t){l.a.clear(),wx.setNavigationBarTitle({title:this.data.actDetail.name}),wx.stopPullDownRefresh(),Object(h.d)("packages/groupbuying/buyer-trade/buying/index",this.data.actDetail.id,{act_type:10002,act_id:""+this.data.actDetail.id+this.data.headerDetail.headerBuyerId,agent_id:this.data.headerDetail.headerBuyerId,groupbuy_act_id:this.data.actDetail.id,is_share:t?1:0,share_uid:t},"cgroupon"),this.getGoodsCustomers(),this.restoreCart(),this.checkSubscribe(),this.fetchNextAct(),e&&this.showShareDetail(e)},handleInitFail(){wx.navigateTo({url:"/packages/groupbuying/location/index"})},onPullDownRefresh(){var{detailVisible:e,cartVisible:t,couponListVisible:a}=this.getStoreState();e||t||a?wx.stopPullDownRefresh():(this.clearStore(),this.clearGoodsStore(),this.initData(this.options))},_cache(){var{originlist:e}=this.getStoreState();e.length?(l.a.loading(),this.cache()):Object(l.a)("还没有选购商品")},payToHeader(){var{originlist:e,mobile:t,buyerMsg:a="",payStatus:i}=this.getStoreState();e.length?t&&Object(d.a)(t)?a.length>200?Object(l.a)("备注不能超过200字"):2===i&&(l.a.loading(),this.createTrade().then(e=>{this.logTrade(),this.navigateToOrderDetail(e.order_no)}).catch(e=>{Object(l.a)(e.msg||e)})):Object(l.a)("请填写有效手机号"):Object(l.a)("还没有选购商品")},onShareAppMessage(){var{actDetail:e,headerDetail:t}=this.data,{detailVisible:a,detailInfo:i,shareActivityImg:s,shareGoodsImgs:r}=this.getStoreState(),{name:o}=e,{alias:n,id:c}=e,{headerBuyerId:l}=t,d=b.getKdtId(),h="",p="",g=s;return a&&(o=Object(u.a)(i,"title",""),h=Object(u.a)(i,"alias",""),p=Object(u.a)(i,"umpActivityId",""),g=r[h]||"https://img01.yzcdn.cn/upload_files/2020/10/23/Fnt7Tza0g_qf7GFtm3gpersG-S6j.png"),{imageUrl:g,title:o,path:"packages/groupbuying/buyer-trade/buying/index?kdt_id="+d+"&headerBuyerId="+l+"&alias="+n+"&activityId="+c+"&itemAlias="+h+"&umpActivityId="+p+"&forbidBack=1"}},onShareTimeline(){var{actDetail:e,headerDetail:t}=this.data,{detailVisible:a,detailInfo:i,shareActivityImg:s,shareGoodsImgs:r}=this.getStoreState(),{name:o}=e,{alias:n,id:c}=e,{headerBuyerId:l}=t,d=b.getKdtId(),h="",p="",g=s;return a&&(o=Object(u.a)(i,"title",""),h=Object(u.a)(i,"alias",""),p=Object(u.a)(i,"umpActivityId",""),g=r[h]||"https://img01.yzcdn.cn/upload_files/2020/10/23/Fnt7Tza0g_qf7GFtm3gpersG-S6j.png"),{imageUrl:g,title:o,query:"kdt_id="+d+"&headerBuyerId="+l+"&alias="+n+"&activityId="+c+"&itemAlias="+h+"&umpActivityId="+p+"&forbidBack=1"}},getCoverImage(){var{actDetail:e={}}=this.data,{imgUrl:t=""}=e;return t},onPhoneChange(e){this.setMobile(e.detail)},onBuyerMsgChange(e){this.setBuyerMsg(e.detail)},fetchDefaultPhone(){Object(g.s)().then(e=>{this.setMobile(e.value)})},navigateToOrderDetail(e){wx.navigateTo({url:"/packages/groupbuying/buyer-trade/detail/index?orderNo="+e+"&fromBuy=1"})},logTrade(){setTimeout(()=>{b.logger&&b.logger.log({et:"click",ei:"cgroupon_order",en:"确认下单",params:{act_type:10002,act_id:""+this.data.actDetail.id+this.data.headerDetail.headerBuyerId,agent_id:this.data.headerDetail.headerBuyerId,groupbuy_act_id:this.data.actDetail.id},si:b.getKdtId()})},0)}}))},eCH0:function(e,t,a){a.d(t,"a",function(){return i}),a.d(t,"c",function(){return r}),a.d(t,"b",function(){return o}),a.d(t,"d",function(){return n}),a.d(t,"e",function(){return h});var i={SIGN:"RLQD_NEW",COUPON:"coupon_notice_scene"},s=a("jA1y");function r(e){return Object(s.c)({path:"/v3/message/wechat-push/query-wechat-subscribe-result.json",method:"POST",withCredentials:!0,data:{pageId:e}})}function o(e){return Object(s.c)({path:"/v3/message/wechat-push/template.json",method:"GET",withCredentials:!0,data:{scene:e}})}function n(e){var t,a,i;void 0===e&&(e={});var r=null==(t=e.templates)||null==(a=t.map(e=>"string"==typeof e?{templateId:e}:e))?void 0:a.filter(e=>null==e?void 0:e.templateId),o=r.map(e=>e.templateId).slice(0,3);if(!wx.canIUse("requestSubscribeMessage"))return null==e.onFail||e.onFail({errCode:"UNSUPPORTED",errMsg:"当前小程序基础库不支持订阅"}),void(null==e.onComplete||e.onComplete());if(!Array.isArray(o)||!o.length)return null==e.onFail||e.onFail({errCode:"NO_TEMPLATE",errMsg:"templates列表为空"}),void(null==e.onComplete||e.onComplete());var n=setTimeout(()=>{null==e.onShowTips||e.onShowTips()},800),c=getApp();null==(i=c.logger)||i.log({et:"view",ei:"show_subscribe",en:"唤起授权",params:{component:"subscribe_push"}});var{subscribePos:l,subscribeSource:u,deliveryWay:d}=e.onSelfLog||{};wx.requestSubscribeMessage({tmplIds:o,success:t=>{var a,i,n=o.some(e=>"accept"===t[e]);if(n){e.noToast||wx.showToast({title:"订阅通知成功",icon:"success"});var h,p=r.filter(e=>"accept"===t[null==e?void 0:e.templateId]&&(null==e?void 0:e.subscribeTemplateId));if(p.length)a=p,Object(s.c)({path:"/v3/message/wechat-push/subscribe-callback.json",method:"POST",withCredentials:!0,data:{templateList:a}}),null==(h=c.logger)||h.log({et:"click",ei:"click_subscribe",en:"点击订阅",params:{component:"subscribe_push"}})}l&&(null==(i=c.logger)||i.log({et:"click",ei:n?"accept_msg_subscribe":"reject_msg_subscribe",en:n?"接受授权订阅小程序消息":"拒绝授权订阅小程序消息",params:{subscribe_pos:l,subscribe_source:u,delivery_way:d}}));null==e.onSuccess||e.onSuccess(t)},fail:t=>{var a,i="订阅微信通知失败 "+(t.errCode||"");t.errMsg&&t.errMsg.indexOf("switched off")>-1?i="请在小程序设置中允许订阅消息":20001===(null==t?void 0:t.errCode)&&(a=o,Object(s.c)({path:"/v3/message/wechat-push/callback-remove-unused-template.json",method:"POST",withCredentials:!0,data:{wechatTemplateIdList:a}})),e.noToast||wx.showToast({title:i,icon:"none"}),null==e.onFail||e.onFail(t)},complete:()=>{n&&clearTimeout(n),null==e.onCloseTips||e.onCloseTips(),null==e.onComplete||e.onComplete()}})}var c=a("KDJo"),l=a("2xJD"),u=a("YehF"),d=getApp();function h(e){var t,{pageId:a,scene:i,subscribePage:r,subscribeType:o,authorizationType:h,windowType:p,options:g,supportRetail:m=!0,noToast:b=!0}=e,{next:v}=g||{},y=d.globalData.hasSubscribedByApp||0;y&&y>=3?v():Object(s.c)({path:"/wscdeco/shop/get-shop-meta-info-by-kdtId.json",data:t}).then(e=>{var t=Object(c.e)(e)&&!Object(l.c)(e),f=m&&(Object(u.f)(e)||Object(u.h)(e)||Object(u.b)(e));if(t||f){if(a||(t&&(a=3),f&&(a=5)),a&&i)return Object(s.c)({path:"/wscdeco/im/common/is-subscription-in-white-list.json",data:{}}).then(e=>{if(!!e.value)return function(e){return void 0===e&&(e={}),Object(s.c)({path:"/wscdeco/im/common/get-template.json",data:e})}({pageId:a,scene:i,windowType:p,authorizationType:h}).catch(e=>[]).then(e=>{if(Array.isArray(e)&&e.length)return new Promise((t,i)=>{var{onSuccess:c,onFail:l,onComplete:u,onShowTips:m,onCloseTips:v}=g;n({pageId:a,templates:e,noToast:b,onSuccess:e=>{var a,i;(c&&c(),!0===Object.values(e).some(e=>"accept"===e))?((e=>{Object(s.c)({path:"/wscdeco/im/common/add-authorize-log.json",data:e,method:"post"})})({authorizationType:h}),null==(a=d.logger)||a.log({et:"click",ei:"allow_msg_subscribe",en:"允许订阅小程序消息",params:{subscribe_page:r,subscribe_type:o}}),t()):null==(i=d.logger)||i.log({et:"click",ei:"refuse_msg_subscribe",en:"拒绝订阅小程序消息",params:{subscribe_page:r,subscribe_type:o}})},onFail:e=>{l&&l(),i(e)},onComplete:()=>{u&&u()},onShowTips:()=>{var e,t;m&&m(),t=y+1,d.globalData.hasSubscribedByApp=t,(e=>{Object(s.c)({path:"/wscdeco/im/common/add-user-behavior.json",data:e,method:"post"})})({windowType:p}),null==(e=d.logger)||e.log({et:"click",ei:"msg_subscribe_view",en:"小程序订阅消息弹窗曝光",params:{subscribe_page:r,subscribe_type:o}})},onCloseTips:()=>{v&&v()}})});v()});v()});v()}else v()})}}})); 
 			}); 	require("packages/groupbuying/buyer-trade/buying/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/detail/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/detail/index.js';	define("packages/groupbuying/buyer-trade/detail/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("hH+Z",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"hH+Z":function(e,r,a){a.r(r);var t=a("Fcif"),i=a("svh/"),s=a("qJXH"),n=(a("hHpg"),a("f8oZ")),o=(a("Lqe8"),1),d={};Object(s.a)(d,Object(t.a)({store(){return this.name="communitybuy-order-detail-"+o,o++,n.a.name=this.name,n.a},mapData:Object(t.a)({},Object(i.h)(["orderNo","loading","isHeader","payParams","disable","design"]))},Object(i.e)(["initOrderDetail","getDesign"]),{onLoad(){var{orderNo:e,isPay:r,fromBuy:a,isHeader:t,kdtId:i}=this.options;this.initOrderDetail({orderNo:e,isPay:1==+r,fromBuy:1==+a,isHeaderQuery:1==+t,kdtId:i||getApp().getKdtId()})}}))},zZvV:function(e,r,a){var t=a("8B9M"),i=a("qako"),s={getYunSdk:()=>Object(t.a)().getYouZanYunSdk(),onAsync(e,r,a){var s=Object(t.a)();a=a||this||{},i.a.onAsync.apply(s,[e,r,a])},offAsync(e,r,a){i.a.offAsync.apply(Object(t.a)(),[e,r,a||this||{}])},triggerAsync(){for(var e=arguments.length,r=new Array(e),a=0;a<e;a++)r[a]=arguments[a];return i.a.triggerAsync.apply(Object(t.a)(),r)}};r.a=s}})); 
 			}); 	require("packages/groupbuying/buyer-trade/detail/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/pay/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/pay/index.js';	define("packages/groupbuying/buyer-trade/pay/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("uiq7",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"60MT":function(e,t,a){function r(e){e=e.replace(/[^-|\d]/g,"");var t=/^((\+86)|(86))?(1)\d{10}$/.test(e),a=/^0[0-9\-]{10,13}$/.test(e),r=/^((\+852)|(852))?(5|6|8|9)\d{7}$/.test(e),o=/^((\+886)|(886)|(0))?9\d{2}-?\d{3}-?\d{3}$/.test(e);return t||a||r||o}a.d(t,"a",function(){return r})},uiq7:function(e,t,a){a.r(t);var r=a("Fcif"),o=a("qJXH"),i=a("hHpg"),s=a("a1Mm"),d=a("taYb"),n=a("60MT"),u=a("xyw3"),c=a("zMoS"),h=a("lOyf"),l=a("r9xC"),b=a("USaN"),p=getApp();Object(o.b)({data:{mobile:"",buyerMsg:"",payParams:{},shopName:"",headerInfo:{},displayItems:[],realPay:0,disabled:!1,loading:!0,error:!1,isIphoneX:!1,coupon:{},showCoupons:!1,enableCoupons:[],disableCoupons:[],groupSettings:{},errorMessage:{buyerMsg:""}},onMobileChange(e){this.setYZData({mobile:e.detail})},onBuyerMsgChange(e){this.setYZData({buyerMsg:e.detail}),this.updateValid()},updateValid(){var e="",{buyerMsg:t,errorMessage:a,groupSettings:o}=this.data;"boolean"==typeof o.buyerCommentsRequired&&o.buyerCommentsRequired&&(t.trim()||(e="请输入备注"),this.setYZData({errorMessage:Object(r.a)({},a,{buyerMsg:e})}))},checkFormValid(){var{buyerMsg:e,errorMessage:t,groupSettings:a}=this.data;return"boolean"!=typeof a.buyerCommentsRequired||!a.buyerCommentsRequired||!!e.trim()||(this.setYZData({errorMessage:Object(r.a)({},t,{buyerMsg:"请输入备注"})}),!1)},fetchGroupSettings(){Object(b.n)().then(e=>{this.setYZData({groupSettings:e||{}})})},onLoad(e){Object(h.a)()&&this.setYZData({isIphoneX:!0});var{bookKey:t,activityId:a,alias:r,headerBuyerId:o}=e;i.a.loading(),this.activityId=a,this.alias=r,this.headerBuyerId=o,this.fetchDefaultMobile(),this.fetchGroupSettings(),Promise.all([this.fetchOrder(t),this.fetchShopName(),this.fetchHeaderInfo(o)]).then(e=>{var[t,a,r]=e,{forbidPay:o,realPay:n,disableCoupons:h,enableCoupons:b}=t,p=n;this.items=Object(c.a)(t,"orderCreateParams.items",[]);var g={},y=b.length,m=h.length,f=y||m;if(y>0&&(p=n-(g=b[0]).value),i.a.clear(),this.items&&0!==this.items.length&&!o){var O=Object(c.a)(t,"displayItems",[]);O.forEach(e=>{var{goodsId:t,skuId:a=""}=e;e.id=""+t+a,e.cdnImage=Object(s.a)(e.imgUrl,"!80x80.png"),e.priceForYuan=0!==e.activityId?Object(u.a)(e.payPrice).toYuan():Object(u.a)(e.price).toYuan(),e.skuName=Object(l.i)(e.sku)}),this.setYZData({shopName:a,headerInfo:d.a.toCamelCase(r),displayItems:O,realPay:Object(u.a)(n).toYuan(),loading:!1,enableCoupons:b,disableCoupons:h,coupon:g,showCoupons:Boolean(f),finalPrice:Object(u.a)(p).toYuan()})}else this.setYZData({error:!0})}).catch(()=>{Object(i.a)("订单信息获取失败")})},fetchOrder:e=>Object(b.A)({bookKey:e}).then(function(e){void 0===e&&(e={});var{orderCreateDTO:t={}}=e,a=Object(c.a)(e,"coupons",[]),r=Object(c.a)(e,"unavailableCoupons",[]);return{orderCreateParams:t,forbidPay:Object(c.a)(e,"displayConfig.forbidPay",!0),realPay:Object(c.a)(e,"orderPayment.realPay",0),displayItems:Object(c.a)(e,"shopItem.orderItems",[]),enableCoupons:a,disableCoupons:r}}),fetchShopName:()=>p.getShopInfo().then(e=>Object(c.a)(e,"shop_name","")),fetchHeaderInfo:e=>Object(b.o)(e),fetchDefaultMobile(){Object(b.s)().then(e=>{this.setYZData({mobile:e.value})})},pay(e){var t=Object(c.a)(e,"detail.formId"),{buyerMsg:a,mobile:r,coupon:o}=this.data;if(r&&Object(n.a)(r)){if(a.length>200)Object(i.a)("备注不能超过200字");else if(this.checkFormValid()){i.a.loading();var s={alias:this.alias,activityId:this.activityId,headerBuyerId:this.headerBuyerId,items:this.items,mobile:r,buyerMsg:a,orderMark:"wx_shop"};o.id&&(s.ump={coupon:{couponType:o.type,id:o.id,kdtId:p.getKdtId()}}),t&&(s.formId=t),Object(b.e)(s).then(e=>{e=d.a.toCamelCase(e);var t=Object(c.a)(e,"paymentPreparation.payAmount"),{zeroOrder:a}=e;this.orderNo||(this.orderNo=e.orderNo),0===t||a?wx.redirectTo({url:"/packages/order/paid/index?order_no="+this.orderNo}):this.navigateToOrderDetail(this.orderNo)}).catch(e=>{Object(i.a)(e.msg)}),this.logTrade()}}else Object(i.a)("请填写有效手机号")},onCouponSelect(e){var{realPay:t}=this.data,a=e.detail,r=a.value||0,o=Object(u.a)(t).toCent()-r;this.setYZData({coupon:a,finalPrice:Object(u.a)(o).toYuan()})},navigateToOrderDetail(e){wx.redirectTo({url:"/packages/groupbuying/buyer-trade/detail/index?orderNo="+e+"&fromBuy=1"})},logTrade(){setTimeout(()=>{p.logger&&p.logger.log({et:"click",ei:"cgroupon_order",en:"确认下单",params:{act_type:10002,act_id:""+this.activityId+this.headerBuyerId,agent_id:this.headerBuyerId,groupbuy_act_id:this.activityId},si:p.getKdtId()})},0)}})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/pay/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-trade/coupon/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-trade/coupon/index.js';	define("packages/groupbuying/buyer-trade/coupon/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("amWz",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{amWz:function(e,a,o){o.r(a);var t=o("hHpg"),c=o("taYb"),n=o("qJXH"),r=getApp(),d="communitybuy-coupon-change";Object(n.b)({data:{forbidcode:!0,charge_coupon:[],unavailable_coupon:[],selected_coupon:{},code:"",exchangeParams:{},enableText:"可使用优惠券（0）",disableText:"不可使用优惠券（0）"},onLoad(e){var a=e.dbid||"",o=!!e.forbidcode,t=r.db.get(a)||{},{charge_coupon:n=[],unavailable_coupon:d=[]}=t;this.setYZData({forbidcode:o,charge_coupon:c.a.toCamelCase(n),unavailable_coupon:c.a.toCamelCase(d),selected_coupon:t.selected_coupon||{},exchangeParams:t.exchangeParams||{},enableText:"可使用优惠券（"+n.length+"）",disableText:"不可使用优惠券（"+d.length+"）"})},handleChooseCoupon(e){var a=e.detail;this.trigger(d,a),wx.navigateBack()},onExchangeTaped(){Object(t.a)("社区团购暂时还不支持优惠码")},onCodeInput(e){this.setYZData({code:e.detail})},onNotUseTapped(){this.trigger(d,{}),wx.navigateBack()}})}})); 
 			}); 	require("packages/groupbuying/buyer-trade/coupon/index.js");
 		__wxRoute = 'packages/groupbuying/my-profit/home/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/my-profit/home/index.js';	define("packages/groupbuying/my-profit/home/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("6mEv",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"6mEv":function(t,e,a){a.r(e);var o=a("qJXH"),i=a("hHpg"),r=a("taYb"),n=a("xyw3"),l=a("dWkE"),c=a("cQBY"),d=["HeaderInfo","HeaderSettle"],m=getApp();Object(o.b)({data:{nickName:"",avatar:"",leaderInfo:"",monthSettled:0,totalSettled:0,monthWaiteSettle:0,totalWaitSettle:0,joinTime:"",communityHeaderName:"",lon:0,lat:0,loading:!0},onLoad(){d.forEach(t=>{this["get"+t]()})},onShow(){Object(c.b)().then(t=>{i.a.clear();var e=r.a.toCamelCase(t);this.setYZData({lon:e.lon,lat:e.lat})}).catch(t=>{Object(i.a)(t.msg)})},getHeaderSettle(){i.a.loading(),Object(c.c)().then(t=>{i.a.clear();var e=r.a.toCamelCase(t);this.setYZData({totalSettled:Object(n.a)(e.totalSettled+e.totalWaitSettle).toYuan(),totalWaitSettle:Object(n.a)(e.totalWaitSettle).toYuan(),monthSettled:Object(n.a)(e.monthSettled+e.monthWaitSettle).toYuan(),monthWaiteSettle:Object(n.a)(e.monthWaitSettle).toYuan()})}).catch(t=>{Object(i.a)(t.msg)})},getHeaderInfo(){i.a.loading(),Object(c.b)().then(t=>{i.a.clear();var e=r.a.toCamelCase(t);this.setYZData({joinTime:e.joinTime,avatar:e.headerAvatar||"https://img01.yzcdn.cn/image/_avatar.png",nickName:e.headerName,communityHeaderName:e.communityHeaderName,lon:e.lon,lat:e.lat,loading:!1})}).catch(t=>{Object(i.a)(t.msg)})},onNavigateToWithDraw(){Object(c.f)().then(t=>{var{upgraded:e}=t;e?Object(l.a)("/wscassets/change/profile",{title:"有赞钱包",query:{kdtId:m.getKdtId()}}):wx.navigateTo({url:"/packages/groupbuying/my-profit/withdraw/withdraw-center/index"})}).catch(t=>{Object(i.a)(t.message||t.msg||"获取提现信息失败，请重试")})},onNavigateToVerify(){wx.navigateTo({url:"/packages/groupbuying/my-profit/verify/index"})},onNavigateToEdit(){wx.navigateTo({url:"/packages/groupbuying/header-recruit/message/index?edit=1"})},onProfitClick(){var t=m.getKdtId();Object(l.a)("/wsctrade/groupbuying/myprofit?kdt_id="+t+"#/profit",{title:"我的利润"})}})}})); 
 			}); 	require("packages/groupbuying/my-profit/home/index.js");
 		__wxRoute = 'packages/groupbuying/my-profit/verify/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/my-profit/verify/index.js';	define("packages/groupbuying/my-profit/verify/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Ln5E",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{Ln5E:function(e,t,a){a.r(t);var r=a("qJXH"),i=a("hHpg"),o=a("cQBY"),s=[{placeholder:"请输入提货码",notFoundText:"此提货码不存在",notNullText:"提货码不能为空"},{placeholder:"请输入手机号",notFoundText:"此手机号未查到订单",notNullText:"手机号不能为空"}];Object(r.b)({data:{active:0,value:"",text:{},orderLoading:!1},onLoad(){var{active:e}=this.data;this.setYZData({text:s[e]})},onChange(e){this.setYZData({value:e.detail})},onTabChange(e){var{index:t}=e.detail;this.setYZData({active:t,value:"",text:s[t]})},checkNotNull(){var{text:e,value:t}=this.data;return""!==t||(Object(i.a)(e.notNullText),!1)},getVerifyOrder(){this.getVerifyOrderApi().then(this.resolveVerifyOrder).catch(e=>{Object(i.a)(e.msg),this.setYZData({orderLoading:!1})})},getVerifyOrderApi(){var{active:e,value:t}=this.data;if(this.checkNotNull())return this.setYZData({orderLoading:!0}),0===e?Object(o.d)({verifyCode:t}):Object(o.e)({mobile:t})},resolveVerifyOrder(e){var{text:t,active:a,value:r}=this.data,{list:o=[]}=e;if(this.setYZData({orderLoading:!1}),o.length>0){var s="verifyCode="+r;1===a&&(s="mobile="+r),wx.navigateTo({url:"/packages/groupbuying/my-profit/verify-list/index?"+s})}else Object(i.a)(t.notFoundText)}})}})); 
 			}); 	require("packages/groupbuying/my-profit/verify/index.js");
 		__wxRoute = 'packages/groupbuying/my-profit/verify-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/my-profit/verify-list/index.js';	define("packages/groupbuying/my-profit/verify-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("cLly",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{cLly:function(e,a,t){t.r(a);var r=t("qJXH"),i=t("hHpg"),o=t("taYb"),d=t("xyw3"),s=t("cQBY");Object(r.b)({data:{orderList:[],loadMore:{loading:!1},finished:!1,page:1},onLoad(e){var{mobile:a,verifyCode:t}=e;this.setYZData({type:a?"mobile":"verifyCode",value:a||t})},onReady(){this.loadData()},getVerifyOrderApi(){var{type:e,value:a,page:t}=this.data;return"verifyCode"===e?Object(s.d)({verifyCode:a,page:t}):Object(s.e)({mobile:a,page:t})},loadMore(){var{page:e,loadMore:a,finished:t}=this.data;1===e||a.loading||t||this.loadData()},loadData(){var{page:e,orderList:a}=this.data;this.setYZData({loadMore:{loading:!0}}),this.getVerifyOrderApi().then(t=>{var{list:r}=t;r.forEach(e=>{e.items.forEach(e=>{var{price:a=0,refund:t=0}=e;e.priceYuan=Object(d.a)(a).toYuan(),e.refundYuan=Object(d.a)(t).toYuan()})}),r.length<20&&this.setYZData({finished:!0}),this.setYZData({orderList:a.concat(o.a.toCamelCase(r)),page:e+1,loadMore:{loading:!1}})}).catch(e=>{Object(i.a)(e.msg)})}})}})); 
 			}); 	require("packages/groupbuying/my-profit/verify-list/index.js");
 		__wxRoute = 'packages/groupbuying/my-profit/withdraw/account-choose/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/my-profit/withdraw/account-choose/index.js';	define("packages/groupbuying/my-profit/withdraw/account-choose/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("zIl2",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{zIl2:function(a,e,t){t.r(e);var s=t("qJXH"),n=getApp(),c={data:{bankAccountName:"",wxAccountName:"",supportWxWallet:!1,actionsheet:{},currentChoosen:0},onShow(){this.requestSupportWxWallet().then(()=>{this.requestWithdrawAccount()})},setAccount(a){var e={show:!1,actions:[{name:"",className:"account-name",index:0,loading:!1},{name:"提现到该账户",className:"withdraw-action",index:1,loading:!1},{name:"修改账户",index:2,loading:!1}],cancelText:"取消"},t=a.currentTarget.dataset.account,s="bank"===t?0:1;if(e.show=!0,"bank"===t){if(!this.data.bankAccountName)return wx.redirectTo({url:"/packages/groupbuying/my-profit/withdraw/account-set/index?from=choose"});e.actions[0].name=this.data.bankAccountName}else{if(!this.data.wxAccountName)return this.bindWxAccount();e.actions[0].name=this.data.wxAccountName,e.actions.splice(2,1)}this.setYZData({actionsheet:e,currentChoosen:s})},onClose(){this.setYZData({"actionsheet.show":!1})},onSelect(a){var{detail:e}=a;if(e.index>1)wx.navigateTo({url:"/packages/groupbuying/my-profit/withdraw/account-set/index"});else{var t=0===this.data.currentChoosen?"bank":"wx";wx.redirectTo({url:"/packages/groupbuying/my-profit/withdraw/withdraw-assets/index?choose="+t})}},requestWithdrawAccount(){n.carmen({api:"youzan.salesman.wap.withdraw.wallet/1.0.0/get",success:a=>{var e="";Object.keys(a.bank).length&&(e=a.bank.bankName+"尾号"+a.bank.cardNo+a.bank.name),this.setYZData({bankAccountName:e,wxAccountName:a.wallet.nickName})},fail:a=>{wx.showToast({title:a.message||a.msg||"获取绑定信息失败，请重试",icon:"none"})}})},bindWxAccount(){n.getUserInfo(()=>{var a=n.globalData.userInfo.userInfo.nickName;wx.showLoading(),n.carmen({api:"youzan.salesman.wap.withdraw.wallet/1.0.0/create",query:{nickName:a},success:e=>{e.success&&wx.showToast({title:"绑定成功"}),this.setYZData({wxAccountName:a})},fail:a=>{wx.showToast({title:a.message||a.msg||"绑定微信钱包失败"})},complete:()=>{wx.hideLoading()}})})},requestSupportWxWallet(){return new Promise((a,e)=>{n.carmen({api:"youzan.salesman.wap.withdraw.wallet/1.0.0/valid",success:e=>{this.setYZData({supportWxWallet:e.success}),a()},fail:a=>{wx.showToast({title:a.message||a.msg||"获取微信钱包接口失败",icon:"none"}),e(a)}})})}},o=Object.assign({},c);Object(s.b)(o)}})); 
 			}); 	require("packages/groupbuying/my-profit/withdraw/account-choose/index.js");
 		__wxRoute = 'packages/groupbuying/my-profit/withdraw/account-set/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/my-profit/withdraw/account-set/index.js';	define("packages/groupbuying/my-profit/withdraw/account-set/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("pskn",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{pskn:function(a,e,t){t.r(e);var n=t("Fcif"),s=t("+I+c"),i=t("qJXH"),r=t("hHpg"),d=["cardNo","cardholder","bankName","bankCode"],c=getApp(),b={data:{bankList:[],pickerIndex:"",bankData:{}},onLoad(){wx.showLoading({title:"加载中...",mask:!0}),this.fetchBankList().then(()=>this.requestBindCard()).catch(a=>{}).then(()=>{wx.hideLoading()})},handleFieldChange(a){var{detail:e,target:t}=a,{name:n}=t.dataset;switch(n){case"bankcard-number":this.setYZData({"bankData.cardNo":e.value},{immediate:!0});break;case"name":this.setYZData({"bankData.cardholder":e.value},{immediate:!0});}},bindPickerChange(a){var{detail:e}=a;this.setYZData({pickerIndex:e.value,"bankData.bankName":this.data.bankList[e.value].name,"bankData.bankCode":this.data.bankList[e.value].code})},fetchBankList(){return new Promise((a,e)=>{c.carmen({api:"youzan.salesman.wap.withdraw.banks/1.0.0/list",success:e=>{this.setYZData({bankList:e}),a()},fail:a=>{wx.showToast({title:a.messge||a.msg||"获取支持的银行列表失败",icon:"none"}),e(a)}})})},bindBankCard(){var a=this.data.bankData,{cardNo:e,cardholder:t,bankName:i,bankCode:b}=a,o=Object(s.a)(a,d);e?t?i&&b?c.request({path:"/wscump/salesman/bindCard.json",method:"POST",data:Object(n.a)({},o,{cardNo:e,cardholder:t,bankName:i,bankCode:b})}).then(a=>{if(a.success){Object(r.a)("绑定成功");var e="choosen"===this.__query__.from?"/packages/groupbuying/my-profit/withdraw/account-choose/index":"/packages/groupbuying/my-profit/withdraw/withdraw-assets/index";wx.redirectTo({url:e})}}).catch(a=>{Object(r.a)(a.message||a.msg||"绑定银行卡失败，请重试")}):Object(r.a)("必须选择一个银行"):Object(r.a)("银行卡持有者姓名必须填写"):Object(r.a)("银行卡号必须填写")},requestBindCard(){var a,e=new Promise(e=>a=e);return c.carmen({api:"youzan.salesman.wap.withdraw.wallet/1.0.0/get",success:a=>{if(a&&a.bank&&Object.keys(a.bank).length){var e="";this.data.bankList.forEach((t,n)=>{t.name===a.bank.bankName&&(e=n)}),this.setYZData({"bankData.cardholder":a.bank.name,"bankData.bankName":a.bank.bankName,"bankData.cardBindId":a.bank.bindId,"bankData.bankCode":this.data.bankList[e].code,"fieldConfig.name.value":a.bank.name,pickerIndex:e})}},fail:a=>{wx.showToast({title:a.message||a.msg||"获取绑定信息失败，请重试",icon:"none"})},complete:()=>{wx.hideToast(),a()}}),e}},o=Object.assign({},b);Object(i.b)(o)}})); 
 			}); 	require("packages/groupbuying/my-profit/withdraw/account-set/index.js");
 		__wxRoute = 'packages/groupbuying/my-profit/withdraw/income-detail/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/my-profit/withdraw/income-detail/index.js';	define("packages/groupbuying/my-profit/withdraw/income-detail/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("XDE6",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{XDE6:function(e,t,a){a.r(t);var s=a("xyw3"),i=a("qJXH"),o=getApp(),n={data:{incomeList:[],page:0},onLoad(){this.requestIncomeList()},handleIncomeItemClick(e){var t=e.currentTarget.dataset.index,a=e.currentTarget.dataset.waterNo,i=this.data.incomeList;i[t].detail?(i[t].show=!i[t].show,this.setYZData({incomeList:i})):this.requestIncomeDetail(a).then(e=>{e.balance=Object(s.a)(e.balance).toYuan(),i[t].detail=e,i[t].show=!i[t].show,this.setYZData({incomeList:i})}).catch(()=>{wx.showToast({title:"加载详情数据失败，请重试",icon:"none"})})},requestIncomeList(){wx.showToast({title:"加载中",icon:"loading"});var e=this.data.page+1;this.data.nomore||o.carmen({api:"youzan.salesman.wap.inout/1.0.0/search",query:{pageSize:15,pageNo:e},success:t=>{if(t){0===t.length&&0!==this.data.page&&(this.setYZData({nomore:!0}),wx.showToast({title:"没有更多了",icon:"none"}));var a=this.data.incomeList;t.forEach(e=>{e.profit=Object(s.a)(e.profit).toYuan()}),a=a.concat(t),this.setYZData({incomeList:a,page:e})}},fail:e=>{wx.showToast({title:e.message||e.msg||"获取销售员基础失败，请重试",icon:"none"})}})},requestIncomeDetail:e=>new Promise((t,a)=>{o.carmen({api:"youzan.salesman.wap.inout/1.0.0/get",query:{waterNo:e},success:e=>{t(e)},fail:e=>{a(e)}})}),onReachBottom(){this.requestIncomeList()}},c=Object.assign({},n);Object(i.b)(c)}})); 
 			}); 	require("packages/groupbuying/my-profit/withdraw/income-detail/index.js");
 		__wxRoute = 'packages/groupbuying/my-profit/withdraw/withdraw-assets/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/my-profit/withdraw/withdraw-assets/index.js';	define("packages/groupbuying/my-profit/withdraw/withdraw-assets/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("p+lS",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"p+lS":function(a,t,e){e.r(t);var s=e("xyw3"),i=e("hHpg"),r=e("qJXH"),o=e("cQBY"),n=getApp(),h={data:{moneyCanWithdraw:0,withdrawAccountName:"",showWithdrawPop:!1,withdrawValue:"",supportWxWallet:!1,bindBankCard:!1,actionsheet:{show:!1,actions:[{name:"修改账户",loading:!1}]}},onLoad(){this.requestSupportWxWallet().then(()=>{this.requestWithdrawAccount()}),this.requestAvaliable()},onWithdrawClicked(){var a=this.validateWithdrawValue();a.valid?this.toggleWithdrawPop():wx.showToast({title:a.errMsg,icon:"none"})},validateWithdrawValue(){var a=this.data.withdrawValue,t=this.data.moneyCanWithdraw,e={valid:!0,errMsg:""};return this.data.withdrawAccountName?/\.\d{3,}$/.test(a)||/[a-z]/.test(a)||isNaN(+a)?(e.valid=!1,e.errMsg="金额输入格式不正确",e):a?+t<1?(e.valid=!1,e.errMsg="可提现金额不可低于1元",e):+a<1?(e.valid=!1,e.errMsg="提现金额不可低于1元",e):"wx"===this.__query__.choose&&+a>2e4?(e.valid=!1,e.errMsg="单笔最高可提现两万",e):+a>5e4?(e.valid=!1,e.errMsg="银行卡单笔最高可提现五万",e):+a>+t?(e.valid=!1,e.errMsg="提现金额不可超过可提现金额",e):e:(e.valid=!1,e.errMsg="请输入提现金额",e):(e.valid=!1,e.errMsg="请先设置提现账户",e)},toggleWithdrawPop(){var a=!this.data.showWithdrawPop;this.setYZData({showWithdrawPop:a})},onSureWithdrawClicked(){var a="wx"===this.__query__.choose?"WEIXIN":"BANK",t={money:Object(s.a)(this.data.withdrawValue).toCent(),acctType:a};"BANK"===a&&Object.assign(t,{bindCardId:this.data.bindCardId}),n.carmen({api:"youzan.salesman.wap.withdraw/1.0.0/apply",query:t,success:()=>{Object(i.a)("提现申请成功"),this.requestAvaliable()},fail:a=>{Object(i.a)(a.message||a.msg||"设置提现账户失败，请重试")},complete:()=>{this.toggleWithdrawPop(),wx.hideToast()}})},requestWithdrawAccount(){n.carmen({api:"youzan.salesman.wap.withdraw.wallet/1.0.0/get",success:a=>{var t=!1;if(Object.keys(a.bank).length&&(t=!0,this.setYZData({bindCardId:a.bank.bindId}),this.data.supportWxWallet||this.setYZData({withdrawAccountName:a.bank.bankName+"尾号"+a.bank.cardNo+a.bank.name})),this.setYZData({bindBankCard:t}),this.__query__.choose){var e="bank"===this.__query__.choose?a.bank.bankName+"尾号"+a.bank.cardNo+a.bank.name:a.wallet.nickName;this.setYZData({withdrawAccountName:e})}},fail:a=>{wx.showToast({title:a.message||a.msg||"获取钱包信息失败，请重试",icon:"none"})},complete:()=>{wx.hideToast()}})},handleInputChange(a){this.setYZData({withdrawValue:a.detail.value})},setAccount(){if(this.__query__.choose)return wx.redirectTo({url:"/packages/groupbuying/my-profit/withdraw/account-choose/index"});var a=this.data.supportWxWallet;this.data.bindBankCard&&!a?this.setYZData({"actionsheet.show":!0}):wx.redirectTo({url:"/packages/groupbuying/my-profit/withdraw/account-choose/index"})},requestSupportWxWallet(){return new Promise((a,t)=>{n.carmen({api:"youzan.salesman.wap.withdraw.wallet/1.0.0/valid",success:t=>{this.setYZData({supportWxWallet:t.success}),a()},fail:a=>{wx.showToast({title:a.message||a.msg||"获取微信钱包接口失败",icon:"none"}),t(a)}})})},handleZanActionsheetCancel(){this.setYZData({"actionsheet.show":!1})},handleZanActionsheetClick(){wx.navigateTo({url:"/packages/groupbuying/my-profit/withdraw/account-set/index"})},requestAvaliable(){wx.showToast({title:"加载中",icon:"loading"}),Object(o.a)().then(a=>{wx.hideToast(),this.setYZData({moneyCanWithdraw:Object(s.a)(a.available).toYuan()})}).catch(a=>{wx.showToast({title:a.message||a.msg||"获取提现信息失败，请重试",icon:"none"})})}},d=Object.assign({},h);Object(r.b)(d)}})); 
 			}); 	require("packages/groupbuying/my-profit/withdraw/withdraw-assets/index.js");
 		__wxRoute = 'packages/groupbuying/my-profit/withdraw/withdraw-center/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/my-profit/withdraw/withdraw-center/index.js';	define("packages/groupbuying/my-profit/withdraw/withdraw-center/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("X5jT",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{X5jT:function(e,t,a){a.r(t);var i=a("Fcif"),r=a("xyw3"),s=a("qJXH"),o=a("dWkE"),c=a("cQBY"),d=getApp(),l={data:{profitSum:0},onShow(){this.requestAvaliable()},handleWithdrawListClick(){wx.navigateTo({url:"/packages/groupbuying/my-profit/withdraw/withdraw-record/index"})},handleWithdrawClick(){Object(o.a)("/wscassets/withdraw",{title:"提现",query:{kdtId:d.getKdtId()}})},handleWithdrawIncomeClick(){wx.navigateTo({url:"/packages/groupbuying/my-profit/withdraw/income-detail/index"})},requestAvaliable(){wx.showToast({title:"加载中",icon:"loading"}),Object(c.a)().then(e=>{wx.hideToast(),this.setYZData({profitSum:Object(r.a)(e.available).toYuan()})}).catch(e=>{wx.showToast({title:e.message||e.msg||"获取提现信息失败，请重试",icon:"none"})})}},n=Object(i.a)({},l);Object(s.b)(n)}})); 
 			}); 	require("packages/groupbuying/my-profit/withdraw/withdraw-center/index.js");
 		__wxRoute = 'packages/groupbuying/my-profit/withdraw/withdraw-record/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/my-profit/withdraw/withdraw-record/index.js';	define("packages/groupbuying/my-profit/withdraw/withdraw-record/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("bGFH",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{bGFH:function(t,a,e){e.r(a);var s=e("qJXH"),i=e("xyw3"),r=getApp(),w={data:{withdrawList:[],page:0},onLoad(){this.requestWithdrawList()},handleWithdrawItemClick(t){var a=t.currentTarget.dataset.index,e=t.currentTarget.dataset.type,s=t.currentTarget.dataset.waterNo,r=this.data.withdrawList;this.data.withdrawList[a].detail?(r[a].show=!r[a].show,this.setYZData({withdrawList:r})):this.requestWithdrawDetail(e,s).then(t=>{t.withdrawAmount=Object(i.a)(t.withdrawAmount).toYuan(),r[a].detail=t,r[a].show=!r[a].show,this.setYZData({withdrawList:r})}).catch(()=>{wx.showToast({title:"加载详情数据失败，请重试",icon:"none"})})},requestWithdrawList(){wx.showToast({title:"加载中",icon:"loading"});var t=this.data.page+1;this.data.nomore||r.carmen({api:"youzan.salesman.wap.withdraw/1.0.0/search",query:{pageSize:15,pageNo:t},success:a=>{if(a){0===a.length&&0!==this.data.page&&(this.setYZData({nomore:!0}),wx.showToast({title:"没有更多了",icon:"none"}));var e=this.data.withdrawList;a.forEach(t=>{t.withdrawMoney=Object(i.a)(t.withdrawMoney).toYuan()}),e=e.concat(a),this.setYZData({withdrawList:e,page:t})}},fail:t=>{wx.showToast({title:t.message||t.msg||"获取提现记录列表失败，请重试",icon:"none"})}})},requestWithdrawDetail:(t,a)=>new Promise((e,s)=>{r.carmen({api:"youzan.salesman.wap.withdraw/1.0.0/get",query:{waterNo:a,dataType:t},success:t=>{e(t)},fail:t=>{s(t)}})}),onReachBottom(){this.requestWithdrawList()}},h=Object.assign({},w);Object(s.b)(h)}})); 
 			}); 	require("packages/groupbuying/my-profit/withdraw/withdraw-record/index.js");
 		__wxRoute = 'packages/groupbuying/header-recruit/home/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/header-recruit/home/index.js';	define("packages/groupbuying/header-recruit/home/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("MZYe",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{MZYe:function(e,t,a){a.r(t);var i=a("qJXH"),r=a("taYb"),o=a("hHpg"),s=a("P12J"),n=a("lOyf"),g=getApp(),c=["HeaderState","Copywritting"];Object(i.b)({data:{content:"",margin:0,backgroundColor:"#f8f8f8",isJoined:!1,showAccount:!1,height:56,bottom:8},onLoad(e){var{kdtId:t,guestKdtId:a}=e;t!==a&&""!==a.trim()&&g.updateKdtId(a,!1,{mark:"907"}),c.forEach(e=>{this["init"+e]()}),this.setYZData({isBindYouzan:!!g.getBuyerId()}),Object(n.a)()&&this.setYZData({height:90,bottom:42})},initHeaderState(){o.a.loading(),Promise.all([Object(s.f)(),Object(s.a)()]).then(e=>{var[t,a]=e;o.a.clear(),t=r.a.toCamelCase(t);var{checkCode:i,reason:s}=a;(t.id||t.value)&&1!==t.reviewState||0===i?!t||1!==t.fireState||0!==t.reviewState&&1!==t.reviewState||(this.setYZData({isJoined:!0}),this.goResultPage()):this.goChainPage(s)}).catch(e=>{Object(o.a)(e.msg)})},initCopywritting(){o.a.loading(),Object(s.d)().then(e=>{o.a.clear();var{content:t,margin:a,backgroundColor:i}=r.a.toCamelCase(e);this.setYZData({content:t,margin:a,backgroundColor:i}),wx.setNavigationBarTitle({title:e.title})}).catch(e=>{Object(o.a)(e.msg)})},onTap(){Boolean(g.getBuyerId())?this.data.isJoined?this.goResultPage():this.goMsgPage():this.setYZData({showAccount:!0})},goMsgPage(){wx.navigateTo({url:"/packages/groupbuying/header-recruit/message/index"})},goResultPage(){wx.navigateTo({url:"/packages/groupbuying/header-recruit/result/index"})},goChainPage(e){wx.redirectTo({url:"/packages/groupbuying/header-recruit/chain/index?reason="+e})},onZanAccountBinded(){wx.redirectTo({url:"/packages/groupbuying/header-recruit/home/index"})},loginSuccess(){c.forEach(e=>{this["init"+e]()}),this.setYZData({isBindYouzan:!!g.getBuyerId(),showAccount:!1})},closeAccountLogin(){this.setYZData({showAccount:!1})}})}})); 
 			}); 	require("packages/groupbuying/header-recruit/home/index.js");
 		__wxRoute = 'packages/groupbuying/header-recruit/message/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/header-recruit/message/index.js';	define("packages/groupbuying/header-recruit/message/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Bj0C",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{Bj0C:function(e,t,a){a.r(t);var s=a("Fcif"),i=a("qJXH"),n=a("taYb"),o=a("hHpg"),c=a("bsB/"),r=a("r9xC"),l=a("P12J");Object(i.b)({data:{title:"团长信息(用于商品配送、\b管理等，请填写真实信息)",proxyName:"",region:[],province:"",city:"",county:"",community:"",areaCode:"",fetchAddress:"",lon:0,lat:0,joinFee:0,isEdit:!1,loadAddress:!1,showArea:!1,areaList:{},isShowBtn:!1},onLoad(e){var{edit:t}=e;1==+t&&this.setYZData({isEdit:!0}),this.getDefaultAddress(),this.getSetting(),this.fetchRegion(),this.initBtn()},initBtn(){var{proxyName:e="",community:t="",fetchAddress:a="",lon:s,lat:i,region:n}=this.data;e.trim()&&a.trim()&&t&&s&&i&&n?this.setYZData({isShowBtn:!0}):this.setYZData({isShowBtn:!1})},fetchRegion(){Object(l.c)().then(e=>{this.setYZData({areaList:e})})},onAreaConfirm(){this.setYZData({showArea:!1}),this.assignAreaValues()},assignAreaValues(){var e=this.selectComponent("#area");if(e){var t=e.getDetail(),{code:a,province:s,city:i,county:n}=t,o=s+","+i+","+n;this.setYZData({areaCode:a,province:s,city:i,county:n,region:o})}this.initBtn()},showRegionSelect(){this.setYZData({showArea:!0})},hideRegionSelect(){this.setYZData({showArea:!1}),this.initBtn()},getDefaultAddress(){o.a.loading(),Object(l.e)().then(e=>{o.a.clear(),e.province&&this.initAddress(n.a.toCamelCase(e))}).catch(e=>{Object(o.a)(e.msg)})},getSetting(){Object(l.g)().then(e=>{var{joinFee:t}=e;t>0&&this.setYZData({joinFee:t})}).catch(e=>{Object(o.a)(e.msg)})},initAddress(e){var t=""!==e.lon||""!==e.lat,a=e=>t?e:"";this.setYZData(Object(s.a)({},Object(r.a)(e.lon,e.lat),{proxyName:e.proxyName,community:a(e.community),areaCode:e.areaCode,fetchAddress:a(e.addressDetail),region:a([e.province,e.city,e.county]),province:e.province,city:e.city,county:e.county,loadAddress:!0}))},onProxyNameChange(e){this.setYZData({proxyName:e.detail}),this.initBtn()},onCommunityChange(e){this.setYZData({community:e.detail})},onFetchAddressChange(e){this.setYZData({fetchAddress:e.detail}),this.initBtn()},onCommunityTap(){wx.chooseLocation({success:e=>{var{name:t,latitude:a,longitude:s}=e;this.setYZData({lon:s,lat:a,community:t}),this.initBtn()},fail(){Object(o.a)("位置信息获取失败")}})},validate(){var{proxyName:e="",community:t="",fetchAddress:a="",lon:s,lat:i}=this.data;return null==e||""===e.trim()?(Object(o.a)("请填写团长名称"),!1):e.length>15?(Object(o.a)("团长名称不能超过15个字"),!1):t&&i&&s?null==a||""===a.trim()?(Object(o.a)("请填写提货地址"),!1):!(a.length>200)||(Object(o.a)("收货地址不能超过200个字"),!1):(Object(o.a)("需要从地图上选择小区"),!1)},subscribeMessage(){Object(c.c)({scene:"groupbuyHeaderApply",successCallBack:()=>{Object(o.a)("订阅成功")}})},submit(){if(!this.isShowBtn&&this.validate()){var e=Object(s.a)({},Object(r.m)(this.data.lon,this.data.lat),{name:this.data.proxyName,community:this.data.community,province:this.data.province,city:this.data.city,county:this.data.county,areaCode:this.data.areaCode,fetchAddress:this.data.fetchAddress});if(this.data.isEdit)return o.a.loading(),e.addressDetail=e.fetchAddress,delete e.fetchAddress,void Object(l.j)(e).then(e=>{e?wx.navigateBack({delta:1}):Object(o.a)("团长信息更新失败")}).catch(e=>{Object(o.a)(e.msg)});this.subscribeMessage(),Object(l.i)(e).then(()=>{o.a.clear();var{joinFee:e}=this.data;wx.navigateTo({url:e>0?"/packages/groupbuying/header-recruit/join-fee/index":"/packages/groupbuying/header-recruit/result/index"})}).catch(e=>{100008!==e.code?Object(o.a)(e.msg):wx.navigateTo({url:"/packages/groupbuying/header-recruit/join-fee/index"})})}}})},"bsB/":function(e,t,a){a.d(t,"c",function(){return r}),a.d(t,"a",function(){return l}),a.d(t,"b",function(){return u});var s=a("hHpg"),i=a("KDJo"),n=a("eCH0"),o=getApp(),c=function(e){return o.request({path:"/wscump/common/get-template.json",query:{scene:e}})};function r(e){var{scene:t="",pageId:a=null,needAlwaysToast:r=!1,successCallBack:l=null,rejectCallBack:u=null,failCallBack:d=null,showCallBack:h=null,closeCallBack:p=null,logParam:m={}}=e,b=Object.keys(m).length>0;r&&wx.showLoading(),Promise.all([o.request({path:"/wscdeco/im/common/is-shop-not-in-black-list.json"}),o.getShopInfo()]).then(e=>{var[{value:s},{shopMetaInfo:o={}}]=e;return Object(i.c)(o)&&s&&null!==a?Promise.all([c(t),Object(n.c)(a)]).then(e=>{var[{templateIdList:t=[]},{templateList:a=[]}]=e;return[...t.map(e=>({templateId:e})),...a]}):c(t).then(e=>{var{templateIdList:t}=e;return t.map(e=>({templateId:e}))})}).then(e=>{wx.hideLoading(),e.length>0?Object(n.d)({templates:e,onSuccess:a=>{var i,n=!1;for(var c in a)if("errMsg"!==c&&"reject"===a[c]){n=!0;break}n&&u&&u();var r,{acceptTemplateIdList:h=[]}=function(e){void 0===e&&(e={});var t=[];try{for(var a in e)"errMsg"!==a&&"accept"===e[a]&&t.push(a)}catch(e){}return{acceptTemplateIdList:t}}(a);if(h&&h.length)return b&&(null==(r=o.logger)||r.log({et:"click",ei:"allow_msg_subscribe",en:"允许订阅小程序消息",params:m})),function(e){var{scene:t="",templateIdList:a=[]}=e;return o.request({path:"/wscump/common/subscription-callback.json",query:{scene:t,templateIdList:JSON.stringify(a)}})}({scene:t,templateIdList:h}).then(function(e){var{value:t=!1}=void 0===e?{}:e;t?l&&l(h):Object(s.a)("授权失败")}).catch(()=>{Object(s.a)("授权失败")});wx.getSetting({withSubscriptions:!0}).then(t=>{var{mainSwitch:a,itemSettings:s}=t.subscriptionsSetting,i=e.every(e=>"reject"===(null==s?void 0:s[e.templateId]));!a||i?null==d||d():null==p||p()}).catch(()=>{null==p||p()}),b&&(null==(i=o.logger)||i.log({et:"click",ei:"refuse_msg_subscribe",en:"拒绝订阅小程序消息",params:m}))},onFail:()=>{d&&d()},onShowTips:()=>{var e;r&&Object(s.a)({duration:3e3,position:"top",message:"勾选“总是保持以上选择”后，点击“允许”，即可长期获取签到提醒。"}),b&&(null==(e=o.logger)||e.log({et:"click",ei:"msg_subscribe_view",en:"小程序订阅消息弹窗曝光",params:m})),h&&h()},onCloseTips:()=>{p&&p()}}):p&&p()}).catch(e=>{e.msg&&wx.showToast({title:e.msg,icon:"none"})})}function l(e){var{scene:t=""}=e;return new Promise(e=>{o.request({path:"/wscump/common/is-auth-for-push.json",query:{scene:t}}).then(t=>{t&&e(t.value)}).catch(e=>{e&&wx.showToast({title:e,icon:"none"})})})}function u(){return new Promise(e=>{o.request({path:"/wscump/common/is-subscription-msg-available.json"}).then(t=>{t&&e(t.value)}).catch(e=>{e&&wx.showToast({title:e,icon:"none"})})})}},eCH0:function(e,t,a){a.d(t,"a",function(){return s}),a.d(t,"c",function(){return n}),a.d(t,"b",function(){return o}),a.d(t,"d",function(){return c}),a.d(t,"e",function(){return h});var s={SIGN:"RLQD_NEW",COUPON:"coupon_notice_scene"},i=a("jA1y");function n(e){return Object(i.c)({path:"/v3/message/wechat-push/query-wechat-subscribe-result.json",method:"POST",withCredentials:!0,data:{pageId:e}})}function o(e){return Object(i.c)({path:"/v3/message/wechat-push/template.json",method:"GET",withCredentials:!0,data:{scene:e}})}function c(e){var t,a,s;void 0===e&&(e={});var n=null==(t=e.templates)||null==(a=t.map(e=>"string"==typeof e?{templateId:e}:e))?void 0:a.filter(e=>null==e?void 0:e.templateId),o=n.map(e=>e.templateId).slice(0,3);if(!wx.canIUse("requestSubscribeMessage"))return null==e.onFail||e.onFail({errCode:"UNSUPPORTED",errMsg:"当前小程序基础库不支持订阅"}),void(null==e.onComplete||e.onComplete());if(!Array.isArray(o)||!o.length)return null==e.onFail||e.onFail({errCode:"NO_TEMPLATE",errMsg:"templates列表为空"}),void(null==e.onComplete||e.onComplete());var c=setTimeout(()=>{null==e.onShowTips||e.onShowTips()},800),r=getApp();null==(s=r.logger)||s.log({et:"view",ei:"show_subscribe",en:"唤起授权",params:{component:"subscribe_push"}});var{subscribePos:l,subscribeSource:u,deliveryWay:d}=e.onSelfLog||{};wx.requestSubscribeMessage({tmplIds:o,success:t=>{var a,s,c=o.some(e=>"accept"===t[e]);if(c){e.noToast||wx.showToast({title:"订阅通知成功",icon:"success"});var h,p=n.filter(e=>"accept"===t[null==e?void 0:e.templateId]&&(null==e?void 0:e.subscribeTemplateId));if(p.length)a=p,Object(i.c)({path:"/v3/message/wechat-push/subscribe-callback.json",method:"POST",withCredentials:!0,data:{templateList:a}}),null==(h=r.logger)||h.log({et:"click",ei:"click_subscribe",en:"点击订阅",params:{component:"subscribe_push"}})}l&&(null==(s=r.logger)||s.log({et:"click",ei:c?"accept_msg_subscribe":"reject_msg_subscribe",en:c?"接受授权订阅小程序消息":"拒绝授权订阅小程序消息",params:{subscribe_pos:l,subscribe_source:u,delivery_way:d}}));null==e.onSuccess||e.onSuccess(t)},fail:t=>{var a,s="订阅微信通知失败 "+(t.errCode||"");t.errMsg&&t.errMsg.indexOf("switched off")>-1?s="请在小程序设置中允许订阅消息":20001===(null==t?void 0:t.errCode)&&(a=o,Object(i.c)({path:"/v3/message/wechat-push/callback-remove-unused-template.json",method:"POST",withCredentials:!0,data:{wechatTemplateIdList:a}})),e.noToast||wx.showToast({title:s,icon:"none"}),null==e.onFail||e.onFail(t)},complete:()=>{c&&clearTimeout(c),null==e.onCloseTips||e.onCloseTips(),null==e.onComplete||e.onComplete()}})}var r=a("KDJo"),l=a("2xJD"),u=a("YehF"),d=getApp();function h(e){var t,{pageId:a,scene:s,subscribePage:n,subscribeType:o,authorizationType:h,windowType:p,options:m,supportRetail:b=!0,noToast:g=!0}=e,{next:v}=m||{},j=d.globalData.hasSubscribedByApp||0;j&&j>=3?v():Object(i.c)({path:"/wscdeco/shop/get-shop-meta-info-by-kdtId.json",data:t}).then(e=>{var t=Object(r.e)(e)&&!Object(l.c)(e),w=b&&(Object(u.f)(e)||Object(u.h)(e)||Object(u.b)(e));if(t||w){if(a||(t&&(a=3),w&&(a=5)),a&&s)return Object(i.c)({path:"/wscdeco/im/common/is-subscription-in-white-list.json",data:{}}).then(e=>{if(!!e.value)return function(e){return void 0===e&&(e={}),Object(i.c)({path:"/wscdeco/im/common/get-template.json",data:e})}({pageId:a,scene:s,windowType:p,authorizationType:h}).catch(e=>[]).then(e=>{if(Array.isArray(e)&&e.length)return new Promise((t,s)=>{var{onSuccess:r,onFail:l,onComplete:u,onShowTips:b,onCloseTips:v}=m;c({pageId:a,templates:e,noToast:g,onSuccess:e=>{var a,s;(r&&r(),!0===Object.values(e).some(e=>"accept"===e))?((e=>{Object(i.c)({path:"/wscdeco/im/common/add-authorize-log.json",data:e,method:"post"})})({authorizationType:h}),null==(a=d.logger)||a.log({et:"click",ei:"allow_msg_subscribe",en:"允许订阅小程序消息",params:{subscribe_page:n,subscribe_type:o}}),t()):null==(s=d.logger)||s.log({et:"click",ei:"refuse_msg_subscribe",en:"拒绝订阅小程序消息",params:{subscribe_page:n,subscribe_type:o}})},onFail:e=>{l&&l(),s(e)},onComplete:()=>{u&&u()},onShowTips:()=>{var e,t;b&&b(),t=j+1,d.globalData.hasSubscribedByApp=t,(e=>{Object(i.c)({path:"/wscdeco/im/common/add-user-behavior.json",data:e,method:"post"})})({windowType:p}),null==(e=d.logger)||e.log({et:"click",ei:"msg_subscribe_view",en:"小程序订阅消息弹窗曝光",params:{subscribe_page:n,subscribe_type:o}})},onCloseTips:()=>{v&&v()}})});v()});v()});v()}else v()})}}})); 
 			}); 	require("packages/groupbuying/header-recruit/message/index.js");
 		__wxRoute = 'packages/groupbuying/header-recruit/join-fee/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/header-recruit/join-fee/index.js';	define("packages/groupbuying/header-recruit/join-fee/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("LXpS",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{LXpS:function(e,a,r){r.r(a);var t=r("qJXH"),i=r("hHpg"),s=r("xyw3"),c=r("P12J"),n=getApp();Object(t.b)({data:{feeName:"",joinFee:"",loading:!0,$cashier:{actions:[],show:!1,componentId:"cashier"},payParams:{},orderNo:""},onLoad(){i.a.loading(),Object(c.g)().then(e=>{i.a.clear();var{feeName:a,joinFee:r}=e;r=Object(s.a)(r).toYuan(),this.setYZData({feeName:a,joinFee:r,loading:!1})}).catch(e=>{Object(i.a)(e.msg)})},payJoinFee(){Object(c.h)().then(e=>{if(this.setYZData({payParams:e}),this.payService){var{orderNo:a,cashierPayResult:r}=this.data.payParams,{cashierSalt:t,cashierSign:i,partnerId:s,prepayId:c,bizExt:o}=r,d={};try{d=JSON.parse(o||"{}")}catch(e){}finally{d.appId=n.getAppId()}this.payService.startPay({orderNo:a,cashierSalt:t,cashierSign:i,partnerId:s,prepayId:c,tradeBizExt:d})}}).catch(e=>{Object(i.a)(e.msg)})},cashierCancelOrFail(){this.setYZData({loading:!1})},redirectToSuccess(){wx.redirectTo({url:"/packages/groupbuying/header-recruit/result/index"})},async initPay(e){var{detail:a}=e,{default:t}=await r.e("packages/async-main/chunk").then(r.bind(null,"qQV4"));this.payService=new t({toast:wx.showToast,clear:wx.hideToast,request:n.request,biz:"group_leader_join_fee",quickMode:!0});var i=await r.e("packages/async-main/chunk").then(r.t.bind(null,"sbP3",7));this.payService.init(a,i)},onCashierNavi(e){var{detail:a}=e;wx.navigateTo({url:"/pages/common/webview-page/index?src="+a.url+"&title="+a.title})}})}})); 
 			}); 	require("packages/groupbuying/header-recruit/join-fee/index.js");
 		__wxRoute = 'packages/groupbuying/header-recruit/result/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/header-recruit/result/index.js';	define("packages/groupbuying/header-recruit/result/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("4xGu",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"4xGu":function(e,t,a){a.r(t);var r=a("qJXH"),i=a("taYb"),o=a("hHpg"),n=a("P12J"),s=["HeaderState","ContactMobile"];Object(r.b)({data:{isJoined:!1,tel:""},onLoad(){s.forEach(e=>{this["init"+e]()})},initContactMobile(){Object(n.b)().then(e=>{if(e.phoneNumber){var t=e.areaCode+e.phoneNumber;this.setYZData({tel:t})}})},initHeaderState(){o.a.loading(),Object(n.f)().then(e=>{o.a.clear(),wx.stopPullDownRefresh();var t=i.a.toCamelCase(e);if(0===t.fireState)return wx.redirectTo({url:"/packages/groupbuying/header-recruit/home/index"});this.setYZData({isJoined:0===t.reviewState})}).catch(e=>{Object(o.a)(e.msg)})},callPhone(){wx.makePhoneCall({phoneNumber:this.data.tel})},goHeaderHome(){wx.navigateTo({url:"/packages/groupbuying/activity/list/index"})},onPullDownRefresh(){s.forEach(e=>{this["init"+e]()})}})}})); 
 			}); 	require("packages/groupbuying/header-recruit/result/index.js");
 		__wxRoute = 'packages/groupbuying/header-recruit/chain/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/header-recruit/chain/index.js';	define("packages/groupbuying/header-recruit/chain/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("OdrO",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{OdrO:function(r,e,s){s.r(e);var a=s("qJXH");Object(a.b)({data:{reason:""},onLoad(r){var{reason:e}=r;this.setYZData({reason:e})}})}})); 
 			}); 	require("packages/groupbuying/header-recruit/chain/index.js");
 		__wxRoute = 'packages/groupbuying/activity/list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/activity/list/index.js';	define("packages/groupbuying/activity/list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("jkLB",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{jkLB:function(t,e,a){a.r(e);var i=a("qJXH"),s=a("v6dD"),r=a("hHpg"),n=a("Yt9W"),u=a("7N3Y"),c=a("r9xC"),d=getApp(),h=0;Object(i.b)({logConfig:{isAsync:!0},data:{tabs:[{name:"全部",state:null},{name:"进行中",state:1},{name:"未开始",state:0},{name:"已结束",state:2}],list:[],loading:!1,finished:!1,active:0,page:1,pageSize:20,lock:!1,shareVisible:!1,alias:"",activityId:0,headerBuyerId:0,shareConfig:{title:"福利团购",imageUrl:"https://img01.yzcdn.cn/image/share.png",path:""},isOut:!1},onShareAppMessage(){return this.data.shareConfig},onLoad(){Object(c.e)().then(()=>{var t=d.getBuyerId(),{screenWidth:e}=wx.getSystemInfoSync();this.setYZData({headerBuyerId:t,isSmallScreen:e<375,"shareConfig.path":"packages/groupbuying/buyer-trade/buying/index?headerBuyerId="+t}),this.getActivityList()}).catch(()=>{this.setYZData({isOut:!0})}),Object(n.d)("packages/groupbuying/activity/list/index","",{act_type:10002,agent_id:d.getBuyerId()},"cgrouponlist")},onShareClick(t){var{alias:e,activityId:a,shareConfig:i}=t.detail;this.setYZData({shareVisible:!0,alias:e,activityId:a,shareConfig:i},()=>{this.onShareAppMessage()})},onShareClose(){this.setYZData({shareVisible:!1})},getActivityList(){if(!this.data.lock){var{page:t,pageSize:e,active:a,tabs:i}=this.data,n=++h;this.setYZData({lock:!0,loading:!0},()=>{var c={page:t,pageSize:e,withUmpActivityInfo:!0},d=i[a].state;null!==d&&(c.state=d),Object(u.a)(c).then(t=>{var{list:a}=t;n===h&&(a.length<e&&this.setYZData({finished:!0}),a=function(t){return t.forEach(t=>{t.startTime=Object(s.b)(t.startTime,"MM-DD HH:mm"),t.endTime=Object(s.b)(t.endTime,"MM-DD HH:mm"),t.covers=t.items.slice(0,3).map(t=>t&&t.picture&&t.picture[0]?t.picture[0].url:null).filter(t=>!!t),t.lowest=function(t){var{lowestCustomerNum:e,lowestOrderNum:a,lowestSalesNum:i,lowestMemberNum:s,paidOrderNum:r,paidSalesNum:n,paidCustomerNum:u}=t;return s||a?{unit:"单",num:s||a,paidNum:r}:e?{unit:"人",num:e,paidNum:u}:i?{unit:"件",num:i,paidNum:n}:{unit:"单",num:0,paidNum:r}}(t)}),t}(a),this.setYZData({list:this.data.list.concat(a),page:this.data.page+1,loading:!1,lock:!1}))}).catch(t=>{Object(r.a)(t.msg||t)})})}},onListLoad(){1===this.data.page||this.data.finished||this.getActivityList()},onTabChange(t){this.setYZData({page:1,active:t.detail.index,list:[],lock:!1,finished:!1},()=>{this.getActivityList()})}})}})); 
 			}); 	require("packages/groupbuying/activity/list/index.js");
 		__wxRoute = 'packages/groupbuying/activity/detail/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/activity/detail/index.js';	define("packages/groupbuying/activity/detail/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("UYrq",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{NERQ:function(t,e,a){var i=[],s={show:!1,title:"",width:null,theme:"default",message:"",zIndex:100,overlay:!0,selector:"#van-dialog",className:"",asyncClose:!1,beforeClose:null,transition:"scale",customStyle:"",messageAlign:"",overlayStyle:"",confirmButtonText:"确认",cancelButtonText:"取消",showConfirmButton:!0,showCancelButton:!1,closeOnClickOverlay:!1,confirmButtonOpenType:""},r=Object.assign({},s);var o=t=>(t=Object.assign(Object.assign({},r),t),new Promise((e,a)=>{var s,r=(("function"==typeof t.context?t.context():t.context)||(s=getCurrentPages())[s.length-1]).selectComponent(t.selector);delete t.context,delete t.selector,r&&(r.setData(Object.assign({callback:(t,i)=>{"confirm"===t?e(i):a(i)}},t)),wx.nextTick(()=>{r.setData({show:!0})}),i.push(r))}));o.alert=t=>o(t),o.confirm=t=>o(Object.assign({showCancelButton:!0},t)),o.close=()=>{i.forEach(t=>{t.close()}),i=[]},o.stopLoading=()=>{i.forEach(t=>{t.stopLoading()})},o.currentOptions=r,o.defaultOptions=s,o.setDefaultOptions=t=>{r=Object.assign(Object.assign({},r),t),o.currentOptions=r},o.resetDefaultOptions=()=>{r=Object.assign({},s),o.currentOptions=r},o.resetDefaultOptions(),e.a=o},Om1d:function(t,e,a){var i=a("B9LC");e.a=i.a},UYrq:function(t,e,a){a.r(e);var i=a("qJXH"),s=a("taYb"),r=a("Om1d"),o=a("NERQ"),c=a("hHpg"),n=a("dWkE"),d=a("Yt9W"),g=a("lOyf"),l=a("7N3Y"),h=getApp(),u=["0⃣️","1⃣️","2⃣️","3⃣️","4⃣️","5⃣️","6⃣️","7⃣️","8⃣️","9⃣️"];Object(i.b)({logConfig:{isAsync:!0},data:{activityGoodsList:[],limitDiscountGoodsList:[],state:0,countdownTime:0,noticeText:"",btnText:"",activityInfo:{},copyLoongText:"",actName:"",canvasHeight:0,orderListImg:[],orderList:[],activityMsg:"",active:-1,height:56},onLoad(t){var{kdtId:e,guestKdtId:a}=t;e!==a&&""!==a.trim()&&h.updateKdtId(a,!1,{mark:"904"}),Object(g.a)()&&this.setYZData({height:90}),this.setYZData({activityInfo:t}),this.getHeaderState(),this.getActivityDetail(t).then(()=>{this.getDeliveryMemu()}),Object(d.d)("packages/groupbuying/activity/detail/index",this.data.activityInfo.activityId,{act_type:10002,act_id:this.data.activityInfo.activityId,agent_id:h.getBuyerId()},"cgroupondt")},getHeaderState(){Object(l.e)().then(t=>{var e=s.a.toCamelCase(t);(void 0===e.fireState||e&&(0===e.fireState||0!==e.reviewState))&&this.goRecruitPage()}).catch(t=>{if(1e4===t.code)return this.goRecruitPage();Object(c.a)(t.msg)})},onClickAction(){o.a.alert({title:"团购活动说明",message:this.data.activityMsg,confirmButtonText:"我知道了"})},getActivityDetail(t){return Object(l.f)({groupBuyActivityId:this.data.activityInfo.activityId,withProfit:!0}).then(t=>{var e=[];t.forEach(t=>{e=e.concat(t.goodsList)}),this.setYZData({limitDiscountGoodsList:e})}).catch(t=>{}),Object(l.g)(t).then(t=>{wx.stopPullDownRefresh();var e,a=s.a.toCamelCase(t);this.responseData=a,0===a.activityDetail.state?e=a.activityDetail.startTime:1===a.activityDetail.state?(this.setYZData({showStepper:!0}),e=a.activityDetail.endTime):e=0,this.setYZData({countdownTime:e,activityDetail:a.activityDetail,activityGoodsList:a.items,activityMsg:a.activityDetail.notice,state:a.activityDetail.state,actName:a.activityDetail.name,btnText:2===a.activityDetail.state?"生成提货确认单":"推广到群聊"}),this.initNoticeText(),this.checkArea()}).catch(t=>{if(1e4===t.code)return this.goRecruitPage();Object(c.a)(t.msg)})},checkArea(){var{activityDetail:{validArea:t=[]},groupHeaderDetail:{addressCode:e}}=this.responseData;return!(0===t.length||e&&t.indexOf(e)>-1)&&(o.a.alert({message:"不在指定团长范围内，请联系商家。",confirmButtonText:"返回首页"}).then(()=>{wx.redirectTo({url:"/packages/groupbuying/activity/list/index"})}),!0)},initNoticeText(){var t;switch(this.data.state){case 0:t="距离本次团购活动开始还有";break;case 1:t="距离本次团购活动结束还有";break;case 2:t="本次活动已结束";break;default:t="距离本次团购活动结束还有";}if(2!==this.data.state){var e=new Date().getTime(),a=this.data.countdownTime-e;new r.a(a,{onChange:e=>{var a;a=e.day>0?" "+e.day+" 天 "+e.hour+" 时 "+e.minute+" 分 "+e.second+" 秒":" "+e.hour+" 时 "+e.minute+" 分 "+e.second+" 秒",this.setYZData({noticeText:t+a})},onEnd:()=>{0!==this.data.state?this.setYZData({state:2}):wx.startPullDownRefresh()}})}else this.setYZData({noticeText:t})},getDeliveryMemu(){var t={activityId:this.data.activityInfo.activityId};Object(l.d)(t).then(t=>{var e=s.a.toCamelCase(t),a=[{index:"提货序号",name:"昵称",mobile:"手机号",goodsInfo:"商品"},...e.map((t,e)=>{var a=t.goodsInfo.map(t=>{var e=JSON.parse(t.sku);if(e.length>0){var a=e.map(t=>t.v).join("/");return t.title+"("+a+")*"+t.num}return t.title+"*"+t.num}).join(" ");return{index:e+1,name:t.customerNickname||"匿名",mobile:t.customerMobile,goodsInfo:a}})];this.setYZData({copyLoongText:this.parseMemu(e,!0),orderList:a})}).catch(t=>{Object(c.a)(t.msg)})},parseMemu(t,e){var a=t.map((t,a)=>{var i,s=t.customerNickname?t.customerNickname:t.customerMobile,r=t.customerMobile,o=t.orderState;i=3===o?"未付":5===o||100===o?"已付":"已关闭";var c,n=t.goodsInfo.map(t=>{var e=JSON.parse(t.sku);if(e.length>0){var a=e.map(t=>t.v).join("/");return t.title+"("+a+")*"+t.num}return t.title+"*"+t.num}).join(" ");if(e){var d,g=a+1;if(g<100){if(g<10)d=u[0]+" "+u[0]+" "+u[g];else{var l=g%10,h=Math.floor(g/10%10);d=u[0]+" "+u[h]+" "+u[l]}}else{var v=g%10,m=Math.floor(g/10%10),y=Math.floor(g/100%10);d=u[y]+" "+u[m]+" "+u[v]}c=d+" "+s+" "+i+" "+n}else c=a+1+". "+s+" "+r+" "+i+" "+n;return c}).join("\n");return a?e?this.data.actName+"\n"+a:a:""},spreadOrGenerateOrder(){this.checkArea()||(2===this.data.state?(this.generateOrder(),h.logger&&h.logger.log({et:"click",ei:"confirm_checklist",en:"提货确认单",params:{agent_id:h.getBuyerId(),act_type:10002,act_id:this.data.activityInfo.activityId},si:h.getKdtId()})):(this.onShareAppMessage(),h.logger&&h.logger.log({et:"click",ei:"promote_cgroupon",en:"推广到群聊",params:{agent_id:h.getBuyerId(),act_type:10002,act_id:this.data.activityInfo.activityId},si:h.getKdtId()})))},generateOrder(){var{orderListImg:t}=this.data;1===this.data.orderList.length?Object(c.a)("尚未有订单，请稍后再试"):t.length>0?this.openImagePreview():(c.a.loading(),Object(l.c)({activityId:this.data.activityInfo.activityId}).then(t=>{setTimeout(()=>{var e;(e=t,new Promise((t,a)=>{var i=5,s=()=>{setTimeout(()=>{Object(l.b)({keys:e}).then(e=>{if(e.img)t(e);else{if(!(i>0&&"pending"===e.type))throw new Error("社区团购提货单生成失败，请重试");i--,s()}}).catch(t=>{a(t)})},1e3)};s()})).then(t=>{var{img:e}=t;this.setYZData({orderListImg:e},()=>{this.openImagePreview()}),c.a.clear()})},1e3)}))},openImagePreview(){var{orderListImg:t}=this.data;wx.previewImage({urls:t})},generateLoong(){this.data.copyLoongText?(wx.setClipboardData({data:this.data.copyLoongText}),h.logger&&h.logger.log({et:"click",ei:"puzzle_cgroupon",en:"生成接龙",params:{agent_id:h.getBuyerId(),act_type:10002,act_id:this.data.activityInfo.activityId},si:h.getKdtId()})):Object(c.a)("尚未有订单，请稍后再试")},getStatistics(){Object(n.a)("/wscump/groupbuying/statistics/activity",{title:"数据详情",query:{kdtId:h.getKdtId(),id:this.data.activityInfo.activityId}})},sendNotice(){2===this.data.state?1!==this.data.orderList.length?Object(l.i)({activityId:this.data.activityInfo.activityId}).then(t=>{t?o.a.alert({message:"已通知买家取货，买家将收到到货通知",messageAlign:"center"}):Object(c.a)("发送失败")}).catch(t=>{Object(c.a)(t.msg)}):Object(c.a)("暂无订单"):o.a.alert({message:"活动结束之后才可以发送到货通知",messageAlign:"center"})},onShareAppMessage(){var t=this.data.actName,e="packages/groupbuying/buyer-trade/buying/index?headerBuyerId="+h.getBuyerId()+"&alias="+this.data.activityInfo.alias+"&activityId="+this.data.activityInfo.activityId+"&is_share=1&forbidBack=1";return{imageUrl:this.getCoverImage(),title:t,path:e}},getCoverImage(){var{activityDetail:t={},activityGoodsList:e}=this.data,{imgUrl:a}=t,i=e[0].picture[0].url;return a||i||"https://img01.yzcdn.cn/image/share.png"},onSwitch(t){var{detail:e}=t,{goodsId:a,join:i,cb:s}=e,r={goodsId:a,join:i,activityId:this.data.activityInfo.activityId};c.a.loading(),Object(l.h)(r).then(()=>{c.a.clear(),s()}).catch(t=>{Object(c.a)(t.msg)})},onImgAction(t){var e=t.detail.map(t=>t.url);wx.previewImage({urls:e})},goRecruitPage(){wx.redirectTo({url:"/packages/groupbuying/header-recruit/home/index"})},onPullDownRefresh(){this.getHeaderState(),this.getActivityDetail(this.data.activityInfo).then(()=>{this.getDeliveryMemu()})},linkToActOrder(){var{activityId:t}=this.data.activityInfo,e="/packages/groupbuying/header-order/index?activityId="+t;wx.navigateTo({url:e})}})}})); 
 			}); 	require("packages/groupbuying/activity/detail/index.js");
 		__wxRoute = 'packages/groupbuying/header-order/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/header-order/index.js';	define("packages/groupbuying/header-order/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("9eQL",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"9eQL":function(t,e,a){a.r(e);var s=a("qJXH");Object(s.b)({data:{show:!1,loading:!0,state:0,listStyle:"height: calc(100vh - 153px)"},onLoad(t){var{activityId:e,state:a=0}=t;e?this.setYZData({listStyle:"height: calc(100vh - 148px)",state:+a,loading:!1}):this.setYZData({show:!0,loading:!1})}})}})); 
 			}); 	require("packages/groupbuying/header-order/index.js");
 		__wxRoute = 'packages/groupbuying/buyer-order/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/buyer-order/index.js';	define("packages/groupbuying/buyer-order/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("bdJA",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{bdJA:function(r,e,s){s.r(e);var u=s("qJXH");Object(u.b)({})}})); 
 			}); 	require("packages/groupbuying/buyer-order/index.js");
 		__wxRoute = 'packages/groupbuying/statistics/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/statistics/index.js';	define("packages/groupbuying/statistics/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("IDGq",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{IDGq:function(e,r,t){t.r(r);var i=t("qJXH"),a=t("dWkE"),s=getApp();Object(i.b)({data:{isSmallScreen:!1},onLoad(){var{screenWidth:e}=wx.getSystemInfoSync();e<375&&this.setYZData({isSmallScreen:!0})},onImageClick(){var e=s.getKdtId();Object(a.a)("/wsctrade/groupbuying/myprofit?kdt_id="+e+"#/profit",{title:"我的利润"})}})}})); 
 			}); 	require("packages/groupbuying/statistics/index.js");
 		__wxRoute = 'packages/groupbuying/location/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/groupbuying/location/index.js';	define("packages/groupbuying/location/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ARJk",Object.assign({},require("../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{ARJk:function(t,e,a){a.r(e);var o=a("Fcif"),s=a("qJXH"),i=a("hHpg"),r=a("taYb"),n=a("GFa9"),d=a("CDKl"),c=a("r9xC"),h=a("qHGj"),u=getApp();Object(s.b)({data:{lastHeaderBuyerId:"",hasLocation:!1,subdistrict:"",chooseLocation:{lat:0,lon:0,name:"",address:""},headerList:[],loading:!0,popupShow:!1,isHqStore:!0},onLoad(t){var{headerBuyerId:e=""}=t;this.setYZData({lastHeaderBuyerId:e}),this.getLocation(e),this.judgeHqStore()},judgeHqStore(){u.getShopInfo().then(t=>{var{shopMetaInfo:e={}}=t,a=Object(h.c)(e);this.setYZData({isHqStore:a})})},getLocation(t){t?Object(d.a)({headerBuyerId:t}).then(t=>{var e=r.a.toCamelCase(t);this.setYZData({chooseLocation:{lat:e.lat,lon:e.lon,name:e.subdistrict},hasLocation:!0}),0!==t.lon?Object(d.b)({kdtId:u.getKdtId(),count:200,radius:100,lon:e.lon,lat:e.lat}).then(t=>{var e=r.a.toCamelCase(t);this.setYZData({headerList:this.sortList(e),loading:!1})}):this.setYZData({hasLocation:!1,loading:!1})}).catch(t=>{Object(i.a)(t.msg)}):this.setYZData({loading:!1})},regetLocation(){this.getSetting()},getSetting(){var t=this;wx.getSetting({complete(e){e.authSetting&&e.authSetting["scope.userLocation"]?t.openLocation():wx.authorize({scope:"scope.userLocation",success(){t.openLocation()},fail(){t.setYZData({popupShow:!0})}})}})},openSetting(){var t=this;wx.openSetting({success(e){e.authSetting["scope.userLocation"]&&t.setYZData({popupShow:!1})}})},openLocation(){wx.chooseLocation({success:t=>{var e=Object(c.m)(t.longitude,t.latitude);this.setYZData({loading:!0}),this.setYZData({chooseLocation:Object(o.a)({},e,{name:t.name,address:t.address}),hasLocation:!0}),Object(d.b)(Object(o.a)({kdtId:u.getKdtId(),count:200,radius:100},e)).then(t=>{var e=r.a.toCamelCase(t);this.setYZData({headerList:this.sortList(e),loading:!1})})}})},onClose(){this.setYZData({popupShow:!1})},sortList(t){var e=t.findIndex(t=>t.headerBuyerId==this.data.lastHeaderBuyerId);return e>0&&(t.unshift(t[e]),t.splice(e+1,1)),t.map(t=>this.formate(t))},formate(t){var{distance:e,headerAvatar:a}=t;return t.distance=e<1?(1e3*e).toFixed(0)+"m":e.toFixed(1)+"km",t.headerAvatar=a||"https://img01.yzcdn.cn/upload_files/avatar.png",t},applyHeader(){n.a.navigate({url:"/packages/groupbuying/header-recruit/home/index"})}})}})); 
 			}); 	require("packages/groupbuying/location/index.js");
 	