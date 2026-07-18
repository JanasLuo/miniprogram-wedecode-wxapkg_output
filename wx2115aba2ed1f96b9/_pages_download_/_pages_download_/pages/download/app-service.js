/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx1=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx1:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx1 || [];
function gz$gwx1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_1)return __WXML_GLOBAL__.ops_cached.$gwx1_1
__WXML_GLOBAL__.ops_cached.$gwx1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShowDownloadHeader']])
Z([3,'download-header data-v-43009572'])
Z([3,'attr data-v-43009572'])
Z([[6],[[7],[3,'sourceBaseInfo']],[3,'isShowCopyRightIcon']])
Z([[2,'>'],[[6],[[7],[3,'sourceBaseInfo']],[3,'rating']],[1,0]])
Z(z[4])
Z(z[4])
Z([3,'__l'])
Z([3,'data-v-43009572'])
Z([[6],[[7],[3,'sourceBaseInfo']],[3,'description']])
Z([3,'32e8cfa2-1'])
Z([[2,'!=='],[[7],[3,'picUrl']],[1,'']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_1);return __WXML_GLOBAL__.ops_cached.$gwx1_1
}
function gz$gwx1_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_2)return __WXML_GLOBAL__.ops_cached.$gwx1_2
__WXML_GLOBAL__.ops_cached.$gwx1_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'download data-v-0f961a78'])
Z([3,'backPage'])
Z([3,'__l'])
Z([3,'__e'])
Z([3,' '])
Z([3,'data-v-0f961a78'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^backPage']],[[4],[[5],[[4],[[5],[1,'backPage']]]]]]]]])
Z([1,true])
Z(z[7])
Z([3,'download'])
Z(z[7])
Z([3,'75fb05c2-1'])
Z(z[2])
Z(z[5])
Z([[7],[3,'picUrl']])
Z([[7],[3,'sourceAuthorInfo']])
Z([[7],[3,'sourceBaseInfo']])
Z([3,'75fb05c2-2'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'sourcePreview']],[[6],[[7],[3,'sourcePreview']],[3,'previewPicList']]],[[2,'>'],[[6],[[6],[[7],[3,'sourcePreview']],[3,'previewPicList']],[3,'length']],[1,0]]])
Z([3,'preview-alert-block data-v-0f961a78'])
Z([[2,'!'],[[7],[3,'isLoginStatus']]])
Z([[7],[3,'isLoginStatus']])
Z(z[3])
Z([3,'preview-alert-area data-v-0f961a78'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'previewContentPic']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'>'],[[6],[[7],[3,'sourcePreview']],[3,'residueNum']],[1,0]])
Z(z[18])
Z([[2,'>'],[[6],[[7],[3,'listData']],[3,'length']],[1,0]])
Z([3,'index'])
Z([3,'items'])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z(z[28])
Z([3,'data-report data-v-0f961a78'])
Z([[2,'?:'],[[6],[[6],[[6],[[7],[3,'items']],[3,'$orig']],[3,'report_data']],[3,'eventClick']],[[6],[[7],[3,'items']],[3,'g1']],[1,'']])
Z([[7],[3,'currentPageId']])
Z([3,'downloadRecommendExpo'])
Z([[6],[[7],[3,'items']],[3,'$orig']])
Z([[2,'?:'],[[6],[[6],[[6],[[7],[3,'items']],[3,'$orig']],[3,'report_data']],[3,'urlParams']],[[6],[[7],[3,'items']],[3,'g2']],[1,'']])
Z([3,'1003.2020.3001.6996'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'/pages/download/index?sourceAuthor\x3d'],[[6],[[6],[[7],[3,'items']],[3,'$orig']],[3,'user_name']]],[1,'\x26sourceId\x3d']],[[6],[[6],[[7],[3,'items']],[3,'$orig']],[3,'id']]])
Z([[2,'?:'],[[6],[[6],[[6],[[7],[3,'items']],[3,'$orig']],[3,'report_data']],[3,'eventView']],[[6],[[7],[3,'items']],[3,'g0']],[1,'']])
Z(z[3])
Z([3,'item data-v-0f961a78'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'goDetail']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'listData']],[1,'']],[[7],[3,'index']]]]]]]]]]]]]]]])
Z(z[2])
Z([3,'title data-v-0f961a78'])
Z([[6],[[6],[[7],[3,'items']],[3,'$orig']],[3,'nTitle']])
Z(z[7])
Z([[7],[3,'parserTagStyle']])
Z([[2,'+'],[1,'75fb05c2-3-'],[[7],[3,'index']]])
Z(z[2])
Z([3,'desc data-v-0f961a78'])
Z([[6],[[6],[[7],[3,'items']],[3,'$orig']],[3,'nDesc']])
Z(z[7])
Z(z[48])
Z([[2,'+'],[1,'75fb05c2-4-'],[[7],[3,'index']]])
Z([[2,'=='],[[7],[3,'index']],[1,4]])
Z([[2,'&&'],[[2,'>'],[[7],[3,'allCommentCount']],[1,0]],[[7],[3,'hotCommentList']]])
Z(z[2])
Z(z[3])
Z(z[5])
Z([[7],[3,'allCommentCount']])
Z([[7],[3,'hotCommentList']])
Z([[4],[[5],[[4],[[5],[[5],[1,'^commentSuccess']],[[4],[[5],[[4],[[5],[1,'commentSuccess']]]]]]]]])
Z([[7],[3,'sourceAuthor']])
Z([[7],[3,'sourceId']])
Z([3,'75fb05c2-6'])
Z([[7],[3,'isToastShow']])
Z([[7],[3,'showFooter']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'showFooter']],[[7],[3,'sourceId']]],[[7],[3,'flag']]],[[2,'||'],[[7],[3,'leftBtnInfo']],[[7],[3,'rightBtnInfo']]]])
Z(z[2])
Z(z[3])
Z(z[3])
Z(z[3])
Z(z[3])
Z(z[5])
Z([[7],[3,'commentStatus']])
Z([[7],[3,'commentStatusDesc']])
Z([[4],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^showAlertBlock']],[[4],[[5],[[4],[[5],[1,'showAlertBlock']]]]]]]],[[4],[[5],[[5],[1,'^clearAlertBlock']],[[4],[[5],[[4],[[5],[1,'clearAlertBlock']]]]]]]],[[4],[[5],[[5],[1,'^reloadDownloadDetail']],[[4],[[5],[[4],[[5],[1,'reloadDownloadDetail']]]]]]]],[[4],[[5],[[5],[1,'^commentSuccess']],[[4],[[5],[[4],[[5],[1,'commentSuccess']]]]]]]]])
Z([[7],[3,'fileSize']])
Z([[7],[3,'flag']])
Z([[7],[3,'jumpPageUrl']])
Z([[7],[3,'leftBtnInfo']])
Z([[7],[3,'rightBtnInfo']])
Z(z[65])
Z([3,'75fb05c2-7'])
Z([[7],[3,'showLoginModal']])
Z(z[2])
Z(z[3])
Z(z[3])
Z(z[3])
Z(z[3])
Z(z[5])
Z([[4],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^loginMarkLoginSuccess']],[[4],[[5],[[4],[[5],[1,'loginSuccessForLoginMark']]]]]]]],[[4],[[5],[[5],[1,'^loginMarkLoginFail']],[[4],[[5],[[4],[[5],[1,'loginMarkForLoginFail']]]]]]]],[[4],[[5],[[5],[1,'^closeLoginMarkModal']],[[4],[[5],[[4],[[5],[1,'closeLoginMarkModal']]]]]]]],[[4],[[5],[[5],[1,'^reserveForm']],[[4],[[5],[[4],[[5],[1,'reserveLive']]]]]]]]])
Z([3,'75fb05c2-8'])
Z([[7],[3,'privacyConfirmModalShow']])
Z(z[2])
Z(z[5])
Z([3,'75fb05c2-10'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_2);return __WXML_GLOBAL__.ops_cached.$gwx1_2
}
function gz$gwx1_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_3)return __WXML_GLOBAL__.ops_cached.$gwx1_3
__WXML_GLOBAL__.ops_cached.$gwx1_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'express data-v-22b44106'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'iSinfo']]],[[7],[3,'limit']]])
Z([[2,'&&'],[[7],[3,'iSinfo']],[[7],[3,'limit']]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_3);return __WXML_GLOBAL__.ops_cached.$gwx1_3
}
__WXML_GLOBAL__.ops_set.$gwx1=z;
__WXML_GLOBAL__.ops_init.$gwx1=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/download/download-header.wxml','./pages/download/index.wxml','./pages/download/text-expandsion.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',1,e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',2,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,3,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(fE,hG)
if(_oz(z,4,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(fE,oH)
if(_oz(z,5,e,s,gg)){oH.wxVkey=1
}
var cI=_v()
_(fE,cI)
if(_oz(z,6,e,s,gg)){cI.wxVkey=1
}
cF.wxXCkey=1
hG.wxXCkey=1
oH.wxXCkey=1
cI.wxXCkey=1
_(xC,fE)
var oJ=_mz(z,'text-expandsion',['bind:__l',7,'class',1,'text',2,'vueId',3],[],e,s,gg)
_(xC,oJ)
var oD=_v()
_(xC,oD)
if(_oz(z,11,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx1_2()
var aL=_n('view')
_rz(z,aL,'class',0,e,s,gg)
var oV=_mz(z,'header-bar',['backName',1,'bind:__l',1,'bind:backPage',2,'centerText',3,'class',4,'data-event-opts',5,'isSearchBox',6,'isShowBack',7,'pagename',8,'showHomeBtn',9,'vueId',10],[],e,s,gg)
_(aL,oV)
var cW=_mz(z,'download-header',['bind:__l',12,'class',1,'picUrl',2,'sourceAuthorInfo',3,'sourceBaseInfo',4,'vueId',5],[],e,s,gg)
_(aL,cW)
var tM=_v()
_(aL,tM)
if(_oz(z,18,e,s,gg)){tM.wxVkey=1
var oX=_n('view')
_rz(z,oX,'class',19,e,s,gg)
var lY=_v()
_(oX,lY)
if(_oz(z,20,e,s,gg)){lY.wxVkey=1
}
else{lY.wxVkey=2
var aZ=_v()
_(lY,aZ)
if(_oz(z,21,e,s,gg)){aZ.wxVkey=1
var t1=_mz(z,'view',['catchtap',22,'class',1,'data-event-opts',2],[],e,s,gg)
var e2=_v()
_(t1,e2)
if(_oz(z,25,e,s,gg)){e2.wxVkey=1
}
e2.wxXCkey=1
_(aZ,t1)
}
aZ.wxXCkey=1
}
lY.wxXCkey=1
_(tM,oX)
}
var eN=_v()
_(aL,eN)
if(_oz(z,26,e,s,gg)){eN.wxVkey=1
}
var bO=_v()
_(aL,bO)
if(_oz(z,27,e,s,gg)){bO.wxVkey=1
var b3=_v()
_(bO,b3)
var o4=function(o6,x5,f7,gg){
var h9=_mz(z,'view',['class',32,'data-report-click',1,'data-report-currentpageid',2,'data-report-eventkey',3,'data-report-item',4,'data-report-query',5,'data-report-spm',6,'data-report-url',7,'data-report-view',8],[],o6,x5,gg)
var cAB=_mz(z,'view',['catchtap',41,'class',1,'data-event-opts',2],[],o6,x5,gg)
var oBB=_mz(z,'parser',['bind:__l',44,'class',1,'html',2,'showWithAnimation',3,'tagStyle',4,'vueId',5],[],o6,x5,gg)
_(cAB,oBB)
var lCB=_mz(z,'parser',['bind:__l',50,'class',1,'html',2,'showWithAnimation',3,'tagStyle',4,'vueId',5],[],o6,x5,gg)
_(cAB,lCB)
_(h9,cAB)
var o0=_v()
_(h9,o0)
if(_oz(z,56,o6,x5,gg)){o0.wxVkey=1
}
o0.wxXCkey=1
_(f7,h9)
return f7
}
b3.wxXCkey=4
_2z(z,30,o4,e,s,gg,b3,'items','index','index')
}
var oP=_v()
_(aL,oP)
if(_oz(z,57,e,s,gg)){oP.wxVkey=1
var aDB=_mz(z,'comment-block',['bind:__l',58,'bind:commentSuccess',1,'class',2,'commentCount',3,'commentList',4,'data-event-opts',5,'sourceAuthor',6,'sourceId',7,'vueId',8],[],e,s,gg)
_(oP,aDB)
}
var xQ=_v()
_(aL,xQ)
if(_oz(z,67,e,s,gg)){xQ.wxVkey=1
}
var oR=_v()
_(aL,oR)
if(_oz(z,68,e,s,gg)){oR.wxVkey=1
}
var fS=_v()
_(aL,fS)
if(_oz(z,69,e,s,gg)){fS.wxVkey=1
var tEB=_mz(z,'footer-bar',['bind:__l',70,'bind:clearAlertBlock',1,'bind:commentSuccess',2,'bind:reloadDownloadDetail',3,'bind:showAlertBlock',4,'class',5,'commentStatus',6,'commentStatusDesc',7,'data-event-opts',8,'fileSize',9,'flag',10,'jumpPageUrl',11,'leftBtnInfo',12,'rightBtnInfo',13,'sourceId',14,'vueId',15],[],e,s,gg)
_(fS,tEB)
}
var cT=_v()
_(aL,cT)
if(_oz(z,86,e,s,gg)){cT.wxVkey=1
var eFB=_mz(z,'login-modal',['bind:__l',87,'bind:closeLoginMarkModal',1,'bind:loginMarkLoginFail',2,'bind:loginMarkLoginSuccess',3,'bind:reserveForm',4,'class',5,'data-event-opts',6,'vueId',7],[],e,s,gg)
_(cT,eFB)
}
var hU=_v()
_(aL,hU)
if(_oz(z,95,e,s,gg)){hU.wxVkey=1
var bGB=_mz(z,'privacy-confirm',['bind:__l',96,'class',1,'vueId',2],[],e,s,gg)
_(hU,bGB)
}
tM.wxXCkey=1
eN.wxXCkey=1
bO.wxXCkey=1
bO.wxXCkey=3
oP.wxXCkey=1
oP.wxXCkey=3
xQ.wxXCkey=1
oR.wxXCkey=1
fS.wxXCkey=1
fS.wxXCkey=3
cT.wxXCkey=1
cT.wxXCkey=3
hU.wxXCkey=1
hU.wxXCkey=3
_(r,aL)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx1_3()
var xIB=_n('view')
_rz(z,xIB,'class',0,e,s,gg)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,1,e,s,gg)){oJB.wxVkey=1
}
var fKB=_v()
_(xIB,fKB)
if(_oz(z,2,e,s,gg)){fKB.wxVkey=1
}
oJB.wxXCkey=1
fKB.wxXCkey=1
_(r,xIB)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['pages/download/download-header.json'] = {"component":true,"usingComponents":{"header-bar":"/components/common/header/header-bar","text-expandsion":"/pages/download/text-expandsion","login-modal":"/components/wx-login-components/login-model/model","mescroll-body":"/components/common/mescroll-uni/mescroll-body","mescroll-uni":"/components/common/mescroll-uni/mescroll-uni","privacy-confirm":"/components/privacy-components/privacy-confirm/privacy-confirm"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/download/download-header.wxml'] = [$gwx1, './pages/download/download-header.wxml'];else __wxAppCode__['pages/download/download-header.wxml'] = $gwx1( './pages/download/download-header.wxml' );
		__wxAppCode__['pages/download/index.json'] = {"usingComponents":{"header-bar":"/components/common/header/header-bar","footer-bar":"/components/download/index/footerBar","parser":"/components/common/jyf-parser/jyf-parser","download-header":"/pages/download/download-header","comment-block":"/components/download/comment/comment-block","mp-html":"/components/mp-html-bd/mp-html","login-modal":"/components/wx-login-components/login-model/model","mescroll-body":"/components/common/mescroll-uni/mescroll-body","mescroll-uni":"/components/common/mescroll-uni/mescroll-uni","privacy-confirm":"/components/privacy-components/privacy-confirm/privacy-confirm"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/download/index.wxml'] = [$gwx1, './pages/download/index.wxml'];else __wxAppCode__['pages/download/index.wxml'] = $gwx1( './pages/download/index.wxml' );
		__wxAppCode__['pages/download/text-expandsion.json'] = {"component":true,"usingComponents":{"login-modal":"/components/wx-login-components/login-model/model","mescroll-body":"/components/common/mescroll-uni/mescroll-body","mescroll-uni":"/components/common/mescroll-uni/mescroll-uni","privacy-confirm":"/components/privacy-components/privacy-confirm/privacy-confirm"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/download/text-expandsion.wxml'] = [$gwx1, './pages/download/text-expandsion.wxml'];else __wxAppCode__['pages/download/text-expandsion.wxml'] = $gwx1( './pages/download/text-expandsion.wxml' );
	
	__wxRoute = 'pages/download/download-header';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/download/download-header.js';	define("pages/download/download-header.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/download/download-header"],{"05e6":function(e,o,t){t.r(o);var n=t("2c13"),a=t.n(n);for(var c in n)"default"!==c&&function(e){t.d(o,e,(function(){return n[e]}))}(c);o.default=a.a},"2c13":function(e,o,t){(function(e){Object.defineProperty(o,"__esModule",{value:!0}),o.default=void 0;var n=function(e){return e&&e.__esModule?e:{default:e}}(t("e928"));var a={props:{sourceBaseInfo:{type:Object,default:function(){return{}}},sourceAuthorInfo:{type:Object,default:function(){return{}}},picUrl:{type:String,default:""}},components:{headerBar:function(){Promise.all([t.e("common/vendor"),t.e("components/common/header/header-bar")]).then(function(){return resolve(t("8bfc"))}.bind(null,t)).catch(t.oe)},textExpandsion:function(){t.e("pages/download/text-expandsion").then(function(){return resolve(t("e889"))}.bind(null,t)).catch(t.oe)}},data:function(){return{isFavorite:!1}},computed:{isShowDownloadHeader:function(){return Object.keys(this.sourceBaseInfo).length>0}},watch:{sourceBaseInfo:{handler:function(e,o){if(Object.keys(e).length>0){if(!this.validUserLoginStatus(0,!1))return void(getApp().globalData.loginModalTitle="登录后收藏精彩内容～");this.checkFavorite()}},immediate:!0,deep:!0}},methods:{jumpVipBuyPage:function(){var o={bd_download_detail_id:this.sourceBaseInfo.sourceId};this.$csdn.report(this.$reportEventList.downloadBannerClick,o,this.$parent),e.navigateTo({url:"/pages/vip/index"})},clickFavorite:function(){var e={bd_download_detail_id:this.sourceBaseInfo.sourceId};this.$csdn.report(this.$reportEventList.downloadCollectClick,e,this.$parent),this.isFavorite?this.cancelFavorite():this.addFavorite()},addFavorite:function(){var o=this;if(this.validUserLoginStatus(5,!0,this.$reportEventList.downloadCollectClick)){var t=this.sourceBaseInfo,a=t.sourceAuthor,c=t.sourceId,r={username:getApp().globalData.username,url:"https://download.csdn.net/download/".concat(a,"/").concat(c),title:this.sourceBaseInfo.title,source:"DOWNLOAD",author:this.sourceBaseInfo.sourceAuthor,sourceId:this.sourceBaseInfo.sourceId};n.default.doFavorate({data:r,header:{}}).then((function(t){null!=t&&200===t.code?200===t.code&&(o.isFavorite=!0,e.showToast({title:"收藏成功",duration:1500,icon:"none"})):e.showToast({title:null==t||void 0===t.msg||null===t.msg||""===t.msg?"网络波动，请重试":t.msg,duration:1500,icon:"none"})})).catch((function(e){console.log(e)}))}else getApp().globalData.loginModalTitle="登录后收藏精彩内容～"},cancelFavorite:function(){var o=this,t={username:getApp().globalData.username,source:"DOWNLOAD",sourceId:this.sourceBaseInfo.sourceId};n.default.cancelFavorite({data:t,header:{}}).then((function(t){null!=t&&200===t.code?200===t.code&&(o.isFavorite=!1,e.showToast({title:"取消收藏成功",duration:1500,icon:"none"})):e.showToast({title:null==t||void 0===t.msg||null===t.msg||""===t.msg?"网络波动，请重试":t.msg,duration:1500,icon:"none"})})).catch((function(e){console.log(e)}))},checkFavorite:function(){var o=this,t={username:getApp().globalData.username,sourceIds:this.sourceBaseInfo.sourceId,source:"DOWNLOAD"};n.default.checkFavorite({data:t,header:{}}).then((function(t){null!=t&&200===t.code?200===t.code&&(o.isFavorite=t.data[o.sourceBaseInfo.sourceId]):e.showToast({title:null==t||void 0===t.msg||null===t.msg||""===t.msg?"网络波动，请重试":t.msg,duration:1500,icon:"none"})})).catch((function(e){console.log(e)}))}}};o.default=a}).call(this,t("543d").default)},8258:function(e,o,t){var n=t("d0e8");t.n(n).a},"9acd":function(e,o,t){t.r(o);var n=t("b93d"),a=t("05e6");for(var c in a)"default"!==c&&function(e){t.d(o,e,(function(){return a[e]}))}(c);t("8258");var r=t("f0c5"),i=Object(r.a)(a.default,n.b,n.c,!1,null,"43009572",null,!1,n.a,void 0);o.default=i.exports},b93d:function(e,o,t){t.d(o,"b",(function(){return n})),t.d(o,"c",(function(){return a})),t.d(o,"a",(function(){}));var n=function(){this.$createElement;this._self._c},a=[]},d0e8:function(e,o,t){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/download/download-header-create-component",{"pages/download/download-header-create-component":function(e,o,t){t("543d").createComponent(t("9acd"))}},[["pages/download/download-header-create-component"]]]); 
 			}); 	require("pages/download/download-header.js");
 		__wxRoute = 'pages/download/text-expandsion';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/download/text-expandsion.js';	define("pages/download/text-expandsion.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/download/text-expandsion"],{"24fd":function(n,t,e){(function(n){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var e={props:{text:{type:String,default:""}},data:function(){return{iSinfo:!1,limit:!1}},methods:{showinfo:function(){this.iSinfo=!this.iSinfo}},mounted:function(){var t=this;n.createSelectorQuery().in(this).select(".info").boundingClientRect((function(n){t.limit=Math.round(n.height/24)>4})).exec()}};t.default=e}).call(this,e("543d").default)},"8b4c":function(n,t,e){e.d(t,"b",(function(){return o})),e.d(t,"c",(function(){return a})),e.d(t,"a",(function(){}));var o=function(){this.$createElement;this._self._c},a=[]},"9d03":function(n,t,e){var o=e("efa2");e.n(o).a},e889:function(n,t,e){e.r(t);var o=e("8b4c"),a=e("fdbc");for(var i in a)"default"!==i&&function(n){e.d(t,n,(function(){return a[n]}))}(i);e("9d03");var c=e("f0c5"),f=Object(c.a)(a.default,o.b,o.c,!1,null,"22b44106",null,!1,o.a,void 0);t.default=f.exports},efa2:function(n,t,e){},fdbc:function(n,t,e){e.r(t);var o=e("24fd"),a=e.n(o);for(var i in o)"default"!==i&&function(n){e.d(t,n,(function(){return o[n]}))}(i);t.default=a.a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/download/text-expandsion-create-component",{"pages/download/text-expandsion-create-component":function(n,t,e){e("543d").createComponent(e("e889"))}},[["pages/download/text-expandsion-create-component"]]]); 
 			}); 	require("pages/download/text-expandsion.js");
 		__wxRoute = 'pages/download/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/download/index.js';	define("pages/download/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/download/index"],{2142:function(e,t,o){o.r(t);var n=o("614f"),a=o("3169");for(var r in a)"default"!==r&&function(e){o.d(t,e,(function(){return a[e]}))}(r);o("fbde");var i=o("f0c5"),s=Object(i.a)(a.default,n.b,n.c,!1,null,"0f961a78",null,!1,n.a,void 0);t.default=s.exports},3169:function(e,t,o){o.r(t);var n=o("38d6"),a=o.n(n);for(var r in n)"default"!==r&&function(e){o.d(t,e,(function(){return n[e]}))}(r);t.default=a.a},"38d6":function(e,t,o){(function(e){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var n=s(o("e928")),a=s(o("2296")),r=(o("e4cc"),s(o("f06b"))),i=o("1b10");function s(e){return e&&e.__esModule?e:{default:e}}function l(e,t){var o;if("undefined"==typeof Symbol||null==e[Symbol.iterator]){if(Array.isArray(e)||(o=function(e,t){if(e){if("string"==typeof e)return u(e,t);var o=Object.prototype.toString.call(e).slice(8,-1);return"Object"===o&&e.constructor&&(o=e.constructor.name),"Map"===o||"Set"===o?Array.from(e):"Arguments"===o||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o)?u(e,t):void 0}}(e))||t&&e&&"number"==typeof e.length){o&&(e=o);var n=0,a=function(){};return{s:a,n:function(){return n>=e.length?{done:!0}:{done:!1,value:e[n++]}},e:function(e){throw e},f:a}}throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}var r,i=!0,s=!1;return{s:function(){o=e[Symbol.iterator]()},n:function(){var e=o.next();return i=e.done,e},e:function(e){s=!0,r=e},f:function(){try{i||null==o.return||o.return()}finally{if(s)throw r}}}}function u(e,t){(null==t||t>e.length)&&(t=e.length);for(var o=0,n=new Array(t);o<t;o++)n[o]=e[o];return n}function c(e,t,o){return t in e?Object.defineProperty(e,t,{value:o,enumerable:!0,configurable:!0,writable:!0}):e[t]=o,e}var d={mixins:[r.default],components:{headerBar:function(){Promise.all([o.e("common/vendor"),o.e("components/common/header/header-bar")]).then(function(){return resolve(o("8bfc"))}.bind(null,o)).catch(o.oe)},footerBar:function(){Promise.all([o.e("common/vendor"),o.e("components/download/index/footerBar")]).then(function(){return resolve(o("7c61"))}.bind(null,o)).catch(o.oe)},parser:function(){Promise.all([o.e("common/vendor"),o.e("components/common/jyf-parser/jyf-parser")]).then(function(){return resolve(o("0f5f"))}.bind(null,o)).catch(o.oe)},downloadHeader:function(){o.e("pages/download/download-header").then(function(){return resolve(o("9acd"))}.bind(null,o)).catch(o.oe)},commentBlock:function(){o.e("components/download/comment/comment-block").then(function(){return resolve(o("c946"))}.bind(null,o)).catch(o.oe)},mpHtml:function(){Promise.all([o.e("common/vendor"),o.e("components/mp-html-bd/mp-html")]).then(function(){return resolve(o("9f1c3"))}.bind(null,o)).catch(o.oe)}},data:function(){var e;return c(e={sourcePreview:null,sourceBaseInfo:{},sourceAuthorInfo:{},bottomSafeHigh:null,jumpPageUrl:null,leftBtnInfo:null,rightBtnInfo:null,flag:null,fileSize:null,showFooter:!1,sourceAuthor:"",sourceId:"",listData:[],parserTagStyle:{em:"font-style:normal;color: #FC5531; "},tagStyle:{p:"overflow:scroll;font-size: 16px;font-weight: 400;margin: 16px 0 16px;line-height: 28px; word-break: break-all;",table:"display: table;width: 100%;text-align: center;border-collapse: collapse;",th:"font-size: 12px;font-weight: 700;background-color: #eff3f5;border: 1px solid #ddd;padding: 5px;",tr:"color: #4f4f4f;word-break: normal!important;border-top: 1px solid #ddd;background-color: #fff;",td:"font-size: 12px !important;color: #4f4f4f;word-break: normal!important;border: 1px solid #ddd;padding: 8px;",blockquote:"border-left: 8px solid #dddfe4;background: #eef0f4;display: block;padding: 0 16px 0;margin: 0 0 24px;overflow: auto;word-wrap: normal;word-break: normal;",code:"position:relative;"},isToastShow:!1,isErrorShow:!1,toastContent:"提示文字"},"sourceBaseInfo",{}),c(e,"commonConfig",null),c(e,"hotCommentList",null),c(e,"allCommentCount",null),c(e,"commentStatus",null),c(e,"commentStatusDesc",null),c(e,"picUrl",""),c(e,"isLoginStatus",!1),e},onLoad:function(e){console.log("download index onload : ",e),e&&e.sourceAuthor&&e.sourceId&&(this.sourceAuthor=e.sourceAuthor,this.sourceId=+e.sourceId),this.iPhonePaddingBottomAreaPX=getApp().globalData.iPhonePaddingBottomAreaPX;var t={bd_download_detail_id:this.sourceId};this.$csdn.report(this.$reportEventList.downloadBannerExpo,t,this),this.bottomSafeHigh=getApp().globalData.iPhonePaddingBottomAreaPX,getApp().globalData.loginModalTitle="登录之后浏览更方便哦～"},onShow:function(){this.isLoginStatus=getApp().globalData.userLoginStatus,this.getInfo()},onShareAppMessage:function(){var e={title:this.sourceBaseInfo.title,content:this.sourceBaseInfo.description,path:"/pages/download/index?sourceId="+this.sourceBaseInfo.sourceId+"&sourceAuthor="+this.sourceBaseInfo.sourceAuthor,imageUrl:getApp().globalData.shareIcon},t={bd_download_detail_id:this.sourceBaseInfo.sourceId};return this.$csdn.report(this.$reportEventList.downloadDetailShareClick,t,this),e},methods:{backPage:function(){this.$csdn.back()},autoLoginSuccess:function(){this.isLoginStatus=!0,this.getInfo()},loadVipConfigInfoSuccess:function(){this.jumpPageUrl=getApp().globalData.communityConfigInfo&&getApp().globalData.communityConfigInfo.communityminiapp?getApp().globalData.communityConfigInfo.communityminiapp.downloadRightBtnJumpUrl:"",console.log("this.jumpPageUrl ==> ",this.jumpPageUrl)},previewContentPic:function(){this.$csdn.report(this.$reportEventList.bdDownloadContentPreviewClick,{},this),this.validUserLoginStatus(33,!0,this.$reportEventList.bdDownloadContentPreviewClick)?this.sourcePreview&&this.sourcePreview.previewPicList&&0!=this.sourcePreview.previewPicList.length&&e.previewImage({urls:this.sourcePreview.previewPicList}):getApp().globalData.loginModalTitle="登录后下载可阅读完整内容～"},getInfo:function(){var t=this;n.default.getDownloadDetail({data:{sourceAuthor:this.sourceAuthor,sourceId:this.sourceId},header:{}}).then((function(o){if(null==o||200!==o.code)return e.showToast({title:null==o||void 0===o.msg||null===o.msg||""===o.msg?"网络波动，请重试":o.msg,duration:3e3,icon:"none"}),void setTimeout((function(){t.$csdn.back()}),3e3);if(1==o.data.isHtml||!o.data.sourceBaseInfo)return t.$csdn.showToast("该资源已下架，将在3秒后返回！",3e3),void setTimeout((function(){t.$csdn.back()}),3e3);if(t.sourceBaseInfo=o.data.sourceBaseInfo||{},t.sourceAuthorInfo=o.data.sourceAuthorInfo||{},t.commonConfig=o.data.commonConfig||{},t.picUrl=o.data.customAdvertisingInfo.h5AdsInfoList[0].adImgUrl||"",o.data.commentResultInfo&&o.data.commentResultInfo.totalNum>0&&o.data.commentResultInfo.list&&o.data.commentResultInfo.list.length>0&&(t.hotCommentList=o.data.commentResultInfo.list,t.allCommentCount=o.data.commentResultInfo.totalNum),o.data.commentResultInfo&&o.data.commentResultInfo.commentStatus>=0&&(t.commentStatus=o.data.commentResultInfo.commentStatus,t.commentStatusDesc=o.data.commentResultInfo.commentStatusDesc),t.sourceBaseInfo){var n=t.sourceBaseInfo;t.leftBtnInfo=n.button4Download,t.rightBtnInfo=n.button4BuyVip,t.flag=n.flag?n.flag:26,t.sourceId=n.sourceId,t.fileSize=n.fileSize,t.showFooter=n.isAllowDownload}if(t.sourceBaseInfo&&t.sourceBaseInfo.isPreviewData&&t.sourceBaseInfo.previewData){if(t.sourcePreview={previewList:t.sourceBaseInfo.previewData.previewList,previewInfo:t.sourceBaseInfo.previewInfo,previewData:t.sourceBaseInfo.previewData},t.sourcePreview.previewList&&t.sourcePreview.previewList.length>0){var a=[];t.sourcePreview.previewList.forEach((function(e){a.push(e.content)})),t.sourcePreview.previewPicList=a}var r=(t.sourceBaseInfo.previewData.totalNum&&t.sourceBaseInfo.previewData.totalNum>0?+t.sourceBaseInfo.previewData.totalNum:0)-(t.sourceBaseInfo.previewData.upLimitPageNum&&t.sourceBaseInfo.previewData.upLimitPageNum>0?+t.sourceBaseInfo.previewData.upLimitPageNum:0);t.sourcePreview.residueNum=r}t.getRelevantDownload()})).catch((function(e){console.log(e)}))},getRelevantDownload:function(){var t=this;if(!(this.listData&&this.listData.length>0)){if(void 0===this.sourceBaseInfo.title)return[];var o={user_name:getApp().globalData.username?getApp().globalData.username:"",channel:"csdnpgm_relevant_download",query:this.sourceBaseInfo.title,title:this.sourceBaseInfo.title,his:encodeURI("3:"+this.sourceId),imei:"",size:20};a.default.getRelevantDownload({data:o,header:{}}).then((function(o){var n,a;if(console.log("getRelevantDownload=====: ",o),null!=o&&200===o.code){var r=[],s=null===(n=o.data)||void 0===n||null===(a=n.ext)||void 0===a?void 0:a.highlight;if(s&&0!=s.length||(s=null),o.data&&o.data.items){var u,c=l(o.data.items);try{for(c.s();!(u=c.n()).done;){var d,f,m,h,p,g,v,w,b=u.value,I=null===(d=b.ext)||void 0===d||null===(f=d.item)||void 0===f?void 0:f.title;I&&s&&(I=(0,i.highlightKeywords)(I,s),b.nTitle=I);var _=null===(m=b.ext)||void 0===m||null===(h=m.item)||void 0===h?void 0:h.desc;_&&s&&(_=(0,i.highlightKeywords)(_,s),b.nDesc=_),b.id=null===(p=b.ext)||void 0===p||null===(g=p.item)||void 0===g?void 0:g.id,b.user_name=null===(v=b.ext)||void 0===v||null===(w=v.item)||void 0===w?void 0:w.user_name,r.push(b)}}catch(e){c.e(e)}finally{c.f()}}t.listData=r}else e.showToast({title:null==o||void 0===o.msg||null===o.msg||""===o.msg?"网络波动，请重试":o.msg,duration:1500,icon:"none"})})).catch((function(e){console.log(e)}))}},goDetail:function(t){getApp().globalData.searchUtmMedium=null,t&&t.report_data&&t.report_data.urlParams&&(getApp().globalData.searchUtmMedium=t.report_data.urlParams.utm_medium?t.report_data.urlParams.utm_medium:t.report_data.urlParams.utm_source?t.report_data.urlParams.utm_source:null);var o={bd_detail_data_index:t.index,bd_detail_data_id:this.sourceId,bd_recom_id:t.id,bi_tracking_info:t&&t.report_data&&t.report_data.urlParams?JSON.stringify(t.report_data.urlParams):null,biTrackingInfoDest:"/pages/download/index?sourceId="+t.id+"&sourceAuthor="+t.user_name};o.dest=o.biTrackingInfoDest,this.$csdn.report(this.$reportEventList.downloadRecommendClick,o,this),e.navigateTo({url:"/pages/download/index?sourceId="+t.id+"&sourceAuthor="+t.user_name})},closeLoginMarkWindow:function(){console.log("closeLoginMarkWindow=====>")},loginMarkLoginSuccess:function(){console.log("loginMarkLoginSuccess=====>"),this.isLoginStatus=!0,this.getInfo()},showAlertBlock:function(e){var t=this;console.log("showAlertBlock=>",e),e&&(this.isToastShow&&this.clearAlertBlock(),2==e.type?this.isErrorShow=!0:this.isErrorShow=!1,e.msg&&(this.toastContent=e.msg),e.times>0&&setTimeout((function(){t.clearAlertBlock()}),e.times),this.isToastShow=!0)},clearAlertBlock:function(){this.isToastShow=!1,this.toastContent="",this.isErrorShow=!1},reloadDownloadDetail:function(){console.log("reloadDownloadDetail run => "),this.getInfo()},commentSuccess:function(){this.commentStatus=2,this.unfocusPlaceholder="感谢您的评论！您的评论可能要经过一段时间才会显示在本页上。",this.$emit("commentSuccess")},jumpToHome:function(){e.switchTab({url:"/pages/hot-list/hot-list"})}}};t.default=d}).call(this,o("543d").default)},"614f":function(e,t,o){o.d(t,"b",(function(){return n})),o.d(t,"c",(function(){return a})),o.d(t,"a",(function(){}));var n=function(){var e=this,t=(e.$createElement,e._self._c,e.listData.length>0?e.__map(e.listData,(function(t,o){return{$orig:e.__get_orig(t),g0:t.report_data.eventView?JSON.stringify(t.report_data.data):null,g1:t.report_data.eventClick?JSON.stringify(t.report_data.data):null,g2:t.report_data.urlParams?JSON.stringify(t.report_data.urlParams):null}})):null);e.$mp.data=Object.assign({},{$root:{l0:t}})},a=[]},"904b":function(e,t,o){},e155:function(e,t,o){(function(e){o("b7d0"),n(o("66fd"));var t=n(o("2142"));function n(e){return e&&e.__esModule?e:{default:e}}wx.__webpack_require_UNI_MP_PLUGIN__=o,e(t.default)}).call(this,o("543d").createPage)},fbde:function(e,t,o){var n=o("904b");o.n(n).a}},[["e155","common/runtime","common/vendor"]]]); 
 			}); 	require("pages/download/index.js");
 	