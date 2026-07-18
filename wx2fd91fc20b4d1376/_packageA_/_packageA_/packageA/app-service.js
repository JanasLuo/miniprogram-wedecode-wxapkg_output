/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx0=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx0:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx0 || [];
function gz$gwx0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_1)return __WXML_GLOBAL__.ops_cached.$gwx0_1
__WXML_GLOBAL__.ops_cached.$gwx0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'book data-v-8a6d43ec'])
Z([[6],[[7],[3,'$root']],[3,'s0']])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'data-v-8a6d43ec'])
Z([[2,'?:'],[[2,'>'],[[7],[3,'scrollTop']],[1,0]],[1,'#303030'],[1,'#fff']])
Z([[4],[[5],[[4],[[5],[[5],[1,'^tap']],[[4],[[5],[[4],[[5],[1,'back']]]]]]]]])
Z([3,'18'])
Z([3,'back'])
Z([3,'c33a3788-1'])
Z(z[4])
Z([[2,'+'],[[2,'+'],[1,'padding-top:'],[[7],[3,'topH']]],[1,';']])
Z([3,'book-content data-v-8a6d43ec'])
Z([3,'x-bc relative data-v-8a6d43ec'])
Z([[6],[[7],[3,'infoObj']],[3,'popularizeLableList']])
Z(z[3])
Z([3,'x-f data-v-8a6d43ec'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'openBookTip']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[2])
Z(z[4])
Z([3,'#666'])
Z([3,'14'])
Z([3,'right'])
Z([3,'c33a3788-2'])
Z([3,'date bookBox data-v-8a6d43ec'])
Z(z[2])
Z(z[3])
Z(z[3])
Z(z[4])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^getDate']],[[4],[[5],[[4],[[5],[1,'getDate']]]]]]]],[[4],[[5],[[5],[1,'^dateChang']],[[4],[[5],[[4],[[5],[1,'dateChang']]]]]]]]])
Z([[7],[3,'infoObj']])
Z([[7],[3,'distributionProductId']])
Z([[7],[3,'pageType']])
Z([[7],[3,'productOnlyNo']])
Z([[7],[3,'scanQRCodeFlag']])
Z([3,'c33a3788-3'])
Z([3,'i'])
Z([3,'time'])
Z([[6],[[7],[3,'infoObj']],[3,'scenicSpotsResultList']])
Z(z[36])
Z([[2,'!='],[[6],[[7],[3,'time']],[3,'scenicSpotsProperty']],[1,'FSDGP']])
Z(z[3])
Z(z[16])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'openTime']],[[4],[[5],[[5],[1,'$0']],[[7],[3,'i']]]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'infoObj.scenicSpotsResultList']],[1,'']],[[7],[3,'i']]]]]]]]]]]]]]]])
Z(z[2])
Z([3,'marginLeft24 data-v-8a6d43ec'])
Z([3,'#333'])
Z(z[21])
Z(z[22])
Z([[2,'+'],[1,'c33a3788-4-'],[[7],[3,'i']]])
Z(z[3])
Z([3,'date-btn x-c data-v-8a6d43ec'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'add']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[2])
Z(z[4])
Z([3,'#39CBEE'])
Z([3,'15'])
Z([3,'plusempty'])
Z([3,'c33a3788-5'])
Z([[2,'=='],[[7],[3,'isRealName']],[1,'Y']])
Z(z[36])
Z([3,'item'])
Z([[7],[3,'contactList']])
Z(z[36])
Z([[2,'<'],[[7],[3,'i']],[1,3]])
Z(z[3])
Z([[4],[[5],[[5],[[5],[[5],[1,'cert-box']],[1,'x-c']],[1,'data-v-8a6d43ec']],[[2,'?:'],[[6],[[7],[3,'item']],[3,'check']],[1,'cert-check'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'checkContact']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'contactList']],[1,'']],[[7],[3,'i']]]]]]]]]]]]]]]])
Z([[6],[[7],[3,'item']],[3,'check']])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g1']],[1,0]])
Z(z[3])
Z([3,'x-bc discount-line data-v-8a6d43ec'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'openCoupon']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[2])
Z([3,'marginLeft18 data-v-8a6d43ec'])
Z([3,'#999'])
Z(z[21])
Z(z[22])
Z([3,'c33a3788-6'])
Z(z[3])
Z([3,'detail-btn data-v-8a6d43ec'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[1,'onCheckDetail']]]]]]]]])
Z(z[2])
Z(z[4])
Z([3,'rgb(180, 180, 180)'])
Z(z[21])
Z([3,'top'])
Z([3,'c33a3788-7'])
Z(z[2])
Z([3,'data-v-8a6d43ec vue-ref'])
Z([3,'bookTip'])
Z([3,'bottom'])
Z([3,'c33a3788-8'])
Z([[4],[[5],[1,'default']]])
Z(z[2])
Z(z[89])
Z([3,'timePop'])
Z(z[91])
Z([3,'c33a3788-9'])
Z(z[93])
Z([3,'j'])
Z(z[61])
Z([[7],[3,'timeDetailList']])
Z(z[100])
Z(z[3])
Z([[4],[[5],[[5],[[5],[[5],[1,'x-f']],[1,'timePop-cont-item']],[1,'data-v-8a6d43ec']],[[2,'?:'],[[6],[[7],[3,'item']],[3,'check']],[1,'timePop-cont-check'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'checkTime']],[[4],[[5],[[5],[1,'$0']],[[7],[3,'j']]]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'timeDetailList']],[1,'']],[[7],[3,'j']]]]]]]]]]]]]]]])
Z(z[68])
Z(z[2])
Z(z[89])
Z([3,'contactPop'])
Z(z[91])
Z([3,'c33a3788-10'])
Z(z[93])
Z(z[100])
Z(z[61])
Z([[6],[[7],[3,'$root']],[3,'l3']])
Z(z[100])
Z(z[3])
Z([[4],[[5],[[5],[[5],[[5],[1,'x-bc']],[1,'contactPop-cont-item']],[1,'data-v-8a6d43ec']],[[2,'?:'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'select']],[1,'contactPop-cont-check'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'selectContact']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'contactList']],[1,'']],[[7],[3,'j']]]]]]]]]]]]]]]])
Z([[2,'&&'],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'certificateTypeId']],[1,1]],[[2,'==='],[[7],[3,'isRealPerson']],[1,'Y']]])
Z([[2,'!'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'certificateTypeId']],[1,1]],[[2,'==='],[[7],[3,'isRealPerson']],[1,'Y']]],[[2,'!='],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'contrastFaceVerifyFlag']],[1,0]]],[[2,'!='],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'contrastFaceVerifyFlag']],[1,4]]]])
Z(z[2])
Z(z[89])
Z([3,'couponPop'])
Z(z[91])
Z([3,'c33a3788-11'])
Z(z[93])
Z(z[36])
Z(z[61])
Z([[7],[3,'couponList']])
Z(z[36])
Z(z[3])
Z([3,'coupon x-f data-v-8a6d43ec'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'selectCoupon']],[[4],[[5],[[5],[1,'$0']],[[7],[3,'i']]]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'couponList']],[1,'']],[[7],[3,'i']]]]]]]]]]]]]]]])
Z([[2,'!='],[[6],[[7],[3,'item']],[3,'couponName']],[1,'暂不使用优惠券']])
Z(z[2])
Z(z[89])
Z([3,'sellPop'])
Z(z[91])
Z([3,'c33a3788-12'])
Z(z[93])
Z(z[2])
Z(z[89])
Z([3,'insurePop'])
Z(z[91])
Z([3,'c33a3788-13'])
Z(z[93])
Z(z[2])
Z(z[89])
Z([3,'statePop'])
Z(z[91])
Z([3,'c33a3788-14'])
Z(z[93])
Z(z[2])
Z(z[3])
Z(z[4])
Z([[4],[[5],[[4],[[5],[[5],[1,'^closeDialog']],[[4],[[5],[[4],[[5],[1,'e0']]]]]]]]])
Z([3,'600rpx'])
Z([[7],[3,'showPricModal']])
Z([3,'价格明细'])
Z([3,'c33a3788-15'])
Z(z[93])
Z([[6],[[7],[3,'activeRow']],[3,'insureProductName']])
Z([[7],[3,'couponAmout']])
Z(z[2])
Z(z[89])
Z([3,'couponDetailPop'])
Z(z[91])
Z([3,'c33a3788-16'])
Z(z[93])
Z(z[2])
Z(z[89])
Z([3,'contactPop1'])
Z(z[91])
Z([3,'c33a3788-17'])
Z(z[93])
Z(z[100])
Z(z[61])
Z([[6],[[7],[3,'$root']],[3,'l4']])
Z(z[100])
Z(z[3])
Z([[4],[[5],[[5],[[5],[[5],[1,'x-bc']],[1,'contactPop-cont-item']],[1,'data-v-8a6d43ec']],[[2,'?:'],[[2,'=='],[[7],[3,'individualFrequentContactsId']],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'individualFrequentContactsId']]],[1,'contactPop-cont-check'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'selectContact1']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'contactList1']],[1,'']],[[7],[3,'j']]]]]]]]]]]]]]]])
Z(z[121])
Z(z[122])
Z(z[2])
Z(z[89])
Z([3,'showCouponDialog'])
Z([1,false])
Z([3,'c33a3788-18'])
Z(z[93])
Z(z[2])
Z([3,'pop-box data-v-8a6d43ec vue-ref'])
Z([3,'sellOutDialog'])
Z(z[190])
Z([3,'c33a3788-19'])
Z(z[93])
Z([[2,'&&'],[[7],[3,'propKey']],[[2,'=='],[[7],[3,'codeType']],[1,'popup']]])
Z(z[2])
Z(z[3])
Z([[7],[3,'propKey']])
Z(z[4])
Z([3,'wx'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^verify']],[[4],[[5],[[4],[[5],[1,'handlerVerify']]]]]]]]])
Z([3,'captcha'])
Z([3,'c33a3788-20'])
Z([3,'320px'])
Z(z[2])
Z(z[4])
Z([1,120])
Z([[7],[3,'imgIcon']])
Z([[7],[3,'loadingMsg']])
Z([[7],[3,'showComLoading']])
Z([[7],[3,'showCountMsg']])
Z([3,'c33a3788-21'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_1);return __WXML_GLOBAL__.ops_cached.$gwx0_1
}
function gz$gwx0_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_2)return __WXML_GLOBAL__.ops_cached.$gwx0_2
__WXML_GLOBAL__.ops_cached.$gwx0_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'detail data-v-b38dad9c'])
Z([[6],[[7],[3,'$root']],[3,'s0']])
Z([3,'__e'])
Z([3,'scrollView data-v-b38dad9c'])
Z([[4],[[5],[[4],[[5],[[5],[1,'scroll']],[[4],[[5],[[4],[[5],[[5],[1,'scroll']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[7],[3,'scrollViewId']])
Z([1,true])
Z([3,'__l'])
Z(z[2])
Z([3,'data-v-b38dad9c'])
Z([[2,'?:'],[[2,'>'],[[7],[3,'scrollTop']],[1,1]],[1,'#303030'],[1,'#fff']])
Z([[4],[[5],[[4],[[5],[[5],[1,'^tap']],[[4],[[5],[[4],[[5],[1,'back']]]]]]]]])
Z([3,'18'])
Z([3,'back'])
Z([3,'20ec7e14-1'])
Z([3,'relative data-v-b38dad9c'])
Z([[6],[[7],[3,'$root']],[3,'g1']])
Z(z[2])
Z([3,'x-f data-v-b38dad9c'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'toIntroduce']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[7])
Z(z[9])
Z([3,'14'])
Z([3,'right'])
Z([3,'20ec7e14-2'])
Z(z[2])
Z([3,'detail-ticket-tip x-f data-v-b38dad9c'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'openNotice']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'#FFF'])
Z(z[7])
Z(z[9])
Z([3,'#666'])
Z([[7],[3,'nodes']])
Z([3,'20ec7e14-3'])
Z([3,'detail-content data-v-b38dad9c'])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g2']],[1,0]])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g3']],[1,0]])
Z([3,'index'])
Z([3,'tab'])
Z([[7],[3,'tabList']])
Z(z[37])
Z(z[2])
Z([3,'y-f data-v-b38dad9c'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'selectTab']],[[4],[[5],[[7],[3,'index']]]]]]]]]]]])
Z([[2,'=='],[[7],[3,'index']],[[7],[3,'currTab']]])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g4']],[1,0]])
Z([3,'prod1 data-v-b38dad9c'])
Z([3,'i'])
Z([3,'item'])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z(z[47])
Z(z[2])
Z(z[9])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'openDetail']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'doublelTicketArr']],[1,'']],[[7],[3,'i']]]]]]]]]]]]]]]])
Z([[2,'<'],[[7],[3,'i']],[1,4]])
Z([3,'x-bc marginBottom32 data-v-b38dad9c'])
Z([[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'popularizeLableList']])
Z(z[2])
Z(z[18])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'openBuyNotes']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'doublelTicketArr']],[1,'']],[[7],[3,'i']]]]]]]]]]]]]]]])
Z(z[7])
Z(z[9])
Z(z[31])
Z(z[22])
Z(z[23])
Z([[2,'+'],[1,'20ec7e14-4-'],[[7],[3,'i']]])
Z([[2,'&&'],[[2,'>='],[[7],[3,'i']],[1,4]],[[7],[3,'groupExpan']]])
Z(z[55])
Z(z[56])
Z(z[2])
Z(z[18])
Z(z[59])
Z(z[7])
Z(z[9])
Z(z[31])
Z(z[22])
Z(z[23])
Z([[2,'+'],[1,'20ec7e14-5-'],[[7],[3,'i']]])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g7']],[1,4]])
Z(z[7])
Z(z[2])
Z(z[9])
Z([3,'#636363'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^tap']],[[4],[[5],[[4],[[5],[1,'moreData']]]]]]]]])
Z(z[22])
Z([[2,'?:'],[[7],[3,'groupExpan']],[1,'top'],[1,'bottom']])
Z([3,'20ec7e14-6'])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g8']],[1,0]])
Z([3,'prod1 marginBottom32 data-v-b38dad9c'])
Z(z[47])
Z(z[48])
Z([[6],[[7],[3,'$root']],[3,'l1']])
Z(z[47])
Z(z[2])
Z([3,'prod1-content data-v-b38dad9c'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'openDetail']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'singelTicketArr']],[1,'']],[[7],[3,'i']]]]]]]]]]]]]]]])
Z(z[55])
Z(z[56])
Z(z[2])
Z(z[18])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'openBuyNotes']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'singelTicketArr']],[1,'']],[[7],[3,'i']]]]]]]]]]]]]]]])
Z(z[7])
Z(z[9])
Z(z[31])
Z(z[22])
Z(z[23])
Z([[2,'+'],[1,'20ec7e14-7-'],[[7],[3,'i']]])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g10']],[1,4]])
Z(z[7])
Z(z[2])
Z(z[9])
Z(z[82])
Z([[4],[[5],[[4],[[5],[[5],[1,'^tap']],[[4],[[5],[[4],[[5],[1,'moreData2']]]]]]]]])
Z(z[22])
Z([[2,'?:'],[[7],[3,'groupExpan2']],[1,'top'],[1,'bottom']])
Z([3,'20ec7e14-8'])
Z(z[37])
Z(z[48])
Z([[7],[3,'ticketList']])
Z(z[37])
Z(z[2])
Z([3,'recommend-item x-f data-v-b38dad9c'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'toDetail']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'ticketList']],[1,'']],[[7],[3,'index']]]]]]]]]]]]]]]])
Z([3,'recommend-item-left data-v-b38dad9c'])
Z([[2,'=='],[[7],[3,'surroundingType']],[1,1]])
Z([[2,'=='],[[7],[3,'surroundingType']],[1,2]])
Z([[2,'||'],[[2,'=='],[[7],[3,'surroundingType']],[1,3]],[[2,'=='],[[7],[3,'surroundingType']],[1,4]]])
Z([3,'recommend-item-right y-b data-v-b38dad9c'])
Z(z[124])
Z(z[125])
Z(z[126])
Z(z[124])
Z(z[125])
Z(z[126])
Z([3,'recommend-price x-f data-v-b38dad9c'])
Z(z[124])
Z(z[125])
Z(z[126])
Z(z[7])
Z(z[9])
Z([3,'color: #C7C7C7;'])
Z(z[6])
Z([3,'24'])
Z(z[6])
Z([3,'50rpx'])
Z([3,'nomore'])
Z([3,'20ec7e14-9'])
Z(z[2])
Z([3,'y-f collect data-v-b38dad9c'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'collectClick']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'!'],[[7],[3,'collectFlag']]])
Z([[7],[3,'collectFlag']])
Z(z[150])
Z(z[151])
Z(z[7])
Z([3,'data-v-b38dad9c vue-ref'])
Z([3,'detailPop'])
Z([3,'bottom'])
Z([3,'20ec7e14-10'])
Z([[4],[[5],[1,'default']]])
Z([[6],[[7],[3,'prodDetailObj']],[3,'popularizeLableList']])
Z(z[7])
Z(z[155])
Z([3,'buyNotes'])
Z(z[157])
Z([3,'20ec7e14-11'])
Z(z[159])
Z(z[7])
Z(z[155])
Z([3,'sharePop'])
Z(z[157])
Z([3,'20ec7e14-12'])
Z(z[159])
Z(z[7])
Z(z[155])
Z([3,'sellPop'])
Z(z[157])
Z([3,'20ec7e14-13'])
Z(z[159])
Z(z[7])
Z(z[155])
Z([3,'warmReminder'])
Z(z[157])
Z([3,'20ec7e14-14'])
Z(z[159])
Z(z[7])
Z(z[2])
Z(z[9])
Z([[4],[[5],[[4],[[5],[[5],[1,'^closeCoupon']],[[4],[[5],[[4],[[5],[1,'closeCoupon']]]]]]]]])
Z([[7],[3,'extensionPage']])
Z([[7],[3,'scenicSpotsId']])
Z([[7],[3,'isCouponShow']])
Z([3,'20ec7e14-15'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_2);return __WXML_GLOBAL__.ops_cached.$gwx0_2
}
function gz$gwx0_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_3)return __WXML_GLOBAL__.ops_cached.$gwx0_3
__WXML_GLOBAL__.ops_cached.$gwx0_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx0_3);return __WXML_GLOBAL__.ops_cached.$gwx0_3
}
function gz$gwx0_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_4)return __WXML_GLOBAL__.ops_cached.$gwx0_4
__WXML_GLOBAL__.ops_cached.$gwx0_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([3,'scrollView data-v-0f9e92fe'])
Z([[4],[[5],[[4],[[5],[[5],[1,'scroll']],[[4],[[5],[[4],[[5],[[5],[1,'scroll']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[7],[3,'scrollViewId']])
Z([1,true])
Z([3,'__l'])
Z(z[0])
Z([3,'data-v-0f9e92fe'])
Z([[2,'?:'],[[2,'>'],[[7],[3,'scrollTop']],[1,2]],[1,'#303030'],[1,'#fff']])
Z([[4],[[5],[[4],[[5],[[5],[1,'^tap']],[[4],[[5],[[4],[[5],[1,'back']]]]]]]]])
Z([3,'18'])
Z([3,'back'])
Z([3,'0de69aa5-1'])
Z(z[0])
Z(z[4])
Z(z[7])
Z([[4],[[5],[[4],[[5],[[5],[1,'change']],[[4],[[5],[[4],[[5],[[5],[1,'swiperChange']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'172rpx'])
Z(z[17])
Z([3,'height:300rpx;'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'recommondList']])
Z(z[20])
Z(z[0])
Z([3,'item data-v-0f9e92fe'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'toDetail']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'recommondList']],[1,'']],[[7],[3,'index']]]]]]]]]]]]]]]])
Z([[2,'!='],[[7],[3,'swiperCurrent']],[[7],[3,'index']]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'whetherSeckillFlag']],[1,'Y']])
Z([[2,'>'],[[7],[3,'scrollTop']],[1,352]])
Z([3,'ticketHome-ticket data-v-0f9e92fe'])
Z(z[20])
Z(z[21])
Z([[7],[3,'ticketList']])
Z(z[20])
Z(z[0])
Z([3,'ticket x-f data-v-0f9e92fe'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'toDetail']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'ticketList']],[1,'']],[[7],[3,'index']]]]]]]]]]]]]]]])
Z([3,'x-f data-v-0f9e92fe'])
Z([3,'__i0__'])
Z([3,'i'])
Z([[6],[[7],[3,'item']],[3,'star']])
Z([3,'*this'])
Z(z[5])
Z([3,'star data-v-0f9e92fe'])
Z([3,'#ff6722'])
Z([3,'14'])
Z([3,'star-filled'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'0de69aa5-2-'],[[7],[3,'index']]],[1,'-']],[[7],[3,'__i0__']]])
Z([[6],[[7],[3,'item']],[3,'starFlag']])
Z(z[5])
Z(z[44])
Z(z[45])
Z(z[46])
Z([3,'starhalf'])
Z([[2,'+'],[1,'0de69aa5-3-'],[[7],[3,'index']]])
Z([3,'__i1__'])
Z(z[40])
Z([[2,'-'],[1,5],[[6],[[7],[3,'item']],[3,'star']]])
Z(z[42])
Z([[2,'!'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'starFlag']],[[2,'=='],[[6],[[7],[3,'item']],[3,'star']],[1,4]]]])
Z(z[5])
Z(z[44])
Z([3,'#cdcdcd'])
Z(z[46])
Z(z[47])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'0de69aa5-4-'],[[7],[3,'index']]],[1,'-']],[[7],[3,'__i1__']]])
Z([[6],[[7],[3,'$root']],[3,'g0']])
Z(z[5])
Z(z[7])
Z(z[4])
Z(z[4])
Z([3,'上划加载更多'])
Z([[7],[3,'status']])
Z([3,'0de69aa5-5'])
Z([[6],[[7],[3,'$root']],[3,'g1']])
Z(z[5])
Z(z[7])
Z([3,'http://cdn.uviewui.com/uview/empty/list.png'])
Z([3,'list'])
Z([3,'暂无数据'])
Z([3,'0de69aa5-6'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_4);return __WXML_GLOBAL__.ops_cached.$gwx0_4
}
function gz$gwx0_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_5)return __WXML_GLOBAL__.ops_cached.$gwx0_5
__WXML_GLOBAL__.ops_cached.$gwx0_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g0']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx0_5);return __WXML_GLOBAL__.ops_cached.$gwx0_5
}
function gz$gwx0_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_6)return __WXML_GLOBAL__.ops_cached.$gwx0_6
__WXML_GLOBAL__.ops_cached.$gwx0_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'payOrder-content y-f data-v-89a220b2'])
Z([[7],[3,'productName']])
Z([[7],[3,'touristRouteName']])
Z([[7],[3,'comboName']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_6);return __WXML_GLOBAL__.ops_cached.$gwx0_6
}
function gz$gwx0_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_7)return __WXML_GLOBAL__.ops_cached.$gwx0_7
__WXML_GLOBAL__.ops_cached.$gwx0_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx0_7);return __WXML_GLOBAL__.ops_cached.$gwx0_7
}
function gz$gwx0_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_8)return __WXML_GLOBAL__.ops_cached.$gwx0_8
__WXML_GLOBAL__.ops_cached.$gwx0_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'productDetail bgF5 data-v-dc195c62'])
Z([3,'__e'])
Z([3,'scrollView data-v-dc195c62'])
Z([[4],[[5],[[4],[[5],[[5],[1,'scroll']],[[4],[[5],[[4],[[5],[[5],[1,'scroll']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[7],[3,'scrollViewId']])
Z([1,true])
Z([3,'__l'])
Z(z[1])
Z([3,'data-v-dc195c62'])
Z([[2,'?:'],[[2,'>'],[[7],[3,'scrollTop']],[1,1]],[1,'#303030'],[1,'#fff']])
Z([[4],[[5],[[4],[[5],[[5],[1,'^tap']],[[4],[[5],[[4],[[5],[1,'back']]]]]]]]])
Z([3,'18'])
Z([3,'back'])
Z([3,'a7112dd2-1'])
Z([3,'productDetail-body data-v-dc195c62'])
Z([[6],[[7],[3,'$root']],[3,'g0']])
Z([3,'index'])
Z([3,'tab'])
Z([[7],[3,'tabList']])
Z(z[16])
Z(z[1])
Z([3,'y-f data-v-dc195c62'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'selectTab']],[[4],[[5],[[7],[3,'index']]]]]]]]]]]])
Z([[2,'=='],[[7],[3,'index']],[[7],[3,'currTab']]])
Z([[2,'=='],[[7],[3,'currTab']],[1,0]])
Z([[2,'=='],[[7],[3,'currTab']],[1,1]])
Z([[2,'!='],[[6],[[7],[3,'detailObj']],[3,'salePrice']],[[6],[[7],[3,'detailObj']],[3,'rackRatePrice']]])
Z([[7],[3,'isCouponShow']])
Z(z[6])
Z(z[1])
Z(z[8])
Z([[4],[[5],[[4],[[5],[[5],[1,'^closeCoupon']],[[4],[[5],[[4],[[5],[1,'closeCoupon']]]]]]]]])
Z([[7],[3,'extensionPage']])
Z([3,'a7112dd2-2'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_8);return __WXML_GLOBAL__.ops_cached.$gwx0_8
}
function gz$gwx0_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_9)return __WXML_GLOBAL__.ops_cached.$gwx0_9
__WXML_GLOBAL__.ops_cached.$gwx0_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([3,'scrollView data-v-0f4190c9'])
Z([[4],[[5],[[4],[[5],[[5],[1,'scroll']],[[4],[[5],[[4],[[5],[[5],[1,'scroll']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[7],[3,'scrollViewId']])
Z([1,true])
Z([3,'__l'])
Z(z[0])
Z([3,'data-v-0f4190c9'])
Z([[2,'?:'],[[2,'>'],[[7],[3,'scrollTop']],[1,0]],[1,'#303030'],[1,'#fff']])
Z([[4],[[5],[[4],[[5],[[5],[1,'^tap']],[[4],[[5],[[4],[[5],[1,'back']]]]]]]]])
Z([3,'18'])
Z([3,'back'])
Z([3,'4e1ded46-1'])
Z([3,'ticketHome-ticket data-v-0f4190c9'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'ticketList']])
Z(z[14])
Z(z[0])
Z([3,'ticket x-f data-v-0f4190c9'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'toDetail']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'ticketList']],[1,'']],[[7],[3,'index']]]]]]]]]]]]]]]])
Z([3,'x-f data-v-0f4190c9'])
Z([3,'__i0__'])
Z([3,'i'])
Z([[6],[[7],[3,'item']],[3,'star']])
Z([3,'*this'])
Z(z[5])
Z([3,'star data-v-0f4190c9'])
Z([3,'#ff6722'])
Z([3,'14'])
Z([3,'star-filled'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'4e1ded46-2-'],[[7],[3,'index']]],[1,'-']],[[7],[3,'__i0__']]])
Z([[6],[[7],[3,'item']],[3,'starFlag']])
Z(z[5])
Z(z[27])
Z(z[28])
Z(z[29])
Z([3,'starhalf'])
Z([[2,'+'],[1,'4e1ded46-3-'],[[7],[3,'index']]])
Z([3,'__i1__'])
Z(z[23])
Z([[2,'-'],[1,5],[[6],[[7],[3,'item']],[3,'star']]])
Z(z[25])
Z([[2,'!'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'starFlag']],[[2,'=='],[[6],[[7],[3,'item']],[3,'star']],[1,4]]]])
Z(z[5])
Z(z[27])
Z([3,'#cdcdcd'])
Z(z[29])
Z(z[30])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'4e1ded46-4-'],[[7],[3,'index']]],[1,'-']],[[7],[3,'__i1__']]])
Z([[6],[[7],[3,'$root']],[3,'g0']])
Z(z[5])
Z(z[7])
Z(z[4])
Z(z[4])
Z([3,'上划加载更多'])
Z([[7],[3,'status']])
Z([3,'4e1ded46-5'])
Z([[6],[[7],[3,'$root']],[3,'g1']])
Z(z[5])
Z(z[7])
Z([3,'http://cdn.uviewui.com/uview/empty/list.png'])
Z([3,'list'])
Z([3,'暂无数据'])
Z([3,'4e1ded46-6'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_9);return __WXML_GLOBAL__.ops_cached.$gwx0_9
}
__WXML_GLOBAL__.ops_set.$gwx0=z;
__WXML_GLOBAL__.ops_init.$gwx0=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./packageA/pages/book.wxml','./packageA/pages/detail.wxml','./packageA/pages/getLocation.wxml','./packageA/pages/index.wxml','./packageA/pages/introduce.wxml','./packageA/pages/payOrder.wxml','./packageA/pages/payStatus.wxml','./packageA/pages/productDetail.wxml','./packageA/pages/recommendations.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_1()
var oB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oD=_mz(z,'uni-icons',['bind:__l',2,'bind:tap',1,'class',2,'color',3,'data-event-opts',4,'size',5,'type',6,'vueId',7],[],e,s,gg)
_(oB,oD)
var fE=_mz(z,'view',['class',10,'style',1],[],e,s,gg)
var cF=_n('view')
_rz(z,cF,'class',12,e,s,gg)
var cI=_n('view')
_rz(z,cI,'class',13,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,14,e,s,gg)){oJ.wxVkey=1
}
var lK=_mz(z,'view',['bindtap',15,'class',1,'data-event-opts',2],[],e,s,gg)
var aL=_mz(z,'uni-icons',['bind:__l',18,'class',1,'color',2,'size',3,'type',4,'vueId',5],[],e,s,gg)
_(lK,aL)
_(cI,lK)
oJ.wxXCkey=1
_(cF,cI)
var tM=_n('view')
_rz(z,tM,'class',24,e,s,gg)
var eN=_mz(z,'dm-calendar',['bind:__l',25,'bind:dateChang',1,'bind:getDate',2,'class',3,'data-event-opts',4,'detailObj',5,'distributionProductId',6,'pageType',7,'productOnlyNo',8,'scanQRCodeFlag',9,'vueId',10],[],e,s,gg)
_(tM,eN)
var bO=_v()
_(tM,bO)
var oP=function(oR,xQ,fS,gg){
var hU=_v()
_(fS,hU)
if(_oz(z,40,oR,xQ,gg)){hU.wxVkey=1
var oV=_mz(z,'view',['bindtap',41,'class',1,'data-event-opts',2],[],oR,xQ,gg)
var cW=_mz(z,'uni-icons',['bind:__l',44,'class',1,'color',2,'size',3,'type',4,'vueId',5],[],oR,xQ,gg)
_(oV,cW)
_(hU,oV)
}
hU.wxXCkey=1
hU.wxXCkey=3
return fS
}
bO.wxXCkey=4
_2z(z,38,oP,e,s,gg,bO,'time','i','i')
var oX=_mz(z,'view',['bindtap',50,'class',1,'data-event-opts',2],[],e,s,gg)
var lY=_mz(z,'uni-icons',['bind:__l',53,'class',1,'color',2,'size',3,'type',4,'vueId',5],[],e,s,gg)
_(oX,lY)
_(tM,oX)
_(cF,tM)
var hG=_v()
_(cF,hG)
if(_oz(z,59,e,s,gg)){hG.wxVkey=1
var aZ=_v()
_(hG,aZ)
var t1=function(b3,e2,o4,gg){
var o6=_v()
_(o4,o6)
if(_oz(z,64,b3,e2,gg)){o6.wxVkey=1
var f7=_mz(z,'view',['bindtap',65,'class',1,'data-event-opts',2],[],b3,e2,gg)
var c8=_v()
_(f7,c8)
if(_oz(z,68,b3,e2,gg)){c8.wxVkey=1
}
c8.wxXCkey=1
_(o6,f7)
}
o6.wxXCkey=1
return o4
}
aZ.wxXCkey=2
_2z(z,62,t1,e,s,gg,aZ,'item','i','i')
}
else{hG.wxVkey=2
}
var oH=_v()
_(cF,oH)
if(_oz(z,69,e,s,gg)){oH.wxVkey=1
var h9=_mz(z,'view',['bindtap',70,'class',1,'data-event-opts',2],[],e,s,gg)
var o0=_mz(z,'uni-icons',['bind:__l',73,'class',1,'color',2,'size',3,'type',4,'vueId',5],[],e,s,gg)
_(h9,o0)
_(oH,h9)
}
hG.wxXCkey=1
oH.wxXCkey=1
oH.wxXCkey=3
_(fE,cF)
var cAB=_mz(z,'view',['bindtap',79,'class',1,'data-event-opts',2],[],e,s,gg)
var oBB=_mz(z,'uni-icons',['bind:__l',82,'class',1,'color',2,'size',3,'type',4,'vueId',5],[],e,s,gg)
_(cAB,oBB)
_(fE,cAB)
_(oB,fE)
var lCB=_mz(z,'uni-popup',['bind:__l',88,'class',1,'data-ref',2,'type',3,'vueId',4,'vueSlots',5],[],e,s,gg)
_(oB,lCB)
var aDB=_mz(z,'uni-popup',['bind:__l',94,'class',1,'data-ref',2,'type',3,'vueId',4,'vueSlots',5],[],e,s,gg)
var tEB=_v()
_(aDB,tEB)
var eFB=function(oHB,bGB,xIB,gg){
var fKB=_mz(z,'view',['bindtap',104,'class',1,'data-event-opts',2],[],oHB,bGB,gg)
var cLB=_v()
_(fKB,cLB)
if(_oz(z,107,oHB,bGB,gg)){cLB.wxVkey=1
}
cLB.wxXCkey=1
_(xIB,fKB)
return xIB
}
tEB.wxXCkey=2
_2z(z,102,eFB,e,s,gg,tEB,'item','j','j')
_(oB,aDB)
var hMB=_mz(z,'uni-popup',['bind:__l',108,'class',1,'data-ref',2,'type',3,'vueId',4,'vueSlots',5],[],e,s,gg)
var oNB=_v()
_(hMB,oNB)
var cOB=function(lQB,oPB,aRB,gg){
var eTB=_mz(z,'view',['bindtap',118,'class',1,'data-event-opts',2],[],lQB,oPB,gg)
var bUB=_v()
_(eTB,bUB)
if(_oz(z,121,lQB,oPB,gg)){bUB.wxVkey=1
}
var oVB=_v()
_(eTB,oVB)
if(_oz(z,122,lQB,oPB,gg)){oVB.wxVkey=1
}
bUB.wxXCkey=1
oVB.wxXCkey=1
_(aRB,eTB)
return aRB
}
oNB.wxXCkey=2
_2z(z,116,cOB,e,s,gg,oNB,'item','j','j')
_(oB,hMB)
var xWB=_mz(z,'uni-popup',['bind:__l',123,'class',1,'data-ref',2,'type',3,'vueId',4,'vueSlots',5],[],e,s,gg)
var oXB=_v()
_(xWB,oXB)
var fYB=function(h1B,cZB,o2B,gg){
var o4B=_mz(z,'view',['bindtap',133,'class',1,'data-event-opts',2],[],h1B,cZB,gg)
var l5B=_v()
_(o4B,l5B)
if(_oz(z,136,h1B,cZB,gg)){l5B.wxVkey=1
}
l5B.wxXCkey=1
_(o2B,o4B)
return o2B
}
oXB.wxXCkey=2
_2z(z,131,fYB,e,s,gg,oXB,'item','i','i')
_(oB,xWB)
var a6B=_mz(z,'uni-popup',['bind:__l',137,'class',1,'data-ref',2,'type',3,'vueId',4,'vueSlots',5],[],e,s,gg)
_(oB,a6B)
var t7B=_mz(z,'uni-popup',['bind:__l',143,'class',1,'data-ref',2,'type',3,'vueId',4,'vueSlots',5],[],e,s,gg)
_(oB,t7B)
var e8B=_mz(z,'uni-popup',['bind:__l',149,'class',1,'data-ref',2,'type',3,'vueId',4,'vueSlots',5],[],e,s,gg)
_(oB,e8B)
var b9B=_mz(z,'dm-dialog',['bind:__l',155,'bind:closeDialog',1,'class',2,'data-event-opts',3,'height',4,'isTrue',5,'title',6,'vueId',7,'vueSlots',8],[],e,s,gg)
var o0B=_v()
_(b9B,o0B)
if(_oz(z,164,e,s,gg)){o0B.wxVkey=1
}
var xAC=_v()
_(b9B,xAC)
if(_oz(z,165,e,s,gg)){xAC.wxVkey=1
}
o0B.wxXCkey=1
xAC.wxXCkey=1
_(oB,b9B)
var oBC=_mz(z,'uni-popup',['bind:__l',166,'class',1,'data-ref',2,'type',3,'vueId',4,'vueSlots',5],[],e,s,gg)
_(oB,oBC)
var fCC=_mz(z,'uni-popup',['bind:__l',172,'class',1,'data-ref',2,'type',3,'vueId',4,'vueSlots',5],[],e,s,gg)
var cDC=_v()
_(fCC,cDC)
var hEC=function(cGC,oFC,oHC,gg){
var aJC=_mz(z,'view',['bindtap',182,'class',1,'data-event-opts',2],[],cGC,oFC,gg)
var tKC=_v()
_(aJC,tKC)
if(_oz(z,185,cGC,oFC,gg)){tKC.wxVkey=1
}
var eLC=_v()
_(aJC,eLC)
if(_oz(z,186,cGC,oFC,gg)){eLC.wxVkey=1
}
tKC.wxXCkey=1
eLC.wxXCkey=1
_(oHC,aJC)
return oHC
}
cDC.wxXCkey=2
_2z(z,180,hEC,e,s,gg,cDC,'item','j','j')
_(oB,fCC)
var bMC=_mz(z,'uni-popup',['bind:__l',187,'class',1,'data-ref',2,'maskClick',3,'vueId',4,'vueSlots',5],[],e,s,gg)
_(oB,bMC)
var oNC=_mz(z,'uni-popup',['bind:__l',193,'class',1,'data-ref',2,'maskClick',3,'vueId',4,'vueSlots',5],[],e,s,gg)
_(oB,oNC)
var xC=_v()
_(oB,xC)
if(_oz(z,199,e,s,gg)){xC.wxVkey=1
var xOC=_mz(z,'ne-captcha',['bind:__l',200,'bind:verify',1,'captchaId',2,'class',3,'data-com-type',4,'data-event-opts',5,'id',6,'vueId',7,'width',8],[],e,s,gg)
_(xC,xOC)
}
var oPC=_mz(z,'dm-loading',['bind:__l',209,'class',1,'countDownNum',2,'imageIcon',3,'loadingMsg',4,'showComLoading',5,'showCountMsg',6,'vueId',7],[],e,s,gg)
_(oB,oPC)
xC.wxXCkey=1
xC.wxXCkey=3
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx0_2()
var cRC=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var hSC=_mz(z,'scroll-view',['bindscroll',2,'class',1,'data-event-opts',2,'scrollIntoView',3,'scrollY',4],[],e,s,gg)
var oTC=_mz(z,'uni-icons',['bind:__l',7,'bind:tap',1,'class',2,'color',3,'data-event-opts',4,'size',5,'type',6,'vueId',7],[],e,s,gg)
_(hSC,oTC)
var cUC=_n('view')
_rz(z,cUC,'class',15,e,s,gg)
var oVC=_v()
_(cUC,oVC)
if(_oz(z,16,e,s,gg)){oVC.wxVkey=1
}
var lWC=_mz(z,'view',['bindtap',17,'class',1,'data-event-opts',2],[],e,s,gg)
var aXC=_mz(z,'uni-icons',['bind:__l',20,'class',1,'size',2,'type',3,'vueId',4],[],e,s,gg)
_(lWC,aXC)
_(cUC,lWC)
var tYC=_mz(z,'view',['bindtap',25,'class',1,'data-event-opts',2],[],e,s,gg)
var eZC=_mz(z,'u-notice-bar',['bgColor',28,'bind:__l',1,'class',2,'color',3,'text',4,'vueId',5],[],e,s,gg)
_(tYC,eZC)
_(cUC,tYC)
oVC.wxXCkey=1
_(hSC,cUC)
var b1C=_n('view')
_rz(z,b1C,'class',34,e,s,gg)
var o2C=_v()
_(b1C,o2C)
if(_oz(z,35,e,s,gg)){o2C.wxVkey=1
var f5C=_v()
_(o2C,f5C)
if(_oz(z,36,e,s,gg)){f5C.wxVkey=1
}
f5C.wxXCkey=1
}
var c6C=_v()
_(b1C,c6C)
var h7C=function(c9C,o8C,o0C,gg){
var aBD=_mz(z,'view',['bindtap',41,'class',1,'data-event-opts',2],[],c9C,o8C,gg)
var tCD=_v()
_(aBD,tCD)
if(_oz(z,44,c9C,o8C,gg)){tCD.wxVkey=1
}
tCD.wxXCkey=1
_(o0C,aBD)
return o0C
}
c6C.wxXCkey=2
_2z(z,39,h7C,e,s,gg,c6C,'tab','index','index')
var x3C=_v()
_(b1C,x3C)
if(_oz(z,45,e,s,gg)){x3C.wxVkey=1
var eDD=_n('view')
_rz(z,eDD,'class',46,e,s,gg)
var oFD=_v()
_(eDD,oFD)
var xGD=function(fID,oHD,cJD,gg){
var oLD=_mz(z,'view',['bindtap',51,'class',1,'data-event-opts',2],[],fID,oHD,gg)
var cMD=_v()
_(oLD,cMD)
if(_oz(z,54,fID,oHD,gg)){cMD.wxVkey=1
var lOD=_n('view')
_rz(z,lOD,'class',55,fID,oHD,gg)
var aPD=_v()
_(lOD,aPD)
if(_oz(z,56,fID,oHD,gg)){aPD.wxVkey=1
}
var tQD=_mz(z,'view',['catchtap',57,'class',1,'data-event-opts',2],[],fID,oHD,gg)
var eRD=_mz(z,'uni-icons',['bind:__l',60,'class',1,'color',2,'size',3,'type',4,'vueId',5],[],fID,oHD,gg)
_(tQD,eRD)
_(lOD,tQD)
aPD.wxXCkey=1
_(cMD,lOD)
}
var oND=_v()
_(oLD,oND)
if(_oz(z,66,fID,oHD,gg)){oND.wxVkey=1
var bSD=_n('view')
_rz(z,bSD,'class',67,fID,oHD,gg)
var oTD=_v()
_(bSD,oTD)
if(_oz(z,68,fID,oHD,gg)){oTD.wxVkey=1
}
var xUD=_mz(z,'view',['catchtap',69,'class',1,'data-event-opts',2],[],fID,oHD,gg)
var oVD=_mz(z,'uni-icons',['bind:__l',72,'class',1,'color',2,'size',3,'type',4,'vueId',5],[],fID,oHD,gg)
_(xUD,oVD)
_(bSD,xUD)
oTD.wxXCkey=1
_(oND,bSD)
}
cMD.wxXCkey=1
cMD.wxXCkey=3
oND.wxXCkey=1
oND.wxXCkey=3
_(cJD,oLD)
return cJD
}
oFD.wxXCkey=4
_2z(z,49,xGD,e,s,gg,oFD,'item','i','i')
var bED=_v()
_(eDD,bED)
if(_oz(z,78,e,s,gg)){bED.wxVkey=1
var fWD=_mz(z,'uni-icons',['bind:__l',79,'bind:tap',1,'class',2,'color',3,'data-event-opts',4,'size',5,'type',6,'vueId',7],[],e,s,gg)
_(bED,fWD)
}
bED.wxXCkey=1
bED.wxXCkey=3
_(x3C,eDD)
}
var o4C=_v()
_(b1C,o4C)
if(_oz(z,87,e,s,gg)){o4C.wxVkey=1
var cXD=_n('view')
_rz(z,cXD,'class',88,e,s,gg)
var oZD=_v()
_(cXD,oZD)
var c1D=function(l3D,o2D,a4D,gg){
var e6D=_mz(z,'view',['bindtap',93,'class',1,'data-event-opts',2],[],l3D,o2D,gg)
var b7D=_n('view')
_rz(z,b7D,'class',96,l3D,o2D,gg)
var o8D=_v()
_(b7D,o8D)
if(_oz(z,97,l3D,o2D,gg)){o8D.wxVkey=1
}
var x9D=_mz(z,'view',['catchtap',98,'class',1,'data-event-opts',2],[],l3D,o2D,gg)
var o0D=_mz(z,'uni-icons',['bind:__l',101,'class',1,'color',2,'size',3,'type',4,'vueId',5],[],l3D,o2D,gg)
_(x9D,o0D)
_(b7D,x9D)
o8D.wxXCkey=1
_(e6D,b7D)
_(a4D,e6D)
return a4D
}
oZD.wxXCkey=4
_2z(z,91,c1D,e,s,gg,oZD,'item','i','i')
var hYD=_v()
_(cXD,hYD)
if(_oz(z,107,e,s,gg)){hYD.wxVkey=1
var fAE=_mz(z,'uni-icons',['bind:__l',108,'bind:tap',1,'class',2,'color',3,'data-event-opts',4,'size',5,'type',6,'vueId',7],[],e,s,gg)
_(hYD,fAE)
}
hYD.wxXCkey=1
hYD.wxXCkey=3
_(o4C,cXD)
}
var cBE=_v()
_(b1C,cBE)
var hCE=function(cEE,oDE,oFE,gg){
var aHE=_mz(z,'view',['bindtap',120,'class',1,'data-event-opts',2],[],cEE,oDE,gg)
var tIE=_n('view')
_rz(z,tIE,'class',123,cEE,oDE,gg)
var eJE=_v()
_(tIE,eJE)
if(_oz(z,124,cEE,oDE,gg)){eJE.wxVkey=1
}
var bKE=_v()
_(tIE,bKE)
if(_oz(z,125,cEE,oDE,gg)){bKE.wxVkey=1
}
var oLE=_v()
_(tIE,oLE)
if(_oz(z,126,cEE,oDE,gg)){oLE.wxVkey=1
}
eJE.wxXCkey=1
bKE.wxXCkey=1
oLE.wxXCkey=1
_(aHE,tIE)
var xME=_n('view')
_rz(z,xME,'class',127,cEE,oDE,gg)
var oNE=_v()
_(xME,oNE)
if(_oz(z,128,cEE,oDE,gg)){oNE.wxVkey=1
}
var fOE=_v()
_(xME,fOE)
if(_oz(z,129,cEE,oDE,gg)){fOE.wxVkey=1
}
var cPE=_v()
_(xME,cPE)
if(_oz(z,130,cEE,oDE,gg)){cPE.wxVkey=1
}
var hQE=_v()
_(xME,hQE)
if(_oz(z,131,cEE,oDE,gg)){hQE.wxVkey=1
}
var oRE=_v()
_(xME,oRE)
if(_oz(z,132,cEE,oDE,gg)){oRE.wxVkey=1
}
var cSE=_v()
_(xME,cSE)
if(_oz(z,133,cEE,oDE,gg)){cSE.wxVkey=1
}
var oTE=_n('view')
_rz(z,oTE,'class',134,cEE,oDE,gg)
var lUE=_v()
_(oTE,lUE)
if(_oz(z,135,cEE,oDE,gg)){lUE.wxVkey=1
}
var aVE=_v()
_(oTE,aVE)
if(_oz(z,136,cEE,oDE,gg)){aVE.wxVkey=1
}
var tWE=_v()
_(oTE,tWE)
if(_oz(z,137,cEE,oDE,gg)){tWE.wxVkey=1
}
lUE.wxXCkey=1
aVE.wxXCkey=1
tWE.wxXCkey=1
_(xME,oTE)
oNE.wxXCkey=1
fOE.wxXCkey=1
cPE.wxXCkey=1
hQE.wxXCkey=1
oRE.wxXCkey=1
cSE.wxXCkey=1
_(aHE,xME)
_(oFE,aHE)
return oFE
}
cBE.wxXCkey=2
_2z(z,118,hCE,e,s,gg,cBE,'item','index','index')
var eXE=_mz(z,'u-loadmore',['bind:__l',138,'class',1,'color',2,'dashed',3,'fontSize',4,'line',5,'marginTop',6,'status',7,'vueId',8],[],e,s,gg)
_(b1C,eXE)
o2C.wxXCkey=1
x3C.wxXCkey=1
x3C.wxXCkey=3
o4C.wxXCkey=1
o4C.wxXCkey=3
_(hSC,b1C)
_(cRC,hSC)
var bYE=_mz(z,'view',['bindtap',147,'class',1,'data-event-opts',2],[],e,s,gg)
var oZE=_v()
_(bYE,oZE)
if(_oz(z,150,e,s,gg)){oZE.wxVkey=1
}
var x1E=_v()
_(bYE,x1E)
if(_oz(z,151,e,s,gg)){x1E.wxVkey=1
}
var o2E=_v()
_(bYE,o2E)
if(_oz(z,152,e,s,gg)){o2E.wxVkey=1
}
var f3E=_v()
_(bYE,f3E)
if(_oz(z,153,e,s,gg)){f3E.wxVkey=1
}
oZE.wxXCkey=1
x1E.wxXCkey=1
o2E.wxXCkey=1
f3E.wxXCkey=1
_(cRC,bYE)
var c4E=_mz(z,'uni-popup',['bind:__l',154,'class',1,'data-ref',2,'type',3,'vueId',4,'vueSlots',5],[],e,s,gg)
var h5E=_v()
_(c4E,h5E)
if(_oz(z,160,e,s,gg)){h5E.wxVkey=1
}
h5E.wxXCkey=1
_(cRC,c4E)
var o6E=_mz(z,'uni-popup',['bind:__l',161,'class',1,'data-ref',2,'type',3,'vueId',4,'vueSlots',5],[],e,s,gg)
_(cRC,o6E)
var c7E=_mz(z,'uni-popup',['bind:__l',167,'class',1,'data-ref',2,'type',3,'vueId',4,'vueSlots',5],[],e,s,gg)
_(cRC,c7E)
var o8E=_mz(z,'uni-popup',['bind:__l',173,'class',1,'data-ref',2,'type',3,'vueId',4,'vueSlots',5],[],e,s,gg)
_(cRC,o8E)
var l9E=_mz(z,'uni-popup',['bind:__l',179,'class',1,'data-ref',2,'type',3,'vueId',4,'vueSlots',5],[],e,s,gg)
_(cRC,l9E)
var a0E=_mz(z,'dm-coupon',['bind:__l',185,'bind:closeCoupon',1,'class',2,'data-event-opts',3,'extensionPage',4,'scenicSpotsId',5,'showCouponList',6,'vueId',7],[],e,s,gg)
_(cRC,a0E)
_(r,cRC)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx0_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx0_4()
var bCF=_mz(z,'scroll-view',['bindscroll',0,'class',1,'data-event-opts',1,'scrollIntoView',2,'scrollY',3],[],e,s,gg)
var xEF=_mz(z,'uni-icons',['bind:__l',5,'bind:tap',1,'class',2,'color',3,'data-event-opts',4,'size',5,'type',6,'vueId',7],[],e,s,gg)
_(bCF,xEF)
var oFF=_mz(z,'swiper',['bindchange',13,'circular',1,'class',2,'data-event-opts',3,'nextMargin',4,'previousMargin',5,'style',6],[],e,s,gg)
var fGF=_v()
_(oFF,fGF)
var cHF=function(oJF,hIF,cKF,gg){
var lMF=_mz(z,'view',['bindtap',24,'class',1,'data-event-opts',2],[],oJF,hIF,gg)
var aNF=_v()
_(lMF,aNF)
if(_oz(z,27,oJF,hIF,gg)){aNF.wxVkey=1
}
var tOF=_v()
_(lMF,tOF)
if(_oz(z,28,oJF,hIF,gg)){tOF.wxVkey=1
}
aNF.wxXCkey=1
tOF.wxXCkey=1
_(cKF,lMF)
return cKF
}
fGF.wxXCkey=2
_2z(z,22,cHF,e,s,gg,fGF,'item','index','index')
_(bCF,oFF)
var oDF=_v()
_(bCF,oDF)
if(_oz(z,29,e,s,gg)){oDF.wxVkey=1
}
var ePF=_n('view')
_rz(z,ePF,'class',30,e,s,gg)
var oRF=_v()
_(ePF,oRF)
var xSF=function(fUF,oTF,cVF,gg){
var oXF=_mz(z,'view',['bindtap',35,'class',1,'data-event-opts',2],[],fUF,oTF,gg)
var cYF=_n('view')
_rz(z,cYF,'class',38,fUF,oTF,gg)
var l1F=_v()
_(cYF,l1F)
var a2F=function(e4F,t3F,b5F,gg){
var x7F=_mz(z,'uni-icons',['bind:__l',43,'class',1,'color',2,'size',3,'type',4,'vueId',5],[],e4F,t3F,gg)
_(b5F,x7F)
return b5F
}
l1F.wxXCkey=4
_2z(z,41,a2F,fUF,oTF,gg,l1F,'i','__i0__','*this')
var oZF=_v()
_(cYF,oZF)
if(_oz(z,49,fUF,oTF,gg)){oZF.wxVkey=1
var o8F=_mz(z,'uni-icons',['bind:__l',50,'class',1,'color',2,'size',3,'type',4,'vueId',5],[],fUF,oTF,gg)
_(oZF,o8F)
}
var f9F=_v()
_(cYF,f9F)
var c0F=function(oBG,hAG,cCG,gg){
var lEG=_v()
_(cCG,lEG)
if(_oz(z,60,oBG,hAG,gg)){lEG.wxVkey=1
var aFG=_mz(z,'uni-icons',['bind:__l',61,'class',1,'color',2,'size',3,'type',4,'vueId',5],[],oBG,hAG,gg)
_(lEG,aFG)
}
lEG.wxXCkey=1
lEG.wxXCkey=3
return cCG
}
f9F.wxXCkey=4
_2z(z,58,c0F,fUF,oTF,gg,f9F,'i','__i1__','*this')
oZF.wxXCkey=1
oZF.wxXCkey=3
_(oXF,cYF)
_(cVF,oXF)
return cVF
}
oRF.wxXCkey=4
_2z(z,33,xSF,e,s,gg,oRF,'item','index','index')
var bQF=_v()
_(ePF,bQF)
if(_oz(z,67,e,s,gg)){bQF.wxVkey=1
var tGG=_mz(z,'u-loadmore',['bind:__l',68,'class',1,'dashed',2,'line',3,'loadmoreText',4,'status',5,'vueId',6],[],e,s,gg)
_(bQF,tGG)
}
else{bQF.wxVkey=2
var eHG=_v()
_(bQF,eHG)
if(_oz(z,75,e,s,gg)){eHG.wxVkey=1
var bIG=_mz(z,'u-empty',['bind:__l',76,'class',1,'icon',2,'mode',3,'text',4,'vueId',5],[],e,s,gg)
_(eHG,bIG)
}
eHG.wxXCkey=1
eHG.wxXCkey=3
}
bQF.wxXCkey=1
bQF.wxXCkey=3
bQF.wxXCkey=3
_(bCF,ePF)
oDF.wxXCkey=1
_(r,bCF)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx0_5()
var xKG=_v()
_(r,xKG)
if(_oz(z,0,e,s,gg)){xKG.wxVkey=1
}
xKG.wxXCkey=1
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx0_6()
var fMG=_n('view')
_rz(z,fMG,'class',0,e,s,gg)
var cNG=_v()
_(fMG,cNG)
if(_oz(z,1,e,s,gg)){cNG.wxVkey=1
}
var hOG=_v()
_(fMG,hOG)
if(_oz(z,2,e,s,gg)){hOG.wxVkey=1
}
var oPG=_v()
_(fMG,oPG)
if(_oz(z,3,e,s,gg)){oPG.wxVkey=1
}
cNG.wxXCkey=1
hOG.wxXCkey=1
oPG.wxXCkey=1
_(r,fMG)
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx0_7()
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx0_8()
var lSG=_n('view')
_rz(z,lSG,'class',0,e,s,gg)
var eVG=_mz(z,'scroll-view',['bindscroll',1,'class',1,'data-event-opts',2,'scrollIntoView',3,'scrollY',4],[],e,s,gg)
var bWG=_mz(z,'uni-icons',['bind:__l',6,'bind:tap',1,'class',2,'color',3,'data-event-opts',4,'size',5,'type',6,'vueId',7],[],e,s,gg)
_(eVG,bWG)
var oXG=_n('view')
_rz(z,oXG,'class',14,e,s,gg)
var xYG=_v()
_(oXG,xYG)
if(_oz(z,15,e,s,gg)){xYG.wxVkey=1
}
var c2G=_v()
_(oXG,c2G)
var h3G=function(c5G,o4G,o6G,gg){
var a8G=_mz(z,'view',['bindtap',20,'class',1,'data-event-opts',2],[],c5G,o4G,gg)
var t9G=_v()
_(a8G,t9G)
if(_oz(z,23,c5G,o4G,gg)){t9G.wxVkey=1
}
t9G.wxXCkey=1
_(o6G,a8G)
return o6G
}
c2G.wxXCkey=2
_2z(z,18,h3G,e,s,gg,c2G,'tab','index','index')
var oZG=_v()
_(oXG,oZG)
if(_oz(z,24,e,s,gg)){oZG.wxVkey=1
}
var f1G=_v()
_(oXG,f1G)
if(_oz(z,25,e,s,gg)){f1G.wxVkey=1
}
xYG.wxXCkey=1
oZG.wxXCkey=1
f1G.wxXCkey=1
_(eVG,oXG)
_(lSG,eVG)
var aTG=_v()
_(lSG,aTG)
if(_oz(z,26,e,s,gg)){aTG.wxVkey=1
}
var tUG=_v()
_(lSG,tUG)
if(_oz(z,27,e,s,gg)){tUG.wxVkey=1
var e0G=_mz(z,'dm-coupon',['bind:__l',28,'bind:closeCoupon',1,'class',2,'data-event-opts',3,'extensionPage',4,'vueId',5],[],e,s,gg)
_(tUG,e0G)
}
aTG.wxXCkey=1
tUG.wxXCkey=1
tUG.wxXCkey=3
_(r,lSG)
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx0_9()
var oBH=_mz(z,'scroll-view',['bindscroll',0,'class',1,'data-event-opts',1,'scrollIntoView',2,'scrollY',3],[],e,s,gg)
var xCH=_mz(z,'uni-icons',['bind:__l',5,'bind:tap',1,'class',2,'color',3,'data-event-opts',4,'size',5,'type',6,'vueId',7],[],e,s,gg)
_(oBH,xCH)
var oDH=_n('view')
_rz(z,oDH,'class',13,e,s,gg)
var cFH=_v()
_(oDH,cFH)
var hGH=function(cIH,oHH,oJH,gg){
var aLH=_mz(z,'view',['bindtap',18,'class',1,'data-event-opts',2],[],cIH,oHH,gg)
var tMH=_n('view')
_rz(z,tMH,'class',21,cIH,oHH,gg)
var bOH=_v()
_(tMH,bOH)
var oPH=function(oRH,xQH,fSH,gg){
var hUH=_mz(z,'uni-icons',['bind:__l',26,'class',1,'color',2,'size',3,'type',4,'vueId',5],[],oRH,xQH,gg)
_(fSH,hUH)
return fSH
}
bOH.wxXCkey=4
_2z(z,24,oPH,cIH,oHH,gg,bOH,'i','__i0__','*this')
var eNH=_v()
_(tMH,eNH)
if(_oz(z,32,cIH,oHH,gg)){eNH.wxVkey=1
var oVH=_mz(z,'uni-icons',['bind:__l',33,'class',1,'color',2,'size',3,'type',4,'vueId',5],[],cIH,oHH,gg)
_(eNH,oVH)
}
var cWH=_v()
_(tMH,cWH)
var oXH=function(aZH,lYH,t1H,gg){
var b3H=_v()
_(t1H,b3H)
if(_oz(z,43,aZH,lYH,gg)){b3H.wxVkey=1
var o4H=_mz(z,'uni-icons',['bind:__l',44,'class',1,'color',2,'size',3,'type',4,'vueId',5],[],aZH,lYH,gg)
_(b3H,o4H)
}
b3H.wxXCkey=1
b3H.wxXCkey=3
return t1H
}
cWH.wxXCkey=4
_2z(z,41,oXH,cIH,oHH,gg,cWH,'i','__i1__','*this')
eNH.wxXCkey=1
eNH.wxXCkey=3
_(aLH,tMH)
_(oJH,aLH)
return oJH
}
cFH.wxXCkey=4
_2z(z,16,hGH,e,s,gg,cFH,'item','index','index')
var fEH=_v()
_(oDH,fEH)
if(_oz(z,50,e,s,gg)){fEH.wxVkey=1
var x5H=_mz(z,'u-loadmore',['bind:__l',51,'class',1,'dashed',2,'line',3,'loadmoreText',4,'status',5,'vueId',6],[],e,s,gg)
_(fEH,x5H)
}
else{fEH.wxVkey=2
var o6H=_v()
_(fEH,o6H)
if(_oz(z,58,e,s,gg)){o6H.wxVkey=1
var f7H=_mz(z,'u-empty',['bind:__l',59,'class',1,'icon',2,'mode',3,'text',4,'vueId',5],[],e,s,gg)
_(o6H,f7H)
}
o6H.wxXCkey=1
o6H.wxXCkey=3
}
fEH.wxXCkey=1
fEH.wxXCkey=3
fEH.wxXCkey=3
_(oBH,oDH)
_(r,oBH)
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
	__wxAppCode__['packageA/pages/book.json'] = {"navigationBarTitleText":"填写订单","navigationStyle":"custom","enablePullDownRefresh":false,"usingComponents":{"uni-icons":"/uni_modules/uni-icons/components/uni-icons/uni-icons","dm-calendar":"/components/dm-calendar/dm-calendar","uni-popup":"/uni_modules/uni-popup/components/uni-popup/uni-popup","dm-dialog":"/components/dm-dialog/dm-dialog","dm-loading":"/components/dm-loading/index","ne-captcha":"plugin://wxb7c8f9ea9ceb4663/ne-captcha"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packageA/pages/book.wxml'] = [$gwx0, './packageA/pages/book.wxml'];else __wxAppCode__['packageA/pages/book.wxml'] = $gwx0( './packageA/pages/book.wxml' );
		__wxAppCode__['packageA/pages/detail.json'] = {"navigationBarTitleText":"景点详情","navigationStyle":"custom","enablePullDownRefresh":false,"usingComponents":{"uni-icons":"/uni_modules/uni-icons/components/uni-icons/uni-icons","u-notice-bar":"/uni_modules/uview-ui/components/u-notice-bar/u-notice-bar","u-loadmore":"/uni_modules/uview-ui/components/u-loadmore/u-loadmore","uni-popup":"/uni_modules/uni-popup/components/uni-popup/uni-popup","dm-coupon":"/components/dm-coupon/dm-coupon"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packageA/pages/detail.wxml'] = [$gwx0, './packageA/pages/detail.wxml'];else __wxAppCode__['packageA/pages/detail.wxml'] = $gwx0( './packageA/pages/detail.wxml' );
		__wxAppCode__['packageA/pages/getLocation.json'] = {"navigationBarTitleText":"位置信息","enablePullDownRefresh":false,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packageA/pages/getLocation.wxml'] = [$gwx0, './packageA/pages/getLocation.wxml'];else __wxAppCode__['packageA/pages/getLocation.wxml'] = $gwx0( './packageA/pages/getLocation.wxml' );
		__wxAppCode__['packageA/pages/index.json'] = {"navigationBarTitleText":"雪山票务","navigationStyle":"custom","enablePullDownRefresh":false,"usingComponents":{"uni-icons":"/uni_modules/uni-icons/components/uni-icons/uni-icons","u-loadmore":"/uni_modules/uview-ui/components/u-loadmore/u-loadmore","u-empty":"/uni_modules/uview-ui/components/u-empty/u-empty"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packageA/pages/index.wxml'] = [$gwx0, './packageA/pages/index.wxml'];else __wxAppCode__['packageA/pages/index.wxml'] = $gwx0( './packageA/pages/index.wxml' );
		__wxAppCode__['packageA/pages/introduce.json'] = {"navigationBarTitleText":"景点介绍","enablePullDownRefresh":false,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packageA/pages/introduce.wxml'] = [$gwx0, './packageA/pages/introduce.wxml'];else __wxAppCode__['packageA/pages/introduce.wxml'] = $gwx0( './packageA/pages/introduce.wxml' );
		__wxAppCode__['packageA/pages/payOrder.json'] = {"navigationBarTitleText":"支付订单","enablePullDownRefresh":false,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packageA/pages/payOrder.wxml'] = [$gwx0, './packageA/pages/payOrder.wxml'];else __wxAppCode__['packageA/pages/payOrder.wxml'] = $gwx0( './packageA/pages/payOrder.wxml' );
		__wxAppCode__['packageA/pages/payStatus.json'] = {"navigationBarTitleText":"支付结果","enablePullDownRefresh":false,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packageA/pages/payStatus.wxml'] = [$gwx0, './packageA/pages/payStatus.wxml'];else __wxAppCode__['packageA/pages/payStatus.wxml'] = $gwx0( './packageA/pages/payStatus.wxml' );
		__wxAppCode__['packageA/pages/productDetail.json'] = {"navigationBarTitleText":"产品详情","enablePullDownRefresh":false,"navigationStyle":"custom","usingComponents":{"uni-icons":"/uni_modules/uni-icons/components/uni-icons/uni-icons","dm-coupon":"/components/dm-coupon/dm-coupon"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packageA/pages/productDetail.wxml'] = [$gwx0, './packageA/pages/productDetail.wxml'];else __wxAppCode__['packageA/pages/productDetail.wxml'] = $gwx0( './packageA/pages/productDetail.wxml' );
		__wxAppCode__['packageA/pages/recommendations.json'] = {"navigationBarTitleText":"热门推荐","navigationStyle":"custom","enablePullDownRefresh":false,"usingComponents":{"uni-icons":"/uni_modules/uni-icons/components/uni-icons/uni-icons","u-loadmore":"/uni_modules/uview-ui/components/u-loadmore/u-loadmore","u-empty":"/uni_modules/uview-ui/components/u-empty/u-empty"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packageA/pages/recommendations.wxml'] = [$gwx0, './packageA/pages/recommendations.wxml'];else __wxAppCode__['packageA/pages/recommendations.wxml'] = $gwx0( './packageA/pages/recommendations.wxml' );
	
	__wxRoute = 'packageA/pages/recommendations';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packageA/pages/recommendations.js';	define("packageA/pages/recommendations.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(global.webpackJsonp=global.webpackJsonp||[]).push([["packageA/pages/recommendations"],{294:function(t,e,n){"use strict";(function(t,e){var i=n(4);n(26),i(n(25));var o=i(n(295));t.__webpack_require_UNI_MP_PLUGIN__=n,e(o.default)}).call(this,n(1).default,n(2).createPage)},295:function(t,e,n){"use strict";n.r(e);var i=n(296),o=n(298);for(var a in o)["default"].indexOf(a)<0&&function(t){n.d(e,t,(function(){return o[t]}))}(a);n(300);var r=n(40),c=Object(r.default)(o.default,i.render,i.staticRenderFns,!1,null,"0f4190c9",null,!1,i.components,void 0);c.options.__file="packageA/pages/recommendations.vue",e.default=c.exports},296:function(t,e,n){"use strict";n.r(e);var i=n(297);n.d(e,"render",(function(){return i.render})),n.d(e,"staticRenderFns",(function(){return i.staticRenderFns})),n.d(e,"recyclableRender",(function(){return i.recyclableRender})),n.d(e,"components",(function(){return i.components}))},297:function(t,e,n){"use strict";var i;n.r(e),n.d(e,"render",(function(){return o})),n.d(e,"staticRenderFns",(function(){return r})),n.d(e,"recyclableRender",(function(){return a})),n.d(e,"components",(function(){return i}));try{i={uniIcons:function(){return Promise.all([n.e("common/vendor"),n.e("uni_modules/uni-icons/components/uni-icons/uni-icons")]).then(n.bind(null,1056))},uLoadmore:function(){return Promise.all([n.e("common/vendor"),n.e("uni_modules/uview-ui/components/u-loadmore/u-loadmore")]).then(n.bind(null,1083))},uEmpty:function(){return Promise.all([n.e("common/vendor"),n.e("uni_modules/uview-ui/components/u-empty/u-empty")]).then(n.bind(null,1091))}}}catch(t){if(-1===t.message.indexOf("Cannot find module")||-1===t.message.indexOf(".vue"))throw t;console.error(t.message),console.error("1. 排查组件名称拼写是否正确"),console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"),console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件")}var o=function(){var t=this,e=(t.$createElement,t._self._c,t.__get_style([t.styleColor])),n=!t.loading&&t.ticketList&&t.ticketList.length>1&&t.page>=1,i=n?null:!t.loading&&t.ticketList&&0==t.ticketList.length;t.$mp.data=Object.assign({},{$root:{s0:e,g0:n,g1:i}})},a=!1,r=[];o._withStripped=!0},298:function(t,e,n){"use strict";n.r(e);var i=n(299),o=n.n(i);for(var a in i)["default"].indexOf(a)<0&&function(t){n.d(e,t,(function(){return i[t]}))}(a);e.default=o.a},299:function(t,e,n){"use strict";(function(t){Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var i=n(33),o=n(30),a=o.formatTime,r=o.getCurLocation,c=o.distanceByLnglat,s=n(35).mark,u=n(36),d=n(275),l={components:{},data:function(){return{h5ip:s.imgServer+"/weChatPic",titleFlag:!1,scrollTop:0,scrollViewId:"",statusBarHeight:0,navHeight:0,titleHeight:0,curPoint:"",imgUrl:"https://cube.elemecdn.com/6/94/4d3ea53c084bad6931a56d5158a48jpeg.jpeg",swiperCurrent:0,recommondList:[],ticketList:[],loading:!1,status:"loadmore",page:1,pageCount:0,pagesize:10}},onLoad:function(){this.titleFlag=!0,this.navHeight=this.GLOBAL.navHeight+"px",this.statusBarHeight=this.GLOBAL.statusBarHeight+"px",this.titleHeight=this.GLOBAL.navHeight+this.GLOBAL.statusBarHeight+"px";var t=this;r().then((function(e){var n=d.transform([e.longitude,e.latitude],d.BD09,d.GCJ02);t.curPoint={longitude:n[0],latitude:n[1]},t.getRecommondList(),t.getTicketList()})).catch((function(e){t.getRecommondList(),t.getTicketList()}))},onShow:function(){},onReachBottom:function(){this.page<this.pageCount?(this.page+=1,this.status="loading",this.getTicketList()):this.status="nomore"},methods:{scroll:function(t){this.scrollTop=t.detail.scrollTop,this.scrollViewId=""},getRecommondList:function(){var t=this;u.loading();var e=a(new Date,"yyyy-MM-dd"),n={platform:s.platform,date:e,productFlag:"N"},o=this.curPoint;(0,i.findRecommendScenicSpot)(n).then((function(e){u.hideLoading(),e.data?t.recommondList=e.data.map((function(t){var e=t.latiLongitude.split(","),n=e[1],i=e[0];return o&&(t.distance=c(o.longitude,o.latitude,i,n)),t.picturePathList&&t.picturePathList.length>0&&(t.url=t.picturePathList[0].picturePath),t})):t.recommondList=[]})).catch((function(){u.hideLoading()}))},getTicketList:function(){var t=this;this.loading=!0;var e={pagesize:this.pagesize,page:this.page,date:a(new Date,"yyyy-MM-dd"),platform:s.platform,scenicSpotsShortName:"",productFlag:"N",apiResultCode:"0"},n=this.curPoint;(0,i.findCooperativeScenicSpotAndProduct)(e).then((function(e){if(t.loading=!1,e.data&&e.data.cooperativeScenicSpotAndProductList){var i=e.data.cooperativeScenicSpotAndProductList.filter((function(t){return"景点联票"!=t.scenicSpotsShortName})).map((function(t){var e=t.latiLongitude.split(","),i=e[1],o=e[0];return n&&(t.distance=c(n.longitude,n.latitude,o,i)),t.picturePathList&&t.picturePathList.length>0&&(t.url=t.picturePathList[0].picturePath),t.star=Math.floor(1*t.score/2),t.starFlag=t.star<1*t.score/2,t}));t.ticketList=t.ticketList.concat(i),t.pageCount=e.data.pageCount,t.page!=t.pageCount?t.status="loadmore":t.status="nomore"}else t.ticketList=t.ticketList,t.pageCount=e.data.pageCount,t.status="nomore"}))},toDetail:function(e){t.navigateTo({url:"/packageA/pages/detail?destinationID="+e.destinationID+"&scenicSpotsId="+e.scenicSpotsId})},clickTab:function(t){this.scrollViewId="anchorId_1"},swiperChange:function(t){this.setData({swiperCurrent:t.detail.current})},back:function(){1==getCurrentPages().length?t.redirectTo({url:"/pages/home/home"}):t.navigateBack({delta:1})}}};e.default=l}).call(this,n(2).default)},300:function(t,e,n){"use strict";n.r(e);var i=n(301),o=n.n(i);for(var a in i)["default"].indexOf(a)<0&&function(t){n.d(e,t,(function(){return i[t]}))}(a);e.default=o.a},301:function(t,e,n){}},[[294,"common/runtime","common/vendor"]]]); 
 			}); 	require("packageA/pages/recommendations.js");
 		__wxRoute = 'packageA/pages/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packageA/pages/index.js';	define("packageA/pages/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(global.webpackJsonp=global.webpackJsonp||[]).push([["packageA/pages/index"],{302:function(t,e,n){"use strict";(function(t,e){var i=n(4);n(26),i(n(25));var o=i(n(303));t.__webpack_require_UNI_MP_PLUGIN__=n,e(o.default)}).call(this,n(1).default,n(2).createPage)},303:function(t,e,n){"use strict";n.r(e);var i=n(304),o=n(306);for(var a in o)["default"].indexOf(a)<0&&function(t){n.d(e,t,(function(){return o[t]}))}(a);n(308);var c=n(40),r=Object(c.default)(o.default,i.render,i.staticRenderFns,!1,null,"0f9e92fe",null,!1,i.components,void 0);r.options.__file="packageA/pages/index.vue",e.default=r.exports},304:function(t,e,n){"use strict";n.r(e);var i=n(305);n.d(e,"render",(function(){return i.render})),n.d(e,"staticRenderFns",(function(){return i.staticRenderFns})),n.d(e,"recyclableRender",(function(){return i.recyclableRender})),n.d(e,"components",(function(){return i.components}))},305:function(t,e,n){"use strict";var i;n.r(e),n.d(e,"render",(function(){return o})),n.d(e,"staticRenderFns",(function(){return c})),n.d(e,"recyclableRender",(function(){return a})),n.d(e,"components",(function(){return i}));try{i={uniIcons:function(){return Promise.all([n.e("common/vendor"),n.e("uni_modules/uni-icons/components/uni-icons/uni-icons")]).then(n.bind(null,1056))},uLoadmore:function(){return Promise.all([n.e("common/vendor"),n.e("uni_modules/uview-ui/components/u-loadmore/u-loadmore")]).then(n.bind(null,1083))},uEmpty:function(){return Promise.all([n.e("common/vendor"),n.e("uni_modules/uview-ui/components/u-empty/u-empty")]).then(n.bind(null,1091))}}}catch(t){if(-1===t.message.indexOf("Cannot find module")||-1===t.message.indexOf(".vue"))throw t;console.error(t.message),console.error("1. 排查组件名称拼写是否正确"),console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"),console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件")}var o=function(){var t=this,e=(t.$createElement,t._self._c,t.__get_style([t.styleColor])),n=!t.loading&&t.ticketList&&t.ticketList.length>1&&t.page>=1,i=n?null:!t.loading&&t.ticketList&&0==t.ticketList.length;t.$mp.data=Object.assign({},{$root:{s0:e,g0:n,g1:i}})},a=!1,c=[];o._withStripped=!0},306:function(t,e,n){"use strict";n.r(e);var i=n(307),o=n.n(i);for(var a in i)["default"].indexOf(a)<0&&function(t){n.d(e,t,(function(){return i[t]}))}(a);e.default=o.a},307:function(t,e,n){"use strict";(function(t){Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var i=n(33),o=n(176),a=n(30),c=a.formatTime,r=a.getCurLocation,s=a.distanceByLnglat,u=n(36),d=n(35).mark,l=n(275),p=n(37),f=(p.pagePoint,p.btnPoint),g={components:{},data:function(){return{h5ip:d.imgServer+"/weChatPic",titleFlag:!1,scrollTop:0,scrollViewId:"",statusBarHeight:0,navHeight:0,titleHeight:0,curPoint:"",imgUrl:"https://cube.elemecdn.com/6/94/4d3ea53c084bad6931a56d5158a48jpeg.jpeg",swiperCurrent:0,recommondList:[],ticketList:[],loading:!1,status:"loadmore",page:1,pageCount:0,pagesize:10}},onLoad:function(){this.titleFlag=!0,this.navHeight=this.GLOBAL.navHeight+"px",this.statusBarHeight=this.GLOBAL.statusBarHeight+"px",this.titleHeight=this.GLOBAL.navHeight+this.GLOBAL.statusBarHeight+"px";var t=this;r().then((function(e){var n=l.transform([e.longitude,e.latitude],l.BD09,l.GCJ02);t.curPoint={longitude:n[0],latitude:n[1]},t.getRecommondList(),t.getTicketList()})).catch((function(e){t.getRecommondList(),t.getTicketList()}))},onShow:function(){},onReachBottom:function(){this.page<this.pageCount?(this.page+=1,this.status="loading",this.getTicketList()):this.status="nomore"},methods:{scroll:function(t){this.scrollTop=t.detail.scrollTop,this.scrollViewId=""},getRecommondList:function(){var t=this;u.loading();var e=c(new Date,"yyyy-MM-dd"),n={platform:d.platform,date:e,productFlag:"N"},o=this.curPoint;(0,i.findRecommendScenicSpot)(n).then((function(e){u.hideLoading(),e.data?t.recommondList=e.data.map((function(t){var e=t.latiLongitude.split(","),n=e[1],i=e[0];return o&&(t.distance=s(o.longitude,o.latitude,i,n)),t.picturePathList&&t.picturePathList.length>0&&(t.url=t.picturePathList[0].picturePath),t})):t.recommondList=[]})).catch((function(){u.hideLoading()}))},getTicketList:function(){var t=this;this.loading=!0;var e={pagesize:this.pagesize,page:this.page,date:c(new Date,"yyyy-MM-dd"),platform:d.platform,scenicSpotsShortName:"",productFlag:"N",apiResultCode:"0"},n=this.curPoint;(0,i.findCooperativeScenicSpotAndProduct)(e).then((function(e){if(t.loading=!1,e.data&&e.data.cooperativeScenicSpotAndProductList){var i=e.data.cooperativeScenicSpotAndProductList.filter((function(t){return"景点联票"!=t.scenicSpotsShortName})).map((function(t){var e=t.latiLongitude.split(","),i=e[1],o=e[0];return n&&(t.distance=s(n.longitude,n.latitude,o,i)),t.picturePathList&&t.picturePathList.length>0&&(t.url=t.picturePathList[0].picturePath),t.star=Math.floor(1*t.score/2),t.starFlag=t.star<1*t.score/2,t}));t.ticketList=t.ticketList.concat(i),t.pageCount=e.data.pageCount,t.page!=t.pageCount?t.status="loadmore":t.status="nomore"}else t.ticketList=t.ticketList,t.pageCount=e.data.pageCount,t.status="nomore"}))},toDetail:function(e){t.navigateTo({url:"/packageA/pages/detail?destinationID="+e.destinationID+"&scenicSpotsId="+e.scenicSpotsId+"&couponId="+e.couponId}),this.getTrafficStatistics(e.scenicSpotsId)},getTrafficStatistics:function(t){var e={scenicSpotsId:t,visitItemId:f.point2};(0,o.acquire)(e).then((function(t){console.log("景点流量统计",t)}))},clickTab:function(t){this.scrollViewId="anchorId_1"},swiperChange:function(t){this.setData({swiperCurrent:t.detail.current})},back:function(){1==getCurrentPages().length?t.redirectTo({url:"/pages/home/home"}):t.navigateBack({delta:1})}}};e.default=g}).call(this,n(2).default)},308:function(t,e,n){"use strict";n.r(e);var i=n(309),o=n.n(i);for(var a in i)["default"].indexOf(a)<0&&function(t){n.d(e,t,(function(){return i[t]}))}(a);e.default=o.a},309:function(t,e,n){}},[[302,"common/runtime","common/vendor"]]]); 
 			}); 	require("packageA/pages/index.js");
 		__wxRoute = 'packageA/pages/detail';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packageA/pages/detail.js';	define("packageA/pages/detail.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(global.webpackJsonp=global.webpackJsonp||[]).push([["packageA/pages/detail"],{310:function(e,t,i){"use strict";(function(e,t){var n=i(4);i(26),n(i(25));var o=n(i(311));e.__webpack_require_UNI_MP_PLUGIN__=i,t(o.default)}).call(this,i(1).default,i(2).createPage)},311:function(e,t,i){"use strict";i.r(t);var n=i(312),o=i(314);for(var s in o)["default"].indexOf(s)<0&&function(e){i.d(t,e,(function(){return o[e]}))}(s);i(317);var c=i(40),r=Object(c.default)(o.default,n.render,n.staticRenderFns,!1,null,"b38dad9c",null,!1,n.components,void 0);r.options.__file="packageA/pages/detail.vue",t.default=r.exports},312:function(e,t,i){"use strict";i.r(t);var n=i(313);i.d(t,"render",(function(){return n.render})),i.d(t,"staticRenderFns",(function(){return n.staticRenderFns})),i.d(t,"recyclableRender",(function(){return n.recyclableRender})),i.d(t,"components",(function(){return n.components}))},313:function(e,t,i){"use strict";var n;i.r(t),i.d(t,"render",(function(){return o})),i.d(t,"staticRenderFns",(function(){return c})),i.d(t,"recyclableRender",(function(){return s})),i.d(t,"components",(function(){return n}));try{n={uniIcons:function(){return Promise.all([i.e("common/vendor"),i.e("uni_modules/uni-icons/components/uni-icons/uni-icons")]).then(i.bind(null,1056))},uNoticeBar:function(){return Promise.all([i.e("common/vendor"),i.e("uni_modules/uview-ui/components/u-notice-bar/u-notice-bar")]).then(i.bind(null,1107))},uLoadmore:function(){return Promise.all([i.e("common/vendor"),i.e("uni_modules/uview-ui/components/u-loadmore/u-loadmore")]).then(i.bind(null,1083))},uniPopup:function(){return i.e("uni_modules/uni-popup/components/uni-popup/uni-popup").then(i.bind(null,1064))},dmCoupon:function(){return Promise.all([i.e("common/vendor"),i.e("components/dm-coupon/dm-coupon")]).then(i.bind(null,1115))}}}catch(e){if(-1===e.message.indexOf("Cannot find module")||-1===e.message.indexOf(".vue"))throw e;console.error(e.message),console.error("1. 排查组件名称拼写是否正确"),console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"),console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件")}var o=function(){var e=this,t=(e.$createElement,e._self._c,e.__get_style([e.styleColor])),i=e.imgList.length,n=e.ticketObj.themeTypeList&&e.ticketObj.themeTypeList.length>0,o=e.adList.length,s=o>0?e.adList.length:null,c=e.doublelTicketArr.length,r=c>0?e.__map(e.doublelTicketArr,(function(t,i){return{$orig:e.__get_orig(t),g5:i<4&&t.popularizeLableList?t.popularizeLableList.join(" | "):null,g6:i>=4&&e.groupExpan&&t.popularizeLableList?t.popularizeLableList.join(" | "):null}})):null,a=c>0?e.doublelTicketArr.length:null,u=e.singelTicketArr.length,l=u>0?e.__map(e.singelTicketArr,(function(t,i){return{$orig:e.__get_orig(t),g9:t.popularizeLableList?t.popularizeLableList.join(" | "):null}})):null,d=u>0?e.singelTicketArr.length:null,p=e.prodDetailObj.popularizeLableList?e.prodDetailObj.popularizeLableList.join(" | "):null;e.$mp.data=Object.assign({},{$root:{s0:t,g0:i,g1:n,g2:o,g3:s,g4:c,l0:r,g7:a,g8:u,l1:l,g10:d,g11:p}})},s=!1,c=[];o._withStripped=!0},314:function(e,t,i){"use strict";i.r(t);var n=i(315),o=i.n(n);for(var s in n)["default"].indexOf(s)<0&&function(e){i.d(t,e,(function(){return n[e]}))}(s);t.default=o.a},315:function(e,t,i){"use strict";(function(e,n){var o=i(4);Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var s=o(i(11)),c=i(316),r=i(33),a=o(i(32)),u=i(176),l=i(30),d=l.formatTime,p=l.parseTime,g=l.getCurLocation,h=l.distanceByLnglat,f=i(35).mark,m=i(36),T=i(37),v=(T.globalData,T.pagePoint),y=T.btnPoint,b=i(275),L={components:{},data:function(){var e;return e={h5ip:f.imgServer+"/weChatPic",titleFlag:!1,scrollTop:0,extensionPage:"3",statusBarHeight:0,navHeight:0,titleHeight:0,scrollViewId:"",isCouponShow:!1,scenicSpotsId:"",imgList:[],swiperCurrent:0,ticketObj:{},doublelTicketArr:[],singelTicketArr:[],prodDetailObj:{},couponList:[],adList:[],swiperCurrent1:0,tabList:[{name:"门票预订"},{name:"周边推荐"}],currTab:0,planList:[],noteList:[],recommendTypes:[{surroundingName:"旅游景点",surroundingType:"1"},{surroundingName:"酒店",surroundingType:"2"},{surroundingName:"餐饮美食",surroundingType:"3"},{surroundingName:"休闲娱乐",surroundingType:"4"}],surroundingType:1,longitude:"",latitude:"",currType:0,ticketList:[],shareList:[{icon:"/weixin.svg",name:"微信好友"},{icon:"/weixinSpace.svg",name:"朋友圈"},{icon:"/QQ.svg",name:"QQ"},{icon:"/qqSpace.svg",name:"QQ空间"},{icon:"/weibo.svg",name:"新浪微博"},{icon:"/share2.svg",name:"消息"},{icon:"/copyLink.svg",name:"复制链接"}],couponObj:{},collectFlag:!1,curPoint:"",groupExpan:!1,groupExpan2:!1,nodes:"",nodesRichText:"",businessType:"",couponId:"",customerCouponReceiveDetailId:"",urlType:"",scanType:!1},(0,s.default)(e,"isCouponShow",!1),(0,s.default)(e,"urlParams",{}),(0,s.default)(e,"scence",""),(0,s.default)(e,"isLogin",!1),e},onLoad:function(t){var i=this,n=this;this.scenicSpotsId=t.scenicSpotsId,this.couponId=t.couponId,this.customerCouponReceiveDetailId=t.customerCouponReceiveDetailId,this.titleFlag=!0,this.navHeight=this.GLOBAL.navHeight+"px",this.statusBarHeight=this.GLOBAL.statusBarHeight+"px",this.titleHeight=this.GLOBAL.navHeight+this.GLOBAL.statusBarHeight+"px",this.urlType=t.urlType||"";var o=t.scene,s="";if(t.scene){console.log("option.scene",t.scene);var c=decodeURIComponent(t.scene).split("#");console.log("++++++",c);var r=e.getStorageSync("scenicSpotsId");c[0].includes("%")?(this.scenicSpotsId=r||c[0],this.urlType=r?-1:c[1]):(this.scenicSpotsId=c[0],this.urlType=c[1]),console.log("++++++",this.scenicSpotsId)}if(this.urlType&&(this.scanType=-1===this.urlType||"scan"===this.urlType.slice(this.urlType.length-4,this.urlType.length),console.log("scanType",this.scanType)),this.isLogin=this.checkLogin(),g().then((function(e){var t=b.transform([e.longitude,e.latitude],b.BD09,b.GCJ02);n.curPoint={longitude:t[0],latitude:t[1]},i.getDetail()})).catch((function(e){i.getDetail()})),o&&(s=1),this.getTrafficStatistics(s),""!=this.urlType&&this.scanType){if(e.setStorageSync("scenicSpotsId",this.scenicSpotsId),console.log("this.isLogin",this.isLogin),!this.isLogin)return;this.findNewAdvertisingTips()}},onShareAppMessage:function(){return this.forwardCollection(),{title:"景点详情",path:"/packageA/pages/detail?destinationID="+this.destinationID+"&scenicSpotsId="+this.scenicSpotsId}},methods:{closeCoupon:function(){this.isCouponShow=!1},checkLogin:function(){var t=!0,i=n.getStorageSync("TOKEN");return n.getStorageSync("isEffective")&&i||(t=!1,m.modal({title:"登录提示",content:"请授权登录！",isCancel:!0}).then((function(t){if(t.confirm){var i=getCurrentPages(),n=null;i.length&&(n=i[i.length-1]),a.default.setRedirectUrl(n.$page.fullPath),e.redirectTo({url:"/pages/loginDm/index"})}else e.redirectTo({url:"/pages/home/home"})}))),t},findNewAdvertisingTips:function(){var e=this;m.loading(),(0,r.findNewAdvertisingTips)({advertisingTipsLocation:4,platformType:"WXXCX"}).then((function(t){m.hideLoading(),e.isCouponShow=!1,"200"==t.code&&""!=t.data&&t.data.length>0&&2==t.data[0].advertisingTipsType&&1==t.data[0].pageNames&&(e.urlParams={scenicSpotsId:e.scenicSpotsId},e.isCouponShow=!0)}))},forwardCollection:function(){var e={forwardingCollectionJoinType:"1",objId:this.scenicSpotsId,businessType:this.businessType,ip:"",longitude:"",latitude:""};(0,r.forwardCollection)(e).then((function(e){}))},openNotice:function(){this.$refs.warmReminder.open()},closeWarmReminder:function(){this.$refs.warmReminder.close()},openSell:function(e){this.couponObj=e,this.couponObj.couponDeductionNotice=e.couponDeductionNotice.replace(/\<img/gi,'<img style="max-width:100%;height:auto;object-fit: cover;" '),this.$refs.sellPop.open()},closeSell:function(){this.$refs.sellPop.close()},scroll:function(e){this.scrollTop=e.detail.scrollTop,this.scrollViewId=""},getRecommendationList:function(){var e=this,t={surroundingType:this.surroundingType,longitude:this.longitude,latitude:this.latitude},i=this.curPoint;(0,r.findSurroundingScenicSpots)(t).then((function(t){t.data?e.ticketList=t.data.map((function(e){var t=e.latiLongitude.split(","),n=t[1],o=t[0];return i&&(e.distance=h(i.longitude,i.latitude,o,n)),e})):e.ticketList=[]}))},getDetail:function(){var e=this;if(this.scenicSpotsId){m.loading();var t={pagesize:10,page:1,date:d(new Date,"yyyy-MM-dd"),platform:f.platform,scenicSpotsId:this.scenicSpotsId,apiResultCode:"2"};(0,r.findCooperativeScenicSpotAndProduct)(t).then((function(t){if(m.hideLoading(),t.data&&200==t.code){var i=t.data.cooperativeScenicSpotAndProductList[0];e.ticketObj=i,e.ticketObj.scenicSpotsEnglishName&&(e.ticketObj.scenicSpotsEnglishName="null"==e.ticketObj.scenicSpotsEnglishName?"":e.ticketObj.scenicSpotsEnglishName),e.destinationID=i.destinationID,e.imgList=i.picturePathList,e.collectFlag="Y"==i.collect;var n=e.ticketObj.latiLongitude||"";e.longitude=n.split(",")[0],e.latitude=n.split(",")[1],e.getRecommendationList();var o=p(new Date,"{h}:{i}:{s}"),s="闭园";o>i.daySaleTicketStartTime&&i.daySaleTicketEndTime>o&&(s="开园中"),e.$set(e.ticketObj,"openStr",s);var c=""!=i.reminder&&"null"!=i.reminder?i.reminder:"";e.nodes=""!=c?e.removeHTMLTag(c):"暂无温馨提示",e.nodesRichText=""!=c?c:"";var r=i.cooperativeProductResultList,a=(r=r.map((function(e){return e.popularizeLableList=e.popularizeLableList.filter((function(e){return"null"!=e})),e}))).filter((function(e,t){return"JQMP"==e.productType})),u=r.filter((function(e,t){return"ZHTC"==e.productType}));e.businessType=0==a.length?"7":"5",e.doublelTicketArr=u,e.singelTicketArr=a,e.weChatProductAdvertiseList(i)}})).catch((function(){m.hideLoading()}))}},moreData:function(){this.groupExpan=!this.groupExpan},moreData2:function(){this.groupExpan2=!this.groupExpan2},weChatProductAdvertiseList:function(e){var t=this;this.adList=[];var i={extensionType:1,destinationType:e.destinationType,productType:"",objId:this.scenicSpotsId};(0,c.weChatProductAdvertiseList)(i).then((function(e){e.data&&e.data.rows&&(t.adList=e.data.rows||[])}))},jumpAdDetail:function(t){var i=t.advertiseURL;""!==i&&-1!=i.indexOf("app2")?e.navigateTo({url:"/packageOther/pages/webView/advertisment?path="+encodeURIComponent(i)}):""!==i&&-1!=i.indexOf("http")?n.navigateTo({url:"/packageOther/pages/webView/link?path="+encodeURIComponent(i)}):""!==i&&e.navigateTo({url:i})},toDetail:function(t){1==this.surroundingType&&e.navigateTo({url:"/packageA/pages/detail?destinationID="+t.destinationID+"&scenicSpotsId="+t.scenicSpotsId}),3!=this.surroundingType&&4!=this.surroundingType||e.navigateTo({url:"/packageD/pages/foodBeverage/foodDetail?shopId="+t.shopId})},openDetail:function(t){e.navigateTo({url:"/packageA/pages/productDetail?productOnlyNO="+t.productOnlyNO+"&scenicSpotsId="+this.scenicSpotsId+"&platform="+f.platform+"&businessType="+this.businessType})},book:function(){var t={productOnlyNO:this.prodDetailObj.productOnlyNO,businessOrgId:this.ticketObj.businessOrgId,destinationID:this.destinationID,destinationType:this.ticketObj.destinationType,seckillActivityId:this.prodDetailObj.seckillActivityId||"",productId:this.prodDetailObj.productId,productType:this.prodDetailObj.productType};this.closeDetail(),e.navigateTo({url:"/packageA/pages/book?type=ticket&paramsObj="+encodeURIComponent(JSON.stringify(t))+"&couponId="+this.couponId+"&customerCouponReceiveDetailId="+this.customerCouponReceiveDetailId}),this.getTrafficStatistics()},openBuyNotes:function(e){this.prodDetailObj=e;var t=e.productDescription||"";this.prodDetailObj.productDescription=t.replace(/\<img/gi,'<img style="max-width:100%;height:auto;object-fit: cover;" '),this.$refs.buyNotes.open()},openShare:function(){},shareItem:function(e){},closeDetail:function(){this.$refs.detailPop.close(),this.$refs.buyNotes.close(),this.$refs.sharePop.close()},swiperChange:function(e){this.setData({swiperCurrent:e.detail.current})},swiperChange1:function(e){this.setData({swiperCurrent1:e.detail.current})},selectTab:function(e){this.currTab=e,this.scrollViewId="anchorId_"+e},clickType:function(e,t){this.currType=t,this.surroundingType=e.surroundingType,this.ticketList=[],this.getRecommendationList()},collectClick:function(){this.collectFlag||this.addCollect(),this.collectFlag&&this.cancelCollect()},addCollect:function(){var e=this,t={businessType:"4",forwardingCollectionJoinType:"2",ip:"",latitude:"",longitude:"",objId:this.scenicSpotsId};(0,r.forwardCollection)(t).then((function(t){200==t.code&&(m.tip(t.message),e.collectFlag=!0)}))},cancelCollect:function(){var e=this,t={businessType:"4",cancelType:"2",objId:this.scenicSpotsId};(0,r.cancelGoodsCollection)(t).then((function(t){200==t.code&&(m.tip(t.message),e.collectFlag=!1)}))},jumpStore:function(){},checkTicket:function(){},toIntroduce:function(){e.navigateTo({url:"/packageA/pages/introduce?scenicSpotsId="+this.scenicSpotsId})},toComment:function(){var t=this.scenicSpotsId,i=this.destinationID;e.navigateTo({url:"/packageOther/pages/comment/index?commentType=2&productType=JQJD&objId="+t+"&destinationID="+i})},address:function(){var e=this.ticketObj.latiLongitude||"",t=this.ticketObj.scenicSpotsAddress||"";n.navigateTo({url:"/packageA/pages/getLocation?latiLongitude="+e+"&adress="+t})},back:function(){1==getCurrentPages().length?e.redirectTo({url:"/pages/home/home"}):e.navigateBack({delta:1})},removeHTMLTag:function(e){return e=(e=(e=(e=e.replace(/<\/?[^>]*>/g,"")).replace(/[ | ]*\n/g,"\n")).replace(/\n[\s| | ]*\r/g,"\n")).replace(/&nbsp;/gi,"")},getTrafficStatistics:function(e){var t={};e?(t.visitChannelId=e,t.visitItemId=v.point2):t={productType:this.prodDetailObj.productType,productId:this.prodDetailObj.productId,visitItemId:y.point3},(0,u.acquire)(t).then((function(e){console.log("景点流量统计",e)}))}}};t.default=L}).call(this,i(2).default,i(1).default)},317:function(e,t,i){"use strict";i.r(t);var n=i(318),o=i.n(n);for(var s in n)["default"].indexOf(s)<0&&function(e){i.d(t,e,(function(){return n[e]}))}(s);t.default=o.a},318:function(e,t,i){}},[[310,"common/runtime","common/vendor"]]]); 
 			}); 	require("packageA/pages/detail.js");
 		__wxRoute = 'packageA/pages/introduce';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packageA/pages/introduce.js';	define("packageA/pages/introduce.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(global.webpackJsonp=global.webpackJsonp||[]).push([["packageA/pages/introduce"],{319:function(t,e,n){"use strict";(function(t,e){var i=n(4);n(26),i(n(25));var r=i(n(320));t.__webpack_require_UNI_MP_PLUGIN__=n,e(r.default)}).call(this,n(1).default,n(2).createPage)},320:function(t,e,n){"use strict";n.r(e);var i=n(321),r=n(323);for(var c in r)["default"].indexOf(c)<0&&function(t){n.d(e,t,(function(){return r[t]}))}(c);n(325);var o=n(40),a=Object(o.default)(r.default,i.render,i.staticRenderFns,!1,null,"fcd37664",null,!1,i.components,void 0);a.options.__file="packageA/pages/introduce.vue",e.default=a.exports},321:function(t,e,n){"use strict";n.r(e);var i=n(322);n.d(e,"render",(function(){return i.render})),n.d(e,"staticRenderFns",(function(){return i.staticRenderFns})),n.d(e,"recyclableRender",(function(){return i.recyclableRender})),n.d(e,"components",(function(){return i.components}))},322:function(t,e,n){"use strict";n.r(e),n.d(e,"render",(function(){return i})),n.d(e,"staticRenderFns",(function(){return c})),n.d(e,"recyclableRender",(function(){return r})),n.d(e,"components",(function(){}));var i=function(){this.$createElement;var t=(this._self._c,this.__get_style([this.styleColor])),e=this.imgList.length,n=e>0?this.imgList.length:null;this.$mp.data=Object.assign({},{$root:{s0:t,g0:e,g1:n}})},r=!1,c=[];i._withStripped=!0},323:function(t,e,n){"use strict";n.r(e);var i=n(324),r=n.n(i);for(var c in i)["default"].indexOf(c)<0&&function(t){n.d(e,t,(function(){return i[t]}))}(c);e.default=r.a},324:function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var i=n(33),r=n(30).formatTime,c=n(35).mark,o={data:function(){return{h5ip:c.imgServer+"/weChatPic",scrollViewId:"",scenicSpotsId:"",tabList:[{name:"景点概况"},{name:"开放时间"},{name:"优待政策"},{name:"其他信息"}],currTab:0,ticketObj:{},imgList:[],swiperCurrent:0}},onLoad:function(t){this.scenicSpotsId=t.scenicSpotsId},onShow:function(){this.getDetail()},methods:{getDetail:function(){var t=this,e={pagesize:10,page:1,date:r(new Date,"yyyy-MM-dd"),platform:c.platform,scenicSpotsId:this.scenicSpotsId,apiResultCode:"2"};(0,i.findCooperativeScenicSpotAndProduct)(e).then((function(e){if(e.data&&200==e.code){var n=e.data.cooperativeScenicSpotAndProductList[0];t.ticketObj=n,t.ticketObj.scenicSpotsIntroduce=t.ticketObj.scenicSpotsIntroduce.replace(/\<img/gi,'<img style="max-width:100%;height:auto;object-fit: cover;" '),t.imgList=n.picturePathList}}))},selectTab:function(t){this.currTab=t,this.scrollViewId="anchorId_"+(t+1)},swiperChange:function(t){this.setData({swiperCurrent:t.detail.current})}}};e.default=o},325:function(t,e,n){"use strict";n.r(e);var i=n(326),r=n.n(i);for(var c in i)["default"].indexOf(c)<0&&function(t){n.d(e,t,(function(){return i[t]}))}(c);e.default=r.a},326:function(t,e,n){}},[[319,"common/runtime","common/vendor"]]]); 
 			}); 	require("packageA/pages/introduce.js");
 		__wxRoute = 'packageA/pages/getLocation';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packageA/pages/getLocation.js';	define("packageA/pages/getLocation.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(global.webpackJsonp=global.webpackJsonp||[]).push([["packageA/pages/getLocation"],{327:function(e,n,t){"use strict";(function(e,n){var r=t(4);t(26),r(t(25));var o=r(t(328));e.__webpack_require_UNI_MP_PLUGIN__=t,n(o.default)}).call(this,t(1).default,t(2).createPage)},328:function(e,n,t){"use strict";t.r(n);var r=t(329),o=t(331);for(var i in o)["default"].indexOf(i)<0&&function(e){t.d(n,e,(function(){return o[e]}))}(i);t(333);var a=t(40),u=Object(a.default)(o.default,r.render,r.staticRenderFns,!1,null,"4a7be91a",null,!1,r.components,void 0);u.options.__file="packageA/pages/getLocation.vue",n.default=u.exports},329:function(e,n,t){"use strict";t.r(n);var r=t(330);t.d(n,"render",(function(){return r.render})),t.d(n,"staticRenderFns",(function(){return r.staticRenderFns})),t.d(n,"recyclableRender",(function(){return r.recyclableRender})),t.d(n,"components",(function(){return r.components}))},330:function(e,n,t){"use strict";t.r(n),t.d(n,"render",(function(){return r})),t.d(n,"staticRenderFns",(function(){return i})),t.d(n,"recyclableRender",(function(){return o})),t.d(n,"components",(function(){}));var r=function(){this.$createElement;this._self._c},o=!1,i=[];r._withStripped=!0},331:function(e,n,t){"use strict";t.r(n);var r=t(332),o=t.n(r);for(var i in r)["default"].indexOf(i)<0&&function(e){t.d(n,e,(function(){return r[e]}))}(i);n.default=o.a},332:function(e,n,t){"use strict";(function(e){Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var r=t(275),o={data:function(){return{longitude:"",latitude:"",address:"",screenH:400,markers:[],setting:{showLocation:!0,enableZoom:!0,enableScroll:!0,enableRotate:!1,showCompass:!0,showScale:!0,enableOverlooking:!0,enableTraffic:!0}}},onLoad:function(n){var t=n.latiLongitude.split(","),o=n.adress,i=r.transform([t[0],t[1]],r.BD09,r.GCJ02),a=this;e.getSystemInfo({success:function(e){a.screenH=e.windowHeight,a.latitude=Number(i[1]),a.longitude=Number(i[0]),a.address=o,a.markers=[{id:0,latitude:Number(i[1]),longitude:Number(i[0]),color:"red"}]}})},methods:{onGuideTap:function(n,t,r){e.openLocation({type:"gcj02",latitude:this.latitude,longitude:this.longitude,name:this.address,scale:28})}}};n.default=o}).call(this,t(1).default)},333:function(e,n,t){"use strict";t.r(n);var r=t(334),o=t.n(r);for(var i in r)["default"].indexOf(i)<0&&function(e){t.d(n,e,(function(){return r[e]}))}(i);n.default=o.a},334:function(e,n,t){}},[[327,"common/runtime","common/vendor"]]]); 
 			}); 	require("packageA/pages/getLocation.js");
 		__wxRoute = 'packageA/pages/productDetail';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packageA/pages/productDetail.js';	define("packageA/pages/productDetail.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(global.webpackJsonp=global.webpackJsonp||[]).push([["packageA/pages/productDetail"],{335:function(t,e,i){"use strict";(function(t,e){var n=i(4);i(26),n(i(25));var o=n(i(336));t.__webpack_require_UNI_MP_PLUGIN__=i,e(o.default)}).call(this,i(1).default,i(2).createPage)},336:function(t,e,i){"use strict";i.r(e);var n=i(337),o=i(339);for(var s in o)["default"].indexOf(s)<0&&function(t){i.d(e,t,(function(){return o[t]}))}(s);i(341);var r=i(40),c=Object(r.default)(o.default,n.render,n.staticRenderFns,!1,null,"dc195c62",null,!1,n.components,void 0);c.options.__file="packageA/pages/productDetail.vue",e.default=c.exports},337:function(t,e,i){"use strict";i.r(e);var n=i(338);i.d(e,"render",(function(){return n.render})),i.d(e,"staticRenderFns",(function(){return n.staticRenderFns})),i.d(e,"recyclableRender",(function(){return n.recyclableRender})),i.d(e,"components",(function(){return n.components}))},338:function(t,e,i){"use strict";var n;i.r(e),i.d(e,"render",(function(){return o})),i.d(e,"staticRenderFns",(function(){return r})),i.d(e,"recyclableRender",(function(){return s})),i.d(e,"components",(function(){return n}));try{n={uniIcons:function(){return Promise.all([i.e("common/vendor"),i.e("uni_modules/uni-icons/components/uni-icons/uni-icons")]).then(i.bind(null,1056))},dmCoupon:function(){return Promise.all([i.e("common/vendor"),i.e("components/dm-coupon/dm-coupon")]).then(i.bind(null,1115))}}}catch(t){if(-1===t.message.indexOf("Cannot find module")||-1===t.message.indexOf(".vue"))throw t;console.error(t.message),console.error("1. 排查组件名称拼写是否正确"),console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"),console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件")}var o=function(){this.$createElement;var t=(this._self._c,this.themeTypeList&&this.themeTypeList.length>0),e=this.imgList.length;this.$mp.data=Object.assign({},{$root:{g0:t,g1:e}})},s=!1,r=[];o._withStripped=!0},339:function(t,e,i){"use strict";i.r(e);var n=i(340),o=i.n(n);for(var s in n)["default"].indexOf(s)<0&&function(t){i.d(e,t,(function(){return n[t]}))}(s);e.default=o.a},340:function(t,e,i){"use strict";(function(t,n){Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var o=i(176),s=i(35).mark,r=i(33),c=r.findCooperativeScenicSpotAndProduct,a=r.queryDistributionProductInfo,d=i(36),u=i(37),l=(u.globalData,u.pagePoint),p=u.btnPoint,h=i(30),g=h.formatTime,f=(h.parseTime,h.getCurLocation,h.distanceByLnglat,{data:function(){return{h5ip:s.imgServer+"/weChatPic",scrollTop:0,titleHeight:0,navHeight:0,statusBarHeight:0,tabList:[{name:"产品详情",type:"GL"},{name:"预订须知",type:"FX"}],currTab:0,spotObj:{},detailObj:{},imgList:[],salePrice:0,otherList:[],productIntroduce:"",productDescription:"",themeTypeList:[],productType:"",businessOrgId:"",destinationID:"",destinationType:"",endTime:"",seckillFlag:!1,swiperCurrent:0,distributionProductId:"",scanQRCodeFlag:"",urlType:"",scanType:!1}},onLoad:function(e){var i=this;if(console.log("options",e),this.navHeight=this.GLOBAL.navHeight+"px",this.statusBarHeight=this.GLOBAL.statusBarHeight+"px",this.titleHeight=this.GLOBAL.navHeight+this.GLOBAL.statusBarHeight+"px",d.loading(),e.scene){console.log("decodeURIComponent(options.scene)",decodeURIComponent(e.scene));var n=decodeURIComponent(e.scene).split("#");t.setStorageSync("promoterId",n[1]),this.urlType=n[1],this.urlType&&(this.scanType="scan"===this.urlType.slice(this.urlType.length-4,this.urlType.length));var o={distributionProductId:n[0]};a(o).then((function(t){200==t.code&&t.data&&(i.productOnlyNO=t.data.productOnlyNO||"",i.scenicSpotsId=t.data.scenicSpotsId||"",i.platform=s.platform,i.businessType=5,"ZHTC"==t.data.productType&&(i.businessType=7),i.distributionProductId=t.data.distributionProductId||"",i.scanQRCodeFlag="Y",i.scanType?i.getDetail():i.getDetail(i.scanQRCodeFlag,i.distributionProductId))})).catch((function(){d.hideLoading()}))}else this.productOnlyNO=e.productOnlyNO||"",this.scenicSpotsId=e.scenicSpotsId||"",this.platform=e.platform||"",this.businessType=e.businessType||"",this.getDetail()},methods:{scroll:function(t){this.scrollTop=t.detail.scrollTop,this.scrollViewId=""},getDetail:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",n={businessType:this.businessType,pagesize:10,page:1,date:g(new Date,"yyyy-MM-dd"),platform:this.platform,scenicSpotsId:this.scenicSpotsId,apiResultCode:"2",scanQRCodeFlag:e,distributionProductId:i};c(n).then((function(e){if(e.data&&200==e.code){d.hideLoading();var i=e.data.cooperativeScenicSpotAndProductList[0];console.log("obj",i);var n=i.cooperativeProductResultList.filter((function(e){return e.productOnlyNO==t.productOnlyNO})),o=i.cooperativeProductResultList.filter((function(e){return e.productOnlyNO!=t.productOnlyNO}));n[0].seckillStartTime=n[0].seckillStartTime?n[0].seckillStartTime:"",n[0].seckillEndTime=n[0].seckillEndTime?n[0].seckillEndTime:"";var s=n[0].seckillEndTime?new Date(n[0].seckillEndTime).getTime():"",r=n[0].seckillStartTime?new Date(n[0].seckillStartTime).getTime():"",c=!!n[0].seckillFlag&&n[0].seckillFlag,a=(new Date).getTime(),u=0,l="";r?(l=n[0].seckillEndTime.split(" ")[0],a<r?(n[0].status="waiting",u=r-a):n[0].status=a>s?"end":"ing"):n[0].status="end",n[0].t=u;var p=n[0].productIntroduce&&n[0].productIntroduce.replace(/\<img/gi,'<img style="max-width:100%;height:auto;object-fit: cover;" '),h=n[0].productDescription&&n[0].productDescription.replace(/\<img/gi,'<img style="max-width:100%;height:auto;object-fit: cover;" ');console.log("result[0]",n[0]),t.spotObj=i,t.imgList=n[0].picturePathList,t.detailObj=n[0],t.themeTypeList=i.themeTypeList,t.productIntroduce=p,t.productDescription=h,t.otherList=o,t.productType=n[0].productType,t.businessOrgId=i.businessOrgId,t.destinationID=i.destinationID,t.destinationType=i.destinationType,t.endTime=l,t.seckillFlag=c}})).catch((function(){d.hideLoading()}))},beginTimer:function(){var t=this,e=JSON.parse(JSON.stringify(t.detailObj));clearInterval(t.ticker),e.t>0&&(this.ticker=setInterval((function(){e.countDownTime={d:"",h:"",m:"",s:""},e.t>0?(e.t=e.t-1e3,e.countDownTime=intervalTime(e.t),e.status):e.status,t.setData({detailObj:e})}),1e3))},swiperChange:function(t){this.setData({swiperCurrent:t.detail.current})},selectTab:function(t){this.currTab=t,this.scrollViewId="anchorId_"+t},back:function(){1==getCurrentPages().length?n.redirectTo({url:"/pages/home/home"}):n.navigateBack({delta:1})},book:function(){var e={productOnlyNO:this.productOnlyNO,businessOrgId:this.businessOrgId,destinationID:this.destinationID,destinationType:this.destinationType,seckillActivityId:"",productId:this.detailObj.productId,productType:this.detailObj.productType};t.getStorageSync("promoterId"),n.navigateTo({url:"/packageA/pages/book?type=ticket&paramsObj="+encodeURIComponent(JSON.stringify(e))+"&scanQRCodeFlag="+this.scanQRCodeFlag+"&distributionProductId="+this.distributionProductId}),this.getTrafficStatistics()},getTrafficStatistics:function(t){var e={};t?(e.visitChannelId=t,e.visitItemId=l.point2):e={productType:this.detailObj.productType,productId:this.detailObj.productId,visitItemId:p.point3},(0,o.acquire)(e).then((function(t){console.log("景点流量统计",t)}))},jumpDetail:function(t){n.navigateTo({url:"/packageC/pages/topicDetails/topicDetails?hotTopicId="+t.hotTopicId+"&flag=1"})}}});e.default=f}).call(this,i(1).default,i(2).default)},341:function(t,e,i){"use strict";i.r(e);var n=i(342),o=i.n(n);for(var s in n)["default"].indexOf(s)<0&&function(t){i.d(e,t,(function(){return n[t]}))}(s);e.default=o.a},342:function(t,e,i){}},[[335,"common/runtime","common/vendor"]]]); 
 			}); 	require("packageA/pages/productDetail.js");
 		__wxRoute = 'packageA/pages/book';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packageA/pages/book.js';	define("packageA/pages/book.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(global.webpackJsonp=global.webpackJsonp||[]).push([["packageA/pages/book"],{343:function(t,e,i){"use strict";(function(t,e){var o=i(4);i(26),o(i(25));var n=o(i(344));t.__webpack_require_UNI_MP_PLUGIN__=i,e(n.default)}).call(this,i(1).default,i(2).createPage)},344:function(t,e,i){"use strict";i.r(e);var o=i(345),n=i(347);for(var r in n)["default"].indexOf(r)<0&&function(t){i.d(e,t,(function(){return n[t]}))}(r);i(349);var c=i(40),s=Object(c.default)(n.default,o.render,o.staticRenderFns,!1,null,"8a6d43ec",null,!1,o.components,void 0);s.options.__file="packageA/pages/book.vue",e.default=s.exports},345:function(t,e,i){"use strict";i.r(e);var o=i(346);i.d(e,"render",(function(){return o.render})),i.d(e,"staticRenderFns",(function(){return o.staticRenderFns})),i.d(e,"recyclableRender",(function(){return o.recyclableRender})),i.d(e,"components",(function(){return o.components}))},346:function(t,e,i){"use strict";var o;i.r(e),i.d(e,"render",(function(){return n})),i.d(e,"staticRenderFns",(function(){return c})),i.d(e,"recyclableRender",(function(){return r})),i.d(e,"components",(function(){return o}));try{o={uniIcons:function(){return Promise.all([i.e("common/vendor"),i.e("uni_modules/uni-icons/components/uni-icons/uni-icons")]).then(i.bind(null,1056))},dmCalendar:function(){return i.e("components/dm-calendar/dm-calendar").then(i.bind(null,1122))},uniPopup:function(){return i.e("uni_modules/uni-popup/components/uni-popup/uni-popup").then(i.bind(null,1064))},dmDialog:function(){return i.e("components/dm-dialog/dm-dialog").then(i.bind(null,1049))}}}catch(t){if(-1===t.message.indexOf("Cannot find module")||-1===t.message.indexOf(".vue"))throw t;console.error(t.message),console.error("1. 排查组件名称拼写是否正确"),console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"),console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件")}var n=function(){var t=this,e=(t.$createElement,t._self._c,t.__get_style([t.styleColor])),i=t.infoObj.popularizeLableList?t.infoObj.popularizeLableList.join(" | "):null,o="Y"==t.isRealName?t.__map(t.certList,(function(e,i){return{$orig:t.__get_orig(e),m0:e.certificateName?t.geOmit(e.certificateNo):null,m1:e.certificateName?t.geOmit(e.phoneNumber):null}})):null,n=t.couponList.length,r=t.__map(t.insureProductList,(function(e,i){return{$orig:t.__get_orig(e),l1:t.__map(e.children,(function(e,i){return{$orig:t.__get_orig(e),f0:t._f("priceFilter")(e.salePrice)}}))}})),c=t.__map(t.contactList,(function(e,i){return{$orig:t.__get_orig(e),m2:t.geOmit(e.certificateNo),m3:t.geOmit(e.frequentContactsPhone)}})),s=t.activeRow.insureProductName?t._f("priceFilter")(t.activeRow.salePrice):null,a=t.__map(t.contactList1,(function(e,i){return{$orig:t.__get_orig(e),m4:t.geOmit(e.certificateNo),m5:t.geOmit(e.frequentContactsPhone)}}));t._isMounted||(t.e0=function(e){t.showPricModal=!1}),t.$mp.data=Object.assign({},{$root:{s0:e,g0:i,l0:o,g1:n,l2:r,l3:c,f1:s,l4:a}})},r=!1,c=[];n._withStripped=!0},347:function(t,e,i){"use strict";i.r(e);var o=i(348),n=i.n(o);for(var r in o)["default"].indexOf(r)<0&&function(t){i.d(e,t,(function(){return o[t]}))}(r);e.default=n.a},348:function(t,e,i){"use strict";(function(t,o){var n=i(4);Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var r=n(i(11)),c=i(33),s=n(i(32)),a=i(176);function u(t,e){var i=Object.keys(t);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(t);e&&(o=o.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),i.push.apply(i,o)}return i}function d(t){for(var e=1;e<arguments.length;e++){var i=null!=arguments[e]?arguments[e]:{};e%2?u(Object(i),!0).forEach((function(e){(0,r.default)(t,e,i[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(i)):u(Object(i)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(i,e))}))}return t}var l=i(30),p=(l.formatTime,l.parseTime),h=l.regPhoneNumber,f=(l.getCodeNameStr,i(35)),m=f.mark,g=(f.server,i(37)),I=g.globalData,v=(g.pagePoint,g.btnPoint),C=i(36),L=(i(33).findCacheCodeByCodeName,{components:{dmCalendar:function(){i.e("components/dm-calendar/dm-calendar").then(function(){return resolve(i(1122))}.bind(null,i)).catch(i.oe)},dmDialog:function(){i.e("components/dm-dialog/dm-dialog").then(function(){return resolve(i(1049))}.bind(null,i)).catch(i.oe)},dmLoading:function(){i.e("components/dm-loading/index").then(function(){return resolve(i(1129))}.bind(null,i)).catch(i.oe)}},data:function(){var t;return t={defaultImg:m.imgServer+"/weChatPic/noImg.svg",imgIcon:m.imgServer+"/wechatImages/waiting.gif",showComLoading:!1,showCountMsg:!0,loadingMsg:"努力排队中，请勿退出...",countDownNum:120,setinterval:null,orderLoadingFlag:!0,h5ip:m.imgServer+"/weChatPic",h5image:m.imgServer+"/wechatImages",titleFlag:!1,scrollTop:0,statusBarHeight:0,navHeight:0,titleHeight:0,topH:0,pageType:"",productOnlyNo:"",productName:"",businessOrgId:"",destinationID:"",destinationType:"",seckillActivityId:"",infoObj:{},isRealName:"N",certificateTypeList:[],maxValue:100,minValue:1,arriveDT:"",saleSum:0,salePrice:0,timeDetailList:[],orderTimeControlList:[],chooseTimeTitle:"",timeIndex:0,certList:[],contactList:[],couponList:[],couponIndex:0,prodList:[{url:"https://cdn.zebraui.com/zebra-ui/images/swipe-demo/swipe1.jpg",busName:"丽江马克波罗酒店",prodName:"标准大床房",num:1,unit:"间",check:!1}],insureFlag:!1,insureProductList:[],showDialog:!1,faceCollectionFlag:"N",flagObj:{},switchValidate:"",codeType:"popup",propKey:"",createOrderTimeout:null,isCreateOrder:!1,queryCount:0},(0,r.default)(t,"showComLoading",!1),(0,r.default)(t,"showCountMsg",!1),(0,r.default)(t,"submitOrderBtnClick",!1),(0,r.default)(t,"couponReturn",[]),(0,r.default)(t,"couponObj",{}),(0,r.default)(t,"productId",""),(0,r.default)(t,"productType",""),(0,r.default)(t,"pIndex",-1),(0,r.default)(t,"editIndex",-1),(0,r.default)(t,"remark",""),(0,r.default)(t,"form",{username:"",phone:""}),(0,r.default)(t,"contactList1",[]),(0,r.default)(t,"individualFrequentContactsId",""),(0,r.default)(t,"couponAmout",0),(0,r.default)(t,"isRealPerson","N"),(0,r.default)(t,"couponId",""),(0,r.default)(t,"customerCouponReceiveDetailId",""),(0,r.default)(t,"insureProductId",""),(0,r.default)(t,"safeProductList",[]),(0,r.default)(t,"activeRow",{}),(0,r.default)(t,"showPricModal",!1),(0,r.default)(t,"coupon",{couponName:"",deductionAmount:""}),(0,r.default)(t,"sellOutMessage",""),(0,r.default)(t,"validate",""),(0,r.default)(t,"scanQRCodeFlag",""),(0,r.default)(t,"distributionProductId",""),(0,r.default)(t,"notAllowedInsure",!1),(0,r.default)(t,"promoterId",""),t},onLoad:function(e){I.isShowLogin=!1;var i=t.getStorageSync("TOKEN");t.getStorageSync("isEffective")&&i||(I.isShowLogin=!0,C.modal({title:"登录提示",content:"请授权登录！",isCancel:!0}).then((function(t){if(t.confirm){var e=getCurrentPages(),i=null;e.length&&(i=e[e.length-1]),s.default.setRedirectUrl(decodeURIComponent(i.$page.fullPath)),o.redirectTo({url:"/pages/loginDm/index"})}else o.navigateBack({delta:1})}))),this.titleFlag=!0,this.navHeight=this.GLOBAL.navHeight+"px",this.statusBarHeight=this.GLOBAL.statusBarHeight+"px",this.titleHeight=this.GLOBAL.navHeight+this.GLOBAL.statusBarHeight+"px",this.topH=this.GLOBAL.navHeight+this.GLOBAL.statusBarHeight+16+"px",this.pageType=e.type||"ticket",console.log(e);var n=JSON.parse(decodeURIComponent(e.paramsObj));this.couponId=e.couponId,this.promoterId=e.promoterId,this.customerCouponReceiveDetailId=e.customerCouponReceiveDetailId,this.productOnlyNo=n.productOnlyNO||"10000000001",this.businessOrgId=n.businessOrgId||"1",this.destinationID=n.destinationID||"10000000000001",this.destinationType=n.destinationType||"JQJD",this.seckillActivityId=n.seckillActivityId||"",this.productId=n.productId,this.productType=n.productType,this.scanQRCodeFlag=e.scanQRCodeFlag||"",this.distributionProductId=e.distributionProductId||"",this.getTicketInfo(),this.queryCacaePropertyValue(),this.getContactList(),this.getCouponDetail(),this.findSafeProductList()},onPageScroll:function(t){this.scrollTop=t.scrollTop},onUnload:function(){C.hideLoading(),clearInterval(this.setinterval),this.showComLoading=!1,this.showCountMsg=!1,this.submitOrderBtnClick=!1,console.log("离开页面-关闭定时器")},onShow:function(){var t=this;o.$on("updateContact",(function(e){o.$off("updateContact"),t.getContactList(!0)}))},computed:{totalMoney:function(){var t=this,e=this.salePrice*this.saleSum-Number(this.couponAmout),i=0;return this.insureProductId&&this.safeProductList.map((function(e){e.insureProductId===t.insureProductId&&(i=e.salePrice)})),(e+=(i*this.saleSum/100).toFixed(2)-0)>0?e.toFixed(2):0}},methods:{clickToCheckInsure:function(){var t=this;this.$refs.insurePop.close(),this.insureProductList=this.insureProductList.map((function(e){return e.children=e.children.map((function(e){var i=!1;return e.insureProductId===t.activeRow.insureProductId&&(i=!e.insureFlag),d(d({},e),{},{insureFlag:i})})),d({},e)})),this.insureProductId=this.activeRow.insureProductId},onCheckToTicketList:function(){o.navigateTo({url:"/packageA/pages/index"})},checkInsureCertificate:function(){var t=this,e=this.certList&&this.certList.map((function(t){return t.certificateNo}))||[];if(e.length&&void 0!==e[0]){console.log("checkInsureCertificate",e);var i={certificateNoList:e,arriveDT:this.arriveDT};(0,c.checkInsureCertificate)(i).then((function(t){"200"===t.code&&console.log("保险预订核验通过")})).catch((function(e){"51001"===e.code&&(t.notAllowedInsure=!0)})).finally((function(){t.handleInsureData()}))}else this.handleInsureData()},handleInsureData:function(){this.insureProductList=this.safeProductList&&this.safeProductList.reduce((function(t,e){if(t.length){var i=t.findIndex((function(t){return t.insureCompany===e.insureCompany}));-1===i?t.push({insureCompany:e.insureCompany,children:[d(d({},e),{},{insureFlag:!1})]}):t[i].children.push(d(d({},e),{},{insureFlag:!1}))}else t=[{insureCompany:e.insureCompany,children:[d(d({},e),{},{insureFlag:!1})]}];return t}),[]),console.log("this.insureProductList",this.insureProductList)},findSafeProductList:function(){var t=this,e={productType:this.productType,scenicTicketId:this.productId};(0,c.findSafeProductList)(e).then((function(e){try{t.safeProductList=e.data||[],t.safeProductList&&t.safeProductList.length&&t.checkInsureCertificate()}catch(t){console.log("findSafeProductList error",t)}}))},onCheckDetail:function(){this.showPricModal=!0},getCouponDetail:function(){var t=this,e={objId:this.productId,productType:this.productType};this.couponReturn=[],(0,c.findPayGivenCouponList)(e).then((function(e){e.data&&e.data.returnCouponList&&(t.couponReturn=e.data.returnCouponList||[])}))},openCouponDetail:function(t){this.couponObj=t,this.couponObj.couponDeductionNotice=t.couponDeductionNotice.replace(/\<img/gi,'<img style="max-width:100%;height:auto;object-fit: cover;" '),this.$refs.couponDetailPop.open()},closeSell:function(){this.$refs.couponDetailPop.close()},getTicketInfo:function(){var t=this;C.loading();var e={businessOrgId:this.businessOrgId,destinationID:this.destinationID,destinationType:this.destinationType,productOnlyNo:this.productOnlyNo,platform:m.platform};(0,c.findCooperativeProduct)(e).then((function(e){if(C.hideLoading(),e.data&&e.data[0]){t.infoObj=e.data[0],t.queryUnpaidOrder(),t.findCoupon();var i=e.data[0].productDescription||"";t.infoObj.productDescription=i.replace(/\<img/gi,'<img style="max-width:100%;height:auto;object-fit: cover;" '),t.infoObj.popularizeLableList=t.infoObj.popularizeLableList?t.infoObj.popularizeLableList.filter((function(t){return"null"!=t})):[],t.infoObj.scenicSpotsResultList.map((function(e){t.$set(e,"time",""),t.$set(e,"timeControlDetailId","")})),t.certificateTypeList=t.infoObj.certificateTypeList;var o=""!=(e.data[0].productDggz||"")?JSON.parse(e.data[0].productDggz):{};t.isRealName=o.whetherRealName,t.faceCollectionFlag=o.strategyRealName?o.strategyRealName.faceCollectionFlag:"N",t.maxValue=o.maxTicketSum||100,t.minValue=o.minTicketSum||1,t.saleSum=o.minTicketSum||1,t.certList=[];for(var n=0;n<t.saleSum;n++)t.certList.push({})}})).catch((function(){C.hideLoading()}))},queryUnpaidOrder:function(){var e={productType:this.infoObj.productType,productOnlyNO:this.productOnlyNo};(0,c.queryUnpaidOrder)(e).then((function(e){if(e.hasOwnProperty("data")){var i=e.data;t.showModal({title:"提示",content:"存在未支付的订单，是否继续支付？",success:function(e){e.confirm&&t.redirectTo({url:"/packageMine/pages/appointmentInfo/detail?orderBatchId="+i})}})}}))},findCoupon:function(){var t=this,e=o.getStorageSync("promoterId")||"",i={productType:this.infoObj.productType,productId:this.infoObj.productId,promoterId:e?Number(e):""};(0,c.findProductUseCoupon)(i).then((function(e){var i=[];if(e.data){i=e.data;var o="";t.couponIndex="";for(var n=0;n<i.length;n++)(""===t.couponId||t.couponId!=i[n].couponId)&&t.couponId||""===t.customerCouponReceiveDetailId||t.customerCouponReceiveDetailId!=i[n].customerCouponReceiveDetailId||(i[n].checked=!0,o=n,t.couponId=i[n].couponId,t.couponAmout=i[o].deductionAmount);t.couponIndex=o||0,t.couponList=i||[],i&&i.length&&(t.couponIndex||(t.couponIndex=0,t.couponId=i[t.couponIndex].couponId,i[t.couponIndex].checked=!0,t.couponAmout=i[t.couponIndex].deductionAmount))}}))},getContactList:function(t){var e=this,i=JSON.parse(JSON.stringify(this.contactList)).filter((function(t){return t.check}));(0,c.findIndividualFrequentContactsListByUserId)().then((function(o){e.contactList=[],e.contactList1=[],200==o.code&&o.data&&(e.contactList=o.data.map((function(t){return e.$set(t,"check",!1),e.$set(t,"select",!1),t})),e.contactList1=o.data.map((function(t){return e.$set(t,"select",!1),t})),t&&e.refreshCer(i))}))},refreshCer:function(t){if(-1!=this.pIndex){-1!=this.editIndex&&(this.certList[this.pIndex].certificateName=this.contactList[this.editIndex].frequentContactsName,this.certList[this.pIndex].certificateNo=this.contactList[this.editIndex].certificateNo,this.certList[this.pIndex].certificateTypeId=this.contactList[this.editIndex].certificateTypeId,this.certList[this.pIndex].certificateTypeName=this.contactList[this.editIndex].certificateTypeName,this.certList[this.pIndex].facePicPath=this.contactList[this.editIndex].photoUrl,this.certList[this.pIndex].phoneNumber=this.contactList[this.editIndex].frequentContactsPhone);for(var e=0;e<this.contactList.length;e++)for(var i=0;i<t.length;i++)this.contactList[e].individualFrequentContactsId==t[i].individualFrequentContactsId&&(this.contactList[e].check=!0,this.contactList[e].select=!0);if(this.certList.filter((function(t){return t.certificateName&&t.certificateNo&&t.certificateTypeId})).length==this.certList.length)return void this.closeDetail()}},queryCacaePropertyValue:function(){var t=this;(0,c.queryCacaePropertyValue)({propKey:"intelligent.non.aware.verification.param"}).then((function(e){var i=e.data.split("#");t.switchValidate=i[0],t.propKey=i[1],"Y"==i[0]&&(0,c.queryCacaePropertyValue)({propKey:"intelligent.non.aware.verification.mode"}).then((function(e){t.codeType=e.data}))})),(0,c.queryCacaePropertyValue)({propKey:"xcx.customer.contrast.face.verify"}).then((function(e){t.isRealPerson=e.data||"N"}))},onCheckToCouponList:function(){o.navigateTo({url:"/packageMine/pages/myCoupon/index"})},closeCouponDialog:function(){this.$refs.showCouponDialog.close()},closeSellOutDialog:function(){this.$refs.sellOutDialog.close()},pay:function(){var t=this,e=this.infoObj.scenicSpotsResultList;this.orderTimeControlList=[];for(var i=0;i<e.length;i++){if("SDGP"==e[i].scenicSpotsProperty){if(!e[i].timeControlDetailId)return void C.tip("请选择"+e[i].scenicSpotsShortName+"时段");var o={scenicSpotsId:e[i].scenicSpotsId,timeControlDetailId:e[i].timeControlDetailId};this.orderTimeControlList.push(o)}if("CCGP"==e[i].scenicSpotsProperty){if(!e[i].timeControlDetailId)return void C.tip("请选择"+e[i].scenicSpotsShortName+"场次");var n={scenicSpotsId:e[i].scenicSpotsId,timeControlDetailId:e[i].timeControlDetailId,stadiumsAreaId:e[i].stadiumsAreaId};this.orderTimeControlList.push(n)}}var r=this.certList.filter((function(t){return t.certificateName}));if(0!=this.saleSum)if("Y"==this.isRealName&&r.length<this.saleSum)C.tip("需再填写".concat(this.saleSum-r.length,"位游客信息"));else{if("N"==this.isRealName){if(!this.form.username&&!this.form.phone)return void C.tip("请填写取票人人信息");if(!h(this.form.phone))return void C.tip("手机号不合法")}if(r.length>1){var c=!1,s=!1;if(r.map((function(t){1==t.certificateTypeId?s=!0:c=!0})),c&&s)return C.tip("身份证和其他证件不能同时购票")}this.tmplAuthorize((function(e){t.flagObj=e,"Y"==t.switchValidate&&"popup"==t.codeType?(t.selectComponent("#captcha").reset(),t.selectComponent("#captcha").popup()):t.productReserveCheck()}))}else C.tip("请选择预定数量")},tmplAuthorize:function(e){var i=["FjZws6FiPi4E8igtUjVVUOnBv3qv_rNCrtE900Cdao8","7FUdUE8Z1HZ0As36iUwsU3kIIlI2r5Q302hHuTkQC_k","JlvqhS-SFkMF0Icd4S5eqpnxoQS92Y1PBi4x-9gV7gw"],o={unPayFlag:"N",payNotifyFlag:"N",payCouponReceiveNotifyFlag:"N"};t.requestSubscribeMessage({tmplIds:i,success:function(t){if(console.log("成功",t),"requestSubscribeMessage:ok"===t.errMsg){for(var n=0;n<i.length;n++){var r=i[n];"accept"===t[r]&&("FjZws6FiPi4E8igtUjVVUOnBv3qv_rNCrtE900Cdao8"==r?o.payNotifyFlag="Y":"7FUdUE8Z1HZ0As36iUwsU3kIIlI2r5Q302hHuTkQC_k"==r?o.payCouponReceiveNotifyFlag="Y":"JlvqhS-SFkMF0Icd4S5eqpnxoQS92Y1PBi4x-9gV7gw"==r&&(o.unPayFlag="Y"))}return e(o)}},fail:function(t){return e(o)}})},productReserveCheck:function(e){var i=this.certList.map((function(t){return{certificateNo:t.certificateNo,certificateTypeId:t.certificateTypeId}})),o={arriveDT:this.arriveDT,platform:m.platform,productOnlyNo:this.productOnlyNo,orderCertificateItemsList:i},n=this;n.productName="",(0,c.productReserveCheck)(o).then((function(t){"200"==t.code&&n.saveOrder(e)})).catch((function(i){"52028"!=i.code&&"52029"!=i.code||t.showModal({title:"提示",content:i.message,success:function(t){t.confirm?(n.productOnlyNo=i.data&&i.data.productOnlyNO,n.productName=i.data&&i.data.productName,n.saveOrder(e)):t.cancel&&console.log("用户点击取消")}})}))},saveOrder:function(e){var i=this,n=(new Date).getTime()+Math.floor(1e8*Math.random()).toString(),r=this.couponList&&this.couponList.filter((function(t){return t.checked})).map((function(t){return t.customerCouponReceiveDetailId}))||[],s=this.certList.map((function(t){return d(d({},t),{},{insureProductId:i.insureProductId||""})})),a={validate:e||"",arriveDT:this.arriveDT,certificateTypeNo:"",createOrderUuid:n,orderItemsList:[{arriveDT:this.arriveDT,distributionProductId:this.distributionProductId,couponReceiveIdList:r,orderCertificateItemsList:"N"==this.isRealName?[]:s,productOnlyNo:this.productOnlyNo,productType:this.infoObj.productType,saleSum:this.saleSum}],orderNetType:m.orderNetType,orderTackTicketName:"",orderTackTicketPhone:"",scanQRCodeFlag:this.scanQRCodeFlag,orderTimeControlList:this.orderTimeControlList,remark:this.remark},u=t.getStorageSync("promoterId")||"";u&&(a.orderItemsList[0].promoterId=u),"N"==this.isRealName?(a.orderTackTicketName=this.form.username,a.orderTackTicketPhone=this.form.phone):(a.orderTackTicketName=this.certList[0].certificateName,a.orderTackTicketPhone=this.certList[0].phoneNumber),this.seckillActivityId&&(param.seckillActivityId=seckillActivityId),a.unPayFlag=this.flagObj.unPayFlag,a.payNotifyFlag=this.flagObj.payNotifyFlag,a.payCouponReceiveNotifyFlag=this.flagObj.payCouponReceiveNotifyFlag;var l=this;l.setData({isCreateOrder:!1,showComLoading:!0,showCountMsg:!0,submitOrderBtnClick:!0,loadingMsg:"努力排队中，请勿退出..."}),(0,c.saveOrder)(a).then((function(t){if(clearTimeout(l.createOrderTimeout),"200"==t.code){l.showComLoading=!1,l.showCountMsg=!1;var e="";e=""!=l.productName?l.productName:l.infoObj.productName,o.navigateTo({url:"/packageA/pages/payOrder?&amount="+t.data.actualPayAmout+"&orderBatchNO="+t.data.orderBatchNO+"&orderBatchId="+t.data.orderBatchId+"&productName="+e+"&totalSum="+l.saleSum});var n={orderBatchNO:t.data.orderBatchNO,orderBatchId:t.data.orderBatchId,orderAmount:t.data.actualPayAmout};i.getTrafficStatistics(n)}else"61008"==t.code?setTimeout((function(){l.showComLoading=!1,l.showCountMsg=!1,l.submitOrderBtnClick=!1,l.$refs.showCouponDialog.open("center"),l.coupon={couponName:t.data.couponName,deductionAmount:t.data.deductionAmount,message:t.message}}),1500):"61009"===t.code&&setTimeout((function(){l.showComLoading=!1,l.showCountMsg=!1,l.submitOrderBtnClick=!1,l.sellOutMessage=t.message||"",l.$refs.sellOutDialog.open("center")}),1500)})).catch((function(e){"CREATE_ORDER_DEAL_PROCESSING"===e.code?l.setCreateOrderTimeout(a,1e3):"61002"==e.code?setTimeout((function(){l.showComLoading=!1,l.showCountMsg=!1,l.submitOrderBtnClick=!1,t.navigateTo({url:"/pages/phoneAuthorization/index"})}),1500):(l.showComLoading=!1,l.showCountMsg=!1,l.submitOrderBtnClick=!1,clearTimeout(l.createOrderTimeout))}))},getTrafficStatistics:function(t){var e={orderBatchNO:t.orderBatchNO,orderBatchId:t.orderBatchId,orderAmount:t.orderAmount,createdDate:p(new Date,"{y}-{m}-{d} {h}:{i}:{s}"),visitItemId:v.point4};(0,a.acquire)(e).then((function(t){console.log("景点流量统计",t)}))},setCreateOrderTimeout:function(e,i){var n=this,r=this;r.queryCount=0,this.createOrderTimeout=setTimeout((function(){r.isCreateOrder||(r.isCreateOrder=!0,r.setinterval=setInterval((function(){(0,c.findCreateOrderResult)({createOrderUuid:e.createOrderUuid}).then((function(t){if("200"==t.code){C.hideLoading(),console.log("门票请求200成功-关闭定时器"),clearInterval(r.setinterval),r.showComLoading=!1,r.showCountMsg=!1,r.submitOrderBtnClick=!1;var e="";e=""!=r.productName?r.productName:r.infoObj.productName,o.navigateTo({url:"/packageA/pages/payOrder?&amount="+t.data.actualPayAmout+"&orderBatchNO="+t.data.orderBatchNO+"&orderBatchId="+t.data.orderBatchId+"&productName="+e+"&totalSum="+r.saleSum});var i={orderBatchNO:t.data.orderBatchNO,orderBatchId:t.data.orderBatchId,orderAmount:t.data.actualPayAmout};n.getTrafficStatistics(i)}else"61008"==t.code?(clearInterval(r.setinterval),console.log("61008-关闭定时器"),r.showComLoading=!1,r.showCountMsg=!1,r.submitOrderBtnClick=!1,r.$refs.showCouponDialog.open("center"),r.coupon={couponName:t.data.couponName,deductionAmount:t.data.deductionAmount,message:t.message}):"61009"===t.code?(clearInterval(r.setinterval),console.log("61009-关闭定时器"),r.showComLoading=!1,r.showCountMsg=!1,r.submitOrderBtnClick=!1,r.sellOutMessage=t.message||"",r.$refs.sellOutDialog.open("center")):"52022"!=t.code&&"61009"!=t.code&&"61008"!==t.code&&t.message&&-1==t.message.indexOf("当前访问人数过多，请稍后重试")&&-1==t.message.indexOf("系统繁忙，请稍后重试")&&(console.log("门票接口错误-关闭定时器"),clearInterval(r.setinterval),r.showComLoading=!1,r.showCountMsg=!1,r.submitOrderBtnClick=!1)})).catch((function(e){e.code&&e.message?"61002"==e.code?(console.log("手机未授权-关闭定时器"),clearInterval(r.setinterval),setTimeout((function(){r.showComLoading=!1,r.showCountMsg=!1,r.submitOrderBtnClick=!1,t.navigateTo({url:"/pages/phoneAuthorization/index"})}),1500)):"52022"==e.code?console.log("52022-接着查"):e.message&&-1==e.message.indexOf("当前访问人数过多，请稍后重试")&&-1==e.message.indexOf("系统繁忙，请稍后重试")&&(console.log("异常错误-关闭定时器"),clearInterval(r.setinterval),r.showComLoading=!1,r.showCountMsg=!1,r.submitOrderBtnClick=!1):console.log("52022-接着查2")})),r.queryCount>=55&&(console.log("查询次数超时-关闭定时器"),clearInterval(r.setinterval),r.showComLoading=!1,r.showCountMsg=!1,r.submitOrderBtnClick=!1),r.queryCount++}),2e3))}),i)},openBookTip:function(){this.$refs.bookTip.open()},getDate:function(t,e,i){this.arriveDT=t,this.salePrice=e},dateChang:function(t,e,i){var o=this;this.salePrice=e,this.arriveDT=t,this.infoObj.scenicSpotsResultList.map((function(t){o.$set(t,"time",""),o.$set(t,"timeControlDetailId","")})),this.findSafeProductList()},openTime:function(t,e){var i=this;this.timeIndex=e;var o=t.timeControlDetailId||"";this.chooseTimeTitle=t.scenicSpotsShortName+"时段选择";var n={businessOrgId:t.businessOrgId,controlDate:this.arriveDT,scenicSpotsId:t.scenicSpotsId,productId:this.infoObj.productId,productType:this.infoObj.productType,timeControlType:m.timeControlType,orderNetType:m.orderNetType};if("SDGP"==t.scenicSpotsProperty)(0,c.findScenicSpotsTime)(n).then((function(t){if("200"==t.code){i.$refs.timePop.open();var e=t.data.timeDetailList;i.timeDetailList=e.map((function(e){return i.$set(e,"check",!1),o==e.timeControlDetailId&&(e.check=!0),e.scenicSpotsId=t.data.scenicSpotsId,e}))}}));else{if("CCGP"!=t.scenicSpotsProperty)return C.tip("非时段购票");n.stadiumsAreaId=t.stadiumsAreaId,(0,c.findPerformanceTime)(n).then((function(t){if("200"==t.code){i.$refs.timePop.open();var e=t.data.timeDetailList;i.timeDetailList=e.map((function(e){return i.$set(e,"check",!1),o==e.performancePlanDetailId&&(e.check=!0),e.scenicSpotsId=t.data.scenicSpotsId,e}))}}))}},checkTime:function(t,e){var i=this;if(!(t.totalSum-t.saleSum<1)){var o=this.infoObj.scenicSpotsResultList;o.map((function(t){if(t.scenicSpotsId==i.timeDetailList[e].scenicSpotsId)return t.time=i.timeDetailList[e].controlTimeSlot,i.timeDetailList[e].performancePlanDetailId&&(t.timeControlDetailId=i.timeDetailList[e].performancePlanDetailId),i.timeDetailList[e].timeControlDetailId&&(t.timeControlDetailId=i.timeDetailList[e].timeControlDetailId),t})),this.infoObj.scenicSpotsResultList=o,this.$refs.timePop.close(),this.timeDetailList.map((function(t){return t.check=!1,t})),t.check=!0}},submitTime:function(){var t=this.timeDetailList.filter((function(t){return t.check}));if(0==t.length)C.tip("请选择时段");else{var e=t[0].performancePlanDetailId||t[0].timeControlDetailId;this.$set(this.infoObj.scenicSpotsResultList[this.timeIndex],"time",t[0].controlTimeSlot),this.$set(this.infoObj.scenicSpotsResultList[this.timeIndex],"timeControlDetailId",e),this.$refs.timePop.close()}},add:function(){this.saleSum<this.maxValue?(this.saleSum++,this.certList.push({}),this.handleCouponCheck()):C.tip("达到最大购买数量")},reduce:function(){this.saleSum>this.minValue&&(this.saleSum--,this.certList.pop(),this.handleCouponCheck())},blurNum:function(t){t.detail.value>this.maxValue?this.saleSum=this.maxValue:t.detail.value<this.minValue?this.saleSum=this.minValue:this.saleSum=t.detail.value;var e=this.saleSum-this.certList.length;if(e>=0)for(var i=0;i<e;i++)this.certList.push({});else{var o=this.certList.length+e-1;this.certList.splice(o,-e)}this.handleCouponCheck()},checkContact:function(t){var e=this;if(t.check)this.certList.map((function(i,o){return i.certificateNo==t.certificateNo&&(e.certList[o]={}),i}));else{if(-1==this.certificateTypeList.findIndex((function(e){return e.certificateTypeId==t.certificateTypeId})))return void C.tip("该产品不支持"+t.certificateTypeName+"！");if("Y"==this.faceCollectionFlag&&""==t.photoUrl)return void C.tip("请补录人脸信息！");if("Y"==this.faceCollectionFlag&&"Y"===this.isRealPerson&&1==t.certificateTypeId&&0==t.contrastFaceVerifyFlag)return void C.tip("未实人认证");if("Y"==this.faceCollectionFlag&&"Y"===this.isRealPerson&&1==t.certificateTypeId&&3==t.contrastFaceVerifyFlag)return void C.tip("实人认证中");if("Y"==this.faceCollectionFlag&&"Y"===this.isRealPerson&&1==t.certificateTypeId&&4==t.contrastFaceVerifyFlag)return void C.tip("实人认证未通过");var i=-1;if(this.certList.map((function(t,e){-1!=i||t.certificateName||(i=e)})),-1==i)return C.tip("游客信息填写完毕");var o={certificateName:t.frequentContactsName,certificateNo:t.certificateNo,certificateTypeId:t.certificateTypeId,certificateTypeName:t.certificateTypeName,facePicPath:t.photoUrl,phoneNumber:t.frequentContactsPhone};this.certList[i]=o,this.findSafeProductList()}t.check=!t.check},handleClear:function(t,e){this.contactList.map((function(e){e.certificateNo==t.certificateNo&&(e.check=!1)})),this.certList[e]={}},openContact:function(t){"Y"==this.isRealName?(this.pIndex=t,this.contactList.map((function(t){t.select=!1,t.check&&(t.select=!0)})),this.$refs.contactPop.open()):this.$refs.contactPop1.open()},selectContact:function(t){if(this.contactList.filter((function(t){return t.select})).length>=this.saleSum&&!t.select)return C.tip("人数超出购买数量");if(!t.select){if(-1==this.certificateTypeList.findIndex((function(e){return e.certificateTypeId==t.certificateTypeId})))return void C.tip("该产品不支持"+t.certificateTypeName+"！");if("Y"==this.faceCollectionFlag&&""==t.photoUrl)return void C.tip("请补录人脸信息！");if("Y"==this.faceCollectionFlag&&"Y"===this.isRealPerson&&1==t.certificateTypeId&&0==t.contrastFaceVerifyFlag)return void C.tip("未实人认证");if("Y"==this.faceCollectionFlag&&"Y"===this.isRealPerson&&1==t.certificateTypeId&&3==t.contrastFaceVerifyFlag)return void C.tip("实人认证中");if("Y"==this.faceCollectionFlag&&"Y"===this.isRealPerson&&1==t.certificateTypeId&&4==t.contrastFaceVerifyFlag)return void C.tip("实人认证未通过")}t.select=!t.select},editContact:function(t,e){if(1!=t.certificateTypeId||"Y"!==this.isRealPerson||0==t.contrastFaceVerifyFlag||4==t.contrastFaceVerifyFlag){this.editIndex=-1,t.select&&(this.editIndex=e);var i={frequentContactsName:t.frequentContactsName,certificateNo:t.certificateNo,certificateTypeId:t.certificateTypeId,certificateTypeName:t.certificateTypeName,frequentContactsPhone:t.frequentContactsPhone,individualFrequentContactsId:t.individualFrequentContactsId,photoUrl:t.photoUrl,userId:t.userId,certificateTypeList:this.certificateTypeList};o.navigateTo({url:"/packageMine/pages/contacts/addContacts?edit=true&info="+encodeURIComponent(JSON.stringify(i))+"&index="+e+"&faceCollectionFlag="+this.faceCollectionFlag+"&fromPage=order"})}else C.tip("核验中或核验结束的不允许修改")},addContact:function(){this.editIndex=-1,o.navigateTo({url:"/packageMine/pages/contacts/addContacts?faceCollectionFlag="+this.faceCollectionFlag+"&fromPage=order"})},selectContact1:function(t){this.individualFrequentContactsId=t.individualFrequentContactsId,this.form.username=t.frequentContactsName,this.form.phone=t.frequentContactsPhone,this.$refs.contactPop1.close(),this.findSafeProductList()},submitContact:function(){var t=this;this.certList=[],this.contactList.map((function(e){if(e.check=!1,e.select){e.check=!0;var i={certificateName:e.frequentContactsName,certificateNo:e.certificateNo,certificateTypeId:e.certificateTypeId,certificateTypeName:e.certificateTypeName,facePicPath:e.photoUrl,phoneNumber:e.frequentContactsPhone};t.certList.push(i)}}));for(var e=this.certList.length,i=0;i<this.saleSum-e;i++)this.certList.push({});this.$refs.contactPop.close(),this.findSafeProductList()},geOmit:function(t){var e=t+"";return e=e.replace(/(.*)(.{4})$/,"$1****")},openCoupon:function(){this.$refs.couponPop.open()},selectCoupon:function(t,e){var i=this;this.couponIndex=e;var o=!0,n=this.couponList&&this.couponList.filter((function(t){return t.checked}))||[];if(t.checked||n.length!==Number(this.saleSum)){this.couponList.map((function(e,n){return i.couponId&&t.couponId!==i.couponId?(C.tip("请选择相同类型的优惠券进行叠加"),o=!1):t.couponId!==i.couponId&&i.couponId?e.checked=e.checked:e.checked=t.customerCouponReceiveDetailId===e.customerCouponReceiveDetailId?!e.checked:e.checked,e}));var r=this.couponList&&this.couponList.find((function(t){return t.checked}))||null;this.couponId=r&&r.couponId||"";var c=this.couponList&&this.couponList.reduce((function(t,e){return e.checked&&(t+=Number(e.deductionAmount)),t}),0)||"";this.couponAmout=""===c?"":Number(c.toFixed(2)),(this.couponList&&this.couponList.filter((function(t){return t.checked}))||[]).length===Number(this.saleSum)&&o&&this.$refs.couponPop.close()}else C.tip("优惠券数量不可超过预订数量")},couponChooseConfirm:function(){this.$refs.couponPop.close()},handleCouponCheck:function(){var t=this;if(this.couponList&&this.couponList.length){this.couponId=this.couponList[0].couponId||"",this.couponList=this.couponList.reduce((function(e,i,o){var n=e.filter((function(t){return t.checked})),r=!1;return i.couponId===t.couponId&&n.length<t.saleSum&&(r=!0),e.push(d(d({},i),{},{checked:r})),e}),[]);var e=this.couponList&&this.couponList.reduce((function(t,e){return e.checked&&(t+=Number(e.deductionAmount)),t}),0)||"";this.couponAmout=""===e?"":Number(e.toFixed(2))}},openSell:function(){this.$refs.sellPop.open()},checkProd:function(t){this.prodList[t].check=!this.prodList[t].check},closeProd:function(){},openTip:function(t){this.$refs.insurePop.open(),this.activeRow=t||{}},openInsure:function(){this.$refs.insurePop.open()},openState:function(){this.$refs.statePop.open()},checkInsure:function(t){this.notAllowedInsure||(t.insureFlag?(this.insureProductId="",this.activeRow={}):(this.insureProductId=t.insureProductId,this.activeRow=t),this.insureProductList=this.insureProductList.map((function(e){return e.children=e.children.map((function(e){var i=!1;return e.insureProductId===t.insureProductId&&(i=!e.insureFlag),d(d({},e),{},{insureFlag:i})})),d({},e)})))},closeDetail:function(){this.$refs.bookTip&&this.$refs.bookTip.close(),this.$refs.timePop&&this.$refs.timePop.close(),this.$refs.contactPop&&this.$refs.contactPop.close(),this.$refs.contactPop1&&this.$refs.contactPop1.close(),this.$refs.couponPop&&this.$refs.couponPop.close(),this.$refs.sellPop&&this.$refs.sellPop.close(),this.$refs.insurePop&&this.$refs.insurePop.close(),this.$refs.statePop&&this.$refs.statePop.close(),this.$refs.pricePop&&this.$refs.pricePop.close()},back:function(){1==getCurrentPages().length?o.redirectTo({url:"/pages/home/home"}):o.navigateBack({delta:1})},handlerVerify:function(t){console.log(t,"验证码验证结果回调"),t.detail[0]||this.productReserveCheck(t.detail[1])}}});e.default=L}).call(this,i(1).default,i(2).default)},349:function(t,e,i){"use strict";i.r(e);var o=i(350),n=i.n(o);for(var r in o)["default"].indexOf(r)<0&&function(t){i.d(e,t,(function(){return o[t]}))}(r);e.default=n.a},350:function(t,e,i){}},[[343,"common/runtime","common/vendor"]]]); 
 			}); 	require("packageA/pages/book.js");
 		__wxRoute = 'packageA/pages/payOrder';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packageA/pages/payOrder.js';	define("packageA/pages/payOrder.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(global.webpackJsonp=global.webpackJsonp||[]).push([["packageA/pages/payOrder"],{351:function(t,e,a){"use strict";(function(t,e){var r=a(4);a(26),r(a(25));var n=r(a(352));t.__webpack_require_UNI_MP_PLUGIN__=a,e(n.default)}).call(this,a(1).default,a(2).createPage)},352:function(t,e,a){"use strict";a.r(e);var r=a(353),n=a(355);for(var o in n)["default"].indexOf(o)<0&&function(t){a.d(e,t,(function(){return n[t]}))}(o);a(357);var i=a(40),c=Object(i.default)(n.default,r.render,r.staticRenderFns,!1,null,"89a220b2",null,!1,r.components,void 0);c.options.__file="packageA/pages/payOrder.vue",e.default=c.exports},353:function(t,e,a){"use strict";a.r(e);var r=a(354);a.d(e,"render",(function(){return r.render})),a.d(e,"staticRenderFns",(function(){return r.staticRenderFns})),a.d(e,"recyclableRender",(function(){return r.recyclableRender})),a.d(e,"components",(function(){return r.components}))},354:function(t,e,a){"use strict";a.r(e),a.d(e,"render",(function(){return r})),a.d(e,"staticRenderFns",(function(){return o})),a.d(e,"recyclableRender",(function(){return n})),a.d(e,"components",(function(){}));var r=function(){this.$createElement;var t=(this._self._c,this.__get_style([this.styleColor]));this.$mp.data=Object.assign({},{$root:{s0:t}})},n=!1,o=[];r._withStripped=!0},355:function(t,e,a){"use strict";a.r(e);var r=a(356),n=a.n(r);for(var o in r)["default"].indexOf(o)<0&&function(t){a.d(e,t,(function(){return r[t]}))}(o);e.default=n.a},356:function(t,e,a){"use strict";(function(t,r){Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var n=a(33),o=a(176),i=a(30),c=(i.formatTime,i.parseTime,i.intervalTime),u=a(35),d=u.mark,s=(u.server,a(36)),h=a(37),l=(h.pagePoint,h.btnPoint),m={components:{},data:function(){return{h5ip:d.imgServer+"/weChatPic",tipFlag:!1,amount:"",actualPayAmout:"",productName:"",comboName:"",touristRouteName:"",totalSum:1,dateStr:"06-29 14:00-19:00",orderBatchNO:"",orderBatchId:"",fromPage:"",countDownTime:{d:"",h:"",m:"",s:""},timer:null,touristTicktList:[],orderPayBatchNO:"",thirdPaymentOrderNo:""}},onLoad:function(t){console.log("option",t),this.amount=t.amount||0,this.totalSum=t.totalSum||1,this.productName=t.productName||"",this.comboName=t.comboName||"",this.touristRouteName=t.touristRouteName||"",this.dateStr=t.dateStr||"",this.orderBatchNO=t.orderBatchNO,this.orderBatchId=t.orderBatchId,this.fromPage=t.fromPage,this.queryValue(),this.queryCusOrderPayAmountAndAutoTime();var e=t.touristTicktList||"";""!=e&&(this.touristTicktList=JSON.parse(e))},onShow:function(){},onUnload:function(){clearInterval(this.timer),"orderList"==this.fromPage?1==getCurrentPages().length?t.redirectTo({url:"/pages/home/home"}):t.navigateBack({delta:1}):1==getCurrentPages().length?t.redirectTo({url:"/pages/home/home"}):t.navigateBack({delta:2})},methods:{queryCusOrderPayAmountAndAutoTime:function(){var t=this,e={orderBatchId:this.orderBatchId};(0,n.queryCusOrderPayAmountAndAutoTime)(e).then((function(e){var a=1e3*e.data.orderAutoTime;t.actualPayAmout=Number(e.data.actualPayAmout).toFixed(2),t.countDown(a)}))},queryValue:function(){var t=this;(0,n.queryCacaePropertyValue)({propKey:"wecheat.pay.and.return.message.notify"}).then((function(e){t.tipFlag="Y"==e.data}))},countDown:function(t){var e=this;null!=this.timer&&clearInterval(this.timer),e.timer=setInterval((function(){if(console.log("支付倒计时"),t<=0){clearInterval(e.timer);var a={orderPayBatchNO:e.orderPayBatchNO,thirdPaymentOrderNo:e.thirdPaymentOrderNo,paymentTypeId:d.paymentTypeId};if(!e.orderPayBatchNO||!e.thirdPaymentOrderNo)return void r.navigateTo({url:"/packageA/pages/payStatus?payStatus=0&orderBatchId="+e.orderBatchId+"&orderBatchNO="+e.orderBatchNO+"&actualPayAmout="+e.actualPayAmout});s.loading("确认支付结果"),e.checkStatus(a)}else e.countDownTime=c(t);t-=1e3}),1e3)},checkStatus:function(t){var e=this;(0,n.checkPayOrderStatus)(t).then((function(t){s.hideLoading(),console.log(t,"-------打印支付状态-------"),r.navigateTo({url:"/packageA/pages/payStatus?payStatus=1&orderBatchId="+e.orderBatchId+"&orderBatchNO="+e.orderBatchNO+"&actualPayAmout="+e.actualPayAmout}),e.getTrafficStatistics()})).catch((function(){s.hideLoading(),r.navigateTo({url:"/packageA/pages/payStatus?payStatus=0&orderBatchId="+e.orderBatchId+"&orderBatchNO="+e.orderBatchNO+"&actualPayAmout="+e.actualPayAmout}),s.hideLoading()}))},pay:function(){var t=this,e={orderBatchNO:this.orderBatchNO,paymentTypeId:2};s.loading("正在请求支付"),(0,n.payOrder)(e).then((function(e){var a=JSON.parse(e.data.redirectUrl);t.amount=e.data.amount,t.orderPayBatchNO=e.data.orderPayBatchNO,t.thirdPaymentOrderNo=e.data.thirdPaymentOrderNo,s.hideLoading(),r.requestPayment({timeStamp:a.timeStamp,nonceStr:a.nonceStr,package:a.package,signType:a.signType,paySign:a.paySign,success:function(e){var a={orderPayBatchNO:t.orderPayBatchNO,thirdPaymentOrderNo:t.thirdPaymentOrderNo,paymentTypeId:d.paymentTypeId};s.loading("确认支付结果"),t.checkStatus(a)},fail:function(e){console.log(e,"支付失败"),s.hideLoading(),r.navigateTo({url:"/packageA/pages/payStatus?payStatus=0&orderBatchId="+t.orderBatchId+"&orderBatchNO="+t.orderBatchNO+"&actualPayAmout="+t.actualPayAmout})}})})).catch((function(){s.hideLoading()}))},getTrafficStatistics:function(){var t={orderAmount:this.amount,visitItemId:l.point5};(0,o.acquire)(t).then((function(t){console.log("景点流量统计",t)}))}}};e.default=m}).call(this,a(2).default,a(1).default)},357:function(t,e,a){"use strict";a.r(e);var r=a(358),n=a.n(r);for(var o in r)["default"].indexOf(o)<0&&function(t){a.d(e,t,(function(){return r[t]}))}(o);e.default=n.a},358:function(t,e,a){}},[[351,"common/runtime","common/vendor"]]]); 
 			}); 	require("packageA/pages/payOrder.js");
 		__wxRoute = 'packageA/pages/payStatus';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packageA/pages/payStatus.js';	define("packageA/pages/payStatus.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(global.webpackJsonp=global.webpackJsonp||[]).push([["packageA/pages/payStatus"],{359:function(t,e,n){"use strict";(function(t,e){var r=n(4);n(26),r(n(25));var a=r(n(360));t.__webpack_require_UNI_MP_PLUGIN__=n,e(a.default)}).call(this,n(1).default,n(2).createPage)},360:function(t,e,n){"use strict";n.r(e);var r=n(361),a=n(363);for(var o in a)["default"].indexOf(o)<0&&function(t){n.d(e,t,(function(){return a[t]}))}(o);n(365);var c=n(40),u=Object(c.default)(a.default,r.render,r.staticRenderFns,!1,null,"e1fc762e",null,!1,r.components,void 0);u.options.__file="packageA/pages/payStatus.vue",e.default=u.exports},361:function(t,e,n){"use strict";n.r(e);var r=n(362);n.d(e,"render",(function(){return r.render})),n.d(e,"staticRenderFns",(function(){return r.staticRenderFns})),n.d(e,"recyclableRender",(function(){return r.recyclableRender})),n.d(e,"components",(function(){return r.components}))},362:function(t,e,n){"use strict";n.r(e),n.d(e,"render",(function(){return r})),n.d(e,"staticRenderFns",(function(){return o})),n.d(e,"recyclableRender",(function(){return a})),n.d(e,"components",(function(){}));var r=function(){this.$createElement;var t=(this._self._c,this.__get_style([this.styleColor]));this.$mp.data=Object.assign({},{$root:{s0:t}})},a=!1,o=[];r._withStripped=!0},363:function(t,e,n){"use strict";n.r(e);var r=n(364),a=n.n(r);for(var o in r)["default"].indexOf(o)<0&&function(t){n.d(e,t,(function(){return r[t]}))}(o);e.default=a.a},364:function(t,e,n){"use strict";(function(t,r){Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0,n(33);var a=n(30),o=(a.formatTime,a.parseTime,n(36),n(35).mark,{components:{},data:function(){return{payStatus:0,amount:0,orderBatchId:"",orderBatchNO:"",timer:null,second:5}},computed:{getAmount:function(){return Number(this.amount).toFixed(2)}},onLoad:function(t){console.log(t),this.amount=t.actualPayAmout,this.payStatus=t.payStatus,this.orderBatchId=t.orderBatchId,this.orderBatchNO=t.orderBatchNO},onShow:function(){},methods:{rePay:function(){t.redirectTo({url:"/packageA/pages/payOrder?&amount="+this.amount+"&orderBatchNO="+this.orderBatchNO+"&orderBatchId="+this.orderBatchId})},check:function(){r.redirectTo({url:"/packageMine/pages/appointmentInfo/index?orderBatchId="+this.orderBatchId+"&orderBatchNO="+this.orderBatchNO+"&fromPage=payOrder"})},backHome:function(){t.redirectTo({url:"/pages/home/home"})}},onUnload:function(){clearInterval(this.timer)}});e.default=o}).call(this,n(2).default,n(1).default)},365:function(t,e,n){"use strict";n.r(e);var r=n(366),a=n.n(r);for(var o in r)["default"].indexOf(o)<0&&function(t){n.d(e,t,(function(){return r[t]}))}(o);e.default=a.a},366:function(t,e,n){}},[[359,"common/runtime","common/vendor"]]]); 
 			}); 	require("packageA/pages/payStatus.js");
 	