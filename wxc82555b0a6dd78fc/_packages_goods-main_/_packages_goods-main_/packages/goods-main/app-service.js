/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx70=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx70:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx70 || [];
function gz$gwx70_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_1)return __WXML_GLOBAL__.ops_cached.$gwx70_1
__WXML_GLOBAL__.ops_cached.$gwx70_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[1])
Z([[6],[[7],[3,'classes']],[3,'root']])
Z(z[6])
Z([[7],[3,'itemStyle']])
Z([[9],[[9],[[9],[[9],[[8],'tap',[[8],'en',[1,'click']]],[[8],'touchstart',[[8],'en',[1,'onTouchStart']]]],[[8],'touchmove',[[8],'en',[1,'onTouchMove']]]],[[8],'touchend',[[8],'en',[1,'onTouchEnd']]]],[[8],'touchcancel',[[8],'en',[1,'onTouchEnd']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx70_1);return __WXML_GLOBAL__.ops_cached.$gwx70_1
}
function gz$gwx70_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_2)return __WXML_GLOBAL__.ops_cached.$gwx70_2
__WXML_GLOBAL__.ops_cached.$gwx70_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx70_2);return __WXML_GLOBAL__.ops_cached.$gwx70_2
}
function gz$gwx70_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_3)return __WXML_GLOBAL__.ops_cached.$gwx70_3
__WXML_GLOBAL__.ops_cached.$gwx70_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,true])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([3,'bottom'])
Z(z[2])
Z([[7],[3,'value']])
Z([[7],[3,'zIndex']])
Z(z[6])
Z([3,'guarantee-pop__container'])
Z([[7],[3,'time']])
Z([3,'guarantee-pop__content hide-scrollbar'])
Z([[7],[3,'lifeCycle']])
Z([[7],[3,'loading']])
Z(z[0])
Z([3,'item'])
Z([[7],[3,'items']])
Z([3,'key'])
Z(z[0])
Z(z[1])
Z([[7],[3,'item']])
Z([[8],'onClick',[[8],'en',[1,'clickItem']]])
Z([[7],[3,'docs']])
Z([3,'guarantee-pop__footer'])
Z(z[1])
Z([[8],'tap',[[8],'en',[1,'onShowEffective']]])
Z(z[0])
Z([3,'arrow'])
Z([[7],[3,'hasPaid']])
Z([[6],[[7],[3,'docs']],[3,'declare_2021']])
Z(z[0])
Z(z[1])
Z(z[29])
Z([[8],'close',[[8],'en',[1,'onCloseDeclare']]])
Z([[7],[3,'showDeclare']])
Z([[2,'+'],[[7],[3,'zIndex']],[1,1]])
Z(z[0])
Z(z[1])
Z([[6],[[7],[3,'docs']],[3,'effective']])
Z([[8],'close',[[8],'en',[1,'onCloseEffective']]])
Z([[7],[3,'showEffective']])
Z(z[35])
Z(z[0])
Z(z[1])
Z([[6],[[7],[3,'docs']],[3,'pickup']])
Z([[8],'close',[[8],'en',[1,'onClosePickup']]])
Z([[6],[[7],[3,'docs']],[3,'icon']])
Z([[7],[3,'showPickup']])
Z(z[35])
Z(z[0])
Z(z[1])
Z([[6],[[7],[3,'docs']],[3,'damageSubsidy']])
Z([[8],'close',[[8],'en',[1,'onCloseDamageSubsidy']]])
Z(z[46])
Z([[7],[3,'showDamageSubsidy']])
Z(z[35])
Z(z[0])
Z(z[1])
Z([[6],[[7],[3,'docs']],[3,'beautyRights']])
Z([[8],'close',[[8],'en',[1,'onCloseBeautyRights']]])
Z(z[46])
Z([[7],[3,'showBeautyRights']])
Z(z[35])
Z(z[0])
Z(z[1])
Z([[6],[[7],[3,'docs']],[3,'eatRights']])
Z([[8],'close',[[8],'en',[1,'onCloseEatRights']]])
Z(z[46])
Z([[7],[3,'showEatRights']])
Z(z[35])
})(__WXML_GLOBAL__.ops_cached.$gwx70_3);return __WXML_GLOBAL__.ops_cached.$gwx70_3
}
function gz$gwx70_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_4)return __WXML_GLOBAL__.ops_cached.$gwx70_4
__WXML_GLOBAL__.ops_cached.$gwx70_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'arrow-left'])
Z([3,'top-left'])
Z([1,true])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([3,'bottom'])
Z(z[4])
Z([[7],[3,'value']])
Z([[7],[3,'zIndex']])
Z(z[8])
Z([[6],[[7],[3,'content']],[3,'content']])
})(__WXML_GLOBAL__.ops_cached.$gwx70_4);return __WXML_GLOBAL__.ops_cached.$gwx70_4
}
function gz$gwx70_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_5)return __WXML_GLOBAL__.ops_cached.$gwx70_5
__WXML_GLOBAL__.ops_cached.$gwx70_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'arrow-left'])
Z([3,'top-left'])
Z([1,true])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([3,'bottom'])
Z(z[4])
Z([[7],[3,'value']])
Z([[7],[3,'zIndex']])
Z(z[8])
Z([[6],[[7],[3,'content']],[3,'content']])
})(__WXML_GLOBAL__.ops_cached.$gwx70_5);return __WXML_GLOBAL__.ops_cached.$gwx70_5
}
function gz$gwx70_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_6)return __WXML_GLOBAL__.ops_cached.$gwx70_6
__WXML_GLOBAL__.ops_cached.$gwx70_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'arrow-left'])
Z([3,'top-left'])
Z([1,true])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([3,'bottom'])
Z(z[4])
Z([[7],[3,'value']])
Z([[7],[3,'zIndex']])
Z(z[8])
Z([[7],[3,'data']])
Z([3,'index'])
Z([3,'c'])
Z([[6],[[7],[3,'data']],[3,'content']])
Z(z[12])
Z([[6],[[7],[3,'c']],[3,'subTitle']])
})(__WXML_GLOBAL__.ops_cached.$gwx70_6);return __WXML_GLOBAL__.ops_cached.$gwx70_6
}
function gz$gwx70_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_7)return __WXML_GLOBAL__.ops_cached.$gwx70_7
__WXML_GLOBAL__.ops_cached.$gwx70_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'arrow-left'])
Z([3,'top-left'])
Z([1,true])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([3,'bottom'])
Z(z[4])
Z([[7],[3,'value']])
Z([[7],[3,'zIndex']])
Z(z[8])
Z([[6],[[7],[3,'content']],[3,'content']])
})(__WXML_GLOBAL__.ops_cached.$gwx70_7);return __WXML_GLOBAL__.ops_cached.$gwx70_7
}
function gz$gwx70_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_8)return __WXML_GLOBAL__.ops_cached.$gwx70_8
__WXML_GLOBAL__.ops_cached.$gwx70_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'arrow-left'])
Z([3,'top-left'])
Z([1,true])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([3,'bottom'])
Z(z[4])
Z([[7],[3,'value']])
Z([[7],[3,'zIndex']])
Z(z[8])
Z([3,'index'])
Z([3,'c'])
Z([[6],[[7],[3,'contentFormat']],[3,'content']])
Z(z[11])
Z([3,'content1'])
Z([[6],[[7],[3,'c']],[3,'subTitle']])
Z([3,'rindex'])
Z([3,'row'])
Z([[6],[[7],[3,'c']],[3,'desc']])
Z(z[17])
Z([3,'dindex'])
Z([3,'c1'])
Z([[7],[3,'row']])
Z(z[21])
Z([3,'guarantee-effective__inline'])
Z([[2,'&&'],[[6],[[7],[3,'c1']],[3,'text']],[[2,'!'],[[6],[[7],[3,'c1']],[3,'url']]]])
Z([[6],[[7],[3,'c1']],[3,'url']])
Z([[6],[[6],[[7],[3,'c']],[3,'content']],[3,'length']])
Z([3,'cindex'])
Z([3,'item'])
Z([[6],[[7],[3,'c']],[3,'content']])
Z(z[29])
Z([3,'guarantee-effective__list-item'])
Z([[6],[[7],[3,'item']],[3,'subText']])
Z([[6],[[7],[3,'item']],[3,'effective']])
Z(z[0])
Z([3,'#00B355'])
Z([3,'passed'])
Z(z[0])
Z([3,'#969799'])
Z([3,'close'])
})(__WXML_GLOBAL__.ops_cached.$gwx70_8);return __WXML_GLOBAL__.ops_cached.$gwx70_8
}
function gz$gwx70_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_9)return __WXML_GLOBAL__.ops_cached.$gwx70_9
__WXML_GLOBAL__.ops_cached.$gwx70_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([3,'guarantee-item__title'])
Z([[8],'tap',[[8],'en',[1,'onClick']]])
Z([[6],[[7],[3,'content']],[3,'event']])
Z([3,'_tic'])
Z([3,'guarantee-item__title-icon'])
Z([3,'arrow'])
})(__WXML_GLOBAL__.ops_cached.$gwx70_9);return __WXML_GLOBAL__.ops_cached.$gwx70_9
}
function gz$gwx70_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_10)return __WXML_GLOBAL__.ops_cached.$gwx70_10
__WXML_GLOBAL__.ops_cached.$gwx70_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'arrow-left'])
Z([3,'top-left'])
Z([1,true])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([3,'bottom'])
Z(z[4])
Z([[7],[3,'value']])
Z([[7],[3,'zIndex']])
Z(z[8])
Z([[6],[[7],[3,'content']],[3,'content']])
})(__WXML_GLOBAL__.ops_cached.$gwx70_10);return __WXML_GLOBAL__.ops_cached.$gwx70_10
}
function gz$gwx70_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_11)return __WXML_GLOBAL__.ops_cached.$gwx70_11
__WXML_GLOBAL__.ops_cached.$gwx70_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'!'],[[7],[3,'supportSkuDirectOrder']]],[[2,'||'],[[7],[3,'priorUse']],[[7],[3,'showInstallment']]]])
Z([3,'sku-payways'])
Z([3,'payways-type'])
Z([[7],[3,'priorUse']])
Z([3,'_p'])
Z([a,[[2,'?:'],[1,true],[1,'msg'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'payWaysData']],[3,'payWay']],[1,'PRIOR_USE']],[1,'on'],[1,'']],[3,' '],[[2,'?:'],[1,true],[1,'prior_use'],[1,'']],[3,' '],[[2,'?:'],[[2,'!'],[[7],[3,'canPriorUse']]],[1,'off'],[1,'']],[3,' t-text']])
Z([[8],'tap',[[9],[[8],'en',[1,'selectType']],[[8],'args',[[4],[[5],[1,'PRIOR_USE']]]]]])
Z([3,'_tic'])
Z([3,'icon'])
Z([[7],[3,'showInstallment']])
Z(z[4])
Z([a,z[5][1],z[5][2],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'payWaysData']],[3,'payWay']],[1,'installment']],[1,'on'],[1,'']],z[5][8]])
Z([[8],'tap',[[9],[[8],'en',[1,'selectType']],[[8],'args',[[4],[[5],[1,'installment']]]]]])
Z([[6],[[7],[3,'installment']],[3,'badge']])
Z(z[7])
Z([[2,'==='],[[6],[[7],[3,'payWaysData']],[3,'payWay']],[1,'installment']])
})(__WXML_GLOBAL__.ops_cached.$gwx70_11);return __WXML_GLOBAL__.ops_cached.$gwx70_11
}
function gz$gwx70_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_12)return __WXML_GLOBAL__.ops_cached.$gwx70_12
__WXML_GLOBAL__.ops_cached.$gwx70_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showPriorUseTips']])
Z([[2,'==='],[[6],[[7],[3,'payWaysData']],[3,'payWay']],[1,'PRIOR_USE']])
})(__WXML_GLOBAL__.ops_cached.$gwx70_12);return __WXML_GLOBAL__.ops_cached.$gwx70_12
}
function gz$gwx70_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_13)return __WXML_GLOBAL__.ops_cached.$gwx70_13
__WXML_GLOBAL__.ops_cached.$gwx70_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'themeVars']])
Z([[2,'&&'],[[7],[3,'recommend']],[[2,'!'],[[6],[[7],[3,'this']],[3,'isSyncOrder']]]])
Z([3,'_p'])
Z([3,'prior_use'])
Z([[8],'tap',[[8],'en',[1,'updatePopUp']]])
Z([3,'_tic'])
Z([a,[[2,'?:'],[1,true],[1,'icon'],[1,'']],[3,' '],[[2,'?:'],[1,true],[[6],[[7],[3,'recommend']],[3,'payChannel']],[1,'']]])
Z([[2,'==='],[[6],[[7],[3,'recommend']],[3,'payChannel']],[1,'PRIOR_USE']])
Z(z[5])
Z([3,'service-bar__intro-arrow'])
Z([3,'arrow'])
Z([3,'14'])
Z([[6],[[7],[3,'payWaysData']],[3,'show']])
Z(z[5])
Z(z[2])
Z([3,'去使用'])
Z([3,'prior_use__first'])
Z([3,'none'])
Z([[8],'close',[[8],'en',[1,'toUse']]])
})(__WXML_GLOBAL__.ops_cached.$gwx70_13);return __WXML_GLOBAL__.ops_cached.$gwx70_13
}
function gz$gwx70_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_14)return __WXML_GLOBAL__.ops_cached.$gwx70_14
__WXML_GLOBAL__.ops_cached.$gwx70_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([[6],[[7],[3,'presaleProgressOpt']],[3,'show']])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b7-57']])
Z(z[0])
Z([3,'presaleProgressBlock'])
Z([[7],[3,'presaleProgressOpt']])
Z([[7],[3,'rmId']])
Z([[6],[[7],[3,'actDetailOpt']],[3,'show']])
Z(z[0])
Z([[7],[3,'actDetailOpt']])
Z([[6],[[7],[3,'newProductLaunchOpt']],[3,'show']])
Z(z[0])
Z([[7],[3,'newProductLaunchOpt']])
})(__WXML_GLOBAL__.ops_cached.$gwx70_14);return __WXML_GLOBAL__.ops_cached.$gwx70_14
}
function gz$gwx70_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_15)return __WXML_GLOBAL__.ops_cached.$gwx70_15
__WXML_GLOBAL__.ops_cached.$gwx70_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z(z[1])
Z([1,true])
Z([3,'common-pop'])
Z([[7],[3,'customStyle']])
Z([[9],[[8],'close',[[8],'en',[1,'hidePopUp']]],[[8],'clickOverlay',[[8],'en',[1,'hidePopUp']]]])
Z([3,'bottom'])
Z(z[3])
Z(z[3])
Z([[7],[3,'show']])
Z(z[1])
Z([3,'common-pop__bottom'])
Z([[8],'tap',[[9],[[8],'en',[1,'true']],[[8],'et',[1,'stop']]]])
Z(z[0])
Z(z[1])
Z([3,'common-pop__default-button'])
Z([[8],'tap',[[8],'en',[1,'hidePopUp']]])
Z(z[3])
Z([3,'primary'])
})(__WXML_GLOBAL__.ops_cached.$gwx70_15);return __WXML_GLOBAL__.ops_cached.$gwx70_15
}
function gz$gwx70_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_16)return __WXML_GLOBAL__.ops_cached.$gwx70_16
__WXML_GLOBAL__.ops_cached.$gwx70_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showGoingList']])
Z([3,'t-cell-group'])
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'goGrouponGoingPath']]])
Z([3,'_tic'])
Z([3,'groupon-going-list__header'])
Z([3,'以下小伙伴正在发起拼团，你可以直接参加'])
Z([3,'groupon-going-list__header-title'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'grouponGoingList']])
Z(z[8])
Z([[7],[3,'activityInfo']])
Z([[6],[[7],[3,'item']],[3,'groupAlias']])
Z(z[4])
Z([[6],[[7],[3,'item']],[3,'formatRemainTime']])
Z([[6],[[7],[3,'item']],[3,'remainJoinNum']])
Z([[7],[3,'kdtId']])
Z([[6],[[7],[3,'item']],[3,'fansPicture']])
Z([[6],[[7],[3,'item']],[3,'fansNickname']])
})(__WXML_GLOBAL__.ops_cached.$gwx70_16);return __WXML_GLOBAL__.ops_cached.$gwx70_16
}
function gz$gwx70_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_17)return __WXML_GLOBAL__.ops_cached.$gwx70_17
__WXML_GLOBAL__.ops_cached.$gwx70_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'groupon-going-item__button'])
Z([3,'color: var(--ump-main-text, #fff); background: var(--ump-main-bg, #323233); border: 1px soild var(--ump-main-bg, #323233);'])
Z([[8],'tap',[[8],'en',[1,'goJoinUrl']]])
Z([1,true])
Z([3,'small'])
})(__WXML_GLOBAL__.ops_cached.$gwx70_17);return __WXML_GLOBAL__.ops_cached.$gwx70_17
}
function gz$gwx70_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_18)return __WXML_GLOBAL__.ops_cached.$gwx70_18
__WXML_GLOBAL__.ops_cached.$gwx70_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx70_18);return __WXML_GLOBAL__.ops_cached.$gwx70_18
}
function gz$gwx70_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_19)return __WXML_GLOBAL__.ops_cached.$gwx70_19
__WXML_GLOBAL__.ops_cached.$gwx70_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'onClick']]])
Z([3,'_tic'])
Z([1,false])
Z([3,'groupon-cell'])
Z([1,true])
Z([[7],[3,'title']])
Z([3,'groupon-title'])
})(__WXML_GLOBAL__.ops_cached.$gwx70_19);return __WXML_GLOBAL__.ops_cached.$gwx70_19
}
function gz$gwx70_20(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_20)return __WXML_GLOBAL__.ops_cached.$gwx70_20
__WXML_GLOBAL__.ops_cached.$gwx70_20=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'groupOnActivityTitle']])
Z([3,'m-groupon'])
Z([[7],[3,'showGoingList']])
Z([[7],[3,'activityInfo']])
Z([3,'_tic'])
Z([[7],[3,'grouponActivity']])
Z([[7],[3,'kdtId']])
Z(z[3])
Z(z[4])
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'showPopUp']]])
Z(z[5])
Z([[7],[3,'grouponActivityIntro']])
Z(z[6])
Z(z[0])
Z(z[4])
Z(z[9])
Z([[8],'close',[[8],'en',[1,'hidePopUp']]])
Z([[7],[3,'showActivityPop']])
Z([[7],[3,'ruleTitle']])
Z(z[4])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx70_20);return __WXML_GLOBAL__.ops_cached.$gwx70_20
}
function gz$gwx70_21(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_21)return __WXML_GLOBAL__.ops_cached.$gwx70_21
__WXML_GLOBAL__.ops_cached.$gwx70_21=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'showRules']],[[7],[3,'hasRules']]])
Z([3,'other-activity'])
Z([[6],[[7],[3,'activityRules']],[3,'label']])
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([[8],'tap',[[8],'en',[1,'showPopUp']]])
Z([1,true])
Z(z[3])
Z(z[4])
Z([[8],'close',[[8],'en',[1,'hidePopUp']]])
Z([[7],[3,'showActivityPop']])
Z([[7],[3,'ruleTitle']])
})(__WXML_GLOBAL__.ops_cached.$gwx70_21);return __WXML_GLOBAL__.ops_cached.$gwx70_21
}
function gz$gwx70_22(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_22)return __WXML_GLOBAL__.ops_cached.$gwx70_22
__WXML_GLOBAL__.ops_cached.$gwx70_22=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx70_22);return __WXML_GLOBAL__.ops_cached.$gwx70_22
}
function gz$gwx70_23(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_23)return __WXML_GLOBAL__.ops_cached.$gwx70_23
__WXML_GLOBAL__.ops_cached.$gwx70_23=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'m-groupon'])
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([3,'tuan-cell-wrap'])
Z([[8],'tap',[[8],'en',[1,'showPopUp']]])
Z([1,true])
Z([3,'团购返现玩法'])
Z([3,'tuan-title'])
Z([[7],[3,'soldCount']])
Z([3,'i'])
Z([3,'item'])
Z([[7],[3,'showRules']])
Z(z[10])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'last']]])
Z(z[1])
Z(z[2])
Z([[8],'close',[[8],'en',[1,'hidePopUp']]])
Z([[7],[3,'showActivityPop']])
Z([[7],[3,'tuanIntroBarTitle']])
Z([[7],[3,'activity']])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx70_23);return __WXML_GLOBAL__.ops_cached.$gwx70_23
}
function gz$gwx70_24(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_24)return __WXML_GLOBAL__.ops_cached.$gwx70_24
__WXML_GLOBAL__.ops_cached.$gwx70_24=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'m-activity'])
Z([[7],[3,'groupOnShow']])
Z([3,'_tic'])
Z([[6],[[7],[3,'opt']],[3,'goodsPriceInfo']])
Z([[6],[[7],[3,'opt']],[3,'currentActivity']])
Z([[6],[[7],[3,'opt']],[3,'kdtId']])
Z([[7],[3,'tuanShow']])
Z(z[4])
Z(z[2])
Z([[6],[[7],[3,'opt']],[3,'theme']])
Z(z[4])
Z(z[2])
Z([[6],[[7],[3,'opt']],[3,'goodsTitle']])
Z([[6],[[7],[3,'opt']],[3,'shopName']])
Z([[6],[[7],[3,'opt']],[3,'shopPhone']])
})(__WXML_GLOBAL__.ops_cached.$gwx70_24);return __WXML_GLOBAL__.ops_cached.$gwx70_24
}
function gz$gwx70_25(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_25)return __WXML_GLOBAL__.ops_cached.$gwx70_25
__WXML_GLOBAL__.ops_cached.$gwx70_25=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showProgress']])
})(__WXML_GLOBAL__.ops_cached.$gwx70_25);return __WXML_GLOBAL__.ops_cached.$gwx70_25
}
function gz$gwx70_26(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_26)return __WXML_GLOBAL__.ops_cached.$gwx70_26
__WXML_GLOBAL__.ops_cached.$gwx70_26=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([3,'buyer-show-cell'])
Z([[8],'tap',[[8],'en',[1,'jumpPage']]])
Z([1,true])
Z([[7],[3,'cellTitle']])
Z([3,'buyer-show-cell__title'])
Z([3,'查看全部'])
Z([3,'buyer-show-cell__value'])
})(__WXML_GLOBAL__.ops_cached.$gwx70_26);return __WXML_GLOBAL__.ops_cached.$gwx70_26
}
function gz$gwx70_27(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_27)return __WXML_GLOBAL__.ops_cached.$gwx70_27
__WXML_GLOBAL__.ops_cached.$gwx70_27=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx70_27);return __WXML_GLOBAL__.ops_cached.$gwx70_27
}
function gz$gwx70_28(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_28)return __WXML_GLOBAL__.ops_cached.$gwx70_28
__WXML_GLOBAL__.ops_cached.$gwx70_28=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'showBuyerShows']],[[2,'>'],[[6],[[7],[3,'buyerShowList']],[3,'length']],[1,0]]])
Z([3,'m-buyer-show'])
Z([[7],[3,'pageStyleCSS']])
Z([[7],[3,'alias']])
Z([3,'_tic'])
Z([[7],[3,'count']])
Z([[7],[3,'kdtId']])
Z(z[3])
Z(z[4])
Z(z[6])
Z([[7],[3,'buyerShowList']])
})(__WXML_GLOBAL__.ops_cached.$gwx70_28);return __WXML_GLOBAL__.ops_cached.$gwx70_28
}
function gz$gwx70_29(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_29)return __WXML_GLOBAL__.ops_cached.$gwx70_29
__WXML_GLOBAL__.ops_cached.$gwx70_29=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showCombineGoods']])
Z([3,'wrapper'])
Z([[7],[3,'selectedSkuValues']])
Z([[7],[3,'capLayoutOpt']])
Z([3,'_tic'])
Z([3,'cap-layout-wrapper'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'curList']])
Z(z[6])
Z(z[3])
Z(z[4])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z(z[4])
Z([3,'goods-title'])
})(__WXML_GLOBAL__.ops_cached.$gwx70_29);return __WXML_GLOBAL__.ops_cached.$gwx70_29
}
function gz$gwx70_30(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_30)return __WXML_GLOBAL__.ops_cached.$gwx70_30
__WXML_GLOBAL__.ops_cached.$gwx70_30=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showPlaceholder']])
})(__WXML_GLOBAL__.ops_cached.$gwx70_30);return __WXML_GLOBAL__.ops_cached.$gwx70_30
}
function gz$gwx70_31(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_31)return __WXML_GLOBAL__.ops_cached.$gwx70_31
__WXML_GLOBAL__.ops_cached.$gwx70_31=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([[4],[[5],[[5],[1,'arrival-common-tag__inner']],[[7],[3,'innerClass']]]])
Z([[6],[[7],[3,'themeTag']],[3,'plain']])
Z(z[2])
Z([[7],[3,'innerStyle']])
})(__WXML_GLOBAL__.ops_cached.$gwx70_31);return __WXML_GLOBAL__.ops_cached.$gwx70_31
}
function gz$gwx70_32(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_32)return __WXML_GLOBAL__.ops_cached.$gwx70_32
__WXML_GLOBAL__.ops_cached.$gwx70_32=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'selector-list'])
Z([3,'item'])
Z([[7],[3,'addressList']])
Z([3,'id'])
Z(z[0])
Z([3,'_p'])
Z([1,false])
Z([3,'selector-cell'])
Z([[8],'tap',[[9],[[8],'en',[1,'onSelectListItem']],[[8],'args',[[4],[[5],[[7],[3,'item']]]]]]])
Z([3,'icon'])
Z([3,'cell-icon'])
Z([[2,'==='],[[7],[3,'selectedId']],[[6],[[7],[3,'item']],[3,'id']]])
Z(z[0])
Z([3,'select-address-check'])
Z([3,'checked'])
Z([3,'18'])
Z(z[0])
Z([3,'#969799'])
Z([3,'circle'])
Z(z[16])
Z([[6],[[7],[3,'item']],[3,'isDefault']])
Z(z[0])
Z([3,'tag tag-default'])
Z([[6],[[7],[3,'themeTag']],[3,'plain']])
Z(z[24])
Z([3,'primary'])
})(__WXML_GLOBAL__.ops_cached.$gwx70_32);return __WXML_GLOBAL__.ops_cached.$gwx70_32
}
function gz$gwx70_33(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_33)return __WXML_GLOBAL__.ops_cached.$gwx70_33
__WXML_GLOBAL__.ops_cached.$gwx70_33=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'region-selector'])
Z([[7],[3,'activeTabIndex']])
Z([1,true])
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([3,'selector-tabs'])
Z([3,'tabs'])
Z([[8],'tap',[[8],'en',[1,'onChangeTab']]])
Z([[7],[3,'pid']])
Z([3,'item'])
Z([[7],[3,'tabList']])
Z([3,'key'])
Z(z[3])
Z([[6],[[7],[3,'item']],[3,'disabled']])
Z(z[9])
Z([[6],[[7],[3,'item']],[3,'title']])
Z(z[3])
Z([3,'selector-list'])
Z(z[10])
Z([[7],[3,'activeTabList']])
Z([3,'code'])
Z(z[3])
Z(z[4])
Z(z[5])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'code']],[[6],[[7],[3,'activeTabSelectedItem']],[3,'code']]],[1,'selector-list-item__selected'],[1,'']])
Z([[8],'tap',[[9],[[8],'en',[1,'onSelectListItem']],[[8],'args',[[4],[[5],[[7],[3,'item']]]]]]])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'code']],[[6],[[7],[3,'activeTabSelectedItem']],[3,'code']]])
Z([3,'right-icon'])
Z(z[3])
Z([3,'success'])
})(__WXML_GLOBAL__.ops_cached.$gwx70_33);return __WXML_GLOBAL__.ops_cached.$gwx70_33
}
function gz$gwx70_34(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_34)return __WXML_GLOBAL__.ops_cached.$gwx70_34
__WXML_GLOBAL__.ops_cached.$gwx70_34=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z(z[1])
Z([3,'address-popup'])
Z([3,'height: 80%; padding-bottom: 12px;'])
Z([[9],[[8],'close',[[8],'en',[1,'onClose']]],[[8],'afterEnter',[[8],'en',[1,'onShow']]]])
Z([[7],[3,'duration']])
Z([3,'bottom'])
Z([1,true])
Z([[7],[3,'showPopup']])
Z(z[0])
Z(z[1])
Z([3,'popup-close'])
Z([[8],'tap',[[8],'en',[1,'onClose']]])
Z([3,'cross'])
Z([[2,'==='],[[7],[3,'type']],[[6],[[7],[3,'SELECTOR_TYPE']],[3,'region']]])
Z([[7],[3,'areaList']])
Z(z[0])
Z(z[1])
Z([3,'regionSelector'])
Z([[8],'selected',[[8],'en',[1,'onRegionSelected']]])
Z([[2,'==='],[[7],[3,'type']],[[6],[[7],[3,'SELECTOR_TYPE']],[3,'address']]])
Z([[7],[3,'userAddressList']])
Z(z[0])
Z(z[1])
Z([[8],'selected',[[8],'en',[1,'onAddressSelected']]])
Z([[7],[3,'selectedAddressId']])
Z([[7],[3,'themeTag']])
Z(z[21])
Z(z[0])
Z(z[1])
Z(z[8])
Z([3,'popup-button'])
Z([[8],'tap',[[8],'en',[1,'onButtonClick']]])
})(__WXML_GLOBAL__.ops_cached.$gwx70_34);return __WXML_GLOBAL__.ops_cached.$gwx70_34
}
function gz$gwx70_35(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_35)return __WXML_GLOBAL__.ops_cached.$gwx70_35
__WXML_GLOBAL__.ops_cached.$gwx70_35=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'arrival-time'])
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([3,'arrival-time__block'])
Z([[8],'tap',[[8],'en',[1,'onCellClick']]])
Z([1,true])
Z([3,'配送'])
Z([3,'arrival-time__title'])
Z([[7],[3,'showTime']])
Z([3,'arrival-time__time'])
Z([[7],[3,'tagName']])
Z(z[2])
Z([3,'tag'])
Z([3,'border-radius: 2px;'])
Z([[7],[3,'themeTag']])
Z([[7],[3,'showTips']])
Z(z[2])
Z(z[3])
Z([3,'#969799'])
Z([3,'arrival-time__tips-icon'])
Z([[8],'tap',[[9],[[8],'en',[1,'onTipsClick']],[[8],'et',[1,'stop']]]])
Z([3,'info-o'])
Z([3,'14'])
Z(z[2])
Z(z[3])
Z(z[3])
Z([[9],[[8],'select',[[8],'en',[1,'onPopupSelect']]],[[8],'close',[[8],'en',[1,'onPopupClose']]]])
Z([[7],[3,'region']])
Z([[7],[3,'showPopup']])
Z(z[16])
})(__WXML_GLOBAL__.ops_cached.$gwx70_35);return __WXML_GLOBAL__.ops_cached.$gwx70_35
}
function gz$gwx70_36(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_36)return __WXML_GLOBAL__.ops_cached.$gwx70_36
__WXML_GLOBAL__.ops_cached.$gwx70_36=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([[6],[[7],[3,'couponIntroOpt']],[3,'showCouponIntro']])
Z([[2,'||'],[[2,'==='],[[7],[3,'rmId']],[1,'b7-56']],[[2,'==='],[[7],[3,'rmId']],[1,'b28-23']]])
Z(z[0])
Z([[7],[3,'rmId']])
Z([[6],[[7],[3,'couponIntroOpt']],[3,'skuCouponIntroDetail']])
Z(z[0])
Z([[6],[[7],[3,'ecardIntroOpt']],[3,'show']])
Z(z[2])
Z(z[0])
Z([[7],[3,'ecardIntroOpt']])
Z(z[4])
})(__WXML_GLOBAL__.ops_cached.$gwx70_36);return __WXML_GLOBAL__.ops_cached.$gwx70_36
}
function gz$gwx70_37(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_37)return __WXML_GLOBAL__.ops_cached.$gwx70_37
__WXML_GLOBAL__.ops_cached.$gwx70_37=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showCouponIntro']])
Z([3,'main'])
Z([3,'_p'])
Z([3,'desc'])
Z([[8],'tap',[[8],'en',[1,'jumpAvailableGoods']]])
Z([[2,'!'],[[7],[3,'isAllGoodsAvailable']]])
Z([3,'_tic'])
Z([3,'#979797'])
Z([3,'arrow'])
Z([3,'16px'])
Z([[7],[3,'instruction']])
Z([[7],[3,'showFoldBtn']])
Z(z[2])
Z([3,'handle-btn'])
Z([[8],'tap',[[8],'en',[1,'toggleFold']]])
Z(z[6])
Z(z[7])
Z([[2,'?:'],[[7],[3,'isFolded']],[1,'arrow-down'],[1,'arrow-up']])
Z([3,'14px'])
})(__WXML_GLOBAL__.ops_cached.$gwx70_37);return __WXML_GLOBAL__.ops_cached.$gwx70_37
}
function gz$gwx70_38(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_38)return __WXML_GLOBAL__.ops_cached.$gwx70_38
__WXML_GLOBAL__.ops_cached.$gwx70_38=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'e-card-block'])
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([3,'e-card-cell'])
Z([[8],'tap',[[8],'en',[1,'triggerPop']]])
Z([1,true])
Z(z[1])
Z(z[2])
Z(z[3])
Z([3,'common-pop'])
Z([[8],'close',[[8],'en',[1,'hidePopUp']]])
Z([3,'bottom'])
Z(z[6])
Z(z[6])
Z([[7],[3,'show']])
Z(z[2])
Z([3,'common-pop__bottom'])
Z([[8],'tap',[[9],[[8],'en',[1,'true']],[[8],'et',[1,'stop']]]])
Z(z[1])
Z(z[2])
Z([3,'common-pop__default-button'])
Z([[8],'tap',[[8],'en',[1,'hidePopUp']]])
Z(z[6])
Z([3,'primary'])
})(__WXML_GLOBAL__.ops_cached.$gwx70_38);return __WXML_GLOBAL__.ops_cached.$gwx70_38
}
function gz$gwx70_39(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_39)return __WXML_GLOBAL__.ops_cached.$gwx70_39
__WXML_GLOBAL__.ops_cached.$gwx70_39=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showGoodsRanking']])
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([3,'goods-ranking-cell'])
Z([[8],'tap',[[8],'en',[1,'jumpPage']]])
Z([1,true])
Z([3,'title'])
Z(z[1])
Z([3,'grc__icon'])
Z([[2,'?:'],[[6],[[7],[3,'cloudConfig']],[3,'rankingIconUrl']],[[6],[[7],[3,'cloudConfig']],[3,'rankingIconUrl']],[[7],[3,'rankingIconUrl']]])
})(__WXML_GLOBAL__.ops_cached.$gwx70_39);return __WXML_GLOBAL__.ops_cached.$gwx70_39
}
function gz$gwx70_40(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_40)return __WXML_GLOBAL__.ops_cached.$gwx70_40
__WXML_GLOBAL__.ops_cached.$gwx70_40=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'availableStores']],[3,'length']],[1,0]])
Z([3,'m-multi-store recommend-store'])
Z([[7],[3,'themeVars']])
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'multi-store-cell'])
Z([[8],'tap',[[8],'en',[1,'toggleRecommend']]])
Z([1,true])
Z([3,'查看其他门店商品'])
Z([3,'rs__link-title'])
Z([3,'查看全部'])
Z([3,'rs__link-value'])
Z([3,'item'])
Z([[7],[3,'availableStores']])
Z([3,'id'])
Z(z[4])
Z([3,'rs__item'])
Z([[8],'tap',[[9],[[8],'en',[1,'jumpLink']],[[8],'args',[[4],[[5],[[7],[3,'item']]]]]]])
Z([[6],[[7],[3,'item']],[3,'distance']])
Z(z[3])
Z([3,'rs__item-distance-icon'])
Z([3,'location-o'])
Z(z[3])
Z(z[4])
Z([3,'rs__popup'])
Z([[8],'close',[[8],'en',[1,'toggleRecommend']]])
Z([3,'bottom'])
Z(z[7])
Z(z[7])
Z([[7],[3,'showRecommend']])
Z(z[29])
Z(z[12])
Z(z[13])
Z(z[14])
Z(z[3])
Z(z[4])
Z(z[17])
Z(z[7])
Z([[6],[[7],[3,'item']],[3,'name']])
Z(z[4])
Z([3,'rs__popup-bottom'])
Z([[8],'tap',[[9],[[8],'en',[1,'true']],[[8],'et',[1,'stop']]]])
Z(z[3])
Z(z[4])
Z([3,'rs__popup-btn'])
Z(z[6])
Z(z[7])
Z([3,'primary'])
})(__WXML_GLOBAL__.ops_cached.$gwx70_40);return __WXML_GLOBAL__.ops_cached.$gwx70_40
}
function gz$gwx70_41(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_41)return __WXML_GLOBAL__.ops_cached.$gwx70_41
__WXML_GLOBAL__.ops_cached.$gwx70_41=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'sku-cover '],[[2,'?:'],[[7],[3,'isCurrentSoldOut']],[1,'sku-cover__gray'],[1,'']]])
Z([[2,'&&'],[[7],[3,'showBorder']],[[2,'!'],[[7],[3,'isCurrentSoldOut']]]])
Z([3,'_tic'])
Z([3,'sku-cover__icon'])
Z([3,'success'])
Z([[7],[3,'preSku']])
Z([[7],[3,'nextSku']])
})(__WXML_GLOBAL__.ops_cached.$gwx70_41);return __WXML_GLOBAL__.ops_cached.$gwx70_41
}
function gz$gwx70_42(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_42)return __WXML_GLOBAL__.ops_cached.$gwx70_42
__WXML_GLOBAL__.ops_cached.$gwx70_42=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'background:#000;'])
Z([[8],'afterEnter',[[8],'en',[1,'handleAfterEnter']]])
Z([3,'bottom'])
Z([[7],[3,'show']])
Z([1,10008])
Z([[7],[3,'showComp']])
Z([3,'preview-image-swipe-wrap'])
Z([[7],[3,'pageVars']])
Z(z[0])
Z(z[1])
Z([3,'preview-image-swipe'])
Z([3,'previewImageSwipe'])
Z([[8],'change',[[8],'en',[1,'handleSwipeChange']]])
Z([[7],[3,'swiperHeight']])
Z([[7],[3,'current']])
Z(z[12])
Z([1,false])
Z([3,'index'])
Z([3,'url'])
Z([[7],[3,'urls']])
Z(z[19])
Z([[2,'&&'],[[7],[3,'show']],[[2,'==='],[[7],[3,'current']],[[7],[3,'index']]]])
Z(z[0])
Z(z[1])
Z([3,'preview-image-swipe-item'])
Z([[8],'scale',[[8],'en',[1,'onImageScale']]])
Z(z[12])
Z(z[15])
Z([[7],[3,'swiperWidth']])
Z([1,true])
Z([[7],[3,'url']])
Z(z[0])
Z(z[1])
Z([[6],[[7],[3,'closeIconProps']],[3,'class']])
Z([[8],'tap',[[9],[[8],'en',[1,'onClose']],[[8],'et',[1,'stop']]]])
Z([[6],[[7],[3,'closeIconProps']],[3,'name']])
Z([[2,'<='],[[7],[3,'imageScale']],[1,1.3]])
Z(z[1])
Z([3,'preview-image-swipe__footer'])
Z([[8],'tap',[[9],[[8],'en',[1,'']],[[8],'et',[1,'stop']]]])
Z(z[0])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'uiType']],[1,'NORMAL']],[[2,'!'],[[7],[3,'isNoStock']]]],[[2,'<='],[[7],[3,'imageScale']],[1,1.3]]])
Z([[2,'||'],[[2,'==='],[[7],[3,'rmId']],[1,'b7-33']],[[2,'==='],[[7],[3,'rmId']],[1,'b28-24']]])
Z(z[0])
Z(z[1])
Z([[8],'bigButtonsClick',[[8],'en',[1,'handleBigButtonClick']]])
Z([[7],[3,'finalBigButtons']])
Z([[7],[3,'goodsBaseInfo']])
Z([[7],[3,'goodsPriceInfo']])
Z([[7],[3,'kdtId']])
Z([[7],[3,'rmId']])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'uiType']],[1,'SKU']],[[2,'!'],[[7],[3,'isNoStock']]]],[[2,'<='],[[7],[3,'imageScale']],[1,1.3]]])
Z(z[0])
Z(z[1])
Z(z[16])
Z([[8],'swipe',[[8],'en',[1,'onSwipe']]])
Z(z[49])
Z(z[50])
Z([[7],[3,'skuList']])
})(__WXML_GLOBAL__.ops_cached.$gwx70_42);return __WXML_GLOBAL__.ops_cached.$gwx70_42
}
function gz$gwx70_43(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_43)return __WXML_GLOBAL__.ops_cached.$gwx70_43
__WXML_GLOBAL__.ops_cached.$gwx70_43=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'image-preview__action'])
Z([[6],[[7],[3,'goodsPriceInfo']],[3,'price']])
Z([[2,'>'],[[6],[[7],[3,'buttons']],[3,'length']],[1,0]])
Z([3,'item'])
Z([[7],[3,'buttons']])
Z([3,'key'])
Z([[2,'||'],[[2,'==='],[[7],[3,'rmId']],[1,'b7-33']],[[2,'==='],[[7],[3,'rmId']],[1,'b28-24']]])
Z([[6],[[7],[3,'item']],[3,'authTypeList']])
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'next',[[9],[[8],'en',[1,'handleBigButtonClick']],[[8],'args',[[4],[[5],[[6],[[7],[3,'item']],[3,'btn']]]]]]])
Z([[6],[[7],[3,'item']],[3,'btn']])
Z([[6],[[7],[3,'item']],[3,'kdtId']])
Z([3,'@passport-tee/user-authorize~DDdJBmWG'])
Z([[2,'?:'],[[6],[[6],[[7],[3,'item']],[3,'btn']],[3,'needSkuPop']],[1,''],[[6],[[7],[3,'item']],[3,'scene']]])
Z(z[8])
Z([[2,'?:'],[[2,'!'],[[6],[[6],[[7],[3,'item']],[3,'btn']],[3,'primary']]],[1,'image-preview__btn image-preview__btn--plain'],[1,'image-preview__btn']])
Z([[6],[[6],[[7],[3,'item']],[3,'btn']],[3,'disabled']])
Z([[2,'?:'],[[6],[[6],[[7],[3,'item']],[3,'btn']],[3,'share']],[1,'share'],[1,'']])
Z([[2,'!'],[[6],[[6],[[7],[3,'item']],[3,'btn']],[3,'primary']]])
Z([1,true])
Z([3,'small'])
})(__WXML_GLOBAL__.ops_cached.$gwx70_43);return __WXML_GLOBAL__.ops_cached.$gwx70_43
}
function gz$gwx70_44(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_44)return __WXML_GLOBAL__.ops_cached.$gwx70_44
__WXML_GLOBAL__.ops_cached.$gwx70_44=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showRecommend']])
Z([[2,'?:'],[[7],[3,'hasRecommendGoods']],[1,'recommend-goods'],[1,'']])
Z([3,'js-nav-recommend'])
Z([[7],[3,'themeVars']])
Z([3,'_tic'])
Z([[2,'!'],[[7],[3,'showGrouponReco']]])
Z([[7],[3,'hasRecommendGoods']])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b7-14']])
Z(z[4])
Z([[7],[3,'rmId']])
Z(z[7])
Z(z[4])
Z([3,'b7-31'])
Z([1,3])
Z([1,true])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'appConfig']],[3,'hideStroll']]],[[7],[3,'hasRecommendGoods']]])
Z(z[4])
Z([3,'_p'])
Z(z[14])
Z([[8],'tap',[[8],'en',[1,'goToPage']]])
Z([3,'normal'])
Z(z[4])
Z([[7],[3,'currentActivity']])
Z([[7],[3,'goodsBaseInfo']])
Z([[6],[[7],[3,'shopBaseInfo']],[3,'kdtId']])
})(__WXML_GLOBAL__.ops_cached.$gwx70_44);return __WXML_GLOBAL__.ops_cached.$gwx70_44
}
function gz$gwx70_45(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_45)return __WXML_GLOBAL__.ops_cached.$gwx70_45
__WXML_GLOBAL__.ops_cached.$gwx70_45=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'hasRecommend']])
Z([3,'groupon-recommend'])
Z([[7],[3,'layoutConfig']])
Z([3,'_tic'])
Z([3,'item'])
Z([[7],[3,'recommendGoods']])
Z([3,'alias'])
Z(z[2])
Z(z[3])
Z([[7],[3,'item']])
Z(z[3])
Z([3,'_p'])
Z([[8],'itemClick',[[9],[[8],'en',[1,'handleItemClick']],[[8],'args',[[4],[[5],[[7],[3,'item']]]]]]])
Z([3,'recommend-text-wrapper'])
Z([[2,'!'],[[6],[[7],[3,'appConfig']],[3,'hideStroll']]])
Z(z[3])
Z(z[11])
Z([1,true])
Z([[8],'tap',[[8],'en',[1,'goToPage']]])
Z([3,'normal'])
})(__WXML_GLOBAL__.ops_cached.$gwx70_45);return __WXML_GLOBAL__.ops_cached.$gwx70_45
}
function gz$gwx70_46(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_46)return __WXML_GLOBAL__.ops_cached.$gwx70_46
__WXML_GLOBAL__.ops_cached.$gwx70_46=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx70_46);return __WXML_GLOBAL__.ops_cached.$gwx70_46
}
function gz$gwx70_47(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_47)return __WXML_GLOBAL__.ops_cached.$gwx70_47
__WXML_GLOBAL__.ops_cached.$gwx70_47=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[6],[[7],[3,'swipeDataList']],[3,'length']],[[6],[[7],[3,'shopConfig']],[3,'openRecommendForYou']]])
Z([3,'recommend-plugin-block'])
Z([[7],[3,'themeVars']])
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([3,'recommend-plugin-block__cell'])
Z([[8],'tap',[[8],'en',[1,'jumpLink']]])
Z([1,true])
Z([3,'为你推荐'])
Z([3,'recommend-plugin-block__cell-title'])
Z([3,'查看全部'])
Z([3,'recommend-plugin-block__cell-value'])
Z(z[5])
Z(z[3])
Z(z[4])
Z(z[5])
Z([3,'0'])
Z([[8],'change',[[8],'en',[1,'handleSwipeChange']]])
Z([3,'1'])
Z([3,'500'])
Z([3,'#000000'])
Z([3,'rgba(0, 0, 0, .3)'])
Z(z[5])
Z(z[17])
Z([a,[3,'height:'],[[7],[3,'swipeHeight']]])
Z([3,'index'])
Z([3,'pageList'])
Z([[7],[3,'swipeDataList']])
Z(z[26])
Z(z[3])
Z([3,'recommend-swipe'])
Z([[7],[3,'layoutConfig']])
Z(z[3])
Z([3,'item'])
Z([[7],[3,'pageList']])
Z([3,'alias'])
Z(z[32])
Z(z[3])
Z([[7],[3,'item']])
Z(z[3])
Z(z[4])
Z([[8],'itemClick',[[9],[[8],'en',[1,'handleItemClick']],[[8],'args',[[4],[[5],[[7],[3,'item']]]]]]])
Z([3,'recommend-text-wrapper'])
Z([[2,'>'],[[6],[[7],[3,'swipeDataList']],[3,'length']],[1,1]])
Z(z[4])
Z([3,'more-group-products'])
Z([[8],'tap',[[9],[[8],'en',[1,'recommendClick']],[[8],'args',[[4],[[5],[[7],[3,'top']]]]]]])
Z([[2,'!'],[[2,'!'],[[2,'!'],[[7],[3,'flag']]]]])
Z([[7],[3,'toastDistance']])
Z([3,'prompt-text-img'])
Z(z[3])
Z([3,'prompt-text'])
Z(z[3])
Z([3,'width: 9px; height: 10px; position: absolute; top: 8px; right: -8px'])
Z([3,'https://img01.yzcdn.cn/public_files/0a6ff5af092a8a711b6a6eb9845f8dc7.png!small.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx70_47);return __WXML_GLOBAL__.ops_cached.$gwx70_47
}
function gz$gwx70_48(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_48)return __WXML_GLOBAL__.ops_cached.$gwx70_48
__WXML_GLOBAL__.ops_cached.$gwx70_48=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showShopEvaluation']])
Z([3,'evaluation-entry'])
Z([[7],[3,'componentLogger']])
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([3,'shop'])
Z([[8],'tap',[[9],[[8],'en',[1,'goShopEvaluation']],[[8],'args',[[4],[[5],[1,null]]]]]])
Z([1,true])
Z([3,'该商品所属店铺评价'])
Z([3,'evaluation-entry__header-left'])
Z([3,'查看全部'])
Z([3,'evaluation-entry__header-right'])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b7-50']])
Z(z[3])
Z(z[4])
Z([3,'evaluation-entry__tags'])
Z([3,'tags'])
Z([[8],'tap',[[8],'en',[1,'goShopEvaluation']]])
Z(z[8])
Z([[7],[3,'tags']])
})(__WXML_GLOBAL__.ops_cached.$gwx70_48);return __WXML_GLOBAL__.ops_cached.$gwx70_48
}
function gz$gwx70_49(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_49)return __WXML_GLOBAL__.ops_cached.$gwx70_49
__WXML_GLOBAL__.ops_cached.$gwx70_49=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([3,'shop-note__body'])
Z([[8],'tap',[[8],'en',[1,'handleItemClick']]])
Z([3,'_tic'])
Z([[6],[[7],[3,'note']],[3,'noteType']])
})(__WXML_GLOBAL__.ops_cached.$gwx70_49);return __WXML_GLOBAL__.ops_cached.$gwx70_49
}
function gz$gwx70_50(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_50)return __WXML_GLOBAL__.ops_cached.$gwx70_50
__WXML_GLOBAL__.ops_cached.$gwx70_50=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([3,'shop-note__head'])
Z([[8],'tap',[[8],'en',[1,'handleItemClick']]])
Z([3,'_tic'])
Z([[6],[[7],[3,'note']],[3,'noteType']])
})(__WXML_GLOBAL__.ops_cached.$gwx70_50);return __WXML_GLOBAL__.ops_cached.$gwx70_50
}
function gz$gwx70_51(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_51)return __WXML_GLOBAL__.ops_cached.$gwx70_51
__WXML_GLOBAL__.ops_cached.$gwx70_51=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx70_51);return __WXML_GLOBAL__.ops_cached.$gwx70_51
}
function gz$gwx70_52(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_52)return __WXML_GLOBAL__.ops_cached.$gwx70_52
__WXML_GLOBAL__.ops_cached.$gwx70_52=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'note'])
Z([[7],[3,'noteList']])
Z([3,'noteId'])
Z([3,'_tic'])
Z([[2,'==='],[[7],[3,'index']],[1,0]])
Z(z[4])
Z([3,'_p'])
Z([3,'shop-note__item'])
Z([[8],'handleClick',[[9],[[8],'en',[1,'onItemClick']],[[8],'args',[[4],[[5],[[7],[3,'index']]]]]]])
Z([[7],[3,'note']])
Z(z[4])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx70_52);return __WXML_GLOBAL__.ops_cached.$gwx70_52
}
function gz$gwx70_53(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_53)return __WXML_GLOBAL__.ops_cached.$gwx70_53
__WXML_GLOBAL__.ops_cached.$gwx70_53=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showShopNote']])
Z([3,'shop-note'])
Z([[7],[3,'themeVars']])
Z([3,'_tic'])
Z([1,false])
Z([3,'shop-note-cell'])
Z(z[3])
Z([[7],[3,'goodsId']])
Z([[7],[3,'noteList']])
})(__WXML_GLOBAL__.ops_cached.$gwx70_53);return __WXML_GLOBAL__.ops_cached.$gwx70_53
}
function gz$gwx70_54(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_54)return __WXML_GLOBAL__.ops_cached.$gwx70_54
__WXML_GLOBAL__.ops_cached.$gwx70_54=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'storeInfo']])
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([3,'physical-stores-cell'])
Z([[8],'tap',[[8],'en',[1,'goStoreList']]])
Z([1,true])
Z([3,'门店'])
Z([3,'physical-stores-title-style'])
Z([3,'40px'])
Z([3,'store-cell__info'])
Z([[2,'&&'],[[7],[3,'physicalStores']],[[2,'>'],[[6],[[7],[3,'physicalStores']],[3,'shopCount']],[1,1]]])
Z([[7],[3,'distance']])
})(__WXML_GLOBAL__.ops_cached.$gwx70_54);return __WXML_GLOBAL__.ops_cached.$gwx70_54
}
function gz$gwx70_55(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_55)return __WXML_GLOBAL__.ops_cached.$gwx70_55
__WXML_GLOBAL__.ops_cached.$gwx70_55=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'shopRest']],[[7],[3,'inited']]])
Z([[7],[3,'shopRestDesc']])
})(__WXML_GLOBAL__.ops_cached.$gwx70_55);return __WXML_GLOBAL__.ops_cached.$gwx70_55
}
function gz$gwx70_56(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_56)return __WXML_GLOBAL__.ops_cached.$gwx70_56
__WXML_GLOBAL__.ops_cached.$gwx70_56=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'showTopBar']],[[2,'!'],[[7],[3,'needHideTopBar']]]])
Z([[7],[3,'shopTopBarClass']])
Z([[7],[3,'isHideStore']])
Z([[7],[3,'topBarClass']])
Z([[7],[3,'topBarStyle']])
Z([[2,'&&'],[[7],[3,'isWeb']],[[7],[3,'showBack']]])
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'top-bar__van-icon'])
Z([[8],'tap',[[8],'en',[1,'handleBack']]])
Z([3,'arrow-left'])
Z([[7],[3,'logo']])
Z([[7],[3,'showSwitchBtn']])
})(__WXML_GLOBAL__.ops_cached.$gwx70_56);return __WXML_GLOBAL__.ops_cached.$gwx70_56
}
function gz$gwx70_57(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_57)return __WXML_GLOBAL__.ops_cached.$gwx70_57
__WXML_GLOBAL__.ops_cached.$gwx70_57=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'_p'])
Z([a,[1,'cps-reommend-wrapper'],[3,' '],[[2,'+'],[1,'wrapper-'],[[7],[3,'wrapperType']]]])
Z([[8],'tap',[[8],'en',[1,'navigateToList']]])
Z([3,'_tic'])
Z([3,'desc_icon'])
Z([3,'arrow'])
})(__WXML_GLOBAL__.ops_cached.$gwx70_57);return __WXML_GLOBAL__.ops_cached.$gwx70_57
}
function gz$gwx70_58(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_58)return __WXML_GLOBAL__.ops_cached.$gwx70_58
__WXML_GLOBAL__.ops_cached.$gwx70_58=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'title']])
Z([[7],[3,'couponValidDesc']])
})(__WXML_GLOBAL__.ops_cached.$gwx70_58);return __WXML_GLOBAL__.ops_cached.$gwx70_58
}
function gz$gwx70_59(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_59)return __WXML_GLOBAL__.ops_cached.$gwx70_59
__WXML_GLOBAL__.ops_cached.$gwx70_59=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'title']])
Z([[6],[[7],[3,'layoutConfig']],[3,'showBuyButton']])
Z([3,'_tic'])
Z([3,'icon-wrapper'])
Z([3,'eye-o'])
Z([3,'18px'])
})(__WXML_GLOBAL__.ops_cached.$gwx70_59);return __WXML_GLOBAL__.ops_cached.$gwx70_59
}
function gz$gwx70_60(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_60)return __WXML_GLOBAL__.ops_cached.$gwx70_60
__WXML_GLOBAL__.ops_cached.$gwx70_60=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cap-goods-layout'])
Z([3,'layout'])
Z([[7],[3,'isWaterfall']])
Z([3,'index'])
Z([3,'part'])
Z([[7],[3,'waterfallListParts']])
Z(z[3])
Z([3,'itemIndex'])
Z([3,'item'])
Z([[7],[3,'part']])
Z([3,'id'])
Z([3,'_p'])
Z([a,[3,'cap-goods-layout__item '],[[7],[3,'layoutClass']],[3,' '],[[7],[3,'sizeTypeClass']],[3,' '],[[7],[3,'radiusTypeClass']]])
Z([[8],'tap',[[9],[[8],'en',[1,'handleClickNavigate']],[[8],'args',[[4],[[5],[[7],[3,'item']]]]]]])
Z([[6],[[7],[3,'item']],[3,'loggerParams']])
Z([[7],[3,'goodsMarginStyle']])
Z([[6],[[7],[3,'item']],[3,'capCardOpts']])
Z([3,'_tic'])
Z([3,'auto'])
Z([[7],[3,'showCornerMark']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'layoutConfig']],[3,'showRecommendTags']],[[6],[[7],[3,'item']],[3,'show_tags']]],[[6],[[6],[[7],[3,'item']],[3,'show_tags']],[1,0]]],[[2,'!'],[[6],[[7],[3,'item']],[3,'extended_data']]]])
Z(z[11])
Z(z[11])
Z(z[11])
Z([a,[3,'cap-goods-layout__container '],[[7],[3,'containerClass']]])
Z([[9],[[9],[[8],'touchstart',[[8],'en',[1,'onTouchStart']]],[[8],'touchmove',[[8],'en',[1,'onTouchMove']]]],[[8],'touchend',[[8],'en',[1,'onTouchEnd']]]])
Z([1,10])
Z([1,true])
Z([[7],[3,'pageMarginStyle']])
Z(z[3])
Z(z[8])
Z([[7],[3,'list']])
Z(z[3])
Z([1,'cap-goods-layout__wrapper'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'item_type']],[1,'coupon']])
Z(z[11])
Z([a,z[12][1],z[12][2],z[12][3],z[12][4],z[12][3],z[12][6]])
Z(z[13])
Z(z[14])
Z([[6],[[7],[3,'item']],[3,'url']])
Z(z[15])
Z(z[17])
Z([[7],[3,'couponStyle']])
Z([[7],[3,'item']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'item_type']],[1,'note']])
Z(z[11])
Z([a,z[12][1],z[12][2],z[12][3],z[12][4],z[12][3],z[12][6]])
Z(z[13])
Z(z[14])
Z(z[39])
Z(z[15])
Z(z[17])
Z(z[43])
Z([[7],[3,'layoutConfig']])
Z([[7],[3,'themeColors']])
Z(z[11])
Z([a,z[12][1],z[12][2],z[12][3],z[12][4],z[12][3],z[12][6]])
Z(z[13])
Z(z[14])
Z(z[39])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isSwipeLayout']],[[7],[3,'openSwipePagination']]],[[7],[3,'isSwipeLoadFinished']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isSwipeLayout']],[[7],[3,'openSwipePagination']]],[[2,'!'],[[7],[3,'isSwipeLoadFinished']]]])
Z([[7],[3,'showMoreButton']])
})(__WXML_GLOBAL__.ops_cached.$gwx70_60);return __WXML_GLOBAL__.ops_cached.$gwx70_60
}
function gz$gwx70_61(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_61)return __WXML_GLOBAL__.ops_cached.$gwx70_61
__WXML_GLOBAL__.ops_cached.$gwx70_61=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([[6],[[7],[3,'layoutConfig']],[3,'buttonText']])
Z([[6],[[7],[3,'layoutConfig']],[3,'imageFillStyle']])
Z([[6],[[7],[3,'layoutConfig']],[3,'imageRatio']])
Z([[6],[[7],[3,'layoutConfig']],[3,'layout']])
Z([[7],[3,'layoutConfig']])
Z([[7],[3,'list']])
Z([[7],[3,'logger']])
Z([[6],[[7],[3,'layoutConfig']],[3,'openSwipePagination']])
Z([[6],[[7],[3,'layoutConfig']],[3,'showCornerMark']])
Z([[6],[[7],[3,'layoutConfig']],[3,'showMoreButton']])
Z([[6],[[7],[3,'layoutConfig']],[3,'showOriginPrice']])
Z([[6],[[7],[3,'layoutConfig']],[3,'showPriceLabel']])
Z([[6],[[7],[3,'layoutConfig']],[3,'showSubTitle']])
Z([[6],[[7],[3,'layoutConfig']],[3,'showUmpAmbience']])
Z([[7],[3,'themeColors']])
})(__WXML_GLOBAL__.ops_cached.$gwx70_61);return __WXML_GLOBAL__.ops_cached.$gwx70_61
}
function gz$gwx70_62(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_62)return __WXML_GLOBAL__.ops_cached.$gwx70_62
__WXML_GLOBAL__.ops_cached.$gwx70_62=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'load',[[8],'en',[1,'onLoad']]])
Z([[7],[3,'finished']])
Z([3,'没有更多了'])
Z([[7],[3,'loading']])
Z(z[1])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b7-31']])
Z(z[1])
Z([[7],[3,'title']])
Z([[7],[3,'rmId']])
Z([1,3])
Z([1,true])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'rmId']],[1,'b15-28']],[[2,'==='],[[7],[3,'rmId']],[1,'b3-1']]],[[2,'==='],[[7],[3,'rmId']],[1,'b18-12']]],[[2,'==='],[[7],[3,'rmId']],[1,'b17-5']]])
Z(z[1])
Z(z[10])
Z(z[11])
Z(z[1])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b16-8']])
Z(z[1])
Z(z[10])
Z(z[11])
Z(z[1])
Z(z[10])
Z([3,'b16-19'])
Z(z[1])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b16-19']])
Z(z[1])
Z(z[10])
Z([3,'b16-8'])
Z(z[1])
Z(z[10])
Z(z[11])
Z(z[1])
Z([[7],[3,'layoutConfig']])
Z([[7],[3,'recommendList']])
Z([[7],[3,'logger']])
Z([[7],[3,'themeColors']])
})(__WXML_GLOBAL__.ops_cached.$gwx70_62);return __WXML_GLOBAL__.ops_cached.$gwx70_62
}
function gz$gwx70_63(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_63)return __WXML_GLOBAL__.ops_cached.$gwx70_63
__WXML_GLOBAL__.ops_cached.$gwx70_63=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'recommendTitle']])
})(__WXML_GLOBAL__.ops_cached.$gwx70_63);return __WXML_GLOBAL__.ops_cached.$gwx70_63
}
__WXML_GLOBAL__.ops_set.$gwx70=z;
__WXML_GLOBAL__.ops_init.$gwx70=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./packages/goods-main/@y-open/vt/dist/image-preview-swipe-item/index.wxml','./packages/goods-main/index.wxml','./packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/GuaranteePop.wxml','./packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeBeautyRights.wxml','./packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDamageSubsidy.wxml','./packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDeclare.wxml','./packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEatRights.wxml','./packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEffective.wxml','./packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeItem.wxml','./packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteePickup.wxml','./packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/Main.wxml','./packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/SubmitNotice.wxml','./packages/goods-main/rt/ext-tee-assets-prior-use-block-local/rt/Widget.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/rt/Main.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/DetailPop.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingList.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingListItem.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGuide.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponIntroBar.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/index.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/other/index.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/TuanPop.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/index.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/index.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/widgets/presale-progress/rt/index.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowCell.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowDetail.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/rt/Widget.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/rt/Widget.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/widgets/rt/CombineGoodsPlaceholder.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/CommonTag.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/address-selector/index.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/region-selector/index.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/selector-popup/index.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/rt/Main.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/rt/Main.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/coupon-intro/rt/index.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/ecard-intro/rt/index.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-goods-ranking-block-local/rt/Main.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-multi-store-block-local/rt/Widget.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/components/sku-cover/index.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/Main.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/NormalCover.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/rt/Widget.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/ump/components/groupon-recommend/index.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/widgets/recommend-title/rt/index.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-recommend-plugin-block-local/rt/Widget.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-shop-evaluation-entry-local/rt/Main.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemBody.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemHead.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemTag.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteList.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/rt/Main.wxml','./packages/goods-main/rt/ext-tee-wsc-goods-shop-physical-block-local/rt/Main.wxml','./packages/goods-main/rt/wsc-tee-shop-shop-rest-local/rt/Main.wxml','./packages/goods-main/rt/wsc-tee-shop-shop-top-bar-local/rt/Main.wxml','./packages/goods-main/rt/wsc-tee-statcenter-cps-recommend-goods-local/rt/Main.wxml','./packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/coupon.wxml','./packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/note.wxml','./packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/goods-layout.wxml','./packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/recommend-goods.wxml','./packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/rt/Main.wxml','./packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/widgets/rt/RecommendGoodsTitle.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx70_1()
var oB=_mz(z,'a',['bind:_init',0,'bind:tap',1,'bind:touchcancel',1,'bind:touchend',2,'bind:touchmove',3,'bind:touchstart',4,'class',5,'customClass',6,'customStyle',7,'data-t',8],[],e,s,gg)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx70_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx70_3()
var fE=_n('view')
var hG=_mz(z,'a',['bind:_init',0,'bind:close',1,'closeable',1,'data-t',2,'position',3,'round',4,'show',5,'zIndex',6],[],e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,8,e,s,gg)){oH.wxVkey=1
var cI=_n('view')
_rz(z,cI,'class',9,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,10,e,s,gg)){oJ.wxVkey=1
}
var lK=_n('view')
_rz(z,lK,'class',11,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,12,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(lK,tM)
if(_oz(z,13,e,s,gg)){tM.wxVkey=1
var eN=_n('b')
_rz(z,eN,'bind:_init',14,e,s,gg)
_(tM,eN)
}
else{tM.wxVkey=2
var bO=_v()
_(tM,bO)
var oP=function(oR,xQ,fS,gg){
var hU=_mz(z,'d',['bind:_init',18,'bind:onClick',1,'content',2,'data-t',3,'docs',4],[],oR,xQ,gg)
_(fS,hU)
return fS
}
bO.wxXCkey=4
_2z(z,16,oP,e,s,gg,bO,'item','index','key')
}
aL.wxXCkey=1
tM.wxXCkey=1
tM.wxXCkey=3
tM.wxXCkey=3
_(cI,lK)
var oV=_n('view')
_rz(z,oV,'class',23,e,s,gg)
var oX=_mz(z,'view',['bind:tap',24,'data-t',1],[],e,s,gg)
var lY=_mz(z,'c',['bind:_init',26,'name',1],[],e,s,gg)
_(oX,lY)
_(oV,oX)
var cW=_v()
_(oV,cW)
if(_oz(z,28,e,s,gg)){cW.wxVkey=1
}
cW.wxXCkey=1
_(cI,oV)
oJ.wxXCkey=1
_(oH,cI)
}
oH.wxXCkey=1
oH.wxXCkey=3
_(fE,hG)
var cF=_v()
_(fE,cF)
if(_oz(z,29,e,s,gg)){cF.wxVkey=1
var aZ=_mz(z,'e',['bind:_init',30,'bind:close',1,'content',2,'data-t',3,'value',4,'zIndex',5],[],e,s,gg)
_(cF,aZ)
}
var t1=_mz(z,'f',['bind:_init',36,'bind:close',1,'content',2,'data-t',3,'value',4,'zIndex',5],[],e,s,gg)
_(fE,t1)
var e2=_mz(z,'g',['bind:_init',42,'bind:close',1,'content',2,'data-t',3,'icon',4,'value',5,'zIndex',6],[],e,s,gg)
_(fE,e2)
var b3=_mz(z,'h',['bind:_init',49,'bind:close',1,'content',2,'data-t',3,'icon',4,'value',5,'zIndex',6],[],e,s,gg)
_(fE,b3)
var o4=_mz(z,'i',['bind:_init',56,'bind:close',1,'content',2,'data-t',3,'icon',4,'value',5,'zIndex',6],[],e,s,gg)
_(fE,o4)
var x5=_mz(z,'j',['bind:_init',63,'bind:close',1,'content',2,'data-t',3,'icon',4,'value',5,'zIndex',6],[],e,s,gg)
_(fE,x5)
cF.wxXCkey=1
cF.wxXCkey=3
_(r,fE)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx70_4()
var f7=_mz(z,'a',['bind:_init',0,'bind:close',1,'closeIcon',1,'closeIconPosition',2,'closeable',3,'data-t',4,'position',5,'round',6,'show',7,'zIndex',8],[],e,s,gg)
var c8=_v()
_(f7,c8)
if(_oz(z,10,e,s,gg)){c8.wxVkey=1
var h9=_v()
_(c8,h9)
if(_oz(z,11,e,s,gg)){h9.wxVkey=1
}
h9.wxXCkey=1
}
c8.wxXCkey=1
_(r,f7)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx70_5()
var cAB=_mz(z,'a',['bind:_init',0,'bind:close',1,'closeIcon',1,'closeIconPosition',2,'closeable',3,'data-t',4,'position',5,'round',6,'show',7,'zIndex',8],[],e,s,gg)
var oBB=_v()
_(cAB,oBB)
if(_oz(z,10,e,s,gg)){oBB.wxVkey=1
var lCB=_v()
_(oBB,lCB)
if(_oz(z,11,e,s,gg)){lCB.wxVkey=1
}
lCB.wxXCkey=1
}
oBB.wxXCkey=1
_(r,cAB)
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx70_6()
var tEB=_mz(z,'a',['bind:_init',0,'bind:close',1,'closeIcon',1,'closeIconPosition',2,'closeable',3,'data-t',4,'position',5,'round',6,'show',7,'zIndex',8],[],e,s,gg)
var eFB=_v()
_(tEB,eFB)
if(_oz(z,10,e,s,gg)){eFB.wxVkey=1
var bGB=_v()
_(eFB,bGB)
if(_oz(z,11,e,s,gg)){bGB.wxVkey=1
var oHB=_v()
_(bGB,oHB)
var xIB=function(fKB,oJB,cLB,gg){
var oNB=_v()
_(cLB,oNB)
if(_oz(z,16,fKB,oJB,gg)){oNB.wxVkey=1
}
oNB.wxXCkey=1
return cLB
}
oHB.wxXCkey=2
_2z(z,14,xIB,e,s,gg,oHB,'c','index','index')
}
bGB.wxXCkey=1
}
eFB.wxXCkey=1
_(r,tEB)
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx70_7()
var oPB=_mz(z,'a',['bind:_init',0,'bind:close',1,'closeIcon',1,'closeIconPosition',2,'closeable',3,'data-t',4,'position',5,'round',6,'show',7,'zIndex',8],[],e,s,gg)
var lQB=_v()
_(oPB,lQB)
if(_oz(z,10,e,s,gg)){lQB.wxVkey=1
var aRB=_v()
_(lQB,aRB)
if(_oz(z,11,e,s,gg)){aRB.wxVkey=1
}
aRB.wxXCkey=1
}
lQB.wxXCkey=1
_(r,oPB)
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx70_8()
var eTB=_mz(z,'a',['bind:_init',0,'bind:close',1,'closeIcon',1,'closeIconPosition',2,'closeable',3,'data-t',4,'position',5,'round',6,'show',7,'zIndex',8],[],e,s,gg)
var bUB=_v()
_(eTB,bUB)
if(_oz(z,10,e,s,gg)){bUB.wxVkey=1
var oVB=_v()
_(bUB,oVB)
var xWB=function(fYB,oXB,cZB,gg){
var o2B=_n('view')
_rz(z,o2B,'class',15,fYB,oXB,gg)
var c3B=_v()
_(o2B,c3B)
if(_oz(z,16,fYB,oXB,gg)){c3B.wxVkey=1
}
var l5B=_v()
_(o2B,l5B)
var a6B=function(e8B,t7B,b9B,gg){
var xAC=_v()
_(b9B,xAC)
var oBC=function(cDC,fCC,hEC,gg){
var cGC=_n('view')
_rz(z,cGC,'class',25,cDC,fCC,gg)
var oHC=_v()
_(cGC,oHC)
if(_oz(z,26,cDC,fCC,gg)){oHC.wxVkey=1
}
var lIC=_v()
_(cGC,lIC)
if(_oz(z,27,cDC,fCC,gg)){lIC.wxVkey=1
}
oHC.wxXCkey=1
lIC.wxXCkey=1
_(hEC,cGC)
return hEC
}
xAC.wxXCkey=2
_2z(z,23,oBC,e8B,t7B,gg,xAC,'c1','dindex','dindex')
return b9B
}
l5B.wxXCkey=2
_2z(z,19,a6B,fYB,oXB,gg,l5B,'row','rindex','rindex')
var o4B=_v()
_(o2B,o4B)
if(_oz(z,28,fYB,oXB,gg)){o4B.wxVkey=1
var aJC=_v()
_(o4B,aJC)
var tKC=function(bMC,eLC,oNC,gg){
var oPC=_n('view')
_rz(z,oPC,'class',33,bMC,eLC,gg)
var fQC=_v()
_(oPC,fQC)
if(_oz(z,34,bMC,eLC,gg)){fQC.wxVkey=1
}
var cRC=_v()
_(oPC,cRC)
if(_oz(z,35,bMC,eLC,gg)){cRC.wxVkey=1
var hSC=_mz(z,'b',['bind:_init',36,'color',1,'name',2],[],bMC,eLC,gg)
_(cRC,hSC)
}
else{cRC.wxVkey=2
var oTC=_mz(z,'b',['bind:_init',39,'color',1,'name',2],[],bMC,eLC,gg)
_(cRC,oTC)
}
fQC.wxXCkey=1
cRC.wxXCkey=1
cRC.wxXCkey=3
cRC.wxXCkey=3
_(oNC,oPC)
return oNC
}
aJC.wxXCkey=4
_2z(z,31,tKC,fYB,oXB,gg,aJC,'item','cindex','cindex')
}
c3B.wxXCkey=1
o4B.wxXCkey=1
o4B.wxXCkey=3
_(cZB,o2B)
return cZB
}
oVB.wxXCkey=4
_2z(z,13,xWB,e,s,gg,oVB,'c','index','index')
}
bUB.wxXCkey=1
bUB.wxXCkey=3
_(r,eTB)
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx70_9()
var oVC=_mz(z,'view',['bind:tap',0,'class',1,'data-t',1],[],e,s,gg)
var lWC=_v()
_(oVC,lWC)
if(_oz(z,3,e,s,gg)){lWC.wxVkey=1
var aXC=_mz(z,'a',['bind:_init',4,'class',1,'name',2],[],e,s,gg)
_(lWC,aXC)
}
lWC.wxXCkey=1
lWC.wxXCkey=3
_(r,oVC)
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx70_10()
var eZC=_mz(z,'a',['bind:_init',0,'bind:close',1,'closeIcon',1,'closeIconPosition',2,'closeable',3,'data-t',4,'position',5,'round',6,'show',7,'zIndex',8],[],e,s,gg)
var b1C=_v()
_(eZC,b1C)
if(_oz(z,10,e,s,gg)){b1C.wxVkey=1
var o2C=_v()
_(b1C,o2C)
if(_oz(z,11,e,s,gg)){o2C.wxVkey=1
}
o2C.wxXCkey=1
}
b1C.wxXCkey=1
_(r,eZC)
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx70_11()
var o4C=_v()
_(r,o4C)
if(_oz(z,0,e,s,gg)){o4C.wxVkey=1
var f5C=_n('view')
_rz(z,f5C,'class',1,e,s,gg)
var h7C=_n('view')
_rz(z,h7C,'class',2,e,s,gg)
var o8C=_v()
_(h7C,o8C)
if(_oz(z,3,e,s,gg)){o8C.wxVkey=1
var o0C=_mz(z,'view',['bind:tap',4,'class',1,'data-t',2],[],e,s,gg)
var lAD=_mz(z,'i',['bind:_init',7,'class',1],[],e,s,gg)
_(o0C,lAD)
_(o8C,o0C)
}
var c9C=_v()
_(h7C,c9C)
if(_oz(z,9,e,s,gg)){c9C.wxVkey=1
var aBD=_mz(z,'view',['bind:tap',10,'class',1,'data-t',2],[],e,s,gg)
var tCD=_v()
_(aBD,tCD)
if(_oz(z,13,e,s,gg)){tCD.wxVkey=1
var eDD=_n('i')
_rz(z,eDD,'bind:_init',14,e,s,gg)
_(tCD,eDD)
}
tCD.wxXCkey=1
tCD.wxXCkey=3
_(c9C,aBD)
}
o8C.wxXCkey=1
o8C.wxXCkey=3
c9C.wxXCkey=1
c9C.wxXCkey=3
_(f5C,h7C)
var c6C=_v()
_(f5C,c6C)
if(_oz(z,15,e,s,gg)){c6C.wxVkey=1
}
c6C.wxXCkey=1
_(o4C,f5C)
}
o4C.wxXCkey=1
o4C.wxXCkey=3
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx70_12()
var oFD=_v()
_(r,oFD)
if(_oz(z,0,e,s,gg)){oFD.wxVkey=1
var xGD=_v()
_(oFD,xGD)
if(_oz(z,1,e,s,gg)){xGD.wxVkey=1
}
xGD.wxXCkey=1
}
oFD.wxXCkey=1
return r
}
e_[x[11]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx70_13()
var fID=_n('view')
_rz(z,fID,'style',0,e,s,gg)
var cJD=_v()
_(fID,cJD)
if(_oz(z,1,e,s,gg)){cJD.wxVkey=1
var oLD=_mz(z,'view',['bind:tap',2,'class',1,'data-t',2],[],e,s,gg)
var oND=_mz(z,'i',['bind:_init',5,'class',1],[],e,s,gg)
_(oLD,oND)
var cMD=_v()
_(oLD,cMD)
if(_oz(z,7,e,s,gg)){cMD.wxVkey=1
var lOD=_mz(z,'a',['bind:_init',8,'class',1,'name',2,'size',3],[],e,s,gg)
_(cMD,lOD)
}
cMD.wxXCkey=1
cMD.wxXCkey=3
_(cJD,oLD)
}
var hKD=_v()
_(fID,hKD)
if(_oz(z,12,e,s,gg)){hKD.wxVkey=1
var aPD=_mz(z,'b',['bind:_init',13,'bind:close',1,'button',2,'class',3,'closeIcon',4,'data-t',5],[],e,s,gg)
_(hKD,aPD)
}
cJD.wxXCkey=1
cJD.wxXCkey=3
hKD.wxXCkey=1
hKD.wxXCkey=3
_(r,fID)
return r
}
e_[x[12]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx70_14()
var eRD=_n('view')
var bSD=_v()
_(eRD,bSD)
if(_oz(z,1,e,s,gg)){bSD.wxVkey=1
var oVD=_v()
_(bSD,oVD)
if(_oz(z,2,e,s,gg)){oVD.wxVkey=1
var fWD=_mz(z,'a',['bind:_init',3,'data-ref',1,'opt',2,'rmId',3],[],e,s,gg)
_(oVD,fWD)
}
oVD.wxXCkey=1
oVD.wxXCkey=3
}
var oTD=_v()
_(eRD,oTD)
if(_oz(z,7,e,s,gg)){oTD.wxVkey=1
var cXD=_mz(z,'b',['bind:_init',8,'opt',1],[],e,s,gg)
_(oTD,cXD)
}
var xUD=_v()
_(eRD,xUD)
if(_oz(z,10,e,s,gg)){xUD.wxVkey=1
var hYD=_mz(z,'c',['bind:_init',11,'opt',1],[],e,s,gg)
_(xUD,hYD)
}
bSD.wxXCkey=1
bSD.wxXCkey=3
oTD.wxXCkey=1
oTD.wxXCkey=3
xUD.wxXCkey=1
xUD.wxXCkey=3
_(r,eRD)
return r
}
e_[x[13]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx70_15()
var c1D=_mz(z,'a',['bind:_init',0,'bind:click-overlay',1,'bind:close',1,'closeable',2,'customClass',3,'customStyle',4,'data-t',5,'position',6,'round',7,'safeAreaInsetBottom',8,'show',9],[],e,s,gg)
var o2D=_n('slot')
_(c1D,o2D)
var l3D=_mz(z,'view',['catch:tap',11,'class',1,'data-t',2],[],e,s,gg)
var a4D=_mz(z,'b',['bind:_init',14,'bind:tap',1,'customClass',2,'data-t',3,'round',4,'type',5],[],e,s,gg)
_(l3D,a4D)
_(c1D,l3D)
_(r,c1D)
return r
}
e_[x[14]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
var m15=function(e,s,r,gg){
var z=gz$gwx70_16()
var e6D=_v()
_(r,e6D)
if(_oz(z,0,e,s,gg)){e6D.wxVkey=1
var b7D=_n('view')
_rz(z,b7D,'class',1,e,s,gg)
var o8D=_mz(z,'view',['bind:tap',2,'data-t',1],[],e,s,gg)
var x9D=_mz(z,'a',['bind:_init',4,'customClass',1,'title',2,'titleClass',3],[],e,s,gg)
_(o8D,x9D)
_(b7D,o8D)
var o0D=_v()
_(b7D,o0D)
var fAE=function(hCE,cBE,oDE,gg){
var oFE=_mz(z,'b',['activityInfo',12,'alias',1,'bind:_init',2,'countDown',3,'gapNum',4,'kdtId',5,'thumbUrl',6,'title',7],[],hCE,cBE,gg)
_(oDE,oFE)
return oDE
}
o0D.wxXCkey=4
_2z(z,10,fAE,e,s,gg,o0D,'item','index','index')
_(e6D,b7D)
}
e6D.wxXCkey=1
e6D.wxXCkey=3
return r
}
e_[x[15]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
var m16=function(e,s,r,gg){
var z=gz$gwx70_17()
var aHE=_mz(z,'a',['bind:_init',0,'bind:tap',1,'customClass',1,'customStyle',2,'data-t',3,'round',4,'size',5],[],e,s,gg)
_(r,aHE)
return r
}
e_[x[16]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
var m17=function(e,s,r,gg){
var z=gz$gwx70_18()
return r
}
e_[x[17]]={f:m17,j:[],i:[],ti:[],ic:[]}
d_[x[18]]={}
var m18=function(e,s,r,gg){
var z=gz$gwx70_19()
var bKE=_mz(z,'view',['bind:tap',0,'data-t',1],[],e,s,gg)
var oLE=_mz(z,'a',['bind:_init',2,'border',1,'customClass',2,'isLink',3,'title',4,'titleClass',5],[],e,s,gg)
_(bKE,oLE)
_(r,bKE)
return r
}
e_[x[18]]={f:m18,j:[],i:[],ti:[],ic:[]}
d_[x[19]]={}
var m19=function(e,s,r,gg){
var z=gz$gwx70_20()
var oNE=_v()
_(r,oNE)
if(_oz(z,0,e,s,gg)){oNE.wxVkey=1
var fOE=_n('view')
_rz(z,fOE,'class',1,e,s,gg)
var cPE=_v()
_(fOE,cPE)
if(_oz(z,2,e,s,gg)){cPE.wxVkey=1
var hQE=_mz(z,'a',['activityInfo',3,'bind:_init',1,'grouponActivity',2,'kdtId',3],[],e,s,gg)
_(cPE,hQE)
}
var oRE=_mz(z,'b',['activityInfo',7,'bind:_init',1,'bind:tap',2,'data-t',3,'grouponActivity',4,'intro',5,'kdtId',6,'title',7],[],e,s,gg)
_(fOE,oRE)
var cSE=_mz(z,'d',['bind:_init',15,'bind:close',1,'data-t',2,'show',3,'title',4],[],e,s,gg)
var oTE=_mz(z,'c',['bind:_init',20,'grouponActivity',1],[],e,s,gg)
_(cSE,oTE)
_(fOE,cSE)
cPE.wxXCkey=1
cPE.wxXCkey=3
_(oNE,fOE)
}
oNE.wxXCkey=1
oNE.wxXCkey=3
return r
}
e_[x[19]]={f:m19,j:[],i:[],ti:[],ic:[]}
d_[x[20]]={}
var m20=function(e,s,r,gg){
var z=gz$gwx70_21()
var aVE=_v()
_(r,aVE)
if(_oz(z,0,e,s,gg)){aVE.wxVkey=1
var tWE=_n('view')
_rz(z,tWE,'class',1,e,s,gg)
var eXE=_v()
_(tWE,eXE)
if(_oz(z,2,e,s,gg)){eXE.wxVkey=1
var bYE=_mz(z,'a',['bind:_init',3,'bind:tap',1,'border',2,'data-t',3,'isLink',4],[],e,s,gg)
_(eXE,bYE)
}
var oZE=_mz(z,'b',['bind:_init',8,'bind:close',1,'data-t',2,'show',3,'title',4],[],e,s,gg)
_(tWE,oZE)
eXE.wxXCkey=1
eXE.wxXCkey=3
_(aVE,tWE)
}
aVE.wxXCkey=1
aVE.wxXCkey=3
return r
}
e_[x[20]]={f:m20,j:[],i:[],ti:[],ic:[]}
d_[x[21]]={}
var m21=function(e,s,r,gg){
var z=gz$gwx70_22()
return r
}
e_[x[21]]={f:m21,j:[],i:[],ti:[],ic:[]}
d_[x[22]]={}
var m22=function(e,s,r,gg){
var z=gz$gwx70_23()
var f3E=_n('view')
_rz(z,f3E,'class',0,e,s,gg)
var c4E=_mz(z,'a',['bind:_init',1,'bind:tap',1,'border',2,'customClass',3,'data-t',4,'isLink',5,'title',6,'titleClass',7,'value',8],[],e,s,gg)
_(f3E,c4E)
var h5E=_v()
_(f3E,h5E)
var o6E=function(o8E,c7E,l9E,gg){
var tAF=_v()
_(l9E,tAF)
if(_oz(z,14,o8E,c7E,gg)){tAF.wxVkey=1
}
tAF.wxXCkey=1
return l9E
}
h5E.wxXCkey=2
_2z(z,12,o6E,e,s,gg,h5E,'item','i','i')
var eBF=_mz(z,'b',['bind:_init',15,'bind:close',1,'data-t',2,'show',3,'title',4],[],e,s,gg)
var bCF=_mz(z,'c',['activity',20,'bind:_init',1],[],e,s,gg)
_(eBF,bCF)
_(f3E,eBF)
_(r,f3E)
return r
}
e_[x[22]]={f:m22,j:[],i:[],ti:[],ic:[]}
d_[x[23]]={}
var m23=function(e,s,r,gg){
var z=gz$gwx70_24()
var xEF=_n('view')
_rz(z,xEF,'class',0,e,s,gg)
var oFF=_v()
_(xEF,oFF)
if(_oz(z,1,e,s,gg)){oFF.wxVkey=1
var cHF=_mz(z,'a',['bind:_init',2,'goodsPriceInfo',1,'grouponActivity',2,'kdtId',3],[],e,s,gg)
_(oFF,cHF)
}
var fGF=_v()
_(xEF,fGF)
if(_oz(z,6,e,s,gg)){fGF.wxVkey=1
var hIF=_mz(z,'b',['activity',7,'bind:_init',1,'theme',2],[],e,s,gg)
_(fGF,hIF)
}
else{fGF.wxVkey=2
var oJF=_mz(z,'c',['activity',10,'bind:_init',1,'goodsTitle',2,'shopName',3,'shopPhone',4],[],e,s,gg)
_(fGF,oJF)
}
oFF.wxXCkey=1
oFF.wxXCkey=3
fGF.wxXCkey=1
fGF.wxXCkey=3
fGF.wxXCkey=3
_(r,xEF)
return r
}
e_[x[23]]={f:m23,j:[],i:[],ti:[],ic:[]}
d_[x[24]]={}
var m24=function(e,s,r,gg){
var z=gz$gwx70_25()
var oLF=_v()
_(r,oLF)
if(_oz(z,0,e,s,gg)){oLF.wxVkey=1
}
oLF.wxXCkey=1
return r
}
e_[x[24]]={f:m24,j:[],i:[],ti:[],ic:[]}
d_[x[25]]={}
var m25=function(e,s,r,gg){
var z=gz$gwx70_26()
var aNF=_mz(z,'a',['bind:_init',0,'bind:tap',1,'border',1,'class',2,'data-t',3,'isLink',4,'title',5,'titleClass',6,'value',7,'valueClass',8],[],e,s,gg)
_(r,aNF)
return r
}
e_[x[25]]={f:m25,j:[],i:[],ti:[],ic:[]}
d_[x[26]]={}
var m26=function(e,s,r,gg){
var z=gz$gwx70_27()
return r
}
e_[x[26]]={f:m26,j:[],i:[],ti:[],ic:[]}
d_[x[27]]={}
var m27=function(e,s,r,gg){
var z=gz$gwx70_28()
var bQF=_v()
_(r,bQF)
if(_oz(z,0,e,s,gg)){bQF.wxVkey=1
var oRF=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var xSF=_mz(z,'a',['alias',3,'bind:_init',1,'count',2,'kdtId',3],[],e,s,gg)
_(oRF,xSF)
var oTF=_mz(z,'b',['alias',7,'bind:_init',1,'kdtId',2,'showList',3],[],e,s,gg)
_(oRF,oTF)
_(bQF,oRF)
}
bQF.wxXCkey=1
bQF.wxXCkey=3
return r
}
e_[x[27]]={f:m27,j:[],i:[],ti:[],ic:[]}
d_[x[28]]={}
var m28=function(e,s,r,gg){
var z=gz$gwx70_29()
var cVF=_v()
_(r,cVF)
if(_oz(z,0,e,s,gg)){cVF.wxVkey=1
var hWF=_n('view')
_rz(z,hWF,'class',1,e,s,gg)
var oXF=_v()
_(hWF,oXF)
if(_oz(z,2,e,s,gg)){oXF.wxVkey=1
}
var cYF=_mz(z,'a',['_opt',3,'bind:_init',1,'customClass',2],[],e,s,gg)
var oZF=_v()
_(cYF,oZF)
var l1F=function(t3F,a2F,e4F,gg){
var o6F=_mz(z,'b',['_opt',10,'bind:_init',1,'itemIndex',2],[],t3F,a2F,gg)
var x7F=_mz(z,'c',['_opt',13,'bind:_init',1,'textClass',2],[],t3F,a2F,gg)
_(o6F,x7F)
_(e4F,o6F)
return e4F
}
oZF.wxXCkey=4
_2z(z,8,l1F,e,s,gg,oZF,'item','index','index')
_(hWF,cYF)
oXF.wxXCkey=1
_(cVF,hWF)
}
cVF.wxXCkey=1
cVF.wxXCkey=3
return r
}
e_[x[28]]={f:m28,j:[],i:[],ti:[],ic:[]}
d_[x[29]]={}
var m29=function(e,s,r,gg){
var z=gz$gwx70_30()
var f9F=_v()
_(r,f9F)
if(_oz(z,0,e,s,gg)){f9F.wxVkey=1
}
f9F.wxXCkey=1
return r
}
e_[x[29]]={f:m29,j:[],i:[],ti:[],ic:[]}
d_[x[30]]={}
var m30=function(e,s,r,gg){
var z=gz$gwx70_31()
var hAG=_mz(z,'a',['bind:_init',0,'customClass',1,'hairline',1,'plain',2,'style',3],[],e,s,gg)
var oBG=_n('slot')
_(hAG,oBG)
_(r,hAG)
return r
}
e_[x[30]]={f:m30,j:[],i:[],ti:[],ic:[]}
d_[x[31]]={}
var m31=function(e,s,r,gg){
var z=gz$gwx70_32()
var oDG=_mz(z,'a',['bind:_init',0,'class',1],[],e,s,gg)
var lEG=_v()
_(oDG,lEG)
var aFG=function(eHG,tGG,bIG,gg){
var xKG=_mz(z,'b',['bind:_init',5,'bind:tap',1,'border',2,'customClass',3,'data-t',4],[],eHG,tGG,gg)
var fMG=_n('view')
_rz(z,fMG,'slot',10,eHG,tGG,gg)
var cNG=_n('view')
_rz(z,cNG,'class',11,eHG,tGG,gg)
var hOG=_v()
_(cNG,hOG)
if(_oz(z,12,eHG,tGG,gg)){hOG.wxVkey=1
var oPG=_mz(z,'c',['bind:_init',13,'class',1,'name',2,'size',3],[],eHG,tGG,gg)
_(hOG,oPG)
}
else{hOG.wxVkey=2
var cQG=_mz(z,'c',['bind:_init',17,'color',1,'name',2,'size',3],[],eHG,tGG,gg)
_(hOG,cQG)
}
hOG.wxXCkey=1
hOG.wxXCkey=3
hOG.wxXCkey=3
_(fMG,cNG)
_(xKG,fMG)
var oLG=_v()
_(xKG,oLG)
if(_oz(z,21,eHG,tGG,gg)){oLG.wxVkey=1
var oRG=_mz(z,'d',['bind:_init',22,'customClass',1,'hairline',2,'plain',3,'type',4],[],eHG,tGG,gg)
_(oLG,oRG)
}
oLG.wxXCkey=1
oLG.wxXCkey=3
_(bIG,xKG)
return bIG
}
lEG.wxXCkey=4
_2z(z,3,aFG,e,s,gg,lEG,'item','index','id')
_(r,oDG)
return r
}
e_[x[31]]={f:m31,j:[],i:[],ti:[],ic:[]}
d_[x[32]]={}
var m32=function(e,s,r,gg){
var z=gz$gwx70_33()
var aTG=_n('view')
_rz(z,aTG,'class',0,e,s,gg)
var tUG=_mz(z,'a',['active',1,'animated',1,'bind:_init',2,'bind:tap',3,'border',4,'customClass',5,'data-ref',6,'data-t',7,'pid',8],[],e,s,gg)
var eVG=_v()
_(tUG,eVG)
var bWG=function(xYG,oXG,oZG,gg){
var c2G=_mz(z,'b',['bind:_init',13,'disabled',1,'pid',2,'title',3],[],xYG,oXG,gg)
_(oZG,c2G)
return oZG
}
eVG.wxXCkey=4
_2z(z,11,bWG,e,s,gg,eVG,'item','index','key')
_(aTG,tUG)
var h3G=_mz(z,'c',['bind:_init',17,'class',1],[],e,s,gg)
var o4G=_v()
_(h3G,o4G)
var c5G=function(l7G,o6G,a8G,gg){
var e0G=_mz(z,'d',['bind:_init',22,'bind:tap',1,'border',2,'customClass',3,'data-t',4,'title',5],[],l7G,o6G,gg)
var bAH=_v()
_(e0G,bAH)
if(_oz(z,28,l7G,o6G,gg)){bAH.wxVkey=1
var oBH=_n('view')
_rz(z,oBH,'slot',29,l7G,o6G,gg)
var xCH=_mz(z,'e',['bind:_init',30,'name',1],[],l7G,o6G,gg)
_(oBH,xCH)
_(bAH,oBH)
}
bAH.wxXCkey=1
bAH.wxXCkey=3
_(a8G,e0G)
return a8G
}
o4G.wxXCkey=4
_2z(z,20,c5G,e,s,gg,o4G,'item','index','code')
_(aTG,h3G)
_(r,aTG)
return r
}
e_[x[32]]={f:m32,j:[],i:[],ti:[],ic:[]}
d_[x[33]]={}
var m33=function(e,s,r,gg){
var z=gz$gwx70_34()
var fEH=_mz(z,'a',['bind:_init',0,'bind:after-enter',1,'bind:close',1,'customClass',2,'customStyle',3,'data-t',4,'duration',5,'position',6,'round',7,'show',8],[],e,s,gg)
var oHH=_mz(z,'c',['bind:_init',10,'bind:tap',1,'class',2,'data-t',3,'name',4],[],e,s,gg)
_(fEH,oHH)
var cFH=_v()
_(fEH,cFH)
if(_oz(z,15,e,s,gg)){cFH.wxVkey=1
var cIH=_mz(z,'d',['areaList',16,'bind:_init',1,'bind:selected',2,'data-ref',3,'data-t',4],[],e,s,gg)
_(cFH,cIH)
}
else if(_oz(z,21,e,s,gg)){cFH.wxVkey=2
var oJH=_mz(z,'e',['addressList',22,'bind:_init',1,'bind:selected',2,'data-t',3,'selectedId',4,'themeTag',5],[],e,s,gg)
_(cFH,oJH)
}
var hGH=_v()
_(fEH,hGH)
if(_oz(z,28,e,s,gg)){hGH.wxVkey=1
var lKH=_mz(z,'b',['bind:_init',29,'bind:tap',1,'block',2,'customClass',3,'data-t',4],[],e,s,gg)
_(hGH,lKH)
}
cFH.wxXCkey=1
cFH.wxXCkey=3
cFH.wxXCkey=3
hGH.wxXCkey=1
hGH.wxXCkey=3
_(r,fEH)
return r
}
e_[x[33]]={f:m33,j:[],i:[],ti:[],ic:[]}
d_[x[34]]={}
var m34=function(e,s,r,gg){
var z=gz$gwx70_35()
var tMH=_v()
_(r,tMH)
if(_oz(z,0,e,s,gg)){tMH.wxVkey=1
var eNH=_n('view')
_rz(z,eNH,'class',1,e,s,gg)
var bOH=_mz(z,'a',['bind:_init',2,'bind:tap',1,'border',2,'customClass',3,'data-t',4,'isLink',5,'title',6,'titleClass',7],[],e,s,gg)
var oPH=_v()
_(bOH,oPH)
if(_oz(z,10,e,s,gg)){oPH.wxVkey=1
var xQH=_n('view')
_rz(z,xQH,'class',11,e,s,gg)
var oRH=_v()
_(xQH,oRH)
if(_oz(z,12,e,s,gg)){oRH.wxVkey=1
var cTH=_mz(z,'c',['bind:_init',13,'class',1,'containerStyle',2,'themeTag',3],[],e,s,gg)
_(oRH,cTH)
}
var fSH=_v()
_(xQH,fSH)
if(_oz(z,17,e,s,gg)){fSH.wxVkey=1
var hUH=_mz(z,'b',['bind:_init',18,'catch:tap',1,'color',2,'customClass',3,'data-t',4,'name',5,'size',6],[],e,s,gg)
_(fSH,hUH)
}
oRH.wxXCkey=1
oRH.wxXCkey=3
fSH.wxXCkey=1
fSH.wxXCkey=3
_(oPH,xQH)
}
oPH.wxXCkey=1
oPH.wxXCkey=3
_(eNH,bOH)
var oVH=_mz(z,'d',['bind:_init',25,'bind:close',1,'bind:select',2,'data-t',3,'selectedItem',4,'show',5,'themeTag',6],[],e,s,gg)
_(eNH,oVH)
_(tMH,eNH)
}
tMH.wxXCkey=1
tMH.wxXCkey=3
return r
}
e_[x[34]]={f:m34,j:[],i:[],ti:[],ic:[]}
d_[x[35]]={}
var m35=function(e,s,r,gg){
var z=gz$gwx70_36()
var oXH=_n('view')
var lYH=_v()
_(oXH,lYH)
if(_oz(z,1,e,s,gg)){lYH.wxVkey=1
var t1H=_v()
_(lYH,t1H)
if(_oz(z,2,e,s,gg)){t1H.wxVkey=1
var e2H=_mz(z,'b',['bind:_init',3,'rmId',1,'skuCouponIntroDetail',2],[],e,s,gg)
_(t1H,e2H)
}
t1H.wxXCkey=1
t1H.wxXCkey=3
}
var aZH=_v()
_(oXH,aZH)
if(_oz(z,7,e,s,gg)){aZH.wxVkey=1
var b3H=_v()
_(aZH,b3H)
if(_oz(z,8,e,s,gg)){b3H.wxVkey=1
var o4H=_mz(z,'a',['bind:_init',9,'opt',1,'rmId',2],[],e,s,gg)
_(b3H,o4H)
}
b3H.wxXCkey=1
b3H.wxXCkey=3
}
lYH.wxXCkey=1
lYH.wxXCkey=3
aZH.wxXCkey=1
aZH.wxXCkey=3
_(r,oXH)
return r
}
e_[x[35]]={f:m35,j:[],i:[],ti:[],ic:[]}
d_[x[36]]={}
var m36=function(e,s,r,gg){
var z=gz$gwx70_37()
var o6H=_v()
_(r,o6H)
if(_oz(z,0,e,s,gg)){o6H.wxVkey=1
var f7H=_n('view')
_rz(z,f7H,'class',1,e,s,gg)
var o0H=_mz(z,'view',['bind:tap',2,'class',1,'data-t',2],[],e,s,gg)
var cAI=_v()
_(o0H,cAI)
if(_oz(z,5,e,s,gg)){cAI.wxVkey=1
var oBI=_mz(z,'a',['bind:_init',6,'color',1,'name',2,'size',3],[],e,s,gg)
_(cAI,oBI)
}
cAI.wxXCkey=1
cAI.wxXCkey=3
_(f7H,o0H)
var c8H=_v()
_(f7H,c8H)
if(_oz(z,10,e,s,gg)){c8H.wxVkey=1
}
var h9H=_v()
_(f7H,h9H)
if(_oz(z,11,e,s,gg)){h9H.wxVkey=1
var lCI=_mz(z,'view',['bind:tap',12,'class',1,'data-t',2],[],e,s,gg)
var aDI=_mz(z,'a',['bind:_init',15,'color',1,'name',2,'size',3],[],e,s,gg)
_(lCI,aDI)
_(h9H,lCI)
}
c8H.wxXCkey=1
h9H.wxXCkey=1
h9H.wxXCkey=3
_(o6H,f7H)
}
o6H.wxXCkey=1
o6H.wxXCkey=3
return r
}
e_[x[36]]={f:m36,j:[],i:[],ti:[],ic:[]}
d_[x[37]]={}
var m37=function(e,s,r,gg){
var z=gz$gwx70_38()
var eFI=_n('view')
_rz(z,eFI,'class',0,e,s,gg)
var bGI=_mz(z,'a',['bind:_init',1,'bind:tap',1,'border',2,'customClass',3,'data-t',4,'isLink',5],[],e,s,gg)
_(eFI,bGI)
var oHI=_mz(z,'c',['bind:_init',7,'bind:close',1,'closeable',2,'customClass',3,'data-t',4,'position',5,'round',6,'safeAreaInsetBottom',7,'show',8],[],e,s,gg)
var xII=_mz(z,'view',['catch:tap',16,'class',1,'data-t',2],[],e,s,gg)
var oJI=_mz(z,'b',['bind:_init',19,'bind:tap',1,'customClass',2,'data-t',3,'round',4,'type',5],[],e,s,gg)
_(xII,oJI)
_(oHI,xII)
_(eFI,oHI)
_(r,eFI)
return r
}
e_[x[37]]={f:m37,j:[],i:[],ti:[],ic:[]}
d_[x[38]]={}
var m38=function(e,s,r,gg){
var z=gz$gwx70_39()
var cLI=_v()
_(r,cLI)
if(_oz(z,0,e,s,gg)){cLI.wxVkey=1
var hMI=_mz(z,'b',['bind:_init',1,'bind:tap',1,'border',2,'customClass',3,'data-t',4,'isLink',5],[],e,s,gg)
var oNI=_n('view')
_rz(z,oNI,'slot',7,e,s,gg)
var cOI=_mz(z,'a',['bind:_init',8,'class',1,'name',2],[],e,s,gg)
_(oNI,cOI)
_(hMI,oNI)
_(cLI,hMI)
}
cLI.wxXCkey=1
cLI.wxXCkey=3
return r
}
e_[x[38]]={f:m38,j:[],i:[],ti:[],ic:[]}
d_[x[39]]={}
var m39=function(e,s,r,gg){
var z=gz$gwx70_40()
var lQI=_v()
_(r,lQI)
if(_oz(z,0,e,s,gg)){lQI.wxVkey=1
var aRI=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var tSI=_mz(z,'d',['bind:_init',3,'bind:tap',1,'customClass',2,'data-t',3,'isLink',4,'title',5,'titleClass',6,'value',7,'valueClass',8],[],e,s,gg)
_(aRI,tSI)
var eTI=_v()
_(aRI,eTI)
var bUI=function(xWI,oVI,oXI,gg){
var cZI=_mz(z,'view',['bind:tap',15,'class',1,'data-t',2],[],xWI,oVI,gg)
var h1I=_v()
_(cZI,h1I)
if(_oz(z,18,xWI,oVI,gg)){h1I.wxVkey=1
var o2I=_mz(z,'c',['bind:_init',19,'class',1,'name',2],[],xWI,oVI,gg)
_(h1I,o2I)
}
h1I.wxXCkey=1
h1I.wxXCkey=3
_(oXI,cZI)
return oXI
}
eTI.wxXCkey=4
_2z(z,13,bUI,e,s,gg,eTI,'item','index','id')
var c3I=_mz(z,'b',['bind:_init',22,'bind:close',1,'class',2,'data-t',3,'position',4,'round',5,'safeAreaInsetBottom',6,'show',7],[],e,s,gg)
var o4I=_v()
_(c3I,o4I)
if(_oz(z,30,e,s,gg)){o4I.wxVkey=1
var l5I=_n('view')
var a6I=_v()
_(l5I,a6I)
var t7I=function(b9I,e8I,o0I,gg){
var oBJ=_mz(z,'d',['bind:_init',34,'bind:tap',1,'data-t',2,'isLink',3,'title',4],[],b9I,e8I,gg)
_(o0I,oBJ)
return o0I
}
a6I.wxXCkey=4
_2z(z,32,t7I,e,s,gg,a6I,'item','index','id')
var fCJ=_mz(z,'view',['catch:tap',39,'class',1,'data-t',2],[],e,s,gg)
var cDJ=_mz(z,'a',['bind:_init',42,'bind:tap',1,'customClass',2,'data-t',3,'round',4,'type',5],[],e,s,gg)
_(fCJ,cDJ)
_(l5I,fCJ)
_(o4I,l5I)
}
o4I.wxXCkey=1
o4I.wxXCkey=3
_(aRI,c3I)
_(lQI,aRI)
}
lQI.wxXCkey=1
lQI.wxXCkey=3
return r
}
e_[x[39]]={f:m39,j:[],i:[],ti:[],ic:[]}
d_[x[40]]={}
var m40=function(e,s,r,gg){
var z=gz$gwx70_41()
var oFJ=_n('view')
_rz(z,oFJ,'class',0,e,s,gg)
var cGJ=_v()
_(oFJ,cGJ)
if(_oz(z,1,e,s,gg)){cGJ.wxVkey=1
var aJJ=_mz(z,'a',['bind:_init',2,'class',1,'name',2],[],e,s,gg)
_(cGJ,aJJ)
}
var oHJ=_v()
_(oFJ,oHJ)
if(_oz(z,5,e,s,gg)){oHJ.wxVkey=1
}
var lIJ=_v()
_(oFJ,lIJ)
if(_oz(z,6,e,s,gg)){lIJ.wxVkey=1
}
cGJ.wxXCkey=1
cGJ.wxXCkey=3
oHJ.wxXCkey=1
lIJ.wxXCkey=1
_(r,oFJ)
return r
}
e_[x[40]]={f:m40,j:[],i:[],ti:[],ic:[]}
d_[x[41]]={}
var m41=function(e,s,r,gg){
var z=gz$gwx70_42()
var eLJ=_mz(z,'b',['bind:_init',0,'bind:after-enter',1,'customStyle',1,'data-t',2,'position',3,'show',4,'zIndex',5],[],e,s,gg)
var bMJ=_v()
_(eLJ,bMJ)
if(_oz(z,7,e,s,gg)){bMJ.wxVkey=1
var oNJ=_mz(z,'view',['class',8,'style',1],[],e,s,gg)
var oPJ=_mz(z,'d',['bind:_init',10,'bind:change',1,'class',2,'data-ref',3,'data-t',4,'height',5,'initialSwipe',6,'pid',7,'showIndicators',8],[],e,s,gg)
var fQJ=_v()
_(oPJ,fQJ)
var cRJ=function(oTJ,hSJ,cUJ,gg){
var lWJ=_mz(z,'e',['active',23,'bind:_init',1,'bind:scale',2,'class',3,'data-t',4,'pid',5,'rootHeight',6,'rootWidth',7,'showMenuByLongpress',8,'src',9],[],oTJ,hSJ,gg)
_(cUJ,lWJ)
return cUJ
}
fQJ.wxXCkey=4
_2z(z,21,cRJ,e,s,gg,fQJ,'url','index','index')
_(oNJ,oPJ)
var aXJ=_mz(z,'c',['bind:_init',33,'catch:tap',1,'class',2,'data-t',3,'name',4],[],e,s,gg)
_(oNJ,aXJ)
var xOJ=_v()
_(oNJ,xOJ)
if(_oz(z,38,e,s,gg)){xOJ.wxVkey=1
var tYJ=_mz(z,'view',['catch:tap',39,'class',1,'data-t',2],[],e,s,gg)
var eZJ=_v()
_(tYJ,eZJ)
if(_oz(z,43,e,s,gg)){eZJ.wxVkey=1
var o2J=_v()
_(eZJ,o2J)
if(_oz(z,44,e,s,gg)){o2J.wxVkey=1
var x3J=_mz(z,'a',['bind:_init',45,'bind:big-buttons-click',1,'data-t',2,'finalBigButtons',3,'goodsBaseInfo',4,'goodsPriceInfo',5,'kdtId',6,'rmId',7],[],e,s,gg)
_(o2J,x3J)
}
o2J.wxXCkey=1
o2J.wxXCkey=3
}
var b1J=_v()
_(tYJ,b1J)
if(_oz(z,53,e,s,gg)){b1J.wxVkey=1
var o4J=_mz(z,'f',['bind:_init',54,'bind:swipe',1,'current',2,'data-t',3,'goodsBaseInfo',4,'goodsPriceInfo',5,'skuList',6],[],e,s,gg)
_(b1J,o4J)
}
eZJ.wxXCkey=1
eZJ.wxXCkey=3
b1J.wxXCkey=1
b1J.wxXCkey=3
_(xOJ,tYJ)
}
xOJ.wxXCkey=1
xOJ.wxXCkey=3
_(bMJ,oNJ)
}
bMJ.wxXCkey=1
bMJ.wxXCkey=3
_(r,eLJ)
return r
}
e_[x[41]]={f:m41,j:[],i:[],ti:[],ic:[]}
d_[x[42]]={}
var m42=function(e,s,r,gg){
var z=gz$gwx70_43()
var c6J=_n('view')
_rz(z,c6J,'class',0,e,s,gg)
var h7J=_v()
_(c6J,h7J)
if(_oz(z,1,e,s,gg)){h7J.wxVkey=1
}
var o8J=_v()
_(c6J,o8J)
if(_oz(z,2,e,s,gg)){o8J.wxVkey=1
var c9J=_v()
_(o8J,c9J)
var o0J=function(aBK,lAK,tCK,gg){
var bEK=_v()
_(tCK,bEK)
if(_oz(z,6,aBK,lAK,gg)){bEK.wxVkey=1
var oFK=_mz(z,'a',['authTypeList',7,'bind:_init',1,'bind:next',2,'data-t',3,'dataset',4,'kdtId',5,'rmId',6,'scene',7],[],aBK,lAK,gg)
var xGK=_mz(z,'b',['bind:_init',15,'customClass',1,'disabled',2,'openType',3,'plain',4,'round',5,'size',6],[],aBK,lAK,gg)
_(oFK,xGK)
_(bEK,oFK)
}
bEK.wxXCkey=1
bEK.wxXCkey=3
return tCK
}
c9J.wxXCkey=4
_2z(z,4,o0J,e,s,gg,c9J,'item','index','key')
}
h7J.wxXCkey=1
o8J.wxXCkey=1
o8J.wxXCkey=3
_(r,c6J)
return r
}
e_[x[42]]={f:m42,j:[],i:[],ti:[],ic:[]}
d_[x[43]]={}
var m43=function(e,s,r,gg){
var z=gz$gwx70_44()
var fIK=_v()
_(r,fIK)
if(_oz(z,0,e,s,gg)){fIK.wxVkey=1
var cJK=_mz(z,'view',['class',1,'id',1,'style',2],[],e,s,gg)
var hKK=_v()
_(cJK,hKK)
if(_oz(z,5,e,s,gg)){hKK.wxVkey=1
var oLK=_v()
_(hKK,oLK)
if(_oz(z,6,e,s,gg)){oLK.wxVkey=1
var lOK=_v()
_(oLK,lOK)
if(_oz(z,7,e,s,gg)){lOK.wxVkey=1
var aPK=_mz(z,'a',['bind:_init',8,'rmId',1],[],e,s,gg)
_(lOK,aPK)
}
lOK.wxXCkey=1
lOK.wxXCkey=3
}
var cMK=_v()
_(hKK,cMK)
if(_oz(z,10,e,s,gg)){cMK.wxVkey=1
var tQK=_mz(z,'b',['bind:_init',11,'rmId',1,'totalPageNum',2,'useLoadMore',3],[],e,s,gg)
_(cMK,tQK)
}
var oNK=_v()
_(hKK,oNK)
if(_oz(z,15,e,s,gg)){oNK.wxVkey=1
var eRK=_mz(z,'c',['bind:_init',16,'bind:tap',1,'block',2,'data-t',3,'size',4],[],e,s,gg)
_(oNK,eRK)
}
oLK.wxXCkey=1
oLK.wxXCkey=3
cMK.wxXCkey=1
cMK.wxXCkey=3
oNK.wxXCkey=1
oNK.wxXCkey=3
}
else{hKK.wxVkey=2
var bSK=_mz(z,'d',['bind:_init',21,'currentActivity',1,'goodsBaseInfo',2,'kdtId',3],[],e,s,gg)
_(hKK,bSK)
}
hKK.wxXCkey=1
hKK.wxXCkey=3
hKK.wxXCkey=3
_(fIK,cJK)
}
fIK.wxXCkey=1
fIK.wxXCkey=3
return r
}
e_[x[43]]={f:m43,j:[],i:[],ti:[],ic:[]}
d_[x[44]]={}
var m44=function(e,s,r,gg){
var z=gz$gwx70_45()
var xUK=_v()
_(r,xUK)
if(_oz(z,0,e,s,gg)){xUK.wxVkey=1
var oVK=_n('view')
_rz(z,oVK,'class',1,e,s,gg)
var cXK=_mz(z,'c',['_opt',2,'bind:_init',1],[],e,s,gg)
var hYK=_v()
_(cXK,hYK)
var oZK=function(o2K,c1K,l3K,gg){
var t5K=_mz(z,'d',['_opt',7,'bind:_init',1],[],o2K,c1K,gg)
var e6K=_mz(z,'b',['_opt',9,'bind:_init',1,'bind:item-click',2,'data-t',3,'textClass',4],[],o2K,c1K,gg)
_(t5K,e6K)
_(l3K,t5K)
return l3K
}
hYK.wxXCkey=4
_2z(z,5,oZK,e,s,gg,hYK,'item','index','alias')
_(oVK,cXK)
var fWK=_v()
_(oVK,fWK)
if(_oz(z,14,e,s,gg)){fWK.wxVkey=1
var b7K=_mz(z,'a',['bind:_init',15,'bind:tap',1,'block',2,'data-t',3,'size',4],[],e,s,gg)
_(fWK,b7K)
}
fWK.wxXCkey=1
fWK.wxXCkey=3
_(xUK,oVK)
}
xUK.wxXCkey=1
xUK.wxXCkey=3
return r
}
e_[x[44]]={f:m44,j:[],i:[],ti:[],ic:[]}
d_[x[45]]={}
var m45=function(e,s,r,gg){
var z=gz$gwx70_46()
return r
}
e_[x[45]]={f:m45,j:[],i:[],ti:[],ic:[]}
d_[x[46]]={}
var m46=function(e,s,r,gg){
var z=gz$gwx70_47()
var o0K=_v()
_(r,o0K)
if(_oz(z,0,e,s,gg)){o0K.wxVkey=1
var fAL=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var hCL=_mz(z,'b',['bind:_init',3,'bind:tap',1,'border',2,'class',3,'data-t',4,'isLink',5,'title',6,'titleClass',7,'value',8,'valueClass',9],[],e,s,gg)
_(fAL,hCL)
var oDL=_mz(z,'swiper',['autoplay',13,'bind:_init',1,'bind:change',2,'circular',3,'current',4,'data-t',5,'displayMultipleItems',6,'duration',7,'indicatorActiveColor',8,'indicatorColor',9,'indicatorDots',10,'interval',11,'style',12],[],e,s,gg)
var cEL=_v()
_(oDL,cEL)
var oFL=function(aHL,lGL,tIL,gg){
var bKL=_mz(z,'swiper-item',['bind:_init',30,'itemId',1],[],aHL,lGL,gg)
var oLL=_mz(z,'d',['_opt',32,'bind:_init',1],[],aHL,lGL,gg)
var xML=_v()
_(oLL,xML)
var oNL=function(cPL,fOL,hQL,gg){
var cSL=_mz(z,'e',['_opt',37,'bind:_init',1],[],cPL,fOL,gg)
var oTL=_mz(z,'c',['_opt',39,'bind:_init',1,'bind:item-click',2,'data-t',3,'textClass',4],[],cPL,fOL,gg)
_(cSL,oTL)
_(hQL,cSL)
return hQL
}
xML.wxXCkey=4
_2z(z,35,oNL,aHL,lGL,gg,xML,'item','index','alias')
_(bKL,oLL)
_(tIL,bKL)
return tIL
}
cEL.wxXCkey=4
_2z(z,28,oFL,e,s,gg,cEL,'pageList','index','index')
_(fAL,oDL)
var cBL=_v()
_(fAL,cBL)
if(_oz(z,44,e,s,gg)){cBL.wxVkey=1
}
var lUL=_mz(z,'view',['bind:tap',45,'class',1,'data-t',2,'hidden',3,'style',4],[],e,s,gg)
var aVL=_n('view')
_rz(z,aVL,'class',50,e,s,gg)
var tWL=_mz(z,'p',['bind:_init',51,'class',1],[],e,s,gg)
_(aVL,tWL)
var eXL=_mz(z,'a',['bind:_init',53,'customStyle',1,'name',2],[],e,s,gg)
_(aVL,eXL)
_(lUL,aVL)
_(fAL,lUL)
cBL.wxXCkey=1
_(o0K,fAL)
}
o0K.wxXCkey=1
o0K.wxXCkey=3
return r
}
e_[x[46]]={f:m46,j:[],i:[],ti:[],ic:[]}
d_[x[47]]={}
var m47=function(e,s,r,gg){
var z=gz$gwx70_48()
var oZL=_v()
_(r,oZL)
if(_oz(z,0,e,s,gg)){oZL.wxVkey=1
var x1L=_mz(z,'view',['class',1,'data-viewlog',1],[],e,s,gg)
var f3L=_mz(z,'b',['bind:_init',3,'bind:tap',1,'border',2,'customClass',3,'data-t',4,'isLink',5,'title',6,'titleClass',7,'value',8,'valueClass',9],[],e,s,gg)
_(x1L,f3L)
var o2L=_v()
_(x1L,o2L)
if(_oz(z,13,e,s,gg)){o2L.wxVkey=1
var c4L=_mz(z,'a',['bind:_init',14,'bind:tap',1,'customTagsClass',2,'data-ref',3,'data-t',4,'showCount',5,'tags',6],[],e,s,gg)
_(o2L,c4L)
}
o2L.wxXCkey=1
o2L.wxXCkey=3
_(oZL,x1L)
}
oZL.wxXCkey=1
oZL.wxXCkey=3
return r
}
e_[x[47]]={f:m47,j:[],i:[],ti:[],ic:[]}
d_[x[48]]={}
var m48=function(e,s,r,gg){
var z=gz$gwx70_49()
var o6L=_mz(z,'view',['bind:tap',0,'class',1,'data-t',1],[],e,s,gg)
var c7L=_mz(z,'a',['bind:_init',3,'noteType',1],[],e,s,gg)
_(o6L,c7L)
_(r,o6L)
return r
}
e_[x[48]]={f:m48,j:[],i:[],ti:[],ic:[]}
d_[x[49]]={}
var m49=function(e,s,r,gg){
var z=gz$gwx70_50()
var l9L=_mz(z,'view',['bind:tap',0,'class',1,'data-t',1],[],e,s,gg)
var a0L=_mz(z,'a',['bind:_init',3,'noteType',1],[],e,s,gg)
_(l9L,a0L)
_(r,l9L)
return r
}
e_[x[49]]={f:m49,j:[],i:[],ti:[],ic:[]}
d_[x[50]]={}
var m50=function(e,s,r,gg){
var z=gz$gwx70_51()
return r
}
e_[x[50]]={f:m50,j:[],i:[],ti:[],ic:[]}
d_[x[51]]={}
var m51=function(e,s,r,gg){
var z=gz$gwx70_52()
var bCM=_v()
_(r,bCM)
var oDM=function(oFM,xEM,fGM,gg){
var hIM=_v()
_(fGM,hIM)
if(_oz(z,5,oFM,xEM,gg)){hIM.wxVkey=1
var oJM=_mz(z,'a',['bind:_init',6,'bind:handle-click',1,'class',2,'data-t',3,'note',4],[],oFM,xEM,gg)
_(hIM,oJM)
}
else{hIM.wxVkey=2
var cKM=_mz(z,'b',['bind:_init',11,'bind:handle-click',1,'class',2,'data-t',3,'note',4],[],oFM,xEM,gg)
_(hIM,cKM)
}
hIM.wxXCkey=1
hIM.wxXCkey=3
hIM.wxXCkey=3
return fGM
}
bCM.wxXCkey=4
_2z(z,2,oDM,e,s,gg,bCM,'note','index','noteId')
return r
}
e_[x[51]]={f:m51,j:[],i:[],ti:[],ic:[]}
d_[x[52]]={}
var m52=function(e,s,r,gg){
var z=gz$gwx70_53()
var lMM=_v()
_(r,lMM)
if(_oz(z,0,e,s,gg)){lMM.wxVkey=1
var aNM=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var tOM=_mz(z,'a',['bind:_init',3,'border',1,'customClass',2],[],e,s,gg)
_(aNM,tOM)
var ePM=_mz(z,'b',['bind:_init',6,'goodsId',1,'noteList',2],[],e,s,gg)
_(aNM,ePM)
_(lMM,aNM)
}
lMM.wxXCkey=1
lMM.wxXCkey=3
return r
}
e_[x[52]]={f:m52,j:[],i:[],ti:[],ic:[]}
d_[x[53]]={}
var m53=function(e,s,r,gg){
var z=gz$gwx70_54()
var oRM=_v()
_(r,oRM)
if(_oz(z,0,e,s,gg)){oRM.wxVkey=1
var xSM=_mz(z,'a',['bind:_init',1,'bind:tap',1,'border',2,'customClass',3,'data-t',4,'isLink',5,'title',6,'titleClass',7,'titleWidth',8],[],e,s,gg)
var oTM=_n('view')
_rz(z,oTM,'class',10,e,s,gg)
var fUM=_v()
_(oTM,fUM)
if(_oz(z,11,e,s,gg)){fUM.wxVkey=1
}
var cVM=_v()
_(oTM,cVM)
if(_oz(z,12,e,s,gg)){cVM.wxVkey=1
}
fUM.wxXCkey=1
cVM.wxXCkey=1
_(xSM,oTM)
_(oRM,xSM)
}
oRM.wxXCkey=1
oRM.wxXCkey=3
return r
}
e_[x[53]]={f:m53,j:[],i:[],ti:[],ic:[]}
d_[x[54]]={}
var m54=function(e,s,r,gg){
var z=gz$gwx70_55()
var oXM=_v()
_(r,oXM)
if(_oz(z,0,e,s,gg)){oXM.wxVkey=1
var cYM=_v()
_(oXM,cYM)
if(_oz(z,1,e,s,gg)){cYM.wxVkey=1
}
cYM.wxXCkey=1
}
oXM.wxXCkey=1
return r
}
e_[x[54]]={f:m54,j:[],i:[],ti:[],ic:[]}
d_[x[55]]={}
var m55=function(e,s,r,gg){
var z=gz$gwx70_56()
var l1M=_v()
_(r,l1M)
if(_oz(z,0,e,s,gg)){l1M.wxVkey=1
var a2M=_n('view')
_rz(z,a2M,'class',1,e,s,gg)
var t3M=_v()
_(a2M,t3M)
if(_oz(z,2,e,s,gg)){t3M.wxVkey=1
}
else{t3M.wxVkey=2
var e4M=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var b5M=_v()
_(e4M,b5M)
if(_oz(z,5,e,s,gg)){b5M.wxVkey=1
var o8M=_mz(z,'a',['bind:_init',6,'bind:tap',1,'class',2,'data-t',3,'name',4],[],e,s,gg)
_(b5M,o8M)
}
var o6M=_v()
_(e4M,o6M)
if(_oz(z,11,e,s,gg)){o6M.wxVkey=1
}
var x7M=_v()
_(e4M,x7M)
if(_oz(z,12,e,s,gg)){x7M.wxVkey=1
}
b5M.wxXCkey=1
b5M.wxXCkey=3
o6M.wxXCkey=1
x7M.wxXCkey=1
_(t3M,e4M)
}
t3M.wxXCkey=1
t3M.wxXCkey=3
_(l1M,a2M)
}
l1M.wxXCkey=1
l1M.wxXCkey=3
return r
}
e_[x[55]]={f:m55,j:[],i:[],ti:[],ic:[]}
d_[x[56]]={}
var m56=function(e,s,r,gg){
var z=gz$gwx70_57()
var c0M=_v()
_(r,c0M)
if(_oz(z,0,e,s,gg)){c0M.wxVkey=1
var hAN=_mz(z,'view',['bind:tap',1,'class',1,'data-t',2],[],e,s,gg)
var oBN=_mz(z,'a',['bind:_init',4,'class',1,'name',2],[],e,s,gg)
_(hAN,oBN)
_(c0M,hAN)
}
c0M.wxXCkey=1
c0M.wxXCkey=3
return r
}
e_[x[56]]={f:m56,j:[],i:[],ti:[],ic:[]}
d_[x[57]]={}
var m57=function(e,s,r,gg){
var z=gz$gwx70_58()
var oDN=_v()
_(r,oDN)
if(_oz(z,0,e,s,gg)){oDN.wxVkey=1
var lEN=_v()
_(oDN,lEN)
if(_oz(z,1,e,s,gg)){lEN.wxVkey=1
}
lEN.wxXCkey=1
}
oDN.wxXCkey=1
return r
}
e_[x[57]]={f:m57,j:[],i:[],ti:[],ic:[]}
d_[x[58]]={}
var m58=function(e,s,r,gg){
var z=gz$gwx70_59()
var tGN=_v()
_(r,tGN)
if(_oz(z,0,e,s,gg)){tGN.wxVkey=1
var eHN=_v()
_(tGN,eHN)
if(_oz(z,1,e,s,gg)){eHN.wxVkey=1
var bIN=_mz(z,'a',['bind:_init',2,'class',1,'name',2,'size',3],[],e,s,gg)
_(eHN,bIN)
}
eHN.wxXCkey=1
eHN.wxXCkey=3
}
tGN.wxXCkey=1
tGN.wxXCkey=3
return r
}
e_[x[58]]={f:m58,j:[],i:[],ti:[],ic:[]}
d_[x[59]]={}
var m59=function(e,s,r,gg){
var z=gz$gwx70_60()
var xKN=_mz(z,'view',['class',0,'data-ref',1],[],e,s,gg)
var oLN=_v()
_(xKN,oLN)
if(_oz(z,2,e,s,gg)){oLN.wxVkey=1
var cNN=_v()
_(oLN,cNN)
var hON=function(cQN,oPN,oRN,gg){
var aTN=_v()
_(oRN,aTN)
var tUN=function(bWN,eVN,oXN,gg){
var oZN=_mz(z,'view',['bind:tap',11,'class',1,'data-t',2,'data-zt_view_data',3,'style',4],[],bWN,eVN,gg)
var f1N=_mz(z,'a',['_opt',16,'bind:_init',1,'mode',2],[],bWN,eVN,gg)
var c2N=_v()
_(f1N,c2N)
if(_oz(z,19,bWN,eVN,gg)){c2N.wxVkey=1
}
var h3N=_v()
_(f1N,h3N)
if(_oz(z,20,bWN,eVN,gg)){h3N.wxVkey=1
}
c2N.wxXCkey=1
h3N.wxXCkey=1
_(oZN,f1N)
_(oXN,oZN)
return oXN
}
aTN.wxXCkey=4
_2z(z,9,tUN,cQN,oPN,gg,aTN,'item','itemIndex','id')
return oRN
}
cNN.wxXCkey=4
_2z(z,5,hON,e,s,gg,cNN,'part','index','index')
}
else{oLN.wxVkey=2
var o4N=_mz(z,'view',['bind:touchend',21,'bind:touchmove',1,'bind:touchstart',2,'class',3,'data-t',4,'lowerThreshold',5,'scrollX',6,'style',7],[],e,s,gg)
var l7N=_v()
_(o4N,l7N)
var a8N=function(e0N,t9N,bAO,gg){
var xCO=_n('view')
_rz(z,xCO,'class',33,e0N,t9N,gg)
var oDO=_v()
_(xCO,oDO)
if(_oz(z,34,e0N,t9N,gg)){oDO.wxVkey=1
var fEO=_mz(z,'view',['bind:tap',35,'class',1,'data-t',2,'data-zt_view_data',3,'href',4,'style',5],[],e0N,t9N,gg)
var cFO=_mz(z,'b',['bind:_init',41,'customStyle',1,'info',2],[],e0N,t9N,gg)
_(fEO,cFO)
_(oDO,fEO)
}
else if(_oz(z,44,e0N,t9N,gg)){oDO.wxVkey=2
var hGO=_mz(z,'view',['bind:tap',45,'class',1,'data-t',2,'data-zt_view_data',3,'href',4,'style',5],[],e0N,t9N,gg)
var oHO=_mz(z,'c',['bind:_init',51,'info',1,'layoutConfig',2,'themeColors',3],[],e0N,t9N,gg)
_(hGO,oHO)
_(oDO,hGO)
}
else{oDO.wxVkey=3
var cIO=_mz(z,'view',['bind:tap',55,'class',1,'data-t',2,'data-zt_view_data',3,'href',4,'style',5],[],e0N,t9N,gg)
var oJO=_mz(z,'a',['_opt',61,'bind:_init',1,'mode',2],[],e0N,t9N,gg)
var lKO=_v()
_(oJO,lKO)
if(_oz(z,64,e0N,t9N,gg)){lKO.wxVkey=1
}
var aLO=_v()
_(oJO,aLO)
if(_oz(z,65,e0N,t9N,gg)){aLO.wxVkey=1
}
lKO.wxXCkey=1
aLO.wxXCkey=1
_(cIO,oJO)
_(oDO,cIO)
}
oDO.wxXCkey=1
oDO.wxXCkey=3
oDO.wxXCkey=3
oDO.wxXCkey=3
_(bAO,xCO)
return bAO
}
l7N.wxXCkey=4
_2z(z,31,a8N,e,s,gg,l7N,'item','index','index')
var c5N=_v()
_(o4N,c5N)
if(_oz(z,66,e,s,gg)){c5N.wxVkey=1
}
var o6N=_v()
_(o4N,o6N)
if(_oz(z,67,e,s,gg)){o6N.wxVkey=1
}
c5N.wxXCkey=1
o6N.wxXCkey=1
_(oLN,o4N)
}
var fMN=_v()
_(xKN,fMN)
if(_oz(z,68,e,s,gg)){fMN.wxVkey=1
}
oLN.wxXCkey=1
oLN.wxXCkey=3
oLN.wxXCkey=3
fMN.wxXCkey=1
_(r,xKN)
return r
}
e_[x[59]]={f:m59,j:[],i:[],ti:[],ic:[]}
d_[x[60]]={}
var m60=function(e,s,r,gg){
var z=gz$gwx70_61()
var eNO=_mz(z,'a',['bind:_init',0,'buttonText',1,'imageFillStyle',1,'imageRatio',2,'layout',3,'layoutConfig',4,'list',5,'logger',6,'openSwipePagination',7,'showCornerMark',8,'showMoreButton',9,'showOriginPrice',10,'showPriceLabel',11,'showSubTitle',12,'showUmpAmbience',13,'themeColors',14],[],e,s,gg)
_(r,eNO)
return r
}
e_[x[60]]={f:m60,j:[],i:[],ti:[],ic:[]}
d_[x[61]]={}
var m61=function(e,s,r,gg){
var z=gz$gwx70_62()
var oPO=_v()
_(r,oPO)
if(_oz(z,0,e,s,gg)){oPO.wxVkey=1
var xQO=_mz(z,'b',['bind:_init',1,'bind:load',1,'data-t',2,'finished',3,'finishedText',4,'loading',5],[],e,s,gg)
var oRO=_v()
_(xQO,oRO)
if(_oz(z,8,e,s,gg)){oRO.wxVkey=1
var oVO=_mz(z,'a',['bind:_init',9,'recommendTitle',1,'rmId',2,'totalPageNum',3,'useLoadMore',4],[],e,s,gg)
_(oRO,oVO)
}
var fSO=_v()
_(xQO,fSO)
if(_oz(z,14,e,s,gg)){fSO.wxVkey=1
var cWO=_mz(z,'a',['bind:_init',15,'recommendTitle',1,'rmId',2],[],e,s,gg)
_(fSO,cWO)
}
var cTO=_v()
_(xQO,cTO)
if(_oz(z,19,e,s,gg)){cTO.wxVkey=1
var oXO=_mz(z,'a',['bind:_init',20,'recommendTitle',1,'rmId',2],[],e,s,gg)
_(cTO,oXO)
var lYO=_mz(z,'a',['bind:_init',23,'recommendTitle',1,'rmId',2],[],e,s,gg)
_(cTO,lYO)
}
var hUO=_v()
_(xQO,hUO)
if(_oz(z,27,e,s,gg)){hUO.wxVkey=1
var aZO=_mz(z,'a',['bind:_init',28,'recommendTitle',1,'rmId',2],[],e,s,gg)
_(hUO,aZO)
var t1O=_mz(z,'a',['bind:_init',31,'recommendTitle',1,'rmId',2],[],e,s,gg)
_(hUO,t1O)
}
oRO.wxXCkey=1
oRO.wxXCkey=3
fSO.wxXCkey=1
fSO.wxXCkey=3
cTO.wxXCkey=1
cTO.wxXCkey=3
hUO.wxXCkey=1
hUO.wxXCkey=3
var e2O=_mz(z,'c',['bind:_init',34,'layoutConfig',1,'list',2,'logger',3,'themeColors',4],[],e,s,gg)
_(xQO,e2O)
_(oPO,xQO)
}
oPO.wxXCkey=1
oPO.wxXCkey=3
return r
}
e_[x[61]]={f:m61,j:[],i:[],ti:[],ic:[]}
d_[x[62]]={}
var m62=function(e,s,r,gg){
var z=gz$gwx70_63()
var o4O=_v()
_(r,o4O)
if(_oz(z,0,e,s,gg)){o4O.wxVkey=1
}
o4O.wxXCkey=1
return r
}
e_[x[62]]={f:m62,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['packages/goods-main/@y-open/vt/dist/image-preview-swipe-item/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/dist/swipe-item/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/@y-open/vt/dist/image-preview-swipe-item/index.wxml'] = [$gwx70, './packages/goods-main/@y-open/vt/dist/image-preview-swipe-item/index.wxml'];else __wxAppCode__['packages/goods-main/@y-open/vt/dist/image-preview-swipe-item/index.wxml'] = $gwx70( './packages/goods-main/@y-open/vt/dist/image-preview-swipe-item/index.wxml' );
		__wxAppCode__['packages/goods-main/index.json'] = {"usingComponents":{"_":"../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/index.wxml'] = [$gwx70, './packages/goods-main/index.wxml'];else __wxAppCode__['packages/goods-main/index.wxml'] = $gwx70( './packages/goods-main/index.wxml' );
		__wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/GuaranteePop.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"/packages/async-tee/@y-open/vt/native/weapp/loading/index/index","c":"/@y-open/vt/dist/icon/index","d":"./guarantee-pop/GuaranteeItem","e":"./guarantee-pop/GuaranteeDeclare","f":"./guarantee-pop/GuaranteeEffective","g":"./guarantee-pop/GuaranteePickup","h":"./guarantee-pop/GuaranteeDamageSubsidy","i":"./guarantee-pop/GuaranteeBeautyRights","j":"./guarantee-pop/GuaranteeEatRights","_":"../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/GuaranteePop.wxml'] = [$gwx70, './packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/GuaranteePop.wxml'];else __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/GuaranteePop.wxml'] = $gwx70( './packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/GuaranteePop.wxml' );
		__wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeBeautyRights.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeBeautyRights.wxml'] = [$gwx70, './packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeBeautyRights.wxml'];else __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeBeautyRights.wxml'] = $gwx70( './packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeBeautyRights.wxml' );
		__wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDamageSubsidy.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDamageSubsidy.wxml'] = [$gwx70, './packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDamageSubsidy.wxml'];else __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDamageSubsidy.wxml'] = $gwx70( './packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDamageSubsidy.wxml' );
		__wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDeclare.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDeclare.wxml'] = [$gwx70, './packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDeclare.wxml'];else __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDeclare.wxml'] = $gwx70( './packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDeclare.wxml' );
		__wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEatRights.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEatRights.wxml'] = [$gwx70, './packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEatRights.wxml'];else __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEatRights.wxml'] = $gwx70( './packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEatRights.wxml' );
		__wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEffective.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"/@y-open/vt/dist/icon/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEffective.wxml'] = [$gwx70, './packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEffective.wxml'];else __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEffective.wxml'] = $gwx70( './packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEffective.wxml' );
		__wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeItem.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeItem.wxml'] = [$gwx70, './packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeItem.wxml'];else __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeItem.wxml'] = $gwx70( './packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeItem.wxml' );
		__wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteePickup.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteePickup.wxml'] = [$gwx70, './packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteePickup.wxml'];else __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteePickup.wxml'] = $gwx70( './packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteePickup.wxml' );
		__wxAppCode__['packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/Main.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/Main.wxml'] = [$gwx70, './packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/Main.wxml'];else __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/Main.wxml'] = $gwx70( './packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/Main.wxml' );
		__wxAppCode__['packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/SubmitNotice.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/SubmitNotice.wxml'] = [$gwx70, './packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/SubmitNotice.wxml'];else __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/SubmitNotice.wxml'] = $gwx70( './packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/SubmitNotice.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-assets-prior-use-block-local/rt/Widget.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","b":"/packages/goods-core/@y/gc/components/common-popup/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-assets-prior-use-block-local/rt/Widget.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-assets-prior-use-block-local/rt/Widget.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-assets-prior-use-block-local/rt/Widget.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-assets-prior-use-block-local/rt/Widget.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"./../widgets/presale-progress/rt/index","b":"./../ump/goods-activity-detail-block/index","c":"/packages/goods-core/@y/gc/components/activity-block/goods-new-product-launch/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/rt/Main.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/rt/Main.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/rt/Main.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/rt/Main.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/DetailPop.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/DetailPop.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/DetailPop.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/DetailPop.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/DetailPop.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingList.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","b":"./GrouponGoingListItem","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingList.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingList.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingList.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingList.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingListItem.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingListItem.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingListItem.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingListItem.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingListItem.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGuide.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGuide.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGuide.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGuide.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGuide.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponIntroBar.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponIntroBar.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponIntroBar.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponIntroBar.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponIntroBar.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/index.json'] = {"component":true,"usingComponents":{"a":"./GrouponGoingList","b":"./GrouponIntroBar","c":"./GrouponGuide","d":"./../DetailPop","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/index.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/index.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/index.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/index.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/other/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","b":"./../DetailPop","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/other/index.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/other/index.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/other/index.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/other/index.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/TuanPop.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/TuanPop.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/TuanPop.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/TuanPop.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/TuanPop.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","b":"./../DetailPop","c":"./TuanPop","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/index.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/index.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/index.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/index.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/index.json'] = {"component":true,"usingComponents":{"a":"./components/groupon/index","b":"./components/tuan/index","c":"./components/other/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/index.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/index.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/index.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/index.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/widgets/presale-progress/rt/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/widgets/presale-progress/rt/index.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/widgets/presale-progress/rt/index.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/widgets/presale-progress/rt/index.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/widgets/presale-progress/rt/index.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowCell.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowCell.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowCell.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowCell.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowCell.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowDetail.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowDetail.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowDetail.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowDetail.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowDetail.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/rt/Widget.json'] = {"component":true,"usingComponents":{"a":"./../components/ShowCell","b":"./../components/ShowDetail","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/rt/Widget.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/rt/Widget.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/rt/Widget.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/rt/Widget.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/rt/Widget.json'] = {"component":true,"usingComponents":{"a":"/@y/dt/src/captain/layout/layout","b":"/@y/dt/src/captain/layout/layout-item","c":"/@y/dt/src/captain/item-card/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/rt/Widget.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/rt/Widget.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/rt/Widget.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/rt/Widget.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/widgets/rt/CombineGoodsPlaceholder.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/widgets/rt/CombineGoodsPlaceholder.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/widgets/rt/CombineGoodsPlaceholder.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/widgets/rt/CombineGoodsPlaceholder.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/widgets/rt/CombineGoodsPlaceholder.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/CommonTag.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/dist/tag/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/CommonTag.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/CommonTag.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/CommonTag.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/CommonTag.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/address-selector/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/list/index","b":"/@y-open/vt/dist/cell/index","c":"/@y-open/vt/dist/icon/index","d":"/packages/async-tee/@y-open/vt/dist/tag/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"d":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/address-selector/index.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/address-selector/index.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/address-selector/index.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/address-selector/index.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/region-selector/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/tabs/index","b":"/@y-open/vt/dist/tab/index","c":"/@y-open/vt/dist/list/index","d":"/@y-open/vt/dist/cell/index","e":"/@y-open/vt/dist/icon/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/region-selector/index.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/region-selector/index.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/region-selector/index.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/region-selector/index.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/selector-popup/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"/@y-open/vt/dist/button/index.weapp","c":"/@y-open/vt/dist/icon/index","d":"./../region-selector/index","e":"./../address-selector/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/selector-popup/index.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/selector-popup/index.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/selector-popup/index.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/selector-popup/index.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","b":"/@y-open/vt/dist/icon/index","c":"./../components/CommonTag","d":"./../components/selector-popup/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/rt/Main.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/rt/Main.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/rt/Main.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/rt/Main.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"./../widgets/ecard-intro/rt/index","b":"./../widgets/coupon-intro/rt/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/rt/Main.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/rt/Main.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/rt/Main.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/rt/Main.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/coupon-intro/rt/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/coupon-intro/rt/index.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/coupon-intro/rt/index.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/coupon-intro/rt/index.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/coupon-intro/rt/index.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/ecard-intro/rt/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","b":"/@y-open/vt/dist/button/index.weapp","c":"/@y-open/vt/dist/popup/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/ecard-intro/rt/index.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/ecard-intro/rt/index.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/ecard-intro/rt/index.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/ecard-intro/rt/index.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-goods-ranking-block-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","b":"/@y-open/vt/dist/cell/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-goods-ranking-block-local/rt/Main.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-goods-ranking-block-local/rt/Main.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-goods-ranking-block-local/rt/Main.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-goods-ranking-block-local/rt/Main.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-multi-store-block-local/rt/Widget.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","b":"/@y-open/vt/dist/popup/index","c":"/@y-open/vt/dist/icon/index","d":"/@y-open/vt/dist/cell/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-multi-store-block-local/rt/Widget.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-multi-store-block-local/rt/Widget.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-multi-store-block-local/rt/Widget.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-multi-store-block-local/rt/Widget.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/components/sku-cover/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/components/sku-cover/index.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/components/sku-cover/index.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/components/sku-cover/index.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/components/sku-cover/index.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"./NormalCover","b":"/@y-open/vt/dist/popup/index","c":"/@y-open/vt/dist/icon/index","d":"/packages/async-tee/@y-open/vt/dist/swipe/index","e":"../../../@y-open/vt/dist/image-preview-swipe-item/index","f":"./../components/sku-cover/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"d":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/Main.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/Main.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/Main.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/Main.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/NormalCover.json'] = {"component":true,"usingComponents":{"a":"/ext-tee-passport/extensions/user-authorize/widgets/rt/Main","b":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/NormalCover.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/NormalCover.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/NormalCover.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/NormalCover.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/rt/Widget.json'] = {"component":true,"usingComponents":{"a":"./../widgets/recommend-title/rt/index","b":"./../../wsc-tee-statcenter-recommend-goods-local/rt/Main","c":"/@y-open/vt/dist/button/index.weapp","d":"./../ump/components/groupon-recommend/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/rt/Widget.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/rt/Widget.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/rt/Widget.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/rt/Widget.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/ump/components/groupon-recommend/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","b":"/@y/dt/src/captain/item-card/index","c":"/@y/dt/src/captain/layout/layout","d":"/@y/dt/src/captain/layout/layout-item","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/ump/components/groupon-recommend/index.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/ump/components/groupon-recommend/index.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/ump/components/groupon-recommend/index.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/ump/components/groupon-recommend/index.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/widgets/recommend-title/rt/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/widgets/recommend-title/rt/index.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/widgets/recommend-title/rt/index.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/widgets/recommend-title/rt/index.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/widgets/recommend-title/rt/index.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-recommend-plugin-block-local/rt/Widget.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","b":"/@y-open/vt/dist/cell/index","c":"/@y/dt/src/captain/item-card/index","d":"/@y/dt/src/captain/layout/layout","e":"/@y/dt/src/captain/layout/layout-item","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-recommend-plugin-block-local/rt/Widget.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-recommend-plugin-block-local/rt/Widget.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-recommend-plugin-block-local/rt/Widget.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-recommend-plugin-block-local/rt/Widget.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-evaluation-entry-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"/packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewTags","b":"/@y-open/vt/dist/cell/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-evaluation-entry-local/rt/Main.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-shop-evaluation-entry-local/rt/Main.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-evaluation-entry-local/rt/Main.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-shop-evaluation-entry-local/rt/Main.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemBody.json'] = {"component":true,"usingComponents":{"a":"./NoteItemTag","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemBody.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemBody.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemBody.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemBody.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemHead.json'] = {"component":true,"usingComponents":{"a":"./NoteItemTag","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemHead.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemHead.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemHead.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemHead.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemTag.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemTag.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemTag.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemTag.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemTag.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteList.json'] = {"component":true,"usingComponents":{"a":"./NoteItemHead","b":"./NoteItemBody","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteList.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteList.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteList.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteList.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","b":"./../components/NoteList","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/rt/Main.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/rt/Main.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/rt/Main.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/rt/Main.wxml' );
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-physical-block-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-physical-block-local/rt/Main.wxml'] = [$gwx70, './packages/goods-main/rt/ext-tee-wsc-goods-shop-physical-block-local/rt/Main.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-physical-block-local/rt/Main.wxml'] = $gwx70( './packages/goods-main/rt/ext-tee-wsc-goods-shop-physical-block-local/rt/Main.wxml' );
		__wxAppCode__['packages/goods-main/rt/wsc-tee-shop-shop-rest-local/rt/Main.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/wsc-tee-shop-shop-rest-local/rt/Main.wxml'] = [$gwx70, './packages/goods-main/rt/wsc-tee-shop-shop-rest-local/rt/Main.wxml'];else __wxAppCode__['packages/goods-main/rt/wsc-tee-shop-shop-rest-local/rt/Main.wxml'] = $gwx70( './packages/goods-main/rt/wsc-tee-shop-shop-rest-local/rt/Main.wxml' );
		__wxAppCode__['packages/goods-main/rt/wsc-tee-shop-shop-top-bar-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/wsc-tee-shop-shop-top-bar-local/rt/Main.wxml'] = [$gwx70, './packages/goods-main/rt/wsc-tee-shop-shop-top-bar-local/rt/Main.wxml'];else __wxAppCode__['packages/goods-main/rt/wsc-tee-shop-shop-top-bar-local/rt/Main.wxml'] = $gwx70( './packages/goods-main/rt/wsc-tee-shop-shop-top-bar-local/rt/Main.wxml' );
		__wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-cps-recommend-goods-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-cps-recommend-goods-local/rt/Main.wxml'] = [$gwx70, './packages/goods-main/rt/wsc-tee-statcenter-cps-recommend-goods-local/rt/Main.wxml'];else __wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-cps-recommend-goods-local/rt/Main.wxml'] = $gwx70( './packages/goods-main/rt/wsc-tee-statcenter-cps-recommend-goods-local/rt/Main.wxml' );
		__wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/coupon.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/coupon.wxml'] = [$gwx70, './packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/coupon.wxml'];else __wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/coupon.wxml'] = $gwx70( './packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/coupon.wxml' );
		__wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/note.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/note.wxml'] = [$gwx70, './packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/note.wxml'];else __wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/note.wxml'] = $gwx70( './packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/note.wxml' );
		__wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/goods-layout.json'] = {"component":true,"usingComponents":{"a":"/@y/dt/src/captain/item-card/index","b":"./extra/coupon","c":"./extra/note","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/goods-layout.wxml'] = [$gwx70, './packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/goods-layout.wxml'];else __wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/goods-layout.wxml'] = $gwx70( './packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/goods-layout.wxml' );
		__wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/recommend-goods.json'] = {"component":true,"usingComponents":{"a":"./goods-layout","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/recommend-goods.wxml'] = [$gwx70, './packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/recommend-goods.wxml'];else __wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/recommend-goods.wxml'] = $gwx70( './packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/recommend-goods.wxml' );
		__wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"./../widgets/rt/RecommendGoodsTitle","b":"/@y-open/vt/dist/list/index","c":"./../components/recommend-goods","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/rt/Main.wxml'] = [$gwx70, './packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/rt/Main.wxml'];else __wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/rt/Main.wxml'] = $gwx70( './packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/rt/Main.wxml' );
		__wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/widgets/rt/RecommendGoodsTitle.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/widgets/rt/RecommendGoodsTitle.wxml'] = [$gwx70, './packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/widgets/rt/RecommendGoodsTitle.wxml'];else __wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/widgets/rt/RecommendGoodsTitle.wxml'] = $gwx70( './packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/widgets/rt/RecommendGoodsTitle.wxml' );
	
	define("packages/goods-main/c.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";exports.ids=[17],exports.modules={"+BXj":function(t,e,i){var a={0:"当日达",1:"次日达",2:"隔日达"};e.a={getTagName:t=>a[t]||null}},"38pn":function(t,e,i){i.d(e,"b",function(){return a}),i.d(e,"c",function(){return n}),i.d(e,"a",function(){return r});var a=t=>{var{province_list:e,city_list:i,county_list:a}=t,n=(t,e)=>Object.entries(t).map(t=>{var[i,a]=t;return{code:i,name:a,parent:i.slice(0,2*(e-1)).padEnd(6,"0")}});return[n(e,1),n(i,2),n(a,3)]},n=t=>{var{areaCode:e,province:i,city:a,county:n,id:r,addressDetail:s,lat:o,lon:c}=t,u={province:{code:e.slice(0,2).padEnd(6,"0"),name:i},city:{code:e.slice(0,4).padEnd(6,"0"),name:a},county:{code:e,name:n},id:r};return s&&(u.detail=s),o&&c&&(u.latitude=parseFloat(o),u.longitude=parseFloat(c)),u},r=()=>!1},"7dhF":function(t,e,i){i.d(e,"i",function(){return n}),i.d(e,"h",function(){return r}),i.d(e,"e",function(){return s}),i.d(e,"d",function(){return o}),i.d(e,"c",function(){return c}),i.d(e,"b",function(){return u}),i.d(e,"f",function(){return l}),i.d(e,"j",function(){return d}),i.d(e,"a",function(){return p}),i.d(e,"k",function(){return m}),i.d(e,"g",function(){return v});var a=i("9ZMt"),n={0:"card",1:"waterfall",2:"simple",3:"promotion",4:"multi",5:"card2",6:"points",7:"card-shadow",8:"tag-left"},r={CARD:0,WATERFALL:1,SIMPLE:2,PROMOTION:3,MULTI:4,CARD2:5,POINTS:6,CARD_SHADOW:7,TAG_LEFT:8},s={0:"big",1:"small",2:"hybrid",3:"list",5:"three",6:"swipe"},o={BIG:0,SMALL:1,HYBRID:2,LIST:3,THREE:5,SWIPE:6},c={0:"3-2",1:"1-1",2:"3-4",3:"16-9"},u={1:"cover",2:"contain"},l={1:"rect",2:"circle"},d={1:"normal",2:"bold"},p="https://b.yzcdn.cn/public_files/d89746888da2d9510b64a9f031eaecd5.gif",h={note:"/packages/shop/shopnote/detail/index",coupon:"/packages/user/coupon/shop/index",goods:"/pages/goods/detail/index"},g={note:"/wscshop/shopnote/detail",coupon:"/wscump/coupon/shop",goods:"/wscgoods/detail"};var m="web"===a.default.getEnv()?g:h,v={hot_sale:"销量榜",popular:"人气榜",new_arrival:"新品榜"}},"8cCh":function(t,e,i){var a=i("j1X+"),n=i("cibE"),r=i("38pn"),s=i("7lfQ"),o=i("/+Uc"),c=i("Hrzu"),u=null,l=t=>Object(c.a)(t);e.a={init:t=>{t},destroyed:()=>null,getAreaList:()=>u?Promise.resolve(u):Object(o.b)().then(t=>(u=t,t)),getUserAddressList:l,getUserAddress:async()=>{var t=n.a.get();if(t)return t;var e=await l();if(e.length>0){var i=e.find(t=>t.isDefault),o=[...e].sort((t,e)=>t.id-e.id)[0],c=Object(r.c)(i||o);return n.a.set(c),c}if(await Object(s.a)("scope.userLocation")){var u=await a.a.getCurrentRegion();if(u)return n.a.set(u),u}}}},Arjo:function(t,e,i){i.d(e,"a",function(){return c}),i.d(e,"b",function(){return u});var a=i("NHEX"),n=i.n(a),r=i("lCVF"),s=i.n(r),o=i("+66q"),c=["seckill","helpCut","luckyDrawGroup",o.a.AUCTION],u={[o.a.AUCTION](t){var{stepTime:e,stepPrice:i}=t,a="降价幅度：每"+e/1e3/60+"分钟降"+s()(i)+"元";return{label:a,rules:[a]}},seckill(t){var{isCheckRight:e,buyNeedBook:i}=t;if(!1===i)return{};var a=n()(t,"limit.quota",0),r="",s=[];return e&&s.push("预约成功后才能参加秒杀"),(r+=a?"每人限购"+a+"件":"")&&s.push(r),{label:s.join("，"),rules:s}},helpCut(t){var{minPrice:e,shopName:i}=t,a=(e/100).toFixed(2);return{label:"邀请好友帮砍，可"+a+"元购买商品",rules:["1. 活动期间消费者可邀请好友帮忙砍价，好友砍到底价"+a+"元后，即可按"+a+"元购买商品；","2. 好友帮忙砍到底价"+a+"元后，消费者须在有效期内购买砍价商品，逾期商品将恢复零售价；","3. 同一商品，同一用户仅可享受一次优惠价格；","4. 同一商品，同一用户仅能帮好友砍价一次；","5. 砍价商品数量有限。商品售罄后，商品将无法购买，即使你已经发起砍价；","6. 若系统判断用户为恶意刷单，"+i+"针对已下单的商品有权不予发货；对于刷单金额较大或行为较为恶劣者，"+i+"有权追究用户的法律责任。"]}},luckyDrawGroup(t){var{joinNum:e,participantNum:i,goodsTitle:a,couponName:n,shopPhone:r}=t;return{label:"邀请"+(e||i||0)+"名好友成团，即可获得抽奖资格",rules:["开奖时间：活动结束后立即开奖。","1. 活动结束后将从拼团成功的用户中，随机抽取中奖者；","2. 拼团未成功不具备抽奖资格，拼团成功后可获得抽奖资格；一等奖为【"+a+"】"+(n?"二等奖为【"+n+"】":""),"3. 同一商品，同一用户仅限作为团员成团一次，但可以作为团长无限发起拼团，成团后，中奖概率叠加。","4. "+(n?"【"+n+"】在抽奖结束后立即发放，":"")+"【"+a+"】在抽奖结束后72小时内发货。",r?"客服电话：【"+r+"】":""]}}}},L9n3:function(t,e,i){i.d(e,"a",function(){return n});var a=i("US/N"),n=(t,e)=>Object(a.requestUseCdn)({path:"/wscshop/common/shop-rest.json",method:"GET",data:{kdtId:t,offlineId:e}})},LKlL:function(t,e,i){Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var a=function(t,e){return t.getFullYear()===e.getFullYear()&&t.getMonth()===e.getMonth()&&t.getDate()===e.getDate()};e.default=a,t.exports=e.default},LbBz:function(t,e,i){i.d(e,"a",function(){return s});var a=i("poDo"),n=1,r=2,s=function(t){var{extended_data:e={}}=void 0===t?{}:t,{valid_time_generate_type:i}=e;if(i===n){var{absolute_valid_start_time:s,absolute_valid_end_time:o}=e;return Object(a.b)(s,"YYYY.MM.DD")+" -\n"+Object(a.b)(o,"YYYY.MM.DD")}if(i===r){var{relative_valid_time_begin_interval:c,relative_valid_time_duration:u}=e;return 0===c?"领券当日起"+u+"天可用":1===c?"领券次日起"+u+"天内可用":"领券"+c+"天后生效，\n有效期"+u+"天"}}},MQ8E:function(t,e,i){i.d(e,"a",function(){return a});var a={type:"card",corner:"circle",layout:"vertical",layoutType:"swipe",titleOpt:{titleFontWeight:"400",titleFontSize:13,vMargin:0,hMargin:0,bgColor:"transparent",height:"38px"},subTitleOpt:{titleFontSize:12,titleLines:1,titleColor:"#969799",vMargin:0,hMargin:0,bgColor:"transparent",height:"26px"},imgOpt:{}}},PIyU:function(t,e,i){i.d(e,"a",function(){return r});var a=i("Fcif"),n=i("7dhF");function r(t,e){return Object(a.a)({type:"card",corner:"circle",align:"left",layoutType:"two",theme:"theme",useTagsSlot:e.showRecommendTags},function(t,e,i){return{mask:t.isSoldout?"soldout":t.isEnd?"end":void 0,imgOpt:{cornerMark:e.showCornerMark,src:t.image_url||t.head_image_url||n.a},imageStyle:{}}}(t,e),function(t){return{titleOpt:{title:t.title,titleFontSize:14,vMargin:0,height:"40px",hMargin:0}}}(t),function(t){return{priceOpt:{fontSize:16,tagGap:2,price:t.price}}}(t),function(t){var{show_ranking_info:e=!1,extended_data:i={}}=t,{rank_no:r,rank_type:s}=i||{},o={};return r&&s?o={itemHeight:"15px",list:[{title:"本店"+n.g[s]+"第"+r,titleColor:"var(--icon, #323233)",titleFontWeight:400,titleFontSize:12,hMargin:0,vMargin:0}]}:e&&(o={itemHeight:"15px",list:[{title:""}]}),{extOpt:Object(a.a)({},o)}}(t))}},QfO8:function(t,e,i){var a=i("Fcif"),n=i("+I+c"),r=i("OK7I"),s=i.n(r),o=["params"],c=null,u="",l="",d={0:{et:"view",ei:"delivery_today_view",en:"当日达曝光"},1:{et:"view",ei:"delivery_tomorrow_view",en:"次日达曝光"},2:{et:"view",ei:"delivery_after_tomorrow_view",en:"隔日达曝光"},3:{et:"view",ei:"delivery_after_three",en:"3天内送达"},4:{et:"view",ei:"delivery_after_four",en:"4天内送达"},5:{et:"view",ei:"delivery_after_five",en:"5天内送达"}},p=t=>{var e,i,{params:r}=t,s=Object(n.a)(t,o),d=Object(a.a)({},s,{params:Object(a.a)({},r,{goods_id:u,user_id:l,component:"EstimatedTimeOfDelivery",lastModified:"202111018"})});return null==(e=c)||null==(i=e.logger)?void 0:i.log(d)};e.a={init:t=>{var e,i,a,n;c=t,u=String((null==(e=c.data)||null==(i=e.goodsBaseInfo)?void 0:i.id)||0),l=String((null==(a=c.data)||null==(n=a.userInfo)?void 0:n.userId)||0)},destroyed:()=>c=null,showComponent:()=>{return p({et:"view",ei:"estimated_time_component_view",en:"预计送达时间组件曝光",params:{banner_id:(i=s()(8),(null==(t=c)||null==(e=t.logger)?void 0:e.getPageSpm())+"~EstimatedTimeOfDelivery~1~"+i)}});var t,e,i},showTime:(t,e)=>p({et:"view",ei:"delivery_time_view",en:"预计送达时间曝光",params:{estimated_time:null!=e?e:-1,source:t?"alg":"logistics"}}),showAddress:t=>p({et:"view",ei:"shipping_address_view",en:"收货地址曝光",params:{address_source:t?"user_choose":"no_user_choose"}}),showAddressNotSupported:()=>p({et:"view",ei:"delivery_is_not_supported_view",en:"收货地址不支持配送提示曝光"}),showAddressShouldSelect:()=>p({et:"view",ei:"choose_address_note_view",en:"选择地址查看预计送达时间曝光"}),clickAddressShouldSelect:()=>p({et:"click",ei:"choose_address",en:"选择地址查看预计送达时间点击"}),clickAddress:()=>p({et:"click",ei:"change_address_click",en:"切换收货地址点击"}),showRegionPopup:()=>p({et:"view",ei:"choose_province_view",en:"选择所在地区面板曝光"}),clickRegionPopup:()=>p({et:"click",ei:"choose_province_click",en:"选择所在地区面板点击"}),showAddressPopup:()=>p({et:"view",ei:"choose_address_panel_view",en:"选择收货地址面板曝光"}),clickAddressPopup:()=>p({et:"click",ei:"choose_address_panel_click",en:"选择收货地址面板点击"}),showTags:t=>d[t]&&p(d[t])}},QhQU:function(t,e,i){i.d(e,"b",function(){return a}),i.d(e,"a",function(){return n});var a={NORMAL:"NORMAL",SKU:"SKU"},n=44},TTtO:function(t,e,i){i.d(e,"a",function(){return n});var a=i("US/N");function n(t){return Object(a.default)({path:"/wscassets/api/prior-use/pay-channel-v2",data:t,options:{useCdn:!0}})}},V4HK:function(t,e,i){i.d(e,"a",function(){return s});var a=i("Fcif"),n=i("KEq0"),r=i.n(n);function s(t){return t.map(t=>Object(a.a)({},t,{alias:t.alias,type:"simple",layout:"vertical",corner:"circle",theme:"theme",align:"left",imgOpt:{src:r()(t.imageUrl,"!520x0.jpg"),corner:"circle"},titleOpt:{vMargin:0,hMargin:0,titleFontSize:13,titleFontWeight:400,titleExtraStyle:{height:"34px"},title:t.title,bgColor:"transparent"},priceOpt:{price:(t.price/100).toFixed(2),tagGap:2,fontSize:18},isTagsShow:!0,tagsOpt:{list:((null==t?void 0:t.showTags)||[]).map(t=>({label:t}))}}))}},cibE:function(t,e,i){var a=i("Sipi"),n=(localStorage,"estimated-arrival-time-cache");e.a={get:()=>{var t;if(t=Object(a.b)(n)){var{data:e,expires:i}=t;if(i>Date.now())return e}return null},set:t=>{var e={data:t,expires:Date.now()+864e5};Object(a.d)(n,e)}}},iTEc:function(t,e,i){i.d(e,"a",function(){return l});var a=i("OK7I"),n=i.n(a),r=i("KEq0"),s=i.n(r),o=i("9DIb"),c=i.n(o),u=n()(8);function l(t,e){return t.map((t,i)=>{var a=c()(t),n="g."+e+"~recommend_fixed~"+(i+1)+"~"+u,r={goods_id:a.id+"",item_id:a.id,item_type:"groupon",banner_id:n,component:"recommend_fixed",recommend_name:"更多精选商品",component_id:"",alg:a.algs||""};return a.price=(+a.minPrice/100).toFixed(2),a.joinNum&&(a.showTitleTag=!0,a.titleTagText=a.joinNum+"人拼团价"),{bannerId:n,loggerParams:r,alias:a.alias,type:"simple",layout:"vertical",corner:"rect",align:"left",imgOpt:{src:s()(a.imageUrl,"!520x0.jpg"),fill:"aspectFit"},titleOpt:{vMargin:0,hMargin:0,titleFontSize:13,titleFontWeight:400,titleExtraStyle:{height:"34px"},title:a.title,titleTags:[{type:"text",text:a.joinNum+"人拼团价"}],bgColor:"transparent"},priceOpt:{fontSize:18,price:(+a.minPrice/100).toFixed(2),tagGap:2}}})}},"j1X+":function(t,e,i){var a=i("cibE"),n=i("7lfQ"),r=i("U6vv"),s=null;e.a={init:t=>{s=t},destroyed:()=>s=null,getCurrentRegion:async()=>{var t,e,i=await(void 0===t&&(t="amap"),void 0===e&&(e=3e3),new Promise((i,a)=>{var n;null==(n=s)||n.process.invokePipe("tryLocation",{success:(e,a)=>{var n="amap"===t?{lat:a.latitude,lng:a.longitude}:{lat:e.lat,lng:e.lng};i(n)},fail:()=>{a()}}),setTimeout(()=>{a()},e)}));if(i){var n,o=await(n=i,Object(r.a)(n)),{countryId:c,countryName:u,provinceId:l,provinceName:d,cityId:p,cityName:h,countyId:g,countyName:m}=o,v=c?{province:{code:"900000",name:"海外"},city:{code:String(c),name:u},county:{code:"",name:""}}:{province:{code:String(l),name:d},city:{code:String(p),name:h},county:{code:String(g),name:m}};return v.latitude=i.lat,v.longitude=i.lng,a.a.set(v),v}},authorizeLocation:()=>Object(n.b)("scope.userLocation")}},jzOx:function(t,e,i){i.d(e,"a",function(){return g});var a=i("Fcif"),n=i("Shdd"),r=i("+66q"),s={getters:{presaleProgressOpt(){var t,e,{isDeposit:i,isEnd:a}=(null==(t=this.goodsActivity)?void 0:t.presale)||{},n=i&&!a;if(!n)return{show:n};var{currentActivity:s={}}=this,o=["付定金","付尾款","发货"],c="预售流程";return s.type===r.k.HELP_DEPOSIT_EXPANSION&&(o.splice(1,0,"邀请好友助力"),c="活动流程"),{show:n,presale:null==(e=this.goodsActivity)?void 0:e.presale,title:c,progressText:o}}}},o=i("xers"),c=i.n(o),u={getters:{actDetailOpt(){var t,{name:e="",phone:i="",kdtId:a=0}=this.shopBaseInfo;return{show:!c()(this.currentActivity||{}),goodsPriceInfo:this.goodsPriceInfo,currentActivity:this.currentActivity,goodsTitle:(null==(t=this.goodsBaseInfo)?void 0:t.title)||"",goodsActivity:this.goodsActivity,theme:this.theme||{},shopName:e,shopPhone:i,kdtId:a}}}},l={getters:{newProductLaunchOpt(){return{show:Object.keys(this.umpActivity||{}).some(t=>"productLaunch"===t),goodsActivity:this.goodsActivity,umpActivity:this.umpActivity,themeVars:this.themeVars,theme:this.theme,env:this.env}}}},d=i("9ZMt");var p=i("VmHG"),h=[s,u,l].reduce((t,e)=>Object(n.b)(t,e),{});function g(t){return Object(p.a)({state:()=>Object(a.a)({},function(){var{theme:t={},shopBaseInfo:e={},goodsBaseInfo:i={},goodsPriceInfo:a={},goodsActivity:n={},env:r={},umpActivityData:{currentActivity:s={},umpActivity:o={}}={}}=d.default.getGlobal("GOODS_DATA")||{};return{goodsActivity:n,goodsPriceInfo:a,currentActivity:s,goodsBaseInfo:i,shopBaseInfo:e,theme:t,umpActivity:o,env:r}}(),h.state),getters:Object(a.a)({},h.getters),actions:Object(a.a)({},{},h.getActions(t))})}},kAlr:function(t,e,i){i.d(e,"a",function(){return n});var a=i("US/N"),n=(t,e)=>Object(a.default)({path:"/wscshopcore/top-bar/get-top-bar-setting.json",method:"GET",query:{kdt_id:t,offlineId:e},withCredentials:!0})},mh02:function(t,e,i){i.d(e,"b",function(){return s}),i.d(e,"a",function(){return o});var a=i("9ZMt"),n=i("lCVF"),r=i.n(n);function s(t){if(Array.isArray(t)){if(0===t.length)return"";var e=Math.min.apply(null,t),i=Math.max.apply(null,t);return e===i?r()(e):r()(e)+"-"+r()(i)}return""}function o(){var t=0,e=0;try{({top:t=0,bottom:e=0}=a.default.$native.getMenuButtonBoundingClientRect()||{})}catch(t){}return{top:t,bottom:e}}},nqrh:function(t,e,i){e.a={props:{list:{type:Array,default:()=>[]},themeColors:Object,layout:{type:Number,default:0},sizeType:{type:Number,default:0},showTitle:{type:Boolean,default:!0},showSubTitle:Boolean,showPrice:{type:Boolean,default:!0},showPriceLabel:Boolean,showUmpAmbience:Boolean,showOriginPrice:Boolean,showBuyButton:{type:Boolean,default:!0},buyButtonType:{type:Number,default:1},showSoldNum:{type:Boolean,default:!1},showCornerMark:Boolean,openSwipePagination:Boolean,swipeLoadMaxTimes:{type:Number,default:999999},cornerMarkType:{type:Number,default:0},cornerMarkImage:{type:String,default:""},imageRatio:{type:Number,default:1},imageFillStyle:{type:Number,default:2},buttonText:String,pageMargin:{type:Number,default:16},goodsMargin:{type:Number,default:8},textStyleType:{type:Number,default:1},textAlignType:{type:String,default:"left"},borderRadiusType:{type:Number,default:2},moreUrl:String,showMoreButton:Boolean,moreButtonType:{type:Number,default:1},uniqueKey:{type:String,default:""},showProgressInfo:Boolean,showStockNum:Boolean,processBarType:Number,showCountdown:Boolean,countdownStatus:Number,currentCountdown:Object,layoutConfig:Object}}},poDo:function(t,e,i){i.d(e,"c",function(){return a}),i.d(e,"a",function(){return n}),i.d(e,"d",function(){return r}),i.d(e,"b",function(){return s});var a=(t,e)=>{var i={};switch(t){case"view":i={et:"view",ei:"view",en:"商品曝光",params:e};break;case"open_goods":i={et:"click",ei:"open_goods",en:"打开商品详情",params:e};break;case"click_buy":i={et:"click",ei:"click_buy",en:"点击购买",params:e};break;case"click_content":i={et:"click",ei:"click_content",en:"组件点击",params:e};break;case"logger":i=e;}return i},n={coupon:(t,e)=>(e.item_id=t.activityId,e),note:(t,e)=>(e.item_id=t.noteId,e)},r=t=>!!t.viewObserver,s=(t,e)=>{var i=new Date(t),a=e||"YYYY-MM-DD HH:mm",n=i.getFullYear(),r=i.getMonth()+1,s=i.getDate(),o=i.getHours(),c=i.getMinutes(),u={YYYY:n,MM:r=r>=10?r:"0"+r,DD:s=s>=10?s:"0"+s,HH:o=o>=10?o:"0"+o,mm:c=c>=10?c:"0"+c};return a.replace(/\[([^\]]+)]|Y{2,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g,t=>u[t])}},pvGL:function(t,e,i){var a=i("Fcif"),n=i("VmHG"),r={},s={},o=function(t){return{handleCachierChange(e){t.data.payWaysData=Object(a.a)({},t.data.payWaysData||{},{payWay:e});var{payChannels:i}=t.data;"PRIOR_USE"!==e&&i&&(this.priorUseExtra=this.getPriorUseExtra(i)),"INSTALMENT"!==e&&(this.instalmentExtra={}),"PRIOR_USE"===e&&(this.priorUseExtra={IS_SELECTED_PRIOR_USE_PAY_WAY:1})},updatePayWay(e){t.event.emit("payWaysData:update",e)},installmentSet(e){this.instalmentExtra=e,t.event.emit("installment:selected")},handlePriorUseTipsClick(){t.event.emit("sku:hide"),t.event.emit("payWaysData:update",{show:!0})}}},c=i("tS13"),u={canPriorUse(){var{price:t={max:[]}}=this.priorUse||{};return this.sumPrice<=t.max[0]&&this.sumPrice>0},priorUse(){return this.payChannels&&this.payChannels.find(t=>"PRIOR_USE"===t.payChannel)},installment(){return this.payChannels&&this.payChannels.find(t=>"INSTALMENT"===t.payChannel)},sumPrice(){return this.price*this.selectedNum},unselected(){var{tree:t=[]}=this.sku,e=t.find(t=>!this.selectedSku[t.kS]);return!!e&&e.k},showInstallment(){return this.installment&&this.skuScene!==c.b.ADD_CART},showPriorUseTips(){return!this.supportSkuDirectOrder&&!this.showCouponTips&&"PRIOR_USE"===this.payWaysData.payWay}},l=i("AGZf"),d=i("ONqW"),p=i("US/N"),h=i("uzJ0"),g=i.n(h),m=i("NHEX"),v=i.n(m),y=[{state:{},getters:{},actions:{}},{state:{priorUseExtra:{},instalmentExtra:{},skuScene:"",installmentList:[{period:1,periodStr:"分1期（无手续费）",priceStr:"先买后还"}],requestData:{},curPeriod:null,isGrey:!1,cache:{},payWaysData:{},kdtId:0,payChannels:[],sku:{},selectedSku:{},goods:{},selectedNum:1,skuUnselected:!1,price:0,installmentRate:0,baseInstallmentRate:0,updating:!1,supportSkuDirectOrder:!1,payWayData:[],goodsId:null,showCouponTips:!1},getters:u,actions:{getPriorUseExtra(t){var e=t.find(t=>t.recommend);return e&&"PRIOR_USE"===e.payChannel?{IS_SELECTED_PRIOR_USE_PAY_WAY:0}:{}},setPriorUseExtra(t){t&&(this.priorUseExtra=this.getPriorUseExtra(t))},setGoogds(t){this.goods=t,this.goodsId=t.id},setPayWayData(t){var{priorUseExtra:e,instalmentExtra:i}=this,n=Object(a.a)({},t);return e&&(n.extra=Object(a.a)({},n.extra,e)),i&&(n.commonExtra=Object(a.a)({},n.commonExtra,i)),n},handlePayWayChange(t){this.updating||(this.updating=!0,setTimeout(()=>{this.updating=!1,"PRIOR_USE"===t&&this.updateCommit()},200),"installment"!==t&&this.notInstallment())},handleSkuSelected(t){this.selectedSku=t.selectedSkuComb||{},this.unselected&&this.updatePayWay({payWay:""})},handleSkuNumChange(t){this.selectedNum=t,this.onChangeNum()},onChangeNum(){this.installmentList.forEach(t=>{1!==t.period&&(t.priceStr="￥"+g()(String(t.price*this.selectedNum))+"/期")})},validatePayWays:t=>Promise.resolve(t),updatePayWays(t){if(this.skuScene=t.skuScene,this.price=v()(t,"priceBlock.price"),this.showInstallment){var{selectedSkuComb:e}=t,{list:i}=this.sku;if(this.skuUnselected=!e&&i&&i.length,this.installmentUpdate(),this.curPeriod){var a=this.isFreeInterest&&3===this.curPeriod?0:this.baseInstallmentRate;t.pluginsResult.installment={period:this.curPeriod,rate:a}}}return Promise.resolve(t)},updateCommit(){var t=this.canPriorUse?0:-1;this.priorUseExtra={IS_SELECTED_PRIOR_USE_PAY_WAY:"PRIOR_USE"===this.payWaysData.payWay&&this.canPriorUse?1:t}},onSelected(t){this.curPeriod===t.period?this.curPeriod=this.installmentRate=null:(this.curPeriod=t.period,this.installmentRate=this.baseInstallmentRate),this.installmentSet({installmentRate:this.installmentRate,selectedInstallmentPeriod:this.curPeriod})},selectType(t){var e;if(!this.updating){if(this.updating=!0,setTimeout(()=>{this.updating=!1},200),this.notInstallment(),"PRIOR_USE"===t){var{price:i={}}=this.priorUse||{},{min:a,max:n}=i;if(this.sumPrice>n[0])return Object(l.a)(n[1]);if(this.sumPrice<a[0])return Object(l.a)(a[1]);if(this.unselected)return Object(l.a)("请选择"+this.unselected)}t===this.payWaysData.payWay&&(t=""),this.updatePayWay({payWay:t}),this.updateCommit(),this.log({ei:"wsc_g_pay_channels_select_click",en:"商详购买方式先用后付/有赞分期选择",params:{channel:null==(e=this.payWaysData)?void 0:e.payWay}})}},resolveResponse(t){var e=[this.installmentList[0]],{instalmentPrices:i,isGrey:a,installmentRate:n}=t;Object.entries(i).forEach(t=>{var[i,a]=t;e.push({period:+i,price:a,periodStr:"分"+ +i+"期（含手续费）",priceStr:"￥"+g()(String(a*this.selectedNum))+"/期"})}),this.installmentList=e.sort((t,e)=>t.period-e.period),this.isGrey=a,this.baseInstallmentRate=this.installmentRate=n},installmentUpdate(){if(!this.isRequesting&&this.showInstallment){var t=this.price;if(!this.cache[t])return this.isRequesting=!0,Object(p.default)({path:"/wscshop/sku/installment-price.json",data:{goodsId:this.goodsId,kdtId:this.kdtId,price:this.price}}).then(e=>{this.cache[t]=JSON.stringify(e),this.resolveResponse(e),this.isRequesting=!1}).catch(()=>{this.isRequesting=!1});var e=JSON.parse(this.cache[t]);this.resolveResponse(e)}},notInstallment(){this.installmentSet({selectedInstallmentPeriod:void 0,installmentRate:void 0})},log(t){var{ei:e,en:i,params:n={}}=t;Object(d.a)().log({et:"custom",ei:e,en:i,params:Object(a.a)({goodsId:this.goodsId},n)})}}}].reduce((t,e)=>{return void 0===(i=t)&&(i={}),void 0===(n=e)&&(n={}),{state:Object(a.a)({},i.state,n.state),getters:Object(a.a)({},i.getters,n.getters),actions:Object(a.a)({},i.actions,n.actions)};var i,n},{});e.a=t=>Object(n.a)({state:()=>Object(a.a)({},y.state,r),getters:Object(a.a)({},y.getters,s),actions:Object(a.a)({},y.actions,o(t))})},ub5p:function(t,e,i){i.d(e,"a",function(){return p});var a=i("Fcif"),n=i("Shdd"),r={getters:{couponIntroOpt(){return{skuCouponIntroDetail:this.goodsActivity&&this.goodsActivity.virtualCoupon&&this.goodsActivity.virtualCoupon.spuExtraModel,showCouponIntro:this.goodsBaseInfo.isVirtualCoupon&&!(this.goodsSkuData.goods&&this.goodsSkuData.goods.list&&this.goodsSkuData.goods.list.length)&&this.goodsActivity&&this.goodsActivity.virtualCoupon&&this.goodsActivity.virtualCoupon.spuExtraModel}}}},s=i("NHEX"),o=i.n(s),c={state:{showVirtualTicketIntro:!0},getters:{ecardIntroOpt(){return{ecardRules:o()(this.goodsActivity,"virtualTicket.ecardRules",[]),ecardInstructions:o()(this.goodsActivity,"virtualTicket.ecardInstructions",[]),show:this.goodsBaseInfo.isVirtualTicket&&this.showVirtualTicketIntro}}},getActions:()=>({hideVirtualTicketIntro(){this.showVirtualTicketIntro=!1}})},u={goodsBaseInfo:{},goodsActivity:{},goodsSkuData:{},themeCSS:"",pageStyleCSS:"",goodsMetaInfo:{}},l=i("VmHG"),d=[r,c].reduce((t,e)=>Object(n.b)(t,e),{});function p(t){return Object(l.a)({state:()=>Object(a.a)({},u,d.state),getters:Object(a.a)({},d.getters),actions:Object(a.a)({},{},d.getActions(t))})}},"x/ZN":function(t,e,i){var a=i("US/N");e.a={getTimelinessInfo:t=>Object(a.default)({path:"/wscgoods/detail-api/logistics-timeliness-info.json",method:"GET",data:t}),inWhiteList:()=>Object(a.requestUseCdn)({path:"/wscgoods/detail-api/isInCPGray.json",data:{key:"estimated_arrival"}})}}}; 
 			}); 
		__wxRoute = 'packages/goods-main/@y-open/vt/dist/image-preview-swipe-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/@y-open/vt/dist/image-preview-swipe-item/index.js';	define("packages/goods-main/@y-open/vt/dist/image-preview-swipe-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("u37k",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{u37k:function(e,t,i){i.r(t);var o,a,s,m,r,c,h=i("Fcif"),l=i("kc0U"),n=i("OeYk"),v=i("AOj2"),g=i("McrV"),u=i("8Ggg"),d=Object(l.a)("image-preview-swipe-item"),b=Object(u.c)(),p={name:"image-preview-swipe-item",options:{virtualHost:!0},mixins:[Object(g.a)({relation:Object(n.b)("swipe")})],props:{customStyle:{type:Object,default:()=>({})},src:String,active:Boolean,rootWidth:Number,rootHeight:Number,minZoom:{type:[Number,String],default:1/3},maxZoom:{type:[Number,String],default:3},disableZoom:Boolean,showMenuByLongpress:Boolean},logicData:()=>({size:0,offset:0,vertical:!1,state:{scale:1,moveX:0,moveY:0,moving:!1,zooming:!1,imageRatio:0,displayWidth:0,displayHeight:0}}),computed:{classes(){var{vertical:e}=this;return{root:""+d("swipe-item"),image:""+d("image",{vertical:e})}},itemStyle(){var{size:e,vertical:t,customStyle:i}=this,o=Object(h.a)({},i);return e&&(o.visibility="visible",o[t?"height":"width"]=e+"px"),this.offset&&(o.transform="translate"+(t?"Y":"X")+"("+this.offset+"px)"),o},imageStyle(){var{state:e,size:t,rootWidth:i,rootHeight:o}=this,{scale:a,moveX:s,moveY:m,moving:r,zooming:c,imageRatio:h}=e,l={transitionDuration:c||r?"0s":".3s",width:(t||i||0)+"px",height:(h*t||o||0)+"px"};if(1!==a){var n=s/a,g=m/a;l.transform="scale("+a+", "+a+") translate("+n+"px, "+g+"px)"}return Object(v.k)(l)},maxMoveX(){var{state:e,rootWidth:t,rootHeight:i,vertical:o}=this;if(e.imageRatio){var a=o?i/e.imageRatio:t;return Math.max(0,(e.scale*a-t)/2)}return 0},maxMoveY(){var{state:e,rootWidth:t,rootHeight:i,vertical:o}=this;if(e.imageRatio){var a=o?i:t*e.imageRatio;return Math.max(0,(e.scale*a-i)/2)}return 0}},watch:{active(e){e||this.resetScale()}},mounted(){this.hasMounted=!0},methods:{setScale(e){var{state:t,minZoom:i,maxZoom:o}=this;t.scale=Object(u.b)(e,+i,+o),this.$emit("scale",{scale:t.scale})},toggleScale(){var{state:e}=this,t=e.scale>1?1:2;this.setScale(t),e.moveX=0,e.moveY=0},onTouchStart(e){var{touches:t}=e,{offsetX:i}=b,{state:r}=this;b.start(e),o=r.moveX,a=r.moveY,c=new Date,r.moving=1===t.length&&1!==r.scale,r.zooming=2===t.length&&!i,r.zooming&&(s=r.scale,m=Object(u.a)(e.touches))},onTouchMove(e){var{touches:t}=e,{state:i,disableZoom:r}=this;if(b.move(e),i.moving||i.zooming,i.moving){var{deltaX:c,deltaY:h}=b,{maxMoveX:l,maxMoveY:n}=this,v=c+o,g=h+a;i.moveX=Object(u.b)(v,-l,l),i.moveY=Object(u.b)(g,-n,n)}if(i.zooming&&2===t.length&&!r){var d=Object(u.a)(t),p=s*d/m;this.setScale(p)}},checkTap(){var{offsetX:e,offsetY:t}=b,i=new Date-c;e<10&&t<10&&i<250&&(r?(clearTimeout(r),r=null,this.disableZoom||this.toggleScale()):r=setTimeout(()=>{this.$emit("tapEnd"),r=null},250))},resetScale(){this.setScale(1),this.state.moveX=0,this.state.moveY=0},onTouchEnd(e){var{state:t}=this;if((t.moving||t.zooming)&&(!0,t.moving&&o===t.moveX&&a===t.moveY&&!1,!e.touches.length)){var{maxMoveX:i,maxMoveY:m}=this;t.zooming&&(t.moveX=Object(u.b)(t.moveX,-i,i),t.moveY=Object(u.b)(t.moveY,-m,m),t.zooming=!1),t.moving=!1,o=0,a=0,s=1,t.scale<1&&this.resetScale()}this.checkTap(),b.reset()},onLoad(e){var{width:t,height:i}=e.detail,{state:o}=this;o.imageRatio=i/t,this.$emit("onLoad",{width:t,height:i})},click(e){e&&e.stopPropagation&&e.stopPropagation(),this.$emit("click")}},ud:!0},f=i("9ZMt");t.default=f.default.component(p)}})); 
 			}); 	require("packages/goods-main/@y-open/vt/dist/image-preview-swipe-item/index.js");
 		__wxRoute = 'packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/GuaranteePop';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/GuaranteePop.js';	define("packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/GuaranteePop.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("aXv7",Object.assign({},require("~/v.js").modules,{aXv7:function(e,t,i){i.r(t);var s=i("US/N"),a=i("9ZMt"),o=[{key:"persional_customer_service",title:"专属客服",content:"点击订单详情页-放心购客服，快速解决售后问题。"},{key:"priority_claims",title:"先行赔付",content:"若发生商品为过期/三无商品、商品描述与实物不符、与商家发生运费争议等情况，消费者在15天内发起申请并提供有效凭证，可享受先行赔付",event:"showDeclare"}],r={props:{value:{type:Boolean,default:!1},kdtId:{type:[String,Number],required:!0},itemId:{type:Number},orderNo:{type:String},type:{type:String,required:!0},zIndex:{type:Number,default:100},lifeCycle:{type:Object,default:null},alias:{type:String},pageSource:{type:String,required:!1,default:"STANDARD"},featureKeys:{type:Array,required:!1,default:()=>[]},orderCreateTime:{type:Number,default:0},hasPaid:Boolean,tpKey:{type:String,required:!1,default:""},tpVersion:{type:Number,required:!1,default:1},uuid:String},data:()=>({showDetail:!1,showDeclare:!1,showEffective:!1,items:[],showPickup:!1,showDamageSubsidy:!1,showBeautyRights:!1,showEatRights:!1,loading:!1,fetched:!1,time:0,docs:{},logoAddYouzan:!1}),computed:{logo(){var e,t,i;return this.logoAddYouzan?"//b.yzcdn.cn/guarantee/youzan-fangxin-green.png":(null==(e=this.docs)||null==(t=e.icon)||null==(i=t.logo)?void 0:i.iconShortTextGreen)||"//b.yzcdn.cn/security/fangxin-green.svg"},bottomLogo(){var e,t,i;return this.logoAddYouzan?"//b.yzcdn.cn/guarantee/youzan-fangxin-copyright-pic.png":(null==(e=this.docs)||null==(t=e.icon)||null==(i=t.logo)?void 0:i.copyright)||"//b.yzcdn.cn/security/fangxin-copyright-pic.png"}},watch:{value(e){this.fetched||!0!==e||(this.loading=!0,("detail"===this.type?Object(s.default)({path:"/wscassets/api/security/guarantee/fetchDetailProps3",method:"POST",data:{alias:this.alias,pageSource:this.pageSource,featureKeys:this.featureKeys.map(e=>e.key),orderCreateTime:this.orderCreateTime,kdtId:this.kdtId,tpKey:this.tpKey,tpVersion:this.tpVersion,isFxg:!0}}):Object(s.default)({path:"/wscassets/api/security/guarantee/fetchOrderProps3",method:"POST",data:{orderNo:this.orderNo,kdtId:this.kdtId,orderCreateTime:this.orderCreateTime,featureKeys:this.featureKeys.map(e=>e.key),isFxg:!0}})).then(e=>{this.docs=e.docs;var t={priority_claims:"showDeclare",principal_cert_type:{url:"https://h5.youzan.com/wscassets/shopinfo?kdt_id="+((null==e?void 0:e.kdtId)||this.kdtId)+"&no_btn=1&no_footer=1"},quality_guarantee_satisfy:{url:"https://h5.youzan.com/wscassets/shopinfo?kdt_id="+((null==e?void 0:e.kdtId)||this.kdtId)+"&no_btn=1&no_footer=1"},free_pickup_return:"showPickup",damage_subsidy:"showDamageSubsidy",beauty_rights:"showBeautyRights",eat_rights:"showEatRights"};this.items=((null==e?void 0:e.securedFeatureList)||[]).map(e=>{var i,s;return{key:e.featureKey,title:e.featureDesc,content:e.featureContent,event:null!=(i=t[e.featureKey])&&i.url?"url":t[e.featureKey],url:null==(s=t[e.featureKey])?void 0:s.url}}),this.time=null==e?void 0:e.securedDurationTime,this.fetched=!0,this.loading=!1}).catch(()=>{this.items=o,this.fetched=!1,this.loading=!1}))}},created(){},methods:{onClose(){this.$emit("close")},onCloseDetail(){this.showDetail=!1},onCloseDeclare(){this.showDeclare=!1},onCloseEffective(){this.showEffective=!1},onClosePickup(){this.showPickup=!1},onCloseDamageSubsidy(){this.showDamageSubsidy=!1},onShowEffective(){this.showEffective=!0},onCloseBeautyRights(){this.showBeautyRights=!1},onCloseEatRights(){this.showEatRights=!1},clickItem(e){"url"===e.event?a.default.navigate({url:e.url,type:"navigateTo"}):this[e.event]=!0},goHelp(){a.default.navigate({url:"https://h5.youzan.com/v3/help/online/mars/index?from_biz=wsc&from_scene=youzandanbao",type:"navigateTo"})}},ud:!0};t.default=a.default.component(r)}})); 
 			}); 	require("packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/GuaranteePop.js");
 		__wxRoute = 'packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeBeautyRights';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeBeautyRights.js';	define("packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeBeautyRights.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Jv3+",Object.assign({},require("~/v.js").modules,{"Jv3+":function(e,t,c){c.r(t);var n={props:{value:{type:Boolean,default:!1},zIndex:{type:Number,default:100},content:{type:Object,default:()=>({title:"过敏无忧",content:{shortDesc:"确认收货15天内，消费者使用含“过敏无忧”服务标识的商品后出现过敏情况，可获得相应赔付",support:[{icon:"https://b.yzcdn.cn/public_files/fc24261cba622d8e495bfd80b9c1437a.png",name:"申请售后",desc:"出现过敏情况， 联系放心购客服申请售后"},{icon:"https://b.yzcdn.cn/public_files/df10f4ad77499e63d89525f0cdc262cf.png",name:"提供凭证",desc:"提供过敏部位照片、诊断证明等相关凭证"},{icon:"https://b.yzcdn.cn/public_files/b98e2d6556590eb081adfa3a04675321.png",name:"收到赔付",desc:"客服核实凭证无误后，消费者收到相应赔付"}],noticeList:["过敏部位照片+手持涉及事故的商品照片，需清晰 展示商品拆包情况和使用剩余量；","二级或二级以上医院出具的病历或诊断证明，需 包含身份信息、日期、诊断结果；","所有凭证需提供原图且保证内容真实、未经涂改 和增删，否则视为无效凭证不予赔付；","买家蓄意利用此服务牟利的，一经发现，有赞有权取消买家享受此服务的资格。"]}})},icon:{type:Object,require:!0,default:()=>{}}},data:()=>({contentFormat:{}}),computed:{logo(){var e,t;return null==(e=this.icon)||null==(t=e.white)?void 0:t.beauty_rights}},methods:{onClose(){this.$emit("close")}},ud:!0},d=c("9ZMt");t.default=d.default.component(n)}})); 
 			}); 	require("packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeBeautyRights.js");
 		__wxRoute = 'packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDamageSubsidy';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDamageSubsidy.js';	define("packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDamageSubsidy.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("93uY",Object.assign({},require("~/v.js").modules,{"93uY":function(e,t,o){o.r(t);var r=o("YehF"),u=getApp(),n={props:{value:{type:Boolean,default:!1},zIndex:{type:Number,default:100},content:{type:Object,default:()=>({title:"坏损无忧",content:{shortDesc:"签收后24小时内发现商品破损、污渍、生鲜类变质/坏果等情况，可申请放心购赔付（仅限快递配送、同城第三方配送订单）",shortDescRetail:"签收后24小时内发现商品破损、污渍、生鲜类变质/坏果等情况，可申请放心购赔付（仅限同城第三方配送订单）",desc:{text:["申请放心购赔付须提供商品特写照片、配送信息等凭证，所有凭证需保证内容真实、未经涂改和增删，否则视为无效凭证不予赔付。"],strong:[1]},grayDesc:"",support:[]}})},icon:{type:Object,require:!0,default:()=>{}}},data:()=>({contentFormat:{}}),computed:{logo(){var e,t;return null==(e=this.icon)||null==(t=e.white)?void 0:t.damage_subsidy},isRetailShop(){var e;return e=u.getShopInfoSync()||{},Object(r.e)(e||{})}},methods:{onClose(){this.$emit("close")}},ud:!0},s=o("9ZMt");t.default=s.default.component(n)}})); 
 			}); 	require("packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDamageSubsidy.js");
 		__wxRoute = 'packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDeclare';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDeclare.js';	define("packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDeclare.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("wU7z",Object.assign({},require("~/v.js").modules,{wU7z:function(t,e,s){s.r(e);var a=s("Fcif"),i={props:{value:{type:Boolean,default:!1},zIndex:{type:Number,default:100},content:Object},computed:{data(){if(this.content)return{title:this.content.title,content:this.content.content.map(t=>Object(a.a)({},t,{text:t.text.map((e,s)=>({content:e,isSpanTag:this.isSpanTag(t.tagSpan,s),isBold:this.isBold(t.strong,s),isImageTag:this.isImageTag(t.tagImg,s),style:this.spanStyle(t.style,s),isCategory:this.isCategory(t.category,s)}))}))}}},methods:{onClose(){this.$emit("close")},isSpanTag:(t,e)=>t&&t.includes(e),isImageTag:(t,e)=>t&&t.includes(e),isCategory:(t,e)=>t&&t.includes(e),isBold:(t,e)=>t&&t.includes(e),spanStyle:(t,e)=>t&&t[e]||""},ud:!0},n=s("9ZMt");e.default=n.default.component(i)}})); 
 			}); 	require("packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDeclare.js");
 		__wxRoute = 'packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEatRights';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEatRights.js';	define("packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEatRights.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("1Pt8",Object.assign({},require("~/v.js").modules,{"1Pt8":function(e,t,c){c.r(t);var n={props:{value:{type:Boolean,default:!1},zIndex:{type:Number,default:100},content:{type:Object,default:()=>({title:"放心吃",content:{shortDesc:"食品含异物、食用后不适引起就医，可提供凭证申请放心购赔付，最高可获与商品实付金额等额的赔付（上限500元）",support:[{icon:"//b.yzcdn.cn/public_files/fc24261cba622d8e495bfd80b9c1437a.png",name:"申请售后",desc:"出现食用后不适情况，申请放心购售后"},{icon:"//b.yzcdn.cn/public_files/df10f4ad77499e63d89525f0cdc262cf.png",name:"提供凭证",desc:"提供涉事商品照片、诊断证明等相关凭证"},{icon:"//b.yzcdn.cn/public_files/b98e2d6556590eb081adfa3a04675321.png",name:"收到赔付",desc:"客服核实凭证无误后，消费者收到相应赔付"}],noticeList:["含有异物：涉事食品照片，需清晰展示夹杂异物情况；同城配送、自提订单需在签收后24小时内申请赔付，物流发货订单需在确认收货后15天维权期内申请赔付；","食用后不适或中毒：提供二级或二级以上医院出具的病历或诊断证明，需包含身份信息、日期、诊断结果（ 需明确说明是由食源性导致的疾病）、医院出具的费用清单或发票；需在订单签收后72小时内就医，15 天维权期内申请赔付；","所有凭证需提供原图且保证内容真实、未经涂改和增删，否则视为无效凭证不予赔付；","买家蓄意利用此服务牟利的，一经发现，有赞有权取消买家享受此服务的资格。"]}})},icon:{type:Object,require:!0,default:()=>{}}},data:()=>({contentFormat:{}}),computed:{logo(){var e,t;return null==(e=this.icon)||null==(t=e.white)?void 0:t.eat_rights}},methods:{onClose(){this.$emit("close")}},ud:!0},d=c("9ZMt");t.default=d.default.component(n)}})); 
 			}); 	require("packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEatRights.js");
 		__wxRoute = 'packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEffective';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEffective.js';	define("packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEffective.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("nJ35",Object.assign({},require("~/v.js").modules,{nJ35:function(e,t,f){f.r(t);var i=f("Fcif"),c=f("9ZMt"),n={props:{value:{type:Boolean,default:!1},zIndex:{type:Number,default:100},content:{type:Object,default:()=>({title:"生效情况",content:[{subTitle:"",desc:["自2020年5月22日18:00点起，有赞担保适用范围调整如下:"],content:[]},{subTitle:"适⽤商品类型",desc:[{text:"部分商品类目暂不支持，详情 {{link}}",link:[{key:"link",text:"查看",href:"https://help.youzan.com/displaylist/detail_4_4-2-47117"}]},"参考商品类型时，无需参考商品的配送方式。"],content:[{text:"实物商品",subText:"物流发货",effective:!0},{text:"虚拟商品",subText:"无需物流",effective:!1},{text:"电子卡券",subText:"无需物流",effective:!1},{text:"酒店商品",subText:"无需物流",effective:!0},{text:"蛋糕烘焙",subText:"同城送/自提",effective:!1},{text:"虚付费优惠券",subText:"无需物流",effective:!1}]},{subTitle:"适⽤订单类型",desc:["其中分销买家订单是否适⽤有赞担保，由供货商是否加⼊有赞担保决定。 自2020年6月18日10时起，有赞担保重新支持海淘订单。"],content:[{text:"普通订单",effective:!0},{text:"代付订单",effective:!0},{text:"送礼订单",effective:!0},{text:"心愿订单",effective:!0},{text:"分销供货订单",effective:!1},{text:"扫码收款订单",effective:!1},{text:"酒店订单",effective:!0},{text:"拼团/抽奖/多人订单",effective:!0},{text:"知识付费订单",effective:!1},{text:"储值卡/礼品卡订单",effective:!1},{text:"分销付费订单",effective:!0},{text:"订金预售订单",effective:!0},{text:"海淘订单",effective:!0},{text:"积分兑换订单",effective:!0},{text:"社区团购订单",effective:!0},{text:"周期购订单",effective:!1}]},{subTitle:"适⽤支付方式",desc:[],content:[{text:"微信支付",effective:!0},{text:"微信支付",subText:"货款直接给商家",effective:!1},{text:"支付宝支付",effective:!0},{text:"银行卡支付",effective:!0},{text:"货到付款",effective:!1},{text:"分期支付",effective:!0},{text:"找人代付",effective:!0},{text:"现金",effective:!1},{text:"标记资金",effective:!1},{text:"POS机",effective:!1},{text:"有赞零钱",effective:!0},{text:"组合支付",effective:!1}]}]})}},data:()=>({contentFormat:{}}),watch:{content(e){e&&this.descParsing()}},methods:{descParsing(){var e,t;this.contentFormat={title:(null==(e=this.content)?void 0:e.title)||"",content:null==(t=this.content)?void 0:t.content.map(e=>Object(i.a)({},e,{desc:e.desc.map(e=>{if("object"==typeof e){var t=(null==e?void 0:e.text)||"",f=null==e?void 0:e.text.match(/\{\{(.*?)\}\}/g),i=[];return f.forEach(f=>{var c=f.match(/\{\{(.*?)\}\}/)[1],n=null==e?void 0:e.link.find(e=>e.key===c);n&&((i=t.split(f).map(e=>({text:e}))).splice(1,0,{text:null==n?void 0:n.text,url:null==n?void 0:n.href}),i=i.filter(e=>!!e.text))}),i}return[{text:e}]})}))}},onClick(e){c.default.navigate({url:e,type:"navigateTo"})},onClose(){this.$emit("close")}},ud:!0};t.default=c.default.component(n)}})); 
 			}); 	require("packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEffective.js");
 		__wxRoute = 'packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeItem';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeItem.js';	define("packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeItem.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("xif1",Object.assign({},require("~/v.js").modules,{xif1:function(t,e,n){n.r(e);var i={props:{content:{type:Object,default:()=>{}},docs:{type:Object,required:!0,default:()=>{}}},computed:{icon(){var t,e;return(null==(t=this.docs)||null==(e=t.icon)?void 0:e.light[this.content.key])||"https://img01.yzcdn.cn/upload_files/2020/03/23/FsC5ZmJqm2yUIcKfgM9ChlX58Fu-.png"}},methods:{onClick(){this.content.event&&this.$emit("onClick",this.content)}},ud:!0},c=n("9ZMt");e.default=c.default.component(i)}})); 
 			}); 	require("packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeItem.js");
 		__wxRoute = 'packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteePickup';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteePickup.js';	define("packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteePickup.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("w5rX",Object.assign({},require("~/v.js").modules,{w5rX:function(e,t,c){c.r(t);var n={props:{value:{type:Boolean,default:!1},zIndex:{type:Number,default:100},content:{type:Object,default:()=>({title:"免费上门取退",content:{shortDesc:"快递免费上门，取退后优先退款到账",desc:"有赞担保为买家提供的售后升级服务，包含上门取件、退货包运费、优先退款3项售后服务。",grayDesc:"服务履约受买家的地域、信誉等因素影响，请以实际执行为准。1个订单可享受1次免费上门取退服务。",support:[{icon:"https://b.yzcdn.cn/public_files/d7e93cb3bf6303f57265b4c95f699fe7.png",name:"上门取件",desc:"快递员免费上门取件，运费一口价，低于全网均价。"},{icon:"https://b.yzcdn.cn/public_files/8cc716c2315d99866eefd3b219649d63.png",name:"退货包运费",desc:"退换货成功后可补贴运费，若选择上门取件，也可直抵运费。"},{icon:"https://b.yzcdn.cn/public_files/47dc1c2288c5c9929c5bffa2396f4b47.png",name:"优先退款",desc:"上门取件揽收完成后，退款原路退回。"}]}})},icon:{type:Object,require:!0,default:()=>{}}},data:()=>({contentFormat:{}}),computed:{logo(){var e,t;return null==(e=this.icon)||null==(t=e.white)?void 0:t.free_pickup_return}},methods:{onClose(){this.$emit("close")}},ud:!0},r=c("9ZMt");t.default=r.default.component(n)}})); 
 			}); 	require("packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteePickup.js");
 		__wxRoute = 'packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/Main.js';	define("packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("cDqh",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{cDqh:function(e,t,a){a.r(t);var s=a("Fcif"),i=a("VmHG"),r=a("YeA1"),n=a("pvGL"),h={name:"Payways",data(){return this.store=Object(n.a)(this.ctx),Object(i.c)(this,["payChannels","payWaysData","kdtId","sku","supportSkuDirectOrder","showCouponTips"]),Object(s.a)({},Object(i.d)(this,["supportSkuDirectOrder","priorUse","showInstallment","payWaysData","canPriorUse","installment","installmentList","isGrey","skuUnselected"]))},watch:{"payWaysData.payWay":function(e){this.handlePayWayChange(e)},canPriorUse(){this.updateCommit()}},created(){Object(i.b)(this,["handlePayWayChange","updateCommit","selectType","onSelected"]),this.init()},methods:{init(){Object(r.b)(this,{payChannels:this.store.setPriorUseExtra,goods:this.store.setGoogds}),Object(r.d)(this,{"cashier:change":this.store.handleCachierChange,"sku:num-change":this.store.handleSkuNumChange,"sku:selected":this.store.handleSkuSelected}),Object(r.e)(this,{setPayWayData:this.store.setPayWayData,"installment:update":this.store.updatePayWays,"installment:validate":this.store.validatePayWays})}}},c=a("9ZMt");t.default=c.default.component(h)}})); 
 			}); 	require("packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/Main.js");
 		__wxRoute = 'packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/SubmitNotice';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/SubmitNotice.js';	define("packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/SubmitNotice.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("aJvw",Object.assign({},require("~/v.js").modules,{aJvw:function(a,e,t){t.r(e);var s=t("YeA1"),r={name:"SubmitNotice",data:()=>({payWaysData:{}}),logicData:()=>({supportSkuDirectOrder:!1,showCouponTips:!1,payChannels:[]}),computed:{showPriorUseTips(){return!this.supportSkuDirectOrder&&!this.showCouponTips&&"PRIOR_USE"===this.payWaysData.payWay},priorUse(){return this.payChannels&&this.payChannels.find(a=>"PRIOR_USE"===a.payChannel)}},created(){Object(s.b)(this,["payWaysData","supportSkuDirectOrder","showCouponTips","payChannels"])},methods:{handlePriorUseTipsClick(){this.ctx.event.emit("sku:hide"),this.ctx.event.emit("payWaysData:update",{show:!0})}},ud:!0},i=t("9ZMt");e.default=i.default.component(r)}})); 
 			}); 	require("packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/SubmitNotice.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-assets-prior-use-block-local/rt/Widget';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-assets-prior-use-block-local/rt/Widget.js';	define("packages/goods-main/rt/ext-tee-assets-prior-use-block-local/rt/Widget.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("FXDF",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{FXDF:function(e,a,t){t.r(a);var s=t("Fcif"),i=t("YeA1"),n=t("ONqW"),r=t("9ZMt"),d=t("TTtO"),h={data:()=>({env:{},abTraceId:"",goods:{},goodsPriceInfo:{},shopConfig:{},payWays:{},goodsBaseInfo:{},payWaysData:{},payChannels:[],umpActivity:{},goodsActivity:{},kdtId:0,buyerId:0,supportSkuDirectOrder:!1,themeVars:"",isSyncOrder:!1}),computed:{recommend(){return this.payChannels.find(e=>e.recommend)},isPriorData(){return this.recommend&&"PRIOR_USE"===this.recommend.payChannel&&!this.isSyncOrder}},watch:{recommend(){this.log({ei:"wsc_g_pay_channels_recommend_view",en:"商详页加载支付方式推荐位"})}},created(){Object(i.b)(this,["env","goods","goodsPriceInfo","shopConfig","payWays","goodsBaseInfo","umpActivity","goodsActivity","kdtId","buyerId","supportSkuDirectOrder","themeVars"]),Object(i.d)(this,{goodsSetupReady:()=>{this.initPayChannels()},"payWaysData:update":e=>{this.payWaysData=Object(s.a)({},this.payWaysData,e),this.ctx.data.payWaysData=this.payWaysData}}),this.checkNeedSyncOrderScene()},methods:{initPayChannels(){var{kdtId:e}=this,{goodsPriceInfo:{minPrice:a},payWays:{isInstallment:t=0},goodsActivity:{presale:s}}=this,i=this.buyerId,{id:n,isFastBuy:h=0,isVirtual:c=!1}=this.goodsBaseInfo||{},y=r.default.getEnv();Object(d.a)({isInstalment:"weapp"===y?0:+t,sourceFrom:"ITEM_DETAIL",bizCode:"E_TRANS",deviceType:"web"===y?"WX_H5":"WX_MINI_APP",totalPrice:a,kdtId:e,userId:i,itemList:JSON.stringify([{itemId:n||this.goods.id,itemActivities:[...Object.keys(this.umpActivity).filter(e=>this.umpActivity[e]&&"pageType"!==e)],preSale:String(!!s),virtual:String(c),count:1}]),extInfo:JSON.stringify({fastBuy:String(!!h),defaultResult:String(!!this.payChannels.find(e=>"PRIOR_USE"===e.payChannel))})}).then(e=>{var{channels:a}=e;if(this.isSyncOrder)return this.ctx.data.payChannels=[],void(this.payChannels=[]);this.ctx.data.payChannels=a,this.payChannels=a})},checkNeedSyncOrderScene(){this.ctx.env.getQueryAsync().then(e=>{this.ctx.lambdas.checkIsNeedSyncOrderScene&&this.ctx.lambdas.checkIsNeedSyncOrderScene(e).then(e=>{this.isSyncOrder=e,this.isSyncOrder&&(this.ctx.data.payChannels=[],this.payChannels=[])})})},closePopUp(){this.payWaysDataUpdate({show:!1})},payWaysDataUpdate(e){this.payWaysData=Object(s.a)({},this.payWaysData,e),this.ctx.data.payWaysData=this.payWaysData},updatePopUp(){this.log({ei:"wsc_g_pay_channels_recommend_click",en:"商详页点击支付方式推荐位"}),this.isPriorData?this.payWaysDataUpdate({show:!0}):(this.ctx.event.emit("showNearSku"),this.updatePreferredPayChannel("INSTALMENT"),this.payWaysDataUpdate({payWay:"installment"}))},toUse(){this.updatePreferredPayChannel("PRIOR_USE"),this.payWaysDataUpdate({show:!1,payWay:"PRIOR_USE"}),this.ctx.event.emit("showNearSku"),this.log({ei:"wsc_g_prior_use_touse_click",en:"商详页面先用后付面板点击去使用"})},updatePreferredPayChannel(e){this.supportSkuDirectOrder&&(this.ctx.data.preferredPayChannel=e)},log(e){var{ei:a,en:t}=e,{payChannels:s=[]}=this;Object(n.a)().log({et:"custom",ei:a,en:t,params:{goodsId:this.goods.id,abTraceId:this.abTraceId,channels:s.map(e=>e.payChannel).join(","),recommend_channel:s[0].payChannel,page_scene:"ranta"}})}},ud:!0};a.default=r.default.component(h)}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-assets-prior-use-block-local/rt/Widget.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/rt/Main.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("NHCP",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{NHCP:function(e,t,s){s.r(t);var r=s("Fcif"),o=s("jzOx"),c=s("YeA1"),i=s("VmHG"),a={data(){return this.store=Object(o.a)(this.ctx),Object(i.c)(this,["goodsActivity","goodsPriceInfo","currentActivity","goodsBaseInfo","shopBaseInfo","theme","umpActivity","env"]),Object(r.a)({},Object(i.d)(this,["presaleProgressOpt","actDetailOpt","newProductLaunchOpt"]))},created(){Object(c.e)(this,{showDepositPresalInfo:e=>{this.$refs.presaleProgressBlock.setShowDepositPresalInfo(e)}})}},u=s("9ZMt");t.default=u.default.component(a)}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/rt/Main.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/DetailPop';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/DetailPop.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/DetailPop.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("RXI3",Object.assign({},require("~/v.js").modules,{RXI3:function(e,t,i){i.r(t);var r={name:"activity-detial-pop",props:{show:{type:Boolean,default:!1},title:{type:String,default:""},customStyle:{type:String,value:""}},methods:{hidePopUp(){this.$emit("close")}},ud:!0},o=i("9ZMt");t.default=o.default.component(r)}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/DetailPop.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingList';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingList.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingList.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("8VrL",Object.assign({},require("~/v.js").modules,{"8VrL":function(t,i,o){o.r(i);var n=o("B9LC"),r=o("YeA1"),e={name:"GrouponGoingList",props:{grouponActivity:Object,activityInfo:Object,kdtId:Number},data:()=>({timeList:[]}),computed:{showGoingList(){var{ongoingGroup:t=[]}=this.grouponActivity||{};return t.length>0},grouponGoingList(){var{ongoingGroup:t=[]}=this.grouponActivity||{};return t.forEach((t,i)=>{t.formatRemainTime=this.timeList[i]}),t}},created(){var t=(this.grouponGoingList||[]).map(t=>t.remainTime);this.runCountDown(t)},destroyed(){this.countDown&&this.countDown.stop&&this.countDown.stop()},methods:{runCountDown(t){this.countDown=new n.a(t,{onChange:t=>{this.timeList=t.map(t=>{var{day:i,hour:o,minute:n,second:r}=t;return(i>0?i+"天":"")+String(o).padStart(2,0)+":"+String(n).padStart(2,0)+":"+String(r).padStart(2,0)})}})},goGrouponGoingPath(){var{activityId:t,activityType:i}=this.grouponActivity;Object(r.a)().dmc.navigate("GrouponGoing",{kdtId:this.kdtId,activityId:t,activityType:i})}},ud:!0},a=o("9ZMt");i.default=a.default.component(e)}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingList.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingListItem';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingListItem.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingListItem.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("cEbv",Object.assign({},require("~/v.js").modules,{cEbv:function(t,i,e){e.r(i);var r=e("YeA1"),a={name:"GrouponGoingListItem",props:{alias:String,kdtId:Number,title:String,gapNum:Number,thumbUrl:String,countDown:String,activityInfo:Object},computed:{},methods:{goJoinUrl(){var{activityType:t}=this.activityInfo,i={alias:this.alias,kdt_id:this.kdtId};t&&(i.type=t),Object(r.a)().dmc.navigate("GrouponDetail",i)}},ud:!0},n=e("9ZMt");i.default=n.default.component(a)}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingListItem.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGuide';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGuide.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGuide.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("3GAd",Object.assign({},require("~/v.js").modules,{"3GAd":function(t,e,r){r.r(e);var u=[{title:"什么是多人拼团？",text:"多人拼团（以下简称：拼团）是指由多人一起拼单购买的团购活动，通过拼团买家可以享受比一般网购更低的折扣。"},{title:"怎样算拼团成功？",text:"在拼团有效期内找到满足人数的好友参加拼团，即可算拼团成功。"},{title:"拼团失败，怎样退款？",text:"若拼团有效期内没有凑齐人数，即算作拼团失败。系统会自动将所支付的货款原路退回，具体到账时间以各银行为准。"}],i={name:"GrouponGuide",props:{grouponActivity:Object},computed:{rules(){var{subType:t,groupType:e}=this.grouponActivity;return"ladderGroupOn"===t&&(u[0]={title:"什么是阶梯拼团",text:"阶梯拼团（以下简称：拼团）是指团长在发起拼团时，选择指定的参团人数，邀请对应数量好友一起拼单购买的团购活动，参团人数越多，价格折扣越低。"}),+e&&u.push({title:"怎样算作新用户？",text:"用户未在店铺内有进行中的订单或已成交的订单则视为新用户。"}),u}},ud:!0},o=r("9ZMt");e.default=o.default.component(i)}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGuide.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponIntroBar';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponIntroBar.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponIntroBar.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("PG3K",Object.assign({},require("~/v.js").modules,{PG3K:function(t,r,o){o.r(r);var e=o("YeA1"),i={name:"groupon-intro-bar",props:{grouponActivity:Object,title:String,intro:String,kdtId:Number},computed:{grouponIntroQuery(){var t=this.grouponActivity||{};return{kdt_id:this.kdtId,groupType:t.groupType}}},methods:{gotoPage(){Object(e.a)().dmc.navigate("GrouponGuide",this.grouponIntroQuery)},onClick(){this.$emit("click")}},ud:!0},u=o("9ZMt");r.default=u.default.component(i)}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponIntroBar.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/index.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("qDq6",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{qDq6:function(t,i,r){r.r(i);var o=r("X9+V"),e=r("+66q"),u={name:"groupon-intro",props:{grouponActivity:Object,kdtId:Number,goodsPriceInfo:Object},data:()=>({showActivityPop:!1,activityRules:{}}),computed:{ruleTitle(){return this.activityRules.ruleTitle||"玩法详情"},showGoingList(){return 0!==this.goodsPriceInfo.stockNum},activityInfo(){var t;return(null==(t=this.grouponActivity)?void 0:t.activityInfo)||{}},grouponActivityIntro(){var t=this.grouponActivity||{},i="支付开团邀请"+(t.joinNum-1)+"人参团，人数不足自动退款。";if(1===t.groupType&&(i="支付开团邀请"+(t.joinNum-1)+"名新用户参团，人数不足自动退款。"),this.isLadderGroupOn){var{ladderList:r={}}=t,e=Object.values(r)[0].reduce((t,i)=>(t.push(i.scale+"人团￥"+Object(o.a)(i.skuPrice)+"起"),t),[]);e.push("先选择参团人数，支付后开团邀请好友参团，人数不足自动退款。"),i=e.join("，")}return i},isLadderGroupOn(){var t;return(null==(t=this.grouponActivity)?void 0:t.subType)===e.k.LADDER_GROUP_ON},groupOnActivityTitle(){var{groupType:t}=this.grouponActivity||{};return this.isLadderGroupOn?"拼团玩法-阶梯拼团":1===t?"拼团玩法-老带新拼团":"拼团玩法"}},methods:{showPopUp(){this.showActivityPop=!0},hidePopUp(){this.showActivityPop=!1}},ud:!0},s=r("9ZMt");i.default=s.default.component(u)}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/index.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/other/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/other/index.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/other/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("aJur",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,{aJur:function(t,e,i){i.r(e);var s=i("Fcif"),o=i("Arjo"),r={name:"other-intro",props:{activity:Object,activityInfo:Object,kdtId:String,shopName:String,shopPhone:String,goodsTitle:String},data:()=>({showActivityPop:!1}),computed:{showRules(){var{type:t}=this.activity;return o.a.indexOf(t)>-1},activityRules(){var{activity:t,showRules:e=!1,shopName:i,shopPhone:r,goodsTitle:a}=this,{type:h}=t;return e?o.b[h](Object(s.a)({},t,{shopName:i,shopPhone:r,goodsTitle:a})):{}},hasRules(){var{rules:t=[]}=this.activityRules;return t.length>0},ruleTitle(){return this.activityRules.ruleTitle||"玩法详情"}},methods:{showPopUp(){this.showActivityPop=!0},hidePopUp(){this.showActivityPop=!1}},ud:!0},a=i("9ZMt");e.default=a.default.component(r)}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/other/index.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/TuanPop';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/TuanPop.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/TuanPop.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("1vYC",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"1vYC":function(t,e,i){i.r(e);var a=i("Fcif"),r=i("X9+V"),u={name:"TuanPop",props:{activity:{type:Object,default:()=>({})}},computed:{tuanIntroRules(){return(this.activity.allRules||[]).filter(t=>t.min>0).map(t=>((t=Object(a.a)({},t)).value=Object(r.a)(t.value),t))},tuanIntroRulesDetail(){var{activity:t}=this;return 1===t.isCash?["1、通过【微信支付】付款，返现金额将通过 【微信退款】发放，请注意查收；","2、通过【银行卡】付款，返现金额将在3天内，原路发放至银行卡账户；","3、最高返现金额不超过你的现金支付金额；"]:2===t.isCash?["1、订单支付完成"+(0!==t.limitedDays&&t.limitedDays?t.limitedDays+"天":"")+"后，且未发起退款才会收到返现金额；","2、返现金额将发放至储值卡余额，请前往个人中心查看"]:void 0}},ud:!0},s=i("9ZMt");e.default=s.default.component(u)}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/TuanPop.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/index.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("jC0d",Object.assign({},require("~/v.js").modules,{jC0d:function(t,i,e){e.r(i);var s={name:"tuan-detail",props:{activity:{type:Object,default:()=>({})},theme:{type:Object,default:()=>({})}},data:()=>({showActivityPop:!1}),computed:{num(){var t,{activity:i={}}=this;return(null==(t=i.allRules)?void 0:t.length)||0},active(){var t=this.activity.soldCount||0,{allRules:i=[]}=this.activity,e=i.find((i,e)=>(i.index=e,i.min>t));return(e?(null==e?void 0:e.index)||1:i.length)-1},soldCount(){var{soldCount:t=0}=this.activity;return"已售"+t+"件"},showRules(){var{allRules:t=[]}=this.activity,i=this.active,e=[...t];t[this.num-1].last=!0,this.active?(t[i].active=!0,e=e.splice(i-this.num)):e.splice(0,1);var s=e.length;return 4===s&&e.splice(2,1),5===s&&e.splice(2,2),e},tuanIntroBarTitle(){var{activity:t}=this;return 1===t.isCash?"团购返现说明":2===t.isCash?"返储值金说明":void 0}},methods:{showPopUp(){this.showActivityPop=!0},hidePopUp(){this.showActivityPop=!1}},ud:!0},a=e("9ZMt");i.default=a.default.component(s)}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/index.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/index.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("I/I3",Object.assign({},require("~/v.js").modules,{"I/I3":function(t,e,i){i.r(e);var r={name:"ActivityDetailBlock",props:{opt:{type:Object,default:()=>({})}},data:()=>({groupOnShow:!1,tuanShow:!1}),watch:{"opt.currentActivity":{handler(t){null!=t&&t.type&&this.setActivityType(t.type)},immediate:!0}},methods:{setActivityType(t){var e;this.groupOnShow=!1,this.tuanShow=!1,("tuan"!==t||null!=(e=this.opt.currentActivity)&&e.isCash)&&(this[t+"Show"]=!0)}},ud:!0},a=i("9ZMt");e.default=a.default.component(r)}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/index.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/widgets/presale-progress/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/widgets/presale-progress/rt/index.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/widgets/presale-progress/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("5scK",Object.assign({},require("~/v.js").modules,{"5scK":function(e,s,r){r.r(s);var t=r("q29p"),o=r.n(t),a={props:{opt:{type:Object,default:()=>({})}},data:()=>({showPresaleProgress:!0}),computed:{showProgress(){return this.opt.show&&this.showPresaleProgress},progressPoint(){var e=this.opt.progressText.length-1;return this.opt.progressText.slice(0,e)},depositPaymentTime(){var{balanceDueStart:e,balanceDueEnd:s,balanceDueDayStart:r,balanceDueDayEnd:t,preSalePeriod:a}=this.opt.presale||{},n="";return n="支付尾款: "+o()(e,"YYYY.MM.DD HH:mm:ss")+" - "+o()(s,"YYYY.MM.DD HH:mm:ss"),1===a&&(n="支付尾款: 定金支付"+r+"天后开始支付，"+t+"天内完成支付"),n}},methods:{setShowDepositPresalInfo(e){this.showPresaleProgress=!!e}},ud:!0},n=r("9ZMt");s.default=n.default.component(a)}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/widgets/presale-progress/rt/index.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowCell';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowCell.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowCell.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("/dBf",Object.assign({},require("~/v.js").modules,{"/dBf":function(t,e,r){r.r(e);var s=r("YeA1"),u={name:"show-cell",props:{count:Number,alias:String,kdtId:Number},computed:{cellTitle(){return"买家秀"+(this.count>0?" ("+this.count+")":"")}},methods:{jumpPage(){Object(s.a)().dmc.navigate("BuyersShowList",{alias:this.alias,kdtId:this.kdtId})}},ud:!0},a=r("9ZMt");e.default=a.default.component(u)}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowCell.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowDetail';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowDetail.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowDetail.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("iUdY",Object.assign({},require("~/v.js").modules,{iUdY:function(t,s,e){e.r(s);var a=e("KEq0"),i=e.n(a),r=e("YeA1"),d={name:"ShowDetail",props:{showList:Array,alias:String,kdtId:Number},computed:{formatedImages(){return this.showList.map(t=>i()(t.picturesList[0],"small"))}},methods:{showDetail(){Object(r.a)().dmc.navigate("BuyersShowList",{alias:this.alias,kdtId:this.kdtId})}},ud:!0},o=e("9ZMt");s.default=o.default.component(d)}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowDetail.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/rt/Widget';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/rt/Widget.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/rt/Widget.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ZSDX",Object.assign({},require("~/v.js").modules,{ZSDX:function(t,e,s){s.r(e);var o=s("US/N"),h=s("YeA1"),i={name:"BuyerShowBlock",data:()=>({buyerShowList:[],count:0,kdtId:0,alias:"",shopConfig:{},pageStyleCSS:""}),computed:{showBuyerShows(){return!!this.shopConfig.showBuyerShows}},watch:{showBuyerShows(t){t&&this.getBuyerShows(this.alias)}},created(){Object(h.b)(this,["alias","kdtId","shopConfig","pageStyleCSS"],this)},methods:{getBuyerShows(t){Object(o.default)({path:"/wscgoods/buyer-show-info.json",data:{alias:t},options:{useCdn:!0},withCredentials:!0}).then(t=>{this.buyerShowList=t.list,this.count=t.count})}},ud:!0},a=s("9ZMt");e.default=a.default.component(i)}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/rt/Widget.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/rt/Widget';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/rt/Widget.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/rt/Widget.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("RSfW",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{RSfW:function(e,t,r){r.r(t);var a=r("YeA1"),s=r("jQ93"),c=r("MQ8E"),u={data:()=>({curList:[],selectedSkuValues:null,capLayoutOpt:{type:"swipe",itemMargin:8,canUseScrollView:!1}}),computed:{subGoodsListTitle(){return this.selectedSkuValues?this.selectedSkuValues.map(e=>e.name).join(",")+"已包含:":""},showCombineGoods(){return this.curList.length>0}},created(){Object(a.b)(this,["curList","selectedSkuValues"]),Object(a.d)(this,{"sku:selected":e=>{var{selectedSkuComb:t,selectedSkuValues:r,skuObject:a}=e,{goodsCombineInfo:s={},skuData:c={}}=this.ctx.data,{comboGroupModels:u=[],isCombo:o=!1}=s;if(!o)return this.ctx.data.curList=[],void(this.ctx.data.showPlaceholder=!1);var i,{tree:l=[]}=a||c;if(i=l.length>0,r)this.ctx.data.selectedSkuValues=r;else{var{sku:n="[{}]"}=t||{},{v:d}=JSON.parse(n)[0]||{};this.ctx.data.selectedSkuValues=d&&[{name:d}]}if(t){var{id:h}=t,p=1===u.length?u[0]:u.find(e=>e.skuId===h);this.getCurList(p),this.ctx.data.showPlaceholder=!1}else i||1!==u.length?(this.ctx.data.curList=[],this.ctx.data.showPlaceholder=!0):(this.getCurList(u[0]),this.ctx.data.selectedSkuValues=[],this.ctx.data.showPlaceholder=!1)}})},methods:{getCurList(e){var{comboSubItemModels:t=[]}=e||{};try{var r=t.reduce((e,t)=>{if(0===t.isDisplay)return e;var{skuRelatedModels:r=[],picture:a="[]",propModels:u=[]}=t,o=[];u.forEach(e=>{var{textModels:t=[]}=e,r=t.map(e=>e.textName);o.push(r)});var i=JSON.parse(a);return r.forEach(r=>{var a=Object(s.a)(c.a),{sku:u,combineNum:l=0}=r,n=(u&&JSON.parse(u)||[]).map(e=>e.v).concat(o).join(";");a.titleOpt.title=t.title+" ×"+l,a.subTitleOpt.title=n?n+";":"",a.imgOpt.src=i[0].url,e.push(a)}),e},[]);this.ctx.data.curList=r}catch(e){this.ctx.data.curList=[]}}},ud:!0},o=r("9ZMt");t.default=o.default.component(u)},jQ93:function(e,t,r){var a=r("rmWm"),s=r.n(a).a,c=r("YIkY"),u=r.n(c).a;function o(e){return!0==(null!=(t=e)&&"object"==typeof t&&!1===Array.isArray(t))&&"[object Object]"===Object.prototype.toString.call(e);var t}var i=function(e){var t,r;return!1!==o(e)&&"function"==typeof(t=e.constructor)&&!1!==o(r=t.prototype)&&!1!==r.hasOwnProperty("isPrototypeOf")};t.a=function(e){var t,r=u(e);if("object"!==r&&"array"!==r)return s(e);for(var a=[],c=[{value:e,key:void 0,ctx:null}],o=function(){var e=c.shift(),{value:r,key:o,ctx:l}=e;a.forEach(e=>{if(e===r)throw new Error("Deep copy circular structure")});var{value:n,needCycle:d}=function(e){switch(u(e)){case"object":return i(e)?{value:new e.constructor,needCycle:!0}:{value:e,needCycle:!1};case"array":return{value:new e.constructor,needCycle:!0};default:return{value:s(e),needCycle:!1};}}(r);l?l[o]=n:t=n,d&&a.push(r),d&&Object.keys(r).forEach(e=>{c.push({value:r[e],key:e,ctx:n})})};c.length>0;)o();return t}}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/rt/Widget.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/widgets/rt/CombineGoodsPlaceholder';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/widgets/rt/CombineGoodsPlaceholder.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/widgets/rt/CombineGoodsPlaceholder.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("a1d/",Object.assign({},require("~/v.js").modules,{"a1d/":function(e,r,a){a.r(r);var t=a("YeA1"),d={data:()=>({showPlaceholder:!1}),created(){Object(t.b)(this,["showPlaceholder"])},ud:!0},s=a("9ZMt");r.default=s.default.component(d)}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/widgets/rt/CombineGoodsPlaceholder.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/CommonTag';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/CommonTag.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/CommonTag.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("aoBq",Object.assign({},require("~/v.js").modules,{aoBq:function(e,t,n){n.r(t);var r={name:"common-tag",mixins:[n("KrsW").b.externalClassesMixin(["custom-class","container-class","inner-class"])],props:{customStyle:String,containerStyle:String,innerStyle:String,themeTag:Object},ud:!0},s=n("9ZMt");t.default=s.default.component(r)}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/CommonTag.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/address-selector/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/address-selector/index.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/address-selector/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("wcPn",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{wcPn:function(e,t,r){r.r(t);var s=r("38pn"),c={props:{addressList:Array,selectedId:Number,themeTag:Object},methods:{onSelectListItem(e){this.$emit("selected",Object(s.c)(e))}},ud:!0},d=r("9ZMt");t.default=d.default.component(c)}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/address-selector/index.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/region-selector/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/region-selector/index.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/region-selector/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("sF7g",Object.assign({},require("~/v.js").modules,{sF7g:function(e,t,a){a.r(t);var r=a("Fcif"),s=[],i={props:{areaList:Array},data:()=>({pid:"region-selector-"+Math.random(),selectedArea:[],activeTabIndex:0}),computed:{tabList(){var{selectedArea:e,nextTabIndex:t}=this;return e.map((e,a)=>({key:a,title:e.name,disabled:!e.code&&a!==t}))},nextTabIndex(){var{selectedArea:e}=this;return e.findIndex(e=>{var{code:t}=e;return!t})},activeTabList(){var{areaList:e,selectedArea:t,activeTabIndex:a}=this,r=e[a];if(0===a)return r;var s=a-1,{code:i}=t[s];return r.filter(e=>{var{parent:t}=e;return t===i})},activeTabSelectedItem(){var{selectedArea:e,activeTabIndex:t}=this;return e[t]||{code:"0",name:"",parent:""}}},mounted(){var e=["省份/地区","城市","区/县","街道/乡镇"];s=Array.from(this.areaList,(t,a)=>({code:"",name:e[a]||"",parent:""})),this.selectedArea=[...s]},methods:{onChangeTab(e){this.activeTabIndex=e.name},onSelectListItem(e){var{tabList:t,activeTabIndex:a,nextTabIndex:i}=this;if(this.selectedArea.splice(a,1,Object(r.a)({},e)),a!==i){var n=[...this.selectedArea.slice(0,a+1),...s.slice(a+1)];this.selectedArea=n}a<t.length-1&&this.onChangeTab({name:a+1}),this.$emit("selected",this.selectedArea)},updateView(){var e,t;null==(e=this.$refs)||null==(t=e.tabs)||t.resize()}},ud:!0},n=a("9ZMt");t.default=n.default.component(i)}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/region-selector/index.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/selector-popup/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/selector-popup/index.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/selector-popup/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("HTLt",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{"/+Uc":function(e,t,s){s.d(t,"b",function(){return o}),s.d(t,"a",function(){return u});var n=s("US/N"),i=s("Uol7");var r=null;function o(){return null==r?Object(n.requestUseCdn)({origin:"cashier",method:"GET",path:"/wsctrade/uic/address/getAllRegion.json",data:{showOversea:!0},config:i.a}).then(function(e){return r=e,e}):Promise.resolve(r)}function u(e){return e=String(e),o().then(function(t){var s=t.county_list,n=t.city_list,i=t.province_list[1e4*Math.floor(e/1e4)]||"",r=n[100*Math.floor(e/100)]||"",o=s[e]||"";return"9"===e[0]?{country:r,province:o,areaCode:e}:{province:i,city:r,county:o,areaCode:e}})}},"7lfQ":function(e,t,s){s.d(t,"a",function(){return i});var n=s("9ZMt");t.b=function(e){return new Promise(function(t,s){n.default.$native.getSetting({success:function(i){i.authSetting[e]?t():n.default.$native.authorize({scope:e,success:t,fail:s})},fail:s})})};var i=function(e){return new Promise(function(t,s){n.default.$native.getSetting({success:function(s){s.authSetting[e]?t(!0):t(!1)},fail:s})})}},HTLt:function(e,t,s){s.r(t);var n=s("Tewj"),i=s("38pn"),r=s("8cCh"),o=s("cibE"),u=s("QfO8"),a={region:"region",address:"address"},c="close",d="select",l="passport-tee-login-end",h={props:{show:Boolean,selectedItem:Object,themeTag:Object,duration:{type:Number,default:300}},data:()=>({SELECTOR_TYPE:a,showPopup:!1,type:a.address,areaList:[],userAddressList:[]}),computed:{title(){return this.type===a.region?"请选择所在地区":this.type===a.address?"请选择收货地址":""},selectedAddressId(){var{id:e}=this.selectedItem;return e}},watch:{show(e,t){e&&!t?(this.showPopup=!0,this.userAddressList.length>0?this.switchSelectorType(a.address):this.switchSelectorType(a.region)):!e&&t&&(this.showPopup=!1)}},mounted(){this.addEventListener(),this.requests()},destroyed(){n.default.off(l,this.requests)},methods:{requests(){var e=[r.a.getAreaList(),r.a.getUserAddressList()];Promise.all(e).then(e=>{var[t,s]=e;t&&(this.areaList=Object(i.b)(t)),s&&(this.userAddressList=s)})},addEventListener(){n.default.on(l,this.requests)},switchSelectorType(e){e===a.region?u.a.showRegionPopup():e===a.address&&u.a.showAddressPopup(),this.type=e},onClose(){this.$emit(c)},onShow(){this.type===a.region&&this.updateView()},onSelect(e){this.$emit(d,e)},onRegionSelected(e){u.a.clickRegionPopup();var[t,s,n]=e;if(n.code){var i={province:t,city:s,county:n};o.a.set(i),this.onSelect(i),this.onClose()}},onAddressSelected(e){u.a.clickAddressPopup();var{county:t}=e;t.code&&(o.a.set(e),this.onSelect(e),this.onClose())},onButtonClick(){this.switchSelectorType(a.region),this.$nextTick(()=>{this.updateView()})},updateView(){setTimeout(()=>{var e,t;return null==(e=this.$refs)||null==(t=e.regionSelector)?void 0:t.updateView()},300)}},ud:!0},f=s("9ZMt");t.default=f.default.component(h)},Hrzu:function(e,t,s){s.d(t,"a",function(){return u});var n=s("US/N"),i=s("Uol7");function r(){return Object(n.default)({origin:"cashier",method:"POST",path:"/wsctrade/uic/address/getAddressList.json",config:i.a,withCredentials:!0})}var o=[],u=function(){var e=arguments.length>0&&void 0!==arguments[0]&&arguments[0];return!e&&o.length>0?Promise.resolve(o):r().then(function(e){return o=e,e}).catch(function(){return o=[],[]})}},U6vv:function(e,t,s){s.d(t,"a",function(){return i});var n=s("US/N");function i(e){return Object(n.default)({origin:"cashier",path:"/wsctrade/location/getRegionModelByName.json",method:"GET",data:{lat:e.lat,lon:e.lng}})}},Uol7:function(e,t,s){s.d(t,"a",function(){return n});var n={skipKdtId:!0,skipShopInfo:!0}}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/selector-popup/index.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/rt/Main.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("t6rY",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"/+Uc":function(e,t,s){s.d(t,"b",function(){return a}),s.d(t,"a",function(){return r});var i=s("US/N"),n=s("Uol7");var o=null;function a(){return null==o?Object(i.requestUseCdn)({origin:"cashier",method:"GET",path:"/wsctrade/uic/address/getAllRegion.json",data:{showOversea:!0},config:n.a}).then(function(e){return o=e,e}):Promise.resolve(o)}function r(e){return e=String(e),a().then(function(t){var s=t.county_list,i=t.city_list,n=t.province_list[1e4*Math.floor(e/1e4)]||"",o=i[100*Math.floor(e/100)]||"",a=s[e]||"";return"9"===e[0]?{country:o,province:a,areaCode:e}:{province:n,city:o,county:a,areaCode:e}})}},"7lfQ":function(e,t,s){s.d(t,"a",function(){return n});var i=s("9ZMt");t.b=function(e){return new Promise(function(t,s){i.default.$native.getSetting({success:function(n){n.authSetting[e]?t():i.default.$native.authorize({scope:e,success:t,fail:s})},fail:s})})};var n=function(e){return new Promise(function(t,s){i.default.$native.getSetting({success:function(s){s.authSetting[e]?t(!0):t(!1)},fail:s})})}},Hrzu:function(e,t,s){s.d(t,"a",function(){return r});var i=s("US/N"),n=s("Uol7");function o(){return Object(i.default)({origin:"cashier",method:"POST",path:"/wsctrade/uic/address/getAddressList.json",config:n.a,withCredentials:!0})}var a=[],r=function(){var e=arguments.length>0&&void 0!==arguments[0]&&arguments[0];return!e&&a.length>0?Promise.resolve(a):o().then(function(e){return a=e,e}).catch(function(){return a=[],[]})}},U6vv:function(e,t,s){s.d(t,"a",function(){return n});var i=s("US/N");function n(e){return Object(i.default)({origin:"cashier",path:"/wsctrade/location/getRegionModelByName.json",method:"GET",data:{lat:e.lat,lon:e.lng}})}},Uol7:function(e,t,s){s.d(t,"a",function(){return i});var i={skipKdtId:!0,skipShopInfo:!0}},t6rY:function(e,t,s){s.r(t);var i=s("AGZf"),n=s("YeA1"),o=s("QNtA"),a=s.n(o),r=s("LKlL"),d=s.n(r),u=s("9+gc"),h=s.n(u),c=s("38pn"),l=s("j1X+"),p=s("8cCh"),f=s("QfO8"),m=s("+BXj"),g=s("x/ZN"),w={data:()=>({inWhiteList:!1,showComponent:!1,showTime:!1,showDefaultTimeTips:!1,showPopup:!1,showTips:!1,isAddressManualSelected:!1,isIphone:Object(c.a)(),region:{province:{code:"",name:""},city:{code:"",name:""},county:{code:"",name:""},id:void 0,detail:"",latitude:0,longitude:0},timeDesc:null,addressDesc:"选择地区查看预计送达时间",tagIndex:null,formattedAddress:"",themeTag:{}}),computed:{show(){return this.inWhiteList&&this.showComponent},showDefaultAddressTips(){var{province:e,city:t,county:s}=this.region;return!(e.code&&t.code&&s.code)},address(){if(this.showDefaultAddressTips)return"";var{province:e,city:t,county:s,detail:i}=this.region,n=e.name+" "+t.name+" "+s.name;return i&&(n+=" "+i),n},addressClass(){var e=["address"];return this.showDefaultAddressTips&&e.push("address-tips"),!this.showDefaultAddressTips&&!this.isIphone&&e.push("address__ellipsis-reverse"),e.join(" ")},tagName(){var e=null;return null!==this.tagIndex&&(e=m.a.getTagName(this.tagIndex)),e}},watch:{show(e,t){e&&!t&&f.a.showComponent()},showDefaultAddressTips(e){e&&f.a.showAddressShouldSelect(),e||f.a.showAddress()},showDefaultTimeTips(e){e&&f.a.showAddressNotSupported()},tagIndex(e){null!==e&&f.a.showTags(e)},address(){this.formatAddress()}},created(){Object(n.b)(this,["logisticsTimeliness","goodsBaseInfo","themeTag"]),Object(n.d)(this,{goodsSetupReady:this.init})},mounted(){},destroyed(){p.a.destroyed(),l.a.destroyed(),f.a.destroyed()},methods:{init(){p.a.init(this.ctx),l.a.init(this.ctx),f.a.init(this.ctx),g.a.inWhiteList().then(e=>{if(this.inWhiteList=e,this.inWhiteList){var{showDeliveryModule:t=!1}=this.logisticsTimeliness||{};t&&p.a.getUserAddress().then(this.processUserAddress).then(()=>new Promise(e=>setTimeout(e,1e3))).then(this.formatAddress)}})},processUserAddress(e){var{buyerAddressInfo:t={}}=this.logisticsTimeliness,{provinceName:s,cityName:i,countyName:n,addressDetail:o}=t;if(e){var{province:a,city:r,county:d,latitude:u,longitude:h}=e;this.updateRegion(e),""+a.name+r.name+d.name==""+s+i+n?this.updateShowState(this.logisticsTimeliness):this.updateTimelinessInfo(d.code,u,h)}else{if(s&&i&&n){var c=s+" "+i+" "+n;o&&(c+=" "+o),this.updateAddressDesc(c)}this.updateShowState(this.logisticsTimeliness)}return this.showDefaultAddressTips&&f.a.showAddressShouldSelect(),Promise.resolve()},updateTimelinessInfo(e,t,s){var i,n,o={alias:(null==(i=this.ctx.data)||null==(n=i.goodsBaseInfo)?void 0:n.alias)||0,buyerRegionId:e};return t&&s&&(o.lat=t,o.lon=s),g.a.getTimelinessInfo(o).then(this.updateShowState).catch(()=>{this.showTime=!1})},updateShowState(e){var{showDeliveryModule:t=!1,showDeliveryTime:s=!1,estimateDeliveryTimeDesc:i,estimateDeliveryLabel:n=-1,estimateDeliveryTime:o,calculateWay:r}=e;if(this.showComponent=t,this.showTime=s,this.timeDesc=i,this.tagIndex=n,this.showTips=!!r,!s&&i?(this.showTime=!0,this.showDefaultTimeTips=!0):this.showDefaultTimeTips=!1,o&&-1===n){var u=a()(o,"YYYY-MM-DD");this.tagIndex=[3,4,5,6,7,8,9,10].find(e=>d()(u,h()(e,new Date)))}this.showTime&&!this.showDefaultTimeTips&&f.a.showTime(this.showTips,this.tagIndex)},updateRegion(e){this.region=e},updateAddressDesc(e){this.addressDesc=e},onCellClick(){this.showDefaultAddressTips?(f.a.clickAddressShouldSelect(),l.a.authorizeLocation().then(()=>(this.updateAddressDesc("正在定位，请稍候..."),l.a.getCurrentRegion())).then(e=>{this.updateAddressDesc("选择地区查看预计送达时间");var{county:t,latitude:s,longitude:i}=e;this.updateRegion(e),this.updateTimelinessInfo(t.code,s,i)}).catch(()=>{this.updateAddressDesc("选择地区查看预计送达时间"),this.onPopupShow()})):(f.a.clickAddress(),this.onPopupShow())},onTipsClick(){Object(i.a)({message:"送达时间为智能预测，仅供参考；\n最终送达时间请以实际签收为准。",duration:3e3,forbidClick:!0})},onPopupShow(){this.showPopup=!0},onPopupClose(){this.showPopup=!1},onPopupSelect(e){this.isAddressManualSelected=!0,this.updateRegion(e);var{county:t,latitude:s,longitude:i}=e;this.updateTimelinessInfo(t.code,s,i)},formatAddress(){var{address:e}=this;this.isIphone||(this.formattedAddress=e)}},ud:!0},v=s("9ZMt");t.default=v.default.component(w)}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/rt/Main.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/rt/Main.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("5IAc",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"5IAc":function(t,e,o){o.r(e);var r=o("Fcif"),i=o("VmHG"),c=o("YeA1"),a=o("ub5p"),s={data(){return this.store=Object(a.a)(this.ctx),Object(i.c)(this,["goodsBaseInfo","goodsActivity","goodsSkuData","goodsMetaInfo"]),Object(r.a)({},Object(i.d)(this,["couponIntroOpt","ecardIntroOpt"]))},watch:{couponIntroOpt:{handler(t){t&&(this.ctx.data.couponIntroDetail=t.detail)},immediate:!0}},created(){Object(c.d)(this,{hideVirtualTicketIntro:this.store.hideVirtualTicketIntro})}},d=o("9ZMt");e.default=d.default.component(s)}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/rt/Main.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/coupon-intro/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/coupon-intro/rt/index.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/coupon-intro/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ZaGZ",Object.assign({},require("~/v.js").modules,{ZaGZ:function(o,t,e){e.r(t);var i=e("YeA1"),a={props:{skuCouponIntroDetail:{type:Object,default:null},themeVars:{type:String,default:""}},data:()=>({showFoldBtn:!1,isFolded:!0}),computed:{couponIntroDetail(){return this.skuCouponIntroDetail},showCouponIntro(){return!!this.skuCouponIntroDetail},isAllGoodsAvailable(){var{preferentialMode:o,applicableOnlineGoodsRangeType:t}=this.couponIntroDetail||{};return 3!==o&&t<=1},instruction(){var{description:o=""}=this.couponIntroDetail||{};return o}},methods:{toggleFold(){this.isFolded=!this.isFolded},jumpAvailableGoods(){if(!this.isAllGoodsAvailable){var{couponId:o,alias:t=""}=this.couponIntroDetail;Object(i.a)().dmc.navigate("GoodsGroup",{alias:t,group_id:o,pageType:"coupon"})}}},ud:!0},r=e("9ZMt");t.default=r.default.component(a)}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/coupon-intro/rt/index.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/ecard-intro/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/ecard-intro/rt/index.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/ecard-intro/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("XM+j",Object.assign({},require("~/v.js").modules,{"XM+j":function(e,t,r){r.r(t);var s={props:{opt:{type:Object,default:()=>({})}},data:()=>({show:!1,ruleLables:["有效期","生效时间","节假日","售后服务","其他说明"]}),methods:{triggerPop(){this.show=!0},hidePopUp(){this.show=!1}},ud:!0},o=r("9ZMt");t.default=o.default.component(s)}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/ecard-intro/rt/index.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-goods-ranking-block-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-goods-ranking-block-local/rt/Main.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-goods-ranking-block-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("kYZp",Object.assign({},require("~/v.js").modules,{kYZp:function(o,n,e){e.r(n);var i=e("YeA1"),s=e("KDJo"),d=e("2xJD"),t={name:"goods-ranking",props:{cloudConfig:{type:Object,default:()=>({})}},data:()=>({kdtId:0,offlineId:0,goodsExtendInfo:{},shopConfig:{},shopMetaInfo:{},rankingIconUrl:"https://b.yzcdn.cn/public_files/1f015e822f082da52bb6516abfedc9ea.png"}),computed:{ranking(){var o,n;return(null==(o=this.goodsExtendInfo)||null==(n=o.HOT_RECOMMEND)?void 0:n.ranking)||0},isSimplifiedWsc(){var o;return(null==(o=this.shopConfig)?void 0:o.isSimplifiedWsc)||!1},showPersonalRecommendGoods(){var o;return(null==(o=this.shopConfig)?void 0:o.showPersonalRecommendGoods)||!1},showGoodsRanking(){var o=Object(s.e)(this.shopMetaInfo)||Object(d.d)(this.shopMetaInfo);return!this.hideGoodsRanking()&&!!Number(this.showPersonalRecommendGoods)&&this.ranking>0&&this.ranking<=20&&o&&!Number(this.isSimplifiedWsc)}},created(){Object(i.b)(this,["kdtId","offlineId","goodsExtendInfo","shopConfig","shopMetaInfo"])},methods:{jumpPage(){this.ctx.dmc.navigate("GoodsShowcaseRanking",{kdtId:this.kdtId,oid:this.offlineId})},hideGoodsRanking:()=>!1},ud:!0},a=e("9ZMt");n.default=a.default.component(t)}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-goods-ranking-block-local/rt/Main.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-multi-store-block-local/rt/Widget';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-multi-store-block-local/rt/Widget.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-multi-store-block-local/rt/Widget.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("bFu6",Object.assign({},require("~/v.js").modules,{bFu6:function(e,t,s){s.r(t);var a=s("Fcif"),i=s("YeA1"),o=s("9ZMt"),r={name:"multi-store-block",data:()=>({themeCSS:"",pageStyleCSS:"",multistore:{},showRecommend:!1,alias:""}),computed:{themeVars(){return this.themeCSS+this.pageStyleCSS},layoutStyle(){return"margin-bottom: "+this.recommendBottom},availableStores(){var{salableStores:e=[]}=this.multistore||{};return this.multistore.asyncGetLocationFinished?e:[]}},created(){Object(i.b)(this,["themeCSS","multistore","alias","pageStyleCSS"])},methods:{jumpLink(e){var{query:t}=e;this.ctx.dmc.redirectTo("GoodsDetail",Object(a.a)({},t,{alias:this.alias}))},toggleRecommend(){this.showRecommend=!this.showRecommend}},ud:!0};t.default=o.default.component(r)}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-multi-store-block-local/rt/Widget.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/components/sku-cover/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/components/sku-cover/index.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/components/sku-cover/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ULCg",Object.assign({},require("~/v.js").modules,{ULCg:function(r,t,e){e.r(t);var s=e("Fcif"),i=e("Nvad"),u={name:"sku-cover",props:{current:Number,skuList:Array,goodsBaseInfo:Object,goodsPriceInfo:Object},computed:{preSku(){var r;return Array.isArray(this.skuList)&&this.current>0&&(null==(r=this.skuList[this.current-1])?void 0:r.name)||""},nextSku(){var r;return Array.isArray(this.skuList)&&this.current<this.skuList.length-1&&(null==(r=this.skuList[this.current+1])?void 0:r.name)||""},isCurrentSoldOut:()=>!1,curSku(){var r=this.skuList[this.current]||{};return Object(s.a)({},r,{name:r.name||this.goodsBaseInfo.title||"",price:Object(i.b)(r.price||this.goodsPriceInfo.price||"")})},showBorder(){return!!this.curSku.ks}},methods:{toPre(){this.$emit("swipe",this.current-1)},toNext(){this.$emit("swipe",this.current+1)}},ud:!0},n=e("9ZMt");t.default=n.default.component(u)}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/components/sku-cover/index.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/Main.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("bxsc",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{BKL7:function(e,t,i){var s=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.jumpToLinkByLink=t.getPcOrMobileClientWidth=t.getFloatBase=t.isNewIphone=void 0;var r=i("9VdR"),o=s(i("hmrP"));function a(){var e=r.getSystemInfoSync().model.replace(/\s/g,"-");return /iphone-x|iPhone11|iPhone13|iPhone12(?!,8>)|iPhone14/i.test(e)}t.isNewIphone=a,t.getFloatBase=function(){return a()?84:50},t.getPcOrMobileClientWidth=function(){var e=r.getSystemInfoSync().windowWidth,t=Math.min(e,540);return o.default.isMobile()||o.default.isIPad()?e:t},t.jumpToLinkByLink=function(e){var t=document.createElement("a");t.href=e,t.style.display="none",document.body.appendChild(t),t.click(),document.body.removeChild(t)}},a0gO:function(e,t,i){var s=this&&this.__createBinding||(Object.create?function(e,t,i,s){void 0===s&&(s=i),Object.defineProperty(e,s,{enumerable:!0,get:function(){return t[i]}})}:function(e,t,i,s){void 0===s&&(s=i),e[s]=t[i]}),r=this&&this.__exportStar||function(e,t){for(var i in e)"default"===i||Object.prototype.hasOwnProperty.call(t,i)||s(t,e,i)};Object.defineProperty(t,"__esModule",{value:!0}),r(i("BKL7"),t)},bxsc:function(e,t,i){i.r(t);var s=i("Fcif"),r=i("9ZMt"),o=i("MLLI"),a=i("YeA1"),n=i("a0gO"),u=i("mh02"),h=i("QhQU"),c={name:"PreviewImageBlock",logicData:()=>({systemInfo:{},skuData:{}}),data:()=>({show:!1,showComp:!1,current:0,urls:[],uiType:"",swiperWidth:0,swiperHeight:0,goodsBaseInfo:{},goodsPriceInfo:{},finalBigButtons:[],isNoStock:!1,skuList:[],imageScale:1,kdtId:0,pageVars:""}),computed:{noneSku(){return this.skuData.noneSku},largeImageMode(){var e=this.skuData.tree||[];return!this.noneSku&&!(!e[0]||!e[0].largeImageMode)},goodsPrice(){var e,t=((null==(e=this.skuData)?void 0:e.list)||[]).map(e=>e.price);return Object(u.b)(t)},top(){var{statusBarHeight:e}=this.systemInfo,t="web"===r.default.getEnv()?0:h.a;return r.default.style.useTpx(t+e+16)},navRect(){var{top:e,bottom:t}=Object(u.a)();return{top:r.default.style.useTpx(e||16),height:r.default.style.useTpx(t-e||24)}},closeIconProps:()=>"web"===r.default.getEnv()?{class:"preview-image-swipe-navbar__close",name:"clear"}:{class:"preview-image-swipe-navbar__close--left",name:"cross"}},created(){this.init(),Object(a.b)(this,["goodsBaseInfo","goodsPriceInfo","finalBigButtons","skuData","isNoStock","kdtId","pageVars"]),Object(a.d)(this,{"preview-image":e=>{var{urls:t=[],current:i=0,uiType:r,imageList:o}=e,a={name:this.goodsBaseInfo.title,imgUrl:this.goodsBaseInfo.picture};if(r===h.b.SKU){var n=o||this.filterImageListFromTree();n=this.noneSku?[Object(s.a)({},a,{price:this.goodsPriceInfo.price})]:this.largeImageMode?n:[Object(s.a)({},a,{price:this.goodsPrice}),...n],this.skuList=n,this.urls=this.skuList.map(e=>e.imgUrl)}else this.urls=t;Array.isArray(this.urls)&&this.urls.length>0&&(this.uiType=r,this.current=i,this.show=!0,this.showComp=!0,this.swipeTo(i))}})},methods:{init(){Object(o.a)().then(e=>{this.systemInfo=e,this.setSwiperHeight()})},getSwipe(){return this.$refs.previewImageSwipe},setSwiperHeight(){var{windowWidth:e,windowHeight:t,screenWidth:i,screenHeight:s}=this.systemInfo;this.swiperWidth="web"===r.default.getEnv()?e:i;var o=Object(n.isNewIphone)()?34:0;this.swiperHeight=s-o},resizeSwipe(){this.setSwiperHeight(),this.$nextTick(()=>{var e;null==(e=this.getSwipe())||e.resize()})},handleAfterEnter(){this.resizeSwipe()},handleSwipeChange(e){this.current=e},onClose(){this.ctx.event.emit("preview-image:updated-current",this.current),this.show=!1},swipeTo(e){var t;this.current=e,null==(t=this.getSwipe())||t.swipeTo(e)},handleBigButtonClick(e){this.ctx.event.emit("clickBigButton",e),this.onClose()},onSwipe(e){e>-1&&e<this.urls.length&&this.swipeTo(e)},formatSkuTree(){return(this.skuData.tree||[]||[]).map(e=>{var t,i=e.v;if(e.largeImageMode){var r=[],o=[];e.v.forEach((e,t)=>{(Math.floor(t/3)%2==0?r:o).push(e)}),i=[...r,...o],t=r.length}return Object(s.a)({},e,{v:i,topLength:t})})},filterImageListFromTree(){var e=this,t=this.formatSkuTree(),i=[],r=function(t){t.v&&t.v.forEach(r=>{var o=r.previewImgUrl||r.imgUrl;o&&i.push(Object(s.a)({},r,{imgUrl:r.defaultSkuImg?e.goodsBaseInfo.picture:o,ks:t.kS,kId:t.kId,price:e.getSkuPrice(r.id)}))})};for(var o of t)r(o);return i},getSkuPrice(e){var t,i=((null==(t=this.skuData)?void 0:t.list)||[]).filter(t=>Number(t.s1)===e).map(e=>e.price);return Object(u.b)(i)},onImageScale(e){this.imageScale=(null==e?void 0:e.scale)||1}},ud:!0};t.default=r.default.component(c)}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/Main.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/NormalCover';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/NormalCover.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/NormalCover.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("cxQJ",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{cxQJ:function(t,e,n){n.r(e);var i=n("9ZMt"),r=n("Nvad"),u=n("gBZH"),a={name:"normal-cover",props:{goodsBaseInfo:Object,goodsPriceInfo:Object,finalBigButtons:Array,kdtId:Number},computed:{price(){return Object(r.b)(this.goodsPriceInfo.price)},buttons(){return this.finalBigButtons.map((t,e)=>({key:e+t.name,kdtId:this.kdtId,scene:this.authScene(t),dataset:t,authTypeList:this.authTypeList(t),btnText:this.btnText(t),btn:t}))}},methods:{handleBigButtonClick(t){this.$emit("big-buttons-click",t)},unNeedAuth(t){var e=[u.a.ADD_CART,u.a.NORMAL_BUY].includes(t.accountUnionScene);return"qq"===i.default.getEnv()&&e},authScene(t){return this.unNeedAuth(t)||t.isHaitaoForbiden?"":t.accountUnionScene},authTypeList(t){return this.unNeedAuth(t)?[]:t.isHaitaoForbiden?["mobile"]:[]},btnText(t){var e;return Array.isArray(t.main)&&(null==(e=t.main[0])?void 0:e.text)||""}},ud:!0};e.default=i.default.component(a)}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/NormalCover.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/rt/Widget';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/rt/Widget.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/rt/Widget.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("UYwx",Object.assign({},require("~/v.js").modules,{UYwx:function(e,o,t){t.r(o);var s=t("Fcif"),i=t("YeA1"),n={name:"recommend-block",data:()=>({disableGoodsRecommend:!1,themeVars:"",multistore:{},shopBaseInfo:{},shopConfig:{},shopMetaInfo:{},goodsBaseInfo:{},goodsPriceInfo:{},currentActivity:{},isFastBuy:!1,appConfig:{},layoutConfig:{type:"two",layoutMargin:16,itemMargin:8},more:{url:"",text:"进店逛逛",title:"更多精选商品"},recommendGoods:[]}),computed:{hasRecommendGoods(){return this.recommendGoods.length>0},showRecommend(){return!this.disableGoodsRecommend&&!this.isFastBuy&&this.shopConfig.showRecommendGoods},showGrouponReco(){var e;return"groupOn"===(null==(e=this.currentActivity)?void 0:e.type)}},created(){var e=this;Object(i.b)(this,["themeVars","multistore","shopBaseInfo","shopConfig","shopMetaInfo","goodsPriceInfo","disableGoodsRecommend","currentActivity"]),Object(i.b)(this,{goodsBaseInfo:()=>this.init()}),Object(i.b)(this,{openAppConfig:e=>{this.appConfig=e.appConfig||{}}}),Object(i.e)(this,{getNavItemTop:function(o){return void 0===o&&(o={}),new Promise(t=>{e.createSelectorQuery().select("#js-nav-recommend").boundingClientRect().exec(e=>{var i=e[0]?e[0].top:0;t(Object(s.a)({},o,{recommendBlock:i}))})})}}),Object(i.d)(this,{loadSuccess:e=>{this.recommendGoods=[...this.recommendGoods,...e]}})},methods:{init(){Object.assign(this.ctx.data,{recommendTitle:"",bizName:"g~bottom",layoutConfig:{showRecommendTags:!0,imageFillStyle:1,showBuyButton:1},requestExtraParams:["note","coupon"],extraParams:{goodsIds:this.goodsBaseInfo.id}})},goToPage(){this.ctx.dmc.switchTab("Home",{kdt_id:this.shopBaseInfo.kdtId})}},ud:!0},r=t("9ZMt");o.default=r.default.component(n)}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/rt/Widget.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/ump/components/groupon-recommend/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/ump/components/groupon-recommend/index.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/ump/components/groupon-recommend/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("DQ5p",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,{DQ5p:function(e,t,o){o.r(t);var a=o("US/N"),i=o("iTEc"),s=o("YeA1"),d={name:"RecommendGoods",props:{goodsBaseInfo:Object,currentActivity:Object,kdtId:Number},data:()=>({isFastBuy:!1,appConfig:{},layoutConfig:{type:"two",layoutMargin:16,itemMargin:8},more:{url:"",text:"进店逛逛",title:"更多精选商品"},page:1,hasBarBlock:!1,loading:!1,finished:!1,recommendGoods:[]}),computed:{hasRecommend(){return this.recommendGoods.length>0}},created(){this.getRecommendGoods()},methods:{getRecommendGoods(){return this.loading=!0,Object(a.default)({path:"/wscshop/goods-api/recommend-groupon-goods.json",data:{bizName:"goods_detail",goodsId:this.goodsBaseInfo.id,alias:this.goodsBaseInfo.alias,itemSize:10,pageSize:10},errorMsg:"获取拼团推荐商品错误",withCredentials:!0}).then(e=>{var t=Object(i.a)(e);this.getRecommendGoodsSuccess(t)}).catch(()=>{this.loading=!1})},getRecommendGoodsSuccess(e){this.recommendGoods=[...this.recommendGoods,...e],this.page=++this.page,this.loading=!1,this.finished=0===e.length},handleItemClick(e){var t,{alias:o,bannerId:a,loggerParams:i}=e;null==(t=Object(s.a)())||t.dmc.navigate("GoodsDetail",{alias:o,banner_id:a,alg:i.alg})},goToPage(){var e,{activityType:t}=this.currentActivity.activityInfo;null==(e=Object(s.a)())||e.dmc.navigate("GrouponList",{kdtId:this.kdtId,activityType:t})}},ud:!0},n=o("9ZMt");t.default=n.default.component(d)}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/ump/components/groupon-recommend/index.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/widgets/recommend-title/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/widgets/recommend-title/rt/index.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/widgets/recommend-title/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("6qZT",Object.assign({},require("~/v.js").modules,{"6qZT":function(e,r,t){t.r(r);var u=t("9ZMt");r.default=u.default.component({name:"recommend-title",ud:!0})}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/widgets/recommend-title/rt/index.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-recommend-plugin-block-local/rt/Widget';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-recommend-plugin-block-local/rt/Widget.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-recommend-plugin-block-local/rt/Widget.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("r3/3",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"r3/3":function(e,t,i){i.r(t);var o=i("Fcif"),s=i("9ZMt"),n=i("YeA1"),a=i("US/N"),r=i("OK7I"),d=i.n(r),l=i("V4HK"),c=i("fChk"),h=i("ONqW"),g=i("Ix7h"),m=i("Tewj"),p={},u={name:"recommend-plugin-block",data:()=>({themeVars:"",multistore:{},shopConfig:{},shopBaseInfo:{},goodsBaseInfo:{},goodsPriceInfo:{},current:0,swipeDataList:[],layoutConfig:{type:"three",layoutMargin:16,itemMargin:8},pageRandomNumber:d()(8),currentActivity:{},slide:0,flag:!1,time:null,element:null,oneTimeStatus:!0,top:0,scrollTop:0,onScrollFn:()=>{}}),computed:{swipeHeight(){return this.swipeDataList[0]?"calc(((100vw - 32px) / 3 + 110px) * "+Math.ceil(this.swipeDataList[0].length/3)+")":"initial"},showOriginPrice(){var{origin:e}=this.goodsBaseInfo,{price:t,oldPrice:i}=this.goodsPriceInfo;if(i&&i!==t)return{label:"价格",price:"￥"+i};var o=e||"";return /^\s*\d+(\.\d{1,2})?\s*$/.test(o)?{label:"价格",price:"￥"+o.trim()}:{label:"",price:o}},enableGetRecommends(){return this.shopConfig.openRecommendForYou&&this.shopBaseInfo.kdtId&&this.goodsBaseInfo.id},toastDistance:()=>"\n          bottom: "+("weapp"===s.default.getEnv()?100:60)+"px;\n        "},watch:{enableGetRecommends(e){e&&this.fetchList()},currentActivity(e){3===e.buttonType&&this.shareHuriedPoints(e.buttonType)}},created(){Object(n.b)(this,["themeVars","multistore","shopBaseInfo","shopConfig","goodsBaseInfo","goodsPriceInfo","currentActivity"])},mounted(){setTimeout(()=>{this.slide<=2&&this.getRecommendTop("init")},8e3),this.onScrollFn=Object(g.a)(this.onScor,200),m.default.on("onPageScroll",this.onScrollFn,this)},destroyed(){clearTimeout(this.time),m.default.off("onPageScroll",this.onScrollFn)},methods:{fetchList(){Object(a.default)({path:"/wscgoods/postRecommendResult.json",data:{pageSize:24,pageNum:1,storeId:this.multistore.id,kdtId:this.shopBaseInfo.kdtId,goodsIds:[this.goodsBaseInfo.id],scene:"wsc~g~associate"},method:"POST",withCredentials:!0}).then(e=>{var{list:t=[]}=e||{},i=Object(l.a)(t),s=[],n=[],a=i.length;a<6&&(i=i.splice(0,3)),a%6&&a>6&&(i=i.splice(0,a-a%6));for(var r=0;r<i.length;r++)n.push(Object(o.a)({goodsIndex:r},i[r])),(r+1)%6==0&&(s.push(n),n=[]);n.length>0&&s.push(n),this.swipeDataList=s,this.$nextTick(()=>{this.swipeLogger(0)})})},swipeLogger(e){if(void 0===e&&(e=0),this.swipeDataList[e]&&!p[e]){p[e]=!0;var t=[];this.swipeDataList[e].forEach(e=>{var i=this.getBannerId(e.goodsIndex+1),{algs:o}=e,s={item_id:e.id,goods_id:e.id,item_type:e.item_type||"goods",banner_id:i,alg:o,recommend_name:"为你推荐",component:"goods_asso",component_id:"goods"+e.goodsIndex};t.push(s)}),this.ctx.logger.log({et:"view",ei:"view",en:"商品曝光",params:{view_objs:t}})}},getBannerId(e){return this.ctx.logger.getPageSpm()+"~goods_asso~"+e+"~"+this.pageRandomNumber},handleItemClick(e){var t=this.getBannerId(e.goodsIndex+1),{algs:i,goodsIndex:o,id:s,alias:n,imageUrl:a,title:r="",width:d,height:l,menberPrice:c=0}=e;this.ctx.logger.log({et:"click",ei:"open_goods",en:"打开商品详情",params:{alg:i,banner_id:t,goods_id:s,item_id:s,item_type:"goods",recommend_name:"为你推荐",component:"goods_asso",component_id:"goods"+o,goods_name:r,menberPrice:c}}),this.ctx.dmc.navigate("GoodsDetail",{alias:n,alg:i,banner_id:t},{bizParams:{pageType:"GoodsDetail",alias:n,image:{url:a,width:d,height:l},title:r}})},jumpLink(){this.ctx.dmc.navigate("GoodsRecommendList",{kdtId:this.shopBaseInfo.kdtId,goodsId:this.goodsBaseInfo.id,alias:this.goodsBaseInfo.alias,title:this.goodsBaseInfo.title,offlineId:this.multistore.id,picture:this.goodsBaseInfo.pictures&&this.goodsBaseInfo.pictures[0].url,price:this.goodsPriceInfo.price,originPrice:this.showOriginPrice.price,originLable:this.showOriginPrice.label})},handleSwipeChange(e){var{current:t}=e.detail;this.current=t,this.swipeLogger(t)},shareHuriedPoints(e){3===e&&Object(h.a)().log({et:"view",ei:"enterpage_groupon",en:"多人拼团分享页曝光"})},onScor(e){var{scrollTop:t}=e;this.scrollTop=t,this.slide+=1,clearTimeout(this.time),this.flag=!1,this.oneTimeStatus&&(this.time=setTimeout(()=>{this.slide>2&&this.getRecommendTop("scroll")},8e3))},recommendClick(e){Object(c.a)({scrollTop:e,duration:0}),Object(h.a)().log({et:"click",ei:"click_toast",en:"防丢失toast点击"})},isShow(){var e,t;this.oneTimeStatus&&this.element&&3===(null==(e=this.ctx.data)||null==(t=e.currentActivity)?void 0:t.buttonType)&&this.showToast()},getRecommendTop(e){return this.createSelectorQuery().select(".recommend-plugin-block").boundingClientRect().exec(t=>{var i=t[0]?t[0].top:0;this.element=!!t[0],this.top=i,"scroll"===e&&(this.top=this.scrollTop+this.top,this.isShow()),"init"===e&&this.isShow()})},showToast(){this.flag=!0,this.oneTimeStatus=!1,Object(h.a)().log({et:"view",ei:"enterpage_toast",en:"防丢失toast曝光"})}},ud:!0};t.default=s.default.component(u)}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-recommend-plugin-block-local/rt/Widget.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-shop-evaluation-entry-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-shop-evaluation-entry-local/rt/Main.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-shop-evaluation-entry-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("gU4q",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{OQwS:function(e,t,n){n.d(t,"a",function(){return g});n("hisu"),n("yBJb");var o=n("ONqW");var a=function(){},i=function(e){for(var t=0;t<e.length;t++){var n;if(n=e[t].dataset.viewlog)try{Object(o.a)().log(JSON.parse(n))}catch(e){}}},s=function(e){return Array.isArray(e)||(e=[e]),e.filter(function(e){return e.intersectionRatio>0})},r=function(e){return function(t){t=s(t),e(t)}},c=function(e){var t=[];return function(n){n=(n=s(n)).filter(function(e){var n;return!(n=e.dataset.viewlog)||!t.includes(n)&&(t.push(n),!0)}),e(n)}},u=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return t.cache?c(function(t){i(t),e(t)}):r(function(t){i(t),e(t)})},h={thresholds:[0],observeAll:!0,cache:!0},g=function(e,t){var n;t=Object.assign({},h,t);var o=(n=e.createIntersectionObserver(t)).observe;return n.observe=function(e){var i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:a;return o.call(n,e,u(i,{cache:t.cache}))},n}},gU4q:function(e,t,n){n.r(t);var o=n("Fcif"),a=n("YeA1"),i=n("US/N"),s=n("KDJo"),r=n("OQwS"),c={data:()=>({kdtId:"",goodsBaseInfo:null,shopMetaInfo:null,hasShopEvaluation:!1,tags:[],observer:null,componentObserver:null,isEnterView:!1,tagCount:0}),computed:{showShopEvaluation(){return this.hasShopEvaluation},goodsId(){var e;return null==(e=this.goodsBaseInfo)?void 0:e.id},componentLogger(){return JSON.stringify({et:"view",ei:"shop_evaluation_component_view",en:"店铺评价组件曝光",params:{goods_id:this.goodsId,component:"shop_evaluation_component",g_evaluation_content_tag_number:this.tags.length,Shop_evaluation_number:this.tagCount}})},needTagsLogger(){return this.isEnterView&&this.tags.length>0}},watch:{showShopEvaluation(e){e&&this.$nextTick(()=>{this.sendComponentViewLogger()})},needTagsLogger(e){e&&this.$nextTick(()=>{this.sendTagViewLogger()})}},created(){Object(a.b)(this,["kdtId","goodsBaseInfo"]),Object(a.b)(this,{shopMetaInfo:e=>{Object(s.c)(e)&&this.fetchTags()}})},destroyed(){var e,t;null==(e=this.observer)||e.disconnect(),null==(t=this.componentObserver)||t.disconnect()},methods:{fetchTags(){Object(i.requestUseCdn)({path:"/wscgoods/shop-evaluation/content-tag.json"}).then(e=>{var{hasShopEvaluation:t={},tagSummaryModels:n={},count:a=0}=e||{};this.hasShopEvaluation=t,this.tagCount=a,this.tags=(n||[]).map(e=>Object(o.a)({},e,{viewLog:JSON.stringify({et:"view",ei:"g_evaluation_content_tag_view",en:"商详页评价标签曝光",params:{tag_name:e.tagName,component:"shop_evaluation_component"}})}))})},sendTagViewLogger(){this.observer=Object(r.a)(this).relativeTo(".evaluation-entry >>> .review-tags"),this.observer.observe(".evaluation-entry >>> .review-detail-tag")},sendComponentViewLogger(){this.componentObserver||(this.componentObserver=Object(r.a)(this).relativeToViewport(),this.componentObserver.observe(".evaluation-entry",e=>{e.length&&(this.isEnterView=!0)}))},goShopEvaluation(e){this.ctx.logger.log({et:"click",ei:"shop_evaluation_component_click",en:"店铺评价组件点击",params:{click_area:(null==e?void 0:e.tagName)||"全部",goods_id:this.goodsId,component:"shop_evaluation_component"}},()=>{var t={kdtId:this.kdtId};e&&(t.tagCode=e.tagCode),Object(a.a)().dmc.navigate("ShopEvaluationList",t)})}},ud:!0},u=n("9ZMt");t.default=u.default.component(c)},hisu:function(e,t,n){function o(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}n.d(t,"a",function(){return o})}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-shop-evaluation-entry-local/rt/Main.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemBody';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemBody.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemBody.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("lGtU",Object.assign({},require("~/v.js").modules,{lGtU:function(e,t,r){r.r(t);var i={name:"NoteItemBody",props:{note:Object},methods:{handleItemClick(){this.$emit("handle-click")}},ud:!0},l=r("9ZMt");t.default=l.default.component(i)}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemBody.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemHead';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemHead.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemHead.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("eh10",Object.assign({},require("~/v.js").modules,{eh10:function(e,t,r){r.r(t);var a={name:"NoteItemHead",props:{note:Object},methods:{handleItemClick(){this.$emit("handle-click")}},ud:!0},i=r("9ZMt");t.default=i.default.component(a)}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemHead.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemTag';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemTag.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemTag.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("uDyl",Object.assign({},require("~/v.js").modules,{uDyl:function(e,r,t){t.r(r);var n={up_new:"上新",shop_keeper:"掌柜说",shop_circle:"店铺圈",single_prod_intro:"单品介绍"},o={name:"note-item-tag",props:{noteType:String},computed:{tag(){return n[this.noteType]}},ud:!0},u=t("9ZMt");r.default=u.default.component(o)}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemTag.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteList';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteList.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteList.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("LIhH",Object.assign({},require("~/v.js").modules,{LIhH:function(e,t,o){o.r(t);var r=o("YeA1"),i=o("OK7I"),n=o.n(i),s=o("ONqW"),a="view",d="click";function c(e,t){return"g."+e+"~contentguide~"+(t+1)+"~"+n()(8)}var g={name:"NoteList",props:{noteList:{default:[]},goodsId:{default:0}},mounted(){this.noteList.forEach((e,t)=>{this.reportView(t)})},methods:{onItemClick(e){this.reportClick(e);var t=this.noteList[e];t.noteAlias&&Object(r.a)().dmc.navigate("ShopnoteDetail",{sourceFrom:"goods",banner_id:c(this.goodsId,e),noteAlias:t.noteAlias})},reportView(e){this.reportLogger({type:a,name:"组件曝光",index:e})},reportClick(e){this.reportLogger({type:d,name:"组件点击",index:e})},reportLogger(e,t,o){Object(s.a)().log({et:e,ei:e,en:t,params:{banner_id:c(this.goodsId,o),component:"contentguide"}})}},ud:!0},u=o("9ZMt");t.default=u.default.component(g)}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteList.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/rt/Main.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("wU6g",Object.assign({},require("~/v.js").modules,{wU6g:function(e,t,o){o.r(t);var s=o("YeA1"),r={data:()=>({goodsExtendInfo:{},goodsBaseInfo:{},themeCSS:"",pageStyleCSS:""}),computed:{themeVars(){return this.themeCSS+this.pageStyleCSS},noteList(){var e=this.goodsExtendInfo.SHOP_NOTE;return e?e.list:[]},goodsId(){return this.goodsBaseInfo.id},showShopNote(){var{noteList:e}=this;return e.length>0},shopNoteBlockTitle(){var{noteList:e}=this;return(e[0]||{}).globalTitle||"店铺笔记"}},created(){Object(s.b)(this,["goodsExtendInfo","goodsBaseInfo","themeCSS","pageStyleCSS"])},ud:!0},n=o("9ZMt");t.default=n.default.component(r)}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/rt/Main.js");
 		__wxRoute = 'packages/goods-main/rt/ext-tee-wsc-goods-shop-physical-block-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/ext-tee-wsc-goods-shop-physical-block-local/rt/Main.js';	define("packages/goods-main/rt/ext-tee-wsc-goods-shop-physical-block-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("uCSp",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{uCSp:function(e,t,s){s.r(t);var r=s("noo5"),i=s("9ZMt"),o=s("ONqW"),a=s("YeA1"),c={data:()=>({physicalStores:{},themeCSS:"",pageStyleCSS:""}),computed:{themeVars(){return this.themeCSS+this.pageStyleCSS},storeInfo(){var e;return(null==(e=this.physicalStores)?void 0:e.shopCount)>0?(Object(o.a)().log({et:"view",ei:"view_physical_store",en:"门店信息曝光"}),this.physicalStores.physicalStoreBasicInfoModels[0]):null},distance(){if(this.storeInfo){var{distance:e}=this.storeInfo;return e?Object(r.formatDistance)(1e3*+e):""}return""}},created(){Object(a.b)(this,["physicalStores","pageStyleCSS","themeCSS"])},methods:{goStoreList(){Object(o.a)().log({et:"click",ei:"click_physical_store",en:"点击门店信息"}),this.ctx.dmc.navigate("PhysicalStore")}},ud:!0};t.default=i.default.component(c)}})); 
 			}); 	require("packages/goods-main/rt/ext-tee-wsc-goods-shop-physical-block-local/rt/Main.js");
 		__wxRoute = 'packages/goods-main/rt/wsc-tee-shop-shop-rest-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/wsc-tee-shop-shop-rest-local/rt/Main.js';	define("packages/goods-main/rt/wsc-tee-shop-shop-rest-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("/+pc",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{"/+pc":function(t,s,e){e.r(s);var h=e("aOlM"),i=e("L9n3"),d={data:()=>({kdtId:0,offlineId:0,shopRest:!1,shopRestDesc:"",inited:!1,unWatchKdtId:null,unWatchOfflineId:null}),watch:{inited(){this.offlineId&&(this.shopRest=!1)}},created(){this.getShopRestData=Object(h.a)(()=>{Object(i.a)(this.kdtId,this.offlineId).then(t=>{var{shopRest:s,shopRestDesc:e}=t;this.shopRest=s,this.shopRestDesc=e})},800),this.unWatchKdtId=this.ctx.watch("kdtId",t=>{var s=this.kdtId;this.kdtId=t,t&&s!==t&&this.getShopRestData()}),this.unWatchOfflineId=this.ctx.watch("offlineId",t=>{this.offlineId=t,this.inited=!0,t&&this.getShopRestData()})},destroyed(){this.unWatchKdtId(),this.unWatchOfflineId()},ud:!0},a=e("9ZMt");s.default=a.default.component(d)}})); 
 			}); 	require("packages/goods-main/rt/wsc-tee-shop-shop-rest-local/rt/Main.js");
 		__wxRoute = 'packages/goods-main/rt/wsc-tee-shop-shop-top-bar-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/wsc-tee-shop-shop-top-bar-local/rt/Main.js';	define("packages/goods-main/rt/wsc-tee-shop-shop-top-bar-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("YzPz",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{YzPz:function(t,e,s){s.r(e);var o=s("Fcif"),i=s("9ZMt"),h=s("Tewj"),a=s("2wjL"),d=s("zMoS"),r=s("tuFO"),c=s.n(r),n=s("mQXz"),l=s.n(n),p=s("Sh92"),u=s("YeA1"),m=s("OK7I"),w=s.n(m),I=s("kAlr"),f="shopName",g={name:"ShopTopBar",data:()=>({showTopBar:!1,showSwitchBtn:!1,isHideStore:!1,logo:"",customName:"",address:"",kdtId:0,offlineId:0,rootKdtId:"",shopInfo:{},followText:"",isWeb:"web"===i.default.getEnv(),needHideTopBar:!1,unwatchKdtId:null,unwatchofflineId:null,unwatchShop:null,unwatchRootKdtId:null,hideShopTopBarBackIcon:!1,isImmersive:!1,topBarTop:0}),computed:{topBarStyle(){return this.isImmersive?"top: "+this.topBarTop+"px;":""},topBarClass(){return this.isImmersive?"top-bar immersive":"top-bar"},showBack(){},shopTopBarClass(){return{"shop-top-bar":!0,"shop-top-bar--web":this.isWeb}},recordsHref(){var{kdtId:t,shopInfo:e}=this;return 1===e.shopType?c()("/trade/record/index?source=weixin11&kdt_id="+t,"wap",t):c()("/showcase/usercenter?kdt_id="+t,"wap",t)}},created(){this.cachedUserLocation=null,Object(u.b)(this,["showTopBar","needHideTopBar"]),this.unwatchKdtId=this.ctx.watch("kdtId",t=>{var e=this.kdtId;this.kdtId=t,t&&e!==t&&this.updateShowTopBar()}),this.unwatchofflineId=this.ctx.watch("offlineId",t=>{this.offlineId=t,t&&this.updateShowTopBar()}),this.unwatchShop=this.ctx.watch("shop",t=>this.shopInfo=t),this.unwatchRootKdtId=this.ctx.watch("rootKdtId",t=>this.rootKdtId=t),this.fetchFolloText(),h.default.on("onSetImmersive",this.setImmersiveData,this),h.default.trigger("onSetImmersiveReady",!0)},destroyed(){this.unwatchKdtId(),this.unwatchofflineId(),this.unwatchShop(),this.unwatchRootKdtId(),h.default.off("onSetImmersive",this.setImmersiveData,this)},methods:{fetchFolloText(){this.isWeb&&this.ctx.lambdas.getPlatform().then(t=>{if("weixin"===t){var e=Object(d.a)(window._global||{},"mp_account.weixin_account");this.followText=e?"关注":"收藏"}})},updateShowTopBar(){var{kdtId:t,offlineId:e}=this,s=this.$getPageQuery();Object(I.a)(this.kdtId,this.offlineId).then(o=>{t===this.kdtId&&e===this.offlineId&&(this.showTopBar=o.showTopBar,this.ctx.data.showTopBar=o.showTopBar,this.showSwitchBtn=o.showSwitchBtn,this.logo=o.logo,this.address=o.address||"定位失败，请重试",this.isHideStore=o.isHideStore,(o.nameMode||f)===f?this.customName=o.shopName:this.cachedUserLocation?this.customName=this.cachedUserLocation:p.d.getLocation().then(t=>{var{address:e}=t;e.length>16&&(e=e.slice(0,5)+"..."+e.slice(-10)),this.cachedUserLocation=e,this.customName=e}).catch(()=>{this.customName=o.shopName}),this.isWeb&&Object(d.a)(window._global||{},"offlineData.show")&&"1"===Object(d.a)(s,"hq_preview")&&(this.showSwitchBtn=!0))})},onChange(){var t=this.$getPageQuery(),e=this.$getPageRoute(),{kdtId:s}=this;if(this.offlineId)this.handleAddressClick();else{var i=t.umpType||t.ump_type||"",h=t.umpAlias||t.ump_alias||"",d=t.hqKdtId||t.hq_kdt_id||this.rootKdtId||"",r=l()(t||{},"hq_preview"),n=this.isWeb?{ump_type:i,ump_alias:h,hq_kdt_id:d,redirect_url:encodeURIComponent(c()(a.a.add(""+e,r),"h5",s))}:{umpType:i,umpAlias:h,hqKdtId:d,redirectUrl:encodeURIComponent(a.a.add("/"+e,r))};this.ctx.process.invoke("enterShopSelect",Object(o.a)({},n))}},handleAddressClick(){this.ctx.process.invoke("switchMultiStore")},handleSearch(){var t=w()(8),e=this.ctx.logger.getPageSpm()+"~top_bar~0~"+t;this.ctx.logger&&this.ctx.logger.log({et:"click",ei:"search_goods",en:"搜索商品",params:{has_hot_search_keys:0,banner_id:e,s_type:"top_bar"},si:this.kdtId}),this.ctx.dmc.navigate("SearchPage",{banner_id:e})},handleBack(){},handleClickFollowText(){this.ctx.event.emit("fullguide:show",{viewType:"关注"===this.followText?"follow":"fav"})},setImmersiveData(t){var{navHeight:e,status:s}=t;this.isImmersive=s,this.topBarTop=e}},ud:!0};e.default=i.default.component(g)}})); 
 			}); 	require("packages/goods-main/rt/wsc-tee-shop-shop-top-bar-local/rt/Main.js");
 		__wxRoute = 'packages/goods-main/rt/wsc-tee-statcenter-cps-recommend-goods-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/wsc-tee-statcenter-cps-recommend-goods-local/rt/Main.js';	define("packages/goods-main/rt/wsc-tee-statcenter-cps-recommend-goods-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("fAyM",Object.assign({},require("~/v.js").modules,{fAyM:function(e,t,s){s.r(t);var a=s("Fcif"),i=s("9ZMt"),c=s("YeA1"),n=s("US/N"),d=s("AGZf"),r=s("KEq0"),o=s.n(r),h=s("1Uvd"),g={pageNum:1,pageSize:2,bizName:"promotion~cps"},p={props:{wrapperType:{type:String,default:"card"}},data:()=>({kdtId:"",buyerId:"",cpsConfigKey:"",goods:[],visible:!1}),computed:{bannerId(){return this.ctx.logger.getPageSpm()+"~cpsShopRecommend.0~0~"+Object(h.a)(8)}},created(){Object(c.b)(this,["kdtId","buyerId"]),this.cpsConfigKeyUnWatch=this.ctx.watch("cpsConfigKey",e=>{this.cpsConfigKey=e,this.fetch()})},destroyed(){this.cpsConfigKeyUnWatch&&this.cpsConfigKeyUnWatch()},methods:{fetch(){var{cpsConfigKey:e}=this;Object(n.default)({path:"/wscstatcenter/cps/queryCpsConfig.json",method:"GET",data:{params:JSON.stringify({configKeys:[e]})},withCredentials:!0}).then(t=>{if(t[e]){var{enable:s}=JSON.parse(t[e]);s&&this.getRecommendResultData()}}).catch(e=>{Object(d.a)(e.msg||"店铺配置获取失败")})},getRecommendResultData(){Object(n.default)({path:"/wscstatcenter/recommend/getRecommendResultData.json",method:"GET",data:{params:JSON.stringify(Object(a.a)({},g,{kdtId:this.kdtId,buyerId:this.buyerId}))},withCredentials:!0}).then(e=>{var{list:t=[]}=e;this.visible=!0,this.goods=t.map(e=>Object(a.a)({},e,{imageUrl:o()(e.imageUrl,"!300x0.jpg")})),this.ctx.logger&&this.ctx.logger.log({et:"view",ei:"component_view",en:"周边好物入口展示",params:{banner_id:this.bannerId}})}).catch(e=>{this.visible=!1,Object(d.a)(e.msg||"推荐列表获取失败")})},navigateToList(){var e=i.default.getEnv(),t={banner_id:this.bannerId};"web"===e&&(t.kdt_id=this.kdtId),this.ctx.dmc.navigate("CpsGoodsList",t)}},ud:!0};t.default=i.default.component(p)}})); 
 			}); 	require("packages/goods-main/rt/wsc-tee-statcenter-cps-recommend-goods-local/rt/Main.js");
 		__wxRoute = 'packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/coupon';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/coupon.js';	define("packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/coupon.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("1D6G",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{"1D6G":function(e,t,r){r.r(t);var u=r("LbBz"),i={props:{info:Object,customStyle:{type:String,default:""}},data(){return{value:+this.info.value}},computed:{title(){return this.info.title},threshold(){var{threshold:e}=this.info,t=Number(e);return 0===t?"满任意金额可用":"满"+t+"元使用"},couponValidDesc(){return Object(u.a)(this.info)}}},o=r("9ZMt");t.default=o.default.component(i)}})); 
 			}); 	require("packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/coupon.js");
 		__wxRoute = 'packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/note';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/note.js';	define("packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/note.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("36NZ",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{"36NZ":function(t,e,r){r.r(e);var i=r("7dhF"),o={props:{info:Object,layoutConfig:Object,themeColors:Object},data(){var{sizeType:t=0,imageFillStyle:e=1,textStyleType:r=1}=this.layoutConfig;return{isWaterFall:+t===i.h.WATERFALL,bgImg:"background-image: url("+this.info.head_image_url+")",imageFillStyleClass:"recommend-note-banner__img-"+i.b[e],textStyleClass:"bold"===i.j[r]?"title-bold":""}},computed:{title(){return this.info.title},paddingTopStyle(){var{imageRatio:t=1}=this.layoutConfig,e={};if(!this.isWaterFall){var[r,o]=i.c[t].split("-");e="padding-top: "+ +o/+r*100+"%"}return e}},methods:{colorRbg(){if("object"==typeof this.themeColors["main-bg"]||!this.themeColors["main-bg"])return"238,10,36";var t=this.themeColors["main-bg"].toLowerCase().substring(1);if(3===t.length){for(var e="",r=0;r<3;r++)e+=t.substring(r,r+1).concat(t.substring(r,r+1));t=e}for(var i=[],o=0;o<6;o+=2){var s=t.substring(o,o+2);i.push(parseInt("0x"+s))}return i.join(",")}}},s=r("9ZMt");e.default=s.default.component(o)}})); 
 			}); 	require("packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/note.js");
 		__wxRoute = 'packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/goods-layout';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/goods-layout.js';	define("packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/goods-layout.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("XmqT",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{XmqT:function(t,i,e){e.r(i);var s=e("Fcif"),a=e("nqrh"),o=e("9ZMt"),r=e("DXKY"),h=e("YeA1"),n=e("7dhF"),d=e("poDo");var l={name:"CommonGoodsLayout",mixins:[a.a],props:{logger:Object},mounted(){this.observeGoodsView(),this.calculateCouponHeight()},destroyed(){this.stopViewObserver()},data(){return{couponStyle:"",isSwipeLoading:!1,isSwipeLoadFinished:!1,swipeLoadTimes:0,isSupportViewObserver:Object(d.d)(this.logger)}},computed:{isWaterfall(){var{layout:t,sizeType:i}=this;return+t===n.d.SMALL&&+i===n.h.WATERFALL},waterfallListParts(){var{list:t,isWaterfall:i}=this;return i?function(t,i){for(var e=[],s=0;s<t.length;s+=i)for(var a=0;a<i;a++)e[a]||(e[a]=[]),t[s+a]&&e[a].push(t[s+a]);return e}(t,2):t},isSwipeLayout(){return+this.layout===n.d.SWIPE},pageMarginStyle(){var{pageMargin:t,goodsMargin:i}=this,e="-"+i/2+"px";return"padding-left: "+t+"px; padding-right: "+t+"px; margin-left: "+e+"; margin-right: "+e+"; overflow: hidden;"},goodsMarginStyle(){var{goodsMargin:t}=this;return"margin: "+(t/2+"px")+"; "},layoutClass(){var{layout:t=0}=this;return n.e[t]},sizeTypeClass(){var{sizeType:t=0}=this;return n.i[t]},radiusTypeClass(){var{borderRadiusType:t=1}=this;return n.f[t]},containerClass(){return[this.layoutClass,this.widthClass,this.sizeTypeClass].join(" ")}},methods:{isShopRanking(){var{list:t}=this;return t.some(t=>t.show_ranking_info)},observeGoodsView(){this.isSupportViewObserver&&(this.viewObserver=this.logger.viewObserver(this,".cap-goods-layout__item"))},stopViewObserver(){var t;this.isSupportViewObserver&&(null==(t=this.viewObserver)||t.disconnect())},calculateCouponHeight(){var t="web"===o.default.getEnv()?".cap-goods-layout__container .cap-goods-layout__item":".cap-goods-layout__container >>> .cap-goods-layout__item";this.$nextTick(()=>{this.createSelectorQuery().select(t).boundingClientRect(t=>{t&&t.height>0&&(this.couponStyle="height: "+o.default.style.useTpx(t.height)+";")}).exec()})},handleBuyBtnClick(t,i){this.logger.log(Object(d.c)("click_buy",t)),this.$emit("handle-buy",t,i)},handleClickNavigate(t){var{url:i,item_type:e,alias:a,image_url:o,title:r,width:n,height:l,banner_id:u,alg:g,extended_data:c,menber_price:p}=t,{rank_no:v,rank_type:w}=c||{},m={};v&&w&&(m={rank_no:v,rank_type:w}),Object.assign(t,{goods_name:r||"",menberPrice:p||0});var{dmc:f}=Object(h.a)();this.logger.log(Object(d.c)("open_goods",t)),"goods"===e?f.navigate("GoodsDetail",Object(s.a)({alias:a,banner_id:u,alg:g},m),{bizParams:{pageType:"GoodsDetail",alias:a,image:{url:o,width:n,height:l},title:r}}):f.navigate(i)},setSwipeLoadingStatus(t){var{isSwipeLoading:i,isSwipeLoadFinished:e}=t,{swipeLoadMaxTimes:s,swipeLoadTimes:a}=this;this.isSwipeLoading=i,this.isSwipeLoadFinished=a>=s||e},lower(){this.triggerMove=!0},onTouchStart(t){if(this.isSwipeLayout){var{isSwipeLoading:i=!1,isSwipeLoadFinished:e=!1,swipeLoadTimes:s}=this,a=this.swipeLoadMaxTimes||this.swipeLoadMaxTimes;i||e||s>=a?this.isTouchStart=!1:(this.isTouchStart=!0,this.touchStart(t))}},onTouchMove(t){this.isSwipeLayout&&this.isTouchStart&&this.touchMove(t)},onTouchEnd(){if(this.isSwipeLayout){if(this.isTouchStart){this.deltaX>0&&(this.triggerMove=!1),"horizontal"===this.direction&&-this.deltaX>=60&&(this.isSwipeLoading=!0,this.swipeLoadTimes=++this.swipeLoadTimes,r.a.trigger("load-more-"+this.uniqueKey))}this.isTouchStart=!1}},touchStart(t){this.direction="",this.deltaX=0,this.deltaY=0,this.offsetX=0,this.offsetY=0,this.startX=t.touches[0].clientX,this.startY=t.touches[0].clientY},touchMove(t){var i=t.touches[0];this.deltaX=i.clientX-this.startX,this.deltaY=i.clientY-this.startY,this.offsetX=Math.abs(this.deltaX),this.offsetY=Math.abs(this.deltaY),this.direction=this.offsetX>this.offsetY?"horizontal":this.offsetX<this.offsetY?"vertical":""},onCountdownChange(t){this.$emit("tag-info-change",{status:t.status,itemIndex:t.itemIndex})}}};i.default=o.default.component(l)}})); 
 			}); 	require("packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/goods-layout.js");
 		__wxRoute = 'packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/recommend-goods';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/recommend-goods.js';	define("packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/recommend-goods.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("JXQH",Object.assign({},require("~/v.js").modules,{JXQH:function(e,r,t){t.r(r);var o={props:{list:Array,layoutConfig:Object,themeColors:Object,logger:Object},data(){},ud:!0},a=t("9ZMt");r.default=a.default.component(o)}})); 
 			}); 	require("packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/recommend-goods.js");
 		__wxRoute = 'packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/rt/Main.js';	define("packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("+vb3",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"+vb3":function(e,t,a){a.r(t);var i=a("Fcif"),s=a("9ZMt"),o=a("YeA1"),r=a("mztD"),n=a("1Uvd"),m=a("zMoS"),h=a("US/N"),d=a("2wjL"),g=a("poDo"),c=a("7dhF"),l=a("w4n3"),u=a.n(l),p=a("PIyU"),b=getApp(),f={props:{defaultPageSize:Number,totalPageNum:{type:Number,default:1},useLoadMore:{type:Boolean,default:!1}},data(){return{isOpen:!1,loading:!1,finished:!1,recommendList:[],title:"更多精选商品",bizName:"",pageNum:1,pageSize:this.defaultPageSize||20,kdtId:"",layoutConfig:{layout:1},requestExtraParams:"",componentIndex:0,componentSign:"recService",pageRandomNumber:Object(n.a)(8),themeCSS:"",themeColors:{},offlineId:0,buyerId:0,logger:this.ctx.logger,extraParams:{},isControlRecommendShow:!1,enableShow:!1,miniprogram:{}}},computed:{isShow(){var{isControlRecommendShow:e,enableShow:t,recommendList:a,isOpen:i}=this;return e?t&&i&&a.length>0:i&&a.length>0}},created(){b.waitForEnterShop().then(()=>{this.initData()})},destroyed(){this.pageSizeWatch&&this.pageSizeWatch(),this.layoutConfigWatch&&this.layoutConfigWatch(),this.unwatchBizname&&this.unwatchBizname()},methods:{initData(){Object(o.b)(this,["title","kdtId","requestExtraParams","themeColors","themeCSS","offlineId","buyerId","extraParams","isControlRecommendShow","enableShow","miniprogram"]),this.unwatchBizname=this.ctx.watch("bizName",e=>{this.bizName=e,this.bizName&&this.getData()}),this.pageSizeWatch=this.ctx.watch("pageSize",e=>{"number"==typeof e&&(this.pageSize!==e&&this.getData(),this.pageSize=e)}),this.layoutConfigWatch=this.ctx.watch("layoutConfig",e=>{this.layoutConfig=Object(i.a)({},this.layoutConfig,e||{})})},async getIsOpen(){var e,{bizName:t}=this;return"g~bottom"===t?Promise.resolve({isOpen:!0}):null!=(e=this.miniprogram)&&e.isTTApp?Promise.resolve({isOpen:!1}):Object(h.default)({method:"post",path:"/wsctrade/recommend-config.json",data:{bizName:t},withCredentials:!0})},async getData(){var{isOpen:e=!1}=await this.getIsOpen();this.isOpen=e,this.fetchList()},fetchList(){if(this.isOpen){var{pageNum:e,pageSize:t,bizName:a,kdtId:o,requestExtraParams:n,extraParams:l,title:b}=this;Object(h.default)({path:"/wscstatcenter/recommend/getRecommendResultData.json",data:{params:JSON.stringify({kdtId:o,pageNum:e,pageSize:t,bizName:a,buyerId:this.buyerId,extraParams:Object(i.a)({extraRecs:n,isMini:"web"!==s.default.getEnv(),storeId:this.offlineId,uuid:Object(m.a)(this.ctx.logger.getLogParams(),"user.uuid")},l)})},withCredentials:!0}).then(a=>{var{list:s,hasMore:o}=a;if((s=u()(s)).forEach((a,s)=>{var o=s+(e-1)*t,n=this.getBannerId(o),{rank_type:m,rank_no:h}=a.extended_data||{},l=a.algs,u={};m&&h&&(u={rank_type:m,rank_no:h});var f=Object(i.a)({item_id:a.id,item_type:a.item_type||"goods",banner_id:n,alg:l,recommend_name:b||"更多精选商品",component:this.componentSign},u);"coupon"===a.item_type&&(a.url=c.k.coupon+"?activityId="+a.activity_id),"note"===a.item_type&&(a.url=c.k.note+"?noteAlias="+a.note_alias),"goods"===a.item_type&&(a.url=c.k.goods+"?alias="+a.alias),a.url=d.a.add(a.url,Object(i.a)({alg:l,banner_id:n},u)),a.banner_id=n,a.alg=l,g.a[a.item_type]&&(f=g.a[a.item_type](a,f)),a.image_url=Object(r.a)(a.image_url,"!400x0.jpg"),a.loggerParams=JSON.stringify(Object(g.c)("view",f)),a.capCardOpts=Object(p.a)(a,this.layoutConfig)}),this.useLoadMore?this.recommendList=[...this.recommendList,...s]:this.recommendList=[...s],this.ctx.event.emit("loadSuccess",s),!Object(g.d)(this.ctx.logger)){var n=s.map(e=>JSON.parse(e.loggerParams).params||{});this.ctx.logger.log(Object(g.c)("view",{view_objs:n}))}(!o||s.length<t||this.pageNum>=this.totalPageNum)&&(this.loading=!1,this.finished=!0)})}else this.finished=!0},getBannerId(e){var{pageRandomNumber:t,componentIndex:a}=this;return this.ctx.logger.getPageSpm()+"~"+this.componentSign+"."+(a+1)+"~"+e+"~"+t},onLoad(){this.useLoadMore&&(this.pageNum++,this.fetchList())}}};t.default=s.default.component(f)}})); 
 			}); 	require("packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/rt/Main.js");
 		__wxRoute = 'packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/widgets/rt/RecommendGoodsTitle';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/widgets/rt/RecommendGoodsTitle.js';	define("packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/widgets/rt/RecommendGoodsTitle.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("MWcg",Object.assign({},require("~/v.js").modules,{MWcg:function(e,r,t){t.r(r);var n={name:"recommend-goods-title",props:{recommendTitle:String},ud:!0},o=t("9ZMt");r.default=o.default.component(n)}})); 
 			}); 	require("packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/widgets/rt/RecommendGoodsTitle.js");
 		__wxRoute = 'packages/goods-main/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-main/index.js';	define("packages/goods-main/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
Page({}) 
 			}); 	require("packages/goods-main/index.js");
 	