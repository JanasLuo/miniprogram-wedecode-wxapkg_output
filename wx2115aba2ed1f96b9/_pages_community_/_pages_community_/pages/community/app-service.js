/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx10=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx10:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx10 || [];
function gz$gwx10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_1)return __WXML_GLOBAL__.ops_cached.$gwx10_1
__WXML_GLOBAL__.ops_cached.$gwx10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pages data-v-bbbcabea'])
Z([3,'backPage'])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'data-v-bbbcabea'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^backPage']],[[4],[[5],[[4],[[5],[1,'backPage']]]]]]]]])
Z([3,'true'])
Z([3,'社区号主页'])
Z([3,'7aed6fc6-1'])
Z([[7],[3,'isLoad']])
Z(z[2])
Z([3,'data-v-bbbcabea vue-ref'])
Z([3,'loading'])
Z([3,'7aed6fc6-2'])
Z(z[4])
Z(z[2])
Z(z[3])
Z(z[3])
Z(z[3])
Z([[2,'+'],[[7],[3,'iPhoneBottomAreaPX']],[1,'px']])
Z(z[11])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^init']],[[4],[[5],[[4],[[5],[1,'mescrollInit']]]]]]]],[[4],[[5],[[5],[1,'^down']],[[4],[[5],[[4],[[5],[1,'downCallback']]]]]]]],[[4],[[5],[[5],[1,'^up']],[[4],[[5],[[4],[[5],[1,'upCallback']]]]]]]]])
Z([3,'mescrollRef'])
Z([[7],[3,'downOption']])
Z([[2,'?:'],[[2,'&&'],[[2,'!=='],[[7],[3,'iPhoneBottomArea']],[1,null]],[[2,'!=='],[[7],[3,'iPhoneBottomArea']],[1,undefined]]],[1,'true'],[1,'']])
Z([[2,'+'],[[7],[3,'baseContentPaddingTopPX']],[1,'px']])
Z([3,'7aed6fc6-3'])
Z([[4],[[5],[1,'default']]])
Z([3,'communityInfo data-v-bbbcabea'])
Z([[2,'!=='],[[6],[[7],[3,'detailData']],[3,'communityAvatarUrl']],[1,null]])
Z([3,'content-text data-v-bbbcabea'])
Z([[2,'&&'],[[7],[3,'isShowBtn']],[[2,'!'],[[7],[3,'openStauts']]]])
Z([[7],[3,'isShowBtn']])
Z(z[3])
Z([3,'open-close-btn data-v-bbbcabea'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'showAll']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'!'],[[7],[3,'openStauts']]])
Z([[7],[3,'openStauts']])
Z([3,'index'])
Z([3,'value'])
Z([[7],[3,'listData']])
Z(z[38])
Z(z[3])
Z([3,'uni-list-cell data-v-bbbcabea'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'showDetail']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'listData']],[1,'']],[[7],[3,'index']]]]]]]]]]]]]]]])
Z([3,'uni-list-cell-hover'])
Z([3,'uni-media-list data-v-bbbcabea'])
Z([3,'uni-media-list-body data-v-bbbcabea'])
Z([[2,'!=='],[[6],[[6],[[7],[3,'value']],[3,'user']],[3,'nickName']],[1,null]])
Z([[2,'!=='],[[6],[[6],[[7],[3,'value']],[3,'user']],[3,'position']],[1,null]])
Z([3,'uni-media-list-text-bottom data-v-bbbcabea'])
Z([[2,'==='],[[6],[[7],[3,'value']],[3,'contentType']],[1,'ask']])
Z([[2,'==='],[[6],[[7],[3,'value']],[3,'contentType']],[1,'blog']])
Z([[2,'!'],[[7],[3,'isFollow']]])
Z([[7],[3,'isFollow']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_1);return __WXML_GLOBAL__.ops_cached.$gwx10_1
}
function gz$gwx10_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_2)return __WXML_GLOBAL__.ops_cached.$gwx10_2
__WXML_GLOBAL__.ops_cached.$gwx10_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pages data-v-45d9b9fa'])
Z([3,'__l'])
Z([3,'data-v-45d9b9fa'])
Z([3,'推荐'])
Z([3,'ee7868b6-1'])
Z(z[1])
Z([3,'__e'])
Z(z[6])
Z(z[6])
Z([[2,'+'],[[7],[3,'iPhoneBottomAreaPX']],[1,'px']])
Z([3,'data-v-45d9b9fa vue-ref'])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^init']],[[4],[[5],[[4],[[5],[1,'mescrollInit']]]]]]]],[[4],[[5],[[5],[1,'^down']],[[4],[[5],[[4],[[5],[1,'downCallback']]]]]]]],[[4],[[5],[[5],[1,'^up']],[[4],[[5],[[4],[[5],[1,'upCallback']]]]]]]]])
Z([3,'mescrollRef'])
Z([[7],[3,'downOption']])
Z([[2,'?:'],[[2,'&&'],[[2,'!=='],[[7],[3,'iPhoneBottomArea']],[1,null]],[[2,'!=='],[[7],[3,'iPhoneBottomArea']],[1,undefined]]],[1,'true'],[1,'']])
Z([[2,'+'],[[7],[3,'baseContentPaddingTopPX']],[1,'px']])
Z([3,'ee7868b6-2'])
Z([[4],[[5],[1,'default']]])
})(__WXML_GLOBAL__.ops_cached.$gwx10_2);return __WXML_GLOBAL__.ops_cached.$gwx10_2
}
__WXML_GLOBAL__.ops_set.$gwx10=z;
__WXML_GLOBAL__.ops_init.$gwx10=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/community/detail/detail.wxml','./pages/community/home/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var oD=_mz(z,'header-bar',['backName',1,'bind:__l',1,'bind:backPage',2,'class',3,'data-event-opts',4,'isShowBack',5,'sourceName',6,'vueId',7],[],e,s,gg)
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,9,e,s,gg)){xC.wxVkey=1
var fE=_mz(z,'loading',['bind:__l',10,'class',1,'data-ref',2,'vueId',3],[],e,s,gg)
_(xC,fE)
}
else{xC.wxVkey=2
var cF=_n('view')
_rz(z,cF,'class',14,e,s,gg)
var cI=_mz(z,'mescroll-uni',['bind:__l',15,'bind:down',1,'bind:init',2,'bind:up',3,'bottom',4,'class',5,'data-event-opts',6,'data-ref',7,'down',8,'safearea',9,'top',10,'vueId',11,'vueSlots',12],[],e,s,gg)
var oJ=_n('view')
_rz(z,oJ,'class',28,e,s,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,29,e,s,gg)){lK.wxVkey=1
}
var aL=_n('view')
_rz(z,aL,'class',30,e,s,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,31,e,s,gg)){tM.wxVkey=1
}
var eN=_v()
_(aL,eN)
if(_oz(z,32,e,s,gg)){eN.wxVkey=1
var bO=_mz(z,'view',['catchtap',33,'class',1,'data-event-opts',2],[],e,s,gg)
var oP=_v()
_(bO,oP)
if(_oz(z,36,e,s,gg)){oP.wxVkey=1
}
var xQ=_v()
_(bO,xQ)
if(_oz(z,37,e,s,gg)){xQ.wxVkey=1
}
oP.wxXCkey=1
xQ.wxXCkey=1
_(eN,bO)
}
tM.wxXCkey=1
eN.wxXCkey=1
_(oJ,aL)
lK.wxXCkey=1
_(cI,oJ)
var oR=_v()
_(cI,oR)
var fS=function(hU,cT,oV,gg){
var oX=_mz(z,'view',['catchtap',42,'class',1,'data-event-opts',2,'hoverClass',3],[],hU,cT,gg)
var lY=_n('view')
_rz(z,lY,'class',46,hU,cT,gg)
var aZ=_n('view')
_rz(z,aZ,'class',47,hU,cT,gg)
var t1=_v()
_(aZ,t1)
if(_oz(z,48,hU,cT,gg)){t1.wxVkey=1
}
var e2=_v()
_(aZ,e2)
if(_oz(z,49,hU,cT,gg)){e2.wxVkey=1
}
t1.wxXCkey=1
e2.wxXCkey=1
_(lY,aZ)
var b3=_n('view')
_rz(z,b3,'class',50,hU,cT,gg)
var o4=_v()
_(b3,o4)
if(_oz(z,51,hU,cT,gg)){o4.wxVkey=1
}
var x5=_v()
_(b3,x5)
if(_oz(z,52,hU,cT,gg)){x5.wxVkey=1
}
o4.wxXCkey=1
x5.wxXCkey=1
_(lY,b3)
_(oX,lY)
_(oV,oX)
return oV
}
oR.wxXCkey=2
_2z(z,40,fS,e,s,gg,oR,'value','index','index')
_(cF,cI)
var hG=_v()
_(cF,hG)
if(_oz(z,53,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(cF,oH)
if(_oz(z,54,e,s,gg)){oH.wxVkey=1
}
hG.wxXCkey=1
oH.wxXCkey=1
_(xC,cF)
}
xC.wxXCkey=1
xC.wxXCkey=3
xC.wxXCkey=3
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx10_2()
var f7=_n('view')
_rz(z,f7,'class',0,e,s,gg)
var c8=_mz(z,'header-bar',['bind:__l',1,'class',1,'sourceName',2,'vueId',3],[],e,s,gg)
_(f7,c8)
var h9=_mz(z,'mescroll-uni',['bind:__l',5,'bind:down',1,'bind:init',2,'bind:up',3,'bottom',4,'class',5,'data-event-opts',6,'data-ref',7,'down',8,'safearea',9,'top',10,'vueId',11,'vueSlots',12],[],e,s,gg)
_(f7,h9)
_(r,f7)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['pages/community/detail/detail.json'] = {"backgroundColor":"#FFFFFF","usingComponents":{"header-bar":"/components/common/header/header-bar","uni-segmented-control":"/components/common/uni-segmented-control/uni-segmented-control","parser":"/components/common/jyf-parser/jyf-parser","loading":"/components/common/loading/loading","login-modal":"/components/wx-login-components/login-model/model","mescroll-body":"/components/common/mescroll-uni/mescroll-body","mescroll-uni":"/components/common/mescroll-uni/mescroll-uni","privacy-confirm":"/components/privacy-components/privacy-confirm/privacy-confirm"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/community/detail/detail.wxml'] = [$gwx10, './pages/community/detail/detail.wxml'];else __wxAppCode__['pages/community/detail/detail.wxml'] = $gwx10( './pages/community/detail/detail.wxml' );
		__wxAppCode__['pages/community/home/index.json'] = {"backgroundColor":"#FFFFFF","usingComponents":{"header-bar":"/components/common/header/header-bar","uni-segmented-control":"/components/common/uni-segmented-control/uni-segmented-control","parser":"/components/common/jyf-parser/jyf-parser","login-modal":"/components/wx-login-components/login-model/model","mescroll-body":"/components/common/mescroll-uni/mescroll-body","mescroll-uni":"/components/common/mescroll-uni/mescroll-uni","privacy-confirm":"/components/privacy-components/privacy-confirm/privacy-confirm"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/community/home/index.wxml'] = [$gwx10, './pages/community/home/index.wxml'];else __wxAppCode__['pages/community/home/index.wxml'] = $gwx10( './pages/community/home/index.wxml' );
	
	__wxRoute = 'pages/community/home/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/community/home/index.js';	define("pages/community/home/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/community/home/index"],{"0310":function(t,n,e){(function(t){Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var o=i(e("9ea5")),a=i(e("19c0"));function i(t){return t&&t.__esModule?t:{default:t}}i(e("2946"));var s={mixins:[o.default],components:{headerBar:function(){Promise.all([e.e("common/vendor"),e.e("components/common/header/header-bar")]).then(function(){return resolve(e("8bfc"))}.bind(null,e)).catch(e.oe)},uniSegmentedControl:function(){e.e("components/common/uni-segmented-control/uni-segmented-control").then(function(){return resolve(e("77e0"))}.bind(null,e)).catch(e.oe)},parser:function(){Promise.all([e.e("common/vendor"),e.e("components/common/jyf-parser/jyf-parser")]).then(function(){return resolve(e("0f5f"))}.bind(null,e)).catch(e.oe)}},data:function(){return{downOption:{auto:!1},listData:[],adpid:"",params:{pageNo:0,num:0,pageSize:10,size:10},contentText:{contentdown:"上拉加载更多",contentrefresh:"加载中",contentnomore:"没有更多"},baseHeaderPaddingTop:"",baseContentPaddingTopPX:0,positionBlockStyle:"64",userBaseInfoHeader:{},userBaseInfoParams:{},iPhoneBottomArea:null,iPhoneBottomAreaPX:0,loginStatus:1,fansNumData:{}}},onLoad:function(){this.listData=[],this.baseHeaderPaddingTop=getApp().globalData.headerBarPaddingTop,this.positionBlockStyle=getApp().globalData.detailPositionPaddingTop,void 0!==this.baseHeaderPaddingTop&&null!==this.baseHeaderPaddingTop&&""!==this.baseHeaderPaddingTop||(this.baseHeaderPaddingTop=""),void 0!==this.positionBlockStyle&&null!==this.positionBlockStyle&&""!==this.positionBlockStyle||(this.positionBlockStyle="padding-top:"+t.upx2px(88)+"px"),this.baseContentPaddingTopPX=getApp().globalData.detailPositionPaddingTopValue,getApp().globalData.loginRedirectInfo=null,this.adpid=this.$adpid,this.validUserLoginStatus(!1)||(this.loginStatus=0);var n={channel:"社区号首页",a_community_login:this.loginStatus};this.$csdn.report(this.$reportEventListmCommunityHomePageEnter,n,this)},onShow:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},watch:{},methods:{downCallback:function(){console.log("downCallback run"),this.params.pageNo=1,this.params.num=this.params.pageNo,this.getList(1)},upCallback:function(t){console.log("upCallback run"),this.params.pageNo++,this.params.num=this.params.pageNo,this.getList()},getList:function(n){var e=this;a.default.getCommunityList({data:this.params,header:{}}).then((function(o){if(null!=o&&200===o.code){for(var a=o.data,i="",s=0;s<a.length;s++)a[s].communityOwner&&(i+=a[s].communityOwner+","),a[s].goodResource=a[s].goodResource>0?e.getCountVal(a[s].goodResource):0;e.getCommunityUser(i.replace(/,$/g,"")),e.listData=1===n?a||[]:e.listData.concat(a||[]),e.mescroll.endSuccess([],!0)}else t.showToast({title:null==o||void 0===o.msg||null===o.msg||""===o.msg?"网络波动，请重试":o.msg,duration:1500,icon:"none"})})).catch((function(t){e.mescroll.endErr(),console.log(t)}))},getCommunityUser:function(n){var e=this,o={community_usernames:n};this.userBaseInfoHeader={},""!==n&&a.default.getCommunityUser({data:o,header:this.userBaseInfoHeader}).then((function(o){if(200===o.code&&void 0!==o.data&&null!==o.data){for(var a=n.split(","),i=0;i<a.length;i++)o.data[a[i]].fansNum=e.getCountVal(o.data[a[i]].fansNum);e.fansNumData=o.data}else t.showToast({title:o.msg?o.msg:"网络波动，请稍后重试",duration:1500,icon:"none"})})).catch((function(t){console.log(t)}))},getCountVal:function(t){if(t>0){var n="";if(t>1e4){var e=parseFloat(t/1e4);e=e.toFixed(3),n=(e+="").substring(0,e.length-2)+"W"}else n=t;return n}},goDetail:function(n){t.navigateTo({url:"/pages/community/detail/detail?communityId="+n})},showDetail:function(n){var e={channel:"社区号首页点击社区",a_community_login:this.loginStatus};this.$csdn.report(this.$reportEventList.mCommunityHomePageClick,e,this),t.navigateTo({url:"/pages/community/detail/detail?communityId="+n})}}};n.default=s}).call(this,e("543d").default)},"09f7":function(t,n,e){e.r(n);var o=e("0310"),a=e.n(o);for(var i in o)"default"!==i&&function(t){e.d(n,t,(function(){return o[t]}))}(i);n.default=a.a},"4d6c":function(t,n,e){e.r(n);var o=e("6d42"),a=e("09f7");for(var i in a)"default"!==i&&function(t){e.d(n,t,(function(){return a[t]}))}(i);e("5263");var s=e("f0c5"),l=Object(s.a)(a.default,o.b,o.c,!1,null,"45d9b9fa",null,!1,o.a,void 0);n.default=l.exports},5263:function(t,n,e){var o=e("75a5");e.n(o).a},"66d5":function(t,n,e){(function(t){e("b7d0"),o(e("66fd"));var n=o(e("4d6c"));function o(t){return t&&t.__esModule?t:{default:t}}wx.__webpack_require_UNI_MP_PLUGIN__=e,t(n.default)}).call(this,e("543d").createPage)},"6d42":function(t,n,e){e.d(n,"b",(function(){return o})),e.d(n,"c",(function(){return a})),e.d(n,"a",(function(){}));var o=function(){this.$createElement;this._self._c},a=[]},"75a5":function(t,n,e){}},[["66d5","common/runtime","common/vendor"]]]); 
 			}); 	require("pages/community/home/index.js");
 		__wxRoute = 'pages/community/detail/detail';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/community/detail/detail.js';	define("pages/community/detail/detail.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/community/detail/detail"],{"3d9c":function(t,e,n){},"66c5":function(t,e,n){(function(t){Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var o=a(n("9ea5")),i=a(n("19c0"));function a(t){return t&&t.__esModule?t:{default:t}}function s(t,e,n){return e in t?Object.defineProperty(t,e,{value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}a(n("2946"));var l={mixins:[o.default],components:{headerBar:function(){Promise.all([n.e("common/vendor"),n.e("components/common/header/header-bar")]).then(function(){return resolve(n("8bfc"))}.bind(null,n)).catch(n.oe)},uniSegmentedControl:function(){n.e("components/common/uni-segmented-control/uni-segmented-control").then(function(){return resolve(n("77e0"))}.bind(null,n)).catch(n.oe)},parser:function(){Promise.all([n.e("common/vendor"),n.e("components/common/jyf-parser/jyf-parser")]).then(function(){return resolve(n("0f5f"))}.bind(null,n)).catch(n.oe)},loading:function(){n.e("components/common/loading/loading").then(function(){return resolve(n("ca96"))}.bind(null,n)).catch(n.oe)}},data:function(){var t;return s(t={isLoad:!0,downOption:{auto:!1},listData:[],adpid:"",params:{page:0,num:0,pageSize:10,size:10},contentText:{contentdown:"上拉加载更多",contentrefresh:"加载中",contentnomore:"没有更多"},baseHeaderPaddingTop:"",baseContentPaddingTopPX:0,positionBlockStyle:"64",userBaseInfoHeader:{},userBaseInfoParams:{},iPhoneBottomArea:null,iPhoneBottomAreaPX:0,detailData:null,communityId:""},"contentText",""),s(t,"contentSize",45),s(t,"isShowBtn",!1),s(t,"openStauts",!1),s(t,"isFollow",!1),s(t,"followerCount",0),s(t,"communityOwner",null),s(t,"communityFollowLineHeight","72rpx"),t},onLoad:function(e){this.baseHeaderPaddingTop=getApp().globalData.headerBarPaddingTop,this.positionBlockStyle=getApp().globalData.detailPositionPaddingTop,void 0!==this.baseHeaderPaddingTop&&null!==this.baseHeaderPaddingTop&&""!==this.baseHeaderPaddingTop||(this.baseHeaderPaddingTop=""),void 0!==this.positionBlockStyle&&null!==this.positionBlockStyle&&""!==this.positionBlockStyle||(this.positionBlockStyle="padding-top:"+t.upx2px(88)+"px"),this.baseContentPaddingTopPX=getApp().globalData.detailPositionPaddingTopValue,getApp().globalData.loginRedirectInfo=null,this.adpid=this.$adpid,null!=e&&""!==e&&null!==e.communityId&&""!==e.communityId&&void 0!==e.communityId&&(this.communityId=e.communityId);var n={channel:"社区号列表页",a_community_subscribe:this.isFollow?1:0};this.$csdn.report(this.$reportEventList.mCommuntityListEnter,n,this),this.getCommunityDetail()},onShareAppMessage:function(t){var e={channel:"社区号列表页点击内容",a_community_subscribe:this.isFollow?1:0,a_operation_type:23};return this.$csdn.report(this.$reportEventList.mCommuntityListCilck,e,this),{title:null!==this.detailData.communityName&&void 0!==this.detailData.communityName?this.detailData.communityName:null}},onShareTimeline:function(){var t={channel:"社区号列表页点击内容",a_community_subscribe:this.isFollow?1:0,a_operation_type:23};return this.$csdn.report(this.$reportEventList.mCommuntityListCilck,t,this),{title:null!==this.detailData.communityName&&void 0!==this.detailData.communityName?this.detailData.communityName:null}},onShow:function(){this.getIsFollow(),this.getCommunityUser()},onPullDownRefresh:function(){},onReachBottom:function(){},watch:{},methods:{backPage:function(){if(!0!==getApp().globalData.isApp)try{var e=getCurrentPages();(null==e?0:e.length>1?e.length-1:0)>0?t.navigateBack({delta:1}):t.switchTab({url:"/pages/community/home/index"})}catch(t){}else plus.runtime.quit()},downCallback:function(){console.log("downCallback run"),this.params.page=1,this.params.num=this.params.page,this.getList(1)},upCallback:function(t){console.log("upCallback run"),this.params.page++,this.params.num=this.params.page,this.getList()},getCommunityDetail:function(){var e=this;this.params.communityId=this.communityId,i.default.getCommunityDetail({data:this.params}).then((function(n){null!=n&&200===n.code?(e.detailData=n.data,e.detailData.goodResource=e.getCountVal(n.data.goodResource),e.contentText=e.detailData.communityDesc,e.communityOwner=n.data.communityOwner,e.getCommunityUser(),e.isLoad=!1,e.getIsFollow()):t.showToast({title:null==n||void 0===n.msg||null===n.msg||""===n.msg?"网络波动，请重试":n.msg,duration:1500,icon:"none"})})).catch((function(t){e.mescroll.endErr(),console.log(t)}))},getCommunityUser:function(){var e=this,n={community_usernames:this.communityOwner};this.userBaseInfoHeader={},i.default.getCommunityUser({data:n,header:this.userBaseInfoHeader}).then((function(n){200===n.code&&void 0!==n.data[e.communityOwner].fansNum?e.followerCount=e.getCountVal(n.data[e.communityOwner].fansNum):t.showToast({title:n.msg?n.msg:"网络波动，请稍后重试",duration:1500,icon:"none"})})).catch((function(t){console.log(t)}))},getCountVal:function(t){if(t>0){var e="";if(t>1e4){var n=parseFloat(t/1e4);n=n.toFixed(3),e=(n+="").substring(0,n.length-2)+"W"}else e=t;return e}},getList:function(e){var n=this;this.params.communityId=this.communityId,this.params.contentType="ask,blog",this.params.original=2,this.params.sortRule=1,this.userBaseInfoHeader={},i.default.getCommunityContentList({data:this.params,header:this.userBaseInfoHeader}).then((function(o){if(null!=o&&200===o.code){var i=null!==o.data.dataList?o.data.dataList:[];if(null!=i)for(var a=0;a<i.length;a++)i[a].content.createTime=n.timestampToTime(i[a].content.createTime);n.listData=1===e?i||[]:n.listData.concat(i||[]),n.mescroll.endSuccess(i,!0)}else t.showToast({title:null==o||void 0===o.msg||null===o.msg||""===o.msg?"网络波动，请重试":o.msg,duration:1500,icon:"none"})})).catch((function(t){n.mescroll.endErr(),console.log(t)}))},goDetail:function(e){t.navigateTo({url:"/pages/ask/detail/detail?askId="+tag.id})},showDetail:function(e){var n,o={channel:"社区号列表页点击内容",a_community_subscribe:this.isFollow?1:0,a_operation_type:"ask"===e.contentType?12:11};this.$csdn.report(this.$reportEventList.mCommuntityListCilck,o,this),"ask"===e.contentType&&(n="/pages/ask/detail/detail?askId="+e.content.id),"blog"===e.contentType&&(n="/pages/blog/detail/detail?blogId="+e.content.id+"&username="+e.user.username+"&title="+e.content.title+"&nickname="+e.user.nickName+"&avatarUrl="+e.user.avatarUrl),t.navigateTo({url:n})},showAll:function(){this.openStauts=!this.openStauts,this.contentText=this.openStauts?this.detailData.communityDesc:this.detailData.communityDesc.slice(0,this.contentSize)},getIsFollow:function(){var e=this;if(this.validUserLoginStatus(!1)){var n={community_username:this.communityOwner};this.userBaseInfoHeader={},i.default.getCommunityIsFollow({data:n,header:this.userBaseInfoHeader}).then((function(n){null!=n&&200===n.code?(e.isFollow=n.data.checkFollow,e.detailData.communityDesc.length>e.contentSize&&!0===e.isFollow&&(e.isShowBtn=!0,e.contentText=e.detailData.communityDesc.slice(0,e.contentSize))):t.showToast({title:null==n||void 0===n.msg||null===n.msg||""===n.msg?"网络波动，请重试":n.msg,duration:1500,icon:"none"})})).catch((function(t){console.log(t)}))}},isLogin:function(){return console.log("isLogin run =>  loginStatus:"+getApp().globalData.userLoginStatus),!!this.validUserLoginStatus(!1)||(console.log("isLogin run => env is weixin"),getApp().globalData.loginRedirectInfo={sourceUrl:"/pages/community/detail/detail?communityId="+this.communityId},t.switchTab({url:"/pages/user-center/user-center-page"}),!1)},goFollow:function(){var e=this;if(this.isLogin()){var n={community_username:this.communityOwner};this.userBaseInfoHeader={},i.default.getCommunityFollow({data:n,header:this.userBaseInfoHeader}).then((function(n){if(null!=n&&200===n.code){e.isFollow=!0,e.getIsFollow(),e.getCommunityUser();var o={channel:"社区号列表页点击内容",a_community_subscribe:e.isFollow?1:0,a_operation_type:21};e.$csdn.report(e.$reportEventList.mCommuntityListCilck,o,e)}else t.showToast({title:null==n||void 0===n.msg||null===n.msg||""===n.msg?"网络波动，请重试":n.msg,duration:1500,icon:"none"})})).catch((function(t){console.log(t)}))}},timestampToTime:function(t){var e=""+t;if(13===e.length)t/=1e3;else if(String(Number(e))!==e){var n=new Date(e);if(!n||"Invalid Date"==n.toUTCString())return"";t=n.getTime()/1e3}function o(t){return String(t).length,""+t}var i=parseInt((new Date).getTime()/1e3),a=i-t,s=(new Date(1e3*i),new Date(1e3*t)),l=s.getFullYear(),u=s.getMonth()+1,r=s.getDate();return s.getHours(),s.getMinutes(),s.getSeconds(),a<300?"刚刚":a<3600?Math.floor(a/60)+"分钟前":a/3600>=1&&a/3600<24?Math.floor(a/3600)+"小时前":(new Date(1e3*(i-86400)),a/3600/24<=9?Math.floor(a/3600/24)+"天前":l+"年"+o(u)+"月"+o(r)+"日")}}};e.default=l}).call(this,n("543d").default)},"69f2d":function(t,e,n){n.r(e);var o=n("b4fd"),i=n("b7dd");for(var a in i)"default"!==a&&function(t){n.d(e,t,(function(){return i[t]}))}(a);n("a5ce");var s=n("f0c5"),l=Object(s.a)(i.default,o.b,o.c,!1,null,"bbbcabea",null,!1,o.a,void 0);e.default=l.exports},a5ce:function(t,e,n){var o=n("3d9c");n.n(o).a},b4fd:function(t,e,n){n.d(e,"b",(function(){return o})),n.d(e,"c",(function(){return i})),n.d(e,"a",(function(){}));var o=function(){this.$createElement;this._self._c},i=[]},b7dd:function(t,e,n){n.r(e);var o=n("66c5"),i=n.n(o);for(var a in o)"default"!==a&&function(t){n.d(e,t,(function(){return o[t]}))}(a);e.default=i.a},bb12:function(t,e,n){(function(t){n("b7d0"),o(n("66fd"));var e=o(n("69f2d"));function o(t){return t&&t.__esModule?t:{default:t}}wx.__webpack_require_UNI_MP_PLUGIN__=n,t(e.default)}).call(this,n("543d").createPage)}},[["bb12","common/runtime","common/vendor"]]]); 
 			}); 	require("pages/community/detail/detail.js");
 	